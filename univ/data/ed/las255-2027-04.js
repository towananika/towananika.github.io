/* LAS 255 年金制度入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜250 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las255u1・las255u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・くらべる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（デフォー『企画論』（1697年）の「共済の会」「年金の役所」・ブース『老齢年金と老いた貧しい人』（1899年）・
     ハレー「人の死亡の度合いの見積もり」（1693年、ブレスラウの生命表と終身年金の値段）・ベヴァリッジ報告（1942年）の第6〜17節と第237〜256節・
     米国の社会保障法（1935年）の第1・2・8編・ローズヴェルトの1939年改正の署名の声明・国連『世界人口推計2024』・
     米連邦準備制度のノート（2019年、企業年金と富の格差）・米国の年金給付保証公社の沿革・EU の『年金の十分さの報告2024』・
     オーストラリアの『退職所得の見直し』（2020年）・Marsh CFA Institute の世界年金指数のページ・スウェーデン年金庁の『オレンジ報告2020』・
     バフェットの2013年の株主への手紙「投資についての考え」・ノルウェー政府年金基金（NBIM）のページ・
     フィッシャー『利子率』（1907年）第6章第9〜11節・英国の職場年金の加入の統計・フィンランド年金センターの支給開始年齢のページ・
     ラウントリー『貧困：都市生活の研究』（1901年）第5章・ILO の社会的保護の床の勧告（第202号、2012年）・
     英国最高裁の Uber 判決（2021年）・世界銀行『世界開発報告2019』の概要と第6章・日本年金機構の老齢基礎年金の英語のページ・英国金融行動監視機構の年金詐欺の注意・
     キケロ『老年について』（シャックバラ訳）の第1〜11節）と
     📘 教科書（OpenStax の Introduction to Sociology 3e 第13章・World History Volume 2 第10章・Principles of Finance 第7・8・15章・
     Principles of Economics 3e 第30・31章・Contemporary Mathematics 第6章・Introduction to Business 第8章の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページ・論文は約140語/分、古い原典は約120語/分、
     法律の条文・計算のある古い論文は約100語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（ペイン『土地分配の正義』は PHI 115、セイラーのノーベル賞講演とマドリアン＝シェイは ECO 120、
     ベーム＝バヴェルクも ECO 120、Principles of Economics 3e 6.3・16.2 は ECO 101/120）。
     米国社会保障庁・OECD・ILO の NORMLEX・EU の法令サイトは機械の読み取りを止めるので、開ける写し（米国立公文書館・ILO の PDF）を使うか、文献だけにした。
     昔の本は、その時代の見方（デフォーの「愚か者」の言い方、ブースの「ふさわしい貧しい人」、ラウントリーの家族像）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las255', ED = '2027-04', PM = 10;
  const BK = {
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/'],
    wh: ['OpenStax World History, Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/'],
    pf: ['OpenStax Principles of Finance', 'https://openstax.org/books/principles-finance/pages/'],
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/'],
    cm: ['OpenStax Contemporary Mathematics', 'https://openstax.org/books/contemporary-mathematics/pages/'],
    ib: ['OpenStax Introduction to Business', 'https://openstax.org/books/introduction-business/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { ar: 'Application and Reflection Questions', pr: 'Problems', ct: 'Critical Thinking Questions', sa: 'Short Answer',
    sq: 'Section Quiz', rq: 'Review Questions', cv: 'Chapter Review', cx: 'Chapter Test', pj: 'Projects', pt: 'Preparing for Tomorrow’s Workplace Skills' };
  const QS = { ar: 'application-and-reflection-questions', pr: 'problems', ct: 'critical-thinking-questions', sa: 'short-answer',
    sq: 'section-quiz', rq: 'review-questions', cv: 'chapter-review', cx: 'chapter-test', pj: 'projects', pt: 'preparing-for-tomorrows-workplace-skills' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const DEFOE = GB(4087), DEFR = 'D. Defoe, An Essay upon Projects (1697)', DEFJ = 'D・デフォー『企画論』（1697年）';
  const BOOTH = IA('oldagepensionsa00bootgoog'), BOOR = 'C. Booth, Old Age Pensions and the Aged Poor: A Proposal (1899)', BOOJ = 'C・ブース『老齢年金と老いた貧しい人：一つの提案』（1899年）';
  const BEV = IA('in.ernet.dli.2015.33868'), BEVR = 'W. Beveridge, Social Insurance and Allied Services (1942)', BEVJ = 'W・ベヴァリッジ『社会保険と関連サービス』（ベヴァリッジ報告、1942年）';
  const SSA = 'https://www.archives.gov/milestone-documents/social-security-act';
  const WPP = 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/files/documents/2024/Jul/wpp2024_summary_of_results_final_web.pdf';
  const WPPR = 'United Nations, World Population Prospects 2024: Summary of Results', WPPJ = '国連『世界人口推計2024：結果の要約』';
  const PAR = 'https://data.consilium.europa.eu/doc/document/ST-10251-2024-ADD-1/en/pdf';
  const PARR = 'European Commission and Social Protection Committee, The 2024 Pension Adequacy Report, Volume I', PARJ = '欧州委員会と社会保護委員会『年金の十分さの報告2024』第1巻';
  const RIR = 'https://treasury.gov.au/sites/default/files/2021-02/p2020-100554-ud00b_key_obs.pdf';
  const RIRR = 'Australian Government, Retirement Income Review: Final Report (2020), "Key observations and overview"', RIRJ = 'オーストラリア政府『退職所得の見直し：最終報告』（2020年）の「主な所見と概要」';
  const ORA = 'https://www.pensionsmyndigheten.se/statistik/publikationer/orange-report-2020/orange-report-2020.pdf';
  const ORAR = 'Swedish Pensions Agency, Orange Report: Annual Report of the Swedish Pension System 2020', ORAJ = 'スウェーデン年金庁『オレンジ報告：スウェーデン年金制度の年次報告2020』';
  const FISH = IA('rateofinterestit00fish_0');
  const ROWN = IA('b28063661');
  const D = {
    las255u1: {
      w: [null,
        'Germany passed the first national old-age and disability insurance law in 1889 under Chancellor Bismarck. Workers and employers paid contributions and the state added a subsidy. Britain’s first state pension came later (1908), and the United States’ in 1935.',
        'Industry moved workers into cities, away from the land and the family farm where old people could still help. Families became smaller and spread out, and a factory worker who could no longer keep up simply lost his wage. The old supports of work and children both grew weaker.',
        'The German pension of 1889 started at age 70, when few workers were still alive. It was meant as a small help in very old age, not a long retirement. Germany lowered the age to 65 in 1916.',
        'Bismarck banned the socialist party and at the same time offered workers state insurance. He hoped workers who had something to lose from the state would turn away from socialism. Social policy was partly a political weapon.'],
      wj: [null,
        '1889年、ビスマルク首相のもとで、ドイツは国の老齢・障害の保険の法律を最初につくった。働く人と雇う人が保険料を払い、国が補助を足した。イギリスの国の年金はあと（1908年）、アメリカは1935年。',
        '工業は働く人を、年よりもまだ手伝える土地と家族の畑から、都市へうつした。家族は小さく、ばらばらになり、ついていけなくなった工場の働き手は、ただ賃金を失った。仕事と子どもという昔のささえが、両方弱くなった。',
        '1889年のドイツの年金は70歳から。そのころ、そこまで生きる働き手は少なかった。長い引退ではなく、とても年をとったときの小さな助けのつもりだった。ドイツは1916年に65歳に下げた。',
        'ビスマルクは社会主義の党を禁止し、同時に働く人に国の保険を用意した。国から失いたくないものを得た働き手が、社会主義からはなれることを望んだ。社会政策は、政治の道具でもあった。'],
      r: {
        0: ['A village in 1850 has no pension. An old weaver can no longer work at the loom, and her two sons have moved to a factory town and send almost nothing. According to this lecture, what is she now most likely to depend on?',
          'Charity or the poor relief of the parish, because both work and children have failed her',
          ['A state pension paid from her past contributions', 'A life annuity bought from an insurance company', 'A company pension from the factory where her sons work'],
          'Before pensions, old age rested on three things: your own work, your children, and charity or poor relief. When the body stops and the children are gone or poor, only the third is left. That is exactly the gap that industry widened and pensions were invented to fill.']
      },
      rj: {
        0: ['1850年の村に年金はない。年をとった織り手は、もう機を織れない。二人の息子は工場の町へうつり、ほとんどお金を送ってこない。この講によると、彼女は今、何にたよることになりそう？',
          '施しか、教区の貧しい人への救済。仕事も子どもも、もうたよれないから',
          ['前に払った保険料からの国の年金', '保険会社から買った終身年金', '息子たちが働く工場の企業年金'],
          '年金の前、老後は三つにたよっていた：自分の仕事、子ども、施しや貧しい人への救済。体が動かず、子どもがいないか貧しいと、三つめしか残らない。工業はこのすきまを広げ、年金はそれをうめるために考え出された。']
      },
      x: [['In An Essay upon Projects (1697), what condition did Daniel Defoe say a friendly society needs so that its members are "upon even terms"?',
          'Members must be sorted into classes whose risks are alike',
          ['Every member must live in the same street', 'The king must pay half of every claim', 'No member may be older than thirty'],
          'Defoe wrote that "none can be admitted but such whose circumstances are (at least, in some degree) alike", so mankind "must be sorted into classes": a seaman or a soldier faces more hazards than a shopkeeper. Pooling works when members face similar risks, an idea insurers still use.'],
        ['In 1899 Charles Booth answered the fear that a small state pension would stop the poor from saving. What was his argument?',
          'A certain small income in old age would encourage saving, because people save from hope and security, not from fear of destitution',
          ['People would save more only if the pension were very large', 'Saving is impossible for anyone who works for wages', 'The state should forbid private saving for old age'],
          'Booth argued that the dread of destitution rarely makes anyone save; people save for nearer aims and from a sense of security. So "the certainty of a minimum provision in old age, so far from checking, would stimulate small savings."'],
        ['A museum panel links three moments: Defoe’s friendly societies (1697), Bismarck’s insurance law (1889) and Booth’s proposal (1899). Which sentence best describes the change?',
          'Help in old age moved from voluntary clubs and charity toward a right organized or guaranteed by the state',
          ['Families became the only support of old people', 'Insurance was unknown until 1889', 'Old people stopped needing an income'],
          'Defoe proposed voluntary mutual societies; Germany made insurance compulsory for workers; Booth argued for a pension for all as of right. Insurance itself was older (Defoe already describes assurance offices), but the state’s role grew.']],
      xj: [['『企画論』（1697年）で、ダニエル・デフォーは、共済の会の会員が「対等な条件」になるには何が必要だと言った？',
          '危険が似ている人どうしの組に分けること',
          ['会員が全員同じ通りに住むこと', '王がすべての支払いの半分を出すこと', '30歳より上の人を入れないこと'],
          'デフォーは「事情が（少なくともある程度）似ている人しか入れない」ので「人を組に分けねばならない」と書いた。船乗りや兵士は店主より多くの危険にあう。似た危険の人を集めると、出し合いはうまくいく。今の保険も使う考え。'],
        ['1899年、チャールズ・ブースは「小さな国の年金があると、貧しい人は貯めなくなる」という心配にどう答えた？',
          '老後に少しでも確かな収入があると、かえって貯金をうながす。人は飢えのこわさでなく、望みと安心から貯めるから',
          ['年金がとても大きいときだけ、人はもっと貯める', '賃金で働く人は、だれも貯金できない', '国は老後のための個人の貯金を禁じるべきだ'],
          'ブースは、飢えのこわさで貯める人はほとんどいないと考えた。人は近い目的と、安心があるときに貯める。だから「老後の最低の保障が確かなら、貯金をおさえるどころか、小さな貯金をうながす」。'],
        ['博物館が三つの時をつなぐ説明をのせる：デフォーの共済の会（1697年）、ビスマルクの保険の法律（1889年）、ブースの提案（1899年）。変化をいちばんよく言う文は？',
          '老後の助けが、自分から入る会や施しから、国が組織し保障する権利へとうつっていった',
          ['家族が年よりのただ一つのささえになった', '保険は1889年まで知られていなかった', '年よりは収入がいらなくなった'],
          'デフォーは自分から入る出し合いの会を考え、ドイツは働く人の保険を義務にし、ブースはすべての人への権利としての年金を求めた。保険そのものはもっと古い（デフォーも保険の事務所を書いている）が、国の役わりが大きくなった。']],
      f: { tm: 'Example: "Most old people worked as long as their bodies allowed, then lived with and from their children. People without children or savings depended on charity, the parish or the poorhouse. Clubs such as friendly societies helped some workers. This worked badly once industry moved people to cities and made families smaller, so first clubs and then states began to pay pensions."',
        tmj: '例：「多くの年よりは、体が動くかぎり働き、そのあとは子どもと暮らし、子どもに養われた。子どもも貯えもない人は、施し・教区・救貧院にたよった。共済の会のような集まりが一部の働き手を助けた。工業が人を都市へうつし、家族を小さくすると、このやり方はうまくいかなくなり、まず会が、次に国が年金を払いはじめた。」',
        refs: ['P. Thane (2000), Old Age in English History: Past Experiences, Present Issues, Oxford University Press', 'D. Costa (1998), The Evolution of Retirement: An American Economic History, 1880–1990, University of Chicago Press', 'E. Hennock (2007), The Origin of the Welfare State in England and Germany, 1850–1914, Cambridge University Press'] },
      ...RD(src(DEFR + ', "Of Friendly Societies", from "Another branch of insurance" to the heading "The Proposal is for a Pension Office"', DEFJ + 'の「共済の会について」（「Another branch of insurance」から、見出し「The Proposal is for a Pension Office」の前まで）', DEFOE, 33,
          'Copy Defoe’s definition of a friendly society as "a number of people entering into a mutual compact". Why does he say members must be "sorted into classes"? Choose his plan for seamen or for widows: who pays in, who is paid, and what risk is shared?',
          'デフォーの共済の会の定義（「たがいに助け合う約束をする人びと」）を書きうつす。なぜ会員を「組に分ける」べきだと言う？ 船乗りか未亡人の案をえらび、だれが払い、だれが受け取り、どんな危険を分け合うかを書く。'),
        src(BOOR + ', "The Endowment of Old Age", part (1) "The Argument" (about pp. 33–44)', BOOJ + 'の「老年への給付」の（1）「論拠」（33〜44ページごろ）', BOOTH, 31,
          'List the sources of maintenance for old people that Booth names. Which two does he call undesirable? Why does he believe that a small, certain pension would not stop people from saving? Do you agree?',
          'ブースがあげる、年よりの暮らしをささえるものを書き出す。どの二つを望ましくないと言う？ 小さくても確かな年金があっても人が貯めなくならないと、なぜ考える？ あなたは賛成する？'),
        tb('wh', '10.2', 'Life in the Industrial City', '10-2-life-in-the-industrial-city', 30,
          'How did industrial cities change families, housing and work? Name two changes that made it harder for an old worker to rely on his own work or on his children.',
          '工業の都市は、家族・住まい・仕事をどう変えた？ 年をとった働き手が自分の仕事や子どもにたよりにくくなった変化を二つあげる。'),
        qp('wh', 10, 'ar', 'Answer two of the application and reflection questions. In one answer, say what happened to workers who grew too old or too ill for factory work.',
          '「使ってふりかえる問い」から二つに答える。一つの答えで、年をとったり病気になったりして工場で働けなくなった人がどうなったかを書く。')),
      px: [['What were the three main ways old age was handled before pensions?', 'Working as long as possible, support from children, and charity or poor relief.', 'Work, children, charity.'],
        ['How does Defoe describe a friendly society?', 'A number of people entering into a mutual compact to help one another if disaster or distress falls on them: all pay in, and members in trouble are paid out.', '"Mutual compact".'],
        ['Why did Defoe say a seaman and a shopkeeper should not be in the same society?', 'Their risks differ: a seaman faces more hazards, so they would not be on equal terms and the shopkeeper would pay for the seaman’s risk.', 'Even terms.'],
        ['Which sources of support did Booth call undesirable, and which might be "pressed too hard"?', 'Charitable assistance and Poor Law relief were undesirable; help from children might be pressed too hard.', 'Two plus one.'],
        ['When and where did the first national old-age insurance begin, and at what age did it pay?', 'In Germany in 1889, paying from age 70.', 'Bismarck.'],
        ['Write a short paragraph: why did industry make old age a new problem?', 'Example: "On a farm an old person could still help and lived with family. In a factory town, wages stopped when a worker could not keep up, children moved away, and families were smaller. So old people lost both their work and their children’s support, and needed a new source of income."', 'Work and family both weaker.']],
      pxj: [['年金の前、老後はおもに三つのどんなやり方で乗りこえていた？', 'できるだけ長く働く、子どもに養ってもらう、施しや貧しい人への救済。', '仕事・子ども・施し。'],
        ['デフォーは共済の会をどう説明している？', '災難や苦しみにあったら助け合うと約束する人びとの集まり。全員が払い、困った会員に払われる。', '「たがいの約束」。'],
        ['デフォーは、なぜ船乗りと店主を同じ会に入れるべきでないと言った？', '危険がちがうから。船乗りは危険が多いので対等な条件にならず、店主が船乗りの危険の分まで払うことになる。', '対等な条件。'],
        ['ブースが望ましくないと言ったささえはどれ？「強くたよりすぎる」かもしれないのはどれ？', '施しと救貧法の救済は望ましくない。子どもからの助けは、たよりすぎることがある。', '二つと一つ。'],
        ['国の老齢保険はいつ・どこで始まり、何歳から払われた？', '1889年のドイツで、70歳から。', 'ビスマルク。'],
        ['短い段落で書く：工業は、なぜ老後を新しい問題にした？', '例：「畑なら、年よりもまだ手伝え、家族と暮らせた。工場の町では、ついていけなくなると賃金が止まり、子どもは遠くへうつり、家族も小さくなった。年よりは仕事と子どものささえを両方失い、新しい収入のもとが必要になった。」', '仕事も家族も弱くなる。']]
    },
    las255u2: {
      w: ['Longevity risk is not the risk of dying but of living longer than your savings. You cannot know your own length of life, so if you plan for the average you have about an even chance of running out of money while you are still alive and too old to work.',
        'A life annuity turns a lump sum into payments that last as long as you live. The insurer can promise this because it pools many buyers: the money not paid to those who die early pays those who live long.',
        null,
        'In a pool, nobody knows who will live long, so all pay the same price based on the average. The payments that stop when some members die early remain in the pool and keep paying those who live longer. Each person needs to save only for an average life, not for the longest possible one.',
        'A public pension is paid every month from retirement until death, however long that is, and the money comes from a huge pool of contributors. That is exactly what a life annuity does, so economists call it the largest annuity most people will ever have.'],
      wj: ['長生きのリスクは、死ぬことではなく、貯金より長く生きること。自分の寿命は分からないので、平均で計画すると、まだ生きていて働けない年なのにお金がなくなる見こみが、ほぼ半分ある。',
        '終身年金は、まとまったお金を、生きているかぎり続く支払いにかえる。保険会社がこれを約束できるのは、たくさんの買い手を集めているから：早く亡くなった人に払わなかったお金で、長く生きる人に払う。',
        null,
        '集まりの中では、だれが長生きするか分からないので、全員が平均にもとづく同じ値段を払う。早く亡くなった人の支払いが止まった分は集まりに残り、長く生きる人に払われ続ける。一人ひとりは、いちばん長い寿命ではなく、平均の寿命の分だけ貯めればよい。',
        '国の年金は、引退から亡くなるまで、どんなに長くても毎月払われ、お金はとても大きな加入者の集まりから来る。それは終身年金とまったく同じことなので、経済学者は「ほとんどの人が持ついちばん大きな終身年金」と呼ぶ。'],
      r: {
        2: ['Mina is 65. Her savings would last 20 years if she spends a fixed amount each month. An insurer offers to turn them into a monthly income for life, but, like most people, she refuses because she fears dying early and "losing" her money. Which idea from the lecture describes her choice?',
          'The annuity puzzle: few people buy annuities voluntarily even though annuities protect against a real risk',
          ['Present bias that makes her save too much', 'Diversification across many companies', 'The old-age dependency ratio'],
          'Her savings run out at 85; if she lives to 95, she will have ten years with nothing. An annuity would insure exactly that risk, yet many people refuse, fearing early death, wishing to leave money to children or distrusting insurers. That gap between a useful insurance and what people choose is the annuity puzzle.']
      },
      rj: {
        2: ['ミナは65歳。毎月同じ額を使うと、貯金は20年もつ。保険会社が、それを一生続く毎月の収入にかえる話をもちかけたが、ミナは多くの人と同じく、早く亡くなってお金を「損する」のがこわくて断った。ミナの選択を説明するのは、この講のどの考え？',
          '終身年金の謎：本当にある危険を守るのに、自分から終身年金を買う人は少ない',
          ['貯めすぎにさせる「今をおもく見るかたより」', 'たくさんの会社に分けること', '高齢者の扶養の比率'],
          'ミナの貯金は85歳でつきる。95歳まで生きれば、10年間なにもない。終身年金はちょうどその危険を守るのに、早く亡くなるこわさ、子どもにのこしたい気持ち、保険会社への不信から、断る人が多い。役に立つ保険と人の選択のずれが、終身年金の謎。']
      },
      x: [['Using his Breslau table (1693), how did Edmond Halley say one can find the age to which a man of 30 has an "even wager" of living?',
          'Halve the number alive at 30 and find the age at which the table falls to that number',
          ['Add thirty years to his present age', 'Ask how old his father was at death', 'Divide the yearly births by the yearly burials'],
          'In Halley’s table 531 people are alive at 30; half is 265, reached between ages 57 and 58. So a man of 30 has an even chance of living another 27 or 28 years. A life table turns scattered deaths into a usable probability.'],
        ['Halley wrote that the buyer of a life annuity "ought to pay for only such a part of the value of the Annuity, as he has Chances that he is living." What follows for an annuity bought at 70 compared with one bought at 40?',
          'It should cost less at 70, because each future payment is less likely to be paid',
          ['It should cost more at 70, because old people need more money', 'It should cost the same at every age', 'Annuities cannot be sold after age 60'],
          'Halley values each year’s payment by the chance that the buyer is still alive and by interest, then adds them up. At 70 the chances of surviving many more years are smaller, so the sum, and the fair price, is lower. Insurers still price annuities this way.']],
      xj: [['ブレスラウの表（1693年）を使い、エドモンド・ハレーは、30歳の人が「五分五分の賭け」で生きる年齢をどう見つけると言った？',
          '30歳で生きている人数を半分にし、表の人数がその数まで減る年齢をさがす',
          ['今の年に30年を足す', '父親が何歳で亡くなったかをきく', '毎年の生まれた数を、毎年のほうむった数でわる'],
          'ハレーの表では30歳で531人が生きている。その半分の265人になるのは57歳と58歳のあいだ。だから30歳の人は、あと27〜28年生きる見こみが五分五分。生命表は、ばらばらな死を使える確率にかえる。'],
        ['ハレーは、終身年金を買う人は「生きている見こみの分だけ、年金の値うちを払うべきだ」と書いた。70歳で買う年金と40歳で買う年金をくらべると、どうなる？',
          '70歳のほうが安くあるべき。先の支払いの一回一回が、払われる見こみが小さいから',
          ['年よりはもっとお金がいるので、70歳のほうが高くあるべき', 'どの年でも同じ値段であるべき', '60歳をすぎたら終身年金は売れない'],
          'ハレーは、毎年の支払いの値うちを、その年まで生きている見こみと利子で計算し、足し合わせる。70歳では、あと何年も生きる見こみが小さいので、合計＝公平な値段は低くなる。今の保険会社も、このやり方で値段をつける。']],
      f: { tm: 'Example: "Nobody knows how long they will live. If I save enough for 20 years of retirement but live 30, my money runs out exactly when I can no longer work. That is longevity risk. Alone I would have to save for the longest possible life; in a pool such as a pension or an annuity, the money of those who die early pays those who live long, so each of us only needs to save for an average life."',
        tmj: '例：「自分が何年生きるかはだれにも分からない。引退後20年分を貯めても30年生きれば、もう働けないちょうどそのときにお金がつきる。これが長生きのリスク。一人なら、いちばん長い寿命の分まで貯めなければならない。年金や終身年金のような集まりなら、早く亡くなった人のお金が長く生きる人に払われるので、一人ひとりは平均の寿命の分だけ貯めればよい。」',
        refs: ['M. Yaari (1965), Uncertain Lifetime, Life Insurance, and the Theory of the Consumer, Review of Economic Studies 32(2)', 'J. Brown (2001), Private Pensions, Mortality Risk, and the Decision to Annuitize, Journal of Public Economics 82(1)', 'J. Oeppen and J. Vaupel (2002), Broken Limits to Life Expectancy, Science 296(5570)'] },
      ...RD(src('E. Halley, "An Estimate of the Degrees of the Mortality of Mankind, drawn from curious Tables of the Births and Funerals at the City of Breslaw; with an Attempt to ascertain the Price of Annuities upon Lives", Philosophical Transactions 17 (1693), the whole paper (transcription at the University of York)',
          'E・ハレー「人の死亡の度合いの見積もり：ブレスラウ市の出生と葬儀のめずらしい表から。終身年金の値段を定める試みとともに」（『哲学紀要』第17巻、1693年）全文（ヨーク大学の書き起こし）',
          'https://www.york.ac.uk/depts/maths/histstat/halley.htm', 45,
          'Find Use III and Use V. With the table, work out to what age a person of 30 has an even chance of living. In your own words, how does Halley price an annuity? Copy his sentence about how "unjustly we repine at the shortness of our Lives".',
          '「第3の使い道」と「第5の使い道」をさがす。表を使い、30歳の人が五分五分で何歳まで生きるかを出す。ハレーは終身年金の値段をどう決める？ 自分の言葉で書く。「人生の短さをなげくのは不当だ」という文を書きうつす。'),
        tb('pf', '8.2', 'Annuities', '8-2-annuities', 30,
          'What is the difference between an ordinary annuity and an annuity due? Using the idea of present value, explain why a life annuity for a 75-year-old costs less than the same monthly income for a 65-year-old.',
          '期末払いの年金と期首払いの年金のちがいは？ 現在価値の考えを使い、75歳の人の終身年金が、同じ月額の65歳の人のものより安くなるわけを説明する。'),
        tb('so', '13.2', 'The Process of Aging', '13-2-the-process-of-aging', 24,
          'What does the section say about biological, psychological and social aging? Why does a longer and more varied old age make planning money for it harder?',
          'この節は、体・心・社会の老いについて何と言っている？ 老後が長く、人によってちがうと、なぜお金の計画がむずかしくなる？'),
        qp('pf', 8, 'pr', 'Solve three of the problems. For one of them, explain in a sentence what the payment would mean for a person living on it in retirement.',
          '章末の計算問題を三つ解く。そのうち一つについて、その支払いで引退後に暮らす人にとって何を意味するかを一文で書く。', 20)),
      px: [['What is longevity risk?', 'The risk of living longer than your money lasts.', 'Not dying early.'],
        ['How does pooling in a life annuity help those who live long?', 'Everyone pays a price based on the average life; the payments that stop when some die early stay in the pool and pay those who live longer.', 'Early deaths pay for long lives.'],
        ['In Halley’s Breslau table, what happened to the 1238 children born each year within seventeen years?', 'About half had died: 1238 were reduced to 616.', 'One half.'],
        ['Why must the price of a life annuity depend on the buyer’s age?', 'Each future payment is paid only if the buyer is alive; an older buyer has fewer expected years, so the expected value, and the fair price, is lower.', 'Chances of living.'],
        ['What is the annuity puzzle?', 'Few people buy annuities voluntarily even though they insure a real risk, often because they fear dying early, want to leave money or distrust insurers.', 'Useful but unpopular.'],
        ['Write a short paragraph: if a person refuses every annuity and has no public pension, what risk do they carry, and how might they protect themselves?', 'Example: "They carry longevity risk alone: their savings may end while they are still alive. To be safe they must save for a very long life, spend slowly, or keep part of the money to buy an annuity later, for example at 80."', 'Alone you plan for the longest life.']],
      pxj: [['長生きのリスクとは？', 'お金がもつより長く生きる危険。', '早死にではない。'],
        ['終身年金の集まりは、長く生きる人をどう助ける？', '全員が平均の寿命にもとづく値段を払う。早く亡くなった人の支払いが止まった分が集まりに残り、長く生きる人に払われる。', '早い死が長い命の分を払う。'],
        ['ハレーのブレスラウの表で、毎年生まれた1238人は17年のあいだにどうなった？', '約半分が亡くなった：1238人が616人に減った。', '半分。'],
        ['終身年金の値段は、なぜ買う人の年によってかわるべき？', '先の支払いは、生きているときしか払われない。年が上の人は生きる見こみの年が少ないので、期待される値うち、つまり公平な値段が低い。', '生きている見こみ。'],
        ['終身年金の謎とは？', '本当にある危険を守るのに、自分から終身年金を買う人が少ないこと。早く亡くなるこわさ、のこしたい気持ち、保険会社への不信のため。', '役に立つのに人気がない。'],
        ['短い段落で書く：終身年金を一つも買わず、国の年金もない人は、どんな危険を負う？ どう身を守れる？', '例：「長生きのリスクを一人で負う。まだ生きているのに貯金がつきるかもしれない。安全にするには、とても長い寿命の分まで貯める、ゆっくり使う、または一部をのこして、たとえば80歳で終身年金を買う。」', '一人なら、いちばん長い寿命で計画する。']]
    },
    las255u3: {
      w: ['Pillar zero is a basic or social pension, usually paid from taxes, that protects every older person from poverty even without a record of contributions. Booth’s 1899 proposal and many modern basic pensions are of this kind.',
        null,
        'Each source of old-age income can fail for a different reason: a pay-as-you-go pension can be cut when the population ages, savings can be hit by markets or inflation, and family support can fade when children move away. Mixing several sources spreads these risks, as a mixed portfolio does.',
        'In the World Bank’s five-pillar scheme, pillar four is support that does not come through financial markets: help from family, owning a home, health care and other social services. It matters most where formal pensions are small.',
        'The Netherlands pays a flat state pension (the AOW) to everyone according to years of residence, and almost all employees are also members of occupational pension funds set up by sector agreements. A basic floor plus wide workplace saving is why it ranks near the top of international comparisons.'],
      wj: ['第0の柱は、ふつう税で払われる基礎年金・社会年金で、保険料の記録がなくても、すべての年よりを貧困から守る。1899年のブースの提案も、今の多くの基礎年金も、この形。',
        null,
        '老後の収入のもとは、それぞれちがう理由で弱ることがある：賦課方式の年金は高齢化で減らされ、貯金は市場や物価上昇にやられ、家族のささえは子どもが遠くへ行くと薄れる。いくつかを組み合わせると、混ぜた投資と同じように危険が分かれる。',
        '世界銀行の五つの柱では、第4の柱は金融市場を通らないささえ：家族の助け、持ち家、医療やほかの社会サービス。正式な年金が小さい所ほど大事になる。',
        'オランダは、住んだ年数に応じて全員に同じ額の国の年金（AOW）を払い、ほとんどすべての雇われた人が、業界の取り決めでつくる職域年金の基金にも入っている。基礎の床と広い職場の積立の組み合わせが、国際比較で上位にいる理由。'],
      r: {
        1: ['Suppose a worker lives in a country with a tax-funded basic pension and a compulsory workplace pension. On her own, she also opens a private retirement account and adds money each month. In the World Bank’s pillar language, which pillar is that private account?',
          'Pillar three, voluntary saving',
          ['Pillar zero, the basic pension', 'Pillar one, the mandatory public pension', 'Pillar two, the mandatory funded or workplace pension'],
          'The pillars are told apart by who decides and how they are paid for: zero is the basic anti-poverty pension, one the mandatory public pension, two mandatory funded or workplace saving, three voluntary saving, four family and other support outside markets. Her account is her own free choice, so it is pillar three.']
      },
      rj: {
        1: ['ある働き手の国には、税で払う基礎年金と、義務の職場の年金がある。彼女は自分で個人の老後の口座もつくり、毎月お金を足している。世界銀行の柱の言い方で、その個人の口座はどの柱？',
          '第3の柱、自分で選ぶ貯蓄',
          ['第0の柱、基礎年金', '第1の柱、義務の公的年金', '第2の柱、義務の積立や職場の年金'],
          '柱は、だれが決めるか、どうお金を出すかで分ける：0は貧困を防ぐ基礎年金、1は義務の公的年金、2は義務の積立や職場の貯蓄、3は自分で選ぶ貯蓄、4は家族など市場の外のささえ。彼女の口座は自分の自由な選択なので第3の柱。']
      },
      x: [['In his report of 1942 William Beveridge wrote that the state, in organizing security, "should not stifle incentive, opportunity, responsibility". What did he want to leave to individuals above the national minimum?',
          'Room and encouragement for voluntary action to provide more than the minimum for themselves and their families',
          ['Handing all their savings to the state', 'Relying only on their children in old age', 'Retiring at 55 to make room for the young'],
          'Beveridge’s third principle (paragraph 9) is co-operation between the state and the individual: the state secures a national minimum, but leaves room and encouragement for each person to provide more. In pillar language, a public floor plus voluntary saving.'],
        ['Australia’s Retirement Income Review (2020) says the means-tested Age Pension has two main roles. Which pair?',
          'A safety net for people without the means for a minimum standard of living, and a top-up to the savings of many lower- and middle-income retirees',
          ['Paying for children’s schooling and for home loans', 'Replacing all compulsory superannuation and voluntary saving', 'Investing in shares for the government'],
          'The review describes the Age Pension as a safety net and as a supplement that helps many retirees keep their living standard, together with compulsory superannuation and voluntary saving. It is also a backstop if savings run out (longevity risk) or lose value (investment risk).']],
      xj: [['1942年の報告で、ウィリアム・ベヴァリッジは、国は保障を組み立てるとき「やる気・機会・責任をおさえてはならない」と書いた。国の最低の上に、一人ひとりに何をのこしたかった？',
          '自分と家族のために最低より多くを用意する、自分からの行動の余地と後おし',
          ['貯金を全部国にわたすこと', '老後は子どもだけにたよること', '若い人のために55歳で引退すること'],
          'ベヴァリッジの第3の原則（第9節）は、国と個人の協力：国は国民の最低を保障するが、一人ひとりがそれより多くを用意する余地と後おしをのこす。柱の言葉でいえば、公的な床と自分で選ぶ貯蓄。'],
        ['オーストラリアの『退職所得の見直し』（2020年）は、資産・収入で額が決まる「エイジ・ペンション」には二つのおもな役わりがあると言う。どの組み合わせ？',
          '最低の暮らしの手段がない人の安全網と、多くの低・中所得の引退者の貯えへの上のせ',
          ['子どもの学費と住宅ローンを払うこと', '義務の退職積立と自分の貯蓄をすべて置きかえること', '政府のために株に投資すること'],
          '見直しは、エイジ・ペンションを安全網であり、義務の積立や自分の貯蓄と合わせて多くの人の暮らしの水準を保つ上のせだと説明する。貯えがつきたとき（長生きのリスク）や値下がりしたとき（投資のリスク）の最後のささえでもある。']],
      f: { tm: 'Example: "From all three, because each can fail in a different way. The state should pay a basic pension so nobody is poor in old age and should run a contributory pension most workers can count on. Employers can add workplace pensions, and I should save something myself, because a pension that depends on one source is only as safe as that source."',
        tmj: '例：「三つ全部から。それぞれちがう形で弱るから。国は、老後にだれも貧しくならないよう基礎年金を払い、多くの働き手があてにできる保険料の年金を運営する。雇う側は職場の年金を足せる。わたしも自分で少し貯める。一つのもとにたよる年金は、そのもとと同じくらいしか安全でないから。」',
        refs: ['World Bank (1994), Averting the Old Age Crisis: Policies to Protect the Old and Promote Growth, Oxford University Press', 'R. Holzmann and R. Hinz (2005), Old-Age Income Support in the 21st Century: An International Perspective on Pension Systems and Reform, World Bank', 'N. Barr (2002), Reforming Pensions: Myths, Truths, and Policy Choices, International Social Security Review 55(2)'] },
      ...RD(src(BEVR + ', paragraphs 6–17 (the three guiding principles and the plan in outline)', BEVJ + 'の第6〜17節（三つの導きの原則と計画のあらまし）', BEV, 15,
          'Write Beveridge’s three guiding principles in your own words. Copy the sentence that Want is "one only of five giants". In paragraph 9, what should the state do, and what should it leave to individuals?',
          'ベヴァリッジの三つの導きの原則を自分の言葉で書く。「欠乏は五人の巨人の一人にすぎない」という文を書きうつす。第9節で、国がすべきことと、個人にのこすことは何？'),
        src(BEVR + ', paragraphs 237–256 ("The Problem of Age", from "Age at present is dealt with" to the summary of the pension proposals)', BEVJ + 'の第237〜256節（「老齢の問題」の「Age at present is dealt with」から、年金の提案のまとめまで）', BEV, 47,
          'In paragraphs 238–239, which two aims must a pension plan balance? Why did Beveridge propose a transition period of twenty years, and why a condition of retirement? Find what he offers to people who postpone claiming their pension.',
          '第238〜239節で、年金の計画は二つのどんな目的のつり合いをとらねばならない？ なぜベヴァリッジは20年の移行期間と、引退していることという条件を考えた？ 年金の受け取りを先にのばす人に何を約束しているかをさがす。'),
        src(BOOR + ', "The Endowment of Old Age", part (2) "The Scheme and its Cost" (about pp. 44–52)', BOOJ + 'の「老年への給付」の（2）「計画とその費用」（44〜52ページごろ）', BOOTH, 25,
          'What scheme does Booth describe: who receives how much, from what age, paid by whom? What did the two official inquiries say about it? Why does he call non-contributory schemes the coming "corner stones of the new building"?',
          'ブースはどんな計画を書いている？ だれが、何歳から、いくらを、だれのお金で受け取る？ 二つの公の調べは何と言った？ 保険料のいらない案を、なぜ「新しい建物の礎石」になると言う？'),
        src(RIRR + ', the part from "The objective of the retirement income system and role of the pillars" to "The performance of the retirement income system"', RIRJ + 'のうち、「The objective of the retirement income system and role of the pillars」から「The performance of the retirement income system」の前まで', RIR, 15,
          'What objective does the review propose for the system? Write the two roles of the Age Pension and the role of compulsory superannuation. Why are voluntary savings, including owning a home, a pillar too?',
          '見直しは、制度の目的を何と書いている？ エイジ・ペンションの二つの役わりと、義務の退職積立の役わりを書く。持ち家をふくむ自分の貯蓄も、なぜ柱の一つなのか？'),
        tb('ec', '30.1', 'Government Spending', '30-1-government-spending', 9,
          'About what share of US federal spending goes to Social Security, and why has it grown? What does this tell you about how large the public pillar can become?',
          '米国の連邦の支出のうち、社会保障年金はおよそどれくらい？ なぜ大きくなった？ 公的な柱がどれほど大きくなりうるか、何が分かる？'),
        qp('ec', 30, 'ct', 'Answer two of the critical thinking questions. In one answer, say how a growing number of retirees changes the choices in the government budget.',
          '「批判的に考える問い」から二つに答える。一つの答えで、引退者がふえると政府の予算の選択がどう変わるかを書く。')),
      px: [['What does pillar zero provide, and how is it usually paid for?', 'A basic pension that protects every older person from poverty, usually paid from taxes without needing a contribution record.', 'The floor.'],
        ['Write Beveridge’s third guiding principle in one sentence.', 'Social security should come from co-operation between the state and the individual: the state secures a national minimum but leaves room and encouragement for voluntary action to provide more.', 'Paragraph 9.'],
        ['What did Booth’s 1899 scheme propose?', 'A non-contributory pension of five shillings a week for everyone born in England who had lived their working life in the United Kingdom and reached 65.', 'Universal, from 65.'],
        ['What are the two main roles of Australia’s Age Pension, according to the 2020 review?', 'A safety net for people without the means for a minimum standard of living, and a supplement that helps many lower- and middle-income retirees keep their living standard.', 'Net and top-up.'],
        ['Why is it useful to have several pillars?', 'Each source faces different risks (demography, markets, family change), so mixing them spreads the risks.', 'Like a mixed portfolio.'],
        ['Write a short paragraph: a poor country is starting a pension system from nothing. Which pillar would you build first, and why?', 'Example: "I would start with pillar zero, a small basic pension paid from taxes, because most old people there never had a formal job and cannot have a contribution record. It reaches them now. Contributory and funded pillars take decades to mature."', 'Who can it reach now?']],
      pxj: [['第0の柱は何を用意し、ふつう何で払われる？', 'すべての年よりを貧困から守る基礎年金。ふつうは税で払い、保険料の記録がいらない。', '床。'],
        ['ベヴァリッジの第3の導きの原則を一文で書く。', '社会保障は国と個人の協力から生まれるべき：国は国民の最低を保障し、それより多くを用意する自分からの行動の余地と後おしをのこす。', '第9節。'],
        ['ブースの1899年の計画は何を提案した？', 'イングランド生まれで、働く年月を連合王国ですごし、65歳になったすべての人に、保険料なしで週5シリングの年金。', 'すべての人に、65歳から。'],
        ['2020年の見直しによると、オーストラリアのエイジ・ペンションの二つのおもな役わりは？', '最低の暮らしの手段がない人の安全網と、多くの低・中所得の引退者が暮らしの水準を保つのを助ける上のせ。', '網と上のせ。'],
        ['いくつも柱があると、なぜ役に立つ？', 'それぞれのもとがちがう危険（人口・市場・家族の変化）にさらされるので、組み合わせると危険が分かれる。', '混ぜた投資のように。'],
        ['短い段落で書く：まずしい国が、何もない所から年金制度をつくる。どの柱を最初につくる？ なぜ？', '例：「第0の柱、税で払う小さな基礎年金から始める。そこの多くの年よりは正式な仕事をしたことがなく、保険料の記録をもてないから。基礎年金なら今すぐとどく。保険料や積立の柱は、育つのに何十年もかかる。」', '今、だれにとどく？']]
    },
    las255u4: {
      w: [null,
        'Henry Aaron (1966), building on Paul Samuelson (1958), showed that in a pay-as-you-go system each generation’s implicit return is roughly the growth of the contribution base: population growth plus real wage growth. When workers are many and wages rise, each generation can get back more than it paid.',
        'To switch, one generation must keep paying the pensions already promised to today’s retirees and, at the same time, save for its own pensions in a fund. This "double payment" is why few countries move fully from pay-as-you-go to funding.',
        'Ida May Fuller, a retired legal secretary from Vermont, received the first monthly Social Security check in January 1940. She had paid taxes for only about three years, lived to 100 and received far more than she paid in, a classic picture of the first generation under pay-as-you-go.',
        'Pay-as-you-go pays today’s pensions out of today’s contributions, so it is generous when the base of contributors grows fast: many workers per retiree and rising wages. When births fall and wages stall, the same rates pay less.'],
      wj: [null,
        'ヘンリー・アーロン（1966年）は、ポール・サミュエルソン（1958年）をもとに、賦課方式では各世代の見えない利回りが、だいたい保険料を払う土台の伸び＝人口の伸び＋実質賃金の伸びになることを示した。働き手が多く賃金が上がると、各世代は払った以上を受け取れる。',
        'うつるには、一つの世代が、今の引退者にもう約束した年金を払い続けながら、同時に自分の年金のための基金に貯めなければならない。この「二重の払い」のせいで、賦課方式から積立方式へ完全にうつる国は少ない。',
        'バーモント州の引退した法律事務の秘書アイダ・メイ・フラーが、1940年1月に最初の毎月の社会保障の小切手を受け取った。税を払ったのは約3年だけで、100歳まで生き、払ったよりずっと多くを受け取った。賦課方式の最初の世代の典型。',
        '賦課方式は、今の年金を今の保険料から払うので、払う人の土台が速く大きくなるとき気前がよい：引退者一人あたりの働き手が多く、賃金が上がるとき。子どもが減り賃金がのびないと、同じ率でも払える額は小さくなる。'],
      r: {
        0: ['Imagine a country where the pension contributions of this year’s 1,000 workers are paid out at once to 300 retirees, and no fund is kept. What kind of system is this, and who really pays today’s pensions?',
          'Pay-as-you-go: today’s workers pay today’s retirees',
          ['A funded system: each retiree’s own savings pay her pension', 'Defined contribution: the stock market pays the pensions', 'A life annuity sold by an insurer'],
          'In pay-as-you-go nothing is saved for you; this year’s contributions are this year’s pensions. What a worker gets in return is a promise that future workers will pay her pension. That is why the ratio of workers to retirees matters so much.']
      },
      rj: {
        0: ['ある国では、今年の働き手1000人の年金の保険料が、そのまま引退者300人に払われ、基金はのこさない。これはどんな方式？ 今の年金を本当に払っているのはだれ？',
          '賦課方式：今の働き手が今の引退者に払っている',
          ['積立方式：引退者それぞれの貯金が自分の年金を払う', '確定拠出：株式市場が年金を払う', '保険会社が売る終身年金'],
          '賦課方式では、あなたのために何も貯めない。今年の保険料が今年の年金になる。働き手が代わりに得るのは、将来の働き手が自分の年金を払うという約束。だから働き手と引退者の比率がとても大事になる。']
      },
      x: [['Under the Social Security Act of 1935 (Title II, section 202), the monthly old-age benefit was one-half of 1 percent of total wages up to $3,000, plus one-twelfth of 1 percent of wages above that up to $45,000, plus a smaller share above. What kind of formula is this?',
          'A progressive formula: benefits rise with earnings, but low earners get back a larger share of what they earned',
          ['A flat pension, the same for everyone', 'A pension equal to the stock market return', 'A means test that pays only people with no savings'],
          'The rate falls from one-half to one-twelfth to one-twenty-fourth of 1 percent as total wages rise, so the benefit grows with earnings but less than proportionally. The means-tested help for needy old people was a separate part of the Act, Title I (old-age assistance).'],
        ['In his statement on signing the 1939 amendments, Franklin Roosevelt noted that old-age benefits would begin in 1940 instead of 1942, that a scheduled rise in payroll taxes was deferred, and that early benefits were increased. In the language of this lecture, what did these changes do?',
          'They moved the system toward pay-as-you-go, paying today’s retirees from today’s contributions instead of building a large reserve',
          ['They turned the system into individual savings accounts', 'They ended the payroll tax for good', 'They made pensions depend on the stock market'],
          'The 1935 plan would have built up a large reserve before paying full benefits. Paying earlier and more while taxing less meant that current contributions went to current retirees, the core of pay-as-you-go.']],
      xj: [['1935年の米国の社会保障法（第2編第202条）では、毎月の老齢給付は、賃金の合計のうち3000ドルまでの0.5％、それをこえ4万5000ドルまでの分の12分の1％、さらにその上の小さな率の合計だった。これはどんな式？',
          '累進的な式：かせいだほど給付はふえるが、かせぎの少ない人ほど、かせいだ額にくらべて多くを受け取る',
          ['全員同じ額の年金', '株式市場の利回りと同じ年金', '貯金のない人だけに払う資力の審査'],
          '賃金の合計がふえるにつれ、率は0.5％から12分の1％、24分の1％へ下がるので、給付はかせぎとともにふえるが、比例よりはゆっくり。困っている年よりへの資力審査つきの助けは、法律の別の部分、第1編（老齢扶助）だった。'],
        ['1939年の改正に署名したときの声明で、フランクリン・ローズヴェルトは、老齢給付を1942年でなく1940年から始めること、予定していた給与税の引き上げをのばすこと、はじめのころの給付をふやすことをあげた。この講の言葉で、これらの変更は何をした？',
          '大きな積立金をつくる代わりに、今の保険料で今の引退者に払う、賦課方式に近づけた',
          ['制度を個人の貯蓄口座にかえた', '給与税をずっとなくした', '年金を株式市場しだいにした'],
          '1935年の計画では、満額を払う前に大きな積立金をためるはずだった。早く・多く払い、税を少なくすると、今の保険料は今の引退者に回る。これが賦課方式の中心。']],
      f: { tm: 'Example: "It depends on the system. In a pay-as-you-go system my contribution is paid at once to today’s retirees; what I get is a recorded right, a promise that future workers will pay me. In a funded system it is invested in an account or fund for me. Most public pensions are mainly pay-as-you-go, sometimes with a buffer fund."',
        tmj: '例：「方式による。賦課方式では、わたしの保険料はすぐ今の引退者に払われる。わたしが得るのは記録された権利、つまり将来の働き手がわたしに払うという約束。積立方式では、わたしのために口座や基金で運用される。多くの公的年金はおもに賦課方式で、ときに緩衝の基金をもつ。」',
        refs: ['P. Samuelson (1958), An Exact Consumption-Loan Model of Interest with or without the Social Contrivance of Money, Journal of Political Economy 66(6)', 'H. Aaron (1966), The Social Insurance Paradox, Canadian Journal of Economics and Political Science 32(3)', 'M. Feldstein (1974), Social Security, Induced Retirement, and Aggregate Capital Accumulation, Journal of Political Economy 82(5)'] },
      ...RD(src('Social Security Act (1935), Title I (old-age assistance), Title II (federal old-age benefits) and Title VIII (taxes with respect to employment), transcript at the US National Archives', '米国の社会保障法（1935年）の第1編（老齢扶助）・第2編（連邦の老齢給付）・第8編（雇用にかかる税）（米国立公文書館の書き起こし）', SSA, 48,
          'Compare Title I and Title II: who receives help under each, and what decides the amount? Work out the monthly benefit under section 202 for someone whose total wages were $10,000. In Title VIII, from what rate to what rate does the tax on wages rise between 1937 and 1949?',
          '第1編と第2編をくらべる：それぞれ、だれが助けを受け、額は何で決まる？ 賃金の合計が1万ドルの人の、第202条での毎月の給付を計算する。第8編で、賃金への税の率は1937年から1949年に、何％から何％へ上がる？'),
        src('F. D. Roosevelt, Statement on Signing the Social Security Act Amendments (August 1939), The American Presidency Project', 'F・D・ローズヴェルト「社会保障法の改正に署名しての声明」（1939年8月、アメリカ大統領プロジェクト）', 'https://www.presidency.ucsb.edu/documents/statement-signing-the-social-security-act', 5,
          'What did the 1939 amendments change in the timing of benefits and taxes? Copy the sentence about a "reasonable relationship" between wage loss and benefits. Why did Roosevelt think this made social insurance different from flat pensions?',
          '1939年の改正は、給付と税の時期をどう変えた？「賃金の損失と給付のあいだの妥当な関係」の文を書きうつす。それが社会保険を一律の年金とちがうものにすると、なぜローズヴェルトは考えた？'),
        src(ORAR + ', Chapter 4 "How the National Pension System Works", from the start to the heading "Sustainability in the fund market"', ORAJ + 'の第4章「国の年金制度のしくみ」の始めから、見出し「Sustainability in the fund market」の前まで', ORA, 20,
          'Why does the report say the Swedish system works "almost like saving at the bank"? Is the money for the inkomstpension really saved for you, or paid to today’s retirees? What are the buffer funds for, and how is the premium pension different?',
          '報告は、なぜスウェーデンの制度が「銀行に貯めるのとほとんど同じ」と言う？ 所得比例年金（インコムスト年金）のお金は本当にあなたのために貯められている？ それとも今の引退者に払われる？ 緩衝基金は何のため？ プレミアム年金はどうちがう？'),
        tb('pf', '7.2', 'Time Value of Money (TVM) Basics', '7-2-time-value-of-money-tvm-basics', 16,
          'Why is money today worth more than the same amount in forty years? Use this idea to explain why a funded pension depends on interest, while a pay-as-you-go pension depends on the growth of wages and the number of workers.',
          '今のお金は、なぜ40年後の同じ額より値うちがある？ この考えで、積立方式の年金は利子にたより、賦課方式の年金は賃金と働き手の数の伸びにたよるわけを説明する。'),
        tb('ec', '31.3', 'How Government Borrowing Affects Private Saving', '31-3-how-government-borrowing-affects-private-saving', 5,
          'What is Ricardian equivalence? If a government borrows to pay pensions, might people save more themselves? What would that mean for the claim that pay-as-you-go lowers national saving?',
          'リカードの等価とは？ 政府が借りて年金を払うと、人びとは自分でもっと貯めるかもしれない？ それは「賦課方式は国の貯蓄を減らす」という主張にとって、何を意味する？'),
        qp('ec', 31, 'ct', 'Answer two of the critical thinking questions. In one answer, connect government borrowing with the pensions that future workers will have to pay.',
          '「批判的に考える問い」から二つに答える。一つの答えで、政府の借金と、将来の働き手が払わなければならない年金をつなげる。')),
      px: [['In a pay-as-you-go system, who pays today’s pensions?', 'Today’s workers, through their contributions.', 'No fund.'],
        ['What is the implicit return of pay-as-you-go, according to Aaron?', 'Roughly the growth of the contribution base: population growth plus real wage growth.', 'More workers, higher wages.'],
        ['Under section 202 of the 1935 Act, what monthly benefit would someone with total wages of $10,000 receive?', 'One-half of 1 percent of $3,000 = $15, plus one-twelfth of 1 percent of $7,000 ≈ $5.83, so about $20.83 a month.', 'Two steps.'],
        ['What is the difference between Title I and Title II of the 1935 Act?', 'Title I gave federal grants for state old-age assistance to needy old people (means-tested); Title II created federal old-age benefits based on past wages (insurance).', 'Need vs. wages.'],
        ['Why is switching from pay-as-you-go to funding costly?', 'One generation must pay for current pensions and save for its own at the same time.', 'Double payment.'],
        ['Write a short paragraph: in a country where births are falling fast, which system is more fragile, and why?', 'Example: "Pay-as-you-go is more fragile, because fewer future workers will pay for more retirees, so contributions must rise or pensions fall. A funded system depends on markets instead, but it is also hit if the whole economy grows slowly, because there are fewer workers to buy the assets and produce goods."', 'Both depend on future workers.']],
      pxj: [['賦課方式では、今の年金をだれが払う？', '今の働き手が、保険料で払う。', '基金なし。'],
        ['アーロンによると、賦課方式の見えない利回りは？', 'だいたい保険料を払う土台の伸び：人口の伸び＋実質賃金の伸び。', '働き手がふえ、賃金が上がる。'],
        ['1935年の法律の第202条で、賃金の合計が1万ドルの人の毎月の給付はいくら？', '3000ドルの0.5％＝15ドル、それに7000ドルの12分の1％≒5.83ドル。合わせて月約20.83ドル。', '二段階。'],
        ['1935年の法律の第1編と第2編のちがいは？', '第1編は、困っている年よりへの州の老齢扶助に連邦が補助金を出す（資力の審査あり）。第2編は、前の賃金にもとづく連邦の老齢給付をつくった（保険）。', '必要か、賃金か。'],
        ['賦課方式から積立方式へうつるのは、なぜ費用が大きい？', '一つの世代が、今の年金を払いながら、自分の年金のためにも貯めなければならないから。', '二重の払い。'],
        ['短い段落で書く：子どもが急に減っている国では、どちらの方式がもろい？ なぜ？', '例：「賦課方式のほうがもろい。将来の少ない働き手が、多い引退者に払うので、保険料を上げるか年金を下げるしかない。積立方式は市場にたよるが、経済全体がゆっくりしか育たないと、やはり打撃を受ける。資産を買い、ものをつくる働き手が少なくなるから。」', 'どちらも将来の働き手にたよる。']]
    },
    las255u5: {
      w: [null,
        'About 2.1 children per woman keep a population the same size over the long run. It is a little above 2 because some children die before they have children themselves and slightly more boys than girls are born. Many countries are now far below it.',
        'What matters is how many people produce for how many who consume. More people in work (for example more women and more older people), more output per worker, and immigration of working-age people all ease the load without cutting each pension.',
        'Jim Oeppen and James Vaupel (2002) showed that the highest national life expectancy in the world has risen almost in a straight line, by about three months per year, since the mid-1800s. Past forecasts that set a "limit" to life expectancy were broken again and again.',
        'OECD projections show the number of people aged 65 and over per 100 people of working age rising to about 52 by 2050. That means fewer than two people of working age for each older person, so the same pension promises need much larger contributions or other changes.'],
      wj: [null,
        '長い目で人口を同じ大きさに保つのは、女性一人あたり約2.1人の子ども。2より少し多いのは、自分が子をもつ前に亡くなる子がいて、男の子が女の子よりわずかに多く生まれるから。今、多くの国はこれよりずっと下。',
        '大事なのは、何人がつくり、何人が使うか。働く人をふやす（たとえば女性や年よりの働き手）、一人あたりの生産をふやす、働く年の人の移民を受け入れる。どれも、一人ひとりの年金を減らさずに重さを軽くする。',
        'ジム・オエッペンとジェームズ・ヴォーペル（2002年）は、世界でいちばん長い国の平均寿命が、1800年代半ばから、ほぼまっすぐ、毎年約3か月ずつのびてきたことを示した。寿命に「上限」をおいた昔の予測は、何度も破られた。',
        'OECD の予測では、働く年の人100人あたりの65歳以上の人は、2050年までに約52人にふえる。年よりひとりに働く年の人が2人もいないということ。同じ年金の約束には、ずっと大きな保険料か、ほかの変化が必要になる。'],
      r: {
        0: ['Suppose a town has 4,000 people aged 20–64 and 1,000 people aged 65 and over. Ten years later it has 3,500 people aged 20–64 and 1,400 aged 65 and over. How has its old-age dependency ratio changed?',
          'From 25 to 40 older people per 100 people of working age',
          ['From 400 to 250 per 100', 'It stayed the same, because the total population barely changed', 'From 20 to about 29 per 100'],
          'The ratio divides people aged 65+ by people of working age: 1,000 ÷ 4,000 = 25 per 100, and 1,400 ÷ 3,500 = 40 per 100. The total hardly moved (5,000 to 4,900), but each 100 workers now stand behind 40 older people instead of 25. The share of older people in the whole population (20 to about 29 percent) is a different measure.']
      },
      rj: {
        0: ['ある町には、20〜64歳が4000人、65歳以上が1000人いる。10年後、20〜64歳は3500人、65歳以上は1400人になった。高齢者の扶養の比率はどう変わった？',
          '働く年の人100人あたり、25人から40人へ',
          ['100人あたり400人から250人へ', '人口の合計がほとんど変わらないので、同じまま', '100人あたり20人から約29人へ'],
          'この比率は、65歳以上の人を働く年の人でわる：1000÷4000＝100人あたり25人、1400÷3500＝100人あたり40人。合計はほとんど動かない（5000→4900）が、働き手100人が、25人でなく40人の年よりをささえることになる。人口全体にしめる年よりの割合（20％→約29％）は別のものさし。']
      },
      x: [['According to the UN’s World Population Prospects 2024, by about when will people aged 65 or older outnumber children under 18 worldwide?',
          'By the late 2070s, when people aged 65 or older will reach about 2.2 billion',
          ['They already did in 1990', 'By 2030', 'Never, according to the projections'],
          'The report’s key messages say that by the late 2070s the number of persons aged 65 and over will reach about 2.2 billion and surpass the number of children under 18. In countries whose populations have already peaked, the crossover comes sooner.'],
        ['For the countries whose populations have already peaked, what does World Population Prospects 2024 project for the share of people aged 65 or older between 2024 and 2054?',
          'It nearly doubles, from about 17 to about 33 percent, while the share under 20 falls from 21 to 14 percent',
          ['It falls by half as young people move in', 'It stays at about 17 percent', 'It rises to 90 percent'],
          'Chapter II of the report shows the age structure of these countries changing fast: one in three people would be 65 or older by 2054. The report notes that more deaths at very old ages will raise the demand for health and long-term care and the cost of public pensions.']],
      xj: [['国連の『世界人口推計2024』によると、世界で65歳以上の人が18歳未満の子どもより多くなるのは、およそいつ？',
          '2070年代の終わりごろ。65歳以上が約22億人になるとき',
          ['1990年にもうそうなった', '2030年までに', '予測ではそうならない'],
          '報告の「主なメッセージ」は、2070年代の終わりまでに65歳以上が約22億人に達し、18歳未満の子どもの数をこえると言う。人口がもうピークをすぎた国では、この逆転がもっと早く来る。'],
        ['人口がもうピークをすぎた国ぐにについて、『世界人口推計2024』は、2024年から2054年に65歳以上の割合がどうなると予測している？',
          'ほぼ倍になり、約17％から約33％へ。20歳未満の割合は21％から14％へ下がる',
          ['若い人が入ってきて半分になる', '約17％のまま', '90％に上がる'],
          '報告の第2章は、これらの国の年齢の形が速く変わることを示す：2054年には3人に1人が65歳以上。とても高い年での死がふえ、医療・介護の必要と公的年金の費用が上がることも書いている。']],
      f: { tm: 'Example: "The old-age dependency ratio counts people aged 65 and over for every 100 people of working age. If it rises from 30 to 50, each 100 workers support 50 older people instead of 30. In a pay-as-you-go system, contributions must rise by about two-thirds or pensions fall, unless more people work, productivity grows or the pension age rises."',
        tmj: '例：「高齢者の扶養の比率は、働く年の人100人あたりの65歳以上の人数。30から50になると、働き手100人が30人でなく50人の年よりをささえる。賦課方式なら、もっと多くの人が働く、生産性がのびる、支給開始の年が上がる、のどれかがなければ、保険料を約3分の2上げるか、年金を下げることになる。」',
        refs: ['D. Bloom, D. Canning and G. Fink (2010), Implications of Population Ageing for Economic Growth, Oxford Review of Economic Policy 26(4)', 'J. Vaupel (2010), Biodemography of Human Ageing, Nature 464(7288)', 'R. Lee and A. Mason, eds. (2011), Population Aging and the Generational Economy: A Global Perspective, Edward Elgar'] },
      ...RD(src(WPPR + ', "Key messages"', WPPJ + 'の「主なメッセージ」', WPP, 25,
          'Find the key message about persons aged 65 or older and children under 18: by when, and how many? What does the report advise countries whose populations have already peaked? Write two of those policies and say which would help pensions most.',
          '65歳以上の人と18歳未満の子どもについてのメッセージをさがす：いつまでに、何人？ 人口がもうピークをすぎた国に、報告は何をすすめている？ その政策を二つ書き、年金にいちばん役立つのはどれかを言う。'),
        src(WPPR + ', Chapter I "Awareness of population trends is critical for achieving a sustainable future"', WPPJ + 'の第1章「持続できる未来には人口の流れを知ることが欠かせない」', WPP, 27,
          'When is the world population likely to peak, and at about what size? How has the number of children per woman changed since 1990? Why does the report say that knowing these trends is critical for planning?',
          '世界の人口は、いつごろ、どれくらいでピークになりそう？ 女性一人あたりの子どもの数は1990年からどう変わった？ これらの流れを知ることが計画に欠かせないと、報告はなぜ言う？'),
        src(WPPR + ', Chapter II "Countries and areas with populations that have already peaked", including Box 2.3', WPPJ + 'の第2章「人口がもうピークをすぎた国と地域」（囲み2.3もふくむ）', WPP, 27,
          'How will the shares of people under 20 and aged 65 or older change in these countries between 2024 and 2054? Read Box 2.3: what is a "prospective" old-age dependency ratio, and why might it tell a different story from the usual one?',
          'これらの国で、20歳未満と65歳以上の割合は、2024年から2054年にどう変わる？ 囲み2.3を読む：「見こみの」高齢者扶養比率とは？ ふつうの比率とちがう話になるのはなぜ？'),
        tb('so', '13.1', 'Who Are the Elderly? Aging in Society', '13-1-who-are-the-elderly-aging-in-society', 27,
          'How does the section describe the "graying" of the population? Find one figure on life expectancy or on the number of older people, and explain what it means for the number of workers per retiree.',
          'この節は、人口の「高齢化」をどう説明している？ 平均寿命か年よりの数についての数字を一つさがし、それが引退者一人あたりの働き手の数にとって何を意味するかを説明する。'),
        qp('so', 13, 'sa', 'Answer two of the short-answer questions. In one answer, use the idea of the old-age dependency ratio.',
          '短く答える問いから二つに答える。一つの答えで、高齢者の扶養の比率の考えを使う。')),
      px: [['What is the old-age dependency ratio?', 'The number of people aged 65 and over for every 100 people of working age.', '65+ ÷ working age.'],
        ['If the ratio is 30, about how many people of working age are there for each older person? And if it is 50?', 'About 3.3 at a ratio of 30 (100 ÷ 30), and 2 at a ratio of 50.', 'Turn it upside down.'],
        ['Why is replacement fertility about 2.1 rather than exactly 2?', 'Some children die before they have children themselves, and slightly more boys than girls are born.', 'Not every child becomes a parent.'],
        ['For countries whose populations have already peaked, how does WPP 2024 project the share aged 65+ to change from 2024 to 2054?', 'From about 17 to about 33 percent, nearly doubling.', 'One in three.'],
        ['Besides cutting pensions, name three ways to ease the pressure of an aging population.', 'More people working (women, older workers), higher productivity, and immigration of working-age people.', 'Producers per consumer.'],
        ['Write a short paragraph: does an aging population also matter for a fully funded pension system? Why?', 'Example: "Yes. Savings are claims on future output. If there are fewer workers, less is produced, and many retirees selling assets at the same time can lower their prices. Funding spreads the burden differently, but it cannot escape the fact that future goods are made by future workers."', 'Who makes the goods retirees buy?']],
      pxj: [['高齢者の扶養の比率とは？', '働く年の人100人あたりの65歳以上の人数。', '65歳以上÷働く年。'],
        ['比率が30なら、年よりひとりに働く年の人はおよそ何人？ 50なら？', '30なら約3.3人（100÷30）、50なら2人。', 'ひっくり返す。'],
        ['人口が保たれる出生率は、なぜちょうど2ではなく約2.1？', '自分が子をもつ前に亡くなる子がいて、男の子が女の子よりわずかに多く生まれるから。', 'みんなが親になるわけではない。'],
        ['人口がもうピークをすぎた国で、『世界人口推計2024』は、65歳以上の割合が2024年から2054年にどう変わると予測する？', '約17％から約33％へ、ほぼ倍。', '3人に1人。'],
        ['年金を減らす以外に、高齢化の重さを軽くする方法を三つあげる。', '働く人をふやす（女性・年よりの働き手）、生産性を上げる、働く年の人の移民。', 'つくる人と使う人。'],
        ['短い段落で書く：完全な積立方式の年金にも、高齢化は関係ある？ なぜ？', '例：「ある。貯えは将来の生産物への請求権。働き手が減れば生産が減り、多くの引退者が同時に資産を売ると値段が下がりうる。積立は重さの分け方を変えるが、将来のものは将来の働き手がつくるという事実からはのがれられない。」', '引退者が買うものはだれがつくる？']]
    },
    las255u6: {
      w: ['In a defined benefit plan the pension is fixed by a formula, for example a share of final or average salary for each year worked. The employer or fund must find the money to pay it, so the employer carries the investment risk and the risk that members live long.',
        null,
        'A defined contribution account belongs to the worker and can move with her from job to job. In old defined benefit plans, people who changed jobs often lost much of their pension, because benefits built up mainly in the last years with one employer.',
        'As people lived longer and interest rates fell, the cost of a fixed lifetime promise grew and became hard to predict, and new accounting rules showed it on company balance sheets. Defined contribution fixes the company’s cost at a known share of salary.',
        'In a defined contribution plan people must decide whether to join, how much to save, how to invest, and how to turn the account into income. Many people find these choices hard, which is why defaults matter so much (Lecture 10).'],
      wj: ['確定給付では、年金は式で決まる。たとえば、働いた1年ごとに最後の給料か平均の給料の一定の割合。払うお金は雇う側や基金が用意するので、雇う側が投資の危険と、加入者が長生きする危険を負う。',
        null,
        '確定拠出の口座は働く人のもので、仕事をかえてもいっしょに動かせる。昔の確定給付では、給付がおもに一つの会社での最後の年月にふえるので、仕事をかえると年金の多くを失うことがよくあった。',
        '人がより長く生き、利子が下がると、一生続く決まった約束の費用は大きく、予測しにくくなった。新しい会計の決まりで、それが会社の貸借対照表にも出るようになった。確定拠出なら、会社の費用は給料の決まった割合に固定される。',
        '確定拠出では、入るか、いくら貯めるか、どう運用するか、口座をどう収入にかえるかを、本人が決めなければならない。多くの人にはむずかしい選択なので、はじめからの設定がとても大事になる（第10講）。'],
      r: {
        1: ['A company closes its pension plan that promised 1.5 percent of final salary for each year worked. Instead it pays 6 percent of each salary into an account in the worker’s name, invested in funds the worker chooses. If the markets fall just before Ken retires, or if he lives to 100, who bears the cost?',
          'Ken himself, because in defined contribution the investment and longevity risks move to the individual',
          ['The company, which must still pay the old promised pension', 'The government’s pension insurance, in every case', 'Nobody, because the account value is guaranteed'],
          'Under the old plan the company promised a pension and had to find the money whatever happened. Now it only promises the 6 percent contribution. What the account becomes, and whether it lasts as long as Ken does, is his risk, unless he buys an annuity.']
      },
      rj: {
        1: ['ある会社は、働いた1年ごとに最後の給料の1.5％を約束する年金をやめる。代わりに、給料の6％を働く人の名前の口座に入れ、本人がえらぶ投資信託で運用する。ケンの引退の直前に市場が下がったら、または100歳まで生きたら、その損はだれが負う？',
          'ケン本人。確定拠出では、投資と長生きの危険が個人にうつるから',
          ['会社。前に約束した年金をまだ払わねばならない', 'どんな場合も政府の年金保険', 'だれも負わない。口座の額は保証されているから'],
          '前の制度では、会社が年金を約束し、何があってもお金を用意しなければならなかった。今は6％の拠出だけを約束する。口座がいくらになるか、ケンが生きるあいだもつかは、終身年金を買わないかぎり、ケンの危険になる。']
      },
      x: [['Why did the closing of the Studebaker company’s pension plan in 1963 matter for pension law in the United States?',
          'Thousands of auto workers lost promised pensions, which helped lead to ERISA in 1974 and to the PBGC, which insures defined benefit pensions',
          ['It created the first 401(k) accounts', 'It proved that defined benefit plans can never fail', 'It ended Social Security for car workers'],
          'The PBGC’s history describes Studebaker as one of the most shocking cases of workers losing their retirement benefits. A defined benefit promise is only as good as the employer behind it; ERISA set funding rules and created government insurance for these promises.'],
        ['A 2019 Federal Reserve note by Sabelhaus and Henriques Volz studied the shift from traditional pensions to 401(k)-type accounts. What did it find about who holds retirement assets?',
          'Both kinds of plans are highly concentrated among the wealthiest families, and for most families Social Security is the main source of retirement wealth',
          ['Account-type plans are spread evenly across all families', 'The bottom half of families holds most retirement assets', 'Traditional pensions were held only by the poorest families'],
          'The top wealth quartile held about two-thirds of retirement plan assets in 1989, and its share rose by about 10 points by 2016; the bottom half held only about 7 percent, falling to about 4. The authors argue that counting Social Security is essential to understand retirement saving.']],
      xj: [['1963年のスチュードベーカー社の年金の打ち切りは、米国の年金の法律にとって、なぜ大事だった？',
          '何千人もの自動車の働き手が約束の年金を失い、1974年の ERISA と、確定給付の年金を保険する年金給付保証公社（PBGC）につながった',
          ['最初の401(k)の口座をつくった', '確定給付はけっして失敗しないと示した', '自動車の働き手の社会保障年金をなくした'],
          'PBGC の沿革は、スチュードベーカーを、働き手が老後の給付を失ったいちばん衝撃的な例の一つとして書く。確定給付の約束は、うしろの雇い主と同じくらいしか確かでない。ERISA は積立の決まりをつくり、この約束への政府の保険をつくった。'],
        ['2019年の米連邦準備制度のノート（サベルハウスとエンリケス・ヴォルツ）は、昔ながらの年金から401(k)型の口座へのうつりかわりを調べた。老後の資産をだれがもっているかについて、何が分かった？',
          'どちらの型も、いちばん豊かな家族に大きくかたよっている。多くの家族にとって、老後の富のおもなもとは社会保障年金',
          ['口座型は全家族に同じように広がっている', '下の半分の家族が老後の資産の大半をもつ', '昔ながらの年金は、いちばん貧しい家族だけがもっていた'],
          '富の上位4分の1は、1989年に退職制度の資産の約3分の2をもち、2016年までにその割合は約10ポイント上がった。下の半分は約7％しかなく、約4％に下がった。著者は、老後の貯蓄を分かるには社会保障年金を数えることが欠かせないと言う。']],
      f: { tm: 'Example: "It depends on the plan. In a defined benefit plan the pension is a promised amount from a formula, and the employer must find the money. In a defined contribution plan the pension is whatever my account becomes: it depends on what I and my employer pay in, the returns and the fees, and I carry the risk of bad markets and of a long life."',
        tmj: '例：「制度による。確定給付なら、年金は式で決まる約束の額で、雇う側がお金を用意する。確定拠出なら、年金はわたしの口座がなった額：わたしと雇う側が入れた額、運用の利回り、手数料しだいで、悪い市場と長い寿命の危険はわたしが負う。」',
        refs: ['L. Aaronson and J. Coronado (2005), Are Firms or Workers Behind the Shift Away from DB Pension Plans?, Federal Reserve Board, FEDS Working Paper 2005-17', 'Z. Bodie, A. Marcus and R. Merton (1988), Defined Benefit versus Defined Contribution Pension Plans: What Are the Real Trade-offs?, in Pensions in the U.S. Economy, University of Chicago Press', 'A. Munnell and A. Sundén (2004), Coming Up Short: The Challenge of 401(k) Plans, Brookings Institution Press'] },
      ...RD(src('J. Sabelhaus and A. Henriques Volz, "Are Disappearing Employer Pensions Contributing to Rising Wealth Inequality?", FEDS Notes, Board of Governors of the Federal Reserve System (2019, revised November 2019)', 'J・サベルハウス、A・エンリケス・ヴォルツ「企業年金が消えると富の格差が広がるか？」（米連邦準備制度理事会 FEDS ノート、2019年、11月に改訂）',
          'https://www.federalreserve.gov/econres/notes/feds-notes/are-disappearing-employer-pensions-contributing-to-rising-wealth-inequality-20190201.html', 30,
          'What happened to the share of workers covered by traditional pensions, and to the share of household wealth held in retirement plans? Which part of the wealth distribution lost share? Why do the authors say Social Security must be counted?',
          '昔ながらの年金に入っている働き手の割合と、家計の富のうち退職制度にある割合は、どうなった？ 富の分布のどの部分が割合を失った？ 著者は、なぜ社会保障年金を数えねばならないと言う？'),
        src('Pension Benefit Guaranty Corporation, "History of PBGC"', '米国の年金給付保証公社（PBGC）「PBGC の沿革」', 'https://www.pbgc.gov/about/who-we-are/pg/history-of-pbgc', 5,
          'What happened at Studebaker in 1963? What did ERISA (1974) create, and when did the PBGC pay its first pension check?',
          '1963年にスチュードベーカーで何があった？ ERISA（1974年）は何をつくり、PBGC が最初の年金の小切手を払ったのはいつ？'),
        tb('pf', '15.1', 'Risk and Return to an Individual Asset', '15-1-risk-and-return-to-an-individual-asset', 24,
          'How does the section measure risk? In a defined contribution plan, why does this risk land on the worker, and why does it matter most in the last years before retirement?',
          'この節は危険をどうはかる？ 確定拠出では、なぜこの危険が働く人にかかる？ 引退の前の最後の数年に、なぜいちばん大事になる？'),
        tb('cm', '6.7', 'Investments', '6-7-investments', 45,
          'Read the part on retirement savings plans. Choose one plan type and say whether it is defined benefit or defined contribution, who decides the investments, and who carries the risk. Then work one "payment to reach a financial goal" example.',
          '退職の貯蓄制度の所を読む。制度を一つえらび、確定給付か確定拠出か、運用をだれが決めるか、危険をだれが負うかを書く。そのあと「目標の額に届く払い」の例を一つ解く。'),
        qp('pf', 15, 'rq', 'Answer two of the review questions. In one answer, explain what diversification can and cannot do for a worker’s retirement account.',
          '復習の問いから二つに答える。一つの答えで、分散投資が働く人の退職口座のためにできることとできないことを説明する。')),
      px: [['In a defined benefit plan, what is fixed, and who carries the investment risk?', 'The pension, set by a formula (e.g. a share of salary per year worked); the employer or fund carries the investment and longevity risk.', 'Promised amount.'],
        ['In a defined contribution plan, what is fixed, and who carries the risk?', 'Only the contribution; the worker carries the investment and longevity risk.', 'Promised input.'],
        ['What happened at Studebaker in 1963, and what did it lead to?', 'The company ended its pension plan and thousands of workers lost promised benefits; it helped lead to ERISA (1974) and the PBGC.', 'Pension insurance.'],
        ['Give one strength and one weakness of defined contribution for a worker.', 'Strength: the account is hers and moves with her between jobs. Weakness: she bears the risk of bad markets, high fees and outliving the money, and must make hard choices.', 'Portable but risky.'],
        ['According to the 2019 Federal Reserve note, how much of retirement plan assets did the bottom half of families hold?', 'About 7 percent in 1989, falling to about 4 percent in 2016.', 'Very little.'],
        ['Write a short paragraph: a firm must choose between a defined benefit and a defined contribution plan for a young, mobile workforce. What would you advise, and why?', 'Example: "I would advise a defined contribution plan with a good default fund and an option to buy an annuity at retirement, because young workers change jobs often and the account moves with them. To reduce their risk, the default should become safer as retirement nears and fees should be low."', 'Who moves, who bears the risk?']],
      pxj: [['確定給付では何が決まっていて、投資の危険はだれが負う？', '年金が式で決まる（たとえば働いた1年ごとに給料の一定の割合）。雇う側や基金が投資と長生きの危険を負う。', '約束の額。'],
        ['確定拠出では何が決まっていて、危険はだれが負う？', '拠出だけ。働く人が投資と長生きの危険を負う。', '約束の入れる額。'],
        ['1963年にスチュードベーカーで何が起き、何につながった？', '会社が年金をやめ、何千人もが約束の給付を失った。1974年の ERISA と PBGC につながった。', '年金の保険。'],
        ['働く人にとっての確定拠出のよい点と弱い点を一つずつあげる。', 'よい点：口座は自分のもので、仕事をかえても動かせる。弱い点：悪い市場・高い手数料・お金より長生きする危険を負い、むずかしい選択をしなければならない。', '動かせるが危ない。'],
        ['2019年の米連邦準備制度のノートで、下の半分の家族は退職制度の資産のどれくらいをもっていた？', '1989年に約7％、2016年には約4％に下がった。', 'ほんの少し。'],
        ['短い段落で書く：若くて職をよくかえる人が多い会社が、確定給付か確定拠出かを選ぶ。何をすすめ、なぜ？', '例：「よいはじめの設定の投資信託と、引退時に終身年金を買える道のある確定拠出をすすめる。若い人はよく職をかえ、口座はいっしょに動くから。危険を減らすため、はじめの設定は引退が近づくほど安全にし、手数料は低くする。」', 'だれが動き、だれが危険を負う？']]
    },
    las255u7: {
      w: [null,
        'The OECD’s Pensions at a Glance 2025 reports that an average earner with a full career would receive, on average across OECD countries, a net pension of about 63 percent of net earnings from mandatory schemes. The figure varies widely, from far below half in some countries to near or above 100 percent in others.',
        'Most systems contain a basic or minimum pension, or a progressive benefit formula like the one in the US Social Security Act of 1935. These pay a larger share of past earnings to people who earned little, because their need for protection is greatest.',
        'Where voluntary or occupational plans are common, they add to the mandatory pension; counting them raises the OECD average to about 69 percent. The gain is large in countries with strong workplace plans and small where few people join.',
        'Official replacement rates are model calculations for a worker with a full, unbroken career. Real careers have gaps for unemployment, part-time work, illness or years of caring, and every gap lowers the pension, so actual rates are often lower, especially for women.'],
      wj: [null,
        'OECD の『図表で見る年金2025』によると、満期の経歴をもつ平均的な働き手は、OECD の国の平均で、義務の制度から手取りの稼ぎの約63％にあたる手取りの年金を受け取る。国によって大きくちがい、半分よりずっと下から、100％近くやそれ以上まである。',
        '多くの制度には、基礎年金や最低保障年金、または1935年の米国の社会保障法のような累進的な給付の式がある。これらは、かせぎの少なかった人に、前の稼ぎのより大きな割合を払う。守りがいちばん必要だから。',
        '任意の年金や職域の年金がよく使われる国では、それが義務の年金に上のせされる。それもふくめると OECD の平均は約69％に上がる。職場の年金が強い国では大きく、入る人が少ない国では小さい。',
        '公表の代替率は、とぎれのない満期の経歴をもつ働き手のモデル計算。実際の働き方には、失業・短時間の仕事・病気・世話の年月のとぎれがあり、そのたびに年金が下がる。だから実際の率は、とくに女性で低くなりがち。'],
      r: {
        0: ['Suppose Aya earned 4,000 a month in her last working years and now receives a pension of 2,400 a month. Her friend earned 2,000 and receives 1,500. Which statement is right?',
          'Aya’s replacement rate is 60 percent and her friend’s is 75 percent, so the friend’s pension replaces a larger share of past earnings',
          ['Aya’s replacement rate is higher, because her pension is larger', 'Both have the same replacement rate of 900', 'Replacement rates cannot be compared between people'],
          'A replacement rate is the pension as a share of earnings before retirement: 2,400 ÷ 4,000 = 60 percent and 1,500 ÷ 2,000 = 75 percent. A larger pension can still be a smaller share. Many systems deliberately give low earners higher rates.']
      },
      rj: {
        0: ['アヤは、働いた最後の年月に月4000かせぎ、今は月2400の年金を受け取る。友だちは2000かせぎ、1500を受け取る。正しいのはどれ？',
          'アヤの代替率は60％、友だちは75％。友だちの年金のほうが、前の稼ぎのより大きな割合をおきかえている',
          ['年金が大きいので、アヤの代替率のほうが高い', '二人とも代替率は900で同じ', '代替率は人どうしでくらべられない'],
          '代替率は、引退前の稼ぎにしめる年金の割合：2400÷4000＝60％、1500÷2000＝75％。大きな年金でも、割合は小さいことがある。多くの制度は、かせぎの少ない人の率をわざと高くしている。']
      },
      x: [['The EU’s 2024 Pension Adequacy Report uses "theoretical replacement rates" to look at future pensions. What do they measure?',
          'The first-year pension of a hypothetical worker with an assumed career, as a percentage of that worker’s earnings just before retirement',
          ['The average pension of all retirees divided by the size of the economy', 'The share of workers who retire before the pension age', 'The interest rate earned by pension funds'],
          'Box 4 of the report calls them model person simulations: for an assumed career length, earnings level and retirement age, they compare the pension in the first year with earnings the year before. They show how rules and reforms change income replacement, but real careers can differ a lot.'],
        ['Australia’s Retirement Income Review (2020) used a benchmark replacement rate of 65–75 percent of disposable working-life income, not 100 percent. Why can most retirees keep their living standard with less?',
          'Retirees usually have lower costs: the home is often paid off, children are raised, and they no longer need to save for retirement',
          ['Prices of goods fall to zero after age 65', 'Retirees are not allowed to spend more than they did at work', 'Pensions are always paid at 100 percent anyway'],
          'The review chose replacement rates over a fixed "budget standard" and argued that 65–75 percent lets most middle-income retirees keep their standard of living. It also noted that renters need a higher rate than home owners, and low earners need high rates to reach a minimum.']],
      xj: [['EU の『年金の十分さの報告2024』は、将来の年金を見るのに「理論上の代替率」を使う。何をはかっている？',
          '決めた経歴をもつ仮の働き手の、引退1年めの年金が、引退の直前の稼ぎの何％か',
          ['全引退者の平均の年金を経済の大きさでわったもの', '支給開始の年より前に引退する働き手の割合', '年金基金が得る利子の率'],
          '報告の囲み4は、それをモデルの人の計算と呼ぶ：決めた働く年数・稼ぎの水準・引退の年で、引退1年めの年金を、その前の年の稼ぎとくらべる。決まりや改革が収入のおきかえをどう変えるかが分かるが、実際の経歴は大きくちがうこともある。'],
        ['オーストラリアの『退職所得の見直し』（2020年）は、目安の代替率を100％でなく、働く年月の手取りの65〜75％とした。なぜ多くの引退者は、それより少なくても暮らしの水準を保てる？',
          'ふつう引退者は費用が少ないから：家のローンはすみ、子育ては終わり、老後のために貯める必要もない',
          ['65歳をすぎるともののねだんがゼロになる', '引退者は働いていたときより多く使ってはいけない', 'どうせ年金はいつも100％払われる'],
          '見直しは、決まった「家計の基準額」より代替率をえらび、65〜75％なら多くの中所得の引退者が暮らしの水準を保てると論じた。借家の人は持ち家の人より高い率がいり、かせぎの少ない人は最低に届くのに高い率がいることも書いている。']],
      f: { tm: 'Example: "It depends on the country. Across the OECD, a full-career average earner gets about 63 percent of net earnings from mandatory pensions, and around 69 percent with voluntary plans. In some countries it is under 40 percent, in others near 100. Low earners usually get a higher rate, and people with gaps in their careers get less than the official figure."',
        tmj: '例：「国による。OECD の平均では、満期の平均的な働き手は義務の年金で手取りの稼ぎの約63％、任意の年金をふくめると約69％を受け取る。40％より下の国も、100％近い国もある。かせぎの少ない人はふつう率が高く、働き方にとぎれのある人は公表の数字より少ない。」',
        refs: ['M. Hurd and S. Rohwedder (2008), Alternative Measures of Replacement Rates, Michigan Retirement Research Center Working Paper', 'J. Scholz, A. Seshadri and S. Khitatrakun (2006), Are Americans Saving "Optimally" for Retirement?, Journal of Political Economy 114(4)', 'F. Modigliani (1986), Life Cycle, Individual Thrift, and the Wealth of Nations, Science 234(4777)'] },
      ...RD(src(PARR + ', "Key conclusions" and, in the Introduction, "The concept of pension adequacy"', PARJ + 'の「主な結論」と、序章の「年金の十分さという考え」', PAR, 18,
          'What three dimensions of pension adequacy does the report use? Write them with one example each. Then write two key conclusions about the future adequacy of pensions in the EU.',
          '報告は、年金の十分さの三つの面として何を使う？ それぞれ一つずつ例をつけて書く。そのあと、EU の年金の将来の十分さについての主な結論を二つ書く。'),
        src(PARR + ', section 1.3.2 "Pensions as income replacement" and section 3.1 "Theoretical replacement rates and pensions in the future" (with Box 4)', PARJ + 'の1.3.2節「収入をおきかえる年金」と3.1節「理論上の代替率と将来の年金」（囲み4もふくむ）', PAR, 32,
          'How does the report compare the incomes of older and younger people today? What exactly is a theoretical replacement rate, and why does the report warn that results are only "weakly comparable across countries"? How are future replacement rates expected to change, and why?',
          '報告は、今の年よりと若い人の収入をどうくらべている？ 理論上の代替率とは正確には何？ 結果が「国のあいだでは弱くしかくらべられない」と報告が注意するのはなぜ？ 将来の代替率はどう変わると見こまれ、なぜ？'),
        src(RIRR + ', from "Maintaining living standards in retirement" to "Maintaining the SG rate"', RIRJ + 'の「引退後の暮らしの水準を保つ」から「Maintaining the SG rate」の前まで', RIR, 13,
          'Why does the review prefer replacement rates to a budget standard? What benchmark does it use? Why do renters need a higher replacement rate than home owners?',
          '見直しは、なぜ家計の基準額より代替率をえらぶ？ どんな目安を使う？ 借家の人は、なぜ持ち家の人より高い代替率がいる？'),
        tb('cm', '6.1', 'Understanding Percent', '6-1-understanding-percent', 20,
          'Use the section’s methods to find: a pension of 1,800 on earnings of 3,000 as a percent; the pension that gives a 65 percent rate on earnings of 2,600; and the earnings for which a pension of 1,400 is a 70 percent rate.',
          'この節のやり方で求める：稼ぎ3000に対する年金1800は何％？ 稼ぎ2600で代替率65％になる年金は？ 年金1400が70％にあたる稼ぎは？'),
        qp('cm', 6, 'cv', 'Do five of the chapter review exercises on percent and interest. Mark any you got wrong and redo them.',
          '章のまとめの練習から、百分率と利子のものを五つ解く。まちがえたものに印をつけ、やり直す。')),
      px: [['What is a replacement rate?', 'The pension as a share of what you earned before retirement.', 'Pension ÷ earlier earnings.'],
        ['Someone earned 3,000 a month and gets a pension of 1,950. What is the replacement rate?', '1,950 ÷ 3,000 = 65 percent.', 'Divide.'],
        ['Why are replacement rates usually higher for low earners?', 'Basic or minimum pensions and progressive formulas pay a larger share of past earnings to those who earned little.', 'Protection at the bottom.'],
        ['What are the three dimensions of adequacy in the EU’s 2024 report?', 'Poverty protection, income maintenance, and pension (retirement) duration.', 'Poverty, income, time.'],
        ['Why do real replacement rates often fall below the official figures?', 'Official rates assume a full, unbroken career; real careers have gaps for unemployment, part-time work, illness or caring.', 'Model vs. real.'],
        ['Write a short paragraph: is a 100 percent replacement rate a sensible goal? Why or why not?', 'Example: "Usually not. Retirees no longer pay work costs or save for retirement and often own their home, so about 65–75 percent of working income can keep the same living standard. A 100 percent target would require very high contributions while working. For low earners and renters, though, a rate near 100 percent may be needed to avoid poverty."', 'Costs change in retirement.']],
      pxj: [['代替率とは？', '引退前の稼ぎにしめる年金の割合。', '年金÷前の稼ぎ。'],
        ['月3000かせいだ人の年金が1950。代替率は？', '1950÷3000＝65％。', 'わる。'],
        ['かせぎの少ない人の代替率が高くなりがちなのはなぜ？', '基礎年金・最低保障や累進的な式が、かせぎの少なかった人に前の稼ぎのより大きな割合を払うから。', '下を守る。'],
        ['EU の2024年の報告の、十分さの三つの面は？', '貧困を防ぐこと、収入を保つこと、年金（引退）の期間。', '貧困・収入・時間。'],
        ['実際の代替率が公表の数字より低くなりがちなのはなぜ？', '公表の率はとぎれのない満期の経歴を前提にするが、実際には失業・短時間の仕事・病気・世話のとぎれがあるから。', 'モデルと現実。'],
        ['短い段落で書く：代替率100％は、よい目標？ なぜ？', '例：「ふつうはそうではない。引退者は仕事の費用も老後のための貯金もいらず、家を持っていることも多いので、働く年月の収入の約65〜75％で同じ暮らしを保てる。100％をめざすと、働くあいだにとても高い保険料がいる。ただし、かせぎの少ない人や借家の人には、貧困を防ぐために100％近くが必要なこともある。」', '引退で費用が変わる。']]
    },
    las255u8: {
      w: ['The index, now published as the Marsh CFA Institute Global Pension Index, scores each system on adequacy (how much retirees get, weight 40 percent), sustainability (whether it can keep paying, 35 percent) and integrity (how well it is governed and regulated, 25 percent).',
        'The Netherlands ranked first in the 2025 index. It combines a flat state pension for everyone with occupational funds that almost all employees join, large assets set aside in advance and strong rules, so it scores well on all three sub-indices at once.',
        'Systems at the top share wide coverage, real savings built up in advance, and strong governance and regulation. They do not share one model: some lean on large workplace funds, others on public schemes with buffers.',
        null,
        'An overall score depends on which indicators are chosen and how they are weighted, and those choices are made by the index makers. A single number hides trade-offs, for example between paying generously now and keeping the system safe for later generations.'],
      wj: ['この指数は、今は Marsh CFA Institute 世界年金指数として出され、各国の制度を、十分さ（引退者がどれだけ受け取るか、重み40％）、持続性（払い続けられるか、35％）、信頼性（運営と規制がしっかりしているか、25％）で点数にする。',
        'オランダは2025年の指数で1位。全員への一律の国の年金と、ほとんどすべての雇われた人が入る職域の基金、前もって積み立てた大きな資産、強い決まりを組み合わせ、三つの面すべてで同時に高い点をとる。',
        '上位の制度に共通するのは、広く人をおおうこと、前もって本当に積み立てた貯え、しっかりした運営と規制。一つの型を共有するのではなく、大きな職場の基金にたよる国も、緩衝基金をもつ公的制度にたよる国もある。',
        null,
        '全体の点数は、どの指標をえらび、どう重みをつけるかで決まり、それは指数をつくる側が決める。一つの数字は、たとえば今気前よく払うことと、あとの世代のために制度を安全に保つことのあいだのトレードオフをかくす。'],
      r: {
        3: ['Imagine two countries whose pensions are equally generous today. In Country A the pension age rises with life expectancy and large funds are set aside; in Country B the population ages fast, nothing is saved and public debt is high. On which sub-index of a global pension index will A clearly beat B?',
          'Sustainability: whether the system can keep paying as the population ages',
          ['Adequacy: how much retirees receive today', 'Integrity: how well the system is regulated and run', 'None, because today’s pensions are equal'],
          'Adequacy looks at what retirees get now, so A and B tie there. Sustainability asks whether the promises can be kept: a pension age linked to life expectancy and assets saved in advance make A’s system more robust to aging, while B’s depends on future taxpayers who will be fewer.']
      },
      rj: {
        3: ['今の年金が同じくらい気前のよい二つの国がある。A国は寿命とともに支給開始の年が上がり、大きな基金を積み立てている。B国は高齢化が速く、何も積み立てず、政府の借金も多い。世界の年金指数のどの面で、A国ははっきりB国に勝つ？',
          '持続性：高齢化しても払い続けられるか',
          ['十分さ：今の引退者がどれだけ受け取るか', '信頼性：制度がどれだけしっかり規制・運営されているか', 'どれもない。今の年金が同じだから'],
          '十分さは今受け取る額を見るので、AとBは引き分け。持続性は約束を守れるかを問う：寿命と結びついた支給開始の年と前もっての積立で、A国の制度は高齢化に強い。B国は、数が減る将来の納税者にたよる。']
      },
      x: [['The 2026 edition of the global pension index weights adequacy 40 percent, sustainability 35 percent and integrity 25 percent, and a different system leads each sub-index (for example Kuwait for adequacy and Denmark for sustainability). What lesson does this teach about rankings?',
          'An overall rank depends on chosen weights and hides trade-offs between paying well now and keeping the system safe later',
          ['The country with the highest pensions is always the best', 'Rankings are random and contain no information', 'Sustainability does not matter for pensions'],
          'Each sub-index answers a different question: how much do you get, can it last, can it be trusted. A system can pay generously today and still be fragile. Changing the weights could change the order, so a reader should look at the parts, not just the total.'],
        ['Australia’s Retirement Income Review (2020) described a "major misunderstanding" among Australians about retirement income. What was it?',
          'Thinking that retirement income means only the returns from investing superannuation, rather than also drawing down the balance to live on',
          ['Thinking that the Age Pension is paid only to the rich', 'Thinking that superannuation is a kind of tax', 'Thinking that retirement begins at age 50'],
          'The review found many retirees try to live only on investment earnings and leave their savings untouched, so they live more frugally than they need to and often die with large balances. A pension system’s design and people’s understanding of it both shape outcomes.']],
      xj: [['世界年金指数の2026年版は、十分さ40％・持続性35％・信頼性25％の重みをつけ、それぞれの面で1位の制度がちがう（たとえば十分さはクウェート、持続性はデンマーク）。順位について何が分かる？',
          '全体の順位はえらんだ重みしだいで、今よく払うことと、あとまで安全に保つことのトレードオフをかくす',
          ['年金がいちばん高い国がいつもいちばんよい', '順位はでたらめで何の情報もない', '年金に持続性は関係ない'],
          'それぞれの面はちがう問いに答える：いくらもらえるか、続くか、信頼できるか。今気前よく払っても、もろい制度はありうる。重みをかえれば順番もかわりうるので、合計だけでなく中身を見るべき。'],
        ['オーストラリアの『退職所得の見直し』（2020年）は、退職所得についての「大きな誤解」を書いた。それは何？',
          '退職所得とは退職積立の運用益だけのことで、残高を取りくずして暮らすことはふくまないと思いこむこと',
          ['エイジ・ペンションはお金持ちだけに払われると思うこと', '退職積立は税の一種だと思うこと', '引退は50歳で始まると思うこと'],
          '見直しは、多くの引退者が運用益だけで暮らそうとして貯えに手をつけず、必要以上に切りつめ、大きな残高をのこして亡くなることが多いと分かった。制度のつくりと、人びとの理解の両方が、結果を形づくる。']],
      f: { tm: 'Example: "There is no single best system, because "best" mixes several questions: how much retirees get, whether the system can keep paying as people age, and whether it is well run. Indexes add these up with weights they choose. Countries near the top, like the Netherlands or Denmark, combine a basic floor, wide coverage and money set aside in advance, but they reached it by different routes."',
        tmj: '例：「ただ一つのいちばんの制度はない。「いちばん」は、引退者がいくらもらうか、高齢化しても払い続けられるか、よく運営されているか、というちがう問いをまぜているから。指数はそれを自分でえらんだ重みで足し合わせる。オランダやデンマークのような上位の国は、基礎の床・広いおおい・前もっての積立を組み合わせているが、そこへの道すじはちがう。」',
        refs: ['G. Esping-Andersen (1990), The Three Worlds of Welfare Capitalism, Polity Press', 'N. Barr and P. Diamond (2009), Reforming Pensions: Principles, Analytical Errors and Policy Directions, International Social Security Review 62(2)', 'OECD (2025), Pensions at a Glance 2025: OECD and G20 Indicators, OECD Publishing'] },
      ...RD(src('Marsh and CFA Institute, Global Pension Index (latest edition, the summary page)', 'Marsh・CFA 協会「世界年金指数」（最新版のまとめのページ）', 'https://www.mercer.com/en-us/insights/investments/market-outlook-and-trends/mercer-cfa-global-pension-index/', 10,
          'What three sub-indices does the index use, and with what weights? Which systems led each sub-index in the latest edition? Why might a country rank high on one and low on another?',
          '指数はどんな三つの面を、どんな重みで使う？ 最新版で、それぞれの面の上位はどの制度？ ある国が一つの面で高く、別の面で低くなるのはなぜ？'),
        src(RIRR + ', "Key observations"', RIRJ + 'の「主な所見」', RIR, 15,
          'Which four elements of an objective does the review suggest? Copy the "major misunderstanding". About what share of people aged 65 and over received the Age Pension or other pensions in 2019?',
          '見直しは、目的の四つの要素として何をすすめる？「大きな誤解」の文を書きうつす。2019年に65歳以上の人のおよそ何割がエイジ・ペンションなどの年金を受け取っていた？'),
        src(RIRR + ', "Overview and summary" and "The changing nature of retirement"', RIRJ + 'の「概要とまとめ」と「引退の形の変化」', RIR, 16,
          'How is retirement changing in Australia: when people retire, how long retirement lasts, and what assets they bring into it? Which of these changes would also be true in your own country?',
          'オーストラリアの引退はどう変わっている？ いつ引退するか、引退がどれくらい続くか、どんな資産をもって入るか。そのうち、あなたの国にもあてはまる変化はどれ？'),
        src(ORAR + ', Chapter 1 "Results of the Pension System in Brief"', ORAJ + 'の第1章「年金制度の結果のあらまし」', ORA, 12,
          'Take Sweden as a case. What does the chapter say about the financial position of the system in 2020? What is the balance ratio, and why was the system not in a balancing period? Which sub-index of the global index would this help most?',
          'スウェーデンを例にする。この章は、2020年の制度のお金の状態について何と言う？ 均衡比率とは？ なぜ均衡の調整の期間に入らなかった？ 世界の指数のどの面にいちばん役立つ？'),
        tb('so', '13.4', 'Theoretical Perspectives on Aging', '13-4-theoretical-perspectives-on-aging', 16,
          'Choose two theories of aging from the section. How would each explain why countries treat older people, and pensions, so differently?',
          'この節の老いの理論から二つえらぶ。それぞれは、国によって年よりと年金の扱いがこれほどちがうわけを、どう説明する？'),
        qp('so', 13, 'sq', 'Do the section quiz. For two questions you got wrong or found hard, write why the correct answer is right.',
          '節の小テストをする。まちがえたか、むずかしかった問い二つについて、正しい答えがなぜ正しいかを書く。')),
      px: [['Which three things does the global pension index score, and with what weights?', 'Adequacy (40 percent), sustainability (35 percent) and integrity (25 percent).', 'Get, last, trust.'],
        ['What do the top-ranked pension systems have in common?', 'Wide coverage, real savings set aside in advance, and strong governance and regulation.', 'Not one model.'],
        ['What does the sustainability sub-index measure?', 'Whether the system can keep paying as the population ages: demography, funding, debt, pension age and so on.', 'Can it last?'],
        ['Which four elements of an objective did Australia’s 2020 review suggest?', 'Adequacy, equity, sustainability and cohesion.', 'Four words.'],
        ['Why do rankings have limits?', 'A single score hides trade-offs, and the weights and indicators are chosen by the index makers.', 'Who chose the weights?'],
        ['Write a short paragraph: a minister says, "Our country is 30th in the pension index, so our system is bad." How would you answer?', 'Example: "First look at the sub-indices. We might score low on adequacy but high on sustainability, or the reverse, and the weights are a choice. Then ask which part matters most for our people, for example poverty among older women, and compare that with countries like ours, not only with the top."', 'Look inside the total.']],
      pxj: [['世界年金指数は何を点数にし、重みは？', '十分さ（40％）、持続性（35％）、信頼性（25％）。', 'もらう・続く・信じる。'],
        ['上位の年金制度に共通するものは？', '広いおおい、前もって本当に積み立てた貯え、しっかりした運営と規制。', '一つの型ではない。'],
        ['持続性の面は何をはかる？', '高齢化しても払い続けられるか：人口、積立、借金、支給開始の年など。', '続くか？'],
        ['オーストラリアの2020年の見直しがすすめた、目的の四つの要素は？', '十分さ、公平さ、持続性、まとまり（一貫性）。', '四つの言葉。'],
        ['順位に限界があるのはなぜ？', '一つの点数はトレードオフをかくし、重みと指標は指数をつくる側がえらぶから。', 'だれが重みを決めた？'],
        ['短い段落で書く：大臣が「わが国は年金指数で30位、だから制度が悪い」と言った。どう答える？', '例：「まず面ごとの点を見る。十分さは低く持続性は高い、またはその逆かもしれないし、重みは一つの選択にすぎない。次に、たとえば年よりの女性の貧困のように、わが国の人にとって何がいちばん大事かを問い、上位の国だけでなく、にた国とくらべる。」', '合計の中を見る。']]
    },
    las255u9: {
      w: ['A pension fund pays out over decades and its members retire at different times, so it rarely has to sell in a crash. It can therefore hold shares, which swing a lot from year to year but have grown more than bonds or deposits over long periods.',
        'At 5 percent a year, 1 becomes 1.05^40 ≈ 7.0 after 40 years; with a 1 percent fee the growth is 4 percent and 1 becomes 1.04^40 ≈ 4.8. A fee that looks small each year removes about a third of the final savings, which is why low-cost funds matter so much for pensions.',
        'Canada’s main public pension fund is run by a professional board at arm’s length from governments, with a mandate to act only in members’ interests. This shields investment decisions from pressure to favour local projects or to please voters before an election.',
        'Selling after prices have fallen turns a temporary paper loss into a permanent one and usually misses the recovery that follows. Long-term savers lose most not from crashes themselves but from leaving the market at the bottom.',
        null],
      wj: ['年金基金は何十年もかけて払い、加入者の引退の時期もばらばら。暴落のときに売らなければならないことはめったにない。だから、年ごとの上下は大きいが、長い目では債券や預金より大きくのびてきた株をもてる。',
        '年5％だと、40年で1は1.05^40≈7.0になる。手数料1％なら伸びは4％で、1は1.04^40≈4.8。毎年は小さく見える手数料が、最後の貯えの約3分の1をけずる。だから年金には費用の低い投資信託がとても大事。',
        'カナダのおもな公的年金の基金は、政府から距離をおいた専門の理事会が運営し、加入者の利益のためだけに動く役目をもつ。地元の事業をひいきしたり、選挙の前に有権者を喜ばせたりする圧力から、投資の判断を守る。',
        '値下がりのあとに売ると、一時の紙の上の損が、ほんとうの損に固まり、たいていそのあとの回復をのがす。長く貯める人がいちばん失うのは、暴落そのものより、底で市場から出てしまうこと。',
        null],
      r: {
        4: ['Your workplace pension plan offers two options. Fund A holds shares only of the company you work for. Fund B holds small amounts of thousands of companies in many countries, plus some bonds. Using the idea of diversification, which is safer for your pension, and why?',
          'Fund B, because no single failure is fatal, whereas with Fund A one company’s collapse could cost you both your job and your savings',
          ['Fund A, because you know your own employer best', 'Both are equally risky, because all shares always move together', 'Fund A, because owning one company removes market risk'],
          'Diversification spreads money across many companies, countries and kinds of assets so that the failure of one cannot ruin the whole. Holding your employer’s shares does the opposite: your wage and your savings depend on the same firm, as many workers learned when large companies failed.']
      },
      rj: {
        4: ['職場の年金に二つの選択肢がある。投資信託Aは、あなたが働く会社の株だけをもつ。投資信託Bは、多くの国の何千もの会社の株を少しずつと、いくらかの債券をもつ。分散の考えで、年金にとってどちらが安全？ なぜ？',
          'B。一つがだめになっても全体は死なない。Aでは、一つの会社がつぶれると、仕事と貯えを両方失いうる',
          ['A。自分の会社をいちばんよく知っているから', 'どちらも同じ。株はいつもいっしょに動くから', 'A。一つの会社をもつと市場の危険がなくなるから'],
          '分散は、お金を多くの会社・国・資産の種類に広げ、一つの失敗で全体がだめにならないようにする。自分の会社の株をもつのは、その反対：給料と貯えが同じ会社にかかる。大きな会社がつぶれたとき、多くの働き手がそれを思い知った。']
      },
      x: [['In his 2013 letter to shareholders, Warren Buffett described the instructions in his will for money to be held for his wife. What did he advise the trustee to do?',
          'Put 10 percent in short-term government bonds and 90 percent in a very low-cost S&P 500 index fund',
          ['Pick a few stocks that are likely to rise fast', 'Keep all the money in cash', 'Buy only farms and office buildings'],
          'Buffett argued that non-professional investors should not try to pick winners but should own a broad cross-section of businesses at low cost and hold it, and that this would beat most investors who pay high fees to managers. That is the same logic most pension funds use for their core holdings.'],
        ['Buffett bought a Nebraska farm in 1986 and wrote that he has never seen a price quotation for it. What lesson does he draw for investors in shares?',
          'Judge an investment by what it will produce over the years, and treat wild daily prices as an opportunity, not a reason to panic',
          ['Sell whenever the price falls', 'Only buy assets that have a price every minute', 'Avoid every investment that has no guaranteed return'],
          'He valued the farm by its likely yield and never needed to sell. With shares, a "moody fellow" shouting prices every day can only help a patient owner, who can buy when prices are absurdly low and ignore them otherwise. The danger is letting other people’s mood drive your own decisions.']],
      xj: [['2013年の株主への手紙で、ウォーレン・バフェットは、妻のためにのこすお金について遺言の指示を書いた。管財人に何をすすめた？',
          '10％を短期の国債に、90％をとても費用の低い S&P500 のインデックス・ファンドに入れる',
          ['すぐ上がりそうな株をいくつかえらぶ', '全部を現金でもつ', '農地とオフィスビルだけを買う'],
          'バフェットは、専門家でない投資家は勝ち組をえらぼうとせず、多くの会社のはばひろい組み合わせを低い費用でもち続けるべきで、そうすれば運用者に高い手数料を払う多くの投資家に勝つと論じた。多くの年金基金が中心の資産に使うのと同じ考え。'],
        ['バフェットは1986年にネブラスカの農場を買い、その値段の表示を見たことがないと書いた。株の投資家に、どんな教えを引き出している？',
          '投資は、これから何年で何を生むかで判断し、毎日の値段の大ゆれは、あわてる理由でなく機会として扱う',
          ['値段が下がったらいつも売る', '毎分値段がつく資産だけを買う', '利回りの保証がない投資はすべてさける'],
          '彼は農場を、見こみの収穫で評価し、売る必要もなかった。株では、毎日値段をさけぶ「気分屋」は、がまん強い持ち主を助けるだけ：ばかげて安ければ買い、そうでなければ無視できる。危ないのは、他人の気分に自分の判断を動かされること。']],
      f: { tm: 'Example: "A pension fund should invest for decades, not months: hold a broad, diversified mix of shares and bonds across many countries, keep costs low, rebalance instead of reacting to crashes, and be governed by a professional board at arm’s length from politics, acting only for members. It should also decide openly whether ethical rules, like Norway’s exclusions, are part of its mandate."',
        tmj: '例：「年金基金は、月単位でなく何十年の単位で運用すべき：多くの国の株と債券をはばひろく分散してもち、費用を低くし、暴落にあわてず割合をもどし、政治から距離をおいた専門の理事会が加入者のためだけに運営する。ノルウェーの除外のような倫理の決まりを役目に入れるかも、はっきり決めるべき。」',
        refs: ['H. Markowitz (1952), Portfolio Selection, Journal of Finance 7(1)', 'E. Fama and K. French (2010), Luck versus Skill in the Cross-Section of Mutual Fund Returns, Journal of Finance 65(5)', 'B. Barber and T. Odean (2000), Trading Is Hazardous to Your Wealth: The Common Stock Investment Performance of Individual Investors, Journal of Finance 55(2)'] },
      ...RD(src('W. Buffett, Berkshire Hathaway Inc. 2013 Letter to Shareholders, "Some Thoughts About Investing" (pp. 17–20)', 'W・バフェット「バークシャー・ハサウェイ 2013年の株主への手紙」の「投資についての考え」（17〜20ページ）', 'https://www.berkshirehathaway.com/letters/2013ltr.pdf', 20,
          'What did Buffett look at when he bought the farm and the New York property? Copy his advice to the trustee. What does he say about fees and about watching prices? Which of his points would you give a pension fund?',
          '農場とニューヨークの建物を買うとき、バフェットは何を見た？ 管財人への助言を書きうつす。手数料と、値段を見続けることについて何と言う？ 彼の言うことのうち、年金基金にすすめるものはどれ？'),
        src('Norges Bank Investment Management, "About the fund" (Government Pension Fund Global)', 'ノルウェー中央銀行投資管理部（NBIM）「基金について」（政府年金基金グローバル）', 'https://www.nbim.no/en/the-fund/about-the-fund/', 6,
          'Where does the fund’s money come from? About what share of the world’s listed shares does it own? What rule limits how much the government may spend from it each year, and why?',
          '基金のお金はどこから来た？ 世界の上場株のおよそ何％をもつ？ 政府が毎年使える額を、どんな決まりがおさえる？ なぜ？'),
        src('Norges Bank Investment Management, "Ethical exclusions" (introduction and the overview of excluded companies)', 'NBIM「倫理上の除外」（はじめの説明と除外した会社の一覧）', 'https://www.nbim.no/en/responsible-investment/ethical-exclusions/', 8,
          'Who recommends excluding a company, and for what kinds of reasons (look at the categories in the list)? What does the page say about the temporary guidelines? Should a pension fund invest only for returns, or also by ethical rules? Give one argument each way.',
          'だれが会社の除外をすすめ、どんな理由で（一覧の分類を見る）？ 一時的な指針について、ページは何と言う？ 年金基金は利回りだけで運用すべき？ 倫理の決まりも使うべき？ それぞれの側の理由を一つずつ書く。'),
        tb('pf', '15.2', 'Risk and Return to Multiple Assets', '15-2-risk-and-return-to-multiple-assets', 11,
          'Why does holding several assets reduce risk? What role does correlation play? Explain in one sentence why a pension fund diversifies across countries.',
          'いくつもの資産をもつと、なぜ危険が減る？ 相関はどんな役わりをする？ 年金基金が国をまたいで分散するわけを一文で説明する。'),
        tb('cm', '6.4', 'Compound Interest', '6-4-compound-interest', 33,
          'Using the future value formula, find what 1,000 becomes after 40 years at 5 percent and at 4 percent a year. How much of the difference is caused by a 1 percentage point fee?',
          '将来の価値の式で、1000が年5％と年4％で40年後にいくらになるかを求める。その差のうち、1ポイントの手数料のせいはいくら？'),
        qp('cm', 6, 'cx', 'Do the chapter test questions on interest and investments. For each one you miss, write which formula you should have used.',
          '章のテストから、利子と投資の問いを解く。まちがえたものには、使うべきだった式を書く。')),
      px: [['Why can a pension fund hold a large share of its money in shares?', 'It pays out over decades, so it can ride out short-term swings instead of selling in a crash.', 'Long horizon.'],
        ['At 5 percent a year, about what does 1 become after 40 years? With a 1 percent yearly fee?', 'About 7.0 without the fee and about 4.8 with it, roughly a third less.', '1.05^40 vs 1.04^40.'],
        ['What does diversification mean?', 'Spreading money across many companies, countries and kinds of assets, so that no single failure is fatal.', 'Don’t put everything in one basket.'],
        ['What did Buffett advise the trustee of his estate?', '10 percent in short-term government bonds and 90 percent in a very low-cost S&P 500 index fund.', '90/10.'],
        ['About what share of the world’s listed shares does Norway’s fund own, and how much may the government spend each year?', 'Almost 1.5 percent of all listed shares; on average the government may spend only about the expected real return of the fund.', 'Spend the return, not the fund.'],
        ['Write a short paragraph: markets fall 30 percent five years before you retire. What should you do with your pension savings, and why?', 'Example: "I should not sell in panic, because that would make the loss permanent. I should keep contributing, since I buy more cheaply now, and check that my mix becomes gradually safer as retirement nears, so that a fall close to retirement hurts less. If I need income soon, I can take it from the safer part."', 'Don’t sell at the bottom.']],
      pxj: [['年金基金は、なぜお金の大きな部分を株でもてる？', '何十年もかけて払うので、暴落で売らずに、短い上下を乗りこえられるから。', '長い時間。'],
        ['年5％で、1は40年後におよそいくら？ 毎年1％の手数料があると？', '手数料なしで約7.0、ありで約4.8。約3分の1少ない。', '1.05^40 と 1.04^40。'],
        ['分散とは？', 'お金を多くの会社・国・資産の種類に広げ、一つの失敗で全体がだめにならないようにすること。', '一つのかごに全部入れない。'],
        ['バフェットは遺産の管財人に何をすすめた？', '10％を短期の国債、90％をとても費用の低い S&P500 のインデックス・ファンドに。', '90対10。'],
        ['ノルウェーの基金は、世界の上場株のおよそ何％をもち、政府は毎年どれだけ使える？', '上場株全体の約1.5％。政府は平均して、基金の見こみの実質の利回りの分だけ使える。', '基金でなく利回りを使う。'],
        ['短い段落で書く：引退の5年前に、市場が30％下がった。年金の貯えをどうする？ なぜ？', '例：「あわてて売らない。売ると損が固まるから。今は安く買えるので積み立てを続け、引退が近づくにつれ組み合わせが少しずつ安全になっているかを確かめる。そうすれば引退の直前の下げの害が小さい。すぐ収入がいるなら、安全な部分から取りくずす。」', '底で売らない。']]
    },
    las255u10: {
      w: ['Present bias means feeling today’s pleasure as much larger than a benefit in the future, so people plan to save "next month" and keep putting it off. Irving Fisher already listed "shortsightedness" and "a weak will" among the causes that make people prefer present income.',
        'Brigitte Madrian and Dennis Shea (2001) studied a company that switched new employees to automatic enrolment: they were in the plan unless they chose to leave. Participation among new hires jumped from about 37 to 86 percent, although many stayed at the default rate and fund.',
        'In Save More Tomorrow (Richard Thaler and Shlomo Benartzi, 2004), workers agree now to raise their saving rate when future pay rises arrive. Because take-home pay never falls, present bias and the pain of a visible cut are avoided, and saving rates rose sharply over a few years.',
        null,
        'The United Kingdom began automatic enrolment into workplace pensions in October 2012, starting with the largest employers. By 2023, 88 percent of eligible employees in Great Britain were participating in a workplace pension.'],
      wj: ['今をおもく見るかたよりとは、今の楽しみを、将来の得よりずっと大きく感じること。だから人は「来月から」貯めようと計画し、先のばしし続ける。アーヴィング・フィッシャーも、人が今の収入を好む原因に「近視眼」と「弱い意志」をあげていた。',
        'ブリジット・マドリアンとデニス・シェイ（2001年）は、新しく入った人を自動加入にした会社を調べた：やめると選ばないかぎり制度に入っている。新人の加入は約37％から86％にはね上がった。ただし、多くの人ははじめの設定の率と投資信託のままだった。',
        '「明日もっと貯めよう」（リチャード・セイラーとシュロモ・ベナルツィ、2004年）では、働く人が今、将来の昇給のときに貯める率を上げると約束する。手取りがけっして下がらないので、今をおもく見るかたよりと、目に見える減りのいたみをさけられ、数年で貯める率が大きく上がった。',
        null,
        'イギリスは2012年10月、いちばん大きな雇い主から順に、職場の年金への自動加入を始めた。2023年、イギリス本土の対象の働き手の88％が職場の年金に入っていた。'],
      r: {
        3: ['Suppose a new employee is told, "You are in the pension plan at 5 percent unless you fill in a form to leave." A year later she is still saving 5 percent, although she never chose that rate and says she will "get round to" changing it. Which tendency does this show?',
          'Inertia: people tend to stay with whatever happens if they do nothing',
          ['Distrust of banks', 'Diversification across many funds', 'Longevity risk'],
          'She did not decide to save 5 percent; she simply did not act. Inertia makes the default the most common choice, which is why automatic enrolment raises saving so much, and also why the default rate and fund must be set with care.']
      },
      rj: {
        3: ['新しく入った人が「書類を出してやめないかぎり、あなたは給料の5％で年金に入っています」と言われた。1年後、彼女はまだ5％貯めている。その率を自分でえらんだことはなく、「そのうち」変えると言う。これはどんな傾向？',
          '惰性：人は、何もしないと起きることに、そのままとどまりがち',
          ['銀行への不信', 'たくさんの投資信託への分散', '長生きのリスク'],
          '彼女は5％貯めると決めたのではなく、ただ動かなかった。惰性のせいで、はじめの設定がいちばん多い選択になる。だから自動加入は貯蓄を大きくふやし、はじめの率と投資信託は注意して決めなければならない。']
      },
      x: [['In The Rate of Interest (1907), Irving Fisher listed personal circumstances that make a person’s preference for present income high. Which list is his?',
          'Shortsightedness, a weak will, the habit of spending freely, the shortness and uncertainty of life, and lack of any desire to provide for others',
          ['Height, weight, age and income', 'Interest rates, taxes and inflation only', 'Religion, language and climate'],
          'Fisher’s list (foresight, self-control, habit, expectation of life, concern for others) reads like a modern list of behavioural biases, a century early. Each one explains why left alone many people save too little for a distant old age.'],
        ['In 1697 Defoe proposed a "pension office" that working people under fifty could join for sixpence and a shilling a quarter. How did he suggest parishes treat a labourer who refused to join and later fell into need?',
          'As someone who deserved no relief, since the cost of "two pots of beer a month" could have prevented it',
          ['As a hero who should receive double help', 'As someone the king must pay in full', 'As a person who should be sent to sea'],
          'Defoe saw that voluntary saving would not reach everyone and used moral pressure, close to compulsion, to push labourers to join. Modern systems reach the same goal differently: they make joining the default or compulsory instead of blaming people afterwards.']],
      xj: [['『利子率』（1907年）で、アーヴィング・フィッシャーは、人が今の収入を強く好むようにさせる個人の事情をあげた。どれが彼のリスト？',
          '近視眼、弱い意志、気前よく使う習慣、命の短さと不確かさ、ほかの人のために用意しようという気持ちのなさ',
          ['身長・体重・年・収入', '利子率・税・物価上昇だけ', '宗教・言葉・気候'],
          'フィッシャーのリスト（先を見る力・自制・習慣・寿命の見こみ・ほかの人への思い）は、百年も早い、今の行動のかたよりのリストのよう。どれも、放っておくと多くの人が遠い老後のために少なくしか貯めないわけを説明する。'],
        ['1697年、デフォーは、50歳未満の働く人が6ペンスと四半期に1シリングで入れる「年金の役所」を考えた。入るのを断り、あとで困った働き手を、教区はどう扱うべきだと言った？',
          '助けに値しない人として。「月にビール2杯分」で防げたのだから',
          ['二倍の助けを受けるべき英雄として', '王が全額払うべき人として', '海へ送るべき人として'],
          'デフォーは、自分から貯める仕組みではみんなに届かないと見て、ほぼ強制に近い道徳の圧力で働き手を入らせようとした。今の制度は同じ目的に別の道で向かう：あとで責めるのではなく、入ることをはじめの設定や義務にする。']],
      f: { tm: 'Example: "Because saving for old age fights against how people decide. The reward is decades away, so present bias makes "next month" feel better; the choices are complicated, so people put them off; and inertia keeps them wherever they started. Plans that enrol people automatically and raise contributions with future pay rises work with these tendencies instead of against them."',
        tmj: '例：「老後のための貯蓄は、人の決め方とぶつかるから。ごほうびは何十年も先なので、今をおもく見るかたよりで「来月から」がよく感じられる。選択がむずかしいので先のばしになる。惰性で、始めた所にとどまる。自動で加入させ、将来の昇給とともに保険料を上げる仕組みは、こうした傾向にさからわず、それを使う。」',
        refs: ['D. Laibson (1997), Golden Eggs and Hyperbolic Discounting, Quarterly Journal of Economics 112(2)', 'B. Madrian and D. Shea (2001), The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior, Quarterly Journal of Economics 116(4)', 'R. Thaler and S. Benartzi (2004), Save More Tomorrow: Using Behavioral Economics to Increase Employee Saving, Journal of Political Economy 112(S1)'] },
      ...RD(src('I. Fisher, The Rate of Interest (1907), Chapter VI "Time-Preference", sections 9–11', 'I・フィッシャー『利子率』（1907年）第6章「時間選好」の第9〜11節', FISH, 37,
          'Copy Fisher’s list of circumstances that make a person’s time-preference high, and the opposite list. Which of them would a modern behavioural economist call present bias? Why does he think the poor, and some whole societies, may show a high time-preference?',
          '時間選好を高くする事情のフィッシャーのリストと、その反対のリストを書きうつす。今の行動経済学者なら、どれを「今をおもく見るかたより」と呼ぶ？ 貧しい人や、ある社会全体が高い時間選好をもつことがあると、なぜ考える？'),
        src(DEFR + ', "The Proposal is for a Pension Office", to the heading "Of Wagering"', DEFJ + 'の「年金の役所の提案」（見出し「Of Wagering」の前まで）', DEFOE, 27,
          'Who may join Defoe’s pension office, and what do they pay? List what members receive in sickness, disability and old age. Copy his sentence about "two pots of beer a month". Is his way of pushing people to save fair? Compare it with automatic enrolment.',
          'デフォーの年金の役所にはだれが入れて、いくら払う？ 病気・障害・老いのときに会員が受け取るものを書き出す。「月にビール2杯」の文を書きうつす。人に貯めさせる彼のやり方は公平？ 自動加入とくらべる。'),
        src('UK Department for Work and Pensions, "Workplace pension participation and savings trends of eligible employees: 2009 to 2023" (official statistics)', '英国雇用年金省「対象の働き手の職場年金の加入と貯蓄の動き：2009〜2023年」（公式の統計）', 'https://www.gov.uk/government/statistics/workplace-pension-participation-and-savings-trends-2009-to-2023/workplace-pension-participation-and-savings-trends-of-eligible-employees-2009-to-2023', 10,
          'What share of eligible employees participated in a workplace pension in 2023? Which groups still have lower participation? What happens to participation around the earnings trigger for automatic enrolment, and what does that tell you about defaults?',
          '2023年、対象の働き手の何％が職場の年金に入っていた？ まだ加入が低いのはどんな人たち？ 自動加入の稼ぎの線のあたりで加入はどうなり、それははじめの設定について何を教える？'),
        tb('cm', '6.6', 'Methods of Savings', '6-6-methods-of-savings', 35,
          'Compare the forms of savings plans in the section. Work one example of the payment needed to reach a savings goal, then redo it starting ten years later. How much more must be paid each month?',
          'この節の貯蓄の方法をくらべる。目標の額に届くための払いの例を一つ解き、10年おそく始めた場合でもう一度解く。毎月いくら多く払わねばならない？'),
        qp('cm', 6, 'pj', 'Choose one of the chapter projects about saving or budgeting and complete its first part.',
          '貯蓄か家計の章のプロジェクトを一つえらび、その最初の部分をやりとげる。')),
      px: [['What is present bias?', 'Feeling today’s pleasure as much larger than a benefit far in the future, so saving keeps being put off.', '"Next month".'],
        ['What is inertia in saving, and why does it make defaults powerful?', 'The tendency to stay with whatever happens if you do nothing; so whatever the default is, most people end up there.', 'Doing nothing is a choice too.'],
        ['What changed participation from about 37 to 86 percent in the Madrian and Shea study?', 'New employees were enrolled automatically unless they chose to leave.', 'Opt out, not opt in.'],
        ['How does Save More Tomorrow work?', 'Workers agree now to raise their saving rate at future pay rises, so take-home pay never falls.', 'Tomorrow, not today.'],
        ['Name three of Fisher’s circumstances that make time-preference high.', 'Any three of: shortsightedness, a weak will, the habit of spending freely, the shortness and uncertainty of life, lack of desire to provide for others.', 'Foresight, self-control...'],
        ['Write a short paragraph: is automatic enrolment fair, or does it push people too much?', 'Example: "I think it is fair, because people stay free to leave, and most say they want to save more. It helps the many who mean to join but never do. But the default rate and fund must be chosen carefully, and very low earners may need to keep their money now, so the trigger and an easy exit matter."', 'Freedom to leave.']],
      pxj: [['今をおもく見るかたよりとは？', '今の楽しみを、ずっと先の得よりはるかに大きく感じ、貯蓄を先のばしし続けること。', '「来月から」。'],
        ['貯蓄の惰性とは？ なぜはじめの設定が強くなる？', '何もしないと起きることにとどまりがちな傾向。だから、はじめの設定が何であれ、多くの人がそこに落ちつく。', '何もしないのも選択。'],
        ['マドリアンとシェイの研究で、加入を約37％から86％に変えたのは何？', '新しく入った人を、やめると選ばないかぎり自動で入れたこと。', '入るのでなく、出る手続き。'],
        ['「明日もっと貯めよう」はどう動く？', '働く人が今、将来の昇給のときに貯める率を上げると約束する。手取りはけっして下がらない。', '今日でなく明日。'],
        ['時間選好を高くするフィッシャーの事情を三つあげる。', '近視眼、弱い意志、気前よく使う習慣、命の短さと不確かさ、ほかの人のために用意する気持ちのなさ、から三つ。', '先を見る力、自制…'],
        ['短い段落で書く：自動加入は公平？ それとも人をおしすぎる？', '例：「公平だと思う。やめる自由はのこり、多くの人はもっと貯めたいと言っているから。入るつもりでいて入らない多くの人を助ける。ただ、はじめの率と投資信託は注意してえらぶべきで、とても稼ぎの少ない人は今お金がいることもあるので、対象の線と、やめやすさが大事。」', 'やめる自由。']]
    },
    las255u11: {
      w: [null,
        'If the pension age is tied to life expectancy by a rule, it rises a little whenever people are expected to live longer, without a new law and a new political fight each time. Finland, for example, adjusts the age by at most two months a year so that the ratio of retirement time to working time stays about the same.',
        'Sweden’s income pension compares its assets (buffer funds plus the value of future contributions) with its debts to pensioners and workers. If assets fall below debts, the balance ratio drops under 1 and the yearly increases of pensions and accounts are reduced until balance returns; this "brake" was used after the 2008 financial crisis.',
        'In 2025 the Danish parliament decided to raise the state pension age step by step to 70 by 2040, the highest planned age in Europe. Denmark already linked its pension age to life expectancy, reviewing it every few years.',
        'People make long plans around their expected pension: when to stop work, how much to save, where to live. A cut announced just before retirement leaves no time to adjust and teaches everyone that promises can change overnight, which weakens support for the whole system.'],
      wj: [null,
        '支給開始の年を決まりで寿命と結びつけると、人がより長く生きると見こまれるたびに少しずつ上がり、毎回新しい法律と政治の争いをしなくてよい。たとえばフィンランドは、引退の時間と働く時間の比がほぼ同じになるよう、年に最大2か月ずつ調整する。',
        'スウェーデンの所得比例年金は、資産（緩衝基金と、これからの保険料の値うち）を、年金を受け取る人と働く人への債務とくらべる。資産が債務より小さくなると均衡比率が1を下まわり、比率がもどるまで、年金と口座の毎年の上げ幅がおさえられる。この「ブレーキ」は2008年の金融危機のあとに使われた。',
        '2025年、デンマークの議会は、国の年金の支給開始の年を2040年までに段階的に70歳へ上げると決めた。ヨーロッパで計画されている中でいちばん高い。デンマークは前から支給開始の年を寿命と結びつけ、数年ごとに見直していた。',
        '人は、見こみの年金をもとに長い計画を立てる：いつ仕事をやめるか、いくら貯めるか、どこに住むか。引退の直前に発表された削減は、合わせる時間をのこさず、約束は一晩で変わると全員に教えるので、制度全体への支持を弱める。'],
      r: {
        0: ['Suppose a country’s pension system will run short of money in ten years. The government announces that it will "invest the reserve fund more boldly" and change nothing else. According to this lecture, why is that not enough?',
          'Investment can help but cannot replace the main levers: higher contributions, slower benefit growth, a higher pension age, or more people working and paying in',
          ['Bolder investment always closes any gap', 'Printing money is a fifth lever that solves the problem', 'Banning early retirement is the only lever a government has'],
          'Pensions are paid from contributions and from what the economy produces. A reserve fund can smooth the path, and higher returns help a little, but they also bring higher risk. A lasting gap has to be closed by the four levers, alone or in combination, which is why reform is mostly about choosing who bears the cost.']
      },
      rj: {
        0: ['ある国の年金は、10年後にお金がたりなくなる。政府は「積立金をもっと大胆に運用する」と発表し、ほかは何も変えない。この講によると、なぜそれでは足りない？',
          '運用は助けになるが、おもなレバーの代わりにはならない：保険料を上げる、給付の伸びをおさえる、支給開始の年を上げる、働いて払う人をふやす',
          ['大胆な運用なら、どんな不足もうまる', 'お金を刷ることが、問題を解く5つめのレバー', '早めの引退を禁じることが、政府のただ一つのレバー'],
          '年金は、保険料と経済がつくるものから払われる。積立金は道のりをなめらかにし、高い利回りも少しは助けるが、危険も大きくなる。長く続く不足は、四つのレバーのどれか、または組み合わせでうめるしかない。だから改革とは、おもに、だれが費用を負うかを選ぶこと。']
      },
      x: [['Sweden’s income pension compares the system’s assets (the buffer funds plus a "contribution asset") with its pension liabilities. What happens if this balance ratio falls below 1?',
          'Automatic balancing: the yearly indexation of pensions and pension accounts is reduced until balance is restored',
          ['Parliament must vote a new pension law within a month', 'All pensions are stopped until the stock market recovers', 'Contributions are automatically doubled'],
          'The Orange Report explains that the balance ratio is part of the indexation mechanism that keeps the system financially stable. Because the brake works by rule, it avoids a new political fight, but it also means pensions fall in real terms in a bad period.'],
        ['Finland’s 2017 pension reform raised the retirement age to 65 and then linked it to life expectancy for people born in 1965 or later. What is the stated aim of that link?',
          'To keep the ratio between time spent in retirement and time spent in working life about the same as people live longer',
          ['To make everyone retire at exactly the same age forever', 'To lower the retirement age whenever unemployment rises', 'To pay pensions only to people who live past 90'],
          'The Finnish Centre for Pensions writes that the retirement age of each cohort is set so that working life (from 18) and expected time in retirement keep the 2025 proportion. Adjustments start in 2027 and are limited to two months a year, so changes are small and predictable.']],
      xj: [['スウェーデンの所得比例年金は、制度の資産（緩衝基金と「保険料資産」）を年金の債務とくらべる。この均衡比率が1を下まわると何が起きる？',
          '自動の均衡：比率がもどるまで、年金と年金口座の毎年の上げ幅が自動でおさえられる',
          ['議会が1か月以内に新しい年金の法律を決めなければならない', '株式市場がもどるまで、すべての年金が止まる', '保険料が自動で2倍になる'],
          '『オレンジ報告』は、均衡比率が、制度のお金を安定させる上げ幅のしくみの一部だと説明する。ブレーキが決まりで動くので、新しい政治の争いはいらないが、悪い時期には年金が実質で下がることにもなる。'],
        ['フィンランドの2017年の年金改革は、支給開始の年を65歳に上げ、そのあと1965年以降に生まれた人について寿命と結びつけた。その結びつけの目的は何と書かれている？',
          '人がより長く生きても、引退の時間と働く時間の比をほぼ同じに保つこと',
          ['全員をずっと同じ年に引退させること', '失業がふえたら支給開始の年を下げること', '90歳をこえて生きた人だけに年金を払うこと'],
          'フィンランド年金センターは、各世代の支給開始の年を、18歳からの働く年月と見こみの引退の年月が2025年の比を保つように決めると書く。調整は2027年に始まり、年に2か月までなので、変化は小さく予測しやすい。']],
      f: { tm: 'Example: "Only four things: raise contributions, slow the growth of pensions, raise the pension age, or get more people working and paying in. Investing a reserve helps at the edges. Each lever hurts some group, so good reforms combine several, decide them early, phase them in slowly, and often use automatic rules, like Sweden’s balancing brake or a pension age linked to life expectancy."',
        tmj: '例：「四つだけ：保険料を上げる、年金の伸びをおさえる、支給開始の年を上げる、働いて払う人をふやす。積立金の運用ははしの方で助けるだけ。どのレバーもだれかをいためるので、よい改革はいくつかを組み合わせ、早く決め、ゆっくり進め、スウェーデンの均衡のブレーキや寿命と結びつけた支給開始の年のような自動の決まりを使うことが多い。」',
        refs: ['R. Weaver (1986), The Politics of Blame Avoidance, Journal of Public Policy 6(4)', 'P. Diamond and P. Orszag (2005), Saving Social Security: The Diamond-Orszag Plan, The Economists’ Voice 2(1)', 'R. Holzmann and E. Palmer, eds. (2006), Pension Reform: Issues and Prospects for Non-Financial Defined Contribution (NDC) Schemes, World Bank'] },
      ...RD(src(ORAR + ', Chapter 4, the section "What affects the development of the balance ratio?"', ORAJ + 'の第4章の節「均衡比率の動きに何が影響する？」', ORA, 8,
          'How is the balance ratio calculated? What is turnover duration in plain words? Which factors push the ratio down, and what happens to pensions when balancing is activated?',
          '均衡比率はどう計算する？「回転期間」とはやさしく言うと何？ どんな要因が比率を下げ、均衡の調整が動くと年金はどうなる？'),
        src('Finnish Centre for Pensions (ETK), "Determining the retirement age for the old-age pension"', 'フィンランド年金センター（ETK）「老齢年金の支給開始の年の決め方」', 'https://www.etk.fi/en/finnish-pension-system/pensions/determining-the-retirement-age-for-the-old-age-pension/', 8,
          'What was the aim of linking the retirement age to life expectancy? From which birth year does the link apply, when is it first adjusted, and by at most how much a year? Put the formula into one sentence of plain words.',
          '支給開始の年を寿命と結びつけた目的は？ 何年生まれから、いつはじめて調整し、年に最大どれだけ変える？ 式を、やさしい言葉の一文にする。'),
        src(PARR + ', section 2.3 "Pension reforms trends" (Trends 1–4)', PARJ + 'の2.3節「年金改革の流れ」（流れ1〜4）', PAR, 40,
          'Name the four reform trends the report describes. For each, write one example country and whether it mainly helps adequacy or sustainability. Which trend helps people with short or broken careers?',
          '報告がえがく改革の四つの流れを書く。それぞれに例の国を一つと、おもに十分さと持続性のどちらを助けるかを書く。短い、またはとぎれた経歴の人を助けるのはどの流れ？'),
        src(RIRR + ', "Sustainability", from "Future costs of the system" to "Measures to improve sustainability"', RIRJ + 'の「持続性」（「Future costs of the system」から「Measures to improve sustainability」まで）', RIR, 9,
          'How are the future costs of Australia’s system expected to change? Why does the review say the cost of superannuation tax concessions must be counted? Which measure to improve sustainability would you choose?',
          'オーストラリアの制度の将来の費用はどう変わると見こまれる？ 退職積立の税の優遇の費用も数えねばならないと、なぜ見直しは言う？ 持続性を高める手だてのうち、あなたはどれをえらぶ？'),
        tb('ec', '30.3', 'Federal Deficits and the National Debt', '30-3-federal-deficits-and-the-national-debt', 10,
          'What is the difference between a deficit and the debt? Why do aging and pensions appear in long-run budget projections? What happens if a pension gap is simply covered by borrowing year after year?',
          '赤字と借金のちがいは？ 長い期間の予算の見通しに、高齢化と年金がなぜ出てくる？ 年金の不足を毎年ただ借金でうめると、どうなる？'),
        tb('ec', '30.7', 'The Question of a Balanced Budget', '30-7-the-question-of-a-balanced-budget', 5,
          'Should a government always balance its budget? How is Sweden’s automatic balancing rule for pensions like, and unlike, a balanced-budget rule?',
          '政府はいつも予算をつり合わせるべき？ スウェーデンの年金の自動の均衡の決まりは、予算均衡の決まりとどこがにていて、どこがちがう？'),
        qp('ec', 30, 'rq', 'Answer three of the review questions on deficits and the debt.',
          '赤字と借金についての復習の問いから三つに答える。')),
      px: [['Name the four main levers of pension reform.', 'Raise contributions, slow benefit growth, raise the pension age, increase the number of people working and paying in.', 'In, out, when, who.'],
        ['Why link the pension age to life expectancy?', 'The age rises automatically as people live longer, avoiding a new political fight each time.', 'Rule, not vote.'],
        ['What does Sweden’s automatic balancing rule do?', 'If the balance ratio of assets to liabilities falls below 1, the yearly increases of pensions and accounts are reduced until balance returns.', 'A brake.'],
        ['How does Finland adjust its retirement age, and by at most how much?', 'It links the age to life expectancy for those born in 1965 or later, keeping the ratio of retirement to working time; at most two months a year, starting in 2027.', 'Small, predictable steps.'],
        ['Why do sudden cuts for people close to retirement hurt reform?', 'They leave no time to adjust and break trust, because people cannot plan.', 'Time to adapt.'],
        ['Write a short paragraph: design a fair reform package for a pension system that is 10 percent short in the long run.', 'Example: "I would share the cost: raise contributions a little, link the pension age to life expectancy from ten years ahead, slow increases for higher pensions more than for lower ones, and support more older people and women in work. Announcing it early and phasing it in protects people near retirement and keeps trust."', 'Share the pain, announce early.']],
      pxj: [['年金改革の四つのおもなレバーをあげる。', '保険料を上げる、給付の伸びをおさえる、支給開始の年を上げる、働いて払う人をふやす。', '入る・出る・いつ・だれ。'],
        ['支給開始の年を寿命と結びつけるのはなぜ？', '人がより長く生きると自動で上がり、毎回の政治の争いをさけられるから。', '投票でなく決まり。'],
        ['スウェーデンの自動の均衡の決まりは何をする？', '資産と債務の均衡比率が1を下まわると、比率がもどるまで年金と口座の毎年の上げ幅をおさえる。', 'ブレーキ。'],
        ['フィンランドは支給開始の年をどう調整し、最大どれだけ？', '1965年以降に生まれた人について寿命と結びつけ、引退と働く時間の比を保つ。2027年から、年に最大2か月。', '小さく予測しやすい歩み。'],
        ['引退の近い人への急な削減が、改革をいためるのはなぜ？', '合わせる時間がなく、人が計画できないので、信頼をこわすから。', '合わせる時間。'],
        ['短い段落で書く：長い目で10％たりない年金制度のための、公平な改革の組み合わせを考える。', '例：「費用を分け合う：保険料を少し上げ、10年先から支給開始の年を寿命と結びつけ、高い年金の上げ幅を低い年金よりおさえ、年よりや女性がもっと働けるよう助ける。早く発表してゆっくり進めると、引退の近い人を守り、信頼を保てる。」', 'いたみを分け、早く知らせる。']]
    },
    las255u12: {
      w: ['A large pension system can still leave many older people poor if it is young and today’s retirees had few years to contribute, if many of them worked informally or for themselves outside it, or if family support faded before pensions matured. Coverage over a whole working life matters more than the size of the system.',
        'Across OECD countries women’s pensions are on average about a quarter lower than men’s. The EU’s 2024 report finds the gender pension gap for ages 65–79 was 26.1 percent in 2022, down from 34.7 percent in 2012.',
        null,
        'Pensions mirror working lives. Women on average earn less per hour, work part-time more often and spend more years caring for children or older relatives, so they build up fewer and smaller pension rights, while living longer on them.',
        'In 2008 Bolivia introduced the Renta Dignidad, a universal pension paid to older people whether or not they had contributed. Universal or near-universal social pensions, as in Bolivia, have spread across Latin America, Asia and Africa because they reach people that contributory schemes miss.'],
      wj: ['大きな年金制度でも、制度が若く今の引退者が保険料を払った年が少ない、多くの人が制度の外で非公式に、または自営で働いた、年金が育つ前に家族のささえが薄れた、という場合、多くの年よりが貧しいままになる。制度の大きさより、働く一生をとおしたおおいのほうが大事。',
        'OECD の国の平均で、女性の年金は男性より約4分の1低い。EU の2024年の報告では、65〜79歳の男女の年金の差は2022年に26.1％で、2012年の34.7％から縮んだ。',
        null,
        '年金は働いた一生をうつす。女性は平均で時間あたりの稼ぎが少なく、短時間で働くことが多く、子どもや年とった家族の世話に多くの年をつかう。だから年金の権利が少なく小さくしかたまらないのに、それで長く暮らす。',
        '2008年、ボリビアは「レンタ・ディグニダ」を始めた。保険料を払ったかどうかにかかわらず年よりに払う、すべての人への年金。ボリビアのような、すべての人、またはほとんどすべての人への社会年金は、保険料の制度がとりこぼす人に届くので、中南米・アジア・アフリカに広がった。'],
      r: {
        2: ['Imagine a country where many older women never had a formal job and so have no record of contributions. The government wants to reduce poverty among them quickly. Which tool fits best?',
          'A basic or social pension paid whether or not people contributed in the past',
          ['Raising the contribution rate for current workers', 'Raising the pension age', 'Tax relief on voluntary private pension saving'],
          'A contributory pension can only reach people with a contribution record, and tax relief mostly helps those who already save, usually higher earners. A basic or social pension, paid on age and residence, reaches people the other tools cannot, which is why it is the main tool against old-age poverty.']
      },
      rj: {
        2: ['ある国では、年をとった女性の多くが正式な仕事についたことがなく、保険料の記録がない。政府は彼女たちの貧困を早く減らしたい。いちばん合う道具は？',
          '前に保険料を払ったかどうかにかかわらず払う、基礎年金・社会年金',
          ['今の働き手の保険料の率を上げる', '支給開始の年を上げる', '自分で選ぶ個人年金の貯蓄に税の優遇をつける'],
          '保険料の年金は、保険料の記録がある人にしか届かない。税の優遇は、もう貯めている人、たいていは稼ぎの多い人を助ける。年齢と住んでいることで払う基礎年金・社会年金は、ほかの道具が届かない人に届く。だから年よりの貧困へのおもな道具になる。']
      },
      x: [['In Poverty: A Study of Town Life (1901), Seebohm Rowntree described "five alternating periods of want and comparative plenty" in a labourer’s life. When does the last period of want come?',
          'In old age, when the children have married and left and he is too old to work',
          ['In his first job, before he can save', 'Just after marriage, before any children are born', 'Never, because once a labourer has earned he is safe'],
          'Rowntree showed that poverty in York was often a stage of life, not a fixed group: a labourer is poor in childhood, while raising young children and again in old age, because his wage "has never permitted" enough saving. Old-age pensions were designed to fill exactly that last trough.'],
        ['ILO Recommendation No. 202 (2012) lists basic social security guarantees that a national social protection floor should include. Which concerns older persons?',
          'Basic income security, at least at a nationally defined minimum level, for older persons',
          ['A guaranteed private pension of 70 percent of final salary', 'Free housing for every person over 60', 'A ban on paid work after age 65'],
          'The Recommendation’s four guarantees are access to essential health care, and basic income security for children, for people of working age who cannot earn enough, and for older persons. Each country sets the level itself, but every older person should be covered.']],
      xj: [['『貧困：都市生活の研究』（1901年）で、シーボーム・ラウントリーは、働き手の一生に「欠乏と比べての豊かさが入れかわる五つの時期」があると書いた。最後の欠乏の時期はいつ来る？',
          '老年。子どもが結婚して出ていき、自分は年をとって働けないとき',
          ['貯められる前の、最初の仕事のとき', '結婚の直後、子どもが生まれる前', 'こない。一度稼げば安全だから'],
          'ラウントリーは、ヨークの貧困が、決まった人の群れでなく、人生の一つの段階であることが多いと示した：働き手は子どものころ、幼い子を育てるとき、そしてまた老年に貧しくなる。賃金が十分な貯えを「けっして許さなかった」から。老齢年金は、まさにこの最後のくぼみをうめるためにつくられた。'],
        ['ILO の勧告第202号（2012年）は、国の社会的保護の床がふくむべき基本の保障をあげる。年よりにかかわるのはどれ？',
          '少なくとも国が決めた最低の水準での、年よりへの基本の所得の保障',
          ['最後の給料の70％の個人年金の保証', '60歳以上のすべての人への無料の住まい', '65歳をすぎてからの有給の仕事の禁止'],
          '勧告の四つの保障は、必要な医療を受けられること、そして子ども・十分に稼げない働く年の人・年よりへの基本の所得の保障。水準はそれぞれの国が決めるが、すべての年よりがおおわれるべきだとする。']],
      f: { tm: 'Example: "A pension system can be large and still miss people. If the system is young, today’s retirees paid in for only a few years; many worked informally, for themselves or in family businesses outside it; women had gaps for caring; and family support weakened before pensions grew. The cure is a basic pension that does not depend on contributions, plus wider coverage of all kinds of work."',
        tmj: '例：「年金制度が大きくても、人をとりこぼすことがある。制度が若いと、今の引退者は数年しか払っていない。多くの人が制度の外で、非公式に、自営で、家の商売で働いた。女性には世話のとぎれがあった。年金が育つ前に家族のささえが弱った。治し方は、保険料にたよらない基礎年金と、あらゆる働き方をおおう広いおおい。」',
        refs: ['P. Townsend (1979), Poverty in the United Kingdom: A Survey of Household Resources and Standards of Living, Penguin', 'A. Case and A. Deaton (1998), Large Cash Transfers to the Elderly in South Africa, Economic Journal 108(450)', 'E. Duflo (2003), Grandmothers and Granddaughters: Old-Age Pensions and Intrahousehold Allocation in South Africa, World Bank Economic Review 17(1)'] },
      ...RD(src('B. S. Rowntree, Poverty: A Study of Town Life (1901), Chapter V, pp. 132–139 (from the wages of unskilled labour to the "five alternating periods" and the ages at marriage)', 'B・S・ラウントリー『貧困：都市生活の研究』（1901年）第5章132〜139ページ（未熟練の働き手の賃金から、「入れかわる五つの時期」と結婚の年まで）', ROWN, 19,
          'Copy Rowntree’s description of the "five alternating periods". When is a labourer underfed, according to his list (a)–(c)? When is "the great opportunity" to save? What does this tell you about when a pension is needed and when people can pay for it?',
          'ラウントリーの「入れかわる五つの時期」の説明を書きうつす。(a)〜(c)のリストによると、働き手が食べものを十分とれないのはいつ？ 貯める「大きな機会」はいつ？ 年金がいつ必要で、いつ人がそのお金を払えるかについて、何が分かる？'),
        src('International Labour Organization, Social Protection Floors Recommendation, 2012 (No. 202), text of the Recommendation (English parts I–III)', '国際労働機関（ILO）「社会的保護の床に関する勧告」（2012年、第202号）の本文（英語の第1〜3部）', 'https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_norm/%40relconf/documents/meetingdocument/wcms_183326.pdf', 20,
          'Write the four basic social security guarantees. Which principles in paragraph 3 would matter most for older women without a contribution record? Who decides the level of "basic income security"?',
          '基本の社会保障の四つの保障を書く。第3項の原則のうち、保険料の記録のない年とった女性にいちばん大事なのはどれ？「基本の所得の保障」の水準はだれが決める？'),
        src(PARR + ', section 1.2.1 "Poverty and social exclusion"', PARJ + 'の1.2.1節「貧困と社会からの排除」', PAR, 26,
          'How many older people in the EU were at risk of poverty or social exclusion? Which groups are most at risk (by age, sex and household)? Why does the report measure material and social deprivation as well as income?',
          'EU で、貧困や社会からの排除の危険にある年よりは何人？ どんな人たち（年・性・世帯）がいちばん危ない？ 報告はなぜ収入だけでなく、ものと社会の欠乏もはかる？'),
        src(PARR + ', sections 4.2.1 "Introduction" and 4.2.2 "Gender pension gap and coverage gap"', PARJ + 'の4.2.1節「はじめに」と4.2.2節「年金の男女差とおおいの差」', PAR, 26,
          'What was the gender pension gap for ages 65–79 in 2022, and how has it changed since 2012? What is the "coverage gap"? Name two causes of the gap the report discusses.',
          '2022年の65〜79歳の年金の男女差はいくつで、2012年からどう変わった？「おおいの差」とは？ 報告が論じる差の原因を二つあげる。'),
        src(RIRR + ', from "A minimum standard of living in retirement" to "Maintaining living standards in retirement"', RIRJ + 'の「引退後の最低の暮らし」から「Maintaining living standards in retirement」の前まで', RIR, 9,
          'Is the Age Pension enough for a minimum standard of living? Why does the review single out retirees who rent?',
          'エイジ・ペンションは最低の暮らしに足りる？ 見直しは、なぜ借家の引退者をとくにとり上げる？'),
        tb('so', '13.3', 'Challenges Facing the Elderly', '13-3-challenges-facing-the-elderly', 16,
          'Which challenges for older people does the section describe? How did public pensions change poverty among older people, according to the section?',
          'この節は、年よりのどんな課題をえがく？ この節によると、公的年金は年よりの貧困をどう変えた？')),
      px: [['Why can a large pension system still leave many older people poor?', 'The system may be young, many people worked outside it, or family support faded first; coverage over the working life matters.', 'Who was covered?'],
        ['What was the EU gender pension gap for ages 65–79 in 2022?', '26.1 percent, down from 34.7 percent in 2012.', 'About a quarter.'],
        ['What is the main tool against old-age poverty?', 'A basic or social pension that does not depend on past contributions.', 'The floor.'],
        ['When, according to Rowntree, is a labourer in poverty?', 'In childhood, in early middle life while raising young children, and in old age.', 'Three troughs.'],
        ['List the four guarantees of ILO Recommendation No. 202.', 'Access to essential health care; basic income security for children; for people of working age unable to earn enough; and for older persons.', 'Health plus three ages.'],
        ['Write a short paragraph: why are women’s pensions usually lower, and name two policies that could narrow the gap.', 'Example: "Women earn less on average, work part-time more often and take more years off to care, so they build smaller pension rights while living longer. Pension credits for years of caring and a basic pension not based on contributions would help; so would better childcare that lets more women work full time."', 'Pensions mirror careers.']],
      pxj: [['大きな年金制度でも、なぜ多くの年よりが貧しいままになりうる？', '制度が若い、多くの人が制度の外で働いた、家族のささえが先に薄れた。働く一生のおおいが大事。', 'だれがおおわれていた？'],
        ['2022年の EU の、65〜79歳の年金の男女差は？', '26.1％。2012年の34.7％から縮んだ。', '約4分の1。'],
        ['年よりの貧困へのおもな道具は？', '前の保険料にたよらない基礎年金・社会年金。', '床。'],
        ['ラウントリーによると、働き手が貧しいのはいつ？', '子どものころ、幼い子を育てる働きざかりのはじめ、そして老年。', '三つのくぼみ。'],
        ['ILO の勧告第202号の四つの保障をあげる。', '必要な医療を受けられること、子どもへの基本の所得の保障、十分に稼げない働く年の人への保障、年よりへの保障。', '医療と三つの年代。'],
        ['短い段落で書く：女性の年金がふつう低いのはなぜ？ 差を縮める政策を二つあげる。', '例：「女性は平均で稼ぎが少なく、短時間で働くことが多く、世話のために多くの年を休むので、長く生きるのに小さな年金の権利しかたまらない。世話の年への年金の加算と、保険料にたよらない基礎年金が助けになる。もっと多くの女性がフルタイムで働けるような保育の充実も。」', '年金は働き方をうつす。']]
    },
    las255u13: {
      w: ['Most pension rules were built for full-time employees whose employer deducts and adds contributions every month. Self-employed people often pay under separate or voluntary rules, may pay less or nothing in lean years, and platform workers classed as independent contractors may get no employer contribution at all, so their pension rights grow more slowly.',
        'In Uber BV v Aslam (2021) the UK Supreme Court held that Uber drivers are "workers", not independent contractors, mainly because Uber fixes the fares, dictates the contract terms, controls whether rides are accepted, monitors drivers through ratings and restricts their contact with passengers. As workers they are entitled to the minimum wage and paid holidays, and they can be enrolled in a workplace pension; weeks later Uber said its UK drivers would get all three.',
        'Chile’s 1981 system of private individual accounts left many people, especially women and informal workers, with very small pensions because they had contributed for too few years. The 2008 reform added a "solidarity pillar": a basic pension paid from taxes to older people in the poorer households (phased in to the poorest 60 percent by 2011), plus a top-up for those with small account pensions.',
        'In a traditional defined-benefit plan, a worker who leaves before being "vested" may lose the employer’s part, and the pension is often based on years of service and the final salary, so several short jobs give much less than one long job with the same total years. Each employer’s plan stays behind when the worker moves on.',
        null],
      wj: ['年金の決まりの多くは、雇う人が毎月保険料を引いて上のせする正社員を前提につくられた。自営の人は別の決まりや任意の決まりで払うことが多く、苦しい年には少なく払うか払わないこともある。独立した請負とされるプラットフォームの働き手には、雇う人の上のせがまったくないこともある。だから年金の権利がゆっくりしか育たない。',
        'Uber BV 対 Aslam 事件（2021年）で、イギリスの最高裁は、ウーバーの運転手は独立した請負ではなく「働く人（worker）」だと判断した。おもな理由は、ウーバーが運賃を決め、契約の条件を一方的に決め、乗車を受けるかどうかを管理し、評価で運転手を見はり、客との連絡を制限していること。働く人として、最低賃金と有給の休みを受けられ、職場の年金にも入れられる。数週間後、ウーバーはイギリスの運転手にこの三つを与えると発表した。',
        'チリの1981年の個人口座の制度では、保険料を払った年が少なすぎたため、多くの人、とくに女性と非公式の働き手の年金がとても小さくなった。2008年の改革は「連帯の柱」を足した：貧しい世帯の年よりに税から払う基礎の年金（2011年までに貧しいほうの60％へ広げた）と、口座の年金が小さい人への上のせ。',
        '昔ながらの確定給付の制度では、権利が確定（ベスティング）する前にやめると、雇う人の分を失うことがある。年金は勤めた年と最後の給料をもとにすることが多いので、短い仕事をいくつか重ねると、合計の年が同じでも、一つの長い仕事よりずっと少なくなる。それぞれの会社の制度は、働き手が移るとそこに残る。',
        null],
      r: {
        4: ['Suppose Mina works for four different employers in her twenties and thirties. In country A each employer has its own pension plan; in country B, as in Australia since 2021, her existing pension account is "stapled" to her and every new employer pays into that same account. Why is she likely to end up with a larger pension in country B?',
          'Her money stays in one account that follows her, so she avoids lost small pots, repeated fees and vesting losses',
          ['Country B pays a higher interest rate by law', 'In country B she cannot change jobs', 'Country A forbids pensions for people under 40'],
          'Portability means the account belongs to the person, not the job. Small pots left with old employers get forgotten, pay several sets of fees and may be lost before vesting; one account that follows the worker keeps compounding without breaks, which matters most for people who change jobs often.']
      },
      rj: {
        4: ['ミナは20代と30代に4つの会社で働く。国 A では会社ごとに自分の年金の制度がある。国 B では、2021年からのオーストラリアのように、今の年金の口座が本人に「ホチキスどめ」され、新しい会社はみな同じ口座に払いこむ。国 B のほうが年金が大きくなりやすいのはなぜ？',
          'お金が本人についていく一つの口座にとどまるので、忘れられた小さな口座・何重もの手数料・確定前の喪失をさけられるから',
          ['国 B は法律でより高い利子を払うから', '国 B では仕事を変えられないから', '国 A は40歳未満の年金を禁じているから'],
          '持ち運べるとは、口座が仕事ではなく人のものだということ。昔の会社に残した小さな口座は忘れられ、何重もの手数料をとられ、確定前に失われることもある。働き手についていく一つの口座は、とぎれずにふえつづける。仕事をよく変える人ほど、これが大事になる。']
      },
      x: [['In Uber BV v Aslam (2021), which factor did the UK Supreme Court call "first and of major importance" in deciding that drivers were workers?',
          'Uber fixes the remuneration paid to drivers, and drivers have no say in it',
          ['Drivers own their own cars', 'Drivers may log off whenever they like', 'Drivers pay their own fuel costs'],
          'Lord Leggatt listed five features of control. The first was pay: Uber sets the fares and its own service fee, and a driver cannot charge more. Owning the car or choosing when to log on did not outweigh Uber’s control over pay, terms, acceptance of rides, ratings and contact with passengers.'],
        ['The World Bank’s World Development Report 2019 says that in developing countries 8 in 10 people receive no social assistance and 6 in 10 work informally without insurance. What does it propose?',
          'A societal minimum of support that does not depend on having a formal job',
          ['Making all informal work illegal', 'A universal basic income in every country at once', 'Leaving social protection entirely to employers'],
          'Because insurance tied to payroll misses most informal and non-standard workers, the report suggests a minimum of support independent of employment, with mandated and voluntary insurance on top. It calls a universal basic income "untested and fiscally prohibitive" for emerging economies.']],
      xj: [['Uber BV 対 Aslam 事件（2021年）で、運転手が働く人だと判断するとき、イギリスの最高裁が「まず、とても大事」とよんだ点は？',
          'ウーバーが運転手に払う報酬を決め、運転手は口を出せないこと',
          ['運転手が自分の車を持っていること', '運転手がいつでもアプリから抜けられること', '運転手が自分で燃料代を払うこと'],
          'レガット判事は管理の特徴を五つあげた。一つ目は報酬：ウーバーが運賃と自分の手数料を決め、運転手はそれより高く請求できない。車を持つことや、いつアプリに入るかを選べることは、報酬・条件・乗車の受け入れ・評価・客との連絡へのウーバーの管理を上まわらなかった。'],
        ['世界銀行『世界開発報告2019』は、途上国では10人に8人が社会扶助を受けておらず、10人に6人が保険なしの非公式の仕事をしていると書く。報告は何を提案する？',
          '正式な仕事があるかどうかにかかわらない、社会としての最低のささえ',
          ['非公式の仕事をすべて違法にする', 'すべての国で一度にベーシックインカムを入れる', '社会的保護をまるごと雇う人にまかせる'],
          '給料にむすびついた保険は、非公式や標準でない働き手の多くをとりこぼす。だから報告は、雇われていることにかかわらないささえの最低と、その上の義務と任意の保険を提案する。ベーシックインカムは、新興国には「試されておらず、財政的に無理」とよぶ。']],
      f: { tm: 'Example: "Not necessarily. The employee usually has an employer paying in every month and is enrolled automatically. The freelancer pays alone, often under voluntary rules, and may skip lean years. The rider may be treated as self-employed and get nothing from the platform, unless a court decides, as in the Uber case, that they are really workers. The cure is to tie pensions to the person: cover all kinds of work, make accounts portable, and keep a basic pension that does not depend on a job."',
        tmj: '例：「同じとはかぎらない。正社員には、毎月払いこむ雇い主がいて、自動で加入している。フリーランスは一人で払い、任意の決まりのことが多く、苦しい年は抜かすこともある。配達員は自営とあつかわれ、プラットフォームから何ももらえないかもしれない。ウーバーの事件のように、裁判所が本当は働く人だと判断しないかぎり。治し方は、年金を人にむすびつけること：どんな働き方もおおい、口座を持ち運べるようにし、仕事にたよらない基礎の年金を残す。」',
        refs: ['L. Katz and A. Krueger (2019), The Rise and Nature of Alternative Work Arrangements in the United States, 1995–2015, ILR Review 72(2)', 'J. Prassl (2018), Humans as a Service: The Promise and Perils of Work in the Gig Economy, Oxford University Press', 'C. Behrendt and Q. Nguyen (2018), Innovative Approaches for Ensuring Universal Social Protection for the Future of Work, ILO Future of Work Research Paper 1'] },
      ...RD(src('UK Supreme Court, Uber BV and others v Aslam and others [2021] UKSC 5, judgment of Lord Leggatt, paragraphs 1–5, 71–78 and 89–102', 'イギリス最高裁 Uber BV ほか 対 Aslam ほか事件（[2021] UKSC 5）のレガット判事の判決文の第1〜5・71〜78・89〜102段落', 'https://caselaw.nationalarchives.gov.uk/uksc/2021/5/data.pdf', 45,
          'What question did the court have to decide? Why, according to paragraphs 71–78, should the court not simply follow the written contract? List the five features of control in paragraphs 94–101. Which one would matter most for a pension?',
          '裁判所は何を決めなければならなかった？ 第71〜78段落によると、なぜ書かれた契約にただ従ってはいけない？ 第94〜101段落の管理の五つの特徴をあげる。年金にいちばん大事なのはどれ？'),
        src('World Bank, World Development Report 2019: The Changing Nature of Work, Overview', '世界銀行『世界開発報告2019：仕事の性質の変化』の概要', 'https://documents1.worldbank.org/curated/en/195101548767451651/pdf/WDR2019-Overview-English.pdf', 45,
          'Copy the sentence about social assistance and informal work. What is the "societal minimum", and how is it different from insurance based on payroll? Why does the report reject a universal basic income for emerging economies?',
          '社会扶助と非公式の仕事についての文を書きうつす。「社会としての最低」とは何で、給料にもとづく保険とどうちがう？ 報告はなぜ新興国へのベーシックインカムを退ける？'),
        src('World Bank, World Development Report 2019, Chapter 6 "Strengthening social protection" (pp. 105–120, to the end of the chapter before the notes)', '世界銀行『世界開発報告2019』第6章「社会的保護を強める」（105〜120ページ、注の前の章の終わりまで）', 'https://documents1.worldbank.org/curated/en/816281518818814423/pdf/2019-WDR-Report.pdf', 40,
          'What was Bismarck’s first plan for financing pensions, and why does the chapter tell this story? How many countries have old-age social pensions? Give one example the chapter uses of a government helping low-income or rural workers join a pension scheme. What does "progressive universalism" mean?',
          'ビスマルクが年金をまかなう最初の計画は何で、章はなぜこの話をする？ 年よりへの社会年金がある国はいくつ？ 稼ぎの少ない人や農村の働き手が年金に入るのを政府が助ける例を、章から一つあげる。「段階的な普遍主義」とは？'),
        tb('ib', '8.6', 'Employee Compensation and Benefits', '8-6-employee-compensation-and-benefits', 11,
          'Which benefits are required by law and which are chosen by the employer? Where do pensions and retirement accounts appear? Which of these would a freelancer have to arrange alone?',
          'どの手当が法律で決まり、どれが雇う人の選び？ 年金と退職の口座はどこに出てくる？ このうち、フリーランスが一人で用意しなければならないのはどれ？'),
        qp('ib', 8, 'pt', 'Choose one question and answer it in a short paragraph, adding what happens to the worker’s pension.', '問いを一つ選び、働き手の年金がどうなるかも足して、短い段落で答える。')),
      px: [['Why do self-employed and platform workers often build smaller pensions?', 'The rules were made for employees; they often pay alone, voluntarily, with no employer share and gaps in lean years.', 'Who pays in?'],
        ['What did the UK Supreme Court decide in Uber v Aslam (2021), and why?', 'Drivers are workers, because Uber controls pay, contract terms, acceptance of rides, ratings and contact with passengers.', 'Five kinds of control.'],
        ['What did Chile add to its pension system in 2008?', 'A tax-funded solidarity pillar: a basic pension for the poorer 60 percent and top-ups to small account pensions.', 'A floor under accounts.'],
        ['Why can frequent job changers lose pension value?', 'Vesting rules and final-salary formulas reward long service with one employer; small pots are left behind.', 'Plans stay with the job.'],
        ['What does "portable" mean for a pension?', 'The account follows the person from job to job instead of staying with each employer.', 'Person, not job.'],
        ['Write a short paragraph: design one rule that would give a delivery rider a pension as secure as an employee’s.', 'Example: "Every platform pays a set share of each fare into the rider’s own portable account, the rider is enrolled automatically, and a basic pension paid from taxes sits under it."', 'Who pays, where, how sure?']],
      pxj: [['自営やプラットフォームの働き手の年金が小さくなりがちなのはなぜ？', '決まりが正社員向けにつくられ、一人で任意に払うことが多く、雇う人の分がなく、苦しい年にとぎれるから。', 'だれが払いこむ？'],
        ['Uber 対 Aslam 事件（2021年）で、イギリスの最高裁は何をなぜ判断した？', '運転手は働く人。ウーバーが報酬・契約の条件・乗車の受け入れ・評価・客との連絡を管理しているから。', '五つの管理。'],
        ['チリは2008年に年金制度に何を足した？', '税でまかなう連帯の柱：貧しいほうの60％への基礎の年金と、小さな口座の年金への上のせ。', '口座の下の床。'],
        ['仕事をよく変える人が年金の値うちを失いやすいのはなぜ？', '確定の決まりと最後の給料の式が、一つの会社での長い勤めに有利で、小さな口座が置き去りになるから。', '制度は仕事に残る。'],
        ['年金が「持ち運べる」とは？', '口座が会社ごとに残るのでなく、仕事から仕事へ本人についていくこと。', '仕事でなく人。'],
        ['短い段落で書く：配達員に正社員と同じくらい確かな年金を与える決まりを一つ考える。', '例：「どのプラットフォームも、運賃ごとに決まった割合を配達員自身の持ち運べる口座に払いこみ、配達員は自動で加入し、その下に税からの基礎の年金がある。」', 'だれが、どこへ、どれだけ確か？']]
    },
    las255u14: {
      w: ['Money saved at 25 has 40 years to grow; at 5 percent a year it roughly doubles every 14 years, so the deposits made between 25 and 35 (12,000 in total) end up adding about 69,000 by 65. Starting late cannot be fully made up by saving the same amount later, because the early years compound the longest.',
        null,
        'The UK regulator warns that pension scams often offer a guaranteed better return, use high-pressure sales, put money into unusual unregulated investments with complicated structures, and take several fees. A cold call about your pension is illegal in the UK and probably a scam; the safest answer is to hang up and check with a free official service.',
        'Japan’s basic pension rises for each month a person waits after 65, reaching 184 percent of the age-65 amount for those who start at 75 or later, about 84 percent more. Starting early, at 60, gives 76 percent. Once payment starts, the rate is fixed for life.',
        'Nobody knows how long they will live. A larger pension that lasts for life protects most in the case that would otherwise be worst: living to 95 with savings used up. If you die early you lose some payments, but then you also need nothing more; that is how insurance against a long life works.'],
      wj: ['25歳で貯めたお金には、40年ふえる時間がある。年5％なら約14年で2倍になるので、25〜35歳の預け入れ（合計1万2000）は、65歳までに約6万9000を足す。始めるのがおそいと、あとで同じ額を貯めても取りもどしきれない。早い年がいちばん長くふえるから。',
        null,
        'イギリスの監督機関は、年金の詐欺がよく、もっとよい利回りの保証、強いせかし、ふつうでない規制のない投資、お金の行き先が分かりにくい複雑なしくみ、いくつもの手数料をともなうと注意する。年金についての突然の電話はイギリスでは違法で、たぶん詐欺。いちばん安全なのは電話を切り、無料の公的な窓口で確かめること。',
        '日本の基礎年金は、65歳のあと待った月ごとに増え、75歳以降に始めた人は65歳の額の184％、つまり約84％増しになる。早く60歳で始めると76％。払いが始まると、その率は一生変わらない。',
        'だれも自分が何歳まで生きるか知らない。一生つづく大きな年金は、そうでなければいちばん悪いばあい、つまり貯えを使いきって95歳まで生きるときに、いちばん守ってくれる。早く亡くなれば受け取りの一部を失うが、そのときはもう何もいらない。これが長生きへの保険のしくみ。'],
      r: {
        1: ['Suppose your basic pension would be 1,000 a month if you start at 65. In your system it rises by the same amount for each month you wait, reaching 1,840 at 75 (as in Japan), and the rate is then fixed for life. About how much would you get each month if you start at 70?',
          'About 1,420',
          ['About 1,070', 'About 1,840', 'About 1,000, because only waiting to 75 counts'],
          '84 percent spread over 120 months is 0.7 percent a month; 60 months of waiting adds 42 percent, so 1,000 becomes about 1,420 for life. Whether it is worth it depends on health, other income to live on meanwhile, and how long you expect to live.']
      },
      rj: {
        1: ['65歳で始めれば基礎年金は月1,000とする。あなたの制度では待った月ごとに同じだけ増え、75歳で1,840になり（日本と同じ）、その率は一生変わらない。70歳で始めると、毎月およそいくら？',
          '約1,420',
          ['約1,070', '約1,840', '約1,000。75歳まで待たないと増えないから'],
          '84％を120か月に分けると月0.7％。60か月待つと42％増えるので、1,000は一生約1,420になる。それが得かどうかは、健康、待つあいだの暮らしのお金、どれだけ生きると見こむかによる。']
      },
      x: [['In Cicero’s On Old Age, Cato gives four reasons why old age is thought unhappy. Which is one of them?',
          'It withdraws us from active employments',
          ['It makes people richer than the young', 'It forbids people to vote', 'It ends all friendships'],
          'The four reasons are that old age withdraws us from active work, weakens the body, takes away nearly all physical pleasures, and is close to death. Cato answers each in turn, beginning with work: "great affairs" are done by deliberation, character and judgment, which old age keeps.'],
        ['In On Old Age, Cato admits that a wise man could not find old age easy "in the depths of poverty". What does he call "the arms best adapted to old age"?',
          'Culture and the active exercise of the virtues, kept up through life',
          ['A large fortune', 'Many children', 'A high public office'],
          'Cato concedes that money matters: poverty makes old age hard even for a philosopher. But wealth cannot make it pleasant for a fool. What carries a person through is a life of learning and good action built up over the years, a "harvest" that cannot fail in the last days.'],
        ['According to the UK Financial Conduct Authority, what should you think of a scheme offering to release cash from your pension before age 55?',
          'It is almost certainly a scam',
          ['It is a normal option for everyone', 'It is safe if the fee is high', 'It is required by law at 50'],
          'In the UK people can generally take money from a pension only from 55 (57 from 2028), except in cases such as poor health. Offers of early release usually cost large fees and can trigger a tax bill of up to 55 percent, and the money is often lost.']],
      xj: [['キケロ『老年について』で、カトーは老年が不幸だと思われる理由を四つあげる。そのうちの一つは？',
          '活動の仕事からひき離す',
          ['人を若者より金持ちにする', '投票を禁じる', 'すべての友情を終わらせる'],
          '四つの理由は、老年が活動の仕事からひき離す、体を弱める、体の楽しみをほとんどうばう、死に近い、というもの。カトーは一つずつ答える。まず仕事について：「大きな事」は、考えること・人がら・判断でなされ、老年はそれを持ちつづける。'],
        ['『老年について』で、カトーは、賢い人でも「貧しさのどん底」では老年を楽にすごせないと認める。では「老年にいちばん合う武器」とよぶものは？',
          '一生をとおして続けた、学びと徳のおこない',
          ['大きな財産', 'たくさんの子ども', '高い公の地位'],
          'カトーはお金が大事だと認める：貧しさは哲学者にさえ老年をつらくする。だが富も、愚か者の老年を楽しくはできない。人をささえるのは、年をかけて積んだ学びとよいおこないの人生で、最後の日々にもなくならない「実り」だという。'],
        ['イギリスの金融行動監視機構によると、55歳より前に年金からお金を引き出せるという話は、どう考えるべき？',
          'ほぼまちがいなく詐欺',
          ['だれでも使えるふつうの選び', '手数料が高ければ安全', '50歳で法律が求める'],
          'イギリスでは、病気などのばあいをのぞき、年金からお金を引き出せるのはふつう55歳から（2028年から57歳）。早い引き出しの話は、大きな手数料をとり、最大55％の税がかかることがあり、お金を失うことも多い。']],
      f: { tm: 'Example: "Four things work almost everywhere. Check your own record and plans so you know your pillars. Start saving early, even a little, because the first years compound the longest. Think carefully about when to claim: if you are healthy and can live on other money, waiting gives a larger income for life, which insures against living long. And guard against scams: no guaranteed high returns, no pressure, no cold calls. Cicero adds a fifth: build a life worth having in old age, not just the money."',
        tmj: '例：「どこでもほぼ効く四つのこと。自分の記録と制度を確かめ、自分の柱を知る。少しでも早く貯めはじめる。最初の年がいちばん長くふえるから。いつ受け取るかをよく考える：健康でほかのお金で暮らせるなら、待つと一生の収入が大きくなり、長生きへの保険になる。そして詐欺から身を守る：高い利回りの保証、せかし、突然の電話はあやしい。キケロは五つ目を足す：お金だけでなく、老年にもつ価値のある生き方を積むこと。」',
        refs: ['A. Lusardi and O. Mitchell (2014), The Economic Importance of Financial Literacy: Theory and Evidence, Journal of Economic Literature 52(1)', 'J. Shoven and S. Slavov (2014), Does It Pay to Delay Social Security?, Journal of Pension Economics and Finance 13(2)', 'H. Hershfield and others (2011), Increasing Saving Behavior Through Age-Progressed Renderings of the Future Self, Journal of Marketing Research 48'] },
      ...RD(src('Cicero, On Old Age (Cato Maior de Senectute, 44 BC), translated by E. S. Shuckburgh, sections 1–11 (from the opening dedication to Atticus to the end of the answer to the second charge, that old age weakens the body)', 'キケロ『老年について』（前44年、シャックバラの英訳）の第1〜11節（アッティクスへの献辞から、二つ目の非難「老年は体を弱める」への答えの終わりまで）', GB(2808), 50,
          'Copy the four reasons why old age is thought unhappy. What does Cato say about poverty in the story of the Seriphian? Which of his answers would still hold for a retiree today, and which depend on his being rich and powerful?',
          '老年が不幸だと思われる四つの理由を書きうつす。セリポス島の人の話で、カトーは貧しさについて何と言う？ 彼の答えのうち、今の引退者にもあてはまるのはどれで、彼が豊かで力があったからこそのものはどれ？'),
        src('Cicero, On Old Age, translated by E. S. Shuckburgh, sections 18–20 (influence as the reward of earlier conduct; the fourth charge, the nearness of death; "no fixed borderline for old age")', 'キケロ『老年について』（シャックバラの英訳）の第18〜20節（前の行いの報いとしての重み、四つ目の非難「死に近い」、「老年に決まった境はない」）', GB(2808), 17,
          'What, according to section 18, gives an old person influence? How does Cato answer the fear of death? What does he mean by "no fixed borderline for old age", and how could it apply to choosing when to retire?',
          '第18節によると、年よりに重みを与えるのは何？ カトーは死の恐れにどう答える？「老年に決まった境はない」とはどういう意味で、いつ引退するかを選ぶことにどうあてはめられる？'),
        src('Japan Pension Service, "Old-age Basic Pension" (English page)', '日本年金機構「老齢基礎年金」の英語のページ', 'https://www.nenkin.go.jp/international/english/japanese-system/benefit/oldage_basic.html', 7,
          'How many years of coverage are needed to receive the pension? How much is the full annual amount for 40 years of contributions? What percentage do you receive if you start at 60, and from 75? Can you change your mind after payment starts?',
          '年金を受け取るには何年の加入が必要？ 40年払ったときの1年の満額は？ 60歳で始めると何％、75歳からだと何％？ 払いが始まったあとで考えを変えられる？'),
        src('Financial Conduct Authority (UK), ScamSmart, "Pension scams"', 'イギリス金融行動監視機構 ScamSmart「年金の詐欺」', 'https://www.fca.org.uk/scamsmart/how-avoid-pension-scams', 7,
          'List the warning signs. What should you do if someone cold-calls you about your pension? Which of these warnings would apply in your own country?',
          '危険のサインをあげる。年金について突然電話がきたらどうする？ このうち、自分の国にもあてはまる注意はどれ？'),
        tb('cm', '6.5', 'Making a Personal Budget', '6-5-making-a-personal-budget', 32,
          'Make a monthly budget for an imaginary person, using the section’s categories. Where does saving for retirement go in the budget, and what share would you give it?',
          '節の分け方で、架空の人の1か月の予算をつくる。引退への貯めは予算のどこに入る？ どれだけの割合にする？'),
        tb('pf', '8.5', 'Equal Payments with a Financial Calculator and Excel', '8-5-equal-payments-with-a-financial-calculator-and-excel', 21,
          'Using the section’s method (or the Excel function FV), how much will 100 a month at 5 percent grow to over 40 years and over 30 years? How much a month would you need to save from 35 to reach the same amount as someone who starts at 25?',
          'この節のやり方（または Excel の FV 関数）で、毎月100を5％で40年と30年貯めるといくらになる？ 25歳から始める人と同じ額に35歳からとどくには、毎月いくら貯める必要がある？')),
      px: [['Saving 100 a month at 5 percent from 25 gives about 150,000 at 65; from 35 about 83,000. Why so different?', 'The first ten years’ deposits compound for the longest time.', 'Doubling time ≈ 14 years.'],
        ['In Japan, what share of the age-65 pension do you get if you start at 60, and at 75?', '76 percent at 60; 184 percent at 75 or later, fixed for life.', 'Down 24, up 84.'],
        ['Name three warning signs of a pension scam.', 'A guaranteed better return; high-pressure sales; unusual unregulated investments (also complicated structures, many fees, cold calls).', 'Too good, too fast.'],
        ['Why is waiting to claim a kind of insurance?', 'It gives a larger income for life, which protects most if you live very long.', 'The bad case is a long life.'],
        ['What are Cicero’s four reasons why old age is thought unhappy?', 'It withdraws us from work, weakens the body, takes away physical pleasures, and is near death.', 'Work, body, pleasure, death.'],
        ['Write your own five-point retirement plan in a short paragraph.', 'Example: "Check my public record each year; save 10 percent from now into a low-cost account; never answer cold calls; decide when to claim at 60 based on health; keep learning and friends."', 'Record, save, protect, claim, live.']],
      pxj: [['25歳から毎月100を5％で貯めると65歳で約15万、35歳からだと約8万3000。なぜこんなにちがう？', '最初の10年の預け入れが、いちばん長くふえるから。', '2倍になる時間は約14年。'],
        ['日本で60歳に始めると、65歳の年金の何％？ 75歳だと？', '60歳で76％、75歳以降で184％。一生変わらない。', '24下がり、84上がる。'],
        ['年金の詐欺の危険のサインを三つあげる。', 'もっとよい利回りの保証、強いせかし、ふつうでない規制のない投資（ほかに複雑なしくみ、いくつもの手数料、突然の電話）。', 'うますぎ・早すぎ。'],
        ['受け取りを待つことが、一種の保険になるのはなぜ？', '一生の収入が大きくなり、とても長く生きたときにいちばん守ってくれるから。', '悪いばあいは長生き。'],
        ['キケロがあげる、老年が不幸だと思われる四つの理由は？', '仕事からひき離す、体を弱める、体の楽しみをうばう、死に近い。', '仕事・体・楽しみ・死。'],
        ['自分の引退の計画を五つの点で、短い段落に書く。', '例：「毎年公的な記録を確かめる。今から10％を手数料の安い口座に貯める。突然の電話には答えない。60歳で健康を見ていつ受け取るか決める。学びと友だちを続ける。」', '記録・貯め・守り・受け取り・生き方。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las255', '2027-04', {
  "las255u1": {
    1: ["How was the first national old-age insurance paid for?","Workers and employers paid in, and the state added a subsidy",["Only the state paid for it, using new taxes on goods imported from abroad","Each worker saved alone in a private bank account","Churches collected gifts and shared them with the old"],"Under Bismarck, workers and employers paid contributions and the state added a subsidy; the pension started at age 70."]
  },
  "las255u4": {
    3: ["Ida May Fuller paid in about 25 dollars and collected nearly 23,000. What does her case show?","The first retirees got far more than they paid, funded by later workers",["Social Security pays back exactly what each person saved","The program ran out of money in its very first year and had to be closed down","Only people who paid in for decades could collect anything"],"In a pay-as-you-go system, early retirees are paid by current workers, so they can receive much more than they put in."]
  },
  "las255u10": {
    4: ["What happened when the UK made workplace pension saving automatic, with a choice to opt out?","The share of employees saving rose from about half to about 88%",["Most workers opted out, so the share of savers fell sharply","Saving stayed the same, since people simply dislike pensions","Saving rose only among the very richest group of workers, who saved anyway"],"Good defaults help people do what they themselves already want; enrolment rose to about 88 percent."]
  }
}, {
  "las255u1": {
    1: ["はじめての国の老齢保険は、どうやってお金をまかなった？","働く人と雇う人が払い、国が補助を足した",["国だけが、外国からの輸入品にかけた税から払った","働く人がそれぞれ、銀行に1人で貯めた","教会が寄付を集めて、お年寄りに分けた"],"ビスマルクのもとで、働く人と雇う人が保険料を払い、国が補助を足した。年金は70歳から。"]
  },
  "las255u4": {
    3: ["アイダ・メイ・フラーは約25ドル払い、約2万3000ドルを受け取った。この例が示すのは？","最初の受給者は、あとの働き手のお金で、払ったよりずっと多く受け取った",["社会保障は、一人ひとりが貯めた分をそのまま返す","この制度は、最初の年にお金がなくなり、すぐにやめることになってしまった","何十年も払った人しか、何も受け取れなかった"],"賦課方式では、初めの受給者は今の働き手のお金で払われるので、払った額よりずっと多く受け取れる。"]
  },
  "las255u10": {
    4: ["イギリスが職場の年金を自動加入（やめることもできる）にすると、何が起きた？","年金を貯める人の割合が、約半分から約88%に上がった",["ほとんどの人がやめて、貯める人が大きくへった","人は年金がきらいなので、何も変わらず、貯める人はほとんどふえなかった","いちばん豊かな人たちの間でだけ、貯める人がふえた"],"よい初期設定は、人がもともとしたいことを助ける。加入は約88%まで上がった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las255', '2027-04', {
  "las255u1": { q: {
    0: "A life annuity bought from an insurance company when she was young, which now pays her a steady income every month until she dies",
    2: "Farms became much more productive, so families no longer needed to care for their old members and sent them away to the cities instead",
    4: "To lower all taxes for factory owners and landowners so that the economy would grow"
  }, x: {
    1: "The state should forbid private saving for old age altogether, because a pension paid by the government makes any personal savings completely unnecessary for workers",
    2: "Insurance was unknown until 1889, so before Bismarck no one in Europe had ever pooled money to help people in their old age"
  } },
  "las255u2": { q: {
    1: "It pays only if you die early, giving the money to your family as a lump sum to help them after you are gone",
    2: "The old-age dependency ratio, which says that there are fewer workers for each retired person, so Mina should keep her money in cash"
  }, x: {
    0: "Add thirty years to his present age, because most men of that time lived about thirty years more after reaching age thirty"
  } },
  "las255u3": { q: {
    0: "Company bonuses that are paid out to every worker at the end of each year, based on the profits of the firm",
    2: "It makes pensions completely free for everyone, because the costs cancel out",
    3: "A company bonus paid once a year to long-serving workers in the private sector",
    4: "Only family support, with no state pension and no funds at work for anyone"
  }, x: {
    0: "Handing all of their savings to the state, which would then decide how much each family should receive in old age",
    1: "Investing in shares for the government so that the budget grows each year, and paying a bonus to every retiree whatever their wealth or income may be"
  } },
  "las255u4": { q: {
    2: "Wages stop growing immediately, because employers must hand over all of their profits to the new pension funds",
    4: "When few people work and wages fall each year"
  }, x: {
    0: "A flat pension, exactly the same for everyone, whatever they earned during their working life and however many years they paid into it",
    1: "They ended the payroll tax for good and paid all pensions out of the large reserve that had been built up before the war, so no worker paid anything"
  } },
  "las255u5": { q: {
    2: "Fewer women in work, so that more of them can care for their parents"
  }, x: {
    0: "By 2030, when the number of children will start to fall in every country of the world",
    1: "It rises to 90 percent, while the share under 20 falls to almost zero in every one of those countries by 2054"
  } },
  "las255u6": { q: {
    0: "Only the contribution, which is the same fixed amount for every worker each month",
    1: "Nobody, because the account value is guaranteed by the government and the employer together, whatever happens to the markets or to his health",
    2: "It removes all market risk, because the money is kept safe in a bank account",
    4: "Nothing at all; the employer makes every choice for them"
  }, x: {
    0: "It created the first 401(k) accounts, which let workers move their savings from one employer to the next without any loss at all, and so ended defined benefit plans",
    1: "Account-type plans are spread evenly across all families, so most families now rely mainly on their own 401(k) accounts rather than on Social Security for retirement"
  } },
  "las255u7": { q: {
    0: "Both have the same replacement rate of 900, because each receives 900 less than they earned, so neither pension replaces a larger share",
    2: "It is a calculation mistake that nobody has ever fixed",
    4: "Pensions rise every day with the prices of goods in the shops, so the figures are always out of date"
  }, x: {
    0: "The interest rate earned each year by the pension funds of each country, compared with the rate of inflation and with the returns of other funds in the EU",
    1: "Prices of goods fall to zero after age 65, because older people receive everything they need for free from the state, so they need no income at all"
  } },
  "las255u8": { q: {
    1: "Japan and Korea",
    2: "They all have no public pension at all and leave saving to each family",
    4: "They ignore all data and are based only on the opinions of a few experts who visit each country once"
  }, x: {
    0: "Sustainability does not matter for pensions, because a system that pays well today will always be safe in the future as well",
    1: "Thinking that retirement begins at age 50, so that people stop working far too early and run out of money long before they die, because they never check their balance"
  } },
  "las255u9": { q: {
    0: "Shares never fall in value, so the fund can never lose any money",
    2: "Keep all money in cash in the bank so that politicians can never use it",
    4: "Fund A, because you know your own employer best, and putting all of your money in one company you understand is always safer than spreading it"
  }, x: {
    0: "Keep all the money in cash in a bank account, so that its value never goes up or down whatever happens in the markets",
    1: "Sell whenever the price falls, because a falling price is always a sure sign that the investment will soon lose all of its value"
  } },
  "las255u10": { q: {
    0: "Saving far too much for old age and spending too little on today’s needs",
    1: "Workers got a free trip abroad if they agreed to join the plan that year",
    2: "The government saves for them from their taxes each year instead",
    3: "Longevity risk: the fear of living longer than her own savings will last"
  }, x: {
    0: "Height, weight, age and income, which together decide how much a person wants to spend today rather than save, as Fisher measured in a large survey of workers",
    1: "As someone the king must pay in full, because every labourer has a right to help whatever choices he made"
  } },
  "las255u11": { q: {
    0: "Bolder investment always closes any gap, so the government is right that nothing else needs to change, whatever the size of the shortfall or the age of the population",
    1: "To make pensions illegal for people who live past the average age, so that the system saves money on the oldest people",
    2: "It doubles pensions during a crisis so that retirees are always protected"
  }, x: {
    0: "Contributions are automatically doubled for all workers until the ratio goes back above 1, while pensions keep rising at the usual rate",
    1: "To pay pensions only to people who live past 90, so that the system saves money on everyone else who dies before reaching that age"
  } },
  "las255u12": { q: {
    0: "Poverty cannot be measured among older people, so no one really knows how many are poor",
    3: "They all retire at 40 and so pay in for far fewer years than most men do",
    4: "A ban on pensions for people who are still working"
  } },
  "las255u13": { q: {
    0: "They always earn much more than employees, so they do not need a pension at all when they reach old age",
    4: "In country B she cannot change jobs at all, so she stays in one company for her whole career and earns a higher salary there"
  }, x: {
    0: "Drivers own their own cars and pay for all of the fuel and repairs themselves"
  } },
  "las255u14": { q: {
    0: "Saving is useless, because prices always rise faster",
    2: "Giving you time to think before deciding, and advice from an expert",
    4: "It removes all taxes on the pension forever, so the whole amount is kept"
  }, x: {
    1: "Many children and a large house in the city to live in with them all"
  } }
}, {
  "las255u1": { q: {
    0: "若いころに保険会社から買った終身年金で、毎月決まった額が死ぬまで届き、それだけで暮らせる",
    4: "軍隊をなくし、そのお金を工場の持ち主にわたして、国の経済を大きくすること"
  }, x: {
    1: "賃金で働く人は、だれも貯金できない。だから国の年金があってもなくても、貧しい人の貯め方は何も変わらないと答えた",
    2: "年よりは収入がいらなくなった。家族がみな世話をするようになり、どの時代にも同じ形が続いた"
  } },
  "las255u2": { q: {
    1: "毎年貯金を2倍にして、長生きしたときに使える額をふやす",
    2: "高齢者の扶養の比率。働く人一人あたりの年よりの数がふえるので、お金は手元においたほうがよい",
    3: "国がお金を余分に刷って、長く生きた人にだけ、毎年まとめてわたす",
    4: "10年だけ払われ、そのあとは止まってしまうから"
  } },
  "las255u3": { q: {
    0: "家族の支えだけで、子どもが親を養うことが前提になっている",
    2: "年金がただになるので、だれも保険料を払わなくてよくなり、国の負担もなくなるから",
    3: "株の取引所で売り買いされる、年金の基金そのものの株",
    4: "家族の支えだけで、国の年金も職場の基金もなく、子どもが親を養う"
  }, x: {
    0: "貯金を全部国にわたして、国が老後のお金の分け方を、一人ひとりのかわりに決めること",
    1: "政府のために株に投資して予算をふやすことと、資産に関係なく全員にボーナスを払うこと"
  } },
  "las255u4": { q: {
    2: "高齢者がもらった年金を、すべて国に返さなければならなくなるからだ"
  }, x: {
    0: "全員同じ額の年金で、かせいだ額や働いた年数とはまったく関係がなく、かせぎの多い人も少ない人も同じだけ受け取る",
    1: "給与税をずっとなくし、すべての年金を戦争の前にためた大きな積立金から払うことにした"
  } },
  "las255u5": { q: {
    2: "引退の年を下げて、若い人に仕事をゆずる"
  }, x: {
    0: "2030年までに。どの国でも子どもの数が急にへり始めるから",
    1: "約17％のままでほとんど変わらず、20歳未満の割合も21％のままで、人口の形はそのまま続く"
  } },
  "las255u6": { q: {
    0: "株の利回りだけで、年金の額は市場しだいで毎年変わる",
    4: "何も求めず、会社がすべて決めてくれること"
  }, x: {
    0: "最初の401(k)の口座をつくり、働き手が会社を変えても貯えをそのまま持っていけるようにした。それで確定給付の年金はなくなり、保険の公社もいらなくなった",
    1: "口座型は全家族に同じように広がっていて、多くの家族は社会保障年金より、自分の401(k)の口座に大きくたよっている"
  } },
  "las255u7": { q: {
    0: "二人とも代替率は900で同じ。どちらも前の稼ぎより900少なく受け取るので、おきかえる割合にちがいはない",
    4: "年金が毎日上がるので、公表の数字がすぐに古くなってしまうから"
  }, x: {
    0: "それぞれの国の年金基金が、毎年の運用で得る利子の率と、物価の上がり方との差",
    1: "どうせ年金はいつも前の稼ぎの100％払われるので、目安の数字は気にしなくてよく、暮らしは何も変わらないから"
  } },
  "las255u8": { q: {
    2: "みな公的年金がまったくなく、老後の貯えはそれぞれの家族にまかせている",
    4: "データを見ないで、数人の専門家の意見だけで、それぞれの国の点数を決めているから"
  }, x: {
    0: "年金に持続性は関係ない。今よく払う制度は、あとまでいつも安全なので、重みのつけ方で順位は変わらない",
    1: "退職積立は税の一種で、一度払うと引退しても取りもどせず、国がずっと持っておくお金だと思いこむこと"
  } },
  "las255u9": { q: {
    0: "株は決して下がらないので、基金が損をすることがまったくないから",
    1: "手数料は関係なく、どの基金でも40年で同じだけふえる",
    2: "すべて現金で銀行に持ち、だれも使えないようにしておく",
    4: "A。自分の会社のことをいちばんよく知っているので、一つの会社の株に集めたほうが、分けるよりずっと安全だから"
  }, x: {
    0: "全部を現金でもち、銀行にあずけたままにして、株や債券には一円も入れないようにと、管財人に強くすすめた",
    1: "値段が下がったらいつもすぐに売る。値段が下がるのは、その投資の価値がなくなっていくしるしなので、待ってはいけない"
  } },
  "las255u10": { q: {
    0: "老後のために貯めすぎて、今日の暮らしをまったく楽しめないこと",
    1: "基金の数をへらして、新入社員がえらびやすくした",
    3: "銀行への不信と、お金をどこにもあずけたくないという強い気持ち"
  }, x: {
    0: "宗教・言葉・気候の三つで、それが国ごとの貯め方のちがいと、今の収入の好み方を決め、個人の事情は関係ないとした",
    1: "海へ送るべき人として。教区の外へ出し、遠い船の上で仕事をさせる"
  } },
  "las255u11": { q: {
    0: "大胆な運用なら、どんな不足もうまる。だから政府の言うとおり、ほかに何も変える必要はなく、保険料も給付も支給の年も、すべてそのままでよい",
    1: "毎年その年を少しずつ下げていき、みんなが早く年金をもらえるようにするため",
    2: "制度を永久に閉じて、まったく新しい年金の制度にうつる",
    3: "年金をなくして、老後のことはすべてそれぞれの家族にまかせる"
  } },
  "las255u12": { q: {
    0: "貧困は正しく測れないので、本当は高齢者はそれほどまずしくないから",
    3: "40歳で引退するので、保険料を払う年が男性よりずっと少ないから",
    4: "まだ働いている人への年金の支払いを、法律で禁じること"
  }, x: {
    0: "こない。一度しっかり稼げば、そのあとは一生安全で、欠乏はもう来ないから",
    1: "最後の給料の70％を保証する、全員のための個人年金の口座をつくること"
  } },
  "las255u13": { q: {
    0: "いつも社員よりずっと多くかせいでいるので、年金そのものがいらないから",
    3: "年金は30歳で終わり、そのあとは受け取れないから",
    4: "国 B では仕事を変えられないので、一つの会社に長くいることになり、そのぶん給料が上がっていき、年金も大きくなるから"
  } },
  "las255u14": { q: {
    0: "貯めてもむだで、早く使ったほうがよいこと",
    2: "決める前に、家族とゆっくり考える時間を十分にくれること",
    4: "待てば、年金にかかるすべての税が一生ずっとなくなるから"
  }, x: {
    1: "大きな財産と、世話をしてくれる多くの子ども"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las255', '2027-04', {
  "las255u1": {"now":["Some older people still rely on their children or keep working into old age.","Before pensions, old age meant work, family support or poverty. Many places still lack strong pension coverage."],"nowj":["お年寄りの中には、今も子どもにたよったり、老後まで働き続けたりする人がいる。","年金ができる前、老後は仕事、家族の支え、貧困のどれかだった。今も多くの地域で、年金の保障は弱い。"]},
  "las255u2": {"now":["A retiree worries about running out of savings if they live past 95.","Not knowing how long you'll live makes saving hard. Annuities and pensions still insure against living long."],"nowj":["退職した人が、95歳をこえて生きたら貯金が尽きると心配する。","何歳まで生きるかわからないので、貯めるのはむずかしい。年金型の保険と年金は今も、長生きのリスクに備える。"]},
  "las255u3": {"now":["A worker has a national pension, a company pension and personal savings.","The World Bank's pillar model mixes public, occupational and private sources. Most systems still combine several pillars."],"nowj":["働く人が、国の年金、会社の年金、個人の貯金を持つ。","世界銀行の柱のモデルは、公的、職域、個人の財源を組み合わせる。多くのしくみは今も、いくつかの柱を組み合わせる。"]},
  "las255u4": {"now":["Young workers' contributions pay for today's retirees.","Pay-as-you-go systems depend on the number of workers per retiree. Funding debates still compare it with saving ahead."],"nowj":["若い働き手の保険料が、今の退職者の年金を支払う。","賦課方式は、退職者1人あたりの働き手の数にかかっている。財源の議論は今も、積立方式とくらべる。"]},
  "las255u5": {"now":["News reports that fewer workers will support each retiree in the future.","Fewer births and longer lives strain pensions. Aging societies still face this squeeze."],"nowj":["ニュースが、将来は退職者1人を支える働き手が減ると伝える。","出生の減少と長寿が年金を圧迫する。高齢化する社会は今も、この板ばさみに直面する。"]},
  "las255u6": {"now":["A new job offers a pension based on investment returns, not a fixed amount.","Defined contribution plans shift risk from employers to workers. Who carries the risk is still a key choice."],"nowj":["新しい職場が、決まった額でなく運用成績で決まる年金を用意する。","確定拠出型は、リスクを雇い主から働き手に移す。だれがリスクを負うかは今も、大事な選択だ。"]},
  "las255u7": {"now":["You check how much of your current income a pension would replace.","The replacement rate compares pension to earnings. It is still the simplest way to judge adequacy."],"nowj":["今の収入の何割を年金が置きかえるかを確かめる。","所得代替率は、年金を稼ぎとくらべる。今も、十分かどうかを判断するいちばん簡単な方法だ。"]},
  "las255u8": {"now":["A report ranks countries' retirement systems, and yours is in the middle.","Mercer's index compares adequacy, sustainability and integrity. Rankings still show where systems are weak."],"nowj":["報告書が各国の退職のしくみを順位づけし、自分の国は真ん中だ。","マーサーの指数は、十分さ、持続性、信頼性をくらべる。順位は今も、しくみの弱いところを示す。"]},
  "las255u9": {"now":["A national pension fund invests in stocks and bonds around the world.","Large funds like Japan's GPIF invest for long-term returns. How pension money is invested still affects future benefits."],"nowj":["国の年金基金が、世界中の株や債券に投資する。","日本のGPIFのような大きな基金は、長期の利回りのために運用する。年金のお金の運用は今も、将来の給付に影響する。"]},
  "las255u10": {"now":["A company auto-enrolls workers in a pension plan, and savings rise.","Present bias makes people under-save, so defaults help. Automatic enrollment still boosts saving."],"nowj":["会社が働き手を年金に自動加入させ、貯蓄が増える。","現在バイアスで人は貯め足りないので、初期設定が助けになる。自動加入は今も、貯蓄を増やす。"]},
  "las255u11": {"now":["A government debates raising the pension age or contributions.","Reforms use four levers: contributions, benefits, retirement age and funding. Every country still pulls these levers."],"nowj":["政府が、年金の開始年齢や保険料を上げるかを議論する。","改革は、保険料、給付、退職年齢、財源の4つのレバーを使う。どの国も今も、これらのレバーを引く。"]},
  "las255u12": {"now":["Many older people live in poverty despite a large pension system.","Gaps in coverage leave some without enough. A basic safety floor is still needed."],"nowj":["大きな年金のしくみがあっても、多くのお年寄りが貧困にある。","保障のすき間が、十分でない人を残す。最低限の安全網は今も必要だ。"]},
  "las255u13": {"now":["Freelancers and gig workers find they have little pension coverage.","Pensions were built for long full-time jobs. New work forms still need new pension designs."],"nowj":["フリーランスやギグワーカーが、年金の保障が少ないと気づく。","年金は、長い正社員の仕事のために作られた。新しい働き方には今も、新しい年金の設計が要る。"]},
  "las255u14": {"now":["A young worker starts a small automatic monthly saving for retirement.","Knowing your pillars and starting early helps almost everywhere. Personal planning still fills gaps in public systems."],"nowj":["若い働き手が、退職に向けて毎月少額の自動積立を始める。","自分の柱を知り、早く始めることは、ほとんどどこでも役立つ。個人の計画は今も、公的なしくみのすき間を埋める。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las255', '2027-04', {
  "las255u2": {"0":["A retiree has used up her savings but will probably live many more years. What is longevity risk?","The risk of living longer than your money lasts",["The risk of dying young","The risk of a stock market crash","The risk of losing your job at 40"],"Longevity risk is not the risk of dying but of living longer than your savings. You cannot know your own length of life, so if you plan for the average you have about an even chance of running out of money while you are still alive and too old to work."],"1":["A 65-year-old fears running out of money in very old age. How does a life annuity protect against longevity risk?","It pays every month for as long as you live, using money pooled from many people",["It pays only if you die early, giving the money to your family as a lump sum to help them after you are gone","It doubles your savings every year","It lets you withdraw everything at once"],"A life annuity turns a lump sum into payments that last as long as you live. The insurer can promise this because it pools many buyers: the money not paid to those who die early pays those who live long."],"3":["In one pension pool, one member dies at 70 and another lives to 100. How does pooling help those who live long?","Money left by those who die early pays those who live long",["Everyone gets back exactly what they paid","The government prints extra money","Nobody receives anything"],"In a pool, nobody knows who will live long, so all pay the same price based on the average. The payments that stop when some members die early remain in the pool and keep paying those who live longer. Each person needs to save only for an average life, not for the longest possible one."]},
  "las255u3": {"2":["A worker plans for old age with a public pension, a company plan and her own savings. Why is it useful to have several pillars?","Each source faces different risks, so mixing them spreads risk",["It makes pensions completely free for everyone, because the costs cancel out","It removes the need to work","One pillar is always illegal"],"Each source of old-age income can fail for a different reason: a pay-as-you-go pension can be cut when the population ages, savings can be hit by markets or inflation, and family support can fade when children move away. Mixing several sources spreads these risks, as a mixed portfolio does."]}
}, {
  "las255u2": {"0":["退職した人が貯金を使いきったのに、まだ何年も生きそうだ。長生きのリスク（長寿リスク）とは？","お金より長く生きてしまうリスク",["若くして亡くなるリスク","株が暴落するリスク","40歳で仕事を失うリスク"],"長生きのリスクは、死ぬことではなく、貯金より長く生きること。自分の寿命は分からないので、平均で計画すると、まだ生きていて働けない年なのにお金がなくなる見こみが、ほぼ半分ある。"],"1":["65歳の人が、ずっと年をとってからお金が尽きるのをおそれている。終身年金は、長生きのリスクをどう防ぐ？","多くの人から集めたお金で、生きているかぎり毎月払う",["早く亡くなったときだけ払う","毎年貯金を2倍にして、長生きしたときに使える額をふやす","一度に全部引き出せる"],"終身年金は、まとまったお金を、生きているかぎり続く支払いにかえる。保険会社がこれを約束できるのは、たくさんの買い手を集めているから：早く亡くなった人に払わなかったお金で、長く生きる人に払う。"],"3":["ある年金のプールで、1人は70歳で亡くなり、もう1人は100歳まで生きる。プールは、長く生きる人をどう助ける？","早く亡くなった人が残したお金が、長く生きた人に払われる",["みんな払った額をちょうど受け取る","国がお金を余分に刷って、長く生きた人にだけ、毎年まとめてわたす","だれも何も受け取らない"],"集まりの中では、だれが長生きするか分からないので、全員が平均にもとづく同じ値段を払う。早く亡くなった人の支払いが止まった分は集まりに残り、長く生きる人に払われ続ける。一人ひとりは、いちばん長い寿命ではなく、平均の寿命の分だけ貯めればよい。"]},
  "las255u3": {"2":["働く人が、公的年金・会社の年金・自分の貯金で老後を計画する。いくつもの柱を持つのが役に立つのはなぜ？","源ごとにちがうリスクがあり、組み合わせるとリスクが分かれるから",["年金がただになるので、だれも保険料を払わなくてよくなり、国の負担もなくなるから","働く必要がなくなるから","1本の柱はいつも違法だから"],"老後の収入のもとは、それぞれちがう理由で弱ることがある：賦課方式の年金は高齢化で減らされ、貯金は市場や物価上昇にやられ、家族のささえは子どもが遠くへ行くと薄れる。いくつかを組み合わせると、混ぜた投資と同じように危険が分かれる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las255', '2027-04', {"las255u4":{"1":["In a pay-as-you-go pension, today's workers' contributions pay today's retirees. If the number of workers grows 1 percent a year and real wages grow 2 percent a year, roughly what return does each generation implicitly get?","About 3 percent a year",["Whatever the stock market returns that year, because the pension fund buys shares with the money","Only the inflation rate","Zero"],"Henry Aaron (1966), building on Paul Samuelson, showed the implicit return is roughly population growth plus real wage growth. When births fall and growth slows, the return shrinks."]},"las255u7":{"1":["Across OECD countries, a full-career worker's net pension from mandatory schemes is on average about 63 percent of their take-home pay. If someone took home 1,000 a month before retiring, about how much would that average give them?","About 630 a month",["About 1,000, because a pension is meant to keep exactly the same income as before retiring","About 200","About 1,630"],"The OECD's Pensions at a Glance 2025 gives about 63 percent on average, a bit less than two thirds, with a huge range from under 35 percent to 85 percent or more."]},"las255u14":{"3":["In Japan, the basic pension grows by 0.7 percent for each month you wait to claim it after age 65. If you wait until 75, about how much larger is it?","About 84 percent larger",["About 7 percent larger, because 0.7 percent is added once for each of the ten years","About 8.4 percent larger","It stays the same"],"10 years is 120 months; 120 × 0.7 percent = 84 percent, so 184 percent of the age-65 amount. Once payment starts, the rate is fixed for life."]}}, {"las255u4":{"1":["賦課方式の年金では、今の働き手の保険料が今の年金を払う。働き手の数が1年に1％、実質賃金が1年に2％伸びるなら、各世代の見えない利回りはおよそ？","1年に約3％",["年金のお金で株を買うので、その年の株の利回りと同じ","物価の上がり方だけ","ゼロ"],"ヘンリー・アーロン（1966年）は、サミュエルソンをもとに、見えない利回りがおよそ人口の伸び＋実質賃金の伸びになると示した。生まれる子がへり成長がおそくなると、利回りはちぢむ。"]},"las255u7":{"1":["OECD の国の平均で、満期まで働いた人の義務の制度からの手取りの年金は、手取りの稼ぎの約63％。退職前に月1000の手取りがあった人は、この平均でおよそいくら受け取る？","月約630",["年金は退職前とまったく同じ収入を保つためのものなので、約1000","約200","約1630"],"OECD『図表で見る年金2025』によると平均約63％で、3分の2より少し少ない。国によって35％未満から85％以上まで大きくちがう。"]},"las255u14":{"3":["日本の基礎年金は、65歳のあと受け取りを待つ1か月ごとに0.7％ずつふえる。75歳まで待つと、およそどれだけ大きくなる？","約84％大きくなる",["10年の1年ごとに0.7％が1回ずつ足されるので、約7％","約8.4％","変わらない"],"10年は120か月。120 × 0.7％ ＝ 84％なので、65歳の額の184％。払いが始まると、その率は一生変わらない。"]}});

/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」：手順・決まり・見方の番号や順番を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（tools/learn.js ③順番。中身・答えの考えはそのまま） */
TW_EDR('las255', '2027-04', {"las255u3":{"3":["In a country with small formal pensions, a planner wants to know how older people really get by. Following the five-pillar view, what should she count besides pensions and savings?","Help from family, owning a home and health care outside money markets",["The size of the public pension and the payroll tax rate","The prices of shares on the country's stock exchange","The yearly bonuses paid by large private companies"],"In the World Bank's five-pillar scheme, the fourth pillar is support that does not come through financial markets: help from family, owning a home, health care and other social services. It matters most where formal pensions are small."]}}, {"las255u3":{"3":["公的な年金が小さい国で、ある計画者が、お年寄りが実際にどう暮らしているかを知りたい。五つの柱の見方に沿うと、年金と貯金のほかに何を数えるべき？","家族の助け、持ち家、医療など、お金の市場の外の支え",["公的年金の大きさと、給料からとる保険料の率","その国の株の取引所での、会社の株の値段","大きな民間の会社が毎年はらうボーナスの額"],"世界銀行の五つの柱では、第4の柱は金融市場を通らないささえ：家族の助け、持ち家、医療やほかの社会サービス。正式な年金が小さい所ほど大事になる。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las255', '2027-04', {
  "las255u1": {"3":["Germany's first national pension began at age 70, at a time when few people lived that long. If people live much longer but the starting age stays the same, what happens?","Pensions are paid for more years, so the system costs more",["Pensions are paid for fewer years, so the system costs less","Nothing changes, because the starting age has not moved","Workers pay in for longer, so the cost takes care of itself"],"A pension is a promise for the rest of a life. When lives get longer, the same starting age means more years of payment, so countries debate changing the age, the payments or the amount."]}
}, {
  "las255u1": {"3":["ドイツのはじめての国の年金は70歳からで、当時そこまで長生きする人は少なかった。始まる年齢が同じまま、人がずっと長生きするようになると、どうなる？","年金を払う年数がふえ、制度にかかるお金が大きくなる",["年金を払う年数がへり、制度にかかるお金が小さくなる","始まる年齢が同じなので、かかるお金は何も変わらない","働く人が払う年数ものびるので、お金はしぜんに足りる"],"年金は、残りの一生についての約束。長生きになると、同じ年齢から始めても払う年数がふえる。だから国は、始まる年齢・保険料・年金の額をどうするかを話し合う。"]}
});
// 国や社会の統計・議員の数を覚えるだけの問いを、考える問いに（2026-12-27 本人がカードで「統計と議員の数を直す」）。数字は「なぜ」に回す
TW_EDR('las255', '2027-04', {
  "las255u5": {"3":["For more than 150 years, experts have named a limit to average life expectancy, and the record has later passed it. What is the safest way to plan a pension system?","Prepare for longer lives, and adjust the rules as data comes in",["Use the newest limit, because the latest expert must be right","Assume that lives stop getting longer from the present year on","Assume that people will live forever, because no limit exists"],"The record life expectancy has risen by about three months a year since the mid-1800s. A steady past trend is not a promise, but plans that assumed a stop have often failed."],"4":["In a pay-as-you-go pension, today's workers pay for today's retired people. If the number of retired people per worker rises, which statement is correct?","The same pension needs a higher payment from each worker",["The same pension needs a lower payment from each worker","The payments stay equal, because each person saves alone","The pension rises by itself, because more people receive it"],"Across OECD countries, about 52 people aged 65 or older per 100 working-age people are expected by 2050, against about 33 now. The other choices are lower pensions, longer working lives or more workers."]},
  "las255u7": {"3":["Country A's required pension replaces a small part of pay, yet its older people live well. Country B's replaces more, yet more of them are poor. What could explain this?","In A, people also have workplace pensions or savings of their own",["In A, older people pay more tax than the people who still work","In B, the required pension is paid to people who never retire","In B, the replacement rate was counted in a different currency"],"Across the OECD the average replacement rate is about 63 percent from required plans and about 69 percent when voluntary plans are counted. One pillar does not show the whole income of older people."]},
  "las255u12": {"1":["A country starts to count the years a parent spent raising small children as years in the pension system. Whose pension is this most likely to raise?","Parents who left paid work for a time to care for a child",["Parents who paid others for care and kept working full time","Workers without children who worked in the same job for life","People who moved abroad before they joined the pension system"],"Women's pensions are about a quarter lower than men's on average across OECD countries. Credits for years of care fill some of the gaps in a work record, and in practice many of those who gain are women."]}
}, {
  "las255u5": {"3":["150年以上の間、専門家が平均寿命の「上限」を言うたびに、のちの記録がそれをこえてきた。年金制度を計画する、いちばん安全なやり方は？","もっと長生きになる場合に備え、データを見てきまりを直す",["最新の専門家が正しいはずなので、いちばん新しい上限を使う","寿命ののびが、今年からはもう止まるものとして計画する","上限はないのだから、人は死なないものとして計画する"],"いちばん長い平均寿命の記録は、1800年代半ばから毎年約3か月ずつのびてきた。これまでの流れは約束ではないが、「もう止まる」とした計画は何度もはずれた。"],"4":["賦課方式の年金では、今の働き手が、今の引退した人の年金をはらう。働き手1人あたりの引退した人がふえると、正しいのはどれ？","同じ額の年金のために、働き手1人がはらう額がふえる",["同じ額の年金のために、働き手1人がはらう額がへる","一人ひとりが自分で貯めるので、はらう額は変わらない","受け取る人がふえるので、年金の額がしぜんに上がる"],"OECD の国々では、働く年代100人あたりの65歳以上は、いま約33人、2050年に約52人と見こまれる。ほかの道は、年金を下げる、長く働く、働く人をふやすこと。"]},
  "las255u7": {"3":["A国の義務の年金は、引退前の収入の小さな割合しかないのに、高齢者の暮らしはよい。B国は割合が高いのに、まずしい高齢者が多い。どう説明できる？","A国の人は、職場の年金や自分の貯蓄もあわせて使っている",["A国の高齢者は、働いている人よりも多くの税をはらっている","B国の義務の年金は、引退しない人にもはらわれている","B国の割合は、ちがう国のお金を使って計算されている"],"OECD の平均の代替率は、義務の制度で約63％、任意の制度もふくめると約69％。1つの柱だけでは、高齢者の収入の全体は見えない。"]},
  "las255u12": {"1":["ある国が、小さい子を育てた年を、年金に入っていた年として数えることにした。これで年金がいちばんふえやすいのは？","子どもの世話のために、しばらく仕事をはなれた親",["世話を人にたのみ、ずっとフルタイムで働いた親","子どもがなく、同じ仕事を一生続けてきた働き手","年金に入るより前に、外国へ引っ越していった人"],"OECD の国々で、女性の年金は平均して男性より約4分の1少ない。子育ての年の加算は、働いた記録のとぎれをいくらかうめる。実際には、受ける人の多くが女性。"]}
});
