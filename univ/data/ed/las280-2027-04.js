/* LAS 280 時間の学際研究 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜270 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを16、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、6講と14講は2つ。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las280u1・las280u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・分析する・くらべる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（アウグスティヌス『告白』第11巻・エディントン『物理的世界の本質』（1928年）第3〜5章・SI 文書第9版と第27回国際度量衡総会の決議4（2022年）・
     ニルソン『原始の時の数え方』（1920年）第1・9・14章・朝鮮の自撃漏（韓国国立古宮博物館の解説）・国立国会図書館「日本の暦」・
     国際子午線会議の議事録（1884年）・ステットソン、フィエスタ、イーグルマン（2007年、落ちるときの時間）・ジェイムズ『心理学原理』第15章・
     ディケンズ『ハード・タイムズ』第1部第1〜5章・ラファルグ『怠ける権利』（1883年）・トクヴィル『アメリカのデモクラシー』第2巻第2部第13章・
     ヒューム『人間本性論』第2巻第3部第7〜8節・ニューヨーク大学スターン校のハーシュフィールドの研究の紹介・
     ロング・ナウ財団の1万年時計のページ・ウェールズの将来世代の幸福法（2015年）第1〜2部・ボロディツキー（2001年、中国語と英語の話し手の時間の考え方）・
     セネカ『人生の短さについて』（スチュワート訳））と
     📘 教科書（OpenStax の College Physics 2e 第1・15章・Astronomy 2e 第4章・Psychology 2e 第7・8・14章・Principles of Management 第6章・
     Organizational Behavior 第2章・Introduction to Philosophy 第6章・Principles of Finance 第7章・Introduction to Anthropology 第6章・College Success 第3章の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、
     小説は約140語/分、古い原典・論文は約120語/分、法律と議事録の票の表は約100〜120語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（アウグスティヌス『神の国』は PHI 205、ソロー『ウォールデン』は LAS 130・150・230、ベネット『1日24時間でどう生きるか』は LA 110、
     フィッシャーの時間選好は LAS 240、セネカの書簡は LA 110・LAS 115・125、バーク『フランス革命の省察』は PHI 115、ボロディツキー2011は LAS 140、
     ヒューム『人間本性論』の第1巻第4部・第3巻は PHI 201・205・240、Psychology 2e 5.1・8.1・8.3 はほかの科目）。
     論文が有料のもの・正規の写しが見つからないもの（エッセンとパリー1955・トンプソン1967・ドゥヴォーとフェファー2007・レヴィンとノレンザヤン1999・
     マイスター1985・ハーシュフィールドほか2009・2011・ヌニェスとスウィーツァー2006・マロトキ1983・モギルナーほか2012・ジャニュアリーとカコ2007）は文献だけにした。
     昔の本は、その時代の見方（ニルソンの「原始」という言い方、ラファルグの論争の調子、ディケンズの風刺）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las280', ED = '2027-04', PM = 10;
  const BK = {
    cp: ['OpenStax College Physics 2e', 'https://openstax.org/books/college-physics-2e/pages/'],
    as: ['OpenStax Astronomy 2e', 'https://openstax.org/books/astronomy-2e/pages/'],
    ps: ['OpenStax Psychology 2e', 'https://openstax.org/books/psychology-2e/pages/'],
    pm: ['OpenStax Principles of Management', 'https://openstax.org/books/principles-management/pages/'],
    ob: ['OpenStax Organizational Behavior', 'https://openstax.org/books/organizational-behavior/pages/'],
    ph: ['OpenStax Introduction to Philosophy', 'https://openstax.org/books/introduction-philosophy/pages/'],
    fi: ['OpenStax Principles of Finance', 'https://openstax.org/books/principles-finance/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    wh: ['OpenStax World History, Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/'],
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/'],
    ma: ['OpenStax Principles of Managerial Accounting', 'https://openstax.org/books/principles-managerial-accounting/pages/'],
    su: ['OpenStax College Success', 'https://openstax.org/books/college-success/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rt: 'Rethinking', cr: 'Chapter Review Questions', cq: 'Conceptual Questions', ct: 'Critical Thinking Questions',
    pa: 'Personal Application Questions', rq: 'Review Questions' };
  const QS = { rt: 'rethinking', cr: 'chapter-review-questions', cq: 'conceptual-questions', ct: 'critical-thinking-questions',
    pa: 'personal-application-questions', rq: 'review-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const D = {
    las280u1: {
      w: ['Augustine noticed that the past no longer exists, the future does not exist yet, and the present has no length: "If no one asks me, I know: if I wish to explain it to one that asketh, I know not." Time is everywhere in our lives and yet seems to vanish when we try to grasp it.',
        null,
        'Newton treated time as absolute: it flows evenly by itself, whether or not anything happens. Leibniz answered that time is only the order of events, so without things that change there would be no time. Their disagreement, carried on through Samuel Clarke in 1715–16, still shapes debates in physics and philosophy.',
        'Any present you try to measure can be divided into a part that has already passed and a part still to come. So the present "hath no space": as soon as we name it, it has flown into the past.',
        'No single subject owns time. Physics measures it, societies organize it with clocks and calendars, psychology studies how it feels, and cultures and languages picture it differently. Looking through several lenses shows what each one misses.'],
      wj: ['アウグスティヌスは、過去はもうなく、未来はまだなく、現在には長さがないことに気づいた：「だれもたずねなければ、わたしは知っている。たずねる人に説明しようとすると、知らない。」時間は生活のどこにでもあるのに、つかもうとすると消えてしまうように見える。',
        null,
        'ニュートンは時間を絶対のものと考えた：何が起きても起きなくても、時間はそれだけで等しく流れる。ライプニッツは、時間は出来事の順序にすぎず、変わるものがなければ時間もないと答えた。1715〜16年にサミュエル・クラークを通して続いたこの対立は、いまも物理学と哲学の議論に形をあたえている。',
        '測ろうとするどの現在も、もう過ぎた部分とまだ来ない部分に分けられる。だから現在には「広がりがない」：名前をつけたとたん、過去へ飛んでいく。',
        '時間を一つの学問だけがもつのではない。物理学はそれを測り、社会は時計と暦でそれを組み立て、心理学はその感じ方を調べ、文化と言葉はそれをちがうふうに思いえがく。いくつものレンズで見ると、それぞれが見落とすものが見える。'],
      r: {
        1: ['Suppose you are waiting for your exam results, due in a week. The week has not happened yet, yet it already feels long. Where would Augustine say this "long future" exists?',
          'In your mind, as expectation: the future is present to you only as something you look forward to',
          ['In the calendar on the wall, which stores the coming days', 'Nowhere, because Augustine said all time is an illusion', 'In the exam office, where the results are already decided'],
          'Augustine concluded that there are three times only "in the soul": a present of things past (memory), a present of things present (sight or attention) and a present of things future (expectation). A long future, for him, is "a long expectation of the future".']
      },
      rj: {
        1: ['一週間後に出る試験の結果を待っているとする。その週はまだ来ていないのに、もう長く感じる。アウグスティヌスなら、この「長い未来」はどこにあると言う？',
          '心の中に、予期として：未来は、待ちのぞむものとしてだけ、いまのあなたにある',
          ['かべのカレンダーに。来る日々をたくわえているから', 'どこにもない。アウグスティヌスはすべての時間を幻だと言ったから', '試験の事務室に。結果はもう決まっているから'],
          'アウグスティヌスは、三つの時は「魂の中に」だけあると結論した：過ぎたものの現在（記憶）、いまのものの現在（見ること・注意）、来るものの現在（予期）。彼にとって長い未来とは「未来の長い予期」だ。']
      },
      x: [['How does Augustine finally describe the three "times" in Book XI of the Confessions?',
          'A present of things past (memory), a present of things present (sight), and a present of things future (expectation)',
          ['Morning, noon and night', 'The time of God, the time of angels and the time of humans', 'Clock time, calendar time and star time'],
          'Augustine keeps the ordinary words past, present and future, but moves them into the mind. This lets him explain how we can measure a time that never fully exists: we measure the impression it leaves in memory.'],
        ['In his chapter on time, what does Eddington say relativity leaves between the "absolute past" and the "absolute future" of an event?',
          'A wedge-shaped neutral zone that is neither past nor future, which might be called the absolute present',
          ['An infinitely thin present moment, exactly as Newton said', 'Nothing, because relativity abolishes past and future', 'A region where time runs backward'],
          'Eddington writes that the common impression that relativity "turns past and future altogether topsy-turvy is quite false". What changes is that the present is no longer a single instant shared by everyone.'],
        ['Which sentence from the Confessions shows that Augustine thought time was hard to define, not unknown?',
          '"If no one asks me, I know: if I wish to explain it to one that asketh, I know not."',
          ['"Time is money."', '"Time and tide wait for no man."', '"The present is the only real time, and the past is a dream."'],
          'We use time skilfully every day, yet cannot say what it is. Augustine turns that gap between knowing how and knowing what into the starting point of his inquiry.']],
      xj: [['『告白』第11巻で、アウグスティヌスは最後に三つの「時」をどうえがく？',
          '過ぎたものの現在（記憶）、いまのものの現在（見ること）、来るものの現在（予期）',
          ['朝、昼、夜', '神の時、天使の時、人の時', '時計の時、暦の時、星の時'],
          'アウグスティヌスは過去・現在・未来というふつうの言葉を残すが、それを心の中へ移す。これで、決して完全にはない時間をどう測れるのかを説明できる：記憶に残る印象を測るのだ。'],
        ['時間についての章で、エディントンは、相対性理論が出来事の「絶対の過去」と「絶対の未来」のあいだに何を残すと言う？',
          '過去でも未来でもない、くさび形の中立の領域。絶対の現在とよべるかもしれない',
          ['ニュートンの言うとおりの、限りなくうすい現在の瞬間', '何もない。相対性理論は過去と未来をなくすから', '時間が逆に流れる領域'],
          'エディントンは、相対性理論が「過去と未来をすっかりひっくり返すという、よくある印象はまったくのまちがいだ」と書く。変わるのは、現在がもはやみんなが分け合う一つの瞬間ではなくなることだ。'],
        ['『告白』のどの文が、アウグスティヌスにとって時間は知らないものではなく、定めにくいものだったことを示す？',
          '「だれもたずねなければ、わたしは知っている。たずねる人に説明しようとすると、知らない。」',
          ['「時は金なり。」', '「歳月人を待たず。」', '「現在だけが本当の時で、過去は夢だ。」'],
          'わたしたちは毎日、時間をうまく使うのに、それが何かは言えない。アウグスティヌスは、使い方を知ることと、それが何かを知ることのすきまを、問いの出発点にする。']],
      f: { tm: 'Example: "My definition: time is the order in which things change, as my body and my memory keep track of it. I wrote \'order\' because of Leibniz, and \'memory\' because of Augustine: I cannot hold the past, only its trace. At the end of the course I want to check whether physics or culture changes this."',
        tmj: '例：「わたしの定義：時間とは、物が変わる順序を、わたしの体と記憶がたどっていくもの。『順序』と書いたのはライプニッツのため、『記憶』と書いたのはアウグスティヌスのため：わたしは過去をつかめず、その跡だけをもつ。科目の終わりに、物理学や文化がこれを変えるか確かめたい。」',
        refs: ['H. G. Alexander (ed.) (1956), The Leibniz–Clarke Correspondence, Manchester University Press', 'I. Newton (1687), Philosophiae Naturalis Principia Mathematica, the Scholium to the Definitions', 'C. Rovelli (2018), The Order of Time, Allen Lane'] },
      ...RD(src('Augustine, Confessions (c. 400), Book XI, trans. E. B. Pusey', 'アウグスティヌス『告白』（400年ごろ）第11巻（E・B・ピュージー英訳）', GB(3296), 79,
          'Copy the sentence beginning "What then is time?". Why does Augustine say the present "hath no space"? How does he finally explain the measuring of time?',
          '「では時間とは何か」で始まる文を書きうつす。アウグスティヌスはなぜ、現在には「広がりがない」と言う？ 時間を測ることを、最後にどう説明する？'),
        src('Arthur Eddington, The Nature of the Physical World (1928), Chapter III "Time"', 'アーサー・エディントン『物理的世界の本質』（1928年）第3章「時間」', GB(72963), 62,
          'What is the difference between the relative "Now" and the absolute past and future? Copy the sentence about relativity turning past and future "topsy-turvy". Where do Eddington and Augustine agree?',
          '相対的な「いま」と、絶対の過去・未来はどうちがう？ 相対性理論が過去と未来を「ひっくり返す」という文を書きうつす。エディントンとアウグスティヌスはどこで同じ考えをもつ？'),
        tb('cp', '28.2', 'Simultaneity And Time Dilation', '28-2-simultaneity-and-time-dilation', 25,
          'Why do observers A and B disagree about whether two flashes were simultaneous? Using the muon example, explain in your own words why a moving clock is measured to run slow. Is this "time" closer to Augustine\'s or to Eddington\'s?',
          '観測者AとBは、二つの光が同時だったかどうかで、なぜ意見が分かれる？ ミューオンの例を使い、動いている時計がおそく進むと測られるわけを自分のことばで説明する。この「時間」はアウグスティヌスの時間とエディントンの時間の、どちらに近い？')),
      px: [['What was Augustine’s puzzle about time?', 'The past and future do not exist, and the present has no length.', 'Three times.'],
        ['Where did Augustine say time lives?', 'In the mind, as memory, attention and expectation.', 'The soul.'],
        ['How did Newton and Leibniz differ?', 'Newton saw time as absolute; Leibniz saw it as the order of events.', 'Absolute or relational.'],
        ['Why is the present hard to find?', 'It has no length and vanishes as soon as we name it.', 'No space.'],
        ['What does Eddington say lies between the absolute past and future?', 'A neutral zone that is neither, an "absolute present".', 'A wedge.'],
        ['Write your own one-line definition of time and say which thinker it borrows from.', 'Example: "Time is the order of change as memory keeps it (Leibniz and Augustine)."', 'One line.']],
      pxj: [['アウグスティヌスの時間のなぞは？', '過去と未来はなく、現在には長さがない。', '三つの時。'],
        ['アウグスティヌスは時間がどこにあると言った？', '心の中に。記憶、注意、予期として。', '魂。'],
        ['ニュートンとライプニッツはどうちがった？', 'ニュートンは時間を絶対と見て、ライプニッツは出来事の順序と見た。', '絶対か関係か。'],
        ['現在はなぜ見つけにくい？', '長さがなく、名前をつけたとたん消えるから。', '広がりなし。'],
        ['エディントンは、絶対の過去と未来のあいだに何があると言う？', 'どちらでもない中立の領域、「絶対の現在」。', 'くさび。'],
        ['時間の自分の一行の定義を書き、どの思想家から借りたかを言う。', '例：「時間とは、記憶がたもつ変化の順序（ライプニッツとアウグスティヌス）。」', '一行。']]
    },
    las280u2: {
      w: ['Astronomers found that the Earth does not spin perfectly evenly: tides, shifts in its core and oceans, and even earthquakes speed it up or slow it down by tiny amounts. A unit based on the day therefore changes from year to year, while science needs a unit that never changes.',
        'In 1967 the 13th General Conference on Weights and Measures defined the second through atoms: the duration of 9,192,631,770 periods of the radiation from a particular transition of the caesium-133 atom. Every caesium atom is the same, so any good laboratory can realize the same second.',
        null,
        'The Moon’s pull raises tides, and the friction of the moving water acts like a gentle brake on the spinning Earth. Over millions of years this has lengthened the day noticeably.',
        'The best caesium fountain clocks would drift by about one second only after many millions of years. Newer optical clocks are even better, which is why scientists are already discussing a new definition of the second.'],
      wj: ['天文学者は、地球が完全に等しくは回っていないことを見つけた：潮の満ち引き、中心部や海の動き、地震さえもが、ほんの少し回転を速めたりおそくしたりする。だから一日にもとづく単位は年ごとに変わるが、科学には決して変わらない単位が要る。',
        '1967年、第13回国際度量衡総会は、秒を原子で定めた：セシウム133原子のある遷移から出る放射の9,192,631,770周期の長さ。どのセシウム原子も同じなので、よい研究所ならどこでも同じ1秒をつくれる。',
        null,
        '月の引く力が潮をおこし、動く水のまさつが、回る地球にやさしいブレーキのように働く。何百万年もかけて、これが一日をはっきり長くしてきた。',
        'いちばんよいセシウム泉型時計は、何百万年もたってようやく約1秒ずれる。新しい光時計はもっとよいので、科学者はもう新しい秒の定義を話し合っている。'],
      r: {
        2: ['Imagine you run the computer systems of a stock exchange, and the time authority announces that a leap second will be added at midnight: one minute will have 61 seconds. What is the main risk the 2022 decision on leap seconds tried to remove?',
          'Software that assumes every minute has 60 seconds may crash, record trades in the wrong order or disagree with other systems',
          ['The exchange will lose a whole day of trading', 'Atomic clocks will stop working for one second', 'The Earth will start spinning faster afterwards'],
          'Leap seconds keep atomic time (UTC) within 0.9 second of the Earth’s rotation, but they arrive irregularly and only a few months’ notice is given. In 2022 the General Conference decided to raise the allowed difference by or before 2035, so that UTC becomes a continuous time scale for networks and satellites.']
      },
      rj: {
        2: ['証券取引所のコンピュータを管理していて、時刻の機関が、真夜中にうるう秒を足すと知らせたとする：1分が61秒になる。うるう秒についての2022年の決定がなくそうとした、いちばんの危なさは何？',
          'どの1分も60秒だと決めてかかるソフトが止まったり、取引を順番どおりに記録しなかったり、ほかのシステムと時刻が合わなくなったりすること',
          ['取引所がまる一日の取引を失う', '原子時計が1秒間止まる', 'そのあと地球が速く回り始める'],
          'うるう秒は、原子の時刻（UTC）を地球の回転から0.9秒以内にたもつ。だが不規則に来て、知らせは数か月前だけだ。2022年に総会は、2035年までにゆるす差を大きくすると決め、UTC をネットワークや人工衛星のためのとぎれない時間の物差しにすることにした。']
      },
      x: [['How did the International Committee for Weights and Measures define the second in 1956, before the atomic definition?',
          'As the fraction 1/31,556,925.9747 of the tropical year for 1900 January 0 at 12 hours ephemeris time',
          ['As the time of one heartbeat of a resting adult', 'As 1/86,400 of the day on which the definition was signed', 'As the swing of a one-meter pendulum in Paris'],
          'After learning that days vary, astronomers first tied the second to the Earth’s orbit in one particular year. It was precise but hard to realize in a laboratory, so only eleven years later it was replaced by the caesium definition.'],
        ['According to Resolution 4 of the 27th General Conference (2022), what will happen "in, or before, 2035"?',
          'The maximum allowed difference between UT1 (Earth rotation time) and UTC will be increased, so leap seconds will stop being inserted for at least a century',
          ['The second will be redefined by the Moon', 'All countries will switch to a single time zone', 'Atomic clocks will be replaced by sundials for official time'],
          'The resolution says users need UTC as a "continuous time scale". The link to the sun is not cut, only loosened: a larger correction can be made much more rarely.']],
      xj: [['原子による定義の前、1956年に国際度量衡委員会は秒をどう定めた？',
          '暦表時で1900年1月0日12時の太陽年の1/31,556,925.9747として',
          ['休んでいる大人の心臓が1回打つ時間として', '定義に署名した日の1日の1/86,400として', 'パリの1メートルのふりこの1回のふれとして'],
          '一日がゆれると知った天文学者は、まず秒を、ある決まった年の地球の公転に結びつけた。正確だが研究所で実現しにくく、わずか11年後にセシウムの定義に置きかえられた。'],
        ['第27回国際度量衡総会（2022年）の決議4によると、「2035年までに」何が起きる？',
          'UT1（地球の回転の時刻）と UTC のゆるされる差のいちばん大きい値が大きくされ、少なくとも百年はうるう秒が入らなくなる',
          ['秒が月によって定めなおされる', 'すべての国が一つの時間帯に切りかえる', '公式の時刻で原子時計が日時計に置きかえられる'],
          '決議は、使う人には UTC が「とぎれない時間の物差し」として要ると言う。太陽とのつながりは切られず、ゆるめられるだけだ：もっと大きな直しを、ずっとまれに行える。']],
      f: { tm: 'Example: "My phone said 08:14:07 and the kitchen clock said 08:16. The phone gets its time from the network, which follows UTC from atomic clocks, so I trust it; the kitchen clock gains about a minute a month. I set it right and wrote the date on a sticky note to check again in a month."',
        tmj: '例：「電話は8時14分07秒、台所の時計は8時16分だった。電話はネットワークから時刻を受け、それは原子時計の UTC に従うので、電話を信じる。台所の時計は月に約1分進む。時計を合わせ、一か月後にまた確かめるため、付せんに日付を書いた。」',
        refs: ['L. Essen and J. V. L. Parry (1955), An Atomic Standard of Frequency and Time Interval: A Caesium Resonator, Nature 176', 'International Bureau of Weights and Measures (2019), The International System of Units (SI), 9th edition', 'D. Finkleman et al. (2011), The Future of Time: UTC and the Leap Second, American Scientist 99(4)'] },
      ...RD(src('International Bureau of Weights and Measures, The International System of Units (SI Brochure, 9th ed., 2019), section 2.3.1 on the second and the Appendix 1 entries "Definition of the unit of time (second)"', '国際度量衡局『国際単位系（SI）』（第9版、2019年）の2.3.1節の秒と、付録1の「時間の単位（秒）の定義」の項', 'https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf', 15,
          'Copy the present definition of the second. How did the 1956 definition differ? Why do the authors say an atomic definition can be realized anywhere?',
          'いまの秒の定義を書きうつす。1956年の定義はどうちがった？ 著者たちはなぜ、原子による定義はどこでも実現できると言う？'),
        src('27th General Conference on Weights and Measures (2022), Resolution 4 "On the use and future development of UTC"', '第27回国際度量衡総会（2022年）決議4「UTC の使い方と今後について」', 'https://www.bipm.org/en/cgpm-2022/resolution-4', 6,
          'What problems with leap seconds does the resolution list? What exactly does it decide, and by when?',
          '決議は、うるう秒のどんな問題をあげる？ 何を、いつまでに決める？'),
        tb('cp', '1.2', 'Physical Quantities and Units', '1-2-physical-quantities-and-units', 28,
          'Why do scientists need standard units? How has the definition of the second changed, and what makes a good standard?',
          '科学者はなぜ標準の単位を必要とする？ 秒の定義はどう変わり、何がよい標準をつくる？'),
        qp('cp', 1, 'cq', 'Answer three conceptual questions, then explain in two sentences why a unit defined by the Earth’s spin cannot stay constant.', '概念の問いを三つ答え、地球の回転で定めた単位がなぜ一定でいられないかを二文で説明する。')),
      px: [['Why did scientists stop defining the second by the Earth?', 'The Earth does not spin perfectly evenly.', 'Uneven spin.'],
        ['How has the second been defined since 1967?', 'By 9,192,631,770 periods of radiation from a caesium-133 transition.', 'Caesium.'],
        ['What was decided about leap seconds in 2022?', 'They will stop by 2035 because they disrupt computers and networks.', 'Continuous UTC.'],
        ['What slows the Earth’s spin a little?', 'Tides.', 'The Moon.'],
        ['How was the second defined in 1956?', 'As a fraction of the tropical year 1900.', 'The orbit.'],
        ['Write a short paragraph: compare two clocks you own and explain which you trust and why.', 'Example: "My phone follows atomic time through the network, so I trust it."', 'Check.']],
      pxj: [['科学者はなぜ秒を地球で定めるのをやめた？', '地球が完全に等しくは回らないから。', 'ゆれる回転。'],
        ['1967年から秒はどう定められている？', 'セシウム133の遷移の放射の9,192,631,770周期で。', 'セシウム。'],
        ['2022年にうるう秒について何が決まった？', 'コンピュータやネットワークを乱すので、2035年までにやめる。', 'とぎれない UTC。'],
        ['地球の回転を少しおそくするものは？', '潮の満ち引き。', '月。'],
        ['1956年に秒はどう定められた？', '1900年の太陽年の何分の一かとして。', '公転。'],
        ['短い段落で書く：もっている二つの時計をくらべ、どちらを、なぜ信じるかを説明する。', '例：「電話はネットワークを通して原子の時刻に従うので信じる。」', '確かめる。']]
    },
    las280u3: {
      w: ['Many societies divided the daylight, and separately the night, into a fixed number of parts. In summer the days are long, so each daytime "hour" was long; in winter it was short. Such seasonal or temporal hours followed the sun, which mattered more to farmers and travellers than equal minutes.',
        'The Joseon court’s self-striking water clock was completed by Jang Yeong-sil on King Sejong’s order and installed at Borugak Pavilion in 1434. Wooden figures struck a bell, a drum and a gong, so the time could be announced without a person watching the water level. The original was not preserved; the surviving water jars come from a rebuilding in 1536.',
        'Japan adopted the Western solar calendar and the system of 24 equal hours together, from the first day of 1873. Equal hours fitted railways, telegraphs, schools and factories, which needed everyone to share the same exact time.',
        'Wadokei were mechanical clocks adapted in Japan to follow temporal hours. Their keepers adjusted them through the year, for example by moving the hour markers on the dial or the weights on the balance bar, so that the clock’s "hours" lengthened and shortened with the daylight.',
        null],
      wj: ['多くの社会は、昼と、別に夜を、決まった数の部分に分けた。夏は昼が長いので、昼の「一とき」は長く、冬は短かった。こうした季節の時間（不定時法）は太陽に従い、農民や旅人には、等しい分よりも大事だった。',
        '朝鮮王朝の自撃漏は、世宗の命で蒋英実がつくり、1434年に報漏閣に置かれた。木の人形が鐘・太鼓・どらを打ったので、だれかが水の高さを見ていなくても時を知らせられた。もとの時計は残らず、残っている水のつぼは1536年につくりなおしたものだ。',
        '日本は西洋の太陽暦と、24の等しい時間の仕組みを、1873年の最初の日から一緒に取り入れた。等しい時間は、鉄道、電信、学校、工場に合っていた。これらは、みんなが同じ正確な時刻を分け合うことを必要とした。',
        '和時計は、不定時法に従うように日本で工夫された機械の時計だ。時計の番をする人は、たとえば文字盤の時の目じるしや、てんびん棒のおもりを動かして、一年を通して時計を合わせ、時計の「一とき」が昼の長さとともにのびちぢみするようにした。',
        null],
      r: {
        4: ['Imagine you advise a king in the 1400s who wants a bell rung every night at about 10 pm to close the city gates, and again at about 4 am to open them. Which time-keeping device should the palace rely on?',
          'A water clock, because it measures time by the flow of water and works through the night, unlike a sundial',
          ['A sundial, because the sun is the most accurate clock', 'A calendar, because it counts the days of the year', 'The stars alone, because clouds never hide them'],
          'A sundial needs the sun’s shadow, so it is useless at night. The Joseon court’s self-striking water clock was used exactly for this: to signal injeong, the closing of the gates around 10 pm, and paru, their opening around 4 am.']
      },
      rj: {
        4: ['1400年代の王に、毎晩10時ごろに町の門を閉める鐘を、そして4時ごろに開ける鐘を鳴らしたいと相談されたとする。宮殿はどの時を測る道具にたよるべき？',
          '水時計。水の流れで時間を測り、日時計とちがって夜どおし働くから',
          ['日時計。太陽がいちばん正確な時計だから', '暦。一年の日を数えるから', '星だけ。雲が星をかくすことはないから'],
          '日時計は太陽の影が要るので、夜は使えない。朝鮮王朝の自撃漏はまさにこのために使われた：10時ごろに門を閉める人定と、4時ごろに開ける罷漏を知らせるためだ。']
      },
      x: [['According to Nilsson, how did many ancient peoples, including the Celts described by Caesar, count spans of days?',
          'By counting nights rather than days',
          ['By counting meals', 'By counting the hours of sunlight', 'By counting full moons only'],
          'Caesar wrote that the Gauls "define all spaces of time not by the number of days but by the number of nights". Traces remain in English words like "fortnight" (fourteen nights). Nilsson calls this a pars pro toto reckoning: one part stands for the whole day.'],
        ['What did the Joseon water clock signal besides the hours of the day?',
          'Injeong, the closing of the city gates around 10 pm, and paru, the lifting of the curfew around 4 am',
          ['The start of each new year only', 'The arrival of ships in the harbour', 'The king’s birthday and nothing else'],
          'The National Palace Museum of Korea explains that the clock was "a symbol of authority, order, and a means of rule". Announcing time was also a way of organizing the life of the capital.']],
      xj: [['ニルソンによると、カエサルがえがいたケルト人をふくむ多くの古い民族は、日の長さをどう数えた？',
          '昼ではなく夜を数えて',
          ['食事を数えて', '日の光の時間を数えて', '満月だけを数えて'],
          'カエサルは、ガリア人は「すべての時の長さを、日の数ではなく夜の数で定める」と書いた。英語の「fortnight」（14の夜＝2週間）のような言葉に跡が残る。ニルソンはこれを、一部が全体を表す数え方とよぶ。'],
        ['朝鮮の水時計は、一日の時のほかに何を知らせた？',
          '夜10時ごろに町の門を閉める人定と、朝4時ごろに夜の外出禁止を解く罷漏',
          ['毎年の始まりだけ', '港への船の到着', '王の誕生日だけ'],
          '韓国国立古宮博物館は、この時計は「権威と秩序の象徴で、治める手段」だったと説明する。時を知らせることは、都のくらしを組み立てる方法でもあった。']],
      f: { tm: 'Example: "First guess at 10:40, real time 11:05: I used my hunger, which was wrong because I skipped breakfast. Second guess at 15:00, real 14:50: I used the shadow of the building across the street. Third guess at 21:00, real 21:30: I used the noise of the buses. Without a clock I followed the sun and my body, like people with temporal hours."',
        tmj: '例：「一回目は10時40分と見たが本当は11時5分：おなかのすき方を使ったが、朝ごはんをぬいたのでまちがえた。二回目は15時と見て本当は14時50分：向かいの建物の影を使った。三回目は21時と見て本当は21時30分：バスの音を使った。時計がないと、不定時法の人々のように、太陽と体に従った。」',
        refs: ['J. Needham, Wang Ling and D. J. de Solla Price (1960), Heavenly Clockwork, Cambridge University Press', 'G. Dohrn-van Rossum (1996), History of the Hour: Clocks and Modern Temporal Orders, University of Chicago Press'] },
      ...RD(src('Martin P. Nilsson, Primitive Time-Reckoning (1920), Chapter I "The Day"', 'マルティン・P・ニルソン『原始の時の数え方』（1920年）第1章「日」', GB(64768), 100,
          'Why does Nilsson say the day of 24 hours is "not primitive"? List four ways peoples named parts of the day. Copy Caesar’s remark about counting nights. Which of Nilsson’s words show the views of 1920, and how would we say it today?',
          'ニルソンはなぜ、24時間の一日は「原始のものではない」と言う？ 人々が一日の部分に名前をつけた方法を四つあげる。夜を数えることについてのカエサルの言葉を書きうつす。ニルソンのどの言葉が1920年の見方を示し、いまならどう言う？'),
        src('National Palace Museum of Korea, "Self-striking Water Clock" (Google Arts & Culture)', '韓国国立古宮博物館「自撃漏」（Google Arts & Culture）', 'https://artsandculture.google.com/asset/self-striking-water-clock/jwGvCy7eJ9FiPA', 4,
          'Why was announcing the time an important duty of the king? What did the clock signal, and which parts survive?',
          'なぜ時を知らせることが王の大事な務めだった？ 時計は何を知らせ、どの部分が残っている？'),
        tb('wh', '2.3', 'Exchange in East Asia', '2-3-exchange-in-east-asia', 47,
          'Read the whole section, then find the passage on King Sejong. What instruments for measuring time and weather did his scholars build? Why would a state want to own the means of telling time?',
          '節の全体を読み、世宗（セジョン）王のくだりを見つける。王の学者たちは、時間と天気を測るどんな道具を作った？ 国が時間を知らせる手段をもちたがるのはなぜ？')),
      px: [['What are temporal hours?', 'Hours that change length with the seasons because daylight is divided into fixed parts.', 'Seasonal.'],
        ['What was the Jagyeongnu?', 'A self-striking water clock built in Korea in 1434.', 'Joseon.'],
        ['When did Japan switch to equal hours?', '1873.', 'With the solar calendar.'],
        ['What were wadokei?', 'Japanese mechanical clocks adjusted to follow changing hours.', 'Adjusted.'],
        ['Why could a water clock do what a sundial could not?', 'It works at night and on cloudy days.', 'No shadow needed.'],
        ['Write a short paragraph: guess the time three times without a clock and describe the clues you used.', 'Example: "I used the shadow of a building and the noise of buses."', 'Clues.']],
      pxj: [['不定時法の時間とは？', '昼を決まった数に分けるので、季節で長さが変わる時間。', '季節。'],
        ['自撃漏とは？', '1434年に朝鮮でつくられた、自分で鳴る水時計。', '朝鮮王朝。'],
        ['日本が等しい時間に切りかえたのはいつ？', '1873年。', '太陽暦と一緒に。'],
        ['和時計とは？', '変わる時間に従うよう合わせた日本の機械の時計。', '合わせる。'],
        ['水時計は、日時計にできないどんなことができた？', '夜や曇りの日も働く。', '影は要らない。'],
        ['短い段落で書く：時計なしで三回時刻を当て、使った手がかりをえがく。', '例：「建物の影とバスの音を使った。」', '手がかり。']]
    },
    las280u4: {
      w: ['The Julian calendar’s year of 365.25 days was about 11 minutes longer than the solar year. By the 1500s the error had grown to about ten days, so the spring equinox, used to set the date of Easter, had drifted. Pope Gregory XIII’s reform of 1582 removed ten days and changed the leap-year rule.',
        null,
        'The National Diet Library explains that the switch was announced in November 1872 and that December 3 of the 5th year of Meiji became January 1 of the 6th year. Historians often point out that 1873 would have contained a 13th leap month, and the sudden change spared the government a month of officials’ salaries.',
        'Twelve lunar months make only about 354 days. The Islamic calendar adds no leap months, so each holiday comes about 11 days earlier every solar year and moves through all the seasons over about 33 years.',
        'The 24 solar terms divide the sun’s yearly path into 24 equal parts, with names like "start of spring" and "grain rain". Because they follow the sun, they helped farmers who used a lunisolar calendar, whose months drifted against the seasons.'],
      wj: ['ユリウス暦の365.25日の一年は、太陽の一年より約11分長かった。1500年代には誤差が約10日にふくらみ、復活祭の日付を決めるのに使う春分がずれていた。1582年の教皇グレゴリウス13世の改暦は10日をのぞき、うるう年の決まりを変えた。',
        null,
        '国立国会図書館は、切りかえは1872年11月に知らされ、明治5年12月3日が明治6年1月1日になったと説明する。歴史家はよく、1873年には13番目のうるう月があるはずで、急な切りかえで政府は役人の一か月分の給料を出さずにすんだと指摘する。',
        '月の12か月は約354日にしかならない。イスラムの暦はうるう月を入れないので、どの祝日も太陽の一年ごとに約11日早く来て、約33年ですべての季節を回る。',
        '二十四節気は、太陽の一年の道を24の等しい部分に分け、「立春」や「穀雨」のような名前をつける。太陽に従うので、月が季節からずれる太陰太陽暦を使う農民を助けた。'],
      r: {
        1: ['Imagine a farming village whose months begin at each new moon. After a few years, the month called "planting month" arrives while the ground is still frozen. What is the usual fix in a lunisolar calendar?',
          'Add an extra (intercalary) month every few years so the months catch up with the seasons',
          ['Stop counting months and follow only the moon', 'Make every month exactly 30 days and ignore the moon', 'Change the name of the month each year'],
          'Twelve moon months fall about 11 days short of the solar year. Nilsson shows that peoples all over the world noticed the drift and solved it by inserting a month when the seasons no longer matched, first by observation and later by fixed rules such as the 19-year cycle.']
      },
      rj: {
        1: ['新月ごとに月が始まる農村を考えてみる。数年たつと、「種まきの月」とよぶ月が、地面がまだこおっているうちに来てしまう。太陰太陽暦のふつうの直し方は？',
          '数年ごとに一か月（うるう月）を足し、月を季節に追いつかせる',
          ['月を数えるのをやめ、月の満ち欠けだけに従う', 'どの月もきっかり30日にし、月は気にしない', '毎年、月の名前を変える'],
          '月の12か月は太陽の一年より約11日短い。ニルソンは、世界中の人々がこのずれに気づき、季節が合わなくなると一か月を入れて解いたことを示す。はじめは観察で、のちには19年の周期のような決まった規則で。']
      },
      x: [['According to the National Diet Library, what happened to the last days of 1872 in Japan?',
          'December 3 of the 5th year of Meiji became January 1 of the 6th year, so most of December disappeared',
          ['The year was extended by an extra month', 'Nothing changed until 1900', 'The new calendar began in the spring'],
          'With so little preparation, the change caused "a great amount of confusion". Scholars like Fukuzawa Yukichi published explanations to persuade people that the solar calendar was more logical.'],
        ['What example does Nilsson give to show why calendar regulation became a problem to be argued over and decided?',
          'In the council meetings of the Pawnee and Dakota, people often disputed which month it was',
          ['The Roman Senate voted every year on the length of the week', 'Egyptian farmers refused to count the days', 'Sailors decided the months by the tides'],
          'When months follow uncertain signs of nature, people disagree. Nilsson argues that this need for agreement moved the calendar into the hands of specialists, such as priests and officials, who gained authority by keeping it.']],
      xj: [['国立国会図書館によると、1872年の日本の最後の日々はどうなった？',
          '明治5年12月3日が明治6年1月1日になり、12月のほとんどが消えた',
          ['一年が一か月のびた', '1900年まで何も変わらなかった', '新しい暦は春に始まった'],
          '準備の時間がほとんどなかったので、切りかえは「大きな混乱」をおこした。福沢諭吉のような学者は、太陽暦のほうが筋が通ることを人々に説く説明を出した。'],
        ['暦を決めることが、言い争って決める問題になったわけを示すのに、ニルソンはどんな例をあげる？',
          'ポーニー族とダコタ族の会議では、いまが何月かについてよく言い争いになった',
          ['ローマの元老院が毎年、週の長さを投票した', 'エジプトの農民が日を数えるのをこばんだ', '船乗りが潮で月を決めた'],
          '月が不確かな自然のしるしに従うと、人々の意見は分かれる。ニルソンは、この合意の必要が、暦を神官や役人のような専門の人の手へ移し、彼らは暦をもつことで力を得たと論じる。']],
      f: { tm: 'Example: "In Korea, New Year’s Day (1 January) and Christmas follow the solar calendar. Seollal and Chuseok follow the lunar calendar, so they move each year; Buddha’s Birthday too. In my family we celebrate Seollal and Chuseok, but my birthday is solar. So I live with two calendars at once without noticing."',
        tmj: '例：「韓国では、1月1日の新年とクリスマスは太陽暦に従う。ソルラルとチュソクは陰暦に従うので毎年動き、釈迦の誕生日もそうだ。わたしの家ではソルラルとチュソクを祝うが、誕生日は太陽暦だ。だからわたしは気づかずに二つの暦で同時にくらしている。」',
        refs: ['E. G. Richards (1998), Mapping Time: The Calendar and its History, Oxford University Press', 'G. V. Coyne, M. A. Hoskin and O. Pedersen (eds) (1983), Gregorian Reform of the Calendar, Vatican Observatory'] },
      ...RD(src('Martin P. Nilsson, Primitive Time-Reckoning (1920), Chapter IX "Calendar Regulation. 1. The Intercalation"', 'マルティン・P・ニルソン『原始の時の数え方』（1920年）第9章「暦の調整 1. うるう月を入れること」', GB(64768), 79,
          'Why must almost every calendar that names its months after the moon insert extra months? Give two examples of how peoples decided when to add one. How did fixed cycles replace observation?',
          '月の名を月の満ち欠けからとる暦は、なぜほとんどどれも月を足さなければならない？ いつ足すかを人々がどう決めたかの例を二つあげる。決まった周期は、どう観察に取ってかわった？'),
        src('Martin P. Nilsson, Primitive Time-Reckoning (1920), Chapter XIV "The Calendar-Makers"', 'マルティン・P・ニルソン『原始の時の数え方』（1920年）第14章「暦をつくる人」', GB(64768), 23,
          'Who controlled the calendar as it became more exact, and why did that give them power? Copy the example of the Pawnee and Dakota councils.',
          '暦がより正確になるにつれ、だれがそれをにぎり、それはなぜ力になった？ ポーニー族とダコタ族の会議の例を書きうつす。'),
        src('National Diet Library, The Japanese Calendar: "History" and "Calendar" pages', '国立国会図書館「日本の暦」の「暦の歴史」と「暦」のページ（英語版）', 'https://www.ndl.go.jp/koyomi/e/history/index.html', 16,
          'How did the old Japanese calendar keep in step with the seasons? When and how did Japan switch to the Gregorian calendar, and how did people react?',
          '日本の古い暦は、どうやって季節に合わせた？ 日本はいつ、どのようにグレゴリオ暦に切りかえ、人々はどう受けとめた？'),
        tb('as', '4.4', 'The Calendar', '4-4-the-calendar', 9,
          'Why do the day, month and year not fit together neatly? What did the Julian and Gregorian reforms each change?',
          '日・月・年はなぜきれいに合わない？ ユリウス暦とグレゴリオ暦の改革は、それぞれ何を変えた？'),
        qp('as', 4, 'rq', 'Answer four review questions, then explain to a friend in three sentences why 2100 will not be a leap year.', '復習の問いを四つ答え、2100年がなぜうるう年にならないかを、友だちに三文で説明する。')),
      px: [['Why did Pope Gregory XIII remove ten days in 1582?', 'The Julian year was about 11 minutes too long and the error had grown.', 'Drift.'],
        ['What is a lunisolar calendar?', 'Months follow the moon, with leap months added to stay with the sun.', 'Both.'],
        ['Why did Japan switch suddenly at the end of 1872?', 'It avoided paying salaries for a 13th month in 1873.', 'Salaries.'],
        ['Why do Islamic holidays move through the seasons?', 'The Islamic calendar follows only the moon, about 354 days a year.', 'Lunar only.'],
        ['Who came to control calendars, according to Nilsson?', 'Specialists such as priests and officials, which gave them authority.', 'Calendar-makers.'],
        ['Write a short paragraph: list holidays in your country and say which follow the sun and which the moon.', 'Example: "Chuseok follows the moon; 1 January follows the sun."', 'Two calendars.']],
      pxj: [['教皇グレゴリウス13世は1582年になぜ10日をのぞいた？', 'ユリウス暦の一年が約11分長く、誤差がふくらんでいたから。', 'ずれ。'],
        ['太陰太陽暦とは？', '月は月の満ち欠けに従い、うるう月を足して太陽に合わせる。', '両方。'],
        ['日本は1872年の終わりになぜ急に切りかえた？', '1873年の13番目の月の給料をはらわずにすんだから。', '給料。'],
        ['イスラムの祝日はなぜ季節を回る？', 'イスラムの暦は月だけに従い、一年は約354日だから。', '月だけ。'],
        ['ニルソンによると、だれが暦をにぎるようになった？', '神官や役人のような専門の人。それが力をあたえた。', '暦をつくる人。'],
        ['短い段落で書く：国の祝日をあげ、どれが太陽に、どれが月に従うかを言う。', '例：「チュソクは月に、1月1日は太陽に従う。」', '二つの暦。']]
    },
    las280u5: {
      w: ['Each town kept its own sun time, so a railway line crossing many towns had to deal with dozens of local times. Timetables were confusing and errors could cause collisions. On 18 November 1883 the US and Canadian railroads switched to a few standard zones, each one hour apart.',
        'Delegates from 25 nations met in Washington in October 1884. Their Final Act records that the meridian through the Greenwich observatory was proposed as the initial meridian by 22 votes to 1 (San Domingo), with France and Brazil abstaining. The conference also proposed a universal day beginning at Greenwich midnight.',
        'China stretches across about five sun-based zones but has used one official time, Beijing time, since 1949. Choosing one time was a choice about national unity, not about where the sun stands, which shows that time zones are political decisions as well as geography.',
        null,
        'In Xinjiang in the far west, the sun can rise around 10 a.m. by Beijing time in winter. Many residents use an unofficial local time two hours behind, so a meeting time may need to say which clock is meant. Official time and lived time can split apart.'],
      wj: ['どの町も自分の太陽の時刻をもっていたので、たくさんの町を通る鉄道は、何十もの地方の時刻をあつかわなければならなかった。時刻表はわかりにくく、まちがいは衝突をおこしえた。1883年11月18日、アメリカとカナダの鉄道は、1時間ずつちがう少数の標準の時間帯に切りかえた。',
        '1884年10月、25か国の代表がワシントンに集まった。最終議定書には、グリニッジ天文台を通る子午線が、賛成22、反対1（サントドミンゴ）、フランスとブラジルは棄権で、本初子午線として提案されたと記されている。会議はまた、グリニッジの真夜中に始まる世界の一日も提案した。',
        '中国は太陽にもとづく約五つの時間帯にまたがるが、1949年から一つの公式の時刻、北京時間を使っている。一つの時刻をえらぶことは、太陽がどこにあるかではなく、国の一体についての選択だった。時間帯が地理だけでなく政治の決定でもあることを示している。',
        null,
        '西のはての新疆では、冬、北京時間で朝10時ごろに日がのぼることがある。多くの住民は2時間おそい非公式の地元の時刻を使うので、会う時刻にはどちらの時計かを言う必要があるかもしれない。公式の時刻とくらしの時刻は分かれうる。'],
      r: {
        3: ['Imagine two towns in 1870, one about 200 km east of the other at the same latitude. Each sets its clocks so that noon is when the sun is highest. When it is noon in the western town, what time is it in the eastern town?',
          'A little after noon, roughly ten minutes later, because the sun crosses the eastern town’s sky first',
          ['Exactly noon too, because the sun is overhead everywhere at once', 'A little before noon, because the sun moves from west to east', 'Midnight, because the towns are on opposite sides of the Earth'],
          'The Earth turns 360 degrees in 24 hours, so one degree of longitude equals four minutes of sun time. At mid-latitudes 200 km is roughly 2 to 3 degrees, about 8 to 12 minutes. Railways crossing many such towns needed one shared time, which is why standard zones were invented.']
      },
      rj: {
        3: ['1870年の二つの町を考えてみる。同じ緯度で、一方はもう一方の約200km東にある。どちらも、太陽がいちばん高いときを正午として時計を合わせる。西の町が正午のとき、東の町は何時？',
          '正午を少しすぎ、だいたい10分あと。太陽は東の町の空を先に通るから',
          ['同じく正午ちょうど。太陽はどこでも同時に真上にあるから', '正午の少し前。太陽は西から東へ動くから', '真夜中。二つの町は地球の反対側にあるから'],
          '地球は24時間で360度回るので、経度1度は太陽の時刻で4分にあたる。中ぐらいの緯度では200kmはだいたい2〜3度で、約8〜12分だ。こうした町をたくさん通る鉄道は一つの共通の時刻を必要とした。だから標準の時間帯が生まれた。']
      },
      x: [['What did the French delegates propose at the 1884 conference instead of Greenwich?',
          'A meridian of "absolute neutrality" that would cut no great continent and favour no single nation',
          ['The meridian of Washington, as a gift to the host', 'No prime meridian at all, only local times', 'A meridian through Mount Fuji'],
          'France argued that a neutral meridian, for example through the ocean, would be fairer. The majority chose Greenwich mainly because most of the world’s ships already used charts based on it, which shows how existing habits shape standards.'],
        ['According to the Final Act, how did the Conference propose to begin the universal day?',
          'At the moment of mean midnight at the initial meridian (Greenwich), counting the hours from zero to twenty-four',
          ['At sunrise in Washington', 'At noon in each capital city', 'At the moment the Pope rings the bell in Rome'],
          'The universal day was meant for science and communication across the world, not to replace local time in daily life. The resolution itself says it "shall not interfere with the use of local or other standard time where desirable".']],
      xj: [['1884年の会議で、フランスの代表はグリニッジのかわりに何を提案した？',
          '大きな大陸を一つも切らず、どの一国にも有利にならない「完全に中立な」子午線',
          ['開いた国へのおくりものとして、ワシントンの子午線', '本初子午線はつくらず、地方の時刻だけ', '富士山を通る子午線'],
          'フランスは、たとえば海の上を通る中立の子午線のほうが公平だと論じた。多数はおもにグリニッジをえらんだ。世界の船の多くがもうそれにもとづく海図を使っていたからだ。すでにある習慣が標準を形づくることを示している。'],
        ['最終議定書によると、会議は世界の一日をどう始めると提案した？',
          '本初子午線（グリニッジ）の平均の真夜中の瞬間に始め、時を0から24まで数える',
          ['ワシントンの日の出に', 'それぞれの首都の正午に', 'ローマで教皇が鐘を鳴らす瞬間に'],
          '世界の一日は、世界をまたぐ科学と通信のためで、毎日のくらしの地方の時刻にかわるものではなかった。決議そのものが、のぞましいところでは「地方の時刻やほかの標準の時刻を使うことをさまたげない」と言う。']],
      f: { tm: 'Example: "I looked up solar noon for my city today: 12:33. So my clock is about half an hour ahead of the sun. Korea uses UTC+9, the time of the 135th meridian, but Seoul is near 127 degrees east, about 32 minutes of sun time to the west. My lunch at 12:00 is really an 11:30 lunch by the sun."',
        tmj: '例：「今日、自分の町の南中時刻を調べた：12時33分。だからわたしの時計は太陽より約30分進んでいる。韓国は UTC+9、つまり東経135度の時刻を使うが、ソウルは東経127度ぐらいで、太陽の時刻で約32分西にある。12時の昼ごはんは、太陽では11時半の昼ごはんだ。」',
        refs: ['I. R. Bartky (2000), Selling the True Time: Nineteenth-Century Timekeeping in America, Stanford University Press', 'P. Galison (2003), Einstein’s Clocks, Poincaré’s Maps: Empires of Time, W. W. Norton', 'V. Ogle (2015), The Global Transformation of Time, 1870–1950, Harvard University Press'] },
      ...RD(src('International Conference Held at Washington for the Purpose of Fixing a Prime Meridian and a Universal Day (1884), Protocol of the session of October 1 (opening addresses)', 'ワシントンでの本初子午線と世界の一日を定める国際会議（1884年）、10月1日の会の議事録（開会のあいさつ）', GB(17759), 21,
          'Which nations sent delegates? What does the opening address say the conference is meant to decide, and why now?',
          'どの国が代表を送った？ 開会のあいさつは、会議が何を決めるためのものだと言い、なぜいまなのか？'),
        src('The same Protocols, session of October 6, 1884: the French motion for a neutral meridian and the first replies (about the first third of the session)', '同じ議事録の1884年10月6日の会：中立の子午線を求めるフランスの動議と最初の答え（会のはじめの3分の1ほど）', GB(17759), 50,
          'Copy the French motion. What arguments do the French delegates give, and how do the American and British delegates answer? Which side do you find stronger, and why?',
          'フランスの動議を書きうつす。フランスの代表はどんな理由をあげ、アメリカとイギリスの代表はどう答える？ どちらを強いと思い、それはなぜ？'),
        src('The same Protocols, session of October 22, 1884, and the Final Act', '同じ議事録の1884年10月22日の会と最終議定書', GB(17759), 25,
          'List the seven resolutions. Which passed unanimously, and which nations voted against or abstained on resolution II? Why might they have done so?',
          '七つの決議をあげる。どれが全会一致で通り、決議 II にはどの国が反対・棄権した？ なぜそうしたのかもしれない？'),
        tb('as', '4.3', 'Keeping Time', '4-3-keeping-time', 13,
          'What is the difference between apparent solar time, mean solar time and standard time? Why is there an International Date Line?',
          '視太陽時、平均太陽時、標準時はどうちがう？ なぜ日付変更線がある？')),
      px: [['Why did American railroads adopt standard time in 1883?', 'Dozens of local times made timetables a nightmare.', 'Railways.'],
        ['What was decided in 1884?', 'Greenwich was proposed as the world’s prime meridian.', 'Washington.'],
        ['Which nation voted against Greenwich, and which abstained?', 'San Domingo voted against; France and Brazil abstained.', '22–1–2.'],
        ['Why did noon come earlier in a town farther east?', 'The sun is highest there first, about four minutes earlier per degree.', 'Four minutes.'],
        ['What does China’s single time zone show?', 'Time zones are political decisions, not only geography.', 'Beijing time.'],
        ['Write a short paragraph: find solar noon where you live and compare it with 12:00 on your clock.', 'Example: "Solar noon here is 12:33, so my clock runs ahead of the sun."', 'Sun vs clock.']],
      pxj: [['アメリカの鉄道はなぜ1883年に標準時を取り入れた？', '何十もの地方の時刻で、時刻表が悪夢になったから。', '鉄道。'],
        ['1884年に何が決まった？', 'グリニッジが世界の本初子午線として提案された。', 'ワシントン。'],
        ['どの国がグリニッジに反対し、どの国が棄権した？', 'サントドミンゴが反対し、フランスとブラジルが棄権した。', '22対1、棄権2。'],
        ['東の町ではなぜ正午が早く来た？', '太陽がそこで先にいちばん高くなるから。経度1度で約4分早い。', '4分。'],
        ['中国の一つの時間帯は何を示す？', '時間帯は地理だけでなく政治の決定でもある。', '北京時間。'],
        ['短い段落で書く：住む所の南中時刻を調べ、時計の12時とくらべる。', '例：「ここの南中は12時33分なので、時計は太陽より進んでいる。」', '太陽と時計。']]
    },
    las280u6: {
      w: [null,
        'Volunteers wore a "perceptual chronometer" on the wrist, which flashed a number too fast to read under normal conditions. If time really slowed down for the brain during the fall, they should have been able to read it in mid-air.',
        null,
        'After landing, participants watched someone else fall and used a stopwatch to recreate both falls. They judged their own fall to have lasted 36 percent longer than the falls they watched, although the real fall took about 2.5 seconds.',
        'Maister argued that "unoccupied time feels longer than occupied time": when nothing fills a wait, we attend to time itself. William James had made the same observation in 1890: a stretch "empty of experiences seems long in passing".'],
      wj: [null,
        '参加者は手首に「知覚クロノメーター」をつけた。これはふつうでは読めないほど速く数字を点滅させる。もし落ちるあいだに脳にとって時間が本当にゆっくりになるなら、空中でそれを読めるはずだった。',
        null,
        '着地したあと、参加者はほかの人が落ちるのを見て、ストップウォッチで両方の落下を再現した。本当の落下は約2.5秒だったのに、自分の落下は見た落下より36％長かったと判断した。',
        'マイスターは「何もしていない時間は、何かしている時間より長く感じる」と論じた。待ち時間を何もうめないと、わたしたちは時間そのものに注意を向ける。ウィリアム・ジェイムズは1890年に同じことを見ていた：経験のない時間は「過ぎるあいだは長く感じる」。'],
      r: {
        0: ['A friend tells you: "In the car accident everything went in slow motion, so my brain must have been working faster than usual." What does the 2007 free-fall study suggest?',
          'Fear probably made the memory richer, so the event feels longer looking back, but the brain did not actually see more or faster',
          ['The friend is right: fear doubles the speed of perception', 'The friend is lying, because no one remembers accidents', 'Time itself slowed down near the accident'],
          'In the study, falling participants could not read numbers flashing too fast for normal vision, so their perception had not sped up. Yet they remembered their own fall as much longer. Stetson, Fiesta and Eagleman concluded that time-slowing is "a function of recollection, not perception".'],
        2: ['You run a small clinic where patients complain about a 20-minute wait, even though the doctors cannot see them sooner. Based on the Houston airport story and Maister’s idea, what is the cheapest change likely to reduce complaints?',
          'Fill the wait: for example, take patients’ measurements or give them a health form to complete while they wait, and tell them roughly how long it will be',
          ['Hide the clock so patients cannot check the time', 'Make the chairs less comfortable so people leave sooner', 'Ask patients to arrive 20 minutes later without telling them why'],
          'At Houston, longer walking with no extra speed made complaints almost disappear, because the wait became occupied time. Maister also argued that uncertain and unexplained waits feel longer than known, explained ones.']
      },
      rj: {
        0: ['友だちが「車の事故のとき、すべてがスローモーションだった。だから脳はいつもより速く働いていたはずだ」と言う。2007年の落下の研究は何を示す？',
          'こわさで記憶がゆたかになったので、ふり返ると出来事は長く感じるが、脳が本当に多く、速く見ていたわけではないらしい',
          ['友だちは正しい：こわさは知覚の速さを2倍にする', '友だちはうそをついている。事故はだれも覚えていないから', '事故の近くで時間そのものがゆっくりになった'],
          '研究では、落ちる参加者は、ふつうの目には速すぎる点滅の数字を読めなかったので、知覚は速くなっていなかった。それでも自分の落下をずっと長く覚えていた。ステットソン、フィエスタ、イーグルマンは、時間がゆっくりになるのは「知覚ではなく、思い出すことの働きだ」と結論した。'],
        2: ['小さな診療所を開いていて、医者がそれより早くみられないのに、患者が20分の待ち時間に文句を言うとする。ヒューストンの空港の話とマイスターの考えから、文句をへらしそうないちばん安い変え方は？',
          '待ち時間をうめる：たとえば待つあいだに体の測定をしたり、健康の用紙を書いてもらったりし、だいたいどれだけかかるかを伝える',
          ['患者が時刻を見られないよう時計をかくす', '人が早く帰るように、いすを座りにくくする', 'わけを言わずに、20分おそく来るよう患者にたのむ'],
          'ヒューストンでは、速さは同じで歩く時間を長くしただけで文句はほとんど消えた。待ち時間が何かをしている時間になったからだ。マイスターはまた、わからない、説明のない待ち時間は、わかっている、説明された待ち時間より長く感じると論じた。']
      },
      x: [['In the 2007 study, how long did the free fall actually last, and from what height?',
          'About 2.5 seconds, falling 31 meters into a net',
          ['About 10 seconds, from 100 meters', 'Half a second, from 3 meters', 'About one minute, from an airplane'],
          'The fall from the "Suspended Catch Air Device" tower was real and frightening, which is what the researchers needed. A short, measurable event let them compare remembered duration with what participants could actually see.'],
        ['What does William James mean by calling the present we actually experience "no knife-edge, but a saddle-back"?',
          'The felt present has a short breadth of its own, a few seconds in which we hear a whole bar of music or phrase at once',
          ['The present is infinitely thin, as Augustine argued', 'The present is the same as the whole day', 'We cannot experience the present at all'],
          'James named this the "specious present". It explains how we hear a melody rather than separate notes. Augustine’s instant without length is a logical point; James describes the lived present that psychology can measure.']],
      xj: [['2007年の研究で、自由落下は実際にどれだけ続き、どの高さからだった？',
          '約2.5秒、31メートルからネットに落ちた',
          ['約10秒、100メートルから', '0.5秒、3メートルから', '約1分、飛行機から'],
          '「SCAD」という塔からの落下は本当にこわいもので、それこそ研究者が必要としたものだった。短く測れる出来事なので、覚えている長さと、参加者が実際に見られたものをくらべられた。'],
        ['ウィリアム・ジェイムズが、実際に経験する現在を「ナイフの刃ではなく鞍」とよぶのはどういう意味？',
          '感じる現在には数秒の幅があり、その中で音楽の一小節や一つの句を一度に聞く',
          ['アウグスティヌスが論じたように、現在は限りなくうすい', '現在は一日全体と同じ', 'わたしたちは現在をまったく経験できない'],
          'ジェイムズはこれを「見かけの現在」とよんだ。これで、ばらばらの音でなくメロディーが聞こえるわけが説明できる。アウグスティヌスの長さのない瞬間は論理の点で、ジェイムズは心理学が測れる生きた現在をえがく。']],
      f: { tm: 'Example: "Line at the post office, Tuesday 17:10. With nothing to do, it felt like 15 minutes; the real time was 7 minutes. On Thursday at the bank I read a chapter on my phone; it felt like 5 minutes and was 9. The same length of wait felt shorter when it was occupied, just as Maister said."',
        tmj: '例：「火曜17時10分、郵便局の列。何もすることがなく、15分に感じたが、本当は7分だった。木曜は銀行で電話で一章を読んだ。5分に感じたが9分だった。同じぐらいの待ち時間でも、何かしていると短く感じた。マイスターの言うとおりだ。」',
        refs: ['D. H. Maister (1985), The Psychology of Waiting Lines, in J. A. Czepiel et al. (eds), The Service Encounter, Lexington Books', 'A. Stone (2012), Why Waiting Is Torture, The New York Times, 18 August', 'M. Wittmann (2016), Felt Time: The Psychology of How We Perceive Time, MIT Press'] },
      ...RD(src('C. Stetson, M. P. Fiesta and D. M. Eagleman, "Does Time Really Slow Down during a Frightening Event?", PLoS ONE 2(12) (2007), the whole article', 'C・ステットソン、M・P・フィエスタ、D・M・イーグルマン「こわい出来事のあいだ、時間は本当にゆっくりになるのか」（2007年）の全文', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0001295', 25,
          'How did the researchers test perception during the fall, and what did they find? How did they measure remembered duration? Copy their conclusion about "recollection, not perception".',
          '研究者は落ちるあいだの知覚をどう試し、何を見つけた？ 覚えている長さをどう測った？「知覚ではなく、思い出すこと」についての結論を書きうつす。'),
        src('William James, The Principles of Psychology, Vol. 1 (1890), Chapter XV "The Perception of Time", from the beginning to the passage on times "empty of experiences"', 'ウィリアム・ジェイムズ『心理学原理』第1巻（1890年）第15章「時間の知覚」、はじめから経験の「ない」時間についての所まで', GB(57628), 38,
          'What is the "specious present", and about how long is it? Why do we have "no sense for empty time"? Copy the sentence about time "filled with varied and interesting experiences".',
          '「見かけの現在」とは何で、だいたいどれだけの長さ？ なぜわたしたちには「からの時間を感じる感覚がない」？「さまざまでおもしろい経験で満たされた」時間についての文を書きうつす。'),
        tb('ps', '14.1', 'What Is Stress?', '14-1-what-is-stress', 26,
          'What is the fight-or-flight response? Which bodily changes during fear might make a moment more memorable?',
          '闘争・逃走反応とは？ こわいときのどんな体の変化が、その瞬間を覚えやすくするかもしれない？')),
      px: [['What did Eagleman’s falling experiment show?', 'Fear makes memories richer, so the event feels longer afterward, but perception does not slow.', 'Memory.'],
        ['How did the study test perception?', 'Volunteers tried to read numbers flashing too fast to read normally.', 'A wrist display.'],
        ['How much longer did people judge their own fall?', 'About 36 percent longer than others’ falls.', 'A third.'],
        ['Why did complaints drop at the Houston airport?', 'Passengers walked longer, so the wait was occupied, not idle.', 'Walking.'],
        ['What did Maister write in 1985?', 'Unoccupied time feels longer than occupied time.', 'Idle time.'],
        ['Write a short paragraph: describe a wait, how long it felt, and how long it really was.', 'Example: "The post office line felt like 15 minutes but was 7."', 'Felt vs real.']],
      pxj: [['イーグルマンの落下の実験は何を示した？', 'こわさは記憶をゆたかにするので、あとで長く感じるが、知覚はゆっくりにならない。', '記憶。'],
        ['研究は知覚をどう試した？', 'ふつうは読めないほど速く点滅する数字を読もうとした。', '手首の表示。'],
        ['人は自分の落下をどれだけ長く判断した？', 'ほかの人の落下より約36％長く。', '3分の1。'],
        ['ヒューストンの空港で文句がへったのはなぜ？', '乗客が長く歩いたので、待ち時間が何もない時間でなくなった。', '歩く。'],
        ['マイスターは1985年に何を書いた？', '何もしていない時間は、何かしている時間より長く感じる。', '何もない時間。'],
        ['短い段落で書く：待った時のこと、どれだけ長く感じたか、本当はどれだけだったかをえがく。', '例：「郵便局の列は15分に感じたが7分だった。」', '感じと本当。']]
    },
    las280u7: {
      w: ['In 1877 Paul Janet proposed that the apparent length of a year is proportional to the whole life lived so far. As William James summarized it, "a child of 10 feels a year as 1/10 of his whole life—a man of 50 as 1/50". James accepted that this "roughly expresses the phenomena" but doubted that it explained them.',
        'James argued that "the foreshortening of the years as we grow older is due to the monotony of memory’s content". Routine days leave few distinct memories, and when we look back, a period with few memories seems short.',
        null,
        'Childhood is full of firsts: the first day at school, the first friend, the first trip alone. Each new experience is encoded as a separate memory. In James’s words, in youth "we may have an absolutely new experience, subjective or objective, every hour of the day".',
        'If routine shrinks remembered time, novelty stretches it. New places, skills, people and even new routes to work create memory markers, so a year with many of them looks longer when we look back. Spacing and variety also help memory itself, as the textbook on enhancing memory explains.'],
      wj: ['1877年、ポール・ジャネは、一年の見かけの長さは、それまで生きた人生全体に比例すると考えた。ウィリアム・ジェイムズのまとめでは「10歳の子どもは一年を人生全体の1/10と感じ、50歳の人は1/50と感じる」。ジェイムズは、これが「おおまかに現象を表す」とみとめたが、説明になるかはうたがった。',
        'ジェイムズは「年をとるにつれて年月がちぢんで見えるのは、記憶の中身が単調になるからだ」と論じた。決まりきった日は、はっきりした記憶をあまり残さず、ふり返ると、記憶の少ない期間は短く見える。',
        null,
        '子ども時代は初めてのことでいっぱいだ：学校の最初の日、最初の友だち、一人での最初の旅。新しい経験は一つずつ別の記憶として残る。ジェイムズの言葉では、若いころは「一日の一時間ごとに、まったく新しい経験をする」ことがある。',
        '決まりきった日々が思い出の時間をちぢめるなら、新しさはそれをのばす。新しい場所、技、人、通勤の新しい道さえも、記憶のしるしをつくるので、それが多い一年はふり返ると長く見える。教科書の記憶を強める節が説明するように、間をあけることと変化は、記憶そのものも助ける。'],
      r: {
        2: ['You spend one week travelling in a country you have never visited. While it is happening, the week flies by. A month later, it feels as if that week lasted much longer than an ordinary week at home. What best explains this?',
          'The holiday paradox: new experiences make time pass quickly in the moment but leave many memories, so the week seems long looking back',
          ['Jet lag permanently slows the brain’s clock', 'Travel weeks really contain more hours', 'People always exaggerate holidays to impress friends'],
          'James described it in 1890: "a time filled with varied and interesting experiences seems short in passing, but long as we look back", while a time "empty of experiences seems long in passing, but in retrospect short". Felt time in the moment and remembered time follow different rules.']
      },
      rj: {
        2: ['行ったことのない国を一週間旅したとする。旅のあいだ、その週はあっというまにすぎる。一か月後には、その週が家でのふつうの一週間よりずっと長かったように感じる。いちばんよい説明は？',
          '休暇のパラドックス：新しい経験は、そのときは時間を速く過ぎさせるが、たくさんの記憶を残すので、ふり返るとその週は長く見える',
          ['時差ぼけで脳の時計がずっとおそくなる', '旅の週には本当に多くの時間がある', '人はいつも友だちに見せるために休みを大げさに言う'],
          'ジェイムズは1890年にこれをえがいた：「さまざまでおもしろい経験で満たされた時間は、過ぎるあいだは短く、ふり返ると長い」。そして経験の「ない」時間は「過ぎるあいだは長く、ふり返ると短い」。そのときに感じる時間と、思い出す時間は、ちがう決まりに従う。']
      },
      x: [['Which story does James quote to show that a period full of events can feel both very long and very short?',
          'Anton in Von Holtei’s novel, who says seven years away feel "more like seventy", yet the church tower makes it seem he was "hardly seven days away"',
          ['Rip Van Winkle, who slept for twenty years', 'Odysseus, who took ten years to return home', 'A sailor who forgot the date at sea'],
          'Thinking of his wandering life, Anton recalls many memories and the time swells; looking at the unchanged tower, only one old image returns and the time shrinks. The amount of memory awakened decides how long a stretch seems.'],
        ['What did James think of Janet’s proportional law?',
          'That it roughly fits the facts but cannot be a basic law of the mind; most of the effect comes from the monotony of memory in later life',
          ['That it was completely correct and needed no explanation', 'That it was false because years feel longer as we age', 'That it applied only to children under ten'],
          'James separates describing a pattern from explaining it. A formula can match observations without telling us the mechanism, and he proposes memory as the mechanism.']],
      xj: [['事件の多い時期が、とても長くも、とても短くも感じられることを示すのに、ジェイムズはどの話を引く？',
          'フォン・ホルタイの小説のアントン。家をはなれた7年は「70年のように」感じるのに、教会の塔を見ると「7日もはなれていなかった」ように思える',
          ['20年ねむったリップ・ヴァン・ウィンクル', '家に帰るのに10年かかったオデュッセウス', '海の上で日付を忘れた船乗り'],
          'さすらいの生活を思うと、アントンにはたくさんの記憶がよみがえり、時間はふくらむ。変わらない塔を見ると、古い像が一つだけもどり、時間はちぢむ。よみがえる記憶の量が、期間の長さの感じを決める。'],
        ['「年をとると1年が短いのは、人生の中の割合が小さくなるから」というジャネの説を、ジェイムズはどう考えた？',
          'おおまかに事実に合うが、心の基本の法則ではありえない。効果の多くは、年をとってからの記憶の単調さから来る',
          ['完全に正しく、説明は要らない', '年をとると年月は長く感じるので、まちがい', '10歳より下の子どもにだけあてはまる'],
          'ジェイムズは、型をえがくことと説明することを分ける。式は観察に合っても、しくみは教えない。彼はしくみとして記憶をあげる。']],
      f: { tm: 'Example: "Change: I walked home through the market instead of taking the bus, four days this week. Friday note: I remember the fish seller who sang, the rain on Wednesday under the awning, and a new noodle stall. Of my bus rides last week I remember nothing. This week feels longer, in a good way."',
        tmj: '例：「変えたこと：今週4日、バスに乗るかわりに市場を通って歩いて帰った。金曜のメモ：歌う魚屋さん、水曜にひさしの下で見た雨、新しいめん屋の屋台を覚えている。先週のバスのことは何も覚えていない。今週は、よい意味で長く感じる。」',
        refs: ['P. Janet (1877), Une illusion d’optique interne, Revue philosophique 3', 'W. J. Friedman and S. M. J. Janssen (2010), Aging and the Speed of Time, Acta Psychologica 134(2)', 'C. Hammond (2012), Time Warped: Unlocking the Mysteries of Time Perception, Canongate'] },
      ...RD(src('William James, The Principles of Psychology, Vol. 1 (1890), Chapter XV "The Perception of Time", from "From this we pass naturally" to the end of the chapter', 'ウィリアム・ジェイムズ『心理学原理』第1巻（1890年）第15章「時間の知覚」、「ここから自然に」から章の終わりまで', GB(57628), 42,
          'Copy the two sentences in italics about time "filled with varied and interesting experiences" and about time seeming "shorter as we grow older". How does James explain the second? What does he mean by "the feeling of past time is a present feeling"?',
          '「さまざまでおもしろい経験で満たされた」時間と、「年をとるにつれ短く見える」時間についての、斜体の二つの文を書きうつす。ジェイムズは二つめをどう説明する？「過ぎた時間の感じは、いまの感じだ」とはどういう意味？'),
        tb('ps', '8.4', 'Ways to Enhance Memory', '8-4-ways-to-enhance-memory', 11,
          'Which strategies does the section recommend? Which of them could also make a year feel fuller when you look back?',
          'この節はどんな方法をすすめる？ そのうちどれが、ふり返ったときに一年をより満ちたものに感じさせうる？'),
        qp('ps', 8, 'pa', 'Answer two personal application questions, then list five "firsts" from the past year and five routines you could change next month.', '自分にあてはめる問いを二つ答え、この一年の「初めて」を五つと、来月変えられる決まりきったことを五つあげる。')),
      px: [['What was Paul Janet’s proportional view?', 'Each year is a smaller share of life as we age, so it feels shorter.', '1/10 and 1/50.'],
        ['What is the memory explanation?', 'Routine creates fewer distinct memories, so periods feel shorter looking back.', 'Monotony.'],
        ['What is the holiday paradox?', 'A holiday flies by while happening but feels long afterward.', 'Two rules.'],
        ['Why are childhood years full of memory markers?', 'They are full of firsts.', 'Firsts.'],
        ['How can you make your years feel fuller?', 'Add novelty: new places, skills, people and routes.', 'Change routine.'],
        ['Write a short paragraph: change one routine this week and note what you remember at the end.', 'Example: "Walking through the market gave me three new memories."', 'Markers.']],
      pxj: [['ポール・ジャネの比例の見方とは？', '年をとると一年が人生の小さな割合になるので短く感じる。', '1/10と1/50。'],
        ['記憶による説明とは？', '決まりきった日々ははっきりした記憶をあまりつくらないので、ふり返ると短く感じる。', '単調さ。'],
        ['休暇のパラドックスとは？', '休みは過ぎるあいだは速いが、あとで長く感じる。', '二つの決まり。'],
        ['子ども時代の年はなぜ記憶のしるしでいっぱい？', '初めてのことでいっぱいだから。', '初めて。'],
        ['一年をより満ちたものに感じるには？', '新しさを足す：新しい場所、技、人、道。', '決まりを変える。'],
        ['短い段落で書く：今週決まりを一つ変え、週の終わりに覚えていることを書く。', '例：「市場を歩くと新しい記憶が三つできた。」', 'しるし。']]
    },
    las280u8: {
      w: [null,
        'Factories needed many workers to start and stop together, so employers introduced clocks, bells, fines for lateness and pay by the hour. In Hard Times (1854) Dickens pictured the factory town Coketown, where "every day was the same as yesterday and to-morrow, and every year the counterpart of the last and the next".',
        'Sanford DeVoe and Jeffrey Pfeffer found that people paid by the hour were more likely to think of their time in money terms, and less willing to give time to volunteering without pay. How we are paid can change how we value an hour.',
        'In his 1748 "Advice to a Young Tradesman", Franklin wrote "Remember that time is money", arguing that an idle half day costs not only what one spends but also what one could have earned. The phrase later became a motto of commercial life.',
        'Schools trained children for the new discipline: bells, timetables and rewards for punctuality. Dickens’s schoolmaster Gradgrind demands "Now, what I want is, Facts", a satire of education that treats children as material to be shaped efficiently.'],
      wj: [null,
        '工場は多くの働き手が一緒に始めて一緒に終えることを必要としたので、やとう人は時計、鐘、おくれへの罰金、時間ごとの給料を取り入れた。ディケンズは『ハード・タイムズ』（1854年）で工場の町コークタウンをえがいた。そこでは「どの日も昨日とも明日とも同じで、どの年も去年とも来年ともそっくり」だった。',
        'サンフォード・ドゥヴォーとジェフリー・フェファーは、時間ごとに給料をもらう人は、自分の時間をお金で考えやすく、お金なしでボランティアに時間をあげたがらないことを見つけた。給料のもらい方が、一時間の値打ちの感じ方を変えうる。',
        'フランクリンは1748年の「若い商人への助言」で「時は金なりということを忘れるな」と書き、なまけた半日は、使ったお金だけでなく、かせげたはずのお金も失うと論じた。この言葉はのちに商いの生活の合言葉になった。',
        '学校は子どもを新しい規律に向けて訓練した：鐘、時間割、時間を守ったごほうび。ディケンズの校長グラッドグラインドは「さて、わたしが求めるのは事実だ」と言う。子どもを効率よく形づくる材料としてあつかう教育への風刺だ。'],
      r: {
        0: ['A village baker starts work at night, takes the bread out when it is done, sometimes after four hours and sometimes after six, then rests. A factory worker in the next town clocks in at 7:00 and out at 19:00, whatever is finished. What best describes the baker’s way of working?',
          'Task-orientation: work is measured by the job to be done, not by hours on a clock',
          ['Clock discipline: work is fixed by the hours on a time card', 'Hourly pay: each hour is sold at a set price', 'Unemployment: the baker has no regular job'],
          'The historian E. P. Thompson called this "task-orientation" and argued that it was usual among farmers, fishers and craftspeople before industrial work. Factories replaced it with time-orientation, in which the hour itself is what is bought and sold.']
      },
      rj: {
        0: ['村のパン屋は夜に仕事を始め、パンが焼けたら、4時間のときも6時間のときも取り出し、それから休む。となり町の工場の働き手は、何が終わっていても7時に入り19時に出る。パン屋の働き方をいちばんよく表すのは？',
          '仕事志向：仕事を時計の時間ではなく、すべき仕事で測る',
          ['時計の規律：働く時間をタイムカードの時間で決める', '時間給：一時間ごとに決まった値で売る', '失業：パン屋には決まった仕事がない'],
          '歴史家 E・P・トンプソンはこれを「仕事志向」とよび、工業の仕事の前の農民・漁師・職人にふつうだったと論じた。工場はそれを時間志向に置きかえた。そこでは時間そのものが売り買いされる。']
      },
      x: [['What "strange delusion" does Paul Lafargue say possesses the working classes in The Right to Be Lazy (1883)?',
          'The love of work, "the furious passion for work", which he blames for exhausting workers and their families',
          ['The love of money, which makes them gamble', 'The fear of machines, which makes them break factories', 'The love of holidays, which makes them lazy'],
          'Lafargue, Marx’s son-in-law, turned Franklin’s ideal upside down. He argued that with machines, work could be cut to about three hours a day, leaving the rest for leisure. His tone is deliberately provocative, so read it as an argument to test, not a report.'],
        ['How does Dickens describe the rhythm of Coketown in Hard Times?',
          '"Every day was the same as yesterday and to-morrow, and every year the counterpart of the last and the next"',
          ['Every day brought a new festival and a new market', 'The town followed the seasons of the harvest', 'People worked only when they felt inspired'],
          'The steam engine’s piston works "monotonously up and down, like the head of an elephant in a state of melancholy madness". Dickens shows clock time not as a neutral measure but as a way of life that flattens days into sameness.']],
      xj: [['ポール・ラファルグは『怠ける権利』（1883年）で、働く人々をどんな「奇妙な思いこみ」がとらえていると言う？',
          '働くことへの愛、「働くことへのはげしい情熱」。それが働く人とその家族をつかれさせると責める',
          ['お金への愛。それでかけごとをする', '機械へのおそれ。それで工場をこわす', '休みへの愛。それでなまける'],
          'マルクスの娘婿ラファルグは、フランクリンの理想をひっくり返した。機械があれば仕事は一日3時間ぐらいにへらせ、残りを楽しみにあてられると論じた。調子はわざと挑発的なので、報告ではなく、確かめるべき主張として読む。'],
        ['ディケンズは『ハード・タイムズ』でコークタウンのリズムをどうえがく？',
          '「どの日も昨日とも明日とも同じで、どの年も去年とも来年ともそっくり」',
          ['毎日、新しい祭りと新しい市が来た', '町は取り入れの季節に従った', '人はやる気が出たときだけ働いた'],
          '蒸気機関のピストンは「ゆううつな狂気にとらわれた象の頭のように、単調に上下する」。ディケンズは、時計の時間を中立の物差しではなく、日々を同じものにならしてしまう生き方として示す。']],
      f: { tm: 'Example: "Activity: making kimchi with my mother on Sunday. We did not watch the clock; we stopped when the cabbage was salted, then when the paste tasted right. It took most of the afternoon, but it did not feel like \'hours spent\'. On weekdays I check the time every half hour. Task time felt fuller and less tiring."',
        tmj: '例：「活動：日曜に母とキムチをつけた。時計は見ず、白菜に塩がまわったらやめ、次にたれの味が合ったらやめた。午後のほとんどがかかったが、『時間を使った』感じはしなかった。平日は30分ごとに時刻を見る。仕事で測る時間のほうが満ちていて、つかれにくかった。」',
        refs: ['E. P. Thompson (1967), Time, Work-Discipline, and Industrial Capitalism, Past & Present 38', 'S. E. DeVoe and J. Pfeffer (2007), Hourly Payment and Volunteering: The Effect of Organizational Practices on Decisions about Time Use, Academy of Management Journal 50(4)', 'B. Franklin (1748), Advice to a Young Tradesman, Written by an Old One'] },
      ...RD(src('Charles Dickens, Hard Times (1854), Book the First, Chapters I–V ("The One Thing Needful" to "The Key-note")', 'チャールズ・ディケンズ『ハード・タイムズ』（1854年）第1部第1〜5章（「ただ一つ要るもの」から「基調」まで）', GB(786), 62,
          'Copy Gradgrind’s opening demand for "Facts". How does Dickens make Coketown’s time feel? Find two images of machines or monotony, and say what they suggest about factory time.',
          '「事実」を求めるグラッドグラインドの最初の言葉を書きうつす。ディケンズはコークタウンの時間をどう感じさせる？ 機械や単調さの像を二つ見つけ、工場の時間について何を示すかを言う。'),
        src('Paul Lafargue, The Right to Be Lazy (1883, trans. C. H. Kerr), Chapters I–III', 'ポール・ラファルグ『怠ける権利』（1883年、C・H・カー英訳）第1〜3章', GB(52984), 74,
          'What is the "strange delusion"? What does Lafargue say about laws limiting factory work to twelve hours? What is his three-hour proposal, and which of his arguments still seem strong or weak today?',
          '「奇妙な思いこみ」とは何？ 工場の仕事を12時間にかぎる法律について、ラファルグは何と言う？ 3時間の提案とは何で、どの主張がいまも強く、または弱く見える？'),
        tb('so', '18.1', 'Economic Systems', '18-1-economic-systems', 40,
          'How did the Industrial Revolution change where and how people worked? Using the passage on factory assembly lines, explain why factory work needed clock time more than farm work did.',
          '産業革命は、人がどこでどう働くかをどう変えた？ 工場の流れ作業のくだりを使い、なぜ工場の仕事が畑の仕事より時計の時間を必要としたかを説明する。')),
      px: [['What is task-orientation?', 'Work measured by the job to be done, not by hours.', 'The task.'],
        ['How did factories change time?', 'They used clocks, bells and fines, and paid for hours.', 'Bells.'],
        ['What did DeVoe and Pfeffer find in 2007?', 'Hourly-paid people think of time more as money and volunteer less.', 'Hourly pay.'],
        ['What did Franklin write in 1748?', 'Remember that time is money.', 'Advice.'],
        ['What did Lafargue propose?', 'Working about three hours a day and using machines to free the rest.', 'Leisure.'],
        ['Write a short paragraph: measure one activity by the task, not the clock, and say how it felt.', 'Example: "Making kimchi until it tasted right felt fuller than clock time."', 'Task time.']],
      pxj: [['仕事志向とは？', '時間ではなく、すべき仕事で測る仕事。', '仕事。'],
        ['工場は時間をどう変えた？', '時計、鐘、罰金を使い、時間に給料をはらった。', '鐘。'],
        ['ドゥヴォーとフェファーは2007年に何を見つけた？', '時間給の人は時間をお金で考えやすく、ボランティアをへらす。', '時間給。'],
        ['フランクリンは1748年に何を書いた？', '時は金なりということを忘れるな。', '助言。'],
        ['ラファルグは何を提案した？', '一日3時間ぐらい働き、機械で残りを自由にする。', '楽しみ。'],
        ['短い段落で書く：一つの活動を時計でなく仕事で測り、どう感じたかを言う。', '例：「味が合うまでキムチをつけるのは、時計の時間より満ちていた。」', '仕事の時間。']]
    },
    las280u9: {
      w: ['Robert Levine and Ara Norenzayan’s teams timed people walking alone over 60 feet (about 18 m) downtown, timed postal clerks selling a stamp, and checked the accuracy of 15 public bank clocks in each country’s main city. Using three simple measures, rather than asking opinions, made the countries comparable.',
        'Across the 31 countries, a faster pace went with richer economies, colder climates and more individualistic cultures. These are correlations: they show which features travel together, not that wealth or cold weather by itself makes people hurry.',
        'In event time, activities begin when people are ready and end when the business is finished, as in many gatherings where the meeting starts once everyone has greeted each other. Clock time schedules events by the hour. Most people use both, depending on the setting.',
        'Switzerland came first overall, with Ireland, Germany and Japan close behind; Mexico, Indonesia and Brazil were among the slowest. Swiss public clocks were the most accurate, which fits a culture famous for watchmaking and punctual trains.',
        null],
      wj: ['ロバート・レヴィンとアラ・ノレンザヤンのチームは、それぞれの国の大きな町の中心で、一人で歩く人が60フィート（約18m）を歩く時間、郵便局の係が切手を売る時間を測り、銀行の15の公共の時計の正確さを調べた。意見を聞くのでなく、三つの簡単な物差しを使ったので、国どうしをくらべられた。',
        '31か国では、速いテンポは、ゆたかな経済、寒い気候、個人主義の文化と一緒に見られた。これらは相関だ：どの特徴が一緒に動くかを示すが、富や寒さだけで人がいそぐとは示さない。',
        '出来事の時間では、活動は人の準備ができたときに始まり、用事が終わったときに終わる。たとえば多くの集まりでは、みんながあいさつを終えてから会が始まる。時計の時間は出来事を時刻で決める。たいていの人は場面によって両方を使う。',
        '全体ではスイスが1位で、アイルランド、ドイツ、日本がすぐあとに続いた。メキシコ、インドネシア、ブラジルはおそいほうだった。スイスの公共の時計がいちばん正確で、時計づくりと時間どおりの列車で知られる文化に合う。',
        null],
      r: {
        4: ['A student used to strict clock time is invited to a family dinner "at seven" while studying abroad. The guests arrive around eight, the meal starts at nine, and nobody apologizes. The student feels disrespected. What is the most useful way to understand the situation?',
          'The hosts are probably following event time, where starting when people are ready is normal and polite; the student can ask friends what "seven" usually means there',
          ['The hosts are being deliberately rude to the foreign student', 'Everyone in that country is always late for everything', 'The student should leave at eight to show that clock time is correct'],
          'Levine noted that when clock time and event time meet, each side can misread the other: a visitor may see lateness as rude, while the host sees rushing as cold. Asking about local expectations turns a conflict into knowledge.']
      },
      rj: {
        4: ['きびしい時計の時間になれた学生が、留学先で「7時に」家族の夕食にまねかれる。客は8時ごろに来て、食事は9時に始まり、だれもあやまらない。学生は軽んじられたと感じる。この場面のいちばん役立つ理解は？',
          'たぶん主人は出来事の時間に従っていて、そこでは人の準備ができてから始めるのがふつうで礼儀正しい。学生は、そこで「7時」がふつう何を意味するか友だちに聞ける',
          ['主人は外国の学生にわざと失礼にしている', 'その国のだれもが、いつも何にでもおくれる', '時計の時間が正しいと示すため、学生は8時に帰るべき'],
          'レヴィンは、時計の時間と出来事の時間が出会うと、どちらの側も相手を読みちがえうると記した：訪れた人はおくれを失礼と見て、主人はいそぐことを冷たいと見る。その土地の期待をたずねると、ぶつかり合いが知識に変わる。']
      },
      x: [['In Democracy in America (1840), what example does Tocqueville give of American restlessness?',
          'A man builds a house to spend his old age in and sells it before the roof is on',
          ['A man refuses to move from the house of his grandfather', 'Farmers wait patiently for seven harvests before selling land', 'Merchants close their shops for a month each summer'],
          'Tocqueville linked this hurry to the "pursuit of worldly welfare" and to equality: when every career is open to everyone, people feel they must race to grasp chances in a short life. He saw a fast pace as a product of a social system, not of national character alone.'],
        ['Which of Hofstede’s cultural dimensions, described in the management textbook, deals most directly with time?',
          'Long-term versus short-term orientation: whether a society focuses on future rewards or on the past and present',
          ['Power distance', 'Masculinity versus femininity', 'Indulgence versus restraint'],
          'Long-term orientation concerns persistence, saving and planning ahead. It is a different question from pace: a culture can walk quickly yet plan for the short term, or move slowly while thinking in generations.']],
      xj: [['『アメリカのデモクラシー』（1840年）で、トクヴィルはアメリカ人のおちつかなさのどんな例をあげる？',
          'ある人が老後を過ごすための家を建て、屋根ができる前に売ってしまう',
          ['祖父の家から決して引っこさない人', '土地を売るまで7回の取り入れをじっと待つ農民', '毎年夏に一か月店を閉める商人'],
          'トクヴィルはこのいそぎを「この世の幸せの追求」と平等に結びつけた：どの仕事もだれにでも開かれていると、人は短い一生でチャンスをつかもうと急がなければと感じる。彼は速いテンポを、国民性だけでなく、社会の仕組みが生むものと見た。'],
        ['経営の教科書がえがくホフステードの文化の次元のうち、いちばん直接に時間をあつかうのは？',
          '長期志向と短期志向：社会が将来のむくいを重んじるか、過去と現在を重んじるか',
          ['権力の距離', '男らしさと女らしさ', '楽しみの許容と抑制'],
          '長期志向は、ねばり強さ、たくわえ、先の計画にかかわる。テンポとは別の問いだ：速く歩きながら短い先しか見ない文化も、ゆっくり動きながら何世代も先を考える文化もありうる。']],
      f: { tm: 'Example: "On a normal Tuesday I walked 18 m along the pavement outside my building in 14 seconds. Levine’s fastest cities were around 10–11 seconds, so I am somewhere in the middle. At home we are mostly event time: dinner starts when my father gets home, not at a set hour. At my part-time job it is strict clock time."',
        tmj: '例：「ふつうの火曜、建物の前の歩道を18m、14秒で歩いた。レヴィンのいちばん速い町は10〜11秒ぐらいだったので、わたしは真ん中あたりだ。家はほとんど出来事の時間：夕食は決まった時刻でなく、父が帰ったら始まる。アルバイト先はきびしい時計の時間だ。」',
        refs: ['R. V. Levine and A. Norenzayan (1999), The Pace of Life in 31 Countries, Journal of Cross-Cultural Psychology 30(2)', 'R. Levine (1997), A Geography of Time, Basic Books', 'E. T. Hall (1983), The Dance of Life: The Other Dimension of Time, Anchor Press'] },
      ...RD(src('Alexis de Tocqueville, Democracy in America, Vol. 2 (1840, trans. H. Reeve), Section 2, Chapter XIII "Causes of the Restless Spirit of Americans in the Midst of Their Prosperity"', 'アレクシ・ド・トクヴィル『アメリカのデモクラシー』第2巻（1840年、H・リーヴ英訳）第2部第13章「ゆたかさの中でのアメリカ人のおちつかない心の原因」', GB(816), 12,
          'Copy the example of the house sold before the roof is on. Which two causes of restlessness does Tocqueville give? Do they still apply to fast cities today?',
          '屋根ができる前に売られる家の例を書きうつす。トクヴィルはおちつかなさの原因を二つ何とする？ それはいまの速い町にもあてはまる？'),
        tb('pm', '6.2', 'Hofstede’s Cultural Framework', '6-2-hofstedes-cultural-framework', 19,
          'List Hofstede’s dimensions. Which ones might predict the pace of life that Levine measured, and why? What are the limits of describing a whole country with one score?',
          'ホフステードの次元をあげる。レヴィンが測った生活のテンポを予想しうるのはどれで、それはなぜ？ 国全体を一つの点数で表すことの限界は？'),
        tb('ob', '2.7', 'Cultural Differences', '2-7-cultural-differences', 9,
          'How can cultural differences affect work and teamwork? Give one example involving time or deadlines.',
          '文化のちがいは、仕事とチームワークにどう影響しうる？ 時間やしめ切りにかかわる例を一つあげる。'),
        qp('pm', 6, 'cr', 'Answer three chapter review questions, then write a short guide for a classmate going abroad on how to ask about local time expectations politely.', '章のふり返りの問いを三つ答え、留学するクラスメートのために、その土地の時間の期待を失礼なくたずねる方法の短い案内を書く。')),
      px: [['Which three things did Levine measure?', 'Walking speed, post office service speed and clock accuracy.', 'Three tests.'],
        ['Which features went with a faster pace of life?', 'Richer economies, colder climates and individualistic cultures.', 'Correlations.'],
        ['What is event time?', 'Things begin when people are ready and end when the business is finished.', 'Readiness.'],
        ['Which country came first overall?', 'Switzerland.', 'Clocks.'],
        ['What did Tocqueville see as a cause of American hurry?', 'The pursuit of welfare under equality, in a short life.', 'Restless.'],
        ['Write a short paragraph: time yourself walking 18 m and say whether your home is more clock time or event time.', 'Example: "14 seconds; dinner at home is event time."', 'Your pace.']],
      pxj: [['レヴィンは何を三つ測った？', '歩く速さ、郵便局の仕事の速さ、時計の正確さ。', '三つのテスト。'],
        ['どんな特徴が速いテンポと一緒だった？', 'ゆたかな経済、寒い気候、個人主義の文化。', '相関。'],
        ['出来事の時間とは？', '人の準備ができたら始まり、用事が終わったら終わる。', '準備。'],
        ['全体で1位の国は？', 'スイス。', '時計。'],
        ['トクヴィルはアメリカ人のいそぎの原因を何と見た？', '平等のもとで、短い一生に幸せを追うこと。', 'おちつかない。'],
        ['短い段落で書く：18mを歩く時間を測り、家が時計の時間か出来事の時間かを言う。', '例：「14秒。家の夕食は出来事の時間。」', '自分のテンポ。']]
    },
    las280u10: {
      w: ['Hal Ersner-Hershfield and colleagues scanned people’s brains while they rated traits of their present self, their future self ten years on, and other people. Thinking about the future self looked more like thinking about another person than about the present self, especially for people who later discounted future rewards more.',
        'In one 2011 experiment, people who first saw a realistic aged image of themselves in virtual reality chose to put more than twice as much of a hypothetical 1,000 dollars into a retirement account as people who saw their current face. NYU Stern summarizes a related study in which working adults allocated about 33 percent more of their pay.',
        'Future self-continuity is the feeling of being connected to, and similar to, the person you will become. People who feel this connection more strongly tend to save more and make more far-sighted choices.',
        'Saving money, studying, exercising and sleeping early all ask the present self to pay a cost so that a future self receives the benefit. In 1739 Hume noted that objects near us in time strike the imagination with "a peculiar force and vivacity", so distant rewards feel faint.',
        null],
      wj: ['ハル・アーズナー＝ハーシュフィールドたちは、人がいまの自分、10年後の自分、ほかの人の特徴を評価するあいだ、脳を調べた。未来の自分を考えるときの脳は、いまの自分よりもほかの人を考えるときに似ていた。とくに、のちに将来のむくいを小さく見つもった人でそうだった。',
        '2011年のある実験では、仮想現実で年をとった自分のリアルな姿を先に見た人は、いまの顔を見た人にくらべ、仮の1000ドルのうち2倍より多くを老後の口座に入れた。ニューヨーク大学スターン校は、働く大人が給料の約33％多くを回した関連の研究をまとめている。',
        '未来の自分との連続性とは、これからなる人と自分がつながっている、似ていると感じることだ。このつながりを強く感じる人ほど、たくわえ、先を見た選択をしやすい。',
        'お金をためる、勉強する、運動する、早くねることは、どれもいまの自分に負担をはらわせ、未来の自分が得をする。1739年、ヒュームは、時間で近いものは想像に「特別な力と生き生きさ」でせまると記した。だから遠いむくいはかすかに感じる。',
        null],
      r: {
        4: ['Your friend wants to save for a trip abroad in two years but keeps spending each month’s money on small things. Based on the research in this lecture, which first step is most likely to help?',
          'Make the future self vivid and close: for example, write a letter from the friend in two years describing the trip, or keep a photo of the destination with the savings plan',
          ['Tell the friend that the future is uncertain, so saving is pointless', 'Advise them to never think about the trip so they will not be disappointed', 'Ask them to save only in the month just before the trip'],
          'Hershfield’s studies suggest that we under-save partly because the future self feels like a stranger. Anything that makes that person concrete and familiar, such as aged photos, letters or imagined days, strengthens future self-continuity and makes the trade feel like helping oneself.']
      },
      rj: {
        4: ['友だちが2年後の海外旅行のためにためたいのに、毎月のお金を小さな物に使ってしまう。この講の研究から、いちばん役立ちそうな最初の一歩は？',
          '未来の自分を生き生きと身近にする：たとえば、2年後の友だちから旅のことを書いた手紙を書く、またはため方の計画と一緒に行き先の写真を置く',
          ['未来は不確かなので、ためてもむだだと言う', 'がっかりしないよう、旅のことを決して考えないようすすめる', '旅の直前の月だけにためるようたのむ'],
          'ハーシュフィールドの研究は、わたしたちがためすぎないのは、一つには未来の自分が他人のように感じるからだと示す。年をとった写真、手紙、思いえがいた一日など、その人を具体的で身近にするものは何でも、未来の自分との連続性を強め、そのやりとりを自分を助けることのように感じさせる。']
      },
      x: [['According to Hume (1739), does the same distance in time weaken our idea of an object more in the past or in the future?',
          'In the past: thinking backward goes against the natural flow of time, so "a small degree of distance in the past" weakens an idea more than a greater distance in the future',
          ['In the future, because the future does not exist', 'Neither: Hume said distance in time has no effect', 'Both equally, because time is symmetrical'],
          'Hume explains that our imagination naturally "flows along the stream of time" toward the future. He also notes that only the future can affect the will, because "none of our actions can alter the past".'],
        ['How does the philosophy textbook describe Locke’s approach to personal identity?',
          'Identity is the continuity provided by consciousness, so a person is the same as far as their consciousness and memory reach back',
          ['Identity is the same physical body, whatever the person remembers', 'Identity is a soul that never changes', 'Identity does not exist at all'],
          'If identity depends on psychological connections, then the weaker those connections are with a distant future self, the more that self may feel like someone else, which links Locke’s old question to Hershfield’s experiments.']],
      xj: [['ヒューム（1739年）によると、同じ時間のへだたりは、過去と未来のどちらで、物の考えをより弱める？',
          '過去。後ろへ考えるのは時間の自然な流れにさからうので、「過去の小さなへだたり」が未来の大きなへだたりより考えを弱める',
          ['未来。未来はないから', 'どちらでもない。ヒュームは時間のへだたりに効果はないと言った', '同じ。時間は左右対称だから'],
          'ヒュームは、想像は自然に未来へ「時の流れにそって流れる」と説明する。また、「わたしたちのどんな行いも過去を変えられない」ので、意志に働くのは未来だけだと記す。'],
        ['哲学の教科書は、ロックの人の同一性の考え方をどうえがく？',
          '同一性は意識がもたらす連続で、人は意識と記憶がさかのぼれるかぎり同じだ',
          ['同一性は、何を覚えていても同じ体のこと', '同一性は決して変わらない魂のこと', '同一性はまったくない'],
          '同一性が心のつながりによるなら、遠い未来の自分とのつながりが弱いほど、その自分は他人のように感じうる。これがロックの古い問いとハーシュフィールドの実験を結びつける。']],
      f: { tm: 'Example: "Dear me of 2046, I am writing at 19 from a small room near the library. You are 39. Thank you, I hope, for the walks I started this month and for the language I kept studying even when it was boring. If you are reading this tired, remember that I believed in you before you existed. Love, me."',
        tmj: '例：「2046年のわたしへ。19歳のわたしは、図書館の近くの小さな部屋で書いている。あなたは39歳。今月始めた散歩と、たいくつでも続けた言葉の勉強のこと、感謝してくれているといいな。つかれてこれを読んでいるなら、あなたがまだいないころから、わたしはあなたを信じていたことを思い出して。わたしより。」',
        refs: ['H. Ersner-Hershfield, G. E. Wimmer and B. Knutson (2009), Saving for the Future Self: Neural Measures of Future Self-Continuity Predict Temporal Discounting, Social Cognitive and Affective Neuroscience 4(1)', 'H. E. Hershfield et al. (2011), Increasing Saving Behavior through Age-Progressed Renderings of the Future Self, Journal of Marketing Research 48(SPL)', 'D. Parfit (1984), Reasons and Persons, Oxford University Press'] },
      ...RD(src('David Hume, A Treatise of Human Nature (1739), Book II, Part III, Sections VII–VIII "Of Contiguity and Distance in Space and Time" and "The Same Subject Continued"', 'デイヴィッド・ヒューム『人間本性論』（1739年）第2巻第3部第7〜8節「空間と時間の近さと遠さについて」「同じ主題の続き」', GB(4705), 32,
          'Copy the first sentence of Section VII. Why, for Hume, do distant objects feel faint? Why does distance in the past weaken an idea more than distance in the future? How does this help explain under-saving?',
          '第7節の最初の文を書きうつす。ヒュームにとって、遠い物はなぜかすかに感じる？ 過去のへだたりはなぜ未来のへだたりより考えを弱める？ これはためすぎないことをどう説明する助けになる？'),
        src('NYU Stern School of Business, "Back to the Future: Convincing People to Save" (summary of Hershfield’s research)', 'ニューヨーク大学スターン校「バック・トゥ・ザ・フューチャー：人にためさせる」（ハーシュフィールドの研究の紹介）', 'https://www.stern.nyu.edu/experience-stern/faculty-research/hershfield-retirement-savings', 4,
          'What did participants see, and how did their choices change? What are the limits of a study about hypothetical money?',
          '参加者は何を見て、選択はどう変わった？ 仮のお金についての研究の限界は何？'),
        tb('ph', '6.2', 'Self and Identity', '6-2-self-and-identity', 27,
          'Compare Hume’s bundle theory with Locke’s view of identity through consciousness. Which view makes your future self more like "you"?',
          'ヒュームの束の理論と、意識による同一性というロックの見方をくらべる。どちらの見方が、未来の自分をより「あなた」にする？'),
        tb('fi', '7.1', 'Now versus Later Concepts', '7-1-now-versus-later-concepts', 3,
          'Why is money today worth more than the same money later? How is this different from the psychological reasons we under-save?',
          'いまのお金は、なぜあとの同じお金より値打ちがある？ これは、わたしたちがためすぎない心のわけとどうちがう？'),
        qp('ph', 6, 'rq', 'Answer three review questions, then write which theory of the self best fits your own sense of who you will be in 20 years.', '復習の問いを三つ答え、20年後の自分についての感じに、自己のどの理論がいちばん合うかを書く。')),
      px: [['What did the 2009 brain study find?', 'Thinking about the future self looked more like thinking about another person.', 'A stranger.'],
        ['What happened after people saw their aged faces in 2011?', 'They put more than twice as much into retirement savings.', 'Virtual reality.'],
        ['What is future self-continuity?', 'Feeling connected to who you will become.', 'Connection.'],
        ['What did Hume say about objects near in time?', 'They are conceived with a peculiar force and vivacity.', 'Nearness.'],
        ['What can strengthen future self-continuity?', 'Writing a letter to or from your future self, or imagining a day in later life.', 'Make it vivid.'],
        ['Write a short paragraph: write to yourself from 20 years ahead.', 'Example: "Thank you for the walks you started this month."', 'A letter.']],
      pxj: [['2009年の脳の研究は何を見つけた？', '未来の自分を考えるのは、ほかの人を考えるのに似ていた。', '他人。'],
        ['2011年に年をとった顔を見た人はどうした？', '老後のたくわえに2倍より多く入れた。', '仮想現実。'],
        ['未来の自分との連続性とは？', 'これからなる自分とつながっていると感じること。', 'つながり。'],
        ['ヒュームは時間で近いものについて何と言った？', '特別な力と生き生きさで思いうかべられる。', '近さ。'],
        ['未来の自分との連続性を強めるものは？', '未来の自分への、または未来の自分からの手紙、のちの一日を思いえがくこと。', '生き生きと。'],
        ['短い段落で書く：20年先の自分から、いまの自分へ書く。', '例：「今月始めた散歩をありがとう。」', '手紙。']]
    },
    las280u11: {
      w: ['Entropy counts how many ways the tiny parts of a system can be arranged while it still looks the same to us. There are vastly more disordered arrangements than ordered ones, which is why a shuffled pack of cards, as Eddington put it, never returns to the maker’s order however long you shuffle.',
        'In an isolated system, entropy tends to increase. Eddington wrote that this law "holds, I think, the supreme position among the laws of Nature": if a theory is found to be against it, "I can give you no hope".',
        'Eddington introduced the phrase in 1928: "I shall use the phrase \'time\'s arrow\' to express this one-way property of time which has no analogue in space." He added that the arrow appears in physics only "in the study of organisation of a number of individuals".',
        null,
        'Memories, photographs and footprints are all records, and making a record is an irreversible process that increases entropy overall. So records point in the direction in which entropy grows: we have traces of the past but none of the future.'],
      wj: ['エントロピーは、系の小さな部分が、見た目は同じままでどれだけの並び方をとれるかを数える。乱れた並びは整った並びよりはるかに多い。だから、エディントンが言うように、切ったトランプは、どれだけ長く切っても工場から出たときの順にはもどらない。',
        '孤立した系では、エントロピーはふえる傾向がある。エディントンは、この法則は「自然の法則の中で最高の位置をしめると思う」と書いた：理論がこれに反するとわかったら「あなたに望みはあたえられない」。',
        'エディントンは1928年にこの言葉を取り入れた：「空間に似たもののない、時間のこの一方向の性質を表すのに、『時間の矢』という言葉を使おう。」そして矢が物理学にあらわれるのは「多くの個々のものの組織を調べるときだけ」だと加えた。',
        null,
        '記憶、写真、足あとは、みな記録で、記録をつくるのは全体のエントロピーをふやす、もとにもどらない過程だ。だから記録はエントロピーがふえる向きを指す：わたしたちは過去の跡をもつが、未来の跡はもたない。'],
      r: {
        3: ['You film two scenes: a pendulum swinging in a near-vacuum, and a glass of milk falling and splashing across the floor. Played backward, which one looks impossible, and why?',
          'The milk splash, because millions of molecules would have to gather back together, a huge decrease in entropy; the pendulum’s simple motion obeys the same laws in both directions',
          ['The pendulum, because pendulums only swing clockwise', 'Both look equally possible, because physics never distinguishes past and future', 'Neither looks odd, because cameras record time symmetrically'],
          'Most basic laws of motion work the same forward and backward, so a single body’s motion gives no arrow. The arrow appears with the organisation of many particles: reversing the splash would need an "improbable coincidence", as Eddington called it.']
      },
      rj: {
        3: ['二つの場面をとる：ほぼ真空でゆれるふりこと、床に落ちて飛び散る牛乳のコップ。逆に再生すると、どちらがありえないように見え、それはなぜ？',
          '牛乳。何百万もの分子がまた一か所に集まらなければならず、エントロピーの大きな減少になるから。ふりこの簡単な動きは、どちらの向きでも同じ法則に従う',
          ['ふりこ。ふりこは時計回りにしかゆれないから', 'どちらも同じくありうる。物理学は過去と未来を区別しないから', 'どちらも変ではない。カメラは時間を左右対称に記録するから'],
          '運動の基本の法則の多くは、前にも後ろにも同じに働くので、一つの物の動きは矢をあたえない。矢は多くの粒子の組織とともにあらわれる：飛び散りを逆にするには、エディントンのよぶ「ありそうもない偶然の一致」が要る。']
      },
      x: [['What three things does Eddington say we must note about time’s arrow?',
          'It is vividly recognized by consciousness; our reason insists on it; and it appears in physics only in the study of the organisation of many individuals',
          ['It is invisible to consciousness, denied by reason and found in every law', 'It points backward, it can be reversed, and it belongs to single atoms', 'It was invented by Newton, measured by Galileo and disproved by Einstein'],
          'Eddington joins three kinds of evidence: experience, logic and physics. The third shows why the arrow is statistical: it belongs to large collections, not to individual particles.'],
        ['What everyday image does Eddington use to explain irreversible increase of the "random element"?',
          'Shuffling a new pack of cards: after a few minutes the original order is gone and will never come back by further shuffling',
          ['Winding a watch every morning', 'Building a sandcastle that the tide repairs', 'Turning a coin over and over in the hand'],
          'Shuffling never sorts the cards because sorted orders are a tiny fraction of all possible orders. Eddington notes that a person could sort them on purpose, but nature has no such hand to undo its shuffling.']],
      xj: [['エディントンは、時間の矢について、どんな三つのことに気をつけなければならないと言う？',
          '意識ははっきりそれをみとめる。理性もそれを求める。そして物理学では、多くの個々のものの組織を調べるときだけあらわれる',
          ['意識には見えず、理性は否定し、どの法則にもある', '後ろを指し、逆にでき、一つの原子にある', 'ニュートンが発明し、ガリレオが測り、アインシュタインが否定した'],
          'エディントンは、経験・論理・物理学の三つの証拠を合わせる。三つめは、矢が統計のものであるわけを示す：矢は大きな集まりにあり、一つの粒子にはない。'],
        ['もとにもどらない「でたらめの要素」の増加を説明するのに、エディントンはどんな身近な像を使う？',
          '新しいトランプを切ること：数分で、もとの順はなくなり、さらに切っても決してもどらない',
          ['毎朝うで時計のねじをまくこと', '潮が直してくれる砂の城をつくること', '手の中でコインを何度もひっくり返すこと'],
          'そろった順は、ありうる順全体のほんのわずかなので、切ってもトランプはそろわない。エディントンは、人ならわざとそろえられるが、自然には自分の切ったものをもどすそんな手はないと記す。']],
      f: { tm: 'Example: "1) Ice melting in my drink: reversible, I can refreeze it, but the freezer uses electricity and warms the kitchen. 2) Cooling soup: reversible by heating it again, again at an energy cost. 3) Milk mixing into coffee: practically irreversible; I cannot unmix it. Every reversal cost energy and made more disorder somewhere else."',
        tmj: '例：「1) 飲み物の中で氷がとける：もとにもどせる。こおらせなおせるが、冷凍庫は電気を使い、台所をあたためる。2) スープが冷める：またあたためればもどるが、やはりエネルギーがかかる。3) コーヒーに牛乳がまざる：じっさいにはもどせない。分けられない。どのもどし方も、エネルギーがかかり、どこか別の所でもっと乱れをつくった。」',
        refs: ['L. Boltzmann (1877), On the Relationship between the Second Fundamental Theorem of the Mechanical Theory of Heat and Probability Calculations, Wiener Berichte 76', 'H. Price (1996), Time’s Arrow and Archimedes’ Point, Oxford University Press', 'S. Carroll (2010), From Eternity to Here: The Quest for the Ultimate Theory of Time, Dutton'] },
      ...RD(src('Arthur Eddington, The Nature of the Physical World (1928), Chapter IV "The Running-Down of the Universe"', 'アーサー・エディントン『物理的世界の本質』（1928年）第4章「宇宙の衰え」', GB(72963), 60,
          'Copy the sentence that introduces "time’s arrow". Why does Eddington call the second law "supreme"? Explain the card-shuffling image in your own words.',
          '「時間の矢」を取り入れる文を書きうつす。エディントンはなぜ第二法則を「最高」とよぶ？ トランプを切る像を自分の言葉で説明する。'),
        src('Arthur Eddington, The Nature of the Physical World (1928), Chapter V "Becoming"', 'アーサー・エディントン『物理的世界の本質』（1928年）第5章「生成」', GB(72963), 59,
          'How does Eddington link entropy with our sense that the world is "becoming"? Why does he say physics needs more than a "four-dimensional worm" picture?',
          'エディントンは、エントロピーを、世界が「なりつつある」という感じとどう結びつける？ 物理学には「四次元のミミズ」の像だけでは足りないと、なぜ言う？'),
        tb('cp', '15.6', 'Entropy and the Second Law of Thermodynamics: Disorder and the Unavailability of Energy', '15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy', 28,
          'How is entropy defined, and why does it mean that energy becomes less available for work? Give one everyday example from the section.',
          'エントロピーはどう定められ、なぜそれは、エネルギーが仕事に使いにくくなることを意味する？ この節から身近な例を一つあげる。'),
        tb('cp', '15.7', 'Statistical Interpretation of Entropy and the Second Law of Thermodynamics: The Underlying Explanation', '15-7-statistical-interpretation-of-entropy-and-the-second-law-of-thermodynamics-the-underlying-explanation', 19,
          'Using the coin-toss example, explain what a macrostate and a microstate are. Why is the most disordered macrostate the most likely?',
          'コイン投げの例を使い、巨視的な状態と微視的な状態とは何かを説明する。なぜいちばん乱れた巨視的な状態がいちばん起きやすい？'),
        qp('cp', 15, 'cq', 'Answer three conceptual questions on entropy, then explain in your own words why you remember yesterday but not tomorrow.', 'エントロピーについての概念の問いを三つ答え、なぜ昨日は覚えていて明日は覚えていないかを自分の言葉で説明する。')),
      px: [['What does entropy roughly measure?', 'How many ways the tiny parts can be arranged while the system looks the same.', 'Arrangements.'],
        ['What does the second law say?', 'In an isolated system, entropy tends to increase.', 'Increase.'],
        ['What did Eddington call the one-way direction of time?', 'Time’s arrow.', '1928.'],
        ['Why do billiard balls look normal played backward?', 'Most basic laws of physics work the same in either direction of time.', 'Few parts.'],
        ['Why do we remember the past but not the future?', 'Records form as entropy increases.', 'Traces.'],
        ['Write a short paragraph: find three one-way processes in your kitchen and say which you could reverse, and at what cost.', 'Example: "I can refreeze ice, but the freezer uses energy."', 'Cost.']],
      pxj: [['エントロピーはだいたい何を測る？', '見た目は同じまま、小さな部分がどれだけの並び方をとれるか。', '並び方。'],
        ['第二法則は何と言う？', '孤立した系ではエントロピーはふえる傾向がある。', '増加。'],
        ['エディントンは時間の一方向の向きを何とよんだ？', '時間の矢。', '1928年。'],
        ['ビリヤードの球は、逆に再生してもなぜふつうに見える？', '物理学の基本の法則の多くは、時間のどちらの向きでも同じに働くから。', '部品が少ない。'],
        ['なぜ過去は覚えていて、未来は覚えていない？', '記録はエントロピーがふえるときにできるから。', '跡。'],
        ['短い段落で書く：台所でもとにもどらない過程を三つ見つけ、どれをもどせるか、どれだけのかかりでかを言う。', '例：「氷はこおらせなおせるが、冷凍庫はエネルギーを使う。」', 'かかり。']]
    },
    las280u12: {
      w: ['The Long Now Foundation, founded in 1996, is building a clock designed to keep time for 10,000 years inside a mountain in West Texas. Its website says the Clock "provides a rare invitation to think and engineer at the timescale of civilization": a monument meant to stretch our sense of "now".',
        'The seventh generation principle, associated with the Haudenosaunee (Iroquois) tradition, asks decision-makers to consider how their choices will affect people about seven generations, or roughly 150 years, ahead. It treats the unborn as part of the community.',
        null,
        'The 10,000-year clock is being assembled deep inside a mountain in West Texas, in a vertical shaft about 500 feet tall and 12 feet wide, reached by a tunnel and a spiral staircase cut into the rock. It is powered partly by the daily warming of sunlight and partly by visitors who wind it.',
        'The Well-being of Future Generations (Wales) Act 2015 requires public bodies to carry out "sustainable development" and created a Future Generations Commissioner to speak for people not yet born. Section 5 asks bodies to balance short-term needs "with the need to safeguard the ability to meet long term needs".'],
      wj: ['1996年にできたロング・ナウ財団は、西テキサスの山の中に、1万年時を刻むよう設計した時計を建てている。ウェブサイトは、この時計が「文明の時間の幅で考え、つくることへのめずらしい招待」だと言う：わたしたちの「いま」の感じをのばすための記念物だ。',
        'ハウデノショーニー（イロコイ）の伝統と結びつけられる七世代の原則は、決める人に、その選択が約七世代、つまりおよそ150年先の人々にどう影響するかを考えるようもとめる。まだ生まれていない人を共同体の一員としてあつかう。',
        null,
        '1万年時計は西テキサスの山の奥深くで組み立てられている。高さ約500フィート、はば12フィートのたての穴の中にあり、トンネルと、岩にきざんだらせん階段で行く。日々の日光のあたたまりと、ねじをまく訪問者の力で動く。',
        'ウェールズの将来世代の幸福法（2015年）は、公共の機関に「持続可能な発展」を行うようもとめ、まだ生まれていない人のために話す将来世代コミッショナーをおいた。第5条は、機関に、短い先の必要と「長い先の必要を満たす力を守る必要」との釣り合いをとるようもとめる。'],
      r: {
        2: ['A town council must choose between repaving a busy road now and building a flood wall that will mostly protect people living there 60 years from now. Most residents ask for the road. What best explains why long-term projects like the wall are so often postponed?',
          'The people who would benefit most are not yet born or not yet living there, so they cannot vote, pay or complain, while present needs speak loudly',
          ['Engineers cannot build anything that lasts 60 years', 'Floods never happen in towns with councils', 'Long-term projects are always more expensive than useful'],
          'Elections, markets and complaints all respond to people who exist now. The lecture’s institutions, such as the Long Now clock and the Welsh Commissioner, are attempts to give the future a voice in the present.']
      },
      rj: {
        2: ['町の議会が、いまにぎやかな道路をほそうしなおすか、おもに60年後にそこに住む人を守る防潮のかべをつくるかを選ばなければならない。多くの住民は道路を求める。かべのような長い先の計画がよく後回しにされるわけをいちばんよく説明するのは？',
          'いちばん得をする人はまだ生まれていないか、まだそこに住んでいないので、投票も、支払いも、文句もできない。いまの必要は大きな声で話す',
          ['技術者は60年もつものを何もつくれない', '議会のある町に洪水は起きない', '長い先の計画は、いつも役立つより高くつく'],
          '選挙、市場、苦情は、みないまいる人に応える。この講のしくみ、ロング・ナウの時計やウェールズのコミッショナーは、未来にいまの中で声をあたえる試みだ。']
      },
      x: [['How will the 10,000-year clock’s chimes avoid repeating, according to the Long Now Foundation?',
          'A mechanical chime generator, designed with Brian Eno’s help, can produce over 3.5 million unique bell sequences, a different one each day it is visited',
          ['It plays the same tune every hour', 'It records visitors’ voices and plays them back', 'It has no sound at all, to save energy'],
          'The chimes are a small sign of the clock’s purpose: each visit is unique, but the mechanism is built to run for millennia. It joins the scale of a single day with the scale of civilization.'],
        ['How does the Wales Act 2015 define "sustainable development"?',
          'The process of improving the economic, social, environmental and cultural well-being of Wales, by acting in accordance with the sustainable development principle',
          ['Building as many new roads as possible', 'Protecting the environment by stopping all economic growth', 'Keeping public spending the same every year'],
          'The definition joins four kinds of well-being, and the principle adds the long term, prevention, integration, collaboration and involvement. A law can thus write long-term thinking into ordinary decisions.']],
      xj: [['ロング・ナウ財団によると、1万年時計の鐘はどうやってくり返しをさける？',
          'ブライアン・イーノの助けで設計した機械の鐘の生成器が、350万をこえるちがう鐘の順をつくれ、訪れた日ごとにちがう順を鳴らす',
          ['毎時間同じ曲を鳴らす', '訪問者の声を録音して流す', 'エネルギーを節約するため音はまったくない'],
          '鐘は時計の目的の小さなしるしだ：どの訪問も一回きりだが、しくみは何千年も動くようにつくられている。一日の幅と文明の幅を結びつける。'],
        ['ウェールズの法（2015年）は「持続可能な発展」をどう定める？',
          '持続可能な発展の原則に従って行動し、ウェールズの経済・社会・環境・文化の幸福を高める過程',
          ['できるだけ多くの新しい道路をつくること', 'すべての経済成長を止めて環境を守ること', '公共の支出を毎年同じにたもつこと'],
          '定義は四つの幸福を合わせ、原則は、長い先、予防、まとめること、協力、かかわりを加える。こうして法は、長い先を考えることをふつうの決定の中に書きこめる。']],
      f: { tm: 'Example: "Today I crossed the stone bridge over the stream near my school. A plaque says it was built in 1934, before my grandparents were born, and it still carries buses. For people 50 years from now, I could help plant and care for the street trees our neighbourhood association is planting this spring; they will give shade long after I move away."',
        tmj: '例：「今日、学校の近くの小川の石橋をわたった。板には1934年につくられたとあり、祖父母が生まれる前なのに、いまもバスを運ぶ。50年後の人のために、町内会がこの春植える街路樹を、植えて世話する手伝いができる。わたしが引っこしたずっとあとも、木かげをつくってくれる。」',
        refs: ['S. Brand (1999), The Clock of the Long Now: Time and Responsibility, Basic Books', 'R. Krznaric (2020), The Good Ancestor: How to Think Long Term in a Short-Term World, W. H. Allen', 'O. Lyons (1980), An Iroquois Perspective, in C. Vecsey and R. W. Venables (eds), American Indian Environments, Syracuse University Press'] },
      ...RD(src('The Long Now Foundation, "The 10,000 Year Clock" (the Why, How, History and FAQ sections)', 'ロング・ナウ財団「1万年時計」（なぜ・どうやって・歴史・よくある質問の部分）', 'https://longnow.org/clock/', 35,
          'Why build a clock for 10,000 years? Copy one of Danny Hillis’s sentences. How is the clock powered, and what design rules help it last?',
          'なぜ1万年の時計をつくる？ ダニー・ヒリスの文を一つ書きうつす。時計は何で動き、どんな設計の決まりが長もちを助ける？'),
        src('Well-being of Future Generations (Wales) Act 2015, Part 1 (introduction) and Part 2 "Improving well-being", sections 2–5', 'ウェールズの将来世代の幸福法（2015年）第1部（はじめに）と第2部「幸福を高める」第2〜5条', 'https://www.legislation.gov.uk/anaw/2015/2/part/2', 30,
          'List the seven well-being goals. Copy the part of section 5 about the long term. Which of the five "ways of working" would most change decisions in your own town?',
          '七つの幸福の目標をあげる。第5条の長い先についての部分を書きうつす。五つの「働き方」のうち、どれがあなたの町の決定をいちばん変える？'),
        src('Well-being of Future Generations (Wales) Act 2015, Part 1 overview', 'ウェールズの将来世代の幸福法（2015年）第1部の概要', 'https://www.legislation.gov.uk/anaw/2015/2/part/1', 10,
          'What does the overview say each Part of the Act does? Where is the Future Generations Commissioner created, and what is the Commissioner’s job?',
          '概要は、法の各部が何をすると言う？ 将来世代コミッショナーはどこでおかれ、その仕事は何？'),
        tb('ma', '13.4', 'Future Issues in Sustainability', '13-4-future-issues-in-sustainability', 6,
          'What future issues does the section name for sustainability? Pick one and say which future people a company would have to think about to handle it well.',
          'この節は持続可能性の、どんな将来の問題をあげる？ 一つえらび、それをうまく扱うには会社がどの未来の人々のことを考えなければならないかを言う。')),
      px: [['What is the purpose of the Long Now clock?', 'To make people think about the long future.', '10,000 years.'],
        ['What does the seventh generation principle ask?', 'To consider the effects of choices on people about 150 years ahead.', 'Seven generations.'],
        ['Why is long-term thinking hard?', 'Future people cannot vote, buy or complain.', 'No voice.'],
        ['Where is the 10,000-year clock being built?', 'Inside a mountain in West Texas.', 'A shaft.'],
        ['What did Wales create in its 2015 law?', 'A Future Generations Commissioner to speak for people not yet born.', 'A voice.'],
        ['Write a short paragraph: name something built for you long ago and something you could leave for people 50 years from now.', 'Example: "A 1934 bridge; I can help plant street trees."', 'Both ways.']],
      pxj: [['ロング・ナウの時計の目的は？', '人に長い未来を考えさせること。', '1万年。'],
        ['七世代の原則は何をもとめる？', '選択が約150年先の人に与える影響を考えること。', '七世代。'],
        ['長い先を考えるのはなぜむずかしい？', '未来の人は投票も、買い物も、文句もできないから。', '声がない。'],
        ['1万年時計はどこでつくられている？', '西テキサスの山の中。', 'たての穴。'],
        ['ウェールズは2015年の法で何をつくった？', 'まだ生まれていない人のために話す将来世代コミッショナー。', '声。'],
        ['短い段落で書く：昔あなたのためにつくられたものと、50年後の人に残せるものを言う。', '例：「1934年の橋。街路樹を植える手伝いができる。」', '両方向。']]
    },
    las280u13: {
      w: ['Rafael Núñez and Eve Sweetser studied Aymara speakers in the Andes. In their language the word for "front" is also used for the past, and when talking about earlier events speakers gestured forward. The past is known and has been "seen", so it lies before the eyes.',
        null,
        'Benjamin Whorf claimed in the 1930s that the Hopi language had "no words, grammatical forms, constructions or expressions that refer directly to what we call time". In 1983 Ekkehart Malotki published a long study, Hopi Time, documenting many Hopi expressions for time, including units, tenses and calendars, so Whorf’s strong claim does not hold.',
        'For Aymara speakers the future is unknown and unseen, like what is behind your back. Elderly speakers who knew little Spanish pointed behind themselves when speaking of the future, which suggests the pattern belongs to the language and culture, not to individuals.',
        'Languages picture time with space in different ways: ahead or behind, up or down, left or right. Studies suggest these habits can shape how quickly people reason about time, but they do not lock thought inside language. Our picture of time is partly cultural, and it can be learned and changed.'],
      wj: ['ラファエル・ヌニェスとイヴ・スウィーツァーは、アンデスのアイマラ語の話し手を調べた。この言葉では「前」を表す語が過去にも使われ、前の出来事を話すとき、話し手は前を指した。過去は知られていて「見た」ものなので、目の前にある。',
        null,
        'ベンジャミン・ウォーフは1930年代に、ホピ語には「わたしたちが時間とよぶものを直接指す言葉・文法の形・構文・表現がない」と言った。1983年、エッケハルト・マロトキは長い研究『ホピの時間』を出し、単位・時制・暦をふくむ、時間を表すたくさんのホピ語の表現を記録した。だからウォーフの強い主張はなりたたない。',
        'アイマラ語の話し手にとって、未来は知られず見えない。背中のうしろにあるもののようだ。スペイン語をあまり知らない年配の話し手は、未来を話すとき自分のうしろを指した。これは、この型が一人ひとりではなく、言葉と文化に属することを示す。',
        '言葉は、空間を使ってさまざまに時間をえがく：前かうしろか、上か下か、左か右か。研究は、こうした習慣が時間について考える速さを形づくりうると示すが、考えを言葉の中にとじこめはしない。わたしたちの時間の像は一部が文化的で、学び、変えることができる。'],
      r: {
        1: ['A Mandarin-speaking classmate calls next week "xià ge xīngqī", literally "the down week", and last week "shàng ge xīngqī", "the up week". If you drew a timeline the way these words suggest, where would next week be?',
          'Below this week, because Mandarin often pictures earlier times as up and later times as down',
          ['Above this week, because the future is always up', 'To the left of this week, because Mandarin is written from left to right', 'Behind you, as in Aymara'],
          'Mandarin uses both front/back and up/down words for time. Boroditsky’s experiments in 2001 suggested that Mandarin speakers more readily think of time vertically, though later studies failed to replicate some effects, which reminds us to treat single experiments with care.']
      },
      rj: {
        1: ['中国語を話すクラスメートが、来週を「下个星期」、文字どおり「下の週」、先週を「上个星期」、「上の週」とよぶ。この言葉どおりに時間の線をかくと、来週はどこにくる？',
          '今週の下。中国語はよく、前の時を上、あとの時を下としてえがくから',
          ['今週の上。未来はいつも上だから', '今週の左。中国語は左から右へ書くから', 'アイマラ語のように、あなたのうしろ'],
          '中国語は時間に、前・うしろの言葉と上・下の言葉の両方を使う。2001年のボロディツキーの実験は、中国語の話し手が時間をたてに考えやすいことを示すようだったが、のちの研究には一部の効果を再現できなかったものもある。一つの実験はていねいにあつかうべきだと思い出させる。']
      },
      x: [['In Boroditsky’s 2001 experiments, what happened when native English speakers were taught to talk about time with vertical words like Mandarin?',
          'On a later test they showed the same bias to think about time vertically, which suggests habits of language can be learned',
          ['They forgot how to use English time words', 'They became unable to read calendars', 'Nothing changed, proving language has no effect'],
          'If a short training can shift the bias, then the effect comes from experience with language, not from fixed national minds. Later attempts to replicate the original Mandarin effect had mixed results, so the claim is best taken as a possibility to test.'],
        ['How does the anthropology textbook describe "linguistic relativity"?',
          'The way languages vary across cultures, reflecting different environmental, historical and sociocultural conditions, and may influence habits of thought',
          ['The idea that all languages have exactly the same words', 'The rule that a language can only be learned in childhood', 'The claim that thought is impossible without writing'],
          'The section balances relativity with linguistic universals, the features all languages share because of human bodies and minds. Time metaphors are a good test case: almost every language uses space for time, but the directions differ.']],
      xj: [['2001年のボロディツキーの実験で、英語を母語とする人に、中国語のように時間をたての言葉で話すよう教えると、どうなった？',
          'あとのテストで、時間をたてに考える同じかたよりを示した。言葉の習慣は学べることを示す',
          ['英語の時間の言葉の使い方を忘れた', 'カレンダーを読めなくなった', '何も変わらず、言葉に効果がないことを証明した'],
          '短い訓練でかたよりが動くなら、効果は決まった国民の心ではなく、言葉の経験から来る。もとの中国語の効果を再現しようとする後の試みは、まちまちの結果だった。だからこの主張は、確かめるべき可能性として受けとるのがよい。'],
        ['人類学の教科書は「言語相対性」をどうえがく？',
          '言葉が、ちがう環境・歴史・社会文化の条件を映して文化ごとにちがい、考えの習慣に影響しうること',
          ['すべての言葉がまったく同じ単語をもつという考え', '言葉は子どものときにしか学べないという決まり', '文字がなければ考えられないという主張'],
          'この節は、相対性と、人の体と心のためにどの言葉ももつ特徴である言語の普遍性との釣り合いをとる。時間のたとえはよい試しになる：ほとんどどの言葉も時間に空間を使うが、向きはちがう。']],
      f: { tm: 'Example: "Korean: 1) 앞으로 (\'to the front\') = from now on: the future is ahead. 2) 지난주 (\'the week that passed by\') = last week. 3) 앞날 (\'front days\') = the days to come. 4) 뒤로 미루다 (\'push to the back\') = postpone. 5) 옛날 is not spatial. Mostly my future lies ahead, like English, though some old expressions use 앞 for earlier times too."',
        tmj: '例：「韓国語：1) 앞으로（『前へ』）＝これから：未来は前にある。2) 지난주（『通りすぎた週』）＝先週。3) 앞날（『前の日々』）＝これから来る日々。4) 뒤로 미루다（『うしろへおす』）＝のばす。5) 옛날 は空間の言葉ではない。わたしの未来はたいてい英語のように前にあるが、古い言い方には、앞 を前の時に使うものもある。」',
        refs: ['R. E. Núñez and E. Sweetser (2006), With the Future Behind Them, Cognitive Science 30(3)', 'E. Malotki (1983), Hopi Time: A Linguistic Analysis of the Temporal Concepts in the Hopi Language, Mouton', 'J. Chen (2007), Do Chinese and English Speakers Think about Time Differently? Failure of Replicating Boroditsky (2001), Cognition 104(2)'] },
      ...RD(src('L. Boroditsky, "Does Language Shape Thought? Mandarin and English Speakers’ Conceptions of Time", Cognitive Psychology 43 (2001), the whole article (author’s copy)', 'L・ボロディツキー「言葉は考えを形づくるか？ 中国語と英語の話し手の時間の考え方」（2001年）の全文（著者の写し）', 'https://lera.ucsd.edu/papers/mandarin.pdf', 58,
          'How does Mandarin use shàng and xià for time? Describe the design of one experiment. What did the training study with English speakers show, and what would make you trust the result more?',
          '中国語は時間に上と下をどう使う？ 実験を一つえらび、その組み立てをえがく。英語の話し手の訓練の研究は何を示し、どうなれば結果をもっと信じられる？'),
        tb('an', '6.2', 'Language and the Mind', '6-2-language-and-the-mind', 24,
          'What is the Sapir–Whorf hypothesis, and how do linguistic universals balance it? How do metaphors shape the way we talk about abstract ideas like time?',
          'サピア＝ウォーフの仮説とは何で、言語の普遍性はそれとどう釣り合う？ たとえは、時間のような抽象的な考えの話し方をどう形づくる？'),
        tb('ps', '7.2', 'Language', '7-2-language', 15,
          'What are the parts of language the section describes? What does it say about the relationship between language and thought?',
          'この節は言葉のどんな部分をえがく？ 言葉と考えの関係について何と言う？')),
      px: [['In Aymara, where is the past?', 'In front, because it is known and "seen".', 'Seen.'],
        ['How does Mandarin often describe last and next month?', 'As the "up" month and the "down" month.', 'Vertical.'],
        ['What happened to Whorf’s claim about Hopi?', 'A 1983 study documented many Hopi words for time.', 'Malotki.'],
        ['Why is the future behind you in Aymara?', 'It is unknown and unseen, like what is behind your back.', 'Unseen.'],
        ['What did training English speakers in vertical time words show?', 'They began to think of time vertically too, so the habit can be learned.', 'Learned.'],
        ['Write a short paragraph: list five time expressions in your language that use space and say where your future lies.', 'Example: "Korean 앞으로 puts the future ahead."', 'Your language.']],
      pxj: [['アイマラ語で過去はどこにある？', '前。知られていて「見た」ものだから。', '見た。'],
        ['中国語は先月と来月をよくどう言う？', '「上の月」と「下の月」。', 'たて。'],
        ['ホピ語についてのウォーフの主張はどうなった？', '1983年の研究が、時間を表すホピ語をたくさん記録した。', 'マロトキ。'],
        ['アイマラ語で未来がうしろにあるのはなぜ？', '知られず見えない、背中のうしろのものだから。', '見えない。'],
        ['英語の話し手にたての時間の言葉を教えると何がわかった？', '彼らも時間をたてに考え始めた。習慣は学べる。', '学べる。'],
        ['短い段落で書く：空間を使うあなたの言葉の時間の表現を五つあげ、未来がどこにあるか言う。', '例：「韓国語の 앞으로 は未来を前におく。」', 'あなたの言葉。']]
    },
    las280u14: {
      w: ['Seneca wrote to Paulinus around AD 49: "We do not have a very short time assigned to us, but we lose a great deal of it: life is long enough to carry out the most important projects... if we do but arrange the whole of it aright." The problem, for him, is not the length of life but how we spend it.',
        null,
        'Time poverty is the feeling of having too little time for what matters. It is common even among people with comfortable incomes, and research links it to stress and lower well-being; feeling short of time can matter as much as actually being short of it.',
        null,
        'Mogilner and colleagues found that helping others made people feel more capable and effective, a boosted sense of self-efficacy, and that this feeling made time seem more expansive. Wasting time or receiving unexpected free time did not have the same effect.'],
      wj: ['セネカは紀元49年ごろパウリヌスに書いた：「わたしたちにあたえられた時間がとても短いのではなく、多くをむだにしているのだ。人生は、もっとも大事な仕事をなしとげるのに十分長い……そのすべてを正しくととのえさえすれば。」彼にとって問題は、人生の長さではなく、それをどう使うかだ。',
        null,
        '時間の貧困とは、大事なことのための時間が足りないという感じだ。収入にゆとりのある人にもよくあり、研究はそれをストレスや幸せの低さと結びつける。時間が足りないと感じることは、本当に足りないことと同じぐらい大事でありうる。',
        null,
        'モギルナーたちは、人を助けると、人は自分に力があり役に立つと感じ、自己効力感が高まり、その感じが時間を広く感じさせることを見つけた。時間をむだにしたり、思いがけない自由な時間をもらったりしても、同じ効果はなかった。'],
      r: {
        1: ['You feel you never have enough time this month. One free evening appears. Based on the 2012 "giving time" studies, which use of the evening is most likely to make you feel you have more time afterward?',
          'Spending an hour helping someone else, such as tutoring a younger student or cooking for a sick neighbour',
          ['Scrolling through videos to relax for the whole evening', 'Doing nothing at all, so that the time is saved', 'Working extra hours to finish next month’s tasks early'],
          'In four experiments, people who gave time to help others felt more "time-affluent" than those who wasted time or received a windfall of free time. Giving time made them feel effective, and feeling effective made time seem larger.'],
        3: ['You are 20 years old and expect to live to about 80. Roughly how many weeks of life do you have left, and what does Burkeman’s 4,000-week idea suggest doing with that number?',
          'About 3,100 weeks (60 × 52); the point is not to panic but to accept limits and choose a few things that truly matter',
          ['About 300 weeks; you should give up long-term plans', 'About 31,000 weeks; there is no need to plan at all', 'Exactly 4,000 weeks; everyone has the same number left'],
          'Sixty years times about 52 weeks gives roughly 3,100 weeks. Oliver Burkeman uses such numbers to show that we can never do everything, so the real skill is deciding what to neglect, an idea close to Seneca’s advice to stop scattering life on things that do not matter.']
      },
      rj: {
        1: ['今月はいつも時間が足りないと感じている。自由な夜が一つできた。2012年の「時間をあげる」研究から、そのあとで時間が多いといちばん感じそうな夜の使い方は？',
          '一時間、ほかの人を助ける。たとえば年下の学生に教える、病気の近所の人に料理する',
          ['休むため、夜じゅう動画をながめる', '時間をとっておくため、何もしない', '来月の仕事を早く終えるため、よけいに働く'],
          '四つの実験で、人を助けるために時間をあげた人は、時間をむだにした人や、思いがけない自由な時間をもらった人より、「時間がゆたか」だと感じた。時間をあげると自分が役に立つと感じ、そう感じると時間が大きく見えた。'],
        3: ['あなたは20歳で、80歳ぐらいまで生きると考えている。人生の残りはだいたい何週間で、バークマンの4000週間の考えはその数で何をすることをすすめる？',
          '約3100週間（60×52）。あわてるのではなく、限りを受け入れ、本当に大事な少しのことを選ぶ',
          ['約300週間。長い先の計画はあきらめるべき', '約3万1000週間。計画はまったく要らない', 'ちょうど4000週間。みんな同じ数が残っている'],
          '60年に約52週をかけると、およそ3100週間になる。オリバー・バークマンは、こうした数で、わたしたちは決してすべてはできないと示す。だから本当の技は、何をほうっておくかを決めることだ。大事でないことに人生をちらすのをやめよというセネカの助言に近い考えだ。']
      },
      x: [['Which sentence from On the Shortness of Life (Stewart’s translation) sums up Seneca’s view of postponing?',
          '"Postponement is the greatest waste of life: it wrings day after day from us, and takes away the present by promising something hereafter"',
          ['"Always wait until tomorrow, when you will be wiser"', '"The future belongs to those who plan every hour"', '"Time is a river that carries all things away"'],
          'Seneca warns that people "fit themselves out for life at the expense of life itself". Planning is not the problem; living only in the promised future is.'],
        ['What does Seneca say must be learned throughout one’s whole life?',
          'How to live, and, perhaps more surprisingly, how to die',
          ['How to become rich before forty', 'How to avoid all public duties', 'How to memorize the calendar'],
          'For Seneca, other arts can be learned quickly, but living well takes a lifetime of practice. Accepting that life ends, like Burkeman’s 4,000 weeks, is part of using it well.'],
        ['Which of these is one of the strategies against procrastination recommended in the College Success textbook?',
          'Be accountable: tell someone else what you are going to do and when you will do it',
          ['Waiting until you feel fully motivated', 'Doing every task at the last minute to raise pressure', 'Never setting deadlines so there is no stress'],
          'The section first names causes, such as lack of energy, lack of focus and fear of failure, and then strategies: get organized, put aside distractions, reward yourself and tell someone else. Treating procrastination as something to analyze echoes Seneca’s warning about postponement two thousand years earlier.']],
      xj: [['『人生の短さについて』（スチュワート訳）のどの文が、のばすことについてのセネカの見方をまとめる？',
          '「先のばしは人生のいちばんのむだだ：それは毎日を一日ずつうばい、あとで何かを約束して現在を取り去る」',
          ['「いつも明日まで待て。明日のほうがかしこいから」', '「未来は毎時間を計画する者のものだ」', '「時はすべてを運び去る川だ」'],
          'セネカは、人は「人生そのものをついやして人生の準備をする」とさとす。計画が問題なのではない。約束された未来の中だけで生きることが問題だ。'],
        ['セネカは、一生をかけて何を学ばなければならないと言う？',
          'どう生きるか、そして、おどろくかもしれないが、どう死ぬか',
          ['40歳までにどう金持ちになるか', 'どうすべての公の務めをさけるか', 'どう暦を覚えるか'],
          'セネカにとって、ほかの技はすぐ学べるが、よく生きることは一生の練習を要する。バークマンの4000週間のように、人生が終わることを受け入れることは、それをよく使うことの一部だ。'],
        ['College Success の教科書がすすめる先のばしへの方法の一つはどれ？',
          '自分に責任をもたせる：何を、いつするかを、ほかの人に伝える',
          ['すっかりやる気が出るまで待つ', 'プレッシャーを上げるため、どの課題もぎりぎりにやる', 'ストレスがないよう、しめ切りを決してつくらない'],
          'この節はまず、元気のなさ、集中のなさ、失敗へのおそれなどの原因をあげ、次に方法をあげる：整理する、気を散らすものをどける、自分にごほうびをあげる、ほかの人に伝える。先のばしを分析するものとしてあつかうことは、二千年前のセネカの先のばしへの注意とひびき合う。']],
      f: { tm: 'Example: "Lecture 1 definition: time is the order of change as memory keeps it. Now: time is the limited material of a life; the clock measures it, the mind stretches or shrinks it, and how I spend it is the only part I control. Next week: I will give Saturday morning to tutoring my cousin and turn my phone off from 22:00 to protect sleep."',
        tmj: '例：「第1講の定義：時間とは、記憶がたもつ変化の順序。いま：時間とは人生のかぎられた材料で、時計はそれを測り、心はそれをのばしたりちぢめたりし、どう使うかだけがわたしの決められる部分だ。来週：土曜の朝をいとこに勉強を教えるのに使い、ねむりを守るため22時から電話を切る。」',
        refs: ['C. Mogilner, Z. Chance and M. I. Norton (2012), Giving Time Gives You Time, Psychological Science 23(10)', 'O. Burkeman (2021), Four Thousand Weeks: Time Management for Mortals, Farrar, Straus and Giroux', 'A. V. Whillans et al. (2017), Buying Time Promotes Happiness, Proceedings of the National Academy of Sciences 114(32)'] },
      ...RD(src('Seneca, On the Shortness of Life (c. AD 49), trans. Aubrey Stewart (Standard Ebooks)', 'セネカ『人生の短さについて』（紀元49年ごろ、オーブリー・スチュワート英訳、Standard Ebooks）', 'https://standardebooks.org/ebooks/seneca/dialogues/aubrey-stewart/text/on-the-shortness-of-life', 75,
          'Copy "Life is long enough, if you know how to use it." Which kinds of busy people does Seneca criticize? What does he mean by "postponement is the greatest waste of life"? Which of his advice would you keep today, and which not?',
          '「人生は、使い方を知っていれば十分長い」を書きうつす。セネカはどんないそがしい人を批判する？「先のばしは人生のいちばんのむだだ」とはどういう意味？ 彼の助言のどれをいまも残し、どれを残さない？'),
        tb('su', '3.1', 'The Benefits of Time Management', '3-1-the-benefits-of-time-management', 7,
          'What does the section say time management gives you? How is this different from Seneca’s idea of using life well?',
          'この節は、時間の管理が何をあたえると言う？ それは、人生をよく使うというセネカの考えとどうちがう？'),
        tb('su', '3.3', 'Procrastination: The Enemy Within', '3-3-procrastination-the-enemy-within', 10,
          'What reasons for procrastination does the section give? Choose one strategy and plan how you will use it next week.',
          'この節は先のばしのどんな理由をあげる？ 方法を一つえらび、来週どう使うか計画する。'),
        qp('su', 3, 'rt', 'Answer the chapter’s self-check, then write the three activities that deserve most of your next 100 weeks.', '章の自己チェックに答え、これからの100週間の多くをあてるべき活動を三つ書く。')),
      px: [['What did Seneca argue about life?', 'Life is not short; we make it short by wasting it.', 'Use it.'],
        ['What did the 2012 study find about giving time?', 'People who gave time to help others felt they had more time.', 'Giving.'],
        ['What is time poverty?', 'The feeling of having too little time.', 'Feeling.'],
        ['About how many weeks does an 80-year life last?', 'About 4,000.', '80 × 52.'],
        ['Why did giving time make people feel they had more time?', 'Helping made them feel capable and effective.', 'Self-efficacy.'],
        ['Write a short paragraph: rewrite your definition of time from Lecture 1 and add one thing you will do with your next week.', 'Example: "Time is the limited material of a life; I will tutor my cousin on Saturday."', 'Next week.']],
      pxj: [['セネカは人生について何を論じた？', '人生は短くない。むだにして短くしているのだ。', '使う。'],
        ['2012年の研究は、時間をあげることについて何を見つけた？', '人を助けるために時間をあげた人は、時間が多いと感じた。', 'あげる。'],
        ['時間の貧困とは？', '時間が少なすぎるという感じ。', '感じ。'],
        ['80年の人生は約何週間？', '約4000週間。', '80×52。'],
        ['時間をあげると、なぜ時間が多いと感じた？', '助けると、自分に力があり役に立つと感じたから。', '自己効力感。'],
        ['短い段落で書く：第1講の時間の定義を書きなおし、来週することを一つ加える。', '例：「時間は人生のかぎられた材料。土曜にいとこに教える。」', '来週。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las280', '2027-04', {
  "las280u3": {
    2: ["What changed when Japan switched to equal hours?","An hour became the same length in every season",["Days became longer in summer and shorter in winter","Clocks were banned and the sun was used instead","Each town began to set its own local time"],"Under temporal hours, daytime and night hours changed length with the seasons; equal hours made every hour the same 60 minutes."]
  }
}, {
  "las280u3": {
    2: ["日本が等しい時間に切りかえて、何が変わった？","1時間の長さが、どの季節でも同じになった",["夏は1日が長く、冬は短くなった","時計が禁じられ、太陽で時をはかるようになった","町ごとに自分の時刻を決めるようになった"],"不定時法では昼と夜の1時間の長さが季節で変わった。等しい時間では、どの1時間も60分になった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las280', '2027-04', {
  "las280u1": { q: {
    0: "Nobody in his city had a calendar, so people could not agree on which day it was or when each month began",
    1: "Nowhere, because Augustine said all time is an illusion, so the future cannot be felt as long or short by anyone at all in any way",
    2: "They agreed completely that time is only a feeling inside each person’s mind",
    3: "It belongs only to God, so no human mind is ever allowed to know it",
    4: "Only through clocks and calendars, by learning how each one was built and how to read it correctly"
  }, x: {
    0: "Morning, noon and night, which he said were the three times that God gave to people for work, for rest and for prayer each day",
    1: "A region where time runs backward, so that the effects of the event can arrive before the event itself has happened"
  } },
  "las280u2": { q: {
    1: "By 1/100 of a minute, as measured by the best pendulum clock in Paris",
    2: "The exchange will lose a whole day of trading, because every clock in the world must be stopped for a full day while the extra second is added",
    4: "They lose about a minute every day, so they must be reset every week"
  }, x: {
    0: "As the swing of a one-meter pendulum in Paris, measured on the first day of each year by the members of the committee",
    1: "The second will be redefined by the motion of the Moon, so that clocks match the tides, and the length of each day will be changed every year to fit the seasons"
  } },
  "las280u3": { q: {
    0: "Hours used only at night, when people could not see the sun and had to guess the time from the stars",
    1: "A Japanese sundial that was sent to Korea as a gift",
    3: "Korean water clocks that were brought to Japan in the 1400s",
    4: "The stars alone, because clouds never hide them at night and their movement across the sky always shows the exact hour"
  }, x: {
    1: "The start of each new year only, when a great bell was rung a hundred and eight times for the king and his court"
  } },
  "las280u4": { q: {
    0: "To celebrate a new king of France, who wanted his reign to begin on a new day of the calendar",
    1: "Change the name of the month each year so that farmers know which month it is supposed to be",
    2: "China ordered Japan to adopt the same calendar that it used",
    3: "It follows only the sun, so the holidays move a little bit every single year",
    4: "The tides of the sea, marking times when fishing boats can go out"
  }, x: {
    0: "Nothing changed until 1900, when Japan finally gave up the old calendar after a long debate in the Diet"
  } },
  "las280u5": { q: {
    3: "A little before noon, because the sun moves from west to east across the sky during the day, so the west sees it first",
    4: "Used Tokyo time, which was closer to them on the map"
  }, x: {
    0: "A meridian through Mount Fuji, which they said was the most beautiful mountain on the earth and known to all",
    1: "At sunrise in Washington, because the conference was held in that city and the United States was its host country that year"
  } },
  "las280u6": { q: {
    0: "Time itself slowed down near the accident, because strong fear really does change the speed at which events in the world take place",
    1: "He asked them to count out loud while they were falling through the air",
    2: "Hide the clock so patients cannot check the time, and ask the receptionist never to tell them how long the wait will be, so that they forget the time completely",
    3: "Much shorter than the falls of others that they had watched"
  }, x: {
    1: "We cannot experience the present at all, because by the time we notice it, it has already become the past and gone into memory"
  } },
  "las280u7": { q: {
    0: "Children cannot feel time at all until they first go to school at about the age of six",
    1: "Memory is stored in tiny clocks in the brain, which slow down as people get older",
    2: "Travel weeks really contain more hours, because flying across many time zones adds several extra hours to each day of the trip, so the week is longer",
    3: "Children sleep more, so their memories are stored better at night",
    4: "Sleep longer and keep the same daily routine every day"
  }, x: {
    0: "A sailor who forgot the date at sea and found, on returning home, that he could not tell how many years had passed since he left, so the whole voyage felt like one day",
    1: "That it applied only to children under ten, because adults have far too many memories to compare a single year with the whole of their life"
  } },
  "las280u8": { q: {
    2: "Salaried workers never volunteer, because they work too many hours"
  }, x: {
    0: "The love of money, which makes them gamble away their wages every week instead of saving for their families",
    1: "People worked only when they felt inspired, so no two days in the town were ever alike, and each year was completely different from the last"
  } },
  "las280u9": { q: {
    0: "Heart rate, age and income of the people walking on the street",
    1: "More public holidays, fewer clocks on the walls and much warmer weather",
    2: "A calendar of festivals that tells people which days of the year are holidays",
    3: "The United States",
    4: "Everyone in that country is always late for everything, so the student should simply arrive an hour late to every event from now on, and stop asking anyone about it"
  }, x: {
    1: "Power distance: how far the less powerful members of a society accept that power and money are shared out unequally among them"
  } },
  "las280u10": { q: {
    0: "The brain cannot imagine the future at all, so it only ever thinks about the past",
    1: "Nothing changed at all in how much they chose to save each month",
    3: "Choosing a favorite color for a new shirt or a phone case",
    4: "Ask them to save only in the month just before the trip, because saving is much easier when the goal is close, and what they spend now does not matter at all for a trip two years away"
  }, x: {
    0: "Both equally, because time is symmetrical, so a given distance weakens an idea by exactly the same amount whether it lies in the past or in the future, and Hume saw no difference between them",
    1: "Identity does not exist at all, because a person changes every second, and nothing about them, not even memory, is ever the same as before"
  } },
  "las280u11": { q: {
    0: "How hot a room is, measured in degrees on a thermometer hung on the wall each day",
    3: "The pendulum, because pendulums only ever swing clockwise, so a backward swing would break the laws of physics, while the spilled milk could easily jump back into the glass by itself",
    4: "The brain is far too small to hold the whole future"
  }, x: {
    0: "It points backward, it can be reversed by any well-built machine, and it belongs to single atoms, each of which carries its own small arrow of time inside it",
    1: "Winding a watch every morning, which puts back the order that was lost during the day, so the random element goes down again each time it is wound"
  } },
  "las280u12": { q: {
    0: "To sell expensive watches to the tourists who visit it",
    1: "To have seven children so that the family name can live on for a long time",
    2: "Floods never happen in towns that have councils, so the wall is not needed at all, and the residents are right to choose the road, which they can use every day",
    4: "A seed vault to keep the seeds of plants safe for the far future of Wales"
  }, x: {
    0: "It plays the same tune every hour, so visitors always hear exactly the same chime whenever they come to the mountain, and the designers never tried to avoid repeating it",
    1: "Building as many new roads and factories as possible so that the economy of Wales can grow faster each year, whatever the effect on the environment or on later generations"
  } },
  "las280u13": { q: {
    0: "Above the head, like the sky, out of sight",
    2: "Nobody ever studied the Hopi language again after Whorf",
    3: "It has already happened, so we can safely forget about it"
  }, x: {
    0: "They became unable to read calendars at all, because the vertical words confused them about the order of the days of the week",
    1: "The claim that thought is impossible without writing, so people whose languages have no written form cannot think about time or about the future at all, whatever they say"
  } },
  "las280u14": { q: {
    1: "Doing nothing at all, so that the time is saved and can be used later in the week for studying and sleeping",
    3: "About 300 weeks; you should give up long-term plans and live only for today, since there is almost no time left to do anything",
    4: "They slept more afterward and felt very rested"
  }, x: {
    0: "\"Time is a river that carries all things away, and no one can step into the same river twice in a whole life, however long they may live on earth\"",
    1: "How to memorize the calendar and the dates of the festivals",
    2: "Waiting until you feel fully motivated and ready before starting any task at all, however long it takes"
  } }
}, {
  "las280u1": { q: {
    2: "完全に同じ意見で、時間は一人ひとりの心の中の感じにすぎないと考えた",
    3: "今は未来と同じもので、まだ来ていないので、どこにもないから",
    4: "時計とカレンダーだけで、それぞれの作り方と読み方をくわしく学ぶ"
  }, x: {
    0: "朝、昼、夜の三つで、神が人に、働くため、休むため、いのるためにあたえた時だとした",
    2: "「時は金なり。だから一分一秒もむだにせず、すべての時間を働くことに使わなければならない。」"
  } },
  "las280u2": { q: {
    1: "パリにあるいちばん正確なふりこ時計の、1回のゆれの長さで",
    2: "原子時計が1秒間止まるので、そのあいだに世界じゅうの時計とコンピューターがすべてこわれてしまい、次の日の取引が一日じゅうまったくできなくなること",
    4: "毎年1秒ほどずれるので、毎年なおす"
  }, x: {
    0: "休んでいる大人の心臓が1回打つ時間として。医者が百人の心臓をはかり、その平均で決めた",
    1: "秒が月の動きによって定めなおされ、時計が潮の満ち引きにぴったり合うようになる。一日の長さも、季節に合わせて毎年少しずつ変えられる"
  } },
  "las280u3": { q: {
    0: "夜だけ使う時間で、太陽が見えないので、星の位置で時をはかるもの",
    1: "日本から朝鮮の王におくられた、大きな石でできた日時計",
    3: "1400年代に朝鮮から日本に運ばれた、大きな水時計",
    4: "暦。一年の日を数えているので、毎晩いまが何時かも同時にわかるから"
  }, x: {
    1: "港への船の到着と、市場が開く時間と閉まる時間を、町の人みんなに知らせる合図"
  } },
  "las280u4": { q: {
    0: "新しい王を祝うため。王は自分の時代を新しい日から始めたかった",
    2: "農家が求め、田植えと取り入れの時期を合わせたかった",
    3: "太陽の動きだけに従っていて、1年が約400日もあるから",
    4: "月の満ち欠けと、海の潮の高さの変わり方"
  }, x: {
    0: "一年が一か月のびて、明治5年は13か月になり、12月が二回もあった年になった",
    1: "船乗りが海の潮の高さで月を決め、陸に住む人も、みなその決め方にしたがった"
  } },
  "las280u5": { q: {
    0: "時計がとても安くなり、だれでも買えるようになったから",
    2: "時間帯は不可能で、国の中ではどこも同じ時刻になる",
    4: "東京の時間を使い、仕事の時刻をそれに合わせた"
  }, x: {
    1: "ワシントンの日の出の瞬間に始め、時を1から12まで、昼と夜に2回ずつくり返して数える"
  } },
  "las280u6": { q: {
    0: "事故の近くで時間そのものがゆっくりになった。強いこわさは、まわりの出来事や物の動く速さを、本当に変えてしまう力をもつから",
    1: "落ちるあいだの心拍と呼吸の速さだけを、機械でくわしくはかった",
    2: "患者が時刻を見られないよう時計をかくし、受付の人にもどれだけ待つか決して言わないようにして、待っている時間そのものを忘れさせる",
    3: "ほかの人の落下を見たときとまったく同じ長さ",
    4: "人は空港で待つのをけっこう楽しむので、少し待たせてもよい"
  } },
  "las280u7": { q: {
    0: "時間はみな同じ長さで、年れいによって感じ方が変わることはない",
    1: "年寄りは日付をよく忘れるので、一年がたったことに気づかないまま過ごす",
    2: "旅の週には本当に多くの時間がある。時間帯をまたいで飛ぶと、一日に何時間も足されるので、その週は家の一週間よりはっきり長くなるから",
    3: "子どもはよくねるので、夜のあいだに記憶がとてもよく残るから"
  }, x: {
    0: "海の上で日付を忘れた船乗りの話。家に帰っても、出てから何年たったのかがまったくわからず、長い航海の全体が、たった一日だけのことのように感じられた",
    1: "完全に正しく、何の説明も要らない。年れいで割るという、心のいちばん基本の法則で、記憶の単調さとはまったく関係がない"
  } },
  "las280u8": { x: {
    0: "休むことへの愛。それで働く人はなまけるようになり、工場の仕事がまったく進まなくなると責める",
    1: "町は取り入れの季節に従い、日ごとに、そして年ごとに、する仕事がすっかりちがった"
  } },
  "las280u9": { q: {
    1: "暑い気候と少ない人口と古い町なみの国",
    2: "祭りや休みの日を書いておく、一年のカレンダーのこと",
    4: "主人は外国の学生にわざと失礼にしていて、学生をきらっていることを示したいので、次からはまねかれても行かないほうがよく、そこの友だちに何かを聞く必要もまったくない"
  }, x: {
    1: "権力の距離：力の弱い人が、力の不平等な分かれ方をどれだけ受け入れるかの度合い"
  } },
  "las280u10": { q: {
    0: "脳は未来を想像できないので、いつも過去のことだけを考えている",
    2: "自分は永遠に生きられると強く信じていること",
    3: "服やかばんの好きな色を、その日の気分で選ぶこと",
    4: "旅の直前の月だけにためるようたのむ。目標が近いほうがずっとためやすく、2年も先の旅のためには、いまのお金の使い方はまったく関係ないから"
  }, x: {
    0: "未来。未来はまだないので、どんな小さなへだたりでも、考えはすぐに弱まって消えてしまう。過去の考えは、どれだけはなれても弱まらない",
    1: "同一性はまったくない。人は毎秒変わり、記憶や意識さえ前と同じではないから"
  } },
  "las280u11": { q: {
    0: "光の速さと、光が空気や水の中をまっすぐに進んでいく向きのこと",
    1: "時間は逆に流れうるし、閉じた系ではよくそうなる",
    3: "ふりこ。ふりこは時計回りにしかゆれないので、逆向きの動きは物理の法則をやぶることになる。こぼれた牛乳のほうは、かんたんに、ひとりでにコップへもどれる",
    4: "未来は遠すぎて、脳の記憶がまだそこまでとどかないから"
  }, x: {
    0: "時間の矢は後ろを指し、よくできた機械ならどれでも逆にでき、一つひとつの原子の中にそれぞれ小さな矢がある。意識とは関係がない",
    1: "毎朝うで時計のねじをまくこと。まくたびに、一日のあいだになくした順がそっくりもとにもどる"
  } },
  "las280u12": { q: {
    1: "子どもを7人持ち、家の名前と仕事を長く続けていくこと",
    2: "議会のある町に洪水は起きないので、かべはまったくいらない。住民が毎日使える道路を選ぶのは正しく、長い先の計画が後回しにされているわけではない",
    4: "新しい暦と、国の休みの日をもっとふやすための、新しい法律の決まり"
  }, x: {
    0: "毎時間同じ曲を鳴らすので、くり返しをさけることはしない。訪れた人はいつ山に来ても、まったく同じ鐘の音の順を聞くことになり、それが伝統になる",
    1: "公共の支出を毎年同じにたもち、新しいことをはじめずに、いまある仕組みの変化をできるだけさけること"
  } },
  "las280u13": { q: {
    1: "今週の上。未来はいつも上にあり、時間は空に向かって進むと考えるから",
    2: "ホピ語は話す人がいなくなって、すっかり消えてしまったこと",
    4: "言葉と考えのあいだには、まったく関係がないということ"
  }, x: {
    0: "カレンダーを読めなくなり、曜日や月の順がまったくわからなくなって、テストに答えられなかった",
    1: "文字がなければ考えることがまったくできないので、書く言葉のない文化は時間について考えられないという主張"
  } },
  "las280u14": { q: {
    1: "休むために、夜じゅうひとりで部屋で動画をながめて、ほかには何もしないでゆっくり過ごす",
    3: "約300週間。のこりはとても少ないので、長い先の計画はすべてあきらめ、今日のことだけを考えるべき",
    4: "何時か忘れたので、時間のことがまったく気にならなくなったから"
  }, x: {
    0: "「時はすべてを運び去る川で、だれも同じ川に二度は入れない。だから急いで、毎日できるだけ多くのことをせよ」",
    1: "どう暦を覚えるか、そしてどう祭りの日を正しく数えて守るか"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las280', '2027-04', {
  "las280u1": {"now":["You try to explain what time is to a child and find it surprisingly hard.","Augustine said he knew what time was until someone asked him. Time is still hard to define."],"nowj":["子どもに時間とは何かを説明しようとして、意外にむずかしいと気づく。","アウグスティヌスは、だれかに聞かれるまでは時間が何か知っていると言った。時間は今も、定義がむずかしい。"]},
  "las280u2": {"now":["Your phone's clock syncs with atomic clocks over the internet.","The second is now defined by cesium atoms, not the Earth's spin. Precise time still powers GPS and the internet."],"nowj":["スマホの時計が、ネット経由で原子時計に合わせられる。","1秒は今、地球の回転でなくセシウム原子で決められる。正確な時間は今も、GPSとインターネットを支える。"]},
  "las280u3": {"now":["Daylight saving time shifts clocks in spring and autumn in many countries.","Many societies once used seasonal hours that changed length. Adjusting time to daylight still continues."],"nowj":["多くの国で、夏時間が春と秋に時計をずらす。","昔は多くの社会が、長さの変わる季節の時間を使った。時間を日の光に合わせることは今も続く。"]},
  "las280u4": {"now":["Lunar New Year falls on a different date each year.","Calendars balance the sun and moon, and rulers decided them. Lunar and solar calendars still coexist."],"nowj":["旧正月が、毎年ちがう日になる。","暦は太陽と月のつり合いをとり、支配者が決めた。太陰暦と太陽暦は今も、いっしょに使われる。"]},
  "las280u5": {"now":["You set up a video call across time zones and check the time difference.","Railways forced standard time zones, replacing local solar time. Time zones still coordinate global life."],"nowj":["時差のある相手とビデオ通話を設定し、時差を確かめる。","鉄道が、地元の太陽の時間にかわって標準の時間帯を生んだ。時間帯は今も、世界の暮らしを調整する。"]},
  "las280u6": {"now":["In a near-accident, everything seems to happen in slow motion.","Eagleman found fear makes memories denser, so time seems slower afterward. Our sense of time is still built by memory."],"nowj":["事故しかけたとき、すべてがスローモーションに見える。","イーグルマンは、恐怖で記憶が濃くなり、あとで時間が遅く感じると見つけた。時間の感覚は今も、記憶で作られる。"]},
  "las280u7": {"now":["Adults feel a year passes faster than when they were children.","Fewer new experiences may make years feel shorter. Trying new things can still make time feel fuller."],"nowj":["大人は、子どものころより1年が速く過ぎると感じる。","新しい経験が少ないと、1年が短く感じるのかもしれない。新しいことを試すことは今も、時間を豊かに感じさせる。"]},
  "las280u8": {"now":["A worker tracks billable hours and feels every minute has a price.","Franklin's \"time is money\" spread with industrial work. Thinking of time as money still affects how we enjoy leisure."],"nowj":["働く人が請求できる時間を記録し、1分ごとに値段があると感じる。","フランクリンの「時は金なり」は、工業の仕事とともに広まった。時間をお金と考えることは今も、余暇の楽しみ方に影響する。"]},
  "las280u9": {"now":["People in a big city walk fast and rarely stop to help strangers.","Levine found the pace of life differs across cities and cultures. Speed still shapes how people treat each other."],"nowj":["大都市の人は速く歩き、見知らぬ人を助けるためにめったに止まらない。","レヴィンは、生活の速さが都市や文化でちがうと見つけた。速さは今も、人の接し方を形づくる。"]},
  "las280u10": {"now":["You put off saving because your future self feels like someone else.","Hershfield found people who feel close to their future selves save more. Seeing an aged photo of yourself can still change choices."],"nowj":["未来の自分が他人に思えて、貯金を先のばしにする。","ハーシュフィールドは、未来の自分を近く感じる人ほど多く貯めると見つけた。年をとった自分の写真を見ることは今も、選択を変えうる。"]},
  "las280u11": {"now":["Ice melts in your drink but never refreezes on its own.","Entropy gives time a direction: things go from order to disorder. The arrow of time still comes from this."],"nowj":["飲み物の氷はとけるが、ひとりでに凍りなおすことはない。","エントロピーは時間に向きを与える。物は秩序から無秩序へ進む。時間の矢は今も、ここから来る。"]},
  "las280u12": {"now":["A company plans for 50 years ahead instead of the next quarter.","The Clock of the Long Now encourages thinking in millennia. Long-term thinking still helps with climate and institutions."],"nowj":["会社が、次の四半期でなく50年先を計画する。","ロング・ナウの時計は、千年単位で考えることを勧める。長い目の考え方は今も、気候や制度の助けになる。"]},
  "las280u13": {"now":["A language learner finds that time words map onto space differently.","Aymara speakers picture the past in front because it can be seen. How we talk about time still shapes how we think about it."],"nowj":["言葉を学ぶ人が、時間の言葉が空間に別のやり方で対応すると気づく。","アイマラ語の話し手は、見えるので過去を前に思いえがく。時間の話し方は今も、時間の考え方を形づくる。"]},
  "las280u14": {"now":["Someone counts how many summers they have left with aging parents.","Burkeman's 4,000 weeks reminds us life is short and choices matter. Seeing limits still helps us choose what counts."],"nowj":["年老いた親とあと何回夏を過ごせるかを数える人がいる。","バークマンの4000週間は、人生が短く選択が大事だと思い出させる。限りを見ることは今も、大事なものを選ぶ助けになる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las280', '2027-04', {
  "las280u1": {"2":["Two friends argue: one says time would flow even in an empty universe, the other says time is only the order of events. How did Newton and Leibniz differ?","Newton saw time as absolute; Leibniz saw it as the order of events",["Newton said time does not exist","Leibniz invented the clock","They agreed completely that time is only a feeling inside each person’s mind"],"Newton treated time as absolute: it flows evenly by itself, whether or not anything happens. Leibniz answered that time is only the order of events, so without things that change there would be no time. Their disagreement, carried on through Samuel Clarke in 1715–16, still shapes debates in physics and philosophy."],"3":["Mina tries to point to \"now,\" but it is gone the moment she says it. Why did Augustine say the present is hard to find?","It has no length and vanishes as soon as we name it",["It lasts exactly one second","It belongs only to God, so no human mind is ever allowed to know it","It is the same as the future"],"Any present you try to measure can be divided into a part that has already passed and a part still to come. So the present \"hath no space\": as soon as we name it, it has flown into the past."]},
  "las280u2": {"0":["A scientist notices that one day is slightly longer than another. Why did scientists stop defining the second by the Earth?","The Earth does not spin perfectly evenly",["The Earth stopped spinning","Days became 25 hours long","Clocks were banned"],"Astronomers found that the Earth does not spin perfectly evenly: tides, shifts in its core and oceans, and even earthquakes speed it up or slow it down by tiny amounts. A unit based on the day therefore changes from year to year, while science needs a unit that never changes."],"1":["A lab wants to set its clock to the official second. How has the second been defined since 1967?","By a fixed number of cycles of radiation from a cesium-133 atom",["By the length of a heartbeat","By the swing of a pendulum","By 1/100 of a minute, as measured by the best pendulum clock in Paris"],"In 1967 the 13th General Conference on Weights and Measures defined the second through atoms: the duration of 9,192,631,770 periods of the radiation from a particular transition of the caesium-133 atom. Every caesium atom is the same, so any good laboratory can realize the same second."],"4":["A satellite navigation system needs clocks that almost never drift. About how accurate are cesium atomic clocks?","They would lose only about a second in millions of years",["They lose about a minute every day, so they must be reset every week","They lose a second every year","They are less accurate than sundials"],"The best caesium fountain clocks would drift by about one second only after many millions of years. Newer optical clocks are even better, which is why scientists are already discussing a new definition of the second."]}
}, {
  "las280u1": {"2":["2人の友だちが言い合う。1人は空っぽの宇宙でも時間は流れると言い、もう1人は時間は出来事の順番にすぎないと言う。ニュートンとライプニッツはどうちがった？","ニュートンは時間を絶対的と見て、ライプニッツは出来事の順序と見た",["ニュートンは時間はないと言った","ライプニッツが時計を発明した","完全に同じ意見で、時間は一人ひとりの心の中の感じにすぎないと考えた"],"ニュートンは時間を絶対のものと考えた：何が起きても起きなくても、時間はそれだけで等しく流れる。ライプニッツは、時間は出来事の順序にすぎず、変わるものがなければ時間もないと答えた。1715〜16年にサミュエル・クラークを通して続いたこの対立は、いまも物理学と哲学の議論に形をあたえている。"],"3":["ミナが「今」を指さそうとしても、口にしたとたんに消えてしまう。アウグスティヌスが、現在は見つけにくいと言ったのはなぜ？","長さがなく、名前を呼んだとたんに消えるから",["ちょうど1秒続くから","神だけのものだから","今は未来と同じもので、まだ来ていないので、どこにもないから"],"測ろうとするどの現在も、もう過ぎた部分とまだ来ない部分に分けられる。だから現在には「広がりがない」：名前をつけたとたん、過去へ飛んでいく。"]},
  "las280u2": {"0":["科学者が、ある日がほかの日よりほんの少し長いことに気づく。科学者が地球で1秒を決めるのをやめたのはなぜ？","地球は完全に均等には回っていないから",["地球が回るのをやめたから","1日が25時間になったから","時計が禁じられたから"],"天文学者は、地球が完全に等しくは回っていないことを見つけた：潮の満ち引き、中心部や海の動き、地震さえもが、ほんの少し回転を速めたりおそくしたりする。だから一日にもとづく単位は年ごとに変わるが、科学には決して変わらない単位が要る。"],"1":["研究所が時計を公式の1秒に合わせたい。1967年から1秒はどう決められている？","セシウム133の原子からの放射の、決まった振動の回数で",["心臓の鼓動の長さで","パリにあるいちばん正確なふりこ時計の、1回のゆれの長さで","1分の100分の1で"],"1967年、第13回国際度量衡総会は、秒を原子で定めた：セシウム133原子のある遷移から出る放射の9,192,631,770周期の長さ。どのセシウム原子も同じなので、よい研究所ならどこでも同じ1秒をつくれる。"],"4":["衛星を使う位置のしくみには、ほとんどずれない時計が要る。セシウム原子時計はどれくらい正確？","何百万年で約1秒しかずれない",["1日に1分ずれる","毎年1秒ほどずれるので、毎年なおす","日時計より不正確"],"いちばんよいセシウム泉型時計は、何百万年もたってようやく約1秒ずれる。新しい光時計はもっとよいので、科学者はもう新しい秒の定義を話し合っている。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las280', '2027-04', {"las280u4":{"x":{"0":["In 1872, Japan's government announced that it would switch to the solar calendar, and that the 3rd day of the 12th month would become January 1 of the next year. What would you expect to happen?","Most of December disappeared, causing great confusion with little time to prepare",["Everyone adjusted easily, because people had been using the solar calendar in daily life for many years","The year gained an extra month","Nothing changed until 1900"],"The National Diet Library records that the 3rd day of the 12th month of Meiji 5 became January 1 of Meiji 6. Scholars like Fukuzawa Yukichi published explanations to persuade people the solar calendar was more logical."]}},"las280u6":{"x":{"0":["To test whether time really slows down in a frightening moment, a researcher needed a real, scary event that was short and easy to measure. Which design fits best?","A free fall of a few seconds from a tall tower into a safety net",["Asking people to remember the scariest day of their whole life, many years after it happened","A ten-minute horror movie","A one-hour exam"],"In David Eagleman's 2007 study, volunteers fell about 31 meters into a net, a drop of about 2.5 seconds. Afterward they judged their own fall about a third longer than others' falls."]}},"las280u9":{"3":["A study of pace of life in 31 countries timed walking speed downtown, the speed of postal clerks, and the accuracy of public clocks. Which country would you expect to rank first, given a culture famous for watchmaking and punctual trains?","Switzerland",["Brazil, because its big cities are very large and busy, so people must walk fast","Mexico","Indonesia"],"In Robert Levine's study, Switzerland came first overall, with Ireland, Germany and Japan close behind; Mexico, Indonesia and Brazil were among the slowest. Swiss public clocks were the most accurate."]},"las280u10":{"0":["A brain area is most active when people think about their present self and less active when they think about a stranger. If people feel their future self is like a different person, what would you predict when they think about themselves in ten years?","Activity drops and looks more like thinking about another person",["Activity rises above the present self, because the future is exciting and full of hope","Exactly the same as the present self","No activity at all"],"Ersner-Hershfield and colleagues (2009) found this, especially in people who later discounted future rewards more. It helps explain why saving for \"someone else\" is hard."]},"las280u11":{"2":["Eddington called the one-way direction of time \"time's arrow\", a property that has no match in space. Which everyday event shows this arrow most clearly?","A dropped glass shatters, but the pieces never jump back together",["A ball rolls from the left side of a room to the right side, and could just as well roll back","A planet orbits the Sun","A pendulum swings back and forth"],"Eddington (1928) said the arrow appears in physics only \"in the study of organisation of a number of individuals\": entropy rises, so heat flows one way and broken things stay broken."]},"las280u13":{"x":{"0":["Mandarin speakers often describe time with up and down words. In an experiment, English speakers are taught to talk about time with vertical words for a short while. If the time bias comes from language habits rather than a fixed national mind, what should a later test show?","The English speakers also begin to think of time vertically",["Nothing changes, because the way people think about time is fixed at birth by their nation and culture","They forget English time words","They can no longer read calendars"],"Boroditsky (2001) reported this result. Later attempts to replicate the original Mandarin effect had mixed results, so the claim is best taken as a possibility to test."]}}}, {"las280u4":{"x":{"0":["1872年、日本の政府は太陽暦に切りかえ、12月3日を次の年の1月1日にすると発表した。何が起きたと考えられる？","12月のほとんどが消え、準備の時間もなく大きな混乱が起きた",["人々は何年も前からふだんの暮らしで太陽暦を使っていたので、みんな楽になじんだ","一年が一か月のびた","1900年まで何も変わらなかった"],"国立国会図書館によると、明治5年12月3日が明治6年1月1日になった。福沢諭吉のような学者は、太陽暦のほうが筋が通ると人々に説く説明を出した。"]}},"las280u6":{"x":{"0":["こわい瞬間に本当に時間がおそくなるかを調べるため、研究者は、本当にこわく、短く、はかりやすい出来事が必要だった。どの設計がいちばん合う？","高い塔から安全ネットへの数秒の自由落下",["何年もたってから、人生でいちばんこわかった日を思い出してもらう","10分のこわい映画","1時間の試験"],"デイヴィッド・イーグルマンの2007年の研究では、ボランティアが約31メートル、約2.5秒落ちてネットに入った。あとで自分の落下を、ほかの人の落下より約3分の1長く見つもった。"]}},"las280u9":{"3":["31か国の生活のテンポの研究は、都心の歩く速さ、郵便局員の仕事の速さ、公共の時計の正確さをはかった。時計づくりと時間どおりの列車で知られる文化から、どの国が1位になりそう？","スイス",["ブラジル。大きな都市がとても大きくいそがしいので、人は速く歩かないといけない","メキシコ","インドネシア"],"ロバート・レヴィンの研究では、スイスが全体で1位、アイルランド・ドイツ・日本がすぐあと。メキシコ・インドネシア・ブラジルはおそいほう。スイスの公共の時計がいちばん正確だった。"]},"las280u10":{"0":["ある脳の部分は、人がいまの自分を考えるときいちばん強く働き、知らない人を考えるときは弱い。人が未来の自分を別人のように感じるなら、10年後の自分を考えるときはどうなると予想できる？","働きが下がり、ほかの人を考えるときに近くなる",["未来はわくわくして希望にあふれているので、いまの自分より強く働く","いまの自分とまったく同じ","まったく働かない"],"アーズナー＝ハーシュフィールドたち（2009年）がそう見つけた。とくに、のちに将来のむくいを小さく見つもった人でそうだった。「別の人」のための貯金がむずかしいわけを説明する助けになる。"]},"las280u11":{"2":["エディントンは、時間の一方向の向きを「時間の矢」と呼んだ。空間には似たもののない性質。どの身近な出来事が、この矢をいちばんはっきり示す？","落としたコップはわれるが、かけらが元にもどることはない",["ボールが部屋の左から右へころがり、右から左へも同じようにころがれる","惑星が太陽のまわりを回る","ふりこが行ったり来たりする"],"エディントン（1928年）は、矢が物理にあらわれるのは「多くの個々のものの組織を調べるときだけ」と書いた。エントロピーがふえるので、熱は一方へ流れ、こわれた物はこわれたまま。"]},"las280u13":{"x":{"0":["中国語を話す人は、よく時間を上・下の言葉で言う。実験で、英語を話す人に、少しのあいだ時間をたての言葉で話すよう教える。時間のかたよりが、決まった国民の心ではなく言葉の習慣から来るなら、あとのテストで何が見えるはず？","英語を話す人も、時間をたてに考えはじめる",["時間の考え方は生まれた国と文化で決まっているので、何も変わらない","英語の時間の言葉を忘れる","カレンダーを読めなくなる"],"ボロディツキー（2001年）がこの結果を報告した。もとの中国語の効果を再現する後の試みはまちまちだったので、確かめるべき可能性として受けとるのがよい。"]}}});
