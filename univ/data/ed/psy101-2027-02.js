/* PSY 101 心理学入門 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」（ひびき「クオリティを９５％まで上げよう」「全科目を検討」）。
   1月版（psy101-2027-01.js）に足すもの（学習目標と80の合格線は同じ。本文も同じ）：
   ・講の課題（METHOD.md「講の課題：原典・教科書・練習問題」）：各講に 📜 原典（Classics in the History of Psychology・Wikisource・Project Gutenberg）と
     📘 教科書（OpenStax Psychology 2e、CC BY）の読み物、読むときの問い、書いてから答えを見る練習問題6問（1問8分）。URL は 2026-12-12 に開いて題を確かめた。
     分は語数からの見積もり（教科書 約130語/分、原典 約110語/分）。原典は英語。
   ・期末だけの初見の問いを各講にもう1つ（lps1・lps14 は2つ）＝ 1月版とあわせて30。期末は30問（TW_EDS）。 */
(() => {
  const ID = 'psy101', ED = '2027-02', PM = 8;
  const OS = 'https://openstax.org/books/psychology-2e/pages/', PC = 'https://psychclassics.yorku.ca/';
  const D = {
    lps1: {
      rd: [['William James, The Principles of Psychology (1890), Chapter 1 "The Scope of Psychology"', PC + 'James/Principles/prin1.htm', 36, 'James says psychology studies mental life together with its conditions in the body. Which example does he use to show that a mind pursues goals by different means?', 'src'],
        ['OpenStax Psychology 2e, 1.1 What Is Psychology?', OS + '1-1-what-is-psychology', 10, 'What does the word "psychology" come from, and what does the science study today?', 'tb'],
        ['OpenStax Psychology 2e, 1.2 History of Psychology', OS + '1-2-history-of-psychology', 35, 'How did Wundt, James and later schools (behaviourism, the cognitive revolution) differ in what they thought psychology should study?', 'tb'],
        ['OpenStax Psychology 2e, 2.1 Why Is Research Important?', OS + '2-1-why-is-research-important', 27, 'What is the difference between a hypothesis and a theory, and why must a hypothesis be falsifiable?', 'tb'],
        ['OpenStax Psychology 2e, 2.3 Analyzing Findings', OS + '2-3-analyzing-findings', 47, 'Why does a correlation not show cause and effect? Give the "ice cream and crime" kind of example in your own words.', 'tb']],
      rdj: [['ウィリアム・ジェームズ『心理学原理』（1890）第1章「心理学の範囲」（英語）', PC + 'James/Principles/prin1.htm', 36, 'ジェームズは、心理学は心の働きと、それを支える体の条件をいっしょに調べると言う。心が「目的を、ちがう手段で追う」ことを示すのに、どんな例を使っているか。', 'src'],
        ['OpenStax『Psychology 2e』1.1 心理学とは何か（英語）', OS + '1-1-what-is-psychology', 10, '「心理学」という言葉はどこから来たか。いまの心理学は何を調べる学問か。', 'tb'],
        ['OpenStax『Psychology 2e』1.2 心理学の歴史（英語）', OS + '1-2-history-of-psychology', 35, 'ヴント、ジェームズ、そのあとの学派（行動主義・認知革命）は、心理学が何を調べるべきかについてどうちがったか。', 'tb'],
        ['OpenStax『Psychology 2e』2.1 なぜ研究が大事か（英語）', OS + '2-1-why-is-research-important', 27, '仮説と理論はどうちがうか。仮説はなぜ「まちがいだと示せる形」でなければならないか。', 'tb'],
        ['OpenStax『Psychology 2e』2.3 結果を分析する（英語）', OS + '2-3-analyzing-findings', 47, '相関があっても、なぜ原因と結果とは言えないのか。「アイスが売れる日は犯罪も多い」のような例を自分の言葉で。', 'tb']],
      px: [['Write the claim "we use only 10% of our brain" as a hypothesis that a study could prove wrong.', 'For example: "If we scan the brains of people doing everyday tasks, more than 10% of the brain will be active." Scans show activity across most of the brain, so the claim fails.', 'A scientific hypothesis must make a prediction that observations could contradict.'],
        ['A news story says: "Students who eat breakfast get better grades." Name one other factor that could explain this.', 'For example, family income or sleep: families with more time and money may provide both breakfast and study support.', 'A third variable can cause both things, so a correlation alone does not show that breakfast raises grades.'],
        ['What kind of study would show whether breakfast causes better grades?', 'An experiment: randomly assign students to eat or skip breakfast for a period, keep other things the same, and compare grades or test scores.', 'Random assignment spreads other factors evenly, so a difference can be traced to the breakfast.'],
        ['Your friend says, "My grandfather smoked and lived to 95, so smoking is not harmful." What would you answer using the idea of tendencies?', 'One case does not overturn a tendency: on average smokers die earlier, even though some smokers live long.', 'Findings describe what happens across many people, not a guarantee for each person.'],
        ['Give one question about the mind that psychology could test and one that it could not test.', 'Testable: "Does sleeping 8 hours improve memory for new words?" Not testable as science: "Is it good to be kind?" (a question of values).', 'Science tests claims that make observable predictions; value questions belong to ethics.'],
        ['Why do psychologists publish their methods in detail?', 'So that other researchers can repeat the study and check whether the result holds.', 'Replication is how science catches mistakes and chance results.']],
      pxj: [['「人は脳の10%しか使っていない」を、研究でまちがいだと示せる仮説の形に書きかえる。', 'たとえば「ふだんの作業をしている人の脳を画像で見ると、10%より多くの場所が働いている」。画像では脳の大部分が働くので、この説は成り立たない。', '科学の仮説は、観察で否定されうる予測をふくまなければならない。'],
        ['ニュースに「朝ごはんを食べる学生は成績がよい」とある。ほかに説明できる要因を1つあげる。', 'たとえば家の収入や睡眠。時間とお金に余裕のある家は、朝ごはんも勉強の支えも用意しやすい。', '第3の要因が両方を起こすことがあるので、相関だけでは朝ごはんが成績を上げるとは言えない。'],
        ['朝ごはんが成績を上げるかを確かめるには、どんな研究をすればよいか。', '実験。学生をくじで「食べる」「食べない」に分け、ほかの条件をそろえて、成績やテストをくらべる。', 'くじで分けるとほかの要因が平均してちらばるので、ちがいを朝ごはんに結びつけられる。'],
        ['友だちが「祖父はたばこを吸って95歳まで生きた。だからたばこは害がない」と言う。「傾向」の考えでどう答えるか。', '1人の例で傾向はくずれない。平均すると喫煙者は早く亡くなるが、長生きする人もいる。', '発見は多くの人で起こることを表し、一人ひとりへの保証ではない。'],
        ['心について、心理学で確かめられる問いと、確かめられない問いを1つずつ書く。', '確かめられる：「8時間眠ると新しい単語をよく覚えられるか」。科学では確かめられない：「親切はよいことか」（価値の問い）。', '科学は観察できる予測を持つ主張を調べる。価値の問いは倫理学の領分。'],
        ['心理学者はなぜ方法をくわしく発表するのか。', 'ほかの研究者が同じ研究をくり返し、結果が成り立つか確かめられるように。', 'くり返し（再現）によって、科学はまちがいや偶然の結果を見つける。']],
      x: [['A company says its brain-training app works because users who play it every day score higher on memory tests than users who play once a week. What is the best first question to ask?', 'Were people randomly assigned to play daily or weekly, or did they choose?', ['How many people downloaded the app?', 'Is the app easy to use?', 'Did the company use brain scans?'], 'If people chose, more motivated or sharper people may play daily, so the difference may not come from the app.'],
        ['A psychologist finds that, on average, people remember lists better in the morning. Your teacher schedules a memory test at 4 pm. What can you correctly conclude about yourself?', 'Nothing certain: the finding is a tendency, and your own best time may differ.', ['You will surely do worse at 4 pm.', 'The finding is wrong because you feel fine at 4 pm.', 'Afternoon tests should be banned.'], 'Average findings describe groups; an individual can differ from the average.']],
      xj: [['ある会社が「毎日使う人は週1回の人より記憶テストの点が高いので、脳トレアプリは効く」と言う。最初にきくべきいちばんよい問いは？', '毎日と週1回は、くじで分けたのか、本人が選んだのか？', ['何人がダウンロードしたか？', 'アプリは使いやすいか？', '会社は脳の画像を使ったか？'], '本人が選んだなら、やる気がある人や記憶のよい人ほど毎日使うかもしれず、差はアプリのせいとは言えない。'],
        ['ある心理学者が「平均すると、人は朝のほうがリストをよく覚える」と見つけた。先生が記憶テストを午後4時に入れた。自分について正しく言えることは？', '確かなことは言えない。発見は傾向で、自分にいちばんよい時間はちがうかもしれない。', ['午後4時ならかならず点が下がる。', '自分は午後4時でも元気なので、この発見はまちがい。', '午後のテストは禁止すべきだ。'], '平均の発見は集団のことを表す。一人ひとりは平均とちがいうる。']]
    },
    lps4: {
      rd: [['John M. Harlow, "Recovery from the Passage of an Iron Bar through the Head" (1868)', 'https://en.wikisource.org/wiki/Recovery_from_the_Passage_of_an_Iron_Bar_through_the_Head', 50, 'Harlow writes that Gage was "no longer Gage". Which changes in his behaviour does he list, and which abilities stayed the same?', 'src'],
        ['OpenStax Psychology 2e, 3.2 Cells of the Nervous System', OS + '3-2-cells-of-the-nervous-system', 24, 'How does a neuron send a signal to the next one?', 'tb'],
        ['OpenStax Psychology 2e, 3.4 The Brain and Spinal Cord', OS + '3-4-the-brain-and-spinal-cord', 40, 'What does the frontal lobe (prefrontal cortex) do, and how does Gage\'s case fit?', 'tb']],
      rdj: [['ジョン・M・ハーロウ「鉄の棒が頭を通ったあとの回復」（1868・英語）', 'https://en.wikisource.org/wiki/Recovery_from_the_Passage_of_an_Iron_Bar_through_the_Head', 50, 'ハーロウは、ゲージは「もはやゲージではない」と書く。ふるまいのどんな変化をあげ、どんな力は変わらなかったか。', 'src'],
        ['OpenStax『Psychology 2e』3.2 神経系の細胞（英語）', OS + '3-2-cells-of-the-nervous-system', 24, 'ニューロンは次のニューロンにどうやって信号を送るか。', 'tb'],
        ['OpenStax『Psychology 2e』3.4 脳と脊髄（英語）', OS + '3-4-the-brain-and-spinal-cord', 40, '前頭葉（前頭前野）は何をしているか。ゲージの例はそれとどう合うか。', 'tb']],
      px: [['Gage could still walk, talk and remember. Why is that evidence that the brain has specialised regions?', 'Damage to one area changed planning and self-control but left movement, speech and memory working, so those abilities must depend on other areas.', 'If the whole brain did everything equally, any damage would weaken every ability a little.'],
        ['Why is one famous case like Gage weaker evidence than a study of many patients?', 'One case may be unusual, and the reports about Gage were written by few people and later exaggerated; many cases show whether the pattern repeats.', 'Single cases suggest ideas; patterns across many people test them.'],
        ['Name one modern tool that lets scientists see which brain areas work during a task, and say what it measures.', 'fMRI: it measures changes in blood oxygen, which rise where neurons are more active.', 'Modern imaging lets researchers study healthy brains, not only damaged ones.'],
        ['Explain "plasticity" with an example from everyday life.', 'Plasticity is the brain changing its connections with experience, e.g. a person learning the piano develops stronger links in areas for finger movement and hearing.', 'The brain is not fixed; practice reshapes it.'],
        ['After a stroke damages one side of the brain, a patient cannot move the opposite hand. Why the opposite side?', 'Each hemisphere mostly controls the opposite side of the body.', 'Motor pathways cross over, so the left brain moves the right hand and vice versa.'],
        ['A friend says, "Smart people use the frontal lobe; others use the back of the brain." What is wrong with this?', 'All healthy people use all lobes; different regions do different jobs that work together.', 'Specialisation means division of labour, not ranking of people.']],
      pxj: [['ゲージは歩く・話す・覚えることはできた。これがなぜ「脳には役割の分かれた場所がある」証拠になるのか。', '1か所のけがで計画や自制は変わったが、動き・言葉・記憶は残ったので、それらはほかの場所にたよっているはず。', '脳全体が同じように何でもしているなら、どこのけがでも全部の力が少しずつ弱るはず。'],
        ['ゲージのような有名な1例が、多くの患者を調べた研究より弱い証拠なのはなぜか。', '1例は特別かもしれず、ゲージの記録は少ない人が書き、のちに大げさになった。多くの例で同じ形がくり返すかを見る必要がある。', '1例は考えのヒントになり、多くの人での形がそれを確かめる。'],
        ['作業中にどの脳の場所が働くかを見られる、いまの道具を1つあげ、何を測るかを書く。', 'fMRI。血液の酸素の変化を測る。ニューロンがよく働く場所で増える。', 'いまの画像の道具なら、けがのない脳も調べられる。'],
        ['「可塑性」を、ふだんの生活の例で説明する。', '可塑性とは、経験で脳のつながりが変わること。たとえばピアノを習う人は、指の動きや聞く場所のつながりが強くなる。', '脳は固定されていない。練習が脳を作りかえる。'],
        ['脳卒中で脳の片側が傷つくと、反対側の手が動かなくなる。なぜ反対側なのか。', 'それぞれの半球は、おもに体の反対側を動かすから。', '運動の道すじは交差するので、左の脳が右手を、右の脳が左手を動かす。'],
        ['友だちが「頭のいい人は前頭葉を使い、ほかの人は脳の後ろを使う」と言う。どこがまちがいか。', '健康な人はみなすべての葉を使う。場所ごとに仕事がちがい、いっしょに働く。', '役割分担は仕事の分け方で、人の順位ではない。']],
      x: [['A patient after a car accident can describe a plan to save money in detail but keeps spending all his pay on impulse. Which brain region would doctors most likely check first?', 'The frontal lobe (prefrontal cortex)', ['The occipital lobe', 'The spinal cord', 'The ears'], 'Knowing the plan but failing to control impulses matches damage to the region for self-control, as with Gage.']],
      xj: [['交通事故のあとの患者が、お金をためる計画はくわしく説明できるのに、給料を衝動ですべて使ってしまう。医師がまず調べそうな脳の場所は？', '前頭葉（前頭前野）', ['後頭葉', '脊髄', '耳'], '計画はわかるのに衝動をおさえられないのは、ゲージと同じく自制の場所の損傷と合う。']]
    },
    lps5: {
      rd: [['Max Wertheimer, "Laws of Organization in Perceptual Forms" (1923)', PC + 'Wertheimer/Forms/forms.htm', 46, 'Wertheimer shows rows of dots and lines. Why do we see groups instead of separate dots? Name two of his laws.', 'src'],
        ['OpenStax Psychology 2e, 5.2 Waves and Wavelengths', OS + '5-2-waves-and-wavelengths', 12, 'What is the relation between the wavelength of light and the colour we see?', 'tb'],
        ['OpenStax Psychology 2e, 5.3 Vision', OS + '5-3-vision', 28, 'Explain the trichromatic theory and the opponent-process theory of colour vision.', 'tb'],
        ['OpenStax Psychology 2e, 5.6 Gestalt Principles of Perception', OS + '5-6-gestalt-principles-of-perception', 11, 'What is a "perceptual set", and how can expectations change what we see?', 'tb']],
      rdj: [['マックス・ヴェルトハイマー「知覚の形の体制化の法則」（1923・英語）', PC + 'Wertheimer/Forms/forms.htm', 46, 'ヴェルトハイマーは点や線の並びを見せる。なぜばらばらの点でなく「まとまり」が見えるのか。法則を2つあげる。', 'src'],
        ['OpenStax『Psychology 2e』5.2 波と波長（英語）', OS + '5-2-waves-and-wavelengths', 12, '光の波長と、見える色はどんな関係か。', 'tb'],
        ['OpenStax『Psychology 2e』5.3 視覚（英語）', OS + '5-3-vision', 28, '色の見え方の「三色説」と「反対色説」を説明する。', 'tb'],
        ['OpenStax『Psychology 2e』5.6 知覚のゲシュタルト原理（英語）', OS + '5-6-gestalt-principles-of-perception', 11, '「知覚の構え」とは何か。期待は見えるものをどう変えるか。', 'tb']],
      px: [['Why did people disagree about the colour of the dress while looking at the same photo?', 'Their brains made different guesses about the light: those who assumed a blue shadow "removed" the blue and saw white-gold; those who assumed yellow light saw blue-black.', 'Colour seen is the brain\'s estimate of the surface after correcting for the assumed light.'],
        ['A white sheet of paper looks white both in sunlight and under a yellow lamp. What is this ability called and why is it useful?', 'Colour constancy: the brain corrects for the light so objects keep a stable colour.', 'Without it, the colour of fruit or faces would seem to change with every lamp.'],
        ['Give an everyday example of the Gestalt law of proximity.', 'Words on a page: letters close together are seen as one word, and spaces separate words.', 'Things near each other are grouped together.'],
        ['You read "THE CAT" where the H and the A are drawn as the same shape. How do you read both letters correctly?', 'Context: the surrounding letters lead the brain to read the shape as H in THE and as A in CAT.', 'Top-down processing uses expectations to interpret ambiguous input.'],
        ['Explain the difference between sensation and perception with the dress example.', 'Sensation: the same light from the photo reaches everyone\'s eyes. Perception: each brain interprets it, so people see different colours.', 'Sensation is input; perception is interpretation.'],
        ['Why is "the brain makes a best guess" a better description of perception than "the eye is a camera"?', 'Because what we see depends on assumptions, context and experience, not only on the light; a camera records, the brain interprets.', 'Illusions show that perception adds information that is not in the image.']],
      pxj: [['同じ写真を見ているのに、なぜドレスの色について意見が分かれたのか。', '光についての脳の推測がちがったから。青い影を想定した人は青を「差し引いて」白と金に、黄色い光を想定した人は青と黒に見た。', '見える色は、想定した光を差し引いたあとの、表面の色についての脳の見積もり。'],
        ['白い紙は日光でも黄色い電灯でも白く見える。この力を何と言い、なぜ役に立つか。', '色の恒常性。脳が光を差し引くので、物の色が安定して見える。', 'これがなければ、果物や顔の色が電灯ごとに変わって見えてしまう。'],
        ['ゲシュタルトの「近接の法則」の、ふだんの例を1つあげる。', 'ページの文字。近い文字は1つの語に見え、すきまが語を分ける。', '近くにあるものはひとまとまりに見える。'],
        ['「THE CAT」の H と A が同じ形で書かれている。なぜ両方を正しく読めるのか。', '文脈。まわりの文字から、脳は THE の中では H、CAT の中では A と読む。', 'トップダウン処理は、期待を使ってあいまいな入力を読みとく。'],
        ['感覚と知覚のちがいを、ドレスの例で説明する。', '感覚：写真からの同じ光がみんなの目に届く。知覚：それぞれの脳が読みとくので、ちがう色に見える。', '感覚は入力、知覚は読みとき。'],
        ['知覚を「目はカメラ」より「脳のいちばんよい推測」と言うほうがよいのはなぜか。', '見えるものは光だけでなく、想定・文脈・経験で決まるから。カメラは記録し、脳は読みとく。', '錯視は、知覚が画像にない情報を足していることを示す。']],
      x: [['In a dim restaurant lit by orange lamps, a friend\'s grey jacket looks grey to you, but a photo you take of it looks orange. What explains the difference?', 'Your brain corrects for the orange light (colour constancy); the camera records the light as it is.', ['The camera lens is broken.', 'Your eyes cannot see orange.', 'Jackets change colour in photos.'], 'Perception subtracts the assumed light; a camera does not make that guess.']],
      xj: [['オレンジ色の電灯のうす暗い店で、友だちの灰色の上着は灰色に見えるのに、撮った写真ではオレンジに写る。このちがいを説明するのは？', '脳はオレンジの光を差し引くが（色の恒常性）、カメラは光をそのまま記録するから。', ['カメラのレンズがこわれている。', '目はオレンジを見られない。', '上着は写真で色が変わる。'], '知覚は想定した光を差し引くが、カメラはその推測をしない。']]
    },
    lps6: {
      rd: [['William James, The Principles of Psychology (1890), Chapter 11 "Attention" (from the beginning to the end of "The Effects of Attention")', PC + 'James/Principles/prin11.htm', 101, 'James writes that "my experience is what I agree to attend to." What does he mean, and how many things does he think we can attend to at once?', 'src'],
        ['OpenStax Psychology 2e, 5.1 Sensation versus Perception', OS + '5-1-sensation-versus-perception', 20, 'What is inattentional blindness? Describe the study the book mentions.', 'tb']],
      rdj: [['ウィリアム・ジェームズ『心理学原理』（1890）第11章「注意」（はじめから「注意の効果」の節の終わりまで・英語）', PC + 'James/Principles/prin11.htm', 101, 'ジェームズは「私の経験とは、私が注意すると決めたもの」と書く。どういう意味か。人は一度にいくつのことに注意できると考えているか。', 'src'],
        ['OpenStax『Psychology 2e』5.1 感覚と知覚（英語）', OS + '5-1-sensation-versus-perception', 20, '非注意性盲目とは何か。本にある研究を説明する。', 'tb']],
      px: [['Why did about half of the viewers miss the gorilla?', 'They were counting passes, so attention was focused on the players in white; things outside that focus, even a gorilla, were not noticed.', 'Attention selects; what is not selected often does not reach awareness.'],
        ['Explain why talking on a hands-free phone can still be dangerous while driving.', 'The problem is attention, not hands: the conversation uses attention, so drivers miss things in plain view.', 'Inattentional blindness happens when attention is busy, even if the eyes are on the road.'],
        ['A shop moves its sale sign to a place where shoppers are busy looking for their size. Predict what happens.', 'Many shoppers will not notice the sign because their attention is on finding their size.', 'Busy attention leaves unexpected things unseen.'],
        ['What is the difference between "looking" and "seeing" in this lecture?', 'Looking is where the eyes point; seeing is what attention selects and brings to awareness.', 'The gorilla was in front of the eyes but not attended.'],
        ['Give one way a lifeguard or a nurse could reduce inattentional blindness at work.', 'Use checklists or scheduled scans of the whole area, and take breaks to avoid fatigue.', 'Planned scanning moves attention to places it would otherwise skip.'],
        ['Why is "I would have noticed the gorilla" a risky belief?', 'Most people think so, but half of the viewers missed it; overconfidence makes us trust our attention too much.', 'We are unaware of what we miss, so we overestimate what we notice.']],
      pxj: [['なぜ見た人の約半分がゴリラを見落としたのか。', 'パスを数えていて、白い服の選手に注意を向けていたから。その外のものは、ゴリラでも気づかれなかった。', '注意は選ぶ。選ばれなかったものは、しばしば気づきに届かない。'],
        ['運転中のハンズフリー通話がなぜまだ危ないのか説明する。', '問題は手ではなく注意。会話が注意を使うので、目の前のものを見落とす。', '目が道路に向いていても、注意が忙しいと非注意性盲目が起こる。'],
        ['店が「セール」の看板を、客がサイズをさがしている場所に移した。何が起こるか予想する。', '多くの客は看板に気づかない。注意がサイズさがしに向いているから。', '注意が忙しいと、思いがけないものは見えないまま。'],
        ['この講での「見る（目を向ける）」と「見える（気づく）」のちがいは？', '目を向けるのは目の向き。見えるのは、注意が選んで気づきに届けたもの。', 'ゴリラは目の前にあったが、注意されなかった。'],
        ['監視員や看護師が、仕事で非注意性盲目を減らす方法を1つあげる。', 'チェックリストや、決まった時間に場所全体を見わたすこと。つかれないよう休む。', '計画して見わたすと、ふだん飛ばす場所にも注意が向く。'],
        ['「自分ならゴリラに気づいた」と思うのが危ないのはなぜか。', 'ほとんどの人がそう思うが、半分は見落とした。自信が強すぎると、自分の注意を信じすぎる。', '見落としたものには気づけないので、気づく力を大きく見積もる。']],
      x: [['A radiologist searching scans for small lung nodules is shown a scan with a large picture of a gorilla inserted. Based on this lecture, what is most likely?', 'Many radiologists miss the gorilla because their attention is set on small nodules.', ['All radiologists see it because they are experts.', 'Nobody sees it because scans are black and white.', 'They see it only if it moves fast.'], 'Even experts show inattentional blindness for unexpected things outside their search.']],
      xj: [['肺の小さな影をさがしている放射線科医に、大きなゴリラの絵を入れた画像を見せる。この講から、いちばん起こりそうなのは？', '多くの医師がゴリラを見落とす。注意が小さな影に向いているから。', ['専門家なので全員が気づく。', '画像は白黒なのでだれも気づかない。', '速く動くときだけ気づく。'], '専門家でも、さがしているものの外の思いがけないものには非注意性盲目が起こる。']]
    },
    lps2: {
      rd: [['Hermann Ebbinghaus, Memory (1885), Chapter 7 "Retention and Obliviscence as a Function of the Time"', PC + 'Ebbinghaus/memory7.htm', 37, 'How did Ebbinghaus measure forgetting with "savings"? How much was saved after one hour, one day and one month?', 'src'],
        ['OpenStax Psychology 2e, 8.1 How Memory Functions', OS + '8-1-how-memory-functions', 36, 'Describe encoding, storage and retrieval, and the three stages of the Atkinson–Shiffrin model.', 'tb'],
        ['OpenStax Psychology 2e, 8.2 Parts of the Brain Involved with Memory', OS + '8-2-parts-of-the-brain-involved-with-memory', 18, 'What does the hippocampus do in memory?', 'tb'],
        ['OpenStax Psychology 2e, 8.4 Ways to Enhance Memory', OS + '8-4-ways-to-enhance-memory', 16, 'Which memory-enhancing strategies does the book suggest, and which ones match this lecture?', 'tb']],
      rdj: [['ヘルマン・エビングハウス『記憶について』（1885）第7章「時間による保持と忘却」（英語）', PC + 'Ebbinghaus/memory7.htm', 37, 'エビングハウスは「節約」で忘れ方をどう測ったか。1時間後・1日後・1か月後にどれだけ節約されたか。', 'src'],
        ['OpenStax『Psychology 2e』8.1 記憶のしくみ（英語）', OS + '8-1-how-memory-functions', 36, '符号化・貯蔵・検索と、アトキンソン＝シフリンのモデルの3段階を説明する。', 'tb'],
        ['OpenStax『Psychology 2e』8.2 記憶にかかわる脳の場所（英語）', OS + '8-2-parts-of-the-brain-involved-with-memory', 18, '海馬は記憶で何をしているか。', 'tb'],
        ['OpenStax『Psychology 2e』8.4 記憶をよくする方法（英語）', OS + '8-4-ways-to-enhance-memory', 16, '本はどんな方法をすすめているか。この講と合うものはどれか。', 'tb']],
      px: [['You forgot where you put your keys. At which stage of memory did the failure most likely happen, and why?', 'Encoding: you put them down while thinking of something else, so the place was never stored well.', 'Without attention at the moment, information is not encoded.'],
        ['Why does testing yourself work better than rereading?', 'Retrieving the answer strengthens the memory and shows what you do not know; rereading feels easy but builds little.', 'The testing effect: retrieval practice makes memories last.'],
        ['Plan a two-week review schedule for 50 new words using spacing.', 'For example, study on day 1, then review on days 2, 4, 7 and 14, testing yourself each time.', 'Spaced reviews just before forgetting give longer-lasting memory than one long session.'],
        ['Short-term memory holds about how many items, and how can "chunking" help remember a phone number?', 'About 7 (plus or minus 2) items; grouping 01012345678 into 010-1234-5678 turns 11 digits into 3 chunks.', 'Chunking makes more information fit into a limited store.'],
        ['Why might you remember a word better if you think about its meaning than if you count its letters?', 'Thinking about meaning is deeper processing, which links the word to what you already know.', 'Levels of processing: deeper encoding gives better recall.'],
        ['A student studies all night before an exam. Give two reasons from memory research why this is a poor plan.', 'Massed study is forgotten faster than spaced study, and sleep helps consolidate memories, so losing sleep weakens them.', 'Spacing and sleep both support long-term memory.']],
      pxj: [['かぎをどこに置いたか忘れた。記憶のどの段階で失敗した可能性が高いか、理由とともに書く。', '符号化。ほかのことを考えながら置いたので、場所がよく貯蔵されなかった。', 'その瞬間に注意がないと、情報は符号化されない。'],
        ['読み返すより、自分をテストするほうがよいのはなぜか。', '答えを思い出すことが記憶を強め、わからない所も見えるから。読み返しは楽に感じるが、あまり残らない。', 'テスト効果：思い出す練習が記憶を長持ちさせる。'],
        ['新しい単語50個を、間をあけて2週間で覚える予定を立てる。', 'たとえば1日目に学び、2・4・7・14日目に復習し、毎回自分をテストする。', '忘れかけたころの復習は、1回の長い勉強より長く残る。'],
        ['短期記憶はだいたい何個まで持てるか。電話番号を覚えるのに「チャンク化」はどう役立つか。', '約7個（±2）。01012345678 を 010-1234-5678 にまとめると、11個の数字が3つのかたまりになる。', 'チャンク化で、限られた入れ物により多くが入る。'],
        ['単語の文字数を数えるより、意味を考えたほうがよく覚えられるのはなぜか。', '意味を考えるのは深い処理で、すでに知っていることと結びつくから。', '処理水準：深く符号化するほど思い出しやすい。'],
        ['試験の前の晩に徹夜で勉強する学生がいる。記憶の研究から、よくない理由を2つあげる。', 'まとめて学んだことは間をあけた学びより早く忘れる。睡眠は記憶を固めるので、眠らないと弱くなる。', '間をあけることと睡眠は、どちらも長期記憶を支える。']],
      x: [['Two students have 3 hours to prepare for a test in one week. A studies 3 hours the night before; B studies 1 hour on three different days and quizzes herself each time. Who is likely to remember more a month later, and why?', 'B, because spaced practice and self-testing make memories last longer.', ['A, because the material is fresher.', 'Both the same, because the total time is equal.', 'A, because long sessions build focus.'], 'Spacing and retrieval practice beat massed study for long-term retention, even with equal time.']],
      xj: [['1週間後のテストに3時間ずつ使える学生が2人。A は前の晩に3時間、B は3つの日に1時間ずつ学び毎回自分をテストする。1か月後により覚えていそうなのはどちらで、なぜか。', 'B。間をあけた練習と自分へのテストは記憶を長持ちさせるから。', ['A。内容が新しいから。', '同じ。合計時間が同じだから。', 'A。長い時間で集中力がつくから。'], '同じ時間でも、間をあけることと思い出す練習は、まとめ学習より長く残る。']]
    },
    lps7: {
      rd: [['Hugo Münsterberg, On the Witness Stand (1908), "The Memory of the Witness"', PC + 'Munster/Witness/memory.htm', 55, 'Münsterberg describes his own mistakes as a witness after a burglary. Which details did he get wrong, and what does he conclude about honest witnesses?', 'src'],
        ['OpenStax Psychology 2e, 8.3 Problems with Memory', OS + '8-3-problems-with-memory', 40, 'What is the misinformation effect, and what are the "seven sins of memory"?', 'tb']],
      rdj: [['ヒューゴー・ミュンスターバーグ『証言台で』（1908）「証人の記憶」（英語）', PC + 'Munster/Witness/memory.htm', 55, 'ミュンスターバーグは、自分の家に泥棒が入ったあと、証人として自分がしたまちがいを書く。どの点をまちがえ、正直な証人について何と結論するか。', 'src'],
        ['OpenStax『Psychology 2e』8.3 記憶の問題（英語）', OS + '8-3-problems-with-memory', 40, '誤情報効果とは何か。「記憶の7つの罪」とは何か。', 'tb']],
      px: [['In Loftus and Palmer\'s study, why did the word "smashed" lead people to remember broken glass?', 'The word suggested a violent crash, and that idea was mixed into the memory when people later recalled the scene.', 'Memories are rebuilt when recalled, so new information can change them.'],
        ['Rewrite the question "How fast was the car going when it smashed into the other car?" so that it does not lead the witness.', 'For example: "Describe what you saw happen between the two cars."', 'Open questions without loaded words reduce the misinformation effect.'],
        ['A witness is very confident. Does this mean the memory is accurate?', 'No: confidence can grow after repeated telling or feedback even when the memory is wrong.', 'Confidence and accuracy are only loosely related, especially after suggestion.'],
        ['Two friends remember a trip differently. Using this lecture, explain how both can be honest.', 'Each rebuilt the memory from parts plus later talk and photos, so both versions can feel true without lying.', 'Recall is reconstruction, not playback.'],
        ['Give one rule police could follow to protect eyewitness memory.', 'Record the witness\'s first free account before showing photos or giving any information.', 'Early, uncontaminated recall is more accurate.'],
        ['Why does the lecture matter for your own diary or notes?', 'Writing things down soon after events keeps a record that later memories can be checked against.', 'External records do not change each time we remember.']],
      pxj: [['ロフタスとパーマーの研究で、なぜ「激突」という語で、割れたガラスを覚えていると答えたのか。', 'その語が激しい事故を思わせ、あとで場面を思い出すとき、その考えが記憶にまざったから。', '記憶は思い出すたびに作り直されるので、新しい情報で変わりうる。'],
        ['「車が相手の車に激突したとき、どのくらいの速さでしたか」を、証人を誘導しない問いに書きかえる。', 'たとえば「2台の車のあいだで起こったことを、見たとおりに話してください」。', '色のついた語のない開いた問いは、誤情報効果を減らす。'],
        ['証人がとても自信を持っている。それは記憶が正確だということか。', 'ちがう。何度も話したり反応をもらったりすると、記憶がまちがっていても自信は強くなる。', '自信と正確さのつながりは弱い。とくに誘導のあとは。'],
        ['友だち2人が旅行をちがって覚えている。この講を使って、2人とも正直でありうることを説明する。', 'それぞれが、断片とあとの会話や写真から記憶を作り直したので、うそをつかなくても両方が本当に感じられる。', '思い出すことは再生ではなく再構成。'],
        ['目撃者の記憶を守るために警察が守るとよい決まりを1つあげる。', '写真を見せたり情報を伝えたりする前に、証人が自由に話した最初の話を記録する。', '早く、まざりもののない想起ほど正確。'],
        ['この講が自分の日記やメモにとって大事なのはなぜか。', 'できごとのすぐあとに書くと、あとの記憶とくらべられる記録が残るから。', '外の記録は、思い出すたびに変わらない。']],
      x: [['After a minor accident, an insurance agent asks you, "Did you see the stop sign the other driver ran?" There may have been no stop sign. What is the risk?', 'The question can plant a stop sign in your memory, so you later "remember" one.', ['No risk, because you will simply say no.', 'The risk is only that you will be annoyed.', 'It improves memory by giving a cue.'], 'Leading questions with false details can create false memories (misinformation effect).']],
      xj: [['小さな事故のあと、保険の担当者に「相手が無視した一時停止の標識を見ましたか」ときかれた。本当は標識はなかったかもしれない。何が危ないか。', 'その問いが記憶に標識を植えつけ、あとで標識を「覚えている」ことになりうる。', ['危なくない。「いいえ」と言えばいいだけ。', 'いやな気分になることだけが危ない。', '手がかりになるので記憶がよくなる。'], 'まちがった細部をふくむ誘導の問いは、にせの記憶を作りうる（誤情報効果）。']]
    },
    lps8: {
      rd: [['Ivan Pavlov, Conditioned Reflexes (1927), Lecture 2', PC + 'Pavlov/lecture2.htm', 62, 'How did Pavlov measure salivation, and what did he mean by a "conditioned" reflex compared with an "unconditioned" one?', 'src'],
        ['John B. Watson & Rosalie Rayner, "Conditioned Emotional Reactions" (1920)', PC + 'Watson/emotion.htm', 43, 'How was fear conditioned in "Little Albert", and to which other objects did it spread? What ethical problems do you see?', 'src'],
        ['OpenStax Psychology 2e, 6.1 What Is Learning?', OS + '6-1-what-is-learning', 11, 'How is learning different from reflexes and instincts?', 'tb'],
        ['OpenStax Psychology 2e, 6.2 Classical Conditioning', OS + '6-2-classical-conditioning', 36, 'Define acquisition, extinction, spontaneous recovery and generalization with one example each.', 'tb']],
      rdj: [['イワン・パブロフ『条件反射』（1927）第2講（英語）', PC + 'Pavlov/lecture2.htm', 62, 'パブロフはだ液をどう測ったか。「条件」反射と「無条件」反射のちがいを何と言っているか。', 'src'],
        ['ジョン・B・ワトソン、ロザリー・レイナー「条件づけられた情動反応」（1920・英語）', PC + 'Watson/emotion.htm', 43, '「アルバート坊や」に恐れはどう条件づけられ、ほかのどんな物に広がったか。倫理の問題は何か。', 'src'],
        ['OpenStax『Psychology 2e』6.1 学習とは何か（英語）', OS + '6-1-what-is-learning', 11, '学習は反射や本能とどうちがうか。', 'tb'],
        ['OpenStax『Psychology 2e』6.2 古典的条件づけ（英語）', OS + '6-2-classical-conditioning', 36, '獲得・消去・自発的回復・般化を、それぞれ例1つで説明する。', 'tb']],
      px: [['Your phone\'s notification sound makes you feel a little excited even before you look. Name the conditioned stimulus and the conditioned response.', 'CS: the notification sound. CR: the excitement, learned because the sound was paired with messages you like.', 'A neutral sound becomes a signal after repeated pairing with something meaningful.'],
        ['How could you extinguish that response?', 'Turn the sound on but let it often come without anything interesting, or switch it off; the link weakens.', 'Extinction happens when the CS appears repeatedly without the US.'],
        ['After a food poisoning, a person feels sick at the smell of that dish. Why can one pairing be enough here?', 'Taste aversion is learned very quickly, even after one pairing and a long delay, because avoiding poison helps survival.', 'Some links are biologically prepared and form unusually fast.'],
        ['Little Albert later also feared a rabbit and a fur coat. What is this called?', 'Stimulus generalization: responding to stimuli similar to the conditioned one.', 'Similar things trigger the learned response.'],
        ['Advertisers show a drink next to happy friends at the beach. Explain this with classical conditioning.', 'The drink (CS) is paired with pleasant scenes (US) so viewers come to feel good about the drink (CR).', 'Advertising uses pairing to transfer feelings to a product.'],
        ['Why would the Little Albert study not be allowed today?', 'It caused fear in a baby without informed consent and did not remove the fear; modern ethics rules protect participants from harm.', 'Research ethics require consent and minimising harm.']],
      pxj: [['スマホの通知音で、画面を見る前から少しわくわくする。条件刺激と条件反応は何か。', '条件刺激：通知音。条件反応：わくわく。うれしいメッセージと音が何度も組になったので学習した。', '中立の音も、意味のあるものと何度も組になると合図になる。'],
        ['その反応を消すにはどうすればよいか。', '音を鳴らしても何もおもしろいことが来ないことを続けるか、音を切る。つながりが弱まる。', '無条件刺激なしで条件刺激がくり返されると消去が起こる。'],
        ['食中毒のあと、その料理のにおいで気分が悪くなる。なぜ1回の組でも学習するのか。', '味の嫌悪は、1回でも、時間があいても、とても速く学習される。毒をさけることは生きのびるのに役立つから。', 'つながりやすいように生まれつき準備された結びつきがある。'],
        ['アルバート坊やは、のちにうさぎや毛皮のコートもこわがった。これを何と言うか。', '刺激般化。条件づけられた刺激に似たものにも反応すること。', '似たものが学習した反応を引き起こす。'],
        ['広告は、飲み物を浜辺の楽しそうな友だちのとなりに映す。古典的条件づけで説明する。', '飲み物（条件刺激）を楽しい場面（無条件刺激）と組にして、見る人が飲み物によい気分（条件反応）を持つようにしている。', '広告は組み合わせで気持ちを商品に移す。'],
        ['アルバート坊やの研究がいまは許されないのはなぜか。', '同意なしに赤ちゃんに恐れを起こし、その恐れを消さなかったから。いまの倫理の決まりは参加者を害から守る。', '研究の倫理は、同意と害を小さくすることを求める。']],
      x: [['A dentist notices that some children start crying as soon as they hear the drill sound from the next room, before anything touches them. Which plan best uses this lecture to help?', 'Pair the sound with pleasant, painless experiences many times (and let the sound occur without pain) so the fear weakens.', ['Make the drill louder so children get used to it at once.', 'Punish children who cry.', 'Explain the history of dentistry.'], 'Extinction and counter-conditioning weaken a conditioned fear by pairing the CS with no pain or with something pleasant.']],
      xj: [['歯医者は、となりの部屋のドリルの音が聞こえただけで、何もされていないのに泣き出す子がいることに気づいた。この講を使ったいちばんよい計画は？', '音を、痛くない楽しい体験と何度も組にし（痛みなしで音を聞かせ）、恐れを弱める。', ['ドリルの音を大きくして、すぐに慣れさせる。', '泣く子をしかる。', '歯医者の歴史を説明する。'], '消去と逆条件づけは、条件刺激を痛みなしや楽しいことと組にして、条件づけられた恐れを弱める。']]
    },
    lps9: {
      rd: [['Harry F. Harlow, "The Nature of Love" (1958)', PC + 'Harlow/love.htm', 55, 'What did the baby monkeys do when frightened, and why did Harlow conclude that "contact comfort" matters more than food?', 'src'],
        ['OpenStax Psychology 2e, 9.3 Stages of Development (the parts on infancy and attachment)', OS + '9-3-stages-of-development', 60, 'Describe Ainsworth\'s "strange situation" and the attachment styles it found.', 'tb']],
      rdj: [['ハリー・F・ハーロウ「愛の本質」（1958・英語）', PC + 'Harlow/love.htm', 55, 'こわいとき子ザルはどうしたか。ハーロウはなぜ食べ物より「ふれあいの安心」が大事だと結論したか。', 'src'],
        ['OpenStax『Psychology 2e』9.3 発達の段階（乳児期と愛着の部分・英語）', OS + '9-3-stages-of-development', 60, 'エインズワースの「ストレンジ・シチュエーション」と、そこでわかった愛着の型を説明する。', 'tb']],
      px: [['Before Harlow, many experts said babies love their mothers because mothers feed them. How did the wire and cloth mothers test this?', 'The wire mother gave milk and the cloth mother did not; the babies spent most time on the cloth mother, so feeding alone did not explain attachment.', 'The design separated food from comfort to see which mattered.'],
        ['What is a "secure base" and how does a securely attached toddler use it?', 'A caregiver the child returns to for comfort; the toddler explores a new room and comes back when scared.', 'Security makes exploration possible.'],
        ['Why do many researchers today consider Harlow\'s experiments ethically troubling?', 'The monkeys suffered long-lasting harm from isolation and fear, raising questions about animal welfare.', 'Valuable findings do not remove the duty to weigh harm.'],
        ['A day-care centre wants to support attachment. Give two practical ideas from this lecture.', 'Give each child a regular main caregiver and allow comforting touch and responses when the child is upset.', 'Consistent, responsive care builds secure attachment.'],
        ['Does early insecure attachment fix a person for life?', 'No: attachment can change with later relationships and support, though early patterns can influence them.', 'Development is shaped but not fully determined by early experience.'],
        ['Connect Harlow\'s finding to hospitals today.', 'Skin-to-skin contact for newborns and allowing parents to stay with sick children follow the idea that comfort matters.', 'Research on attachment changed care practices.']],
      pxj: [['ハーロウ以前、多くの専門家は「母親が食べ物をくれるから赤ちゃんは母親を好きになる」と言った。針金の母と布の母は、これをどう確かめたか。', '針金の母はミルクを出し、布の母は出さなかった。子ザルはほとんど布の母にいたので、食べ物だけでは愛着を説明できない。', '食べ物と安心を分けて、どちらが大事かを見る設計。'],
        ['「安全基地」とは何か。安定した愛着の幼児はそれをどう使うか。', '安心を求めて戻れる養育者。幼児は新しい部屋を探検し、こわくなると戻ってくる。', '安心があるから探検できる。'],
        ['いま多くの研究者がハーロウの実験を倫理的に問題だと考えるのはなぜか。', 'サルが孤立と恐れで長く続く害を受けたから。動物の福祉の問題がある。', '価値のある発見でも、害をはかる責任はなくならない。'],
        ['保育園が愛着を支えたい。この講から実際の工夫を2つあげる。', '子どもごとに決まった担当の保育者をおく。子どもが泣いたら、だっこや声かけでこたえる。', '変わらず、こたえてくれる世話が安定した愛着を作る。'],
        ['小さいころの不安定な愛着で、人は一生決まってしまうか。', 'いいえ。あとの人間関係や支えで変わりうる。ただし早い時期の形は影響しうる。', '発達は早い経験に形づくられるが、すべて決まるわけではない。'],
        ['ハーロウの発見を、いまの病院と結びつける。', '生まれたばかりの子と肌をふれあわせることや、病気の子に親が付きそえることは、安心が大事という考えに合う。', '愛着の研究が世話のしかたを変えた。']],
      x: [['A grandmother says, "Don\'t pick the baby up when she cries, or you will spoil her." Based on attachment research, what is the best reply?', 'Responding warmly to crying helps build secure attachment, which supports later independence.', ['Ignoring crying makes babies independent sooner.', 'Only feeding matters, so comfort is optional.', 'Babies cannot form attachments before age three.'], 'Secure attachment grows from responsive care and gives the child a base to explore from.']],
      xj: [['祖母が「泣いてもだっこしてはだめ。あまやかすから」と言う。愛着の研究から、いちばんよい答えは？', '泣いたときにあたたかくこたえると安定した愛着が育ち、のちの自立を支える。', ['泣いても放っておくと早く自立する。', '大事なのは食べ物だけで、安心はなくてもよい。', '3歳までは愛着はできない。'], '安定した愛着は、こたえてくれる世話から育ち、探検するための基地になる。']]
    },
    lps3: {
      rd: [['Abraham H. Maslow, "A Theory of Human Motivation" (1943)', PC + 'Maslow/motivation.htm', 93, 'List Maslow\'s needs in order. Does he say a lower need must be 100% satisfied before the next appears?', 'src'],
        ['OpenStax Psychology 2e, 10.1 Motivation', OS + '10-1-motivation', 24, 'What is the difference between intrinsic and extrinsic motivation? What does the book say about rewards for activities people already enjoy?', 'tb']],
      rdj: [['エイブラハム・H・マズロー「人間の動機づけの理論」（1943・英語）', PC + 'Maslow/motivation.htm', 93, 'マズローの欲求を順にあげる。下の欲求が100%満たされないと次は出てこない、と言っているか。', 'src'],
        ['OpenStax『Psychology 2e』10.1 動機づけ（英語）', OS + '10-1-motivation', 24, '内発的動機づけと外発的動機づけのちがいは？すでに楽しんでいることにほうびを出すと、どうなると書いているか。', 'tb']],
      px: [['Name the three needs in self-determination theory and give an example of each at work.', 'Autonomy (choosing how to do a task), competence (getting better at it), relatedness (working with people you like).', 'When these needs are met, intrinsic motivation grows.'],
        ['A parent pays a child for every book she reads, and she stops reading when the payments end. Explain.', 'The reward shifted the reason for reading from enjoyment to money (overjustification), so interest dropped without pay.', 'Expected, controlling rewards can undermine intrinsic motivation.'],
        ['Rewrite the instruction "Finish this report by 5 pm or else" to support autonomy.', 'For example: "The report is needed by 5 pm for the meeting. How would you like to organise it? Tell me if you need anything."', 'Giving reasons and choices supports autonomy.'],
        ['Is all extrinsic motivation bad? Give a counter-example.', 'No: a salary lets people live, and a fair bonus for clear results can help; problems arise when rewards feel controlling.', 'Motivation can become self-endorsed even when it starts from outside.'],
        ['How could a language learner keep motivation without external rewards?', 'Choose topics she cares about, track her own progress, and study with friends.', 'Interest, competence and relatedness keep learning going.'],
        ['Maslow placed safety below belonging. Give a real situation where someone seeks belonging before safety.', 'A teenager joins a risky group to be accepted, or a soldier risks danger for comrades.', 'Maslow himself said the order is not rigid.']],
      pxj: [['自己決定理論の3つの欲求をあげ、仕事での例を1つずつ書く。', '自律性（やり方を自分で選ぶ）、有能感（うまくなる）、関係性（好きな人といっしょに働く）。', 'この3つが満たされると内発的動機づけが育つ。'],
        ['親が子に本1冊ごとにお金をはらい、はらうのをやめると読まなくなった。説明する。', 'ほうびで、読む理由が楽しさからお金に変わり（過剰正当化）、お金がないと興味が下がった。', '期待される、しばるようなほうびは、内発的動機づけを弱めうる。'],
        ['「5時までにこの報告書を仕上げないとだめだ」を、自律性を支える言い方に書きかえる。', 'たとえば「会議のために報告書が5時までに要ります。どう組み立てたいですか。必要なものがあれば言ってください」。', '理由と選択を伝えると、自律性が支えられる。'],
        ['外発的動機づけはすべて悪いか。反例をあげる。', 'いいえ。給料で人は暮らせるし、はっきりした成果への公平なボーナスは役立つ。問題は、ほうびがしばるように感じられるとき。', '外から始まった動機も、自分のものになりうる。'],
        ['語学を学ぶ人が、外からのほうびなしにやる気を保つには？', '好きな話題を選び、自分の進みを記録し、友だちと学ぶ。', '興味・有能感・関係性が学びを続けさせる。'],
        ['マズローは安全を所属より下においた。安全より所属を求める実際の場面をあげる。', '受け入れられたくて危ない集団に入る10代、仲間のために危険をおかす兵士。', 'マズロー自身も、順番はかたくないと言っている。']],
      x: [['A startup wants engineers to write better code. Plan A pays $50 per bug fixed; Plan B lets engineers choose projects, gives regular feedback and pairs them with mentors. Based on this lecture, which is more likely to sustain high-quality work, and why?', 'Plan B, because choice, feedback and relationships support intrinsic motivation and long-term quality.', ['Plan A, because money always increases effort.', 'Both are the same if total pay is equal.', 'Neither, because motivation cannot be influenced.'], 'Per-item rewards can shift focus to counting and crowd out interest; autonomy, competence and relatedness sustain quality.']],
      xj: [['新しい会社が、エンジニアによいコードを書いてほしい。A案はバグ1つ直すごとに5万ウォン、B案はプロジェクトを選ばせ、こまめに返事をし、先輩と組ませる。この講から、よい仕事を長く続けさせそうなのはどちらで、なぜか。', 'B案。選択・返事・関係が内発的動機づけと長い質を支えるから。', ['A案。お金はいつも努力をふやす。', '合計の給料が同じなら同じ。', 'どちらもだめ。やる気は変えられない。'], '1件ごとのほうびは数えることに注意を移し、興味をおしのけうる。自律性・有能感・関係性が質を保つ。']]
    },
    lps10: {
      rd: [['William James, "What Is an Emotion?" (1884)', PC + 'James/emotion.htm', 78, 'James says "we feel sorry because we cry". What does he mean, and what evidence does he give?', 'src'],
        ['OpenStax Psychology 2e, 10.4 Emotion', OS + '10-4-emotion', 36, 'Compare the James–Lange, Cannon–Bard and Schachter–Singer theories. What does the book say about universal facial expressions?', 'tb']],
      rdj: [['ウィリアム・ジェームズ「情動とは何か」（1884・英語）', PC + 'James/emotion.htm', 78, 'ジェームズは「泣くから悲しい」と言う。どういう意味で、どんな証拠をあげているか。', 'src'],
        ['OpenStax『Psychology 2e』10.4 情動（英語）', OS + '10-4-emotion', 36, 'ジェームズ＝ランゲ説、キャノン＝バード説、シャクター＝シンガー説をくらべる。世界共通の表情について何と書いているか。', 'tb']],
      px: [['Why did Ekman and Friesen go to the Fore people of Papua New Guinea?', 'They had little contact with outside media, so if they recognised the same expressions, it could not be learned from films or photos.', 'Testing an isolated group separates biology from cultural learning.'],
        ['Expressions may be universal, but "display rules" differ. Give an example.', 'In some workplaces people hide anger in front of a boss; in some cultures people smile less at strangers.', 'Culture shapes when and how strongly feelings are shown.'],
        ['According to the James–Lange theory, what comes first when you meet a bear: fear or running?', 'The body reaction (racing heart, running) comes first; the feeling of fear is our perception of those changes.', 'James–Lange: emotion follows bodily change.'],
        ['Two people feel the same racing heart before a talk; one calls it fear, the other excitement. Which theory explains this best?', 'The Schachter–Singer two-factor theory: the same arousal is labelled differently depending on how it is interpreted.', 'Emotion = arousal + cognitive label.'],
        ['Why might online text messages cause more misunderstandings than face-to-face talk?', 'Text lacks facial expressions and tone, the universal cues that show feelings, so readers guess.', 'Faces carry emotional information quickly and reliably.'],
        ['Give one way to use this lecture when you are angry.', 'Notice the body signs (tight jaw, fast heart), name the feeling, and wait before replying.', 'Labelling emotions and changing bodily arousal can reduce their intensity.']],
      pxj: [['エクマンとフリーセンはなぜパプアニューギニアのフォレの人々のところに行ったのか。', '外のメディアにほとんどふれていないので、同じ表情がわかれば、映画や写真から学んだものではないと言えるから。', '孤立した集団で調べると、生まれつきと文化の学びを分けられる。'],
        ['表情は世界共通でも「表示規則」はちがう。例をあげる。', '職場で上司の前では怒りをかくす、ある文化では知らない人にあまりほほえまない。', 'いつ、どのくらい気持ちを見せるかは文化で決まる。'],
        ['ジェームズ＝ランゲ説では、クマに会ったとき、恐れと逃げるのはどちらが先か。', '体の反応（心臓が速くなる、逃げる）が先。恐れの気持ちは、その変化を感じとったもの。', 'ジェームズ＝ランゲ説：情動は体の変化のあとに来る。'],
        ['発表の前、2人が同じように心臓がどきどきしている。1人は「こわい」、もう1人は「わくわく」と言う。どの説がいちばんよく説明するか。', 'シャクター＝シンガーの2要因説。同じ興奮も、どう読むかでちがう名前がつく。', '情動＝興奮＋頭の中の名前づけ。'],
        ['メッセージのやりとりが、会って話すより誤解を生みやすいのはなぜか。', '文字には、気持ちを示す世界共通の合図である表情や声の調子がなく、読む人が推測するから。', '顔は気持ちの情報を速く確かに伝える。'],
        ['怒ったときに、この講を使う方法を1つあげる。', '体のサイン（あごに力、速い心臓）に気づき、気持ちに名前をつけ、返事の前に待つ。', '情動に名前をつけ、体の興奮を変えると、強さが下がりうる。']],
      x: [['A Korean manager working with a Brazilian team thinks the team is "always angry" because they speak loudly and gesture a lot in meetings. What is the best explanation from this lecture?', 'Display rules differ: the team may show engagement more openly, not anger; the basic expressions are shared but how strongly they are shown varies by culture.', ['Brazilians have different basic emotions.', 'Loud speech always means anger in every culture.', 'Facial expressions cannot be read across cultures at all.'], 'Basic expressions are widely recognised, but cultural display rules change intensity and context.']],
      xj: [['ブラジルのチームと働く韓国の課長が、会議で大きな声で話し身ぶりが多いので、チームは「いつも怒っている」と思う。この講からいちばんよい説明は？', '表示規則がちがう。チームは怒りではなく、熱心さをはっきり見せているのかもしれない。基本の表情は共通だが、どのくらい見せるかは文化でちがう。', ['ブラジル人は基本の情動がちがう。', '大きな声はどの文化でもかならず怒り。', '表情は文化をこえてまったく読めない。'], '基本の表情は広く伝わるが、文化の表示規則が強さと場面を変える。']]
    },
    lps11: {
      rd: [['Gustave Le Bon, The Crowd (1895), Book I, Chapters 1–2 (general characteristics; sentiments and morality of crowds)', 'https://www.gutenberg.org/ebooks/445', 93, 'Le Bon claims a person in a crowd "descends several rungs in the ladder of civilisation". Which parts of his claim does Asch\'s study support, and which does it not?', 'src'],
        ['OpenStax Psychology 2e, 12.1 What Is Social Psychology?', OS + '12-1-what-is-social-psychology', 25, 'What is the fundamental attribution error?', 'tb'],
        ['OpenStax Psychology 2e, 12.4 Conformity, Compliance, and Obedience (the part on conformity and Asch)', OS + '12-4-conformity-compliance-and-obedience', 15, 'What changed the amount of conformity in Asch\'s studies?', 'tb']],
      rdj: [['ギュスターヴ・ル・ボン『群衆心理』（1895）第1部第1〜2章（群衆の一般的な性質、群衆の感情と道徳・英語）', 'https://www.gutenberg.org/ebooks/445', 93, 'ル・ボンは、群衆の中の人は「文明のはしごを何段も下りる」と言う。アッシュの研究はこの主張のどこを支え、どこを支えないか。', 'src'],
        ['OpenStax『Psychology 2e』12.1 社会心理学とは何か（英語）', OS + '12-1-what-is-social-psychology', 25, '基本的な帰属の誤りとは何か。', 'tb'],
        ['OpenStax『Psychology 2e』12.4 同調・承諾・服従（同調とアッシュの部分・英語）', OS + '12-4-conformity-compliance-and-obedience', 15, 'アッシュの研究で、同調の量を変えたものは何か。', 'tb']],
      px: [['In Asch\'s study, conformity dropped sharply when one other person gave the right answer. Why?', 'One ally breaks the group\'s unanimity, so the person no longer stands alone and feels freer to trust their own eyes.', 'Unanimity is a key source of group pressure.'],
        ['What is the difference between normative and informational conformity? Give an example of each.', 'Normative: wearing a suit to fit in although you think it is unnecessary. Informational: following others out of a building in an unfamiliar country because they seem to know.', 'We conform to be liked or because we think others are right.'],
        ['In meetings, juniors often agree with the boss. Suggest one rule that reduces this.', 'Ask everyone to write their opinion before discussion, or let the most junior person speak first.', 'Independent first opinions reduce conformity pressure.'],
        ['Is conformity always bad? Give an example where it helps.', 'No: following traffic rules or queueing helps people live together safely.', 'Social norms coordinate behaviour.'],
        ['About 25% of Asch\'s participants never conformed. What does that tell us?', 'People differ, and many resist pressure; the situation is powerful but not all-powerful.', 'Findings describe tendencies, not fate.'],
        ['Online, a post has 10,000 likes. How can this affect what you think of it?', 'Many likes can make it seem true or good (informational influence) even if you would judge it differently alone.', 'Visible popularity works like a majority in Asch\'s room.']],
      pxj: [['アッシュの研究で、もう1人が正しく答えると同調が大きく下がった。なぜか。', '1人の味方で全員一致がくずれ、ひとりではなくなるので、自分の目を信じやすくなるから。', '全員一致は、集団の圧力の大きなもと。'],
        ['規範的な同調と情報的な同調のちがいは？それぞれの例をあげる。', '規範的：いらないと思っても、なじむためにスーツを着る。情報的：知らない国で、知っていそうな人たちについて建物を出る。', '人は好かれるため、または他人が正しいと思って同調する。'],
        ['会議で若い人はしばしば上司に賛成する。これを減らす決まりを1つ提案する。', '話し合いの前に全員が意見を書く。いちばん若い人から先に話す。', '先に自分の意見を出すと、同調の圧力が減る。'],
        ['同調はいつも悪いか。役立つ例をあげる。', 'いいえ。交通ルールや列にならぶことは、いっしょに安全に暮らすのに役立つ。', '社会の規範は行動をそろえる。'],
        ['アッシュの参加者の約25%は一度も同調しなかった。これは何を教えるか。', '人はそれぞれちがい、圧力にたえる人も多い。状況は強いが、何でも決めるわけではない。', '発見は傾向で、運命ではない。'],
        ['ネットで、ある投稿に「いいね」が1万ある。これは自分の考えにどう影響しうるか。', 'いいねが多いと、ひとりならちがう判断をしても、正しい・よいものに見えやすい（情報的影響）。', '見える人気は、アッシュの部屋の多数派のように働く。']],
      x: [['A school club votes by show of hands, and the first three seniors raise their hands for a plan. Several juniors who disliked the plan also raise their hands. Which change would best reveal what members really think?', 'Use a secret ballot.', ['Let the seniors vote twice.', 'Ask juniors to explain why they disagree in front of everyone.', 'Make the vote faster.'], 'Private responses remove normative pressure, which is strongest when answers are public and unanimous.']],
      xj: [['学校のクラブが手をあげて決をとり、最初に先輩3人がある案に手をあげた。その案がいやだった後輩たちも手をあげた。みんなの本当の考えをいちばん知れる変え方は？', '無記名の投票にする。', ['先輩に2回投票させる。', '反対の後輩に、みんなの前で理由を言わせる。', '投票を速くする。'], '自分だけの答えにすると、規範的な圧力がなくなる。圧力は答えが見えて全員一致のときにいちばん強い。']]
    },
    lps12: {
      rd: [['Henry David Thoreau, "Civil Disobedience" (1849)', 'https://www.gutenberg.org/ebooks/71', 85, 'Thoreau asks whether a citizen must "resign his conscience to the legislator". How would he judge Milgram\'s teachers who kept pressing the switch?', 'src'],
        ['OpenStax Psychology 2e, 12.4 Conformity, Compliance, and Obedience (the part on Milgram and Zimbardo)', OS + '12-4-conformity-compliance-and-obedience', 20, 'Which conditions made obedience lower in Milgram\'s variations? What criticisms of the prison study does the book mention?', 'tb']],
      rdj: [['ヘンリー・デイヴィッド・ソロー「市民の反抗」（1849・英語）', 'https://www.gutenberg.org/ebooks/71', 85, 'ソローは、市民は「良心を立法者にゆだねる」べきかと問う。ミルグラムの実験でスイッチを押しつづけた「先生」を、ソローならどう見るか。', 'src'],
        ['OpenStax『Psychology 2e』12.4 同調・承諾・服従（ミルグラムとジンバルドーの部分・英語）', OS + '12-4-conformity-compliance-and-obedience', 20, 'ミルグラムのちがう条件のうち、服従が下がったのはどれか。監獄の研究への批判として何をあげているか。', 'tb']],
      px: [['In Milgram\'s variations, obedience dropped when the experimenter gave orders by phone. Why?', 'The authority was less present, so it felt easier to disobey and the person felt more responsible.', 'Closeness of authority increases obedience.'],
        ['What is "agentic state" in Milgram\'s explanation?', 'A state in which people see themselves as tools carrying out someone else\'s wishes, so they feel less responsible.', 'Shifting responsibility to the authority makes harmful acts easier.'],
        ['At work, a manager asks you to change numbers in a report to hide a loss. Using this lecture, name two things that would help you refuse.', 'Find an ally who agrees, and remind yourself that you, not only the manager, are responsible for what you do.', 'Allies and personal responsibility reduce obedience to wrong orders.'],
        ['Milgram\'s study caused stress to participants. What did later rules require of such research?', 'Informed consent, the right to withdraw, careful debriefing and review by an ethics committee.', 'Research ethics protect participants.'],
        ['Why is "only following orders" not accepted as a full defence in war-crime trials?', 'Because each person keeps a duty to refuse clearly wrong orders; responsibility is not fully transferred.', 'Moral responsibility remains with the person who acts.'],
        ['Give one example where obedience to authority is good.', 'Following a firefighter\'s instructions in an emergency.', 'Obedience is useful when authority is legitimate and orders are right.']],
      pxj: [['ミルグラムのちがう条件で、実験者が電話で命令すると服従が下がった。なぜか。', '権威がその場にいないので逆らいやすく、自分の責任を強く感じたから。', '権威が近いほど服従はふえる。'],
        ['ミルグラムの説明の「代理状態」とは何か。', '自分を、ほかの人の望みを実行する道具だと見る状態。責任を感じにくくなる。', '責任を権威に移すと、害のある行いがしやすくなる。'],
        ['職場で上司に、損失をかくすため報告書の数字を変えるよう言われた。この講から、断るのに役立つことを2つあげる。', '同じ考えの味方を見つける。自分の行いの責任は上司だけでなく自分にもあると思い出す。', '味方と自分の責任の意識は、まちがった命令への服従を減らす。'],
        ['ミルグラムの研究は参加者にストレスを与えた。のちの決まりはこうした研究に何を求めたか。', '十分な説明と同意、やめる権利、ていねいな事後説明、倫理委員会の審査。', '研究の倫理は参加者を守る。'],
        ['戦争犯罪の裁判で「命令にしたがっただけ」が十分な弁明と認められないのはなぜか。', '一人ひとりに、明らかにまちがった命令をこばむ義務が残るから。責任はすべて移らない。', '道徳の責任は、行った本人に残る。'],
        ['権威への服従がよい例を1つあげる。', '非常時に消防士の指示にしたがうこと。', '権威が正当で命令が正しいとき、服従は役立つ。']],
      x: [['In a hospital, a doctor phones a nurse and orders a dose that is twice the maximum printed on the medicine box. The nurse does not know the doctor well. What does this lecture suggest is most important for patient safety?', 'Clear rules and a culture that expect nurses to question and check unsafe orders before acting.', ['Nurses should always follow doctors exactly.', 'Phone orders are always safe because the doctor is responsible.', 'Patients should check their own doses.'], 'Obedience to authority can override personal judgment; systems that support questioning reduce harmful obedience.']],
      xj: [['病院で、医師が看護師に電話で、薬の箱に書かれた最大量の2倍を出すよう命じた。看護師はその医師をよく知らない。患者の安全のために、この講からいちばん大事なことは？', '危ない命令を、行う前に問い直し確かめることを看護師に求める、はっきりした決まりと文化。', ['看護師はいつも医師にそのまましたがうべき。', '電話の命令は医師の責任なのでいつも安全。', '患者が自分で量を確かめるべき。'], '権威への服従は自分の判断をおさえうる。問い直しを支える仕組みが、害のある服従を減らす。']]
    },
    lps13: {
      rd: [['Gordon W. Allport, "Concepts of Trait and Personality" (1927)', PC + 'Allport/concepts.htm', 41, 'How does Allport define a trait, and why does he think traits are more than habits?', 'src'],
        ['William James, The Principles of Psychology (1890), Chapter 4 "Habit"', PC + 'James/Principles/prin4.htm', 94, 'James writes that by thirty "the character has set like plaster". Which maxims does he give for forming good habits? Does modern research agree that character is fixed by thirty?', 'src'],
        ['OpenStax Psychology 2e, 11.1 What Is Personality?', OS + '11-1-what-is-personality', 10, 'How does the book define personality?', 'tb'],
        ['OpenStax Psychology 2e, 11.7 Trait Theorists', OS + '11-7-trait-theorists', 15, 'Name the Big Five traits and give one behaviour that shows each.', 'tb'],
        ['OpenStax Psychology 2e, 11.9 Personality Assessment', OS + '11-9-personality-assessment', 16, 'What is the difference between self-report inventories and projective tests? Which is more reliable, and why?', 'tb']],
      rdj: [['ゴードン・W・オールポート「特性と人格の概念」（1927・英語）', PC + 'Allport/concepts.htm', 41, 'オールポートは特性をどう定義し、なぜ特性は習慣以上のものだと考えるか。', 'src'],
        ['ウィリアム・ジェームズ『心理学原理』（1890）第4章「習慣」（英語）', PC + 'James/Principles/prin4.htm', 94, 'ジェームズは30歳までに「性格はしっくいのように固まる」と書く。よい習慣を作るためにどんな心得をあげているか。いまの研究は、性格が30歳で固まることに賛成するか。', 'src'],
        ['OpenStax『Psychology 2e』11.1 人格とは何か（英語）', OS + '11-1-what-is-personality', 10, '本は人格をどう定義しているか。', 'tb'],
        ['OpenStax『Psychology 2e』11.7 特性論（英語）', OS + '11-7-trait-theorists', 15, 'ビッグファイブの特性をあげ、それぞれを示すふるまいを1つ書く。', 'tb'],
        ['OpenStax『Psychology 2e』11.9 人格の測り方（英語）', OS + '11-9-personality-assessment', 16, '自己報告の質問紙と投影法はどうちがうか。どちらがより信頼でき、なぜか。', 'tb']],
      px: [['Roberts and colleagues found that people tend to become more conscientious and emotionally stable from their 20s to their 60s. What does this tell us?', 'Personality keeps changing in adulthood, usually in the direction of greater maturity.', 'Traits are relatively stable but not frozen.'],
        ['A shy student wants to become more outgoing. Based on the intervention studies in this lecture, give a realistic plan.', 'Set small weekly actions (say hello to one new person, ask one question in class) and keep them for several months.', 'Change comes from repeated behaviour, not only wishes.'],
        ['Why are personality tests that sort people into 16 fixed "types" weaker than trait measures?', 'Traits vary continuously; forcing people into boxes loses information and people often get different types on retest.', 'Continuous trait scores are more reliable and predictive.'],
        ['Conscientiousness predicts job performance. Does that mean a less conscientious person cannot succeed?', 'No: it is a tendency across many people, and skills, interest and habits such as checklists can compensate.', 'Predictors describe averages, not individual limits.'],
        ['Give an example of how a situation can change behaviour more than a trait.', 'A talkative person stays quiet at a funeral.', 'Behaviour = person × situation.'],
        ['Which of James\'s maxims for building habits could you use this week? How?', 'For example "never suffer an exception": do 10 minutes of study every day without skipping, even on busy days.', 'Consistent repetition is how habits, and over time traits, form.']],
      pxj: [['ロバーツらは、20代から60代にかけて人はまじめさと情緒の安定がふえる傾向があることを見つけた。これは何を教えるか。', '人格は大人になっても変わりつづけ、ふつうは成熟の方向に変わる。', '特性はわりと安定しているが、固まってはいない。'],
        ['人見知りの学生が、もっと外向的になりたい。この講の介入研究から、現実的な計画を立てる。', '毎週の小さな行動を決め（新しい人に1人あいさつする、授業で1回質問する）、数か月続ける。', '変化は願いだけでなく、くり返す行動から来る。'],
        ['人を16の決まった「タイプ」に分ける性格テストが、特性の測り方より弱いのはなぜか。', '特性はなめらかに変わるので、箱に分けると情報が失われ、もう一度受けるとちがうタイプになることも多い。', '連続した特性の点のほうが安定し、よく予測する。'],
        ['まじめさは仕事の成績を予測する。では、まじめさが低い人は成功できないのか。', 'いいえ。多くの人での傾向で、技能・興味・チェックリストのような習慣でおぎなえる。', '予測する要因は平均を表し、一人ひとりの限界ではない。'],
        ['状況が特性より行動を変える例をあげる。', 'おしゃべりな人も、お葬式では静かにする。', '行動＝人×状況。'],
        ['ジェームズの習慣の心得のうち、今週使えるものはどれか。どう使うか。', 'たとえば「例外を作らない」：いそがしい日も休まず、毎日10分勉強する。', '変わらないくり返しが習慣を作り、時間をかけて特性も作る。']],
      x: [['A 35-year-old says, "My personality is set; I can\'t change how disorganised I am." What is the best reply based on this lecture?', 'Personality traits continue to change in adulthood, and steady practice of organised habits can shift conscientiousness over time.', ['Correct; personality is fixed after 30.', 'Only medication can change personality.', 'Personality changes only in childhood.'], 'Longitudinal and intervention studies show adult personality can change, especially with sustained behaviour change.']],
      xj: [['35歳の人が「性格はもう固まった。だらしなさは変えられない」と言う。この講からいちばんよい答えは？', '人格の特性は大人になっても変わりつづけ、整える習慣を続けると、時間をかけてまじめさも変わりうる。', ['そのとおり。30歳で人格は固まる。', '人格を変えられるのは薬だけ。', '人格が変わるのは子どものころだけ。'], '長く追った研究や介入研究は、とくに行動を続けて変えると、大人の人格も変わりうることを示す。']]
    },
    lps14: {
      rd: [['Robert M. Yerkes & John D. Dodson, "The Relation of Strength of Stimulus to Rapidity of Habit-Formation" (1908)', PC + 'Yerkes/Law/', 51, 'What did Yerkes and Dodson find about the strength of the shock and the speed of learning for easy and difficult tasks?', 'src'],
        ['OpenStax Psychology 2e, 14.1 What Is Stress?', OS + '14-1-what-is-stress', 33, 'Explain the fight-or-flight response and Selye\'s general adaptation syndrome.', 'tb'],
        ['OpenStax Psychology 2e, 14.2 Stressors', OS + '14-2-stressors', 26, 'Which kinds of events count as stressors? Are daily hassles important?', 'tb'],
        ['OpenStax Psychology 2e, 14.3 Stress and Illness', OS + '14-3-stress-and-illness', 50, 'How can long-lasting stress affect the heart and the immune system? What is psychoneuroimmunology?', 'tb']],
      rdj: [['ロバート・M・ヤーキーズ、ジョン・D・ドッドソン「刺激の強さと習慣の形成の速さの関係」（1908・英語）', PC + 'Yerkes/Law/', 51, 'やさしい課題とむずかしい課題で、電気刺激の強さと学ぶ速さについて何を見つけたか。', 'src'],
        ['OpenStax『Psychology 2e』14.1 ストレスとは何か（英語）', OS + '14-1-what-is-stress', 33, '闘争・逃走反応と、セリエの汎適応症候群を説明する。', 'tb'],
        ['OpenStax『Psychology 2e』14.2 ストレッサー（英語）', OS + '14-2-stressors', 26, 'どんなできごとがストレッサーになるか。毎日の小さないらいらは大事か。', 'tb'],
        ['OpenStax『Psychology 2e』14.3 ストレスと病気（英語）', OS + '14-3-stress-and-illness', 50, '長く続くストレスは心臓と免疫にどう影響しうるか。精神神経免疫学とは何か。', 'tb']],
      px: [['Draw (in words) the Yerkes–Dodson curve and explain where you perform best.', 'An upside-down U: performance rises with arousal up to a middle level, then falls; best performance is at moderate arousal, lower for difficult tasks.', 'Some stress helps, too much hurts.'],
        ['Why is long-lasting stress more harmful to health than short stress?', 'Long stress keeps stress hormones high, which can weaken immunity and raise blood pressure; short stress returns to normal.', 'Chronic activation wears the body down.'],
        ['In Jamieson\'s study, students told that arousal helps performance did better on a test. Explain why.', 'Seeing a racing heart as fuel changed how they interpreted stress, so it helped instead of distracting them.', 'Reappraisal changes the effect of arousal.'],
        ['Give two healthy ways to cope with exam stress and say why they work.', 'Exercise (reduces stress hormones and improves mood) and planning study in small steps (increases a sense of control).', 'Control and physical recovery reduce stress.'],
        ['What is the difference between problem-focused and emotion-focused coping? Give an example of each.', 'Problem-focused: make a budget when worried about money. Emotion-focused: talk with a friend to calm down.', 'Both have uses; the best choice depends on whether the problem can be changed.'],
        ['Why might daily hassles predict health better than rare big events?', 'They are frequent and add up, keeping stress active day after day.', 'Accumulated small stressors matter.']],
      pxj: [['ヤーキーズ＝ドッドソンの曲線を言葉でえがき、どこでいちばん力が出るか説明する。', '逆さのU字。興奮が中くらいまでは成績が上がり、そのあと下がる。いちばんよいのは中くらいの興奮で、むずかしい課題ほど低い所。', '少しのストレスは役立ち、多すぎると害になる。'],
        ['長く続くストレスが短いストレスより体に悪いのはなぜか。', '長いストレスはストレスホルモンを高いままにし、免疫を弱め血圧を上げうる。短いストレスはもとにもどる。', '長く続く興奮が体をすり減らす。'],
        ['ジェイミソンの研究で、「興奮は力になる」と聞いた学生はテストの点がよかった。理由を説明する。', 'どきどきを燃料と見たことで、ストレスの受けとり方が変わり、じゃまでなく助けになったから。', '見方を変える（再評価）と、興奮の効き方が変わる。'],
        ['試験のストレスへの健康な対処を2つあげ、なぜ効くかを書く。', '運動（ストレスホルモンを下げ、気分をよくする）と、勉強を小さな段階に分けて計画する（自分で動かせる感じがふえる）。', '自分で動かせる感じと体の回復がストレスを下げる。'],
        ['問題に向かう対処と、気持ちに向かう対処のちがいは？それぞれの例をあげる。', '問題に向かう：お金が心配なら予算を立てる。気持ちに向かう：友だちと話して落ち着く。', 'どちらも役立つ。問題を変えられるかどうかで選ぶ。'],
        ['まれな大きなできごとより、毎日の小さないらいらのほうが健康をよく予測しうるのはなぜか。', '回数が多くつみ重なり、毎日ストレスを働かせつづけるから。', '小さなストレッサーのつみ重ねが大事。']],
      x: [['Before an important interview, Min-ji\'s hands shake and her heart races. Which thought is most likely to help her perform well, according to this lecture?', '"My body is getting ready; this energy will help me focus."', ['"I must calm down completely or I will fail."', '"Stress always ruins performance."', '"I should avoid all interviews."'], 'Reappraising arousal as helpful improves performance; moderate arousal can be useful.'],
        ['A company plans to "remove all stress" by giving employees no deadlines at all. Based on the Yerkes–Dodson idea, what may happen?', 'Performance may drop because too little arousal reduces focus; moderate challenge with support works better.', ['Performance will always rise when stress is zero.', 'Nothing changes because stress has no effect.', 'Employees will work twice as fast.'], 'The upside-down U predicts low performance at very low arousal as well as very high arousal.']],
      xj: [['大事な面接の前、ミンジは手がふるえ心臓がどきどきしている。この講によると、よい力を出すのにいちばん役立ちそうな考えは？', '「体が準備している。このエネルギーで集中できる」', ['「完全に落ち着かないと失敗する」', '「ストレスはいつも成績をだめにする」', '「面接はすべてさけるべきだ」'], '興奮を役立つものと見直すと成績がよくなる。中くらいの興奮は役立ちうる。'],
        ['ある会社が「ストレスをなくす」ため、社員に締め切りをまったくなくすことにした。ヤーキーズ＝ドッドソンの考えから、何が起こりうるか。', '興奮が少なすぎると集中が下がるので、成績が下がりうる。支えのある中くらいの挑戦のほうがよい。', ['ストレスがゼロなら成績はかならず上がる。', 'ストレスは効かないので何も変わらない。', '社員は2倍速く働く。'], '逆さのU字は、興奮が多すぎるときだけでなく、少なすぎるときも成績が低いと予測する。']]
    }
  };
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }; });
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, map);
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Use how psychology tests ideas, and why perception is the brain’s best guess, to judge claims about the mind', null, null, 'Describe personality and plan healthy ways to handle stress'],
    ['心理学の考えの確かめ方と、知覚が脳の推測であることを使って、心についての主張を判断できる', null, null, '性格を説明し、ストレスとの健康なつきあい方を計画できる']);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('psy101', '2027-02', {
  "lps1": { q: {
    0: "It collects the opinions of famous thinkers and accepts the ones most people already agree with.",
    2: "Psychologists dislike strict rules, so they prefer soft words that cannot be proven wrong by anyone.",
    3: "Accept it at once, because so many people share it online that it must be based on something real in the brain",
    4: "The study must be false, since even one person who does not fit the result shows that the finding cannot be true for anyone"
  }, x: {
    0: "Believe it, because it sounds kind and respectful to every learner, and a book that sold so many copies must have checked the research carefully",
    1: "How many people downloaded the app, since a very popular app is more likely to have been tested properly?",
    2: "You will surely do worse at 4 pm, because a finding about the average person tells you exactly how each person will do."
  } },
  "lps2": { q: {
    0: "The memory of the place was stored too well, so it became crowded out by other strong memories of the day.",
    2: "They want to protect someone, so they change their story on purpose.",
    3: "Reread your notes carefully for five hours the night before, so every detail is fresh in your mind for the test",
    4: "Rereading slowly erases older memories, while tests are shorter than notes, so they leave the memory untouched."
  }, x: {
    0: "Read the chapter a fourth time, more slowly, until it feels even more familiar than it did before the last test"
  } },
  "lps3": { q: {
    0: "Working extra hours to earn a bonus that you plan to spend",
    2: "Decide whether to give up the activity completely and find another one.",
    4: "Money makes the books feel harder, because children worry about losing the reward if they read too slowly."
  }, x: {
    0: "Take more tests only for grades, one after another, so there is always a new outside goal to push them forward",
    1: "Plan A, because money always increases effort, and paying for each bug fixed makes the quality of the work easy to measure."
  } },
  "lps4": { q: {
    1: "See colors and shapes in front of us",
    2: "Every brain part does the same job, so a lost part is always replaced at once.",
    3: "The area for color vision only, since he can no longer see things clearly",
    4: "It proves the frontal lobe does nothing, because he could live a normal life without it."
  }, x: {
    0: "Teenagers have no working frontal lobe yet, so their choices are not connected to planning or self-control at all",
    1: "The occipital lobe, at the back of the head"
  } },
  "lps5": { q: {
    3: "One friend must be lying, because the same sound can only be heard in one way by people with normal hearing",
    4: "Your eyes were slightly damaged by the bright photo, so they now keep the first colors."
  }, x: {
    0: "The video must be fake, because a witness who is completely sure of a color cannot be wrong about something so simple",
    1: "The camera lens is broken, because a good camera always records colours exactly the way the human eye sees them."
  } },
  "lps6": { q: {
    0: "Find the gorilla walking through the game",
    2: "Phones make drivers' eyes sharper, so they see more on the road.",
    3: "The owner was lying on purpose to avoid any blame for the long wait at the register",
    4: "Attention makes the whole room brighter, so we can notice everything in it at once."
  }, x: {
    0: "Hands-free calls are completely safe, because the hands stay on the wheel and the eyes never leave the road",
    1: "All radiologists will see it at once, because experts look at every part of an image very carefully."
  } },
  "lps7": { q: {
    1: "A second car that drove away after the crash",
    2: "Witnesses usually lie when they are nervous in court.",
    4: "They are stored like videos that slowly fade, but the details never change once formed."
  }, x: {
    0: "The child has a perfect memory and really saw the scene from far away",
    1: "No risk at all, because if there was no sign, you will simply say no and that is the end of it."
  } },
  "lps8": { q: {
    0: "Sleep in dogs",
    1: "Learning by reading books and remembering what they say",
    3: "The café makes bad coffee, which upsets her stomach every time",
    4: "Because music is required by law in every television ad."
  }, x: {
    1: "Make the drill much louder in the waiting room, so that children hear it all the time and get used to it at once, without any fuss."
  } },
  "lps9": { q: {
    4: "The monkeys were given too much milk, which made them sick for weeks."
  }, x: {
    0: "Holding babies too often harms them, so feeding and changing on a schedule is the safest plan for a healthy bond",
    1: "Ignoring crying makes babies independent sooner, because they learn early that they must calm down on their own."
  } },
  "lps10": { q: {
    0: "To film the animals and plants of the island for a movie",
    3: "The Korean employee feels no anger at all, since a calm face always means a calm mind",
    4: "He wanted to test their memory for stories, since the Fore had no written language."
  }, x: {
    0: "Faces never show basic emotions at all, so an AI that reads faces will always fail in every culture",
    1: "Brazilians have different basic emotions from Koreans, so loud voices and big gestures in meetings always mean a kind of anger that Koreans never feel at work."
  } },
  "lps11": { q: {
    0: "Other real participants from the same university class",
    4: "They could not see the lines clearly from where they were sitting in the room that day."
  }, x: {
    0: "It will not matter at all, because 200 people already agree and one review is too small to change anything"
  } },
  "lps12": { q: {
    1: "About one out of ten people",
    4: "The shocks turned out to be real, and several of the volunteers were badly hurt by them."
  }, x: {
    0: "Stricter obedience rules, so that every employee follows orders quickly and nobody wastes time asking questions",
    1: "Nurses should always follow doctors exactly, because the doctor has more training and carries the legal responsibility."
  } },
  "lps13": { q: {
    0: "Five basic emotions that every culture shares",
    1: "Everyone fits into one clear box, and the boxes never mix.",
    2: "People become more anxious and less agreeable as they get much older.",
    3: "Quizzes are always accurate, so the only problem is that four types are not enough",
    4: "Wait for personality to change by itself overnight, since forcing new behavior only makes shyness worse"
  }, x: {
    0: "People never change after 18, so the recruiter made a careful and fair choice based on the evidence",
    1: "Correct; personality is fixed after about 30, so it is better to accept being disorganised and simply plan the rest of your life around it."
  } },
  "lps14": { q: {
    0: "More pressure is always better for learning anything.",
    1: "Drinking more coffee to keep their hearts beating fast during the test",
    2: "Push harder until it ends, and keep it to yourself.",
    4: "Agree that they should work more hours, since effort is the best cure for tiredness"
  }, x: {
    0: "Students will learn faster with no pressure at all, because any pressure always lowers focus and harms memory",
    2: "Performance will always rise when stress is zero, because any stress at work lowers focus and makes people slower."
  } }
}, {
  "lps1": { q: {
    2: "心理学者はきびしい決まりがきらいで、だれにもまちがいと言われないやわらかい言い方をえらぶから。",
    3: "多くの人がネットで共有しているので、脳の中の本当のことにもとづいているにちがいないと考え、そのまま受け入れる",
    4: "1人でも結果に合わない人がいるなら、その研究はだれにもあてはまらないので、うそにちがいない"
  }, x: {
    0: "だれにでもやさしく聞こえるうえに、本がとてもよく売れたので、出版社が研究をきちんと確かめたはずだと考えて、そのまま信じる",
    1: "何人がダウンロードしたか？人気のアプリほど、きちんと効き目を確かめているはずだから。",
    2: "平均についての発見は一人ひとりにそのままあてはまるので、自分も午後4時ならかならず点が下がると言える。"
  } },
  "lps2": { q: {
    0: "置いた場所の記憶が強く保存されすぎて、その日のほかの記憶におしのけられたから。",
    1: "テストの前の晩に、同じページを何度もくり返し読み直して、ノートに線を引く",
    3: "前の晩に5時間かけてノートをていねいに読み直し、すべてを新しい記憶にしてテストに行く",
    4: "読み直すと古い記憶が少しずつ消えていき、テストはノートより短いので記憶を守れるから。"
  }, x: {
    0: "前のテストのときよりもっとなじむまで、4回目をゆっくりていねいに読み直す",
    1: "A。直前に学んだので内容が新しく、3時間続けると集中力もつくから。"
  } },
  "lps3": { q: {
    2: "その活動をすっかりやめて、別のことをさがすかどうかを決める。",
    4: "お金をもらうと本がむずかしく感じられ、ゆっくり読むとごほうびがなくなると心配になるから。"
  }, x: {
    0: "成績のためだけに、次から次へともっと試験を受け、いつも外の目標に引っぱってもらう",
    1: "A案。お金はいつも努力をふやし、バグ1つごとにはらえば仕事の質も測りやすいから。"
  } },
  "lps4": { q: {
    1: "目の前の色や形を正しく見分けること"
  }, x: {
    0: "10代にはまだはたらく前頭葉がないので、その選択は計画や自制とはまったく関係がない",
    1: "後頭葉（頭のうしろ）"
  } },
  "lps5": { q: {
    2: "知覚は世界の完全なコピーで、目に入ったものがそのまま見える。",
    3: "ふつうの耳をもつ人なら同じ音はひとつにしか聞こえないので、1人がうそをついているにちがいない",
    4: "明るい写真で目が少しこわれて、最初に見えた色がそのまま目に残っているから。"
  }, x: {
    0: "色にこれほど確信がある目撃者がまちがうはずはないので、動画のほうがにせものにちがいない",
    1: "カメラのレンズがこわれている。よいカメラなら、いつも人の目と同じ色で写すはずだから。"
  } },
  "lps6": { q: {
    0: "試合の中を歩くゴリラを見つける",
    2: "電話で話していると目がさえて、道路の上のものがよりはっきり見えるから。",
    3: "長く待たせたことを責められないように、店の人がうそをついた",
    4: "注意を向けると部屋全体が明るくなり、すべてに一度に気づけるから。"
  }, x: {
    0: "手はハンドルに、目はずっと道路にあるので、ハンズフリー通話は完全に安全で、運転には何の問題もない",
    1: "専門家は画像のすみずみまでていねいに見るので、全員がすぐに気づく。"
  } },
  "lps7": { q: {
    0: "見せた映像の長さ",
    1: "事故のあとでにげた2台目の車",
    2: "目撃者は、裁判で緊張すると、たいてい自分を守るためにうそをつくから。",
    3: "質問で記憶がより正確になり、目撃者がもっとくわしく話せる",
    4: "ビデオのように保存され、うすれはしても中身は変わらないから。"
  }, x: {
    0: "子どもの記憶が完ぺきで、遠くから本当にその場面をはっきり見ていたから",
    1: "危なくない。標識がなかったなら、ただ「いいえ」と言えばそれで全部終わりだから。"
  } },
  "lps8": { q: {
    1: "本を読んで、書いてあることをそのまま覚えて学ぶこと",
    3: "そのカフェのコーヒーがまずく、おなかがいたくなる"
  }, x: {
    0: "新聞を見せないように、ほかは何も変えずに、家からずっとかくしておく",
    1: "待合室でドリルの音をずっと大きく流し、子どもがいつも聞いて、すぐに慣れるようにする。"
  } },
  "lps9": { q: {
    1: "ミルクの出る針金の母親のところにずっと",
    2: "赤ちゃんに大事なのは食べ物だけで、ぬくもりは関係ない。",
    4: "ミルクを多くあたえすぎて、子ザルが何週間も病気になったから。"
  }, x: {
    0: "だっこしすぎると赤ちゃんに悪いので、決まった時間にミルクとおむつだけにするのが、きずなにとってもいちばん安全",
    1: "泣いても放っておくと、自分で落ち着くことを早く学ぶので、そのぶん早く自立する。"
  } },
  "lps10": { q: {
    0: "島のめずらしい動物や植物をさがして、映画にとるため",
    2: "怒りという気持ちがまったくない場所も、世界にはあると分かった。",
    3: "落ち着いた顔はいつも落ち着いた心を表すので、韓国の社員は会議のあいだ怒りをまったく感じていない",
    4: "フォレの人には文字がなかったので、話をどれだけ覚えるかをためしたかったから。"
  }, x: {
    0: "顔はそもそも基本の感情を決して示さないので、顔を読むAIはどの文化でも、どの場面でもかならず失敗する",
    1: "ブラジル人は韓国人と基本の情動がもともとちがうので、会議の大きな声と身ぶりは、韓国人が仕事で感じることのない、べつの種類の怒りをいつも表している。"
  } },
  "lps11": { q: {
    0: "同じ大学のほかの本当の参加者",
    3: "集団はたいてい正しいので、会議のあとで上司に1人でこっそり話す",
    4: "すわっていた場所が遠くて、どの線がいちばん長いのかはっきり見えなかったから。"
  }, x: {
    0: "200人がすでに賛成しているので、1つのレビューでは何も変わらない"
  } },
  "lps12": { q: {
    4: "ショックが本物で、何人かの参加者がひどいけがをしたことが、あとで分かったから。"
  }, x: {
    0: "もっときびしい服従の決まり。社員が命令にすぐしたがい、質問で時間をむだにしないように",
    1: "看護師はいつも医師にそのまましたがうべき。医師のほうが学んでいて、法の責任も負うから。"
  } },
  "lps13": { q: {
    1: "だれもがはっきりした1つの箱に入り、箱どうしはまざらない。",
    2: "年をとるほど不安が強くなり、人と合わなくなる。",
    3: "クイズは正確なので、問題はタイプが4つでは少なすぎることだけ",
    4: "新しい行動をむりにすると内気が強くなるので、性格が一晩で自然に変わるのを待つ"
  }, x: {
    0: "人は18歳から決して変わらないので、担当者の判断は証拠にもとづいた公平なものだ",
    1: "そのとおり。人格は30歳ごろで固まるので、だらしなさを受け入れて、これからの生活をそれに合わせるほうがよい。"
  } },
  "lps14": { q: {
    1: "テストのあいだどきどきが続くように、コーヒーをたくさん飲むこと",
    2: "終わるまでもっとがんばり、だれにも話さない。",
    4: "努力こそつかれのいちばんの薬なので、休まずにもっと長く働くべきだと賛成する"
  }, x: {
    0: "どんなプレッシャーも集中と記憶をかならず下げるので、まったくない方が、生徒はいつもずっと速く学ぶ",
    2: "仕事のストレスは少しでも集中を下げるので、ストレスがゼロになれば、社員の成績はかならず上がる。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('psy101', '2027-02', {
  "lps1": {"now":["A viral post says people use only 10 percent of their brains, and thousands share it.","Many popular beliefs about the mind fail when tested. Checking claims with evidence is what made psychology a science."],"nowj":["「人は脳を10％しか使っていない」という投稿が何千回も共有される。","心についての多くの俗説は、試すとまちがっている。根拠で確かめることが、心理学を科学にした。"]},
  "lps4": {"now":["A friend's personality seems to change after a head injury in a sports accident.","Gage's case first showed that the front of the brain shapes self-control. The same link still guides brain injury care."],"nowj":["スポーツの事故で頭をけがした友だちの性格が変わったように見える。","ゲージの例は、脳の前の部分が自分をおさえる力を形づくると最初に示した。同じつながりが今も脳のけがの治療を導く。"]},
  "lps5": {"now":["Two people watch the same video clip and describe completely different colors or events.","Like the dress, the brain fills in what it expects. Different assumptions still lead to different perceptions."],"nowj":["2人が同じ動画を見て、まったくちがう色や出来事を語る。","ドレスと同じく、脳は予想したものでうめる。ちがう前提は今もちがう見え方につながる。"]},
  "lps6": {"now":["You walk while texting and miss a friend waving at you right in front of you.","Focused attention makes us blind to unexpected things, as the gorilla study showed. That limit still causes accidents."],"nowj":["歩きながらメッセージを打ち、目の前で手をふる友だちに気づかない。","ゴリラの研究が示したように、集中すると予想外のものが見えなくなる。その限界は今も事故を起こす。"]},
  "lps2": {"now":["You can't remember where you parked because you were on the phone when you left the car.","Memory needs encoding with attention. If you never noticed, there is nothing stored to recall, then and now."],"nowj":["車を降りるとき電話していて、どこにとめたか思い出せない。","記憶は注意して取りこむことが要る。気づかなければ、思い出すものは昔も今もしまわれていない。"]},
  "lps7": {"now":["A news interviewer asks a witness, \"How fast was the car speeding?\"","Loftus showed word choice can change memories. Leading questions still shape what witnesses report."],"nowj":["ニュースの記者が目撃者に「車はどれくらいの速さで暴走していた？」と聞く。","ロフタスは、言葉の選び方で記憶が変わると示した。誘導する質問は、今も証言を形づくる。"]},
  "lps8": {"now":["Your phone's notification sound makes you reach for it before you think.","Like Pavlov's bell, a signal paired with reward triggers a response. Apps still use this learning on purpose."],"nowj":["スマホの通知の音で、考える前に手がのびる。","パブロフのベルのように、ごほうびと結びついた合図が反応を起こす。アプリは今もこの学習をわざと使う。"]},
  "lps9": {"now":["Hospitals encourage parents to hold newborns skin to skin.","Harlow showed comfort, not just food, builds attachment. Kangaroo care follows that same finding."],"nowj":["病院は、生まれたばかりの赤ちゃんを肌と肌でだくようすすめる。","ハーロウは、食べ物だけでなく、ぬくもりが愛着を育てると示した。カンガルーケアは同じ発見に従っている。"]},
  "lps3": {"now":["A company pays a bonus for every report, and employees start rushing low-quality work.","Outside rewards can crowd out interest in the task itself. Balancing extrinsic and intrinsic motivation still matters at work."],"nowj":["会社がレポート1本ごとにボーナスを出すと、社員は質の低い仕事を急ぐようになる。","外からのごほうびは、仕事そのものへの関心を押しのけうる。外と内のやる気の釣り合いは、今も職場で大事。"]},
  "lps10": {"now":["Emojis for joy, anger and sadness are understood across languages.","Ekman found basic expressions are recognized worldwide. That shared code is why simple faces still communicate across cultures."],"nowj":["喜び・怒り・悲しみの絵文字は、言葉がちがっても通じる。","エクマンは、基本の表情が世界中で読みとれると見つけた。その共通のしるしのため、簡単な顔は今も文化をこえて伝わる。"]},
  "lps11": {"now":["In a meeting, everyone agrees with the boss's idea, and you keep quiet about your doubts.","Asch showed people go along with a wrong majority. One person speaking up still makes it easier for others."],"nowj":["会議でみんなが上司の案に賛成し、あなたは疑問をだまっている。","アッシュは、人はまちがった多数派に合わせると示した。1人が声を上げると、今もほかの人が言いやすくなる。"]},
  "lps12": {"now":["An employee follows instructions to mislead customers because \"the manager said so\".","Milgram showed ordinary people obey authority even against their values. Naming responsibility is still how people resist."],"nowj":["「上司が言ったから」と、社員が客をだます指示に従う。","ミルグラムは、ふつうの人が価値観に反しても権威に従うと示した。責任をはっきりさせることが、今も抵抗の方法。"]},
  "lps13": {"now":["You were shy as a teenager but became more outgoing after years of working with customers.","Research on the Big Five shows traits shift with age and roles. People still change, slowly, through what they do."],"nowj":["10代では内気だったが、何年も客と働いて人なつこくなった。","ビッグファイブの研究は、特性が年齢や役割で変わると示す。人は今も、することを通してゆっくり変わる。"]},
  "lps14": {"now":["Before a job interview your heart races, and you wonder if it will ruin your performance.","Yerkes and Dodson found moderate pressure helps. Seeing stress as energy, not threat, can still improve performance."],"nowj":["面接の前に心臓がどきどきし、うまくいかないのではと心配になる。","ヤーキーズとドッドソンは、ほどよい圧力が助けになると見つけた。ストレスを脅威でなく力と見ると、今も結果がよくなりうる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('psy101', '2027-02', {
  "lps1": {"1":["A friend says we use only ten percent of our brains. What do brain scans show about this belief?","It is false; we use nearly all of our brains.",["It is true for most people.","We use only half of our brains.","Scans cannot measure it."],"Brain imaging shows activity across nearly the whole brain, so the \"ten percent\" idea is a myth."],"2":["A study finds that exercise improves mood on average. Why are results like this stated as tendencies?","People are complex, so findings are not true for every person.",["Psychologists do not like rules.","Psychologists dislike strict rules, so they prefer soft words that cannot be proven wrong by anyone.","Tendencies are easier to spell."],"People differ, so a finding describes what is usually true, not what is true for every single person."]},
  "lps4": {"1":["Imagine a patient who struggles to plan and control impulses after a head injury. Which job of the frontal lobe was most likely affected?","Plan and control ourselves",["See colors and shapes in front of us","Digest food","Hear music"],"The frontal lobe supports planning, decision-making and self-control."]},
  "lps5": {"2":["Two people describe the same optical illusion differently. What idea about perception explains this?","It is the brain’s best guess, not a copy.",["It is a perfect copy of the world.","It only depends on the eyes.","It is the same for everyone."],"Perception is built by the brain from senses and experience, so it is an interpretation, not a recording."]}
}, {
  "lps1": {"1":["友だちが、人は脳の10%しか使っていないと言う。脳の画像は、この説について何を示している？","まちがい。ほぼすべてを使っている。",["ほとんどの人には正しい。","半分しか使っていない。","画像では測れない。"],"脳の画像では、脳のほぼ全体が働いている。「10%」の説は作り話。"],"2":["ある研究で、運動が平均して気分をよくするとわかった。こうした結果が「傾向」として言われるのはなぜ？","人は複雑で、すべての人にあてはまるわけではないから。",["心理学者は決まりがきらいだから。","心理学者はきびしい決まりがきらいで、だれにもまちがいと言われないやわらかい言い方をえらぶから。","傾向のほうがつづりやすいから。"],"人はそれぞれちがうので、発見は「ふつうはそうだ」を表し、一人ひとりすべてにあてはまるわけではない。"]},
  "lps4": {"1":["頭のけがのあと、計画を立てたり衝動をおさえたりするのが苦手になった患者を考える。前頭葉のどの働きが影響を受けた可能性が高い？","計画を立て、自分をおさえること",["目の前の色や形を正しく見分けること","食べ物を消化すること","音楽を聞くこと"],"前頭葉は、計画・決定・自分をおさえることを支える。"]},
  "lps5": {"2":["2人が同じ錯視をちがうように説明する。これを説明する知覚についての考えは？","知覚はコピーではなく、脳のいちばんの推測だ。",["知覚は世界の完全なコピーだ。","知覚は世界の完全なコピーで、目に入ったものがそのまま見える。","知覚はだれでも同じだ。"],"知覚は感覚と経験から脳が組み立てるもので、記録ではなく解釈。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('psy101', '2027-02', {"lps9":{"2":["Baby monkeys could go to a wire \"mother\" that gave milk or a soft cloth one that gave no food. They drank from the wire one but clung to the cloth one, especially when scared. What does this suggest about the bond?","Comfort and contact, not only food, build it.",["Food alone builds it, since the babies drank from the wire one.","Babies do not need any mother.","Wire feels safer than cloth to babies, so it builds a stronger bond."],"The babies ran to the soft mother when afraid; comfort and contact built the bond, which later research called attachment."]},"lps10":{"2":["People in two countries feel equally happy at good news, but one group smiles widely in public and the other smiles only a little. What best explains the difference?","Each culture teaches rules about when and how strongly to show feelings.",["One group does not feel happiness at all.","Faces for basic feelings are learned only from movies and TV, so each country has its own.","One group is tired."],"Faces for a few basic emotions may be shared, but display rules learned in each culture shape when and how strongly they are shown."]},"lps12":{"2":["A calm man in a lab coat told ordinary volunteers to keep giving what they believed were painful shocks, step by step. Many continued, even while wanting to stop. What does this suggest?","Situations and authority can push ordinary people against their conscience.",["Only cruel people obey bad orders.","People always refuse orders that hurt others, unless they are paid enough money to do it.","Shocks help people learn."],"A calm authority figure and a step-by-step situation were enough to make ordinary people obey, which is why Milgram's study is still discussed."]}}, {"lps9":{"2":["子ザルは、ミルクの出る針金の「母」と、食べ物は出ないやわらかい布の「母」のどちらにも行けた。子ザルは針金の母から飲んだが、こわいときはとくに布の母にしがみついた。きずなについて何が言える？","食べ物だけでなく、ぬくもりとふれあいがきずなを作る。",["針金の母から飲んだので、きずなを作るのは食べ物だけ。","赤ちゃんに母親はいらない。","赤ちゃんには布より針金のほうが安心できるので、針金の母とのきずなが強くなる。"],"こわいとき子ザルはやわらかい母へ走った。きずなを作ったのはぬくもりとふれあいで、のちに「愛着」と呼ばれた。"]},"lps10":{"2":["2つの国の人が、よい知らせに同じくらいうれしく感じる。でも一方は人前で大きく笑い、もう一方は少しだけほほえむ。このちがいをいちばんよく説明するのは？","いつ、どれくらい強く気持ちを見せるかのルールを、文化が教える。",["一方はうれしさをまったく感じない。","基本の気持ちの表情は、映画やテレビだけから学ぶので、国ごとにまったくちがう。","一方はつかれている。"],"基本の気持ちの表情は共通かもしれないが、それぞれの文化で学ぶ「見せ方のルール」が、いつ、どれくらい強く見せるかを形づくる。"]},"lps12":{"2":["白衣の落ち着いた男の人が、ふつうのボランティアに、痛いと信じている電気ショックを少しずつ強くして続けるよう言った。多くの人は、やめたいと思いながら続けた。これは何を示す？","状況と権威は、ふつうの人を良心に反して動かしうる。",["悪い命令にしたがうのは、ひどい人だけ。","人を傷つける命令は、十分なお金をもらわないかぎり、いつもことわる。","ショックは学習を助ける。"],"落ち着いた権威のある人と、少しずつ進む状況だけで、ふつうの人がしたがった。だからミルグラムの研究は今も語られる。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('psy101', '2027-02', {
  "lps12": {"1":["Many volunteers in Milgram's shock study wanted to stop but went on. What does this teach about a promise such as \"I would never obey a harmful order\"?","Feeling uneasy may not be enough, so plan how you would refuse",["Uneasy people tend to stop in the end, so the promise is safe","It is cruel people who go on, so kind people can trust the promise","Nobody can refuse an order, so the promise has no meaning"],"In the best-known version, about two out of three went to the highest level, though many wanted to stop. Pressure from an authority is strong, so it helps to decide in advance what you will say and do."]}
}, {
  "lps12": {"1":["ミルグラムの電気ショックの実験では、多くの人がやめたいと思いながら続けた。「ひどい命令には、自分なら絶対したがわない」という約束について、何が学べる？","いやだと感じるだけでは足りないかもしれず、断り方を先に決めておく",["いやだと感じた人は最後には必ずやめるので、約束は信じてよい","続けるのは残酷な人だけなので、やさしい人の約束は信じてよい","命令を断れる人は1人もいないので、約束をしても意味がない"],"いちばん知られた条件では、およそ3人に2人が最も強いレベルまで進んだ。やめたい人も多かった。権威の力は強いので、何と言ってどう断るかを先に決めておくと助けになる。"]}
});
