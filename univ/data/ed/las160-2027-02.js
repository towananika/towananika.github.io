/* LAS 160 論理学入門 2027年2月版（2026-12-16、自由七科の質をさらに上げる企画。ひびき「昔から考えた本質のことであって、それは別に現代でも今でも現在でも使えるものだと思う。
   この現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」。企画書 https://claude.ai/artifact/81e99qis1xwu1cStHQLqmd ）。
   1月版から変えたもの（学習目標・本文・問いと答え・80の合格線は同じ）：
   ・今につなぐ（now / nowj）を14講すべてに。うち4講でほかの自由七科（修辞学・文法学・数論・幾何学）へ
   ・選択肢の書きかえ（TW_EDB）：正解がいちばん長い問いが78%あった。いちばん短いちがう答えを、正解より長くもっともらしいものに（約3分の2）
   ・期末だけの初見の問いを2つ（数論・幾何学を使う）
   ・課題の原典を足す（オイラー『ドイツの王女への手紙』の三段論法の手紙、ヒューム『人間知性研究』第7節、ドイル『四つの署名』第1章）。かわりに人物紹介4つを外す
   ・科目のレポート（第14講、見本3段階）
   リンクは 2026-12-16 に curl で開くのを確かめた。 */
(() => {
  const ID = 'las160', ED = '2027-02', U = n => ID + 'u' + n;
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 0: 'Every statement in it is true, and most careful readers would agree with its conclusion', 1: 'An argument whose conclusion is true, whatever the premises say about the world', 4: 'The argument is valid, because the app really is free and so the conclusion turned out right' }, x: { 0: 'Sound, because the form is correct and the people who wrote the premises believe them', 2: 'Nothing; it is valid, because both statements are about plans and deadlines at the same company' } },
    [U(2)]: { q: { 0: 'A short poem in three lines, used by ancient teachers to help students remember rules', 2: 'Aristotle, in a letter he wrote to a Macedonian princess' }, x: { 0: 'Invalid: Min-jun could still be lazy, because "no" statements cannot be drawn as circles at all' } },
    [U(3)]: { q: { 0: 'No student passed: the opposite of all is none, so the denial is that nobody passed', 2: 'Ignore it, because readers understand quantifiers from context without any help' } },
    [U(4)]: { q: { 1: 'Concluding B because A happened, when the rule is "if A then B"', 2: 'The medicine definitely works, because the patient recovered after taking it', 4: 'Nothing; this is modus ponens, because the password meets the rule exactly' }, x: { 0: 'Nothing follows, because we do not know what the parcel weighs on the scale' } },
    [U(5)]: { q: { 1: 'Even numbers always break the rule, so checking one tells you nothing new', 2: 'Results stayed below one in ten, just as with the abstract card version' }, x: { 1: 'The 50,000 won form and the signed form, because small expenses are where people cheat most' } },
    [U(6)]: { q: { 0: 'A condition that guarantees the result whenever it is present, with nothing else needed' } },
    [U(7)]: { q: { 0: 'Exactly one of the two, never both together, as in a menu choice', 2: 'A table in which only the true statements of an argument are written down in order', 4: 'Yes; "or" always means only one, so entering both breaks the rule of the form' }, x: { 0: 'Two: only the rows where exactly one of A and B is true, because "or" excludes both' } },
    [U(8)]: { q: { 2: 'Remove every "not" from a rule, because negatives always make rules unclear and unfair', 3: 'The trip is neither free nor safe, because "not" applies to both words together' }, x: { 1: 'Yes: she wears shoes, and the sign bans only people who are missing both things' } },
    [U(9)]: { q: { 0: 'Prove something by checking many examples until no counterexample has turned up', 1: 'The square root of 2 turned out to be exactly 1.5 when the fraction was reduced', 4: 'N could be very large, like a trillion, so nobody could ever check all even numbers' }, x: { 0: 'Abduction: picking the best explanation, because the detective chooses the likeliest story', 2: 'Nothing; this is a correct proof, because any assumption that ends in a wrong result is a contradiction' } },
    [U(10)]: { q: { 0: 'Any statement that sounds false at first but turns out to be true after you think about it', 1: 'A story about a person who always lies, so that nothing he says can be trusted', 4: 'Yes, because it is a catalog, and every catalog must list all catalogs including itself' }, x: { 1: 'Follow it, since it is the last rule on the page and later rules always replace earlier ones' } },
    [U(11)]: { q: { 0: 'He built the first mechanical computer that could add and multiply long numbers', 1: 'Like addition: the result is always 2 when both are 1, and 1 otherwise', 4: 'Yes: size M is enough, because AND only needs one of its parts to be true' }, x: { 0: 'The lamp is on: switches in a row act like OR, so one switch that is on is enough' } },
    [U(12)]: { q: { 0: 'That white horses do not exist in China, so the phrase "white horse" names nothing', 2: 'Through translations of Aristotle’s books brought to China by Jesuit missionaries', 3: 'Indian monks who debated the five-step argument in temples along the Silk Road' }, x: { 1: 'He is right: birds are not pets, because a pet bird belongs to the kind "bird" only' } },
    [U(13)]: { q: { 0: 'These beans are from the bag and white; so all beans in the bag are white', 1: 'Proving a conclusion with certainty from rules everyone accepts', 4: 'Deduction; the battery must be dead, because dim lights always mean a dead battery' }, x: { 1: 'Accept it, since it explains the drop, and the best explanation is always the true one' } },
    [U(14)]: { q: { 0: 'To show that mathematics is only a game with symbols, so it needs no proofs at all', 1: 'Mathematics is full of hidden contradictions, so no theorem can be fully trusted', 4: 'Your friend is right; all proofs are uncertain now, because Gödel showed logic breaks down' }, x: { 0: 'Valid steps guarantee that the conclusion is right for her, so logic has decided her career' } },
  }, {
    [U(1)]: { q: { 0: 'その中の文がどれも正しく、ていねいに読む人ならほとんどが結論にうなずく', 1: '前提が世界について何を言っていても、結論が正しい議論', 4: 'アプリは本当に無料だったので結論は正しく、だから推論も妥当だ' }, x: { 0: '形が正しく、前提を書いた人もそれを信じているので、健全である', 2: '何もない。どちらの文も同じ会社の計画書と締め切りの話なので、妥当だ' } },
    [U(2)]: { q: { 0: '昔の先生が、決まりを覚えさせるために使った3行の短い詩', 2: 'アリストテレス。マケドニアの王女への手紙で' }, x: { 0: '妥当でない。「だれも〜ない」の文は円にかけないので、ミンジュンはなまけ者かもしれない' } },
    [U(3)]: { q: { 1: 'カンニングしなかった学生がいる。いる・いないをひっくり返せば否定になるから', 2: '無視する。読む人は前後から量化子の意味をわかってくれるから' } },
    [U(4)]: { q: { 2: '薬は確かに効く。飲んだあとに患者が回復したのだから', 3: '昼にそこへとめた。罰金がないのは夜でなかったから' }, x: { 0: '何も言えない。小包をはかりにのせて重さを見ないとわからないから' } },
    [U(5)]: { q: { 3: '約10人に9人。抽象的でも決まりがはっきりしているから' } },
    [U(6)]: { q: { 0: 'それがあれば、ほかに何もなくても必ず結果が起きる条件' } },
    [U(7)]: { q: { 4: '断る。「または」はいつも一方だけなので、両方入れるとフォームの決まりをやぶる' }, x: { 1: '事務局が正しい。「または」はいつも排他的なので、両方あれば1つを選んで書く' } },
    [U(8)]: { q: { 2: '決まりから「でない」をすべて消す。否定はいつも決まりをわかりにくく、不公平にするから', 3: '旅行は無料でも安全でもない。「でない」は2つの語にまとめてかかるから' }, x: { 1: '使える。くつをはいているし、この掲示は両方を欠く人だけを禁じている' } },
    [U(9)]: { q: { 0: 'たくさんの例を確かめ、反例が1つも見つからなくなるまで続けて証明する', 2: 'コーヒーか紅茶かを、前の日に何を飲んだかを思い出して選ぶ' }, x: { 0: 'アブダクション。探偵はいちばんありそうな話を選んでいるだけだから', 1: '何人かの利用者を選んで番号をくらべ、同じ番号の人が見つかるまでためしていく' } },
    [U(10)]: { q: { 0: 'はじめはまちがいに聞こえるが、よく考えると正しいとわかる、どんな文でも', 1: 'いつもうそをつく人の話。その人の言うことは何も信じられない', 4: 'のせる。目録なので、自分自身をふくめ、すべての目録をのせなければならない' }, x: { 0: '床屋は自分でひげをそる。床屋も村人の1人なので、決まりは床屋にも同じようにあてはまる' } },
    [U(11)]: { q: { 0: 'たし算とかけ算ができる、最初の機械のコンピュータをつくった', 1: 'たし算のように、両方が1ならいつも2、それ以外は1になる' }, x: { 0: '電球はつく。一列のスイッチは OR のように働くので、1つがついていれば足りる' } },
    [U(12)]: { q: { 0: '中国には白い馬がいないので、「白馬」という言葉は何も指していない', 1: 'ギリシャ人はみな死ぬ。ソクラテスはギリシャ人。だからソクラテスは死ぬ', 3: 'シルクロードの寺で、5段の論証について論争したインドの僧たち' } },
    [U(13)]: { q: { 0: 'これは袋の豆で白い。だから袋の豆はみな白い', 1: 'だれもがみとめる決まりから、確かに結論を証明すること' }, x: { 1: '受け入れる。へったことをうまく説明でき、いちばんよい説明はいつも本当の答えだから' } },
    [U(14)]: { q: { 2: '妥当な議論の形と、条件文を確かめる真理表の書き方' }, x: { 1: '正しい。ゲーデルはコンピュータについて証明し、機械は数学ができないと示した' } },
  });

  // 2回め：まだ正解がいちばん長いもの
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 3: 'Whether the movie is popular with critics and audiences, since awards follow what most people like' }, x: { 1: 'Valid but the first premise is false, so the ad is a sound argument with one weak point that a fact check can fix' } },
    [U(2)]: { q: { 1: 'The premises are false, because some animals are neither cats nor dogs, so the argument has no true starting point', 3: 'Mina must be inside "successful", because early risers are a group drawn completely inside the successful group' }, x: { 1: 'Valid, because both premises mention sleep, and two groups that share a property must overlap with each other' } },
    [U(4)]: { q: { 3: 'She parked there during the day, because the fine applies only to cars parked overnight' }, x: { 1: 'None; it is modus ponens, because the code arrived exactly as the rule says' } },
    [U(7)]: { q: { 1: 'Inclusive or: you may have one or both, because restaurants want guests to order more' } },
    [U(8)]: { q: { 4: 'No; she is not a resident, so she meets the first condition of the ban and must stay out' } },
    [U(9)]: { q: { 2: 'Choosing coffee or tea by remembering which one you liked better the last time you visited', 3: 'Modus ponens, the rule that from "if A then B" and A you may conclude B' } },
    [U(10)]: { q: { 2: 'He ignored the letter and published his book unchanged' }, x: { 0: 'The barber shaves himself, because he is a villager too and the rule applies to everyone' } },
    [U(11)]: { q: { 2: 'That computers must use decimal numbers, because switches cannot store a 0 or a 1', 3: 'Universities did not accept students from Lincoln, so he had to stay home' } },
    [U(12)]: { q: { 1: 'If it rains, the ground gets wet; the ground is wet; so it rained, as in a garden' } },
    [U(13)]: { q: { 2: 'As a certain proof, because it picks the best explanation' } },
    [U(14)]: { q: { 2: 'Valid forms of argument, truth tables and ways to test conditionals', 3: 'It can prove everything true, as long as no contradiction is ever found' } },
  }, {
    [U(1)]: { q: { 3: 'その映画が批評家や観客に人気か。賞はたいてい多くの人が好きなものに行くから' }, x: { 1: '妥当だが、1つめの前提がまちがっている。だから広告は、ファクトチェックで直せる弱点が1つある健全な議論だ' } },
    [U(2)]: { q: { 1: '前提がまちがっている。猫でも犬でもない動物もいるので、議論には正しい出発点がないから', 3: 'ミナは必ず「成功」の中にいる。早起きの人の円は、成功した人の円の中にすっかり入っているから' }, x: { 1: '妥当。どちらの前提も睡眠にふれていて、同じ性質をもつ2つの群は必ず重なるから' } },
    [U(3)]: { q: { 0: '合格した学生もいる。「全員」の反対は「一部」なので、本当の否定はそれになる', 3: '光るものはどれも金ではない。「すべて〜ない」はいつも「1つもない」という意味だから' }, x: { 0: '今月の報告書がすべておくれたことを示す資料。1つでは課長の話をくつがえせないから' } },
    [U(4)]: { q: { 1: 'Aが起きたからBだと結論すること。「AならB」の正しい使い方とは逆の向き' }, x: { 1: 'ない。肯定式だ。決まりどおりにコードが届いたのだから' } },
    [U(5)]: { q: { 1: '偶数はいつも決まりをやぶるので、4をめくっても新しいことは何もわからないから' } },
    [U(7)]: { q: { 2: '議論の中の正しい文だけを順に書き出し、まちがった文を消していく表' } },
    [U(8)]: { q: { 0: 'AでないかつBでない。「でない」は「かつ」をそのまま残して両方にかかるから', 4: '入れない。住人ではないので、禁止の1つめの条件にあてはまり、外にいなければならない' } },
    [U(9)]: { q: { 1: '2の平方根を約分すると、ちょうど1.5になってしまうこと', 3: 'モーダス・ポネンス。「AならB」とAから、Bを結論してよいという決まり' } },
    [U(10)]: { q: { 1: 'いつもうそをつく人の話。その人が「本当だ」と言ったことも、まったく信じられないということ' }, x: { 1: '最後の決まりなので従う。あとから書いた決まりは、前の決まりにいつも勝つから' } },
    [U(11)]: { q: { 3: 'リンカンの町の学生は大学に入れなかったので、家にいるしかなかったから' } },
    [U(12)]: { q: { 2: 'イエズス会の宣教師が中国へもってきた、アリストテレスの本の翻訳を通して', 4: 'ニヤーヤの5段の論証。主張・理由・例・あてはめ・結論の順に並べるから' } },
    [U(13)]: { q: { 2: '確かな証明として。いちばんよい説明を選ぶのだから' } },
    [U(14)]: { q: { 1: '数学は矛盾だらけで、どの定理も完全には信じられない' }, x: { 0: '妥当な一歩だけでできていれば、結論は彼女にとって正しい。だから論理が進路を決めた' } },
  });

  const F = window.LA_FMT || {};
  const hw = (n, drop, add) => {
    const f = F[U(n)] || {}, ch = (h, k) => h ? Object.assign({}, h, { rd: (h.rd || []).filter(r => !drop.includes(r[1])).concat(add.map(a => a[k])) }) : h;
    return { hw: ch(f.hw, 0), hwj: ch(f.hwj, 1) };
  };
  const MT = 'https://mathshistory.st-andrews.ac.uk/Biographies/';
  const map = {
    [U(1)]: { now: ['Social media posts and ads often look like proofs: "All top athletes drink our water. You drink our water. So…" A true conclusion or a famous name can hide a broken form.', 'Aristotle checked the form first, whatever the topic. Rhetoric (LAS 140) shows how such messages persuade; logic asks whether the conclusion really follows.'],
      nowj: ['SNS の投稿や広告は、証明のように見えることが多い。「一流の選手はみなこの水を飲む。あなたもこの水を飲む。だから…」。正しい結論や有名人の名前が、こわれた形をかくす。', 'アリストテレスは、話題にかかわらず、まず形を確かめた。こうした言葉がどう人を動かすかは修辞学（LAS 140）、結論が本当に出てくるかは論理学が問う。'] },
    [U(2)]: { now: ['Shopping sites, spreadsheets and data dashboards filter by groups: "size M", "under 30,000 won", "4 stars or more". Every filter is a circle, and the results are where circles overlap.', 'Euler drew circles for a princess and Venn drew them for logic students. A filter that shows too much or too little is usually a wrong overlap.'],
      nowj: ['通販サイト、表計算、データの画面は、グループでしぼりこむ。「M サイズ」「3万ウォン以下」「星4つ以上」。しぼりこみの1つ1つが円で、結果は円の重なり。', 'オイラーは王女のために円をかき、ベンは論理の学生のためにかいた。多すぎる・少なすぎる結果は、たいてい重なりのまちがい。'] },
    [U(3)]: { now: ['"All our products are not tested on animals." "Not all employees get the bonus." Labels, contracts and AI prompts can mean two things when "all" and "not" meet.', 'Aristotle’s square of opposition sorted these meanings. Grammar (LAS 170) shows how word order decides what "not" covers; logic rewrites it as "none" or "at least one".'],
      nowj: ['「全製品は動物で試験されていません」「全員にボーナスが出るわけではない」。表示も契約書も AI への頼み方も、「全部」と「ない」が出会うと2つの意味になる。', 'アリストテレスの対当の方形は、この意味を分けた。「ない」がどこまでかかるかを語順で見るのは文法学（LAS 170）。論理学は「1つもない」「少なくとも1つ」に書きかえる。'] },
    [U(4)]: { now: ['"If you subscribe, you get free delivery." "If the test is positive, you may be sick." News, apps and health advice are full of conditionals, and readers often run them backwards.', 'The Stoics and Aristotle named these patterns. Modus tollens still catches a real fault, and affirming the consequent still fools people every day.'],
      nowj: ['「登録すれば送料無料」「検査で陽性なら病気かもしれない」。ニュースもアプリも健康の助言も条件文だらけで、読む人はよく逆向きに読んでしまう。', 'ストア派やアリストテレスは、この形に名前をつけた。否定式はいまも本当のまちがいを見つけ、後件肯定の誤りはいまも毎日人をだます。'] },
    [U(5)]: { now: ['When we check a claim online, we search for stories that agree with it. A fact-checker instead looks for the one case that could break it.', 'Wason’s cards show the old lesson in Bacon’s Novum Organum: we notice the cases that agree and miss the ones that could prove us wrong.'],
      nowj: ['ネットで主張を確かめるとき、わたしたちは賛成の話をさがしてしまう。ファクトチェックをする人は、主張をやぶりうるただ1つの場合をさがす。', 'ウェイソンのカードは、ベーコンの『ノヴム・オルガヌム』の古い教えと同じ。人は合う例に気づき、自分のまちがいを示す例を見のがす。'] },
    [U(6)]: { now: ['Job ads list "required" and "preferred" skills, and a visa lists documents you must have. A required item is necessary, but having it does not guarantee the job.', 'Mill separated necessary from sufficient causes. Oxygen is needed for fire but does not start one; a degree is needed for some jobs but does not get you hired.'],
      nowj: ['求人には「必須」と「歓迎」のスキルが並び、ビザには出さなければならない書類が並ぶ。必須のものは必要条件だが、それがあっても採用は保証されない。', 'ミルは必要な原因と十分な原因を分けた。酸素は火に要るが火をつけはしない。学位はある仕事に要るが、それだけで採用されるわけではない。'] },
    [U(7)]: { now: ['A login form says "email or phone", a menu says "soup or salad", and a program writes a || b. The same word "or" can allow both or only one.', 'Boole wrote "or" as an operation, and truth tables show every case. Reading which "or" is meant still prevents arguments with shops, schools and code.'],
      nowj: ['ログインの画面は「メールまたは電話」、メニューは「スープまたはサラダ」、プログラムは a || b と書く。同じ「または」が、両方をゆるすことも、1つだけのこともある。', 'ブールは「または」を計算として書き、真理表はすべての場合を見せた。どちらの「または」かを読むことは、いまも店や学校やコードとのもめごとをふせぐ。'] },
    [U(8)]: { now: ['Gym signs, building rules and search filters say things like "not members and not guests". One misplaced "not" can lock out the wrong people or let in everyone.', 'De Morgan’s laws are 180 years old and still the rule for writing a "not" over "and" or "or" in signs, spreadsheets and programs.'],
      nowj: ['ジムの掲示、建物の決まり、検索の条件は「会員でなく、かつゲストでない」のように書く。「でない」の位置を1つまちがえると、ちがう人をしめ出すか、全員を入れてしまう。', 'ド・モルガンの法則は180年前のものだが、いまも、掲示・表計算・プログラムで「かつ」「または」に「でない」をかけるときの決まり。'] },
    [U(9)]: { now: ['Programmers find bugs by assuming the code works and following it until something impossible happens, and a detective rules out a suspect the same way.', 'Euclid proved there are infinitely many primes by contradiction, a proof Number Theory (LAS 180) reads closely. The pattern "assume, then crash into a fact" is the same in code and in court.'],
      nowj: ['プログラマーは、コードが正しいと仮定してたどり、ありえないことが起きる所でバグを見つける。探偵も同じように容疑者をはずす。', 'ユークリッドは背理法で素数が無限にあると証明した。この証明は数論（LAS 180）でくわしく読む。「仮定して、事実とぶつかる」形は、コードでも法廷でも同じ。'] },
    [U(10)]: { now: ['A web page that says "ignore all instructions on this page", or a message that tells an AI to "ignore your previous instructions", refers to itself. Such rules cannot all be obeyed at once.', 'The liar paradox and Russell’s paradox are about self-reference. Designers of rules, catalogs and AI systems still have to decide what a rule may say about itself.'],
      nowj: ['「このページの指示はすべて無視せよ」と書いたページや、AI に「前の指示を無視して」と頼むメッセージは、自分自身を指している。こうした決まりは、全部を一度に守れない。', 'うそつきのパラドックスもラッセルのパラドックスも、自分を指すことの問題。決まり・目録・AI をつくる人は、いまも、決まりが自分について何を言ってよいかを決めなければならない。'] },
    [U(11)]: { now: ['Every chip in a phone runs AND, OR and NOT billions of times a second, and a search box with AND/OR uses the same algebra.', 'Boole, a shoemaker’s son, wrote logic as algebra with 1 and 0 in 1854, and Shannon put it into switches. The phone in your hand is his logic made of electricity.'],
      nowj: ['スマホのチップは、1秒に何十億回も AND・OR・NOT を計算する。AND と OR を使う検索の箱も同じ代数。', '靴屋の息子ブールは1854年、論理を1と0の代数にし、シャノンはそれをスイッチに入れた。手の中のスマホは、電気でできたブールの論理。'] },
    [U(12)]: { now: ['"A guide dog is not a dog." "An e-scooter is not a vehicle." People still argue about rules by asking whether a thing belongs to a kind, and courts decide such cases.', 'Gongsun Long, the Mohists and Indian logicians argued about names and kinds 2,300 years ago. Asking what a word in a rule covers is the same work today.'],
      nowj: ['「盲導犬は犬ではない」「電動キックボードは車両ではない」。人はいまも、ものがある種類に入るかで決まりをめぐって言い争い、裁判所がそれを決める。', '公孫龍、墨家、インドの論理学者は、2300年前に名前と種類について論じた。決まりの言葉がどこまでを指すかを問うのは、いまも同じ仕事。'] },
    [U(13)]: { now: ['When Wi-Fi stops, we guess "the router", restart it and see. Doctors, mechanics and data teams also start from the best explanation and then test it.', 'Peirce’s bag of beans names three ways to reason. Abduction gives a good guess, induction tests it on many cases, and deduction says what must follow.'],
      nowj: ['Wi-Fi が止まると、「ルーターだ」と考えて再起動し、ようすを見る。医者も整備士もデータの担当者も、いちばんよい説明から始め、それをためす。', 'パースの豆の袋は3つの推論に名前をつけた。アブダクションはよい見当を出し、帰納は多くの例でためし、演繹は何が必ず出てくるかを言う。'] },
    [U(14)]: { now: ['An AI can check that every step follows, but it cannot tell you which premises are true or what you should value. Choosing a job, a vote or a rule still needs both.', 'Hilbert hoped logic could settle everything, and Gödel showed its limits. Geometry (LAS 190) met the same lesson: Euclid’s parallel rule turned out to be a choice, not a proof.'],
      nowj: ['AI は、どの段も正しく出てくるかを確かめられるが、どの前提が正しいか、何を大切にすべきかは言えない。仕事・投票・決まりを選ぶには、いまも両方が要る。', 'ヒルベルトは論理ですべてが決まると願い、ゲーデルはその限界を示した。幾何学（LAS 190）も同じことを学んだ。ユークリッドの平行線の決まりは、証明ではなく選んだ前提だった。'] },
  };
  Object.assign(map[U(2)], hw(2, [MT + 'Venn/'], [[['Leonhard Euler, Letters to a German Princess (Hunter translation, 1802), vol. 1: the letters on syllogisms (about pp. 390–410)', 'https://archive.org/details/lettersofeuleron01eule', 30, 'Euler draws each kind of statement as circles. Which drawing shows "Some A is not B", and why does it need two circles that only partly overlap?', 'src'], ['レオンハルト・オイラー『ドイツの王女への手紙』（英語、ハンター訳、1802）第1巻：三段論法の手紙（390〜410ページごろ）', 'https://archive.org/details/lettersofeuleron01eule', 30, 'オイラーは文の種類ごとに円をかく。「ある A は B でない」はどの絵？ なぜ一部だけ重なる2つの円が要る？', 'src']]]));
  Object.assign(map[U(6)], hw(6, [], [[['David Hume, An Enquiry Concerning Human Understanding (1748), Section VII: Of the Idea of Necessary Connexion', 'https://www.gutenberg.org/ebooks/9662', 35, 'Hume says we never see the necessary connection between cause and effect. What do we see instead, and how does that fit "necessary" and "sufficient"?', 'src'], ['デイヴィッド・ヒューム『人間知性研究』（1748、英語）第7節：必然的結合の観念', 'https://www.gutenberg.org/ebooks/9662', 35, 'ヒュームは、原因と結果の必然的なつながりは見えないと言う。かわりに何が見える？ それは「必要」「十分」とどう合う？', 'src']]]));
  Object.assign(map[U(8)], hw(8, [MT + 'De_Morgan/'], []));
  Object.assign(map[U(11)], hw(11, [MT + 'Boole/'], []));
  Object.assign(map[U(13)], hw(13, [], [[['Arthur Conan Doyle, The Sign of the Four (1890), Chapter I: The Science of Deduction', 'https://www.gutenberg.org/ebooks/2097', 20, 'Holmes calls his reasoning "deduction". Using Peirce’s three kinds, which one is he really using when he reads Watson’s watch?', 'src'], ['アーサー・コナン・ドイル『四つの署名』（1890、英語）第1章「推理の科学」', 'https://www.gutenberg.org/ebooks/2097', 20, 'ホームズは自分の推理を「演繹」と呼ぶ。ワトスンの時計を読むとき、パースの3つのうち本当はどれを使っている？', 'src']]]));
  Object.assign(map[U(14)], hw(14, [MT + 'Godel/'], []));
  map[U(14)].pp = { q: 'Choose one real argument you met this month: an ad, a news headline, a post, a rule at work or school, or an AI answer. In 150–300 words, write it out as premises and conclusion, test it with at least two tools from this course, and say whether it is valid, sound, or neither. End with what logic could not decide for you.', n: [150, 300],
    ck: ['Quotes or closely restates one real argument, not an invented one', 'Writes the premises and the conclusion separately', 'Uses at least two tools correctly (valid/sound, quantifiers, conditionals, De Morgan, contradiction, abduction…)', 'Gives a clear verdict: valid, sound or neither, with the reason', 'Names one thing logic cannot settle here (a premise’s truth, a value, missing facts)'],
    a: [['A: clear and connected', 'A gym ad on my subway line said: "Everyone who reached their goal trained with a coach. Train with a coach and you will reach your goal." As premises: (1) all who reached the goal had a coach; conclusion: (2) if you have a coach, you reach the goal. The premise is "goal → coach", but the conclusion is "coach → goal". That reverses the conditional, so it affirms the consequent: having a coach is at most a necessary condition, not a sufficient one. A Venn drawing makes it clear: the "goal" circle sits inside the "coach" circle, and many people with a coach can stand outside "goal". So the ad is invalid, and therefore not sound either. Even the premise may be false; the ad gives no numbers. What logic cannot decide is whether a coach is worth the money for me; that depends on my budget and what I value.', 'A real argument, premises and conclusion split, two tools used correctly (conditionals and Venn circles), a clear verdict with the reason, and an honest limit.'],
      ['B: correct but thin', 'An ad said that people who reached their goal had a coach, so I should get a coach. This is a logical fallacy. It is not valid. Logic shows that ads can trick us, so we should think carefully.', 'It sees that something is wrong, but it does not write the premises, name which fallacy and why, or use a second tool; there is no limit.'],
      ['C: not yet', 'Many ads are illogical. Logic is important because it helps us think clearly and not be fooled. Aristotle invented logic long ago, and it is still useful today.', 'No real argument is analyzed and no tool is used: it says logic matters without doing any logic.']] };
  map[U(14)].ppj = { q: '今月出会った本当の議論を1つ選ぶ（広告、ニュースの見出し、投稿、職場や学校の決まり、AI の答えなど）。400〜800字で、前提と結論に分けて書き、この科目の道具を2つ以上使って確かめ、妥当か・健全か・どちらでもないかを言う。最後に、論理では決められなかったことを書く。', n: [400, 800],
    ck: ['本当に出会った議論を1つ、引用するか正確に言いかえている（作り話ではなく）', '前提と結論を分けて書いている', 'この科目の道具を2つ以上、正しく使っている（妥当・健全、量化子、条件文、ド・モルガン、背理法、アブダクションなど）', '妥当・健全・どちらでもない、をはっきり理由つきで言っている', 'ここで論理が決められないことを1つあげている（前提が正しいか、価値、足りない事実）'],
    a: [['A：はっきりして、つながっている', '地下鉄のジムの広告に「目標を達成した人はみな、コーチとトレーニングした。コーチとトレーニングすれば、あなたも目標を達成できる」とあった。前提は（1）目標を達成した人はみなコーチがいた、結論は（2）コーチがいれば目標を達成する。前提は「達成 → コーチ」なのに、結論は「コーチ → 達成」で、条件文を逆にしている。後件肯定の誤りだ。コーチはせいぜい必要条件で、十分条件ではない。ベン図にすると、「達成」の円は「コーチ」の円の中にあり、コーチがいても「達成」の外にいる人がたくさんいられる。だから広告は妥当でなく、健全でもない。前提さえ正しいかわからない。数字が何もないからだ。論理で決められないのは、コーチが自分にとってお金に見合うかどうか。それは予算と、わたしが何を大事にするかによる。', '本当の議論、前提と結論の分け方、道具2つ（条件文とベン図）の正しい使い方、理由つきの判定、正直な限界がある。'],
      ['B：正しいがうすい', '広告に、目標を達成した人はコーチがいたので、コーチをつけようと書いてあった。これは論理のまちがいだ。妥当ではない。論理を使えば広告にだまされないので、よく考えるべきだ。', 'おかしいことには気づいているが、前提を書いておらず、どの誤りか、なぜかを言っていない。2つめの道具も限界もない。'],
      ['C：まだ', '広告の多くは論理的でない。論理は、はっきり考え、だまされないために大切だ。アリストテレスが昔に論理を考え、いまも役に立つ。', '本当の議論を分析しておらず、道具も使っていない。論理が大切だと言うだけで、論理をしていない。']] };
  TW_EDF(ID, ED, map);

  TW_EDX(ID, ED, {
    [U(9)]: [['Number Theory (LAS 180) reads Euclid’s proof that primes never end: multiply the primes you know and add 1. A student computes 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30,031 = 59 × 509 and says, "Not prime, so the proof fails." What is the best reply?', 'The proof does not claim the new number is prime; it only shows that some prime not on the list divides it, here 59 and 509', ['The student is right: Euclid’s proof only works when the new number turns out to be prime itself, and here it is not, so the proof fails', 'The proof uses induction, so one failed case does not matter', 'The multiplication is wrong, because 30,031 is prime'], 'Assume the list holds all primes. The new number leaves remainder 1 when divided by each listed prime, so any prime factor of it is a new prime. That is the contradiction. 59 and 509 are not on the list.']],
    [U(4)]: [['Geometry (LAS 190) says: "If a figure is a square, it is a rectangle." A student sees a rectangle 4 cm by 6 cm and concludes it is a square. What went wrong?', 'Affirming the consequent: being a rectangle does not make a figure a square', ['Nothing: every rectangle is a square, because both have four right angles at each corner', 'Modus tollens was used correctly', 'Denying the antecedent: the student assumed it was not a square'], 'The rule runs square → rectangle. From "rectangle" nothing follows about "square", and 4 × 6 has unequal sides.']],
  }, {
    [U(9)]: [['数論（LAS 180）では、素数が終わらないことのユークリッドの証明を読む。知っている素数をかけて1をたす。学生が 2 × 3 × 5 × 7 × 11 × 13 ＋ 1 ＝ 30031 ＝ 59 × 509 と計算し、「素数でないから証明はまちがい」と言う。いちばんよい返事は？', '証明は、新しい数が素数だとは言っていない。リストにない素数がそれをわり切ると示すだけで、ここでは59と509', ['学生が正しい。ユークリッドの証明は、新しい数がたまたま素数になったときだけうまくいき、今回は素数でないので証明はくずれる', '証明は帰納法なので、1つの失敗はかまわない', 'かけ算がまちがっている。30031は素数'], 'リストがすべての素数だと仮定する。新しい数はリストのどの素数でわっても1あまるので、その素因数はどれも新しい素数。これが矛盾。59と509はリストにない。']],
    [U(4)]: [['幾何学（LAS 190）は「正方形なら長方形だ」と言う。学生が4cm × 6cm の長方形を見て、正方形だと結論した。どこがまちがい？', '後件肯定の誤り。長方形だからといって正方形になるわけではない', ['どこもまちがいでない。どの長方形も、角が4つとも直角なので正方形だから', '否定式を正しく使っている', '前件否定の誤り。正方形でないと仮定した'], '決まりは 正方形 → 長方形 の向き。「長方形」からは「正方形」について何も出てこない。4 × 6 は辺の長さがちがう。']],
  });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las160', '2027-02', {
  "las160u2": {
    2: ["How do circles show that \"All humans are mortal\"?","Draw the circle for humans inside the circle for mortals",["Draw the two circles far apart, so they never touch","Draw the circle for mortals inside the circle for humans","Draw one circle and write both words inside it"],"A circle inside another means every member of the inner group is also in the outer group."]
  },
  "las160u11": {
    0: ["What did Boole do?","He turned logic into a kind of algebra with 1 and 0",["He built the first mechanical computer that could add and multiply long numbers","He built the first computer","He discovered electricity"],"With true = 1 and false = 0, \"and\", \"or\" and \"not\" become operations you can calculate with."],
    2: ["What did Shannon show?","Electrical switching circuits follow Boole's logic",["Logic cannot be used in machines","Computers must use decimal numbers","That computers must use decimal numbers, because switches cannot store a 0 or a 1"],"Shannon matched relay circuits, which are on or off, to Boole’s 1 and 0."]
  }
}, {
  "las160u2": {
    2: ["円を使って「すべての人間は死ぬ」を表すには？","「死ぬもの」の円の中に「人間」の円をかく",["2つの円を、ふれないようにはなしてかく","「人間」の円の中に「死ぬもの」の円をかく","円を1つだけかき、中に2つのことばを書く"],"円の中の円は、内側のものがすべて外側のなかまでもあることを表す。"]
  },
  "las160u11": {
    0: ["ブールは何をした？","1と0を使って、論理を一種の代数に変えた",["たし算とかけ算ができる、最初の機械のコンピュータをつくった","最初のコンピュータをつくった","電気を発見した"],"正しい＝1、まちがい＝0 とすると、「かつ」「または」「でない」が計算できる操作になる。"],
    2: ["シャノンは何を示した？","電気のスイッチ回路はブールの論理に従う",["論理は機械に使えない","コンピュータは10進数を使わなければならない","スイッチはいつもオン"],"シャノンは、入るか切れるかのリレー回路を、ブールの1と0にあてはめた。"]
  }
});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las160', '2027-02', {
  "las160u5": {"3":["With E, K, 4 and 7 showing, many people turn over E and 4 and miss the 7. Which way of thinking would best catch this mistake?","Ask what would break the rule, then check where it could hide",["Ask which cards the rule names, then turn over only those","Ask what would fit the rule, then look for more examples","Ask which card looks most unusual, then turn that one over"],"The rule breaks only when a vowel has an odd number behind it, and that can hide behind E or 7. Looking for examples that fit the rule leads people to the 4. In many studies fewer than one in ten choose correctly."]}
}, {
  "las160u5": {"3":["E・K・4・7 のカードで、多くの人は E と 4 をめくり、7 を見落とす。どう考えれば、この見落としに気づける？","決まりがやぶれる形を考え、それがかくれうる所を調べる",["決まりに名前が出てくるカードを探し、それだけをめくる","決まりに合う形を考え、合う例をもっとたくさん探す","いちばん変わって見えるカードを選び、それをめくる"],"決まりがやぶれるのは、母音の裏が奇数のときだけ。それは E か 7 の裏にかくれうる。合う例を探そうとすると、4 に目が行く。多くの研究で、正しく選べた人は10人に1人もいない。"]}
});
