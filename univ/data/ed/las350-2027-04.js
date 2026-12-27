/* LAS 350 複雑系 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜340 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを19、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、1・5・8・12・14講は2つ。合わせて19。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las350u1・las350u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）
   ・学習目標の2・3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。「述べる」「見つける」を「使う」「分析する・ためす」に。前の版の学生には前の目標）
   ・講の課題：📜 原典（レイノルズ「群れ」（1987年、SIGGRAPH）・バレリーニほか（2008年）・スカラーペディアの5つの記事（ライフゲーム・アリのコロニー最適化・同期・
     反応拡散系・スモールワールド）・ウルフラム『新しい種類の科学』第2章と第6章の一部・アダマツキーとジョーンズ（2010年）・ル・ヴェルジュ＝セランドゥールとアリム（2023年）・
     ネーダほか「たくさんの手の拍手の音」（2000年）・ヴィーゼンフェルトとボレロ＝エチェヴェリー（2011年）・アブドゥルレヘムとオット（2009年）・
     パーマー「本当のバタフライ効果」（2024年）・ECMWF のアンサンブル予報の説明・ファイゲンバウム「非線形の系の普遍的なふるまい」（1980年）・
     デミシェル「コッホの雪片曲線はだれが考えたか」（2023年）・モライスほか（2011年）・IBM のフラクタルの歴史・チューリング「形態形成の化学的基礎」（1952年）・
     ニューマン「べき乗則」（2005年）・クローセットほか（2009年）・ワトキンスほか「自己組織化臨界の25年」（2016年）・米国立公園局の山火事のページ・
     バラバシとアルバート（1999年）・アルバートほか（2000年）・バックストロームほか「4次の隔たり」（2012年）・ウェストとブラウン「生命の普遍的なスケーリング則」（2004年）・
     ドッズほか「代謝の3/4法則を考えなおす」（2001年）・メドウズ「レバレッジ・ポイント」（1999年）・フィリップスとスミスのオオカミ計画の報告（1997年）・
     スミスほか「イエローストーンのオオカミの回復」（2016年））と
     📘 教科書（OpenStax の Biology 2e 23.3・33.1・43.7・45.3・45.6・45.7・46.1・University Physics Vol. 1 15.6・Calculus Vol. 2 4.2・4.4・
     Precalculus 2e 4.3・4.8・11.1・11.3・Contemporary Mathematics 12.2 の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事は約150語/分、
     古い原典・論文は約120語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（Biology 2e 44章と46章の考える問いは LAS 130・LAS 240、Contemporary Mathematics 12.1 は LAS 220。
     チューリングは1950年の論文を AI 101・PHI 101 が読むが、ここは別の1952年の論文）。
     有料・正規の写しが見つからないもの、自動の取得を止めているもの（ワッツとストロガッツ1998・ローレンツ1963・メイ1976・マンデルブロ1967・
     クライバー1932・ウェストほか1997・バクほか1987・リップルとベシュタ2012・ホッブズほか2024・「オオカミは川を変える」の動画）は文献だけにした。 */
