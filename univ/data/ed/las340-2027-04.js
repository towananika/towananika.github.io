/* LAS 340 記憶と社会 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜330 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを18、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、1・5・8・11講は2つ。合わせて18。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las340u1・las340u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・比べる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（バートレット「民話の再生の実験」（1920年、Folk-Lore）・コールグローブ「個人の記憶」（1899年、American Journal of Psychology）・
     『ヘレンニウスへの修辞学』第3巻の記憶の部分・クインティリアヌス『弁論家の教育』第11巻第2章・アウグスティヌス『告白』第10巻・
     フィヴァシュほか「知ってる？」（2010年）・デュルケーム『宗教生活の原初形態』第3部第4章「記念の儀礼」・
     1945年8月15日の終戦の詔書の放送（米国の当時の英訳）・安倍首相の戦後70年談話（2015年）・文在寅大統領の光復節の演説（2017年）・
     習近平国家主席の抗日戦争勝利70年の演説（2015年）・ラスキン『建築の七燈』第6章「記憶の燈」・アウシュヴィッツ博物館の歴史・ヴェネツィア憲章（1964年）・
     マヤ・リンのベトナム戦争戦没者慰霊碑の応募文（1981年）・ゲルツのハールブルクの「反ファシズムの碑」・つまずきの石の問いと答え・
     ベルリンの「虐殺されたヨーロッパのユダヤ人のための記念碑」・米国立公園局のよくある問い・南アフリカの真実和解委員会の報告書第1巻第5章と1995年の法・
     ドイツ・フランス共通歴史教科書についてのゲオルク・エッカート研究所の論文（2009年）・日本被団協のノーベル平和賞講演と授賞式の演説（2024年）・
     米国オーラル・ヒストリー協会の原則・南カリフォルニア大学ショア財団の「証言の次元」・ジェンキンソン『文書館の管理の手引き』（1922年）第1部・
     韓国国立中央図書館の朝鮮王朝実録の説明・欧州の第29条作業部会の指針（2014年）・欧州データ保護会議の指針5/2019・GDPR 第17条・
     ブッシュ「われわれが考えるように」（1945年）・ニーチェ「生にとっての歴史の利害について」（1874年、英訳））と
     📘 教科書（OpenStax の Introduction to Behavioral Neuroscience 18.1・18.3・18.4・Lifespan Development 3.4・15.3・
     Introduction to Anthropology 15.4・World History Vol. 2 13.2・14.2・14.4・14.5・Foundations of Information Systems 2.1・6.3 の節と章末の問い）と、心理学の開かれた教科書 NOBA の3つの章（記憶・目撃証言・忘却）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事は約150語/分、
     古い原典・報告・論文・法は約120語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（エビングハウスと W・ジェイムズ『心理学原理』第16章は PSY 101・PHI 205 など、ミュンスターバーグ「証人の記憶」は PSY 101、
     プラトン『パイドロス』は LAS 140・LAS 150、『告白』第11巻は LAS 280、クインティリアヌス第1・12巻は LAS 140・LAS 170、
     Psychology 2e 8章、Introduction to Anthropology 2.4・6.4・11.2・13.4・15.8、Introduction to Sociology 14章、World History Vol. 2 13.4・13章と14章の理解をたしかめる問い、
     Lifespan Development 3章の復習の問いは PSY 101・ANT 110・KOR 101・JPN 101・LIN 110・LAS 320 など）。
     有料・正規の写しが見つからないもの、自動の取得を止めているもの（バートレット『想起』1932年・ナイサーとハーシュ1992・ヘンケル2014・ウェグナー1987・
     アスマン1995・ノラ1989・ドレスラーほか2017・EU 司法裁判所 C-131/12 の判決・マイヤー＝ショーンベルガー2007・パーカーほか2006・国連特別報告者のスペインの報告・
     済州4・3事件の真相調査報告書）は文献だけにした。昔の本は、その時代の見方もふくめて読み、今の考えとくらべる。 */
