/* LAS 220 情報学入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜150 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数・学習目標は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las220u1・las220u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）
   ・講の課題：📜 原典（シャノン「通信の数学的理論」（1948年）の序と第1・2・6・7・9・10・17節・ラブレス「覚え書き」A と G（1843年）・
     ユニコード標準第2章と漢字のFAQ・ポー「黄金虫」の暗号を解く場面・ハミング「誤りを見つけて正す符号」（1950年）と講演「あなたとあなたの研究」（1986年）・
     デンソーウェーブの QR コードの歴史・バベッジ『哲学者の生涯から』第5章（階差機関）・第8章（解析機関）・第18章（錠前と暗号）・
     ダイクストラ「グラフにかかわる二つの問題についての覚え書き」（1959年）・EWD1308（2001年）・「謙虚なプログラマー」（1972年）・
     クック「P 対 NP 問題」（クレイ数学研究所）・チューリング「計算可能な数について」（1936年）の序と第1・8・9節・
     アリアン5 第501便の事故調査委員会の報告（1996年）・RFC 1（1969年）・インターネット協会「インターネット小史」・
     NIST SP 800-63B（2017年）・英国 NCSC のパスワードの手引き・ディフィーとヘルマン「暗号の新しい方向」（1976年）・エリス「秘密でない暗号の歴史」・
     ムーア「集積回路にもっと部品をつめこむ」（1965年）・米国議会図書館の「形式の持続性」・NDSA「デジタル保存のレベル」）と
     📘 教科書（OpenStax の Introduction to Computer Science・Workplace Software Skills・Contemporary Mathematics の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページは約140語/分、古い原典は約120語/分、
     数式の多い論文は約100語/分、章末の問いのページは10分、短い問いのページは5分）。原典・教科書は英語。
     ほかの科目で読む原典はさける（シャノンは AI 101 の第3節と別の節、チューリング1950年は AI 101 なので1936年、
     ヒルベルトの問題・ユークリッド第7巻・火星探査機 MCO の報告はほかの科目で読むので使わない）。 */