(() => {
  const ID = 'las350', ED = '2027-04', PM = 10;
  const BK = {
    bi: ['OpenStax Biology 2e', 'https://openstax.org/books/biology-2e/pages/'],
    up: ['OpenStax University Physics, Volume 1', 'https://openstax.org/books/university-physics-volume-1/pages/'],
    c2: ['OpenStax Calculus, Volume 2', 'https://openstax.org/books/calculus-volume-2/pages/'],
    pc: ['OpenStax Precalculus 2e', 'https://openstax.org/books/precalculus-2e/pages/'],
    cm: ['OpenStax Contemporary Mathematics', 'https://openstax.org/books/contemporary-mathematics/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions', re: 'Review Exercises', pb: 'Problems', cr: 'Chapter Review', pt: 'Practice Test' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions', re: 'review-exercises', pb: 'problems', cr: 'chapter-review', pt: 'practice-test' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const AX = 'https://arxiv.org/pdf/';
  const SP = 'http://www.scholarpedia.org/article/';
  const D = {
    las350u1: {
      w: ['In his 1987 paper Craig Reynolds lists three behaviours "in order of decreasing precedence": collision avoidance (separation), velocity matching (alignment) and flock centering (cohesion). Each boid applies them only to nearby flockmates, so the flock is never described anywhere; it is the result of many local decisions.',
        null,
        null,
        'Alignment means steering toward the average heading of your neighbours. It is what turns a crowd of birds that merely stay close into a flock that moves in one direction, because a change of direction by a few birds is copied by their neighbours.',
        'Because each starling watches only a few neighbours, a turn started at the edge of the flock passes from neighbour to neighbour like a wave. The whole flock changes direction in a fraction of a second, which makes it hard for a falcon to single out one bird.'],
      wj: ['クレイグ・レイノルズは1987年の論文で、3つのふるまいを「優先する順に」挙げる。ぶつからない（分離）、速さと向きを合わせる（整列）、群れの中心に寄る（結合）。どのボイドも近くの仲間にだけこれを使うので、群れの形はどこにも書かれていない。たくさんの局所の決定の結果として生まれる。',
        null,
        null,
        '整列とは、まわりの仲間の平均の向きにかじを切ること。ただ近くにいるだけの鳥の集まりを、1つの方向に動く群れに変えるのはこれだ。何羽かが向きを変えると、そのとなりがまねをするから。',
        'ムクドリは数羽のとなりだけを見ているので、群れのはしで始まった方向転換が、となりからとなりへ波のように伝わる。群れ全体が1秒もかからず向きを変えるので、ハヤブサは1羽にねらいをしぼりにくい。'],
      r: {
        1: ['A company plans a show in which 1,000 drones fly as a flock without any central computer. An engineer proposes that each drone react to every drone within 50 metres. Based on the 2008 starling study, which rule is likely to keep the flock together better when it is suddenly squeezed or stretched?',
          'React to a fixed number of nearest neighbours, about six or seven, whatever their distance',
          ['React to every drone within a fixed distance, however many there are', 'Follow one leader drone that sees the whole flock', 'React only to the drone directly in front'],
          'The Rome team reconstructed the 3D positions of thousands of starlings and found that each bird interacts with about six or seven neighbours, not with all birds within a fixed metric distance. They argue that this "topological" rule keeps the flock cohesive when its density changes sharply, for example when a predator attacks.'],
        2: ['After a stampede at a stadium gate, a reporter asks police which person "caused" the crowd to surge. Using the main idea of this lecture, which answer is best?',
          'Probably no single person; the surge came from many people each reacting to those around them, so the pattern lives in the interactions',
          ['The tallest person in the crowd, because big parts control complex systems', 'The person at the front, because every pattern has a leader', 'Nobody can ever study crowds, because they are random'],
          'In a complex system the pattern is in the interactions between parts, not inside any one part. Crowd researchers therefore look at local rules such as how hard people push when they are pushed, and at the shape of the space, rather than for a single culprit.']
      },
      rj: {
        1: ['ある会社が、中央のコンピューターなしで1000機のドローンを群れとして飛ばすショーを計画している。技術者は「どのドローンも50メートル以内のすべてのドローンに反応する」案を出す。2008年のムクドリの研究にもとづくと、群れが急に押しつぶされたり引きのばされたりしたとき、まとまりを保ちやすいルールはどれ？',
          '距離に関係なく、いちばん近い決まった数（6〜7機ほど）のとなりに反応する',
          ['数に関係なく、決まった距離の中のすべてのドローンに反応する', '群れ全体が見える1機のリーダーに従う', 'すぐ前の1機だけに反応する'],
          'ローマのチームは何千羽ものムクドリの位置を3次元で再現し、どの鳥も、決まった距離の中の全部ではなく、6〜7羽ほどのとなりとやりとりしていることを見つけた。この「位相的な」ルールが、たとえば捕食者におそわれて密度が大きく変わるときにも群れのまとまりを保つ、と彼らは論じる。'],
        2: ['スタジアムの門で群衆がなだれをうったあと、記者が警察に「だれが」群衆を押し出したのかと聞く。この講のおもな考えを使うと、いちばんよい答えはどれ？',
          'おそらくだれか1人ではない。多くの人がまわりの人に反応した結果で、パターンはやりとりの中にある',
          ['いちばん背の高い人。大きな部分が複雑な系を支配するから', 'いちばん前の人。どのパターンにもリーダーがいるから', 'だれにもわからない。群衆はでたらめなので研究できないから'],
          '複雑な系では、パターンは部分どうしのやりとりの中にあり、1つの部分の中にはない。だから群衆の研究者は、1人の犯人をさがすより、押されたらどれだけ押し返すかといった局所のルールや、場所の形を調べる。']
      },
      x: [['According to Craig Reynolds’s "Flocks, Herds, and Schools: A Distributed Behavioral Model" (1987), why can a boid flock split around an obstacle and join again, while a "central force" or "follow the designated leader" model cannot?',
          'Each boid only cares about staying close to its nearby neighbours, not about the rest of the flock, so parts of the flock can go separate ways',
          ['Each boid knows the shape of the whole flock and plans the split', 'A leader boid gives the order to split', 'The animator draws every path by hand'],
          'Reynolds says that "as long as an individual boid can stay close to its nearby neighbors, it does not care if the rest of the flock turns away". He also argues that scripting every bird’s path by hand would be nearly impossible to keep collision-free and hard to edit, which is why a distributed model is better.'],
        ['According to Ballerini and colleagues’ study of starling flocks in Rome (2008), where were the flocks filmed, and what did the team conclude about how birds interact?',
          'At the roost of Termini railway station; each bird interacts with a fixed number of neighbours (six or seven), the topological distance, rather than with all birds within a fixed metric distance',
          ['In a laboratory wind tunnel; birds follow a single leader', 'Over the sea near Naples; birds respond to every bird they can see', 'In a computer only; real birds were never filmed'],
          'The team reconstructed ten flocking events from stereo photographs taken at 10 frames per second between December 2005 and February 2006. They argue that a topological interaction keeps a flock cohesive against the large density changes caused by predators, and they support this with simulations.'],
        ['A video game designer wants a school of fish to look natural. She gives each fish the three boid rules but makes "flock centering" stronger than "collision avoidance". According to Reynolds’s order of precedence, what problem is likely?',
          'Fish will crowd into each other, because avoiding collisions should take priority over moving toward the centre',
          ['The fish will never come together at all', 'The fish will all stop moving', 'Nothing changes, because the order of the rules does not matter'],
          'Reynolds lists collision avoidance first, velocity matching second and flock centering third. When rules conflict, the higher one should win; otherwise the urge to join the group overrides the need to keep space, and the simulated animals overlap.']],
      xj: [['クレイグ・レイノルズの「群れ・家畜の群れ・魚の群れ：分散した行動のモデル」（1987年）によると、ボイドの群れが障害物のまわりで分かれてまた集まれるのに、「中心の力」や「決めたリーダーに従う」モデルではそれができないのはなぜ？',
          'どのボイドも、近くのとなりの近くにいることだけを気にし、群れの残りは気にしないので、群れの一部が別々の道を行ける',
          ['どのボイドも群れ全体の形を知っていて、分かれ方を計画するから', 'リーダーのボイドが分かれよと命じるから', 'アニメーターがすべての道すじを手でかくから'],
          'レイノルズは「1羽のボイドが近くのとなりの近くにいられるかぎり、群れの残りが向きを変えても気にしない」と書く。また、鳥1羽ずつの道すじを手で書くと、ぶつからないよう保つのも直すのもほとんど無理だと論じ、だから分散したモデルのほうがよいとする。'],
        ['バレリーニらのローマのムクドリの群れの研究（2008年）によると、群れはどこで撮影され、鳥のやりとりについてチームは何を結論した？',
          'テルミニ駅のねぐらで撮影した。どの鳥も、決まった距離の中の全部ではなく、決まった数（6〜7羽）のとなり、つまり位相的な距離でやりとりする',
          ['実験室の風洞で。鳥は1羽のリーダーに従う', 'ナポリの近くの海の上で。鳥は見えるすべての鳥に反応する', 'コンピューターの中だけ。本物の鳥は撮影されなかった'],
          'チームは2005年12月から2006年2月に、1秒10コマでとったステレオ写真から、10回の群れの飛行を再現した。位相的なやりとりは、捕食者による密度の大きな変化に対して群れのまとまりを保つと論じ、シミュレーションでそれを支える。'],
        ['あるゲームのデザイナーが、魚の群れを自然に見せたい。どの魚にもボイドの3つのルールをあたえたが、「群れの中心に寄る」を「ぶつからない」より強くした。レイノルズの優先の順によると、どんな問題が起こりそう？',
          '魚どうしがぶつかって重なる。ぶつからないことが、中心に寄ることより先に来るべきだから',
          ['魚がまったく集まらなくなる', '魚がみんな止まる', '何も変わらない。ルールの順は関係ないから'],
          'レイノルズは、ぶつからないことを1番、速さと向きを合わせることを2番、中心に寄ることを3番に置く。ルールがぶつかるときは上のものが勝つべきで、そうしないと群れに加わりたい気持ちが間をあける必要に勝ち、動物どうしが重なってしまう。']],
      f: { tm: 'Example: "I watched pigeons in the park for five minutes. When one bird took off, its neighbours followed within about a second, and the whole group of about 30 was in the air before a child even reached them. No single pigeon looked around for a leader. In my notes I wrote: separation (they never collided), alignment (they all banked the same way), cohesion (stragglers caught up). I could not find any bird that the others followed every time."',
        tmj: '例：「公園でハトを5分見た。1羽が飛び立つと、となりの鳥が1秒ほどで続き、子どもがたどりつく前に約30羽の群れ全体が空にいた。リーダーをさがしてまわりを見るハトはいなかった。メモに書いた：分離（ぶつからなかった）、整列（みんな同じ向きにかたむいた）、結合（おくれた鳥が追いついた）。ほかの鳥がいつも従う1羽は見つからなかった。」',
        refs: ['T. Vicsek, A. Czirók, E. Ben-Jacob, I. Cohen and O. Shochet (1995), "Novel type of phase transition in a system of self-driven particles", Physical Review Letters 75', 'M. Mitchell (2009), Complexity: A Guided Tour, Oxford University Press', 'I. D. Couzin, J. Krause, N. R. Franks and S. A. Levin (2005), "Effective leadership and decision-making in animal groups on the move", Nature 433'] },
      ...RD(src('Craig W. Reynolds (1987), "Flocks, Herds, and Schools: A Distributed Behavioral Model", Computer Graphics 21(4) (SIGGRAPH ’87)', 'クレイグ・W・レイノルズ「群れ・家畜の群れ・魚の群れ：分散した行動のモデル」（1987年、SIGGRAPH）（英語）', 'https://www.red3d.com/cwr/papers/1987/SIGGRAPH87.pdf', 70,
          'Why does Reynolds reject scripting each bird’s path? What are the three behaviours and their order? Why can his flocks split, and what are the limits of his model?',
          'レイノルズはなぜ、鳥1羽ずつの道すじを書くやり方をしりぞけるのか。3つのふるまいとその順は何か。なぜ群れが分かれられるのか。モデルの限界は何か。'),
        src('M. Ballerini, N. Cabibbo, R. Candelier and others (2008), "Interaction ruling animal collective behaviour depends on topological rather than metric distance: evidence from a field study", PNAS 105 (arXiv version), main text', 'M・バレリーニほか「動物の集団のふるまいを決めるやりとりは、距離ではなく位相による：野外の研究から」（2008年、PNAS、arXiv 版）本文（英語）', AX + '0709.1916', 40,
          'How did the team reconstruct each bird’s position? What is the difference between metric and topological distance? Why might six or seven neighbours be a good number?',
          'チームはどうやって鳥1羽ずつの位置を再現したか。距離と位相の距離のちがいは何か。6〜7羽のとなりがよい数なのはなぜか。'),
        qp('bi', 45, 'ct', 'Answer two critical thinking questions, then explain in two sentences how a population can show a pattern that no single individual plans.', '批判的に考える問いに2つ答え、だれも計画しないパターンを集団が示しうることを2文で説明しよう。')),
      px: [['What are Reynolds’s three boid rules?', 'Separation (collision avoidance), alignment (velocity matching), cohesion (flock centering).', 'In order of precedence.'],
        ['How many neighbours does a starling respond to?', 'About six or seven nearest neighbours, whatever their distance.', '2008, Rome.'],
        ['What is topological distance?', 'Distance counted in number of neighbours rather than in metres.', 'Not metric.'],
        ['Where does the pattern of a complex system live?', 'In the interactions between the parts.', 'Not inside one part.'],
        ['Why do local rules help starlings escape falcons?', 'A turning wave passes through the flock in a fraction of a second.', 'Wave.'],
        ['Name the three ideas that run through the course.', 'Patterns are in interactions; rules are local; there is no central controller.', 'Three.']],
      pxj: [['レイノルズのボイドの3つのルールは？', '分離（ぶつからない）、整列（速さと向きを合わせる）、結合（中心に寄る）。', '優先の順に。'],
        ['ムクドリはいくつのとなりに反応する？', '距離に関係なく、いちばん近い6〜7羽ほど。', '2008年、ローマ。'],
        ['位相の距離とは？', 'メートルではなく、となりの数で数える距離。', '距離ではない。'],
        ['複雑な系のパターンはどこにある？', '部分どうしのやりとりの中。', '1つの部分の中ではない。'],
        ['局所のルールがムクドリがハヤブサからにげるのを助けるのはなぜ？', '方向転換の波が1秒もかからず群れを伝わるから。', '波。'],
        ['科目をつらぬく3つの考えを挙げよう。', 'パターンはやりとりにある。ルールは局所的。中央の司令塔はない。', '3つ。']]
    },
    las350u2: {
      w: ['In the Game of Life a dead cell is born when it has exactly three live neighbours, and a live cell survives with two or three. Today this rule is written B3/S23: born with 3, survives with 2 or 3. Every other case ends in death from loneliness or crowding.',
        'The glider is a five-cell pattern that returns to its own shape every four steps, shifted one cell diagonally. Because it keeps its shape while moving, it can carry information across the grid, which is one reason the Game of Life can be built into a computer.',
        null,
        'A live cell with four or more live neighbours dies of crowding. Overcrowding and loneliness together keep most random starting patterns from filling the grid; they usually settle into still blocks, blinkers and gliders.',
        'Conway offered a prize for a pattern whose population grows without limit. The prize was won by an MIT group led by Bill Gosper, whose glider gun shoots out a new glider every 30 steps, so the number of live cells keeps growing.'],
      wj: ['ライフゲームでは、死んだセルは生きたとなりがちょうど3つのとき生まれ、生きたセルはとなりが2つか3つのとき生きのこる。いまではこれを B3/S23（3で生まれ、2か3で生きのこる）と書く。それ以外は、さびしさか混みすぎで死ぬ。',
        'グライダーは5つのセルのパターンで、4ステップごとに、ななめに1セルずれて同じ形にもどる。形を保ったまま動くので、格子の上で情報を運べる。これは、ライフゲームの中にコンピューターを組み立てられる理由の1つ。',
        null,
        '生きたとなりが4つ以上ある生きたセルは、混みすぎで死ぬ。混みすぎとさびしさの両方があるので、でたらめに始めたパターンのほとんどは格子をうめつくさず、止まったブロック、点めつするもの、グライダーに落ちつく。',
        'コンウェイは、数がかぎりなく増えるパターンに賞金を出した。賞を得たのはビル・ゴスパーのひきいる MIT のグループで、そのグライダー銃は30ステップごとに新しいグライダーを打ち出すので、生きたセルの数が増えつづける。'],
      r: {
        2: ['A student writes a 3-line rule for a grid of cells and asks a friend: "What will the pattern look like after 10,000 steps?" The friend has no computer. Based on the Game of Life and Wolfram’s rule 30, what is the most honest answer?',
          'In general there may be no shortcut: the only way to find out may be to run the rule step by step',
          ['It will be simple, because simple rules always give simple patterns', 'It will be random noise, because every rule ends in randomness', 'It can always be calculated with one formula in a few seconds'],
          'Wolfram shows that rule 30, a one-dimensional cellular automaton started from a single black cell, produces a pattern that stays complex for thousands of steps, and he argues that this phenomenon underlies much of the complexity in nature. When no shortcut exists, the system is called computationally irreducible: you have to run it to see.']
      },
      rj: {
        2: ['ある学生が、格子のセルのための3行のルールを書き、友だちに「1万ステップのあと、パターンはどうなる？」と聞く。友だちはコンピューターを持っていない。ライフゲームとウルフラムのルール30にもとづくと、いちばん正直な答えはどれ？',
          'ふつうは近道がないかもしれない。たしかめる方法は、ルールを1ステップずつ動かすことだけかもしれない',
          ['単純になる。単純なルールはいつも単純なパターンを生むから', 'でたらめな雑音になる。どのルールも最後はでたらめになるから', '1つの式で数秒で必ず計算できる'],
          'ウルフラムは、1つの黒いセルから始めた1次元のセル・オートマトン「ルール30」が、何千ステップたっても複雑なままのパターンを生むことを示し、この現象が自然の複雑さの多くの根にあると論じる。近道がないとき、その系は「計算的に還元できない」とよばれる。見るには動かすしかない。']
      },
      x: [['According to Stephen Wolfram’s A New Kind of Science (2002), chapter 2, what is surprising about the behaviour of rule 30 started from a single black cell?',
          'Even though the rule and the starting condition are simple, the pattern is highly complex and does not settle into something simple even after many steps',
          ['It stops after a few steps and stays blank', 'It always makes a perfect checkerboard', 'It copies the starting cell exactly forever'],
          'Wolfram shows more and more steps of rule 30 and notes some regularities, such as diagonal bands on the left, but no overall simplicity. He argues that this basic phenomenon, simple rules giving complex behaviour, is "ultimately responsible for most of the complexity that we see in nature".'],
        ['According to the Scholarpedia article "Game of Life" (Izhikevich, Conway and Seth), what did John Conway prove within a few weeks after the discovery of the glider gun?',
          'That the Game of Life is equivalent to a universal Turing machine, so it can in principle compute anything a computer can',
          ['That every pattern dies out eventually', 'That the glider gun was impossible', 'That the game always ends in a still life'],
          'The article explains the prize for a pattern that grows without end, won by the MIT group that found the glider gun, and introduces the naming system B3/S23 for the original rules, along with variants such as HighLife (B36/S23).']],
      xj: [['スティーブン・ウルフラム『新しい種類の科学』（2002年）第2章によると、1つの黒いセルから始めたルール30のふるまいの何がおどろき？',
          'ルールも始まりの状態も単純なのに、パターンはとても複雑で、何ステップたっても単純なものに落ちつかない',
          ['数ステップで止まり、白いままになる', 'いつも完ぺきな市松模様になる', '始まりのセルをいつまでもそのまま写す'],
          'ウルフラムはルール30のステップをどんどん多く見せ、左側のななめの帯などいくつかの規則性にふれるが、全体としての単純さはない。単純なルールが複雑なふるまいを生むというこの基本の現象こそ、「わたしたちが自然に見る複雑さのほとんどの、もとにある」と論じる。'],
        ['スカラーペディアの記事「ライフゲーム」（イジケヴィッチ、コンウェイ、セス）によると、グライダー銃が見つかって数週間のうちに、ジョン・コンウェイは何を証明した？',
          'ライフゲームは万能チューリング機械と同じ力をもち、原理的にはコンピューターができることは何でも計算できる',
          ['どのパターンも最後には死にたえる', 'グライダー銃はありえない', 'ゲームはいつも止まった形で終わる'],
          '記事は、かぎりなく増えるパターンへの賞金と、グライダー銃を見つけた MIT のグループがそれを得たことを説明し、もとのルールの名前のつけ方 B3/S23 と、ハイライフ（B36/S23）などの変わりだねを紹介する。']],
      f: { tm: 'Example: "On squared paper I drew the five-cell glider and applied the rules by hand for eight steps. After four steps it had the same shape, moved one square down and one to the right. Then I tried a row of three cells: it turned into a column and back again, a blinker. I could not have guessed either result from the rules alone; I had to work through the steps."',
        tmj: '例：「方眼紙に5つのセルのグライダーをかき、手でルールを8ステップ使った。4ステップで同じ形になり、下に1、右に1ずれた。次に横3つのセルの列をためすと、たての列になってまたもどった。点めつするものだ。どちらの結果も、ルールだけからは予想できなかった。1ステップずつやるしかなかった。」',
        refs: ['M. Gardner (1970), "Mathematical Games: The fantastic combinations of John Conway’s new solitaire game ‘life’", Scientific American 223(4)', 'E. R. Berlekamp, J. H. Conway and R. K. Guy (1982), Winning Ways for Your Mathematical Plays, vol. 2, Academic Press', 'S. Wolfram (1984), "Universality and complexity in cellular automata", Physica D 10'] },
      ...RD(src('Eugene M. Izhikevich, John H. Conway and Anil Seth (2015), "Game of Life", Scholarpedia 10(6):1816', 'E・M・イジケヴィッチ、J・H・コンウェイ、A・セス「ライフゲーム」（2015年、スカラーペディア）（英語）', SP + 'Game_of_Life', 20,
          'What are the rules, written as B3/S23? What was the prize, and who won it? What does it mean that the Game of Life is a universal Turing machine?',
          'B3/S23 と書くルールは何か。賞金は何で、だれが得たか。ライフゲームが万能チューリング機械であるとは、どういうことか。'),
        src('Stephen Wolfram (2002), A New Kind of Science, chapter 2 "The Crucial Experiment", pp. 23–50', 'スティーブン・ウルフラム『新しい種類の科学』（2002年）第2章「決定的な実験」23〜50ページ（英語）', 'https://www.wolframscience.com/nks/chap-2--the-crucial-experiment/', 35,
          'What happens with rules 254, 90 and 30? Why does Wolfram say we need "a new intuition"? Why were these discoveries not made before?',
          'ルール254・90・30では何が起きるか。ウルフラムはなぜ「新しい直感」が要ると言うのか。なぜこの発見はもっと前になされなかったのか。'),
        tb('pc', '11.1', 'Sequences and Their Notations', '11-1-sequences-and-their-notations', 25,
          'Read the parts on explicit and recursive formulas. Which kind of formula is a Game of Life rule like, and why can’t it usually be turned into the other kind?',
          '明示的な式と漸化式（再帰的な式）の部分を読もう。ライフゲームのルールはどちらの式に似ているか。なぜふつうはもう一方の式に直せないのか。'),
        qp('pc', 11, 're', 'Do five review exercises on recursive sequences, then write the first six terms of a rule you invent yourself.', '漸化式の数列の復習問題を5つ解き、自分で考えたルールの最初の6項を書こう。')),
      px: [['When does a dead cell come alive?', 'When it has exactly three live neighbours.', 'B3.'],
        ['When does a live cell survive?', 'With two or three live neighbours.', 'S23.'],
        ['What does the glider do?', 'Moves one cell diagonally every four steps, forever.', 'Five cells.'],
        ['What did Gosper’s team find?', 'A glider gun that shoots a new glider every 30 steps.', 'Unbounded growth.'],
        ['What is a cellular automaton?', 'A grid of cells that each update by a simple rule based on their neighbours.', 'Grid and rule.'],
        ['What is the lesson of rule 30?', 'Simple rules and simple starts can give complex behaviour with no shortcut.', 'Run it.']],
      pxj: [['死んだセルが生きかえるのはいつ？', '生きたとなりがちょうど3つのとき。', 'B3。'],
        ['生きたセルが生きのこるのはいつ？', '生きたとなりが2つか3つのとき。', 'S23。'],
        ['グライダーは何をする？', '4ステップごとにななめに1セル、いつまでも動く。', '5つのセル。'],
        ['ゴスパーのチームが見つけたものは？', '30ステップごとに新しいグライダーを打ち出すグライダー銃。', 'かぎりない成長。'],
        ['セル・オートマトンとは？', 'となりにもとづく単純なルールで、どのセルも更新される格子。', '格子とルール。'],
        ['ルール30の教えは？', '単純なルールと単純な始まりから、近道のない複雑なふるまいが生まれうる。', '動かしてみる。']]
    },
    las350u3: {
      w: ['Every ant lays a little pheromone as it walks and prefers stronger-smelling paths. Ants that took the short branch get back to the nest first, so that branch is marked twice while the long one is still being walked once. The small head start is then amplified.',
        'Positive feedback is a loop in which a change strengthens itself: more pheromone attracts more ants, which lay more pheromone. It explains how a colony can commit quickly, but on its own it would lock in any choice, good or bad.',
        null,
        'Evaporation is negative feedback. Pheromone fades unless it is renewed, so a path that is no longer used disappears. Without it a colony would keep following old trails to food that is already gone; in ant colony optimization, evaporation keeps the virtual ants from getting stuck on an early, poor solution.',
        'The queen of an ant colony lays eggs. No ant, the queen included, sees the whole foraging area or tells others where to go. The colony’s choice of route is a collective result of many ants following the same local rule.'],
      wj: ['どのアリも歩きながら少しのフェロモンを残し、においの強い道をこのむ。短い枝をとったアリは先に巣にもどるので、長い枝がまだ1回歩かれる間に、短い枝は2回しるしをつけられる。その小さなリードが、ふくらんでいく。',
        '正のフィードバックとは、変化が自分を強めるループ。フェロモンが多いとアリが多く集まり、アリがさらにフェロモンを残す。群れがすばやく1つに決められるわけはこれで説明できるが、これだけだと、よい選択でも悪い選択でも固まってしまう。',
        null,
        '蒸発は負のフィードバック。フェロモンは新しくされなければうすれるので、使われなくなった道は消える。これがないと、群れはもうなくなった食べ物への古い道をたどりつづける。アリ・コロニー最適化でも、蒸発があるので、仮想のアリが早いうちの悪い答えにはまりこまない。',
        'アリの女王は卵をうむ。女王もふくめて、えさの場所全体を見わたしたり、ほかのアリにどこへ行けと命じたりするアリはいない。群れの道の選び方は、多くのアリが同じ局所のルールに従った集団の結果。'],
      r: {
        2: ['Two new noodle shops open side by side, with the same prices and the same taste. Customers tend to choose the shop that already has a queue. Based on the double-bridge experiment with two equal branches, what is the most likely outcome after a month?',
          'One shop ends up with most of the customers, and which one wins is largely a matter of chance early on',
          ['Customers split exactly half and half forever', 'Both shops close, because equal choices always fail', 'The shop on the left always wins'],
          'When the two bridges were of equal length, the Argentine ants still converged on one of them, and over many repetitions each bridge won about half the time. Positive feedback amplifies small early fluctuations; the result is decisive but not necessarily better. Economists call similar effects in markets "path dependence".']
      },
      rj: {
        2: ['同じ値段、同じ味の新しいラーメン屋が2軒となりあって開く。客はすでに行列のある店をえらびがち。長さの等しい2本の枝の二重の橋の実験にもとづくと、1か月後にいちばんありそうな結果は？',
          '1軒が客のほとんどをとり、どちらが勝つかは、はじめのうちのたまたまで大きく決まる',
          ['客はいつまでもちょうど半分ずつに分かれる', '等しい選択はいつも失敗するので、2軒ともつぶれる', 'いつも左の店が勝つ'],
          '2本の橋の長さが等しいとき、アルゼンチンアリはそれでも1本に集まり、何度もくりかえすと、どちらの橋もほぼ半分ずつ勝った。正のフィードバックは、はじめの小さなゆらぎをふくらませる。結果ははっきりしているが、よりよいとはかぎらない。市場の似た効果を、経済学者は「経路依存」とよぶ。']
      },
      x: [['According to Marco Dorigo’s Scholarpedia article "Ant colony optimization" (2007), how does ant colony optimization solve the travelling salesman problem?',
          'Virtual ants build tours city by city, choosing each next city with a probability biased by pheromone values and distances; pheromone then evaporates everywhere and is increased on good tours',
          ['One ant computes every possible tour and picks the shortest', 'A central computer tells each ant which city to visit', 'Ants choose the next city completely at random and never learn'],
          'Dorigo calls the pheromone values the "cumulated experience" of the colony. The update rule first lowers all pheromone values (evaporation) and then raises those associated with good solutions, so the search keeps exploring while it concentrates on promising routes.'],
        ['A city wants to use ant colony optimization to plan routes for 40 garbage trucks. A council member asks why the algorithm needs pheromone "evaporation" at all. What is the best answer?',
          'Without evaporation, early choices would be reinforced forever, and the search could get stuck on a poor route found by chance',
          ['Evaporation makes the trucks drive faster', 'Evaporation is only a detail from biology with no effect on the result', 'Evaporation lets the algorithm skip the city map'],
          'In the double-bridge experiment random fluctuations decide which of two equal bridges wins. In the algorithm, evaporation counteracts this lock-in: unused or poor options lose pheromone, so new and better routes still have a chance to be found.']],
      xj: [['マルコ・ドリゴのスカラーペディアの記事「アリ・コロニー最適化」（2007年）によると、アリ・コロニー最適化は巡回セールスマン問題をどう解く？',
          '仮想のアリが都市を1つずつたどって回る道をつくり、次の都市を、フェロモンの値と距離にかたよった確率でえらぶ。そのあと、フェロモンはどこでも蒸発し、よい道では増やされる',
          ['1匹のアリが、ありうる道をすべて計算して最短をえらぶ', '中央のコンピューターが、どのアリにも行く都市を命じる', 'アリは次の都市をまったくでたらめにえらび、決して学ばない'],
          'ドリゴは、フェロモンの値を群れの「積みかさねた経験」とよぶ。更新のルールは、まずすべてのフェロモンを下げ（蒸発）、それからよい答えにかかわるものを上げる。だから探索は、有望な道に集中しながらも、さぐりつづける。'],
        ['ある市が、40台のごみ収集車の道を計画するのに、アリ・コロニー最適化を使いたい。議員が「なぜフェロモンの『蒸発』がそもそも要るのか」と聞く。いちばんよい答えは？',
          '蒸発がないと、はじめの選択がいつまでも強められ、たまたま見つけた悪い道から探索がぬけだせなくなりうる',
          ['蒸発するとトラックが速く走るから', '蒸発は生物学から来た細かい点で、結果には何の影響もない', '蒸発があれば、市の地図を使わなくてよいから'],
          '二重の橋の実験では、等しい2本の橋のどちらが勝つかを、たまたまのゆらぎが決める。アルゴリズムでは、蒸発がこの固まりに逆らう。使われない、または悪い選択肢はフェロモンを失うので、新しくよりよい道を見つける見こみがのこる。']],
      f: { tm: 'Example: "I watched ants at a crack in the sidewalk for ten minutes. I put a small piece of cookie about 30 cm away. For the first few minutes single ants wandered; after about seven minutes a line formed, and almost all ants used the same path even though a slightly shorter one ran next to it. When I rubbed a finger across the line, the ants just after it stopped and searched before finding the trail again: the trail was in the ground, not in any one ant."',
        tmj: '例：「歩道のすきまのアリを10分見た。30センチほどはなれた所に小さなクッキーのかけらを置いた。はじめの数分は1匹ずつうろうろしていたが、7分ほどで行列ができ、すぐとなりに少し短い道があるのに、ほとんどのアリが同じ道を使った。指で行列を横にこすると、そのすぐあとのアリは止まってさがし、それから道を見つけなおした。道はアリ1匹の中ではなく、地面にあった。」',
        refs: ['S. Goss, S. Aron, J.-L. Deneubourg and J. M. Pasteels (1989), "Self-organized shortcuts in the Argentine ant", Naturwissenschaften 76', 'J.-L. Deneubourg, S. Aron, S. Goss and J. M. Pasteels (1990), "The self-organizing exploratory pattern of the Argentine ant", Journal of Insect Behavior 3', 'D. M. Gordon (2010), Ant Encounters: Interaction Networks and Colony Behavior, Princeton University Press'] },
      ...RD(src('Marco Dorigo (2007), "Ant colony optimization", Scholarpedia 2(3):1461', 'マルコ・ドリゴ「アリ・コロニー最適化」（2007年、スカラーペディア）（英語）', SP + 'Ant_colony_optimization', 32,
          'Read the appendix on the double-bridge experiment first, then the travelling salesman example. How do pheromone and evaporation work in the algorithm? What kinds of problems is ACO used for?',
          'まず付録の二重の橋の実験を、それから巡回セールスマンの例を読もう。アルゴリズムの中でフェロモンと蒸発はどう働くか。ACO はどんな問題に使われるか。'),
        tb('bi', '45.7', 'Behavioral Biology: Proximate and Ultimate Causes of Behavior', '45-7-behavioral-biology-proximate-and-ultimate-causes-of-behavior', 34,
          'What are pheromones for? What is the difference between innate and learned behaviour? How do the "proximate" and "ultimate" causes of trail-following differ?',
          'フェロモンは何のためにあるか。生まれつきのふるまいと学んだふるまいのちがいは何か。道をたどるふるまいの「至近要因」と「究極要因」はどうちがうか。'),
        qp('bi', 45, 'rq', 'Answer the review questions, then name one behaviour in this chapter that works only because many individuals interact.', '復習の問いに答え、この章のふるまいのうち、多くの個体がやりとりするからこそ働くものを1つ挙げよう。')),
      px: [['Why do ants end up on the short branch?', 'Its pheromone builds up faster because ants on it return sooner.', 'Round trips.'],
        ['What is positive feedback?', 'A loop in which a change strengthens itself.', 'More attracts more.'],
        ['What happens with two equal branches?', 'The colony still converges on one, chosen by chance.', 'About 50% each.'],
        ['What does evaporation do?', 'Acts as negative feedback so unused paths fade.', 'Forgetting.'],
        ['What is ant colony optimization?', 'An algorithm in which virtual ants lay virtual pheromone to find good routes.', 'Dorigo, 1992.'],
        ['What does the ant queen do?', 'She lays eggs; she does not give orders.', 'No boss.']],
      pxj: [['アリが短い枝に集まるのはなぜ？', '短い枝のアリは早くもどるので、フェロモンが早くたまるから。', '往復。'],
        ['正のフィードバックとは？', '変化が自分を強めるループ。', '多いとさらに多く。'],
        ['等しい2本の枝だとどうなる？', 'それでも群れは、たまたまの1本に集まる。', 'ほぼ半々。'],
        ['蒸発は何をする？', '負のフィードバックとして、使われない道をうすれさせる。', '忘れること。'],
        ['アリ・コロニー最適化とは？', '仮想のアリが仮想のフェロモンを残して、よい道を見つけるアルゴリズム。', 'ドリゴ、1992年。'],
        ['アリの女王は何をする？', '卵をうむ。命令はしない。', 'ボスはいない。']]
    },
    las350u4: {
      w: ['In the 2000 maze experiment the slime mould first spread through all the corridors. Where tubes led to dead ends they carried little flow and withdrew; the tube connecting the two food sources along the shortest route remained, so the cell had "solved" the maze without seeing it.',
        'In 2010 Tero, Nakagaki and colleagues placed oat flakes at 36 city sites around Tokyo. The slime mould’s network was similar to the real railway network in cost (total length), in transport efficiency and in fault tolerance, how well it kept working when a link was cut.',
        null,
        'Physarum polycephalum has no brain and no nerves. At the plasmodial stage it is a single cell with millions of nuclei. Whatever it "decides" is the result of flows of body fluid and of chemical and mechanical signals moving through its own tubes.',
        'Fault tolerance matters as much as length: a network that is short but has no spare links collapses when one link fails. The slime mould kept a few extra loops, like a railway that can reroute trains when one line is closed.'],
      wj: ['2000年の迷路の実験で、粘菌ははじめすべての通路に広がった。行き止まりにつながる管は流れが少なく、しりぞいた。2つの食べ物を最短の道でつなぐ管だけが残ったので、細胞は迷路を見ないで「解いた」。',
        '2010年、手老・中垣らは、東京のまわりの36の都市の場所にオートミールを置いた。粘菌の網は、本物の鉄道網と、費用（全長）・運ぶ効率・故障へのつよさ（1本がきれてもどれだけ働くか）で似ていた。',
        null,
        'モジホコリ（フィザルム・ポリケファルム）には脳も神経もない。変形体の時期には、何百万もの核をもつ1つの細胞だ。それが「決める」ことは何でも、自分の管を通る体液の流れと、化学や力の信号の結果。',
        '故障へのつよさは、長さと同じくらい大事。短くても予備の線のない網は、1本がこわれるとくずれる。粘菌はいくつかの余分な輪を残した。1本の線が止まっても列車を別の道にまわせる鉄道のように。'],
      r: {
        2: ['A town lets people walk freely across a new park for a year before paving any paths. Paths that are used more get trampled wider; unused grass grows back. Which slime mould rule is this design copying?',
          'Tubes that carry more flow grow thicker, and tubes with little flow shrink and disappear',
          ['A brain plans the best network in advance', 'The longest tube always wins', 'Tubes are placed at random and never change'],
          'Both are positive feedback shaping a network: use strengthens a link, and disuse removes it. Some universities and parks really have waited to see where people walk before paving, the so-called "desire paths". The result is not guaranteed to be optimal, but it fits how people actually move.']
      },
      rj: {
        2: ['ある町が、新しい公園の道をしく前に、1年間人々に自由に歩かせる。よく使われる道はふまれて広がり、使われない芝はまたのびる。このやり方は、粘菌のどのルールをまねている？',
          '多く流れる管は太くなり、流れの少ない管は細くなって消える',
          ['脳が、前もって最もよい網を計画する', 'いちばん長い管がいつも勝つ', '管はでたらめに置かれ、決して変わらない'],
          'どちらも、網をかたちづくる正のフィードバック。使うとつながりが強まり、使わないとなくなる。実際に、人がどこを歩くかを見てから道をしいた大学や公園もある（「けもの道」「欲望の道」とよばれる）。結果がいちばんよいとはかぎらないが、人の本当の動き方に合う。']
      },
      x: [['According to Adamatzky and Jones, "Road planning with slime mould" (2010), how did the Physarum network compare with the major motorways linking the ten most populated urban areas of the United Kingdom?',
          'It matched the network of major motorways except the motorway linking England with Scotland',
          ['It matched no motorway at all', 'It was identical in every link, including the link to Scotland', 'It built only one long tube from London to the north'],
          'The authors placed oat flakes at the ten urban areas, started the plasmodium at Greater London and imitated disasters by placing salt crystals on cities, watching how the network reconfigured. They also simulated the plasmodium with a collective of particles, an example of turning a living process into an algorithm.'],
        ['According to Le Verge-Serandour and Alim’s review "Physarum polycephalum: Smart network adaptation" (2023), how can the network store a memory of where food was found?',
          'A softening agent spreads with the fluid flow from the food site, thickening the tubes it reaches while other tubes shrink, so the pattern of thick and thin tubes records the food location',
          ['The slime mould has a small brain that stores a map', 'Memory is stored only in its DNA and never in the network', 'The network forgets everything within one second'],
          'The review also describes "external memory": Physarum avoids its own trail of extracellular slime, which helps it escape traps. It lists problems the cell can solve, from shortest paths in mazes to balancing its diet, and asks how such behaviour can emerge from a simple network.']],
      xj: [['アダマツキーとジョーンズ「粘菌による道路計画」（2010年）によると、フィザルムの網は、イギリスの人口の多い10の都市圏を結ぶおもな高速道路と、どうくらべられた？',
          'イングランドとスコットランドを結ぶ高速道路をのぞいて、おもな高速道路の網と合っていた',
          ['どの高速道路ともまったく合わなかった', 'スコットランドへの線もふくめて、すべてのつながりが同じだった', 'ロンドンから北への長い管を1本だけつくった'],
          '著者たちは10の都市圏にオートミールを置き、変形体をロンドンの地域から始め、都市に塩の結晶を置いて災害をまね、網がどう組みかわるかを見た。また、粒の集まりで変形体のふるまいをシミュレーションした。生きもののプロセスをアルゴリズムに変える例だ。'],
        ['ル・ヴェルジュ＝セランドゥールとアリムの総説「フィザルム・ポリケファルム：かしこい網の適応」（2023年）によると、網は、食べ物がどこにあったかの記憶をどう保てる？',
          '食べ物の場所から、やわらかくする物質が液の流れにのって広がり、とどいた管を太くし、ほかの管は細くなる。だから太い管と細い管の模様が、食べ物の場所を記録する',
          ['粘菌には地図をしまう小さな脳がある', '記憶は DNA にだけあり、網には決してない', '網は1秒ですべて忘れる'],
          '総説は「外の記憶」も説明する。フィザルムは自分が残した細胞の外の粘液の跡をさけ、それがわなからぬけだすのを助ける。迷路の最短の道から食べ物のつり合いまで、細胞が解ける問題を挙げ、そうしたふるまいが単純な網からどう生まれうるかを問う。']],
      f: { tm: 'Example: "I mapped how my classmates walk from the bus stop to the library over three days. On day one there were five or six routes; by day three almost everyone used two of them, one across the grass where the soil was already bare. Nobody planned this. When the grass route was blocked by a puddle on day three, people shifted to the second route within an hour, like a network with a spare link."',
        tmj: '例：「3日間、クラスメートがバス停から図書館までどう歩くかを地図にした。1日めは5〜6本の道があったが、3日めにはほとんどの人が2本を使い、1本はもう土が見えている芝生を横切る道だった。だれも計画していない。3日めに芝生の道が水たまりでふさがると、1時間のうちに人々は2本めの道にうつった。予備の線のある網のように。」',
        refs: ['T. Nakagaki, H. Yamada and Á. Tóth (2000), "Maze-solving by an amoeboid organism", Nature 407', 'A. Tero, S. Takagi, T. Saigusa, K. Ito, D. P. Bebber, M. D. Fricker, K. Yumiki, R. Kobayashi and T. Nakagaki (2010), "Rules for biologically inspired adaptive network design", Science 327', 'A. Tero, R. Kobayashi and T. Nakagaki (2007), "A mathematical model for adaptive transport network in path finding by true slime mold", Journal of Theoretical Biology 244'] },
      ...RD(src('Andrew Adamatzky and Jeff Jones (2010), "Road planning with slime mould: If Physarum built motorways it would route M6/M74 through Newcastle", International Journal of Bifurcation and Chaos 20 (arXiv version)', 'A・アダマツキー、J・ジョーンズ「粘菌による道路計画」（2010年、arXiv 版）（英語）', AX + '0912.3967', 50,
          'How did the experiment represent cities? Which motorways did the slime mould reproduce and which not? What happened when "disasters" were imitated with salt?',
          '実験は都市をどう表したか。粘菌はどの高速道路を再現し、どれをしなかったか。塩で「災害」をまねたとき、何が起きたか。'),
        src('Mathieu Le Verge-Serandour and Karen Alim (2023), "Physarum polycephalum: Smart network adaptation" (arXiv version), sections 1, 5 and 6', 'M・ル・ヴェルジュ＝セランドゥール、K・アリム「フィザルム・ポリケファルム：かしこい網の適応」（2023年、arXiv 版）1・5・6節（英語）', AX + '2306.09063', 35,
          'How does flow reshape the network? What forms of memory does Physarum have? What problems can it solve, and why does that surprise scientists?',
          '流れは網をどう作りかえるか。フィザルムにはどんな記憶があるか。どんな問題を解けて、それはなぜ科学者をおどろかせるか。'),
        tb('bi', '23.3', 'Groups of Protists', '23-3-groups-of-protists', 36,
          'Find the slime moulds in the Amoebozoa. How do plasmodial and cellular slime moulds differ? Why is a plasmodium called a single cell even when it is as large as a plate?',
          'アメーボゾアの中の粘菌をさがそう。変形菌と細胞性粘菌はどうちがうか。変形体は、皿ほど大きくても、なぜ1つの細胞とよばれるのか。')),
      px: [['What did the slime mould do in the 2000 maze?', 'It kept a single tube along the shortest route between two food sources.', 'Nakagaki.'],
        ['What did the 2010 Tokyo experiment compare?', 'The slime mould network and the real railway network.', '36 cities.'],
        ['What local rule shapes the network?', 'Tubes with more flow thicken; tubes with little flow shrink and vanish.', 'Use it or lose it.'],
        ['What three measures did the Tokyo study use?', 'Total length (cost), transport efficiency and fault tolerance.', 'Three.'],
        ['What does Physarum lack?', 'A brain and nerves.', 'One cell.'],
        ['What is Physarum’s "external memory"?', 'It avoids its own trail of extracellular slime.', 'Slime trail.']],
      pxj: [['2000年の迷路で、粘菌は何をした？', '2つの食べ物のあいだの最短の道にそって、1本の管を残した。', '中垣。'],
        ['2010年の東京の実験は何をくらべた？', '粘菌の網と本物の鉄道網。', '36の都市。'],
        ['網をかたちづくる局所のルールは？', '流れの多い管は太り、少ない管は細くなって消える。', '使わないとなくなる。'],
        ['東京の研究が使った3つの物差しは？', '全長（費用）、運ぶ効率、故障へのつよさ。', '3つ。'],
        ['フィザルムにないものは？', '脳と神経。', '1つの細胞。'],
        ['フィザルムの「外の記憶」とは？', '細胞の外に残した粘液の跡を、自分でさけること。', '粘液の跡。']]
    },
    las350u5: {
      w: ['Huygens found that his two clocks, hung from a common beam, always ended up swinging in opposite directions (antiphase), and returned to that state when disturbed. He guessed correctly that tiny movements of the beam carried the coupling. Modern experiments show that whether clocks end in antiphase, in phase or stop depends on how the support moves.',
        null,
        'Kuramoto’s 1975 model gives each oscillator its own natural frequency and lets each one nudge all the others. Below a critical coupling strength the phases stay scattered; above it a group suddenly locks together and grows as coupling increases, a kind of phase transition.',
        'Synchronization is the adjustment of the rhythms of self-sustained oscillators because of a weak interaction between them. The word comes from Greek syn (same) and chronos (time). The oscillators keep their own energy source; the coupling only adjusts their timing.',
        null],
      wj: ['ホイヘンスは、共通のはりにつるした2つの時計が、いつも反対向きにふれる状態（逆位相）に落ちつき、乱しても、その状態にもどることを見つけた。はりのごく小さな動きがむすびつきを運ぶと、正しく見ぬいた。今の実験では、時計が逆位相になるか、同位相になるか、止まるかは、ささえの動き方による。',
        null,
        '蔵本の1975年のモデルは、どの振動子にも自分の固有の振動数をあたえ、どれもがほかのすべてを少しずつ押すようにする。むすびつきがある強さより弱いと位相はばらばらのままだが、それをこえると、あるまとまりが急にそろい、むすびつきが強まるほど大きくなる。一種の相転移だ。',
        '同期とは、自分でゆれつづける振動子どうしが、弱いやりとりによってリズムを合わせること。ことばはギリシャ語のシン（同じ）とクロノス（時）から来る。振動子は自分のエネルギー源をもったままで、むすびつきはタイミングを合わせるだけ。',
        null],
      r: {
        1: ['A city opens a new light footbridge. On a crowded opening day it starts to sway sideways a little, and walkers widen their stance and time their steps to the sway. An engineer must decide what to do. Based on what happened at the Millennium Bridge, which action is best?',
          'Close the bridge and add damping, because walkers adjusting their steps to the sway push it further in rhythm, a positive feedback loop',
          ['Keep it open, because people walking out of step will cancel any sway', 'Ask people to walk faster, which always stops sway', 'Do nothing, because a bridge cannot be moved by walkers'],
          'The Millennium Bridge opened on 10 June 2000, swayed sideways under the crowd, closed two days later and reopened in 2002 after dampers were fitted. Models such as that of Eckhardt and colleagues treat each walker as a phase oscillator coupled to the bridge: above a critical number of walkers, synchrony and sway grow together.'],
        4: ['After a concert in Budapest, an audience starts clapping in unison. A student with a sound meter notices that the room actually becomes quieter on average when the clapping synchronizes. Based on the 2000 study of rhythmic applause, what is the best explanation?',
          'To stay in sync, people roughly double their clapping period, clapping more slowly, so there are fewer claps per second even though each clap is louder',
          ['People stop clapping altogether', 'People clap faster, which always makes less noise', 'The sound meter must be broken'],
          'Néda and colleagues recorded theatre and opera audiences in Romania and Hungary. Synchronized clapping had about twice the period of fast random clapping, because slow clapping varies less between people, which makes synchrony possible. When people speed up to show more enthusiasm, synchrony breaks down again.']
      },
      rj: {
        1: ['ある市が、新しい軽い歩道橋を開く。混んだ開通の日に橋が少し横にゆれはじめ、歩く人は足を広げ、ゆれに歩調を合わせる。技術者はどうするか決めねばならない。ミレニアム・ブリッジで起きたことにもとづくと、いちばんよい行動は？',
          '橋を閉じてダンパー（ゆれをおさえる装置）をつける。歩く人がゆれに歩調を合わせると、同じリズムで橋をさらに押す、正のフィードバックのループになるから',
          ['開けておく。人がばらばらに歩けばゆれは打ち消されるから', '速く歩くよう人々にたのむ。それでいつもゆれは止まるから', '何もしない。歩く人で橋が動くはずはないから'],
          'ミレニアム・ブリッジは2000年6月10日に開き、群衆の下で横にゆれ、2日後に閉じ、ダンパーをつけて2002年にまた開いた。エックハルトらのモデルは、歩く人1人ひとりを橋とむすびついた位相の振動子としてあつかう。歩く人がある数をこえると、同期とゆれがいっしょに大きくなる。'],
        4: ['ブダペストのコンサートのあと、観客がそろって手拍子を始める。音量計を持った学生が、手拍子がそろうと、部屋は平均ではむしろ静かになることに気づく。2000年の拍手の研究にもとづくと、いちばんよい説明は？',
          'そろったままでいるために、人々は手拍子の周期をほぼ2倍に、つまりゆっくりたたく。1回は大きくても、1秒あたりの回数がへる',
          ['人々は手拍子をすっかりやめる', '人々は速くたたき、それはいつも音を小さくする', '音量計がこわれているにちがいない'],
          'ネーダらは、ルーマニアとハンガリーの劇場とオペラの観客を録音した。そろった拍手は、速いばらばらの拍手の約2倍の周期だった。ゆっくりたたくほうが人によるばらつきが小さく、同期できるからだ。もっと熱意を示そうと速くすると、同期はまたくずれる。']
      },
      x: [['According to Pikovsky and Rosenblum’s Scholarpedia article "Synchronization" (2007), which of these is an example of synchronization in a large population, and which is an unwanted one?',
          'Fireflies flashing together and rhythmic applause are examples; the sideways swaying of the Millennium Bridge on its opening day was an unwanted one',
          ['A single pendulum swinging alone is the main example', 'Synchronization never happens in populations larger than two', 'The Millennium Bridge swayed because of an earthquake'],
          'The article defines classical synchronization as the adjustment of rhythms of self-sustained periodic oscillators due to weak interaction, described by phase locking and frequency entrainment. It begins its history with Huygens’s pendulum clocks in the 17th century and extends the idea to chaotic systems.'],
        ['According to Wiesenfeld and Borrero-Echeverry, "Huygens (and others) revisited" (2011), in what state did Huygens’s clocks always end up, and what puzzle do modern experiments raise?',
          'Huygens always saw antiphase synchronization; modern versions of the experiment have reported different outcomes, such as in-phase motion or one clock stopping, which the authors try to explain with one model',
          ['Huygens saw the clocks stop at once; modern experiments always find antiphase', 'Huygens never saw synchronization; only computers can show it', 'All experiments agree that the clocks always end in phase'],
          'Huygens mounted his clocks on a common beam resting on two chairs and deduced that small movements of the beam carried the interaction. The authors build a simple iterative model of coupled oscillators and show that the outcome depends on details such as how much the shared platform is damped.']],
      xj: [['ピコフスキーとローゼンブルムのスカラーペディアの記事「同期」（2007年）によると、大きな集団の同期の例はどれで、望まれない例はどれ？',
          'いっしょに光るホタルと、そろった拍手が例。開通の日のミレニアム・ブリッジの横ゆれは、望まれない例',
          ['1つだけでふれるふり子がおもな例', '同期は、2つより大きな集団では決して起きない', 'ミレニアム・ブリッジは地震でゆれた'],
          '記事は古典的な同期を、自分でゆれつづける周期的な振動子が、弱いやりとりによってリズムを合わせることと定義し、位相のロックと振動数の引きこみで説明する。歴史を17世紀のホイヘンスのふり子時計から始め、考えをカオスの系にまで広げる。'],
        ['ヴィーゼンフェルドとボレロ＝エチェベリー「ホイヘンス（とほかの人々）再訪」（2011年）によると、ホイヘンスの時計はいつもどんな状態に落ちつき、今の実験はどんななぞを出している？',
          'ホイヘンスはいつも逆位相の同期を見た。今の実験では、同位相になったり、1つの時計が止まったり、ちがう結果が報告されている。著者たちは1つのモデルでそれを説明しようとする',
          ['ホイヘンスは時計がすぐ止まるのを見た。今の実験はいつも逆位相', 'ホイヘンスは同期を見なかった。コンピューターだけが示せる', 'すべての実験が、時計はいつも同位相になると一致している'],
          'ホイヘンスは2つのいすにのせた共通のはりに時計をとりつけ、はりの小さな動きがやりとりを運ぶと見ぬいた。著者たちは、むすびついた振動子の単純なくりかえしのモデルをつくり、結果が、共通の台がどれだけゆれをおさえられるかといった細部によることを示す。']],
      f: { tm: 'Example: "I put two cheap metronomes on a thin board resting on two soda cans, set both to 176 beats per minute and started them out of step. After about a minute and a half they ticked together. When I put the board on the table instead, they stayed out of step for five minutes. The rolling board was the coupling, like Huygens’s beam. This is also why I now notice whether a crowd’s clapping slows down when it falls into step."',
        tmj: '例：「安いメトロノームを2つ、2本の缶の上にのせたうすい板に置き、どちらも1分176拍にして、ずらして始めた。1分半ほどでそろってカチカチ鳴った。板をテーブルにじかに置くと、5分たってもずれたままだった。ころがる板がむすびつきで、ホイヘンスのはりと同じだ。それから、手拍子がそろうとき群衆がゆっくりになるかにも気づくようになった。」',
        refs: ['Z. Néda, E. Ravasz, Y. Brechet, T. Vicsek and A.-L. Barabási (2000), "The sound of many hands clapping", Nature 403', 'S. H. Strogatz, D. M. Abrams, A. McRobie, B. Eckhardt and E. Ott (2005), "Crowd synchrony on the Millennium Bridge", Nature 438', 'Y. Kuramoto (1975), "Self-entrainment of a population of coupled non-linear oscillators", Lecture Notes in Physics 39', 'S. H. Strogatz (2003), Sync: The Emerging Science of Spontaneous Order, Hyperion'] },
      ...RD(src('Arkady Pikovsky and Michael Rosenblum (2007), "Synchronization", Scholarpedia 2(12):1459', 'A・ピコフスキー、M・ローゼンブルム「同期」（2007年、スカラーペディア）（英語）', SP + 'Synchronization', 25,
          'How is synchronization defined? What are phase locking and frequency entrainment? How does synchronization of many oscillators differ from that of two?',
          '同期はどう定義されるか。位相のロックと振動数の引きこみとは何か。たくさんの振動子の同期は、2つの同期とどうちがうか。'),
        src('Z. Néda, E. Ravasz, Y. Brechet, T. Vicsek and A.-L. Barabási (2000), "The sound of many hands clapping" (arXiv version of the Nature paper)', 'Z・ネーダほか「たくさんの手の拍手の音」（2000年、Nature、arXiv 版）（英語）', AX + 'cond-mat/0003001', 11,
          'How was clapping recorded? Why does synchronized clapping have a longer period? Why does the audience lose synchrony again?',
          '拍手はどう録音されたか。そろった拍手の周期が長いのはなぜか。観客がまた同期を失うのはなぜか。'),
        src('Kurt Wiesenfeld and Daniel Borrero-Echeverry (2011), "Huygens (and others) revisited", Chaos 21, 047515, sections I and V', 'K・ヴィーゼンフェルド、D・ボレロ＝エチェベリー「ホイヘンス（とほかの人々）再訪」（2011年、Chaos）1・5節（英語）', 'https://schatzlab.gatech.edu/Library/Wiesenfeld2011.pdf', 17,
          'How did Huygens set up his clocks, and what did he always observe? Why have modern versions of the experiment given different results?',
          'ホイヘンスは時計をどう置き、いつも何を見たか。今の実験がちがう結果を出してきたのはなぜか。'),
        src('Mahmoud M. Abdulrehem and Edward Ott (2009), "Low dimensional description of pedestrian-induced oscillation of the Millennium Bridge", Chaos 19 (arXiv version), introduction', 'M・M・アブドゥルレヘム、E・オット「ミレニアム・ブリッジの歩行者によるゆれの低次元の記述」（2009年、Chaos、arXiv 版）はじめに（英語）', AX + '0809.0358', 10,
          'What caused the sway, according to the introduction? How does the Eckhardt model treat each walker?',
          'はじめにによると、ゆれの原因は何か。エックハルトのモデルは歩く人1人ひとりをどうあつかうか。'),
        tb('up', '15.6', 'Forced Oscillations', '15-6-forced-oscillations', 12,
          'What is resonance? Why does a driving force at the natural frequency produce large oscillations, and how does damping change this?',
          '共鳴とは何か。固有振動数の力でゆすると大きくゆれるのはなぜか。ゆれをおさえる力は、それをどう変えるか。'),
        qp('up', 15, 'pb', 'Solve two problems on damped or forced oscillations, then explain in two sentences why the Millennium Bridge needed dampers.', '減衰振動か強制振動の問題を2つ解き、ミレニアム・ブリッジになぜダンパーが要ったかを2文で説明しよう。')),
      px: [['What did Huygens notice in 1665?', 'His two clocks on a shared beam fell into opposite step (antiphase).', 'Odd sympathy.'],
        ['What is synchronization?', 'Separate self-sustained rhythms adjusting to each other through weak coupling.', 'Syn + chronos.'],
        ['Why did the Millennium Bridge sway?', 'Walkers adjusted their steps to the sway, pushing it further in rhythm.', 'Positive feedback.'],
        ['What did Kuramoto’s model show?', 'Above a threshold coupling, a group of oscillators suddenly locks together.', '1975.'],
        ['How do audiences keep clapping in sync?', 'They clap more slowly, about twice the period.', 'Less variation.'],
        ['Give two natural examples of synchronization.', 'Fireflies flashing together; heart pacemaker cells.', 'No conductor.']],
      pxj: [['1665年にホイヘンスが気づいたことは？', '共通のはりの2つの時計が、反対向き（逆位相）にそろった。', '奇妙な共感。'],
        ['同期とは？', '自分でゆれつづける別々のリズムが、弱いむすびつきで合っていくこと。', 'シン＋クロノス。'],
        ['ミレニアム・ブリッジはなぜゆれた？', '歩く人がゆれに歩調を合わせ、同じリズムでさらに押したから。', '正のフィードバック。'],
        ['蔵本のモデルが示したことは？', 'むすびつきがある強さをこえると、振動子のまとまりが急にそろう。', '1975年。'],
        ['観客はどうやって手拍子をそろえつづける？', 'ゆっくり、約2倍の周期でたたく。', 'ばらつきが小さい。'],
        ['自然の同期の例を2つ挙げよう。', 'いっしょに光るホタル。心臓のペースメーカー細胞。', '指揮者はいない。']]
    },
    las350u6: {
      w: ['Lorenz restarted a run by typing 0.506 from a printout, while the computer had stored 0.506127. The two runs agreed at first, then drifted apart until, after about two simulated months, they looked like completely different weather. The tiny difference grew roughly exponentially.',
        'In this scientific sense chaos is not randomness. The rules are exact and contain no chance at all, yet long-range prediction is impossible in practice, because any error in the starting state, however small, grows until it swamps the forecast.',
        null,
        'Lorenz published "Deterministic Nonperiodic Flow" in 1963, using three coupled equations. The phrase "butterfly effect" comes from his 1972 talk, which, as Tim Palmer explains, actually drew on a different 1969 paper about flows with many scales of motion.',
        'An attractor is the set of states a system settles onto. Lorenz’s system never repeats exactly, but every run ends up tracing the same butterfly-shaped figure. That is why patterns, such as climate averages, can be predicted even when exact future states cannot.'],
      wj: ['ローレンツは印刷された 0.506 を打ちこんで計算をやりなおしたが、コンピューターは 0.506127 をしまっていた。2つの計算ははじめ一致し、それからずれていき、計算の中の約2か月後には、まったくちがう天気に見えた。小さなちがいがほぼ指数関数的に大きくなった。',
        'この科学の意味でのカオスは、でたらめではない。ルールは正確で、偶然はまったく入っていない。それでも、始まりの状態のまちがいは、どれほど小さくても大きくなって予報をのみこむので、遠い先の予測は実際にはできない。',
        null,
        'ローレンツは1963年、3つのむすびついた式を使って「決定論的な非周期的な流れ」を発表した。「バタフライ効果」ということばは1972年の講演から来るが、ティム・パーマーが説明するように、その講演はじつは、たくさんの大きさの動きをもつ流れについての1969年の別の論文にもとづいていた。',
        'アトラクターとは、系が落ちつく状態の集まり。ローレンツの系は決してぴったりくりかえさないが、どの計算も最後は同じちょうの形をなぞる。だから、正確な未来の状態は予測できなくても、気候の平均のようなパターンは予測できる。'],
      r: {
        2: ['A farmer must decide today whether to harvest before a possible storm in eight days. The weather service shows 51 forecast runs: in 40 of them heavy rain arrives on day eight. How should the farmer use this?',
          'Treat it as about an 80 percent chance of heavy rain and decide by weighing that risk, because the spread of an ensemble shows how much the forecast can be trusted',
          ['Ignore it, because forecasts beyond one day are worthless', 'Trust only the single run with the best data and ignore the other 50', 'Assume rain is certain, because most runs agree'],
          'ECMWF produces 51 forecasts: one control run and 50 with slight perturbations of the starting conditions and the model. When the runs stay close, the atmosphere is in a predictable state; when they spread, it is not. The fraction of runs is a probability, which is more useful for decisions than a single answer.']
      },
      rj: {
        2: ['ある農家が、8日後に来るかもしれないあらしの前に収穫するかを今日決めねばならない。気象機関は51本の予報の計算を見せている。そのうち40本で、8日めに大雨が来る。農家はこれをどう使うべき？',
          '大雨の見こみを約80%と受けとり、そのリスクをはかって決める。アンサンブルの広がりは、予報をどれだけ信じてよいかを示すから',
          ['無視する。1日より先の予報は役に立たないから', 'いちばんよいデータの1本だけを信じ、ほかの50本は無視する', 'ほとんどの計算が一致しているので、雨は確実だと考える'],
          'ECMWF は51本の予報をつくる。1本は対照の計算で、50本は始まりの状態とモデルを少しずつずらしたもの。計算がまとまっていれば大気は予測しやすい状態、広がれば予測しにくい状態にある。計算の割合は確率で、1つの答えより決めるのに役立つ。']
      },
      x: [['According to Tim Palmer’s "The real butterfly effect and maggoty apples" (Physics Today, 2024), what is the "real" butterfly effect that Lorenz described in his 1969 paper?',
          'In flows with many scales of motion, a small uncertainty spreads up from small to large scales so that there is a finite limit to predictability that cannot be extended by making the initial error smaller',
          ['Any error can always be removed by better instruments, so predictability has no limit', 'Butterflies literally cause most tornadoes in Texas', 'Weather is completely random, with no physical laws behind it'],
          'Palmer points out that the 1963 three-equation model cannot describe interaction between scales, so it is not what Lorenz meant in 1972. He notes that average predictability of day-to-day weather is about two weeks, sometimes longer, sometimes shorter, which is why centres run ensembles of about 50 forecasts.'],
        ['According to ECMWF’s fact sheet on ensemble weather forecasting, what makes a good ensemble forecast?',
          'It should be sharp, with a narrow range of outcomes when possible, and also reliable, so that events forecast with a given probability happen about that often',
          ['It should always give a single exact number', 'It should be as wide as possible so that it is never wrong', 'It should use only one run with perfect data'],
          'The fact sheet explains that ECMWF produced its first ensemble forecasts in 1992 and now runs 51 forecasts, one control and 50 perturbed. The aim is to show how likely different scenarios are and how far ahead forecasts remain useful, so that people and property can be protected.']],
      xj: [['ティム・パーマー「本当のバタフライ効果とうじのわいたりんご」（2024年、Physics Today）によると、ローレンツが1969年の論文でえがいた「本当の」バタフライ効果とは？',
          'たくさんの大きさの動きをもつ流れでは、小さな不確かさが小さな動きから大きな動きへ広がるので、予測にはかぎりがあり、始まりのまちがいを小さくしてものばせない',
          ['どんなまちがいも、よい機器でいつも取りのぞけるので、予測にかぎりはない', 'ちょうが本当にテキサスのほとんどの竜巻を起こす', '天気はまったくでたらめで、物理の法則はない'],
          'パーマーは、1963年の3つの式のモデルは大きさのちがう動きのあいだのやりとりをえがけないので、ローレンツが1972年に言いたかったものではないと指摘する。日々の天気の予測できる長さは平均で約2週間で、長いときも短いときもある。だから予報センターは約50本のアンサンブルを動かす。'],
        ['ECMWF のアンサンブル天気予報の解説によると、よいアンサンブル予報とは？',
          'できるときは結果の幅がせまく「するどい」こと、そして、ある確率で予報したことがだいたいその割合で起きる「信頼できる」こと',
          ['いつも1つの正確な数を出すこと', '決してはずれないよう、できるだけ広くすること', '完ぺきなデータの1本だけを使うこと'],
          '解説は、ECMWF が1992年に最初のアンサンブル予報を出し、いまは51本（対照1本とずらした50本）を動かすと説明する。ねらいは、ちがう筋書きがどれほどありそうか、予報がどこまで先まで役立つかを示し、人と財産を守れるようにすること。']],
      f: { tm: 'Example: "In a spreadsheet I computed x next = 3.9 × x × (1 − x) from two starts, 0.5000 and 0.5001. At step 10 both columns showed 0.104. By step 20 they differed in the third decimal (0.328 and 0.332), and by step 30 one was 0.97 while the other was 0.28. No randomness was involved: the same formula, two almost equal starts. It made me trust weekly forecasts that give a probability more than ones that give one exact temperature."',
        tmj: '例：「表計算で、x 次 ＝ 3.9 × x ×（1 − x）を、0.5000 と 0.5001 の2つの始まりから計算した。10ステップめは、2つの列がどちらも 0.104 だった。20ステップで小数第3位がちがい（0.328 と 0.332）、30ステップでは片方が 0.97、もう片方が 0.28 だった。でたらめは入っていない。同じ式、ほとんど同じ2つの始まり。それで、1つの正確な気温より、確率を出す週間予報のほうを信じるようになった。」',
        refs: ['E. N. Lorenz (1963), "Deterministic nonperiodic flow", Journal of the Atmospheric Sciences 20', 'E. N. Lorenz (1969), "The predictability of a flow which possesses many scales of motion", Tellus 21', 'J. Gleick (1987), Chaos: Making a New Science, Viking'] },
      ...RD(src('Tim Palmer (2024), "The real butterfly effect and maggoty apples", Physics Today 77(5)', 'ティム・パーマー「本当のバタフライ効果とうじのわいたりんご」（2024年、Physics Today）（英語）', 'https://physicstoday.aip.org/features/the-real-butterfly-effect-and-maggoty-apples', 30,
          'What is the difference between the 1963 butterfly effect and the "real" one of 1969? Why is weather predictability about two weeks on average? What do maggoty apples have to do with it?',
          '1963年のバタフライ効果と、1969年の「本当の」ものはどうちがうか。天気の予測できる長さが平均で約2週間なのはなぜか。うじのわいたりんごは何の関係があるか。'),
        src('ECMWF (2017), "Fact sheet: Ensemble weather forecasting"', 'ヨーロッパ中期予報センター「解説：アンサンブル天気予報」（2017年）（英語）', 'https://www.ecmwf.int/en/about/media-centre/focus/2017/fact-sheet-ensemble-weather-forecasting', 5,
          'How many forecasts does ECMWF run, and how do they differ? What do "sharp" and "reliable" mean?',
          'ECMWF は何本の予報を動かし、それらはどうちがうか。「するどい」と「信頼できる」とはどういう意味か。'),
        src('Stephen Wolfram (2002), A New Kind of Science, chapter 6, "Sensitivity to Initial Conditions", pp. 250–254', 'スティーブン・ウルフラム『新しい種類の科学』（2002年）第6章「始まりの条件への敏感さ」250〜254ページ（英語）', 'https://www.wolframscience.com/nks/p250--sensitivity-to-initial-conditions/', 10,
          'How does Wolfram show sensitivity with cellular automata? Does he think sensitivity to initial conditions is the main source of randomness in nature?',
          'ウルフラムはセル・オートマトンで敏感さをどう示すか。始まりの条件への敏感さが自然のでたらめさのおもな源だと考えているか。'),
        tb('c2', '4.2', 'Direction Fields and Numerical Methods', '4-2-direction-fields-and-numerical-methods', 30,
          'Read the parts on direction fields and Euler’s method. How does the step size change the error? Why do computer models of weather also make small errors at every step?',
          '方向の場とオイラー法の部分を読もう。きざみの大きさは誤差をどう変えるか。天気のコンピューターのモデルも、なぜどのステップで小さな誤差をつくるのか。'),
        qp('c2', 4, 're', 'Do three review exercises on direction fields or Euler’s method, then compare your answer with a smaller step size.', '方向の場かオイラー法の復習問題を3つ解き、きざみを小さくした答えとくらべよう。')),
      px: [['What happened when Lorenz typed 0.506?', 'The run drifted away and became completely different weather.', 'Instead of 0.506127.'],
        ['What is chaos in the scientific sense?', 'Exact rules whose long-run results are unpredictable because tiny differences grow.', 'Not randomness.'],
        ['What is the butterfly effect?', 'Sensitive dependence on initial conditions.', '1972 talk.'],
        ['What is an attractor?', 'The set of states a system settles onto, such as Lorenz’s butterfly shape.', 'Pattern.'],
        ['What do ensemble forecasts do?', 'Run a model many times from slightly different starts and use the spread.', '51 runs.'],
        ['About how far ahead can daily weather be predicted?', 'Up to about two weeks at most, on average.', 'Finite horizon.']],
      pxj: [['ローレンツが 0.506 と打ちこむと何が起きた？', '計算がずれていき、まったくちがう天気になった。', '0.506127 のかわりに。'],
        ['科学の意味でのカオスとは？', '正確なルールなのに、小さなちがいが大きくなって、長い先は予測できないこと。', 'でたらめではない。'],
        ['バタフライ効果とは？', '始まりの条件への敏感な依存。', '1972年の講演。'],
        ['アトラクターとは？', 'ローレンツのちょうの形のように、系が落ちつく状態の集まり。', 'パターン。'],
        ['アンサンブル予報は何をする？', '少しずつちがう始まりからモデルを何度も動かし、広がりを使う。', '51本。'],
        ['日々の天気はどれくらい先まで予測できる？', '平均で、多くても約2週間。', 'かぎりがある。']]
    },
    las350u7: {
      w: ['With r below 3 the population settles to one steady value, whatever it started from (for r below 1 that value is zero, so the population dies out). Each year’s change pulls the number back toward that value, a balance between growth and crowding.',
        'Period doubling means the length of the repeating cycle doubles as r increases: 1 value, then a 2-year cycle, then 4, 8, 16 and so on. The doublings come closer and closer together and pile up near r ≈ 3.57, beyond which the numbers no longer repeat.',
        null,
        'In the logistic map x is the population as a share of the maximum the habitat can hold, between 0 and 1. The factor (1 − x) is the crowding term: as x approaches 1, growth is cut back, which is what makes the formula non-linear.',
        'Feigenbaum explored the logistic map in 1975 with an HP-65 programmable pocket calculator. Because each run was slow, he had time to notice that the r-values of successive doublings approached their limit geometrically, with a ratio near 4.669.'],
      wj: ['r が3より小さいと、どこから始めても、個体数は1つの決まった値に落ちつく（r が1より小さいとその値は0で、個体数は消える）。毎年の変化が数をその値に引きもどす。増えることと混みあうことのつり合いだ。',
        '周期倍分岐とは、r が大きくなるとくりかえしの周期の長さが2倍になっていくこと。1つの値、次に2年の周期、そして4、8、16……。倍になる間かくはどんどんせまくなり、r ≈ 3.57 の近くに積みかさなり、その先では数はもうくりかえさない。',
        null,
        'ロジスティック写像の x は、すみかが養える最大にくらべた個体数の割合で、0から1のあいだ。(1 − x) は混みあいの項で、x が1に近づくと増え方がおさえられる。これが、この式を非線形にしている。',
        'ファイゲンバウムは1975年、プログラムできるポケット電卓 HP-65 でロジスティック写像を調べた。1回の計算がおそかったので、つぎつぎの倍分岐の r の値が、約4.669の比で、等比数列のように限界に近づくことに気づく時間があった。'],
      r: {
        2: ['A lab studying dripping taps and another studying heated fluids both report a cascade of period doublings, and both find that the gaps between doublings shrink by a factor of about 4.67. A journalist suspects that one lab copied the other. What is the best explanation?',
          'Feigenbaum’s constant is universal: any system that reaches chaos by period doubling shows the same ratio, whatever its physical details',
          ['Both labs made the same measurement error', 'The ratio 4.67 appears only in the logistic map, so one lab must be wrong', 'Dripping taps and fluids obey exactly the same equation'],
          'Feigenbaum showed that the value of the ratio is "predetermined at the universal value" 4.6692… for all systems undergoing this route to chaos, so the details of the equations hardly matter. Libchaber’s experiments with convecting liquid helium measured period doubling in a real fluid and found agreement with the theory.']
      },
      rj: {
        2: ['水がしたたる蛇口を調べる研究室と、熱した流体を調べる研究室が、どちらも周期倍分岐の連なりを報告し、どちらも倍分岐の間かくが約4.67分の1ずつせまくなることを見つける。記者は、片方がもう片方をまねたとうたがう。いちばんよい説明は？',
          'ファイゲンバウム定数は普遍的。周期倍分岐でカオスにいたる系なら、物理の細部に関係なく同じ比を示す',
          ['2つの研究室が同じ測りまちがいをした', '4.67 の比はロジスティック写像にしか出ないので、片方がまちがっている', 'したたる蛇口と流体は、まったく同じ式に従う'],
          'ファイゲンバウムは、この比の値が、このカオスへの道をたどるすべての系で「普遍的な値」4.6692… に決まっていることを示した。だから式の細部はほとんど関係ない。リブシャベールの対流する液体ヘリウムの実験は、本物の流体で周期倍分岐を測り、理論と合うことを見つけた。']
      },
      x: [['According to Mitchell Feigenbaum’s "Universal behavior in nonlinear systems" (1980), what does it mean that the period-doubling ratio is universal?',
          'The same number, about 4.669, must appear as a natural rate in oscillators, populations, fluids and all systems that follow the period-doubling route, so their quantitative behaviour does not depend on the details of their equations',
          ['Each system has its own completely different ratio', 'The ratio only works for computers, not for nature', 'Universal means the ratio was agreed on by a committee'],
          'Feigenbaum compares this to the theory of critical phenomena in phase transitions, where a few qualitative properties determine universal exponents. Because of universality, it is enough to study the simplest system that shows the phenomenon to understand the general case.'],
        ['An ecologist finds that the number of beetles in a field swings wildly from year to year and concludes that many complicated outside causes must be at work. Based on Robert May’s 1976 message, what should a colleague point out?',
          'A very simple deterministic rule, such as the logistic map with a high growth rate, can produce wild, non-repeating fluctuations, so wild data alone does not prove complicated causes',
          ['Wild data always proves that the measurements are wrong', 'Simple rules can only produce steady populations', 'Populations never fluctuate unless humans interfere'],
          'May wrote that simple non-linear models should be taught early because they show that erratic behaviour need not come from random shocks. This does not mean that outside causes never matter; it means the ecologist must test both explanations rather than assume one.']],
      xj: [['ミッチェル・ファイゲンバウム「非線形な系の普遍的なふるまい」（1980年）によると、周期倍分岐の比が普遍的であるとは、どういう意味？',
          '約4.669という同じ数が、振動子・生きものの数・流体など、周期倍分岐の道をたどるすべての系に、自然な割合として出てくるはずで、その量のふるまいは式の細部によらない',
          ['どの系もまったくちがう自分の比をもつ', 'その比はコンピューターにだけあてはまり、自然にはあてはまらない', '普遍的とは、委員会がその比に合意したという意味'],
          'ファイゲンバウムはこれを、相転移の臨界現象の理論にたとえる。そこでは、いくつかの質的な性質が普遍的な指数を決める。普遍性があるので、その現象を示すいちばん単純な系を調べれば、一般の場合がわかる。'],
        ['ある生態学者が、畑の甲虫の数が年ごとにはげしくゆれるのを見て、外からの複雑な原因がたくさん働いているにちがいないと結論する。ロバート・メイの1976年のメッセージにもとづくと、同僚は何を指摘すべき？',
          '増える率の高いロジスティック写像のような、ごく単純な決定論的なルールでも、はげしくくりかえさないゆれを生みうる。だから、はげしいデータだけでは複雑な原因の証明にならない',
          ['はげしいデータは、いつも測りまちがいの証明になる', '単純なルールは、落ちついた数しか生まない', '人が手を出さなければ、生きものの数は決してゆれない'],
          'メイは、単純な非線形のモデルを早くから教えるべきだと書いた。でたらめな外からのゆさぶりがなくても、不規則なふるまいが生まれうるからだ。これは外の原因が決して大事でないという意味ではない。生態学者は、どちらかを決めつけず、両方の説明をためすべきだということだ。']],
      f: { tm: 'Example: "I typed x next = r × x × (1 − x) into a spreadsheet with x = 0.2 and copied it down 60 rows. With r = 2.8 the column settled at 0.643. With r = 3.2 it alternated between about 0.80 and 0.51. With r = 3.5 it cycled through four values. With r = 3.9 I could find no repeat at all in 60 rows. Changing one number in the formula changed a calm population into chaos."',
        tmj: '例：「表計算に x 次 ＝ r × x ×（1 − x）を、x ＝ 0.2 で入れ、60行下までコピーした。r ＝ 2.8 では列は 0.643 に落ちついた。r ＝ 3.2 では約 0.80 と 0.51 をいったりきたりした。r ＝ 3.5 では4つの値をめぐった。r ＝ 3.9 では、60行の中にくりかえしがまったく見つからなかった。式の1つの数を変えただけで、おだやかな数がカオスに変わった。」',
        refs: ['R. M. May (1976), "Simple mathematical models with very complicated dynamics", Nature 261', 'M. J. Feigenbaum (1978), "Quantitative universality for a class of nonlinear transformations", Journal of Statistical Physics 19', 'A. Libchaber, C. Laroche and S. Fauve (1982), "Period doubling cascade in mercury, a quantitative measurement", Journal de Physique Lettres 43'] },
      ...RD(src('Mitchell J. Feigenbaum (1980), "Universal behavior in nonlinear systems", Los Alamos Science 1(1), pp. 4–27: the introduction through "period doubling ad infinitum", and the closing section on the onset of turbulence', 'ミッチェル・J・ファイゲンバウム「非線形な系の普遍的なふるまい」（1980年、ロスアラモス・サイエンス）序から「かぎりない周期倍分岐」まで、と最後の乱流の始まりの節（英語）', 'https://sgp.fas.org/othergov/doe/lanl/pubs/00818090.pdf', 60,
          'Why does Feigenbaum begin with a random number generator? How does period 2 arise from the fixed point? Where does the number 4.669 appear, and why does it matter for real fluids?',
          'ファイゲンバウムはなぜ乱数をつくる仕組みから始めるのか。不動点から周期2はどう生まれるか。4.669 という数はどこに出てきて、本物の流体にとってなぜ大事か。'),
        tb('c2', '4.4', 'The Logistic Equation', '4-4-the-logistic-equation', 35,
          'Read the explanation of carrying capacity and the logistic differential equation. How is the smooth logistic curve different from the year-by-year logistic map, which can become chaotic?',
          '環境収容力とロジスティック微分方程式の説明を読もう。なめらかなロジスティック曲線は、カオスになりうる1年ごとのロジスティック写像とどうちがうか。'),
        tb('bi', '45.3', 'Environmental Limits to Population Growth', '45-3-environmental-limits-to-population-growth', 12,
          'What is carrying capacity? Why do real populations, such as the yeast and seals in the examples, not follow the ideal curves exactly?',
          '環境収容力とは何か。例の酵母やアザラシのように、本物の生きものの数が理想の曲線にぴったり従わないのはなぜか。')),
      px: [['What does the logistic map do when r is below 3?', 'Settles to one steady value.', 'Calm.'],
        ['What is period doubling?', 'The repeating cycle doubles: 2, 4, 8, 16… on the way to chaos.', 'Cascade.'],
        ['Beyond about what value of r does chaos begin?', 'About 3.57.', 'Accumulation point.'],
        ['What is Feigenbaum’s constant?', 'About 4.669, the ratio by which gaps between doublings shrink.', 'Universal.'],
        ['What does x stand for in the logistic map?', 'Population as a share of the habitat’s maximum.', '0 to 1.'],
        ['What was May’s practical message?', 'Simple rules can produce wild behaviour, so wild data does not prove complicated causes.', '1976.']],
      pxj: [['r が3より小さいと、ロジスティック写像はどうなる？', '1つの決まった値に落ちつく。', 'おだやか。'],
        ['周期倍分岐とは？', 'くりかえしの周期が2、4、8、16…と倍になり、カオスへ向かうこと。', '連なり。'],
        ['r がほぼいくつをこえるとカオスが始まる？', '約3.57。', '集積点。'],
        ['ファイゲンバウム定数とは？', '倍分岐の間かくがせまくなる比、約4.669。', '普遍的。'],
        ['ロジスティック写像の x は何を表す？', 'すみかの最大にくらべた個体数の割合。', '0から1。'],
        ['メイの実用的なメッセージは？', '単純なルールがはげしいふるまいを生みうるので、はげしいデータは複雑な原因の証明にならない。', '1976年。']]
    },
    las350u8: {
      w: [null,
        'Each step of the Koch construction replaces every segment with four segments, each one third as long, so the total length is multiplied by 4/3. After n steps the perimeter is (4/3)^n times the original, which grows without limit, while the snowflake’s area stays finite.',
        'Lungs branch about 23 times, from the windpipe down to tiny air sacs. Repeated branching is an efficient way to pack a very large surface, roughly 70 square metres for gas exchange, into a small chest, and to reach every part of a volume with short paths.',
        null,
        'The fractal dimension measures how a shape’s measured size changes with scale. For the Koch curve each piece is made of 4 copies at 1/3 scale, so D = log 4 / log 3 ≈ 1.26, between a line (1) and a surface (2).'],
      wj: [null,
        'コッホの作り方では、1ステップごとに、どの線分も長さ3分の1の4本の線分におきかえるので、全長は4/3倍になる。n ステップ後の周の長さはもとの (4/3)^n 倍で、かぎりなく長くなるが、雪片の面積はかぎりがある。',
        '肺は気管から小さな肺胞まで、約23回枝分かれする。くりかえしの枝分かれは、ガスを交換するための約70平方メートルもの広い表面を小さな胸におさめ、体積のどこにでも短い道でとどくための効率のよいやり方。',
        null,
        'フラクタル次元は、はかった大きさが物差しの大きさでどう変わるかを表す。コッホ曲線では、どの部分も3分の1の大きさの4つのコピーでできているので、D ＝ log 4 / log 3 ≈ 1.26。線（1）と面（2）のあいだ。'],
      r: {
        0: ['Two neighbouring countries publish different lengths for the river that forms their border: 410 km and 560 km. Neither side made an arithmetic mistake. What is the most likely reason?',
          'They measured with different ruler (step) sizes; a winding line gets longer when measured with a smaller step, so the river has no single length',
          ['One country secretly moved the river', 'Rivers shrink in winter, so they measured in different seasons', 'One country used miles and forgot to convert'],
          'Richardson noticed exactly this with the Spain–Portugal border (987 km versus 1,214 km). Mandelbrot later explained it: for a rough, self-similar line, measured length keeps growing as the step shrinks, following a power law whose exponent gives the fractal dimension.'],
        3: ['A hiking app measures a mountain trail by GPS points taken every 2 metres and reports 9.4 km. A paper map that only marks every 100 metres shows 7.8 km. A hiker asks which is "correct". What is the best answer?',
          'Both are correct for their scale; a winding trail measured with a smaller step comes out longer, so a length is only meaningful together with the step size used',
          ['Only the paper map, because older methods are more reliable', 'Only the app, because a smaller step always gives the true length', 'Neither, because trails cannot be measured at all'],
          'This is Richardson’s effect: the measured length L grows as the step ε shrinks, roughly as L ∝ ε^(1−D), where D is the fractal dimension. For a smooth line D = 1 and the length stops changing; for a rough line it keeps growing as you look closer.']
      },
      rj: {
        0: ['となりあう2つの国が、国境になっている川の長さを、410キロと560キロと、ちがう数で発表している。どちらも計算はまちがえていない。いちばんありそうな理由は？',
          'ちがう大きさの物差し（きざみ）ではかった。曲がりくねった線は小さなきざみではかると長くなるので、川には1つの長さがない',
          ['片方の国がこっそり川を動かした', '川は冬にちぢむので、ちがう季節にはかった', '片方の国がマイルを使い、直しわすれた'],
          'リチャードソンは、スペインとポルトガルの国境（987キロと1214キロ）で、まさにこれに気づいた。のちにマンデルブロが説明した。でこぼこの、自己相似な線では、きざみを小さくするとはかった長さがのびつづけ、べき乗則に従う。その指数がフラクタル次元をあたえる。'],
        3: ['登山アプリが、2メートルごとの GPS の点で山道をはかり、9.4キロと出す。100メートルごとにしか印のない紙の地図は7.8キロ。登山者がどちらが「正しい」のか聞く。いちばんよい答えは？',
          'どちらもそのきざみでは正しい。曲がりくねった道は小さなきざみではかると長くなるので、長さは、使ったきざみといっしょでなければ意味がない',
          ['紙の地図だけ。古いやり方のほうが信頼できるから', 'アプリだけ。小さなきざみがいつも本当の長さだから', 'どちらでもない。道はそもそもはかれないから'],
          'これはリチャードソンの効果。はかった長さ L は、きざみ ε を小さくするとのび、おおよそ L ∝ ε^(1−D) となる。D はフラクタル次元。なめらかな線では D ＝ 1 で長さは変わらなくなるが、でこぼこの線では近くで見るほどのびつづける。']
      },
      x: [['According to Yann Demichel’s "Who invented von Koch’s snowflake curve?" (2023), where does the snowflake shape actually first appear in print?',
          'Not in von Koch’s 1904 or 1906 articles; the trail leads to Edward Kasner and James Newman’s popular book Mathematics and Imagination (1940)',
          ['In von Koch’s 1904 article, on the first page', 'In Mandelbrot’s 1967 paper on Britain’s coast', 'In an ancient Greek geometry book'],
          'Von Koch built his curve on one segment to show a continuous curve with no tangent anywhere. The closed snowflake, with its infinite perimeter around a finite area, became famous later; Demichel suggests it may even date back to Kasner’s teaching at Columbia, where students’ work was posted on a bulletin board.'],
        ['According to IBM’s history page "Fractal geometry", what problem was Mandelbrot asked to look at in 1961, and what did he find?',
          'Noise that disturbed data sent over telephone lines; he found that the errors came in clusters that looked similar at every time scale',
          ['A faulty assembly line for typewriters; he found one broken machine', 'Weather forecasts for IBM offices; he found the butterfly effect', 'The length of the Thames; he found it was exactly 346 km'],
          'The page describes how Mandelbrot, who spent 35 years at IBM, saw self-similar patterns in noise, coastlines and prices, coined the word "fractal" and argued that clouds are not spheres and mountains are not cones. Self-similarity at many scales is the common thread.']],
      xj: [['ヤン・ドゥミシェル「コッホの雪片曲線はだれが発明したか」（2023年）によると、雪片の形が本当に最初に印刷されたのはどこ？',
          'コッホの1904年や1906年の論文ではない。たどると、エドワード・カスナーとジェームズ・ニューマンの一般向けの本『数学と想像』（1940年）に行きつく',
          ['コッホの1904年の論文の1ページめ', 'イギリスの海岸についてのマンデルブロの1967年の論文', '古代ギリシャの幾何学の本'],
          'コッホは、どこにも接線のない連続な曲線を示すため、1本の線分の上に曲線をつくった。かぎりない周がかぎりある面積をかこむ、閉じた雪片が有名になったのはあとのことだ。ドゥミシェルは、それがコロンビア大学でのカスナーの授業、学生の作品を掲示板にはり出していたころにさかのぼるかもしれないと言う。'],
        ['IBM の歴史のページ「フラクタル幾何学」によると、1961年にマンデルブロはどんな問題を調べるようたのまれ、何を見つけた？',
          '電話線で送るデータをじゃまする雑音。誤りは、どの時間の長さで見ても似た、かたまりになってあらわれることを見つけた',
          ['タイプライターの組み立てラインの故障。こわれた1台を見つけた', 'IBM の事務所の天気予報。バタフライ効果を見つけた', 'テムズ川の長さ。ちょうど346キロだと見つけた'],
          'ページは、IBM に35年いたマンデルブロが、雑音・海岸線・価格に自己相似のパターンを見て、「フラクタル」ということばをつくり、雲は球ではなく山は円すいではないと論じたことをえがく。多くの大きさで自分に似ていることが、共通の糸だ。']],
      f: { tm: 'Example: "I measured the coast of a small island on an online map with a ruler tool. With 10 km steps I got 62 km, with 5 km steps 77 km, with 1 km steps 127 km. Plotting log(length) against log(step) gave a fairly straight line with slope about −0.31, so D ≈ 1.31. Then I drew three steps of the Koch curve on paper and checked that each step multiplied the length by 4/3."',
        tmj: '例：「オンライン地図の物差しの道具で、小さな島の海岸をはかった。10キロのきざみで62キロ、5キロで77キロ、1キロで127キロ。log（長さ）を log（きざみ）に対してグラフにすると、かたむき約 −0.31 のほぼまっすぐな線になったので、D ≈ 1.31。それから紙にコッホ曲線を3ステップかき、ステップごとに長さが4/3倍になることを確かめた。」',
        refs: ['B. B. Mandelbrot (1967), "How long is the coast of Britain? Statistical self-similarity and fractional dimension", Science 156', 'L. F. Richardson (1961), "The problem of contiguity: An appendix to Statistics of Deadly Quarrels", General Systems Yearbook 6', 'B. B. Mandelbrot (1982), The Fractal Geometry of Nature, W. H. Freeman', 'E. R. Weibel (1963), Morphometry of the Human Lung, Springer'] },
      ...RD(src('Yann Demichel (2023), "Who invented von Koch’s snowflake curve?" (arXiv:2308.15093)', 'ヤン・ドゥミシェル「コッホの雪片曲線はだれが発明したか」（2023年、arXiv）（英語）', AX + '2308.15093', 28,
          'What did von Koch actually construct, and why? Where did the snowflake first appear? Why does the snowflake have an infinite perimeter but a finite area?',
          'コッホが本当につくったものは何で、それはなぜか。雪片は最初どこにあらわれたか。雪片の周はかぎりないのに面積がかぎりあるのはなぜか。'),
        src('P. A. Morais, E. A. Oliveira, N. A. M. Araújo, H. J. Herrmann and J. S. Andrade Jr. (2011), "Fractality of eroded coastlines of correlated landscapes", Physical Review E 84 (arXiv version), introduction and conclusions', 'P・A・モライスほか「相関のある地形のけずられた海岸線のフラクタル性」（2011年、arXiv 版）はじめにとまとめ（英語）', AX + '1102.5615', 15,
          'Which other natural phenomena show scale invariance, according to the introduction? Why do the authors say a single fractal dimension for all coastlines cannot be expected?',
          'はじめにによると、ほかにどんな自然の現象が大きさによらないふるまいを示すか。すべての海岸線に1つのフラクタル次元を期待できないと著者たちが言うのはなぜか。'),
        src('IBM, "Fractal geometry" (IBM Heritage)', 'IBM「フラクタル幾何学」（IBM の歴史）（英語）', 'https://www.ibm.com/history/fractal-geometry', 8,
          'How did a problem with telephone noise lead Mandelbrot to fractals? Which examples from nature does the page give?',
          '電話の雑音の問題が、どのようにマンデルブロをフラクタルに導いたか。ページは自然のどんな例を挙げるか。'),
        tb('pc', '11.3', 'Geometric Sequences', '11-3-geometric-sequences', 30,
          'How do you find the nth term of a geometric sequence? Write the Koch perimeter after n steps as a geometric sequence with ratio 4/3.',
          '等比数列の第 n 項はどう求めるか。n ステップ後のコッホの周の長さを、公比4/3の等比数列として書こう。'),
        qp('pc', 11, 'pt', 'Do the practice-test items on geometric sequences and series, then compute the Koch perimeter after 10 steps for a side of 1 m.', '等比数列と級数のまとめのテストを解き、1辺1メートルのときの10ステップ後のコッホの周の長さを計算しよう。')),
      px: [['Why did Spain and Portugal give different border lengths?', 'They used different ruler sizes; a wiggly line gets longer with a smaller ruler.', 'Richardson.'],
        ['What happens to a coastline’s measured length with a smaller ruler?', 'It grows.', 'No single length.'],
        ['What does each Koch step do to the perimeter?', 'Multiplies it by 4/3.', 'Without limit.'],
        ['What is the Koch curve’s fractal dimension?', 'log 4 / log 3 ≈ 1.26.', 'Between 1 and 2.'],
        ['Why are lungs fractal?', 'Repeated branching packs a huge surface into a small space.', 'About 23 levels.'],
        ['Who coined the word "fractal"?', 'Benoit Mandelbrot.', 'IBM.']],
      pxj: [['スペインとポルトガルが国境の長さをちがえて出したのはなぜ？', 'ちがう物差しを使った。曲がった線は小さな物差しで長くなる。', 'リチャードソン。'],
        ['小さな物差しにすると、海岸線のはかった長さはどうなる？', 'のびる。', '1つの長さはない。'],
        ['コッホの1ステップは周の長さに何をする？', '4/3倍にする。', 'かぎりなく。'],
        ['コッホ曲線のフラクタル次元は？', 'log 4 / log 3 ≈ 1.26。', '1と2のあいだ。'],
        ['肺がフラクタルなのはなぜ？', 'くりかえしの枝分かれで、広い表面を小さな場所につめこめるから。', '約23段。'],
        ['「フラクタル」ということばをつくったのはだれ？', 'ブノワ・マンデルブロ。', 'IBM。']]
    },
    las350u9: {
      w: ['In Turing’s mechanism the inhibitor is made where the activator is high, but it diffuses faster, so it spreads beyond the activator’s peak and shuts down activation a little farther away. This local activation with long-range inhibition sets the spacing between spots or stripes.',
        'Kondo and Asai saw that as the young angelfish Pomacanthus grew, its stripes did not stretch. Instead, new stripes appeared in the gaps between old ones, keeping the spacing nearly constant, which is what a running reaction–diffusion pattern predicts and a pattern laid down once does not.',
        null,
        'The activator promotes its own production (autocatalysis) and also the production of the inhibitor. On its own it would spread everywhere; paired with a faster-spreading inhibitor, it can only win in patches.',
        'For decades no one could identify the actual chemicals or watch a pattern being formed, and the mathematics was hard for many biologists. Interest returned when computers could simulate the equations and when living examples, such as the angelfish, showed patterns changing as Turing predicted.'],
      wj: ['チューリングの仕組みでは、抑制因子は活性化因子の多い所でつくられるが、より速く広がるので、活性化因子の山の外まで行き、少しはなれた所で活性化を止める。この「近くで強め、遠くでおさえる」が、はん点やしまの間かくを決める。',
        '近藤と浅井は、若いタテジマキンチャクダイ（ポマカンサス）が育つとき、しまがのびないことを見た。かわりに古いしまのあいだに新しいしまがあらわれ、間かくがほぼ同じに保たれた。これは動きつづける反応拡散のパターンが予測することで、1度ぬられたパターンでは起きない。',
        null,
        '活性化因子は、自分自身をつくるのを進め（自己触媒）、抑制因子をつくるのも進める。それだけならどこにでも広がるが、より速く広がる抑制因子と組むと、まだらにしか勝てない。',
        '何十年も、だれも実際の化学物質を見つけられず、パターンができるところを見ることもできず、数学も多くの生物学者にはむずかしかった。コンピューターで式をシミュレーションでき、エンゼルフィッシュのような生きた例が、チューリングの予測どおりに変わるパターンを示したとき、関心がもどった。'],
      r: {
        2: ['A zoo guide says: "This animal has a spotted body and a striped tail. Next door is an animal with a striped body and a spotted tail." A visitor who has studied James Murray’s analysis of Turing patterns is suspicious. Which animal is the visitor likely to doubt?',
          'The one with a striped body and a spotted tail, because in a thin tail only stripes fit, so a striped body should not give way to spots on the tail',
          ['The one with a spotted body and a striped tail, because tails must match bodies', 'Neither, because tails and bodies follow different genes with no rules', 'Both, because no animal has a pattern on its tail'],
          'Murray’s reaction–diffusion models show that the geometry of the growing surface controls which patterns are possible: on a narrow cylinder like a thin tail, only stripes across it can form, while a wider body can hold spots. Cheetahs and genets fit the prediction of spotted bodies with striped (ringed) tails.']
      },
      rj: {
        2: ['動物園の案内係が言う。「この動物は体がはん点でしっぽがしまです。となりの動物は体がしまでしっぽがはん点です。」ジェームズ・マレーのチューリング・パターンの分析を学んだ客はあやしむ。客がうたがいそうなのはどちらの動物？',
          '体がしまでしっぽがはん点のほう。細いしっぽにはしましか入らないので、しまの体のしっぽがはん点になるはずはない',
          ['体がはん点でしっぽがしまのほう。しっぽは体と同じでなければならないから', 'どちらでもない。しっぽと体は別の遺伝子に従い、ルールはないから', 'どちらも。しっぽに模様のある動物はいないから'],
          'マレーの反応拡散のモデルは、育つ表面の形が、どんなパターンがありうるかを決めることを示す。細いしっぽのような細いつつの上では、横切るしましかできず、広い体ははん点をもてる。チーターやジェネットは、体がはん点でしっぽがしま（輪）という予測に合う。']
      },
      x: [['According to the abstract of Alan Turing’s "The chemical basis of morphogenesis" (1952), what is the central suggestion of the paper?',
          'That a system of chemical substances, called morphogens, reacting together and diffusing through a tissue, can account for the main phenomena of morphogenesis, even if it starts almost homogeneous',
          ['That genes directly paint every spot and stripe one by one', 'That patterns in animals are caused only by light from the sun', 'That embryos are too complex for any mathematical treatment'],
          'Turing writes that such a system "may later develop a pattern or structure due to an instability of the homogeneous equilibrium" triggered by random disturbances. He suggests applications to the tentacles of Hydra, whorled leaves, gastrulation and dappling, and even predicts that a digital computer could treat particular cases in detail.'],
        ['According to Nicolis and De Wit’s Scholarpedia article "Reaction-diffusion systems" (2007), how do activator–inhibitor models explain the emergence of patterns?',
          'As a compromise between a fast-diffusing inhibitor and a less mobile activator',
          ['As the result of a central organizer that sends out a map', 'As the result of diffusion alone, with no reactions', 'As a pattern that can only appear in living cells'],
          'The article presents reaction–diffusion equations in general and uses models such as the Brusselator to show sustained oscillations, Turing patterns and spatiotemporal chaos. The same mathematics applies to chemical reactors, ecology and biology, which is why Turing patterns now appear far beyond embryos.']],
      xj: [['アラン・チューリング「形態形成の化学的な基礎」（1952年）の要旨によると、論文の中心の考えは？',
          'モルフォゲンとよぶ化学物質の系が、たがいに反応しながら組織の中を広がることで、ほとんど一様な状態から始まっても、形態形成のおもな現象を説明できる',
          ['遺伝子が、はん点やしまを1つずつじかにぬる', '動物の模様は太陽の光だけで生まれる', '胚は複雑すぎて、どんな数学でもあつかえない'],
          'チューリングは、そうした系が「一様なつり合いの不安定さのため、あとでパターンや構造を生みうる」と書き、きっかけはでたらめなゆらぎだとする。ヒドラの触手、輪生の葉、原腸形成、まだら模様への応用を示し、デジタル・コンピューターなら個々の場合をくわしくあつかえるだろうとまで予想する。'],
        ['ニコリスとド・ヴィトのスカラーペディアの記事「反応拡散系」（2007年）によると、活性化因子と抑制因子のモデルは、パターンが生まれるのをどう説明する？',
          '速く広がる抑制因子と、あまり動かない活性化因子のあいだの「おりあい」として',
          ['地図を送り出す中央のまとめ役の結果として', '反応なしの、広がりだけの結果として', '生きた細胞の中にしかあらわれないパターンとして'],
          '記事は反応拡散の式を一般に示し、ブリュッセレーターなどのモデルで、続く振動、チューリング・パターン、時空のカオスを示す。同じ数学が化学の反応器・生態・生物にあてはまるので、チューリング・パターンはいまや胚をはるかにこえて見つかる。']],
      f: { tm: 'Example: "I looked at photos of a zebra, a cheetah, a leopard, a genet and a giraffe. The cheetah and the genet have spots on the body and rings on the tail; the zebra has stripes on both; I found no animal with a striped body and a spotted tail, as Murray predicted. Then I watched a free online reaction–diffusion simulator: changing only the ratio of the two diffusion speeds turned spots into stripes."',
        tmj: '例：「シマウマ、チーター、ヒョウ、ジェネット、キリンの写真を見た。チーターとジェネットは体がはん点でしっぽが輪。シマウマはどちらもしま。マレーの予測どおり、体がしまでしっぽがはん点の動物は見つからなかった。それから、無料のオンラインの反応拡散のシミュレーターを見た。2つの広がる速さの比を変えるだけで、はん点がしまに変わった。」',
        refs: ['S. Kondo and R. Asai (1995), "A reaction–diffusion wave on the skin of the marine angelfish Pomacanthus", Nature 376', 'J. D. Murray (1988), "How the leopard gets its spots", Scientific American 258(3)', 'A. Gierer and H. Meinhardt (1972), "A theory of biological pattern formation", Kybernetik 12', 'S. Kondo and T. Miura (2010), "Reaction-diffusion model as a framework for understanding biological pattern formation", Science 329'] },
      ...RD(src('A. M. Turing (1952), "The chemical basis of morphogenesis", Philosophical Transactions of the Royal Society B 237: the abstract and sections 1–5', 'A・M・チューリング「形態形成の化学的な基礎」（1952年）要旨と1〜5節（英語）', 'https://www.dna.caltech.edu/courses/cs191/paperscs191/turing.pdf', 50,
          'What are morphogens? How can a nearly homogeneous system become unstable and form a pattern? Which biological examples does Turing suggest, and what does he say about computers?',
          'モルフォゲンとは何か。ほとんど一様な系が、どうして不安定になってパターンをつくれるのか。チューリングはどんな生物の例を挙げ、コンピューターについて何と言うか。'),
        src('Grégoire Nicolis and Anne De Wit (2007), "Reaction-diffusion systems", Scholarpedia 2(9):1475', 'G・ニコリス、A・ド・ヴィト「反応拡散系」（2007年、スカラーペディア）（英語）', SP + 'Reaction-diffusion_systems', 20,
          'What two processes does a reaction–diffusion equation combine? What kinds of behaviour can such systems show? Where outside biology do they appear?',
          '反応拡散の式は、どの2つのプロセスを組みあわせるか。そうした系はどんなふるまいを示しうるか。生物の外では、どこにあらわれるか。'),
        tb('bi', '43.7', 'Organogenesis and Vertebrate Axis Formation', '43-7-organogenesis-and-vertebrate-axis-formation', 5,
          'How do signalling molecules such as growth factors decide which cells become skin and which become the neural plate? How is this related to Turing’s idea of morphogens?',
          '成長因子などの信号の分子は、どの細胞が皮ふになり、どの細胞が神経板になるかを、どう決めるか。それはチューリングのモルフォゲンの考えとどう関係するか。'),
        qp('bi', 43, 'rq', 'Answer the review questions, then explain in two sentences why a pattern that keeps forming as an animal grows differs from one painted once.', '復習の問いに答え、動物が育つあいだもでき続けるパターンが、1度ぬられたパターンとどうちがうかを2文で説明しよう。')),
      px: [['What does the activator do?', 'It makes more of itself and of the inhibitor.', 'Autocatalysis.'],
        ['What does the inhibitor do?', 'It blocks the activator and spreads faster, stopping it farther away.', 'Long range.'],
        ['What is a reaction–diffusion system?', 'Chemicals that react and spread, which can produce spots or stripes from an even start.', 'Turing 1952.'],
        ['What did Kondo and Asai see in angelfish?', 'New stripes appeared between old ones, keeping the spacing the same.', '1995.'],
        ['What does Murray’s analysis predict about tails?', 'A spotted animal can have a striped tail, but not the reverse.', 'Thin cylinder.'],
        ['Why was Turing’s idea ignored for decades?', 'No one could see it working or identify the chemicals.', 'Invisible.']],
      pxj: [['活性化因子は何をする？', '自分自身と抑制因子をつくるのを進める。', '自己触媒。'],
        ['抑制因子は何をする？', '活性化因子をおさえ、より速く広がって、遠くで止める。', '遠くまで。'],
        ['反応拡散系とは？', '反応しながら広がる化学物質。一様な始まりからはん点やしまを生みうる。', 'チューリング1952年。'],
        ['近藤と浅井はエンゼルフィッシュで何を見た？', '古いしまのあいだに新しいしまがあらわれ、間かくが同じに保たれた。', '1995年。'],
        ['マレーの分析は、しっぽについて何を予測する？', 'はん点の動物はしまのしっぽをもてるが、逆はない。', '細いつつ。'],
        ['チューリングの考えが何十年も無視されたのはなぜ？', 'だれも働くところを見られず、化学物質も見つけられなかったから。', '見えない。']]
    },
    las350u10: {
      w: [null,
        'A power law has the form y ∝ x^(−α). Multiplying x by any factor multiplies y by a fixed factor, wherever you start, so the curve looks the same at every scale. Newman explains that a power law is the only distribution with this property, which is why it is called scale-free.',
        'In 2009 Clauset, Shalizi and Newman tested 24 data sets that had been claimed to follow power laws. Using careful maximum-likelihood fitting and goodness-of-fit tests, they found 17 consistent with a power law and firmly ruled it out for 7; only the word frequencies earned the rating "good".',
        'In the Brown Corpus, a collection of about one million words of American English from 1961, "the" appears about 70,000 times, close to 7 percent of all words. "Of" and "and" follow at about 36,000 and 29,000 times, near the 1/2 and 1/3 that Zipf’s 1/rank pattern suggests.',
        'In some countries one capital city, such as Paris or Seoul, holds far more people than Zipf’s law predicts for rank 1, because political and economic power has been concentrated there for centuries. A law about rankings describes a typical pattern, not every case.'],
      wj: [null,
        'べき乗則は y ∝ x^(−α) の形をもつ。x を何倍かにすると、どこから始めても y は決まった倍になるので、曲線はどの大きさで見ても同じに見える。ニューマンは、この性質をもつ分布はべき乗則だけだと説明する。だから「スケールフリー」とよばれる。',
        '2009年、クローセット、シャリジ、ニューマンは、べき乗則に従うと言われてきた24のデータを調べた。ていねいな最尤法のあてはめと適合のテストを使い、17はべき乗則と矛盾しないが、7でははっきり否定されることを見つけた。「よい」の評価を得たのは、単語の頻度だけだった。',
        '1961年のアメリカ英語の約100万語を集めたブラウン・コーパスでは、the が約7万回、全体の約7%あらわれる。of と and は約3万6000回と2万9000回で、ジップの「1/順位」の形が示す1/2と1/3に近い。',
        'パリやソウルのように、ある国では1つの首都が、ジップの法則が1位に予測するよりずっと多くの人をかかえる。何百年も、政治と経済の力がそこに集まってきたからだ。順位についての法則は、典型のパターンをえがくもので、すべての場合をえがくのではない。'],
      r: {
        0: ['A Korean learner counts words in a large English news collection. The most common word appears 60,000 times. If the collection follows Zipf’s law closely, about how many times should the third most common word appear, and what should the learner conclude?',
          'About 20,000 times; a small set of very common words covers a large share of any text, so learning them first pays off quickly',
          ['About 60,000 times; the top three words are always equally common', 'About 180,000 times; lower ranks are more common', 'About 600 times; frequency falls by a factor of 100 at each rank'],
          'Under Zipf’s law frequency is roughly proportional to 1/rank, so rank 3 has about one third of rank 1. Newman shows the same straight line on log–log axes for the words of Moby Dick. The long tail means that rare words never run out, which is why reading widely still matters after the first few hundred words.']
      },
      rj: {
        0: ['韓国の学習者が、英語の大きなニュースの集まりの単語を数える。いちばん多い単語は6万回あらわれる。この集まりがジップの法則によく従うなら、3番めに多い単語はほぼ何回あらわれ、学習者は何を結論すべき？',
          '約2万回。ごく少数のよく使う単語が、どの文章でも大きな割合をしめるので、それを先に学ぶとすぐに役立つ',
          ['約6万回。上位3語はいつも同じくらい多い', '約18万回。順位が下のほうが多い', '約600回。順位が1つ下がるごとに100分の1になる'],
          'ジップの法則では、頻度はほぼ「1/順位」に比例するので、3位は1位の約3分の1。ニューマンは『白鯨』の単語でも、両対数のグラフで同じまっすぐな線を示す。長い尾があるので、めずらしい単語は決してつきない。だから最初の数百語のあとも、広く読むことが大事。']
      },
      x: [['According to M. E. J. Newman’s "Power laws, Pareto distributions and Zipf’s law" (2005), what happens when you plot the histogram of US city sizes with logarithmic horizontal and vertical axes?',
          'It follows quite closely a straight line, whose negative slope gives the exponent of the power law',
          ['It becomes a perfect bell-shaped curve centred on the average city', 'It turns into a circle', 'It shows that all cities are the same size'],
          'Newman notes that this observation seems first to have been made by Auerbach, although it is often attributed to Zipf. He then warns that simple histograms on log–log axes are noisy in the tail and recommends better methods, such as plotting the cumulative distribution.'],
        ['A journalist plots the follower counts of 500 accounts on log–log axes, sees a roughly straight line and writes that followers "obey a power law". According to Clauset, Shalizi and Newman (2009), what is the main problem with this reasoning?',
          'A roughly straight line on log–log axes, or a least-squares fit to it, is not enough; the power law must be fitted properly and tested against alternatives such as the log-normal',
          ['Log–log plots can never show power laws', 'Power laws only apply to words, never to people', 'Five hundred accounts is always far too many data points'],
          'The authors show that least-squares fitting can give substantially inaccurate estimates and no indication of whether a power law fits at all. Of 24 data sets, 7 were firmly ruled out, including earthquakes, wealth and forest fires, and many others were equally well described by other heavy-tailed distributions.']],
      xj: [['M・E・J・ニューマン「べき乗則、パレート分布、ジップの法則」（2005年）によると、アメリカの都市の大きさのヒストグラムを、横軸も縦軸も対数にしてかくと、どうなる？',
          'かなりまっすぐな線に近づき、そのマイナスのかたむきがべき乗則の指数をあたえる',
          ['平均の都市を中心にした完ぺきなつりがね形になる', '円になる', 'すべての都市が同じ大きさだとわかる'],
          'ニューマンは、この発見はジップのものとされることが多いが、最初はアウエルバッハによるようだと書く。そして、両対数の単純なヒストグラムは尾の部分でばらつきが大きいと注意し、累積分布をかくなど、よりよい方法をすすめる。'],
        ['ある記者が、500のアカウントのフォロワー数を両対数のグラフにかき、ほぼまっすぐな線を見て、フォロワーは「べき乗則に従う」と書く。クローセット、シャリジ、ニューマン（2009年）によると、この考え方のおもな問題は？',
          '両対数でほぼまっすぐな線や、それへの最小二乗のあてはめだけでは足りない。べき乗則をきちんとあてはめ、対数正規分布などの別の分布ともくらべてためす必要がある',
          ['両対数のグラフは決してべき乗則を示せない', 'べき乗則は単語にだけあてはまり、人には決してあてはまらない', '500のアカウントは、いつもデータが多すぎる'],
          '著者たちは、最小二乗のあてはめが大きくまちがった推定を出しうること、そしてべき乗則がそもそも合うかを何も示さないことを示す。24のデータのうち、地震・富・森林火災などの7つははっきり否定され、ほかの多くも、別の裾の重い分布で同じくらいよく説明できた。']],
      f: { tm: 'Example: "I copied 2,000 words of a news article into a free word counter. The top word was ‘the’ (132 times), then ‘to’ (61), ‘of’ (55), ‘and’ (49), ‘a’ (44). Rank 2 was close to half of rank 1, but ranks 3–5 were higher than 1/3, 1/4 and 1/5. On log–log axes the points from rank 1 to 50 were roughly straight with a slope of about −0.9. With only 2,000 words I could not test the tail; Clauset’s paper showed me why a straight-looking line is not proof."',
        tmj: '例：「ニュース記事の2000語を無料の単語カウンターにはりつけた。1位は the（132回）、次に to（61）、of（55）、and（49）、a（44）。2位は1位の半分に近かったが、3〜5位は1/3、1/4、1/5より多かった。両対数で1位から50位までの点は、かたむき約 −0.9 のほぼまっすぐな線だった。2000語だけでは尾をためせない。まっすぐに見える線が証明にならないわけを、クローセットの論文が教えてくれた。」',
        refs: ['G. K. Zipf (1949), Human Behavior and the Principle of Least Effort, Addison-Wesley', 'H. Kučera and W. N. Francis (1967), Computational Analysis of Present-Day American English, Brown University Press', 'X. Gabaix (1999), "Zipf’s law for cities: An explanation", Quarterly Journal of Economics 114'] },
      ...RD(src('M. E. J. Newman (2005), "Power laws, Pareto distributions and Zipf’s law", Contemporary Physics 46 (arXiv version), sections I, II and V', 'M・E・J・ニューマン「べき乗則、パレート分布、ジップの法則」（2005年、arXiv 版）1・2・5節（英語）', AX + 'cond-mat/0412004', 53,
          'Why do some quantities cluster around a typical value while others do not? How should a power law be plotted and measured? Which examples in Fig. 4 follow power laws, and which do not?',
          'ある量は典型の値のまわりに集まり、ほかの量はそうならないのはなぜか。べき乗則はどうかき、どうはかるべきか。図4の例のうち、どれがべき乗則に従い、どれが従わないか。'),
        src('A. Clauset, C. R. Shalizi and M. E. J. Newman (2009), "Power-law distributions in empirical data", SIAM Review 51 (arXiv version), sections 1, 6 and 7', 'A・クローセット、C・R・シャリジ、M・E・J・ニューマン「データの中のべき乗則」（2009年、arXiv 版）1・6・7節（英語）', AX + '0706.1062', 30,
          'Why is least-squares fitting on log–log axes unreliable? Which of the 24 data sets were consistent with a power law, and which were ruled out?',
          '両対数の最小二乗のあてはめが信頼できないのはなぜか。24のデータのうち、どれがべき乗則と矛盾せず、どれが否定されたか。'),
        tb('pc', '4.8', 'Fitting Exponential Models to Data', '4-8-fitting-exponential-models-to-data', 25,
          'Read the parts on scatter plots and logarithmic models. How does taking logarithms turn a curve into a straight line, and what can go wrong when you fit a model by eye?',
          '散布図と対数のモデルの部分を読もう。対数をとると曲線がどうまっすぐな線になるか。目でモデルをあてはめると、何がまちがいうるか。')),
      px: [['What does Zipf’s law say?', 'Word frequency is roughly proportional to 1 divided by rank.', 'Rank 2 ≈ half.'],
        ['How often does the third most common word appear?', 'About one third as often as the first.', '1/3.'],
        ['Why is a power law called scale-free?', 'The same ratio holds at every scale, so there is no typical size.', 'Same shape.'],
        ['How does a power law look on log–log axes?', 'Roughly a straight line with negative slope.', 'Slope = −α.'],
        ['What did Clauset and colleagues find in 2009?', '17 of 24 claimed power laws were consistent; 7 were ruled out.', 'Test it.'],
        ['Why don’t city sizes fit Zipf in some countries?', 'One dominant capital is much bigger than predicted.', 'Primacy.']],
      pxj: [['ジップの法則は何を言う？', '単語の頻度は、ほぼ「1/順位」に比例する。', '2位 ≈ 半分。'],
        ['3番めに多い単語はどれくらいあらわれる？', '1番めのほぼ3分の1。', '1/3。'],
        ['べき乗則がスケールフリーとよばれるのはなぜ？', 'どの大きさでも同じ比が成り立ち、典型の大きさがないから。', '同じ形。'],
        ['べき乗則は両対数のグラフでどう見える？', 'マイナスのかたむきのほぼまっすぐな線。', 'かたむき ＝ −α。'],
        ['クローセットらは2009年に何を見つけた？', 'べき乗則とされた24のうち17は矛盾せず、7は否定された。', 'ためそう。'],
        ['ある国で都市の大きさがジップに合わないのはなぜ？', '1つの大きな首都が予測よりずっと大きいから。', '首位都市。']]
    },
    las350u11: {
      w: ['In the sandpile model every grain follows the same rule. Whether a grain sets off a tiny slide or a giant avalanche depends on the state of the whole pile at that moment, which no one can read in full. So the grain that starts the giant avalanche is ordinary; the cause is spread across the pile.',
        'Self-organized criticality means that a slowly driven system with thresholds organizes itself, without anyone tuning it, to a critical state where events of all sizes occur and their sizes follow a power law. Ordinary critical points, by contrast, need fine tuning, such as a precise temperature.',
        'Gutenberg and Richter found that the number of earthquakes rises about tenfold for each step down in magnitude. Since magnitude is a logarithmic scale, this is a power law in disguise: many small quakes, fewer medium ones, rare great ones, with no typical size.',
        'In 1996 a team in Oslo, Frette and colleagues, dropped grains of rice slowly into a narrow gap between two glass plates. With elongated rice the avalanche sizes followed a power law, as self-organized criticality predicts; with rounder grains they did not, a reminder that real materials do not always behave like the model.',
        null],
      wj: ['砂山のモデルでは、どの粒も同じルールに従う。ある粒が小さなすべりを起こすか、巨大ななだれを起こすかは、そのときの砂山全体の状態によるが、それをすべて読める人はいない。だから巨大ななだれを始める粒はふつうの粒で、原因は砂山全体に広がっている。',
        '自己組織化臨界とは、ゆっくり動かされ、しきい値をもつ系が、だれも調整しないのに、あらゆる大きさの出来事が起き、その大きさがべき乗則に従う臨界の状態に、自分で落ちつくこと。ふつうの臨界点は、ぴったりの温度のような細かい調整が要る。',
        'グーテンベルクとリヒターは、マグニチュードが1下がるごとに地震の数が約10倍になることを見つけた。マグニチュードは対数の目もりなので、これは姿を変えたべき乗則だ。小さな地震は多く、中くらいは少なく、大地震はまれで、典型の大きさはない。',
        '1996年、オスロのフレッテらのチームは、2枚のガラス板のせまいすきまに米つぶをゆっくり落とした。細長い米では、なだれの大きさが自己組織化臨界の予測どおりべき乗則に従ったが、丸い粒では従わなかった。本物の材料がいつもモデルどおりにふるまうとはかぎらない、という注意だ。',
        null],
      r: {
        4: ['A forest manager has put out every small fire in a pine forest for 40 years and is proud that no fire has grown larger than one hectare. A visiting ecologist is worried. Based on this lecture, what is the main risk, and what should the manager consider?',
          'Fuel has been building up, so a future fire may become much larger; allowing or setting small controlled fires can keep the system from drifting toward giant events',
          ['There is no risk: a record of small fires proves the forest is safe', 'The risk is that the trees will stop growing because there is no smoke', 'The manager should put out fires even faster, which removes all risk'],
          'In Yellowstone, fires were suppressed for decades; in 1988 wind-driven fires crossed more than a million acres in and around the park, about 36 percent of the park itself, despite massive efforts. The National Park Service now aims to restore fire as a natural process where feasible. Suppressing small events can store up a large one.']
      },
      rj: {
        4: ['ある森の管理者が、40年間マツの森のすべての小さな火事を消してきて、1ヘクタールより大きくなった火事がないことをほこりにしている。訪れた生態学者は心配する。この講にもとづくと、おもなリスクは何で、管理者は何を考えるべき？',
          '燃えるものがたまってきているので、これからの火事はずっと大きくなりうる。小さな火事をみとめたり、計画して起こしたりすれば、系が巨大な出来事へずれていくのをふせげる',
          ['リスクはない。小さな火事の記録が、森が安全だと証明している', 'けむりがないので木がのびなくなるのがリスク', 'もっと速く火事を消すべきで、それですべてのリスクが消える'],
          'イエローストーンでは何十年も火事がおさえられた。1988年、風にあおられた火事は、大がかりな消火にもかかわらず、公園とそのまわりの100万エーカーより広い所を焼いた。公園そのものの約36%だ。国立公園局は今、できる所では火事を自然のプロセスとしてとりもどそうとしている。小さな出来事をおさえると、大きな出来事をためこみうる。']
      },
      x: [['According to Watkins, Pruessner, Chapman, Crosby and Jensen, "25 Years of Self-Organized Criticality: Concepts and Controversies" (2016), which popular claims about SOC have "long been known to be wrong"?',
          'That self-organized criticality is the primary or even the only cause of fractals in nature, and that power laws and fractals always require SOC as their mechanism',
          ['That the sandpile model was ever published', 'That avalanches can come in different sizes', 'That Bak, Tang and Wiesenfeld worked together'],
          'The authors note that many other mechanisms produce power laws, yet these broad claims were influential and creative, "a source of creative misunderstanding". They define the core of SOC more narrowly: slowly driven, interaction-dominated, thresholded systems that relax in bursts across many scales.'],
        ['A newspaper reports: "Scientists will soon predict the exact day of the next great earthquake by watching small tremors." Based on the sandpile model and the Gutenberg–Richter law, why should a reader be sceptical?',
          'In a self-organized critical system, small and great events come from the same process and a great event begins like a small one, so the statistics can be known while the exact timing cannot',
          ['Because small tremors never happen before large ones', 'Because earthquakes follow no pattern at all', 'Because magnitude cannot be measured'],
          'The Gutenberg–Richter law tells us how often earthquakes of each size occur over many years, which is useful for building codes and insurance. Watkins and colleagues stress that SOC is a theory of statistics: it explains the distribution of events, not the moment of the next one.']],
      xj: [['ワトキンス、プルースナー、チャップマン、クロスビー、ジェンセン「自己組織化臨界の25年：考えと論争」（2016年）によると、SOC についての広まった主張のうち、「ずっと前からまちがいとわかっている」のはどれ？',
          '自己組織化臨界が自然のフラクタルのおもな、またはただ1つの原因だという主張と、べき乗則やフラクタルにはいつも SOC の仕組みが要るという主張',
          ['砂山のモデルが発表されたこと', 'なだれにいろいろな大きさがありうること', 'バク、タン、ヴィーゼンフェルドがいっしょに研究したこと'],
          '著者たちは、ほかにも多くの仕組みがべき乗則を生むと指摘するが、こうした広い主張は影響力があり、新しい考えを生む「実りある誤解」でもあったと言う。彼らは SOC の核をもっとせまく定める。ゆっくり動かされ、やりとりが支配し、しきい値をもち、多くの大きさにわたってはじけるようにゆるむ系だ。'],
        ['新聞が「科学者は、小さなゆれを見ることで、次の大地震の正確な日をまもなく予測するだろう」と書く。砂山のモデルとグーテンベルク・リヒターの法則にもとづくと、読者はなぜうたがうべき？',
          '自己組織化臨界の系では、小さな出来事も大きな出来事も同じプロセスから生まれ、大きな出来事も小さな出来事のように始まる。だから統計はわかっても、正確なときはわからない',
          ['大きなゆれの前に、小さなゆれは決して起きないから', '地震にはまったくパターンがないから', 'マグニチュードははかれないから'],
          'グーテンベルク・リヒターの法則は、長い年月で、それぞれの大きさの地震がどれほど起きるかを教えてくれ、建物の基準や保険に役立つ。ワトキンスらは、SOC は統計の理論だと強調する。出来事の分布は説明するが、次の出来事のときは説明しない。']],
      f: { tm: 'Example: "I built a small sandpile on a tray by dropping sugar one spoonful at a time from the same height, 80 spoonfuls in all, and recorded how many grains slid off the tray edge after each spoonful (I used a cheap kitchen scale). Most spoonfuls caused nothing; a few caused small slides; spoonful 63 caused a slide that removed about a fifth of the pile. Spoonful 63 looked exactly like the others."',
        tmj: '例：「トレーの上に、同じ高さから砂糖をスプーン1ぱいずつ、全部で80ぱい落として小さな山をつくり、1ぱいごとにトレーのふちからこぼれた量を、安い台所のはかりで記録した。ほとんどは何も起こさず、いくつかは小さなすべりを起こし、63ぱいめは山の約5分の1が落ちるすべりを起こした。63ぱいめは、ほかとまったく同じに見えた。」',
        refs: ['P. Bak, C. Tang and K. Wiesenfeld (1987), "Self-organized criticality: An explanation of the 1/f noise", Physical Review Letters 59', 'V. Frette, K. Christensen, A. Malthe-Sørenssen, J. Feder, T. Jøssang and P. Meakin (1996), "Avalanche dynamics in a pile of rice", Nature 379', 'B. Gutenberg and C. F. Richter (1944), "Frequency of earthquakes in California", Bulletin of the Seismological Society of America 34', 'P. Bak (1996), How Nature Works: The Science of Self-Organized Criticality, Copernicus'] },
      ...RD(src('N. W. Watkins, G. Pruessner, S. C. Chapman, N. B. Crosby and H. J. Jensen (2016), "25 Years of Self-Organized Criticality: Concepts and Controversies", Space Science Reviews 198 (arXiv version), sections 1–3 and 6.1', 'N・W・ワトキンスほか「自己組織化臨界の25年：考えと論争」（2016年、arXiv 版）1〜3節と6.1節（英語）', AX + '1504.04991', 42,
          'What did Bak, Tang and Wiesenfeld claim? Why is multiscale avalanching a useful idea? Which broader claims about SOC turned out to be wrong, and how does the BTW sandpile model work?',
          'バク、タン、ヴィーゼンフェルドは何を主張したか。多くの大きさにわたるなだれは、なぜ役に立つ考えなのか。SOC についてのどの広い主張がまちがいだとわかったか。BTW の砂山のモデルはどう働くか。'),
        src('U.S. National Park Service, Yellowstone National Park, "Wildland Fire"', '米国立公園局イエローストーン国立公園「山火事」（英語）', 'https://www.nps.gov/yell/learn/nature/fire.htm', 12,
          'How did fire policy change after settlers arrived, and what does the park aim for now? What happened in 1988?',
          '入植者が来てから、火事への方針はどう変わり、公園はいま何をめざしているか。1988年に何が起きたか。'),
        tb('pc', '4.3', 'Logarithmic Functions', '4-3-logarithmic-functions', 20,
          'Read the opening example about the 2011 Japan and 2010 Haiti earthquakes and the part on converting between logarithmic and exponential form. Why is a magnitude 9 earthquake not just a little stronger than a magnitude 7?',
          '2011年の日本と2010年のハイチの地震のはじめの例と、対数の形と指数の形を直す部分を読もう。マグニチュード9の地震が、マグニチュード7より少し強いだけではないのはなぜか。'),
        qp('pc', 4, 're', 'Do four review exercises on logarithms, then compute how many times more energy a magnitude 8 earthquake releases than a magnitude 6.', '対数の復習問題を4つ解き、マグニチュード8の地震が6よりどれだけ多くのエネルギーを出すかを計算しよう（エネルギーは1増えるごとに約32倍）。')),
      px: [['What is self-organized criticality?', 'A system that drives itself to the edge of stability and then has events of all sizes.', 'No tuning.'],
        ['What is special about the grain that starts a giant avalanche?', 'Nothing; it is like every other grain.', 'Same process.'],
        ['What does the Gutenberg–Richter law say?', 'Each step down in magnitude brings about ten times more earthquakes.', 'Power law.'],
        ['How was the sandpile idea tested in 1996?', 'With real rice in a narrow gap between glass plates.', 'Oslo.'],
        ['What happened after decades of putting out every small fire?', 'Fuel built up and later fires grew larger.', 'Yellowstone 1988.'],
        ['What can SOC predict, and what not?', 'The statistics of event sizes, but not when the next big event happens.', 'Statistics.']],
      pxj: [['自己組織化臨界とは？', '自分で安定のぎりぎりまで行き、あらゆる大きさの出来事が起きる系。', '調整なし。'],
        ['巨大ななだれを始める粒の何が特別？', '何もない。ほかのどの粒とも同じ。', '同じプロセス。'],
        ['グーテンベルク・リヒターの法則は何を言う？', 'マグニチュードが1下がるごとに、地震の数は約10倍になる。', 'べき乗則。'],
        ['1996年、砂山の考えはどうためされた？', 'ガラス板のせまいすきまの本物の米で。', 'オスロ。'],
        ['何十年もすべての小さな火事を消すと、何が起きた？', '燃えるものがたまり、あとの火事が大きくなった。', 'イエローストーン1988年。'],
        ['SOC が予測できることとできないことは？', '出来事の大きさの統計はわかるが、次の大きな出来事のときはわからない。', '統計。']]
    },
    las350u12: {
      w: [null,
        'Barabási and Albert showed that two ingredients produce hubs: growth (the network keeps adding nodes) and preferential attachment (newcomers link more often to nodes that already have many links). The result is a power-law, scale-free distribution of links, as on the World Wide Web.',
        null,
        'In 2011 Backstrom and colleagues measured the whole Facebook graph, about 721 million active users and 69 billion friendships, and found an average distance of 4.74 links, that is, about 3.74 intermediaries. In 2016 Facebook reported about 3.6 intermediaries for a larger network.',
        'On 14 August 2003 several high-voltage lines in Ohio sagged into trees and tripped while an alarm system at the control centre had failed, so operators did not see the problem. The load shifted to other lines, which tripped in turn, and the cascade cut power to about 50 million people in the United States and Canada.'],
      wj: [null,
        'バラバシとアルバートは、2つの材料がハブを生むことを示した。成長（網は新しい点を足しつづける）と、優先的なつながり（新しく来た点は、すでに多くつながっている点とつながりやすい）。その結果、ワールド・ワイド・ウェブのように、つながりの数がべき乗則のスケールフリーな分布になる。',
        null,
        '2011年、バックストロムらはフェイスブックの網全体（約7億2100万人の利用者と690億の友だち関係）をはかり、平均の距離が4.74、つまり間に入る人が約3.74人であることを見つけた。2016年、フェイスブックは、より大きな網で間の人が約3.6人だと発表した。',
        '2003年8月14日、オハイオ州のいくつかの高圧線がたるんで木にふれ、止まった。制御センターの警報の仕組みはこわれていて、係の人は問題に気づかなかった。電気の流れはほかの線にうつり、それもつぎつぎ止まり、この連鎖でアメリカとカナダの約5000万人が停電した。'],
      r: {
        0: ['A university has 30 research groups, each working only with its own members, so ideas take many steps to travel between distant groups. The president wants faster exchange without breaking up the close-knit groups. Based on Watts and Strogatz, what is the cheapest effective change?',
          'Create a few random links between members of distant groups, such as a handful of cross-group projects; a few shortcuts shrink distances while groups stay close-knit',
          ['Dissolve all groups and assign everyone at random', 'Make every member link to every other member', 'Remove all links between groups to keep them focused'],
          'In the Watts–Strogatz model rewiring only a small fraction of links to random far-away nodes sharply reduces the average path length while the clustering coefficient stays high. That combination, local clustering plus short global paths, is what they called a small world.'],
        2: ['A country’s air network has a few huge hub airports and many small ones. A security planner asks which threat is more dangerous to the network as a whole: random closures of airports for bad weather, or deliberate disruption of the largest hubs. What does network science suggest?',
          'Deliberate disruption of the hubs: scale-free networks tolerate random failures well but fall apart when their most connected nodes are removed',
          ['Random closures, because they are more frequent', 'Both are equally dangerous, because all airports have the same number of links', 'Neither, because networks cannot be broken'],
          'Albert, Jeong and Barabási found that in a scale-free network the diameter stayed almost unchanged even when 5 percent of nodes failed at random, because most nodes have few links. When the most connected nodes were removed first, the diameter grew quickly and the network broke into pieces.']
      },
      rj: {
        0: ['ある大学に30の研究グループがあり、どのグループも自分のメンバーとだけ働くので、考えが遠いグループのあいだを伝わるのに何段もかかる。学長は、まとまったグループをこわさずに、交流を速めたい。ワッツとストロガッツにもとづくと、いちばん安くて効くのはどれ？',
          '遠いグループのメンバーのあいだに、いくつかの共同のプロジェクトのような、でたらめなつながりを少しつくる。少しの近道で距離はちぢみ、グループのまとまりは保たれる',
          ['グループをすべて解いて、全員をでたらめにわりふる', 'メンバー全員を、ほかの全員とつなげる', '集中できるよう、グループ間のつながりをすべてなくす'],
          'ワッツ・ストロガッツのモデルでは、つながりのごく一部を遠い点へつなぎかえるだけで、平均の道の長さが大きくちぢみ、まとまりの度合い（クラスター係数）は高いままだ。この「近くはまとまり、全体の道は短い」組みあわせを、彼らはスモールワールドとよんだ。'],
        2: ['ある国の空の網には、少しの巨大なハブ空港と多くの小さな空港がある。安全の担当者が、網全体にとってより危ないのはどちらか聞く。悪天候による空港のでたらめな閉鎖か、いちばん大きなハブへのわざとの妨害か。ネットワーク科学が示すのは？',
          'ハブへのわざとの妨害。スケールフリーな網はでたらめな故障にはつよいが、いちばんつながった点をとりのぞかれるとばらばらになる',
          ['でたらめな閉鎖。そのほうがよく起きるから', 'どちらも同じくらい危ない。どの空港もつながりの数が同じだから', 'どちらでもない。網はこわれないから'],
          'アルバート、ジョン、バラバシは、スケールフリーな網では、点の5%がでたらめにこわれても直径がほとんど変わらないことを見つけた。ほとんどの点はつながりが少ないからだ。いちばんつながった点から順にとりのぞくと、直径はすぐに大きくなり、網はばらばらになった。']
      },
      x: [['According to Mason Porter’s Scholarpedia article "Small-world network" (2012), how is a Watts–Strogatz network created, and which two quantities does it compare?',
          'Start from a ring lattice and rewire each edge with a small probability p to a randomly chosen node; compare the clustering coefficient and the mean shortest path length as p changes',
          ['Start from a random network and remove all short links; compare only the number of nodes', 'Give each node exactly one link; compare colours', 'Connect every node to every other node; compare nothing'],
          'Porter traces the idea back to Stanley Milgram’s letter-passing studies of the 1960s, defines the global clustering coefficient as three times the number of triangles divided by the number of connected triples, and shows that for a wide range of p the network is both highly clustered and has short paths.'],
        ['According to Barabási and Albert, "Emergence of scaling in random networks" (1999), why do existing random network models fail to explain the scale-free networks seen in reality?',
          'They do not include growth and preferential attachment, the two features that produce power-law degree distributions in real networks',
          ['They include too many hubs', 'They are too small to run on a computer', 'They assume that networks never have links'],
          'In the classic random graph every node has about the same number of links. Real networks, such as the World Wide Web, collaborations of actors and citations, keep growing, and newcomers prefer well-connected nodes. A model with just these two rules reproduces the observed scale-free distributions.']],
      xj: [['メイソン・ポーターのスカラーペディアの記事「スモールワールド・ネットワーク」（2012年）によると、ワッツ・ストロガッツの網はどうつくられ、どの2つの量をくらべる？',
          '輪のような格子から始め、どのつながりも小さな確率 p で、でたらめにえらんだ点へつなぎかえる。p を変えながら、クラスター係数と平均の最短の道の長さをくらべる',
          ['でたらめな網から始めて短いつながりをすべてとる。点の数だけをくらべる', 'どの点にもつながりをちょうど1つあたえる。色をくらべる', 'どの点もほかのすべての点とつなぐ。何もくらべない'],
          'ポーターはこの考えを、1960年代のスタンレー・ミルグラムの手紙をリレーする研究にさかのぼり、全体のクラスター係数を「三角形の数の3倍を、つながった3つ組の数でわったもの」と定義し、広い範囲の p で、網がまとまっていてしかも道が短いことを示す。'],
        ['バラバシとアルバート「でたらめな網の中のスケーリングの出現」（1999年）によると、それまでのでたらめな網のモデルが、現実に見られるスケールフリーな網を説明できないのはなぜ？',
          '本物の網でべき乗則のつながりの分布を生む2つの特徴、成長と優先的なつながりを入れていないから',
          ['ハブを入れすぎているから', 'コンピューターで動かすには小さすぎるから', '網にはつながりがないと考えているから'],
          '昔ながらのでたらめな網では、どの点もほぼ同じ数のつながりをもつ。ワールド・ワイド・ウェブ、俳優の共演、論文の引用のような本物の網は育ちつづけ、新しい点はよくつながった点をこのむ。この2つのルールだけのモデルが、見られるスケールフリーな分布を再現する。']],
      f: { tm: 'Example: "I drew my own network of 25 people: family, classmates, part-time job. Within each group almost everyone knew each other. Only three people linked the groups: my cousin, who works at the same café as me, and two classmates from my old school. Without those three, my family would be four or more steps from my coworkers; with them, two. The three bridges are my shortcuts, and if I lost them, my network would split into islands."',
        tmj: '例：「25人の自分の網をかいた。家族、クラスメート、アルバイト先。それぞれのグループの中では、ほとんど全員がたがいを知っていた。グループをつなぐのは3人だけだった。同じカフェで働くいとこと、前の学校の2人のクラスメート。この3人がいなければ、家族からバイト仲間まで4段以上、いれば2段。この3つの橋がわたしの近道で、失えば網は島に分かれてしまう。」',
        refs: ['D. J. Watts and S. H. Strogatz (1998), "Collective dynamics of ‘small-world’ networks", Nature 393', 'S. Milgram (1967), "The small world problem", Psychology Today 1', 'U.S.–Canada Power System Outage Task Force (2004), Final Report on the August 14, 2003 Blackout in the United States and Canada', 'A.-L. Barabási (2016), Network Science, Cambridge University Press (free online at networksciencebook.com)'] },
      ...RD(src('Mason A. Porter (2012), "Small-world network", Scholarpedia 7(2):1739', 'メイソン・A・ポーター「スモールワールド・ネットワーク」（2012年、スカラーペディア）（英語）', SP + 'Small-world_network', 35,
          'What did Milgram’s studies try to measure? How is a Watts–Strogatz network built? What is the clustering coefficient, and why does a small amount of rewiring change path length so much?',
          'ミルグラムの研究は何をはかろうとしたか。ワッツ・ストロガッツの網はどうつくるか。クラスター係数とは何で、少しのつなぎかえで道の長さがなぜ大きく変わるのか。'),
        src('Albert-László Barabási and Réka Albert (1999), "Emergence of scaling in random networks", Science 286 (arXiv version)', 'A-L・バラバシ、R・アルバート「でたらめな網の中のスケーリングの出現」（1999年、Science、arXiv 版）（英語）', AX + 'cond-mat/9910332', 27,
          'Which real networks did the authors examine? What are growth and preferential attachment? Why do these two rules produce a power law?',
          '著者たちはどんな本物の網を調べたか。成長と優先的なつながりとは何か。この2つのルールが、なぜべき乗則を生むのか。'),
        src('Réka Albert, Hawoong Jeong and Albert-László Barabási (2000), "Error and attack tolerance of complex networks", Nature 406 (arXiv version)', 'R・アルバート、H・ジョン、A-L・バラバシ「複雑な網の、故障と攻撃へのつよさ」（2000年、Nature、arXiv 版）（英語）', AX + 'cond-mat/0008064', 33,
          'How did the authors compare random failures and attacks? Why are scale-free networks robust to one and fragile to the other? What does this mean for the Internet?',
          '著者たちは、でたらめな故障と攻撃をどうくらべたか。スケールフリーな網が片方につよく、もう片方によわいのはなぜか。それはインターネットにとって何を意味するか。'),
        src('Lars Backstrom, Paolo Boldi, Marco Rosa, Johan Ugander and Sebastiano Vigna (2012), "Four degrees of separation" (arXiv version), abstract and introduction', 'L・バックストロムほか「4次の隔たり」（2012年、arXiv 版）要旨とはじめに（英語）', AX + '1111.4570', 10,
          'How large was the Facebook graph measured? What was the average distance, and how does it compare with Milgram’s "six degrees"?',
          'はかったフェイスブックの網はどれほど大きかったか。平均の距離はいくつで、ミルグラムの「6次」とくらべてどうか。'),
        tb('cm', '12.2', 'Graph Structures', '12-2-graph-structures', 25,
          'What are vertices, edges, degree, paths and connected graphs? Draw a small graph and find a vertex whose removal would disconnect it.',
          '頂点・辺・次数・道・連結なグラフとは何か。小さなグラフをかき、とりのぞくとグラフが切れてしまう頂点を見つけよう。')),
      px: [['How did Watts and Strogatz make a ring network small?', 'By rewiring a few links at random to faraway nodes.', 'Shortcuts.'],
        ['What is a small-world network?', 'Highly clustered locally, yet with short paths between any two nodes.', 'Cozy and small.'],
        ['Why do hubs form?', 'Growth plus preferential attachment: newcomers link to well-connected nodes.', 'Rich get richer.'],
        ['What are scale-free networks fragile to?', 'Targeted attacks on hubs.', 'Robust to random failure.'],
        ['What was Facebook’s average distance in 2011?', '4.74 links, about 3.74 intermediaries.', 'Four degrees.'],
        ['How did the 2003 blackout begin?', 'Overloaded lines touched trees while an alarm system had failed.', 'Cascade.']],
      pxj: [['ワッツとストロガッツは輪の網をどう小さくした？', 'いくつかのつながりを、でたらめに遠い点へつなぎかえて。', '近道。'],
        ['スモールワールド・ネットワークとは？', '近くはよくまとまり、それでもどの2点のあいだも道が短い網。', 'まとまって小さい。'],
        ['ハブはなぜできる？', '成長と優先的なつながり。新しい点はよくつながった点とつながる。', '富める者はさらに富む。'],
        ['スケールフリーな網は何によわい？', 'ハブをねらった攻撃。', 'でたらめな故障にはつよい。'],
        ['2011年のフェイスブックの平均の距離は？', '4.74、間の人は約3.74人。', '4次。'],
        ['2003年の大停電はどう始まった？', '負荷のかかった線が木にふれ、そのとき警報の仕組みがこわれていた。', '連鎖。']]
    },
    las350u13: {
      w: ['Kleiber measured resting energy use in animals of many sizes and found that it rises with body mass to the power of 3/4, not in simple proportion. West and Brown report that the same 3/4 slope appears over 27 orders of magnitude in mass, from the molecules of respiration and mitochondria through single cells to mammals, when the data are put on one log–log plot.',
        null,
        'Heart rate falls with mass to the power of minus 1/4. A mouse’s heart beats about 600 times a minute and an elephant’s about 30. On a log–log plot of many mammals the points fall close to a straight line with a slope near −1/4.',
        'Lifespan rises roughly with mass to the power of 1/4. Because heart rate falls as mass to the −1/4, the two quarter powers cancel, and West and Brown estimate that the number of heartbeats in a mammal’s lifetime is roughly the same across sizes, about 1.5 billion.',
        'In 1997 West, Brown and Enquist proposed that quarter powers come from fractal-like branching networks, such as blood vessels, that must reach every cell while wasting little energy. Others, such as Dodds, Rothman and Weitz, re-analysed the data and argued that 2/3 cannot be ruled out, so the explanation is still debated.'],
      wj: ['クライバーは、いろいろな大きさの動物が休んでいるときのエネルギーをはかり、それが体重にそのまま比例するのではなく、体重の3/4乗で上がることを見つけた。ウェストとブラウンは、データを1つの両対数のグラフにのせると、呼吸の分子やミトコンドリアから1つの細胞、哺乳類まで、体重の27けたにわたって同じ3/4の傾きが出ると報告している。',
        null,
        '心拍数は体重のマイナス1/4乗で下がる。ネズミの心臓は1分に約600回、ゾウは約30回打つ。たくさんの哺乳類を両対数のグラフにかくと、点は傾きが約−1/4の直線の近くにならぶ。',
        '寿命はおよそ体重の1/4乗でのびる。心拍数は体重の−1/4乗で下がるので、2つの1/4乗は打ち消しあい、ウェストとブラウンの見つもりでは、哺乳類の一生の心拍の数は、体の大きさによらずおよそ同じ、約15億回になる。',
        '1997年、ウェスト、ブラウン、エンクイストは、1/4乗は、血管のようなフラクタルに似た枝分かれの網から来ると提案した。網は、エネルギーのむだを少なくしながら、すべての細胞にとどかなければならない。ドッズ、ロスマン、ワイツのように、データを分析しなおし、2/3もまだ否定できないと言う人もいて、説明はいまも議論されている。'],
      r: {
        1: ['An animal shelter knows how much food a healthy 4 kg dog needs each day. A 64 kg dog arrives. Using Kleiber’s law as a first estimate, how much food should the shelter start with, and what should it do next?',
          'About 8 times as much as for the 4 kg dog, not 16 times, and then adjust by watching the dog’s weight over the following weeks',
          ['16 times as much, because food should match body weight exactly', 'The same amount, because all dogs use the same energy', 'About 2 times as much, and never change it afterwards'],
          'The large dog is 64 ÷ 4 = 16 times heavier. Kleiber’s law says energy use rises as mass to the 3/4, and 16 to the power of 3/4 is 8. Kleiber’s law is a trend across many animals, and single animals differ, so it gives a starting estimate. Watching the weight is the feedback that corrects it.'],
        },
      rj: {
        1: ['ある動物保護施設は、健康な4 kg の犬が1日に要るえさの量を知っている。そこへ64 kg の犬が来た。クライバーの法則を最初の見つもりに使うと、施設はどれだけのえさから始め、そのあと何をするべき？',
          '4 kg の犬の約8倍から始め（16倍ではない）、そのあと何週間か犬の体重を見て調整する',
          ['体重にぴったり合わせるべきなので、16倍', 'どの犬も同じエネルギーを使うので、同じ量', '約2倍にして、そのあとは決して変えない'],
          '大きな犬は 64 ÷ 4 = 16倍重い。クライバーの法則では、エネルギーの使用は体重の3/4乗で上がり、16の3/4乗は8。クライバーの法則は多くの動物にわたる傾向で、1頭1頭はちがうので、これは最初の見つもりにすぎない。体重を見ることが、それを直すフィードバックになる。'],
        },
      x: [['According to Dodds, Rothman and Weitz, "Re-examination of the 3/4-law of metabolism" (2001), what did their re-analysis of the classic data for mammals and birds find?',
          'Little evidence for rejecting an exponent of 2/3 in favour of 3/4, a possible rise in the exponent for larger mammals, and theories for 3/4 that rest on unconvincing assumptions',
          ['That the exponent is exactly 1 for all animals', 'That Kleiber never measured any animals', 'That metabolic rate does not depend on body mass at all'],
          'Simple reasoning about surface and volume suggests 2/3, so the authors treat 2/3 as the null hypothesis. They re-analyse the data sets of Kleiber, Brody and others and find that 2/3 is not rejected. The pattern itself is not in doubt: bigger animals use less energy per gram. What is debated is the exact exponent and its cause.'],
        ['A magazine headline says: "Every animal gets about a billion heartbeats, so if you slow your heart, you will live longer." Based on West and Brown and this lecture, what is the best response?',
          'The near-constant number of heartbeats is a rough pattern across species of different sizes, not a rule for one individual, and West and Brown say hearts are not the fundamental cause',
          ['The headline is right: each person has a fixed count of heartbeats', 'The pattern is false because elephants have faster hearts than mice', 'Heart rate has nothing to do with body size'],
          'West and Brown show that across mammals lifespan rises as mass to the 1/4 while heart rate falls as mass to the −1/4, so their product is roughly constant. They add that hearts are not fundamental; the deeper invariant lies in the molecular machinery of metabolism. The lecture also notes many exceptions, such as humans with modern medicine. A pattern across species says little about changing one body.']],
      xj: [['ドッズ、ロスマン、ワイツ「代謝の3/4法則を考えなおす」（2001年）によると、哺乳類と鳥の古典的なデータを分析しなおして、何がわかった？',
          '指数3/4をとって2/3をすてる証拠はほとんどなく、大きな哺乳類では指数が上がるかもしれず、3/4を説明する理論は説得力の弱い前提にたよっている',
          ['すべての動物で指数はちょうど1', 'クライバーは動物を1頭もはからなかった', '代謝の速さは体重とまったく関係ない'],
          '表面と体積についての単純な考えからは2/3が出るので、著者たちは2/3を帰無仮説としてあつかう。クライバーやブロディたちのデータを分析しなおすと、2/3は否定されなかった。パターンそのものはうたがわれていない。大きな動物ほど1グラムあたりのエネルギーは少ない。議論されているのは、正確な指数とその原因だ。'],
        ['ある雑誌の見出しが言う。「どの動物にも約10億回の心拍がある。だから心臓をゆっくりにすれば長生きできる」。ウェストとブラウンとこの講にもとづくと、いちばんよい答えは？',
          '心拍の数がほぼ一定なのは、大きさのちがう種をくらべたときのおおまかなパターンで、1人ひとりのルールではない。ウェストとブラウンも、心臓は根本の原因ではないと言う',
          ['見出しは正しい。どの人も心拍の数が決まっている', 'ゾウの心臓はネズミより速いので、パターンはまちがい', '心拍数は体の大きさと関係ない'],
          'ウェストとブラウンは、哺乳類をくらべると寿命は体重の1/4乗でのび、心拍数は−1/4乗で下がるので、その積はおよそ一定だと示す。ただし、心臓は根本ではなく、もっと深い一定のものは代謝の分子の仕組みにあるとつけくわえる。この講も、現代の医療を受けるヒトのように、例外が多いと言う。種をくらべたパターンは、1つの体を変えることについてはほとんど何も言わない。']],
      f: { tm: 'Example: "I counted my own resting pulse for 60 seconds on three mornings and got about 64 beats a minute. Then I counted my cat’s heartbeat by resting my hand on her chest while she slept and got about 150. I weigh about 60 kg and she weighs about 4 kg, so I am 15 times heavier. If heart rate falls as mass to the −1/4, my rate should be her rate divided by 15 to the 1/4, about 2, so she should have about 126. My count of 150 is in the same direction but not exact: a quarter-power law describes a trend across species, not one cat."',
        tmj: '例：「3日の朝、自分の休んでいるときの脈を60秒ずつ数えると、1分に約64回だった。つぎに、ねこがねているとき胸に手をあてて心拍を数えると、約150回だった。わたしは約60 kg、ねこは約4 kg なので、わたしは15倍重い。心拍数が体重の−1/4乗で下がるなら、わたしの心拍数はねこの心拍数を15の1/4乗、約2でわったものなので、ねこは約126回のはずだ。150回は同じ向きだがぴったりではない。1/4乗の法則は種をくらべた傾向で、1匹のねこではない。」',
        refs: ['M. Kleiber (1932), "Body size and metabolism", Hilgardia 6', 'G. B. West, J. H. Brown and B. J. Enquist (1997), "A general model for the origin of allometric scaling laws in biology", Science 276', 'K. Schmidt-Nielsen (1984), Scaling: Why Is Animal Size So Important?, Cambridge University Press', 'G. West (2017), Scale, Penguin Press'] },
      ...RD(src('G. B. West and J. H. Brown (2004), "Life’s universal scaling laws", Physics Today 57(9)', 'G・B・ウェスト、J・H・ブラウン「生命の普遍的なスケーリング則」（2004年、Physics Today、英語）', 'https://physicstoday.aip.org/features/lifes-universal-scaling-laws', 45,
          'Over how many orders of magnitude in mass does the 3/4 law hold? Which other quantities follow quarter powers? Why do West and Brown think branching networks explain them, and what is invariant across a lifetime?',
          '3/4の法則は、体重の何けたにわたって成りたつか。ほかにどの量が1/4乗に従うか。ウェストとブラウンは、なぜ枝分かれの網がそれを説明すると考えるか。一生を通して一定なものは何か。'),
        src('P. S. Dodds, D. H. Rothman and J. S. Weitz (2001), "Re-examination of the 3/4-law of metabolism", Journal of Theoretical Biology 209 (arXiv version), abstract, section I and the Discussion', 'P・S・ドッズ、D・H・ロスマン、J・S・ワイツ「代謝の3/4法則を考えなおす」（2001年、arXiv 版、英語）の要旨・第I節・考察', AX + 'physics/0007096', 25,
          'Why do the authors treat 2/3 as the null hypothesis? What do they find when they re-analyse the old data? What would it take to settle the question?',
          '著者たちはなぜ2/3を帰無仮説とするのか。古いデータを分析しなおすと何が見つかるか。問いに決着をつけるには何が要るか。'),
        tb('bi', '33.1', 'Animal Form and Function', '33-1-animal-form-and-function', 16,
          'Read the parts on the surface-to-volume ratio and on basal metabolic rate. Why does a smaller endotherm have a higher metabolic rate per gram than a larger one?',
          '表面積と体積の比と、基礎代謝の部分を読もう。小さな恒温動物は、なぜ大きな恒温動物より1グラムあたりの代謝が高いのか。'),
        qp('bi', 33, 'rq', 'Do five review questions on animal form, size and metabolism. Then compute how many times more energy a 10,000 kg animal uses at rest than a 10 kg animal, if energy rises as mass to the 3/4.', '動物の形・大きさ・代謝の復習問題を5つ解こう。つぎに、エネルギーが体重の3/4乗で上がるとき、10,000 kg の動物は10 kg の動物の何倍のエネルギーを休んでいるときに使うか計算しよう。')),
      px: [['What does Kleiber’s law say?', 'Resting energy use rises with body mass to the power of 3/4.', 'Not in proportion.'],
        ['How much more energy does a 16 times heavier animal use at rest?', 'About 8 times as much.', '16 to the 3/4.'],
        ['Why does a mouse’s heart beat fast?', 'Heart rate falls with mass to the power of −1/4, so small animals have fast hearts.', 'Quarter power.'],
        ['About how many heartbeats does a mammal get in a lifetime?', 'Roughly 1.5 billion, across sizes, as a rough pattern.', 'Powers cancel.'],
        ['What did West, Brown and Enquist propose in 1997?', 'Fractal-like branching supply networks cause the quarter powers.', 'Blood vessels.'],
        ['What did Dodds, Rothman and Weitz argue?', 'The data give little reason to reject 2/3 in favour of 3/4.', 'Still debated.']],
      pxj: [['クライバーの法則は何を言う？', '休んでいるときのエネルギーの使用は、体重の3/4乗で上がる。', '比例ではない。'],
        ['16倍重い動物は、休んでいるとき何倍のエネルギーを使う？', '約8倍。', '16の3/4乗。'],
        ['ネズミの心臓はなぜ速い？', '心拍数は体重の−1/4乗で下がるので、小さな動物の心臓は速い。', '1/4乗。'],
        ['哺乳類の一生の心拍はだいたい何回？', '大きさによらず、おおまかに約15億回。', '打ち消しあう。'],
        ['1997年にウェスト、ブラウン、エンクイストは何を提案した？', 'フラクタルに似た枝分かれの供給の網が1/4乗を生む。', '血管。'],
        ['ドッズ、ロスマン、ワイツは何を主張した？', 'データには、2/3をすてて3/4をとる理由がほとんどない。', 'いまも議論中。']]
    },
    las350u14: {
      w: ['A trophic cascade is a chain of effects that runs down a food web: a change at the top, such as the return of a predator, changes the numbers or behaviour of plant-eaters, and that in turn changes the plants. Biology 2e describes trophic levels from producers to top consumers, with energy lost as heat at each step.',
        null,
        'Meadows put "constants, parameters, numbers" such as subsidies, taxes and standards at the bottom of her list. She wrote that perhaps 99 percent of our attention goes to them, yet changing them rarely changes the behaviour of the system, except when a number pushes the system into a critical range that sets off one of the higher levers.',
        'The Yellowstone Wolf Project report says 14 wolves in 1995 and 17 in 1996 were captured in Canada, kept in acclimation pens for about ten weeks and then released. That makes 31. Smith and colleagues add that 10 more from northwest Montana were released in 1997, for 41 in Yellowstone in all.',
        null],
      wj: ['栄養カスケードとは、食物網を下っていく効果の連鎖だ。捕食者がもどるような上の変化が、植物を食べる動物の数やふるまいを変え、それがさらに植物を変える。『生物学』第2版は、生産者からいちばん上の消費者までの栄養段階を説明し、1段ごとにエネルギーが熱として失われると言う。',
        null,
        'メドウズは、補助金・税・基準のような「定数・パラメーター・数」をリストのいちばん下においた。わたしたちの注意の99パーセントほどはそこへ向かうが、それを変えても系のふるまいはめったに変わらない。ただし、数が系を臨界の範囲におしやり、もっと上のてこを動かすときは別だと書いた。',
        'イエローストーン・オオカミ計画の報告によると、1995年に14頭、1996年に17頭がカナダでつかまり、約10週間ならしの囲いにおかれてから放された。合わせて31頭だ。スミスらは、1997年にさらにモンタナ州北西部の10頭が放され、イエローストーンでは全部で41頭になったとつけくわえる。',
        null],
      r: {
        1: ['A regional council watches a popular video that says bringing back one predator restored a whole river system. A council member proposes releasing the same kind of predator into a local valley and promising voters that the streams will recover within five years. Based on the Yellowstone evidence, what is the best advice?',
          'The predator may have real effects, but other causes such as other predators, hunting, drought and long-changed streams also matter, so promise careful monitoring and adjustment, not a fixed result',
          ['Promise the result, because the video shows the outcome is certain', 'Do nothing, because predators never affect ecosystems', 'Release as many predators as possible so the effect comes faster'],
          'In Yellowstone, elk did decline after wolves returned, and Smith and colleagues describe a new era with more carnivores. But elk also fell because of bears, cougars, hunting and drought, and willows recovered in some places and hardly at all in others, partly because streams had cut deeper after beavers vanished. A complex system does not simply rewind, so a promise of a fixed outcome is not honest; a plan to watch and adjust is.'],
        4: ['A school wants fewer students to arrive late. The first idea is to raise the penalty from one detention to two. Based on Meadows and this course, which plan is most likely to help and to teach the school something?',
          'Run a small, reversible trial of a higher lever, such as showing each class its weekly on-time rate or moving the first bell, watch the feedback for a few weeks, and keep or drop it',
          ['Double the penalty for everyone at once and never review it', 'Wait until someone can predict exactly how many students will be late', 'Remove every buffer at the same time, such as the five-minute grace period'],
          'A penalty is a number, the weakest lever on Meadows’s list. Information flows and rules sit higher. The course’s practical lessons are to try small, reversible experiments, watch the feedback rather than only the intention, keep buffers, and expect patterns rather than exact predictions.']
        },
      rj: {
        1: ['ある地域の議会が、1種の捕食者をもどしたら川全体がよみがえったという人気の動画を見る。ある議員が、同じ種類の捕食者を地元の谷に放し、5年以内に川がよみがえると有権者に約束しようと提案する。イエローストーンの証拠にもとづくと、いちばんよい助言は？',
          '捕食者は本当に効果をもちうるが、ほかの捕食者・狩り・日照り・長年のうちに変わった川などのほかの原因も効く。だから決まった結果ではなく、ていねいな観察と調整を約束する',
          ['動画が結果は確かだと示しているので、結果を約束する', '捕食者は生態系に決して影響しないので、何もしない', '効果が早く出るように、できるだけ多くの捕食者を放す'],
          'イエローストーンでは、オオカミがもどったあとエルクはたしかに減り、スミスらは肉食動物の多い新しい時代だと書く。けれどもエルクは、クマ・ピューマ・狩り・日照りでも減り、ヤナギはある場所ではよみがえり、別の場所ではほとんどよみがえらなかった。ビーバーがいなくなったあと、川が深くけずれたことも理由の1つだ。複雑な系はかんたんに巻きもどらないので、決まった結果の約束は正直ではない。見て調整する計画のほうが正直だ。'],
        4: ['ある学校は、遅刻する生徒を減らしたい。最初の案は、罰を居残り1回から2回に上げることだ。メドウズとこの科目にもとづくと、いちばん役に立ち、学校が何かを学べる計画は？',
          '各クラスに毎週の時間どおりの割合を見せる、最初のチャイムをずらすなど、もっと上のてこを小さく、もどせる形でためし、何週間かフィードバックを見て、つづけるかやめるか決める',
          ['全員の罰を一度に2倍にして、見なおさない', 'だれかが遅刻する生徒の数をぴったり予測できるまで待つ', '5分のゆとりの時間のような、ゆとりをすべて同時になくす'],
          '罰は数で、メドウズのリストでいちばん弱いてこだ。情報の流れやルールはもっと上にある。この科目の実用的な教訓は、小さく、もどせる実験をし、意図だけでなくフィードバックを見て、ゆとりをのこし、ぴったりの予測ではなくパターンを期待することだ。']
        },
      x: [['According to Phillips and Smith, Yellowstone Wolf Project: Biennial Report 1995 and 1996 (1997), how many wolves were in Yellowstone at the end of 1995 and of 1996, and what did they mainly eat?',
          '21 wolves in three packs at the end of 1995 and 51 in nine packs at the end of 1996; they fed mainly on elk, with a pack killing an elk on average about every 1.1 to 5.0 days',
          ['3 wolves at the end of 1995 and 5 at the end of 1996, eating mostly bison', '310 wolves at the end of 1995 and 510 at the end of 1996, eating mostly cattle', 'No wolves survived the first winter'],
          'The report notes that wolves unexpectedly bred in the acclimation pens, so the population grew faster than the Environmental Impact Statement had expected. They also took moose, deer, a pronghorn and a mountain goat, tested bison without killing any, and killed fewer livestock than predicted. Human activity was the main cause of wolf deaths.'],
        ['In "Leverage Points: Places to Intervene in a System" (1999), which leverage point does Donella Meadows put at the very top, and how does she describe her own list at the end?',
          'The power to transcend paradigms; she calls the list tentative, says its order is "slithery", and warns that the higher the leverage point, the more the system resists changing it',
          ['Constants and numbers such as taxes; she says the list is final and exact', 'The size of buffers; she says the list was proved by computer', 'Material flows; she says only engineers can use the list'],
          'Meadows ranks twelve places to intervene, from numbers at the bottom to goals, paradigms and finally the power to transcend paradigms at the top. In "A Final Caution" she writes that there are exceptions to every item, and ends by saying that mastery has less to do with pushing leverage points than with "strategically, profoundly, madly letting go".'],
        ['A student keeps staying up too late on their phone. Their first fix is a number: a 30-minute app limit, which they keep overriding. Based on Meadows and this course, which next step is most promising?',
          'Change a higher lever for two weeks as a reversible trial, such as charging the phone outside the bedroom or keeping a simple sleep log to see the feedback, then keep or adjust it',
          ['Lower the limit to 10 minutes and override it again', 'Wait for a perfect prediction of tomorrow’s bedtime before trying anything', 'Remove all rest time during the day so they are too tired to use the phone'],
          'A time limit is a parameter, and the student’s own habit overrides it, which is what Meadows predicts for numbers. Moving the charger changes the structure and rules of the evening; a sleep log adds an information flow. Both are small, reversible experiments with feedback, the course’s practical lessons.']],
      xj: [['フィリップスとスミス『イエローストーン・オオカミ計画 1995年と1996年の報告』（1997年）によると、1995年末と1996年末にイエローストーンには何頭のオオカミがいて、おもに何を食べた？',
          '1995年末に3つの群れで21頭、1996年末に9つの群れで51頭。おもにエルクを食べ、1つの群れが平均で約1.1〜5.0日に1頭のエルクをしとめた',
          ['1995年末に3頭、1996年末に5頭で、おもにバイソンを食べた', '1995年末に310頭、1996年末に510頭で、おもに牛を食べた', '最初の冬を生きのびたオオカミはいなかった'],
          '報告によると、オオカミは思いがけずならしの囲いの中で子を生んだので、数は環境影響評価書の予想より速くふえた。ヘラジカ・シカ・プロングホーン1頭・シロイワヤギ1頭もとり、バイソンはためしたがしとめず、家畜の被害は予想より少なかった。オオカミの死のおもな原因は人間の活動だった。'],
        ['「レバレッジ・ポイント：系に手を入れる場所」（1999年）で、ドネラ・メドウズはどのてこをいちばん上におき、さいごに自分のリストをどう言う？',
          'パラダイムをこえる力。リストは仮のもので、順番は「つるつるすべる」と言い、てこが上にあるほど、系はそれを変えることにさからうと注意する',
          ['税のような定数と数。リストは最終で正確だと言う', 'ゆとりの大きさ。リストはコンピューターで証明されたと言う', 'ものの流れ。リストは技術者だけが使えると言う'],
          'メドウズは、手を入れる12の場所を、いちばん下の数から、目的、パラダイム、そしていちばん上のパラダイムをこえる力までならべる。「さいごの注意」で、どの項目にも例外があると書き、熟達とは、てこをおすことよりも、「戦略的に、深く、とことん手ばなす」ことに近いと結ぶ。'],
        ['ある学生は、スマホで夜おそくまで起きてしまう。最初の対策は数で、30分のアプリの制限だったが、何度も解除してしまう。メドウズとこの科目にもとづくと、いちばん見こみのある次の一歩は？',
          'もどせるためしとして2週間、もっと上のてこを変える。たとえば寝室の外でスマホを充電する、かんたんな睡眠の記録をつけてフィードバックを見る。そのあとつづけるか調整する',
          ['制限を10分に下げて、また解除する', '何かをためす前に、あすのねる時間のぴったりの予測を待つ', 'つかれてスマホを使えないように、昼の休みをすべてなくす'],
          '時間の制限はパラメーターで、本人の習慣がそれを解除してしまう。これはメドウズが数について予想するとおりだ。充電の場所を変えると、夜の構造とルールが変わる。睡眠の記録は情報の流れを足す。どちらも小さく、もどせる、フィードバックつきの実験で、この科目の実用的な教訓だ。']],
      f: { tm: 'Example: "My shared kitchen was always messy. Our first fix was a number: a fine of 1,000 won for each dirty dish left overnight. Nobody paid, and the dishes stayed. Then we tried a higher lever for two weeks as an experiment: a small whiteboard on the fridge where each person ticked their name after washing up, so everyone could see the pattern. In week one the sink was clear on four of seven mornings; in week two on six. The rule we never wrote down, that the last person to cook also cleans, appeared by itself. We kept the board and dropped the fine."',
        tmj: '例：「みんなで使う台所が、いつもちらかっていた。最初の対策は数だった。夜のあいだに残した汚れた皿1枚につき1,000ウォンの罰金だ。だれも払わず、皿もそのままだった。つぎに、実験として2週間、もっと上のてこをためした。冷蔵庫に小さなホワイトボードをはり、洗いものをした人が自分の名前にしるしをつけて、みんながパターンを見られるようにした。1週目は7日のうち4日の朝、流しがきれいだった。2週目は6日だった。書いていなかった『最後に料理した人が片づける』というルールが自然に生まれた。ボードはのこし、罰金はやめた。」',
        refs: ['W. J. Ripple and R. L. Beschta (2012), "Trophic cascades in Yellowstone: The first 15 years after wolf reintroduction", Biological Conservation 145', 'N. T. Hobbs, D. B. Johnston, K. N. Marshall, E. C. Wolf and D. J. Cooper (2024), "Does restoring apex predators to food webs restore ecosystems? Large carnivores in Yellowstone as a model system", Ecological Monographs 94', 'D. H. Meadows (2008), Thinking in Systems: A Primer, Chelsea Green', 'Sustainable Human (2014), "How Wolves Change Rivers", video narrated by George Monbiot'] },
      ...RD(src('D. H. Meadows (1999), "Leverage Points: Places to Intervene in a System", The Sustainability Institute (Donella Meadows Project archive)', 'D・H・メドウズ「レバレッジ・ポイント：系に手を入れる場所」（1999年、ドネラ・メドウズ・プロジェクトの記録、英語）', 'https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/', 60,
          'List the twelve places to intervene, from weakest to strongest. Why are numbers so weak, and when can they become strong? Why can a leverage point be pushed in the wrong direction? What does Meadows mean by the power to transcend paradigms?',
          '手を入れる12の場所を、弱いものから強いものへならべよう。数はなぜそれほど弱く、いつ強くなりうるか。てこはなぜまちがった向きにおされることがあるのか。メドウズの言う、パラダイムをこえる力とは何か。'),
        src('M. K. Phillips and D. W. Smith (1997), Yellowstone Wolf Project: Biennial Report 1995 and 1996, National Park Service, YCR-NR-97-4, Summary and Introduction', 'M・K・フィリップス、D・W・スミス『イエローストーン・オオカミ計画 1995年と1996年の報告』（1997年、米国立公園局、英語）の要約とはじめに', 'https://www.nps.gov/yell/learn/nature/upload/wolfreport_95-96_508.pdf', 20,
          'How were the wolves captured, moved and released? How fast did the population grow, and why faster than expected? What did the wolves eat, and what caused their deaths?',
          'オオカミはどうつかまえられ、運ばれ、放されたか。数はどれほど速くふえ、なぜ予想より速かったか。オオカミは何を食べ、何が死の原因だったか。'),
        src('D. W. Smith, D. R. Stahler, M. C. Metz and K. A. Cassidy (2016), "Wolf Restoration in Yellowstone: Reintroduction to Recovery", Yellowstone Science (National Park Service)', 'D・W・スミスほか「イエローストーンのオオカミの回復：再導入から回復へ」（2016年、米国立公園局、英語）', 'https://home.nps.gov/articles/wolf-restoration-in-yellowstone-reintroduction-to-recovery.htm', 20,
          'What are the two phases of wolf numbers in the park, and how do the authors explain them? What happened to the northern elk herd? Which other carnivores and diseases matter?',
          '公園のオオカミの数の2つの時期とは何で、著者たちはどう説明するか。北のエルクの群れに何が起きたか。ほかのどの肉食動物と病気が関係するか。'),
        tb('bi', '46.1', 'Ecology of Ecosystems', '46-1-ecology-of-ecosystems', 23,
          'What are food chains, food webs and trophic levels? Why does energy run out after a few trophic levels?',
          '食物連鎖・食物網・栄養段階とは何か。なぜ数段でエネルギーがつきてしまうのか。'),
        tb('bi', '45.6', 'Community Ecology', '45-6-community-ecology', 15,
          'Read the parts on predation and on keystone species. What happened when the sea star was removed from its community, and how is that like the wolves of Yellowstone?',
          '捕食とキーストーン種の部分を読もう。ヒトデを群集からとりのぞくと何が起きたか。それはイエローストーンのオオカミとどう似ているか。'),
        qp('bi', 46, 'rq', 'Do five review questions on ecosystems and food webs. Then draw a food web with wolves, elk, willows and beavers, and mark one link that is a direct effect and one that is an indirect effect.', '生態系と食物網の復習問題を5つ解こう。つぎに、オオカミ・エルク・ヤナギ・ビーバーの食物網をかき、直接の効果のつながりと、間接の効果のつながりに1つずつしるしをつけよう。')),
      px: [['What is a trophic cascade?', 'A chain of effects running down a food web from predators to plants.', 'Top to bottom.'],
        ['How many wolves were released in 1995 and 1996?', '31, captured in Canada.', '14 plus 17.'],
        ['How many wolves were in Yellowstone at the end of 1996?', '51, in nine packs.', 'Faster than expected.'],
        ['Why did willows not recover everywhere?', 'Other causes mattered, and streams had cut deeper after beavers vanished.', 'No simple rewind.'],
        ['Which lever does Meadows call the weakest?', 'Numbers, such as taxes, subsidies and standards.', 'Deck chairs.'],
        ['Which lever does Meadows put at the top?', 'The power to transcend paradigms.', 'Above the paradigm.']],
      pxj: [['栄養カスケードとは？', '捕食者から植物へ、食物網を下っていく効果の連鎖。', '上から下へ。'],
        ['1995年と1996年に何頭のオオカミが放された？', 'カナダでつかまえた31頭。', '14と17。'],
        ['1996年末にイエローストーンには何頭のオオカミがいた？', '9つの群れで51頭。', '予想より速い。'],
        ['ヤナギはなぜどこでもよみがえったわけではない？', 'ほかの原因もあり、ビーバーがいなくなって川が深くけずれていたから。', 'かんたんに巻きもどらない。'],
        ['メドウズがいちばん弱いと言うてこは？', '税・補助金・基準のような数。', 'デッキチェア。'],
        ['メドウズがいちばん上におくてこは？', 'パラダイムをこえる力。', 'パラダイムの上。']]
    },
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Use the logistic map and simple oscillator models to explain synchronization and chaos, and judge why some systems are predictable only as patterns', 'Analyze data and shapes from nature with logarithms and log–log plots, and test claims about fractals, Turing patterns, power laws and scaling', null],
    [null, 'ロジスティック写像と単純な振動のモデルを使って同期とカオスを説明し、なぜパターンとしてしか予測できない系があるのかを判断できる', '対数と両対数のグラフで自然のデータや形を分析し、フラクタル・チューリング・パターン・べき乗則・スケーリングについての主張をためせる', null]);
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las350', '2027-04', {
  "las350u6": {
    3: ["Lorenz’s weather model gave a totally different forecast after he rounded one number. What did this show?","Tiny changes in starting values can grow into huge differences",["His computer was broken and was giving random results","Rounding numbers always makes a forecast more accurate","Weather is easy to predict far into the future once we have enough data"],"This is sensitive dependence on initial conditions, later called the butterfly effect: a tiny rounding changed the forecast completely."]
  }
}, {
  "las350u6": {
    3: ["ローレンツの天気のモデルは、数を1つ丸めただけでまったくちがう予報になった。これは何を示した？","はじめのわずかなちがいが、のちに大きなちがいに育つ",["コンピューターがこわれて、でたらめな答えを出した","数を丸めると、予報はいつももっと正確になる","データが十分あれば、天気はずっと先まで、かんたんに予測できる"],"初期値へのするどい依存（のちのバタフライ効果）：わずかな丸めで、予報がすっかり変わった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las350', '2027-04', {
  "las350u1": { q: {
    2: "Nobody can ever study crowds, because they are completely random, so the police should simply say that no cause can be found and close the inquiry at once",
    4: "Birds simply stop flying and drop to the ground, so the falcon can no longer see any of them in the air"
  }, x: {
    0: "The animator draws every path by hand for each boid, so the flock can split around an obstacle only where the artist has decided it should split and join again",
    1: "In a computer only, because real birds were never filmed anywhere; the team concluded that each bird follows one single leader at the front of the flock, whatever the distance or the number of birds between them",
    2: "The fish will all stop moving and stay in one place, because moving toward the centre cancels out every other rule in the model"
  } },
  "las350u2": { q: {
    4: "A five-cell still block that never moves or changes at all over time"
  }, x: {
    0: "It always makes a perfect checkerboard after only a few steps, so the pattern quickly becomes simple and then repeats forever in exactly the same way, like every other rule",
    1: "That the glider gun was impossible after all, and that no pattern in the Game of Life could ever grow without limit, however it started"
  } },
  "las350u3": { q: {
    0: "The queen orders them to use it by sending signals from the nest to every worker",
    2: "The shop on the left always wins, because people prefer to turn left when they walk down a busy street",
    3: "It has no effect at all, because ants never leave the old paths they once used"
  }, x: {
    0: "A central computer tells each ant which city to visit next, and the ants simply follow the list in order until every city has been reached once and the tour is complete, with no pheromone used at all",
    1: "Evaporation makes the trucks drive faster through the city, because the roads become clearer and drier each day after it happens"
  } },
  "las350u4": { q: {
    0: "It ate the maze and left nothing behind at all",
    2: "The longest tube always wins and grows thicker, whatever amount of flow passes through it"
  }, x: {
    1: "The network forgets everything within one second, so it cannot store any memory at all of where the food was found, and it must search the whole area again from the very start each time it is hungry"
  } },
  "las350u5": { q: {
    1: "Ask people to walk faster, which always stops the sway, and keep the bridge open, since the movement is only a small problem for the visitors",
    2: "Coupling has no effect at all, so oscillators never lock together, whatever their number",
    3: "Random flashing that never settles into any shared rhythm over time",
    4: "The sound meter must be broken, because clapping together always makes a room louder, so the student should buy a new and better meter and measure everything again"
  }, x: {
    0: "A single pendulum swinging alone is the main example, and there is no unwanted example at all, because synchronization is always good and safe for everyone",
    1: "All experiments agree that the clocks always end in phase, and there is no puzzle left at all, because Huygens himself already saw exactly the same in-phase result every single time he tried, and modern labs simply repeat it"
  } },
  "las350u6": { q: {
    0: "The computer broke down and had to be repaired before it could be run again",
    1: "A messy room, or any situation where things are out of order and nobody follows any rules",
    2: "Assume rain is certain, because most runs agree, and harvest everything today without thinking about the other eleven runs or about the cost of acting too early in the season",
    4: "A random number that changes every time the system is run"
  }, x: {
    0: "Butterflies literally cause most tornadoes in Texas, so killing all the butterflies in Brazil would make the weather completely predictable for many years ahead, and forecasts would never be wrong again after that",
    1: "It should always give a single exact number for each day, so that people know exactly what will happen and do not need to think about any probabilities or ranges at all"
  } },
  "las350u7": { q: {
    1: "A clock that is built to run twice as fast as a normal clock does",
    2: "Both labs made exactly the same measurement error, because they bought all their equipment from the same company in the same year and used it the same way",
    3: "The growth rate of the population in each single year of the study"
  }, x: {
    0: "Each system has its own completely different ratio, so the number found in one fluid tells us nothing at all about any oscillator or any animal population, and every single system must be measured separately from the very start by experiment",
    1: "Simple rules can only produce steady populations, so the wild data must come from many complicated outside causes, such as weather and disease, exactly as the ecologist concluded in the first place"
  } },
  "las350u8": { q: {
    0: "One country secretly moved the river during the night to make its own share of the border longer than the other country's share, so the numbers do not match",
    1: "It stays exactly the same at every step, however many are taken",
    2: "Lungs grow randomly in each person, with no pattern or plan at all",
    3: "Neither, because trails cannot be measured at all, so the hiker should simply count the hours of walking instead of any distance shown on any map or on any device",
    4: "Exactly 1, the same as any straight line"
  }, x: {
    0: "In an ancient Greek geometry book written by Euclid, which already showed the snowflake shape about two thousand years before von Koch was born",
    1: "The length of the river Thames; he found that it was exactly 346 km long, however small or large the ruler used to measure it was, so lengths were fixed"
  } },
  "las350u9": { q: {
    0: "It makes more activator, so the spots grow larger and larger over time",
    1: "The stripes disappeared one by one as the fish grew larger and older",
    2: "Both of them, because no real animal has any pattern on its tail at all, so the visitor will doubt every single picture that is shown in the museum"
  }, x: {
    0: "That genes directly paint every spot and stripe one by one, so no chemical reaction or diffusion is needed to explain how any of the patterns form in a growing embryo or in an adult animal of any kind"
  } },
  "las350u10": { q: {
    0: "About 180,000 times, because lower ranks are more common than higher ones, so the learner should study the rarest words first of all",
    1: "It is free to use, so anyone may apply it without paying anything",
    4: "Cities in those countries have no sizes that can be counted"
  }, x: {
    1: "Log–log plots can never show power laws at all, so the follower should use an ordinary graph instead and look for a curve that bends sharply upward at the very end of the data set"
  } },
  "las350u11": { q: {
    1: "A pile that never changes in any way, however much sand is added to the top of it each day",
    4: "There is no risk at all: a record of only small fires proves the forest is safe, so the manager should keep putting out every fire as quickly as before, or even faster"
  }, x: {
    0: "That the sandpile model was ever published at all, since it was only described once in a conference talk and never written down in any journal, book or report by anyone",
    1: "Because magnitude cannot be measured at all, so no one can ever know how large any earthquake was, even long after it has happened and been recorded by many instruments all around the world."
  } },
  "las350u12": { q: {
    0: "Make every member link to every other member, so that everyone talks with everyone else each day and no group can stay apart from the others, whatever the cost in time",
    1: "A government assigns them to the most important places in the country",
    2: "Neither, because networks cannot be broken in any way at all, whatever happens to their small airports or to their largest and busiest hubs in the world",
    4: "A hub airport closed suddenly because of bad weather in the area that day"
  }, x: {
    0: "Give each node exactly one link and compare their colours, without changing any probability at all during the experiment, so the network never becomes a small world of any kind, however large it grows",
    1: "They include far too many hubs, so they predict many more large, well-connected nodes than real networks ever have in practice or in data"
  } },
  "las350u13": { q: {
    1: "The same amount as for the small dog, because all dogs use the same energy whatever their size, and never change it later on at all",
    2: "It depends only on the animal's color, not on its size or on the weight of its body",
    4: "Random chance, with no physical explanation or any mechanism of any kind"
  }, x: {
    0: "That Kleiber never measured any animals at all, and that all of his numbers were copied from an older book on plants and trees, so the classic data must be thrown away completely",
    1: "Heart rate has nothing to do with body size at all, so slowing your heart with medicine will certainly make you live much longer than other people, whatever animal you compare yourself with"
  } },
  "las350u14": { q: {
    1: "Do nothing, because predators never affect ecosystems in any way, so the valley's rivers will stay exactly as they are whatever the council decides to do, now or in five years' time or even much later",
    4: "Double the penalty for everyone at once and never review it, since stronger punishment always works better than any other change in the system, and watching the results is a waste of time"
  }, x: {
    0: "No wolves survived the first winter in the park, so the project was stopped in 1996 and no more wolves were ever brought into Yellowstone after that, from Canada or anywhere else",
    1: "Material flows at the very top; she says that only engineers can use the list, and that its order is fixed and must never be changed by anyone who uses it, whatever the system may be",
    2: "Lower the limit to 10 minutes and override it again whenever needed, since a stricter number will surely work better than the old one did, without changing anything else at all in the room"
  } }
}, {
  "las350u1": { q: {
    2: "いちばん前に立っていた人。どのパターンにもかならず1人のリーダーがいて、その人の動きを見ればなだれの原因がすべてわかるから",
    4: "群れの先頭のリーダーが、まわりの全員に合図を出して曲がる向きを教えるから"
  }, x: {
    0: "群れの先頭にいるリーダーのボイドが、障害物を見つけるたびに、ほかの全員に向かって、分かれよ、また集まれと大きな声で命じるから",
    1: "実験室の大きな風洞の中で、つかまえた鳥を使って撮影した。どの鳥も、まわりの数や距離とは関係なく、群れのいちばん前にいる1羽のリーダーにだけ従って飛ぶ",
    2: "魚がみんな止まってしまう。中心に寄るルールが強すぎて、ほかのどのルールも働かなくなるから"
  } },
  "las350u2": { q: {
    2: "1つの式を使えば、何ステップ先でもたった数秒で必ず計算できるので、紙とえんぴつだけで答えを出せばよい"
  }, x: {
    0: "何ステップかたつと、いつも完ぺきな白と黒の市松模様になり、そのあとは同じ形をずっとくりかえすだけになる",
    1: "グライダー銃は本当はありえず、ライフゲームのどのパターンも、どう始めても限りなく育つことは決してないと証明した"
  } },
  "las350u3": { q: {
    0: "巣の中の女王が、合図を出して、短い道を使うようにすべてのアリに命令するから",
    2: "いつも左の店が勝つ。人は道を歩くとき左にまがるのを好むので、はじめから決まっている",
    3: "何の効果もない。アリは一度使った道を決してはなれず、においも関係ないから"
  }, x: {
    0: "1匹のかしこいアリが、ありうる道をすべて1つずつ順番に計算して、その中から最短の道をえらぶ。ほかのアリはその道をそのまま通るだけで、フェロモンも蒸発もまったく使わないし、道もよくならない",
    1: "蒸発するとトラックが町の中を速く走れるようになり、ごみを集める時間がそのぶん短くなって、お金も節約できるから"
  } },
  "las350u4": { q: {
    0: "迷路のかべをすべて食べてしまった",
    4: "切符の値段と、駅の数と、それぞれの駅の大きさ"
  }, x: {
    1: "網は1秒ですべて忘れてしまうので、食べ物がどこにあったかの記憶はまったく残らず、おなかがすくたびに、毎回はじめから広い場所を全部さがしなおさなければならない"
  } },
  "las350u5": { q: {
    1: "何もしない。歩く人の重さで橋が動くはずはないので、ゆれは強い風のせいで、風がやめばそのうち自然に止まるから、橋はそのまま開けておいて、歩く人に注意だけすればよい",
    2: "同期にはかならず指揮者が必要で、だれかが合図しないとそろわない",
    3: "ばらばらで、いつまでたってもそろうことのない、でたらめな光の点めつ",
    4: "人々は手拍子をすっかりやめてしまうので、部屋は静かになる。そろうと、たたくのがとてもつかれて、手もいたくなり、続けられないから"
  }, x: {
    0: "1つだけでふれるふり子がおもな例で、望まれない例はまったくない。同期はいつもよいもので、だれも困らないから",
    1: "すべての実験が、時計はいつも同位相になると一致していて、なぞはもう何も残っていない。ホイヘンスも毎回同じ同位相の結果を見ていて、今の実験はそれをくりかえしているだけだから"
  } },
  "las350u6": { q: {
    0: "何も変わらず、前とまったく同じ天気のパターンがそのまま出てきた",
    1: "散らかった部屋のように、ルールが何もなく、すべてがめちゃくちゃなこと",
    2: "無視する。1日より先の予報はまったく役に立たないので、51本の予報は見ずに、自分の長年の感じと空のようすだけで決めればよい",
    4: "天気をはかるために山の上に建てた、気象観測所"
  }, x: {
    0: "天気はまったくでたらめで、物理の法則は何も働いていないので、どんなに大きなコンピューターで計算しても、明日の天気さえ予測することはできず、予報はすべてあてずっぽうだ",
    1: "いつも1つの正確な数を出して、人が確率や結果の幅のことを何も考えなくてよいようにすること。51本の計算がちがえば、いちばん多い答えだけを見せる"
  } },
  "las350u7": { q: {
    1: "ふつうの時計より2倍速く進むように、わざと作られた時計のこと",
    3: "何年たったかをあらわす、ふつうの年の数のこと"
  }, x: {
    0: "どの系もまったくちがう自分だけの比をもつので、1つの流体で見つけた数は、ほかの振動子や生きものの数については何も教えてくれず、1つずつ実験ではかりなおすしかないという意味",
    1: "単純なルールは、落ちついた数か、きれいにくりかえす数しか決して生まないので、はげしいゆれは天気や病気や食べ物などの、外からの複雑な原因がたくさん働いているせいだと考えてよい"
  } },
  "las350u8": { q: {
    0: "片方の国がこっそり夜のうちに川の流れを動かして、自分の側の国境を長くしたから。だから2つの国の数がちがってしまっている",
    1: "どのステップでもまったく同じまま",
    2: "肺を重くして、体を安定させるためのしくみだから。重いほうが転びにくい",
    3: "どちらでもない。山道はそもそもはかれないので、地図や機械が出すきょりではなく、歩いてかかった時間だけで考えるべきだと答える。きょりの数はどれも意味がない",
    4: "ちょうど1で、直線と同じ"
  }, x: {
    0: "ユークリッドの書いた古代ギリシャの幾何学の本。コッホより二千年も前に、雪片の形がもうそこに印刷されていて、コッホはそれをそのまま自分の論文に写しただけだった",
    1: "テムズ川の長さ。どんな大きさの物差しでどうはかっても、川の長さはいつもちょうど346キロになると見つけ、長さは1つに決まると示した"
  } },
  "las350u9": { q: {
    0: "しまの模様を、体の表面に直接ひとつずつ、順番に描いていくこと",
    1: "魚が大きくなるにつれて、しまが1本ずつ消えていき、さいごはなくなった",
    4: "その考えが国の秘密にされていて、だれも読めなかったから"
  }, x: {
    0: "動物の模様は太陽の光だけで生まれ、化学物質の反応や組織の中での広がりは、体の形や模様ができることとはまったく関係がない、ということ。遺伝子も関係しない"
  } },
  "las350u10": { q: {
    0: "約18万回。順位が下のほうが多くあらわれるので、学習者はいちばんめずらしい単語から先に学ぶべきだと言える",
    1: "その大きさを、どんな物差しでもはかることができないからだ",
    4: "その国々の都市には、はかれる大きさがまったくないから"
  }, x: {
    0: "きれいな丸い円の形になり、その円の大きさが、国の都市の数をそのままあたえることになる",
    1: "両対数のグラフは決してべき乗則を示せないので、ふつうのグラフにかきなおして、さいごに大きく上に曲がるかどうかを見れば、それだけで十分だと言える。ほかの分布とくらべる必要はない"
  } },
  "las350u11": { q: {
    1: "どれだけ上から砂を足しても、決して形が変わらず、くずれもしない山のこと",
    2: "すべての地震は同じ大きさで、毎年の地震の数もいつもまったく同じ",
    4: "けむりがないので木がのびなくなるのがリスク。管理者は、火事を今よりもっと早く消し、小さな火事も一つも起こさないようにすることを、まず何よりも先に考えるべきだと言える"
  }, x: {
    0: "砂山のモデルが雑誌に発表されたという主張。本当は学会の講演で一度話されただけで、どの雑誌にも本にも報告書にもまったく書かれておらず、だれも読めない",
    1: "マグニチュードはそもそもはかれないので、地震が起きてずっとあとでも、世界中の多くの機械で記録しても、その大きさはだれにもまったくわからないから。だから予測もできない"
  } },
  "las350u12": { q: {
    0: "メンバー全員を、ほかの全員と毎日つなげる。そうすれば、どのグループもほかからはなれていられなくなり、時間やお金がかかっても、交流はいちばん速くなる。まとまりはなくなってもよい",
    1: "政府がどこをハブにするかを決めて、つながりを上から順にわりあてるから",
    2: "どちらでもない。網はどの点をとりのぞかれても、でたらめでもわざとでも、全体がこわれることは決してないから、心配しなくてよい",
    4: "大きなハブ空港が、ひどい悪天候のために急に閉じてしまったこと"
  }, x: {
    0: "どの点もほかのすべての点と最初からつなぐ。何もくらべず、つなぎかえもせず、確率も使わないので、クラスターの係数も道の長さもまったくはからないし、ちがいも見ない",
    1: "ハブを入れすぎているので、本物の網よりも、大きくよくつながった点がずっと多くなりすぎてしまうから"
  } },
  "las350u13": { q: {
    1: "約2倍のえさから始めて、そのあとは体重を見ずに、決してえさの量を変えないようにすること。",
    2: "体の大きさとはまったく関係なく、毛の色だけで決まっているということ"
  }, x: {
    0: "すべての動物で指数はちょうど1で、体の大きさと代謝はまっすぐ比例すると確かめられ、2/3も3/4もどちらもまちがいだとはっきりわかった。鳥も同じだった",
    1: "心拍数は体の大きさとまったく関係ないので、薬で心臓をゆっくりにすれば、だれでもかならず長生きできる。動物でも人でも、同じルールが1人ずつにそのまま当てはまるから"
  } },
  "las350u14": { q: {
    0: "国立公園の中にある、大きな滝のこと",
    1: "捕食者は生態系に決して影響しないので、何もしない。川がよみがえることは、どんな手を打っても、5年たっても10年たっても、まったく起こらないから、約束もしないほうがよい",
    4: "全員の罰を一度に2倍にして、そのあとは見なおさない。罰は強くするほどいつもよく効くので、結果を見てたしかめるのは、先生にとっても生徒にとっても、ただの時間のむだだからだ"
  }, x: {
    0: "最初の冬を生きのびたオオカミは1頭もいなかったので、計画は1996年に止められ、そのあと公園にオオカミが運ばれることは、カナダからもどこからも二度となかった",
    1: "ものの流れをいちばん上におく。リストは技術者だけが使えると言い、順番はかたく決まっていて、どんな系でも、だれも変えてはならないと言う。",
    2: "制限を10分に下げて、また解除する。数をもっときびしくすれば、ほかは何も変えなくても、前よりかならずよく効くはずなので、睡眠の記録をつける必要も、ためす必要もまったくない"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las350', '2027-04', {
  "las350u1": {"now":["A crowd at a concert moves in waves without anyone directing it.","Complex systems produce order from simple local rules with no leader. Crowds, markets and flocks still show this."],"nowj":["コンサートの群衆が、だれも指示しないのに波のように動く。","複雑系は、リーダーなしで簡単な局所の決まりから秩序を生む。群衆、市場、群れは今も、これを示す。"]},
  "las350u2": {"now":["A simple game with few rules produces endlessly varied play.","Conway's Game of Life creates complex patterns from three rules. Simple rules still generate complexity."],"nowj":["決まりの少ない簡単なゲームが、限りなく多様な遊びを生む。","コンウェイのライフゲームは、3つの決まりから複雑な模様を作る。簡単な決まりは今も、複雑さを生む。"]},
  "las350u3": {"now":["Delivery apps find efficient routes using algorithms inspired by ants.","Ants find shortcuts through pheromone trails with no plan. Ant colony algorithms still solve routing problems."],"nowj":["配達アプリが、アリに学んだアルゴリズムで効率のよいルートを見つける。","アリは計画なしに、フェロモンの道で近道を見つける。アリのアルゴリズムは今も、経路の問題を解く。"]},
  "las350u4": {"now":["Engineers study natural networks to design efficient transit systems.","A slime mold recreated a Tokyo-area rail network without a brain. Nature still offers design ideas."],"nowj":["技術者が、効率のよい交通網を設計するため自然のネットワークを調べる。","粘菌は、脳なしで東京周辺の鉄道網を再現した。自然は今も、設計のアイデアを与える。"]},
  "las350u5": {"now":["Fireflies flash together, and an audience falls into clapping in unison.","Huygens saw pendulum clocks synchronize. Synchronization still appears in hearts, power grids and crowds."],"nowj":["ホタルがいっせいに光り、観客の拍手がそろう。","ホイヘンスは、振り子時計がそろうのを見た。同期は今も、心臓、電力網、群衆に現れる。"]},
  "las350u6": {"now":["Weather forecasts become unreliable beyond about ten days.","Lorenz found tiny changes in starting data change outcomes completely. Chaos still limits long-range prediction."],"nowj":["天気予報が、10日ほど先から当てにならなくなる。","ローレンツは、最初のデータの小さな変化が結果を完全に変えると見つけた。カオスは今も、長期の予測を限る。"]},
  "las350u7": {"now":["Animal populations boom and crash unpredictably even without outside shocks.","May showed a simple formula can produce chaos. Simple models still reveal wild behavior."],"nowj":["動物の数が、外からのショックがなくても予測できない形で増えたり減ったりする。","メイは、簡単な式がカオスを生みうると示した。簡単なモデルは今も、はげしいふるまいを明らかにする。"]},
  "las350u8": {"now":["A map app's coastline length changes as you zoom in.","Richardson found coastline length depends on the ruler, leading to fractals. Fractals still describe rough natural shapes."],"nowj":["地図アプリで拡大すると、海岸線の長さが変わる。","リチャードソンは、海岸線の長さが物差しで変わると見つけ、フラクタルにつながった。フラクタルは今も、ざらざらした自然の形を表す。"]},
  "las350u9": {"now":["A zebra's stripes and a leopard's spots form from the same kind of process.","Turing showed reacting and spreading chemicals can create patterns. His model still explains animal markings."],"nowj":["シマウマのしまとヒョウのはん点が、同じ種類の過程からできる。","チューリングは、反応して広がる化学物質が模様を作りうると示した。そのモデルは今も、動物の模様を説明する。"]},
  "las350u10": {"now":["A few words make up a huge share of everything we say.","Zipf found word frequency falls steeply by rank. Power laws still appear in cities, websites and incomes."],"nowj":["少しの言葉が、話すことの大きな割合を占める。","ジップは、語の頻度が順位とともに急に下がると見つけた。べき乗則は今も、都市、ウェブサイト、収入に現れる。"]},
  "las350u11": {"now":["A small event triggers a huge blackout or market crash.","Bak's sandpile shows systems can build up to a critical state where any grain may cause an avalanche. Big failures still come from small triggers."],"nowj":["小さな出来事が、大停電や市場の暴落を引き起こす。","バクの砂山は、しくみが臨界状態にたまり、どの1つぶでもなだれを起こしうると示す。大きな失敗は今も、小さなきっかけから来る。"]},
  "las350u12": {"now":["A message reaches almost anyone through a few friends of friends.","Small-world networks have short paths between most nodes. Information and diseases still spread fast this way."],"nowj":["メッセージが、友だちの友だちを数人通すだけでほぼだれにでも届く。","スモールワールド・ネットワークでは、ほとんどの点の間の道が短い。情報や病気は今も、この形で速く広がる。"]},
  "las350u13": {"now":["A vet notes that a hamster's heart beats far faster than a big dog's.","Kleiber found energy use rises with mass to the 3/4 power, so larger animals run slower per gram. Vets still adjust doses by such scaling."],"nowj":["獣医が、ハムスターの心臓は大きな犬よりずっと速く打つと気づく。","クライバーは、エネルギーの使用が体重の3/4乗で上がり、大きな動物ほど1グラムあたりゆっくり動くと見つけた。獣医は今も、こうした比例で薬の量を調整する。"]},
  "las350u14": {"now":["A viral video claims one animal fixed a whole ecosystem.","Yellowstone's wolves mattered, but bears, hunting, drought and beavers did too. Simple stories still oversimplify complex systems."],"nowj":["ある動物1種が生態系全体を直したという動画がバズる。","イエローストーンのオオカミは大事だったが、クマ、狩猟、干ばつ、ビーバーも関わった。単純な話は今も、複雑なしくみを単純にしすぎる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las350', '2027-04', {
  "las350u3": {"0":["A student lays a short path and a long path to food near an ant nest. Why do the ants end up on the short branch?","Ants on it return sooner, so it gets more pheromone, which attracts more ants",["The queen orders them to use it by sending signals from the nest to every worker","They can see the whole bridge","The long branch is closed"],"Every ant lays a little pheromone as it walks and prefers stronger-smelling paths. Ants that took the short branch get back to the nest first, so that branch is marked twice while the long one is still being walked once. The small head start is then amplified."]}
}, {
  "las350u3": {"0":["学生が、アリの巣の近くに、えさへの短い道と長い道を作る。アリが最後に短い道を使うようになるのはなぜ？","その道のアリが早くもどり、フェロモンが多くなって、さらにアリをよぶから",["巣の中の女王が、合図を出して、短い道を使うようにすべてのアリに命令するから","橋全体が見えるから","長い道が閉じているから"],"どのアリも歩きながら少しのフェロモンを残し、においの強い道をこのむ。短い枝をとったアリは先に巣にもどるので、長い枝がまだ1回歩かれる間に、短い枝は2回しるしをつけられる。その小さなリードが、ふくらんでいく。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las350', '2027-04', {"las350u1":{"x":{"1":["In a starling flock, the density changes a lot when a hawk attacks: birds bunch up and spread out. If each bird followed all birds within a fixed distance, the number it followed would jump up and down. What rule would keep the flock together better?","Each bird follows a fixed number of nearest neighbors, whatever their distance",["Each bird follows one leader at the front, whatever the distance or the number of birds between them","Each bird follows every bird it can see","Each bird flies alone"],"Ballerini and colleagues (2008) filmed flocks at Rome's Termini station and found each bird interacts with about six or seven neighbors, a topological rule that keeps cohesion as density changes."]}},"las350u2":{"4":["Conway offered a prize for a Game of Life pattern whose number of live cells grows without end. Which kind of pattern could win?","One that keeps producing new moving patterns that travel away, such as a gun shooting gliders",["A still block that never changes at all, since a pattern that never dies can be said to grow forever","A pattern that dies out","A blinker that switches back and forth"],"Bill Gosper's MIT team won with a glider gun that shoots out a new glider every 30 steps, so live cells keep growing."],"x":{"0":["A row of cells starts with one black cell. A simple rule decides each cell's next color from itself and its two neighbors. After thousands of steps, the pattern still shows no repeating or simple overall form. What lesson does this teach?","Simple rules can produce complex behavior that never settles down",["That the rule must have been typed in wrongly, since simple rules always lead to simple patterns","That complexity needs complex rules","That the pattern is random noise"],"Stephen Wolfram's A New Kind of Science (2002) shows rule 30 doing this, and argues that this phenomenon is behind much of the complexity in nature."]}},"las350u4":{"0":["A slime mold spreads through every corridor of a maze, with food at two exits. Tubes that carry little flow shrink and withdraw; tubes that carry much flow thicken. What should remain in the end?","A single tube along the shortest route between the two foods",["Tubes in every corridor, because a slime mold never gives up any space it has once covered","Nothing at all","Only the tube at the entrance"],"In Nakagaki's 2000 maze experiment, dead-end tubes withdrew and only the shortest connecting tube remained: the cell \"solved\" the maze without seeing it."],"1":["Researchers placed oat flakes on a dish at the positions of 36 cities around Tokyo and let a slime mold grow from Tokyo. It spread, then thinned to a network of tubes, keeping well-used tubes and dropping others. What would you predict when they compared it with the real railway network?","Similar in total length, efficiency and resistance to a cut link",["Completely different, because a single cell with no brain cannot solve any problem of design","Much longer than the railway","It avoided all the cities"],"Tero, Nakagaki and colleagues (2010) found the slime mold network comparable to the Tokyo railway network in cost, transport efficiency and fault tolerance."]},"las350u6":{"x":{"1":["A weather service runs 51 slightly different forecasts. Over many days, when it says \"70 percent chance of rain\", it rains on about 70 percent of those days, and on calm days the runs agree closely. What two qualities does this show?","Reliable probabilities and a sharp, narrow range when possible",["That it always gives one exact number, so that nobody ever needs to think about chances or ranges","That it is as wide as possible","That it uses only one run"],"ECMWF's fact sheet says a good ensemble forecast is both sharp and reliable. Its first ensemble forecasts came in 1992; it now runs one control and 50 perturbed forecasts."]}},"las350u14":{"2":["A city's traffic is jammed. Option 1 raises the parking fee a little. Option 2 changes the goal of the transport department from \"move cars fast\" to \"move people well\". Following the idea of leverage points in a system, which is likely to change the system's behavior more?","Changing the goal",["Changing the fee, because numbers like prices and budgets are always the strongest levers in any system","Both the same","Neither can change anything"],"Donella Meadows (1999) put constants, parameters and numbers at the bottom of her list of leverage points, and goals and mindsets near the top. Numbers matter mostly when they push a system into a critical range."],"x":{"0":["Wolves were brought back to a park in 1995 and 1996. They unexpectedly bred in their pens, and their numbers grew from 21 at the end of 1995 to 51 at the end of 1996. They mainly killed elk. What would you expect to happen to the park's large elk herd over the next years?","It would fall, as predators grow and hunt it",["It would grow even faster, because the wolves mostly hunted cattle outside the park rather than elk inside it","It would stay exactly the same","It would vanish in one year"],"Phillips and Smith's Yellowstone Wolf Project report (1997) records these numbers and that a pack killed an elk about every 1.1 to 5.0 days. Elk numbers did fall sharply, though the popular \"trophic cascade\" story is debated."]}}}, {"las350u1":{"x":{"1":["ムクドリの群れは、タカがおそうと密度が大きく変わる：集まったり広がったりする。どの鳥も決まった距離の中の全部の鳥に従うなら、従う数は大きく上下する。どんなルールなら群れがまとまりやすい？","距離に関係なく、決まった数のいちばん近いとなりに従う",["距離やあいだの鳥の数に関係なく、群れの前の1羽のリーダーに従う","見えるすべての鳥に従う","1羽ずつ飛ぶ"],"バレリーニたち（2008年）は、ローマのテルミニ駅で群れを撮影し、どの鳥も約6〜7羽のとなりとやりとりすると見つけた。この位相的なルールは、密度が変わってもまとまりを保つ。"]}},"las350u2":{"4":["コンウェイは、生きたセルの数が終わりなくふえるライフゲームのパターンに賞を出した。どんな種類のパターンなら賞をとれる？","遠ざかっていく動く形を、生みつづけるもの。グライダーをうつ銃のような",["まったく変わらない止まったブロック。死なないパターンは、ずっとふえていると言えるから","消えてしまうパターン","行ったり来たりする点めつ"],"ビル・ゴスパーの MIT のチームが、30ステップごとに新しいグライダーをうち出すグライダー銃で勝った。生きたセルはふえつづける。"],"x":{"0":["一列のセルが、1つの黒いセルから始まる。単純なルールが、自分と両どなりからそれぞれのセルの次の色を決める。何千ステップたっても、パターンにはくりかえしも全体の単純な形も出ない。何が学べる？","単純なルールが、落ちつかない複雑なふるまいを生みうる",["単純なルールはいつも単純なパターンになるので、ルールの入力がまちがっていた","複雑さには複雑なルールが要る","パターンはただのでたらめ"],"スティーブン・ウルフラムの『新しい種類の科学』（2002年）はルール30でこれを示し、この現象が自然の複雑さの多くのもとにあると論じる。"]}},"las350u4":{"0":["粘菌が迷路のすべての通路に広がり、2つの出口に食べ物がある。流れの少ない管はやせてしりぞき、流れの多い管は太くなる。最後に何が残るはず？","2つの食べ物をつなぐ最短の道の1本の管",["粘菌は一度おおった場所を決して手放さないので、すべての通路の管","何も残らない","入口の管だけ"],"中垣の2000年の迷路の実験では、行き止まりの管はしりぞき、最短でつなぐ管だけが残った。細胞は迷路を見ないで「解いた」。"],"1":["研究者は皿の上の、東京のまわりの36の都市の場所にオートミールを置き、粘菌を東京の場所から育てた。粘菌は広がり、それから管の網へとやせ、よく使う管を残し、ほかを捨てた。実際の鉄道網とくらべると、どうなると予想できる？","全長・効率・1本切れたときの強さが似ている",["脳のない1つの細胞は設計の問題を解けないので、まったくちがう","鉄道よりずっと長い","すべての都市をさけた"],"手老・中垣ら（2010年）は、粘菌の網が東京の鉄道網と、費用・運ぶ効率・故障への強さでくらべられるほどだと見つけた。"]},"las350u6":{"x":{"1":["天気の機関が、少しずつちがう51本の予報を動かす。多くの日で、「雨の確率70％」と言った日にはその約70％で雨がふり、おだやかな日には各本がよく一致する。これは、どんな2つの質を示す？","確率が信頼でき、できるときは幅がせまくするどい",["いつも1つの正確な数を出すので、だれも確率や幅を考えなくてよい","できるだけ広い","1本だけを使う"],"ECMWF の解説によると、よいアンサンブル予報は、するどく、しかも信頼できる。最初のアンサンブル予報は1992年で、いまは対照1本とずらした50本を動かす。"]}},"las350u14":{"2":["町の交通がつまっている。案1は駐車料金を少し上げる。案2は交通の役所の目的を「車を速く動かす」から「人をうまく動かす」に変える。系のてこの点の考えでは、どちらが系のふるまいをより変えそう？","目的を変えること",["料金を変えること。値段や予算のような数は、どんな系でもいつもいちばん強いてこだから","どちらも同じ","どちらも何も変えられない"],"ドネラ・メドウズ（1999年）は、てこの点のリストの下に定数・パラメーター・数を、上の方に目的や考え方を置いた。数が大事なのは、おもに系を臨界の範囲に押すとき。"],"x":{"0":["1995年と1996年に、オオカミが公園にもどされた。思いがけず囲いの中で子を生み、数は1995年末の21頭から1996年末の51頭にふえた。おもにエルクをしとめた。公園の多いエルクの群れは、そのあと数年でどうなると考えられる？","捕食者がふえて狩るので、へる",["オオカミは公園の中のエルクより外の牛をおもに狩ったので、もっと速くふえる","まったく同じ","1年で消える"],"フィリップスとスミスのイエローストーン・オオカミ計画の報告（1997年）がこの数と、1つの群れが約1.1〜5.0日に1頭のエルクをしとめたことを記す。エルクは大きくへったが、よく語られる「栄養カスケード」の話には議論がある。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las350', '2027-04', {
  "las350u12": {"3":["A rumor starts among friends in one small town. If social networks are \"small worlds\", what should we expect?","It can reach distant groups in a few steps, through a few long links",["It stays in the town, because most of the friends know each other","It moves outward slowly, from each town to the next one beside it","It spreads only if everyone knows the person who started it"],"A few long-range links make the whole network small. In 2016 Facebook reported that two of its users were separated by only about 3.6 people on average."]}
}, {
  "las350u12": {"3":["ある小さな町の友だちの間で、うわさが始まった。人のつながりが「小さな世界」なら、何が起こると考えられる？","遠くへのびる少しのつながりを通って、数段で遠い人たちにも届く",["友だちはほとんど知り合いどうしなので、うわさは町の中にとどまる","町からとなりの町へと順に、少しずつゆっくり外へ広がっていく","始めた人のことをみんなが知っている時だけ、うわさは広がる"],"遠くへのびる少しのつながりが、網全体を小さくする。2016年のフェイスブックの発表では、利用者どうしの間に入る人は平均で約3.6人だった。"]}
});
