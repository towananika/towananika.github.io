/* LAS 290 音と数 2027年2月版（2026-12-16、自由七科の質をさらに上げる企画。ひびき「昔から考えた本質のことであって、それは別に現代でも今でも現在でも使えるものだと思う。
   この現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」。企画書 https://claude.ai/artifact/81e99qis1xwu1cStHQLqmd ）。
   1月版から変えたもの（学習目標・本文・問いと答え・80の合格線は同じ）：
   ・今につなぐ（now / nowj）を14講すべてに。うち6講でほかの自由七科（幾何学・数論・文法学・天文学・修辞学）へ
   ・選択肢の書きかえ（TW_EDB）：正解がいちばん長い問いが73%あった。いちばん短いちがう答えを、正解より長くもっともらしいものに（約7割）
   ・期末だけの初見の問いを2つ（天文学・幾何学を使う）
   ・課題の原典を足す（シャノン「雑音のある通信」（1949）の標本化定理）。かわりに人物紹介1つ（ボエティウス）を外す（学ぶ量45時間を保つため、ほかは残す）
   ・科目のレポート（第14講、見本3段階）
   リンクは 2026-12-16 に curl で開くのを確かめた。 */
(() => {
  const ID = 'las290', ED = '2027-02', U = n => ID + 'u' + n;
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 0: 'Number in itself, apart from anything it measures', 1: 'Pythagoras measured the hammers with tools that were not yet accurate enough', 2: 'The belief that the planets really make music as they move through the heavens', 4: 'The fact that 7 is a prime number, like the seven notes of the scale' }, x: { 0: 'It is correct: a hammer twice as heavy rings exactly an octave lower, just as Pythagoras heard in the forge', 1: ['Yes: music and mathematics were joined only in the 20th century, when computers first began to make sound', 'No: music was always taught only as performance', 'Yes: the two were joined by Bach, who wrote fugues as math puzzles'] } },
    [U(2)]: { q: { 0: 'Its frequency halves, because a shorter string vibrates more slowly', 2: 'Because both differences are 220 Hz, and the ear measures pitch by the size of the gap' }, x: { 0: 'Both pairs, because a gap of 50 Hz always gives the same interval, whatever the starting note' } },
    [U(3)]: { q: { 1: 'Only the basic frequency, since every instrument playing A has the same 440 Hz', 2: 'Strings vibrate in only one way at a time, so each sound has a single frequency' }, x: { 1: 'The speakers secretly add 100 Hz back, because cheap speakers cannot play without a bass note' } },
    [U(4)]: { q: { 1: 'Because the notes are very loud, so the ear cannot hear the small roughness between them', 2: 'All humans prefer consonant chords from birth, and the study confirmed it in a remote village', 3: 'Makes the beats faster until they blur into one smooth tone', 4: 'Tighten more: the beats will vanish once the string passes the reference and settles above it' } },
    [U(5)]: { q: { 1: 'Because instruments are never perfectly tuned, so twelve fifths drift slightly from seven octaves', 2: 'Halving the length of the pipe each time to find the next note of the scale', 3: 'Exactly one semitone, the smallest step on a piano' }, x: { 1: 'Pure fifths can only be tuned in the key of C, so every key with sharps or flats sounds out of tune on such a keyboard' } },
    [U(6)]: { q: { 1: 'Johann Sebastian Bach, in The Well-Tempered Clavier', 2: 'Octaves are no longer exactly 2 to 1, so every octave beats a little', 4: 'Exactly 660 Hz, because equal temperament keeps every fifth pure' }, x: { 1: 'The piano is out of tune: a well-tuned piano plays exactly pure thirds, so the singers must be matching a broken string' } },
    [U(7)]: { q: { 1: 'Pianos are designed so that each key adds the same number of hertz to the one below it', 3: 'Pitch was fixed by law in 1700 and stayed the same everywhere until the radio' }, x: { 1: 'Use 1,000 Hz steps on a straight scale, so every step has the same number of hertz' } },
    [U(8)]: { q: { 1: 'All traditional rhythms come from European marches, which were later spread around the world', 4: '7: 3 + 4, the total number of beats played by both hands' } },
    [U(9)]: { q: { 0: 'By halving the octave five times and keeping the notes that sound pleasant', 1: 'A Japanese drum rhythm that leaves out the fourth and seventh beats of a bar', 2: 'It uses only octaves and fifths, so no two notes can differ' }, x: { 0: 'The melody now has fewer notes, so the ear notices each one more sharply and hears a clash', 1: 'Any five notes would work equally well, since children’s ears are not yet trained to hear clashes' } },
    [U(10)]: { q: { 0: 'All objects vibrate like strings, so the sand shows the harmonics 2, 3 and 4 of the plate', 1: 'An echo from the walls of the bell tower, returning a moment after each strike', 2: 'All cultures use the same ratios, because the ear prefers 3 to 2 whatever the instrument' }, x: { 0: 'Its base frequency is too high for the ear to hear as a note, so only a kind of noise is left' } },
    [U(11)]: { q: { 0: 'The speed of the vocal folds, which change for each vowel even at one pitch', 1: 'Orchestras play very softly during solos, so any trained voice can be heard over the whole orchestra', 2: 'Sing two songs at once with two separate sets of vocal folds in the throat' }, x: { 0: 'Whispering adds a hidden pitch that the ear still picks up, so the vocal folds are still doing all of the work' } },
    [U(12)]: { q: { 0: 'Exactly as fast as the highest frequency, so each wave is caught once', 1: 'Sound getting louder and louder as the sampling rate rises above what the ear can bear', 3: 'Because humans hear up to 44,100 hertz, so CDs record exactly what we can hear' } },
    [U(13)]: { q: { 0: 'Recorded the real sounds of the planets with an instrument he built for the purpose', 1: 'Planets making real sound in space, which reaches us as radio waves at simple ratios' }, x: { 1: 'Correct: Kepler heard the planets’ melodies through his telescope, and NASA has now recorded the same notes directly in empty space with microphones' } },
    [U(14)]: { q: { 0: 'Music is pure random noise, with every note chosen by chance and no link to the last one', 2: 'The ratio of an octave, which is the same in every song and every culture of the world' }, x: { 0: 'It must move everyone who hears it, because the numbers that make human music move us are all there in the right amounts', 1: 'Correct: a melody with the 1/f pattern of human songs has everything music has, so its meaning and value are the same as theirs' } },
  }, {
    [U(1)]: { q: { 0: 'それが何をはかるかとは関係のない、数そのもの', 1: 'ピタゴラスのはかる道具が、まだ十分に正確ではなかったから', 2: '惑星が天を動くとき、本当に音楽を鳴らしていると信じること', 4: '音階の7つの音と同じく、7が素数であること' }, x: { 0: '正しい。2倍重いハンマーはちょうどオクターブ低く鳴り、ピタゴラスが鍛冶屋で聞いたとおり', 1: ['はい。音楽と数学が結びついたのは20世紀で、コンピュータが音をつくりはじめてからだ', 'いいえ。音楽はいつも演奏としてだけ教えられた', 'はい。フーガを数のパズルとして書いたバッハが2つを結びつけた'] } },
    [U(2)]: { q: { 0: '周波数が半分になる。短い弦はゆっくり振動するから', 2: '差がどちらも220ヘルツで、耳は差の大きさで音の高さをはかるから' }, x: { 0: 'どちらも。50ヘルツの差は、どの音から始めても同じ音程になるから' } },
    [U(3)]: { q: { 1: 'もとの周波数だけ。A をひく楽器はどれも同じ440ヘルツだから', 2: '弦は一度に1つのやり方でしか振動しないので、どの音も周波数は1つだけ' }, x: { 1: '安いスピーカーはベースなしでは鳴らせないので、こっそり100 Hz を足しているから' } },
    [U(4)]: { q: { 1: '音がとても大きいので、耳が2つの音の間の小さなざらつきを聞けないから', 2: 'すべての人は生まれつき協和音を好み、この研究も遠い村でそれを確かめた', 3: 'うなりを速くして、1つのなめらかな音にとけるまで合わせる', 4: 'もっとしめる。基準をこえて上に落ち着けば、うなりはそのうち消えるから' } },
    [U(5)]: { q: { 1: '楽器はいつも完全には調律できないので、5度12回が7オクターブから少しずれてしまうから', 2: '毎回管の長さをちょうど半分にして、音階の次の音を見つけていく' }, x: { 1: '純正の5度はハ長調でしか調律できないので、#や♭のある調はどれも、そうしたけんばんの上では音がくるってしまう' } },
    [U(6)]: { q: { 1: '『平均律クラヴィーア曲集』を書いたバッハ', 2: 'オクターブがちょうど2対1でなくなり、どのオクターブも少しうなる', 4: 'ちょうど660ヘルツ。平均律はどの5度も純正のまま保つから' }, x: { 1: 'ピアノがくるっている。よく調律されたピアノは純正の3度をひくので、歌い手はこわれた弦に合わせている' } },
    [U(7)]: { q: { 1: 'ピアノは、どのけんも下のけんより同じヘルツ数だけ高くなるように作られているから', 3: '1700年に法律で高さが決まり、ラジオの時代までどこでも同じだったから' }, x: { 1: 'まっすぐな目盛りで1000 Hz きざみにし、どの一歩も同じヘルツ数にする' } },
    [U(8)]: { q: { 1: '伝統のリズムはすべてヨーロッパの行進曲から来て、のちに世界中に広まったものだということ' } },
    [U(9)]: { q: { 0: 'オクターブを5回半分にして、きれいに聞こえる音を残す', 1: '長音階から1番目と5番目の音をぬき、残りの5音で歌うこと' }, x: { 0: '歌の音の数がへったので、耳が1つ1つの音をするどく聞き、ぶつかって感じるから', 1: 'どの5音でも同じくらいよい。子どもの耳は、まだぶつかりを聞き分けられないから' } },
    [U(10)]: { q: { 0: 'すべての物は弦のように振動するので、砂は板の2倍・3倍・4倍の倍音を見せる', 1: '鐘をついたあと、鐘つき堂のかべから少しおくれて返ってくるこだま', 2: '楽器がちがっても耳は3対2を好むので、すべての文化が同じ比を使う' }, x: { 0: '基本の周波数が高すぎて耳が音として聞けないので、雑音のようなものしか残らない' } },
    [U(11)]: { q: { 0: '声帯の速さ。同じ高さでも、母音ごとに速さが変わる', 1: '独唱のあいだはオーケストラがとても静かにひくので、訓練した声ならどれでも上に聞こえるから', 2: 'のどの中にある2組の声帯をそれぞれ別々に使って、2つのちがう歌を同時に歌うこと' }, x: { 0: 'ささやきにも、耳がひろえるかくれた高さが加わるので、声帯はいまも仕事をしている' } },
    [U(12)]: { q: { 1: '標本化の速さが耳にたえられる以上に上がり、音がどんどん大きくなること', 3: 'ディスク1枚にベートーヴェンの第九がちょうど入るように、回転の速さから計算した数だから' } },
    [U(13)]: { q: { 0: 'そのために自分で作った道具で、惑星が出す本当の音を記録した', 1: '惑星が宇宙で本当に音を出していて、それが単純な比の電波としてとどくこと' }, x: { 1: '正しい。ケプラーは自分の望遠鏡で惑星の旋律を聞きとり、NASA もいま、何もない宇宙にマイクを置いて、同じ音をそのまま録音している' } },
    [U(14)]: { q: { 0: '音楽はまったくのでたらめな雑音で、どの音も前の音と関係なく偶然に選ばれる', 2: 'どの歌でも、世界のどの文化でも同じになる、オクターブの比' }, x: { 0: '数が正しいので、聞く人はだれでも感動するはず。人の音楽を動かす数が、ちょうどよい量で全部入っているから', 1: '正しい。人の歌と同じ1/fの型を持つ旋律は音楽のすべてを持っているので、意味も価値も人の歌と同じになる' } },
  });

  const F = window.LA_FMT || {};
  const hw = (n, drop, add) => {
    const f = F[U(n)] || {}, ch = (h, k) => h ? Object.assign({}, h, { rd: (h.rd || []).filter(r => !drop.includes(r[1])).concat(add.map(a => a[k])) }) : h;
    return { hw: ch(f.hw, 0), hwj: ch(f.hwj, 1) };
  };
  const MT = 'https://mathshistory.st-andrews.ac.uk/Biographies/';
  const map = {
    [U(1)]: { now: ['Music apps show sound as numbers: BPM, hertz and the 12 steps of a keyboard. A beat-making app is a ratio machine.', 'Boethius taught music as "number in relation", one of the four mathematical arts. A producer adjusting ratios on a screen is doing the old quadrivium with new tools.'],
      nowj: ['音楽アプリは音を数で見せる。BPM、ヘルツ、けんばんの12の段。ビートを作るアプリは、比の機械だ。', 'ボエティウスは音楽を「関係のなかの数」、4つの数学的な学芸の1つとして教えた。画面で比を合わせる作曲家は、新しい道具で昔の四科をしている。'] },
    [U(2)]: { now: ['Guitarists press a string at its middle, the 12th fret, to play the same note an octave higher, and a tuning app shows the frequency doubling.', 'The Pythagoreans halved strings and heard octaves, and Galileo explained why. Geometry (LAS 190) halves a line; the ear hears that half as 2 to 1.'],
      nowj: ['ギターをひく人は、弦のまんなか（12フレット）をおさえて、オクターブ上の同じ音を出す。チューニングのアプリは、周波数が2倍になるのを見せる。', 'ピタゴラス派は弦を半分にしてオクターブを聞き、ガリレオがそのわけを説明した。幾何学（LAS 190）は線を半分にし、耳はその半分を2対1として聞く。'] },
    [U(3)]: { now: ['A small phone speaker cannot play a low bass note, yet we still hear it, because the overtones are there. Voice changers and music apps work on the same overtones.', 'Helmholtz showed in 1863 that one note hides many overtones. Fourier’s idea that every wave is a sum of simple waves now runs inside every phone.'],
      nowj: ['スマホの小さなスピーカーは低いベースの音を出せないのに、わたしたちにはそれが聞こえる。倍音があるからだ。ボイスチェンジャーや音楽アプリも、同じ倍音をいじっている。', 'ヘルムホルツは1863年に、1つの音に多くの倍音がかくれていることを示した。どんな波も単純な波の和だというフーリエの考えは、いまどのスマホの中でも動いている。'] },
    [U(4)]: { now: ['Tuning apps and guitar tuners watch for beats, the wobble when two notes are almost the same; when the wobble stops, you are in tune.', 'Helmholtz explained consonance by shared overtones and roughness. The 2016 study in the Amazon showed that liking consonance is partly learned.'],
      nowj: ['チューニングのアプリやギターのチューナーは、うなりを見ている。2つの音がほとんど同じときのゆれだ。ゆれが止まれば、音は合っている。', 'ヘルムホルツは協和を、共有する倍音とざらつきで説明した。2016年のアマゾンでの研究は、協和音を好むことが一部は学ぶものだと示した。'] },
    [U(5)]: { now: ['A piano tuner, a guitar’s frets and a phone’s tuner all live with a tiny leftover: twelve perfect fifths never land exactly on seven octaves.', 'Chinese and Greek tuners met the same comma. Number Theory (LAS 180) gives the reason: a power of 3 is odd and a power of 2 is even, so they can never meet.'],
      nowj: ['ピアノの調律師も、ギターのフレットも、スマホのチューナーも、小さなあまりとともにある。純正の5度を12回重ねても、7オクターブにぴったり着かない。', '中国とギリシャの調律家は同じコンマに出会った。数論（LAS 180）がわけを言う。3の累乗は奇数、2の累乗は偶数なので、決して重ならない。'] },
    [U(6)]: { now: ['Almost every piano, guitar and music app today uses equal temperament: twelve equal steps, each the twelfth root of 2.', 'Zhu Zaiyu computed it to many digits in 1584 with an abacus. Spreading a small error evenly is still how engineers share out a problem nobody can solve exactly.'],
      nowj: ['いまのピアノもギターも音楽アプリも、ほとんどが平均律を使う。12の等しい段で、1段は2の12乗根。', '朱載堉は1584年に、そろばんでそれを何けたも計算した。小さな誤差を平らに分けることは、いまも、だれもぴったりには解けない問題を技術者が分け合うやり方だ。'] },
    [U(7)]: { now: ['Orchestras tune to A = 440 or 442, and some pop producers tune whole songs a little higher. Volume knobs and decibels count in ratios, not in equal steps.', 'The standard pitch is an agreement, not a law of nature. Because the ear hears ratios, music apps and loudness meters use logarithms.'],
      nowj: ['オーケストラはラ＝440か442に合わせ、ポップスの作り手は曲全体を少し高く合わせることもある。音量のつまみやデシベルは、等しい段ではなく比で数える。', '標準の高さは取り決めで、自然の法則ではない。耳は比を聞くので、音楽アプリも音量計も対数を使う。'] },
    [U(8)]: { now: ['Phone metronomes, rhythm games and dance classes split time into beats; a pattern of 3 against 4 lines up again every 12 beats.', 'Plato and Galileo saw rhythm as number in time. Number Theory (LAS 180) explains the meeting point: the least common multiple.'],
      nowj: ['スマホのメトロノームも、リズムゲームも、ダンスの教室も、時間を拍に分ける。3拍と4拍のパターンは、12拍ごとにまたそろう。', 'プラトンとガリレオは、リズムを時間の中の数と見た。数論（LAS 180）が、そろう点を説明する。最小公倍数だ。'] },
    [U(9)]: { now: ['Many children’s songs, Korean folk tunes and pop hooks use only five notes; on a piano, the black keys alone make a pentatonic scale.', 'The Guanzi built five notes from fifths more than 2,000 years ago. Leaving out the semitones is still why such tunes are easy to sing together.'],
      nowj: ['多くのわらべうた、韓国の民謡、ポップスのサビは5つの音だけを使う。ピアノの黒いけんだけをひいても、五音音階になる。', '『管子』は2000年以上前に、5度から5つの音を作った。半音をはぶくことは、いまも、そうした歌がみんなで歌いやすい理由だ。'] },
    [U(10)]: { now: ['Temple bells, school chimes and phone notification tones are designed by choosing their overtones, and a bell’s long hum is a slow beat.', 'Chladni’s sand figures (1787) showed the hidden patterns. Engineers today simulate the same modes to tune bells, speakers and even car doors.'],
      nowj: ['お寺の鐘も、学校のチャイムも、スマホの通知の音も、倍音を選んで作られている。鐘の長いうなりは、ゆっくりしたうなりだ。', 'クラドニの砂の図形（1787年）は、かくれた模様を見せた。いまの技術者は同じモードを計算で再現して、鐘やスピーカー、車のドアの音まで調整する。'] },
    [U(11)]: { now: ['Voice assistants and speech-to-text apps tell "a" from "i" by peaks in the sound, the formants, even when you whisper.', 'Helmholtz studied vowels with resonators in the 1860s. Grammar (LAS 170) studies how words are built; here we see how each vowel is built from frequencies.'],
      nowj: ['音声アシスタントや音声入力のアプリは、「あ」と「い」を音の山、フォルマントで聞き分ける。ささやいても同じ。', 'ヘルムホルツは1860年代に、共鳴器で母音を研究した。文法学（LAS 170）は言葉がどう組み立てられるかを学び、ここでは母音が周波数からどう組み立てられるかを見る。'] },
    [U(12)]: { now: ['Music streaming, phone calls and video all cut sound into samples: CDs use 44,100 per second, and video often 48,000.', 'Fourier said any wave is a sum of simple waves, and Shannon (1949) proved how fast you must sample to keep them. Every song file obeys that rule.'],
      nowj: ['音楽の配信も、電話も、動画も、音を標本に切る。CD は1秒に44,100回、動画は48,000回が多い。', 'フーリエはどんな波も単純な波の和だと言い、シャノン（1949）はそれを失わないためにどれだけ速く標本をとればよいかを証明した。どの曲のファイルもその決まりに従っている。'] },
    [U(13)]: { now: ['NASA posts videos of "the sound of Jupiter", and apps turn star data into music. These are data made audible, not sounds from space.', 'Kepler heard ratios of planetary speeds as melodies in 1619. Astronomy (LAS 210) shows the real resonances, like Io, Europa and Ganymede at 1 : 2 : 4.'],
      nowj: ['NASA は「木星の音」の動画を出し、アプリは星のデータを音楽に変える。それはデータを聞こえるようにしたもので、宇宙からの音ではない。', 'ケプラーは1619年に、惑星の速さの比を旋律として聞いた。天文学（LAS 210）では、イオ・エウロパ・ガニメデの1：2：4のような本物の共鳴を見る。'] },
    [U(14)]: { now: ['AI can now compose songs that sound natural, and streaming services choose music by numbers. Yet a song at a wedding or a funeral means something no number holds.', 'Hanslick argued in 1854 that music is "tonally moving forms". Rhetoric (LAS 140) asks how words move people; here we ask how much of music’s power the numbers explain.'],
      nowj: ['AI はいま、自然に聞こえる歌を作れ、配信サービスは数で音楽を選ぶ。それでも、結婚式や葬儀で流れる歌には、どんな数にも入らない意味がある。', 'ハンスリックは1854年に、音楽は「音で動く形」だと言った。修辞学（LAS 140）は言葉がどう人を動かすかを問い、ここでは音楽の力のどこまでを数が説明するかを問う。'] },
  };
  Object.assign(map[U(1)], hw(1, [MT + 'Boethius/'], []));
  Object.assign(map[U(12)], hw(12, [], [[['Claude E. Shannon, "Communication in the Presence of Noise," Proceedings of the IRE 37 (1949), sections I–II (the sampling theorem)', 'https://fab.cba.mit.edu/classes/S62.12/docs/Shannon_noise.pdf', 25, 'Shannon states Theorem 1: a signal with no frequencies above W is fixed by samples 1/(2W) seconds apart. Using it, why does 44,100 per second cover human hearing?', 'src'], ['クロード・シャノン「雑音のある通信」（1949、英語）第1〜2節（標本化定理）', 'https://fab.cba.mit.edu/classes/S62.12/docs/Shannon_noise.pdf', 25, 'シャノンの定理1：W より高い周波数をふくまない信号は、1/(2W) 秒ごとの標本で決まる。これを使うと、1秒に44,100回でなぜ人の聞こえる範囲がおさまる？', 'src']]]));
  map[U(14)].pp = { q: 'Choose one sound you met this month: a song, a ringtone, a bell, a tuning app, a rhythm game, a voice assistant, or a claim about music you read or heard. In 150–300 words, describe it, explain it with at least two ideas from this course, use at least one number, and say what the numbers explain and what they do not. End with one question you still have.', n: [150, 300],
    ck: ['Describes one real sound or claim, not an invented one', 'Uses at least two ideas from this course correctly (ratios, overtones, beats, the comma, equal temperament, A = 440, logarithmic hearing, lcm in rhythm, formants, sampling…)', 'Uses at least one number or calculation', 'Says what the numbers explain and what they cannot', 'Ends with one honest open question'],
    a: [['A: clear and connected', 'A video I saw said: "Music tuned to 432 Hz is more natural and healing than 440 Hz." First, A = 440 is an agreement, not nature: the lecture showed that concert pitch varied from place to place for centuries. The difference is a ratio, not a gap: 440 ÷ 432 ≈ 1.0185, which is about 32 cents, a third of a semitone. Every interval inside the song stays the same, because equal temperament keeps the same ratios at any starting pitch; the whole song is just slightly lower. The video said 432 matches "the Earth’s frequency", but the Earth’s main resonance is about 7.83 Hz, and 432 ÷ 7.83 ≈ 55.2, not a whole number, so even that claim does not fit. What the numbers explain: the size of the change and why the song still sounds like itself. What they cannot explain: whether someone feels calmer, which may come from expectation, memory or the music itself. My open question: could a fair blind test tell the two versions apart?', 'A real claim, two ideas used correctly (A = 440 as agreement, ratios and equal temperament), real calculations, what numbers can and cannot show, and an honest question.'],
      ['B: correct but thin', 'A video said 432 Hz is better than 440 Hz. I think this is not scientific. Music is made of frequencies, and 440 Hz is the standard. People should not believe everything online.', 'It doubts the claim, but uses no calculation, only one idea, and says nothing about what numbers cannot settle.'],
      ['C: not yet', 'Music is very important in my life. It makes me happy and helps me relax. Music and math are connected in many ways.', 'No real sound or claim is examined and no idea from the course is used: it talks about music without analyzing any.']] };
  map[U(14)].ppj = { q: '今月出会った音を1つ選ぶ（歌、着信音、鐘、チューニングのアプリ、リズムゲーム、音声アシスタント、読んだり聞いたりした音楽についての主張など）。400〜800字で、それを書き、この科目の考えを2つ以上使って説明し、数を1つ以上使い、数が説明できることとできないことを言う。最後に、まだ残る問いを1つ書く。', n: [400, 800],
    ck: ['本当に出会った音か主張を1つ書いている（作り話ではなく）', 'この科目の考えを2つ以上、正しく使っている（比、倍音、うなり、コンマ、平均律、ラ＝440、対数で聞く耳、リズムの最小公倍数、フォルマント、標本化など）', '数か計算を1つ以上使っている', '数が説明できることと、できないことを言っている', '最後に正直な問いを1つ書いている'],
    a: [['A：はっきりして、つながっている', '見た動画が「432ヘルツに合わせた音楽は、440ヘルツより自然で心をいやす」と言っていた。まず、ラ＝440は取り決めで、自然ではない。講義で見たように、演奏の高さは何百年も場所によってちがった。ちがいは差ではなく比で考える。440÷432≈1.0185 で、約32セント、半音の3分の1だ。平均律はどの高さから始めても同じ比を保つので、曲の中の音程はどれも変わらず、曲全体が少し低くなるだけだ。動画は432が「地球の周波数」に合うと言ったが、地球のおもな共鳴は約7.83ヘルツで、432÷7.83≈55.2 と整数にならないので、その主張も合わない。数が説明できるのは、変化の大きさと、曲がなぜ同じ曲に聞こえるか。説明できないのは、だれかが落ち着くと感じるかどうかで、それは期待や記憶や、音楽そのものから来るのかもしれない。残る問い：公平な目かくしの試験で、2つのちがいを聞き分けられるだろうか。', '本当の主張、考え2つ（取り決めとしてのラ＝440、比と平均律）の正しい使い方、本当の計算、数にできることとできないこと、正直な問いがある。'],
      ['B：正しいがうすい', '動画で、432ヘルツは440ヘルツよりよいと言っていた。科学的でないと思う。音楽は周波数でできていて、440ヘルツが標準だ。ネットのことを全部信じるべきではない。', '主張を疑ってはいるが、計算がなく、考えは1つだけで、数で決められないことにもふれていない。'],
      ['C：まだ', '音楽はわたしの生活でとても大事だ。楽しくなり、落ち着ける。音楽と数学はいろいろなところでつながっている。', '本当の音も主張も調べておらず、科目の考えも使っていない。分析せずに、音楽について話しているだけ。']] };
  TW_EDF(ID, ED, map);

  TW_EDX(ID, ED, {
    [U(13)]: [['Astronomy (LAS 210) studies orbits. Io goes around Jupiter in about 1.77 days and Europa in about 3.55 days. How many times does Io circle Jupiter while Europa circles once, and which musical interval has that ratio?', 'Twice; the ratio 2 : 1 is an octave', ['Three times; the ratio 3 : 2 is a fifth, the same ratio Pythagoras heard in the forge', 'Once; a unison', 'Four times; two octaves'], '3.55 ÷ 1.77 ≈ 2. Two orbits of Io for each orbit of Europa is the ratio 2 : 1, which in sound is an octave. The moons make no sound; the ratio is what they share with music.']],
    [U(6)]: [['Geometry (LAS 190) finds a mean proportional: between 1 and 2, the number x with 1 : x = x : 2. What is x, and where does it fall in the octave?', '√2 ≈ 1.414, six equal-tempered semitones: the tritone, exactly halfway', ['1.5, the perfect fifth, because the fifth is the middle of the octave and sounds the most stable of all', '1.25, the major third', '2, the octave itself'], '1 : x = x : 2 gives x² = 2, so x = √2 ≈ 1.414. In equal temperament 2^(6/12) = √2: six semitones, the tritone, the geometric middle of the octave. The fifth (1.5) is louder in our ears but is not the middle.']],
  }, {
    [U(13)]: [['天文学（LAS 210）は軌道を学ぶ。イオは約1.77日、エウロパは約3.55日で木星を回る。エウロパが1回回るあいだにイオは何回回り、その比はどの音程？', '2回。2：1の比はオクターブ', ['3回。3：2の比は5度で、ピタゴラスが鍛冶屋で聞いたのと同じ比', '1回。同じ音', '4回。2オクターブ'], '3.55÷1.77≈2。エウロパ1回にイオ2回は2：1で、音ならオクターブ。月は音を出さない。音楽と共有しているのは比だ。']],
    [U(6)]: [['幾何学（LAS 190）は比例中項を求める。1と2のあいだで、1：x＝x：2 となる x。x はいくつで、オクターブのどこに来る？', '√2≈1.414。平均律の半音6つで、ちょうどまんなかの三全音', ['1.5。5度はオクターブのまんなかで、いちばん安定して聞こえる音程だから', '1.25。長3度', '2。オクターブそのもの'], '1：x＝x：2 から x²＝2、x＝√2≈1.414。平均律では 2^(6/12)＝√2 で半音6つ、三全音がオクターブの幾何学的なまんなか。5度（1.5）は耳に強く聞こえるが、まんなかではない。']],
  });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las290', '2027-02', {
  "las290u13": {
    0: ["What did Kepler do in Harmonices Mundi?","Turned planets' speed ranges into musical intervals, and stated his third law",["Recorded the real sounds of the planets with an instrument he built for the purpose","Proved the Earth is flat","Wrote the first symphony"],"Kepler turned the planets’ speed ranges into intervals and, in the same book, stated his third law."]
  }
}, {
  "las290u13": {
    0: ["ケプラーは『世界の調和』で何をした？","惑星の速さの幅を音程に変え、第3法則を述べた",["そのために自分で作った道具で、惑星が出す本当の音を記録した","地球が平らだと証明した","最初の交響曲を書いた"],"ケプラーは惑星の速さの幅を音程にし、同じ本で第3法則を述べた。"]
  }
});
