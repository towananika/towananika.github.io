/* LAS 320 生命倫理学 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜310 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを18、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、1・5・8・11講は2つ。合わせて18。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las320u1・las320u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「使う・説明する・分析する・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（日本の最高裁判所の輸血拒否の判決（2000年、英訳）・パーシヴァル『医の倫理』（1803年）第1・2章・
     ニュルンベルク医師裁判の記録（テイラー首席検事の冒頭陳述と判決の「許される医学実験」＝ニュルンベルク綱領、米議会図書館の写し）・
     タスキギー梅毒研究の特別諮問委員会の最終報告（1973年）・クリントン大統領の謝罪（1997年）・ベルモント・レポート A 部・
     ムーア対カリフォルニア大学理事会（1990年、カリフォルニア州最高裁）・米国の連邦規則 45 CFR 46.116（説明と同意）・
     モンゴメリー対ラナークシャー保健委員会（2015年、英国最高裁）・米大統領生命倫理評議会『死の判定をめぐる論争』（2008年）・
     クルーザン事件（1990年、米最高裁）・スタンフォード哲学百科「自発的安楽死」・オランダの安楽死審査委員会の2024年報告・オレゴン州の尊厳死法の2023年報告・
     バベッジ『英国の科学の衰退』（1830年）の「観測者のごまかし」・エンブリオ・プロジェクトとマサチューセッツ大学の黄禹錫事件の記事・
     チョンとダス・グプタ（2007年、世界銀行、韓国の男児選好）・ナフィールド生命倫理評議会の新型出生前検査の手引き・NICE の原則・
     WHO の COVID-19 と資源配分の倫理・英国王立委員会の生体実験の報告（1876年）・ダーウィンの手紙（1881年）・EU 指令 2010/63・NC3Rs・
     米国の遺伝情報差別禁止法（GINA）・WHO の保健のためのAIの倫理指針（2021年）・WHO のヒト感染試験の基準（2020年）・
     キリングリーほか（2022年、ネイチャー・メディシン、ロンドンの感染試験）・スタンフォード哲学百科「反照的均衡」）と
     📘 教科書（OpenStax の Fundamentals of Nursing 5.2・9.3・16.2・16.3・36.4・Introduction to Sociology 3e 19.1〜19.5・
     Introduction to Anthropology 17.1・17.4・World History Volume 2 13.4・Biology 2e 17.1・17.4・Lifespan Development 2.3・17.1・17.2・
     Principles of Data Science 8.1〜8.3・Introduction to Behavioral Neuroscience 4.1・4.5・4.6・Microbiology 18.5 の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事は約150語/分、
     古い原典・判決・論文は約120語/分、法令は約100語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（ベルモント・レポートの B・C 部、ヘルシンキ宣言、スクルート『ヘンリエッタ・ラックスの不死の生涯』、ハドソンとコリンズ2013 は BIO 110、
     Introduction to Philosophy 10.1 は PHI 201、Introductory Statistics 2e 1.4 は LAS 101 など、Principles of Economics 3e 16.2 は ECO 101、
     Psychology 2e 2.4、シンガー『動物の解放』とベンサムは PHI 115 など）。
     有料・正規の写しが見つからないもの、自動の取得を止めているもの（ビーチャムとチルドレス『生命医学倫理の原則』・ギロン1994・ダニエルズ2000・
     ブラント1978・ビーチャー1966・ハーバード特別委員会1968・ラッセルとバーチ1959・オーバーマイヤーほか2019・エルリッヒほか2018・
     ハリス『死の工場』・スクルート）は文献だけにした。昔の本は、その時代の見方（パーシヴァルの「希望の使者」としての医師、
     ダーウィンの時代の生理学への信頼）もふくめて読み、今の考えとくらべる。 */
