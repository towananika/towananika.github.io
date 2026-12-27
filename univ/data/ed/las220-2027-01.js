/* LAS 220 情報学入門 2027年1月版：各講に2問ずつ足して5問に（data/ed/edq.js）。2026-12-06 の事実の見直しで、第2講のユニコードの文字数を「約15万」から「15万を超える」に直した（いまの版で直した）。 */
TW_EDQ('las220', '2027-01', {
  las220u1: [['In Shannon’s sense, what is information?', 'The reduction of uncertainty', ['The meaning of a message', 'The length of a message in letters', 'The loudness of a signal']],
    ['How much information does a message carry if it only tells you what you already knew?', 'None', ['A lot, because it is certain', 'Exactly one byte', 'It depends on its meaning']]],
  las220u2: [['In binary, how much is each place worth compared with the one to its right?', 'Twice as much', ['Ten times as much', 'The same', 'Half as much']],
    ['Why was ASCII not enough for Japanese, Chinese or Korean?', 'Its 7 bits gave only 128 codes', ['It used only numbers', 'It was made for sound, not text', 'It needed special laser discs']]],
  las220u3: [['What is the central idea of compression?', 'Give short codes to common things and long codes to rare things', ['Give every symbol a code of the same length', 'Delete every second bit', 'Repeat each message three times']],
    ['What does MP3 remove from music?', 'Sounds that are masked by louder ones', ['All high notes', 'Every second beat', 'The quietest song in an album']]],
  las220u4: [['Why is repeating everything a poor way to protect data?', 'It makes the data about three times bigger', ['It cannot detect any error', 'It only works for pictures', 'It was forbidden by Bell Labs']],
    ['Why was the QR code invented in 1994?', 'To track car parts', ['To pay in shops', 'To send photos from spacecraft', 'To store passwords']]],
  las220u5: [['For a billion names, about how many steps does binary search need?', 'About 30', ['About 20', 'About a million', 'About a billion']],
    ['How does the number of steps in binary search grow as the list grows?', 'With the logarithm of the list size', ['In proportion to the list size', 'With the square of the list size', 'It does not change at all']]],
  las220u6: [['How does bubble sort work?', 'It walks through the list again and again, swapping neighbors in the wrong order', ['It splits the list in half and merges the halves', 'It picks a random order until one is sorted', 'It asks yes-or-no questions about each item']],
    ['For a million items, about how much faster is merge sort than bubble sort?', 'About 50,000 times', ['About twice', 'About 20 times', 'There is no difference']]],
  las220u7: [['Why did Dijkstra say working without paper helped him?', 'It forced him to keep the method simple', ['It let him draw a bigger map', 'It saved money for the café', 'It let him use a computer instead']],
    ['What does A* search add to the shortest-path idea?', 'It prefers roads heading toward the goal', ['It checks every possible route', 'It ignores the lengths of roads', 'It always takes the longest road first']]],
  las220u8: [['How many different round trips are there for 5 cities?', '12', ['5', '120', 'About 180,000']],
    ['What is a heuristic?', 'A rule of thumb that finds a very good answer quickly', ['A proof that no fast method exists', 'A method that always finds the perfect answer', 'A prize for solving P versus NP']]],
  las220u9: [['When did Turing prove the halting problem cannot be solved?', 'In 1936, before electronic computers existed', ['In 1969, when the ARPANET began', 'In 1996, after Ariane 5', 'In 2000, for a prize']],
    ['What is a Turing machine?', 'A simple imagined machine that reads and writes symbols on a tape', ['The first electronic computer in Britain', 'A machine that breaks secret codes', 'A program that finds all bugs']]],
  las220u10: [['What are most real software bugs?', 'Mistakes in reasoning', ['Insects inside machines', 'Broken screens', 'Viruses from the internet']],
    ['Which lesson does the Ariane 5 failure teach?', 'Do not assume old code fits a new situation', ['Always reuse old code without checking', 'Backups should run exactly the same code', 'Rockets should not use computers']]],
  las220u11: [['How did old telephone networks carry a call?', 'They reserved a whole line between two people for the whole call', ['They cut the call into addressed packets', 'They sent letters by post', 'They used radio only']],
    ['What did the ARPANET switch to on 1 January 1983?', 'TCP/IP', ['Morse code', 'ASCII', 'Unicode']]],
  las220u12: [['What is the purpose of adding a random salt before hashing?', 'Two people with the same password get different hashes', ['It makes the password shorter', 'It lets the site read your password', 'It replaces two-step verification']],
    ['Why did forcing people to change passwords every few months backfire?', 'People used predictable tricks, such as changing a final number', ['People forgot their user names', 'Hashes stopped working', 'Websites became slower']]],
  las220u13: [['In the paint picture, what is sent openly?', 'The shared starting color and each person’s mixture', ['Each person’s private color', 'The final color', 'Nothing at all']],
    ['What did researchers at Britain’s GCHQ do in the early 1970s?', 'They found similar ideas but kept them secret until 1997', ['They invented the QR code', 'They built the ARPANET', 'They broke the Diffie-Hellman method']]],
  las220u14: [['Why did the 1986 Domesday Project become hard to read?', 'Its special hardware became rare and the format nearly unreadable', ['The discs were stolen', 'The data was written in Latin', 'The BBC deleted it on purpose']],
    ['What did Vint Cerf warn about in 2015?', 'A possible digital dark age, when files become unreadable', ['The end of Moore’s law', 'A coming shortage of passwords', 'The first computer virus']]]
}, {
  las220u1: [['シャノンの意味での情報とは何ですか。', '不確かさが減ること', ['メッセージの意味', 'メッセージの文字数', '信号の大きさ']],
    ['すでに知っていることだけを伝えるメッセージは、どれだけの情報を運びますか。', 'ゼロ', ['確かなので、たくさん', 'ちょうど1バイト', '意味によって変わる']]],
  las220u2: [['2進法では、各位は右どなりの位の何倍の重みですか。', '2倍', ['10倍', '同じ', '半分']],
    ['ASCIIが日本語・中国語・韓国語に足りなかったのはなぜですか。', '7ビットで128の番号しかなかったから', ['数字しか使わなかったから', '文字ではなく音のための決まりだったから', '特別なレーザーディスクが必要だったから']]],
  las220u3: [['圧縮のいちばんの考え方は何ですか。', 'よく出るものに短い符号、まれなものに長い符号をあてる', ['どの記号にも同じ長さの符号をあてる', '1つおきにビットを消す', 'メッセージを3回くり返す']],
    ['MP3は音楽から何を取りのぞきますか。', 'もっと大きな音に隠れて聞こえない音', ['高い音すべて', '1拍おきの音', 'アルバムでいちばん静かな曲']]],
  las220u4: [['すべてをくり返すことが、データを守る方法としてよくないのはなぜですか。', 'データが約3倍に大きくなるから', ['まちがいをまったく見つけられないから', '絵にしか使えないから', 'ベル研究所が禁じたから']],
    ['QRコードは1994年、何のために生まれましたか。', '自動車の部品を追跡するため', ['店で支払うため', '宇宙船から写真を送るため', 'パスワードをしまうため']]],
  las220u5: [['10億人の名前なら、2分探索は約何歩かかりますか。', '約30歩', ['約20歩', '約100万歩', '約10億歩']],
    ['リストが大きくなると、2分探索の歩数はどう増えますか。', 'リストの大きさの対数にそって増える', ['リストの大きさに比例して増える', 'リストの大きさの2乗で増える', 'まったく変わらない']]],
  las220u6: [['バブルソートはどう動きますか。', 'リストを何度も通り、順番がちがうとなり同士を入れかえる', ['リストを半分に分け、半分同士をまとめる', 'そろうまでばらばらに並べ直す', '1つずつ、はい・いいえで質問する']],
    ['100万個のとき、マージソートはバブルソートの約何倍速いですか。', '約5万倍', ['約2倍', '約20倍', 'ちがいはない']]],
  las220u7: [['ダイクストラが「紙なしで考えたのがよかった」と言ったのはなぜですか。', 'やり方をかんたんに保つしかなかったから', ['大きな地図を描けたから', 'カフェ代が浮いたから', '代わりにコンピューターを使えたから']],
    ['A*探索は、最短経路の考え方に何を足しますか。', 'ゴールに向かう道を優先する', ['ありうる道をすべて調べる', '道の長さを無視する', 'いつも最も長い道から試す']]],
  las220u8: [['5都市をめぐる一周の道は、何通りありますか。', '12通り', ['5通り', '120通り', '約18万通り']],
    ['ヒューリスティックとは何ですか。', 'とてもよい答えを速く見つける経験則', ['速い方法がないことの証明', 'いつも完ぺきな答えを見つける方法', 'P対NPを解いた人への賞']]],
  las220u9: [['チューリングが停止問題は解けないと示したのはいつですか。', '電子計算機がまだない1936年', ['アーパネットが始まった1969年', 'アリアン5のあとの1996年', '賞金がかかった2000年']],
    ['チューリングマシンとは何ですか。', 'テープに記号を読み書きする、頭の中の単純な機械', ['イギリス最初の電子計算機', '暗号を破る機械', 'すべてのバグを見つけるプログラム']]],
  las220u10: [['実際のソフトウェアのバグの多くは何ですか。', '考え方のまちがい', ['機械の中の虫', '割れた画面', 'インターネットから来るウイルス']],
    ['アリアン5の失敗が教えることはどれですか。', '古いコードが新しい状況に合うと思いこまない', ['古いコードは確かめずに使い回す', '予備の計算機はまったく同じコードを動かす', 'ロケットにコンピューターを使わない']]],
  las220u11: [['昔の電話網は、通話をどう運びましたか。', '話している間ずっと、2人の間の線を1本まるごと押さえた', ['通話を宛先つきのパケットに切った', '手紙を郵便で送った', '無線だけを使った']],
    ['1983年1月1日、アーパネットは何に切りかえましたか。', 'TCP/IP', ['モールス符号', 'ASCII', 'ユニコード']]],
  las220u12: [['ハッシュの前にランダムなソルトを足すのは何のためですか。', '同じパスワードの2人でも、ちがうハッシュになる', ['パスワードを短くする', 'サイトがパスワードを読めるようにする', '2段階認証の代わりになる']],
    ['数か月ごとのパスワード変更を強いると、逆効果になったのはなぜですか。', '最後の数字を変えるなど、読まれやすい工夫をしたから', ['ユーザー名を忘れたから', 'ハッシュが動かなくなったから', 'サイトが遅くなったから']]],
  las220u13: [['絵の具のたとえで、おおっぴらに送るものは何ですか。', '共通の最初の色と、それぞれが混ぜた色', ['それぞれの秘密の色', '最後の色', '何も送らない']],
    ['イギリスのGCHQの研究者たちは、1970年代はじめに何をしましたか。', '似た考えを見つけていたが、1997年まで秘密にした', ['QRコードを発明した', 'アーパネットをつくった', 'ディフィー・ヘルマンの方法を破った']]],
  las220u14: [['1986年のドゥームズデイ・プロジェクトが読みにくくなったのはなぜですか。', '専用の機械が手に入りにくくなり、形式がほとんど読めなくなったから', ['ディスクが盗まれたから', 'データがラテン語だったから', 'BBCがわざと消したから']],
    ['2015年、ヴィント・サーフは何を警告しましたか。', 'ファイルが読めなくなる「デジタル暗黒時代」の可能性', ['ムーアの法則の終わり', 'パスワードの不足', '最初のコンピューターウイルス']]]
});

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('las220', '2027-01', {
  "las220u9": {
    0: ["What did Turing prove about the halting problem?","No program can always correctly decide whether any program will stop",["Every program eventually stops","Computers can solve every problem","Programs never freeze"],"Turing showed that the idea of a perfect halting checker leads to a contradiction. So no program, however clever or fast, can answer correctly for every program and every input."],
    3: ["A company wants a tool that checks any app and always says whether it will freeze. What does the halting problem say?","No tool can always decide this correctly for every program",["A faster computer would make such a tool always correct","Such a tool always works, as long as the app is short enough for a person to read","Such a tool is easy; it only needs to run the app once"],"Turing proved that no general checker can always decide whether any program halts; tools can only work for some cases."]
  },
  "las220u4": {
    4: ["Why was the QR code invented?","To track car parts",["To pay in shops","To send photos from spacecraft","To store passwords"],"Denso Wave, a parts maker in the Toyota group, needed a code that held more than a barcode and could be read fast on factory floors to track car parts. Phones and payments came much later."]
  },
  "las220u10": {
    0: ["What was found in the Harvard Mark II?","A moth trapped in a relay, taped into the logbook",["A missing wire","A virus program","A broken screen"],"Operators of the Harvard Mark II found a moth stuck in a relay on 9 September 1947 and taped it into the logbook as the \"first actual case of bug being found\". The joke worked because engineers already called faults bugs."]
  },
  "las220u11": {
    1: ["What was the first message sent on the ARPANET?","\"LO\", because the system crashed while typing \"LOGIN\"",["\"HELLO WORLD\"","\"TEST\"","A photo of the moon"],"At UCLA the operators began typing \"LOGIN\" for the Stanford computer, and after \"L\" and \"O\" the system crashed. So the first message ever sent on the ARPANET was \"LO\"."],
    2: ["What did Chon Kilnam and his colleagues build?","SDN, a network linking computers in Seoul and Gumi with internet protocols",["The first smartphone","The first search engine","A satellite"],"In 1982 Chon Kilnam’s team linked computers in Seoul and Gumi with internet protocols in a network called SDN. That made Korea one of the first places outside the United States with such a network."]
  },
  "las220u12": {
    1: ["What did NIST's guidelines change?","Favor length, check against leaked lists and stop forced regular changes",["Require changing passwords every week","Require at least five symbols","Ban all passwords"],"NIST found that complexity rules and forced changes made passwords predictable rather than strong. Length and screening against leaked lists do more, and a change is needed only when there is a sign of a breach."]
  },
  "las220u14": {
    4: ["What did Vint Cerf warn about?","A possible digital dark age, when files become unreadable",["The end of Moore’s law","A coming shortage of passwords","The first computer virus"],"Vint Cerf, a co-designer of TCP/IP, warned that formats, programs and services can vanish and leave our files unreadable. Future historians might find a gap, a \"digital dark age\", in our century."]
  }
}, {
  "las220u9": {
    0: ["チューリングは停止問題について何を証明した？","どんなプログラムが止まるかを、いつも正しく決められるプログラムはない",["どのプログラムもいつかは止まる","コンピューターはどんな問題も解ける","プログラムは決して固まらない"],"チューリングは、完ぺきな停止チェッカーという考えが矛盾に行きつくことを示した。だから、どんなにかしこく速いプログラムでも、すべてのプログラムと入力に正しく答えることはできない。"],
    3: ["ある会社が、どんなアプリでも止まってしまうかを必ず見ぬく道具をほしがる。停止問題から言えることは？","どんなプログラムにもいつも正しく判断できる道具は作れない",["コンピューターを速くすれば、いつも正しく判断できる","アプリが短ければ、読むだけでいつも判断できる","かんたんで、アプリを1回動かしてみれば、いつでも必ずわかる"],"チューリングは、どんなプログラムが止まるかをいつも正しく決める道具はないと証明した。うまくいくのは一部の場合だけ。"]
  },
  "las220u4": {
    4: ["QRコードは、何のために生まれましたか。","自動車の部品を追跡するため",["店で支払うため","宇宙船から写真を送るため","パスワードをしまうため"],"トヨタグループの部品会社デンソーウェーブは、バーコードより多くをのせられ、工場ですばやく読める符号がほしかった。車の部品を追うため。スマホや支払いはずっとあと。"]
  },
  "las220u10": {
    0: ["ハーバード・マークIIで見つかったものは？","リレーにはさまった蛾。記録帳にテープではられた",["なくなった電線","ウイルスのプログラム","こわれた画面"],"ハーバードの Mark II の係員は、1947年9月9日にリレーにはさまった蛾を見つけ、「本物の虫（バグ）が見つかった最初の例」として記録簿にテープではった。技術者がすでに故障をバグとよんでいたから、しゃれになった。"]
  },
  "las220u11": {
    1: ["ARPANETで送られた最初のメッセージは？","「LOGIN」と打っているうちにシステムがこわれたので「LO」",["「HELLO WORLD」","「TEST」","月の写真"],"UCLA の係員はスタンフォードのコンピューターに「LOGIN」と打ちはじめ、「L」と「O」のあとでシステムが止まった。だから ARPANET で最初に送られたメッセージは「LO」。"],
    2: ["1982年に韓国で、チョン・ギルナムたちがつくったものは？","インターネットの決まりで、ソウルと亀尾のコンピューターをつなぐ網SDN",["最初のスマートフォン","最初の検索エンジン","人工衛星"],"1982年、チョン・ギルナムのチームは、ソウルと亀尾のコンピューターをインターネットの決まりで結び、SDN というネットワークを作った。韓国は、アメリカの外でそうしたネットワークをもった最初の場所の一つになった。"]
  },
  "las220u12": {
    1: ["アメリカの機関 NIST のパスワードの指針は、昔のすすめから何を変えた？","長さを重んじ、流出一覧と照らし、定期的な変更の強制をやめた",["毎週パスワードを変えるよう求めた","記号を5つ以上求めた","パスワードをすべて禁じた"],"NIST は、文字の種類の決まりやむりな変更が、パスワードを強くするより予想しやすくしたと見た。長さと、もれたリストとのくらべのほうが役に立ち、変更は破られたしるしがあるときだけでよい。"]
  },
  "las220u14": {
    4: ["インターネットの父の1人ヴィント・サーフは、コンピューターの記録の未来について、何を警告しましたか。","ファイルが読めなくなる「デジタル暗黒時代」の可能性",["ムーアの法則の終わり","パスワードの不足","最初のコンピューターウイルス"],"TCP/IP を設計した一人ヴィントン・サーフは、形式・プログラム・サービスが消え、ファイルが読めなくなりうるとけいこくした。未来の歴史家は、わたしたちの世紀に「デジタルの暗黒時代」という空白を見つけるかもしれない。"]
  }
});
