/* PSY 105 心理学概論Ⅰ：心のしくみ（Survey of Psychology I: How the Mind Works）。2026-12-30 本人「内容はげんらいだいがくにのせて」「すべては自然な日本語にすること」。
   心理学の土台を、分野の順に14講で見わたす：歴史 → 学派 → 研究法 → 統計と倫理 → 神経 → 脳 → 感覚 → 知覚 → 学習 → 記憶 → 言語 → 思考 → 動機づけ → 感情。
   PSY 101 心理学入門（有名な研究の物語14）とは別の科目：こちらは用語と考え方の地図。学習目標がちがうので、PSY 101 は変えない。続きは PSY 115 心理学概論Ⅱ。
   本籍は教養学科（la）。depts.js が share で心理学科へ渡すので、depts.js より前に読む（PSY 130 と同じ）。
   本文はオリジナル（AI と一緒に）。ほかの本や資料の文・図・問題は写していない。古い説は今の研究で直した（各講の refs。2026-12）。
   形：bd / bdj は印つきの本文（app.js bodyHtml：# 見出し・- ことば・> 例・? やってみよう・! 思いちがい）。m / mj は続きの節（自由に読む用語）。 */
(() => {
  const la = (window.LANG_PACKS || {}).la; if (!la || !la.levels) return;
  const ID = 'psy105';
  if (la.levels.some(l => l.subjects.some(x => x.id === ID))) return;
  const sj = { id: ID, code: 'PSY 105', title: '心理学概論Ⅰ：心のしくみ', titleT: 'Survey of Psychology I: How the Mind Works', credits: 3, cat: 'gen', area: 'society', fac: 'soc', ga: 'soc' };
  (la.levels.find(l => l.id === 'S1') || la.levels[0]).subjects.push(sj);
  const SRC = 'Original text written for Genrai Academy (AI-assisted), based on published studies in psychology. Checked 2026-12.';
  const units = [], J = {}, F = {};
  // 問いは [英語の問い, 正解, [まちがい3つ], なぜ, 日本語の問い, 正解, [まちがい3つ], なぜ]
  const en = a => a.map(([q, r, bad, why]) => ({ q, a: r, bad, why, star: 3 }));
  const ja = a => a.map(r => r.slice(4));
  const plain = s => s.split('\n').map(l => l.replace(/^[#\->!?] /, '').replace(' ｜ ', ' ')).join('\n');   // 印を外した本文（検索・時間の計算・道具が読む）
  const L = (n, o) => {
    const id = ID + 'u' + n;
    units.push({ id, title: o.t[0], titleT: o.t[1], icon: o.ic, kind: 'read', hook: o.hk[0], text: plain(o.bd), more: o.m, src: SRC, gloss: [], qs: en(o.qa), fx: en(o.xa), refs: o.refs });
    J[id] = { h: o.hk[1], x: plain(o.bdj), m: o.mj, q: ja(o.qa), fx: ja(o.xa) };
    F[id] = Object.assign({ bd: o.bd, bdj: o.bdj }, o.f);
  };

  // ---- 1. 心理学とは ----
  L(1, { ic: '🧭', t: ['心をどう調べるか：哲学から科学へ', 'How to study a mind: from philosophy to science'],
    hk: ['Is astrology less scientific because of its topic, or because of its method?', '星占いが科学でないのは、題材のせい？ それとも調べ方のせい？'],
    bd: `# A science is defined by its method
Psychology is the science of mind and behavior. What makes it a science is not the topic but the method: a claim must be stated so that observation could show it to be wrong.
- Behavior: anything a person does that can be observed, including speech, heart rate and brain activity
- Mind: inner processes such as thinking, feeling and remembering, studied through behavior
# Two old roads
Long before laboratories, philosophers asked where knowledge comes from.
> Reason first: Plato, later Descartes
> Experience first: Aristotle, later Locke
Descartes held that mind and body are two different things that affect each other. This is called dualism. Locke compared the newborn mind to blank paper on which experience writes. Kant answered that a mind needs built-in ways of organizing, or experience would be only noise.
? “Babies learn faces only because they see many of them.” Whose side is this? ｜ Locke’s. Experience does the writing.
# What survived
Modern psychology kept both halves. It respects experience, so it collects data. It also asks what the mind brings with it. The two sides still argue today, but now with data.
! Philosophy was not simply replaced. It asked the questions that experiments now test.`,
    bdj: `# 科学かどうかは、調べ方で決まる
心理学は、心と行動の科学です。科学にしているのは、題材ではなく方法です。「観察の結果しだいでは、まちがいだと分かる」形で主張を立て、確かめます。
- 行動：外から観察できるすべて。話す、歩くのほか、心拍や脳の活動も入る
- 心：考える、感じる、覚えるなどの内側の働き。行動を手がかりに調べる
# 古くからある2つの道
実験室ができるずっと前から、哲学者は「知識はどこから来るか」を問いました。答えは、大きく2つに分かれます。
> 頭で考える力を重く見る：プラトン、のちのデカルト
> 経験を重く見る：アリストテレス、のちのロック
デカルトは、心と体は別のもので、たがいに影響し合うと考えました。これを心身二元論と言います。ロックは、生まれた時の心を白紙にたとえ、経験がそこに書きこむと考えました。カントは、この2つをつなごうとしました。知識は経験から始まります。でも、心に初めから整理する働きがなければ、経験はばらばらのままだと考えたのです。
? 「赤ちゃんが顔を見分けるのは、たくさん見たからだ」。だれの側の考え？ ｜ ロック。経験が書きこむ、という考え。
# 今に残ったもの
今の心理学は、両方を受けつぎました。経験を大切にするので、データを集めます。同時に、心が生まれた時から何を持っているのかも、問いつづけています。
! 哲学は古くなって捨てられた、のではありません。哲学の問いを、今は実験で確かめています。`,
    m: [['The Middle Ages', 'Christian thinkers carried the two roads on. Augustine, close to Plato, looked inward at his own mind and wrote “believe so that you may understand.” Aquinas, close to Aristotle, held that knowledge begins with the senses and that soul and body form one person.'],
      ['Aristotle’s laws of association', 'Aristotle noticed that one memory calls up another when the two are similar, opposite, or were close together in time or place. Locke’s followers built on this, and it still lives in theories of learning and memory.'],
      ['Wolff and Kant', 'Christian Wolff divided the mind into knowing and desiring, and used the word “psychology” in the titles of two books. Kant spoke of three powers: knowing, feeling and desiring. Interestingly, Kant doubted that psychology could ever become a true natural science, because he thought inner life could not be measured.']],
    mj: [['中世の2人', '2つの道は、キリスト教の思想家に受けつがれました。プラトンに近いアウグスティヌスは、自分の心の内側を見つめ、「理解するために信じなさい」と書きました。アリストテレスに近いトマス・アクィナスは、知識は感覚から始まり、魂と体が合わさって1人の人間になると考えました。'],
      ['アリストテレスの連合の法則', '1つのことを思い出すと、別のことも浮かびます。アリストテレスは、似ているもの（類似）、反対のもの（対比）、時や場所が近かったもの（接近）がつながると考えました。ロックのあとの人たちがこれを広げ、今の学習や記憶の理論にも生きています。'],
      ['ヴォルフとカント', 'ヴォルフは、心の働きを「知ること」と「求めること」に分け、「心理学」を題に入れた本を2冊書きました。カントは「知る・感じる・求める」（知・情・意）の3つで考えました。ただしカント自身は、心の中は数で測れないので、心理学は本当の自然科学にはなれないと見ていました。']],
    qa: [
      ['A website says, “Our method is scientific because it is about the brain.” What is the best reply?', 'The topic does not decide it; how claims are tested does', ['Right, brain topics are always scientific', 'Science must study things that can be touched', 'It becomes scientific once many people believe it'], 'Science is a way of testing claims, not a list of topics.',
        'あるサイトに「脳の話なので、私たちの方法は科学的です」とある。いちばんよい返事は？', '題材ではなく、主張をどう確かめたかで決まる', ['脳を扱うものなら、科学的と言ってよい', '手でさわれるものを扱う時だけ、科学になる', '多くの人が信じるようになれば、科学的になる'], '科学は題材の一覧ではなく、主張を確かめる方法のこと。'],
      ['Which claim can be tested in the way psychology requires?', '“People who sleep eight hours recall more words than people who sleep four.”', ['“Everything in life happens for a deep reason, even if we do not see it.”', '“True love cannot be explained to a person who has not felt it.”', '“Your hidden self knows the answer.”'], 'We can imagine a result that would show it to be wrong. The others fit any result.',
        '心理学の方法で確かめられる主張はどれ？', '「8時間寝た人は、4時間の人より多くの単語を思い出す」', ['「目に見えなくても、すべての出来事には、必ず何か深い意味がある」', '「本物の愛は、説明できない」', '「隠れた本当の自分が、答えを知っている」'], 'まちがいだと分かる結果を思いうかべられる。ほかの3つは、どんな結果にも合ってしまう。'],
      ['Two parents argue. A: “Our son is good at music because we played it at home.” B: “Without an ear that sorts sounds, all that music would be noise.” How do their views differ?', 'A stresses experience; B stresses what the mind brings', ['A trusts data, while B believes that science is impossible', 'A separates mind from body, and B joins them', 'Both say that experience alone is enough'], 'A is close to Locke’s blank paper. B is close to Kant’s organizing mind.',
        '父「家で音楽を流したから、息子は音楽が得意だ」。母「音を整理する耳がなければ、流しても雑音のまま」。2人の考えの違いは？', '父は経験を、母は心がもともと持つ働きを重く見る', ['父は体と心を別のものと見て、母は1つのものと見る', '父はデータを信じ、母は心は調べられないと言う', '2人とも、経験がすべてを決めるという点では同じである'], '父はロックの「白紙」に近く、母はカントの「整理する働き」に近い。'],
      ['Why does psychology count heart rate and brain activity as behavior?', 'They can be observed and measured from outside', ['They show exactly what a person is thinking', 'They are controlled on purpose', 'They are the same thing as feelings'], 'With the right tool anyone can record them. They are clues to the mind, not the mind itself.',
        '心理学で、心拍や脳の活動も「行動」に入れるのはなぜ？', '道具を使えば、外から観察し、測れるから', ['その人の考えていることが、そのまま正確に読み取れるから', '本人がわざと動かしているので、気持ちが表れるから', '感情そのものと同じだから'], '測れるので手がかりになる。ただし、心そのものではない。'],
      ['If mind and body are two separate things, as Descartes held, which everyday fact is hardest to explain?', 'Coffee, a drink, changes how clearly we think', ['Two people can like different kinds of music', 'We can count things that we cannot see', 'A person’s height is easy to measure'], 'If they are separate, how does a chemical change a thought? This is the mind–body problem.',
        '心と体がまったく別のものだとすると、説明がいちばんむずかしい日常の事実は？', 'コーヒーを飲むと、頭の働きが変わる', ['同じ曲を聞いても、人によって好みが分かれる', '目に見えないものの数も、道具があれば数えられる', '身長は、ものさしを使えばかんたんに測れる'], '別のものなら、体に入れた物質がなぜ考えを変えるのか。これが「心身問題」。']],
    xa: [
      ['A fortune-teller says, “You will meet someone important this year.” Why is this hard to test?', 'Almost any year would seem to prove it true', ['It is about the future, and science never predicts', 'It is too short a sentence', 'It was said to a single person'], 'A testable claim must be able to fail.',
        '占い師に「今年、大切な人に出会います」と言われた。この言葉を確かめにくいのは、なぜ？', 'どんな1年でも、当たったように見えるから', ['未来の話で、科学は未来を予測しないから', '言葉が短すぎて、どの年のことか分からないから', '1人にしか言っていないので、人数が足りないから'], '確かめられる主張は、外れることもできる主張。'],
      ['A teacher says, “A child is a notebook. We only have to write well.” What would Kant add?', 'The notebook sorts and shapes what is written in it', ['The notebook is already full at birth, so nothing can be added', 'Notebooks and children cannot be compared', 'The first page matters most'], 'The mind takes an active part in making experience.',
        '先生が「子どもはノートだ。よいことを書きこめばよい」と言う。カントなら、何をつけ加える？', 'ノートのほうも、書かれることを整理し形づくる', ['ノートは生まれた時にもう全部書かれていて、足せない', '子どもは生き物なので、ノートと比べることはできない', '大事なのは最初の1ページで、あとは何を書いても同じだ'], '心は受け取るだけでなく、経験を形づくることに加わる。']],
    f: { b: 'Psychology is the science of mind and behavior. The method, not the topic, makes it a science.', bj: '心理学は、心と行動の科学。科学にしているのは、題材ではなく調べ方。',
      s: ['A testable claim can turn out wrong.', 'Two roads: reason and experience.', 'Today’s psychology uses both.'], sj: ['確かめられる主張は、外れることもできる。', '理性を重く見る道と、経験を重く見る道があった。', '今の心理学は、両方を受けついでいる。'],
      k: ['method', 'dualism', 'blank paper'], kj: ['方法', '心身二元論', '白紙'],
      pre: ['What makes a study scientific?', ['Its topic', 'Its method', 'The fame of the researcher'], 'Its method. The same topic can be studied scientifically or not.', 1],
      prej: ['研究を「科学」にするものは？', ['題材', '調べ方', '研究者の有名さ'], '調べ方。同じ題材でも、科学的に調べることも、そうでないこともできる。', 1],
      tr: 'Write one belief you have about people. Then write a result that would show it to be wrong.', trj: '人について信じていることを1つ書き、「こうなったら、まちがいだと分かる」という結果も書く。',
      tm: 'Belief: people are kinder on sunny days. It would be wrong if people gave the same amount of help on rainy days.', tmj: '信じていること：晴れの日は人が親切になる。雨の日にも同じくらい手助けが見られたら、まちがいだと分かる。',
      now: ['Ads often say “scientifically proven.”', 'Ask how it was tested, and what result would have counted against it.'], nowj: ['広告の「科学的に証明」。', 'どう確かめたか、どんな結果なら外れだったかを聞いてみよう。'] },
    refs: ['Stanford Encyclopedia of Philosophy: “René Descartes”, “John Locke”, “Kant’s View of the Mind”. https://plato.stanford.edu/', 'Augustine, Sermon 43 (“crede ut intellegas”). https://www.augustinus.de/crede-ut-intellegas/'] });

  // ---- 2. 学派 ----
  L(2, { ic: '🔭', t: ['6つの見方：学派と今の心理学', 'Six ways of looking: the schools of psychology'],
    hk: ['One boy is afraid of dogs. How many different explanations can there be?', '犬をこわがる男の子が1人。説明はいくつできる？'],
    bd: `# A laboratory opens
In 1879 Wilhelm Wundt opened a psychology laboratory in Leipzig. Trained people reported their experience under controlled conditions. This is called introspection. His student Titchener went further and tried to list the elements of consciousness: parts such as “red” or “heavy” that cannot be divided further.
> Structuralism: What is consciousness made of?
> Functionalism (William James): What is it for? How does it help us live?
# Four answers to introspection
Reports of inner experience often disagreed, and nobody could check them. New schools looked elsewhere.
- Psychoanalysis (Freud): look at the unconscious, wishes and conflicts we do not notice
- Behaviorism (Watson, Skinner): study only behavior that can be observed
- Gestalt psychology: the whole is different from the sum of its parts
- Cognitive psychology: study the mind as a system that processes information
? A tune sung higher is still the same tune, though every note has changed. Which school loves this example? ｜ Gestalt. We hear the pattern, not separate notes.
# Today: one question, many levels
Few psychologists now belong to a school. They choose the level that fits the question: brain, learning, thinking, society.
! The newest view did not prove the older ones useless. Each kept a tool that is still in use.`,
    bdj: `# 実験室ができる
1879年、ヴントがドイツのライプツィヒに心理学の実験室を開きました。訓練を受けた人が、決められた条件で自分の経験を報告します。これを内観と言います。弟子のティチェナーは、さらに意識の「要素」を並べ上げようとしました。「赤い」「重い」のような、それ以上分けられない部品をさがしたのです。
> 構成主義：意識は、何でできているか
> 機能主義（ジェームズ）：意識は、何の役に立つか
# 内観への4つの答え
内観には、弱点がありました。自分の心の中についての報告が人によって食い違っても、どちらが正しいかを、ほかの人が確かめられません。そこで、別の所に目を向ける学派が出ました。
- 精神分析（フロイト）：自分で気づかない願いや葛藤、つまり無意識を見る
- 行動主義（ワトソン、スキナー）：外から観察できる行動だけを調べる
- ゲシュタルト心理学：全体は、部分の寄せ集めとは違う
- 認知心理学：心を、情報を処理するしくみとして調べる
? 曲を高く歌うと、音は全部変わるのに同じ曲に聞こえる。この例を好むのは？ ｜ ゲシュタルト心理学。1つ1つの音でなく、まとまりを聞いている。
# 今は、1つの問いをいくつもの高さから
今、1つの学派だけに属する心理学者は多くありません。同じ行動も、脳の働き、学習、考え方、社会のように、細かい所から広い所まで、いくつもの「高さ」で見ることができます。その中から、問いに合う高さを選びます。
! 新しい見方が、古い見方をむだだと証明したわけではありません。どの学派も、今も使う道具を残しました。`,
    m: [['Was Wundt a structuralist?', 'Many short histories say so. Historians now object: the name “structural psychology” comes from Titchener, and Wundt himself cared more about how the mind actively combines things. He also wrote ten volumes on language, custom and myth.'],
      ['Humanistic and biological views', 'Two more views are common today. The humanistic view (Rogers, Maslow) tries to understand how a person experiences the world here and now, and trusts the power to grow. The biological view looks for causes in the brain, hormones and genes.'],
      ['The stream of consciousness', 'James said that thought is not a chain of pieces but flows like a river. If you cut the river into buckets, you lose the flow. That was his complaint about listing elements.']],
    mj: [['ヴントは構成主義者だったのか', '短い歴史の説明では、そう書かれることがよくあります。今の歴史研究では、これは正確でないとされます。「構成主義」の名はティチェナーのもので、ヴント自身は、心がまとめ上げる積極的な働きを重く見ました。言語や習慣、神話についての10巻の本も書いています。'],
      ['人間性の見方と、生物の見方', '今よく使う見方が、あと2つあります。人間性心理学（ロジャーズ、マズロー）は、その人が「今、ここ」で世界をどう経験しているかを理解しようとし、育つ力を信じます。生物学的な見方は、脳、ホルモン、遺伝子に原因をさがします。'],
      ['意識の流れ', 'ジェームズは、考えは部品をつないだ鎖ではなく、川のように流れると言いました。川をバケツにくみ分けると、流れは消えます。これが、要素を並べるやり方への不満でした。']],
    qa: [
      ['Ken fears dogs. A psychologist asks, “What happened when he met dogs before, and what followed when he ran away?” Which view is this?', 'Behaviorism: past events and consequences', ['Psychoanalysis: hidden wishes and inner conflicts that he does not notice', 'Gestalt psychology: how parts form a whole', 'Structuralism: the elements of fear'], 'The question stays with events and actions that others could observe.',
        '犬をこわがるケンについて、心理学者が「前に犬に会った時、何が起きた？ 逃げたら、どうなった？」と聞いた。どの見方？', '行動主義。過去の出来事と行動の結果を見る', ['精神分析。本人が気づいていない願いや、心の中の葛藤を見る', 'ゲシュタルト心理学。全体のまとまりを見る', '構成主義。こわさを、いちばん単純な感覚に分ける'], 'ほかの人も観察できる出来事と行動だけを聞いている。'],
      ['Why did many researchers give up introspection as the main method?', 'Reports differed, and no one else could check them', ['It cost far more money than experiments with animals', 'It hurt the people who took part', 'It worked only for studying dreams'], 'If two reports conflict and nothing can settle it, the method cannot correct itself.',
        '自分の経験を報告する「内観」が、中心の方法でなくなったのはなぜ？', '報告が食い違っても、ほかの人が確かめられなかった', ['動物の実験より、お金と時間がずっと多くかかった', '参加した人の心を傷つけた', '夢を調べる時にしか使えなかった'], '食い違いを決着させる手がないと、まちがいを直せない。'],
      ['Which question would a functionalist ask about anxiety?', '“What does feeling anxious help a person to do?”', ['“Which simple feelings is anxiety made of?”', '“Which childhood wish is anxiety hiding from the person?”', '“How many seconds does anxiety last?”'], 'Functionalism asks what a mental process is for.',
        '機能主義の人が「不安」について立てる問いはどれ？', '「不安を感じることは、何の役に立っているか」', ['「不安は、どんな単純な感覚の組み合わせか」', '「不安は、子どもの時のどんな願いを隠しているのか」', '「不安は、合図のあと何秒で始まって、何秒続くのか」'], '機能主義は、心の働きが何のためにあるかを問う。'],
      ['Dots in a row look like one line, not like twelve dots. What does this show?', 'We perceive organized wholes, not just separate parts', ['Our eyes are too weak to see small dots one by one', 'We learned the word “line” as children', 'The dots are really joined together'], 'The arrangement creates something that no single dot has.',
        '12個の点を1列に並べると、ばらばらの点ではなく、1本の線に見える。ここから言えることは？', '私たちは、部分でなく、まとまりを見ている', ['目が弱いので、小さな点を1つずつは見られない', '子どもの時に「線」という言葉を習ったせいだ', '点と点は、本当はつながっている'], '並び方が、1つの点にはないものを生み出している。'],
      ['A student cannot sleep before exams. Which plan uses today’s way of mixing views?', 'Look at body rhythm, worries and study habits together', ['Choose one school first and reject any fact that does not fit it', 'Use the newest theory', 'Ask about early childhood'], 'Different levels answer different parts of the question.',
        '試験前に眠れない学生がいる。いくつもの見方を合わせる、今の心理学らしい進め方は？', '体のリズム、心配ごと、勉強の習慣を合わせて見る', ['学派を1つ決めて、それに合わない事実は取り上げない', 'いちばん新しい理論を選び、古い理論は使わないことにする', '小さい時のことだけを聞く'], '高さの違う見方が、問いの違う部分に答える。']],
    xa: [
      ['An app maker asks, “What information does the user notice, hold in mind and then choose?” Which view guides this question?', 'Cognitive: people take in and process information', ['Behaviorist: only the taps and the rewards matter', 'Psychoanalytic: taps show hidden wishes', 'Functionalist: apps exist in order to help people survive'], 'Noticing, holding and choosing are steps of information processing.',
        'アプリの作り手が「使う人は、何に気づき、何を頭に置き、どう選ぶか」を考えている。もとになる見方は？', '認知心理学。人は情報を受け取り、処理している', ['行動主義。押した回数と、ごほうびだけが大事だ', '精神分析。押し方に、隠れた願いが出る', '機能主義。アプリは生きのびるためにある'], '気づく、置いておく、選ぶ、は情報処理の段階。'],
      ['“If you want to know a cake, list the flour, eggs and sugar.” How would a Gestalt psychologist object?', 'The list misses what appears only when they are combined', ['The list is too short, and more ingredients should be named', 'Cakes cannot be studied', 'What matters is who baked it'], 'The whole has qualities that no part has alone.',
        '「ケーキを知りたければ、小麦粉と卵と砂糖を書き出せばよい」。ゲシュタルト心理学の人なら、どう反対する？', '合わさって初めて出てくるものが、表にない', ['材料がまだ足りないので、もっと細かく書き足すべきだ', 'ケーキはおいしさが人で違うので、研究できない', '大事なのは材料でなく、だれがどこで焼いたかだ'], '全体には、どの部分にもない性質がある。']],
    f: { b: 'Schools of psychology disagreed about what to look at. Today we choose the view that fits the question.', bj: '学派の違いは「どこを見るか」の違い。今は、問いに合う見方を選んで組み合わせる。',
      s: ['Structure asks “made of what?”, function asks “for what?”', 'Unconscious, behavior, wholes, information.', 'One person, many levels.'], sj: ['構成主義は「何でできている？」、機能主義は「何のため？」。', '無意識・行動・まとまり・情報処理。', '1人の人を、いくつもの高さから見る。'],
      k: ['introspection', 'behavior', 'information'], kj: ['内観', '行動主義', '認知心理学'],
      pre: ['Someone asks, “What is memory for?” Which school is this closest to?', ['Structuralism', 'Functionalism', 'Behaviorism'], 'Functionalism. It asks what the mind does for us.', 1],
      prej: ['「記憶は、何のためにある？」と問うのは、どの学派に近い？', ['構成主義', '機能主義', '行動主義'], '機能主義。心の働きが何の役に立つかを問う。', 1],
      tr: 'Choose one habit of yours. Explain it in one sentence from two different views.', trj: '自分のくせを1つ選び、2つの違う見方から1文ずつ説明する。',
      tm: 'I check my phone at night. Behaviorist: a new message sometimes rewards me. Cognitive: the light on the screen catches my attention.', tmj: '夜にスマホを見てしまう。行動主義：たまに来る新しい連絡が、ごほうびになっている。認知：画面の光が注意を引いている。',
      now: ['People online argue: “It’s the brain!” “No, it’s society!”', 'They may be answering at different levels, and both may be right.'], nowj: ['ネットの「脳のせいだ」「いや、社会のせいだ」。', '見る高さが違うだけで、両方が合っていることもある。'] },
    refs: ['Titchener, E. B. (1898). The postulates of a structural psychology. The Philosophical Review, 7, 449–465. doi:10.2307/2177110', 'Danziger, K. (1980). The history of introspection reconsidered. Journal of the History of the Behavioral Sciences, 16, 241–262.', 'Watson, J. B. (1913). Psychology as the behaviorist views it. Psychological Review, 20, 158–177. doi:10.1037/h0074428', 'Stanford Encyclopedia of Philosophy: “Wilhelm Maximilian Wundt”. https://plato.stanford.edu/entries/wilhelm-wundt/'] });

  // ---- 3. 研究法 ----
  L(3, { ic: '🧪', t: ['くらべて確かめる：研究の方法', 'Checking by comparing: research methods'],
    hk: ['Children who watch more violent TV are more aggressive. Does TV cause it?', '暴力的な番組をよく見る子ほど、乱暴だった。番組のせい？'],
    bd: `# Describe
The first job is to describe what happens.
- Observation: watch behavior, often in its natural place. Real, but causes stay unclear
- Case study: study one person or a few in depth. Rich, but hard to generalize
- Survey: ask many people. The sample must represent the whole population
# Relate
A correlation shows whether two things move together. The number r runs from −1 to +1.
> r = +0.6: when one goes up, the other tends to go up
> r = −0.7: when one goes up, the other tends to go down. This link is stronger than +0.6
But moving together is not causing. The cause may run the other way, or a third variable may move both.
? Where more ice cream is sold, more people drown. Why? ｜ Hot weather, a third variable, raises both.
# Test the cause
Only an experiment shows causes well. The researcher changes one thing and keeps the rest the same. For example, draw lots for a phone group and a no-phone group, then compare their sleep.
- Independent variable: what the researcher changes
- Dependent variable: what is measured
- Random assignment: chance decides who joins which group, so other differences even out
! Random assignment is not random sampling. Sampling chooses who is in the study. Assignment chooses their group.`,
    bdj: `# ありのままを書く
最初の仕事は、何が起きているかを書くことです。
- 観察法：行動を見て記録する。自然な場面で見られるが、原因は分かりにくい
- 事例研究：1人か少人数を深く調べる。くわしいが、ほかの人に広げにくい
- 調査法：多くの人にたずねる。答える人（標本）が、全体（母集団）を代表していることが大事
# つながりを見る
2つのものが一緒に変わるかを見るのが相関です。相関係数 r は、−1から+1までの数です。
> r＝+0.6：片方がふえると、もう片方もふえやすい
> r＝−0.7：片方がふえると、もう片方はへりやすい。つながりは+0.6より強い
ただし、一緒に変わることと、原因であることは違います。向きが逆かもしれず、別の「第3の変数」が両方を動かしているかもしれません。
? アイスがよく売れる時期ほど、水の事故が多い。なぜ？ ｜ 「暑さ」という第3の変数が、両方をふやす。
# 原因を確かめる
原因をいちばんよく示せるのは実験です。1つだけを変え、ほかはそろえます。たとえば、くじで「寝る前にスマホを見る組」と「見ない組」を作り、眠りを比べます。
- 独立変数：研究者が変えるもの
- 従属変数：結果として測るもの
- 無作為割り当て：どの組に入るかを、くじで決める。ほかの違いが平均してそろう
! 無作為割り当てと、無作為抽出は別です。抽出は「だれを調べるか」、割り当ては「どの組に入れるか」。`,
    m: [['Two kinds of validity', 'Internal validity asks: did this really cause that? External validity asks: does it also hold outside the laboratory? A strict laboratory is strong on the first and often weaker on the second. Observation in daily life is often the reverse.'],
      ['When something else changes too', 'If the new textbook group also had a better teacher, we cannot tell which one helped. The two are confounded. Good experiments keep such things equal.'],
      ['Expectations', 'People who know the aim may act to fit it. Researchers may also give small hints without noticing. In a double-blind study neither the participants nor those who meet them know who is in which group.'],
      ['Biased samples', 'An online survey about internet use misses those who are rarely online. If only people with strong feelings reply, the result leans. More answers do not repair a sample that leans.']],
    mj: [['2つの妥当性', '内的妥当性は「本当にこれが原因か」、外的妥当性は「実験室の外でも成り立つか」です。きびしく整えた実験室は前者に強く、後者に弱くなりがちです。日常の観察は、その逆になりがちです。'],
      ['一緒に変わってしまうもの（交絡）', '新しい教科書の組だけ、先生も上手だったとします。どちらのおかげか分かりません。このように2つがからまることを交絡と言います。よい実験は、こうしたものをそろえます。'],
      ['期待の影響', '目的を知った参加者は、それに合わせて動くことがあります。研究者も、気づかずに合図を出すことがあります。だれがどの組かを、参加者にも、接する人にも知らせない方法を、二重盲検法と言います。'],
      ['かたよった標本', 'ネットの使い方をネットで調べると、あまり使わない人が抜けます。強い意見の人だけが答えても、かたよります。かたよった標本は、人数をふやしても直りません。']],
    qa: [
      ['In a survey, teenagers who use their phones more sleep less. A parent says, “So phones cause bad sleep.” What is the best reply?', 'Maybe, but those who cannot sleep may turn to their phones', ['No, because a correlation shows that there is no cause', 'Yes, because the survey was large', 'Only a case study could prove such a cause'], 'The direction may be reversed, or something like stress may drive both.',
        '調査で、スマホを長く使う10代ほど、ねむる時間が短かった。親が「やはりスマホのせいだ」と言う。いちばんよい返事は？', 'そうかもしれないが、眠れないから使うのかもしれない', ['相関が出たのだから、原因ではないと分かる', '人数の多い調査なので、そのとおりだ', '事例研究をすれば、原因だと証明できる'], '向きが逆かもしれないし、ストレスなどが両方を動かしているかもしれない。'],
      ['Which correlation shows the strongest link?', 'r = −0.80', ['r = +0.65', 'r = +0.10', 'r = 0.00'], 'Strength is the distance from zero. The sign only shows the direction.',
        '2つのもののつながりが、いちばん強いことを示す相関係数は？', 'r＝−0.80', ['r＝+0.65', 'r＝+0.10', 'r＝0.00'], '強さは0からの遠さで決まる。符号は、向きを示すだけ。'],
      ['A teacher lets students choose: music while studying, or silence. The music group scores higher. What is the main problem?', 'The groups may have differed from the start', ['Test scores cannot be used as a dependent variable', 'Music is not an independent variable', 'There should be only one group'], 'Students who choose music may already differ. Chance, not choice, should decide.',
        '勉強のしかたを「音楽を聞きながら」と「静かに」から、生徒が自分で選んだ。テストの点は、音楽の組のほうが高かった。「音楽のおかげだ」と言うには、何がいちばんの問題？', '2つの組が、初めから違っていたかもしれない', ['テストの点は、従属変数として使うことができない', '音楽は、独立変数にならない', '組は1つにして、全員に音楽を聞かせるべきだった'], '音楽を選ぶ生徒は、もともと違うかもしれない。選ばせず、くじで決める。'],
      ['A researcher gives half the class a nap and then tests everyone’s memory. What is the independent variable?', 'Having a nap or not', ['The memory score', 'The number of students', 'The students’ usual sleep'], 'It is the thing the researcher changes. The score is what is measured.',
        'クラスの半分には昼寝をさせ、残りの半分は起きていてもらった。そのあと、全員に同じ記憶テストをした。独立変数はどれ？', '昼寝をしたか、しなかったか', ['記憶テストで思い出せた数', 'クラスの人数', '生徒のふだんの睡眠'], '研究者が変えるのが独立変数。点数は、測る側（従属変数）。'],
      ['You want to know how wild monkeys share food. Which method fits best, and what is its limit?', 'Natural observation; it cannot show causes well', ['An experiment; it is never natural enough to be useful', 'A survey; monkeys may not answer honestly', 'A case study; it covers too many animals'], 'Natural behavior is the question here, so watch it. Just do not claim causes.',
        '野生のサルが食べ物をどう分けるかを知りたい。合う方法と、その限界は？', '自然観察。ただし、原因まではよく分からない', ['実験。ただし、不自然なので何の役にも立たない', '調査。ただし、正直に答えないかもしれない', '事例研究。ただし、数が多くなりすぎる'], '自然な行動を知りたいので、観察が合う。原因を言い切らないこと。']],
    xa: [
      ['Towns with more police officers have more crime. What else should you check first?', 'The size of the town, which could raise both', ['Whether officers commit most of the crimes', 'Whether the correlation is negative', 'Whether fewer police would bring crime down'], 'Population is a likely third variable.',
        '警察官の多い町ほど、犯罪の件数が多かった。まず確かめたいことは？', '町の人口。両方をふやしているかもしれない', ['犯罪の多くを、警察官がしているかどうか', '相関がマイナスかどうか', '警察官をへらせば、犯罪もへるかどうか'], '人口が、第3の変数である見こみが大きい。'],
      ['A drink maker tests its “focus drink.” Staff who know which cup holds the drink smile more when they hand it over. What should change?', 'Staff should not know which cup is which', ['Staff should smile at nobody and stay silent', 'More people should taste it', 'Drinkers should be told the aim first'], 'Blinding both sides removes the hint.',
        '会社が「集中ドリンク」を試す。どちらが本物かを知る係は、本物を渡す時に、つい笑顔になる。直すべきことは？', '係にも、どちらが本物か知らせない', ['係は、だれに対しても笑わず、口もきかない', '飲む人の数を、今の何倍にもふやしておく', '飲む人に、どちらを売りたいのかを先に伝える'], '両方に知らせない二重盲検法なら、合図が消える。']],
    f: { b: 'Correlation shows that two things move together. An experiment with random assignment tests what causes what.', bj: '相関は「一緒に変わる」ことだけを示す。原因を確かめるには、くじで組を分ける実験をする。',
      s: ['Describe, relate, test.', 'Strength is distance from zero.', 'Ask: reversed? a third variable?'], sj: ['書く、つながりを見る、原因を確かめる。', '相関の強さは、0からの遠さ。', '「向きは逆？ 第3の変数は？」と聞く。'],
      k: ['correlation', 'third variable', 'Random assignment'], kj: ['相関', '第3の変数', '無作為割り当て'],
      pre: ['Two things rise together. Does one cause the other?', ['Yes, always', 'Not necessarily', 'No, never'], 'Not necessarily. Something else may move both.', 1],
      prej: ['2つのものが一緒にふえた。片方は、もう片方の原因？', ['必ずそう', 'そうとは限らない', '決してそうではない'], 'そうとは限らない。別のものが両方を動かすこともある。', 1],
      tr: 'Find a headline that says one thing “leads to” another. Write one other possible explanation.', trj: '「〇〇すると△△になる」という見出しを1つ探し、別の説明を1つ書く。',
      tm: 'Headline: “Breakfast makes students smarter.” Other explanation: families with calm mornings may also have more time for study.', tmj: '見出し「朝ごはんで成績アップ」。別の説明：朝にゆとりのある家は、勉強の時間もとりやすいのかもしれない。',
      now: ['News often turns “linked to” into “causes.”', 'Look for one word: were people assigned by chance?'], nowj: ['ニュースでは「関係がある」が「原因だ」に変わりやすい。', '「くじで組を分けたか」を探してみよう。'] },
    refs: ['Stanovich, K. E. (2013). How to Think Straight About Psychology (10th ed.). Pearson.', 'OpenStax, Psychology 2e, ch. 2 “Psychological Research”. https://openstax.org/books/psychology-2e/pages/2-introduction'] });

  // ---- 4. 統計と倫理 ----
  L(4, { ic: '📊', t: ['数字の読み方と、守るべきこと', 'Reading numbers, protecting people'],
    hk: ['Nine people earn little and one is a billionaire. What does the “average” tell you?', '10人のうち1人が大富豪。「平均年収」は何を教えてくれる？'],
    bd: `# Summarize
Descriptive statistics turn many numbers into a few.
> 2, 3, 3, 4, 5, 6, 40
> Mean 9: add up and divide
> Median 4: the middle value
> Mode 3: the most frequent value
One extreme value pulls the mean, but hardly moves the median. The standard deviation shows how far the values usually lie from the mean.
? In the row above, 40 was a typing error for 4. Which changes most: mean, median or mode? ｜ The mean. It falls from 9 to about 3.9.
# Go beyond the sample
Inferential statistics ask whether a result from a sample could easily have come from chance alone.
- Statistically significant: if there were no real difference, a result this large would be rare
- Practical significance: the difference is big enough to matter in life
With thousands of people, even a tiny difference becomes statistically significant.
! p = 0.03 does not mean “a 3% chance that the result is due to luck.” It says how rare such data would be if there were no real effect.
# Protect the people
Participants must agree freely after an explanation. This is informed consent. They may quit at any time, their privacy is kept, and if deception was needed they are told the truth afterwards. This is debriefing.`,
    bdj: `# 数字をまとめる
たくさんの数を、少しの数にまとめるのが記述統計です。
> 2、3、3、4、5、6、40
> 平均は9：全部足して、個数で割る
> 中央値は4：並べた時の真ん中
> 最頻値は3：いちばん多く出る値
とび抜けた値が1つあると、平均は引っぱられますが、中央値はあまり動きません。標準偏差は、値が平均からふつうどれくらい離れているか、つまり散らばりを表します。平均が同じでも、似た値ばかりの組と、ばらばらの組があります。
? 上の40は、4の打ちまちがいだった。平均・中央値・最頻値のうち、いちばん変わるのは？ ｜ 平均。9から約3.9に下がる。
# 標本の外へ広げる
実際に調べられるのは、たいてい一部の人（標本）だけです。その結果を、調べていない人にも広げてよいのでしょうか。推測統計は、標本の結果が、偶然だけでも出やすいものかを調べます。
- 統計的に有意：本当は差がないとしたら、これほどの結果はめったに出ない
- 実質的な意味：その差が、生活の中で役に立つほど大きい
何千人も調べると、ごく小さな差でも統計的に有意になります。
! p＝0.03は「偶然である確率が3%」という意味ではありません。「本当は差がない」とした時に、こんなデータがどれほど珍しいかを表します。
# 参加する人を守る
数字の後ろには、調べられた人がいます。研究に参加する人は、先に説明を聞いて、自分の意思で参加を決めます（インフォームド・コンセント）。いつでもやめられ、個人の情報は守られます。だます必要があった時は、終わったあとに本当のことを説明します（デブリーフィング）。`,
    m: [['Animals in research', 'Researchers study animals when heredity or early experience must be controlled, or when a study on people would be impossible. The common rule is called the 3Rs: replace animals when you can, reduce the number, and refine the method so that they suffer less. Whether human benefit justifies it is still debated.'],
      ['Who checks?', 'Before a study starts, an ethics committee reads the plan. For children, a parent or guardian agrees, and the child is asked too. Societies of psychologists publish ethics codes, but a rule cannot foresee every new topic, so researchers must also think for themselves.'],
      ['Range', 'The range is the simplest measure of spread: the largest value minus the smallest. In the row above it is 38. One extreme value changes it completely, so the standard deviation is used more often.']],
    mj: [['動物の研究', '遺伝や育ちの条件をそろえる必要がある時や、人では調べられない時に、動物を研究します。広く使われる決まりが「3つのR」です。動物を使わない方法に替える、数をへらす、苦しみを小さくする。人の利益のためにどこまで許されるかは、今も議論が続いています。'],
      ['だれが確かめるか', '研究を始める前に、倫理委員会が計画を読みます。子どもの場合は保護者の同意をとり、本人の気持ちも聞きます。学会にも倫理の決まりがあります。ただ、決まりは新しい題材のすべてを先回りできないので、研究者自身も考えつづける必要があります。'],
      ['散らばりを表す、もう1つの数：範囲', '範囲は、いちばん大きい値からいちばん小さい値を引いた数で、散らばりを最も簡単に表します。初めに見た「2、3、3、4、5、6、40」では、40−2で38です。とび抜けた値1つで大きく変わるので、標準偏差のほうがよく使われます。']],
    qa: [
      ['A company says, “Our average pay is high.” One director earns fifty times more than the others. Which number tells a new worker more?', 'The median pay', ['The mean pay', 'The highest pay', 'The number of workers'], 'The median hardly moves when one value is extreme.',
        '会社が「平均給与は高い」と言う。役員1人が、ほかの人の50倍もらっている。新しく入る人の参考になる数は？', '給与の中央値', ['給与の平均値', '給与の最高額', '働く人の数'], '中央値は、とび抜けた値が1つあってもほとんど動かない。'],
      ['An app improves test scores by 0.2 points out of 100. With 50,000 users, the result is statistically significant. What should a school conclude?', 'The gain may be real but too small to matter', ['The gain must be large, because it is significant', 'The result is false, because 0.2 is small', 'The app works for every student'], 'Significance is not size. Ask how big the effect is.',
        '5万人で調べたら、あるアプリを使った生徒の平均点は、使わない生徒より0.2点高かった（100点満点）。この差は統計的に有意だった。学校は、この結果をどう受け取るとよい？', '差は本当でも、小さすぎて役に立たないかもしれない', ['有意なのだから、大きな効果があるにちがいない', '0.2点は小さいので、結果はまちがいだ', 'どの生徒にも、必ず効く'], '有意かどうかと、差の大きさは別の話。'],
      ['A study reports p = 0.03. Which reading is right?', 'If there were no real effect, such data would be rare', ['There is a 97% chance that the theory is true', 'The effect is 3% in size', 'Three percent of the people lied in the study'], 'The p-value assumes “no effect” and asks how surprising the data are.',
        '新しい勉強法の効果を調べた研究に「p＝0.03」とあった。正しい読み方は？', '本当は効果がないなら、こんなデータは珍しい', ['この結果から、理論が正しい確率は97%である', '効果の大きさが、もとの3%である', '参加した人の3%が、うそを答えた'], 'p値は「効果がない」と仮定した時の、データの珍しさ。'],
      ['Two classes both average 70 points. Class A has a standard deviation of 3, class B of 20. What does this tell a teacher?', 'Class B has both very high and very low scores', ['Class B studied harder than class A did this year', 'Class A has more students', 'The two classes are the same in every way'], 'A larger standard deviation means that scores are spread out.',
        '2つのクラスの平均は、どちらも70点。標準偏差は、A組が3、B組が20。先生に分かることは？', 'B組には、とても高い点も低い点もある', ['B組のほうが、A組よりよく勉強していた', 'A組のほうが、生徒の数が多い', '平均が同じなので、2つの組に違いはない'], '標準偏差が大きいほど、点が散らばっている。'],
      ['Researchers must hide the real aim of a study for it to work. What must they do?', 'Keep harm small and explain the truth afterwards', ['Say nothing, because people would feel hurt', 'Ask their own students to join', 'Pay a larger sum instead of explaining'], 'Deception is a last resort. Debriefing repairs trust.',
        '研究の本当の目的を先に言うと、実験が成り立たない。研究者がするべきことは？', '害を小さくし、終わったら本当のことを説明する', ['知ると傷つくので、最後まで何も言わないでおく', '自分の学生だけに、参加をたのむ', '説明の代わりに、お金を多く払う'], 'だますのは、ほかに方法がない時だけ。デブリーフィングで信頼を取りもどす。']],
    xa: [
      ['A reporter writes, “Significant difference between men and women!” The gap is 1 point out of 200. What is misleading?', '“Significant” sounds like “large,” but here it is not', ['Men and women can never be compared', 'A gap as small as 1 point cannot be measured', 'The reporter should have used the mode'], 'In statistics the word is about chance, not about size.',
        '記事の見出しに「男女に有意な差！」とある。中を読むと、テストの平均点の差は、200点満点で1点だった。見出しが誤解をまねくのは、どこ？', '「有意」が「大きい」と読まれるが、差は小さい', ['男女を比べること自体が、してはいけないことだ', '1点の差は、測ることができない', '平均でなく、最頻値を使うべきだった'], '統計の「有意」は、偶然で出やすいかの話で、大きさの話ではない。'],
      ['A counselor writes a book using a client’s story. The name is changed, but the client was not asked. Is this acceptable?', 'No, the client had to agree to this use', ['Yes, because the name was changed', 'Yes, because the book helps many people', 'Only if the book is not sold'], 'Hiding a name does not replace consent.',
        '相談員が、相談者の話を本に書いた。名前は変えたが、本人には聞いていない。これでよい？', 'よくない。使うことに、本人の同意が要る', ['よい。名前を変えてあるので、だれの話か分からない', 'よい。同じ悩みを持つ多くの人の役に立つから', '本を売らないなら、よい'], '名前を隠すことは、同意の代わりにならない。']],
    f: { b: 'Statistics tell how data spread and how surprising a result is. They do not tell whether it matters. Ethics protects the people behind the numbers.', bj: '統計は、散らばりと結果の珍しさを教える。大事かどうかは別に考える。数字の後ろの人は、倫理が守る。',
      s: ['One extreme value pulls the mean.', 'Significant does not mean large.', 'Consent first, debriefing after.'], sj: ['とび抜けた値は、平均を引っぱる。', '「有意」は「大きい」ではない。', '前に同意、後に説明。'],
      k: ['median', 'Statistically significant', 'informed consent'], kj: ['中央値', '統計的に有意', 'インフォームド・コンセント'],
      pre: ['Six friends have about 1,000 yen each. A millionaire joins them. Which number jumps?', ['The median', 'The mean', 'Both equally'], 'The mean. The middle person still has about 1,000 yen.', 1],
      prej: ['1000円ほど持っている友だちが6人いる。そこに大富豪が加わった。7人が持っているお金で、大きくはね上がる数は？', ['中央値', '平均', '両方とも同じくらい'], '平均。真ん中の人は、今も1000円ほど。', 1],
      tr: 'Find an “average” in the news. Write who might be pulling it up or down.', trj: 'ニュースの「平均」を1つ選び、だれがそれを引っぱっていそうかを書く。',
      tm: 'Average savings of households. A few very rich families pull it up, so the median would be lower.', tmj: '世帯の平均貯蓄額。とても豊かな家が引き上げているので、中央値はもっと低いはずだ。',
      now: ['Product reviews: 4.0 stars can hide many 5s and many 1s.', 'Look at the spread, not only the mean.'], nowj: ['口コミの星4.0には、5と1が半々に近い店もある。', '平均だけでなく、散らばりも見よう。'] },
    refs: ['Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. The American Statistician, 70, 129–133. doi:10.1080/00031305.2016.1154108', 'American Psychological Association. Ethical Principles of Psychologists and Code of Conduct. https://www.apa.org/ethics/code'] });

  // ---- 5. 神経 ----
  L(5, { ic: '⚡', t: ['考えは電気と薬でできている？：神経細胞', 'Neurons: signals of electricity and chemistry'],
    hk: ['Adults who memorized a whole city changed part of their brain. How?', '町の道を全部覚えた大人の脳は、一部が大きくなった。なぜ？'],
    bd: `# One cell, one direction
The brain works through neurons, cells that receive, decide and send.
> Dendrites receive → the cell body adds up → the axon sends → the terminal passes it on
At rest the inside of a neuron is slightly negative compared with the outside, about −70 millivolts. If the incoming signals push it past a threshold, the neuron fires.
- Action potential: a brief electrical pulse that runs down the axon. It fires fully or not at all
- Myelin: a fatty cover that makes the pulse jump along and travel faster
? A strong touch and a light touch use pulses of the same size. How can the brain tell them apart? ｜ A strong touch makes neurons fire more often, and makes more of them fire.
# Across the gap
Neurons do not quite touch. At the synapse, the pulse releases chemicals called neurotransmitters, which act on the next cell. Many drugs work here.
> Agonist: helps or imitates a neurotransmitter
> Antagonist: blocks it
# A brain that changes
Experience changes these connections for life. This is plasticity. In London, trainees who learned the city’s streets and passed the taxi exam showed growth in the back of the hippocampus. Those who failed did not.
! “We use only ten percent of the brain” is false. So is “the adult brain cannot change.”`,
    bdj: `# 1つの細胞、1つの向き
脳は、ニューロン（神経細胞）の働きで動きます。ニューロンは、信号を受け取り、足し合わせ、次へ送る細胞です。
> 樹状突起が受け取る → 細胞体が足し合わせる → 軸索が送る → 終末が次へ渡す
信号の向きは、ふつうこのとおりです。休んでいる時、細胞の内側は外側より約70ミリボルト低くなっています。届いた信号でこの差が縮まり、ある線（閾値）をこえると発火します。
- 活動電位：軸索を走る短い電気の波。起きるか起きないかの、どちらか
- 髄鞘（ミエリン）：軸索を包む脂質のおおい。波がとびとびに進み、速くなる
? 強くさわっても軽くさわっても、1回の波の大きさは同じ。脳はどう区別する？ ｜ 強いほど、発火の回数と、発火する細胞の数がふえる。
# すき間をわたる
ニューロンどうしは、少しだけ離れています。このつなぎ目がシナプスです。電気の波が届くと神経伝達物質が出て、次の細胞に働きます。多くの薬は、ここに効きます。
> 作動薬：伝達物質の働きを助ける、まねる
> 拮抗薬：伝達物質の働きをじゃまする
# 変わりつづける脳
つながりは、経験で一生変わります。これを可塑性と言います。ロンドンの道を覚えてタクシーの試験に受かった人は、海馬の後ろの部分がふえていました。受からなかった人には、その変化がありませんでした。
! 「脳は10%しか使われていない」も「大人の脳は変わらない」も、まちがいです。`,
    m: [['When myelin is damaged', 'In multiple sclerosis the body’s own defenses attack myelin. Signals slow down, and in some places they stop. People may have trouble seeing, feeling or walking.'],
      ['Dopamine is not simply “the pleasure chemical”', 'Dopamine pathways help us learn what is worth seeking. Addictive drugs drive them strongly. In schizophrenia, dopamine activity appears raised in one part of the brain, the striatum. But no mental disorder is explained by “too much” or “too little” of one chemical.'],
      ['How the system is built', 'Before and after birth, neurons multiply, move to their places and connect. The young brain makes too many synapses and then removes those that are little used. This is pruning. Alcohol during pregnancy can disturb this building and harm the child for life.'],
      ['Do adults grow new neurons?', 'Researchers disagree. A 2018 study found almost none in the adult human hippocampus, another in the same year found many, and a 2025 study reported dividing cells in some adults. Treat it as an open question.'],
      ['Phantom limbs', 'After losing an arm, many people still feel it. Older textbooks said that neighboring areas take over the hand’s place in the brain. Newer scans show that the map of the missing hand is often still there.']],
    mj: [['髄鞘が傷つくと', '多発性硬化症では、体を守るしくみが髄鞘を攻撃してしまいます。信号は遅くなり、場所によっては止まります。見る、感じる、歩くことに支障が出ることがあります。'],
      ['ドーパミンは「快楽物質」だけではない', 'ドーパミンの通り道は、何を求めるとよいかを学ぶ働きに関わります。依存性の薬は、ここを強く動かします。統合失調症では、線条体という部分でドーパミンの働きが高まっていると考えられています。ただし、1つの物質の「多すぎ・少なすぎ」だけで説明できる心の病気はありません。'],
      ['神経ができるまで', 'ニューロンは、生まれる前からふえ、決まった場所へ動き、つながります。小さい時の脳はシナプスを多めに作り、あまり使わないものをへらします。これを刈り込みと言います。妊娠中のお酒は、この組み立てを乱し、子どもに一生残る害を与えることがあります。'],
      ['大人にも新しいニューロンは生まれるか', '研究者の間で、結果が分かれています。2018年には「大人の海馬ではほとんど見つからない」という研究と「たくさんある」という研究が出ました。2025年には、一部の大人で、ふえている途中の細胞を見つけたという報告があります。まだ決着していない問いです。'],
      ['幻の手足（幻肢）', '腕を失ったあとも、腕があるように感じる人が多くいます。以前は「脳の中の手の場所を、となりの部分が使うようになるため」と説明されました。新しい研究では、失った手の地図が脳に残っている例が多く見つかっています。']],
    qa: [
      ['A signal arrives at a neuron but does not reach the threshold. What happens?', 'The neuron does not fire at all', ['The neuron sends a smaller and slower pulse than usual', 'The neuron fires at half strength', 'The signal skips to the next cell'], 'An action potential is all or nothing.',
        'ニューロンに信号が届いたが、閾値には届かなかった。どうなる？', '活動電位は、まったく起きない', ['ふだんより小さくて遅い波が、軸索を走っていく', '半分の強さの波が起きて、途中で消える', '信号が軸索を通らず、次の細胞へとぶ'], '活動電位は、起きるか起きないかのどちらか。'],
      ['A drug sits in the place where a neurotransmitter should attach, and does nothing else. What is it?', 'An antagonist: the message cannot get through', ['An agonist: it copies the message and makes it louder', 'Myelin: it speeds up the message', 'A hormone: it travels in the blood'], 'It blocks the place without producing the effect.',
        'ある薬は、神経伝達物質がつくはずの場所をふさぐだけで、ほかには何もしない。この薬は？', '拮抗薬。伝言が、次の細胞に届かなくなる', ['作動薬。伝言をまねして、もっと強く次の細胞に伝える', '髄鞘。軸索を包んで、伝言がとどくのを速くする', 'ホルモン。血液で全身に回る'], '場所をふさぐだけで、働きは起こさない。'],
      ['Why was it important that the taxi trainees were scanned before and after training?', 'It rules out that they simply began with a larger hippocampus', ['It made the training easier to finish', 'It proved that any adult can become a driver with enough practice', 'It showed that a hippocampus stops growing when people reach twenty'], 'Comparing the same people over time separates “change” from “difference at the start.”',
        'タクシーの試験をめざす人の脳を、勉強の前と後の両方で調べた。前にも調べることが大事だったのは、なぜ？', '初めから海馬が大きい人だった、という見方を外せるから', ['先に脳を調べておくと、道を覚えやすくなるから', 'だれでも運転手になれると証明できるから', '脳の成長が20歳で止まると分かるから'], '同じ人を前後で比べると、「変わった」のか「初めから違った」のかを分けられる。'],
      ['An illness strips the myelin from some axons. What would you expect?', 'Signals become slow or get lost along the way', ['Signals become stronger, because the axon is free', 'Neurons release their chemicals at once', 'Nothing, because myelin is only padding'], 'Myelin speeds up and protects conduction.',
        'ある病気で、一部の軸索から髄鞘がはがれた。何が起きると考えられる？', '信号が遅くなったり、途中で止まったりする', ['軸索が自由になり、信号が前よりも強く、はっきり伝わる', '伝達物質が、一度に全部出る', '何も起きない。髄鞘はすき間をうめる詰め物なので'], '髄鞘は、信号を速く確実に伝えるのを助けている。'],
      ['A headline says, “Depression is just low levels of one brain chemical.” What is the best comment?', 'One chemical alone does not explain such a disorder', ['Correct, and that is why patients are given one and the same drug', 'Chemicals and mood are not connected', 'The brain has a single chemical'], 'Chemistry matters, but so do connections, body, history and life events.',
        '見出しに「うつは、脳のある物質が足りないだけ」とある。いちばんよいコメントは？', '1つの物質だけで、心の病気は説明できない', ['そのとおり。だから、どの患者も同じ薬だけで必ず治る', '脳の中の物質は、気分や心の病気とは関係がない', '脳には、物質が1種類しかない'], '物質も関わるが、つながり、体、育ち、出来事も関わる。']],
    xa: [
      ['A child’s brain has more synapses than an adult’s. Why is this not a sign that adults lose ability?', 'Removing little-used links makes the network efficient', ['Adults replace their synapses with new muscles', 'Children’s synapses are not real', 'Adults have stopped learning, so they need fewer'], 'Pruning keeps what is used.',
        '子どもの脳は、大人よりシナプスが多い。大人の能力が落ちたしるしと言えないのは、なぜ？', '使わないつながりをへらすと、むだなく働くから', ['大人は、シナプスの代わりに筋肉をふやすから', '子どものシナプスは、本物ではないから', '大人は、もう何も学ばないから'], '刈り込みでは、よく使うつながりが残る。'],
      ['Two studies on new neurons in adults reach opposite results. What should a careful reader do?', 'Look at how each study was done and keep the question open', ['Believe the one printed first', 'Believe the one with the happier message for older people', 'Decide that brain science is useless'], 'Methods for detecting such cells differ, and the question is not settled.',
        '「大人にも新しいニューロンが生まれるか」で、2つの研究が反対の結果を出した。注意深い読み方は？', '調べ方の違いを見て、まだ決着していないと考える', ['先に発表されたほうを、正しいと考える', '聞いてうれしいほうを信じる', '脳の研究は役に立たないと考える'], '細胞の見つけ方が研究によって違い、まだ決着していない。']],
    f: { b: 'Neurons send electrical pulses, and chemicals carry the message across synapses. Experience keeps changing the connections.', bj: 'ニューロンは電気の波で送り、シナプスでは化学物質が伝える。つながりは、経験で変わりつづける。',
      s: ['Fires fully or not at all.', 'Drugs help or block at the synapse.', 'Plasticity lasts for life.'], sj: ['活動電位は、起きるか起きないか。', '薬は、シナプスで助けるか、じゃまをする。', '脳は、一生変わる。'],
      k: ['threshold', 'synapse', 'plasticity'], kj: ['閾値', 'シナプス', '可塑性'],
      pre: ['How does a neuron show that a touch is strong?', ['With bigger pulses', 'With more pulses', 'With warmer pulses'], 'With more pulses. Each pulse has the same size.', 1],
      prej: ['「強くさわられた」ことを、ニューロンはどう伝える？', ['波を大きくする', '波の回数をふやす', '波を熱くする'], '回数をふやす。1回の波の大きさは同じ。', 1],
      tr: 'Write one thing you can do now that you could not do a year ago. What did you repeat?', trj: '1年前はできず、今はできることを1つ書く。何をくり返した？',
      tm: 'I can type without looking. I typed a short diary every night. Those connections were used again and again.', tmj: '手元を見ずに打てるようになった。毎晩、短い日記を打っていた。同じつながりを何度も使ったことになる。',
      now: ['“Dopamine detox” is popular online.', 'You cannot empty the brain of dopamine. What you can change is the habit.'], nowj: ['ネットで人気の「ドーパミン断ち」。', '脳からドーパミンを抜くことはできない。変えられるのは、習慣のほう。'] },
    refs: ['Woollett, K., & Maguire, E. A. (2011). Acquiring “the Knowledge” of London’s layout drives structural brain changes. Current Biology, 21, 2109–2114. doi:10.1016/j.cub.2011.11.018', 'Sorrells, S. F., et al. (2018). Nature, 555, 377–381. doi:10.1038/nature25975', 'Boldrini, M., et al. (2018). Cell Stem Cell, 22, 589–599. doi:10.1016/j.stem.2018.03.015', 'Dumitru, I., et al. (2025). Science, 389, 58–63. doi:10.1126/science.adu9575', 'Makin, T. R., et al. (2013). Nature Communications, 4, 1570. doi:10.1038/ncomms2571', 'Smith, K. J., & McDonald, W. I. (1999). The pathophysiology of multiple sclerosis. https://pmc.ncbi.nlm.nih.gov/articles/PMC1692682', 'Howes, O. D., & Kapur, S. (2009). Schizophrenia Bulletin, 35, 549–562. doi:10.1093/schbul/sbp006'] });

  // ---- 6. 脳と感情・運動 ----
  L(6, { ic: '🎛️', t: ['こわがる脳、動く脳', 'The brain that fears and the brain that moves'],
    hk: ['Your heart jumps before you know it was only a rope. Which part acted first?', 'ヘビだと思ってとびのいたら、縄だった。先に動いたのは、脳のどこ？'],
    bd: `# Alarm and brake
When something may be dangerous, the amygdala, deep in the brain, reacts quickly. It sets off the body’s alarm: the heart speeds up and stress hormones rise. The prefrontal cortex, behind the forehead, checks the situation and can calm the alarm. The alarm starts before we finish thinking, so we may jump away from a rope that looks like a snake.
- Sympathetic nervous system: prepares the body to act. The heart beats faster and digestion slows
- Parasympathetic nervous system: brings the body back to rest
? After the exam your heart slows and you feel hungry. Which system is at work? ｜ The parasympathetic system.
# Feelings help us choose
People with damage low in the middle of the prefrontal cortex can talk and calculate well. Yet in a card game they keep choosing decks that bring big wins and even bigger losses. They seem to lack the bad feeling that warns others.
# Moving
> Motor cortex: sends the command
> Basal ganglia: help start movements and control their force
> Cerebellum: checks timing and balance, and corrects errors
In Parkinson’s disease, cells that supply dopamine to the basal ganglia die. Movements become slow and stiff, and the hands may shake at rest.
! There is no single “fear center.” The amygdala also reacts to pleasant and important things.`,
    bdj: `# 警報と、ブレーキ
危ないかもしれないものに出会うと、脳の奥の扁桃体がすばやく反応します。体の警報が鳴り、心臓が速くなり、ストレスのホルモンがふえます。おでこの後ろの前頭前野は、状況を確かめ、警報をしずめることができます。警報は、考え終わる前に鳴ります。だから、ひもをヘビと見まちがえて、とびのくことがあります。
- 交感神経：体を動く準備にする。心臓は速く、消化はゆっくりになる
- 副交感神経：体を休む状態にもどす
? 試験が終わり、心臓が落ち着いて、おなかがすいた。働いているのは？ ｜ 副交感神経。
# 感情は、選ぶのを助ける
前頭前野の下の内側が傷ついた人は、話も計算もよくできます。ところが、いくつかの山からカードを引いてお金をふやす遊びでは、損な山を選びつづけました。1回のもうけは大きいけれど、時々もっと大きく負け、続けると損をする山です。ふつうなら感じる「いやな予感」が、働かないようです。
# 動く
体を動かす時は、脳のいくつもの場所が仕事を分け合います。
> 運動野：命令を出す
> 大脳基底核：動きを始め、力を加減するのを助ける
> 小脳：タイミングとバランスを見て、ずれを直す
練習で、考えなくても手が動くようになることにも、大脳基底核と小脳が関わっています。
パーキンソン病では、大脳基底核にドーパミンを送る細胞がへります。動きが遅く、体がかたくなり、じっとしている時に手がふるえることがあります。
! 「恐怖の場所」が1つあるのではありません。扁桃体は、うれしいことや大事なことにも反応します。`,
    m: [['The map of the nervous system', 'The central nervous system is the brain and spinal cord. The peripheral nervous system is everything else: 12 pairs of cranial nerves and 31 pairs of spinal nerves. Its somatic part carries sensations and moves muscles at will. Its autonomic part runs the heart, stomach and other organs.'],
      ['Post-traumatic stress disorder (PTSD)', 'After a terrible event the alarm may keep ringing at small reminders. Studies of groups often find a more reactive amygdala and a weaker brake, though not in every person. PTSD is an injury to the alarm system, not a weak character. Effective treatments exist.'],
      ['Mirror neurons', 'In monkeys, some neurons fire both when the animal acts and when it sees the same act. They were soon used to explain empathy, language and autism. Today many researchers think that these claims went far beyond the evidence.'],
      ['Empathy has limits', 'Feeling with others supports kindness. It also leans toward people who are near us or like us. So fairness needs thinking, not only feeling.']],
    mj: [['神経系の地図', '脳と脊髄が中枢神経系です。それ以外が末梢神経系で、脳神経12対と脊髄神経31対があります。末梢のうち体性神経系は、感覚を伝え、思いどおりに動く筋肉を動かします。自律神経系は、心臓や胃などの内臓を動かします。'],
      ['心的外傷後ストレス障害（PTSD）', 'ひどい出来事のあと、小さなきっかけでも警報が鳴りつづけることがあります。多くの人を比べると、扁桃体が反応しやすく、ブレーキが弱い傾向が見られますが、全員に当てはまるわけではありません。PTSDは警報のしくみのけがで、性格の弱さではありません。効果の確かめられた治療があります。'],
      ['ミラーニューロン', 'サルの脳には、自分が動く時にも、同じ動きを見る時にも働くニューロンがあります。発見のあと、共感や言葉、自閉症までこれで説明する話が広まりました。今は、証拠をこえて言いすぎだったと考える研究者が多くいます。'],
      ['共感にも限りがある', '共感は、親切のもとになります。ただ、近くの人や自分に似た人にかたよりやすい働きでもあります。公平であるためには、感じるだけでなく、考えることも要ります。']],
    qa: [
      ['You jump at a loud bang, then see that it was a balloon and calm down. Which pair fits, in this order?', 'Amygdala, then prefrontal cortex', ['Prefrontal cortex, then amygdala', 'Cerebellum, then basal ganglia', 'Spinal cord, then motor cortex'], 'A quick alarm comes first, and then a check that can quiet it.',
        '大きな音にとび上がり、そのあと、風船が割れただけだと分かって落ち着いた。とび上がった時と落ち着いた時に、主に働いたのは？', '扁桃体、それから前頭前野', ['前頭前野、それから扁桃体', '小脳、それから大脳基底核', '脊髄、それから運動野'], 'まず速い警報が鳴り、そのあと、状況の確かめがそれをしずめる。'],
      ['A man with damage to part of the prefrontal cortex scores well on intelligence tests but keeps making ruinous choices. What may be missing?', 'Feelings that warn him about bad outcomes', ['The ability to understand what words mean', 'The strength to move his hands', 'The memory of his own name'], 'Emotion helps to weigh choices, even when logic is intact.',
        '前頭前野の一部が傷ついた人が、知能検査の点は高いのに、損な選択をくり返す。足りないと考えられるものは？', '悪い結果を知らせてくれる感情', ['人が話す言葉の意味を、正しく理解する力', 'カードを引く手を動かすための筋力', '自分の名前や、昔の出来事の記憶'], '論理が無事でも、感情がないと、選択の重みを量りにくい。'],
      ['A guitarist’s hands know the chords, but after drinking alcohol the timing slips and she sways. Which part is most affected?', 'The cerebellum', ['The amygdala', 'The hippocampus', 'The optic nerve'], 'Timing, balance and error correction depend on the cerebellum, which is sensitive to alcohol.',
        'ギターの上手な人が、お酒を飲むとリズムがずれ、体もふらついた。特に影響を受けている所は？', '小脳', ['扁桃体', '海馬', '視神経'], 'タイミングとバランス、ずれの直しは小脳の仕事。お酒の影響を受けやすい。'],
      ['Before a speech your mouth is dry and your heart races. A friend says, “Something is wrong with you.” What is the best answer?', 'My sympathetic system is getting my body ready', ['My parasympathetic system has stopped forever', 'My cerebellum is making me afraid of the audience', 'My brain has run out of dopamine'], 'It is a normal preparation for action, and it passes.',
        '発表の前に、口がかわき、心臓が速くなった。友だちが「どこか悪いのでは」と言う。いちばんよい返事は？', '交感神経が、体を動く準備にしているだけ', ['副交感神経が、二度と働かなくなってしまった', '小脳が、聞く人をこわがらせている', '脳のドーパミンを、使い切ってしまった'], '動くための、ふつうの準備。やがておさまる。'],
      ['An article says, “Mirror neurons prove why we feel empathy.” What is the best criticism?', 'Seeing cells respond does not show that they cause empathy', ['Monkeys do not have any neurons', 'Empathy is a human idea, so it cannot be studied in animal brains', 'These cells respond to sounds, and empathy needs no sound at all'], 'A cell that is active during an event is not yet its explanation.',
        '記事に「ミラーニューロンが、共感の理由を証明した」とある。いちばんよい批判は？', '働いていることと、共感の原因であることは違う', ['サルの脳には、そもそもニューロンが1つもない', '人には、共感というものがない', 'ニューロンは、音にしか反応しない'], '出来事と一緒に働く細胞が、その出来事の説明になるとは限らない。']],
    xa: [
      ['A patient with Parkinson’s disease walks better when stepping over lines drawn on the floor. What does this suggest?', 'Starting a movement is the problem, not weak muscles', ['The lines help the brain to grow new dopamine cells at once', 'The disease is only in the imagination', 'The disease begins in the eyes, so seeing lines cures it'], 'An outside cue helps to start a movement that the basal ganglia start poorly.',
        'パーキンソン病の人が、床の線をまたぐようにすると歩きやすくなった。ここから考えられることは？', '筋力でなく、動きを始める所に難しさがある', ['線を見ると、ドーパミンの細胞が新しくふえる', '病気は、思いこみにすぎない', '目が、病気の原因である'], '外からの手がかりが、始めにくい動きを助けている。'],
      ['A soldier with PTSD is told, “Just be stronger.” Why is this unhelpful?', 'The alarm rings automatically; it is not a matter of will', ['Soldiers cannot feel fear', 'PTSD goes away as soon as a doctor gives it its proper name', 'Strength is stored in the amygdala, and soldiers have a small one'], 'Treatment retrains the response. Blame does not.',
        'PTSDの人に「もっと強くなれ」と言うのが、助けにならないのはなぜ？', '警報は自動で鳴り、意志の強さでは止められないから', ['こわい目にあった人は、もう恐怖を感じないから', '病名が分かれば、すぐに治るから', '強さは、扁桃体にたまっているから'], '治療は反応を学び直すもの。責めても変わらない。']],
    f: { b: 'A fast alarm and a slower check work together. Feelings guide choices, and several areas share the work of moving.', bj: '速い警報と、ゆっくりした確かめが組んで働く。感情は選択を助け、動きは、いくつもの場所が分担する。',
      s: ['Amygdala alarms, prefrontal cortex checks.', 'Sympathetic: go. Parasympathetic: rest.', 'Basal ganglia start, cerebellum corrects.'], sj: ['扁桃体が警報、前頭前野が確かめ。', '交感神経は動く、副交感神経は休む。', '基底核は始め、小脳は直す。'],
      k: ['amygdala', 'prefrontal cortex', 'Cerebellum'], kj: ['扁桃体', '前頭前野', '小脳'],
      pre: ['Do good decisions need emotion?', ['No, emotion only disturbs them', 'Yes, feelings help to weigh choices', 'Only in games'], 'Yes. People who lose such feelings often choose badly.', 1],
      prej: ['よい判断に、感情は要る？', ['要らない。じゃまになるだけ', '要る。選ぶのを助けている', '遊びの時だけ要る'], '要る。脳の傷で感情の知らせを受け取れなくなった人は、損な選択をしやすくなる。', 1],
      tr: 'Recall a time your body reacted before you understood. What was the alarm, and what calmed it?', trj: '分かるより先に体が反応したことを1つ思い出す。何が警報で、何がしずめた？',
      tm: 'My phone buzzed at midnight and my heart jumped. When I read that it was only a sale, I calmed down in a minute.', tmj: '夜中にスマホが鳴り、心臓がはねた。読んだらただのセールの知らせで、1分ほどで落ち着いた。',
      now: ['Angry messages are typed during the alarm.', 'Waiting ten minutes gives the slower check time to work.'], nowj: ['怒った返信は、警報の最中に打っている。', '10分待つと、確かめる働きが追いつく。'] },
    refs: ['Adolphs, R., et al. (1994). Nature, 372, 669–672. doi:10.1038/372669a0', 'Bechara, A., et al. (1994). Insensitivity to future consequences following damage to human prefrontal cortex. Cognition, 50, 7–15. doi:10.1016/0010-0277(94)90018-3', 'Hickok, G. (2009). Eight problems for the mirror neuron theory of action understanding in monkeys and humans. Journal of Cognitive Neuroscience, 21, 1229–1243. doi:10.1162/jocn.2009.21189'] });

  // ---- 7. 感覚 ----
  L(7, { ic: '👁️', t: ['どこからが「見えた」？：感覚の測り方', 'Where does “I see it” begin? Measuring the senses'],
    hk: ['Why can you hear a whisper at night but not on a train?', '夜は聞こえるささやき声が、電車では聞こえない。耳が悪くなった？'],
    bd: `# From energy to signal
Sensation is the step in which eyes, ears and skin turn light, sound or pressure into nerve signals. Perception is the step that gives them meaning.
# How small a difference can we notice?
- Absolute threshold: the weakest stimulus that a person detects half of the time
- Difference threshold: the smallest change that a person notices
Weber found that this smallest change depends on where you start.
> 100 grams: you may notice 2 grams more
> 1,000 grams: you need about 20 grams more
The ratio stays about the same, not the amount. This is Weber’s law. It fits the middle range well, but not extremes.
? You wait 1 extra minute for 3-minute noodles. A 60-minute class runs 1 minute over. Which feels longer? ｜ The noodles. One minute is about 33% of 3 minutes, but only about 2% of 60.
# “Yes” is also a decision
A guard at a scanner says “knife” or “no knife.” Signal detection theory separates two things: how well the guard can tell them apart (sensitivity), and how ready the guard is to say yes (criterion).
> A real knife: hit or miss
> No knife: false alarm or correct rejection
! More hits do not always mean sharper eyes. The guard may just say “yes” more often, and then false alarms rise too.`,
    bdj: `# エネルギーを信号に変える
目や耳や皮膚は、光や音や圧力を、神経の信号に変えます。ここまでが感覚です。その信号が何なのかを読み取るのが、知覚です。この講では、まず感覚の測り方を学び、そのあとで目のしくみと色を見ます。
# どれくらい小さな違いに気づくか
感覚の強さは、外からは見えません。そこで、「気づいた」と答える境目を測ります。境目には2つあります。
- 絶対閾：「ある」と気づく境目。2回に1回は気づける、いちばん弱い刺激
- 弁別閾（丁度可知差異）：「違う」と気づく境目。やっと気づける、いちばん小さな差
ヴェーバーは、弁別閾がいつも同じ量ではないことを見つけました。もとが重いほど、大きな差が必要になります。
> 100グラムの荷物：2グラムふえると気づく
> 1000グラムの荷物：20グラムほどふえないと気づかない
どちらも、もとの約2%です。やっと気づける差は、もとの量に対してほぼ同じ割合になります。これがヴェーバーの法則です。ただし、とても弱い刺激や、とても強い刺激には、あまり当てはまりません。
? 3分のカップめんを、1分長く待つ。60分の授業が、1分のびる。「長い」と感じやすいのは？ ｜ カップめん。1分は、3分の約33%だが、60分では約2%しかない。
# 「ある」と言うのは、判断でもある
「気づいた」という答えは、感覚だけでは決まりません。迷った時に「ある」と言うか「ない」と言うかは、人や場面で変わるからです。
空港の荷物検査で考えます。係は画面を見て、「刃物あり」か「なし」と答えます。信号検出理論は、この答えを2つに分けます。1つは、刃物をほかの物と見分ける力（感度）です。もう1つは、どれくらい怪しければ「あり」と言うか（判断基準）です。見のがしが困る時は基準をゆるくし、空振りが困る時はきびしくします。
> 刃物がある時：「あり」なら当たり、「なし」なら見のがし
> 刃物がない時：「あり」なら空振り（誤警報）、「なし」なら正しい否定
! 当たりがふえても、見分ける力が上がったとは限りません。「あり」と言う回数がふえただけなら、空振り（誤警報）もふえます。`,
    m: [['From Weber to Fechner and Stevens', 'Fechner built on Weber: to make a sensation grow by equal steps, the stimulus must be multiplied each time (a logarithm). Stevens later asked people to give numbers to sensations. He found a power law: brightness grows more slowly than light, but the pain of electric shock grows faster than the current.'],
      ['Three ways to find a threshold', 'Limits: make the stimulus stronger step by step until it is noticed. Adjustment: let the person turn the dial. Constant stimuli: present fixed strengths in random order. The last takes longest and is the most accurate.'],
      ['Rods and cones', 'The retina has cones for color and detail in bright light, packed in the center (the fovea), and rods for dim light. In a dark cinema it takes 20 to 30 minutes for the rods to become fully sensitive. At dusk reds look dark while greens and blues stay lighter (the Purkinje shift). Where the optic nerve leaves the eye there are no receptors: the blind spot.'],
      ['Two theories of color, both right', 'Young and Helmholtz: three kinds of receptors, for long, medium and short waves. Hering: colors work in opposite pairs, red–green and blue–yellow. That is why we never see a reddish green, and why staring at red leaves a greenish afterimage. The first describes the cones, the second the cells that come after them.']],
    mj: [['ヴェーバーのあと：感じる強さを式にする', 'ヴェーバーが調べたのは、違いに気づく境目でした。フェヒナーは、そこから「感じる強さ」も計算できると考えました。感じる強さを1段ずつ上げるには、刺激を2倍、4倍、8倍のように、同じ倍率でふやす必要がある、という考えです（対数の法則）。のちにスティーヴンスは、感じた強さを数で答えてもらい、ふえ方が感覚の種類によって違うことを見つけました（べき法則）。光を2倍にしても、明るさは2倍には感じません。電気ショックは反対に、電流を2倍にすると、痛みは2倍よりずっと強く感じます。'],
      ['閾値の3つの測り方', 'では、境目（閾値）は、どうやって測るのでしょうか。耳の検査を例にします。極限法では、音を少しずつ大きくして、聞こえた所を記録します。調整法では、本人がつまみを回して、ちょうど聞こえる大きさに合わせます。恒常法では、先に決めた何種類かの大きさの音を、ばらばらの順で聞かせます。次の音を予想しにくいので、いちばん正確ですが、時間もいちばんかかります。'],
      ['目のしくみ：桿体と錐体', 'ここからは、目の中を見ます。目の奥の網膜には、光を受け取る細胞がおもに2種類あります。錐体は、明るい所で色や細かい形を見分けます。網膜の中心（中心窩）に集まっています。桿体は、暗い所で弱い光を受け取りますが、色は見分けられません。桿体は、中心の外側に多くあります。明るい所から暗い映画館に入ると、目が十分に慣れるまで20〜30分かかります。夕方に赤い花が暗く沈み、緑の葉のほうが明るく見えるのは、錐体から桿体へ働きが移るからです（プルキンエ現象）。なお、視神経が目から出る所には、光を受け取る細胞がありません。ここを盲点と呼びます。'],
      ['色の2つの説は、どちらも正しい', '色がどのように見えるかには、2つの説がありました。ヤングとヘルムホルツの三色説は、長い波、中くらいの波、短い波の光に強く反応する、3種類の細胞があると考えます。ヘリングの反対色説は、赤と緑、青と黄が、それぞれ反対の組になっていると考えます。反対色説は、三色説だけでは説明しにくいことを説明できます。たとえば、青っぽい緑はあるのに、「赤っぽい緑」という色は、ふつう見えません。赤と緑は反対の組なので、同時には働かないと考えるからです。赤をしばらく見つめたあと、白い紙に緑がかった色が残って見えるのも（残像）、同じ考えで説明できます。今では、三色説は錐体の働きを、反対色説は、そのあとに信号を受け取る細胞の働きを説明すると考えられています。']],
    qa: [
      ['A phone’s price rises from 1,000 to 1,010 dollars and nobody notices. A drink rises from 1 to 11 dollars and everyone does. Which idea fits?', 'We notice the ratio of a change, not the amount', ['We notice only changes that are over ten dollars', 'We notice things that we buy often', 'Large numbers cannot be perceived'], 'Both rose by 10. The ratio is 1% in one case and 1,000% in the other.',
        '10万円のスマホが10万100円になっても気づかれず、100円の飲み物が200円になると、みんな気づく。合う考えは？', '気づくのは、変化の量でなく割合', ['気づくのは、100円をこえる変化だけ', '気づくのは、毎日買うものの値段', '大きな数は、そもそも感じられない'], 'どちらも100円の変化。割合は0.1%と100%で、大きく違う。'],
      ['A new airport guard finds more knives than before, but also stops many more harmless bags. What probably changed?', 'The guard became readier to say “knife”', ['The guard’s eyes became much sharper than they were', 'The bags became heavier', 'The threshold for hearing fell'], 'Hits and false alarms rose together, so the criterion moved, not the sensitivity.',
        '新しい係は、前の人より多くの刃物を見つけたが、問題のない荷物も前よりずっと多く止めた。変わったのは何だと考えられる？', '判断基準。「あり」と言いやすくなった', ['感度。前の人より、見分ける力がずっとよくなった', '荷物の量。前の人の時より、刃物が多くなった', '絶対閾。耳がよくなった'], '当たりと誤警報が一緒にふえた。動いたのは感度でなく、判断基準。'],
      ['A cancer test should miss as few patients as possible. What price must usually be accepted?', 'More healthy people will be called back', ['More sick people will be told that they are well', 'The test will take no time at all', 'Doctors will lose their sensitivity'], 'Lowering the criterion raises both hits and false alarms.',
        'がんの検査で、見のがしをできるだけへらしたい。同じ検査のまま、引きかえに受け入れることは？', '健康なのに、再検査に呼ばれる人がふえる', ['病気なのに「健康です」と言われる人がふえる', '検査にかかる時間が、まったくなくなる', '医師が病気を見分ける力が、だんだん下がっていく'], '「あり」と言いやすくすると、当たりと誤警報の両方がふえる。'],
      ['On a train you miss a ringtone that you hear easily at home. Your ears are the same. Why?', 'Against loud noise the sound must be stronger to stand out', ['The absolute threshold never changes, so this cannot happen', 'Train windows stop the sound', 'Ears rest while the body is moving'], 'A difference is noticed relative to the background.',
        '家なら聞こえる着信音に、電車では気づかない。耳は同じなのに、なぜ？', 'まわりがうるさいほど、大きな差がないと目立たない', ['絶対閾はいつも同じなので、本当は聞こえている', '電車の窓が、音を全部止める', '体が動く間、耳は休んでいる'], '気づくかどうかは、まわりとの差の割合で決まる。'],
      ['After staring at a red circle you look at a white wall and see a greenish circle. What does this suggest?', 'Red and green are handled as an opposite pair', ['The wall was painted green a long time ago', 'Cones for red have died', 'The blind spot moved to the center'], 'The tired “red” side lets the opposite side win for a moment.',
        '赤い丸を見つめてから白い壁を見ると、緑がかった丸が見えた。ここから考えられることは？', '赤と緑は、反対の組として処理されている', ['壁が、昔は緑色にぬられていた', '赤を受け取る細胞が、死んでしまった', '盲点が、目の真ん中に動いた'], '赤の側が疲れて、反対の側がしばらく強く出る。']],
    xa: [
      ['A chef wants guests to notice extra salt in a soup that is already salty. What does Weber’s law suggest?', 'More must be added than in a mild soup', ['The same pinch works in every soup', 'Less is needed, because the tongue is awake', 'Salt cannot be noticed twice'], 'The needed change grows with the starting level.',
        'もともと塩からいスープで、塩を足したことに気づいてもらいたい。ヴェーバーの法則から言えることは？', 'うす味のスープより、多く足す必要がある', ['どのスープでも、同じひとつまみで足りる', '舌が敏感になっているので、少しでよい', '塩の味は、2度目には感じられない'], '必要な変化は、もとの強さに合わせて大きくなる。'],
      ['Sailors on night watch are told to look slightly beside a faint light, not straight at it. Why?', 'Rods, which work in dim light, lie outside the center', ['The center of the eye is the blind spot, where nothing is seen', 'Cones are damaged by weak light, so the eye turns them off', 'Looking straight makes the light go out'], 'The center is full of cones, which need more light.',
        '夜の見張りでは、弱い光を、まっすぐでなく少し横にずらして見るとよい。なぜ？', '暗い所で働く桿体は、中心の外側に多いから', ['目の中心が、ちょうど盲点になっているから', '錐体は、弱い光で傷ついてしまうから', 'まっすぐ見ると、光が消えるから'], '中心には錐体が集まり、明るさが足りないとよく働かない。']],
    f: { b: 'We notice ratios, not amounts. Saying “I detect it” mixes sensitivity with a decision.', bj: '私たちが気づくのは、変化の量ではなく割合。「ある」という答えには、見分ける力（感度）と、どこで「ある」と言うか（判断基準）の両方が入っている。',
      s: ['Sensation receives, perception interprets.', 'Weber: the ratio stays the same.', 'Hits alone do not show sensitivity.'], sj: ['感覚は信号を受け取り、知覚はその意味を読み取る。', 'ヴェーバーの法則：やっと気づける差は、もとの量に対してほぼ同じ割合になる。', '当たりの数だけでは、見分ける力（感度）は分からない。空振りの数も見る。'],
      k: ['Weber’s law', 'sensitivity', 'criterion'], kj: ['ヴェーバーの法則', '感度', '判断基準'],
      pre: ['You hold 100 g and then 1,000 g. When is it easier to notice 10 g more?', ['With 100 g', 'With 1,000 g', 'The same'], 'With 100 g. It is a change of 10%, not 1%.', 0],
      prej: ['100グラムの荷物と、1000グラムの荷物がある。どちらにも10グラム足す。重くなったと気づきやすいのは？', ['100グラムの荷物', '1000グラムの荷物', 'どちらも同じ'], '100グラムの荷物。10グラムは、100グラムの10%、1000グラムの1%にあたる。', 0],
      tr: 'Think of a yes/no judgment you make often. Is it worse to miss, or to raise a false alarm?', trj: '暮らしの中で、「ある」か「ない」かを決める判断を1つ選んでみよう。困るのは、見のがしと空振りのどちら？',
      tm: 'Checking whether I left the stove on. A miss is dangerous, so I accept many false alarms and go back to look.', tmj: 'ガスの消し忘れ。見のがすと危ないので、空振りが多くても、もどって確かめる。',
      now: ['Spam filters make the same choice.', 'Block anything slightly odd, and real mail gets lost. Block only the surest cases, and junk gets in.'], nowj: ['迷惑メールの振り分けも、「迷惑メールか、そうでないか」の判断。', '少しでも怪しいメールを全部はじくと、大事なメールまで消える。確かな時だけはじくと、迷惑メールが入ってくる。'] },
    refs: ['Stevens, S. S. (1957). On the psychophysical law. Psychological Review, 64, 153–181. doi:10.1037/h0046162', 'Hurvich, L. M., & Jameson, D. (1957). An opponent-process theory of color vision. Psychological Review, 64, 384–404. doi:10.1037/h0041403', 'OpenStax, Psychology 2e, ch. 5 “Sensation and Perception”. https://openstax.org/books/psychology-2e/pages/5-introduction'] });

  // ---- 8. 知覚 ----
  L(8, { ic: '🖼️', t: ['見えているのは、写真ではない：知覚', 'Seeing is not a photograph: perception'],
    hk: ['A friend walks away and shrinks in your eye. Why does the friend not look smaller?', '遠ざかる友だちは、目の中では半分になる。縮んで見えないのはなぜ？'],
    bd: `# Making things out of pieces
The eye receives patches of light. The mind first separates a figure from its background, then groups the pieces.
> Near things go together (proximity)
> Like things go together (similarity)
> Smooth lines continue (good continuation)
> Gaps are filled in (closure)
# Seeing depth
The image in the eye is flat, yet we see depth.
- Binocular disparity: the two eyes get slightly different images, and the difference shows distance
- Monocular cues: clues for one eye, such as overlap, size, and lines that meet far away
The two-eye cue works best at short distances.
? Close one eye. Can you still tell that the cup is in front of the book? ｜ Yes. The cup covers part of the book. Overlap works with one eye.
# Constancy
A door that opens becomes a slanted shape in the eye, but we still see a rectangle. We see things as keeping their size, shape, brightness and color. This is perceptual constancy. The mind takes distance and light into account.
> An illusion: a real thing is seen wrongly, in much the same way by most people
> A hallucination: something is perceived although nothing is there
! Illusions are not failures of the eye. They show the rules that usually make us right.`,
    bdj: `# 部品から、ものを作る
目に入るのは、光のまだら模様です。心は、まず「図」を「地」（背景）から分け、部品をまとめます。図と地が入れ替わり、つぼにも、向き合う2つの顔にも見える絵もあります。
> 近いものは、まとまる（近接）
> 似たものは、まとまる（類同）
> なめらかな線は、続く（よい連続）
> すき間は、うめられる（閉合）
# 奥行きを見る
目の中の像は平らなのに、奥行きが見えます。
- 両眼視差：右目と左目の像の、わずかな違い。違いの大きさから距離が分かる
- 単眼の手がかり：片目でも使えるもの。重なり、大きさ、遠くで集まる線など
両眼視差は、近い所でよく効きます。遠い山の奥行きは、ほとんど片目の手がかりで見ています。
? 片目を閉じても、コップが本の手前にあると分かる？ ｜ 分かる。コップが本の一部を隠している。「重なり」は片目で使える。
# 変わらずに見える
ドアが開くと、目の中の形はゆがみます。それでも長方形に見えます。大きさ、形、明るさ、色が変わらずに見えることを、知覚の恒常性と言います。心が、距離や光の具合を計算に入れているのです。
> 錯覚：本当にあるものが、違って見える。たいていの人に同じように起こる
> 幻覚：そこにないものが、見えたり聞こえたりする
! 錯覚は、目の失敗ではありません。ふだんは私たちを正しくみちびく「決まり」が、表に出たものです。`,
    m: [['How do we recognize a letter?', 'Three ideas. Template: we match it to a stored picture, but then every new handwriting would need its own picture. Features: we find parts such as slanted lines, and Hubel and Wiesel found cells in a cat’s brain that respond to lines at one angle. Prototype: we compare it with a typical example. Real recognition also uses context, from the top down.'],
      ['Seeing motion', 'A film is a series of still pictures, yet we see movement. This is apparent motion. And when you turn your eyes the image slides, but the room stays still, because the brain allows for its own commands to the eyes.'],
      ['What can babies see?', 'We cannot ask them, so researchers measure where they look and for how long. Fantz found that babies less than five days old looked longer at patterns than at plain colors. Their sight is blurred at first and improves quickly in the first year.'],
      ['The visual cliff', 'Babies who can crawl usually refuse to cross a glass floor over a drop. That shows they see depth, but not that they were born fearing heights. The fear grows with experience of moving. In another study, a kitten that walked by itself learned to use depth, while a kitten carried past the same sights did not.']],
    mj: [['文字をどう見分けるか', '3つの考えがあります。型（テンプレート）と照らし合わせる説では、手書きの数だけ型が要ることになります。特徴に分ける説は、ななめの線などの部品を手がかりにします。ヒューベルとウィーゼルは、ネコの脳で、決まった傾きの線にだけ反応する細胞を見つけました。原型（プロトタイプ）説は、典型的な例と比べると考えます。実際には、前後の文脈も使います。'],
      ['動きを見る', '映画は止まった絵の連続ですが、動いて見えます。これを仮現運動と言います。また、目を動かすと像はすべるのに、部屋は止まって見えます。脳が、自分の出した「目を動かせ」という命令を計算に入れるためです。'],
      ['赤ちゃんには何が見えるか', '赤ちゃんには聞けないので、どこを、どれくらい長く見るかを測ります。ファンツは、生後5日にならない子でも、無地より模様を長く見ることを見つけました。初めはぼやけていますが、最初の1年で急によくなります。'],
      ['視覚的断崖', 'はいはいのできる子の多くは、下が深く見えるガラスの床をわたりません。奥行きが見えている証拠ですが、生まれつき高い所をこわがる証拠ではありません。こわさは、自分で動く経験とともに育ちます。別の実験では、自分の足で歩いた子ネコは奥行きを使えるようになり、同じ景色を箱で運ばれて見た子ネコは、うまく使えませんでした。']],
    qa: [
      ['On a poster, a price is printed close to the wrong product, and shoppers misread it. Which rule caused this?', 'Proximity: near things are seen as one group', ['Closure: the mind fills in the missing parts', 'Constancy: size seems to stay the same', 'Disparity: the two eyes see different images'], 'Moving the price nearer to its own product fixes it.',
        'ちらしの値段が、別の商品の近くに印刷され、客が読みちがえた。原因になった見え方の決まりは？', '近接。近いものは、1つの組に見える', ['閉合。欠けた所を、心がうめて見てしまう', '恒常性。遠くても、大きさが変わらずに見える', '両眼視差。左右の目の像の違いから、奥行きが見える'], '値段を自分の商品に近づければ直る。'],
      ['A white shirt in a dark room reflects less light than black coal in sunshine, yet the shirt looks white. Why?', 'The mind compares it with the light on things around it', ['The eye measures the exact amount of light and reports it', 'White things produce their own light', 'Coal turns gray in sunshine'], 'Brightness constancy depends on ratios within the scene.',
        '暗い部屋の白いシャツは、日なたの石炭より、目に届く光が少ない。それでも白く見えるのは、なぜ？', 'まわりの明るさと比べて、判断しているから', ['目が、届いた光の量をそのまま正確に伝えているから', '白いものは、自分で光を出しているから', '石炭は、強い日の光が当たると灰色に変わるから'], '明るさの恒常性。同じ場面の中の割合で決まる。'],
      ['A pilot who has lost one eye can still land a plane. What explains this best?', 'Overlap, size and converging lines work with one eye', ['The other eye slowly grows stronger and makes two images', 'Depth is felt through the movement of the seat, not seen', 'Landing needs no sense of distance'], 'Binocular disparity helps mostly at close range. Monocular cues remain.',
        '片目を失った操縦士が、今も飛行機を着陸させている。いちばんよい説明は？', '重なりや、遠くで集まる線は、片目でも使える', ['残った目が2倍に育って、両目の代わりをしている', '奥行きは、座席のゆれだけで感じている', '着陸には、距離の感覚が要らない'], '両眼視差が役立つのは主に近い所。単眼の手がかりは残っている。'],
      ['Most people see one of two equal lines as longer. One patient hears voices in an empty room. What is the difference?', 'The first misreads something real; the second has nothing there', ['The first happens only to people who are ill', 'The second is shared by most people', 'The first is about the ears, and the second is about the eyes'], 'An illusion has a stimulus. A hallucination does not.',
        '同じ長さの2本の線が、多くの人には違う長さに見える。ある患者には、だれもいない部屋で声が聞こえる。2つの違いは？', '前は、あるものの見まちがい。後は、もとがない', ['前は、病気の人にだけ起こる、特別なことである', '後は、ほとんどの人に同じように起こる', '前は耳の、後は目の働きである'], '錯覚には、もとになる刺激がある。幻覚にはない。'],
      ['Crawling babies stop at a glass “cliff.” A parent says, “So fear of heights is inborn.” Why is that too strong?', 'These babies already had weeks of experience moving around', ['Babies of that age cannot see glass or anything that lies below it', 'The babies were asleep', 'No animals were tested, so nothing can be said about babies'], 'It shows depth perception. The fear seems to grow with moving.',
        'はいはいする赤ちゃんが、ガラスの「がけ」の前で止まった。親が「高い所をこわがるのは生まれつきだ」と言う。言いすぎなのは、なぜ？', 'その子たちは、もう自分で動く経験をしていたから', ['赤ちゃんの目には、ガラスの下がまったく見えないから', 'その子たちは、眠っていたから', '動物の赤ちゃんでは、まだ一度も調べたことがないから'], '奥行きが見えることは示すが、こわさは動く経験とともに育つらしい。']],
    xa: [
      ['In a photo a man far away looks tiny beside a woman close by, but in real life he did not. What is weaker in the photo?', 'Information about distance', ['The number of colors', 'The rule of closure', 'The man’s real height'], 'With fewer distance cues, size constancy becomes weaker.',
        '写真では、遠くの人がとても小さく見えた。その場では、そう見えなかった。写真で弱くなったものは？', '距離についての情報', ['使われている色の数', '「閉合」の決まり', 'その人の本当の身長'], '距離の手がかりがへると、大きさの恒常性も弱くなる。'],
      ['You read “TAE CAT” as “THE CAT,” although the middle letters have the same shape. What does this show?', 'Context shapes what we see', ['We read each letter alone', 'The eyes send two different pictures', 'Letters are recognized by color'], 'Knowledge from above fills in what the shape leaves open.',
        '同じ形の字が、「12 I3 14」の中では13に、「A I3 C」の中ではBに見える。ここから分かることは？', 'まわりの文脈が、見え方を決めている', ['字は、1つずつ切りはなして読まれている', '左右の目が送る絵の違いから、字が決まる', 'それぞれの字は、形でなく色で見分けられている'], '形だけでは決まらない所を、知識がおぎなう。']],
    f: { b: 'Perception builds a stable world from changing signals, using rules that are usually right.', bj: '知覚は、変わりつづける信号から、変わらない世界を組み立てる。使う決まりは、たいてい正しい。',
      s: ['Figure first, then groups.', 'Two eyes for near depth, many cues for one.', 'Constancy corrects for distance and light.'], sj: ['まず図と地を分け、次にまとめる。', '奥行きは、両目でも片目でも見える。', '恒常性は、距離と光を計算に入れる。'],
      k: ['Binocular disparity', 'perceptual constancy', 'illusion'], kj: ['両眼視差', '知覚の恒常性', '錯覚'],
      pre: ['Can you see depth with one eye closed?', ['No', 'Yes, partly', 'Only at night'], 'Yes, partly. Overlap and size still help.', 1],
      prej: ['片目を閉じても、奥行きは分かる？', ['分からない', 'ある程度は分かる', '夜だけ分かる'], 'ある程度は分かる。重なりや大きさが手がかりになる。', 1],
      tr: 'Look at the screen or page in front of you. Find one place where proximity makes a group.', trj: '目の前の画面か紙で、「近いからまとまって見える」所を1つ探して書く。',
      tm: 'On my phone, the clock and the date sit close together, so they look like one piece of information.', tmj: 'スマホの画面。時刻と日付が近いので、1つの情報に見える。',
      now: ['Good app design uses spacing, not only lines and boxes.', 'Space tells the eye what belongs together.'], nowj: ['見やすいアプリは、線や枠より「すき間」を使う。', '近さが、どれとどれが仲間かを教えている。'] },
    refs: ['Hubel, D. H., & Wiesel, T. N. (1959). Receptive fields of single neurones in the cat’s striate cortex. The Journal of Physiology, 148, 574–591. doi:10.1113/jphysiol.1959.sp006308', 'Fantz, R. L. (1963). Pattern vision in newborn infants. Science, 140, 296–297. doi:10.1126/science.140.3564.296', 'Held, R., & Hein, A. (1963). Movement-produced stimulation in the development of visually guided behavior. Journal of Comparative and Physiological Psychology, 56, 872–876. doi:10.1037/h0040546', 'Adolph, K. E., Kretch, K. S., & LoBue, V. (2014). Fear of heights in infants? Current Directions in Psychological Science, 23, 60–66. doi:10.1177/0963721413498895'] });

  // ---- 9. 学習 ----
  L(9, { ic: '🔔', t: ['行動は、どうやって身につくか：学習', 'How behavior is learned'],
    hk: ['Why do we keep checking a phone that is usually silent?', 'たいてい何も来ていないのに、なぜスマホを何度も見てしまう？'],
    bd: `# One thing announces another
Learning is a lasting change that comes from experience. In classical conditioning, a signal comes to announce an event.
> Food (unconditioned stimulus) → saliva (unconditioned response)
> Bell + food, several times → the bell alone (conditioned stimulus) → saliva (conditioned response)
If the bell keeps coming without food, the response fades. This is extinction. After a rest it may briefly return.
# Consequences shape action
In operant conditioning, what follows an action changes how often it happens.
- Reinforcement: a result that makes the action more frequent
- Punishment: a result that makes the action less frequent
“Positive” means that something is added, “negative” that something is taken away. What counts is the effect, not the intention.
> Praise after cleaning → cleaning increases: positive reinforcement
> The alarm stops when you press the button → pressing increases: negative reinforcement
? A child whines, and the parent buys candy to stop it. Who is reinforced? ｜ Both. The child gets candy, and the parent gets quiet.
# Learning without reward
Rats that wandered through a maze without food later ran it quickly once food appeared. They had learned a map without showing it. People also learn by watching others.
! Negative reinforcement is not punishment. It makes an action more frequent.`,
    bdj: `# 1つのことが、次を知らせる
学習とは、経験によって起こる、長く続く変化です。古典的条件づけでは、ある合図が、次の出来事を知らせるようになります。有名なのは、パブロフが犬で調べた実験です。犬は、えさを口に入れると、だ液を出します。えさを出す時に、いつもベルを鳴らすと、どうなるでしょう。
> えさ（無条件刺激）→ だ液（無条件反応）
> ベルとえさを何度も一緒に出す → ベルだけ（条件刺激）→ だ液（条件反応）
えさなしでベルだけを続けると、反応は弱まります。これが消去です。少し休むと、一時的にもどることがあります（自発的回復）。
# 結果が、行動を変える
オペラント条件づけでは、行動のあとに起きたことが、その行動の回数を変えます。
- 強化：行動がふえるような結果
- 罰：行動がへるような結果
「正」は何かを足すこと、「負」は何かを取りさることです。強化か罰かは、与える人のつもりではなく、行動がふえたかへったかで決まります。
> 掃除をほめられた → 掃除がふえる：正の強化
> ボタンを押すと目覚ましが止まる → 押すことがふえる：負の強化
? 子どもが泣きわめき、親が静かにさせようとお菓子を買った。強化されたのは？ ｜ 両方。子はお菓子を、親は静けさを得た。
# ほうびなしの学習
では、ほうびがなければ、学べないのでしょうか。えさのない迷路を何日も歩いたネズミは、あとで出口にえさが置かれると、すぐに迷わず走れるようになりました。えさがない間も、頭の中に迷路の地図（認知地図）ができていたのです。人は、ほかの人を見るだけでも学びます（観察学習）。
! 負の強化は、罰ではありません。行動をふやすほうの働きです。`,
    m: [['Generalization and discrimination', 'A child bitten by a small dog may fear all small dogs (generalization). When the child learns that the neighbor’s dog is safe, that is discrimination. A conditioned signal can even become the base for a new one (higher-order conditioning).'],
      ['Schedules of reinforcement', 'Rewarding every action teaches fast, but the action also stops fast. Partial reward lasts longer. Fixed ratio: every tenth item earns pay. Variable ratio: slot machines, which give the highest and steadiest rate. Fixed interval: we work harder just before a deadline. Variable interval: checking for messages that come at unknown times.'],
      ['Shaping and superstition', 'Shaping builds a new action by rewarding small steps toward it. If a reward comes by accident, the action just before it may also be repeated. Skinner described this in pigeons, and a “lucky” pen may work the same way.'],
      ['Nature sets limits', 'Rats that became sick after drinking sweet water avoided the taste, even hours later. They linked sickness with taste, not with lights or sounds. So not every signal joins every event equally well. Trained raccoons, too, slid back into “washing” coins instead of saving them (instinctive drift).'],
      ['Insight', 'Köhler’s chimpanzees seemed to solve problems suddenly, for example by stacking boxes. Later work showed that earlier experience with the tools matters a great deal.']],
    mj: [['般化と弁別', '小さな犬にかまれた子が、小さな犬をみなこわがるのが般化です。となりの家の犬は安全だと分かるようになるのが弁別です。条件刺激を土台にして、また新しい条件づけができることもあります（高次条件づけ）。'],
      ['強化スケジュール', '毎回ほうびを出すと早く身につきますが、やめるとすぐ消えます。時々のほうびは、長く続きます。出し方は4つあります。固定比率は、決まった回数ごと（10個作るごとの支払い）。変動比率は、何回目か分からない（スロットマシン）。行動の回数がいちばん多く、安定するのはこれです。固定間隔は、決まった時間ごとで、その時が近づくと行動がふえます（締め切り前の勉強）。変動間隔は、いつか分からない（来ているかもしれない連絡の確認）。'],
      ['シェイピングと迷信行動', 'シェイピングは、目標に近い小さな行動から順に強化して、新しい行動を作る方法です。ほうびが偶然来た時は、その直前の行動がくり返されることもあります。スキナーはハトでこれを報告しました。「このペンを使うと、試験がうまくいく」というげんかつぎも、同じしくみかもしれません。'],
      ['生まれつきの限界', '甘い水を飲んだあと気分が悪くなったネズミは、何時間あとのことでも、その味をさけました（味覚嫌悪学習）。気分の悪さは、光や音より味と結びつきやすいのです。どんな合図でも同じように学べるわけではありません。硬貨をためるように教えたアライグマが、硬貨をこすり合わせて「洗う」動きにもどった例もあります（本能的逸脱）。'],
      ['洞察学習', 'ケーラーのチンパンジーは、箱を積むなどして、急に問題を解いたように見えました。のちの研究では、道具を前に使った経験が大きく効くことが分かっています。']],
    qa: [
      ['After a stomach illness that followed a dish of oysters, Yui feels sick when she walks past an oyster shop with her eyes closed. What is the conditioned stimulus?', 'The smell of oysters', ['The stomach illness', 'Yui’s feeling sick', 'The restaurant’s name'], 'The smell was harmless before. It became a signal.',
        'カキを食べたあと、おなかをこわしたユイは、カキの店の前を、目をつぶって通っても気持ちが悪くなる。条件刺激はどれ？', 'カキのにおい', ['おなかをこわしたこと', 'においで気持ちが悪くなること', '食べた店の名前'], 'もとは何でもなかったにおいが、合図になった。'],
      ['Your seat-belt beep stops when you fasten the belt, so you fasten it sooner each day. What is this?', 'Negative reinforcement', ['Positive punishment', 'Extinction', 'Positive reinforcement'], 'Something unpleasant is removed, and the action increases.',
        'シートベルトをしめると警告音が止まる。だから、日ごとに早くしめるようになった。これは？', '負の強化', ['正の罰', '消去', '正の強化'], 'いやなものが取りさられ、行動がふえている。'],
      ['A teacher scolds a boy whenever he jokes, but he jokes more. What should the teacher conclude?', 'For him the scolding works as reinforcement', ['Scolding is always a punishment, so he must be joking less often', 'He cannot learn anything', 'The scolding should be louder'], 'What counts is the effect on behavior, not the intention.',
        '先生が、ふざけるたびに男の子をしかった。すると、ふざける回数がふえた。先生が考えるべきことは？', 'この子には、しかることが強化になっている', ['しかるのは罰だから、本当はへっているはずだ', 'この子は、何も学べない', 'もっと大きな声で、しかればよい'], '強化か罰かは、つもりでなく、行動がふえたかへったかで決まる。'],
      ['Which plan would keep a new habit going longest after rewards become rare?', 'Reward every time at first, then only sometimes', ['Reward every time for a year, then stop at once', 'Never reward it from the beginning', 'Reward it before the action happens'], 'Partial reinforcement resists extinction.',
        '新しい習慣を、ほうびがへっても長く続けさせたい。いちばんよい計画は？', '初めは毎回、だんだん「時々」のほうびにする', ['1年の間は毎回ほうびを出しておき、ある日急にやめる', '初めから、ほうびは出さずにおく', '行動する前に出しておき、あとでその分だけ働かせる'], '時々のほうび（部分強化）で身についた行動は、消えにくい。'],
      ['Rats explored a maze for days without food. When food was placed in it, they ran almost without errors. What does this show?', 'Learning can happen before it is shown in behavior', ['Rats can smell the right way through any maze they enter', 'Learning is impossible without a reward', 'Seeing the food suddenly made the rats more intelligent'], 'The reward brought out what had already been learned.',
        'えさのない迷路を何日も歩いたネズミは、えさが置かれると、ほとんどまちがえずに走った。ここから言えることは？', '行動に出る前から、学習は起きていた', ['ネズミは、どんな迷路でもにおいだけで通れる', 'ほうびがなければ、学習は起きない', 'えさを見て、急に知能が上がった'], 'ほうびは、もう学んでいたことを行動に出させた。']],
    xa: [
      ['A game gives a rare item after an unknown number of tries. Why do people play so long?', 'It is a variable-ratio schedule, which keeps actions frequent', ['It is a fixed-interval schedule, so people rest until the time comes', 'Rare items are always useful', 'It is classical conditioning of saliva'], 'Any next try might be the one.',
        'ゲームで、何回目に当たるか分からない「くじ」がある。長く続けてしまうのは、なぜ？', '変動比率のほうびで、回数が高く保たれるから', ['固定間隔のほうびで、時間が来るまで休めるから', '珍しい品は、いつも役に立つから', 'だ液の条件づけが、起きるから'], '次の1回が当たりかもしれない、がいつまでも続く。'],
      ['A dog fears the vet’s white coat. The vet now wears the coat while giving snacks, again and again. What is the aim?', 'To give the coat a new meaning', ['To punish the dog for its fear', 'To reward the vet', 'To make the dog hungry'], 'The old signal is paired with something good and no longer announces pain.',
        '獣医の白衣をこわがる犬がいる。獣医は白衣のまま、何度もおやつをあげた。ねらいは？', '白衣という合図に、新しい意味を持たせること', ['こわがったことに罰を与え、がまんを教えること', '獣医のほうに、ほうびを与えること', '犬の食欲を、ふやすこと'], '痛みを知らせる合図を、よいことと結び直している。']],
    f: { b: 'Signals teach us what comes next, and consequences change what we do. We also learn by maps and by watching.', bj: '合図は「次に何が来るか」を教え、結果は「また、するか」を変える。頭の地図や、見ることでも学ぶ。',
      s: ['Classical: signal and event.', 'Operant: action and result.', 'Reinforcement increases, punishment decreases.'], sj: ['古典的条件づけ：合図と出来事。', 'オペラント条件づけ：行動と結果。', '強化はふやす、罰はへらす。'],
      k: ['classical conditioning', 'operant conditioning', 'Reinforcement'], kj: ['古典的条件づけ', 'オペラント条件づけ', '強化'],
      pre: ['An unpleasant sound stops when you act, and you act more often. What happened?', ['Punishment', 'Extinction', 'Reinforcement'], 'Reinforcement. The action became more frequent.', 2],
      prej: ['ボタンを押したら、いやな音が止まった。それから、ボタンを押すことがふえた。起きたのは？', ['罰', '消去', '強化'], '強化。行動がふえている。', 2],
      tr: 'Pick a habit. Write what comes just before it and what comes just after it.', trj: '習慣を1つ選び、その直前にあることと、直後に得ていることを書く。',
      tm: 'Before: I sit on the sofa. After: a funny video sometimes appears. The sofa is the signal, and the video is the reward.', tmj: '直前：ソファにすわる。直後：たまにおもしろい動画が出る。ソファが合図で、動画がほうび。',
      now: ['Notifications are signals, and new messages are rewards that come at unknown times.', 'Turning off the signal is often easier than fighting the habit.'], nowj: ['通知は合図、新しい連絡は、いつ来るか分からないほうび。', '習慣とたたかうより、合図を消すほうがやさしいことが多い。'] },
    refs: ['Rescorla, R. A. (1988). Pavlovian conditioning: It’s not what you think it is. American Psychologist, 43, 151–160. doi:10.1037/0003-066X.43.3.151', 'Garcia, J., & Koelling, R. A. (1966). Relation of cue to consequence in avoidance learning. Psychonomic Science, 4, 123–124. doi:10.3758/BF03342209', 'Tolman, E. C. (1948). Cognitive maps in rats and men. Psychological Review, 55, 189–208. doi:10.1037/h0061626', 'Breland, K., & Breland, M. (1961). The misbehavior of organisms. American Psychologist, 16, 681–684. doi:10.1037/h0040090', 'Birch, H. G. (1945). The relation of previous experience to insightful problem-solving. Journal of Comparative Psychology, 38, 367–383. doi:10.1037/h0056104', 'Bandura, A., Ross, D., & Ross, S. A. (1961). Transmission of aggression through imitation of aggressive models. Journal of Abnormal and Social Psychology, 63, 575–582. doi:10.1037/h0045925'] });

  // ---- 10. 記憶 ----
  L(10, { ic: '🗝️', t: ['覚える、しまう、取り出す：記憶と忘却', 'Encode, store, retrieve: memory and forgetting'],
    hk: ['You know the name. It is on the tip of your tongue. Is it forgotten?', '名前が、のどまで出ている。それは「忘れた」こと？'],
    bd: `# Three stores
> Sensory memory: holds what we see or hear for a moment
> Short-term memory: holds a few items for less than about 30 seconds unless we repeat them
> Long-term memory: can last for a lifetime
Attention moves things from the first to the second. Short-term memory is small. The old estimate was seven items, and newer work says about four chunks.
- Chunking: joining pieces into larger units, as in 0312-2027
- Working memory: short-term memory at work, holding and using information at once
? Why is 1 9 4 5 2 0 0 1 easier than eight random digits? ｜ It becomes two chunks, two years you know.
# Getting it back
Remembering depends on cues. A cue works well when it was there when you learned (encoding specificity). Going back to a room can bring back why you left it. Memory is also rebuilt each time from pieces and from what we expect, so confident memories can be wrong.
# Why we forget
> Never encoded: you did not pay attention
> Decay: memory fades, fast at first and then slowly
> Interference: similar memories get in the way
> Retrieval failure: it is there, but no cue reaches it
! Forgetting is not always loss. Often the memory remains, and only the path is missing.`,
    bdj: `# 3つの入れ物
> 感覚記憶：見たもの、聞いたものが、ほんの一瞬残る
> 短期記憶：少しの数だけ。くり返さなければ、30秒足らずで消える
> 長期記憶：一生残ることもある
感覚記憶のうち、注意を向けたものだけが短期記憶に入ります。短期記憶は小さく、昔は「7つほど」と言われました。今は「4つほどのまとまり」と考える研究が多くあります。
- チャンク化：ばらばらのものを、大きなまとまりにすること
- 作業記憶：情報を置いておきながら、同時に使う働き
? 「19452001」は、でたらめに並んだ8つの数字より覚えやすい。なぜ？ ｜ 「1945年」と「2001年」という、知っている2つの年に分けると、2つのまとまりですむから。
# 取り出す
思い出せるかは、手がかりしだいです。覚えた時にもあった手がかりが、よく効きます（符号化特定性）。用事を忘れても、もとの部屋にもどると思い出すことがあります。昔の友だちの名前も、写真を見るとふと出てくることがあります。記憶は、思い出すたびに、かけらと予想から組み立て直されます。だから、自信があってもまちがうことがあります。
# なぜ忘れるか
> 入っていない：注意を向けていなかった
> 薄れる：初めは速く、あとはゆっくり
> 干渉：似た記憶が、じゃまをする
> 検索の失敗：あるのに、手がかりが届かない
! 忘れることは、いつも「消えた」ことではありません。記憶は残っていて、道が見つからないだけのことも多いのです。`,
    m: [['Parts of working memory', 'Baddeley’s model has a loop for sounds and words, a sketchpad for pictures and places, and a central executive that directs attention. An episodic buffer was added later to join the pieces. This is why it is hard to listen to two talks at once, but possible to listen while drawing.'],
      ['Kinds of long-term memory', 'Declarative (explicit) memory can be put into words: facts (semantic) and events (episodic). Non-declarative (implicit) memory shows itself in action, such as riding a bicycle. The patient H.M. lost the power to form new event memories after surgery that removed much of both hippocampi, yet he improved at drawing in a mirror from day to day.'],
      ['Two directions', 'Anterograde amnesia: new events cannot be stored after the injury. Retrograde amnesia: events before the injury are lost. Proactive interference: old learning disturbs new, as when you type your old password. Retroactive interference: new learning disturbs old.'],
      ['Place and mood', 'A famous 1975 study found that divers recalled words best where they had learned them. A careful repeat in 2021 did not find this. Bower also reported that mood works as a cue, and later failed to repeat it himself. Effects of place and mood are smaller and less certain than textbooks suggest.'],
      ['What helps', 'Test yourself instead of rereading. Spread practice over days. Give the material meaning and several cues. Overlearning, practice after you can already do it, helps, but part of the gain fades within weeks.']],
    mj: [['作業記憶の部品', 'バドリーのモデルには、音と言葉をくり返す「音韻ループ」、絵や場所を置く「視空間スケッチパッド」、注意を割りふる「中央実行系」があります。のちに、情報をまとめる「エピソード・バッファ」が足されました。2つの話を同時に聞くのはむずかしいのに、絵をかきながら話を聞けるのは、使う部品が違うからです。'],
      ['長期記憶の種類', '言葉にできるのが宣言的（顕在）記憶で、知識（意味記憶）と出来事（エピソード記憶）があります。自転車の乗り方のように、することで表れるのが非宣言的（潜在）記憶です。両側の海馬の多くを手術で失った患者H.M.は、新しい出来事を覚えられなくなりました。それでも、鏡を見ながら線をなぞる練習は、日ごとに上手になりました。'],
      ['2つの向き', '記憶の失い方にも、じゃまのされ方にも、2つの向きがあります。けがなどで記憶を失う時、そのあとの新しい出来事を覚えられないのが前向性健忘、それより前の出来事を思い出せないのが逆向性健忘です。干渉では、古い学習が新しい学習のじゃまをするのが順向干渉です。パスワードを変えたのに、前のものを打ってしまう時がそうです。反対に、新しい学習が古い学習のじゃまをするのが逆向干渉です。'],
      ['場所と気分', '1975年の有名な研究では、ダイバーは覚えた場所で思い出すほうが成績がよいとされました。2021年にていねいにくり返した研究では、同じ結果になりませんでした。気分が手がかりになるという結果も、報告したバウアー自身が、あとで再現できませんでした。場所や気分の効果は、教科書で言われるほど大きくも確かでもなさそうです。'],
      ['役に立つ覚え方', '読み直すより、自分に問題を出す。日を分けて練習する。意味をつけ、手がかりをふやす。できるようになってからも続ける「過剰学習」も役に立ちますが、その効果の一部は数週間で薄れます。']],
    qa: [
      ['You meet your dentist at the beach and cannot recall who it is. At the clinic you would know at once. Why?', 'The usual cues are missing at the beach', ['The memory faded away after your last visit', 'You never paid attention to the dentist’s face', 'Your short-term memory is too small'], 'The memory is there, and the cue that reaches it is not.',
        '海で歯医者さんに会ったが、だれだか思い出せない。医院でなら、すぐ分かるはず。なぜ？', 'いつもの手がかりが、海にはないから', ['前に会ってから、記憶が消えてしまったから', '会った時に、顔を一度も覚えていなかったから', '短期記憶が小さくて、顔がすぐ消えるから'], '記憶はある。そこへ届く手がかりが足りない。'],
      ['After changing your phone’s passcode, your fingers keep entering the old one. What is this?', 'Old learning gets in the way of the new', ['New learning wipes out the old one', 'The new passcode was never encoded', 'The old passcode has decayed'], 'This is proactive interference.',
        'スマホの暗証番号を変えたのに、つい前の番号を打ってしまう。何が起きている？', '古い学習が、新しいほうのじゃまをしている', ['新しい学習が、古いほうを消してしまっている', '新しい番号が、一度も頭に入っていない', '古い番号が、時間とともに薄れている'], 'これを順向干渉と言う。'],
      ['Which plan gives the best memory two weeks later, with the same total time?', 'Four short self-tests on different days', ['One long evening of rereading', 'Reading four times on the last morning', 'Copying the text neatly once'], 'Retrieval practice and spacing both help lasting memory.',
        'どの勉強も、合計の時間は同じだとする。2週間後に、いちばんよく覚えていると考えられるのは？', '日を分けて4回、自分に短い問題を出す', ['ひと晩、長い時間をかけて何度も読み直す', '最後の朝に、続けて4回読む', '文章を1回、時間をかけてきれいに書き写す'], '思い出す練習と、間をあけることの、両方が効く。'],
      ['A patient cannot remember meeting you yesterday, but gets better each day at a puzzle. What does this suggest?', 'Memory for events and memory for skills are separate', ['The patient remembers you but is pretending to have forgotten', 'Skills are not kept in memory at all', 'The puzzle itself becomes a little easier with each new day'], 'One system can fail while another still works.',
        'ある患者は、昨日会ったことを覚えていない。それなのに、パズルは日ごとに上手になる。ここから考えられることは？', '出来事の記憶と、技の記憶は、別のしくみである', ['この人は、本当は覚えていて、忘れたふりをしている', '技は、記憶とは関係がない', 'パズルが、日ごとにやさしくなっている'], '片方がこわれても、もう片方は働くことがある。'],
      ['A witness was asked, “How fast was the car when it smashed into the other?” Why is this wording a problem?', 'It can change the memory that is rebuilt', ['It is too short to understand', 'Witnesses cannot remember speed', 'It erases all the witness’s other memories'], 'A leading word becomes one of the pieces used in rebuilding.',
        '目撃者に「車が激突した時、速さは？」とたずねた。この言い方が問題なのは、なぜ？', '組み立て直される記憶を、変えてしまうから', ['質問が短すぎて、聞かれたことが伝わらないから', '目撃者は、速さを決して覚えていないから', 'ほかの記憶を、全部消してしまうから'], '「激突」という言葉が、組み立てに使うかけらになる。']],
    xa: [
      ['A waiter remembers twelve orders by turning each table into a little story. Which two things help him?', 'Chunking and meaning', ['Decay and interference', 'Sensory memory and luck', 'Repeating sounds and hurrying'], 'Stories join pieces and connect them to what he knows.',
        '12人分の注文を、テーブルごとに短いお話にして覚える店員がいる。助けになっている2つは？', 'まとまりにすることと、意味をつけること', ['時間とともに薄れることと、似た記憶の干渉', '感覚記憶と、運のよさ', '音をくり返すことと、急ぐこと'], 'お話は、ばらばらのものをつなぎ、知っていることに結びつける。'],
      ['You read a page while thinking about lunch and recall nothing afterwards. Which cause of forgetting is this?', 'It was never encoded', ['It decayed over the years', 'Newer pages interfered', 'You lack a cue'], 'Without attention it did not enter memory.',
        '昼ごはんのことを考えながら1ページ読み、あとで何も思い出せなかった。いちばん合う原因は？', '初めから、記憶に入っていなかった', ['長い時間の間に、少しずつ薄れてしまった', 'あとで読んだページが、じゃまをした', '手がかりが、足りなかった'], '注意を向けていないと、記憶に入らない。']],
    f: { b: 'Memory must be put in, kept and found again. Forgetting can happen at every step.', bj: '記憶は、入れる・しまう・取り出すの3つ。忘れることは、どの段階でも起こる。',
      s: ['Attention lets things in.', 'Cues open the path.', 'Test yourself, on different days.'], sj: ['注意を向けたものが入る。', '手がかりが、道を開く。', '日を分けて、自分に問題を出す。'],
      k: ['Working memory', 'cues', 'Interference'], kj: ['作業記憶', '手がかり', '干渉'],
      pre: ['Which helps more for a test next week?', ['Reading the notes again', 'Closing them and recalling', 'Underlining more'], 'Closing them and recalling. Retrieval itself strengthens memory.', 1],
      prej: ['来週のテストに、より役立つのは？', ['ノートを読み直す', 'ノートを閉じて思い出す', '線をたくさん引く'], '閉じて思い出す。思い出すこと自体が、記憶を強くする。', 1],
      tr: 'Without looking, write three things you learned in the last lecture. Then check.', trj: '見ないで、前の講で学んだことを3つ書く。そのあと確かめる。',
      tm: 'Reinforcement increases, punishment decreases, and rats made maps. I forgot extinction, so I will test that one tomorrow.', tmj: '強化はふやす。罰はへらす。ネズミは地図を作っていた。「消去」を忘れていたので、明日もう一度ためす。',
      now: ['Photos keep the scene, but you still need a cue.', 'A one-line note about why you took it helps years later.'], nowj: ['写真は場面を残すが、思い出すには手がかりが要る。', 'なぜ撮ったかを1行書いておくと、何年かあとに効く。'] },
    refs: ['Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences, 24, 87–114. doi:10.1017/S0140525X01003922', 'Peterson, L. R., & Peterson, M. J. (1959). Short-term retention of individual verbal items. Journal of Experimental Psychology, 58, 193–198. doi:10.1037/h0049234', 'Tulving, E., & Thomson, D. M. (1973). Encoding specificity and retrieval processes in episodic memory. Psychological Review, 80, 352–373. doi:10.1037/h0020071', 'Murre, J. M. J., & Dros, J. (2015). Replication and analysis of Ebbinghaus’ forgetting curve. PLOS ONE, 10, e0120644. doi:10.1371/journal.pone.0120644', 'Murre, J. M. J. (2021). The Godden and Baddeley (1975) experiment: A replication. Royal Society Open Science, 8, 200724. doi:10.1098/rsos.200724', 'Bower, G. H., & Mayer, J. D. (1985). Failure to replicate mood-dependent retrieval. Bulletin of the Psychonomic Society, 23, 39–42. doi:10.3758/BF03329773', 'Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17, 249–255. doi:10.1111/j.1467-9280.2006.01693.x', 'Driskell, J. E., Willis, R. P., & Copper, C. (1992). Effect of overlearning on retention. Journal of Applied Psychology, 77, 615–622. doi:10.1037/0021-9010.77.5.615'] });

  // ---- 11. 言語 ----
  L(11, { ic: '💬', t: ['言葉が通じるのは、なぜ？：言語', 'Why words work: language'],
    hk: ['“It’s cold in here.” Why does someone get up and close the window?', '「この部屋、寒いね」。だれも頼んでいないのに、窓が閉まるのはなぜ？'],
    bd: `# What makes it language
> Displacement: we can talk about yesterday, or a place far away
> Arbitrariness: “dog” neither looks nor sounds like a dog
> Productivity: from few sounds we make endless new sentences
Animals communicate too, but no known animal system has all of this to the same degree.
# Built in layers
- Phoneme: the smallest sound that changes meaning, as in cat and hat
- Morpheme: the smallest unit that carries meaning. “Unkind” has two: un and kind
- Syntax: the rules for putting words into sentences
- Semantics: what words and sentences mean
- Pragmatics: what a speaker means in a situation
If any layer fails, the message suffers.
? “Can you pass the salt?” is answered “Yes, I can,” and nothing happens. Which layer failed? ｜ Pragmatics. The words were understood, but not the request.
# Understanding goes both ways
Letters build words, and words also help us see letters. After reading “doctor,” we recognize “nurse” faster. This is priming. In a story we go further. “Mina slipped. She held her knee.” We supply that she is Mina and that the fall hurt the knee. Most of us never notice that we filled the gap.
! Understanding is not adding up words. The reader builds a scene, using what is not written.`,
    bdj: `# 言葉を、言葉にしているもの
人間の言葉には、大事な特徴が3つあります。
> 超越性：昨日のこと、遠くの場所のことも話せる
> 恣意性：「いぬ」という音は、犬に似ていない
> 生産性：少しの音から、新しい文を限りなく作れる
動物も伝え合いますが、これらすべてを人間と同じほど備えたものは、知られていません。
# 重なった層
言葉は、小さな音から使い方まで、5つの層が重なってできています。
- 音素：意味を変える、いちばん小さな音。「かさ」と「ささ」の k と s
- 形態素：意味を持つ、いちばん小さな単位。「お茶」は「お」と「茶」の2つ
- 統語：語を並べて文にする決まり
- 意味：語や文が表すこと
- 語用：その場面で、話し手が言おうとしていること
いちばん下の音から、上の使い方まで、どの層が欠けても話は伝わりにくくなります。
? 「塩、取れる？」に「取れるよ」と答えて、何もしない。うまくいかなかった層は？ ｜ 語用。言葉は分かったが、お願いだと分かっていない。
# 理解は、両方向に進む
字が集まって語になり、語も字の見え方を助けます。「医者」を読んだあとは「看護師」が速く分かります。これをプライミングと言います。話の理解では、もっと先へ進みます。「ミナは転んだ。ひざを押さえた」。押さえたのはミナで、転んでひざを打ったのだと、読む人がおぎないます。おぎなったことには、ほとんど気づきません。
! 理解は、語の足し算ではありません。書かれていないことも使って、頭の中に場面を作っています。`,
    m: [['How speech begins', 'Babies first cry and coo. At about six months they babble (“ma-ma-ma”). Around the first birthday come the first words, and at about 18 to 24 months two words together, such as “more milk.” The timing varies widely from child to child.'],
      ['What makes a word easy', 'Words that are frequent, short, and easy to say are recognized and remembered better. A letter is also reported more accurately inside a real word than alone: the word superiority effect.'],
      ['Without a frame, words are not enough', 'In a 1972 study, people heard an odd text about sorting things into groups. Those who were told the title “Washing clothes” first understood and remembered much more. Prior knowledge gives a frame to put the sentences in.'],
      ['Writing', 'Writing moves among three processes: planning, turning ideas into sentences, and reviewing. They are not steps in a line. Skilled writers return to planning again and again, and change content as well as spelling.'],
      ['Conversation as cooperation', 'Grice said that we expect each other to give enough information, to be truthful, to be relevant, and to be clear (quantity, quality, relation, manner). When someone seems to break a rule, we look for a hidden meaning.']],
    mj: [['言葉の始まり', '赤ちゃんは、泣くことと「あー」「うー」から始めます。6か月ごろに「まままま」のような喃語が出ます。1歳ごろに初めての語、1歳半から2歳ごろに「もっと ミルク」のような2語の文が出ます。時期は、子どもによって大きく違います。'],
      ['分かりやすい語', 'よく使われ、短く、言いやすい語ほど、速く分かり、覚えやすくなります。また、1字だけで見せるより、本物の語の中にあるほうが、その字を正しく答えられます。これを単語優位効果と言います。'],
      ['枠がないと、語だけでは足りない', '1972年の実験では、物を分けて重ねる手順の、ふしぎな文章を聞かせました。先に「洗濯」という題を知らされた人は、ずっとよく分かり、よく覚えていました。前からの知識が、文を入れる枠になります。'],
      ['書くこと', '書く時は、計画する、文にする、見直す、の3つの働きを行き来します。一列に並んだ手順ではありません。上手な人ほど何度も計画にもどり、字だけでなく中身も直します。'],
      ['会話は、協力でできている', 'グライスは、私たちが会話で4つのことを期待していると言いました。十分な量を言う（量）、本当のことを言う（質）、関係のあることを言う（関係）、はっきり言う（様式）。だれかが破ったように見えると、私たちは隠れた意味をさがします。']],
    qa: [
      ['A bee’s dance tells others where flowers are. Which feature of human language does it clearly lack?', 'Endless new messages about any topic', ['Any information about direction', 'Any use of movement', 'Any receiver of the message'], 'The dance is about food places. Human language is productive.',
        'ミツバチのダンスは、花のある場所を仲間に伝える。人間の言葉と比べて、明らかに足りないものは？', 'どんな話題でも、新しい文を限りなく作れること', ['方向についての情報を、仲間に伝えられること', '体の動きを使って、仲間に合図すること', '受け取る相手がいること'], 'ダンスの話題は、えさの場所にほぼ限られる。人間の言葉には生産性がある。'],
      ['“Is your mother at home?” a caller asks. The child says “Yes” and hangs up. What did the child miss?', 'What the speaker meant by the sentence', ['The sounds of the words', 'The grammar of the question', 'The dictionary meaning of “mother”'], 'The literal meaning was clear, but the pragmatic meaning was a request.',
        '電話で「お母さん、いますか」と聞かれた子が、「います」と言って切った。子どもに伝わらなかったことは？', '話し手が、その言葉で頼みたかったこと', ['相手の話した、言葉の1つ1つの音', '質問の文の、文法としての形', '「お母さん」という語の、辞書の意味'], '文字どおりの意味は伝わった。伝わらなかったのは、語用の部分。'],
      ['A friend writes in a review, “The restaurant was… clean.” Why do we suspect the food was bad?', 'We expect enough relevant information and notice what is missing', ['“Clean” is given as another word for “bad” in the dictionary', 'Reviews are always untrue', 'The sentence breaks the rules of grammar'], 'Saying too little about food invites us to look for a reason.',
        '友だちが、店の感想に「うん……きれいな店だった」とだけ言った。料理はよくなかったのかと感じるのは、なぜ？', '十分に言うはずだと思うので、言わないことが気になる', ['「きれい」は、辞書では「まずい」という意味になるから', '感想は、いつもうそだから', '文が、文法の決まりを破っているから'], '料理にふれないことが、隠れた意味をさがさせる。'],
      ['Two groups hear the same unclear text. Only one group is told the title first, and that group remembers more. Why?', 'Knowledge gives a frame for connecting the sentences', ['The title already contains the answers to the memory test', 'The second group could not hear the words of the text well', 'Titles make voices louder'], 'We understand by linking sentences to what we already know.',
        '分かりにくい同じ文章を、2つの組に聞かせた。先に題を教えた組のほうが、よく覚えていた。なぜ？', '知識が枠になり、文どうしがつながったから', ['題の中に、答えが全部書いてあったから', 'もう1つの組には、言葉が聞こえなかったから', '題があると、声が大きく聞こえるから'], '私たちは、文をすでに知っていることに結びつけて理解する。'],
      ['Which is evidence that words help us see letters, not only the reverse?', 'A letter is reported better inside a word than alone', ['Long words take more time to say aloud than short ones', 'Children learn letters before words', 'Letters have different shapes'], 'Information also flows from the larger unit to the smaller one.',
        '「字が語を作る」だけでなく「語が字を見やすくする」ことの証拠になるのは？', '1字だけより、語の中のほうが、字を正しく答えられる', ['長い語のほうが、声に出して読むのに時間がかかる', '子どもは、語より先に字を習う', '字は、それぞれ形が違う'], '大きいまとまりから小さい部品へも、情報が流れている。']],
    xa: [
      ['A machine translates every word correctly, but “Break a leg!” to an actor becomes “Hurt yourself!” What is missing?', 'Knowledge of how the phrase is used', ['The sound of each letter', 'The order of the words', 'A larger list of single words'], 'Meaning in use is more than the sum of the words.',
        '翻訳機が、断りの「けっこうです」を「すばらしいです」と訳した。機械に足りなかったものは？', 'その場面で、言葉がどう使われるかの知識', ['似ている1つ1つの音を、聞き分ける力', '語を並べる順番の決まり', 'もっと多くの字の形'], '使われる場面が、意味を決めている。'],
      ['“The window broke. Ken ran away.” Most readers think Ken broke it. Where does this idea come from?', 'The reader connects the two events', ['The first sentence says so', 'The word “ran” means “break”', 'Grammar allows only that meaning'], 'It is an inference. It may be wrong.',
        '「窓が割れた。ケンは走って逃げた」。多くの人は、ケンが割ったと思う。この考えは、どこから来た？', '読む人が、2つの出来事をつないだ', ['初めの文に、はっきり書いてある', '「逃げた」に「割る」という意味がある', '文法では、その意味にしかならない'], '読み手の推論。まちがっていることもある。']],
    f: { b: 'Language is built in layers, and understanding uses knowledge that the words do not state.', bj: '言葉は層でできている。理解には、書かれていない知識も使っている。',
      s: ['Sounds, units, rules, meaning, use.', 'Words help letters, too.', 'We look for what the speaker means.'], sj: ['音、単位、決まり、意味、使い方。', '語も、字の見え方を助ける。', '私たちは、話し手の言いたいことをさがす。'],
      k: ['Morpheme', 'Pragmatics', 'priming'], kj: ['形態素', '語用', 'プライミング'],
      pre: ['“Do you have the time?” What is the speaker asking for?', ['Whether you own a clock', 'What time it is', 'Whether you are free'], 'What time it is. We hear past the literal words.', 1],
      prej: ['道で「時計、お持ちですか」と聞かれた。相手が知りたいのは？', ['時計を持っているか', '今、何時か', '時計の値段'], '今、何時か。私たちは、文字どおりの意味の先を聞いている。', 1],
      tr: 'Write one sentence you heard today that meant more than its words.', trj: '今日聞いた中で、言葉どおりでない意味を持っていた文を1つ書く。',
      tm: '“You’re early today.” My colleague meant, “Did something happen?”', tmj: '「今日は早いね」。同僚は「何かあったの？」と聞きたかったようだ。',
      now: ['Text messages lose the voice and the face.', 'One extra line about your intention prevents many quarrels.'], nowj: ['文字だけの連絡では、声と表情が消える。', 'つもりを1行足すだけで、防げるけんかは多い。'] },
    refs: ['Bransford, J. D., & Johnson, M. K. (1972). Contextual prerequisites for understanding. Journal of Verbal Learning and Verbal Behavior, 11, 717–726. doi:10.1016/S0022-5371(72)80006-9', 'Meyer, D. E., & Schvaneveldt, R. W. (1971). Facilitation in recognizing pairs of words. Journal of Experimental Psychology, 90, 227–234. doi:10.1037/h0031564', 'Reicher, G. M. (1969). Perceptual recognition as a function of meaningfulness of stimulus material. Journal of Experimental Psychology, 81, 275–280. doi:10.1037/h0027768', 'Flower, L., & Hayes, J. R. (1981). A cognitive process theory of writing. College Composition and Communication, 32, 365–387. doi:10.58680/ccc198115885', 'Grice, H. P. (1975). Logic and conversation. In Syntax and Semantics 3 (pp. 41–58). Academic Press.'] });

  // ---- 12. 思考 ----
  L(12, { ic: '🧩', t: ['考えの近道と、落とし穴：思考', 'Shortcuts and traps: thinking'],
    hk: ['A coin came up heads five times. Is tails “due”?', 'コインの表が5回続いた。次は、そろそろ裏？'],
    bd: `# Concepts
A concept groups things so that we need not start from zero each time. We judge by likeness to a typical case, a prototype. A sparrow feels more like a bird than a penguin does.
# Reasoning
- Deduction: if the premises are true, the conclusion must be true
- Induction: from cases to a likely rule. It can always be overturned
> If it rains, the road is wet. It rained. So the road is wet: valid
> If it rains, the road is wet. The road is wet. So it rained: not valid. Someone may have washed it
? “If it is a dog, it has four legs. This has four legs. So it is a dog.” Valid? ｜ No. A cat also has four legs.
# Quick judgments
We often use heuristics, shortcuts that usually work and sometimes mislead.
> Availability: what comes to mind easily seems common
> Representativeness: what looks typical seems likely, even when it is rare
We also look for evidence that fits our view. This is confirmation bias.
# Solving problems
We compare the present state with the goal and reduce the difference. Old habits can block us: we may see a box only as a container, not as a shelf (functional fixedness).
! Being smart does not remove these traps. Checking the opposite case helps more.`,
    bdj: `# 概念
概念は、ものをまとめ、毎回ゼロから考えなくてすむようにします。私たちは、典型的な例（プロトタイプ）に似ているかで判断します。スズメは、ペンギンより「鳥らしく」感じます。
# 推論
- 演繹：前提が正しければ、結論も必ず正しい
- 帰納：いくつもの例から、ありそうな決まりを引き出す。くつがえることもある
> 雨なら道がぬれる。雨が降った。だから道はぬれている：正しい
> 雨なら道がぬれる。道がぬれている。だから雨が降った：正しくない。水をまいたのかもしれない
? 「犬なら足は4本。これは足が4本。だから犬だ」。正しい？ ｜ 正しくない。ネコも4本。
# すばやい判断
私たちはよく、ヒューリスティックという近道を使います。たいていうまくいき、時々まちがえます。
> 利用可能性：思い出しやすいものを、多いと感じる
> 代表性：「らしく」見えるものを、珍しくても、ありそうだと感じる
サメの映画を見たあとは、海が前より危なく感じます。自分の考えに合う証拠ばかりを集めるくせもあります。確証バイアスです。「感じの悪い店だ」と思うと、悪い所ばかりが目に入ります。
# 問題を解く
今の状態と目標を比べ、差を縮めていきます。慣れがじゃまをすることもあります。箱を「入れ物」としか見ず、台に使えると気づかないのが、機能的固着です。
! 頭がよくても、この落とし穴は消えません。「逆だったら？」と確かめるほうが役に立ちます。`,
    m: [['Levels of a concept', 'Concepts form a ladder: fruit, apple, Fuji apple. We usually speak at the middle rung, the basic level, because it tells much with little effort.'],
      ['Belief bias', 'We accept an argument more easily when we like its conclusion. “All flowers need water. Roses need water. So roses are flowers.” The conclusion is true, but the argument is not valid.'],
      ['The gambler’s fallacy and overconfidence', 'After five heads people expect tails, but the coin has no memory. We are also too sure of our answers: people who say “I am 99% sure” are wrong far more often than one time in a hundred.'],
      ['Four stages of creative work?', 'Wallas proposed preparation, incubation, illumination and verification in 1926. It is a useful story from the reports of creators, not a tested law. The break itself has some support: a review of many experiments found that time away from a problem often helps a little.'],
      ['Does language decide thought?', 'Sapir and Whorf are linked with this idea. The strong form, that we cannot think what our language cannot say, is not supported. A weak form is. Russian has two basic words for blue, and Russian speakers were a little faster to tell two blues apart when the names differed. Language nudges attention. It does not lock the mind.']],
    mj: [['概念の段', '概念は「果物、りんご、ふじ」のように段になっています。ふだんは真ん中の段（基本レベル）で話します。少ない手間で、多くのことが伝わるからです。'],
      ['信念バイアス', '結論が気に入ると、筋道まで正しいと感じやすくなります。「花には水が要る。バラには水が要る。だからバラは花だ」。結論は本当ですが、筋道は正しくありません。'],
      ['賭ける人の思いちがいと、自信過剰', '表が5回続くと、次は裏だと感じます。でも、コインは前の結果を覚えていません。私たちは、自分の答えにも自信を持ちすぎます。「99%確かだ」と言った答えが、100回に1回よりずっと多くまちがっています。'],
      ['ひらめきの4段階？', 'ワラスは1926年に、準備、あたため、ひらめき、確かめの4段階を示しました。作り手の話から組み立てた便利な見取り図で、実験で証明された法則ではありません。ただ、問題から離れる時間には、少し助けになるという証拠があります。'],
      ['言葉が考えを決めるか', 'サピアとウォーフの名で知られる考えです。「自分の言語で言えないことは考えられない」という強い形は、支持されていません。弱い形には証拠があります。ロシア語には「青」にあたる基本の語が2つあります。ロシア語を話す人は、名前の違う2つの青を、少し速く見分けました。言葉は注意の向きを少し変えますが、考えを閉じこめはしません。']],
    qa: [
      ['After news of a plane crash, people drive long distances instead of flying. Which shortcut is at work?', 'Events that come to mind easily seem more common', ['Things that look typical of a group seem more likely', 'An argument seems logical when we like its conclusion', 'An object seems to have one use only'], 'This is availability. For the same distance, driving carries the higher risk.',
        '飛行機事故のニュースのあと、長い距離を車で行く人がふえた。働いている近道は？', '思い出しやすい出来事を、よくあることと感じる', ['見た目が「らしい」ものを、ありそうなことと感じる', '気に入った結論を、筋が通ると感じる', '物には、使い道が1つしかないと感じる'], '利用可能性。同じ距離なら、車のほうが危険は大きい。'],
      ['Tom is quiet and loves poetry. Is he more likely a professor of classics or a truck driver?', 'A truck driver, because there are far more of them', ['A professor, because he fits the picture', 'Exactly equal, because we know nothing', 'Neither, because poetry is not a job'], 'Likeness pulls us, but the numbers of people matter more.',
        'トムは静かで、詩が好き。古典の大学教授と、トラックの運転手では、どちらの見こみが大きい？', 'トラックの運転手。人数がずっと多いから', ['大学教授。静かで詩が好きな人のイメージに合うから', '同じ。何も分かっていないから', 'どちらでもない。詩は仕事ではないから'], '代表性に引かれやすいが、もとの人数の差のほうが大きく効く。'],
      ['“If a student studied, she passed. Aya passed. So Aya studied.” What is wrong?', 'She may have passed for another reason', ['Nothing, because the argument is valid', 'The first sentence must be false', 'Aya cannot have passed'], 'The rule does not say that only those who studied passed.',
        '「勉強した生徒は合格した。アヤは合格した。だからアヤは勉強した」。どこがまちがい？', 'ほかの理由で合格したかもしれない', ['まちがいはない。筋道が正しく通っている', '初めの文が、うそに決まっている', 'アヤが合格したはずがない'], '「勉強した人だけが合格した」とは言っていない。'],
      ['You think a new colleague is unfriendly. What is the best way to test the idea?', 'Look for times when the colleague was kind', ['Collect more examples of the colleague’s coldness', 'Ask a friend who already agrees with you', 'Say nothing and wait until you feel completely sure'], 'Search for what would prove you wrong.',
        '新しい同僚を「冷たい人だ」と感じている。その考えを確かめる、いちばんよい方法は？', '親切だった場面がないかを、さがしてみる', ['冷たいと感じた場面を、もっとたくさん集める', '同じように感じている友だちに、意見を聞いてみる', '確信が持てるまで、何もしないで待つ'], '自分がまちがいだと分かる証拠をさがす。確証バイアスの逆を行く。'],
      ['Locked out in the rain, you remember that your bag is waterproof and hold it over your head. What did you overcome?', 'Seeing a thing only in its usual use', ['Believing that rare events are common', 'Reasoning from cases to a rule', 'Choosing the typical member of a group'], 'Functional fixedness hides new uses of familiar things.',
        '雨の中、かばんが防水だと思い出し、頭にのせてかさ代わりにした。乗りこえたものは？', '物を、いつもの使い道だけで見ること', ['珍しいことを、よくあることだと思いこむこと', '例を集めて、決まりを引き出すこと', '仲間の中から、典型的なものを選ぶこと'], '機能的固着。見慣れた物ほど、新しい使い道が見えにくい。']],
    xa: [
      ['A family has three boys. “The next must be a girl,” says the uncle. What is the best answer?', 'The chance is still about one half', ['A girl is now much more likely', 'A boy is certain, because boys run in the family', 'It depends on what the uncle hopes'], 'Earlier births do not change the next one much.',
        '男の子が3人続いた家で、おじさんが「次は女の子に決まっている」と言う。いちばんよい返事は？', '次も、女の子の見こみはほぼ半分', ['3人も続いたのだから、女の子がずっと出やすい', '男の子の続く家だから、必ず男の子だ', 'おじさんの願いの強さによる'], '前の結果は、次をほとんど変えない。'],
      ['A headline says, “This tribe has no word for ‘time,’ so its people cannot think about time.” What is the best response?', 'Lacking a word does not mean lacking the thought', ['Right, because words create all thoughts', 'Such people must use another language to think', 'Time does not exist for anyone'], 'People can describe or act on ideas that have no single name.',
        '見出しに「この民族には『時間』という語がない。だから時間を考えられない」とある。いちばんよい返事は？', '語がないことは、考えられないことではない', ['そのとおり。考えは、すべて言葉から生まれている', 'その人たちは、別の言語で考えているはずだ', '時間は、だれにとっても存在しない'], '1つの名前がなくても、説明したり、それに合わせて動いたりできる。']],
    f: { b: 'We think with typical cases and shortcuts. They are fast and useful, and they fail in predictable ways.', bj: '私たちは、典型と近道で考える。速くて便利だが、決まったまちがえ方をする。',
      s: ['Valid is not the same as true.', 'Easy to recall is not the same as common.', 'Look for the case against you.'], sj: ['「筋道が正しい」と「本当」は別。', '「思い出しやすい」と「多い」は別。', '自分に不利な例をさがす。'],
      k: ['prototype', 'heuristics', 'confirmation bias'], kj: ['プロトタイプ', 'ヒューリスティック', '確証バイアス'],
      pre: ['A fair coin shows heads five times. What is the chance of tails next?', ['More than half', 'Half', 'Less than half'], 'Half. The coin does not remember.', 1],
      prej: ['ふつうのコインで表が5回続いた。次に裏が出る確率は？', ['半分より高い', '半分', '半分より低い'], '半分。コインは、前の結果を覚えていない。', 1],
      tr: 'Write one opinion you hold strongly, and one fact that would make you change it.', trj: '強く信じている意見を1つ書き、「これが分かったら考えを変える」という事実も1つ書く。',
      tm: 'Opinion: working from home is better for everyone. I would change it if most new staff said that they learned less at home.', tmj: '意見：在宅勤務はだれにとってもよい。新人の多くが「家では学べない」と言っていたら、考えを変える。',
      now: ['Feeds show us more of what we already like.', 'Once a week, read one good argument from the other side.'], nowj: ['おすすめの画面は、もう好きなものをふやして見せる。', '週に1度、反対側のよい意見を1つ読んでみよう。'] },
    refs: ['Rosch, E. (1975). Cognitive representations of semantic categories. Journal of Experimental Psychology: General, 104, 192–233. doi:10.1037/0096-3445.104.3.192', 'Tversky, A., & Kahneman, D. (1973). Availability. Cognitive Psychology, 5, 207–232. doi:10.1016/0010-0285(73)90033-9', 'Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131. doi:10.1126/science.185.4157.1124', 'Evans, J. St. B. T., Barston, J. L., & Pollard, P. (1983). On the conflict between logic and belief in syllogistic reasoning. Memory & Cognition, 11, 295–306. doi:10.3758/BF03196976', 'Duncker, K. (1945). On problem-solving. Psychological Monographs, 58(5). doi:10.1037/h0093599', 'Sio, U. N., & Ormerod, T. C. (2009). Does incubation enhance problem solving? Psychological Bulletin, 135, 94–120. doi:10.1037/a0014212', 'Winawer, J., et al. (2007). Russian blues reveal effects of language on color discrimination. PNAS, 104, 7780–7785. doi:10.1073/pnas.0701644104'] });

  // ---- 13. 動機づけ ----
  L(13, { ic: '🔥', t: ['人を動かすもの：動機づけ', 'What moves us: motivation'],
    hk: ['Children who loved drawing were promised a prize for it. What happened later?', '絵の好きな子に「かいたら賞をあげる」と約束した。そのあと、どうなった？'],
    bd: `# Direction and strength
Motivation is what gives behavior a direction and strength, and keeps it going.
# Early answers
> Instinct: some behavior is built in by evolution. But naming an instinct does not explain it
> Drive reduction: the body needs balance (homeostasis). A lack creates a drive, and we act to remove it
> Arousal: we also seek stimulation, neither too little nor too much
Thirst sends us to look for water, and drinking ends it. This is drive reduction at work.
? Someone climbs a cliff for fun. Which theory has trouble with this? ｜ Drive reduction. The climber raises tension on purpose.
# From inside or from outside
- Intrinsic motivation: doing it because the activity itself is interesting
- Extrinsic motivation: doing it for a result, such as money, grades or praise
Promising a reward for something people already enjoy can weaken their interest. This happens mostly when the reward is tangible and promised in advance. Praise that carries useful information does not usually have this effect.
# Three needs
Self-determination theory says that people grow when three needs are met: autonomy (I choose), competence (I can), relatedness (I belong).
! Rewards are not always bad. For dull but necessary work they help, especially for quantity.`,
    bdj: `# 向きと、強さ
動機づけとは、行動に向きと強さを与え、続けさせる働きです。
# 昔からの答え
人は、なぜ動くのでしょう。昔から、いくつもの答えが出されてきました。
> 本能：進化が用意した行動がある。ただ、名前をつけただけでは説明にならない
> 動因低減：体はバランス（ホメオスタシス）を保とうとする。足りないと動因が生まれ、それをへらすために動く
> 覚醒：私たちは刺激も求める。少なすぎても、多すぎてもいけない
のどがかわくと水をさがし、飲めばおさまる。これが動因低減の形です。
? 楽しみで岩壁を登る人がいる。説明に困るのは、どの理論？ ｜ 動因低減。わざと緊張を高めている。
# 内側から、外側から
- 内発的動機づけ：することそのものが、おもしろいからする
- 外発的動機づけ：お金、成績、ほめ言葉など、結果のためにする
毎朝走る2人でも、1人は楽しいから、もう1人は賞金のためかもしれません。
もともと好きなことに、ごほうびを約束すると、興味が弱まることがあります（アンダーマイニング効果）。起こりやすいのは、お金や品物のように形のあるごほうびを、前もって約束された時です。役に立つことを伝えるほめ言葉では、ふつう起こりません。
# 3つの欲求
自己決定理論では、3つが満たされると人は育つと考えます。自律性（自分で決めた）、有能感（できる）、関係性（つながっている）です。
! ごほうびが、いつも悪いのではありません。退屈でも必要な仕事、特に量をふやす仕事では助けになります。`,
    m: [['Maslow’s hierarchy, read carefully', 'Maslow listed needs: body, safety, belonging, esteem, self-actualization. He did not draw the famous pyramid; others did later. A study of 123 countries found that all these needs matter for well-being, but people can gain from friendship and respect even when basic needs are not fully met. So use it as a list, not as a staircase.'],
      ['Hunger', 'Blood sugar, hormones and habit all play a part. The stomach releases ghrelin, which rises before meals and signals hunger. Fat cells release leptin, which tells the brain how much energy is stored. The clock, the plate size and the company matter as well.'],
      ['Sexual motivation', 'It differs from hunger: no one dies without sex, so it is not a simple lack to be filled. Hormones play a part, and so do relationships, learning and culture. People differ widely, and some feel little or none.'],
      ['Achievement', 'Two forces work together: hope of success and fear of failure. People with strong hope tend to choose tasks of medium difficulty, where effort decides. Those driven by fear may choose very easy or impossible tasks, where failure says little about them.'],
      ['Arousal and performance', 'Some tension helps, and too much hurts, especially in difficult tasks. This is often called the Yerkes–Dodson law. The original study was about mice and learning, so take the neat curve as a rule of thumb.']],
    mj: [['マズローの階層は、注意して読む', 'マズローは、体、安全、所属、承認、自己実現の欲求をあげました。有名なピラミッドの絵は本人のものではなく、のちにほかの人が作りました。123の国の調査では、どの欲求も幸せに関わっていましたが、体や安全の欲求が十分に満たされていなくても、友情や尊敬から得るものがありました。階段ではなく、一覧として使いましょう。'],
      ['空腹', '血糖、ホルモン、習慣が、みな関わります。グレリンは主に胃から出て、食事の前にふえ、空腹を知らせます。レプチンは脂肪細胞から出て、たくわえの量を脳に伝えます。時刻、皿の大きさ、一緒に食べる人も効きます。'],
      ['性の動機', '空腹とは違います。なくても命に関わらないので、単なる「不足」ではありません。ホルモンのほか、相手との関係、学習、文化が関わります。個人差が大きく、ほとんど、またはまったく感じない人もいます。'],
      ['達成動機', '「成功したい」と「失敗がこわい」の2つが一緒に働きます。成功への希望が強い人は、努力がものを言う、中くらいのむずかしさを選びやすいとされます。失敗をこわがる人は、とてもやさしいか、無理なほどむずかしい課題を選ぶことがあります。どちらも、失敗しても自分の力のせいに見えにくいからです。'],
      ['覚醒と成績', '少しの緊張は助けになり、強すぎると、むずかしい課題ほど成績が下がります。ヤーキーズ・ドットソンの法則と呼ばれます。もとの研究はネズミの学習のものなので、きれいな山形の曲線は、目安として使いましょう。']],
    qa: [
      ['Leo already loves reading. His father promises money for each book. Later the money stops and Leo reads less than before. What is the best explanation?', 'He came to see reading as something done for pay', ['He had read the interesting books in the house by then', 'Money destroys the ability to read', 'He had never really enjoyed reading, even before the money'], 'An expected, tangible reward can crowd out interest.',
        'もともと本が好きなレオに、父が1冊ごとにお金を約束した。やがてお金がなくなると、レオは前より読まなくなった。いちばんよい説明は？', '読書を「お金のためにすること」と見るようになった', ['おもしろい本を、その間に全部読み終えてしまった', 'お金は、読む力をこわす', '初めから、読書を楽しめなかった'], '約束された、形のあるごほうびが、興味を押しのけた。'],
      ['A manager must motivate people to sort ten thousand old papers by date. Which plan fits the evidence?', 'Explain why it matters and pay for the amount done', ['Give no pay, because rewards always ruin interest', 'Tell them that the work is fun', 'Punish the slowest person each day'], 'With dull work there is little interest to lose, and rewards help quantity.',
        '古い書類1万枚を日付順に並べる、退屈な仕事を人にたのむ。研究の結果に合うたのみ方は？', '必要な理由を伝え、進んだ量に応じて払う', ['ごほうびは興味をこわすので、何も払わない', '「楽しい仕事だ」と言って聞かせる', '毎日、いちばん遅い人に罰を与える'], '退屈な仕事には、失う興味があまりない。量をふやすには報酬が役立つ。'],
      ['A coach wants to support all three needs. Which sentence does this best?', '“Choose one drill. You improved your pass. We are with you.”', ['“Do exactly what I say today and you will win the match.”', '“You are the best player here by far.”', '“Train hard or lose your place.”'], 'It offers choice, information about progress, and belonging.',
        'コーチが、自律性・有能感・関係性の3つを支えたい。いちばん合う言葉は？', '「練習を1つ選んで。パスがよくなったね。みんなで見ているよ」', ['「私の言うとおりにだけ動きなさい。そうすれば、必ず次の試合に勝てる」', '「君は、この中でだんぜん上手だ」', '「がんばらないと、試合に出さない」'], '選べること、上達の知らせ、つながりの3つが入っている。'],
      ['In hard times, people in a shelter still sing together and help each other. What does this say about a strict “ladder” of needs?', 'Belonging matters even before lower needs are fully met', ['Food and safety are not real needs, because people can sing', 'Friendship matters to people who already have enough to eat', 'Singing removes hunger'], 'Needs can matter at the same time.',
        '避難所で、食べ物も十分でない人たちが、一緒に歌い、助け合っている。「下の欲求が満ちてから上へ進む」という見方について言えることは？', '下が十分でなくても、つながりは大事にされる', ['人には、食べ物も安全も、本当は必要がない', '友だちが要るのは、豊かな人だけである', '歌えば、おなかがいっぱいになる'], '欲求は順番待ちをせず、同時に働くことがある。'],
      ['Why is “He fights because of his fighting instinct” a weak explanation?', 'It only gives the behavior another name', ['Human behavior has nothing to do with biology', 'Animals do not fight, so it cannot be an instinct', 'Instincts are too difficult to spell'], 'The instinct is known only from the fighting that it is supposed to explain.',
        '「彼がけんかをするのは、けんかの本能があるからだ」。説明として弱いのは、なぜ？', '同じ行動に、別の名前をつけただけだから', ['人間の行動には、生物としての面がまったくないから', '動物は、けんかをしないから', '本能は子どもにあるもので、大人になると消えるから'], '本能があると分かるのは、けんかをするから。説明が一回りしてもどっている。']],
    xa: [
      ['A student always chooses either baby-level puzzles or puzzles that nobody can solve. What may drive this?', 'Avoiding failures that would say something about ability', ['A strong hope of success in the easy ones', 'A lack of sugar in the blood during the test', 'Love of medium difficulty'], 'With extreme tasks, failing or winning tells little about oneself.',
        'いつも、簡単すぎるパズルか、だれにも解けないパズルばかり選ぶ生徒がいる。考えられる理由は？', '自分の力が分かってしまう失敗をさけている', ['成功したいという希望が、人一倍強い', '血糖が足りていない', '中くらいのむずかしさが好きである'], '両はしの課題なら、結果が自分の力を示しにくい。'],
      ['Praise A: “You are so clever!” Praise B: “Your second example made the point clear.” Why is B likely to support interest better?', 'It gives information about what worked', ['It is longer, and long praise is better', 'It promises a prize', 'It compares the student with others'], 'Informative feedback feeds competence without controlling.',
        'ほめ言葉A「頭がいいね！」。B「2つ目の例で、言いたいことがはっきりした」。Bのほうが興味を支えやすいのは、なぜ？', '何がよかったかの情報になっているから', ['長くほめるほど、効き目も大きくなるから', '賞を約束しているから', 'ほかの人と比べているから'], '情報のあるほめ言葉は、しばることなく有能感を育てる。']],
    f: { b: 'Motivation comes from needs, stimulation, interest and results. How a reward is given decides whether it helps.', bj: '動機は、体の必要、刺激、興味、結果から生まれる。ごほうびは、渡し方しだいで助けにも、じゃまにもなる。',
      s: ['Drives restore balance.', 'Interest can be crowded out.', 'Choose, can do, belong.'], sj: ['動因は、バランスをもどす。', '興味は、ごほうびに押しのけられることがある。', '自分で決めた、できる、つながっている。'],
      k: ['homeostasis', 'Intrinsic motivation', 'autonomy'], kj: ['ホメオスタシス', '内発的動機づけ', '自律性'],
      pre: ['Someone already enjoys a hobby. What may a promised prize do?', ['Always increase the interest', 'Sometimes weaken the interest', 'Nothing at all'], 'It sometimes weakens it.', 1],
      prej: ['もう楽しんでいる趣味に、賞を約束すると？', ['興味は必ず強まる', '興味が弱まることがある', '何も変わらない'], '弱まることがある。', 1],
      tr: 'Pick one thing you must do this week. Add one choice of your own to it.', trj: '今週しなければならないことを1つ選び、自分で決められる所を1つ足す。',
      tm: 'I must clean the bath. I choose the music and do it on Saturday morning, not when I am told.', tmj: '風呂掃除。音楽は自分で選び、言われた時でなく、土曜の朝にすると決める。',
      now: ['Apps give points and streaks for good habits.', 'Ask from time to time: would I still do this without the points?'], nowj: ['アプリは、よい習慣に点や連続記録をくれる。', '「点がなくても続ける？」と、時々聞いてみよう。'] },
    refs: ['Lepper, M. R., Greene, D., & Nisbett, R. E. (1973). Undermining children’s intrinsic interest with extrinsic reward. Journal of Personality and Social Psychology, 28, 129–137. doi:10.1037/h0035519', 'Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin, 125, 627–668. doi:10.1037/0033-2909.125.6.627', 'Cerasoli, C. P., Nicklin, J. M., & Ford, M. T. (2014). Psychological Bulletin, 140, 980–1008. doi:10.1037/a0035661', 'Ryan, R. M., & Deci, E. L. (2000). American Psychologist, 55, 68–78. doi:10.1037/0003-066X.55.1.68', 'Tay, L., & Diener, E. (2011). Needs and subjective well-being around the world. Journal of Personality and Social Psychology, 101, 354–365. doi:10.1037/a0023779', 'Bridgman, T., Cummings, S., & Ballard, J. (2019). Who built Maslow’s pyramid? Academy of Management Learning & Education, 18, 81–98.', 'Cummings, D. E., et al. (2001). Diabetes, 50, 1714–1719. doi:10.2337/diabetes.50.8.1714', 'Teigen, K. H. (1994). Yerkes–Dodson: A law for all seasons. Theory & Psychology, 4, 525–547. doi:10.1177/0959354394044004'] });

  // ---- 14. 感情 ----
  L(14, { ic: '🎭', t: ['泣くから悲しい？：感情', 'Do we feel sad because we cry? Emotion'],
    hk: ['Do you tremble because you are afraid, or are you afraid because you tremble?', 'こわいから震える？ 震えるから、こわい？'],
    bd: `# Emotion and mood
- Emotion: a short, strong reaction to something in particular. It joins body, feeling and action
- Mood: weaker and longer, often without a clear cause
Emotions help us. Fear gets us away, and a smile invites others.
? “I have been gray all week and don’t know why.” Emotion or mood? ｜ Mood. It is long and has no clear cause.
# Which comes first?
> James–Lange: the body changes first, and noticing the change is the emotion
> Cannon–Bard: the body and the feeling begin at the same time
> Schachter–Singer (two factors): the body is aroused, and we name it by looking at the situation
> Zajonc: sometimes we like or fear something before any thinking
The same fast heart can be love, fear or coffee, so the situation matters. But the famous 1962 experiment behind the two-factor theory was not clearly repeated. Today most researchers think that body, appraisal and feeling influence each other.
# Do faces speak one language?
Ekman argued that six emotions have faces known everywhere: joy, sadness, anger, fear, surprise, disgust. People in many cultures match them better than chance. Still, agreement falls in remote groups, and the same face can mean different things.
! A smile does not prove joy. People also smile when they are nervous, polite or sad.`,
    bdj: `# 感情と、気分
- 感情（情動）：決まったものへの、短くて強い反応。体・感じ・行動が一緒に動く
- 気分：弱くて長く続く。原因がはっきりしないことも多い
感情には役目があります。恐れは危険から遠ざけ、笑顔は人を招きます。
? 「今週ずっと、なんとなく重い。理由は分からない」。感情？ 気分？ ｜ 気分。長く続き、原因がはっきりしない。
# どちらが先か
こわい時、心臓がどきどきします。体の変化と「こわい」という感じは、どちらが先なのでしょう。
> ジェームズ＝ランゲ説：体が先に変わり、それに気づくことが感情になる
> キャノン＝バード説：体の変化と感じは、同時に始まる
> シャクター＝シンガー説（2要因説）：体が高ぶり、状況を見て名前をつける
> ザイアンス：考えるより先に、好きやこわいが起こることもある
同じ「どきどき」でも、恋、恐れ、コーヒーの場合があります。だから状況が大事です。ただし、2要因説のもとになった1962年の実験は、同じ結果がはっきりとは再現されていません。今は、体、受け止め方、感じが、たがいに影響し合うと考える研究者が多くいます。
# 表情は、世界共通か
エクマンは、喜び、悲しみ、怒り、恐れ、驚き、嫌悪の6つの表情は、どこでも通じると言いました。多くの文化で、偶然より高い率で当たります。ただ、遠くはなれて暮らす人々では当たる率が下がり、同じ表情が別の意味を持つこともあります。
! 笑顔は、喜びの証拠とは限りません。緊張した時、礼儀として、悲しい時にも人は笑います。`,
    m: [['Two dimensions', 'Instead of a list, Russell placed emotions on a map with two directions: pleasant–unpleasant and calm–excited. Joy is pleasant and excited, relief pleasant and calm, anger unpleasant and excited, boredom unpleasant and calm.'],
      ['Does smiling make you happy?', 'In a 1988 study, people holding a pen in their teeth found cartoons funnier. In 2016, 17 laboratories together could not repeat it. A large test in 2022 found that copying a smile can raise happiness a little, while the pen method gave no clear result. The effect is small, and it does not cure sadness.'],
      ['Display rules', 'Cultures teach when to show, soften or hide a feeling. In a study of 32 countries, people everywhere showed more emotion to friends than to strangers, but the amount differed. When someone’s face is quiet, the feeling may not be.'],
      ['Fast and slow roads', 'LeDoux described a quick road to the amygdala and a slower one through the cortex. It explains why we jump first and understand later. The map comes mainly from animals, and in people the details are still debated.']],
    mj: [['2つの方向', 'ラッセルは、感情を名前の一覧でなく、地図に置きました。快と不快、静かと高ぶりの2つの方向です。喜びは快で高ぶり、安心は快で静か、怒りは不快で高ぶり、退屈は不快で静か、となります。'],
      ['笑えば、うれしくなる？', '1988年の実験では、ペンを歯でくわえて笑顔の形になった人が、漫画をよりおもしろいと答えました。2016年に17の研究室がくり返しましたが、同じ結果になりませんでした。2022年の大きな調べでは、笑顔をまねると少しうれしさが上がり、ペンの方法ではっきりした結果は出ませんでした。効果は小さく、悲しみを治すものではありません。'],
      ['表示規則', 'いつ気持ちを見せ、弱め、隠すかは、文化が教えます。32の国の調査では、どこでも、知らない人より友だちに感情を見せていましたが、その強さは国によって違いました。顔が静かでも、心が静かとは限りません。'],
      ['速い道と、遅い道', 'ルドゥーは、扁桃体への速い道と、大脳皮質を通る遅い道があると言いました。先にとびのき、あとで分かることを説明します。ただし、主に動物の研究から描かれた地図で、人でのくわしい所は議論が続いています。']],
    qa: [
      ['You drink strong coffee before a first date, and your heart races. You think, “I must really like this person.” Which theory explains this best?', 'Two factors: arousal is named by the situation', ['Cannon–Bard: body and feeling are always separate', 'Drive reduction: the coffee fills a need', 'Display rules: you are hiding your joy'], 'The body’s arousal came from coffee, but the situation supplied the name.',
        '初めてのデートの前に濃いコーヒーを飲み、心臓がどきどきした。「この人が本当に好きなんだ」と思った。いちばんよく説明する考えは？', '2要因説。体の高ぶりに、状況を見て名前をつけた', ['キャノン＝バード説。体の変化と感じが、同時に別々に起こった', '動因低減。コーヒーが、不足をうめた', '表示規則。うれしさを、隠している'], '高ぶりはコーヒーから。名前は、その場の状況から来た。'],
      ['A person with a spinal injury feels less from the body but still reports strong emotions. For which theory is this a problem?', 'James–Lange, which makes the body the source of feeling', ['Cannon–Bard, which lets body and feeling start together', 'The two-dimension map of feelings', 'Ekman’s list of faces'], 'If feeling were only noticing the body, it should become much weaker.',
        '脊髄のけがで、体からの感覚がへった人が、今も強い感情を感じると言う。いちばん困る説は？', 'ジェームズ＝ランゲ説。体の変化が、感情のもとだとする', ['キャノン＝バード説。体の変化と感じが、同時に始まるとする', '快と不快、静かと高ぶりの地図', 'エクマンの、6つの表情の一覧'], '感情が「体の変化に気づくこと」だけなら、ずっと弱くなるはず。'],
      ['A company sells cameras that “read emotions from faces” to choose workers. What is the main scientific problem?', 'One facial movement can go with many feelings', ['Cameras cannot see faces at all', 'Emotions happen inside and do not change the face', 'People stop having emotions while they are at work'], 'Faces give hints, but they depend on person, culture and situation.',
        '会社が「顔から感情を読むカメラ」を、採用のために売っている。いちばんの科学的な問題は？', '同じ顔の動きが、いろいろな気持ちで起こる', ['カメラには、人の顔をうつすことができない', '感情は、顔をまったく変えない', '人は、仕事中に感情を持たない'], '表情は手がかりになるが、人、文化、場面によって意味が変わる。'],
      ['A guest thanks the host politely, then tells a friend, “I hated the gift.” What did the guest follow?', 'A rule about when to show feelings', ['The James–Lange order of events', 'A mood without a cause', 'A drive to restore balance'], 'Display rules shape what is shown, not only what is felt.',
        'おくり物に礼を言って笑った客が、あとで友だちに「実は苦手だった」と話した。客が従ったものは？', '気持ちをいつ見せるかの、文化の決まり', ['体の変化が先に来る、という順番', '原因のない、長く続く気分', 'バランスをもどそうとする動因'], '表示規則は、感じることでなく、見せることを決める。'],
      ['Which is the best use of the finding that smiling slightly raises happiness?', 'Treat it as a small help, not a cure', ['Tell a depressed friend to smile more', 'Conclude that feelings come only from the face', 'Reject it, because one older study failed'], 'The effect is real but small, and it depends on the method.',
        '「笑顔をまねると、少しうれしくなる」という結果の、いちばんよい使い方は？', '小さな助けとして使い、治療とは考えない', ['うつの友だちに「もっと笑えば治る」とすすめる', '感情は、顔だけから生まれると考える', '再現できない研究があったので、全部捨てる'], '効果はあっても小さく、調べ方によって変わる。']],
    xa: [
      ['Two people have a racing heart: one is about to give a speech, the other has just won a prize. Why do they name it differently?', 'They appraise the situation differently', ['Their hearts use different kinds of beats for each feeling', 'Only one of them has an emotion', 'The first has a mood and the second has none'], 'Similar arousal, different appraisal.',
        '心臓の速い人が2人。1人は発表の前、もう1人は賞をもらったところ。違う名前の感情になるのは、なぜ？', '状況の受け止め方が違うから', ['感情ごとに、心臓の打ち方の種類が決まっているから', '感情があるのは、1人だけだから', '1人目は気分で、2人目には何もないから'], '似た高ぶりでも、受け止め方で違う感情になる。'],
      ['A traveler says, “People here show no feelings, so they feel nothing.” What is the best reply?', 'What is shown and what is felt can differ', ['Right, because the face always shows the feeling', 'They have just two emotions', 'Travelers cannot see faces abroad'], 'Display rules differ across cultures.',
        '旅行者が「ここの人は表情が少ない。だから何も感じていない」と言う。いちばんよい返事は？', '見せていることと、感じていることは違う', ['そのとおり。気持ちは、いつも必ず顔に出る', 'その土地の人には、感情が2つしかない', '旅行中は、人の顔が見えにくい'], '表示規則は、文化によって違う。']],
    f: { b: 'Body, appraisal and feeling shape one another. Faces are clues, not proof.', bj: '体、受け止め方、感じは、たがいに影響し合う。表情は手がかりで、証拠ではない。',
      s: ['Emotion is short, mood is long.', 'Four answers to “which comes first?”', 'Shown is not the same as felt.'], sj: ['感情は短く、気分は長い。', '「どちらが先か」には、4つの答えがある。', '見せることと、感じることは別。'],
      k: ['James–Lange', 'two factors', 'Mood'], kj: ['ジェームズ＝ランゲ説', '2要因説', '気分'],
      pre: ['Your heart is racing. Can you tell from that alone which emotion you have?', ['Yes, each emotion has its own heartbeat', 'No, the situation matters too', 'Only doctors can'], 'No. We also read the situation.', 1],
      prej: ['心臓がどきどきしている。それだけで、何の感情か分かる？', ['分かる。感情ごとに打ち方が違う', '分からない。状況も見ている', '医師なら分かる'], '分からない。私たちは、状況も読んでいる。', 1],
      tr: 'Recall a strong feeling this week. Write the body, the situation and the name you gave it.', trj: '今週の強い気持ちを1つ思い出す。体の変化、状況、つけた名前を書く。',
      tm: 'Body: tight shoulders. Situation: a short reply from a friend. Name: anger. Later I saw that it was worry.', tmj: '体：肩がかたい。状況：友だちの返事が短かった。名前：怒り。あとで、心配だったと気づいた。',
      now: ['We add a smile to messages even when we do not smile.', 'It is a display rule for the screen.'], nowj: ['笑っていなくても、文の終わりに笑顔の絵文字をつける。', '画面の上の「表示規則」と言える。'],
      pp: { q: 'Course report: choose one ordinary scene from your day (for example, being late, choosing a drink, an argument). Explain it with ideas from three different lectures. Then write one thing these ideas cannot explain, and how you could check your explanation. Do not use real names.',
        ck: ['I described one concrete scene.', 'I used ideas from three lectures.', 'I wrote what they cannot explain.', 'I wrote how the explanation could be checked.', 'No real names appear.'],
        a: [['Needs work', 'I was late because of my brain. Everyone is like that.', 'There is no scene, and “my brain” explains everything and nothing.'],
          ['Good', 'I bought the same drink again. It had been rewarded before (learning), and it was at eye level, so I noticed it first (perception).', 'Two ideas fit the scene. A third idea, a limit and a check are missing.'],
          ['Excellent', 'I bought the same drink again. Its taste had rewarded me before (learning), its color stood out from the shelf (perception), and its advertisement came to mind first (availability). These ideas do not explain why I wanted a cold drink on a cold day. To check, I could cover the labels for a week and see whether I still choose it.', 'Three ideas explain different details, the limit is honest, and the check could prove the writer wrong.']], n: [120, 250] },
      ppj: { q: '科目レポート：1日の中のふつうの場面を1つ選ぶ（遅刻、飲み物を選んだ時、言い合いなど）。違う3つの講の考えを使って説明する。そのあと、それでも説明できないことを1つと、自分の説明を確かめる方法を1つ書く。本名は書かない。',
        ck: ['具体的な場面を1つ書いた。', '違う3つの講の考えを使った。', '説明できないことを書いた。', '確かめる方法を書いた。', '本名を書いていない。'],
        a: [['もう少し', '遅刻したのは、脳のせいだ。人はみなそうだ。', '場面がない。「脳のせい」は、何でも説明できるようで、何も説明していない。'],
          ['よい', 'また同じ飲み物を買った。前においしかったので強化され（学習）、目の高さにあったので先に気づいた（知覚）。', '2つの考えが場面に合っている。3つ目の考えと、限界、確かめ方が足りない。'],
          ['とてもよい', 'また同じ飲み物を買った。前においしかったことが強化になり（学習）、棚の中で色が目立ち（知覚）、広告がすぐ頭に浮かんだ（利用可能性）。ただ、寒い日に冷たいものがほしくなった理由は、これでは分からない。確かめるには、1週間ラベルを隠して、それでも選ぶかを見る。', '3つの考えが別々の点を説明している。限界が正直で、確かめ方は自分がまちがいだと分かるものになっている。']], n: [300, 600] } },
    refs: ['Cannon, W. B. (1927). The James–Lange theory of emotions. The American Journal of Psychology, 39, 106–124. doi:10.2307/1415404', 'Schachter, S., & Singer, J. (1962). Cognitive, social, and physiological determinants of emotional state. Psychological Review, 69, 379–399. doi:10.1037/h0046234', 'Marshall, G. D., & Zimbardo, P. G. (1979). Affective consequences of inadequately explained physiological arousal. Journal of Personality and Social Psychology, 37, 970–988. doi:10.1037/0022-3514.37.6.970', 'Zajonc, R. B. (1984). On the primacy of affect. American Psychologist, 39, 117–123. doi:10.1037/0003-066X.39.2.117', 'Russell, J. A. (1980). A circumplex model of affect. Journal of Personality and Social Psychology, 39, 1161–1178. doi:10.1037/h0077714', 'Wagenmakers, E.-J., et al. (2016). Registered Replication Report: Strack, Martin, & Stepper (1988). Perspectives on Psychological Science, 11, 917–928. doi:10.1177/1745691616674458', 'Coles, N. A., et al. (2022). A multi-lab test of the facial feedback hypothesis. Nature Human Behaviour, 6, 1731–1742. doi:10.1038/s41562-022-01458-9', 'Gendron, M., et al. (2014). Perceptions of emotion from facial expressions are not culturally universal. Emotion, 14, 251–262. doi:10.1037/a0036052', 'Barrett, L. F., et al. (2019). Emotional expressions reconsidered. Psychological Science in the Public Interest, 20, 1–68. doi:10.1177/1529100619832930', 'Matsumoto, D., et al. (2008). Mapping expressive differences around the world. Journal of Cross-Cultural Psychology, 39, 55–74. doi:10.1177/0022022107311854'] });

  const u = (...n) => n.map(i => ID + 'u' + i);
  const goals = [
    ['Explain where today’s psychology comes from and compare its main views of one person', u(1, 2), ['c']],
    ['Judge what a study can and cannot show, using method, numbers and ethics', u(3, 4), ['c']],
    ['Use the working of neurons and the brain to explain feelings and movement without overclaiming', u(5, 6), ['c']],
    ['Analyze everyday seeing and hearing as measurement and interpretation', u(7, 8), ['c']],
    ['Apply learning and memory research to change a habit or plan study', u(9, 10), ['c']],
    ['Analyze language, thinking, motivation and emotion in everyday scenes', u(11, 12, 13, 14), ['c']]
  ];
  Object.assign(sj, { units, goals, finN: 28,
    desc: '心理学の土台を、分野の順に見わたす14講。哲学からの始まり、学派、研究法、統計と倫理、神経、脳、感覚、知覚、学習、記憶、言語、思考、動機づけ、感情。用語を身近な場面で使いながら覚え、古い説が今の研究でどう直されたかも学ぶ。「心理学入門」が有名な研究の物語なら、こちらは全体の地図。',
    descT: 'Fourteen lectures that survey the foundations of psychology field by field: its roots in philosophy, schools, methods, statistics and ethics, neurons, the brain, sensation, perception, learning, memory, language, thinking, motivation and emotion. Terms are used in everyday scenes, and older claims are checked against current research. PSY 101 tells the stories; this course draws the map.' });
  Object.assign(window.LA_JA = window.LA_JA || {}, J);
  Object.assign(window.LA_JA_G = window.LA_JA_G || {}, {
    'Explain where today’s psychology comes from and compare its main views of one person': '今の心理学がどこから来たかを説明し、1人の人を見るおもな見方を比べられる',
    'Judge what a study can and cannot show, using method, numbers and ethics': '方法・数字・倫理から、研究に言えることと言えないことを判断できる',
    'Use the working of neurons and the brain to explain feelings and movement without overclaiming': '神経と脳の働きを使い、感情や動きを、言いすぎずに説明できる',
    'Analyze everyday seeing and hearing as measurement and interpretation': '日常の「見える・聞こえる」を、測ることと解釈に分けて説明できる',
    'Apply learning and memory research to change a habit or plan study': '学習と記憶の研究を、習慣を変えることや勉強の計画に使える',
    'Analyze language, thinking, motivation and emotion in everyday scenes': '日常の場面の中で、言語・思考・動機づけ・感情の働きを説明できる'
  });
  /* この科目の形：先に考える → この講の答え → しくみと例 → 書いてみる → まとめ */
  const LAB = { ph: ['How it works', 'しくみと例'], pre: ['Think first', '先に考える'], tr: ['Write it down', '書いてみる'] };
  Object.keys(F).forEach(k => { F[k].lab = LAB; });
  Object.assign(window.LA_FMT = window.LA_FMT || {}, F);
})();
