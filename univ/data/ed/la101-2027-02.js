/* LA 101 批判的思考 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は sta110-2027-02.js と同じ）。
   1月版（la101-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Clifford 1877・Pfungst 1911・Schopenhauer・Bacon 1620・Mill 1843/1859・Wald 1943・Laplace 1814・Galton 1886/1907・
     Snow 1855・Lind 1753・Kaptchuk 2010・Wineburg & McGrew 2017・Hume 1748・Harding Center の事実ボックス）と
     📘 教科書（OpenStax Introduction to Philosophy・Psychology 2e・Introductory Statistics 2e・Contemporary Mathematics・Writing Guide、CC BY）。
     書いてから答えを見る練習問題6問（考えて書くので1問10分）。URL は 2026-12-12 に開いて題を確かめた。
     分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分。問題の多い節は多め）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lct1・lct14 は2つ）＝ 1月版とあわせて30。期末は30問。 */
(() => {
  const ID = 'la101', ED = '2027-02', PM = 10;
  const OB = 'https://openstax.org/books/';
  const BK = {
    phil: ['Introduction to Philosophy', 'introduction-philosophy'],
    psy: ['Psychology 2e', 'psychology-2e'],
    sta: ['Introductory Statistics 2e', 'introductory-statistics-2e'],
    cm: ['Contemporary Mathematics', 'contemporary-mathematics'],
    wg: ['Writing Guide with Handbook', 'writing-guide']
  };
  // 教科書の節：[英, 日] の組
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OB + BK[b][1] + '/pages/' + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OB + BK[b][1] + '/pages/' + slug, m, qj, 'tb']];
  // 原典：[英, 日] の組
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  // 章末の練習・復習の問い：[英, 日] の組
  const ex = (b, ch, kind, slug, secs, m, q, qj) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${kind} (${secs})`, OB + BK[b][1] + '/pages/' + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${kind}（${secs}・英語）`, OB + BK[b][1] + '/pages/' + slug, m, qj, 'tb']];
  const EQ = ['Do the odd-numbered exercises first; their answers are at the end of the book. Mark any you got wrong and redo them tomorrow.', '奇数番から解く（答えは本の最後）。まちがえた問いに印をつけ、次の日にもう一度解く。'];
  const WQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const CLIF = 'https://en.wikisource.org/wiki/The_Ethics_of_Belief';
  const D = {
    lct1: {
      ...RD(src('W. K. Clifford, "The Ethics of Belief" (1877), Part I "The Duty of Inquiry"', 'W・K・クリフォード「信じることの倫理」（1877）第1部「調べる義務」（英語）', CLIF, 28,
        'The shipowner sincerely believed his ship was safe. Why does Clifford still say he was guilty? Do you agree?', '船主は船が安全だと本気で信じていた。それでもクリフォードが「罪がある」と言うのはなぜか。あなたは賛成か。'),
        tb('phil', '5.1', 'Philosophical Methods for Discovering Truth', '5-1-philosophical-methods-for-discovering-truth', 28, 'What is the difference between a premise and a conclusion? Find one of each in a news article you read this week.', '前提と結論はどうちがうか。今週読んだニュースから1つずつ見つける。'),
        tb('phil', '5.2', 'Logical Statements', '5-2-logical-statements', 13, 'Why can a question or a command not be a premise?', '問いや命令が前提になれないのはなぜか。'),
        tb('phil', '5.3', 'Arguments', '5-3-arguments', 12, 'What is the difference between a valid argument and a sound one?', '妥当な議論と健全な議論はどうちがうか。'),
        tb('phil', '2.5', 'Reading Philosophy', '2-5-reading-philosophy', 20, 'Which reading strategy from this section will you use for Clifford\'s essay?', 'この節の読み方のうち、クリフォードの文を読むのにどれを使うか。'),
        ex('phil', 5, 'Review Questions', '5-review-questions', 'sections 5.1–5.3', 20, ...WQ)),
      px: [['Mark the claim and the reason: "You should get more sleep, because tired people make more mistakes."', 'Claim: you should get more sleep. Reason: tired people make more mistakes.', 'Words like "because" and "so" often show which part is the reason and which is the claim.'],
        ['Rank from weakest to strongest evidence that a drug works: (a) a famous doctor says so, (b) a friend got better after taking it, (c) a randomised trial with 3,000 patients.', 'b (one story), a (authority without data shown), c (careful study of many people).', 'Evidence is stronger when chance and other explanations are controlled.'],
        ['A skin-cream ad cites a study "funded by our company". Is the study worthless? What should you do?', 'Not automatically worthless, but the conflict of interest means you should look for independent studies before trusting it.', 'Who gains from a claim is a reason to check more carefully, not a proof that it is false.'],
        ['Turn this vague claim into one that could be checked: "This diet is good for you."', 'For example: "People who follow this diet for 6 months lose more weight than similar people who do not."', 'A checkable claim says what, for whom, how much and compared with what.'],
        ['Clifford says it is wrong to believe "on insufficient evidence". Give one everyday example where acting on a weak belief could harm others.', 'For example, sharing an unchecked rumour that a shop sells poisoned food, which can ruin the owner.', 'Beliefs lead to actions, and actions affect other people.'],
        ['Your friend says, "My grandfather smoked and lived to 95, so smoking is not dangerous." Write a polite reply.', 'For example: "I am glad he lived long. But one person can be lucky; studies of millions of people show smokers die earlier on average."', 'One case cannot outweigh a pattern seen in large studies.']],
      pxj: [['主張と理由に分ける：「もっと寝たほうがいい。疲れた人はまちがいが多いから」。', '主張：もっと寝たほうがいい。理由：疲れた人はまちがいが多い。', '「から」「だから」などのことばが、理由と主張を見分ける手がかりになる。'],
        ['薬が効くという根拠を、弱い順にならべる：(a) 有名な医者がそう言う、(b) 友だちが飲んだら治った、(c) 患者3,000人のくじびきの試験。', 'b（1つの話）、a（データを見せない権威）、c（多くの人のていねいな研究）。', '偶然やほかの説明を取りのぞくほど、根拠は強くなる。'],
        ['肌のクリームの広告が「当社が費用を出した研究」を引いている。その研究は価値がないか。どうすべきか。', 'すぐに価値がないとは言えない。でも利害があるので、信じる前に独立した研究をさがす。', 'だれが得をするかは、よく調べる理由であって、まちがいの証明ではない。'],
        ['このあいまいな主張を、確かめられる形にする：「このダイエットは体にいい」。', 'たとえば「このダイエットを6か月続けた人は、続けなかった似た人より体重が多く減る」。', '確かめられる主張は、何が・だれに・どれだけ・何とくらべて、を言う。'],
        ['クリフォードは「足りない根拠で信じる」のはまちがいだと言う。弱い思いこみで動くと他人を傷つける、身近な例を1つあげる。', 'たとえば、ある店が毒入りの食べ物を売っているという確かめていないうわさを広め、店主の生活をこわす。', '信じることは行動になり、行動は他人に届く。'],
        ['友だちが「祖父はたばこを吸って95歳まで生きた。だからたばこは危なくない」と言う。ていねいな返事を書く。', 'たとえば「長生きされてよかったね。でも1人は運がよかったのかもしれない。何百万人もの研究では、吸う人のほうが平均して早く亡くなっているよ」。', '1つの例は、大きな研究で見える傾向をくつがえせない。']],
      x: [['A website says a supplement "boosts memory" and quotes three happy customers. The page links to no study. Using the rule "believe only as strongly as the evidence allows", what is the best attitude?', 'Treat the claim as unsupported for now and look for a controlled study before believing it.', ['Believe it, since three people agree.', 'Call it a lie and tell others it is dangerous.', 'Believe it if the price is low.'], 'Three testimonials are weak evidence; the right response is to hold the belief weakly and look for better evidence, not to swing to the opposite certainty.'],
        ['Clifford\'s shipowner sincerely believed his old ship was safe, did not inspect it, and the ship sank. Which statement fits Clifford\'s argument best?', 'He is responsible, because he had no right to a belief he had not earned by honest inquiry.', ['He is innocent, because he was sincere.', 'He would be innocent if the ship had not sunk.', 'Only the builders are responsible.'], 'Clifford says the wrongness lies in how the belief was formed, not in whether things happened to turn out badly.']],
      xj: [['あるサイトが、サプリが「記憶力を高める」と言い、満足した客3人のことばをのせている。研究へのリンクはない。「根拠が許す強さでだけ信じる」というきまりで、いちばんよい態度は？', 'いまは根拠のない主張としてあつかい、信じる前に対照のある研究をさがす。', ['3人が言うので信じる。', 'うそだと決め、危ないとまわりに言う。', '値段が安ければ信じる。'], '3人の体験談は弱い根拠。弱く持って、よい根拠をさがす。反対の確信にとびうつるのでもない。'],
        ['クリフォードの船主は、古い船が安全だと本気で信じ、点検せず、船は沈んだ。クリフォードの議論にいちばん合うのは？', '責任がある。正直に調べて手に入れていない思いこみを持つ権利はなかったから。', ['本気だったので罪はない。', '船が沈まなければ罪はなかった。', '責任があるのは船を作った人だけ。'], 'クリフォードは、まちがいは思いこみの作り方にあり、結果がたまたま悪かったかどうかではないと言う。']]
    },
    lct4: {
      ...RD(src('Oskar Pfungst, Clever Hans (The Horse of Mr. von Osten) (1911, English translation), Chapter I and the Conclusion', 'オスカー・プフングスト『賢いハンス（フォン・オステン氏の馬）』（1911・英訳）第1章と結び（英語）', 'https://www.gutenberg.org/ebooks/33936', 45,
        'List the experiments Pfungst ran. Which single change in the set-up told him the most, and why?', 'プフングストがした実験を書き出す。どの1つの条件の変化がいちばん多くを教えたか。なぜか。'),
        tb('psy', '2.2', 'Approaches to Research', '2-2-approaches-to-research', 28, 'Why is an observer who knows the hypothesis a problem? How does a "blind" design help?', '仮説を知っている観察者はなぜ問題か。「ブラインド」にするとどう助かるか。'),
        tb('phil', '2.1', 'The Brain Is an Inference Machine', '2-1-the-brain-is-an-inference-machine', 28, 'Give one example from this section of the brain "filling in" what it expects to see.', 'この節から、脳が見たいものを「うめる」例を1つあげる。')),
      px: [['Hans answered correctly when the questioner knew the answer, and failed when the questioner did not. What does this pattern suggest?', 'The information came from the questioner, not from Hans\'s own arithmetic.', 'Comparing conditions where only one thing changes points to the real cause.'],
        ['Design a test to check whether a dog can really "read" numbers on cards.', 'Have someone who does not know the card show it, out of the dog\'s sight of any person, and record many trials.', 'Removing hidden cues is the core of the Clever Hans lesson.'],
        ['Pfungst found that even he gave cues without meaning to. Why does this matter for scientists?', 'Researchers can influence results without knowing it, so designs must be blind, not just honest.', 'Good intentions do not prevent unconscious bias.'],
        ['A teacher expects some students to do well and, at the end of the year, they do. Name two explanations besides "they were more talented".', 'The teacher may have given them more attention or harder questions (expectation effect), or graded them more kindly.', 'Expectations can shape both behaviour and measurement.'],
        ['What is a "double-blind" study, and which two people does it protect against bias?', 'Neither the participants nor the researchers who deal with them know who gets the real treatment; it protects against bias from both.', 'Clever Hans shows bias can flow from the observer; placebo shows it can flow from the participant.'],
        ['Write one question you could ask about any amazing ability shown on video.', 'For example: "Was it tested when nobody nearby knew the answer?"', 'A single good question can open the hidden explanation.']],
      pxj: [['ハンスは、出題者が答えを知っていると正しく答え、知らないとまちがえた。この形は何を示すか。', '答えの情報は出題者から来ていて、ハンス自身の計算からではない。', '1つだけがちがう条件をくらべると、本当の原因がわかる。'],
        ['犬がカードの数字を本当に「読める」か確かめる実験を考える。', 'カードの中身を知らない人が見せ、犬からだれの顔も見えないようにして、何回もためして記録する。', 'かくれた合図を取りのぞくのが、賢いハンスの教えの中心。'],
        ['プフングストは、自分でも知らないうちに合図を出していた。科学者にとってなぜ大事か。', '研究者は気づかずに結果を動かしうる。だから正直なだけでなく、ブラインドの設計が要る。', 'よい意図では、無意識のかたよりは防げない。'],
        ['先生が「この生徒たちはできる」と期待し、年の終わりに本当にできた。「才能があった」以外の説明を2つあげる。', '先生がその生徒に多く気をかけたり、むずかしい問いを出したりした（期待の効果）。または採点が甘かった。', '期待は、ふるまいと測り方の両方を変えうる。'],
        ['「二重盲検」とは何か。だれとだれのかたよりを防ぐか。', '参加者も、参加者と接する研究者も、だれが本物の治療を受けるか知らない。両方からのかたよりを防ぐ。', 'ハンスは観察者から、プラセボは参加者からかたよりが来ることを示す。'],
        ['動画で見るおどろきの能力について、いつでも聞ける問いを1つ書く。', 'たとえば「近くのだれも答えを知らないときにもためしたか」。', 'よい問い1つで、かくれた説明が見えることがある。']],
      x: [['A company says its parrot predicts football results. Its owner shows the parrot two flags and the parrot picks the winner 8 times out of 10. What is the most important thing to check first?', 'Whether the owner (or anyone the parrot could see) knew or guessed the likely winner when the parrot chose.', ['Whether the parrot is a rare breed.', 'Whether the flags were bright.', 'Whether the parrot was hungry.'], 'Like Hans, the animal may be reading the human; the test must remove all knowing people from the parrot\'s view.']],
      xj: [['ある会社が、オウムがサッカーの結果を当てると言う。飼い主が旗を2つ見せると、オウムは10回中8回勝つほうを選んだ。最初に確かめるべきことは？', 'オウムが選ぶとき、飼い主（またはオウムに見える人）が勝ちそうなほうを知っていたり予想していたりしなかったか。', ['めずらしい種類のオウムか。', '旗があざやかだったか。', 'オウムがおなかをすかせていたか。'], 'ハンスと同じく、動物は人を読んでいるかもしれない。答えを知る人をオウムの目から外してためす。']]
    },
    lct2: {
      ...RD(src('Arthur Schopenhauer, The Art of Controversy (translated by T. Bailey Saunders, 1896), all thirty-eight Stratagems', 'アルトゥル・ショーペンハウアー『論争の技術』（T・ベイリー・ソーンダーズ英訳、1896）38の策略すべて（英語）', 'https://www.gutenberg.org/ebooks/10731', 70,
        'Pick three stratagems and give a modern example of each from social media or TV. How would you answer each one?', '策略を3つ選び、SNSやテレビから今の例を1つずつあげる。それぞれにどう答えるか。'),
        tb('phil', '5.5', 'Informal Fallacies', '5-5-informal-fallacies', 31, 'Which fallacy in this section do you think you commit most often? Write one example.', 'この節の誤謬のうち、自分がいちばんやりがちなのはどれか。例を1つ書く。'),
        tb('wg', '1.3', 'Glance at Critical Response: Rhetoric and Critical Thinking', '1-3-glance-at-critical-response-rhetoric-and-critical-thinking', 17, 'What are ethos, pathos and logos? Which one does a fallacy usually misuse?', 'エトス・パトス・ロゴスとは何か。誤謬はふつうどれを悪用するか。')),
      px: [['Name the trap: "You can\'t trust her climate research; she drives a car."', 'Attacking the person (ad hominem) instead of the research.', 'A person\'s behaviour does not decide whether their evidence is right.'],
        ['Name the trap: "If we let students retake one test, soon nobody will study at all."', 'Slippery slope: it assumes a chain of bad results without evidence.', 'Each step in the chain needs its own evidence.'],
        ['Name the trap: "So you think we should never punish anyone?" in reply to "Prison should focus more on education."', 'Straw man: it replaces the real claim with an extreme one that is easier to attack.', 'Restate the other view fairly before answering it.'],
        ['Schopenhauer\'s first stratagem is to stretch the opponent\'s claim beyond its limits. How can you defend against it?', 'Restate your claim precisely, with its limits ("I said most, not all").', 'Narrow, clear claims are harder to stretch.'],
        ['Why is "Thousands of people already use this app" weak evidence that it is good for you?', 'Popularity shows that many people chose it, not that it helps them; many popular things are harmful.', 'The number of believers is not evidence about the facts.'],
        ['Rewrite this fallacy as a fair argument: "Either you buy the premium plan or you don\'t care about your data."', 'For example: "The premium plan protects data in these two ways; if those matter to you, it may be worth the cost."', 'A fair argument gives reasons and leaves room for other options.']],
      pxj: [['わなの名前：「彼女の気候の研究は信用できない。車に乗っているから」。', '人への攻撃（人身攻撃）。研究ではなく人を責めている。', 'その人のふるまいで、根拠が正しいかは決まらない。'],
        ['わなの名前：「テストの再受験を1回でも許したら、そのうちだれも勉強しなくなる」。', 'すべりやすい坂。根拠なく悪いことの連鎖を決めつけている。', '連鎖の一歩ずつに根拠が要る。'],
        ['わなの名前：「刑務所はもっと教育に力を入れるべきだ」への「じゃあ、だれも罰するなと言うのか」。', 'わら人形。本当の主張を、攻撃しやすい極端な主張にすりかえている。', '答える前に、相手の考えを公平に言い直す。'],
        ['ショーペンハウアーの1つめの策略は、相手の主張を限度をこえて広げること。どう防ぐか。', '自分の主張を限度つきで正確に言い直す（「全部ではなく、ほとんどと言った」）。', 'せまくはっきりした主張は広げにくい。'],
        ['「何千人もがこのアプリを使っている」が、体にいいという根拠として弱いのはなぜか。', '人気は多くの人が選んだことを示すが、役立つことは示さない。人気でも害のあるものは多い。', '信じる人の数は、事実についての根拠ではない。'],
        ['この誤謬を公平な議論に書き直す：「プレミアム版を買うか、データを大事にしないかのどちらかだ」。', 'たとえば「プレミアム版はこの2つの点でデータを守る。それが大事なら、値段の価値があるかもしれない」。', '公平な議論は理由を出し、ほかの選択肢を残す。']],
      x: [['In a meeting, you suggest testing a new schedule for one month. A colleague answers, "So you want to throw away everything that has worked for ten years?" What is the best reply?', '"No, I suggest a one-month test of one change; we keep the rest and compare the results."', ['"Yes, everything must change."', '"You always attack new ideas, so your opinion doesn\'t count."', 'Say nothing, because arguing is rude.'], 'The colleague used a straw man; the fair move is to restate your real, limited claim, without counter-attacking the person.']],
      xj: [['会議で、新しい予定を1か月ためすことを提案した。同僚が「じゃあ、10年うまくいったものを全部すてるのか」と答えた。いちばんよい返事は？', '「いいえ、1つの変更を1か月ためすだけです。ほかはそのままにして、結果をくらべましょう」。', ['「はい、全部変えるべきです」。', '「あなたはいつも新しい案に反対するから、意見は数えない」。', '言い返すのは失礼なので何も言わない。'], '同僚はわら人形を使った。公平なのは、相手を攻撃し返さず、自分の本当のせまい主張を言い直すこと。']]
    },
    lct5: {
      ...RD(src('Francis Bacon, Novum Organum (1620), Book I, Aphorisms I–LXVIII (to the end of the "idols of the mind")', 'フランシス・ベーコン『ノヴム・オルガヌム』（1620）第1巻 アフォリズム I〜LXVIII（「心のイドラ」の終わりまで・英語）', 'https://www.gutenberg.org/ebooks/45988', 60,
        'Aphorism XLVI says the mind notices cases that agree with it and ignores those that do not. Find one example of this in your own life.', 'アフォリズム XLVI は、心は合う例に気づき、合わない例を無視すると言う。自分の生活から例を1つ見つける。'),
        tb('phil', '2.2', 'Overcoming Cognitive Biases and Engaging in Critical Reflection', '2-2-overcoming-cognitive-biases-and-engaging-in-critical-reflection', 24, 'Which strategy in this section works against confirmation bias? Try it on one belief you hold.', 'この節で、確証バイアスに効く方法はどれか。自分の考え1つにためす。'),
        tb('psy', '2.1', 'Why Is Research Important?', '2-1-why-is-research-important', 23, 'What makes a hypothesis "falsifiable"? Write one falsifiable and one unfalsifiable claim.', '仮説が「反証できる」とはどういうことか。反証できる主張とできない主張を1つずつ書く。')),
      px: [['In the 2-4-6 task, your guess is "even numbers going up by 2". Which test triple is most useful: 8-10-12 or 3-7-20? Why?', '3-7-20, because it could show your rule is wrong; 8-10-12 can only agree with it.', 'Tests that can fail teach more than tests that can only confirm.'],
        ['A horoscope says, "This week you will face a challenge." Why can this never be shown wrong?', 'Almost any week includes some challenge, so no outcome could count against it.', 'A claim that fits every result tells us nothing.'],
        ['You believe a coworker dislikes you. List one kind of evidence that would show you are wrong.', 'For example, the coworker often helps you, invites you to lunch, or speaks well of you to others.', 'Deciding in advance what would change your mind protects against seeing only what fits.'],
        ['Bacon\'s "idols of the cave" are errors from our own upbringing and habits. Give one example.', 'For example, someone raised in a family of doctors may trust medical authority more than evidence warrants.', 'Each person\'s background shapes what seems obvious.'],
        ['Why do people often search for "Is X good?" rather than "Is X harmful?" and why does it matter?', 'We search for what we hope is true; search engines then show results that agree with the question.', 'The question you ask shapes the evidence you find.'],
        ['Write a plan to test the belief "I study better with music".', 'For example: study similar material for 2 weeks, alternating days with and without music, and test yourself the same way each time.', 'A fair comparison changes one thing and measures the same way.']],
      pxj: [['2-4-6 の課題で、あなたの予想は「2ずつふえる偶数」。8-10-12 と 3-7-20 のどちらがためす価値が高いか。なぜか。', '3-7-20。予想がまちがいだとわかる可能性があるから。8-10-12 は合うことしか示せない。', '失敗しうるテストは、合うことしか示せないテストより多くを教える。'],
        ['占いに「今週あなたは試練に出会う」とある。これがまちがいだと示せないのはなぜか。', 'ほとんどの週に何かの試練はあるので、どんな結果も反対の証拠にならない。', 'どんな結果にも合う主張は、何も教えない。'],
        ['同僚にきらわれていると思っている。まちがいだとわかる証拠を1種類あげる。', 'たとえば、その同僚がよく手伝ってくれる、昼ごはんにさそう、ほかの人にあなたのことをよく言う。', '何がわかれば考えを変えるか先に決めると、合うものだけ見るのを防げる。'],
        ['ベーコンの「洞窟のイドラ」は、自分の育ちや習慣からくるまちがい。例を1つあげる。', 'たとえば医者の家で育った人は、根拠が許す以上に医学の権威を信じるかもしれない。', '一人ひとりの背景が、何を当たり前と感じるかを形づくる。'],
        ['人が「Xは害があるか」より「Xはいいか」と検索しがちなのはなぜか。なぜそれが問題か。', '本当であってほしいことを検索し、検索エンジンは問いに合う結果を出すから。', 'どう問うかが、見つかる根拠を形づくる。'],
        ['「音楽があるほうが勉強がはかどる」という考えをためす計画を書く。', 'たとえば2週間、似た内容を、音楽ありの日となしの日を交互にして勉強し、毎回同じ形で自分をテストする。', '公平なくらべは、1つだけ変えて、同じ方法で測る。']],
      x: [['A manager is sure that job candidates from one famous university perform best. She checks the records of the five best employees and finds that three came from that university. What would test her belief better?', 'Compare the performance of all employees from that university with all employees from other universities.', ['Check five more of the best employees.', 'Ask the three employees whether their university was good.', 'Hire only from that university for a year and see if things go well.'], 'Looking only at the best employees picks cases that can confirm the belief; a fair test looks at everyone, including cases that could disprove it.']],
      xj: [['ある部長は、有名な1つの大学の出身者がいちばん成果を出すと信じている。いちばんよい社員5人の記録を見ると、3人がその大学の出身だった。考えをもっとよくためすには？', 'その大学出身の社員全員と、ほかの大学出身の社員全員の成果をくらべる。', ['いちばんよい社員をあと5人見る。', '3人に、大学がよかったかきく。', '1年間その大学からだけとって、うまくいくか見る。'], 'いちばんよい社員だけを見ると、考えに合う例ばかり選ぶ。公平なテストは、考えをくつがえしうる例もふくめて全員を見る。']]
    },
    lct3: {
      ...RD(src('John Stuart Mill, A System of Logic (1843), Book III, Chapter VII "Of Observation and Experiment" and Chapter VIII §§1–3 (the Methods of Agreement and Difference, and the Joint Method)', 'ジョン・スチュアート・ミル『論理学体系』（1843）第3巻 第7章「観察と実験について」と第8章 §1〜3（一致法・差異法・併用法・英語）', 'https://www.gutenberg.org/ebooks/27942', 58,
        'Mill says observation alone "can not prove causation". In your own words, why can an experiment do what observation cannot?', 'ミルは、観察だけでは「因果を証明できない」と言う。実験にできて観察にできないのはなぜか、自分のことばで書く。'),
        tb('phil', '5.4', 'Types of Inferences', '5-4-types-of-inferences', 31, 'What is the difference between a deductive and an inductive inference? Which kind is "smokers get more cancer, so smoking causes cancer"?', '演繹と帰納の推論はどうちがうか。「たばこを吸う人はがんが多い、だからたばこががんの原因」はどちらか。'),
        tb('sta', '12.2', 'Scatter Plots', '12-2-scatter-plots', 10, 'Sketch a scatter plot of ice-cream sales against drownings over a year. What third variable would you add to the picture?', '1年のアイスの売上とおぼれる事故の散布図を描く。図にどんな第3の変数を足すか。')),
      px: [['Towns with more fire engines have more fire damage. Does sending fire engines cause damage? Explain.', 'No. Bigger fires bring more engines and also cause more damage; fire size is the common cause.', 'A third factor can drive both things.'],
        ['Students who eat breakfast get higher marks. Give two explanations other than "breakfast makes you smarter".', 'Families with more time and money may provide both breakfast and study support; students who sleep well may both eat breakfast and learn better.', 'Look for common causes before accepting a direct cause.'],
        ['Countries that eat more chocolate win more Nobel prizes. What is the most likely explanation?', 'Wealth: rich countries both buy more chocolate and fund more research.', 'A striking correlation between countries often reflects wealth or size.'],
        ['Mill\'s Method of Difference compares two cases that differ in one circumstance only. Describe such a test for "fertiliser makes tomatoes grow taller".', 'Grow two groups of tomato plants in the same soil, light and water, add fertiliser to one group only, and compare heights.', 'Keeping everything else the same isolates the cause.'],
        ['Why is random assignment better than letting people choose whether to take a new vitamin?', 'People who choose vitamins may already be healthier; random assignment makes groups similar on average in everything except the vitamin.', 'Chance spreads unknown differences evenly between groups.'],
        ['People who sleep with the light on are more often short-sighted. Could the arrow point the other way? Explain.', 'Yes, or both could come from a third factor: short-sighted parents (who need light) may pass on short sight to children.', 'Check reverse causation and common causes.']],
      pxj: [['消防車の多い町ほど火事の被害が大きい。消防車が被害を起こすのか。説明する。', 'ちがう。大きな火事には消防車が多く来て、被害も大きい。火事の大きさが共通の原因。', '第3の要因が両方を動かすことがある。'],
        ['朝ごはんを食べる生徒は成績がよい。「朝ごはんで頭がよくなる」以外の説明を2つあげる。', '時間やお金にゆとりのある家庭は、朝ごはんも勉強の手助けも用意できる。よく眠る生徒は、朝ごはんも食べ、よく学ぶ。', '直接の原因と決める前に、共通の原因をさがす。'],
        ['チョコレートをよく食べる国ほどノーベル賞が多い。いちばんありそうな説明は？', '豊かさ。豊かな国は、チョコレートも多く買い、研究にもお金を出す。', '国どうしのおどろく相関は、豊かさや大きさを映していることが多い。'],
        ['ミルの差異法は、1つの条件だけがちがう2つの場合をくらべる。「肥料でトマトが高く育つ」をためす方法を書く。', '同じ土・光・水でトマトを2組育て、一方だけに肥料をやり、高さをくらべる。', 'ほかを同じにすると、原因を切り分けられる。'],
        ['新しいビタミンを飲むかを本人に選ばせるより、くじで分けるほうがよいのはなぜか。', 'ビタミンを選ぶ人はもともと健康かもしれない。くじで分けると、ビタミン以外のすべてで2組が平均して似る。', '偶然が、知らないちがいを2組に均等にちらす。'],
        ['明かりをつけて眠る人は近視が多い。矢印が逆向きかもしれないか。説明する。', 'ありうる。または第3の要因から両方が来るかもしれない。近視の親（明かりが要る）が近視を子に伝える。', '逆の因果と共通の原因を確かめる。']],
      x: [['A study finds that people who use a standing desk report less back pain. The company that sells the desks says, "Standing desks cure back pain." What would most directly test the company\'s claim?', 'Randomly assign similar workers to standing or ordinary desks and compare back pain after some months.', ['Survey more people who already own standing desks.', 'Ask doctors whether they like standing desks.', 'Count how many standing desks were sold last year.'], 'People who chose standing desks may differ in many ways; only random assignment separates the desk\'s effect from those differences.']],
      xj: [['研究で、立って使う机の人ほど腰の痛みが少ないと答えた。机を売る会社が「立つ机で腰痛が治る」と言う。会社の主張をいちばん直接にためすのは？', '似た働き手をくじで立つ机とふつうの机に分け、数か月後の腰痛をくらべる。', ['すでに立つ机を持つ人にもっとアンケートする。', '医者に立つ机が好きかきく。', '去年いくつ売れたか数える。'], '立つ机を選んだ人は多くの点でちがうかもしれない。くじで分けて初めて、机の効果とそのちがいを分けられる。']]
    },
    lct6: {
      ...RD(src('Abraham Wald, "A Method of Estimating Plane Vulnerability Based on Damage of Survivors" (1943; CNA reprint 1980), the introduction and Part I', 'エイブラハム・ウォールド「生き残った機の損傷から飛行機の弱点を見積もる方法」（1943。CNA の1980年の再刊）序と第1部（英語）', 'https://cna.org/reports/1980/a-method-of-estimating-plane-vulnerability', 30,
        'Skip the formulas you cannot follow. What exactly is Wald trying to estimate, and why can the returning planes alone not answer it directly?', 'わからない式はとばしてよい。ウォールドが見積もろうとしているのは正確には何か。帰ってきた機だけではなぜ直接答えられないのか。'),
        tb('sta', '1.2', 'Data, Sampling, and Variation in Data and Sampling', '1-2-data-sampling-and-variation-in-data-and-sampling', 35, 'Which kinds of sampling bias in this section are close to survivorship bias? Explain one.', 'この節の標本のかたよりのうち、生存者バイアスに近いのはどれか。1つ説明する。'),
        tb('cm', '8.1', 'Gathering and Organizing Data', '8-1-gathering-and-organizing-data', 30, 'Why is a voluntary online poll a poor sample? Who is likely to be missing?', '自由に答えるネットの投票はなぜ悪い標本か。だれがぬけやすいか。'),
        ex('sta', 1, 'Practice', '1-practice', 'the exercises for 1.2 and 1.4', 30, ...EQ)),
      px: [['A magazine lists 10 billionaires who dropped out of university. Why is this weak advice to drop out?', 'It ignores the many dropouts who did not become rich; we see only the winners.', 'Survivorship bias: the failures are missing from the picture.'],
        ['"Old buildings were built better; look how many from 1900 are still standing." What is missing?', 'The many 1900 buildings that fell down or were torn down.', 'Only the strongest old buildings survived to be seen.'],
        ['A fund company advertises its 5 best funds from the last 10 years. What should you ask?', 'How many funds it started in total, including those that were closed or merged because they did poorly.', 'Closed funds vanish from the records and make the rest look better.'],
        ['A hospital sees few patients with a certain serious injury. Does that mean the injury is rare?', 'Not necessarily; many such patients may die before reaching hospital.', 'Who reaches the place where we count shapes what we count.'],
        ['Rewrite the question "What do successful startups do?" to avoid survivorship bias.', 'For example: "What do successful startups do that failed startups did not?"', 'Compare survivors with non-survivors.'],
        ['Customer reviews of a restaurant are mostly 5 stars. Who might be missing from the reviews?', 'Customers who had an ordinary meal and did not bother to write, or reviews the restaurant removed.', 'Who chooses to speak shapes the picture.']],
      pxj: [['雑誌が、大学をやめた億万長者を10人のせている。大学をやめろという助言として弱いのはなぜか。', '金持ちにならなかった多くの中退者を無視している。勝った人だけを見ている。', '生存者バイアス：失敗した例が絵からぬけている。'],
        ['「昔の建物はよくできていた。1900年の建物がこんなに残っている」。何がぬけているか。', 'たおれたり、こわされたりした1900年の多くの建物。', 'いちばんじょうぶな古い建物だけが、残って見えている。'],
        ['投資信託の会社が、この10年のいちばんよい5本を広告している。何をきくべきか。', '成績が悪くて閉じたり合わせたりしたものもふくめ、全部で何本始めたか。', '閉じた投資信託は記録から消え、残りをよく見せる。'],
        ['ある病院には、ある重いけがの患者がほとんど来ない。そのけがはまれなのか。', 'そうとは限らない。病院に着く前に多くの人が亡くなるのかもしれない。', '数える場所にだれがたどり着くかが、数えるものを形づくる。'],
        ['「成功したスタートアップは何をしているか」を、生存者バイアスをさける問いに書き直す。', 'たとえば「成功したスタートアップがして、失敗したスタートアップがしなかったことは何か」。', '残ったものと残らなかったものをくらべる。'],
        ['あるレストランの口コミは、ほとんど星5つ。口コミからだれがぬけているかもしれないか。', 'ふつうの食事で、わざわざ書かなかった客。または店が消した口コミ。', 'だれが声を出すかが、絵を形づくる。']],
      x: [['A study of 100 people who lived past 100 finds that many drank a glass of wine every day. A news site says, "Daily wine helps you live to 100." What is the most serious problem?', 'It looks only at survivors; we also need to know how many daily wine drinkers died earlier, compared with non-drinkers.', ['The sample of 100 is too small to mean anything.', 'Wine is not a healthy drink.', 'The people may have lied about their age.'], 'Studying only those who survived cannot show what helped survival; you must compare with those who did not survive.']],
      xj: [['100歳をこえて生きた100人の研究で、多くが毎日グラス1杯のワインを飲んでいた。ニュースサイトが「毎日のワインで100歳まで生きる」と書いた。いちばん大きな問題は？', '生き残った人だけを見ている。毎日飲む人のうち何人が早く亡くなったかを、飲まない人とくらべて知る必要がある。', ['100人は少なすぎて意味がない。', 'ワインは体によい飲み物ではない。', '年をうそついたかもしれない。'], '生き残った人だけを調べても、何が生き残りを助けたかは示せない。生き残らなかった人とくらべる。']]
    },
    lct7: {
      ...RD(src('Pierre-Simon Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapter III "The General Principles of the Calculus of Probabilities" and Chapter VI "Concerning the Probability of Causes and of Future Events"', 'ピエール＝シモン・ラプラス『確率の哲学的試論』（1814、英訳1902）第3章「確率の計算の一般原理」と第6章「原因と未来のできごとの確率について」（英語）', 'https://www.gutenberg.org/ebooks/58881', 30,
        'Laplace\'s sixth principle is about finding the probability of causes from an observed event. Restate it using the example of a positive medical test.', 'ラプラスの第6の原理は、起きたできごとから原因の確率を求めることについて。陽性の検査の例で言い直す。'),
        tb('sta', '3.5', 'Tree and Venn Diagrams', '3-5-tree-and-venn-diagrams', 30, 'Draw a tree diagram for 1,000 people, a disease in 1 of them, and a test with 1% false positives.', '1,000人、そのうち1人が病気、偽陽性1%の検査について、木の図を描く。'),
        tb('sta', '3.3', 'Two Basic Rules of Probability', '3-3-two-basic-rules-of-probability', 17, 'Why is P(sick | positive) not the same as P(positive | sick)?', 'P(病気｜陽性)と P(陽性｜病気)が同じでないのはなぜか。'),
        ex('sta', 3, 'Practice', '3-practice', 'the exercises for 3.3 and 3.5', 30, ...EQ)),
      px: [['A disease affects 1 in 100 people. A test catches 90% of sick people and wrongly flags 9% of healthy people. Out of 1,000 people, how many test positive and how many of them are sick?', 'Sick: 10, of whom 9 test positive. Healthy: 990, of whom about 89 test positive. So about 98 positives, and 9 of them are sick (about 9%).', 'Counting people makes the base rate visible.'],
        ['Same test, but now used only on people with symptoms, where 1 in 2 is sick. Out of 100, what share of positives are sick?', 'Sick: 50, 45 positive. Healthy: 50, about 4.5 positive. About 45 out of 49.5, so about 91%.', 'The same test means very different things in different groups.'],
        ['A security system flags 2% of normal emails as spam and catches all real spam. 1% of emails are spam. Of flagged emails, roughly what share is real spam?', 'Out of 10,000: 100 spam flagged, about 198 normal flagged; 100 / 298 ≈ 34%.', 'When the base rate is low, false alarms can outnumber true ones.'],
        ['Why do doctors often order a second, different test after a positive screening result?', 'Because many first positives are false when the disease is rare; a second test sharply raises the chance that a double positive is real.', 'Each new piece of evidence updates the probability.'],
        ['Explain to a friend in two sentences why "99% accurate" does not mean "99% chance you are sick".', 'For example: "The test is rarely wrong for each person, but healthy people are so many that their few errors add up. So most positives can still be healthy people."', 'Translate percentages into people when you explain.'],
        ['A witness is 80% reliable at identifying car colours. 15% of taxis in a city are blue. The witness says the taxi was blue. Is the chance it was blue 80%?', 'No. Out of 100 taxis: 15 blue, 12 correctly called blue; 85 green, 17 wrongly called blue. 12 / 29 ≈ 41%.', 'The base rate of blue taxis must be combined with the witness\'s accuracy.']],
      pxj: [['ある病気は100人に1人。検査は病気の人の90%を見つけ、健康な人の9%をまちがえて陽性にする。1,000人で、陽性は何人で、そのうち病気は何人か。', '病気10人のうち9人が陽性。健康990人のうち約89人が陽性。陽性は約98人で、病気は9人（約9%）。', '人数で数えると、もとの割合（基準率）が見える。'],
        ['同じ検査を、症状のある人（2人に1人が病気）だけに使う。100人で、陽性のうち病気の割合は？', '病気50人で陽性45人。健康50人で陽性約4.5人。49.5人のうち45人で、約91%。', '同じ検査でも、集団がちがうと意味がまったく変わる。'],
        ['迷惑メールの仕組みが、ふつうのメールの2%を迷惑と判定し、本物の迷惑メールは全部つかまえる。メールの1%が迷惑メール。判定されたメールのうち、本物の迷惑メールはおよそ何割か。', '1万通で、迷惑100通が判定、ふつうのメール約198通も判定。100 ÷ 298 ≈ 34%。', 'もとの割合が低いと、まちがいの警報が本物より多くなりうる。'],
        ['ふるい分けの検査で陽性が出たあと、医者がよく別の2つめの検査をするのはなぜか。', '病気がまれだと、1回目の陽性の多くはまちがい。2つめの検査でも陽性なら、本物である確率が大きく上がる。', '新しい根拠が1つ来るたびに、確率を更新する。'],
        ['「99%正確」が「病気の確率99%」でないわけを、友だちに2文で説明する。', 'たとえば「検査は1人ずつではめったにまちがえない。でも健康な人がとても多いので、少しのまちがいが積み重なり、陽性の多くが健康な人になりうる」。', '説明するときは、パーセントを人数に直す。'],
        ['目撃者は車の色を80%正しく見分ける。ある町のタクシーの15%が青。目撃者は青いタクシーだったと言う。青だった確率は80%か。', 'ちがう。100台で、青15台のうち12台を青と正しく言い、緑85台のうち17台をまちがえて青と言う。12 ÷ 29 ≈ 41%。', '青いタクシーのもとの割合と、目撃者の正確さを合わせて考える。']],
      x: [['A face-recognition camera at a stadium wrongly matches 1 in 1,000 innocent fans to a wanted list and always catches people on the list. Among 50,000 fans, 5 are on the list. The camera flags someone. About how likely is it that this person is really on the list?', 'About 9%: about 50 innocent fans are flagged plus the 5 real matches, and 5 / 55 ≈ 9%.', ['About 99.9%, because the camera is very accurate.', 'Exactly 50%, because the person either is or is not on the list.', 'It cannot be estimated at all.'], 'With a very low base rate, even a small false-match rate produces many more false alarms than true matches.']],
      xj: [['競技場の顔認識カメラは、無実のファン1,000人に1人をまちがえて手配の名簿と一致させ、名簿の人は必ずつかまえる。ファン5万人のうち5人が名簿にいる。カメラがだれかを示した。この人が本当に名簿にいる確率はおよそ？', '約9%。無実のファン約50人と本物の5人が示されるので、5 ÷ 55 ≈ 9%。', ['カメラはとても正確なので約99.9%。', 'いるかいないかなので、ちょうど50%。', 'まったく見積もれない。'], 'もとの割合がとても低いと、小さなまちがいの率でも、本物よりずっと多くのまちがいの警報が出る。']]
    },
    lct8: {
      ...RD(src('Francis Galton, "Regression Towards Mediocrity in Hereditary Stature" (1886), the first half (to the table of the heights of children of parents of each height)', 'フランシス・ゴルトン「遺伝する身長の平凡への回帰」（1886）前半（親の身長ごとの子の身長の表まで・英語）', 'https://zenodo.org/records/1449548', 35,
        'Galton found that children of very tall parents were tall, but less tall than their parents. What did he think caused this, and what do we say today?', 'ゴルトンは、とても背の高い親の子は背が高いが、親ほどではないことを見つけた。彼は原因を何だと考え、いまはどう言うか。'),
        tb('sta', '12.3', 'The Regression Equation', '12-3-the-regression-equation', 24, 'What does the slope of a regression line tell you? What happens to predictions when the correlation is weak?', '回帰直線の傾きは何を教えるか。相関が弱いと予測はどうなるか。'),
        tb('sta', '12.5', 'Prediction', '12-5-prediction', 6, 'Why is it risky to predict far outside the range of your data?', 'データの範囲の外を遠く予測するのが危ないのはなぜか。'),
        tb('cm', '8.8', 'Scatter Plots, Correlation, and Regression Lines', '8-8-scatter-plots-correlation-and-regression-lines', 35, 'Do two of the exercises on correlation. Then explain in one sentence what r = 0.3 means.', '相関の練習問題を2つ解く。そのうえで r ＝ 0.3 の意味を1文で説明する。'),
        ex('sta', 12, 'Practice', '12-practice', 'the exercises for 12.3 and 12.5', 30, ...EQ)),
      px: [['A student scores 98 on a test, far above her usual 75. What score do you expect next time, without any change?', 'Probably lower than 98, closer to 75, because part of the 98 was good luck.', 'Extreme results usually include luck, and luck does not repeat reliably.'],
        ['The ten worst-performing shops in a chain get a new manager, and next year all improve. Why is this not proof the managers worked?', 'The worst shops were likely partly unlucky; they would tend to improve anyway. We need a comparison group of bad shops without new managers.', 'Regression to the mean mimics a treatment effect.'],
        ['People try a new remedy when their back pain is at its worst. Why do many feel it worked?', 'Pain goes up and down; at its worst it is likely to ease anyway, whatever they take.', 'Timing a treatment at the extreme invites regression.'],
        ['Galton: very short parents have children who are, on average, taller than they are. Does this mean the population is getting more average over time?', 'No; the spread of heights stays about the same, because new extreme values arise in each generation by chance.', 'Regression is about prediction for individuals, not shrinking variety.'],
        ['A sports magazine cover features a player after a record season; next season is worse. Explain the "cover curse".', 'Players reach the cover after unusually good (partly lucky) seasons, so the next season tends to be closer to their average.', 'Selection on an extreme guarantees later regression.'],
        ['Design a fair test of whether shouting at pilots after bad landings helps.', 'After bad landings, randomly choose half of the pilots to be shouted at and half not; compare their next landings.', 'Both groups regress equally; only the difference between them shows the effect.']],
      pxj: [['ある生徒は、ふだん75点なのに、テストで98点をとった。何も変わらなければ、次は何点くらいと予想するか。', 'たぶん98点より低く、75点に近い。98点の一部は運がよかったから。', '極端な結果はたいてい運をふくみ、運は同じようにはくり返さない。'],
        ['チェーンでいちばん成績の悪い10店に新しい店長が来て、次の年は全部よくなった。店長が効いた証明にならないのはなぜか。', 'いちばん悪い店は、運が悪かった部分もありそう。何もしなくてもよくなりやすい。新しい店長のいない悪い店とくらべる必要がある。', '平均への回帰は、治療の効果のように見える。'],
        ['腰痛がいちばんひどいときに、新しい療法をためす人が多い。多くの人が「効いた」と感じるのはなぜか。', '痛みは上がり下がりする。いちばんひどいときは、何をしてもやわらぎやすい。', '極端なときに治療すると、回帰をまねく。'],
        ['ゴルトン：とても背の低い親の子は、平均すると親より背が高い。では人の背は、時代とともにだんだん平均にそろっていくのか。', 'ちがう。背のちらばりはほぼ同じまま。どの世代でも、偶然で新しい極端な値が出るから。', '回帰は一人ひとりの予測の話で、ちらばりがへる話ではない。'],
        ['スポーツ雑誌の表紙になった選手が、記録の年のあと、次の年に落ちる。「表紙ののろい」を説明する。', '選手はふだんよりよい（運もある）年のあとに表紙になる。だから次の年は平均に近くなりやすい。', '極端で選ぶと、あとで必ず回帰が起こる。'],
        ['ひどい着陸のあとにパイロットをどなることが効くか、公平にためす方法を考える。', 'ひどい着陸のあと、くじで半分をどなり、半分はどならない。次の着陸をくらべる。', 'どちらの組も同じように回帰する。2組の差だけが効果を示す。']],
      x: [['A school gives extra tutoring to the 30 students with the lowest scores on a September test. In December their average rises by 12 points. What is the most important comparison to make?', 'Compare with similar low-scoring students who did not get tutoring, because low scorers tend to rise anyway.', ['Compare with the top 30 students\' December scores.', 'Ask the tutored students if they liked the tutoring.', 'Check whether the September test was long.'], 'Students picked for very low scores partly had bad luck, so their scores regress upward; only a comparison group shows the tutoring\'s real effect.']],
      xj: [['ある学校が、9月のテストでいちばん点の低い30人に補習をした。12月には平均が12点上がった。いちばん大事なくらべは？', '補習を受けなかった、似た低い点の生徒とくらべる。低い点の生徒は何もしなくても上がりやすいから。', ['上位30人の12月の点とくらべる。', '補習を受けた生徒に、好きだったかきく。', '9月のテストが長かったか確かめる。'], 'とても低い点で選ばれた生徒は運が悪かった部分もあり、点は上へ回帰する。くらべる組があって初めて補習の本当の効果がわかる。']]
    },
    lct9: {
      ...RD(src('John Snow, On the Mode of Communication of Cholera (2nd edition, 1855), the section on the two water companies of south London and Tables VIII–IX', 'ジョン・スノウ『コレラの伝わり方について』（第2版、1855）南ロンドンの2つの水道会社の節と表 VIII〜IX（英語）', 'https://archive.org/details/b28985266', 35,
        'Snow compared deaths per 10,000 houses for two water companies. Why did he use deaths per houses and not the total number of deaths?', 'スノウは、2つの水道会社について1万戸あたりの死者をくらべた。死者の合計ではなく、戸数あたりにしたのはなぜか。'),
        src('Harding Center for Risk Literacy, Fact Boxes (pick two, e.g. a cancer screening and a vaccine)', 'ハーディング・リスクリテラシー・センター「ファクトボックス」（2つ選ぶ。たとえばがん検診とワクチン・英語）', 'https://www.hardingcenter.de/en/transfer-and-impact/fact-boxes', 15,
          'For each fact box, write the absolute difference per 1,000 people. Then write the same result as a relative change. Which sounds bigger?', 'それぞれのボックスで、1,000人あたりの差（絶対の差）を書く。同じ結果を相対の変化でも書く。どちらが大きく聞こえるか。'),
        tb('cm', '8.2', 'Visualizing Data (including "Misleading Graphs")', '8-2-visualizing-data', 40, 'Find the part on misleading graphs. Which trick have you seen in the news?', '誤解をまねくグラフの部分をさがす。ニュースで見たことがある手口はどれか。'),
        tb('cm', '8.3', 'Mean, Median and Mode', '8-3-mean-median-and-mode', 25, 'When does the mean mislead about a "typical" person? Give an example with incomes.', '平均が「ふつうの人」を誤解させるのはどんなときか。収入で例をあげる。'),
        ex('sta', 2, 'Practice', '2-practice', 'the exercises for 2.5 and 2.6', 25, ...EQ)),
      px: [['A pill lowers heart-attack risk from 2 in 100 to 1 in 100. Give the relative and the absolute risk reduction.', 'Relative: 50%. Absolute: 1 percentage point (1 in 100).', 'Always ask for both; the relative number sounds bigger.'],
        ['How many people must take the pill above for one of them to avoid a heart attack?', '100 (number needed to treat = 1 / 0.01).', 'Number needed to treat turns a percentage into people.'],
        ['A headline says, "Eating red meat raises bowel cancer risk by 18%." The lifetime risk is about 5 in 100. What is the new risk in absolute terms?', 'About 5.9 in 100, so about 1 more case per 100 people.', 'Apply the relative change to the baseline to see the real size.'],
        ['A chart of a company\'s profit starts the y-axis at 95 and shows a jump from 96 to 98. What is the real change?', 'About 2%, which looks like a huge jump because the axis does not start at zero.', 'Check the axis before judging the size of a change.'],
        ['In Snow\'s data, Southwark & Vauxhall houses had about 315 cholera deaths per 10,000 houses, Lambeth houses about 37. How many times higher was the risk?', 'About 8.5 times (315 / 37).', 'A rate comparison between similar groups was strong evidence about the water.'],
        ['Write a sentence that reports a drug\'s effect honestly using both kinds of risk.', 'For example: "The drug cut the risk of a stroke from 4 in 1,000 to 3 in 1,000 over five years, a 25% relative reduction."', 'Honest reporting gives the baseline and the absolute change.']],
      pxj: [['ある薬で、心臓発作の危険が100人に2人から100人に1人に下がる。相対と絶対のリスク減少を答える。', '相対：50%。絶対：1ポイント（100人に1人）。', 'いつも両方をきく。相対の数のほうが大きく聞こえる。'],
        ['上の薬で、1人の心臓発作をふせぐには何人が飲む必要があるか。', '100人（治療必要数 ＝ 1 ÷ 0.01）。', '治療必要数は、パーセントを人数に直す。'],
        ['見出しに「赤身の肉で大腸がんの危険が18%上がる」とある。一生の危険は100人に約5人。絶対の数で新しい危険は？', '100人に約5.9人。100人あたり約1人ふえる。', 'もとの値に相対の変化をかけると、本当の大きさがわかる。'],
        ['会社の利益のグラフで、縦の軸が95から始まり、96から98への大きなはね上がりに見える。本当の変化は？', '約2%。軸が0から始まらないので、大きなはね上がりに見える。', '変化の大きさを判断する前に、軸を確かめる。'],
        ['スノウのデータで、サザーク・アンド・ヴォクスホール社の家は1万戸あたり約315人、ランベス社の家は約37人がコレラで亡くなった。危険は何倍か。', '約8.5倍（315 ÷ 37）。', '似た集団どうしの率のくらべが、水についての強い根拠になった。'],
        ['2種類のリスクを使って、薬の効果を正直に伝える1文を書く。', 'たとえば「この薬で、5年間の脳卒中の危険が1,000人に4人から3人に下がった。相対で25%の減少」。', '正直な伝え方は、もとの値と絶対の変化を出す。']],
      x: [['An ad says a new sleep app "halves your risk of a car accident caused by tiredness". In the study, such accidents fell from 4 in 10,000 drivers to 2 in 10,000 per year. Which statement is the most honest summary?', 'It cut the yearly risk by 2 in 10,000 drivers, so about 5,000 drivers must use it for one year to prevent one such accident.', ['It prevents half of all car accidents.', 'It makes you 50% safer on every drive.', 'Without the app, half of tired drivers crash.'], 'The relative "halves" is true but sounds large; the absolute change and the number needed to treat show the real size.']],
      xj: [['広告が、新しい睡眠アプリは「疲れによる交通事故の危険を半分にする」と言う。研究では、そうした事故が1年に運転手1万人あたり4人から2人に下がった。いちばん正直なまとめは？', '1年の危険を運転手1万人あたり2人下げた。1件の事故をふせぐには、約5,000人が1年使う必要がある。', ['すべての交通事故の半分をふせぐ。', '毎回の運転が50%安全になる。', 'アプリがないと、疲れた運転手の半分が事故を起こす。'], '相対の「半分」は正しいが大きく聞こえる。絶対の変化と治療必要数が本当の大きさを示す。']]
    },
    lct10: {
      ...RD(src('James Lind, A Treatise of the Scurvy (1753), the key passage on his 1747 trial (pages 191–196, at the James Lind Library)', 'ジェームズ・リンド『壊血病論』（1753）1747年の試験のくだり（191〜196ページ。ジェームズ・リンド図書館・英語）', 'https://www.jameslindlibrary.org/lind-j-1753/', 12,
        'How did Lind try to make his six pairs of sailors comparable? What would a modern trial do differently?', 'リンドは、6組の水兵をくらべられるようにどう工夫したか。いまの試験ならどこを変えるか。'),
        src('Ted Kaptchuk and others, "Placebos without Deception: A Randomized Controlled Trial in Irritable Bowel Syndrome", PLoS ONE (2010)', 'テッド・カプチャクほか「だまさないプラセボ：過敏性腸症候群のランダム化比較試験」PLoS ONE（2010・英語）', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0015591', 30,
          'Patients knew they were taking sugar pills, yet many improved. List two explanations the authors consider, and one limit of the study.', '患者は砂糖の錠剤だと知っていたのに、多くがよくなった。著者が考える説明を2つと、研究の限界を1つ書く。'),
        tb('psy', '2.3', 'Analyzing Findings', '2-3-analyzing-findings', 40, 'What is the difference between an experimental group and a control group? Why does random assignment matter?', '実験群と対照群はどうちがうか。くじでの割りふりはなぜ大事か。'),
        tb('psy', '2.4', 'Ethics', '2-4-ethics', 18, 'A fake surgery cuts the skin of real patients. What ethical rules must such a study follow?', 'にせの手術は、本物の患者の皮ふを切る。そんな研究はどんな倫理のきまりを守らなければならないか。'),
        tb('sta', '1.4', 'Experimental Design and Ethics', '1-4-experimental-design-and-ethics', 22, 'What are the explanatory variable, the response variable and a lurking variable in the knee-surgery study?', 'ひざの手術の研究で、説明変数・応答変数・潜んでいる変数は何か。')),
      px: [['A cold medicine works for 80% of users within a week. Why is this not enough to show it works?', 'Most colds get better within a week anyway; we need a comparison group without the medicine.', 'Without a control group, natural recovery looks like a cure.'],
        ['Why did the 2002 knee study use fake surgery instead of no surgery for the control group?', 'So that patients in both groups had the same experience and expectations; only the real repair differed.', 'A placebo control separates the treatment from the effect of expecting to be treated.'],
        ['In Lind\'s trial, the two sailors given oranges and lemons recovered fastest. Name one weakness of the trial.', 'Only two sailors per treatment, and they were not randomly assigned.', 'Small, non-random groups leave room for chance and bias.'],
        ['A new teaching app is tested: teachers who volunteered use it, others do not. The app classes do better. What is the main problem?', 'Volunteer teachers may be more motivated or skilled; the groups differ before the app.', 'Self-selection breaks the fair comparison.'],
        ['What does it mean that a trial was "double-blind", and why does it matter for pain treatments?', 'Neither patients nor the staff who assess them know who got the real treatment; pain reports are easily influenced by expectations.', 'Subjective outcomes need blinding most.'],
        ['List the three features that make a test of a treatment fair, and say what each protects against.', 'A control group (natural recovery), random assignment (groups differing at the start), blinding (expectations of patients and staff).', 'Each feature removes one alternative explanation.']],
      pxj: [['かぜ薬が、使った人の80%に1週間以内に効いた。これだけでは効く証明にならないのはなぜか。', 'かぜはたいてい1週間以内に治る。薬を使わない組とのくらべが要る。', '対照群がないと、自然に治るのが薬の効果に見える。'],
        ['2002年のひざの研究は、対照群になぜ「手術なし」でなく、にせの手術を使ったのか。', '両方の組が同じ体験と期待を持つように。ちがいは本物の修理だけになる。', 'プラセボの対照で、治療そのものと「治療される期待」の効果を分ける。'],
        ['リンドの試験では、オレンジとレモンをもらった2人がいちばん早く治った。試験の弱いところを1つあげる。', '1つの治療に2人だけで、くじで割りふっていない。', '小さく、くじでない組には、偶然とかたよりの入る余地が残る。'],
        ['新しい授業アプリをためす：手をあげた先生が使い、ほかの先生は使わない。アプリのクラスのほうが成績がよい。いちばんの問題は？', '手をあげた先生は、もともとやる気や腕があるかもしれない。アプリの前から組がちがう。', '自分で選ぶと、公平なくらべがこわれる。'],
        ['試験が「二重盲検」とはどういうことか。痛みの治療でなぜ大事か。', '患者も、評価する人も、だれが本物を受けたか知らない。痛みの報告は期待で動きやすい。', '主観の結果ほど、盲検が要る。'],
        ['治療のテストを公平にする3つの特徴をあげ、それぞれが何を防ぐか言う。', '対照群（自然に治ること）、くじでの割りふり（初めからの組のちがい）、盲検（患者と評価する人の期待）。', 'どの特徴も、ほかの説明を1つずつ取りのぞく。']],
      x: [['A clinic says 70% of patients who tried its acupuncture for headaches felt better within a month. There was no other group. Which addition would make this the fairest test?', 'Randomly assign patients to real acupuncture or sham acupuncture (needles in wrong places, patients not told), and compare.', ['Ask more patients the same question.', 'Have the clinic\'s best doctor do all the treatments.', 'Measure how much patients paid.'], 'A sham control with random assignment and blinding separates the needles\' real effect from natural recovery and expectation.']],
      xj: [['クリニックが、頭痛で鍼をためした患者の70%が1か月以内によくなったと言う。ほかの組はなかった。いちばん公平なテストにするために足すものは？', '患者をくじで本物の鍼とにせの鍼（ちがう場所にさし、本人には言わない）に分け、くらべる。', ['もっと多くの患者に同じ質問をする。', 'クリニックでいちばんの医者が全部の治療をする。', '患者がいくら払ったか測る。'], 'くじ・盲検つきのにせの対照で、鍼の本当の効果を、自然に治ることや期待から分けられる。']]
    },
    lct11: {
      ...RD(src('Sam Wineburg and Sarah McGrew, "Lateral Reading and the Nature of Expertise: Reading Less and Learning More When Evaluating Digital Information" (Stanford History Education Group working paper, 2017), the introduction and the first two tasks', 'サム・ワインバーグとサラ・マグルー「横読みと専門性の本質：デジタル情報を評価するとき、少なく読んで多く学ぶ」（スタンフォード歴史教育グループ、2017）序と最初の2つの課題（英語）', 'https://purl.stanford.edu/yk133ht8603', 30,
          'Why did professors with PhDs do worse than fact-checkers at judging the websites? What did they spend their time on?', '博士号を持つ教授が、ファクトチェッカーよりサイトの判断がへただったのはなぜか。彼らは何に時間を使ったか。'),
        src('W. K. Clifford, "The Ethics of Belief" (1877), Part II "The Weight of Authority"', 'W・K・クリフォード「信じることの倫理」（1877）第2部「権威の重み」（英語）', CLIF, 40,
          'When does Clifford say it is right to believe what someone else tells us? List his conditions.', 'クリフォードは、人の言うことを信じてよいのはどんなときだと言うか。条件を書き出す。'),
        tb('phil', '2.4', 'Gathering Information, Evaluating Sources, and Understanding Evidence', '2-4-gathering-information-evaluating-sources-and-understanding-evidence', 14, 'Which questions from this section would you ask about a source you found on social media?', 'SNSで見つけた情報源に、この節のどの問いをきくか。'),
        tb('wg', '8.1', 'Information and Critical Thinking', '8-1-information-and-critical-thinking', 13, 'What is the difference between information and knowledge, according to this section?', 'この節によると、情報と知識はどうちがうか。')),
      px: [['A site called "National Institute for Healthy Children" says sugar is safe for babies. What is your first step?', 'Leave the page and search the organisation\'s name to see who funds and runs it.', 'An official-sounding name tells you nothing about who is behind it.'],
        ['Why is "click restraint" (not clicking the first search result) a good habit?', 'The first results are often ads or well-optimised pages, not the best sources; scanning the list helps you choose wisely.', 'Fact-checkers looked over results before clicking.'],
        ['A video claims to show a flood "today" in your city. How can you check whether it is old?', 'Search for the video or a screenshot (reverse image search) and look for earlier dates or other places.', 'Old images are often reused for new events.'],
        ['Clifford says we may trust a witness if we have reason to believe they know and are honest. Apply this to an anonymous account on social media.', 'We have no reason yet: we do not know who they are, what they know, or whether they are honest, so we should check elsewhere.', 'Trust needs grounds, not just confidence.'],
        ['Why might Wikipedia be a reasonable place to start checking who runs a website?', 'Its articles on organisations often summarise funding and controversies with references you can follow.', 'Use it as a map to sources, not as the final word.'],
        ['Write a three-step routine for checking a surprising post before sharing it.', 'For example: 1) Who is behind it? (search them), 2) What do other trusted sources say? 3) Can I find the original (date, place, full context)?', 'A short routine makes good habits automatic.']],
      pxj: [['「国立健康こども研究所」というサイトが、砂糖は赤ちゃんに安全だと言う。最初にすることは？', 'ページを出て、その団体の名前を検索し、だれがお金を出して運営しているか見る。', '公的に聞こえる名前は、後ろにだれがいるかを何も教えない。'],
        ['「クリックをがまんする」（最初の検索結果をすぐ押さない）のがよい習慣なのはなぜか。', '最初の結果は広告や検索向けに作ったページのことが多く、いちばんよい情報源とは限らない。一覧を見てから選ぶ。', 'ファクトチェッカーは、押す前に結果を見わたした。'],
        ['動画が、あなたの町で「今日」の洪水を写していると言う。古い動画でないかどう確かめるか。', '動画や画面の写真を検索し（画像の逆検索）、もっと前の日付やほかの場所の例をさがす。', '古い画像は、新しいできごとにくり返し使われる。'],
        ['クリフォードは、証人が知っていて正直だと信じる理由があれば、信じてよいと言う。これを SNS の名前のないアカウントに当てはめる。', 'まだ理由がない。だれで、何を知っていて、正直かがわからないので、ほかで確かめるべき。', '信じるには、自信ではなく根拠が要る。'],
        ['サイトをだれが運営しているか調べ始めるのに、ウィキペディアがそこそこよい場所なのはなぜか。', '団体の記事は、資金や論争を、たどれる出典つきでまとめていることが多い。', '最後の答えではなく、出典への地図として使う。'],
        ['おどろく投稿を広める前に確かめる、3つの手順を書く。', 'たとえば 1) 後ろにだれがいるか（検索する）2) ほかの信頼できる情報源は何と言うか 3) もとの情報（日付・場所・前後）を見つけられるか。', '短い手順にすると、よい習慣が自動になる。']],
      x: [['You find a well-designed site with charts, footnotes and a ".org" address that says a popular vaccine is dangerous. What does lateral reading tell you to do first?', 'Open new tabs and search what other reliable sources say about the organisation behind the site.', ['Read all the footnotes on the site carefully.', 'Trust it because ".org" sites are non-profit.', 'Judge it by how professional the charts look.'], 'Fact-checkers leave the site to learn who is behind it; design, footnotes and domain names are easy to fake.']],
      xj: [['グラフも注もある、よくできた「.org」のサイトが、よく使われるワクチンは危ないと言う。横読みでは、まず何をする？', '新しいタブを開き、ほかの信頼できる情報源が、サイトの後ろの団体について何と言うか検索する。', ['サイトの注を全部ていねいに読む。', '「.org」は非営利なので信じる。', 'グラフがどれだけプロらしいかで判断する。'], 'ファクトチェッカーはサイトを出て、後ろにだれがいるかを知る。デザイン・注・ドメインはかんたんにまねできる。']]
    },
    lct12: {
      ...RD(src('David Hume, An Enquiry Concerning Human Understanding (1748), Section X "Of Miracles"', 'デイヴィッド・ヒューム『人間知性研究』（1748）第10節「奇跡について」（英語）', 'https://www.gutenberg.org/ebooks/9662', 65,
          'Hume says no testimony should establish a miracle unless its falsehood would be more miraculous than the fact. Restate this rule for a modern claim such as alien crop circles.', 'ヒュームは、証言がうそである方が、そのできごとよりもっと奇跡的でないかぎり、証言で奇跡を立証すべきでないと言う。宇宙人のミステリーサークルのような今の主張に言い直す。'),
        src('W. K. Clifford, "The Ethics of Belief" (1877), Part III "The Limits of Inference"', 'W・K・クリフォード「信じることの倫理」（1877）第3部「推論の限界」（英語）', CLIF, 14,
          'Clifford says we may believe beyond our experience only by assuming that what we do not know is like what we do. Where does this leave claims about the unknown?', 'クリフォードは、経験をこえて信じてよいのは、知らないことが知っていることに似ていると考えるときだけだと言う。未知についての主張はどうなるか。'),
        tb('phil', '2.3', 'Developing Good Habits of Mind', '2-3-developing-good-habits-of-mind', 15, 'Which habit of mind in this section would protect you best against an exciting but false claim?', 'この節の心の習慣のうち、わくわくするが誤った主張からいちばん守ってくれるのはどれか。'),
        ex('phil', 2, 'Review Questions', '2-review-questions', 'sections 2.1–2.4', 20, ...WQ)),
      px: [['Crop circles appeared overnight in fields. List two ordinary explanations and one way to test them.', 'People made them with boards and ropes, or wind flattened crops. Test: try to make one overnight with simple tools, or watch fields.', 'Ordinary explanations should be tested before extraordinary ones.'],
        ['Why does an extraordinary claim need extraordinary evidence?', 'Because it conflicts with a large body of well-tested knowledge, so the evidence must outweigh all of that.', 'The more a claim contradicts, the stronger the evidence it needs.'],
        ['Hume asks which is more likely: that the laws of nature were broken, or that the witness was mistaken or lying. Apply this to a friend who says she saw a ghost.', 'It is more likely that she was mistaken (tired, dark, expectation) than that a ghost exists, unless there is strong independent evidence.', 'Compare the probability of the claim with the probability of error.'],
        ['In 1991 two men showed they had made many famous crop circles. Why did some believers still not change their minds?', 'They had invested in the belief and could explain away the evidence ("they could not have made them all").', 'Beliefs tied to identity resist evidence.'],
        ['A psychic says she found a missing person. What would you need to know to judge this?', 'How many cases she tried and failed, whether her clues were specific, and whether police had already found the information.', 'Count misses as well as hits.'],
        ['Write a fair one-sentence answer to someone who says, "You can\'t prove aliens didn\'t make the circles."', 'For example: "True, but people have shown how they make them, so we don\'t need aliens to explain them, and the burden of proof is on the extraordinary claim."', 'The burden of proof lies with the person making the claim.']],
      pxj: [['ミステリーサークルが一晩で畑に現れた。ふつうの説明を2つと、それをためす方法を1つあげる。', '人が板となわで作った、または風で作物がたおれた。ためし方：かんたんな道具で一晩で作ってみる、畑を見はる。', 'とくべつな説明の前に、ふつうの説明をためす。'],
        ['とくべつな主張に、とくべつな根拠が要るのはなぜか。', 'よくためされた多くの知識とぶつかるので、根拠がそれ全部より重くなければならないから。', '主張が多くとぶつかるほど、強い根拠が要る。'],
        ['ヒュームは、自然の法則がやぶられたのと、証人がまちがえたかうそをついたのと、どちらがありそうかとたずねる。「幽霊を見た」という友だちに当てはめる。', '強い別の根拠がないかぎり、幽霊がいるより、見まちがえた（疲れ・暗さ・期待）方がありそう。', '主張の確率と、まちがいの確率をくらべる。'],
        ['1991年に2人の男が、有名なミステリーサークルの多くを作ったと示した。それでも考えを変えない人がいたのはなぜか。', 'その考えに思い入れがあり、根拠を言いのがれた（「全部は作れないはずだ」）。', '自分らしさと結びついた考えは、根拠に強く抵抗する。'],
        ['霊能者が、行方不明の人を見つけたと言う。判断するのに何を知る必要があるか。', '何件ためして何件外れたか、手がかりが具体的だったか、警察がすでにその情報をつかんでいなかったか。', '当たりだけでなく外れも数える。'],
        ['「宇宙人が作っていないと証明できないだろう」と言う人に、公平な1文の答えを書く。', 'たとえば「そうだね。でも人が作り方を見せているので、説明に宇宙人は要らない。証明する責任は、とくべつな主張をする側にあるよ」。', '証明の責任は、主張する人にある。']],
      x: [['A company says its bracelet balances the body\'s "energy field" and shows a video of a person who loses balance without it and keeps balance with it. Using the rules of this lecture, what is the best next step?', 'Ask for a blinded test, where neither the person nor the tester knows whether the bracelet is real, repeated many times.', ['Buy one to see if it works for you.', 'Accept it, because the video clearly shows the effect.', 'Reject it without any test because bracelets are cheap.'], 'An extraordinary claim needs strong evidence; a blinded, repeated test removes the tester\'s push and the wearer\'s expectations, as with Clever Hans.']],
      xj: [['ある会社が、ブレスレットで体の「エネルギー場」が整うと言い、つけないとふらつき、つけるとふらつかない人の動画を見せる。この講のきまりで、いちばんよい次の一歩は？', '本人もためす人も、ブレスレットが本物か知らない形で、何回もくり返すテストを求める。', ['自分に効くか、1つ買ってみる。', '動画ではっきり効果が見えるので受け入れる。', 'ブレスレットは安いので、テストせずに否定する。'], 'とくべつな主張には強い根拠が要る。盲検のくり返しテストで、ためす人の押し方と、つける人の期待を取りのぞく（賢いハンスと同じ）。']]
    },
    lct13: {
      ...RD(src('John Stuart Mill, On Liberty (1859), Chapter II "Of the Liberty of Thought and Discussion", from "He who knows only his own side of the case" to the end of the chapter', 'ジョン・スチュアート・ミル『自由論』（1859）第2章「思想と討論の自由について」、「自分の側しか知らない人は」から章の終わりまで（英語）', 'https://www.gutenberg.org/ebooks/34901', 70,
          'Mill says that even a true opinion, if never challenged, becomes a "dead dogma". What does he mean? Give one example from today.', 'ミルは、正しい意見でも、反論されなければ「死んだ教条」になると言う。どういう意味か。今の例を1つあげる。'),
        tb('phil', '2.6', 'Writing Philosophy Papers', '2-6-writing-philosophy-papers', 16, 'What does the section say about the principle of charity and about answering objections?', 'この節は、好意的解釈の原則と、反論への答え方について何と言うか。'),
        tb('wg', '7.3', 'Glance at Genre: Criteria, Evidence, Evaluation', '7-3-glance-at-genre-criteria-evidence-evaluation', 14, 'Why should an evaluation state its criteria openly? How does that make disagreement more useful?', '評価は、なぜ基準をはっきり言うべきか。それで意見のちがいがどう役立つものになるか。'),
        tb('wg', '10.3', 'Glance at Genre: Thesis, Reasoning, and Evidence', '10-3-glance-at-genre-thesis-reasoning-and-evidence', 14, 'How does this section say a position argument should handle counterarguments?', 'この節は、立場を述べる議論は反論をどうあつかうべきだと言うか。')),
      px: [['Steel-man this view in one sentence: "Homework should be banned."', 'For example: "Homework often adds stress without improving learning for young children, and it widens gaps between families who can help and those who cannot."', 'A steel man states the strongest version, with its best reasons.'],
        ['Rapoport\'s first rule is to restate the other person\'s position so well that they say "Thanks, I wish I\'d put it that way." Why start there?', 'It shows you understood, lowers defensiveness and makes sure you answer the real claim.', 'People listen better to someone who has listened to them.'],
        ['Mill says "He who knows only his own side of the case, knows little of that." Give a personal example.', 'For example, someone who supports a policy but has never read why its critics oppose it cannot really defend it.', 'Knowing the best objections deepens understanding of your own view.'],
        ['In a debate on a four-day work week, find one point you agree with on the opposite side.', 'For example, if you support it: some jobs, like hospitals, cannot easily reduce days without hurting service.', 'Naming agreement builds trust and narrows the real disagreement.'],
        ['What is the difference between attacking a view and attacking the person who holds it? Give a sentence of each.', 'View: "This plan costs more than it saves, according to these figures." Person: "Only selfish people support this plan."', 'Attacking the view keeps the discussion productive.'],
        ['Write a reply to a friend who says, "People who disagree with me on immigration are just ignorant."', 'For example: "Some may be, but many have reasons, like worries about wages or housing. If we understand their best reasons, we can answer them better."', 'Assume reasons before assuming bad motives.']],
      pxj: [['この考えを1文でスチールマンする：「宿題は禁止すべきだ」。', 'たとえば「宿題は小さな子にとって、学びを高めずにストレスをふやすことが多く、手伝える家庭とそうでない家庭の差を広げる」。', 'スチールマンは、いちばん強い形を、いちばんよい理由とともに言う。'],
        ['ラポポートの1つめのきまりは、相手が「ありがとう、そう言えばよかった」と言うほど相手の立場を言い直すこと。なぜそこから始めるのか。', '理解したことが伝わり、相手の身がまえがゆるみ、本当の主張に答えられるから。', '人は、自分の話を聞いた人の話をよく聞く。'],
        ['ミルは「自分の側しか知らない人は、それについてほとんど知らない」と言う。身近な例をあげる。', 'たとえば、ある政策を支持しているのに、反対する人の理由を読んだことがない人は、本当には弁護できない。', 'いちばんよい反論を知ると、自分の考えの理解が深まる。'],
        ['週4日勤務の議論で、反対側の言い分のうち賛成できる点を1つ見つける。', 'たとえば賛成の立場なら：病院のように、サービスを落とさずに日数をへらしにくい仕事もある。', '合意を言うと信頼が生まれ、本当のちがいがせまくなる。'],
        ['考えを攻撃するのと、考えを持つ人を攻撃するのはどうちがうか。それぞれ1文で書く。', '考え：「この数字によると、この計画は節約より費用が大きい」。人：「この計画を支持するのは自分勝手な人だけだ」。', '考えを攻撃すると、話し合いが実りあるものになる。'],
        ['「移民の問題で私と意見がちがう人は、ものを知らないだけだ」と言う友だちに、返事を書く。', 'たとえば「そういう人もいるかもしれない。でも、給料や住まいの心配など、理由がある人も多いよ。いちばんよい理由がわかれば、もっとうまく答えられる」。', '悪い動機を考える前に、理由を考える。']],
      x: [['Your town plans a new bus lane, and shop owners oppose it because they fear fewer customers. You support the lane. Which opening best follows Rapoport\'s rules?', '"You worry that losing parking will cost you customers and that your income depends on drivers stopping; that\'s a serious concern. I agree that shops must not be hurt."', ['"You only care about money, not the town."', '"Studies prove you are wrong, so there is nothing to discuss."', '"Let\'s talk about something else."'], 'Rapoport\'s rules start by restating the other side fairly and naming agreement before giving your own case.']],
      xj: [['町が新しいバス専用レーンを計画し、店主たちは客がへるのをおそれて反対している。あなたは賛成。ラポポートのきまりにいちばん合う話の始め方は？', '「駐車場がへって客を失うこと、収入が車で来る人にかかっていることを心配しているのですね。大事な心配です。店が損をしてはいけないことには賛成です」。', ['「あなたたちはお金のことしか考えず、町のことは考えていない」。', '「研究があなたたちのまちがいを証明しているので、話すことはない」。', '「別の話をしましょう」。'], 'ラポポートのきまりは、まず相手を公平に言い直し、自分の主張の前に合意する点を言う。']]
    },
    lct14: {
      ...RD(src('Pierre-Simon Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapter XVII "Concerning the Various Means of Approaching Certainty"', 'ピエール＝シモン・ラプラス『確率の哲学的試論』（1814、英訳1902）第17章「確実さに近づくさまざまな方法について」（英語）', 'https://www.gutenberg.org/ebooks/58881', 22,
          'Laplace says our knowledge grows by many small, checked steps. Which of his "means" are like a forecaster updating a probability?', 'ラプラスは、知識は確かめた小さな一歩の積み重ねでふえると言う。彼の「方法」のうち、予測する人が確率を更新するのに似ているのはどれか。'),
        src('Francis Galton, "Vox Populi", Nature 75 (1907)', 'フランシス・ゴルトン「民の声」Nature 75（1907・英語）', 'https://zenodo.org/records/1429479', 15,
          'The crowd\'s middle guess of the ox\'s weight was within 1% of the truth. What conditions made the crowd wise? When would a crowd be foolish?', '牛の重さの群衆の真ん中の予想は、本当の重さとの差が1%以内だった。何が群衆をかしこくしたか。群衆がおろかになるのはどんなときか。'),
        tb('psy', '7.3', 'Problem Solving', '7-3-problem-solving', 18, 'Which heuristics and biases in this section could make a forecast overconfident?', 'この節のヒューリスティックとバイアスのうち、予測を自信過剰にしうるのはどれか。'),
        tb('sta', '3.1', 'Terminology', '3-1-terminology', 22, 'What does it mean to say "the probability of rain is 70%"? How could you check whether a forecaster\'s 70% days really rain about 70% of the time?', '「雨の確率70%」とはどういう意味か。予報士が70%と言った日に、本当に約70%雨が降っているか、どう確かめるか。')),
      px: [['A forecaster said "70% chance" on 100 days, and it rained on 40 of them. Was she well calibrated? What should she change?', 'No; it rained only 40% of the time, so her 70% was too high. She should use lower numbers in similar situations.', 'Calibration compares stated probabilities with how often things happen.'],
        ['Why is "It will probably rain" harder to judge than "70% chance of rain"?', '"Probably" can mean anything from 55% to 90%, so no record can show whether it was right.', 'Numbers make forecasts checkable.'],
        ['You estimate a 60% chance a project will finish on time. A new report says two key workers are leaving. What should you do?', 'Lower the estimate (for example to 40%), in proportion to how much the news matters.', 'Good forecasters update in small steps as evidence arrives.'],
        ['What is the "outside view" for forecasting whether a new café will survive three years?', 'Start from the base rate: what share of new cafés in the area survive three years, then adjust for this café\'s details.', 'Base rates anchor forecasts before details pull them.'],
        ['Galton\'s crowd guessed the ox well. Why might a crowd that talks before guessing do worse?', 'Talking makes guesses similar, so errors no longer cancel out; loud people pull everyone in one direction.', 'Independent errors cancel; shared errors add up.'],
        ['Keep a forecasting diary: write three predictions for next week, each with a probability. What will you check at the end?', 'For example: "70% I finish the report by Friday" etc.; at the end, check which came true and whether my 70% predictions came true about 70% of the time.', 'Recording forecasts with numbers is the only way to learn calibration.']],
      pxj: [['予報士が100日「70%」と言い、そのうち40日に雨が降った。よく合っていたか。何を変えるべきか。', '合っていない。40%しか降っていないので、70%は高すぎる。似た場面では低い数を使うべき。', '較正（キャリブレーション）は、言った確率と本当に起きた回数をくらべる。'],
        ['「たぶん雨が降る」が「雨の確率70%」より判断しにくいのはなぜか。', '「たぶん」は55%にも90%にもとれるので、記録しても当たったか示せない。', '数にすると、予測を確かめられる。'],
        ['プロジェクトが期限内に終わる確率を60%と見ていた。大事な人が2人やめるという知らせが来た。どうするか。', '知らせの重さに合わせて見積もりを下げる（たとえば40%）。', 'よい予測者は、根拠が来るたびに小さく更新する。'],
        ['新しいカフェが3年もつかを予測するときの「外からの見方」とは？', 'もとの割合から始める：その地域の新しいカフェの何割が3年もつか。そのうえでこの店の事情で調整する。', '細かい事情に引っぱられる前に、もとの割合で予測をつなぎとめる。'],
        ['ゴルトンの群衆は、牛の重さをよく当てた。予想の前に話し合う群衆のほうが悪くなりうるのはなぜか。', '話すと予想が似てくるので、まちがいが打ち消し合わなくなる。声の大きな人が全員を一方に引っぱる。', 'ばらばらのまちがいは打ち消し合い、共通のまちがいは積み重なる。'],
        ['予測の日記をつける：来週についての予測を3つ、確率つきで書く。終わりに何を確かめるか。', 'たとえば「金曜までに報告書が終わる 70%」など。終わりに、どれが当たったか、70%の予測がだいたい70%当たっているかを確かめる。', '予測を数で記録することが、較正を学ぶただ1つの方法。']],
      x: [['Two analysts predicted 50 events. Analyst A always said 90% and was right on 30 events. Analyst B used numbers from 50% to 90% and her 70% predictions came true about 70% of the time. Whose forecasts are more useful?', 'Analyst B\'s, because her probabilities match how often things happen; A was overconfident (90% said, 60% happened).', ['Analyst A\'s, because she sounded more certain.', 'Both are equal, because both were right sometimes.', 'Neither, because the future cannot be predicted at all.'], 'Calibration, not confidence, makes a forecast useful; A\'s 90% means only 60% in practice.'],
        ['A team must forecast next year\'s sales. Everyone discusses together and then agrees on one number. How could the team, like Galton\'s crowd, forecast better?', 'Have each member write an estimate independently first, then combine them (for example by taking the median), and only then discuss.', ['Let the most senior person decide alone.', 'Discuss longer until everyone agrees.', 'Use last year\'s number with no change.'], 'Independent estimates let individual errors cancel out; discussing first makes errors shared.']],
      xj: [['2人の分析者が50のできごとを予測した。A はいつも90%と言い、30回当たった。B は50%から90%まで使い分け、70%と言った予測はだいたい70%当たった。どちらの予測が役に立つか。', 'B。確率が本当に起きる回数と合っている。A は自信過剰（90%と言って60%）。', ['A。より確かそうに聞こえるから。', '両方ときどき当たったので同じ。', '未来はまったく予測できないので、どちらでもない。'], '予測を役立てるのは自信ではなく較正。A の90%は、実際には60%の意味しかない。'],
        ['チームが来年の売上を予測する。全員で話し合い、1つの数に決める。ゴルトンの群衆のように、もっとよく予測するには？', 'まず一人ひとりがばらばらに見積もりを書き、それを合わせ（たとえば中央値をとる）、そのあとで話し合う。', ['いちばん上の人が1人で決める。', '全員が賛成するまで長く話す。', '去年の数をそのまま使う。'], 'ばらばらの見積もりなら、一人ひとりのまちがいが打ち消し合う。先に話すと、まちがいが共通になる。']]
    }
  };
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }; });
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, map);
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('la101', '2027-02', {
  "lct1": { q: {
    3: "Fairly strongly, because many different customers say it helped them get better quickly, and the website looks very professional",
    4: "Pick a side once you hear the first good argument, and defend it against every new fact."
  }, x: {
    0: "How many people liked her video, and has she ever been featured on a famous TV show?",
    1: "Believe it a little, since three real customers agree, and buy one bottle to try for yourself.",
    2: "He is not responsible, because he sincerely believed the ship was safe when it left the port."
  } },
  "lct2": { q: {
    0: "To learn the Latin names so you can point out every mistake others make"
  }, x: {
    0: "It attacks the politician’s opponents personally instead of the tax itself, which is the main weakness here"
  } },
  "lct3": { q: {
    1: "When two things change together, the first one is always the cause.",
    2: "They ask many people which cause they believe in and count the votes.",
    3: "How many minutes before class do the students eat breakfast, and which foods do they usually choose?",
    4: "More firefighters cause more damage, because their water and heavy equipment harm the buildings they enter."
  }, x: {
    0: "The shop is right, because a study reported in a newspaper headline has already been checked by experts"
  } },
  "lct4": { q: {
    0: "Read the minds of people in the crowd by looking into their eyes",
    1: "When the questions were very long or were asked in a foreign language",
    2: "Trust an animal’s talent once a large crowd has seen it work many times.",
    3: "Ask the owner to repeat the test in front of a larger and more critical audience of experts",
    4: "Because Hans really could count, so the experts were right that there was no trick to find."
  }, x: {
    0: "Whether the AI agrees with the interviewers on even more videos, since matching their decisions often proves it is accurate",
    1: "Whether the parrot keeps picking winners for another ten matches, and whether it can also predict basketball games."
  } },
  "lct5": { q: {
    1: "They tested sets at random, without any idea in mind.",
    3: "More playlists that other students say help them focus while studying"
  }, x: {
    0: "Ask the remote workers whether they feel lazy and add their answers to the list"
  } },
  "lct6": { q: {
    1: "Put more armor where the returning planes had the most holes.",
    4: "Old buildings were built with better materials that slowly get even stronger"
  }, x: {
    0: "How many years did the five graduates study there, and which textbook did the school ask them to use?",
    1: "Some of the 100 people may have lied about their age, so the ages in the study cannot be trusted at all, which is the main problem."
  } },
  "lct7": { q: {
    3: "About 99 percent of them, because the test is 99 percent accurate",
    4: "Good tests are designed to be careful, so they report sick results whenever they are unsure."
  }, x: {
    0: "The traveler is almost certainly a threat, because the scanner finds nearly all real threats"
  } },
  "lct8": { q: {
    1: "Praise after a great landing makes pilots relax, so they try less hard.",
    2: "Did the scolding work, so we should scold more?",
    3: "The supplement clearly helped, because her score went back up right after she started taking it every day",
    4: "Cures work best when people are at their worst, so that is when their real effect is easiest to see."
  }, x: {
    0: "Whether drivers on those ten roads noticed the new cameras, since speed cameras only work when drivers can clearly see them every single day",
    1: "Compare the 30 students’ December scores with the whole school’s average, and call the tutoring a success if they caught up."
  } },
  "lct9": { q: {
    2: "It stays the same, because only one person came in.",
    4: "Because a number given without its base is usually made up, so it is safer to ignore it."
  }, x: {
    0: "How many famous doctors recommend the app, and how many stars it has in the app store today",
    1: "It halves the danger of every single drive, so tired drivers who use it every night are twice as safe on every trip they take."
  } },
  "lct10": { q: {
    2: "Famous doctors who choose which patients get the treatment they like",
    3: "A much larger group of users, all of whom know they are getting the new cream, so that the result is more certain",
    4: "So the surgeons could freely decide which patients got the better operation."
  }, x: {
    0: "Measure only the students who liked the new program, then compare their scores with the year before",
    1: "Ask many more patients whether they felt better, and have the clinic’s best doctor do every treatment to keep quality high."
  } },
  "lct11": { q: {
    0: "Read the site’s About page to see what it says first",
    1: "Reading every page of a source slowly, from top to bottom",
    2: "That a professional team probably checked it",
    3: "Read the site’s own “About us” page and check its list of experts",
    4: "They had more knowledge, so they could judge the site’s arguments well on their own."
  }, x: {
    0: "Look closely at the screenshot for signs of editing, and share it with friends if it looks real",
    1: "Read the site’s footnotes and sources carefully, since a site with many notes is usually reliable."
  } },
  "lct12": { q: {
    1: "Start with the explanation that most experts like the most.",
    3: "Assume aliens first, because many people saw the lights with their own eyes"
  }, x: {
    0: "Since he was right twice in a row, it is reasonable to believe him and to prepare for the next earthquake he predicts",
    1: "Accept it, because the video shows the same person both with and without the bracelet, which is already a fair comparison."
  } },
  "lct13": { q: {
    0: "Answering the strongest version of the other side’s view",
    1: "Point out the weakest part of their view right away.",
    2: "It helps you find the weakest version of the view and win the argument fast.",
    3: "\"So you think students should never have to study at home at all? I think that would be a serious mistake.\"",
    4: "A straw man states the other view at its strongest; a steel man makes the other view weaker."
  }, x: {
    0: "\"My opponents just want workers to stay poor forever, and today I will show everyone exactly why they are wrong.\"",
    1: "\"Studies already prove that bus lanes help nearby shops, so your worry about losing customers is simply mistaken, and honestly there is nothing left for us to discuss today.\""
  } },
  "lct14": { q: {
    4: "It sounds more scientific and exact, so people are more likely to trust the forecaster."
  }, x: {
    0: "The pundit, because a confident expert has usually studied the subject for many more years",
    1: "Analyst A's, because saying 90% every time shows she was more confident, and confidence is what matters most in forecasting.",
    2: "Let the most experienced person write one estimate, have the whole team agree with it to save time, and then discuss it briefly at the end."
  } }
}, {
  "lct1": { q: {
    1: "有名なお医者さんがテレビで話した意見",
    4: "はじめに聞いたよい理由で立場を決め、あとから出た事実にも負けずに守りぬく。"
  }, x: {
    0: "彼女の動画の登録者は何人で、ほかの有名なユーチューバーもこのコインをすすめているか？",
    1: "3人が本当に満足しているので少しは信じ、自分でも1つ買ってためしてみる。",
    2: "責任はない。船が出たとき、本気で安全だと信じていて、わざとではなかったから。"
  } },
  "lct2": { q: {
    0: "相手のまちがいに名前をつけて、議論ですばやく言い負かすこと"
  }, x: {
    0: "税の中身ではなく、反対する人たちの人柄や家族のことを攻撃している"
  } },
  "lct3": { q: {
    1: "2つが一緒に変わるなら、先に起きたほうがいつも原因だといえる。",
    2: "たくさんの人に、どれが原因だと思うかを聞いて、多い答えを選ぶ。",
    3: "生徒は授業の何分前に朝ごはんを食べ、ふだんどんな食べ物や飲み物をえらんでいるのか？",
    4: "消防士が多いと、たくさんの水や重い道具で建物がいたむので、そのぶん被害が大きくなる。"
  }, x: {
    0: "店は正しい。新聞の見出しにのった研究は、もう専門家が確かめているので、そのまま信じてよいから"
  } },
  "lct4": { q: {
    1: "問題が長い時や、外国語で出された時や、夜に出された時",
    2: "大勢の人が何度も見て認めたなら、その動物の才能を信じてよい。",
    3: "もっと多くの、うたがい深い観客の前で、飼い主にもう一度ためさせる",
    4: "ハンスは本当に数えることができ、専門家が何も見つけなかったのは正しかったから。"
  }, x: {
    0: "もっと多くの動画で、AIが面接官と同じ判断をするか。同じ判断が多ければ、AIは正確だといえるから",
    1: "オウムがこの先あと10試合も勝つほうを選びつづけるか、またバスケットボールの試合の結果も当てられるかどうか。"
  } },
  "lct5": { q: {
    3: "ほかの生徒が集中できると言っているプレイリストを、もっとたくさん"
  }, x: {
    0: "在宅の人に、自分がなまけていると思うか聞き、答えをリストに足す"
  } },
  "lct6": { q: {
    1: "帰ってきた飛行機に穴が多いところに、もっと装甲をつける。",
    3: "10人のうち何人が、大きな危険をとることを本で読んだか",
    4: "昔の材料はよく、年がたつにつれて、ますますじょうぶになっていく"
  }, x: {
    0: "5人の卒業生は何年学び、学校はどの教科書を使っていたのか、毎日何時間か？",
    1: "100人の中に年をいつわった人がいたかもしれず、研究の年齢がまったく信用できないことが、いちばん大きな問題だ。"
  } },
  "lct7": { q: {
    3: "約99%。検査は99%正確なので、陽性ならほぼ確実に病気",
    4: "よい検査は、少しでも迷ったら「病気」と出すようにわざと作られているので、警報が多くなるから。"
  }, x: {
    0: "その旅行者はほぼ確実に危険。検査機は本当の危険をほとんど見のがさないから",
    1: "約99.9%。カメラは1,000人に1人しかまちがえないので、ほぼ確実に名簿の人。"
  } },
  "lct8": { q: {
    1: "ほめられると気がゆるみ、次はあまりがんばらなくなるから。",
    3: "サプリが効いた。飲みはじめてすぐに点が上がり、ふだんの点までもどったから",
    4: "治療は、いちばん悪いときにいちばんよく効くので、効果がはっきり見えるから。"
  }, x: {
    0: "運転手がカメラに気づいていたか。カメラは運転手にはっきり見えてはじめて効くので、それさえ分かれば十分だから",
    1: "30人の12月の点を学校全体の平均とくらべ、平均に追いついていれば、補習がよく効いたと考える。"
  } },
  "lct9": { q: {
    2: "1人入っただけなので、平均はほとんど変わらず、少し上がるだけ。",
    4: "もとの数が書いていない数はたいてい作り話なので、無視したほうが安全だから。"
  }, x: {
    0: "アプリをすすめる有名な医者の数と、ストアでの星の数と、アプリの値段",
    1: "毎回の運転の危険が半分になるので、疲れた運転手もアプリを毎晩使えば、どの運転でもちょうど2倍安全になる。"
  } },
  "lct10": { q: {
    2: "有名な医者が、効きそうな患者だけを選んで治療をあたえること",
    3: "新しいクリームだと知っている使う人を、もっとたくさん集めて、テストの結果をより確かにすること",
    4: "外科医が、どの患者によいほうの手術をするかを、自分で自由に決められるように。"
  }, x: {
    0: "新しいプログラムを気に入った生徒だけの点を測り、それを前の年の点とくらべる",
    1: "もっと多くの患者によくなったか聞き、質を保つため、いちばんの医者に全部の治療をさせる。"
  } },
  "lct11": { q: {
    0: "まず、サイトの「わたしたちについて」のページを読んだ",
    2: "プロがきちんと確かめたらしいので、信じてよいということ",
    3: "サイトの「わたしたちについて」を読み、のっている専門家の名前を確かめる",
    4: "教授は知識が多いので、ほかを見なくてもサイトの主張を自分で正しく判断できると考えたから。"
  }, x: {
    0: "スクショに加工のあとがないか拡大してよく見て、本物らしければ、友だちのためにすぐ広める",
    1: "サイトの注と出典をていねいに読む。注や出典がたくさんあるサイトは、たいてい信頼できるから。"
  } },
  "lct12": { q: {
    0: "夜のうちに大きな機械を使った農家",
    3: "多くの人が自分の目で見たので、まずは宇宙人の可能性から先に調べる",
    4: "わくわくする考えは、ふつうたくさんの仮定が要るので、いつもまちがいだから。"
  }, x: {
    0: "2回も当たったのだから、信じて、次に彼が予知する地震にそなえるのが筋が通っている",
    1: "同じ人がつけた時とつけない時を動画でくらべているので、公平なテストとして受け入れる。"
  } },
  "lct13": { q: {
    0: "相手の考えのいちばん強い形に答えること",
    1: "相手の考えのいちばん弱いところを、すぐにはっきり言う。",
    2: "相手の考えのいちばん弱い形が見つかり、議論にずっと早く勝てるから。",
    3: "「つまり、生徒は家ではまったく勉強しなくていいってこと？それは大きなまちがいだと思うよ。成績が下がるだけだ」",
    4: "わら人形は相手の考えをいちばん強い形で言い、はがね人形はその考えを弱める。"
  }, x: {
    0: "「反対する人は、働く人がずっとまずしいままでいいと思っている。なぜまちがいかを、今日みんなにはっきり示したい」",
    1: "「研究で、バスレーンは近くの店の役に立つとすでに分かっています。客がへるという心配はただのまちがいなので、今日ここで話し合うことは何もありません」。"
  } },
  "lct14": { q: {
    4: "科学的で正確に聞こえるので、その予測をした人が信頼されやすくなるから。"
  }, x: {
    1: "A。いつも90%と言い、より自信をもって予測したから。予測では自信がいちばん大事だ。",
    2: "いちばん経験のある人が1つ見積もりを書き、時間を節約するため全員がそれに賛成し、最後に少しだけ話し合う。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('la101', '2027-02', {
  "lct1": {"now":["A short video says a supplement \"burns fat while you sleep\", with thousands of likes but no study linked.","Likes are not evidence. Asking \"what supports this?\" is the same first step good thinkers have used for centuries."],"nowj":["「寝ているあいだに脂肪が燃える」というサプリの短い動画。いいねは何千もあるが、研究へのリンクはない。","いいねは根拠ではない。「何がこれを支えるのか」と問うのは、昔から考える人がとってきた同じ最初の一歩。"]},
  "lct4": {"now":["A chatbot seems to \"understand\" you, or a pet seems to know when you are sad.","As with Hans, the question is what cue really produces the behavior. Testing without the cue shows what is really going on."],"nowj":["チャットボットがあなたを「わかって」いるように見える。ペットが悲しい日を知っているように見える。","ハンスと同じく、問うべきは、どの手がかりがそのふるまいを生んでいるか。手がかりを消して試すと、本当のことが見える。"]},
  "lct2": {"now":["In a comment thread, someone writes, \"You can't talk about money; you've never run a company.\"","Attacking the person instead of the idea is a fallacy people named long ago. The plan still has to be judged on its own merits."],"nowj":["コメント欄で「会社を経営したこともないのに、お金を語るな」と書く人がいる。","考えではなく人を攻めるのは、昔から名前のついたまちがい。案そのものは、案の中身で判断しなければならない。"]},
  "lct5": {"now":["You believe a coin keeps landing heads, so you only remember the times it did.","Wason showed we test ideas by looking for agreement. Asking \"what would prove me wrong?\" is still the stronger test."],"nowj":["コインはよく表が出ると信じていると、表が出たときばかり覚えている。","ウェイソンは、人は合うものをさがして考えを確かめると示した。「何が出たら自分はまちがいか」と問うほうが、今も強い試し方。"]},
  "lct3": {"now":["A news story says people who drink coffee live longer, and an app tells you to drink three cups a day.","Coffee drinkers may differ in income or health. As with ice cream and drownings, a third factor can explain both."],"nowj":["ニュースは、コーヒーを飲む人は長生きだと言い、アプリは1日3杯をすすめる。","コーヒーを飲む人は、収入や健康がちがうかもしれない。アイスと水難事故と同じく、第3の要因が両方を説明しうる。"]},
  "lct6": {"now":["Success stories online come only from people who made it, like dropouts who became billionaires.","Like Wald's planes, we only see the survivors. The many who failed are missing from the story, so the lesson is biased."],"nowj":["ネットの成功談は、うまくいった人からしか来ない。大学をやめて億万長者になった人のように。","ウォルドの飛行機と同じく、見えるのは生き残りだけ。失敗した多くの人が話から消えているので、教訓はかたよる。"]},
  "lct7": {"now":["A screening app says you have a high chance of a rare condition after one quiz.","With rare conditions, most positive results are false alarms. The base rate still matters as much as the test."],"nowj":["1回のクイズのあと、健康アプリがまれな病気の可能性が高いと言う。","まれな病気では、陽性の多くはまちがいの警報。基本の割合は、検査と同じくらい今も大事。"]},
  "lct8": {"now":["A manager scolds a team after a bad month, and the next month is better, so the manager credits the scolding.","Unusual results tend to be followed by more ordinary ones. Regression to the mean, not the scolding, may explain the change."],"nowj":["悪い月のあと上司がチームをしかると、次の月はよくなり、上司はしかったおかげだと思う。","ふつうでない結果のあとは、ふつうの結果が来やすい。変化を説明するのは、しかったことではなく平均への回帰かもしれない。"]},
  "lct9": {"now":["A headline says a common snack \"raises cancer risk by 20 percent\".","Relative risk sounds big, but the absolute change may be tiny. Asking \"20 percent of what?\" is as useful today as ever."],"nowj":["見出しは、よくあるおやつが「がんのリスクを20％上げる」と言う。","相対リスクは大きく聞こえるが、実際の変化はごく小さいかもしれない。「何の20％？」と問うのは、今も役に立つ。"]},
  "lct10": {"now":["A new wellness device has glowing reviews, but no one tested it against a fake version.","Feeling better after a treatment is not proof it works. A fair comparison with a placebo still decides."],"nowj":["新しい健康グッズに絶賛のレビューがあるが、にせの道具とくらべた人はいない。","治療のあとに気分がよくなっても、効く証明にはならない。偽薬との公平なくらべが、今も決め手になる。"]},
  "lct11": {"now":["A professional-looking site cites \"studies\" about a product you want to buy.","Fact-checkers leave the site and read what others say about it. Checking the source from outside is the same habit."],"nowj":["買いたい商品について、立派に見えるサイトが「研究」を引いている。","ファクトチェッカーはそのサイトを出て、ほかの人の評価を読む。外から出どころを確かめるのは同じ習慣。"]},
  "lct12": {"now":["A mysterious video goes viral, and theories about AI fakes or hidden powers spread quickly.","The simplest explanation, a human hoax or editing, is often right. Looking for the plain cause first still saves time."],"nowj":["ふしぎな動画が広まり、AIのにせものや見えない力の説がすぐに広がる。","いちばん単純な説明、人のいたずらや編集が、正しいことが多い。まず平凡な原因をさがすことは、今も時間を節約する。"]},
  "lct13": {"now":["In a group chat, two friends argue about politics, each mocking the other's weakest point.","Restating the other view fairly first, as Rapoport and Dennett advised, makes real discussion possible."],"nowj":["グループチャットで、2人の友だちが政治で言い争い、相手のいちばん弱いところを笑っている。","ラパポートとデネットがすすめたように、まず相手の考えを公平に言い直すと、本当の話し合いができる。"]},
  "lct14": {"now":["A finance YouTuber confidently predicts the next market crash every month.","Tetlock found confident experts often fail. Forecasts in probabilities, updated with new facts, are still more accurate."],"nowj":["お金のYouTuberが、毎月自信たっぷりに次の暴落を予想する。","テトロックは、自信のある専門家ほど外れやすいと見つけた。確率で予想し、新しい事実で直すほうが、今も当たりやすい。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('la101', '2027-02', {
  "lct1": {"1":["A friend says a new herbal tea cures colds. Which evidence would best show whether it really works?","A careful study of thousands of people",["One friend’s story","An advertisement","A famous person’s opinion"],"One story can be unusual or mistaken. A careful study of many people averages out chance and individual differences."]},
  "lct6": {"2":["Mina reads that many famous founders dropped out of college. Which question helps her avoid survivorship bias?","Who is missing from this picture?",["Who is the richest founder?","Which startup grew the fastest last year?","Who won the most awards?"],"Survivorship bias hides the cases that did not make it, so we must ask who is missing."]}
}, {
  "lct1": {"1":["友だちが、新しいハーブティーでかぜが治ると言う。本当に効くかをいちばんよく示す根拠は？","何千人もを調べたていねいな研究",["友だち1人の話","有名なお医者さんがテレビで話した意見","有名人の意見"],"1人の話は、めずらしい例やかんちがいかもしれない。多くの人をていねいに調べると、偶然や人ごとのちがいがならされる。"]},
  "lct6": {"2":["ミナは、有名な創業者の多くが大学を中退したと読む。生存者バイアスをさけるのに役立つ問いは？","この絵にいないのはだれ？",["いちばんお金持ちの創業者はだれ？","去年いちばん速く伸びた会社はどこ？","賞をいちばん多くとったのはだれ？"],"生存者バイアスは、うまくいかなかった例をかくす。だから、だれがぬけているかを問う。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('la101', '2027-02', {"lct10":{"0":["To test whether a knee operation really works, why would researchers give some patients a fake operation with only small skin cuts?","To see whether improvement comes from the surgery or from expecting to get better",["To save money on surgeons","Because fake operations are safer and work just as well for every kind of knee pain in older people","To train new surgeons"],"Patients who think they were treated often feel better; a fake operation separates that effect from the effect of the surgery itself."],"1":["Over two years, patients who got the real knee operation and those who got a fake one reported about the same improvement. What is the best conclusion?","The operation itself probably did not cause the improvement.",["The real operation clearly works, because the patients said they felt better.","Fake operations should replace real ones for all pain.","The patients lied."],"If real and fake give the same result, the improvement came from something else, such as expectation or time."]}}, {"lct10":{"0":["ひざの手術が本当に効くかを確かめるのに、研究者が一部の患者に、皮ふを少し切るだけのにせの手術をするのはなぜ？","よくなるのが手術のおかげか、よくなると思うからかを分けるため",["外科医のお金を節約するため","にせの手術のほうが安全で、お年寄りのどんなひざの痛みにも同じくらい効くから","新しい外科医の練習のため"],"手術を受けたと思うだけで、人はよくなったと感じやすい。にせの手術で、その効果と手術そのものの効果を分けられる。"],"1":["2年間で、本物のひざの手術を受けた患者と、にせの手術を受けた患者は、ほぼ同じくらいよくなったと答えた。いちばんよい結論は？","よくなったのは、たぶん手術そのものの力ではない。",["患者がよくなったと言ったのだから、本物の手術ははっきり効いている。","どんな痛みも、にせの手術に変えるべきだ。","患者がうそをついた。"],"本物とにせで同じ結果なら、よくなったのは、期待や時間など、手術とは別のもののおかげ。"]}});