(() => {
  const ID = 'las220', ED = '2027-04', PM = 10;
  const BK = {
    cs: ['OpenStax Introduction to Computer Science', 'https://openstax.org/books/introduction-computer-science/pages/'],
    ws: ['OpenStax Workplace Software Skills', 'https://openstax.org/books/workplace-software-skills/pages/'],
    cm: ['OpenStax Contemporary Mathematics', 'https://openstax.org/books/contemporary-mathematics/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', cq: 'Conceptual Questions', pe: 'Practice Exercises' };
  const QS = { rq: 'review-questions', cq: 'conceptual-questions', pe: 'practice-exercises' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const SH = 'https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf';
  const SHR = 'C. E. Shannon (1948), A Mathematical Theory of Communication, Bell System Technical Journal 27';
  const LV = 'https://www.fourmilab.ch/babbage/sketch.html';
  const TU = 'https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf';
  const D = {
    las220u1: {
      w: [null,
        'A bit is the information in the answer to a question whose two answers are equally likely. Such an answer cuts the possibilities in half, which is why twenty of them can single out one thing in about a million.',
        'A question that splits the possibilities about in half gains a full bit whatever the answer. "Is it a giraffe?" is almost always answered "no", so it removes very little uncertainty.',
        'Shannon measured information by how much it narrows down what might be true. He left meaning aside on purpose, so a message informs you to the degree that it rules out possibilities.',
        'If you already knew it, the message rules out nothing new. Your uncertainty does not shrink, so in Shannon’s sense it carries no information, however true or important it is.'],
      wj: [null,
        'ビットは、二つの答えが同じくらいありそうな質問の、答え1つ分の情報。その答えは候補を半分にするので、20回で約100万の中から1つを決められる。',
        '候補をほぼ半分に分ける質問は、答えがどちらでも1ビットまるごと得られる。「キリン？」はほとんどいつも「いいえ」なので、不確かさはほとんど減らない。',
        'シャノンは、情報を「本当かもしれないことを、どれだけしぼりこむか」で測った。意味はわざと外したので、メッセージは候補を消すぶんだけ情報をもつ。',
        'すでに知っていたことなら、新しく消える候補はない。不確かさが減らないので、どんなに正しく大事でも、シャノンの意味では情報は0。'],
      r: {
        0: ['Your friend thinks of one word from a list of 1,000 words. If each of your yes-or-no questions halves the remaining list, how many questions do you need at most?', '10, because 2 to the 10th power is 1,024', ['500', '100', '1,000'],
          'Each perfect question halves the list: 1,000, then 500, 250, 125 and so on. After 10 halvings at most one word is left, because 2^10 = 1,024 is the first power of 2 above 1,000.']
      },
      rj: {
        0: ['友だちが1000語のリストから1語を思いうかべる。はい・いいえの質問1つごとに残りのリストが半分になるなら、多くて何問いる？', '10問。2の10乗は1,024だから', ['500問', '100問', '1000問'],
          '完ぺきな質問1つでリストは半分になる。1000、500、250、125…。2の10乗＝1,024 は1000をこえる最初の2のべき乗なので、10回半分にすれば多くて1語しか残らない。']
      },
      x: [['In the introduction to "A Mathematical Theory of Communication" (1948), what does Shannon say about the meaning of messages?', 'Meaning is irrelevant to the engineering problem; what matters is that a message is one chosen from a set of possible messages', ['Meaning is the main thing his theory measures', 'Only English messages have meaning, so only they can be measured', 'Messages without meaning cannot be sent at all'],
        'Shannon writes that "these semantic aspects of communication are irrelevant to the engineering problem". Setting meaning aside is what let him measure any channel, from telephone lines to radio links.'],
        ['Shannon explains why he measures information with a logarithm. Which example does he give?', 'Two punched cards should have twice the capacity of one for storing information', ['A long letter should carry more meaning than a short one', 'A loud signal should carry more than a quiet one', 'A color photo should carry three times more than a black-and-white one'],
          'He writes that "two punched cards should have twice the capacity of one for information storage". With a logarithm, doubling the equipment adds capacity, which matches this intuition.'],
        ['A weather app in a desert city says "No rain today" every morning, and it is almost always right. In Shannon’s sense, how much information does that message usually carry?', 'Very little, because the outcome was almost certain before the message came', ['A lot, because the message is correct', 'Exactly one bit every time', 'It depends only on how long the message is'],
          'Information is the reduction of uncertainty. If you already expect no rain, the message removes almost no uncertainty. The rare message "Rain today" would carry much more.']],
      xj: [['シャノンは「通信の数学的理論」（1948年）の序で、メッセージの意味について何と言っている？', '意味は工学の問題には関係がない。大事なのは、メッセージがありうるメッセージの集まりから選ばれた1つだということ', ['意味こそ、この理論が測るおもなもの', '意味をもつのは英語のメッセージだけなので、それだけが測れる', '意味のないメッセージは送ることができない'],
        'シャノンは「通信の意味の面は、工学の問題には関係がない」と書く。意味を外したからこそ、電話線から無線まで、どんな通信路でも測れるようになった。'],
        ['シャノンは、情報を対数で測る理由を説明する。どんな例をあげている？', 'パンチカード2枚は、1枚の2倍の情報をたくわえられるはずだ', ['長い手紙は短い手紙より多くの意味を運ぶはずだ', '大きな信号は小さな信号より多く運ぶはずだ', 'カラー写真は白黒写真の3倍運ぶはずだ'],
          'シャノンは「パンチカード2枚は、情報をたくわえる力が1枚の2倍あるはずだ」と書く。対数を使うと、装置を2倍にすると容量が足し算でふえ、この感じ方に合う。'],
        ['砂漠の町の天気アプリが毎朝「今日は雨なし」と言い、ほとんどいつも当たる。シャノンの意味で、このメッセージはふつうどれだけの情報をもつ？', 'とても少ない。メッセージの前から、結果はほぼ確かだったから', ['多い。メッセージが正しいから', '毎回ちょうど1ビット', 'メッセージの長さだけで決まる'],
          '情報は不確かさが減ること。もともと雨なしと思っていれば、このメッセージはほとんど不確かさを減らさない。めったにない「今日は雨」のほうが、ずっと多くの情報をもつ。']],
      f: { tm: 'Example: "I played with my brother. He thought of an animal, and I found it with my 14th question. Counting honestly, 6 of my questions split the options roughly in half, such as "Does it live in water?" and "Is it bigger than a dog?". The other 8 were guesses like "Is it a cat?", which almost always got "no". If all 14 had been halving questions, I could have picked one animal out of about 16,000."',
        tmj: '例：「弟とやった。弟が動物を思いうかべ、14問目で当てた。正直に数えると、候補をほぼ半分に分けたのは6問（「水の中にすむ？」「犬より大きい？」など）。のこり8問は「ネコ？」のような当てずっぽうで、ほとんど「いいえ」だった。14問すべてが半分に分ける質問なら、約1万6000の動物から1つを当てられたはず。」',
        refs: [SHR + ', Introduction and sections 1, 2 and 6', 'J. R. Pierce (1980), An Introduction to Information Theory: Symbols, Signals and Noise, 2nd ed.', 'J. Gleick (2011), The Information: A History, a Theory, a Flood'] },
      ...RD(src('C. E. Shannon (1948), "A Mathematical Theory of Communication", Introduction and Part I, sections 1–2', 'C・E・シャノン「通信の数学的理論」（1948年）序と第1部1〜2節', SH, 38,
        'Copy Shannon’s sentence about meaning and his example of why a logarithm is natural. Then draw his diagram of a communication system and label its five parts with examples from a phone call.',
        '意味についてのシャノンの文と、対数が自然である理由の例を書きうつす。次に、通信のしくみの図をかき、5つの部分に電話の例で名前をつける。'),
        src('C. E. Shannon (1948), "A Mathematical Theory of Communication", section 6 "Choice, Uncertainty and Entropy"', 'C・E・シャノン「通信の数学的理論」第6節「選択・不確かさ・エントロピー」', SH, 13,
          'Find the three properties Shannon asks of a measure H. Then use his graph for two possibilities: where is H largest, and what does that tell you about a good yes-or-no question?',
          'シャノンが量 H にもとめる3つの性質をさがす。次に、二つの場合のグラフで、H がいちばん大きいのはどこか。それはよい「はい・いいえ」の質問について何を教える？'),
        tb('cs', '1.1', 'Computer Science', '1-1-computer-science', 35,
          'Note the section’s definition of computer science and two kinds of problems computer scientists study. Where would Shannon’s bit fit in that picture?',
          'この節の計算機科学の定義と、計算機科学者があつかう問題を2種類メモする。シャノンのビットはその中のどこに入る？'),
        qp('cs', 1, 'rq', 'Answer the review questions in writing first, then check your answers against section 1.1.', 'まず章末の確認問題に書いて答え、次に1.1節で答えを確かめる。'),
        qp('cs', 1, 'cq', 'Answer one conceptual question in a short paragraph.', '考える問いを1つえらび、短い段落で答える。', 5)),
      px: [['How many yes-or-no questions are needed to pick one of 64 equally likely things?', '6, because 2^6 = 64.', 'Powers of 2.'],
        ['Why does a surprising message carry more information than an expected one?', 'It rules out more of what you thought might happen, so it reduces your uncertainty more.', 'Surprise.'],
        ['Why does Shannon prefer a logarithmic measure of information?', 'It fits intuition: two punched cards should store twice as much as one. It is also convenient in engineering and mathematics.', 'Two cards.'],
        ['In section 6, when is the entropy H zero, and when is it largest?', 'Zero when one outcome is certain; largest when all outcomes are equally likely.', 'Certain or even.'],
        ['A coin lands heads 99 times out of 100. Is one toss worth more or less than one bit?', 'Less, because the result is almost certain. Only a fair coin gives a full bit.', 'Fair coin.'],
        ['Write two good first questions and one poor first question for guessing a classmate’s birthday month, and explain the difference.', 'Good: "Is it in the first half of the year?" and "Is it an odd-numbered month?" Poor: "Is it March?" The good ones split 12 months into 6 and 6; the poor one usually gets "no" and removes only one month.', 'Halves.']],
      pxj: [['同じくらいありそうな64個から1つを選ぶには、はい・いいえの質問がいくついる？', '6つ。2の6乗＝64だから。', '2のべき乗。'],
        ['意外なメッセージが、予想どおりのメッセージより多くの情報をもつのはなぜ？', '起こりうると思っていたことをより多く消すので、不確かさをより多く減らすから。', '意外さ。'],
        ['シャノンが情報を対数で測るのはなぜ？', '感じ方に合うから。パンチカード2枚は1枚の2倍たくわえるはず。工学と数学でも使いやすい。', 'カード2枚。'],
        ['第6節で、エントロピー H が0になるのはいつ？ いちばん大きいのはいつ？', '1つの結果が確かなときに0。すべての結果が同じくらいありそうなときにいちばん大きい。', '確かか、五分五分か。'],
        ['100回中99回表が出るコインがある。1回投げる結果は1ビットより多い？ 少ない？', '少ない。結果がほぼ確かだから。1ビットまるごとになるのは、表と裏が五分五分のコインだけ。', '公平なコイン。'],
        ['クラスメートの誕生月を当てる最初の質問として、よい質問を2つ、よくない質問を1つ書き、ちがいを説明する。', 'よい：「1〜6月？」「奇数の月？」 よくない：「3月？」 よい質問は12か月を6と6に分ける。よくない質問はたいてい「いいえ」で、1か月しか消えない。', '半分。']]
    },
    las220u2: {
      w: [null,
        'Each system was its own agreement about which number meant which character. Text saved under one agreement and read under another came out as the wrong characters. The problem was incompatible agreements, not the power of the computers.',
        'Each of the three channels has 256 values, from 0 to 255. 256 × 256 × 256 = 16,777,216, about 16.7 million combinations.',
        'Binary has only two digits, so each place counts twice the place to its right: 1, 2, 4, 8, 16. Decimal has ten digits, so each place is worth ten times more.',
        'Seven bits give 2^7 = 128 patterns, enough for English letters, digits and symbols. Korean has 11,172 modern syllables and Chinese tens of thousands of characters, far more than 128.'],
      wj: [null,
        'それぞれの方式が、どの数がどの文字かの「とりきめ」だった。あるとりきめで保存し、別のとりきめで読むと、ちがう文字になる。問題はとりきめが合わないことで、コンピューターの力ではない。',
        '赤・緑・青のそれぞれが0〜255の256通り。256×256×256＝16,777,216 で、約1670万通り。',
        '2進法は数字が2つしかないので、一つ左の位は2倍：1、2、4、8、16。10進法は数字が10あるので、10倍になる。',
        '7ビットは2の7乗＝128通りで、英語の文字・数字・記号には足りる。韓国語の現代の音節は11,172、漢字は何万もあり、128よりずっと多い。'],
      r: {
        0: ['A sensor sends the 8-bit pattern 00010110. What number does it stand for?', '22', ['14', '26', '110'],
          'Read the places from the right: 1, 2, 4, 8, 16 and so on. The 1s sit in the 16, 4 and 2 places, so the number is 16 + 4 + 2 = 22.']
      },
      rj: {
        0: ['センサーが8ビットの並び 00010110 を送る。何の数を表している？', '22', ['14', '26', '110'],
          '右から位を読む：1、2、4、8、16…。1があるのは16と4と2の位なので、16＋4＋2＝22。']
      },
      x: [['In Note A on the Analytical Engine (1843), Ada Lovelace compares the engine with the Jacquard loom. What does she say the engine weaves?', 'Algebraical patterns, just as the loom weaves flowers and leaves', ['Silk cloth for the royal court', 'Only tables of logarithms', 'Maps of the stars for sailors'],
        'Lovelace writes that the engine "weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves". Both follow patterns set by punched cards, so the engine works on symbols, not only on numbers.'],
        ['A Korean document shows as strange symbols on a friend’s old computer but opens correctly on yours. What is the most likely cause?', 'The two programs read the same bytes with different character encodings', ['The file was damaged by a virus on the way', 'Korean cannot be stored as bytes at all', 'The friend’s screen is too small for Hangul'],
          'The bytes are the same on both machines. What differs is the agreement used to turn numbers into characters. Saving and opening in the same encoding, such as UTF-8, fixes the mojibake.']],
      xj: [['解析機関についての「覚え書き」A（1843年）で、エイダ・ラブレスは機関をジャカード織機とくらべる。機関は何を織ると書いている？', '織機が花や葉を織るように、代数の模様を織る', ['宮廷のための絹の布', '対数の表だけ', '船乗りのための星の地図'],
        'ラブレスは「ジャカード織機が花や葉を織るように、解析機関は代数の模様を織る」と書く。どちらもパンチカードで決めた模様にしたがうので、機関は数だけでなく記号をあつかう。'],
        ['韓国語の文書が、友だちの古いコンピューターでは変な記号になるが、自分のでは正しく開く。いちばんありそうな原因は？', '二つのプログラムが、同じバイトをちがう文字コードで読んでいる', ['送るとちゅうでウイルスにこわされた', '韓国語はそもそもバイトで保存できない', '友だちの画面がハングルには小さすぎる'],
          'バイトはどちらのコンピューターでも同じ。ちがうのは、数を文字にするとりきめ。UTF-8 など同じ文字コードで保存して開けば、文字化けは直る。']],
      f: { tm: 'Example: "I am 27. The largest power of 2 that fits is 16, and 27 − 16 = 11. Next, 8 fits: 11 − 8 = 3. 4 does not fit, so that place is 0. 2 fits: 3 − 2 = 1, and then 1 fits. So 27 = 16 + 8 + 2 + 1, which is 11011 in binary. Check: 16 + 8 + 0 + 2 + 1 = 27."',
        tmj: '例：「わたしは27歳。入るいちばん大きな2のべき乗は16で、27−16＝11。次に8が入る：11−8＝3。4は入らないので、その位は0。2が入る：3−2＝1、最後に1が入る。だから 27＝16＋8＋2＋1 で、2進法では 11011。確かめ：16＋8＋0＋2＋1＝27。」',
        refs: ['The Unicode Consortium (2022), The Unicode Standard, Version 15.0, Chapter 2', 'A. A. Lovelace (1843), Notes by the Translator, in L. F. Menabrea, "Sketch of the Analytical Engine", Scientific Memoirs 3', 'C. Petzold (2000), Code: The Hidden Language of Computer Hardware and Software', 'K. Lunde (2009), CJKV Information Processing, 2nd ed.'] },
      ...RD(src('A. A. Lovelace (1843), "Sketch of the Analytical Engine" with Notes by the Translator, Note A', 'A・A・ラブレス「解析機関の概要」（1843年）訳者の覚え書き A', LV, 47,
        'Find where Lovelace says the engine "might act upon other things besides number" and her example about music. In your own words, explain why a machine that handles symbols can store a letter, a color or a song.',
        'ラブレスが、機関は「数のほかのものにもはたらきうる」と書く所と、音楽の例をさがす。記号をあつかう機械なら文字・色・歌をたくわえられる理由を、自分のことばで説明する。'),
        src('The Unicode Standard, Version 15.0, Chapter 2, sections 2.4 "Code Points and Characters" and 2.5 "Encoding Forms"', 'ユニコード標準15.0版 第2章 2.4節「符号位置と文字」と2.5節「符号化形式」', 'https://www.unicode.org/versions/Unicode15.0.0/ch02.pdf', 30,
          'Define a code point and an encoding form. How many bytes can one character take in UTF-8, and why does that make UTF-8 work well for both English and Korean text?',
          '符号位置と符号化形式を定義する。UTF-8 では1文字が何バイトになりうる？ それが英語と韓国語の両方の文章にうまく合うのはなぜ？'),
        src('Unicode Consortium, FAQ "Chinese and Japanese" (Han unification)', 'ユニコード・コンソーシアム「中国語と日本語」のFAQ（漢字の統合）', 'https://www.unicode.org/faq/han_cjk.html', 17,
          'What is Han unification, and why does the same code point sometimes look slightly different in Chinese, Japanese and Korean fonts?',
          '漢字の統合とは何か。同じ符号位置の字が、中国語・日本語・韓国語のフォントで少しちがって見えることがあるのはなぜ？'),
        tb('cm', '4.3', 'Converting with Base Systems', '4-3-converting-with-base-systems', 38,
          'Work through the examples that convert between base 10 and base 2. Then convert your birth year into binary and check it by converting back.',
          '10進法と2進法のあいだで変える例を順にやる。次に、自分の生まれた年を2進法にし、10進法にもどして確かめる。'),
        qp('cs', 5, 'rq', 'Answer the review questions about how data is represented, then check them against section 5.3.', 'データの表し方についての章末の確認問題に答え、5.3節で確かめる。')),
      px: [['Write 13 in binary.', '1101, because 8 + 4 + 0 + 1 = 13.', 'Places 8, 4, 2, 1.'],
        ['How many different patterns can 7 bits make? And 8 bits?', '128 and 256.', 'Doubling.'],
        ['In Unicode, what is the difference between a code point and an encoding form such as UTF-8?', 'A code point is the number given to a character; an encoding form is the rule that turns that number into bytes. UTF-8 uses 1 to 4 bytes per character.', 'Number and bytes.'],
        ['What is Han unification?', 'Giving one code point to a Chinese character that is shared by Chinese, Japanese and Korean, even when its usual shape differs a little by region.', 'One number.'],
        ['In Note A, what does Lovelace say the engine might do besides arithmetic?', 'Act on other things whose relations can be written in symbols, for example compose elaborate pieces of music.', 'Music.'],
        ['Explain to a younger student, in three sentences, how a photo of a red apple becomes zeros and ones.', 'The photo is cut into a grid of tiny squares called pixels. Each pixel gets three numbers from 0 to 255 for red, green and blue, so a red pixel might be 200, 20, 30. Each number is written in binary, eight zeros and ones each.', 'Grid, numbers, binary.']],
      pxj: [['13を2進法で書く。', '1101。8＋4＋0＋1＝13 だから。', '8・4・2・1の位。'],
        ['7ビットで何通りの並びができる？ 8ビットでは？', '128通りと256通り。', '2倍。'],
        ['ユニコードで、符号位置と UTF-8 のような符号化形式のちがいは？', '符号位置は文字にあたえる数。符号化形式はその数をバイトにする決まり。UTF-8 は1文字1〜4バイト。', '数とバイト。'],
        ['漢字の統合とは？', '中国語・日本語・韓国語で共通の漢字に、地域で形が少しちがっても、1つの符号位置をあたえること。', '1つの数。'],
        ['覚え書き A で、ラブレスは機関が計算のほかに何をしうると書いている？', '関係を記号で書けるほかのものにもはたらき、たとえば手のこんだ音楽を作曲しうる。', '音楽。'],
        ['赤いリンゴの写真がどうやって0と1になるかを、年下の生徒に3文で説明する。', '写真は画素という小さな四角のます目に分けられる。それぞれの画素は赤・緑・青の0〜255の3つの数をもち、赤い画素ならたとえば200、20、30。それぞれの数は2進法で、0と1の8けたで書かれる。', 'ます目・数・2進法。']]
    },
    las220u3: {
      w: ['Common letters appear many times in every message, so giving them the shortest codes saves the most time overall. E is the most common letter in English, so it got a single dot.',
        'Lossless methods only rewrite the data more compactly, so every bit can be rebuilt. Lossy methods drop details people barely notice, which saves much more space but cannot be undone.',
        'Neighboring pixels are often alike, and our eyes miss very fine changes. Compression stores the patterns and drops what we would not see anyway.',
        null,
        'A loud sound hides a quieter one at a similar pitch, so we would not hear the quiet one anyway. MP3 drops these masked sounds, and the file shrinks with little audible change.'],
      wj: ['よく出る文字はどのメッセージにも何度も出るので、それにいちばん短い符号をあたえると、全体でいちばん時間がへる。E は英語でいちばん多い文字なので、点1つになった。',
        '可逆の方法はデータをつめて書きなおすだけなので、すべてのビットをもどせる。非可逆の方法は人がほとんど気づかない細部をすてるので、ずっと小さくなるが、もとにはもどせない。',
        'となりあう画素はにていることが多く、目はとても細かい変化に気づかない。圧縮はパターンをたくわえ、どうせ見えないものをすてる。',
        null,
        '大きな音は、近い高さの小さな音をかくすので、小さな音はもともと聞こえない。MP3 はこのかくれた音をすてるので、聞いたかんじはほとんど変わらずにファイルが小さくなる。'],
      r: {
        3: ['A robot mostly sends "OK" and only rarely sends "FIRE". Which choice of codes makes its messages shortest on average?', 'A short code for "OK" and a longer code for "FIRE"', ['Codes of the same length for both', 'A long code for "OK" and a short code for "FIRE"', 'New random codes every day'],
          'The average length depends on how often each word is sent. A short code for the frequent "OK" saves a little on almost every message, while the rare "FIRE" costs a little extra only now and then.']
      },
      rj: {
        3: ['ロボットはほとんど「OK」を送り、ごくたまに「火事」を送る。平均でメッセージがいちばん短くなる符号の決め方は？', '「OK」に短い符号、「火事」に長めの符号', ['両方に同じ長さの符号', '「OK」に長い符号、「火事」に短い符号', '毎日新しい符号をでたらめに決める'],
          '平均の長さは、それぞれのことばをどれだけよく送るかで決まる。よく送る「OK」を短くすると、ほとんど毎回少しずつ得をし、めったにない「火事」はたまに少し長くなるだけ。']
      },
      x: [['In Poe’s story "The Gold-Bug" (1843), how does Legrand begin to read the secret message?', 'He counts which symbol appears most often and guesses it stands for e, the most common letter in English', ['He finds the key hidden inside a book', 'He tries every possible key one by one', 'He asks the pirate’s old servant'],
        'Legrand says, "in English, the letter which most frequently occurs is e", and the symbol 8 occurs most often. The uneven letter frequencies that let Morse give E the shortest code also give clues to a code-breaker.'],
        ['Shannon (section 7) estimates that ordinary English is about 50 percent redundant. Which example does he connect with redundancy?', 'Crossword puzzles, which are possible because many letters are fixed by the others', ['Typewriters, which have too many keys', 'Telegrams, which must use twice as many letters', 'Dictionaries, which list every possible word'],
          'Shannon notes that if redundancy were zero, any grid of letters would make a crossword. Because about half of English is fixed by its structure, missing letters can be guessed, and text can be compressed.']],
      xj: [['ポーの小説「黄金虫」（1843年）で、ルグランは暗号の文をどう読みはじめる？', 'いちばん多く出る記号を数え、それが英語でいちばん多い文字 e だと考える', ['本の中にかくされた鍵を見つける', 'ありうる鍵を1つずつ全部ためす', '海賊の年老いた召使いにきく'],
        'ルグランは「英語でいちばん多く出る文字は e だ」と言い、記号8がいちばん多く出る。モールスが E にいちばん短い符号をあたえた、その文字の出方のかたよりが、暗号を解く人の手がかりにもなる。'],
        ['シャノンは第7節で、ふつうの英語の冗長さは約50%と見つもる。かれが冗長さと結びつける例は？', 'クロスワードパズル。多くの文字がほかの文字から決まるので作れる', ['タイプライター。キーが多すぎる', '電報。2倍の文字が必要になる', '辞書。ありうる語をすべてのせる'],
          'シャノンは、冗長さが0なら、どんな文字のます目もクロスワードになると書く。英語の約半分は言語のしくみで決まるので、ぬけた文字を当てられ、文章を圧縮できる。']],
      f: { tm: 'Example: "I counted a 90-word paragraph from my diary. E came first with 52, then T with 38 and A with 33, while Q, X and Z did not appear at all. So in my writing too, E deserves the shortest code, just as Vail found in the printer’s type cases."',
        tmj: '例：「日記の90語の段落を数えた。いちばん多いのは E で52回、次に T が38回、A が33回で、Q・X・Z は1回も出なかった。だからわたしの文章でも、ヴェイルが印刷所の活字箱で見つけたように、E がいちばん短い符号にふさわしい。」',
        refs: ['D. A. Huffman (1952), A Method for the Construction of Minimum-Redundancy Codes, Proceedings of the IRE 40(9)', SHR + ', sections 7, 9 and 10', 'E. A. Poe (1843), The Gold-Bug', 'K. Sayood (2017), Introduction to Data Compression, 5th ed.'] },
      ...RD(src('E. A. Poe (1843), "The Gold-Bug", the part where Legrand explains how he read the cipher (in The Works of Edgar Allan Poe, Volume 1)', 'E・A・ポー「黄金虫」（1843年）ルグランが暗号の読み方を説明する場面（『ポー作品集』第1巻）', GB(2147), 27,
        'Follow Legrand’s steps: which symbol does he count first, which common word does he look for next, and how do frequent letters help him? Then explain, with the same idea, why Morse code gave E the shortest signal.',
        'ルグランの手順を追う。最初に数える記号はどれ？ 次にさがすよく出る語は？ よく出る文字はどう役に立つ？ 同じ考えで、モールス符号が E にいちばん短い信号をあたえた理由を説明する。'),
        src('C. E. Shannon (1948), "A Mathematical Theory of Communication", section 7 "The Entropy of an Information Source"', 'C・E・シャノン「通信の数学的理論」第7節「情報源のエントロピー」', SH, 13,
          'Find Shannon’s estimate of the redundancy of English and his remark about crossword puzzles. Explain why redundancy is what makes compression possible.',
          '英語の冗長さについてのシャノンの見つもりと、クロスワードパズルについての所をさがす。冗長さがあるから圧縮できる理由を説明する。'),
        src('C. E. Shannon (1948), sections 9 "The Fundamental Theorem for a Noiseless Channel" and 10 "Discussion and Examples"', 'C・E・シャノン 第9節「雑音のない通信路の基本定理」と第10節「議論と例」', SH, 19,
          'In section 10, find the source with letters A, B, C and D of probabilities 1/2, 1/4, 1/8 and 1/8, and the code Shannon gives for it. Check that the most frequent letter has the shortest code and compute the average length per letter.',
          '第10節で、確率が 1/2・1/4・1/8・1/8 の文字 A・B・C・D の情報源と、シャノンがあたえる符号をさがす。いちばん多い文字がいちばん短い符号か確かめ、1文字あたりの平均の長さを計算する。'),
        tb('ws', '2.2', 'Files and Folders', '2-2-files-and-folders', 32,
          'Find what the section says about compressing files and folders. Which file types on your own phone or computer use lossless compression, and which use lossy?',
          'ファイルとフォルダーの圧縮について書かれた所をさがす。自分のスマホやコンピューターのファイルの種類のうち、可逆圧縮はどれ、非可逆圧縮はどれ？'),
        tb('cs', '5.3', 'Machine-Level Information Representation', '5-3-machine-level-information-representation', 22,
          'Note how the section represents numbers, characters and other data in bits. For one kind of data, say what must be agreed on before it can be compressed.',
          '数・文字・ほかのデータをビットでどう表すかをメモする。データを1種類えらび、圧縮する前に何をとりきめておく必要があるかを書く。')),
      px: [['What is the difference between lossless and lossy compression? Give one example of each.', 'Lossless gives back exactly the original, as in a ZIP file. Lossy drops details people barely notice, as in JPEG photos or MP3 music.', 'Exact or close.'],
        ['In "The Gold-Bug", why does Legrand start with the most frequent symbol?', 'Because e is the most common letter in English, the most common symbol probably stands for e.', 'Frequency.'],
        ['Shannon says English is about 50 percent redundant. What does that mean in plain words?', 'About half of what we write is fixed by the structure of the language, and about half is chosen freely.', 'Half fixed.'],
        ['In Shannon’s example with A, B, C, D (probabilities 1/2, 1/4, 1/8, 1/8), what is the average code length per letter?', '1/2 × 1 + 1/4 × 2 + 1/8 × 3 + 1/8 × 3 = 1.75 bits, the same as the entropy of the source.', 'Weight by probability.'],
        ['Why does zipping a ZIP file again hardly make it smaller?', 'The first compression already removed most of the patterns. What is left looks almost random, and random data cannot be shortened.', 'No patterns left.'],
        ['Design a short code for the five messages you send most often, such as "ok" or "on my way". Give the most frequent one the shortest code and explain your choice.', 'For example: "ok" = 1, "on my way" = 2, "call me" = 31, "thanks" = 32, "see you" = 33. I send "ok" most, so it gets one symbol; rarer messages get two.', 'Frequent = short.']],
      pxj: [['可逆圧縮と非可逆圧縮のちがいは？ それぞれ例を1つ。', '可逆はもとのとおりにもどる（ZIP ファイル）。非可逆は人がほとんど気づかない細部をすてる（JPEG の写真・MP3 の音楽）。', 'ぴったりか、ほぼか。'],
        ['「黄金虫」で、ルグランがいちばん多い記号から始めるのはなぜ？', '英語でいちばん多い文字は e なので、いちばん多い記号はたぶん e だから。', '出る回数。'],
        ['シャノンは英語の冗長さを約50%と言う。わかりやすく言うと？', '書くことの約半分は言語のしくみで決まり、約半分は自由に選ばれる。', '半分は決まっている。'],
        ['シャノンの A・B・C・D（確率 1/2・1/4・1/8・1/8）の例で、1文字あたりの平均の符号の長さは？', '1/2×1＋1/4×2＋1/8×3＋1/8×3＝1.75ビット。情報源のエントロピーと同じ。', '確率で重みをつける。'],
        ['ZIP ファイルをもう一度 ZIP にしても、ほとんど小さくならないのはなぜ？', '最初の圧縮でパターンのほとんどがなくなった。残りはほぼでたらめに見え、でたらめなデータは短くできない。', 'パターンが残っていない。'],
        ['自分がいちばんよく送るメッセージ5つ（「OK」「いま向かってる」など）の短い符号を決める。いちばん多いものをいちばん短くし、理由を書く。', '例：「OK」＝1、「いま向かってる」＝2、「電話して」＝31、「ありがとう」＝32、「またね」＝33。「OK」がいちばん多いので記号1つ、少ないものは2つ。', '多い＝短い。']]
    },
    las220u4: {
      w: ['Hamming’s relay computer could only detect an error and stop, so a whole weekend of calculation was lost. That frustration made him ask why the machine could not also locate the error and fix it.',
        null,
        'A QR code stores extra error-correcting data at one of several levels. At the highest level about 30 percent of the code can be damaged, and the phone can still rebuild the message.',
        'Sending every bit three times triples the size. A few cleverly chosen check bits can find and fix a single error at a much smaller cost, so good codes buy reliability with little extra data.',
        'Denso Wave, a parts maker in the Toyota group, needed a code that held more than a barcode and could be read fast on factory floors to track car parts. Phones and payments came much later.'],
      wj: ['ハミングのリレー式コンピューターは、誤りを見つけると止まるだけだったので、週末の計算がまるごと消えた。このくやしさから、なぜ機械が誤りの場所を見つけて直せないのかと考えた。',
        null,
        'QR コードは、誤りを直すための余分なデータをいくつかの段階でもつ。いちばん高い段階では、約30%がこわれても、スマホはメッセージを組み立てなおせる。',
        'どのビットも3回送ると、大きさは3倍になる。うまく選んだ少しのチェック用ビットなら、ずっと少ない費用で1つの誤りを見つけて直せる。よい符号は、少しの余分なデータで信頼性を買う。',
        'トヨタグループの部品会社デンソーウェーブは、バーコードより多くをのせられ、工場ですばやく読める符号がほしかった。車の部品を追うため。スマホや支払いはずっとあと。'],
      r: {
        1: ['A message protected by a Hamming code arrives with one flipped bit. What can the receiver do?', 'Use the pattern of failed checks to find the wrong bit and flip it back', ['Ask the sender to repeat the whole message', 'Throw the message away, since errors cannot be located', 'Nothing, because check bits only show that some error exists'],
          'Each check bit watches a different group of positions, so the set of failed checks is different for every position. That pattern names the wrong bit, and the receiver can correct it without asking again.']
      },
      rj: {
        1: ['ハミング符号で守られたメッセージが、1ビットだけ反転して届く。受けとる側は何ができる？', 'うまくいかなかったチェックの組み合わせから誤ったビットを見つけ、もとにもどす', ['送り手にメッセージ全体をもう一度送ってもらう', '誤りの場所はわからないので、メッセージをすてる', '何もできない。チェック用ビットは誤りがあることしか示さない'],
          'チェック用ビットはそれぞれちがう位置の組を見張るので、うまくいかないチェックの組み合わせは位置ごとにちがう。その組み合わせが誤ったビットを指し、受けとる側はききなおさずに直せる。']
      },
      x: [['Hamming’s 1950 paper opens by saying what led him to study error-correcting codes. What was it?', 'Large computing machines that must perform many operations without a single error in the end result', ['Radio broadcasts that were too quiet to hear', 'A number puzzle in a newspaper', 'Telephone bills that were often wrong'],
        'The paper begins: the author "was led to the study given in this paper from a consideration of large scale computing machines" that must run "without a single error in the end result". The practical problem came first.'],
        ['According to Denso Wave’s history of the QR code, why are its three position marks squares?', 'Hara chose the pattern least likely to appear on business forms and other printed matter, so it would not be confused with other marks', ['Squares are cheaper to print than circles', 'Squares match the shape of car parts', 'Round marks were already owned by another company'],
          'Hara said the square pattern was "the pattern least likely to appear on various business forms and the like". A mark that rarely occurs by accident lets the reader find the code quickly and reliably.']],
      xj: [['ハミングの1950年の論文は、誤りを直す符号を研究するようになったきっかけから始まる。それは何？', '最後の結果に1つの誤りもなく、たくさんの演算をしなければならない大型の計算機', ['小さすぎて聞こえないラジオ放送', '新聞の数のパズル', 'よくまちがう電話料金の請求書'],
        '論文は、著者が「大規模な計算機を考えることから、この研究に導かれた」と始まる。計算機は「最後の結果に1つの誤りもなく」動かなければならない。実際の問題が先にあった。'],
        ['デンソーウェーブの QR コードの歴史によると、3つの位置の目印が四角いのはなぜ？', '原は、仕事の書類などの印刷物にいちばん出てきにくい模様を選んだ。ほかの印とまちがえないため', ['四角は丸より印刷が安い', '四角は車の部品の形に合う', '丸い印はほかの会社のものだった'],
          '原は、四角の模様は「いろいろな仕事の書類などに、いちばん出てきにくい模様」だったと言う。たまたま出ることの少ない印なら、読みとる機械がすばやく確かに符号を見つけられる。']],
      f: { tm: 'Example: "I covered one corner of a café’s QR code with my thumb, and it still scanned. Two fingers over the middle: still fine. When my hand covered about a third of the code, including one of the big corner squares, it failed. So the code survives a lot of damage, but the corner squares matter most, because the phone uses them to find the code at all."',
        tmj: '例：「カフェの QR コードのすみを親指でかくしても、読みとれた。まん中に指2本：まだだいじょうぶ。手で約3分の1をかくし、大きな角の四角の1つもかくしたら、読めなかった。符号は大きなこわれにもたえるが、角の四角がいちばん大事。スマホはそれで符号を見つけるから。」',
        refs: ['R. W. Hamming (1950), Error Detecting and Error Correcting Codes, Bell System Technical Journal 29(2)', 'R. W. Hamming (1986), You and Your Research, talk at Bell Communications Research', SHR + ', section 17', 'T. M. Cover and J. A. Thomas (2006), Elements of Information Theory, 2nd ed.'] },
      ...RD(src('R. W. Hamming (1950), "Error Detecting and Error Correcting Codes", Bell System Technical Journal 29(2), sections 1–3', 'R・W・ハミング「誤りを見つける符号と誤りを直す符号」（1950年）第1〜3節', 'https://archive.org/details/bstj29-2-147', 22,
        'Copy the sentence that says what led Hamming to the problem. Then explain in your own words how the "checking number" gives the position of a single error, with zero meaning no error.',
        'ハミングがこの問題に導かれたきっかけの文を書きうつす。次に、「チェック番号」が1つの誤りの位置を示し、0なら誤りなしになるしくみを、自分のことばで説明する。'),
        src('R. W. Hamming (1986), "You and Your Research" (transcript of a talk at Bell Communications Research), the talk before the questions and answers', 'R・W・ハミング「あなたとあなたの研究」（1986年の講演の記録）質疑応答の前まで', 'https://www.cs.virginia.edu/~robins/YouAndYourResearch.html', 75,
          'Find two pieces of Hamming’s advice, for example about important problems, working with the door open, or "luck favors the prepared mind". Which one fits the way a stopped computer led him to error-correcting codes?',
          'ハミングの助言を2つさがす（大事な問題・ドアを開けて働く・「幸運は準備した心に味方する」など）。止まったコンピューターから誤りを直す符号が生まれた話に合うのはどれ？'),
        src('C. E. Shannon (1948), section 17 "An Example of Efficient Coding"', 'C・E・シャノン 第17節「効率のよい符号の例」', SH, 5,
          'Shannon gives a seven-symbol code "found by a method due to R. Hamming". Which positions carry the message and which are check symbols? Write down the three even-parity rules.',
          'シャノンは「R・ハミングによる方法で見つけた」7記号の符号を示す。メッセージを運ぶ位置と、チェック用の位置はどれ？ 3つの「偶数にする」決まりを書き出す。'),
        src('Denso Wave, "History of QR Code"', 'デンソーウェーブ「QR コードの歴史」（英語）', 'https://www.qrcode.com/en/history/', 15,
          'Why did Denso Wave need a new code, and what problem of barcodes did it solve? Why are the position marks squares?',
          'デンソーウェーブはなぜ新しい符号が必要だった？ バーコードのどんな問題を解いた？ 位置の目印が四角いのはなぜ？'),
        tb('ws', '1.2', 'Computer Hardware and Networks', '1-2-computer-hardware-and-networks', 16,
          'List the storage devices and network links in the section. For each, give one way a bit could be flipped on the way.',
          'この節に出てくる記憶装置とネットワークのつながりをならべる。それぞれ、ビットがとちゅうで反転しうる原因を1つ書く。')),
      px: [['Why does repeating each bit three times protect data, and what does it cost?', 'A single flipped bit is outvoted by the other two copies. The cost is three times the size.', 'Majority vote.'],
        ['In Hamming’s seven-bit code, how many bits carry the message and how many are checks?', '4 carry the message and 3 are check bits.', 'Shannon’s section 17.'],
        ['Checks 1 and 4 fail and check 2 passes. Which bit is wrong?', 'Bit 5, because the checking number is 101 in binary, which is 4 + 1 = 5.', 'Read the failed checks as a binary number.'],
        ['Hamming quotes Pasteur on luck. What is the saying, and what does Hamming mean by it?', '"Luck favors the prepared mind": you cannot plan exactly what you will discover, but preparation lets you recognize it and use it.', 'Prepared.'],
        ['Why can a QR code at its highest level still be read with a sticker over part of it?', 'About 30 percent of the code is error-correcting data, so the hidden part can be rebuilt from the rest.', 'Redundancy.'],
        ['Name two places in daily life where error correction quietly works, and say what would go wrong without it.', 'QR payments and phone calls. Without it, one scratch would stop a payment, and calls would crackle and drop whenever the signal is weak.', 'Two examples.']],
      pxj: [['どのビットも3回くりかえすとデータが守られるのはなぜ？ 費用は？', '1つ反転しても、ほかの2つの写しの多数決で負ける。費用は大きさが3倍になること。', '多数決。'],
        ['ハミングの7ビットの符号で、メッセージを運ぶのは何ビット？ チェック用は？', 'メッセージは4ビット、チェック用は3ビット。', 'シャノンの第17節。'],
        ['チェック1と4がうまくいかず、チェック2はうまくいく。誤っているのはどのビット？', '5番目のビット。チェック番号は2進法で101、つまり4＋1＝5。', 'うまくいかないチェックを2進数として読む。'],
        ['ハミングは幸運についてパスツールのことばを引く。どんなことばで、ハミングは何を言いたい？', '「幸運は準備した心に味方する」。何を見つけるかは計画できないが、準備があれば見つけたときに気づいて生かせる。', '準備。'],
        ['いちばん高い段階の QR コードが、一部にシールをはっても読めるのはなぜ？', '符号の約30%が誤りを直すためのデータなので、かくれた所を残りから組み立てなおせるから。', '冗長さ。'],
        ['暮らしの中で誤り訂正がこっそり働いている所を2つあげ、それがないと何が困るかを書く。', 'QR での支払いと電話。ないと、傷1つで支払いが止まり、電波が弱いと電話がざらざら切れる。', '2つの例。']]
    },
    las220u5: {
      w: ['An algorithm must end after a finite number of steps, and each step must be exact enough for a machine to follow without guessing. A cook’s recipe is similar, but usually less exact.',
        null,
        'Binary search throws away half the list after one look. That is safe only if the order tells you which half cannot hold the name; in an unsorted list the name could be anywhere.',
        'A billion is about 2 to the 30th power, so halving a billion names about 30 times leaves one. Each doubling of the list adds just one more step.',
        'The number of steps is how many times you can halve n before one item is left, which is the base-2 logarithm of n. Doubling the list adds one step instead of doubling the work.'],
      wj: ['アルゴリズムは、かぎられた手順で終わり、どの手順も機械が迷わずにしたがえるほど正確でなければならない。料理のレシピもにているが、ふつうはもっとあいまい。',
        null,
        '二分探索は、1回見るだけでリストの半分をすてる。それが安全なのは、並び順から、どちらの半分に名前がないかがわかるときだけ。並んでいないリストなら、名前はどこにでもありうる。',
        '10億は約2の30乗なので、10億の名前を約30回半分にすると1つ残る。リストが2倍になるごとに、1手順ふえるだけ。',
        '手順の数は、n を何回半分にすると1つになるか、つまり n の2を底とする対数。リストが2倍になっても、仕事は2倍ではなく1手順ふえるだけ。'],
      r: {
        1: ['Your school keeps a sorted list of 1,000 student IDs. Using binary search, about how many checks do you need at most to find one ID?', 'About 10', ['About 500', 'About 100', 'Exactly 1,000'],
          '1,000 is just under 2^10 = 1,024, so ten halvings leave a single ID. Checking one by one could take all 1,000 looks.']
      },
      rj: {
        1: ['学校には並べた1000人の学生番号のリストがある。二分探索で1つの番号をさがすと、多くて約何回の確認がいる？', '約10回', ['約500回', '約100回', 'ちょうど1000回'],
          '1000は2の10乗＝1,024 より少し小さいので、10回半分にすると番号が1つ残る。1つずつ調べると1000回かかることもある。']
      },
      x: [['In Note G (1843), Ada Lovelace sets out, step by step, how the Analytical Engine could compute which numbers?', 'The Bernoulli numbers', ['The prime numbers up to a million', 'The digits of pi', 'Tables of tides for sailors'],
        'Note G ends with a table of numbered operations for computing Bernoulli numbers, often called the first published computer program. It is an algorithm: exact steps that a machine could follow.'],
        ['Lovelace writes in Note G that the engine "has no pretensions whatever to originate anything". What does she mean?', 'It can do whatever we know how to order it to perform, but it does not invent', ['It will soon think for itself', 'It is too slow to be useful', 'It can handle numbers but never symbols'],
          'Her next sentence is: "It can do whatever we know how to order it to perform." An algorithm gives the machine its power, and the algorithm comes from people.']],
      xj: [['「覚え書き」G（1843年）で、エイダ・ラブレスは、解析機関がどの数を計算する手順を一つずつ書いている？', 'ベルヌーイ数', ['100万までの素数', '円周率のけた', '船乗りのための潮の表'],
        '覚え書き G の終わりには、ベルヌーイ数を計算する番号つきの操作の表がある。最初に発表されたコンピューターのプログラムとよく言われる。機械がしたがえる正確な手順、つまりアルゴリズム。'],
        ['ラブレスは覚え書き G で、機関は「何かを生み出すふりはまったくしない」と書く。どういう意味？', '人が命じ方を知っていることなら何でもするが、自分で発明はしない', ['もうすぐ自分で考えるようになる', 'おそすぎて役に立たない', '数はあつかえるが、記号はけっしてあつかえない'],
          '次の文は「機関は、われわれが命じ方を知っていることなら何でもできる」。機械の力はアルゴリズムから来て、アルゴリズムは人から来る。']],
      f: { tm: 'Example: "I picked 73. My sister asked: more than 50? Yes. More than 75? No. More than 62? Yes. More than 68? Yes. More than 71? Yes. More than 73? No. Is it 72? No, so it is 73. That took 7 questions, as expected, because 2^7 = 128 is more than 100."',
        tmj: '例：「わたしは73を選んだ。妹がきく：50より大きい？ はい。75より大きい？ いいえ。62より大きい？ はい。68より大きい？ はい。71より大きい？ はい。73より大きい？ いいえ。72？ いいえ。だから73。予想どおり7問。2の7乗＝128 は100より大きいから。」',
        refs: ['A. A. Lovelace (1843), Notes by the Translator, Note G, in L. F. Menabrea, "Sketch of the Analytical Engine"', 'C. Babbage (1864), Passages from the Life of a Philosopher, Chapter V', 'D. E. Knuth (1997), The Art of Computer Programming, Vol. 1: Fundamental Algorithms, 3rd ed.', 'T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein (2022), Introduction to Algorithms, 4th ed.'] },
      ...RD(src('A. A. Lovelace (1843), "Sketch of the Analytical Engine" with Notes by the Translator, Note G', 'A・A・ラブレス「解析機関の概要」（1843年）訳者の覚え書き G', LV, 36,
        'Find Lovelace’s plan for computing the Bernoulli numbers. You need not follow all the algebra: note how she breaks the work into numbered operations and stored variables. Then copy her sentence about the engine having "no pretensions whatever to originate anything" and say whether it still holds today.',
        'ベルヌーイ数を計算するラブレスの計画をさがす。代数を全部追わなくてよい。仕事を番号つきの操作とたくわえた変数に分けるやり方をメモする。次に、機関は「何かを生み出すふりはまったくしない」の文を書きうつし、今もあてはまるかを書く。'),
        src('C. Babbage (1864), Passages from the Life of a Philosopher, Chapter V "Difference Engine No. 1"', 'C・バベッジ『哲学者の生涯から』（1864年）第5章「階差機関1号」', GB(57532), 61,
          'Find how Babbage explains tables by differences with the piles of cannon balls in the Arsenal. Make a table of the squares 1, 4, 9, 16, 25 and their differences, and show how the next square can be made by addition alone.',
          'バベッジが、兵器庫の砲弾の山を使って差による表を説明する所をさがす。平方数 1・4・9・16・25 と、その差の表を作り、次の平方数を足し算だけで作れることを示す。'),
        tb('cs', '3.1', 'Introduction to Data Structures and Algorithms', '3-1-introduction-to-data-structures-and-algorithms', 30,
          'Note the section’s definitions of an algorithm and of a data structure. Why does binary search depend on a data structure kept in order?',
          'アルゴリズムとデータ構造の定義をメモする。二分探索が、順に並べたデータ構造にたよるのはなぜ？'),
        qp('cs', 3, 'rq', 'Answer the review questions on algorithms in writing, then check them against sections 3.1 to 3.3.', 'アルゴリズムについての章末の確認問題に書いて答え、3.1〜3.3節で確かめる。')),
      px: [['Name the two properties that make a list of steps an algorithm.', 'It is finite, ending after a limited number of steps, and every step is exact, so it can be followed without guessing.', 'Ends, exact.'],
        ['At most how many checks does binary search need for 100 sorted numbers?', '7, because 2^7 = 128 is the first power of 2 above 100.', 'Powers of 2.'],
        ['What is the method of differences behind Babbage’s Difference Engine?', 'In a table of a polynomial, the differences between neighboring values become constant after a few steps, so each new value can be made by additions alone.', 'Squares and their differences.'],
        ['What does Lovelace mean by "no pretensions whatever to originate anything"?', 'The engine does only what we know how to order it to do; it follows the algorithm and does not invent new ones.', 'Orders.'],
        ['For a million sorted names, how many checks does one-by-one search need in the worst case, and binary search?', 'A million for one-by-one search; about 20 for binary search.', 'n and log n.'],
        ['Write an algorithm, in exact numbered steps, for finding a word in a paper dictionary. Mark the step that uses the sorted order.', '1. Open the dictionary near the middle. 2. Compare the first word on the page with your word. 3. (Uses the order.) If your word comes earlier, keep only the front part; otherwise keep the back part. 4. Open the middle of the part you kept. 5. Repeat steps 2 to 4 until the word is on the open page. 6. Read down the page to find it.', 'Halve each time.']],
      pxj: [['手順のならびをアルゴリズムにする2つの性質は？', 'かぎられた手順で終わること、どの手順も迷わずにしたがえるほど正確なこと。', '終わる・正確。'],
        ['並べた100の数で、二分探索は多くて何回の確認がいる？', '7回。2の7乗＝128 は100をこえる最初の2のべき乗だから。', '2のべき乗。'],
        ['バベッジの階差機関のもとにある「差の方法」とは？', '多項式の値の表では、となりあう値の差が何段かで一定になるので、新しい値を足し算だけで作れる。', '平方数とその差。'],
        ['「何かを生み出すふりはまったくしない」で、ラブレスは何を言いたい？', '機関は、命じ方を知っていることしかしない。アルゴリズムにしたがい、新しいアルゴリズムは発明しない。', '命じること。'],
        ['並べた100万の名前で、1つずつさがすと最悪何回？ 二分探索では？', '1つずつなら100万回。二分探索なら約20回。', 'n と log n。'],
        ['紙の辞書で語をさがすアルゴリズムを、番号つきの正確な手順で書く。並び順を使う手順に印をつける。', '1. 辞書のまん中あたりを開く。2. ページの最初の語と、さがす語をくらべる。3.（並び順を使う）さがす語が前なら前の部分だけ、そうでなければうしろの部分だけ残す。4. 残した部分のまん中を開く。5. 語が開いたページにあるまで2〜4をくりかえす。6. ページを上から読んで見つける。', '毎回半分。']]
    },
    las220u6: {
      w: ['Bubble sort may need about n passes, and each pass compares about n neighbors, so the work grows like n × n. Doubling the list makes it about four times slower.',
        'Merge sort splits the list until each piece is trivially sorted, then merges sorted pieces by always taking the smaller front item. Solving small halves and combining them is called divide and conquer.',
        'For a million items, merge sort needs about 20 million steps and bubble sort about a trillion. No realistic speed-up of a machine closes a gap that large; only a better method does.',
        null,
        'Bubble sort needs about n × n, a trillion comparisons; merge sort about n × 20, or 20 million. A trillion divided by 20 million is 50,000.'],
      wj: ['バブルソートは約 n 回まわり、1回ごとに約 n 組のとなりをくらべるので、仕事は n×n のようにふえる。リストが2倍になると、約4倍おそくなる。',
        'マージソートは、かけらが当然並んでいるほど小さくなるまでリストを分け、前の小さいほうを取りながら、並んだかけらを合わせていく。小さな半分を解いて合わせるやり方を分割統治という。',
        '100万個なら、マージソートは約2000万手順、バブルソートは約1兆手順。機械を速くするだけでは、これほどの差はうまらない。うめられるのは、よりよい方法だけ。',
        null,
        'バブルソートは約 n×n で1兆回、マージソートは約 n×20 で2000万回くらべる。1兆÷2000万＝5万。'],
      r: {
        3: ['A list 3, 1, 2 is sorted by bubble sort. What does the list look like after the first pass?', '1, 2, 3', ['3, 2, 1', '1, 3, 2', '2, 1, 3'],
          'Bubble sort compares neighbors from the left and swaps any pair in the wrong order. 3 and 1 swap, giving 1, 3, 2; then 3 and 2 swap, giving 1, 2, 3. Here one pass happens to finish the job.']
      },
      rj: {
        3: ['リスト 3, 1, 2 をバブルソートで並べる。1回目にひととおりまわったあと、リストはどうなっている？', '1, 2, 3', ['3, 2, 1', '1, 3, 2', '2, 1, 3'],
          'バブルソートは左からとなりどうしをくらべ、順番がちがう組を入れかえる。3と1を入れかえて 1, 3, 2、次に3と2を入れかえて 1, 2, 3。この例では1回で並べ終わる。']
      },
      x: [['In his autobiography (chapter VIII), Babbage describes "carrying the tens by anticipation". What problem did it solve?', 'Carries passed slowly from digit to digit, so he made the engine foresee them and make all the carries in one unit of time', ['The engine could not add numbers larger than ten', 'Workers often forgot to carry digits when copying tables', 'The engine needed a person to lift heavy parts'],
        'Babbage writes that the difficulty lay in "the reduction of the time required to effect the carriage", and that the answer was "teaching the Engine to foresee". He beat the problem with a better idea, not a stronger machine.'],
        ['A shop must sort 10 million orders every night. Its new computer is 100 times faster, but it still runs bubble sort. What change would help most?', 'Switch to merge sort, because at this size its advantage is far larger than a factor of 100', ['Buy an even faster computer', 'Sort the orders twice to be safe', 'Sort only the first half of the orders'],
          'For 10 million items, n × n is about 10^14 steps, while n × log n is about 2.3 × 10^8, a gap of more than 400,000 times. A machine 100 times faster cannot close it; the algorithm can.']],
      xj: [['バベッジは自伝の第8章で「くり上がりの先読み」を書く。これはどんな問題を解いた？', 'くり上がりが1けたずつゆっくり伝わったので、機関に先読みさせ、すべてのくり上がりを1単位の時間でするようにした', ['機関は10より大きい数を足せなかった', '表を写す人がよくくり上がりを忘れた', '機関の重い部品を人が持ち上げる必要があった'],
        'バベッジは、むずかしさは「くり上がりにかかる時間を短くすること」にあり、答えは「機関に先を見ることを教える」ことだったと書く。強い機械ではなく、よりよい考えで解いた。'],
        ['ある店は毎晩1000万件の注文を並べかえる。新しいコンピューターは100倍速いが、まだバブルソートを使っている。いちばん役に立つ変更は？', 'マージソートに変える。この大きさでは、その有利さは100倍よりずっと大きいから', ['もっと速いコンピューターを買う', '念のため2回並べかえる', '注文の前半だけ並べかえる'],
          '1000万個なら、n×n は約10の14乗、n×log n は約2.3×10の8乗で、40万倍以上の差。100倍速い機械ではうまらないが、アルゴリズムならうまる。']],
      f: { tm: 'Example: "My cards: 7, 2, 9, 4, 1, 8, 3, 6. Sorted pairs: (2, 7) (4, 9) (1, 8) (3, 6). Merged into fours: (2, 4, 7, 9) and (1, 3, 6, 8). Final merge, always taking the smaller front card: 1, 2, 3, 4, 6, 7, 8, 9. It took three rounds of merging, because 8 = 2 × 2 × 2."',
        tmj: '例：「カードは 7, 2, 9, 4, 1, 8, 3, 6。2枚ずつ並べる：(2, 7) (4, 9) (1, 8) (3, 6)。4枚ずつに合わせる：(2, 4, 7, 9) と (1, 3, 6, 8)。最後に、前の小さいほうを取りながら合わせる：1, 2, 3, 4, 6, 7, 8, 9。合わせるのは3回。8＝2×2×2 だから。」',
        refs: ['C. Babbage (1864), Passages from the Life of a Philosopher, Chapter VIII', 'D. E. Knuth (1998), The Art of Computer Programming, Vol. 3: Sorting and Searching, 2nd ed.', 'T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein (2022), Introduction to Algorithms, 4th ed., Chapter 2'] },
      ...RD(src('C. Babbage (1864), Passages from the Life of a Philosopher, Chapter VIII "Of the Analytical Engine"', 'C・バベッジ『哲学者の生涯から』（1864年）第8章「解析機関について」', GB(57532), 73,
        'Find the passage "Carrying the tens by anticipation". Why did Babbage spend years on carries? Write one sentence linking his idea with the lesson "a better idea beats a faster machine".',
        '「くり上がりの先読み」の所をさがす。バベッジはなぜ何年もくり上がりに取り組んだ？ かれの考えと「よりよい考えは速い機械に勝つ」を結ぶ文を1つ書く。'),
        tb('cs', '3.3', 'Formal Properties of Algorithms', '3-3-formal-properties-of-algorithms', 24,
          'Find how the section describes the way running time grows with the input. Write the growth for one-by-one search, binary search, bubble sort and merge sort.',
          '入力が大きくなると実行時間がどうふえるかの書き方をさがす。1つずつの探索・二分探索・バブルソート・マージソートのふえ方を書く。'),
        tb('cs', '3.4', 'Algorithmic Paradigms', '3-4-algorithmic-paradigms', 19,
          'Find divide and conquer among the paradigms. Then note one other paradigm and a problem it fits.',
          '設計のやり方の中から分割統治をさがす。次に、ほかのやり方を1つと、それに合う問題をメモする。'),
        qp('cs', 3, 'pe', 'Do two of the practice exercises on paper, including one about searching or sorting if there is one.', '練習問題を2つ紙でやる。探索か並べかえの問いがあれば1つふくめる。')),
      px: [['For a list of 8 items, how many levels of splitting does merge sort need?', '3, because 8 → 4 → 2 → 1.', 'Halve.'],
        ['Merge the sorted lists 2, 5, 9 and 1, 6, 7.', '1, 2, 5, 6, 7, 9: always take the smaller front item.', 'Front items.'],
        ['Why does doubling the list make bubble sort about four times slower?', 'Its work grows like n × n, and (2n) × (2n) = 4 × n × n.', 'Square.'],
        ['What did Babbage mean by carrying the tens "by anticipation"?', 'Instead of letting each carry pass from digit to digit, the engine foresaw all the carries and made them at once, so a long addition took about as long as a short one.', 'Foresight.'],
        ['Name the design paradigm that merge sort belongs to, and give one other problem it fits.', 'Divide and conquer. For example, binary search, or finding the largest number by comparing the winners of two halves.', 'Split, solve, combine.'],
        ['Explain to a friend, in four sentences, why a better idea can beat a faster machine, using sorting as the example.', 'Bubble sort needs about n × n steps, merge sort about n × log n. For a million items that is a trillion against 20 million. A computer 100 times faster still loses to the better method. So improving the method usually pays more than buying speed.', 'Numbers help.']],
      pxj: [['8個のリストで、マージソートは何段分ける？', '3段。8→4→2→1。', '半分。'],
        ['並んだリスト 2, 5, 9 と 1, 6, 7 を合わせる。', '1, 2, 5, 6, 7, 9。いつも前の小さいほうを取る。', '前の数。'],
        ['リストが2倍になると、バブルソートが約4倍おそくなるのはなぜ？', '仕事は n×n のようにふえ、(2n)×(2n)＝4×n×n だから。', '2乗。'],
        ['バベッジの「くり上がりの先読み」とは？', 'くり上がりを1けたずつ伝えるかわりに、機関がすべてのくり上がりを先に見ていっぺんにする。長い足し算も短い足し算とほぼ同じ時間になる。', '先を見る。'],
        ['マージソートが入る設計のやり方の名前と、それに合うほかの問題を1つ。', '分割統治。たとえば二分探索や、二つの半分の勝者をくらべていちばん大きい数を見つけること。', '分けて、解いて、合わせる。'],
        ['よりよい考えが速い機械に勝つ理由を、並べかえを例に、友だちに4文で説明する。', 'バブルソートは約 n×n、マージソートは約 n×log n の手順がいる。100万個なら1兆と2000万。100倍速いコンピューターでも、よい方法には負ける。だから、速さを買うより方法をよくするほうがたいてい得。', '数を使う。']]
    },
    las220u7: {
      w: ['Dijkstra later said he designed it in about twenty minutes on a café terrace in Amsterdam, without pencil or paper. The story shows how short a deep idea can be once the problem is seen clearly.',
        null,
        'The internet is also a network of points and links with costs, so routers can use shortest-path methods to choose paths for data, just as a navigation app chooses roads.',
        'Without paper he could not lean on long calculations or tangled drawings, so the method had to be simple enough to hold in his head. That simplicity made it easy to explain and to trust.',
        'A* adds an estimate of the distance still to go, so it tries roads heading toward the goal first. It finds the same shortest route while checking far fewer places.'],
      wj: ['ダイクストラは、アムステルダムのカフェのテラスで、えんぴつも紙もなしに約20分で考えたと、のちに語った。問題がはっきり見えれば、深い考えがどれほど短くなりうるかを示す話。',
        null,
        'インターネットも、点とつながりと費用でできたネットワークなので、ルーターは最短経路の方法でデータの道を選べる。ナビアプリが道路を選ぶのと同じ。',
        '紙がないと、長い計算や入りくんだ図にたよれないので、方法は頭の中におさまるほど単純でなければならなかった。その単純さが、説明しやすく、信じやすくした。',
        'A* は、ゴールまでの残りの距離の見つもりを足すので、ゴールに向かう道を先にためす。同じ最短の道を、ずっと少ない場所を調べるだけで見つける。'],
      r: {
        1: ['Your walk planner uses Dijkstra’s method from home. So far it knows: library 7 minutes, park 4 minutes, shop 9 minutes, and none is final yet. Which place does it mark as final next?', 'The park', ['The shop, because it is farthest', 'The library, because it is in the middle', 'Any of them, chosen at random'],
          'Dijkstra’s rule finalizes the unvisited place with the smallest known distance. No route through the library (7) or the shop (9) could reach the park in under 4 minutes, so its distance is already safe.']
      },
      rj: {
        1: ['あなたの散歩アプリは、家からダイクストラの方法を使う。今わかっているのは、図書館7分・公園4分・店9分で、まだどれも確定していない。次に確定するのは？', '公園', ['店。いちばん遠いから', '図書館。まん中だから', 'どれでも。でたらめに選ぶ'],
          'ダイクストラの決まりでは、わかっている距離がいちばん小さい、まだ行っていない場所を確定する。図書館（7）や店（9）を通って公園に4分より早く着く道はないので、公園の距離はもう安全。']
      },
      x: [['Dijkstra’s 1959 paper "A Note on Two Problems in Connexion with Graphs" solves which two problems?', 'Building the tree of minimum total length that joins all the nodes, and finding the path of minimum total length between two given nodes', ['Sorting a list and then searching it', 'Coloring a map and counting its regions', 'Finding the longest path and the largest cycle'],
        'Problem 1 is to "construct the tree of minimum total length between the n nodes"; Problem 2 is to "find the path of minimum total length between two given nodes". The second is the method inside navigation apps.'],
        ['In EWD1308, Dijkstra recalls a problem he posed to colleagues in 1959. Their solutions kept turning out wrong. What rule did he add?', 'Besides the programs, they had to hand in an argument why the solution was correct', ['They had to work without any computer', 'They had to finish within twenty minutes', 'They had to test each program a thousand times'],
          'Dijkstra writes that solutions "came pouring in, but all wrong", so he changed the rules: they "had to hand in an argument why the solution was correct". Within a few hours Dekker gave a true solution.']],
      xj: [['ダイクストラの1959年の論文「グラフにかかわる二つの問題についての覚え書き」は、どの二つの問題を解く？', 'すべての点を結ぶ長さの合計がいちばん小さい木を作ること、そして決まった二つの点のあいだの長さの合計がいちばん小さい道を見つけること', ['リストを並べてからさがすこと', '地図をぬり分けて地域を数えること', 'いちばん長い道といちばん大きな輪を見つけること'],
        '問題1は「n 個の点のあいだに、長さの合計が最小の木を作る」、問題2は「決まった二つの点のあいだの、長さの合計が最小の道を見つける」。二つ目がナビアプリの中の方法。'],
        ['EWD1308 で、ダイクストラは1959年に同僚に出した問題をふりかえる。答えはまちがいばかりだった。かれが足した決まりは？', 'プログラムのほかに、その答えが正しい理由の説明も出すこと', ['コンピューターをまったく使わずにやること', '20分以内に終えること', 'どのプログラムも1000回ためすこと'],
          'ダイクストラは、答えは「どっと来たが、みなまちがい」だったので決まりを変え、「答えが正しい理由の説明を出す」ことにしたと書く。数時間でデッカーが本当の答えを出した。']],
      f: { tm: 'Example: "Home (H), bakery (B), park (P), library (L), station (S). Walking minutes: H–B 3, H–P 6, B–P 2, B–L 7, P–L 3, L–S 4, P–S 8. Start with H = 0 and finalize it: B = 3, P = 6. Finalize B (3): P becomes 3 + 2 = 5, L = 10. Finalize P (5): L becomes 8, S = 13. Finalize L (8): S becomes 12. Finalize S: 12 minutes, by H–B–P–L–S, not the direct-looking P–S road."',
        tmj: '例：「家（H）・パン屋（B）・公園（P）・図書館（L）・駅（S）。歩く分：H–B 3、H–P 6、B–P 2、B–L 7、P–L 3、L–S 4、P–S 8。H＝0 から始めて確定：B＝3、P＝6。B（3）を確定：P は 3＋2＝5、L＝10。P（5）を確定：L は8、S＝13。L（8）を確定：S は12。S を確定：H–B–P–L–S で12分。近道に見える P–S の道ではなかった。」',
        refs: ['E. W. Dijkstra (1959), A Note on Two Problems in Connexion with Graphs, Numerische Mathematik 1', 'E. W. Dijkstra (2001), What led to "Notes on Structured Programming" (EWD1308)', 'P. E. Hart, N. J. Nilsson and B. Raphael (1968), A Formal Basis for the Heuristic Determination of Minimum Cost Paths, IEEE Transactions on Systems Science and Cybernetics 4(2)'] },
      ...RD(src('E. W. Dijkstra (1959), "A Note on Two Problems in Connexion with Graphs", Numerische Mathematik 1', 'E・W・ダイクストラ「グラフにかかわる二つの問題についての覚え書き」（1959年）', 'https://ir.cwi.nl/pub/9256/9256D.pdf', 20,
        'Read Problem 2 slowly. Draw a network of five points with lengths, then follow Dijkstra’s sets A, B and C step by step until you reach the goal. Which sentence explains why each step is safe?',
        '問題2をゆっくり読む。長さのついた5つの点のネットワークをかき、ゴールに着くまで、ダイクストラの集合 A・B・C を一歩ずつ追う。どの手順も安全である理由を言う文はどれ？'),
        src('E. W. Dijkstra (2001), "What led to Notes on Structured Programming" (EWD1308)', 'E・W・ダイクストラ「『構造化プログラミング覚え書き』に至ったもの」（2001年、EWD1308）', 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD13xx/EWD1308.html', 22,
          'Find the 1959 problem he posed to his colleagues and the rule he added. Why does an argument for correctness matter more as programs grow larger?',
          '1959年に同僚に出した問題と、かれが足した決まりをさがす。プログラムが大きくなるほど、正しさの説明が大事になるのはなぜ？'),
        tb('cm', '12.1', 'Graph Basics', '12-1-graph-basics', 20,
          'Learn the words vertex, edge and degree. Draw your neighborhood from the lecture exercise as a graph and label it with these words.',
          '頂点・辺・次数のことばを学ぶ。講義の練習の近所をグラフにかき、このことばで名前をつける。'),
        tb('cm', '12.10', 'Trees', '12-10-trees', 32,
          'Find how the section builds a spanning tree of least total weight with Kruskal’s algorithm. Compare it with Dijkstra’s Problem 1.',
          'クラスカルのアルゴリズムで、重みの合計が最小の全域木を作るやり方をさがす。ダイクストラの問題1とくらべる。'),
        tb('cs', '3.5', 'Sample Algorithms by Problem', '3-5-sample-algorithms-by-problem', 22,
          'Find the graph algorithms in this section. Which ones find shortest paths and which find spanning trees? Note one assumption they make about edge weights.',
          'この節のグラフのアルゴリズムをさがす。最短経路を見つけるのはどれ、全域木を見つけるのはどれ？ 辺の重みについての前提を1つメモする。'),
        tb('cs', 'Appendix A', 'Network Design Application of Algorithms', 'a-appendix-a-network-design-application-of-algorithms', 13,
          'Find which algorithms the appendix uses to design a network. Which goal is a spanning tree, and which is a shortest path?',
          'ネットワークを設計するのに、付録がどのアルゴリズムを使うかをさがす。全域木を使う目的はどれ、最短経路を使う目的はどれ？')),
      px: [['In Dijkstra’s method, why is it safe to mark the closest unfinished place as final?', 'Every other unfinished place is already at least as far away, and road lengths are never negative, so no detour through them can make it closer.', 'No shortcut.'],
        ['Roads: A–B 2, A–C 5, B–C 1, C–D 2, B–D 6. What is the shortest distance from A to D?', '5, by A–B–C–D (2 + 1 + 2). A–C–D is 7 and A–B–D is 8.', 'Finalize in order.'],
        ['What is the difference between a minimum spanning tree and a shortest path?', 'A minimum spanning tree joins all the points with the least total length; a shortest path joins two given points with the least length.', 'All points or two.'],
        ['Why can Dijkstra’s method go wrong if some roads have negative lengths?', 'A place already marked final could later become closer through a negative road, so the safety argument breaks.', 'Negative.'],
        ['What did Dijkstra’s colleagues have to hand in besides their programs, and why?', 'An argument why the solution was correct, because many solutions that looked right were wrong.', 'Proof.'],
        ['Name two problems away from maps that can be drawn as networks with lengths, and say what the points and lines are.', 'Flight planning: airports are points and flights are lines with travel times. Social networks: people are points and friendships are lines, used to find how few steps link two people.', 'Points and lines.']],
      pxj: [['ダイクストラの方法で、まだ確定していないいちばん近い場所を確定してよいのはなぜ？', 'ほかのまだの場所はどれも同じかもっと遠く、道の長さは負にならないので、それらを回り道しても近くならないから。', '近道なし。'],
        ['道：A–B 2、A–C 5、B–C 1、C–D 2、B–D 6。A から D への最短の距離は？', '5。A–B–C–D（2＋1＋2）。A–C–D は7、A–B–D は8。', '順に確定。'],
        ['最小全域木と最短経路のちがいは？', '最小全域木はすべての点を長さの合計が最小になるように結ぶ。最短経路は決まった二つの点を最小の長さで結ぶ。', '全部か、二つか。'],
        ['道の長さに負のものがあると、ダイクストラの方法がまちがうことがあるのはなぜ？', '確定した場所が、あとで負の道を通って近くなりうるので、安全の理由がくずれるから。', '負。'],
        ['ダイクストラの同僚は、プログラムのほかに何を出さなければならなかった？ なぜ？', '答えが正しい理由の説明。正しそうに見えた答えの多くがまちがっていたから。', '証明。'],
        ['地図以外で、長さのついたネットワークにかける問題を2つあげ、点と線が何かを書く。', '飛行機の計画：空港が点、便が所要時間つきの線。人のつながり：人が点、友だち関係が線で、二人が何歩でつながるかをさがす。', '点と線。']]
    },
    las220u8: {
      w: ['For n cities there are (n − 1)! / 2 round trips. For 30 cities that is about 4 × 10^30. Even at a billion routes per second, checking them all would take about 10^14 years, far longer than the age of the universe.',
        'P is the class of problems with fast algorithms; NP is the class whose proposed answers can be checked fast. The question asks whether being easy to check always means being easy to solve.',
        'A delivery company needs a good route today, not a perfect one in a million years. Heuristics such as "go to the nearest stop next", followed by small improvements, give routes close to the best in seconds.',
        null,
        'A heuristic gives up the guarantee of the best answer in return for speed. It usually finds a very good answer quickly, and on hard problems that is the sensible bargain.'],
      wj: ['n 都市の一周の道は (n−1)!÷2 通り。30都市なら約4×10の30乗。1秒に10億通り調べても、全部で約10の14乗年かかり、宇宙の年齢よりずっと長い。',
        'P は速いアルゴリズムがある問題の集まり。NP は、出された答えを速く確かめられる問題の集まり。この問いは、確かめやすいならいつも解きやすいのかをたずねる。',
        '配達の会社がほしいのは、100万年後の完ぺきな道ではなく、今日のよい道。「次はいちばん近い所へ」のような経験則と小さな改良で、最良に近い道が数秒で出る。',
        null,
        '経験則は、いちばんよい答えの保証をあきらめるかわりに速さを得る。たいていとてもよい答えをすぐに見つけ、むずかしい問題ではそれが賢い取引。'],
      r: {
        3: ['A delivery driver must leave a depot, visit 5 shops and return. Counting a route and its reverse as the same, how many different round trips are there?', '60', ['12', '120', '720'],
          'There are 6 places in all. Fix the depot as the start; the 5 shops can be ordered in 5! = 120 ways, and each route is the same as its reverse, so 120 / 2 = 60.']
      },
      rj: {
        3: ['配達の運転手が倉庫を出て、5つの店を回り、もどってくる。道とその逆回りを同じとすると、一周の道は何通り？', '60通り', ['12通り', '120通り', '720通り'],
          '場所は全部で6つ。倉庫を出発点に決めると、5つの店の順番は 5!＝120 通り。どの道も逆回りと同じなので、120÷2＝60。']
      },
      x: [['In Stephen Cook’s description of the P versus NP problem for the Clay Mathematics Institute, which problem is named as NP-complete?', 'Satisfiability, and its special case 3-SAT', ['Sorting a list of numbers', 'Finding a shortest path in a map', 'Multiplying two whole numbers'],
        'Cook writes that "Satisfiability and 3-SAT … and subgraph isomorphism are NP-complete". A fast algorithm for any NP-complete problem would give one for every problem in NP. Sorting and shortest paths are already in P.'],
        ['A food delivery app must plan routes for 40 riders every few minutes. Which approach makes the most sense?', 'Build routes with a fast heuristic and improve them with small swaps, accepting very good rather than perfect routes', ['Check every possible route to be sure each is the best', 'Wait until someone solves P versus NP', 'Send riders to stops in random order'],
          'Exact search explodes with the number of stops, and the plan is needed in seconds. A heuristic plus local improvement gives routes close to the best in time to use them, which is what real companies do.']],
      xj: [['クレイ数学研究所のための、スティーブン・クックの P 対 NP 問題の説明で、NP 完全だと名前があがっている問題は？', '充足可能性問題と、その特別な場合の 3-SAT', ['数のリストを並べかえる', '地図で最短経路を見つける', '二つの整数をかける'],
        'クックは「充足可能性と 3-SAT…と部分グラフ同型は NP 完全」と書く。どれか1つの NP 完全問題に速いアルゴリズムがあれば、NP のすべての問題に速いアルゴリズムができる。並べかえと最短経路はすでに P。'],
        ['料理の配達アプリは、数分ごとに40人の配達員の道を決めなければならない。いちばん筋が通るやり方は？', '速い経験則で道を作り、小さな入れかえで改良する。完ぺきではなく、とてもよい道で満足する', ['どの道も最良だと確かめるため、ありうる道を全部調べる', 'だれかが P 対 NP を解くまで待つ', '配達員をでたらめな順に回らせる'],
          'すべてを調べるやり方は立ち寄り先の数でばくはつし、計画は数秒で要る。経験則と小さな改良なら、最良に近い道が間に合う。実際の会社もそうしている。']],
      f: { tm: 'Example: "Errands: bank, pharmacy, post office, market, dry cleaner. Nearest-first from home: pharmacy (3 min), bank (2), market (4), post office (6), dry cleaner (5), then home (9): 29 minutes. Then I tried swapping the post office and the dry cleaner: 3 + 2 + 4 + 3 + 6 + 7 = 25 minutes. The rule was good enough to start with, and one small swap made it better."',
        tmj: '例：「用事：銀行・薬局・郵便局・市場・クリーニング店。家からいちばん近い順：薬局（3分）、銀行（2）、市場（4）、郵便局（6）、クリーニング店（5）、家（9）で29分。次に郵便局とクリーニング店を入れかえると 3＋2＋4＋3＋6＋7＝25分。決まりは出発点として十分よく、小さな入れかえ1つでもっとよくなった。」',
        refs: ['S. Cook, The P versus NP Problem, Clay Mathematics Institute official problem description', 'S. A. Cook (1971), The Complexity of Theorem-Proving Procedures, Proceedings of the Third Annual ACM Symposium on Theory of Computing', 'R. M. Karp (1972), Reducibility among Combinatorial Problems, in Complexity of Computer Computations', 'W. J. Cook (2012), In Pursuit of the Traveling Salesman'] },
      ...RD(src('S. Cook, "The P versus NP Problem" (official problem description, Clay Mathematics Institute)', 'S・クック「P 対 NP 問題」（クレイ数学研究所の公式の問題説明）', 'https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf', 66,
        'Read the statement of the problem closely and skim the more technical parts. Write the definitions of P and NP in your own words and list the problems Cook calls NP-complete. What would follow if one of them had a fast algorithm?',
        '問題の述べ方をていねいに読み、技術的な所はざっと読む。P と NP の定義を自分のことばで書き、クックが NP 完全とよぶ問題をならべる。そのどれかに速いアルゴリズムがあれば、何が言える？'),
        tb('cm', '12.9', 'Traveling Salesperson Problem', '12-9-traveling-salesperson-problem', 40,
          'Work through the brute force and nearest neighbor examples. Compare the routes they give and how much work each needs.',
          '総当たりと最近傍法の例を順にやる。出てくる道と、それぞれに要る手間をくらべる。'),
        tb('cs', '3.6', 'Computer Science Theory', '3-6-computer-science-theory', 15,
          'Find how the section explains P, NP and NP-complete. Note one problem from each.',
          'P・NP・NP 完全をこの節がどう説明するかをさがす。それぞれから問題を1つメモする。'),
        qp('cs', 3, 'cq', 'Answer one conceptual question about hard problems in a short paragraph.', 'むずかしい問題についての考える問いを1つえらび、短い段落で答える。', 5)),
      px: [['How many different round trips are there for 4 cities?', '3, because (4 − 1)! / 2 = 6 / 2 = 3.', 'Formula.'],
        ['What does it mean to say a problem is in NP?', 'If someone hands you a proposed answer, you can check it quickly.', 'Check.'],
        ['Why does it matter that a problem is NP-complete?', 'A fast algorithm for any one NP-complete problem would give fast algorithms for every problem in NP.', 'All or none.'],
        ['Describe the nearest neighbor heuristic for the traveling salesperson problem.', 'Start at home, always go next to the nearest city not yet visited, and return home when all have been visited.', 'Nearest next.'],
        ['Give one reason most computer scientists believe P ≠ NP, although nobody has proved it.', 'Decades of work on thousands of NP-complete problems have not found a fast algorithm for any of them.', 'Long search.'],
        ['Describe a planning problem in your own life where "good enough, fast" is the smart choice, and the heuristic you would use.', 'Packing for a trip: instead of trying every combination, pack the things I use every day first, then add others while weight allows. It takes minutes and is nearly as good as a perfect plan.', 'Rule of thumb.']],
      pxj: [['4都市の一周の道は何通り？', '3通り。(4−1)!÷2＝6÷2＝3。', '式。'],
        ['問題が NP に入るとは、どういうこと？', 'だれかが答えの案を出せば、それを速く確かめられること。', '確かめる。'],
        ['ある問題が NP 完全であることが大事なのはなぜ？', 'どれか1つの NP 完全問題に速いアルゴリズムがあれば、NP のすべての問題に速いアルゴリズムができるから。', '全部か、ゼロか。'],
        ['巡回セールスマン問題の最近傍法を説明する。', '家から始め、まだ行っていない都市のうちいちばん近い所へいつも進み、全部回ったら家にもどる。', 'いちばん近い所へ。'],
        ['だれも証明していないのに、多くの計算機科学者が P≠NP と考える理由を1つ。', '何千もの NP 完全問題に何十年取り組んでも、どれにも速いアルゴリズムが見つかっていないから。', '長いさがしもの。'],
        ['自分の暮らしで「そこそこよく、速く」が賢い計画の問題を1つ書き、使う経験則を書く。', '旅行の荷づくり：組み合わせを全部ためさず、毎日使うものを先に入れ、重さがゆるすかぎりほかを足す。数分ですみ、完ぺきな計画とほとんど同じくらいよい。', '経験則。']]
    },
    las220u9: {
      w: ['Turing showed that the idea of a perfect halting checker leads to a contradiction. So no program, however clever or fast, can answer correctly for every program and every input.',
        'The troublemaker turns the checker’s own answer against it: told "you stop", it loops; told "you loop", it stops. Whatever the checker says about it is wrong, so such a checker cannot exist.',
        null,
        'Turing’s paper "On Computable Numbers" appeared in 1936, years before electronic computers were built. He reasoned about what any step-by-step process can do, so the result covers every computer since.',
        'A Turing machine has a tape of squares, a head that reads and writes one symbol at a time, and a finite table of rules. Simple as it is, it can carry out any algorithm a real computer can.'],
      wj: ['チューリングは、完ぺきな停止チェッカーという考えが矛盾に行きつくことを示した。だから、どんなにかしこく速いプログラムでも、すべてのプログラムと入力に正しく答えることはできない。',
        'いたずらプログラムはチェッカー自身の答えを逆手にとる。「止まる」と言われればくりかえしつづけ、「止まらない」と言われればすぐ止まる。チェッカーが何と言ってもまちがうので、そんなチェッカーはありえない。',
        null,
        'チューリングの論文「計算可能な数について」は1936年に出た。電子計算機ができる何年も前。かれは一歩ずつの手順で何ができるかを考えたので、結果はそのあとのすべてのコンピューターにあてはまる。',
        'チューリング機械は、ます目のテープ、記号を1つずつ読み書きするヘッド、かぎられた規則の表でできている。単純だが、本物のコンピューターができるアルゴリズムは何でも実行できる。'],
      r: {
        2: ['A company advertises a tool that "finds every infinite loop in any program, never makes a mistake and never says I don’t know". What does Turing’s result tell you?', 'Such a tool cannot exist; a real tool must sometimes miss, be wrong or say "I don’t know"', ['It is possible if the computer is fast enough', 'It is possible if the tool uses AI', 'It is possible because Turing’s result applies only to old machines'],
          'The halting problem has no perfect solution on any computer, now or in the future. Honest tools catch many loops but must admit uncertainty on some programs, so the advertisement promises the impossible.']
      },
      rj: {
        2: ['ある会社が「どんなプログラムの無限ループも全部見つけ、まちがえず、『わからない』とも言わない」道具を宣伝する。チューリングの結果から何が言える？', 'そんな道具はありえない。本物の道具は、ときに見のがすか、まちがうか、「わからない」と言うしかない', ['コンピューターが十分に速ければできる', 'AI を使えばできる', 'チューリングの結果は古い機械にしかあてはまらないので、できる'],
          '停止問題には、今も未来も、どのコンピューターでも完ぺきな解き方はない。正直な道具は多くのループを見つけるが、いくつかのプログラムではわからないとみとめるしかない。この宣伝はできないことを約束している。']
      },
      x: [['In section 9 of "On Computable Numbers" (1936), how does Turing argue that his machine captures what computing is?', 'He analyzes a person computing with paper and pencil: finitely many symbols, finitely many states of mind and small steps', ['He builds an electronic machine and tests it', 'He copies the design of Babbage’s engine', 'He asks other mathematicians to vote'],
        'Turing supposes "that the number of states of mind which need be taken into account is finite", and that each step changes only a little. A machine with a tape and a finite table of rules can then do whatever such a person can.'],
        ['An app store wants an automatic test that rejects every app that could ever freeze, with no mistakes at all. What does the halting problem imply?', 'No automatic test can do this perfectly, so the store must accept some errors, use time limits or add human review', ['A big enough server farm could do it', 'It works if every app is written in the same language', 'It is easy, because freezing apps are always large'],
          'Deciding whether any program can run forever is exactly the kind of question Turing proved no program can always answer. Real stores combine imperfect tools, limits and people.']],
      xj: [['「計算可能な数について」（1936年）の第9節で、チューリングは自分の機械が計算とは何かをとらえていると、どう論じる？', '紙とえんぴつで計算する人を分析する。記号はかぎられ、心の状態もかぎられ、一歩ずつは小さい', ['電子の機械を作ってためす', 'バベッジの機関の設計を写す', 'ほかの数学者に投票してもらう'],
        'チューリングは「考える必要のある心の状態の数はかぎられている」とし、一歩ごとに少しだけ変わるとする。すると、テープとかぎられた規則の表をもつ機械が、そういう人にできることは何でもできる。'],
        ['アプリストアが、いつか固まりうるアプリを、1つのまちがいもなく全部はねる自動テストをほしがる。停止問題から何が言える？', 'どんな自動テストも完ぺきにはできない。いくらかのまちがいをみとめるか、時間の上限を使うか、人の確認を足すしかない', ['大きなサーバー群ならできる', 'すべてのアプリが同じ言語で書かれていればできる', '固まるアプリはいつも大きいので、かんたん'],
          'どんなプログラムが永遠に動きつづけうるかを決めるのは、チューリングがどのプログラムにもいつも答えられるわけではないと証明した、まさにその種類の問い。実際のストアは、完ぺきでない道具・上限・人を組み合わせる。']],
      f: { tm: 'Example: "If the sentence is true, then what it says holds, so it is false. If it is false, then what it says fails, so it is true. Every answer flips into its opposite. Turing’s troublemaker works the same way: whatever the checker says, the program does the opposite, so the checker is wrong either way. The loop shows that the question has no consistent answer, not that we are not clever enough."',
        tmj: '例：「この文が本当なら、言っていることが成り立つので、うそになる。うそなら、言っていることが成り立たないので、本当になる。どちらに答えても逆になる。チューリングのいたずらプログラムも同じ。チェッカーが何と言っても逆をするので、どちらでもチェッカーはまちがう。このループは、問いにつじつまの合う答えがないことを示していて、わたしたちのかしこさが足りないからではない。」',
        refs: ['A. M. Turing (1936), On Computable Numbers, with an Application to the Entscheidungsproblem, Proceedings of the London Mathematical Society, Series 2, 42', 'C. Petzold (2008), The Annotated Turing', 'M. Sipser (2012), Introduction to the Theory of Computation, 3rd ed.'] },
      ...RD(src('A. M. Turing (1936), "On Computable Numbers, with an Application to the Entscheidungsproblem", introduction, section 1 and section 8', 'A・M・チューリング「計算可能な数について」（1936年）序・第1節・第8節', TU, 23,
        'In the introduction and section 1, note what a "computable number" is and how Turing compares a machine with a man computing. In section 8, follow the outline of the diagonal argument and write how it resembles the troublemaker from the lecture.',
        '序と第1節で、「計算可能な数」とは何か、チューリングが機械を計算する人とどうくらべるかをメモする。第8節で対角線の議論のすじを追い、講義のいたずらプログラムとにている所を書く。'),
        src('A. M. Turing (1936), section 9 "The Extent of the Computable Numbers"', 'A・M・チューリング 第9節「計算可能な数の範囲」', TU, 26,
          'List Turing’s assumptions about a person computing with paper: symbols, states of mind, squares observed. Do you find them convincing for someone doing long division?',
          '紙で計算する人についてのチューリングの前提（記号・心の状態・見るます目）をならべる。長いわり算をする人について、それは納得できる？'),
        tb('cs', '4.1', 'Models of Computation', '4-1-models-of-computation', 31,
          'Find what the section says about Turing machines and the Church–Turing idea. Why does Turing’s result apply to every computer, not only to his imagined one?',
          'チューリング機械とチャーチ＝チューリングの考えについての所をさがす。チューリングの結果が、かれの想像した機械だけでなく、すべてのコンピューターにあてはまるのはなぜ？'),
        qp('cs', 4, 'rq', 'Answer the review questions on models of computation in writing, then check them against section 4.1.', '計算のモデルについての章末の確認問題に書いて答え、4.1節で確かめる。'),
        qp('cs', 4, 'cq', 'Answer two conceptual questions in short paragraphs.', '考える問いを2つえらび、短い段落で答える。')),
      px: [['State the halting problem in one sentence.', 'Given any program and its input, decide whether the program will eventually stop.', 'Any program.'],
        ['Why does the troublemaker program defeat every possible checker?', 'It asks the checker about itself and then does the opposite, so the checker’s answer about it is always wrong.', 'Opposite.'],
        ['What are the parts of a Turing machine?', 'A tape divided into squares, a head that reads and writes one symbol at a time, and a finite table of rules with states.', 'Tape, head, rules.'],
        ['In section 9, what limits does Turing put on a person who computes?', 'Finitely many symbols, finitely many states of mind, and only a few squares observed and changed at each step.', 'Finite.'],
        ['What does Turing use the diagonal process for in section 8?', 'To show that some clear questions about machines, such as whether a machine ever prints a given symbol, cannot be decided by any machine.', 'Undecidable.'],
        ['A grading system runs students’ programs. How should it handle programs that might never stop?', 'Give each program a time limit; if it has not finished, stop it and report "did not finish in time". That is honest about not knowing, as Turing’s result requires.', 'Time limit.']],
      pxj: [['停止問題を1文で言う。', 'どんなプログラムと入力についても、そのプログラムがいつか止まるかどうかを決めること。', 'どんなプログラムでも。'],
        ['いたずらプログラムが、ありうるどのチェッカーにも勝つのはなぜ？', '自分についてチェッカーにきき、逆をするので、自分についてのチェッカーの答えはいつもまちがうから。', '逆。'],
        ['チューリング機械の部分は？', 'ます目に分けたテープ、記号を1つずつ読み書きするヘッド、状態つきのかぎられた規則の表。', 'テープ・ヘッド・規則。'],
        ['第9節で、チューリングは計算する人にどんな制限をおく？', '記号はかぎられ、心の状態もかぎられ、一歩ごとに見て変えるます目は少しだけ。', 'かぎられている。'],
        ['第8節で、チューリングは対角線の方法を何に使う？', '機械についてのはっきりした問い（ある機械がいつか決まった記号を書くか、など）が、どの機械にも決められないことを示すため。', '決められない。'],
        ['採点システムが学生のプログラムを動かす。止まらないかもしれないプログラムはどうあつかうべき？', 'どのプログラムにも時間の上限をおき、終わらなければ止めて「時間内に終わらなかった」と報告する。チューリングの結果がもとめるとおり、わからないことに正直なやり方。', '時間の上限。']]
    },
    las220u10: {
      w: ['Operators of the Harvard Mark II found a moth stuck in a relay on 9 September 1947 and taped it into the logbook as the "first actual case of bug being found". The joke worked because engineers already called faults bugs.',
        'Code reused from Ariane 4 turned a 64-bit number into a 16-bit one. Ariane 5 flew faster, the number grew past what 16 bits can hold, the conversion failed and the guidance computer shut down.',
        'The backup ran the same software on the same data, so it hit the same overflow a moment earlier. Two copies of one design mistake protect against broken hardware, not against the mistake itself.',
        'Most bugs are human mistakes in reasoning: a wrong assumption, a missed case or a misunderstood requirement. The moth was a memorable exception.',
        null],
      wj: ['ハーバードの Mark II の係員は、1947年9月9日にリレーにはさまった蛾を見つけ、「本物の虫（バグ）が見つかった最初の例」として記録簿にテープではった。技術者がすでに故障をバグとよんでいたから、しゃれになった。',
        'アリアン4から使い回したコードが、64ビットの数を16ビットに変えた。アリアン5はもっと速く飛んだので、数が16ビットに入る大きさをこえ、変換が失敗し、誘導のコンピューターが止まった。',
        '予備も同じデータで同じソフトを動かしていたので、少し前に同じあふれにぶつかった。一つの設計ミスを2つ写しても、こわれた機械にはそなえられるが、ミスそのものにはそなえられない。',
        'バグの多くは人の考えちがい：まちがった前提、見落とした場合、とりちがえた要件。蛾は記憶に残る例外。',
        null],
      r: {
        4: ['Your team reuses a well-tested payment module from an old app in a new app that handles much larger amounts. What does the Ariane 5 failure suggest?', 'Test the old module with the new app’s realistic values before trusting it', ['No testing is needed, because the module has worked for years', 'Add a backup copy that runs the same module', 'Remove the error checks so that it runs faster'],
          'The Ariane 4 code was correct for Ariane 4 but not for Ariane 5’s larger values. Old code carries hidden assumptions, so it must be tested against the new situation, not trusted because of its past.']
      },
      rj: {
        4: ['あなたのチームは、古いアプリでよくためされた支払いの部品を、ずっと大きな金額をあつかう新しいアプリで使い回す。アリアン5の事故から言えることは？', '信じる前に、新しいアプリの現実的な値で古い部品をためす', ['何年も動いてきたので、ためす必要はない', '同じ部品を動かす予備の写しを足す', '速く動くよう、誤りのチェックを外す'],
          'アリアン4のコードは、アリアン4には正しかったが、アリアン5の大きな値には正しくなかった。古いコードにはかくれた前提があるので、過去の実績で信じず、新しい状況でためさなければならない。']
      },
      x: [['According to the Ariane 501 Inquiry Board (1996), what was striking about the software function in which the failure happened?', 'It was not needed after lift-off; it kept running only because of a requirement from Ariane 4', ['It steered the engines directly', 'It was written in a hurry on launch day', 'It had never been run before the flight'],
        'The board found that the alignment function where the overflow occurred had no purpose once Ariane 5 had lifted off. It was kept running for a while after lift-off because Ariane 4 had needed that.'],
        ['In "The Humble Programmer" (1972), what does Dijkstra say about testing?', 'Testing can show the presence of bugs but is hopelessly inadequate for showing their absence', ['Testing proves that a program has no bugs', 'Good programmers never need to test', 'Testing should be left to the users'],
          'Dijkstra: "program testing can be a very effective way to show the presence of bugs, but is hopelessly inadequate for showing their absence". He wanted programs built so that their correctness could be argued.']],
      xj: [['アリアン501便の事故調査委員会（1996年）によると、事故が起きたソフトの機能について、目を引く点は？', '打ち上げのあとは必要なかった。アリアン4の要件があったので動きつづけていただけ', ['エンジンを直接動かしていた', '打ち上げの日にあわてて書かれた', '飛行の前に一度も動かしたことがなかった'],
        '委員会は、あふれが起きた位置合わせの機能は、アリアン5が飛び立ったあとは役目がなかったと見た。アリアン4で必要だったので、打ち上げのあともしばらく動かしたままだった。'],
        ['「謙虚なプログラマー」（1972年）で、ダイクストラはテストについて何と言っている？', 'テストはバグがあることは示せるが、バグがないことを示すにはまったく足りない', ['テストはプログラムにバグがないことを証明する', 'よいプログラマーはテストがいらない', 'テストは使う人にまかせるべき'],
          'ダイクストラ：「プログラムのテストは、バグがあることを示すにはとても効果的だが、バグがないことを示すにはまったく足りない」。かれは、正しさを説明できるようにプログラムを作ることをもとめた。']],
      f: { tm: 'Example: "Before exams I set two alarms on the same phone. But if the phone’s battery dies, both fail together, just like Ariane 5’s two computers running the same software. A truly different backup would be a cheap alarm clock with its own battery, or asking my roommate to knock. Now I use the phone plus the clock."',
        tmj: '例：「試験の前は、同じスマホで目覚ましを2つかける。でもスマホの電池が切れたら両方いっしょにだめになる。同じソフトを動かすアリアン5の2台のコンピューターと同じ。本当にちがう予備は、電池が別の安い目覚まし時計か、ルームメイトにノックをたのむこと。今はスマホと時計を使っている。」',
        refs: ['J. L. Lions et al. (1996), Ariane 5 Flight 501 Failure: Report by the Inquiry Board, European Space Agency', 'E. W. Dijkstra (1972), The Humble Programmer, Communications of the ACM 15(10)', 'N. G. Leveson (2011), Engineering a Safer World: Systems Thinking Applied to Safety'] },
      ...RD(src('J. L. Lions et al. (1996), "Ariane 5 Flight 501 Failure: Report by the Inquiry Board" (scanned report; read the report itself, the slides after it are optional)', 'J・L・ライオンスほか「アリアン5 第501便の事故：調査委員会の報告」（1996年。画像の報告。報告の本体を読み、あとのスライドは自由）', 'https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf', 35,
        'Write the chain of events from lift-off to self-destruction as a numbered list. Which function failed, why was it still running after lift-off, and which recommendation would most likely have prevented the loss?',
        '打ち上げから自爆までの出来事を番号つきでならべる。どの機能が失敗した？ なぜ打ち上げのあとも動いていた？ どの勧告があれば、いちばん失わずにすんだ？'),
        src('E. W. Dijkstra (1972), "The Humble Programmer" (ACM Turing Award lecture, EWD340)', 'E・W・ダイクストラ「謙虚なプログラマー」（1972年、チューリング賞講演、EWD340）', 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD340.html', 57,
          'Find his sentences about testing and about "the strictly limited size of his own skull". What does he propose instead of testing alone, and how does it connect with the Ariane 5 failure?',
          'テストについての文と、「自分の頭の大きさにはきびしい限りがある」の文をさがす。テストだけのかわりに何を提案する？ それはアリアン5の事故とどうつながる？'),
        tb('cs', '9.1', 'Software Engineering Fundamentals', '9-1-software-engineering-fundamentals', 34,
          'Note the stages of building software and where requirements and testing come in. At which stage could the Ariane 5 assumption have been caught?',
          'ソフトを作る段階と、要件とテストがどこに入るかをメモする。アリアン5の前提は、どの段階で見つけられた？'),
        qp('cs', 9, 'rq', 'Answer the review questions in writing, then check them against section 9.1.', '章末の確認問題に書いて答え、9.1節で確かめる。')),
      px: [['What exactly overflowed in Ariane 5’s software?', 'A 64-bit floating-point value related to horizontal velocity was converted into a 16-bit signed integer, which can hold only numbers up to about 32,000.', '64 to 16.'],
        ['Why did both inertial reference systems fail almost at the same time?', 'They ran the same software on the same data, so the same overflow hit both.', 'Same code.'],
        ['What does Dijkstra mean by "the humble programmer"?', 'A programmer who accepts the limited size of the human mind, avoids clever tricks and builds programs whose correctness can be argued.', 'Skull.'],
        ['Give two lessons for software from the Ariane 501 report.', 'Turn off software that is not needed during flight, and test with realistic data, including the new rocket’s trajectory.', 'Two.'],
        ['What is the difference between a hardware fault and a software design error, for backups?', 'A hardware fault happens in one device, so a spare can take over. A design error is in every copy, so all copies fail together.', 'One or all.'],
        ['Think of a rule you follow at work or school that came from an old situation. How would you test whether it still fits?', 'For example: "Print every report" came from the time before shared drives. I would check who still reads the paper copies for one month; if nobody does, the rule no longer fits.', 'Old assumption.']],
      pxj: [['アリアン5のソフトで、正確には何があふれた？', '横の速さにかかわる64ビットの浮動小数点の値を、約32,000までしか入らない16ビットの符号つき整数に変えた。', '64から16。'],
        ['二つの慣性基準装置が、ほとんど同時に止まったのはなぜ？', '同じデータで同じソフトを動かしていたので、同じあふれが両方に起きた。', '同じコード。'],
        ['ダイクストラの「謙虚なプログラマー」とは？', '人の頭の大きさに限りがあるとみとめ、こった技をさけ、正しさを説明できるプログラムを作る人。', '頭の大きさ。'],
        ['アリアン501便の報告から、ソフトについての教訓を2つ。', '飛行中にいらないソフトは止める。新しいロケットの飛び方をふくむ、現実的なデータでためす。', '2つ。'],
        ['予備を考えるとき、機械の故障とソフトの設計ミスのちがいは？', '機械の故障は1台に起きるので、予備が代われる。設計ミスはどの写しにもあるので、全部いっしょにだめになる。', '1台か全部か。'],
        ['職場や学校で、昔の状況から生まれた決まりを1つ考える。今も合うかをどうためす？', '例：「報告は全部印刷する」は共有ドライブの前からの決まり。1か月、だれが紙を読むかを調べ、だれも読まなければ、もう合わない。', '古い前提。']]
    },
    las220u11: {
      w: ['In packet switching each message is cut into small addressed pieces that travel separately and are put back in order at the end. No line is reserved, so many conversations share the same links and broken routes can be avoided.',
        'At UCLA the operators began typing "LOGIN" for the Stanford computer, and after "L" and "O" the system crashed. So the first message ever sent on the ARPANET was "LO".',
        'In 1982 Chon Kilnam’s team linked computers in Seoul and Gumi with internet protocols in a network called SDN. That made Korea one of the first places outside the United States with such a network.',
        null,
        'On 1 January 1983 the ARPANET switched to TCP/IP. One shared set of rules let different networks join into a single network of networks, the internet.'],
      wj: ['パケット交換では、メッセージを宛先つきの小さなかけらに切り、それぞれ別に送って、最後に順にもどす。線をひとりじめしないので、多くの会話が同じつながりを分けあい、切れた道もさけられる。',
        'UCLA の係員はスタンフォードのコンピューターに「LOGIN」と打ちはじめ、「L」と「O」のあとでシステムが止まった。だから ARPANET で最初に送られたメッセージは「LO」。',
        '1982年、チョン・ギルナムのチームは、ソウルと亀尾のコンピューターをインターネットの決まりで結び、SDN というネットワークを作った。韓国は、アメリカの外でそうしたネットワークをもった最初の場所の一つになった。',
        null,
        '1983年1月1日、ARPANET は TCP/IP に切りかえた。共通の決まり1つで、ちがうネットワークがつながって、ネットワークのネットワーク、つまりインターネットになった。'],
      r: {
        3: ['Suppose one cable route in a city is cut in the middle of a video call. Which network design lets the call keep going more easily?', 'Packet switching, because the packets can take another route', ['Circuit switching, because the whole line is reserved', 'Sending the video by post', 'Using one single cable for the whole world'],
          'A reserved circuit dies with its line. Packets are addressed one by one, so routers simply send the next packets around the break. Surviving damage like this was one of Paul Baran’s aims.']
      },
      rj: {
        3: ['ビデオ通話のとちゅうで、町のケーブルの道が1本切れたとする。通話をつづけやすいのは、どんなネットワークのしくみ？', 'パケット交換。パケットはほかの道を通れるから', ['回線交換。線をまるごとひとりじめしているから', 'ビデオを郵便で送る', '世界全体で1本のケーブルを使う'],
          'ひとりじめした回線は、その線といっしょに切れる。パケットは1つずつ宛先がついているので、ルーターは次のパケットを切れた所を回って送ればよい。こうしたこわれにたえることは、ポール・バランのねらいの一つだった。']
      },
      x: [['RFC 1 (7 April 1969), the first "Request for Comments", was written by Steve Crocker at UCLA. What is its subject?', 'Host software: how the computers attached to the new network should talk to it and to each other', ['A plan for the World Wide Web', 'Rules for email addresses with @', 'A price list for using the network'],
        'Its title is "Host Software". The first network note was about getting different computers, the hosts, to exchange messages; the web and email came years later.'],
        ['"A Brief History of the Internet" (Internet Society) calls one technical idea the key to the internet as we know it. Which?', 'Open architecture networking: independent networks of different designs can be joined through shared protocols', ['A single central computer that controls every link', 'One company owning all the cables', 'Requiring every network to use the same hardware'],
          'The history says the internet "embodies a key underlying technical idea, namely that of open architecture networking". TCP/IP was the shared agreement that made joining possible.']],
      xj: [['最初の「意見をもとめる文書」RFC 1（1969年4月7日）は、UCLA のスティーブ・クロッカーが書いた。テーマは？', 'ホストのソフト：新しいネットワークにつながるコンピューターが、ネットワークや互いとどう話すか', ['ワールド・ワイド・ウェブの計画', '＠つきのメールアドレスの決まり', 'ネットワークを使う料金表'],
        '題は「ホストのソフトウェア」。最初のネットワークの文書は、ちがうコンピューター（ホスト）にメッセージをやりとりさせることについてだった。ウェブやメールは何年もあと。'],
        ['インターネット協会の「インターネット小史」は、今のインターネットのかなめになる技術の考えを1つあげる。どれ？', '開かれた設計のネットワーク：ちがう作りの独立したネットワークを、共通の決まりでつなげる', ['すべてのつながりをあやつる中央のコンピューター1台', '1つの会社がすべてのケーブルをもつこと', 'どのネットワークにも同じ機械を使わせること'],
          '小史は、インターネットは「開かれた設計のネットワークという、かなめの技術の考えをもつ」と書く。TCP/IP は、つなぐことを可能にした共通のとりきめだった。']],
      f: { tm: 'Example: "I wrote "Meet at the library at 3, bring the blue book" and tore it into 5 numbered strips. My friend rebuilt it in under a minute by sorting the numbers, even though I handed them over out of order. When I held back strip 4, she knew exactly which piece was missing and asked for it again. That is how TCP notices a lost packet and asks for it to be resent."',
        tmj: '例：「「3時に図書館で。青い本をもってきて」と書き、番号つきの5切れにやぶった。順番をばらばらにわたしても、友だちは番号で並べて1分かからずにもどした。4番を1枚わたさないでおくと、どの切れがないかすぐわかって、もう一度ほしいと言った。TCP がなくなったパケットに気づき、送りなおしをたのむのと同じ。」',
        refs: ['S. Crocker (1969), RFC 1: Host Software', 'B. M. Leiner et al. (2009), A Brief History of the Internet, ACM SIGCOMM Computer Communication Review 39(5)', 'P. Baran (1964), On Distributed Communications, RAND Memorandum RM-3420-PR', 'J. Abbate (1999), Inventing the Internet'] },
      ...RD(src('S. Crocker (1969), RFC 1 "Host Software"', 'S・クロッカー「ホストのソフトウェア」（1969年、RFC 1）', 'https://www.rfc-editor.org/rfc/rfc1.html', 24,
        'Note what the first network note worried about: how hosts connect, what messages look like, and the open questions at the end. Why might early designers have called their notes "Requests for Comments" rather than rules?',
        '最初のネットワークの文書が何を心配したかをメモする：ホストのつなぎ方、メッセージの形、終わりの未解決の問い。初期の設計者が、決まりではなく「意見をもとめる文書」とよんだのはなぜだと思う？'),
        src('B. M. Leiner et al., "A Brief History of the Internet" (Internet Society)', 'B・M・ライナーほか「インターネット小史」（インターネット協会）', 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/', 50,
          'Make a timeline of five dates from Licklider’s "Galactic Network" to TCP/IP. What does "open architecture networking" mean, and why did it let very different networks join?',
          'リックライダーの「銀河ネットワーク」から TCP/IP までの年表を、5つの年で作る。「開かれた設計のネットワーク」とは何か。それで、とてもちがうネットワークがつながれたのはなぜ？'),
        tb('ws', '1.3', 'The Internet, Cloud Computing, and the Internet of Things', '1-3-the-internet-cloud-computing-and-the-internet-of-things', 50,
          'Find how the section separates the internet from the web, and what it calls cloud computing. Which of your daily apps depend on both?',
          'インターネットとウェブをこの節がどう分けるか、クラウドコンピューティングを何とよぶかをさがす。毎日使うアプリのうち、両方にたよるものは？')),
      px: [['What is the difference between circuit switching and packet switching?', 'Circuit switching reserves a whole line for one conversation; packet switching cuts messages into addressed packets that share the links and find their own routes.', 'Reserved or shared.'],
        ['Who proposed packet switching independently in the 1960s?', 'Paul Baran in the United States and Donald Davies in Britain.', 'Two countries.'],
        ['Why did the ARPANET need a common protocol such as TCP/IP?', 'So that networks built in different ways could join and pass packets to one another.', 'Shared rules.'],
        ['What is an RFC, and what does the modest name suggest?', 'A "Request for Comments", an open note proposing how the network should work. The name invited others to improve the idea rather than obey orders.', 'Comments.'],
        ['In one sentence, what is cloud computing?', 'Using storage and programs on servers reached over the internet instead of only on your own device.', 'Somewhere else.'],
        ['Explain to a grandparent, in four sentences, how a video reaches your phone. Use the word "packet".', 'The video is cut into thousands of small pieces called packets. Each packet carries the address of my phone. They travel by whatever cables and towers are free, not all on the same path. My phone puts them back in order so fast that the video looks smooth.', 'Pieces with addresses.']],
      pxj: [['回線交換とパケット交換のちがいは？', '回線交換は一つの会話に線をまるごとひとりじめする。パケット交換はメッセージを宛先つきのパケットに切り、つながりを分けあってそれぞれ道を見つける。', 'ひとりじめか、分けあいか。'],
        ['1960年代に、それぞれ別にパケット交換を提案したのはだれ？', 'アメリカのポール・バランと、イギリスのドナルド・デービス。', '二つの国。'],
        ['ARPANET に TCP/IP のような共通の決まりが必要だったのはなぜ？', 'ちがう作りのネットワークがつながり、パケットを受けわたせるようにするため。', '共通の決まり。'],
        ['RFC とは何か。ひかえめな名前は何を示す？', '「意見をもとめる文書」。ネットワークの動かし方を提案する開かれたメモ。命令にしたがうのではなく、ほかの人に考えをよくしてもらうことをさそう名前。', '意見。'],
        ['クラウドコンピューティングとは？ 1文で。', '自分の機械だけでなく、インターネットの先のサーバーの保存場所やプログラムを使うこと。', 'どこか別の所。'],
        ['ビデオがどうやってスマホにとどくかを、祖父母に4文で説明する。「パケット」ということばを使う。', 'ビデオは、パケットという何千もの小さなかけらに切られる。どのパケットにも、わたしのスマホの宛先がついている。空いているケーブルや電波塔を通り、みな同じ道を行くわけではない。スマホはとても速く順にもどすので、ビデオはなめらかに見える。', '宛先つきのかけら。']]
    },
    las220u12: {
      w: ['A hash lets the site check a typed password by hashing it again and comparing, but it cannot be run backwards. If the database is stolen, attackers get hashes, not passwords, and still have to guess.',
        'NIST found that complexity rules and forced changes made passwords predictable rather than strong. Length and screening against leaked lists do more, and a change is needed only when there is a sign of a breach.',
        null,
        'Without salt, everyone with "123456" has the same hash, so one guess cracks them all and ready-made tables work. A random salt per user makes every hash different, so attackers must guess for each person.',
        'When people must change passwords often, they make small predictable edits, such as adding 1 and then 2. Attackers know these patterns, so the new password is hardly stronger than the old one.'],
      wj: ['ハッシュなら、サイトは打たれたパスワードをもう一度ハッシュにしてくらべて確かめられるが、逆にはもどせない。データが盗まれても、攻撃する人が手に入れるのはパスワードではなくハッシュで、あてずっぽうで当てるしかない。',
        'NIST は、文字の種類の決まりやむりな変更が、パスワードを強くするより予想しやすくしたと見た。長さと、もれたリストとのくらべのほうが役に立ち、変更は破られたしるしがあるときだけでよい。',
        null,
        'ソルトがないと、「123456」の人はみな同じハッシュになり、1回当てれば全員分がやぶれ、作っておいた表も使える。ユーザーごとのでたらめなソルトでハッシュがみなちがうので、攻撃する人は一人ずつ当てなければならない。',
        'よくパスワードを変えさせられると、人は1を足し、次に2を足すような、予想しやすい小さな変更をする。攻撃する人はこのくせを知っているので、新しいパスワードは前とほとんど同じ強さ。'],
      r: {
        2: ['Your aunt uses one password, "Seoul1970!", on every site. Which change helps her most?', 'A password manager with a long unique password for each site, plus two-step verification', ['Changing it to "Seoul1971!" every month', 'Adding more symbols but still using it everywhere', 'Keeping it in her phone’s notes app'],
          'With one shared password, a leak at any site opens all of them, and a birth-year pattern is easy to guess. Unique long passwords stop the chain, and two-step verification protects her even when one password is stolen.']
      },
      rj: {
        2: ['おばは、どのサイトでも「Seoul1970!」というパスワード1つを使っている。いちばん役に立つ変更は？', 'パスワード管理ソフトでサイトごとにちがう長いパスワードを使い、2段階認証も入れる', ['毎月「Seoul1971!」に変える', '記号をふやすが、どこでも同じものを使う', 'スマホのメモアプリにしまっておく'],
          'パスワードが1つだと、どこか1つのサイトからもれれば全部が開き、生まれ年の形は当てやすい。サイトごとの長いパスワードならつながりが切れ、2段階認証は1つ盗まれても守ってくれる。']
      },
      x: [['NIST Special Publication 800-63B (2017) says that new passwords should be checked against lists of values that are commonly used, expected or compromised. Which example does it give?', 'Passwords obtained from previous breach corpuses', ['Passwords chosen by the company’s managers', 'A list of the longest passwords ever made', 'The user’s own previous security questions'],
        'The guideline lists "passwords obtained from previous breach corpuses", dictionary words, repeated or sequential characters and context-specific words. Attackers try exactly these first, so blocking them removes the easiest guesses.'],
        ['The UK National Cyber Security Centre’s guidance for system owners advises against which common rule?', 'Forcing users to change their passwords regularly', ['Limiting the number of login attempts', 'Helping users use password managers', 'Blocking the most common passwords'],
          'The NCSC heading is "Don’t enforce regular password expiry". Forced changes lead to small predictable edits, while technical defences and good tools protect people better.']],
      xj: [['NIST の特別刊行物 800-63B（2017年）は、新しいパスワードを、よく使われる・予想される・もれた値のリストとくらべるべきだと言う。どんな例をあげている？', '以前に破られて集められたパスワード', ['会社の管理職が選んだパスワード', 'これまででいちばん長いパスワードのリスト', 'ユーザーの前の秘密の質問'],
        '指針は「以前の流出データから得たパスワード」・辞書の語・同じ文字や連番・その場に関係する語をあげる。攻撃する人はまさにこれらを先にためすので、ふせげばいちばん当てやすいものが消える。'],
        ['英国の国家サイバーセキュリティセンター（NCSC）の、システムの管理者むけの手引きは、よくある決まりのどれをすすめない？', '利用者に定期的にパスワードを変えさせること', ['ログインをためせる回数をかぎること', 'パスワード管理ソフトを使う手助けをすること', 'いちばんよくあるパスワードをふせぐこと'],
          'NCSC の見出しは「定期的なパスワードの期限切れを強制しない」。むりな変更は予想しやすい小さな変更を生み、技術での守りとよい道具のほうが人をよく守る。']],
      f: { tm: 'Example: "I checked my main email account. Two-step verification was off, so I turned it on with an authenticator app and wrote the backup codes on paper, which I keep in my desk. It took six minutes. Next week I will do the same for my bank app and my cloud photos."',
        tmj: '例：「いちばん使うメールのアカウントを確かめた。2段階認証が入っていなかったので、認証アプリで入れ、予備のコードを紙に書いて机にしまった。6分かかった。来週は銀行のアプリとクラウドの写真でも同じことをする。」',
        refs: ['P. A. Grassi et al. (2017), NIST Special Publication 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management', 'National Cyber Security Centre (UK), Password administration for system owners', 'R. Morris and K. Thompson (1979), Password Security: A Case History, Communications of the ACM 22(11)', 'C. Babbage (1864), Passages from the Life of a Philosopher, Chapter XVIII'] },
      ...RD(src('P. A. Grassi et al. (2017), NIST SP 800-63B, section 5.1.1 "Memorized Secrets" and Appendix A "Strength of Memorized Secrets"', 'P・A・グラッシほか NIST SP 800-63B（2017年）5.1.1節「記憶する秘密」と付録 A「記憶する秘密の強さ」', 'https://pages.nist.gov/800-63-3/sp800-63b.html', 21,
        'Make two lists: what verifiers SHALL or SHOULD do with passwords, and what they SHOULD NOT do. Which older rules does Appendix A say did not make passwords stronger in practice?',
        '確かめる側がパスワードについて「しなければならない・すべき」ことと「すべきでない」ことの2つのリストを作る。付録 A は、昔のどの決まりが実際にはパスワードを強くしなかったと言う？'),
        src('National Cyber Security Centre (UK), "Password administration for system owners: updating your approach"', '英国 国家サイバーセキュリティセンター「システム管理者のためのパスワード管理：やり方を新しく」', 'https://www.ncsc.gov.uk/collection/passwords/updating-your-approach', 25,
          'Note the advice that surprises you most and the reason NCSC gives for it. How does "three random words" fit with Shannon’s idea of measuring uncertainty?',
          'いちばんおどろいた助言と、NCSC があげる理由をメモする。「でたらめな3語」は、不確かさを測るシャノンの考えとどうつながる？'),
        src('C. Babbage (1864), Passages from the Life of a Philosopher, Chapter XVIII "Picking Locks and Deciphering"', 'C・バベッジ『哲学者の生涯から』（1864年）第18章「錠前やぶりと暗号の解読」', GB(57532), 20,
          'Babbage calls lock-picking and deciphering "small branches of the same vast subject of combinations". Use that idea to explain why each extra random word or character makes a password much harder to guess.',
          'バベッジは、錠前やぶりと暗号の解読を「組み合わせという同じ大きな主題の小さな枝」とよぶ。この考えで、でたらめな語や文字が1つふえるごとにパスワードがずっと当てにくくなる理由を説明する。'),
        tb('ws', '1.4', 'Safety, Security, Privacy, and the Ethical Use of Technology', '1-4-safety-security-privacy-and-the-ethical-use-of-technology', 15,
          'Note the section’s advice on passwords and authentication. Mark each point as agreeing with NIST 2017 or not, and explain one difference.',
          'パスワードと認証についての助言をメモする。それぞれ NIST 2017年と合うかどうか印をつけ、ちがいを1つ説明する。'),
        qp('cs', 14, 'rq', 'Answer the review questions on cybersecurity in writing, and check your answers against the chapter.', 'サイバーセキュリティについての章末の確認問題に書いて答え、章で確かめる。')),
      px: [['Why is a passphrase of four random words hard to guess?', 'Each random word multiplies the number of possibilities. With words from a list of 7,776, four words give about 3.7 × 10^15 combinations, though each word is ordinary.', 'Multiply.'],
        ['What is a salt, and does it have to be secret?', 'A random value added to each password before hashing. It is stored next to the hash and need not be secret; its job is to make identical passwords give different hashes.', 'Next to the hash.'],
        ['According to NIST SP 800-63B, what is the minimum length for a memorized secret, and how long should a site allow?', 'At least 8 characters, and sites should allow at least 64.', '8 and 64.'],
        ['Why does the NCSC stress technical defences such as limiting login attempts?', 'They stop attackers from trying guess after guess, so users are protected even when their passwords are not perfect.', 'Guessing online.'],
        ['What does Babbage mean when he links lock-picking and deciphering?', 'Both are problems of combinations: you search through possible arrangements, so the more arrangements there are, the harder the task.', 'Combinations.'],
        ['List your five most important accounts. For each, write whether it has a unique password and two-step verification, and what you will change first.', 'For example: email, unique and two-step on; bank, unique, two-step on; cloud photos, reused password, no two-step → change first; shopping, reused; game, unique. First: new password and two-step for cloud photos today.', 'Table.']],
      pxj: [['でたらめな4語のパスフレーズが当てにくいのはなぜ？', 'でたらめな語が1つふえるごとに、可能性がかけ算でふえる。7,776語のリストからなら、4語で約3.7×10の15乗通り。1語1語はふつうの語でも。', 'かけ算。'],
        ['ソルトとは？ 秘密にしなければならない？', 'ハッシュにする前に、パスワードごとに足すでたらめな値。ハッシュのとなりに保存し、秘密でなくてよい。役目は、同じパスワードからちがうハッシュを作ること。', 'ハッシュのとなり。'],
        ['NIST SP 800-63B で、記憶する秘密の最小の長さは？ サイトはどれだけの長さを受けつけるべき？', '8文字以上。サイトは少なくとも64文字まで受けつけるべき。', '8と64。'],
        ['NCSC が、ログインの回数制限のような技術の守りを重く見るのはなぜ？', '攻撃する人が何度もためすのを止めるので、パスワードが完ぺきでなくても利用者が守られるから。', 'オンラインのあてずっぽう。'],
        ['バベッジが錠前やぶりと暗号の解読を結びつけるのは、どういう意味？', 'どちらも組み合わせの問題で、ありうる並びをさがす。並びが多いほど仕事はむずかしくなる。', '組み合わせ。'],
        ['いちばん大事なアカウントを5つならべる。それぞれ、ほかとちがうパスワードか、2段階認証があるかを書き、まず何を変えるかを書く。', '例：メール、ちがう・2段階あり。銀行、ちがう・2段階あり。クラウドの写真、使い回し・2段階なし→まずこれ。買い物、使い回し。ゲーム、ちがう。まず今日、クラウドの写真のパスワードを新しくし、2段階認証を入れる。', '表。']]
    },
    las220u13: {
      w: ['A secret code works only if both sides already share the key, and sharing it safely needed a meeting or a trusted messenger. Strangers on the internet have neither.',
        'Mixing paint is easy, but separating a mixture back into its colors is practically impossible. The eavesdropper sees only mixtures, so the private colors, and with them the final color, stay hidden.',
        'The padlock shows that the browser and the site agreed on secret keys with public-key methods after checking the site’s certificate. It says the line is private, not that the site is honest.',
        null,
        'James Ellis, Clifford Cocks and Malcolm Williamson at GCHQ found public-key ideas in the early 1970s, but their work stayed secret until 1997. Diffie and Hellman found theirs independently and published it.'],
      wj: ['秘密の暗号は、両方がすでに鍵を分けあっているときしか使えず、安全に分けるには、会うか、信用できる使いが必要だった。インターネットの見知らぬ同士には、どちらもない。',
        '絵の具をまぜるのはかんたんだが、まぜたものをもとの色に分けるのは、ほぼできない。ぬすみ聞きする人に見えるのはまぜた色だけなので、それぞれの秘密の色も、最後の色もかくれたまま。',
        '鍵のマークは、ブラウザーとサイトが、サイトの証明書を確かめたあと、公開鍵の方法で秘密の鍵を決めたことを示す。通信が秘密だという意味で、サイトが正直だという意味ではない。',
        null,
        'GCHQ のジェームズ・エリス、クリフォード・コックス、マルコム・ウィリアムソンは1970年代のはじめに公開鍵の考えを見つけたが、1997年まで秘密にされた。ディフィーとヘルマンは別に見つけて発表した。'],
      r: {
        3: ['Suppose Alice secretly picks red and Bob secretly picks blue, with yellow agreed in public. Which color can only Alice and Bob make?', 'Yellow mixed with both red and blue', ['Yellow mixed with red only', 'Yellow mixed with blue only', 'Plain yellow'],
          'Alice adds her red to Bob’s yellow-and-blue mixture; Bob adds his blue to Alice’s yellow-and-red mixture. Both end with yellow, red and blue. An eavesdropper sees only the two-color mixtures and cannot unmix them.']
      },
      rj: {
        3: ['アリスはひそかに赤を、ボブはひそかに青を選び、黄色はみんなの前で決めたとする。アリスとボブだけが作れる色は？', '黄色に赤と青の両方をまぜた色', ['黄色に赤だけをまぜた色', '黄色に青だけをまぜた色', 'ただの黄色'],
          'アリスはボブの「黄＋青」に自分の赤を足し、ボブはアリスの「黄＋赤」に自分の青を足す。どちらも黄・赤・青になる。ぬすみ聞きする人に見えるのは2色のまぜた色だけで、分けることはできない。']
      },
      x: [['In "New Directions in Cryptography" (1976), what problem do Diffie and Hellman say public key distribution removes?', 'The need for a secure channel to deliver keys in advance, which would make private communication between strangers on computer networks impractical', ['The slowness of ciphers written by hand', 'The shortage of paper for codebooks', 'The difficulty of sending long messages by radio'],
        'They argue that secure key distribution would impose "severe inconveniences" on users of computer networks, and that public key distribution systems offer "a different approach": agreeing on a key over an open line.'],
        ['In "The History of Non-Secret Encryption", what does James Ellis of GCHQ say about the early 1970s?', 'He showed in 1970 that non-secret encryption was possible, and Clifford Cocks then found the first workable scheme', ['He invented the QR code for British factories', 'He built the first ARPANET connection in Britain', 'He broke Diffie and Hellman’s method before they published'],
          'Ellis writes, "I published the existence theorem in 1970", inside GCHQ, and "the first workable idea was put forward … by Clifford Cocks". Secrecy kept these results out of public science until 1997.']],
      xj: [['「暗号の新しい方向」（1976年）で、ディフィーとヘルマンは、公開鍵の配送が何の問題をなくすと言う？', '前もって鍵をとどける安全な通り道がいること。それがあると、コンピューターのネットワークで見知らぬ同士がひそかに話すのは現実的でなくなる', ['手書きの暗号がおそいこと', '暗号帳の紙が足りないこと', '長いメッセージを無線で送りにくいこと'],
        'かれらは、安全な鍵の配送はネットワークを使う人に「きびしい不便」をしいると言い、公開鍵の配送は「ちがうやり方」、つまり開かれた線の上で鍵を決めるやり方をあたえると書く。'],
        ['「秘密でない暗号の歴史」で、GCHQ のジェームズ・エリスは1970年代のはじめについて何と言っている？', '1970年に秘密でない暗号がありうることを示し、そのあとクリフォード・コックスが最初に使える方法を見つけた', ['イギリスの工場のために QR コードを発明した', 'イギリスで最初の ARPANET のつながりを作った', 'ディフィーとヘルマンが発表する前にその方法を破った'],
          'エリスは GCHQ の中で「1970年に存在の定理を発表した」、そして「最初の使える考えはクリフォード・コックスが出した」と書く。秘密だったので、この結果は1997年まで公の学問の外にあった。']],
      f: { tm: 'Example: "I clicked the padlock next to my university’s website. The certificate was issued to the university’s own domain by a certificate authority and is valid for about a year. So before agreeing on keys, my browser checked that a trusted company vouches for this name. The padlock tells me the line is private and the name is right; it does not tell me whether what the page says is true."',
        tmj: '例：「大学のサイトのアドレスの横の鍵を押した。証明書は、認証局が大学のドメインに出したもので、有効なのは約1年。だからブラウザーは、鍵を決める前に、信用できる会社がこの名前を保証していることを確かめた。鍵のマークは通信が秘密で名前が正しいことを教えるが、ページに書いてあることが本当かどうかは教えない。」',
        refs: ['W. Diffie and M. E. Hellman (1976), New Directions in Cryptography, IEEE Transactions on Information Theory 22(6)', 'R. L. Rivest, A. Shamir and L. Adleman (1978), A Method for Obtaining Digital Signatures and Public-Key Cryptosystems, Communications of the ACM 21(2)', 'J. H. Ellis (1987, released 1997), The History of Non-Secret Encryption', 'S. Singh (1999), The Code Book'] },
      ...RD(src('W. Diffie and M. E. Hellman (1976), "New Directions in Cryptography", IEEE Transactions on Information Theory 22(6), sections I–III', 'W・ディフィーと M・E・ヘルマン「暗号の新しい方向」（1976年）第1〜3節', 'https://ee.stanford.edu/~hellman/publications/24.pdf', 55,
        'Copy the opening sentence. In sections II and III, find why key distribution is a problem for computer networks and how a "public key distribution system" avoids it. Then match each step of their idea to the paint picture.',
        '最初の文を書きうつす。第2・3節で、鍵の配送がコンピューターのネットワークでなぜ問題になるか、「公開鍵の配送のしくみ」がそれをどうさけるかをさがす。次に、かれらの考えの一歩ずつを絵の具のたとえに合わせる。'),
        src('J. H. Ellis (1987, released 1997), "The History of Non-Secret Encryption"', 'J・H・エリス「秘密でない暗号の歴史」（1987年、1997年に公開）', 'https://cryptocellar.org/cesg/ellis.pdf', 20,
          'Make a timeline of the GCHQ work: Ellis, Cocks, Williamson. Why does Ellis call cryptography "a most unusual science"? What did secrecy cost, and what might it have protected?',
          'GCHQ の仕事の年表を作る：エリス、コックス、ウィリアムソン。エリスが暗号を「とてもめずらしい学問」とよぶのはなぜ？ 秘密にしたことで何を失い、何を守ったかもしれない？'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, part "Web Infrastructure Assurance"', '14-2-cybersecurity-deep-dive', 30,
          'Find where this part explains TLS/SSL, HTTPS and certificates. Write in four steps what happens between your browser and a site before the padlock appears.',
          'この部分で TLS/SSL・HTTPS・証明書を説明する所をさがす。鍵のマークが出るまでに、ブラウザーとサイトのあいだで起きることを4つの手順で書く。'),
        qp('cs', 14, 'cq', 'Answer one conceptual question about encryption in a short paragraph.', '暗号についての考える問いを1つえらび、短い段落で答える。', 5)),
      px: [['What is a one-way function, in Diffie and Hellman’s sense?', 'A function that is easy to compute but practically impossible to reverse.', 'Easy one way.'],
        ['What does a trapdoor add to a one-way function?', 'A secret that makes reversing easy for whoever holds it. Public-key encryption and digital signatures need such trapdoors.', 'Secret door.'],
        ['Why did GCHQ’s discovery not change the world in the 1970s?', 'It was classified, so nobody outside could build on it. Public cryptography grew from Diffie, Hellman and RSA instead.', 'Secret.'],
        ['What happens when you open a site with HTTPS?', 'The browser checks the site’s certificate, agrees on secret keys with a public-key method, and then encrypts the traffic with those keys.', 'Check, agree, encrypt.'],
        ['Does a padlock prove that a website is honest?', 'No. It shows that the connection is encrypted and the certificate matches the name; a scam site can have a padlock too.', 'Private, not honest.'],
        ['Explain the paint picture to a friend in five sentences, then say where the comparison breaks down.', 'Alice and Bob agree on yellow in public. Each mixes in a secret color and sends the mixture. Each adds their own secret color to the other’s mixture. Both now hold the same three-color mix, which the listener cannot make. Real paint might be analyzed in a lab, so real systems use math operations, such as powers in modular arithmetic, that are easy forward and extremely hard to undo.', 'Five steps.']],
      pxj: [['ディフィーとヘルマンの意味での一方向関数とは？', '計算するのはかんたんだが、逆にするのはほぼできない関数。', '片道はかんたん。'],
        ['一方向関数に「落とし戸」があると何がふえる？', 'もっている人だけが逆を楽にできる秘密。公開鍵暗号と電子署名にはこの落とし戸がいる。', '秘密の戸。'],
        ['GCHQ の発見が1970年代に世界を変えなかったのはなぜ？', '秘密にされたので、外の人がそれをもとに進められなかったから。公の暗号の学問は、ディフィー・ヘルマンと RSA から育った。', '秘密。'],
        ['HTTPS のサイトを開くと何が起きる？', 'ブラウザーがサイトの証明書を確かめ、公開鍵の方法で秘密の鍵を決め、その鍵でやりとりを暗号にする。', '確かめる・決める・暗号にする。'],
        ['鍵のマークは、サイトが正直だという証明になる？', 'ならない。通信が暗号になっていて、証明書が名前と合うことを示すだけ。詐欺のサイトにも鍵のマークはありうる。', '秘密だが、正直とはかぎらない。'],
        ['絵の具のたとえを友だちに5文で説明し、たとえがどこで合わなくなるかも書く。', 'アリスとボブはみんなの前で黄色に決める。それぞれ秘密の色をまぜて、まぜた色を送る。それぞれ相手のまぜた色に自分の秘密の色を足す。二人とも、聞いている人には作れない同じ3色のまぜた色をもつ。本物の絵の具は実験室で分析できるかもしれないので、本物のしくみは、剰余のべき乗のように、前へはかんたんで逆はとてもむずかしい数学の操作を使う。', '5つの手順。']]
    },
    las220u14: {
      w: ['In 1965 Moore saw the number of components per chip doubling about every year; in 1975 he revised the pace to about every two years. The trend held for decades and made computers vastly cheaper and faster.',
        'The 1986 BBC Domesday Project stored its material on special laser discs read by special computers. Within about fifteen years that equipment was rare, and specialists had to rescue the data.',
        null,
        'The data depended on one rare kind of player, computer and software. When those disappeared, the bits still existed but nothing could read them, while the parchment book needs only eyes.',
        'Vint Cerf, a co-designer of TCP/IP, warned that formats, programs and services can vanish and leave our files unreadable. Future historians might find a gap, a "digital dark age", in our century.'],
      wj: ['1965年、ムーアは1枚のチップの部品の数がほぼ毎年2倍になると見て、1975年に約2年ごとと直した。この流れは何十年もつづき、コンピューターをとても安く速くした。',
        '1986年の BBC ドゥームズデイ計画は、特別なコンピューターで読む特別なレーザーディスクに資料をのせた。約15年でその機械はめずらしくなり、専門家がデータを救い出さなければならなかった。',
        null,
        'データは、めずらしい1種類のプレーヤー・コンピューター・ソフトにたよっていた。それがなくなると、ビットはあっても読めるものがなく、羊皮紙の本は目だけで読める。',
        'TCP/IP を設計した一人ヴィントン・サーフは、形式・プログラム・サービスが消え、ファイルが読めなくなりうるとけいこくした。未来の歴史家は、わたしたちの世紀に「デジタルの暗黒時代」という空白を見つけるかもしれない。'],
      r: {
        2: ['Your grandmother’s only copy of the family photos is on an old phone, in a rare app’s own format. What should you do first?', 'Copy the photos out in a common format such as JPEG to two different places, and check that they open', ['Leave them alone, since the phone still works', 'Buy a newer phone of the same brand and hope the app moves over', 'Delete the app to free up space'],
          'A single copy in a rare format depends on one device and one program. Common open formats and copies in two places remove both risks, and opening the copies proves the rescue worked.']
      },
      rj: {
        2: ['祖母の家族写真のただ一つの写しが、古いスマホの中に、めずらしいアプリ独自の形式である。まず何をする？', '写真を JPEG のようなふつうの形式で2か所にうつし、開けるか確かめる', ['スマホはまだ動くので、そのままにする', '同じ会社の新しいスマホを買い、アプリが移ることを願う', '空きをつくるためアプリを消す'],
          'めずらしい形式のただ一つの写しは、1台の機械と1つのプログラムにたよっている。ふつうの開かれた形式と2か所の写しで両方の危険が消え、開いてみれば救い出せたことが確かめられる。']
      },
      x: [['In "Cramming More Components onto Integrated Circuits" (1965), how many components per chip does Gordon Moore expect by 1975?', 'About 65,000', ['About 650', 'About 6.5 million', 'About 65 billion'],
        'Moore extended a doubling of roughly "a factor of two per year" and wrote that "by 1975 economics may dictate squeezing as many as 65 000 components" onto one chip. The trend later became known as Moore’s law.'],
        ['The Library of Congress lists seven sustainability factors for digital formats. Which one asks how widely a format is already used?', 'Adoption', ['Disclosure', 'Impact of patents', 'Technical protection mechanisms'],
          'Adoption is "the degree to which the format is already used". Widely used formats are more likely to be supported by future tools, which is why JPEG is safer than a rare app’s own format.'],
        ['A school wants its students’ digital projects to stay readable for 50 years. Which plan best follows the preservation readings?', 'Keep several copies in different places, use open and widely adopted formats, record what each file is and check the copies regularly', ['Keep one copy on the newest cloud service', 'Save everything in the format of this year’s most popular app', 'Trust that digital files never decay'],
          'Copies in different places guard against loss, open and widely used formats guard against unreadable files, and regular checks catch problems early. These are the habits behind the NDSA Levels and the Library of Congress factors.']],
      xj: [['「集積回路にもっと部品をつめこむ」（1965年）で、ゴードン・ムーアは1975年までに1枚のチップの部品をいくつと見こむ？', '約6万5000', ['約650', '約650万', '約650億'],
        'ムーアは「1年に約2倍」の流れをのばし、「1975年までに、経済の理由で6万5000もの部品をつめこむことになるかもしれない」と書いた。この流れはのちにムーアの法則とよばれた。'],
        ['米国議会図書館は、デジタルの形式の持続性の要素を7つあげる。形式がどれだけ広く使われているかをたずねるのは？', '普及（アダプション）', ['公開（ディスクロージャー）', '特許の影響', '技術的な保護のしくみ'],
          '普及は「その形式がすでにどれだけ使われているか」。広く使われる形式ほど、未来の道具が対応しやすい。だから JPEG は、めずらしいアプリ独自の形式より安全。'],
        ['ある学校が、生徒のデジタルの作品を50年読めるようにしたい。保存の読みものにいちばん合う計画は？', 'ちがう場所に写しをいくつかおき、開かれて広く使われる形式を使い、それぞれのファイルが何かを記録し、写しを定期的に確かめる', ['いちばん新しいクラウドに写しを1つおく', '今年いちばん人気のアプリの形式で全部保存する', 'デジタルのファイルはけっしてこわれないと信じる'],
          'ちがう場所の写しはなくすことにそなえ、開かれて広く使われる形式は読めなくなることにそなえ、定期的な確認は問題を早く見つける。NDSA のレベルと米国議会図書館の要素のもとにある習慣。']],
      f: { tm: 'Example: "My most important files are about 300 family photos and my scanned diploma. They were only on my phone. Today I copied them as JPEG and PDF to an external drive; the cloud already had the photos, so now there are three copies in two kinds of places. I opened five photos and the PDF from the drive to check, and I will check again in six months."',
        tmj: '例：「いちばん大事なファイルは、家族写真約300枚と、スキャンした卒業証書。スマホの中にしかなかった。今日、JPEG と PDF で外づけのドライブにうつした。写真はクラウドにもあったので、今は2種類の場所に3つの写し。ドライブから写真5枚と PDF を開いて確かめた。半年後にまた確かめる。」',
        refs: ['G. E. Moore (1965), Cramming More Components onto Integrated Circuits, Electronics 38(8)', 'V. Cerf (2011), Avoiding "Bit Rot": Long-Term Preservation of Digital Information, Proceedings of the IEEE 99(6)', 'Library of Congress, Sustainability of Digital Formats: Sustainability Factors', 'National Digital Stewardship Alliance, Levels of Digital Preservation'] },
      ...RD(src('G. E. Moore (1965), "Cramming More Components onto Integrated Circuits", Electronics 38(8)', 'G・E・ムーア「集積回路にもっと部品をつめこむ」（1965年）', 'https://hasler.ece.gatech.edu/Published_papers/Technology_overview/gordon_moore_1965_article.pdf', 17,
        'Find his prediction for 1975 and his list of "wonders" that integrated circuits will lead to. Which came true? Which part of his reasoning is about cost rather than physics?',
        '1975年についての予想と、集積回路がもたらす「すばらしいもの」のリストをさがす。どれが実現した？ かれの理由のどこが、物理ではなく費用の話？'),
        src('Library of Congress, "Sustainability of Digital Formats: Sustainability Factors"', '米国議会図書館「デジタルの形式の持続性：持続性の要素」', 'https://www.loc.gov/preservation/digital/formats/sustain/sustain.shtml', 17,
          'Write one sentence in your own words for each of the seven factors. Then rate one file type you use, such as your phone’s photo format, on three of them.',
          '7つの要素それぞれを、自分のことばで1文にする。次に、自分が使うファイルの種類（スマホの写真の形式など）を、そのうち3つで評価する。'),
        src('National Digital Stewardship Alliance, "Levels of Digital Preservation"', '全米デジタル管理連合（NDSA）「デジタル保存のレベル」', 'https://ndsa.org/publications/levels-of-digital-preservation/', 10,
          'Read what the Levels are for and look at the matrix shown on the page. What does the first level ask about storage and copies, and do your own photos meet it?',
          'レベルが何のためにあるかを読み、ページの表を見る。最初のレベルは保存と写しについて何をもとめる？ 自分の写真はそれをみたしている？'),
        tb('cs', '6.5', 'File Systems', '6-5-file-systems', 18,
          'Note how a file system organizes and tracks files. Why does a file need both its bits and a program that understands its format to stay usable?',
          'ファイルシステムがファイルをどう整理し、追いかけるかをメモする。ファイルが使えつづけるには、ビットと、その形式がわかるプログラムの両方がいるのはなぜ？'),
        tb('ws', '1.1', 'Computing from Inception to Today', '1-1-computing-from-inception-to-today', 61,
          'Make a timeline of eight milestones from the section. Mark where Moore’s law shows up and where a common storage medium was replaced by a new one.',
          'この節から8つの節目で年表を作る。ムーアの法則が出てくる所と、ふつうの記録媒体が新しいものに入れかわった所に印をつける。')),
      px: [['A chip has 1,000 transistors, and the number doubles every two years. About how many will it have after 20 years?', '1,000 × 2^10 = 1,024,000, about a million.', 'Ten doublings.'],
        ['Name four of the Library of Congress sustainability factors.', 'For example: disclosure, adoption, transparency and self-documentation (the others are external dependencies, impact of patents and technical protection mechanisms).', 'Seven in all.'],
        ['What does "external dependencies" mean for a format? Give an example.', 'How much the format depends on particular hardware, software or services. The Domesday discs depended on special players and computers.', 'Special equipment.'],
        ['Why can a file be digital and still be lost?', 'If no program or device can read its format, or if its only copy fails, the bits are useless.', 'Format and copies.'],
        ['Which "wonders" did Moore say integrated circuits would lead to?', 'Home computers or terminals, automatic controls for automobiles and personal portable communications equipment.', 'Home, car, pocket.'],
        ['Make a preservation plan for your most important files: one rule for formats, one for copies and one for checking.', 'Formats: save photos as JPEG and documents as PDF. Copies: keep three copies in two kinds of places, one away from home. Checking: open a few files from each copy every six months.', 'Three rules.']],
      pxj: [['チップのトランジスタが1000個で、2年ごとに2倍になる。20年後はおよそいくつ？', '1000×2の10乗＝1,024,000、約100万。', '2倍が10回。'],
        ['米国議会図書館の持続性の要素を4つあげる。', '例：公開・普及・透明さ・自己記述（ほかは外へのたより・特許の影響・技術的な保護のしくみ）。', '全部で7つ。'],
        ['形式の「外へのたより」とは？ 例を1つ。', 'その形式が、特定の機械・ソフト・サービスにどれだけたよるか。ドゥームズデイのディスクは特別なプレーヤーとコンピューターにたよっていた。', '特別な機械。'],
        ['デジタルなのに、ファイルがなくなることがあるのはなぜ？', 'その形式を読めるプログラムや機械がなくなったり、ただ一つの写しがこわれたりすると、ビットは役に立たないから。', '形式と写し。'],
        ['ムーアは、集積回路がどんな「すばらしいもの」をもたらすと書いた？', '家庭のコンピューター（または端末）、自動車の自動制御、持ち運べる個人の通信機器。', '家・車・ポケット。'],
        ['いちばん大事なファイルの保存の計画を作る。形式の決まり1つ、写しの決まり1つ、確かめる決まり1つ。', '形式：写真は JPEG、書類は PDF で保存。写し：2種類の場所に3つ、1つは家の外。確かめ：半年ごとに、それぞれの写しから何ファイルか開く。', '3つの決まり。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las220', '2027-04', {
  "las220u9": {
    3: ["A company wants a tool that checks any app and always says whether it will freeze. What does the halting problem say?","No tool can always decide this correctly for every program",["A faster computer would make such a tool always correct","Such a tool always works, as long as the app is short enough for a person to read","Such a tool is easy; it only needs to run the app once"],"Turing proved that no general checker can always decide whether any program halts; tools can only work for some cases."]
  }
}, {
  "las220u9": {
    3: ["ある会社が、どんなアプリでも止まってしまうかを必ず見ぬく道具をほしがる。停止問題から言えることは？","どんなプログラムにもいつも正しく判断できる道具は作れない",["コンピューターを速くすれば、いつも正しく判断できる","アプリが短ければ、読むだけでいつも判断できる","かんたんで、アプリを1回動かしてみれば、いつでも必ずわかる"],"チューリングは、どんなプログラムが止まるかをいつも正しく決める道具はないと証明した。うまくいくのは一部の場合だけ。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las220', '2027-04', {
  "las220u1": { q: {
    0: "500, because each question removes only one word from the whole list",
    1: "One pixel of a photo, or one dot of ink on a printed page",
    2: "\"Is it a giraffe?\", because a lucky first guess ends the game right away"
  }, x: {
    0: "Meaning is the main thing his theory measures, so a message with more meaning always carries many more bits than a message with less",
    2: "Exactly one bit every time, because each message is either \"rain\" or \"no rain\""
  } },
  "las220u2": { q: {
    1: "Screens were far too small to show the many strokes of each character clearly",
    2: "Only 3 colors in total"
  }, x: {
    0: "Only tables of logarithms and nothing else, since it could not do algebra",
    1: "Korean cannot be stored as bytes at all, so every old computer has to guess the letters"
  } },
  "las220u3": { q: {
    1: "There is no difference at all; both kinds give back exactly the same file in the end, bit for bit",
    2: "Photos are mostly empty space with almost nothing in them at all"
  }, x: {
    0: "He asks the pirate's old servant, who still remembers the meaning of every single symbol in the secret note",
    1: "Typewriters, which have far too many keys for ordinary writers to use quickly and well"
  } },
  "las220u4": { q: {
    0: "Computers were too fast for anyone to read all of the results in time"
  }, x: {
    0: "A number puzzle in a Sunday newspaper that he could not solve one long weekend at home with his family",
    1: "Squares match the shape of the car parts that the factory made, so the code could fit neatly in a corner of each box sent out to the shops"
  } },
  "las220u5": { q: {
    0: "A kind of computer chip that stores numbers for later use"
  }, x: {
    1: "It is far too slow and expensive to be useful for any real work in science or business"
  } },
  "las220u6": { q: {
    0: "It never finishes at all for very long lists",
    1: "Guess the order randomly and check it again and again"
  }, x: {
    0: "The engine needed a person to lift its heavy brass parts, so he added a long lever to make that hard work easier for just one person",
    1: "Buy an even faster computer, since raw speed always matters much more than the method that is used"
  } },
  "las220u7": { q: {
    0: "By copying the routes that a map company had already drawn"
  }, x: {
    0: "Sorting a long list of numbers into order and then searching it for one item as quickly as possible, which were the two hardest problems of his day",
    1: "They had to work without any computer at all, writing every program out by hand on paper"
  } },
  "las220u8": { q: {
    0: "Cities keep moving on the map, so any route becomes wrong almost at once after it is found",
    1: "How many cities exist in the world today and how far apart they are from each other"
  }, x: {
    1: "Send riders to the stops in a random order and simply hope that most of the orders arrive while the food is still warm"
  } },
  "las220u9": { q: {
    0: "Programs never freeze as long as they are written slowly by careful people",
    1: "It deletes the checker from the computer's memory and from the disk",
    4: "A program that finds and fixes all of the bugs in any other program"
  }, x: {
    0: "He asks other mathematicians to vote on whether the machine is right, and most of them agree with him, so the matter is settled",
    1: "A big enough server farm could do it, since the problem is only about having more computing power and more time to run"
  } },
  "las220u10": { q: {
    0: "A missing wire in the back of the big machine room",
    1: "A large bird flew straight into the main engine just after launch",
    2: "It was switched off to save power during the flight"
  }, x: {
    0: "It steered the engines directly, so the rocket could not fly at all without that function running",
    1: "Good programmers never need to test their code, because careful thinking always finds every bug"
  } },
  "las220u11": { q: {
    0: "Sending messages by post in sealed envelopes from one city to another city",
    1: "\"TEST\", typed just once to see if the new line worked",
    2: "A satellite that carried Korean TV programs to many other countries in Asia"
  }, x: {
    0: "A plan for the World Wide Web, with pages and links that anyone could read from home on a computer",
    1: "One company owning all the cables in the world, so that every network follows exactly the same rules and design"
  } },
  "las220u12": { q: {
    0: "Hashes are much shorter to type, so users can log in a lot faster",
    1: "Ban all passwords and use only fingerprints and face scans for every account",
    2: "Keeping it written down in her phone's notes app so that she never forgets it again, wherever she is",
    3: "It makes the password shorter and much easier to remember",
    4: "Hashes stopped working after too many password changes in a row"
  } },
  "las220u13": { q: {
    0: "Messages had to be very short in order to stay secret for long",
    1: "The paint is invisible to anyone except the two people mixing it",
    2: "The website is free to use and safe for young children to visit",
    4: "They built the ARPANET for the British army, navy and air force"
  }, x: {
    0: "The shortage of paper for codebooks, which made it very hard to print enough copies for every office and embassy that needed one, especially in wartime",
    1: "He invented the QR code for British factories so that their parts could be tracked more safely across the whole country"
  } },
  "las220u14": { q: {
    0: "The speed of light inside copper and glass cables over long distances",
    1: "It was lost in a large fire at the BBC office in London later that same year",
    2: "Delete the app to free up space on the phone, and simply hope that the photos stay safe on it for a long time",
    3: "The discs were stolen from the library and were never found again",
    4: "The coming end of Moore's law for computer chips and its effect on prices"
  }, x: {
    2: "Trust that digital files never decay, so a single copy on any computer or disk will last safely for fifty years without any checking at all"
  } }
}, {
  "las220u1": { q: {
    0: "500問。1問で1語ずつしか消せないから",
    2: "一回で当たれば終わるので「キリンですか？」とすぐ聞く"
  }, x: {
    0: "意味こそ、この理論が測るおもなもので、意味の多いメッセージほどビットの数も多くなるので、工学でもいちばん大事になる",
    2: "毎回ちょうど1ビット。答えは「雨」か「雨なし」の2つしかないから"
  } },
  "las220u2": { q: {
    1: "画面が小さすぎて、漢字やハングルの細かい線をうまく表すことができなかったから"
  }, x: {
    0: "対数の表だけで、ほかのものは何も織ることができない",
    1: "送るとちゅうでウイルスにこわされて、文字がすべて別の記号になった"
  } },
  "las220u3": { q: {
    1: "ちがいはまったくなく、どちらもいつも同じように、もとのファイルにきちんともどる",
    2: "写真はほとんどが空っぽで、中身はほんの少ししか入っていないものだから"
  }, x: {
    0: "海賊の年老いた召使いをさがし出して、それぞれの記号の意味をひとつずつきいてまわる",
    1: "電報。冗長な英語では、ふつうの2倍もの文字が必要になってしまうから"
  } },
  "las220u4": { q: {
    0: "彼の作った符号が短すぎて、まちがいをひとつも見つけることができなかったこと"
  }, x: {
    0: "新聞にのっていた数のパズルで、ある週末に家でどうしても自分で解けなかったもの",
    1: "四角は丸より印刷がずっと安く、どの工場の古い機械でも、かんたんにきれいに印刷することができるから"
  } },
  "las220u6": { x: {
    0: "表を写す人がよくくり上がりを忘れたので、機関がそのたびにベルを鳴らして紙に大きな字で書き、人に知らせるようにした",
    1: "念のため同じ注文の山を2回並べかえて、その2つの結果がまったく同じかどうかをくらべる"
  } },
  "las220u7": { x: {
    0: "長いリストを小さい順に並べてから、その中から1つの項目をいちばん速くさがし出すこと。どちらもそのころいちばんむずかしいと言われた問題だった"
  } },
  "las220u8": { q: {
    0: "町が地図の上で少しずつ動き続けるので、道順がすぐに変わってしまうから",
    1: "世界に町はいくつあり、それぞれがどれだけはなれているか",
    2: "でたらめに道順を選んで、その日の運がよいことをただ願う"
  }, x: {
    0: "二つの大きな整数をかけて、その答えをすばやく出すこと",
    1: "配達員をでたらめな順に回らせて、たいていの料理がまだ温かいうちにとどくことを、ただ願う"
  } },
  "las220u9": { q: {
    0: "ていねいに時間をかけて書いたプログラムなら、決して固まることはないということ",
    1: "検査係をコンピューターの中からすっかり消してしまう",
    2: "AI を使えばできる。大きなモデルなら、どんなプログラムでもすべて読みとけて、一度もまちがえないから"
  }, x: {
    0: "電子の機械をじっさいに作って、いろいろな計算を一つずつためし、出てきた答えが正しいかを見てみる",
    1: "大きなサーバー群ならできる。問題は計算の力が足りないことだけで、時間をかければかならず完ぺきにはねられるようになる"
  } },
  "las220u10": { q: {
    0: "こわれた画面と、とちゅうで切れてしまった長い電線",
    1: "打ち上げの日の朝があまりに寒すぎて、ロケットの燃料がこおってしまったから",
    2: "打ち上げのときに、予備の電源がうっかり切れていたから"
  }, x: {
    0: "エンジンを直接動かしていて、その機能がないとロケットはまったく空を飛べなかった",
    1: "テストは使う人にまかせるべきもので、プログラマー自身がする必要はまったくない"
  } },
  "las220u11": { q: {
    0: "メッセージを紙に書いて封筒に入れ、郵便で町から町へ順に送っていくこと",
    1: "月の表面の写真と、それについて研究者たちが書いた短い説明の文",
    2: "韓国のテレビ番組を、空から外国の家々にとどけるために打ち上げた人工衛星"
  }, x: {
    0: "ネットワークを使うための料金表と、それぞれの大学が毎月いくら払うかというお金についての決まり",
    1: "1つの会社が世界のすべてのケーブルをもち、どのネットワークもまったく同じ作りにすること"
  } },
  "las220u12": { q: {
    0: "ハッシュはパスワードより短いので、打つのがずっと速くてかんたんだから",
    1: "記号を5つ以上と数字を3つ以上入れることを、すべての人に求めた",
    2: "スマホのメモアプリにそのまま書いてしまっておいて、どこにいても忘れないようにする",
    4: "何度も変えているうちに、ユーザー名のほうを忘れたから"
  } },
  "las220u13": { q: {
    0: "暗号には数字しか使えなかったので、ふつうの文が書けなかった",
    1: "まぜた絵の具は、2人以外のほかの人にはまったく見えないから"
  }, x: {
    0: "手書きの暗号はとてもおそく、1つの文を書くのに何時間もかかったこと。そのため、急ぎの知らせには使えず、会社や役所がいつもとてもこまっていた",
    1: "イギリスの工場のために QR コードを発明し、工場の部品をもっと安全に、きちんと一つずつ管理できるようにした"
  } },
  "las220u14": { q: {
    0: "銅やガラスの線の中を、光が遠くまで進んでいくときの速さ",
    1: "BBC の建物で大きな火事があって、ディスクも機械もすべてなくなった",
    3: "ディスクが図書館からだれかに盗まれて、二度と見つからなかったから",
    4: "世界じゅうで使えるパスワードの数が足りなくなること"
  }, x: {
    2: "いちばん新しくて人気のあるクラウドに写しを1つだけおいて、あとは形式もファイルの記録も何も確かめずに、そのまま50年待つ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las220', '2027-04', {
  "las220u1": {"now":["A guessing game app finds your character after a few yes-or-no questions.","Each yes-or-no question can cut the options in half, which is a bit of information. Binary search still powers fast lookups."],"nowj":["当てっこアプリが、いくつかのはい・いいえの質問で考えた人物を当てる。","はい・いいえの質問は選択肢を半分にでき、それが1ビットの情報だ。二分探索は今も、すばやい検索を支える。"]},
  "las220u2": {"now":["Photos, songs and messages on your phone are all stored as numbers.","Everything in a computer is 0s and 1s. Digital storage still works this way."],"nowj":["スマホの写真、歌、メッセージは、すべて数字として保存される。","コンピュータの中はすべて0と1だ。デジタルの保存は今も、このしくみで動く。"]},
  "las220u3": {"now":["Your phone compresses photos so they take less space.","Morse gave common letters short codes; compression still uses this idea. Files still shrink by coding frequent patterns briefly."],"nowj":["スマホが写真を圧縮して容量を減らす。","モールスはよく使う文字に短い符号を与えた。圧縮は今も、よく出るパターンを短く表してファイルを小さくする。"]},
  "las220u4": {"now":["A scratched QR code still opens the website.","Error-correcting codes add redundancy so data survives mistakes. They still protect QR codes, phones and space probes."],"nowj":["傷のついたQRコードでも、ウェブサイトが開く。","誤り訂正符号は余分な情報を足して、まちがいがあってもデータを守る。今も、QRコード、スマホ、宇宙探査機を守る。"]},
  "las220u5": {"now":["A search engine finds a name in a huge list in a fraction of a second.","Binary search halves the list at each step. Algorithms still make huge tasks quick."],"nowj":["検索エンジンが、巨大なリストから名前を一瞬で見つける。","二分探索は、1歩ごとにリストを半分にする。アルゴリズムは今も、大きな仕事をすばやくする。"]},
  "las220u6": {"now":["An online store sorts millions of products by price instantly.","Efficient sorting algorithms handle huge data far faster than simple ones. Choosing the right algorithm still matters at scale."],"nowj":["ネットショップが、何百万の商品を一瞬で値段順に並べる。","効率のよい並べかえのアルゴリズムは、単純なものよりずっと速く大量のデータを扱う。大規模では今も、正しいアルゴリズムの選択が大事だ。"]},
  "las220u7": {"now":["A map app finds the fastest route home through traffic.","Dijkstra's algorithm finds shortest paths in a network. Navigation apps still use ideas from it."],"nowj":["地図アプリが、渋滞を避けて家までの最速ルートを見つける。","ダイクストラ法は、ネットワークの最短経路を見つける。ナビアプリは今も、その考えを使う。"]},
  "las220u8": {"now":["A delivery company uses software to plan routes good enough, not perfect.","The traveling salesperson problem has no known fast exact solution. Businesses still rely on good approximate answers."],"nowj":["配達会社が、完璧でなく十分によいルートをソフトで計画する。","巡回セールスマン問題には、速く正確に解く方法が知られていない。会社は今も、よい近似の答えにたよる。"]},
  "las220u9": {"now":["Your app freezes, and you can't tell if it will ever finish.","Turing proved no program can always tell whether another will stop. Some limits on computing still can't be removed."],"nowj":["アプリが固まり、終わるかどうかわからない。","チューリングは、別のプログラムが止まるかを常に判定できるプログラムはないと証明した。計算の限界の一部は今もなくせない。"]},
  "las220u10": {"now":["A software update has a bug that crashes many devices.","A small number conversion error destroyed the Ariane 5 rocket. Testing and careful code are still vital."],"nowj":["ソフトの更新にバグがあり、多くの機器が落ちる。","小さな数の変換ミスがアリアン5ロケットをこわした。テストとていねいなコードは今も、欠かせない。"]},
  "las220u11": {"now":["Your video call breaks data into packets that travel different routes.","ARPANET's first message \"LO\" used packet switching. The internet still works this way."],"nowj":["ビデオ通話が、データを小包に分けてちがう道で送る。","ARPANETの最初のメッセージ「LO」は、パケット交換を使った。インターネットは今も、このしくみで動く。"]},
  "las220u12": {"now":["A website asks you to make a long passphrase instead of a short tricky one.","Length adds more possibilities than odd symbols, and sites store hashes. Long passwords are still stronger."],"nowj":["サイトが、短くてややこしいものより長いパスフレーズを作るよう求める。","長さは変な記号より多くの組み合わせを生み、サイトはハッシュを保存する。長いパスワードは今も強い。"]},
  "las220u13": {"now":["Your messaging app sets up encryption without you sharing a secret first.","Diffie-Hellman lets two parties make a shared key in public. Secure websites still use this idea."],"nowj":["メッセージアプリが、先に秘密を共有しなくても暗号化を設定する。","ディフィー・ヘルマン法は、公開の場で2者が共通の鍵を作れるようにする。安全なサイトは今も、この考えを使う。"]},
  "las220u14": {"now":["Old files from a decade ago won't open on your new computer.","Formats and devices change faster than we expect. Digital preservation still needs planning."],"nowj":["10年前の古いファイルが、新しいパソコンで開けない。","形式や機器は予想より速く変わる。デジタルの保存は今も、計画が必要だ。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las220', '2027-04', {
  "las220u1": {"4":["On a Tuesday, a friend texts you \"Today is Tuesday.\" You already knew. How much information does the message carry?","None",["A lot, because it is certain","Exactly one byte","It depends on its meaning"],"If you already knew it, the message rules out nothing new. Your uncertainty does not shrink, so in Shannon’s sense it carries no information, however true or important it is."]},
  "las220u2": {"1":["An email from Tokyo opens on another computer as rows of strange symbols. Why did East Asian text often become mojibake?","Different computers used different, incompatible agreements for characters",["Computers cannot store more than 26 letters","Asian characters use no numbers","Screens were far too small to show the many strokes of each character clearly"],"Each system was its own agreement about which number meant which character. Text saved under one agreement and read under another came out as the wrong characters. The problem was incompatible agreements, not the power of the computers."]},
  "las220u3": {"0":["A telegraph operator sends English messages all day long. Why did E get the shortest code in Morse code?","It is the most common letter in English",["It is the first vowel","It was Morse's favorite letter","It is the easiest letter to write"],"Common letters appear many times in every message, so giving them the shortest codes saves the most time overall. E is the most common letter in English, so it got a single dot."],"1":["Mina zips a contract file and saves a photo as a JPEG. What is the difference between lossless and lossy compression?","Lossless gives back exactly the original; lossy throws away details people notice least",["Lossless is always smaller","Lossy is used only for text","There is no difference at all; both kinds give back exactly the same file in the end, bit for bit"],"Lossless methods only rewrite the data more compactly, so every bit can be rebuilt. Lossy methods drop details people barely notice, which saves much more space but cannot be undone."],"2":["A 30 MB photo shrinks to 3 MB but looks the same to you. Why can a photo be compressed to a tenth of its size?","Real images have patterns and details our eyes barely notice",["Photos are mostly empty space with almost nothing in them at all","Computers ignore colors","The camera takes a smaller photo first"],"Neighboring pixels are often alike, and our eyes miss very fine changes. Compression stores the patterns and drops what we would not see anyway."],"4":["A song on your phone is an MP3, yet you hear no difference. What does MP3 remove from music?","Sounds that are masked by louder ones",["All high notes","Every second beat","The quietest song in an album"],"A loud sound hides a quieter one at a similar pitch, so we would not hear the quiet one anyway. MP3 drops these masked sounds, and the file shrinks with little audible change."]}
}, {
  "las220u1": {"4":["火曜日に、友だちが「今日は火曜日」と送ってくる。あなたはもう知っていた。このメッセージはどれだけの情報を運ぶ？","ゼロ",["確かなので、たくさん","ちょうど1バイト","意味によって変わる"],"すでに知っていたことなら、新しく消える候補はない。不確かさが減らないので、どんなに正しく大事でも、シャノンの意味では情報は0。"]},
  "las220u2": {"1":["東京からのメールが、別のコンピュータで意味のない記号の列として開く。東アジアの文字がよく文字化けしたのはなぜ？","コンピューターごとに、文字についての取り決めがちがい、合わなかったから",["コンピューターは26文字までしかしまえないから","アジアの文字には数がないから","画面が小さすぎて、漢字やハングルの細かい線をうまく表すことができなかったから"],"それぞれの方式が、どの数がどの文字かの「とりきめ」だった。あるとりきめで保存し、別のとりきめで読むと、ちがう文字になる。問題はとりきめが合わないことで、コンピューターの力ではない。"]},
  "las220u3": {"0":["電信係が一日中、英語のメッセージを送る。モールス信号でEがいちばん短い符号になったのはなぜ？","英語でいちばんよく使う文字だから",["最初の母音だから","モールスの好きな文字だったから","いちばん書きやすい文字だから"],"よく出る文字はどのメッセージにも何度も出るので、それにいちばん短い符号をあたえると、全体でいちばん時間がへる。E は英語でいちばん多い文字なので、点1つになった。"],"1":["ミナは契約書のファイルをzipにし、写真をJPEGで保存する。可逆圧縮と非可逆圧縮のちがいは？","可逆はもとどおりにもどる。非可逆は人がいちばん気づきにくい細部を捨てる",["可逆はいつも小さい","非可逆は文章だけに使う","ちがいはまったくなく、どちらもいつも同じように、もとのファイルにきちんともどる"],"可逆の方法はデータをつめて書きなおすだけなので、すべてのビットをもどせる。非可逆の方法は人がほとんど気づかない細部をすてるので、ずっと小さくなるが、もとにはもどせない。"],"2":["30MBの写真が3MBになっても、見た目は同じに見える。写真を10分の1の大きさに圧縮できるのはなぜ？","本物の画像にはパターンと、目がほとんど気づかない細部があるから",["写真はほとんどが空っぽで、中身はほんの少ししか入っていないものだから","コンピューターは色を無視するから","カメラが先に小さい写真をとるから"],"となりあう画素はにていることが多く、目はとても細かい変化に気づかない。圧縮はパターンをたくわえ、どうせ見えないものをすてる。"],"4":["スマホの曲はMP3なのに、ちがいが聞こえない。MP3は音楽から何を取りのぞく？","もっと大きな音に隠れて聞こえない音",["高い音すべて","1拍おきの音","アルバムでいちばん静かな曲"],"大きな音は、近い高さの小さな音をかくすので、小さな音はもともと聞こえない。MP3 はこのかくれた音をすてるので、聞いたかんじはほとんど変わらずにファイルが小さくなる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las220', '2027-04', {"las220u4":{"x":{"0":["In the late 1940s, a computer ran long calculations over the weekend. When it detected an error, it simply stopped, and all the work was lost. What kind of improvement does this situation call for?","Extra check bits that let the machine find where the error is and fix it",["A louder alarm, so the operator can come in on Sunday and start the whole calculation again from the very beginning","Faster machines, so errors happen less often","Shorter calculations only"],"This was Richard Hamming's problem at Bell Labs. He asked why a machine that can detect an error cannot locate and correct it, and in 1950 he published Hamming codes."]}},"las220u10":{"x":{"0":["Ariane 5 reused software from Ariane 4. One function had no purpose after lift-off but was kept running for a while because Ariane 4 had needed it. On the faster Ariane 5, a number in that function overflowed and the rocket was lost. What lesson does this teach about reusing code?","Check old code's assumptions against the new system, and remove what is no longer needed",["Old code that has worked many times before is safe to reuse in any new machine without any checks at all","Never reuse any code at all","Write all new software on launch day"],"The 1996 Inquiry Board noted that the failing alignment function was not needed after lift-off. Reused code carries hidden assumptions, here the lower speeds of Ariane 4."]}},"las220u13":{"4":["Researchers at Britain's intelligence agency found public-key ideas in the early 1970s but kept them secret until 1997. Diffie and Hellman found them independently and published in 1976. Why are Diffie and Hellman usually credited?","Their published work could be read, checked and built on by others",["The British researchers' ideas were later shown to be completely wrong and could not work in practice at all","Diffie and Hellman found the idea first","Secret work is always worse than published work"],"James Ellis, Clifford Cocks and Malcolm Williamson at GCHQ got there first, but science moves through what others can read. Publication let the idea spread into every browser padlock."]}}, {"las220u4":{"x":{"0":["1940年代の終わり、計算機が週末に長い計算をしていた。誤りを見つけると止まるだけで、仕事はすべて失われた。この状況から、どんな改良が求められる？","誤りの場所を見つけて直せるように、確かめのビットを足す",["大きな音の警報をつけて、係の人が日曜日に来て、計算を最初から全部やり直せるようにする","もっと速い機械にして、誤りが起きにくくする","短い計算だけをする"],"ベル研究所のリチャード・ハミングの問題だった。誤りを見つけられるなら、なぜ場所を見つけて直せないのかと考え、1950年にハミング符号を発表した。"]}},"las220u10":{"x":{"0":["アリアン5は、アリアン4のソフトを使い回した。ある機能は打ち上げのあとは役目がないのに、アリアン4で必要だったのでしばらく動かしたままだった。速いアリアン5で、その機能の数があふれ、ロケットは失われた。コードの使い回しについて、何が学べる？","古いコードの前提を新しいシステムと照らし合わせ、もう要らないものははずす",["何度もうまく動いた古いコードなら、どんな新しい機械でも、何も確かめずに使い回してよい","コードは決して使い回さない","新しいソフトは打ち上げの日に全部書く"],"1996年の調査委員会は、こわれた位置合わせの機能が打ち上げのあとは不要だったと書いた。使い回したコードは、かくれた前提（ここではアリアン4のおそい速度）をもちこむ。"]}},"las220u13":{"4":["イギリスの情報機関の研究者は1970年代はじめに公開鍵の考えを見つけたが、1997年まで秘密にした。ディフィーとヘルマンは別に見つけ、1976年に発表した。ふつうディフィーとヘルマンの名がのるのはなぜ？","発表したので、ほかの人が読み、確かめ、その上に積み上げられたから",["イギリスの研究者の考えは、あとでまったくのまちがいで、実際にはまったく使えないとわかったから","ディフィーとヘルマンが先に見つけたから","秘密の研究は、いつも発表された研究より質が低いから"],"GCHQ のエリス、コックス、ウィリアムソンが先だったが、科学はほかの人が読めるものを通して進む。発表したことで、考えはブラウザのかぎのマークにまで広がった。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las220', '2027-04', {
  "las220u14": {"x":{"0":["In 1965 Gordon Moore saw that the number of parts on a chip kept doubling, and he used this to look ten years ahead. Why does doubling lead to such large numbers?","Each step adds as much as everything that came before it",["Each step adds the same fixed amount as the step before it","Each step adds a little less, until the growth stops","Each step adds a random amount, which is usually large"],"Doubling every year for ten years gives about 1,000 times as many. Moore wrote that by 1975 there might be as many as 65,000 components on one chip. The trend later became known as Moore's law."]}}
}, {
  "las220u14": {"x":{"0":["1965年、ゴードン・ムーアは、チップの部品の数が倍になり続けていると気づき、それを使って10年先を予想した。倍になり続けると、とても大きな数になるのはなぜ？","1回ごとに、それまでの全部と同じだけの量がふえるから",["1回ごとに、前の回とちょうど同じ決まった量がふえるから","1回ごとにふえる量が少しずつへり、やがて止まるから","1回ごとにでたらめな量がふえ、それがたいてい大きいから"],"毎年2倍が10年続くと、約1000倍になる。ムーアは、1975年までに1枚のチップに6万5000もの部品がのるかもしれないと書いた。この流れはのちにムーアの法則とよばれた。"]}}
});