(() => {
  const ID = 'las320', ED = '2027-04', PM = 10;
  const BK = {
    nu: ['OpenStax Fundamentals of Nursing', 'https://openstax.org/books/fundamentals-nursing/pages/'],
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    wh: ['OpenStax World History Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/'],
    bi: ['OpenStax Biology 2e', 'https://openstax.org/books/biology-2e/pages/'],
    ls: ['OpenStax Lifespan Development', 'https://openstax.org/books/lifespan-development/pages/'],
    ds: ['OpenStax Principles of Data Science', 'https://openstax.org/books/principles-data-science/pages/'],
    bn: ['OpenStax Introduction to Behavioral Neuroscience', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/'],
    mi: ['OpenStax Microbiology', 'https://openstax.org/books/microbiology/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions', sa: 'Short Answer', dct: 'Critical Thinking' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions', sa: 'short-answer', dct: 'critical-thinking' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const LOC1 = 'https://tile.loc.gov/storage-services/service/ll/llmlp/2011525364_NT_war-criminals_Vol-I/2011525364_NT_war-criminals_Vol-I.pdf';
  const LOC2 = 'https://tile.loc.gov/storage-services/service/ll/llmlp/2011525364_NT_war-criminals_Vol-II/2011525364_NT_war-criminals_Vol-II.pdf';
  const PERC = 'https://archive.org/details/b21935002';
  const PCBE = 'https://bioethicsarchive.georgetown.edu/pcbe/reports/death/';
  const D = {
    las320u1: {
      w: ['Beauchamp and Childress named four principles in 1979: respect for autonomy (the patient decides), beneficence (do good), non-maleficence (avoid harm) and justice (be fair). They are meant to be weighed against each other, not ranked once and for all.',
        null,
        'The principles do not compute an answer. They give doctors, patients and committees a common vocabulary, so that people can see exactly where they agree and where they disagree.',
        'Ventilators, kidney dialysis and organ transplants created choices that had never existed: who gets the scarce machine, when to stop, when someone is dead. Older codes such as the Hippocratic Oath had no answers, so a new field grew.',
        null],
      wj: ['ビーチャムとチルドレスは1979年に4つの原則を挙げた。自律の尊重（患者が決める）、善行（よいことをする）、無危害（害をさける）、正義（公平にする）。一度で順位を決めるのではなく、たがいにくらべて重みをはかるためのもの。',
        null,
        '原則は答えを計算しない。医師・患者・委員会に共通のことばをあたえ、どこで意見が合い、どこで分かれているかを見えるようにする。',
        '人工呼吸器、人工透析、臓器移植は、それまでなかった選択を生んだ。足りない機械をだれが使うか、いつやめるか、いつ人は死んだと言えるか。ヒポクラテスの誓いのような古い決まりには答えがなかったので、新しい分野が育った。',
        null],
      r: {
        1: ['A patient who refuses all blood transfusions for religious reasons asks for surgery. The surgeon thinks a transfusion might become necessary to save her life. Which step best respects both beneficence and autonomy?',
          'Explain the risk and the hospital\'s transfusion policy before surgery, so she can decide whether to go ahead there',
          ['Operate, and transfuse without telling her if it becomes necessary', 'Refuse to see her at all, without any explanation', 'Ask her family to sign the consent instead of her'],
          'Beneficence pulls toward saving her life; autonomy says the choice is hers. Japan\'s Supreme Court ruled in 2000 that doctors who transfused without first explaining their policy had violated a patient\'s right to decide. Honest information lets her choose; secrecy decides for her.'],
        4: ['A hospital has one intensive-care bed left and two patients who need it. Which choice best applies the principle of justice?',
          'Decide with the same fair, public criteria for both, such as medical need and likely benefit',
          ['Give it to the patient who can pay more', 'Give it to the patient who knows the director', 'Give it to whichever family complains loudest'],
          'Justice in bioethics means distributing benefits, risks and costs fairly. That requires criteria that are relevant to health, announced in advance and applied the same way to everyone, not money, connections or noise.']
      },
      rj: {
        1: ['宗教上の理由で輸血をすべてことわる患者が手術を望む。外科医は、命を救うために輸血が要るかもしれないと考える。善行と自律の両方をいちばん尊重する手順は？',
          '手術の前に危険と病院の輸血の方針を説明し、そこで手術を受けるかを本人が決められるようにする',
          ['手術をして、必要になったら本人に言わずに輸血する', '何の説明もなく、診察そのものをことわる', '本人のかわりに家族に同意書へ署名してもらう'],
          '善行は命を救う方へ引っぱり、自律は決めるのは本人だと言う。日本の最高裁は2000年、方針を先に説明せずに輸血した医師たちは、患者の決める権利をおかしたと判断した。正直な情報は本人に選ばせる。かくすことは本人のかわりに決めてしまう。'],
        4: ['病院に集中治療のベッドが1つだけ残り、それを要する患者が2人いる。正義の原則をいちばんよく使った選び方は？',
          '医学的な必要と見こまれる効果のような、公平で公開された同じ基準で2人を決める',
          ['多くはらえる患者にわたす', '院長の知り合いの患者にわたす', 'いちばん強く文句を言う家族にわたす'],
          '生命倫理の正義とは、利益・危険・費用を公平に分けること。それには、健康に関係があり、前もって示され、だれにも同じように使われる基準が要る。お金やつながりや声の大きさではない。']
      },
      x: [['In Japan\'s 2000 Supreme Court case about a patient who refused blood transfusions, why was the hospital held liable even though the operation itself was medically appropriate?',
          'The doctors never explained that the hospital would transfuse if there was no other way to save her, so she lost the right to decide whether to have the operation there',
          ['The surgeon was not qualified to operate on the liver', 'The hospital charged her too much for the operation', 'She died during the operation because of the transfusion'],
          'The court accepted that trying to remove the tumour was natural medical conduct. The wrong was the silence: the doctors knew for about a month that a transfusion might be needed and did not tell her, which deprived her of a decision that was hers.'],
        ['According to Thomas Percival\'s Medical Ethics (1803), what should happen before hospital physicians or surgeons try new remedies on patients?',
          'They should be guided by sound reason, analogy or well-established facts, and first consult the other physicians or surgeons',
          ['They should ask the patient\'s employer for permission', 'Nothing; new remedies were forbidden in hospitals', 'They should try them first on the poorest patients without telling anyone'],
          'Percival thought new methods could benefit the poor most, but he required reasons and a previous consultation with colleagues. It is an early form of the peer review that research ethics committees do today.'],
        ['In nursing ethics, what does the principle of veracity mean?',
          'Truthfulness: being honest with patients',
          ['Speed: giving care as quickly as possible', 'Loyalty to the hospital above patients', 'Following orders without question'],
          'Alongside autonomy, beneficence, non-maleficence and justice, nursing ethics names fidelity (faithfulness and loyalty) and veracity (telling the truth). Without veracity, a patient cannot exercise autonomy, because choices depend on accurate information.']],
      xj: [['輸血をことわった患者についての日本の最高裁の2000年の事件で、手術そのものは医学的に正しかったのに、病院が責任を問われたのはなぜ？',
          'ほかに救う方法がなければ輸血するという病院の方針を医師たちが説明しなかったので、そこで手術を受けるかを決める権利を本人が失ったから',
          ['外科医が肝臓の手術をする資格をもっていなかったから', '病院が手術代を高くとりすぎたから', '輸血のせいで手術中に亡くなったから'],
          '裁判所は、腫瘍をとろうとしたことは医療として当然のふるまいだと認めた。まちがいは、だまっていたこと。医師たちは輸血が要るかもしれないと約1か月前から知っていたのに伝えず、本人のものである決定をうばった。'],
        ['トマス・パーシヴァル『医の倫理』（1803年）によると、病院の医師や外科医が新しい治療を患者に試す前に何をするべき？',
          'たしかな理由、筋の通った類推、よく確かめられた事実にもとづき、先にほかの医師や外科医と相談する',
          ['患者の雇い主に許可をもらう', '何もしない。病院では新しい治療は禁じられていた', 'いちばん貧しい患者にだれにも言わずに先に試す'],
          'パーシヴァルは、新しい方法はいちばん貧しい人の役に立つと考えたが、理由と、前もっての仲間との相談を求めた。今の研究倫理委員会がする仲間どうしの審査の、早い形。'],
        ['看護の倫理で、「誠実（ヴェラシティ）」の原則とは何？',
          '正直さ。患者にうそをつかないこと',
          ['速さ。できるだけ早く看護すること', '患者より病院への忠誠', '命令に疑わずにしたがうこと'],
          '看護の倫理は、自律・善行・無危害・正義に加えて、忠実（まごころと忠誠）と誠実（本当のことを言う）を挙げる。誠実がなければ患者は自律を使えない。選ぶには正しい情報が要るから。']],
      f: { tm: 'Example: "In the transfusion case, beneficence (saving her life) and respect for autonomy (her firm religious refusal) collide. For an adult with capacity who has been told the facts, I think her refusal should win: the four principles do not let a doctor\'s idea of her good override her own considered values. But autonomy also creates a duty for the doctor: to explain the risks and the hospital\'s policy early, as Japan\'s Supreme Court required in 2000, so that she can choose another hospital or another plan. Justice adds a question about fair access to bloodless surgery."',
        tmj: '例：「輸血の事例では、善行（命を救う）と自律の尊重（本人のかたい宗教上の拒否）がぶつかる。判断する力のある大人が事実を知らされた上でことわるなら、本人の拒否を優先すべきだと思う。4原則は、医師が考える本人のためが、本人のよく考えた価値観を上書きすることをゆるさない。ただし自律は医師にも義務を生む。2000年の日本の最高裁が求めたように、危険と病院の方針を早めに説明し、本人がほかの病院やほかの計画を選べるようにすること。正義は、輸血なしの手術を公平に受けられるかという問いを足す。」',
        refs: ['T. L. Beauchamp and J. F. Childress (2019), Principles of Biomedical Ethics, 8th ed., Oxford University Press', 'R. Gillon (1994), Medical ethics: four principles plus attention to scope, BMJ 309, 184–188', 'A. R. Jonsen (1998), The Birth of Bioethics, Oxford University Press'] },
      ...RD(src('Supreme Court of Japan, Third Petty Bench, judgment of 29 February 2000, 1998 (O) 1081 (refusal of blood transfusion), English translation', '最高裁判所第三小法廷 2000年2月29日判決 平成10年（オ）第1081号（輸血拒否）の英訳', 'https://www.courts.go.jp/english/Judgments/search/478/index.html', 14,
          'Find the facts the court relied on: what the patient said, what the hospital\'s policy was, and when the doctors knew a transfusion might be needed. Which principle did the court protect, and which did it treat as less weighty?',
          '裁判所がたよった事実をさがそう。患者は何と言ったか、病院の方針は何だったか、輸血が要るかもしれないと医師たちがいつ知ったか。裁判所はどの原則を守り、どれを軽く見たか。'),
        src('Thomas Percival, Medical Ethics (1803; 1849 edition), Chapter I, sections 1–12 "Of Professional Conduct, relative to Hospitals"', 'トマス・パーシヴァル『医の倫理』（1803年、1849年版）第1章「病院での職業上のふるまい」第1〜12節', 'https://archive.org/details/b21935002', 10,
          'Percival asks doctors to unite "tenderness with steadiness" and "condescension with authority". Which of his rules would we now call beneficence, non-maleficence or confidentiality? Which assume a relationship that we now reject?',
          'パーシヴァルは医師に「やさしさとしっかりさ」「へりくだりと権威」をあわせもつよう求める。どの決まりが今の善行・無危害・守秘にあたるか。どれが、今はみとめない関係を前提にしているか。'),
        tb('nu', '16.2', 'Ethics in Nursing Practice', '16-2-ethics-in-nursing-practice', 39,
          'List the ethical principles in this section with one example each. Then find a case in the section where two principles point in different directions.',
          'この節の倫理の原則を、1つずつ例をつけて書き出そう。そのあと、2つの原則がちがう方向を指す事例を節の中からさがそう。'),
        tb('so', '19.1', 'The Social Construction of Health', '19-1-the-social-construction-of-health', 9,
          'How can the same condition be seen as an illness in one society and not in another? What does this mean for "doing good" for a patient?',
          '同じ状態が、ある社会では病気とされ、別の社会ではされないのはなぜか。それは患者に「よいことをする」ことにとって何を意味するか。'),
        tb('so', '19.5', 'Theoretical Perspectives on Health and Medicine', '19-5-theoretical-perspectives-on-health-and-medicine', 8,
          'Which sociological perspective is closest to the principle of justice, and why?',
          'どの社会学の見方が正義の原則にいちばん近いか。それはなぜか。'),
        tb('an', '17.1', 'What Is Medical Anthropology?', '17-1-what-is-medical-anthropology', 14,
          'Explain the difference between disease, illness and sickness. Which of them do the four principles speak to most directly?',
          '疾病・病い・病気（ディジーズ・イルネス・シックネス）のちがいを説明しよう。4原則がいちばん直接に向き合うのはどれか。'),
        qp('nu', 16, 'rq', 'Answer the review questions, then check which principle each one tests.', '章末の問いに答え、それぞれがどの原則をためしているかを確かめよう。')),
      px: [['Name the four principles of Beauchamp and Childress.', 'Respect for autonomy, beneficence, non-maleficence and justice.', 'Choice, good, no harm, fair.'],
        ['In the transfusion case, which principles conflict?', 'Beneficence and respect for autonomy.', 'Saving vs choosing.'],
        ['What did Japan\'s Supreme Court decide in 2000?', 'Doctors who transfused without explaining their policy violated the patient\'s right to decide.', 'Failure to explain.'],
        ['Why did bioethics grow from the 1960s?', 'New technologies like ventilators, dialysis and transplants created new choices.', 'Machines.'],
        ['What does justice mean in bioethics?', 'Distributing benefits, risks and costs fairly.', 'Fair shares.'],
        ['What are the four principles for, if not to give automatic answers?', 'A shared language for reasoning and locating disagreement.', 'Common vocabulary.']],
      pxj: [['ビーチャムとチルドレスの4原則を挙げる。', '自律の尊重、善行、無危害、正義。', '選ぶ、よいこと、害なし、公平。'],
        ['輸血の事例で、ぶつかる原則は？', '善行と自律の尊重。', '救うか選ぶか。'],
        ['2000年に日本の最高裁は何と判断した？', '方針を説明せずに輸血した医師は、患者の決める権利をおかした。', '説明しなかった。'],
        ['生命倫理が1960年代から育ったのはなぜ？', '人工呼吸器・透析・移植のような新しい技術が新しい選択を生んだから。', '機械。'],
        ['生命倫理の正義とは？', '利益・危険・費用を公平に分けること。', '公平な分け前。'],
        ['自動で答えを出すためでないなら、4原則は何のため？', '理由を考え、意見の分かれ目を見つけるための共通のことば。', '共通の語彙。']]
    },
    las320u2: {
      w: ['The first point says consent is "absolutely essential" and must be voluntary, informed and given by someone with legal capacity. The judges listed nine more points, but this one came first because the camp prisoners had none of it.',
        'Of the 23 defendants, 16 were convicted and 7 acquitted; 7 were sentenced to death and hanged in 1948. The others received prison terms, several later shortened.',
        'American officials wanted Unit 731\'s data on biological weapons and human experiments. In exchange, leaders such as Ishii Shirō were never prosecuted, so the Tokyo trial left these crimes almost untouched.',
        'Twenty of the 23 defendants were doctors and three were officials. Prosecutor Telford Taylor stressed that some were leaders of German medicine with international reputations, which made the case about the profession, not a few outsiders.',
        null],
      wj: ['第1項は、同意が「絶対に欠かせない」と言い、自由で、知らされた上で、法的な能力のある人によるものでなければならないとする。裁判官はあと9項を挙げたが、これが最初に来たのは、収容所の囚人にはそのどれもなかったから。',
        '被告23人のうち16人が有罪、7人が無罪。7人が死刑を言いわたされ、1948年に処刑された。ほかは禁固刑で、何人かはのちに短くされた。',
        'アメリカの当局は、731部隊の生物兵器と人体実験のデータをほしがった。そのかわりに石井四郎のような指導者は起訴されず、東京裁判はこの犯罪にほとんどふれなかった。',
        '被告23人のうち20人が医師で、3人が役人だった。テイラー首席検事は、何人かは国際的に名の知られたドイツ医学の指導者だったと強調した。だからこの裁判は、一部のはみ出し者ではなく、職業そのものについての裁判になった。',
        null],
      r: {
        4: ['A volunteer in a vaccine study feels very unwell on day 3 and asks to leave. The researcher says the signed contract requires them to stay until day 10. Which Nuremberg principle does this break?',
          'The subject must be at liberty to end the experiment if continuing seems impossible to them (point 9)',
          ['The experiment must be based on animal studies (point 3)', 'Only qualified scientists may run it (point 8)', 'None; a signed contract overrides the Code'],
          'Consent is not a one-time signature. The Code says the subject should be free to bring the experiment to an end, and modern rules say the same: people may withdraw at any time without penalty. A contract cannot sign that freedom away.']
      },
      rj: {
        4: ['ワクチンの研究の参加者が3日目にひどく具合が悪くなり、やめたいと言う。研究者は、署名した契約で10日目までいなければならないと言う。これはニュルンベルクのどの原則にそむく？',
          '続けることができないと感じたら、被験者は実験を終わらせる自由をもつ（第9項）',
          ['実験は動物実験にもとづかねばならない（第3項）', '資格のある科学者だけが行える（第8項）', 'どれにもそむかない。署名した契約が綱領より上'],
          '同意は1回の署名ではない。綱領は、被験者が実験を終わらせる自由をもつべきだと言い、今の決まりも同じく、いつでも不利なくやめられるとする。契約でその自由を手ばなさせることはできない。']
      },
      x: [['In his opening statement at the Doctors\' Trial, why does Telford Taylor call the experiments a "scientific failure" as well as a crime?',
          'With unlimited access to prisoners, the researchers stopped thinking carefully; for example, the sea-water problem could have been solved in an afternoon with a semi-permeable membrane',
          ['The experiments were stopped by German courts before any results came in', 'The researchers lacked funding for laboratories', 'All the records were destroyed by bombing'],
          'Taylor argued that free access to "rightless" human beings dulled the "scientific hesitancy" and careful planning that valid results need. Forty-two people were tortured in the sea-water experiments to answer a question a chemist could have settled without them.'],
        ['The fifth point of the Nuremberg Code forbids experiments where death or disabling injury is expected. What exception does it mention?',
          'Perhaps experiments in which the experimental physicians also serve as subjects',
          ['Experiments on prisoners of war', 'Experiments ordered by the government in wartime', 'Experiments paid for by private companies'],
          'The exception reflects a tradition of self-experiment that came up at the trial, such as yellow-fever research around 1900. The idea is that researchers should not ask others to face risks they would not face themselves, though even self-experiment is not automatically right.']],
      xj: [['医師裁判の冒頭陳述で、テルフォード・テイラーが実験を犯罪であるだけでなく「科学の失敗」と呼ぶのはなぜ？',
          '囚人を好きなだけ使えたので、研究者たちはよく考えなくなった。たとえば海水の問題は、半透膜を使えば午後のうちに解けた',
          ['結果が出る前にドイツの裁判所が実験を止めたから', '研究者に研究室のお金がなかったから', '記録がすべて爆撃で焼けたから'],
          'テイラーは、「権利をうばわれた」人間を自由に使えたことが、正しい結果に要る「科学のためらい」とていねいな計画をにぶらせたと論じた。海水の実験では42人が苦しめられたが、それは化学者なら人を使わずに答えられた問いだった。'],
        ['ニュルンベルク綱領の第5項は、死や重い障害が予想される実験を禁じる。そこで挙げられる例外は？',
          '実験をする医師自身も被験者になる実験は、ひょっとすると例外',
          ['戦争の捕虜での実験', '戦時に政府が命じた実験', '民間の会社がお金を出す実験'],
          'この例外は、1900年ごろの黄熱病の研究のような、裁判でも話に出た自分への実験の伝統を映している。研究者は、自分が引き受けない危険を他人にたのむべきではないという考え。ただし自分への実験も、それだけで正しいとは言えない。']],
      f: { tm: 'Example: "The judges wrote ten principles, the first being that voluntary, informed consent is absolutely essential, followed by rules on scientific value, avoiding needless suffering and the subject\'s freedom to stop. Who escaped? The leaders of Japan\'s Unit 731, who ran lethal experiments in occupied China, were granted immunity by the United States in exchange for their data. So the Code was born with a double standard: it judged the defeated enemy\'s doctors in one place while protecting another group for strategic reasons. Its words were also slow to change practice even in the countries that wrote them."',
        tmj: '例：「裁判官は10の原則を書いた。最初は、自由で知らされた上での同意が絶対に欠かせないということ。つづいて科学的な価値、むだな苦しみをさけること、被験者がやめる自由についての決まり。だれがのがれたか。占領した中国で人を死なせる実験をした日本の731部隊の指導者たちは、データとひきかえにアメリカから免責された。だから綱領は二重の基準とともに生まれた。ある場所では負けた敵の医師を裁き、別の集団は戦略の理由で守った。また、そのことばは、それを書いた国でさえ、なかなか実際を変えなかった。」',
        refs: ['E. Shuster (1997), Fifty years later: the significance of the Nuremberg Code, New England Journal of Medicine 337, 1436–1440', 'S. H. Harris (2002), Factories of Death: Japanese Biological Warfare, 1932–45, and the American Cover-Up, revised ed., Routledge', 'G. J. Annas and M. A. Grodin, eds. (1992), The Nazi Doctors and the Nuremberg Code, Oxford University Press'] },
      ...RD(src('Telford Taylor, Opening Statement of the Prosecution (9 December 1946), in Trials of War Criminals before the Nuernberg Military Tribunals, Vol. I "The Medical Case", pp. 27–33 and the Summary, pp. 67–74', 'テルフォード・テイラー「検察の冒頭陳述」（1946年12月9日）『ニュルンベルク継続裁判の記録』第1巻「医師裁判」27〜33ページと「まとめ」67〜74ページ（米議会図書館の写し）', LOC1, 57,
          'Taylor says the trial is owed not only to the victims but to the defendants and to "the voice of humanity". What does he think the trial must establish? Then explain his claim that the crimes were also bad science.',
          'テイラーは、この裁判は犠牲者だけでなく被告と「人類の声」に対しても負う責任だと言う。裁判は何を確かにしなければならないと彼は考えるか。そのあと、犯罪は悪い科学でもあったという主張を説明しよう。'),
        src('Judgment of Military Tribunal I, "Permissible Medical Experiments" (the Nuremberg Code, 19 August 1947), in Trials of War Criminals before the Nuernberg Military Tribunals, Vol. II, pp. 181–182', '第1軍事法廷の判決「許される医学実験」（ニュルンベルク綱領、1947年8月19日）『ニュルンベルク継続裁判の記録』第2巻181〜182ページ（米議会図書館の写し）', LOC2, 10,
          'Sort the ten points into three groups: consent, scientific design, and protection during the study. Which point would be hardest to apply in an emergency or with a child?',
          '10項を3つに分けよう。同意、科学の組み立て、研究中の保護。緊急のときや子どもでは、どの項がいちばん使いにくいか。'),
        tb('wh', '13.4', 'Out of the Ashes', '13-4-out-of-the-ashes', 33,
          'What did the postwar trials in Nuremberg and Tokyo try to establish? What did the textbook\'s account leave out that this lecture adds?',
          'ニュルンベルクと東京の戦後の裁判は、何を確かにしようとしたか。この講が足すことで、教科書の説明にないものは何か。')),
      px: [['What is the first point of the Nuremberg Code?', 'The voluntary consent of the human subject is absolutely essential.', 'Consent first.'],
        ['How many of the 23 defendants were doctors?', '20.', 'Three were officials.'],
        ['How many were sentenced to death?', 'Seven.', 'Hanged in 1948.'],
        ['Why were Unit 731 leaders not tried?', 'The United States gave immunity in exchange for their data.', 'A deal.'],
        ['Why does Taylor call the experiments a scientific failure?', 'Unlimited access to victims replaced careful thinking; the results were useless.', 'Sea water.'],
        ['What freedom does point 9 protect?', 'The freedom to end one\'s participation.', 'Stop at any time.']],
      pxj: [['ニュルンベルク綱領の第1項は？', '被験者の自由な同意は絶対に欠かせない。', '同意が先。'],
        ['被告23人のうち医師は何人？', '20人。', '3人は役人。'],
        ['死刑を言いわたされたのは何人？', '7人。', '1948年に処刑。'],
        ['731部隊の指導者が裁かれなかったのはなぜ？', 'アメリカがデータとひきかえに免責したから。', '取り引き。'],
        ['テイラーが実験を科学の失敗と呼ぶのはなぜ？', '犠牲者を好きに使えたことが、ていねいに考えることにとってかわり、結果は役に立たなかった。', '海水。'],
        ['第9項が守る自由は？', '参加を終わらせる自由。', 'いつでもやめる。']]
    },
    las320u3: {
      w: ['The men were told they were being treated for "bad blood", a local term for many ailments. They were never told they had syphilis, so they could not seek a cure or protect their wives, and their children could be born infected.',
        'By 1947 penicillin was the standard cure for syphilis. From then on the study did not merely watch an untreatable disease; it actively kept a known cure from the men, for 25 more years.',
        null,
        'The men received free meals on examination days, free medical exams and burial insurance. These modest benefits drew poor farmers in, and the "free treatment" letters hid that some procedures, such as spinal taps, were for research only.',
        'Peter Buxtun, a Public Health Service employee, raised objections inside the service from 1966 and was ignored. In 1972 he gave the story to the Associated Press, and Jean Heller\'s article made it national news within days.'],
      wj: ['男性たちは「悪い血」の治療をしていると言われた。いろいろな不調をさす地元のことば。梅毒だとは一度も告げられなかったので、治療をさがすことも妻を守ることもできず、子どもが感染して生まれることもあった。',
        '1947年には、ペニシリンが梅毒の標準の治療になっていた。それからの研究は、治せない病気をただ見ていたのではない。知られた治療を、さらに25年、男性たちから積極的に遠ざけた。',
        null,
        '男性たちは、検査の日の無料の食事、無料の診察、埋葬の保険を受けた。このささやかな利益が貧しい農民を集め、「無料の治療」という手紙は、腰椎穿刺のような一部の処置が研究のためだけだったことをかくした。',
        '公衆衛生局の職員ピーター・バクストンは1966年から局の中で異議をとなえたが、相手にされなかった。1972年にAP通信に話を伝え、ジーン・ヘラーの記事が数日で全国のニュースにした。'],
      r: {
        2: ['A research team plans a risky study and decides to recruit only people in a homeless shelter, because they are easy to find and rarely ask questions. Which Belmont principle is most directly at stake?',
          'Justice: the burdens of research must not fall on people chosen because they are easy to use',
          ['Beneficence only, because the study might help someone', 'None; any adult may volunteer', 'Respect for persons only, because they signed a form'],
          'The Belmont Report (1979) named three principles: respect for persons, beneficence and justice. Justice concerns the selection of subjects. Tuskegee chose poor, Black, rural men because they were available and powerless, exactly what this principle forbids.']
      },
      rj: {
        2: ['ある研究班が危険な研究を計画し、見つけやすく質問もあまりしないからと、ホームレスの施設の人だけを集めることにした。ベルモントのどの原則がいちばん直接にかかわる？',
          '正義。研究の負担を、使いやすいからという理由で選ばれた人に負わせてはならない',
          ['善行だけ。研究がだれかの役に立つかもしれないから', 'どれでもない。大人ならだれでも参加してよい', '人格の尊重だけ。書類に署名したから'],
          'ベルモント・レポート（1979年）は、人格の尊重・善行・正義の3原則を挙げた。正義は被験者の選び方にかかわる。タスキギーは、集めやすく力のない、貧しい黒人の農村の男性を選んだ。まさにこの原則が禁じること。']
      },
      x: [['The 1973 advisory panel quoted reports that the men "submitted voluntarily" to examination. How did the panel judge this?',
          '"Submitting voluntarily is not informed consent": there was no evidence the men knew the risks or what the study was',
          ['It accepted this as full informed consent', 'It said consent was not needed in the 1930s', 'It found signed consent forms for all 399 men'],
          'Coming to an examination is not the same as agreeing to a study whose purpose and risks you do not know. The panel found no evidence of informed consent, which should have included the risk to life and to partners and families.'],
        ['According to the advisory panel, what happened when some of the men were called up for military service in the Second World War?',
          'The local draft board received a list of 256 men under 45 and agreed to exclude them from the draftees who needed treatment, so the study could continue',
          ['They were all treated with penicillin by the army', 'They were sent to Germany as doctors', 'The draft board ended the study'],
          'Army rules required treating draftees with syphilis. The researchers arranged to keep their subjects out of that treatment. It shows that withholding care was not an accident but a decision repeated over decades.']],
      xj: [['1973年の諮問委員会は、男性たちが「自分から進んで」検査を受けたという報告を引いた。委員会はこれをどう判断した？',
          '「自分から進んで受けたことは、説明を受けた上での同意ではない」。男性たちが危険や研究の中身を知っていた証拠はなかった',
          ['これを十分な説明と同意だとみとめた', '1930年代には同意は要らなかったと言った', '399人全員の同意書を見つけた'],
          '検査に来ることは、目的も危険も知らない研究に同意することと同じではない。委員会は、説明と同意の証拠を見つけられなかった。同意には、命への危険とパートナーや家族への危険がふくまれるべきだった。'],
        ['諮問委員会によると、第二次世界大戦で一部の男性が兵役に呼ばれたとき、何が起きた？',
          '地元の徴兵委員会は45歳未満の256人のリストを受けとり、研究を続けられるよう、治療が必要な徴兵者から外すことに同意した',
          ['陸軍が全員をペニシリンで治療した', '医師としてドイツに送られた', '徴兵委員会が研究を終わらせた'],
          '陸軍の決まりでは、梅毒の徴兵者は治療することになっていた。研究者たちは被験者をその治療から外すよう手配した。治療をしなかったのは事故ではなく、何十年もくり返された決定だったことを示す。']],
      f: { tm: 'Example: "It happened because many safeguards failed at once. The men were poor, Black and rural in the segregated South, so they had little power and few doctors. The researchers deceived them about \'bad blood\', offered meals and burial insurance, and later kept them from penicillin, even arranging with the draft board. Each new generation of officials inherited the study and treated it as normal science, and a 1969 review let it continue. It ended only when an insider, Peter Buxtun, went to the press. The lessons became rules: the Belmont principles, review boards and informed consent."',
        tmj: '例：「多くの安全装置が同時に働かなかったから起きた。男性たちは人種を分けていた南部の、貧しい黒人の農村の人で、力も医師も少なかった。研究者は『悪い血』とあざむき、食事と埋葬の保険をあたえ、のちにはペニシリンから遠ざけ、徴兵委員会とまで手配した。役人の新しい世代はみな研究を受けつぎ、ふつうの科学としてあつかい、1969年の見直しも続けることをみとめた。終わったのは、内部の人ピーター・バクストンが報道に伝えたときだけだった。教訓は決まりになった。ベルモントの原則、審査委員会、説明と同意。」',
        refs: ['A. M. Brandt (1978), Racism and research: the case of the Tuskegee Syphilis Study, Hastings Center Report 8(6), 21–29', 'J. H. Jones (1993), Bad Blood: The Tuskegee Syphilis Experiment, new and expanded ed., Free Press', 'S. M. Reverby (2009), Examining Tuskegee: The Infamous Syphilis Study and Its Legacy, University of North Carolina Press'] },
      ...RD(src('Final Report of the Tuskegee Syphilis Study Ad Hoc Advisory Panel (U.S. Public Health Service, 1973): Report on Charge I (I-A and I-B) and, from the Report on Charge III, Part II "Summary of Conclusions and Recommendations"', '『タスキギー梅毒研究 特別諮問委員会 最終報告』（米国公衆衛生局、1973年）：第1の諮問（I-A と I-B）への報告と、第3の諮問への報告の第2部「結論と勧告のまとめ」', 'https://biotech.law.lsu.edu/cphl/history/reports/tuskegee/complete%20report.pdf', 50,
          'The panel judged the study "ethically unjustified in 1932", while admitting it was judging with hindsight. Is it fair to judge the past by today\'s standards? Use the panel\'s own reasons in your answer.',
          '委員会は研究を「1932年の時点で倫理的に正当化できない」と判断し、あと知恵で判断していることもみとめた。今の基準で過去を判断するのは公平か。委員会自身の理由を使って答えよう。'),
        src('William J. Clinton, Remarks by the President in Apology for Study Done in Tuskegee (16 May 1997)', 'ウィリアム・J・クリントン「タスキギーで行われた研究についての大統領の謝罪」（1997年5月16日）', 'https://clintonwhitehouse4.archives.gov/textonly/New/Remarks/Fri/19970516-898.html', 12,
          'An apology cannot undo harm, as Clinton says. What else does he promise, and which of these actions would rebuild trust most?',
          'クリントンが言うように、謝罪は害を取り消せない。ほかに何を約束しているか。どの行動がいちばん信頼をとりもどすか。'),
        src('National Commission for the Protection of Human Subjects, The Belmont Report (1979), Part A "Boundaries Between Practice and Research"', '被験者保護のための国家委員会『ベルモント・レポート』（1979年）A 部「診療と研究の境目」', 'https://en.wikisource.org/wiki/Belmont_Report', 6,
          'Using the report\'s definitions, was the Tuskegee Study practice or research? Why does the answer matter?',
          'レポートの定義を使うと、タスキギー研究は診療か研究か。その答えはなぜ大事か。'),
        tb('so', '19.3', 'Health in the United States', '19-3-health-in-the-united-states', 23,
          'What health gaps between groups does this section describe? How might Tuskegee still affect trust in medicine today?',
          'この節は、集団のあいだのどんな健康の差を説明しているか。タスキギーは、今も医療への信頼にどう影響しうるか。'),
        qp('so', 19, 'sa', 'Answer two short-answer questions, using one fact from this lecture in each.', '短い答えの問いに2つ答え、それぞれにこの講の事実を1つ使おう。')),
      px: [['What were the men in the Tuskegee study told?', 'That they had "bad blood", not syphilis.', 'A local term.'],
        ['How many men with syphilis and how many controls were in the original study?', '399 and 201.', 'About 600 men.'],
        ['What changed in 1947?', 'Penicillin was the standard cure, but it was withheld.', 'A cure existed.'],
        ['What did the 1973 panel say about "submitting voluntarily"?', 'It is not informed consent.', 'Coming is not agreeing.'],
        ['Name the three Belmont principles.', 'Respect for persons, beneficence and justice.', '1979.'],
        ['Who made the story public?', 'Peter Buxtun, through the Associated Press in 1972.', 'An insider.']],
      pxj: [['タスキギー研究の男性たちは何と言われた？', '梅毒ではなく「悪い血」だと。', '地元のことば。'],
        ['最初の研究にいた梅毒の男性と対照の男性は何人？', '399人と201人。', '約600人。'],
        ['1947年に何が変わった？', 'ペニシリンが標準の治療になったが、あたえられなかった。', '治療があった。'],
        ['1973年の委員会は「自分から進んで受けた」について何と言った？', '説明を受けた上での同意ではない。', '来ることは同意ではない。'],
        ['ベルモントの3原則を挙げる。', '人格の尊重、善行、正義。', '1979年。'],
        ['だれが話を公にした？', 'ピーター・バクストン。1972年にAP通信を通して。', '内部の人。']]
    },
    las320u4: {
      w: ['Earlier human cells died after a few divisions in the dish. Cells from Henrietta Lacks\'s cervical tumour kept dividing indefinitely, so laboratories everywhere could grow, ship and share the same human cell line.',
        null,
        'In 2013, after her genome was published without asking the family, the NIH agreed that researchers must apply to use the HeLa genome data, and a committee including Lacks family members reviews the requests.',
        'Jonas Salk\'s team needed huge numbers of human cells to test the polio vaccine in the 1950s. HeLa cells could be mass-produced, and a facility at the Tuskegee Institute grew them for the testing.',
        'Companies sold HeLa cells for decades, but the family received nothing and did not even know until the 1970s. In 1951 no law required consent to use tissue removed in treatment, which is why the case still drives debate.'],
      wj: ['それまでの人の細胞は、皿の中で数回分かれると死んだ。ヘンリエッタ・ラックスの子宮頸部の腫瘍からの細胞は、かぎりなく分かれつづけたので、世界中の研究室が同じ人の細胞をそだて、送り、分けあえた。',
        null,
        '2013年、家族に聞かずに彼女のゲノムが公開されたあと、NIH は、研究者が HeLa のゲノムのデータを使うには申しこみが要り、ラックス家の人もふくむ委員会が申しこみを審査することに合意した。',
        'ジョナス・ソークのチームは、1950年代にポリオワクチンを試すため、たくさんの人の細胞を必要とした。HeLa 細胞は大量につくれたので、タスキギー研究所の施設がその試験のためにそだてた。',
        '会社は何十年も HeLa 細胞を売ったが、家族は何も受けとらず、1970年代まで知りもしなかった。1951年には、治療でとった組織を使うのに同意を求める法律はなかった。だからこの事例は今も議論を動かしている。'],
      r: {
        1: ['Suppose your doctor plans to use cells from your removed spleen to develop a profitable product. According to the California Supreme Court in Moore (1990), what must the doctor do?',
          'Tell you about this research and financial interest before asking for your consent to treatment',
          ['Nothing; removed tissue belongs to the doctor', 'Pay you half of any future profits', 'Ask your family instead of you'],
          'In Moore v. Regents, the court held that a physician must disclose personal research or economic interests that may affect medical judgment. It did not give Moore property rights in his cells, but it said the failure to tell him violated informed consent.']
      },
      rj: {
        1: ['あなたの主治医が、とり出したあなたの脾臓の細胞を使って、もうかる製品をつくろうと計画しているとする。1990年のムーア事件でのカリフォルニア州最高裁によると、医師は何をしなければならない？',
          '治療への同意を求める前に、この研究とお金の利害をあなたに伝える',
          ['何もしなくてよい。とり出した組織は医師のもの', '将来のもうけの半分をはらう', 'あなたではなく家族に聞く'],
          'ムーア対カリフォルニア大学理事会で、裁判所は、医師は医療の判断に影響しうる自分の研究やお金の利害を伝えねばならないとした。ムーアに細胞の所有権はみとめなかったが、伝えなかったことは説明と同意にそむくとした。']
      },
      x: [['In Moore v. Regents (1990), John Moore claimed his doctors had "converted" (taken) his property when they developed a cell line from his cells. What did the court decide?',
          'He could sue for the doctors\' failure to disclose their interests, but not for conversion, so he had no property claim to the cells',
          ['He owned the cell line and all profits from it', 'He could not sue at all', 'The cell line had to be destroyed'],
          'The majority worried that property rights in cells would burden research and that legislatures should decide. Critics answered that everyone except the patient was allowed to profit. The case set the pattern: disclosure duties, but no ownership.'],
        ['Under the U.S. Common Rule (45 CFR 46.116), what must a consent form for research now say about a person\'s biospecimens?',
          'Whether they may be used for commercial profit, even after identifiers are removed, and whether the person will share in that profit',
          ['Nothing; tissue is not covered', 'That all profits go to the person', 'That the samples will be destroyed after a year'],
          'The 2018 revision added this element and allowed "broad consent" for storing and reusing identifiable specimens. It is a direct answer to cases like HeLa and Moore, where people learned of commercial use only later.']],
      xj: [['ムーア対カリフォルニア大学理事会（1990年）で、ジョン・ムーアは、医師たちが自分の細胞から細胞株をつくったことは自分の財産を「横領」したと訴えた。裁判所はどう判断した？',
          '医師が利害を伝えなかったことでは訴えられるが、横領では訴えられない。だから細胞への財産の主張はみとめられない',
          ['細胞株もそのもうけもすべて彼のもの', 'まったく訴えられない', '細胞株を処分しなければならない'],
          '多数意見は、細胞に財産権をみとめると研究の重荷になり、決めるのは議会だと心配した。批判する人は、患者以外のだれもがもうけてよいことになると答えた。この事件が型をつくった。伝える義務はあるが、所有はない。'],
        ['米国のコモン・ルール（45 CFR 46.116）では、研究の同意書は、人の生体試料について今何を書かねばならない？',
          '個人を特定できる情報を外したあとでも、商業的な利益のために使われうるか、そして本人がその利益を受けとるかどうか',
          ['何も書かなくてよい。組織は対象外', 'もうけはすべて本人のものになる', '試料は1年後に処分される'],
          '2018年の改正でこの項目が足され、特定できる試料を保存し使い直すための「包括的な同意」もみとめられた。HeLa やムーアのように、人があとから商業利用を知った事例への直接の答え。']],
      f: { tm: 'Example: "Legally, after Moore (1990), Henrietta Lacks would not own her cells: courts have refused property rights in removed tissue. Ethically, ownership is the wrong first question. The wrong was that she and her family were never asked or told, while others profited and published their genome. Today\'s rules answer partly: consent forms must say whether specimens may be used commercially, and the NIH now shares control of HeLa genome data with the family. I think that people should at least be asked, told and given a voice, even if they do not receive money."',
        tmj: '例：「法の上では、ムーア事件（1990年）のあと、ヘンリエッタ・ラックスは自分の細胞を所有しない。裁判所はとり出した組織への財産権をみとめていない。倫理の上では、所有は最初に問うことではない。まちがいは、彼女も家族も一度も聞かれず知らされず、ほかの人がもうけ、ゲノムを公開したこと。今の決まりは一部に答える。同意書は、試料が商業に使われうるかを書かねばならず、NIH は HeLa のゲノムのデータの管理を家族と分けている。お金を受けとらなくても、人は少なくとも聞かれ、知らされ、声をもつべきだと思う。」',
        refs: ['R. Skloot (2010), The Immortal Life of Henrietta Lacks, Crown', 'H. Landecker (2007), Culturing Life: How Cells Became Technologies, Harvard University Press', 'Moore v. Regents of the University of California (1990), 51 Cal.3d 120'] },
      ...RD(src('Supreme Court of California, Moore v. Regents of the University of California (1990), 51 Cal.3d 120, majority opinion by Justice Panelli, Parts I–III', 'カリフォルニア州最高裁判所「ムーア対カリフォルニア大学理事会」（1990年）多数意見（パネリ判事）第1〜3部', 'https://scocal.stanford.edu/opinion/moore-v-regents-university-california-31115', 63,
          'Write down the court\'s two answers: one on disclosure, one on conversion. Which reasons for refusing property rights convince you, and which do not?',
          '裁判所の2つの答えを書き出そう。伝えることについてと、横領についてのもの。財産権をみとめない理由のうち、どれに納得し、どれに納得しないか。'),
        src('U.S. Code of Federal Regulations, 45 CFR 46.116 "General requirements for informed consent" (Common Rule, as revised in 2018)', '米国連邦規則集 45 CFR 46.116「説明と同意の一般的な要件」（コモン・ルール、2018年改正）', 'https://www.law.cornell.edu/cfr/text/45/46.116', 26,
          'List the basic elements a consent form must contain. Which ones would have changed the HeLa story if they had applied in 1951?',
          '同意書にふくまれねばならない基本の項目を書き出そう。1951年に当てはまっていたら HeLa の話を変えたのはどれか。'),
        qp('bi', 17, 'ct', 'Answer the critical thinking questions. Add one sentence to each about who should decide how a person\'s DNA or cells are used.', '考える問いに答えよう。それぞれに、人の DNA や細胞の使い方をだれが決めるべきかを1文足そう。')),
      px: [['What made HeLa cells special?', 'They kept dividing in the laboratory.', 'Immortal line.'],
        ['What was wrong with how they were taken?', 'Without Henrietta Lacks\'s knowledge or consent.', 'Never asked.'],
        ['What did Moore (1990) require of physicians?', 'To disclose research or economic interests that may affect their judgment.', 'Tell your interests.'],
        ['Did Moore own his cells, according to the court?', 'No; no conversion claim.', 'Disclosure yes, property no.'],
        ['What did the NIH agree with the Lacks family in 2013?', 'Controlled access to HeLa genome data, with family members on the review committee.', 'A voice.'],
        ['What must consent forms now say about specimens?', 'Whether they may be used for commercial profit and whether the person shares in it.', '46.116.']],
      pxj: [['HeLa 細胞はなぜ特別だった？', '研究室で分かれつづけたから。', '不死の細胞株。'],
        ['とり方の何がまちがっていた？', 'ヘンリエッタ・ラックスが知らず、同意もなかった。', '聞かれなかった。'],
        ['ムーア事件（1990年）は医師に何を求めた？', '判断に影響しうる研究やお金の利害を伝えること。', '利害を伝える。'],
        ['裁判所によると、ムーアは自分の細胞を所有した？', 'いいえ。横領の主張はみとめられない。', '伝えるはイエス、財産はノー。'],
        ['2013年に NIH はラックス家と何に合意した？', 'HeLa のゲノムのデータの利用を管理し、家族も審査委員会に入る。', '声。'],
        ['同意書は今、試料について何を書かねばならない？', '商業の利益に使われうるか、本人がそれを受けとるか。', '46.116。']]
    },
    las320u5: {
      w: [null,
        'In teach-back the clinician asks, "Can you tell me in your own words what we are going to do and what could go wrong?" It tests the explanation rather than the patient, and gaps can be fixed on the spot.',
        'Surveys from the 1990s onward show a large shift toward telling patients their cancer diagnosis directly in both Japan and Korea. Families are still closely involved, and doctors often talk with them as well as with the patient.',
        'A signature only records that a form was signed. Studies repeatedly find that many patients cannot recall the main risks soon after signing, which is why courts and ethicists look at the conversation, not the paper.',
        null],
      wj: [null,
        'ティーチバックでは、医療者が「これから何をして、何がうまくいかないことがあるか、ご自分のことばで言ってもらえますか」とたずねる。患者ではなく説明をためすもので、足りない所はその場で直せる。',
        '1990年代からの調べでは、日本でも韓国でも、がんの診断を患者に直接伝える方へ大きく変わった。家族は今も深くかかわり、医師は患者だけでなく家族ともよく話す。',
        '署名は、書類に名前が書かれたことを記録するだけ。署名してまもなく、多くの患者が主な危険を思い出せないことを、研究はくり返し見つけている。だから裁判所も倫理学者も、紙ではなく話し合いを見る。',
        null],
      r: {
        0: ['A surgeon explains a procedure clearly and without pressure to a patient who is still very drowsy from sedation, and the patient signs. Which element of informed consent is most clearly missing?',
          'Capacity: the patient was not able to make a decision at that moment',
          ['Disclosure, because the surgeon explained nothing', 'Voluntariness, because the surgeon threatened the patient', 'None; a signature completes consent'],
          'Informed consent needs disclosure, understanding, voluntariness and capacity together. Clear, unpressured information is wasted if the person cannot weigh it right now; the conversation should wait until the sedation wears off, unless it is an emergency.'],
        4: ['An elderly patient in Seoul tells the doctor, "Please explain everything to my daughter; she will decide for me." Which response best respects the patient\'s autonomy?',
          'Check that this is the patient\'s own free choice, then involve the daughter in the way the patient wishes, leaving room to change their mind',
          ['Refuse, and insist on telling the patient every detail anyway', 'Talk only to the daughter from now on without checking with the patient', 'Tell nobody and decide alone'],
          'Autonomy includes the freedom to hand a decision to someone you trust. The doctor\'s job is to make sure the choice is really the patient\'s and not pressure from others, and to keep the door open. Forcing information on someone can also disrespect them.']
      },
      rj: {
        0: ['外科医が、鎮静剤でまだひどくぼんやりしている患者に、処置をわかりやすく、おしつけずに説明し、患者が署名した。説明と同意のどの要素がいちばんはっきり欠けている？',
          '能力。患者はその時、決めることができなかった',
          ['開示。外科医は何も説明しなかったから', '自発性。外科医が患者をおどしたから', 'どれも欠けていない。署名で同意はそろう'],
          '説明と同意には、開示・理解・自発性・能力が同時に要る。わかりやすくおしつけない情報も、その人が今それをはかれなければむだになる。緊急でなければ、鎮静がさめるまで話は待つべき。'],
        4: ['ソウルの高齢の患者が医師に「娘にすべて説明してください。娘が私のかわりに決めます」と言う。患者の自律をいちばん尊重する答え方は？',
          'それが本人の自由な選択かを確かめ、本人の望む形で娘を加え、気持ちを変える余地も残す',
          ['ことわって、それでも本人にすべてを伝えるとおしとおす', '本人に確かめずに、これからは娘とだけ話す', 'だれにも伝えず、ひとりで決める'],
          '自律には、信じる人に決定をまかせる自由もふくまれる。医師の仕事は、その選択がほかの人の圧力ではなく本当に本人のものかを確かめ、とびらを開けておくこと。情報をむりにおしつけることも、人を尊重しないことになりうる。']
      },
      x: [['In Montgomery v Lanarkshire Health Board (2015), the UK Supreme Court said doctors must tell patients about "material" risks. What makes a risk material?',
          'A reasonable person in the patient\'s position would be likely to attach significance to it, or the doctor knows or should know that this particular patient would',
          ['Only risks above 1 percent', 'Only risks that most doctors would mention', 'Only risks that are written in the hospital\'s leaflet'],
          'The court moved the test from what doctors usually do to what matters to patients. It added that materiality "cannot be reduced to percentages": a small risk can matter a great deal if its effect on this person\'s life would be serious.'],
        ['In Percival\'s Medical Ethics (1803), what does he advise about telling a patient that they may die?',
          'Avoid gloomy predictions; give timely notice of danger to the patient\'s friends, and to the patient only if absolutely necessary, since the physician should be a minister of hope',
          ['Always tell the patient first and in full detail', 'Never tell anyone, including the family', 'Let the patient read their own records'],
          'Percival\'s view, that hope helps healing and bad news should go to the family, shaped medicine for over a century and resembles older practice in Japan and Korea. Today\'s law, as in Montgomery, starts instead from the patient\'s right to know.']],
      xj: [['モンゴメリー対ラナークシャー保健委員会（2015年）で、英国最高裁は、医師は「重要な」危険を患者に伝えねばならないとした。何が危険を重要にする？',
          '患者の立場にある分別のある人がそれを大事だと思いそうなこと、またはこの患者がそう思うと医師が知っている（知るべき）こと',
          ['1パーセントより大きい危険だけ', 'たいていの医師が口にする危険だけ', '病院のちらしに書いてある危険だけ'],
          '裁判所は、物差しを医師がふつうすることから、患者にとって大事なことへ移した。重要かどうかは「パーセントに還元できない」とも加えた。小さな危険も、この人の暮らしへの影響が重ければとても大事になる。'],
        ['パーシヴァル『医の倫理』（1803年）は、患者に死ぬかもしれないと伝えることについてどう助言する？',
          '暗い予言はさけ、危険は患者の身近な人に早めに知らせ、患者本人にはどうしても必要なときだけ。医師は希望の使者であるべきだから',
          ['いつも患者に先に、くわしく伝える', '家族をふくめ、だれにも伝えない', '患者に自分の記録を読ませる'],
          '希望は回復を助け、悪い知らせは家族へという考えは、100年以上医療を形づくり、日本や韓国の昔のやり方にも似ている。今の法は、モンゴメリーのように、そのかわりに患者の知る権利から出発する。']],
      f: { tm: 'Example: "No. A signature is evidence that a conversation may have happened, not consent itself. Consent needs disclosure of the material risks and alternatives, understanding, a free choice and the capacity to make it. In Montgomery (2015) the UK Supreme Court said the duty is not fulfilled by \'routinely demanding her signature on a consent form\' or by burying patients in technical information. If I signed without reading and nobody checked that I understood the key risks, my consent was thin. A better process is a short conversation, teach-back, and time to ask questions."',
        tmj: '例：「いいえ。署名は、話し合いがあったかもしれないという証拠であって、同意そのものではない。同意には、重要な危険とほかの方法の開示、理解、自由な選択、そして選ぶ能力が要る。2015年のモンゴメリー事件で、英国最高裁は、その義務は『同意書への署名を決まりきったように求めること』や、患者を専門の情報でうめることでは果たされないと言った。読まずに署名し、主な危険をわかったかだれも確かめなかったなら、私の同意はうすい。よいやり方は、短い話し合い、ティーチバック、質問する時間。」',
        refs: ['R. R. Faden and T. L. Beauchamp (1986), A History and Theory of Informed Consent, Oxford University Press', 'Canterbury v. Spence (1972), 464 F.2d 772 (D.C. Cir.)', 'A. Akabayashi and B. T. Slingsby (2006), Informed consent revisited: Japan and the U.S., American Journal of Bioethics 6(1), 9–14'] },
      ...RD(src('UK Supreme Court, Montgomery v Lanarkshire Health Board [2015] UKSC 11, judgment of Lord Kerr and Lord Reed, paragraphs 74–108', '英国最高裁判所「モンゴメリー対ラナークシャー保健委員会」（2015年）カー卿とリード卿の判決 第74〜108段落', 'https://supremecourt.uk/uploads/uksc_2013_0136_judgment_fd5635b4cd.pdf', 43,
          'Why did the court say the old test (what a responsible body of doctors would disclose) no longer fits? Find two social changes it describes, then explain the "therapeutic exception" and its limits.',
          '昔の物差し（責任ある医師の集まりが伝えること）はもう合わないと裁判所が言ったのはなぜか。それが説明する社会の変化を2つ見つけ、そのあと「治療上の例外」とその限界を説明しよう。'),
        src('Thomas Percival, Medical Ethics (1803; 1849 edition), Chapter II "Of Professional Conduct in Private, or General Practice", sections 1–4', 'トマス・パーシヴァル『医の倫理』（1803年、1849年版）第2章「個人の診療でのふるまい」第1〜4節', 'https://archive.org/details/b21935002', 6,
          'Compare section 3 with Montgomery paragraph 87. What has changed in two hundred years, and is anything in Percival still worth keeping?',
          '第3節をモンゴメリーの第87段落とくらべよう。200年で何が変わったか。パーシヴァルの中に、今も残す価値のあるものはあるか。'),
        tb('nu', '16.3', 'Legal Dimensions of Care', '16-3-legal-dimensions-of-care', 46,
          'Who is responsible for which parts of informed consent: the physician, the nurse, the patient? What is the exception for emergencies?',
          '説明と同意のどの部分にだれが責任をもつか。医師、看護師、患者。緊急のときの例外は何か。'),
        tb('nu', '5.2', 'Ethical Practice in Culture and Diversity', '5-2-ethical-practice-in-culture-and-diversity', 12,
          'How should a clinician respond when a patient\'s culture gives the family a central role in decisions? Use one example from this section.',
          '患者の文化が決定で家族に中心の役わりをあたえるとき、医療者はどう応じるべきか。この節から例を1つ使おう。')),
      px: [['Name the four elements of informed consent.', 'Disclosure, understanding, voluntariness and capacity.', 'Tell, grasp, free, able.'],
        ['What is teach-back?', 'Asking the patient to explain the plan in their own words.', 'Tests the explanation.'],
        ['What is a material risk according to Montgomery?', 'One a reasonable person in the patient\'s position, or this patient, would find significant.', 'Patient-centred.'],
        ['Can materiality be set as a percentage?', 'No; it depends on the nature and effect of the risk for this person.', 'Para 89.'],
        ['What did Percival advise about bad news?', 'Tell friends early, the patient only if absolutely necessary.', 'Minister of hope.'],
        ['Is it autonomous to let one\'s family decide?', 'It can be, if it is the patient\'s own free choice.', 'Check whose choice.']],
      pxj: [['説明と同意の4つの要素を挙げる。', '開示、理解、自発性、能力。', '伝える、わかる、自由、できる。'],
        ['ティーチバックとは？', '患者に計画を自分のことばで説明してもらうこと。', '説明をためす。'],
        ['モンゴメリーでの重要な危険とは？', '患者の立場の分別ある人、またはこの患者が大事だと思う危険。', '患者が中心。'],
        ['重要さはパーセントで決められる？', 'いいえ。この人にとっての危険の中身と影響による。', '第89段落。'],
        ['パーシヴァルは悪い知らせについて何と助言した？', '身近な人には早めに、本人にはどうしても必要なときだけ。', '希望の使者。'],
        ['家族に決めてもらうことは自律でありうる？', '本人の自由な選択なら、ありうる。', 'だれの選択か確かめる。']]
    },
    las320u6: {
      w: ['Before ventilators, when the brain stopped working, breathing stopped and the heart soon failed, so all signs of death came together. Machines separated them: the heart could keep beating in a body whose brain had permanently stopped.',
        'Surgeon Wada Jurō\'s 1968 heart transplant in Sapporo raised doubts about how the donor\'s death was determined and whether the recipient needed a new heart. The resulting distrust delayed the next heart transplant until 1999.',
        'Spain\'s deceased-donor rate is more than 40 per million people, among the highest in the world, while Japan\'s has stayed around 1 per million. Law, hospital systems and trust explain much of the gap.',
        'When the heart keeps beating, blood keeps oxygen flowing to the organs until they are removed. Organs from donors whose hearts have already stopped suffer more damage in the minutes without circulation.',
        null],
      wj: ['人工呼吸器の前は、脳が働かなくなると呼吸が止まり、まもなく心臓も止まったので、死のしるしはそろって来た。機械がそれを分けた。脳が永久に止まった体で、心臓が動きつづけられるようになった。',
        '和田寿郎医師が1968年に札幌で行った心臓移植は、ドナーの死の判定のしかたや、受けた人に新しい心臓が本当に要ったかについて疑いを生んだ。その不信のため、つぎの心臓移植は1999年までおくれた。',
        'スペインの死後の臓器提供は100万人あたり40をこえ、世界でもっとも高い国の1つ。日本は100万人あたり約1にとどまってきた。法、病院のしくみ、信頼が、その差の多くを説明する。',
        '心臓が動いていると、臓器がとり出されるまで血が酸素を送りつづける。心臓がもう止まったドナーの臓器は、血がめぐらない数分のあいだに、より多くの傷を受ける。',
        null],
      r: {
        4: ['Suppose a 14-year-old in Japan is declared brain dead today. They had never filled in a donor card and had never said they refused donation. Under the law as revised in 2009, can their organs be donated?',
          'Yes, if the family gives written consent',
          ['No; children under 15 can never donate', 'Yes, without asking anyone', 'Only if a court orders it'],
          'Under the 1997 law, donation needed the person\'s own written wish, and only people aged 15 or over could make one, so children could not donate in Japan. The 2009 revision, in force from 2010, lets the family consent when the person had not refused.']
      },
      rj: {
        4: ['日本で、14歳の子が今日、脳死と判定されたとする。ドナーカードを書いたことはなく、提供をことわるとも言っていなかった。2009年に改められた法では、臓器を提供できる？',
          'できる。家族が書面で同意すれば',
          ['できない。15歳未満はけっして提供できない', 'できる。だれにも聞かずに', '裁判所が命じたときだけ'],
          '1997年の法では、提供には本人の書面の意思が要り、それを示せるのは15歳以上だけだったので、日本では子どもは提供できなかった。2009年の改正（2010年から）は、本人がことわっていなければ家族の同意で提供できるようにした。']
      },
      x: [['In its 2008 report, which term did the U.S. President\'s Council on Bioethics prefer instead of "brain death"?',
          '"Total brain failure"',
          ['"Irreversible sleep"', '"Partial brain death"', '"Heart failure"'],
          'The Council worried that "brain death" suggests a special kind of death, as if the person were dead only in the brain. "Total brain failure" names the clinical condition and leaves the question "is this death?" to be argued openly.'],
        ['What new reason did the majority of the President\'s Council give for treating total brain failure as death?',
          'The patient can no longer do the fundamental work of a living organism: openness to the surrounding world and the drive to act on it',
          ['The heart always stops within an hour', 'The body becomes cold immediately', 'Organ donation requires it'],
          'Older defenders said the brain integrates the body, but critics showed that some bodies with total brain failure keep many integrated functions for long periods. The Council\'s majority shifted to this new argument; a minority disagreed.']],
      xj: [['2008年の報告で、米国大統領生命倫理評議会は「脳死」のかわりにどのことばを選んだ？',
          '「脳の全機能の停止（トータル・ブレイン・フェイリャー）」',
          ['「戻らないねむり」', '「部分的な脳死」', '「心不全」'],
          '評議会は、「脳死」が、脳だけで死んでいるような特別な死を思わせることを心配した。「脳の全機能の停止」は臨床の状態を名づけ、「これは死か」という問いを、開かれた議論にゆだねる。'],
        ['大統領生命倫理評議会の多数は、脳の全機能の停止を死とみなす新しい理由として何を挙げた？',
          '患者は、生きた有機体の根本の仕事、つまりまわりの世界に開かれていることと、それに働きかけようとする力を、もうできない',
          ['心臓はかならず1時間以内に止まる', '体がすぐに冷たくなる', '臓器提供がそれを求める'],
          '昔の擁護者は脳が体をまとめていると言ったが、批判する人は、脳の全機能が止まった体の一部が、まとまった働きを長く保つことを示した。評議会の多数はこの新しい議論に移った。少数は反対した。']],
      f: { tm: 'Example: "After Wada\'s 1968 transplant, many Japanese people suspected that doctors had declared death too quickly to get a heart. Death in Japan was also widely understood as a family and social process, not only a medical measurement. So when the 1997 law allowed brain-death determination only for donation and only with the person\'s written consent, it reflected that caution. I think the key lesson is that public trust is part of medicine: one doubtful case can stop a whole practice for decades, and transparent rules and independent checks are how trust is rebuilt."',
        tmj: '例：「和田の1968年の移植のあと、多くの日本の人は、心臓を手に入れるために医師が早く死を判定しすぎたと疑った。日本では、死はまた、医学の測定だけでなく、家族と社会の過程として広く受けとられていた。だから1997年の法が、提供のときだけ、本人の書面の同意があるときだけ脳死の判定をみとめたのは、その用心を映していた。大事な教訓は、人々の信頼も医療の一部だということだと思う。疑わしい1つの事例が、何十年も1つの医療を止めうる。開かれた決まりと独立した確認が、信頼をとりもどす方法。」',
        refs: ['Ad Hoc Committee of the Harvard Medical School (1968), A definition of irreversible coma, JAMA 205, 337–340', 'M. Lock (2002), Twice Dead: Organ Transplants and the Reinvention of Death, University of California Press', 'President\'s Commission for the Study of Ethical Problems in Medicine (1981), Defining Death, U.S. Government Printing Office'] },
      ...RD(src('President\'s Council on Bioethics, Controversies in the Determination of Death (2008), Chapter 2 "Terminology"', '米国大統領生命倫理評議会『死の判定をめぐる論争』（2008年）第2章「用語」', PCBE + 'chapter2.html', 9,
          'List the different terms in the table. Why does the choice of word matter for families and for donation?',
          '表にあるいろいろな用語を書き出そう。ことばの選び方は、家族と臓器提供にとってなぜ大事か。'),
        src('President\'s Council on Bioethics, Controversies in the Determination of Death (2008), Chapter Five "Implications for Policy and Practice"', '米国大統領生命倫理評議会『死の判定をめぐる論争』（2008年）第5章「政策と実際への影響」', PCBE + 'chapter5.html', 24,
          'What would change in hospitals if total brain failure were not accepted as death? Summarize the Council\'s answer.',
          '脳の全機能の停止が死とみとめられなければ、病院で何が変わるか。評議会の答えをまとめよう。'),
        src('President\'s Council on Bioethics, Controversies in the Determination of Death (2008), Chapter Seven "A Summary of the Council\'s Debate on the Neurological Standard for Determining Death"', '米国大統領生命倫理評議会『死の判定をめぐる論争』（2008年）第7章「神経学的な死の基準についての評議会の議論のまとめ」', PCBE + 'chapter7.html', 10,
          'State the majority position and the minority position in one sentence each. Which do you find more convincing, and why?',
          '多数の立場と少数の立場を1文ずつで書こう。どちらに納得するか。それはなぜか。'),
        tb('ls', '17.1', 'Biological, Psychological, and Social Aspects of Death and Dying', '17-1-biological-psychological-and-social-aspects-of-death-and-dying', 62,
          'How does the Uniform Determination of Death Act define death? Then compare the cultural views of death in this section with what you know of Japan and Korea.',
          '「統一死亡判定法」は死をどう定めるか。そのあと、この節の死についての文化の見方を、日本や韓国について知っていることとくらべよう。')),
      px: [['Why did ventilators make death harder to define?', 'The heart could keep beating after the brain had permanently stopped.', 'Signs separated.'],
        ['When were Japan\'s first and second heart transplants?', '1968 and 1999.', '31 years apart.'],
        ['What term did the President\'s Council prefer?', 'Total brain failure.', 'Not "brain death".'],
        ['What new rationale did the Council\'s majority give?', 'Loss of the fundamental work of a living organism.', 'Openness and drive.'],
        ['What did Japan\'s 2009 revision change?', 'Family consent became enough if the person had not refused; children could donate.', 'From 2010.'],
        ['Why are brain-dead donors\' organs in better condition?', 'Circulation continues until removal.', 'Beating heart.']],
      pxj: [['人工呼吸器で死の定義がむずかしくなったのはなぜ？', '脳が永久に止まったあとも心臓が動きつづけられたから。', 'しるしが分かれた。'],
        ['日本の1回目と2回目の心臓移植はいつ？', '1968年と1999年。', '31年あいた。'],
        ['大統領生命倫理評議会が選んだことばは？', '脳の全機能の停止。', '「脳死」ではない。'],
        ['評議会の多数が挙げた新しい理由は？', '生きた有機体の根本の仕事を失ったこと。', '開かれと働きかけ。'],
        ['日本の2009年の改正は何を変えた？', '本人がことわっていなければ家族の同意で足り、子どもも提供できるようになった。', '2010年から。'],
        ['脳死のドナーの臓器の状態がよいのはなぜ？', 'とり出すまで血がめぐるから。', '動く心臓。']]
    },
    las320u7: {
      w: ['Karen Ann Quinlan was in a persistent vegetative state. In 1976 the New Jersey Supreme Court held that her right to refuse treatment could be exercised by her father as guardian, with the doctors and a hospital ethics committee agreeing. She breathed on her own after the ventilator was removed and lived until 1985.',
        'Korea\'s law on hospice and life-sustaining treatment took full effect in February 2018. Adults can register an advance statement refusing treatments such as CPR, ventilators and dialysis at the end of life; doctors check the register and the patient\'s condition before acting on it.',
        null,
        'In 2009 Korea\'s Supreme Court ruled that a woman in a persistent vegetative state could have her ventilator removed, because the evidence showed what she would have wanted and treatment could no longer restore her. This case led to the 2016 law.',
        'In 2018 Japan\'s health ministry gave Advance Care Planning the nickname "jinsei kaigi" (life meeting). The idea is repeated conversations, not one form, among the patient, family and care team about values and future care.'],
      wj: ['カレン・アン・クインランは遷延性意識障害の状態だった。1976年、ニュージャージー州最高裁は、治療をことわる彼女の権利を、医師と病院の倫理委員会が同意するなら後見人の父が使えるとした。人工呼吸器を外したあと彼女は自分で呼吸し、1985年まで生きた。',
        '韓国のホスピスと延命医療についての法は2018年2月にすべて施行された。大人は、人生の終わりに心肺蘇生・人工呼吸器・透析などをことわる事前の意向書を登録できる。医師は、それにしたがう前に登録と患者の状態を確かめる。',
        null,
        '2009年、韓国の大法院は、遷延性意識障害の女性の人工呼吸器を外してよいとした。本人が望んだであろうことが証拠から示され、治療がもう回復させられなかったから。この事件が2016年の法につながった。',
        '2018年、日本の厚生労働省は、アドバンス・ケア・プランニングに「人生会議」という愛称をつけた。1枚の書類ではなく、患者・家族・医療とケアのチームが、大事にしていることとこれからのケアについてくり返し話すという考え。'],
      r: {
        2: ['A man wrote at 40, "If I ever have dementia, I refuse all tube feeding." At 80 he has moderate dementia, cannot swallow safely, but seems calm and content. Which is the best reading of the problem his directive raises?',
          'His earlier wishes may not fit his present situation and self, so the team must interpret them with his family rather than apply them mechanically',
          ['Advance directives are illegal, so it can be ignored', 'Nobody can ever read an advance directive', 'The directive must be followed instantly without any discussion'],
          'This is the classic weakness: people write directives about imagined futures, and their values can change. Ethicists disagree whether the earlier, reflective self or the present, contented self should count more. Repeated conversations, as in Advance Care Planning, reduce the gap.']
      },
      rj: {
        2: ['ある男性は40歳のとき「もし認知症になったら、管による栄養はすべてことわる」と書いた。80歳の今、中くらいの認知症で、安全に飲みこめないが、おだやかで満ちたりて見える。この意向書が生む問題の読み方として最もよいのは？',
          '前の望みが今の状況と今の本人に合わないかもしれないので、チームは機械的に当てはめず、家族とともに読みとかねばならない',
          ['事前指示は違法なので無視してよい', '事前指示はだれにも読めない', '何も話し合わずにすぐ意向書にしたがわねばならない'],
          'これが典型的な弱点。人は想像した未来について指示を書き、価値観は変わりうる。前のよく考えた自分と、今の満ちたりた自分のどちらを重く見るか、倫理学者の意見は分かれる。アドバンス・ケア・プランニングのようなくり返しの話し合いが、そのずれを小さくする。']
      },
      x: [['In Cruzan v. Director, Missouri Department of Health (1990), what did the U.S. Supreme Court allow Missouri to require before life-sustaining treatment is withdrawn from an incompetent patient?',
          'Clear and convincing evidence of the patient\'s own wishes',
          ['The approval of two judges and a priest', 'A written order from the state governor', 'Nothing; families may always decide alone'],
          'The Court assumed a competent person has a protected right to refuse lifesaving food and fluids, but said a state may guard against mistakes with a high standard of proof. Nancy Cruzan\'s family later found more witnesses, and a Missouri court allowed the tube to be removed.'],
        ['In her concurring opinion in Cruzan, what did Justice O\'Connor suggest might be constitutionally required?',
          'That states give effect to the decisions of a surrogate the patient appointed',
          ['That all patients sign a living will at age 18', 'That doctors decide alone for unconscious patients', 'That feeding tubes be banned'],
          'O\'Connor noted that few people leave explicit instructions. Honouring a chosen proxy, someone who knows the patient\'s values, may protect the right to refuse treatment better than demanding written evidence. It is why advice today stresses naming a decision-maker.']],
      xj: [['クルーザン対ミズーリ州保健局長（1990年）で、米最高裁は、判断できない患者の延命治療を止める前に、ミズーリ州が何を求めてよいとした？',
          '本人自身の望みの、明白で説得力のある証拠',
          ['2人の裁判官と1人の聖職者の承認', '州知事の書面の命令', '何も要らない。家族がいつでもひとりで決めてよい'],
          '裁判所は、判断できる人には命を保つ食べ物と水分をことわる守られた権利があると仮定したが、州は高い証明の基準でまちがいを防いでよいとした。ナンシー・クルーザンの家族はのちに証人をもっと見つけ、ミズーリ州の裁判所は管を外すことをみとめた。'],
        ['クルーザン事件の同意意見で、オコナー判事は何が憲法上求められるかもしれないと言った？',
          '患者が選んだ代理人の決定を、州が実際に生かすこと',
          ['18歳で全員がリビング・ウィルに署名すること', '意識のない患者については医師がひとりで決めること', '栄養の管を禁止すること'],
          'オコナーは、はっきりした指示を残す人は少ないと述べた。患者の価値観を知る、選ばれた代理人の決定を尊重することは、書面の証拠を求めるより、治療をことわる権利をよく守りうる。今の助言が、決める人を名ざしておくことを強調するのはそのため。']],
      f: { tm: 'Example: "Ideally, she decides, through what she said and wrote before. If she left an advance directive or named someone to speak for her, that guides the team. If not, the family should not simply choose what they would want; they should report what she would have wanted, which is called substituted judgment. Courts differ on the proof required: Cruzan let Missouri demand clear and convincing evidence, while Korea\'s 2009 case accepted her presumed wishes. That is why I would rather hold a jinsei kaigi now and name a proxy than leave it to a court."',
        tmj: '例：「理想は、彼女自身が、前に言ったことや書いたことを通して決めること。事前指示を残したり、代わりに話す人を名ざしていれば、それがチームを導く。なければ、家族は自分たちの望みを選ぶのではなく、彼女が望んだであろうことを伝えるべき。これを代行判断という。求める証明は裁判所でちがう。クルーザンではミズーリ州が明白で説得力のある証拠を求めてよいとされ、韓国の2009年の事件は推定される意思をみとめた。だから私は、裁判所にまかせるより、今人生会議をして代理人を名ざしたい。」',
        refs: ['In re Quinlan (1976), 70 N.J. 10, 355 A.2d 647', 'K. M. Detering et al. (2010), The impact of advance care planning on end of life care in elderly patients: randomised controlled trial, BMJ 340, c1345', 'SUPPORT Principal Investigators (1995), A controlled trial to improve care for seriously ill hospitalized patients, JAMA 274, 1591–1598'] },
      ...RD(src('U.S. Supreme Court, Cruzan v. Director, Missouri Department of Health, 497 U.S. 261 (1990), opinion of the Court by Chief Justice Rehnquist', '米最高裁判所「クルーザン対ミズーリ州保健局長」（1990年）レンキスト首席判事による法廷意見', 'https://www.law.cornell.edu/supremecourt/text/497/261', 51,
          'Trace the steps of the Court\'s reasoning: the common-law background (including Quinlan), the assumed right, and why a state may require clear and convincing evidence. Where do you agree or disagree?',
          '法廷の理由の段どりをたどろう。コモン・ローの背景（クインランもふくむ）、仮定された権利、そして州が明白で説得力のある証拠を求めてよい理由。どこに賛成し、どこに反対するか。'),
        src('U.S. Supreme Court, Cruzan v. Director, Missouri Department of Health, 497 U.S. 261 (1990), Justice O\'Connor, concurring', '米最高裁判所「クルーザン対ミズーリ州保健局長」（1990年）オコナー判事の同意意見', 'https://www.law.cornell.edu/supremecourt/text/497/261', 11,
          'Why does O\'Connor think a chosen surrogate matters? How is this related to Japan\'s jinsei kaigi?',
          'オコナーは、選ばれた代理人がなぜ大事だと考えるか。それは日本の人生会議とどうつながるか。'),
        tb('ls', '17.2', 'End-of-Life Care', '17-2-end-of-life-care', 46,
          'Compare hospital care, dying at home and hospice. What documents does the section list for end-of-life decisions, and what does each one do?',
          '病院でのケア、家での死、ホスピスをくらべよう。この節は人生の終わりの決定のためにどんな書類を挙げ、それぞれは何をするか。')),
      px: [['What did the Quinlan case decide?', 'Her father as guardian could exercise her right to have the ventilator removed.', 'New Jersey, 1976.'],
        ['What standard did Cruzan allow Missouri to require?', 'Clear and convincing evidence of the patient\'s wishes.', 'High proof.'],
        ['What did O\'Connor stress?', 'Honouring a surrogate the patient appointed.', 'Name a proxy.'],
        ['What does Korea\'s 2018 law allow?', 'Adults to register advance statements about life-sustaining treatment.', 'A register.'],
        ['What is a weakness of advance directives?', 'Wishes can change and old documents may not fit the situation.', 'Imagined futures.'],
        ['What is jinsei kaigi?', 'Japan\'s name for Advance Care Planning: repeated conversations about care.', 'Life meeting.']],
      pxj: [['クインラン事件は何を決めた？', '後見人の父が、人工呼吸器を外す彼女の権利を使えるとした。', 'ニュージャージー、1976年。'],
        ['クルーザン事件はミズーリ州にどんな基準をみとめた？', '患者の望みの明白で説得力のある証拠。', '高い証明。'],
        ['オコナーは何を強調した？', '患者が選んだ代理人を尊重すること。', '代理人を名ざす。'],
        ['韓国の2018年の法は何をみとめる？', '大人が延命治療についての事前の意向書を登録すること。', '登録。'],
        ['事前指示の弱点は？', '望みは変わりうるし、古い書類が状況に合わないことがある。', '想像した未来。'],
        ['人生会議とは？', '日本のアドバンス・ケア・プランニングの呼び名。ケアについてくり返し話すこと。', 'いのちの会議。']]
    },
    las320u8: {
      w: [null,
        'In 2023 the Dutch review committees received 9,068 notifications, about 5.4 percent of all deaths, roughly 1 in 20. In 2024 the number rose to 9,958, or 5.8 percent.',
        null,
        'Oregon voters approved the Death with Dignity Act in 1994, and after legal challenges it took effect in October 1997. It allows doctors to prescribe lethal medication that terminally ill adults take themselves.',
        'If many requests come from uncontrolled pain, fear or depression, good palliative and hospice care may remove the reason for the request. Supporters reply that in Oregon the most common reasons are loss of autonomy and dignity, not pain.'],
      wj: [null,
        '2023年、オランダの審査委員会は9,068件の届け出を受け、すべての死の約5.4パーセント、およそ20人に1人だった。2024年には9,958件、5.8パーセントにふえた。',
        null,
        'オレゴン州の有権者は1994年に尊厳死法を承認し、裁判の争いのあと1997年10月に施行された。医師が、終末期の大人が自分で飲む致死の薬を処方することをみとめる。',
        '多くの求めが、おさえられない痛み、おそれ、うつから来るなら、よい緩和ケアとホスピスが求める理由をなくしうる。賛成する人は、オレゴン州でいちばん多い理由は痛みではなく、自律と尊厳を失うことだと答える。'],
      r: {
        0: ['A doctor prescribes a lethal medicine to a terminally ill woman, who later takes it at home by herself while her family is present. Which describes this best?',
          'Assisted suicide, because she takes the drug herself',
          ['Euthanasia, because a doctor was involved', 'Withdrawal of treatment, like removing a ventilator', 'Palliative sedation, because it relieves suffering'],
          'The difference is who performs the final act. In euthanasia the doctor administers the drug; in assisted suicide the patient takes it. Oregon allows only the second; the Netherlands allows both, and euthanasia is by far the more common there.'],
        2: ['Suppose a country allows assisted death only for terminally ill adults. A critic warns that over time the rules may widen to other groups and that vulnerable people may come to feel pressure to ask. Which argument is the critic making?',
          'The slippery slope argument',
          ['The argument from autonomy', 'The doctrine of double effect', 'The argument from mercy'],
          'A slippery-slope argument says a first step will lead to later steps that are worse. Its strength depends on evidence. The Netherlands has widened eligibility to some psychiatric and dementia cases, which critics cite, while supporters point to the careful review that each case receives.']
      },
      rj: {
        0: ['医師が終末期の女性に致死の薬を処方し、彼女はのちに家族のいる家で、自分でそれを飲む。いちばんよく当てはまるのは？',
          '自殺ほう助。本人が自分で薬を飲むから',
          ['安楽死。医師がかかわったから', '人工呼吸器を外すような治療の中止', '苦しみをやわらげるので、緩和的鎮静'],
          'ちがいは、最後の行為をだれがするか。安楽死では医師が薬をあたえ、自殺ほう助では患者が飲む。オレゴン州は後者だけをみとめ、オランダは両方をみとめ、そこでは安楽死の方がずっと多い。'],
        2: ['ある国が、終末期の大人にだけ医師の手助けによる死をみとめているとする。批判する人は、時がたつと決まりがほかの集団へ広がり、弱い立場の人が求めるよう圧力を感じるようになるかもしれないと警告する。批判する人がしているのはどの議論？',
          'すべりやすい坂の議論',
          ['自律からの議論', '二重結果の原理', '慈悲からの議論'],
          'すべりやすい坂の議論は、最初の一歩が、もっと悪いのちの一歩につながると言う。強さは証拠による。オランダは対象を一部の精神疾患や認知症に広げ、批判する人はそれを挙げる。賛成する人は、1件ずつのていねいな審査を指す。']
      },
      x: [['According to the Dutch Regional Euthanasia Review Committees\' annual report for 2024, in how many cases did physicians not meet the due care criteria?',
          'Six, out of 9,958 notifications',
          ['None at all', 'About half', 'About 900'],
          'Every case must be notified and reviewed after the fact. In 2024 the committees found six where due care was not met, for example an independent physician was not properly consulted. Critics ask whether review after death can catch everything; supporters see openness.'],
        ['In Oregon\'s 2023 Death with Dignity Act report, what was the most frequently reported end-of-life concern of those who died after taking the medication?',
          'Losing autonomy (about 92 percent)',
          ['Uncontrolled pain', 'The cost of treatment', 'Fear of hospitals'],
          'The top three concerns were loss of autonomy, being less able to enjoy activities and loss of dignity. Inadequate pain control is reported far less often, which matters for the argument that better palliative care would remove most requests.']],
      xj: [['オランダの地域安楽死審査委員会の2024年の年次報告によると、医師が注意の基準を満たさなかったのは何件？',
          '9,958件の届け出のうち6件',
          ['1件もない', '約半分', '約900件'],
          'すべての事例は、あとから届け出られ審査される。2024年、委員会は注意の基準が満たされなかった事例を6件見つけた。たとえば独立した医師に正しく相談しなかった。死のあとの審査ですべてをとらえられるのかと批判する人は問い、賛成する人は開かれていると見る。'],
        ['オレゴン州の2023年の尊厳死法の報告で、薬を飲んで亡くなった人が人生の終わりの心配としていちばん多く挙げたのは？',
          '自律を失うこと（約92パーセント）',
          ['おさえられない痛み', '治療の費用', '病院へのおそれ'],
          '上位3つは、自律を失うこと、楽しみの活動ができなくなること、尊厳を失うこと。痛みのおさえが足りないことはずっと少ない。よい緩和ケアがあれば求めのほとんどはなくなるという議論にとって、大事な事実。']],
      f: { tm: 'Example: "I see both sides. The case for allowing it rests on autonomy and mercy: a competent person facing unbearable suffering should not be forced to endure it. The fear is the slippery slope: the Dutch rules now cover some people with dementia or psychiatric illness, and the share of deaths has risen to about 1 in 20. The data do not settle the question by themselves: the Dutch committees review every case and find few breaches, but critics doubt that review after death can see pressure. I would support a narrow law with strong palliative care, waiting periods and independent review."',
        tmj: '例：「両方の言い分が見える。みとめる理由は自律と慈悲にある。判断できる人が耐えられない苦しみに向き合うとき、それに耐えるよう強いられるべきではない。心配はすべりやすい坂。オランダの決まりは今、認知症や精神疾患の一部の人もふくみ、死にしめる割合は約20人に1人に上がった。データだけでは問いは決まらない。オランダの委員会は全件を審査し、違反は少ないと見るが、批判する人は、死のあとの審査で圧力が見えるのか疑う。私は、強い緩和ケア、待つ期間、独立した審査のある、せまい法に賛成したい。」',
        refs: ['J. Rachels (1975), Active and passive euthanasia, New England Journal of Medicine 292, 78–80', 'E. J. Emanuel et al. (2016), Attitudes and practices of euthanasia and physician-assisted suicide in the United States, Canada, and Europe, JAMA 316, 79–90', 'D. Velleman (1992), Against the right to die, Journal of Medicine and Philosophy 17, 665–681'] },
      ...RD(src('Robert Young, "Voluntary Euthanasia", Stanford Encyclopedia of Philosophy (revised 2024), sections 1–3', 'ロバート・ヤング「自発的安楽死」スタンフォード哲学百科（2024年改訂）第1〜3節', 'https://plato.stanford.edu/entries/euthanasia-voluntary/', 40,
          'List the five conditions often proposed for candidacy. Then summarize the moral case in section 3 in three steps. Which condition would you add or remove?',
          '対象となるためによく挙げられる5つの条件を書き出そう。そのあと、第3節の道徳の言い分を3段でまとめよう。どの条件を足すか、または外すか。'),
        src('Regional Euthanasia Review Committees (the Netherlands), Annual Report 2024: Foreword, Summary, Introduction and Chapter 2 "Figures in 2024"', 'オランダ地域安楽死審査委員会『年次報告 2024年』：はじめに、要約、序論、第2章「2024年の数字」（英語版）', 'https://english.euthanasiecommissie.nl/site/binaries/site-content/collections/documents/annual-reports/archive/annual-report/annual-reports/rte-annual-report-2024.pdf', 30,
          'What do the numbers show about who asks for euthanasia and why? Which figures would a supporter and a critic each point to?',
          '数字は、だれがなぜ安楽死を求めるかについて何を示すか。賛成する人と批判する人は、それぞれどの数字を指すか。'),
        src('Oregon Health Authority, Oregon Death with Dignity Act: 2023 Data Summary (2024)', 'オレゴン州保健局『オレゴン州尊厳死法 2023年のデータのまとめ』（2024年）', 'https://www.oregon.gov/oha/PH/PROVIDERPARTNERRESOURCES/EVALUATIONRESEARCH/DEATHWITHDIGNITYACT/Documents/year26.pdf', 27,
          'Compare the number of prescriptions with the number of deaths from the medication. What might explain the difference?',
          '処方の数と、薬による死の数をくらべよう。そのちがいは何で説明できるか。'),
        tb('nu', '36.4', 'Legal and Ethical Considerations', '36-4-legal-and-ethical-considerations', 27,
          'Distinguish euthanasia, assisted death and palliative sedation as the section defines them. Why does the distinction matter for nurses?',
          'この節の定義で、安楽死、手助けによる死、緩和的鎮静を区別しよう。そのちがいは看護師にとってなぜ大事か。')),
      px: [['What is the difference between euthanasia and assisted suicide?', 'In euthanasia the doctor gives the drug; in assisted suicide the patient takes it.', 'Who acts last.'],
        ['What share of Dutch deaths involved euthanasia in 2024?', 'About 5.8 percent (9,958 cases).', 'About 1 in 17–20.'],
        ['In how many Dutch cases was due care not met in 2024?', 'Six.', 'Reviewed after.'],
        ['Since when has Oregon\'s law been in effect?', '1997.', 'Approved 1994.'],
        ['What concern was most common in Oregon in 2023?', 'Losing autonomy.', 'Not pain.'],
        ['What is the slippery slope argument?', 'Rules may widen over time and vulnerable people may feel pressure.', 'First step, later steps.']],
      pxj: [['安楽死と自殺ほう助のちがいは？', '安楽死は医師が薬をあたえ、自殺ほう助は患者が飲む。', '最後にだれがするか。'],
        ['2024年、オランダの死のどれだけが安楽死だった？', '約5.8パーセント（9,958件）。', '約17〜20人に1人。'],
        ['2024年、オランダで注意の基準が満たされなかったのは何件？', '6件。', 'あとで審査。'],
        ['オレゴン州の法はいつから効いている？', '1997年。', '1994年に承認。'],
        ['2023年のオレゴン州でいちばん多かった心配は？', '自律を失うこと。', '痛みではない。'],
        ['すべりやすい坂の議論とは？', '決まりが時とともに広がり、弱い立場の人が圧力を感じるかもしれないという議論。', '最初の一歩、のちの一歩。']]
    },
    las320u9: {
      w: ['In Science in 2004, Hwang\'s team claimed the first embryonic stem cell line from a cloned human embryo; in 2005 they claimed eleven lines matched to individual patients. Both papers were later found to be fabricated and were retracted.',
        null,
        'Producers of the MBC programme PD Su-cheop investigated the egg donations and the data, and young scientists posting on online forums spotted duplicated photographs in the 2005 paper. Seoul National University\'s investigation then confirmed the fabrication.',
        'Cells cloned from a patient\'s own body would carry the patient\'s own genes, so the immune system would not attack tissue made from them. That promise of rejection-free therapy is why the claims caused such excitement.',
        'Korea\'s Bioethics and Safety Act, in force since 2005, was amended after the scandal and fully revised in 2012, with tighter rules on egg donation, consent and research review boards.'],
      wj: ['2004年の『サイエンス』で、黄（ファン）のチームはクローンの人の胚から最初の胚性幹細胞の株をつくったと主張し、2005年には患者ひとりひとりに合う11の株をつくったと主張した。どちらの論文ものちにでっちあげとわかり、撤回された。',
        null,
        'MBC の番組「PD手帳」の制作者が卵子の提供とデータを調べ、オンラインの掲示板に書きこむ若い科学者たちが、2005年の論文の写真の重複に気づいた。そのあとソウル大学の調査がでっちあげを確かめた。',
        '患者自身の体からクローンでつくった細胞は患者自身の遺伝子をもつので、そこからつくった組織を免疫が攻撃しない。拒絶のない治療という約束が、主張が大さわぎになった理由。',
        '2005年から施行されていた韓国の生命倫理安全法は、事件のあとに改正され、2012年に全面改正された。卵子の提供、同意、研究の審査委員会の決まりがきびしくなった。'],
      r: {
        1: ['A laboratory head asks two junior researchers in the lab to donate their own eggs for the lab\'s experiments, and both agree. Which is the best reading of the ethical problem?',
          'Their consent may not be truly voluntary, because the person asking controls their careers',
          ['There is no problem, because they are adults who agreed', 'The only problem is that eggs are expensive', 'The problem is that the lab used too few eggs'],
          'Voluntariness can be undermined without any threat. When the person asking has power over your job and references, saying no feels risky. That is why rules now keep the researcher and the donor separate and forbid recruiting subordinates.']
      },
      rj: {
        1: ['研究室の長が、研究室の若い研究者2人に、研究室の実験のために自分の卵子を提供するようたのみ、2人とも同意した。倫理の問題の読み方として最もよいのは？',
          'たのむ人が自分たちのキャリアをにぎっているので、同意が本当に自由ではないかもしれない',
          ['大人が同意したので問題はない', '問題は卵子が高いことだけ', '問題は研究室が使った卵子が少なすぎたこと'],
          '自発性は、おどしがなくてもくずれうる。たのむ人が自分の仕事や推薦をにぎっているなら、ことわるのは危なく感じる。だから今の決まりは研究者と提供者を分け、部下を集めることを禁じる。']
      },
      x: [['Charles Babbage (1830) classed scientific frauds as hoaxing, forging, trimming and cooking. What is "cooking"?',
          'Making many observations and selecting only those that agree, so the results look more accurate than they are',
          ['Inventing an animal as a joke', 'Recording observations that were never made', 'Moving small amounts from high values to low values so the average stays the same'],
          'Babbage wrote that if a hundred observations are made, the cook can usually pick out fifteen or twenty that agree. Today we would call it selective reporting or cherry-picking, and statistics such as pre-registration are designed to prevent it.'],
        ['In his 2004 paper, Hwang said he used 242 eggs from sixteen volunteers. What did the investigations find?',
          'He had collected over two thousand eggs from at least 119 women, including two researchers from his own lab, and many donors were paid',
          ['He had used exactly 242 eggs, as reported', 'He had used no human eggs at all', 'All donors were fully informed and unpaid'],
          'The gap between the reported and real numbers was itself a sign of misconduct. Many donors were not told about the risks of egg retrieval, which can include ovarian hyperstimulation syndrome, or about the purpose of the research.']],
      xj: [['チャールズ・バベッジ（1830年）は、科学のごまかしを、からかい・偽造・刈りこみ・料理に分けた。「料理」とは何？',
          'たくさん観測して、合うものだけを選び、結果を実際より正確に見せること',
          ['冗談で動物をでっちあげること', 'しなかった観測を記録すること', '平均が変わらないよう、大きい値から小さい値へ少しずつ移すこと'],
          'バベッジは、百の観測をすれば、料理人はたいてい合うものを15か20は選び出せると書いた。今なら選んだ報告、つまみ食いと呼ぶ。研究の事前登録のようなしくみは、それを防ぐためにある。'],
        ['2004年の論文で、黄は16人のボランティアからの卵子242個を使ったと書いた。調査は何を見つけた？',
          '少なくとも119人の女性から2,000個をこえる卵子を集め、その中には自分の研究室の研究者2人もいて、多くの提供者はお金を受けとっていた',
          ['報告どおり242個だけを使った', '人の卵子はまったく使っていなかった', '提供者は全員、十分に知らされ、無報酬だった'],
          '報告された数と本当の数のずれそのものが、不正のしるしだった。多くの提供者は、卵巣過剰刺激症候群をふくむ採卵の危険も、研究の目的も知らされていなかった。']],
      f: { tm: 'Example: "Besides the fabricated data, consent failed. Eggs came from paid donors and from junior researchers who could hardly refuse, and many donors were not told the risks. Oversight failed too: the university, the journal and the government treated Hwang as a national hero, and public pride made criticism feel unpatriotic. Correction came from outside the system, a TV programme and young scientists online. The lesson is that misconduct is rarely only one person\'s lie; it grows where power, pressure and pride make questions hard to ask."',
        tmj: '例：「でっちあげたデータのほかに、同意がこわれていた。卵子はお金をもらった提供者と、ことわりにくい若い研究者から来て、多くの提供者は危険を知らされなかった。見張りもこわれていた。大学も雑誌も政府も黄を国の英雄としてあつかい、国の誇りが批判を愛国心のないものに感じさせた。正したのはしくみの外、テレビ番組とオンラインの若い科学者だった。教訓は、不正がひとりのうそだけであることはまれだということ。力と圧力と誇りが質問をしにくくする所で育つ。」',
        refs: ['W. S. Hwang et al. (2004), Evidence of a pluripotent human embryonic stem cell line derived from a cloned blastocyst, Science 303, 1669–1674 (retracted 2006)', 'D. Kennedy (2006), Editorial retraction, Science 311, 335', 'Office of Research Integrity, U.S. Department of Health and Human Services, Definition of research misconduct (42 CFR 93.103)'] },
      ...RD(src('Charles Babbage, Reflections on the Decline of Science in England (1830), Chapter V, Section 3 "On the Frauds of Observers"', 'チャールズ・バベッジ『英国の科学の衰退についての考察』（1830年）第5章第3節「観測者のごまかし」', 'https://www.gutenberg.org/ebooks/1216', 16,
          'Define Babbage\'s four kinds of fraud in your own words and give a modern example of each, from any field.',
          'バベッジの4つのごまかしを自分のことばで定め、どの分野からでもよいので、それぞれ今の例を挙げよう。'),
        src('Anne Safiya Clay, "Hwang Woo-suk\'s Use of Human Eggs for Research 2002–2005", The Embryo Project Encyclopedia, Arizona State University (2014)', 'アン・サフィヤ・クレイ「黄禹錫による研究のための人の卵子の使用 2002〜2005年」エンブリオ・プロジェクト百科、アリゾナ州立大学（2014年）', 'https://embryo.asu.edu/pages/hwang-woo-suks-use-human-eggs-research-2002-2005', 11,
          'Make a timeline from the first claims to the investigations. At which points could someone have stopped the misconduct earlier?',
          '最初の主張から調査までの年表をつくろう。どの時点でだれかがもっと早く不正を止められたか。'),
        src('IDEESE project, University of Massachusetts Amherst, "Recruitment of Egg Donors by South Korean Stem Cell Researchers" (case description)', 'マサチューセッツ大学アマースト校 IDEESE「韓国の幹細胞研究者による卵子提供者の募集」（事例の説明）', 'https://www.umass.edu/sts/ethics/online/cases/StemCell/case.html', 7,
          'Which facts in this case concern consent, and which concern the honesty of data? Why did both matter?',
          'この事例のどの事実が同意にかかわり、どれがデータの正直さにかかわるか。両方が大事だったのはなぜか。'),
        tb('bi', '17.1', 'Biotechnology', '17-1-biotechnology', 27,
          'Explain the difference between molecular cloning and reproductive cloning. Which kind did Hwang claim to use, and for what purpose?',
          '分子のクローンと生殖のクローンのちがいを説明しよう。黄はどちらを使ったと主張し、何のためだったか。'),
        tb('ds', '8.3', 'Ethics in Visualization and Reporting', '8-3-ethics-in-visualization-and-reporting', 19,
          'Compare the two presentations in the section\'s first example. How is misleading reporting related to Babbage\'s "cooking"?',
          'この節の最初の例の2つの発表をくらべよう。人をまよわせる報告は、バベッジの「料理」とどうつながるか。'),
        qp('ds', 8, 'dct', 'Answer the critical thinking questions. For each, name the research-integrity rule that applies.', '考える問いに答えよう。それぞれに当てはまる研究の誠実さの決まりを名ざそう。')),
      px: [['What did Hwang claim in 2004–2005?', 'Stem cells from cloned human embryos, including patient-matched lines.', 'Science papers.'],
        ['What was the consent problem?', 'Eggs from paid donors and junior researchers who might not feel free to refuse.', 'Power.'],
        ['How many eggs had he really collected?', 'Over two thousand, from at least 119 women.', 'Not 242.'],
        ['Name Babbage\'s four frauds.', 'Hoaxing, forging, trimming and cooking.', '1830.'],
        ['What is cooking?', 'Selecting only the observations that agree.', 'Cherry-picking.'],
        ['Who first exposed the problems?', 'A TV investigation and young scientists online.', 'Outside the system.']],
      pxj: [['2004〜2005年に黄は何を主張した？', 'クローンの人の胚からの幹細胞。患者に合う株もふくむ。', '『サイエンス』の論文。'],
        ['同意の問題は何だった？', 'お金をもらった提供者や、ことわりにくい若い研究者からの卵子。', '力。'],
        ['本当は卵子をいくつ集めていた？', '少なくとも119人の女性から2,000個以上。', '242個ではない。'],
        ['バベッジの4つのごまかしを挙げる。', 'からかい、偽造、刈りこみ、料理。', '1830年。'],
        ['料理とは？', '合う観測だけを選ぶこと。', 'つまみ食い。'],
        ['問題を最初にあばいたのは？', 'テレビの調査と、オンラインの若い科学者たち。', 'しくみの外。']]
    },
    las320u10: {
      w: ['Without any selection, about 105 boys are born for every 100 girls. Boys and young men die a little more often, so the numbers even out by adulthood. A ratio far above 105 is a sign of sex selection.',
        'Chung and Das Gupta found that son preference fell as women gained education and work and as cities grew, and above all through a change in norms across the whole society. Law and campaigns against sex selection helped, and the ratio was close to normal by about 2007.',
        null,
        'Fragments of the fetus\'s DNA circulate in the mother\'s blood. From 2011, tests on a blood sample could screen for conditions such as Down syndrome with high accuracy, without the miscarriage risk of amniocentesis, though positive results still need confirmation.',
        'Korea banned doctors from revealing a fetus\'s sex in 1987, later allowing it from 32 weeks. In 2024 the Constitutional Court struck down the remaining ban, saying the sex ratio had normalized and parents have a right to the information.'],
      wj: ['何もえらばなければ、女の子100人に男の子が約105人生まれる。男の子や若い男性は少し多く亡くなるので、大人になるころには数がそろう。105を大きくこえる比は、性別をえらんだしるし。',
        'チョンとダス・グプタは、女性が教育と仕事を得て、都市が育つにつれ、そして何より社会全体の規範が変わることで、男の子を望む気持ちが下がったことを見つけた。性別の選択に反対する法と運動も助け、2007年ごろには比はふつうに近づいた。',
        null,
        '胎児の DNA のかけらは母親の血の中をめぐっている。2011年から、血液の検査で、ダウン症のような状態を、羊水検査のような流産の危険なしに高い精度でふるい分けできるようになった。ただし陽性の結果は確かめが要る。',
        '韓国は1987年に医師が胎児の性別を伝えることを禁じ、のちに32週からはみとめた。2024年、憲法裁判所は残った禁止を違憲とし、出生の性比はふつうになり、親にはその情報を知る権利があるとした。'],
      r: {
        2: ['A disability-rights group says that offering routine screening for Down syndrome sends the message that the lives of people with Down syndrome are less worth living. Which objection to prenatal screening is this?',
          'The expressivist objection',
          ['The slippery slope argument about euthanasia', 'The objection that screening is too expensive', 'The objection from the rule of rescue'],
          'The expressivist objection is about the message a practice sends, not about any individual\'s choice. Replies note that a test for a condition is not a judgement on people who live with it, and that good counselling and social support matter as much as the test.']
      },
      rj: {
        2: ['障害者の権利の団体が、ダウン症のスクリーニングをいつも提供することは、ダウン症のある人の人生は生きる価値が低いというメッセージを送ると言う。これは出生前のスクリーニングへのどの反対？',
          '表出主義の反対',
          ['安楽死についてのすべりやすい坂の議論', 'スクリーニングは高すぎるという反対', '救助のルールからの反対'],
          '表出主義の反対は、ひとりひとりの選択ではなく、ある慣行が送るメッセージについてのもの。それへの答えは、ある状態の検査は、それとともに生きる人への判断ではないことや、よい相談と社会の支えが検査と同じくらい大事なことを指摘する。']
      },
      x: [['According to Chung and Das Gupta (2007), how did development reduce son preference in South Korea?',
          'Largely through normative change across the whole society, not only through individuals\' own education and urban life',
          ['Only through laws that banned ultrasound', 'Through a change in the natural sex ratio', 'Through immigration of women from other countries'],
          'They found that nearly three-quarters of the decline in son preference between 1991 and 2003 came from normative change, and the rest from more people being urban and educated. The authors suggested that China and India might see falling sex ratios before reaching Korea\'s level of development.'],
        ['What concern does the Nuffield Council on Bioethics raise about using NIPT to reveal a fetus\'s sex early in pregnancy?',
          'It may increase the risk of sex-selective abortion, and people may travel from countries where such testing is illegal',
          ['The test cannot detect sex at all', 'It always causes miscarriage', 'It is only available to doctors'],
          'Because NIPT needs only a blood sample, the sex can be known early in pregnancy, when abortion is easier. The Council asks whether information is medically useful and whether it encourages discrimination, including against girls.']],
      xj: [['チョンとダス・グプタ（2007年）によると、発展はどのように韓国の男の子を望む気持ちを下げた？',
          '個人の教育や都市の暮らしだけでなく、主に社会全体の規範の変化を通して',
          ['超音波を禁じた法だけを通して', '自然の性比の変化を通して', 'ほかの国からの女性の移住を通して'],
          '1991年から2003年の男の子を望む気持ちの下がりのうち、ほぼ4分の3は規範の変化から、のこりは都市に住み教育を受けた人の割合がふえたことから来ていた。著者たちは、中国とインドは韓国の発展の水準に達する前に性比が下がるかもしれないと考えた。'],
        ['ナフィールド生命倫理評議会は、妊娠の早い時期に NIPT で胎児の性別を知らせることにどんな心配を挙げる？',
          '性別による中絶の危険をふやしうること。その検査が違法な国から人が旅してくることもある',
          ['検査では性別はまったくわからない', 'かならず流産を起こす', '医師しか使えない'],
          'NIPT は血液だけで行えるので、中絶がしやすい妊娠の早い時期に性別がわかる。評議会は、情報が医学的に役立つか、女の子への差別をふくむ差別をあおらないかを問う。']],
      f: { tm: 'Example: "In 1990 Korea had about 116 boys per 100 girls because cheap ultrasound met strong son preference. It returned to near normal by about 2007, mostly because attitudes changed as women gained education and work, helped by laws and campaigns. That shows that prenatal choices are not purely private: millions of individual decisions add up to a society with missing girls. The same question now faces NIPT and genetic screening: we should protect parents\' informed choices while watching what the sum of those choices says about whose lives are valued."',
        tmj: '例：「1990年の韓国は、安い超音波と男の子を強く望む気持ちが出会ったため、女の子100人に男の子が約116人だった。2007年ごろにはふつうに近づいた。主に女性が教育と仕事を得て考え方が変わったからで、法と運動も助けた。これは、出生前の選択が純粋に個人のものではないことを示す。何百万の個人の決定が積みかさなり、女の子が足りない社会になる。同じ問いが今 NIPT と遺伝のスクリーニングの前にある。親の知らされた上での選択を守りながら、その選択の合計がだれの命を大事にしていると言っているかに目をくばるべき。」',
        refs: ['E. Parens and A. Asch (1999), The disability rights critique of prenatal genetic testing, Hastings Center Report 29(5), S1–S22', 'A. Sen (1990), More than 100 million women are missing, New York Review of Books 37(20)', 'D. W. Bianchi et al. (2014), DNA sequencing versus standard prenatal aneuploidy screening, New England Journal of Medicine 370, 799–808'] },
      ...RD(src('Woojin Chung and Monica Das Gupta, Why is Son Preference Declining in South Korea? The Role of Development and Public Policy, and the Implications for China and India, World Bank Policy Research Working Paper 4373 (2007): Abstract, sections 1–2 and section 6', 'チョン・ウジンとモニカ・ダス・グプタ「韓国で男児選好が下がっているのはなぜか：発展と公共政策の役わり、中国とインドへの意味」世界銀行 政策研究ワーキングペーパー4373（2007年）要旨・第1〜2節・第6節', 'https://www.unfpa.org/sites/default/files/pub-pdf/UNFPA_Publication-39869.pdf', 39,
          'What forces raised Korea\'s sex ratio, and what forces brought it down? Sort them into technology, family system, development and public policy.',
          '韓国の性比を上げた力と、下げた力は何か。技術、家族のしくみ、発展、公共政策に分けよう。'),
        src('Nuffield Council on Bioethics, Non-invasive prenatal testing: ethical issues, Short guide (2017)', 'ナフィールド生命倫理評議会『非侵襲的出生前検査：倫理の問題』短い手引き（2017年）', 'https://www.nuffieldbioethics.org/wp-content/uploads/NIPT-ethical-issues-short-guide.pdf', 43,
          'Which uses of NIPT does the Council support, and which does it advise against? Summarize the values it uses to decide.',
          '評議会は NIPT のどの使い方を支持し、どれをすすめないか。決めるのに使う価値をまとめよう。'),
        tb('ls', '2.3', 'Pregnancy and Prenatal Development', '2-3-pregnancy-and-prenatal-development', 37,
          'Find the part on prenatal testing. Which tests are screening tests and which are diagnostic, and why does that difference matter to parents?',
          '出生前の検査の部分をさがそう。どの検査がふるい分けで、どれが確定の診断か。そのちがいは親にとってなぜ大事か。')),
      px: [['What is the natural sex ratio at birth?', 'About 105 boys per 100 girls.', 'Slightly more boys.'],
        ['What was Korea\'s ratio around 1990?', 'About 116 boys per 100 girls.', 'Ultrasound + preference.'],
        ['What mainly brought it back to normal?', 'Social change in norms, women\'s education and work, helped by law.', 'Whole society.'],
        ['What is the expressivist objection?', 'Screening may send a message that people with disabilities should not exist.', 'The message.'],
        ['What does NIPT use?', 'Fetal DNA fragments in the mother\'s blood.', 'Early in pregnancy.'],
        ['What did Korea\'s Constitutional Court do in 2024?', 'Struck down the remaining ban on early disclosure of fetal sex.', 'After 1987.']],
      pxj: [['生まれるときの自然の性比は？', '女の子100人に男の子約105人。', '男の子が少し多い。'],
        ['1990年ごろの韓国の比は？', '女の子100人に男の子約116人。', '超音波＋望む気持ち。'],
        ['主に何がふつうにもどした？', '規範の社会の変化、女性の教育と仕事。法も助けた。', '社会全体。'],
        ['表出主義の反対とは？', 'スクリーニングが、障害のある人はいるべきでないというメッセージを送るかもしれないという反対。', 'メッセージ。'],
        ['NIPT は何を使う？', '母親の血の中の胎児の DNA のかけら。', '妊娠の早い時期。'],
        ['2024年に韓国の憲法裁判所は何をした？', '胎児の性別を早く伝えることの残った禁止を違憲とした。', '1987年から。']]
    },
    las320u11: {
      w: [null,
        'For years NICE has generally treated about £20,000 to £30,000 per QALY gained as the range within which a treatment counts as good value; its methods manual sets the exact figures and when higher costs can be accepted, and these can be revised.',
        null,
        'When Zolgensma was approved in the United States in 2019, its list price was about 2.1 million dollars for a single dose, then the most expensive drug in the world. Supporters argued that one dose replaces years of costly treatment.',
        'A QALY gives a year in perfect health a value of 1 and a year with a disability or illness less than 1. Critics say this can rank the lives of disabled people below others, and some countries limit or reject its use for that reason.'],
      wj: [null,
        'NICE は長年、得られる1 QALY あたり約2万〜3万ポンドを、治療がよい値打ちとみなされる範囲としてきた。正確な数字と、より高い費用をみとめる場合は方法のマニュアルが決め、見直されることもある。',
        null,
        'ゾルゲンスマが2019年にアメリカで承認されたとき、1回の投与の定価は約210万ドルで、当時世界でいちばん高い薬だった。賛成する人は、1回の投与が何年もの高い治療にかわると言った。',
        'QALY は、完全に健康な1年を1、障害や病気のある1年を1より小さくかぞえる。それは障害のある人の命を低く順位づけうると批判され、そのため使い方を制限したりみとめなかったりする国もある。'],
      r: {
        0: ['A new drug gives a patient 4 extra years of life at a quality of 0.5 (where perfect health is 1). How many QALYs does the drug add?',
          '2 QALYs',
          ['4 QALYs', '0.5 QALYs', '8 QALYs'],
          'QALYs multiply time by quality: 4 years × 0.5 = 2. A drug that gave 2 extra years in perfect health would add the same 2 QALYs. Dividing the extra cost by the QALYs gained gives the cost per QALY that bodies like NICE compare with their threshold.'],
        2: ['Suppose a television report shows a named child who needs a two-million-dollar treatment, and the public demands that the health system pay, although the same money could fund screening that would save many more unnamed people. Which idea best explains the public\'s reaction?',
          'The rule of rescue: a strong urge to save an identifiable person in danger, whatever the cost',
          ['The QALY threshold', 'The expressivist objection', 'The principle of non-maleficence only'],
          'Identified lives move us more than statistical ones. The rule of rescue expresses real compassion, but if it always wins, budgets drift toward dramatic cases and away from prevention that would save more lives. Fair systems try to make this trade-off openly.']
      },
      rj: {
        0: ['新しい薬が、患者に生活の質0.5（完全な健康を1とする）で4年の命を足す。この薬は何 QALY を足す？',
          '2 QALY',
          ['4 QALY', '0.5 QALY', '8 QALY'],
          'QALY は時間に質をかける。4年×0.5＝2。完全な健康で2年を足す薬も、同じ2 QALY を足す。足される費用を得られる QALY でわると、NICE のような機関がしきい値とくらべる1 QALY あたりの費用になる。'],
        2: ['テレビの報道が、200万ドルの治療を要する名前のある子どもを映し、人々は医療制度にはらうよう求める。同じお金で、名前のないもっと多くの人を救う検診ができるのに。人々の反応をいちばんよく説明する考えは？',
          '救助のルール。危険にある特定の人を、費用がいくらでも救いたいという強い気持ち',
          ['QALY のしきい値', '表出主義の反対', '無危害の原則だけ'],
          '名前のわかる命は、統計の命より心を動かす。救助のルールは本当の思いやりを表すが、いつもそれが勝つと、予算は劇的な事例へ流れ、もっと多くの命を救う予防から離れる。公平なしくみは、このかねあいを開かれた形でしようとする。']
      },
      x: [['According to NICE\'s principles, why does a cost per QALY matter even though NICE says recommendations should not be based on costs and benefits alone?',
          'It shows the opportunity cost: money spent on one treatment cannot help other patients, including future people who are not represented in the decision',
          ['It shows how much profit the company will make', 'It decides who is allowed to see a doctor', 'It replaces the views of patients and carers'],
          'NICE calculates an incremental cost-effectiveness ratio, the extra cost per QALY gained compared with the next best option. The people who lose out when money goes elsewhere are unseen, so the ratio speaks for them. NICE also weighs other factors and patients\' preferences.'],
        ['In WHO\'s guidance on COVID-19 resource allocation, the principle of equality says each person\'s interest counts equally. Which ways of allocating does it say this principle can justify?',
          'A lottery or first come, first served, among people who would benefit equally',
          ['Giving priority to the richest patients', 'Giving priority by race or religion', 'Letting doctors choose their friends'],
          'WHO lists four principles: equality, best outcomes (utility), priority to the worst off, and priority to those who help others. They can point in different directions; WHO suggests their weight may change as a crisis deepens, for example from first come, first served toward best outcomes.']],
      xj: [['NICE の原則によると、勧告は費用と効果だけにもとづくべきでないと言いながら、1 QALY あたりの費用が大事なのはなぜ？',
          '機会費用を示すから。1つの治療に使ったお金はほかの患者を助けられず、その中には決定の場にいない将来の人もふくまれる',
          ['会社がどれだけもうけるかを示すから', 'だれが医師に会えるかを決めるから', '患者や介護者の意見にとってかわるから'],
          'NICE は増分費用効果比、つまりつぎによい方法とくらべて、得られる1 QALY あたりにふえる費用を計算する。お金がほかへ回るときに損をする人は見えないので、この比がその人たちのかわりに話す。NICE はほかの要素や患者の好みもはかる。'],
        ['COVID-19 の資源配分についての WHO の手引きで、平等の原則は、ひとりひとりの利益を同じにかぞえると言う。この原則はどんな配り方を正当化しうると言う？',
          '同じだけ効果を受ける人のあいだでの、くじ引きや先着順',
          ['いちばん豊かな患者を優先する', '人種や宗教で優先する', '医師が友だちを選ぶ'],
          'WHO は4つの原則を挙げる。平等、最もよい結果（効用）、もっとも不利な人の優先、ほかの人を助ける人の優先。これらはちがう方向を指しうる。WHO は、危機が深まるにつれて重みが変わりうると言う。たとえば先着順から最もよい結果の方へ。']],
      f: { tm: 'Example: "A health system should decide by open, consistent rules rather than by headlines. First, measure benefit fairly, for example in QALYs, and compare the cost per QALY with what the same money could do elsewhere, because those other patients are real even if unseen. Second, adjust for things the numbers miss: severity, rarity, the lack of alternatives, and the worry that QALYs undervalue disabled lives. Third, negotiate: many systems pay for drugs like Zolgensma only after price deals. The rule of rescue is a human feeling, but it should not be the only rule."',
        tmj: '例：「医療制度は、見出しではなく、開かれた一貫した決まりで決めるべき。まず、たとえば QALY で効果を公平に測り、1 QALY あたりの費用を、同じお金がほかでできることとくらべる。ほかの患者は見えなくても実在するから。つぎに、数字が見落とすものを足す。重さ、まれさ、ほかの方法がないこと、そして QALY が障害のある命を低く見るという心配。最後に交渉する。多くの制度は、価格の取り決めのあとでだけゾルゲンスマのような薬にはらう。救助のルールは人間らしい気持ちだが、ただ1つの決まりであってはならない。」',
        refs: ['N. Daniels (2000), Accountability for reasonableness, BMJ 321, 1300–1301', 'A. R. Jonsen (1986), Bentham in a box: technology assessment and health care allocation, Law, Medicine and Health Care 14, 172–174', 'National Institute for Health and Care Excellence (2022), NICE health technology evaluations: the manual (PMG36)'] },
      ...RD(src('National Institute for Health and Care Excellence (NICE), "The principles that guide the development of NICE guidance and standards"', '英国国立医療技術評価機構（NICE）「NICE の指針と基準づくりを導く原則」', 'https://www.nice.org.uk/about/who-we-are/our-principles', 21,
          'Read principles 7, 9 and 10 closely. How does NICE try to combine value for money with fairness? Find one place where it admits the numbers are not enough.',
          '原則7・9・10をていねいに読もう。NICE は、お金の値打ちと公平さをどう組み合わせようとしているか。数字だけでは足りないとみとめている所を1つ見つけよう。'),
        src('World Health Organization, Ethics and COVID-19: resource allocation and priority-setting (2020)', '世界保健機関『倫理と COVID-19：資源の配分と優先順位』（2020年）', 'https://cdn.who.int/media/docs/default-source/blue-print/ethics-and-covid-19-resource-allocation-and-priority-setting.pdf', 17,
          'Apply the four principles in Table 1 to one scarce resource: vaccines in early 2021 or ventilators in a surge. Which principle would you weight most, and why?',
          '表1の4つの原則を、足りない資源1つに当てはめよう。2021年はじめのワクチンか、患者が急にふえたときの人工呼吸器。どの原則をいちばん重く見るか。それはなぜか。'),
        tb('so', '19.2', 'Global Health', '19-2-global-health', 6,
          'How do health and life expectancy differ between high-income and low-income nations? What does this add to the debate about expensive drugs?',
          '高所得の国と低所得の国で、健康と平均寿命はどうちがうか。それは高い薬の議論に何を足すか。'),
        tb('so', '19.4', 'Comparative Health and Medicine', '19-4-comparative-health-and-medicine', 12,
          'Compare how two countries in this section pay for health care. Which system makes rationing more visible, and is visibility good?',
          'この節の2つの国が医療の費用をどうはらうかをくらべよう。どのしくみが配分の制限をよりはっきり見せるか。見えることはよいことか。'),
        tb('an', '17.4', 'Applied Medical Anthropology', '17-4-applied-medical-anthropology', 30,
          'Read "The Inequalities of Health" closely. What do anthropologists add to debates about who gets care, beyond cost-effectiveness numbers?',
          '「健康の不平等」の部分をていねいに読もう。だれがケアを受けるかの議論に、人類学者は費用対効果の数字のほかに何を足すか。'),
        qp('an', 17, 'ct', 'Answer the critical thinking questions, then add one about who decides what health care a society can afford.', '考える問いに答え、社会がどんな医療をまかなえるかをだれが決めるかについての問いを1つ足そう。')),
      px: [['What is a QALY?', 'A year of life adjusted for quality, with perfect health as 1.', 'Time × quality.'],
        ['4 years at quality 0.5 equals how many QALYs?', '2.', 'Multiply.'],
        ['What threshold range has NICE generally used?', 'About £20,000–£30,000 per QALY gained.', 'Per QALY.'],
        ['What is the rule of rescue?', 'The urge to save an identifiable person in danger, whatever the cost.', 'Named lives.'],
        ['Why do QALYs face criticism from disability advocates?', 'They may count life with a disability as less valuable.', 'Quality weight.'],
        ['Name WHO\'s four allocation principles.', 'Equality, best outcomes, priority to the worst off, priority to those who help others.', 'Table 1.']],
      pxj: [['QALY とは？', '生活の質で調整した1年の命。完全な健康を1とする。', '時間×質。'],
        ['質0.5で4年は何 QALY？', '2。', 'かける。'],
        ['NICE が長く使ってきたしきい値の範囲は？', '得られる1 QALY あたり約2万〜3万ポンド。', '1 QALY あたり。'],
        ['救助のルールとは？', '危険にある特定の人を、費用がいくらでも救いたい気持ち。', '名前のある命。'],
        ['QALY が障害者の権利の側から批判されるのはなぜ？', '障害のある命を低くかぞえうるから。', '質の重み。'],
        ['WHO の配分の4つの原則を挙げる。', '平等、最もよい結果、もっとも不利な人の優先、ほかの人を助ける人の優先。', '表1。']]
    },
    las320u12: {
      w: [null,
        'An organoid is a tiny three-dimensional structure grown from human stem cells that copies some features of an organ, such as a gut, kidney or brain region. Because it uses human cells, it can show human-specific effects that animals miss.',
        'The EU banned testing cosmetic ingredients on animals in steps and, from March 2013, banned selling cosmetics tested on animals, even if the tests were done abroad. It showed that markets can be used to push alternatives.',
        'Reduction means using fewer animals to get the same reliable answer, for example by better experimental design, sharing data, or using statistics to choose the right sample size instead of a habitual large number.',
        'Mice and rats differ from humans in metabolism, immunity and genes, and many drugs that work in animals fail in people. Methods based on human cells, tissues and computer models can sometimes be more predictive, though none yet replaces all animal studies.'],
      wj: [null,
        'オルガノイドは、人の幹細胞からそだてた小さな立体のつくりで、腸・腎臓・脳の一部などの臓器の特徴の一部をまねる。人の細胞を使うので、動物では見のがす人に特有の影響を示せる。',
        'EU は化粧品の原料の動物実験を段階的に禁じ、2013年3月からは、外国で行われた試験でも、動物で試した化粧品を売ることを禁じた。市場を使って代わりの方法をおし進められることを示した。',
        '削減とは、同じたしかな答えを、より少ない動物で得ること。たとえば実験の組み立てをよくする、データを分けあう、習慣の大きな数ではなく統計で正しい標本の大きさを選ぶ。',
        'ネズミは、代謝・免疫・遺伝子で人とちがい、動物では効く多くの薬が人では失敗する。人の細胞や組織やコンピューターのモデルにもとづく方法の方が、よく予測できることもある。ただし、まだどれもすべての動物実験にかわるわけではない。'],
      r: {
        0: ['A laboratory stops testing a new skin cream on rabbits and instead tests it on lab-grown human skin tissue. Which of the three Rs does this put into practice?',
          'Replacement',
          ['Reduction', 'Refinement', 'None; it is not one of the three Rs'],
          'Russell and Burch (1959) defined three Rs: replace animals with other methods where possible, reduce the number used, and refine methods to lessen suffering. Swapping the animal for human tissue is replacement. The EU now writes all three into law in Article 4 of Directive 2010/63.']
      },
      rj: {
        0: ['ある研究室が、新しいはだのクリームをウサギで試すのをやめ、かわりに研究室でそだてた人のはだの組織で試す。これは3つの R のどれを実行している？',
          '代替（リプレイスメント）',
          ['削減（リダクション）', '改善（リファインメント）', 'どれでもない。3つの R には入らない'],
          'ラッセルとバーチ（1959年）は3つの R を定めた。できるときは動物をほかの方法に代える、使う数をへらす、苦しみがへるよう方法をよくする。動物を人の組織に取りかえるのは代替。EU は今、指令2010/63の第4条で3つすべてを法に書いている。']
      },
      x: [['What did the British Royal Commission on experiments on living animals recommend in 1876?',
          'That experiments be allowed only under licences from the Secretary of State, with conditions to avoid or minimise suffering and with inspection of registered places',
          ['That all experiments on animals be banned immediately', 'That experiments be allowed only if they had an immediate medical use', 'That scientists regulate themselves with no law'],
          'The Commission rejected limiting experiments to immediate applications, arguing that "knowledge goes before the application of knowledge". Its licensing-and-inspection model shaped the Cruelty to Animals Act 1876 and, through it, much later regulation.'],
        ['In his 1881 letter to Professor Holmgren, what position did Charles Darwin take on experiments on living animals?',
          'He supported laws against inhumanity, but held that physiology could not progress without such experiments and that blocking it would be "a crime against mankind"',
          ['He wanted all experiments on animals banned', 'He said animals feel no pain', 'He refused to give any opinion'],
          'Darwin called himself a lifelong advocate of humanity to animals and had helped draft a bill. He also expected great benefits for both people and animals, citing Pasteur. His letter shows that the debate was already about balancing suffering and benefit, as the three Rs do.']],
      xj: [['英国の生体実験についての王立委員会は1876年に何を勧めた？',
          '実験は内務大臣の許可（ライセンス）のもとでだけみとめ、苦しみをさけるか最小にする条件をつけ、登録した場所を検査する',
          ['動物の実験をすぐにすべて禁じる', 'すぐ医療に使えるときだけ実験をみとめる', '法はなしで、科学者が自分たちで決める'],
          '委員会は、実験をすぐの応用にかぎることをしりぞけ、「知識は知識の応用より先に来る」と論じた。その許可と検査のかたちが1876年の動物虐待防止法を形づくり、それを通してずっとのちの規制にもつながった。'],
        ['1881年のホルムグレン教授への手紙で、チャールズ・ダーウィンは生きた動物の実験についてどんな立場をとった？',
          '残酷さに反対する法を支持したが、生理学はそうした実験なしに進めず、それをさまたげることは「人類への罪」だとした',
          ['動物の実験をすべて禁じたかった', '動物は痛みを感じないと言った', '意見を言うことをことわった'],
          'ダーウィンは自分を、生涯、動物へのやさしさを説いてきた者と呼び、法案づくりも手伝った。またパストゥールを挙げ、人にも動物にも大きな利益を見こんだ。手紙は、議論がすでに苦しみと利益のつり合いについてだったことを示す。3つの R も同じ。']],
      f: { tm: 'Example: "Animal research can be justified only under strict conditions, and the burden of proof should keep rising. It is justified when the question matters for human or animal health, no non-animal method can answer it, the fewest animals are used and suffering is minimised: the three Rs, now written into EU law. Darwin and the Royal Commission already argued this balance in 1876–1881. Today organoids, human tissue and computer models are replacing some tests, and the EU cosmetics ban shows that rules can push that shift. I would fund replacement research as seriously as the experiments themselves."',
        tmj: '例：「動物の研究は、きびしい条件のもとでだけ正当化でき、証明の重みは上がりつづけるべき。正当化されるのは、問いが人や動物の健康にとって大事で、動物を使わない方法で答えられず、もっとも少ない動物を使い、苦しみを最小にするとき。3つの R で、今は EU の法に書かれている。ダーウィンと王立委員会は1876〜1881年にすでにこのつり合いを論じた。今、オルガノイド、人の組織、コンピューターのモデルが一部の試験にかわりつつあり、EU の化粧品の禁止は、決まりがその移りかわりをおし進められることを示す。私は、代わりの方法の研究にも実験そのものと同じくらい真剣にお金を出したい。」',
        refs: ['W. M. S. Russell and R. L. Burch (1959), The Principles of Humane Experimental Technique, Methuen', 'B. E. Rollin (1989), The Unheeded Cry: Animal Consciousness, Animal Pain, and Science, Oxford University Press', 'P. Perel et al. (2007), Comparison of treatment effects between animal experiments and clinical trials: systematic review, BMJ 334, 197'] },
      ...RD(src('Report of the Royal Commission on the Practice of Subjecting Live Animals to Experiments for Scientific Purposes (London, 1876), the closing part of the Report, from "we now propose humbly to recommend" to the signatures', '『科学のために生きた動物を実験に使うことについての王立委員会の報告』（ロンドン、1876年）報告の終わりの部分、「つつしんで勧めたい」から署名まで', 'https://archive.org/details/b21302893', 27,
          'List the Commission\'s recommendations. Which ones survive in today\'s rules on animal research, and which seem outdated?',
          '委員会の勧めを書き出そう。どれが今の動物研究の決まりに生きのこり、どれが古く見えるか。'),
        src('Charles Darwin, "Mr. Darwin on Vivisection", letters to The Times (18 and 22 April 1881), Darwin Online', 'チャールズ・ダーウィン「ダーウィン氏、生体実験について」『タイムズ』への手紙（1881年4月18日・22日）、ダーウィン・オンライン', 'https://darwin-online.org.uk/converted/published/1881_Vivisection_F1352.html', 12,
          'Which arguments does Darwin give for and against regulation? How would he answer someone who points to organoids today?',
          'ダーウィンは、規制に賛成と反対のどんな議論を挙げるか。今のオルガノイドを指す人に、彼はどう答えるだろう。'),
        src('Directive 2010/63/EU of the European Parliament and of the Council on the protection of animals used for scientific purposes: recitals 1–14 and Articles 1–4, 13 and 38', '科学のために使われる動物の保護についての欧州議会と理事会の指令2010/63/EU：前文1〜14と第1〜4条・第13条・第38条', 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32010L0063', 25,
          'Find where the three Rs appear in the law. What must a project evaluation under Article 38 weigh?',
          '3つの R が法のどこに出てくるかを見つけよう。第38条のプロジェクトの評価は何をはからねばならないか。'),
        src('NC3Rs (National Centre for the Replacement, Refinement and Reduction of Animals in Research), "The 3Rs"', '英国 NC3Rs（動物研究の代替・改善・削減のための国立センター）「3つの R」', 'https://nc3rs.org.uk/who-we-are/3rs', 6,
          'Give one example of each R from this page. Which R do you think is hardest to achieve, and why?',
          'このページから R ごとに例を1つ挙げよう。どの R がいちばんむずかしいと思うか。それはなぜか。'),
        tb('bn', '4.1', 'How Do We Choose A Model System?', '4-1-how-do-we-choose-a-model-system', 6,
          'What does an animal care and use committee (IACUC) check before a study starts? Who sits on it, and why include members of the public?',
          '研究が始まる前に、動物の管理と使用の委員会（IACUC）は何を確かめるか。だれが委員になり、なぜ一般の人を入れるのか。'),
        tb('bn', '4.5', 'How Can Diverse Species Help Us Make Inferences about Human Neurobiology?', '4-5-how-can-diverse-species-help-us-make-inferences-about-human-neurobiology', 15,
          'Choose one species from this section. What can it teach about the human brain, and where does the comparison break down?',
          'この節から種を1つ選ぼう。それは人の脳について何を教えられ、くらべることはどこでくずれるか。'),
        tb('bn', '4.6', 'How Can Brain Organoids Help Us Make Inferences about Brain Evolution?', '4-6-how-can-brain-organoids-help-us-make-inferences-about-brain-evolution', 12,
          'How are brain organoids grown, and what major finding does the section report? Which of the three Rs could organoids serve, and what ethical questions do they raise themselves?',
          '脳のオルガノイドはどうそだてられ、この節はどんな大きな発見を伝えるか。オルガノイドは3つの R のどれに役立ちうるか。それ自体はどんな倫理の問いを生むか。')),
      px: [['What are the three Rs?', 'Replace, reduce and refine.', 'Russell and Burch, 1959.'],
        ['Testing on human skin tissue instead of rabbits is which R?', 'Replacement.', 'Swap the animal.'],
        ['What is an organoid?', 'A tiny 3D tissue grown from human stem cells.', 'Mini-organ.'],
        ['What did the EU do in 2013?', 'Banned selling cosmetics tested on animals.', 'Marketing ban.'],
        ['What did the 1876 Royal Commission recommend?', 'Licensing by the Secretary of State with conditions and inspection.', 'Licences.'],
        ['What did Darwin say about blocking physiology?', 'It would be a crime against mankind, though he opposed inhumanity.', '1881 letter.']],
      pxj: [['3つの R とは？', '代替、削減、改善。', 'ラッセルとバーチ、1959年。'],
        ['ウサギのかわりに人のはだの組織で試すのはどの R？', '代替。', '動物を取りかえる。'],
        ['オルガノイドとは？', '人の幹細胞からそだてた小さな立体の組織。', 'ミニ臓器。'],
        ['2013年に EU は何をした？', '動物で試した化粧品を売ることを禁じた。', '販売の禁止。'],
        ['1876年の王立委員会は何を勧めた？', '条件と検査つきの、内務大臣による許可。', 'ライセンス。'],
        ['生理学をさまたげることについてダーウィンは何と言った？', '人類への罪だ。ただし残酷さには反対した。', '1881年の手紙。']]
    },
    las320u13: {
      w: ['You share about half your DNA with each parent, child and sibling, and smaller parts with cousins. So when you upload or test your genome, you also reveal facts about relatives who never agreed, and DNA cannot be changed like a password.',
        'Investigators uploaded a crime-scene DNA profile to the public genealogy site GEDmatch, found distant cousins, and built family trees until they reached Joseph DeAngelo, arrested in April 2018. None of the relatives had uploaded their DNA to help police.',
        null,
        '23andMe filed for bankruptcy in March 2025, and the company and its genetic database, covering millions of customers, were put up for sale. Customers learned that their privacy depended on what a future owner would do.',
        'The cases in this lecture show harms appearing after systems were built: relatives exposed, unequal access turned into biased predictions, data sold with a company. The lesson is to design consent, fairness checks and privacy protections in from the start.'],
      wj: ['人は親・子・きょうだいのそれぞれと DNA の約半分を、いとこともっと小さな部分を分けもつ。だから自分のゲノムを調べたりアップロードしたりすると、同意していない親族の事実も明かす。DNA は、パスワードのように変えられない。',
        '捜査員は犯行現場の DNA を、公開の家系サイト GEDmatch にアップロードし、遠いいとこを見つけ、家系図をつくって、2018年4月に逮捕されたジョセフ・ディアンジェロにたどりついた。親族のだれも、警察を助けるために DNA を上げたのではなかった。',
        null,
        '23andMe は2025年3月に破産を申し立て、会社と、何百万の客の遺伝のデータベースが売りに出された。客は、自分のプライバシーが将来の持ち主のすることしだいだと知った。',
        'この講の事例は、しくみができたあとで害があらわれることを示す。親族がさらされ、不平等な受診がかたよった予測になり、データが会社ごと売られる。教訓は、同意・公平さの確認・プライバシーの守りを、はじめから組みこむこと。'],
      r: {
        2: ['A hospital uses an algorithm that predicts which patients need extra care from how much money was spent on their care in the past. Patients from a group that had less access to care get lower scores at the same level of illness. Which best explains this?',
          'The algorithm uses past spending as a stand-in for need, so unequal access to care is built into its predictions',
          ['The algorithm was deliberately programmed with race as an input', 'The patients in that group are actually healthier', 'Computers cannot make mistakes, so the scores are correct'],
          'This is what Obermeyer and colleagues found in 2019. The label, cost, looked neutral, but less money is spent on people who face barriers to care, so the tool underrated their illness. Changing the label to direct measures of health reduced the bias.']
      },
      rj: {
        2: ['ある病院は、過去の治療にいくらお金がかかったかから、だれに追加のケアが要るかを予測するアルゴリズムを使う。医療を受けにくかった集団の患者は、同じ病気の重さでも点数が低く出る。これをいちばんよく説明するのは？',
          'アルゴリズムが過去の支出を必要のかわりに使うので、医療の受けやすさの不平等が予測に組みこまれる',
          ['アルゴリズムが人種を入力にするようわざとつくられた', 'その集団の患者は本当はもっと健康', 'コンピューターはまちがえないので点数は正しい'],
          'これはオーバーマイヤーたちが2019年に見つけたこと。費用というラベルは中立に見えたが、医療への壁がある人にはお金が少なくかかるので、道具はその人たちの病気を低く見た。ラベルを健康の直接の測りに変えると、かたよりがへった。']
      },
      x: [['The findings of the U.S. Genetic Information Nondiscrimination Act (2008) recall an earlier misuse of genetics. Which?',
          'State laws, beginning in Indiana in 1907, that ordered the sterilization of people with presumed genetic "defects"',
          ['Laws that required everyone to have their genome sequenced', 'Laws that banned all genetic research', 'Laws that paid people to share DNA'],
          'Congress opened GINA by remembering eugenic sterilization laws, adopted by a majority of states, as a warning. Title II then forbids employers to request or use genetic information in hiring, firing and other decisions, and requires such information to be kept confidential.'],
        ['WHO\'s 2021 guidance on ethics and AI for health lists six principles. Which of these is one of them?',
          'Ensure inclusiveness and equity',
          ['Maximize the speed of deployment', 'Let the AI decide when doctors disagree', 'Keep algorithms secret to protect companies'],
          'The six are: protect autonomy; promote well-being, safety and the public interest; ensure transparency, explainability and intelligibility; foster responsibility and accountability; ensure inclusiveness and equity; and promote AI that is responsive and sustainable.']],
      xj: [['米国の遺伝情報差別禁止法（GINA、2008年）の「認定事実」は、遺伝学の昔の悪用を思い出させる。それは何？',
          '1907年のインディアナ州からはじまった、遺伝の「欠陥」があるとされた人に不妊手術を命じた州の法',
          ['全員にゲノムを読ませることを求めた法', 'すべての遺伝の研究を禁じた法', 'DNA を分けた人にお金をはらう法'],
          '議会は、多くの州が取り入れた優生学の不妊手術の法を、警告としてはじめに思い出した。そのあと第2編は、雇い主が採用や解雇などの決定で遺伝の情報を求めたり使ったりすることを禁じ、その情報をひみつに保つよう求める。'],
        ['WHO の2021年の保健のための AI の倫理の手引きは、6つの原則を挙げる。この中でその1つはどれ？',
          '包摂と公平を確保する',
          ['使い始めるのを最大限に速くする', '医師の意見が分かれたら AI が決める', '会社を守るためにアルゴリズムをひみつにする'],
          '6つは、自律を守る、幸福・安全・公共の利益を高める、透明性・説明できること・わかりやすさを確保する、責任と説明の義務を育てる、包摂と公平を確保する、応えられ持続できる AI を進める。']],
      f: { tm: 'Example: "My genome is not only mine. It overlaps with my relatives\', so the Golden State Killer case shows that one person\'s upload can expose a cousin who never agreed. I think the answer is shared rules rather than individual consent alone: limits on police use of consumer databases, laws like GINA against discrimination, and strong protections when a company like 23andMe is sold. The same applies to medical AI: Obermeyer showed that a fair-looking label can carry old inequalities. Privacy and justice must be designed in, with families and affected groups given a voice."',
        tmj: '例：「私のゲノムは私だけのものではない。親族のものと重なるので、ゴールデン・ステート・キラーの事件は、ひとりのアップロードが、同意していないいとこをさらしうることを示す。答えは個人の同意だけでなく、みんなの決まりだと思う。客向けのデータベースを警察が使うことの制限、GINA のような差別を禁じる法、23andMe のような会社が売られるときの強い守り。医療の AI にも同じことが言える。オーバーマイヤーは、公平に見えるラベルが昔の不平等を運びうることを示した。プライバシーと正義は、家族や影響を受ける集団に声をあたえながら、つくる時に組みこまねばならない。」',
        refs: ['Z. Obermeyer, B. Powers, C. Vogeli and S. Mullainathan (2019), Dissecting racial bias in an algorithm used to manage the health of populations, Science 366, 447–453', 'Y. Erlich, T. Shor, I. Pe\'er and S. Carmi (2018), Identity inference of genomic data using long-range familial searches, Science 362, 690–694', 'M. Gymrek et al. (2013), Identifying personal genomes by surname inference, Science 339, 321–324'] },
      ...RD(src('U.S. Genetic Information Nondiscrimination Act of 2008 (GINA): Section 2 "Findings" and Title II, Sections 201–202 and 206, as published by the EEOC', '米国の遺伝情報差別禁止法（GINA、2008年）：第2条「認定事実」と第2編の第201〜202条・第206条（雇用機会均等委員会の掲載）', 'https://www.eeoc.gov/statutes/genetic-information-nondiscrimination-act-2008', 24,
          'What history does Congress recall in the findings? Then list what an employer may not do with genetic information. What does the law not cover?',
          '議会は認定事実でどんな歴史を思い出しているか。そのあと、雇い主が遺伝の情報でしてはならないことを書き出そう。この法が及ばないものは何か。'),
        src('World Health Organization, Ethics and governance of artificial intelligence for health: WHO guidance (2021), Chapter 5 "Key ethical principles for use of artificial intelligence for health"', '世界保健機関『保健のための人工知能の倫理とガバナンス：WHO の手引き』（2021年）第5章「保健で AI を使うための鍵となる倫理の原則」', 'https://www.who.int/publications/i/item/9789240029200', 24,
          'Apply the six principles to an AI tool that predicts which patients need extra care. Which principle did the tool in Obermeyer\'s study break most clearly?',
          '6つの原則を、追加のケアが要る患者を予測する AI の道具に当てはめよう。オーバーマイヤーの研究の道具がいちばんはっきりやぶったのはどの原則か。'),
        tb('ds', '8.1', 'Ethics in Data Collection', '8-1-ethics-in-data-collection', 38,
          'What does the section say about privacy and informed consent when data are collected? Which point applies to genetic testing companies?',
          'データを集めるときのプライバシーと説明と同意について、この節は何と言うか。どの点が遺伝の検査の会社に当てはまるか。'),
        tb('ds', '8.2', 'Ethics in Data Analysis and Modeling', '8-2-ethics-in-data-analysis-and-modeling', 24,
          'Explain how bias can enter a model through the data, the labels and the choices of the analyst. Give one medical example.',
          'データ、ラベル、分析する人の選択を通して、かたよりがどうモデルに入るかを説明しよう。医療の例を1つ挙げよう。'),
        tb('nu', '9.3', 'Security: Privacy and Informatics', '9-3-security-privacy-and-informatics', 27,
          'What rules protect health information in this section? Would they protect your data at a consumer DNA company like 23andMe? Explain the gap.',
          'この節では、どんな決まりが健康の情報を守るか。それは 23andMe のような客向けの DNA の会社でのあなたのデータを守るか。そのすきまを説明しよう。'),
        tb('bi', '17.4', 'Applying Genomics', '17-4-applying-genomics', 8,
          'What can genome analysis predict about an individual\'s disease risk, and what are its limits? Why do those limits matter for privacy?',
          'ゲノムの分析は個人の病気の危険について何を予測でき、その限界は何か。その限界がプライバシーにとって大事なのはなぜか。')),
      px: [['Why is genetic data unusual for privacy?', 'It also reveals information about relatives who never agreed.', 'Shared DNA.'],
        ['How was the Golden State Killer found?', 'By matching crime-scene DNA with distant relatives on a public genealogy site.', 'GEDmatch, 2018.'],
        ['What was wrong with the algorithm Obermeyer studied?', 'It used past costs as a proxy for need, so it underrated illness in groups with less access.', 'The label.'],
        ['What happened to 23andMe in 2025?', 'It filed for bankruptcy and its data were put up for sale.', 'Who owns the data?'],
        ['What does GINA Title II forbid?', 'Employers requesting or using genetic information in employment decisions.', 'Work.'],
        ['Name two of WHO\'s six AI principles.', 'For example, protect autonomy; ensure inclusiveness and equity.', 'Chapter 5.']],
      pxj: [['遺伝のデータがプライバシーで特別なのはなぜ？', '同意していない親族の情報も明かすから。', '分けもつ DNA。'],
        ['ゴールデン・ステート・キラーはどう見つかった？', '犯行現場の DNA を、公開の家系サイトの遠い親族と照らしあわせて。', 'GEDmatch、2018年。'],
        ['オーバーマイヤーが調べたアルゴリズムの何がまちがっていた？', '過去の費用を必要のかわりに使い、受診しにくい集団の病気を低く見た。', 'ラベル。'],
        ['2025年に 23andMe に何が起きた？', '破産を申し立て、データが売りに出された。', 'データはだれのもの？'],
        ['GINA の第2編は何を禁じる？', '雇い主が雇用の決定で遺伝の情報を求めたり使ったりすること。', '仕事。'],
        ['WHO の AI の6原則のうち2つを挙げる。', 'たとえば、自律を守る。包摂と公平を確保する。', '第5章。']]
    },
    las320u14: {
      w: ['In a human challenge trial, healthy volunteers are deliberately exposed to an infection under close medical care, so that researchers can study the disease or test vaccines and treatments much faster than by waiting for natural infections.',
        null,
        'Bioethics rarely produces one answer that everyone must accept. Its work is to make disagreement reasoned and transparent: to show which facts and values divide people, so that decisions can be justified and revised.',
        'The 2021 London study enrolled 36 healthy volunteers aged 18 to 29 who had not had COVID-19 or a vaccine. They were infected through the nose and kept in a high-containment unit with 24-hour medical monitoring.',
        'Saying what would change your mind shows that your conclusion depends on reasons and evidence, not on loyalty to a side. It also tells others exactly where to look if they want to challenge your decision.'],
      wj: ['ヒトに感染させる試験では、健康な参加者を、近くで医療が見守る中でわざと感染させる。自然の感染を待つよりずっと速く、病気を調べたり、ワクチンや治療を試したりできる。',
        null,
        '生命倫理が、みんなが受け入れねばならない1つの答えを出すことはまれ。その仕事は、意見のちがいを理由のある開かれたものにすること。どの事実と価値が人を分けているかを示し、決定を正当化し、見直せるようにする。',
        '2021年のロンドンの研究は、COVID-19 にかかったこともワクチンを受けたこともない、18〜29歳の健康な参加者36人を集めた。鼻から感染させ、24時間医療が見守る高度な封じこめの病棟に入れた。',
        '何があれば考えを変えるかを言うことは、結論が味方への忠誠ではなく理由と証拠によることを示す。決定に異議をとなえたい人に、どこを見ればよいかを正確に伝えることにもなる。'],
      r: {
        1: ['Mina holds the principle "never expose volunteers to serious risk", but she also judges that the 2021 London challenge trial, with young healthy adults and intensive care on hand, was acceptable. Using reflective equilibrium, what should she do?',
          'Adjust the principle or the judgment, for example to "no serious risk without strong safeguards and great social value", until they fit together',
          ['Drop all principles and decide by feeling', 'Keep both and ignore the conflict', 'Ask a computer to choose for her'],
          'Reflective equilibrium moves back and forth between principles and considered judgments about cases, revising whichever seems less secure, and in its "wide" form also weighs background theories and arguments. The goal is a coherent set of views, held open to further revision.']
      },
      rj: {
        1: ['ミナは「参加者をけっして重い危険にさらさない」という原則をもつが、若い健康な大人を集め、集中治療をそなえた2021年のロンドンの感染試験はみとめられると判断する。反照的均衡を使うと、彼女はどうするべき？',
          '原則か判断を、たとえば「強い安全策と大きな社会の価値がなければ重い危険はさせない」のように直し、両方が合うようにする',
          ['原則をすべてすてて、気分で決める', '両方そのままにして、くいちがいを無視する', 'コンピューターに選んでもらう'],
          '反照的均衡は、原則と事例についてのよく考えた判断のあいだを行き来し、たしかでない方を直す。「広い」形では、背景の理論や議論もはかる。目ざすのは、さらに見直せるよう開いたままの、筋の通った考えのまとまり。']
      },
      x: [['WHO\'s 2020 criteria for COVID-19 challenge studies say participant selection should limit risk. Which group did WHO say would face the least risk?',
          'Young healthy adults, for example aged 18 to 25 or 30',
          ['Older adults with heart disease', 'Children under 12', 'Pregnant women'],
          'The risk of severe COVID-19 rises steeply with age and illness. WHO suggested starting with younger adults and excluding people with risk factors, along with seven other criteria such as scientific justification, community engagement, expert review and informed consent.'],
        ['In the 2021 UK challenge study reported by Killingley and colleagues, what happened after inoculation?',
          'About 53 percent (18 people) became infected, most with mild-to-moderate symptoms, and there were no serious adverse events',
          ['All 36 volunteers became seriously ill', 'Nobody became infected', 'Several volunteers needed intensive care'],
          'The aim was a dose that infected more than half the participants safely, and it was met. Most infected participants also lost some sense of smell. The results support the trial\'s ethics in hindsight, but the decision had to be justified before anyone knew them.'],
        ['According to the Stanford Encyclopedia entry on reflective equilibrium, what does the "wide" form add to fitting principles and case judgments together?',
          'It also considers alternative principles and the relevant philosophical arguments and background theories',
          ['It counts how many people agree', 'It only accepts the first judgment you make', 'It removes all principles'],
          'A "narrow" equilibrium might just tidy up the views you already hold. The wide form, following Rawls, asks you to test your views against other descriptions and arguments, which makes the result harder to dismiss as prejudice.']],
      xj: [['WHO の2020年の COVID-19 の感染試験の基準は、参加者の選び方で危険をおさえるべきだと言う。WHO が危険がもっとも小さいとしたのはどの集団？',
          '若い健康な大人。たとえば18〜25歳か30歳まで',
          ['心臓の病気のある高齢者', '12歳未満の子ども', '妊娠している人'],
          '重い COVID-19 の危険は、年齢と病気でけわしく上がる。WHO は、若い大人から始め、危険の要因のある人を外すことを、科学の正当性、地域との対話、専門家の審査、説明と同意などほか7つの基準とともに勧めた。'],
        ['キリングリーたちが報告した2021年の英国の感染試験で、感染させたあと何が起きた？',
          '約53パーセント（18人）が感染し、多くは軽いか中くらいの症状で、重い有害な出来事はなかった',
          ['36人全員が重い病気になった', 'だれも感染しなかった', '何人かが集中治療を要した'],
          '目的は、参加者の半分より多くを安全に感染させる量を見つけることで、それは達成された。感染した人の多くは、においも一部わからなくなった。結果はあとから試験の倫理を支えるが、決定はだれも結果を知る前に正当化されねばならなかった。'],
        ['スタンフォード哲学百科の反照的均衡の項目によると、「広い」形は、原則と事例の判断を合わせることに何を加える？',
          'ほかの原則の候補や、関係する哲学の議論と背景の理論もはかる',
          ['賛成する人の数をかぞえる', '最初にした判断だけを受け入れる', '原則をすべて取りのぞく'],
          '「せまい」均衡は、すでにもっている考えを片づけるだけかもしれない。広い形は、ロールズにならい、自分の考えをほかの記述や議論でためすよう求める。だから結果を偏見としてかたづけにくくなる。']],
      f: { tm: 'Example: "I think it was ethical, under the conditions it met. Using the course\'s method: the facts were that volunteers were aged 18–29, screened, paid fairly, fully informed and watched 24 hours a day with rescue treatment available. The principles in tension were non-maleficence and respect for persons against beneficence for millions at risk in a pandemic. WHO\'s eight criteria supplied a checklist, and the result (no serious adverse events) fits the judgment. What would change my mind: evidence that volunteers were pressured by money, or that the knowledge could have been gained safely another way."',
        tmj: '例：「満たした条件のもとでは倫理的だったと思う。この科目の方法を使うと、事実は、参加者が18〜29歳で、検査で選ばれ、公平にはらわれ、十分に知らされ、救う治療を用意して24時間見守られていたこと。ぶつかる原則は、無危害と人格の尊重に対し、パンデミックで危険にある何百万の人への善行。WHO の8つの基準が確認の表になり、結果（重い有害な出来事なし）も判断に合う。考えを変えるもの：参加者がお金で圧力を受けていた証拠や、同じ知識を別の方法で安全に得られた証拠。」',
        refs: ['J. Rawls (1971), A Theory of Justice, Harvard University Press, section 9', 'N. Eyal, M. Lipsitch and P. G. Smith (2020), Human challenge studies to accelerate coronavirus vaccine licensure, Journal of Infectious Diseases 221, 1752–1756', 'F. G. Miller and C. Grady (2001), The ethical challenge of infection-inducing challenge experiments, Clinical Infectious Diseases 33, 1028–1033'] },
      ...RD(src('World Health Organization, Key criteria for the ethical acceptability of COVID-19 human challenge studies (2020): the eight criteria and their discussion', '世界保健機関『COVID-19 のヒト感染試験が倫理的にみとめられるための鍵となる基準』（2020年）：8つの基準とその説明', 'https://www.who.int/publications/i/item/WHO-2019-nCoV-Ethics_criteria-2020.1', 40,
          'Turn the eight criteria into a checklist. Then check the 2021 London trial against it: which criteria can you confirm from the Killingley paper, and which need more information?',
          '8つの基準を確認の表にしよう。そのあと2021年のロンドンの試験をそれでたしかめよう。キリングリーの論文から確かめられる基準はどれで、もっと情報が要るのはどれか。'),
        src('B. Killingley et al. (2022), Safety, tolerability and viral kinetics during SARS-CoV-2 human challenge in young adults, Nature Medicine 28, 1031–1041: Abstract, Main, Results and Discussion', 'B・キリングリーほか（2022年）「若い大人での SARS-CoV-2 ヒト感染試験の安全性・忍容性・ウイルスの動き」『ネイチャー・メディシン』第28巻：要旨・本文・結果・考察', 'https://www.nature.com/articles/s41591-022-01780-9', 28,
          'What safeguards did the study use, and what did it find? Which findings could only be learned by infecting people on purpose?',
          '研究はどんな安全策を使い、何を見つけたか。わざと感染させなければわからなかった発見はどれか。'),
        src('Carl Knight, "Reflective Equilibrium", Stanford Encyclopedia of Philosophy (2023), introduction and sections 1–2', 'カール・ナイト「反照的均衡」スタンフォード哲学百科（2023年）序・第1〜2節', 'https://plato.stanford.edu/entries/reflective-equilibrium/', 43,
          'What makes a judgment "considered"? Use the entry to explain how you would move between principles and cases in the challenge-trial question.',
          '判断が「よく考えた」ものになるのは何によるか。項目を使い、感染試験の問いで原則と事例のあいだをどう行き来するかを説明しよう。'),
        tb('mi', '18.5', 'Vaccines', '18-5-vaccines', 23,
          'Variolation and Jenner\'s cowpox experiment deliberately exposed people to infection. Compare them with the 2021 challenge trial: what made the modern study more ethical?',
          '人痘接種とジェンナーの牛痘の実験は、わざと人を感染にさらした。2021年の感染試験とくらべよう。今の研究をより倫理的にしたものは何か。')),
      px: [['What is a human challenge trial?', 'A study that deliberately infects volunteers under medical care.', 'On purpose.'],
        ['Who were the 2021 London volunteers?', '36 healthy people aged 18–29 with no prior COVID-19 or vaccine.', 'Young adults.'],
        ['What share became infected, and were there serious adverse events?', 'About 53 percent; none serious.', '18 people.'],
        ['How many criteria did WHO set for COVID-19 challenge studies?', 'Eight.', 'Checklist.'],
        ['What is reflective equilibrium?', 'Adjusting principles and case judgments until they fit together.', 'Back and forth.'],
        ['What should you state when you decide, in this course\'s method?', 'What would change your mind.', 'Open to revision.']],
      pxj: [['ヒトに感染させる試験とは？', '医療の見守りのもとで参加者をわざと感染させる研究。', 'わざと。'],
        ['2021年のロンドンの参加者は？', 'COVID-19 もワクチンもまだの、18〜29歳の健康な36人。', '若い大人。'],
        ['どれだけが感染し、重い有害な出来事はあった？', '約53パーセント。重いものはなし。', '18人。'],
        ['WHO は COVID-19 の感染試験にいくつの基準を立てた？', '8つ。', '確認の表。'],
        ['反照的均衡とは？', '原則と事例の判断を、合うまで直しあうこと。', '行き来。'],
        ['この科目の方法で、決めるとき何を言うべき？', '何があれば考えを変えるか。', '見直しに開く。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las320', '2027-04', {
  "las320u3": {
    4: ["How did the Tuskegee study finally end?","An insider told a reporter, and public anger stopped it",["The doctors in charge decided on their own to stop it","A law from years before forced it to close quietly","The men in the study finished their treatment early and left of their own choice"],"A public health worker who had raised concerns inside for years gave the story to a reporter; public outrage ended the study that year."]
  },
  "las320u8": {
    3: ["What does comparing Oregon, Switzerland and South Korea show about assisted dying?","Places differ: some allow it by law, others still debate it",["Every country already allows it in exactly the same way","No country anywhere in the world allows it in any form at all, even today","Most of the public in Korea is strongly against it"],"Oregon and Switzerland allow forms of it; in Korea a bill was proposed but has not passed, though about three quarters of adults favor it."]
  }
}, {
  "las320u3": {
    4: ["タスキギーの研究は、最後にどうやって終わった？","内部の人が記者に伝え、世間の怒りが止めた",["責任者の医師たちが、自分でまちがいと決めた","何年も前の法律で、静かに終わらせられた","研究の男性たちが治療を終えて、去っていった"],"何年も中で心配を伝えていた公衆衛生の職員が記者に話し、世間の怒りがその年に研究を終わらせた。"]
  },
  "las320u8": {
    3: ["オレゴン州・スイス・韓国をくらべると、自殺幇助について何がわかる？","国によって法で認める所と、まだ議論中の所がある",["どの国も、もう同じやり方とルールで認めている","世界のどこの国も、どんな形でもまったく認めていない","韓国では、世論の多くがこれに強く反対している"],"オレゴン州とスイスは形を決めて認める。韓国では法案が出たが通っていない。ただ大人の約4分の3は賛成。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las320', '2027-04', {
  "las320u1": { q: {
    0: "Profit, speed, safety and fame, which every hospital must weigh in each case it treats",
    1: "Refuse to see her at all, without any explanation, because a patient who refuses blood cannot have surgery anywhere",
    3: "A new religion that spread across hospitals and told doctors how to act in each case",
    4: "Give it to the patient who can pay more, since the hospital needs money to keep the bed open for others"
  }, x: {
    0: "The hospital charged her far too much for the operation and did not tell her the full price before the surgery began, so she could not plan how to pay, and the court said the bill itself was unfair",
    1: "Nothing; new remedies were completely forbidden in hospitals, so physicians could only try them at home in private, without telling anyone else about it"
  } },
  "las320u2": { q: {
    0: "Research must be fast and finished quickly, so that results reach the public as soon as possible",
    2: "No records existed, because all the papers were burned before the war ended in 1945",
    4: "None; a signed contract overrides the Code, so the volunteer must stay until day 10 exactly as was agreed at the start"
  }, x: {
    0: "All the records were destroyed by bombing during the war, so no one could check whether the experiments had worked or what they had found, and every one of the results was lost before the trial even began",
    1: "Experiments on prisoners of war, since they had already lost their rights when they were captured"
  } },
  "las320u3": { q: {
    1: "Syphilis had disappeared from the area, so the study had no more reason to go on",
    2: "None; any adult may volunteer for any study, and the town's people are free to say yes or no",
    3: "Penicillin and regular treatment for their illness"
  }, x: {
    0: "It accepted this as full informed consent, because the men came to every examination on their own and never complained",
    1: "The draft board ended the study at once, and all of the men were sent for full treatment with penicillin by the army doctors before they went to war, so the study stopped for good"
  } },
  "las320u4": { q: {
    0: "They glowed in the dark, which made them easy to see under a microscope",
    1: "Ask your family instead of you, since they will inherit any money that the research may later make"
  }, x: {
    0: "He could not sue at all, because cells taken in surgery always belong to the hospital, and he had already signed every form he was given",
    1: "Nothing; tissue is not covered by the rule at all, so a consent form need not mention biospecimens, profit or what happens to them after the study ends"
  } },
  "las320u5": { q: {
    2: "Nothing has changed; doctors still tell only the family and never tell the patient directly",
    3: "Patients never sign anything, so the doctor's word is the only proof of consent",
    4: "Tell nobody and decide alone, because a doctor should never let family members into the decision at all, even if the patient clearly and freely asks for it"
  }, x: {
    0: "Only risks above 1 percent count as material, whatever the patient thinks or wants to know about the treatment, because doctors set the list of risks that must be told",
    1: "Let the patient read their own records in full and tell them plainly every risk and the exact chance of dying, even when there is no hope left and the family asks the doctor to wait"
  } },
  "las320u6": { q: {
    0: "They stopped all hearts at once, so no one could tell any longer whether a patient was alive",
    1: "The surgeon won a Nobel Prize and heart transplants quickly became common all over Japan",
    2: "Japan is far higher, at about 40 donors per million people",
    3: "They need no consent, so their organs can be taken without asking anyone"
  }, x: {
    1: "Organ donation requires it, so the Council chose this view only to keep transplants possible, even though it admitted there was no other reason to treat it as death"
  } },
  "las320u7": { q: {
    0: "Doctors alone decide everything, and families have no say at all in it",
    1: "Selling organs to people who are waiting for transplants abroad for money",
    2: "Nobody can ever read an advance directive, so the team should ignore it entirely and simply do whatever the doctors in charge think is medically best for him",
    4: "A court ruling that decides end-of-life treatment for each patient in the country"
  } },
  "las320u8": { q: {
    4: "By hiding the diagnosis from the patient so they do not worry"
  }, x: {
    0: "About 900 cases out of the 9,958 sent in"
  } },
  "las320u9": { q: {
    2: "Hwang himself, who announced all his errors on television",
    4: "Nothing changed in the law at all after the scandal"
  }, x: {
    1: "He had used no human eggs at all, and all of his work had been done only with eggs from cows and pigs, so the report of 242 human eggs was simply a printing error"
  } },
  "las320u10": { q: {
    1: "Natural chance, since the ratio of boys to girls changes by itself over time",
    3: "Change a fetus’s genes so that it will not have Down syndrome at birth",
    4: "Made NIPT compulsory for every pregnant woman in the whole country"
  }, x: {
    0: "Only through laws that banned ultrasound, while the views of society as a whole about sons and daughters stayed exactly the same",
    1: "It always causes miscarriage, so the test should never be used in the first months of pregnancy by anyone in any country"
  } },
  "las320u11": { q: {
    2: "The QALY threshold, which says the cost per year of good health must stay low for every treatment"
  }, x: {
    0: "It decides who is allowed to see a doctor and who must wait, so it protects the money of the health service above all else, whatever the patients themselves may need",
    1: "Giving priority by race or religion, so that each group gets its fair share in turn"
  } },
  "las320u12": { q: {
    1: "A computer virus that spreads through hospital machines and labs",
    2: "Banned all medicines that had been tested on animals",
    3: "Make animals smaller so they need less food and space",
    4: "They are always cheaper, so their results must also be much better"
  }, x: {
    0: "That scientists regulate themselves with no law at all, and that any person be free to experiment on animals anywhere, without a licence, without conditions and without any inspection",
    1: "He said animals feel no pain, so experiments on them raise no moral question at all and need no law of any kind, and he opposed every attempt to protect animals in the laboratory"
  } },
  "las320u13": { q: {
    0: "It changes every day, so it can never really be kept private",
    1: "By fingerprints only, which matched an old record kept by the police in the state",
    2: "The patients in that group are actually healthier, so they truly need less extra care than the other patients do",
    3: "It became a hospital and began treating patients with their DNA",
    4: "Data has no ethical problems at all, so it can be used freely by anyone"
  }, x: {
    0: "Laws that paid people to share their DNA with the government, so that the state could build one large database of every family in the country"
  } },
  "las320u14": { q: {
    0: "A trial in a court where scientists must defend their research before a judge and jury",
    1: "Ask a computer to choose for her, since principles and case judgments can never be made to fit together, so it is better to let a machine decide which one to keep",
    3: "Doctors only, who had already been ill with COVID-19 and recovered"
  }, x: {
    0: "Pregnant women and older people over the age of 70 years",
    1: "Nobody became infected at all, so the trial showed that the virus could not spread from the nose to the rest of the body or to others",
    2: "It removes all principles and keeps only the judgments about cases, since theories are not needed there at all"
  } }
}, {
  "las320u1": { q: {
    1: "何の説明もなく、診察そのものをことわる。輸血をことわる患者は、どこでも手術を受けられないと決まっているから",
    2: "宗教の決まりとして、医師がかならず従わねばならない、変えられない規則の一覧として使う",
    3: "病院に広まった新しい宗教が、医師にどう動くかを教えたから",
    4: "多くはらえる患者にわたす。病院はほかの患者のためにベッドを保っておくお金が要るから"
  }, x: {
    0: "病院が手術代を高くとりすぎ、手術を始める前に本当の値段を本人に伝えなかったので、お金の準備ができず、裁判所はその請求そのものが不公平だとしたから",
    1: "患者の雇い主に先に許可をもらい、そのあとは、ほかのだれにも相談せずに、自分ひとりの判断で自由に試してよい"
  } },
  "las320u2": { q: {
    2: "記録がまったく残っていなかったので、だれが何をしたかわからなかったから",
    3: "兵士だけで、医師はひとりもいなかった",
    4: "実験は資格のある科学者だけが行わねばならない（第8項）。だから研究者が決めればよい"
  }, x: {
    0: "記録がすべて戦争の爆撃で焼けてしまったので、実験がうまくいったか、何がわかったかを、だれも確かめられなくなったから",
    1: "戦争の捕虜での実験は、とらえられたときに権利をもう失っているので例外となる"
  } },
  "las320u3": { q: {
    3: "ペニシリンと、病気のきちんとした治療"
  }, x: {
    0: "399人全員の同意書を見つけ、男性たちが危険も研究の中身もよく知っていたことを確かめたので、何も問題はないと判断した",
    1: "男性たちは医師としてドイツに送られ、そこで兵士たちのけがの治療を手伝ったので、研究はそのまま止まり、二度と始まらなかった"
  } },
  "las320u4": { q: {
    0: "人ではなく、動物の体から取り出された細胞だったこと",
    2: "細胞の名前を変えて、だれのものかわからなくすること"
  }, x: {
    0: "まったく訴えられない。手術で取った細胞はかならず病院のものになり、本人はすでにすべての書類に署名していたから",
    1: "試料は1年たったらかならず処分され、そのあとはどんな研究にも、どんな会社にも使われることは決してないということ"
  } },
  "las320u5": { q: {
    2: "何も変わっておらず、今も家族だけに伝え、本人には決して伝えない",
    3: "病院で署名することは法律で禁じられていて、口で言うだけでよいから"
  }, x: {
    0: "1パーセントより大きい危険だけが重要で、患者が何を大事に思うかは関係なく、伝えるべき危険の一覧は医師の集まりが前もって決める",
    1: "患者に自分の記録をすべて読ませ、希望がなくても、家族がまだ待ってほしいとたのんでも、死ぬ見こみをはっきりと本人にだけ早めに伝える"
  } },
  "las320u6": { q: {
    0: "脳を永遠に働かせ続けたので、人がいつまでもまったく死ななくなったから",
    1: "移植が世界中で禁止され、そのあとはどの国でも心臓移植がまったくできなくなった",
    2: "ちょうど同じで、どちらも100万人あたり約20人ずつ"
  }, x: {
    0: "「心不全」。心臓が止まりかけている状態を表す、前からあることば",
    1: "体がすぐに冷たくなり、心臓もまもなく止まってしまうので、見た目にもう生きていないことが、家族にも医師にもだれにでもすぐわかるから"
  } },
  "las320u7": { q: {
    2: "事前指示はだれにも読めないので、チームはそれをまったく無視して、担当の医師が医学的によいと思うことをそのまますればよい",
    4: "臓器の移植を受けたい人の名前を前もって登録しておく、国の仕組みのこと"
  } },
  "las320u8": { x: {
    0: "約半分。届け出のうちの5千件ほど",
    1: "治療にかかる費用（約92パーセント）"
  } },
  "las320u9": { q: {
    1: "問題は卵子の値段が高いことだけで、研究室がきちんとお金をはらえば、ほかには何も問題はない",
    2: "黄自身が、テレビで自分のまちがいを先に発表した"
  }, x: {
    1: "報告どおり242個だけを使っていて、提供者もすべてお金を受けとらないボランティアで、研究室の人は一人もいなかったので、何も問題はなかった"
  } },
  "las320u10": { q: {
    1: "自然の偶然で、男女の割合が何もしないのにひとりでにもとにもどった",
    3: "胎児の遺伝子を変えて、生まれる前に病気をなくす",
    4: "超音波の検査をすべて禁じて、だれも病院で使えないようにした"
  }, x: {
    0: "自然の性比が変わったことを通して、社会の考えや家族の望みとは関係なく",
    1: "検査は医師しか使えないので、本人や家族が結果をまったく知ることができなくなるということ"
  } },
  "las320u11": { q: {
    2: "表出主義の反対。決まりは人々の考えや気持ちを表すべきではない、という考えの立場"
  }, x: {
    0: "だれが医師に会えるか、だれが待たねばならないかを決めるのに使い、患者が何を必要としても、医療の制度のお金を何より守るから",
    1: "医師が自分の友だちや家族を先に選んで助けてもよいこと"
  } },
  "las320u12": { q: {
    3: "動物を小さくして、えさとすむ場所を少なくする",
    4: "いつも安いので、そのぶん、結果もかならずよくなると言えるから"
  }, x: {
    0: "動物の実験をすぐにすべて禁じ、科学者が生きた動物を使うことは、病気の研究であっても、どんな理由があっても決して許さない",
    1: "意見を言うことをことわり、生きた動物の実験については、手紙の中でも、ほかのどこでも、一度もふれようとしなかった"
  } },
  "las320u13": { q: {
    1: "指紋だけで、警察が前からずっと保管していた古い記録と照らしあわせて",
    2: "その集団の患者は本当はもっと健康なので、同じ病気の重さでも、ほかの人よりケアが少なくてよいから",
    4: "データにはまったく倫理の問題はなく、だれでもいつでも好きなように自由に使ってよい"
  }, x: {
    0: "すべての遺伝の研究を禁じ、大学や病院が人の遺伝子を調べることを、どんな理由でもできなくした州の法"
  } },
  "las320u14": { q: {
    0: "科学者が自分の研究を守るために出る、裁判所でのふつうの裁判",
    1: "原則と事例の判断は決して合わないので、どちらを残すかはコンピューターに選んでもらい、その答えにそのまま何も考えずに従う",
    3: "医師だけで、すでにコロナにかかって治った経験のある30〜50歳の人たち"
  }, x: {
    0: "妊娠している人や、70歳をこえた体の弱いお年寄り",
    1: "だれも感染しなかったので、ウイルスは鼻から体の中へも、人から人へもまったくうつらないとわかった",
    2: "原則をすべて取りのぞき、事例の判断だけを残して、理論は使わない"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las320', '2027-04', {
  "las320u1": {"now":["A hospital ethics committee weighs a patient's wishes against possible harm.","Autonomy, beneficence, non-maleficence and justice guide medical choices. These four principles are still used in hospitals."],"nowj":["病院の倫理委員会が、患者の希望と起こりうる害をはかる。","自律、善行、無危害、正義が医療の判断を導く。この4つの原則は今も、病院で使われる。"]},
  "las320u2": {"now":["A research study must be approved by an ethics board before starting.","The Nuremberg Code came from wartime abuses and requires voluntary consent. Research rules still rest on it."],"nowj":["研究が、始める前に倫理委員会の承認を受けなければならない。","ニュルンベルク綱領は戦時の虐待から生まれ、自発的な同意を求める。研究の決まりは今も、その上に立つ。"]},
  "las320u3": {"now":["Some communities distrust medical research because of past abuses.","The Tuskegee study left Black men untreated for decades. Its legacy still affects trust in medicine."],"nowj":["過去の虐待のために、医学研究を信頼しない地域がある。","タスキーギ研究は、黒人男性を何十年も治療しなかった。その影響は今も、医療への信頼に及ぶ。"]},
  "las320u4": {"now":["A biobank asks for consent before storing and sharing your samples.","HeLa cells were taken without Henrietta Lacks's knowledge. Consent and benefit-sharing still matter for biobanks."],"nowj":["バイオバンクが、標本を保存・共有する前に同意を求める。","HeLa細胞は、ヘンリエッタ・ラックスの知らないうちに取られた。同意と見返りの共有は今も、バイオバンクで大事だ。"]},
  "las320u5": {"now":["A patient signs a form but doesn't understand the risks of surgery.","Informed consent requires real understanding, not just a signature. Clear explanation is still a doctor's duty."],"nowj":["患者が書類にサインしたが、手術のリスクをわかっていない。","説明と同意には、署名だけでなく本当の理解が要る。わかりやすい説明は今も、医者の義務だ。"]},
  "las320u6": {"now":["A family must decide about organ donation after a brain death diagnosis.","Japan's Wada transplant scandal delayed acceptance of brain death for decades. Trust still shapes organ donation."],"nowj":["脳死の診断のあと、家族が臓器提供を決めなければならない。","日本の和田移植の問題は、脳死の受け入れを何十年も遅らせた。信頼は今も、臓器提供を形づくる。"]},
  "las320u7": {"now":["Someone writes an advance directive about life support.","Quinlan's case raised who decides at the end of life. Advance directives still let people choose ahead."],"nowj":["人が延命治療についての事前指示書を書く。","クインランの事例は、人生の終わりにだれが決めるかを問うた。事前指示は今も、前もって選ぶことを可能にする。"]},
  "las320u8": {"now":["A country debates legalizing assisted dying for terminally ill patients.","Laws on assisted dying vary widely and are hotly debated. Balancing autonomy and protection is still hard."],"nowj":["国が、終末期の患者の安楽死を合法にするかを議論する。","安楽死の法律は国によって大きくちがい、はげしく議論される。自律と保護のつり合いは今もむずかしい。"]},
  "las320u9": {"now":["Journals check data more carefully after a high-profile fraud case.","The Hwang Woo-suk scandal showed national pride can blind oversight. Research integrity still needs checks."],"nowj":["有名な不正事件のあと、学術誌がデータをより注意深く確かめる。","黄禹錫の事件は、国の誇りが監視を見えなくしうると示した。研究の誠実さには今も、点検が要る。"]},
  "las320u10": {"now":["Parents decide whether to take a prenatal genetic test.","Prenatal testing raises questions about choice and disability. These choices still involve ethics and support."],"nowj":["親が、出生前の遺伝子検査を受けるか決める。","出生前検査は、選択と障害についての問いを生む。こうした選択には今も、倫理と支えがかかわる。"]},
  "las320u11": {"now":["An insurer debates covering a gene therapy costing millions.","Zolgensma's price raised how to value life-saving treatments fairly. Drug pricing still challenges health systems."],"nowj":["保険会社が、何百万ドルもする遺伝子治療を保険でまかなうかを議論する。","ゾルゲンスマの値段は、命を救う治療をどう公平に評価するかを問うた。薬の値段は今も、医療制度に挑む。"]},
  "las320u12": {"now":["A cosmetics brand advertises products made without animal testing.","The three Rs aim to replace, reduce and refine animal use. New methods still cut animal testing."],"nowj":["化粧品のブランドが、動物実験なしで作った商品を宣伝する。","3つのRは、動物の利用を置きかえ、減らし、改善することを目ざす。新しい方法は今も、動物実験を減らす。"]},
  "las320u13": {"now":["A medical AI works worse for groups underrepresented in its training data.","Genetic databases and AI often reflect mostly one population. Diverse data still matters for fair medicine."],"nowj":["医療AIが、学習データに少ない集団にはうまく働かない。","遺伝子のデータベースとAIは、主に1つの集団を映すことが多い。多様なデータは今も、公平な医療に大事だ。"]},
  "las320u14": {"now":["Researchers propose a trial that would expose volunteers to a disease.","Challenge trials require careful steps to weigh risk and benefit. Structured ethical reasoning still guides hard calls."],"nowj":["研究者が、ボランティアをわざと病気にさらす試験を提案する。","チャレンジ試験には、リスクと利益をはかる慎重な手順が要る。整理された倫理の考え方は今も、むずかしい判断を導く。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las320', '2027-04', {
  "las320u1": {"2":["Two doctors disagree about whether to stop a patient's treatment. What is the main use of the four principles?","A shared language for reasoning and locating disagreements",["A machine that gives automatic answers","A law that replaces courts","A religious rule"],"The principles do not compute an answer. They give doctors, patients and committees a common vocabulary, so that people can see exactly where they agree and where they disagree."],"3":["A hospital in the 1960s can suddenly keep a patient breathing for months by machine. What forced bioethics to grow quickly from the 1960s?","New technologies such as ventilators, transplants and dialysis",["A new religion that spread across hospitals and told doctors how to act in each case","The end of all diseases","A ban on hospitals"],"Ventilators, kidney dialysis and organ transplants created choices that had never existed: who gets the scarce machine, when to stop, when someone is dead. Older codes such as the Hippocratic Oath had no answers, so a new field grew."]}
}, {
  "las320u1": {"2":["2人の医者が、患者の治療をやめるかで意見が分かれる。4つの原則のおもな使い道は？","理由を組み立て、意見のちがいの場所を見つけるための共通の言葉",["自動で答えを出す機械","裁判所の代わりの法律","宗教の決まりとして、医師がかならず従わねばならない、変えられない規則の一覧として使う"],"原則は答えを計算しない。医師・患者・委員会に共通のことばをあたえ、どこで意見が合い、どこで分かれているかを見えるようにする。"],"3":["1960年代の病院が、急に機械で患者を何か月も呼吸させ続けられるようになる。1960年代から生命倫理を急に育てたのは何？","人工呼吸器・移植・透析などの新しい技術",["病院に広まった新しい宗教が、医師にどう動くかを教えたから","すべての病気の終わり","病院の禁止"],"人工呼吸器、人工透析、臓器移植は、それまでなかった選択を生んだ。足りない機械をだれが使うか、いつやめるか、いつ人は死んだと言えるか。ヒポクラテスの誓いのような古い決まりには答えがなかったので、新しい分野が育った。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las320', '2027-04', {"las320u2":{"1":["At a postwar trial, 23 defendants, most of them doctors, were tried for deadly experiments on prisoners. Some argued that no clear rule had forbidden their research. What did the judges do in response?","They wrote a clear set of rules for research on humans, starting with voluntary consent",["They let all of the defendants go free, since no written rule had existed before the experiments began","They banned all medical research","They asked the doctors to write their own rules"],"At the Doctors' Trial in Nuremberg (1946–47), 16 were convicted and 7 sentenced to death. The judges' ten principles became the Nuremberg Code, whose first rule is that voluntary consent is absolutely essential."]},"las320u3":{"x":{"1":["In a long study that watched untreated syphilis in poor Black men, some of the men were drafted in the Second World War, and army rules required treating draftees with syphilis. The researchers gave the draft board a list of their subjects. What does this most likely show?","Withholding treatment was a deliberate decision, made again whenever treatment came close",["That the researchers wanted the men to be treated quickly, so they sent the list to help the army find them","That the army ended the study","That the men chose to avoid treatment"],"The advisory panel reported that the local draft board received a list of 256 men under 45 and agreed to exclude them from the draftees who needed treatment, so the study could continue."]}},"las320u7":{"x":{"1":["A patient is unconscious, and few people ever write down exact instructions about life support. A court must decide how to protect the patient's right to refuse treatment. Which approach would best respect the patient's own values?","Follow the decisions of a person the patient chose in advance as their decision-maker",["Require written proof of the patient's exact wishes, and keep treating until such proof is found, however long it takes","Let doctors decide alone","Ban feeding tubes for everyone"],"In her concurring opinion in Cruzan (1990), Justice O'Connor suggested states might be required to give effect to the decisions of a surrogate the patient appointed. Advice today stresses naming a decision-maker."]}},"las320u8":{"x":{"0":["A country reviews every euthanasia case after the fact. In one year, review committees found 6 cases out of 9,958 where doctors did not meet the due care rules. What is the most careful reading?","Breaches found were rare, but review after death may not catch every problem",["That the system is perfect and no doctor could ever break the rules, since nearly every case passed the review","That half the cases broke the rules","That the rules were never checked"],"The Dutch Regional Euthanasia Review Committees' 2024 report gives these figures, for example a case where an independent physician was not properly consulted. Supporters see openness; critics ask what review after death can miss."],"1":["Some argue that better pain control would remove most requests for assisted dying. In one US state's yearly report, about 92 percent of people who used the law named loss of autonomy as a concern, while uncontrolled pain was named far less often. What does this suggest about that argument?","It misses the main reasons; most were moved by losing control and dignity, not pain",["It is fully proven, because nearly all requests in the report came from people with pain that could not be controlled","That cost was the main reason","That nobody had any concerns"],"Oregon's 2023 Death with Dignity Act report listed loss of autonomy, being less able to enjoy activities and loss of dignity as the top concerns. Better palliative care matters, but it would not answer these reasons."]}},"las320u10":{"x":{"0":["Between 1991 and 2003, son preference in South Korea fell sharply. Researchers split the change into two parts: more people becoming urban and educated, and attitudes changing across the whole society, even among people whose own education did not change. If most of the fall came from the second part, what does that suggest?","Social norms shifted for everyone, so laws and campaigns can work alongside education",["That only each person's own schooling mattered, and the views of society as a whole had no effect at all","That nature changed the sex ratio","That nothing really changed"],"Chung and Das Gupta (2007) found nearly three-quarters of the decline came from normative change. They suggested China and India might see falling sex ratios before reaching Korea's level of development."]}},"las320u11":{"x":{"1":["In a pandemic, there are fewer ventilators than patients. One principle says each person's interest counts equally. Among patients who would benefit equally, which way of allocating fits this principle?","A lottery, or first come, first served",["Giving priority to the patients who can pay the most, since their money helps the hospital save even more lives later","Giving priority by race or religion","Letting doctors choose their friends"],"WHO's guidance lists four principles: equality, best outcomes, priority to the worst off, and priority to those who help others. They can conflict, and their weight may change as a crisis deepens."]}},"las320u14":{"x":{"1":["In a challenge trial, 36 healthy young adults were deliberately exposed to a virus under close medical care. The aim was a dose that infected more than half of them safely. About 53 percent became infected, mostly with mild symptoms, and nobody became seriously ill. Why do ethicists say these good results cannot by themselves justify the trial?","The decision had to be justified before anyone knew how it would turn out",["Because the trial clearly failed, since far too few of the volunteers became infected to learn anything at all","Because the volunteers were paid","Because only young people took part"],"In the 2021 UK study reported by Killingley and colleagues, 18 of 34 analyzed participants were infected and there were no serious adverse events. Good outcomes support the trial in hindsight, but the ethics of a risk are judged in advance."]}}}, {"las320u2":{"1":["戦争のあとの裁判で、ほとんどが医師の23人の被告が、囚人への死にいたる実験で裁かれた。研究を禁じるはっきりした決まりはなかったと言う人もいた。裁判官はどう答えた？","自由な同意から始まる、人の研究のはっきりした決まりを書いた",["実験の前に書かれた決まりはなかったので、被告を全員ゆるして自由にした","すべての医学の研究を禁じた","医師に自分たちの決まりを書かせた"],"ニュルンベルクの医師裁判（1946〜47年）では、16人が有罪、7人が死刑になった。裁判官の十の原則がニュルンベルク綱領になり、その一つめは、自由な同意が絶対に欠かせないということ。"]},"las320u3":{"x":{"1":["治療されない梅毒をまずしい黒人の男性で観察した長い研究で、一部の男性が第二次世界大戦で兵役に呼ばれた。陸軍の決まりでは、梅毒の兵は治療することになっていた。研究者は徴兵委員会に被験者のリストをわたした。これは何を示していそう？","治療をしないのはわざとの決定で、治療が近づくたびにくり返された",["研究者は男性たちに早く治療を受けさせたかったので、陸軍が見つけやすいようにリストを送った","陸軍が研究を終わらせた","男性たちが自分で治療をさけた"],"諮問委員会によると、地元の徴兵委員会は45歳未満の256人のリストを受けとり、研究を続けられるよう、治療が必要な徴兵者から外すことに同意した。"]}},"las320u7":{"x":{"1":["患者に意識がなく、命を支える治療についてくわしい指示を書いておく人は少ない。裁判所は、治療をことわる患者の権利をどう守るか決めなければならない。患者自身の価値観をいちばん尊重するのはどれ？","患者が前もって決める人として選んだ人の決定にしたがう",["患者の望みの書いた証拠を求め、見つかるまで、どれだけかかっても治療を続ける","医師がひとりで決める","全員の栄養の管を禁止する"],"クルーザン事件（1990年）の同意意見で、オコナー判事は、患者が選んだ代理人の決定を州が生かすことが求められるかもしれないと言った。今の助言が、決める人を名ざしておくことを強調するのはそのため。"]}},"las320u8":{"x":{"0":["ある国は、安楽死のすべての事例をあとから審査する。ある年、審査委員会は9,958件のうち6件で、医師が注意の基準を守らなかったと見つけた。いちばん慎重な読み方は？","見つかった違反は少ないが、死のあとの審査ですべての問題をとらえられるとはかぎらない",["ほとんどすべてが審査を通ったので、制度は完ぺきで、どの医師も決まりをやぶれないということ","半分の事例が決まりをやぶったということ","決まりは一度も確かめられなかったということ"],"オランダの地域安楽死審査委員会の2024年の報告の数字。たとえば独立した医師に正しく相談しなかった事例があった。賛成する人は開かれていると見、批判する人は死のあとの審査が見のがすものを問う。"],"1":["よい痛みの手当てがあれば、死の手助けの求めはほとんどなくなると言う人がいる。アメリカのある州の年次報告では、法を使った人の約92％が自律を失うことを心配に挙げ、おさえられない痛みはずっと少なかった。これはその議論について何を示す？","おもな理由を見落としている。多くは痛みでなく、自律や尊厳を失うことに動かされた",["報告のほとんどの求めは、おさえられない痛みのある人から来たので、完全に証明されている","費用がおもな理由だった","だれも心配がなかった"],"オレゴン州の2023年の尊厳死法の報告で、上位の心配は、自律を失うこと、楽しみの活動ができなくなること、尊厳を失うこと。よい緩和ケアは大事だが、これらの理由には答えない。"]}},"las320u10":{"x":{"0":["1991〜2003年に、韓国の男の子を望む気持ちは大きく下がった。研究者は変化を二つに分けた：都市に住み教育を受けた人がふえたこと、そして自分の教育が変わらない人もふくめて社会全体の考えが変わったこと。下がりの多くが二つめから来たなら、何が言える？","みんなの社会の規範が動いたので、教育とならんで法やキャンペーンも効きうる",["ひとりひとりの学校教育だけが大事で、社会全体の考えはまったく効かなかった","自然が性比を変えた","本当は何も変わらなかった"],"チョンとダス・グプタ（2007年）は、下がりのほぼ4分の3が規範の変化から来たと見つけた。中国とインドは韓国の発展の水準に達する前に性比が下がるかもしれないと考えた。"]}},"las320u11":{"x":{"1":["感染症の大流行で、人工呼吸器が患者より少ない。ある原則は、ひとりひとりの利益を同じにかぞえると言う。同じだけ効果を受ける患者のあいだで、この原則に合う配り方は？","くじ引き、または先着順",["いちばん多く払える患者を先にする。そのお金で病院はあとでもっと多くの命を救えるから","人種や宗教で先にする","医師が友だちを選ぶ"],"WHO の手引きは4つの原則を挙げる：平等、最もよい結果、もっとも不利な人の優先、ほかの人を助ける人の優先。原則はぶつかりうるし、危機が深まると重みが変わりうる。"]}},"las320u14":{"x":{"1":["感染試験で、36人の健康な若い大人が、手あつい医療のもとで、わざとウイルスにさらされた。ねらいは、半分より多くを安全に感染させる量だった。約53％が感染し、多くは軽い症状で、重い病気になった人はいなかった。よい結果だけでは試験を正当化できないと倫理学者が言うのはなぜ？","決定は、結果をだれも知らないうちに正当化されねばならなかったから",["感染した人が少なすぎて何も学べなかったので、試験ははっきり失敗だったから","ボランティアがお金をもらったから","若い人だけが参加したから"],"キリングリーたちが報告した2021年の英国の試験では、重い有害な出来事はなかった。よい結果はあとから試験を支えるが、危険の倫理は前もって判断される。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las320', '2027-04', {
  "las320u11": {"3":["A new treatment can save a baby with a rare disease, but one dose costs about two million dollars. Why is this a question of justice and not only of price?","The same money cannot also be spent on other patients in need",["A high price shows that the company has broken the law","A costly treatment always works less well than a cheap one","A rare disease affects too few people to matter to anyone"],"In 2019 one dose of Zolgensma cost about 2.1 million dollars. Whatever a health system spends on one treatment, it cannot spend on another, so it needs a fair way to choose."]}
}, {
  "las320u11": {"3":["まれな病気の赤ちゃんを救える新しい治療がある。でも1回で約200万ドルかかる。これが値段だけでなく正義の問いでもあるのはなぜ？","同じお金を、助けを必要とするほかの患者には使えなくなるから",["値段が高いことは、会社が法律をやぶったしるしになるから","高い治療は、安い治療よりいつも効き目が弱いものだから","まれな病気の人は少なく、だれにとっても大事ではないから"],"2019年、ゾルゲンスマは1回約210万ドルだった。1つの治療に使ったお金は、ほかには使えない。だから医療制度には、公平な選び方が要る。"]}
});
// 国や社会の統計・議員の数を覚えるだけの問いを、考える問いに（2026-12-27 本人がカードで「統計と議員の数を直す」）。数字は「なぜ」に回す
TW_EDR('las320', '2027-04', {
  "las320u6": {"2":["Two countries both allow organ donation after brain death, but people donate far more often in one of them. What is the best place to look for the reason?","Hospital systems, family consent and public trust in doctors",["Whether the science of brain death differs between the two","The number of people who are ill and waiting in each country","The date on which each country did its first heart transplant"],"Spain has more than 40 deceased donors per million people a year and Japan about 1. A law makes donation possible, but systems and trust decide how often it happens."]},
  "las320u8": {"1":["In a country where euthanasia is legal, the number of cases rises each year. One person calls it progress, another calls it a warning. What would help you judge?","Who asks for it and why, and whether the safeguards are followed",["Whether the number has already passed the number in other countries","Which of the two people speaks with more confidence about the topic","Whether the law was passed before or after the year 2000"],"In the Netherlands about 5 percent of deaths in 2023 involved euthanasia. The number alone does not say whether choices were free or whether care was good; you have to look at the cases behind it."]}
}, {
  "las320u6": {"2":["どちらの国も、脳死のあとの臓器の提供を認めている。でも、提供する人の割合は一方がずっと高い。理由をさがすのに、いちばんよい所は？","病院のしくみ、家族の同意、医師への信頼",["脳死の科学が、2つの国でちがうかどうか","病気で待っている人が、それぞれ何人いるか","初めての心臓移植が、それぞれいつだったか"],"死後の臓器の提供は、年に人口100万人あたり、スペインは40人以上、日本は約1人。法律は提供をできるようにするが、どれだけ行われるかは、しくみと信頼で変わる。"]},
  "las320u8": {"1":["安楽死が法で認められた国で、件数が毎年ふえている。ある人は進歩だと言い、別の人は危険のしるしだと言う。判断するのに、いちばん役立つことは？","だれがなぜ求め、安全のためのきまりが守られているか",["その件数が、もうほかの国の件数をこえたかどうか","2人のうち、どちらがより自信をもって話しているか","その法律ができたのが、2000年より前か後か"],"オランダでは、2023年の死の約5％が安楽死だった。数だけでは、自由に選ばれたのか、よいケアがあったのかは分からない。その中の一つひとつの事情を見る必要がある。"]}
});
