/* LA 110 学習科学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の14こめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lls1・lls14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の1〜3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（エビングハウス『記憶について』英訳・ジェイムズ『心理学について──教師に語る』・ソーンダイクとウッドワース（1901）・
     米国教育科学研究所の実践ガイド（パシュラーほか、2007）・ウィリンガムの「認知科学者に聞く」（American Educator）・ダンロスキー（2013）・
     プラトン『ソクラテスの弁明』『メノン』・セネカ『ルキリウスへの手紙』2と7・フランクリン『自伝』・ベネット『1日24時間をどう生きるか』・
     イェーガーほか（2019）・ヴィークマンほか（2022））と
     📘 教科書（OpenStax の Psychology 2e と College Success の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     100年以上前の本は、その時代の見方もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'la110', ED = '2027-03', PM = 10;
  const BK = { psy: ['Psychology 2e', 'psychology-2e'], cs: ['College Success', 'college-success'] };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'personal-application-questions': 'Personal Application Questions',
    'rethinking': 'Rethinking', 'where-do-you-go-from-here': 'Where Do You Go from Here?' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const RS = ['Do the self-check on this page. Then write two sentences: what you would answer differently after this lecture, and one thing you will try next week.', 'このページの自己チェックをする。それから2文：この講のあとで答えが変わるところと、来週ためすこと1つ。'];
  const qp = (b, ch, kind, m) => { const r = b === 'cs' ? RS : RQ; return [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, r[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, r[1], 'tb']]; };
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const EB = (n, ch, chj, m, q, qj) => src(`Hermann Ebbinghaus, Memory: A Contribution to Experimental Psychology (1885; English translation 1913), ${ch}`,
    `ヘルマン・エビングハウス『記憶について』（1885年。英訳1913年）${chj}（英語）`, `https://psychclassics.yorku.ca/Ebbinghaus/memory${n}.htm`, m, q, qj);
  const JT = (ch, chj, m, q, qj) => src(`William James, Talks to Teachers on Psychology (1899), ${ch}`, `ウィリアム・ジェイムズ『心理学について──教師に語る』（1899年）${chj}（英語）`, GB(16287), m, q, qj);
  const IES = (rec, recj, m, q, qj) => src(`H. Pashler and others, Organizing Instruction and Study to Improve Student Learning (U.S. Institute of Education Sciences practice guide, 2007), ${rec}`,
    `H・パシュラーほか『学びを良くする授業と勉強の組み立て』（米国教育科学研究所の実践ガイド、2007年）${recj}（英語）`, 'https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf', m, q, qj);
  const WL = (path, title, when, whenj, m, q, qj) => src(`Daniel T. Willingham, "${title}", American Educator (${when})`, `ダニエル・ウィリンガム「${title}」『American Educator』（${whenj}）（英語）`,
    'https://www.aft.org/' + path, m, q, qj);
  const D = {
    lls1: {
      w: ['The curve drops steeply in the first hours and then levels off: we lose a lot quickly, then the rest fades slowly.',
        'Psychologists split memory into getting information in (encoding), keeping it (storage) and getting it out again (retrieval).',
        'Most forgetting happens soon after learning, so a short review on the first day saves the most memory.'],
      wj: ['曲線ははじめの数時間で急に下がり、そのあと平らになる。すぐにたくさん失い、残りはゆっくり薄れる。',
        '心理学は記憶を、入れる（符号化）・保つ（貯蔵）・取り出す（検索）に分ける。',
        '忘れるのは学んだすぐあとがいちばん多いので、1日めの短い復習がいちばん多くの記憶を救う。'],
      q: [['Why did Ebbinghaus use nonsense syllables instead of poems or real words?', 'Meaning and old associations would help some items more than others, so meaningless syllables made the material even and fair to measure.', ['Nonsense syllables are easier to remember than poems.', 'He could not read German poetry.', 'Real words are forgotten faster than nonsense.'], 'He wanted the same, comparable material every time; meaning would add help he could not control.'],
        ['A student memorizes a list of 30 new terms on Monday morning and plans to review on Friday. Using the forgetting curve, what is the best change?', 'Add a short review on Monday evening or Tuesday, then keep Friday as the next review.', ['Cancel the Friday review because the list was learned once.', 'Move the only review to the following month.', 'Reread the list ten times on Monday morning and never again.'], 'Forgetting is fastest at the start, so an early first review saves the most; later reviews can be farther apart.']],
      qj: [['エビングハウスが、詩や本物の単語ではなく、意味のないつづりを使ったのはなぜ？', '意味や前からの連想があると、覚えやすさが項目ごとにばらつくので、意味のないつづりで材料をそろえ、公平に測れるようにした。', ['意味のないつづりは詩より覚えやすいから。', 'ドイツ語の詩が読めなかったから。', '本物の単語は意味のないつづりより速く忘れるから。'], '毎回、同じようにくらべられる材料がほしかった。意味は、自分で調整できない助けになる。'],
        ['ある学生が月曜の朝に新しい用語30こを覚え、金曜に復習するつもりです。忘却曲線から考えて、いちばんよい変え方は？', '月曜の夜か火曜に短い復習を足し、金曜はその次の復習にする。', ['1回覚えたので金曜の復習をやめる。', 'ただ1回の復習を来月にずらす。', '月曜の朝に10回読み返し、そのあとは見ない。'], '忘れるのは最初がいちばん速いので、早めの1回めがいちばん記憶を救う。あとの復習は間をあけてよい。']],
      x: [['Ebbinghaus measured memory by "savings": how much less time relearning took. Why can savings show memory even when you cannot recall a single item?', 'Relearning can be faster even when nothing can be recalled, so savings detect memory that recall tests miss.', ['Savings only measure how fast you read.', 'Savings are always zero when recall is zero.', 'Savings measure intelligence, not memory.'], 'A list you "forgot" is often relearned faster: some trace was still stored.'],
        ['Ebbinghaus reports that about one third of the first work was still saved after 24 hours, about one fourth after six days and fully one fifth after a month. After about 20 minutes, over half was saved. Which statement fits these numbers?', 'Most of the loss happened in the first day; the loss over the next month was much smaller.', ['Memory dropped at the same speed every day.', 'Memory grew stronger over the month.', 'Nothing was lost in the first day.'], 'From over one half to one third in the first day, but only from one third to one fifth over the next month.'],
        ['Ebbinghaus tested only himself. What is the main limit of this, and how did later work answer it?', 'One person may not represent others; a 2015 repeat with a different person found a very similar curve.', ['There is no limit, because he was a scientist.', 'It means the curve is wrong for everyone.', 'Testing one person always gives larger effects than testing many.'], 'A single subject limits generalization; replication is the answer.']],
      xj: [['エビングハウスは「節約」、つまり覚え直しがどれだけ短くてすんだかで記憶を測った。1つも思い出せなくても、節約で記憶が分かるのはなぜ？', '何も思い出せなくても覚え直しは速くなることがあるので、節約は思い出すテストでは見えない記憶をとらえる。', ['節約は読む速さだけを測るから。', '思い出せないときは節約もかならず0だから。', '節約は記憶ではなく知能を測るから。'], '「忘れた」リストも、たいてい速く覚え直せる。何かが残っていた。'],
        ['エビングハウスは、最初の仕事の節約が、約20分後には半分以上、24時間後に約3分の1、6日後に約4分の1、1か月後にもたっぷり5分の1残っていたと書く。この数字に合うのは？', '失ったのは大部分が最初の1日で、その後の1か月で失った分はずっと小さい。', ['記憶は毎日同じ速さで減った。', '記憶は1か月で強くなった。', '最初の1日では何も失わなかった。'], '最初の1日で半分以上から3分の1へ。でも次の1か月では3分の1から5分の1へだけ。'],
        ['エビングハウスは自分だけをテストした。そのいちばんの限界は何で、のちの研究はどう答えたか。', '1人がほかの人を代表するとはかぎらない。2015年に別の人でくり返すと、とてもよく似た曲線が出た。', ['科学者なので限界はない。', '曲線はだれにでもまちがいだということ。', '1人を測ると、かならず大勢より大きな効果が出る。'], '1人だけでは一般化に限界がある。答えはくり返し（追試）。']],
      f: { tr: 'Learn ten new words or facts today. Test yourself after 20 minutes, after one day and after three days, without looking. Record how many you recall each time and draw your own small forgetting curve. Then write three sentences: where your curve drops most, and when your first review should be.',
        trj: '今日、新しい単語か事実を10こ覚える。20分後・1日後・3日後に、見ないで自分をテストする。毎回いくつ思い出せたかを記録し、自分の小さな忘却曲線を描く。それから3文：曲線がいちばん下がるのはどこか、1回めの復習はいつがよいか。',
        tm: 'I learned ten Spanish words. After 20 minutes I recalled 9, after one day 5 and after three days 4. My curve dropped most in the first day, just like Ebbinghaus’s, and then flattened. So my first review should come the same evening or the next morning, before the big drop, and the next one can wait a few days.',
        tmj: 'スペイン語の単語を10こ覚えた。20分後は9こ、1日後は5こ、3日後は4こ。エビングハウスと同じく、曲線は最初の1日でいちばん下がり、そのあと平らになった。だから1回めの復習は同じ日の夜か次の朝、大きく下がる前がよく、次はもっとあけてよい。',
        refs: ['Hermann Ebbinghaus, Memory: A Contribution to Experimental Psychology (1885; trans. 1913)', 'Jaap Murre and Joeri Dros, "Replication and Analysis of Ebbinghaus’ Forgetting Curve", PLOS ONE (2015)'] },
      ...RD(EB(3, 'Chapter III, "The Method of Investigation"', 'の第3章「研究の方法」', 37,
          'How did Ebbinghaus build his syllables, and when did he count a list as "learned"? Name two advantages and one disadvantage he gives for nonsense material.', 'エビングハウスはつづりをどう作り、いつリストを「覚えた」とみなしたか。意味のない材料の長所を2つ、短所を1つ。'),
        EB(7, 'Chapter VII, "Retention and Obliviscence as a Function of the Time"', 'の第7章「時間による保持と忘却」', 34,
          'Copy the intervals he tested and the savings he found. Where does the curve fall fastest? Find his own sentence about one hour and eight hours.', '彼がためした時間の間かくと節約の数字を写す。曲線がいちばん速く下がるのはどこか。1時間後と8時間後についての彼自身の文を見つける。'),
        tb('psy', '8.1', 'How Memory Functions', '8-1-how-memory-functions', 28,
          'Define encoding, storage and retrieval in your own words. Which kind of encoding (visual, acoustic or semantic) lasts best, and why?', '符号化・貯蔵・検索を自分のことばで説明する。どの符号化（見た目・音・意味）がいちばん長く残るか、なぜか。'),
        qp('psy', 8, 'review-questions', 15)),
      px: [['Explain the forgetting curve in two sentences, using the words "fast" and "flattens".', 'Forgetting is fast right after learning, so much is lost in the first hours; then the curve flattens and the rest fades slowly.', 'The shape matters more than the exact numbers.'],
        ['Give an everyday example of each memory step: encoding, storage and retrieval.', 'Encoding: paying attention to a new classmate’s name. Storage: keeping it overnight. Retrieval: saying it the next day.', 'Each step can fail on its own.'],
        ['What is "savings" in Ebbinghaus’s method?', 'How much less time or how many fewer repetitions it takes to relearn a list than it took to learn it the first time.', 'Savings show memory that recall cannot.'],
        ['Why did a 2015 repeat of the experiment matter?', 'It showed the curve was not a quirk of one man in the 1880s; a different person got a very similar curve.', 'Replication makes a finding trustworthy.'],
        ['Is forgetting a sign of a weak brain? Explain.', 'No. Everyone forgets on a similar curve; it is normal, and good study methods are built to work against it.', 'The lecture’s main message.'],
        ['Plan reviews for a word list learned today, for a test in two weeks.', 'Review tonight or tomorrow, again after about three days, then about a week later, and once just before the test.', 'Early first review, then growing gaps.']],
      pxj: [['忘却曲線を「速い」と「平らになる」ということばを使って2文で説明する。', '学んだすぐあとは速く忘れ、最初の数時間でたくさん失う。そのあと曲線は平らになり、残りはゆっくり薄れる。', '細かい数字より形が大事。'],
        ['記憶の3つの段階（符号化・貯蔵・検索）の身近な例をそれぞれ1つ。', '符号化：新しいクラスメートの名前に注意を向ける。貯蔵：一晩おぼえておく。検索：次の日に名前をよぶ。', 'どの段階も、それぞれ失敗しうる。'],
        ['エビングハウスの方法の「節約」とは？', 'リストを覚え直すのに、最初より時間やくり返しがどれだけ少なくてすんだか。', '節約は、思い出せない記憶も見せる。'],
        ['2015年に実験がくり返されたことはなぜ大事か。', '1880年代の1人の男だけのくせではないと分かった。別の人でもとてもよく似た曲線が出た。', '追試が結果を信頼できるものにする。'],
        ['忘れるのは弱い脳のしるしか。説明する。', 'ちがう。だれでも似た曲線で忘れる。ふつうのことで、よい勉強法はそれにさからうように作られている。', 'この講のいちばんの話。'],
        ['今日覚えた単語リストを、2週間後のテストのために復習する計画を立てる。', '今夜か明日に1回、約3日後にまた、約1週間後に、そしてテストの直前に1回。', '1回めは早く、そのあと間を広げる。']]
    },
    lls2: {
      w: ['Retrieval practice means actively pulling information out of memory, for example with self-tests or flashcards, not looking at it again.',
        'After a week the recall group remembered much more, even though rereaders did slightly better after five minutes.',
        'Writing the main points from memory is retrieval; rereading, highlighting and looking at pictures are not.'],
      wj: ['検索練習は、自分でテストしたりカードを使ったりして、記憶から情報を引き出すこと。もう一度見ることではない。',
        '5分後は読み返した人が少しよかったが、1週間後は思い出す練習をした人がずっと多く覚えていた。',
        '覚えていることを見ないで書くのは検索。読み返し・線ひき・絵を見ることはちがう。'],
      q: [['Why did the rereaders feel more confident even though they remembered less a week later?', 'Rereading makes the text feel familiar and easy, and that feeling is mistaken for knowing it.', ['Rereaders were smarter.', 'The test was easier for rereaders.', 'Confidence always matches memory.'], 'Fluency while reading is a poor signal of what you will remember later.'],
        ['A study group has one hour before a quiz next week. Which plan uses the testing effect best?', 'Spend most of the hour answering practice questions from memory, then check answers and restudy the misses.', ['Take turns reading the chapter aloud for the full hour.', 'Copy the teacher’s slides neatly.', 'Highlight the key terms in three colors.'], 'Recalling and then checking makes memories stronger than re-exposure.']],
      qj: [['読み返した人は、1週間後に覚えている量が少ないのに、なぜ自信は高かったのか。', '読み返すと文章がなじみ深く、かんたんに感じられ、その感じを「分かっている」と取りちがえるから。', ['読み返した人のほうが頭がよかったから。', 'テストが読み返した人にやさしかったから。', '自信はいつも記憶と一致するから。'], '読むときのすらすら感は、あとで覚えているかのよくない目じるし。'],
        ['ある勉強グループには、来週の小テストの前に1時間あります。テスト効果をいちばん使う計画は？', '1時間の大部分で練習問題に記憶から答え、答え合わせをして、まちがえたところを学び直す。', ['1時間ずっと章を順に声に出して読む。', '先生のスライドをきれいに写す。', '大事な語を3色の線でひく。'], '思い出してから確かめるほうが、もう一度見るより記憶を強くする。']],
      x: [['In the second experiment, students who read once and recalled three times remembered about 61 percent a week later; students who read four times remembered about 40 percent. What explains the gap?', 'Each recall attempt strengthened the memory and made it easier to find again; extra readings added little.', ['The recall group simply spent more time.', 'The rereaders had harder texts.', 'Recall only helps for five minutes.'], 'The testing effect: retrieval is itself learning.'],
        ['William James (1899) says cramming fails because a thing learned in a rush "can form but few associations". How does this fit retrieval practice?', 'Memories with many links and repeated retrievals are easier to find later; one rushed exposure leaves few paths back to the memory.', ['James thought cramming was the best method.', 'James said associations make forgetting faster.', 'Retrieval practice works by making fewer associations.'], 'Both say: build many routes back to the memory.']],
      xj: [['2つめの実験で、1回読んで3回思い出した学生は1週間後に約61%、4回読んだ学生は約40%覚えていた。この差を説明するのは？', '思い出すたびに記憶が強まり、次に見つけやすくなった。読む回数を足しても少ししか効かなかった。', ['思い出したグループのほうが長く勉強しただけ。', '読み返したグループの文章がむずかしかった。', '思い出すのは5分間だけ効く。'], 'テスト効果：引き出すことそのものが学び。'],
        ['ウィリアム・ジェイムズ（1899）は、つめこみがだめなのは、あわてて覚えたものは「わずかな連想しか作れない」からだと言う。これは検索練習とどう合うか。', 'つながりが多く、何度も取り出した記憶はあとで見つけやすい。1回あわてて見ただけでは、記憶にもどる道が少ない。', ['ジェイムズはつめこみが一番よいと考えた。', 'ジェイムズは、連想があると速く忘れると言った。', '検索練習は連想を減らすことで効く。'], 'どちらも「記憶にもどる道をたくさん作れ」と言う。']],
      f: { tr: 'Read a short article or textbook page once. Close it and write everything you remember for five minutes. Open it, mark what you missed in a different color, close it again and recall once more. Then write three sentences: what you missed the first time, and how the second recall felt compared with rereading.',
        trj: '短い記事か教科書の1ページを1回読む。とじて、覚えていることを5分間ぜんぶ書く。開いて、書けなかったところを別の色で印をつけ、またとじてもう1回思い出す。それから3文：1回めに書けなかったこと、2回めの思い出しは読み返しとくらべてどう感じたか。',
        tm: 'I read a page about the water cycle. In my first recall I wrote evaporation and rain but forgot condensation and groundwater. The second recall was harder work than rereading, and I had to stop and think, but afterwards I could explain the full cycle without looking. Rereading would have felt easier and taught me less.',
        tmj: '水の循環のページを読んだ。1回めは蒸発と雨は書けたが、凝結と地下水を忘れた。2回めの思い出しは読み返すより大変で、止まって考える必要があったが、そのあと見ないで循環ぜんぶを説明できた。読み返しのほうが楽に感じて、学ぶことは少なかったと思う。',
        refs: ['Henry L. Roediger III and Jeffrey D. Karpicke, "Test-Enhanced Learning", Psychological Science (2006)', 'William James, Talks to Teachers on Psychology (1899), ch. XII'] },
      ...RD(IES('Recommendation 5b, "Use quizzes to re-expose students to information" (pp. 21–22)', 'の推奨5b「小テストで情報にもう一度ふれさせる」（21〜22ページ）', 8,
          'What kind of quiz does the guide recommend, and when? What level of evidence does it give this recommendation?', 'ガイドはどんな小テストを、いつすすめるか。この推奨の証拠の強さをどう評価しているか。'),
        JT('Chapter XII, "Memory"', 'の第12章「記憶」', 49,
          'What does James mean by memory depending on "associations"? Find his paragraph on cramming. Do you agree that it "does not" lead to the results desired? Give a reason from the lecture.', 'ジェイムズが、記憶は「連想」による、と言うのはどういう意味か。つめこみについての段落を見つける。それが望む結果に「つながらない」という意見に賛成か。この講から理由を1つ。'),
        tb('cs', '6.2', 'Studying', '6-2-studying', 28,
          'Which study strategies on this page are forms of retrieval practice? Which ones are only re-exposure?', 'このページの勉強法のうち、検索練習の形のものはどれか。もう一度見るだけのものはどれか。'),
        tb('psy', '8.2', 'Parts of the Brain Involved with Memory', '8-2-parts-of-the-brain-involved-with-memory', 12,
          'What role does the hippocampus play in forming new memories? What happened to patients whose hippocampus was damaged?', '海馬は新しい記憶を作るのにどんな役をするか。海馬がそこなわれた患者には何がおきたか。'),
        qp('psy', 8, 'critical-thinking-questions', 15)),
      px: [['Define retrieval practice and the testing effect in one sentence each.', 'Retrieval practice is pulling information out of memory; the testing effect is the memory benefit that this brings.', 'One is the action, the other is the result.'],
        ['Why did the 2006 results "flip" between five minutes and one week?', 'Rereading helps briefly while the text is fresh, but recall makes memories that last; the advantage of recall shows over time.', 'Short-term performance hides long-term learning.'],
        ['Name three ways to do retrieval practice without a teacher.', 'Flashcards, practice questions, or closing the book and writing or saying what you remember.', 'Any active recall counts.'],
        ['Why is a test "not only a way to measure learning"?', 'Taking it strengthens what you recall, so testing itself causes learning.', 'The lecture’s main twist.'],
        ['A friend says, "I don’t test myself because I get things wrong." Answer in two sentences.', 'Getting things wrong while testing still helps, especially if you check the answer right away; the effort of recalling is what builds memory.', 'Links to lecture 11.'],
        ['Turn one paragraph of this lecture into three self-test questions.', 'For example: What did the 2006 study compare? What happened after one week? What is the testing effect?', 'Questions should ask for recall, not recognition.']],
      pxj: [['検索練習とテスト効果を、それぞれ1文で説明する。', '検索練習は記憶から情報を引き出すこと。テスト効果は、それによって記憶が良くなること。', '1つは行動、1つは結果。'],
        ['2006年の結果が、5分後と1週間後で「逆転」したのはなぜか。', '読み返しは文章が新しいうちは少し効くが、思い出す練習は長く残る記憶を作る。その強みは時間がたつと見える。', 'すぐの成績は、長い学びをかくす。'],
        ['先生なしで検索練習をする方法を3つ。', 'カード、練習問題、本をとじて覚えていることを書くか言う。', '自分から思い出すことなら何でもよい。'],
        ['テストが「学びを測るだけのもの」でないのはなぜか。', '受けると思い出したことが強まるので、テストそのものが学びを生む。', 'この講のいちばんの意外さ。'],
        ['友だちが「まちがえるから自分でテストしない」と言う。2文で答える。', 'テストでまちがえても、すぐ答えを確かめれば役に立つ。記憶を作るのは、思い出そうとする努力そのもの。', '11講につながる。'],
        ['この講の1段落を、自分をテストする問い3つに変える。', 'たとえば：2006年の研究は何と何をくらべたか。1週間後に何がおきたか。テスト効果とは何か。', '見て分かるかではなく、思い出せるかを問う。']]
    },
    lls3: {
      w: ['Spacing means spreading study sessions out with gaps between them, instead of putting them all together.',
        'In the Bahrick family study, the longest gap, 56 days, gave the best memory years later.',
        'Spreading short sessions over the two months, with gaps that grow, uses spacing; one long session at the end is cramming.'],
      wj: ['分散は、勉強をまとめてやらずに、間をあけて分けること。',
        'バーリック家の研究では、いちばん長い56日の間かくが、何年もあとの記憶をいちばんよくした。',
        '2か月のあいだに短い勉強を、間を広げながら分けるのが分散。最後に1回長くやるのはつめこみ。'],
      q: [['Why can cramming work for tomorrow’s quiz but not for next year?', 'Crammed material is fresh enough for a test right away, but without spaced retrieval it fades fast and leaves little for the long term.', ['Cramming makes memories stronger every day.', 'Quizzes never test crammed material.', 'Memories formed at night cannot be retrieved in the morning.'], 'Massed practice helps short-term performance; spacing helps long-term retention.'],
        ['A language learner has 20 minutes a day and 200 new words for a trip in three months. What schedule fits the research best?', 'Learn a few new words each day and review old ones at growing gaps (after a day, a few days, a week, a month).', ['Learn all 200 words in the last week before the trip.', 'Spend each day on one word only and never review.', 'Review only the words learned that same day.'], 'Spacing works best when gaps grow with how long you need to remember.']],
      qj: [['つめこみが明日の小テストには効いても、来年には効かないのはなぜ？', 'つめこんだことはすぐのテストには新しいうちに間に合うが、間をあけて取り出さないと速く薄れ、長くは残らない。', ['つめこみは毎日記憶を強くするから。', '小テストはつめこんだことを出さないから。', '夜に作った記憶は朝に取り出せないから。'], 'まとめた練習はすぐの成績に、分散は長い記憶に効く。'],
        ['ある語学の学習者は1日20分あり、3か月後の旅行までに新しい単語200こを覚えたい。研究にいちばん合う計画は？', '毎日少しずつ新しい単語を覚え、前の単語を間を広げながら（1日後・数日後・1週間後・1か月後）復習する。', ['旅行の前の1週間で200こぜんぶ覚える。', '1日1語だけ覚え、復習しない。', 'その日に覚えた単語だけ復習する。'], '覚えておきたい期間に合わせて間を広げると、分散はいちばん効く。']],
      x: [['In the Bahrick family study, 13 sessions 56 days apart worked about as well as 26 sessions 14 days apart. What does this suggest for a busy student?', 'Wider gaps can give the same long-term memory with about half the practice time.', ['More sessions are always better, whatever the gap.', 'Gaps longer than a week always hurt memory.', 'Only the first session matters.'], 'Spacing is efficient as well as effective.'],
        ['Ebbinghaus (1885) found that a suitable distribution of repetitions over time is "decidedly more advantageous" than massing them. Why is it notable that he found this over 100 years before the Bahrick study?', 'The spacing effect has been found again and again with different people, materials and methods, so it is one of the most reliable results in learning research.', ['It shows that old studies are always right.', 'It shows the effect only works for nonsense syllables.', 'It means no one has tested spacing since 1885.'], 'Replication across a century and many settings is strong evidence.']],
      xj: [['バーリック家の研究では、56日おきの13回が、14日おきの26回とほぼ同じくらい効いた。いそがしい学生にとって何を意味するか。', '間を広げると、約半分の練習時間で同じくらい長く残る記憶が作れる。', ['間に関係なく、回数が多いほどいつもよい。', '1週間より長い間はいつも記憶に悪い。', '最初の1回だけが大事。'], '分散は効果があるだけでなく、効率もよい。'],
        ['エビングハウス（1885）は、くり返しを時間に分けるほうが、まとめるより「明らかに有利」だと見つけた。それがバーリックの研究より100年以上前だったことはなぜ注目に値するか。', '分散効果は、ちがう人・材料・方法で何度も見つかってきたので、学びの研究でもっとも確かな結果の1つだと言える。', ['古い研究はいつも正しいと示すから。', '意味のないつづりにしか効かないと示すから。', '1885年から分散をだれもためしていないということだから。'], '1世紀にわたり多くの場でくり返し見つかることは強い証拠。']],
      f: { tr: 'Pick one subject you are learning. Write a two-week study calendar with short sessions on at least six days. Mark which days are for new material and which for review, and make the review gaps grow. Then write three sentences explaining your gaps.',
        trj: 'いま学んでいる科目を1つえらぶ。少なくとも6日に短い勉強がある2週間の予定表を書く。どの日が新しい内容で、どの日が復習かを書き、復習の間を広げていく。それから、間の決め方を3文で説明する。',
        tm: 'Subject: statistics. Day 1 new (chapter 1). Day 2 review ch. 1 plus new ch. 2. Day 4 review ch. 1–2. Day 5 new ch. 3. Day 8 review ch. 1–3 with practice questions. Day 14 mixed review of everything. The first review is the next day because forgetting is fastest at the start. After that the gaps grow to two, three and six days, because each successful recall makes the memory last longer.',
        tmj: '科目：統計。1日め新（1章）。2日め1章の復習と新しい2章。4日め1〜2章の復習。5日め新しい3章。8日め1〜3章を練習問題で復習。14日めぜんぶをまぜて復習。最初の復習を次の日にしたのは、忘れるのは最初がいちばん速いから。そのあと間を2日・3日・6日と広げたのは、うまく思い出すたびに記憶が長もちするから。',
        refs: ['Harry P. Bahrick and others, "Maintenance of Foreign Language Vocabulary and the Spacing Effect", Psychological Science (1993)', 'Nicholas J. Cepeda and others, "Distributed Practice in Verbal Recall Tasks", Psychological Bulletin (2006)', 'Hermann Ebbinghaus, Memory (1885), ch. VIII'] },
      ...RD(EB(8, 'Chapter VIII, "Retention as a Function of Repeated Learning"', 'の第8章「くり返し学ぶことによる保持」', 23,
          'How did Ebbinghaus compare repetitions done on one day with repetitions spread over several days? Copy his sentence about distribution and explain it in your own words.', 'エビングハウスは、1日にまとめたくり返しと、数日に分けたくり返しをどうくらべたか。分けることについての彼の文を写し、自分のことばで説明する。'),
        WL('ae/summer2002/willingham', 'Allocating Student Study Time: "Massed" versus "Distributed" Practice', 'Summer 2002', '2002年夏', 22,
          'What does Willingham say cramming is good for, and what is it bad for? Which classroom ideas does he suggest for spacing?', 'ウィリンガムは、つめこみは何には役立ち、何には役立たないと言うか。分散のために、どんな授業の工夫をすすめるか。'),
        IES('Recommendation 1, "Space learning over time" (pp. 5–8)', 'の推奨1「学びを時間に分ける」（5〜8ページ）', 11,
          'How long a delay does the guide suggest between first learning and review? What does it say about how long the gap should be for long retention?', 'ガイドは、はじめて学んでから復習までどれくらいあけることをすすめるか。長く覚えておくための間の長さについて何と言うか。'),
        tb('cs', '6.1', 'Memory', '6-1-memory', 24,
          'Which memory tips on this page use spacing or retrieval? Which ones would you test first, and why?', 'このページの記憶のコツのうち、分散や検索を使うのはどれか。どれを最初にためすか、なぜか。'),
        tb('psy', '8.4', 'Ways to Enhance Memory', '8-4-ways-to-enhance-memory', 11,
          'List the memory-enhancing strategies in this section. Which of them are backed by the research in lectures 1–3?', 'この節の記憶を良くする方法を書き出す。そのうち1〜3講の研究にささえられているのはどれか。'),
        qp('cs', 6, 'rethinking', 15)),
      px: [['Define the spacing effect and give one everyday example.', 'Memory lasts longer when study is spread out over time; for example, reviewing vocabulary for ten minutes on four days instead of forty minutes on one.', 'Same total time, different distribution.'],
        ['What was unusual about the Bahrick study design?', 'The researchers studied their own family over about nine years, comparing gaps of 14, 28 and 56 days.', 'Long-term studies like this are rare.'],
        ['According to the 2006 review, how should the best gap change with your goal?', 'The longer you want to remember something, the longer the best gap between reviews.', 'A test next week needs shorter gaps than a skill for life.'],
        ['Why does spacing feel less effective than cramming while you do it?', 'With gaps you forget a little and must work to recall, which feels slow, while massed review feels fluent.', 'A desirable difficulty.'],
        ['Rewrite this plan to use spacing: "Study chemistry for six hours on Sunday."', 'Study one hour on six different days, and use part of each session to review earlier material.', 'Spread the same hours.'],
        ['Explain how spacing and retrieval practice can be combined.', 'At each spaced session, test yourself first on older material, then check and restudy what you missed.', 'Spaced retrieval is the strongest pair.']],
      pxj: [['分散効果を説明し、身近な例を1つ。', '勉強を時間に分けると記憶は長く残る。たとえば、単語を1日40分でなく、4日に10分ずつ復習する。', '同じ合計時間でも分け方がちがう。'],
        ['バーリックの研究の作り方で、めずらしかったことは？', '研究者が自分の家族を約9年調べ、14日・28日・56日の間かくをくらべた。', 'こんな長い研究はめずらしい。'],
        ['2006年のまとめの研究によると、いちばんよい間は目的によってどう変わるか。', '長く覚えておきたいほど、復習のいちばんよい間も長くなる。', '来週のテストは、一生の技能より短い間でよい。'],
        ['分散が、やっているあいだはつめこみより効かないように感じるのはなぜか。', '間をあけると少し忘れて、思い出すのに努力が要り、のろく感じる。まとめた復習はすらすら感じる。', '望ましい困難。'],
        ['「日曜に化学を6時間勉強する」を分散を使う計画に書き直す。', '6つの別の日に1時間ずつ勉強し、毎回の一部を前の内容の復習にあてる。', '同じ時間を分ける。'],
        ['分散と検索練習をどう組み合わせるか説明する。', '分けたそれぞれの回で、まず前の内容を自分でテストし、確かめて、できなかったところを学び直す。', '分散した検索がいちばん強い組み合わせ。']]
    },
    lls4: {
      w: ['Interleaving mixes different kinds of problems or skills in one session, so each problem may need a different method.',
        'After a week, the interleaved group scored about 63 percent and the blocked group about 20 percent.',
        'Mixing the three kinds forces her to choose the method for each problem, which is what a test asks.'],
      wj: ['交互練習は、1回の練習でちがう種類の問題や技能をまぜること。問題ごとに方法がちがうかもしれない。',
        '1週間後、交互のグループは約63%、ブロックのグループは約20%だった。',
        '3種類をまぜると、問題ごとに方法をえらぶ必要があり、それがテストで求められること。'],
      q: [['Why did the blocked group look better during practice but worse a week later?', 'In blocked practice the method is obvious from the previous problem, so they never practiced choosing the method; the test required choosing.', ['The blocked group had easier problems on the test.', 'The interleaved group practiced twice as long.', 'Blocked practice makes people forget faster on purpose.'], 'Practice performance can mislead; the real skill is recognizing which method fits.'],
        ['A basketball player always practices free throws from the same spot, 50 in a row. What change does this lecture suggest?', 'Mix shots from different spots and distances in random order, with some free throws among them.', ['Take 100 free throws in a row instead of 50.', 'Practice only from the easiest spot.', 'Stop practicing free throws completely.'], 'Like the beanbag children, varied practice builds a more flexible skill.']],
      qj: [['ブロックのグループが、練習中はよく見えたのに1週間後に悪かったのはなぜ？', 'ブロックの練習では、前の問題から方法が明らかなので、方法をえらぶ練習をしていなかった。テストではえらぶ必要があった。', ['テストでブロックのグループの問題がやさしかったから。', '交互のグループが2倍長く練習したから。', 'ブロックの練習はわざと速く忘れさせるから。'], '練習中の出来はまどわすことがある。本当の技能は、どの方法が合うかを見分けること。'],
        ['あるバスケットボールの選手は、いつも同じ場所からフリースローを50回続けて練習する。この講がすすめる変え方は？', 'いろいろな場所や距離からのシュートを順不同でまぜ、その中にフリースローも入れる。', ['50回でなく100回続けて打つ。', 'いちばんやさしい場所だけで練習する。', 'フリースローの練習をやめる。'], '的あての子どもと同じく、変化のある練習はやわらかい技能を作る。']],
      x: [['Thorndike and Woodworth (1901) found that training people to estimate the size of one kind of shape helped little with estimating other sizes and shapes. How does this fit the beanbag study?', 'Skills are often narrow; practicing with variety (different distances, different shapes) builds a skill that transfers better than practicing one exact case.', ['It shows training never helps at all.', 'It proves that general "mental muscles" grow with any exercise.', 'It shows estimating is an inborn talent.'], 'Transfer is not automatic; variety in practice helps it.'],
        ['The IES guide recommends interleaving worked examples with problems students solve themselves. Why might studying a solved example, then solving a similar problem, beat solving many problems with no examples?', 'Worked examples show the reasoning step by step, and alternating with practice makes learners use and check that reasoning, which saves time and reduces confusion.', ['Examples let students skip thinking.', 'Problems are useless without examples.', 'It is only better because examples are shorter.'], 'Seeing the method, then using it, supports understanding.']],
      xj: [['ソーンダイクとウッドワース（1901）は、1種類の図形の大きさを見積もる訓練は、ほかの大きさや形の見積もりにはあまり役立たないと見つけた。これは的あての研究とどう合うか。', '技能はせまいことが多い。いろいろな条件（ちがう距離・ちがう形）で練習すると、1つの場合だけの練習より、ほかにいかせる技能になる。', ['訓練はまったく役立たないと示す。', 'どんな練習でも、頭の「筋肉」が全体に育つと証明する。', '見積もりは生まれつきの才能だと示す。'], '移しかえ（転移）は自動ではない。変化のある練習が助ける。'],
        ['IES のガイドは、解き方の例と自分で解く問題を交互にすることをすすめる。解いた例を学んでから似た問題を解くほうが、例なしでたくさん解くよりよいことがあるのはなぜか。', '例は考え方を1歩ずつ見せ、練習と交互にすると、その考え方を使って確かめることになるので、時間がはぶけて混乱が減る。', ['例があると考えなくてすむから。', '例なしの問題は役に立たないから。', '例のほうが短いからだけ。'], '方法を見て、それから使うことが理解をささえる。']],
      f: { tr: 'Take one subject with at least three kinds of problems or tasks. Make a practice set of nine items: three of each kind, in a shuffled order. Before solving each one, write in one word which kind it is. Then write three sentences: how the mixed set felt, and which kinds you confused.',
        trj: '少なくとも3種類の問題や作業がある科目を1つえらぶ。各種類3問ずつ、9問をまぜた順で練習セットにする。解く前に、どの種類かを1語で書く。それから3文：まぜたセットはどう感じたか、どの種類を取りちがえたか。',
        tm: 'I mixed three kinds of grammar questions: past tense, present perfect and future. Shuffled, it felt slower and I made two mistakes, both times confusing past tense with present perfect. Writing the type first made me notice the time words like "yesterday" and "since". In a blocked set I would never have had to make that choice, so I would not have found this weakness.',
        tmj: '過去形・現在完了・未来の3種類の文法問題をまぜた。まぜるとのろく感じ、2回まちがえた。2回とも過去形と現在完了を取りちがえた。先に種類を書くと、「yesterday」や「since」のような時のことばに気づけた。ブロックのセットならこのえらびをしなくてすみ、この弱点は見つからなかったと思う。',
        refs: ['Robert Kerr and Bernard Booth, "Specific and Varied Practice of Motor Skill", Perceptual and Motor Skills (1978)', 'Doug Rohrer and Kelli Taylor, "The Shuffling of Mathematics Problems Improves Learning", Instructional Science (2007)', 'E. L. Thorndike and R. S. Woodworth, Psychological Review (1901)'] },
      ...RD(src('E. L. Thorndike and R. S. Woodworth, "The Influence of Improvement in One Mental Function upon the Efficiency of Other Functions (I)", Psychological Review (1901)',
          'E・L・ソーンダイクとR・S・ウッドワース「1つの心のはたらきの上達が、ほかのはたらきにあたえる影響（1）」『Psychological Review』（1901年）（英語）', 'https://psychclassics.yorku.ca/Thorndike/Transfer/transfer1.htm', 40,
          'What did the subjects practice, and what were they tested on afterwards? Find their sentence "Improvement in any single mental function need not improve..." What does it mean for how you practice?', '被験者は何を練習し、そのあと何をテストされたか。「1つの心のはたらきの上達は…を良くするとはかぎらない」という文を見つける。練習のしかたにとって何を意味するか。'),
        IES('Recommendation 2, "Interleave worked example solutions and problem-solving exercises" (pp. 9–12)', 'の推奨2「解き方の例と問題を交互にする」（9〜12ページ）', 10,
          'What does the guide mean by a worked example? How should examples and problems alternate?', 'ガイドの言う「解き方の例」とは何か。例と問題をどう交互にするか。'),
        IES('Recommendation 4, "Connect and integrate abstract and concrete representations of concepts" (pp. 15–18)', 'の推奨4「概念の抽象的な表し方と具体的な表し方をつなぐ」（15〜18ページ）', 13,
          'Why does the guide want students to work with multiple examples that range from concrete to abstract? How does this variety link to interleaving?', 'ガイドは、具体から抽象までいろいろな例を使うことを、なぜすすめるのか。例を変えることは交互練習とどうつながるか。'),
        tb('psy', '7.3', 'Problem Solving', '7-3-problem-solving', 15,
          'What are algorithms and heuristics? Which kind of problem-solving skill does interleaved practice train?', 'アルゴリズムとヒューリスティックとは何か。交互練習はどんな問題解決の力をきたえるか。'),
        tb('psy', '6.1', 'What Is Learning?', '6-1-what-is-learning', 7,
          'How does the section define learning? Is a skill that only works in one exact setting fully "learned"?', 'この節は学ぶことをどう定義するか。1つの決まった場面でしか使えない技能は、十分に「学んだ」と言えるか。'),
        qp('psy', 7, 'review-questions', 15)),
      px: [['Define interleaving and blocked practice.', 'Interleaving mixes different kinds of problems or skills in one session; blocked practice does many of the same kind in a row.', 'AAABBBCCC versus ABCBCACAB.'],
        ['What surprised researchers in the beanbag study?', 'Children who never practiced from 3 feet were more accurate at 3 feet than those who practiced only from 3 feet.', 'Variety beat specific practice.'],
        ['What is a desirable difficulty? Give one example from lectures 1–4.', 'A difficulty that makes learning feel harder but makes it last; for example spacing, retrieval or interleaving.', 'Hard in the moment, better later.'],
        ['Why does interleaving help on exams?', 'Exam questions come mixed, so you must recognize which method fits; interleaving practices exactly that choice.', 'Practice what the test asks.'],
        ['Design an interleaved practice set for learning to tell apart three painting styles.', 'Show paintings from all three styles in random order, guess the style each time, then check.', 'Interleaving also helps category learning.'],
        ['When might blocked practice still be useful?', 'At the very start, when a method is brand new and you need a few clear examples before mixing.', 'Block first briefly, then mix.']],
      pxj: [['交互練習とブロック練習を説明する。', '交互練習は1回の練習でちがう種類の問題や技能をまぜる。ブロック練習は同じ種類を続けてたくさんやる。', 'AAABBBCCC と ABCBCACAB。'],
        ['的あての研究で研究者がおどろいたことは？', '3フィートから一度も練習しなかった子が、3フィートだけで練習した子より3フィートで正確だった。', '変化が、決まった練習に勝った。'],
        ['望ましい困難とは何か。1〜4講から例を1つ。', '学ぶのが大変に感じるが、長く残るようにする困難。たとえば分散・検索・交互練習。', 'そのときは大変、あとでよい。'],
        ['交互練習がテストに役立つのはなぜか。', 'テストの問題はまざって出るので、どの方法が合うか見分ける必要がある。交互練習はそのえらびをまさに練習する。', 'テストが求めることを練習する。'],
        ['3つの絵の様式を見分けるための交互練習のセットを考える。', '3つの様式の絵を順不同で見せ、毎回様式を当ててから確かめる。', '交互練習は分類の学びにも効く。'],
        ['ブロック練習がまだ役立つのはどんなときか。', 'はじめのうち、方法がまったく新しく、まぜる前に分かりやすい例がいくつか要るとき。', 'はじめに少しブロック、それからまぜる。']]
    },
    lls5: {
      w: ['Only practice testing and distributed (spaced) practice were rated high in usefulness in the 2013 review.',
        'Elaborative interrogation means asking yourself why a fact is true and answering it, which links the fact to what you know.',
        'Highlights only mark what to learn; turning them into questions makes him retrieve, which is what builds memory.'],
      wj: ['2013年のまとめで「効果が高い」とされたのは、練習テストと分散練習の2つだけ。',
        '精緻化質問は、事実がなぜ正しいかを自分に問い、答えること。事実を知っていることにつなげる。',
        '線は何を学ぶかの印にすぎない。それを問いに変えると思い出すことになり、それが記憶を作る。'],
      q: [['Why do rereading and highlighting stay popular even though they were rated low?', 'They are easy and feel productive: a familiar page and a page of color look and feel like learning.', ['Teachers forbid self-testing.', 'They were rated high in the 2013 review.', 'They take more effort than testing.'], 'The feeling of work is not the same as learning.'],
        ['A nursing student has 40 pages of notes and plans to highlight and reread them three times before an exam in two weeks. What change fits the evidence best?', 'Turn the notes into practice questions and answer them from memory on several days over the two weeks.', ['Reread four times instead of three.', 'Highlight with more colors to separate topics.', 'Copy the notes again in neater handwriting.'], 'Swap low-utility methods for the two high-utility ones: practice testing and spacing.']],
      qj: [['読み返しと線ひきは、低い評価なのに、なぜ人気が続くのか。', 'かんたんで、やった感じがするから。なじんだページや色だらけのページは、学んだように見え、感じられる。', ['先生が自分でテストすることを禁止しているから。', '2013年のまとめで高く評価されたから。', 'テストより努力が要るから。'], 'がんばった感じは、学びと同じではない。'],
        ['ある看護の学生は40ページのノートがあり、2週間後の試験の前に3回線をひいて読み返すつもりです。証拠にいちばん合う変え方は？', 'ノートを練習問題に変え、2週間のうち何日かに分けて、記憶から答える。', ['3回でなく4回読み返す。', '話題を分けるため、もっと多くの色で線をひく。', 'ノートをもっときれいな字で写し直す。'], '効果の低い方法を、効果の高い2つ、練習テストと分散に取りかえる。']],
      x: [['Dunlosky (2013) writes that many students believe ineffective strategies are the most effective, partly because they "squeak by" on exams after an all-nighter. Why is passing the next day weak evidence that a method works?', 'Passing tomorrow shows short-term performance; the method may still leave little for later courses, and the student never sees that long-term cost.', ['Because all-nighters always lead to failing.', 'Because exams never measure learning.', 'Because passing is strong evidence for everything.'], 'Short-term success hides long-term forgetting.'],
        ['Seneca (about AD 65) told Lucilius that "everywhere means nowhere" and that he should "linger among a limited number of master-thinkers, and digest their works". Which modern study advice is closest?', 'Study fewer sources deeply and return to them, instead of skimming many sources once.', ['Read as many different books as possible, once each.', 'Never read anything twice.', 'Only read summaries of books.'], 'Depth and returning to material beat broad, shallow exposure.']],
      xj: [['ダンロスキー（2013）は、多くの学生が効果の低い方法をいちばん効くと信じており、その理由の1つは、徹夜のあとでも試験を「なんとか切りぬける」からだと書く。次の日に合格することが、その方法が効く証拠として弱いのはなぜ？', '明日の合格はすぐの成績しか示さない。その方法ではあとの授業のために少ししか残らないかもしれず、学生はその長い目でのコストを見ない。', ['徹夜はかならず不合格になるから。', '試験は学びをまったく測らないから。', '合格は何についても強い証拠だから。'], 'すぐの成功は、長い目での忘却をかくす。'],
        ['セネカ（紀元65年ごろ）はルキリウスに「どこにでもいるのは、どこにもいないこと」と言い、「限られた数の大思想家のもとにとどまり、その作品を消化せよ」と書いた。今の勉強のすすめでいちばん近いのは？', '少ない資料を深く学び、何度もそこにもどる。たくさんの資料を1回ずつ流し読みしない。', ['できるだけ多くの本を1回ずつ読む。', '何も2回は読まない。', '本の要約だけ読む。'], '深さと、もどって学ぶことが、広く浅くにまさる。']],
      f: { tr: 'Look at the last thing you studied with a highlighter or by rereading. Turn it into five questions you must answer from memory. Answer them tomorrow without looking, then check. Write three sentences: how many you got right, and what this showed that rereading did not.',
        trj: '最後に線をひいたり読み返したりして勉強したものを見る。それを、記憶から答える問い5つに変える。明日、見ないで答えてから確かめる。3文：いくつ正しかったか、読み返しでは分からなかったことで、これで分かったことは何か。',
        tm: 'I had highlighted a chapter on the French Revolution. From it I wrote five questions, such as "What were the three estates?" and "Why did bread prices matter?" The next day I answered three correctly. Rereading had made the chapter feel known, but the test showed I could not explain the causes in my own words, so that is what I will study next.',
        tmj: 'フランス革命の章に線をひいていた。そこから「3つの身分とは？」「パンの値段はなぜ大事だったか」のような問いを5つ書いた。次の日、3つ正しく答えられた。読み返しでは章が分かった気がしたが、テストで、原因を自分のことばで説明できないと分かった。次はそこを勉強する。',
        refs: ['John Dunlosky and others, "Improving Students’ Learning With Effective Learning Techniques", Psychological Science in the Public Interest (2013)', 'Jeffrey D. Karpicke, Andrew C. Butler and Henry L. Roediger III, "Metacognitive Strategies in Student Learning", Memory (2009)', 'Seneca, Moral Letters to Lucilius, Letter 2'] },
      ...RD(src('John Dunlosky, "Strengthening the Student Toolbox: Study Strategies to Boost Learning", American Educator (Fall 2013)', 'ジョン・ダンロスキー「学生の道具箱を強くする：学びを高める勉強法」『American Educator』（2013年秋）（英語）', 'https://www.aft.org/ae/fall2013/dunlosky', 57,
          'Make a table of the ten strategies with their ratings. Why did the authors include rereading and highlighting at all? What does Dunlosky say about how textbooks for teachers cover these strategies?', '10の方法と評価の表を作る。著者たちは、なぜ読み返しや線ひきも調べたのか。教師向けの教科書がこれらの方法をどう扱っているとダンロスキーは言うか。'),
        src('Seneca, Moral Letters to Lucilius, Letter 2, "On Discursiveness in Reading" (about AD 65; trans. R. M. Gummere, 1917)', 'セネカ『ルキリウスへの手紙』第2の手紙「あちこち読むことについて」（紀元65年ごろ。R・M・ガミア英訳、1917年）（英語）',
          'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_2', 7,
          'What does Seneca compare scattered reading to? What daily habit does he recommend? Is it closer to rereading or to retrieval?', 'セネカは、あちこち読むことを何にたとえるか。毎日のどんな習慣をすすめるか。それは読み返しと検索のどちらに近いか。'),
        tb('cs', '6.3', 'Test Taking', '6-3-test-taking', 25,
          'Which advice on this page is about preparing (before the test) and which is about the test itself? Which preparation advice matches the "high usefulness" methods?', 'このページのすすめのうち、テストの前の準備はどれで、テスト中のことはどれか。準備のすすめで「効果が高い」方法に合うのはどれか。'),
        qp('psy', 8, 'personal-application-questions', 15)),
      px: [['Name the two "high usefulness" techniques and say what each means.', 'Practice testing: retrieving from memory with questions or flashcards. Distributed practice: spreading study over time.', 'The two winners of the 2013 review.'],
        ['Name three "low usefulness" techniques from the lecture.', 'Rereading, highlighting and summarizing.', 'They are low, not useless: they can support better methods.'],
        ['Explain self-explanation with an example.', 'Explaining to yourself how new information connects to what you know, e.g. "Photosynthesis needs light, which is why plants grow toward windows."', 'Rated moderate.'],
        ['Write two elaborative interrogation questions for the fact "Water expands when it freezes."', 'Why does water expand when it freezes? Why does this make ice float and pipes burst?', 'Ask why, then answer.'],
        ['What did the 2009 survey find about how students study?', 'About 84 percent reread, and more than half said rereading was their top method; very few chose self-testing.', 'Common methods are not always the best.'],
        ['How can a highlighter be used well?', 'To choose what to quiz yourself on later, not as the main way of learning.', 'Marking is the start, not the event.']],
      pxj: [['「効果が高い」2つの方法の名前と、それぞれの意味。', '練習テスト：問いやカードで記憶から引き出す。分散練習：勉強を時間に分ける。', '2013年のまとめの勝者2つ。'],
        ['この講から「効果が低い」方法を3つ。', '読み返し・線ひき・要約。', '低いが、役に立たないわけではない。よい方法をささえられる。'],
        ['自己説明を例で説明する。', '新しい情報が知っていることとどうつながるかを自分に説明すること。たとえば「光合成には光が要る。だから植物は窓のほうへのびる」。', '評価は中くらい。'],
        ['「水はこおるとふくらむ」という事実に、精緻化質問を2つ書く。', 'なぜ水はこおるとふくらむのか。なぜそれで氷はうき、水道管がわれるのか。', 'なぜと問い、答える。'],
        ['2009年の調査は、学生の勉強のしかたについて何を見つけたか。', '約84%が読み返し、半分以上が読み返しを一番の方法と答えた。自分でテストをえらんだ人はとても少なかった。', 'よく使われる方法がいちばんよいとはかぎらない。'],
        ['蛍光ペンをうまく使うには？', 'あとで自分をテストするところをえらぶために使う。学ぶ中心にはしない。', '印は始まりで、本番ではない。']]
    },
    lls6: {
      w: ['The illusion of explanatory depth is feeling that we understand how something works much more deeply than we really do.',
        'Trying to write a step-by-step explanation showed people the gaps, so their ratings of their own understanding dropped.',
        'Explaining without the book tests whether she can produce the ideas; a second easy reading only tests recognition.'],
      wj: ['説明の深さの錯覚は、ものがどう動くかを、本当よりずっと深く分かっていると感じること。',
        '1歩ずつの説明を書こうとすると、すき間が見えたので、自分の理解の点数が下がった。',
        '本なしで説明すると、考えを自分で出せるかをためせる。2回めのかんたんな読みは、見て分かるかだけをためす。'],
      q: [['Why is recognizing a page not the same as knowing it?', 'Recognition only needs a feeling of familiarity when you see the material; knowing means you can produce or use it without seeing it.', ['Recognition is always harder than recall.', 'Recognizing a page means you can explain it.', 'Familiarity is the best sign of learning.'], 'Familiarity and partial access fool our sense of knowing.'],
        ['A student rates her understanding of how vaccines work as 6 out of 7. What is the quickest honest check?', 'Write or say a step-by-step explanation of how a vaccine leads to protection, without notes, and then rate again.', ['Read the vaccine page again to confirm the rating.', 'Ask a friend whether 6 sounds right.', 'Raise the rating to 7 to stay motivated.'], 'Explaining exposes the gaps that a feeling of knowing hides.']],
      qj: [['ページを見て分かることが、知っていることと同じでないのはなぜか。', '見て分かるには、見たときのなじみの感じがあればよい。知っているとは、見ないで自分で出したり使ったりできること。', ['見て分かるほうが思い出すよりいつもむずかしいから。', 'ページが分かれば説明もできるから。', 'なじみの感じが学びのいちばんの目じるしだから。'], 'なじみと「一部だけ知っている」が、分かったという感じをだます。'],
        ['ある学生は、ワクチンのしくみの理解を7点中6点と評価しています。いちばん速くて正直な確かめ方は？', 'ノートなしで、ワクチンがどう体を守るかを1歩ずつ書くか言い、それからもう一度評価する。', ['評価を確かめるため、ワクチンのページを読み返す。', '友だちに6点でよさそうか聞く。', 'やる気のため7点に上げる。'], '説明すると、分かった感じがかくしていたすき間が見える。']],
      x: [['Willingham (2003–04) says two cues guide our feeling of knowing: "familiarity" and "partial access". Which situation is partial access?', 'You remember a few key words and related facts about a topic, so you feel you know it, but you cannot answer a full question.', ['You have never heard of the topic at all.', 'You can explain the topic completely without notes.', 'You forgot the topic because of sleep.'], 'Knowing part of something, or related material, creates a false feeling of knowing the whole.'],
        ['In Plato’s Apology, Socrates says he questioned politicians, poets and craftsmen who were thought wise, and found that each "knows nothing, and thinks that he knows". How does this match the 2002 zipper study?', 'Both show people who feel they understand, until they are asked to explain step by step and the gaps appear.', ['Both show that experts always know less than beginners.', 'Both prove that questioning makes people forget.', 'Neither is about understanding.'], 'Questioning that asks for explanation is an old cure for an old illusion.']],
      xj: [['ウィリンガム（2003〜04）は、分かったという感じを決める手がかりは「なじみ」と「一部だけ取り出せること（部分的アクセス）」の2つだと言う。部分的アクセスの場面は？', 'ある話題についていくつかの大事な語や関連の事実を覚えているので、分かった気がするが、まとまった問いには答えられない。', ['その話題をまったく聞いたことがない。', 'ノートなしで話題をすべて説明できる。', 'ねむって話題を忘れた。'], '一部や関連のことを知っていると、全体を知っているという、まちがった感じが生まれる。'],
        ['プラトン『ソクラテスの弁明』で、ソクラテスは、かしこいと思われていた政治家・詩人・職人に問いかけ、それぞれが「何も知らないのに知っていると思っている」と分かったと言う。これは2002年のファスナーの研究とどう合うか。', 'どちらも、分かっていると感じている人が、1歩ずつ説明するよう問われると、すき間が見えることを示す。', ['どちらも、専門家はいつも初心者より知らないと示す。', 'どちらも、問いかけると人は忘れると証明する。', 'どちらも理解についての話ではない。'], '説明を求める問いかけは、古い錯覚への古い薬。']],
      f: { tr: 'Choose an everyday object or process you think you understand (a bicycle gear, a fridge, how rain forms). Rate your understanding from 1 to 7. Then write a step-by-step explanation without looking anything up. Rate again. Write three sentences: where you got stuck and how your rating changed.',
        trj: '分かっていると思う身近なものかしくみを1つえらぶ（自転車のギア、冷蔵庫、雨のでき方など）。理解を1〜7で評価する。それから、何も調べずに1歩ずつの説明を書く。もう一度評価する。3文：どこでつまったか、評価がどう変わったか。',
        tm: 'I chose a refrigerator and first rated myself 5. When I tried to explain it, I could say that it pushes heat out at the back, but I could not explain how a liquid that evaporates inside takes heat away, or what the compressor does. My second rating was 2. The gap is the cooling cycle itself, so that is what I need to look up.',
        tmj: '冷蔵庫をえらび、最初は5点にした。説明しようとすると、後ろから熱を出すことは言えたが、中で蒸発する液体がどう熱をうばうのか、コンプレッサーが何をするのかは説明できなかった。2回めの評価は2点。すき間は冷やすしくみそのものなので、そこを調べる必要がある。',
        refs: ['Leonid Rozenblit and Frank Keil, "The Misunderstood Limits of Folk Science: An Illusion of Explanatory Depth", Cognitive Science (2002)', 'Plato, Apology (trans. Benjamin Jowett)'] },
      ...RD(src('Plato, Apology (about 399 BC; trans. Benjamin Jowett), from the beginning of the speech through the questioning of Meletus', 'プラトン『ソクラテスの弁明』（紀元前399年ごろ。B・ジョウエット英訳）の、話のはじめからメレトスへの問いかけまで（英語）',
          GB(1656), 48,
          'Why did Socrates go to the politicians, poets and craftsmen? What did he find each group thought it knew? When he questions Meletus about who makes the young better, what happens to Meletus’s confident claims?', 'ソクラテスはなぜ政治家・詩人・職人のところへ行ったのか。それぞれが何を知っていると思っていたか。若者をだれが良くするのかとメレトスに問うと、メレトスの自信ある主張はどうなるか。'),
        WL('ae/winter2003-2004/willingham', 'Why Students Think They Understand—When They Don’t', 'Winter 2003–2004', '2003〜2004年冬', 22,
          'Explain "familiarity" and "partial access" with one example each. What does Willingham suggest teachers and students do about them?', '「なじみ」と「部分的アクセス」を例1つずつで説明する。ウィリンガムは、教師と学生がそれにどう対処することをすすめるか。'),
        IES('Recommendation 6, "Help students allocate study time efficiently" (pp. 23–28)', 'の推奨6「勉強の時間をうまく割り当てる」（23〜28ページ）', 23,
          'What is a "delayed judgment of learning", and why is it more accurate than a judgment made right after studying?', '「時間をおいた学びの判断」とは何か。勉強の直後の判断より正確なのはなぜか。'),
        tb('cs', '7.6', 'Metacognition', '7-6-metacognition', 14,
          'What is metacognition? Which habits on this page help you notice what you do not yet understand?', 'メタ認知とは何か。このページの習慣のうち、まだ分かっていないことに気づくのを助けるのはどれか。'),
        qp('cs', 7, 'rethinking', 15)),
      px: [['Define the illusion of explanatory depth.', 'Feeling that we understand how something works much more deeply than we actually do.', 'Named by Rozenblit and Keil in 2002.'],
        ['What objects did the 2002 study use, and what task broke the illusion?', 'Everyday objects such as a zipper, a flush toilet and a cylinder lock; writing a detailed step-by-step explanation.', 'Explanation, not rating, revealed the gaps.'],
        ['What is the illusion of fluency in studying?', 'Mistaking the ease of rereading familiar material for knowing it.', 'Ease feels like knowledge.'],
        ['Give two ways to check understanding without a test from a teacher.', 'Explain the topic aloud from memory to an imaginary student; write or draw how it works without notes.', 'Both force production.'],
        ['Why should you check understanding a while after studying rather than right away?', 'Right after studying, the material is fresh and feels known; a delay shows what you will really remember.', 'Delayed judgments are more accurate.'],
        ['What should you do with the places where you get stuck while explaining?', 'Treat them as your study list: look them up, then try explaining again later.', 'Getting stuck is useful information.']],
      pxj: [['説明の深さの錯覚を説明する。', 'ものがどう動くかを、本当よりずっと深く分かっていると感じること。', '2002年にローゼンブリットとカイルが名づけた。'],
        ['2002年の研究はどんなものを使い、どんな作業で錯覚がこわれたか。', 'ファスナー・水洗トイレ・シリンダー錠のような身近なもの。くわしい1歩ずつの説明を書くこと。', '評価ではなく説明がすき間を見せた。'],
        ['勉強の「すらすら感の錯覚」とは？', 'なじんだ内容を読み返すかんたんさを、知っていることと取りちがえること。', 'かんたんさは知識のように感じる。'],
        ['先生のテストなしで理解を確かめる方法を2つ。', '想像の学生に、記憶から声に出して説明する。ノートなしで、しくみを書くか絵にする。', 'どちらも自分で出させる。'],
        ['理解を確かめるのは、勉強の直後より少しあとがよいのはなぜか。', '直後は内容が新しく、分かった気がする。時間をおくと、本当に覚えていることが分かる。', '時間をおいた判断のほうが正確。'],
        ['説明していてつまったところは、どうするとよいか。', '勉強のリストにする。調べて、あとでもう一度説明してみる。', 'つまることは役に立つ情報。']]
    },
    lls7: {
      w: ['The "matching" idea says people learn more when teaching fits their preferred style, for example visual or auditory.',
        'The 2008 review found very few studies with the right design, and those mostly found no benefit from matching.',
        'A map is visual content, so the best method is to look at it, whatever style he prefers.'],
      wj: ['「合わせる」考えは、見る・聞くなど、好きなスタイルに合わせて教えると、よく学べるというもの。',
        '2008年のまとめでは、正しい作りの研究はとても少なく、その多くは合わせても効果がなかった。',
        '地図は見る内容なので、どのスタイルが好きでも、見て学ぶのがいちばんよい。'],
      q: [['Why did Pashler and colleagues say a special study design was needed to test learning styles?', 'Only if students sorted by style are randomly taught in matching and non-matching ways can you see whether matching itself causes more learning.', ['Because learning styles cannot be measured at all.', 'Because surveys of teachers are enough evidence.', 'Because every student has the same style.'], 'Without random assignment to matching and non-matching teaching, a benefit cannot be shown.'],
        ['A friend who calls himself a kinesthetic learner wants to learn the pronunciation of Chinese tones by building models instead of listening. What advice fits the evidence?', 'Listen and repeat, with feedback, because pronunciation is sound content; he can add movement only as extra support.', ['Only build models, because he is kinesthetic.', 'Avoid listening, because it is not his style.', 'Give up, because tones do not fit his style.'], 'Match the method to the content, not to the label.']],
      qj: [['パシュラーたちが、学習スタイルを調べるには特別な研究の作りが要ると言ったのはなぜか。', 'スタイルで分けた学生を、合う教え方と合わない教え方にランダムに分けたときにだけ、合わせることそのものが学びを増やすかが分かるから。', ['学習スタイルはまったく測れないから。', '教師へのアンケートで十分な証拠だから。', 'どの学生も同じスタイルだから。'], '合う教え方と合わない教え方へのランダムな割り当てがなければ、効果は示せない。'],
        ['自分を「体で学ぶタイプ」だと言う友だちが、中国語の声調の発音を、聞くかわりに模型を作って覚えたいと言う。証拠に合うすすめは？', '発音は音の内容なので、聞いてまね、直してもらう。動きは追加の助けとしてだけ足す。', ['体で学ぶタイプなので、模型だけ作る。', '自分のスタイルではないので、聞くのをさける。', 'スタイルに合わないので、あきらめる。'], '方法はラベルではなく内容に合わせる。']],
      x: [['Willingham (2018) adds a "new twist": people do act on their learning preferences, for example a "visualizer" thinks in pictures when given the choice. Does this rescue the matching idea?', 'No. People may prefer and use a style, but using it does not make them learn more; preferences and effective methods are different things.', ['Yes, because preferences always predict learning.', 'Yes, because visualizers learn only from pictures.', 'No, because people never have preferences.'], 'A preference is real; a learning benefit from matching it has not been shown.'],
        ['Willingham (2005) writes that most memories are stored "in terms of meaning". Why does this weaken the idea of visual or auditory learners?', 'If what we keep is mostly meaning, not the sense it came through, then the modality of teaching matters less than whether the meaning is understood.', ['It means everyone is a visual learner.', 'It means meaning cannot be taught.', 'It proves memories are stored only as sounds.'], 'Meaning, not modality, is what lasts for most material.']],
      xj: [['ウィリンガム（2018）は「新しいひねり」をくわえる。人は自分の好みにそって行動し、たとえば「絵で考える人」はえらべるなら絵で考える。これで「合わせる」考えは救われるか。', '救われない。人はあるスタイルを好み使うかもしれないが、使ってもよく学べるわけではない。好みと効く方法は別のもの。', ['救われる。好みはいつも学びを予測するから。', '救われる。絵で考える人は絵からしか学ばないから。', '救われない。人には好みがまったくないから。'], '好みは本物。でも好みに合わせる学びの効果は示されていない。'],
        ['ウィリンガム（2005）は、ほとんどの記憶は「意味として」たくわえられると書く。これが「見るタイプ・聞くタイプ」の考えを弱めるのはなぜか。', '残るのがほとんど意味で、どの感覚から入ったかではないなら、教え方の感覚より、意味が分かったかのほうが大事になる。', ['だれもが見るタイプだということになる。', '意味は教えられないということになる。', '記憶は音だけでたくわえられると証明する。'], 'ほとんどの内容で残るのは、感覚ではなく意味。']],
      f: { tr: 'Pick three things you want to learn this month (for example a dance step, a historical event, the shape of a country). For each, write which method fits the content best and why, without mentioning your own style. Then write three sentences: did your answers differ from the style you thought you had?',
        trj: '今月学びたいことを3つえらぶ（たとえばダンスのステップ、歴史のできごと、国の形）。それぞれ、内容にいちばん合う方法と理由を、自分のスタイルにふれずに書く。それから3文：答えは、自分だと思っていたスタイルとちがったか。',
        tm: 'A dance step: watch it, then practice the movement with a mirror, because it is a movement. A historical event: read and explain the causes in words, adding a timeline, because it is about reasons and order. The shape of Chile: look at a map and draw it from memory, because it is visual. I always thought I was an "auditory learner", but none of my three choices was mainly listening, and that seems right.',
        tmj: 'ダンスのステップ：動きなので、見てから鏡で動きを練習する。歴史のできごと：理由と順番なので、読んで原因をことばで説明し、年表をそえる。チリの形：見た目なので、地図を見て記憶から描く。自分は「聞くタイプ」だと思っていたが、3つとも聞くことが中心ではなく、それでよいと思う。',
        refs: ['Harold Pashler, Mark McDaniel, Doug Rohrer and Robert Bjork, "Learning Styles: Concepts and Evidence", Psychological Science in the Public Interest (2008)', 'Daniel T. Willingham, American Educator (2005, 2018)'] },
      ...RD(WL('ae/summer2018/willingham', 'Does Tailoring Instruction to “Learning Styles” Help Students Learn?', 'Summer 2018', '2018年夏', 34,
          'What does Willingham say research has confirmed since 2005? Explain the "new twist" in your own words. What does he suggest teachers do instead?', 'ウィリンガムは、2005年からの研究で何が確かめられたと言うか。「新しいひねり」を自分のことばで説明する。かわりに教師は何をするとよいと言うか。'),
        WL('periodical/american-educator/summer-2005/ask-cognitive-scientist', 'Do Visual, Auditory, and Kinesthetic Learners Need Visual, Auditory, and Kinesthetic Instruction?', 'Summer 2005', '2005年夏', 30,
          'How long has the idea of modality differences been tested? What does "teach in the content’s best modality" mean? Give two examples.', '感覚のちがいの考えは、どれくらい長くためされてきたか。「内容にいちばん合う感覚で教える」とはどういう意味か。例を2つ。'),
        IES('Recommendation 3, "Combine graphics with verbal descriptions" (pp. 13–14)', 'の推奨3「図とことばの説明を組み合わせる」（13〜14ページ）', 9,
          'Why does the guide recommend words and pictures together for everyone, rather than for "visual learners" only?', 'ガイドは、なぜ「見るタイプ」だけでなく、全員にことばと絵の組み合わせをすすめるのか。'),
        tb('cs', '2.4', 'Learning Preferences', '2-4-learning-preferences', 14,
          'Read this section critically. Which claims fit the evidence in this lecture, and which would need a matching study to support them?', 'この節を批判的に読む。どの主張はこの講の証拠に合い、どの主張は「合わせる」研究がないとささえられないか。'),
        qp('cs', 2, 'rethinking', 15)),
      px: [['State the learning-styles "matching" hypothesis in one sentence.', 'People learn more when teaching matches their preferred style, such as visual, auditory or hands-on.', 'This is the claim that was tested.'],
        ['What share of teachers in the 2012 UK and Netherlands survey agreed with learning styles?', 'More than 90 percent.', 'A belief can be very common and still lack evidence.'],
        ['Describe the study design that would prove the matching idea.', 'Sort students by style, randomly teach each group in a matching or non-matching way, and test whether matching gives more learning.', 'Random assignment is the key.'],
        ['What helps learning more than matching style, according to the lecture?', 'Matching the method to the content, and combining words with pictures.', 'Content, not the learner’s label.'],
        ['People do differ. In which ways do the lecture and research say they differ?', 'In preferences, abilities and background knowledge.', 'Differences are real; the matching benefit is not shown.'],
        ['Why might the learning-styles idea feel true to people?', 'People notice they enjoy some formats more, and enjoyment feels like learning; it also flatters individuality.', 'Feeling is not evidence.']],
      pxj: [['学習スタイルの「合わせる」仮説を1文で言う。', '見る・聞く・体を動かすなど、好きなスタイルに合わせて教えると、よく学べる。', 'これがためされた主張。'],
        ['2012年のイギリスとオランダの調査で、学習スタイルに賛成した教師の割合は？', '90%より多い。', 'よく信じられていても、証拠がないことがある。'],
        ['「合わせる」考えを証明できる研究の作りを説明する。', '学生をスタイルで分け、それぞれを合う教え方と合わない教え方にランダムに分け、合わせると学びが増えるかテストする。', 'ランダムな割り当てがかぎ。'],
        ['この講によると、スタイルに合わせるより学びを助けるのは？', '方法を内容に合わせること、ことばと絵を組み合わせること。', '学ぶ人のラベルではなく内容。'],
        ['人はたしかにちがう。この講と研究によると、どこがちがうか。', '好み・能力・前からの知識。', 'ちがいは本物。合わせる効果が示されていないだけ。'],
        ['学習スタイルの考えが本当に感じられるのはなぜかもしれないか。', 'ある形式のほうが楽しいと気づき、楽しさは学びのように感じる。また、自分らしさをほめてくれる。', '感じは証拠ではない。']]
    },
    lls8: {
      w: ['Chunking groups separate pieces of information into larger units that mean something, such as a familiar chess pattern.',
        'With random positions there were no familiar patterns to chunk, so the master’s advantage disappeared.',
        'Common phrases are chunks of language; knowing them lets her read several words as one unit.'],
      wj: ['チャンク化は、ばらばらの情報を、意味のある大きなまとまりにすること。たとえば見なれたチェスの形。',
        '駒がでたらめだと、まとめられる見なれた形がないので、名人の強みが消えた。',
        'よく使う言い回しは、ことばのチャンク。知っていれば、いくつかの語を1つのまとまりとして読める。'],
      q: [['Why does basic knowledge matter even in an age of search engines?', 'Chunks are built from pieces you already know well; without stored basics, working memory fills up with separate pieces and you cannot see the bigger patterns.', ['Because search engines are always wrong.', 'Because working memory has no limit.', 'Because experts never use outside information.'], 'You can only think with what you hold in mind, and knowledge makes each chunk bigger.'],
        ['A new nurse feels overwhelmed by a patient monitor with many numbers, while a senior nurse glances once and spots a problem. Which explanation fits this lecture best?', 'The senior nurse has learned familiar patterns of numbers as chunks, so she sees a few meaningful units where the new nurse sees many separate numbers.', ['The senior nurse has a stronger general memory.', 'The new nurse is not intelligent.', 'The monitor shows different numbers to each nurse.'], 'Like chess masters, experts see patterns built from experience, not better raw memory.']],
      qj: [['検索エンジンのある時代でも、基本の知識が大事なのはなぜか。', 'チャンクは、よく知っている部品から作られる。基本がたくわえられていないと、作業記憶がばらばらの部品でいっぱいになり、大きな形が見えない。', ['検索エンジンはいつもまちがっているから。', '作業記憶には限りがないから。', '専門家は外の情報を使わないから。'], '考えるのは頭にあるもので。知識がチャンクを大きくする。'],
        ['新人の看護師は数字の多い患者モニターにあっとうされるが、ベテランは一目見て問題に気づく。この講にいちばん合う説明は？', 'ベテランは数字の見なれた形をチャンクとして学んでいるので、新人にはばらばらの数字が、少しの意味あるまとまりに見える。', ['ベテランのほうが全体に記憶力が強い。', '新人は頭がよくない。', 'モニターが看護師ごとにちがう数字を見せる。'], 'チェスの名人と同じく、専門家は経験から作った形を見る。記憶力そのものが強いのではない。']],
      x: [['Willingham (2002) says new knowledge is first often "inflexible": tied to its surface structure. What is an example of inflexible knowledge?', 'A student can solve a problem about trains meeting but fails a problem with the same math about two runners, because she learned it as a "train problem".', ['A student who has never heard of the topic.', 'An expert who explains the deep principle in many settings.', 'A student who forgets everything overnight.'], 'Inflexible knowledge is meaningful but narrow; it is a normal first step toward expertise.'],
        ['William James (1899) wrote that we take in new experience through an "apperceiving mass" of old ideas. How does this connect to chunking?', 'Both say that what we already know shapes what we can notice and keep; old knowledge gives the patterns new information fits into.', ['Both say old ideas should be forgotten first.', 'Both say memory works best with no prior knowledge.', 'James was writing about computers.'], 'Prior knowledge is the frame for new learning.']],
      xj: [['ウィリンガム（2002）は、新しい知識ははじめ「やわらかくない」、つまり表面の形にしばられることが多いと言う。やわらかくない知識の例は？', '列車が出会う問題は解けるが、同じ計算で2人のランナーの問題になると解けない。「列車の問題」として覚えたから。', ['その話題を聞いたこともない学生。', '深い原理を多くの場面で説明できる専門家。', '一晩ですべて忘れる学生。'], 'やわらかくない知識は意味はあるがせまい。専門家への、ふつうの最初の1歩。'],
        ['ウィリアム・ジェイムズ（1899）は、新しい経験は古い考えの「統覚の集まり」を通して取りこまれると書いた。これはチャンク化とどうつながるか。', 'どちらも、すでに知っていることが、気づけて残せることを形づくると言う。古い知識が、新しい情報の入る形をあたえる。', ['どちらも、古い考えはまず忘れるべきだと言う。', 'どちらも、前の知識がないほど記憶はよいと言う。', 'ジェイムズはコンピューターについて書いていた。'], '前の知識が、新しい学びのわく。']],
      f: { tr: 'Try this memory test on yourself: look for ten seconds at the letter string "NHKBBCCNNKBS" and write it down; then at "QZXRWPLMTVJD". Compare. Then write three sentences: why the first was easier, and one area where you already "see chunks" that a beginner would not.',
        trj: '自分でこの記憶テストをする。「NHKBBCCNNKBS」を10秒見て書き、次に「QZXRWPLMTVJD」で同じことをする。くらべる。それから3文：なぜ1つめがかんたんだったか、初心者には見えないが自分にはもう「チャンクが見える」分野を1つ。',
        tm: 'I got all twelve letters of the first string and only six of the second. The first string is four TV networks I know (NHK, BBC, CNN, KBS), so I held four chunks instead of twelve letters. In cooking, I see "make a roux" as one step, while a beginner sees butter, flour, heat and stirring as four separate things to remember.',
        tmj: '1つめは12字ぜんぶ、2つめは6字だけ書けた。1つめは知っている4つの放送局（NHK・BBC・CNN・KBS）なので、12字ではなく4つのチャンクを持てた。料理では、自分には「ルーを作る」が1つの手順に見えるが、初心者にはバター・小麦粉・火・まぜるという4つの別のことに見える。',
        refs: ['William G. Chase and Herbert A. Simon, "Perception in Chess", Cognitive Psychology (1973)', 'Adriaan de Groot, Thought and Choice in Chess (1946; English 1965)', 'William James, Talks to Teachers on Psychology (1899), ch. XIV'] },
      ...RD(WL('ae/winter2002/willingham', 'Inflexible Knowledge: The First Step to Expertise', 'Winter 2002', '2002年冬', 29,
          'What is the difference between rote, inflexible and flexible knowledge? What does Willingham mean by "surface structure" and "deep structure"? How do experts differ?', '丸暗記の知識・やわらかくない知識・やわらかい知識のちがいは？ウィリンガムの言う「表面の形」と「深い形」とは？専門家はどうちがうか。'),
        JT('Chapter XIV, "Apperception"', 'の第14章「統覚」', 23,
          'What is the "apperceiving mass"? Give James’s or your own example of two people who see the same thing differently because of what they already know.', '「統覚の集まり」とは何か。前から知っていることのせいで、同じものをちがって見る2人の例を、ジェイムズのものか自分のもので。'),
        JT('Chapter XIII, "The Acquisition of Ideas"', 'の第13章「考えを身につけること」', 17,
          'Why does James say that "words, words, words" make up a larger and larger part of what we learn? How do words act like chunks?', 'ジェイムズは、なぜ「ことば、ことば、ことば」が学ぶことのますます大きな部分になると言うのか。ことばはどうチャンクのようにはたらくか。'),
        tb('psy', '7.1', 'What Is Cognition?', '7-1-what-is-cognition', 14,
          'What are concepts, prototypes and schemata? How is a schema like a chess master’s pattern?', '概念・プロトタイプ・スキーマとは何か。スキーマはチェスの名人の形とどう似ているか。'),
        tb('psy', '7.4', 'What Are Intelligence and Creativity?', '7-4-what-are-intelligence-and-creativity', 12,
          'What is the difference between fluid and crystallized intelligence? Which one does expertise mainly build?', '流動性知能と結晶性知能のちがいは？専門性がおもに育てるのはどちらか。'),
        qp('psy', 7, 'critical-thinking-questions', 15)),
      px: [['Define chunking and give an example from daily life.', 'Grouping pieces into meaningful units, such as remembering a phone number as three groups instead of eleven digits.', 'Fewer, bigger units.'],
        ['How many pieces did the master and the beginner place after five seconds with real positions?', 'About 16 for the master and about 4 for the beginner.', 'A big difference with real positions only.'],
        ['What did the random-position test show?', 'The master’s advantage came from knowing game patterns, not from a better memory in general.', 'No patterns, no advantage.'],
        ['About how many chunks can working memory hold at once?', 'About four.', 'Expertise makes each chunk bigger, not the number larger.'],
        ['Explain why beginners feel overloaded when learning a new field.', 'Everything is a separate piece for them, so working memory fills quickly; experts hold the same information in a few chunks.', 'Overload is a sign of few chunks, not low ability.'],
        ['How could a language learner use chunking on purpose?', 'Learn and practice whole phrases (such as "on the other hand") instead of single words, so reading and speaking use bigger units.', 'Phrases are chunks.']],
      pxj: [['チャンク化を説明し、日常の例を1つ。', 'ばらばらの部品を意味のあるまとまりにすること。たとえば電話番号を11けたでなく、3つのまとまりで覚える。', '少なく、大きなまとまり。'],
        ['本物の局面を5秒見たあと、名人と初心者はそれぞれ駒をいくつ置けたか。', '名人は約16、初心者は約4。', '本物の局面でだけ大きな差。'],
        ['でたらめな局面のテストは何を示したか。', '名人の強みは、全体の記憶力ではなく、ゲームの形を知っていることから来ていた。', '形がなければ強みもない。'],
        ['作業記憶が一度に持てるのは、およそいくつのチャンクか。', '約4つ。', '専門性はチャンクの数ではなく大きさを増やす。'],
        ['新しい分野を学ぶとき、初心者があっとうされると感じるのはなぜか説明する。', '初心者にはすべてがばらばらの部品なので、作業記憶がすぐいっぱいになる。専門家は同じ情報を少しのチャンクで持つ。', 'あっとうされるのはチャンクが少ないしるしで、能力が低いしるしではない。'],
        ['語学の学習者は、チャンク化をわざとどう使えるか。', '1語ずつでなく、まとまった言い回し（「on the other hand」など）で覚えて練習すると、読み書きが大きなまとまりでできる。', '言い回しはチャンク。']]
    },
    lls9: {
      w: ['Deliberate practice targets specific weaknesses, sits just beyond your comfort zone and includes fast feedback.',
        'Ericsson said the "rule" was a misreading: 10,000 hours is not a magic number and the time needed differs by field.',
        'Playing easy songs he already knows is not deliberate practice; working slowly on one hard part with feedback is.'],
      wj: ['意図的な練習は、具体的な弱点をねらい、楽にできる範囲を少しこえ、すぐのフィードバックがある練習。',
        'エリクソンは、その「ルール」は読みちがいだと言った。1万時間は魔法の数ではなく、要る時間は分野でちがう。',
        'もう知っているやさしい曲をひくのは意図的な練習ではない。むずかしい1か所をゆっくり、フィードバックつきで練習するのがそう。'],
      q: [['Why does "just practicing more" often stop making people better?', 'Repeating what you can already do runs on autopilot; without targeting weaknesses and getting feedback, the hours do not push the skill further.', ['Because practice always makes skills worse.', 'Because the brain stops learning at age 20.', 'Because feedback makes practice slower.'], 'Hours only help when they are the right kind of hours.'],
        ['A junior programmer has coded for two years but still struggles with debugging. Which plan is closest to deliberate practice?', 'Each week, work on a set of buggy programs slightly harder than last week, time herself, and compare her fixes with a senior colleague’s.', ['Keep writing the same kind of simple programs she already knows.', 'Watch videos of other people coding without trying anything.', 'Wait until the skill comes with more years in the job.'], 'Targeted, slightly too hard, with feedback.']],
      qj: [['「ただもっと練習する」だけでは、うまくならなくなることが多いのはなぜか。', 'できることのくり返しは自動運転で進む。弱点をねらい、フィードバックを受けなければ、時間をかけても技能はそれ以上のびない。', ['練習はいつも技能を悪くするから。', '脳は20才で学ばなくなるから。', 'フィードバックは練習をおそくするから。'], '時間が効くのは、正しい種類の時間のときだけ。'],
        ['ある新人プログラマーは2年コードを書いてきたが、まだバグ直しが苦手です。意図的な練習にいちばん近い計画は？', '毎週、先週より少しむずかしいバグのあるプログラムにとり組み、時間を計り、直し方を先輩のものとくらべる。', ['もう知っている、かんたんなプログラムを書き続ける。', 'ほかの人がコードを書く動画を、自分はためさずに見る。', '仕事の年数がふえて技能が来るのを待つ。'], 'ねらいをしぼり、少しむずかしく、フィードバックがある。']],
      x: [['Willingham (2004) argues that for knowledge to become long-lasting or a skill automatic, practice must continue "beyond the point of mastery". Why practice something you can already do?', 'Extra practice after mastery makes the skill automatic, which frees working memory for harder thinking, and it protects the memory from fading.', ['Because mastery means you will forget it immediately.', 'Because practice after mastery is always a waste of time.', 'Because automatic skills use more working memory.'], 'Overlearning basics makes room for higher-level work.'],
        ['The 2014 review found that deliberate practice explained about a quarter of skill differences in games, about a fifth in music, and much less in education and jobs. What is the most reasonable conclusion?', 'Deliberate practice matters a lot, but other factors such as starting age, teaching and the field also explain much of the difference.', ['Practice does not matter at all.', 'Practice explains everything about skill.', 'Only talent matters in games.'], 'Practice is a major cause, not the only one.']],
      xj: [['ウィリンガム（2004）は、知識が長く残り、技能が自動になるには、「できるようになったあと」も練習を続ける必要があると言う。もうできることをなぜ練習するのか。', 'できたあとの練習で技能が自動になり、作業記憶がむずかしい考えのために空く。記憶が薄れるのもふせぐ。', ['できたらすぐ忘れるから。', 'できたあとの練習はいつも時間のむだだから。', '自動の技能は作業記憶をもっと使うから。'], '基本の「やりすぎ」が、高い仕事の場所を作る。'],
        ['2014年のまとめでは、意図的な練習は、ゲームでは技能の差の約4分の1、音楽では約5分の1、教育や仕事ではずっと少しを説明した。いちばん筋の通る結論は？', '意図的な練習はとても大事だが、始めた年れい・教え方・分野など、ほかの要因も差の多くを説明する。', ['練習はまったく関係ない。', '練習が技能のすべてを説明する。', 'ゲームでは才能だけが大事。'], '練習は大きな原因の1つで、ただ1つの原因ではない。']],
      f: { tr: 'Choose one skill you practice (an instrument, a sport, a language, writing). Write a 20-minute deliberate practice session: one specific weakness, an exercise just beyond your level, and a way to get feedback. Do it once. Then write three sentences: how it felt compared with your usual practice, and what the feedback showed.',
        trj: '練習している技能を1つえらぶ（楽器・スポーツ・語学・文章など）。20分の意図的な練習を書く：具体的な弱点1つ、自分のレベルを少しこえる練習、フィードバックの得方。1回やる。それから3文：いつもの練習とくらべてどう感じたか、フィードバックで何が分かったか。',
        tm: 'Skill: English speaking. Weakness: I avoid the past tense in stories. Exercise: tell three short stories about last week in exactly one minute each, recorded on my phone. Feedback: listen and count past-tense mistakes. It was much more tiring than chatting, and I found seven mistakes in the first story and three in the third. Usual conversation practice never showed me this pattern.',
        tmj: '技能：英語で話すこと。弱点：話の中で過去形をさけてしまう。練習：先週の短い話を3つ、ちょうど1分ずつ、スマホで録音して話す。フィードバック：聞いて過去形のまちがいを数える。おしゃべりよりずっとつかれ、1つめの話でまちがいが7つ、3つめで3つ見つかった。いつもの会話の練習では、このくせは見えなかった。',
        refs: ['K. Anders Ericsson, Ralf T. Krampe and Clemens Tesch-Römer, "The Role of Deliberate Practice in the Acquisition of Expert Performance", Psychological Review (1993)', 'Brooke N. Macnamara, David Z. Hambrick and Frederick L. Oswald, "Deliberate Practice and Performance in Music, Games, Sports, Education, and Professions", Psychological Science (2014)'] },
      ...RD(WL('ae/spring2004/willingham', 'Practice Makes Perfect—But Only If You Practice beyond the Point of Perfection', 'Spring 2004', '2004年春', 28,
          'What does Willingham say practice beyond mastery does for memory and for working memory? Which skills does he suggest are worth this kind of practice in school?', 'ウィリンガムは、できたあとの練習が記憶と作業記憶に何をすると言うか。学校で、どんな技能にこの練習をする価値があると言うか。'),
        JT('Chapter VIII, "The Laws of Habit"', 'の第8章「習慣の法則」', 27,
          'Find James’s claim that most of our daily activity is "automatic and habitual". How does repetition make skills automatic? Is there a risk in automatic habits for someone who wants to improve?', '日々の活動のほとんどが「自動的で習慣的」だというジェイムズの主張を見つける。くり返しはどう技能を自動にするか。うまくなりたい人にとって、自動の習慣に危険はあるか。'),
        tb('psy', '10.1', 'Motivation', '10-1-motivation', 18,
          'What is the difference between intrinsic and extrinsic motivation? Which kind keeps long, hard practice going, and why?', '内発的動機づけと外発的動機づけのちがいは？長くて大変な練習を続けさせるのはどちらか、なぜか。'),
        tb('cs', '2.1', 'The Power to Learn', '2-1-the-power-to-learn', 11,
          'What does this section say about how the brain changes with learning? Which sentence fits deliberate practice best?', 'この節は、学ぶと脳がどう変わると言うか。意図的な練習にいちばん合う文はどれか。'),
        qp('psy', 7, 'personal-application-questions', 15),
        qp('psy', 10, 'critical-thinking-questions', 15)),
      px: [['List the four features of deliberate practice from the lecture.', 'Designed to improve, focused on specific weaknesses, just beyond your comfort zone, with fast feedback.', 'All four together.'],
        ['What did the 1993 violin study measure, and how?', 'How much solitary practice students had done by age 20, estimated from diaries and interviews.', 'The best had about 10,000 hours.'],
        ['Why is the "10,000-hour rule" misleading?', 'The number is an average from one group; it is not magic, and the amount needed differs by field and person.', 'Ericsson himself rejected it.'],
        ['Why is feedback essential for deliberate practice?', 'Without it you cannot see which errors to fix, so you may repeat mistakes until they become habits.', 'A teacher, a recording or a test can give it.'],
        ['Turn "practice the piano for an hour" into a deliberate practice plan.', 'Pick the two hardest bars, play them slowly at a set tempo, record, listen for errors, and raise the tempo only when they are clean.', 'Specific, hard, with feedback.'],
        ['Besides practice, name two factors that affect skill.', 'Starting age and quality of teaching (also background knowledge and other personal factors).', 'Practice is necessary but not the whole story.']],
      pxj: [['この講から、意図的な練習の4つの特ちょうを書く。', '上達のために作られ、具体的な弱点をねらい、楽な範囲を少しこえ、すぐのフィードバックがある。', '4つそろって。'],
        ['1993年のバイオリンの研究は、何をどう測ったか。', '20才までにひとりでした練習の量を、日記と聞き取りから見積もった。', 'いちばん上の人たちは約1万時間。'],
        ['「1万時間のルール」がまぎらわしいのはなぜか。', 'その数は1つのグループの平均で、魔法の数ではない。要る量は分野や人でちがう。', 'エリクソン本人がしりぞけた。'],
        ['意図的な練習に、フィードバックが欠かせないのはなぜか。', 'それがないと、どのまちがいを直すか分からず、まちがいを習慣になるまでくり返すかもしれない。', '先生・録音・テストがあたえてくれる。'],
        ['「ピアノを1時間練習する」を意図的な練習の計画にする。', 'いちばんむずかしい2小節をえらび、決めたテンポでゆっくりひき、録音して聞き、きれいにひけたときだけテンポを上げる。', '具体的・むずかしい・フィードバックつき。'],
        ['練習のほかに、技能に影響する要因を2つ。', '始めた年れいと教え方の質（前からの知識など、ほかの個人の要因も）。', '練習は必要だが、すべてではない。']]
    },
    lls10: {
      w: ['The protégé effect is learning better because you teach others, or prepare to teach them.',
        'In the 2018 study, teaching helped most when people had to explain from memory, without notes.',
        'Explaining the chapter from memory, as if teaching, combines expecting to teach with retrieval practice.'],
      wj: ['プロテジェ効果は、人に教える、または教える準備をすることで、よく学べること。',
        '2018年の研究では、ノートなしで記憶から説明するとき、教えることがいちばん効いた。',
        '教えるつもりで章を記憶から説明すると、教える準備と検索練習が組み合わさる。'],
      q: [['Why does expecting to teach change how people study, even before they teach?', 'People preparing to teach look for structure, main points and clear explanations, which organizes the memory better.', ['Because they study for a shorter time.', 'Because teachers always have better memories.', 'Because they only read the first page.'], 'A teaching goal changes what you pay attention to while learning.'],
        ['Your study partner offers to explain a chapter to you while reading from her notes. What change would help her learn more?', 'Ask her to close the notes and explain from memory, then check the notes together afterwards.', ['Ask her to read the notes more slowly.', 'Ask her to copy the notes onto slides first.', 'Ask her to let you explain from her notes instead.'], 'Teaching from a script did little; explaining from memory is where the power lies.']],
      qj: [['教えるつもりでいると、教える前から勉強のしかたが変わるのはなぜか。', '教える準備をする人は、組み立て・大事な点・分かりやすい説明を探すので、記憶がよく整理される。', ['勉強する時間が短いから。', '先生はいつも記憶力がよいから。', '最初のページだけ読むから。'], '教えるという目的が、学ぶときに注意を向けるところを変える。'],
        ['勉強仲間が、ノートを読みながら章を説明してくれると言う。仲間がもっと学べるようにする変え方は？', 'ノートをとじて記憶から説明してもらい、あとで2人でノートを確かめる。', ['ノートをもっとゆっくり読んでもらう。', 'まずノートをスライドに写してもらう。', 'かわりに自分が仲間のノートを見て説明する。'], '台本を見て教えてもほとんど効かない。力は記憶から説明することにある。']],
      x: [['Seneca (about AD 65) wrote to Lucilius: "The process is mutual; for men learn while they teach." Which modern finding does this anticipate?', 'The protégé effect: explaining to others strengthens the teacher’s own learning.', ['The spacing effect.', 'The learning styles idea.', 'The forgetting curve.'], 'An ancient observation later tested in experiments.'],
        ['The IES guide recommends asking "deep questions" such as why, how, what if and what is the evidence. Why do these questions help the person who answers them?', 'They make the learner build explanations and causal links, which ties facts together and makes them easier to remember and use.', ['They are shorter than other questions.', 'They can be answered by copying a definition.', 'They make the topic seem easier than it is.'], 'Explaining causes and connections is what teaching asks of you.']],
      xj: [['セネカ（紀元65年ごろ）はルキリウスに「そのはたらきは互いにある。人は教えながら学ぶのだから」と書いた。これはどの今の発見を先取りしているか。', 'プロテジェ効果：人に説明すると、教える人自身の学びが強まる。', ['分散効果。', '学習スタイルの考え。', '忘却曲線。'], '古い観察が、のちに実験でためされた。'],
        ['IES のガイドは、なぜ・どのように・もし…なら・証拠は何か、のような「深い問い」を問うことをすすめる。答える人にとって、これらの問いが役立つのはなぜか。', '学ぶ人に説明と原因のつながりを作らせ、事実が結びついて、覚えやすく使いやすくなる。', ['ほかの問いより短いから。', '定義を写せば答えられるから。', '話題を本当よりかんたんに見せるから。'], '原因とつながりを説明することは、教えることが求めること。']],
      f: { tr: 'After your next study session, explain the topic for three minutes to an empty chair, a pet or a recording, without notes. Then open your notes and list what you left out or got wrong. Write three sentences: what was hard to explain, and what you will review.',
        trj: '次に勉強したあと、ノートなしで3分間、からのいす・ペット・録音に向かって話題を説明する。それからノートを開いて、言わなかったことやまちがえたことを書き出す。3文：説明しにくかったことと、復習すること。',
        tm: 'I explained supply and demand to my phone recorder. I could describe the two curves, but when I tried to say why price falls when supply rises, I started to repeat myself. My notes showed I had left out the idea of a surplus. Next I will review how a surplus pushes prices down, and then explain it again tomorrow.',
        tmj: 'スマホの録音に向かって、需要と供給を説明した。2本の曲線は説明できたが、供給がふえると値段が下がる理由を言おうとすると、同じことをくり返しはじめた。ノートを見ると、「売れ残り（超過供給）」の考えをぬかしていた。次は売れ残りがどう値段を下げるかを復習し、明日もう一度説明する。',
        refs: ['John F. Nestojko, Dung C. Bui, Nate Kornell and Elizabeth Ligon Bjork, "Expecting to Teach Enhances Learning and Organization of Knowledge in Free Recall of Text Passages", Memory & Cognition (2014)', 'Aloysius Wei Lun Koh and others, "The Learning Benefits of Teaching: A Retrieval Practice Hypothesis", Applied Cognitive Psychology (2018)', 'Seneca, Moral Letters to Lucilius, Letter 7'] },
      ...RD(src('Seneca, Moral Letters to Lucilius, Letter 7, "On Crowds" (about AD 65; trans. R. M. Gummere, 1917)', 'セネカ『ルキリウスへの手紙』第7の手紙「群衆について」（紀元65年ごろ。R・M・ガミア英訳、1917年）（英語）',
          'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_7', 14,
          'What does Seneca advise about the company we keep? Find "for men learn while they teach". Why does he say teaching even a few people is worth it?', 'セネカは、つき合う人についてどうすすめるか。「人は教えながら学ぶ」を見つける。少しの人に教えるだけでも価値があると言うのはなぜか。'),
        IES('Recommendation 7, "Help students build explanations by asking and answering deep questions" (from p. 29)', 'の推奨7「深い問いを問い、答えることで説明を作らせる」（29ページから）', 17,
          'Give three examples of deep questions from the guide. When does the guide say deep questions are most useful?', 'ガイドから深い問いの例を3つ。深い問いがいちばん役立つのはいつだとガイドは言うか。'),
        WL('ae/summer2003/willingham', 'Students Remember...What They Think About', 'Summer 2003', '2003年夏', 32,
          'What factor does Willingham say "trumps most others" in deciding what is remembered? How should a lesson or a study session be planned so that you think about meaning?', 'ウィリンガムは、何が覚えられるかを決めるのに「ほかのほとんどにまさる」要因は何だと言うか。意味を考えるように、授業や勉強をどう組み立てるとよいか。'),
        tb('cs', '7.4', 'Critical Thinking', '7-4-critical-thinking', 12,
          'Which critical-thinking questions in this section could you use when preparing to teach a topic?', 'この節の批判的に考える問いのうち、話題を教える準備に使えるのはどれか。'),
        tb('cs', '2.6', 'Applying What You Know about Learning', '2-6-applying-what-you-know-about-learning', 14,
          'Pick two suggestions from this section and rewrite each as a "teach it" activity.', 'この節のすすめを2つえらび、それぞれ「教えてみる」活動に書き直す。'),
        qp('cs', 6, 'where-do-you-go-from-here', 15)),
      px: [['What is the protégé effect?', 'Learning better because you teach, or prepare to teach, others.', 'The teacher learns too.'],
        ['Describe the 2014 "expecting to teach" study.', 'Two groups studied the same text; one expected a test, the other expected to teach. Both took the same test, and the "teach" group remembered more, especially main ideas.', 'Only the expectation differed.'],
        ['What detail did the 2018 study add?', 'Teaching helped most when people explained without notes; teaching from a script did little.', 'Retrieval is the engine.'],
        ['Do you need a real student to use this effect? Explain.', 'No. Explaining from memory to a friend, a pet or an empty chair works, because the benefit comes mainly from retrieving and organizing.', 'The audience can be imaginary.'],
        ['Write three deep questions about the topic "why leaves change color".', 'Why do leaves turn yellow in autumn? How does shorter daylight cause it? What if a tree were kept in constant light?', 'Why, how, what if.'],
        ['How does preparing to teach connect to lecture 6?', 'Trying to explain shows the gaps that a feeling of understanding hides, so you find what to study.', 'Explanation breaks the illusion of depth.']],
      pxj: [['プロテジェ効果とは何か。', '人に教える、または教える準備をすることで、よく学べること。', '教える人も学ぶ。'],
        ['2014年の「教えるつもり」の研究を説明する。', '2つのグループが同じ文章を学んだ。1つはテストを、もう1つは教えることを予想した。どちらも同じテストを受け、「教える」グループのほうが、とくに大事な考えをよく覚えていた。', 'ちがうのは予想だけ。'],
        ['2018年の研究がくわえた細かい点は？', 'ノートなしで説明するとき、教えることがいちばん効いた。台本を見て教えてもほとんど効かなかった。', 'エンジンは検索。'],
        ['この効果を使うのに本物の生徒は要るか。説明する。', '要らない。友だち・ペット・からのいすに記憶から説明しても効く。効果はおもに思い出して整理することから来るから。', '聞き手は想像でよい。'],
        ['「なぜ葉の色が変わるのか」について深い問いを3つ書く。', 'なぜ秋に葉は黄色くなるのか。日が短くなるとどうしてそうなるのか。もし木をずっと明るいところに置いたらどうなるか。', 'なぜ・どのように・もし。'],
        ['教える準備は6講とどうつながるか。', '説明しようとすると、分かった感じがかくしていたすき間が見えるので、勉強すべきところが分かる。', '説明が深さの錯覚をこわす。']]
    },
    lls11: {
      w: ['Hypercorrection means that confident errors are more likely to be fixed after feedback, because the surprise makes the correction stick.',
        'People who first guessed wrong, then saw the answer, later remembered the correct answers better than people who only studied.',
        'Checking the right answer right away turns the mistake into a strong memory; shame or avoiding the answer wastes it.'],
      wj: ['過剰修正効果は、自信のあるまちがいほど、答えを見たあとに直りやすいこと。おどろきが訂正を残す。',
        'まず当てずっぽうでまちがえてから答えを見た人は、ただ学んだ人より、あとで正しい答えをよく覚えていた。',
        'すぐ正しい答えを確かめると、まちがいが強い記憶になる。はずかしがったり答えをさけたりすると、それをむだにする。'],
      q: [['Why can a pretest help even when you get almost every question wrong?', 'Trying to retrieve, even unsuccessfully, prepares the mind to notice and store the right answer when it comes.', ['Because wrong answers are never remembered.', 'Because pretests replace the lesson.', 'Because guessing makes the lesson shorter.'], 'The attempt opens a slot that the answer can fill.'],
        ['A teacher wants to start a lesson on the solar system with a five-question quiz on facts the class has not learned yet. A parent complains that this sets students up to fail. What is the best reply?', 'The quiz is not graded; trying to answer first, then getting the right answers in the lesson, helps students remember them better.', ['The teacher should cancel the quiz, because errors always harm learning.', 'Students should be punished for wrong answers to make them try harder.', 'The quiz should be given only after the unit is finished.'], 'Pre-questions work when stakes are low and feedback follows.']],
      qj: [['ほとんどまちがえても、事前テストが役立つことがあるのはなぜか。', '思い出そうとすると、うまくいかなくても、正しい答えが来たときに気づいてたくわえる準備ができるから。', ['まちがった答えは決して覚えられないから。', '事前テストが授業のかわりになるから。', '当てずっぽうで授業が短くなるから。'], 'ためすことが、答えの入る場所を開ける。'],
        ['ある先生は、太陽系の授業を、まだ習っていない事実の5問の小テストから始めたい。保護者が「失敗させるしくみだ」と文句を言う。いちばんよい答えは？', '小テストは成績に入らない。先に答えようとして、授業で正しい答えを知ると、よく覚えられる。', ['まちがいはいつも学びに悪いので、小テストをやめる。', 'もっとがんばるように、まちがえた生徒をばっする。', '単元が終わってから小テストをする。'], '事前の問いは、成績への重みが小さく、あとに答えがあるときに効く。']],
      x: [['In Plato’s Meno, a boy confidently says that doubling the side of a square doubles its area, finds he is wrong, and becomes puzzled. Socrates asks whether giving him this "torpedo’s shock" did any harm. How does modern research answer?', 'It helps: a confident error, followed by the correct answer, is especially likely to be corrected and remembered (hypercorrection).', ['It harms, because errors always become permanent.', 'It makes no difference at all.', 'It helps only if the error is punished.'], 'Socrates’s puzzle and the hypercorrection effect point the same way.'],
        ['Benjamin Franklin taught himself to write by making short notes on essays, rewriting them from memory days later, then comparing with the original to "discover some of my faults". Which methods from this course does this combine?', 'Retrieval practice (rewriting from memory), spacing (waiting days) and learning from errors with feedback (comparing with the original).', ['Rereading and highlighting.', 'Learning styles and matching.', 'Cramming and multitasking.'], 'A 1700s study routine that fits modern findings.']],
      xj: [['プラトン『メノン』で、少年は自信をもって「正方形の辺を2倍にすると面積も2倍」と言い、まちがいだと分かってとまどう。ソクラテスは、この「シビレエイのひと打ち」が害になったかと問う。今の研究はどう答えるか。', '役に立つ。自信のあるまちがいのあとに正しい答えが来ると、とくに直って覚えられやすい（過剰修正）。', ['害になる。まちがいはいつも一生残るから。', 'まったく変わらない。', 'まちがいをばっするときだけ役立つ。'], 'ソクラテスのとまどいと過剰修正効果は同じ方向をさす。'],
        ['ベンジャミン・フランクリンは、エッセイの短いメモを作り、数日後に記憶から書き直し、もとの文とくらべて「自分の欠点のいくつかを見つけ」て、書き方を自分で学んだ。これはこの授業のどの方法を組み合わせているか。', '検索練習（記憶から書き直す）、分散（数日おく）、フィードバックつきでまちがいから学ぶ（もとの文とくらべる）。', ['読み返しと線ひき。', '学習スタイルと合わせること。', 'つめこみとながら作業。'], '1700年代の勉強法が今の発見に合う。']],
      f: { tr: 'Before you read a new chapter, write answers to five questions about it from your own guesses (look only at the headings). Then read the chapter and mark which guesses were wrong. One day later, answer the same five questions again. Write three sentences: which wrong guesses you now remember best, and how confident you had been.',
        trj: '新しい章を読む前に、見出しだけ見て、その章についての問い5つに自分の予想で答える。それから章を読み、どの予想がまちがっていたかに印をつける。1日後、同じ5つの問いにもう一度答える。3文：まちがえた予想のうち、いまいちばん覚えているのはどれか、そのときどれくらい自信があったか。',
        tm: 'Before reading a chapter on sleep, I guessed that adults need about six hours, that dreams happen only in deep sleep and three other things. Two guesses were wrong. The next day I remembered both corrections perfectly, especially "dreams are most vivid in REM sleep", because I had been very sure of my wrong answer. The surprise made it stick.',
        tmj: '睡眠の章を読む前に、大人に要るのは約6時間、夢は深いねむりのときだけ見る、ほか3つを予想した。2つまちがえていた。次の日、2つの訂正を完ぺきに覚えていた。とくに「夢はレム睡眠でいちばんはっきりする」は、まちがった答えにとても自信があったので、おどろきで残った。',
        refs: ['Nate Kornell, Matthew Jensen Hays and Robert A. Bjork, "Unsuccessful Retrieval Attempts Enhance Subsequent Learning", Journal of Experimental Psychology: Learning, Memory, and Cognition (2009)', 'Brady Butterfield and Janet Metcalfe, "Errors Committed with High Confidence Are Hypercorrected", Journal of Experimental Psychology: Learning, Memory, and Cognition (2001)', 'Plato, Meno (trans. Benjamin Jowett)'] },
      ...RD(src('Plato, Meno (about 380 BC; trans. Benjamin Jowett), from the "torpedo" comparison through the end of Socrates’s questioning of the boy', 'プラトン『メノン』（紀元前380年ごろ。B・ジョウエット英訳）の、「シビレエイ」のたとえから、ソクラテスが少年に問い終わるところまで（英語）',
          GB(1643), 21,
          'What wrong answers does the boy give, and how confident is he? What does Socrates say the boy gained by becoming puzzled? Do you think he "teaches" the boy or not?', '少年はどんなまちがった答えを出し、どれくらい自信があったか。とまどうことで少年が何を得たとソクラテスは言うか。ソクラテスは少年に「教えて」いるか、いないか。'),
        IES('Recommendation 5a, "Use pre-questions to introduce a new topic" (pp. 19–20)', 'の推奨5a「新しい話題を事前の問いで始める」（19〜20ページ）', 8,
          'How does the guide suggest using pre-questions? What does it say about the level of evidence?', 'ガイドは事前の問いをどう使うことをすすめるか。証拠の強さについて何と言うか。'),
        src('Benjamin Franklin, Autobiography (written 1771–1790), the passage on teaching himself to write with the Spectator', 'ベンジャミン・フランクリン『自伝』（1771〜1790年に書かれた）の、『スペクテーター』で書き方を自分で学んだところ（英語）', GB(20203), 8,
          'Write down Franklin’s steps in order. Which step gave him feedback? Why did he wait days before rewriting?', 'フランクリンの手順を順番に書く。どの手順がフィードバックになったか。なぜ数日待ってから書き直したのか。'),
        JT('Chapter IX, "The Association of Ideas"', 'の第9章「考えの連合」', 20,
          'What does James say makes an idea easy to recall? How could a surprising mistake create new associations for the correct answer?', 'ジェイムズは、考えを思い出しやすくするのは何だと言うか。おどろいたまちがいは、正しい答えにどんな新しいつながりを作れるか。'),
        tb('psy', '8.3', 'Problems with Memory', '8-3-problems-with-memory', 32,
          'What kinds of memory errors does this section describe? Which of them could feedback correct, and which are hard to notice by yourself?', 'この節はどんな記憶のまちがいを説明しているか。フィードバックで直せるのはどれで、自分では気づきにくいのはどれか。'),
        tb('cs', '7.5', 'Problem-Solving', '7-5-problem-solving', 5,
          'What does this section say to do after a first attempt fails?', 'この節は、最初のためしがうまくいかなかったあと、どうすることをすすめるか。'),
        qp('psy', 6, 'critical-thinking-questions', 15)),
      px: [['Define the hypercorrection effect.', 'Errors made with high confidence are more likely to be corrected after feedback than errors made with low confidence.', 'Surprise strengthens the correction.'],
        ['What did the 2009 word-pair study compare?', 'Guessing first (and being wrong) before seeing the answer, versus studying the pair for the whole time.', 'Guessing won.'],
        ['Name two conditions that make mistakes useful.', 'Quick feedback with the right answer, and a calm attitude instead of shame.', 'Without feedback, errors can stick.'],
        ['Why might a teacher’s effort to prevent all mistakes reduce learning?', 'Students then never try to retrieve before knowing, and they miss the boost from correcting errors.', 'Error-free is not always best.'],
        ['How would you use a pretest when learning a new language topic?', 'Before the lesson, try to translate a few sentences using the new grammar; then study, check and redo them.', 'Low stakes, then feedback.'],
        ['When can an error become harmful?', 'When no correct answer follows, so the wrong answer is repeated and remembered.', 'Feedback is essential.']],
      pxj: [['過剰修正効果を説明する。', '自信をもってしたまちがいは、自信のないまちがいより、フィードバックのあとで直りやすい。', 'おどろきが訂正を強める。'],
        ['2009年の単語ペアの研究は何と何をくらべたか。', '答えを見る前に当てて（まちがえて）みること と、ずっとペアを学ぶこと。', '当てるほうが勝った。'],
        ['まちがいを役立てる条件を2つ。', '正しい答えのすぐのフィードバックと、はじではなく落ち着いた気持ち。', 'フィードバックがないと、まちがいが残ることがある。'],
        ['まちがいをすべてふせごうとする先生の努力が、学びを減らすことがあるのはなぜか。', '生徒が知る前に思い出そうとすることがなくなり、まちがいを直すことによる伸びをのがすから。', 'まちがいゼロがいつも一番ではない。'],
        ['新しい語学の単元で、事前テストをどう使うか。', '授業の前に新しい文法を使って文をいくつか訳してみる。それから学び、確かめ、やり直す。', '重みは小さく、そのあとフィードバック。'],
        ['まちがいが害になるのはどんなときか。', '正しい答えが来ず、まちがった答えがくり返されて覚えられるとき。', 'フィードバックが欠かせない。']]
    },
    lls12: {
      w: ['A growth mindset is the belief that ability can grow with effort and good strategies, not a fixed amount.',
        'The 2019 study found that two short online sessions modestly raised the grades of lower-achieving students.',
        'Praising the process (trying different ways) fits the research; praising being smart can make children avoid challenges.'],
      wj: ['成長マインドセットは、能力は決まった量ではなく、努力とよい方法でのびるという考え。',
        '2019年の研究では、短いオンラインの学習2回で、成績の低めの生徒の成績が少し上がった。',
        'やり方（いろいろためしたこと）をほめるのが研究に合う。頭のよさをほめると、子どもはむずかしいことをさけるようになることがある。'],
      q: [['Why did praise for intelligence make children avoid harder puzzles?', 'If success means "I am smart", then failing a hard puzzle threatens that label, so choosing easy tasks protects it.', ['Because intelligence praise made the puzzles harder.', 'Because they were too tired to continue.', 'Because effort praise was forbidden.'], 'Ability praise ties performance to identity, which makes risk feel dangerous.'],
        ['A school plans to spend a whole year’s budget on growth-mindset posters, expecting grades to rise for everyone. What does the evidence suggest?', 'Effects are small and mainly for lower-achieving students in supportive settings; posters alone are unlikely to change much, so keep expectations modest and support real strategies.', ['Every student’s grades will rise a lot.', 'Mindset has been proven to have no effect at all.', 'Posters are more effective than the online sessions in the study.'], 'Later research made the idea smaller and more precise.']],
      qj: [['頭のよさをほめられた子が、むずかしいパズルをさけたのはなぜか。', '成功が「自分はかしこい」という意味なら、むずかしいパズルで失敗するとそのラベルがおびやかされるので、やさしい課題をえらんで守る。', ['頭のよさをほめるとパズルがむずかしくなったから。', 'つかれて続けられなかったから。', '努力をほめることが禁止されていたから。'], '能力のほめ方は、出来を自分そのものに結びつけ、挑戦をこわく感じさせる。'],
        ['ある学校が、全員の成績が上がると期待して、1年分の予算を成長マインドセットのポスターに使うつもりです。証拠からはどう言えるか。', '効果は小さく、おもに支えのある環境での成績の低めの生徒に出る。ポスターだけではあまり変わらないだろうから、期待はひかえめにして、本当の学び方をささえる。', ['全員の成績が大きく上がる。', 'マインドセットにはまったく効果がないと証明された。', 'ポスターのほうが研究のオンライン学習より効く。'], 'のちの研究で、考えはより小さく、より正確になった。']],
      x: [['The 2019 national study found that the growth-mindset sessions changed grades mainly "when peer norms aligned with the messages of the intervention". What does this mean in plain words?', 'The message worked best in schools where classmates also valued taking on challenges; the setting around a student shapes whether a mindset message helps.', ['It worked only for students with no classmates.', 'It worked better when classmates mocked hard work.', 'Peers had no role in the results.'], 'A mindset is not only inside one head; the context matters.'],
        ['Willingham (2005–06) says praise can help motivation when it is sincere and changes how students see themselves. Which praise is most likely to seem insincere?', 'Praising a student for an easy task done with little effort, in the same words given to everyone.', ['Specific praise for a strategy that solved a hard problem.', 'Praise for effort after real persistence.', 'Praise that names exactly what improved.'], 'Praise that does not match real effort or difficulty can send the wrong message.']],
      xj: [['2019年の全国研究では、成長マインドセットの学習は、おもに「仲間の規範が学習のメッセージと合うとき」に成績を変えた。わかりやすく言うと？', 'クラスメートも挑戦を大事にする学校で、メッセージがいちばん効いた。まわりの環境が、マインドセットのメッセージが役立つかを左右する。', ['クラスメートのいない生徒にだけ効いた。', 'クラスメートが努力をばかにするほうが効いた。', '結果に仲間は関係なかった。'], 'マインドセットは1人の頭の中だけのものではない。環境が大事。'],
        ['ウィリンガム（2005〜06）は、ほめ言葉は本心からで、生徒の自分の見方を変えるとき、やる気を助けると言う。いちばん本心でないように見えやすいほめ方は？', 'ほとんど努力しないでできたやさしい課題を、みんなと同じことばでほめる。', ['むずかしい問題を解いた方法を具体的にほめる。', '本当にねばったあとの努力をほめる。', '何が上達したかをはっきり言ってほめる。'], '本当の努力やむずかしさに合わないほめ言葉は、ちがうメッセージを送ることがある。']],
      f: { tr: 'Write down three pieces of praise you gave or received recently. For each, label it "ability", "effort/strategy" or "vague". Rewrite each one as specific praise for a process. Then write three sentences: which rewrite felt most natural, and what message it sends about how to improve.',
        trj: '最近だれかにあたえた、またはもらったほめ言葉を3つ書く。それぞれ「能力」「努力・方法」「あいまい」に分ける。それぞれを、やり方を具体的にほめることばに書き直す。それから3文：どの書き直しがいちばん自然か、上達のしかたについてどんなメッセージを送るか。',
        tm: '1. "You’re a natural at this" (ability) → "You practiced the hard passage every day, and now it’s smooth." 2. "Good job" (vague) → "You checked each answer before moving on, and that caught two mistakes." 3. "You’re so smart" (ability) → "You tried a diagram when the equation didn’t work." The second felt most natural. It tells the person that checking is a skill they can repeat, not a gift they either have or do not have.',
        tmj: '1.「才能あるね」（能力）→「むずかしいところを毎日練習して、なめらかになったね」。2.「よくできました」（あいまい）→「次へ進む前に答えを1つずつ確かめて、まちがいを2つ見つけたね」。3.「頭いいね」（能力）→「式でうまくいかないとき、図をためしたね」。2つめがいちばん自然だった。確かめることは、あるかないかの才能ではなく、くり返せる技能だと伝える。',
        refs: ['Claudia M. Mueller and Carol S. Dweck, "Praise for Intelligence Can Undermine Children’s Motivation and Performance", Journal of Personality and Social Psychology (1998)', 'Victoria F. Sisk and others, "To What Extent and Under Which Circumstances Are Growth Mind-Sets Important to Academic Achievement?", Psychological Science (2018)', 'D. S. Yeager and others, Nature (2019)'] },
      ...RD(WL('ae/winter2005-2006/willingham', 'How Praise Can Motivate—or Stifle', 'Winter 2005–2006', '2005〜2006年冬', 35,
          'What conditions does Willingham give for praise that helps motivation? Why do children learn that effort, not ability, is what people are criticized for?', 'ウィリンガムは、やる気を助けるほめ方の条件として何をあげるか。子どもはなぜ、責められるのは能力でなく努力だと学ぶのか。'),
        src('David S. Yeager and others, "A National Experiment Reveals Where a Growth Mindset Improves Achievement", Nature (2019)', 'デイヴィッド・S・イェーガーほか「全国の実験で、成長マインドセットが成績を良くする場所が分かる」『Nature』（2019年）（英語）',
          'https://pmc.ncbi.nlm.nih.gov/articles/PMC6786290/', 59,
          'How long was the intervention, and who was in the sample? Which students’ grades changed, and in which schools? Why did the authors use independent data collection and pre-registration?', '学習はどれくらいの長さで、だれが対象だったか。どの生徒の成績が、どんな学校で変わったか。著者たちはなぜ、別の人によるデータ集めと事前登録を使ったのか。'),
        tb('cs', '2.3', 'It’s All in the Mindset', '2-3-its-all-in-the-mindset', 12,
          'How does this section describe the growth mindset? Is anything in it stronger than the research in this lecture supports?', 'この節は成長マインドセットをどう説明しているか。この講の研究がささえるより強く言っているところはあるか。'),
        qp('psy', 10, 'review-questions', 15)),
      px: [['Describe the two kinds of praise in the 1998 study and what happened next.', '"You must be smart" versus "You must have worked hard". After failure, the "smart" group chose easier tasks, enjoyed less, did worse and more often exaggerated scores.', 'One sentence changed behavior.'],
        ['Define fixed and growth mindsets.', 'Fixed: ability cannot change. Growth: ability can grow with effort and good strategies.', 'Strategies, not effort alone.'],
        ['What did the 2018 review find about mindset effects?', 'Only weak effects overall.', 'The idea became smaller.'],
        ['What did the 2019 study add?', 'In a careful national study of about 12,000 students, short online sessions modestly raised grades of lower-achieving students.', 'Small, real, for some.'],
        ['Why is "growth mindset is not magic" a fair summary?', 'Effects are modest and depend on who the students are and where they learn; good strategies and support still matter.', 'Neither hype nor dismissal.'],
        ['Rewrite "You are so talented at math" as process praise.', '"You found a faster way by drawing the problem first."', 'Name the strategy.']],
      pxj: [['1998年の研究の2つのほめ方と、そのあとおきたことを説明する。', '「かしこいんだね」と「がんばったんだね」。失敗のあと、「かしこい」グループはやさしい課題をえらび、楽しまず、成績が下がり、点を多めに言うことが多かった。', '1文が行動を変えた。'],
        ['固定マインドセットと成長マインドセットを説明する。', '固定：能力は変わらない。成長：能力は努力とよい方法でのびる。', '努力だけでなく方法も。'],
        ['2018年のまとめは、マインドセットの効果について何を見つけたか。', '全体としては弱い効果だけ。', '考えは小さくなった。'],
        ['2019年の研究がくわえたことは？', '約1万2千人のていねいな全国研究で、短いオンライン学習が成績の低めの生徒の成績を少し上げた。', '小さいが本物、一部の人に。'],
        ['「成長マインドセットは魔法ではない」がまとめとして公平なのはなぜか。', '効果はひかえめで、どんな生徒か、どこで学ぶかによる。よい方法と支えはやはり大事。', '大げさでも、全否定でもない。'],
        ['「数学の才能があるね」を、やり方をほめることばに書き直す。', '「まず問題を図にして、速い方法を見つけたね」。', '方法の名前を言う。']]
    },
    lls13: {
      w: ['Both the 2014 study and the 2021 repeat found that laptop users copied more of the lecture word for word.',
        'In the 2013 study, students who could see a classmate’s multitasking screen also learned less, not only the multitasker.',
        'Rephrasing ideas in her own words makes her think about meaning, and closing other apps removes the distraction.'],
      wj: ['2014年の研究と2021年のくり返しのどちらでも、ノートパソコンの人は講義をそのまま写すことが多かった。',
        '2013年の研究では、ながら作業の画面が見えるクラスメートも、本人だけでなく学ぶ量が少なかった。',
        '自分のことばに言いかえると意味を考えることになり、ほかのアプリをとじると気が散るもとがなくなる。'],
      q: [['Why might copying a lecture word for word lead to weaker understanding?', 'Copying can run without thinking about meaning; choosing and rephrasing forces you to process the ideas.', ['Because more words always mean less memory.', 'Because typing damages memory.', 'Because the lecturer’s words are usually wrong.'], 'What you think about while taking notes is what you remember.'],
        ['Suppose a university bans laptops in all lectures because "handwriting is proven better". What is the most accurate criticism?', 'The 2021 repeat found the score difference small and unreliable; what students do (rephrasing, avoiding multitasking) matters more than the device, and some students need laptops.', ['Handwriting has been proven worse in every study.', 'Laptops have been proven to improve every score.', 'Note-taking has no effect on learning.'], 'A single famous study is weaker evidence than careful repeats.']],
      qj: [['講義をそのまま写すと、理解が弱くなることがあるのはなぜか。', '写すことは意味を考えなくてもできる。えらんで言いかえると、考えを処理することになる。', ['語が多いほどいつも記憶が減るから。', 'キーボードを打つと記憶がこわれるから。', '講師のことばはたいていまちがっているから。'], 'ノートをとるときに考えたことが残る。'],
        ['ある大学が「手書きがよいと証明された」として、すべての講義でノートパソコンを禁止するとします。いちばん正確な批判は？', '2021年のくり返しでは点の差は小さく、確かではなかった。機械より、することのほう（言いかえ、ながら作業をしない）が大事で、ノートパソコンが必要な学生もいる。', ['手書きはどの研究でも悪いと証明された。', 'ノートパソコンはどの点も上げると証明された。', 'ノートのとり方は学びに関係ない。'], '有名な研究1つは、ていねいなくり返しより弱い証拠。']],
      x: [['In a 2022 study of 68 medical students, groups using longhand, laptops or tablets had similar recall scores, but students chose their own method. Why does that choice limit what the study can show?', 'Students who prefer a method may differ in other ways, so the study cannot show that the device itself causes or does not cause a difference; random assignment would be needed.', ['It makes the study fully random.', 'It proves laptops are best.', 'It means the scores were made up.'], 'Self-selection is a classic limit of observational studies.'],
        ['William James (1899) wrote that voluntary attention "cannot be continuously sustained" but "comes in beats". What practical advice for lectures follows?', 'Expect attention to drift and bring it back often, for example by writing a short summary or question every few minutes, and remove extra distractions such as other tabs.', ['Assume that strong students never lose focus.', 'Open more tabs so attention can rest.', 'Stop taking notes so the mind can wander.'], 'Attention needs repeated pulls; distraction makes each pull harder.']],
      xj: [['2022年の医学生68人の研究では、手書き・ノートパソコン・タブレットのグループの思い出す点は同じくらいだったが、方法は学生が自分でえらんだ。そのえらび方が、研究で示せることを限るのはなぜか。', 'ある方法を好む学生は、ほかの点でもちがうかもしれないので、機械そのものが差を生む・生まないとは示せない。ランダムな割り当てが要る。', ['研究が完全にランダムになるから。', 'ノートパソコンが一番だと証明するから。', '点が作りごとだということだから。'], '自分でえらぶこと（自己選択）は、観察研究の典型的な限界。'],
        ['ウィリアム・ジェイムズ（1899）は、意志の注意は「ずっと続けることはできず」、「波のように来る」と書いた。講義のための実際のすすめは？', '注意はそれると考えて何度ももどす。たとえば数分ごとに短いまとめや問いを書き、ほかのタブのような余分な気が散るもとをなくす。', ['よくできる学生は決して集中を失わないと考える。', '注意を休ませるためにタブをもっと開く。', '心がさまようように、ノートをとるのをやめる。'], '注意はくり返し引きもどす必要がある。気が散るもとは、そのたびに引きもどしをむずかしくする。']],
      f: { tr: 'Watch a 10-minute talk or lesson twice, taking notes in two ways: once copying as much as you can, once writing only key ideas in your own words (by hand or on a device with every other app closed). The next day, without notes, write what you remember from each. Write three sentences comparing them.',
        trj: '10分の話か授業を2回見て、2つの方法でノートをとる。1回はできるだけ写す。1回は大事な考えだけを自分のことばで書く（手書きでも、ほかのアプリをすべてとじた機械でもよい）。次の日、ノートなしで、それぞれ覚えていることを書く。3文でくらべる。',
        tm: 'The copied notes were three times longer, but the next day I could recall only a few phrases from them. From the own-words notes I could explain the speaker’s two main arguments and one example. Writing less forced me to decide what mattered while I listened, which is the thinking that made it stick.',
        tmj: '写したノートは3倍長かったが、次の日に思い出せたのはそこからいくつかの言い回しだけだった。自分のことばのノートからは、話し手の2つの主な主張と例1つを説明できた。書く量を減らすと、聞きながら何が大事か決める必要があり、その考えることが記憶を残した。',
        refs: ['Pam A. Mueller and Daniel M. Oppenheimer, "The Pen Is Mightier Than the Keyboard", Psychological Science (2014)', 'Heather L. Urry and others, "Don’t Ditch the Laptop Just Yet", Psychological Science (2021)', 'Faria Sana, Tina Weston and Nicholas J. Cepeda, "Laptop Multitasking Hinders Classroom Learning for Both Users and Nearby Peers", Computers & Education (2013)'] },
      ...RD(src('W. Wiechmann and others, "No difference in factual or conceptual recall comprehension for tablet, laptop, and handwritten note-taking by medical students in the United States", Journal of Educational Evaluation for Health Professions (2022)', 'W・ヴィークマンほか「米国の医学生で、タブレット・ノートパソコン・手書きのノートの事実と概念の思い出しに差はない」『Journal of Educational Evaluation for Health Professions』（2022年）（英語）',
          'https://pmc.ncbi.nlm.nih.gov/articles/PMC9247713/', 30,
          'How were students put into groups? What did the word counts of the notes show? Is the authors’ advice to "pick the method that appeals" justified by this design? Explain.', '学生はどうグループに分けられたか。ノートの語数から何が分かったか。「好きな方法をえらべばよい」という著者のすすめは、この研究の作りで言えるか。説明する。'),
        JT('Chapter XI, "Attention"', 'の第11章「注意」', 26,
          'What is the difference between passive and voluntary attention? Find the sentence about attention coming "in beats". How does James suggest teachers keep attention?', '受け身の注意と意志の注意のちがいは？注意が「波のように来る」という文を見つける。ジェイムズは、教師が注意を保つためにどうするとよいと言うか。'),
        tb('cs', '5.3', 'Taking Notes', '5-3-taking-notes', 39,
          'Compare two note-taking systems in this section. Which features make you rephrase and question, rather than copy?', 'この節のノートのとり方を2つくらべる。写すのではなく、言いかえたり問うたりさせるのは、どんな点か。'),
        qp('cs', 5, 'rethinking', 15)),
      px: [['What did the 2014 pen-versus-laptop study find?', 'Laptop users wrote more and copied more word for word, and did worse on conceptual questions.', 'The famous original.'],
        ['What did the 2021 repeat change about the conclusion?', 'Laptop users still copied more, but the difference in test scores was small and not reliable.', 'Careful repeats can shrink effects.'],
        ['Why might writing by hand help, according to the 2014 researchers?', 'It is slower, so you must choose and rephrase, which is a form of thinking.', 'Speed limits force selection.'],
        ['What did the 2013 multitasking study show?', 'Multitasking on a laptop lowered learning for the user and for classmates who could see the screen.', 'Distraction spreads.'],
        ['Write two rules for good notes on any device.', 'Put ideas in your own words; close other tabs and apps during class.', 'Behavior over device.'],
        ['How can notes be turned into retrieval practice later?', 'Write questions in the margin, cover the notes, and answer the questions from memory.', 'Links to lecture 2.']],
      pxj: [['2014年のペンかノートパソコンかの研究は何を見つけたか。', 'ノートパソコンの人は多く書き、そのまま写すことが多く、概念の問いの点が低かった。', '有名なもとの研究。'],
        ['2021年のくり返しは、結論の何を変えたか。', 'ノートパソコンの人はやはり多く写したが、テストの点の差は小さく確かではなかった。', 'ていねいなくり返しで、効果が小さくなることがある。'],
        ['2014年の研究者によると、手書きが役立つかもしれないのはなぜか。', 'おそいので、えらんで言いかえる必要があり、それが考えることの一つの形だから。', '速さの限界がえらぶことを強いる。'],
        ['2013年のながら作業の研究は何を示したか。', 'ノートパソコンでのながら作業は、本人と、画面が見えるクラスメートの学びを下げた。', '気が散るのは広がる。'],
        ['どの機械でも使える、よいノートの決まりを2つ書く。', '考えを自分のことばにする。授業中はほかのタブやアプリをとじる。', '機械より行動。'],
        ['ノートを、あとで検索練習にどう変えるか。', 'ノートのはしに問いを書き、ノートをかくして、記憶から問いに答える。', '2講につながる。']]
    },
    lls14: {
      w: ['An implementation intention is a specific if–then plan that ties an action to a situation: "If X happens, I will do Y."',
        'In the 2010 study habits took a median of 66 days to become automatic, with a wide range, and one missed day did not ruin them.',
        'A fixed cue (brushing teeth) plus a small, specific action is an implementation intention; vague wishes are not.'],
      wj: ['実行意図は、行動を場面に結びつける具体的な「もし〜なら、〜する」の計画。',
        '2010年の研究では、習慣が自動になるのに中央値66日かかり、幅は大きく、1日休んでもこわれなかった。',
        '決まった合図（歯みがき）と小さく具体的な行動の組み合わせが実行意図。あいまいな願いはちがう。'],
      q: [['Why did writing down when and where to exercise raise the rate from about 35–38 percent to about 91 percent?', 'Linking the action to a specific time and place means the situation itself reminds you, so you do not rely on remembering or on mood.', ['Because writing burns calories.', 'Because the group was told they would be paid.', 'Because reading about benefits is useless.'], 'The cue does the remembering for you.'],
        ['A student missed her daily review for three days during a family trip and now feels the habit is "ruined". What does the research suggest?', 'Restart at the same cue as soon as possible; missing days slows habit formation a little but does not erase it.', ['Start over from day one and wait another 66 days.', 'Give up, because habits need perfect streaks.', 'Double the daily amount to make up for it.'], 'Lally’s study found missing one day did not ruin the habit; quick restarts matter most.']],
      qj: [['いつ、どこで運動するかを書くと、約35〜38%が約91%に上がったのはなぜか。', '行動を具体的な時と場所に結びつけると、その場面そのものが思い出させてくれるので、覚えていることや気分にたよらなくてすむ。', ['書くとカロリーを使うから。', 'お金をもらえると言われたから。', '良い点を読むのは役に立たないから。'], '合図が、覚えておく仕事をしてくれる。'],
        ['ある学生は家族旅行で3日間毎日の復習を休み、習慣が「こわれた」と感じています。研究からはどう言えるか。', 'できるだけ早く同じ合図で再開する。休んだ日は習慣作りを少しおくらせるが、消しはしない。', ['1日めからやり直し、また66日待つ。', '習慣には完ぺきな連続が要るので、あきらめる。', '取りもどすため、毎日の量を2倍にする。'], 'ラリーの研究では1日休んでも習慣はこわれなかった。いちばん大事なのは早い再開。']],
      x: [['Benjamin Franklin wrote that he did not attempt all thirteen virtues "at once" but gave "a week’s strict attention to each" in turn, tracking them in a little book. Which modern habit advice does this match?', 'Work on one small, specific behavior at a time and track it, instead of trying to change everything at once.', ['Change all habits on the same day.', 'Never write anything down.', 'Wait for motivation before starting.'], 'Focus and tracking make change manageable.'],
        ['Arnold Bennett (1908) warns his readers: "Beware of undertaking too much at the start. Be content with quite a little." Why does this fit habit research?', 'Small actions are easier to repeat every day at the same cue, and repetition, not intensity, is what makes behavior automatic.', ['Big starts always produce faster habits.', 'Habits form only when tasks are very hard.', 'Bennett thought study was a waste of time.'], 'Keep it small, keep it regular.'],
        ['William James (1899) advised never to "suffer an exception to occur till the new habit is securely rooted". The 2010 study found that one missed day did not ruin a habit. How can both be useful?', 'James is right that consistency matters early, but the data show one lapse is not fatal; aim for every day, and if you miss, restart quickly without guilt.', ['James was completely wrong, so consistency does not matter.', 'The study proves exceptions help habits form.', 'Both say habits form in exactly 21 days.'], 'Old advice and new data can be combined into a realistic rule.']],
      xj: [['ベンジャミン・フランクリンは、13の徳を「一度に」ではなく、「1つずつ1週間きびしく注意を向けて」順に進め、小さな手帳で記録したと書いた。今の習慣のすすめのどれに合うか。', '全部を一度に変えようとせず、小さく具体的な行動を1つずつとり組んで記録する。', ['すべての習慣を同じ日に変える。', '何も書きとめない。', 'やる気が来るのを待ってから始める。'], 'しぼることと記録が、変化を手に負えるものにする。'],
        ['アーノルド・ベネット（1908）は読者に「はじめにやりすぎないように。ほんの少しで満足せよ」と注意する。これが習慣の研究に合うのはなぜか。', '小さな行動は同じ合図で毎日くり返しやすく、行動を自動にするのは強さではなくくり返しだから。', ['大きく始めるほど習慣はいつも速くできる。', '課題がとてもむずかしいときだけ習慣になる。', 'ベネットは勉強は時間のむだだと考えた。'], '小さく、規則的に。'],
        ['ウィリアム・ジェイムズ（1899）は、新しい習慣がしっかり根づくまで「例外を1度もおこさせるな」とすすめた。2010年の研究では、1日休んでも習慣はこわれなかった。どちらも役立てるには？', 'はじめは続けることが大事というジェイムズは正しいが、データでは1回の休みは命取りではない。毎日を目ざし、休んだら気にせずすぐ再開する。', ['ジェイムズは完全にまちがいなので、続けることは大事でない。', '研究は、例外が習慣作りを助けると証明する。', 'どちらも習慣はちょうど21日でできると言う。'], '古いすすめと新しいデータを合わせて、現実的な決まりにできる。']],
      f: { tr: 'Write one implementation intention for a study habit in the form "After/When [cue], I will [small action]." Keep the action under five minutes. Track it for 14 days on paper, like Franklin’s little book. Then write three sentences: how many days you did it, what happened on missed days, and what you will change.',
        trj: '勉強の習慣のための実行意図を1つ、「〜のあと／〜のとき、〜をする（小さな行動）」の形で書く。行動は5分以内にする。フランクリンの小さな手帳のように、14日間紙に記録する。それから3文：何日できたか、休んだ日に何がおきたか、何を変えるか。',
        tm: 'My plan: "After I pour my morning coffee, I will answer five flashcards." I did it on 12 of 14 days. Both missed days were weekends, when I made coffee later and at a different place, so the cue did not appear. I will add a second plan for weekends: "When I sit down for breakfast on Saturday or Sunday, I will answer five flashcards."',
        tmj: '計画：「朝のコーヒーを入れたあと、単語カードを5まい答える」。14日のうち12日できた。休んだ2日はどちらも週末で、コーヒーをおそく、ちがう場所で入れたので、合図が来なかった。週末用の計画を足す：「土日に朝ごはんの席についたら、カードを5まい答える」。',
        refs: ['Sarah Milne, Sheina Orbell and Paschal Sheeran, British Journal of Health Psychology (2002)', 'Phillippa Lally and others, "How Are Habits Formed: Modelling Habit Formation in the Real World", European Journal of Social Psychology (2010)', 'Benjamin Franklin, Autobiography; Arnold Bennett, How to Live on 24 Hours a Day (1908)'] },
      ...RD(src('Benjamin Franklin, Autobiography (written 1771–1790), the passage on the thirteen virtues and his "little book"', 'ベンジャミン・フランクリン『自伝』（1771〜1790年に書かれた）の、13の徳と「小さな手帳」のところ（英語）', GB(20203), 11,
          'How did Franklin order the virtues, and why? How did he record his progress? What did he learn about his own faults?', 'フランクリンは徳をどんな順番にし、なぜそうしたか。進み具合をどう記録したか。自分の欠点について何を学んだか。'),
        src('Arnold Bennett, How to Live on 24 Hours a Day (1908), the whole book (12 short chapters)', 'アーノルド・ベネット『1日24時間をどう生きるか』（1908年）、全体（短い12章）（英語）', GB(2274), 93,
          'What does Bennett mean by "the daily miracle"? Which warnings does he give about starting? Pick one of his practical suggestions and turn it into an implementation intention.', 'ベネットの言う「毎日の奇跡」とは何か。始めることについて、どんな注意をするか。彼の実際のすすめを1つえらび、実行意図に書き直す。'),
        tb('cs', '3.3', 'Procrastination: The Enemy Within', '3-3-procrastination-the-enemy-within', 10,
          'What reasons for procrastination does this section give? Which one could an if–then plan fix?', 'この節は、先のばしの理由として何をあげるか。「もし〜なら」の計画で直せるのはどれか。'),
        tb('cs', '3.6', 'Goal Setting and Motivation', '3-6-goal-setting-and-motivation', 10,
          'How does this section suggest setting goals? Rewrite one of your goals so that it includes a cue, an action and a time.', 'この節は目標の立て方をどうすすめるか。自分の目標を1つ、合図・行動・時を入れて書き直す。'),
        qp('cs', 3, 'rethinking', 15)),
      px: [['What is an implementation intention? Give one example.', 'A plan of the form "If situation X, then I will do Y", e.g. "When I get on the bus home, I will review ten words."', 'Cue plus action.'],
        ['What did the 2002 exercise study find?', 'About 35–38 percent of those who only read about benefits exercised, versus about 91 percent of those who also planned when and where.', 'A plan beat information.'],
        ['How long did habits take to become automatic in the 2010 study?', 'A median of 66 days, ranging from 18 to 254 days.', 'Not 21 days.'],
        ['Why is "21 days to form a habit" misleading?', 'Real habits took much longer on average and varied a lot by person and behavior.', 'A myth that can make people quit early.'],
        ['List three ways to make a new study habit more likely to last.', 'Link it to a fixed cue, keep it small, and restart quickly after a missed day.', 'The lecture’s three rules.'],
        ['Write a study plan for one week that uses lectures 2, 3 and 14 together.', 'Every evening after dinner (cue), do ten minutes of self-testing (retrieval) on material from one, three and seven days ago (spacing).', 'Habits carry the best methods.']],
      pxj: [['実行意図とは何か。例を1つ。', '「もし状況Xなら、Yをする」という形の計画。たとえば「帰りのバスに乗ったら、単語を10こ復習する」。', '合図と行動。'],
        ['2002年の運動の研究は何を見つけたか。', '良い点を読んだだけの人で運動したのは約35〜38%、いつどこでするかも計画した人では約91%。', '計画が情報に勝った。'],
        ['2010年の研究では、習慣が自動になるのにどれくらいかかったか。', '中央値66日、18日から254日まで。', '21日ではない。'],
        ['「習慣は21日でできる」がまぎらわしいのはなぜか。', '本当の習慣は平均でずっと長くかかり、人と行動によって大きくちがったから。', '早くあきらめさせかねない神話。'],
        ['新しい勉強の習慣を続きやすくする方法を3つ書く。', '決まった合図に結びつける、小さくする、休んだらすぐ再開する。', 'この講の3つの決まり。'],
        ['2講・3講・14講を合わせて、1週間の勉強の計画を書く。', '毎晩夕食のあと（合図）、1日前・3日前・7日前の内容を10分自分でテストする（検索と分散）。', '習慣がいちばんよい方法を運ぶ。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Analyze how memories are encoded, stored, retrieved and forgotten, and use this to decide when to review', 'Evaluate study methods by their evidence, and distinguish high-utility methods from low-utility ones', 'Apply chunking, deliberate practice, teaching and learning from mistakes to plan how to build a skill', null],
    ['記憶がどう符号化・貯蔵・検索され、忘れられるかを分析し、いつ復習するかを決めるのに使える', '勉強法を証拠で評価し、効果の高い方法と低い方法を見分けられる', 'チャンク化・意図的な練習・教えること・まちがいから学ぶことを使って、技能を伸ばす計画を立てられる', null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('la110', '2027-03', {
  "lls5": {
    0: ["Which two techniques received high usefulness in the review?","Practice testing and distributed practice",["Rereading and highlighting","Summarizing and rereading","Listening to music and highlighting"],"Only practice testing and distributed (spaced) practice were rated high in usefulness in the 2013 review."]
  },
  "lls7": {
    1: ["What did the review conclude?","There was little good evidence that matching teaching to learning styles helps.",["Matching styles doubles learning for everyone.","Learning styles explain all exam results.","Visual learners cannot learn from words."],"The 2008 review found very few studies with the right design, and those mostly found no benefit from matching."]
  }
}, {
  "lls5": {
    0: ["勉強法10個を調べたまとめで、役立つ度が「高」だった2つの方法は？","練習テストと分散学習",["読み直しと線を引くこと","要約と読み直し","音楽と線を引くこと"],"2013年のまとめで「効果が高い」とされたのは、練習テストと分散練習の2つだけ。"]
  },
  "lls7": {
    1: ["この講のまとめの結論は？","学習スタイルに教え方を合わせると良いという、確かな証拠はほとんどない。",["スタイルを合わせると、だれでも2倍学べる。","学習スタイルがすべての試験の結果を説明する。","目で学ぶ人はことばから学べない。"],"2008年のまとめでは、正しい作りの研究はとても少なく、その多くは合わせても効果がなかった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('la110', '2027-03', {
  "lls1": { q: {
    3: "Nonsense syllables are much easier to remember than poems, so he could finish his experiments faster and test many more lists every single day."
  }, x: {
    0: "Savings only measure how fast you can read the list again, so they show reading speed, not whether anything was kept in memory at all.",
    1: "Memory dropped at about the same speed every day, so the loss in the month was much larger than in the first day.",
    2: "Testing one person always gives larger effects than testing many, so later studies found a much flatter curve in groups of students."
  } },
  "lls2": { q: {
    0: "Reading the same page again and again until it feels easy and familiar",
    1: "Rereaders remembered much more, because they had seen the text more often.",
    2: "Read the chapter once more from the start while it is still fresh.",
    3: "Rereaders really did remember more at first, but then a sudden drop happened on the very last day.",
    4: "Take turns reading the chapter aloud for the full hour, so that everyone in the group hears the key ideas at least twice."
  }, x: {
    0: "The recall group simply spent more time with the text, so the difference came from extra minutes, not from recalling.",
    1: "James thought cramming was the best method of all, because learning in a rush makes a few very strong associations that stay with you for many years."
  } },
  "lls3": { q: {
    2: "One long session in the last week, when the material is freshest",
    3: "Crammed material is stored in a stronger and deeper form, but a quiz tomorrow is simply easier than any test you will have to take next year.",
    4: "Learn all 200 words in the last two weeks before the trip, so that they are still fresh in memory when you arrive."
  }, x: {
    0: "More sessions are always better, whatever the gap, so the busy student should try to fit in 26.",
    1: "It shows that old studies are usually done more carefully than new ones, so the 1885 result should be trusted more than the Bahrick study and other later work."
  } },
  "lls4": { q: {
    3: "The blocked group happened to get easier problems during practice but much harder ones on the final test, so the comparison between the groups was not fair.",
    4: "Take 100 free throws in a row instead of 50, from the same spot, so the movement becomes even more automatic."
  }, x: {
    0: "It proves that general \"mental muscles\" grow with any kind of exercise, so practicing estimates with one shape trains the mind for every other shape and task as well.",
    1: "Examples let students skip the hard thinking, and because worked examples are shorter than problems, students finish the lesson faster and feel much less tired afterward."
  } },
  "lls5": { q: {
    3: "They were rated highly in the 2013 review, and teachers have always recommended them as the best methods.",
    4: "Reread the notes four times instead of three, and add a fifth slow reading on the night before the exam."
  }, x: {
    0: "Because all-nighters always lead to failing in the end, so passing the exam on the next day must have been pure luck that will not happen again for anyone who tries it.",
    1: "Read as many different books as possible, just once each, so you meet many new ideas quickly."
  } },
  "lls6": { q: {
    3: "Recognition is always harder than recall, so if you recognize a page you certainly know it well, and you can explain it to others too.",
    4: "Read the vaccine page again slowly and carefully, and if it still feels familiar after that, keep the rating of 6 out of 7."
  }, x: {
    0: "You can explain the whole topic completely and in detail without notes, simply because you studied it many times last week and it still feels clear.",
    1: "Both show that experts always know less than beginners, because most experts stop asking questions once they leave school."
  } },
  "lls7": { q: {
    1: "Matching styles doubled learning for every student in the studies the review looked at.",
    3: "Because learning styles cannot be measured in any way at all, so any study about them would only ever show the personal opinions of the teachers who took part.",
    4: "Only build models from now on, because he is a kinesthetic learner, and listening would not fit the way his brain works."
  }, x: {
    0: "Yes, it is saved, because people who prefer pictures really do learn more from pictures, so matching teaching to each student's preference is supported by this.",
    1: "It means that everyone is really a visual learner deep down, since meaning is usually stored as pictures in the mind, so all lessons should be taught mainly with images."
  } },
  "lls8": { q: {
    0: "Cutting your study time into small parts with short breaks between them",
    2: "Reading each letter more slowly, one by one, and saying every word out loud",
    3: "Because working memory has no real limit at all, so the more facts you store in long-term memory, the slower and harder your search through them becomes when you need one.",
    4: "The senior nurse simply has a much stronger general memory than others, so she can hold every separate number in mind at once without needing to group them at all."
  }, x: {
    0: "An expert who can explain the deep principle behind a problem in many different settings, to many kinds of learners, in clear words and with good examples every time.",
    1: "Both say that old ideas should be forgotten first and cleared out of the mind, so that new information has enough empty space to fit into later."
  } },
  "lls9": { q: {
    0: "Repeating what you already do well, many times over, until it feels easy and enjoyable",
    2: "Play the easy songs faster each day until they feel smooth.",
    3: "Because the brain stops learning new skills at about age 20, so after that, more practice of any kind only keeps you at the same level you had already reached.",
    4: "Keep writing the same kind of simple programs she already knows well, so that her confidence and her typing speed can grow a little more each month."
  }, x: {
    0: "Because practice after mastery is mostly a waste of time, but teachers use it to keep the students busy and quiet until the next topic is ready to start.",
    1: "Practice explains almost everything about skill, so anyone who practices deliberately enough hours can reach the very top in any field they choose."
  } },
  "lls10": { q: {
    3: "Because people who expect to teach spend less time studying, so they feel less tired at the end and can remember more.",
    4: "Ask her to read her notes again more slowly and clearly, so you can understand every word she says."
  }, x: {
    0: "The spacing effect: studying in short sessions spread over time beats cramming it all at once.",
    1: "They are usually shorter than most other questions, so learners can answer many more of them in the same amount of study time each day."
  } },
  "lls11": { q: {
    0: "People who are confident are less likely to make mistakes than people who are unsure.",
    2: "Hide the mistake and move on, so the bad feeling does not stay in memory.",
    3: "Because guessing makes the lesson shorter, so students have more time left at the end of class to review their notes.",
    4: "The parent is right: the teacher should cancel the quiz completely, because making errors before learning something always harms students and lowers their confidence."
  }, x: {
    0: "It harms learning, because a confident error becomes permanent once it is spoken aloud in class, and no later teaching or correction can ever replace it.",
    1: "Rereading and highlighting, because he read the original essays many times over and carefully marked the best sentences in each one before he started writing."
  } },
  "lls12": { q: {
    0: "Believing that ability is fixed from birth but can be hidden by effort",
    2: "\"You are clearly a genius at puzzles, like your brother.\"",
    3: "Because praise for intelligence made the next puzzles harder, so the children had no easy choice left for them to take.",
    4: "Every student's grades will rise a lot, because the research clearly shows that seeing the message on the wall every day is enough by itself to change how all students think, study and learn."
  }, x: {
    0: "It worked better in schools where classmates mocked hard work, because the students there wanted to prove those classmates wrong and so tried harder than students anywhere else.",
    1: "Specific, careful praise for the exact strategy that a student used to solve a hard problem on the test."
  } },
  "lls13": { q: {
    1: "They learned more by watching, because the screen kept them awake.",
    3: "Because typing many words quickly tires the hands, and a tired body always leads to weaker memory later.",
    4: "Handwriting has been proven worse in every single study ever done, so the university should require laptops in all lectures for all of its students instead of banning them in class."
  }, x: {
    0: "It makes the study fully random, because the students chose their own devices freely, so the results prove beyond doubt that the device a student uses makes no difference at all to learning.",
    1: "Assume that strong students never lose focus in class, so only the weaker students need short breaks, and everyone else should keep listening for the whole lecture without taking notes."
  } },
  "lls14": { q: {
    0: "A general wish to do better someday, written once in a notebook",
    1: "Every habit formed in exactly 21 days, and missing even one day erased all of the progress.",
    2: "\"I will study much more from now on, whenever I happen to feel motivated.\"",
    3: "Because the group that wrote plans was told they would be paid a small amount of money for each workout they completed, and the other groups were not offered anything at all.",
    4: "Start over from day one and wait another full 66 days, since the habit now has to be rebuilt completely from nothing."
  }, x: {
    0: "Change all of your habits on the same day, so that your new life can start fresh all at once, with nothing old left over.",
    1: "Big starts always produce faster habits, because strong effort at the very beginning builds a motivation that lasts for months and keeps you going.",
    2: "James was completely wrong, so consistency does not matter at all for learning; just study whenever you feel like it, and good habits will form on their own over time without any plan."
  } }
}, {
  "lls1": { q: {
    0: "一度覚えたことは、日がたつほど少しずつ強くなっていくことを示す曲線",
    2: "試験の前の夜にまとめて。それまではほとんど忘れずに残っているから",
    3: "意味のないつづりは詩よりずっと覚えやすいので、実験を早く終えることができ、毎日もっと多くの一覧を自分でためして記録できたから。"
  }, x: {
    0: "節約は一覧をもう一度読む速さを測るだけなので、記憶ではなく、読むのがどれだけ速くなったかを示しているから。",
    1: "記憶は毎日ほぼ同じ速さで減ったので、1か月で失った分は最初の1日よりずっと大きい。",
    2: "1人を測ると大勢よりかならず大きな効果が出るので、のちの研究では学生の集団でずっと平らな曲線が出た。"
  } },
  "lls2": { q: {
    0: "同じページを、なじんでかんたんに感じるまで何度も読み返すこと",
    1: "読み直した学生のほうが、文章を多く見たので、ずっと多く覚えていた。",
    3: "読み返した人は最初は本当に多く覚えていたが、試験の前の最後の日になって、急にほとんどを忘れてしまったから。",
    4: "1時間ずっと章を順番に声に出して読み、グループの全員が大事な考えを少なくとも2回は聞けるようにする。"
  }, x: {
    0: "思い出したグループのほうが文章に長くふれていただけで、差は思い出すことではなく時間の長さから来た。",
    1: "ジェイムズはつめこみが一番よい方法だと考えた。あわてて覚えると、数は少ないがとても強い連想ができ、何年も残るから。"
  } },
  "lls3": { q: {
    2: "最後の1週間に、まとめて長い勉強を1回だけする",
    3: "つめこんだことはむしろ強く残るが、明日の小テストは来年の試験よりずっとやさしいので、そう見えるだけだから。",
    4: "旅行の前の2週間で200この単語をまとめて一気に覚え、着いたときにまだ記憶がいちばん新しい状態になるようにする。"
  }, x: {
    0: "間に関係なく、回数が多いほどよいので、いそがしくても26回をめざすべきだ。",
    1: "古い研究のほうが新しい研究よりたいていていねいに行われているので、1885年の結果をバーリックの研究より信じるべきだと示すから。"
  } },
  "lls4": { q: {
    3: "ブロックのグループはたまたま練習では問題がやさしく、最後のテストではずっとむずかしかったので、2つのグループのくらべ方が公平でなかったから。",
    4: "同じ場所から50回でなく100回続けてくり返し打ち、動きをもっともっと体にしみこませる。"
  }, x: {
    0: "どんな練習でも頭の「筋肉」が全体に育つことを示す。だから1つの図形で見積もりの練習をすれば、ほかのすべての図形と仕事の見積もりもうまくなる。",
    1: "例があると自分でむずかしく考えなくてすみ、解いた例は問題より短いので、授業が早く終わって、あとでつかれにくくなるから。"
  } },
  "lls5": { q: {
    3: "2013年のまとめで高く評価されたうえに、先生たちも昔からいつも一番よい勉強の方法として生徒にすすめてきたから。",
    4: "3回でなく4回ノートを読み返し、試験の前の夜にもう1回ゆっくり読む。"
  }, x: {
    0: "徹夜はかならず最後には不合格につながるので、次の日に合格したのはただの運で、ほかの人がまねしても二度と同じことは起きないにちがいないから。",
    1: "できるだけ多くのちがう本を1回ずつだけ読み、たくさんの新しい考えにできるだけ速くふれていく。"
  } },
  "lls6": { q: {
    3: "見て分かるほうが思い出すよりいつもむずかしいので、ページを見て分かれば、たしかによく知っていて、人に説明もできるから。",
    4: "ワクチンのページをもう一度ゆっくりていねいに読み、まだなじんだ感じがすれば6点のままにする。"
  }, x: {
    0: "先週何度もくり返し学んで今もはっきり感じるので、その話題をノートを見ずに、最初から最後まですべてくわしく説明できる。",
    1: "どちらも、専門家はたいてい学校を出ると問うのをやめてしまうので、いつも初心者より知らないことを示している。"
  } },
  "lls7": { q: {
    1: "スタイルを合わせると、まとめが調べた研究のどの学生も、2倍以上多く学べた。",
    3: "学習スタイルはどんな方法でもまったく測れないので、どんな研究をしても、参加した教師たちの自分の意見しか分からないことになってしまうから。",
    4: "体で学ぶタイプなので、これからは模型だけ作る。聞くことは彼の頭のはたらき方に合わないから。"
  }, x: {
    0: "救われる。絵を好む人は本当に絵からより多く学ぶので、一人ひとりの好みに教え方を合わせることが、この結果で支えられるから。",
    1: "意味はたいてい頭の中の絵としてたくわえられるので、だれもが本当は見るタイプで、どの授業も絵を中心に教えるべきだということになる。"
  } },
  "lls8": { q: {
    0: "勉強時間を小さく切り、そのあいだに短い休みを入れること",
    2: "1文字ずつもっとゆっくり、ていねいに、全部の語を声に出して読む",
    3: "作業記憶にはそもそも限りがないので、長期記憶に多くたくわえればたくわえるほど、必要なときに中をさがす検索がおそく、むずかしくなっていくから。",
    4: "ベテランはもともと全体の記憶力がほかの人よりずっと強いので、まとめなくても、ばらばらの数字を一度に全部頭に入れておける。"
  }, x: {
    0: "問題の裏にある深い原理を、多くのちがう場面で、いろいろな学ぶ人に、分かりやすいことばとよい例でいつも説明できる専門家。",
    1: "どちらも、新しい情報があとで入る場所を十分にあけるため、古い考えはまず忘れて、頭の中からすっかり追い出すべきだと言っている。"
  } },
  "lls9": { q: {
    0: "もうできることを、楽で楽しく感じられるようになるまで、何度も何度も同じようにくり返す練習",
    2: "かんたんな曲を、毎日少しずつ速く、一度もまちがえずに弾けるようにしていく。",
    3: "脳は20才ごろで新しい技能を学ばなくなるので、それからはどんな練習をどれだけしても、すでに着いたところにとどまるだけだから。",
    4: "もうよく知っているかんたんなプログラムを同じように書き続け、毎月少しずつ、自信と打つ速さを育てていく。"
  }, x: {
    0: "できたあとの練習はほとんどむだだが、次の話題の準備ができるまで、学生をいそがしく静かにさせておけるから。",
    1: "練習が技能のほとんどすべてを説明するので、十分に意図的に練習すれば、だれでもどの分野でも一番になれる。"
  } },
  "lls10": { q: {
    3: "教えるつもりの人は勉強時間が短いので、最後につかれにくく、そのぶん多くのことを覚えられるから。",
    4: "ノートをもっとゆっくり、はっきり読んでもらい、自分がよく分かるようにする。"
  }, x: {
    0: "分散効果：間をあけて何回かに分けて学ぶと、つめこみより長く残る。",
    1: "ほかの問いよりたいてい短いので、同じ勉強時間でずっとたくさんの問いに答えられるから。"
  } },
  "lls11": { q: {
    0: "自信をもって答える人ほど、自信のない人よりまちがえにくいということ。",
    2: "まちがいをかくして先に進み、いやな気持ちが残らないようにする。",
    3: "当てずっぽうで答えると授業がそのぶん短くなり、最後にノートをゆっくり見直す時間が、そのぶん多く残るから。",
    4: "保護者が正しい。習う前にまちがえることはいつも生徒に悪いので、小テストはすぐにやめるべきだ。"
  }, x: {
    0: "害になる。自信をもって口にしたまちがいは一生残り、あとからどんなに教えても直すことができないから。",
    1: "読み返しと線ひき。書きはじめる前に、もとのエッセイを何度も読み、それぞれのいちばんよい文にていねいに印をつけたから。"
  } },
  "lls12": { q: {
    1: "すべての生徒の成績が、短い授業のあとで、どの学校でも大きく上がった。",
    2: "「お兄ちゃんみたいに、きみもパズルの天才なんだね」",
    3: "頭のよさをほめると、次に出されるパズルがそのぶんむずかしくなり、子どもたちがやさしいものを自分でえらぶことがもうできなかったから。",
    4: "全員の成績が大きく上がる。研究では、毎日かべのメッセージを見るだけで、それだけですべての生徒の考え方と勉強のしかたと学び方が変わると、はっきり分かっているから。"
  }, x: {
    0: "クラスメートが努力をばかにする学校のほうが効いた。そこの生徒はそのクラスメートを見返したいと思い、ほかの学校の生徒よりもっとがんばったから。",
    1: "むずかしい問題を解いたときの方法を、具体的にていねいにくわしくほめる。"
  } },
  "lls13": { q: {
    0: "パソコンでノートをとる人は、いつも手書きの人の2倍の点だった。",
    1: "画面を見ていると目がさめて、そのぶんもっと多くのことを学んだ。",
    3: "たくさんの語を速く打つと手がつかれ、体がつかれるといつも記憶がそのぶん弱くなるから。",
    4: "手書きはこれまでのどの研究でも悪いとはっきり証明されたので、教室で禁止するのではなく、すべての講義ですべての学生に、ノートパソコンを使わせるようにするべきだ。"
  }, x: {
    0: "学生が自分で自由にえらんだので研究は完全にランダムになり、どの機械を使っても学びにはまったく差が出ないことが、うたがいなく証明されるから。",
    1: "よくできる学生は授業中に集中を失わないと考え、短い休みが要るのは苦手な学生だけにして、ほかの学生は講義のあいだずっとノートなしで聞き続ける。"
  } },
  "lls14": { q: {
    1: "どの習慣もぴったり21日ででき、1日でも休むとそれまでの分が全部消えた。",
    3: "計画を書いたグループだけが、運動を1回するごとに少しお金がもらえると言われていて、ほかのグループには何も約束されていなかったから。",
    4: "習慣は一から全部作り直す必要があるので、1日めからまたやり直し、もう一度66日まるまる待つ。"
  }, x: {
    0: "すべての習慣を同じ日に一度に変え、古いものを何も残さずに、新しい生活を始める。",
    1: "はじめに大きくがんばるほどやる気が長く続くので、大きく始めれば始めるほど、習慣はいつも速くできる。",
    2: "ジェイムズは完全にまちがっていたので、学びにとって続けることは大事でない。気が向いたときにだけ勉強すれば、よい習慣は計画がなくても自然にできていく。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('la110', '2027-03', {
  "lls1": {"now":["You cram vocabulary the night before a test and forget most of it a week later.","Ebbinghaus measured this curve in the 1880s. The same fast forgetting happens to anyone, and spaced review still fixes it."],"nowj":["試験の前の夜に単語をつめこみ、1週間後にはほとんど忘れている。","エビングハウスは1880年代にこの曲線をはかった。だれにでも同じ速い忘れが起こり、間をあけた復習が今も効く。"]},
  "lls2": {"now":["You reread your notes three times and feel ready, but blank on the exam.","Roediger and Karpicke showed recalling beats rereading. Closing the book and writing what you remember still builds memory best."],"nowj":["ノートを3回読み返して準備できたと感じるが、試験で頭が真っ白になる。","ローディガーとカーピキーは、思い出すほうが読み返すより強いと示した。本を閉じて書き出すことが今も記憶をいちばん育てる。"]},
  "lls3": {"now":["A language app spaces your reviews over days and weeks.","Bahrick's family showed longer gaps keep words for years. Apps that space reviews follow the same finding."],"nowj":["語学アプリが、復習を何日も何週間もあけて出してくる。","バーリックの家族は、長い間かくのほうが何年も単語が残ると示した。間をあけるアプリは同じ発見に従っている。"]},
  "lls4": {"now":["You practice only one kind of math problem at a time before a test with mixed problems.","Kerr and Booth's children did better after mixed practice. Mixing problem types still builds more flexible skill."],"nowj":["いろいろな問題が出る試験の前に、1種類の問題だけを続けて練習する。","カーとブースの子どもたちは、まぜた練習のあとのほうがよくできた。種類をまぜることが、今も柔軟な力を育てる。"]},
  "lls5": {"now":["You highlight a textbook in three colors and feel productive.","Most students still choose rereading and highlighting, though research rates them low. Testing yourself works better."],"nowj":["教科書を3色でぬって、はかどった気分になる。","研究の評価は低いのに、多くの学生が今も読み返しと蛍光ペンを選ぶ。自分で試すほうが効く。"]},
  "lls6": {"now":["You think you understand how inflation works until a friend asks you to explain it.","Like the zipper study, explaining reveals gaps. Trying to explain is still a quick test of real understanding."],"nowj":["物価上昇のしくみはわかっていると思っていたが、友だちに説明をたのまれて困る。","ファスナーの研究と同じく、説明すると穴が見える。説明してみることは、今も本当の理解のすばやい試し。"]},
  "lls7": {"now":["A quiz online tells you that you are a \"visual learner\" and should avoid reading.","Studies found no benefit from matching teaching to styles. Using the method that fits the material still works better."],"nowj":["ネットの診断が、あなたは「視覚型」だから読むのはさけるべきだと言う。","研究では、スタイルに合わせても効果はなかった。内容に合う方法を使うほうが今もよく効く。"]},
  "lls8": {"now":["An experienced nurse glances at a patient and quickly notices something is wrong.","Like chess masters, experts see meaningful patterns built from years of experience. Chunking still explains expertise."],"nowj":["経験のある看護師が患者を見て、すぐに何かおかしいと気づく。","チェスの名人と同じく、専門家は何年もの経験から意味のある形を見る。まとまり（チャンク）は今も熟達を説明する。"]},
  "lls9": {"now":["A video promises you can master any skill in 10,000 hours of practice.","Ericsson stressed deliberate practice with feedback, not just hours. How you practice still matters more than how long."],"nowj":["動画が、1万時間練習すればどんな技術も身につくと約束する。","エリクソンが強調したのは時間ではなく、ふり返りのある意図的な練習。どう練習するかが、今も長さより大事。"]},
  "lls10": {"now":["You prepare to explain a topic to a study group and understand it better yourself.","Expecting to teach makes you organize ideas, as Nestojko's group found. That effect still works for any learner."],"nowj":["勉強会で説明する準備をすると、自分の理解が深まる。","ネストイコらが見つけたように、教えるつもりだと考えを整理する。その効果は今もどんな学ぶ人にも働く。"]},
  "lls11": {"now":["You get a quiz question wrong, and the correct answer sticks in your mind.","Kornell's study showed errors followed by feedback can strengthen memory. Mistakes are still part of learning."],"nowj":["小テストでまちがえると、正しい答えが頭に残る。","コーネルらの研究は、まちがいのあとに正解を知ると記憶が強まると示した。まちがいは今も学びの一部。"]},
  "lls12": {"now":["A parent tells a child \"you're so smart\" after every good grade.","Mueller and Dweck found praise for effort encourages more challenge. Praising process still supports persistence."],"nowj":["親が、よい点のたびに子どもに「頭がいいね」と言う。","ミュラーとドゥエックは、努力をほめると挑戦が増えると見つけた。やり方をほめることは今も粘り強さを支える。"]},
  "lls13": {"now":["You type every word in a lecture but later struggle to explain the main ideas.","Mueller and Oppenheimer found copying word for word reduces processing. Summarizing in your own words still helps more."],"nowj":["講義を一言ずつ打ちこんだが、あとで要点を説明できない。","ミュラーとオッペンハイマーは、一字一句写すと考える量が減ると見つけた。自分の言葉でまとめるほうが今も役立つ。"]},
  "lls14": {"now":["You promise yourself to exercise \"more\" this year but keep skipping it.","Milne's study showed a specific when-where plan helps people follow through. That kind of plan still works."],"nowj":["今年こそ「もっと」運動すると決めたのに、さぼってしまう。","ミルンの研究は、「いつ・どこで」の具体的な計画で続けやすくなると示した。そうした計画は今も効く。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('la110', '2027-03', {"lls2":{"1":["Students read a science text once. Then half reread it, and half put it away and wrote down all they could remember. Five minutes later the rereaders did slightly better. What would you predict one week later?","The recall group would remember much more.",["Rereaders would remember much more, since they saw the text more often.","Both would forget everything.","Only the most confident would remember."],"In Roediger and Karpicke's 2006 study, the picture flipped after a week: practicing recall beat rereading."]},"lls3":{"1":["A family learns 300 foreign words, practising either every 14, 28 or 56 days. Based on the spacing effect, which gap would give the best memory years later?","Every 56 days",["Every 14 days","All the same, because only the total number of practice sessions matters for memory","Every day"],"In the Bahrick family study, the longest gap, 56 days, gave the best memory years later."]},"lls4":{"1":["Students learn to find the volume of four shapes. One group practises one shape at a time; another mixes the shapes. During practice the one-at-a-time group looks better. What would you predict a week later?","The mixed group scores much higher.",["The one-at-a-time group scores much higher, since it did better in practice.","Both groups score zero.","There is no difference."],"In Rohrer and Taylor's 2007 study, after a week the mixed group scored about 63 percent and the blocked group about 20 percent."]},"lls6":{"1":["People rate how well they understand a zipper, then try to write a step-by-step explanation of how it works. What will probably happen to their rating?","It drops, because writing shows the gaps.",["It rises a lot.","It stays the same, since people always know exactly how much they understand about everyday things.","They refuse to write."],"Rozenblit and Keil called this the illusion of explanatory depth: explaining step by step reveals what we do not know."]},"lls7":{"1":["A teacher plans to test each student's \"learning style\" and teach visual learners only with pictures. What does a careful review of the evidence suggest?","There is little good evidence that matching teaching to styles helps.",["Matching doubles learning for everyone.","Styles explain all exam results.","Matching styles doubles learning for every student who has been tested in a good study."],"The 2008 review found very few studies with the right design, and those mostly found no benefit from matching."]},"lls11":{"1":["Before studying a word pair, you must guess the answer, and your guess is wrong. Then you see the right answer. Compared with only studying the pair, what usually happens later?","You remember the correct answer better.",["You remember your wrong guess forever.","You remember nothing.","You do worse, because a wrong guess always blocks the right answer later on."],"In Kornell, Hays and Bjork's 2009 study, guessing wrong first, then seeing the answer, beat simply studying."]},"lls12":{"1":["A school plans two short online sessions teaching that ability can grow with effort. Based on a large, careful national study, what is a realistic hope?","A modest rise in grades, mostly for lower-achieving students",["Every student's grades double","A large effect on all students","Grades fall for everyone who joins the sessions, in every school that tries them"],"Yeager's 2019 study of about 12,000 students found a modest rise among lower-achieving students: not magic, but helpful."]},"lls13":{"0":["Students take lecture notes either on a laptop or by hand. Laptop users can type almost as fast as the speaker talks. What are they more likely to do?","Copy more sentences word for word",["Score twice as high on every test","Forget everything","Put more ideas into their own words, since typing leaves time to think about meaning"],"Both the 2014 study and the 2021 repeat found that laptop users copied more of the lecture word for word."],"1":["During a lecture, a student watches videos on a laptop. Classmates sitting behind can see the screen. What is likely?","The classmates also learn less.",["They learn more by watching.","They are not affected.","They learn more, because the moving screen keeps them awake through the whole lecture."],"In Sana's 2013 study, students who could see a multitasking screen also learned less, not only the multitasker."]},"lls14":{"1":["A friend says, \"I kept my new reading habit for 30 days, then missed one day, so now I have to start over.\" What does a study of 96 people building habits suggest?","One missed day doesn't ruin it; habits often take around 66 days.",["Yes, start over, since habits form in exactly 21 days.","Habits form in exactly 21 days, and missing even one day erases all of the progress.","Habits never form."],"In the 2010 study, habits took a median of 66 days to become automatic, from 18 to 254 days, and one missed day did not ruin them."]}}, {"lls2":{"1":["学生が科学の文章を1回読む。そのあと半分は読み直し、半分は文章をしまって思い出せることを全部書いた。5分後は、読み直した学生が少しよかった。1週間後はどうなると予想する？","思い出す練習をしたグループのほうが、ずっと多く覚えている。",["読み直したグループのほうが、文章を多く見たので、ずっと多く覚えている。","どちらも全部忘れる。","いちばん自信のある学生だけが覚えている。"],"ローディガーとカーピックの2006年の研究では、1週間後に逆転し、思い出す練習が読み直しに勝った。"]},"lls3":{"1":["ある家族が300の外国語の単語を覚え、14日・28日・56日のどれかの間かくで練習する。間をあける効果から考えると、何年もあとにいちばんよく覚えているのは？","56日ごと",["14日ごと","記憶に効くのは練習の合計の回数だけなので、どれも同じ","毎日"],"バーリック家の研究では、いちばん長い56日の間かくが、何年もあとの記憶をいちばんよくした。"]},"lls4":{"1":["学生が4種類の形の体積の求め方を学ぶ。1つのグループは1種類ずつ、もう1つは形をまぜて練習する。練習中は1種類ずつのグループがよく見える。1週間後はどうなると予想する？","まぜたグループのほうがずっと高い点になる。",["練習中によかったので、1種類ずつのグループのほうがずっと高い点になる。","どちらも0点になる。","差はない。"],"ローラーとテイラーの2007年の研究では、1週間後、まぜたグループは約63%、1種類ずつのグループは約20%だった。"]},"lls6":{"1":["人々が、ファスナーをどれくらい分かっているかを点数で答え、そのあと、しくみを1歩ずつ説明する文を書こうとする。点数はどうなりそう？","書くとすき間が見えるので、下がる。",["大きく上がる。","人は身近なものをどれだけ分かっているかをいつも正しく知っているので、変わらない。","書くのをことわる。"],"ローゼンブリットとケイルはこれを「説明の深さの錯覚」と呼んだ。1歩ずつ説明すると、知らないことが見える。"]},"lls7":{"1":["先生が、生徒ひとりひとりの「学習スタイル」をテストし、目で学ぶ生徒には絵だけで教えようとする。証拠をていねいにまとめると、何が言える？","スタイルに教え方を合わせると良いという、確かな証拠はほとんどない。",["合わせると、だれでも2倍学べる。","スタイルがすべての試験の結果を説明する。","よい研究で調べたどの生徒も、スタイルを合わせると2倍以上多く学べた。"],"2008年のまとめでは、正しい作りの研究はとても少なく、その多くは合わせても効果がなかった。"]},"lls11":{"1":["ことばの組を学ぶ前に、答えを予想しなければならず、予想はまちがう。そのあと正しい答えを見る。組をただ学ぶだけのときとくらべて、あとでふつうどうなる？","正しい答えをよりよく覚えている。",["まちがった予想をずっと覚えている。","何も覚えていない。","まちがった予想がいつもあとで正しい答えのじゃまをするので、悪くなる。"],"コーネル、ヘイズ、ビョークの2009年の研究では、先にまちがえて予想してから答えを見るほうが、ただ学ぶよりよかった。"]},"lls12":{"1":["ある学校が、能力は努力でのびると教える短いオンラインの授業を2回する計画を立てる。大きくていねいな全国の研究から考えると、現実的な期待は？","おもに成績の低めの生徒で、成績が少し上がる",["どの生徒の成績も2倍になる","すべての生徒に大きな効果がある","ためしたどの学校でも、参加した全員の成績が下がる"],"約12,000人を調べたイェーガーたちの2019年の研究では、成績の低めの生徒で少し上がった。魔法ではないが役に立つ。"]},"lls13":{"0":["学生が講義のノートを、パソコンか手書きでとる。パソコンの人は、話す速さに近い速さで打てる。パソコンの人がしやすいのは？","文をそのまま写す",["どのテストでも2倍の点をとる","全部忘れる","打つのが速いぶん意味を考える時間ができるので、考えを自分のことばに直す"],"2014年の研究と2021年のくり返しのどちらでも、パソコンの人は講義をそのまま写すことが多かった。"],"1":["講義中、ある学生がパソコンで動画を見ている。うしろの席のクラスメートから画面が見える。何が起きそう？","クラスメートも学ぶ量が少なくなる。",["見ていてもっと多く学ぶ。","影響はない。","動く画面で講義のあいだずっと目がさめているので、もっと多く学ぶ。"],"サナたちの2013年の研究では、ながら作業の画面が見えるクラスメートも、本人だけでなく学ぶ量が少なかった。"]},"lls14":{"1":["友だちが「新しい読書の習慣を30日続けたけど、1日休んだから、もう最初からやり直し」と言う。習慣を作る96人の研究からは何が言える？","1日休んでもこわれない。習慣には66日くらいかかることが多い。",["習慣はちょうど21日でできるので、そう、やり直し。","習慣はちょうど21日ででき、1日でも休むと、それまでの分が全部消える。","習慣はできない。"],"2010年の研究では、習慣が自動になるのに中央値66日、18〜254日の幅があり、1日休んでもこわれなかった。"]}});
