/* PHI 101 哲学入門 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は la101-2027-02.js と同じ）。
   1月版（phi101-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Plato『弁明』『パイドン』『国家』・荘子（Giles 訳）・Descartes『方法序説』・Plutarch・Locke・Hume・『論語』と『孟子』（Legge 訳）・
     Mill『功利主義』・Kant『人倫の形而上学の基礎づけ』・Hobbes・Aristotle『ニコマコス倫理学』・William James・Turing 1950）と
     📘 教科書（OpenStax Introduction to Philosophy、CC BY。節と章末の Review Questions）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた。分は語数からの見積もり（教科書は約150語/分、古い訳の原典は約120語/分）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lph1・lph14 は2つ）＝ 1月版とあわせて30。期末は30問。
   ・講の問いのうち覚えるだけの7問を、初めての場面で使う問いに書きかえる（TW_EDR。問いは5問のまま）。 */
(() => {
  const ID = 'phi101', ED = '2027-02', PM = 10;
  const OS = 'https://openstax.org/books/introduction-philosophy/pages/';
  const tb = (n, t, slug, m, q, qj) => [[`OpenStax Introduction to Philosophy, ${n} ${t}`, OS + slug, m, q, 'tb'],
    [`OpenStax『Introduction to Philosophy』${n} ${t}（英語）`, OS + slug, m, qj, 'tb']];
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const rq = (ch, m) => [[`OpenStax Introduction to Philosophy, Ch. ${ch} Review Questions`, OS + ch + '-review-questions', m, RQ[0], 'tb'],
    [`OpenStax『Introduction to Philosophy』第${ch}章の Review Questions（英語）`, OS + ch + '-review-questions', m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const APO = ['Plato, Apology (translated by Benjamin Jowett)', 'プラトン『ソクラテスの弁明』（ジョウェット英訳）'];
  const REP = ['Plato, The Republic (translated by Benjamin Jowett)', 'プラトン『国家』（ジョウェット英訳）'];
  const UT = ['John Stuart Mill, Utilitarianism (1863)', 'ジョン・スチュアート・ミル『功利主義』（1863）'];
  const DES = ['René Descartes, Discourse on the Method (1637; translated by John Veitch)', 'ルネ・デカルト『方法序説』（1637、ヴィーチ英訳）'];
  const D = {
    lph1: {
      ...RD(src(APO[0] + ', from the beginning of Socrates\' speech to "And now, Meletus, I will ask you another question"', APO[1] + '、ソクラテスの話の始めから「さてメレトスよ、もう1つきこう」まで（英語）', GB(1656), 32,
        'Retell the oracle story in your own words. What exactly did Socrates find when he questioned the politicians, the poets and the craftsmen?', '神託の話を自分のことばで言い直す。ソクラテスが政治家・詩人・職人に問いかけて、正確には何がわかったか。'),
        tb('1.1', 'What Is Philosophy?', '1-1-what-is-philosophy', 27, 'Which definition of philosophy in this section fits Socrates best?', 'この節の哲学の定義のうち、ソクラテスにいちばん合うのはどれか。'),
        tb('1.3', 'Socrates as a Paradigmatic Historical Philosopher', '1-3-socrates-as-a-paradigmatic-historical-philosopher', 32, 'What is the Socratic method? Describe its steps.', 'ソクラテスの方法とは何か。手順を書く。'),
        rq(1, 20)),
      px: [['Socrates says he is wiser only because he knows that he does not know. Is this a contradiction? Explain.', 'No; he claims no knowledge of the big questions, but he knows the limits of his knowledge, which others lacked.', 'Knowing what you do not know is a kind of knowledge.'],
        ['Write three Socratic questions to ask someone who says, "Success means being rich."', 'For example: "What do you mean by success? Are there rich people you would not call successful? Could someone poor be successful?"', 'Socratic questions test a definition with examples and counterexamples.'],
        ['Why did the politicians become angry with Socrates?', 'He showed in public that they did not know what they claimed to know, which hurt their reputation.', 'Being shown ignorance in public feels like an attack.'],
        ['Give an example from today of someone who speaks with confidence outside their field.', 'For example, a famous actor giving medical advice, or a sports star predicting the economy.', 'Expertise in one area does not transfer automatically.'],
        ['What is the difference between "I don\'t know" as an end and as a beginning?', 'As an end it stops thinking; as a beginning it opens a search for better answers.', 'Socratic ignorance is the start of inquiry.'],
        ['Write one belief you hold strongly and one question that could test it.', 'For example: "Hard work always pays off." Test: "Are there people who worked hard and did not succeed, and why?"', 'Philosophy starts by examining your own beliefs, not only others\'.']],
      pxj: [['ソクラテスは、知らないと知っているから自分は賢いのだと言う。これは矛盾か。説明する。', '矛盾ではない。大きな問いについての知識は主張しないが、自分の知識の限界は知っている。それはほかの人になかった。', '知らないことを知るのも、知識の一つ。'],
        ['「成功とはお金持ちになることだ」と言う人に、ソクラテス式の問いを3つ書く。', 'たとえば「成功とはどういう意味か」「成功と呼べないお金持ちはいるか」「貧しくても成功した人はいるか」。', 'ソクラテス式の問いは、例と反例で定義をためす。'],
        ['政治家たちがソクラテスにおこったのはなぜか。', '知っていると言うことを実は知らないと、人前で示したから。評判がきずついた。', '人前で無知を示されると、攻撃されたように感じる。'],
        ['自分の分野の外で自信を持って話す人の、今の例をあげる。', 'たとえば医療の助言をする有名な俳優、景気を予想するスポーツ選手。', '一つの分野の専門性は、自動的にはほかに移らない。'],
        ['「わからない」を終わりにするのと、始まりにするのはどうちがうか。', '終わりにすると考えが止まる。始まりにすると、よりよい答えをさがし始める。', 'ソクラテスの無知は、問いの始まり。'],
        ['自分が強く持っている考えを1つと、それをためす問いを1つ書く。', 'たとえば「努力は必ずむくわれる」。ためす問い：「努力したのに成功しなかった人はいるか。なぜか」。', '哲学は、人の考えだけでなく、自分の考えを調べることから始まる。']],
      x: [['A new manager is sure she knows how to run the team and refuses to ask the workers anything. Using the lesson of Socrates and the oracle, what is the main risk?', 'She may not know what she does not know, so she misses problems the workers could have shown her.', ['She will work too slowly.', 'She will be too humble.', 'There is no risk if she is confident.'], 'Socrates found that people who think they know are less wise than those who know their limits; asking questions reveals hidden gaps.'],
        ['A student writes, "Philosophy is useless because it never finds final answers." Which reply fits Socrates best?', 'Examining our beliefs is valuable even without final answers, because it removes false certainty and improves how we live and decide.', ['Philosophy always finds final answers.', 'The student is right; only answers matter.', 'Philosophy is only about ancient history.'], 'For Socrates, the examined life itself has value; removing false beliefs is progress.']],
      xj: [['新しい部長は、チームの動かし方はわかっていると思い、働く人に何もきかない。ソクラテスと神託の教えから、いちばんの危険は？', '自分が知らないことを知らないかもしれず、働く人が示せた問題を見落とす。', ['仕事がおそくなりすぎる。', 'けんきょになりすぎる。', '自信があれば危険はない。'], 'ソクラテスは、知っていると思う人は、自分の限界を知る人より賢くないとわかった。問うとかくれたすきまが見える。'],
        ['生徒が「哲学は最後の答えを見つけないので役に立たない」と書いた。ソクラテスにいちばん合う返事は？', '最後の答えがなくても、考えを調べることには価値がある。まちがった確信を取りのぞき、生き方や決め方をよくするから。', ['哲学はいつも最後の答えを見つける。', '生徒は正しい。答えだけが大事。', '哲学は古い歴史の話だけ。'], 'ソクラテスにとって、吟味する生き方そのものに価値がある。まちがった考えを取りのぞくことは前進。']]
    },
    lph2: {
      ...RD(src(APO[0] + ', from "And now, Meletus, I will ask you another question" to the end', APO[1] + '、「さてメレトスよ、もう1つきこう」から終わりまで（英語）', GB(1656), 63,
          'Socrates says "the unexamined life is not worth living." Find the sentence and explain why he would rather die than stop questioning.', 'ソクラテスは「吟味されない生は生きるに値しない」と言う。その文を見つけ、なぜ問いをやめるより死をえらぶのか説明する。'),
        src('Plato, Phaedo (translated by Benjamin Jowett), the closing pages: the death of Socrates', 'プラトン『パイドン』（ジョウェット英訳）終わりの数ページ：ソクラテスの死（英語）', GB(1658), 9,
          'How does Socrates behave in his last hour? What does his calm say about his beliefs?', 'ソクラテスは最後の1時間をどうすごすか。その落ち着きは、彼の考えについて何を語るか。'),
        tb('4.2', 'Classical Philosophy', '4-2-classical-philosophy', 37, 'How did Plato and Aristotle continue what Socrates started?', 'プラトンとアリストテレスは、ソクラテスが始めたことをどう受けついだか。')),
      px: [['Socrates could have escaped or promised to stop teaching. Why did he refuse?', 'He believed questioning was his duty to the god and to the city, and that a good man should not do wrong to save his life.', 'He placed integrity above survival.'],
        ['Socrates compares himself to a gadfly that stings a lazy horse. Explain the image.', 'Athens was like a large, sleepy horse; Socrates kept it awake by asking uncomfortable questions.', 'Critics can be useful to a society even when they are annoying.'],
        ['Was Socrates\' trial fair? Give one reason for and one against.', 'For: a large jury of citizens voted under the law. Against: he was punished for asking questions and holding unpopular views.', 'A legal process can still produce an unjust result.'],
        ['Name a modern person who accepted a heavy cost rather than stop speaking the truth.', 'For example, a journalist or whistle-blower who reported wrongdoing and lost their job or freedom.', 'The question of conscience versus safety is still alive.'],
        ['What does "the unexamined life is not worth living" ask of an ordinary person today?', 'To think about why we believe and do what we do, instead of only following habit or others.', 'Self-examination is open to everyone, not only philosophers.'],
        ['Socrates said he would obey the god rather than the jury. When is it right to disobey a rule?', 'Possible answer: when obeying would mean doing serious wrong, and one accepts the consequences openly.', 'Civil disobedience has conditions: serious wrong, openness and accepting the penalty.']],
      pxj: [['ソクラテスは、にげることも、教えるのをやめると約束することもできた。なぜことわったのか。', '問うことは神と町への務めであり、よい人は命を守るために悪をなすべきでないと信じていたから。', '彼は生きのびることより、正しくあることを上に置いた。'],
        ['ソクラテスは、自分をなまけた馬をさすアブにたとえる。このたとえを説明する。', 'アテネは大きくて眠そうな馬のようで、ソクラテスは居心地の悪い問いで目をさまさせた。', 'うるさくても、批判する人は社会の役に立ちうる。'],
        ['ソクラテスの裁判は公平だったか。賛成と反対の理由を1つずつ。', '賛成：多くの市民の陪審が法にそって投票した。反対：問いかけと人気のない考えのせいで罰された。', '法の手続きでも、不正な結果は出うる。'],
        ['真実を言うのをやめるより、重い代償を受け入れた今の人を1人あげる。', 'たとえば、不正を報じて職や自由を失った記者や内部告発者。', '良心と安全の問いは、いまも生きている。'],
        ['「吟味されない生は生きるに値しない」は、今のふつうの人に何を求めるか。', '習慣や人に従うだけでなく、なぜそう信じ、そうするのかを考えること。', '自分を調べることは、哲学者だけでなくだれにでもできる。'],
        ['ソクラテスは陪審より神に従うと言った。きまりに従わないのが正しいのはどんなときか。', '答えの例：従うと重い悪をなすことになり、結果をおおやけに受け入れるとき。', '市民的不服従には条件がある：重い悪・おおやけにすること・罰を受け入れること。']],
      x: [['A doctor is told by her hospital to hide a dangerous mistake from a patient. She tells the patient the truth and is fired. How would Socrates most likely judge her choice?', 'As right: doing what is just matters more than keeping one\'s position or safety.', ['As foolish, because she lost her job.', 'As wrong, because rules must always be obeyed.', 'As unimportant, because only results matter.'], 'Socrates chose death over giving up what he believed was right; he judged actions by justice, not by personal cost.']],
      xj: [['医者が病院から、危ないミスを患者にかくすよう言われた。彼女は患者に本当のことを言い、くびになった。ソクラテスは彼女の選択をどう判断しそうか。', '正しいと。正しいことをするのは、地位や安全を守るより大事だから。', ['職を失ったので、おろかだと。', 'きまりにはいつも従うべきなので、まちがいだと。', '結果だけが大事なので、どうでもよいと。'], 'ソクラテスは、正しいと信じることをすてるより死をえらんだ。行いを、自分の損ではなく正しさで判断した。']]
    },
    lph3: {
      ...RD(src(REP[0] + ', the end of Book VI (the sun and the divided line) and the opening of Book VII (the cave), to the passage on the "art of conversion"', REP[1] + ' 第6巻の終わり（太陽と線分）と第7巻の始め（洞窟）、「向け変えの技術」のくだりまで（英語）', GB(1497), 40,
          'Plato says education is not putting sight into blind eyes but turning the soul toward the light. What does this mean for how you study?', 'プラトンは、教育は見えない目に視力を入れることではなく、魂を光のほうへ向け変えることだと言う。自分の学び方にとって何を意味するか。'),
        tb('7.1', 'What Epistemology Studies', '7-1-what-epistemology-studies', 23, 'What are the main questions of epistemology? Which one does the cave story raise?', '認識論の主な問いは何か。洞窟の話はどれを問うか。'),
        tb('7.2', 'Knowledge', '7-2-knowledge', 16, 'What is the difference between true belief and knowledge?', '正しい思いこみと知識はどうちがうか。'),
        rq(7, 20)),
      px: [['In the cave story, what do the shadows, the fire and the sun stand for?', 'Shadows: appearances and opinions; fire: the source of those appearances; sun: the Good, the source of truth.', 'Each part of an allegory maps to an idea.'],
        ['Why does the freed prisoner\'s eyes hurt when he first sees the light?', 'Learning truths that challenge our habits is painful and confusing at first.', 'Real learning often feels uncomfortable.'],
        ['Why might the other prisoners laugh at, or even attack, the one who returns?', 'His claims sound crazy to them, and he cannot see well in the dark, so he seems foolish.', 'People defend the world they know.'],
        ['Give a modern example of "shadows on the wall".', 'For example, a social-media feed that shows only one side, or advertising images of perfect lives.', 'Allegories stay useful when applied to new situations.'],
        ['Is the cave story optimistic or pessimistic about learning? Explain.', 'Both: it says people can turn toward truth, but the climb is hard and others may resist.', 'Plato sees education as possible but demanding.'],
        ['What would be your own "first step out of the cave" in a subject you study?', 'For example, reading an original source instead of a summary, or testing a belief instead of repeating it.', 'Applying the allegory to yourself makes it concrete.']],
      pxj: [['洞窟の話で、影・火・太陽は何を表すか。', '影：見かけと思いこみ。火：その見かけのもと。太陽：善、真理のみなもと。', 'たとえ話のそれぞれの部分が、考えに対応する。'],
        ['自由になった囚人は、初めて光を見ると目がいたむ。なぜか。', '習慣をゆさぶる真理を学ぶのは、最初はいたく、とまどうものだから。', '本当の学びは、居心地が悪く感じることが多い。'],
        ['もどってきた人を、ほかの囚人が笑い、おそいさえするかもしれないのはなぜか。', '彼の言うことは彼らにはばかげて聞こえ、暗やみでよく見えないので、おろかに見えるから。', '人は、自分の知る世界を守ろうとする。'],
        ['「壁の影」の今の例をあげる。', 'たとえば片方だけを見せる SNS のフィード、完璧な生活の広告の写真。', 'たとえ話は、新しい場面に当てはめると役に立ち続ける。'],
        ['洞窟の話は、学びについて楽観的か悲観的か。説明する。', '両方。人は真理のほうを向けるが、登るのはむずかしく、ほかの人が抵抗するかもしれない。', 'プラトンは、教育はできるがきびしいものと見る。'],
        ['自分の学んでいる分野で、自分の「洞窟から出る最初の一歩」は何か。', 'たとえば、まとめでなく原典を読む、考えをくり返すのでなくためす。', 'たとえ話を自分に当てはめると具体的になる。']],
      x: [['A teacher gives students only summaries and correct answers to memorise, saying it is the fastest way to learn. What would Plato\'s cave image suggest is missing?', 'The students\' own turning toward understanding: they need to see and test ideas themselves, not just receive answers.', ['Nothing; memorising answers is enough.', 'More summaries and shorter answers.', 'Stricter punishment for wrong answers.'], 'For Plato, education turns the whole soul toward the light; it cannot be poured in from outside like answers into a container.']],
      xj: [['先生は、いちばん早く学べると言って、生徒にまとめと正しい答えだけをあたえて暗記させる。プラトンの洞窟のイメージから、何が足りないか。', '生徒自身が理解のほうへ向き直ること。答えを受け取るだけでなく、自分で考えを見て、ためす必要がある。', ['何も足りない。答えの暗記で十分。', 'もっと多くのまとめと短い答え。', 'まちがいへのきびしい罰。'], 'プラトンにとって、教育は魂全体を光へ向け変えること。入れ物に答えを注ぐように、外から入れることはできない。']]
    },
    lph4: {
      ...RD(src('Zhuangzi, Chapter II "The Identity of Contraries" (translated by Herbert A. Giles, 1889), ending with the butterfly dream', '荘子 第2篇「斉物論」（ハーバート・A・ジャイルズ英訳、1889）胡蝶の夢で終わる（英語）', GB(59709), 40,
          'Zhuangzi says that words like "this" and "that" depend on where you stand. Give one example of a judgement that changes with the point of view.', '荘子は、「これ」と「あれ」のようなことばは、どこに立つかで変わると言う。見方で変わる判断の例を1つあげる。'),
        src(DES[0] + ', Part IV', DES[1] + ' 第4部（英語）', GB(59), 23,
          'Descartes doubts everything he can, even whether he is dreaming. What is the one thing he finds he cannot doubt, and why?', 'デカルトは、夢を見ているのかさえ、疑えるものはすべて疑う。疑えない1つのことは何で、なぜか。'),
        tb('7.4', 'Skepticism', '7-4-skepticism', 19, 'What is the difference between global and local skepticism?', '全体の懐疑と部分の懐疑はどうちがうか。'),
        tb('9.5', 'Daoism', '9-5-daoism', 17, 'How does the Daoist view of opposites differ from a strict either/or way of thinking?', '道家の反対のものの見方は、きびしい「どちらか一方」の考え方とどうちがうか。')),
      px: [['Can you prove right now that you are not dreaming? Try, then explain the difficulty.', 'Any test (pinching, reading text twice) could also happen in a dream, so no test inside the experience seems to settle it.', 'The dream problem shows the limits of proof from experience.'],
        ['What did Descartes conclude from "I am doubting"?', 'That he must exist as a thinking thing: "I think, therefore I am."', 'Doubt itself is a kind of thinking, so the doubter exists.'],
        ['How do Zhuangzi and Descartes respond differently to the dream puzzle?', 'Descartes looks for a certain foundation; Zhuangzi accepts the uncertainty and sees it as part of the changing of things.', 'The same puzzle can lead to a search for certainty or to peace with uncertainty.'],
        ['Give an everyday example where a "fact" depends on the observer\'s position.', 'For example, whether a road is "far" depends on whether you walk or drive.', 'Zhuangzi points to the relativity of many judgements.'],
        ['If you cannot be certain of something, does that mean all beliefs are equally good? Explain.', 'No; beliefs can still be more or less reasonable, supported by more or less evidence.', 'Lack of certainty is not the same as lack of reasons.'],
        ['Write a short dialogue (4 lines) between Zhuangzi and Descartes about the dream.', 'For example: D: "I must find something certain." Z: "Why must you?" D: "Without it, knowledge has no foundation." Z: "Perhaps the butterfly did not need one."', 'Writing a dialogue shows you understand both views.']],
      pxj: [['いま夢を見ていないと証明できるか。ためしてから、むずかしさを説明する。', 'どのテスト（ほおをつねる、字を2回読む）も夢の中で起こりうるので、体験の中のテストでは決まらないように思える。', '夢の問題は、体験からの証明の限界を示す。'],
        ['デカルトは「私は疑っている」から何をみちびいたか。', '考えるものとして自分は存在するにちがいない：「我思う、ゆえに我あり」。', '疑うこと自体が考えることなので、疑う人は存在する。'],
        ['荘子とデカルトは、夢のなぞにどうちがって答えるか。', 'デカルトは確かな土台をさがす。荘子は不確かさを受け入れ、ものの変化の一部と見る。', '同じなぞが、確かさの探求にも、不確かさとの和解にもつながりうる。'],
        ['「事実」が見る人の立場で変わる、身近な例をあげる。', 'たとえば、道が「遠い」かは、歩くか車で行くかで変わる。', '荘子は、多くの判断が相対的であることを指さす。'],
        ['何かを確実に知れないなら、どの考えも同じくらいよいということか。説明する。', 'ちがう。考えは、根拠の多い少ないで、より筋が通ったり通らなかったりする。', '確実さがないことは、理由がないことと同じではない。'],
        ['夢について、荘子とデカルトの短い対話（4行）を書く。', 'たとえば デ：「確かなものを見つけねば」。荘：「なぜねばならぬ？」デ：「なければ知識に土台がない」。荘：「蝶には土台が要らなかったかもしれぬ」。', '対話を書くと、両方の考えをわかっていることが示せる。']],
      x: [['A friend watches a very realistic virtual-reality film and says, "Now I can\'t trust anything I see, so all opinions are equally true." How would Descartes most likely reply?', 'Doubt is a method for finding what is certain (such as "I think, therefore I am"), not a reason to treat all opinions as equal.', ['He would agree that all opinions are equal.', 'He would say virtual reality cannot fool anyone.', 'He would say we should stop thinking about it.'], 'Descartes used doubt to reach firm foundations; he did not conclude that every belief is as good as any other.']],
      xj: [['友だちが、とてもリアルなVRの映画を見て「もう見るものは何も信じられない。だからどの意見も同じくらい正しい」と言う。デカルトはどう答えそうか。', '疑いは確かなもの（「我思う、ゆえに我あり」など）を見つけるための方法で、すべての意見を同じとあつかう理由ではない。', ['すべての意見は同じだと賛成する。', 'VRはだれもだませないと言う。', 'そのことを考えるのはやめるべきだと言う。'], 'デカルトは確かな土台にたどりつくために疑いを使った。どの考えも同じくらいよいとは結論しなかった。']]
    },
    lph5: {
      ...RD(src('Plutarch, Life of Theseus (translated by Aubrey Stewart and George Long), the passage on the ship the Athenians kept until the time of Demetrius Phalereus', 'プルタルコス「テセウス伝」（スチュアートとロング英訳）アテネ人がデメトリオス・ファレレウスの時代まで保った船のくだり（英語）', GB(14033), 10,
          'Plutarch says the ship became an example for philosophers. What two answers did they argue over?', 'プルタルコスは、船が哲学者の例になったと言う。彼らはどの2つの答えを争ったか。'),
        src('John Locke, An Essay Concerning Human Understanding (1690), Book II, Chapter XXVII "Of Identity and Diversity"', 'ジョン・ロック『人間知性論』（1690）第2巻 第27章「同一性と差異について」（英語）', GB(10615), 67,
          'Locke imagines the soul of a prince entering the body of a cobbler. Who is the person afterwards, according to Locke, and why?', 'ロックは、王子の魂が靴屋の体に入ることを想像する。ロックによれば、そのあとの人はだれか。なぜか。'),
        tb('6.1', 'Substance', '6-1-substance', 19, 'What is a substance, and why does change make the idea puzzling?', '実体とは何か。変化があると、なぜその考えがなぞめくのか。'),
        tb('6.2', 'Self and Identity', '6-2-self-and-identity', 26, 'Compare the body view, the memory view and the "no-self" view of personal identity.', '人の同一性について、体の説・記憶の説・「無我」の説をくらべる。')),
      px: [['Your body replaces most of its cells over the years. Are you the same person as at age five? Give one reason for and one against.', 'For: continuous memories, character and body history. Against: almost no shared cells, memories, or beliefs.', 'Identity over time depends on what we count as "the same".'],
        ['If all the old boards of Theseus\'s ship were collected and rebuilt into a second ship, which one is the real ship?', 'Possible answers: the repaired ship (continuity of use and place) or the rebuilt one (original material); the puzzle shows two criteria in conflict.', 'Thought experiments separate criteria that usually go together.'],
        ['On Locke\'s memory view, is a person who loses all memory of a crime responsible for it?', 'Locke would say he is not the same person in the relevant sense; many people disagree and point to the same body and brain.', 'Theories of identity have practical consequences for law and blame.'],
        ['What is the "no-self" view, and how might it change how we see our worries?', 'It holds there is no fixed, unchanging self, only changing processes; worries about "who I really am" may loosen.', 'Some traditions see the fixed self as a source of suffering.'],
        ['A company changes its name, owners and products over 50 years. Is it the same company? What makes you say so?', 'It may count as the same if there is continuity of legal identity and gradual change; if everything changed at once, less so.', 'Gradual change and continuity matter for identity.'],
        ['Write one sentence describing what makes you "you" over time.', 'Any honest answer, e.g. "My memories and the people I care about, more than my body."', 'Personal identity is also a question about values.']],
      pxj: [['体は年月とともにほとんどの細胞を入れかえる。あなたは5歳のときと同じ人か。賛成と反対の理由を1つずつ。', '賛成：つながった記憶・性格・体の歴史。反対：同じ細胞も、記憶も考えも、ほとんどない。', '時間をこえた同一性は、何を「同じ」と数えるかによる。'],
        ['テセウスの船の古い板を全部集めて2つめの船を組み立てたら、どちらが本物か。', '答えの例：直し続けた船（使われ方と場所のつながり）か、組み立てた船（もとの材料）か。なぞは、2つの基準がぶつかることを示す。', '思考実験は、ふだんはいっしょにある基準を分ける。'],
        ['ロックの記憶の説では、罪の記憶をすべて失った人は、その罪に責任があるか。', 'ロックは、大事な意味では同じ人ではないと言うだろう。多くの人は、同じ体と脳を指して反対する。', '同一性の理論は、法や責めることに実際の影響を持つ。'],
        ['「無我」の説とは何か。なやみの見方をどう変えうるか。', '固定した変わらない自分はなく、変わり続ける働きだけがあるという説。「本当の自分はだれか」というなやみがゆるむかもしれない。', '固定した自分を、苦しみのもとと見る伝統もある。'],
        ['会社が50年かけて、名前・持ち主・商品を変えた。同じ会社か。そう言う理由は？', '法の上のつながりがあり少しずつ変わったなら、同じと数えうる。全部が一度に変わったなら、そうは言いにくい。', '少しずつの変化とつながりが、同一性にとって大事。'],
        ['時間がたっても自分を「自分」にしているものを1文で書く。', '正直な答えならよい。たとえば「体よりも、記憶と大事に思う人たち」。', '人の同一性は、価値の問いでもある。']],
      x: [['A company offers a future service: your brain is scanned, the copy is uploaded to a computer, and your body dies painlessly. The copy has all your memories. Using this lecture, what is the key question before agreeing?', 'Whether the copy would be you or only someone exactly like you: memory continuity may not be enough if the original stream of experience ends.', ['How much the service costs.', 'Whether the computer is fast.', 'Whether the copy will like the same food.'], 'The ship of Theseus and Locke\'s memory view show that "same memories" and "same person" may come apart.']],
      xj: [['ある会社が未来のサービスを売る：脳を読み取って写しをコンピュータにうつし、体は痛みなく死ぬ。写しは記憶をすべて持つ。この講から、同意する前の大事な問いは？', '写しはあなたなのか、あなたにそっくりな別の人なのか。もとの体験の流れが終わるなら、記憶のつながりだけでは足りないかもしれない。', ['サービスがいくらか。', 'コンピュータが速いか。', '写しが同じ食べ物を好きか。'], 'テセウスの船とロックの記憶の説は、「同じ記憶」と「同じ人」がはなれうることを示す。']]
    },
    lph6: {
      ...RD(src('David Hume, An Enquiry Concerning Human Understanding (1748), Section IV "Sceptical Doubts Concerning the Operations of the Understanding"', 'デイヴィッド・ヒューム『人間知性研究』（1748）第4節「知性の働きについての懐疑的な疑い」（英語）', GB(9662), 41,
          'Hume says we cannot prove by reasoning that the future will resemble the past. Explain his example of bread, then say why we still expect bread to nourish us.', 'ヒュームは、未来が過去に似ることを推論で証明できないと言う。パンの例を説明し、それでも私たちがパンで養われると期待するのはなぜか言う。'),
        tb('7.3', 'Justification', '7-3-justification', 27, 'What is the difference between foundationalism and coherentism?', '基礎づけ主義と整合主義はどうちがうか。'),
        tb('1.2', 'How Do Philosophers Arrive at Truth?', '1-2-how-do-philosophers-arrive-at-truth', 38, 'Which methods in this section rely on induction, and which on deduction?', 'この節の方法のうち、帰納にたよるのはどれで、演繹にたよるのはどれか。')),
      px: [['Every swan seen in Europe was white. Did that prove all swans are white? Why not?', 'No; it was an inductive generalisation, and one black swan in Australia showed it false.', 'Many confirmations cannot prove a universal claim; one counterexample can disprove it.'],
        ['A turkey is fed every morning for 1,000 days. On day 1,001 it is killed. What does this story show?', 'Past regularity does not guarantee the future; the turkey\'s confidence grew as its risk grew.', 'Induction can fail suddenly when hidden conditions change.'],
        ['Is it irrational to expect the sun to rise tomorrow? Explain using Hume.', 'Not in daily life; Hume says custom or habit makes us expect it, but this expectation is not proved by reason.', 'Hume separates practical confidence from logical proof.'],
        ['Give one way scientists reduce the risk of black-swan surprises.', 'Test predictions under many different conditions and actively look for counterexamples.', 'Seeking disconfirmation is stronger than collecting confirmations.'],
        ['Turn this into a more careful claim: "This investment always goes up."', '"This investment has gone up in most of the last 20 years, but past returns do not guarantee future ones."', 'Careful claims state the evidence and its limits.'],
        ['What is the difference between "unlikely" and "impossible"? Use the black swan.', 'Black swans seemed impossible to Europeans but were only unseen; unlikely events can still happen.', 'Confusing "not seen" with "impossible" is a common error.']],
      pxj: [['ヨーロッパで見られた白鳥はみな白かった。それで「白鳥はすべて白い」と証明されたか。なぜか。', 'されない。帰納の一般化で、オーストラリアの黒い白鳥1羽でまちがいとわかった。', '多くの確認でも全体の主張は証明できない。反例1つでくつがえせる。'],
        ['七面鳥は1,000日、毎朝えさをもらった。1,001日目に殺された。この話は何を示すか。', '過去の規則性は未来を保証しない。七面鳥の自信は、危険とともに大きくなった。', 'かくれた条件が変わると、帰納は急に失敗しうる。'],
        ['明日も日がのぼると期待するのは不合理か。ヒュームを使って説明する。', '日々の生活では不合理ではない。ヒュームは、習慣が期待させると言う。ただしその期待は、推論で証明されてはいない。', 'ヒュームは、実際の確信と論理の証明を分ける。'],
        ['科学者が、黒い白鳥のおどろきの危険をへらす方法を1つあげる。', 'いろいろな条件で予測をためし、反例を自分からさがす。', '反証をさがすほうが、確認を集めるより強い。'],
        ['もっと注意深い主張にする：「この投資はいつも上がる」。', '「この投資はこの20年のほとんどで上がったが、過去の利益は未来を保証しない」。', '注意深い主張は、根拠とその限界を言う。'],
        ['「ありそうにない」と「ありえない」はどうちがうか。黒い白鳥で説明する。', '黒い白鳥はヨーロッパ人にはありえないと思えたが、見られていなかっただけ。ありそうにないことも起こりうる。', '「見たことがない」と「ありえない」を取りちがえるのは、よくある誤り。']],
      x: [['A bank\'s risk model was built on 30 years of data in which house prices never fell nationally, so it treated a national fall as impossible. What is the main lesson of this lecture?', 'Thirty years of observations cannot prove that something will never happen; the model should plan for unseen events.', ['Thirty years is long enough to be certain.', 'Only very old data matters.', 'Models should ignore all past data.'], 'Like the white swans, a long record of regularity is inductive evidence, not proof; one unseen case can break it.']],
      xj: [['銀行のリスクのモデルは、全国で家の値段が一度も下がらなかった30年のデータで作られ、全国での下落をありえないとしていた。この講のいちばんの教えは？', '30年の観察でも、何かが決して起こらないとは証明できない。モデルは見たことのないできごとにそなえるべき。', ['30年あれば確実と言える。', 'とても古いデータだけが大事。', 'モデルは過去のデータをすべて無視すべき。'], '白い白鳥のように、長い規則性の記録は帰納の根拠であって証明ではない。見たことのない1件でくずれうる。']]
    },
    lph7: {
      ...RD(src('Confucius, The Analects (translated by James Legge), Books IV, XII and XV', '孔子『論語』（ジェームズ・レッグ英訳）第4・12・15篇（英語）', GB(3330), 36,
          'Find the passages where Confucius explains reciprocity (shu) and "do not do to others what you would not want done to yourself". How is this different from simply following laws?', '孔子が「恕」と「己の欲せざる所は人に施すなかれ」を説くくだりを見つける。ただ法に従うこととどうちがうか。'),
        tb('3.3', 'Classical Chinese Philosophy', '3-3-classical-chinese-philosophy', 45, 'What do ren and li mean, and how do they work together?', '仁と礼とは何か。どう組み合わさって働くか。'),
        rq(3, 20)),
      px: [['State Confucius\'s "one word" principle in your own words and give an everyday example.', 'Do not do to others what you would not want done to you; e.g. not interrupting others if you dislike being interrupted.', 'Reciprocity turns your own feelings into a guide for treating others.'],
        ['Confucius said leading people by laws and punishments makes them avoid punishment but feel no shame. What did he prefer, and why?', 'Leading by virtue and ritual, so people develop a sense of shame and become good themselves.', 'Inner character lasts longer than fear of punishment.'],
        ['Why does Confucius think family relationships are the starting point of goodness?', 'They are where we first learn care, respect and duty, which can then extend to society.', 'Moral habits grow from close relationships outward.'],
        ['Give one way a company could use Confucian ideas instead of only rules.', 'Leaders model honesty and respect, and staff are trained through daily practices, so good behaviour becomes habit.', 'Example and practice shape character.'],
        ['Is "do not do to others what you would not want done to you" enough for all moral questions? Give a limit.', 'No; people want different things, and it says little about helping others actively or about conflicts between duties.', 'A good principle may still need other principles.'],
        ['Write one small daily ritual that could build respect in a class or office.', 'For example, greeting everyone by name each morning, or thanking the person who spoke before you.', 'Confucius saw small rituals as training for character.']],
      pxj: [['孔子の「一言」の原則を自分のことばで言い、身近な例をあげる。', '自分がされたくないことを人にしない。たとえば話をさえぎられるのがいやなら、人の話をさえぎらない。', '恕は、自分の気持ちを人への接し方の手がかりにする。'],
        ['孔子は、法と罰でみちびくと人は罰をさけるが恥を感じないと言った。何をよしとしたか。なぜか。', '徳と礼でみちびくこと。人が恥を知り、自分からよくなるから。', '内の人がらは、罰へのおそれより長く続く。'],
        ['孔子は、なぜ家族の関係を善の出発点と考えるのか。', '家族は、思いやり・敬意・務めを初めて学ぶ場所で、それが社会へ広がりうるから。', '道徳の習慣は、近い関係から外へ育つ。'],
        ['会社がきまりだけでなく、孔子の考えを使う方法を1つあげる。', '上に立つ人が正直と敬意の手本を見せ、毎日のならわしで社員を育て、よいふるまいが習慣になる。', '手本と練習が、人がらを形づくる。'],
        ['「自分がされたくないことを人にしない」は、すべての道徳の問いに十分か。限界を1つあげる。', '十分ではない。人によって望むことがちがい、積極的に人を助けることや務めどうしのぶつかりについてはあまり言わない。', 'よい原則にも、ほかの原則が要ることがある。'],
        ['クラスや職場で敬意を育てる、小さな毎日の礼を1つ書く。', 'たとえば毎朝みんなを名前であいさつする、前に話した人にお礼を言う。', '孔子は、小さな礼を人がらの訓練と見た。']],
      x: [['A school has many rules against bullying, yet bullying continues secretly. A Confucian adviser is asked for one long-term change. What would she most likely suggest?', 'Have teachers and older students model respect and build daily practices of kindness, so students develop their own sense of shame and care.', ['Double the punishments.', 'Install more cameras and remove all rules.', 'Let students solve it with no adult guidance.'], 'Confucius held that laws and punishments make people avoid getting caught; virtue grows through example, relationships and ritual.']],
      xj: [['学校にはいじめを禁じるきまりがたくさんあるのに、いじめはかくれて続く。孔子の考えの助言者が、長い目で見た変化を1つたずねられた。何をすすめそうか。', '先生や上級生が敬意の手本を見せ、毎日の思いやりのならわしを作り、生徒が自分の恥と思いやりを育てるようにする。', ['罰を2倍にする。', 'カメラをふやし、きまりを全部なくす。', '大人の手助けなしで生徒に解決させる。'], '孔子は、法と罰では人はつかまらないようにするだけだと考えた。徳は、手本・関係・礼を通して育つ。']]
    },
    lph8: {
      ...RD(src('Mencius (translated by James Legge), Book II, Part I (Kung-sun Ch\'âu), including the child about to fall into a well and the four beginnings', '『孟子』（ジェームズ・レッグ英訳）公孫丑 上、井戸に落ちそうな子と四端をふくむ（英語）', 'https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_2/The_Works_of_Mencius/chapter03', 36,
          'Mencius names four "beginnings" (sprouts) of goodness. List them and the virtue each one grows into.', '孟子は善の4つの「はじまり」（芽）をあげる。書き出し、それぞれがどの徳に育つか言う。'),
        tb('8.1', 'The Fact-Value Distinction', '8-1-the-fact-value-distinction', 14, 'Is "humans feel alarm when a child is in danger" a fact or a value? Can a value be built on it?', '「子が危ないと人はぎょっとする」は事実か価値か。その上に価値を立てられるか。'),
        tb('8.3', 'Metaethics', '8-3-metaethics', 20, 'Which metaethical view is closest to Mencius: realism, relativism or another? Why?', 'どのメタ倫理の立場が孟子に近いか：実在論、相対主義、ほかか。なぜか。'),
        tb('8.2', 'Basic Questions about Values', '8-2-basic-questions-about-values', 9, 'What is the difference between intrinsic and instrumental value?', '内在的な価値と道具としての価値はどうちがうか。'),
        rq(8, 20)),
      px: [['Why does Mencius stress that the feeling of alarm is not for praise or to avoid a bad reputation?', 'To show that the feeling is natural and comes before any calculation of self-interest.', 'He is arguing that goodness is part of human nature.'],
        ['Mencius compares goodness to sprouts that need care. What happens if they are neglected?', 'They wither; people can become cruel if their good beginnings are not developed by education and good conditions.', 'Nature gives a start, not a finished character.'],
        ['Xunzi, a later Confucian, said human nature is bad and goodness comes from training. Give one fact that seems to support each side.', 'Mencius: even babies show distress when others cry. Xunzi: young children often grab toys and must learn to share.', 'Evidence can be read in support of either view.'],
        ['How could a city design a policy based on Mencius\'s view of human nature?', 'For example, by creating conditions (food, safety, schools) in which people\'s good beginnings can grow, rather than relying only on punishment.', 'Views of human nature shape policy.'],
        ['Is a person who feels the alarm but does not help still good? Explain.', 'They have the beginning of goodness, but the sprout has not grown into action; Mencius would say it must be developed.', 'Feeling is the start; virtue needs action.'],
        ['Write one example from your life where you felt a "sprout" of compassion. What did you do with it?', 'Any honest example, e.g. helping a lost child find their parent.', 'Noticing your own sprouts is how Mencius wants us to cultivate them.']],
      pxj: [['孟子は、ぎょっとする気持ちが、ほめられるためや悪い評判をさけるためではないと強調する。なぜか。', 'その気持ちが自然で、損得の計算より先に来ると示すため。', '彼は、善が人の本性の一部だと論じている。'],
        ['孟子は、善を手入れの要る芽にたとえる。放っておくとどうなるか。', 'かれる。教育やよい条件で育てなければ、人は冷たくなりうる。', '本性があたえるのは出発点で、完成した人がらではない。'],
        ['のちの儒者の荀子は、人の本性は悪で、善は訓練から来ると言った。それぞれを支えそうな事実を1つずつあげる。', '孟子：赤ちゃんでもほかの子が泣くと苦しそうにする。荀子：小さな子はよくおもちゃをうばい、分けることを学ぶ必要がある。', '根拠は、どちらの考えの支えとしても読める。'],
        ['市が、孟子の人の本性の見方にもとづく政策を作るとしたら、どうするか。', 'たとえば、罰だけにたよらず、人の善のはじまりが育つ条件（食べ物・安全・学校）を作る。', '人の本性の見方が、政策を形づくる。'],
        ['ぎょっとしても助けない人は、それでもよい人か。説明する。', '善のはじまりはあるが、芽が行いに育っていない。孟子は育てねばならないと言うだろう。', '気持ちは始まりで、徳には行いが要る。'],
        ['自分の生活で、思いやりの「芽」を感じた例を1つ書く。それをどうしたか。', '正直な例ならよい。たとえば迷子の子が親を見つけるのを助けた。', '自分の芽に気づくことが、孟子の言う育て方。']],
      x: [['A study finds that toddlers often try to help an adult who drops something, even with no reward. Which philosopher\'s view does this most support, and what would he add?', 'Mencius: it fits his idea of natural beginnings of goodness, and he would add that these sprouts must still be cultivated.', ['Xunzi: it proves human nature is bad.', 'Mencius: it proves no education is needed.', 'Neither; it has nothing to do with ethics.'], 'Mencius saw natural sprouts of compassion but insisted they need care to grow into virtue.']],
      xj: [['研究で、小さな子は、ほうびがなくても、ものを落とした大人を助けようとすることが多いとわかった。どの哲学者の考えをいちばん支えるか。彼は何を足すか。', '孟子。善の自然なはじまりの考えに合う。そして、その芽はやはり育てなければならないと足すだろう。', ['荀子。人の本性が悪だと証明する。', '孟子。教育はいらないと証明する。', 'どちらでもない。倫理と関係ない。'], '孟子は思いやりの自然な芽を見たが、徳に育つには手入れが要ると強く言った。']]
    },
    lph9: {
      ...RD(src(UT[0] + ', Chapter II "What Utilitarianism Is", from "The objectors to utilitarianism cannot always be charged" to the end of the chapter', UT[1] + ' 第2章「功利主義とは何か」、「功利主義に反対する人がいつも…とは言えない」から章の終わりまで（英語）', GB(11224), 38,
          'Mill answers the objection that there is no time to calculate consequences before acting. What is his answer?', 'ミルは、行う前に結果を計算する時間がないという反論に答える。どう答えるか。'),
        src(UT[0] + ', Chapter IV "Of What Sort of Proof the Principle of Utility Is Susceptible"', UT[1] + ' 第4章「功利の原理はどんな証明を受けいれるか」（英語）', GB(11224), 24,
          'Mill argues that the only proof that something is desirable is that people desire it. Is this a good argument? Give one objection.', 'ミルは、何かが望ましいことのただ1つの証明は人がそれを望むことだと論じる。よい議論か。反論を1つあげる。'),
        tb('9.1', 'Requirements of a Normative Moral Theory', '9-1-requirements-of-a-normative-moral-theory', 4, 'What should a good moral theory be able to do?', 'よい道徳の理論には何ができるべきか。'),
        tb('9.2', 'Consequentialism', '9-2-consequentialism', 19, 'What is the difference between act and rule utilitarianism?', '行為功利主義と規則功利主義はどうちがうか。'),
        rq(9, 20)),
      px: [['In the switch case, most people pull the lever. In the footbridge case, most refuse to push the man. What is the main difference?', 'In the footbridge case you use a person as a means by direct force; in the switch case the death is a side effect.', 'Many people feel that how harm is caused matters, not only how much.'],
        ['How would a strict utilitarian answer both trolley cases?', 'Save five in both, since five deaths are worse than one.', 'Utilitarianism counts outcomes equally, however they come about.'],
        ['A hospital could save five patients by taking the organs of one healthy visitor. Why do almost all utilitarians reject this?', 'Rule utilitarians: a rule allowing it would destroy trust in hospitals and cause more harm overall.', 'Looking at rules and long-term effects changes the calculation.'],
        ['Give one strength of utilitarianism for public policy.', 'It asks for evidence about effects and counts everyone\'s welfare equally, e.g. in deciding health budgets.', 'Consequences matter greatly when deciding for millions.'],
        ['Give one weakness of utilitarianism.', 'It can seem to allow harming a few for the many and ignores rights and justice.', 'Critics say some acts are wrong even if outcomes are good.'],
        ['A self-driving car company must program crash choices. Write one rule and say which theory it follows.', 'For example: "Minimise the total number of people harmed" (utilitarian) or "Never swerve onto the pavement" (rule/duty-based).', 'Abstract theories become concrete in design decisions.']],
      pxj: [['レバーの場合、ほとんどの人は引く。歩道橋の場合、ほとんどの人は男をおさない。主なちがいは何か。', '歩道橋では、人を直接の力で手段として使う。レバーでは、死はわきの結果。', '害の量だけでなく、どう害を起こすかが大事だと感じる人が多い。'],
        ['きびしい功利主義者は、2つの路面電車の場合にどう答えるか。', 'どちらでも5人を救う。5人の死は1人の死より悪いから。', '功利主義は、結果がどう起きたかにかかわらず同じに数える。'],
        ['病院は、健康な見舞い客1人の臓器をとれば5人の患者を救える。ほとんどの功利主義者がこれを否定するのはなぜか。', '規則功利主義：それを許すきまりは病院への信頼をこわし、全体としてもっと大きな害を生む。', 'きまりと長い目の影響を見ると、計算が変わる。'],
        ['公共の政策にとっての、功利主義の強みを1つあげる。', '影響についての根拠を求め、みんなの幸せを同じに数える。たとえば医療の予算を決めるとき。', '何百万人について決めるとき、結果はとても大事。'],
        ['功利主義の弱みを1つあげる。', '多くの人のために少しの人を害することを許すように見え、権利や正義を無視しうる。', '結果がよくても、まちがった行いはあると批判する人は言う。'],
        ['自動運転の会社が、事故のときの選び方をプログラムする。きまりを1つ書き、どの理論に従うか言う。', 'たとえば「害を受ける人の合計を最も少なくする」（功利主義）、「決して歩道にハンドルを切らない」（きまり・義務にもとづく）。', '抽象的な理論が、設計の決定で具体的になる。']],
      x: [['A government can either fund a program that saves 100 lives a year with certainty, or one that has a 50% chance of saving 300 lives. A utilitarian adviser compares the expected results. Which program does she recommend, and on what basis?', 'The second, because its expected result is 150 lives a year, more than 100, if only expected lives saved are counted.', ['The first, because certainty always matters more.', 'Neither, because lives cannot be compared.', 'Both equally, because they cost the same.'], 'Utilitarian reasoning compares expected outcomes; others might add concerns about risk, fairness or rights.']],
      xj: [['政府は、毎年確実に100人を救う計画か、50%の確率で300人を救う計画のどちらかにお金を出せる。功利主義の助言者は、期待される結果をくらべる。どちらを、何をもとにすすめるか。', '2つめ。救われる命の期待値だけを数えるなら、年150人で100人より多いから。', ['1つめ。確実さがいつも大事だから。', 'どちらでもない。命はくらべられないから。', '費用が同じなので、どちらも同じ。'], '功利主義の考え方は、期待される結果をくらべる。ほかの人は、危険・公平・権利の心配を足すかもしれない。']]
    },
    lph10: {
      ...RD(src('Immanuel Kant, Fundamental Principles of the Metaphysic of Morals (1785; translated by Thomas Kingsmill Abbott), First Section', 'イマヌエル・カント『人倫の形而上学の基礎づけ』（1785、アボット英訳）第1章（英語）', GB(5682), 45,
          'Kant says nothing is good without qualification except a good will. Why does he reject talents, wealth and even happiness as unconditionally good?', 'カントは、よい意志のほかに、無条件でよいものはないと言う。才能・富・幸福さえ無条件によいとしないのはなぜか。'),
        src('Immanuel Kant, Fundamental Principles of the Metaphysic of Morals, Second Section, to the end of the four examples of the categorical imperative', 'イマヌエル・カント『人倫の形而上学の基礎づけ』第2章、定言命法の4つの例の終わりまで（英語）', GB(5682), 64,
          'Pick one of Kant\'s four examples (such as the false promise) and explain step by step why the maxim cannot be willed as a universal law.', 'カントの4つの例（うその約束など）から1つ選び、なぜその格率を普遍的な法則として意志できないのか、順に説明する。'),
        tb('9.3', 'Deontology', '9-3-deontology', 18, 'State the two main formulations of the categorical imperative in your own words.', '定言命法の2つの主な定式を、自分のことばで言う。')),
      px: [['Apply Kant\'s universal-law test to "I will cheat on tests when it helps me."', 'If everyone cheated, tests would no longer measure anything, so the maxim defeats itself; cheating is wrong.', 'A maxim that cannot work when universal is not permitted.'],
        ['What does it mean to treat a person "merely as a means"? Give an example.', 'Using someone for your goals without respecting their own choices, e.g. lying to a friend to get a loan.', 'Respect means treating people as ends with their own purposes.'],
        ['A shopkeeper gives correct change only because cheating would hurt business. Does his act have moral worth, according to Kant?', 'No; it agrees with duty but is done from self-interest, not from duty.', 'Kant judges the motive, not only the action.'],
        ['Why does Kant say you may not lie even to the murderer at the door? Do you agree?', 'Because lying cannot be made a universal law and treats the other as a means; many people disagree and think protecting a life outweighs this.', 'The case tests whether duties can have exceptions.'],
        ['Find a way to deal with the murderer at the door without lying.', 'For example, refuse to answer, close the door, or call for help.', 'Kantians look for options that keep duties and protect people.'],
        ['Give one strength of Kant\'s ethics compared with utilitarianism.', 'It protects individual rights and dignity, so a person cannot be sacrificed just because the numbers favour it.', 'Duties set limits on what we may do for good outcomes.']],
      pxj: [['カントの普遍化のテストを「役に立つときはテストでカンニングする」に当てはめる。', 'みんながカンニングすると、テストは何も測らなくなり、格率は自分をこわす。だからカンニングはまちがい。', '普遍にすると成り立たない格率は、許されない。'],
        ['人を「単に手段として」あつかうとはどういうことか。例をあげる。', 'その人自身の選びを尊重せず、自分の目的のために使うこと。たとえばお金を借りるために友だちにうそをつく。', '尊重するとは、自分の目的を持つ目的として人をあつかうこと。'],
        ['店主は、ごまかすと商売に悪いからというだけで、正しいおつりをわたす。カントによれば、この行いに道徳的な価値はあるか。', 'ない。義務に合ってはいるが、義務からではなく損得から行われている。', 'カントは、行いだけでなく動機を見る。'],
        ['カントは、戸口の殺人者にもうそをついてはいけないと言う。なぜか。あなたは賛成か。', 'うそは普遍的な法則にできず、相手を手段としてあつかうから。命を守ることのほうが重いと考え、反対する人も多い。', 'この例は、義務に例外がありうるかをためす。'],
        ['うそをつかずに、戸口の殺人者に対処する方法を見つける。', 'たとえば答えない、戸を閉める、助けを呼ぶ。', 'カントの立場の人は、義務を守りつつ人を守る選択肢をさがす。'],
        ['功利主義とくらべた、カントの倫理の強みを1つあげる。', '一人ひとりの権利と尊厳を守る。数が有利だからといって、人をぎせいにできない。', '義務は、よい結果のためにしてよいことに限界を置く。']],
      x: [['A company considers secretly selling users\' private messages to advertisers. Profits would rise and users might never find out. Using Kant\'s second formulation, what is the main objection?', 'It treats users merely as means to profit, without their consent, which disrespects them as persons.', ['It is fine if no one finds out.', 'It is wrong only if profits fall.', 'It is fine because advertisers are also people.'], 'Kant\'s humanity formula forbids using people merely as tools; consent and respect matter even when harm is hidden.']],
      xj: [['会社が、利用者の個人メッセージをこっそり広告会社に売ることを考えている。利益は上がり、利用者は気づかないかもしれない。カントの第2の定式で、いちばんの反論は？', '利用者の同意なしに、利益のための単なる手段としてあつかい、人として尊重していない。', ['だれも気づかなければよい。', '利益が下がるときだけまちがい。', '広告会社も人なのでよい。'], 'カントの人間性の定式は、人を単に道具として使うことを禁じる。害がかくれていても、同意と尊重が大事。']]
    },
    lph11: {
      ...RD(src(REP[0] + ', the opening of Book II: Glaucon\'s challenge and the ring of Gyges', REP[1] + ' 第2巻の始め：グラウコンの挑戦とギュゲスの指輪（英語）', GB(1497), 33,
          'Glaucon claims people are just only because they fear being caught. Summarise his argument in three steps.', 'グラウコンは、人が正しくあるのはつかまるのがこわいからにすぎないと言う。彼の議論を3段階でまとめる。'),
        src('Thomas Hobbes, Leviathan (1651), Chapter XIII "Of the Naturall Condition of Mankind, as Concerning Their Felicity, and Misery"', 'トマス・ホッブズ『リヴァイアサン』（1651）第13章「人類の自然の状態について」（英語・古いつづり）', GB(3207), 18,
          'Hobbes says life without government would be "solitary, poore, nasty, brutish, and short". How is his view of human nature close to Glaucon\'s?', 'ホッブズは、政府のない生活は「孤独で貧しく、いやらしく、残酷で短い」と言う。彼の人間の見方は、グラウコンにどう近いか。'),
        tb('9.4', 'Virtue Ethics', '9-4-virtue-ethics', 26, 'What is the "golden mean"? Give the mean between cowardice and recklessness.', '「中庸」とは何か。おくびょうと向こう見ずのあいだの中庸をあげる。'),
        tb('11.3', 'Political Legitimacy and Duty', '11-3-political-legitimacy-and-duty', 23, 'What is the social contract, and how does it answer Glaucon?', '社会契約とは何か。グラウコンにどう答えるか。')),
      px: [['If you had the ring of Gyges for one day, what would you do? What does your answer show about your character?', 'Any honest answer; if you would do things you hide now, your goodness may depend partly on being seen.', 'The thought experiment tests whether we value justice for itself.'],
        ['How might Socrates (in the Republic) answer that the unjust person with the ring is not truly happy?', 'Injustice disorders the soul; a person ruled by greed and fear is not at peace, even if rich and powerful.', 'Plato links justice to inner harmony.'],
        ['What is Aristotle\'s idea of virtue as a habit? Give an example.', 'We become honest by doing honest acts repeatedly until honesty is part of us, like learning an instrument.', 'Character is built through practice.'],
        ['Find the golden mean between stinginess and wastefulness.', 'Generosity: giving the right amount, to the right people, at the right time.', 'Virtue is a mean relative to the situation, not exactly the middle.'],
        ['Hobbes and Glaucon think we need rules because people are selfish. Give one fact that supports and one that challenges this.', 'Supports: crime often rises when police are absent. Challenges: many people return lost wallets even when no one is watching.', 'Human behaviour shows both selfish and cooperative sides.'],
        ['Online, many people act as if they had Gyges\' ring. Give one example and one way to encourage good behaviour without being seen.', 'Example: anonymous insults. Way: build communities where good behaviour is noticed and modelled, and practise kindness until it is habit.', 'Virtue ethics aims at character that holds even when unseen.']],
      pxj: [['ギュゲスの指輪を1日持ったら、何をするか。答えはあなたの人がらについて何を示すか。', '正直な答えならよい。いまかくしていることをするなら、自分のよさは見られていることに少したよっているかもしれない。', 'この思考実験は、正義をそれ自体として大事にしているかをためす。'],
        ['『国家』のソクラテスは、指輪を持つ不正な人が本当は幸せでないと、どう答えうるか。', '不正は魂をみだす。欲とおそれに支配された人は、豊かで力があっても心が安らがない。', 'プラトンは、正義を内の調和と結びつける。'],
        ['アリストテレスの、習慣としての徳の考えとは何か。例をあげる。', '正直な行いをくり返すことで、正直が自分の一部になる。楽器を覚えるのと同じ。', '人がらは練習で作られる。'],
        ['けちと浪費のあいだの中庸を見つける。', '気前のよさ：正しい量を、正しい人に、正しいときにあたえる。', '徳は場面に応じた中庸で、ちょうど真ん中とは限らない。'],
        ['ホッブズとグラウコンは、人は自分勝手なのできまりが要ると考える。支える事実と、疑わせる事実を1つずつあげる。', '支える：警察がいないと犯罪がふえることが多い。疑わせる：見られていなくても、落とした財布を返す人は多い。', '人のふるまいには、自分勝手な面と協力する面の両方がある。'],
        ['ネットでは、多くの人がギュゲスの指輪を持つようにふるまう。例を1つと、見られていなくてもよいふるまいをうながす方法を1つあげる。', '例：名前を出さない悪口。方法：よいふるまいが気づかれ手本になる場を作り、習慣になるまで親切を練習する。', '徳の倫理は、見られていなくても保たれる人がらをめざす。']],
      x: [['An employee always follows the rules when the manager is present but cuts corners when alone. A colleague says, "That\'s normal; everyone is like that." Which reply best uses this lecture?', 'Glaucon would say the colleague is right about many people, but Plato and Aristotle would answer that real virtue is a character that acts well even when unseen, and it can be built by practice.', ['The colleague is right, so nothing can change.', 'The only answer is more cameras.', 'Rules do not matter at all.'], 'The ring of Gyges asks whether we are good only when watched; virtue ethics says character can be trained to hold when unseen.']],
      xj: [['ある社員は、部長がいるときはいつもきまりを守るが、一人のときは手をぬく。同僚が「ふつうだよ。みんなそうだ」と言う。この講をいちばんよく使う返事は？', 'グラウコンなら、多くの人については同僚が正しいと言う。でもプラトンとアリストテレスは、本当の徳は見られていなくてもよく行う人がらで、練習で作れると答える。', ['同僚が正しく、何も変えられない。', 'ただ1つの答えは、カメラをふやすこと。', 'きまりはまったく大事でない。'], 'ギュゲスの指輪は、見られているときだけよいのかを問う。徳の倫理は、見られなくても保たれる人がらを訓練できると言う。']]
    },
    lph12: {
      ...RD(src(UT[0] + ', Chapter II, from the beginning to "The objectors to utilitarianism cannot always be charged" (higher and lower pleasures)', UT[1] + ' 第2章、始めから「功利主義に反対する人がいつも…とは言えない」まで（高い快と低い快・英語）', GB(11224), 38,
          'Mill says it is "better to be Socrates dissatisfied than a fool satisfied." How does he decide which pleasures are higher?', 'ミルは「満足した愚か者より、不満足なソクラテスのほうがよい」と言う。どの快が高いかを、彼はどう決めるか。'),
        src('Aristotle, The Nicomachean Ethics (Project Gutenberg English translation), Book I', 'アリストテレス『ニコマコス倫理学』（グーテンベルクの英訳）第1巻（英語）', GB(8438), 75,
          'Aristotle says happiness (eudaimonia) is an activity of the soul in accordance with virtue over a complete life. Why is a life of pleasure alone not enough for him?', 'アリストテレスは、幸福（エウダイモニア）は、生涯を通じた、徳にかなう魂の活動だと言う。なぜ快楽だけの生では足りないのか。'),
        tb('8.4', 'Well-Being', '8-4-well-being', 21, 'Compare hedonism, desire-satisfaction and objective-list theories of well-being.', '幸せについて、快楽説・欲求充足説・客観的リスト説をくらべる。')),
      px: [['Would you plug into Nozick\'s experience machine for life? Give your reason.', 'Any reasoned answer; many say no because they want to really do things and really be with others, not only feel as if they do.', 'Your answer reveals whether you think pleasure is all that matters.'],
        ['What three things does Nozick say we want besides experiences?', 'To actually do things, to be a certain kind of person, and to be in contact with reality.', 'These are reasons to think well-being is more than feeling good.'],
        ['How would Mill\'s idea of higher pleasures answer the experience machine?', 'The machine could give higher pleasures too, so Mill might accept it; critics say this shows pleasure-based theories miss something.', 'Thought experiments test the limits of a theory.'],
        ['Give one modern technology that works a little like the experience machine.', 'For example, endless video feeds or games designed to keep us feeling rewarded.', 'The question is no longer purely imaginary.'],
        ['Aristotle says one swallow does not make a spring. What does he mean about happiness?', 'Happiness is judged over a whole life of activity, not by a single good day or feeling.', 'Flourishing is a pattern, not a moment.'],
        ['Write a list of three things that would make your life go well that are not only pleasant feelings.', 'For example: real friendships, learning a skill well, helping my family.', 'Objective-list theories name goods beyond pleasure.']],
      pxj: [['ノージックの経験機械に、一生つながるか。理由を言う。', '理由のある答えならよい。多くの人は、そう感じるだけでなく、本当に何かをし、本当に人といたいので、ことわる。', '答えは、快楽だけが大事と思うかを示す。'],
        ['ノージックは、体験のほかに私たちが望むものを3つあげる。何か。', '本当に何かをすること、ある種の人であること、現実とふれていること。', 'これらは、幸せが気持ちよさ以上のものだと考える理由。'],
        ['ミルの高い快の考えは、経験機械にどう答えるか。', '機械は高い快もあたえられるので、ミルは受け入れるかもしれない。批判する人は、快にもとづく理論が何かを見落としている証拠だと言う。', '思考実験は、理論の限界をためす。'],
        ['経験機械に少し似た今の技術を1つあげる。', 'たとえば、終わりのない動画のフィードや、ほうびを感じさせ続けるように作ったゲーム。', 'この問いは、もう想像だけのものではない。'],
        ['アリストテレスは、ツバメ1羽で春にはならないと言う。幸福について何を言いたいのか。', '幸福は、1日のよい日や気持ちではなく、生涯の活動全体で判断される。', '開花は形であって、一瞬ではない。'],
        ['気持ちよさだけではない、自分の生をよくするものを3つ書く。', 'たとえば、本当の友情、技をよく身につけること、家族を助けること。', '客観的リスト説は、快をこえる善をあげる。']],
      x: [['A company builds an app that measures users\' happiness only by how much pleasure they report each hour, and tries to maximise it with endless entertainment. Which idea from this lecture gives the strongest objection?', 'Nozick\'s experience machine and Aristotle: a good life includes real activity, achievement and relationships, not only pleasant feelings.', ['Mill would say pleasure does not matter.', 'There is no objection; feeling good is all that matters.', 'Kant would require more advertisements.'], 'The experience machine suggests most people value more than pleasant experience; Aristotle defines happiness as excellent activity over a life.']],
      xj: [['会社が、利用者の幸せを1時間ごとの快の申告だけで測り、終わりのない娯楽で最大にしようとするアプリを作る。この講のどの考えが、いちばん強い反論になるか。', 'ノージックの経験機械とアリストテレス：よい生には、気持ちよさだけでなく、本当の活動・達成・関係がふくまれる。', ['ミルは快は大事でないと言う。', '反論はない。気持ちよさがすべて。', 'カントなら広告をふやせと言う。'], '経験機械は、多くの人が快い体験以上のものを大事にすると示す。アリストテレスは幸福を、生涯を通じたすぐれた活動と定める。']]
    },
    lph13: {
      ...RD(src('William James, "The Dilemma of Determinism" (1884), in The Will to Believe, and Other Essays in Popular Philosophy (1897), the first half', 'ウィリアム・ジェームズ「決定論のジレンマ」（1884）『信じる意志』（1897）前半（英語）', GB(26659), 50,
          'James asks us to imagine walking home by one street or another. What does he think regret shows about whether the future is open?', 'ジェームズは、家まで2つの道のどちらかで帰ることを想像させる。後悔は、未来が開いているかについて何を示すと彼は考えるか。'),
        src('David Hume, An Enquiry Concerning Human Understanding (1748), Section VIII "Of Liberty and Necessity", Part I', 'デイヴィッド・ヒューム『人間知性研究』（1748）第8節「自由と必然について」第1部（英語）', GB(9662), 47,
          'Hume argues that liberty and necessity are compatible. What does he mean by "liberty", and why does he think it fits with causes?', 'ヒュームは、自由と必然は両立すると論じる。「自由」で何を意味し、なぜ原因と合うと考えるのか。'),
        tb('6.4', 'Free Will', '6-4-free-will', 10, 'Define determinism, libertarianism and compatibilism in one sentence each.', '決定論・自由意志論・両立論をそれぞれ1文で定義する。'),
        rq(6, 20)),
      px: [['Libet found brain activity before people felt they decided. Name one reason this may not prove there is no free will.', 'The early activity may be preparation, not a decision; people can still veto the movement; and finger-tapping may not represent important choices.', 'Experiments must be interpreted carefully before drawing big conclusions.'],
        ['What is a compatibilist definition of a free act?', 'An act that comes from your own desires and reasoning without outside force, even if it has causes.', 'Compatibilists say freedom is about the kind of cause, not the absence of causes.'],
        ['If determinism is true, does it make sense to praise and blame? Give one view.', 'Compatibilists say yes: praise and blame shape future behaviour and respond to what comes from a person\'s character.', 'Responsibility practices can be justified even in a caused world.'],
        ['Why might believing "I have no free will" affect behaviour?', 'Studies suggest people may try less or act less honestly if they believe their choices do not matter.', 'Beliefs about freedom can influence effort and ethics.'],
        ['Give an example of a choice that feels free but is strongly shaped by causes.', 'For example, choosing a snack at a supermarket where products at eye level sell more.', 'Many choices are influenced by design and habit.'],
        ['Write your own view on free will in three sentences, with one reason.', 'Any reasoned view, e.g. compatibilism: "My choices have causes, but they are still mine when they come from my reasons."', 'Taking a position and giving a reason is the core of philosophical writing.']],
      pxj: [['リベットは、決めたと感じる前に脳が動くことを見つけた。これが自由意志がないと証明しない理由を1つあげる。', '早い活動は決定ではなく準備かもしれない。人は動きを取り消せる。指を動かすことは大事な選択を代表しないかもしれない。', '大きな結論を出す前に、実験はていねいに解釈する。'],
        ['両立論の、自由な行いの定義は何か。', '原因があっても、外からの強制なしに、自分の欲求と考えから出た行い。', '両立論は、自由は原因がないことではなく、原因の種類の問題だと言う。'],
        ['決定論が正しいなら、ほめたり責めたりするのに意味はあるか。1つの立場を示す。', '両立論は、ある、と言う。ほめることと責めることは、これからのふるまいを形づくり、その人がらから出たものに応える。', '原因のある世界でも、責任のならわしは正当化できる。'],
        ['「自分に自由意志はない」と信じると、なぜふるまいが変わりうるのか。', '選びが大事でないと信じると、努力しなくなったり、正直でなくなったりしうると示す研究がある。', '自由についての考えは、努力と倫理に影響しうる。'],
        ['自由に感じるが、原因に強く形づくられている選びの例をあげる。', 'たとえば、目の高さの商品がよく売れるスーパーでおやつを選ぶ。', '多くの選びは、設計と習慣に影響される。'],
        ['自由意志についての自分の考えを、理由1つつきで3文で書く。', '理由のある考えならよい。たとえば両立論：「私の選びには原因があるが、自分の理由から出たなら、それでも私のものだ」。', '立場をとって理由を出すのが、哲学の文の中心。']],
      x: [['A defendant argues, "My brain made me do it; brain scans show my decisions start before I am aware of them, so I am not responsible." What is the most careful response based on this lecture?', 'Brain activity before awareness does not show that the act did not come from the person\'s own reasons; compatibilists hold people responsible when acts flow from their character and are not forced.', ['He is right; no one is ever responsible.', 'Brain scans prove he is lying.', 'Responsibility depends only on the size of the brain.'], 'Libet-style results are open to interpretation; compatibilism explains why caused actions can still be one\'s own.']],
      xj: [['被告が「脳がそうさせた。脳の画像では、決定は気づく前に始まる。だから私に責任はない」と主張する。この講にもとづく、いちばん注意深い答えは？', '気づく前の脳の活動は、その行いが本人の理由から出なかったことを示さない。両立論は、行いが人がらから出て強制されていないなら責任を問う。', ['彼が正しい。だれもけっして責任はない。', '脳の画像は彼のうそを証明する。', '責任は脳の大きさだけで決まる。'], 'リベット型の結果は解釈が分かれる。両立論は、原因のある行いでも自分のものでありうる理由を説明する。']]
    },
    lph14: {
      ...RD(src(DES[0] + ', Part V (on machines, animals and language)', DES[1] + ' 第5部（機械・動物・ことばについて・英語）', GB(59), 48,
          'Descartes gives two tests that, he says, no machine could pass. What are they? Would a modern AI chatbot pass them?', 'デカルトは、どんな機械も通れないという2つのテストをあげる。何か。今のAIのチャットボットは通るか。'),
        src('A. M. Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Sections 1, 2 and 6', 'A・M・チューリング「計算機械と知能」Mind 59（1950）第1・2・6節（英語）', 'https://redirect.cs.umbc.edu/courses/471/papers/turing.pdf', 42,
          'Turing replaces "Can machines think?" with the imitation game. Choose one objection in Section 6 and say whether his answer convinces you.', 'チューリングは「機械は考えられるか」を模倣ゲームに置きかえる。第6節の反論を1つ選び、彼の答えに納得するか言う。'),
        tb('10.3', 'Business Ethics and Emerging Technology', '10-3-business-ethics-and-emerging-technology', 21, 'What ethical questions about AI does this section raise?', 'この節は、AIについてどんな倫理の問いを出すか。'),
        tb('1.4', 'An Overview of Contemporary Philosophy', '1-4-an-overview-of-contemporary-philosophy', 9, 'Which branch of contemporary philosophy deals with minds and machines?', '今の哲学のどの分野が、心と機械をあつかうか。')),
      px: [['Explain Searle\'s Chinese room in three sentences.', 'A man who knows no Chinese follows a rule book to answer Chinese notes perfectly. Outsiders think he understands Chinese. But he only manipulates symbols, so following rules is not understanding.', 'The argument separates producing right answers from understanding meaning.'],
        ['Give the "systems reply" to the Chinese room and Searle\'s answer.', 'Reply: the whole system (man + book + room) understands. Searle: even if the man memorised the book, he still would not understand.', 'Each side tests where understanding could be located.'],
        ['How is Turing\'s imitation game different from Searle\'s question?', 'Turing asks whether a machine can behave indistinguishably from a person in conversation; Searle asks whether behaviour alone shows real understanding.', 'One is a behavioural test, the other asks about inner meaning.'],
        ['A chatbot gives a correct answer to a medical question. What should you still check, and why?', 'Whether the answer is reliable and sourced, because fluent text does not guarantee understanding or truth.', 'Fluency is not the same as knowledge.'],
        ['Is a calculator that adds correctly "understanding" numbers? Give your view and a reason.', 'Most say no: it follows fixed rules without grasping meaning; some say understanding is just the right kind of rule-following.', 'The question tests what we mean by understanding.'],
        ['Write one question you would ask an AI to test whether it understands, not only repeats patterns.', 'For example, an unusual situation that needs common sense, such as "Can I put a giraffe in a fridge?" and asking it to explain why.', 'Novel cases probe understanding better than familiar ones.']],
      pxj: [['サールの中国語の部屋を3文で説明する。', '中国語を知らない男が規則の本に従い、中国語のメモに完璧に答える。外の人は彼が中国語をわかると思う。でも彼は記号を動かしているだけで、規則に従うことは理解ではない。', 'この議論は、正しい答えを出すことと意味を理解することを分ける。'],
        ['中国語の部屋への「システムの反論」と、サールの答えを書く。', '反論：全体のしくみ（男＋本＋部屋）が理解している。サール：男が本を暗記しても、やはり理解しない。', 'どちらも、理解がどこにありうるかをためす。'],
        ['チューリングの模倣ゲームは、サールの問いとどうちがうか。', 'チューリングは、会話で機械が人と見分けられないようにふるまえるかを問う。サールは、ふるまいだけで本当の理解を示せるかを問う。', '一方はふるまいのテスト、もう一方は内の意味を問う。'],
        ['チャットボットが、医療の質問に正しい答えを出した。それでも何を確かめるべきか。なぜか。', '答えが信頼でき、出典があるか。なめらかな文は、理解も真実も保証しないから。', 'なめらかさは知識と同じではない。'],
        ['正しく足し算する電卓は、数を「理解」しているか。自分の考えと理由を言う。', '多くは、していないと言う。意味をつかまず決まった規則に従うだけ。理解とは正しい種類の規則に従うことだと言う人もいる。', 'この問いは、理解ということばで何を意味するかをためす。'],
        ['AIが、型をくり返すだけでなく理解しているかためす問いを1つ書く。', 'たとえば常識の要るめずらしい場面「キリンを冷蔵庫に入れられるか」をきき、理由を説明させる。', '見なれない場面のほうが、なれた場面より理解をさぐれる。']],
      x: [['A company claims its new AI "truly understands customers" because it answers 95% of support questions correctly. What would Searle say is missing from this argument?', 'Correct answers show successful symbol handling, not that the system understands meaning; behaviour alone does not prove understanding.', ['Nothing; 95% proves understanding.', 'The AI needs to answer 100% to understand.', 'Understanding is only about speed.'], 'The Chinese room shows that a system can produce correct outputs by following rules without grasping meaning.'],
        ['Two students debate AI. One says, "If you can\'t tell it from a human in conversation, it thinks." The other says, "It only shuffles symbols." Which philosophers do they each follow?', 'The first follows Turing (the imitation game); the second follows Searle (the Chinese room).', ['Both follow Descartes.', 'The first follows Searle; the second follows Turing.', 'Both follow Confucius.'], 'Turing proposed a behavioural test for thinking; Searle argued that behaviour from rule-following is not understanding.']],
      xj: [['会社が、新しいAIは問い合わせの95%に正しく答えるので「本当にお客を理解している」と言う。サールなら、この議論に何が足りないと言うか。', '正しい答えは記号をうまくあつかえることを示すが、意味を理解していることは示さない。ふるまいだけでは理解の証明にならない。', ['何も足りない。95%は理解の証明。', '理解するには100%答える必要がある。', '理解は速さだけの問題。'], '中国語の部屋は、意味をつかまずに規則に従って正しい出力を出せることを示す。'],
        ['2人の生徒がAIについて議論する。1人は「会話で人と見分けられないなら、それは考えている」と言う。もう1人は「記号をならべかえているだけだ」と言う。それぞれどの哲学者に従っているか。', '1人目はチューリング（模倣ゲーム）、2人目はサール（中国語の部屋）。', ['2人ともデカルト。', '1人目はサール、2人目はチューリング。', '2人とも孔子。'], 'チューリングは考えることのふるまいのテストを出し、サールは規則に従うふるまいは理解ではないと論じた。']]
    }
  };
  // 覚えるだけの問い → 初めての場面で使う問い（番号は0から）
  const RE = {
    lph1: { 2: ['A friend says philosophy is just "having opinions". Using the meaning of the word "philosophy", what is the best reply?', 'Philosophy means love of wisdom: it tests opinions with reasons, not just states them.', ['Yes, any opinion is philosophy.', 'Philosophy means the study of stars.', 'Philosophy means obeying old books.'], 'Love of wisdom means searching for what is true, which requires examining opinions, not just holding them.'] },
    lph3: { 0: ['A person only ever reads one news app that shows the same kind of story every day. Which part of the cave story fits their situation best?', 'The prisoners who see only shadows on the wall', ['The person who has climbed into the sunlight', 'The fire behind the prisoners', 'The road outside the cave'], 'Like the prisoners, they see one narrow set of images and may take it for the whole of reality.'] },
    lph5: { 0: ['A museum replaces a famous old wooden bridge plank by plank over 50 years. Visitors ask whether it is still "the original bridge". Which story raises the same question?', 'The ship of Theseus, whose boards were replaced one by one', ['The ring of Gyges', 'The butterfly dream', 'The cave'], 'Both cases ask whether something stays the same when all its parts are gradually replaced.'] },
    lph6: { 1: ['A scientist has seen only white swans in 10,000 observations. Then one black swan is found in a new place. What does this one case do to the claim "All swans are white"?', 'It shows the claim is false, despite all the earlier observations.', ['Nothing; 10,000 cases outweigh one.', 'It proves that most swans are black.', 'It shows observation is useless.'], 'One true counterexample is enough to disprove a universal claim, however many cases agreed before.'] },
    lph11: { 0: ['Suppose an app let you post anything with no chance of being identified. Which story from this lecture asks what you would do?', 'The ring of Gyges, which made its wearer invisible', ['The ship of Theseus', 'The trolley problem', 'The experience machine'], 'Invisibility online, like the ring, tests whether people are good only because they can be seen.'] },
    lph12: { 0: ['A company offers headphones that make you feel, with complete realism, that you are climbing Everest, while you sit at home. Which thought experiment is this most like?', 'Nozick\'s experience machine', ['The Chinese room', 'The ship of Theseus', 'The ring of Gyges'], 'Both offer real-feeling experiences without the real activity, which tests whether experience is all we want.'] },
    lph14: { 0: ['A customer-service bot answers questions by matching keywords to stored replies, with no idea what the words mean. Which part of Searle\'s story is it most like?', 'The man in the room following the rule book to match symbols', ['A native Chinese speaker outside the room', 'The person who wrote the Chinese questions', 'The room\'s door'], 'Like the man, the bot produces fitting answers by rule, which Searle says is not understanding.'] }
  };
  const REJ = {
    lph1: { 2: ['友だちが、哲学はただ「意見を持つこと」だと言う。「哲学」ということばの意味を使って、いちばんよい返事は？', '哲学は知を愛すること。意見を言うだけでなく、理由でためす。', ['そう、どんな意見も哲学だ。', '哲学は星の研究という意味。', '哲学は古い本に従うという意味。'], '知を愛するとは、何が本当かをさがすこと。それには、意見を持つだけでなく調べることが要る。'] },
    lph3: { 0: ['ある人は、毎日同じ種類の記事を見せる1つのニュースアプリだけを読んでいる。洞窟の話のどの部分が、いちばん合うか。', '壁の影だけを見ている囚人', ['日の光の中に登った人', '囚人のうしろの火', '洞窟の外の道'], '囚人のように、せまい一組の像だけを見て、それを現実のすべてとまちがえるかもしれない。'] },
    lph5: { 0: ['博物館が、有名な古い木の橋を50年かけて板1枚ずつ取りかえる。来た人が「これはまだもとの橋か」とたずねる。同じ問いを出す話は？', '板を1枚ずつ取りかえたテセウスの船', ['ギュゲスの指輪', '胡蝶の夢', '洞窟'], 'どちらも、部分が少しずつ全部かわっても同じものか、と問う。'] },
    lph6: { 1: ['科学者は1万回の観察で白い白鳥しか見ていない。そこで新しい場所で黒い白鳥が1羽見つかった。この1例は「白鳥はすべて白い」という主張に何をするか。', 'それまでの観察があっても、主張がまちがいだと示す。', ['何もしない。1万例が1例にまさる。', '白鳥のほとんどが黒いと証明する。', '観察は役に立たないと示す。'], '本当の反例1つで、前にどれだけ合う例があっても、全体の主張はくつがえる。'] },
    lph11: { 0: ['だれだかわからずに何でも投稿できるアプリがあるとする。あなたが何をするかを問う、この講の話は？', '持ち主の姿を消すギュゲスの指輪', ['テセウスの船', '路面電車のジレンマ', '経験機械'], 'ネットで姿が見えないことは、指輪のように、人は見られているからよいだけなのかをためす。'] },
    lph12: { 0: ['会社が、家にすわったまま、本当にエベレストに登っているとしか思えない感覚をくれるヘッドホンを売る。どの思考実験にいちばん近いか。', 'ノージックの経験機械', ['中国語の部屋', 'テセウスの船', 'ギュゲスの指輪'], 'どちらも本当の活動なしに本物のような体験をあたえ、体験だけを望むのかをためす。'] },
    lph14: { 0: ['問い合わせのボットが、ことばの意味をまったく知らずに、キーワードを保存した返事に合わせて答える。サールの話のどこにいちばん近いか。', '規則の本に従って記号を合わせる、部屋の中の男', ['部屋の外の中国語を話す人', '中国語の問いを書いた人', '部屋の戸'], '男のように、ボットは規則で合う答えを出す。サールはそれを理解ではないと言う。'] }
  };
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }; });
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, map);
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDR(ID, ED, RE, REJ);
  TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Analyze puzzles of identity and test reasoning from experience', null, null],
    [null, '同一性のなぞを分析し、経験から考えることを確かめられる', null, null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('phi101', '2027-02', {
  "lph1": { q: {
    2: "Yes: philosophy means love of opinions, so any strong personal view counts as philosophy, whether or not reasons are given."
  }, x: {
    1: "She will be too humble and ask the workers so many questions that the team never gets any real work done at all.",
    2: "Philosophy is only useful when it finds a final answer, so the student is right that questions without answers waste everyone's time and effort."
  } },
  "lph2": { q: {
    0: "Stealing money from the city and refusing to fight in its wars",
    3: "Do whatever the friend thinks is best, since nobody will ever find out anyway",
    4: "He wanted to become famous, and a dramatic trial was the best way to be remembered"
  }, x: {
    1: "As foolish, because a wise person keeps quiet, protects her job, and lets the leaders decide what is true."
  } },
  "lph3": { q: {
    3: "The fire going out, so that the cave becomes completely dark",
    4: "Happy memories from the time before people went into the cave"
  }, x: {
    1: "More summaries and even shorter answers, so that students can memorize the material faster and remember all of it for the exam."
  } },
  "lph4": { q: {
    0: "Why butterflies fly only in the daytime and sleep at night",
    4: "Trust only what you see in dreams, since dreams cannot be doubted"
  }, x: {
    0: "The senses never make mistakes, so the outside world is completely certain",
    1: "He would agree that all opinions are equally true, since doubt shows that nothing can ever be known, and he would stop searching for certainty."
  } },
  "lph5": { q: {
    0: "Plato's cave, where chained prisoners watch moving shadows on a wall",
    1: "We all own ships or houses that get repaired.",
    2: "Your clothes, home address and job",
    4: "Identity never changes, so the law does not need to think about it at all"
  }, x: {
    0: "No, simply because he is twenty years older and his body looks different",
    1: "How much the service costs, whether it comes with a money-back guarantee, and how long the company has been in business before you sign the contract."
  } },
  "lph6": { q: {
    1: "It shows observation is useless, so we should stop counting swans altogether.",
    2: "Ignore new evidence that does not fit what you already believe.",
    3: "Sales never change, so the manager is right and nothing needs to be checked",
    4: "Copying what other people believe because many of them happen to agree"
  }, x: {
    0: "The tests tell us nothing at all, because one thousand people is far too few to know",
    1: "Only very old data matters, so the bank should have used one hundred years of prices instead of thirty to be completely sure."
  } },
  "lph7": { q: {
    0: "By winning wars and making strong laws that everyone fears",
    1: "Living alone, far away from other people",
    2: "Never speak to strangers unless they have first spoken to you."
  }, x: {
    0: "Remove all rules and let people decide for themselves what to do with their trash",
    1: "Double the punishments for anyone caught bullying, and put cameras in every hallway and classroom so that no one can hide what they do from the teachers."
  } },
  "lph8": { q: {
    0: "Nothing at all, unless the child was their own",
    2: "People are born perfect and need no teaching at all.",
    4: "Rules are useless, and people become good by themselves"
  }, x: {
    1: "Xunzi: it proves human nature is bad, because the children only helped since adults had already trained them to obey their elders."
  } },
  "lph9": { q: {
    0: "The right act is whatever the person in power decides is best for everyone.",
    2: "Numbers never matter in ethics, so we should not count lives at all."
  }, x: {
    0: "Habits versus laws, and also memory versus the body",
    1: "Both equally, because they cost the same amount of money, so the advisor would simply flip a coin to choose between the two."
  } },
  "lph10": { q: {
    1: "Making money and good results for oneself",
    3: "The ads are ugly and the company is not earning enough",
    4: "Does it make you rich and happy quickly?"
  }, x: {
    0: "Because borrowing money is always wrong in itself, whether the promise made is true or false",
    1: "It is fine if no one finds out, because Kant only cares about the results that people can actually see."
  } },
  "lph11": { q: {
    0: "The ship of Theseus, whose old boards were replaced",
    1: "How do magic rings work, and who made this ring long ago?",
    2: "By being born rich and having good luck in your life",
    3: "Is gold worth more than silver, and who really owns it?",
    4: "Both are useless in daily life, so only experts need them"
  }, x: {
    0: "Wait until a big moral test arrives, and then decide to be honest at that moment",
    1: "Rules do not matter at all, so the employee is right to relax when the boss is away; Aristotle also said that virtue only counts when other people can see it and reward it, so acting well alone is pointless."
  } },
  "lph12": { q: {
    0: "Searle's Chinese room argument",
    2: "Machines are always bad and should be avoided by everyone.",
    3: "Games are always harmful, so the person should stop playing at once and never touch a game again",
    4: "Duty ethics: following rules is all that matters"
  }, x: {
    1: "Kant would require more advertisements in the app, since duty means showing users as many useful products as possible every single hour of the day."
  } },
  "lph13": { q: {
    0: "The brain was completely silent until people actually moved their finger.",
    1: "The study never actually happened, so its results cannot be trusted.",
    2: "Is the brain heavy, and how much does it weigh in grams?",
    3: "Is a ship still the same ship after all of its boards have been replaced?"
  }, x: {
    0: "Free will was proven real in 1983 by Libet, so every choice we make is completely free of any causes at all",
    1: "Brain scans prove he is lying, because a scan can read the thoughts in a person's mind and show exactly what he secretly wanted to do; the judge only needs to look at the images to decide the whole case."
  } },
  "lph14": { q: {
    0: "The door of the room, which lets notes pass in and out from people outside",
    1: "Rule books are always wrong, so computers make mistakes.",
    3: "Did the brain decide first, before the person was even aware of it?",
    4: "Rules and laws, which are made by different groups of people in society"
  }, x: {
    0: "The ship of Theseus: its parts were replaced one by one",
    1: "Nothing is missing; 95% correct answers prove that the system understands customers, since understanding simply means giving the right output.",
    2: "Both follow Descartes: the first says the machine thinks, and the second doubts whether it does."
  } }
}, {
  "lph1": { q: {
    2: "そうだ。哲学は意見を愛することなので、理由がなくても、強い考えを持てばそれだけで哲学になる。",
    3: "「知っているなら、それでいい」と言って、それ以上は何も聞かずに次の話題にうつる",
    4: "「もう分かっているので、これ以上問うのは時間のむだだ。人の考えは聞かなくていい」"
  }, x: {
    1: "けんきょになりすぎて、働く人に質問ばかりし、チームの仕事がまったく進まなくなる。",
    2: "生徒は正しい。哲学は最後の答えが出るときだけ役に立つので、答えの出ない問いを考えるのは、時間とお金のむだになる。"
  } },
  "lph2": { q: {
    0: "町のお金をぬすみ、戦争に行くのをこばんだ",
    2: "夜のうちに友人と船に乗り、別の町へ逃げた。",
    3: "どうせだれにも分からないので、なるべく考えないようにして写す",
    4: "有名になりたくて、目立つ裁判で人々に名前を覚えてもらいたかったから"
  } },
  "lph3": { q: {
    4: "洞窟に入る前の、楽しい思い出"
  }, x: {
    0: "洞窟を出て、外の光をはじめて見た人の目のいたみ",
    1: "まちがえた生徒へのもっときびしい罰。そうすれば生徒はこわがって、答えをもっと早く、正しく覚えるようになる。"
  } },
  "lph4": { q: {
    0: "蝶はなぜ昼だけ飛び、夜はどこでねむるのか",
    4: "夢で見たものだけを信じる。夢はだれにも疑えないから"
  }, x: {
    0: "感覚は決してまちがえないので、外の世界があることは完全に確かだ",
    1: "VRはだれもだませないと言う。本物と作りものはいつもかんたんに見分けられるので、疑う理由はまったくないと、はっきり答える。"
  } },
  "lph5": { q: {
    0: "影を本物だと思って見つづけるプラトンの洞窟",
    2: "着ている服と住所と仕事",
    4: "同一性は決して変わらないので、法はそれを考えなくてよいから"
  }, x: {
    0: "言える。名前と住所が同じで、体もずっとつながっているからだ",
    1: "サービスがいくらかかるか。保証はついているか。会社は何年つづいているか。契約にサインする前に、まずそのお金のことを聞いておくこと。"
  } },
  "lph6": { q: {
    1: "観察はまったく役に立たないので、もう数えるのはやめるべきだと示す。",
    2: "何も信じず、どんな考えも持たないように気をつける。",
    3: "売上は決して変わらないので、部長が正しく、何も確かめなくてよい",
    4: "多くの人が同じだと言うので、人の考えをそのまままねること"
  }, x: {
    0: "1000人ではまったく足りないので、試験からは何も分からない",
    1: "30年あれば確実と言える。それだけ長く下落がなかったのは、これからも決して起こらないという、はっきりした証拠になる。"
  } },
  "lph7": { q: {
    0: "戦争に勝ち、だれもがこわがるきびしい法を作ることで"
  }, x: {
    0: "罰金を2倍にするだけでよく、ほかには何もしなくてよい",
    1: "いじめを見つけたらすぐに罰を2倍にし、すべてのろうかと教室にカメラをつけて、だれも先生からかくれられないようにする。"
  } },
  "lph8": { q: {
    0: "子どもをちゃんと見ていなかった親への怒り",
    2: "学ぶことは大切ではなく、人は生まれつき善い。",
    4: "人は生まれつき完全で、何も学ばなくてよい"
  }, x: {
    1: "荀子。人の本性が悪だと証明する。子どもは大人にきびしくしつけられたから助けただけだと言うだろう。"
  } },
  "lph9": { x: {
    0: "習慣と法のちがい、そして記憶と体のどちらが人を作るかということ",
    1: "費用が同じなので、どちらも同じ。助言者はコインを投げて、どちらにするかを決める。"
  } },
  "lph10": { q: {
    1: "自分にとってのよい結果とお金だけ",
    2: "強い者がいつも正しく、弱い者はだまってしたがうべきだという考え",
    3: "まだ十分にもうかっておらず、広告も見にくいから"
  }, x: {
    0: "借金はいつもまちがいだから。約束が本当でもうそでも、お金を借りること自体がわるい",
    1: "広告会社も人なのでよい。利用者が気づかなければ、だれもきずつかないので問題はない。"
  } },
  "lph11": { q: {
    0: "心地よい夢を見せつづける経験機械",
    1: "指輪はどう動くのか。だれがその金の指輪を作ったのか。",
    2: "よい本を1冊だけ読んで、それを覚える",
    3: "船は板をすべて新しくかえても、同じ船のままと言えるか"
  }, x: {
    0: "上の人に見られている時だけ正直にし、だれもいない時は気にしなくてよい",
    1: "きまりはまったく大事でない。アリストテレスも、徳は人に見られてほめられる時だけ意味があると言ったので、同僚が正しい。一人のときには手をぬいてもかまわない。"
  } },
  "lph12": { q: {
    0: "サールの中国語の部屋",
    2: "快楽だけが大切だということを、はっきり示す。",
    3: "快楽だけが大切なので、気分がよいなら、ゲームの中にずっといるのがいちばんよい",
    4: "儒家の倫理：礼と孝だけが本当に大切なもの"
  }, x: {
    1: "ミルは快は大事でないと言う。だから快を測ること自体がまちがいで、アプリは使われたお金と時間だけを数えるべきだ。"
  } },
  "lph13": { q: {
    1: "研究が本当は行われなかったので、結果を信じられないから。",
    2: "脳は重いか。それはどれくらいの重さで、どこで量るか。",
    3: "板をすべてかえても、テセウスの船は同じ船のままと言えるか",
    4: "何かの病気があるというしるしと危険"
  }, x: {
    0: "科学は人の脳を一度も調べたことがないので、友人の話はすべてまちがいで、何も心配はいらない",
    1: "脳の画像は彼のうそを証明する。画像は心の中の考えをそのまま読めるので、裁判官は画像を見るだけで、何がほしかったかが分かり、決められる。"
  } },
  "lph14": { q: {
    0: "外の人が書いたメモを出し入れするための、部屋の小さな戸",
    3: "脳が、本人が気づくより前に、先に決めてしまっていたか",
    4: "速さと記憶。機械と人間のどちらが速く、たくさん覚えられるか"
  }, x: {
    0: "経験機械：本物でなく気持ちよさだけがある",
    1: "理解は速さだけの問題。答えるのが人より速ければ、本当にお客を理解していると言ってよい。95%も正しければそれで十分で、足りないものはない。",
    2: "2人とも孔子。どちらも、人と機械のあいだの関係や礼を大切にしているから。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('phi101', '2027-02', {
  "lph1": {"now":["An expert online sounds sure about everything, while a careful one says what they don't know.","Socrates was called wise because he knew the limits of his knowledge. Admitting what you don't know is still the start of real learning."],"nowj":["ネットの専門家がすべてに自信満々で、慎重な人は知らないことを言う。","ソクラテスは、自分の知識の限界を知っていたから賢いとされた。知らないと認めることは今も、本当の学びの始まりだ。"]},
  "lph2": {"now":["Someone is attacked online for asking hard questions that make people uncomfortable.","Socrates chose death over giving up questioning. Free questioning can still be unpopular, but societies need it."],"nowj":["人を不快にするむずかしい問いを出した人が、ネットで攻撃される。","ソクラテスは問うことをやめるより死を選んだ。自由に問うことは今も嫌われることがあるが、社会には必要だ。"]},
  "lph3": {"now":["A social media feed shows only posts that match what you already believe.","Plato's prisoners took shadows for reality. People can still mistake a narrow view for the whole world."],"nowj":["SNSのフィードが、すでに信じていることに合う投稿だけを見せる。","プラトンの囚人たちは影を現実と思った。人は今も、せまい見方を世界全体と取りちがえうる。"]},
  "lph4": {"now":["After a vivid dream or a VR game, you feel unsure for a moment what is real.","Zhuangzi asked whether he was a man dreaming of a butterfly or the reverse. Questions about what is real still arise with new technology."],"nowj":["はっきりした夢やVRゲームのあと、一瞬なにが現実かわからなくなる。","荘子は、自分が蝶の夢を見た人か、その逆かを問うた。何が現実かという問いは今も、新しい技術とともに生まれる。"]},
  "lph5": {"now":["A band replaces all its original members but keeps the same name.","The ship of Theseus asks whether something stays the same after all its parts change. Questions of identity still apply to teams, companies and our own bodies."],"nowj":["バンドが最初のメンバーを全員入れかえても、同じ名前を使い続ける。","テセウスの船は、部品がすべて変わっても同じものかを問う。同一性の問いは今も、チーム、会社、自分の体にあてはまる。"]},
  "lph6": {"now":["A bank believes housing prices always rise, until they suddenly fall.","Seeing only white swans never proves all swans are white. One counterexample can still break a general rule."],"nowj":["銀行が住宅価格はいつも上がると信じていたが、急に下がる。","白い白鳥しか見ていなくても、すべての白鳥が白いとは証明できない。1つの反例は今も、一般の決まりをこわせる。"]},
  "lph7": {"now":["Before posting a harsh comment, you ask yourself how you'd feel if it were about you.","Confucius summed up ethics as \"do not do to others what you would not want.\" The golden rule still guides everyday choices."],"nowj":["きつい書きこみをする前に、自分のことだったらどう感じるかを考える。","孔子は倫理を「自分がされたくないことを人にしない」とまとめた。この黄金律は今も、毎日の選択の指針になる。"]},
  "lph8": {"now":["People rush to help a stranger who falls on the subway platform.","Mencius argued that everyone feels sudden alarm at a child in danger. Spontaneous compassion still shows a moral sense we share."],"nowj":["地下鉄のホームで倒れた見知らぬ人に、人々がかけよる。","孟子は、危ない子を見ればだれでもとっさに心配すると論じた。とっさの思いやりは今も、共通の道徳の感覚を示す。"]},
  "lph9": {"now":["Engineers decide how a self-driving car should act when a crash cannot be avoided.","The trolley problem asks whether to cause one harm to prevent a greater one. Such trade-offs are still real in medicine, policy and technology."],"nowj":["技術者が、事故がさけられないとき自動運転車がどう動くべきかを決める。","トロッコ問題は、より大きな害を防ぐために1つの害を起こしてよいかを問う。こうした天びんは今も、医療、政策、技術で現実の問題だ。"]},
  "lph10": {"now":["A friend asks if you like a gift you dislike, and you wonder whether to lie.","Kant held that lying is always wrong, even to a murderer. People still debate when honesty should give way to kindness or safety."],"nowj":["好きでないプレゼントを気に入ったか友だちに聞かれ、うそをつくか迷う。","カントは、殺人者に対してもうそは常に悪いとした。正直さがいつ優しさや安全にゆずるべきかは、今も議論される。"]},
  "lph11": {"now":["Someone writes cruel comments online because no one knows who they are.","The ring of Gyges asks whether people would act justly if no one could see them. Anonymity still tests whether our good behavior is real."],"nowj":["だれにも正体が知られないので、ネットにひどい書きこみをする人がいる。","ギュゲスの指輪は、だれにも見られなくても人は正しくふるまうかを問う。匿名性は今も、よいふるまいが本物かを試す。"]},
  "lph12": {"now":["People spend hours in games or feeds that give pleasure but leave them unsatisfied.","Nozick's machine suggests we want real lives, not only pleasant feelings. Debates about screens and VR still echo this question."],"nowj":["人が、楽しいのに満たされないゲームやフィードに何時間も使う。","ノージックの機械は、人は心地よい感じだけでなく本当の人生を望むと示す。画面やVRについての議論は今も、この問いを響かせる。"]},
  "lph13": {"now":["A court debates how much a person's brain condition reduces their responsibility.","Libet found brain activity before people felt they chose to move. Questions about free will still matter for law and blame."],"nowj":["裁判で、脳の状態が人の責任をどれだけ軽くするかが議論される。","リベットは、人が動くと決めたと感じる前に脳が動くと見つけた。自由意志の問いは今も、法と責任にとって大事だ。"]},
  "lph14": {"now":["A chatbot gives fluent answers, and people ask whether it really understands.","Searle's room follows rules for symbols without understanding them. The question of machine understanding is still open with AI."],"nowj":["チャットボットがすらすら答え、人は本当にわかっているのかと問う。","サールの部屋は、意味をわからずに記号の決まりに従う。機械の理解の問いは今も、AIとともに開かれている。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('phi101', '2027-02', {"lph13":{"4":["Brain activity starts a fraction of a second before people feel they decide to move a finger. Which other explanation would most weaken the claim that \"the brain decides before we do\"?","The signal may be a general build-up of readiness, not a specific decision.",["The signal proves that people never decide anything at all, in any part of life.","The signal is a sign of illness.","The clock in the room was slow."],"Schurger and colleagues (2012) argued that the signal may reflect a natural build-up of activity, not a hidden choice."]}}, {"lph13":{"4":["指を動かそうと決めたと感じる少し前に、脳の活動が始まる。「脳は私たちより先に決めている」という主張を、いちばん弱めるほかの説明は？","その信号は、決定そのものではなく、全体的な準備の高まりかもしれない。",["その信号は、人が人生のどんな場面でも何ひとつ決めていないことの証拠だ。","信号は病気のしるしだ。","部屋の時計がおくれていた。"],"シュルガーら（2012）は、信号はかくれた決定ではなく、活動の自然な高まりかもしれないと論じた。"]}});