(() => {
  const ID = 'las340', ED = '2027-04', PM = 10;
  const BK = {
    bn: ['OpenStax Introduction to Behavioral Neuroscience', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/'],
    ls: ['OpenStax Lifespan Development', 'https://openstax.org/books/lifespan-development/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    wh: ['OpenStax World History Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/'],
    fis: ['OpenStax Foundations of Information Systems', 'https://openstax.org/books/foundations-information-systems/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { mc: 'Multiple Choice', fb: 'Fill in the Blank', rq: 'Review Questions', cy: 'Check Your Understanding Questions', ar: 'Application and Reflection Questions', ct: 'Critical Thinking Questions', eq: 'Essay Questions' };
  const QS = { mc: 'multiple-choice', fb: 'fill-in-the-blank', rq: 'review-questions', cy: 'check-your-understanding-questions', ar: 'application-and-reflection-questions', ct: 'critical-thinking-questions', eq: 'essay-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const NB = 'https://nobaproject.com/modules/';
  const LC = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/';
  const GEI = 'https://repository.gei.de/bitstreams/';
  const D = {
    las340u1: {
      w: [null,
        'Bartlett used the word schema for the organized knowledge of what a story, a meal or a battle normally looks like. When a detail is missing, we fill it from the schema, which is why remembering is efficient and also why it bends toward the normal.',
        'His students’ retellings became shorter, more familiar and more "sensible" each time, even though nobody tried to change the story. That pattern fits a memory that is rebuilt from fragments and expectations, not a recording that is played back.',
        null,
        'Schemas let us store the gist and rebuild the rest, so memory is quick and light. The price is that strange details are dropped or turned into ordinary ones, so the memory drifts toward what one’s own culture finds normal.'],
      wj: [null,
        'バートレットは、話・食事・戦いがふつうどんな形かについてのまとまった知識を、スキーマと呼んだ。細かいところが欠けていると、スキーマからうめる。だから思い出すことは手早いが、同時に「ふつう」の方へ曲がる。',
        '学生の語りなおしは、だれも話を変えようとしていないのに、回をかさねるごとに短く、なじみのある、「すじの通った」ものになった。この形は、再生される録画ではなく、かけらと予想から組み立てなおされる記憶に合う。',
        null,
        'スキーマがあるので、あらすじだけをしまい、残りは組み立てなおせる。だから記憶は速くて軽い。そのかわり、見なれない細部は落ちるか、ふつうのものに変えられる。記憶は自分の文化がふつうと思う方へずれていく。'],
      r: {
        0: ['A class plays a game of "telephone" with a short folk tale from a faraway island: each student retells the story to the next. In the tale a fisherman talks with a turtle spirit and is given a strange shell. By the tenth retelling, which change would Bartlett most expect?',
          'The spirit has dropped out or become something ordinary, and the story is shorter and more familiar',
          ['The story has become longer, with more spirits and stranger details', 'The story is exactly the same, because each student heard it only a minute ago', 'The story has become a list of unconnected words'],
          'In Bartlett’s serial reproduction, each person worked on the version of the person before. Strange elements with no clear place in the plot dropped out early (the ghosts vanished in every series), and unfamiliar things were turned into familiar ones. The tale becomes shorter and easier for the retellers’ culture to accept.'],
        3: ['A student from a city that has never had snow retells a Korean winter story. The original mentions an "ondol floor" and "kimjang" (making kimchi together for winter). Which retelling would best show what Bartlett called familiarisation?',
          '"They sat on a heated floor" and "they cooked food together" replace the unfamiliar words',
          ['The student copies "ondol" and "kimjang" exactly, with footnotes', 'The student forgets the whole story within one minute', 'The student adds three more Korean words that were not in the story'],
          'Bartlett found that unfamiliar objects linked to something familiar were not dropped but transformed: canoes became boats, paddling became rowing, a "bush-cat" became a cat. The unfamiliar is turned into the nearest familiar thing so it can be accepted "without uneasiness".']
      },
      rj: {
        0: ['クラスで、遠い島の短い民話を使って「伝言ゲーム」をする。1人ずつ次の人に話を語りなおす。話の中で、漁師がカメの霊と話し、ふしぎな貝をもらう。10人めの語りなおしで、バートレットがいちばん予想する変化は？',
          '霊が消えるか、ふつうのものになり、話は短く、なじみのあるものになっている',
          ['話が長くなり、霊もふしぎな細部もふえている', '話はまったく同じ。どの学生も1分前に聞いたばかりだから', '話がつながりのないことばの並びになっている'],
          'バートレットの順送りの再生では、1人ひとりが前の人の話をもとに語った。すじの中で場所のはっきりしないふしぎな部分は早く落ちた（どの列でも幽霊は消えた）。見なれないものは、なじみのあるものに変えられた。話は短くなり、語る人の文化が受け入れやすい形になる。'],
        3: ['雪の降ったことのない町の学生が、韓国の冬の話を語りなおす。もとの話には「オンドルの床」と「キムジャン」（冬にそなえてみんなでキムチをつけること）が出てくる。バートレットのいう「なじませ」をいちばんよく示す語りなおしは？',
          '「あたたかい床にすわった」「みんなで料理をした」が、見なれないことばのかわりに入る',
          ['「オンドル」「キムジャン」をそのまま写し、注をつける', '1分のうちに話をまるごと忘れる', '話になかった韓国語を3つ足す'],
          'バートレットは、なじみのあるものと結びつく見なれないものは、落ちずに形を変えることを見つけた。カヌーはボートに、こぐ（パドル）はオールでこぐに、「やぶネコ」はネコになった。見なれないものは、いちばん近いなじみのものに変えられ、「落ちつかなさなしに」受け入れられる。']
      },
      x: [['In his 1920 paper on the reproduction of folk-stories, what happened to the ghosts in "The War of the Ghosts" during serial reproduction?',
          'All mention of ghosts dropped out almost immediately in every series, even though the title named them',
          ['The ghosts became the main characters of every version', 'The ghosts were turned into soldiers of the British army', 'Only children dropped the ghosts; teachers kept them'],
          'Bartlett writes that the ghosts were meant to be central, but his readers, students and teachers at a university, could not see why they were there. An incident that could not explain itself and had no stated link to the main thread simply disappeared, despite the title.'],
        ['Which three principles of transformation does Bartlett name in his 1920 paper?',
          'Familiarisation, rationalisation and dominance',
          ['Encoding, storage and retrieval', 'Attention, repetition and reward', 'Recording, playback and deletion'],
          'Familiarisation turns the unfamiliar into the familiar; rationalisation adds reasons so the material "may be accepted without uneasiness"; dominance lets one over-potent detail take over the whole story. The first two, he says, come from one tendency: to make material acceptable without question.'],
        ['According to the behavioral neuroscience textbook (18.1), what happens to a memory each time it is retrieved?',
          'It becomes temporarily open to change and must be stored again (reconsolidation)',
          ['It is played back exactly, like an old film', 'It is deleted and replaced by a new memory', 'It moves permanently into working memory'],
          'The textbook says recall "is not a passive process, like playing back an old movie". In rat studies, blocking protein synthesis right after a memory was recalled weakened it. This is a brain-level match for Bartlett’s idea that remembering is rebuilding.']],
      xj: [['1920年の民話の再生についての論文で、順送りの再生のあいだ、「幽霊たちの戦い」の幽霊はどうなった？',
          'どの列でも、題に幽霊とあるのに、幽霊のことはほとんどすぐに消えた',
          ['どの版でも幽霊が主人公になった', '幽霊はイギリス陸軍の兵士に変えられた', '子どもだけが幽霊を落とし、先生は残した'],
          'バートレットは、幽霊は話の中心のはずだったが、読み手（大学の学生と教員）にはなぜそこにいるのかわからなかったと書く。それだけで説明がつかず、すじと結びつく理由も書かれていない出来事は、題にあっても消えた。'],
        ['バートレットは1920年の論文で、変化のどんな3つの原理を挙げる？',
          'なじませ・すじ通し・支配',
          ['記銘・保持・想起', '注意・くりかえし・ほうび', '録画・再生・消去'],
          'なじませは見なれないものをなじみのものに変える。すじ通しは理由を足して「落ちつかなさなしに受け入れられる」ようにする。支配は、強すぎる1つの細部が話全体をのっとる。前の2つは、材料を問いなしに受け入れられる形にする1つの傾きから来る、と彼は言う。'],
        ['行動神経科学の教科書（18.1）によると、記憶は思い出すたびにどうなる？',
          'いっとき変わりうる状態になり、もう一度しまいなおされる（再固定）',
          ['古い映画のように、そのまま再生される', '消されて、新しい記憶におきかえられる', 'ずっと作業記憶に移る'],
          '教科書は、思い出すことは「古い映画を再生するような受け身のことではない」と書く。ネズミの研究では、思い出した直後にタンパク質をつくるのを止めると、記憶が弱まった。思い出すことは組み立てなおすことだ、というバートレットの考えに、脳のレベルで合う。']],
      f: { tm: 'Example: "I asked my mother and my uncle, separately, about my grandfather’s 70th birthday. My mother remembered the speech and who cried; my uncle remembered the restaurant, the bill and the traffic. Each dropped what the other found central. My mother’s schema of a family party is about feelings; my uncle’s is about organizing. Neither is lying. Like Bartlett’s students, each rebuilt the day from fragments plus what a ‘birthday party’ normally means to them."',
        tmj: '例：「祖父の70歳の誕生日について、母とおじに別々に聞いた。母はあいさつとだれが泣いたかを覚えていた。おじは店と支払いと道の混みぐあいを覚えていた。どちらも、相手が中心だと思うことを落としていた。母の家族の集まりのスキーマは気持ちについて、おじのは段取りについてのもの。どちらもうそはついていない。バートレットの学生のように、2人ともかけらと、自分にとって「誕生日の集まり」がふつう意味するものから、その日を組み立てなおしたのだ。」',
        refs: ['F. C. Bartlett (1932), Remembering: A Study in Experimental and Social Psychology, Cambridge University Press', 'F. Boas (1901), Kathlamet Texts, Bureau of American Ethnology Bulletin 26 ("The War of the Ghosts")', 'K. Nader, G. E. Schafe and J. E. LeDoux (2000), Fear memories require protein synthesis in the amygdala for reconsolidation after retrieval, Nature 406, 722–726'] },
      ...RD(src('F. C. Bartlett (1920), "Some Experiments on the Reproduction of Folk-Stories", Folk-Lore 31(1), 30–47', 'F・C・バートレット「民話の再生についての実験」（1920年、Folk-Lore 31巻1号、30〜47ページ）', 'https://archive.org/details/bartlett-folk-stories-urban-legend-1920-cambridge', 48,
          'How did Bartlett run his experiments (how many readings, how long before the first reproduction)? Find his examples of omission and transformation, and his three principles. Which of them do you see in the way news is retold on social media?',
          'バートレットは実験をどう進めたか（何回読み、最初の再生まで何分か）。落とすことと変えることの例、そして3つの原理をさがそう。SNS でニュースが語りなおされるとき、そのどれが見えるか。'),
        tb('bn', '18.1', 'Memory is Classified Based on Time Course and Type of Information Stored', '18-1-memory-is-classified-based-on-time-course-and-type-of-information-stored', 43,
          'Follow the path from sensory memory to working memory to long-term memory. What are consolidation and reconsolidation? What does the case of Henry Molaison show about different kinds of memory?',
          '感覚記憶から作業記憶、長期記憶への道すじをたどろう。固定と再固定とは何か。ヘンリー・モレゾンの例は、記憶の種類のちがいについて何を示すか。'),
        qp('bn', 18, 'fb', 'Fill in the blanks for the chapter, then write one sentence linking "reconsolidation" to Bartlett’s experiments.', '章の穴うめの問いに答え、「再固定」とバートレットの実験を結ぶ文を1つ書こう。')),
      px: [['What is a schema, in Bartlett’s sense?', 'Organized knowledge of what things normally look like, used to fill gaps when remembering.', 'What a story usually looks like.'],
        ['What is serial reproduction?', 'Each person retells the version of the person before, like a chain.', 'Telephone game.'],
        ['Give two of Bartlett’s examples of transformation.', 'Canoes became boats; a bush-cat became a cat (also paddling to rowing, pea-nut to acorn).', 'Unfamiliar to familiar.'],
        ['Why did the ghosts drop out of the story?', 'Readers could not see why they were there; an incident with no clear link to the plot was omitted.', 'No place in the plot.'],
        ['What is reconsolidation?', 'When a memory is retrieved it becomes changeable and is stored again.', 'Not a film.'],
        ['What did Henry Molaison lose after his 1953 surgery?', 'The ability to form new long-term (declarative) memories; skills could still be learned.', 'Hippocampus.']],
      pxj: [['バートレットのいうスキーマとは？', 'ものごとがふつうどんな形かについてのまとまった知識。思い出すときすきまをうめるのに使う。', '話のふつうの形。'],
        ['順送りの再生とは？', '1人ひとりが前の人の話を語りなおす、くさりのような方法。', '伝言ゲーム。'],
        ['バートレットの「変える」例を2つ挙げよう。', 'カヌーがボートに、やぶネコがネコに（パドルがオールに、ピーナツがドングリにも）。', '見なれないもの→なじみのもの。'],
        ['幽霊が話から消えたのはなぜ？', 'なぜいるのか読み手にわからず、すじとのつながりのない出来事は落とされたから。', 'すじに場所がない。'],
        ['再固定とは？', '思い出された記憶はいっとき変わりうる状態になり、またしまいなおされること。', '映画ではない。'],
        ['ヘンリー・モレゾンは1953年の手術のあと、何を失った？', '新しい長期の（ことばで言える）記憶をつくる力。技能はまだ学べた。', '海馬。']]
    },
    las340u2: {
      w: ['Brown and Kulik chose the name because such memories feel as if the moment had been photographed with a flash: where you were, who told you, what you were doing. The name describes how they feel, not how accurate they are.',
        'Comparing the next-morning notes with accounts 2.5 years later showed large changes, about a quarter wrong on every major detail, while confidence stayed high. Vividness and certainty did not protect the memories from change.',
        'Emotion makes an event feel vivid and important, so we rehearse it and feel sure of it. But studies of Challenger and 9/11 show these memories change like ordinary ones; feeling sure is not evidence of being right.',
        null,
        'A note, message or photo made at the time was not rebuilt later through retellings and schemas. That is why the lecture says written records made at the time are often more reliable than later certainty.'],
      wj: ['ブラウンとキューリックがこの名をえらんだのは、こうした記憶が、その瞬間をフラッシュでとった写真のように感じられるから（どこにいたか、だれが伝えたか、何をしていたか）。名前は感じ方をあらわしていて、正しさをあらわしてはいない。',
        '次の朝のメモと2年半後の話をくらべると、大きな変化があった（約4分の1は主なことがすべてちがった）。それでも自信は高いままだった。あざやかさも確かさも、記憶が変わるのを防がなかった。',
        '感情があると出来事はあざやかで大事に感じられ、何度も思い返し、確かだと感じる。しかしチャレンジャー号や9・11の研究では、この記憶もふつうの記憶のように変わった。確かだと感じることは、正しい証拠ではない。',
        null,
        'その時に書いたメモ・メッセージ・写真は、あとで語りなおしやスキーマによって組み立てなおされていない。だから講義は、その時の記録はあとからの確信より信頼できることが多いと言う。'],
      r: {
        3: ['A researcher wants to test whether people’s memories of hearing about a big earthquake are accurate. Which plan follows the logic of Neisser and Harsch’s Challenger study?',
          'Collect written accounts within a day of the quake, then ask the same people again years later and compare',
          ['Ask people once, ten years later, how sure they feel', 'Ask only the people who feel most confident', 'Wait until the event is forgotten, then ask what they remember'],
          'Neisser and Harsch asked students the morning after the explosion, then again about two and a half years later. Only a record made at the time lets you check a later memory; confidence alone cannot, because it stayed high even when the memory had changed.']
      },
      rj: {
        3: ['研究者が、大きな地震を知ったときの記憶が正しいかを調べたい。ナイサーとハーシュのチャレンジャー号の研究の考え方に合う計画は？',
          '地震から1日以内に書いた話を集め、何年かあとに同じ人にもう一度聞いてくらべる',
          ['10年後に一度だけ、どれくらい自信があるかを聞く', 'いちばん自信のある人にだけ聞く', '出来事が忘れられるまで待ち、それから何を覚えているかを聞く'],
          'ナイサーとハーシュは、爆発の次の朝と、約2年半後に学生に聞いた。あとの記憶をたしかめられるのは、その時の記録があるときだけ。自信だけではたしかめられない。記憶が変わっていても、自信は高いままだったから。']
      },
      x: [['In "Individual Memories" (1899), F. W. Colegrove asked 179 middle-aged and older people whether they recalled where they were when they heard that Lincoln was shot. What did he find, and how did he read it?',
          '127 gave full particulars (time, place, who told them) 33 years later, which he took as evidence of how lasting vivid experiences are',
          ['Almost nobody remembered, which he took as proof that emotion erases memory', 'All 179 gave identical accounts, which he took as proof of a shared newspaper story', 'He checked every account against police records and found them all false'],
          'Only answers with the time of day, the exact place and the informant counted as yes. Colegrove did not check the answers against records made in 1865. Later researchers such as Neisser asked exactly that question: vivid and detailed is not the same as accurate.'],
        ['According to Laney and Loftus’s module on eyewitness testimony, what did subjects do after being asked "How fast was the car going when it passed the yield sign?" about a slide that showed a stop sign?',
          'Many later picked the slide with a yield sign as the one they had seen',
          ['They all corrected the question and named the stop sign', 'They refused to answer any more questions', 'They remembered both signs side by side'],
          'This is the misinformation effect: wrong information given after an event, even in a single question, can change the memory of the event itself. The module notes that faulty eyewitness testimony appears in at least 75 percent of DNA exoneration cases.']],
      xj: [['「個人の記憶」（1899年）で F・W・コールグローブは、中年と年配の179人に、リンカーンが撃たれたと聞いたときどこにいたかを覚えているか聞いた。何がわかり、彼はそれをどう読んだ？',
          '127人が33年後も（時刻・場所・伝えた人を）くわしく答えた。彼はそれを、あざやかな体験が長く残る証拠と見た',
          ['ほとんどだれも覚えておらず、感情が記憶を消す証拠と見た', '179人全員が同じ話をし、新聞の同じ記事の証拠と見た', '1つひとつ警察の記録とくらべ、全部がまちがいだとわかった'],
          '時刻・正確な場所・伝えた人をふくむ答えだけを「はい」と数えた。コールグローブは、答えを1865年当時の記録とはくらべていない。のちのナイサーたちが問うたのはまさにそこだった。あざやかでくわしいことは、正しいこととは同じではない。'],
        ['レイニーとロフタスの目撃証言の章によると、一時停止の標識がうつったスライドについて「車がゆずれの標識を通ったとき、どれくらいの速さだった？」と聞かれた人は、そのあとどうした？',
          '多くの人が、見たのはゆずれの標識のスライドだと選んだ',
          ['全員が問いを正し、一時停止の標識だと言った', 'それ以上の問いに答えるのをこばんだ', '2つの標識をならべて覚えていた'],
          'これが誤情報効果。出来事のあとにあたえられたまちがった情報は、1つの問いだけでも、出来事そのものの記憶を変えうる。章は、DNA で無実がわかった事件の少なくとも75%に、まちがった目撃証言がかかわっていたと書く。']],
      f: { tm: 'Example: "I remembered hearing about the 2024 earthquake news at lunch with two friends, on my phone. But my messages show I first read it alone on the bus, and I told my friends at lunch. My memory merged two moments and moved me into the more social scene. I was very sure before I checked. Now I trust my own vivid memories less, and I keep a short diary on days when something big happens."',
        tmj: '例：「2024年の地震のニュースは、友だち2人と昼ごはんのときにスマホで知ったと覚えていた。でもメッセージを見ると、最初はバスの中で1人で読み、昼に友だちに話していた。記憶は2つの場面をまぜ、わたしを人のいる場面に移していた。たしかめる前は、とても自信があった。今は自分のあざやかな記憶を前より信じず、大きなことがあった日は短い日記をつけている。」',
        refs: ['R. Brown and J. Kulik (1977), Flashbulb memories, Cognition 5(1), 73–99', 'U. Neisser and N. Harsch (1992), Phantom flashbulbs: False recollections of hearing the news about Challenger, in E. Winograd and U. Neisser (eds.), Affect and Accuracy in Recall, Cambridge University Press', 'W. Hirst et al. (2015), A ten-year follow-up of a study of memory for the attack of September 11, 2001, Journal of Experimental Psychology: General 144(3), 604–623'] },
      ...RD(src('F. W. Colegrove (1899), "Individual Memories", American Journal of Psychology 10(2): pp. 228–230 (the questionnaire), 241–243 (false memories) and 247–249 (Lincoln)', 'F・W・コールグローブ「個人の記憶」（1899年、American Journal of Psychology 10巻2号）の228〜230ページ（問い）、241〜243ページ（まちがった記憶）、247〜249ページ（リンカーン）', 'https://archive.org/details/sim_american-journal-of-psychology_1899-01_10_2', 36,
          'Read Sonya Kovalevski’s worry in the opening. Which question asks for false memories, and what kinds did people report? How many of the 179 people could say where they heard that Lincoln was shot? What would you need to know before trusting their answers?',
          '最初のソフィア・コワレフスカヤの悩みを読もう。まちがった記憶をたずねるのはどの問いで、どんな例が出たか。179人のうち何人が、リンカーンが撃たれたと聞いた場所を言えたか。その答えを信じる前に、何を知る必要があるか。'),
        src('C. Laney and E. F. Loftus, "Eyewitness Testimony and Memory Biases", in R. Biswas-Diener and E. Diener (eds.), Noba Textbook Series: Psychology', 'C・レイニーと E・F・ロフタス「目撃証言と記憶のかたより」（NOBA 心理学の教科書）', NB + 'eyewitness-testimony-and-memory-biases', 27,
          'Find the stop-sign study, the "lost in the mall" study and the case of Ronald Cotton. What can police and courts do to reduce mistakes?',
          '一時停止の標識の研究、「ショッピングモールで迷子」の研究、ロナルド・コットンの事件をさがそう。警察や裁判所はまちがいをへらすために何ができるか。'),
        tb('bn', '18.3', 'Explicit Memories: Episodic and Semantic Memories', '18-3-explicit-memories-episodic-and-semantic-memories', 16,
          'Is a flashbulb memory episodic or semantic? Use Tulving’s three questions (what, where, when) to explain.',
          'フラッシュバルブ記憶はエピソード記憶か意味記憶か。タルヴィングの3つの問い（何が・どこで・いつ）を使って説明しよう。'),
        qp('bn', 18, 'mc', 'Answer the multiple-choice questions, then write one question of your own about flashbulb memories.', '多肢選択の問いに答え、フラッシュバルブ記憶について自分の問いを1つつくろう。')),
      px: [['Why is "flashbulb" a misleading name?', 'It suggests a photograph, but these memories change like ordinary ones.', 'Feels like a photo.'],
        ['What did Neisser and Harsch compare?', 'Accounts written the morning after the Challenger explosion with accounts about 2.5 years later.', 'Two times.'],
        ['What stayed high even when memories changed?', 'Confidence.', 'Feeling sure.'],
        ['What is the misinformation effect?', 'Misleading information after an event changes the memory of the event.', 'Yield sign.'],
        ['What did Colegrove count as remembering where one heard of Lincoln’s death?', 'An answer giving the time of day, exact place and who told them.', 'Three facts.'],
        ['What is episodic memory?', 'Memory of events in one’s own life, with what, where and when.', 'Tulving.']],
      pxj: [['「フラッシュバルブ」がまぎらわしい名前なのはなぜ？', '写真のように思わせるが、この記憶もふつうの記憶のように変わるから。', '写真のように感じる。'],
        ['ナイサーとハーシュは何と何をくらべた？', 'チャレンジャー号の爆発の次の朝に書いた話と、約2年半後の話。', '2つの時点。'],
        ['記憶が変わっても高いままだったものは？', '自信。', '確かだという感じ。'],
        ['誤情報効果とは？', '出来事のあとのまちがった情報が、出来事の記憶を変えること。', 'ゆずれの標識。'],
        ['コールグローブは、リンカーンの死を聞いた場所を「覚えている」と数えるのに何を求めた？', '時刻・正確な場所・伝えた人をふくむ答え。', '3つのこと。'],
        ['エピソード記憶とは？', '自分の人生の出来事の記憶。何が・どこで・いつをふくむ。', 'タルヴィング。']]
    },
    las340u3: {
      w: ['The roof fell and the bodies could not be recognised, but Simonides remembered the order in which the guests had been sitting. Linking each person to a place let him recall them all, and the story became the origin legend of the method of loci.',
        null,
        'Dresler’s group trained ordinary people for six weeks with the method of loci. Their recall of 72 words rose from about 26 to about 62, and their brain networks began to look more like those of memory champions. The method can be learned.',
        'You walk through a route you know well and leave a vivid image at each spot; to recall, you walk the route again in your mind and "see" what you left. The order of the route keeps the order of the items.',
        'People remember places and vivid, strange images far better than lists of abstract words. The method borrows both strengths: the route supplies order, and striking pictures supply the content.'],
      wj: ['屋根が落ち、遺体はだれのものかわからなかったが、シモニデスは客がすわっていた順番を覚えていた。1人ひとりを場所と結びつけたので全員を思い出せた。この話が、場所の方法のはじまりの物語になった。',
        null,
        'ドレスラーたちは、ふつうの人を6週間、場所の方法で訓練した。72語の想起は約26語から約62語に上がり、脳のネットワークは記憶の大会の選手に近づきはじめた。この方法は学べる。',
        'よく知っている道すじを歩き、1か所ごとにあざやかな絵を置く。思い出すときは、頭の中で道をもう一度歩き、置いたものを「見る」。道の順番が、ものの順番を守る。',
        '人は、ぬきだしたことばの並びより、場所と、あざやかでふしぎな絵の方がずっと覚えやすい。この方法は両方の強みを借りる。道すじが順番を、目立つ絵が中身をあたえる。'],
      r: {
        1: ['A teacher in 2027 wants her students, who are preparing for a national exam, to trust her new study method. Following Matteo Ricci’s strategy in 1596, what should she do?',
          'Show the method helping with the exam the students care about, so the results earn respect for the rest of her teaching',
          ['Tell students that exams are not important', 'Keep the method secret so that it seems mysterious', 'Teach the method only to students who already score highest'],
          'Ricci taught the memory palace to a governor’s sons who were preparing for the civil service examinations, the goal everyone in Ming China valued. A method that helps with what people already want opens the door to the rest of what you bring.']
      },
      rj: {
        1: ['2027年、ある先生が、国の試験をひかえた生徒に、新しい勉強法を信じてほしいと思っている。1596年のマテオ・リッチのやり方にならうなら、どうする？',
          '生徒が大事にしている試験にこの方法が役立つところを見せ、その成果で、ほかの教えにも信頼を得る',
          ['試験は大事ではないと生徒に言う', 'ふしぎに見えるよう方法を秘密にする', 'いちばん点の高い生徒にだけ教える'],
          'リッチは、科挙をひかえた知事の息子たちに記憶の宮殿を教えた。科挙は明の中国でだれもが大事にした目標だった。人がもう望んでいることに役立つ方法は、自分が持ってきたほかのものへの戸口を開く。']
      },
      x: [['The Rhetorica ad Herennium (Book III) gives rules for the "backgrounds" of artificial memory. Which advice does it give?',
          'Choose quiet, deserted places of moderate size about thirty feet apart, and mark every fifth one',
          ['Choose crowded markets, because busy places are easier to remember', 'Use one single room for every speech you will ever give', 'Never use the same background twice, even for different speeches'],
          'The author says crowds "confuse and weaken the impress of the images", that the inner eye, like the outer eye, works best at a moderate distance, and that a golden hand in the fifth place and a friend named Decimus in the tenth help count the places. Backgrounds can be reused, "like wax tablets".'],
        ['When asked for "the one supreme method of memory", what does Quintilian (Book XI, chapter 2) answer?',
          'Practice and industry: learn much by heart and think much, if possible every day',
          ['The system of loci, because it never fails for words', 'Writing everything down, so that memory is not needed', 'Waiting for a natural gift, because memory cannot be trained'],
          'Quintilian tells the Simonides story and explains the loci, but doubts their use for remembering a speech word for word. His own advice is simpler: learn long speeches in sections that are not too short, learn from your own handwriting, use a night’s rest, and above all practise, since nothing "is more increased by practice or impaired by neglect than memory".']],
      xj: [['『ヘレンニウスへの修辞学』第3巻は、技としての記憶の「背景（場所）」についての決まりを出している。どんな助言をしている？',
          '人のいない静かな、ほどよい大きさの場所を、約30フィートずつはなしてえらび、5つめごとにしるしをつける',
          ['人の多い市場をえらぶ。にぎやかな場所の方が覚えやすいから', 'これからのすべての演説に、1つの部屋だけを使う', '別の演説でも、同じ背景を二度と使わない'],
          '著者は、人ごみは「絵の印象をみだし弱める」と言う。外の目と同じく、心の目もほどよい距離でいちばんよく働く。5つめの場所に金の手、10番めにデキムスという名の友だちを置けば、場所を数えやすい。背景は「ろう板のように」何度も使える。'],
        ['「記憶のただ1つの最高の方法」を聞かれて、クインティリアヌス（第11巻第2章）は何と答える？',
          '練習と勤勉。たくさん暗記し、たくさん考える。できれば毎日',
          ['場所の方法。ことばについても決して失敗しないから', '何でも書きとめる。そうすれば記憶はいらないから', '生まれつきの才能を待つ。記憶はきたえられないから'],
          'クインティリアヌスはシモニデスの話をし、場所の方法を説明するが、演説をことばどおり覚えるのに役立つかはうたがう。彼の助言はもっと素朴だ。長い演説は短すぎない部分に分けて覚え、自分の手書きから覚え、一晩の休みを使い、何よりも練習する。記憶ほど「練習でふえ、なまけでそこなわれる」ものはないから。']],
      f: { tm: 'Example: "My route had ten spots from the front door: shoes, umbrella stand, mirror, sofa, TV, window, table, fridge, sink, rice cooker. I put eggs cracking on my shoes, a milk waterfall over the umbrellas, and so on. After an hour I recalled 9 of 10; the one I missed was the dull image (bread lying on the table). Like the Ad Herennium says, ordinary images slip away, so next time I will make each one strange or funny."',
        tmj: '例：「玄関から10か所の道すじにした。くつ・かさ立て・鏡・ソファ・テレビ・窓・テーブル・冷蔵庫・流し・炊飯器。くつの上で卵がわれ、かさ立てに牛乳の滝が流れ…というふうに置いた。1時間後、10のうち9を思い出せた。忘れたのは、つまらない絵（テーブルの上にパンがあるだけ）。『ヘレンニウスへの修辞学』の言うとおり、ふつうの絵はぬけていく。次は1つずつふしぎにするか、笑えるものにする。」',
        refs: ['F. A. Yates (1966), The Art of Memory, Routledge and Kegan Paul', 'J. D. Spence (1984), The Memory Palace of Matteo Ricci, Viking', 'M. Dresler et al. (2017), Mnemonic training reshapes brain networks to support superior memory, Neuron 93(5), 1227–1235'] },
      ...RD(src('Rhetorica ad Herennium, Book III, 16.28–24.40 (on memory), tr. H. Caplan (Loeb, 1954)', '『ヘレンニウスへの修辞学』第3巻16.28〜24.40（記憶について、H・キャプラン英訳、1954年）', LC + 'Rhetorica_ad_Herennium/3*.html', 24,
          'Find the two kinds of memory, the rules for backgrounds and the advice on images. Why should images be "striking and novel"? Does the author think memorizing words is worth the effort?',
          '記憶の2つの種類、背景の決まり、絵についての助言をさがそう。絵が「目立って新しい」ものであるべきなのはなぜか。著者はことばを覚えることに手間をかける価値があると考えるか。'),
        src('Quintilian, Institutio Oratoria, Book XI, chapter 2 (On memory), tr. H. E. Butler (Loeb, 1922)', 'クインティリアヌス『弁論家の教育』第11巻第2章（記憶について、H・E・バトラー英訳、1922年）', LC + 'Quintilian/Institutio_Oratoria/11B*.html', 42,
          'Retell the Simonides story. Why is Quintilian doubtful about loci for learning a speech word for word? List his own practical rules and choose one to try this week.',
          'シモニデスの話を語りなおそう。クインティリアヌスが、演説をことばどおり覚えるのに場所の方法をうたがうのはなぜか。彼自身の実用の決まりを書き出し、1つ今週ためそう。'),
        src('Augustine, Confessions, Book X, from "I will pass then beyond this power of my nature" to the woman who lost her groat (chapters 8–18), tr. E. B. Pusey', 'アウグスティヌス『告白』第10巻の「わたしはこの自分の本性の力もこえていこう」から、銀貨をなくした女の話まで（第8〜18章、E・B・ピュージー英訳）', 'https://www.gutenberg.org/ebooks/3296', 36,
          'Augustine calls memory "fields and spacious palaces". What does he find stored there besides images of things? How can we remember forgetfulness, and how do we know a lost name when we find it?',
          'アウグスティヌスは記憶を「野と広い宮殿」と呼ぶ。そこには、ものの絵のほかに何がしまわれているか。忘れたことをどうやって覚えていられるのか。なくした名前を見つけたとき、それだとどうしてわかるのか。'),
        tb('bn', '18.4', 'Synaptic Mechanisms of Long-Term Memory', '18-4-synaptic-mechanisms-of-long-term-memory', 17,
          'What are LTP and LTD, and how is LTP shown in the lab? How might repeated practice, as Quintilian advised, change synapses?',
          'LTP と LTD とは何で、LTP は実験でどう示されるか。クインティリアヌスのすすめたくりかえしの練習は、シナプスをどう変えうるか。')),
      px: [['How did Simonides identify the victims?', 'By remembering where each guest had been sitting.', 'Order of seats.'],
        ['What are the two parts of artificial memory in the Ad Herennium?', 'Backgrounds (places) and images.', 'Where and what.'],
        ['Why should memory images be striking?', 'Ordinary things slip from memory; the striking and novel stay longer.', 'Eclipses, not sunsets.'],
        ['What is Quintilian’s supreme method of memory?', 'Practice and industry, daily.', 'Not loci.'],
        ['What did Dresler’s 2017 study show?', 'Six weeks of loci training raised recall of 72 words from about 26 to about 62.', 'Ordinary people.'],
        ['What does Augustine call memory?', 'Fields and spacious palaces, with treasures of innumerable images.', 'A building.']],
      pxj: [['シモニデスはどうやって死んだ人を見分けた？', '客がそれぞれどこにすわっていたかを覚えていたから。', '席の順番。'],
        ['『ヘレンニウスへの修辞学』の技としての記憶の2つの部分は？', '背景（場所）と絵。', 'どこと何。'],
        ['記憶の絵が目立つべきなのはなぜ？', 'ふつうのものは記憶からぬけ、目立って新しいものは長く残るから。', '夕日ではなく日食。'],
        ['クインティリアヌスの最高の記憶の方法は？', '毎日の練習と勤勉。', '場所の方法ではない。'],
        ['ドレスラーの2017年の研究は何を示した？', '場所の方法の6週間の訓練で、72語の想起が約26から約62に上がった。', 'ふつうの人。'],
        ['アウグスティヌスは記憶を何と呼ぶ？', '数えきれない絵の宝がある、野と広い宮殿。', '建物。']]
    },
    las340u4: {
      w: ['Halbwachs, a student of Durkheim, argued that we remember as members of groups: the family, a religion, a class, a nation give the frames that help us place and keep memories. Without them, much personal memory fades.',
        'In a transactive memory system, each person in a couple, family or team remembers some things and knows who remembers the rest. The group as a whole remembers more than any member, which is why separated partners remember less.',
        'Fivush and Duke found that children and teenagers who knew more family stories, including about hard times and how the family got through them, tended to be more resilient, with better emotional well-being and a firmer sense of identity.',
        null,
        'In the studies the lecture describes, long-term couples remembered more together than apart because each relied on the other for part of the memory. Separated, each had only half of the shared system.'],
      wj: ['デュルケームの弟子のアルヴァックスは、わたしたちは集団の一員として思い出すと考えた。家族・宗教・階層・国が、記憶を位置づけ、保つ枠をあたえる。枠がないと、個人の記憶の多くはうすれる。',
        '交換記憶のしくみでは、夫婦・家族・チームの1人ひとりが一部を覚え、残りはだれが覚えているかを知っている。集団全体は、どのメンバーよりも多くを覚えている。だから別れた相手は前より覚えていない。',
        'フィヴァシュとデュークは、家族の話（つらい時期と、どう乗りこえたかもふくむ）を多く知っている子どもや10代ほど、立ち直る力が強く、心の健康がよく、自分らしさがしっかりしている傾向を見つけた。',
        null,
        '講義がふれた研究では、長く連れそった夫婦は、別々よりいっしょのときに多くを覚えていた。記憶の一部をたがいにまかせていたから。別れると、それぞれは共有のしくみの半分しか持たない。'],
      r: {
        3: ['A university decides to name its new library after Maurice Halbwachs. Which sentence for the library’s wall best connects his life and his ideas?',
          '"He showed that memory lives in groups, and he died in Buchenwald in 1945; his own memory survives because a community chose to keep it."',
          ['"He lived a quiet life in Paris until 1980 and wrote about bank transactions."', '"He proved that every person stores memory alone, without any help from others."', '"He was a doctor who studied the brains of soldiers in the First World War."'],
          'Halbwachs died in the Buchenwald concentration camp in 1945. His own life makes his point: what we know of him depends on the groups (students, scholars, readers) who keep remembering him. Memory, for Halbwachs, is carried by social frames.']
      },
      rj: {
        3: ['ある大学が、新しい図書館にモーリス・アルヴァックスの名をつける。彼の人生と考えをいちばんよく結ぶ、図書館の壁の文は？',
          '「記憶は集団の中に生きると示した彼は、1945年にブーヘンヴァルトで亡くなった。彼の記憶が残るのは、共同体が覚えておくことをえらんだからだ」',
          ['「1980年までパリで静かにくらし、銀行の取引について書いた」', '「1人ひとりがだれの助けもなく1人で記憶をしまうことを証明した」', '「第一次世界大戦の兵士の脳を調べた医者だった」'],
          'アルヴァックスは1945年、ブーヘンヴァルト強制収容所で亡くなった。彼の人生そのものが、その考えを示す。わたしたちが彼について知っていることは、覚えつづける集団（学生・学者・読者）しだい。アルヴァックスにとって、記憶は社会の枠によって運ばれる。']
      },
      x: [['In "Do You Know…" (2010), how did Fivush, Duke and Bohanek measure how much teenagers knew about their family history, and what did they find?',
          'With 20 yes/no questions (for example, how their parents met); teens who knew more showed higher well-being and identity achievement, even controlling for general family functioning',
          ['With a DNA test; teens with older ancestors were happier', 'By counting family photos; more photos meant better grades', 'With a history exam on their country; family knowledge made no difference'],
          'The "Do You Know" scale asks things like where grandparents grew up and how parents met. The finding held after taking general family functioning into account, so it is not just that happy families talk more. Following Erikson, the authors suggest that knowing one’s place in an extended family story helps reduce the role confusion of adolescence.'],
        ['According to Durkheim’s chapter on representative or commemorative rites, what does a ceremony like the Warramunga drama of the ancestor Thalaualla do for the group?',
          'It makes the mythical past present through dramatic performance and keeps the group’s beliefs from being effaced from memory',
          ['It records the exact dates of the ancestor’s life for future historians', 'It replaces religion with entertainment so that the past can be forgotten', 'It is a private act that each person performs alone at home'],
          'Durkheim writes that the rite "consists solely in recollecting the past and… making it present", and that it serves "to keep them from being effaced from memory" and "to revivify the most essential elements of the collective consciousness". His student Halbwachs built the idea of collective memory on this.']],
      xj: [['「知ってる？」（2010年）で、フィヴァシュ・デューク・ボハネクは、10代が家族の歴史をどれだけ知っているかをどう測り、何を見つけた？',
          'はい・いいえで答える20の問い（たとえば親がどう出会ったか）で測った。多く知る10代ほど、家族全体のぐあいを考えに入れても、心の健康と自分らしさの確立が高かった',
          ['DNA の検査で。祖先が古い10代ほど幸せだった', '家族の写真を数えて。写真が多いほど成績がよかった', '国の歴史の試験で。家族の知識は関係なかった'],
          '「知ってる？」の尺度は、祖父母がどこで育ったか、親がどう出会ったかなどを聞く。家族全体のぐあいを考えに入れても結果は残ったので、「幸せな家族ほどよく話す」だけではない。著者たちはエリクソンにならい、大きな家族の物語の中の自分の場所を知ることが、10代の「役割の混乱」をへらすのを助けると考える。'],
        ['デュルケームの「表現の儀礼・記念の儀礼」の章によると、ワラムンガの人々の祖先タラウアラの劇のような儀式は、集団にとって何をする？',
          '神話の過去を劇で演じていまに呼びもどし、集団の信念が記憶から消えないようにする',
          ['祖先の人生の正確な日付を、のちの歴史家のために記録する', '過去を忘れられるよう、宗教を娯楽におきかえる', '1人ひとりが家で1人でおこなう、私的なこと'],
          'デュルケームは、この儀礼は「過去を思い出し…いまにすることだけからなる」と書き、信念を「記憶から消されないように」し、「集合意識のいちばん大事な部分を生きかえらせる」役目があると言う。弟子のアルヴァックスは、この考えの上に集合的記憶の考えを築いた。']],
      f: { tm: 'Example: "My grandmother told me about the year my grandfather’s shop failed, in 1998. They sold the shop, moved to a smaller flat and she started sewing at night. Two years later they opened a small stall that my uncle still runs. She laughed when she told the part about selling dumplings to pay rent. I had never heard this story. Writing it in five sentences, I noticed it is not only about money: it tells me that our family falls and gets up again."',
        tmj: '例：「祖母が、1998年に祖父の店がつぶれた年の話をしてくれた。店を売り、小さな部屋にうつり、祖母は夜に縫いものをはじめた。2年後、小さな屋台を開き、今もおじがやっている。家賃のために餃子を売った話のところで祖母は笑った。この話ははじめて聞いた。5つの文に書いてみて、お金の話だけではないと気づいた。うちの家族はころんでも、また立ち上がる、と教えてくれる話だ。」',
        refs: ['M. Halbwachs (1925/1992), On Collective Memory, ed. and tr. L. A. Coser, University of Chicago Press', 'D. M. Wegner, R. Erber and P. Raymond (1991), Transactive memory in close relationships, Journal of Personality and Social Psychology 61(6), 923–929', 'C. B. Harris et al. (2014), Couples as socially distributed cognitive systems: Remembering in everyday social and material contexts, Memory Studies 7(3), 285–297'] },
      ...RD(src('R. Fivush, M. Duke and J. G. Bohanek (2010), "Do You Know…": The power of family history in adolescent identity and well-being, Journal of Family Life', 'R・フィヴァシュ、M・デューク、J・G・ボハネク「知ってる？：10代の自分らしさと心の健康にとっての家族の歴史の力」（2010年、Journal of Family Life）', 'https://ncph.org/wp-content/uploads/2013/12/The-power-of-family-history-in-adolescent-identity.pdf', 27,
          'Answer the "Do You Know" questions for yourself before reading the results. Why do the authors control for family functioning? How do they connect family stories with Erikson’s idea of role confusion?',
          '結果を読む前に、自分で「知ってる？」の問いに答えてみよう。著者たちが家族全体のぐあいを考えに入れるのはなぜか。家族の話を、エリクソンのいう「役割の混乱」とどう結びつけているか。'),
        src('É. Durkheim, The Elementary Forms of the Religious Life (1912), tr. J. W. Swain (1915), Book III, chapter IV "Representative or Commemorative Rites"', 'É・デュルケーム『宗教生活の原初形態』（1912年、J・W・スウェイン英訳1915年）第3部第4章「表現の儀礼・記念の儀礼」', 'https://www.gutenberg.org/ebooks/41360', 60,
          'How do the Warramunga commemorate their ancestors? Why does Durkheim say the rite has a moral and social purpose more than a physical one? Where do rites become "recreation", and why does that not make them less serious?',
          'ワラムンガの人々は祖先をどう記念するか。この儀礼の目的は、物の世界へのききめよりも道徳と社会のためだ、とデュルケームが言うのはなぜか。儀礼が「レクリエーション」になるのはどこか。それで儀礼が軽くならないのはなぜか。'),
        tb('ls', '3.4', 'Cognition and Memory in Infants and Toddlers', '3-4-cognition-and-memory-in-infants-and-toddlers', 36,
          'What is infantile amnesia? Your earliest "memory" may be a family story. How could you tell the difference?',
          '幼児期健忘とは何か。自分のいちばん古い「記憶」は、家族の話かもしれない。どうすればちがいを見分けられるか。'),
        qp('ls', 3, 'cy', 'Answer the check-your-understanding questions, then write who in your family "keeps" which memories.', '理解をたしかめる問いに答え、家族のだれがどの記憶を「あずかって」いるかを書こう。')),
      px: [['What is collective memory, for Halbwachs?', 'Memory shaped and kept by social frames such as family, religion and nation.', 'Groups.'],
        ['What is transactive memory?', 'A group shares the work of remembering, each knowing who knows what.', 'Who knows what.'],
        ['What does the "Do You Know" scale ask?', '20 yes/no questions about family history, such as how one’s parents met.', 'Family facts.'],
        ['What did knowing family stories predict?', 'Higher well-being and identity achievement in teenagers.', 'Even controlling for family functioning.'],
        ['What do Durkheim’s commemorative rites do?', 'Make the past present by performance and keep beliefs from being effaced from memory.', 'Drama.'],
        ['What is infantile amnesia?', 'Most people cannot recall events from their first years of life.', 'Earliest memories.']],
      pxj: [['アルヴァックスにとって、集合的記憶とは？', '家族・宗教・国のような社会の枠がかたちづくり、保つ記憶。', '集団。'],
        ['交換記憶とは？', '集団が覚える仕事を分け、だれが何を知っているかを知っていること。', 'だれが何を。'],
        ['「知ってる？」の尺度は何を聞く？', '家族の歴史について、親がどう出会ったかなど、はい・いいえの20問。', '家族の事実。'],
        ['家族の話を知っていることは何を予測した？', '10代の心の健康と自分らしさの確立が高いこと。', '家族のぐあいを考えに入れても。'],
        ['デュルケームの記念の儀礼は何をする？', '過去を演じていまに呼びもどし、信念が記憶から消えないようにする。', '劇。'],
        ['幼児期健忘とは？', 'ほとんどの人が人生の最初の数年の出来事を思い出せないこと。', 'いちばん古い記憶。']]
    },
    las340u5: {
      w: ['The Assmanns separate memory carried in everyday talk among living people (communicative) from memory fixed in lasting forms such as texts, rituals, monuments and holidays (cultural). The first fades as witnesses die unless it moves into the second.',
        'For Korea, August 15, 1945 meant the end of colonial rule, so the day is named Gwangbokjeol, "the restoration of light", and celebrated. The name itself carries the meaning of the event for that community.',
        'The lecture does not ask which calendar is right. Liberation, mourning and victory each reflect what the same turning point meant to a different community, so understanding a neighbour begins with asking why their calendar remembers it that way.',
        null,
        null],
      wj: ['アスマン夫妻は、生きている人どうしのふだんの会話が運ぶ記憶（コミュニケーション的記憶）と、文章・儀式・記念碑・祝日のような長く残る形に固定された記憶（文化的記憶）を分けた。前者は、証人が亡くなると、後者に移らないかぎりうすれる。',
        '韓国にとって1945年8月15日は植民地支配の終わりを意味した。だからその日は光復節（「光をとりもどす」）と名づけられ、祝われる。名前そのものが、その共同体にとっての出来事の意味を運ぶ。',
        '講義は、どの暦が正しいかを問わない。解放・追悼・勝利は、同じ転換点がそれぞれの共同体にとって何を意味したかを映す。だから隣の国を理解するには、その暦がなぜそう覚えているのかを問うことからはじまる。',
        null,
        null],
      r: {
        3: ['In 2027 a town plans an exhibition on a factory strike of 1950. Most people who took part have died; a few in their nineties are still alive. Using the Assmanns’ idea, what is the most urgent step?',
          'Record the last witnesses now and fix the memory in lasting forms (archives, plaques, a yearly event) before communicative memory ends',
          ['Wait another twenty years, when the memory will be clearer', 'Rely on the children of the strikers to keep telling the story forever', 'Do nothing, because memories older than 50 years are always false'],
          'Communicative memory lives in talk for about 80 to 100 years, three or four generations. A 1950 event is near that limit in 2027. Unless it moves into cultural memory (texts, monuments, rituals), it will fade as the last witnesses die.'],
        4: ['A Chinese exchange student and a Japanese student are planning a joint class event on the end of the Second World War in Asia. The Japanese student suggests August 15. Which reply best fits the lecture?',
          '"In China the victory is marked on September 3, the day after Japan signed the formal surrender, so we could explain both dates and why each is used."',
          ['"August 15 is wrong everywhere, so we must use September 3."', '"China does not remember the war, so any date is fine."', '"Both countries use October 1, so there is no problem."'],
          'China marks victory on September 3 because Japan’s formal surrender was signed on September 2, 1945. Japan marks August 15, the broadcast of the surrender, as a day of mourning and prayer for peace. The lecture’s lesson is to understand why each community chose its date.']
      },
      rj: {
        3: ['2027年、ある町が1950年の工場のストライキについての展示を計画している。参加した人のほとんどは亡くなり、90代の数人がまだ生きている。アスマン夫妻の考えでは、いちばん急ぐべきことは？',
          '最後の証人の話をいま記録し、コミュニケーション的記憶が終わる前に、長く残る形（資料館・銘板・毎年の行事）に固定する',
          ['記憶がもっとはっきりする20年後まで待つ', 'ストライキをした人の子どもが永遠に語りつづけてくれるのにたよる', '50年より古い記憶はいつもまちがいなので、何もしない'],
          'コミュニケーション的記憶は会話の中に約80〜100年、3〜4世代生きる。1950年の出来事は、2027年にはその限りに近い。文化的記憶（文章・記念碑・儀式）に移らないかぎり、最後の証人が亡くなるとうすれる。'],
        4: ['中国からの交換留学生と日本の学生が、アジアの第二次世界大戦の終わりについてのクラスの行事を計画している。日本の学生は8月15日を提案する。講義にいちばん合う返事は？',
          '「中国では、日本が正式な降伏文書に署名した次の日の9月3日に勝利を記念する。だから両方の日付と、それぞれがなぜ使われるかを説明しよう」',
          ['「8月15日はどこでもまちがいなので、9月3日を使うべき」', '「中国は戦争を覚えていないので、いつでもいい」', '「どちらの国も10月1日を使うので、問題はない」'],
          '中国が9月3日に勝利を記念するのは、日本の正式な降伏文書の署名が1945年9月2日だったから。日本は降伏の放送があった8月15日を、追悼と平和を祈る日にしている。講義の教えは、それぞれの共同体がなぜその日をえらんだのかを理解すること。']
      },
      x: [['In the surrender broadcast of August 15, 1945 (in the contemporary English translation), what reasons does the Emperor give for accepting the Allied terms?',
          'The war "has developed not necessarily to Japan’s advantage", and the enemy had begun to use "a new and most cruel bomb"; continuing could mean the extinction of the nation',
          ['Japan had won the war and no longer needed to fight', 'The people had voted to end the war in an election', 'Korea and China had asked Japan to stop for their sake'],
          'The text never uses the word surrender or defeat. It speaks of "enduring the unendurable and suffering what is insufferable" to "pave the way for a grand peace". Reading it next to Korean and Chinese texts shows how one day is framed differently from each side.'],
        ['In his 2017 Liberation Day address, how does President Moon Jae-in describe the meaning of liberation?',
          'Not as something simply given, but as the reward for the sacrifices of independence activists and ordinary people, which the nation must remember and honour',
          ['As a gift from the Allied armies that Koreans should simply thank them for', 'As an event best forgotten so that Korea can look only to the future', 'As the day Korea’s war with China ended'],
          'Moon says "liberation was not something that was just given to us" and names activists, righteous armies, mothers and secret night-school teachers. The speech turns August 15 into a duty of remembering, very different from the Japanese emphasis on mourning and peace.']],
      xj: [['1945年8月15日の降伏の放送（当時の英訳）で、天皇は連合国の条件を受け入れる理由として何を挙げている？',
          '戦局は「必ずしも日本に有利に展開しなかった」こと、敵が「新しくもっとも残酷な爆弾」を使いはじめたこと。続ければ国がほろびかねないこと',
          ['日本が戦争に勝ち、もう戦う必要がなかったこと', '国民が選挙で戦争をやめると決めたこと', '韓国と中国が、自分たちのためにやめてほしいと頼んだこと'],
          'この文には「降伏」「敗戦」ということばが出てこない。「堪へ難キヲ堪へ忍ヒ難キヲ忍ヒ」て「万世ノ為ニ太平ヲ開カム」と言う。韓国と中国の文章とならべて読むと、同じ日がそれぞれの側からちがう枠で語られることがわかる。'],
        ['2017年の光復節の演説で、文在寅大統領は解放の意味をどう語っている？',
          'ただあたえられたものではなく、独立運動家とふつうの人々の犠牲へのむくいであり、国が覚えて敬うべきものとして',
          ['連合軍からのおくりものとして。韓国人はただ感謝すればよい', '韓国が未来だけを見られるよう、忘れた方がよい出来事として', '韓国と中国の戦争が終わった日として'],
          '文大統領は「解放はただあたえられたものではなかった」と言い、独立運動家・義兵・母親・ひそかに夜学で教えた先生の名を挙げる。演説は8月15日を覚える義務に変える。追悼と平和を強調する日本とは大きくちがう。']],
      f: { tm: 'Example: "Korea’s holidays: Seollal and Chuseok remember ancestors; Samiljeol (March 1) remembers the 1919 independence movement; Hyeonchungil (June 6) remembers the war dead; Gwangbokjeol (August 15) remembers liberation; Gaecheonjeol (October 3) remembers the founding myth; Hangeul Day (October 9) remembers the alphabet. In Japan, August 15 is not a holiday but a day of mourning with a minute of silence at noon. The same date teaches Korean children joy and Japanese children grief. Knowing that, I would not post ‘Happy August 15!’ to a Japanese friend without explanation."',
        tmj: '例：「韓国の祝日：ソルラルとチュソクは祖先を、三一節（3月1日）は1919年の独立運動を、顕忠日（6月6日）は戦死者を、光復節（8月15日）は解放を、開天節（10月3日）は建国の神話を、ハングルの日（10月9日）は文字を覚える。日本では8月15日は祝日ではなく、正午に1分の黙とうをする追悼の日。同じ日付が、韓国の子どもには喜びを、日本の子どもには悲しみを教える。それを知れば、日本の友だちに説明なしで『8月15日おめでとう！』とは送らない。」',
        refs: ['J. Assmann (1995), Collective memory and cultural identity, tr. J. Czaplicka, New German Critique 65, 125–133', 'A. Assmann (2008), Transformations between history and memory, Social Research 75(1), 49–72', 'Prime Minister T. Murayama (1995), Statement "On the occasion of the 50th anniversary of the war’s end" (15 August 1995)'] },
      ...RD(src('"Imperial Rescript on the Termination of the War" (radio broadcast, 15 August 1945), official English translation as reported at the time, Atomic Heritage Foundation', '「大東亜戦争終結ノ詔書」（1945年8月15日の放送）の当時の公式の英訳（原子力遺産財団）', 'https://ahf.nuclearmuseum.org/ahf/key-documents/jewel-voice-broadcast/', 6,
          'Which words for the end of the war does the text use, and which does it avoid? Whose suffering does it mention?',
          'この文は戦争の終わりをどんなことばで言い、どんなことばをさけているか。だれの苦しみにふれているか。'),
        src('Statement by Prime Minister Shinzo Abe on the 70th anniversary of the end of the war (14 August 2015), English text, Prime Minister’s Office of Japan', '内閣総理大臣談話（戦後70年談話、2015年8月14日）の英語版（首相官邸）', 'https://japan.kantei.go.jp/97_abe/statement/201508/0814statement.html', 12,
          'What does the statement say about the post-war generations, who are now over 80 percent of Japan’s population? How does it balance apology and "not predestined to apologize"?',
          '談話は、いまでは日本の人口の80%をこえる戦後生まれの世代について何と言っているか。おわびと「謝罪を続ける宿命を背負わせてはなりません」を、どうつり合わせているか。'),
        src('Address by President Moon Jae-in on the 72nd Anniversary of Liberation (15 August 2017), English text, National Committee on North Korea', '文在寅大統領の第72周年光復節の演説（2017年8月15日）の英訳（NCNK）', 'https://www.ncnk.org/node/2506', 20,
          'Which people does the speech ask Koreans to remember? What does it say about Japan, and about the future?',
          '演説は、韓国の人々にだれを覚えておくよう求めているか。日本について、そして未来について何と言っているか。'),
        src('Xi Jinping, Speech at the commemoration of the 70th anniversary of the victory of the Chinese People’s War of Resistance Against Japanese Aggression and the World Anti-Fascist War (3 September 2015), Ministry of Foreign Affairs of China', '習近平「中国人民抗日戦争と世界反ファシズム戦争勝利70周年記念大会での演説」（2015年9月3日、中国外交部の英語版）', 'https://www.mfa.gov.cn/eng/zy/jj/2015zt/jnkzsl70zn/202406/t20240606_11381490.html', 9,
          'How long does the speech say China fought, and what does it say the victory achieved? Put one sentence from each of the four texts side by side.',
          '演説は中国が何年戦ったと言い、勝利が何をもたらしたと言っているか。4つの文章から1文ずつえらび、ならべてみよう。'),
        tb('wh', '13.2', 'Theaters of War', '13-2-theaters-of-war', 30,
          'Read the parts on the war in Asia and the Pacific. Which events in this section would each of the three countries put at the centre of its memory?',
          'アジアと太平洋の戦争の部分を読もう。この節の出来事のうち、3つの国はそれぞれどれを記憶の中心に置くだろうか。'),
        qp('wh', 13, 'rq', 'Answer the review questions, then write one question about the war that a Korean, a Japanese and a Chinese student might answer differently.', '復習の問いに答え、韓国・日本・中国の学生がちがう答え方をしそうな、戦争についての問いを1つつくろう。')),
      px: [['What is communicative memory?', 'Memory carried in everyday talk by living people, about 80–100 years.', 'Three or four generations.'],
        ['What is cultural memory?', 'Memory fixed in texts, rituals, monuments and holidays, lasting centuries.', 'Lasting forms.'],
        ['How does Japan mark August 15?', 'As a day of mourning the war dead and praying for peace, with a minute of silence at noon.', 'Mourning.'],
        ['What does "Gwangbokjeol" mean?', 'The day light was restored: liberation from colonial rule.', 'Light.'],
        ['Why does China use September 3?', 'Japan signed the formal surrender on September 2, 1945.', 'The day after.'],
        ['What share of Japan’s population was born after the war, according to the 2015 statement?', 'More than 80 percent.', 'Generations.']],
      pxj: [['コミュニケーション的記憶とは？', '生きている人がふだんの会話で運ぶ記憶。約80〜100年。', '3〜4世代。'],
        ['文化的記憶とは？', '文章・儀式・記念碑・祝日に固定され、何百年も残る記憶。', '長く残る形。'],
        ['日本は8月15日をどう記念する？', '戦没者を追悼し平和を祈る日として。正午に1分の黙とう。', '追悼。'],
        ['「光復節」の意味は？', '光がもどった日。植民地支配からの解放。', '光。'],
        ['中国が9月3日を使うのはなぜ？', '日本が1945年9月2日に正式な降伏文書に署名したから。', '次の日。'],
        ['2015年の談話によると、日本の人口のどれだけが戦後生まれ？', '80%をこえる。', '世代。']]
    },
    las340u6: {
      w: ['Nora’s "lieux de mémoire" are not only places: a monument, a museum, an archive, an anniversary, a song or a textbook can all be sites of memory. What makes them sites is that a community uses them on purpose to remember.',
        null,
        'Keeping a ruin unrepaired is a deliberate message: the damage itself is the testimony. A city that could have rebuilt or cleared the site chose to make future visitors stand there and ask what happened and why.',
        'Nora argues that we build sites of memory because "real environments of memory" (village life, family traditions passed on without thinking) have weakened. Where memory is no longer lived, it must be kept on purpose.',
        'The former camp receives about two million visitors a year, which shows how a preserved place can carry memory to people with no living link to the events. Numbers also raise questions about how the site is explained to so many.'],
      wj: ['ノラの「記憶の場」は場所だけではない。記念碑・博物館・資料館・記念日・歌・教科書も記憶の場になりうる。それを場にするのは、共同体が覚えるためにわざと使うこと。',
        null,
        '廃墟を直さずにおくことは、わざとのメッセージ。こわれたあとそのものが証言になる。建てなおすことも、片づけることもできた町が、未来の訪問者にそこに立って、何が起き、なぜかを問わせることをえらんだ。',
        'ノラは、「記憶の生きた環境」（村のくらし、考えずに受けつがれる家族のならわし）が弱まったから、わたしたちは記憶の場をつくると言う。記憶がもう生きられていないところでは、わざと保たなければならない。',
        'もとの収容所には年に約200万人が訪れる。出来事と生きたつながりのない人にも、保たれた場所が記憶を運べることを示す。その数は、これほど多くの人にどう説明するかという問いも生む。'],
      r: {
        1: ['A student says: "The Atomic Bomb Dome became a World Heritage site in 1966, when Hiroshima decided to keep it." Which correction is accurate?',
          '1966 was the year the city decided to preserve it as a ruin; it was inscribed on the World Heritage List in 1996, after international debate',
          ['It was listed in 1945, right after the bombing', 'It has never been a World Heritage site', 'It was rebuilt in 1966 and listed in 2016'],
          'Two dates matter: the city’s choice to keep the ruin (1966) and UNESCO’s listing as the Hiroshima Peace Memorial (1996). The thirty years between show that a site of memory is made by decisions, first local, then international, and the listing itself was debated.']
      },
      rj: {
        1: ['学生が「原爆ドームは、広島が残すと決めた1966年に世界遺産になった」と言う。正しい直し方は？',
          '1966年は市が廃墟として保存すると決めた年。世界遺産に登録されたのは国際的な議論のあとの1996年',
          ['原爆の直後の1945年に登録された', '一度も世界遺産になっていない', '1966年に建てなおされ、2016年に登録された'],
          '大事な日付は2つ。市が廃墟を残すと決めた年（1966年）と、ユネスコが「広島平和記念碑」として登録した年（1996年）。そのあいだの30年は、記憶の場がまず地元の、次に国際的な決定によってつくられることを示す。登録そのものも議論になった。']
      },
      x: [['In "The Lamp of Memory" (1849), what does John Ruskin say about the restoration of old buildings?',
          'Restoration means "the most total destruction which a building can suffer", with a false description of what was destroyed; take care of monuments so they need no restoring',
          ['Restoration is the highest duty, because old buildings should look new', 'Old buildings belong only to their present owners, who may do as they like', 'Buildings have no connection with memory'],
          'Ruskin writes that "we may live without her, and worship without her, but we cannot remember without her" (architecture). A building’s glory is in its Age, and old buildings "belong partly to those who built them, and partly to all the generations… who are to follow us". The Hiroshima Dome kept as a ruin follows the same logic.'],
        ['The Venice Charter (1964) sets rules for conserving monuments. Which rule fits keeping a ruin such as the Atomic Bomb Dome?',
          'Restoration must stop where conjecture begins, and reconstruction of ruins should be ruled out, allowing only the reassembling of existing parts (anastylosis)',
          ['Every ruin should be rebuilt as it was on its first day', 'Only buildings older than 1,000 years count as monuments', 'Monuments should be moved to museums to protect them'],
          'The Charter asks us to hand monuments on "in the full richness of their authenticity" as historical evidence. For ruins, "all reconstruction work should however be ruled out a priori". The Dome’s preserved damage is the kind of authentic evidence the Charter protects.']],
      xj: [['「記憶の燈」（1849年）で、ジョン・ラスキンは古い建物の修復について何と言っている？',
          '修復は「建物が受けうるもっとも完全な破壊」で、こわしたものについてのうその説明をともなう。修復がいらないよう記念物を手入れせよ',
          ['修復は最高の義務。古い建物は新しく見えるべきだから', '古い建物は今の持ち主だけのもので、好きにしてよい', '建物は記憶と関係がない'],
          'ラスキンは「わたしたちは建築なしに生き、祈ることはできても、建築なしに思い出すことはできない」と書く。建物の栄光は「年月」にあり、古い建物は「一部はそれを建てた人のもので、一部はあとに続くすべての世代のもの」。廃墟として残された原爆ドームも同じ考えにそう。'],
        ['ヴェネツィア憲章（1964年）は記念物を保存する決まりを定める。原爆ドームのような廃墟を残すことに合う決まりは？',
          '修復は推測がはじまるところでとどめる。廃墟の再建はしない。あるもとの部品を組みなおすこと（アナスタイローシス）だけを認める',
          ['どの廃墟も、最初の日の姿に建てなおす', '1000年より古い建物だけを記念物とする', '守るために記念物を博物館に移す'],
          '憲章は、記念物を歴史の証拠として「本物であることの豊かさのすべてとともに」手わたすよう求める。廃墟については「再建の仕事ははじめからしないものとする」。保たれた原爆ドームのこわれたあとは、憲章が守ろうとする本物の証拠にあたる。']],
      f: { tm: 'Example: "Near my school there is a small stone marking where a market burned in 1950 during the war. The text says ‘In memory of the citizens who lost their lives.’ It was put up by the district office in 1995. It says who died but not who set the fire or why, and nothing about the refugees who lived there afterwards. Like a site of memory in Nora’s sense, it was made on purpose, and the choice of words shows what the district wanted remembered."',
        tmj: '例：「学校の近くに、戦争中の1950年に市場が焼けた場所をしめす小さな石がある。文は『命を失った市民をしのんで』。1995年に区役所が建てた。だれが亡くなったかは書いてあるが、だれがなぜ火をつけたのか、そのあとそこに住んだ避難民のことは書いていない。ノラのいう記憶の場のように、それはわざとつくられ、ことばのえらび方が、区が何を覚えてほしかったかを示している。」',
        refs: ['P. Nora (1989), Between memory and history: Les lieux de mémoire, Representations 26, 7–24', 'UNESCO World Heritage Committee (1996), Hiroshima Peace Memorial (Genbaku Dome), inscription and ICOMOS evaluation', 'L. Yoneyama (1999), Hiroshima Traces: Time, Space, and the Dialectics of Memory, University of California Press'] },
      ...RD(src('J. Ruskin, The Seven Lamps of Architecture (1849), chapter VI "The Lamp of Memory"', 'J・ラスキン『建築の七燈』（1849年）第6章「記憶の燈」', 'https://www.gutenberg.org/ebooks/35898', 68,
          'What are Ruskin’s "two duties respecting national architecture"? Why does he say a building’s greatest glory is in its Age? Would he have kept the Hiroshima Dome as a ruin? Give a reason from the text.',
          'ラスキンのいう「国の建築についての2つの義務」とは何か。建物のいちばんの栄光は「年月」にある、と言うのはなぜか。彼なら原爆ドームを廃墟として残しただろうか。文章から理由を挙げよう。'),
        src('Auschwitz-Birkenau State Museum, "History" (introduction to the history of the camp)', 'アウシュヴィッツ＝ビルケナウ国立博物館「歴史」（収容所の歴史の入口）', 'https://www.auschwitz.org/en/history/', 9,
          'When and where was the camp founded, and who were its first prisoners? How does the museum explain the site to visitors from many countries?',
          '収容所はいつ、どこにつくられ、最初の囚人はだれだったか。博物館は、多くの国からの訪問者にこの場所をどう説明しているか。'),
        src('ICOMOS, International Charter for the Conservation and Restoration of Monuments and Sites (The Venice Charter, 1964)', 'ICOMOS「記念物と遺跡の保存と修復のための国際憲章」（ヴェネツィア憲章、1964年）', 'https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf', 9,
          'Which articles deal with restoration and with ruins? Why does the Charter say "unity of style is not the aim of a restoration"?',
          'どの条が修復と廃墟をあつかっているか。憲章が「様式の統一は修復の目的ではない」と言うのはなぜか。'),
        qp('wh', 13, 'ar', 'Answer two application and reflection questions, then add one sentence on whether a former camp should be restored, conserved as it is, or left to decay.', '応用とふりかえりの問いに2つ答え、昔の収容所は修復すべきか、いまのまま保存すべきか、朽ちるにまかせるべきかを1文で足そう。')),
      px: [['What is a site of memory, for Nora?', 'A place, object or ritual a community uses deliberately to remember.', 'Not only places.'],
        ['Why do sites of memory appear, according to Nora?', 'Lived memory in villages and families has weakened.', 'Lost environments.'],
        ['When did Hiroshima decide to keep the Dome, and when was it listed?', '1966 and 1996.', 'Two dates.'],
        ['What does Ruskin think of restoration?', 'It is a lie and the most total destruction of a building.', 'Take care instead.'],
        ['What does the Venice Charter say about reconstructing ruins?', 'It should be ruled out; only anastylosis is allowed.', 'Authenticity.'],
        ['When was the Auschwitz camp established?', 'In 1940, by Germans, near Oświęcim.', 'First transport from Tarnów.']],
      pxj: [['ノラにとって記憶の場とは？', '共同体が覚えるためにわざと使う場所・もの・儀式。', '場所だけではない。'],
        ['ノラによると、記憶の場が生まれるのはなぜ？', '村や家族の中で生きられていた記憶が弱まったから。', '失われた環境。'],
        ['広島がドームを残すと決めたのはいつ、登録はいつ？', '1966年と1996年。', '2つの日付。'],
        ['ラスキンは修復をどう考える？', 'うそであり、建物のもっとも完全な破壊。', 'かわりに手入れを。'],
        ['ヴェネツィア憲章は廃墟の再建について何と言う？', 'しないものとし、アナスタイローシスだけを認める。', '本物であること。'],
        ['アウシュヴィッツの収容所はいつつくられた？', '1940年、ドイツ人によって、オシフィエンチムの近くに。', 'タルヌフからの最初の移送。']]
    },
    las340u7: {
      w: ['Each Stolperstein is a small brass plate set into the pavement in front of the last home a person freely chose, giving name, birth year, fate and date. Memory is spread through ordinary streets instead of being gathered in one central monument.',
        'Citizens wrote their names on the lead column, and each time the reachable part was full it was lowered, eight times in all, until it disappeared in 1993. What remains is the empty site and the sign, not a monument that does the remembering.',
        'Instead of a heroic statue, Maya Lin made a low, polished black wall of names in order of death. Visitors see their own faces among the names, so the memorial is completed by the person standing in front of it.',
        null,
        'A monument that vanishes makes the point that memory cannot be handed over to an object. The sign at Harburg says that in the end only we ourselves can rise up against injustice; the duty stays with the living.'],
      wj: ['つまずきの石は、その人が自分でえらんだ最後の家の前の歩道にうめる小さな真ちゅうの板。名前・生まれた年・運命・日付がきざまれる。記憶は1つの大きな記念碑に集められるのではなく、ふつうの通りに散らばる。',
        '市民が鉛の柱に名前を書き、手のとどく部分がうまるたびに柱は下げられた。全部で8回下げられ、1993年に消えた。残るのは空いた場所と案内の板で、思い出すことを代わりにしてくれる記念碑ではない。',
        '英雄の像のかわりに、マヤ・リンは、亡くなった順に名前をきざんだ低くみがかれた黒い壁をつくった。訪れた人は名前の中に自分の顔を見る。記念碑は、その前に立つ人によって完成する。',
        null,
        '消える記念碑は、記憶をものにあずけることはできない、と示す。ハールブルクの案内板は、最後には自分たち自身だけが不正に立ち向かえる、と言う。義務は生きている人に残る。'],
      r: {
        3: ['A high school class in Seoul wants to install a Stolperstein-like plate for a former student who was forcibly mobilized in 1944. Following how Stolpersteine usually work, what should the class do first?',
          'Research the person’s life, last chosen home and fate, contact the relatives, and raise the money as a community project',
          ['Ask the national government to choose a name for them', 'Wait for an artist to come and decide everything alone', 'Put up the plate at once, since names do not need to be checked'],
          'The project says the impulse for a stone "always comes from outside": local initiatives, historical associations and schools, who research the names and raise the money; the artist and his team make and lay the stones, with relatives invited. The work of finding the name is part of the remembering, which is why the project spreads street by street.']
      },
      rj: {
        3: ['ソウルのある高校のクラスが、1944年に強制動員されたもと生徒のために、つまずきの石のような板をおきたい。つまずきの石のふつうのやり方にならうなら、クラスがまずすることは？',
          'その人の人生・自分でえらんだ最後の家・運命を調べ、家族に連絡し、地域の取り組みとしてお金を集める',
          ['国に名前をえらんでもらう', '芸術家が来てすべてを1人で決めるのを待つ', '名前をたしかめる必要はないので、すぐに板をおく'],
          '取り組みによると、石をうめるきっかけは「いつも外から」、つまり地域の会・歴史の会・学校から来る。彼らが名前を調べ、お金を集める。芸術家とそのチームは石をつくってうめ、家族もまねかれる。名前をさがす仕事そのものが思い出すことの一部で、だから取り組みは通りから通りへ広がる。']
      },
      x: [['In her 1981 competition statement for the Vietnam Veterans Memorial, how did Maya Lin plan to order the names, and why?',
          'Chronologically, by date of death, so the war reads as a series of individual lives and the visitor moves through it in time',
          ['Alphabetically, so families can find names quickly', 'By military rank, with officers at the top', 'By home state, with the largest states first'],
          'Lin wrote that the names follow "in chronological order", so that "the war’s beginning and end meet" where the two walls join, and that the memorial is "a moving composition to be understood as we move into and out of it". The Park Service adds printed and electronic registries so visitors can still find a name alphabetically.'],
        ['According to the Stolpersteine project’s own answers, why are the stones set in the ground and made of brass?',
          'So people "stumble with the head and heart" and bow to read the name, and the brass is polished by passing shoe soles',
          ['Because walls belong to owners who must agree, and brass is the cheapest metal', 'So that rain can wash the names away over time', 'Because Nazi law required plaques on the ground'],
          'Demnig quotes a student: you do not fall over the stones, "you stumble with your head and heart". Brass was chosen because friction from shoes keeps it shining. The project also quotes the Talmud: a person is only forgotten when their name is no longer remembered.']],
      xj: [['1981年のベトナム戦争戦没者慰霊碑の応募文で、マヤ・リンは名前をどう並べる計画だったか。それはなぜか。',
          '亡くなった日付の順に。戦争が1人ひとりの命の連なりとして読まれ、訪れる人が時間の中を歩くように',
          ['家族がすぐ見つけられるよう、アルファベット順に', '階級の順に、将校を上に', '出身の州ごとに、大きな州から'],
          'リンは、名前は「年代順に」並び、2つの壁が出会うところで「戦争のはじまりと終わりが出会う」と書いた。記念碑は「中に入り、外に出るにつれてわかる、動く構成」だとも。国立公園局は、名前をアルファベットでもさがせるよう、紙と電子の名簿を置いている。'],
        ['つまずきの石の取り組みの自分たちの答えによると、石が地面にうめられ、真ちゅうでつくられるのはなぜ？',
          '人が「頭と心でつまずき」、名前を読むために身をかがめるように。真ちゅうは通る人のくつ底でみがかれるから',
          ['壁は持ち主の同意がいり、真ちゅうがいちばん安い金属だから', '雨で名前がだんだん消えるように', 'ナチスの法が板を地面におくよう決めていたから'],
          'デムニッヒは、ある生徒のことばを引く。石につまずいてころぶのではなく、「頭と心でつまずく」。真ちゅうは、くつのこすれで光りつづけるのでえらばれた。取り組みはタルムードも引く。人が忘れられるのは、その名前がもう覚えられていないときだ。']],
      f: { tm: 'Example sketch: "A memorial for the workers who died building our city’s subway in the 1970s. I would make it low and scattered: a small plate with a name at each station where someone died, at eye level near the ticket gates, not one tall tower in a park. Commuters pass them every day, so the memory lives in ordinary routines, like Stolpersteine. I would include names, because a number like ‘38 workers’ is easy to forget and a name is not."',
        tmj: '例のスケッチ：「1970年代に、わたしたちの町の地下鉄をつくるあいだに亡くなった労働者のための記念碑。低く、散らばった形にする。公園の高い塔1本ではなく、だれかが亡くなった駅ごとに、改札の近くの目の高さに、名前の入った小さな板を置く。通勤する人が毎日その前を通るので、つまずきの石のように、記憶がふだんのくらしの中に生きる。名前を入れる。『労働者38人』という数は忘れやすいが、名前は忘れにくいから。」',
        refs: ['J. E. Young (1992), The counter-monument: Memory against itself in Germany today, Critical Inquiry 18(2), 267–296', 'M. Lin (2000), Boundaries, Simon and Schuster', 'K. Savage (2009), Monument Wars: Washington, D.C., the National Mall, and the Transformation of the Memorial Landscape, University of California Press'] },
      ...RD(src('Maya Ying Lin, original competition submission for the Vietnam Veterans Memorial (1981), Wikisource', 'マヤ・イン・リン「ベトナム戦争戦没者慰霊碑の設計競技への応募文」（1981年、ウィキソース）', 'https://en.wikisource.org/wiki/Maya_Lin%27s_original_competition_submission_for_the_Vietnam_Veterans_Memorial', 5,
          'Underline every word about movement and time. How does Lin want the visitor to feel at the apex?',
          '動きと時間についてのことばすべてに線を引こう。リンは、頂点で訪れた人にどう感じてほしいのか。'),
        src('US National Park Service, Vietnam Veterans Memorial, "Frequently Asked Questions"', '米国立公園局「ベトナム戦争戦没者慰霊碑：よくある問い」', 'https://www.nps.gov/vive/faqs.htm', 4,
          'How many names are on the wall now, and how are they arranged? Why are names still being added?',
          'いま壁には名前がいくつあり、どう並んでいるか。いまも名前が足されるのはなぜか。'),
        src('Jochen Gerz, "Monument Against Fascism" (Harburg, 1986–1993), project page with texts and documents', 'ヨッヘン・ゲルツ「反ファシズムの碑」（ハールブルク、1986〜1993年）の作品のページ（文章と資料）', 'https://jochengerz.eu/works/monument-against-fascism', 16,
          'How did the column work, how many times was it lowered, and what was the public’s response? Why call it a "counter-monument"?',
          '柱はどう働き、何回下げられ、人々はどう応えたか。なぜ「反記念碑」と呼ぶのか。'),
        src('Stolpersteine (Gunter Demnig), "Frequently Asked Questions" and "Facts and Figures"', 'つまずきの石（グンター・デムニッヒ）「よくある問い」と「事実と数字」', 'https://www.stolpersteine.eu/en/information/frequently-asked-questions', 21,
          'Where are the stones placed, who starts an installation, and why are there stones for survivors too? How many stones exist now, in how many countries?',
          '石はどこにうめられ、だれがうめる取り組みをはじめるのか。生きのびた人の石もあるのはなぜか。いま石はいくつ、何か国にあるか。'),
        src('Foundation Memorial to the Murdered Jews of Europe, "Memorial to the Murdered Jews of Europe" (Field of Stelae and Information Centre)', '「虐殺されたヨーロッパのユダヤ人のための記念碑」財団の記念碑のページ（石碑の野と情報センター）', 'https://www.stiftung-denkmal.de/en/memorials/memorial-to-the-murdered-jews-of-europe/', 27,
          'How does Peter Eisenman describe the Field of Stelae? Why was an underground Information Centre with names and family stories added? Compare this central memorial with the scattered Stolpersteine.',
          'ピーター・アイゼンマンは石碑の野をどう説明しているか。名前と家族の話のある地下の情報センターが加えられたのはなぜか。この中心にある記念碑と、散らばるつまずきの石をくらべよう。'),
        tb('wh', '14.2', 'The Spread of Communism', '14-2-the-spread-of-communism', 34,
          'How did the Vietnam War begin and end, according to the section? Why would a memorial in Washington list only American names, and what does that leave out?',
          'この節によると、ベトナム戦争はどうはじまり、どう終わったか。ワシントンの記念碑がアメリカ人の名前だけをならべるのはなぜで、それは何をのこさないか。')),
      px: [['What is written on a Stolperstein?', 'The person’s name, year of birth, fate and date.', 'Here lived…'],
        ['Where is a Stolperstein placed?', 'In front of the last home the person freely chose.', 'Not the grave.'],
        ['How did the Harburg column change over time?', 'It was lowered eight times as it filled with names, until it vanished in 1993.', 'Counter-monument.'],
        ['How are the names on the Vietnam wall ordered?', 'Chronologically, by date of death.', 'Not alphabetical.'],
        ['What is a counter-monument?', 'A memorial that questions the traditional monument, for example by disappearing or involving the public.', 'Against itself.'],
        ['What does the Field of Stelae in Berlin consist of?', 'About 2,700 concrete stelae on a grid, with an underground Information Centre.', 'Eisenman.']],
      pxj: [['つまずきの石には何がきざまれる？', 'その人の名前・生まれた年・運命・日付。', 'ここに住んでいた…。'],
        ['つまずきの石はどこにうめられる？', 'その人が自分でえらんだ最後の家の前。', 'お墓ではない。'],
        ['ハールブルクの柱は時とともにどう変わった？', '名前でうまるたびに8回下げられ、1993年に消えた。', '反記念碑。'],
        ['ベトナムの壁の名前はどう並んでいる？', '亡くなった日付の順。', 'アルファベット順ではない。'],
        ['反記念碑とは？', '消える、人々を加わらせるなどして、ふつうの記念碑を問いなおす記念の形。', '自分に逆らう。'],
        ['ベルリンの石碑の野は何からなる？', 'ごばんの目に並ぶ約2700のコンクリートの石碑と、地下の情報センター。', 'アイゼンマン。']]
    },
    las340u8: {
      w: [null,
        null,
        'The commissions turned remembering into a public procedure: hearings with rules, testimony given in public, findings written into an official report. Memory of atrocity became something a society did together, not only private grief.',
        'Victims spoke at public hearings in their own languages, and the hearings were broadcast across the country. The commission collected about 21,000 victim statements; telling one’s story in public was itself part of the process.',
        'Critics pointed out that many victims never saw justice or adequate reparations, while perpetrators who disclosed fully could receive amnesty. Truth alone did not repair lives, which is why the balance of truth, justice and reparation is still debated.'],
      wj: [null,
        null,
        '委員会は、思い出すことを公の手続きに変えた。決まりのある公聴会、公の場での証言、公式の報告書に書かれる認定。残虐な出来事の記憶は、私的な悲しみだけでなく、社会がいっしょにおこなうことになった。',
        '被害者は公聴会で自分のことばで話し、そのようすは国じゅうに放送された。委員会は約2万1000の被害者の陳述を集めた。公の場で自分の話をすることそのものが、手続きの一部だった。',
        '批判する人は、多くの被害者が正義も十分なつぐないも得られなかったのに、すべてを話した加害者は恩赦を受けられたと指摘した。真実だけでは人生はなおらない。だから真実・正義・つぐないのつり合いは、今も議論されている。'],
      r: {
        0: ['A former police officer applies to South Africa’s Truth and Reconciliation Commission. He admits a 1985 killing but keeps back who gave the order, and says he acted out of personal anger at the victim. Under the 1995 Act, what is likely?',
          'Amnesty is likely to be refused, because the Act requires full disclosure of all relevant facts and an act associated with a political objective',
          ['Amnesty is automatic for every applicant', 'He will receive money for telling part of the story', 'He must be sent to prison before any hearing'],
          'Section 20 of the Act allows amnesty only when the act is "associated with a political objective" and the applicant "has made a full disclosure of all relevant facts". Hiding who gave the order and a personal motive fail both tests. Of about 7,000 applications, roughly 850 were granted.'],
        1: ['A Jeju high school student finds that her great-grandfather was killed in 1949 and the family never spoke of it. According to the lecture, what did the official investigation begun under the 2000 special law establish about such deaths?',
          'The 2003 government report found that state forces (army, police and right-wing groups working with them) were responsible for most of the killings, and the president apologized on behalf of the state',
          ['That no civilians died on Jeju', 'That only the insurgents killed people', 'That the events could not be investigated and should be forgotten'],
          'The 2003 report concluded that state forces were responsible for most killings, among an estimated 25,000 to 30,000 deaths, and President Roh Moo-hyun apologized that year. Later laws restored victims’ honour and provided compensation. A family’s silence could become part of a public, recorded memory.']
      },
      rj: {
        0: ['もと警察官が南アフリカの真実和解委員会に申し立てる。1985年の殺人はみとめるが、だれが命令したかはかくし、被害者への個人的なうらみからやったと言う。1995年の法では、どうなりそう？',
          '恩赦はおそらくみとめられない。法は、関係するすべての事実を話すことと、政治的な目的に結びついた行為であることを求めるから',
          ['どの申し立てる人にも恩赦は自動であたえられる', '話の一部を話したことでお金がもらえる', 'どんな公聴会の前にも刑務所に送られねばならない'],
          '法の第20条は、行為が「政治的な目的に結びついて」いて、申し立てる人が「関係するすべての事実を話した」ときだけ恩赦を認める。命令した人をかくすことと個人の動機は、どちらの条件も満たさない。約7000の申し立てのうち、みとめられたのはおよそ850だった。'],
        1: ['済州の高校生が、ひいおじいさんが1949年に殺され、家族はそのことを一度も話さなかったと知る。講義によると、2000年の特別法でははじまった公式の調査は、こうした死について何を明らかにした？',
          '2003年の政府の報告書は、殺害の多くに国家の力（軍・警察とそれにくみした右派の団体）が責任をもつとし、大統領が国を代表して謝罪した',
          ['済州で市民はだれも亡くなっていない', '武装した蜂起の側だけが人を殺した', '出来事は調べられず、忘れるべきだ'],
          '2003年の報告書は、推定2万5000〜3万人の死者のうち、殺害の多くに国家の力が責任をもつと結論し、盧武鉉大統領はその年に謝罪した。のちの法で、被害者の名誉の回復と補償が定められた。ある家族の沈黙が、公の、記録された記憶の一部になりえた。']
      },
      x: [['The TRC report (Volume 1, chapter 5) distinguishes four notions of truth. Which list is correct?',
          'Factual or forensic truth; personal or narrative truth; social or "dialogue" truth; healing and restorative truth',
          ['Legal truth; scientific truth; religious truth; political truth', 'Past truth; present truth; future truth; eternal truth', 'Government truth; victim truth; perpetrator truth; media truth'],
          'Forensic truth is corroborated evidence about what happened to whom. Narrative truth comes from victims telling their own stories in their own languages. Dialogue truth (Albie Sachs’s term, against "microscope truth") comes from debate and participation. Healing truth places facts in context and acknowledges the harm.'],
        ['The preamble of the 1995 Promotion of National Unity and Reconciliation Act quotes the interim Constitution on what South Africa needs. Which phrase does it quote?',
          '"A need for understanding but not for vengeance, a need for reparation but not for retaliation, a need for ubuntu but not for victimization"',
          ['"An eye for an eye, so that the past is paid in full"', '"A need to forget the past so that no one is blamed"', '"Punishment for every crime before any reconciliation"'],
          'The Act builds its design on this sentence: amnesty for full disclosure, a chance for victims to tell their stories, and reparation and rehabilitation. The report’s chapter on ubuntu links it to restorative justice, which repairs relationships rather than only punishing.']],
      xj: [['TRC の報告書（第1巻第5章）は、真実の4つの考え方を分ける。正しい組み合わせは？',
          '事実の（法医学の）真実、個人の（語りの）真実、社会の（「対話の」）真実、いやしと回復の真実',
          ['法の真実、科学の真実、宗教の真実、政治の真実', '過去の真実、いまの真実、未来の真実、永遠の真実', '政府の真実、被害者の真実、加害者の真実、報道の真実'],
          '事実の真実は、だれに何が起きたかの裏づけのある証拠。語りの真実は、被害者が自分のことばで自分の話をすることから生まれる。対話の真実（アルビー・サックスのことばで、「顕微鏡の真実」と対になる）は、議論と参加から生まれる。いやしの真実は、事実を文脈に置き、害をみとめる。'],
        ['1995年の「国民の統一と和解の促進法」の前文は、南アフリカに何が必要かについて暫定憲法を引く。どのことばを引いている？',
          '「復讐ではなく理解が、報復ではなくつぐないが、迫害ではなくウブントゥが必要だ」',
          ['「目には目を。過去をすべてはらいきるために」', '「だれも責められないよう過去を忘れることが必要だ」', '「和解の前に、すべての罪に罰を」'],
          '法はこの文の上にしくみを組み立てた。すべてを話すことと引きかえの恩赦、被害者が話をする機会、つぐないと回復。報告書のウブントゥの節は、これを、罰するだけでなく関係をなおす修復的正義に結びつける。']],
      f: { tm: 'Example: "I asked my father. He said truth matters most, because without knowing what happened, neither punishment nor forgiveness is honest. I think a society can have all three only partly: South Africa traded punishment for truth through amnesty, and many victims felt that was unfair. Jeju waited more than 50 years for truth, and then the state apologized and paid compensation. My view: truth first, then reparation, and punishment where truth is refused."',
        tmj: '例：「父に聞いた。父は、真実がいちばん大事だと言った。何が起きたかを知らなければ、罰も許しも正直なものにならないから。わたしは、社会が3つすべてを持てるのは部分的にだけだと思う。南アフリカは恩赦によって罰を真実と引きかえにし、多くの被害者はそれを不公平だと感じた。済州は真実まで50年以上待ち、そのあと国が謝罪し、補償した。わたしの考え：まず真実、次につぐない、真実がこばまれるところでは罰。」',
        refs: ['D. Tutu (1999), No Future Without Forgiveness, Doubleday', 'P. B. Hayner (2011), Unspeakable Truths: Transitional Justice and the Challenge of Truth Commissions, 2nd ed., Routledge', 'National Committee for Investigation of the Truth about the Jeju April 3 Incident (2003; revised English translation 2014), The Jeju 4.3 Incident Investigation Report, Jeju 4.3 Peace Foundation'] },
      ...RD(src('Truth and Reconciliation Commission of South Africa Report (1998), Volume 1, chapter 5 "Concepts and Principles", paragraphs from the introduction to "The relationship between truth and reconciliation" (pp. 103–116)', '南アフリカ真実和解委員会の報告書（1998年）第1巻第5章「考え方と原則」の、はじめから「真実と和解の関係」まで（103〜116ページ）', 'https://www.justice.gov.za/trc/report/finalreport/Volume%201.pdf', 47,
          'Find the four notions of truth and an example of each. Why did some people fear that more truth would deepen divisions, and how does the report answer?',
          '真実の4つの考え方と、それぞれの例をさがそう。真実がふえると分断が深まるとおそれた人がいたのはなぜか。報告書はどう答えているか。'),
        src('Promotion of National Unity and Reconciliation Act 34 of 1995 (South Africa): long title, preamble, section 3 (objectives) and section 20 (granting of amnesty)', '南アフリカ「国民の統一と和解の促進法」（1995年第34号）の長い題・前文・第3条（目的）・第20条（恩赦をあたえること）', 'https://www.justice.gov.za/legislation/acts/1995-034.pdf', 30,
          'What period did the commission cover? List the three committees. Which conditions in section 20 must an amnesty applicant meet, and how is a "political objective" judged?',
          '委員会はどの期間をあつかったか。3つの委員会を挙げよう。恩赦を申し立てる人は第20条のどの条件を満たさねばならないか。「政治的な目的」はどう判断されるか。'),
        tb('wh', '14.4', 'Global Tensions and Decolonization (the part on Rhodesia and South Africa)', '14-4-global-tensions-and-decolonization', 8,
          'How did apartheid end, and when were the first elections in which all South Africans could vote?',
          'アパルトヘイトはどう終わり、すべての南アフリカ人が投票できた最初の選挙はいつだったか。'),
        qp('wh', 14, 'ar', 'Answer the application and reflection questions, then write one sentence on what a truth commission could add to a history textbook.', '応用とふりかえりの問いに答え、真実委員会が歴史の教科書に何を加えられるかを1文で書こう。')),
      px: [['What could perpetrators receive from the TRC?', 'Amnesty, if they fully disclosed acts associated with a political objective.', 'Section 20.'],
        ['Name the TRC’s three committees.', 'Human Rights Violations, Amnesty, and Reparation and Rehabilitation.', 'Three tasks.'],
        ['What are the four notions of truth in the TRC report?', 'Forensic, narrative, dialogue (social) and healing (restorative) truth.', 'Four.'],
        ['What did the 2003 Jeju 4.3 report conclude?', 'State forces were responsible for most killings.', 'An apology followed.'],
        ['Roughly how many amnesty applications did the TRC receive and grant?', 'About 7,000; roughly 850 granted.', 'Few.'],
        ['What is ubuntu, as used in the Act?', 'A sense of shared humanity that seeks understanding and repair rather than revenge.', 'Not victimization.']],
      pxj: [['加害者は TRC から何を受けられた？', '政治的な目的に結びついた行為をすべて話せば、恩赦。', '第20条。'],
        ['TRC の3つの委員会を挙げよう。', '人権侵害、恩赦、つぐないと回復。', '3つの仕事。'],
        ['TRC の報告書の真実の4つの考え方は？', '事実（法医学）・語り・対話（社会）・いやし（回復）の真実。', '4つ。'],
        ['2003年の済州4・3の報告書は何と結論した？', '殺害の多くに国家の力が責任をもつ。', 'そのあと謝罪。'],
        ['TRC はおよそいくつの恩赦の申し立てを受け、いくつをみとめた？', '約7000。およそ850をみとめた。', '少ない。'],
        ['法でいうウブントゥとは？', '復讐でなく理解とつぐないを求める、人間どうしのつながりの感覚。', '迫害ではなく。']]
    },
    las340u9: {
      w: ['Each country writes its own textbooks, and a textbook tends to tell a national story with its own nation at the centre. Neighbours then appear mainly as threats or victims, and young citizens on each side learn different stories about the same events.',
        null,
        'Historians, teachers and citizens from Japan, China and South Korea worked together for about three years and published one modern history book in 2005, released in all three languages at the same time, known in Japanese as Mirai o hiraku rekishi.',
        'Joint books do not pretend that disagreements have disappeared. Placing national perspectives side by side and asking students to compare them teaches how the same event can be read through more than one country’s eyes.',
        'The East Asian book was a citizens’ and scholars’ project, not a textbook approved by the three governments, so it was used mainly as supplementary material. It showed what could be agreed, even without official status.'],
      wj: ['どの国も自分の教科書を書き、教科書は自分の国を中心にした国の物語を語りやすい。すると隣の国はおもに脅威か被害者としてあらわれ、それぞれの側の若い市民は、同じ出来事についてちがう話を学ぶ。',
        null,
        '日本・中国・韓国の歴史家・先生・市民が約3年いっしょに働き、2005年に1冊の近現代史の本を、3つのことばで同時に出した。日本では『未来をひらく歴史』として知られる。',
        '共通の本は、意見のちがいが消えたふりをしない。国ごとの見方をならべて、くらべるよう生徒に求めることで、同じ出来事を1つより多くの国の目で読むことを教える。',
        '東アジアの本は、3つの政府が認めた教科書ではなく、市民と学者の取り組みだった。だから、おもに補助の教材として使われた。公式の立場がなくても、何について合意できるかを示した。'],
      r: {
        1: ['A Korean and a Japanese teacher want to start a joint history book. A colleague says: "France and Germany only managed it after 2020, so we need decades more." Which reply corrects the colleague?',
          'The first volume of the Franco-German textbook came out in 2006, in both languages with the same content, about 60 years after the Second World War',
          ['France and Germany have never published a joint textbook', 'The first volume came out in 1870, right after their war', 'It came out in 1945, the year the war ended'],
          'Volume 1 (on the period after 1945) appeared in 2006; volume 2 (1815–1945) followed two years later. The Georg Eckert Institute’s dossier notes that 80,000 copies of the first volume had sold and that it was being translated in Japan and Korea, which is why it is often cited as a model for East Asia.']
      },
      rj: {
        1: ['韓国と日本の先生が、共通の歴史の本をはじめたいと思っている。同僚が「フランスとドイツでも2020年以後にやっとできた。あと何十年もかかる」と言う。同僚の言うことを正す返事は？',
          'ドイツ・フランス共通の教科書の第1巻は2006年に、同じ中身で2つのことばで出た。第二次世界大戦から約60年後',
          ['フランスとドイツは共通の教科書を一度も出していない', '第1巻は戦争のすぐあとの1870年に出た', '戦争が終わった1945年に出た'],
          '第1巻（1945年以後）は2006年、第2巻（1815〜1945年）はその2年後に出た。ゲオルク・エッカート研究所の論文集は、第1巻が8万部売れ、日本と韓国で翻訳されていたと書く。だから東アジアの手本としてよく引かれる。']
      },
      x: [['According to the introduction to the Georg Eckert Institute’s dossier on the Franco-German History Textbook (2009), how do most other cross-border projects (in the Balkans, the Middle East and East Asia) differ from it?',
          'They are mostly "joint materials for teaching and learning" from social or university initiatives, sometimes against governments, not textbooks fitted to both states’ curricula',
          ['They are all official textbooks required by law in every country involved', 'They avoid the twentieth century completely', 'They are written by one country and translated for the others'],
          'The Franco-German book was made to fit both countries’ curricula with government backing. Other projects act "alongside – or sometimes against – governments". In the Israeli-Palestinian case the two national narratives still sit on opposite sides of a double page, which the authors call a first step toward recognising difference.'],
        ['In "A sensitive topic of shared history? World War II" (2009), what does Ulrich Pfeil find when he compares the joint textbook with a German national textbook (Geschichte und Geschehen)?',
          'The joint book gives more perspectives, including much more on the Pacific War, while the German book treats the war’s prehistory from a purely German perspective',
          ['The joint book leaves out the Holocaust to avoid conflict', 'The two books are word for word the same', 'The German book covers Asia in more detail than the joint book'],
          'Pfeil notes that journalists expected the second volume to be harder because of war guilt. He finds that the joint book, like the French Histoire, projects multiple perspectives and dedicates more space to the Pacific War, and that it presents "Viewpoints" on the Wehrmacht’s role in the war of extermination.']],
      xj: [['ゲオルク・エッカート研究所のドイツ・フランス共通歴史教科書についての論文集（2009年）のはじめによると、ほかの国境をこえた取り組み（バルカン・中東・東アジア）は、どこがちがう？',
          'たいていは社会や大学の取り組みによる「教えと学びのための共通の教材」で、ときには政府に逆らい、両国の教育課程に合わせた教科書ではない',
          ['どれも、かかわる国すべてで法が求める公式の教科書', '20世紀をまったくあつかわない', '1つの国が書き、ほかの国のために訳したもの'],
          'ドイツ・フランスの本は、政府の後押しで両国の教育課程に合うようつくられた。ほかの取り組みは「政府とならんで、ときには政府に逆らって」動く。イスラエルとパレスチナの例では、2つの国の物語が見開きの左右にならぶだけだが、著者たちはそれを、ちがいをみとめる道の第一歩と呼ぶ。'],
        ['「共有の歴史のむずかしい話題？第二次世界大戦」（2009年）でウルリッヒ・プファイルは、共通の教科書とドイツの国の教科書（『歴史とできごと』）をくらべて、何を見つける？',
          '共通の本の方が見方が多く、太平洋戦争にずっと多くふれる。ドイツの本は戦争の前史をドイツだけの見方であつかう',
          ['共通の本は対立をさけるためホロコーストを書かない', '2冊はことばまで同じ', 'ドイツの本の方がアジアをくわしくあつかう'],
          'プファイルは、戦争の責任のために第2巻はむずかしいと記者たちが予想したと書く。彼は、共通の本がフランスの教科書と同じく多くの見方を示し、太平洋戦争により多くの場所をさき、絶滅戦争での国防軍の役割について「いろいろな見方」の欄を置いていると見る。']],
      f: { tm: 'Example: "I compared how the end of the Korean War (1953) is described. A Korean source calls it an armistice that left the peninsula divided, with the war ‘not ended’. A Chinese source calls it the victory of the War to Resist America and Aid Korea. Both use the same date, but one stresses a wound that is still open and the other a success. Reading both, I understood why talks about the war can go wrong even when the facts agree."',
        tmj: '例：「朝鮮戦争の終わり（1953年）がどう書かれているかをくらべた。韓国の資料は、半島を分けたままの休戦で、戦争は『終わっていない』とする。中国の資料は『抗美援朝戦争』の勝利と呼ぶ。日付は同じだが、一方はまだ開いた傷を、もう一方は成功を強調する。両方を読んで、事実が一致していても、戦争についての話がうまくいかないことがある理由がわかった。」',
        refs: ['P. Geiss and G. Le Quintrec (eds.) (2006), Histoire/Geschichte: L’Europe et le monde depuis 1945, Nathan/Klett', 'Japan-China-Korea Common History Text Tri-National Committee (2005), Mirai o hiraku rekishi (A History to Open the Future), Kobunken', 'F. Pingel (2010), UNESCO Guidebook on Textbook Research and Textbook Revision, 2nd ed., UNESCO and Georg Eckert Institute'] },
      ...RD(src('C. Defrance, R. Marcowitz and U. Pfeil (2009), "Introduction: Europe and the World from the Congress of Vienna to 1945", Eckert.Dossiers 1, Georg Eckert Institute', 'C・ドフランス、R・マルコヴィッツ、U・プファイル「はじめに：ウィーン会議から1945年までのヨーロッパと世界」（2009年、エッカート論文集1）', GEI + '3d6141b8-70a2-41f5-b3c7-d0c41549cc18/download', 20,
          'What other joint history projects does the introduction list? What is the difference between "joint educational works" and "joint materials for teaching and learning"?',
          'はじめに挙げられている、ほかの共通の歴史の取り組みは何か。「共通の教育の本」と「教えと学びのための共通の教材」のちがいは何か。'),
        src('U. Pfeil (2009), "Part 7: A sensitive topic of shared history? World War II", Eckert.Dossiers 1, Georg Eckert Institute', 'U・プファイル「第7部：共有の歴史のむずかしい話題？第二次世界大戦」（2009年、エッカート論文集1）', GEI + '72b55362-78e3-4663-a9d3-0c250c3ddf95/download', 22,
          'Which three textbooks does Pfeil compare? Find one place where the joint book gives more than one perspective. What would a joint Japanese-Korean-Chinese chapter on 1945 need to include?',
          'プファイルはどの3冊をくらべているか。共通の本が1つより多くの見方を示している所を1つさがそう。日本・韓国・中国の共通の1945年の章には何が必要だろうか。'),
        src('A. Körber (2009), "The Franco-German history textbook from the perspective of specialist didactics", Eckert.Dossiers 1, Georg Eckert Institute', 'A・ケルバー「教科の教え方の目から見たドイツ・フランス共通歴史教科書」（2009年、エッカート論文集1）', 'https://repository.gei.de/bitstreams/9219cfe0-79c8-4796-b302-481e88526cb6/download', 30,
          'What does Körber praise and what does he criticise? Whose perspectives, besides French and German, does he say get too little weight?',
          'ケルバーは何をほめ、何を批判しているか。フランスとドイツ以外の、だれの見方が軽くあつかわれすぎだと言っているか。'),
        tb('wh', '14.5', 'A New World Order', '14-5-a-new-world-order', 21,
          'Read this section as a textbook writer. Whose perspective is at the centre? Rewrite one paragraph so that a reader from another region would also recognise their history in it.',
          '教科書を書く人として、この節を読もう。だれの見方が中心にあるか。ほかの地域の読み手も自分の歴史を見つけられるよう、1段落を書きなおそう。')),
      px: [['Why can national textbooks create distrust?', 'Each tells a national story with its own country at the centre.', 'Narrative.'],
        ['When did the first Franco-German textbook volume appear?', '2006, the same content in both languages.', 'After 1945 volume.'],
        ['What was published in East Asia in 2005?', 'A shared modern history book by Japanese, Chinese and Korean historians, teachers and citizens, in three languages.', 'History that opens the future.'],
        ['How do joint textbooks treat disagreements?', 'They show national perspectives side by side and ask students to compare.', 'Not erased.'],
        ['What is multiperspectivity?', 'Presenting several different perspectives on the same past event.', 'Körber.'],
        ['How was the East Asian book used?', 'Mainly as supplementary material, not as an official textbook.', 'Not approved.']],
      pxj: [['国の教科書が不信を生みうるのはなぜ？', 'それぞれが自分の国を中心にした国の物語を語るから。', '物語。'],
        ['ドイツ・フランス共通の教科書の第1巻はいつ出た？', '2006年。2つのことばで同じ中身。', '1945年以後の巻。'],
        ['2005年に東アジアで何が出た？', '日本・中国・韓国の歴史家・先生・市民による共通の近現代史の本。3つのことばで。', '未来をひらく歴史。'],
        ['共通の教科書は意見のちがいをどうあつかう？', '国ごとの見方をならべ、くらべるよう生徒に求める。', '消さない。'],
        ['多くの見方（マルチパースペクティブ）とは？', '同じ過去の出来事について、いくつかのちがう見方を示すこと。', 'ケルバー。'],
        ['東アジアの本はどう使われた？', '公式の教科書ではなく、おもに補助の教材として。', '認められていない。']]
    },
    las340u10: {
      w: ['Oral history records the memories of ordinary people in interviews and keeps them as sources. It adds voices that official papers often miss, and it treats the interview as a collaboration between interviewer and narrator.',
        'Since 2012, Hiroshima has trained successors, often younger volunteers, who spend about three years learning one survivor’s story so they can retell it accurately after that survivor has died. It is a planned move from living witness to trained retelling.',
        null,
        'Hibakusha who told their experiences to students and visitors were called kataribe, storytellers. Their direct testimony shaped the movement against nuclear weapons; denshosha are the trained successors who carry those stories on.',
        'Since 2015 the Shoah Foundation has filmed survivors answering a great many questions, so that visitors can ask a question and the recorded survivor responds. The method keeps a conversation possible after the witness is gone.'],
      wj: ['オーラル・ヒストリーは、ふつうの人の記憶をインタビューで記録し、資料として保つ。公の書類がのがしがちな声を加え、インタビューを、聞く人と語る人の共同の仕事としてあつかう。',
        '2012年から広島は、伝承者を育てている。多くは若いボランティアで、約3年かけて1人の被爆者の話を学び、その人が亡くなったあとも正確に語れるようにする。生きた証人から、訓練された語りへの計画的な引きつぎ。',
        null,
        '生徒や訪問者に体験を語った被爆者は、語り部と呼ばれた。その直接の証言が核兵器に反対する運動をかたちづくった。伝承者は、その話を受けついで運ぶ、訓練された後継者。',
        '2015年からショア財団は、生きのびた人がとても多くの問いに答えるところを撮影している。訪れた人が問うと、記録された証人が答える。証人がいなくなっても会話ができるようにする方法。'],
      r: {
        2: ['A student writing about the 2024 Nobel Peace Prize claims it went to the United Nations for its work on nuclear weapons. What should she correct, and why does the correction matter for this course?',
          'It went to Nihon Hidankyo, the survivors’ organization, "for demonstrating through witness testimony that nuclear weapons must never be used again"',
          ['It went to the Red Cross for medical care after the bombings', 'It went to UNESCO for listing the Atomic Bomb Dome', 'No prize was given in 2024'],
          'The Norwegian Nobel Committee honoured a grassroots group of hibakusha founded in 1956, and named witness testimony itself as the reason. For a course on memory, this is a rare case of personal memory, told again and again, being recognised as a force in world politics.']
      },
      rj: {
        2: ['2024年のノーベル平和賞について書く学生が、賞は核兵器についての仕事で国連にあたえられたと書いた。何を正すべきか。その訂正がこの科目にとって大事なのはなぜか。',
          '賞は被爆者の団体である日本被団協に、「証言によって、核兵器は二度と使われてはならないことを示した」ことであたえられた',
          ['原爆のあとの医療のため、赤十字に', '原爆ドームを登録したため、ユネスコに', '2024年は賞があたえられなかった'],
          'ノルウェー・ノーベル委員会は、1956年にできた被爆者の草の根の団体をたたえ、証言そのものを理由に挙げた。記憶の科目にとって、くりかえし語られた個人の記憶が、世界の政治を動かす力としてみとめられた、まれな例。']
      },
      x: [['In his Nobel lecture (2024), what does Terumi Tanaka of Nihon Hidankyo say about the future of survivor testimony?',
          'Ten years from now there may be only a handful of firsthand survivors able to testify, so he hopes the next generation will build on their efforts',
          ['Survivors will keep testifying for another hundred years', 'Testimony is no longer needed because everyone agrees', 'Only the Japanese government should tell the survivors’ story'],
          'Tanaka was 13 and about 3 kilometres from ground zero in Nagasaki. He describes Hidankyo’s founding in August 1956, the "nuclear taboo" their movement helped create, and the government’s refusal of State compensation. His warning about time is the reason for successors and digital testimony.'],
        ['According to the Oral History Association’s core principles, what is the hallmark of an oral history interview?',
          'A dynamic, collaborative relationship between interviewer and narrator, with ongoing consent and respect for the narrator and community',
          ['A list of fixed questions that the narrator must answer exactly', 'A secret recording made without the narrator’s knowledge', 'An interview edited so that only the historian’s view remains'],
          'The principles say narrators shape the interview by what they think important, that consent must continue from the first meeting to the final product, that power differences need care, and that interviews should be preserved and made accessible where possible.']],
      xj: [['ノーベル賞講演（2024年）で、日本被団協の田中熙巳さんは、被爆者の証言の未来について何と言っている？',
          '10年後には、自分の体験として証言できる被爆者はほんのわずかになっているかもしれない。だから次の世代が自分たちの努力を受けついでほしい',
          ['被爆者はあと100年は証言を続ける', 'みんな同意しているので、もう証言はいらない', '被爆者の話は日本政府だけが語るべきだ'],
          '田中さんは13歳のとき、長崎の爆心地から約3キロにいた。1956年8月の被団協の結成、運動がつくるのを助けた「核のタブー」、国が国家補償をこばんできたことを語る。時間についての彼の警告こそ、伝承者やデジタルの証言が生まれた理由。'],
        ['米国オーラル・ヒストリー協会の基本の原則によると、オーラル・ヒストリーのインタビューのしるしは何？',
          '聞く人と語る人のあいだの、動きのある共同の関係。同意を続けてとり、語る人とその共同体を敬う',
          ['語る人が正確に答えねばならない、決まった問いのリスト', '語る人に知らせずにとる秘密の録音', '歴史家の見方だけが残るよう編集したインタビュー'],
          '原則は、語る人が大事だと思うことでインタビューをかたちづくること、最初の出会いから最後の成果まで同意を続けること、力の差に気をつけること、できるかぎりインタビューを保存して使えるようにすることを求める。']],
      f: { tm: 'Example: "I interviewed my grandfather (with his permission) for 10 minutes about the year our village got electricity, 1971. I asked open questions: What was the first thing you noticed? What changed in the evenings? He said the first thing was that his mother stopped going to bed at sunset. I saved the file with the date and his name, and asked whether he would let me share it with my class. He said yes, but not the part about his brother."',
        tmj: '例：「祖父に（許しをもらって）10分、村に電気が来た1971年のことを聞いた。開いた問いを使った。最初に気づいたことは？ 夜は何が変わった？ 祖父は、まず母親が日がしずむとねるのをやめたと言った。ファイルに日付と名前をつけて保存し、クラスで共有してよいか聞いた。祖父は、いいが、兄の話の部分はだめだと言った。」',
        refs: ['A. Portelli (1991), The Death of Luigi Trastulli and Other Stories: Form and Meaning in Oral History, SUNY Press', 'P. Thompson and J. Bornat (2017), The Voice of the Past: Oral History, 4th ed., Oxford University Press', 'Hiroshima City (2012– ), A-bomb Legacy Successor (denshosha) training program'] },
      ...RD(src('Nihon Hidankyo, Nobel Lecture, delivered by Terumi Tanaka (Oslo, 10 December 2024)', '日本被団協のノーベル賞講演（田中熙巳さん、2024年12月10日、オスロ）', 'https://www.nobelprize.org/prizes/peace/2024/nihon-hidankyo/lecture/', 20,
          'What did Tanaka see in Nagasaki at age 13? What two demands has Hidankyo made since 1956? What does he ask of the next generation?',
          '田中さんは13歳のとき長崎で何を見たか。被団協は1956年からどんな2つの要求をしてきたか。次の世代に何を求めているか。'),
        src('Norwegian Nobel Committee, Award ceremony speech, Nobel Peace Prize 2024', 'ノルウェー・ノーベル委員会「2024年ノーベル平和賞の授賞式の演説」', 'https://www.nobelprize.org/prizes/peace/2024/ceremony-speech/', 19,
          'Why did the committee choose witness testimony as the reason for the prize? What does the speech say will happen when the hibakusha are no longer with us?',
          '委員会はなぜ証言を賞の理由にえらんだのか。被爆者がもういなくなったら何が起きると、演説は言っているか。'),
        src('Oral History Association, "OHA Core Principles" (Principles and Best Practices, 2018)', '米国オーラル・ヒストリー協会「基本の原則」（2018年の原則とよいやり方）', 'https://oralhistory.org/oha-core-principles/', 6,
          'Which principles would you follow in your 10-minute interview? Which one is hardest for a family interview?',
          '10分のインタビューで、どの原則に従うか。家族へのインタビューでいちばんむずかしいのはどれか。'),
        src('USC Shoah Foundation, "Dimensions in Testimony"', '南カリフォルニア大学ショア財団「証言の次元」', 'https://sfi.usc.edu/dit', 4,
          'How does an interactive biography work? Would you be comfortable asking a recorded survivor a hard question? Why or why not?',
          '対話できる伝記はどう働くか。記録された証人に、むずかしい問いをすることに抵抗はないか。それはなぜか。'),
        tb('ls', '15.3', 'Cognition and Memory in Late Adulthood', '15-3-cognition-and-memory-in-late-adulthood', 26,
          'Which kinds of memory change with age, and which stay strong? What does this mean for interviewing someone in their nineties?',
          '年とともに変わる記憶と、強いままの記憶はどれか。90代の人にインタビューするとき、それは何を意味するか。'),
        qp('ls', 15, 'rq', 'Answer the review questions, then write three open questions you would ask an older person about their life.', '復習の問いに答え、年上の人に人生について聞く開いた問いを3つ書こう。')),
      px: [['What is oral history?', 'Recording ordinary people’s memories through interviews and preserving them as sources.', 'Interviews.'],
        ['What are kataribe?', 'Hibakusha storytellers who tell their own experiences.', 'Storytellers.'],
        ['What are denshosha?', 'Trained successors who learn a survivor’s story over about three years to retell it.', 'Successors.'],
        ['Why did Nihon Hidankyo receive the 2024 Peace Prize?', 'For demonstrating through witness testimony that nuclear weapons must never be used again.', 'Testimony.'],
        ['What is Dimensions in Testimony?', 'Interactive recordings in which visitors ask questions and a recorded survivor answers.', 'Since 2015.'],
        ['Name two OHA core principles.', 'A collaborative relationship with the narrator; ongoing consent; respect; care for power differences; preservation.', 'Respect.']],
      pxj: [['オーラル・ヒストリーとは？', 'ふつうの人の記憶をインタビューで記録し、資料として保つこと。', 'インタビュー。'],
        ['語り部とは？', '自分の体験を語る被爆者。', '語る人。'],
        ['伝承者とは？', '約3年かけて被爆者の話を学び、語りつぐ訓練を受けた後継者。', '後継者。'],
        ['日本被団協が2024年の平和賞を受けたのはなぜ？', '証言によって、核兵器は二度と使われてはならないと示したから。', '証言。'],
        ['「証言の次元」とは？', '訪れた人が問うと、記録された証人が答える、対話できる記録。', '2015年から。'],
        ['オーラル・ヒストリー協会の基本の原則を2つ挙げよう。', '語る人との共同の関係、続けてとる同意、敬意、力の差への気くばり、保存。', '敬意。']]
    },
    las340u11: {
      w: ['Official historians called sagwan sat in royal meetings and wrote down what was said and done. After a king died, an office compiled their drafts into the Annals of his reign. By law the Annals could not be opened without a very special reason, and even kings could not read them, so a historian could write what he saw without fearing the king he served.',
        'During the Japanese invasions of 1592–1598, the copies kept in the other archives were lost, and only the set at the Jeonju Sago survived, carried by local scholars into the mountains. That one set became the basis for new editions.',
        'The Annals show three habits that archivists still teach: keep record-makers independent of the powerful people they record, copy carefully, and store copies in more than one place. Joseon even kept records of the compilers’ names, of storage, and of each airing of the books in the sun.',
        null,
        null],
      wj: ['史官とよばれる役人が王の会議にいて、言われたこと・行われたことを書きとった。王が死ぬと、役所がその下書きをまとめてその治世の実録にした。法により、実録はよほどの理由がなければ開けず、王でさえ読めなかった。だから史官は、仕える王をおそれずに見たことを書けた。',
        '1592〜1598年の日本の侵攻で、ほかの書庫の写しは失われ、全州史庫の1組だけが生きのびた。地元の学者が山へ運んだのだ。その1組が、新しい版のもとになった。',
        '実録は、記録の専門家がいまも教える3つの習慣を示す。記録する人を、記録される権力者から独立させる。ていねいに写す。写しを1か所より多い場所に置く。朝鮮は、編さんした人の名前・保管・本を日に干したことまで記録していた。',
        null,
        null],
      r: {
        3: ['A company president trips over a cable during a meeting and tells the minute-taker: "Leave that out of the minutes." Which episode in the Annals of the Joseon Dynasty shows the opposite practice?',
          'In 1404 King Taejong fell from his horse while hunting and told his attendants not to let the historian know; the historian wrote down both the fall and the order',
          ['King Taejong ordered the historian to write the fall in large letters', 'The historian obeyed and left the fall out of the record', 'King Taejong rewrote the entry himself after reading the drafts'],
          'The entry survives precisely because the historian did not obey the order. The king’s wish to hide a small embarrassment became part of the record. That is what independence of the record-keeper means in practice: the people recorded do not decide what is recorded.'],
        4: ['A town keeps every official record on one server in one building. A council member asks what history teaches about this. Which lesson from the Annals after the invasions of the 1590s fits best?',
          'After only the Jeonju copy survived, new copies were spread across several remote mountain archives, so one war or fire could not destroy them all',
          ['The Annals were moved into the king’s bedroom so that only he could guard them', 'All copies were sent to Japan for safekeeping', 'The court decided to keep only one copy to avoid errors'],
          'Joseon’s answer to near-total loss was distance and duplication: new editions went to archives on Mount Jeongjok, Odae, Jeoksang and Taebaek. Today we would say "keep backups in different places", which is the same idea.']
      },
      rj: {
        3: ['会社の会議で、社長がコードにつまずいて、記録係に「いまのは議事録から外して」と言う。朝鮮王朝実録のどの話が、その反対のやり方を示している？',
          '1404年、太宗は狩りで落馬し、史官に知らせるなと家来に言った。史官は落馬とその命令の両方を書いた',
          ['太宗は落馬を大きな字で書けと史官に命じた', '史官は命令に従い、落馬を記録から外した', '太宗が下書きを読んで、自分で書きなおした'],
          'この記録が残っているのは、史官が命令に従わなかったからだ。小さなはじを隠したいという王の願いそのものが、記録の一部になった。記録する人の独立とは、実際にはこういうこと。記録される人が、何を記録するかを決めない。'],
        4: ['ある町が、公の記録をすべて1つの建物の1台のサーバーに置いている。議員が「歴史から何が学べるか」と聞く。1590年代の侵攻のあとの実録の教えで、いちばん合うのは？',
          '全州の写しだけが生きのびたあと、新しい写しをいくつもの人里はなれた山の書庫に分けた。1つの戦争や火事で、すべてがなくならないように',
          ['王だけが守れるように、実録を王の寝室に移した', 'すべての写しを、守るために日本へ送った', 'まちがいをさけるため、写しを1つだけにすると決めた'],
          'ほとんどすべてを失ったときの朝鮮の答えは、距離と複製だった。新しい版は、鼎足山・五台山・赤裳山・太白山の書庫に送られた。いまなら「ちがう場所にバックアップを置く」と言う。同じ考え。']
      },
      x: [['According to Hilary Jenkinson’s Manual of Archive Administration (1922), why can archives be trusted as evidence in a way that a memoir cannot?',
          'They were drawn up or used in the course of an official transaction and kept in their creators’ own custody, not written for posterity, which gives them impartiality and authenticity',
          ['Historians chose them later because they were the most interesting documents', 'Kings wrote them carefully for future readers', 'They were copied many times by hand, which removed every mistake'],
          'Jenkinson names two qualities, Impartiality and Authenticity. Because archives were "not drawn up in the interest or for the information of Posterity", they do not argue with us; and because of unbroken custody, we can trust that they are what they claim to be. A memoir, written to be read later, has neither guarantee.'],
        ['In the Zuo zhuan (James Legge’s translation, 1872), what happened after the minister Cui Zhu (Ts’uy Ch’oo) of Qi killed his ruler in 548 BCE?',
          'The grand historiographer wrote "Cui Zhu murdered his ruler" and was put to death; two brothers wrote the same and were killed; a third wrote it too and was left alone',
          ['The historiographer wrote that the ruler died of illness, as Cui Zhu ordered', 'The historians burned all the records of Qi', 'Cui Zhu rewarded the historian for his honesty'],
          'Legge also records that a historiographer in the south set out with his tablets to write the same words, and turned back only when he heard it was already written. Two thousand years before the Joseon sagwan, this story was already the model of a record that power cannot change.']],
      xj: [['ヒラリー・ジェンキンソンの『文書館の運営の手引き』（1922年）によると、文書館の記録は、回想録とちがって、なぜ証拠として信用できる？',
          '公の仕事の中でつくられ、使われ、つくった側の手もとで保管されたもので、後の世のために書かれたものではない。だから公平さと本物らしさがある',
          ['歴史家があとで、いちばんおもしろい文書をえらんだから', '王が未来の読み手のためにていねいに書いたから', '手で何度も写したので、まちがいがすべて消えたから'],
          'ジェンキンソンは2つの性質、公平さ（Impartiality）と本物らしさ（Authenticity）を挙げる。記録は「後の世の利益や情報のために」書かれたのではないので、わたしたちに向かって主張しない。また、保管がとぎれていないので、それが名のるとおりのものだと信じられる。後で読まれるために書く回想録には、どちらの保証もない。'],
        ['『春秋左氏伝』（ジェームズ・レッグの英訳、1872年）によると、紀元前548年に斉の崔杼（さいちょ）が君主を殺したあと、何が起きた？',
          '太史は「崔杼、其の君を弑す」と書いて殺された。2人の弟も同じように書いて殺された。3人めの弟もそう書き、そのままにされた',
          ['太史は崔杼の命令どおり、君主は病気で死んだと書いた', '史官たちは斉の記録をすべて燃やした', '崔杼は正直さをほめて史官にほうびをあたえた'],
          'レッグの訳は、南の史官が同じことばを書くために竹簡を持って出かけ、もう書かれたと聞いて引き返したことも伝える。朝鮮の史官より2000年前に、この話はすでに、権力が変えられない記録の手本だった。']],
      f: { tm: 'Example: "My most important files are my family photos, my degree certificate and my passport scan. They were all on my phone only. This week I copied the photos to an external drive kept at my parents’ house and the documents to a cloud folder. Now no single loss, like the phone breaking, can take everything. Like the Joseon archives, I also wrote a short list of where each copy is and the date I made it."',
        tmj: '例：「いちばん大事なファイルは、家族の写真、卒業証書、パスポートのスキャンだ。全部スマホの中だけにあった。今週、写真を親の家に置く外付けドライブに、書類をクラウドのフォルダに写した。これで、スマホがこわれるような1つの損失で全部がなくなることはない。朝鮮の書庫のように、どの写しがどこにあり、いつつくったかの短いリストも書いた。」',
        refs: ['UNESCO Memory of the World Register, "The Annals of the Choson Dynasty" (inscribed 1997)', 'Choi Byonghyon, trans. (2014), The Annals of King T’aejo: Founder of Korea’s Chosŏn Dynasty, Harvard University Press', 'National Institute of Korean History, Annals of the Joseon Dynasty online database (sillok.history.go.kr, Korean and Classical Chinese)'] },
      ...RD(src('Hilary Jenkinson (1922), A Manual of Archive Administration, Part I "Introductory", §§1–5 (pp. 1–16), Clarendon Press', 'ヒラリー・ジェンキンソン『文書館の運営の手引き』（1922年）第1部「序」1〜5節（1〜16ページ）（英語）', 'https://archive.org/details/manualofarchivea00jenkuoft', 55,
          'How does Jenkinson define archives? Why does he say they are "not drawn up in the interest or for the information of Posterity"? What are the archivist’s duties?',
          'ジェンキンソンは文書館の記録をどう定義するか。なぜそれは「後の世の利益や情報のために書かれたのではない」と言うのか。文書館員の務めは何か。'),
        src('Hilary Jenkinson (1922), A Manual of Archive Administration, Part II, §6 "The Moral Defence of Archives" (pp. 66–70)', 'ヒラリー・ジェンキンソン『文書館の運営の手引き』（1922年）第2部6節「文書館の道徳的な守り」（66〜70ページ）（英語）', 'https://archive.org/details/manualofarchivea00jenkuoft', 16,
          'What does Jenkinson mean by "neither suppressio veri nor suggestio falsi"? Who may alter a record, and why must old lists never be destroyed?',
          '「真実をかくさず、うそをほのめかさず」とはどういう意味か。だれなら記録を変えてよいのか。古い目録を決してこわしてはならないのはなぜか。'),
        src('National Library of Korea, "Documents of the Joseon Royal Family: Description of the History of the Royal Family"', '韓国国立中央図書館「朝鮮王室の文書：王室の歴史の記述」（英語）', 'https://www.nl.go.kr/EN/contents/EN31102000000.do', 3,
          'How large are the Annals? Which other records did Joseon keep about the Annals themselves? Who was not allowed to read them?',
          '実録はどれくらい大きいか。朝鮮は、実録そのものについて、ほかにどんな記録を残したか。だれが読むことを許されなかったか。'),
        src('Korea JoongAng Daily (6 July 2026), "All four editions of the Annals of the Joseon Dynasty to be displayed together for first time"', 'コリア・ジュンアン・デイリー「朝鮮王朝実録の4つの版、はじめて一堂に」（2026年7月6日）（英語）', 'https://www.koreajoongangdaily.com/lifestyle/all-four-editions-of-the-annals-of-the-joseon-dynasty-to-be-displayed-together-for-first-time/12756714', 6,
          'Where were the four editions kept, and where are they now? What difference can visitors see between the Jeonju and Odaesan editions?',
          '4つの版はどこに置かれ、いまどこにあるか。全州の版と五台山の版のあいだに、見る人はどんなちがいを見られるか。'),
        src('The Chinese Classics, vol. V: The Ch’un Ts’ew with the Tso Chuen, trans. James Legge (1872), Duke Seang, year XXV (pp. 514–515)', '『春秋左氏伝』（ジェームズ・レッグ英訳『中国古典』第5巻、1872年）襄公25年（514〜515ページ）（英語）', 'https://archive.org/details/chineseclassics52legg', 6,
          'What did the grand historiographer write, and what did it cost his family? Why did the historiographer in the south turn back?',
          '太史は何と書き、それは家族に何をもたらしたか。南の史官はなぜ引き返したか。'),
        tb('fis', '2.1', 'Practices and Frameworks for Data Management', '2-1-practices-and-frameworks-for-data-management', 32,
          'What is data governance, and what does the data life cycle include? Which of today’s practices (quality, retention, security) did the Joseon archives already follow?',
          'データガバナンスとは何で、データのライフサイクルには何がふくまれるか。いまのやり方（品質・保存・安全）のうち、朝鮮の書庫がすでに守っていたものはどれか。')),
      px: [['Who were the sagwan?', 'Official historians who attended royal meetings and wrote down what was said and done.', 'Historians.'],
        ['Why could kings not read the Annals?', 'To keep the record fair and impartial, so historians need not fear the king.', 'Independence.'],
        ['How many years do the Annals cover?', '472 years, from 1392 to 1863.', 'Taejo to Cheoljong.'],
        ['Which copy survived the 1590s invasions?', 'The set at the Jeonju Sago.', 'Jeonju.'],
        ['What two qualities of archives does Jenkinson name?', 'Impartiality and Authenticity.', 'Two words.'],
        ['When did the Annals enter the Memory of the World register?', 'In 1997, with the Hunminjeongeum.', '1997.']],
      pxj: [['史官とは？', '王の会議にいて、言われたこと・行われたことを書きとった役人の歴史家。', '歴史家。'],
        ['王が実録を読めなかったのはなぜ？', '記録を公平にたもち、史官が王をおそれずにすむように。', '独立。'],
        ['実録は何年分をあつかう？', '1392年から1863年まで、472年。', '太祖から哲宗。'],
        ['1590年代の侵攻を生きのびたのはどの写し？', '全州史庫の1組。', '全州。'],
        ['ジェンキンソンが挙げる文書館の記録の2つの性質は？', '公平さと本物らしさ。', '2つのことば。'],
        ['実録が世界の記憶に登録されたのはいつ？', '1997年、訓民正音とともに。', '1997年。']]
    },
    las340u12: {
      w: ['For most of history, forgetting was the default: paper decayed, people moved away, stories faded. Digital storage is now cheap and search is instant, so an old mistake or an unfair accusation can follow a person for life unless someone acts to remove it.',
        null,
        'In Delete (2009), Viktor Mayer-Schönberger argued that perfect digital memory makes it hard for people to change and to be forgiven, because their past is always one search away. He suggested that information could carry expiry dates, so that forgetting is built back in.',
        'Storing became cheaper than deciding what to throw away, and search engines made any stored item easy to find by a person’s name. That is the reversal: remembering is now automatic, and forgetting takes effort.',
        null],
      wj: ['歴史のほとんどで、忘れるのがふつうだった。紙はくさり、人は引っこし、話は消えていった。いまはデジタルの保存が安く、検索は一瞬だ。だから、昔のまちがいやいわれのない非難は、だれかが消そうと動かないかぎり、一生その人についてまわりうる。',
        null,
        'ヴィクトル・マイヤー＝ショーンベルガーは『デリート』（2009年）で、完全なデジタルの記憶は、人が変わり、ゆるされるのをむずかしくすると論じた。過去がいつも検索1回の近さにあるからだ。情報に有効期限をつけ、忘れることをとりもどせばよいと提案した。',
        'しまうほうが、何を捨てるか決めるより安くなった。そして検索エンジンは、しまった物を人の名前ですぐ見つけられるようにした。これが逆転だ。覚えていることは自動になり、忘れるには努力がいる。',
        null],
      r: {
        1: ['A woman in Germany finds that searching her name shows a 2012 local news story about a small unpaid bill, long since paid. She asks a friend whether winning a delisting request would erase the story from the newspaper’s website. What should the friend say?',
          'No. Delisting only removes the link from results of searches made on her name; the newspaper page stays online and can still be found by other searches or directly',
          ['Yes. The newspaper must delete the article everywhere', 'Yes. The search engine shuts down the newspaper’s website', 'No. Nothing changes at all after a successful request'],
          'This follows the 2014 Costeja judgment as the Article 29 Working Party explained it: "No information is deleted from the original source". The aim is to stop a person’s name from leading straight to outdated information, while the press archive itself stays intact.'],
        4: ['A former mayor, convicted of taking bribes while in office ten years ago, asks a search engine to delist news reports of the conviction. Under the common criteria used by European data protection authorities, which outcome is most likely?',
          'The request is likely refused, because he played a role in public life and the reports concern a serious offence connected with that role',
          ['The request must be accepted, because everyone has an absolute right to be forgotten', 'The newspapers must delete their reports at once', 'The request is accepted, because ten years always makes information irrelevant'],
          'Delisting is a balance, not an automatic right. The criteria ask whether the person plays a role in public life, whether they were a minor, whether the information is accurate, how old it is and whether it concerns a criminal offence. A private person’s minor old debt usually passes; a public official’s abuse of office usually does not, because the public has a strong interest in knowing it.']
      },
      rj: {
        1: ['ドイツの女性が、自分の名前で検索すると、2012年の地元のニュース（とっくに払った小さな未払い）が出てくることに気づく。削除の求めが通れば、新聞のサイトから記事が消えるのか、友だちに聞く。友だちは何と答えるべき？',
          'いいえ。削除で消えるのは、彼女の名前での検索結果のリンクだけ。新聞のページはネットに残り、ほかの検索や直接のアクセスで見つけられる',
          ['はい。新聞はあらゆる所から記事を消さなければならない', 'はい。検索エンジンが新聞のサイトを閉じる', 'いいえ。求めが通っても何も変わらない'],
          'これは、第29条作業部会が説明した2014年のコステハ判決のとおり。「もとの情報源からは何も消されない」。ねらいは、人の名前から古い情報へまっすぐたどりつかないようにすることで、新聞の記録そのものはそのまま残る。'],
        4: ['10年前、在任中にわいろを受けとって有罪になった元市長が、その有罪のニュースを検索結果から消すよう検索エンジンに求める。ヨーロッパのデータ保護の機関が使う共通の基準で、いちばんありそうな結果は？',
          '求めは断られそう。彼は公の生活で役割をもち、記事はその役割にかかわる重い罪についてのものだから',
          ['だれにも忘れられる絶対の権利があるので、求めは受け入れなければならない', '新聞はすぐに記事を消さなければならない', '10年たてば情報はいつも無関係になるので、求めは受け入れられる'],
          '削除はつり合いの問題で、自動の権利ではない。基準は、その人が公の生活で役割をもつか、未成年だったか、情報は正確か、どれほど古いか、犯罪にかかわるかを問う。ふつうの人の小さな古い借金なら通りやすいが、公の役人が職をみだしたことは、社会が知る強い利益があるので、ふつうは通らない。']
      },
      x: [['According to the Article 29 Working Party guidelines on the Google Spain judgment (WP 225, 2014), where should a delisting take effect?',
          'On all relevant domains, including .com, because limiting it to EU domains would not guarantee the person’s rights',
          ['Only on the search engine’s domain for the person’s home country', 'Only on the newspaper’s own website', 'Only for users who are logged in'],
          'The guidelines also say search engines should not, as a general practice, tell webmasters that their pages were delisted, and they list common criteria for complaints, such as a role in public life, being a minor, accuracy, and whether the data concerns a criminal offence. In 2019 the Court of Justice (Google v CNIL) narrowed this: EU law requires delisting on the versions for all member states, though not on every version worldwide.'],
        ['According to the European Data Protection Board’s Guidelines 5/2019, which articles of the GDPR can serve as the legal basis for a delisting request?',
          'Both Article 17 (right to erasure) and Article 21 (right to object)',
          ['Only Article 85 on freedom of expression', 'Only the national law of the search engine’s home country', 'None, because the GDPR does not apply to search engines'],
          'The Board explains that the right to object is "expressly foreseen" as a ground for erasure, and that each request requires a balance between the person’s privacy and internet users’ interest in access to the information, which can change as time passes.']],
      xj: [['グーグル・スペイン判決についての第29条作業部会のガイドライン（WP225、2014年）によると、削除はどこで効くべき？',
          '.com をふくむ、関係するすべてのドメインで。EU のドメインだけにすると、その人の権利が守られないから',
          ['その人の国の検索エンジンのドメインだけ', '新聞のサイトだけ', 'ログインした利用者だけ'],
          'ガイドラインはまた、検索エンジンは、ふだんのやり方として、ページが削除されたことをサイトの管理者に知らせるべきではないとし、苦情をあつかう共通の基準（公の生活での役割、未成年かどうか、正確さ、犯罪にかかわるかなど）を挙げる。2019年、EU の裁判所（グーグル対 CNIL）はこれをせまくした。EU の法が求めるのは、すべての加盟国向けの版での削除で、世界のすべての版ではない。'],
        ['欧州データ保護会議のガイドライン5/2019によると、GDPR のどの条文が削除の求めの法的な根拠になりうる？',
          '第17条（消去の権利）と第21条（異議の権利）の両方',
          ['表現の自由についての第85条だけ', '検索エンジンの本国の法律だけ', 'どれもない。GDPR は検索エンジンにあてはまらない'],
          '会議は、異議の権利は消去の理由として「はっきり予定されている」と説明する。そして求めのたびに、その人のプライバシーと、情報を見るネット利用者の利益とのつり合いを見る必要があり、そのつり合いは時がたつと変わりうるとする。']],
      f: { tm: 'Example: "I searched my name. The third result was a forum post I wrote at 15, with a rude joke. It is mine and it is true, so I do not think a search engine should hide it; instead I logged in and deleted it myself. The fifth result was a photo of me at a school event, posted by the school. I am an adult now, it is not harmful, and the school has a reason to keep it, so I decided to leave it."',
        tmj: '例：「自分の名前を検索した。3番めの結果は、15歳のときに書いた、失礼な冗談のある掲示板の投稿だった。自分のもので、本当のことなので、検索エンジンにかくしてもらうべきではないと思う。かわりにログインして自分で消した。5番めは、学校が投稿した、学校の行事でのわたしの写真だった。わたしはもう大人で、害もなく、学校には残す理由があるので、そのままにすることにした。」',
        refs: ['Court of Justice of the European Union, Case C-131/12, Google Spain SL v AEPD and Mario Costeja González, judgment of 13 May 2014', 'V. Mayer-Schönberger (2009), Delete: The Virtue of Forgetting in the Digital Age, Princeton University Press', 'Court of Justice of the European Union, Case C-507/17, Google v CNIL, judgment of 24 September 2019'] },
      ...RD(src('Article 29 Data Protection Working Party (2014), Guidelines on the implementation of the Court of Justice judgment on "Google Spain and Inc v. AEPD and Mario Costeja González" C-131/12 (WP 225)', '第29条データ保護作業部会「グーグル・スペイン判決の実施についてのガイドライン」（2014年、WP225）（英語）', 'https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp225_en.pdf', 60,
          'What does the judgment change and what does it not change? Pick three of the common criteria and say why each matters. Why should webmasters not routinely be told?',
          '判決は何を変え、何を変えないか。共通の基準を3つえらび、それぞれがなぜ大事かを言おう。なぜサイトの管理者にふだんは知らせないのか。'),
        src('European Data Protection Board (2020), Guidelines 5/2019 on the criteria of the Right to be Forgotten in the search engines cases under the GDPR (part 1), version 2.0', '欧州データ保護会議「GDPR のもとでの検索エンジンの忘れられる権利の基準についてのガイドライン5/2019」（2020年、第2版）（英語）', 'https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_201905_rtbfsearchengines_afterpublicconsultation_en.pdf', 60,
          'Which grounds in Article 17(1) can a person use? Why can both Article 17 and Article 21 serve as a basis? When does the public interest win?',
          '人が使える第17条1項の理由はどれか。なぜ第17条と第21条の両方が根拠になるのか。公共の利益が勝つのはどんなときか。'),
        src('General Data Protection Regulation (EU) 2016/679, Article 17 "Right to erasure (‘right to be forgotten’)"', 'EU 一般データ保護規則（2016/679）第17条「消去の権利（忘れられる権利）」（英語）', 'https://gdpr-info.eu/art-17-gdpr/', 6,
          'List the six grounds for erasure in paragraph 1 and the exceptions in paragraph 3. Which exception protects journalism and history?',
          '1項の6つの消去の理由と、3項の例外を挙げよう。報道と歴史を守る例外はどれか。'),
        tb('fis', '6.3', 'Data Security and Privacy from a Global Perspective', '6-3-data-security-and-privacy-from-a-global-perspective', 19,
          'How do the GDPR, California’s CCPA and Japan’s APPI differ? Which rights do they give individuals over their data?',
          'GDPR・カリフォルニアの CCPA・日本の個人情報保護法はどうちがうか。それらは、自分のデータについてどんな権利を個人にあたえるか。'),
        qp('fis', 6, 'cy', 'Answer the check-your-understanding questions, then write two sentences on one item about yourself online that you would keep, and why.', '理解の確かめの問いに答え、ネット上の自分についての情報で残しておきたいものを1つえらび、その理由を2文で書こう。')),
      px: [['How did digital technology reverse the balance of memory?', 'Storing became cheap and search instant, so remembering became the default.', 'Default.'],
        ['What did the CJEU decide in 2014?', 'People can ask search engines to delist links about them that are inadequate, irrelevant or excessive, unless public interest is strong.', 'Costeja.'],
        ['What happens to the original page after delisting?', 'It stays online; only the link from name searches is removed.', 'Source stays.'],
        ['What did Mayer-Schönberger propose?', 'Building forgetting back in, for example with expiry dates for information.', 'Delete.'],
        ['Name two criteria for handling delisting requests.', 'Role in public life; minor; accuracy; age of the data; criminal offence.', 'Public life.'],
        ['Which GDPR articles support delisting?', 'Article 17 (erasure) and Article 21 (objection).', '17 and 21.']],
      pxj: [['デジタル技術は記憶のつり合いをどうひっくり返した？', 'しまうのが安く、検索が一瞬になり、覚えているのがふつうになった。', 'ふつう。'],
        ['2014年にEUの裁判所が決めたことは？', '公共の利益が強くないかぎり、不十分・無関係・過剰な自分についてのリンクの削除を、検索エンジンに求められる。', 'コステハ。'],
        ['削除のあと、もとのページはどうなる？', 'ネットに残る。名前での検索からのリンクだけが消える。', '情報源は残る。'],
        ['マイヤー＝ショーンベルガーが提案したことは？', '情報に有効期限をつけるなどして、忘れることをとりもどすこと。', 'デリート。'],
        ['削除の求めをあつかう基準を2つ挙げよう。', '公の生活での役割、未成年、正確さ、情報の古さ、犯罪。', '公の生活。'],
        ['削除を支える GDPR の条文は？', '第17条（消去）と第21条（異議）。', '17と21。']]
    },
    las340u13: {
      w: ['In Linda Henkel’s 2014 museum study, students photographed some objects and only looked at others. The next day they recognised fewer of the photographed objects and remembered fewer details about them. She called this the photo-taking impairment effect.',
        'Cognitive offloading means using the body or a tool, such as a phone, a note or a camera, to reduce the mental work a task needs. It is often sensible, but when we expect a device to remember for us, we tend to pay less attention and put in less effort ourselves.',
        null,
        'In studies by Diana Tamir and colleagues (2018), people who recorded an experience with a camera, whether to share it or to keep it, later remembered it less well than people who simply experienced it. Recording can pull attention away from the moment itself.',
        'A recording works best as a partner, not a replacement: look first, choose one photo with intention, and return to it later. Looking back at a photo is a form of retrieval practice, which strengthens the memory instead of replacing it.'],
      wj: ['リンダ・ヘンケルの2014年の博物館の研究では、学生がある物は写真にとり、ほかの物は見るだけにした。次の日、写真にとった物のほうが見分けられた数が少なく、細部もあまり覚えていなかった。彼女はこれを「写真をとると記憶が弱まる効果」とよんだ。',
        '認知のオフロードとは、体や道具（スマホ・メモ・カメラなど）を使って、仕事に要る頭の作業をへらすこと。理にかなうことも多いが、機械が覚えてくれると思うと、自分は注意をはらわず、努力もへらしがちになる。',
        null,
        'ダイアナ・タミールらの研究（2018年）では、体験をカメラで記録した人は、共有するためでも自分で残すためでも、ただ体験した人より、あとでそれを覚えていなかった。記録は、その場そのものから注意をうばうことがある。',
        '記録は、かわりではなく、パートナーとして使うといちばんよい。まず見て、ねらって1枚えらび、あとで見返す。写真を見返すのは思い出す練習の一種で、記憶をおきかえるのではなく強くする。'],
      r: {
        2: ['A student visiting a museum wants to remember one painting for a class report but also wants a photo. Based on Henkel’s finding, what should she do with the camera?',
          'Look closely first, then zoom in to photograph one specific detail she has chosen; deliberate attention kept memory intact in Henkel’s study',
          ['Photograph the whole room quickly so the camera holds everything', 'Take many photos without looking, then delete most of them', 'Close her eyes while taking the photo to rely on the camera'],
          'In Henkel’s second experiment, zooming in on a part of an object preserved memory for the object, even for parts that were not in the frame. The camera is not the problem; the lack of attention is. Choosing and framing a detail is an act of attention.']
      },
      rj: {
        2: ['博物館に行った学生が、授業のレポートのために1枚の絵を覚えたいが、写真もほしい。ヘンケルの発見にもとづくと、カメラをどう使うべき？',
          'まずよく見て、それから自分でえらんだ1つの細部にズームして写真にとる。ヘンケルの研究では、ねらった注意が記憶を保った',
          ['カメラが全部をかかえるよう、部屋全体をすばやくとる', '見ないでたくさんとり、あとでほとんど消す', 'カメラにたよるため、目を閉じてとる'],
          'ヘンケルの2つめの実験では、物の一部にズームすると、その物の記憶が保たれた。わくに入っていない部分まで覚えていた。問題はカメラではなく、注意がないこと。細部をえらんでわくに入れるのは、注意をはらう行い。']
      },
      x: [['According to Vannevar Bush in "As We May Think" (1945), why do our ways of finding stored records fail, and what would his imagined "memex" do about it?',
          'Indexes file items alphabetically or by number, but the mind works by association; the memex would store a person’s books and records and let them be linked into lasting "trails"',
          ['Records are too few, so the memex would print more books', 'The mind works like an alphabetical index, so the memex would sort everything by number', 'Machines cannot store pictures, so the memex would only store sound'],
          'Bush calls the memex "an enlarged intimate supplement to his memory". He warns that Mendel’s work on genetics was lost for a generation because it did not reach the few who could use it. His idea of associative trails later inspired hypertext and the web.'],
        ['A student re-reads her notes three times before a test, while her friend reads them once and then tries to recall the main points without looking. According to McDermott and Roediger’s NOBA module on memory, who is likely to remember more a week later, and why?',
          'The friend, because the act of retrieval itself makes a memory more likely to be retrieved again (the testing or retrieval practice effect)',
          ['The first student, because reading more often always works best', 'Neither, because all memories fade equally after a week', 'The first student, because recalling without looking weakens memory'],
          'The module also explains encoding specificity, distinctiveness and why thinking about meaning helps encoding. For photos, the lesson is the same: a picture helps if you later use it to retrieve the memory, not if it sits unseen in a phone.']],
      xj: [['ヴァネヴァー・ブッシュは「われわれが考えるように」（1945年）で、しまった記録をさがす方法がうまくいかないのはなぜだと言い、思いえがいた「メメックス」はそれをどうするとした？',
          '索引はアルファベットや番号で物をならべるが、心は連想で働く。メメックスは人の本や記録をしまい、それらを長く残る「道すじ（トレイル）」でつなげるようにする',
          ['記録が少なすぎるので、メメックスは本をもっと印刷する', '心はアルファベットの索引のように働くので、メメックスは全部を番号でならべる', '機械は写真をしまえないので、メメックスは音だけをしまう'],
          'ブッシュはメメックスを「記憶をおぎなう、大きくなった身近な道具」とよぶ。メンデルの遺伝の研究は、使える数少ない人にとどかず、一世代のあいだ失われていたと警告する。連想の道すじという考えは、のちにハイパーテキストとウェブに影響をあたえた。'],
        ['ある学生はテストの前にノートを3回読みなおす。友だちは1回読んで、見ないで要点を思い出そうとする。マクダーモットとローディガーの NOBA の記憶の単元によると、1週間後によく覚えていそうなのはどちらで、なぜ？',
          '友だち。思い出すことそのものが、その記憶をまた思い出しやすくするから（テスト効果、思い出す練習の効果）',
          ['はじめの学生。読む回数が多いほどいつもよいから', 'どちらでもない。1週間たつと、すべての記憶は同じように消えるから', 'はじめの学生。見ないで思い出すと記憶が弱まるから'],
          '単元は、符号化特定性、目立つこと、意味を考えると符号化を助ける理由も説明する。写真でも教えは同じ。あとで記憶を思い出すのに使えば写真は役に立つが、スマホの中で見られないままなら役に立たない。']],
      f: { tm: 'Example: "At my cousin’s wedding I looked for one full minute before taking a photo, then took just one: the moment the couple bowed to their parents. At my friend’s birthday last month I took 40 photos. A week later I could describe the wedding hall, the music and what my aunt said. From the birthday I remember mostly what is in the photos, and very little else."',
        tmj: '例：「いとこの結婚式で、写真をとる前にまるまる1分見て、1枚だけとった。2人が両親におじぎをした場面だ。先月の友だちの誕生日では40枚とった。1週間後、結婚式の会場・音楽・おばが言ったことを話せた。誕生日のほうは、写真に写っていることばかりで、ほかはほとんど覚えていない。」',
        refs: ['L. A. Henkel (2014), "Point-and-shoot memories: The influence of taking photos on memory for a museum tour", Psychological Science 25(2)', 'E. F. Risko and S. J. Gilbert (2016), "Cognitive offloading", Trends in Cognitive Sciences 20(9)', 'D. I. Tamir, E. M. Templeton, A. F. Ward and J. Zaki (2018), "Media usage diminishes memory for experiences", Journal of Experimental Social Psychology 76', 'B. Sparrow, J. Liu and D. M. Wegner (2011), "Google effects on memory: Cognitive consequences of having information at our fingertips", Science 333'] },
      ...RD(src('Vannevar Bush (1945), "As We May Think", The Atlantic Monthly, July 1945 (HTML version by Denys Duchier)', 'ヴァネヴァー・ブッシュ「われわれが考えるように」（1945年、アトランティック誌）（英語）', 'https://www.ps.uni-saarland.de/~duchier/pub/vbush/vbush-all.shtml', 62,
          'What problem with the record does Bush describe in section 1? How does the memex work, and what is a "trail"? Which of his predictions came true, and which did not?',
          'ブッシュは1節で、記録のどんな問題をえがくか。メメックスはどう働き、「道すじ」とは何か。彼の予想のうち当たったものと当たらなかったものは？'),
        src('Kathleen B. McDermott and Henry L. Roediger III, "Memory (Encoding, Storage, Retrieval)", in R. Biswas-Diener and E. Diener (eds), Noba Textbook Series: Psychology', 'キャスリーン・B・マクダーモット、ヘンリー・L・ローディガー3世「記憶（符号化・貯蔵・検索）」（NOBA 心理学の教科書）（英語）', NB + 'memory-encoding-storage-retrieval', 42,
          'What are encoding, storage and retrieval? What is the encoding specificity principle? What is the testing effect, and how could you use it with your own photos?',
          '符号化・貯蔵・検索とは何か。符号化特定性の原則とは何か。テスト効果とは何で、自分の写真でどう使えるか。'),
        tb('an', '15.4', 'Photography, Representation, and Memory', '15-4-photography-representation-and-memory', 12,
          'What is "the gaze"? How did studio photographers in the Gambia stage their subjects, and what does this say about photos as records of the past?',
          '「まなざし」とは何か。ガンビアの写真館は人をどう演出したか。それは、過去の記録としての写真について何を語るか。'),
        qp('ls', 15, 'cy', 'Answer the check-your-understanding questions, then write two sentences on how you would help an older relative keep their photos meaningful.', '理解の確かめの問いに答え、年上の家族の写真を意味のあるものに保つために、どう手伝うかを2文で書こう。')),
      px: [['What is the photo-taking impairment effect?', 'Remembering photographed objects less well than objects you only looked at.', 'Henkel 2014.'],
        ['What is cognitive offloading?', 'Using a tool or the body to reduce mental work, such as letting a device remember for us.', 'Offload.'],
        ['When did a photo not harm memory in Henkel’s study?', 'When students zoomed in on a chosen detail with deliberate attention.', 'Zoom.'],
        ['What is the testing effect?', 'Retrieving a memory makes it more likely to be retrieved again.', 'Retrieval practice.'],
        ['What was the memex?', 'Bush’s imagined desk that stores a person’s records and links them into trails.', '1945.'],
        ['How should we use recording, according to the lecture?', 'As a partner: look first, take one deliberate photo, return to it later.', 'Partner.']],
      pxj: [['写真をとると記憶が弱まる効果とは？', '写真にとった物を、見ただけの物より覚えていないこと。', 'ヘンケル2014年。'],
        ['認知のオフロードとは？', '道具や体を使って頭の作業をへらすこと。機械に覚えてもらうことなど。', 'オフロード。'],
        ['ヘンケルの研究で、写真が記憶をそこなわなかったのはいつ？', 'えらんだ細部に、ねらった注意でズームしたとき。', 'ズーム。'],
        ['テスト効果とは？', '記憶を思い出すと、それをまた思い出しやすくなること。', '思い出す練習。'],
        ['メメックスとは？', '人の記録をしまい、道すじでつなぐ、ブッシュが思いえがいた机。', '1945年。'],
        ['この講によると、記録はどう使えばよい？', 'パートナーとして。まず見て、ねらって1枚とり、あとで見返す。', 'パートナー。']]
    },
    las340u14: {
      w: ['In Jorge Luis Borges’s story "Funes the Memorious" (1942), a young man who can forget nothing remembers every leaf and every moment, yet can hardly think, because to think is to forget differences, to generalise and to abstract.',
        'Psychologists now see forgetting as an adaptive process. The mnemonist Shereshevsky, studied by Alexander Luria, could recall tables of numbers years later, yet found everyday life hard because a flood of details and associations kept coming to mind. Forgetting removes what is outdated and reduces interference.',
        null,
        'In 2006 Elizabeth Parker, Larry Cahill and James McGaugh described a woman, later identified as Jill Price, who could recall what happened on almost any date of her adult life. She called her memory constant and uncontrollable. The condition was later named highly superior autobiographical memory.',
        'Spain’s Historical Memory Law of 2007 and its Democratic Memory Law of 2022 broke with the pact of forgetting: they supported recognising victims, locating and exhuming mass graves, and removing Francoist symbols from public spaces.'],
      wj: ['ホルヘ・ルイス・ボルヘスの短編「記憶の人フネス」（1942年）では、何も忘れられない若者が、葉の1枚1枚、瞬間の1つ1つを覚えているのに、ほとんど考えられない。考えるとは、ちがいを忘れ、一般化し、抽象することだからだ。',
        '心理学者はいま、忘れることを、役に立つプロセスと見る。アレクサンドル・ルリヤが研究した記憶術者シェレシェフスキーは、何年もあとまで数の表を思い出せたが、細部と連想があふれつづけて、ふだんの生活がむずかしかった。忘れることは古いものをとりのぞき、じゃまをへらす。',
        null,
        '2006年、エリザベス・パーカー、ラリー・ケーヒル、ジェームズ・マッガウは、大人になってからのほぼどの日に何があったかを思い出せる女性（のちにジル・プライスとわかる）を報告した。彼女は自分の記憶を、とぎれず、自分で止められないものだと言った。この状態は、のちに「非常にすぐれた自伝的記憶」と名づけられた。',
        'スペインの2007年の歴史記憶法と2022年の民主的記憶法は、忘却の協定とたもとを分かった。被害者をみとめること、集団墓地を見つけて掘りおこすこと、フランコ時代のしるしを公の場からとりのぞくことを支えた。'],
      r: {
        2: ['A country has just left a long dictatorship. One adviser says: "Let us agree not to talk about the past, so the transition stays peaceful." Which historical case is closest to this proposal, and what happened later?',
          'Spain after Franco: an amnesty law in 1977 and an unwritten "pact of forgetting" helped a peaceful transition, but decades later laws in 2007 and 2022 reopened the work of memory',
          ['South Africa, which forbade all public hearings about apartheid', 'Germany after 1945, which ruled that the war should never be taught in schools', 'Spain, where the pact of forgetting was written into the 1978 constitution and never changed'],
          'The Spanish pact was an informal political agreement, not a written law, backed by the Amnesty Law of 1977. It helped avoid new violence, but the grandchildren of victims later asked where their relatives were buried. Silence can buy time; it does not make memories disappear.']
      },
      rj: {
        2: ['ある国が長い独裁を終えたばかりだ。ある助言者が「平和な移行のため、過去については話さないと決めよう」と言う。この案にいちばん近い歴史の例はどれで、そのあと何が起きた？',
          'フランコのあとのスペイン。1977年の恩赦法と書かれない「忘却の協定」が平和な移行を助けたが、何十年もあとに2007年と2022年の法律が記憶の仕事を再びひらいた',
          ['アパルトヘイトについての公の聞きとりをすべて禁じた南アフリカ', '戦争を学校で決して教えないと決めた1945年以後のドイツ', '忘却の協定を1978年の憲法に書き、二度と変えなかったスペイン'],
          'スペインの協定は書かれた法律ではなく、ことばにされない政治の合意で、1977年の恩赦法に支えられていた。新しい暴力をさけるのに役立ったが、のちに被害者の孫たちが、家族がどこにうめられたのかを問うた。沈黙は時間をかせげても、記憶を消しはしない。']
      },
      x: [['According to Friedrich Nietzsche’s The Use and Abuse of History (1874; trans. Adrian Collins, 1910), what can the grazing herd teach human beings?',
          'The animal lives "unhistorically" and forgets at once; a happy life is possible without remembrance, but life is impossible without forgetfulness',
          ['Animals remember more than people, so humans should copy their memory', 'Forgetting is always a sign of weakness in a people', 'History should be abolished completely'],
          'Nietzsche does not reject history. He says there is a degree of "sleeplessness" and "historical sense" that destroys a person, a people or a culture, and that the limit depends on their "plastic power": the power to heal wounds and make the past one body with the present.'],
        ['A city debates what to do with the statue of a former dictator: some want to keep honouring him, some want a museum about the period, some want the statue removed. In Nietzsche’s terms, which kind of history drives those who want to remove it?',
          'Critical history: bringing the past "to the bar of judgment", interrogating it and condemning it, in the service of life',
          ['Monumental history, which looks for great examples to imitate', 'Antiquarian history, which preserves everything old with reverence', 'Unhistorical living, which has no relation to the past at all'],
          'Nietzsche names three kinds of history that serve life: monumental (for the person of action who needs examples), antiquarian (for the reverent person who preserves origins) and critical (for the person who suffers and needs deliverance). Each becomes harmful if it rules alone.'],
        ['According to Dudukovic and Kuhl’s NOBA module "Forgetting and Amnesia", what are the five causes of everyday forgetting, and why can forgetting be adaptive?',
          'Encoding failures, decay, insufficient retrieval cues, interference and intentional forgetting; together they keep us efficient by holding on to what matters and dropping what does not',
          ['Only brain injury and old age; forgetting is never useful', 'Only lack of sleep; forgetting can be cured completely', 'Only distraction; good students never forget'],
          'The module uses Luria’s mnemonist Shereshevsky as an example of the cost of remembering almost everything: imagine every former parking space coming to mind each time you look for your car. It also distinguishes anterograde amnesia (no new memories) from retrograde amnesia (loss of old ones).']],
      xj: [['フリードリヒ・ニーチェの『生に対する歴史の利害について』（1874年、アドリアン・コリンズ英訳1910年）によると、草を食べる家畜の群れは人間に何を教える？',
          '動物は「非歴史的に」生き、すぐに忘れる。思い出さなくても幸せな生は可能だが、忘れることなしに生はありえない',
          ['動物は人よりよく覚えているので、人はその記憶をまねるべき', '忘れることは、民族の弱さのしるしでしかない', '歴史は完全になくすべきだ'],
          'ニーチェは歴史をこばまない。人や民族や文化をこわす「眠れなさ」と「歴史の感覚」の度合いがあり、その限界は「形づくる力」、つまり傷をいやし、過去を今と1つの体にする力によると言う。'],
        ['ある町が、昔の独裁者の像をどうするかで議論している。たたえつづけたい人、その時代の博物館にしたい人、像をとりのぞきたい人がいる。ニーチェのことばで、とりのぞきたい人を動かしているのは、どの種類の歴史？',
          '批判的な歴史。生のために、過去を「裁きの場」に引き出し、問いつめ、有罪とする',
          ['手本にする偉大な例をさがす、記念碑的な歴史', '古いものをすべて敬って保つ、骨董的な歴史', '過去とまったくかかわらない、非歴史的な生き方'],
          'ニーチェは、生に役立つ歴史を3つ挙げる。記念碑的な歴史（手本が要る行動する人のため）、骨董的な歴史（起源を保つ敬う人のため）、批判的な歴史（苦しみ、解放を求める人のため）。どれも、1つだけが支配すると害になる。'],
        ['ドゥドゥコヴィッチとクールの NOBA の単元「忘れることと健忘」によると、ふだんの忘れることの5つの原因は何で、忘れることはなぜ役に立ちうる？',
          '符号化の失敗、消えていくこと、思い出す手がかりの不足、じゃま（干渉）、わざと忘れること。これらがいっしょになって、大事なことを残し、そうでないことを落とし、わたしたちを効率よくする',
          ['脳のけがと年をとることだけ。忘れることは決して役に立たない', '寝不足だけ。忘れることは完全に治せる', '気が散ることだけ。よい学生は決して忘れない'],
          '単元は、ほぼすべてを覚えていることの代償の例として、ルリヤの記憶術者シェレシェフスキーを挙げる。車をさがすたびに、これまでのすべての駐車場所が頭にうかぶところを想像してみよう。また、前向性健忘（新しい記憶ができない）と逆向性健忘（古い記憶を失う）を区別する。']],
      f: { tm: 'Example: "One thing I want to remember forever: the evening my grandmother taught me her kimchi recipe, measuring with her hands, not cups. It keeps me connected to her and tells me where I come from. One thing I am glad I forgot: the exact words of an argument with a friend in middle school. I remember that we made up, but not what we shouted, and that lets us stay friends without replaying it."',
        tmj: '例：「ずっと覚えておきたいこと：祖母がキムチの作り方を教えてくれた夜。カップでなく手ではかっていた。祖母とのつながりを保ち、自分がどこから来たかを教えてくれる。忘れてよかったこと：中学のときの友だちとのけんかの、正確なことば。仲なおりしたことは覚えているが、何をさけんだかは覚えていない。だから、それを思い返さずに友だちでいられる。」',
        refs: ['J. L. Borges (1942), "Funes el memorioso" ("Funes the Memorious"), in Ficciones', 'E. S. Parker, L. Cahill and J. L. McGaugh (2006), "A case of unusual autobiographical remembering", Neurocase 12(1)', 'A. R. Luria (1968), The Mind of a Mnemonist, Basic Books', 'Spain, Law 52/2007 (Historical Memory Law) and Law 20/2022 on Democratic Memory'] },
      ...RD(src('Friedrich Nietzsche (1874), The Use and Abuse of History, trans. Adrian Collins (1910), Preface and sections I–IV', 'フリードリヒ・ニーチェ『生に対する歴史の利害について』（1874年、アドリアン・コリンズ英訳1910年）序と1〜4節（英語）', 'https://www.gutenberg.org/ebooks/38226', 80,
          'Why does Nietzsche envy the herd? What is "plastic power"? Describe the monumental, antiquarian and critical kinds of history, and the danger of each. In section IV, what does he mean by calling modern people "wandering encyclopaedias" full of "indigestible knowledge-stones"?',
          'ニーチェはなぜ群れをうらやむのか。「形づくる力」とは何か。記念碑的・骨董的・批判的な歴史と、それぞれの危うさを説明しよう。4節で、現代人を、「消化できない知識の石」をかかえた「さまよう百科事典」とよぶのはどういう意味か。'),
        src('Nicole Dudukovic and Brice Kuhl, "Forgetting and Amnesia", in R. Biswas-Diener and E. Diener (eds), Noba Textbook Series: Psychology', 'ニコル・ドゥドゥコヴィッチ、ブライス・クール「忘れることと健忘」（NOBA 心理学の教科書）（英語）', NB + 'forgetting-and-amnesia', 25,
          'Give an example of each of the five causes of forgetting from your own week. Why was Shereshevsky’s memory a burden? How is real amnesia different from amnesia in films?',
          '忘れることの5つの原因それぞれの例を、自分の1週間から挙げよう。シェレシェフスキーの記憶はなぜ重荷だったのか。本当の健忘は映画の健忘とどうちがうか。'),
        qp('ls', 15, 'eq', 'Answer one essay question, then add a paragraph on what a society, like a person, might need to forget and what it must not.', 'エッセーの問いに1つ答え、人と同じように社会が忘れる必要があるかもしれないこと、忘れてはならないことを1段落足そう。', 15)),
      px: [['Why could Funes hardly think?', 'Thinking requires forgetting differences and grasping general ideas.', 'Borges 1942.'],
        ['How do psychologists now see forgetting?', 'As an adaptive process that removes outdated details and reduces interference.', 'Adaptive.'],
        ['What was Spain’s pact of forgetting?', 'An informal agreement to avoid public discussion of the civil war and repression during the transition.', 'After Franco.'],
        ['What is highly superior autobiographical memory?', 'The ability to recall what happened on almost any date of one’s adult life.', 'Jill Price.'],
        ['Name Nietzsche’s three kinds of history.', 'Monumental, antiquarian and critical.', 'Three.'],
        ['Name the five causes of everyday forgetting.', 'Encoding failure, decay, insufficient retrieval cues, interference, intentional forgetting.', 'Five.']],
      pxj: [['フネスがほとんど考えられなかったのはなぜ？', '考えるには、ちがいを忘れ、一般的な考えをつかむことが必要だから。', 'ボルヘス1942年。'],
        ['心理学者はいま、忘れることをどう見ている？', '古い細部をとりのぞき、じゃまをへらす、役に立つプロセス。', '役に立つ。'],
        ['スペインの忘却の協定とは？', '移行の時期に、内戦と抑圧についての公の議論をさける、ことばにされない合意。', 'フランコのあと。'],
        ['非常にすぐれた自伝的記憶とは？', '大人になってからのほぼどの日に何があったかを思い出せる力。', 'ジル・プライス。'],
        ['ニーチェの3つの歴史を挙げよう。', '記念碑的・骨董的・批判的。', '3つ。'],
        ['ふだんの忘れることの5つの原因を挙げよう。', '符号化の失敗、消えていくこと、手がかりの不足、干渉、わざと忘れること。', '5つ。']]
    },
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las340', '2027-04', {
  "las340u1": { q: {
    2: "Memory never changes once it is stored, so a story is played back the same way every single time",
    4: "They make memory much slower, because every story has to be checked against a list first"
  }, x: {
    0: "Only children dropped the ghosts after many retellings, while teachers kept every ghost exactly as it was in the original",
    2: "It moves permanently into working memory and can never be changed again, however many times it is recalled"
  } },
  "las340u2": { q: {
    0: "Memories of light bulbs and camera flashes that people saw as small children",
    1: "Confidence fell to zero, while the accounts themselves stayed exactly the same over the years",
    2: "Erases them quickly, so that strong feelings leave almost nothing behind"
  } },
  "las340u3": { q: {
    0: "By their clothes and jewelry, which had not been damaged in the fall",
    1: "Tell the students that exams are not important at all, so they should forget about them and simply trust her new method instead",
    2: "Memory got worse after the training, because the method confused people and made them forget words",
    3: "Write everything on paper many times and read the list aloud until you know it by heart"
  } },
  "las340u4": { q: {
    0: "Everyone shares one brain, so a whole nation remembers in exactly the same way",
    1: "Forgetting on purpose, so that the group keeps only what it likes",
    4: "Nothing changes; each remembers just as much alone"
  }, x: {
    0: "With a DNA test of each teen's ancestors; teens whose families came from older places were happier, while what they knew of family stories made no difference at all to their well-being or identity"
  } },
  "las340u5": { q: {
    0: "They are the same thing: both mean the memories that a family keeps alive in everyday talk and passes on for only a few generations",
    1: "It is not marked at all, and is an ordinary working day",
    2: "History has no meaning at all, so the dates and names are chosen by chance and can safely be ignored",
    3: "Wait another twenty years, when the memory will be clearer and the last witnesses will have had more time to think it all over calmly and quietly",
    4: "\"China does not remember the war any more, so any date is fine; we should simply pick August 15 because it is the easiest date for everyone to remember.\""
  }, x: {
    0: "The people had voted to end the war in a national election held that summer, so the Emperor was only announcing their decision to the Allied countries and to the rest of the world",
    1: "As the day Korea’s long war with China finally ended, a gift simply given by the great powers that Koreans should accept with thanks and then put behind them"
  } },
  "las340u6": { q: {
    0: "Only cemeteries, where the dead of a nation are buried and where families go to visit them once each year",
    1: "It has never been a World Heritage site at all, because the city decided in 1966 to keep it only as a small local park for the people of Hiroshima",
    3: "Old memories never fade, so they must be stored somewhere new"
  }, x: {
    0: "Buildings have no connection with memory at all, so old ones should be restored to look brand new again, or simply torn down and replaced whenever that is cheaper for the city",
    1: "Monuments should be moved indoors to museums to protect them, and any ruin should be fully rebuilt with new materials so that visitors can see exactly how it first looked"
  } },
  "las340u7": { q: {
    0: "A board game played with small stones, popular with children in German towns after the war",
    1: "It was painted gold and moved to the center of the town square",
    2: "It has no names, only a tall white statue of three soldiers",
    3: "Ask the national government to choose a name for them and pay for the plate, then place it in front of the city hall where everyone can see it"
  }, x: {
    0: "By military rank, with officers at the top, so that the most important soldiers are seen first by visitors and the names look orderly"
  } },
  "las340u8": { q: {
    0: "Amnesty is automatic for every applicant who appears before the committee, whatever they say or hide about the crime, because the Act forgives all acts committed before 1994",
    1: "That no civilians died on Jeju at all, and that every death recorded on the island in those years was caused by illness, hunger or the bad weather of the winters, so no apology was needed from anyone at all",
    2: "Only courts can remember, and all other public groups should stay silent",
    3: "They wrote the new laws themselves and voted on them in the national parliament",
    4: "It was kept secret, and no one outside could see what it did"
  }, x: {
    0: "Past truth; present truth; future truth; eternal truth, ordered by how far each one of them reaches forward through time",
    1: "\"A need to forget the past so that no one is blamed, a need to move on quickly without looking back, and a need for punishment of every offender\""
  } },
  "las340u9": { q: {
    0: "They are too short to cover the history of other countries properly",
    1: "It came out in 1945, the year the war ended, as the very first step of peace between the two countries, long before any other joint project in the world",
    2: "A dictionary of historical words in Japanese only, written by one government for use in its own schools",
    3: "They skip difficult events completely and write only about trade"
  }, x: {
    0: "They avoid the twentieth century completely and cover only ancient and medieval times, so that no government could ever object to anything written in them, and they are used in every school",
    1: "The two books are word for word the same, because the German publisher simply copied the whole joint textbook into its own national edition and changed only the cover"
  } },
  "las340u10": { q: {
    0: "Memorizing dates by speaking them aloud many times a day",
    1: "Doctors for survivors who give free care at the city hospital each week",
    2: "No prize was given at all in 2024, so she should remove the whole paragraph; it matters because the course is about real events only and not about imagined ones",
    3: "Gye, a kind of savings club",
    4: "Stumbling stones placed in front of the homes where survivors once lived in Europe"
  }, x: {
    0: "Testimony is no longer needed because everyone in the world now agrees, so the organization will close and the museums will tell the story instead of the survivors",
    1: "A secret recording made without the narrator’s knowledge, so that their words come out natural and unplanned, and no consent is needed from anyone"
  } },
  "las340u11": { q: {
    1: "They did not survive; every copy was burned, and they were rewritten from memory later",
    2: "Keep one copy only, in the king's own palace, so that it is easy to protect",
    3: "The historian obeyed the king and left the fall out of the record, so no one learned about it until much later, when a servant wrote it down in a private diary at home",
    4: "All copies were sent to Japan for safekeeping after the invasions, and kept together in a single archive there so that they would be easier to manage"
  }, x: {
    0: "Kings wrote them carefully for future readers, so every line was checked again and again to make sure later generations would see the past clearly and think well of the kingdom and its rulers",
    1: "The historians burned all the records of Qi so that the murder would never be known, and the ruler's name was forgotten for centuries until a later king found a single copy"
  } },
  "las340u12": { q: {
    0: "No one may be searched by name at all in Europe, and all search engines must stop showing any person's name in their results from now on",
    1: "Yes. The newspaper must delete the article everywhere, and every other website that ever copied it must also take it down at once, including the old printed archives",
    2: "Search engines are perfect, so societies no longer need to forget anything",
    3: "It made searching much slower, so forgetting became even more common than before"
  } },
  "las340u13": { q: {
    0: "There was no difference between objects people photographed and objects they only looked at",
    1: "Deleting old photos from a phone to free up space for all the new ones",
    2: "Take many photos quickly without looking, then delete most of them later, since the camera will remember the painting for her and she can study it at home",
    3: "It makes events feel much longer, because each one is seen twice over by us",
    4: "Never take photos at all, since every single photo weakens our own memory"
  }, x: {
    0: "Records are far too few, so the memex would print more books and send a copy of every new book to every home and library in the country, so that nothing would ever be lost or forgotten",
    1: "Neither, because all memories fade equally after a week, whatever was done with them during that time or however carefully they were studied"
  } },
  "las340u14": { q: {
    0: "He had no memory at all, so every day began completely empty for him",
    1: "As useless, a simple failure of the brain that should always be fixed with training",
    2: "South Africa, which forbade all public hearings about apartheid and never spoke about the past again, so the country stayed peaceful forever after and no law ever reopened the question",
    3: "She could remember nothing at all that happened after her childhood"
  }, x: {
    0: "History should be abolished completely, because animals are happy only because they have no schools, no books and no past to study, and people should live like them",
    1: "Monumental history, which looks for great examples to imitate and honours the great people and deeds of the past in public",
    2: "Only distraction and lack of sleep; good students never forget anything they study, so forgetting is always a failure of effort that should be fixed with more practice and better habits"
  } }
}, {
  "las340u1": { q: {
    2: "記憶は一度しまうと変わらず、録画のように毎回まったく同じ形で再生される",
    4: "記憶をとてもおそくし、思い出すのに前よりずっと時間がかかるようにする"
  } },
  "las340u2": { q: {
    0: "小さいころに見た電球やカメラのフラッシュの光についての、子どもの記憶",
    1: "話はまったく変わらなかったのに、確信はゼロになるまで下がっていった",
    2: "感情は記憶にまったく影響せず、強い気持ちでも何も変わらない"
  }, x: {
    0: "179人全員が一字一句同じ話をしたので、彼はそれを、みんなが同じ新聞の同じ記事を読んでそのまま覚えていただけの証拠と見た"
  } },
  "las340u3": { q: {
    0: "着ていた服やかざりで、くずれてもそれは残っていたから",
    1: "試験はまったく大事ではないと生徒に言い、試験のことは忘れて、新しい方法だけを信じるようにすすめる",
    2: "方法はまったく効かず、訓練のあとも思い出せる数は約26のままだった",
    3: "すべてを紙に何度も書き、声に出して読んで、そらで言えるまでくり返す",
    4: "練習がまったくいらず、一度聞けばだれでもすぐに使えるから"
  }, x: {
    0: "別の演説でも同じ背景は二度と使わず、できるだけ人が多くにぎやかで、とても広い場所を毎回えらぶようにする"
  } },
  "las340u4": { q: {
    0: "歴史家だけが本当の記憶を持ち、ふつうの人は何も覚えていないという意味",
    1: "脳の手術の一種で、ある人の記憶を別の人の頭へうつしかえること",
    3: "「第一次世界大戦の兵士の脳を調べた医者で、記憶は一人ひとりの頭の中だけにあると示した。彼は長く生き、戦争のあとも静かに大学で研究を続けて亡くなった」",
    4: "何も変わらず、ひとりでもいっしょのときと同じだけ覚えている"
  }, x: {
    0: "国の歴史の試験の点数で測った。家族の歴史の知識は何も関係がなく、心の健康や自分らしさの確立は、家族のお金の多さと住んでいる町の大きさ、それに親の仕事の種類だけで決まっていた"
  } },
  "las340u5": { q: {
    0: "同じもので、どちらも家族がふだんの会話の中で覚えていて、数世代のあいだだけ口で伝えていき、あとは消えていく記憶のこと",
    2: "祝日はすべてなくすべきで、国ごとの日付や名前のちがいには、とくに意味はなく、気にしなくてよい",
    3: "記憶がもっとはっきりする20年後まで待ち、そのあいだに最後の証人たちがゆっくり考えて、自分の話をきれいにまとめられるようにする",
    4: "「中国は戦争をもう覚えていないので、日付はいつでもいい。みんなにとっていちばんわかりやすい8月15日に、とくに説明なしでそのまま決めてしまおう」"
  }, x: {
    0: "国民がその夏の全国の選挙で戦争をやめると決めたので、天皇はその選挙の結果を連合国とアジアの国々にそのまま伝えるだけだと、放送ではっきり言ったこと",
    1: "韓国と中国の長い戦争がやっと終わった日として、大国からただあたえられた贈り物で、感謝して受けとり、もう忘れてよいものとして"
  } },
  "las340u6": { q: {
    0: "国の死者がうめられ、家族が毎年一度だけ花を持って訪れる、古い墓地のことだけを指す",
    1: "一度も世界遺産になっていない。市は1966年に、広島の人のための小さな地元の公園としてだけ残すと決めたから",
    2: "過去はもう大事でなく、古いものは自然にくずれるにまかせればよい"
  }, x: {
    0: "建物は記憶とまったく関係がないので、古い建物は新品のように見えるよう修復するか、そのほうが安ければ、すぐにこわして新しく建てかえればよい",
    1: "守るために記念物はすべて博物館の中に移し、廃墟はもとの姿が見えるように、すべて新しい材料を使って、推測もまじえて完全に建てなおす"
  } },
  "las340u7": { q: {
    0: "城を建てるときに使う大きな石のこと。町でいちばん古い城の、土台の下に深くうめられている四角い石",
    1: "金色にぬられて、町の広場の中心に移された",
    2: "名前がなく、兵士の高く白い像だけがある",
    3: "国の役所に名前をえらんでもらい、板のお金もすべて国に出してもらって、いちばん目立つ市役所の正面の入り口の前におく",
    4: "だれかにぬすまれてしまい、町の人はそれをさがしていた"
  }, x: {
    0: "階級の順に、将校をいちばん上にならべる。いちばん大事な兵士の名前が、訪れる人の目にまず入るように",
    1: "雨で名前がだんだん消えていくように。真ちゅうはやわらかい金属で、時がたつと自然に土にかえっていき、あとに何も残らないから"
  } },
  "las340u8": { q: {
    0: "話の一部を話しただけでお金がもらえ、だれが命令したかをかくしても、1994年より前の行為なので恩赦は自動的にみとめられる",
    1: "武装した蜂起の側だけが人を殺していて、国の軍や警察はだれも殺していなかったと明らかにしたので、国はだれにも謝罪せず、調べもすぐに終わった",
    3: "被害者が自分たちで新しい法律を書き、国会で投票して決めた",
    4: "すべてが秘密で、だれも中で何をしているか見られなかった"
  }, x: {
    0: "法の真実、科学の真実、宗教の真実、政治の真実。それぞれを担当して調べる国の役所がちがっている"
  } },
  "las340u9": { q: {
    0: "本が短すぎて、ほかの国のことを書く場所がないから",
    1: "戦争が終わった1945年に、2つの国の平和の最初の一歩として、もう出ていた。世界のほかのどの取り組みよりずっと早かった",
    2: "1つの政府が自分の国の学校のために、日本語だけでつくった歴史のことばの辞書"
  }, x: {
    0: "20世紀をまったくあつかわず、古代と中世だけを書いているので、どの政府も反対することがなく、どの国の学校でも教育課程にそのまま使われている",
    1: "2冊はことばまでまったく同じで、ドイツの出版社が共通の本をそのまま写し、表紙と題名だけを変えて国の教科書として出していた"
  } },
  "las340u10": { q: {
    0: "口と歯の歴史。人の口や歯の病気の長い歴史を調べる学問",
    1: "博物館の入り口で切符を売り、訪れた人に道の案内をする係の人",
    2: "原爆のあとの医療を長く続けたことで、赤十字にあたえられた。この科目は医療と病院の歴史をあつかうので、その点がとても大事だ",
    4: "真実委員会。生存者を集めて、公の場で一人ずつ話を聞く国の仕組み"
  }, x: {
    0: "被爆者はあと100年は自分で証言を続けられるので、次の世代が受けつぐことを急ぐ必要はまったくなく、今のまま何も変えずに続ければよいと言った"
  } },
  "las340u11": { q: {
    2: "写しは1つだけにして、王の宮殿の中だけに大切にしまっておく",
    3: "史官は王の命令に従い、落馬を記録から外したので、ずっとあとに家来の日記が見つかるまで、だれも知らなかった",
    4: "すべての写しを、守るために日本へ送り、そこで1つの書庫にまとめてしまった。そうすれば管理がかんたんで、さがすのもずっと速くなるから"
  }, x: {
    0: "王が未来の読み手のためにていねいに書き、後の世の人が過去を正しく見て、王国と王たちをよく思うように、一行ずつ何度も何度も確かめたものだから",
    1: "史官たちは、殺されないように斉の記録をすべて燃やしたので、そのできごとは何百年もだれにも知られず、のちの王が写しを見つけてやっとわかった"
  } },
  "las340u12": { q: {
    0: "ヨーロッパでは、だれも名前で検索してはならず、検索エンジンはこれから人の名前をすべての結果から見せないようにする",
    1: "はい。新聞は記事をすべての場所から消さねばならず、それを写したほかのサイトも、古い紙の保存版もふくめて、すぐに全部消す必要がある。",
    2: "検索エンジンは完ぺきなので、社会はもう忘れる必要はない",
    3: "さがすのが前よりずっとおそくなり、人は前よりもずっと忘れやすくなった"
  }, x: {
    0: "新聞のサイトだけで効けばよく、検索エンジンのリンクはどのドメインでも、EUの中のドメインでも、そのまま残しておく"
  } },
  "las340u13": { q: {
    0: "ちがいはなく、写真にとった物も見ただけの物も同じだけ覚えていた",
    1: "体を動かす運動の一種で、重いものを肩から下ろしてしばらく休むこと",
    2: "カメラにたよるため、絵を見ずに目を閉じてたくさんとり、あとで家で写真を見て覚えればよい。そのほうが時間がかからず楽だ",
    3: "出来事が長くなり、何度も同じ体験をくり返すことになって、つかれる",
    4: "食べものだけを写真にとり、それ以外のものは何も写真にしない"
  }, x: {
    0: "記録が少なすぎるので、メメックスは本をもっとたくさん印刷して、国中のすべての家と図書館と学校に1冊ずつ送り、何もなくならず、だれも何も忘れないようにする"
  } },
  "las340u14": { q: {
    0: "記憶がまったくなく、毎朝なにも覚えていない状態で目をさましたから",
    1: "いつも病気のしるしで、できるだけ早く治すべき脳のこわれた働きとして",
    2: "戦争を学校で決して教えないと決めた1945年以後のドイツ。そのあとも話さないことがずっと続き、どの法律も過去を問題にせず、だれも記憶の仕事を始めず、それで平和が保たれた",
    3: "数字だけをよく覚えていて、出来事は何も思い出せなかった人"
  }, x: {
    0: "歴史は完全になくすべきだ。動物が幸せなのは、学校も本もなく、学ぶべき過去がまったくないからで、人もそのように生きるべきだ",
    2: "原因は寝不足とよそ見だけで、忘れることは完全に治せる。よく眠り、いつも集中する人は何も忘れないので、忘れることはいつもなまけた結果で、わたしたちの役に立つことはまったくないと言える"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las340', '2027-04', {
  "las340u1": {"now":["Two friends remember the same trip very differently.","Bartlett showed memory rebuilds stories to fit what we expect. Memories are still reconstructed each time."],"nowj":["2人の友だちが、同じ旅行をまったくちがう形で覚えている。","バートレットは、記憶は期待に合うよう話を組み立てなおすと示した。記憶は今も、思い出すたびに組み立てなおされる。"]},
  "las340u2": {"now":["A witness is very sure of what they saw, but video shows otherwise.","Flashbulb memories feel vivid but change over time. Confidence still isn't proof of accuracy."],"nowj":["目撃者は見たことにとても自信があるが、動画では別のことが映っている。","フラッシュバルブ記憶は鮮明に感じるが、時とともに変わる。自信は今も、正確さの証拠ではない。"]},
  "las340u3": {"now":["Memory competitors use imaginary buildings to recall long lists.","The memory palace links items to places, and Ricci brought it to Ming China. It still works for memorizing."],"nowj":["記憶の競技者が、想像の建物を使って長いリストを思い出す。","記憶の宮殿は項目を場所に結びつけ、リッチがそれを明の中国に伝えた。今も、暗記に効く。"]},
  "las340u4": {"now":["Families keep shared memories alive through photo albums and stories.","Halbwachs said memory depends on social groups. Shared memory still lives in communities, not just heads."],"nowj":["家族が、アルバムや話で共有の記憶を保つ。","アルヴァックスは、記憶は社会の集団にかかっていると言った。共有の記憶は今も、頭の中だけでなく共同体に生きる。"]},
  "las340u5": {"now":["Neighboring countries mark the same date with different meanings.","Societies remember through calendars, and one day can carry different memories. Public holidays still shape national memory."],"nowj":["となりの国どうしが、同じ日付をちがう意味で記念する。","社会は暦を通して記憶し、1つの日がちがう記憶を運ぶことがある。祝日は今も、国の記憶を形づくる。"]},
  "las340u6": {"now":["A city debates what to do with an old building tied to a painful past.","Nora's sites of memory include places, objects and rituals. Such places still anchor how we remember."],"nowj":["市が、つらい過去に結びつく古い建物をどうするかを議論する。","ノラの記憶の場には、場所、物、儀式がふくまれる。そうした場所は今も、記憶の仕方をつなぎとめる。"]},
  "las340u7": {"now":["You notice small brass plaques in the pavement with names of victims.","Stolpersteine and counter-monuments make memory personal and everyday. Small memorials still invite reflection."],"nowj":["歩道に、犠牲者の名前を記した小さな真ちゅうの板があるのに気づく。","つまずきの石や対抗記念碑は、記憶を身近で日常のものにする。小さな記念碑は今も、ふり返りをうながす。"]},
  "las340u8": {"now":["A government reopens records of past violence and apologizes to families.","Truth commissions in South Africa and Jeju sought healing through acknowledgment. Telling the truth still helps societies move forward."],"nowj":["政府が過去の暴力の記録を再調査し、遺族に謝罪する。","南アフリカや済州の真相究明は、認めることを通じて癒やしを求めた。真実を語ることは今も、社会が前に進む助けになる。"]},
  "las340u9": {"now":["Teachers from two countries write a shared history textbook.","Joint textbooks show different national views side by side. Cross-border history still builds understanding."],"nowj":["2つの国の先生が、共通の歴史教科書を書く。","共同教科書は、ちがう国の見方を並べて示す。国境をこえた歴史は今も、理解を育てる。"]},
  "las340u10": {"now":["Young people train to retell the stories of aging witnesses.","When last witnesses die, successors carry their stories on. Oral history still preserves ordinary voices."],"nowj":["若者が、年老いた証人の話を語り継ぐための訓練を受ける。","最後の証人が亡くなると、伝承者が話を受け継ぐ。オーラルヒストリーは今も、ふつうの人の声を残す。"]},
  "las340u11": {"now":["Archivists digitize old records so anyone can search them online.","The Joseon Annals were kept even from kings to protect honest records. Independent archives still protect truth."],"nowj":["記録保管の担当者が、古い記録をデジタル化してだれでもネットで検索できるようにする。","朝鮮王朝実録は、正直な記録を守るため王にも見せなかった。独立した記録は今も、真実を守る。"]},
  "las340u12": {"now":["Someone asks a search engine to remove old news about them.","The right to be forgotten balances privacy with public memory. Online memory still raises new questions."],"nowj":["人が検索エンジンに、自分についての古いニュースを消すよう求める。","忘れられる権利は、プライバシーと公の記憶のつり合いをとる。ネットの記憶は今も、新しい問いを生む。"]},
  "las340u13": {"now":["At a concert, you film every song and remember less of the night.","Henkel found photographing objects reduced memory of them. Attention still matters more than recording."],"nowj":["コンサートで全曲を撮影し、その夜のことをあまり覚えていない。","ヘンケルは、物を撮影するとその記憶が減ると見つけた。記録より注意のほうが今も大事だ。"]},
  "las340u14": {"now":["Someone who can't forget past hurts struggles to move on.","Borges's Funes remembered everything and couldn't think. Forgetting is still part of healthy memory."],"nowj":["過去の傷を忘れられず、前に進めない人がいる。","ボルヘスのフネスはすべてを覚えていて、考えることができなかった。忘れることは今も、健全な記憶の一部だ。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las340', '2027-04', {
  "las340u2": {"2":["Mina remembers her graduation day vividly and is sure every detail is right. What does emotion do to memories, according to this lecture?","Makes them feel vivid and important, not necessarily correct",["Always makes them accurate","Erases them quickly, so that strong feelings leave almost nothing behind","Has no effect"],"Emotion makes an event feel vivid and important, so we rehearse it and feel sure of it. But studies of Challenger and 9/11 show these memories change like ordinary ones; feeling sure is not evidence of being right."],"4":["A year later, two witnesses disagree about a car crash. What is often more reliable than later certainty?","Written records made at the time",["Strong emotions","Repeating the story many times","Confident eyewitnesses"],"A note, message or photo made at the time was not rebuilt later through retellings and schemas. That is why the lecture says written records made at the time are often more reliable than later certainty."]}
}, {
  "las340u2": {"2":["ミナは卒業式の日をあざやかに覚えていて、細かいところまで全部正しいと思っている。この講によると、感情は記憶に何をする？","あざやかで大事に感じさせるが、正しくするとはかぎらない",["いつも正確にする","消してしまう","感情は記憶にまったく影響せず、強い気持ちでも何も変わらない"],"感情があると出来事はあざやかで大事に感じられ、何度も思い返し、確かだと感じる。しかしチャレンジャー号や9・11の研究では、この記憶もふつうの記憶のように変わった。確かだと感じることは、正しい証拠ではない。"],"4":["1年後、2人の目撃者が車の事故について食いちがう。あとからの確信より、しばしばたよりになるのは？","そのときに書いた記録",["強い感情","何度も話すこと","自信のある目撃者"],"その時に書いたメモ・メッセージ・写真は、あとで語りなおしやスキーマによって組み立てなおされていない。だから講義は、その時の記録はあとからの確信より信頼できることが多いと言う。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las340', '2027-04', {"las340u1":{"1":["English students retell a strange folk tale months after reading it. Seal hunting becomes fishing, canoes become boats, and puzzling parts about ghosts drop out. What does this show about how memory fills its gaps?","We fill missing parts with our own knowledge of what is normal",["We record every detail exactly, so the students must simply have read a different version of the tale","We forget everything at the same speed","We add random details"],"Frederic Bartlett called this organized knowledge of what a story or event normally looks like a schema. Remembering is efficient, but it bends toward the familiar."],"x":{"1":["Retelling an unfamiliar story, a reader adds a reason that the original never gave: \"The young man went with the warriors because they threatened him.\" Which change in memory is this?","Rationalisation: adding reasons so the story can be accepted without unease",["Familiarisation, because the reader has replaced every strange object in the story with a familiar one","Dominance","Perfect recording"],"In his 1920 paper Bartlett named three principles: familiarisation (making the unfamiliar familiar), rationalisation (adding reasons) and dominance (one over-potent detail takes over)."],"2":["Rats learn to fear a sound. Later the sound is played once, so the memory is recalled, and right after that a drug briefly blocks the making of new proteins in the brain. The fear memory then becomes weaker. What does this suggest about recalling a memory?","Recall reopens a memory, which must be stored again and can change",["Recall plays a memory back exactly like an old film, so the drug must have damaged the ears instead","Recall deletes a memory","Memories never change once stored"],"This is reconsolidation, described in the behavioral neuroscience textbook (18.1): recall \"is not a passive process, like playing back an old movie\". It matches Bartlett's idea that remembering is rebuilding."]}},"las340u3":{"2":["Ordinary people trained with the memory palace method for 30 minutes a day for six weeks. Before training they recalled about 26 of 72 words. If the method can be learned by anyone, what should happen after training?","Their recall rises a lot, toward what memory champions achieve",["Nothing changes, because only people born with a special memory can use the method well","Their recall gets worse","They recall exactly 26 again"],"Dresler and colleagues (2017) found recall rose from about 26 to about 62 words, and brain networks became more like those of champions."]},"las340u4":{"2":["Researchers ask children and teenagers how much they know about their family's history, including hard times and how the family got through them. Following the idea that we build identity from shared stories, what would you expect?","Those who know more family stories tend to be more resilient",["Those who know more stories about hard times feel more anxious and weaker, because sad stories always hurt children","No link at all","Only the youngest children are affected"],"Fivush and Duke found that knowing more family stories was linked with resilience, better emotional well-being and a firmer sense of identity."],"x":{"1":["In a ceremony, members of a group act out the deeds of a mythical ancestor, without recording any dates. Following Durkheim, what does such a rite do for the group?","It makes the past present again and keeps shared beliefs from fading",["It records the exact dates of the ancestor's life so that historians can check them in the future","It replaces religion with entertainment","It is a private act"],"Durkheim's chapter on commemorative rites describes the Warramunga drama of Thalaualla: the rite \"consists solely in recollecting the past and… making it present\". Halbwachs built the idea of collective memory on this."]}},"las340u10":{"x":{"1":["A historian records an interview with an elderly war survivor. Which practice best fits the principles of oral history?","Let the narrator shape the story, keep checking consent, and respect their community",["Ask a fixed list of questions and stop the narrator whenever they talk about something that is not on the list","Record secretly so the words sound natural","Edit out the narrator's view"],"The Oral History Association's core principles call the interview a dynamic, collaborative relationship, with consent from the first meeting to the final product and care for power differences."]}},"las340u12":{"x":{"1":["A man asks a search engine to remove links to an old news story about a debt he paid off long ago. The newspaper page can stay online. What should decide whether the links are removed?","A balance between his privacy and the public's interest in finding the information, which can change with time",["Only whether the story was true when it was first published, since true stories can never be removed from any search","Only the search engine's home country law","Nothing, because privacy law never applies to search engines"],"After a 2014 EU court ruling, the European Data Protection Board's Guidelines 5/2019 explain that delisting can rest on GDPR Articles 17 and 21, and that each request needs this balance."]}},"las340u13":{"0":["On a museum tour, students photograph some objects and only look at others. If people rely on the camera to remember for them, what would you predict when they are tested the next day?","They remember the photographed objects less well",["They remember the photographed objects better, because taking a photo always makes people look much more closely","No difference","They forget the museum entirely"],"Linda Henkel (2014) found this photo-taking impairment effect: fewer photographed objects were recognized, with fewer details."]},"las340u14":{"x":{"0":["Borges imagined Funes, a man who could forget nothing and so could hardly think. A philosopher adds that a grazing animal forgets at once and lives in the moment. Taken together, what do these suggest about forgetting?","Some forgetting is necessary for life and thought; the question is how much",["That forgetting is always a weakness, and people should try to remember every single detail of every day","That history should be abolished","That animals remember more than people"],"Nietzsche wrote in The Use and Abuse of History (1874) that a happy life is possible without remembrance, but life is impossible without forgetfulness. The limit depends on a person's or people's \"plastic power\" to heal and absorb the past."]}}}, {"las340u1":{"1":["イギリスの学生が、ふしぎな昔話を読んで何か月もあとに語りなおす。アザラシ狩りは魚つりに、カヌーはボートに変わり、幽霊についての分かりにくい所は消える。これは記憶がすきまをどううめるかについて何を示す？","欠けた所を、ふつうはこうだという自分の知識でうめる",["細かい所まですべてそのまま記録するので、学生はただ別の版の話を読んだにちがいない","すべてを同じ速さで忘れる","でたらめな細部を足す"],"フレデリック・バートレットは、話や出来事がふつうどんな形かについてのまとまった知識をスキーマと呼んだ。思い出すことは手早いが、なじみの方へ曲がる。"],"x":{"1":["見なれない話を語りなおすとき、読んだ人がもとの話にない理由を足す：「若者は、戦士たちにおどされたので、ついて行った」。これは記憶のどの変化？","すじ通し：落ちつかなさなしに受け入れられるよう理由を足す",["なじませ。話のふしぎな物を、すべてなじみの物に取りかえたから","支配","そのままの記録"],"バートレットは1920年の論文で3つの原理を挙げた：なじませ（見なれないものをなじみに）、すじ通し（理由を足す）、支配（強すぎる1つの細部が全体をのっとる）。"],"2":["ネズミに、ある音をこわがるよう覚えさせる。あとで音を1回聞かせて記憶を思い出させ、その直後に、薬で脳が新しいタンパク質をつくるのをしばらく止める。すると、こわさの記憶は弱まる。これは思い出すことについて何を示す？","思い出すと記憶がひらき、しまいなおす必要があり、変わりうる",["思い出すことは古い映画のようにそのまま再生するだけなので、薬は耳をこわしたにちがいない","思い出すと記憶が消える","記憶は一度しまうと決して変わらない"],"これは再固定で、行動神経科学の教科書（18.1）がえがく：思い出すことは「古い映画を再生するような受け身のことではない」。思い出すことは組み立てなおすことだというバートレットの考えに合う。"]}},"las340u3":{"2":["ふつうの人が、記憶の宮殿の方法で1日30分、6週間訓練した。訓練の前は72語のうち約26語を思い出せた。だれでもこの方法を学べるなら、訓練のあとはどうなるはず？","思い出せる数が大きく上がり、記憶の大会の選手に近づく",["生まれつき特別な記憶をもつ人しかうまく使えないので、何も変わらない","思い出せる数が下がる","ちょうど26語のまま"],"ドレスラーたち（2017年）では、思い出せる数は約26語から約62語に上がり、脳のネットワークも選手に近づいた。"]},"las340u4":{"2":["研究者が、子どもや10代に、つらい時期とどう乗りこえたかもふくめて、家族の歴史をどれだけ知っているか聞く。わたしたちは共有の話から自分らしさをつくるという考えから、何が予想できる？","家族の話を多く知るほど、立ち直る力が強い傾向がある",["悲しい話はいつも子どもを傷つけるので、つらい時期の話を多く知るほど不安で弱くなる","まったく関係がない","いちばん小さい子だけが影響を受ける"],"フィヴァシュとデュークは、家族の話を多く知ることが、立ち直る力・心の健康・しっかりした自分らしさと結びつくと見つけた。"],"x":{"1":["ある儀式で、集団の人々が神話の祖先の行いを、日付をまったく記録せずに演じる。デュルケームによれば、こうした儀礼は集団に何をする？","過去をもう一度いまにし、共有の信念がうすれないようにする",["未来の歴史家が確かめられるよう、祖先の人生の正確な日付を記録する","宗教を娯楽におきかえる","私的なこと"],"デュルケームの記念の儀礼の章は、ワラムンガのタラウアラの劇をえがく：儀礼は「過去を思い出し…いまにすることだけからなる」。アルヴァックスはこの上に集合的記憶の考えを築いた。"]}},"las340u10":{"x":{"1":["歴史家が、年をとった戦争の生き残りの人のインタビューを録音する。オーラル・ヒストリーの原則にいちばん合うのはどれ？","語る人に話をかたちづくらせ、同意を確かめつづけ、その共同体を敬う",["決まった問いのリストを使い、リストにないことを話しはじめたら、そのたびに止める","言葉が自然に聞こえるよう、ひそかに録音する","語る人の見方を編集で消す"],"米国オーラル・ヒストリー協会の基本の原則は、インタビューを動きのある共同の関係とし、最初の出会いから最後の成果まで同意を求め、力の差に気をつけるよう言う。"]}},"las340u12":{"x":{"1":["ある男性が、ずっと前に返した借金についての古いニュースへのリンクを消すよう、検索エンジンに求める。新聞のページはネットに残ってよい。リンクを消すかどうかは、何で決めるべき？","彼のプライバシーと、人々が情報を見つける利益のつり合い（時とともに変わる）",["最初にのったとき本当だったかどうかだけ。本当の記事は検索から決して消せないから","検索エンジンの本国の法律だけ","何も。プライバシーの法は検索エンジンにはあてはまらない"],"2014年の EU の裁判のあと、欧州データ保護会議のガイドライン5/2019は、削除は GDPR の第17条と第21条にもとづきうること、求めのたびにこのつり合いを見ることを説明する。"]}},"las340u13":{"0":["博物館で、学生がある物は写真にとり、ほかの物は見るだけにする。人が覚えることをカメラにまかせるなら、次の日にテストするとどうなると予想できる？","写真にとった物のほうを、あまり覚えていない",["写真をとるとき人はいつもずっとよく見るので、写真にとった物のほうをよく覚えている","ちがいはない","博物館を完全に忘れる"],"リンダ・ヘンケル（2014年）は、この「写真をとると記憶が弱まる効果」を見つけた。写真にとった物は見分けられた数も細部も少なかった。"]},"las340u14":{"x":{"0":["ボルヘスは、何も忘れられず、ほとんど考えられないフネスという男をえがいた。ある哲学者は、草を食べる動物はすぐに忘れ、今を生きると言う。合わせると、忘れることについて何が言える？","生きて考えるには、ある程度忘れることが要る。問いはどれだけか",["忘れることはいつも弱さで、人は毎日のすべての細部を覚えようとすべきだ","歴史はなくすべきだ","動物は人よりよく覚えている"],"ニーチェは『生に対する歴史の利害について』（1874年）で、思い出さなくても幸せな生は可能だが、忘れることなしに生はありえないと書いた。限界は、過去をいやし取りこむ「形づくる力」による。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las340', '2027-04', {
  "las340u6": {"4":["A former camp is kept as a place of memory, and huge numbers of people visit it every year. Which question matters most for what they will remember?","Who explains the place to visitors, and what story they tell",["How the old buildings can be repaired until they look new","How visits can be made shorter so that more people fit in","Which visitors know the history already and need not come"],"The former Auschwitz-Birkenau camp receives about two million visitors a year. Asking who keeps a place and how it is explained shows what a society wants to remember."]}
}, {
  "las340u6": {"4":["もとの収容所が記憶の場として残され、毎年とても多くの人が訪れる。訪れた人が何を覚えて帰るかを考えるとき、いちばん大事な問いは？","だれが、訪れる人にその場所をどんな物語として説明しているか",["どうすれば、古い建物を新しく見えるまで直すことができるか","どうすれば、見学を短くしてもっと多くの人を入れられるか","どの人がもう歴史を知っていて、訪れなくてもよいと言えるか"],"アウシュヴィッツ＝ビルケナウの跡には、年に約200万人が訪れる。だれがその場所を保ち、どう説明しているかを問うと、社会が何を覚えたいかが見えてくる。"]}
});
