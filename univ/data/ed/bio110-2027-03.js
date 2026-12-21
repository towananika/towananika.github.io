/* BIO 110 人体生物学 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の1つめ。
   1月版・2月版がなかった科目なので、PHI 101 の1月版（なぜ・問い・初見・書く課題）と2月版（講の課題・期末30）を1つの版で入れる）。
   12月版から変えるもの（学習目標・合格線・本文（物語）は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は初めて見る場面で使う問い、1問は「なぜ」を問う問い）
   ・期末だけの初見の問いを各講2つ（lbi1・lbi14 は3つ）＝30（x / xj。練習には出ない）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Belmont Report・Hudson と Collins 2013・Watson と Crick 1953・Franklin と Gosling 1953・NLM Profiles in Science・
     2000年6月のホワイトハウスの発表・ヒトゲノム計画 2001・T2T 2022・ノーベル化学賞 2020 の解説・Jinek ら 2012・ヘルシンキ宣言・
     Harvey『心臓と血液の運動』（Harvard Classics 38）・Beaumont『胃液と消化の生理学の実験と観察』（1833）・Sender ら 2016・
     Metchnikoff『長寿の研究』（1907）・Maguire ら 2000・Woollett と Maguire 2011・Jenner『牛痘の原因と効果の研究』（1798）・WHO 天然痘・
     LEAP（Du Toit ら 2015）・Gupta ら 2020・ノーベル生理学・医学賞 2023 と 2017・Polack ら 2020・Dunster ら 2018・WHO 2020 の運動の指針と運動のファクトシート・
     Ruby ら 2018・WHO 高齢化と健康）と 📘 教科書（OpenStax の Biology 2e・Anatomy and Physiology 2e・Microbiology・Psychology 2e。どれも CC BY。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた（PMC の論文は Europe PMC で DOI と題を確かめた）。分は語数からの見積もり（教科書は約150語/分、
     今の論文は約130語/分、古い原典は約120語/分、昔の活字の原典は約100語/分、章末の問いは10〜15分）。原典と教科書は英語。医療のアドバイスではない。 */
