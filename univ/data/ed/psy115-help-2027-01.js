/* PSY 115 心理学概論Ⅱ 2027年1月版：つまずきやすい所の箱 14（2026-12-31 本人「心理学概論講座を強化して」）。形と決まりは psy105-help-2027-01.js と同じ。
   問いに出るのに本文に説明がなかった3つ（葛藤の3つの形・衡平・態度の足し算）も、ここで説明する。図は考え方を示すための形で、実験の数字ではない */
(() => {
  const ID = 'psy115', ED = '2027-01', en = {}, ja = {};
  const add = (n, at, [te, xe], [tj, xj], fig) => { en[n] = [[at, te, xe, fig ? fig(0) : '']]; ja[n] = [[at, tj, xj, fig ? fig(1) : '']]; };
  const svg = (h, alt, s) => `<svg viewBox="0 0 320 ${h}" role="img" aria-label="${alt}" font-size="12.5" fill="currentColor" font-family="inherit">${s}</svg>`;
  const tx = (x, y, s, o) => `<text x="${x}" y="${y}" ${o || 'text-anchor="middle"'}>${s}</text>`;
  const B = 'var(--sea)', L = 'var(--lamp)', G = 'var(--line)';
  const box = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f || 'none'}" stroke="${G}" stroke-width="1.5"/>`;

  add(1, 0, ['One lost match, four defenses', `Riku lost an important match. Look at what he does with the feeling.
> Repression: he cannot recall the match at all → pushed out of awareness
> Displacement: he snaps at his little brother → the target changed
> Rationalization: “The referee was bad anyway” → a reason was added
> Sublimation: he pours it into painting → turned into something society accepts
? After being scolded by a teacher, a student kicks the trash can. Which one? ｜ Displacement. The anger moved to something that cannot fight back.
! Displacement and sublimation both change where the feeling goes. If it hurts someone or something, it is displacement. If it becomes something valued, it is sublimation.`],
    ['負けた試合と、4つの防衛機制', `大事な試合に負けたリク。気持ちをどうしたかで見分けます。
> 抑圧：試合のことを、まったく思い出せない → 意識の外へ押し出した
> 置き換え：弟にきつく当たる → 相手を変えた
> 合理化：「どうせ審判が悪かった」 → 理由をつけた
> 昇華：くやしさを絵にぶつけ、作品にする → 社会で認められる形に変えた
? 先生にしかられた生徒が、ごみ箱をけった。どれ？ ｜ 置き換え。怒りが、言い返さないものに向かった。
! 置き換えと昇華は、どちらも気持ちの行き先が変わります。だれかや何かに当たるなら置き換え、価値のあるものになるなら昇華です。`]);

  const tg = (x, ps) => [38, 25, 12].map((r, i) => `<circle cx="${x}" cy="44" r="${r}" fill="${i === 2 ? 'var(--sea-soft)' : 'none'}" stroke="${B}" stroke-width="1.3"/>`).join('') + ps.map(([a, b]) => `<circle cx="${x + a}" cy="${44 + b}" r="3.6" fill="${L}" stroke="currentColor" stroke-width=".8"/>`).join('');
  add(2, 2, ['Reliable or valid? Look at the target', `The center is what you want to measure.
> Left: the shots land together and in the center → reliable and valid
> Middle: together but off-center → reliable, not valid
> Right: scattered → not reliable. A single score cannot be trusted
A test that gives a different answer each time cannot measure well. So reliability is needed for validity, but it is not enough.
? A “math test” is written in very difficult language, and the same people score low every time. What is the problem? ｜ Validity. The scores are stable, but they may be measuring reading.`],
    ['信頼性と妥当性は、的で考える', `真ん中が、本当に測りたいものです。
> 左：集まっていて、真ん中 → 信頼性も妥当性もある
> 中：集まっているが、外れている → 信頼性はあるが、妥当性がない
> 右：ばらばら → 信頼性がない。1回の点を信じられない
測るたびに答えが変わる検査では、うまく測れません。信頼性は妥当性のために必要ですが、それだけでは足りません。
? 文章がとてもむずかしい「数学のテスト」で、何度やっても同じ人の点が低い。問題は？ ｜ 妥当性。点は安定しているが、数学でなく、読む力を測っているのかもしれない。`],
    j => svg(108, j ? '3つの的' : 'Three targets', tg(54, [[-4, -3], [3, 2], [-1, 5], [5, -5]]) + tg(160, [[20, -20], [25, -15], [18, -13], [26, -22]]) + tg(266, [[-26, 10], [14, -28], [22, 20], [-8, -14]]) + tx(54, 102, j ? '両方ある' : 'both') + tx(160, 102, j ? '信頼性だけ' : 'reliable only') + tx(266, 102, j ? '信頼性がない' : 'not reliable')));

  add(3, 1, ['“I can do it” is not “I am good”', `Three words look alike. Ask what each is about.
> Self-efficacy: “I can do this task.” A 3-minute speech, for example
> Self-esteem: “I am worth something.” About the whole person
> Self-actualization: “I want to become all I can be.” About a direction in life
To raise self-efficacy, cut the task small and let the person succeed. Saying “You are wonderful” is kind, but it does not show how to do the task.
? “I like myself, but I am sure I will fail the driving test.” Which is low? ｜ Self-efficacy, for driving. Self-esteem is not low.`],
    ['「できる」と「自分が好き」は別', `似た言葉が3つあります。「何についての気持ち？」と聞くと分かれます。
> 自己効力感：「この課題は、できる」。3分の発表など、1つの課題のこと
> 自尊感情：「自分には価値がある」。自分全体のこと
> 自己実現：「なれるものになりたい」。生き方の向きのこと
自己効力感を育てるには、課題を小さく切り、成功してもらいます。「君はすばらしい」はうれしい言葉ですが、課題のやり方は分かりません。
? 「自分のことは好き。でも、運転の試験は絶対に落ちる」。低いのは？ ｜ 運転についての自己効力感。自尊感情は低くない。`]);

  add(4, 0, ['Age or generation? Read the table', `The numbers are ages.
> Read down one column: different people at the same time → cross-sectional. Quick, but the birth years differ too
> Read across one row: the same people growing older → longitudinal. It takes 40 years here, and some people leave
In a column, a 60-year-old differs from a 20-year-old in two ways at once: age, and the time they grew up in. So one column alone cannot tell you which one matters.
? A study asks 300 students at age 10, and asks the same students again at 15 and 20. Which? ｜ Longitudinal. The same people are followed.`],
    ['年齢のせい？ 世代のせい？ 表で見る', `数字は年齢です。
> 縦に見る：同じ時に、違う人を比べる → 横断研究。早いが、生まれた年も違う
> 横に見る：同じ人が年を取るのを追う → 縦断研究。この表では40年かかり、途中でやめる人も出る
同じ2020年の60歳と20歳は、年齢と、育った時代の両方が違います。だから、横断研究だけでは、どちらのせいか決められません。
? 10歳の300人に聞き、同じ人に15歳と20歳でも聞く。どちらの研究？ ｜ 縦断研究。同じ人を追っている。
! 名前と、表の向きは逆に見えます。「横断」は、ある時点で横に切ること。「縦断」は、時間にそって追うことです。`],
    j => svg(132, j ? '生まれた年と調べた年の表' : 'Table of birth year and year of study', [2020, 2040, 2060].map((y, i) => tx(150 + i * 66, 16, y)).join('') + [1960, 1980, 2000].map((b, r) => tx(54, 48 + r * 36, j ? b + '年生まれ' : 'born ' + b) + [2020, 2040, 2060].map((y, i) => tx(150 + i * 66, 48 + r * 36, y - b)).join('')).join('') + `<rect x="126" y="24" width="48" height="104" rx="8" fill="none" stroke="${L}" stroke-width="3"/><rect x="120" y="100" width="190" height="24" rx="8" fill="none" stroke="${B}" stroke-width="3"/>`));

  add(5, 1, ['Good help sits in the middle', `Sort what a learner does into three zones, and help in the middle one.
> Can do alone: riding a tricycle → no help needed
> Can do with help: riding a bicycle with a hand on the back → help here, and let go little by little
> Cannot do yet, even with help: riding a unicycle → wait
? A child adds one-digit numbers alone, and adds two-digit numbers with a hint. Where should you help? ｜ Two-digit addition. Give smaller and smaller hints.
! The zone is not a fixed age. It differs by person and by task, and it moves as the learner grows.`],
    ['助けるなら、真ん中の所', `できることを3つに分け、真ん中を助けます。
> 1人でできる：三輪車に乗る → 助けは要らない
> 助けがあればできる：後ろを支えると自転車に乗れる → ここを助け、少しずつ手をはなす
> 助けがあっても、まだできない：一輪車に乗る → 今は待つ
? 1けたの足し算は1人でできる。2けたは、ヒントがあればできる。どこを助ける？ ｜ 2けたの足し算。ヒントを少しずつへらしていく。
! 年齢で決まる所ではありません。人によって、課題によって違い、育つと先へ動きます。`],
    j => svg(74, j ? '発達の最近接領域' : 'Zone of proximal development', box(4, 8, 96, 58) + `<rect x="106" y="4" width="108" height="66" rx="8" fill="var(--sea-soft)" stroke="${B}" stroke-width="2.5"/>` + box(220, 8, 96, 58) + tx(52, 34, j ? '1人で' : 'can do') + tx(52, 51, j ? 'できる' : 'alone') + tx(160, 26, j ? '助けがあれば' : 'can do') + tx(160, 42, j ? 'できる' : 'with help') + tx(160, 60, j ? '★ ここを助ける' : '★ help here', 'text-anchor="middle" font-weight="700"') + tx(268, 34, j ? 'まだ' : 'cannot') + tx(268, 51, j ? 'できない' : 'do yet')));

  add(6, 1, ['Same load, different totals', `Add the vulnerability and the stress, and compare the total with the line.
> A: small vulnerability + large stress → below the line
> B: large vulnerability + the same stress → above the line
> C: B after help and rest. The load got lighter → below the line
So “A was fine with the same event, so B is weak” is a mistake. What we cannot see from outside is the lower part.
? Name two ways to bring B below the line. ｜ Reduce the load, for example by sharing work, or add support and rest.
! The line and the sizes cannot be measured like body weight. This is a way of thinking.`],
    ['同じ重荷でも、合計が違う', `傷つきやすさとストレスを足し、線と比べます。
> A：傷つきやすさが小さい＋大きなストレス → 線の下
> B：傷つきやすさが大きい＋同じストレス → 線をこえる
> C：Bが助けと休みを得た。重荷がへった → 線の下
だから「Aは同じ出来事でも平気だった。Bが弱いのだ」は、まちがいです。外から見えないのは、下の部分です。
? Bを線の下にもどす方法を、2つあげると？ ｜ 仕事を分けるなどして重荷をへらす。支えや休みをふやす。
! 線や大きさを、体重のように測れるわけではありません。考え方を表す図です。`],
    j => svg(150, j ? '傷つきやすさとストレスの合計' : 'Vulnerability plus stress', [[18, 58], [48, 58], [48, 22]].map(([v, s], i) => { const x = 44 + i * 78; return `<rect x="${x}" y="${124 - v}" width="50" height="${v}" fill="${B}"/><rect x="${x}" y="${124 - v - s}" width="50" height="${s}" fill="${L}"/>` + tx(x + 25, 142, 'ABC'[i]); }).join('') + `<path d="M28 38H268" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 4"/><path d="M28 124H268" stroke="currentColor" opacity=".5"/>` + tx(272, 42, j ? '線' : 'line', 'text-anchor="start"') + `<rect x="30" y="6" width="11" height="11" fill="${L}"/>` + tx(46, 16, j ? 'ストレス' : 'stress', 'text-anchor="start"') + `<rect x="126" y="6" width="11" height="11" fill="${B}"/>` + tx(142, 16, j ? '傷つきやすさ' : 'vulnerability', 'text-anchor="start"')));

  add(7, 1, ['Low mood: look back for highs', `Depression and bipolar disorder can look the same during a low period. The difference is in the past.
> Depressive disorders: low periods, without periods of being unusually high
> Bipolar disorders: there is also a period of being far too active, such as hardly sleeping yet full of energy for days
The difference matters, because the medicines used are often different. That is why a doctor asks, “Have you ever had days when you were much more active than usual?”
? “I was happy in the morning and sad at night.” Is this bipolar? ｜ We cannot say so. Changes within a day happen to everyone. Doctors look at periods that last for days and at the effect on life.
! Only a doctor can tell them apart. Use this to understand the names, not to label someone.`],
    ['落ちこみの前に、上がりすぎた時は？', `うつ病と双極症は、落ちこんでいる時期だけを見ると、よく似ています。違いは、これまでの時期にあります。
> 抑うつ症群：落ちこむ時期がある。上がりすぎる時期はない
> 双極症群：ほとんど眠らないのに元気、という日が続くような、活動しすぎる時期もある
使う薬が違うことが多いので、この区別は大切です。だから医師は「いつもよりずっと活動的だった時期はありますか」と聞きます。
? 「朝は楽しくて、夜は悲しかった」。双極症？ ｜ そうとは言えない。1日の中の変化は、だれにでもある。医師は、何日も続く時期と、暮らしへの影響を見る。
! 見分けられるのは医師だけです。名前の意味を知るために使い、人に名札をつけるためには使いません。`]);

  add(8, 1, ['Why does avoiding keep fear alive?', `Follow what happens each time.
> Avoiding: see the elevator → fear → take the stairs → relief → next time, avoid again
> Exposure: see the elevator → fear → ride one floor → “nothing bad happened” → next time, a little easier
Relief is the reward for avoiding. This is negative reinforcement from learning theory: something unpleasant goes away, so the behavior increases.
? A person afraid of germs washes their hands and feels relieved. Will the washing increase or decrease? ｜ Increase. Relief reinforces it.
! Exposure is not forcing someone into what they fear most. It starts small, with the person’s agreement, as part of a plan. For strong fear, do it with a trained helper.`],
    ['さけると、なぜこわいまま？', `毎回、何が起きているかを順に見ます。
> さける：エレベーターを見る → こわい → 階段へ → ほっとする → 次も、さける
> 曝露：エレベーターを見る → こわい → 1階だけ乗る → 「何も起きなかった」 → 次は、少し楽になる
「ほっとする」が、さけることのごほうびになっています。学習の理論で言うと、負の強化です。いやなものがなくなるので、その行動がふえます。
? ばい菌がこわい人が、手を洗うとほっとする。洗う回数は、ふえる？ へる？ ｜ ふえる。ほっとすることが、洗うことを強化している。
! 曝露は、いちばんこわいことを無理にさせる方法ではありません。本人が納得したうえで、計画を立てて小さく始めます。強い恐怖は、訓練を受けた人と一緒に行います。`]);

  add(9, 1, ['Was there an order? Who is watching?', `Three words are easy to mix up.
> Conformity: nobody orders you, but you match the others. Everyone claps, so you clap
> Obedience: someone with authority orders you. The boss says “do it,” so you do it
> Social loafing: you do less because your own part cannot be seen. In a group song, you sing softly
Conformity has two reasons. “They probably know better” is informational. “I do not want to stand out” is normative.
? You know the answer is B, but everyone says A, so you say A. Which influence? ｜ Normative. You know the right answer, but do not want to stand out.`],
    ['命令された？ まわりに合わせた？', `取りちがえやすい3つを並べます。
> 同調：命令はない。みんなが拍手したので、自分も拍手する
> 服従：立場の強い人の命令がある。上司に「やれ」と言われて、する
> 社会的手抜き：自分の分が見えないので、力をぬく。合唱で、小さな声で歌う
同調の理由は2つです。「みんなのほうが知っていそう」なら情報的影響、「1人だけ目立ちたくない」なら規範的影響です。
? 答えはBだと分かっている。でも、みんながAと言うので、Aと言った。どちらの影響？ ｜ 規範的影響。正しい答えは知っていて、目立ちたくなかった。`]);

  add(10, 0, ['Three questions about a cause', `Take “I failed the test” and ask three things: is the cause inside me or outside, will it change, and can I control it?
> “I am not smart”: inside, does not change, cannot control → it is easy to give up
> “Bad luck”: outside, changes, cannot control → I do not know what to do next
> “My way of studying”: inside, changes, can control → I can try another way
The same failure leaves a different next step, depending on the cause you choose.
? “I failed because I was ill that day.” Does it change? ｜ Yes. You will not be ill next time, so hope remains.
! This is not a rule to blame yourself for everything. Some causes really are outside, such as an unfair rule or too much work.`],
    ['原因は、3つの質問で分ける', `「テストに落ちた」の原因を、3つの質問で分けます。自分の中？ 外？ これから変わる？ 自分で動かせる？
> 「頭が悪いから」：中・変わらない・動かせない → あきらめやすい
> 「運が悪かった」：外・変わる・動かせない → 次に何をするか分からない
> 「勉強のしかたが合わなかった」：中・変わる・動かせる → 次は別の方法を試せる
同じ失敗でも、どれを原因と考えるかで、次の一歩が変わります。
? 「その日は熱があったから落ちた」。この原因は、これから変わる？ ｜ 変わる。次は熱がないかもしれないので、希望が残る。
! 何でも自分のせいにする、という意味ではありません。不公平な決まりや多すぎる仕事のように、本当に外にある原因もあります。`]);

  add(11, 1, ['Conflict has three shapes', `See whether each choice pulls you or pushes you away.
> Approach–approach: two things you want. Two favorite bands play on the same night
> Avoidance–avoidance: two things you do not want. The dentist hurts, but so does the tooth
> Approach–avoidance: one choice has both. The job is a dream, but the town is far away
The third is the hardest to leave. From afar you see the good side; as it comes closer, the bad side grows larger.
? “I want to eat the cake, but I do not want to gain weight.” Which? ｜ Approach–avoidance. One cake both pulls and pushes.`],
    ['葛藤には、3つの形がある', `それぞれの選択に「引かれる」のか「さけたい」のかを見ます。
> 接近・接近：ほしいもの2つの間。好きな2つのバンドが、同じ夜に演奏する
> 回避・回避：いやなもの2つの間。歯医者はいやだが、歯が痛いのもいや
> 接近・回避：1つの選択に両方ある。夢だった仕事だが、町が遠い
3つ目は、迷いが長く続きやすい形です。遠くにある時はよい面が目に入り、近づくほど、いやな面が大きく見えてきます。
? 「ケーキは食べたい。でも、太りたくない」。どの形？ ｜ 接近・回避。1つのケーキに、引かれる面とさけたい面がある。`],
    j => svg(116, j ? '葛藤の3つの形' : 'Three shapes of conflict', [[j ? '接近・接近' : 'approach–approach', '＋', '＋'], [j ? '回避・回避' : 'avoid–avoid', '−', '−'], [j ? '接近・回避' : 'approach–avoid', '＋−', '']].map(([n, a, b], i) => { const y = 20 + i * 38, r = (x, s) => `<circle cx="${x}" cy="${y}" r="15" fill="var(--sea-soft)" stroke="${B}" stroke-width="1.5"/>` + tx(x, y + 5, s, 'text-anchor="middle" font-weight="700"'); return tx(60, y + 5, n) + r(145, a) + `<circle cx="215" cy="${y}" r="7" fill="${L}" stroke="currentColor" stroke-width=".8"/>` + (b ? r(285, b) : ''); }).join('') + tx(230, 101, j ? '← 自分' : '← you', 'text-anchor="start"')));

  add(12, 0, ['First ask: can I change it?', `When you are stuck, start with one question.
> Can change it → problem-focused. Too much work: ask for a later deadline
> Cannot change it → emotion-focused. A loved one died: cry, talk, rest
> A part can change → use both. Before an exam: make a plan, and also sleep and breathe slowly
? Your flight is canceled, and tomorrow’s meeting is at risk. Name one of each. ｜ Problem-focused: call and move the meeting. Emotion-focused: have a warm meal and rest.
! “Emotion-focused” is not running away. Resting so that you can face it again tomorrow is coping. Never facing it, every time, is avoidance.`],
    ['初めの質問は「変えられる？」', `困った時は、この1つの質問から始めます。
> 変えられる → 問題焦点型。仕事が多すぎる：締め切りをのばしてもらう
> 変えられない → 情動焦点型。大切な人が亡くなった：泣く、話す、休む
> 一部だけ変えられる → 両方を使う。試験の前：計画を立て、よく眠り、ゆっくり呼吸する
? 飛行機が欠航し、あすの会議に出られないかもしれない。それぞれ1つずつあげると？ ｜ 問題焦点型：電話して会議をずらす。情動焦点型：温かいものを食べて休む。
! 情動焦点型は「逃げ」ではありません。休んで、あすまた向き合うのは対処です。毎回向き合わないままでいるのが、さけることです。`]);

  add(13, 2, ['Why does a good salary hurt?', `Equity theory says we look at a ratio, not only at the amount: what I get, compared with what I put in. Then we compare it with someone else’s.
> Me: 8 hours, 10,000 yen. Colleague: 8 hours, 10,000 yen → fair
> Me: 8 hours, 10,000 yen. Colleague: 8 hours, 13,000 yen → unfair, though my pay did not change
When it feels unfair, people may work less, ask for more, or think, “That person has a harder job.”
? A colleague gets 13,000 yen but works 11 hours. Is it still unfair? ｜ Much less so. The ratio is close: 1,250 yen an hour and about 1,180 yen.
! So telling people how pay is decided can matter as much as the amount.`],
    ['よい給料なのに、不満になるのはなぜ？', `衡平理論では、人は金額だけでなく「出したもの」と「受け取ったもの」の割合を見て、ほかの人と比べると考えます。
> 自分：8時間で1万円。同僚：8時間で1万円 → 公平
> 自分：8時間で1万円。同僚：8時間で1万3000円 → 自分の給料は同じでも、不公平に感じる
不公平だと感じると、力をぬく、上げてほしいと言う、「あの人の仕事はもっと大変だ」と考え直す、などが起こります。
? 同僚は1万3000円だが、11時間働いていた。まだ不公平？ ｜ あまり感じなくなる。1時間あたり1250円と約1180円で、割合が近い。
! だから、金額だけでなく、給料の決め方を説明することも大切です。`]);

  add(14, 1, ['Add it up, or cut it out', `Two phones, scored out of 10. Price matters most to you (weight 3), then the camera (2), then color (1). Multiply the weight by the score and add.
> A: price 4, camera 9, color 8 → 12 + 18 + 8 = 38
> B: price 7, camera 6, color 5 → 21 + 12 + 5 = 38
Compensatory: the totals are equal. A’s good camera makes up for its price. This sum is also used to explain attitudes, so if the weights change, the liking changes.
Non-compensatory: “If the price score is below 5, it is out.” Then A is gone at once, however good its camera is.
? A friend gives the camera weight 3 and price weight 2. Which phone wins? ｜ A. A is 8 + 27 + 8 = 43, and B is 14 + 18 + 5 = 37. The facts are the same; the weights differ.`],
    ['足して決める？ 1つで外す？', `2台のスマホに、10点満点で点をつけます。大事さは、ねだん3、カメラ2、色1です。「大事さ×点」を足します。
> A：ねだん4、カメラ9、色8 → 12＋18＋8＝38
> B：ねだん7、カメラ6、色5 → 21＋12＋5＝38
補償型なら、合計は同じです。Aは、ねだんの弱さをカメラがうめ合わせました。この足し算は、態度（好き・きらい）の説明にも使われます。大事さが変われば、好みも変わります。
非補償型なら「ねだんが5点より低いものは外す」と決めます。Aは、カメラがどんなによくても、すぐに外れます。
? 友だちは、カメラの大事さが3、ねだんが2。どちらを選ぶ？ ｜ A。Aは8＋27＋8＝43、Bは14＋18＋5＝37。事実は同じで、大事さだけが違う。`]);

  const map = {}; Object.keys(en).forEach(n => { map[ID + 'u' + n] = { hlp: en[n], hlpj: ja[n] }; });
  TW_EDF(ID, ED, map);
})();
