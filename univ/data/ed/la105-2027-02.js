/* LA 105 学術的文章作法 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は la101-2027-02.js と同じ）。
   1月版（la105-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Schopenhauer「文体について」「著作について」・Trollope『自伝』・Quiller-Couch『書くことの技術』・Spencer『文体の哲学』・Strunk『文章の要素』1918・
     Bleyer『新聞の書き方と編集』1913・Darwin『種の起源』・Wikipedia の検証可能性の方針・Orwell・Pascal・Lincoln と Everett・Franklin『自伝』・
     Stevenson・Twain）と 📘 教科書（OpenStax Writing Guide with Handbook、CC BY）。
     書いてから見本を見る練習問題6問（書き直す課題なので1問12分）。URL は 2026-12-12 に開いて題を確かめた。
     分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lwr1・lwr14 は2つ）＝ 1月版とあわせて30。期末は30問。 */
(() => {
  const ID = 'la105', ED = '2027-02', PM = 12;
  const WG = 'https://openstax.org/books/writing-guide/pages/';
  // 教科書（OpenStax Writing Guide with Handbook）の節：[英, 日] の組
  const tb = (n, t, slug, m, q, qj) => [[`OpenStax Writing Guide with Handbook, ${n} ${t}`, WG + slug, m, q, 'tb'],
    [`OpenStax『Writing Guide with Handbook』${n} ${t}（英語）`, WG + slug, m, qj, 'tb']];
  const hb = (part, m, q, qj) => tb('Handbook,', part, 'handbook', m, q, qj);
  // 原典：[英, 日] の組
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const QC = ['Arthur Quiller-Couch, On the Art of Writing (1916)', 'アーサー・クィラー＝クーチ『書くことの技術』（1916）'];
  const STR = ['William Strunk Jr., The Elements of Style (1918)', 'ウィリアム・ストランク・ジュニア『文章の要素』（1918）'];
  const D = {
    lwr1: {
      ...RD(src('Arthur Schopenhauer, "On Style", in The Art of Literature (translated by T. Bailey Saunders, 1891)', 'アルトゥル・ショーペンハウアー「文体について」『文学の技術』（T・ベイリー・ソーンダーズ英訳、1891・英語）', GB(10714), 51,
        'Schopenhauer says that obscure writing usually comes from unclear thinking. Find the sentence where he says this, and give one example from your own reading.', 'ショーペンハウアーは、わかりにくい文はたいてい考えがはっきりしないことから来ると言う。そう言う文を見つけ、自分の読んだものから例を1つあげる。'),
        tb('10.1', 'Making a Case: Defining a Position Argument', '10-1-making-a-case-defining-a-position-argument', 7, 'What makes a position "arguable"? Write one arguable and one non-arguable statement about your city.', '立場が「議論できる」とはどういうことか。自分の町について、議論できる文とできない文を1つずつ書く。'),
        tb('10.5', 'Writing Process: Creating a Position Argument', '10-5-writing-process-creating-a-position-argument', 40, 'Follow the section\'s steps up to a working thesis for a topic you care about. Write the thesis in one sentence.', 'この節の手順にそって、自分が大事に思う題で仮の主張（テーゼ）まで進める。主張を1文で書く。')),
      px: [['Is this a thesis? "Many people use smartphones." If not, rewrite it as one.', 'No; nobody would disagree. For example: "Schools should ban smartphones during lessons because they cut attention more than they help learning."', 'A thesis makes a claim that a reasonable person could disagree with.'],
        ['Narrow this thesis: "Technology is changing education."', 'For example: "Automatic feedback on writing helps beginners revise more often."', 'A narrow thesis can be supported in a short essay.'],
        ['Write a one-sentence main point for an email asking your manager for a day off.', 'For example: "Could I take Friday, 10 March, off to attend my sister\'s graduation?"', 'The reader should know what you want after the first sentence.'],
        ['A student\'s draft has three different main ideas. What should they do first?', 'Choose the one idea that matters most for the reader and cut or move the others.', 'One main point makes every paragraph easier to plan.'],
        ['Turn this topic into a thesis with a reason: "Public libraries".', 'For example: "Cities should keep public libraries open in the evening, because many workers can only study after work."', 'A thesis with "because" shows the claim and its main reason.'],
        ['Test your thesis: write the strongest sentence someone who disagrees might say.', 'For example, for the library thesis: "Evening opening costs too much for the few people who would come."', 'If no one could disagree, it is not yet a thesis.']],
      pxj: [['これは主張（テーゼ）か。「多くの人がスマホを使う」。ちがうなら、主張に書き直す。', 'ちがう。だれも反対しない。たとえば「学校は授業中のスマホを禁止すべきだ。学びを助けるより集中を切るから」。', '主張は、筋の通った人が反対しうることを言う。'],
        ['この主張をせまくする：「技術が教育を変えている」。', 'たとえば「作文への自動のフィードバックは、初心者が書き直す回数をふやす」。', 'せまい主張なら、短い文章で支えられる。'],
        ['上司に休みをお願いするメールの、主な点を1文で書く。', 'たとえば「3月10日の金曜日、妹の卒業式に出るためにお休みをいただけますか」。', '読み手は最初の1文で、あなたが何を求めているかわかるべき。'],
        ['生徒の下書きに、ちがう主な考えが3つある。まず何をすべきか。', '読み手にいちばん大事な1つを選び、ほかはけずるか動かす。', '主な点が1つなら、どの段落も組み立てやすい。'],
        ['この題を、理由つきの主張にする：「公共図書館」。', 'たとえば「市は公共図書館を夜も開けるべきだ。多くの働く人は仕事のあとにしか勉強できないから」。', '「から」のある主張は、主張と主な理由を示す。'],
        ['自分の主張をためす：反対する人が言いそうな、いちばん強い1文を書く。', 'たとえば図書館の主張なら「夜に開けるのは、来る少しの人のためには費用がかかりすぎる」。', 'だれも反対できないなら、まだ主張ではない。']],
      x: [['A student is asked to write about climate change and starts with: "Climate change is a very important and complex topic that affects many people in many ways." What is the best advice?', 'Replace it with a specific, arguable main point, such as what one city should do and why.', ['Keep it, because it is true.', 'Add more words like "very" to sound serious.', 'Start with a dictionary definition instead.'], 'The sentence is true but says nothing anyone would disagree with; a main point should be specific enough to argue for.'],
        ['You must write a 300-word report for busy managers on whether to buy new software. Where should your recommendation go?', 'In the first sentence or two, followed by the reasons.', ['At the very end, as a surprise.', 'In the middle, after the history of the company.', 'Nowhere; managers should decide for themselves.'], 'Busy readers need the main point first; the rest of the report supports it.']],
      xj: [['気候変動について書く課題で、生徒が「気候変動はとても大事で複雑な話題で、多くの人に多くの形で影響する」と書き始めた。いちばんよい助言は？', 'ある町が何をすべきかとその理由など、具体的で議論できる主な点に書きかえる。', ['正しいので、そのままでよい。', 'まじめに聞こえるよう「とても」などをふやす。', 'かわりに辞書の定義から始める。'], 'この文は正しいが、だれも反対しないことしか言っていない。主な点は、論じられるほど具体的であるべき。'],
        ['いそがしい管理職のために、新しいソフトを買うべきかを300語の報告に書く。おすすめ（結論）はどこに置くか。', '最初の1〜2文に置き、そのあとに理由を書く。', ['おどろかせるために、いちばん最後。', '会社の歴史のあと、真ん中。', 'どこにも書かない。管理職が自分で決めるべき。'], 'いそがしい読み手には、主な点が先に要る。報告の残りはそれを支える。']]
    },
    lwr12: {
      ...RD(src('Anthony Trollope, An Autobiography (1883), Chapter XV', 'アンソニー・トロロープ『自伝』（1883）第15章（英語）', GB(5978), 43,
        'Trollope wrote 250 words every quarter of an hour before going to work. What does he say about waiting for inspiration? Do you agree?', 'トロロープは出勤前に、15分ごとに250語を書いた。ひらめきを待つことについて、彼は何と言うか。あなたは賛成か。'),
        src(QC[0] + ', Lecture II "The Practice of Writing"', QC[1] + ' 第2講「書く練習」（英語）', GB(17470), 49,
          'Quiller-Couch says writing is a craft learned by practice, like any other. Which of his pieces of advice could you start this week?', 'クィラー＝クーチは、書くことはほかの技と同じく練習で身につくと言う。彼の助言のうち、今週から始められるのはどれか。'),
        tb('4.5', 'Writing Process: Making the Personal Public', '4-5-writing-process-making-the-personal-public', 32, 'Try the freewriting or brainstorming activity in this section for ten minutes. What surprised you in what you wrote?', 'この節のフリーライティングかブレインストーミングを10分ためす。書いたものでおどろいたことは？'),
        tb('13.5', 'Research Process: Making Notes, Synthesizing Information, and Keeping a Research Log', '13-5-research-process-making-notes-synthesizing-information-and-keeping-a-research-log', 14, 'How can notes and a research log make the first draft easier to start?', 'メモと調べものの記録は、最初の下書きを始めやすくするのにどう役立つか。')),
      px: [['Freewrite for 5 minutes on "a place I learned something". Then underline one sentence worth keeping.', 'Any honest freewrite is fine; the sentence you keep is usually concrete, e.g. "The bus stop where my grandmother taught me to count coins."', 'Freewriting separates producing from judging.'],
        ['Write a "bad first sentence" on purpose for an essay about sleep, then a better one.', 'Bad: "Sleep is something everyone does." Better: "Teenagers who sleep less than seven hours remember less of what they studied."', 'Allowing a bad start removes the fear that blocks the next sentence.'],
        ['Plan a writing routine like Trollope\'s, but realistic for your life. Write when, where and how much.', 'For example: "Every weekday, 7:00–7:20 on the train, about 150 words."', 'A small, fixed routine beats waiting for inspiration.'],
        ['Why might talking your idea aloud to a friend help when you cannot start writing?', 'Speaking forces you to put the idea in sentences without worrying about style; you can then write down what you said.', 'Many blocks come from trying to be perfect, not from having no ideas.'],
        ['Turn this list of notes into one rough paragraph without stopping to fix it: "rent rising, young people leave city, shops close".', 'For example: "Because rents keep rising, many young people leave the city, and with fewer customers, local shops begin to close."', 'A rough paragraph gives you something to revise.'],
        ['Write three questions you could answer to start an essay on "online learning".', 'For example: "What helped me learn online? What made it hard? What would I change?"', 'Questions give the blank page a direction.']],
      pxj: [['「何かを学んだ場所」について5分フリーライティングする。残す価値のある文に1つ線を引く。', '正直に書けばどれでもよい。残す文はたいてい具体的。たとえば「祖母が小銭の数え方を教えてくれたバス停」。', 'フリーライティングは、書くことと判断することを分ける。'],
        ['睡眠についての文章の「ひどい最初の1文」をわざと書き、次によい1文を書く。', 'ひどい：「睡眠はだれでもすること」。よい：「7時間より少なく眠る10代は、勉強したことをあまり覚えていない」。', 'ひどい始まりを許すと、次の文をさまたげるおそれが消える。'],
        ['トロロープのような、でも自分の生活に合う書く習慣を計画する。いつ・どこで・どれだけを書く。', 'たとえば「平日毎日、7:00〜7:20 に電車で、約150語」。', '小さく決まった習慣は、ひらめきを待つよりよい。'],
        ['書き始められないとき、友だちに考えを声に出して話すとなぜ助かるのか。', '話すと、文体を気にせずに考えを文にすることになる。話したことを書けばよい。', '多くの行きづまりは、考えがないからではなく、完璧にしようとすることから来る。'],
        ['このメモの並びを、止まって直さずに、荒い1段落にする：「家賃が上がる、若者が町を出る、店が閉まる」。', 'たとえば「家賃が上がり続けるので、多くの若者が町を出て、客がへると地元の店が閉まり始める」。', '荒い段落があれば、書き直すものができる。'],
        ['「オンラインの学び」についての文章を始めるために、答えられる問いを3つ書く。', 'たとえば「オンラインで何が学びを助けたか」「何がむずかしかったか」「何を変えるか」。', '問いが、白いページに方向をあたえる。']],
      x: [['A graduate student has collected all her research but has not written a word in three weeks because "the introduction is not perfect yet". What is the best advice?', 'Start with an easier section, such as the methods, or write a rough introduction quickly and fix it later.', ['Wait until she feels inspired.', 'Read more research until the introduction becomes clear.', 'Spend another week polishing the first sentence.'], 'Writer\'s block often comes from demanding perfection in the first draft; starting anywhere and revising later breaks it.']],
      xj: [['大学院生は調べものを全部集めたが、「序論がまだ完璧でない」ので3週間1語も書いていない。いちばんよい助言は？', '方法の節などやさしい節から始めるか、序論を荒く早く書いて、あとで直す。', ['ひらめきを感じるまで待つ。', '序論がはっきりするまで、もっと研究を読む。', 'もう1週間、最初の1文をみがく。'], '書けない状態は、最初の下書きに完璧を求めることから来ることが多い。どこからでも始めて、あとで直せばやぶれる。']]
    },
    lwr4: {
      ...RD(src('Herbert Spencer, The Philosophy of Style (1852), Part I "Causes of Force in Language Which Depend upon Economy of the Mental Energies"', 'ハーバート・スペンサー『文体の哲学』（1852）第1部「頭の力の節約による、ことばの力」（英語）', GB(5849), 80,
        'Spencer says every word the reader must decode costs some of the reader\'s attention. Find two of his examples and rewrite them in modern English.', 'スペンサーは、読み手が解きほぐす1語ごとに、読み手の注意が少しずつ使われると言う。例を2つ見つけ、今の英語に書き直す。'),
        tb('18.3', 'Glance at Genre: Genre, Audience, Purpose, Organization', '18-3-glance-at-genre-genre-audience-purpose-organization', 15, 'Pick a text you wrote recently. Who was the audience, and what was the purpose?', '最近書いた文を1つ選ぶ。読み手はだれで、目的は何だったか。'),
        tb('7.7', 'Evaluation: Effect on Audience', '7-7-evaluation-effect-on-audience', 8, 'Which questions in this section could you ask a test reader about your draft?', 'この節の問いのうち、下書きのためし読みをする人にきけるのはどれか。'),
        tb('3.3', 'Glance at Genre: The Literacy Narrative', '3-3-glance-at-genre-the-literacy-narrative', 6, 'How does this genre adjust details for readers who do not share the writer\'s background?', 'このジャンルは、書き手と背景を共有しない読み手のために、細かいところをどう調整するか。')),
      px: [['Rewrite for a 12-year-old: "The municipality will implement a new waste-segregation protocol effective next quarter."', 'For example: "From April, the city will ask everyone to sort rubbish into three bins."', 'Plain words and a concrete date help readers outside the field.'],
        ['A tech support guide says, "Just reboot the router." Who might not understand, and what would you add?', 'Someone who does not know what a router is or how to reboot it; add "the box with blinking lights" and "unplug it for 30 seconds, then plug it in".', 'Experts forget which steps felt hard when they were beginners.'],
        ['Why did tappers in Newton\'s study overestimate how many songs listeners would guess?', 'They heard the melody in their heads while tapping, so they could not imagine hearing only knocks.', 'Once we know something, it is hard to imagine not knowing it.'],
        ['Give two ways to test whether your writing is clear to someone outside your field.', 'Ask a non-expert to read it and explain it back; watch where they slow down or ask questions.', 'Only a real reader can show what the writer cannot see.'],
        ['Rewrite this sentence by replacing an abstract word with an example: "The policy had various negative outcomes."', 'For example: "After the policy began, bus fares rose and two clinics closed."', 'Concrete examples cost the reader less effort than abstract labels.'],
        ['You are explaining "interest rate" to a friend. Write two sentences with an everyday example.', 'For example: "An interest rate is the price of borrowing money. If you borrow 100,000 won at 5% a year, you pay back 105,000 won after a year."', 'Numbers and familiar situations make abstract terms concrete.']],
      pxj: [['12歳の子にわかるように書き直す：「当自治体は次の四半期より新たな廃棄物分別規程を施行する」。', 'たとえば「4月から市は、ごみを3つの箱に分けるようお願いします」。', 'やさしいことばと具体的な日付は、分野の外の読み手を助ける。'],
        ['サポートの案内に「ルーターを再起動してください」とだけある。わからない人はだれか。何を足すか。', 'ルーターが何か、再起動の仕方を知らない人。「ランプが点滅している箱」「30秒コンセントをぬき、さしなおす」を足す。', '専門家は、初心者のときにむずかしかった手順をわすれる。'],
        ['ニュートンの研究で、たたく人が、聞く人の当てる曲の数を多く見積もったのはなぜか。', 'たたきながら頭の中でメロディーが聞こえていたので、たたく音だけを聞く状態を想像できなかった。', '一度知ると、知らない状態を想像するのはむずかしい。'],
        ['自分の文が分野の外の人にわかるかを確かめる方法を2つあげる。', '専門でない人に読んでもらい、説明し返してもらう。どこで読むのがおそくなるか、何をきくかを見る。', '書き手に見えないものは、本物の読み手だけが示せる。'],
        ['抽象的なことばを例に置きかえて書き直す：「その政策はさまざまな悪い結果をもたらした」。', 'たとえば「政策が始まってから、バスの運賃が上がり、診療所が2つ閉まった」。', '具体的な例は、抽象的な名前より読み手の手間が少ない。'],
        ['友だちに「金利」を説明する。身近な例を入れて2文で書く。', 'たとえば「金利はお金を借りる値段。10万ウォンを年5%で借りると、1年後に10万5千ウォン返す」。', '数字と身近な場面が、抽象的なことばを具体的にする。']],
      x: [['An engineer writes instructions for the public on using a new ticket machine. Colleagues say they are clear, but many travellers still get stuck. What is the best next step?', 'Watch a few real travellers use the machine with the instructions and rewrite the steps where they get stuck.', ['Add more technical detail.', 'Tell travellers to ask the colleagues.', 'Make the font smaller to fit more text.'], 'Colleagues share the engineer\'s knowledge (the curse of knowledge); only readers without it reveal the unclear steps.']],
      xj: [['技術者が、新しい切符の機械の使い方を一般向けに書いた。同僚は「わかりやすい」と言うが、多くの客がまだつまずく。いちばんよい次の一歩は？', '本物の客が説明書を見ながら機械を使うのを何人か見て、つまずく手順を書き直す。', ['技術の説明をもっと足す。', '客に同僚にきくよう言う。', 'たくさん入るよう字を小さくする。'], '同僚は技術者と同じ知識を持っている（知識の呪い）。その知識のない読み手だけが、わかりにくい手順を見せてくれる。']]
    },
    lwr2: {
      ...RD(src(STR[0] + ', Rules 8–9 (the paragraph as the unit of composition; topic sentences)', STR[1] + ' きまり8〜9（段落は文章の単位・話題文・英語）', GB(37134), 13,
          'Strunk says each paragraph should be one topic. Take a paragraph you wrote and check: what is its one topic?', 'ストランクは、1つの段落は1つの話題だと言う。自分の書いた段落で確かめる：その1つの話題は何か。'),
        src(STR[0] + ', Rules 14–18 (loose sentences, parallel form, related words, one tense, emphatic words at the end)', STR[1] + ' きまり14〜18（だらだら文・並べる形・関係する語・時制・強調は文末・英語）', GB(37134), 17,
          'Which of these five rules would most improve your own paragraphs? Rewrite one sentence of yours using it.', 'この5つのきまりのうち、自分の段落をいちばんよくするのはどれか。それを使って自分の1文を書き直す。'),
        hb('H2 Paragraphs and Transitions', 10, 'List three transition words for adding, three for contrasting and three for showing results.', '足す・対比する・結果を示すつなぎのことばを3つずつ書き出す。'),
        tb('10.6', 'Editing Focus: Paragraphs and Transitions', '10-6-editing-focus-paragraphs-and-transitions', 7, 'What is the difference between a transition between sentences and a transition between paragraphs?', '文と文のつなぎと、段落と段落のつなぎはどうちがうか。'),
        tb('11.3', 'Glance at Genre: Reasoning Strategies and Signal Words', '11-3-glance-at-genre-reasoning-strategies-and-signal-words', 25, 'Which signal words show cause and effect? Use two of them in a paragraph about sleep and exams.', '原因と結果を示す合図のことばはどれか。睡眠と試験についての段落で2つ使う。'),
        tb('6.5', 'Writing Process: Creating a Proposal', '6-5-writing-process-creating-a-proposal', 25, 'Read the parts on drafting and organizing the body. How does the section suggest ordering the paragraphs of a proposal?', '下書きと本文の組み立ての部分を読む。この節は、提案の段落をどんな順にならべるようすすめるか。'),
        tb('4.7', 'Evaluation: Structure and Organization', '4-7-evaluation-structure-and-organization', 5, 'Use the section\'s checklist on one of your paragraphs. What is missing?', 'この節のチェックを自分の段落1つに使う。何が足りないか。')),
      px: [['Write a topic sentence for a paragraph that will show that cycling to work saves money.', 'For example: "Cycling to work can save a commuter hundreds of dollars a year."', 'A topic sentence states what the paragraph will prove.'],
        ['Add the missing "explain" step: "Reading before bed improves sleep. A 2009 study found reading for six minutes reduced stress by 68%."', 'For example: "...Lower stress makes it easier to fall asleep, so a short reading habit can help people rest."', 'Evidence needs a sentence that connects it back to the point.'],
        ['Which sentence does not belong? "Trees cool cities. Their shade lowers street temperatures. Leaves release water that cools the air. Pine trees grow in cold climates."', '"Pine trees grow in cold climates."', 'Every sentence should support the topic sentence.'],
        ['Join the two sentences with a fitting transition: "The plan is cheap. It will take three years."', 'For example: "The plan is cheap; however, it will take three years."', 'A transition shows the logical link (here, contrast).'],
        ['Split this paragraph idea into two paragraphs and write both topic sentences: "Remote work saves commuting time and it also makes teamwork harder."', '1) "Remote work saves workers hours of commuting each week." 2) "However, remote work can make teamwork harder."', 'One paragraph, one main idea.'],
        ['Write a full paragraph (4–5 sentences) with point, support, explanation and link, on why breakfast matters for students.', 'Point: breakfast helps concentration. Support: a fact or example. Explain: how energy affects attention. Link: so schools could offer breakfast.', 'Point–support–explain–link gives the reader a complete small argument.']],
      pxj: [['自転車通勤がお金の節約になると示す段落の、話題文を書く。', 'たとえば「自転車で通勤すると、1年に何万円も節約できる」。', '話題文は、その段落が何を示すかを言う。'],
        ['足りない「説明」を足す：「寝る前の読書は眠りをよくする。2009年の研究では、6分の読書でストレスが68%へった」。', 'たとえば「…ストレスが少ないと寝つきやすいので、短い読書の習慣は休むのを助ける」。', '根拠には、それを主張につなぎもどす文が要る。'],
        ['合わない文はどれか。「木は町をすずしくする。木かげは道の温度を下げる。葉は水を出して空気を冷やす。松は寒い気候で育つ」。', '「松は寒い気候で育つ」。', 'どの文も話題文を支えるべき。'],
        ['合うつなぎのことばで2文をつなぐ：「その計画は安い。3年かかる」。', 'たとえば「その計画は安い。しかし、3年かかる」。', 'つなぎのことばは、論理のつながり（ここでは対比）を示す。'],
        ['この考えを2つの段落に分け、両方の話題文を書く：「在宅勤務は通勤時間を省き、チームの仕事もむずかしくする」。', '1)「在宅勤務は、毎週何時間もの通勤を省く」。2)「しかし在宅勤務は、チームの仕事をむずかしくしうる」。', '1つの段落に、1つの主な考え。'],
        ['生徒にとって朝ごはんが大事なわけについて、主張・支え・説明・つなぎのある段落（4〜5文）を書く。', '主張：朝ごはんは集中を助ける。支え：事実か例。説明：エネルギーが注意にどう効くか。つなぎ：だから学校は朝ごはんを出せる。', '主張・支え・説明・つなぎで、読み手に小さな議論がまるごと伝わる。']],
      x: [['A paragraph begins, "Many people have opinions about homework," then gives one study showing homework helps older students but not young children, and ends there. What is the best revision?', 'Start with a topic sentence that states the point (homework helps older students more than young ones) and add a sentence explaining what the study means for schools.', ['Add two more studies without changing anything else.', 'Remove the study and keep the opening sentence.', 'Move the paragraph to the end of the essay.'], 'The paragraph lacks a real topic sentence and the explaining step that links the evidence to the point.']],
      xj: [['段落が「宿題について多くの人が意見を持っている」で始まり、宿題は年上の生徒には役立つが小さな子には役立たないという研究を1つ出して、そこで終わる。いちばんよい直し方は？', '主張を言う話題文（宿題は小さな子より年上の生徒に役立つ）で始め、その研究が学校にとって何を意味するかを説明する文を足す。', ['ほかは変えずに、研究を2つ足す。', '研究をけずり、最初の文を残す。', '段落を文章の最後に動かす。'], 'この段落には、本当の話題文と、根拠を主張につなぐ説明がない。']]
    },
    lwr8: {
      ...RD(src('Willard Grosvenor Bleyer, Newspaper Writing and Editing (1913), Chapter IV "Structure and Style in News Stories", to the part on "Unconventional Leads"', 'ウィラード・G・ブライヤー『新聞の書き方と編集』（1913）第4章「ニュース記事の組み立てと文体」、「型にはまらないリード」の前まで（英語）', GB(65884), 37,
        'Bleyer explains why the most important facts go in the first paragraph (the "lead"). List his reasons, then check today\'s top news story: does it follow them?', 'ブライヤーは、なぜいちばん大事な事実を最初の段落（リード）に置くのかを説明する。理由を書き出し、今日のトップニュースが従っているか確かめる。'),
        tb('8.3', 'Glance at Genre: Informal and Formal Analytical Reports', '8-3-glance-at-genre-informal-and-formal-analytical-reports', 13, 'Where does the section say the summary or conclusion goes in a formal report? Why?', 'この節は、正式な報告で要約や結論をどこに置くと言うか。なぜか。'),
        tb('8.5', 'Writing Process: Creating an Analytical Report', '8-5-writing-process-creating-an-analytical-report', 43, 'Draft the opening paragraph of a short report on a question you care about, putting the finding first.', '自分が大事に思う問いについての短い報告の最初の段落を、わかったことを先に置いて下書きする。')),
      px: [['Rewrite as an inverted-pyramid lead: "The council met on Tuesday. After a long debate about many topics, it voted 7–2 to close the main road to cars on Sundays."', 'For example: "The city council voted 7–2 on Tuesday to close the main road to cars on Sundays."', 'The lead gives who, what and when first.'],
        ['Rank these facts for a news story about a factory fire: (a) the factory was built in 1990, (b) 200 workers were evacuated safely, (c) the fire started at 3 a.m.', 'b, c, a.', 'Most important and newest information comes first.'],
        ['Write the first sentence of an email reporting a delay to a client.', 'For example: "Your order will arrive on 14 March, three days later than planned, because of a supplier problem."', 'Business writing also puts the main news first.'],
        ['Why does the inverted pyramid suit readers who scroll or skim?', 'They may read only the first lines; if the main facts are there, they still get the news.', 'Structure should match how people actually read.'],
        ['Give one kind of writing where the inverted pyramid is a poor choice, and why.', 'A mystery story or a joke, where the ending must stay hidden until the end.', 'Choose a structure by purpose and reader.'],
        ['Write a 3-sentence inverted-pyramid summary of something that happened at your school or work this week.', 'Sentence 1: the main event; sentence 2: key details (who, how many); sentence 3: background.', 'Practising the shape makes it automatic.']],
      pxj: [['逆ピラミッドのリードに書き直す：「議会は火曜日に開かれた。多くの話題について長く議論したあと、日曜日に大通りを車通行止めにすることを7対2で決めた」。', 'たとえば「市議会は火曜日、日曜日に大通りを車通行止めにすることを7対2で決めた」。', 'リードは、だれが・何を・いつを先に言う。'],
        ['工場の火事の記事で、事実をならべる：(a) 工場は1990年にできた (b) 200人の働き手が無事に避難した (c) 火は午前3時に出た。', 'b、c、a。', 'いちばん大事で新しい情報が先。'],
        ['取引先に遅れを知らせるメールの、最初の1文を書く。', 'たとえば「ご注文の品は、仕入れ先の問題で、予定より3日おくれの3月14日に届きます」。', '仕事の文でも、主な知らせを先に置く。'],
        ['逆ピラミッドが、スクロールやななめ読みをする読み手に合うのはなぜか。', '最初の数行しか読まないかもしれない。主な事実がそこにあれば、知らせは伝わる。', '組み立ては、人が実際にどう読むかに合わせる。'],
        ['逆ピラミッドが合わない文章の種類を1つあげ、なぜか言う。', 'ミステリーや冗談。終わりまで結末をかくしておく必要がある。', '組み立ては、目的と読み手で選ぶ。'],
        ['今週、学校か職場であったことを、逆ピラミッドで3文にまとめる。', '1文目：主なできごと。2文目：大事な細かいこと（だれ・何人）。3文目：背景。', '形を練習すると、自然に使えるようになる。']],
      x: [['You write a monthly update for 200 staff, most of whom read only the first lines on their phones. This month the big news is a change in the holiday policy. How should you start?', 'With the holiday policy change and its date, in the first sentence.', ['With a friendly greeting and the weather.', 'With a list of everything that happened this month in order.', 'With the history of the holiday policy.'], 'For readers who skim, the inverted pyramid puts the most important news at the very top.']],
      xj: [['200人の社員に毎月のお知らせを書く。ほとんどはスマホで最初の数行しか読まない。今月の大きな知らせは休みのきまりの変更。どう始めるか。', '最初の1文で、休みのきまりの変更とその日付を書く。', ['親しいあいさつと天気から。', '今月あったことを全部、順番にならべて。', '休みのきまりの歴史から。'], 'ななめ読みする読み手のために、逆ピラミッドはいちばん大事な知らせをいちばん上に置く。']]
    },
    lwr9: {
      ...RD(src('Charles Darwin, On the Origin of Species (1859), Chapter VI "Difficulties on Theory"', 'チャールズ・ダーウィン『種の起源』（1859）第6章「学説の難点」（英語）', GB(1228), 93,
        'Darwin lists the objections himself before answering them. Choose one objection: how fairly does he state it, and how does he answer?', 'ダーウィンは、答える前に自分で反論をならべる。反論を1つ選ぶ：どれだけ公平に言っているか。どう答えているか。'),
        tb('10.3', 'Glance at Genre: Thesis, Reasoning, and Evidence', '10-3-glance-at-genre-thesis-reasoning-and-evidence', 11, 'What does this section say about addressing counterarguments?', 'この節は、反論にふれることについて何と言うか。'),
        tb('11.5', 'Writing Process: Reasoning Supported by Evidence', '11-5-writing-process-reasoning-supported-by-evidence', 25, 'Plan an argument with one counterargument and your response, using the section\'s steps.', 'この節の手順で、反論1つとそれへの答えをふくむ議論を計画する。')),
      px: [['Write the strongest counterargument to: "Cities should make public transport free."', 'For example: "Free transport would cost billions that could be spent on more buses and better service."', 'Answer the strongest objection, not the weakest.'],
        ['Write a response to the counterargument above that concedes part of it.', 'For example: "It is expensive, but cities could fund it from parking fees, and fuller buses reduce traffic costs."', 'Conceding a fair point makes the rest of your argument more believable.'],
        ['Complete the template: "Some argue that ___. This is partly true, because ___. However, ___."', 'For example: "Some argue that homework builds discipline. This is partly true, because regular practice helps memory. However, long homework for young children shows little benefit."', 'The template keeps the objection fair and the answer clear.'],
        ['Why did Darwin\'s chapter of difficulties make his book more persuasive, not less?', 'Readers saw he had thought about their doubts and had answers; it showed honesty and confidence.', 'Facing objections builds trust.'],
        ['Where in an essay can counterarguments go? Give two options.', 'In a separate paragraph before the conclusion, or inside each body paragraph after the main support.', 'Place them where the reader would naturally raise them.'],
        ['Rewrite this dismissive sentence fairly: "Only fools think tourism harms cities."', 'For example: "Some residents worry that tourism raises rents and crowds streets, and these concerns deserve an answer."', 'Fair wording invites readers who disagree to keep reading.']],
      pxj: [['「市は公共交通を無料にすべきだ」へのいちばん強い反論を書く。', 'たとえば「無料にすると何十億もかかり、そのお金でバスをふやしサービスをよくできる」。', 'いちばん弱い反論ではなく、いちばん強い反論に答える。'],
        ['上の反論に、一部を認めながら答える文を書く。', 'たとえば「費用は高い。でも駐車料金でまかなえるし、バスが満員になれば渋滞の損もへる」。', '正しい点を認めると、残りの議論が信じられやすくなる。'],
        ['型をうめる：「___と言う人もいる。これは一部正しい。___だから。しかし___」。', 'たとえば「宿題は自制心を育てると言う人もいる。これは一部正しい。くり返しは記憶を助けるから。しかし小さな子への長い宿題には、ほとんど効果がない」。', '型を使うと、反論は公平に、答えははっきりする。'],
        ['ダーウィンの難点の章は、なぜ本の説得力をへらさず、ふやしたのか。', '読み手は、彼が自分たちの疑いを考え、答えを持っているとわかった。正直さと自信が見えた。', '反論に向き合うと信頼が生まれる。'],
        ['文章のどこに反論を置けるか。2つあげる。', '結論の前の別の段落、または各段落の主な支えのあと。', '読み手が自然に疑問を持つところに置く。'],
        ['見下した文を公平に書き直す：「観光が町を害すると思うのはばかだけだ」。', 'たとえば「観光で家賃が上がり道がこむと心配する住民もいる。その心配には答えるべきだ」。', '公平なことば選びは、反対の読み手に読み続けてもらえる。']],
      x: [['A student argues that schools should start at 10 a.m. A classmate says, "Parents who work early cannot take their children to school then." What is the best way to handle this in the essay?', 'State the objection fairly and answer it, for example by proposing early supervised activities for children who arrive early.', ['Leave it out so the essay stays positive.', 'Say the classmate does not care about sleep.', 'Change the thesis to "Schools should start at 8 a.m."'], 'Like Darwin, a strong writer states the best objection fairly and answers it, which makes the argument more convincing.']],
      xj: [['生徒が、学校は10時に始めるべきだと論じる。同級生が「朝早く働く親は、その時間に子どもを送れない」と言う。文章でどうあつかうのがいちばんよいか。', '反論を公平に書き、答える。たとえば早く来る子のために、大人が見守る朝の活動を提案する。', ['文章を明るく保つために書かない。', '同級生は睡眠を大事にしていないと書く。', '主張を「学校は8時に始めるべきだ」に変える。'], 'ダーウィンのように、強い書き手はいちばんよい反論を公平に書いて答える。それで議論の説得力が増す。']]
    },
    lwr10: {
      ...RD(src('Wikipedia, "Wikipedia:Verifiability" (policy page; read the opening and the sections on reliable sources and the burden of evidence)', 'ウィキペディア「Wikipedia:Verifiability（検証可能性）」（方針のページ。冒頭と、信頼できる情報源・証明の責任の節・英語）', 'https://en.wikipedia.org/wiki/Wikipedia:Verifiability', 29,
          'Why does Wikipedia require that readers can check a source, rather than that the information is true? How did the Bicholim hoax get past this rule?', 'ウィキペディアが「情報が正しいこと」でなく「読み手が出典を確かめられること」を求めるのはなぜか。ビコリムのでっちあげは、なぜこのきまりをすりぬけたのか。'),
        src('Wikipedia, "Reliability of Wikipedia" (the sections on hoaxes and false information)', 'ウィキペディア「Reliability of Wikipedia（ウィキペディアの信頼性）」（でっちあげと誤った情報の節・英語）', 'https://en.wikipedia.org/wiki/Reliability_of_Wikipedia', 15,
          'Find the Bicholim conflict in this article. How long did the hoax last, and how was it discovered?', 'この記事でビコリム紛争をさがす。でっちあげはどれだけ続き、どう見つかったか。'),
        tb('13.1', 'The Research Process: Where to Look for Existing Sources', '13-1-the-research-process-where-to-look-for-existing-sources', 27, 'What is the difference between a scholarly source and a popular source? Name one of each on your topic.', '学術的な情報源と一般向けの情報源はどうちがうか。自分の題で1つずつあげる。'),
        tb('13.3', 'Glance at the Research Process: Key Skills', '13-3-glance-at-the-research-process-key-skills', 5, 'Which key skill would have caught the Bicholim hoax earlier?', 'どの大事な技があれば、ビコリムのでっちあげをもっと早く見つけられたか。'),
        tb('12.1', 'Introducing Research and Research Evidence', '12-1-introducing-research-and-research-evidence', 7, 'What makes research evidence stronger than personal opinion in an argument?', '議論で、調べた根拠が個人の意見より強いのはなぜか。')),
      px: [['An article cites "Smith, History of Goa, 1923" for a surprising fact. What two checks can you do?', 'Search a library catalogue (e.g. WorldCat) to see whether the book exists, and look for other sources that report the same fact.', 'A citation is only useful if it can be found and confirmed.'],
        ['Why can a well-written article with many footnotes still be false?', 'Footnotes can point to sources that do not exist or do not say what is claimed; style is not evidence.', 'Check the sources, not the look.'],
        ['Rank as starting points for a report on air pollution: a personal blog, a government environmental agency report, a peer-reviewed review article.', 'Review article and agency report first, blog last (though the blog might point to sources).', 'Prefer sources with checks and accountability.'],
        ['How should you use Wikipedia in academic writing?', 'Use it to get an overview and to find the sources it cites; read and cite those sources instead.', 'Wikipedia is a map, not the final destination.'],
        ['An AI tool gives you a quote "from Einstein". What should you do before using it?', 'Search for the quote in a reliable collection or the original text; many famous quotes are misattributed.', 'Unverified quotes spread easily, especially from tools that can invent text.'],
        ['Write a sentence that reports a fact with its source, so readers can check it.', 'For example: "According to the World Health Organization (2021), air pollution causes about 7 million early deaths each year."', 'Naming the source lets readers verify.']],
      pxj: [['記事が、おどろく事実の出典として「Smith『ゴアの歴史』1923」をあげている。できる確かめ方を2つ。', '図書館の目録（WorldCat など）で本があるか調べる。同じ事実を伝えるほかの情報源をさがす。', '出典は、見つかって確かめられて初めて役立つ。'],
        ['よく書けて注も多い記事が、それでもまちがいでありうるのはなぜか。', '注が、存在しない、または主張どおりのことを言っていない情報源を指すことがある。文体は根拠ではない。', '見た目ではなく出典を確かめる。'],
        ['大気汚染の報告を始める場所として順位をつける：個人のブログ、政府の環境機関の報告、査読つきの総説論文。', '総説論文と機関の報告が先、ブログは最後（ただしブログが出典を教えてくれることはある）。', '確認と責任のある情報源を選ぶ。'],
        ['学術的な文章で、ウィキペディアをどう使うべきか。', '全体をつかみ、そこにのっている出典を見つけるために使う。その出典を読んで引用する。', 'ウィキペディアは地図で、行き先ではない。'],
        ['AIの道具が「アインシュタインのことば」を出した。使う前に何をするか。', '信頼できる名言集かもとの文でさがす。有名なことばは、ほかの人のものとまちがわれていることが多い。', '確かめていない引用は、とくに文を作れる道具から、かんたんに広がる。'],
        ['読み手が確かめられるよう、出典つきで事実を伝える1文を書く。', 'たとえば「世界保健機関（2021）によると、大気汚染で毎年約700万人が早く亡くなっている」。', '出典を言えば、読み手は確かめられる。']],
      x: [['While writing a report, you find a perfect statistic on a website, but the page gives no source and the organisation behind it is unclear. What should you do?', 'Search for the statistic in an original, reliable source (such as the agency that produced it); use and cite that source, or leave the number out.', ['Use it, since it supports your point.', 'Use it but write "studies show" without a citation.', 'Change the number slightly so it is your own.'], 'A fact you cannot trace cannot be checked by readers; good writers cite only sources that can be verified.']],
      xj: [['報告を書いているとき、サイトにぴったりの統計を見つけたが、ページに出典がなく、後ろの団体もはっきりしない。どうするか。', 'その統計を、もとの信頼できる情報源（作った機関など）でさがし、それを使って引用する。見つからなければ数字を使わない。', ['自分の主張を支えるので使う。', '使うが、引用なしで「研究によると」と書く。', '自分のものになるよう、数字を少し変える。'], 'たどれない事実は、読み手が確かめられない。よい書き手は、確かめられる情報源だけを引用する。']]
    },
    lwr11: {
      ...RD(src('Charles Darwin, "An Historical Sketch of the Progress of Opinion on the Origin of Species" (preface to later editions of the Origin, from 1861)', 'チャールズ・ダーウィン「種の起源についての考えの進みの歴史的素描」（1861年からの版の序・英語）', GB(2009), 33,
          'Darwin names the people who had similar ideas before him. Why would an author who wants credit do this? What does it show readers?', 'ダーウィンは、自分より前に似た考えを持った人の名前をあげる。手がらがほしい著者が、なぜこうするのか。読み手に何を示すか。'),
        tb('13.6', 'Spotlight on … Ethical Research', '13-6-spotlight-on-ethical-research', 6, 'What counts as plagiarism, according to this section? Give one example that students often do not realise.', 'この節によると、何が盗用になるか。生徒が気づかないことの多い例を1つあげる。'),
        tb('10.8', 'Spotlight on … Citation', '10-8-spotlight-on-citation', 6, 'When do you need to cite a paraphrase, even if all the words are your own?', '言葉が全部自分のものでも、言いかえを引用しなければならないのはいつか。'),
        tb('12.6', 'Editing Focus: Integrating Sources and Quotations', '12-6-editing-focus-integrating-sources-and-quotations', 10, 'Rewrite one "dropped quotation" from your own writing so it is introduced and explained.', '自分の文から「落としただけの引用」を1つ、紹介と説明つきに書き直す。'),
        tb('14.2', 'Glance at Form: Citation Style, Purpose, and Formatting', '14-2-glance-at-form-citation-style-purpose-and-formatting', 13, 'Why do different fields use different citation styles (MLA, APA)?', '分野によって引用の形（MLA・APA）がちがうのはなぜか。'),
        hb('H11 Quotations, H13 MLA In-Text Citations and H14 In-Text Citation Models (APA)', 23, 'Write the same in-text citation in MLA and in APA style for a book you have read.', '読んだ本を1冊使い、同じ文中の引用を MLA と APA の形で書く。')),
      px: [['Is this plagiarism? A student copies one sentence from a website into an essay without quotation marks but lists the website at the end.', 'Yes; copied words need quotation marks and an in-text citation, not only a listing at the end.', 'Readers must see which words are not yours.'],
        ['Paraphrase and cite: "Sleep helps the brain store new memories" (Walker, 2017).', 'For example: "During sleep, the brain files away what we learned during the day (Walker, 2017)."', 'A paraphrase changes the words and structure but still credits the source.'],
        ['Do you need to cite "Water boils at 100°C at sea level"? Why or why not?', 'No; it is common knowledge that readers can find in many general sources.', 'Common knowledge need not be cited; specific findings and ideas do.'],
        ['Introduce this quotation with a signal phrase: "Writing is thinking on paper."', 'For example: "As the teacher William Zinsser put it, \'Writing is thinking on paper.\'"', 'Signal phrases tell readers whose words they are reading.'],
        ['You got the idea for your essay\'s structure from a classmate\'s talk. Should you credit it? How?', 'Yes; for example, add a note or acknowledgement: "I thank Minji Park, whose talk suggested this structure."', 'Ideas, not only words, deserve credit.'],
        ['Why does citing sources make your own argument stronger?', 'It shows the evidence behind your claims, lets readers check it, and shows you know the field.', 'Citation is a sign of honesty and of competence.']],
      pxj: [['これは盗用か。生徒がサイトの1文を引用符なしで文章に写し、最後にサイトの名前をのせた。', '盗用。写したことばには引用符と文中の出典が要り、最後にのせるだけでは足りない。', '読み手には、どのことばが自分のものでないか見えなければならない。'],
        ['言いかえて引用する：「睡眠は脳が新しい記憶をたくわえるのを助ける」（Walker, 2017）。', 'たとえば「眠っているあいだに、脳はその日に学んだことを整理してしまう（Walker, 2017）」。', '言いかえは、ことばと組み立てを変えるが、出典の手がらは示す。'],
        ['「水は海面の高さで100℃でふっとうする」に引用は要るか。なぜか。', '要らない。多くの一般的な本にある常識だから。', '常識は引用しなくてよい。特定の発見や考えには要る。'],
        ['合図のことばでこの引用を紹介する：「書くことは、紙の上で考えることだ」。', 'たとえば「教師のウィリアム・ジンサーが言ったように、『書くことは、紙の上で考えることだ』」。', '合図のことばで、だれのことばを読んでいるか読み手に伝わる。'],
        ['文章の組み立ての案を、同級生の発表からもらった。手がらを示すべきか。どう示すか。', '示すべき。たとえば注や謝辞で「この組み立てを示してくれたパク・ミンジさんに感謝する」。', 'ことばだけでなく考えにも、手がらを示す。'],
        ['出典を引用すると、自分の議論がなぜ強くなるのか。', '主張の根拠を見せ、読み手が確かめられ、その分野を知っていることを示すから。', '引用は、正直さと力量のしるし。']],
      x: [['You are short of time and find a paragraph in an online article that says exactly what you want. You change a few words and put it in your essay without a citation. What is the problem?', 'It is still plagiarism: the ideas and structure are the author\'s, so you must cite them (and quote any exact words), or write your own paragraph.', ['No problem, because you changed some words.', 'No problem, because the article was free online.', 'It is fine if you add the article to a reading list later.'], 'Changing a few words does not make another person\'s paragraph yours; the source must be credited.']],
      xj: [['時間がなく、ネットの記事に言いたいことそのままの段落を見つけた。数語を変えて、引用なしで文章に入れた。何が問題か。', 'それでも盗用。考えと組み立ては著者のものなので、引用する（同じことばは引用符に入れる）か、自分の段落を書く。', ['いくつかことばを変えたので問題ない。', '記事はネットで無料なので問題ない。', 'あとで読書リストに記事をのせればよい。'], '数語変えても、他人の段落は自分のものにならない。出典の手がらを示さなければならない。']]
    },
    lwr5: {
      ...RD(src('George Orwell, "Politics and the English Language" (1946), at the Orwell Foundation', 'ジョージ・オーウェル「政治と英語」（1946）オーウェル財団のページ（英語）', 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/', 45,
          'Orwell gives five bad passages at the start. Pick one and rewrite it in plain English. Which of his six rules did you use?', 'オーウェルは最初に悪い文を5つあげる。1つ選んでやさしい英語に書き直す。6つのきまりのどれを使ったか。'),
        src('George Orwell, "Why I Write" (1946), at the Orwell Foundation', 'ジョージ・オーウェル「なぜ書くか」（1946）オーウェル財団のページ（英語）', 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/why-i-write/', 20,
          'Orwell names four motives for writing. Which one is strongest for you?', 'オーウェルは書く動機を4つあげる。あなたにいちばん強いのはどれか。'),
        hb('H5 Words and Language (including "Exact Words")', 17, 'Find three examples of vague or worn-out words in this section and their better replacements.', 'この節から、あいまいな語や使い古した語と、そのよい言いかえを3つ見つける。'),
        tb('12.8', 'Spotlight on … Bias in Language and Research', '12-8-spotlight-on-bias-in-language-and-research', 6, 'How can word choice hide or reveal bias? Give one example.', 'ことば選びは、かたよりをどうかくし、どう見せるか。例を1つあげる。')),
      px: [['Rewrite with Orwell\'s rules: "At this point in time, we are in a position to commence the implementation of the plan."', '"We can now start the plan."', 'Short, plain words carry the same meaning.'],
        ['Change to active voice: "Mistakes were made by the management."', '"The managers made mistakes."', 'Active voice shows who did what.'],
        ['Replace the worn-out phrase: "This new phone is a game changer."', 'For example: "This new phone charges fully in 15 minutes."', 'A specific fact says more than a cliché.'],
        ['Why does Orwell say vague language can be dangerous in politics?', 'It can hide unpleasant facts (e.g. "pacification" for bombing villages) and make bad actions sound acceptable.', 'Clear words make actions visible and open to judgement.'],
        ['Orwell\'s sixth rule says to break the rules rather than say anything barbarous. When might you keep a technical word?', 'When it is the exact term and readers know it, e.g. "photosynthesis" in a biology class.', 'The rules serve clarity; they are not ends in themselves.'],
        ['Rewrite a sentence from a recent text of yours using at least two of Orwell\'s rules, and say which.', 'Any honest example; e.g. cutting "in order to" (rule 3) and replacing "utilise" with "use" (rule 2).', 'Applying rules to your own writing is where they become habits.']],
      pxj: [['オーウェルのきまりで書き直す：「現時点において、当方は計画の実施を開始する立場にある」。', '「いま計画を始められる」。', '短くやさしいことばで、同じ意味が伝わる。'],
        ['能動態にする：「経営陣によってまちがいがなされた」。', '「経営陣がまちがえた」。', '能動態は、だれが何をしたかを示す。'],
        ['使い古した言い方を置きかえる：「この新しいスマホはゲームチェンジャーだ」。', 'たとえば「この新しいスマホは15分で満充電になる」。', '具体的な事実は、決まり文句より多くを語る。'],
        ['オーウェルは、政治であいまいなことばが危ないと言う。なぜか。', 'いやな事実をかくし（村の爆撃を「平定」と言うなど）、悪い行いを受け入れやすく聞こえさせるから。', 'はっきりしたことばは、行いを見えるようにし、判断できるようにする。'],
        ['オーウェルの6つめのきまりは、ひどい文を書くくらいならきまりをやぶれと言う。専門の語を残すのはどんなときか。', 'それが正確な語で、読み手が知っているとき。たとえば生物の授業の「光合成」。', 'きまりはわかりやすさのためにあり、それ自体が目的ではない。'],
        ['最近書いた文から1文を選び、オーウェルのきまりを2つ以上使って書き直し、どれを使ったか言う。', '正直な例ならどれでもよい。たとえば「〜するために」をけずり（きまり3）、「活用する」を「使う」に変える（きまり2）。', '自分の文にきまりを当てはめると、習慣になる。']],
      x: [['A company announcement says, "Due to restructuring, some positions have been impacted." Using Orwell\'s rules, what is the most honest rewrite?', '"We are cutting 40 jobs in the sales team."', ['"Some changes have occurred in our organisation."', '"Due to restructuring, positions are being optimised."', '"We are on an exciting journey of transformation."'], 'Orwell asks for concrete, active wording that says who does what; the vague version hides that people are losing their jobs.']],
      xj: [['会社のお知らせに「組織再編により、一部の職位に影響が生じた」とある。オーウェルのきまりで、いちばん正直な書き直しは？', '「営業チームの40人分の仕事をなくします」。', ['「組織にいくつかの変化が起きた」。', '「組織再編により、職位が最適化されている」。', '「私たちは変革のわくわくする旅の途中です」。'], 'オーウェルは、だれが何をするかを言う、具体的で能動のことばを求める。あいまいな文は、人が職を失うことをかくしている。']]
    },
    lwr6: {
      ...RD(src(QC[0] + ', Lecture V "Interlude: On Jargon"', QC[1] + ' 第5講「幕あい：ジャーゴンについて」（英語）', GB(17470), 45,
          'Quiller-Couch names two main vices of jargon. What are they? Find one example of each in a news article or company website.', 'クィラー＝クーチは、ジャーゴンの2つの大きな悪いくせをあげる。何か。ニュースか会社のサイトから、それぞれの例を1つ見つける。'),
        src('Arthur Schopenhauer, "On Authorship", in The Art of Literature (translated by T. Bailey Saunders, 1891)', 'アルトゥル・ショーペンハウアー「著作について」『文学の技術』（T・ベイリー・ソーンダーズ英訳、1891・英語）', GB(10714), 24,
          'Schopenhauer divides writers into those who write because they have something to say and those who write for other reasons. How can a reader tell the difference?', 'ショーペンハウアーは、言いたいことがあって書く人と、ほかの理由で書く人を分ける。読み手はどう見分けられるか。'),
        src('Robert Louis Stevenson, "The Morality of the Profession of Letters" (1881), in Essays in the Art of Writing', 'ロバート・ルイス・スティーヴンソン「文筆という仕事の道徳」（1881）『書く技術についての随筆』（英語）', GB(492), 35,
          'Stevenson says a writer owes readers truth and care. How does writing to impress, as in the Sokal paper, break this duty?', 'スティーヴンソンは、書き手は読み手に真実とていねいさを負うと言う。ソーカルの論文のように感心させるために書くことは、この務めをどうやぶるか。'),
        tb('8.8', 'Spotlight on … Discipline-Specific and Technical Language', '8-8-spotlight-on-discipline-specific-and-technical-language', 6, 'When is technical language useful, and when does it become jargon?', '専門のことばが役立つのはいつで、ジャーゴンになるのはいつか。'),
        tb('9.3', 'Glance at Genre: Rhetorical Strategies', '9-3-glance-at-genre-rhetorical-strategies', 16, 'Which appeal (ethos, pathos, logos) did Sokal\'s article misuse by sounding impressive?', 'ソーカルの論文は、もっともらしく聞こえることで、どの訴え（エトス・パトス・ロゴス）を悪用したか。')),
      px: [['Translate into plain English: "We will leverage cross-functional synergies to drive impactful outcomes."', 'For example: "Teams from different departments will work together to get better results."', 'If plain words say the same thing, the jargon was empty.'],
        ['A paper says, "The discourse problematises the hegemonic epistemic frameworks." What question should a reader ask?', '"What exactly does this mean, and what evidence supports it?"', 'Difficult words are not evidence of deep ideas.'],
        ['Why did Sokal\'s nonsense article get published?', 'It sounded impressive, flattered the editors\' views and was not checked by an expert in physics.', 'Readers (and editors) must check content, not style.'],
        ['When is a technical term the right choice? Give one example.', 'When readers share it and it is more exact than everyday words, e.g. "standard deviation" in a statistics report.', 'Use jargon only for readers who share it, and define it for others.'],
        ['Rewrite this abstract sentence with a concrete example: "Climate impacts disproportionately affect vulnerable populations."', 'For example: "When heatwaves hit, older people living alone without air conditioning are most likely to die."', 'Concrete examples make claims testable.'],
        ['Write a sentence about your own field or job that a 15-year-old could understand.', 'Any example; e.g. "I check that bank customers\' money transfers are not fraud."', 'Explaining your work plainly tests whether you understand it.']],
      pxj: [['やさしい日本語にする：「部門横断的なシナジーを活用し、インパクトのある成果をドライブする」。', 'たとえば「ちがう部署のチームがいっしょに働き、よりよい結果を出す」。', 'やさしいことばで同じことが言えるなら、ジャーゴンは中身がなかった。'],
        ['論文に「その言説は覇権的な認識の枠組みを問題化する」とある。読み手がきくべき問いは？', '「正確にはどういう意味で、何がそれを支えているのか」。', 'むずかしいことばは、深い考えの根拠ではない。'],
        ['ソーカルのでたらめな論文が、なぜのったのか。', 'もっともらしく聞こえ、編集者の考えに合い、物理の専門家に確かめられなかったから。', '読み手（と編集者）は、文体でなく中身を確かめるべき。'],
        ['専門の語が正しい選び方なのはいつか。例を1つあげる。', '読み手が知っていて、ふつうのことばより正確なとき。たとえば統計の報告の「標準偏差」。', 'ジャーゴンは知っている読み手にだけ使い、ほかの人には説明する。'],
        ['抽象的な文を具体的な例で書き直す：「気候の影響は弱い立場の人々に不均衡に及ぶ」。', 'たとえば「熱波が来ると、エアコンのない家で一人で住むお年寄りがいちばん亡くなりやすい」。', '具体的な例で、主張が確かめられるものになる。'],
        ['自分の分野か仕事について、15歳にわかる1文を書く。', '例ならどれでもよい。たとえば「私は、銀行のお客さんの送金がさぎでないかを確かめる」。', '自分の仕事をやさしく説明できるかで、本当にわかっているかためせる。']],
      x: [['A consultant\'s report says the company should "holistically reimagine its value-creation ecosystem". The manager is impressed but cannot say what to do on Monday. What is the most useful question to ask the consultant?', '"What specific actions do you recommend, who should do them, and how will we know they worked?"', ['"Can you add more examples of similar companies?"', '"Can you make the report longer?"', '"Which famous experts agree with you?"'], 'Jargon can sound deep while saying little; asking for concrete actions and evidence reveals whether there is real content.']],
      xj: [['コンサルタントの報告に、会社は「価値創造のエコシステムを全体的に再構想」すべきだとある。部長は感心したが、月曜に何をすればよいか言えない。コンサルタントにきくいちばん役立つ問いは？', '「具体的にどんな行動をすすめ、だれがし、うまくいったとどうわかるのか」。', ['「似た会社の例をもっと足せるか」。', '「報告をもっと長くできるか」。', '「どの有名な専門家が賛成しているか」。'], 'ジャーゴンは、少ししか言っていないのに深く聞こえることがある。具体的な行動と根拠をきくと、本当の中身があるかわかる。']]
    },
    lwr13: {
      ...RD(src('Blaise Pascal, The Provincial Letters (1657; translated by Thomas M\'Crie), the closing pages of Letter XVI', 'ブレーズ・パスカル『プロヴァンシアル』（1657、トマス・マクリー英訳）第16の手紙の終わりの数ページ（英語）', GB(73959), 12,
          'Find Pascal\'s apology for the length of the letter. What does it tell you about the difference between writing long and writing short?', '手紙の長さについてのパスカルのおわびを見つける。長く書くことと短く書くことのちがいについて、何を教えるか。'),
        src('Abraham Lincoln, the Gettysburg Address (1863, Bliss copy), and Edward Everett, the Gettysburg Oration (1863), its first third', 'エイブラハム・リンカーン「ゲティスバーグ演説」（1863、ブリス版）と、エドワード・エヴァレット「ゲティスバーグの演説」（1863）の最初の3分の1（英語）', 'https://en.wikisource.org/wiki/Gettysburg_Address_(Bliss_copy)', 45,
          'Lincoln spoke for about two minutes after Everett spoke for two hours. Everett\'s text is at https://en.wikisource.org/wiki/Gettysburg_Oration . Which lines from each do people still remember, and why?', 'エヴァレットが2時間話したあと、リンカーンは約2分話した。エヴァレットの文は https://en.wikisource.org/wiki/Gettysburg_Oration にある。それぞれのどの行がいまも覚えられているか。なぜか。'),
        src(STR[0] + ', Rules 10–13 (active voice, positive form, definite language, omit needless words)', STR[1] + ' きまり10〜13（能動態・肯定の形・はっきりしたことば・いらない語をけずる・英語）', GB(37134), 15,
          'Rule 13 says "Omit needless words." Take a paragraph you wrote and cut 20% of its words without losing meaning.', 'きまり13は「いらない語をけずれ」。自分の書いた段落から、意味を失わずに語の20%をけずる。'),
        hb('H3 Clear and Effective Sentences (including "Conciseness")', 14, 'List the patterns of wordiness this section names. Which one do you use most?', 'この節があげる、むだに長くなる形を書き出す。自分がいちばん使うのはどれか。'),
        tb('6.7', 'Evaluation: Conventions, Clarity, and Coherence', '6-7-evaluation-conventions-clarity-and-coherence', 5, 'Which item in this checklist is about saying more with fewer words?', 'このチェックのうち、少ない語で多くを言うことについての項目はどれか。')),
      px: [['Cut the needless words: "In order to make a decision, it is important to note that we need to consider all the facts."', '"To decide, we need all the facts."', 'Phrases like "in order to" and "it is important to note that" add length, not meaning.'],
        ['Shorten: "The reason why he was late was because of the fact that the train was delayed."', '"He was late because the train was delayed."', '"The reason why… was because of the fact that" says "because" three times.'],
        ['Make positive: "She did not remember to bring the report."', '"She forgot the report."', 'Positive forms are shorter and clearer.'],
        ['Cut this email from 40 to about 15 words: "I just wanted to reach out and let you know that I was wondering if it might be possible for us to perhaps move our meeting, which is currently scheduled for Tuesday, to a later date."', 'For example: "Could we move Tuesday\'s meeting to later in the week?"', 'Short emails get faster answers.'],
        ['Why is a shorter text often harder and slower to write?', 'The writer must decide what matters most and cut the rest, which needs clear thinking.', 'As Pascal said, short writing takes time.'],
        ['Summarise a long article you read recently in exactly 25 words.', 'Any honest summary of 25 words with the main claim and one key reason.', 'A strict word limit forces you to find the core.']],
      pxj: [['いらない語をけずる：「決定を行うためには、すべての事実を考える必要があるということに注意することが大事である」。', '「決めるには、すべての事実が要る」。', '「〜するためには」「〜ということに注意することが大事」は、意味でなく長さをふやす。'],
        ['短くする：「彼がおくれた理由は、電車がおくれたという事実のためだった」。', '「電車がおくれたので、彼はおくれた」。', '「理由は…という事実のため」は、「ので」を何度も言っている。'],
        ['肯定の形にする：「彼女は報告書を持ってくることを覚えていなかった」。', '「彼女は報告書をわすれた」。', '肯定の形は短く、はっきりする。'],
        ['このメールを短くする：「ちょっとご連絡させていただきたく、もし可能であればなのですが、現在火曜日に予定されている打ち合わせを、もう少しあとの日にずらしていただくことはできないかと考えておりまして」。', 'たとえば「火曜日の打ち合わせを、週の後半にずらせますか」。', '短いメールのほうが早く返事がくる。'],
        ['短い文のほうが、書くのにむずかしく時間がかかることが多いのはなぜか。', '書き手は何がいちばん大事かを決め、残りをけずらなければならず、それにははっきりした考えが要るから。', 'パスカルの言うとおり、短く書くには時間がかかる。'],
        ['最近読んだ長い記事を、ちょうど50字でまとめる。', '主な主張と大事な理由1つを入れた、正直な50字のまとめならよい。', 'きびしい字数の制限が、中心を見つけさせる。']],
      x: [['Your report must fit on one page, but your draft is two pages, and every sentence feels important. What is the best first step?', 'Write the one-sentence main point, then cut or shorten everything that does not directly support it.', ['Make the font smaller and the margins narrower.', 'Delete the last page.', 'Remove all examples and keep only general statements.'], 'Cutting well starts from knowing the main point; then needless words and side issues can go while the key evidence stays.']],
      xj: [['報告は1ページにおさめなければならないが、下書きは2ページで、どの文も大事に思える。いちばんよい最初の一歩は？', '主な点を1文で書き、それを直接支えないものをけずるか短くする。', ['字を小さくし、余白をせまくする。', '最後のページを消す。', '例を全部けずり、一般的な文だけ残す。'], 'うまくけずるには、まず主な点を知ること。そうすれば大事な根拠を残して、いらない語とわき道をけずれる。']]
    },
    lwr7: {
      ...RD(src('Benjamin Franklin, Autobiography (written 1771–1790), the passage from "There was another bookish lad in the town, John Collins" to his account of the Socratic method', 'ベンジャミン・フランクリン『自伝』（1771〜1790に執筆）「町にもう一人、本好きの若者ジョン・コリンズがいた」からソクラテス式の問答の話まで（英語）', GB(20203), 14,
          'Describe Franklin\'s exercise with The Spectator step by step. Which step do you think did the most work, and why?', 'フランクリンの『スペクテイター』を使った練習を、順番に書く。どの段階がいちばん効いたと思うか。なぜか。'),
        src('Robert Louis Stevenson, "A College Magazine", in Memories and Portraits (1887)', 'ロバート・ルイス・スティーヴンソン「大学の雑誌」『思い出と肖像』（1887・英語）', GB(381), 29,
          'Stevenson says he "played the sedulous ape" to many writers. What did he gain from imitating them, by his own account?', 'スティーヴンソンは、多くの作家の「熱心なまね猿」をしたと言う。彼自身によれば、まねから何を得たか。'),
        tb('9.5', 'Writing Process: Thinking Critically about Rhetoric', '9-5-writing-process-thinking-critically-about-rhetoric', 23, 'Choose a short model text and analyse one rhetorical choice the writer made. Could you use it?', '短いお手本の文を選び、書き手がした修辞の選択を1つ分析する。自分も使えるか。')),
      px: [['Try Franklin\'s method: read a short paragraph, write 3 keyword notes, wait a day, rewrite it from the notes, then compare. What did you notice?', 'Typical findings: your version is wordier or misses a transition; the original uses more precise verbs.', 'Comparing your rewrite with the model shows exactly what to learn.'],
        ['Why is copying a model by hand different from just reading it twice?', 'Writing it out makes you notice word choice, sentence length and structure that reading skips.', 'Active practice beats passive rereading.'],
        ['Pick a paragraph you admire and list three features you could imitate.', 'For example: it starts with a question, uses one concrete example, and ends with a short sentence.', 'Naming features turns admiration into technique.'],
        ['Franklin turned essays into verse and back into prose. What skill did this train?', 'Finding many words for the same idea (vocabulary and variety).', 'Changing form forces new word choices.'],
        ['Is imitation the same as plagiarism? Explain.', 'No, if it is practice that you do not present as your own original work; in published work, copying words or ideas without credit is plagiarism.', 'Imitation is a training method, not a publishing method.'],
        ['Write a 3-sentence paragraph on your morning, imitating the sentence patterns of a model paragraph of your choice.', 'Any honest imitation that keeps the model\'s patterns (e.g. long–long–short) with your own content.', 'Borrowing structure while supplying content is safe, effective practice.']],
      pxj: [['フランクリンの方法をためす：短い段落を読み、キーワードのメモを3つ書き、1日おいてメモから書き直し、くらべる。何に気づいたか。', 'よくある気づき：自分の文のほうが長い、つなぎのことばがぬけている、もとの文のほうが動詞が正確。', '書き直しをお手本とくらべると、何を学ぶべきかがはっきりわかる。'],
        ['お手本を手で書き写すのは、2回読むのとどうちがうか。', '書くと、読むととばしてしまうことば選び・文の長さ・組み立てに気づく。', '自分から練習するほうが、ただ読み返すよりよい。'],
        ['好きな段落を選び、まねできる特徴を3つ書き出す。', 'たとえば、問いで始まる、具体的な例を1つ使う、短い文で終わる。', '特徴に名前をつけると、あこがれが技になる。'],
        ['フランクリンはエッセイを詩にし、また散文にもどした。これで何の力をきたえたか。', '同じ考えを言う多くのことばを見つけること（語彙と変化）。', '形を変えると、新しいことば選びをせざるをえない。'],
        ['まねは盗用と同じか。説明する。', '自分のオリジナルとして出さない練習なら同じではない。発表する文で、手がらを示さずにことばや考えを写すのは盗用。', 'まねは練習の方法で、発表の方法ではない。'],
        ['自分の朝について3文の段落を、好きなお手本の文の形をまねて書く。', 'お手本の形（たとえば長い・長い・短い）を保ち、中身は自分のものにした正直なまねならよい。', '形を借りて中身を自分で入れるのは、安全で効く練習。']],
      x: [['A student wants to write better reports and decides to read twenty excellent reports during the holidays. Based on Franklin\'s method, what would improve this plan most?', 'Rewrite parts of a few model reports from notes, compare with the originals, and note the differences.', ['Read forty reports instead of twenty.', 'Highlight the best sentences in different colours.', 'Memorise one report word for word.'], 'Franklin learned by actively rebuilding models and comparing, which shows exactly where your own writing falls short.']],
      xj: [['生徒は報告をうまく書きたくて、休みにすぐれた報告を20本読むことにした。フランクリンの方法から、この計画をいちばんよくするのは？', 'いくつかのお手本の一部を、メモから書き直し、もとの文とくらべて、ちがいを書きとめる。', ['20本でなく40本読む。', 'いちばんよい文に色分けして線を引く。', '1本を一字一句暗記する。'], 'フランクリンは、お手本を自分で組み立てなおしてくらべることで学んだ。そうすると自分の文の足りないところがはっきりわかる。']]
    },
    lwr3: {
      ...RD(src('Mark Twain, "Fenimore Cooper\'s Literary Offences" (1895)', 'マーク・トウェイン「フェニモア・クーパーの文学上の罪」（1895・英語）', GB(3172), 41,
          'Twain lists rules that Cooper broke. Choose three rules and say which one your own writing breaks most often.', 'トウェインは、クーパーがやぶったきまりをならべる。3つ選び、自分の文がいちばんよくやぶるのはどれか言う。'),
        tb('5.5', 'Writing Process: Focusing on the Angle of Your Subject', '5-5-writing-process-focusing-on-the-angle-of-your-subject', 55, 'Read the parts on drafting, peer review and revising. Which peer-review question would help you most?', '下書き・ピアレビュー・書き直しの部分を読む。どのピアレビューの問いがいちばん役立つか。'),
        tb('8.7', 'Evaluation: Reviewing the Final Draft', '8-7-evaluation-reviewing-the-final-draft', 6, 'Use this section\'s checklist on a draft of yours. What will you fix first?', 'この節のチェックを自分の下書きに使う。まず何を直すか。'),
        tb('3.7', 'Evaluation: Self-Evaluating', '3-7-evaluation-self-evaluating', 4, 'Why is it useful to evaluate your own draft before someone else does?', '人に見せる前に、自分で下書きを評価するのはなぜ役立つか。'),
        tb('16.7', 'Evaluation: Self-Directed Assessment', '16-7-evaluation-self-directed-assessment', 6, 'Write two questions you will ask yourself every time you revise.', '書き直すたびに自分にきく問いを2つ書く。')),
      px: [['Put these revision steps in the best order: fix commas; check the main point; check each paragraph\'s topic sentence.', 'Main point, then paragraphs, then commas.', 'Revise from big to small; polishing sentences you may delete wastes time.'],
        ['Why should you wait (for example, a day) before revising?', 'Time lets you read as a reader instead of remembering what you meant.', 'Distance reveals gaps the writer fills in automatically.'],
        ['Read your draft aloud. What kinds of problems does this catch?', 'Long, tangled sentences, missing words, repetition and awkward rhythm.', 'The ear notices what the eye skips.'],
        ['A friend says your essay "is good". What better question could you ask to get useful feedback?', 'For example: "Where did you get lost or bored?" or "What do you think my main point is?"', 'Specific questions get specific answers.'],
        ['Write a reverse outline: list the main point of each paragraph of a draft you wrote. What do you notice?', 'Often two paragraphs make the same point, or one paragraph has no clear point; merge or cut them.', 'A reverse outline shows the real structure, not the planned one.'],
        ['Revise this sentence twice, making it clearer each time: "There are many things that can be done by students to improve their study."', 'First: "Students can do many things to study better." Second: "Students study better when they test themselves instead of rereading."', 'Each revision moves from vague to specific.']],
      pxj: [['書き直しの手順を、いちばんよい順にならべる：読点を直す、主な点を確かめる、各段落の話題文を確かめる。', '主な点、段落、読点の順。', '大きいものから小さいものへ。消すかもしれない文をみがくのは時間のむだ。'],
        ['書き直す前に（たとえば1日）待つのはなぜか。', '時間をおくと、言いたかったことを思い出すのではなく、読み手として読める。', '距離をおくと、書き手が自動でうめてしまうすきまが見える。'],
        ['下書きを声に出して読む。どんな問題が見つかるか。', '長くからまった文、ぬけた語、くり返し、ぎこちないリズム。', '耳は、目がとばすものに気づく。'],
        ['友だちがあなたの文を「いいね」と言う。役立つ感想をもらうための、よりよい問いは？', 'たとえば「どこでわからなく、またはたいくつになった？」「私の主な点は何だと思う？」。', '具体的な問いには、具体的な答えが返る。'],
        ['逆アウトラインを書く：自分の下書きの各段落の主な点を書き出す。何に気づくか。', '2つの段落が同じことを言っている、はっきりした点のない段落がある、などがよくある。まとめるかけずる。', '逆アウトラインは、計画した組み立てではなく、本当の組み立てを見せる。'],
        ['この文を2回書き直し、そのたびにわかりやすくする：「勉強をよくするために生徒によってなされうることはたくさんある」。', '1回目：「生徒は、よく勉強するためにいろいろなことができる」。2回目：「生徒は、読み返すより自分をテストするほうが、よく学べる」。', '書き直すたびに、あいまいから具体へ進む。']],
      x: [['You have one hour to revise a 1,500-word essay due tomorrow. A friend says the argument is hard to follow. How should you spend the hour?', 'First fix the structure: make the main point clear and check that each paragraph supports it; leave spelling and commas for the last minutes.', ['Spend the hour checking spelling and commas.', 'Add more quotations to make it look researched.', 'Change the title and the font.'], 'Revision starts with the big problems the reader noticed; small edits cannot fix an argument that is hard to follow.']],
      xj: [['明日しめきりの1,500語の文章を書き直すのに1時間ある。友だちは、議論がわかりにくいと言う。1時間をどう使うか。', 'まず組み立てを直す：主な点をはっきりさせ、どの段落もそれを支えているか確かめる。つづりと読点は最後の数分に。', ['1時間ずっと、つづりと読点を確かめる。', '調べたように見えるよう、引用をふやす。', '題と字体を変える。'], '書き直しは、読み手が気づいた大きな問題から始める。小さな直しでは、わかりにくい議論は直らない。']]
    },
    lwr14: {
      ...RD(src('Robert Louis Stevenson, "On Some Technical Elements of Style in Literature" (1885), in Essays in the Art of Writing (the whole essay)', 'ロバート・ルイス・スティーヴンソン「文学の文体の技術的な要素について」（1885）全文『書く技術についての随筆』（英語）', GB(492), 55,
          'Stevenson compares good prose to a woven web. What does he mean, and how does rewriting help weave it?', 'スティーヴンソンは、よい散文を織物にたとえる。どういう意味か。書き直しは、それを織るのにどう役立つか。'),
        tb('20.5', 'Writing Process: Looking Back, Looking Forward', '20-5-writing-process-looking-back-looking-forward', 15, 'Look back at two pieces you wrote in this course. What has changed in how you revise?', 'この授業で書いた2つの文をふり返る。書き直し方の何が変わったか。'),
        tb('20.7', 'Evaluation: Evaluating Self-Reflection', '20-7-evaluation-evaluating-self-reflection', 5, 'Which criterion in this section is hardest for you to meet in your reflections?', 'この節の基準のうち、ふり返りで自分がいちばん満たしにくいのはどれか。')),
      px: [['Write three different last sentences for a short essay on why you study. Which is best, and why?', 'Any three honest endings; the best usually returns to the main point with a new image or step forward, not a summary.', 'Trying several versions makes the best choice visible.'],
        ['Hemingway said the problem with his ending was "getting the words right". Choose one sentence you wrote and find a more exact verb.', 'For example: "The price went up a lot" → "The price doubled."', 'Exact words carry more meaning in fewer letters.'],
        ['Why do professional writers keep earlier drafts?', 'To compare versions, return to better ideas and see their progress.', 'Revision is a search, and earlier drafts are part of the map.'],
        ['How would you know when to stop revising?', 'When the main point is clear, each paragraph serves it, readers understand it, and changes no longer make it better, only different.', 'Perfectionism can become another form of block.'],
        ['Plan three revision passes for your next text, each with one focus.', 'For example: 1) argument and structure, 2) paragraphs and examples, 3) sentences and words.', 'One focus per pass keeps revision manageable.'],
        ['Write a short note to yourself about the one writing habit from this course you will keep.', 'Any honest note, e.g. "Write the main point first, revise from big to small, and read aloud before sending."', 'Naming a habit increases the chance of keeping it.']],
      pxj: [['なぜ学ぶのかについての短い文章の、ちがう最後の1文を3つ書く。どれがいちばんよいか。なぜか。', '正直な3つならどれでもよい。いちばんよいのはたいてい、まとめのくり返しではなく、新しいイメージや次の一歩で主な点にもどるもの。', 'いくつもの形をためすと、いちばんよい選び方が見える。'],
        ['ヘミングウェイは、結末の問題は「ことばを正しくすること」だと言った。自分の書いた1文を選び、もっと正確な動詞を見つける。', 'たとえば「値段がとても上がった」→「値段が2倍になった」。', '正確なことばは、少ない字でより多くの意味を運ぶ。'],
        ['プロの書き手が前の下書きをとっておくのはなぜか。', '版をくらべ、よかった考えにもどり、自分の進みを見るため。', '書き直しはさがすことで、前の下書きはその地図の一部。'],
        ['書き直しをやめるときは、どうやってわかるか。', '主な点がはっきりし、どの段落もそれに役立ち、読み手がわかり、直してもよくならず、ちがうだけになったとき。', '完璧をもとめすぎると、それも書けなくなる形になりうる。'],
        ['次に書く文のために、それぞれ1つに集中する書き直しを3回計画する。', 'たとえば 1) 議論と組み立て 2) 段落と例 3) 文とことば。', '1回に1つに集中すると、書き直しがあつかいやすくなる。'],
        ['この授業で身につけて続けたい書く習慣を1つ、自分へのメモに書く。', '正直なメモならよい。たとえば「主な点を先に書き、大きいものから直し、送る前に声に出して読む」。', '習慣に名前をつけると、続けやすくなる。']],
      x: [['A writer finishes a story late at night and wants to submit it immediately, although she has not reread it. Based on this course, what is the best advice?', 'Wait at least a day, then reread it as a reader and revise from big problems to small ones before submitting.', ['Submit it now, since first instincts are best.', 'Ask a friend to fix the commas and then submit.', 'Rewrite it completely from the beginning tonight.'], 'Good writers revise after some distance, moving from structure to sentences; first drafts are a start, not the finish.'],
        ['Two students get the same low mark on an essay. One rewrites it twice using the teacher\'s comments; the other moves on to a new topic. Who is likely to improve faster, and why?', 'The one who rewrites, because revising with feedback trains exactly the skills that were weak.', ['The one who moves on, because new topics are more interesting.', 'Both equally, because talent decides writing.', 'Neither, because marks do not change.'], 'Like Hemingway\'s many endings, deliberate revision with feedback is how writing improves.']],
      xj: [['書き手が夜おそく物語を書き終え、読み返していないのに、すぐ出したい。この授業から、いちばんよい助言は？', '少なくとも1日待ち、読み手として読み返し、大きな問題から小さな問題へ直してから出す。', ['最初の直感がいちばんなので、いま出す。', '友だちに読点を直してもらってから出す。', '今夜、最初から全部書き直す。'], 'よい書き手は、時間をおいて組み立てから文へと書き直す。最初の下書きは始まりで、終わりではない。'],
        ['2人の生徒が、文章で同じ低い点をとった。1人は先生のコメントを使って2回書き直し、もう1人は新しい題に移った。どちらが早くのびそうか。なぜか。', '書き直す生徒。感想を使って書き直すと、弱かった力そのものをきたえるから。', ['新しい題に移る生徒。新しい題のほうがおもしろいから。', '書く力は才能で決まるので、同じ。', '点は変わらないので、どちらでもない。'], 'ヘミングウェイの何度もの結末のように、感想を使ったていねいな書き直しで、書く力はのびる。']]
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
TW_EDB('la105', '2027-02', {
  "lwr1": { q: {
    0: "Many students in our cities take public buses to school every day.",
    3: "Smartphones have changed the way students talk to each other in many schools.",
    4: "It does not include a number or a date, so it cannot be checked by a reader."
  }, x: {
    0: "Add even more background so that the reader is fully prepared before the main point arrives at the very end",
    1: "Keep it, because a broad opening sentence shows the reader that the topic is serious and important."
  } },
  "lwr2": { q: {
    0: "Starting with a funny story to catch the reader’s eye",
    3: "A second study that says the same thing, so the claim has more numbers behind it",
    4: "It lets the writer save the main point as a surprise for the final sentence."
  }, x: {
    0: "Keep it as one paragraph but add a longer topic sentence that lists all four topics",
    1: "Keep the opening sentence as it is, add two more studies about homework at the end of the paragraph, and let each reader decide what the studies mean for their own schools."
  } },
  "lwr3": { q: {
    0: "Whether every word is spelled correctly and every comma is in place",
    1: "Reading aloud is the fastest way to count all your words.",
    4: "Waiting a day lets you forget the main point, so that you can choose a completely new one."
  }, x: {
    0: "Starting too late: they should have begun the commas earlier so they had time for everything",
    1: "Spend the first half checking spelling and commas, since small errors annoy readers the most; then add a few quotations so it looks well researched."
  } },
  "lwr4": { q: {
    2: "Use short words only, and leave out any step that most adults already know.",
    3: "You write the steps quickly in your own words and trust that she will ask if confused",
    4: "Writers usually know too few words, so they cannot explain hard ideas clearly."
  }, x: {
    0: "The patients are too busy to read leaflets, so they simply call the clinic instead of reading",
    1: "Ask many more colleagues to check the instructions, since experts are usually the best at spotting what is unclear."
  } },
  "lwr5": { q: {
    0: "Unclear writing shows deep thinking, so serious writers should use it more."
  }, x: {
    0: "The phrase is too short and plain, so readers may not take the event seriously"
  } },
  "lwr6": { q: {
    0: "He wrote a serious physics paper and sent it to a cultural studies journal.",
    1: "Correct the spelling in his long article",
    4: "It was an excellent physics paper, and the editors were themselves experts in physics who checked every line."
  }, x: {
    0: "\"Which famous companies already use your platform for their work?\"",
    1: "\"Which famous experts agree with your plan, and could you add their names and photos to the report?\""
  } },
  "lwr7": { q: {
    1: "To see whether his teachers would notice the change",
    3: "Read as many well-written emails as you can each evening, and copy the phrases you like the best",
    4: "Because poems were shorter and much easier to remember by heart."
  }, x: {
    0: "Reading the model essay a third time, slowly, and highlighting more lines",
    1: "Read forty model reports instead of twenty, and highlight the best sentences in each one with different colours."
  } },
  "lwr8": { q: {
    0: "The background story that explains why the event happened",
    1: "It let reporters save the main facts for a surprise ending.",
    4: "It starts with the least important facts and saves the main point for the final line."
  }, x: {
    0: "Tell more childhood stories first, so the reader feels close to you before the job"
  } },
  "lwr9": { q: {
    1: "He said the eye had appeared all at once, so it needed no explanation.",
    2: "It makes the essay longer, so it looks more serious to readers.",
    3: "\"Bike lanes are clearly good for everyone in the city, and anyone who disagrees simply has never tried one.\"",
    4: "It was the easiest objection to answer, so he could win that point quickly and move on to his stronger topics."
  }, x: {
    0: "Add many more reasons for the four-day week, so that the essay feels stronger and the teacher sees more support for it",
    1: "Leave the objection out entirely, so that the essay stays positive and the reader is not distracted from the main point you are making."
  } },
  "lwr10": { q: {
    1: "The author confessed in a newspaper interview after five years.",
    2: "They should never be used in any serious work.",
    3: "Use it with the scientist’s name, because a professional-looking blog has usually already checked its quotes",
    4: "Its author was a famous historian, so editors trusted the article without question."
  }, x: {
    0: "Copy them into your report right away, because the authors, titles and years all look complete and correct",
    1: "Use the statistic, but write \"studies show\" instead of naming a source, so that readers do not ask where it came from or check it themselves."
  } },
  "lwr11": { q: {
    1: "He was praised, and his doctoral thesis became a popular book.",
    2: "Change a few words in each copied sentence, so it is no longer the same.",
    4: "Because copying is faster, so you have less time to think about the topic."
  }, x: {
    0: "Nothing, because the words are your own, and only exact words need a citation",
    1: "There is no problem at all, because you changed several of the words, so the paragraph now counts as your own writing and needs no citation."
  } },
  "lwr12": { q: {
    1: "Writing only when you feel inspired and the words come easily"
  }, x: {
    0: "Keep polishing the first sentence until it is perfect, then move on",
    1: "Keep reading more research until the introduction finally becomes clear, and only then start writing the thesis."
  } },
  "lwr13": { q: {
    0: "Writing a letter that was far too short to explain his ideas fully"
  }, x: {
    0: "Repeat the introduction once more, so that the reader remembers the main point clearly at the end",
    1: "Make the font smaller and the margins narrower, so that all the important sentences fit on a single page."
  } },
  "lwr14": { q: {
    2: "Quality comes mostly from talent, so a good writer gets it right at once.",
    3: "Spend six days reading and planning carefully, then write one careful, complete draft on the last day",
    4: "It shows that even famous writers were unsure, so you should not worry about quality."
  }, x: {
    0: "\"Writing is mostly a gift you are born with, so focus on other subjects where your own talent shows instead.\"",
    1: "Submit it now, since first instincts are usually the best, and rereading late at night often makes stories worse."
  } }
}, {
  "lwr1": { q: {
    2: "書く前に、言いたいことを頭の中で全部決めておかなければならない。",
    3: "スマホは、学校で生徒どうしの話し方を大きく変えてきた道具の一つだ。",
    4: "数や日付が入っていないので、読み手がそれを確かめることができないから。"
  }, x: {
    0: "言いたいことの前に、さらに背景をくわしく足し、最後の1行まで読み手をじっくり準備させる",
    1: "広い書き出しは話題の大切さを読み手に伝えるので、そのままにしておくのがよい。"
  } },
  "lwr2": { q: {
    0: "読み手の気を引くおもしろい話から始めること",
    3: "同じことを言う2つ目の研究。数をふやすと主張が強くなるから",
    4: "いちばん言いたいことを、段落の最後までおどろきとしてとっておけるから。"
  }, x: {
    0: "1つの段落のまま、4つの話題をすべてならべた長い話題文を最初に足す",
    1: "最初の文はそのままにし、宿題についての研究を段落の最後にもう2つ足して、学校にとっての意味は、それぞれの読み手に考えてもらう。"
  } },
  "lwr3": { q: {
    0: "つづりがすべて正しく、読点がすべて正しい場所に打たれているかどうか",
    1: "声に出すと、全部のことばの数をすばやく数えられるから。",
    4: "1日おくと言いたいことを忘れられるので、まったく新しい主題を一からえらび直せるから。"
  }, x: {
    0: "始めるのがおそすぎた。読点の直しをもっと早く始めていれば、全部を直す時間が十分あった",
    1: "はじめの半分でつづりと読点を確かめる。小さなまちがいが読み手をいちばんいらいらさせるから。残りで引用を足す。"
  } },
  "lwr4": { q: {
    1: "聞く人がいつもその曲をよく聞いていると、たたく人が知っていたから。",
    2: "短いことばだけを使い、大人ならみな知っている手順は書かないでおく。",
    3: "手順を自分のことばですばやく書き、分からないところがあれば祖母がきいてくれると信じる",
    4: "書き手はたいてい知っていることばが少なすぎて、むずかしい考えをはっきり説明できないから。"
  }, x: {
    0: "患者はいそがしくてちらしを読まず、読むかわりにすぐ電話している",
    1: "もっと多くの同僚に説明を確かめてもらう。分かりにくい所を見つけるのは専門家がいちばん上手だから。"
  } },
  "lwr5": { q: {
    0: "わかりにくい文章は深い考えのしるしなので、まじめな書き手はもっと使うべきだ。"
  }, x: {
    0: "言い方がかんたんすぎて、読み手がそのできごとをあまり大事だと思わないかもしれない"
  } },
  "lwr6": { q: {
    0: "まじめな物理の論文を書いて、文化研究の学術誌にのせてもらった。",
    3: "とても深い文にちがいないので、分からない自分のほうがもっとたくさん勉強すべきだ",
    4: "すぐれた物理の論文で、編集者たちも物理の専門家として、すべての行を確かめたから。"
  }, x: {
    0: "「その商品を、どんな有名な会社や大きな団体がすでに使っているのか？」",
    1: "「どの有名な専門家がこの案に賛成しているか、その名前を報告に足せるか」。"
  } },
  "lwr7": { q: {
    0: "一字一句写し、自分の名前で新聞にそのまま送った。",
    1: "先生がその変化に気づくかどうかを見るため",
    3: "毎晩できるだけ多くのよく書けたメールを読み、気に入った言い回しをノートに写しておく",
    4: "詩のほうが短く、そらで覚えるのがずっとかんたんだったから。"
  }, x: {
    0: "手本をもう一度、ゆっくり3回目も読み、もっと線を引くこと",
    1: "20本でなく40本のお手本を読み、それぞれのいちばんよい文に、いろいろな色で線を引いておく。"
  } },
  "lwr8": { q: {
    0: "そのできごとが起きたわけを説明する、長い背景の話",
    3: "「先週の会議では、いろいろなことが話し合われました」",
    4: "いちばん大事でない事実から始め、言いたいことは最後の1行までとっておく。"
  } },
  "lwr9": { q: {
    1: "目は一度にできあがったので、説明はいらないと言った。",
    3: "「自転車レーンは町のだれにとってもよい。反対する人は、ただ一度も使ったことがないだけだ」",
    4: "いちばんかんたんに答えられる反論だったので、早く片づけて、自分の得意な話に進めたから。"
  }, x: {
    0: "週4日制に賛成する理由をもっとたくさん足し、主張をより強く、ゆるぎなく見せる",
    1: "文章を明るく保ち、読み手の気が主張からそれないよう、反論はまったく書かずにおく。"
  } },
  "lwr10": { q: {
    2: "まじめな文章では、決して使ってはいけない。",
    3: "本格的に見えるブログはたいていもう確かめているので、科学者の名前をつけてそのまま作文に使う",
    4: "書いた人が有名な歴史家だったので、だれもそれをうたがわなかったから。"
  }, x: {
    0: "著者・題名・年がきちんとそろっていて、どれも正しそうに見えるので、すぐにレポートにうつす",
    1: "使うが、出典を書かずに「研究によると」と書き、読み手にどこから来たのかをきかれたり確かめられたりしないようにする。"
  } },
  "lwr11": { q: {
    1: "論文がほめられ、多くの人に読まれる本になった。",
    2: "写した文の中のことばをいくつか変え、もとと同じ文ではなくすること。",
    4: "写すほうが速いので、そのぶん話題についてじっくり考える時間がへるから。"
  }, x: {
    0: "ことばは自分のものなので、だれの考えかは何も書かなくてよい",
    1: "いくつかことばを変えたので、もう自分で書いた段落と言える。引用も要らず、まったく問題はない。"
  } },
  "lwr12": { q: {
    1: "ひらめいたときだけ、ことばが出るまま書くこと",
    4: "真ん中はいつもいちばん短いので、早く書き終えて安心できるから。"
  }, x: {
    0: "1文目が完ぺきになるまでみがき続け、それから進む",
    1: "序論がはっきりするまで研究をもっと読み、それからやっと書きはじめる。"
  } },
  "lwr13": { q: {
    0: "考えを伝えるには短すぎる手紙を書いたこと",
    3: "例と証拠をすべてけずり、言いたいことだけを残す"
  }, x: {
    0: "はじめにをもう一度くり返し、読み手が最後に言いたいことをしっかり覚えられるようにする",
    1: "字を小さくし、余白をせまくして、大事な文が全部1ページにおさまるようにする。"
  } },
  "lwr14": { q: {
    2: "文章の質は主に生まれつきの才能から生まれ、うまい書き手は一度で書ける。",
    3: "6日間読んで計画を立て、最後の日にていねいに一度だけ全部書く",
    4: "有名な作家も自信がなかったと分かるので、質を気にしなくてよいと示すから。"
  }, x: {
    0: "「書くことは主に生まれつきの才能だから、自分の才能がよく出る別の科目にもっと力を入れよう」",
    1: "最初の直感がいちばんよく、夜おそく読み返すとかえって悪くなることが多いので、いますぐ出す。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('la105', '2027-02', {
  "lwr1": {"now":["You write a long message to a landlord about repairs, and they reply asking what you actually want.","Deciding the one sentence the reader must remember is the same discipline as a thesis. Writing starts with knowing your point."],"nowj":["大家に修理のことで長いメッセージを書くと、「結局どうしてほしいの？」と返ってくる。","読み手に覚えてほしい1文を決めるのは、主題文と同じきびしさ。書くことは、言いたいことを知ることから始まる。"]},
  "lwr12": {"now":["You open a blank document for a report due tomorrow and keep checking your phone instead.","Upper's empty paper still makes people laugh because writer's block is common. Starting with any rough sentence is the cure."],"nowj":["明日しめきりのレポートの白い画面を開いたまま、スマホばかり見てしまう。","アッパーの白紙の論文が今も笑われるのは、書けなくなる人が多いから。どんなに粗くても1文書き始めるのが薬。"]},
  "lwr4": {"now":["You send a team a short message full of shortcuts and feel puzzled when nobody understands it.","Like Newton's tappers, you hear the tune in your head but readers do not. Writing for someone without your knowledge is still the challenge."],"nowj":["略語だらけの短いメッセージをチームに送り、だれもわからないのにおどろく。","ニュートンの実験でたたいた人と同じく、頭の中の曲は読み手には聞こえない。自分の知識のない人に向けて書くことは、今も課題。"]},
  "lwr2": {"now":["A product review says \"great!\" five times but never gives one example.","A paragraph needs a point, support and a link back. Without support, a claim is only noise, then and now."],"nowj":["商品のレビューは「最高！」を5回書くが、例は1つもない。","段落には、主張・支え・主張へのつなぎが要る。支えがなければ、主張は昔も今もただの音。"]},
  "lwr8": {"now":["Your boss reads only the first two lines of your email before a meeting.","Putting the most important point first, as in the inverted pyramid, lets busy readers get it even if they stop early."],"nowj":["上司は会議の前に、あなたのメールの最初の2行しか読まない。","逆さまのピラミッドのように大事なことを先に置けば、忙しい読み手が途中でやめても伝わる。"]},
  "lwr9": {"now":["You write a proposal at work and expect your manager to find weak points.","Darwin answered his strongest critics himself. Naming objections first still makes an argument more trusted."],"nowj":["仕事で企画書を書き、上司に弱いところを指摘されそうだと思う。","ダーウィンは、いちばん強い反論に自分で答えた。先に反論を示すことは、今も議論の信頼を高める。"]},
  "lwr10": {"now":["An AI tool gives you a well-written answer with confident references that do not exist.","Like the fake war article, good style and footnotes are not proof. Checking whether sources are real is still necessary."],"nowj":["AIの道具が、よく書けた答えと自信のある参考文献をくれるが、その文献は存在しない。","にせの戦争の記事と同じく、よい文体や注は証明ではない。出典が本物か確かめることは今も必要。"]},
  "lwr11": {"now":["You use a chart from a blog in your slides and wonder whether you need to say where it came from.","Citing is how we thank those whose work we build on, as Newton said, and how readers check it."],"nowj":["ブログのグラフをスライドに使い、出どころを書くべきか迷う。","ニュートンが言ったように、引用はもとにした人へのお礼で、読み手が確かめる手がかりでもある。"]},
  "lwr5": {"now":["A company letter says \"we are optimizing our workforce structure\" instead of \"we are cutting jobs\".","Orwell warned that vague words hide hard facts. Plain words still make it easier to see what is being done."],"nowj":["会社の手紙は「仕事を減らす」と言わず「人員構成を最適化する」と書く。","オーウェルは、あいまいな言葉がきびしい事実をかくすと警告した。やさしい言葉は、今も何が行われているかを見えやすくする。"]},
  "lwr6": {"now":["An online article uses impressive jargon, and you feel it must be smart because it is hard to read.","Sokal's hoax showed difficult words can hide nonsense. Clear writing is still the better sign of real understanding."],"nowj":["ネットの記事がむずかしい専門用語を並べ、読みにくいから頭がよいのだろうと感じる。","ソーカルのいたずらは、むずかしい言葉がでたらめをかくしうると示した。わかりやすい文のほうが、今も本当の理解のしるし。"]},
  "lwr13": {"now":["Your cover letter is two pages, and the job site asks for 300 words.","Pascal's apology still rings true: short writing takes more time. Cutting to the essentials is where effort goes."],"nowj":["自己紹介の手紙は2ページあるが、求人サイトは300語までと言う。","パスカルのおわびは今も本当。短く書くには時間がかかる。大事なところまでけずることに力を使う。"]},
  "lwr7": {"now":["You want to write better posts or emails but don't know where to start.","Franklin copied and rebuilt essays he admired. Imitating a good model and comparing is still a strong way to improve."],"nowj":["投稿やメールをもっとうまく書きたいが、どこから始めればいいかわからない。","フランクリンは、好きな文を写して組み立て直した。よい手本をまねてくらべるのは、今も上達の強い方法。"]},
  "lwr3": {"now":["You finish a report and only fix typos before sending.","Real revision starts with the big picture: is the point clear and does each part help? That order still matters most."],"nowj":["レポートを書き終えて、誤字だけ直して出す。","本当の書き直しは全体から始まる。主張ははっきりか、各部分は役立つか。その順番が今もいちばん大事。"]},
  "lwr14": {"now":["You rewrite the last sentence of a speech many times and feel it is a waste of time.","Hemingway rewrote his ending thirty-nine times to \"get the words right\". Endings stay in memory, so the effort still pays."],"nowj":["スピーチの最後の1文を何回も書き直し、時間のむだに感じる。","ヘミングウェイは「言葉を正しくする」ために結末を39回書いた。終わりは記憶に残るので、その努力は今も報われる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('la105', '2027-02', {
  "lwr1": {"0":["Mina must write an essay about city transport. Which sentence would work as her thesis?","Cities should make public transport free for students.",["Many students in our cities take public buses to school every day.","Many people live in cities.","This essay is about cities."],"It takes a position someone could disagree with, which is what makes a sentence a thesis."],"4":["A student opens an essay with the line \"Social media exists\" as the thesis. Why is this weak?","Everyone already agrees, so there is nothing to argue or prove.",["It does not include a number or a date, so it cannot be checked by a reader.","It is about technology.","It uses a common word."],"A thesis needs to say something a reader might question. If no one disagrees, there is no argument to build."]},
  "lwr12": {"2":["Your first draft is a mess and you feel like giving up. How do experienced writers treat a draft like this?","It is raw material that you can revise.",["It means you should stop writing.","It must be published as it is.","It proves you are a bad writer."],"Experienced writers expect the first draft to be messy and treat it as material to shape later."],"4":["Imagine you are stuck on the introduction of a report. Why can starting \"in the middle\" help?","You begin with the part you know best, which gets you moving.",["Introductions are never needed.","The middle is always the shortest part.","Readers read the middle first."],"The introduction is often hardest because you do not yet know the whole piece. Starting with what you know builds momentum."]},
  "lwr4": {"2":["A manual written by an engineer confuses new users. What should the engineer do about the curse of knowledge?","Explain steps that seem obvious and test the writing on real readers.",["Write only for themselves.","Use more difficult words.","Use short words only, and leave out any step that most adults already know."],"Writers cannot easily un-know what they mean, so they must spell out steps and check with real readers."]}
}, {
  "lwr1": {"0":["ミナは都市の交通についてエッセイを書く。主題（テーゼ）として使える文はどれ？","市は学生の公共交通を無料にすべきだ。",["市にはバスがある。","多くの人が市に住んでいる。","この作文は市についてだ。"],"反対する人がいるかもしれない立場をとっている。それが主題になる文の条件。"],"4":["ある学生が、エッセイの主題として「SNS は存在する」と書いた。これが弱いのはなぜ？","だれもがすでに同意しているので、論じたり示したりすることがないから。",["数や日付が入っていないので、読み手がそれを確かめることができないから。","技術についてだから。","よくある言葉を使っているから。"],"主題には、読み手が疑問に思うかもしれないことが要る。だれも反対しないなら、組み立てる議論がない。"]},
  "lwr12": {"2":["最初の下書きがちらかっていて、あきらめたくなる。慣れた書き手は、こうした下書きをどうあつかう？","書き直せる材料だ。",["書くのをやめるべきというしるしだ。","そのまま出版しなければならない。","書くのが下手な証拠だ。"],"慣れた書き手は、最初の下書きはちらかるものと思い、あとで形にする材料としてあつかう。"],"4":["レポートの書き出しで止まってしまったとする。「真ん中から」書きはじめると、なぜ助けになるのか？","いちばんよく知っている部分から始めるので、動き出せるから。",["真ん中はいつもいちばん短いので、早く書き終えて安心できるから。","真ん中はいつもいちばん短いから。","読み手は真ん中を先に読むから。"],"はじめにはいちばんむずかしいことが多い。まだ全体が分かっていないから。知っていることから始めると、勢いがつく。"]},
  "lwr4": {"2":["技術者が書いた説明書が、初めて使う人を混乱させている。知識の呪いに対して、技術者は何をすべき？","当たり前に思える手順も説明し、本物の読み手で確かめる。",["自分のためだけに書く。","もっとむずかしいことばを使う。","短いことばだけを使い、大人ならみな知っている手順は書かないでおく。"],"書き手は自分の言いたいことを知らない状態にもどれないので、手順をはっきり書き、本物の読み手で確かめる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('la105', '2027-02', {"lwr10":{"1":["A detailed, well-written online article has many footnotes, and editors have rated it highly. What is the surest way to check whether it is true?","Try to find and read the sources it cites.",["Count how many footnotes it has.","Check whether the writing is good and whether editors have given it a high rating.","See how long it has been online."],"The fake \"Bicholim conflict\" article lasted five years until a volunteer tried to find its sources and found they did not exist."]},"lwr14":{"0":["Hemingway, a Nobel Prize winner, said he wrote the last page of A Farewell to Arms thirty-nine times. What does this suggest to a student whose first draft feels weak?","A weak first draft is normal; quality comes mostly from revising it.",["Only great writers need to revise their work.","A weak first draft shows a lack of talent, so the student should choose a different kind of work.","Every page needs 39 tries."],"Even a Nobel winner did not expect his first try to be good; writing improves mainly through revision."]}}, {"lwr10":{"1":["くわしく上手に書かれたネットの記事に注がたくさんあり、編集者も高く評価している。本当かどうかを確かめるいちばん確かな方法は？","あげられている情報源を探して読んでみる。",["注の数を数える。","文章が上手か、編集者の評価が高いかを確かめる。","ネットにどれだけ長くのっているかを見る。"],"にせの「ビコリム紛争」の記事は、ボランティアが情報源を探して、存在しないと気づくまで5年残った。"]},"lwr14":{"0":["ノーベル賞作家のヘミングウェイは、『武器よさらば』の最後のページを39回書いたと言った。最初の下書きが弱いと感じる学生にとって、これは何を意味する？","最初の下書きが弱いのはふつう。よさはおもに書き直しから生まれる。",["書き直しが要るのは、すぐれた作家だけ。","下書きが弱いのは才能がないしるしなので、ちがう仕事を選んだほうがよい。","どのページも39回書く。"],"ノーベル賞作家でも、最初からうまく書けるとは思っていなかった。文章はおもに書き直しでよくなる。"]}});

/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」：手順・決まり・見方の番号や順番を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（tools/learn.js ③順番。中身・答えの考えはそのまま） */
TW_EDR('la105', '2027-02', {"lwr2":{"1":["Jun writes: \"Our city should plant more trees. Streets with trees were clearly cooler last summer.\" What should his next sentence do to finish a strong paragraph?","Explain why the cooler streets matter, for example for older people in heat waves",["Start a new point about the city's bike lanes and bus routes","Repeat the claim that the city should plant more trees","Add a short joke so that readers stay interested to the end"],"A strong paragraph moves from point to proof to \"so what\". Jun has the point and the proof, so the last move says why it matters to the reader."]}}, {"lwr2":{"1":["ジュンはこう書いた。「市はもっと木を植えるべきだ。木のある通りは、去年の夏、はっきりすずしかった。」強い段落にするには、次の文で何をする？","すずしい通りがなぜ大事かを言う。たとえば熱波のときのお年寄りのために",["市の自転車道とバスの路線について、新しい主張を始める","市はもっと木を植えるべきだという主張を、もう一度くり返す","読む人が最後まであきないように、短い冗談を入れる"],"強い段落は、主張・証拠・「だから何？」と進む。ジュンには主張と証拠があるので、最後はそれが読む人になぜ大事かを言う。"]}});