(() => {
  const ID = 'bio110', ED = '2027-03', PM = 10;
  const BK = {
    bio: ['Biology 2e', '『Biology 2e』', 'biology-2e'],
    ap: ['Anatomy and Physiology 2e', '『Anatomy and Physiology 2e』', 'anatomy-and-physiology-2e'],
    mic: ['Microbiology', '『Microbiology』', 'microbiology'],
    psy: ['Psychology 2e', '『Psychology 2e』', 'psychology-2e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = {
    'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'short-answer': 'Short Answer',
    'critical-thinking': 'Critical Thinking', 'personal-application-questions': 'Personal Application Questions'
  };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const PMC = n => 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + n + '/';
  const HC38 = 'https://www.gutenberg.org/ebooks/5694';
  const NOB = 'https://www.nobelprize.org/prizes/';
  const D = {
    lbi1: {
      w: ['Normal human cells in a lab died after a few days; HeLa cells kept dividing, so one sample could supply labs around the world.',
        'The problem was consent: the sample was taken and used without asking Henrietta or telling her family.',
        'Research now needs informed consent first: the person is told what will be done and freely agrees.'],
      wj: ['ふつうの人の細胞は実験室で数日で死んだが、HeLa細胞は分裂し続けた。だから1つのサンプルが世界中の研究室に行きわたった。',
        '問題は同意。ヘンリエッタにたずねず、家族にも知らせずに、サンプルをとって使った。',
        '今の研究では、まず説明を受けたうえでの同意が要る。何をするかを伝え、本人が自由に同意する。'],
      q: [['Why could HeLa cells be used to test the polio vaccine on a large scale?', 'They kept dividing, so labs could grow huge numbers of identical human cells to infect with the virus', ['They were immune to polio', 'They came from a famous doctor', 'They could be seen without a microscope'], 'Testing a vaccine needs many cells that react the same way. A line that never stops dividing gives an endless, uniform supply.'],
        ['Years ago Mina agreed that a hospital could use her blood for diabetes research. Now a company wants the same sample to develop a product for sale. What should happen first?', 'Mina should be asked again, because the new use goes beyond what she agreed to', ['Nothing; she already signed once', 'The hospital should destroy all its samples', 'Only the company’s lawyer needs to agree'], 'Consent covers a particular use. When the use changes a lot, respect for persons means asking again.']],
      qj: [['HeLa細胞が、ポリオワクチンを大きな規模でためすのに使えたのはなぜ？', '分裂し続けたので、ウイルスを感染させる同じ人の細胞を、研究室で大量に育てられたから', ['ポリオにかからなかったから', '有名な医者の細胞だったから', '顕微鏡なしで見えたから'], 'ワクチンをためすには、同じように反応する細胞がたくさん要る。分裂が止まらない細胞なら、同じ細胞がいくらでも手に入る。'],
        ['ミナは何年も前、病院が自分の血液を糖尿病の研究に使うことに同意しました。今、ある会社が、売る製品を作るために同じサンプルを使いたいと言います。まず何が必要？', 'ミナにもう一度たずねる。新しい使い方は、ミナが同意した範囲をこえているから', ['何も要らない。一度サインしたから', '病院がすべてのサンプルをすてる', '会社の弁護士が同意すればよい'], '同意は、ある使い方についてのもの。使い方が大きく変わるなら、人を尊重するために、もう一度たずねる。']],
      x: [['A researcher wants to study saliva from 200 volunteers. Which plan best follows the lessons of the HeLa story?', 'Explain the study in plain words, let each person decide freely, and allow them to withdraw later', ['Collect saliva at a dentist’s office without telling patients', 'Pay people well but give no details', 'Ask the volunteers’ employers instead'], 'Informed consent means people understand, agree freely, and can change their minds.'],
        ['Why did the HeLa case lead to new rules, not just an apology to one family?', 'The same thing could happen to anyone, so research needed a clear rule that consent comes first', ['Because HeLa cells stopped growing', 'Because the cells were dangerous', 'Because scientists stopped using cells'], 'A wrong that comes from how a system works is fixed by changing the system, here by requiring consent.'],
        ['A free app offers a DNA test and keeps users’ data "for research". If you judge it the way the Belmont Report would, which question matters most?', 'Does the app clearly explain how my data will be used, and can I say no?', ['Is the app’s logo attractive?', 'How many of my friends use it?', 'How fast are the results?'], 'Respect for persons asks whether people get clear information and a free choice.']],
      xj: [['研究者が、200人のボランティアのだ液を調べたいと思っています。HeLa の話の教えにいちばん合う計画は？', '研究をやさしいことばで説明し、一人ひとりが自由に決め、あとでやめることもできるようにする', ['歯医者で患者に知らせずにだ液を集める', 'お金を多く払うが、くわしいことは伝えない', 'ボランティアの勤め先にたずねる'], '説明を受けたうえでの同意とは、理解し、自由に同意し、気が変わったらやめられること。'],
        ['HeLa のできごとが、1つの家族へのおわびだけでなく、新しい決まりにつながったのはなぜ？', '同じことはだれにでも起こりうるので、「まず同意」というはっきりした決まりが研究に必要だったから', ['HeLa細胞が増えなくなったから', '細胞が危険だったから', '科学者が細胞を使うのをやめたから'], 'しくみから生まれたあやまちは、しくみを変えて直す。ここでは同意を必ずもらうことにした。'],
        ['無料のアプリが DNA 検査をし、利用者のデータを「研究のため」に残すと言います。ベルモント・レポートのように判断するなら、いちばん大事な問いは？', 'データがどう使われるかをはっきり説明し、ことわることもできるか', ['アプリのマークがすてきか', '友だちが何人使っているか', '結果がどれだけ早く出るか'], '人の尊重は、はっきりした説明と自由な選択があるかを問う。']],
      f: { tr: 'Find a consent form or privacy notice you have agreed to (an app, a hospital, a gym). Write three sentences: what you agreed to, what was clear, and what was not clear.',
        trj: '自分が同意した同意書かプライバシーの説明を1つさがす（アプリ、病院、ジムなど）。3文書く：何に同意したか、何がはっきりしていたか、何がはっきりしなかったか。',
        tm: 'I agreed that a fitness app could collect my steps and heart rate. It was clear that the data would be used to show my progress. It was not clear whether the data would be shared with other companies, because that part was hidden in a long legal paragraph.',
        tmj: 'フィットネスのアプリが、歩数と心拍数を集めることに同意した。データが自分の進み具合を見せるのに使われることは、はっきりしていた。ほかの会社にデータが渡るかどうかは、長い法律の文の中にかくれていて、はっきりしなかった。',
        refs: ['Rebecca Skloot, The Immortal Life of Henrietta Lacks (2010)', 'National Commission for the Protection of Human Subjects, The Belmont Report (1979)'] },
      ...RD(src('The Belmont Report: Ethical Principles and Guidelines for the Protection of Human Subjects of Research (1979), Parts B and C', 'ベルモント・レポート「研究の対象となる人を守るための倫理の原則と指針」（1979年）B部とC部（英語）', 'https://en.wikisource.org/wiki/Belmont_Report', 35,
          'The report names three principles: respect for persons, beneficence and justice. Which were broken in the HeLa case, and how?', '報告は3つの原則（人の尊重・善行・正義）をあげる。HeLa のできごとでは、どれが、どのように破られたか。'),
        src('Kathy L. Hudson and Francis S. Collins, "Biospecimen policy: Family matters", Nature 500 (2013)', 'キャシー・ハドソンとフランシス・コリンズ「生体試料の方針：家族が大事」（ネイチャー、2013年。英語）', PMC(5101952), 10,
          'What did the 2013 agreement between the NIH and the Lacks family change about who can use the HeLa genome data?', '2013年の NIH とラックス家の取り決めで、HeLa のゲノムのデータを使える人について何が変わったか。'),
        tb('bio', '4.1', 'Studying Cells', '4-1-studying-cells', 9, 'How do light and electron microscopes differ? Why did cell theory need the microscope?', '光学顕微鏡と電子顕微鏡は何がちがうか。細胞説に顕微鏡が必要だったのはなぜか。'),
        tb('ap', '3.5', 'Cell Growth and Division', '3-5-cell-growth-and-division', 18, 'Describe the cell cycle in your own words. What goes wrong with its control in cancer?', '細胞周期を自分のことばで説明する。がんでは、その調節の何がくるうのか。'),
        qp('ap', 3, 'review-questions', 15), qp('ap', 3, 'critical-thinking-questions', 15)),
      px: [['In your own words, what is informed consent? Name its three parts.', 'A person is given the information, understands it, and agrees freely without pressure (information, comprehension, voluntariness).', 'The Belmont Report lists exactly these three elements.'],
        ['Why is the cell called the basic unit of life?', 'It is the smallest thing that can live on its own: it uses energy, grows, responds and reproduces, and carries its own DNA instructions.', 'Cell theory: all living things are made of cells, and cells come from cells.'],
        ['HeLa cells came from a tumor. Why can cancer cells keep dividing when normal cells stop?', 'Their controls on the cell cycle are broken, so they ignore signals to stop dividing.', 'Normal cells pass checkpoints; cancer cells escape them.'],
        ['Your club wants to post photos of members from an event. Apply respect for persons: what should you do?', 'Tell members how the photos will be used and get their agreement first; let anyone opt out.', 'The principle is not only for medicine.'],
        ['Name one way HeLa cells helped medicine and one wrong in how they were obtained.', 'They helped test the polio vaccine; but they were taken without consent, and the family was not told for over 20 years.', 'A good result does not erase a wrong process.'],
        ['Write one rule for a school science fair that protects people who answer student surveys.', 'Every participant is told the purpose and agrees (a parent agrees for young children), and can stop at any time.', 'Turning a principle into a concrete rule is how ethics works in practice.']],
      pxj: [['説明を受けたうえでの同意とは何か、自分のことばで。3つの要素をあげる。', '情報を受け、それを理解し、おしつけなしに自由に同意すること（情報・理解・自発性）。', 'ベルモント・レポートは、まさにこの3つをあげる。'],
        ['細胞が生命の基本の単位とよばれるのはなぜか。', 'ひとりで生きられるいちばん小さなもので、エネルギーを使い、育ち、反応し、ふえ、自分の DNA の指示をもっているから。', '細胞説：生き物はすべて細胞でできていて、細胞は細胞から生まれる。'],
        ['HeLa細胞は腫瘍から来た。ふつうの細胞は止まるのに、がん細胞が分裂し続けられるのはなぜか。', '細胞周期の調節がこわれていて、分裂を止める合図を聞かないから。', 'ふつうの細胞は関所（チェックポイント）を通る。がん細胞はそこをすりぬける。'],
        ['サークルで、行事の写真をメンバーの写真ごと投稿したい。人の尊重を当てはめると、どうするか。', '写真をどう使うかを伝え、先に同意をもらう。いやな人は外れられるようにする。', 'この原則は医療だけのものではない。'],
        ['HeLa細胞が医学を助けた例を1つ、とり方のあやまちを1つあげる。', 'ポリオワクチンの試験に役立った。でも同意なしにとられ、家族は20年以上知らされなかった。', 'よい結果は、まちがった手順を消さない。'],
        ['学校の科学展で、生徒のアンケートに答える人を守る決まりを1つ書く。', '答える人全員に目的を伝えて同意をもらい（小さな子は親が同意）、いつでもやめられるようにする。', '原則を具体的な決まりにするのが、倫理を実際に使うこと。']]
    },
    lbi2: {
      w: ['An X-shaped pattern in an X-ray photo is the signature of a helix; the spacing of the spots gave its size.',
        'A pairs with T and G with C, because only these pairs fit together, keeping the ladder the same width.',
        'Using someone’s data without asking or giving credit is unfair; research ethics requires permission and acknowledgement.'],
      wj: ['X線写真のXの形のもようは、らせんのしるし。点の間かくから、大きさもわかった。',
        'AはTと、GはCと組む。この組だけがぴったり合うので、はしごの幅が同じに保たれる。',
        '人のデータをたずねず、名前も出さずに使うのは不公平。研究倫理は、許しをもらい、功績を示すことを求める。'],
      q: [['Why does base pairing (A with T, G with C) let DNA be copied?', 'Each strand can act as a template: knowing one side tells you exactly what the other side must be', ['Because DNA has only one strand', 'Because the letters change at random', 'Because cells copy proteins, not DNA'], 'Watson and Crick noted that the pairing "immediately suggests a possible copying mechanism".'],
        ['One strand of a piece of DNA reads A-T-T-G-C. Which is the matching strand?', 'T-A-A-C-G', ['A-T-T-G-C', 'G-C-C-T-A', 'C-G-G-A-T'], 'A pairs with T and G with C, so each letter is replaced by its partner.']],
      qj: [['塩基の組（AとT、GとC）があると、DNA を写しとれるのはなぜ？', 'それぞれの鎖が型になる。片側がわかれば、もう片側がかならず決まるから', ['DNA は1本の鎖しかないから', '文字がでたらめに変わるから', '細胞は DNA ではなくタンパク質を写すから'], 'ワトソンとクリックは、この組み方が「写しとるしくみをすぐに思いつかせる」と書いた。'],
        ['DNA の片方の鎖が A-T-T-G-C です。組になるもう片方の鎖は？', 'T-A-A-C-G', ['A-T-T-G-C', 'G-C-C-T-A', 'C-G-G-A-T'], 'AはTと、GはCと組むので、それぞれの文字を相手の文字にかえる。']],
      x: [['A student group makes a poster using measurements a classmate took, without naming her. In light of the Photo 51 story, what is the main problem?', 'Her work was used without permission or credit', ['The poster used too many numbers', 'Measurements are not science', 'Posters should never use data'], 'Franklin’s data helped build the model, yet she was not asked and was not fairly credited at the time.'],
        ['If 30 percent of the bases in a DNA sample are A, about what percent are T?', '30 percent', ['20 percent', '70 percent', '40 percent'], 'Because A always pairs with T, there is as much T as A (Chargaff’s rule).']],
      xj: [['生徒のグループが、同級生がとった測定値を使ってポスターを作り、その子の名前を出しませんでした。写真51の話から考えると、いちばんの問題は？', 'その子の仕事を、許しも功績の表示もなしに使ったこと', ['ポスターの数が多すぎた', '測定は科学ではない', 'ポスターにデータを使ってはいけない'], 'フランクリンのデータはモデル作りを助けたが、当時、本人にたずねず、正しく功績も示されなかった。'],
        ['DNA のサンプルの塩基の30パーセントがAなら、Tはおよそ何パーセント？', '30パーセント', ['20パーセント', '70パーセント', '40パーセント'], 'A はいつも T と組むので、T は A と同じだけある（シャルガフの規則）。']],
      f: { tr: 'Draw a DNA ladder with six steps. Write the letters of one strand, fill in the matching strand, then write one sentence on why this lets a cell copy its DNA.',
        trj: '6段の DNA のはしごをかく。片方の鎖の文字を書き、組になる鎖をうめる。それから、これで細胞が DNA を写しとれるのはなぜか、1文書く。',
        tm: 'Strand 1: A G C T T A. Strand 2: T C G A A T. Because each letter has only one partner, either strand is enough to rebuild the other, so when the ladder unzips, each half becomes a template for a new full copy.',
        tmj: '鎖1：A G C T T A。鎖2：T C G A A T。どの文字にも相手は1つしかないので、片方の鎖があればもう片方を作り直せる。だから、はしごが開くと、それぞれの半分が新しい1本の型になる。',
        refs: ['J. D. Watson and F. H. C. Crick, "Molecular Structure of Nucleic Acids", Nature 171 (1953)', 'R. E. Franklin and R. G. Gosling, "Molecular Configuration in Sodium Thymonucleate", Nature 171 (1953)'] },
      ...RD(src('James Watson and Francis Crick, "Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid", Nature 171 (1953)', 'ジェームズ・ワトソンとフランシス・クリック「核酸の分子構造」（ネイチャー、1953年。英語）', 'https://www.nature.com/articles/171737a0', 8,
          'Find the sentence about a "copying mechanism". What does it suggest, and why do you think they wrote it so carefully?', '「写しとるしくみ」についての文を見つける。何を言おうとしているか。なぜ、こんなにひかえめに書いたと思うか。'),
        src('Rosalind Franklin and Raymond Gosling, "Molecular Configuration in Sodium Thymonucleate", Nature 171 (1953)', 'ロザリンド・フランクリンとレイモンド・ゴズリング「チモ核酸ナトリウムの分子の形」（ネイチャー、1953年。英語）', 'https://www.nature.com/articles/171740a0', 8,
          'What features of their X-ray pictures do they say point to a helix?', 'X線写真のどんな特徴が、らせんを示していると書いているか。'),
        src('U.S. National Library of Medicine, Profiles in Science: Rosalind Franklin, "The DNA Riddle: King’s College, London, 1951–1953"', '米国国立医学図書館「プロファイルズ・イン・サイエンス：ロザリンド・フランクリン」の「DNA のなぞ：ロンドン、キングス・カレッジ 1951〜1953年」（英語）', 'https://profiles.nlm.nih.gov/spotlight/kr/feature/dna', 14,
          'How did Franklin’s photo and measurements reach Watson and Crick? List the steps, and say which step you think was unfair.', 'フランクリンの写真と測定は、どうやってワトソンとクリックに届いたか。順に書き、どこが不公平だったと思うか書く。'),
        src('U.S. National Library of Medicine, Profiles in Science: Rosalind Franklin, "Biographical Overview"', '米国国立医学図書館「プロファイルズ・イン・サイエンス：ロザリンド・フランクリン」の「生涯のあらまし」（英語）', 'https://profiles.nlm.nih.gov/spotlight/kr/feature/biographical', 12,
          'After DNA, Franklin studied viruses. What did she find, and how was her later work recognized?', 'DNA のあと、フランクリンはウイルスを研究した。何を見つけ、そのあとの仕事はどう認められたか。'),
        tb('bio', '14.1', 'Historical Basis of Modern Understanding', '14-1-historical-basis-of-modern-understanding', 10, 'How did the Griffith and the Hershey–Chase experiments show that DNA, not protein, carries genes?', 'グリフィスの実験と、ハーシーとチェイスの実験は、遺伝子を運ぶのがタンパク質ではなく DNA だと、どう示したか。'),
        tb('bio', '14.2', 'DNA Structure and Sequencing', '14-2-dna-structure-and-sequencing', 16, 'Describe the double helix: backbone, bases and base pairs. What is Chargaff’s rule?', '二重らせんを説明する：背骨、塩基、塩基の組。シャルガフの規則とは何か。'),
        tb('bio', '14.3', 'Basics of DNA Replication', '14-3-basics-of-dna-replication', 5, 'What does "semi-conservative" replication mean?', '「半保存的」な複製とはどういう意味か。'),
        qp('bio', 14, 'review-questions', 15), qp('bio', 14, 'critical-thinking-questions', 15)),
      px: [['Write the matching strand for G-A-T-C-C.', 'C-T-A-G-G', 'Swap each letter for its partner: A–T, G–C.'],
        ['What are the three parts of a DNA nucleotide?', 'A sugar (deoxyribose), a phosphate group and a base (A, T, G or C).', 'Sugars and phosphates form the backbone; the bases form the steps.'],
        ['Why was X-ray crystallography useful when no microscope could show DNA’s shape?', 'X-rays scatter off a repeating structure, and the pattern of spots reveals the shape even though the molecule is too small to see.', 'Photo 51’s X pattern is such a scattering pattern.'],
        ['Who was left out of the 1962 Nobel Prize, and why could she not be added later?', 'Rosalind Franklin; she died in 1958, and the prize is not given after death.', 'Recognition also depends on rules and timing, not only on contribution.'],
        ['Explain DNA copying in three steps.', 'The two strands separate; each strand acts as a template; matching letters are added, giving two double helices, each with one old and one new strand.', 'This is semi-conservative replication.'],
        ['A coworker presents your analysis as his own at a meeting. Write a short, polite message asking for credit.', 'For example: "Thanks for sharing the analysis today. I did the data work for it, so could we list my name on the slides next time? Happy to explain the method too."', 'Calm, specific and future-focused requests work best.']],
      pxj: [['G-A-T-C-C と組む鎖を書く。', 'C-T-A-G-G', 'それぞれの文字を相手にかえる：A–T、G–C。'],
        ['DNA のヌクレオチドの3つの部分は何か。', '糖（デオキシリボース）、リン酸、塩基（A・T・G・C のどれか）。', '糖とリン酸が背骨になり、塩基が段になる。'],
        ['どの顕微鏡でも DNA の形が見えなかったのに、X線結晶解析が役に立ったのはなぜか。', 'X線はくり返す構造で散らばり、その点のもようから、見えないほど小さな分子の形がわかるから。', '写真51のXのもようは、そうした散らばりのもよう。'],
        ['1962年のノーベル賞から外れたのはだれか。あとから加えられなかったのはなぜか。', 'ロザリンド・フランクリン。1958年に亡くなっていて、ノーベル賞は亡くなった人にはおくられないから。', '認められるかどうかは、貢献だけでなく、決まりと時期にもよる。'],
        ['DNA の写しとりを3つの段階で説明する。', '2本の鎖がはなれる。それぞれの鎖が型になる。合う文字が足され、古い鎖1本と新しい鎖1本からなる二重らせんが2つできる。', 'これが半保存的な複製。'],
        ['同僚が会議で、あなたの分析を自分のものとして発表した。功績を求める、ていねいで短いメッセージを書く。', 'たとえば「今日は分析を紹介してくれてありがとう。データの作業は私がしたので、次からスライドに名前を入れてもらえますか。方法の説明もできます」。', 'おだやかで、具体的で、これからに向けたたのみ方がいちばん通る。']]
    },
    lbi3: {
      w: ['About 20,000 genes, fewer than expected and close to a mouse; complexity comes from how genes are used, not only from their number.',
        'About 99.9 percent: the differences among people are a tiny part of the genome.',
        'Any two people share about 99.9 percent of their DNA, so "completely different DNA" between countries is false.'],
      wj: ['約2万。予想より少なく、ネズミに近い。複雑さは、遺伝子の数だけでなく、その使い方から生まれる。',
        '約99.9パーセント。人と人のちがいは、ゲノムのほんの一部。',
        'どの2人も DNA の約99.9パーセントが同じ。国がちがうと「DNA がまったくちがう」はまちがい。'],
      q: [['Why was the finding of only about 20,000 human genes a surprise?', 'Scientists had expected around 100,000 genes for a complex animal like a human', ['Because humans turned out to have no genes', 'Because mice have no DNA', 'Because the project was never finished'], 'Complexity turned out to depend on how genes are switched on, combined and edited, not on gene count alone.'],
        ['A hospital reads the whole genome of a child with a rare, unexplained illness. What is the most realistic goal?', 'To look for a changed letter or gene that could explain the illness and guide care', ['To predict every detail of the child’s future', 'To change the child’s DNA the same day', 'To decide which parent is to blame'], 'Genome reading is used today to find causes of rare diseases and to choose some cancer drugs, not to predict a whole life.']],
      qj: [['人の遺伝子が約2万しかないとわかったのが、おどろきだったのはなぜ？', '人のような複雑な動物には、約10万の遺伝子があると予想されていたから', ['人には遺伝子がないとわかったから', 'ネズミには DNA がないから', '計画が終わらなかったから'], '複雑さは遺伝子の数だけでなく、遺伝子のスイッチの入れ方、組み合わせ、編集で決まるとわかった。'],
        ['病院が、原因のわからないめずらしい病気の子どものゲノムをすべて読みます。いちばん現実的な目的は？', '病気を説明し、治療の手がかりになる、変わった文字や遺伝子をさがすこと', ['子どもの将来をすべて予測すること', 'その日のうちに子どもの DNA を変えること', 'どちらの親のせいかを決めること'], '今、ゲノムを読むのは、めずらしい病気の原因をさがしたり、がんの薬をえらんだりするため。人生全体を予測するためではない。']],
      x: [['A DNA test company says it can read your personality from your genes. Using what the genome project found, how should you respond?', 'Be careful: most traits depend on many genes plus environment, and people share about 99.9 percent of their DNA', ['Trust it, because genes decide everything', 'Genes have nothing to do with the body', 'Only twins can be tested'], 'Complex traits involve thousands of small DNA differences and life experience; a single test cannot read them.'],
        ['About how many letters (base pairs) are in the human genome?', 'About 3 billion', ['About 20,000', 'About 100,000', 'About 1 trillion'], 'The genome has about 3 billion letters; the roughly 20,000 genes are only a small part of them.']],
      xj: [['DNA 検査の会社が、遺伝子から性格が読めると言います。ゲノム計画でわかったことから、どう受け止める？', '気をつける。たいていの特徴は多くの遺伝子と環境で決まり、人どうしの DNA は約99.9パーセント同じ', ['遺伝子がすべてを決めるので信じる', '遺伝子はからだと関係ない', '検査できるのは双子だけ'], '複雑な特徴には、何千もの小さな DNA のちがいと人生の経験がかかわる。1つの検査では読めない。'],
        ['人のゲノムには、文字（塩基対）がおよそいくつある？', '約30億', ['約2万', '約10万', '約1兆'], 'ゲノムは約30億文字。約2万の遺伝子は、その一部にすぎない。']],
      f: { tr: 'Find one claim in the news or an ad about genes (for example, "a gene for intelligence"). Write two or three sentences: what the claim says and what the genome project’s findings suggest about it.',
        trj: 'ニュースか広告から、遺伝子についての主張を1つさがす（たとえば「頭のよさの遺伝子」）。2〜3文で書く：何と言っているか、ゲノム計画でわかったことから見るとどうか。',
        tm: 'Claim: "Scientists found the gene for intelligence." Genome research shows that traits like intelligence are linked to thousands of small DNA differences, each with a tiny effect, plus schooling and environment. Since people share about 99.9 percent of their DNA, no single gene decides how smart someone is.',
        tmj: '主張：「科学者が頭のよさの遺伝子を見つけた」。ゲノムの研究では、頭のよさのような特徴は、それぞれ効果の小さい何千もの DNA のちがいと、教育や環境にむすびつく。人どうしの DNA は約99.9パーセント同じなので、1つの遺伝子が頭のよさを決めることはない。',
        refs: ['International Human Genome Sequencing Consortium, "Initial sequencing and analysis of the human genome", Nature 409 (2001)', 'S. Nurk et al., "The complete sequence of a human genome", Science 376 (2022)'] },
      ...RD(src('National Human Genome Research Institute, "June 2000 White House Event" (remarks announcing the first draft of the human genome)', '米国国立ヒトゲノム研究所「2000年6月のホワイトハウスの発表」（ヒトゲノムの下書きの完成を伝えた言葉。英語）', 'https://www.genome.gov/10001356/june-2000-white-house-event', 30,
          'What did the speakers promise the genome would do for medicine? Which promise has come true, and which has not yet?', '話した人たちは、ゲノムが医学に何をもたらすと約束したか。実現した約束と、まだの約束を1つずつあげる。'),
        src('International Human Genome Sequencing Consortium, "Initial sequencing and analysis of the human genome", Nature 409 (2001), the introduction and the list of key findings', '国際ヒトゲノム配列決定コンソーシアム「ヒトゲノムの最初の配列決定と分析」（ネイチャー、2001年）のはじめと主な発見の一覧（英語）', 'https://www.nature.com/articles/35057062', 20,
          'Choose three of the key findings and explain each in one plain sentence.', '主な発見から3つえらび、それぞれやさしい1文で説明する。'),
        src('Sergey Nurk et al., "The complete sequence of a human genome", Science 376 (2022), the abstract and introduction', 'セルゲイ・ナークほか「ヒトゲノムの完全な配列」（サイエンス、2022年）の要旨とはじめ（英語）', PMC(9186530), 12,
          'What was still missing from the genome in 2003, and why was it so hard to read?', '2003年のゲノムには、まだ何が欠けていたか。そこを読むのが、なぜむずかしかったか。'),
        tb('bio', '17.3', 'Whole-Genome Sequencing', '17-3-whole-genome-sequencing', 11, 'What is whole-genome sequencing, and how is it used in medicine?', '全ゲノム配列決定とは何か。医学でどう使われるか。'),
        tb('bio', '17.4', 'Applying Genomics', '17-4-applying-genomics', 8, 'What is pharmacogenomics? Give one example of how it can help a patient.', '薬理ゲノミクスとは何か。患者を助ける例を1つあげる。'),
        tb('bio', '17.5', 'Genomics and Proteomics', '17-5-genomics-and-proteomics', 7, 'Why is the proteome harder to study than the genome?', 'プロテオームがゲノムより調べにくいのはなぜか。'),
        qp('bio', 17, 'critical-thinking-questions', 15)),
      px: [['What is a gene?', 'A section of DNA that carries the instructions for making a protein (or another working molecule).', 'Genes are a small part of the 3 billion letters.'],
        ['If any two people share 99.9 percent of their DNA, why do the differences still matter?', '0.1 percent of 3 billion letters is about 3 million differences, enough to change disease risk and how people respond to medicines.', 'Small percentages of big numbers can be large.'],
        ['Reading a genome took 13 years in 2003 and about a day today. Name one thing this speed makes possible.', 'For example, quickly finding the cause of a newborn’s rare disease, or choosing a cancer drug from the tumor’s DNA.', 'Speed and low cost turned genome reading into a medical test.'],
        ['What is the difference between genomics and proteomics?', 'Genomics studies all of an organism’s DNA; proteomics studies all the proteins its cells actually make.', 'The same genome can make different proteins in different cells.'],
        ['A friend says, "We are 99.9 percent the same, so genes can’t explain any differences." Correct this kindly.', 'For example: "We do share most of our DNA, but the remaining 0.1 percent is still millions of letters, and some of them affect things like disease risk. Genes explain some differences, along with environment."', 'Correct the over-simple claim without going to the opposite extreme.'],
        ['Name one risk of storing many people’s genomes, and one protection.', 'Risk: misuse by insurers or employers, or data leaks. Protection: laws against genetic discrimination and strict privacy and security rules.', 'Genome data are personal and also say something about relatives.']],
      pxj: [['遺伝子とは何か。', 'タンパク質（やほかのはたらく分子）を作る指示をもつ、DNA の一部分。', '遺伝子は30億文字のほんの一部。'],
        ['どの2人も DNA の99.9パーセントが同じなら、ちがいが大事なのはなぜか。', '30億文字の0.1パーセントは約300万のちがいで、病気のなりやすさや薬の効き方を変えるのに十分だから。', '大きな数の小さな割合は、大きいことがある。'],
        ['ゲノムを読むのに、2003年は13年、今は約1日かかる。この速さでできるようになったことを1つあげる。', 'たとえば、新生児のめずらしい病気の原因をすぐ見つけること、腫瘍の DNA からがんの薬をえらぶこと。', '速くて安くなったので、ゲノムを読むことが医療の検査になった。'],
        ['ゲノミクスとプロテオミクスのちがいは何か。', 'ゲノミクスは生き物の DNA 全体を、プロテオミクスは細胞が実際に作るタンパク質全体を調べる。', '同じゲノムでも、細胞によって作るタンパク質がちがう。'],
        ['友だちが「99.9パーセント同じなんだから、遺伝子でちがいは説明できない」と言う。やさしく直す。', 'たとえば「たしかに DNA のほとんどは同じ。でも残りの0.1パーセントでも何百万文字もあって、病気のなりやすさなどにかかわるものもある。遺伝子は環境といっしょに、ちがいの一部を説明するよ」。', '単純すぎる主張を、反対のはしに行かずに直す。'],
        ['たくさんの人のゲノムを保管する危険を1つ、守り方を1つあげる。', '危険：保険会社や勤め先による悪用、データのもれ。守り方：遺伝子による差別を禁じる法律と、きびしいプライバシーと安全の決まり。', 'ゲノムのデータは個人のもので、家族のことも語ってしまう。']]
    },
    lbi4: {
      w: ['Bacteria store pieces of old viruses and use them to recognize and cut matching invaders; scientists borrowed this system.',
        'Editing an embryo changes every cell, including future eggs or sperm, so the change passes to generations who cannot consent.',
        'Most scientists accept editing a sick person’s own body cells, but not editing embryos to start a pregnancy.'],
      wj: ['細菌は昔のウイルスのかけらをしまっておき、それに合う侵入者を見つけて切る。科学者はこのしくみを借りた。',
        '受精卵を編集すると、のちの卵や精子をふくむすべての細胞が変わる。だから、同意できない未来の世代に変化が伝わる。',
        '病気の人自身のからだの細胞の編集は多くの科学者が認めるが、妊娠のための受精卵の編集は認めない。'],
      q: [['Why does CRISPR need a guide RNA?', 'The guide matches the target DNA, so the protein cuts at exactly that spot', ['It makes the cut slower', 'It colors the DNA for the microscope', 'It removes all viruses from the body'], 'The guide works like a search term: the Cas9 protein cuts where the guide finds its match.'],
        ['Sickle cell disease is caused by one wrong letter in a blood gene. Which CRISPR approach is most widely accepted?', 'Edit the patient’s own blood stem cells and give them back to the patient', ['Edit embryos so that no future child has the disease', 'Edit every baby’s DNA at birth', 'None, because CRISPR cannot cut human DNA'], 'Editing body (somatic) cells treats one person and is not inherited; that is where most scientists draw the line.']],
      qj: [['CRISPR に案内役の RNA（ガイド RNA）が要るのはなぜ？', 'ガイドがねらう DNA と合うので、タンパク質がちょうどその場所を切れるから', ['切るのをおそくするため', '顕微鏡のために DNA に色をつけるため', 'からだのウイルスをすべて取りのぞくため'], 'ガイドは検索のことばのようなもの。Cas9 というタンパク質は、ガイドが合う場所を切る。'],
        ['鎌状赤血球症は、血液の遺伝子の1文字のまちがいで起きます。いちばん広く認められている CRISPR の使い方は？', '患者自身の血液の幹細胞を編集し、患者にもどす', ['この病気の子が生まれないよう、受精卵を編集する', 'すべての赤ちゃんの DNA を生まれたときに編集する', 'CRISPR は人の DNA を切れないので使えない'], 'からだの細胞（体細胞）の編集は1人を治し、子に伝わらない。多くの科学者はここに線を引く。']],
      x: [['A start-up offers to edit embryos so that children will grow taller. Based on the CRISPR debate, what is the strongest objection?', 'It changes future generations for a non-medical trait, without their consent and with unknown risks', ['CRISPR cannot change DNA at all', 'Height has nothing to do with genes', 'Embryos have no DNA'], 'Heritable editing for enhancement adds the deepest worries: consent, safety and fairness.'],
        ['What did bacteria originally use the CRISPR system for?', 'Defending themselves against viruses', ['Digesting sugar', 'Moving toward light', 'Making vitamins for humans'], 'It is a bacterial immune system: stored pieces of viruses help it recognize and cut repeat attackers.']],
      xj: [['新しい会社が、子どもの背が高くなるよう受精卵を編集すると言います。CRISPR の議論から、いちばん強い反対の理由は？', '病気ではない特徴のために、同意なしに、わからない危険をおかして、未来の世代を変えること', ['CRISPR は DNA をまったく変えられない', '背の高さは遺伝子と関係ない', '受精卵には DNA がない'], '子に伝わる編集を能力を上げるために使うと、同意・安全・公平という、いちばん深い心配が重なる。'],
        ['細菌は、もともと CRISPR のしくみを何に使っていた？', 'ウイルスから身を守るため', ['糖を消化するため', '光の方へ動くため', '人のためにビタミンを作るため'], '細菌の免疫のしくみ。しまってあるウイルスのかけらで、またおそってくる相手を見つけて切る。']],
      f: { tr: 'Write a short opinion (5–6 sentences): should gene editing be allowed to prevent a serious inherited disease in an embryo? Give one reason for, one reason against, and your own view.',
        trj: '短い意見を書く（5〜6文）：重い遺伝の病気をふせぐために、受精卵の遺伝子編集を認めるべきか。賛成の理由を1つ、反対の理由を1つ、自分の考えを書く。',
        tm: 'For: it could free a family from a disease like Huntington’s for all future generations. Against: the edit would pass to people who never agreed to it, and mistakes could also be inherited. Also, embryo screening can often avoid passing on the disease without editing. My view: not yet. Editing the body cells of patients is enough for now, until safety is proven and there is wide public agreement.',
        tmj: '賛成：ハンチントン病のような病気から、家族を未来の世代まで解放できるかもしれない。反対：同意していない人にまで編集が伝わり、まちがいも受けつがれうる。また、受精卵の検査で、編集しなくても病気を伝えずにすむことが多い。わたしの考え：まだ早い。安全がたしかめられ、社会の広い合意ができるまでは、患者のからだの細胞の編集で十分だ。',
        refs: ['M. Jinek et al., "A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity", Science 337 (2012)', 'Jennifer Doudna and Samuel Sternberg, A Crack in Creation (2017)'] },
      ...RD(src('The Royal Swedish Academy of Sciences, "Genetic scissors: a tool for rewriting the code of life" (popular information, Nobel Prize in Chemistry 2020)', 'スウェーデン王立科学アカデミー「遺伝子のはさみ：生命のコードを書きかえる道具」（2020年ノーベル化学賞のやさしい解説。英語）', NOB + 'chemistry/2020/popular-information/', 17,
          'How did Charpentier’s discovery of tracrRNA help turn the bacterial system into a tool?', 'シャルパンティエの tracrRNA の発見は、細菌のしくみを道具に変えるのにどう役立ったか。'),
        src('Martin Jinek et al., "A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity", Science 337 (2012), the abstract, the opening paragraphs and the final paragraph', 'マーティン・ジネックほか「2つの RNA に導かれ、プログラムできる DNA 切断酵素」（サイエンス、2012年）の要旨、はじめ、最後の段落（英語）', PMC(6286148), 15,
          'In one sentence, what did the 2012 paper show the Cas9 protein can do? Which sentence hints at gene editing?', '2012年の論文は、Cas9 が何をできると示したか、1文で。遺伝子編集を予告している文はどれか。'),
        src('World Medical Association, Declaration of Helsinki: Ethical Principles for Medical Research Involving Human Participants', '世界医師会「ヘルシンキ宣言：人を対象とする医学研究の倫理の原則」（英語）', 'https://www.wma.net/policies-post/wma-declaration-of-helsinki/', 20,
          'Which two principles would the 2018 baby-editing experiment have broken? Quote the key words.', '2018年の赤ちゃんの編集の実験は、どの2つの原則を破ったか。かぎになることばを引く。'),
        tb('bio', '17.1', 'Biotechnology', '17-1-biotechnology', 27, 'What is genetic engineering? Give two uses of biotechnology in medicine.', '遺伝子工学とは何か。医療でのバイオテクノロジーの使い道を2つあげる。'),
        tb('bio', '15.1', 'The Genetic Code', '15-1-the-genetic-code', 12, 'How can one changed letter (a point mutation) change a protein?', '1文字の変化（点突然変異）で、タンパク質はどう変わりうるか。'),
        qp('bio', 17, 'review-questions', 15)),
      px: [['Explain CRISPR to a 12-year-old in three sentences.', 'For example: "Bacteria keep mug shots of viruses. A protein uses a mug shot to find and cut a matching virus. Scientists can give it any mug shot, so it cuts DNA exactly where they want."', 'A good analogy keeps the guide and the cut.'],
        ['What is the difference between editing somatic (body) cells and germline cells?', 'Somatic edits affect only the treated person; germline edits (eggs, sperm, embryos) pass to future children.', 'This difference is the center of the ethics debate.'],
        ['Why did scientists call the 2018 baby-editing experiment unnecessary as well as unsafe?', 'There were already safe ways to keep the father’s HIV from passing to the babies, so the risk served no medical need.', 'An experiment needs a real benefit that outweighs its risks.'],
        ['One changed letter causes sickle cell disease. What does this show about the genetic code?', 'Three letters (a codon) code for one amino acid, so one changed letter can change one amino acid and the protein’s shape.', 'In sickle cell, the changed protein makes red blood cells stiff and curved.'],
        ['Name one possible risk of CRISPR treatment.', 'Off-target cuts: the tool may cut a similar but wrong place in the DNA and harm another gene.', 'Safety testing looks for these unwanted cuts.'],
        ['Write one rule a country could adopt for human gene editing.', 'For example: allow editing of body cells for serious diseases after approved clinical trials, and ban heritable editing of embryos for pregnancy.', 'Good rules name what is allowed, what is not, and who checks.']],
      pxj: [['CRISPR を12歳の子に3文で説明する。', 'たとえば「細菌はウイルスの手配写真をもっている。タンパク質がその写真で合うウイルスを見つけて切る。科学者はどんな写真でもわたせるので、ねらった所の DNA を切れる」。', 'よいたとえは、案内役と切ることの2つを残す。'],
        ['からだの細胞（体細胞）の編集と、生殖細胞の編集のちがいは何か。', '体細胞の編集は治療した本人だけに効く。生殖細胞（卵・精子・受精卵）の編集は、未来の子どもに伝わる。', 'このちがいが倫理の議論の中心。'],
        ['2018年の赤ちゃんの編集が、危険なだけでなく「必要もなかった」と言われたのはなぜか。', '父親の HIV が赤ちゃんにうつるのをふせぐ安全な方法がすでにあり、その危険は医療の必要に役立たなかったから。', '実験には、危険を上回る本当の利益が要る。'],
        ['1文字の変化で鎌状赤血球症になる。これは遺伝暗号について何を示すか。', '3文字（コドン）が1つのアミノ酸を表すので、1文字の変化で1つのアミノ酸とタンパク質の形が変わりうる。', '鎌状赤血球症では、変わったタンパク質のせいで赤血球がかたく曲がる。'],
        ['CRISPR の治療の危険を1つあげる。', 'ねらいちがいの切断：似ているがちがう DNA の場所を切り、ほかの遺伝子をきずつけるかもしれない。', '安全の試験は、こうした望まない切断をさがす。'],
        ['国が人の遺伝子編集について作れる決まりを1つ書く。', 'たとえば、重い病気のための体細胞の編集は、認められた臨床試験のあとで許し、妊娠のための受精卵の編集は禁じる。', 'よい決まりは、何を許し、何を禁じ、だれが確かめるかを書く。']]
    },
    lbi5: {
      w: ['Galen taught that the liver turns food into new blood, which the body uses up like fuel.',
        'Harvey multiplied the blood pushed out per beat by the beats in an hour; the total was far more than food could ever make, so the blood must go around.',
        'Harvey tested an old authority with a measurement; checking a claim against numbers is the lesson.'],
      wj: ['ガレノスは、肝臓が食べ物から新しい血を作り、からだが燃料のように使い切ると教えた。',
        'ハーヴィーは、1回の拍動で出る血の量に1時間の拍動の数をかけた。食べ物から作れる量をはるかにこえたので、血はめぐっているはずだとした。',
        'ハーヴィーは、古い権威を測定でためした。主張を数で確かめることが教え。'],
      q: [['Why did the small valves in the veins support Harvey’s idea?', 'They let blood flow only toward the heart, which fits a one-way circle', ['They stopped all blood flow', 'They made new blood', 'They pushed blood away from the heart'], 'Harvey pressed on veins in the arm and showed that blood could not be pushed backward past the valves.'],
        ['Suppose a heart pushes out 70 ml per beat and beats 70 times a minute. About how much blood does it pump in one hour?', 'About 294 liters (70 × 70 × 60 = 294,000 ml)', ['About 5 liters', 'About 70 liters', 'About 4,900 liters'], 'This is Harvey’s method: amount per beat × beats. It is far more than a body could make from food in an hour.']],
      qj: [['静脈の小さな弁が、ハーヴィーの考えを支えたのはなぜ？', '血を心臓の方へだけ流すので、一方通行のめぐりに合うから', ['血の流れをすべて止めたから', '新しい血を作ったから', '血を心臓から遠ざけたから'], 'ハーヴィーは腕の静脈をおさえ、血を弁の向こうへ逆に押せないことを示した。'],
        ['心臓が1回に70ミリリットルを送り出し、1分に70回打つとします。1時間におよそどれだけの血を送る？', '約294リットル（70×70×60＝29万4000ミリリットル）', ['約5リットル', '約70リットル', '約4900リットル'], 'これがハーヴィーの方法：1回の量×回数。1時間に食べ物から作れる量をはるかにこえる。']],
      x: [['A blog says, "The body makes fresh blood all day from what you eat, so big meals mean more blood." Using Harvey’s reasoning, what is the best reply?', 'The heart moves far more blood each hour than food could make, so the same blood must circulate', ['Food turns into blood within minutes', 'Blood is made only by the heart', 'Eating more always means more blood'], 'Harvey’s calculation rules out the idea that blood is made fresh and used up as fast as it moves.'],
        ['In which direction do veins carry blood?', 'Toward the heart', ['Away from the heart', 'Only to the lungs', 'Only to the brain'], 'Arteries carry blood away from the heart; veins bring it back, helped by one-way valves.']],
      xj: [['あるブログに「からだは食べたものから一日じゅう新しい血を作る。だから、たくさん食べると血がふえる」とあります。ハーヴィーの考え方から、いちばんよい返事は？', '心臓は毎時間、食べ物から作れるよりずっと多くの血を動かす。だから同じ血がめぐっているはず', ['食べ物は数分で血になる', '血を作るのは心臓だけ', 'たくさん食べるといつも血がふえる'], 'ハーヴィーの計算は、血が流れる速さで作られては使い切られるという考えを打ち消す。'],
        ['静脈は、血をどちらへ運ぶ？', '心臓の方へ', ['心臓から遠くへ', '肺へだけ', '脳へだけ'], '動脈は血を心臓から送り出し、静脈は一方通行の弁に助けられて血をもどす。']],
      f: { tr: 'Estimate something with Harvey’s method: amount per event × number of events (for example, water used per hand wash × washes per year). Show your numbers and say what the result tells you.',
        trj: 'ハーヴィーの方法で何かを見積もる：1回の量×回数（たとえば、1回の手洗いの水×1年の回数）。数を書き、その結果から何がわかるか書く。',
        tm: 'One hand wash with the tap running uses about 1 liter. I wash about 8 times a day, so 1 × 8 × 365 ≈ 2,900 liters a year, about 15 full bathtubs. That is more than I imagined, so turning off the tap while using soap could save a lot.',
        tmj: '水を出しっぱなしの手洗い1回で約1リットル。1日に約8回洗うので、1×8×365≒2900リットル、浴そう約15はい分。思ったより多いので、せっけんの間に水を止めればかなり節約できる。',
        refs: ['William Harvey, Exercitatio Anatomica de Motu Cordis et Sanguinis in Animalibus (1628)'] },
      ...RD(src('William Harvey, On the Motion of the Heart and Blood in Animals (1628; trans. Robert Willis), chapters VIII and IX, in Harvard Classics vol. 38', 'ウィリアム・ハーヴィー『動物の心臓と血液の運動』（1628年）8章と9章（ハーバード・クラシックス38巻。英語）', HC38, 25,
          'Find Harvey’s calculation in chapter IX. Retell it with your own numbers.', '9章のハーヴィーの計算を見つけ、自分の数で言いなおす。'),
        src('William Harvey, On the Motion of the Heart and Blood in Animals, chapter XIII (the valves in the veins)', 'ウィリアム・ハーヴィー『動物の心臓と血液の運動』13章（静脈の弁。英語）', HC38, 17,
          'Describe Harvey’s experiment pressing on the veins of the arm. What did it prove?', '腕の静脈をおさえるハーヴィーの実験を説明する。何を証明したか。'),
        tb('bio', '40.1', 'Overview of the Circulatory System', '40-1-overview-of-the-circulatory-system', 10, 'How do open and closed circulatory systems differ? What are the two circuits in humans?', '開放血管系と閉鎖血管系は何がちがうか。人の2つの回路は何か。'),
        tb('ap', '19.1', 'Heart Anatomy, from the start to the end of "Chambers and Circulation through the Heart"', '19-1-heart-anatomy', 25, 'Trace one drop of blood from the right atrium all the way back to the right atrium.', '右心房から出て右心房にもどるまで、血の1てきのたどる道を書く。'),
        tb('bio', '40.4', 'Blood Flow and Blood Pressure Regulation', '40-4-blood-flow-and-blood-pressure-regulation', 11, 'Why does blood pressure fall as blood moves from arteries to capillaries to veins?', '血が動脈から毛細血管、静脈へと進むと、血圧が下がるのはなぜか。'),
        qp('ap', 19, 'review-questions', 15), qp('bio', 40, 'review-questions', 15)),
      px: [['Trace the path of blood: body → ? → lungs → ? → body.', 'Body → right atrium → right ventricle → lungs → left atrium → left ventricle → aorta → body.', 'Two circuits: to the lungs and to the body.'],
        ['What are the jobs of arteries, capillaries and veins?', 'Arteries carry blood away from the heart under high pressure; capillaries let oxygen and nutrients pass to cells; veins return blood to the heart.', 'Capillary walls are one cell thick, which allows exchange.'],
        ['Redo Harvey’s math: 60 ml × 72 beats × 60 minutes. Compare with a 60 kg person.', 'About 259 liters, or about 259 kg of blood an hour, over four times the person’s weight.', 'Even with careful low numbers, the conclusion holds.'],
        ['Why was it hard for doctors to question Galen for 1,400 years?', 'His books were treated as the authority, human dissection was rare, and disagreeing could harm a doctor’s career.', 'Authority can slow down testing.'],
        ['What do the heart’s valves do?', 'They open and close so blood flows in only one direction through the heart.', 'The "lub-dub" sound is the valves closing.'],
        ['Pick an old saying about health (for example, "going out with wet hair gives you a cold"). Write how you could test it with a count or a measurement.', 'For example: for a winter, record whether family members went out with wet hair and whether they caught a cold within three days, then compare the rates.', 'Turning a saying into a count is Harvey’s spirit.']],
      pxj: [['血の道をうめる：からだ → ？ → 肺 → ？ → からだ。', 'からだ → 右心房 → 右心室 → 肺 → 左心房 → 左心室 → 大動脈 → からだ。', '回路は2つ：肺へ行くものと、からだへ行くもの。'],
        ['動脈・毛細血管・静脈の役目は何か。', '動脈は高い圧で血を心臓から運ぶ。毛細血管は酸素と栄養を細胞へわたす。静脈は血を心臓へもどす。', '毛細血管のかべは細胞1つの厚さなので、やりとりができる。'],
        ['ハーヴィーの計算をやりなおす：60ミリリットル×72回×60分。体重60キロの人とくらべる。', '約259リットル、つまり1時間に約259キロの血で、体重の4倍以上。', 'ひかえめな数でも、結論は変わらない。'],
        ['医者たちが1400年もガレノスを疑いにくかったのはなぜか。', '彼の本が権威とされ、人の解剖はまれで、反対すると医者の仕事に害が出たかもしれないから。', '権威は、確かめることをおくらせることがある。'],
        ['心臓の弁は何をするか。', '開いたり閉じたりして、血が心臓の中を一方向にだけ流れるようにする。', '「ドックン」という音は、弁が閉じる音。'],
        ['健康についての古い言い伝えを1つえらぶ（たとえば「ぬれた髪で外に出ると風邪をひく」）。数や測定でどう確かめられるか書く。', 'たとえば、冬のあいだ、家族がぬれた髪で外に出たかと、3日以内に風邪をひいたかを記録し、割合をくらべる。', '言い伝えを数に変えるのが、ハーヴィーの精神。']]
    },
    lbi6: {
      w: ['A gunshot left an opening into his stomach that never fully closed.',
        'Food broke down even in a glass of stomach juice, so digestion is mostly chemistry done by acid and enzymes.',
        'If saying no could cost you your job, agreeing is not fully free; real consent includes the freedom to refuse.'],
      wj: ['銃の弾で、胃に通じる穴が開き、最後まで閉じなかった。',
        'コップに入れた胃液の中でも食べ物が分解されたので、消化はおもに酸と酵素による化学のはたらき。',
        'ことわると仕事を失うかもしれないなら、その同意は自由ではない。本当の同意には、ことわる自由がふくまれる。'],
      q: [['Why was Beaumont’s experiment with stomach juice in a glass so important?', 'It showed the juice could digest meat outside the body, so digestion is mainly chemistry', ['It proved the stomach grinds food like a mill', 'It showed that food never changes', 'It showed that the heart digests food'], 'If juice alone works in a glass, the grinding of stomach muscles cannot be the main cause.'],
        ['A company pays its workers to join a study run by their own manager. Which change best protects real consent?', 'Have an independent person invite them and promise that saying no will not affect their jobs', ['Raise the payment so everyone joins', 'Make joining part of the job', 'Keep the study’s purpose secret'], 'Pressure from a boss can make "yes" less free; independence and no penalty for refusing protect the choice.']],
      qj: [['コップの中の胃液を使ったボーモントの実験が、とても大事だったのはなぜ？', '胃液がからだの外でも肉を消化できると示し、消化がおもに化学のはたらきだとわかったから', ['胃が石うすのように食べ物をすりつぶすと証明したから', '食べ物は変わらないと示したから', '心臓が食べ物を消化すると示したから'], '胃液だけでコップの中で消化が進むなら、胃の筋肉のすりつぶしがおもな原因ではありえない。'],
        ['ある会社が、上司が行う研究に参加する社員にお金を払います。本当の同意をいちばん守る変え方は？', '関係のない人が参加をよびかけ、ことわっても仕事に影響しないと約束する', ['全員が参加するよう、お金をふやす', '参加を仕事の一部にする', '研究の目的をひみつにする'], '上司からの圧力があると「はい」は自由でなくなる。独立した立場と、ことわっても不利にならないことが、選択を守る。']],
      x: [['A drink is advertised as helping "your stomach grind food better". Using Beaumont’s findings, what is wrong with this idea?', 'Digestion in the stomach is mostly chemical breakdown by acid and enzymes, not grinding', ['The stomach never touches food', 'Digestion happens in the heart', 'Stomach juice cannot break down meat'], 'Beaumont showed stomach juice digests food even in a glass, without any grinding.'],
        ['Which part of stomach juice helps break down protein and kills many germs?', 'Hydrochloric acid, which also turns on the enzyme pepsin', ['Bile from the liver', 'Saliva', 'Insulin'], 'Stomach acid activates pepsin, which splits proteins, and its strength kills many microbes in food.']],
      xj: [['ある飲み物が「胃が食べ物をよりよくすりつぶすのを助ける」と宣伝されています。ボーモントの発見から、この考えの何がまちがい？', '胃の消化は、すりつぶしではなく、おもに酸と酵素による化学の分解', ['胃は食べ物にふれない', '消化は心臓で起きる', '胃液は肉を分解できない'], 'ボーモントは、すりつぶさなくても、コップの中の胃液が食べ物を消化すると示した。'],
        ['胃液のどの成分が、タンパク質の分解を助け、多くの病原体を殺す？', '塩酸。酵素のペプシンをはたらかせもする', ['肝臓からの胆汁', 'だ液', 'インスリン'], '胃酸はペプシンをはたらかせてタンパク質を分け、その強さで食べ物の中の多くの微生物を殺す。']],
      f: { tr: 'Follow one meal: write what you ate and, in a 4-line timeline, where each part (carbohydrate, protein, fat, fiber) is mainly broken down or used.',
        trj: '1回の食事を追う：何を食べたかを書き、4行の時間の流れで、それぞれ（炭水化物・タンパク質・脂肪・食物繊維）がおもにどこで分解され、使われるかを書く。',
        tm: 'Lunch: rice, chicken and a salad with oil. Mouth: saliva starts breaking down the rice starch. Stomach (1–3 hours): acid and pepsin begin on the chicken protein. Small intestine (3–6 hours): enzymes from the pancreas and bile finish the carbohydrate, protein and fat, and nutrients are absorbed. Large intestine: fiber from the salad feeds gut microbes.',
        tmj: '昼ごはん：ごはん、とり肉、油をかけたサラダ。口：だ液がごはんのでんぷんの分解を始める。胃（1〜3時間）：酸とペプシンがとり肉のタンパク質にとりかかる。小腸（3〜6時間）：すい臓の酵素と胆汁が炭水化物・タンパク質・脂肪の分解を終え、栄養が吸収される。大腸：サラダの食物繊維が腸内細菌のえさになる。',
        refs: ['William Beaumont, Experiments and Observations on the Gastric Juice, and the Physiology of Digestion (1833)'] },
      ...RD(src('William Beaumont, Experiments and Observations on the Gastric Juice, and the Physiology of Digestion (1833), the Introduction (pp. 9–29)', 'ウィリアム・ボーモント『胃液と消化の生理学の実験と観察』（1833年）の序（9〜29ページ。英語）', 'https://archive.org/details/b33280356', 40,
          'How does Beaumont describe St. Martin’s wound and recovery? Find one sentence that shows how he saw his patient.', 'ボーモントは、サン＝マルタンの傷と回復をどう書いているか。患者をどう見ていたかがわかる文を1つ見つける。'),
        src('William Beaumont, Experiments and Observations on the Gastric Juice (1833), the first series of experiments (pp. 125–131)', 'ウィリアム・ボーモント『胃液と消化の生理学の実験と観察』（1833年）の最初の実験のまとまり（125〜131ページ。英語）', 'https://archive.org/details/b33280356', 15,
          'Choose one experiment. What did he put in, how long did he wait, and what did he see?', '実験を1つえらぶ。何を入れ、どれだけ待ち、何を見たか。'),
        tb('ap', '23.4', 'The Stomach', '23-4-the-stomach', 19, 'Which stomach cells make acid and pepsinogen? Why does the stomach not digest itself?', '酸とペプシノーゲンを作るのは、胃のどの細胞か。胃が自分を消化しないのはなぜか。'),
        tb('ap', '23.7', 'Chemical Digestion and Absorption: A Closer Look', '23-7-chemical-digestion-and-absorption-a-closer-look', 20, 'Where are carbohydrates, proteins and fats each mainly digested, and by which enzymes?', '炭水化物・タンパク質・脂肪は、それぞれおもにどこで、どの酵素で消化されるか。'),
        qp('ap', 23, 'review-questions', 15), qp('ap', 23, 'critical-thinking-questions', 15)),
      px: [['Mechanical vs chemical digestion: give one example of each.', 'Mechanical: chewing or the churning of the stomach. Chemical: pepsin breaking proteins, or amylase in saliva breaking starch.', 'Both work together; Beaumont showed the chemical part does most of the breaking down.'],
        ['Why does the stomach lining not digest itself?', 'A thick layer of mucus with bicarbonate protects it, and the lining cells are replaced every few days.', 'When this protection fails, ulcers can form.'],
        ['What did Beaumont do with the silk string, and what did it let him measure?', 'He tied food to it, put it into the stomach through the hole, and pulled it out at intervals to see how long different foods took to digest.', 'Timing is a measurement; it turned observation into data.'],
        ['Which organ absorbs most nutrients, and what helps it?', 'The small intestine; its folds, villi and microvilli give it a huge surface area.', 'Surface area is the key to absorption.'],
        ['St. Martin was poor and worked for Beaumont. Write two questions an ethics committee would ask today.', 'For example: "Was he free to refuse without losing his job?" and "Was he told the risks and allowed to stop at any time?"', 'Voluntariness and information are the core.'],
        ['A pill claims to "remove stomach acid so you never get indigestion". Name one job of acid the pill would stop.', 'Acid kills many germs in food and turns on pepsin for protein digestion; removing it could weaken both.', 'A body part usually has more than one job.']],
      pxj: [['機械的な消化と化学的な消化の例を1つずつあげる。', '機械的：かむこと、胃がかきまぜること。化学的：ペプシンがタンパク質を分けること、だ液のアミラーゼがでんぷんを分けること。', '両方がいっしょにはたらく。分解の多くは化学の部分だとボーモントは示した。'],
        ['胃のかべが自分を消化しないのはなぜか。', '炭酸水素をふくむ厚い粘液の層が守り、かべの細胞も数日ごとに入れかわるから。', 'この守りがくずれると、かいようができることがある。'],
        ['ボーモントは絹の糸で何をしたか。それで何を測れたか。', '食べ物を糸に結んで穴から胃に入れ、時間をおいて引き出し、食べ物ごとに消化にかかる時間を見た。', '時間は測定。観察をデータに変えた。'],
        ['栄養の多くを吸収するのはどの臓器か。何がそれを助けるか。', '小腸。ひだ、じゅう毛、微じゅう毛が、とても広い表面を作る。', '吸収のかぎは表面の広さ。'],
        ['サン＝マルタンは貧しく、ボーモントのもとで働いていた。今の倫理委員会がたずねそうな問いを2つ書く。', 'たとえば「仕事を失わずにことわる自由があったか」「危険を知らされ、いつでもやめられたか」。', '自発性と情報が中心。'],
        ['ある薬が「胃酸をなくすので、胃もたれしない」と言う。この薬が止めてしまう酸の仕事を1つあげる。', '酸は食べ物の多くの病原体を殺し、ペプシンをはたらかせてタンパク質を消化する。なくすと両方が弱まりうる。', 'からだの部分には、たいてい仕事が1つより多くある。']]
    },
    lbi7: {
      w: ['The 2016 recount found about 38 trillion bacteria and about 30 trillion human cells, roughly one to one.',
        'Healthy microbes from a donor rebuild the gut community, which crowds out C. diff; in studies this cured most patients.',
        'Microbiome science is young, so a yogurt that "fixes your mood in a week" is a big claim without strong evidence; fiber is the reliable base.'],
      wj: ['2016年の数え直しでは、細菌が約38兆、人の細胞が約30兆で、だいたい1対1だった。',
        '健康な人の微生物が腸の仲間を作り直し、C. diff をおしのける。研究では、多くの患者がこれで治った。',
        '腸内細菌の科学はまだ若いので、「1週間で気分が直るヨーグルト」は強い証拠のない大きな主張。たしかな基本は食物繊維。'],
      q: [['Why can taking antibiotics make a C. diff infection more likely?', 'They kill many helpful gut bacteria, leaving room for C. diff to grow', ['They feed C. diff directly', 'They make stomach acid stronger', 'They turn human cells into bacteria'], 'A healthy microbiome crowds out harmful microbes; wiping it out removes that protection.'],
        ['Kai wants to support his gut microbes on a student budget. Which plan fits the evidence best?', 'Eat more beans, vegetables and whole grains for fiber', ['Buy an expensive probiotic pill every day', 'Avoid all bacteria in food', 'Take antibiotics just in case'], 'Fiber feeds many helpful microbes; the evidence for most probiotic products in healthy people is still weak.']],
      qj: [['抗生物質を飲むと、C. diff の感染が起きやすくなることがあるのはなぜ？', '役に立つ腸の細菌を多く殺し、C. diff がふえる場所を空けてしまうから', ['C. diff に直接えさをあたえるから', '胃酸を強くするから', '人の細胞を細菌に変えるから'], '健康な腸内細菌は、害のある微生物をおしのける。それを消すと、その守りがなくなる。'],
        ['カイは、お金をかけずに腸の微生物を助けたいと思っています。証拠にいちばん合う計画は？', '豆・野菜・全粒の穀物をふやし、食物繊維をとる', ['高いプロバイオティクスの錠剤を毎日買う', '食べ物の細菌をすべてさける', '念のため抗生物質を飲む'], '食物繊維は多くの役に立つ微生物のえさになる。健康な人へのプロバイオティクスの製品の多くは、まだ証拠が弱い。']],
      x: [['A headline says, "You are only 10 percent human!" Using the 2016 recount, what is the best correction?', 'Bacteria and human cells are roughly equal in number, about one to one', ['There are no bacteria in us', 'Bacteria outnumber us 1,000 to 1', 'Human cells outnumber bacteria 100 to 1'], 'The old 10-to-1 figure came from a rough guess; careful counting gives about 1 to 1.'],
        ['Where in the body do most of our bacteria live?', 'In the large intestine (colon)', ['In the blood', 'In the brain', 'In the lungs'], 'The colon holds by far the most bacteria; other places have much fewer.']],
      xj: [['見出しに「あなたは10パーセントしか人間ではない！」とあります。2016年の数え直しから、いちばんよい直し方は？', '細菌と人の細胞の数は、だいたい同じで、約1対1', ['からだに細菌はいない', '細菌は人の1000倍いる', '人の細胞は細菌の100倍ある'], '古い「10対1」は大まかな見積もりから来た。ていねいに数えると約1対1。'],
        ['からだの細菌の多くは、どこにすんでいる？', '大腸', ['血液', '脳', '肺'], '細菌がとびぬけて多いのは大腸。ほかの場所はずっと少ない。']],
      f: { tr: 'Find an ad for a probiotic or "gut health" product. Write three sentences: what it claims, what kind of study would be needed to support the claim, and what you can say from this lecture.',
        trj: 'プロバイオティクスか「腸活」の製品の広告を1つさがす。3文で書く：何と言っているか、それを支えるにはどんな研究が要るか、この講から何が言えるか。',
        tm: 'The ad says one drink a day "boosts immunity". To support this, a randomized trial would need to compare similar people who drink it with people who drink a look-alike without the bacteria, and count actual illnesses. From this lecture, gut microbes do help train the immune system, but the science of single products is young, and fiber from ordinary foods is the reliable base.',
        tmj: '広告は1日1本で「免疫が上がる」と言う。これを支えるには、飲む人と、細菌の入っていない見た目が同じ飲み物を飲む似た人を無作為に分け、実際の病気の数をくらべる試験が要る。この講からは、腸の微生物は免疫をきたえるのを助けるが、1つの製品の科学はまだ若く、ふだんの食べ物の食物繊維がたしかな基本だと言える。',
        refs: ['R. Sender, S. Fuchs and R. Milo, "Revised Estimates for the Number of Human and Bacteria Cells in the Body", PLoS Biology 14 (2016)', 'Élie Metchnikoff, The Prolongation of Life: Optimistic Studies (1907)'] },
      ...RD(src('Ron Sender, Shai Fuchs and Ron Milo, "Revised Estimates for the Number of Human and Bacteria Cells in the Body", PLoS Biology 14 (2016), the introduction and the section "The Ratio of Bacteria to Human Cells"', 'ロン・センダー、シャイ・フックス、ロン・ミロ「からだの人の細胞と細菌の数の見直し」（PLoS Biology、2016年）のはじめと「細菌と人の細胞の比」の節（英語）', PMC(4991899), 25,
          'Where did the old "10 to 1" claim come from, and what was wrong with it?', '古い「10対1」の主張はどこから来たか。何がまちがっていたか。'),
        src('Élie Metchnikoff, The Prolongation of Life: Optimistic Studies (1907; trans. P. Chalmers Mitchell), Part IV, chapter V "Lactic Acid as Inhibiting Intestinal Putrefaction", the first half', 'エリー・メチニコフ『長寿の研究』（1907年）4部5章「乳酸は腸の腐敗をおさえる」の前半（英語）', 'https://www.gutenberg.org/ebooks/51521', 25,
          'Metchnikoff thought soured milk could lengthen life. What was his reasoning, and how does today’s evidence compare?', 'メチニコフは、発酵させた乳で寿命がのびると考えた。その理由は何か。今の証拠とくらべるとどうか。'),
        tb('mic', '4.1', 'Prokaryote Habitats, Relationships, and Microbiomes', '4-1-prokaryote-habitats-relationships-and-microbiomes', 27, 'What is a microbiome? Give one example each of mutualism and commensalism.', 'マイクロバイオームとは何か。相利共生と片利共生の例を1つずつあげる。'),
        tb('mic', '24.1', 'Anatomy and Normal Microbiota of the Digestive System', '24-1-anatomy-and-normal-microbiota-of-the-digestive-system', 14, 'What does the normal gut microbiota do for us?', 'ふだんの腸内細菌は、わたしたちに何をしてくれるか。'),
        qp('mic', 24, 'critical-thinking', 15), qp('mic', 4, 'short-answer', 10)),
      px: [['Name three things gut microbes do for us.', 'They break down fiber we cannot digest, make some vitamins (such as vitamin K), and help train the immune system; they also crowd out harmful microbes.', 'Any three of these are correct.'],
        ['What is the difference between a probiotic and a prebiotic?', 'A probiotic is live microbes you eat; a prebiotic is food, such as fiber, that feeds the microbes already living in you.', 'Prebiotics are found in ordinary foods like onions, beans and oats.'],
        ['Why was the old "10 to 1" estimate wrong?', 'It came from a rough 1970s calculation that applied the colon’s high bacteria density to the whole gut and used too few human cells.', 'Careful re-counting changes famous numbers.'],
        ['Explain in two sentences how a stool transplant can cure C. diff.', 'Healthy microbes from a donor are put into the patient’s gut. They rebuild a normal community that competes with C. diff and keeps it from coming back.', 'It works by restoring an ecosystem, not by killing the germ directly.'],
        ['A study finds that people with depression have different gut bacteria. Why can we not yet say the bacteria cause depression?', 'It is a correlation: depression or diet or medicines could change the bacteria, or a third factor could affect both.', 'Direction and confounders must be tested.'],
        ['Plan one day of cheap meals with plenty of fiber. Name four foods.', 'For example: oatmeal with banana, a lentil or bean soup, brown rice with vegetables, and an apple.', 'Adults are often advised to eat about 25–30 grams of fiber a day.']],
      pxj: [['腸の微生物がしてくれることを3つあげる。', '人が消化できない食物繊維を分解する、いくつかのビタミン（ビタミンKなど）を作る、免疫をきたえる。害のある微生物をおしのけもする。', 'このうちどの3つでも正しい。'],
        ['プロバイオティクスとプレバイオティクスのちがいは何か。', 'プロバイオティクスは食べる生きた微生物。プレバイオティクスは、すでにからだにいる微生物のえさになる食べ物（食物繊維など）。', 'プレバイオティクスは、玉ねぎ・豆・オートミールなどふつうの食べ物にある。'],
        ['古い「10対1」の見積もりがまちがっていたのはなぜか。', '1970年代の大まかな計算で、大腸の細菌の多さを腸全体に当てはめ、人の細胞を少なく数えていたから。', 'ていねいに数え直すと、有名な数も変わる。'],
        ['便の移植で C. diff が治るしくみを2文で説明する。', '健康な人の微生物を患者の腸に入れる。それがふつうの仲間を作り直し、C. diff と競って、もどってこないようにする。', '病原体を直接殺すのではなく、生き物のつながりを取りもどしてはたらく。'],
        ['うつの人は腸の細菌がちがうという研究がある。細菌がうつの原因だとまだ言えないのはなぜか。', '相関だから。うつや食事や薬が細菌を変えたのかもしれないし、べつの要因が両方に影響したのかもしれない。', '向きと交絡を確かめる必要がある。'],
        ['食物繊維の多い安い食事を1日分考える。食べ物を4つあげる。', 'たとえば、バナナ入りのオートミール、レンズ豆か豆のスープ、野菜をそえた玄米、りんご。', '大人は1日に約25〜30グラムの食物繊維がすすめられることが多い。']]
    },
    lbi8: {
      w: ['The back part of the hippocampus was larger, and it was larger in drivers who had worked longer.',
        'Scanning trainees before and after training showed the change came after the learning, so the learning caused it.',
        'Because the brain changes with practice, finding the way yourself sometimes keeps building the skill.'],
      wj: ['海馬の後ろの部分が大きく、長く働いた運転手ほど大きかった。',
        '見習いを訓練の前とあとで調べると、変化は学んだあとに起きていた。だから学びが変化を生んだ。',
        '脳は練習で変わるので、ときどき自分で道をさがすと、その力が育ち続ける。'],
      q: [['Why was the first taxi study alone not enough to show that learning changed the brain?', 'People with a larger hippocampus might have chosen taxi work, so cause and effect were unclear', ['The scanner was broken', 'The drivers had no hippocampus', 'The study only included women'], 'A one-time comparison shows a link; following people over time shows which came first.'],
        ['Mina practices the piano for two hours a day for a year. Based on research on neuroplasticity, what is the most likely result?', 'Brain areas used for her finger movements and hearing may change with the practice', ['Her brain will shrink everywhere', 'Nothing in her brain can change after age 20', 'She will forget everything else'], 'The brain regions we use heavily can change in size and connections; this is neuroplasticity.']],
      qj: [['最初のタクシーの研究だけでは、学びが脳を変えたと示せなかったのはなぜ？', 'もともと海馬が大きい人がタクシーの仕事をえらんだのかもしれず、原因と結果がはっきりしなかったから', ['スキャナーがこわれていたから', '運転手に海馬がなかったから', '女性だけを調べたから'], '一度のくらべでわかるのは関係だけ。時間を追って調べると、どちらが先かがわかる。'],
        ['ミナは1年間、毎日2時間ピアノを練習します。神経可塑性の研究からすると、いちばんありそうな結果は？', '指の動きと聞くことに使う脳の場所が、練習に合わせて変わるかもしれない', ['脳がどこも小さくなる', '20歳をすぎると脳は何も変わらない', 'ほかのことをすべて忘れる'], 'よく使う脳の場所は、大きさやつながりが変わりうる。これが神経可塑性。']],
      x: [['People who use a brain-training app score higher on memory tests. Which study design would best show whether the app caused this?', 'Randomly assign people to use the app or not, and test both groups before and after', ['Ask app users whether they feel smarter', 'Compare only the app’s best users', 'Count how many people downloaded it'], 'Like Maguire’s follow-up, you need a before-and-after comparison with a fair control group.'],
        ['Which part of the brain is closely linked to memory and finding your way?', 'The hippocampus', ['The cerebellum', 'The spinal cord', 'The skull'], 'The hippocampus helps form new memories and maps of space.']],
      xj: [['脳トレのアプリを使う人は、記憶のテストの点が高いそうです。アプリが原因かどうかをいちばんよく示せる研究の形は？', '人を無作為に「使う組」と「使わない組」に分け、両方を前とあとでテストする', ['使っている人に、かしこくなった気がするかたずねる', 'いちばん使っている人だけをくらべる', 'ダウンロードした人の数を数える'], 'マグワイアの追跡のように、公平なくらべる組をおいて、前とあとをくらべる必要がある。'],
        ['記憶と道を見つけることに深くかかわる脳の部分は？', '海馬', ['小脳', 'せきずい', '頭がい骨'], '海馬は、新しい記憶と空間の地図を作るのを助ける。']],
      f: { tr: 'Choose a skill you want to improve. Write a 4-week practice plan: how often, how long, and how you will measure progress. Use the idea of neuroplasticity.',
        trj: 'のばしたい力を1つえらぶ。4週間の練習の計画を書く：どれくらいの回数で、何分、進み具合をどう測るか。神経可塑性の考えを使う。',
        tm: 'Skill: typing in Korean. Plan: 15 minutes a day, six days a week, using a typing app, always at the same time after dinner. Measure: words per minute and errors on the same 1-minute test every Sunday. The brain changes with repeated, focused practice, so short daily sessions should work better than one long weekly one.',
        tmj: '力：韓国語のタイピング。計画：週6日、毎日15分、タイピングのアプリで、いつも夕食後の同じ時間に。測り方：毎週日曜に同じ1分のテストで、1分あたりの語数とまちがいの数。脳はくり返し集中した練習で変わるので、週1回の長い練習より、毎日の短い練習がよいはず。',
        refs: ['E. A. Maguire et al., "Navigation-related structural change in the hippocampi of taxi drivers", PNAS 97 (2000)', 'K. Woollett and E. A. Maguire, "Acquiring “the Knowledge” of London’s layout drives structural brain changes", Current Biology 21 (2011)'] },
      ...RD(src('Eleanor Maguire et al., "Navigation-related structural change in the hippocampi of taxi drivers", PNAS 97 (2000)', 'エレノア・マグワイアほか「タクシー運転手の海馬に見られる、道さがしにかかわる構造の変化」（PNAS、2000年。英語）', PMC(18253), 25,
          'What did the scans show about the front and the back of the hippocampus? Why does the "years of driving" result matter?', 'スキャンは、海馬の前と後ろについて何を示したか。「運転の年数」の結果が大事なのはなぜか。'),
        src('Katherine Woollett and Eleanor Maguire, "Acquiring “the Knowledge” of London’s layout drives structural brain changes", Current Biology 21 (2011)', 'キャサリン・ウーレットとエレノア・マグワイア「ロンドンの地図の『ナレッジ』を身につけると脳の構造が変わる」（カレント・バイオロジー、2011年。英語）', PMC(3268356), 22,
          'How did trainees who qualified differ from those who did not, and from the control group?', '合格した見習いは、合格しなかった人や、くらべる組の人と、どうちがったか。'),
        tb('psy', '8.2', 'Parts of the Brain Involved with Memory', '8-2-parts-of-the-brain-involved-with-memory', 12, 'What do the hippocampus, amygdala and cerebellum each do for memory?', '海馬・へんとう体・小脳は、記憶でそれぞれ何をするか。'),
        tb('psy', '3.4', 'The Brain and Spinal Cord', '3-4-the-brain-and-spinal-cord', 31, 'What is neuroplasticity? Name the four lobes of the brain and one job of each.', '神経可塑性とは何か。脳の4つの葉と、それぞれの仕事を1つあげる。'),
        qp('psy', 8, 'critical-thinking-questions', 15), qp('psy', 3, 'critical-thinking-questions', 15)),
      px: [['Define neuroplasticity in one sentence.', 'Neuroplasticity is the brain’s ability to change its structure and connections in response to experience and practice.', 'It continues in adults, not only in children.'],
        ['What is the difference between a cross-sectional and a longitudinal study? Which design did the 2011 study use?', 'A cross-sectional study compares groups at one time; a longitudinal study follows the same people over time. The 2011 study was longitudinal.', 'Following people over time helps show what came first.'],
        ['The drivers were a little worse at some other memory tasks. What might this suggest?', 'Brain changes may involve trade-offs: growth in one area for one skill may come with small costs elsewhere.', 'Gains are not free; the brain has limits.'],
        ['What happened to activity in the hippocampus when people followed GPS directions, according to the 2017 study?', 'It was less active than when people planned their own routes.', 'Letting a device do the planning uses the brain’s navigation system less.'],
        ['What role does the amygdala play in memory?', 'It helps strengthen memories of emotional events, especially frightening ones.', 'This is why emotional moments are often remembered clearly.'],
        ['Design a fair study of whether learning a new language changes the brain.', 'Scan adult beginners before and after a year of language study, and scan a similar group who do not study, then compare the changes.', 'Before-and-after with a control group, like the taxi trainees.']],
      pxj: [['神経可塑性を1文で定義する。', '神経可塑性とは、経験や練習に応じて、脳が構造やつながりを変える力のこと。', '子どもだけでなく、大人でも続く。'],
        ['横断研究と縦断研究のちがいは何か。2011年の研究はどちらか。', '横断研究はある一時点で組をくらべる。縦断研究は同じ人を時間を追って調べる。2011年の研究は縦断研究。', '時間を追うと、どちらが先かがわかりやすい。'],
        ['運転手は、ほかの記憶のテストで少し点が低かった。これは何を示しているかもしれないか。', '脳の変化にはかね合いがあるかもしれない。ある力のためにある場所が育つと、ほかで小さな損があるかもしれない。', 'のびるのはただではない。脳には限りがある。'],
        ['2017年の研究では、GPS の指示に従ったとき、海馬のはたらきはどうなったか。', '自分で道を考えたときより、はたらきが弱かった。', '機械に計画をまかせると、脳の道さがしのしくみを使わなくなる。'],
        ['へんとう体は、記憶でどんな役目をするか。', '感情の強いできごと、とくにこわいできごとの記憶を強める。', 'だから、感情が動いた場面はよく覚えている。'],
        ['新しいことばを学ぶと脳が変わるかを調べる、公平な研究を考える。', '大人の初心者を1年の語学の前とあとでスキャンし、勉強しない似た組もスキャンして、変化をくらべる。', 'タクシーの見習いと同じ、くらべる組をおいた前とあと。']]
    },
    lbi9: {
      w: ['Milkmaids who had caught cowpox rarely caught smallpox, a pattern country people had noticed.',
        'Vaccine comes from vacca, Latin for cow, because the first vaccine used cowpox.',
        'A vaccine gives the immune system a safe preview, so its memory cells respond fast when the real germ arrives.'],
      wj: ['牛痘にかかった乳しぼりの女性は、天然痘にほとんどかからなかった。いなかの人たちが気づいていたことだった。',
        '最初のワクチンは牛痘を使ったので、ワクチンということばはラテン語の牛（vacca）から来た。',
        'ワクチンは免疫に安全な「予告」を見せる。だから本物の病原体が来ると、記憶の細胞がすばやく反応する。'],
      q: [['Why did Jenner expose James Phipps to smallpox after giving him cowpox?', 'To test whether the cowpox had really made him immune', ['To cure his cowpox', 'To make a second vaccine', 'Because smallpox was harmless'], 'The challenge tested the prediction, although giving a child smallpox would never be allowed today.'],
        ['There is a measles outbreak in Jun’s town, and he was vaccinated as a child. Which explanation fits how he is protected?', 'Memory cells made after the vaccine quickly recognize measles and make antibodies before he gets sick', ['The vaccine left live measles in him that fights the new virus', 'Vaccines work only on the day they are given', 'His blood has no white cells'], 'Immune memory lets the body meet a second encounter faster and more strongly.']],
      qj: [['ジェンナーが、牛痘をうつしたあとのジェームズ・フィップスを天然痘にさらしたのはなぜ？', '牛痘で本当に免疫ができたかをためすため', ['牛痘を治すため', '2つめのワクチンを作るため', '天然痘は害がなかったから'], 'この試しで予測を確かめた。ただし子どもを天然痘にさらすことは、今は決して許されない。'],
        ['ジュンの町ではしかがはやっています。ジュンは子どものころに予防接種を受けました。守られるしくみの説明に合うのは？', 'ワクチンのあとにできた記憶の細胞が、はしかをすぐに見分け、病気になる前に抗体を作る', ['ワクチンで残った生きたはしかが、新しいウイルスと戦う', 'ワクチンは打った日しか効かない', '血液に白血球がない'], '免疫の記憶があると、2回めの出会いに、より速く強く応じられる。']],
      x: [['Why could smallpox be wiped out completely, unlike the flu?', 'It infected only humans and the vaccine gave long-lasting protection, so vaccinating around every case stopped its spread', ['It caused no symptoms', 'It changed every year', 'Animals carried it everywhere'], 'With no animal hiding place and a stable virus, finding cases and vaccinating their contacts could break every chain of infection.'],
        ['What is the main job of memory B and T cells after an infection or a vaccine?', 'To recognize the same germ quickly next time and start a fast, strong response', ['To build new blood vessels', 'To digest food', 'To carry oxygen'], 'Memory cells are why a second infection is usually milder or never happens.']],
      xj: [['インフルエンザとちがい、天然痘を完全になくせたのはなぜ？', '人にしかうつらず、ワクチンの効きめが長く続いたので、患者のまわりに接種すれば広がりを止められたから', ['症状が出なかったから', '毎年変わったから', '動物がどこにでも運んだから'], '動物にかくれる場所がなく、ウイルスも変わりにくかったので、患者を見つけてまわりに接種すれば、感染のつながりを断てた。'],
        ['感染やワクチンのあと、記憶B細胞と記憶T細胞のおもな仕事は？', '次に同じ病原体が来たとき、すぐ見分けて、速く強い反応を始めること', ['新しい血管を作ること', '食べ物を消化すること', '酸素を運ぶこと'], '記憶の細胞があるから、2回めの感染はふつう軽くすむか、起きない。']],
      f: { tr: 'Write a short, friendly explanation (5–6 sentences) for a worried relative of how vaccines work, using the cowpox story.',
        trj: '心配している家族に、ワクチンのしくみを、牛痘の話を使って、やさしく短く説明する（5〜6文）。',
        tm: 'Long ago, people noticed that milkmaids who caught mild cowpox did not get deadly smallpox. In 1796 a doctor, Jenner, tested this and found it was true. The body’s defense system learns from the mild version and remembers it. A vaccine does the same thing in a safe, controlled way: it shows your body a harmless piece or weak form of a germ. Then, if the real germ comes, your body is ready and fights it off quickly. Thanks to this, smallpox has been gone from the world since 1980.',
        tmj: 'むかし、軽い牛痘にかかった乳しぼりの女性は、命にかかわる天然痘にならないと気づかれていたの。1796年にジェンナーという医者がためして、本当だとわかった。からだを守るしくみは、軽い病気から学んで覚えるんだ。ワクチンは同じことを安全に、きちんと管理してするもので、病原体の無害なかけらや弱い形をからだに見せる。すると本物が来たとき、からだは準備ができていて、すぐに追いはらえる。そのおかげで、天然痘は1980年から世界から消えているよ。',
        refs: ['Edward Jenner, An Inquiry into the Causes and Effects of the Variolae Vaccinae (1798)'] },
      ...RD(src('Edward Jenner, An Inquiry into the Causes and Effects of the Variolae Vaccinae, or Cow-Pox (1798), from the opening to Case XVII, in Harvard Classics vol. 38', 'エドワード・ジェンナー『牛痘の原因と効果の研究』（1798年）のはじめから「症例17」まで（ハーバード・クラシックス38巻。英語）', HC38, 42,
          'How did Jenner collect his evidence before 1796? What kind of evidence was it, and why was Case XVII different?', 'ジェンナーは1796年より前、どうやって証拠を集めたか。それはどんな証拠で、症例17は何がちがったか。'),
        src('World Health Organization, "Smallpox" (health topic)', '世界保健機関「天然痘」（英語）', 'https://www.who.int/health-topics/smallpox', 8,
          'When was smallpox declared eradicated, and what does the WHO say made it possible?', '天然痘の根絶が宣言されたのはいつか。WHO は、何がそれを可能にしたと言っているか。'),
        tb('mic', '18.5', 'Vaccines', '18-5-vaccines', 23, 'What is herd immunity? Name three kinds of vaccines and how each one is made.', '集団免疫とは何か。ワクチンの種類を3つあげ、それぞれの作り方を書く。'),
        tb('bio', '42.1', 'Innate Immune Response', '42-1-innate-immune-response', 15, 'How does the innate response differ from the adaptive response? Give two examples of innate defenses.', '自然免疫は獲得免疫とどうちがうか。自然免疫の守りの例を2つあげる。'),
        qp('mic', 18, 'short-answer', 10), qp('mic', 18, 'critical-thinking', 15)),
      px: [['How was variolation different from Jenner’s vaccination?', 'Variolation used material from real smallpox, which could cause serious illness or spread; vaccination used the much milder cowpox.', 'Jenner’s method was far safer.'],
        ['What is herd immunity?', 'When enough people are immune, a germ cannot spread easily, which also protects people who cannot be vaccinated.', 'The needed share depends on how contagious the germ is.'],
        ['Why do some vaccines need boosters?', 'Protection can fade over time, or the germ can change, so a later dose renews the immune memory.', 'Tetanus and flu are examples.'],
        ['Jenner’s test on James would not be allowed today. Name two reasons.', 'A child cannot give his own consent, and he was deliberately exposed to a deadly disease, a serious risk with no protection if the idea was wrong.', 'Modern rules protect children and limit risk.'],
        ['What is the difference between innate and adaptive immunity?', 'Innate immunity responds quickly and the same way to many germs; adaptive immunity is slower at first but targets one germ precisely and remembers it.', 'Vaccines work by training adaptive immunity.'],
        ['A friend says, "Natural immunity is always better than vaccines." Write a careful reply.', 'For example: "Getting the disease can give strong immunity, but you have to survive the disease first, and some diseases cause lasting harm. A vaccine aims for protection without that risk."', 'Acknowledge the true part, then add the missing cost.']],
      pxj: [['人痘接種は、ジェンナーの種痘とどうちがったか。', '人痘接種は本物の天然痘の材料を使い、重い病気になったり広がったりすることがあった。種痘はずっと軽い牛痘を使った。', 'ジェンナーの方法のほうがはるかに安全。'],
        ['集団免疫とは何か。', '免疫のある人が十分に多いと、病原体が広がりにくくなり、接種できない人も守られること。', '必要な割合は、病原体のうつりやすさで変わる。'],
        ['追加の接種が要るワクチンがあるのはなぜか。', '守りが時間とともに弱まったり、病原体が変わったりするので、あとの接種で免疫の記憶を新しくする。', '破傷風やインフルエンザが例。'],
        ['ジェンナーのジェームズへの試しは今は許されない。理由を2つあげる。', '子どもは自分で同意できない。また、わざと命にかかわる病気にさらし、考えがまちがっていたら守りのない大きな危険だった。', '今の決まりは子どもを守り、危険を限る。'],
        ['自然免疫と獲得免疫のちがいは何か。', '自然免疫は多くの病原体にすばやく同じように応じる。獲得免疫ははじめはおそいが、1つの病原体をねらいうちし、覚える。', 'ワクチンは獲得免疫をきたえる。'],
        ['友だちが「自然にかかってできる免疫のほうが、いつもワクチンよりよい」と言う。ていねいな返事を書く。', 'たとえば「かかると強い免疫ができることはあるよ。でも、まずその病気を生きのびなければならないし、あとに残る害が出る病気もある。ワクチンは、その危険なしに守りを作るのがねらいなんだ」。', '正しい部分を認めてから、ぬけている損を足す。']]
    },
    lbi10: {
      w: ['Jewish children in Britain had about ten times more peanut allergy than those in Israel, where babies often eat a peanut snack early.',
        'In LEAP, eating peanut food early cut allergy from about 17 to about 3 percent, a drop of more than 80 percent.',
        'For babies at high risk, guidelines now advise introducing peanut food early, after talking with a doctor.'],
      wj: ['イギリスのユダヤ系の子どもは、赤ちゃんがはやくからピーナッツのおかしを食べるイスラエルの子どもより、ピーナッツのアレルギーが約10倍多かった。',
        'LEAP では、早く食べるとアレルギーが約17パーセントから約3パーセントにへり、80パーセント以上の減少だった。',
        'アレルギーになりやすい赤ちゃんでは、今の指針は、医者に相談したうえで早くピーナッツの食べ物を始めることをすすめる。'],
      q: [['Why did the LEAP study assign babies to the two groups at random?', 'So the groups were alike in everything except eating or avoiding peanut, and the difference could be blamed on peanut', ['To make the study cheaper', 'So that parents could choose the group', 'Because one group was older'], 'Random assignment makes the groups comparable, so the result can show cause and effect.'],
        ['Two cities have very different allergy rates, and their babies eat different snacks. What should a scientist do before changing advice?', 'Test the idea in a randomized trial, because other differences between the cities could explain the gap', ['Change the advice right away', 'Ban the snack in one city', 'Assume that genes explain everything'], 'The Britain–Israel comparison was only a clue; LEAP was the test.']],
      qj: [['LEAP 研究が、赤ちゃんを無作為に2つの組に分けたのはなぜ？', 'ピーナッツを食べるかさけるか以外はそろった組にして、ちがいをピーナッツのせいだと言えるようにするため', ['研究を安くするため', '親が組をえらべるようにするため', '一方の組が年上だったから'], '無作為に分けると組どうしがくらべられるので、結果から原因と結果を示せる。'],
        ['2つの町でアレルギーの割合が大きくちがい、赤ちゃんの食べるおかしもちがいます。指針を変える前に、科学者は何をすべき？', '無作為化した試験で考えをためす。町のほかのちがいが差を説明するかもしれないから', ['すぐ指針を変える', '一方の町でそのおかしを禁じる', 'すべて遺伝子で説明できると考える'], 'イギリスとイスラエルのくらべは手がかりにすぎない。LEAP がそのためしだった。']],
      x: [['A parent reads that "avoiding a food is the safest way to prevent allergy". What did LEAP show for peanut in high-risk babies?', 'Avoiding peanut led to more allergy than eating it early', ['Avoiding is always best', 'Peanut had no effect either way', 'Only adults benefit from avoiding'], 'In LEAP, about 17 percent of avoiders and about 3 percent of early eaters became allergic.'],
        ['What is an allergy?', 'The immune system reacting strongly to a harmless substance as if it were dangerous', ['A lack of vitamins', 'An infection by bacteria', 'A broken bone'], 'In an allergy the immune system mistakes a food or pollen for an enemy.']],
      xj: [['ある親が「食べ物をさけるのが、アレルギーをふせぐいちばん安全な方法」と読みました。アレルギーになりやすい赤ちゃんのピーナッツについて、LEAP は何を示した？', 'さけると、早く食べるよりアレルギーが多くなった', ['さけるのがいつもいちばん', 'どちらでもピーナッツは関係なかった', 'さけて得をするのは大人だけ'], 'LEAP では、さけた子の約17パーセント、早く食べた子の約3パーセントがアレルギーになった。'],
        ['アレルギーとは何？', '免疫が、害のないものを危険なものとみなして強く反応すること', ['ビタミンが足りないこと', '細菌の感染', '骨折'], 'アレルギーでは、免疫が食べ物や花粉を敵とまちがえる。']],
      f: { tr: 'A friend says, "My cousin never ate eggs as a baby and never became allergic, so avoiding works." Write 4–5 sentences on what one story can and cannot show, and what kind of study could answer the question.',
        trj: '友だちが「いとこは赤ちゃんのとき卵を食べず、アレルギーにならなかった。だから、さけると効く」と言う。1つの話で言えることと言えないこと、そしてどんな研究なら答えられるかを4〜5文で書く。',
        tm: 'One cousin’s story shows only that this child did not become allergic; we do not know what would have happened if they had eaten eggs. Most babies never develop an egg allergy anyway, so the result may have nothing to do with avoiding. To know, we need many similar babies split at random into early-eating and avoiding groups, then compare how many in each group become allergic. For peanut, such a trial (LEAP) found that avoiding led to more allergy, not less.',
        tmj: 'いとこの話からわかるのは、その子がアレルギーにならなかったことだけ。もし卵を食べていたらどうなったかはわからない。そもそも多くの赤ちゃんは卵のアレルギーにならないので、さけたこととは関係ないかもしれない。知るには、多くの似た赤ちゃんを「早く食べる組」と「さける組」に無作為に分け、アレルギーになった数をくらべる必要がある。ピーナッツでは、そうした試験（LEAP）で、さけるとアレルギーがへるどころかふえた。',
        refs: ['G. Du Toit et al., "Randomized Trial of Peanut Consumption in Infants at Risk for Peanut Allergy", New England Journal of Medicine 372 (2015)'] },
      ...RD(src('George Du Toit et al., "Randomized Trial of Peanut Consumption in Infants at Risk for Peanut Allergy" (the LEAP study), New England Journal of Medicine 372 (2015), the abstract, introduction and discussion', 'ジョージ・デュ・トワほか「アレルギーになりやすい乳児のピーナッツの摂取の無作為化試験」（LEAP 研究、ニュー・イングランド・ジャーナル・オブ・メディシン、2015年）の要旨、はじめ、考察（英語）', PMC(4416404), 25,
          'Which babies were included, and how were they split? What were the allergy rates in each group at age 5?', 'どんな赤ちゃんが入り、どう分けられたか。5歳のときの、それぞれの組のアレルギーの割合は？'),
        src('Ruchi Gupta et al., "Assessment of Pediatrician Awareness and Implementation of the Addendum Guidelines for the Prevention of Peanut Allergy in the United States", JAMA Network Open 3 (2020), the abstract and discussion', 'ルチ・グプタほか「ピーナッツ・アレルギー予防の追加の指針を、小児科医はどれだけ知り、使っているか」（JAMA ネットワーク・オープン、2020年）の要旨と考察（英語）', PMC(7364336), 15,
          'How many pediatricians knew about the new peanut guidelines, and how many used them fully? Name one barrier.', '新しいピーナッツの指針を知っていた小児科医と、完全に使っていた小児科医はどれくらいか。さまたげを1つあげる。'),
        tb('mic', '19.1', 'Hypersensitivities, the part on Type I hypersensitivity', '19-1-hypersensitivities', 20, 'Explain step by step what happens in the body in a Type I (allergic) reaction.', 'I型（アレルギー）の反応で、からだに何が起きるか、順に説明する。'),
        tb('bio', '42.4', 'Disruptions in the Immune System', '42-4-disruptions-in-the-immune-system', 8, 'What is the difference between an allergy and an autoimmune disease?', 'アレルギーと自己免疫疾患のちがいは何か。'),
        qp('mic', 19, 'short-answer', 10), qp('mic', 19, 'critical-thinking', 15), qp('bio', 42, 'review-questions', 15)),
      px: [['What roles do IgE antibodies and mast cells play in an allergic reaction?', 'IgE made against the food sits on mast cells; when the food returns, it binds the IgE and the mast cells release histamine and other chemicals that cause the symptoms.', 'This is the Type I mechanism.'],
        ['Why is anaphylaxis dangerous, and what is the emergency treatment?', 'It is a fast, whole-body reaction that can close the airway and drop blood pressure; an epinephrine (adrenaline) injection is the first treatment.', 'Then call emergency services.'],
        ['In LEAP, allergy fell from about 17 percent to about 3 percent. Calculate the relative reduction.', '(17 − 3) ÷ 17 ≈ 0.82, a relative reduction of about 82 percent.', 'Relative reduction compares the drop with the starting risk.'],
        ['Why was the link between early peanut snacks and low allergy in Israel not enough to change advice?', 'It was a correlation; many other things differ between the two countries, so only a trial could show cause.', 'Clues suggest; trials test.'],
        ['Which babies were counted as "high risk" in LEAP?', 'Babies with severe eczema, egg allergy, or both.', 'Guidelines treat these babies differently from low-risk babies.'],
        ['Write three sentences of advice for new parents about peanut, based on current guidelines.', 'For example: "Do not avoid peanut by default. If your baby has severe eczema or an egg allergy, talk with a doctor about starting peanut food early. Give it in a safe form, like smooth peanut butter mixed into food, never whole nuts."', 'Advice should be clear, safe and point to a doctor for high-risk cases.']],
      pxj: [['アレルギーの反応で、IgE 抗体とマスト細胞はどんな役目をするか。', '食べ物に対して作られた IgE がマスト細胞にくっつく。その食べ物がまた来ると IgE と結びつき、マスト細胞がヒスタミンなどを出して症状が起きる。', 'これがI型のしくみ。'],
        ['アナフィラキシーが危険なのはなぜか。応急の手当ては何か。', '全身にすばやく起きる反応で、気道が閉じたり血圧が下がったりする。まずエピネフリン（アドレナリン）を注射する。', 'それから救急車をよぶ。'],
        ['LEAP では、アレルギーが約17パーセントから約3パーセントにへった。相対的な減少を計算する。', '（17−3）÷17≒0.82、相対的に約82パーセントの減少。', '相対的な減少は、へった分をはじめの危険とくらべる。'],
        ['イスラエルで早くピーナッツのおかしを食べることとアレルギーの少なさの関係だけでは、指針を変えられなかったのはなぜか。', '相関だから。2つの国はほかにも多くのちがいがあり、原因を示せるのは試験だけ。', '手がかりは示し、試験が確かめる。'],
        ['LEAP で「なりやすい」とされたのは、どんな赤ちゃんか。', '重いアトピー性皮膚炎か卵のアレルギー、またはその両方がある赤ちゃん。', '指針は、こうした赤ちゃんを、なりにくい赤ちゃんと分けて考える。'],
        ['今の指針にもとづき、新しく親になる人へのピーナッツのアドバイスを3文で書く。', 'たとえば「はじめからピーナッツをさけないで。赤ちゃんに重いアトピーや卵のアレルギーがあるなら、早く始めることを医者に相談して。なめらかなピーナッツバターを食べ物にまぜるなど安全な形で、豆を丸ごとはあげないで」。', 'はっきり、安全に、なりやすい子は医者へつなぐ。']]
    },
    lbi11: {
      w: ['The immune system treated lab-made mRNA as an invader, causing inflammation and destroying it quickly.',
        'The vaccine’s mRNA tells cells to make one harmless piece of the virus, the spike protein, which the immune system then learns.',
        'Rejection does not prove an idea wrong; with good evidence, persistence can turn an unpopular idea into a breakthrough.'],
      wj: ['免疫は、実験室で作った mRNA を侵入者とみなし、炎症を起こしてすぐにこわした。',
        'ワクチンの mRNA は、ウイルスの無害な一部分（スパイクタンパク質）を作るよう細胞に伝え、免疫がそれを覚える。',
        'ことわられても考えがまちがいとはかぎらない。証拠がよければ、ねばり強さが人気のない考えを大発見に変えうる。'],
      q: [['Why can an mRNA vaccine not change a person’s DNA?', 'The mRNA stays outside the nucleus, where DNA is kept, and breaks down within days', ['Because DNA is made of protein', 'Because mRNA is too large to enter cells', 'Because vaccines remove the nucleus'], 'mRNA is read by ribosomes in the cytoplasm and then destroyed; it has no way to enter or rewrite DNA.'],
        ['A new virus appears, and scientists know its genetic code. Which kind of vaccine could be designed fastest?', 'An mRNA vaccine, because its instructions can be written from the code without growing the virus', ['A vaccine made by growing the virus in eggs for years', 'No vaccine is possible without the whole virus', 'An antibiotic'], 'mRNA vaccines need only the sequence; in 2020 the first designs were ready within days of the code being shared.']],
      qj: [['mRNA ワクチンで、人の DNA が変わらないのはなぜ？', 'mRNA は DNA のある核の外にとどまり、数日でこわれるから', ['DNA はタンパク質でできているから', 'mRNA は大きすぎて細胞に入れないから', 'ワクチンが核を取りのぞくから'], 'mRNA は細胞質のリボソームで読まれ、そのあとこわされる。DNA に入りこんで書きかえる方法はない。'],
        ['新しいウイルスがあらわれ、科学者はその遺伝暗号を知っています。いちばん速く設計できるワクチンは？', 'mRNA ワクチン。ウイルスを育てなくても、暗号から指示を書けるから', ['何年も卵でウイルスを育てて作るワクチン', 'ウイルス全体がなければワクチンは作れない', '抗生物質'], 'mRNA ワクチンに要るのは配列だけ。2020年には、暗号が公開されて数日で最初の設計ができた。']],
      x: [['A post claims that "mRNA vaccines rewrite your genes". Which fact best answers it?', 'mRNA never enters the nucleus and breaks down in days; it only gives brief instructions to make one protein', ['mRNA is made of DNA', 'The vaccines contain the whole virus', 'Cells cannot read genes'], 'The instructions are temporary and stay in the cytoplasm.'],
        ['In protein synthesis, what does mRNA carry?', 'A copy of a gene’s instructions from the nucleus to the ribosomes', ['Oxygen to the cells', 'Fat to the liver', 'Antibodies to the blood'], 'Transcription makes mRNA in the nucleus; translation reads it at the ribosome.']],
      xj: [['ある投稿が「mRNA ワクチンは遺伝子を書きかえる」と言います。いちばんよい答えになる事実は？', 'mRNA は核に入らず数日でこわれ、1つのタンパク質を作る短い指示を出すだけ', ['mRNA は DNA でできている', 'ワクチンにはウイルス全体が入っている', '細胞は遺伝子を読めない'], '指示は一時的で、細胞質にとどまる。'],
        ['タンパク質を作るとき、mRNA は何を運ぶ？', '遺伝子の指示の写しを、核からリボソームへ', ['酸素を細胞へ', '脂肪を肝臓へ', '抗体を血液へ'], '転写で核の中に mRNA ができ、翻訳でリボソームがそれを読む。']],
      f: { tr: 'Write a short news paragraph (5 sentences) explaining how an mRNA vaccine works, for readers who are worried about it. Use one everyday comparison.',
        trj: '心配している読者のために、mRNA ワクチンのしくみを説明する短いニュースの文を書く（5文）。身近なたとえを1つ使う。',
        tm: 'An mRNA vaccine works like a recipe card sent to your cells. The card tells them how to make one harmless part of the virus, its spike protein. Your immune system sees this part and learns to recognize the real virus. The recipe card is read outside the nucleus, never touches your DNA, and is thrown away within days. The method took more than 30 years of research and was tested on tens of thousands of people before approval.',
        tmj: 'mRNA ワクチンは、細胞に送られるレシピのカードのようなもの。カードは、ウイルスの無害な一部分、スパイクタンパク質の作り方を伝える。免疫はこの部分を見て、本物のウイルスを見分けることを覚える。カードは核の外で読まれ、DNA にはふれず、数日ですてられる。この方法には30年以上の研究があり、認められる前に何万人もでためされた。',
        refs: ['K. Karikó, M. Buckstein, H. Ni and D. Weissman, "Suppression of RNA recognition by Toll-like receptors", Immunity 23 (2005)', 'F. P. Polack et al., "Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine", New England Journal of Medicine 383 (2020)'] },
      ...RD(src('The Nobel Assembly at Karolinska Institutet, Press release: The Nobel Prize in Physiology or Medicine 2023', 'カロリンスカ研究所ノーベル会議「2023年ノーベル生理学・医学賞の発表」（英語）', NOB + 'medicine/2023/press-release/', 7,
          'What exactly did the change to the mRNA’s bases do, according to the press release?', '発表によると、mRNA の塩基を変えたことで、正確には何が起きたか。'),
        src('The Nobel Assembly at Karolinska Institutet, Scientific background 2023, from "The discovery of mRNA" to the end of "The Kariko, Weissman breakthrough"', 'カロリンスカ研究所ノーベル会議「2023年の科学的背景」の「mRNA の発見」から「カリコとワイスマンの突破口」の終わりまで（英語）', NOB + 'medicine/2023/advanced-information/', 25,
          'Why did dendritic cells react to lab-made mRNA, and how did modified bases change that?', '樹状細胞が実験室で作った mRNA に反応したのはなぜか。塩基を変えると、それがどう変わったか。'),
        src('Fernando Polack et al., "Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine", New England Journal of Medicine 383 (2020), the abstract and the efficacy results', 'フェルナンド・ポラックほか「BNT162b2 mRNA 新型コロナワクチンの安全性と有効性」（ニュー・イングランド・ジャーナル・オブ・メディシン、2020年）の要旨と有効性の結果（英語）', PMC(7745181), 15,
          'How many COVID-19 cases were there in the vaccine and placebo groups, and what efficacy did that give?', 'ワクチンの組とにせ薬の組で、新型コロナの発症はそれぞれ何人だったか。それで有効性はいくつになったか。'),
        tb('ap', '3.4', 'Protein Synthesis', '3-4-protein-synthesis', 13, 'Describe transcription and translation. Where in the cell does each happen?', '転写と翻訳を説明する。それぞれ細胞のどこで起きるか。'),
        tb('bio', '42.2', 'Adaptive Immune Response', '42-2-adaptive-immune-response', 35, 'How do helper T cells, B cells and killer T cells work together in an adaptive response?', '獲得免疫で、ヘルパーT細胞・B細胞・キラーT細胞はどう協力するか。'),
        qp('bio', 42, 'critical-thinking-questions', 15)),
      px: [['Describe transcription and translation in one sentence each.', 'Transcription copies a gene’s DNA into mRNA in the nucleus; translation reads the mRNA at a ribosome to build a protein.', 'mRNA vaccines skip transcription: they deliver the mRNA directly.'],
        ['What is the spike protein, and why was it chosen as the target?', 'It is the protein on the virus’s surface that it uses to enter cells; antibodies against it can block infection.', 'A good target is visible to the immune system and important for the virus.'],
        ['In the 2020 trial there were 8 cases in the vaccine group and 162 in the placebo group, with similar group sizes. Explain why efficacy was about 95 percent.', '8 is about 5 percent of 162, so the vaccine group had about 95 percent fewer cases.', 'Efficacy = 1 − (risk in vaccine group ÷ risk in placebo group).'],
        ['Why did lab-made mRNA cause inflammation before 2005?', 'Immune sensors (such as Toll-like receptors) recognized it as foreign RNA and raised an alarm.', 'Karikó and Weissman found that modified bases avoid this alarm.'],
        ['Give two reasons Karikó’s work was hard to fund for years.', 'mRNA was unstable and caused inflammation, so many experts thought it could not work; and the idea was unpopular, so grant reviewers rejected it.', 'Funding often follows popular ideas.'],
        ['A friend refuses vaccines because "it was made too fast". Write a polite reply.', 'For example: "It looked fast, but the mRNA method had been studied for over 30 years. In 2020, steps that usually happen one after another were done at the same time, and the trials still included tens of thousands of people."', 'Explain why it was fast without dismissing the worry.']],
      pxj: [['転写と翻訳を、それぞれ1文で説明する。', '転写は核の中で遺伝子の DNA を mRNA に写すこと。翻訳はリボソームで mRNA を読んでタンパク質を作ること。', 'mRNA ワクチンは転写をとばし、mRNA を直接とどける。'],
        ['スパイクタンパク質とは何か。なぜねらいにえらばれたか。', 'ウイルスが細胞に入るのに使う、表面のタンパク質。これへの抗体は感染をふせげる。', 'よいねらいは、免疫から見えて、ウイルスにとって大事なもの。'],
        ['2020年の試験では、ほぼ同じ大きさの組で、ワクチンの組が8人、にせ薬の組が162人発症した。有効性が約95パーセントになる理由を説明する。', '8は162の約5パーセントなので、ワクチンの組は発症が約95パーセント少なかった。', '有効性＝1−（ワクチンの組の危険÷にせ薬の組の危険）。'],
        ['2005年より前、実験室で作った mRNA が炎症を起こしたのはなぜか。', '免疫の見張り（トル様受容体など）が、外から来た RNA とみなして警報を出したから。', 'カリコとワイスマンは、塩基を変えるとこの警報がさけられると見つけた。'],
        ['カリコの研究が何年もお金を集めにくかった理由を2つあげる。', 'mRNA はこわれやすく炎症を起こすので、多くの専門家がうまくいかないと考えた。考えに人気がなく、審査で落とされた。', '研究のお金は、人気のある考えに集まりがち。'],
        ['友だちが「作るのが速すぎた」とワクチンをことわる。ていねいな返事を書く。', 'たとえば「速く見えるけど、mRNA の方法は30年以上研究されていたんだ。2020年は、ふつうは順番に行う段階を同時に進めたけど、試験には何万人も参加したよ」。', '心配を軽んじずに、なぜ速かったかを説明する。']]
    },
    lbi12: {
      w: ['Bright light reaching the eyes, especially in the morning, resets the master clock in the brain each day.',
        'After the later start, students slept about 34 minutes more, and their grades went up.',
        'Morning light at the destination and sleeping on local time help the body clock shift fastest.'],
      wj: ['目に入る明るい光、とくに朝の光が、脳の親時計を毎日合わせ直す。',
        '始業を遅らせると、生徒のねむりが約34分ふえ、成績が上がった。',
        '行った先の朝の光と、現地の時間でねることが、体内時計をいちばん早くずらす。'],
      q: [['Why do many teenagers find it hard to fall asleep early?', 'Their melatonin rises later at night, so their natural sleep time shifts later', ['They eat too much sugar', 'Their brains have no clock', 'Light has no effect on them'], 'Puberty delays the body clock; it is biology, not only habit.'],
        ['Mina works night shifts and sleeps during the day. Which plan best helps her body clock?', 'Keep the bedroom dark while she sleeps, and get bright light when her "day" begins', ['Sleep with bright lights on', 'Change her sleep time randomly every day', 'Drink coffee right before sleeping'], 'Light is the clock’s main signal; darkness at sleep and bright light at waking help it adjust.']],
      qj: [['多くの十代が、早くねつきにくいのはなぜ？', '夜のメラトニンが上がるのがおそくなり、自然なねる時間があとにずれるから', ['砂糖を食べすぎるから', '脳に時計がないから', '光がまったく効かないから'], '思春期には体内時計がおくれる。習慣だけでなく、からだのしくみ。'],
        ['ミナは夜勤で、昼にねます。体内時計をいちばん助ける計画は？', 'ねるときは部屋を暗くし、自分の「朝」には明るい光をあびる', ['明るい電気をつけたままねる', '毎日ねる時間をでたらめに変える', 'ねる直前にコーヒーを飲む'], '光は時計のいちばんの合図。ねるときの暗さと起きたときの明るい光が、合わせるのを助ける。']],
      x: [['A school wants better grades and is choosing its start time. Based on the Seattle study, which change has the most support?', 'Start later in the morning so students can sleep more', ['Start earlier to get more class time', 'Add evening classes', 'Keep classrooms dark in the morning'], 'In Seattle, a later start gave about 34 more minutes of sleep and better grades.'],
        ['Which hormone rises in the evening and helps us feel sleepy?', 'Melatonin', ['Insulin', 'Adrenaline', 'Pepsin'], 'Melatonin rises in darkness and signals the body that night has come.']],
      xj: [['ある学校が、成績を上げたくて始業の時刻を考えています。シアトルの研究から、いちばん支持される変え方は？', '朝の始業を遅らせ、生徒がもっとねむれるようにする', ['授業をふやすため始業を早める', '夜の授業を足す', '朝の教室を暗くしておく'], 'シアトルでは、始業を遅らせるとねむりが約34分ふえ、成績も上がった。'],
        ['夕方に上がり、ねむけを感じさせるホルモンは？', 'メラトニン', ['インスリン', 'アドレナリン', 'ペプシン'], 'メラトニンは暗くなると上がり、夜が来たとからだに知らせる。']],
      f: { tr: 'Keep a 5-day sleep diary: bedtime, wake time, morning light (yes or no) and how rested you felt (1–5). Then write three sentences on a pattern you see and one change you will try.',
        trj: '5日間のねむりの日記をつける：ねた時刻、起きた時刻、朝の光（あびた・あびない）、どれだけ休めたか（1〜5）。それから、見えたパターンと、ためす変化を1つ、3文で書く。',
        tm: 'On the two days I went outside before 9 a.m., I fell asleep about 30 minutes earlier and rated my rest 4 instead of 2. On days I used my phone in bed, my bedtime was after 1 a.m. Next week I will take a 10-minute walk every morning and leave my phone outside the bedroom.',
        tmj: '朝9時前に外に出た2日は、約30分早くねつき、休めた度は2ではなく4だった。ふとんでスマホを使った日は、ねるのが夜1時すぎだった。来週は毎朝10分歩き、スマホを寝室の外におく。',
        refs: ['G. P. Dunster et al., "Sleepmore in Seattle: Later school start times are associated with more sleep and better performance in high school students", Science Advances 4 (2018)', 'The Nobel Prize in Physiology or Medicine 2017 (Jeffrey C. Hall, Michael Rosbash, Michael W. Young)'] },
      ...RD(src('The Nobel Assembly at Karolinska Institutet, Press release: The Nobel Prize in Physiology or Medicine 2017', 'カロリンスカ研究所ノーベル会議「2017年ノーベル生理学・医学賞の発表」（英語）', NOB + 'medicine/2017/press-release/', 8,
          'What does the PER protein do over 24 hours, according to the press release?', '発表によると、PER タンパク質は24時間でどう変わるか。'),
        src('The Nobel Assembly at Karolinska Institutet, Scientific background 2017, from "What makes us tick?" to the end of "The Transcription-Translation Feedback Loop"', 'カロリンスカ研究所ノーベル会議「2017年の科学的背景」の「何がわたしたちを動かすのか」から「転写と翻訳のフィードバックの輪」の終わりまで（英語）', NOB + 'medicine/2017/advanced-information/', 20,
          'Explain the feedback loop in your own words: why does a protein that blocks its own gene make a 24-hour rhythm?', 'フィードバックの輪を自分のことばで説明する：自分の遺伝子を止めるタンパク質があると、なぜ24時間のリズムが生まれるのか。'),
        src('Gideon Dunster et al., "Sleepmore in Seattle: Later school start times are associated with more sleep and better performance in high school students", Science Advances 4 (2018), the introduction, results and discussion', 'ギデオン・ダンスターほか「シアトルでもっとねむる：始業を遅らせると高校生のねむりと成績がよくなる」（サイエンス・アドバンシズ、2018年）のはじめ、結果、考察（英語）', PMC(6291308), 30,
          'How did the researchers measure sleep, and what changed after the later start besides sleep time?', '研究者はねむりをどう測ったか。始業が遅くなって、ねむる時間のほかに何が変わったか。'),
        tb('psy', '4.1', 'What Is Consciousness?', '4-1-what-is-consciousness', 14, 'What is a circadian rhythm, and what is the suprachiasmatic nucleus?', '概日リズムとは何か。視交叉上核とは何か。'),
        tb('psy', '4.2', 'Sleep and Why We Sleep', '4-2-sleep-and-why-we-sleep', 8, 'Give two ideas about why we sleep.', 'なぜねむるのかについての考えを2つあげる。'),
        qp('psy', 4, 'review-questions', 15), qp('psy', 4, 'personal-application-questions', 10)),
      px: [['What is the suprachiasmatic nucleus, and what signal does it use?', 'It is the master clock in the brain’s hypothalamus, and it uses light information from the eyes to stay in time with day and night.', 'It then sets the timing of clocks in the rest of the body.'],
        ['Why is flying east usually harder on the body clock than flying west?', 'Flying east means sleeping earlier than the clock wants, and most body clocks shift later more easily than earlier.', 'A natural day for many people is a little longer than 24 hours.'],
        ['What is "social jet lag"?', 'The gap between sleep times on work or school days and on free days, which acts like flying across time zones every week.', 'Regular sleep times reduce it.'],
        ['Design a fair study: does using a phone in bed delay sleep?', 'For example: for two weeks, randomly choose nights with and without the phone in bed, keep other routines the same, and record minutes to fall asleep.', 'Randomizing nights is a simple way to test one person fairly.'],
        ['Name two effects of not getting enough sleep.', 'For example: worse memory and attention, lower mood, more accidents, and weaker immunity.', 'Sleep loss affects both body and mind.'],
        ['Plan a three-day jet-lag strategy for a trip from Seoul to Paris (7 hours behind).', 'For example: on the plane, sleep on Paris night time; after arriving, get outside in the afternoon and morning light, avoid long naps, and go to bed at Paris bedtime.', 'Light at the right local time is the main tool.']],
      pxj: [['視交叉上核とは何か。どんな合図を使うか。', '脳の視床下部にある親時計で、目からの光の情報を使って昼と夜に合わせる。', 'それがからだのほかの時計の時刻を決める。'],
        ['東へ飛ぶほうが西へ飛ぶより、体内時計につらいことが多いのはなぜか。', '東へ行くと時計が望むより早くねなければならず、多くの体内時計は早めるより遅らせるほうが楽だから。', '多くの人の自然な1日は24時間より少し長い。'],
        ['「社会的時差ぼけ」とは何か。', '仕事や学校の日と休みの日のねる時刻のずれ。毎週、時差のある所へ飛ぶのと同じようにはたらく。', 'ねる時刻をそろえるとへる。'],
        ['公平な研究を考える：ふとんでスマホを使うとねつきがおくれるか。', 'たとえば2週間、スマホありの夜となしの夜を無作為に決め、ほかの習慣は同じにして、ねつくまでの分を記録する。', '夜を無作為に決めるのは、1人を公平に調べるかんたんな方法。'],
        ['ねむりが足りないときの影響を2つあげる。', 'たとえば、記憶と注意が落ちる、気分が下がる、事故がふえる、免疫が弱まる。', 'ねむり不足は、からだと心の両方にひびく。'],
        ['ソウルからパリ（7時間おそい）への旅の、3日間の時差ぼけ対策を考える。', 'たとえば、機内ではパリの夜の時間にねる。着いたら午後と朝の光を外であび、長い昼ねをさけ、パリのねる時刻にねる。', 'ちょうどよい現地の時刻の光が、いちばんの道具。']]
    },
    lbi13: {
      w: ['Conductors climbed the bus stairs all day while drivers sat, and the conductors had fewer heart attacks.',
        'Drivers already had bigger waists when hired, so body size might explain part of the difference; a second pair of jobs tested the idea again.',
        'WHO advises about 150–300 minutes of moderate activity a week, and less long sitting.'],
      wj: ['車掌は一日じゅうバスの階段を上り下りし、運転手は座っていた。車掌のほうが心臓発作が少なかった。',
        '運転手は雇われたときから胴回りが大きかったので、ちがいの一部は体の大きさのせいかもしれない。べつの仕事の組でもう一度ためした。',
        'WHO は、週に約150〜300分のほどよい運動と、長く座りつづけないことをすすめる。'],
      q: [['Why did checking the uniform sizes matter in Morris’s study?', 'It showed that drivers were already larger when hired, so body size, not only sitting, might explain part of the difference', ['Uniforms caused heart attacks', 'Conductors bought their own uniforms', 'It proved drivers ate less'], 'A difference that existed before the exposure is a possible confounder; careful scientists look for it.'],
        ['A study finds that dog owners have fewer heart attacks. Which question checks this the way Morris did?', 'Were the dog owners already healthier or more active before they got their dogs?', ['Do dogs like their owners?', 'How much does a dog cost?', 'Are dogs smarter than cats?'], 'Morris asked whether the groups differed from the start; that is the key check in any observational study.']],
      qj: [['モリスの研究で、制服のサイズを調べたことが大事だったのはなぜ？', '運転手は雇われたときから大きかったので、座ることだけでなく体の大きさも、ちがいの一部を説明するかもしれないとわかったから', ['制服が心臓発作を起こしたから', '車掌は自分で制服を買ったから', '運転手のほうが食べる量が少ないと証明したから'], '始めからあったちがいは交絡因子かもしれない。ていねいな科学者はそれをさがす。'],
        ['犬を飼う人は心臓発作が少ないという研究があります。モリスのように確かめるなら、どの問いをする？', '犬を飼う前から、飼い主はもともと健康だったり、よく動いていたりしなかったか', ['犬は飼い主が好きか', '犬はいくらするか', '犬はねこよりかしこいか'], 'モリスは、組が始めからちがっていなかったかを問うた。観察の研究ではこれがかぎ。']],
      x: [['An office worker cannot fit in a long workout. Which plan best fits the evidence on movement?', 'Break up sitting with short walks and take the stairs, building up to about 150 active minutes a week', ['Sit still to rest the heart', 'Exercise once a month for three hours', 'Stand still without moving all day'], 'Activity adds up across the week, and breaking up long sitting also helps.'],
        ['What is a confounding variable?', 'A third factor linked to both the exposure and the outcome that can create a false or exaggerated link', ['The main result of a study', 'A mistake in arithmetic', 'The number of people in a study'], 'In Morris’s study, body size at hiring was a possible confounder.']],
      xj: [['事務の仕事の人が、長い運動の時間をとれません。運動の証拠にいちばん合う計画は？', '短い散歩で座る時間を区切り、階段を使い、週に約150分の活動をめざす', ['心臓を休ませるためにじっと座る', '月に1回3時間運動する', '一日じゅう動かずに立つ'], '活動は1週間で足し算でき、長く座りつづけるのを区切ることも役に立つ。'],
        ['交絡因子（交絡変数）とは何？', '原因と考えるものと結果の両方にかかわり、うその、または大げさな関係を生みうる第3の要因', ['研究のおもな結果', '計算のまちがい', '研究に参加した人の数'], 'モリスの研究では、雇われたときの体の大きさが交絡因子の候補だった。']],
      f: { tr: 'For one week, count your active minutes each day (brisk walking, stairs, sports). Compare your total with 150 minutes and write a realistic plan to close the gap.',
        trj: '1週間、毎日の活動の分を数える（早歩き、階段、スポーツ）。合計を150分とくらべ、差をうめる現実的な計画を書く。',
        tm: 'My week: Monday 10, Tuesday 25, Wednesday 0, Thursday 15, Friday 10, Saturday 40, Sunday 0, total 100 minutes, so I am 50 minutes short. Plan: get off the bus one stop early on weekdays (about 8 extra minutes a day, 40 a week) and take the stairs at work. That brings me to about 150 without needing a gym.',
        tmj: 'わたしの1週間：月10、火25、水0、木15、金10、土40、日0で、合計100分。50分足りない。計画：平日はバスを1つ前の停留所でおり（1日約8分、週40分）、職場では階段を使う。これでジムなしで約150分になる。',
        refs: ['J. N. Morris et al., "Coronary heart-disease and physical activity of work", The Lancet 262 (1953)', 'F. C. Bull et al., "World Health Organization 2020 guidelines on physical activity and sedentary behaviour", British Journal of Sports Medicine 54 (2020)'] },
      ...RD(src('Fiona Bull et al., "World Health Organization 2020 guidelines on physical activity and sedentary behaviour", British Journal of Sports Medicine 54 (2020), the introduction and the recommendations for adults', 'フィオナ・ブルほか「WHO の2020年の身体活動と座りがちな生活の指針」（英国スポーツ医学誌、2020年）のはじめと大人へのすすめ（英語）', PMC(7719906), 25,
          'What do the 2020 guidelines say about sitting time, and what is new compared with older advice?', '2020年の指針は座る時間について何と言っているか。前のすすめとくらべて何が新しいか。'),
        src('World Health Organization, "Physical activity" (fact sheet)', '世界保健機関「身体活動」（ファクトシート。英語）', 'https://www.who.int/news-room/fact-sheets/detail/physical-activity', 9,
          'What share of adults worldwide do not get enough activity, according to the fact sheet?', 'ファクトシートによると、世界の大人のどれくらいが活動不足か。'),
        tb('ap', '10.6', 'Exercise and Muscle Performance', '10-6-exercise-and-muscle-performance', 10, 'How do endurance training and resistance training change muscle differently?', '持久力の訓練と筋力の訓練は、筋肉をどうちがうように変えるか。'),
        tb('psy', '2.2', 'Approaches to Research, the part on correlational research', '2-2-approaches-to-research', 15, 'Morris’s study was observational. What can such a study show, and what can it not show?', 'モリスの研究は観察の研究だった。そうした研究で示せることと、示せないことは何か。'),
        tb('psy', '2.3', 'Analyzing Findings, the part on correlation and causation', '2-3-analyzing-findings', 15, 'Explain the third-variable problem with Morris’s drivers as the example.', 'モリスの運転手を例に、第3の変数の問題を説明する。'),
        qp('ap', 10, 'review-questions', 15), qp('ap', 10, 'critical-thinking-questions', 15)),
      px: [['Name two ways regular activity protects the heart.', 'For example: working muscles use sugar and fat from the blood, activity lowers blood pressure, and it helps keep blood vessels flexible.', 'Any two are correct.'],
        ['What is the difference between an observational study and an experiment? Which was Morris’s?', 'In an observational study the researcher only watches what people already do; in an experiment the researcher assigns the conditions. Morris’s was observational.', 'Assigning conditions at random is what lets an experiment show cause.'],
        ['List three ways to reduce long sitting at a desk job.', 'For example: stand up every 30 minutes, walk to a colleague instead of messaging, and take phone calls standing or walking.', 'Small breaks add up.'],
        ['Twenty minutes of brisk walking every day adds up to how many minutes a week? Is that enough by the WHO advice?', '140 minutes, just under the 150-minute minimum; adding a few stairs or a slightly longer walk would reach it.', 'The weekly total is what counts.'],
        ['Why did the postmen–clerks comparison make Morris’s conclusion stronger?', 'It repeated the active-versus-inactive pattern in different jobs, so the result was less likely to come from something special about buses or drivers.', 'Replication in a new setting strengthens a finding.'],
        ['Write a short message to a coworker suggesting a walking meeting, using one fact from the lecture.', 'For example: "Want to do our 1:1 as a walk today? Studies going back to London bus conductors show that moving during the day is good for the heart."', 'A friendly fact can make a habit easier to start.']],
      pxj: [['ふだんの運動が心臓を守るしくみを2つあげる。', 'たとえば、はたらく筋肉が血の中の糖と脂肪を使う、血圧が下がる、血管をやわらかく保つ。', 'どの2つでも正しい。'],
        ['観察の研究と実験のちがいは何か。モリスの研究はどちらか。', '観察の研究は人がすでにしていることを見るだけ。実験は研究者が条件を決める。モリスのは観察の研究。', '条件を無作為に決めるから、実験は原因を示せる。'],
        ['机の仕事で長く座りつづけるのをへらす方法を3つあげる。', 'たとえば、30分ごとに立つ、メッセージでなく同僚のところへ歩いて行く、電話は立つか歩いてする。', '小さな休みが積み重なる。'],
        ['毎日20分の早歩きは、週に何分か。WHO のすすめに足りるか。', '140分で、最低の150分に少し足りない。階段を少し足すか、少し長く歩けばとどく。', '大事なのは1週間の合計。'],
        ['郵便配達と事務員のくらべで、モリスの結論が強まったのはなぜか。', 'ちがう仕事でも、動く人と動かない人の同じパターンが出たので、バスや運転手だけの特別な事情から来た結果とは考えにくくなったから。', 'べつの場面でくり返すと、発見は強まる。'],
        ['同僚に「歩きながらの打ち合わせ」をさそう短いメッセージを、講の事実を1つ使って書く。', 'たとえば「今日の1対1、歩きながらどう？ ロンドンのバスの車掌の研究から、日中に動くことは心臓にいいとわかっているんだって」。', '気軽な事実があると、習慣を始めやすい。']]
    },
    lbi14: {
      w: ['One long life, even with smoking, cannot show what works for most people; patterns need large studies.',
        'Healthspan means the years lived in good health, not just the total number of years.',
        'Large studies support the same few habits: no smoking, daily movement, good sleep, plenty of plants and close relationships.'],
      wj: ['たばこを吸っていても長生きした1人の人生では、多くの人に効くことはわからない。パターンを知るには大きな研究が要る。',
        '健康寿命とは、合計の年数ではなく、健康にすごせる年数のこと。',
        '大きな研究が支えるのは、同じいくつかの習慣：たばこを吸わない、毎日動く、よくねる、植物性の食べ物を多く、親しい人とのつながり。'],
      q: [['Why do scientists now think that genes explain only a modest part of how long people live?', 'Large family and twin studies show lifespan is only weakly inherited, with habits, surroundings and luck mattering more', ['Because old people have no genes', 'Because everyone has the same genes', 'Because long lives never run in families'], 'A large 2018 family-tree study estimated the heritability of lifespan at probably well below 10 percent once partners’ similar lifestyles were accounted for.'],
        ['Kai’s grandfather lived to 98 eating fried food every day. Which conclusion is most reasonable?', 'One person’s life is weak evidence; large studies still link healthy diets to a longer healthspan', ['Fried food makes people live longer', 'Diet never matters', 'Kai is sure to live to 98'], 'Single stories, like Calment’s smoking, are anecdotes; patterns come from many people.']],
      qj: [['どれだけ長く生きるかを遺伝子が説明するのはほんの一部だと、今の科学者が考えるのはなぜ？', '家族や双子の大きな研究で、寿命はあまり遺伝せず、習慣・まわりの環境・運のほうが大きいとわかったから', ['お年よりには遺伝子がないから', 'みんな同じ遺伝子だから', '長生きは家族の中で決してくり返されないから'], '2018年の大きな家系図の研究は、夫婦の暮らしの似かたを考えに入れると、寿命の遺伝率はおそらく10パーセントよりずっと低いと見積もった。'],
        ['カイのおじいさんは、毎日あげものを食べて98歳まで生きました。いちばん筋の通った結論は？', '1人の人生は弱い証拠。大きな研究では、今も健康な食事が長い健康寿命とむすびつく', ['あげものは長生きのもと', '食事はまったく関係ない', 'カイも必ず98歳まで生きる'], 'カルマンの喫煙のような1人の話は逸話。パターンは多くの人から見えてくる。']],
      x: [['A supplement ad shows a 105-year-old who took it every day. What is the main problem with this evidence?', 'It is one person’s story with no comparison group', ['The person was too old', 'Supplements are always useless', 'Ads cannot use photos'], 'Without a comparison, we cannot know whether the supplement had anything to do with the long life.'],
        ['According to the lecture, what happens to many cells as we age?', 'They collect damage, repair slows down, and some stop dividing', ['They turn into new organs', 'They stop needing oxygen', 'They all turn into fat'], 'Aging is the slow build-up of damage that the body can no longer fully repair.'],
        ['A country wants older people to live more years in good health, not just more years. Which goal is it focusing on?', 'Healthspan', ['Lifespan only', 'Birth rate', 'Average height'], 'Healthspan counts the years lived in good health.']],
      xj: [['サプリメントの広告に、それを毎日飲んで105歳になった人が出ています。この証拠のいちばんの問題は？', '1人の話で、くらべる組がないこと', ['その人が年をとりすぎている', 'サプリメントはいつも役に立たない', '広告に写真は使えない'], 'くらべる組がなければ、サプリメントが長生きと関係あったのかわからない。'],
        ['講によると、年をとると多くの細胞に何が起きる？', 'きずがたまり、修理がおそくなり、分裂をやめるものも出る', ['新しい臓器になる', '酸素が要らなくなる', 'すべて脂肪になる'], '老化とは、からだが直しきれなくなったきずが、ゆっくりたまること。'],
        ['ある国が、お年よりが合計の年数ではなく、健康にすごせる年数をのばしたいと考えています。どの目標に注目している？', '健康寿命', ['寿命だけ', '出生率', '平均の身長'], '健康寿命は、健康にすごした年数を数える。']],
      f: { tr: 'Choose an older person you admire. Write 4–5 sentences on which of their habits match the strongest evidence for a long healthspan, and which part of their health might be luck.',
        trj: '尊敬するお年よりを1人えらぶ。その人の習慣のどれが長い健康寿命のいちばん強い証拠に合い、健康のどの部分が運かもしれないか、4〜5文で書く。',
        tm: 'My grandmother is 84 and still active. She has never smoked, walks to the market every day and eats mostly vegetables, tofu and fish, which all match the strongest evidence. She also meets her friends at the community center twice a week, and social ties are linked to longer, healthier lives. Some of it may be luck: she has never had a serious accident, and her parents also lived long, which may reflect shared habits as well as genes.',
        tmj: '祖母は84歳で、今も元気に動いている。たばこを吸ったことがなく、毎日市場まで歩き、野菜・豆腐・魚を中心に食べる。どれもいちばん強い証拠に合う。週2回は地域のセンターで友だちに会い、人とのつながりは長く健康な人生とむすびつく。運の部分もあるかもしれない。大きな事故にあったことがなく、両親も長生きだったが、それは遺伝子だけでなく、同じ習慣のせいかもしれない。',
        refs: ['J. G. Ruby et al., "Estimates of the Heritability of Human Longevity Are Substantially Inflated due to Assortative Mating", Genetics 210 (2018)', 'World Health Organization, "Ageing and health" (fact sheet)'] },
      ...RD(src('J. Graham Ruby et al., "Estimates of the Heritability of Human Longevity Are Substantially Inflated due to Assortative Mating", Genetics 210 (2018), the abstract, the opening and the discussion', 'J・グレアム・ルビーほか「寿命の遺伝率の見積もりは、似た者どうしの結婚で大きくふくらんでいる」（ジェネティクス、2018年）の要旨、はじめ、考察（英語）', PMC(6218226), 25,
          'What is assortative mating, and why did it make lifespan look more inherited than it is?', '似た者どうしの結婚（同類交配）とは何か。それで寿命が実際より遺伝するように見えたのはなぜか。'),
        src('World Health Organization, "Ageing and health" (fact sheet)', '世界保健機関「高齢化と健康」（ファクトシート。英語）', 'https://www.who.int/news-room/fact-sheets/detail/ageing-and-health', 9,
          'What does the WHO say shapes healthy ageing, and what is the Decade of Healthy Ageing?', 'WHO は、健康に年をとることを何が左右すると言っているか。「健康な高齢化の10年」とは何か。'),
        tb('ap', '4.6', 'Tissue Injury and Aging', '4-6-tissue-injury-and-aging', 11, 'How do tissues change with age? Give two examples.', '年をとると組織はどう変わるか。例を2つあげる。'),
        tb('psy', '9.1', 'What Is Lifespan Development?', '9-1-what-is-lifespan-development', 18, 'What are the three domains of lifespan development? Give an example of each from late adulthood.', '生涯発達の3つの領域は何か。それぞれ、老年期の例を1つずつあげる。'),
        tb('psy', '9.4', 'Death and Dying', '9-4-death-and-dying', 7, 'What does hospice care aim to do?', 'ホスピスのケアは何をめざすか。'),
        qp('ap', 4, 'review-questions', 15), qp('psy', 9, 'review-questions', 15), qp('psy', 9, 'critical-thinking-questions', 15)),
      px: [['What is the difference between lifespan and healthspan?', 'Lifespan is the total years lived; healthspan is the years lived in good health.', 'Many health goals now aim at healthspan.'],
        ['Why is Calment’s smoking an anecdote and not evidence that smoking is safe?', 'It is one unusual case; large studies of many people show smoking shortens life on average.', 'Unusual cases are remembered because they are unusual.'],
        ['What does heritability mean, in simple words?', 'How much of the differences between people in a trait can be linked to differences in their genes, in a given population.', 'It describes groups, not one person.'],
        ['Name the five habits with the strongest evidence from the lecture, with one reason for each.', 'No smoking (protects lungs, heart and vessels); daily movement (heart and muscles); good sleep (repair and mood); plenty of plants (fiber and nutrients); close relationships (less stress, more support).', 'They work together and cost little.'],
        ['Name two tissue changes that come with aging.', 'For example: skin becomes thinner and less elastic, and wounds heal more slowly.', 'Repair slows as we age.'],
        ['Write a one-week plan to help a parent or grandparent add one evidence-based habit.', 'For example: invite them for a 15-minute walk after lunch every day this week, and call on the other days to ask how it went.', 'One small, shared habit is more likely to last.']],
      pxj: [['寿命と健康寿命のちがいは何か。', '寿命は生きた年数の合計。健康寿命は健康にすごした年数。', '今の健康の目標の多くは健康寿命をめざす。'],
        ['カルマンの喫煙が、たばこが安全だという証拠ではなく逸話なのはなぜか。', 'めずらしい1つの例だから。多くの人の大きな研究では、平均してたばこは寿命をちぢめる。', 'めずらしい例は、めずらしいから覚えられる。'],
        ['遺伝率とは、かんたんに言うと何か。', 'ある集団で、ある特徴の人どうしのちがいのうち、遺伝子のちがいとむすびつく割合。', '集団について言うもので、1人について言うものではない。'],
        ['講にあった、いちばん証拠の強い5つの習慣をあげ、それぞれ理由を1つ書く。', 'たばこを吸わない（肺・心臓・血管を守る）、毎日動く（心臓と筋肉）、よくねる（修理と気分）、植物性の食べ物を多く（食物繊維と栄養）、親しい人とのつながり（ストレスがへり、支えがふえる）。', 'いっしょにはたらき、お金もあまりかからない。'],
        ['年をとるとともに起きる組織の変化を2つあげる。', 'たとえば、皮ふがうすく、のびにくくなる。傷のなおりがおそくなる。', '年とともに修理がおそくなる。'],
        ['親や祖父母が、証拠のある習慣を1つ足すのを助ける1週間の計画を書く。', 'たとえば、今週は毎日、昼食後の15分の散歩にさそい、行けない日は電話でどうだったか聞く。', '小さくて、いっしょにする習慣のほうが続きやすい。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map);
  TW_EDW(ID, ED, pick('w'), pick('wj'));
  TW_EDQ(ID, ED, pick('q'), pick('qj'));
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('bio110', '2027-03', {
  "lbi7": {
    0: ["What did the study find?","Bacteria and human cells are roughly one to one.",["Bacteria outnumber us 100 to one.","There are no bacteria in the body.","Human cells outnumber bacteria ten to one."],"The 2016 recount found about 38 trillion bacteria and about 30 trillion human cells, roughly one to one."]
  }
}, {
  "lbi7": {
    0: ["この講の研究で、何がわかった？","細菌と人の細胞は、だいたい1対1。",["細菌は人の100倍いる。","からだに細菌はいない。","人の細胞は細菌の10倍いる。"],"2016年の数え直しでは、細菌が約38兆、人の細胞が約30兆で、だいたい1対1だった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('bio110', '2027-03', {
  "lbi1": { q: {
    3: "They were naturally immune to polio, so they could be used again and again without ever being damaged by the virus in the lab",
    4: "Nothing new is needed, because she already signed a consent form once and that covers any later use of her sample"
  }, x: {
    1: "Because the cells turned out to be dangerous to the scientists who handled them, so new safety rules were needed in labs",
    2: "How fast will the results arrive, and how cheap is the test compared with other apps?"
  } },
  "lbi2": { q: {
    3: "Because DNA has only one strand, which simply splits into two equal halves when a cell needs a new copy of it"
  } },
  "lbi3": { q: {
    2: "Yes; people from different countries share almost none of their DNA.",
    3: "Because mice turned out to have no DNA at all, so scientists had nothing to compare human genes with",
    4: "To decide which parent is to blame for the illness and which one should pay for treatment"
  }, x: {
    0: "Trust it completely, because each personality trait is controlled by one single gene that a test can read exactly"
  } },
  "lbi4": { q: {
    1: "The treatment was too cheap, so drug companies complained that they would lose money.",
    2: "Any gene editing is fine as long as the family agrees to pay for it.",
    3: "The guide RNA makes the cut slower, so that the cell has more time to repair itself"
  }, x: {
    0: "Embryos have no DNA of their own yet, so editing them cannot change anything about how tall the child grows"
  } },
  "lbi5": { q: {
    0: "Blood never moves; it simply stays where it is made.",
    1: "He found a new organ in the chest that makes all of the body's blood.",
    2: "Reject every old idea, since old ideas are usually wrong.",
    3: "The valves made new blood inside the veins whenever the heart beat faster",
    4: "About 5 liters, the same as the body's total blood"
  }, x: {
    0: "That is right: blood is made only by the heart from food, so eating more makes the heart produce more blood"
  } },
  "lbi6": { q: {
    0: "He lost his arm in a hunting accident deep in the northern forest.",
    3: "It showed that food never changes inside a glass, so the stomach must grind it up instead",
    4: "Make joining part of the job, so that every single worker takes part and the results are complete"
  }, x: {
    0: "The stomach never touches food at all; digestion only happens in the mouth while chewing",
    1: "Saliva, which is swallowed together with the food and keeps working in the stomach"
  } },
  "lbi7": { q: {
    2: "Buy it right away, because yogurt always fixes mood problems within days.",
    3: "The antibiotics feed C. diff directly, so it grows much faster than other bacteria"
  }, x: {
    0: "There are no bacteria in us at all, so the headline is simply wrong about everything",
    1: "In the blood and inside the heart muscle"
  } },
  "lbi8": { q: {
    0: "Nothing was different from other people's brains, so years of driving had no effect at all.",
    1: "To sell them new maps and GPS devices for their taxis, since the team was paid by a map company.",
    2: "Never walk anywhere new, and always use GPS on every trip so he never gets lost at all.",
    3: "The scanner was broken during the first study, so all of the brain images were blurry and had to be thrown away",
    4: "She will forget everything else she knows, because the brain has no room left for anything but the piano"
  }, x: {
    0: "Compare only the app's best and most active users with people who have never used it at all, and ask them how they feel"
  } },
  "lbi9": { q: {
    2: "Vaccines only work on cows, so the boy is right to doubt that they could ever protect a human from any disease.",
    3: "To cure his cowpox, which had made him very ill for weeks",
    4: "His blood has no white cells at all, so the measles virus cannot find anything to attack anywhere in his body"
  }, x: {
    0: "It caused no symptoms at all, so people never noticed it, and the virus slowly disappeared by itself without any vaccine or any help from doctors",
    1: "To digest food in the gut and keep the stomach and intestines healthy and clean"
  } },
  "lbi10": { q: {
    0: "Peanuts grew only in Britain, so children living in Israel had never even seen any.",
    1: "Only adults could be helped; babies were much too young for anything to change.",
    3: "To make the study cheaper and faster, since choosing the groups by hand would take the doctors a very long time to do properly",
    4: "Ban the snack in one city right away and simply wait to see whether the number of allergies goes down over the next few years"
  }, x: {
    0: "Avoiding peanut is always best for every baby at every age",
    1: "A broken bone that heals slowly because the body does not have enough calcium in it"
  } },
  "lbi11": { q: {
    1: "Make the whole living virus, so the body can fight the real thing directly",
    2: "Give up after the first no, since the experts on panels are usually right.",
    3: "Because DNA is made of protein, and mRNA cannot touch or change any protein in the cell",
    4: "An antibiotic, because it kills every kind of germ quickly, viruses included, and can be made in a single day"
  }, x: {
    0: "mRNA is made of DNA, so after the shot it simply joins your own genes and replaces some of them for good, for the rest of your life",
    1: "Fat from the stomach to the liver, where it is stored for later use"
  } },
  "lbi12": { q: {
    0: "Loud music and a big breakfast eaten early",
    1: "Nothing changed at all; students just went to bed later at night.",
    2: "Skip sleep completely on the first night and drink lots of coffee.",
    3: "They eat too much sugar late at night, which keeps their brains wide awake for hours",
    4: "Sleep with bright lights on all day long, so that her body thinks it is still daytime"
  } },
  "lbi13": { q: {
    1: "The postmen asked him to study them too, since they walked a lot every day.",
    2: "Sit still as much as possible at the desk to save energy for her work.",
    3: "It proved that the drivers ate much less than the conductors did, so food alone explained the whole difference in heart attacks",
    4: "How much does a dog cost to buy, and how much does it cost to feed and care for each year?"
  }, x: {
    0: "Sit still all day long to rest the heart, and then do one very long, hard workout only on the weekends",
    1: "A simple mistake in arithmetic that is made when all of the results are added up at the end of a study"
  } },
  "lbi14": { q: {
    0: "She never really smoked; the whole story was invented later.",
    3: "Because old people have no genes left that still work, so genes cannot explain anything at all about how long a person lives",
    4: "Diet never matters at all, so anyone can eat fried food every day and still expect to live a long life"
  }, x: {
    0: "Ads cannot legally use photos of very old people.",
    1: "They all turn into fat cells that store extra energy for later"
  } }
}, {
  "lbi1": { q: {
    1: "細胞が小さすぎて、そのころの顕微鏡ではよく見えなかったこと。",
    3: "顕微鏡なしでも目で見えるほど大きかったので、ウイルスにかかったかどうかを、だれでもすぐに見分けられたから",
    4: "会社の弁護士と病院の院長が同意すればよく、ミナ本人にたずねる必要はもうない"
  }, x: {
    0: "ボランティアの勤め先にたずね、会社が許せば、本人には何も言わずにだ液を集めて、すぐに調べる",
    1: "細胞が研究者にとって危険だとわかったので、研究室で安全に細胞をあつかうための新しい決まりが必要になったから",
    2: "検査の結果がどれくらい速く届き、ほかのアプリより安く、使いやすいかどうか"
  } },
  "lbi2": { q: {
    2: "チームのデータとして、だまって使い、だれにも何も言わない。"
  } },
  "lbi3": { q: {
    3: "計画が予定の年までに終わらず、半分ほどの遺伝子しか数えられなかったから"
  }, x: {
    0: "すべて信じてよい。性格はそれぞれたった1つの遺伝子で決まり、検査でそれを正確に、まちがいなく読みとれるから"
  } },
  "lbi4": { q: {
    0: "昔から使われてきた、かぜの薬の作り方",
    1: "治療が安すぎて、大きな薬の会社がもうからないと強く文句を言ったから。",
    2: "家族がお金をはらって同意すれば、どんな遺伝子編集も、どの段階でしてもよい。",
    3: "ガイドが切るのをわざとおそくして、細胞が自分できずを直すための時間をつくるため"
  }, x: {
    0: "背の高さは遺伝子とまったく関係がないので、受精卵を編集しても何も変わらず、危険もまったくない"
  } },
  "lbi5": { q: {
    0: "血は心臓からぐるぐるとからだを何度もめぐっている。",
    1: "胸の中に、からだの血をすべて作る、新しい大きな臓器を自分で見つけた。",
    3: "弁が静脈の中で新しい血を作り、それを心臓に送っていたから",
    4: "約5リットル。からだにある血の量とちょうど同じくらいで、それ以上はふえない"
  }, x: {
    0: "それは正しい。血を作るのは心臓だけで、食べ物が多ければ多いほど、心臓が新しい血をたくさん作る"
  } },
  "lbi6": { q: {
    0: "森の事故で、うでを一本失い、そのあと医者になった。",
    1: "胃はおもに筋肉の力で、食べ物を細かくすりつぶしているだけ。",
    3: "コップの中では食べ物がまったく変わらないと示し、胃がすりつぶしているとはっきり分かったから",
    4: "参加を仕事の一部にして、全員が出るようにし、データがそろうようにする"
  }, x: {
    0: "消化は心臓で起きるので、胃は食べ物にまったくふれず、ためておくだけ",
    1: "だ液と、いっしょに飲みこんだ水のまざったもの"
  } },
  "lbi7": { q: {
    3: "抗生物質が胃酸をとても強くして、腸の中の悪い細菌だけをどんどんふやしてしまうから"
  }, x: {
    0: "からだには細菌がまったくいないので、見出しは全部うそ"
  } },
  "lbi8": { q: {
    0: "海馬がまったくなく、そのかわりにほかの場所がずっと大きかった。",
    1: "地図の会社にたのまれて、タクシーで使う新しい地図を売るため。",
    2: "新しい場所には歩いて行かず、いつもかならず GPS を使う。",
    3: "最初の研究では女性の運転手だけを調べたので、男性の運転手については何もわからず、くらべられなかったから",
    4: "ピアノの練習のせいで、脳のほかの場所がどこもだんだん小さくなってしまう"
  } },
  "lbi9": { q: {
    0: "乳しぼりの女性は、ほかの人よりいつも病気がちだった。",
    1: "ワクチンを最初に作ったイギリスの医者の名前",
    2: "ワクチンは牛にしか効かないので、人にはまったく意味がない。"
  }, x: {
    0: "天然痘は毎年形が変わったので、医者は毎年新しいワクチンを作って、なんとか追いつくことができたからだ",
    1: "血の中で、酸素と栄養をからだのすみずみの細胞まで、休まず運びつづけること"
  } },
  "lbi10": { q: {
    0: "アレルギーはどこの国でも、もうほとんど消えていて、ナッツを食べても何も起きなくなっていた。",
    2: "リスクは気にせず、医者にも聞かずに、何も考えずにピーナッツをたくさんあげる。",
    3: "研究を安く速くするため。医者が手で組を分けると、時間がかかりすぎて、お金もずっと多くかかってしまうから",
    4: "すぐに指針を変え、そのおかしをどこの町でも売らないようにして、来年のアレルギーの数を見る"
  }, x: {
    1: "骨が折れて、カルシウムが足りないためになかなか治らないこと"
  } },
  "lbi11": { q: {
    0: "ウイルスが小さすぎて、そのころの研究室の顕微鏡ではまったく見えなかった。",
    1: "ウイルス全体をまるごと作り、からだがそれと直接たたかうようにする",
    3: "ワクチンが細胞から核を取りのぞいてしまうので、DNAがなくなるから",
    4: "抗生物質。どんな病原体もウイルスもすぐに殺せて、工場で1日あれば作れるから"
  }, x: {
    0: "細胞は遺伝子をまったく読めないので、ワクチンで何を入れても、からだの中では何も起こらず、何も変わらない",
    1: "酸素とブドウ糖を、肺と腸から全身の細胞へ"
  } },
  "lbi12": { q: {
    1: "学校がしばらく閉まり、生徒はみな家で勉強した。",
    2: "最初の夜はまったくねないで、ずっと起きている。",
    3: "脳に時計がまったくなく、自分でねる時間を決められないので、毎晩ねる時間がばらばらになるから",
    4: "ねる直前にコーヒーを2杯飲んで、体をしっかり起こしておく"
  }, x: {
    0: "夜にも授業を足して、学校で勉強する時間をもっとふやす"
  } },
  "lbi13": { q: {
    1: "バスが急に止まってしまい、運転手を調べることがまったくできなくなったから。",
    3: "制服がきつすぎて、それが運転手の心臓発作を起こしていたとわかり、制服をもっと大きくすれば、発作をすべて防げると考えたから",
    4: "犬はいくらするか。毎月のえさ代や病院代、散歩の道具代は、ぜんぶでいくらかかるか"
  }, x: {
    0: "ふだんはずっと座っていて、月に1回だけ、3時間まとめてはげしく運動して取りもどす",
    1: "研究の終わりに結果を足すときに、だれかがうっかりまちがえた、ただの計算のまちがいのこと"
  } },
  "lbi14": { q: {
    0: "たばこは長生きに役立つと、彼女の一生がはっきり示したから。",
    2: "何もしないで、よい運と、親からもらったよい遺伝子が助けてくれるのをただ待つ",
    3: "人はみんなまったく同じ遺伝子を持っているので、どれだけ長く生きるかのちがいは遺伝子からは生まれないから",
    4: "あげものは長生きのもとなので、毎日たくさん食べるとよいと言える。おじいさんがその証拠だ"
  }, x: {
    1: "新しい臓器になって、からだの中でどんどんふえていき、若がえる"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('bio110', '2027-03', {
  "lbi1": {"now":["A clinic asks you to sign a form before your blood sample can be used for research.","HeLa cells helped make vaccines, but were taken without consent. Consent and fair benefit for donors are still central to medical research."],"nowj":["クリニックが、血液の標本を研究に使う前に同意書へのサインを求める。","HeLa細胞はワクチン作りに役立ったが、同意なしに取られた。提供者の同意と公平な見返りは今も、医学研究の中心にある。"]},
  "lbi2": {"now":["A team paper lists many authors, and people argue about who deserves credit.","Franklin's Photo 51 was key to the DNA structure, but she got little credit at the time. Fair credit for every contributor is still an issue in science."],"nowj":["チームの論文に多くの著者が並び、だれの手柄かが議論になる。","フランクリンの写真51はDNAの構造に欠かせなかったが、当時ほとんど評価されなかった。すべての貢献者を正しく評価することは今も科学の課題だ。"]},
  "lbi3": {"now":["A doctor orders a genetic test to choose the right cancer drug for a patient.","The Human Genome Project read our DNA, and costs have since fallen sharply. Genome data still makes personalized medicine possible."],"nowj":["医者が、患者に合うがんの薬を選ぶため遺伝子検査を指示する。","ヒトゲノム計画はDNAを読み、その後費用は大きく下がった。ゲノムのデータは今も、一人ひとりに合う医療を可能にする。"]},
  "lbi4": {"now":["A new treatment edits patients' own cells to cure a blood disease.","CRISPR came from a bacterial defense against viruses. It still raises hopes for cures and hard questions about editing embryos."],"nowj":["新しい治療が、患者自身の細胞を編集して血液の病気を治す。","CRISPRは、細菌がウイルスから身を守るしくみから生まれた。今も治療への期待と、受精卵の編集というむずかしい問いを生む。"]},
  "lbi5": {"now":["A smartwatch measures your heart rate and how much blood flows each minute.","Harvey used simple math to show blood must circulate rather than be used up. Measuring and calculating still overturns old beliefs in medicine."],"nowj":["スマートウォッチが心拍と1分あたりの血の流れをはかる。","ハーヴィーは簡単な計算で、血は使い切られずめぐると示した。測って計算することは今も、医学の古い考えをくつがえす。"]},
  "lbi6": {"now":["A patient swallows a tiny camera capsule so doctors can see inside the gut.","Beaumont studied digestion through St. Martin's wound, without real consent. Seeing inside the body is still powerful, but ethics must come with it."],"nowj":["患者が小さなカメラのカプセルを飲み、医者が腸の中を見る。","ボーモントはセント・マーティンの傷から消化を調べたが、本当の同意はなかった。体の中を見ることは今も強力だが、倫理がともなう必要がある。"]},
  "lbi7": {"now":["Yogurt and supplements are sold with claims about \"good bacteria.\"","Gut microbes are about as many as our own cells and affect digestion and health. Science on the microbiome is still growing, so claims need checking."],"nowj":["ヨーグルトやサプリが「善玉菌」の効果をうたって売られる。","腸の微生物はおよそ自分の細胞と同じ数で、消化や健康に関わる。腸内細菌の科学は今も発展中なので、宣伝は確かめる必要がある。"]},
  "lbi8": {"now":["An older adult learns a new language or instrument and their memory improves.","London taxi drivers' brains grew in the area for spatial memory. The adult brain can still change with practice."],"nowj":["年をとってから新しい言葉や楽器を学び、記憶がよくなる。","ロンドンのタクシー運転手の脳は、空間の記憶の部分が大きくなっていた。大人の脳も今も、練習で変わりうる。"]},
  "lbi9": {"now":["You get a flu shot or a booster before winter.","Jenner used cowpox to protect against smallpox, the first vaccine. Vaccines still train the immune system before the real disease arrives."],"nowj":["冬の前に、インフルエンザの予防接種や追加接種を受ける。","ジェンナーは牛痘で天然痘を防ぎ、最初のワクチンを作った。ワクチンは今も、本物の病気が来る前に免疫をきたえる。"]},
  "lbi10": {"now":["Parents are told to introduce small amounts of peanut early to their baby.","The LEAP study showed early peanut exposure cut allergies sharply, reversing old advice. Medical advice still changes when good trials test it."],"nowj":["親が、赤ちゃんに早めに少量のピーナッツを食べさせるよう言われる。","LEAP研究は、早くピーナッツにふれるとアレルギーが大きく減ると示し、昔の助言をくつがえした。医学の助言は今も、よい試験で変わる。"]},
  "lbi11": {"now":["A researcher keeps working on an unpopular idea despite rejected grants.","Karikó's mRNA work was ignored for years, then made COVID-19 vaccines possible. Persistence on neglected ideas can still pay off."],"nowj":["研究費をことわられても、人気のない考えを研究し続ける研究者がいる。","カリコーのmRNAの研究は何年も無視されたが、新型コロナのワクチンを可能にした。見放された考えを続けることは今も実を結びうる。"]},
  "lbi12": {"now":["After flying across time zones, you feel tired and hungry at odd hours.","Every cell has a clock that follows light and dark. Jet lag and night shifts still upset this inner rhythm."],"nowj":["時差のある国へ飛んだあと、変な時間に眠くなったりおなかがすいたりする。","細胞はどれも、光と暗さに合わせる時計を持つ。時差ぼけや夜勤は今も、この体のリズムをくずす。"]},
  "lbi13": {"now":["Office workers use standing desks or take walking breaks.","Bus conductors who climbed stairs had fewer heart attacks than drivers who sat. Moving during the day still protects the heart."],"nowj":["会社員が立って使う机を使ったり、歩く休憩をとったりする。","階段を上り下りする車掌は、座ったままの運転手より心臓発作が少なかった。日中に動くことは今も心臓を守る。"]},
  "lbi14": {"now":["News reports on \"blue zones\" where many people live past 100.","Calment's 122 years were rare, and long life depends on genes, habits and chance. Healthy years still matter more than record age."],"nowj":["100歳をこえる人の多い「ブルーゾーン」がニュースになる。","カルマンの122年はまれで、長生きは遺伝、習慣、運で決まる。記録の年齢より、健康な年数のほうが今も大事だ。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('bio110', '2027-03', {"lbi7":{"0":["For years, textbooks said bacteria in your body outnumber your own cells ten to one. In 2016 a team recounted: about 38 trillion bacteria and about 30 trillion human cells. What should a careful reader take from this?","The ratio is about one to one, and even textbook numbers can be wrong.",["Bacteria outnumber us 100 to one.","Human cells outnumber bacteria ten to one, so the bacteria hardly matter for our health.","The body has no bacteria."],"38 trillion to 30 trillion is roughly one to one; the old figure was repeated for years without being checked."]},"lbi10":{"1":["Jewish children in Britain had about ten times more peanut allergy than Jewish children in Israel, where babies often eat a soft peanut snack early. Which study would best test whether early peanut prevents allergy?","Randomly assign high-risk babies to eat or avoid peanut food, then compare.",["Ask adults with allergies what they ate as babies.","Compare the two countries again with many more children from many more families.","Give peanuts only to allergic babies."],"The LEAP study did this; eating peanut food early cut peanut allergy by more than 80 percent."]}}, {"lbi7":{"0":["何年も、教科書は、体の細菌は自分の細胞の10倍いると書いてきた。2016年にあるチームが数え直すと、細菌は約38兆、人の細胞は約30兆だった。注意深い読み手は、ここから何を学ぶ？","だいたい1対1で、教科書の数字でもまちがうことがある。",["細菌は人の100倍いる。","人の細胞が細菌の10倍いるので、細菌は健康にほとんど関係ない。","体に細菌はいない。"],"38兆と30兆は、だいたい1対1。古い数字は、確かめられないまま何年もくり返されていた。"]},"lbi10":{"1":["イギリスのユダヤ系の子どもは、イスラエルのユダヤ系の子どもより、ピーナッツアレルギーが約10倍多かった。イスラエルでは赤ちゃんが早くからやわらかいピーナッツのおかしを食べる。早いピーナッツがアレルギーを防ぐかを確かめるのに、いちばんよい研究は？","リスクの高い赤ちゃんを、食べる組とさける組に無作為に分けてくらべる。",["アレルギーのある大人に、赤ちゃんのころ何を食べたか聞く。","2つの国を、もっと多くの家族の、もっと多くの子どもで、もう一度くらべ直してみる。","アレルギーの赤ちゃんだけに食べさせる。"],"LEAP 研究はこうした。早くピーナッツの食べ物を食べると、アレルギーは80パーセント以上へった。"]}});
