/* PSY 115 心理学概論Ⅱ：人と社会（Survey of Psychology II: People and Society）。2026-12-30 本人「内容はげんらいだいがくにのせて」「すべては自然な日本語にすること」。
   PSY 105 心理学概論Ⅰの続き14講：性格（3）→ 発達（2）→ 心の不調と助け（3）→ 人と集団・態度と文化（2）→ ストレス（2）→ 仕事 → 買い物。
   本文はオリジナル（AI と一緒に）。ほかの本や資料の文・図・問題は写していない。古い説は今の研究で直した（各講の refs。2026-12）。
   形は PSY 105 と同じ（bd / bdj は印つきの本文、m / mj は自由に読む続きの節）。depts.js より前に読む。 */
(() => {
  const la = (window.LANG_PACKS || {}).la; if (!la || !la.levels) return;
  const ID = 'psy115';
  if (la.levels.some(l => l.subjects.some(x => x.id === ID))) return;
  const sj = { id: ID, code: 'PSY 115', title: '心理学概論Ⅱ：人と社会', titleT: 'Survey of Psychology II: People and Society', credits: 3, cat: 'gen', area: 'society', fac: 'soc', ga: 'soc' };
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

  // ---- 1. 性格：無意識から ----
  L(1, { ic: '🧊', t: ['自分でも知らない自分？：精神分析とその後', 'A self you do not know: psychoanalysis and after'],
    hk: ['You forget only the appointment you did not want. Is it chance?', '行きたくない約束だけ忘れる。それは、ただの偶然？'],
    bd: `# Freud: a mind in conflict
Freud thought that much of what moves us is unconscious: wishes and fears that we do not notice. He described three working parts of personality.
- Id: wants pleasure now
- Ego: deals with reality and looks for a workable way
- Superego: judges by ideals and rules learned from parents and society
? “I want to skip work.” “That is shameful.” “I will rest on Sunday.” Which voice is the ego’s? ｜ The last. It finds a realistic way.
When these parts clash, we feel anxious, and the ego protects itself with defense mechanisms.
> Repression: a painful thing is pushed out of awareness
> Displacement: anger at the boss lands on the family
> Rationalization: “I never wanted that job anyway”
> Sublimation: aggression becomes sport or art
# Those who left
Freud’s followers moved the center. Adler saw people as striving to overcome a feeling of inferiority and to belong. Jung added a collective unconscious shared by humankind. Erikson described eight stages of life, each with its own crisis, such as trust in infancy and identity in youth.
# How it stands today
Many of Freud’s claims are hard to test, and his childhood stages have little support. But the general idea that much of the mind works outside awareness is well supported.
! “Unconscious” does not mean a hidden second person. It means processes we do not notice.`,
    bdj: `# フロイト：ぶつかり合う心
フロイトは、私たちを動かすものの多くは無意識にあると考えました。自分では気づかない願いや恐れです。そして、性格には3つの働きがあるとしました。
- イド（エス）：今すぐ、楽になりたい、手に入れたい
- 自我：現実と向き合い、できる方法をさがす
- 超自我：親や社会から取り入れた理想と決まりで、裁く
? 「仕事を休みたい」「それは恥ずかしい」「日曜にゆっくり休もう」。自我の声は？ ｜ 最後。現実にできる道を見つけている。
3つがぶつかると不安が生まれ、自我は防衛機制で自分を守ります。
> 抑圧：つらいことを、意識の外へ押し出す
> 置き換え：上司への怒りを、家族にぶつける
> 合理化：「もともと、あの仕事はほしくなかった」
> 昇華：攻撃したい気持ちが、スポーツや芸術になる
# はなれていった人たち
フロイトの弟子や、あとに続いた人たちは、「人を動かす中心は何か」に、別の答えを出しました。アドラーは、人は劣等感を乗りこえ、仲間の中に居場所を求めると見ました。ユングは、人類が共通に持つ集合的無意識を加えました。エリクソンは、一生を8つの段階に分け、それぞれに乗りこえる課題があるとしました。
# 今の見方
フロイトの主張には、確かめにくいものが多くあります。子どもの時の段階の説は、あまり支持されていません。それでも「心の多くは、気づかない所で働く」という大きな考えは、今の研究でも支持されています。
! 無意識とは、かくれたもう1人の自分ではありません。気づかないうちに進む働きのことです。`,
    m: [['More defenses', 'Denial refuses to see a fact. Reaction formation shows the opposite feeling, as when dislike becomes exaggerated kindness. Regression returns to childish ways under stress. Identification borrows strength from someone admired. Everyone uses defenses at times; the problem is when they are rigid and hide reality.'],
      ['Freud’s stages', 'He proposed oral, anal, phallic, latency and genital stages, and thought that problems at a stage leave a mark on adult personality. Later studies have not given good support to such links. They are part of history, not a way to explain a person you know.'],
      ['Adler and Jung in more detail', 'Adler spoke of a “style of life,” the pattern by which a person meets work, friendship and love, and of social interest as a measure of health. Jung distinguished the ego from the self, the center of the whole mind, and described the shadow, the side we do not want to see. These ideas are used more in therapy and literature than in experiments.'],
      ['Erikson’s eight crises', 'Trust or mistrust; autonomy or shame; initiative or guilt; industry or inferiority; identity or confusion; intimacy or isolation; care for the next generation or stagnation; integrity or despair. Ages and order vary, but the questions are useful.']],
    mj: [['ほかの防衛機制', '否認は、事実を見ようとしないこと。反動形成は、きらいな人に親切すぎるなど、逆の気持ちを見せること。退行は、つらい時に子どものようなふるまいにもどること。同一化は、あこがれの人の強さを自分のもののように感じること。だれでも時々使います。こまるのは、いつも同じ方法に頼り、現実が見えなくなる時です。'],
      ['フロイトの段階', '口唇期、肛門期、男根期、潜伏期、性器期の5つを考え、ある段階でのつまずきが大人の性格に残るとしました。のちの研究では、このつながりはあまり確かめられていません。知っている人の性格を説明する道具ではなく、歴史として読みましょう。'],
      ['アドラーとユング', 'アドラーは、仕事・友情・愛にどう向き合うかの型を「ライフスタイル」と呼び、共同体感覚を心の健康の目安にしました。ユングは、意識の中心である自我と、心全体の中心である自己を分け、見たくない自分の面を「影」と呼びました。どちらも、実験より、相談の場や文学の中で多く使われています。'],
      ['エリクソンの8つの課題', '信頼か不信か、自律か恥か、自主性か罪悪感か、勤勉か劣等感か、自分らしさ（同一性）か混乱か、親密さか孤立か、次の世代を育てるか停滞か、人生を受け入れるか絶望か。年齢や順番は人によって違いますが、問いとして役に立ちます。']],
    qa: [
      ['After being scolded at work, Ken says nothing there but shouts at his son over a small thing. Which defense is this?', 'Displacement', ['Sublimation', 'Rationalization', 'Repression'], 'The anger moved to a safer target.',
        '会社で叱られたケンは、その場では黙っていたが、家で息子の小さな失敗にどなった。どの防衛機制？', '置き換え', ['昇華', '合理化', '抑圧'], '怒りが、言い返されにくい相手に向かった。'],
      ['A friend who failed an audition says, “Acting is a boring job.” Yesterday it was a dream. What is a fair reading?', 'The friend may be softening the pain with a reason', ['The friend has proved that acting really is a boring job', 'The friend’s superego wants pleasure at once', 'The friend is lying to hurt you'], 'This looks like rationalization. “May” matters, because we cannot see inside.',
        '役の審査に落ちた友だちが「役者なんて退屈な仕事だ」と言う。昨日までは夢だった。無理のない見方は？', '理由をつけて、つらさをやわらげているのかも', ['役者が退屈な仕事だということを、身をもって証明した', '超自我が、今すぐ楽しみたがっている', '私を傷つけるために、うそをついている'], '合理化に見える。心の中は見えないので「かも」が大事。'],
      ['“She denies it, so it must be repressed. If she admits it, I was right.” What is wrong with this argument?', 'Every answer counts as proof, so it cannot be tested', ['Repression happens in children, not in adults such as her', 'It uses too few difficult terms', 'She should be asked more times until she admits it'], 'A claim that no result could defeat tells us little.',
        '「彼女が否定するのは、抑圧しているからだ。認めれば、私の言うとおりだ」。この言い分の問題は？', 'どう答えても証拠になり、確かめられない', ['抑圧は子どもに起こるもので、大人には起こらない', '専門の言葉が、少なすぎる', '認めるまで、何度も聞くべきである'], 'どんな結果でも負けない主張は、何も教えてくれない。'],
      ['A man says, “I felt small as a child, so I learned to help others, and now I have my place.” Whose view fits best?', 'Adler: overcoming inferiority and belonging', ['Freud: the id demands pleasure from other people at once', 'Jung: an image shared by all humankind appears', 'Erikson: the crisis of trust in the first year'], 'Inferiority, striving and community are Adler’s themes.',
        '「子どものころは自分が小さく思えた。だから人を助けることを覚え、今は居場所がある」。いちばん合う考えは？', 'アドラー。劣等感を乗りこえ、仲間の中に生きる', ['フロイト。イドが、今すぐの楽しみを人に求めている', 'ユング。人類に共通するイメージが、夢に現れている', 'エリクソン。生まれて1年目の、信頼の課題である'], '劣等感、乗りこえること、共同体は、アドラーの中心。'],
      ['Which finding supports the modest modern idea of the unconscious?', 'People ride a bicycle well but cannot say how they balance', ['A man dreamed of water and later became a sailor', 'Every adult remembers being a baby', 'Two patients told their doctor the same story about childhood'], 'Skilled action runs without awareness, and this can be tested.',
        '「心の多くは、気づかない所で働く」という今のひかえめな考えを支えるのは？', '自転車に乗れるのに、釣り合いの取り方は言えない', ['水の夢を見た男の人が、何年もあとに船乗りになった', '大人は、赤ちゃんの時のことをみな覚えている', '2人の患者が、医師に同じような子どもの時の話をした'], '気づかずに進む働きがあり、実験でも確かめられる。']],
    xa: [
      ['A violent boy starts boxing at a gym, follows its rules, and becomes proud of his training. Which idea describes this?', 'Sublimation', ['Regression', 'Denial', 'Displacement onto a weaker person'], 'An impulse finds a form that society values.',
        '乱暴だった少年がボクシングを始め、決まりを守り、練習をほこりに思うようになった。合う考えは？', '昇華', ['退行', '否認', '弱い相手への置き換え'], '衝動が、社会で認められる形になった。'],
      ['A 17-year-old tries three clubs and two part-time jobs and says, “I want to know who I am.” How would Erikson see this?', 'As the work of building an identity', ['As a sign that the first year went wrong', 'As a symptom that must be treated', 'As the collective unconscious breaking through'], 'Trying things out is part of the task of youth.',
        '17歳の人が、3つの部活と2つのアルバイトを試し、「自分がどんな人か知りたい」と言う。エリクソンなら？', '自分らしさ（同一性）を作っている途中と見る', ['生まれて1年目に、失敗した印だと見る', '治療が要る症状だと見る', '集合的無意識が、あふれ出したと見る'], '試すことは、若い時期の課題の一部。']],
    f: { b: 'Freud opened the question of what we do not notice in ourselves. Many details failed, but the question stayed.', bj: 'フロイトは「自分では気づかない心」という問いを開いた。細かい説の多くは外れたが、問いは残った。',
      s: ['Id wants, superego judges, ego arranges.', 'Defenses soften anxiety.', 'Adler, Jung and Erikson moved the center.'], sj: ['イドは求め、超自我は裁き、自我は間を取る。', '防衛機制は、不安をやわらげる。', 'アドラー、ユング、エリクソンは、フロイトとは別のものを中心に置いた。'],
      k: ['unconscious', 'defense mechanisms', 'Ego'], kj: ['無意識', '防衛機制', '自我'],
      pre: ['“I did not want it anyway,” says someone who lost. What does this do for the person?', ['It softens the pain', 'It wins the game', 'It proves the prize was bad'], 'It softens the pain. Freud’s school called this a defense.', 0],
      prej: ['賞をとれなかった人が「別にほしくなかった」と言う。この言葉は、その人にとって、どんな働きをしている？', ['つらさをやわらげる', '勝ったことにする', '賞が悪い物だと証明する'], 'つらさをやわらげる。これを防衛機制の1つと考えた。', 0],
      tr: 'Recall an excuse you made to yourself. Write what it protected you from.', trj: '自分に言い聞かせた言い訳を1つ思い出し、何から自分を守っていたのかを書く。',
      tm: 'I said the class was useless. It protected me from the thought that I had not studied.', tmj: '「あの授業は役に立たない」と言った。勉強していなかったと認めることから、自分を守っていた。',
      now: ['Online we often “analyze” people we have never met.', 'Use these ideas on your own excuses first.'], nowj: ['ネットでは、会ったこともない人の心を「分析」しがち。', 'この考えは、まず自分の言い訳に使ってみよう。'] },
    refs: ['Freud, S. (1923). The Ego and the Id.', 'Erikson, E. H. (1950). Childhood and Society. Norton.', 'Internet Encyclopedia of Philosophy: “Sigmund Freud”. https://iep.utm.edu/freud/', 'Westen, D. (1998). The scientific legacy of Sigmund Freud. Psychological Bulletin, 124, 333–371. doi:10.1037/0033-2909.124.3.333'] });

  // ---- 2. 性格：特性と検査 ----
  L(2, { ic: '📊', t: ['性格は、型か、目盛りか：特性と検査', 'Types or scales? Traits and tests'],
    hk: ['A test says you are “type B.” What did it leave out?', '「あなたは〇〇タイプ」。その一言で、消えてしまうものは？'],
    bd: `# From types to traits
The ancient Greeks explained temperament by four body fluids. In the twentieth century, some linked body shape to character or even to mental illness. These links did not hold up. A type puts people in boxes. A trait is a scale on which everyone has a place.
> Type: “You are an introvert”
> Trait: “You are a little more outgoing than average”
? Height is usually described as a number, not as “tall type” or “short type.” Why? ｜ Most people are in the middle, and a box hides the differences.
# Five broad traits
Allport collected trait words. Eysenck proposed a few basic dimensions, such as extraversion and neuroticism. Today the most used model has five.
> Openness · Conscientiousness · Extraversion · Agreeableness · Neuroticism
About 40% of the differences among people in such traits are linked to genetic differences. Traits are fairly stable, but on average people become more conscientious and calmer in early adulthood.
# Measuring
- Reliability: the test gives similar results each time
- Validity: it measures what it claims to measure
Questionnaires are quick and easy to compare, but people can answer to look good. Projective tests ask what you see in a vague picture. They are hard to fake, but scoring is harder, and only some of the scores have good support.
! A trait describes a tendency. It does not explain why, and it does not decide what you will do tonight.`,
    bdj: `# 型から、特性へ
古代ギリシャでは、4つの体液で気質を説明しました。20世紀には、体つきを性格や心の病気に結びつける説も出ました。どちらも、確かめると支持されませんでした。「型」は人を箱に入れます。「特性」は、だれもがどこかに位置する目盛りです。
> 型：「あなたは内向型です」
> 特性：「あなたは、平均より少し外向的です」
? 身長は、「高い型・低い型」でなく数字で表す。なぜ？ ｜ 多くの人は真ん中あたりにいて、箱に入れると違いが消えるから。
# 5つの大きな特性
オールポートは、性格を表す言葉を集めました。アイゼンクは、外向性や神経症傾向など、少しの基本の軸にまとめました。今いちばん使われるのは、5つの軸です（ビッグファイブ）。
> 開放性・誠実性・外向性・協調性・神経症傾向
こうした特性の個人差の約40%は、遺伝の違いと関係しています。特性はかなり安定していますが、若い大人の時期には、平均すると、誠実で落ち着いた方向に変わります。
# 測る
性格の検査がよいものかどうかは、2つのことで決まります。
- 信頼性：何度測っても、似た結果が出る
- 妥当性：測りたいものを、本当に測れている
質問紙は、手早く比べやすい検査です。ただ、よく見せようとして答えることもできます。あいまいな絵が何に見えるかを聞く投影法は、ごまかしにくい反面、読み取りがむずかしく、よい証拠があるのは点数の一部だけです。
! 特性は「傾向」です。なぜそうなのかを説明するものでも、今夜の行動を決めるものでもありません。`,
    m: [['The five in plain words', 'Openness: curiosity, love of new ideas. Conscientiousness: order, keeping promises. Extraversion: energy from people and excitement. Agreeableness: trust and kindness. Neuroticism: how easily worry and anger arise. None is simply good or bad. Low agreeableness can help in a hard negotiation.'],
      ['Allport and Eysenck', 'Allport distinguished a cardinal trait that colors a whole life, central traits that friends would mention, and secondary traits that appear only in some situations. Eysenck used extraversion, neuroticism and later psychoticism, and tried to link them to the arousal of the brain. The brain link has mixed support.'],
      ['Popular type tests', 'Tests with four-letter types are fun and can start a conversation. But many people get a different type when they take the test again, because a small change near the middle flips the letter. They should not be used to choose workers or partners.'],
      ['Person or situation?', 'In 1968 Mischel pointed out that traits predict a single act poorly. The reply was that they predict the average of many acts much better. An honest person may lie once; watch for a year and the pattern appears.']],
    mj: [['5つを、ふつうの言葉で', '開放性は、好奇心と新しい考えを好むこと。誠実性は、きちんとして約束を守ること。外向性は、人や刺激から元気をもらうこと。協調性は、人を信じ、やさしくすること。神経症傾向は、心配や怒りが起きやすいこと。どれも、高いから良い、低いから悪いとは言えません。きびしい交渉では、協調性の低さが役立つこともあります。'],
      ['オールポートとアイゼンク', 'オールポートは、一生を染める「主特性」、友だちならすぐあげる「中心特性」、場面によって出る「二次的特性」を分けました。アイゼンクは、外向性、神経症傾向、のちに精神病質傾向（冷たさや衝動性の軸）を使い、脳の覚醒と結びつけようとしました。脳とのつながりの証拠は、はっきりしません。'],
      ['人気のタイプ診断', '4文字のタイプに分ける診断は、楽しく、話のきっかけになります。ただ、受け直すと違うタイプになる人が少なくありません。真ん中あたりの人は、少しの違いで文字がひっくり返るからです。採用や相手選びに使うものではありません。'],
      ['人か、場面か', '1968年、ミシェルは「特性では、1回の行動はあまり当てられない」と指摘しました。これに対し「多くの行動の平均なら、ずっとよく当たる」という答えが出ました。正直な人でも、1回はうそをつくかもしれません。1年見ていれば、傾向が見えてきます。']],
    qa: [
      ['Mei took a type test twice in a month: first “thinker,” then “feeler.” Her answers changed only a little. What is the best explanation?', 'She is near the middle, and the box hides that', ['Her personality turned into its opposite within that one month', 'She must have lied in one of the two tests', 'She has no personality'], 'A cut in the middle of a scale turns a small change into a new label.',
        'メイは、1か月に2回タイプ診断を受けた。1回目は「思考型」、2回目は「感情型」。答えは少ししか変えていない。いちばんよい説明は？', '真ん中あたりにいるのに、箱がそれを消している', ['1か月の間に、性格がすっかり正反対に変わってしまった', 'どちらか1回は、うそをついて答えたに違いない', 'メイには、性格というものがもともとないので、測れない'], '目盛りの真ん中で切ると、小さな差が別の名前になる。'],
      ['A bathroom scale shows 5 kg too much every single time. How would you describe it?', 'Reliable but not valid', ['Valid but not reliable', 'Reliable and valid', 'Neither reliable nor valid'], 'The result is stable, but it is not the true weight.',
        'いつ乗っても、毎回5キロ重く出る体重計がある。どう言える？', '信頼性はあるが、妥当性はない', ['妥当性はあるが、信頼性はない', '信頼性も、妥当性もある', '信頼性も、妥当性もない'], '結果は安定している。でも、本当の体重ではない。'],
      ['“About 40% of differences in this trait are linked to genes.” What does this mean?', 'Genes explain part of why people differ from each other', ['40% of each person’s character is fixed at birth, and 60% is free', 'Four people in ten inherit the trait and the others do not', 'Children will be 40% the same as their parents'], 'It is about differences in a group, not about parts of one person.',
        '「この特性の個人差の約40%は、遺伝の違いと関係する」。正しい読み方は？', '人と人との違いの一部を、遺伝の違いが説明する', ['1人の性格のうち40%は生まれつき決まり、60%は自由に変えられる', '10人のうち4人がこの特性を受けつぎ、残りの6人は受けつがない', '子どもの性格は、40%が親と同じになる'], '集団の中の「違い」の話で、1人の中身の割合ではない。'],
      ['Aki, a very conscientious person, was late today. What does trait theory say?', 'One day tells little; look at many days', ['The test was wrong, because such a person is on time', 'Aki has changed into a careless person', 'Traits have nothing to do with being late'], 'Traits predict patterns over time better than single acts.',
        'とても誠実性の高いアキが、今日は遅刻した。特性の考え方では？', '1日では分からない。何日も見て考える', ['誠実な人が遅刻するはずはないので、検査がまちがっていた', 'アキは、だらしない人に変わってしまった', '特性は、遅刻とは何の関係もない'], '特性は、1回の行動より、長い間の傾向をよく当てる。'],
      ['A company uses a questionnaire for hiring: “I never get angry. Yes or no?” What is the main weakness here?', 'Applicants can choose the answer that looks good', ['Vague pictures cannot be scored in the same way by two people', 'The questionnaire takes several days to fill in, so people grow tired', 'Anger is not part of personality'], 'Self-report is open to social desirability.',
        '会社が採用で「私は怒ることがない。はい・いいえ」と質問紙で聞く。いちばんの弱点は？', '受ける人が、よく見える答えを選べる', ['あいまいな絵なので、読む人によって点数が変わる', '答えるのに何日もかかり、受ける人が疲れてしまう', '怒りは、性格とは関係がない'], '自分で答える検査は、よく見せようとする影響を受ける。']],
    xa: [
      ['“People with blood type A are careful.” Many people agree when they look at friends. Why is this weak evidence?', 'They notice and remember the cases that fit', ['Blood types can change with age', 'Friends are not real people', 'Carefulness cannot be seen by others'], 'We collect examples that match what we already believe.',
        '「A型の人は、きちょうめん」。友だちを思いうかべて、うなずく人は多い。証拠として弱いのは、なぜ？', '合う例ばかりが、目に入り、記憶に残るから', ['血液型は、年を取ると変わることがあるから', '友だちは、比べてはいけない相手だから', 'きちょうめんさは、外からは見えないから'], '信じていることに合う例を集めてしまう。'],
      ['Which report about a person keeps the most information?', '“Extraversion: higher than 62 of 100 people”', ['“Type: extravert”', '“Popular type”', '“A sun-like person”'], 'A place on a scale can be compared and can change little by little.',
        '1人の人について、いちばん多くの情報が残る書き方は？', '「外向性は、100人中62人より高い」', ['「外向型」', '「人気者タイプ」', '「太陽のような人なので、だれとでもすぐに仲よくなれる」'], '目盛りの上の位置なら、比べられ、少しの変化も分かる。']],
    f: { b: 'Personality is better described by scales than by boxes, and a test must be reliable and valid.', bj: '性格は、箱より目盛りで表すほうがよく分かる。検査には、信頼性と妥当性が要る。',
      s: ['Type is a box, trait is a scale.', 'Five broad traits.', 'Same result, and the right thing.'], sj: ['型は箱、特性は目盛り。', '5つの大きな特性。', '「いつも同じ」と「正しく測れている」は別。'],
      k: ['trait', 'Reliability', 'Validity'], kj: ['特性', '信頼性', '妥当性'],
      pre: ['A clock is always exactly ten minutes fast. What is it?', ['Reliable but not valid', 'Valid but not reliable', 'Both'], 'Reliable but not valid. It is stable and wrong.', 0],
      prej: ['いつもちょうど10分進んでいる時計がある。この時計が示す時刻は？', ['安定しているが、正しくない', '正しいが、安定していない', '安定していて、正しい'], '安定しているが、正しくない。信頼性はあり、妥当性はない。', 0],
      tr: 'Describe yourself once with a type and once with a scale. What changed?', trj: '自分を「型」で1回、「目盛り」で1回書いてみる。何が変わった？',
      tm: 'Type: “shy.” Scale: “quiet with strangers, average with friends.” The second one shows when.', tmj: '型：「人見知り」。目盛り：「初めての人には静か、友だちとはふつう」。2つ目は、いつそうなるかも分かる。',
      now: ['Type labels appear in profiles and even in job ads.', 'Ask: would I get the same label next month?'], nowj: ['タイプ名は、自己紹介や求人にまで出てくる。', '「来月受けても、同じ名前になる？」と聞いてみよう。'] },
    refs: ['McCrae, R. R., & Costa, P. T. (1997). Personality trait structure as a human universal. American Psychologist, 52, 509–516. doi:10.1037/0003-066X.52.5.509', 'Vukasović, T., & Bratko, D. (2015). Heritability of personality. Psychological Bulletin, 141, 769–785. doi:10.1037/bul0000017', 'Roberts, B. W., Walton, K. E., & Viechtbauer, W. (2006). Patterns of mean-level change in personality traits. Psychological Bulletin, 132, 1–25. doi:10.1037/0033-2909.132.1.1', 'Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type Indicator. Consulting Psychology Journal, 57, 210–221. doi:10.1037/1065-9293.57.3.210', 'Mihura, J. L., et al. (2013). The validity of individual Rorschach variables. Psychological Bulletin, 139, 548–605. doi:10.1037/a0029406'] });

  // ---- 3. 性格：育つ力と学ぶ力 ----
  L(3, { ic: '🌱', t: ['人は、自分で変わっていける？：育つ・学ぶ・見る', 'Can people change themselves? Growing, learning, construing'],
    hk: ['One coach says “You can do it.” Another shows someone like you doing it. Which helps more?', '「君ならできる」と言う人と、自分に似た人ができるのを見せる人。力になるのは、どちら？'],
    bd: `# People grow
Humanistic psychologists objected that people are not only driven by hidden wishes or rewards. Maslow studied healthy people and spoke of self-actualization, becoming what one can be. Rogers believed that people tend to grow when the relationship is right.
> Genuineness: the helper does not wear a mask
> Unconditional positive regard: “You matter, even when I disagree with what you did”
> Empathy: understanding from the other person’s side
? “I will love you if you get good grades.” Which of the three is missing? ｜ Unconditional positive regard. The love has a condition.
# People learn from people
Bandura showed that we learn by watching, even without reward. Four things are needed: attention, memory, ability to do it, and a reason to do it. He also stressed self-efficacy, the belief “I can do this particular thing.” It grows most from one’s own small successes, and also from seeing similar people succeed.
# People build a view of the world
Kelly saw everyone as a small scientist. We predict others using our own pairs of words, such as “kind–cold.” If the prediction fails, we can build a new pair.
! Self-efficacy is not general confidence. A person may be sure about cooking and unsure about speaking. It is about a task.`,
    bdj: `# 人は、育つ
人間性心理学の人たちは「人を動かすのは、かくれた願いやごほうびだけではない」と言いました。マズローは健康な人を調べ、なれるものになろうとすることを自己実現と呼びました。ロジャーズは、よい関係の中では、人は自分から育つと考えました。
そのためには、助ける人に3つのことが要ります。
> 自己一致：助ける人が、仮面をかぶらない
> 無条件の肯定的関心：「したことには反対でも、あなたは大切だ」
> 共感的理解：相手の側から分かろうとする
? 「よい成績なら、大好きだよ」。3つのうち、足りないのは？ ｜ 無条件の肯定的関心。愛に条件がついている。
# 人は、人から学ぶ
バンデューラは、ほうびがなくても、見るだけで学べることを示しました。それには、注意を向ける、覚えておく、体でできる、する理由がある、の4つが要ります。彼は自己効力感も大事にしました。「私は、これができる」という見こみです。いちばん育つのは、自分の小さな成功からです。自分に似た人が成功するのを見ることも、力になります。
# 人は、世界の見方を作る
ケリーは、だれもが小さな科学者だと考えました。私たちは「やさしい・冷たい」のような自分の言葉の組で、人の行動を予想します。予想が外れたら、新しい組を作り直すことができます。
! 自己効力感は、何にでも自信があることではありません。料理には自信があり、人前で話すことにはない、ということもあります。1つの課題についての見こみです。`,
    m: [['Ideal self and real self', 'Rogers thought that suffering grows when the self I live and the self I think I should be are far apart. Higgins later compared two gaps: missing what I wish to be tends to bring sadness, and missing what I ought to be tends to bring anxiety.'],
      ['What supports Rogers today', 'Studies of therapy find that empathy and a good working relationship go together with better results in many kinds of treatment. That does not prove that they are enough for every problem.'],
      ['Limits of humanistic theory', 'Maslow chose the “healthy” people himself, so his picture of them partly reflects his own values. Ideas such as self-actualization are hard to measure. The strength of this school was to ask about the healthy side.'],
      ['The Bobo doll study', 'Children who had seen an adult hit a large doll copied the acts more. It shows that acts can be learned by watching. It does not settle how much violent media leads to serious violence years later, which is still debated.']],
    mj: [['理想の自分と、今の自分', 'ロジャーズは、生きている自分と、こうあるべき自分が離れるほど、苦しくなると考えました。のちにヒギンズは2つのずれを比べました。なりたい自分に届かないと落ちこみやすく、なるべき自分に届かないと不安になりやすい、という考えです。'],
      ['ロジャーズの考えの、今', '心理療法の研究では、共感とよい協力関係が、多くの種類の治療で、よい結果と一緒に見られます。ただ、どんな問題にもそれだけで足りる、という証明ではありません。'],
      ['人間性心理学の限界', 'マズローは「健康な人」を自分で選びました。だから、その人たちの姿には、彼の価値観も入っています。自己実現は、測ることもむずかしい考えです。この学派の強みは、心の健康な側に目を向けたことにあります。'],
      ['人形の実験', '大人が大きな人形をたたくのを見た子どもは、同じ行動を多くまねしました。見ることで行動を学べる、ということが分かります。暴力の場面が、何年もあとの重い暴力にどれだけつながるかは、これだけでは決まらず、今も議論があります。']],
    qa: [
      ['A teacher wants a shy pupil to believe “I can speak in front of others.” What should come first?', 'Let him give a one-minute talk to two friends', ['Tell him each morning that he is a wonderful person in every way', 'Show him a famous speaker with a crowd', 'Have him speak to the whole school at the next morning meeting'], 'Small success of one’s own is the strongest source.',
        '内気な生徒に「人前で話せる」という見こみを持たせたい。初めにするとよいことは？', '友だち2人の前で、1分だけ話してもらう', ['「君はすばらしい人だ」と、毎朝くり返し言って聞かせる', '有名な人の、大きな会場での演説を見せる', '次の朝の集まりで、全校生徒の前で話してもらう'], '自分の小さな成功が、いちばん力になる。'],
      ['Mother: “I am angry that you lied. You are still my dear child.” What does she show, in Rogers’ terms?', 'She rejects the act and accepts the person', ['She accepts the lie as a good act', 'She hides her anger behind a kind mask', 'She gives love as a reward for honesty'], 'She is genuine about her anger, and her regard has no condition.',
        '母「うそをついたことには怒っている。でも、あなたは大切な子だよ」。ロジャーズの言葉で言うと？', '行動には反対し、人は受け入れている', ['うそを、よいこととして受け入れている', '怒りを、やさしい仮面でかくしている', '正直にしたほうびとして、愛を与えている'], '怒りを正直に見せ、しかも愛に条件をつけていない。'],
      ['Ren watched a video on folding a paper crane, remembers each step, and wants to do it. His hand is in a cast. Which condition is missing?', 'The ability to do it with the body', ['Attention to the video', 'Memory of the steps', 'A reason to do it'], 'He learned it but cannot perform it yet.',
        'レンは鶴の折り方の動画を見て、手順を覚え、折りたいと思っている。でも、手にギプスをしている。足りない条件は？', '体で、実際にできること', ['動画に注意を向けること', '手順を覚えておくこと', 'しようと思う理由があること'], '学んではいるが、まだ行動に出せない。'],
      ['Nao divides people into “strong or weak.” She meets someone gentle who never gives in. In Kelly’s view, what could she do?', 'Make a new pair of words that fits this person', ['Decide that this person is an exception and forget him', 'Learn that people cannot be predicted at all', 'Wait until the person becomes strong or weak'], 'A failed prediction is a chance to rebuild the view.',
        'ナオは、人を「強い・弱い」で見ている。ある日、やさしいのに決してゆずらない人に会った。ケリーの考えでは、どうできる？', 'この人にも合う、新しい言葉の組を作る', ['この人だけは例外だと決めて、忘れてしまうことにする', '人の行動は、予想できないものだとあきらめる', 'その人が、強いか弱いかに変わるまで待つ'], '予想が外れた時は、見方を作り直すよい機会。'],
      ['Maslow picked people he admired and then described what healthy people are like. What is the problem?', 'His own values shaped who was called healthy', ['Healthy people cannot be studied by science', 'He should have studied animals instead', 'He looked at too many people'], 'The sample was chosen by the answer he already had.',
        'マズローは、自分が立派だと思う人を選び、「健康な人の姿」をまとめた。研究としての問題は？', 'だれを健康と呼ぶかに、彼の価値観が入っている', ['健康な人の心は、そもそも科学では調べられない', '人ではなく、動物を調べるべきだった', '調べた人の数が、多すぎた'], '答えを先に持って、標本を選んでいる。']],
    xa: [
      ['“I am good at math, so I will surely swim well.” Which idea does this misunderstand?', 'Self-efficacy is about a particular task', ['Learning by watching needs attention', 'Empathy means seeing from the other side', 'Self-actualization is for healthy people'], 'Success in one task does not promise belief or skill in another.',
        '「数学が得意だから、水泳もきっとうまくいく」。まちがって理解しているのは？', '自己効力感は、1つの課題についてのもの', ['見て学ぶには、注意を向けることが要る', '共感は、相手の側から分かろうとすること', '自己実現は、なれるものになろうとすること'], '1つの課題での見こみは、別の課題にそのまま移らない。'],
      ['A manager says “My door is always open,” but looks at the phone while staff talk. Which condition fails most clearly?', 'Genuineness: words and attitude do not match', ['Reward: staff are not paid for talking', 'Memory: the manager forgets names', 'Prediction: staff cannot guess the weather'], 'People notice the gap between the mask and the person.',
        '「いつでも話しに来て」と言う上司が、部下の話の間、ずっとスマホを見ている。いちばん欠けているのは？', '自己一致。言葉と態度が合っていない', ['ほうび。話に来た部下に、何も与えていない', '記憶。部下の名前を、覚えていない', '予想。部下の行動を、読めていない'], '仮面と本人のずれに、人は気づく。']],
    f: { b: 'People can grow in good relationships, learn by watching, and rebuild their view of others.', bj: '人は、よい関係の中で育ち、見て学び、人の見方を作り直すことができる。',
      s: ['Rogers: real, accepting, understanding.', 'Bandura: watch, then “I can.”', 'Kelly: rebuild your pairs of words.'], sj: ['ロジャーズ：正直に、条件なしで、相手の側から。', 'バンデューラ：見て学び、「できる」が育つ。', 'ケリー：言葉の組を作り直す。'],
      k: ['self-actualization', 'self-efficacy', 'Empathy'], kj: ['自己実現', '自己効力感', '共感的理解'],
      pre: ['What raises the belief “I can do it” the most?', ['Being praised every day', 'Succeeding in a small step yourself', 'Reading about great people'], 'Your own small success.', 1],
      prej: ['「できる」という見こみを、いちばん育てるのは？', ['毎日ほめられること', '自分で小さく成功すること', '偉人の話を読むこと'], '自分の小さな成功。', 1],
      tr: 'Pick one thing you think you cannot do. Write a first step so small that you will succeed today.', trj: 'できないと思うことを1つ選び、今日必ずできるくらい小さな最初の一歩を書く。',
      tm: 'Running: I will put on my shoes and walk to the corner. That is all.', tmj: 'ランニング。くつをはいて、角まで歩く。今日はそれだけ。',
      now: ['Videos show experts, and we feel smaller.', 'Look for beginners one step ahead of you.'], nowj: ['動画には達人が多く、自分が小さく見える。', '一歩だけ先にいる初心者をさがしてみよう。'] },
    refs: ['Rogers, C. R. (1957). The necessary and sufficient conditions of therapeutic personality change. Journal of Consulting Psychology, 21, 95–103. doi:10.1037/h0045357', 'Bandura, A. (1977). Self-efficacy. Psychological Review, 84, 191–215. doi:10.1037/0033-295X.84.2.191', 'Kelly, G. A. (1955). The Psychology of Personal Constructs. Norton.', 'Higgins, E. T. (1987). Self-discrepancy. Psychological Review, 94, 319–340. doi:10.1037/0033-295X.94.3.319', 'Bandura, A., Ross, D., & Ross, S. A. (1961). Journal of Abnormal and Social Psychology, 63, 575–582. doi:10.1037/h0045925'] });

  // ---- 4. 発達：調べ方と赤ちゃん ----
  L(4, { ic: '👶', t: ['赤ちゃんは、何を知っている？：発達の始まり', 'What does a baby know? The beginning of development'],
    hk: ['People aged 70 do worse than people aged 20 on a computer test. Is age the reason?', '70歳の人は、20歳の人よりパソコンの問題が苦手だった。それは、年のせい？'],
    bd: `# How to study change
Development is change from conception to death, together with what stays the same.
> Cross-sectional study: compare different ages at one time. Quick, but the groups also grew up in different times
> Longitudinal study: follow the same people for years. It shows real change, but it is slow, and people drop out
? A 70-year-old group knows fewer game terms than a 20-year-old group. Age or generation? ｜ This design cannot tell. The older group grew up without such games.
# Before birth
In the first weeks the cells travel and settle. By about week eight the main organs begin to form, and then the body grows. Tobacco, alcohol and some infections can harm this growth. No amount of alcohol is known to be safe in pregnancy.
# The first years
Newborns root for the breast and suck by reflex, and they tend to follow face-like patterns with their eyes. Control of the body spreads roughly from the head down and from the center outward.
- Attachment: a strong bond with the person who cares for the child
In a test where the caregiver leaves and returns, many children are upset and are then comforted (secure). Others avoid the caregiver, or cling and stay angry. Sensitive care and the child’s own temperament both play a part.
! Attachment is not fate. The pattern often changes in the early years, and later relationships matter as well.`,
    bdj: `# 変化の調べ方
発達とは、命の始まりから死ぬまでの変化と、変わらずに続くもののことです。
> 横断研究：違う年齢の人を、同じ時に比べる。早いが、育った時代も違う
> 縦断研究：同じ人を、何年も追う。本当の変化が見えるが、時間がかかり、途中でやめる人も出る
? 70歳の組は、20歳の組よりゲームの言葉を知らなかった。年齢のせい？ 世代のせい？ ｜ この調べ方では分からない。70歳の組は、そういうゲームのない時代に育った。
# 生まれる前
初めの2週ほどで、細胞は分かれながら子宮に落ち着きます。8週ごろまでにおもな器官の形ができ始め、そのあと体が大きくなります。たばこ、お酒、一部の感染症は、この育ちを傷つけることがあります。妊娠中のお酒には、安全だと分かっている量がありません。
# 初めの数年
新生児は、反射で乳をさがして吸い、顔に似た形を目で追いやすいことが分かっています。体を動かす力は、だいたい頭から下へ、中心から手足の先へと広がります。
- 愛着：世話をしてくれる人との、強い結びつき
世話をする人が部屋を出て、またもどる場面を見る検査があります。多くの子は泣いても、もどると落ち着きます（安定型）。さける子や、しがみついて怒りつづける子もいます。こまやかな世話と、その子の生まれつきの気質の両方が関わります。
! 愛着の型は、運命ではありません。小さいうちに変わることも多く、あとの人間関係も大切です。`,
    m: [['Two more designs', 'A sequential study follows several age groups for some years and so separates age from generation. A microgenetic study watches a few children very often during the short time when a skill appears, for example a new way of adding.'],
      ['Sensitive periods', 'For some abilities there is a time when learning is easiest, such as telling apart the sounds of speech. It is better called a sensitive period than a critical one: later learning is often possible, with more effort.'],
      ['The four patterns', 'Secure, avoidant, resistant, and disorganized, in which the child seems confused or afraid. The share of each differs across and within countries. A test of a few minutes describes a relationship at that time; it is not a grade for the parent.'],
      ['Do newborns imitate?', 'Old textbooks say that newborns stick out their tongue when an adult does. A large study that followed 106 infants in 2016 did not find real imitation. The question is not closed, but it should not be taught as a sure fact.']],
    mj: [['ほかの2つの調べ方', '系列研究は、いくつかの年齢の組を数年ずつ追い、年齢と世代の影響を分けます。微視発生的研究は、新しい足し算のしかたが生まれる時など、力が現れる短い間に、少数の子を何度も観察します。'],
      ['敏感期', '話し言葉の音の聞き分けなど、学びやすい時期のある力があります。「この時をのがすと終わり」という臨界期より、敏感期と呼ぶほうが合うことが多くあります。あとからでも、手間をかければ学べることが多いからです。'],
      ['4つの型', '安定型、回避型、抵抗型と、混乱したりおびえたりする無秩序型があります。割合は、国どうしでも、1つの国の中でも違います。数分の検査で分かるのは、その時の関係です。親の成績表ではありません。'],
      ['新生児は、まねをする？', '昔の教科書には「大人が舌を出すと、新生児も出す」とあります。2016年に、106人の赤ちゃんを追った大きな研究では、本当のまねは見つかりませんでした。まだ決着はしていませんが、確かな事実として教えることはできません。']],
    qa: [
      ['In one survey, 80-year-olds had less schooling than 30-year-olds. Someone says, “Aging lowers education.” What went wrong?', 'A difference between generations was read as an effect of age', ['The survey should have asked about income', 'The same people were asked too often over many years', 'Eighty-year-olds cannot answer surveys correctly'], 'The older group had less chance to go to school when young.',
        'ある調査で、80歳の人は30歳の人より学校に通った年数が短かった。「年を取ると学歴が下がる」と言う人がいる。何がまちがい？', '世代の違いを、年を取ったせいだと読んでいる', ['学歴ではなく、収入のことを聞くべきだった', '同じ人に、何年もくり返し聞きすぎたために慣れた', '80歳の人は、調査に正しく答えられない'], '若いころに学校へ通う機会が、少なかった。'],
      ['A study followed 1,000 babies for 30 years. At the end 400 remained, mostly from stable families. What should the readers worry about?', 'Those who stayed may differ from those who left', ['Age and generation are mixed because the groups were born apart', 'Thirty years is too short to see change', 'A study that follows people cannot show any change'], 'Loss of participants can bend the result.',
        '1,000人の赤ちゃんを30年追った研究。最後に残った400人は、暮らしの安定した家の人が多かった。気をつけることは？', '残った人と、やめた人が違うかもしれない', ['違う時代に生まれた組を比べたので、年齢と世代がまざっている', '30年では短すぎて、変化は見えない', '同じ人を追う研究では、変化は分からない'], '途中でやめた人のかたよりが、結果をゆがめることがある。'],
      ['A calm baby and a baby who cries at every sound have equally caring parents. The second bond is harder to build. What does this show?', 'The child’s temperament also shapes the bond', ['The second parents do not love their child enough', 'Attachment depends on the parents’ care alone', 'Babies who cry have no attachment'], 'Care and temperament work together.',
        'おだやかな赤ちゃんと、音がするたびに泣く赤ちゃん。親は同じくらいこまやかなのに、2人目のほうが関係を作るのに苦労した。ここから言えることは？', '子どもの気質も、結びつきに関わる', ['2人目の親は、愛情が足りないのだと言える', '愛着は、親の世話のしかたで決まる', 'よく泣く赤ちゃんには、愛着がない'], '世話と気質が、一緒に働く。'],
      ['“My child was insecure at age one, so nothing can be done.” What is the best reply?', 'The pattern can change with new experiences', ['Right, the first year decides a whole life', 'The test is always wrong, so forget it', 'It will become secure without any care'], 'Early patterns matter but are not fixed.',
        '「1歳の検査で不安定型だった。もう手おくれだ」。いちばんよい返事は？', '新しい経験で、型は変わることがある', ['そのとおり。初めの1年で、一生の人間関係が決まってしまう', '検査は当たらないので、忘れてよい', '何もしなくても、安定型になる'], '早い時期の型は大切だが、固定ではない。'],
      ['A friend who is pregnant asks, “One small glass of wine is fine, right?” Which answer fits the evidence?', 'No safe amount is known, so it is best not to drink', ['A little is good, because it helps the baby to sleep', 'It is harmful in the first week and harmless after that', 'Tobacco is harmful, but alcohol does not reach the baby'], 'We cannot name an amount that is safe.',
        '妊娠中の友だちに「ワインを1杯くらいなら、いいよね」と聞かれた。証拠に合う答えは？', '安全な量は分かっていないので、飲まないのがいちばん', ['少しなら、赤ちゃんがよく眠るのでよい', '初めの1週だけはよくないが、そのあとなら害はないとされている', '害があるのはたばこで、お酒は赤ちゃんに届かない'], '「ここまでなら安全」と言える量がない。']],
    xa: [
      ['You want to know whether reading speed really falls as the same person grows older. Which plan is best?', 'Test the same people every five years', ['Test people aged 20, 50 and 80 on one day', 'Ask older people how fast they once read', 'Test a class of children twice in a week'], 'Only following the same people shows change within a person.',
        '「同じ人が年を取ると、読む速さは落ちるのか」を知りたい。いちばんよい計画は？', '同じ人を、5年ごとに測る', ['20歳、50歳、80歳の人を、1日で測る', 'お年寄りに、若いころの速さを思い出してもらう', '子どものクラスを、1週間に2回測る'], '1人の中の変化は、同じ人を追わないと分からない。'],
      ['A newborn turns the head and opens the mouth when the cheek is touched. What is this?', 'A reflex that helps feeding', ['A habit learned from the mother', 'A sign of secure attachment', 'An imitation of an adult’s face'], 'It is present from birth.',
        '新生児のほおにさわると、そちらを向いて口を開けた。これは？', '乳を飲むのに役立つ反射', ['お母さんから学んだ習慣', '安定した愛着の印', '大人の顔のまね'], '生まれた時から備わっている。']],
    f: { b: 'To see change, follow the same people. A baby arrives with abilities, and grows in relationships.', bj: '変化を見るには、同じ人を追う。赤ちゃんは力を持って生まれ、関係の中で育つ。',
      s: ['Age and generation can mix.', 'No safe amount of alcohol is known.', 'Attachment is important, not fate.'], sj: ['年齢と世代は、まざりやすい。', '妊娠中のお酒に、安全と分かっている量はない。', '愛着は大切。でも、運命ではない。'],
      k: ['Cross-sectional study', 'Longitudinal study', 'Attachment'], kj: ['横断研究', '縦断研究', '愛着'],
      pre: ['Older people in a survey like older songs. Why?', ['Aging changes the ear', 'They grew up with those songs', 'We cannot tell from this alone'], 'We cannot tell from this alone. Age and generation are mixed.', 2],
      prej: ['調査で、お年寄りほど古い歌が好きだった。理由は？', ['年を取ると耳が変わる', 'その歌と一緒に育った', 'これだけでは分からない'], 'これだけでは分からない。年齢と世代がまざっている。', 2],
      tr: 'Write one sentence that begins “Young people today…” Then rewrite it so that age and generation are separate.', trj: '「今の若い人は…」で始まる文を1つ書く。次に、年齢のせいか世代のせいかを分けて書き直す。',
      tm: 'Young people today do not call. Was it true of my generation at that age? No, we had no messages.', tmj: '今の若い人は電話をしない。私たちが若い時は？ 文字で送る方法がなかったから、電話をしていた。',
      now: ['Articles often compare “people in their 20s” with “people in their 60s.”', 'Ask whether the same people were followed.'], nowj: ['記事はよく「20代」と「60代」を比べる。', '「同じ人を追ったの？」と聞いてみよう。'] },
    refs: ['Johnson, M. H., et al. (1991). Newborns’ preferential tracking of face-like stimuli. Cognition, 40, 1–19. doi:10.1016/0010-0277(91)90045-6', 'van IJzendoorn, M. H., & Kroonenberg, P. M. (1988). Cross-cultural patterns of attachment. Child Development, 59, 147–156. doi:10.2307/1130396', 'Opie, J. E., et al. (2021). Early childhood attachment stability and change. Attachment & Human Development, 23, 897–930. doi:10.1080/14616734.2020.1800769', 'Oostenbroek, J., et al. (2016). Comprehensive longitudinal study challenges the existence of neonatal imitation in humans. Current Biology, 26, 1334–1338. doi:10.1016/j.cub.2016.03.047', 'CDC: About Alcohol Use During Pregnancy. https://www.cdc.gov/alcohol-pregnancy/about/'] });

  // ---- 5. 発達：子どもから大人へ ----
  L(5, { ic: '🧗', t: ['考え方は、いつ大人になる？：子どもから老年まで', 'When does thinking grow up? Childhood to old age'],
    hk: ['Juice poured into a tall glass looks like more. At what age do you stop being fooled?', '細長いコップに移すと、ジュースがふえた気がする。何歳から、だまされなくなる？'],
    bd: `# Piaget: children think differently
Children are active builders of knowledge. They fit new things into what they know (assimilation) or change what they know (accommodation).
> Sensorimotor (to about 2): knowing by touching and moving
> Preoperational (to about 7): uses words and pretend play, but is caught by how things look
> Concrete operational (to about 11): reasons about real things
> Formal operational: reasons about “what if”
? A child calls every four-legged animal “dog,” then learns “cat.” Which step is the second? ｜ Accommodation. The child changed the category.
Later studies found that children often know more, earlier, than Piaget thought. Growth is also less like stairs and more like seasons that overlap.
# Vygotsky: with others
Vygotsky looked at what a child can do with a little help. The space between “alone” and “with help” is the zone of proximal development. Good support is taken away step by step.
# Youth and after
Young people ask “Who am I?” Some explore before choosing, some accept what others chose, and some are still searching. In adulthood, speed declines early, while vocabulary can grow into later life.
! Self-esteem does not hit its lowest point in the teens. On average it stays level in early adolescence and then rises until about sixty.`,
    bdj: `# ピアジェ：子どもの考え方は違う
子どもは、自分で知識を組み立てます。新しいものを、今の考えに当てはめる（同化）か、今の考えのほうを変えます（調節）。
> 感覚運動期（2歳ごろまで）：さわって、動いて知る
> 前操作期（7歳ごろまで）：言葉やごっこ遊びができるが、見た目に引っぱられる
> 具体的操作期（11歳ごろまで）：実際の物について、筋道を立てられる
> 形式的操作期：「もし〜なら」を考えられる
? 4本足の動物をみな「ワンワン」と呼ぶ子が、「ニャンニャン」も覚え、ネコとイヌを分けるようになった。これは、同化と調節のどちら？ ｜ 調節。分け方のほうを変えた。
のちの研究では、子どもはピアジェが考えたより早くから、多くを知っていると分かりました。育ち方も、階段より、重なり合う季節に近いものです。
# ヴィゴツキー：人と一緒に
ヴィゴツキーは、少し助けがあればできることに目を向けました。「1人でできる」と「助けがあればできる」の間が、発達の最近接領域です。よい助けは、少しずつ外していきます。
# 若者と、そのあと
考え方の育ちは、子どもの時だけでは終わりません。若い時は「自分はどんな人か」を問います。試してから選ぶ人、人が決めた道を受け入れる人、まださがしている人がいます。大人になると、速さは早くから落ち始めますが、知っている言葉は、年を重ねてもふえることがあります。
! 自尊感情は、10代でいちばん低くなるわけではありません。平均すると、10代の初めは横ばいで、そのあと60歳ごろまで上がります。`,
    m: [['Conservation and other minds', 'A preoperational child says the tall glass has more juice, because the child looks at height and ignores width (centration). Around age four to five, most children also begin to understand that another person can believe something false.'],
      ['Kohlberg’s moral stages', 'He asked for reasons, not answers: to avoid punishment (preconventional), to be good and keep the rules (conventional), or for principles such as human rights (postconventional). Critics say that the ladder favors one culture’s idea of justice, that care for others is also moral, and that good reasons do not guarantee good acts.'],
      ['Four states of identity', 'Marcia described diffusion (neither exploring nor deciding), foreclosure (deciding without exploring), moratorium (exploring now) and achievement (decided after exploring). People can move back and forth, also after youth.'],
      ['Friends', 'Among equals, children practice arguing, making up and taking turns. Researchers ask classmates whom they like and dislike, and find popular, rejected, neglected and controversial children. Rejected children need help most: adults can teach skills and also change a class that excludes.'],
      ['Adult thinking', 'Different abilities peak at different ages: speed around the end of school, some kinds of memory later, vocabulary in midlife or after. Many adults also learn to accept that a real problem can have more than one good answer.']],
    mj: [['量の保存と、人の心', '前操作期の子は、高さだけを見て幅を見ない（中心化）ので、細長いコップのほうが多いと言います。4〜5歳ごろには、多くの子が「ほかの人は、まちがったことを信じている場合がある」と分かり始めます。'],
      ['コールバーグの道徳の段階', '彼は、答えでなく理由を聞きました。罰をさけるため（前慣習的）、よい人でいて決まりを守るため（慣習的）、人権のような原理のため（脱慣習的）。このはしごには、1つの文化の正義にかたよっている、人を思いやることも道徳だ、よい理由を言える人がよい行いをするとは限らない、という批判があります。'],
      ['同一性の4つの状態', 'マーシャは、拡散（試しも決めもしていない）、早期完了（試さずに決めた）、モラトリアム（今、試している）、達成（試してから決めた）を分けました。若い時を過ぎてからも、行ったり来たりします。'],
      ['友だち', '対等な仲間の中で、子どもは言い合い、仲直りし、ゆずることを練習します。クラスの子に好きな子と苦手な子を聞くと、人気のある子、拒否される子、無視される子、好ききらいが分かれる子が見えてきます。いちばん助けが要るのは、拒否される子です。その子に人づきあいを教えるだけでなく、仲間外れにするクラスのほうを変えることもできます。'],
      ['大人の考える力', '力によって、いちばん高い年齢が違います。速さは学校を終えるころ、ある種の記憶はもう少しあと、知っている言葉は中年かそれ以降です。また、多くの大人は、現実の問題にはよい答えがいくつもあることを、受け入れるようになります。']],
    qa: [
      ['Same amount, two shapes of clay. A child says the long one has more. The adult rolls it back, and the child says “Now they are equal.” What is the child not using?', 'The thought that nothing was added or taken away', ['The words “more” and “equal”', 'The ability to see how long the clay is', 'The wish to please the adult who is asking'], 'The child follows the look and does not reverse the change in mind.',
        '同じ量のねんど。細長くすると、子どもは「こっちが多い」と言う。丸くもどすと「同じになった」。この子が使っていない考えは？', '足しても取ってもいないから、同じだという考え', ['「多い」「同じ」という言葉の意味', 'ねんどの長さを、目で見て分かる力', '聞いている大人に、気に入られたいという願い'], '見た目に引っぱられ、頭の中で元にもどしていない。'],
      ['Sora can ride a bicycle if someone holds the back lightly. What would Vygotsky suggest?', 'Hold it lightly and let go little by little', ['Wait until Sora can ride alone before touching the bicycle', 'Hold it firmly every time so that Sora does not fall', 'Give Sora a book about bicycles'], 'Work in the zone between alone and with help, then remove the help.',
        'ソラは、だれかが後ろを軽く支えれば自転車に乗れる。ヴィゴツキーなら、どうすすめる？', '軽く支えて、少しずつ手をはなす', ['1人で乗れるようになるまで、手を出さずに待つ', '転ばないように、これからもしっかり支えつづける', '自転車についての本を読ませる'], '「助けがあればできる」所で助け、だんだん外す。'],
      ['Yuta became a doctor because his parents decided it, and he never thought about anything else. Which state is this?', 'Foreclosure: decided without exploring', ['Achievement: decided after exploring for years', 'Moratorium: exploring now', 'Diffusion: neither exploring nor deciding'], 'There is a decision, but no search came before it.',
        'ユウタは、親が決めたとおり医師になり、ほかの道は考えたことがない。同一性の状態は？', '早期完了。試さずに決めた', ['達成。いろいろ試したうえで、自分で決めた', 'モラトリアム。今、試しているところ', '拡散。試しも、決めもしていない'], '決めてはいるが、その前にさがしていない。'],
      ['A 65-year-old is slower than a grandson at a new game but beats him at crosswords. What explains this best?', 'Speed and knowledge follow different paths with age', ['The grandson did not try hard at the crosswords', 'All mental abilities rise until old age', 'The game was made for children, and the crosswords were not'], 'Quick processing falls earlier, while vocabulary can keep growing.',
        '65歳の人が、新しいゲームでは孫より遅いのに、言葉のパズルでは勝つ。いちばんよい説明は？', '速さと知識は、年齢による変わり方が違う', ['孫は、言葉のパズルでは本気を出していなかった', '考える力は、どれも年を取るまで上がりつづける', 'ゲームは子ども向けで、パズルは大人向けに作られている'], '速さは早くから落ち、語彙はふえつづけることがある。'],
      ['A girl refuses to copy homework: “If everyone cheated, grades would mean nothing for anybody.” Where would Kohlberg look?', 'At her reason, which goes beyond fear of punishment', ['At the fact that she did not copy', 'At her age, which fixes her stage', 'At whether her teacher praised her for it'], 'He classified reasons, not acts.',
        '「みんながずるをしたら、だれの成績も意味がなくなる」と言って、宿題を写すのを断った子がいる。コールバーグが見るのは？', '罰をこわがるだけではない、その理由', ['写さなかった、という行いそのもの', '年齢。それで、段階が決まるから', '先生にあとでほめられたかどうか'], '彼が分けたのは、行いではなく理由。']],
    xa: [
      ['A three-year-old hides by covering his own eyes. What does this suggest?', 'He mixes his own view with that of others', ['He understands false beliefs well', 'He reasons about “what if” in general', 'He has poor eyesight'], 'Taking another’s viewpoint is still developing.',
        '3歳の子が、自分の目をかくして「かくれた！」と言う。ここから考えられることは？', '自分の見え方と、人の見え方がまざっている', ['人のまちがった思いこみを、よく理解している', '「もし〜なら」を、自由に考えられる', '目が、よく見えていない'], '人の立場から見る力は、まだ育っている途中。'],
      ['“You are thirty and still looking for your path? You failed at growing up.” What is the best reply?', 'Searching can return at any age', ['Yes, identity must be fixed by twenty', 'Yes, adults do not change', 'People over thirty have no identity'], 'People move among identity states, also as adults.',
        '「30歳で、まだ自分の道をさがしているの？ 大人になりそこねたね」。いちばんよい返事は？', 'さがし直すことは、何歳でもある', ['そのとおり。20歳までに決めるものだ', 'そのとおり。大人は変わらない', '30歳をすぎた人に、自分らしさはない'], '同一性の状態は、大人になっても行き来する。']],
    f: { b: 'Children build knowledge by acting and with help. Abilities rise and fall at different ages.', bj: '子どもは、動きながら、人に助けられて知識を作る。力の上がり下がりは、ものによって年齢が違う。',
      s: ['Fit it in, or change the frame.', 'Help, then let go.', 'Speed falls early, words keep growing.'], sj: ['当てはめるか、枠を変えるか。', '助けて、少しずつ手をはなす。', '速さは早く落ち、言葉はふえつづける。'],
      k: ['assimilation', 'accommodation', 'zone of proximal development'], kj: ['同化', '調節', '発達の最近接領域'],
      pre: ['When is the best moment to help a learner?', ['When the task is easy alone', 'When the task works with a little help', 'When the task is impossible'], 'When it works with a little help.', 1],
      prej: ['だれかが新しいことを覚えるのを手伝う。助けがいちばん役に立つのは、どんな時？', ['1人で楽にできる時', '少し助ければできる時', 'どうしてもできない時'], '少し助ければできる時。', 1],
      tr: 'Think of something you can do only with help. Write which part of the help could be removed first.', trj: '助けがあればできることを1つ思いうかべ、最初に外せそうな助けを書く。',
      tm: 'Cooking curry with my sister. Next time I will cut the vegetables without asking.', tmj: '姉と作るカレー。次は、野菜の切り方を聞かずに切ってみる。',
      now: ['An AI can give the full answer at once.', 'Ask it for a hint first, and keep the last step for yourself.'], nowj: ['AIは、答えを全部すぐに出せる。', '先にヒントをもらい、最後の一歩は自分に残そう。'] },
    refs: ['Baillargeon, R., Spelke, E. S., & Wasserman, S. (1985). Object permanence in five-month-old infants. Cognition, 20, 191–208. doi:10.1016/0010-0277(85)90008-3', 'Wellman, H. M., Cross, D., & Watson, J. (2001). Meta-analysis of theory-of-mind development. Child Development, 72, 655–684. doi:10.1111/1467-8624.00304', 'Hartshorne, J. K., & Germine, L. T. (2015). When does cognitive functioning peak? Psychological Science, 26, 433–443. doi:10.1177/0956797614567339', 'Orth, U., Erol, R. Y., & Luciano, E. C. (2018). Development of self-esteem from age 4 to 94 years. Psychological Bulletin, 144, 1045–1080. doi:10.1037/bul0000161', 'Marcia, J. E. (1966). Development and validation of ego-identity status. Journal of Personality and Social Psychology, 3, 551–558. doi:10.1037/h0023281'] });

  // ---- 6. ふつうの線引き ----
  L(6, { ic: '📏', t: ['「ふつう」の線は、だれが引く？：心の不調の考え方', 'Who draws the line? Thinking about disorder'],
    hk: ['Homosexuality was once listed as an illness. What changed, the people or the line?', '同性愛は、昔は病気の一覧に入っていた。変わったのは、人？ それとも、病気の線の引き方？'],
    bd: `# Four rulers, none perfect
What makes a state of mind a disorder? People have used several rulers.
> Rare in number: but a genius is rare, too
> Painful to the person: but some people in serious trouble do not feel ill
> Against social rules: but rules differ by place and time
> Makes life hard to live: work, study, relationships or safety suffer
? A man hears a dead friend’s voice at a yearly rite, as others in his village do, and lives well. Disorder? ｜ Hard to say so. It fits his culture and does not harm his life.
Experts look at several rulers together, above all distress and difficulty in daily life, and at how long they last. In the 1970s American psychiatry took homosexuality off its list. The line itself can be wrong, and it is corrected.
# Why do people fall ill?
- Vulnerability: what makes a person easier to hurt, such as genes, early experience or illness
- Stress: burdens that arrive, such as loss, overwork or violence
The vulnerability–stress model says that trouble begins when the two together pass a limit. The biopsychosocial model reminds us to look at body, mind and society.
> Same burden, different people: one stays well, another falls ill
! Vulnerability is not weakness of character, and it is not fate. Support and rest can lower the total load.`,
    bdj: `# 4つの物差し、どれも完全ではない
どんな状態を「心の病気」と呼ぶのでしょう。人は、いくつもの物差しを使ってきました。
> 数が少ない：でも、天才も数が少ない
> 本人がつらい：でも、とても困った状態なのに、病気だと感じない人もいる
> 社会の決まりに合わない：でも、決まりは場所と時代で変わる
> 暮らしにくい：仕事、勉強、人との関係、安全がそこなわれる
? 年に1度の祭りで、村の人たちと同じように、亡くなった友の声を聞く人がいる。ふだんは元気に暮らす。病気？ ｜ そうは言いにくい。文化に合っていて、暮らしもそこなわれていない。
専門家は、いくつもの物差しを合わせて見ます。中心は、つらさと暮らしにくさ、そしてどれだけ続いているかです。1970年代に、アメリカの精神医学は同性愛を病気の一覧から外しました。線のほうがまちがっていて、直されることもあるのです。
# なぜ、不調になるのか
- 脆弱性：傷つきやすさ。遺伝、小さい時の経験、体の病気など
- ストレス：外から来る重荷。別れ、働きすぎ、暴力など
脆弱性ストレスモデルは、2つの合計がある線をこえると不調が始まる、と考えます。生物心理社会モデルは、体、心、社会の3つを見ようと言います。
> 同じ重荷でも：元気な人もいれば、不調になる人もいる
! 脆弱性は、性格の弱さでも、運命でもありません。支えや休みで、合計の重さは軽くなります。`,
    m: [['Five explanations', 'Psychoanalysis looks for hidden conflict. Behaviorism looks at what was learned. Humanistic psychology looks at the gap between the lived self and the “should” self. The cognitive view looks at habits of thought, such as Beck’s negative view of self, world and future. The biological view looks at genes, brain and chemicals. A person’s trouble often needs more than one.'],
      ['Causes and cures are different questions', 'If a medicine helps, it does not follow that the lack of that substance was the cause. A headache is not caused by a lack of aspirin.'],
      ['The harm of labels', 'A name can bring relief and the right help. It can also make others see only the illness. It is better to say “a person with schizophrenia” than to call someone by the name of the illness.'],
      ['Watson’s boast', 'Watson claimed that he could train any healthy infant to become any kind of specialist. He added that he was going beyond his facts. The words are famous because they show how far one school wanted to go.']],
    mj: [['5つの説明', '精神分析は、かくれた葛藤をさがします。行動主義は、何を学んだかを見ます。人間性心理学は、生きている自分と「こうあるべき自分」のずれを見ます。認知の立場は、考え方のくせを見ます。ベックは、自分・世界・将来への否定的な見方に注目しました。生物学の立場は、遺伝、脳、伝達物質を見ます。1人の不調には、いくつもの説明が要ることが多いのです。'],
      ['原因と治し方は、別の問い', '薬が効いたからといって、その物質が足りないことが原因だったとは言えません。頭痛の原因は、痛み止めが足りないことではありません。'],
      ['名前の、よい面と悪い面', '診断の名前がついて、ほっとし、合う助けにつながることがあります。一方で、まわりが病気しか見なくなることもあります。病名で人を呼ぶより「統合失調症のある人」と言うほうがよいのは、そのためです。'],
      ['ワトソンの大きな言葉', 'ワトソンは「健康な赤ちゃんをくれれば、どんな専門家にでも育ててみせる」と言いました。そして「事実をこえて言っている」とも書きました。1つの学派がどこまで行こうとしたかが分かる言葉として、有名です。']],
    qa: [
      ['“Only 2% of people score this high in math, so they are abnormal.” Which weakness does this show?', 'Being rare does not mean being unwell', ['Math scores cannot be counted in percent', 'The people themselves were not asked whether it hurts them', 'Two percent is too many to be rare'], 'The number says nothing about suffering or difficulty.',
        '「数学でこれほど高い点を取る人は2%。だから異常だ」。この言い方で分かる弱点は？', '少ないことは、不調だということではない', ['数学の点は、パーセントでは表せない', '数学の点のことで、本人がつらいかどうかを聞いていない', '2%は、少ないと言うには多すぎる'], '数だけでは、つらさや暮らしにくさは分からない。'],
      ['A man has slept two hours a night for a week, spends all his savings, and says he has never felt better. What does this show?', 'A person can be in trouble without feeling it', ['If he feels fine, nothing needs attention', 'His feeling proves that sleep is something people do not need', 'Spending money is against the rules of society everywhere'], 'Distress alone is not enough as a ruler.',
        '1週間、毎晩2時間しか眠らず、貯金を使いはたし、「こんなに調子がよいのは初めてだ」と言う人がいる。ここから分かることは？', '本人が感じなくても、困った状態のことがある', ['本人が元気だと言うなら、心配することは何もない', '眠りは、もともと要らないものだと証明している', 'お金を使うことは、どの社会でも決まりに反している'], '「本人がつらいか」だけでは、物差しとして足りない。'],
      ['Two sisters lost their job in the same month. One recovered soon; the other became ill. Which explanation fits the model?', 'The same stress met different vulnerability and support', ['The second sister did not try hard enough', 'Losing a job is not a real stress', 'The first sister has no feelings about work'], 'Trouble depends on the total, not on the event alone.',
        '姉妹が、同じ月に仕事を失った。姉はすぐ立ち直り、妹は不調になった。脆弱性ストレスモデルに合う説明は？', '同じ重荷でも、傷つきやすさと支えが違った', ['妹のほうは、立ち直るための努力が足りなかった', '仕事を失うことは、本当のストレスとは呼べない出来事だ', '姉は、仕事に何の気持ちも持っていなかった'], '出来事だけでなく、合計で決まる。'],
      ['A medicine that changes a brain chemical helps some people with depression. “So lack of it is the cause.” What is the best reply?', 'What helps is not always the reverse of the cause', ['Yes, because medicines work only on causes', 'No, because medicines never help anyone', 'Yes, but the lack is found in poor people'], 'Aspirin helps a headache that is not a lack of aspirin.',
        '脳の物質に働く薬が、うつ病の一部の人に効いた。「だから、その不足が原因だ」。いちばんよい返事は？', '効くことと、原因の逆であることは別', ['そのとおり。薬は、原因そのものに効く場合に効果が出る', 'ちがう。薬が、人の役に立つことはない', 'そのとおり。ただし、不足は貧しい人に起こる'], '痛み止めが効く頭痛も、痛み止めの不足が原因ではない。'],
      ['What did taking homosexuality off the list of illnesses show?', 'Judgments of illness can carry the values of an age', ['An illness disappears when people stop naming it', 'Doctors should not make any lists', 'Illness is decided by a vote of patients'], 'The people did not change; the line had been wrong.',
        '同性愛が病気の一覧から外されたことは、何を教えてくれる？', '病気かどうかの判断に、時代の価値観が入りうる', ['名前で呼ぶのをやめれば、どんな病気も消えてなくなる', '医師は、一覧を作ってはいけない', '病気は、患者の投票で決まる'], '人が変わったのではなく、線がまちがっていた。']],
    xa: [
      ['After a divorce and long overtime, Jun cannot sleep. A friend takes over some work and Jun rests. In the model, what happened?', 'The total load went down', ['Jun’s genes changed', 'The past divorce was undone', 'Jun’s character became strong'], 'Support and rest lower stress even if vulnerability stays.',
        '離婚と長い残業が重なり、ジュンは眠れない。友だちが仕事の一部を引き受け、ジュンは休んだ。モデルで言うと？', '合計の重さが、軽くなった', ['遺伝が、よいほうへ変わった', '離婚が、なかったことになった', '性格が、強くなった'], '傷つきやすさは同じでも、支えと休みで重荷はへらせる。'],
      ['Someone who moved abroad follows different customs of mourning and cries loudly for a week. What should a careful helper ask first?', 'What is usual in that culture, and can the person live daily life?', ['How can the crying be stopped today?', 'What percentage of people here cry like this?', 'Which illness in the manual has loud crying listed among its signs?'], 'Culture and daily life come before a label.',
        '外国から来た人が、家族を亡くし、1週間大きな声で泣いている。ていねいな助け手が、まず確かめることは？', 'その文化ではふつうのことか、暮らしはできているか', ['どうすれば、今日のうちに泣くのを止められるか', 'ここの人の何%が、このように泣くか', '大声で泣く病気の名前は何か'], '名前をつける前に、文化と暮らしを見る。']],
    f: { b: 'No single ruler defines disorder. Experts look at distress and daily life, and causes add up.', bj: '「病気」を決める1つの物差しはない。つらさと暮らしにくさを見る。原因は、足し算で働く。',
      s: ['Rare is not ill.', 'Vulnerability plus stress.', 'Body, mind, society.'], sj: ['少ないことと、病気は別。', '傷つきやすさ＋ストレス。', '体・心・社会の3つを見る。'],
      k: ['Vulnerability', 'Stress', 'biopsychosocial model'], kj: ['脆弱性', 'ストレス', '生物心理社会モデル'],
      pre: ['Which question tells most about whether someone needs help?', ['Is it unusual?', 'Is it hurting the person’s life?', 'Do neighbors dislike it?'], 'Whether it hurts the person’s life.', 1],
      prej: ['助けが要るかどうかを、いちばんよく教えてくれる問いは？', ['珍しいことか？', '暮らしがつらくなっているか？', '近所の人がいやがっているか？'], '暮らしがつらくなっているか。', 1],
      tr: 'Write one burden you could lighten this week, and who could help with it.', trj: '今週、軽くできそうな重荷を1つと、手伝ってくれそうな人を書く。',
      tm: 'The report. I will ask a classmate to read it, so that I do not worry alone at night.', tmj: 'レポート。友だちに読んでもらえば、夜に1人で心配しなくてすむ。',
      now: ['Names of disorders are used as jokes or insults online.', 'Describe the behavior, not a diagnosis.'], nowj: ['ネットでは、病名が冗談や悪口に使われる。', '診断の名前でなく、起きたことを言葉にしよう。'] },
    refs: ['Drescher, J. (2015). Out of DSM: Depathologizing homosexuality. Behavioral Sciences, 5, 565–575. doi:10.3390/bs5040565', 'Engel, G. L. (1977). The need for a new medical model. Science, 196, 129–136. doi:10.1126/science.847460', 'Zubin, J., & Spring, B. (1977). Vulnerability: A new view of schizophrenia. Journal of Abnormal Psychology, 86, 103–126. doi:10.1037/0021-843X.86.2.103', 'WHO: Mental disorders (fact sheet). https://www.who.int/news-room/fact-sheets/detail/mental-disorders'] });

  // ---- 7. 診断と主な不調 ----
  L(7, { ic: '📖', t: ['診断は、名札ではなく地図：おもな心の病気', 'A diagnosis is a map, not a name tag'],
    hk: ['Two people have the same diagnosis but share hardly any symptom. How can that be?', '同じ診断なのに、症状はほとんど重ならない2人がいる。なぜ、そんなことが起こる？'],
    bd: `# Why name it at all?
A shared name lets helpers talk, choose treatment and do research. Two books are used widely: the DSM of the American Psychiatric Association, whose text was revised in 2022, and the ICD of the World Health Organization. They describe patterns of signs. For most disorders there is no blood test.
# Some main groups
- Depressive disorders: low mood or loss of interest most of the day for two weeks or more, with changes in sleep, appetite or energy
- Bipolar disorders: periods of very high energy, often together with periods of depression
- Anxiety disorders: fear or worry that is too strong and lasts too long
- Schizophrenia: hearing voices, firm false beliefs, confused thought, or loss of drive
- Neurodevelopmental conditions: autism, ADHD and others that begin early in life
? “I was sad for two days after a match.” Depression? ｜ Not by this alone. Look at how long it lasts and at daily life.
# Boxes and scales
The manuals are boxes, but suffering comes in degrees. So newer editions also rate how strong it is. In surveys in 29 countries, about half of people were estimated to have at least one disorder by age 75, often starting in youth. It is common, and it can be treated.
! A list on the internet cannot diagnose you or a friend. If trouble lasts and daily life is hard, talk to a doctor or counselor.`,
    bdj: `# なぜ、名前をつけるのか
共通の名前があると、助ける人どうしが話し合い、治療を選び、研究できます。広く使われる本は2つです。アメリカ精神医学会のDSM（2022年に文章を改訂）と、世界保健機関のICDです。どちらも、表れ方のまとまりを書いたものです。ほとんどの病気は、血液検査では分かりません。
# おもなグループ
- 抑うつ症群：気分の落ちこみや、興味のなさが、ほぼ1日中、2週間以上続く。眠り、食欲、元気も変わる
- 双極症群：とても元気で活動しすぎる時期がある。多くは、落ちこむ時期もある
- 不安症群：恐れや心配が強すぎて、長く続く
- 統合失調症：声が聞こえる、強い思いこみ、考えのまとまりにくさ、意欲の低下など
- 神経発達症群：自閉スペクトラム症、ADHDなど。小さい時から見られる
? 「試合のあと、2日間落ちこんだ」。うつ病？ ｜ これだけでは言えない。続く長さと、暮らしへの影響を見る。
# 箱と、目盛り
診断は「当てはまる・当てはまらない」の2つに分ける箱ですが、つらさには程度があります。そこで、新しい版では重さも書きます。29の国の調査では、75歳までに約半分の人が何かの心の病気を経験すると見積もられました。若い時に始まることも多くあります。珍しくなく、治療もできます。
! ネットの一覧では、自分も友だちも診断できません。つらさが続き、暮らしにくい時は、医師や相談員に話しましょう。`,
    m: [['More groups in the manual', 'The DSM has about twenty chapters. Others include obsessive–compulsive, trauma-related, bodily symptom, eating, sleep, substance use and gambling, neurocognitive (such as dementia), and personality disorders. No one needs to memorize them; professionals look them up.'],
      ['What changed in 2013', 'DSM-5 stopped using five separate “axes.” It joined autism diagnoses into one spectrum, dropped the subtypes of schizophrenia, placed ADHD among neurodevelopmental conditions and recognized that it can continue in adults, and added gambling disorder beside substance use.'],
      ['Grief and depression', 'Before 2013, depression was usually not diagnosed soon after a loss. DSM-5 removed that rule, since loss can also trigger real depression. In 2022 “prolonged grief disorder” was added. Some worry that normal sorrow may be called illness, and the debate goes on.'],
      ['Why two people can differ', 'If a diagnosis asks for five of nine signs, two people may share only one. The same name can cover different paths, and so treatment must be fitted to the person.']],
    mj: [['ほかのグループ', 'DSMには約20の章があります。ほかに、強迫症、心的外傷に関わるもの、体の症状、食べること、眠り、物質使用とギャンブル、認知症などの神経認知障害、パーソナリティ症などがあります。覚える必要はありません。専門家も、本で確かめます。'],
      ['2013年に変わったこと', 'DSM-5は、5つの「軸」に分けて書く方法をやめました。自閉症の仲間を1つのスペクトラムにまとめ、統合失調症の下位分類をなくしました。ADHDを神経発達症に置き、大人でも続くことを認めました。物質使用の隣に、ギャンブル行動症を加えました。'],
      ['悲しみと、うつ病', '2013年より前は、大切な人を亡くしてすぐの時期は、ふつう、うつ病と診断しませんでした。別れが本当のうつ病の引き金になることもあるので、DSM-5はこの決まりをなくしました。2022年には「遷延性悲嘆症」が加わりました。ふつうの悲しみまで病気にしないか、という議論が続いています。'],
      ['同じ名前でも違う理由', '「9つの症状のうち5つ以上」で診断するなら、2人に共通する症状が1つだけ、ということも起こります。同じ名前の中に、違う道すじがあります。だから、治療はその人に合わせます。']],
    qa: [
      ['A diagnosis needs five of nine signs. Rin has signs 1–5; Sho has signs 5–9. What follows?', 'They share the name but only one sign', ['One of the two must have been diagnosed wrongly by the doctor', 'They need exactly the same treatment', 'They have nothing in common at all'], 'The same box can hold quite different people.',
        '「9つの症状のうち5つ以上」で診断される病気がある。リンには1〜5番、ショウには5〜9番の症状がある。2人について言えることは？', '名前は同じでも、共通の症状は1つ', ['2人のうちのどちらかは、医師にまちがって診断されたはずだ', '2人には、まったく同じ治療が合う', '2人には、共通点が何もない'], '同じ箱の中に、かなり違う人が入る。'],
      ['For three weeks Emi has lost interest in everything, sleeps badly and cannot go to work. What is the best next step?', 'Suggest that she see a doctor, and offer to go along', ['Tell her the name of the illness that you found online last night', 'Wait a few months, because sadness passes for everyone', 'Cheer her up and tell her to try harder at work'], 'It lasts, and daily life is hard. A professional should look.',
        'エミは3週間、何にも興味が持てず、よく眠れず、仕事にも行けない。まずするとよいことは？', '医師に見てもらうようすすめ、一緒に行こうと言う', ['ネットで調べた病気の名前を、本人に教えてあげる', '悲しみはだれでも過ぎるので、何か月か様子を見ていることにする', '元気を出して、もっとがんばるようにと励ます'], '長く続き、暮らしもつらい。専門家に見てもらう時。'],
      ['Why do newer manuals add ratings such as “mild” or “severe”?', 'The same box holds different degrees of trouble', ['So that patients can compare themselves and compete with each other', 'Because the names of illnesses were too long to write', 'Because severe cases cannot be treated'], 'Categories lose information about degree.',
        '新しい診断の本が「軽い・重い」のような目盛りも使うのは、なぜ？', '同じ箱の中でも、つらさの程度が違うから', ['患者どうしが、競争できるようにするため', '病気の名前が長すぎて、毎回書くのが大変だから', '重い人は治療できないので、先に分けておくため'], '箱に分けるだけでは、程度が消えてしまう。'],
      ['“Half of people will have a disorder at some time? Then the word means nothing.” What is the best answer?', 'Common troubles can still be real and treatable', ['Right, because an illness has to be rare', 'Right, so doctors should stop treating them', 'The surveys asked only people in hospitals'], 'Colds and back pain are common, too.',
        '「一生のうちに半分の人がなる？ それなら、病気と呼ぶ意味がない」。いちばんよい答えは？', '多くの人がなるものでも、本当につらく、治療できる', ['そのとおり。病気と呼べるのは、珍しいものに限られる', 'そのとおり。医師は、治療をやめたほうがよい', '調査は、入院している人に聞いたものだ'], 'かぜや腰の痛みも、多くの人が経験する。'],
      ['Hana says, “My brother is a schizophrenic.” The counselor says, “Your brother has schizophrenia.” Why the change?', 'He is a person with an illness, not the illness itself', ['The first sentence has a mistake in grammar', 'The illness is not serious, so it needs softer words', 'Counselors may not say the name of an illness'], 'Words can hide or show the person.',
        'ハナが「弟は、統失なんです」と言うと、相談員は「弟さんは、統合失調症があるんですね」と言い直した。なぜ？', '病気は一部で、その人のすべてではないから', ['初めの言い方は、日本語の文法としてまちがっているから', '軽い病気なので、やわらかく言うため', '相談員は、病気の名前を口にしてはいけない決まりだから'], '言い方しだいで、人が見えなくなったり、見えたりする。']],
    xa: [
      ['A video lists “seven signs of ADHD,” and you have four, such as losing things. What is wise?', 'Take it as a question, and ask a professional if life is hard', ['Accept the diagnosis, because four of seven is more than half', 'Tell your friends that they have it as well', 'Buy medicine from an online shop'], 'Many signs are common; duration, start and difficulty matter.',
        '「ADHDの7つのサイン」という動画で、物をなくすなど4つが当てはまった。かしこい受け止め方は？', '問いとして持ち、暮らしがつらければ専門家に聞く', ['7つのうち4つは半分より多いので、診断として受け入れる', '友だちにも、同じ病気だと教えてあげる', 'ネットの店で、薬を買ってみる'], 'だれにでもあるサインが多い。続く長さ、始まった時期、困り方が大事。'],
      ['A fever tells you that something is wrong but not what. How is this like a psychiatric diagnosis?', 'Both begin from signs, and causes may differ', ['Both can be read with a thermometer', 'Both go away in a day', 'Both have one cause for everyone'], 'The name describes a pattern, not a single known cause.',
        '熱は「何かがおかしい」と教えるが、原因までは教えない。心の病気の診断と似ているのは？', '表れ方から始まり、原因は人によって違いうる', ['どちらも、体温計があれば正しく測れる', 'どちらも、1日でよくなる', 'どちらも、だれにでも同じ1つの原因がある'], '名前は、まとまりを表す。1つの原因を表すのではない。']],
    f: { b: 'A diagnosis is a shared map for helping. It names patterns, not persons.', bj: '診断は、助けるための共通の地図。名づけるのは「表れ方のまとまり」で、人ではない。',
      s: ['How long, and how hard is daily life?', 'Boxes lose degrees.', 'Common and treatable.'], sj: ['どれだけ続くか、暮らしはつらいか。', '箱に分けると、程度が消える。', '珍しくなく、治療できる。'],
      k: ['DSM', 'Anxiety disorders', 'Schizophrenia'], kj: ['DSM', '不安症群', '統合失調症'],
      pre: ['How are most mental disorders diagnosed today?', ['By a blood test', 'By talking and observing signs', 'By a photograph of the brain'], 'By talking and observing signs over time.', 1],
      prej: ['今、ほとんどの心の病気は、どうやって診断する？', ['血液検査', '話を聞き、表れ方を見る', '脳の写真'], '話を聞き、表れ方と続く長さを見る。', 1],
      tr: 'Write down one place where you or a friend could get help: a school, a clinic, or a phone line.', trj: '自分や友だちが困った時に相談できる所を1つ調べて書く（学校、病院、電話など）。',
      tm: 'The student counseling room, first floor, open until five. No appointment is needed.', tmj: '学生相談室。1階、5時まで。予約なしで行ける。',
      now: ['Short videos make every habit look like a symptom.', 'Ask: how long, and does it make life hard?'], nowj: ['短い動画を見ていると、どんなくせも症状に見えてくる。', '「どれだけ続く？ 暮らしに困っている？」と聞いてみよう。'] },
    refs: ['McGrath, J. J., et al. (2023). Age of onset and cumulative risk of mental disorders: 29 countries. The Lancet Psychiatry, 10, 668–681. doi:10.1016/S2215-0366(23)00193-1', 'Solmi, M., et al. (2022). Age at onset of mental disorders worldwide. Molecular Psychiatry, 27, 281–295. doi:10.1038/s41380-021-01161-7', 'American Psychiatric Association: DSM-5-TR (2022). https://www.psychiatry.org/psychiatrists/practice/dsm', 'WHO: ICD-11. https://icd.who.int/'] });

  // ---- 8. 相談と心理療法 ----
  L(8, { ic: '🛋️', t: ['話すだけで、なぜ変わる？：相談と心理療法', 'Why does talking help? Counseling and therapy'],
    hk: ['A friend listens. A therapist listens. What is the difference?', '友だちも聞いてくれる。専門家も聞いてくれる。何が違う？'],
    bd: `# More than chatting
Psychotherapy is planned help through talk and practice, given by a trained person. Goals, time, cost and privacy are agreed in advance. Counseling often deals with choices and troubles of daily life, but the two overlap.
# Four ways in
> Psychodynamic: notice hidden patterns, also in the relationship with the therapist
> Humanistic: be heard with respect, and find one’s own direction
> Behavioral: practice. Approach what is feared in small steps (exposure)
> Cognitive: find a thought, check it against facts, try another
Cognitive behavioral therapy (CBT) joins the last two.
? “My boss did not greet me, so he hates me.” What would a CBT therapist ask? ｜ “What else could explain it?” Then they look for evidence.
# Does it work?
On average, yes. For adult depression, CBT clearly beats having no treatment, though weaker studies make the effect look larger than it is. Different serious therapies often give similar results.
- Common factors: what good therapies share, such as a trusting working relationship, hope and a clear plan
Some problems have methods with especially good support, for example exposure for strong fears. For some illnesses medicine is important, too, alone or together with talk.
! “It did not work for me” may mean that the fit was poor. Changing the person or the method is allowed.`,
    bdj: `# おしゃべりとの違い
心理療法は、訓練を受けた人が、会話と練習で行う、計画のある助けです。目標、時間、料金、秘密を守ることを、先に決めます。カウンセリングは、暮らしの中の悩みや選択を扱うことが多く、2つは重なり合っています。
# 4つの入り口
心理療法には、おもに4つの考え方があります。
> 精神力動的：かくれたくり返しに気づく。治療者との関係の中でも見る
> 人間性：尊重されて話を聞いてもらい、自分の方向を見つける
> 行動：練習する。こわいものに、小さな段階で近づく（曝露）
> 認知：浮かんだ考えを取り出し、事実と比べ、別の考えも試す
あとの2つを合わせたのが、認知行動療法です。
? 「上司があいさつを返さなかった。きらわれている」。認知行動療法なら、何を聞く？ ｜ 「ほかに、どんな理由がありそうですか」。そのあと、証拠を一緒にさがす。
# 効くのか
平均すると、効きます。大人のうつ病では、認知行動療法は、治療をしない場合よりはっきりよい結果です。ただ、質の低い研究が、効果を実際より大きく見せています。しっかりした療法どうしは、結果が近いことも多くあります。
- 共通要因：よい療法に共通するもの。信頼できる協力関係、希望、はっきりした計画
強い恐怖への曝露のように、特によい証拠のある方法もあります。病気によっては薬も大切で、話す治療と一緒に使うこともあります。
! 「私には効かなかった」は、合わなかっただけかもしれません。人や方法を変えてもよいのです。`,
    m: [['How do we know that it works?', 'People often seek help at their worst, so many would feel somewhat better anyway. That is why studies compare groups made by chance: therapy, waiting, or another treatment. A story of recovery alone cannot show what caused it.'],
      ['Exposure, step by step', 'For a fear of dogs: look at a photo, watch a dog across the street, stand near a calm dog, touch it. The person stays until fear falls or until they learn that the feared thing does not happen. Avoiding brings quick relief, and so the fear is kept alive.'],
      ['Thinking traps', 'All-or-nothing (“one mistake, so I am useless”), mind reading (“they think I am dull”), and fortune-telling (“it will surely fail”). The goal of CBT is not cheerful thinking but more accurate thinking.'],
      ['Choosing a helper', 'Ask about training, method, cost, and how you will know whether it helps. Titles and laws differ from country to country. A good helper welcomes these questions, keeps secrets, and never asks for a romantic relationship.']],
    mj: [['効いたと、どうして分かる？', '人は、いちばんつらい時に助けを求めることが多いので、何もしなくても少しよくなる人がいます。そこで研究では、療法を受ける組、待つ組、別の治療の組をくじで作り、比べます。「よくなった」という話1つでは、何のおかげかは分かりません。'],
      ['曝露を、少しずつ', '犬がこわい人なら、写真を見る、道の向こうの犬を見る、おとなしい犬の近くに立つ、さわる、と進みます。こわさが下がるか、「思っていたことは起きない」と分かるまで、その場にいます。さけるとすぐ楽になりますが、そのせいで、こわさは残りつづけます。'],
      ['考えのわな', '全か無か（「1つ失敗した。私はだめだ」）、心の読みすぎ（「つまらないと思われている」）、先の決めつけ（「きっと失敗する」）。認知行動療法の目標は、明るく考えることではなく、より正確に考えることです。'],
      ['助けてくれる人の選び方', 'どんな訓練を受けたか、方法、料金、効いているかをどう確かめるかを聞きましょう。資格の名前や法律は、国によって違います。よい助け手は、こうした質問を喜び、秘密を守り、決して恋愛の関係を求めません。']],
    qa: [
      ['Taku avoids elevators. Each time he takes the stairs, he feels relief. Why does the fear stay?', 'Avoiding is rewarded, and he never learns that it is safe', ['Stairs make the heart beat fast, and that is the same as fear', 'He has not talked enough about his childhood', 'Fear of elevators is present from birth and does not go away'], 'Relief reinforces avoidance.',
        'タクはエレベーターをさけ、階段を使うたびにほっとする。こわさが残るのは、なぜ？', 'さけることが強化され、安全だと学べないから', ['階段で心臓が速くなり、それがこわさと同じ働きをするから', '子どもの時の話を、治療者にまだ十分にしていないから', 'エレベーターへの恐怖は、生まれつきだから'], 'ほっとすることが、さける行動をふやしている（負の強化）。'],
      ['“I failed one exam, so my life is over.” Which reply is closest to cognitive therapy?', '“What happened to people you know who failed one?”', ['“Do not worry, everything will surely be fine!”', '“You must have wanted to fail, deep in your mind.”', '“Let us stand in the exam room for an hour.”'], 'It tests the thought against facts instead of simply cheering.',
        '「試験に1つ落ちた。人生は終わりだ」。認知療法にいちばん近い返事は？', '「1つ落ちた知り合いは、そのあとどうなりましたか」', ['「心配しないで。何もかも、きっとうまくいきますから！」', '「心の奥では、落ちたかったのでしょう」', '「試験の部屋に、1時間立ってみましょう」'], '励ますのでなく、考えを事実と比べている。'],
      ['A website says, “94% of our clients felt better after three months.” What is missing?', 'A comparison with people who did not get the service', ['The names of the clients who felt better after the service', 'The reasons why a period of three months was chosen for it', 'The opinion of the owner'], 'People often seek help at their worst and improve somewhat anyway.',
        'ある相談所の広告に「3か月で94%の人がよくなりました」とある。足りないものは？', '受けなかった人との、比べ合わせ', ['よくなった人たち1人1人の、本当の名前', '3か月という長さを選んだ、くわしい理由', '相談所の持ち主の意見'], 'いちばんつらい時に来る人が多く、何もしなくても少しよくなる人がいる。'],
      ['Several serious therapies give similar results for a problem. Which explanation do researchers often discuss?', 'They share things such as a trusting relationship and a plan', ['None of them has any effect', 'The therapists secretly use the same book', 'Clients cannot tell whether they feel better or not'], 'These are called common factors.',
        'ある悩みで、いくつかのしっかりした療法の結果が近かった。研究者がよく話し合う説明は？', '信頼関係や計画など、共通するものが効いている', ['どの療法にも、効き目がまったくなかった', '治療者が、こっそり同じ本を使っていた', '受けた人は、よくなったかどうかを自分では言えない'], 'これを共通要因と言う。'],
      ['After four sessions Yuna feels unheard. What is the best step?', 'Say so to the therapist, and consider changing', ['Stop asking for help, since therapy does not work', 'Hide the feeling, because clients should not complain to experts', 'Come twice as often without saying anything'], 'Fit matters, and saying so is part of the work.',
        '4回通ったが、ユナは「聞いてもらえていない」と感じる。いちばんよい行動は？', '治療者にそう話し、変えることも考える', ['心理療法は効かないので、助けを求めるのをやめる', '専門家に文句を言うのは失礼なので、気持ちをかくしておく', '何も言わずに、通う回数を2倍にする'], '合うかどうかは大事。伝えることも、治療の一部。']],
    xa: [
      ['A friend offers to “cure” your cousin’s severe depression with long talks alone and tells her to stop her medicine. What is the best advice?', 'She should ask her doctor before any change', ['Try it, because talk is more natural than medicine', 'Stop both the talk and the medicine', 'Double the medicine to be safe, and keep talking'], 'Stopping suddenly can be dangerous, and medicine and talk can work together.',
        '友だちが、重いうつ病のいとこに「長く話せば治る。薬はやめなさい」と言う。いちばんよい助言は？', '変える前に、必ず医師に相談する', ['薬より話すほうが自然なので、試してみる', '話すことも薬も両方やめて、様子を見る', '安全のために、薬を2倍にする'], '急にやめると危ないことがある。薬と話す治療は、一緒に使える。'],
      ['For a fear of speaking, which exercise is a good way to begin exposure?', 'Read one paragraph aloud to a friend', ['Give a speech to 500 people tonight', 'Decide to stay away from public speaking', 'Think only of happy things'], 'Small, repeated steps toward the feared thing.',
        '人前で話すのがこわい。曝露の、よい第一歩は？', '友だち1人に、文章を1段落読んで聞かせる', ['今夜、500人の前で演説をする', '人前では、もう話さないと決める', '楽しいことを考えて、話すことは忘れる'], 'こわいものへ、小さく、くり返し近づく。']],
    f: { b: 'Therapy is planned help. On average it works, through both shared factors and specific methods.', bj: '心理療法は、計画のある助け。平均すると効く。共通するものと、方法ごとの力の両方が働く。',
      s: ['Notice, be heard, practice, check.', 'Compare with those who waited.', 'Fit matters; you may change.'], sj: ['気づく、聞いてもらう、練習する、確かめる。', '「待った人」と比べて、初めて分かる。', '合うかどうかが大事。変えてもよい。'],
      k: ['exposure', 'Cognitive behavioral therapy', 'Common factors'], kj: ['曝露', '認知行動療法', '共通要因'],
      pre: ['What is the goal of cognitive therapy?', ['To think happily', 'To think more accurately', 'To stop thinking'], 'To think more accurately.', 1],
      prej: ['認知療法の目標は？', ['明るく考えること', 'より正確に考えること', '考えるのをやめること'], 'より正確に考えること。', 1],
      tr: 'Write one worry as a sentence. Under it write one fact for it and one fact against it.', trj: '心配を1つ、文にする。その下に、合う事実を1つ、合わない事実を1つ書く。',
      tm: 'She is angry with me. For: she answered late. Against: she answered everyone late today.', tmj: '「怒らせたかも」。合う事実：返事が遅い。合わない事実：今日は、だれへの返事も遅い。',
      now: ['Chat programs now offer to listen at any hour.', 'They can help you prepare words, but tell a person when things are serious.'], nowj: ['いつでも聞いてくれるAIも出てきた。', '言葉の準備には使える。つらさが重い時は、人に話そう。'] },
    refs: ['Cuijpers, P., et al. (2013). A meta-analysis of cognitive-behavioural therapy for adult depression. Canadian Journal of Psychiatry, 58, 376–385. doi:10.1177/070674371305800702', 'Wampold, B. E. (2015). How important are the common factors in psychotherapy? World Psychiatry, 14, 270–277. doi:10.1002/wps.20238', 'Smith, M. L., & Glass, G. V. (1977). Meta-analysis of psychotherapy outcome studies. American Psychologist, 32, 752–760. doi:10.1037/0003-066X.32.9.752', 'Beck, A. T. (1979). Cognitive Therapy and the Emotional Disorders. Penguin.'] });

  // ---- 9. 人の中で ----
  L(9, { ic: '👥', t: ['人がいると、人は変わる：集団と服従', 'Others change us: groups and obedience'],
    hk: ['Everyone in the room gives an answer you can see is wrong. What do you say?', '全員が、見るからにまちがった答えを言った。次は、あなたの番。何と言う？'],
    bd: `# Watched, or hidden in the crowd
> Social facilitation: with others watching, easy or practiced tasks tend to go better, and difficult ones worse
> Social loafing: when only the group’s total counts, each person tends to do less
? A beginner and a champion play pool before a crowd. Who is helped? ｜ The champion. For the beginner, the crowd makes it harder.
Loafing shrinks when each person’s part can be seen and the work matters to them.
# Going along
- Conformity: changing toward the group without an order
In Asch’s experiment, people judged the length of lines after a group had given a wrong answer. About a third of the answers followed the group, yet about a quarter of people never did. One ally who told the truth was enough to weaken the pressure greatly.
> Informational: “They may know better”
> Normative: “I do not want to stand out”
# Obeying
Milgram asked people to give shocks to a learner. The shocks were not real, but they did not know this. In the best-known version 26 of 40 went to the end. When the learner was close, or when others refused, far fewer did. In 2009 a safer, partial repeat found similar rates.
! This does not show that people are cruel. Many protested and suffered. It shows how much the situation weighs, and that it can be redesigned.`,
    bdj: `# 見られている時、かくれている時
そばに人がいるだけで、力の出方は変わります。
> 社会的促進：人が見ていると、簡単なことや慣れたことはうまくいきやすく、むずかしいことは下手になりやすい
> 社会的手抜き：全体の合計しか見えないと、1人1人の力がへりやすい
? 大勢の前で、初心者と名人がビリヤードをする。助けられるのは？ ｜ 名人。初心者には、見られることがじゃまになる。
手抜きは、1人1人の分が見え、その仕事が本人に大事だと、小さくなります。
# 合わせる
- 同調：命令されなくても、まわりに合わせて変えること
アッシュの実験では、見本と同じ長さの線を選ぶ、簡単な問題を出しました。本当の参加者は1人だけで、ほかの人はみな協力者です。協力者は、わざと同じまちがいを答えます。そのあとに答えた参加者の答えは、約3分の1がまわりに合わせたものでした。でも、約4分の1の人は、1度も合わせませんでした。本当のことを言う味方が1人いるだけで、圧力は大きく弱まりました。
> 情報的影響：「みんなのほうが、正しいのかも」
> 規範的影響：「1人だけ目立ちたくない」
# 従う
ミルグラムの実験では、参加者は「先生」の役になり、別の部屋の「生徒」がまちがえるたびに、電気ショックを強くするよう言われました。ショックは本物ではなく、生徒も協力者ですが、参加者は知りません。有名な条件では、40人中26人が最後まで続けました。相手が近くにいる時や、ほかの人が断った時は、ずっとへりました。2009年に、安全な形で一部だけくり返した研究でも、割合は近いものでした。
! 「人は残酷だ」という証拠ではありません。多くの人は抗議し、苦しみました。分かるのは状況の重さです。状況は、作り直せます。`,
    m: [['The first experiment, looked at again', 'Textbooks say that Triplett showed in 1898 that children wind a fishing reel faster together. When his data were analyzed again in 2005, there was very little evidence of an effect. Later studies support facilitation, but the famous first proof was weak.'],
      ['Culture, gender, secrecy', 'An analysis of 133 studies found more conformity in cultures that value the group. Early claims that women conform much more did not hold up well: differences are small and depend on the topic and on being watched. When answers are secret, conformity falls.'],
      ['Will anyone help?', 'In experiments, a single person helps less often when others are present, because responsibility is spread. Yet recordings of 219 real public conflicts showed that someone helped in about nine of ten. If you need help, point to one person: “You in the blue shirt, call an ambulance.”'],
      ['Could it be done today?', 'Milgram’s participants were deceived and put under heavy stress. Ethics boards would not allow the same study now. Partial repeats stop early and screen people first.']],
    mj: [['最初の実験を、見直すと', '教科書には「1898年、トリプレットが、子どもは一緒のほうが糸巻きを速く回すと示した」とあります。2005年に元のデータを分析し直すと、効果の証拠はごくわずかでした。のちの多くの研究は社会的促進を支持していますが、有名な「最初の証拠」は弱かったのです。'],
      ['文化・性別・秘密', '133の研究をまとめた分析では、集団を大切にする文化のほうが、同調が多くなりました。「女性はずっと同調しやすい」という昔の主張は、あまり支持されていません。差は小さく、話題や、見られているかどうかで変わります。答えを秘密にすると、同調はへります。'],
      ['だれか、助けてくれる？', '実験では、ほかの人がいると、1人1人は助けにくくなります。責任が分かれるからです。しかし、町の本物のもめごと219件の映像では、10件中約9件で、だれかが助けに入っていました。助けが要る時は「青いシャツのあなた、救急車を呼んで」と、1人を指して頼みましょう。'],
      ['今、同じ実験はできる？', 'ミルグラムの参加者は、だまされ、強いストレスを受けました。今の倫理の審査では、同じ形では許されません。一部だけくり返す研究は、早い所で止め、前もって参加者の健康を確かめています。']],
    qa: [
      ['Five students get one grade for a report, and nobody can tell who wrote what. Two do almost nothing. What change would help most?', 'Show which part each person wrote', ['Make the group larger so that there are more hands', 'Let a crowd watch them while they write the report', 'Tell them that the report is easy'], 'Loafing shrinks when each contribution can be seen.',
        '5人で1つのレポート。だれがどこを書いたかは分からず、点数は同じ。2人はほとんど何もしない。いちばん効く変え方は？', 'だれがどこを書いたか、分かるようにする', ['人手がふえるように、グループの人数をもっと多くする', '書いている所を、大勢の人に見てもらうようにする', '「このレポートは簡単だ」と伝える'], '1人1人の分が見えると、手抜きはへる。'],
      ['In a meeting everybody praises a plan. You see a danger. According to Asch’s results, why should you speak?', 'One different voice makes it easier for others to be honest', ['The group will certainly change its mind and thank you', 'Silence is the same as giving an order', 'People who agree with a group are never right'], 'A single ally weakens the pressure to agree.',
        '会議で、全員が計画をほめている。あなたは危ない点に気づいた。アッシュの結果から、話したほうがよい理由は？', '1人が違う声を出すと、ほかの人も正直に言いやすい', ['話せば、みんなが考えを変えて、あなたに感謝してくれるはずだから', 'だまっていることは、命令するのと同じだから', '集団に賛成する人は、いつもまちがっているから'], '味方が1人いるだけで、合わせる圧力は弱まる。'],
      ['In a new country, you copy how others buy a ticket. Which influence is this?', 'Informational: they probably know how', ['Normative: they would laugh at you', 'Obedience: they gave you an order', 'Loafing: they do the work for you'], 'You follow others as a source of knowledge.',
        '初めての国で、まわりの人のまねをして切符を買った。どの影響？', '情報的影響。まわりの人は、やり方を知っていそうだ', ['規範的影響。違うことをすると、笑われそうだ', '服従。まわりの人に、買い方を命令された', '社会的手抜き。まわりの人が、代わりにしてくれる'], 'まわりの人を、知識のもととして使っている。'],
      ['What do Milgram’s different versions show best?', 'Obedience rises and falls with the situation', ['Some people are born obedient, and the others are born free', 'People enjoy hurting a stranger if it is allowed', 'Shocks are a good way to teach'], 'Distance and other people’s refusal changed the result greatly.',
        'ミルグラムが条件を変えて行った実験から、いちばんよく分かることは？', '従うかどうかは、状況で大きく変わる', ['生まれつき従う人と、生まれつき自由な人に分かれている', '許されるなら、人は他人を傷つけることを楽しむ', '電気ショックは、教えるのによい方法だ'], '相手との近さや、ほかの人が断るかで、結果は大きく変わった。'],
      ['A pianist plays a well-known piece better at a concert than at home, but makes mistakes in a piece she has just begun. Why?', 'An audience helps practiced skills and hurts new ones', ['Concert pianos are easier for old pieces than for new pieces', 'She does not like the new piece', 'The audience knew the old piece'], 'Arousal strengthens the response that comes most easily.',
        'あるピアニストは、弾き慣れた曲は家より演奏会のほうがうまい。でも、習い始めたばかりの曲は、演奏会のほうがまちがいが多い。なぜ？', '見られると、慣れたことは伸び、新しいことは乱れる', ['演奏会のピアノは、古い曲より新しい曲のほうが弾きにくく作られている', '新しい曲が、好きではない', '客が、古い曲のほうを知っていた'], '高ぶりは、いちばん出やすい反応を強める。']],
    xa: [
      ['You faint on a busy street and wake for a moment. What should you say?', '“You with the red bag, please call an ambulance.”', ['“Somebody, please do something! Help! I am hurt!”', '“Is anyone here a kind person?”', 'Nothing, because a crowd always acts'], 'Naming one person ends the spreading of responsibility.',
        'あなたは、にぎやかな道でたおれた。意識はあり、少しなら話せる。まわりの人に、何と言うのがよい？', '「赤いかばんのあなた、救急車をお願いします」', ['「だれか、何とかしてください！」', '「どなたか、親切な方はいませんか」', '何も言わない。人が多いので、だれかが動く'], '1人を指すと、責任が分かれない。'],
      ['A nurse is told by a doctor to give a dose that looks wrong. Which hospital rule uses the lesson of this research?', 'Anyone may stop and check, and will be thanked', ['Orders must be followed quickly without questions', 'Only the most obedient nurses are hired', 'Mistakes are announced to shame the person'], 'Change the situation so that refusing is easy.',
        '看護師が、医師から、多すぎるように見える薬の量を指示された。研究の教えを生かした病院の決まりは？', 'だれでも止めて確かめてよく、それに感謝する', ['指示には、質問をせず、急いで従うことにする', 'いちばん素直な看護師を選んで雇う', 'まちがえた人の名前を、みんなの前で発表する'], '断りやすいように、状況のほうを変える。']],
    f: { b: 'Others can lift us, make us lazy, bend our answers, or lead us to obey. Situations can be redesigned.', bj: '人がいると、力が出たり、手を抜いたり、答えを合わせたり、従ったりする。状況は作り直せる。',
      s: ['Practiced: better. New: worse.', 'One ally is enough.', 'Look at the situation, not only the person.'], sj: ['慣れたことは伸び、新しいことは乱れる。', '味方は、1人で足りる。', '人だけでなく、状況を見る。'],
      k: ['Social loafing', 'Conformity', 'Normative'], kj: ['社会的手抜き', '同調', '規範的影響'],
      pre: ['Six people pull a rope together. How hard does each pull, compared with alone?', ['Harder', 'Less hard', 'Exactly the same'], 'Usually less hard, because nobody can see each part.', 1],
      prej: ['6人で綱を引く。1人1人の力は、1人で引く時と比べて？', ['強くなる', '弱くなる', 'まったく同じ'], 'ふつうは弱くなる。1人1人の分が見えないから。', 1],
      tr: 'Recall a time when you agreed although you doubted. Which influence was it?', trj: '本当は疑っていたのに、賛成した時を思い出す。どちらの影響だった？',
      tm: 'I laughed at a joke I found mean. Normative: I did not want to be left out.', tmj: 'いやな冗談だと思ったのに、笑った。規範的影響。仲間外れになりたくなかった。',
      now: ['Numbers of “likes” show us the group before we think.', 'Decide your view first, then look at the count.'], nowj: ['「いいね」の数は、考える前に集団を見せる。', '先に自分の考えを決め、それから数を見よう。'] },
    refs: ['Asch, S. E. (1956). Studies of independence and conformity. Psychological Monographs, 70(9). doi:10.1037/h0093718', 'Bond, R., & Smith, P. B. (1996). Culture and conformity. Psychological Bulletin, 119, 111–137. doi:10.1037/0033-2909.119.1.111', 'Milgram, S. (1963). Behavioral study of obedience. Journal of Abnormal and Social Psychology, 67, 371–378. doi:10.1037/h0040525', 'Burger, J. M. (2009). Replicating Milgram. American Psychologist, 64, 1–11. doi:10.1037/a0010932', 'Karau, S. J., & Williams, K. D. (1993). Social loafing. Journal of Personality and Social Psychology, 65, 681–706. doi:10.1037/0022-3514.65.4.681', 'Strube, M. J. (2005). What did Triplett really find? American Journal of Psychology, 118, 271–286. doi:10.2307/30039059', 'Philpot, R., et al. (2020). Would I be helped? American Psychologist, 75, 66–75. doi:10.1037/amp0000469'] });

  // ---- 10. 人を見る・態度・文化 ----
  L(10, { ic: '🪞', t: ['人をどう見て、自分をどう直す？：帰属と態度', 'How we judge others and adjust ourselves'],
    hk: ['He is late: careless. I am late: the train. Why the difference?', '人の遅刻は「だらしない」。自分の遅刻は「電車のせい」。なぜ違う？'],
    bd: `# Reading people quickly
> Primacy: the first information weighs more
> Halo effect: one good point makes the rest look good
- Attribution: deciding what caused an act
For other people’s acts we tend to overlook the situation and blame character. For ourselves, we take credit for success and blame circumstances for failure.
? “He got the job by luck. I got mine by ability.” What is happening? ｜ A self-serving view. Success is explained differently for him and for me.
What we expect can also come true. If you believe a new colleague is cold, you talk less, and the colleague becomes cold.
# When mind and act do not fit
- Cognitive dissonance: discomfort when beliefs and acts clash
> “Smoking is bad” + “I smoke” → quit, or say “My grandfather smoked and lived to ninety”
Changing the thought is often easier than changing the act. A repeat of one classic test in 39 laboratories gave mixed results, so the details are debated.
# “We” and “I”
In some societies people often describe themselves through relationships, and in others through their own traits. Where “we” is important, people care about face and try to read what is not said. But within every country people differ greatly.
! Attitudes do not decide acts by themselves. Tests of hidden bias predict one person’s behavior only weakly.`,
    bdj: `# 人を、すばやく読む
私たちは、会ったばかりの人のことも、すぐに「こういう人だ」と決めます。その時に、よく働くくせがあります。
> 初頭効果：先に知ったことが、重く効く
> ハロー効果：1つよい所があると、ほかもよく見える
- 帰属：行動の原因を、何かに決めること
ほかの人の行動では、私たちは状況を見落とし、性格のせいにしがちです。自分のことでは、成功は自分の力、失敗はまわりのせいにしがちです。
? 「あの人の合格は運。私の合格は実力」。起きているのは？ ｜ 自分に都合のよい見方。同じ成功を、人と自分で別々に説明している。
思いこみが本当になることもあります。新しい同僚を「冷たい」と思うと、あまり話しかけなくなり、相手も冷たくなります。
# 心と行動が、合わない時
- 認知的不協和：考えと行動がぶつかる時の、落ち着かなさ
> 「たばこは体に悪い」＋「私は吸う」→ やめる。または「祖父は吸って90歳まで生きた」と言う
行動を変えるより、考えを変えるほうが楽なことが多いのです。ただ、自分の考えと反対の作文を書いてもらう有名な実験を、39の研究室でくり返すと、結果はまちまちで、細かい所は議論が続いています。
# 「私たち」と「私」
自分を人との関係で語ることの多い社会と、自分の特徴で語ることの多い社会があります。「私たち」を大切にする所では、体面を気にし、言われないことを察しようとします。でも、どの国の中でも、人による違いは大きいものです。
! 態度だけで、行動は決まりません。本人も気づかない「かくれた偏見」を測る検査もありますが、それでも、1人1人の行動はあまり当てられません。`,
    m: [['Weiner’s three questions', 'After success or failure we ask: Is the cause in me or outside? Will it stay or change? Can I control it? “I did not prepare enough” is inside, changeable and controllable, so it leaves hope. “I am stupid” closes the door.'],
      ['Balance', 'Heider noted that we feel at ease when a friend shares our likes, and uneasy when a friend loves what we hate. Then we change our view of the thing, or of the friend.'],
      ['How large is a self-fulfilling prophecy?', 'A famous 1960s study said that teachers’ expectations raised children’s IQ. Later reviews find real but usually small effects. Teachers’ expectations are often right because they see the pupils’ work.'],
      ['Explicit and implicit', 'A questionnaire measures what we are willing to say. Reaction-time tests try to measure quick links in memory. They are useful for studying groups, but a single score should not be used to call a person biased.'],
      ['What lowers prejudice?', 'Across more than 500 studies, contact between groups usually lowered prejudice, more so when people met as equals and worked for a common goal.']],
    mj: [['ワイナーの3つの問い', '成功や失敗のあと、原因は自分の中か外か、ずっと続くか変わるか、自分で変えられるか、を考えます。「準備が足りなかった」は、中にあり、変わり、自分で変えられるので、希望が残ります。「頭が悪いから」は、とびらを閉めてしまいます。'],
      ['釣り合い', 'ハイダーは、友だちと好みが同じだと落ち着き、友だちが自分のきらいなものを大好きだと落ち着かない、と考えました。そんな時は、物の見方か、友だちの見方のどちらかが変わります。'],
      ['思いこみの力は、どれくらい？', '1960年代の有名な研究は、先生の期待が子どもの知能指数を上げた、と言いました。のちのまとめでは、効果はあるものの、ふつうは小さいとされます。先生の期待がよく当たるのは、生徒の様子を見て正しく予想しているからでもあります。'],
      ['言う態度と、かくれた態度', '質問紙で分かるのは、本人が言ってもよいと思う態度です。反応の速さを使う検査は、記憶の中のすばやい結びつきを測ろうとします。集団の研究には役立ちますが、1回の点数で「この人は偏見がある」と決めることはできません。'],
      ['偏見をへらすもの', '500をこえる研究をまとめると、違う集団の人どうしが知り合うと、偏見はふつうへっていました。対等な立場で、同じ目標のために働く時に、特に大きくへりました。']],
    qa: [
      ['A driver cuts in front of you. You think “What a rude person!” Which question corrects the usual mistake?', '“What situation could make someone drive like that?”', ['“How rude is this person on a scale from one to ten?”', '“Are drivers of that car often rude?”', '“How can I get in front again?”'], 'We tend to forget the situation when judging others.',
        '前に割りこんできた車に「失礼な人だ！」と思った。よくあるまちがいを直す問いは？', '「どんな事情なら、あんな運転になるだろう」', ['「この人の失礼さは、10点満点で何点くらいだろうか」', '「あの車に乗る人は、失礼なのだろうか」', '「どうすれば、前に出られるだろう」'], '人を見る時は、状況を見落としやすい。'],
      ['Mika bought an expensive bag she did not need. Next day she reads only good reviews of it. Why?', 'Good reviews ease the clash between act and thought', ['Bad reviews are hard to find on the internet for expensive goods', 'She wants to sell the bag at a higher price next month', 'She has forgotten that it was expensive'], 'She reduces dissonance by adding thoughts that fit the act.',
        'ミカは、要らないのに高いかばんを買った。次の日、ほめる感想ばかり読んでいる。なぜ？', '行動と考えのぶつかりが、楽になるから', ['悪い感想は、ネットでは見つけにくいから', '来月、もっと高いねだんで、そのかばんを売るつもりだから', '高かったことを、忘れてしまったから'], '行動に合う考えを足して、不協和をへらしている。'],
      ['A student fails a test. Which explanation best keeps the will to try again?', '“My way of studying did not fit this test.”', ['“I was born with a weak head for numbers.”', '“The teacher does not like me, and that will never change.”', '“It was bad luck, and nobody can do anything about luck.”'], 'The cause is changeable and under control.',
        'テストに落ちた生徒。もう1度やってみる気持ちが、いちばん残る説明は？', '「勉強のしかたが、合っていなかった」', ['「私は、生まれつき数字に弱い頭なんだ」', '「先生が私をきらっている。それは、これからも変わらない」', '「運が悪かった。運は運だ」'], '原因が変えられ、自分で動かせる。'],
      ['On the first day someone says, “The new boss is strict.” You avoid her. She sees a silent worker and gives only short orders. What happened?', 'Your belief helped to make itself true', ['The rumor was proved to be right from the start', 'You showed no reaction to the rumor', 'The boss had read your mind'], 'It is a self-fulfilling prophecy.',
        '初日に「新しい上司はきびしい」と聞き、あなたは上司をさけた。上司は、だまった部下を見て、短い指示しか出さなくなった。起きたことは？', '思いこみが、自分で自分を本当にした', ['うわさは、初めから正しかったと証明された', 'あなたは、うわさに何の反応も見せなかった', '上司が、あなたの心の中を読み取っていた'], '自己成就予言。思いこみが行動を変え、相手も変えた。'],
      ['“People in that country think in terms of ‘we,’ so Lin will put the group first.” What is the problem?', 'An average of a country is used to judge one person', ['Culture has no effect on how people see themselves', 'Lin should be asked in Lin’s own language', 'People who say “we” never think of themselves'], 'Differences within a country are large.',
        '「あの国の人は『私たち』で考える。だからリンも、集団を先にするはずだ」。問題は？', '国の平均で、1人の人を決めつけている', ['文化は、自分の見方にまったく影響しない', 'リンの国の言葉で、リンに直接聞くべきである', '「私たち」と言う人は、自分のことを考えない'], '同じ国の中でも、人による違いは大きい。']],
    xa: [
      ['A handsome speaker makes an unclear argument, yet listeners call him “logical.” What is at work?', 'The halo effect', ['The primacy effect', 'Social loafing', 'Cognitive dissonance'], 'One good point spreads to unrelated ones.',
        '見た目のよい人が、筋の通らない話をした。それでも聞いた人は「論理的だ」と言う。働いているのは？', 'ハロー効果', ['初頭効果', '社会的手抜き', '認知的不協和'], '1つのよい点が、関係のない所にまで広がる。'],
      ['Two rival teams must repair the only bridge together. Afterwards they joke with each other. What helped?', 'Working as equals toward a shared goal', ['Being told that rivalry is bad', 'Losing to each other in turn', 'Staying apart for a while'], 'Contact works best under such conditions.',
        '仲の悪い2つのチームが、1つしかない橋を一緒に直した。そのあと、冗談を言い合うようになった。役に立ったのは？', '対等な立場で、同じ目標のために働いたこと', ['争いはよくないと、教えられたこと', 'かわるがわる、相手に負けたこと', 'しばらくの間、はなれていたこと'], 'こういう条件で知り合うと、偏見がへりやすい。']],
    f: { b: 'We judge others by character and ourselves by situation, and we bend thoughts to fit our acts.', bj: '人のことは性格で、自分のことは状況で説明しがち。そして、行動に合うように考えを曲げる。',
      s: ['Ask about the situation.', 'Dissonance bends thoughts.', 'A country’s average is not a person.'], sj: ['状況を聞いてみる。', '不協和は、考えを曲げる。', '国の平均は、1人の人ではない。'],
      k: ['Attribution', 'Halo effect', 'Cognitive dissonance'], kj: ['帰属', 'ハロー効果', '認知的不協和'],
      pre: ['A stranger does not return your greeting. What do we usually think first?', ['“What an unfriendly person”', '“Perhaps bad news came today”', '“Perhaps I spoke too quietly”'], 'The first. We look at character before the situation.', 0],
      prej: ['あいさつを返さない人がいた。初めに思いやすいのは？', ['「感じの悪い人だ」', '「悪い知らせがあったのかも」', '「声が小さかったのかも」'], '1つ目。状況より先に、性格を見る。', 0],
      tr: 'Write about someone who annoyed you. Add two situations that could explain it.', trj: '腹の立った相手のことを書き、そうなりそうな事情を2つ足す。',
      tm: 'He did not answer my message. He may be driving, or he may be thinking about how to answer.', tmj: '返事が来ない。運転中かもしれない。どう答えるか、考えているのかもしれない。',
      now: ['A ten-second clip shows an act and hides the situation.', 'Before sharing, ask what came before it.'], nowj: ['10秒の動画は、行動を見せ、状況をかくす。', '広める前に「この前に、何があった？」と考えよう。'] },
    refs: ['Ross, L. (1977). The intuitive psychologist and his shortcomings. Advances in Experimental Social Psychology, 10, 173–220. doi:10.1016/S0065-2601(08)60357-3', 'Festinger, L., & Carlsmith, J. M. (1959). Cognitive consequences of forced compliance. Journal of Abnormal and Social Psychology, 58, 203–210. doi:10.1037/h0041593', 'Vaidis, D. C., et al. (2024). A multilab replication of the induced-compliance paradigm of cognitive dissonance. Advances in Methods and Practices in Psychological Science, 7. doi:10.1177/25152459231213375', 'Jussim, L., & Harber, K. D. (2005). Teacher expectations and self-fulfilling prophecies. Personality and Social Psychology Review, 9, 131–155. doi:10.1207/s15327957pspr0902_3', 'Oswald, F. L., et al. (2013). Predicting ethnic and racial discrimination. Journal of Personality and Social Psychology, 105, 171–192. doi:10.1037/a0032734', 'Pettigrew, T. F., & Tropp, L. R. (2006). A meta-analytic test of intergroup contact theory. Journal of Personality and Social Psychology, 90, 751–783. doi:10.1037/0022-3514.90.5.751', 'Markus, H. R., & Kitayama, S. (1991). Culture and the self. Psychological Review, 98, 224–253. doi:10.1037/0033-295X.98.2.224'] });

  // ---- 11. ストレスとは ----
  L(11, { ic: '⛈️', t: ['重荷は、どこで重くなる？：ストレスのしくみ', 'Where does a burden become heavy? How stress works'],
    hk: ['The same exam: one student cannot sleep, another looks forward to it. Where is the stress?', '同じ試験で、眠れない人と、楽しみにする人がいる。ストレスは、どこにある？'],
    bd: `# Three pictures of stress
> Cannon: a threat sets off “fight or flight.” Heart and breathing speed up
> Selye: whatever the burden is, the body goes through alarm, resistance and exhaustion
> Lazarus: stress arises between the person and the event
Lazarus stressed appraisal.
- Primary appraisal: “Does this threaten something I care about?”
- Secondary appraisal: “Can I deal with it?”
? The exam matters to both students. One thinks “I know how to prepare.” Which appraisal differs? ｜ The second. The threat is the same, and the means are not.
# Where it comes from
> Frustration: the way to a goal is blocked
> Conflict: two wishes cannot both be met
> Pressure: demands from others or from oneself
> Lack: missing rest, money, company or useful work
Small daily hassles add up as well as great events.
# What it does
Short stress can help us act. When it goes on without rest, sleep, mood, attention and the body suffer. In one study 394 healthy volunteers were given drops with a cold virus. Those who reported more stress caught colds more often.
! “Type A people get heart attacks” is an old and shaky claim. Early results were not repeated well, and tobacco companies had paid for much of the research.`,
    bdj: `# ストレスの3つの見方
> キャノン：危険に出会うと「闘うか、逃げるか」の体になる。心臓と呼吸が速くなる
> セリエ：どんな重荷でも、体は警告、抵抗、疲れきり、の3つの時期を通る
> ラザルス：ストレスは、人と出来事の「間」で生まれる
ラザルスが大事にしたのは、評価（受け止め方）です。
- 一次評価：「これは、私の大事なものをおびやかす？」
- 二次評価：「私は、これに対処できる？」
? 試験は、2人のどちらにも大事。1人は「準備のしかたを知っている」と思う。違うのは？ ｜ 二次評価。おびやかされ方は同じで、使える手だてが違う。
# どこから来るか
> 欲求不満：目標への道がふさがれている
> 葛藤：2つの願いを、両方はかなえられない
> 圧力：人から、または自分からの「〜しなければ」
> 不足：休み、お金、話し相手、役に立てる仕事が足りない
大きな出来事だけでなく、毎日の小さないらいらも積もります。
# 何が起こるか
短いストレスは、動く助けになります。休みなく続くと、眠り、気分、集中、体がくずれていきます。ある研究では、健康な394人の鼻に、かぜのウイルスの入った液をたらしました。ストレスが強いと答えた人ほど、多くかぜをひきました。
! 「せっかちな性格（タイプA）は心臓病になる」は、古くてあやしい説です。初めの結果はうまく再現されず、研究の多くに、たばこ会社がお金を出していました。`,
    m: [['Two routes in the body', 'The fast route: the sympathetic nerves and the inner part of the adrenal gland release adrenaline within seconds. The slower route: the hypothalamus, the pituitary and the outer adrenal gland release cortisol over minutes. Both help for a while. Problems come when they are rarely switched off.'],
      ['Selye, updated', 'Selye thought that the body’s answer is always the same. Later work shows that it differs by kind of stress and by person. His lasting idea is that resistance has a cost.'],
      ['Kinds of conflict', 'Two good things (approach–approach), two bad things (avoidance–avoidance), or one thing that is both (approach–avoidance), such as a well-paid job far from home. The last kind makes us go back and forth.'],
      ['Signs to notice', 'Body: headache, stomach trouble, tiredness. Mind: worry, irritation, guilt, poor concentration. Acts: sleeping too little or too much, drinking more, staying away from people. If they last for weeks, ask for help; they can also be signs of an illness.']],
    mj: [['体の中の、2つの道', '速い道では、交感神経と副腎の内側（髄質）が、数秒でアドレナリンを出します。遅い道では、視床下部、下垂体、副腎の外側（皮質）がつながり、数分かけてコルチゾールを出します。どちらも、しばらくは役に立ちます。こまるのは、切れる時がほとんどない場合です。'],
      ['セリエの考えの、今', 'セリエは、体の反応はいつも同じだと考えました。のちの研究では、ストレスの種類や人によって違うと分かりました。残ったのは「がまんには、費用がかかる」という考えです。'],
      ['葛藤の種類', 'よいもの2つで迷う（接近・接近）、いやなもの2つで迷う（回避・回避）、1つのものによい面といやな面がある（接近・回避）。家から遠いが給料のよい仕事は、3つ目です。3つ目では、行ったり来たりしやすくなります。'],
      ['気づきたいサイン', '体：頭痛、おなかの不調、疲れ。心：心配、いらいら、自分を責める、集中できない。行動：眠れない、眠りすぎる、お酒がふえる、人をさける。何週間も続く時は、相談しましょう。病気のサインのこともあります。']],
    qa: [
      ['Two employees are told to give a talk in English. Both find it important. Aya has done it often; Dan never has. Where does their stress differ most?', 'In the judgment of whether they can cope', ['In whether the talk matters to them', 'In the number of listeners', 'In the kind of hormone that a talk produces'], 'Primary appraisal is similar, and secondary appraisal is not.',
        '2人の社員が、英語での発表をたのまれた。どちらにも大事な発表。アヤは何度も経験があり、ダンは初めて。ストレスがいちばん違うのは？', '自分に対処できるか、という見こみ', ['発表が、自分にとって大事かどうか', '聞きに来る人の数', '発表の時に体から出る、ホルモンの種類'], '一次評価は近く、二次評価が違う。'],
      ['A nurse worked without a day off for months. At first she was tense but managed. Now she is worn out and often ill. Which idea fits?', 'Resistance costs energy and ends in exhaustion', ['Fight or flight lasts only a few seconds and then ends', 'A conflict between two good things makes people ill', 'Primary appraisal has stopped'], 'This follows Selye’s three stages.',
        '看護師が、何か月も休みなしで働いた。初めは気を張ってこなしていたが、今は疲れきり、よく体をこわす。合う考えは？', 'がまんには力が要り、やがて疲れきる', ['「闘うか、逃げるか」の反応は、数秒もすればかならず終わる', 'よいもの2つの間で、迷っている', '一次評価が、止まっている'], 'セリエの、警告・抵抗・疲れきりの流れ。'],
      ['A dream job has come, but in a town far from your family. You say yes at night and no in the morning. What is this?', 'Approach–avoidance conflict', ['Avoidance–avoidance conflict', 'Approach–approach conflict', 'Pressure from other people'], 'One choice has both a pull and a push.',
        '夢だった仕事の話が来た。でも、家族から遠い町だ。夜には「行く」、朝には「やめる」と思う。これは？', '接近・回避の葛藤', ['回避・回避の葛藤', '接近・接近の葛藤', 'まわりの人からの圧力'], '1つの選択に、引かれる面とさけたい面がある。'],
      ['A magazine says, “Hurried people die of heart disease; science has proved it.” What should make you careful?', 'Later results were weak, and sellers of cigarettes paid for studies', ['Hurried people do not go to hospitals, so nobody can count them', 'Heart disease has no causes', 'Magazines may not write about medicine'], 'Who paid and whether it was repeated both matter.',
        '雑誌に「せっかちな人は心臓病で死ぬ。科学が証明した」とある。注意したほうがよい理由は？', 'のちの結果は弱く、たばこ会社が研究にお金を出した', ['せっかちな人は病院に行かないので、だれにも数えることができないから', '心臓病には、原因がないから', '雑誌は、医学のことを書けないから'], 'だれがお金を出したか、くり返しても同じかを見る。'],
      ['In the cold-virus study, why did the researchers give the virus to everyone themselves?', 'So that stress, not contact with the virus, could explain the difference', ['So that everyone would surely become ill at the same time', 'To cure colds more quickly', 'Because people under strong stress refuse to leave their homes and cannot be tested'], 'Otherwise stressed people might simply have met more viruses.',
        'かぜの研究で、研究者が全員に自分たちでウイルスを与えたのは、なぜ？', 'ウイルスに出会う機会の差を、なくすため', ['全員が、同じ時に必ずかぜをひくようにするため', 'かぜを、早く治すため', 'ストレスの強い人は、外に出たがらないため'], 'そうしないと、ストレスの強い人が多くのウイルスに出会っただけかもしれない。']],
    xa: [
      ['“Losing my wallet, a broken lift, a rude mail: each is small, so I should not be tired.” What is a better view?', 'Small hassles add up', ['Small things cannot cause stress', 'Only death and divorce count', 'Being tired shows a weak character'], 'The total load matters.',
        '「さいふをなくした。エレベーターが故障した。いやなメールが来た。どれも小さいのに、疲れるなんておかしい」。よりよい見方は？', '小さなことも、積もると重くなる', ['小さなことは、ストレスにならない', '死別や離婚でなければ、ストレスとは呼ばない', '疲れるのは、性格が弱い証拠だ'], '大事なのは、合計の重さ。'],
      ['Before a match your heart pounds. You think, “My body is getting ready.” What did you change?', 'The appraisal, not the event', ['The match itself', 'The number of heartbeats at once', 'The strength of the opponent'], 'The same signs can be read as threat or as readiness.',
        '試合の前に、心臓がどきどきする。「体が準備をしているんだ」と考えた。変わったのは？', '出来事ではなく、受け止め方', ['試合そのもの', '心臓の打つ回数が、すぐに半分になった', '相手の強さ'], '同じ体の変化でも、「危ない」とも「準備」とも読める。']],
    f: { b: 'Stress grows between the event and the person: Does it threaten me? Can I cope?', bj: 'ストレスは、出来事と人の間で育つ。「おびやかす？」「対処できる？」',
      s: ['Alarm, resistance, exhaustion.', 'Two appraisals.', 'Short helps, endless harms.'], sj: ['警告、抵抗、疲れきり。', '2つの評価。', '短ければ助け、終わらなければ害。'],
      k: ['Primary appraisal', 'Secondary appraisal', 'Conflict'], kj: ['一次評価', '二次評価', '葛藤'],
      pre: ['Is stress always bad?', ['Yes, always', 'No, a short burst can help', 'It has no effect'], 'No. A short burst can help us act.', 1],
      prej: ['ストレスは、いつも悪いもの？', ['いつも悪い', '短ければ、助けになることもある', '何の影響もない'], '短ければ、動く助けになる。', 1],
      tr: 'Choose a worry. Answer the two questions: What does it threaten? What could I do?', trj: '心配ごとを1つ選び、2つの問いに答える。何がおびやかされる？ 何ができる？',
      tm: 'The interview threatens my hope for the job. I can practice three answers tonight.', tmj: '面接。その仕事につきたいという願いがおびやかされる。今夜、答えを3つ練習できる。',
      now: ['Phones bring work into the bedroom.', 'Choose one hour when the alarm system can switch off.'], nowj: ['スマホは、仕事を寝る部屋まで運んでくる。', '体の警報を切れる時間を、1時間決めよう。'] },
    refs: ['Cohen, S., Tyrrell, D. A. J., & Smith, A. P. (1991). Psychological stress and susceptibility to the common cold. New England Journal of Medicine, 325, 606–612. doi:10.1056/NEJM199108293250903', 'Selye, H. (1936). A syndrome produced by diverse nocuous agents. Nature, 138, 32. doi:10.1038/138032a0', 'Lazarus, R. S., & Folkman, S. (1984). Stress, Appraisal, and Coping. Springer.', 'Petticrew, M. P., Lee, K., & McKee, M. (2012). Type A behavior pattern and coronary heart disease: Philip Morris’s “crown jewel.” American Journal of Public Health, 102, 2018–2025. doi:10.2105/AJPH.2012.300816'] });

  // ---- 12. ストレスに対処する ----
  L(12, { ic: '☂️', t: ['変えられること、変えられないこと：対処と回復', 'What you can change and what you cannot: coping'],
    hk: ['Should you fix the problem or calm yourself first?', '問題を片づけるのが先？ 自分を落ち着かせるのが先？'],
    bd: `# Two directions of coping
- Problem-focused coping: change the situation. Plan, ask, learn, refuse
- Emotion-focused coping: change the feeling. Rest, talk, see it in another way
Neither is better in every case. When you can change the thing, work on it. When you cannot, look after your feelings.
? Your flight is canceled by a typhoon. Shouting at the staff or finding a hotel and a good book? ｜ The second. The weather cannot be changed, but the night can.
Avoiding helps for a moment. Used always, it lets the problem grow.
# What protects people
> People: across 148 studies, those with stronger social ties were more likely to survive during the study period
> Hardiness: commitment, a sense of control, and seeing change as a challenge
> Positive emotions: they widen what we notice and help us build skills and friendships
# Calming the body
Exercise, slow breathing, tensing and releasing muscles (progressive relaxation), and mindfulness, which means noticing the present moment without judging it as good or bad. These often reduce stress somewhat. They do not remove its cause.
! “Think positive and anything heals” is not science. And if work is too much, relaxation should not replace changing the work. The person is not always what needs fixing.`,
    bdj: `# 対処の、2つの向き
- 問題焦点型の対処：状況を変える。計画する、たのむ、調べる、断る
- 情動焦点型の対処：気持ちのほうを整える。休む、話す、見方を変える
いつでもこちらがよい、というものはありません。変えられることなら、取りかかる。変えられないことなら、気持ちをいたわります。
? 台風で飛行機が飛ばない。係の人にどなる？ それとも、宿と本をさがす？ ｜ 宿と本。天気は変えられないが、今夜の過ごし方は変えられる。
さけることは、その時は楽です。いつもさけていると、問題が大きくなります。
# 人を守るもの
> 人とのつながり：148の研究をまとめると、つながりの強い人のほうが、調べた期間を生きのびる見こみが高かった
> ハーディネス：打ちこむこと、自分で動かせるという感覚、変化を挑戦と見ること
> 明るい感情：気づく範囲を広げ、力や友だちをふやす助けになる
# 体をしずめる
運動、ゆっくりした呼吸、筋肉に力を入れてからゆるめる方法（漸進的筋弛緩法）、マインドフルネス（今のことに、よい悪いを決めずに気づくこと）。どれも、ストレスをいくらか軽くすることが多い方法です。原因をなくすものではありません。
! 「前向きに考えれば何でも治る」は、科学ではありません。また、仕事が多すぎる時は、リラックスで済ませず、仕事のほうを変えます。直すのは、いつも本人とは限りません。`,
    m: [['Hardiness, with care', 'Kobasa compared managers who fell ill under stress with those who did not. A later analysis of many studies found that hardiness goes together with better health and coping. Most of the data show links at one time, so we cannot be sure what causes what.'],
      ['Is willpower a battery?', 'It was said that self-control runs out like a battery. When 23 laboratories repeated the main test in 2016, the effect was close to zero. Habits and surroundings, such as leaving the phone in another room, are a surer help than relying on willpower.'],
      ['Speaking up', 'Say what happened, how you feel and what you ask for: “The meeting moved three times this week. I am worried about my deadline. Could we fix the day?” This changes the situation without attacking the person.'],
      ['Positive psychology', 'Around 2000, Seligman and others called for research on strengths, meaning and good institutions, not only on illness. The topic is useful, but some popular claims went ahead of the evidence. Good conditions of life matter, too, not just attitude.'],
      ['Helping others', 'People who volunteer often report better health. Part of this may be because healthy people can volunteer more. Help that you choose freely and that does not wear you out is the kind worth trying.']],
    mj: [['ハーディネスは、注意して', 'コバサは、強いストレスの中で病気になった管理職と、ならなかった管理職を比べました。のちに多くの研究をまとめると、ハーディネスは、よい健康や対処と一緒に見られました。ただ、多くは1度に調べたつながりなので、どちらが原因かは、はっきりしません。'],
      ['意志の力は、電池？', '「自制心は、使うと電池のようにへる」と言われてきました。2016年に23の研究室が中心の実験をくり返すと、効果はほぼゼロでした。スマホを別の部屋に置くなど、習慣と環境を変えるほうが、意志に頼るより確かです。'],
      ['伝え方', '起きたこと、気持ち、お願いを言います。「会議の日が、今週3回変わりました。締め切りが心配です。日を決めてもらえますか」。相手を責めずに、状況を変える言い方です。'],
      ['ポジティブ心理学', '2000年ごろ、セリグマンたちは、病気だけでなく、強みや意味、よい組織も研究しようと呼びかけました。役に立つテーマですが、証拠より先に進んだ宣伝もありました。心の持ち方だけでなく、暮らしの条件も大切です。'],
      ['人を助けること', 'ボランティアをする人は、健康だと答えることが多くあります。健康な人ほどボランティアができる、という面もあるでしょう。ためすなら、自分で選び、自分がすりへらない助け方がよいでしょう。']],
    qa: [
      ['Ryo has too many tasks for this week. Which is problem-focused coping?', 'Asking his boss which task can wait', ['Taking a hot bath and going to bed early tonight', 'Telling himself that others have it worse', 'Watching films until midnight to forget'], 'It changes the load itself.',
        'リョウは、今週の仕事が多すぎる。問題焦点型の対処は？', 'どの仕事を後にできるか、上司に聞く', ['熱いお風呂にゆっくり入って、今夜は早めに寝ることにする', '「もっと大変な人もいる」と思うようにする', '忘れるために、夜中まで映画を見る'], '重荷そのものを変えている。'],
      ['Hiro’s grandfather has died. Friends say, “Make a plan and solve it!” What fits better?', 'Time, tears and people to talk with', ['A list of steps with a deadline for each one', 'Avoiding every memory of him from now on', 'Proof that sadness is useless'], 'The loss cannot be changed, so care for the feeling comes first.',
        'ヒロの祖父が亡くなった。友だちが「計画を立てて解決しよう！」と言う。もっと合うのは？', '時間と、涙と、話せる相手', ['1つ1つに締め切りをつけた、することの一覧', 'これからは、祖父の思い出をすべてさけること', '悲しみは役に立たないという証明'], '別れは変えられない。まず気持ちをいたわる。'],
      ['A company has people work until 11 p.m. and offers a free breathing class. What is the main criticism?', 'It treats the workers and leaves the cause as it is', ['Breathing has no effect on the heart, the muscles or the mood', 'The class should cost money so that people take it seriously', 'Workers should breathe at home'], 'The workload is what needs to change.',
        '毎晩11時まで働かせる会社が、無料の呼吸教室を開いた。いちばんの批判は？', '人のほうを直して、原因をそのままにしている', ['呼吸は、体に何の影響も与えない', '本気で取り組んでもらうために、教室はお金を取って開くべきだ', '呼吸は、家ですればよい'], '変えるべきなのは、仕事の量。'],
      ['Studies find that people with strong ties live longer. Someone says, “So friends alone make you live long.” What should we add?', 'Healthy people may also find it easier to keep friends', ['Friends have nothing to do with health', 'The studies asked too few people to say anything', 'Family is what counts as a tie, not friends'], 'The link is strong, but part of it may run the other way.',
        '「つながりの強い人は長生きする」という研究から、「友だちさえいれば長生きできる」と言う人がいる。足したいことは？', '健康な人ほど、友だちづきあいを続けやすい面もある', ['友だちは、健康とは何の関係もない', '調べた人の数が少なすぎるので、この研究からは何も言うことができない', 'つながりと呼べるのは、家族である'], 'つながりは強いが、一部は逆向きかもしれない。'],
      ['You want to stop looking at your phone while studying. Which plan is surest according to recent research?', 'Leave the phone in another room', ['Train your willpower by looking at the phone without touching it', 'Promise yourself to be a stronger person', 'Save up willpower by resting all morning'], 'Changing the surroundings beats relying on willpower.',
        '勉強中に、スマホを見るのをやめたい。最近の研究から、いちばん確かな計画は？', 'スマホを、別の部屋に置く', ['スマホを机に置いたまま、さわらずにがまんして意志をきたえる', '「もっと強い人になる」と自分に約束する', '午前中ずっと休んで、意志の力をためておく'], '意志に頼るより、環境を変えるほうが確か。']],
    xa: [
      ['You notice “My shoulders are tight, and I am thinking about tomorrow,” and return to your breath without scolding yourself. What is this?', 'Mindfulness', ['Avoidance coping', 'Positive thinking', 'Progressive relaxation'], 'It is noticing without judging, not chasing the thought away.',
        '「肩がかたい。明日のことを考えているな」と気づき、自分を責めずに呼吸へもどる。これは？', 'マインドフルネス', ['さける対処', '前向きに考えること', '漸進的筋弛緩法'], '追いはらうのでなく、よい悪いを決めずに気づく。'],
      ['Which message changes the situation without attacking?', '“The noise after ten keeps me awake. Could you use headphones?”', ['“You are the worst neighbor in the world.”', '“It is fine. Please do not mind me. I can sleep in the daytime.”', '“Everyone in the building hates you.”'], 'It gives the fact, the effect and the request.',
        '隣の部屋の夜おそい音で、眠れない。相手を責めずに、状況を変える言い方は？', '「10時すぎの音で眠れません。イヤホンを使ってもらえますか」', ['「あなたは、世界でいちばん迷惑な隣の人です」', '「大丈夫です。私のことは、どうか気にしないでください」', '「この建物の人は、みんなあなたがきらいです」'], '起きたこと、困っていること、お願いを伝えている。']],
    f: { b: 'Change what you can, care for yourself where you cannot, and do not do it alone.', bj: '変えられることは変え、変えられない所では自分をいたわる。1人でしない。',
      s: ['Problem or emotion?', 'Ties protect.', 'Sometimes the work must change, not you.'], sj: ['問題のほうか、気持ちのほうか。', 'つながりは、人を守る。', '変えるのは、自分でなく仕事のこともある。'],
      k: ['Problem-focused coping', 'Emotion-focused coping', 'mindfulness'], kj: ['問題焦点型の対処', '情動焦点型の対処', 'マインドフルネス'],
      pre: ['Your train is stopped and you cannot leave. What helps most now?', ['Being angry at the train', 'Sending a message and breathing slowly', 'Planning how to drive the train'], 'Do the one thing you can, then calm yourself.', 1],
      prej: ['電車が止まり、降りられない。今、いちばん役に立つのは？', ['電車に腹を立てる', '連絡を1本入れ、ゆっくり息をする', '運転のしかたを考える'], 'できることを1つして、あとは自分をしずめる。', 1],
      tr: 'Draw two columns: “can change” and “cannot change.” Put this week’s worries into them.', trj: '「変えられる」と「変えられない」の2つの欄を作り、今週の心配を分けて入れる。',
      tm: 'Can: starting the report today. Cannot: whether the teacher likes it. I will do the first one now.', tmj: '変えられる：今日、レポートを始めること。変えられない：先生が気に入るか。まず1つ目をする。',
      now: ['Apps sell calm by the month.', 'Free helps first: sleep, a walk, a friend, a smaller load.'], nowj: ['「落ち着き」を月ごとに売るアプリがある。', 'まずは無料のものから。眠り、散歩、友だち、荷物をへらすこと。'] },
    refs: ['Holt-Lunstad, J., Smith, T. B., & Layton, J. B. (2010). Social relationships and mortality risk. PLoS Medicine, 7, e1000316. doi:10.1371/journal.pmed.1000316', 'Eschleman, K. J., Bowling, N. A., & Alarcon, G. M. (2010). A meta-analytic examination of hardiness. International Journal of Stress Management, 17, 277–307. doi:10.1037/a0020476', 'Khoury, B., et al. (2013). Mindfulness-based therapy: A comprehensive meta-analysis. Clinical Psychology Review, 33, 763–771. doi:10.1016/j.cpr.2013.05.005', 'Hagger, M. S., et al. (2016). A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science, 11, 546–573. doi:10.1177/1745691616652873', 'Fredrickson, B. L. (2001). The role of positive emotions in positive psychology. American Psychologist, 56, 218–226. doi:10.1037/0003-066X.56.3.218'] });

  // ---- 13. 仕事 ----
  L(13, { ic: '🏢', t: ['だれを選び、どう動かす？：仕事の心理学', 'Whom to choose and how to lead: work psychology'],
    hk: ['After five minutes of pleasant talk, the interviewer says, “I can tell.” Can they?', '5分楽しく話して「この人だ、と分かった」と言う面接官。本当に分かる？'],
    bd: `# Choosing people
A free chat feels informative, but it favors people who are like us. A structured interview works better: every applicant gets the same job-related questions, and answers are scored by the same rules. In a large review in 2022 it came out as the best single predictor of job performance. Still, no method is close to perfect.
- Selection: deciding whom to hire
- Placement: deciding which job suits a person
# Leading
> Traits: some qualities help, but no list fits every leader
> Behavior: giving clear structure and caring for people can both be learned
> Situation: beginners need direction; experts need freedom
> Transformational: giving meaning and a vision. Transactional: reward for results
? A new worker does not know the machine. Which helps first, “Decide for yourself” or “Do these three steps”? ｜ The three steps. Freedom comes later.
Many studies find that both vision and fair reward go with good results. Leaving people alone goes with poor ones.
# Being satisfied, being safe
A job that uses several skills, matters to others, allows choice and gives feedback tends to satisfy. Satisfied people work somewhat better, but the link is moderate.
Safety training works best when people practice with their hands.
! Accidents are seldom just “careless people.” Look also at tools, time pressure and how easy it is to say “Stop.”`,
    bdj: `# 人を選ぶ
自由なおしゃべりは「よく分かった」と感じさせますが、自分に似た人をよく見せます。もっとよいのは構造化面接です。全員に、仕事に関わる同じ質問をし、同じ基準で点をつけます。2022年の大きなまとめでは、仕事の出来を当てる方法の中で、1つだけならいちばんよいものでした。それでも、完全に当たる方法はありません。
- 選抜：だれを採るかを決める
- 配置：その人に合う仕事を決める
# 率いる
よいリーダーとは、どんな人でしょう。研究者は、いくつもの面から調べてきました。
> 特性：役に立つ性質はあるが、どんなリーダーにも合う一覧はない
> 行動：はっきり示すことも、人を気づかうことも、学べる
> 状況：初心者には指示を、慣れた人には自由を
> 変革型：意味と将来の姿を示す。取引型：成果にほうびを出す
? 新人は、機械の使い方を知らない。先に役立つのは「自分で決めて」？「この3つの順に」？ ｜ 「この3つの順に」。自由は、そのあと。
多くの研究で、将来の姿を示すことも、公平なほうびも、よい結果と一緒に見られました。ほったらかしは、悪い結果と一緒に見られました。
# 満足と、安全
いろいろな力を使い、人の役に立ち、自分で決められ、結果が分かる仕事は、満足につながりやすいものです。満足している人は、少しよく働きますが、つながりは中くらいです。安全の訓練は、手を動かして練習するほど効きます。
! 事故を「不注意な人」だけのせいにはできません。道具、急がせ方、「止めて」と言いやすいかも見ます。`,
    m: [['Is a test worth its cost?', 'A selection method is useful when it is valid, when there are many more applicants than places, and when a poor choice is costly. It must also be fair: a method can predict well and still close the door to some groups more than to others.'],
      ['Leadership theories in short', 'Lewin’s team compared authoritarian, democratic and laissez-faire leaders. Researchers in Ohio spoke of structure and consideration. Fiedler matched style with situation. House asked how a leader can clear the path to a goal. Hersey and Blanchard’s model of changing style with maturity is popular in training, but its evidence is thin.'],
      ['Two kinds of factors?', 'Herzberg said that pay and conditions only prevent dissatisfaction, while achievement and growth create satisfaction. His method, asking people to recall good and bad times, may itself have produced this split, since we credit ourselves for good times and blame conditions for bad ones.'],
      ['Fairness', 'Equity theory says that we compare what we give and get with what others give and get. Even good pay can hurt when a colleague receives more for the same work.'],
      ['Ethics of leading', 'We can ask about results (did it help most people?), about duties (were promises kept?), or about character (is this an honest person?). A leader who gets results by fear fails two of the three.']],
    mj: [['検査は、費用に合う？', '選ぶ方法が役に立つのは、よく当たり、採用する人数より応募者がずっと多く、選びまちがいの損が大きい時です。公平かどうかも見ます。よく当たる方法でも、ある集団の人にだけ、とびらを閉ざすことがあるからです。'],
      ['リーダーの理論を、短く', 'レヴィンたちは、専制型、民主型、放任型を比べました。オハイオの研究者は「構造づくり」と「配慮」を分けました。フィードラーは、型と状況の相性を考えました。ハウスは、目標までの道をどう通りやすくするかを考えました。ハーシーとブランチャードの、相手の成熟に合わせて型を変えるモデルは、研修で人気がありますが、証拠は多くありません。'],
      ['2種類の要因？', 'ハーズバーグは、給料や条件は不満を防ぐだけで、満足を生むのは達成や成長だと言いました。ただ、よかった時と悪かった時を思い出してもらう調べ方そのものが、この分かれ方を作ったのかもしれません。人は、よい時は自分の力、悪い時は条件のせいにしがちだからです。'],
      ['公平さ', '衡平理論では、人は「出したものと、受け取ったもの」を、ほかの人と比べます。よい給料でも、同じ仕事の同僚がもっともらっていれば、つらくなります。'],
      ['率いることの倫理', '結果を問う（多くの人の役に立ったか）、義務を問う（約束を守ったか）、人柄を問う（正直な人か）、の3つの見方があります。こわがらせて結果を出すリーダーは、3つのうち2つで落第です。']],
    qa: [
      ['Two interviewers often disagree about applicants. Which change will help most?', 'Ask everyone the same job questions and score by set rules', ['Let each interviewer talk freely for a longer time', 'Choose the person whom both interviewers would like as a friend', 'Ask about hobbies first'], 'Structure makes judgments comparable.',
        '2人の面接官の意見が、いつも合わない。いちばん役に立つ変え方は？', '全員に仕事の同じ質問をし、決めた基準で点をつける', ['それぞれの面接官が、もっと長い時間、自由に話せるようにする', '2人とも「友だちになりたい」と思える人を選ぶ', '初めに、趣味について聞く'], '形をそろえると、比べられる判断になる。'],
      ['An expert team knows its work well. The new manager gives them steps for every hour. Results fall. Why?', 'The style did not fit skilled people', ['Clear steps are bad for every worker in every job', 'The team was not paid for each step', 'Experts do not need any goal'], 'Those who know the work need room more than direction.',
        '仕事をよく知るベテランのチームに、新しい課長が1時間ごとの手順を決めた。成績は落ちた。なぜ？', '慣れた人には、合わない率い方だった', ['はっきりした手順は、どんな仕事のどんな人にも悪いものだから', '手順ごとに、お金を払わなかったから', 'ベテランには、目標が要らないから'], '仕事を知っている人には、指示より余地が要る。'],
      ['“Happy workers are twice as productive!” says a poster. What does the research support?', 'A moderate link between satisfaction and performance', ['No link at all between feelings and work', 'Exactly the claim on the poster', 'Unhappy workers work better'], 'The link is real, but far from “twice.”',
        'ポスターに「幸せな社員は、2倍働く！」とある。研究から言えることは？', '満足と仕事の出来には、中くらいのつながりがある', ['気持ちと仕事には、まったく何のつながりもない', 'ポスターに書いてあるとおりである', '不満のある人のほうが、よく働く'], 'つながりはあるが、「2倍」とは言えない。'],
      ['Workers must learn to use a fire extinguisher. Which training is most likely to work?', 'Each person puts out a small fire under guidance', ['Everyone hears a detailed two-hour lecture about fire', 'A poster is hung next to the extinguisher', 'All sign a paper saying that they will be careful'], 'The more active the training, the more it helps.',
        '社員に、消火器の使い方を覚えてほしい。いちばん効きそうな訓練は？', '指導を受けながら、1人ずつ小さな火を消す', ['火事について、2時間のくわしい話を全員で聞く', '消火器の横に、使い方のポスターをはる', '「気をつけます」という紙に、全員が名前を書く'], '自分で動く訓練ほど、効果が大きい。'],
      ['A worker was hurt while hurrying with a broken guard on the machine. The report says “carelessness.” What should be asked next?', 'Why was the guard broken, and who set the pace?', ['Which punishment will make him careful?', 'Is he a careless type of person at home as well?', 'How can we hire people who are never hurt?'], 'Conditions produce accidents along with people.',
        '安全カバーのこわれた機械で、急いで作業した人がけがをした。報告書には「不注意」とある。次に聞くべきことは？', 'カバーはなぜこわれたままで、だれが急がせたのか', ['どんな罰を与えれば、もっと注意深くなるか', '家でも不注意な人なのかどうかを、家族に聞けるか', 'けがをしない人を、どうすれば雇えるか'], '事故は、人だけでなく条件からも生まれる。']],
    xa: [
      ['Mei was happy with her pay until she learned that a colleague earns more for the same work. Which idea explains it?', 'We compare our share with that of others', ['Pay never affects anybody', 'Vision matters more than pay', 'Her job uses too many different skills at once'], 'This is equity.',
        'メイは給料に満足していた。同じ仕事の同僚のほうが高いと知るまでは。説明できる考えは？', '人は、自分の受け取り分を人と比べる', ['給料は、人の気持ちに影響しない', '将来の姿のほうが、給料より大事である', '仕事で使う力の種類が、多すぎる'], '衡平（公平さ）の考え。'],
      ['A cleaner in a hospital hears from a doctor, “Fewer infections this month, thanks to you.” What did the doctor add to the job?', 'Meaning and feedback', ['More freedom to decide', 'A larger variety of skills', 'A higher rank'], 'She learns that the work matters and how it turned out.',
        '病院の掃除の人に、医師が「今月は感染がへりました。あなたのおかげです」と言った。仕事に足されたものは？', '意味と、結果の知らせ', ['自分で決める自由', '使う力の種類の多さ', 'より高い地位'], '人の役に立っていることと、その結果が分かる。']],
    f: { b: 'Judge people with the same questions, lead by the situation, and design work, not only workers.', bj: '同じ質問で人を選び、状況に合わせて率い、人だけでなく仕事のほうを設計する。',
      s: ['Structure beats a free chat.', 'Beginners: direction. Experts: room.', 'Practice for safety.'], sj: ['形をそろえた面接は、おしゃべりに勝つ。', '初心者には指示、慣れた人には余地。', '安全は、手を動かして練習する。'],
      k: ['structured interview', 'Transformational', 'Placement'], kj: ['構造化面接', '変革型', '配置'],
      pre: ['Which predicts better how well someone will work?', ['A friendly free talk', 'The same job questions for everyone', 'The first impression'], 'The same job questions, scored by the same rules.', 1],
      prej: ['仕事の出来を、よりよく当てるのは？', ['楽しい自由なおしゃべり', '全員に同じ、仕事についての質問', '第一印象'], '全員に同じ質問をし、同じ基準で点をつけること。', 1],
      tr: 'Write one interview question that every applicant for your job or club could answer with an example.', trj: '自分の仕事や部活に入りたい人みんなに聞ける、例で答えてもらう質問を1つ書く。',
      tm: '“Tell me about a time when a plan failed. What did you do next?”', tmj: '「計画がうまくいかなかった時のことを教えてください。次に、何をしましたか」',
      now: ['Software now sorts applications.', 'Ask what it was trained on and who can check it.'], nowj: ['応募の書類を、ソフトが分ける会社もある。', '「何をもとに学んだのか、だれが確かめられるのか」を聞こう。'] },
    refs: ['Sackett, P. R., et al. (2022). Revisiting meta-analytic estimates of validity in personnel selection. Journal of Applied Psychology, 107, 2040–2068. doi:10.1037/apl0000994', 'Judge, T. A., & Piccolo, R. F. (2004). Transformational and transactional leadership. Journal of Applied Psychology, 89, 755–768. doi:10.1037/0021-9010.89.5.755', 'Judge, T. A., et al. (2001). The job satisfaction–job performance relationship. Psychological Bulletin, 127, 376–407. doi:10.1037/0033-2909.127.3.376', 'Hackman, J. R., & Oldham, G. R. (1976). Motivation through the design of work. Organizational Behavior and Human Performance, 16, 250–279. doi:10.1016/0030-5073(76)90016-7', 'Burke, M. J., et al. (2006). Relative effectiveness of worker safety and health training methods. American Journal of Public Health, 96, 315–324. doi:10.2105/AJPH.2004.059840'] });

  // ---- 14. 買い物 ----
  L(14, { ic: '🛒', t: ['なぜ、それを選んだ？：買い物の心理学', 'Why did you choose that? The psychology of buying'],
    hk: ['The same wine tastes better when you are told that it is expensive. Is your tongue wrong?', '同じワインでも「高い」と聞くと、おいしく感じる。舌がまちがっている？'],
    bd: `# From the shelf to the mind
An advertisement has to pass several gates.
> Exposure: it reaches your eyes → Attention: you notice → Perception: you give it meaning → Response: you like it or not → Memory
Most stops at the second gate. And meaning depends on what you expect. In one experiment, people rated the same wine as better when they were told a higher price.
# Five steps of a decision
> Notice a need → Search → Compare → Buy → Look back
- Compensatory rule: a strong point can make up for a weak one
- Noncompensatory rule: one weak point is enough to drop it
? “If it costs over 10,000 yen, I will not even look.” Which rule? ｜ Noncompensatory. Good points cannot save it.
We do not always follow all five. For daily goods, habit chooses. Things we have seen often also feel nicer (mere exposure).
# After buying
“Was the other one better?” This unease grows when the item is expensive, cannot be returned, and the alternatives were attractive too. We then collect praise for what we chose. Companies help with thank-you notes and advice.
! More choices do not always freeze us. Pooling many experiments, the average effect was near zero. It depends on how hard they are to compare, and on whether you know what you want.`,
    bdj: `# 棚から、頭の中まで
広告は、いくつもの門を通ります。
> 接触：目に入る → 注意：気づく → 知覚：意味をつける → 反応：好き・きらい → 記憶
ほとんどは、2つ目の門で止まり、気づかれないままです。意味は、期待でも変わります。ある実験では、同じワインでも「高い」と聞かされると、よりおいしいと評価されました。
# 決めるまでの5つの段階
> 必要に気づく → さがす → 比べる → 買う → ふり返る
- 補償型の決め方：よい点が、悪い点をうめ合わせる
- 非補償型の決め方：1つ悪い点があれば、すぐ外す
? 「1万円をこえるものは、見もしない」。どちらの決め方？ ｜ 非補償型。ほかがどんなによくても、救えない。
いつも5つを通るわけではありません。毎日使う物は、比べもせず、習慣が選びます。何度も見た物は、それだけで少し好きになることもあります（単純接触効果）。
# 買ったあと
「あっちのほうが、よかったかも」。この落ち着かなさは、高い物、返せない物で、ほかの候補も魅力的だった時に強くなります。すると私たちは、選んだ物をほめる話を集め、選ばなかった物の悪い点をさがします。会社も、お礼や使い方の案内で、安心を手伝います。
! 「選択肢が多いと選べない」とは限りません。多くの実験をまとめると、平均の効果はほぼゼロでした。比べにくさや、ほしい物がはっきりしているかによって変わります。`,
    m: [['Hidden messages?', 'In 1957 a man claimed that words flashed too fast to see had made moviegoers buy popcorn and cola. He later admitted that the story was largely made up. Some laboratory studies find small effects of unseen words on people who are already thirsty, but there is no secret button for buying.'],
      ['A simple sum of attitudes', 'Fishbein’s model multiplies how important each point is by how well a product does on it, and adds up the results. It is useful to see where two people differ. Later versions add what others would think and whether we are able to act.'],
      ['Economists and psychologists', 'Economics began from a buyer who knows everything and chooses the best. Psychology added limited time, habit, feeling and the eyes of others. Today the two are often combined.'],
      ['Tricks to notice', 'A countdown that starts again, “only two left,” a very expensive item placed first so that the next looks cheap, or a trial that is easy to start and hard to stop. A simple defense is to wait one night.']],
    mj: [['かくれたメッセージ？', '1957年、ある男性が「見えないほど短く文字を映すと、映画館でポップコーンとコーラが売れた」と言いました。のちに、この話はほとんど作り話だったと認めました。もうのどがかわいている人には、見えない言葉が小さく効くという実験もあります。でも、「買わせる秘密のボタン」はありません。'],
      ['態度の足し算', 'フィッシュバインのモデルは「その点がどれだけ大事か」と「その商品がどれだけよいか」をかけ、全部を足します。2人の考えがどこで分かれるかを見るのに便利です。のちの版では、まわりの人がどう思うか、自分に実行できるかも加わりました。'],
      ['経済学と心理学', '経済学は「何でも知っていて、いちばんよい物を選ぶ人」から始まりました。心理学は、限られた時間、習慣、気持ち、人の目を加えました。今は、2つを合わせて考えることも多くあります。'],
      ['気づきたい工夫', '終わるとまた始まるカウントダウン。「残り2点」。とても高い物を先に見せ、次を安く感じさせる並べ方。始めるのは簡単で、やめるのがむずかしいお試し。いちばん簡単な守り方は、1晩待つことです。']],
    qa: [
      ['Kei wants a light laptop. One model is perfect but heavy, and Kei drops it at once. Which rule is this?', 'Noncompensatory: one weak point ends it', ['Compensatory: strong points made up for the weight of it', 'Habit: Kei bought the same one as before', 'Mere exposure: Kei had seen it often'], 'Nothing else could make up for the weight.',
        'ケイは、軽いパソコンがほしい。ほかは完全でも重い1台を、すぐに候補から外した。どの決め方？', '非補償型。1つの弱点で、すぐ外す', ['補償型。ほかのよい点が、重さをうめ合わせた', '習慣。前と同じ物を、また選んだ', '単純接触効果。何度も見て、好きになった'], 'ほかのよい点では、重さをうめ合わせられなかった。'],
      ['A cheap medicine and an expensive one contain the same thing, but people say that the expensive one works better. Which idea helps most?', 'Expectation from price changes the experience', ['The expensive one passed more gates of attention than the cheap one', 'The people are lying about how they feel, to please the maker', 'Their needs were never noticed'], 'What we expect becomes part of what we feel.',
        '中身の同じ薬なのに、高いほうが「よく効く」と言う人が多い。いちばん役に立つ考えは？', 'ねだんから来る期待が、感じ方を変える', ['高いほうの薬の広告が、注意の門を何度も通っている', '感じたことについて、うそを言っている', '自分に薬が必要だと、気づいていなかった'], '期待は、感じることの一部になる。'],
      ['After buying a car, Nana receives a letter: “A wise choice! Here are three tips.” What is the letter for?', 'Easing doubts after the purchase', ['Making her notice a need for a car', 'Helping her compare other cars again', 'Reaching people who have not seen the car yet'], 'Costly choices leave unease, and support lowers it.',
        'ナナが車を買うと、「よいお選びです！ 使い方のコツを3つ」という手紙が来た。手紙のねらいは？', '買ったあとの迷いを、軽くすること', ['車が必要だと、気づいてもらうこと', 'ほかの会社の車と、もう1度よく比べてもらうこと', 'まだ車を見たことのない人に、届けること'], '高い買い物のあとは、落ち着かなさが残る。'],
      ['A shop has 40 kinds of tea. “Cut it to six; many choices always stop people,” says a consultant. What is the best reply?', 'It depends; test it with our own customers', ['Yes, research has proved this for every shop in the world', 'No, the more kinds there are, the more people buy', 'Tea cannot be studied by psychology'], 'The average effect is near zero, and conditions matter.',
        '40種類のお茶を売る店に「6種類にへらそう。多いと、客は選べなくなる」と助言が来た。いちばんよい返事は？', '場合によるので、うちの客で試してみよう', ['そのとおり。どんな店でもそうなると、研究で証明されている', 'ちがう。多ければ多いほど、客は買う', 'お茶のことは、心理学では調べられない'], '平均の効果はほぼゼロで、条件によって変わる。'],
      ['You passed fifty ads this morning and remember one, for shoes, just as your shoes began to leak. What explains this best?', 'A need opened the gate of attention', ['The shoe ad was the only one you were exposed to', 'Memory keeps the last ad of the day', 'Shoe ads use hidden messages'], 'Attention selects what fits our present need.',
        '今朝、50の広告の前を通ったのに、覚えているのは靴の広告1つ。ちょうど、靴に穴があいたところだった。いちばんよい説明は？', '必要なものに、注意の門が開いた', ['目に入った広告は、靴のものだけだった', '記憶には、その日の最後の広告が残る', '靴の広告には、見えないメッセージがあった'], '注意は、今の必要に合うものを選ぶ。']],
    xa: [
      ['A site shows “Sale ends in 10:00.” You reload the page, and it says 10:00 again. What is the wise step?', 'Close it and decide tomorrow', ['Buy quickly before it ends', 'Reload until it reaches zero', 'Tell friends to hurry as well'], 'The hurry is made up. Waiting gives comparison a chance.',
        '「あと10:00で終了」と出るサイト。開き直すと、また10:00から始まった。かしこい行動は？', '閉じて、明日決める', ['終わる前に、急いで買う', '0になるまで、開き直しつづける', '友だちにも、急ぐように伝える'], '急がせるための作りもの。待てば、比べる時間ができる。'],
      ['Two friends rate the same phone differently: one cares about the camera, the other about the battery. What does a “sum of attitudes” show?', 'The weights differ, not the facts', ['One of them has wrong information', 'Neither of them needs a phone', 'The phone has changed between the two ratings'], 'Importance times quality, added up.',
        '同じスマホなのに、友だち2人の評価が違う。1人はカメラを、もう1人は電池を大事にしている。「態度の足し算」で分かることは？', '事実でなく、重みのつけ方が違う', ['どちらか1人が、まちがった情報を持っている', '2人とも、本当はスマホが要らない', '2人が使う間に、スマホが変わった'], '「大事さ×よさ」を足していくと、違う合計になる。']],
    f: { b: 'We buy with attention, expectation and habit, and afterwards we defend what we chose.', bj: '私たちは、注意と期待と習慣で買い、あとから、自分の選択を守る。',
      s: ['Most ads stop at attention.', 'Price changes the taste.', 'Wait one night.'], sj: ['広告の多くは、注意の門で止まる。', 'ねだんは、味まで変える。', '1晩、待ってみる。'],
      k: ['Compensatory rule', 'mere exposure', 'Noncompensatory rule'], kj: ['補償型の決め方', '単純接触効果', '非補償型の決め方'],
      pre: ['Which wine will people rate higher, if both are the same?', ['The one said to be cheap', 'The one said to be expensive', 'Neither, of course'], 'The one said to be expensive. Expectation joins the taste.', 1],
      prej: ['中身が同じ2つのワイン。高く評価されやすいのは？', ['「安い」と言われたほう', '「高い」と言われたほう', '同じに決まっている'], '「高い」と言われたほう。期待が、味に加わる。', 1],
      tr: 'Take something you bought recently. Write what you really compared, and what you told yourself afterwards.', trj: '最近買った物を1つ選び、本当に比べたことと、買ったあとで自分に言ったことを書く。',
      tm: 'Headphones. I compared only the color. Later I said, “The sound is excellent.” I had not tested it.', tmj: 'ヘッドホン。比べたのは色だけ。あとで「音がすごくよい」と言った。聴き比べてはいなかった。',
      now: ['Shops now know what you looked at last night.', 'The ad that follows you is not fate; it is a record.'], nowj: ['店は、あなたが昨夜見た物を知っている。', '追いかけてくる広告は、運命ではなく記録。'],
      pp: { q: 'Course report: choose one real scene among people (at school, at work, at home or in a shop) that surprised or troubled you. Explain it with ideas from three different lectures: at least one about the person and at least one about the situation. Then write one thing you could change in the situation, and how you would know whether it helped. Do not use real names, and do not diagnose anyone.',
        ck: ['I described one concrete scene.', 'I used three lectures, about the person and about the situation.', 'I proposed one change in the situation.', 'I wrote how I would know whether it helped.', 'No real names, and no diagnosis.'],
        a: [['Needs work', 'My coworker is lazy because he is that type of person.', 'It blames character only and gives no scene.'],
          ['Good', 'In our group report two people did nothing. Nobody could see who wrote what, so there was social loafing. I also called them lazy and forgot the situation (attribution).', 'Two ideas fit well. A third idea, a change and a check are missing.'],
          ['Excellent', 'In our group report two people did nothing. Nobody could see who wrote what (social loafing). I called them lazy and did not ask about their week (attribution). One of them later said, “I did not think I could write this” (self-efficacy). Next time each of us will write our name beside our part, and we will start with a small part that everybody can finish. I will know that it helped if all five parts arrive by the date, compared with three this time.', 'Person and situation are both used, the change follows from the ideas, and the result can be counted.']], n: [120, 260] },
      ppj: { q: '科目レポート：学校、仕事、家、店などで、人と人の間に起きた、おどろいたことや困ったことを1つ選ぶ。違う3つの講の考えで説明する（人についての考えと、状況についての考えを、どちらも1つ以上）。そのあと、状況のほうで変えられることを1つと、役に立ったかをどう確かめるかを書く。本名は書かず、だれかを診断しない。',
        ck: ['具体的な場面を1つ書いた。', '3つの講を使い、人と状況の両方を見た。', '状況を変える案を1つ書いた。', '役に立ったかの確かめ方を書いた。', '本名も、診断も書いていない。'],
        a: [['もう少し', '同僚がなまけるのは、そういう人だからだ。', '性格のせいにしているだけで、場面がない。'],
          ['よい', 'グループのレポートで、2人が何もしなかった。だれがどこを書いたか見えなかったので、社会的手抜きが起きた。私も「なまけ者だ」と決めつけ、事情を考えなかった（帰属）。', '2つの考えがよく合っている。3つ目の考え、変える案、確かめ方が足りない。'],
          ['とてもよい', 'グループのレポートで、2人が何もしなかった。だれがどこを書いたか見えなかった（社会的手抜き）。私は「なまけ者だ」と決めつけ、その週の事情を聞かなかった（帰属）。あとで1人が「自分には書けないと思った」と話した（自己効力感）。次は、自分の書いた所に名前を入れ、全員が終えられる小さな部分から始める。今回は、期日までに出たのは5つのうち3つ。次に5つそろえば、役に立ったと言える。', '人と状況の両方を見ている。変える案が考えから出ていて、結果を数えられる。']], n: [300, 650] } },
    refs: ['Plassmann, H., et al. (2008). Marketing actions can modulate neural representations of experienced pleasantness. PNAS, 105, 1050–1054. doi:10.1073/pnas.0706929105', 'Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? Journal of Consumer Research, 37, 409–425. doi:10.1086/651235', 'Zajonc, R. B. (1968). Attitudinal effects of mere exposure. Journal of Personality and Social Psychology, 9(2, Pt. 2), 1–27. doi:10.1037/h0025848', 'Karremans, J. C., Stroebe, W., & Claus, J. (2006). Beyond Vicary’s fantasies. Journal of Experimental Social Psychology, 42, 792–798. doi:10.1016/j.jesp.2005.12.002'] });

  const u = (...n) => n.map(i => ID + 'u' + i);
  const goals = [
    ['Compare main theories of personality and judge tests by reliability and validity', u(1, 2, 3), ['c']],
    ['Separate the effect of age from that of generation, and explain how people grow with others', u(4, 5), ['c']],
    ['Explain where the line of disorder is drawn, and when and how to look for help', u(6, 7, 8), ['c']],
    ['Analyze everyday behavior by both person and situation', u(9, 10), ['c']],
    ['Choose ways of coping that fit what can and cannot be changed', u(11, 12), ['c']],
    ['Apply psychology to improve work and to make wiser purchases', u(13, 14), ['c']]
  ];
  Object.assign(sj, { units, goals, finN: 28,
    desc: '「心理学概論Ⅰ」の続き。1人の心から、人と社会へ進む14講。性格の理論と検査、赤ちゃんから老年までの発達、心の不調の考え方と診断、心理療法、集団と服従、人の見方と態度、ストレスとその対処、仕事、買い物。人だけでなく状況を見る力と、古い説を今の研究で確かめる見方を学ぶ。Ⅰを受けていなくても始められる。',
    descT: 'The second half of the survey: fourteen lectures from the single mind to people and society. Theories and tests of personality, development from birth to old age, ideas of disorder and diagnosis, psychotherapy, groups and obedience, judging others and attitudes, stress and coping, work, and buying. Learn to see the situation as well as the person, and to check older claims against current research. Can be taken without Part I.' });
  Object.assign(window.LA_JA = window.LA_JA || {}, J);
  Object.assign(window.LA_JA_G = window.LA_JA_G || {}, {
    'Compare main theories of personality and judge tests by reliability and validity': '性格のおもな理論を比べ、検査を信頼性と妥当性から判断できる',
    'Separate the effect of age from that of generation, and explain how people grow with others': '年齢の影響と世代の影響を分け、人が関係の中で育つことを説明できる',
    'Explain where the line of disorder is drawn, and when and how to look for help': '心の不調の線がどう引かれるか、いつ、どう助けを求めるかを説明できる',
    'Analyze everyday behavior by both person and situation': '日常の行動を、人と状況の両方から説明できる',
    'Choose ways of coping that fit what can and cannot be changed': '変えられること、変えられないことに合う対処を選べる',
    'Apply psychology to improve work and to make wiser purchases': '心理学を使って、仕事をよくし、かしこく買い物ができる'
  });
  /* この科目の形：先に考える → この講の答え → しくみと例 → 書いてみる → まとめ（PSY 105 と同じ） */
  const LAB = { ph: ['How it works', 'しくみと例'], pre: ['Think first', '先に考える'], tr: ['Write it down', '書いてみる'] };
  Object.keys(F).forEach(k => { F[k].lab = LAB; });
  Object.assign(window.LA_FMT = window.LA_FMT || {}, F);
})();
