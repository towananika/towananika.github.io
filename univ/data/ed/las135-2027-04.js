/* LAS 135 対話と熟議 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜130 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数・学習目標は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを18、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las135u1・las135u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）
   ・講の課題：📜 原典（ハーン『知られぬ日本の面影』第2集「英語教師の日記から」・デューイ『思考の方法』第13章と『公衆とその諸問題』第6章・
     ロウ『待ち時間と報酬』（1972年、ERIC）・プルタルコス『モラリア』の「おしゃべりについて」「聞くことについて」「へつらう人と友の見分け方」
     「気後れについて」「敵から益を得る方法」・フォレット『新しい国家』第2〜3章・ロック『知性の導き方』（ベネットの現代英語版）・
     リンカーンの禁酒協会での演説（1842年）・フランクリン『自伝』の「謙虚」の節・リップマン『世論』第1章・『ザ・フェデラリスト』第10篇・
     アイルランド市民議会の議長レイフォイの講演2つ（2017・2018年）・アリストテレス『アテナイ人の国制』43〜44・62〜69節と『政治学』第3巻第11章・
     トクヴィル『アメリカのデモクラシー』第1巻第15章・アダムズ『ハル・ハウスの20年』第9章）と 📘 教科書（OpenStax の College Success・
     Organizational Behavior・Psychology 2e・Writing Guide・Introduction to Political Science・Introduction to Sociology 3e の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告書・講演は約140語/分、古い原典は約120語/分、
     現代英語版のロックは約130語/分、章末の問いのページは15分、短い問いのページは10分、College Success の Rethinking は5分）。原典・教科書は英語。
     ほかの科目の話は使わない（オレンジの話・ラパポートの規則・デンマークのコンセンサス会議・ソクラテス・エドモンドソン）。
     ほかの科目で読む原典もさける（ミル『自由論』第2章・モンテーニュ「会話の技術」・デューイ『思考の方法』第15章）。
     昔の本は、その時代の見方（ハーンの「国民性」の説明、男の学生だけの教室など）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las135', ED = '2027-04', PM = 10;
  const BK = {
    cs: ['OpenStax College Success', 'https://openstax.org/books/college-success/pages/'],
    ob: ['OpenStax Organizational Behavior', 'https://openstax.org/books/organizational-behavior/pages/'],
    ps: ['OpenStax Psychology 2e', 'https://openstax.org/books/psychology-2e/pages/'],
    wg: ['OpenStax Writing Guide with Handbook', 'https://openstax.org/books/writing-guide/pages/'],
    po: ['OpenStax Introduction to Political Science', 'https://openstax.org/books/introduction-political-science/pages/'],
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions', pa: 'Personal Application Questions', cr: 'Chapter Review Questions', cc: 'Critical Thinking Case', md: 'Managerial Decision Exercises', re: 'Rethinking', sq: 'Section Quiz', sa: 'Short Answer' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions', pa: 'personal-application-questions', cr: 'chapter-review-questions', cc: 'critical-thinking-case', md: 'managerial-decision-exercises', re: 'rethinking', sq: 'section-quiz', sa: 'short-answer' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 15, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const MOR = 'Plutarch’s Morals, translated by A. R. Shilleto';
  const MORJ = 'プルタルコス『モラリア』（A・R・シレト英訳）';
  const LOCKE = 'https://www.earlymoderntexts.com/assets/pdfs/locke1706.pdf';
  const D = {
    las135u1: {
      w: [null,
        'King looked at the setting as well as the students: fear of mistakes in front of others, a habit of waiting to be called on, not wanting to stand out, and teachers who filled every gap with their own talk.',
        'Kim found that talking while solving puzzles lowered East Asian American students’ scores but made little difference for European American students, so speaking at the very moment of thinking can disturb some thinkers.',
        null,
        'If silence comes partly from the situation, the fix is a better design, not a speech asking people to be brave: time to think, a low-risk first step and a turn for everyone.'],
      wj: [null,
        'キングは学生だけでなく場も見た。人前でまちがえるこわさ、当てられるのを待つ習慣、目立ちたくない気持ち、すきまを自分の話でうめる先生。',
        'キムの研究では、考えながら話すと、東アジア系アメリカ人の学生はパズルの点が下がり、ヨーロッパ系アメリカ人の学生はほとんど変わらなかった。考えているその時に話させると、じゃまになる人がいる。',
        null,
        '沈黙の一部が場から来るなら、直し方は「勇気を出して」という呼びかけではなく、よりよい設計：考える時間、こわくない最初の一歩、全員にまわる順番。'],
      r: {
        0: ['A visiting teacher watches a Japanese university English class and notes long stretches in which nobody speaks. Which explanation best fits King’s findings?', 'Much of the silence comes from the situation: fear of mistakes, waiting to be called on, not wanting to stand out and teacher talk', ['The students have nothing to say', 'Their English is too weak to say anything at all', 'Japanese culture forbids any talk in class'],
          'King observed 924 students at nine universities: for more than a fifth of the time nobody spoke, yet the causes he found lay mostly in the setting, which a teacher can change.'],
        3: ['Your seminar leader says, "Nobody talks because these students are shy by nature." Using King’s study, which reply is best?', 'Silence also comes from the situation, such as fear of mistakes and teacher talk, so changing the design can change it', ['Agree: shyness is fixed and nothing can be done', 'Say that silence comes only from weak language skills', 'Say that silence never happens in East Asian classrooms'],
          '"By nature" hides causes we can work on. King found fear of mistakes, habits of waiting and teacher talk, all parts of the situation.']
      },
      rj: {
        0: ['よその先生が日本の大学の英語の授業を見て、だれも話さない時間が長いと気づく。キングの研究にいちばん合う説明は？', '沈黙の多くは場から来る：まちがえるこわさ、当てられるのを待つ習慣、目立ちたくない気持ち、先生の話', ['学生には言うことがない', '英語が弱すぎて何も言えない', '日本の文化は授業で話すことを禁じている'],
          'キングは9つの大学の924人を観察した。5分の1以上の時間はだれも話さなかったが、見つけた原因の多くは場の中にあり、先生が変えられるものだった。'],
        3: ['ゼミの先生が「この学生たちは生まれつき内気だからだれも話さない」と言う。キングの研究を使うと、いちばんよい返事は？', '沈黙は、まちがえるこわさや先生の話など場からも来るので、設計を変えれば変わりうる', ['賛成する：内気は変わらず、打つ手はない', '沈黙はことばの力の弱さだけから来ると言う', '東アジアの教室では沈黙は起きないと言う'],
          '「生まれつき」と言うと、手を打てる原因が見えなくなる。キングが見つけたのは、まちがえるこわさ・待つ習慣・先生の話で、どれも場の一部。']
      },
      x: [['In 1891 Lafcadio Hearn wrote that his students in Matsue could not always follow his spoken English. What could they follow?', 'Whatever he wrote on the blackboard', ['Only his gestures', 'Nothing until an interpreter came', 'Only English songs'],
        'Hearn: "the lads cannot understand my words always when I speak, they can understand whatever I write upon the blackboard." Written words stay, so a learner can take time.'],
        ['Hearn calls his students’ quiet courtesy as natural to them "as the colour of his hair". Why should a reader today be careful with this explanation?', 'It treats a behaviour as fixed by nature, while studies like King’s show that silence depends a lot on the situation', ['Because Hearn never met any Japanese students', 'Because quiet students are always unhappy', 'Because courtesy and silence cannot go together'],
          'Hearn himself describes the same boys visiting his home, where their conversation is "of the simplest and frankest", so even his diary hints that the setting matters.'],
        ['In How We Think, chapter XIII, Dewey names three views of how thought and language are related. Which one does he defend?', 'Language is not thought, but it is necessary for thinking as well as for communicating it', ['Thought and language are identical', 'Words are only clothing for thoughts that are already complete', 'Thinking needs no words or signs at all'],
          'He rejects both "identical" and "mere clothing". This fits Kim: speaking is not the same as thinking, yet words still help us fix and share meanings.']],
      xj: [['1891年、ラフカディオ・ハーンは、松江の生徒は自分の話す英語がいつもわかるわけではないと書いた。何ならわかった？', '黒板に書いたことなら何でも', ['身ぶりだけ', '通訳が来るまで何も', '英語の歌だけ'],
        'ハーン：「話すことばはいつもわかるわけではないが、黒板にチョークで書いたことは何でもわかる」。書いたことばは消えないので、学ぶ人は時間をかけられる。'],
        ['ハーンは、生徒の静かな礼儀正しさを「髪の色のように」生まれつきだと書く。今の読み手がこの説明に気をつけるべきなのはなぜ？', 'ふるまいを生まれつき決まったものとしているが、キングの研究などは、沈黙が場に大きく左右されることを示している', ['ハーンは日本の生徒に会ったことがないから', '静かな生徒はいつも不幸だから', '礼儀と沈黙はいっしょにありえないから'],
          'ハーン自身が、同じ生徒が家に来た時の会話を「いちばん素朴で率直」と書いている。日記の中にも、場が大事だというヒントがある。'],
        ['デューイは『思考の方法』第13章で、思考とことばの関係について3つの見方をあげる。彼が支持するのはどれ？', 'ことばは思考そのものではないが、伝えるためだけでなく考えるためにも必要だ', ['思考とことばは同じものだ', 'ことばは、できあがった考えに着せる服にすぎない', '考えるのに、ことばも記号もまったく要らない'],
          '「同じ」も「ただの服」も退ける。これはキムの研究に合う。話すことは考えることと同じではないが、ことばは意味を定め、分かちあう助けになる。']],
      f: { tm: 'Example: "In my Tuesday seminar of 18 students, 5 different people spoke in 50 minutes, and 2 of them spoke 9 times between them. Twice the teacher asked "Any questions?" and moved on after about two seconds. One possible cause: there was no time to think, and the first answer would be heard by everyone, so the risk felt high. I want to count again on a day when the teacher gives a minute to write first."',
        tmj: '例：「火曜のゼミは18人。50分で話したのは5人で、そのうち2人で9回話した。先生は2回「質問は？」と聞き、2秒ほどで先に進んだ。原因の1つ：考える時間がなく、最初の答えが全員に聞かれるので、こわさが大きかった。先生が先に1分書かせる日に、もう一度数えてみたい。」',
        refs: ['J. King (2013), "Silence in the Second Language Classrooms of Japanese Universities", Applied Linguistics 34(3), 325–343', 'H. Kim (2002), "We talk, therefore we think? A cultural analysis of the effect of talking on thinking", Journal of Personality and Social Psychology 83(4), 828–842', 'L. Hearn (1894), Glimpses of Unfamiliar Japan, Second Series, "From the Diary of an English Teacher"', 'J. Dewey (1910), How We Think, Chapter XIII'] },
      ...RD(src('L. Hearn (1894), Glimpses of Unfamiliar Japan, Second Series, Chapter 4 "From the Diary of an English Teacher", Sections 2–3 and 14–15', 'L・ハーン『知られぬ日本の面影』第2集（1894年）第4章「英語教師の日記から」2〜3節と14〜15節', GB(8133), 35,
        'Hearn describes his students in class, in their compositions and at his home. Find one place where the setting seems to change how much they say, and compare his explanation (national sentiment, nature) with King’s.',
        '教室・作文・自分の家での生徒のようすが書かれている。場によって話す量が変わっているように見える所を1つさがし、ハーンの説明（国民の気持ち・生まれつき）とキングの説明をくらべる。'),
        src('J. Dewey (1910), How We Think, Chapter XIII "Language and the Training of Thought"', 'J・デューイ『思考の方法』（1910年）第13章「言語と思考の訓練」', GB(37423), 42,
          'Dewey names three views of how thought and language are related. Write which one he defends, and use it to explain why making students talk at once may not help their thinking.',
          '思考とことばの関係について3つの見方があげられる。デューイがどれを支持するか書き、それを使って、すぐに話させても考えの助けにならないことがある理由を説明する。'),
        tb('cs', '8.4', 'The Context of Communication', '8-4-the-context-of-communication', 13,
          'Note how setting and culture change what a message means. Which part of the context in your own classes makes people stay quiet?',
          '場と文化がメッセージの意味をどう変えるかをメモする。自分の授業のどんな状況が、人をだまらせている？'),
        tb('cs', '8.2', 'Purpose of Communication', '8-2-purpose-of-communication', 4,
          'List the purposes of communication in this section. In a seminar, which purpose do silent students miss out on most?',
          'この節のコミュニケーションの目的をならべる。ゼミでだまっている学生がいちばん逃しているのはどれ？'),
        tb('ob', '10.6', 'Multicultural Teams', '10-6-multicultural-teams', 17,
          'Find the four differences that can cause trouble in multicultural teams (direct versus indirect communication, accents and fluency, hierarchy, decision-making norms). Which two best explain silence in a mixed Korean, Japanese and Chinese team?',
          '多文化チームでもめごとのもとになる4つのちがい（直接か遠回しか・なまりと流ちょうさ・上下関係・決め方の決まり）をさがす。韓国・日本・中国の混ざったチームの沈黙をいちばんよく説明するのはどの2つ？'),
        qp('cs', 8, 're', 'Answer the Rethinking questions on how you communicate, and compare with your answers at the start of the chapter.', 'Rethinking の問いに答え、章のはじめの自分の答えとくらべる。', 5)),
      px: [['King watched 924 students at nine universities. About what share of the observed time was completely silent?', 'More than a fifth (over 20 percent).', 'A fifth.'],
        ['List four causes of classroom silence that King found.', 'Fear of mistakes in front of others, a habit of waiting to be called on, not wanting to stand out, and teacher talk that fills every gap.', 'Situation.'],
        ['Using Kim’s study, explain in two sentences why "just speak up" is weak advice.', 'For some people, talking while thinking lowers the quality of the thinking. Asking them to speak at once can make their ideas worse, not better.', 'Talk and think.'],
        ['Your project group meets in a café, and two members never speak. Design one change for the next meeting.', 'For example: send the question a day ahead, start with three minutes of silent writing, then go around the table once.', 'Time and turns.'],
        ['Hearn’s students followed his writing better than his speech. Give one reason this is often true for second-language learners.', 'Written words stay on the board, so readers can go at their own speed and look again; speech is gone in a moment.', 'It stays.'],
        ['Write one sentence that separates "the students are silent" from "the students have nothing to say".', 'Silence is something we can observe; "nothing to say" is a guess about what is inside people, and King found other causes.', 'Observe or guess.']],
      pxj: [['キングは9つの大学の924人を観察した。観察した時間のうち、だれも話さなかったのはおよそどれくらい？', '5分の1以上（20%以上）。', '5分の1。'],
        ['キングが見つけた教室の沈黙の原因を4つあげる。', '人前でまちがえるこわさ、当てられるのを待つ習慣、目立ちたくない気持ち、すきまをうめる先生の話。', '場。'],
        ['キムの研究を使い、「とにかく発言して」が弱い助言である理由を2文で説明する。', '人によっては、考えながら話すと考えの質が下がる。すぐ話すよう求めると、考えがよくなるどころか悪くなることがある。', '話すと考える。'],
        ['プロジェクトのグループがカフェで集まるが、2人が一度も話さない。次の集まりの変え方を1つ設計する。', 'たとえば：前の日に問いを送る、はじめに3分だまって書く、それからテーブルを1周する。', '時間と順番。'],
        ['ハーンの生徒は、話すことばより書いたことばのほうがよくわかった。第二言語を学ぶ人にこれがよくある理由を1つあげる。', '書いたことばは黒板に残るので、自分の速さで読み、見直せる。話しことばはすぐ消える。', '残る。'],
        ['「学生がだまっている」と「学生には言うことがない」を分ける1文を書く。', '沈黙は見てわかること。「言うことがない」は人の内側についての推測で、キングはほかの原因を見つけた。', '見ることと推測。']]
    },
    las135u2: {
      w: [null,
        'With waits of three seconds or more, students gave longer answers, more of them answered, fewer said "I don’t know", and they began asking questions of their own.',
        'Think alone (often in writing), then with one partner, then with everyone: each step is a little more public, so the risk grows slowly.',
        null,
        'Writing turns silence into thinking time and leaves a sentence in hand, so the first spoken step is reading out an idea, not inventing one under pressure.'],
      wj: [null,
        '3秒以上待つと、答えが長くなり、答える人がふえ、「わかりません」がへり、学生が自分から質問するようになった。',
        'ひとりで考え（よく書く）、相手1人と、それから全員と。1段ごとに少しずつ人前になるので、こわさがゆっくりふえる。',
        null,
        '書くことで沈黙が考える時間になり、手もとに1文が残る。だから最初に話す時は、追いつめられて考え出すのではなく、考えを読みあげればよい。'],
      r: {
        0: ['A teacher asks, "Why did the ice melt faster on the metal plate?" and, after about one second, answers the question. What did Rowe’s recordings show about this habit?', 'It was typical: teachers waited about one second, while waits of three seconds or more brought longer answers from more students', ['It was rare: most teachers waited about ten seconds', 'It helped the slower students most', 'Rowe found that wait time made no difference'],
          'Rowe measured an average wait of about one second; in the few classrooms where real inquiry happened, the waits were slightly over three seconds.'],
        3: ['Your seminar has 20 people and only 3 ever talk. Which plan follows Lyman’s think-pair-share?', 'One minute writing alone, two minutes with a partner, then open discussion', ['Open discussion first, then a written test', 'The teacher calls on people at random right away', 'Pairs vote and only the majority view is announced'],
          'Each step lowers the risk of the next: writing gives an answer, a partner is a small audience, and by the time the whole group talks many people have already tried their idea once.']
      },
      rj: {
        0: ['先生が「金属の板の上だと氷が速くとけたのはなぜ？」と聞き、1秒ほどで自分で答える。ロウの録音は、このくせについて何を示した？', 'よくあることだった。先生はふつう1秒ほどしか待たず、3秒以上待つと、より多くの学生がより長く答えた', ['めずらしかった。ほとんどの先生は10秒ほど待った', 'ゆっくりな学生にいちばん役立った', '待ち時間は何も変えなかった'],
          'ロウがはかった平均の待ち時間は約1秒。本当の探究が起きていた少数の教室では、待ち時間が3秒を少しこえていた。'],
        3: ['ゼミは20人で、話すのはいつも3人だけ。ライマンのシンク・ペア・シェアにそった進め方は？', '1分ひとりで書き、2分となりの人と話し、それから全体で話す', ['まず全体で話し、そのあと筆記テスト', '先生がすぐにでたらめに当てる', 'ペアで投票し、多数の意見だけを発表する'],
          '1段ごとに次の段のこわさが下がる。書くと答えができ、相手1人は小さな聞き手で、全体で話す時には多くの人がもう一度自分の考えをためしている。']
      },
      x: [['Besides the pause after a teacher’s question, Rowe measured a second wait time. When does it happen?', 'After a student answers, before the teacher speaks again', ['Before the lesson starts', 'Between two lessons', 'While students write a test'],
        'Teachers usually waited less than a second (0.9 seconds on average) after an answer before commenting or moving on. A pause there lets students add to, explain or defend what they said.'],
        ['Rowe asked teachers to name their five best and five worst students. What did she find about wait time?', 'The top five got nearly two seconds to answer; the bottom five got less than one second', ['Both groups got the same time', 'The bottom five got much longer to answer', 'Teachers never asked the bottom five anything'],
          'Students expected to be slow got the least time, which makes good answers from them even less likely. Rowe also reports that longer waits raised answers from "relatively slow" students.']],
      xj: [['先生の質問のあとの間のほかに、ロウはもう1つの待ち時間をはかった。それはいつ？', '学生が答えたあと、先生がまた話す前', ['授業がはじまる前', '2つの授業の間', '学生がテストを書いている間'],
        '先生は答えのあと、ふつう1秒たらず（平均0.9秒）でコメントしたり次へ進んだりした。そこで間をおくと、学生は言ったことにつけ足し、説明し、守ることができる。'],
        ['ロウは先生たちに、いちばんできる5人とできない5人をあげてもらった。待ち時間について何がわかった？', '上の5人には2秒近く、下の5人には1秒たらずしか答える時間がなかった', ['どちらも同じ時間だった', '下の5人のほうがずっと長く待ってもらえた', '下の5人には何も聞かなかった'],
          '遅いと思われている学生ほど時間が短く、よい答えはますます出にくくなる。ロウは、待ち時間をのばすと「比較的遅い」学生の答えがふえたとも報告している。']],
      f: { tm: 'Example: "In our study group I asked, "What was the main cause in chapter 3?" and counted silently to three. At about two seconds Minji started to answer, and Joon added a second cause. Last week, when I answered my own question after a second, nobody added anything. Two people still said nothing, so next time I will ask everyone to write one line first."',
        tmj: '例：「勉強会で「3章のいちばんの原因は？」と聞き、心の中で3つ数えた。2秒ほどでミンジが答えはじめ、ジュンが2つ目の原因をつけ足した。先週は1秒で自分で答えてしまい、だれも何も足さなかった。まだ2人は何も言わなかったので、次は全員にまず1行書いてもらう。」',
        refs: ['M. B. Rowe (1972), Wait-Time and Rewards as Instructional Variables: Their Influence on Language, Logic, and Fate Control, ERIC ED061103', 'M. B. Rowe (1986), "Wait Time: Slowing Down May Be a Way of Speeding Up!", Journal of Teacher Education 37(1), 43–50', 'F. Lyman (1981), "The Responsive Classroom Discussion: The Inclusion of All Students", Mainstreaming Digest, University of Maryland'] },
      ...RD(src('M. B. Rowe (1972), "Wait-Time and Rewards as Instructional Variables: Their Influence on Language, Logic, and Fate Control" (paper for the National Association for Research in Science Teaching; ERIC ED061103), whole paper', 'M・B・ロウ「教え方の変数としての待ち時間と報酬：ことば・論理・運命のコントロールへの影響」（1972年、全米理科教育学会での発表。ERIC ED061103）全部', 'https://files.eric.ed.gov/fulltext/ED061103.pdf', 72,
        'Find the two wait times Rowe measured and her list of changes when waits grew past three seconds. Which change would matter most in your classes, and why?',
        'ロウがはかった2つの待ち時間と、3秒をこえた時に起きた変化の一覧をさがす。自分の授業でいちばん大事になる変化はどれで、なぜか。'),
        tb('cs', '8.1', 'An Overview of Communication', '8-1-an-overview-of-communication', 10,
          'Compare the forms of communication in the activity table (face-to-face, chat, email and so on). In which form does a quiet thinker get the most time, and why?',
          '活動の表のコミュニケーションの形（対面・チャット・メールなど）をくらべる。静かに考える人がいちばん時間をもらえるのはどれで、なぜか。'),
        tb('cs', '8.5', 'Barriers to Effective Communication', '8-5-barriers-to-effective-communication', 13,
          'Pick two barriers from this section that keep quiet people quiet in a group. Suggest one fix for each.',
          'グループで静かな人をさらにだまらせる壁を、この節から2つえらぶ。それぞれに直し方を1つ書く。'),
        tb('ob', '11.1', 'The Process of Managerial Communication', '11-1-the-process-of-managerial-communication', 4,
          'Name the steps of the basic communication model (encoding, decoding, feedback). Which step does writing first make easier?',
          '基本のコミュニケーションのモデルの段階（符号化・解読・フィードバック）をあげる。先に書くと楽になるのはどの段階？'),
        qp('ob', 11, 'cr', 'Answer the chapter review questions on communication without looking back.', '章末の復習問題（コミュニケーション）に、見返さずに答える。', 10)),
      px: [['How long did the teachers in Rowe’s recordings usually wait after asking a question?', 'About one second.', 'One.'],
        ['List three changes Rowe saw when the wait rose to three seconds or more.', 'Any three: longer answers, more students answering, fewer "I don’t know" answers, more student questions, more speculation.', 'Longer, more.'],
        ['Write the three steps of think-pair-share in order.', 'Think alone (often in writing), share with one partner, then discuss with the whole group.', 'Alone, pair, all.'],
        ['Why does the partner step lower the risk?', 'A partner is a small audience, so a mistake costs little, and you hear whether your idea makes sense before the whole group does.', 'Small audience.'],
        ['Your team leader always answers their own questions after a moment. Write a polite suggestion you could make.', 'For example: "Could we try a quiet minute after each question? Some of us need a moment to think, and you might get more ideas."', 'Give a reason.'],
        ['Rowe found that students seen as slow got less wait time. Explain how this can become a cycle.', 'Less time leads to fewer good answers, which confirms the low expectation, which leads to even less time.', 'A loop.']],
      pxj: [['ロウの録音の先生たちは、質問のあとふつう何秒待った？', '約1秒。', '1。'],
        ['待ち時間が3秒以上になった時にロウが見た変化を3つあげる。', '答えが長くなる・答える人がふえる・「わかりません」がへる・学生の質問がふえる・予想を言うようになる、から3つ。', '長く、多く。'],
        ['シンク・ペア・シェアの3つの段階を順に書く。', 'ひとりで考え（よく書く）、相手1人と話し、それから全体で話す。', 'ひとり・ペア・全員。'],
        ['ペアの段階でこわさが下がるのはなぜ？', '相手1人は小さな聞き手なので、まちがえても失うものが少なく、全体の前に自分の考えが通じるかたしかめられる。', '小さな聞き手。'],
        ['チームのリーダーは、いつも少し待っただけで自分の質問に自分で答える。ていねいな提案を書く。', 'たとえば：「質問のあとに1分だまる時間をとってみませんか。考えるのに少し時間が要る人もいるし、もっと案が出るかもしれません。」', '理由をそえる。'],
        ['ロウは、遅いと思われている学生ほど待ち時間が短いことを見つけた。これが循環になるしくみを説明する。', '時間が短い → よい答えがへる → 低い見こみがたしかめられる → もっと時間が短くなる。', '輪。']]
    },
    las135u3: {
      w: ['In all ten languages people avoided both overlap and long silence; the typical gap of about 0.2 seconds is faster than planning a sentence from scratch, so replies are planned while the other person is still talking.',
        null,
        'Turns go to whoever jumps in fastest, so someone who needs a moment or is using a second language keeps losing the turn, and the pause may be misread as disagreement.',
        'Japanese speakers answered fastest on average, almost without a gap; Danish speakers were slowest, at almost half a second. The shared pattern was much larger than the differences.',
        'A round or a talking object gives the turn by rule, not by speed, so people who need time still get heard.'],
      wj: ['10の言語のどれでも、人は重なりも長い沈黙もさけた。ふつうの間は約0.2秒で、ゼロから文を組み立てるより速い。だから相手が話している間に返事を準備している。',
        null,
        '順番は、いちばん速く入る人に行く。少し時間が要る人や第二言語で話す人は順番を取りそこね、その間が反対の印とまちがえられることもある。',
        '平均でいちばん速く答えたのは日本語の話し手で、ほとんど間がなかった。いちばん遅いのはデンマーク語で、0.5秒近く。共通の形のほうが、ちがいよりずっと大きかった。',
        '順に回す・話す人が持つ物を使うと、順番が速さではなく決まりで来るので、時間が要る人も聞いてもらえる。'],
      r: {
        1: ['Suppose you invite a colleague to a Saturday workshop, and they pause for a second before saying, "Hmm, Saturday..." What does research on pauses suggest?', 'A "no" or a problem is probably coming', ['They are about to say yes happily', 'They did not hear the question', 'Pauses like this carry no meaning'],
          'Later studies of turn-taking found that answers that come after a longer pause are more often refusals or problems, so listeners read meaning even into small silences.']
      },
      rj: {
        1: ['同僚を土曜の勉強会にさそったら、1秒ほど間をおいて「うーん、土曜は…」と言われた。間についての研究から何が言える？', 'たぶん「いいえ」か、何か問題が来る', ['うれしそうに「はい」と言うところ', '質問が聞こえなかった', 'こういう間には何の意味もない'],
          'そのあとの順番の研究で、長めの間のあとの答えは、ことわりや問題であることが多いとわかった。だから聞き手は小さな沈黙にも意味を読む。']
      },
      x: [['In "On Talkativeness", Plutarch says the first evil that comes from being unable to keep silent is an inability to do what?', 'Listen', ['Read', 'Remember names', 'Write well'],
        'He calls it a "self-chosen deafness" of people who blame nature "for giving us one tongue and two ears": talkers talk to those who don’t listen and don’t listen to those who talk.'],
        ['Plutarch says that when a chatterer joins a gathering of friends, everyone goes quiet. Why, in his account?', 'They do not want to give the chatterer a chance to break in and take over', ['They are listening with respect', 'They are thinking hard about a question', 'They want the chatterer to start a speech'],
          'His point fits the turn-taking research: turns are a shared resource, and one person who grabs every turn can silence a whole group.']],
      xj: [['プルタルコスは「おしゃべりについて」で、だまっていられないことから来る最初の悪は、何ができなくなることだと言う？', '聞くこと', ['読むこと', '名前をおぼえること', 'うまく書くこと'],
        '彼はそれを「自分でえらんだ耳の不自由」と呼ぶ。「舌を1つ、耳を2つ」くれた自然を責める人たちだ。おしゃべりな人は、聞かない人に話し、話す人の話を聞かない。'],
        ['プルタルコスは、おしゃべりな人が友だちの集まりに入ってくると、みんながだまると書く。彼の説明では、なぜ？', 'おしゃべりな人に割りこんで話をうばうきっかけを与えたくないから', ['敬意をもって聞いているから', 'むずかしい問いを考えているから', 'おしゃべりな人に演説をはじめてほしいから'],
          '順番の研究と合う。順番はみんなの資源で、1人がすべての順番を取ると、グループ全体がだまってしまう。']],
      f: { tm: 'Example: "We chose a restaurant for the club dinner as a round: each of the five of us named one place and one reason before anyone spoke twice. Yuna, who usually says nothing, suggested a Vietnamese place because it is near the station for people who come late, and we chose it. The round took about four minutes, and two people said afterwards that they liked knowing when their turn would come."',
        tmj: '例：「サークルの食事会の店を順番制で決めた。5人それぞれ、だれかが2回話す前に、店を1つと理由を1つ言った。いつもは何も言わないユナが、遅れて来る人が駅から近いからとベトナム料理の店をあげ、そこに決まった。順番制は4分ほど。あとで2人が、自分の番がいつ来るかわかるのがよかったと言った。」',
        refs: ['T. Stivers et al. (2009), "Universals and cultural variation in turn-taking in conversation", Proceedings of the National Academy of Sciences 106(26), 10587–10592', 'Plutarch, "On Talkativeness", in Plutarch’s Morals, translated by A. R. Shilleto'] },
      ...RD(src(MOR + ', "On Talkativeness" (whole essay)', MORJ + '「おしゃべりについて」全部', GB(23639), 79,
        'Plutarch gives many reasons why talkers are not heard and many remedies. Choose two remedies and rewrite them as rules for a modern online meeting.',
        'おしゃべりな人がなぜ聞いてもらえないかの理由と、なおし方がたくさん出てくる。なおし方を2つえらび、今のオンライン会議の決まりとして書き直す。'),
        tb('ob', '11.3', 'Factors Affecting Communications and the Roles of Managers', '11-3-factors-affecting-communications-and-the-roles-of-managers', 8,
          'List the roles a manager plays in communication. Which role includes deciding who gets to speak in a meeting?',
          'マネジャーがコミュニケーションでになう役割をならべる。会議でだれが話すかを決めることは、どの役割に入る？'),
        tb('cs', '8.3', 'Communication and Technology', '8-3-communication-and-technology', 23,
          'Read the parts on netiquette, attention, participation and collaboration. In a group chat or video call, who gets the turns, and what rule would give slower speakers a fair turn?',
          'ネチケット・注意・参加・協力の部分を読む。グループチャットやビデオ通話で順番を取るのはだれか。ゆっくり話す人にも公平に順番が来る決まりを1つ考える。')),
      px: [['About how long is the typical gap between a yes-or-no question and its answer, across the ten languages?', 'About a fifth of a second (0.2 seconds).', 'A fifth.'],
        ['Why must people plan their reply while the other person is still talking?', 'Because the usual gap is shorter than the time it takes to plan a sentence from scratch.', 'Too short to start.'],
        ['Name the fastest and slowest languages on average in Stivers’ study.', 'Japanese was fastest (almost no gap); Danish was slowest (almost half a second).', 'J and D.'],
        ['Give two ways a quick-turn culture can hurt a second-language speaker in a group.', 'They keep losing the turn to faster speakers, and their pause may be read as disagreement or as having no ideas.', 'Lost turn, misread pause.'],
        ['Write the exact words you could say as a facilitator to open the turn to new voices.', 'For example: "Let us hear from someone who has not spoken yet. I will wait."', 'Invite and wait.'],
        ['Plutarch says nature gave us "one tongue and two ears". Turn this into one rule for a meeting.', 'For example: before speaking a second time, summarise what the last two speakers said.', 'Hear twice.']],
      pxj: [['10の言語で、はい・いいえの質問と答えの間はふつうどれくらい？', '約5分の1秒（0.2秒）。', '5分の1。'],
        ['相手がまだ話している間に返事を準備しなければならないのはなぜ？', 'ふつうの間が、ゼロから文を組み立てる時間より短いから。', '短すぎる。'],
        ['スタイヴァースの研究で、平均でいちばん速い言語と遅い言語は？', '速いのは日本語（ほとんど間がない）、遅いのはデンマーク語（0.5秒近く）。', '日とデ。'],
        ['順番が速い文化が、グループで第二言語の話し手に不利になる点を2つあげる。', '速い人に順番を取られつづけ、その間が反対や考えがない印と読まれることがある。', '順番と誤解。'],
        ['進行役として、まだ話していない人に順番をひらくために言うことばをそのまま書く。', 'たとえば：「まだ話していない人の声を聞きたいです。待ちますね。」', 'さそって待つ。'],
        ['プルタルコスは、自然は「舌を1つ、耳を2つ」くれたと言う。これを会議の決まり1つにする。', 'たとえば：2回目に話す前に、直前の2人の言ったことをまとめる。', '2回聞く。']]
    },
    las135u4: {
      w: [null,
        'Speakers who talked to good listeners described their attitudes in a more complex way, seeing both sides of their own view, and their views became less extreme.',
        'Feeling safe removes the need to defend; people then look at their own thoughts more openly, which is how listening changes minds without pushing.',
        'Paraphrasing first shows you heard the total meaning and lets the speaker correct you before you add your own view.',
        'In the studies, speakers with trained good listeners reported less anxiety and less defensiveness than speakers with distracted listeners.'],
      wj: [null,
        'よい聞き手と話した人は、自分の態度をより複雑に、自分の考えの両面を見ながら語り、考えのかたよりが小さくなった。',
        '安心すると守る必要がなくなり、自分の考えを開いた目で見られる。だから聞くことは、押さずに考えを変える。',
        '先に言い直すと、意味の全体を聞いたことが伝わり、自分の意見を足す前に相手がまちがいを直せる。',
        '研究では、訓練されたよい聞き手と話した人は、気のそれた聞き手と話した人より、不安も身がまえも少なかった。'],
      r: {
        0: ['Your friend tells you their internship ended badly. Which response follows Rogers and Farson’s idea of listening?', '"That sounds really disappointing. So the hardest part was being left out at the end?"', ['"Let me tell you what happened in my internship."', '"You should have talked to your boss earlier."', 'Nod silently while checking your phone'],
          'They describe listening as an action: hear both content and feeling, respond to the feeling, and check your understanding by putting it in your own words before adding your view.']
      },
      rj: {
        0: ['友だちが、インターンが悪い終わり方をしたと話す。ロジャーズとファーソンの「聞く」にそった返事は？', '「それはがっかりするね。いちばんつらかったのは、最後に外されたこと？」', ['「ぼくのインターンの話をさせて」', '「もっと早く上司に話せばよかったのに」', 'スマホを見ながらだまってうなずく'],
          '聞くことは行動だと2人は言う。内容と気持ちの両方を聞き、気持ちに応え、自分の意見を足す前に自分のことばで言い直してたしかめる。']
      },
      x: [['In "Of Hearing", Plutarch advises a young listener on what to do when a speaker finishes. What is his advice?', 'Not to jump in with an objection at once, but to give the speaker time to add to, change or take back what was said', ['Praise the speech loudly at once', 'Point out every mistake immediately', 'Leave before the questions start'],
        'Following Aeschines, he says to allow the speaker "to add... or to alter, or retract"; those who "turn too suddenly upon a speaker neither hear nor are heard themselves".'],
        ['What does Plutarch say about the questions a listener asks after a talk?', 'They should be of real consequence and not asked too often, since showing off with questions betrays conceit', ['Listeners should never ask anything', 'The more questions the better, on any topic', 'Only the oldest listener may ask'],
          'He warns against "impertinent questions and starting foolish doubts" and against asking too often, which "betrays somewhat of conceit and ostentation"; a good question serves the talk.']],
      xj: [['プルタルコスは「聞くことについて」で、話し手が話し終えた時に若い聞き手がすべきことを助言する。どんな助言？', 'すぐに反論せず、話し手が言ったことにつけ足し、変え、取り消す時間を与える', ['すぐに大声でほめる', 'まちがいをすぐに全部指摘する', '質問がはじまる前に帰る'],
        'アイスキネスにならい、話し手に「つけ足し、変え、取り消す」時間をあげよと言う。「話し手にいきなり向かっていく人は、聞くことも聞かれることもない」。'],
        ['講義のあとで聞き手がする質問について、プルタルコスは何と言う？', '本当に大事な質問にし、聞きすぎないこと。質問で目立とうとするのはうぬぼれの表れ', ['聞き手は何も聞いてはいけない', 'どんな話題でも、質問は多いほどよい', 'いちばん年上の聞き手だけが聞いてよい'],
          '「場ちがいな質問やくだらない疑問で脇道にそらす」ことと、聞きすぎることを戒める。それは「うぬぼれと見せびらかし」を表す。よい質問は話のためのもの。']],
      f: { tm: 'Example: "My roommate complained about her part-time job. For three minutes I gave no advice. I said, "That sounds exhausting," and later, "So the worst part is that the schedule changes every week?" She said, "Exactly," and then, without my help, said that maybe she should ask for a fixed shift. Usually I give advice in the first minute, and she ends up defending the job instead."',
        tmj: '例：「ルームメイトがアルバイトの不満を話した。3分間、助言はしなかった。「それはつかれるね」と言い、あとで「いちばんいやなのは、毎週シフトが変わること？」と言い直した。彼女は「そう！」と言い、わたしが何も言わないうちに、決まったシフトをたのんでみようかなと言った。いつもは1分で助言して、彼女はかえってバイトをかばってしまう。」',
        refs: ['C. R. Rogers and R. E. Farson (1957), Active Listening, Industrial Relations Center, University of Chicago', 'G. Itzchakov, A. Kluger and D. Castro (2017), "I Am Aware of My Inconsistencies but Can Tolerate Them", Personality and Social Psychology Bulletin 43(1), 105–120', 'Plutarch, "Of Hearing", translated by T. Hoy, in Plutarch’s Essays and Miscellanies, Vol. 1, ed. W. W. Goodwin'] },
      ...RD(src('Plutarch, "Of Hearing", translated by Thomas Hoy, in Plutarch’s Essays and Miscellanies, Vol. 1, ed. W. W. Goodwin (whole essay)', 'プルタルコス「聞くことについて」（T・ホイ英訳。W・W・グッドウィン編『プルタルコス随筆集』第1巻）全部', GB(78134), 62,
        'Plutarch gives a young man rules for listening to a lecture. List five of them and mark which ones match Rogers and Farson’s active listening.',
        '講義を聞く若者への決まりがたくさん出てくる。5つならべ、ロジャーズとファーソンの積極的な聞き方に合うものに印をつける。'),
        tb('ob', '11.5', 'The Major Channels of Management Communication Are Talking, Listening, Reading, and Writing', '11-5-the-major-channels-of-management-communication-are-talking-listening-reading-and-writing', 26,
          'Find what the section says about how much of the day managers spend listening and talking. Write two listening habits from it that you could practise this week.',
          'マネジャーが1日のどれだけを聞くことと話すことに使うかを、この節からさがす。今週ためせる聞き方の習慣を2つ書く。'),
        qp('ob', 11, 'cc', 'Read the critical thinking case and answer its questions. Where would better listening have changed the outcome?', '章末のケースを読んで問いに答える。よく聞いていれば結果が変わったのはどこ？')),
      px: [['Name Rogers and Farson’s three listening habits.', 'Listen for the total meaning (content and feeling), respond to feelings, and check your understanding by paraphrasing.', 'Meaning, feeling, check.'],
        ['Your friend says, "I studied all week and still failed." Write a reply that responds to the feeling.', 'For example: "You put in so much work, so that must feel really unfair and discouraging."', 'Name the feeling.'],
        ['Paraphrase: "The new manager changes the plan every day and never explains why."', 'For example: "So it is hard to plan your work because the plan keeps changing without reasons?"', 'Your own words.'],
        ['What happened to speakers’ attitudes when they talked to good listeners?', 'They saw both sides of their own view (more complex) and became less extreme.', 'Complex, less extreme.'],
        ['Plutarch advises letting a speaker "add... or alter, or retract" before you object. Why might that help both people?', 'The speaker can correct or soften a point themselves, which saves face and often removes the need for the objection.', 'Self-correction.'],
        ['Explain in one sentence why listening is "one of the few tools that actually changes how people think".', 'Feeling heard lowers defensiveness, and only a person who is not defending can look openly at their own view.', 'Safe, then open.']],
      pxj: [['ロジャーズとファーソンの聞き方の3つの習慣をあげる。', '意味の全体（内容と気持ち）を聞く、気持ちに応える、言い直して理解をたしかめる。', '意味・気持ち・確認。'],
        ['友だちが「1週間勉強したのに落ちた」と言う。気持ちに応える返事を書く。', 'たとえば：「あんなにがんばったのに。すごく不公平で、がっかりするよね。」', '気持ちに名前を。'],
        ['言い直す：「新しいマネジャーは毎日計画を変えて、理由を言わない。」', 'たとえば：「理由なしに計画が変わりつづけるから、仕事の予定が立てにくいってこと？」', '自分のことばで。'],
        ['よい聞き手と話した人の態度はどうなった？', '自分の考えの両面を見るようになり（複雑に）、かたよりが小さくなった。', '複雑に、穏やかに。'],
        ['プルタルコスは、反論の前に話し手に「つけ足し、変え、取り消す」時間をあげよと言う。それが両方の助けになるのはなぜ？', '話し手が自分で直したりやわらげたりでき、面目が保たれ、反論が要らなくなることも多い。', '自分で直す。'],
        ['聞くことが「考えを本当に変える数少ない道具の1つ」である理由を1文で説明する。', '聞いてもらえたと感じると身がまえがとけ、守っていない人だけが自分の考えを開いた目で見られる。', '安心、それから開く。']]
    },
    las135u5: {
      w: ['Domination: one side wins. Compromise: each side gives up part of what it wants. Integration: a new answer that gives both sides what they really need.',
        'Opening a window in the empty next room gave one person fresh air and kept the cold draft off Follett; nobody gave anything up.',
        null,
        'A compromise leaves both sides partly unsatisfied, so the same conflict often comes back later.',
        'Headphones meet both real needs, music and quiet, instead of cutting each demand in half.'],
      wj: ['支配：片方が勝つ。妥協：両方が望むものの一部をあきらめる。統合：両方が本当に必要なものを得る新しい答え。',
        'だれもいないとなりの部屋の窓をあけると、1人は新しい空気を、フォレットは冷たい風をさけることができた。だれも何もあきらめなかった。',
        null,
        '妥協では両方とも少し満たされないので、同じ対立があとでまたもどってくることが多い。',
        'ヘッドホンは、音楽と静けさという本当の必要を両方みたす。どちらの要求も半分に切らない。'],
      r: {
        2: ['A team argues: one member insists on meeting at 9 a.m., another at 7 p.m. What should a facilitator following Follett ask first?', '"What does each of you need from the meeting time?"', ['"Can we split the difference and meet at 2 p.m.?"', '"Who is more senior?"', '"Let’s vote and move on."'],
          'Integration begins under the demand: perhaps one needs evenings free and the other needs a decision before a deadline. Only when the needs are known can a new option appear.']
      },
      rj: {
        2: ['チームでもめている。1人は朝9時の会議を、もう1人は夜7時を言いはる。フォレットにならう進行役が最初に聞くべきことは？', '「会議の時間について、それぞれ何が必要ですか？」', ['「間をとって午後2時にしませんか？」', '「どちらが先輩ですか？」', '「投票して次に進みましょう」'],
          '統合は要求の下から始まる。1人は夜を空けておきたく、もう1人はしめきり前に決めたいのかもしれない。必要がわかって初めて、新しい案が見えてくる。']
      },
      x: [['In The New State (1918), Follett writes that compromise "is still on the same plane as fighting". What does she mean?', 'Compromise keeps the same fixed demands and only divides them, so nothing new is created', ['Compromise is a kind of war and should be punished', 'Compromise always leads to violence', 'Compromise is better than integration'],
        'For Follett, fighting and compromise both treat the demands as fixed; integration changes the question so that a new idea can serve both sides.'],
        ['"The only use for my difference is to join it with other differences," Follett writes. Which meeting practice fits this?', 'Asking each person to say what they see differently, then building a proposal that uses those differences', ['Asking everyone to keep their differences private to save time', 'Letting the majority view stand without discussion', 'Choosing the most senior person’s idea'],
          'She says she goes to a committee meeting not "merely to give my own ideas" but so that all can create a common idea; difference is the material for that.']],
      xj: [['フォレットは『新しい国家』（1918年）で、妥協は「まだ戦いと同じ面にある」と書く。どういう意味？', '妥協は決まった要求をそのまま分けるだけなので、何も新しいものが生まれない', ['妥協は戦争の一種で、罰するべきだ', '妥協はいつも暴力につながる', '妥協は統合よりよい'],
        'フォレットにとって、戦いも妥協も要求を決まったものとしてあつかう。統合は問いそのものを変え、両方に役立つ新しい考えを生む。'],
        ['フォレットは「わたしのちがいの唯一の使い道は、ほかのちがいとつなぐことだ」と書く。これに合う会議のやり方は？', '一人ひとりにちがって見えている点を言ってもらい、そのちがいを使って案を組み立てる', ['時間の節約のため、ちがいは言わずにおく', '話し合わずに多数の意見で決める', 'いちばん先輩の人の案をえらぶ'],
          '委員会に行くのは「自分の考えを言うためだけ」ではなく、みなで共通の考えをつくるためだと言う。ちがいはそのための材料。']],
      f: { tm: 'Example: "My sister wants the TV news on at 7 p.m.; I want quiet in the same room to study. Her need under the demand: to know the day’s events before bed. My need: one hour without noise for my assignment. Integrated option: she watches the news on her tablet with earphones, and we watch the weekend program together. We have not tried it yet, but she said the earphone idea was fine."',
        tmj: '例：「姉は夜7時にテレビのニュースを見たい。わたしは同じ部屋で静かに勉強したい。姉の要求の下の必要：寝る前にその日のできごとを知ること。わたしの必要：課題のための静かな1時間。統合の案：姉はタブレットとイヤホンでニュースを見て、週末の番組はいっしょに見る。まだためしていないが、姉はイヤホンの案でいいと言った。」',
        refs: ['M. P. Follett (1925), "Constructive Conflict", in H. C. Metcalf and L. Urwick (eds.) (1940), Dynamic Administration: The Collected Papers of Mary Parker Follett', 'M. P. Follett (1918), The New State, Chapters II–III'] },
      ...RD(src('M. P. Follett (1918), The New State, Chapters II and III "The Group Process: The Collective Idea"', 'M・P・フォレット『新しい国家』（1918年）第2・3章「集団の過程：集団の考え」', GB(73755), 52,
        'Follett says she goes to a committee meeting not "merely to give my own ideas". What does she say a meeting is for, and why does she reject compromise as its goal?',
        'フォレットは、委員会に行くのは「自分の考えを言うためだけ」ではないと言う。会議は何のためにあると言い、なぜ妥協を目標にしないのか。'),
        tb('ob', '14.3', 'Resolving Conflict in Organizations', '14-3-resolving-conflict-in-organizations', 13,
          'Read "Common Strategies that Seldom Work" and "Strategies for Reducing Conflict". Which of them are domination or splitting the difference, in Follett’s terms?',
          '「あまりうまくいかないよくあるやり方」と「対立をへらすやり方」を読む。フォレットのことばでいうと、どれが支配で、どれが間をとる妥協？'),
        tb('ob', '14.4', 'Negotiation Behavior', '14-4-negotiation-behavior', 33,
          'Compare distributive and integrative bargaining in the table. Which is closest to Follett’s integration, and what does it need that the other does not?',
          '表の分配型交渉と統合型交渉をくらべる。フォレットの統合にいちばん近いのはどちらで、もう一方にない何が要る？'),
        qp('ob', 14, 'cr', 'Answer the chapter review questions on conflict and negotiation without looking back.', '章末の復習問題（対立と交渉）に、見返さずに答える。', 10),
        qp('ob', 14, 'md', 'Work through the managerial decision exercises. For one, write each side’s need under its demand.', '章末の判断の練習をする。1つえらび、それぞれの要求の下の必要を書く。', 10)),
      px: [['Name Follett’s three ways of settling a conflict.', 'Domination, compromise and integration.', 'D, C, I.'],
        ['In the library story, what did each person really need under their demand?', 'One needed fresh air; Follett needed to avoid a cold draft on herself.', 'Under the window.'],
        ['A shop and a café share one small parking area; the shop needs spaces in the morning, the café in the evening. Find an integrative answer.', 'Share by time: shop customers park in the morning, café customers in the evening, with signs showing the hours.', 'Different times.'],
        ['Give one reason integration does not always work.', 'Sometimes the real needs truly clash, for example both need the same thing at the same time, so a fair compromise is the best available.', 'A real clash.'],
        ['Rewrite this demand as a need: "I want the meeting moved to Friday."', 'For example: "I need enough time after Wednesday’s data comes in to prepare."', 'Why underneath?'],
        ['Why does the lecture call difference "material for invention"?', 'Two different needs set the conditions a new solution must meet, which pushes people to find options neither had thought of.', 'Conditions.']],
      pxj: [['フォレットの対立の3つの決め方をあげる。', '支配・妥協・統合。', '3つ。'],
        ['図書館の話で、それぞれが要求の下で本当に必要だったものは？', '1人は新しい空気、フォレットは自分に冷たい風が当たらないこと。', '窓の下。'],
        ['店とカフェが小さな駐車場を共有している。店は朝、カフェは夜に場所が要る。統合の答えを考える。', '時間で分ける：朝は店の客、夜はカフェの客。時間を書いた看板を出す。', 'ちがう時間。'],
        ['統合がいつもうまくいくとは限らない理由を1つあげる。', '本当の必要がぶつかることもある（同じ時に同じものが要るなど）。その時は公平な妥協がいちばんよい。', '本当のぶつかり。'],
        ['この要求を必要に書き直す：「会議を金曜に移してほしい。」', 'たとえば：「水曜にデータが来てから、準備する時間が十分ほしい。」', '下にある理由。'],
        ['講がちがいを「発明の材料」と呼ぶのはなぜ？', '2つのちがう必要が、新しい答えのみたすべき条件になり、どちらも考えつかなかった案をさがす力になるから。', '条件。']]
    },
    las135u6: {
      w: ['Trying to explain each step showed people the gaps in their knowledge; they rated their understanding lower and moved toward the middle.',
        'Listing reasons only rehearses your own side, so it reveals no gaps and does not soften the position.',
        'We feel we know how things work partly because the people around us seem to know, and we rarely test ourselves by explaining the mechanism.',
        'The six policies included a cap-and-trade system for carbon emissions and a single-payer health-care system.',
        null],
      wj: ['一歩ずつ説明しようとすると、知識のすきまが見えた。自分の理解の点を下げ、立場が真ん中に寄った。',
        '理由をならべるのは自分の側のおさらいにすぎず、すきまが見えないので、立場はやわらがない。',
        'まわりの人がわかっていそうなので、自分もわかっている気になる。しくみを説明して自分をためすことは、めったにない。',
        '6つの政策には、炭素の排出量取引と、単一支払者の医療制度があった。',
        null],
      r: {
        4: ['Your uncle says at dinner that a new tax on sugary drinks "will obviously fix obesity". Which response uses this lecture’s tool?', '"Interesting. How exactly would it work, step by step, from the tax to people’s weight?"', ['"That’s nonsense and you know it."', '"List all your reasons for believing that."', '"Let’s not talk about politics."'],
          'Asking for the mechanism is a question, not an attack, and it often brings both people to a more modest level. Asking for reasons would only rehearse his side.']
      },
      rj: {
        4: ['夕食で、おじが「あまい飲みものへの新しい税で、肥満はもちろん解決する」と言う。この講の道具を使った返事は？', '「おもしろいね。税から人の体重まで、一歩ずつ、具体的にどう効くの？」', ['「ばかげてる、わかってるでしょ」', '「そう思う理由を全部あげてみて」', '「政治の話はやめようよ」'],
          'しくみを聞くのは攻撃ではなく問いで、2人ともより謙虚なところに降りてくることが多い。理由を聞くと、おじの側のおさらいになるだけ。']
      },
      x: [['Locke writes that some people "talk with only one sort of men, and read only one sort of books". What is the result, in his view?', 'They meet only one sort of notions and stay in a small corner of the intellectual world', ['They become experts in every field', 'They lose the ability to read', 'They always win their arguments'],
        'He compares them to traders who stay in "some little creek" and never venture into "the great ocean of knowledge".'],
        ['Locke offers "one mark by which prejudice can be recognised". What is it?', 'Being unable to bear any opposition to your opinion and refusing to put it to the test', ['Holding any opinion strongly', 'Changing your mind too often', 'Reading old books'],
          'If an opinion is well supported, why fear testing it? Avoiding the test shows that one seeks "the quiet enjoyment of an opinion", not evidence.']],
      xj: [['ロックは、「1種類の人とだけ話し、1種類の本だけを読む」人がいると書く。その結果は？', '1種類の考えにしか出会わず、知の世界の小さなすみにとどまる', ['あらゆる分野の専門家になる', '本が読めなくなる', '議論にいつも勝つ'],
        'ロックは彼らを、「小さな入り江」から出ず、「知の大海」に乗り出さない商人にたとえる。'],
        ['ロックは「偏見を見分ける1つの印」をあげる。それは何？', '自分の意見への反対にまったくたえられず、ためしにかけるのをこばむこと', ['何かの意見を強く持つこと', '考えを変えすぎること', '古い本を読むこと'],
          'よく支えられた意見なら、なぜためすのをこわがるのか。ためしをさけるのは、証拠ではなく「意見を静かに楽しむこと」を求めている印。']],
      f: { tm: 'Example: "Opinion: the city should make buses free. Before: 6/10. Chain: 1) the city stops charging fares; 2) more people ride, especially short trips; 3) some drivers leave their cars at home; 4) fewer cars at rush hour make the roads faster; 5) the lost fare money comes from taxes. At step 3 I realised I do not know how many new riders would come from cars rather than from walking. After: 4/10. I still support it, but now I want data from cities that tried it."',
        tmj: '例：「意見：市はバスを無料にすべき。前：6/10。流れ：1）市が運賃をとるのをやめる　2）短い移動を中心に乗る人がふえる　3）車を家に置いていく人が出る　4）ラッシュの車がへって道が速くなる　5）運賃の分は税でまかなう。3で、新しい乗客のうち歩く人ではなく車の人がどれだけかを知らないと気づいた。あと：4/10。まだ賛成だが、ためした都市のデータを見たい。」',
        refs: ['P. Fernbach, T. Rogers, C. Fox and S. Sloman (2013), "Political Extremism Is Supported by an Illusion of Understanding", Psychological Science 24(6), 939–946', 'J. Locke (1706), Of the Conduct of the Understanding (version by J. Bennett, Early Modern Texts)'] },
      ...RD(src('J. Locke (1706), Of the Conduct of the Understanding, version in modern English by Jonathan Bennett (Early Modern Texts), sections 1–4 and 10–12', 'J・ロック『知性の導き方』（1706年、J・ベネットの現代英語版）1〜4節と10〜12節', LOCKE, 36,
        'Copy Locke’s "one mark" of prejudice. Then test one of your own opinions against it: could you listen calmly to the best case against it?',
        'ロックの偏見の「1つの印」を写す。それから自分の意見を1つそれでためす：反対のいちばん強い言い分を、落ち着いて聞けるか。'),
        tb('cs', '7.4', 'Critical Thinking', '7-4-critical-thinking', 12,
          'Use the section’s steps (question everything, limit your assumptions, recognise your own biases) on one opinion you hold strongly. Which step was hardest?',
          'この節の手順（すべてを問う・思いこみをへらす・自分のかたよりに気づく）を、自分の強い意見1つに使う。いちばんむずかしかった手順は？'),
        tb('cs', '7.3', 'Analytical Thinking', '7-3-analytical-thinking', 11,
          'Break one policy you support into its component parts, as the section shows. Which part could you not explain?',
          'この節のやり方で、自分の支持する政策を1つ部品に分ける。説明できなかった部品は？'),
        tb('ob', '6.5', 'Improving the Quality of Decision-Making', '6-5-improving-the-quality-of-decision-making', 27,
          'Find the techniques for better individual decisions in the summary table. Which one would catch an illusion of understanding before a decision is made?',
          'まとめの表から、ひとりの判断をよくするやり方をさがす。判断の前に「わかったつもり」を見つけられるのはどれ？'),
        qp('cs', 7, 're', 'Answer the Rethinking questions on how you think, and compare with your answers at the start of the chapter.', 'Rethinking の問いに答え、章のはじめの自分の答えとくらべる。', 5),
        qp('ob', 6, 'cc', 'Read the critical thinking case and answer its questions. Where did the decision makers assume they understood more than they did?', '章末のケースを読んで問いに答える。判断した人が、わかっている以上にわかっているつもりだったのはどこ？')),
      px: [['What two things did people rate before and after trying to explain a policy?', 'How well they understood it, and how strongly they supported or opposed it.', 'Understanding and position.'],
        ['Why does listing reasons not moderate a position?', 'It rehearses your own side and reveals nothing about what you do not know of how the policy works.', 'Rehearsal.'],
        ['Write a three-step mechanism for "a higher minimum wage reduces poverty", and mark one step you are unsure about.', 'For example: low-paid workers’ wages rise → their household income rises → fewer households fall below the poverty line. Unsure: whether some employers cut hours or jobs, which could undo step 2.', 'Step by step.'],
        ['Turn this attack into a mechanism question: "Your plan is stupid."', 'For example: "Can you walk me through how the plan would work, step by step?"', 'How, not why.'],
        ['Choose an everyday object (a zip, a bicycle, a toilet). Rate your understanding, explain it step by step, then rate it again. What usually happens?', 'The second rating is usually lower, because trying to explain shows the gaps.', 'Try it.'],
        ['Locke says prejudice shows when someone cannot bear opposition. Write one sentence you could say to test your own view in a discussion.', 'For example: "What is the strongest point against my view? Let me try to state it fairly."', 'Invite the test.']],
      pxj: [['政策を説明しようとする前とあとで、人は何と何に点をつけた？', 'どれだけ理解しているかと、どれだけ強く賛成・反対か。', '理解と立場。'],
        ['理由をならべても立場がやわらがないのはなぜ？', '自分の側のおさらいになるだけで、政策のしくみについて知らないことが何も見えないから。', 'おさらい。'],
        ['「最低賃金を上げると貧困がへる」の3段のしくみを書き、自信のない段に印をつける。', 'たとえば：低い賃金の人の時給が上がる → 世帯の収入が上がる → 貧困線より下の世帯がへる。自信がない所：一部の雇い主が時間や仕事をへらし、2段目を打ち消すかどうか。', '一歩ずつ。'],
        ['この攻撃を、しくみをたずねる問いにする：「きみの計画はばかげている。」', 'たとえば：「その計画がどう動くのか、一歩ずつ説明してもらえる？」', 'なぜではなく、どう。'],
        ['身のまわりの物（ファスナー・自転車・トイレ）を1つえらぶ。理解の点をつけ、一歩ずつ説明し、もう一度点をつける。ふつう何が起きる？', '2回目の点のほうが低くなることが多い。説明しようとするとすきまが見えるから。', 'ためす。'],
        ['ロックは、反対にたえられない時に偏見が表れると言う。話し合いで自分の考えをためすのに言える1文を書く。', 'たとえば：「わたしの考えへのいちばん強い反論は何だろう。公平に言ってみるね。」', 'ためしをまねく。']]
    },
    las135u7: {
      w: [null,
        'Framing same-sex couples as proud fellow citizens who contribute to the country spoke to loyalty and patriotism, values these readers already held.',
        'Reframing changes the language of the case, not the position: it connects what you honestly believe to what the listener already values.',
        'Moral foundations research finds that some people weigh mainly fairness and harm, while others also give heavy weight to loyalty, authority and purity.',
        null],
      wj: [null,
        '同性のカップルを、国に貢献するほこり高い同じ市民としてえがくと、読み手がもともと持つ忠誠と愛国の価値にとどいた。',
        '言い直しで変わるのは主張のことばで、立場ではない。自分が正直に信じることを、相手がもう大事にしている価値につなぐ。',
        '道徳の基盤の研究では、おもに公平と害を重く見る人と、それに加えて忠誠・権威・清らかさも重く見る人がいる。',
        null],
      r: {
        0: ['A student who cares most about fairness writes an argument to persuade a classmate who values loyalty and tradition. What will the student most likely do, according to the research?', 'Argue from fairness, the student’s own value', ['Argue from loyalty without being told', 'Use no values at all', 'Use only statistics'],
          'Feinberg and Willer found that people almost always argue from their own moral values, even when they are trying to persuade the other side.'],
        4: ['Your friend plans to persuade a conservative uncle by praising traditions that your friend thinks are harmful. Is this moral reframing?', 'No: reframing must use arguments you can honestly make, and pretending to share values is manipulation', ['Yes: any argument in the listener’s values counts', 'Yes, as long as it works', 'No, because reframing uses only numbers'],
          'The researchers stress that the argument must be something you can honestly say; reframing translates your real case, it does not invent a fake one.']
      },
      rj: {
        0: ['公平さをいちばん大事にする学生が、忠誠と伝統を大事にするクラスメートを説得する文を書く。研究によると、この学生がいちばんしそうなことは？', '自分の価値である公平さから論じる', ['言われなくても忠誠から論じる', '価値をまったく使わない', '数字だけを使う'],
          'ファインバーグとウィラーは、相手を説得しようとする時でさえ、人はほとんどいつも自分の道徳の価値から論じることを見つけた。'],
        4: ['友だちが、保守的なおじを説得するために、自分では害があると思っている伝統をほめるつもりだ。これは道徳の言い直し？', 'ちがう。言い直しは正直に言える論だけを使う。価値を共有するふりは操作', ['そう。相手の価値を使う論ならすべて入る', 'そう。うまくいけばよい', 'ちがう。言い直しは数字だけを使うから'],
          '研究者は、論は正直に言えるものでなければならないと強調する。言い直しは本当の主張を訳すことで、にせの主張をつくることではない。']
      },
      x: [['In his 1842 temperance address, Lincoln quotes the maxim that "a drop of honey catches more flies than a gallon of gall". What is the "drop of honey", in his words?', 'First convincing the person that you are his sincere friend', ['Offering free drinks', 'Promising money', 'Telling a good joke'],
        'Lincoln: "If you would win a man to your cause, first convince him that you are his sincere friend. Therein is a drop of honey that catches his heart, which... is the great highroad to his reason."'],
        ['Why, according to Lincoln, had the earlier champions of temperance (preachers, lawyers and hired agents) often failed?', 'A "want of approachability": people thought they had no sympathy with those they wanted to persuade', ['They did not know enough facts', 'They spoke too quietly', 'They used too many numbers'],
          'He adds that when reformers denounced drinkers and sellers, the other side met "denunciation with denunciation"; the reformed drinkers of the Washingtonian movement could speak as friends.']],
      xj: [['1842年の禁酒の演説で、リンカーンは「1滴のはちみつは1ガロンの胆汁よりも多くのハエをとらえる」という格言を引く。彼のことばで「1滴のはちみつ」とは？', 'まず、自分が相手の誠実な友だと相手にわかってもらうこと', ['ただで飲みものを出すこと', 'お金を約束すること', 'おもしろい冗談を言うこと'],
        'リンカーン：「人を自分の側に引き入れたいなら、まず自分が彼の誠実な友だと納得させよ。そこに彼の心をとらえる1滴のはちみつがある。心は…彼の理性にいたる大通りだ。」'],
        ['リンカーンによると、それまでの禁酒の旗手（説教師・弁護士・やとわれた運動員）がよく失敗したのはなぜ？', '「近づきやすさの欠如」：説得したい相手に共感を持っていないと思われていた', ['事実を十分知らなかった', '声が小さすぎた', '数字を使いすぎた'],
          '改革者が飲む人や売る人を責めると、相手は「非難には非難で」返した。立ち直った元の酒飲みたちのワシントン派は、友として話すことができた。']],
      f: { tm: 'Example: "My view: our town should build bike lanes. In my own values (harm and fairness): fewer children will be hurt, and people without cars get a safe way to work. Reframed for my neighbour, who values tradition and local pride: bike lanes bring people back to the old market street and help the family shops that made this town. I can say this honestly, because I really do want the market street to survive. My neighbour said, "That is a better argument than the safety one.""',
        tmj: '例：「わたしの意見：町に自転車道をつくるべき。自分の価値（害と公平）で：けがをする子どもがへり、車のない人も安全に通勤できる。伝統と地元へのほこりを大事にするとなりの人の価値で言い直す：自転車道は古い市場通りに人をもどし、この町をつくってきた家族の店を助ける。市場通りに残ってほしいと本当に思っているので、正直に言える。となりの人は「安全の話よりいい論だね」と言った。」',
        refs: ['M. Feinberg and R. Willer (2015), "From Gulf to Bridge: When Do Moral Arguments Facilitate Political Influence?", Personality and Social Psychology Bulletin 41(12), 1665–1681', 'J. Haidt (2012), The Righteous Mind: Why Good People Are Divided by Politics and Religion', 'A. Lincoln (1842), Address before the Springfield Washingtonian Temperance Society'] },
      ...RD(src('A. Lincoln (1842), "Address before the Springfield Washingtonian Temperance Society, February 22, 1842", in The Papers and Writings of Abraham Lincoln, Vol. 1, ed. A. B. Lapsley', 'A・リンカーン「スプリングフィールド・ワシントン派禁酒協会での演説」（1842年2月22日。A・B・ラプスリー編『リンカーン文書集』第1巻）', GB(2653), 32,
        'Find the "drop of honey" passage. Lincoln explains why the old reformers failed and why the reformed drinkers succeeded. Restate his reasons with this lecture’s ideas: whose values, whose language?',
        '「1滴のはちみつ」の所をさがす。昔の改革者が失敗し、立ち直った元の酒飲みが成功した理由をリンカーンが説明する。この講の考え（だれの価値で、だれのことばで）で言い直す。'),
        tb('ps', '12.3', 'Attitudes and Persuasion', '12-3-attitudes-and-persuasion', 20,
          'Read about the central and peripheral routes to persuasion. Is moral reframing a central or a peripheral route? Argue for your answer.',
          '説得の中心ルートと周辺ルートを読む。道徳の言い直しはどちらのルート？自分の答えの理由を書く。'),
        tb('wg', '9.1', 'Breaking the Whole into Its Parts', '9-1-breaking-the-whole-into-its-parts', 7,
          'Find the rhetorical strategies and logical fallacies listed. Which fallacy would a dishonest "reframing" fall into?',
          'あげられたレトリックのやり方と論理のまちがいをさがす。不正直な「言い直し」はどのまちがいにあたる？'),
        tb('wg', '9.3', 'Glance at Genre: Rhetorical Strategies', '9-3-glance-at-genre-rhetorical-strategies', 16,
          'Find the rhetorical appeals in this section. Which appeal does moral reframing mainly use, and what keeps it from becoming manipulation?',
          'この節のレトリックのうったえかけをさがす。道徳の言い直しがおもに使うのはどれで、操作にならないために何が要る？'),
        qp('ps', 12, 'rq', 'Answer the review questions on social psychology without looking back.', '章末の復習問題（社会心理学）に、見返さずに答える。'),
        qp('ps', 12, 'ct', 'Answer the critical thinking questions. For one of them, write how a person with different moral values might answer.', '章末の考える問いに答える。1つえらび、ちがう道徳の価値を持つ人ならどう答えるか書く。')),
      px: [['Name the values that some people weigh heavily besides fairness and harm.', 'Loyalty, respect for authority and purity.', 'Three more.'],
        ['Why do most arguments fail to persuade the other side, according to Feinberg and Willer?', 'People argue from their own moral values, which the other side may not weigh as heavily.', 'Own values.'],
        ['Reframe "We must cut emissions to protect poor countries" for a listener who values purity and tradition.', 'For example: "Clean air and water protect the land our grandparents farmed and keep our home pure for our children."', 'Clean, heritage.'],
        ['Reframe "We need a stronger army" for a listener who values fairness.', 'For example: "The army gives young people from poor families training, a career and the same chances as everyone else."', 'Equal chance.'],
        ['Write a test you can use to check that a reframed argument is honest.', 'Would I still make this argument to a friend who shares my values? If I do not believe it, it is manipulation, not reframing.', 'Would you say it anyway?'],
        ['Lincoln says to convince a man first "that you are his sincere friend". Connect this to the listening lecture.', 'Feeling that you are on his side lowers his defences, just as good listening makes speakers less defensive and more open.', 'Defences down.']],
      pxj: [['公平と害のほかに、重く見る人がいる価値をあげる。', '忠誠・権威への敬意・清らかさ。', 'あと3つ。'],
        ['ファインバーグとウィラーによると、多くの論が相手を説得できないのはなぜ？', '人は自分の道徳の価値から論じるが、相手はその価値をそれほど重く見ていないことがあるから。', '自分の価値。'],
        ['「貧しい国を守るため排出をへらすべき」を、清らかさと伝統を大事にする人に向けて言い直す。', 'たとえば：「きれいな空気と水は、祖父母が耕した土地を守り、子どもたちのために家を清らかに保つ。」', '清らかさ・受けつぐもの。'],
        ['「もっと強い軍が必要だ」を、公平さを大事にする人に向けて言い直す。', 'たとえば：「軍は、貧しい家の若者に訓練と仕事と、ほかの人と同じチャンスをあたえる。」', '同じチャンス。'],
        ['言い直した論が正直かどうかをたしかめる問いを書く。', '同じ価値を持つ友だちにも、この論を言うだろうか。自分が信じていないなら、言い直しではなく操作。', 'それでも言う？'],
        ['リンカーンは、まず「自分が誠実な友だ」と納得させよと言う。これを聞く講とつなぐ。', '自分の味方だと感じると身がまえが下がる。よく聞くと話し手が身がまえずに開くのと同じ。', '身がまえを下げる。']]
    },
    las135u8: {
      w: [null,
        'Receptive writers were rated as more desirable teammates and more trustworthy even when they disagreed just as strongly.',
        'On Wikipedia talk pages, editors whose language was more receptive were less likely to become targets of personal attacks later.',
        null,
        'Receptiveness is about showing that you heard the other person; your position can stay exactly the same.'],
      wj: [null,
        '受けとめる書き方をした人は、同じくらい強く反対していても、いっしょに働きたい人・信頼できる人と見られた。',
        'ウィキペディアのノートページで、受けとめることばを使う編集者ほど、あとで個人攻撃の的になりにくかった。',
        null,
        '受けとめるとは、相手の話を聞いたと示すこと。自分の立場はそのままでよい。'],
      r: {
        0: ['Your classmate writes in a group chat, "Your plan won’t work." Which reply uses receptive language while still disagreeing?', '"I understand you’re worried about the cost. It seems to me it could work if we start small, and we both want to stay within budget."', ['"You’re wrong, and everyone knows it."', '"Fine, whatever you want."', '"That is not a smart thing to say."'],
          'It acknowledges the other view, hedges ("it seems") and points to a shared goal, yet keeps the disagreement. Giving in ("whatever you want") is not receptiveness.'],
        3: ['A reviewer must tell an author that a conclusion goes too far. Which sentence is an example of hedging?', '"It seems that the data may not support such a strong conclusion."', ['"Your conclusion is wrong."', '"Everyone knows this is false."', '"You clearly did not read the data."'],
          'Hedges such as "it seems" and "perhaps" signal that you might be wrong, which makes the other person less defensive without hiding your point.']
      },
      rj: {
        0: ['クラスメートがグループチャットに「きみの計画はうまくいかない」と書く。反対しながらも受けとめることばを使った返事は？', '「費用が心配なんだね。小さく始めればうまくいくかもと思う。予算内におさめたいのは2人とも同じだし。」', ['「まちがってるよ。みんな知ってる」', '「いいよ、好きにして」', '「それは賢い言い方じゃないね」'],
          '相手の見方を認め、ぼかし（「かも」）を使い、共通の目標を示しながら、反対は保っている。言いなりになる（「好きにして」）のは受けとめることではない。'],
        3: ['査読者が、著者の結論は言いすぎだと伝えなければならない。ぼかしの例はどれ？', '「データはそこまで強い結論を支えていないかもしれないように見えます。」', ['「あなたの結論はまちがいです。」', '「これがまちがいなのはみんな知っています。」', '「データを読んでいないのは明らかです。」'],
          '「〜ように見える」「たぶん」などのぼかしは、自分がまちがっているかもしれないと示す。言いたいことはかくさずに、相手の身がまえを下げる。']
      },
      x: [['In his Autobiography, Franklin says he stopped using words such as "certainly" and "undoubtedly". What did he use instead?', '"I conceive", "I apprehend", "I imagine", or "it so appears to me at present"', ['"Everyone knows"', '"Obviously"', '"As I have proven"'],
        'He made the change after a friend told him he was "overbearing, and rather insolent" in conversation; afterwards his opinions met "a readier reception and less contradiction".'],
        ['Plutarch compares a friend who has just given a hard rebuke to surgeons after an operation. What should the friend do next?', 'Stay and soothe with kind words, instead of leaving the person hurt and angry', ['Leave at once so the lesson sinks in', 'Repeat the rebuke in public', 'Laugh it off as a joke'],
          'Surgeons "bathe and foment" the wound; a person left "sullen and swelling with rage" is "hard to win back or talk over". Frankness works only when the relationship is cared for.']],
      xj: [['フランクリンは『自伝』で、「たしかに」「疑いなく」のようなことばを使うのをやめたと書く。かわりに何を使った？', '「わたしの考えでは」「〜と理解しています」「〜と思います」「今のところわたしにはそう見えます」', ['「みんな知っている」', '「明らかに」', '「わたしが証明したとおり」'],
        '友人から、会話で「横柄で、かなり無礼だ」と言われてから変えた。そのあと、彼の意見は「受け入れられやすく、反対されにくく」なった。'],
        ['プルタルコスは、きびしく忠告したばかりの友を、手術のあとの外科医にたとえる。友は次に何をすべき？', 'その場にいて、やさしいことばでなだめる。傷ついて怒ったまま放っておかない', ['教訓がしみこむよう、すぐに立ち去る', '人前でもう一度忠告する', '冗談にしてわらいとばす'],
          '外科医は傷を「洗って湿布する」。「むっつりして怒りにふくれた」まま残された人は「とりもどすのも話をするのもむずかしい」。率直さは、関係を大事にしてこそ効く。']],
      f: { tm: 'Example: "Original chat message: "No, the poster is too crowded. Nobody will read it." Rewritten: "I understand you wanted to fit in all the events. It seems to me that people might skip it if there is a lot of text. We both want people to come, so maybe we could make the two main events large and put the rest behind a QR code." I sent it, and she answered with a new version within an hour."',
        tmj: '例：「元のチャット：「だめ、ポスターがつまりすぎ。だれも読まないよ。」書き直し：「全部のイベントを入れたかったのはわかるよ。文字が多いと読みとばされるかもしれないように思う。2人とも人に来てほしいのは同じだから、大きなイベント2つを大きくして、あとはQRコードにするのはどうかな。」送ったら、1時間もしないうちに新しい案が返ってきた。」',
        refs: ['M. Yeomans, J. Minson, H. Collins, F. Chen and F. Gino (2020), "Conversational receptiveness: Improving engagement with opposing views", Organizational Behavior and Human Decision Processes 160, 131–148', 'B. Franklin, Autobiography, the passage on Humility', 'Plutarch, "How One May Discern a Flatterer from a Friend", in Plutarch’s Morals, translated by A. R. Shilleto'] },
      ...RD(src(MOR + ', "How One May Discern a Flatterer from a Friend", Sections XXVI–XXXVII (on frank speech)', MORJ + '「へつらう人と友の見分け方」26〜37節（率直に言うことについて）', GB(23639), 44,
        'Plutarch advises when and how a friend should speak frankly: in private, mixed with praise, and with care afterwards. Choose three pieces of advice and match each to a receptive-language feature, or explain why none fits.',
        '友がいつ、どう率直に言うべきかの助言がある：人のいない所で、ほめことばをまぜて、あとで気づかう。助言を3つえらび、それぞれを受けとめることばの特徴と結びつける。合うものがなければ、その理由を書く。'),
        src('B. Franklin, Autobiography, the passage on adding Humility to his list of virtues, from "My list of virtues contain’d at first but twelve" to "so much influence in public councils"', 'B・フランクリン『自伝』の、徳の一覧に「謙虚」を足した所（「わたしの徳の一覧は、はじめは12だけだった」から「公の会議であれほどの影響力を」まで）', GB(20203), 5,
          'List the words Franklin dropped and the words he used instead. Which receptive-language feature is this, and what did he say it gained him?',
          'フランクリンがやめたことばと、かわりに使ったことばをならべる。これは受けとめることばのどの特徴で、何が得られたと彼は言う？'),
        tb('ps', '12.2', 'Self-presentation', '12-2-self-presentation', 12,
          'Read about social roles, norms and scripts. Which script do you follow when you disagree at school or work, and which receptive feature could you add to it?',
          '社会的役割・規範・台本を読む。学校や職場で反対する時、自分はどんな台本にそっている？受けとめることばのどの特徴を足せる？'),
        tb('ob', '14.1', 'Conflict in Organizations: Basic Considerations', '14-1-conflict-in-organizations-basic-considerations', 12,
          'Read about the positive and negative sides of conflict. How can receptive language keep a disagreement on the positive side?',
          '対立のよい面と悪い面を読む。受けとめることばは、意見のちがいをどうよい面にとどめられる？'),
        tb('wg', '10.5', 'Writing Process: Creating a Position Argument', '10-5-writing-process-creating-a-position-argument', 43,
          'Find the advice on counterclaims. Write one counterclaim paragraph for a position you hold, using acknowledging and hedging.',
          '反論（カウンタークレーム）についての助言をさがす。自分の立場について、認めることとぼかしを使って反論の段落を1つ書く。')),
      px: [['List the four features of receptive language.', 'Acknowledging the other view, hedging, pointing to agreement, and positive statements instead of heavy negations.', 'Four.'],
        ['Rewrite with hedging: "This plan will fail."', 'For example: "I suspect this plan may run into trouble at the budget stage."', 'Soften certainty.'],
        ['Rewrite as a positive statement: "You are not right about the schedule."', 'For example: "I think a later deadline would help us finish well."', 'Say what helps.'],
        ['Write an agreement sentence for two people who disagree about working from home.', 'For example: "We both want the team to do good work and stay connected."', 'Shared goal.'],
        ['Why is receptiveness not the same as flattery?', 'Flattery praises to please and may be false; receptiveness shows you heard the person while keeping your honest disagreement.', 'Honest.'],
        ['Plutarch advises a slight mixture of praise when giving a rebuke. How is this like acknowledging?', 'Both first show that you see what is good or reasonable in the other person, which lowers defensiveness before the hard part.', 'Good first.']],
      pxj: [['受けとめることばの4つの特徴をあげる。', '相手の見方を認める・ぼかす・一致点を示す・強い否定ではなく肯定の文にする。', '4つ。'],
        ['ぼかしを使って書き直す：「この計画は失敗する。」', 'たとえば：「この計画は予算の段階でつまずくかもしれない気がします。」', '断定をやわらげる。'],
        ['肯定の文に書き直す：「予定についてのきみの考えは正しくない。」', 'たとえば：「しめきりをもう少し後にすると、うまく仕上げられると思う。」', '役立つことを言う。'],
        ['在宅勤務について意見がちがう2人のための一致点の文を書く。', 'たとえば：「チームがよい仕事をして、つながっていてほしいのは2人とも同じだね。」', '共通の目標。'],
        ['受けとめることがおせじと同じでないのはなぜ？', 'おせじは喜ばせるためにほめ、うそのこともある。受けとめるのは、正直な反対を保ったまま、聞いたと示すこと。', '正直。'],
        ['プルタルコスは、忠告に少しほめことばをまぜよと言う。これは「認める」とどう似ている？', 'どちらも、まず相手のよい所や筋の通った所を見ていると示し、むずかしい話の前に身がまえを下げる。', 'よい所から。']]
    },
    las135u9: {
      w: [null,
        'A random, representative sample reads balanced materials, discusses in small groups with trained moderators, questions experts from different sides, then answers the same survey again.',
        'Zeguo’s leaders had more projects than money; after a random sample of residents deliberated, the local people’s congress adopted their ranking.',
        'The Zeguo deliberation was run together with the political scientist He Baogang.',
        'After learning and discussion, environmental projects such as sewage treatment rose in the residents’ priorities, and some earlier favourites fell.'],
      wj: [null,
        '無作為に選ばれた代表的な人たちが、かたよらない資料を読み、訓練された進行役と小グループで話し、ちがう立場の専門家に質問し、同じ調査にもう一度答える。',
        '沢国の指導者は、お金より多くの事業案をかかえていた。無作為に選ばれた住民が熟議したあと、地元の人民代表大会がその順位を採用した。',
        '沢国の熟議は、政治学者の何包鋼（ホー・バオガン）といっしょに行われた。',
        '学び、話し合ったあと、下水処理のような環境の事業が住民の優先順位で上がり、前に人気だった事業のいくつかは下がった。'],
      r: {
        0: ['A TV station phones 1,000 people and asks whether a new high-speed rail line is worth its cost; most of them have never thought about it. What would Fishkin say about the result?', 'It records snap opinions that people have not had a chance to think about', ['It is the best possible measure of what the public wants', 'It is useless because 1,000 people are too few', 'It measures only what experts think'],
          'Fishkin’s worry about ordinary polls is not the sample but the thinking: they record what people say before they have had time and good information.']
      },
      rj: {
        0: ['テレビ局が1,000人に電話し、新しい高速鉄道が費用に見合うかを聞く。ほとんどの人はそれについて考えたことがない。フィシュキンなら結果について何と言う？', '考えるきっかけのなかった、その場の意見を記録している', ['人々が望むことのいちばんよい測り方だ', '1,000人では少なすぎるので役に立たない', '専門家の考えだけを測っている'],
          'フィシュキンが心配したのは標本ではなく考えること。ふつうの世論調査は、時間とよい情報を持つ前に人が言うことを記録する。']
      },
      x: [['Lippmann opens Public Opinion with a few Englishmen, Frenchmen and Germans on an island in 1914. What happened to them?', 'For six weeks they went on living as friends, because news of the war had not yet reached them', ['They started fighting each other the day the war began', 'They left the island as soon as the war began', 'They never heard about the war at all'],
        'Their mail steamer came once in sixty days. Lippmann’s point: people act on the "pictures in their heads", not on the world itself, so the quality of information shapes opinion.'],
        ['In The Federalist No. 10, Madison says representation can "refine and enlarge the public views". How?', 'By passing them through a chosen body of citizens who can weigh the country’s true interest', ['By letting every citizen vote on every law directly', 'By banning all factions by force', 'By making all citizens hold the same opinions'],
          'Madison rejects removing the causes of faction, which would destroy liberty. A deliberative poll answers the same worry about raw opinion differently: ordinary citizens themselves do the refining.']],
      xj: [['リップマンは『世論』を、1914年にある島に住んでいた数人のイギリス人・フランス人・ドイツ人の話から始める。彼らに何が起きた？', '戦争の知らせがとどかなかったので、6週間、友だちとして暮らしつづけた', ['戦争が始まった日に戦いはじめた', '戦争が始まるとすぐ島を出た', '戦争のことを最後まで知らなかった'],
        '郵便船は60日に1度しか来なかった。リップマンの言いたいこと：人は世界そのものではなく「頭の中の像」にもとづいて動く。だから情報の質が意見をつくる。'],
        ['『ザ・フェデラリスト』第10篇で、マディソンは代表制が「公の見方を洗練し広げる」と言う。どうやって？', '国の本当の利益をはかれる、選ばれた市民の集まりを通すことで', ['すべての市民がすべての法律に直接投票することで', '党派を力ですべて禁じることで', 'すべての市民に同じ意見を持たせることで'],
          'マディソンは党派の原因をなくすこと（自由をこわす）を退ける。討論型世論調査は、なまの意見への同じ心配に別の答えを出す。洗練するのはふつうの市民自身。']],
      f: { tm: 'Example: "Question: should our apartment complex turn its small parking lot into a playground? For: about 40 families with young children have no safe place to play, and the nearest park is across a six-lane road. Against: 22 cars would need new spaces, and paid parking nearby is not cheap. Key facts: the lot is used most at night; building would raise the management fee a little for a year. Open questions: could it be shared (play by day, parking by night)? Would the district help pay? I showed it to two neighbours on opposite sides, and both said it was fair."',
        tmj: '例：「問い：団地の小さな駐車場を遊び場にすべきか。賛成：小さな子のいる約40家族には安全に遊ぶ場所がなく、いちばん近い公園は6車線の道の向こう。反対：22台に新しい場所が要り、近くの有料駐車場は安くない。大事な事実：駐車場がいちばん使われるのは夜。工事で管理費が1年だけ少し上がる。まだわからない点：昼は遊び場・夜は駐車場と共有できるか。区が費用を助けてくれるか。反対の立場の近所の人2人に見せると、2人とも公平だと言った。」',
        refs: ['J. S. Fishkin (2009), When the People Speak: Deliberative Democracy and Public Consultation, Oxford University Press', 'J. Fishkin, B. He, R. Luskin and A. Siu (2010), "Deliberative Democracy in an Unlikely Place: Deliberative Polling in China", British Journal of Political Science 40(2), 435–448', 'W. Lippmann (1922), Public Opinion', 'J. Madison (1787), The Federalist No. 10'] },
      ...RD(src('W. Lippmann (1922), Public Opinion, Chapter I "The World Outside and the Pictures in Our Heads"', 'W・リップマン『世論』（1922年）第1章「外の世界と頭の中の像」', GB(6456), 66,
        'Lippmann describes a "pseudo-environment" between people and the world. Write how a deliberative poll tries to change the pictures in people’s heads, and one limit it cannot fix.',
        'リップマンは、人と世界の間にある「疑似環境」を書く。討論型世論調査が頭の中の像をどう変えようとするか、そしてそれでも直せない限界を1つ書く。'),
        src('J. Madison (1787), The Federalist No. 10', 'J・マディソン『ザ・フェデラリスト』第10篇（1787年）', GB(1404), 25,
          'Madison fears "factions" and offers representation as a way to "refine and enlarge the public views". Compare his answer with Fishkin’s deliberative poll: who does the refining in each?',
          'マディソンは「党派」をおそれ、代表制を「公の見方を洗練し広げる」方法として示す。フィシュキンの討論型世論調査とくらべる：それぞれで洗練するのはだれ？'),
        tb('po', '5.4', 'What Is Public Opinion and Where Does It Come From?', '5-4-what-is-public-opinion-and-where-does-it-come-from', 13,
          'Write the section’s definition of public opinion and list where opinions come from. Which of these sources would a balanced briefing need to correct for?',
          'この節の世論の定義を書き、意見がどこから来るかをならべる。バランスのよい資料がおぎなうべきなのはどれ？'),
        tb('po', '5.5', 'How Do We Measure Public Opinion?', '5-5-how-do-we-measure-public-opinion', 10,
          'Read how probability (random) sampling works. Why does a deliberative poll start with a random sample instead of volunteers?',
          '確率（無作為）抽出のしくみを読む。討論型世論調査が、手をあげた人ではなく無作為の標本から始めるのはなぜ？')),
      px: [['What problem with ordinary polls did Fishkin point out?', 'They measure opinions that people have not had a chance to think about.', 'Unthought.'],
        ['List the four parts of a deliberative poll weekend.', 'Balanced briefing materials, small-group discussion with trained moderators, questions to experts from different sides, and a second survey.', 'Read, talk, ask, answer.'],
        ['Why does a deliberative poll ask the same survey twice?', 'Comparing before and after shows how opinions change with time and good information.', 'Before and after.'],
        ['Your town has money for only 3 of 8 projects. Design a one-day deliberation in five steps.', 'For example: invite 150 residents at random → first survey → briefing pack on all 8 projects → small groups and questions to experts → final ranking survey, published with reasons.', 'Five steps.'],
        ['Why is Zeguo an important case for the idea of deliberation?', 'It showed that careful deliberation by ordinary people can work in China, not only in Western democracies, and that officials can adopt the result.', 'Where it happened.'],
        ['Lippmann’s islanders lived as friends for six weeks while their countries were at war. What does this show about opinions?', 'People act on the pictures in their heads; if the information is old or wrong, even sincere opinions lead to wrong actions.', 'Pictures.']],
      pxj: [['フィシュキンが指摘した、ふつうの世論調査の問題は？', '人が考えるきっかけのなかった意見を測っていること。', '考えていない。'],
        ['討論型世論調査の週末の4つの部分をあげる。', 'かたよらない資料、訓練された進行役との小グループの話し合い、ちがう立場の専門家への質問、2回目の調査。', '読む・話す・聞く・答える。'],
        ['討論型世論調査で同じ調査を2回するのはなぜ？', '前とあとをくらべると、時間とよい情報で意見がどう変わるかがわかるから。', '前とあと。'],
        ['町には8つの事業のうち3つ分のお金しかない。1日の熟議を5つの段階で設計する。', 'たとえば：住民150人を無作為にまねく → 1回目の調査 → 8つの事業すべての資料 → 小グループと専門家への質問 → 最後の順位の調査を、理由といっしょに公表。', '5段。'],
        ['沢国が熟議の考えにとって大事な例なのはなぜ？', 'ふつうの人の熟議が西洋の民主国だけでなく中国でも働き、役人が結果を採用できることを示したから。', 'どこで起きたか。'],
        ['リップマンの島の人たちは、国どうしが戦争中なのに6週間友だちとして暮らした。これは意見について何を示す？', '人は頭の中の像にもとづいて動く。情報が古いかまちがっていれば、本気の意見でもまちがった行動になる。', '像。']]
    },
    las135u10: {
      w: ['In the final survey 59.5 percent favoured resuming construction and 40.5 percent stopping it; a majority also wanted less reliance on nuclear power in the long run.',
        null,
        'People who disliked the outcome could still see that ordinary citizens had heard both sides and studied before deciding, which made the process feel fair.',
        'Over about three months the 471 citizens studied materials from both sides, joined online lectures and question sessions, and spent a final weekend in discussion.',
        'In the 2018 referendum about two thirds of voters agreed to change the constitutional ban on abortion, as the assembly had recommended.'],
      wj: ['最後の調査で、工事の再開が59.5%、中止が40.5%。同時に、長い目で原子力への依存をへらすことにも過半数が賛成した。',
        null,
        '結果がいやな人も、ふつうの市民が両方の言い分を聞き、学んでから決めたことは見えた。それが手続きを公平に感じさせた。',
        '約3か月、471人の市民が両方の資料で学び、オンラインの講義と質問の会に出て、最後の週末に話し合った。',
        '2018年の国民投票で、約3分の2の投票者が、市民議会のすすめどおり、憲法の中絶禁止を変えることに賛成した。'],
      r: {
        1: ['Suppose your country wants a citizens’ assembly on whether to lower the voting age. Which selection method follows the Irish model?', 'Choose about 100 citizens at random so that they broadly represent the country, with an independent chair such as a judge', ['Invite the political parties to send their members', 'Let anyone who applies online take part', 'Ask only university professors'],
          'Ireland’s assembly had 99 randomly selected citizens, broadly representative of the country, chaired by a judge. Random selection gives every citizen an equal chance and avoids gathering only the most committed.']
      },
      rj: {
        1: ['国が、選挙権の年齢を下げるかについて市民議会をひらきたいとする。アイルランドの形にそった選び方は？', '国全体をおおまかに代表するよう約100人の市民を無作為に選び、裁判官のような中立の議長をおく', ['政党に党員を送ってもらう', 'オンラインで応募した人ならだれでも参加させる', '大学教授だけにたのむ'],
          'アイルランドの議会は、国をおおまかに代表するよう無作為に選ばれた99人と、議長の裁判官でできていた。無作為に選ぶと、だれにも同じチャンスがあり、熱心な人ばかりが集まるのをさけられる。']
      },
      x: [['Laffoy describes the "roundtable discussions" at the Irish Citizens’ Assembly. How were they set up?', 'Members sat in groups of six or seven at round tables, each with a facilitator and a note-taker', ['All 99 members debated together in one hall', 'Members wrote essays alone at home', 'Experts led every table and voted'],
        'She adds that at public sessions the facilitator speaks for a member who does not wish to speak in public, one answer to the silent-classroom problem of the first lecture.'],
        ['In The Athenian Constitution, how was the Council of Five Hundred chosen?', 'By lot, fifty from each tribe', ['By a vote of the whole Assembly', 'By wealth', 'By the generals'],
          'Athens filled most routine offices by lot but chose military officers and a few financial officers by vote. The Irish and Korean panels revived the old idea of the lot.']],
      xj: [['レイフォイは、アイルランド市民議会の「円卓の話し合い」を説明する。どんな形だった？', '6〜7人ずつ円卓にすわり、それぞれのテーブルに進行役と記録係がいた', ['99人全員が1つのホールで討論した', 'それぞれが家でひとりで作文を書いた', '専門家が各テーブルを仕切って投票した'],
        '公開の会では、人前で話したくない人のかわりに進行役が話すとも書く。第1講の「静かな教室」の問題への1つの答え。'],
        ['『アテナイ人の国制』で、五百人評議会はどう選ばれた？', 'くじで、各部族から50人ずつ', ['民会全体の投票で', '財産で', '将軍たちが選んで'],
          'アテナイはふつうの役職の多くをくじで、将軍や一部のお金の役職を投票で選んだ。アイルランドと韓国の市民の会は、くじという古い考えをよみがえらせた。']],
      f: { tm: 'Example: "Issue: the retirement age for public pensions. Size: 120 people chosen by lottery from the voter list, balanced by age, region and gender, and paid for their time. Length: four weekends over three months. Materials: a briefing written jointly by groups on both sides and checked by the statistics office. Process: tables of six with a facilitator and a note-taker; experts and personal stories; written questions for members who prefer not to speak. Result: published with the vote count and minority views; parliament must answer within six months."',
        tmj: '例：「問題：公的年金の受けとり開始の年齢。人数：選挙人名簿からくじで120人、年齢・地域・性別でバランスをとり、時間に対して手当を出す。期間：3か月で4回の週末。資料：両方の立場の団体がいっしょに書き、統計の役所がたしかめた説明資料。進め方：6人のテーブルに進行役と記録係、専門家と体験者の話、話したくない人のための書いた質問。結果：投票の数と少数意見をつけて公表し、国会は6か月以内に答える。」',
        refs: ['Public Deliberation Committee on Shin Kori Units 5 and 6 (2017), final report (Korea)', 'M. Laffoy (2017), "The Citizens’ Assembly: An Exercise in Deliberative Democracy", Michael Littleton Memorial Lecture', 'The Citizens’ Assembly (2017), First Report and Recommendations: The Eighth Amendment of the Constitution (Ireland)', 'Aristotle, The Athenian Constitution, translated by F. G. Kenyon'] },
      ...RD(src('M. Laffoy (2017), "The Citizens’ Assembly: An Exercise in Deliberative Democracy" (Michael Littleton Memorial Lecture, 18 December 2017)', 'M・レイフォイ「市民議会：熟議民主主義のこころみ」（2017年12月18日、マイケル・リトルトン記念講演）', 'https://citizensassembly.ie/wp-content/uploads/Michael-Littleton-Memorial-Lecture-Final-.pdf', 41,
        'Laffoy explains how members were chosen and how a weekend worked (round tables, facilitators, note-takers, submissions, voting). Draw one weekend as a timeline and mark which parts deal with silence, hidden information and fairness.',
        '議員の選び方と週末の進め方（円卓・進行役・記録係・意見の募集・投票）が説明される。1回の週末を時間の流れの図にし、沈黙・かくれた情報・公平さにかかわる所に印をつける。'),
        src('M. Laffoy (2018), "Deliberative democracy: a worthwhile contribution to the fifth province?" (speech at the Burren Law School)', 'M・レイフォイ「熟議民主主義：『第5の州』への価値ある貢献か？」（2018年、バレン法律学校での講演）', 'https://citizensassembly.ie/wp-content/uploads/FINAL-Speech-Burren-Law-School-2018.pdf', 31,
          'Here Laffoy answers critics of the assembly. Write one criticism she reports and her reply. Is the reply convincing to you?',
          'ここでレイフォイは市民議会への批判に答える。紹介されている批判を1つと、彼女の答えを書く。その答えに納得する？'),
        src('Aristotle, The Athenian Constitution, translated by F. G. Kenyon, Parts 43–44 and 62–69', 'アリストテレス『アテナイ人の国制』（F・G・ケニヨン英訳）43〜44節と62〜69節', GB(26095), 25,
          'List the offices chosen by lot and those chosen by vote. Why might Athens have used the lot for some jobs and voting for others?',
          'くじで選ぶ役職と投票で選ぶ役職をならべる。アテナイが、ある仕事にはくじを、別の仕事には投票を使ったのはなぜだと思う？'),
        tb('po', '6.3', 'Collective Dilemmas: Making Group Decisions', '6-3-collective-dilemmas-making-group-decisions', 24,
          'Read the solutions to collective dilemmas when participants disagree. Where would a citizens’ assembly fit among them, and what transaction costs does it carry?',
          '参加者の意見が分かれる時の集団のジレンマの解き方を読む。市民議会はその中のどこに入り、どんな取引費用がかかる？')),
      px: [['How many citizens completed the Shin Kori process, and over about how long?', '471, over about three months.', 'Number and time.'],
        ['What two results came out of the Shin Kori final survey?', '59.5 percent favoured resuming construction (40.5 percent stopping), and a majority also favoured reducing nuclear dependence in the long run.', 'Short and long term.'],
        ['Who chaired Ireland’s Citizens’ Assembly, and how many citizens sat on it?', 'A judge, Mary Laffoy, chaired it, with 99 randomly selected citizens.', '99 + 1.'],
        ['Give two reasons people may accept a citizens’ panel’s result even when they disagree with it.', 'Members were chosen at random, so no side picked them; and they heard both sides and studied before deciding.', 'Who and how.'],
        ['Give one weakness of citizens’ assemblies that critics raise.', 'For example: a small group is not elected, so it is not accountable; or the organisers choose the experts and questions, which can shape the result.', 'Accountability, framing.'],
        ['Athens chose the Council of Five Hundred by lot but its generals by vote. Why might that make sense?', 'Routine public jobs need ordinary judgement that many citizens have, while military command needs rare skill that voters can judge.', 'Common vs rare skill.']],
      pxj: [['新古里の手続きを終えた市民は何人で、どれくらいの期間だった？', '471人、約3か月。', '人数と期間。'],
        ['新古里の最後の調査から出た2つの結果は？', '工事の再開が59.5%（中止は40.5%）、そして長い目で原子力への依存をへらすことにも過半数が賛成。', '短い目と長い目。'],
        ['アイルランド市民議会の議長はだれで、市民は何人？', '裁判官のメアリー・レイフォイが議長で、無作為に選ばれた市民が99人。', '99＋1。'],
        ['反対の人でも、市民の会の結果を受け入れることがある理由を2つあげる。', 'どちらの側も議員を選んでいない（無作為）。両方の言い分を聞き、学んでから決めた。', 'だれが、どう。'],
        ['批判する人があげる市民議会の弱点を1つあげる。', 'たとえば：小さな集まりは選挙で選ばれていないので責任を問えない。主催者が専門家や問いをえらぶので、結果がかたよることがある。', '責任・問いの立て方。'],
        ['アテナイは五百人評議会をくじで、将軍を投票で選んだ。それが筋が通るのはなぜ？', 'ふつうの公の仕事には多くの市民が持つ常識的な判断で足り、軍の指揮には投票者が見きわめられるめずらしい力が要るから。', 'ありふれた力とめずらしい力。']]
    },
    las135u11: {
      w: ['A real dissenter makes the majority look at the problem again, consider more information and search more widely, even when the dissenter turns out to be wrong.',
        'In the 2001 study, groups with an authentic dissenter produced more ideas, and more original ones, than groups with a devil’s advocate.',
        'Knowing that the criticism is staged, members spend their effort defending their first position instead of rethinking it.',
        null,
        'A question that invites difference, followed by thanks, protects the relationship while making real disagreement safe to say.'],
      wj: ['本物の反対者がいると、多数派は問題を見直し、より多くの情報を考え、より広くさがす。反対者がまちがっていても同じ。',
        '2001年の研究では、本物の反対者がいるグループは、悪魔の代弁者がいるグループより多くの、そしてより独創的な案を出した。',
        '批判が演技だとわかっているので、メンバーは考え直すかわりに、最初の立場を守ることに力を使う。',
        null,
        'ちがいをまねく問いとお礼のことばは、関係を守りながら、本当の反対を言いやすくする。'],
      r: {
        3: ['A project team agrees on a plan within five minutes, and nobody voices any doubt. What does Nemeth’s research predict about how they will check the plan?', 'They will tend to look only for evidence that supports their first idea', ['They will search in many directions', 'They will produce more original ideas than a divided team', 'They will change their minds often'],
          'Without dissent, groups converge quickly and search narrowly, looking for confirmation of the idea they started with.']
      },
      rj: {
        3: ['プロジェクトのチームが5分で計画に合意し、だれも疑問を言わない。ネメスの研究は、彼らが計画をどうたしかめると予測する？', '最初の考えを支える証拠だけをさがしがちになる', ['いろいろな方向をさがす', '意見の分かれたチームより独創的な案を出す', 'よく考えを変える'],
          '反対がないと、グループはすぐにまとまり、せまくさがし、はじめの考えを裏づけるものばかりを見る。']
      },
      x: [['Tocqueville wrote in 1835 that he knew no country with "so little true independence of mind and freedom of discussion" as America. Why, in his account?', 'The majority’s opinion pressed on everyone, so people who differed were shunned and fell silent, without any law against them', ['The government jailed everyone who disagreed', 'Americans had no newspapers', 'Most Americans could not read'],
        'He says the majority leaves "the body free" and enslaves "the soul": "You are free to think differently from me... but... you are henceforth an alien among your people."'],
        ['Plutarch’s "shyness" is the inability to refuse or contradict. How does he say the cure should begin?', 'With small and easy things, such as putting down the cup when you have had enough', ['With one big public refusal', 'By avoiding all company', 'By always agreeing first'],
          'He says practising in "small matters" will "prepare you for greater occasions". A team can do the same: practise disagreement first on low-stakes questions.']],
      xj: [['トクヴィルは1835年、アメリカほど「本当の心の独立と議論の自由」が少ない国を知らないと書いた。彼の説明では、なぜ？', '多数派の意見が全員に重くのしかかり、ちがう人は法律がなくてものけ者にされてだまったから', ['政府が反対する人をみな牢に入れたから', 'アメリカには新聞がなかったから', 'ほとんどのアメリカ人は字が読めなかったから'],
        '多数派は「体を自由にして」「魂」をしばると言う：「わたしとちがうことを考えるのは自由だ…だが…今からおまえは同胞の中のよそ者だ。」'],
        ['プルタルコスの「気後れ」は、ことわれない・反対できないこと。なおし方はどう始めよと言う？', '小さくやさしいことから。たとえば、もう十分飲んだら杯を置く', ['人前での大きなことわり1回から', '人づきあいを全部さけることから', 'まずいつも賛成することから'],
          '「小さなこと」で練習すると「もっと大きな場にそなえられる」と言う。チームも同じことができる：まず小さな問いで反対の練習をする。']],
      f: { tm: 'Example: "Our study group was about to choose the topic of our report. I asked, "Before we decide, who sees this differently?" and counted to five. After four seconds Taeho said he worried the topic was too broad for 3,000 words. I thanked him, and we narrowed it to one case. Without the question I think we would have agreed in a minute and regretted it later."',
        tmj: '例：「勉強会でレポートのテーマを決めるところだった。「決める前に、ちがうふうに見ている人は？」と聞き、5つ数えた。4秒ほどでテホが、3,000語にはテーマが広すぎると思うと言った。お礼を言い、1つの事例にしぼった。あの問いがなければ、1分で決めて、あとで後悔したと思う。」',
        refs: ['C. Nemeth, K. Brown and J. Rogers (2001), "Devil’s advocate versus authentic dissent: stimulating quantity and quality", European Journal of Social Psychology 31(6), 707–720', 'C. Nemeth (2018), In Defense of Troublemakers: The Power of Dissent in Life and Business', 'A. de Tocqueville (1835), Democracy in America, Vol. 1, Chapter XV, translated by H. Reeve', 'Plutarch, "On Shyness", in Plutarch’s Morals, translated by A. R. Shilleto'] },
      ...RD(src(MOR + ', "On Shyness" (whole essay)', MORJ + '「気後れについて」全部', GB(23639), 48,
        'Plutarch’s "shyness" is the inability to say no or to contradict. Find his exercise of starting with small things, and design a weekly small-dissent exercise for a team.',
        'プルタルコスの「気後れ」は、いいえと言えない・反対できないこと。小さなことから始める練習をさがし、チームで毎週できる小さな反対の練習を設計する。'),
        src('A. de Tocqueville (1835), Democracy in America, Vol. 1, translated by H. Reeve, Chapter XV, the sections "Power Exercised by the Majority in America upon Opinion" and "Effects of the Tyranny of the Majority upon the National Character of the Americans"', 'A・ド・トクヴィル『アメリカのデモクラシー』第1巻（1835年、H・リーヴ英訳）第15章の「多数派がアメリカで意見にふるう力」と「多数派の専制がアメリカ人の国民性におよぼす影響」', GB(815), 27,
          'Tocqueville says the majority leaves "the body free" but enslaves "the soul". Explain how this works without any law, and where you have seen the same thing in a group.',
          'トクヴィルは、多数派は「体を自由に」して「魂」をしばると言う。法律なしにそれがどう起きるかを説明し、グループで同じことを見た場面を書く。'),
        tb('ps', '12.4', 'Conformity, Compliance, and Obedience', '12-4-conformity-compliance-and-obedience', 23,
          'The section lists what makes people more or less likely to yield to group pressure, including "the presence of another dissenter". Link this to Nemeth’s authentic dissent and to groupthink.',
          'この節は、人が集団の圧力に従いやすくなる・なりにくくなる条件をあげ、その中に「ほかの反対者がいること」がある。これをネメスの本物の反対と集団思考につなげる。'),
        tb('ob', '6.6', 'Group Decision-Making', '6-6-group-decision-making', 7,
          'Find the part on the devil’s advocate. Compare its advice with Nemeth’s 2001 finding. What would you add or change?',
          '悪魔の代弁者の部分をさがす。その助言を、ネメスの2001年の結果とくらべる。何を足すか、変えるか。')),
      px: [['State Nemeth’s main finding about dissent in one sentence.', 'Dissent improves a group’s thinking even when the dissenter is wrong, because it makes the majority look again and search more widely.', 'Even when wrong.'],
        ['In the 2001 study, which produced more and more original ideas: a devil’s advocate or an authentic dissenter?', 'An authentic dissenter.', 'Real.'],
        ['Explain how a devil’s advocate can make a group more sure of its first idea.', 'Members know the criticism is staged, treat it as a game and spend their effort defending their position.', 'Defend.'],
        ['Your team values harmony. Write two sentences a leader could say to invite real disagreement politely.', 'For example: "I may be missing something here. Who sees this differently? I would really like to hear it."', 'Invite, value.'],
        ['Tocqueville says a democratic majority punishes dissent without laws. How?', 'By social exclusion: the dissenter keeps their rights but is shunned, not chosen and not respected.', 'Shunning.'],
        ['Plutarch’s cure for shyness starts small. Design one small "no" you could practise this week.', 'For example: decline a second helping, or say "I see it a bit differently" once in a low-stakes chat.', 'Low stakes.']],
      pxj: [['ネメスの反対についての主な発見を1文で書く。', '反対者がまちがっていても、反対はグループの考えをよくする。多数派が見直し、より広くさがすから。', 'まちがっていても。'],
        ['2001年の研究で、多くの独創的な案を出したのは、悪魔の代弁者と本物の反対者のどちら？', '本物の反対者。', '本物。'],
        ['悪魔の代弁者が、かえってグループの最初の考えへの自信を強めるしくみを説明する。', '批判が演技だと知っているので、ゲームのようにあつかい、自分の立場を守ることに力を使う。', '守る。'],
        ['チームは和を大事にする。リーダーがていねいに本当の反対をまねく2文を書く。', 'たとえば：「わたしが何か見落としているかもしれません。ちがうふうに見ている人はいますか。ぜひ聞きたいです。」', 'まねき、大事にする。'],
        ['トクヴィルは、民主的な多数派は法律なしに反対を罰すると言う。どうやって？', '人づきあいから外すことで。反対者は権利を持ったままだが、さけられ、選ばれず、尊敬されない。', 'のけ者。'],
        ['プルタルコスの気後れのなおし方は小さく始める。今週練習できる小さな「いいえ」を1つ考える。', 'たとえば：おかわりをことわる。気軽な会話で1回「わたしは少しちがって見えます」と言う。', '小さく。']]
    },
    las135u12: {
      w: ['In the hidden-profile condition the good facts about the best candidate were split up, each member holding only a few.',
        'Shared facts get mentioned more often because more people can raise them, others can confirm them, and the speaker looks reasonable.',
        null,
        'Stasser and Titus’s groups of four read about three candidates for student body president and then chose one together.',
        'A shared fact can be confirmed by others and makes the speaker look sensible; a unique fact has no one to back it up, so it is easier to drop.'],
      wj: ['かくれた情報の条件では、いちばんよい候補についてのよい事実がばらばらに配られ、一人ひとりは少しずつしか持っていなかった。',
        'みんなが知る事実は、言える人が多く、ほかの人がたしかめられ、言った人がまともに見えるので、よく話題になる。',
        null,
        'スタッサーとタイタスの4人のグループは、生徒会長の3人の候補について読み、いっしょに1人をえらんだ。',
        'みんなが知る事実は、ほかの人が裏づけてくれ、言った人が分別ありげに見える。1人しか知らない事実は裏づけがないので、落ちやすい。'],
      r: {
        2: ['Your club must choose a venue, and you suspect each member knows something different about the options. Which plan best brings out the hidden information?', 'Before anyone gives an opinion, each person lists the facts only they know, and all facts are written where everyone can see them', ['Vote at once to save time', 'Let the most confident member decide', 'Ask everyone to keep their notes private'],
          'Listing unique facts before opinions, writing them up and telling members they each hold special knowledge all help groups pool what was hidden.']
      },
      rj: {
        2: ['サークルで会場をえらぶ。メンバーそれぞれが候補について別のことを知っていそうだ。かくれた情報をいちばんうまく引き出す進め方は？', 'だれかが意見を言う前に、一人ひとりが自分しか知らない事実を書き出し、全部の事実をみんなに見える所に書く', ['時間節約のため、すぐに投票する', 'いちばん自信のある人に決めてもらう', 'メモはそれぞれ見せないでおく'],
          '意見の前に自分だけの事実を出す・書いて見えるようにする・一人ひとりが特別な知識を持つと伝える。どれも、かくれた情報を集めるのに役立つ。']
      },
      x: [['In Politics III.11, Aristotle compares the many judging together to a public supper. What is his point?', 'When each brings a share of virtue and judgement, the group together can judge better than a few experts alone', ['Public suppers are cheaper than private ones', 'The many should never judge anything', 'Only the richest guest should choose the food'],
        'He says "some understand one part, some another, and all collectively the whole". This works only if each share is actually brought to the table, which hidden-profile studies show often fails to happen.'],
        ['In The Public and its Problems, Dewey writes that "the man who wears the shoe knows best that it pinches". What follows for public decisions?', 'Ordinary people know where the problems hurt, even if experts know best how to fix them, so their knowledge must be spoken and heard', ['Experts should decide alone', 'Shoemakers should run the government', 'The public should decide everything without experts'],
          'He adds that the expert "is the best judge of how the trouble is to be remedied", and he names the "essential need" as improving "the methods and conditions of debate, discussion and persuasion".']],
      xj: [['『政治学』第3巻第11章で、アリストテレスは多くの人がいっしょに判断することを、持ちよりの食事にたとえる。言いたいことは？', '一人ひとりが徳と判断の一部を持ちよれば、集まった全体は少数の専門家だけより、よく判断できる', ['持ちよりの食事は1人がふるまう食事より安い', '多くの人は何も判断してはならない', 'いちばん金持ちの客が料理を決めるべきだ'],
        '「ある人はある部分を、別の人は別の部分をわかり、全員で全体をわかる」と言う。ただしそれは、一人ひとりの分が本当に食卓に出された時だけ。かくれた情報の研究は、それがしばしば起きないことを示す。'],
        ['デューイは『公衆とその諸問題』で、「靴をはいている人が、いちばんよく靴がきついとわかる」と書く。公の決めごとについて何が言える？', 'どこが痛むかはふつうの人がいちばん知っている。直し方は専門家がよく知っていても。だからその知識は口に出され、聞かれなければならない', ['専門家だけで決めるべきだ', '靴屋が政府を動かすべきだ', '専門家なしに公衆が何でも決めるべきだ'],
          '専門家は「どう直すかのいちばんの判断者」だとも書き、「いちばん必要なこと」は「討論・話し合い・説得の方法と条件」をよくすることだと言う。']],
      f: { tm: 'Example: "Four of us chose a café for weekly study sessions. Before any opinions, each of us wrote the facts only we knew: Seo-yeon knew one café bans laptops after 6 p.m.; I knew another has a quiet second floor; Min knew the cheapest one closes on Mondays, our day. Everyone already knew which place was cheapest, so we would have picked it. With the unique facts on the table, we chose the one with the quiet floor."',
        tmj: '例：「毎週の勉強会のカフェを4人でえらんだ。意見の前に、それぞれ自分しか知らない事実を書いた。ソヨンは、あるカフェが夜6時からノートパソコン禁止だと知っていた。わたしは、別の店の2階が静かだと知っていた。ミンは、いちばん安い店がわたしたちの集まる月曜は休みだと知っていた。いちばん安い店はみんな知っていたので、そのままならそこにしていた。自分だけの事実が出そろって、静かな2階の店に決めた。」',
        refs: ['G. Stasser and W. Titus (1985), "Pooling of unshared information in group decision making: Biased information sampling during discussion", Journal of Personality and Social Psychology 48(6), 1467–1478', 'Aristotle, Politics, Book III, Chapter 11, translated by W. Ellis', 'J. Dewey (1927), The Public and its Problems, Chapter VI'] },
      ...RD(src('Aristotle, Politics, Book III, Chapter 11, translated by W. Ellis', 'アリストテレス『政治学』第3巻第11章（W・エリス英訳）', GB(6762), 11,
        'Copy the sentence about the public suppers. Then write what has to happen in a meeting for "all collectively" to know "the whole".',
        '持ちよりの食事についての文を写す。それから、会議で「全員で全体を」わかるには何が起きなければならないかを書く。'),
        src('J. Dewey (1927), The Public and its Problems, Chapter VI "The Problem of Method", from "The strongest point to be made in behalf of even such rudimentary political forms" to the end of the chapter', 'J・デューイ『公衆とその諸問題』（1927年）第6章「方法の問題」の「まだ初歩的な政治の形にとってさえ、いちばん強い言い分は」から章の終わりまで', GB(71000), 30,
          'Find the shoe that pinches and the "essential need". Explain why a hidden profile is a problem of "the methods and conditions of debate".',
          'きつい靴と「いちばん必要なこと」をさがす。かくれた情報の問題が「討論の方法と条件」の問題である理由を説明する。'),
        tb('so', '6.2', 'Group Size and Structure', '6-2-group-size-and-structure', 16,
          'Read about dyads, triads, large groups and styles of leadership. Which leadership style would best draw out information only one member holds, and why?',
          '2人・3人・大きな集団と、リーダーのスタイルを読む。1人しか持たない情報をいちばんよく引き出すのはどのスタイルで、なぜか。'),
        tb('ob', '10.5', 'Team Diversity', '10-5-team-diversity', 6,
          'List the benefits of diversity for teams. Add the condition from this lecture that the benefits depend on.',
          'チームの多様性の利点をならべる。それらが成り立つための、この講の条件を足す。'),
        tb('ob', '10.3', 'Things to Consider When Managing Teams', '10-3-things-to-consider-when-managing-teams', 13,
          'Read "Fostering support AND confrontation among team members". How does it apply to bringing out facts that only one person knows?',
          '「メンバーどうしの支えと対決の両方を育てる」を読む。1人しか知らない事実を引き出すことに、どう使える？'),
        qp('ob', 6, 'cr', 'Answer the chapter review questions on decision-making without looking back.', '章末の復習問題（意思決定）に、見返さずに答える。', 10),
        qp('so', 6, 'sq', 'Answer the section quiz on groups and organisations.', '集団と組織の章末の小テストに答える。'),
        qp('ob', 10, 'md', 'Work through the managerial decision exercises on teams. For one, list who might hold information the others lack.', 'チームについての判断の練習をする。1つえらび、ほかの人の知らない情報を持っていそうなのはだれかをならべる。', 10)),
      px: [['Explain "hidden profile" in one sentence.', 'The best option is clear only when information spread among the members is pooled, but discussion tends to miss it.', 'Spread out.'],
        ['Give three reasons shared facts dominate discussion.', 'They are mentioned more often, are easier to confirm, and make the speaker look reasonable.', 'Three.'],
        ['List four remedies for hidden profiles.', 'Tell members they each have unique expertise; list unique facts before opinions; write all facts where everyone can see them; give more time (also: leaders who repeat and ask about unshared facts).', 'Four.'],
        ['A leader hears one member mention a fact nobody else knew. What should the leader do?', 'Repeat it, write it up and ask a follow-up question about it, so that it is not dropped.', 'Keep it alive.'],
        ['Why does diversity help a group only "if the different knowledge is actually spoken"?', 'Unspoken knowledge cannot affect the decision; a diverse group that discusses only shared facts decides like a uniform one.', 'Spoken.'],
        ['Dewey: "the man who wears the shoe knows best that it pinches". Give an example from your school or work.', 'For example: students know which part of a lecture is unclear; the teacher knows best how to fix it, but only if students say where it hurts.', 'Who feels it?']],
      pxj: [['「かくれた情報（ヒドゥン・プロファイル）」を1文で説明する。', 'メンバーに散らばった情報を集めて初めていちばんよい案がわかるのに、話し合いではそれを見のがしやすい。', '散らばる。'],
        ['みんなが知る事実が話し合いを占める理由を3つあげる。', 'よく話題になる・たしかめやすい・言った人がまともに見える。', '3つ。'],
        ['かくれた情報への手当てを4つあげる。', '一人ひとりに特別な専門があると伝える・意見の前に自分だけの事実を出す・全部の事実を見える所に書く・時間を多くとる（リーダーが共有されていない事実をくり返し、たずねることも）。', '4つ。'],
        ['リーダーが、だれも知らなかった事実を1人が言うのを聞いた。どうすべき？', 'くり返し、書いて見えるようにし、それについてもう1つ質問して、落ちないようにする。', '生かしておく。'],
        ['多様性がグループの役に立つのは「ちがう知識が本当に口に出された時だけ」なのはなぜ？', '口に出されない知識は決定に影響しない。みんなが知る事実だけを話す多様なグループは、同じような人のグループと同じように決める。', '口に出す。'],
        ['デューイ「靴をはいている人がいちばんよく、きついとわかる」。学校か職場の例を1つあげる。', 'たとえば：講義のどこがわかりにくいかは学生がいちばん知っている。直し方は先生がよく知っているが、学生がどこが痛むか言ってこそ。', 'だれが感じる？']]
    },
    las135u13: {
      w: ['Allport’s four conditions are equal status in the situation, a common goal, cooperation rather than competition, and support from authorities, institutions or norms.',
        'Across 515 studies with more than 250,000 people in 38 countries, contact reduced prejudice in the great majority, and more strongly when Allport’s conditions were present.',
        null,
        'Gordon Allport set out the contact hypothesis and its conditions in The Nature of Prejudice (1954).',
        'Equal status, a shared project and cooperation meet Allport’s conditions; competition, serving the other group or only watching it on screen do not.'],
      wj: ['オールポートの4つの条件は、その場での対等な立場・共通の目標・競争ではなく協力・権威や制度や社会の決まりの支え。',
        '38か国、25万人以上をふくむ515の研究で、接触はほとんどの研究で偏見をへらし、オールポートの条件がそろうほど効果が大きかった。',
        null,
        'ゴードン・オールポートは『偏見の心理』（1954年）で、接触仮説とその条件を示した。',
        '対等な立場・共通の課題・協力は条件に合う。競争・相手に仕えること・画面で見るだけは合わない。'],
      r: {
        2: ['Your classmate Hana has never met anyone from China, but her close friend studies with a Chinese student and likes him a lot. Hana’s view of Chinese people softens a little. Which idea explains this?', 'Extended contact: knowing that a friend has a friend from the other group', ['Equal-status contact', 'Nothing, because contact only works face to face', 'Competition between groups'],
          'Later research found that even knowing about a friend’s cross-group friendship can reduce prejudice, which matters when few people have the chance to meet in person.']
      },
      rj: {
        2: ['クラスメートのハナは中国の人に会ったことがないが、仲のよい友だちが中国の学生といっしょに勉強していて、彼をとても気に入っている。ハナの中国の人への見方が少しやわらぐ。これを説明する考えは？', '広がった接触：友だちに、相手のグループの友だちがいると知ること', ['対等な立場での接触', '何もない。接触は直接会わないと効かないから', 'グループどうしの競争'],
          'そのあとの研究で、友だちが相手のグループの人と仲がよいと知るだけでも偏見がへることがわかった。直接会う機会が少ない時に大事になる。']
      },
      x: [['At Hull-House from 1890, the Working People’s Social Science Club met every week for seven years. How was each meeting run?', 'A chairman was elected, a speaker talked for an hour, and then the subject was opened for debate for another hour', ['Only the chairman spoke', 'Members read a book silently', 'There were no rules and no fixed times'],
        'Every Wednesday at eight, forty to one hundred people met; the speaker talked until nine, then "a lively debate ensued until ten". Any attempt to turn it into a reading club was rejected.'],
        ['According to Addams, what did Chicago’s leading citizens decide in the winter of 1889–1890 was "the only cure" for acts of anarchy?', 'Free speech and open discussion of the ills that the opponents of government complained of', ['More police and stricter laws', 'Banning all public meetings', 'Sending radicals out of the city'],
          'Great open meetings were held every Sunday evening, where "every possible shade of opinion was freely expressed", an early bet that structured contact through discussion lowers hostility.']],
      xj: [['1890年からハル・ハウスでは「労働者の社会科学クラブ」が7年間、毎週ひらかれた。1回の会はどう進んだ？', '議長を選び、話し手が1時間話し、それからもう1時間その話題を討論にひらいた', ['議長だけが話した', 'メンバーがだまって本を読んだ', '決まりも時間もなかった'],
        '毎週水曜の夜8時に40〜100人が集まった。話し手は9時まで話し、「10時まで活発な討論が続いた」。読書会に変えようとする動きは、いつも反対された。'],
        ['アダムズによると、1889〜1890年の冬、シカゴの主な市民は、無政府主義の行為への「ただ1つの治療」を何だと決めた？', '言論の自由と、政府に反対する人たちが訴える害についての開かれた討論', ['警察をふやし、法律をきびしくすること', '公の集会をすべて禁じること', '過激な人を町から追い出すこと'],
          '毎週日曜の夜に大きな公開の集会がひらかれ、「考えられるあらゆる色合いの意見が自由に語られた」。話し合いを通じた接触が敵意を下げるという、早い時期の賭けだった。']],
      f: { tm: 'Example: "At the language exchange I cooked tteokbokki with a student from Shanghai. While we worked she asked about Korean military service, and I asked about the gaokao. What surprised me was that she also felt her whole school life had been one long exam, the same as I did. Working on the food together made it easy to talk; I don’t think we would have said so much just sitting at a table."',
        tmj: '例：「言語交換の会で、上海から来た学生といっしょにトッポッキを作った。作りながら彼女は韓国の兵役のことを、わたしは高考（ガオカオ）のことを聞いた。おどろいたのは、彼女も学校生活全体が長い1つの試験だったと感じていたこと。わたしと同じだった。いっしょに料理をしていたので話しやすかった。テーブルにすわっているだけなら、あんなには話さなかったと思う。」',
        refs: ['G. W. Allport (1954), The Nature of Prejudice', 'T. Pettigrew and L. Tropp (2006), "A meta-analytic test of intergroup contact theory", Journal of Personality and Social Psychology 90(5), 751–783', 'S. Wright, A. Aron, T. McLaughlin-Volpe and S. Ropp (1997), "The extended contact effect: Knowledge of cross-group friendships and prejudice", Journal of Personality and Social Psychology 73(1), 73–90', 'The Genron NPO, Japan–China Joint Opinion Poll (yearly)', 'J. Addams (1910), Twenty Years at Hull-House, Chapter IX'] },
      ...RD(src('J. Addams (1910), Twenty Years at Hull-House, Chapter IX "A Decade of Economic Discussion"', 'J・アダムズ『ハル・ハウスの20年』（1910年）第9章「経済をめぐる討論の10年」', GB(1325), 40,
        'Addams hosted weekly debates among people who disagreed sharply (socialists, individualists, anarchists and many others). Which of Allport’s four conditions did the Hull-House club meet, and which did it miss?',
        'アダムズは、はげしく意見のちがう人たち（社会主義者・個人主義者・無政府主義者など）の毎週の討論の場をひらいた。ハル・ハウスのクラブはオールポートの4つの条件のどれをみたし、どれをみたしていなかった？'),
        tb('ps', '12.5', 'Prejudice and Discrimination', '12-5-prejudice-and-discrimination', 22,
          'Use the section’s table to separate stereotype, prejudice and discrimination. Which of the three does contact change most directly?',
          'この節の表を使い、ステレオタイプ・偏見・差別を分ける。接触がいちばん直接に変えるのはどれ？'),
        tb('so', '11.3', 'Prejudice, Discrimination, and Racism', '11-3-prejudice-discrimination-and-racism', 18,
          'Find the types of discrimination described. Which kind can contact between equals not fix by itself?',
          '書かれている差別の種類をさがす。対等な人どうしの接触だけでは直せないのはどれ？'),
        tb('so', '11.4', 'Intergroup Relationships', '11-4-intergroup-relationships', 11,
          'Read the range of intergroup relationships from pluralism to genocide. Toward which end does structured contact try to move a relationship, and why?',
          '多元主義から大量虐殺まで、集団どうしの関係の幅を読む。組み立てられた接触は、関係をどちらの端へ動かそうとする？なぜ？'),
        qp('so', 11, 'sa', 'Answer the short-answer questions on race and ethnicity.', '人種と民族についての短い記述問題に答える。', 10),
        qp('so', 11, 'sq', 'Answer the section quiz on race and ethnicity.', '人種と民族についての章末の小テストに答える。')),
      px: [['List Allport’s four conditions for contact.', 'Equal status, a common goal, cooperation (not competition), and support from authorities, institutions or norms.', 'Four.'],
        ['Give the size of Pettigrew and Tropp’s analysis.', '515 studies, more than 250,000 people, 38 countries.', 'Three numbers.'],
        ['Did contact reduce prejudice only when all four conditions were present?', 'No. The effect was stronger with the conditions, but it appeared even without all of them.', 'Stronger, not only.'],
        ['Design a Korea–Japan–China student project that meets all four conditions.', 'For example: mixed teams of students in the same year make one guidebook to a city for visitors, graded as a team and supported by all three universities.', 'Check all four.'],
        ['Why might a friendly football match between two schools fail to reduce prejudice?', 'It is competition, not cooperation toward a shared goal, which can sharpen the us-and-them feeling.', 'Compete.'],
        ['Explain extended contact to a friend who has never met anyone from the other country.', 'Even knowing that one of your friends has a good friend from that country can soften your view of the whole group.', 'Friend of a friend.']],
      pxj: [['オールポートの接触の4つの条件をあげる。', '対等な立場・共通の目標・協力（競争ではなく）・権威や制度や決まりの支え。', '4つ。'],
        ['ペティグルーとトロップの分析の大きさを書く。', '515の研究、25万人以上、38か国。', '3つの数。'],
        ['接触が偏見をへらしたのは、4つの条件がすべてそろった時だけ？', 'ちがう。条件があると効果は大きいが、全部そろわなくても効果は出た。', '大きいが、だけではない。'],
        ['4つの条件をすべてみたす、韓国・日本・中国の学生のプロジェクトを設計する。', 'たとえば：同じ学年の混合チームが、訪れる人向けに1つの町のガイドブックを作る。チームで評価し、3つの大学が支える。', '4つをたしかめる。'],
        ['2つの学校の親善サッカーの試合が、偏見をへらさないことがあるのはなぜ？', '共通の目標への協力ではなく競争なので、「わたしたちと彼ら」の感じを強めることがあるから。', '競争。'],
        ['相手の国の人に会ったことのない友だちに、広がった接触を説明する。', '自分の友だちの1人がその国の人と仲がよいと知るだけでも、そのグループ全体への見方がやわらぐことがある。', '友だちの友だち。']]
    },
    las135u14: {
      w: ['Switching sides makes each pair present the opposite view as well as they can, so both pairs come to understand the whole question.',
        'The last step drops advocacy: the four write a shared conclusion that may combine both sides or go beyond them.',
        'Compared with debate, quick-agreement discussion and studying alone, structured controversy led to better learning, better decisions, more positive attitudes and more liking among participants.',
        null,
        'The method uses listening without interruption from the listening lecture and ends in integration, Follett’s idea of a solution that serves both sides.'],
      wj: ['立場を入れかえると、それぞれのペアが反対の見方をできるだけよく発表するので、両方のペアが問い全体をわかるようになる。',
        '最後の段階では、どちらかの側に立つのをやめ、4人で共通の結論を書く。両方を合わせても、両方をこえてもよい。',
        'ディベート・すぐ合意をめざす話し合い・ひとりの勉強とくらべて、構造化された論争は、よりよい学び・よりよい決定・科目へのよい態度・参加者どうしの好意を生んだ。',
        null,
        '聞く講の「さえぎらずに聞く」を使い、フォレットの統合（両方に役立つ答え）で終わる。'],
      r: {
        3: ['Your pair has just presented the case for a four-day school week. While the other pair presents the case against it, what should you do?', 'Listen and take notes without interrupting, so that you can later present their view well', ['Interrupt with counterarguments while they are fresh', 'Prepare your rebuttal and stop listening', 'Leave and come back for the vote'],
          'Listening without interruption is a rule of the method, and you will soon have to argue their side yourself, so careful notes pay off.']
      },
      rj: {
        3: ['あなたのペアは、週4日の学校に賛成の言い分を発表し終えた。もう一方のペアが反対の言い分を発表している間、何をすべき？', 'さえぎらずに聞いてメモをとり、あとで相手の見方をうまく発表できるようにする', ['思いついたうちに反論でさえぎる', '反論の準備をして、聞くのをやめる', '部屋を出て、投票の時にもどる'],
          'さえぎらずに聞くのはこの方法の決まりで、もうすぐ自分たちが相手の側を論じることになる。ていねいなメモが役に立つ。']
      },
      x: [['Plutarch says an enemy can do you good. How?', 'An enemy watches you closely for faults, so you pay more attention to yourself and live and argue more carefully', ['An enemy will lend you money', 'Enemies make you famous', 'An enemy will always correct you kindly'],
        'He says that whoever knows his enemy is against him "pays more attention to himself, and watches his behaviour more carefully". In a debate, an opponent finds the weak points your friends miss.'],
        ['If you want to vex the person who hates you, what does Plutarch advise?', 'Not to insult them, but to become self-controlled, truthful, kind and just yourself', ['Insult them in public', 'Spread stories about them', 'Copy their worst habits'],
          'He adds that if you are tempted to abuse someone, "dive down into your own soul" first and look for the same fault there.'],
        ['Locke says some people are partial to common opinions just because they are common. What do they conclude?', 'That the common opinion cannot but be true, since so many people cannot be wrong', ['That only experts can be right', 'That common opinions are always false', 'That opinions should never be shared'],
          'Locke wants a mind that takes help from "either" side "without adoring the errors or rejecting the truths" mixed in with them, which is what switching sides trains.']],
      xj: [['プルタルコスは、敵が役に立つことがあると言う。どうやって？', '敵は欠点をよく見ているので、自分に気をつけ、より注意深く生き、論じるようになる', ['敵がお金を貸してくれる', '敵がいると有名になる', '敵はいつもやさしく直してくれる'],
        '敵が自分に反対していると知る人は「自分に注意をはらい、ふるまいをより注意深く見る」と言う。論争では、相手は友だちが見のがす弱点を見つける。'],
        ['自分をにくむ人をくやしがらせたいなら、プルタルコスの助言は？', 'ののしるのではなく、自分が節度をもち、正直で、親切で、公正な人になる', ['人前で悪口を言う', 'うわさを流す', '相手のいちばん悪いくせをまねる'],
          '人をののしりたくなったら、まず「自分の魂の底までもぐり」、同じ欠点がないかさがせとも言う。'],
        ['ロックは、ありふれた意見を、ありふれているというだけでひいきする人がいると言う。彼らはどう結論する？', 'みんなの意見はまちがえるはずがない、これほど多くの人がまちがうはずがないから', ['専門家だけが正しい', 'ありふれた意見はいつもまちがい', '意見は人に言ってはならない'],
          'ロックは、まちがいを「あがめず」、まざっている真理を「すてず」に、「どちら」の側からも助けを得る心を求める。立場を入れかえる練習はそれを育てる。']],
      f: { tm: 'Example: "Question: should our university require one course taught in English? Pair A (for): global jobs and reading research. Pair B (against): weaker learning in a second language and pressure on students who are already behind. After switching sides, Pair A added that some students might drop out, and Pair B added that English opens exchange programmes. Shared conclusion: offer one English course with the choice of writing assignments in Korean and extra support, and check whether grades fall. It took 35 minutes, and we were friendlier at the end than at the start."',
        tmj: '例：「問い：大学は英語で教える授業を1つ必修にすべきか。ペアA（賛成）：世界で働く・研究を読む。ペアB（反対）：第二言語だと学びが弱くなる・すでに遅れている学生への負担。立場を入れかえたあと、ペアAはやめる学生が出るかもしれないと足し、ペアBは英語で交換留学の道がひらけると足した。共通の結論：英語の授業を1つ置き、課題は韓国語で書いてもよく、支えもつける。成績が下がらないかをたしかめる。35分かかり、終わりにははじめより仲よくなっていた。」',
        refs: ['D. Johnson and R. Johnson (2009), "Energizing Learning: The Instructional Power of Conflict", Educational Researcher 38(1), 37–51', 'Plutarch, "How a Man May Be Benefited by His Enemies", in Plutarch’s Morals, translated by A. R. Shilleto', 'J. Locke (1706), Of the Conduct of the Understanding, sections 22–24'] },
      ...RD(src(MOR + ', "How a Man May Be Benefited by His Enemies" (whole essay)', MORJ + '「敵から益を得る方法」全部', GB(23639), 40,
        'List three ways Plutarch says an enemy helps you. Which of them also happens when you must argue the other side in a structured controversy?',
        '敵が役に立つ道を3つならべる。構造化された論争で反対の側を論じる時にも起きるのはどれ？'),
        src('J. Locke (1706), Of the Conduct of the Understanding, version by Jonathan Bennett (Early Modern Texts), sections 22–24 "Partiality"', 'J・ロック『知性の導き方』（ベネット版）22〜24節「えこひいき」', LOCKE, 22,
          'Locke describes partiality to one’s own field, to old or new writers and to common opinion. Write one partiality of your own and how arguing the other side could correct it.',
          '自分の分野・古い書き手か新しい書き手・ありふれた意見へのえこひいきが書かれている。自分のえこひいきを1つ書き、反対の側を論じることでそれをどう直せるか書く。'),
        tb('wg', '10.1', 'Making a Case: Defining a Position Argument', '10-1-making-a-case-defining-a-position-argument', 7,
          'Write the section’s definition of a position argument. How is the first step of structured controversy (preparing one side with evidence) like writing one?',
          'この節の立場の論証の定義を書く。構造化された論争の最初の段階（証拠を使って片方の側を準備する）は、それを書くこととどう似ている？'),
        tb('wg', '10.3', 'Glance at Genre: Thesis, Reasoning, and Evidence', '10-3-glance-at-genre-thesis-reasoning-and-evidence', 11,
          'List the characteristics of position arguments and the appeals (ethos, logos, pathos, kairos). Which ones should a shared conclusion keep, and which should it drop?',
          '立場の論証の特徴と、うったえかけ（エトス・ロゴス・パトス・カイロス）をならべる。共通の結論が残すべきもの、すてるべきものはどれ？'),
        qp('ob', 14, 'cc', 'Read the critical thinking case on conflict and answer its questions. How would a structured controversy have changed the process?', '対立についての章末のケースを読んで問いに答える。構造化された論争をしていたら、進み方はどう変わった？'),
        qp('ps', 12, 'pa', 'Answer the personal application questions. For one of them, also write what someone who disagrees with you would answer.', '自分にあてはめる問いに答える。1つえらび、自分と意見のちがう人ならどう答えるかも書く。'),
        qp('po', 6, 'rq', 'Answer the review questions on political socialisation, culture and group decisions.', '政治的社会化・政治文化・集団の決め方についての章末の問いに答える。', 10)),
      px: [['Put the five steps of structured academic controversy in order.', 'Prepare one side in pairs; present while the other pair listens; open discussion; switch sides and present the opposite view; drop advocacy and write a shared conclusion.', 'Five.'],
        ['Which four outcomes improved compared with ordinary debate?', 'Learning, decision quality, attitudes toward the subject, and liking among the participants.', 'Four.'],
        ['Why must the shared conclusion come after switching sides, not before?', 'Only after each pair has argued both sides do they understand the whole question well enough to combine or go beyond both views.', 'Both sides first.'],
        ['Name three ideas from earlier lectures that the method uses.', 'Any three: preparation before speaking (write first), listening without interruption, explaining mechanisms, real disagreement, integration.', 'Look back.'],
        ['Write the first two sentences you would say when presenting the side you disagree with.', 'For example: "We will present this view as strongly as we can. Its best argument, as we understand it, is..."', 'Good faith.'],
        ['Plutarch says an enemy makes you watch your behaviour more carefully. Turn this into advice for preparing your side.', 'Prepare as if the other pair will find every weak point: check the evidence for each claim before you present it.', 'Expect the check.']],
      pxj: [['構造化された論争の5つの段階を順にならべる。', 'ペアで片方の側を準備 → もう一方のペアが聞く中で発表 → 自由に話し合う → 立場を入れかえて反対の見方を発表 → 側に立つのをやめ、共通の結論を書く。', '5つ。'],
        ['ふつうのディベートとくらべてよくなった4つの結果は？', '学び・決定の質・科目への態度・参加者どうしの好意。', '4つ。'],
        ['共通の結論を、立場を入れかえる前ではなくあとに書くのはなぜ？', '両方の側を論じてみて初めて、両方を合わせたりこえたりできるほど問い全体をわかるから。', 'まず両方。'],
        ['この方法が使っている、前の講の考えを3つあげる。', '話す前の準備（まず書く）・さえぎらずに聞く・しくみを説明する・本物の反対・統合、から3つ。', 'ふりかえる。'],
        ['自分が反対している側を発表する時、最初に言う2文を書く。', 'たとえば：「この見方をできるだけ強く発表します。わたしたちの理解では、いちばん強い論は…」', '誠意。'],
        ['プルタルコスは、敵がいるとふるまいに気をつけるようになると言う。これを、自分の側を準備する時の助言にする。', '相手のペアが弱点を全部見つけると思って準備する：発表する前に、それぞれの主張の証拠をたしかめる。', 'たしかめられる前提で。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las135', '2027-04', {
  "las135u9": {
    3: ["In the Zeguo deliberation, how did residents’ priorities change after learning and discussing?","Environmental projects such as sewage treatment rose",["Every project kept exactly the same place in the ranking","Residents chose to cancel all of the public projects","Only the projects that officials liked moved up"],"After deliberating, the random sample re-ranked the projects; environmental ones such as sewage treatment rose, and some favored projects fell."]
  },
  "las135u13": {
    3: ["According to the contact hypothesis, when does meeting reduce prejudice between groups?","Only under certain conditions, such as equal status",["Always, as soon as the two groups simply see each other more often","Never, because contact only makes people angrier","Only when one group is in charge of the other"],"Allport said contact helps only under conditions such as equal status, common goals, cooperation and support from authorities."]
  }
}, {
  "las135u9": {
    3: ["沢国の熟議で、学び話し合ったあと、住民の優先順位はどう変わった？","下水処理のような環境の事業が上がった",["どの事業も、順位がまったく同じままだった","住民は、公共の事業をすべてやめると決めた","役人の好む事業だけが、上に上がった"],"話し合ったあと、くじの住民は順位をつけ直した。下水処理のような環境の事業が上がり、人気だった事業の一部は下がった。"]
  },
  "las135u13": {
    3: ["接触仮説によると、集団どうしの偏見が、会うことでへるのはどんなとき？","対等な立場など、いくつかの条件があるときだけ",["おたがいの姿を見たとたん、いつでもへる","会うと人はもっと怒るので、決してへらない","一方がもう一方を、強い力で支配しているときだけ"],"オルポートは、対等な立場・共通の目標・協力・上からの支えのような条件があるときだけ、接触が役立つと言った。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las135', '2027-04', {
  "las135u1": { q: {
    0: "The students simply have nothing to say about the topic, because Japanese universities do not teach them how to form their own opinions before class begins",
    1: "Only from weak English skills, which made students unable to say anything at all in class",
    3: "Agree with the professor: shyness is fixed by nature, so nothing can be done and the class should simply move on to lectures only",
    4: "A louder teacher who calls on students at random until somebody finally answers the question asked"
  }, x: {
    1: "Because quiet students are always unhappy, so Hearn was simply wrong to call their behaviour polite in the first place"
  } },
  "las135u2": { q: {
    0: "It helped the slower students most, because the quick answer showed them the right way to think before they got confused or lost interest",
    1: "Nothing changed at all; the same few students answered as usual",
    2: "Vote first as a group, then think alone, and only then talk with a partner",
    3: "Open discussion with everyone first, then a written test at the end to check who was listening"
  }, x: {
    0: "Between two separate lessons, while students change rooms",
    1: "Both groups got the same amount of time, because teachers treated every student in exactly the same way"
  } },
  "las135u3": { q: {
    0: "People always overlapped with each other, and long silences of several seconds were normal",
    2: "Slow speakers always win in groups, because others get tired and let them have the last word"
  }, x: {
    1: "They are listening with respect, waiting to hear the new friend's opinions on every topic"
  } },
  "las135u4": { q: {
    0: "Nod silently while checking your phone, then change the topic to your own plans for the summer",
    1: "They stopped talking altogether and left the room before the end of the session",
    2: "Speakers simply get tired after talking for a long time, so they stop arguing and agree with whatever the listener believes",
    3: "Change the topic quickly to something you both agree on, to keep the peace"
  }, x: {
    0: "Praise the speech loudly at once so that the speaker feels good, and then raise every objection before others can speak",
    1: "Only the oldest listener may ask questions, and all others should stay silent to show respect to the speaker"
  } },
  "las135u5": { q: {
    1: "Both of them left the library angrily and agreed never to sit in the same room again after that",
    3: "It is against the law in many countries to settle a conflict halfway",
    4: "Both give up the room and move out to separate places starting next term"
  }, x: {
    0: "Compromise always leads to violence in the end, so people should fight openly from the start instead",
    1: "Choosing the most senior person's idea at once, so that differences between members do not slow the meeting down"
  } },
  "las135u6": { q: {
    2: "Knowing much more than an expert about a topic you have studied only briefly",
    3: "Speed limits on highways and new parking fees in all the large cities",
    4: "\"Let's not talk about politics at dinner; it only makes everyone angry and tired every time.\""
  }, x: {
    0: "They slowly lose the ability to read anything that is long, difficult or written in an older style",
    1: "Reading only old books and refusing to look at anything written by people of your own time"
  } },
  "las135u7": { q: {
    2: "Lying about your own values and beliefs so that you can win the argument",
    3: "Money, fame and personal power over others",
    4: "Yes, as long as it works and the uncle changes his mind in the end, the method you use does not matter at all"
  }, x: {
    0: "Promising the person money or a gift if they agree with you",
    1: "They spoke far too quietly at public meetings, so most people in the hall could not hear a word they said"
  } },
  "las135u8": { q: {
    0: "\"Fine, whatever you want. Do it your own way, and please don't ask me for help later when the whole plan fails, because I warned you.\"",
    1: "No differently from the other writers in the study",
    2: "Nobody was ever attacked on Wikipedia during the years of the study",
    3: "\"Your conclusion is simply wrong, and the data do not support it at all.\"",
    4: "No; you must stay completely silent and never say what you really think about it"
  }, x: {
    0: "\"Obviously\", \"clearly\" and \"without any doubt\", to sound more confident to others",
    1: "Laugh the whole thing off as a joke so that nobody takes the advice too seriously"
  } },
  "las135u9": { q: {
    1: "Only volunteers who already care about the topic attend, and they vote once at the start",
    2: "The plan was cancelled after the residents refused to take part in any of the meetings",
    4: "Only new roads and parking lots for private cars"
  }, x: {
    0: "They never heard about the war at all and stayed on the island as friends for the rest of their lives",
    1: "By banning all factions by force and letting one strong leader decide every public question alone"
  } },
  "las135u10": { q: {
    0: "Building ten more reactors as quickly as possible, and ending all of the plans to reduce nuclear power in the future",
    1: "Ask only university professors and experts in law, since ordinary citizens cannot really understand voting rules or the age question",
    2: "The decisions were kept secret, so nobody could complain",
    3: "About one week in total"
  }, x: {
    0: "Experts led every table and voted on behalf of the members, who mostly listened quietly to them"
  } },
  "las135u11": { q: {
    0: "It has no effect at all on the majority's thinking",
    2: "The rules of most meetings forbid having such a role at all, so it causes confusion",
    4: "Ban all disagreement in meetings so that nobody ever feels hurt by others"
  }, x: {
    0: "Americans had no newspapers at that time, so people could not learn about the different opinions held in other states and towns",
    1: "By avoiding all company until you feel strong enough to say no to anyone you meet"
  } },
  "las135u12": { q: {
    0: "Nowhere; nobody in the group has any part of it",
    2: "Vote at once to save time, and then let the person whose choice got the most votes explain to everyone why their choice was the best",
    4: "Shared facts are simply shorter and quicker to say aloud in a group"
  }, x: {
    0: "The many should never judge anything important, since only a few trained experts have the knowledge that is needed",
    1: "Experts should decide alone on every public question, since ordinary people cannot understand the real causes of their own problems at all"
  } },
  "las135u13": { q: {
    1: "Contact had no effect on prejudice in most of the 515 studies",
    2: "Equal-status contact between Mina herself and a Chinese classmate at school",
    4: "Two groups of students competing hard against each other for one single prize at school"
  }, x: {
    0: "Only the chairman spoke for the whole evening, and the members listened to him in silence without asking any questions",
    1: "Banning all public meetings in the city and arresting anyone who spoke against the government"
  } },
  "las135u14": { q: {
    0: "Only one pair speaks while all the others listen",
    1: "One pair wins a prize for giving the best argument of all",
    2: "No difference at all between the two methods in any of the results measured",
    3: "Leave the room and come back for the vote, since you already know your own side well enough"
  }, x: {
    0: "Enemies make you famous, since people always talk about anyone who has many enemies around them and want to know why",
    1: "Insult them in public as loudly as you can, so that everyone sees who is the stronger one",
    2: "That only experts can be right, and that common people are almost always wrong about things"
  } }
}, {
  "las135u1": { q: {
    0: "学生にはもともと言うことが何もない。日本の大学では、授業の前に自分の意見を作る練習をまったくしていないので、話す中身がないから",
    1: "英語の力が弱いことだけで、場や先生の話し方とはまったく関係がなかった",
    3: "先生に賛成する：内気は生まれつき決まっていて変わらないので、打つ手はなく、話し合いはやめて講義だけにするべきだ",
    4: "もっと声の大きい先生が、だれかが答えるまで、でたらめに次々と当てていくこと"
  }, x: {
    1: "静かな生徒はいつも心の中では不幸なので、ハーンがそれを礼儀正しさと呼んだこと自体が、はじめからまったくのまちがいだから",
    2: "思考とことばはまったく同じもので、ことばなしに考えることはだれにもできない"
  } },
  "las135u2": { q: {
    0: "待ち時間の長さは何も変えなかった。1秒でも3秒でも、答える学生の数と答えの長さはまったく同じだった",
    1: "学生がたいくつしてねむってしまい、だれも答えなくなった",
    2: "先に全員で投票し、そのあとでひとりで考え、最後にペアで話す",
    3: "考える時間はとらず、先生がすぐにでたらめに名前を当てて、答えさせる"
  }, x: {
    1: "どちらのグループも、答えるためにまったく同じ長さの時間をもらっていた"
  } },
  "las135u3": { q: {
    2: "ゆっくり話す人のほうが、いつも最後に順番をとって、話し合いに勝つことになるから",
    4: "会議をできるだけ早く終わらせて、話す時間をへらす"
  }, x: {
    1: "新しく来た人に敬意をはらい、その人の意見をしずかに聞こうとしているから"
  } },
  "las135u4": { q: {
    0: "「ぼくのインターンの話をさせて。ぼくのときは、もっとずっとひどかったんだよ」",
    1: "話すのをやめて、何も言わずにすぐに部屋を出ていった",
    2: "長く話すと話し手がつかれてしまい、もう言い返す力がすっかりなくなるから",
    4: "前よりもっと怒って、身がまえも強くなった"
  }, x: {
    0: "すぐに大声でほめて、それから、ほかの人よりも先に、思いつくすべての反論を言う",
    1: "聞き手は何も質問してはいけない。どんな質問も、すべて話し手へのうたがいを表してしまうから"
  } },
  "las135u5": { q: {
    1: "力の強いほうが勝って、窓は一日中ずっと開けたままにされることになった",
    3: "どんな妥協でも、まとまるまでに何年もかかってしまうこと",
    4: "年上のほうがひとりで決めて、もう一方はだまってそれにしたがう"
  }, x: {
    0: "妥協は統合よりもいつもよいやり方で、戦いをすぐに、しかもきれいに終わらせてくれる",
    1: "ちがいで会議がおそくならないよう、すぐにいちばん先輩の人の案を、そのまま全員でえらぶ"
  } },
  "las135u6": { q: {
    2: "教科書の絵を見たときに起きる、目の錯覚のようなもの",
    3: "学校の制服をなくすことと、夏休みを長くすること",
    4: "「夕食のときに政治の話をするのはやめようよ。みんなが怒って、つかれるだけだから」"
  }, x: {
    0: "長くてむずかしい本や、古い時代の本がだんだん読めなくなっていく",
    1: "古い時代の本だけを読み、自分の時代に書かれた新しい本はまったく読まないこと"
  } },
  "las135u7": { q: {
    2: "相手に合わせるために、自分の立場や考えをすっかり変えてしまうこと",
    4: "そう。おじが考えを変えてくれるなら、どんな言い方でも、うまくいけばそれでよい"
  }, x: {
    0: "相手に、たくさんのお金や高いほうびをあげると、先に約束すること",
    1: "集まりで話すときの声が小さすぎて、会場のほとんどの人に何も聞こえなかった"
  } },
  "las135u8": { q: {
    0: "「いいよ、好きにして。きみのやり方でどうぞ。うまくいかなくても、あとでぼくに助けを求めないでね。言ったからね」",
    1: "ほかの書き手と、まったく何も変わらずに見られた",
    3: "「あなたの結論はまちがいです。データはそれをまったく支えていません。」",
    4: "はい。相手をおだてて、いつも相手が正しいと言わなければならない"
  }, x: {
    0: "「明らかに」「まちがいなく」「だれが見ても」「当然」のような、もっと強くてはっきり言い切ることば",
    1: "ほかの人たちがいる前で、同じ忠告を、もう一度もっときびしい言い方でくり返す"
  } },
  "las135u9": { q: {
    1: "人々は電話で1回だけ短い質問に答えて、それですべてが終わりになってしまう",
    2: "住民が話し合いに出ることをこばんだので、計画がすべて中止された"
  }, x: {
    0: "戦争が始まったと聞くと、その日のうちに島を出て、それぞれの国へ帰った"
  } },
  "las135u10": { q: {
    0: "話し合いのあと、電力会社と政府に、すべての判断をそのまま任せてしまうことに賛成した",
    1: "ふつうの市民には選挙のしくみがわからないので、大学教授や法律の専門家だけに集まってもらってたのむ",
    2: "決定がすべて秘密にされていて、だれも知らなかったから"
  }, x: {
    0: "99人全員が1つの大きなホールに集まり、全員でいっしょに長い討論をした",
    1: "財産の多い人から順番に選んで"
  } },
  "las135u11": { q: {
    2: "その役の人の声がいつも小さくて、ほかの人に聞こえないから",
    4: "リーダーだけが話して、ほかの人たちはみんなしずかに聞いている"
  }, x: {
    0: "当時のアメリカには新聞が一つもなかったので、人はほかの州のちがう意見を知ることができなかったから",
    1: "まず、どんなときでも、だれに対してもいつも人に賛成することから始める"
  } },
  "las135u12": { q: {
    0: "どこにもない。グループの中のだれも何も持っていない",
    2: "それぞれのメモはほかの人には見せないでおき、話し合いを始める前にすぐに投票して、いちばん票の多い会場に決める",
    4: "みんなが知っている事実は、短くて言いやすいから"
  }, x: {
    0: "多くの人は何も判断してはならず、知識と経験のある少数の専門家だけが、すべてを代わりに決めるべきだ",
    1: "専門家だけで決めるべきだ。ふつうの人は、自分の問題がどこから来ているのか、その原因をまったく理解できないし、直し方もわからないから"
  } },
  "las135u13": { q: {
    4: "相手の集団について、テレビの番組やネットの短い動画を、家でひとりで見るだけのこと"
  }, x: {
    0: "議長だけが2時間ずっと話し、ほかの人はみんな何も言わずにだまって聞いていた",
    1: "市の中での公の集会をすべて禁じて、反対する人をすぐにつかまえること"
  } },
  "las135u14": { q: {
    0: "先生がどちらのペアが勝ちかを選んで決める",
    2: "2つのやり方のあいだに、まったく何の差もなかった",
    3: "いったん部屋を出て、もう一方のペアが終わって投票の時になったら、またもどってくる"
  }, x: {
    0: "敵がたくさんいると、人のうわさになって、そのぶん町じゅうでどんどん有名になれるから",
    1: "その人についての悪いうわさを、まわりの人たちにこっそりと流して広める",
    2: "専門家だけが正しく、ふつうの人たちの意見はほとんどいつもまちがっているという結論"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las135', '2027-04', {
  "las135u1": {"now":["In an online class, nobody turns on their mic when the teacher asks a question.","King found long silences in Japanese university classes. Silence still has many causes, from fear to politeness."],"nowj":["オンライン授業で、先生が質問してもだれもマイクをオンにしない。","キングは、日本の大学の授業に長い沈黙があると見つけた。沈黙には今も、恐れから礼儀まで多くの原因がある。"]},
  "las135u2": {"now":["A meeting starts with two minutes of writing ideas before anyone speaks.","Rowe found that waiting a few seconds after a question brought better answers. Time to think still makes discussion fairer and richer."],"nowj":["会議が、だれかが話す前の2分間のアイデア書きから始まる。","ロウは、質問のあと数秒待つとよりよい答えが出ると見つけた。考える時間は今も、議論を公平で豊かにする。"]},
  "las135u3": {"now":["In a video call, people talk over each other because of the delay.","Stivers found turn gaps in conversation are short in all languages. Small delays still disrupt the rhythm of talk."],"nowj":["ビデオ通話で、遅れのせいでみんなの話が重なる。","スティバースは、会話の順番の間はどの言語でも短いと見つけた。小さな遅れは今も、会話のリズムを乱す。"]},
  "las135u4": {"now":["A friend vents, and you repeat back what you heard before giving advice.","Rogers and Farson described active listening as understanding before replying. Careful listening still builds trust."],"nowj":["友だちがぐちを言い、アドバイスの前に聞いたことを言い返す。","ロジャーズとファーソンは、答える前に理解する積極的な聞き方を説いた。ていねいに聞くことは今も信頼を作る。"]},
  "las135u5": {"now":["Two roommates disagree about the thermostat and find a third option.","Follett described integration: finding a solution that meets both sides' real needs. Win-win problem solving still beats compromise."],"nowj":["ルームメイト2人が暖房の温度でもめ、第3の案を見つける。","フォレットは、両方の本当の必要を満たす解決、統合を説いた。両方が得する問題解決は今も、妥協に勝る。"]},
  "las135u6": {"now":["Someone sure about a policy tries to explain how it works and realizes they can't.","Fernbach found explaining policies step by step reduced extreme views. Asking \"how does it work?\" still softens overconfidence."],"nowj":["ある政策に自信のある人が、そのしくみを説明しようとしてできないと気づく。","ファーンバックは、政策を順に説明させると極端な考えがやわらぐと見つけた。「どう働くの？」と聞くことは今も、自信過剰をやわらげる。"]},
  "las135u7": {"now":["A campaign for climate action talks about protecting home and future generations.","Feinberg and Willer found arguments framed in the other side's values persuaded more. Speaking to others' values still works better than repeating your own."],"nowj":["気候対策の運動が、故郷と将来の世代を守ることを語る。","ファインバーグとウィラーは、相手の価値で語る議論のほうが説得力があると見つけた。相手の価値に語りかけることは今も、自分の価値をくり返すより効く。"]},
  "las135u8": {"now":["In a heated chat, you say \"I understand why you see it that way\" before disagreeing.","Yeomans found receptive language made people seem more trustworthy. Acknowledging others still lowers tension."],"nowj":["熱くなったチャットで、反対する前に「そう見える理由はわかる」と言う。","ヨーマンズは、受けとめる言葉で人がより信頼できるように見えると見つけた。相手を認めることは今も、緊張を下げる。"]},
  "las135u9": {"now":["A city picks residents by lottery to discuss how to spend part of its budget.","Fishkin showed that informed random groups change their views after discussion. Deliberative polls are still used by cities."],"nowj":["市がくじで住民を選び、予算の一部の使い方を話し合わせる。","フィシュキンは、情報を得たくじの集団は話し合いのあと考えを変えると示した。熟議型の世論調査は今も、市で使われる。"]},
  "las135u10": {"now":["A government holds a citizens' panel on a divisive energy policy.","Korea's citizen panel on the Shin Kori reactors reached a decision both sides accepted. Deliberation can still resolve hard public choices."],"nowj":["政府が、意見の分かれるエネルギー政策について市民の会議を開く。","韓国の新古里原発の市民会議は、両側が受け入れた結論を出した。熟議は今も、むずかしい公共の選択を解決しうる。"]},
  "las135u11": {"now":["In a team, one person honestly disagrees and the group reconsiders.","Nemeth found real dissent improves group thinking, but a fake devil's advocate does less. Genuine disagreement still sharpens decisions."],"nowj":["チームで1人が本気で反対し、グループが考えなおす。","ネメスは、本物の反対意見は集団の思考をよくするが、形だけの反対役は効果が小さいと見つけた。本当の反対は今も、決定をするどくする。"]},
  "las135u12": {"now":["In a group project, everyone talks about what all know and nobody shares unique facts.","Stasser and Titus found groups miss hidden information members hold alone. Asking each person for what only they know still improves choices."],"nowj":["グループ課題で、みんな全員が知っていることを話し、自分だけの情報はだれも出さない。","ステイサーとタイタスは、集団は個人だけが持つ隠れた情報を見落とすと見つけた。その人だけが知ることを聞くことは今も、選択をよくする。"]},
  "las135u13": {"now":["Students from rival schools work together on a project and become friends.","Allport's contact hypothesis says equal, cooperative contact reduces prejudice. Shared goals still help groups get along."],"nowj":["対立する学校の生徒がいっしょに課題に取りくみ、友だちになる。","オルポートの接触仮説は、対等な協力の接触が偏見を減らすと言う。共通の目標は今も、集団の仲をよくする。"]},
  "las135u14": {"now":["In a debate class, students argue one side and then switch to argue the other.","The Johnsons found structured controversy improved learning and agreement. Arguing both sides still deepens understanding."],"nowj":["ディベートの授業で、生徒が一方を論じたあと、立場を入れかえて反対側を論じる。","ジョンソン兄弟は、構造化された論争が学びと合意をよくすると見つけた。両方の立場で論じることは今も、理解を深める。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las135', '2027-04', {
  "las135u3": {"4":["A meeting is always taken over by the two fastest speakers. Which is a way facilitators make turns explicit?","Going around the circle or using a talking object",["Letting the fastest speaker talk first","Ending the meeting early","Asking only yes-or-no questions"],"A round or a talking object gives the turn by rule, not by speed, so people who need time still get heard."]}
}, {
  "las135u3": {"4":["会議がいつも、速く話す2人にとられてしまう。進行役が発言の順番をはっきりさせる方法はどれ？","輪になって順に回す、または話す人が持つ物を使う",["いちばん速い人に先に話させる","会議をできるだけ早く終わらせて、話す時間をへらす","はい・いいえの質問だけをする"],"順に回す・話す人が持つ物を使うと、順番が速さではなく決まりで来るので、時間が要る人も聞いてもらえる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las135', '2027-04', {"las135u1":{"2":["A teacher makes every student think aloud while solving puzzles. For some students this changes little; for others, scores drop. What is the lesson for designing discussion?","Give time to think before talking, since talking while thinking can hurt some.",["Make everyone talk more.","Some students simply cannot discuss, so they should be left out of group work.","Stop all discussion."],"In Kim's study, talking while solving lowered East Asian American students' scores but changed little for European American students; good discussion needs a design."]},"las135u3":{"3":["Researchers timed the gap between a yes-or-no question and its answer in ten languages. Japanese speakers answered fastest, Danish slowest, at almost half a second. What is the most important point?","The shared pattern of quick turn-taking was much larger than the differences.",["Danish speakers are rude.","Japanese speakers never pause.","Each language takes turns in a completely different way, so no shared human pattern exists."],"In Stivers' 2009 study, people everywhere tried to avoid long gaps; the differences were small next to that shared pattern."]},"las135u4":{"1":["You talk about a topic you care about to someone who listens closely and does not argue. What is likely to happen to your views?","They become more complex and less extreme.",["They become more extreme.","You stop talking and leave the room before the conversation is over.","You forget them."],"Itzchakov and Kluger found that speakers with good listeners felt less defensive, saw both sides of their own view and became less extreme."],"3":["A friend explains why she is upset with her boss. Before adding your own view, which step best shows active listening?","Put what you heard into your own words and check it.",["Explain why she is wrong.","Change the topic quickly to something you both agree on, to keep the peace.","Stay silent until the end."],"Rogers and Farson argued that paraphrasing first shows you heard the total meaning and lets the speaker correct you."]},"las135u8":{"2":["On a heated online forum, one editor writes, \"I see why you think that; here is where I differ.\" Based on research on Wikipedia talk pages, what is more likely?","Others are less likely to attack that editor personally later.",["That editor is attacked more.","Nobody on the forum is ever attacked, whatever anyone writes there.","That editor leaves."],"Editors whose language was more receptive were less likely to become targets of personal attacks later; receptiveness is not agreement."]},"las135u9":{"1":["Ordinary polls measure what people think before they have had a chance to think. Which design best fixes this?","A random sample learns, discusses with moderators, questions experts, then answers again",["Experts vote for the public","People answer once by phone","Only volunteers who already care about the topic attend, and they vote once at the start"],"Fishkin's deliberative poll gives a representative sample balanced materials, discussion and expert questions, then measures opinion again."]},"las135u11":{"1":["One team appoints a member to play devil's advocate; another team has a member who truly disagrees. Which team is likely to produce more, and more original, ideas?","The team with the real dissenter, because real disagreement makes others search more",["The devil's advocate team","Neither, because disagreement of any kind always blocks new ideas in every group","They will be the same"],"In Nemeth's 2001 study, groups with an authentic dissenter produced more and more original ideas than groups with a devil's advocate."]},"las135u12":{"3":["Four group members each read different facts about three candidates. Facts that everyone read favor candidate A; facts held by only one member each favor B, the best candidate overall. What do groups usually do?","Talk mostly about the shared facts and choose A",["Pool all the hidden facts and choose B","Refuse to choose any candidate until a leader decides for them","Choose at random"],"In Stasser and Titus's 1985 experiment, groups discussed what everyone already knew and missed facts held by one person (a hidden profile)."]}}, {"las135u1":{"2":["先生が、全員にパズルを解きながら声に出して考えさせる。ある学生にはほとんど変わらないが、別の学生は点が下がる。話し合いを組み立てるうえでの教えは？","考えながら話すとじゃまになる人もいるので、話す前に考える時間をとる。",["全員にもっと話させる。","話し合いができない学生もいるので、グループの活動からはずしておく。","話し合いをすべてやめる。"],"キムの研究では、解きながら話すと東アジア系アメリカ人の学生の点は下がり、ヨーロッパ系アメリカ人の学生はほとんど変わらなかった。よい話し合いには組み立てがいる。"]},"las135u3":{"3":["研究者が10の言語で、はい・いいえの問いの終わりから答えの始まりまでの間をはかった。いちばん速いのは日本語、いちばん遅いのはデンマーク語で、0.5秒近く。いちばん大事な点は？","すばやく順番をとる共通の形のほうが、ちがいよりずっと大きかった。",["デンマーク語の話し手は失礼だ。","日本語の話し手は間をあけない。","言語ごとに順番のとり方がまったくちがうので、人間に共通の形はない。"],"スタイヴァースたちの2009年の研究では、どこの人も長い間をさけようとした。ちがいは、その共通の形にくらべて小さかった。"]},"las135u4":{"1":["大事に思う話題について、よく聞いて言い返さない人に話す。あなたの考えはどうなりやすい？","より複雑で、極端でなくなる。",["より極端になる。","話がまだ終わらないうちに、だまって部屋を出ていく。","忘れる。"],"イツチャコフとクルーガーは、よい聞き手に話した人は身がまえが減り、自分の考えの両面を見て、極端でなくなると見つけた。"],"3":["友だちが、上司に腹を立てているわけを話す。自分の意見を足す前に、積極的な聞き方をいちばんよく示すのは？","聞いたことを自分のことばで言い、合っているか確かめる。",["相手がなぜまちがっているかを説明する。","けんかにならないよう、2人とも賛成できる話題にすぐ変える。","最後までだまっている。"],"ロジャーズとファーソンは、先に言い直すと、意味の全体を聞いたことが伝わり、相手がまちがいを直せると論じた。"]},"las135u8":{"2":["言い合いの多いネットの場で、ある編集者が「そう考える理由はわかる。私がちがうのはここだ」と書く。ウィキペディアのノートページの研究から、何が起きやすい？","その編集者は、あとで個人攻撃を受けにくい。",["その編集者のほうが攻撃される。","何を書いても、その場ではだれも攻撃されない。","その編集者はやめていく。"],"受けとめることばを使う編集者ほど、あとで個人攻撃の的になりにくかった。受けとめることは賛成することではない。"]},"las135u9":{"1":["ふつうの世論調査は、人が考える機会をもつ前の考えをはかる。これをいちばんよく直すやり方は？","くじで選んだ人々が学び、進行役と話し合い、専門家に質問し、もう一度答える",["専門家が市民の代わりに投票する","人々は電話で1回だけ短い質問に答えて、それですべてが終わりになってしまう","ボランティアだけが参加する"],"フィシュキンの討論型世論調査は、代表的な人たちにかたよらない資料・話し合い・専門家への質問をあたえ、もう一度考えをはかる。"]},"las135u11":{"1":["1つのチームは、わざと反対する役を1人決める。もう1つのチームには、本当に反対している人が1人いる。より多く、より独創的な考えを出しそうなのは？","本物の反対者のいるチーム。本当の反対は、ほかの人にもっと探させるから",["わざと反対する役のいるチーム","どちらでもない。反対はどのグループでもいつも新しい考えをじゃまするから","どちらも同じ"],"ネメスの2001年の研究では、本物の反対者がいるグループは、悪魔の代弁者がいるグループより多く、より独創的な案を出した。"]},"las135u12":{"3":["4人のメンバーが、3人の候補について、それぞれちがう事実を読む。全員が読んだ事実は候補Aに有利で、1人ずつしか知らない事実は、全体でいちばんよい候補Bに有利。グループはふつうどうする？","おもに共通の事実を話し、Aを選ぶ",["かくれた事実を全部出し合い、Bを選ぶ","リーダーが決めるまで、どの候補もえらぼうとしない","でたらめに選ぶ"],"スタッサーとタイタスの1985年の実験では、グループは全員が知っていることを話し、1人だけが知る事実を見落とした（かくれたプロフィール）。"]}});

/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」：手順・決まり・見方の番号や順番を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（tools/learn.js ③順番。中身・答えの考えはそのまま） */
TW_EDR('las135', '2027-04', {"las135u2":{"2":["A teacher asks a hard question, and the same three students always answer first. She wants quiet students to speak too. How should she use think-pair-share?","Give everyone time to think alone, then talk with one partner, then share with the class",["Ask the class to vote on an answer first, then let students think on their own","Put students in pairs right away so that they can skip the time thinking alone","Call on the quiet students first, in front of the whole class, so they must speak"],"Think alone (often in writing), then with one partner, then with everyone: each step is a little more public, so the risk grows slowly and quiet students arrive with something to say."]}}, {"las135u2":{"2":["先生がむずかしい問いを出すと、いつも同じ3人が先に答える。静かな学生にも話してほしい。シンク・ペア・シェアをどう使う？","まず全員がひとりで考え、次に1人の相手と話し、最後にクラスで共有する",["先にクラス全体で答えに投票させ、そのあとでひとりで考えさせる","すぐにペアにして、ひとりで考える時間ははぶいて話し合わせる","静かな学生を、クラス全員の前で最初にあてて、話すようにさせる"],"ひとりで考え（よく書く）、相手1人と、それから全員と。1段ごとに少しずつ人前になるので、こわさがゆっくりふえ、静かな学生も言うことを持って話せる。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las135', '2027-04', {
  "las135u10": {"3":["A city wants citizens to decide a hard question in one evening. In the Shin Kori case in Korea, citizens first studied it for months. What would the one-evening plan lose most?","Time to learn both sides and rethink before deciding",["The chance to invite people who are already experts","The certainty that all citizens will agree in the end","The power of the chair to choose the result for them"],"Over about three months, 471 citizens studied materials from both sides, asked questions, and spent a final weekend in discussion. Many people accepted the result because citizens had learned before deciding."],"4":["In Ireland, 99 citizens chosen by lot studied a question and recommended a change. Then the whole country voted on it. What does each step add?","The small group studies deeply; the vote lets everyone decide",["The small group decides alone; the vote only counts its members","The small group explains the law; the vote picks its next chair","The small group speaks for experts; the vote removes their views"],"A small group has time to learn, but it cannot give consent for everyone. In 2018 about two thirds of voters agreed with the change that the assembly had recommended."]}
}, {
  "las135u10": {"3":["ある市が、むずかしい問題を市民にひと晩で決めてもらおうとしている。韓国の新古里（シンコリ）の公論化では、市民がまず何か月も学んだ。ひと晩の案で、いちばん失われるものは？","両方の立場を学び、考え直してから決める時間",["もともとくわしい専門家を集められる機会","最後には全員の意見が同じになるという保証","市民に代わって、議長が結果を選ぶことのできる力"],"約3か月かけて、471人の市民が両方の立場の資料を学び、質問し、最後の週末に話し合った。学んでから決めたので、多くの人が結果を公平だと受け入れた。"],"4":["アイルランドでは、くじで選ばれた99人の市民が問題を学んで、変えることをすすめ、そのあと国民投票をした。2つの段階は、それぞれ何を足している？","少人数が深く学び、投票で全員が決める",["少人数だけで決め、投票はその人数を数える","少人数が法律を説明し、投票で次の議長を選ぶ","少人数が専門家の代わりに話し、投票でそれを消す"],"少人数なら学ぶ時間をとれるが、国民みんなの代わりに同意することはできない。2018年の国民投票では、約3分の2の投票者が、市民議会のすすめた変更に賛成した。"]}
});
