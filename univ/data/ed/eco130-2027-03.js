/* ECO 130 デジタル通貨論入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の4つめ。BIO 110・SOC 110・ANT 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題（1月版の中身）と講の課題・期末30（2月版の中身）を1つの版で入れる。
   12月版から変えるもの（学習目標・合格線・本文（物語）は同じ。目標は「説明する・くらべる」のままで、物差しの目標は100%なので言いかえない）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」を問う問い、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lbt1・lbt14 は3つ）＝30（x / xj。練習には出ない）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Jevons『経済学』1878・Adam Smith『国富論』1776・Nakamoto の論文 2008 と発表のメール・Bitcoin Wiki・
     米国エネルギー情報局 2024・pizza のフォーラムの投稿 2010・Hume「貨幣について」1752・FTX の Ray の議会証言 2022・Bagehot『ロンバード街』1873・
     Mackay『狂気とバブル』1841 のチューリップ・Meiklejohn ら 2013・IMF 2025・国際決済銀行 2022・Grayscale 対 SEC の判決 2023・
     米連邦準備制度の「ステーブルコインの安定」2022・Shor 1995・NIST 2024）と
     📘 教科書（OpenStax の Principles of Macroeconomics 3e・Principles of Microeconomics 3e・Principles of Finance（CC BY）、
     Introduction to Computer Science（CC BY-NC-SA）。節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     この科目は危険を説明する。買う・売るをすすめない（本文と同じ）。
     URL は 2026-12-12 に開いて題を確かめた。分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、
     章末の問いは15分）。原典と教科書は英語。 */
(() => {
  const ID = 'eco130', ED = '2027-03', PM = 10;
  const BK = {
    mac: ['Principles of Macroeconomics 3e', '『Principles of Macroeconomics 3e』', 'principles-macroeconomics-3e'],
    mic: ['Principles of Microeconomics 3e', '『Principles of Microeconomics 3e』', 'principles-microeconomics-3e'],
    fin: ['Principles of Finance', '『Principles of Finance』', 'principles-finance'],
    cs: ['Introduction to Computer Science', '『Introduction to Computer Science』', 'introduction-computer-science']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'critical-thinking-questions': 'Critical Thinking Questions', 'review-questions': 'Review Questions', 'self-check-questions': 'Self-Check Questions',
    'conceptual-questions': 'Conceptual Questions', 'thought-provokers': 'Thought Provokers', 'practice-exercises': 'Practice Exercises', 'problems': 'Problems' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const WIKI = p => 'https://en.bitcoin.it/wiki/' + p;
  const WP = 'https://bitcoin.org/bitcoin.pdf';
  const CT = 'critical-thinking-questions', RV = 'review-questions';
  const D = {
    lbt1: {
      w: ['If money were only a file, it could be copied and spent twice, in one shop and then in another.',
        'A bank kept the official record and refused a second payment from money that was already gone.',
        'Earlier digital cash still needed a central company, so Bitcoin asked how strangers could agree without anyone in charge.'],
      wj: ['お金がただのファイルなら、コピーして、ある店で使い、また別の店で使えてしまう。',
        '銀行が公式の記録をつけ、もうなくなったお金からの2回目の支払いをことわった。',
        'それまでのデジタルの現金は中心の会社がまだ必要だったので、ビットコインは責任者なしに知らない人どうしが合意する方法を問うた。'],
      q: [['Why could DigiCash not solve the problem Bitcoin later tried to solve?', 'It still depended on one central company, and when that company failed, the money failed too', ['Its math was too simple to protect privacy', 'It was banned before anyone could use it', 'It only worked for photos, not money'], 'Chaum’s system protected privacy but kept a middleman; Bitcoin aimed to remove the middleman.'],
        ['Two game players trade rare digital items. The game company keeps the only record of who owns each item. What problem does the company solve, and what risk does it create?', 'It stops the same item from being given twice, but players must trust the company, and if it shuts down the records may be lost', ['It makes items impossible to copy forever with no risk', 'It removes the need for any record', 'It lets players print new items freely'], 'A trusted middleman prevents double spending but becomes a single point of trust and failure.']],
      qj: [['ビットコインがのちに解こうとした問題を、デジキャッシュが解けなかったのはなぜ？', 'まだひとつの中心の会社にたよっていて、その会社がつぶれるとお金もだめになったから', ['数学が単純すぎてプライバシーを守れなかったから', 'だれも使う前に禁止されたから', '写真にしか使えず、お金には使えなかったから'], 'チャウムのしくみはプライバシーを守ったが仲介役を残した。ビットコインは仲介役をなくそうとした。'],
        ['ゲームのプレイヤー2人が、めずらしいデジタルのアイテムを交換します。だれが何をもつかの記録は、ゲーム会社だけがもっています。会社が解いている問題と、生まれる危険は？', '同じアイテムを2回わたすことを防ぐが、プレイヤーは会社を信じるしかなく、会社が閉じると記録が失われるかもしれない', ['アイテムを永遠にコピーできなくし、危険はない', '記録がまったくいらなくなる', 'プレイヤーが新しいアイテムを自由に作れる'], '信頼できる仲介役は二重払いを防ぐが、信頼と故障がそこに集まる。']],
      x: [['A school club keeps its money as points in a shared spreadsheet that any member can edit. What problem from this lecture might appear?', 'Someone could change the record and spend the same points twice, because nobody checks each change', ['Points could never be spent', 'The spreadsheet would print banknotes', 'There is no possible problem'], 'Without a trusted record keeper or shared rules, double spending becomes easy.'],
        ['Why is copying good for photos but bad for money?', 'Sharing a photo leaves both people with it, which is fine, but money must leave the payer when it is spent', ['Photos are more valuable than money', 'Money files are larger than photos', 'Banks do not allow photos'], 'Money works only if spending it means you no longer have it.'],
        ['A startup says its new payment app needs "no bank and no company at all", yet all records sit on its own server. What should you notice?', 'The startup itself is the middleman, because it keeps the only record', ['The records are safe because they are digital', 'Nobody keeps any record', 'The app solves double spending without trust'], 'Whoever holds the only record is the trusted party, whatever the advertising says.']],
      xj: [['学校のクラブが、だれでも編集できる共有の表計算シートに、お金をポイントとして記録しています。この講のどんな問題が起きうる？', 'だれも変更を確かめないので、だれかが記録を変えて、同じポイントを2回使えてしまう', ['ポイントが決して使えない', '表計算シートがお札を刷る', '問題はまったく起きない'], '信頼できる記録係も共有の決まりもないと、二重払いがかんたんになる。'],
        ['コピーが写真にはよくて、お金には悪いのはなぜ？', '写真は分けても2人とももてるのでよいが、お金は使えば払った人の手からはなれなければならない', ['写真のほうがお金より価値があるから', 'お金のファイルは写真より大きいから', '銀行が写真をゆるさないから'], 'お金は、使えば自分の手もとからなくなるときにだけ働く。'],
        ['あるスタートアップが、新しい支払いアプリは「銀行も会社もまったくいらない」と言います。でも記録はすべて自社のサーバーにあります。何に気づくべき？', 'その会社自身が仲介役である。ただひとつの記録をもっているから', ['デジタルなので記録は安全だ', 'だれも記録をもたない', 'アプリは信頼なしに二重払いを解いた'], '宣伝が何と言っても、ただひとつの記録をもつ者が、信頼される側である。']],
      f: { tr: 'Think of one payment you made this week by card or app. Write three sentences: who kept the record of it, what stopped you from spending the same money twice, and what would happen if that record keeper disappeared.',
        trj: '今週カードやアプリで払った支払いを1つ思い出す。3文書く：だれがその記録をつけたか、同じお金を2回使うのを何が止めたか、その記録係が消えたら何が起きるか。',
        tm: 'I paid for lunch with a bank app, so my bank and the restaurant’s bank kept the record. The bank lowered my balance at once, so the same money could not be sent again. If the bank disappeared, I would have to trust that deposit insurance or the government could rebuild the records, which shows how much I depend on it.',
        tmj: '昼ごはんを銀行のアプリで払ったので、わたしの銀行と店の銀行が記録をつけた。銀行がすぐに残高を減らしたので、同じお金はもう送れなかった。銀行が消えたら、預金保険や政府が記録をもどしてくれると信じるしかない。自分がどれほど銀行にたよっているかがわかる。',
        refs: ['David Chaum, "Blind Signatures for Untraceable Payments", Advances in Cryptology: Proceedings of Crypto 82 (1983)', 'W. Stanley Jevons, Political Economy (1878), chapter "Money"', 'Adam Smith, The Wealth of Nations (1776), Book I, Chapter IV'] },
      ...RD(src('W. Stanley Jevons, Political Economy (1878), chapter XII "Money", sections 76 onward', 'W・スタンレー・ジェヴォンズ『経済学』（1878年）12章「貨幣」76節から（英語）', GB(33219), 20,
          'Jevons lists the troubles of barter and what money must be. Which of his points does a digital money also have to meet? Name two.', 'ジェヴォンズは物々交換の困りごとと、お金がそなえるべきことをあげる。デジタルのお金も満たさなければならない点を2つあげる。'),
        src('Adam Smith, The Wealth of Nations (1776), Book I, Chapter IV "Of the Origin and Use of Money"', 'アダム・スミス『国富論』（1776年）第1編4章「貨幣の起源と使用について」（英語）', GB(3300), 22,
          'Smith says stamped coins were invented to save people from weighing and testing metal. What problem did the stamp solve, and who had to be trusted for it to work?', 'スミスは、刻印した硬貨は、金属をはかり、ためす手間をはぶくために生まれたと言う。刻印はどんな問題を解き、それが働くにはだれを信じる必要があったか。'),
        tb('mac', '14.1', 'Defining Money by Its Functions', '14-1-defining-money-by-its-functions', 8, 'Name the functions of money in the section. Which one does the double-spending problem threaten most?', '節にあるお金の働きをあげる。二重払いの問題がいちばんおびやかすのはどれか。'),
        tb('mac', '14.3', 'The Role of Banks', '14-3-the-role-of-banks', 23, 'Banks act as middlemen between savers and borrowers. Besides keeping records, what else do they do?', '銀行は、預ける人と借りる人のあいだの仲介役。記録をつける以外に何をしているか。'),
        qp('mac', 14, RV, 15), qp('mac', 14, CT, 15)),
      px: [['Define the double-spending problem in your own words.', 'The risk that a digital token is copied and spent more than once, because computer files can be copied perfectly.', 'Physical cash cannot be in two places at once; a file can.'],
        ['How do banks prevent double spending today?', 'They keep the official record of balances and refuse any payment from money that has already been spent.', 'The trusted middleman is the usual solution.'],
        ['What was DigiCash, and why did it fail?', 'A digital cash system founded by David Chaum in 1989 that protected privacy with clever math, but depended on one company that went bankrupt in 1998.', 'Privacy without decentralization was not enough.'],
        ['Jevons and Smith both explain why money was invented. Give one reason from either.', 'For example: barter needs a "double coincidence" of wants, and money is something everyone will accept and can divide (Jevons); stamped coins save people from weighing metal (Smith).', 'Money solves problems of trust and convenience.'],
        ['Give one advantage and one risk of having a trusted middleman.', 'Advantage: one clear record prevents double spending. Risk: everyone depends on the middleman’s honesty and survival.', 'This trade-off runs through the whole course.'],
        ['State Bitcoin’s puzzle in one sentence.', 'How can strangers on the internet agree on who owns what without anyone in charge?', 'The next lectures show Bitcoin’s answer.']],
      pxj: [['二重払いの問題を自分のことばで定義する。', 'コンピュータのファイルは完全にコピーできるので、デジタルのお金がコピーされて2回以上使われてしまう危険。', '紙のお金は2か所に同時にいられないが、ファイルはいられる。'],
        ['今、銀行はどうやって二重払いを防いでいるか。', '残高の公式の記録をもち、もう使われたお金からの支払いをことわる。', '信頼できる仲介役がふつうの解き方。'],
        ['デジキャッシュとは何で、なぜうまくいかなかったか。', '1989年にデイビッド・チャウムが作った、数学でプライバシーを守るデジタルの現金。でもひとつの会社にたより、その会社が1998年につぶれた。', '中心をなくさないプライバシーだけでは足りなかった。'],
        ['ジェヴォンズとスミスは、お金が生まれた理由を説明する。どちらかから理由を1つ。', 'たとえば：物々交換は「ほしいものの二重の一致」が要るが、お金はだれもが受けとり、分けられる（ジェヴォンズ）。刻印した硬貨で金属をはかる手間がはぶける（スミス）。', 'お金は、信頼と便利さの問題を解く。'],
        ['信頼できる仲介役をもつことの利点と危険を1つずつ。', '利点：はっきりした1つの記録が二重払いを防ぐ。危険：みんなが仲介役の正直さと存続にたよる。', 'この取りかえは、科目全体を通して出てくる。'],
        ['ビットコインのなぞを1文で書く。', 'ネットの知らない人どうしが、責任者なしに、だれが何をもつかにどう合意できるか。', '次の講からビットコインの答えを見る。']]
    },
    lbt2: {
      w: ['Satoshi sent the paper on October 31, 2008, in the middle of the global financial crisis.',
        'The first block held a headline about the British government preparing a second rescue for banks, which many read as a message.',
        'Satoshi stopped writing in 2011, but the system kept running, because no single person is needed to run it.'],
      wj: ['サトシは2008年10月31日、世界的な金融危機のさなかに論文を送った。',
        '最初のブロックには、イギリス政府が銀行への2度目の救済を準備しているという見出しがあり、多くの人がそれをメッセージと読んだ。',
        'サトシは2011年に書くのをやめたが、しくみは動き続けた。動かすのに、ひとりの人が要らないから。'],
      q: [['Why do many people think the timing of the Bitcoin paper mattered?', 'It came during a financial crisis when banks were being rescued, so a payment system without banks had a clear message', ['Computers became free that year', 'Banks asked Satoshi to write it', 'It was the year the internet was invented'], 'The crisis and the genesis-block headline suggest a reaction against bank bailouts.'],
        ['A popular app’s founder disappears, but the app keeps working because thousands of volunteers run it with public rules. Which part of Bitcoin’s story does this match?', 'Bitcoin keeps running without Satoshi because no single person controls it', ['Mt. Gox losing customers’ coins', 'The pizza bought with bitcoin', 'The ETF approved in 2024'], 'A system run by many independent participants does not depend on its creator.']],
      qj: [['ビットコインの論文が出た時期が大事だと多くの人が考えるのはなぜ？', '銀行が救済されていた金融危機のさなかで、銀行なしの支払いのしくみがはっきりしたメッセージをもったから', ['その年にコンピュータがただになったから', '銀行がサトシに書くようたのんだから', 'インターネットが発明された年だから'], '危機と最初のブロックの見出しは、銀行の救済への反発を示している。'],
        ['人気アプリの創業者が姿を消しましたが、何千人ものボランティアが公開の決まりで動かしているので、アプリは動き続けています。ビットコインの話のどの部分に合う？', 'だれもひとりで支配しないので、ビットコインはサトシなしで動き続けている', ['Mt.Gox がお客のコインを失ったこと', 'ビットコインで買ったピザ', '2024年に認められた ETF'], '多くの独立した参加者が動かすしくみは、作った人にたよらない。']],
      x: [['Satoshi’s paper says it offers "a purely peer-to-peer version of electronic cash". What does "peer-to-peer" mean here?', 'People send payments directly to each other, without a bank in the middle', ['Only friends can use it', 'Payments go through one central server', 'It only works inside one country'], 'Peer-to-peer means equals connect directly.'],
        ['Why is it hard to prove who Satoshi was?', 'Satoshi used only a pen name online, stopped writing in 2011, and no claim has been proven', ['Satoshi’s name is printed on every coin', 'A court has already decided', 'Satoshi gives interviews every year'], 'An unknown creator is part of what makes Bitcoin unusual.']],
      xj: [['サトシの論文は「完全にピア・ツー・ピアの電子の現金」を出すと言います。ここでの「ピア・ツー・ピア」の意味は？', '人々が、あいだに銀行をはさまず、直接たがいに支払いを送る', ['友だちだけが使える', '支払いはひとつの中心のサーバーを通る', 'ひとつの国の中だけで使える'], 'ピア・ツー・ピアとは、対等な者どうしが直接つながること。'],
        ['サトシがだれだったか証明するのがむずかしいのはなぜ？', 'サトシはネットでペンネームだけを使い、2011年に書くのをやめ、どの名のりも証明されていないから', ['どのコインにもサトシの名前が印刷されているから', '裁判所がすでに決めたから', 'サトシが毎年インタビューに出るから'], '作った人がわからないことは、ビットコインのめずらしさの一部。']],
      f: { tr: 'Read the abstract (the first paragraph) of Satoshi’s paper. Rewrite it in three plain sentences that a 15-year-old could understand.',
        trj: 'サトシの論文の要約（最初の段落）を読む。15さいの人にもわかる、やさしい3文に書きかえる。',
        tm: 'Bitcoin lets two people pay each other online without a bank in between. To stop someone from spending the same coin twice, every payment is put into a public history that many computers keep and protect with hard work. As long as most of the computing power is honest, the history cannot be faked.',
        tmj: 'ビットコインは、2人がネットで、あいだに銀行をはさまずに支払いをし合えるしくみ。同じコインを2回使うのを止めるため、どの支払いも、たくさんのコンピュータがもって大変な計算で守る、公開の歴史に入れる。計算の力の大部分が正直なかぎり、その歴史はにせものにできない。',
        refs: ['Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008)', 'Satoshi Nakamoto, "Bitcoin P2P e-cash paper", Cryptography Mailing List, 31 October 2008', 'The Times (London), 3 January 2009, front page'] },
      ...RD(src('Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), the whole nine-page paper', 'サトシ・ナカモト「ビットコイン：P2P の電子の現金のしくみ」（2008年）9ページの論文の全部（英語）', WP, 30,
          'Find the sentence where Satoshi names the problem with trust-based payments. Which sections explain the solution? List them.', 'サトシが、信頼にもとづく支払いの問題を名ざす文を見つける。解き方を説明しているのはどの節か。書き出す。'),
        src('Satoshi Nakamoto, "Bitcoin P2P e-cash paper", email to the Cryptography Mailing List, 31 October 2008', 'サトシ・ナカモト「Bitcoin P2P e-cash paper」暗号のメーリングリストへのメール（2008年10月31日、英語）', 'https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html', 3,
          'Which features does Satoshi list in the email? Which one would you call most important, and why?', 'サトシはメールでどんな特ちょうをあげているか。いちばん大事だと思うのはどれで、なぜか。'),
        src('Bitcoin Wiki, "Genesis block"', 'Bitcoin Wiki「ジェネシス・ブロック（最初のブロック）」（英語）', WIKI('Genesis_block'), 8,
          'Copy the newspaper headline hidden in the first block. What can and cannot be concluded from it?', '最初のブロックにかくされた新聞の見出しを書き写す。そこから言えること、言えないことは何か。'),
        tb('mac', '15.1', 'The Federal Reserve Banking System and Central Banks', '15-1-the-federal-reserve-banking-system-and-central-banks', 8, 'What jobs does a central bank do? Which of them does Bitcoin try to do without one?', '中央銀行はどんな仕事をするか。ビットコインが中央銀行なしにやろうとしているのはどれか。'),
        tb('mac', '15.2', 'Bank Regulation', '15-2-bank-regulation', 12, 'How did governments respond when banks failed in 2008? Why might this have angered people like Satoshi?', '2008年に銀行がつぶれたとき、政府はどう対応したか。それがサトシのような人をおこらせたかもしれないのはなぜか。'),
        qp('mac', 15, CT, 15), qp('mac', 15, RV, 15)),
      px: [['When and where did Satoshi publish the Bitcoin paper?', 'On October 31, 2008, on an email list for cryptography fans.', 'It was nine pages long.'],
        ['What happened on January 3, 2009?', 'Satoshi created the first block, the genesis block, with a newspaper headline about a second bank rescue hidden inside.', 'It began the blockchain.'],
        ['What is the paper’s main idea in one sentence?', 'People can pay each other directly, with a shared public record protected by computing power instead of a bank.', 'This replaces trust in a bank with checkable rules.'],
        ['Why can Bitcoin keep running without Satoshi?', 'Thousands of independent computers follow the same public rules, so no single person is needed.', 'Decentralization means no one is in charge.'],
        ['Give one reason the 2008 financial crisis may have mattered to Bitcoin’s design.', 'Many people lost trust in banks that were rescued with public money, so a system without banks looked attractive.', 'The genesis block headline points to this.'],
        ['Satoshi is unknown. Give one good and one bad effect of this.', 'Good: no leader can be pressured to change the rules. Bad: nobody can answer questions or take responsibility.', 'An unknown founder is both strength and weakness.']],
      pxj: [['サトシはいつ、どこでビットコインの論文を出したか。', '2008年10月31日、暗号のファンのメーリングリストで。', '9ページの長さだった。'],
        ['2009年1月3日に何が起きたか。', 'サトシが最初のブロック（ジェネシス・ブロック）を作った。中には銀行の2度目の救済についての新聞の見出しがかくされていた。', 'ここからブロックチェーンが始まった。'],
        ['論文のおもな考えを1文で。', '銀行のかわりに計算の力で守る共有の公開の記録で、人が直接支払いし合える。', '銀行への信頼を、確かめられる決まりにおきかえる。'],
        ['ビットコインが、サトシなしで動き続けられるのはなぜか。', '何千もの独立したコンピュータが同じ公開の決まりに従うので、ひとりの人が要らない。', '分散とは、責任者がいないこと。'],
        ['2008年の金融危機がビットコインの設計に関係したかもしれない理由を1つ。', '公的なお金で救われた銀行への信頼を多くの人が失い、銀行なしのしくみが魅力的に見えた。', '最初のブロックの見出しがそれを指している。'],
        ['サトシはだれかわからない。そのよい点と悪い点を1つずつ。', 'よい点：決まりを変えるよう圧力をかけられるリーダーがいない。悪い点：質問に答えたり責任をとったりする人がいない。', 'わからない創業者は、強みでも弱みでもある。']]
    },
    lbt3: {
      w: ['The blockchain is a public ledger of payments, copied on thousands of computers around the world.',
        'Each block holds a fingerprint (hash) of the block before it, so changing an old payment breaks every later link.',
        'Trust comes from many independent copies and rules that anyone can check, not from one institution.'],
      wj: ['ブロックチェーンは、世界の何千台ものコンピュータにコピーされた、支払いの公開の帳簿。',
        'どのブロックも前のブロックの指紋（ハッシュ）をもつので、古い支払いを変えると、後のつながりがすべてこわれる。',
        '信頼は、ひとつの機関からではなく、たくさんの独立したコピーと、だれでも確かめられる決まりから生まれる。'],
      q: [['Why does the Yap stone money help explain the blockchain?', 'Islanders kept a shared memory of who owned each stone instead of moving it, just as Bitcoin keeps a shared record instead of moving coins', ['Bitcoin coins are made of stone', 'Yap invented computers', 'Both use banks to store stones'], 'Ownership can live in a shared record rather than in a physical object.'],
        ['A teacher keeps grades in a notebook where each page starts with a short code made from the previous page. A student secretly changes a grade on page 3. What happens?', 'The code on page 4 no longer matches, so anyone checking can see that something was changed', ['Nothing, because codes are only decoration', 'All grades become higher automatically', 'Page 3 disappears'], 'Linking each record to a fingerprint of the one before makes hidden edits visible.']],
      qj: [['ヤップ島の石のお金が、ブロックチェーンの説明に役立つのはなぜ？', '島の人は石を動かさず、だれがどの石をもつかをみんなで覚えていた。ビットコインもコインを動かさず、共有の記録をもつ', ['ビットコインのコインは石でできているから', 'ヤップ島がコンピュータを発明したから', 'どちらも石を銀行にしまうから'], 'もちぬしは、モノではなく共有の記録の中にあってよい。'],
        ['先生が成績をノートにつけています。どのページも、前のページから作った短い符号で始まります。ある生徒が3ページめの成績をこっそり変えました。何が起きる？', '4ページめの符号が合わなくなり、確かめる人なら、何かが変えられたとわかる', ['符号はかざりなので何も起きない', 'すべての成績が自動で上がる', '3ページめが消える'], 'それぞれの記録を前の記録の指紋に結びつけると、かくれた書きかえが見えるようになる。']],
      x: [['What is a hash in this lecture?', 'A short digital fingerprint of data that changes completely if the data changes', ['A password you choose yourself', 'A kind of coin', 'A list of all users’ names'], 'Fingerprints link the blocks.'],
        ['A company says its records are "on a blockchain", but only the company can see or copy them. What is missing compared with Bitcoin?', 'Many independent copies that anyone can download and check', ['A logo', 'A fast server', 'Customer service'], 'Bitcoin’s trust comes from public, independent verification.']],
      xj: [['ブロックチェーンで使う「ハッシュ」とは何？', 'データの短いデジタルの指紋。データが変わると、まったくちがうものになる', ['自分で選ぶパスワード', 'コインの一種', '全員の名前のリスト'], '指紋がブロックをつなぐ。'],
        ['ある会社が、記録は「ブロックチェーンの上にある」と言いますが、見たりコピーしたりできるのは会社だけです。ビットコインとくらべて何が欠けている？', 'だれでもダウンロードして確かめられる、たくさんの独立したコピー', ['ロゴ', '速いサーバー', 'お客の窓口'], 'ビットコインの信頼は、公開の独立した確かめから来る。']],
      f: { tr: 'Write four short "blocks" on paper: each with one payment (for example, "A pays B 2") and a made-up fingerprint made from the previous block, such as the first letters of its words. Then change block 2 and show which later fingerprints stop matching.',
        trj: '紙に短い「ブロック」を4つ書く。それぞれに支払いを1つ（たとえば「A が B に 2 払う」）と、前のブロックから作った仮の指紋（たとえば、そのことばの頭文字）を入れる。次にブロック2を変え、後のどの指紋が合わなくなるかを示す。',
        tm: 'Block 1: "A pays B 2", fingerprint start. Block 2: "B pays C 1", fingerprint APB (from block 1). Block 3: "C pays A 1", fingerprint BPC. Block 4: "A pays C 1", fingerprint CPA. If I change block 2 to "B pays D 1", its letters become BPD, so the fingerprint stored in block 3 (BPC) no longer matches, and block 4 must also be rewritten. One small change forces every later block to change, which is what makes rewriting history hard.',
        tmj: 'ブロック1「A が B に2払う」指紋は始まり。ブロック2「B が C に1払う」指紋 APB（ブロック1から）。ブロック3「C が A に1払う」指紋 BPC。ブロック4「A が C に1払う」指紋 CPA。ブロック2を「B が D に1払う」に変えると頭文字は BPD になり、ブロック3にしまった指紋（BPC）と合わなくなる。ブロック4も書きかえが要る。小さな1つの変更で、後のすべてのブロックを変えなければならない。だから歴史の書きかえはむずかしい。',
        refs: ['Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), sections 2–5', 'Stuart Haber and W. Scott Stornetta, "How to Time-Stamp a Digital Document", Journal of Cryptology (1991)', 'William Henry Furness III, The Island of Stone Money: Uap of the Carolines (1910)'] },
      ...RD(src('Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), sections 2 "Transactions" to 5 "Network", read again slowly with the diagrams', 'サトシ・ナカモト「ビットコイン」論文（2008年）2節「取引」〜5節「ネットワーク」を、図を見ながらゆっくり読みなおす（英語）', WP, 20,
          'Redraw the diagram of the timestamp server in your own way. Where is the hash of the previous block?', 'タイムスタンプ・サーバーの図を自分なりに描きなおす。前のブロックのハッシュはどこにあるか。'),
        src('Bitcoin Wiki, "Block hashing algorithm"', 'Bitcoin Wiki「ブロックのハッシュの計算」（英語）', WIKI('Block_hashing_algorithm'), 8,
          'Which pieces of information go into a block’s header? Which one links it to the past?', 'ブロックの見出し（ヘッダー）にはどんな情報が入るか。過去とつなぐのはどれか。'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, parts "Domains of Cybersecurity and Associated Cryptography Techniques" and "Securing Information and Communication"', '14-2-cybersecurity-deep-dive', 10, 'What is a hash function used for, according to these parts? Give one use outside Bitcoin.', 'この部分によると、ハッシュ関数は何に使われるか。ビットコインの外での使い道を1つ。'),
        tb('cs', '11.6', 'Sample Ethereum Blockchain Web 2.0/Web 3.0 Application', '11-6-sample-ethereum-blockchain-web-2-0-web-3-0-application', 20, 'Skim the code and read the explanations. What does this blockchain application store, and who can check it?', 'コードはざっと見て、説明を読む。このブロックチェーンのアプリは何を記録し、だれが確かめられるか。'),
        qp('cs', 11, 'conceptual-questions', 15), qp('cs', 11, RV, 15), qp('cs', 14, 'conceptual-questions', 15)),
      px: [['Define the blockchain in one sentence.', 'A public ledger of payments, grouped into blocks and copied on thousands of computers.', 'Each block links to the one before it.'],
        ['About how often is a new block added?', 'About once every ten minutes.', 'The difficulty adjusts to keep this pace.'],
        ['What does each block contain besides payments?', 'A short digital fingerprint (hash) of the previous block.', 'This creates the chain.'],
        ['Why is it hard to change an old payment?', 'Its fingerprint would change, breaking the link to every later block, and everyone else would notice.', 'Rewriting would require redoing all later blocks.'],
        ['How is the blockchain like Yap stone money?', 'In both, ownership is kept in a shared record that everyone remembers or checks, not by moving the object.', 'Money can be a record, not a thing.'],
        ['Where does trust come from in a blockchain?', 'From many independent copies and rules that anyone can verify.', 'Not from one institution.']],
      pxj: [['ブロックチェーンを1文で定義する。', 'ブロックにまとめられ、何千台ものコンピュータにコピーされた、支払いの公開の帳簿。', 'どのブロックも前のブロックにつながる。'],
        ['新しいブロックはどれくらいごとに足されるか。', 'だいたい10分に1つ。', 'むずかしさが調整されて、このペースを保つ。'],
        ['どのブロックにも、支払いのほかに何が入っているか。', '前のブロックの短いデジタルの指紋（ハッシュ）。', 'これが鎖を作る。'],
        ['古い支払いを変えるのがむずかしいのはなぜか。', '指紋が変わり、後のすべてのブロックとのつながりがこわれ、ほかのみんなが気づくから。', '書きかえるには、後のブロックをすべて作りなおす必要がある。'],
        ['ブロックチェーンは、ヤップ島の石のお金とどう似ているか。', 'どちらも、モノを動かすのではなく、みんなが覚えたり確かめたりする共有の記録で、もちぬしを決める。', 'お金はモノではなく記録でもありうる。'],
        ['ブロックチェーンでは、信頼はどこから来るか。', 'たくさんの独立したコピーと、だれでも確かめられる決まりから。', 'ひとつの機関からではない。']]
    },
    lbt4: {
      w: ['Miners race to find a number that makes the block’s fingerprint meet a target; the winner adds the next block.',
        'The puzzle is hard on purpose: to rewrite history, a cheater would need more computing power than all honest miners combined.',
        'Mining uses a great deal of electricity, which critics see as an environmental cost and supporters see as the price of security.'],
      wj: ['マイナーは、ブロックの指紋が目標を満たす数を競ってさがす。勝った者が次のブロックを足す。',
        'パズルはわざとむずかしい。歴史を書きかえるには、正直なマイナー全員を合わせたより多くの計算の力が要る。',
        '採掘はたくさんの電気を使う。批判する人は環境への負担と見て、支持する人は安全の代金と見る。'],
      q: [['Why does Bitcoin adjust the difficulty about every two weeks?', 'To keep blocks arriving about every ten minutes even when more or fewer machines join', ['To make bitcoin cheaper', 'To choose a new leader', 'To punish miners who win too often'], 'The adjustment keeps the pace steady whatever the total computing power.'],
        ['A town with cheap hydropower is asked to host a large mining center. Which pair of questions best follows this lecture?', 'How much electricity will it use compared with the town’s homes, and could that energy be used better or would it otherwise be wasted?', ['What color will the building be, and how tall?', 'Will the miners pay in bitcoin or cash?', 'Is the founder famous?'], 'The debate is about energy use and its alternatives, the cost of security.']],
      qj: [['ビットコインが約2週間ごとにむずかしさを調整するのはなぜ？', 'マシンがふえても減っても、ブロックがだいたい10分ごとに来るようにするため', ['ビットコインを安くするため', '新しいリーダーを選ぶため', '勝ちすぎるマイナーをばっするため'], '調整は、計算の力の合計がどうであれ、ペースを一定に保つ。'],
        ['水力発電の電気が安い町に、大きな採掘センターを置く話が来ました。この講にいちばん合う問いの組は？', '町の家庭とくらべて電気をどれだけ使うか。その電気はもっとよく使えるのか、それとも使わなければむだになるのか。', ['建物は何色で、どれくらい高いか。', 'マイナーはビットコインで払うか、現金で払うか。', '創業者は有名か。'], '議論は電気の使い方と、ほかの使い道について。それが安全の代金。']],
      x: [['What is "proof of work"?', 'A contest in which computers must do a lot of guessing to add a block, which proves effort was spent', ['A certificate from a bank', 'A test that miners take at school', 'A rule that only the government can add blocks'], 'The work makes cheating expensive.'],
        ['A cheater controls 10 percent of all mining power and wants to rewrite last week’s blocks. Why will this almost surely fail?', 'The honest miners, with 90 percent of the power, keep extending the real chain faster than the cheater can rebuild a fake one', ['Because rewriting is illegal in every country', 'Because blocks cannot be read', 'Because Satoshi will stop it'], 'Security depends on honest miners having most of the computing power.']],
      xj: [['「プルーフ・オブ・ワーク（仕事の証明）」とは何？', 'ブロックを足すために、コンピュータがたくさん当てずっぽうの計算をしなければならない競争。それが労力を使った証明になる', ['銀行の証明書', 'マイナーが学校で受けるテスト', '政府だけがブロックを足せる決まり'], 'その仕事が、ずるを高くつかせる。'],
        ['ずるをする人が採掘の力全体の10%をもち、先週のブロックを書きかえたいと思っています。ほぼ確実に失敗するのはなぜ？', '力の90%をもつ正直なマイナーが、本物の鎖を、ずるをする人がにせものを作りなおすより速くのばし続けるから', ['書きかえはすべての国で違法だから', 'ブロックは読めないから', 'サトシが止めるから'], '安全は、正直なマイナーが計算の力の大部分をもつことによる。']],
      f: { tr: 'Write a short balanced paragraph (4 sentences) on Bitcoin mining’s electricity use: one fact, one argument from supporters, one from critics, and your own question that would help decide.',
        trj: 'ビットコインの採掘の電気について、かたよらない短い段落（4文）を書く：事実を1つ、支持する人の主張を1つ、批判する人の主張を1つ、決めるのに役立つ自分の問いを1つ。',
        tm: 'The US Energy Information Administration estimated in 2024 that crypto mining may use about 0.6 to 2.3 percent of US electricity. Supporters say this energy secures a global money system and can use power that would otherwise be wasted, such as excess hydropower. Critics say much of it still comes from fossil fuels and raises emissions and local power prices. A useful question is: where exactly does each mining center get its electricity, and what would that power do otherwise?',
        tmj: '米国エネルギー情報局は2024年、暗号資産の採掘がアメリカの電気の約0.6〜2.3%を使うかもしれないと見積もった。支持する人は、この電気が世界のお金のしくみを守り、あまった水力の電気のような、使わなければむだになる電気を使えると言う。批判する人は、多くがまだ化石燃料から来て、排出や地元の電気代を上げると言う。役立つ問いは「それぞれの採掘センターはどこから電気を得て、その電気はほかに何に使えたのか」。',
        refs: ['Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), sections 4, 6 and 11', 'U.S. Energy Information Administration, "Tracking electricity consumption from U.S. cryptocurrency mining operations" (2024)', 'Bitcoin Wiki, "Difficulty"'] },
      ...RD(src('U.S. Energy Information Administration, "Tracking electricity consumption from U.S. cryptocurrency mining operations" (February 2024)', '米国エネルギー情報局「アメリカの暗号資産の採掘の電気の使用を追う」（2024年2月、英語）', 'https://www.eia.gov/todayinenergy/detail.php?id=61364', 18,
          'What share of US electricity did EIA estimate for mining? Why was it hard to measure?', 'エネルギー情報局は、採掘がアメリカの電気の何%を使うと見積もったか。はかるのがむずかしかったのはなぜか。'),
        src('Bitcoin Wiki, "Difficulty"', 'Bitcoin Wiki「ディフィカルティ（むずかしさ）」（英語）', WIKI('Difficulty'), 13,
          'Explain in your own words how the difficulty is adjusted and why.', 'むずかしさがどう、なぜ調整されるかを、自分のことばで説明する。'),
        src('Satoshi Nakamoto, "Bitcoin" (2008), section 11 "Calculations", the first page with the gambler’s ruin idea', 'サトシ・ナカモト「ビットコイン」論文（2008年）11節「計算」の最初の1ページ（英語）', WP, 10,
          'What does Satoshi say about an attacker with less than half the power trying to catch up? Explain without the math.', '力が半分より少ない攻撃者が追いつこうとすることについて、サトシは何と言うか。数式なしで説明する。'),
        tb('mic', '12.1', 'The Economics of Pollution', '12-1-the-economics-of-pollution', 11, 'What is a negative externality? Is the electricity used for mining one? Explain when it would and would not be.', '負の外部性とは何か。採掘の電気はそれにあたるか。あたるとき、あたらないときを説明する。'),
        tb('mac', '3.1', 'Demand, Supply, and Equilibrium in Markets for Goods and Services', '3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services', 16, 'Miners compete for a fixed reward. Using supply and demand, what happens to mining when the price of bitcoin rises?', 'マイナーは決まったほうびを競う。需要と供給を使って、ビットコインの値段が上がると採掘に何が起きるか。'),
        src('Bitcoin Wiki, "Mining"', 'Bitcoin Wiki「採掘」（英語）', WIKI('Mining'), 11,
          'How did mining machines change from home computers to special chips? What did that do to who can mine?', '採掘のマシンは、家のコンピュータから専用のチップへどう変わったか。それで、だれが採掘できるかはどう変わったか。'),
        src('Bitcoin Wiki, "Proof of work"', 'Bitcoin Wiki「プルーフ・オブ・ワーク」（英語）', WIKI('Proof_of_work'), 6,
          'Why does the page say a proof of work is hard to produce but easy to check? Why does that matter for strangers?', 'このページは、なぜプルーフ・オブ・ワークは作るのはむずかしく、確かめるのはやさしいと言うか。それが知らない人どうしにとって大事なのはなぜか。'),
        qp('mic', 12, CT, 15), qp('mac', 3, RV, 15)),
      px: [['What do miners do?', 'They race to find a number that makes the block’s fingerprint meet a target, and the winner adds the next block.', 'This is proof of work.'],
        ['What does the winning miner receive?', 'Newly created bitcoin as a reward, plus fees from the payments in the block.', 'The reward halves about every four years.'],
        ['Why would rewriting history be expensive?', 'A cheater would need more computing power than all honest miners combined.', 'Security costs energy.'],
        ['Why does the system adjust the difficulty?', 'To keep blocks arriving about every ten minutes as machines join or leave.', 'It happens every 2,016 blocks, roughly two weeks.'],
        ['Give one argument for and one against mining’s energy use.', 'For: it secures a global money system and can use spare energy. Against: it uses a lot of electricity and can raise emissions.', 'Both sides agree energy is the price of security.'],
        ['Explain "negative externality" with a mining example.', 'A cost paid by people outside the deal, such as pollution from a coal plant powering a mine, which neither the miner nor the buyer pays for directly.', 'From the OpenStax reading.']],
      pxj: [['マイナーは何をするか。', 'ブロックの指紋が目標を満たす数を競ってさがし、勝った者が次のブロックを足す。', 'これがプルーフ・オブ・ワーク。'],
        ['勝ったマイナーは何を受けとるか。', 'ほうびとして新しく作られたビットコインと、ブロックの中の支払いの手数料。', 'ほうびはだいたい4年ごとに半分になる。'],
        ['歴史の書きかえに大きなお金がかかるのはなぜか。', 'ずるをする人は、正直なマイナー全員を合わせたより多くの計算の力が要るから。', '安全には電気がかかる。'],
        ['しくみがむずかしさを調整するのはなぜか。', 'マシンがふえたり減ったりしても、ブロックがだいたい10分ごとに来るようにするため。', '2016ブロックごと、だいたい2週間ごとに起きる。'],
        ['採掘の電気の使用に賛成と反対の主張を1つずつ。', '賛成：世界のお金のしくみを守り、あまった電気を使える。反対：たくさん電気を使い、排出をふやしうる。', 'どちらも、電気が安全の代金だとはみとめる。'],
        ['「負の外部性」を採掘の例で説明する。', '取引の外の人がはらう費用。たとえば採掘に電気を送る石炭の発電所の汚染で、マイナーも買う人も直接ははらわない。', 'OpenStax の読み物から。']]
    },
    lbt5: {
      w: ['Laszlo Hanyecz offered 10,000 bitcoins on a forum, and another user had two large pizzas delivered to him in return.',
        'At the time, the 10,000 coins were worth only about 40 dollars, because bitcoin was still a hobby for programmers.',
        'A new money has no price until people actually trade it for real goods; the pizza was one of the first such trades.'],
      wj: ['ラズロ・ハニエツはフォーラムで1万ビットコインを出すと書き、別の利用者がかわりにLサイズのピザ2枚を届けさせた。',
        'そのころ、1万コインは約40ドルの価値しかなかった。ビットコインはまだプログラマーの趣味だったから。',
        '新しいお金は、人が本物のモノと実際に交換するまで値段がない。ピザはその最初のころの交換の1つ。'],
      q: [['Why is the pizza trade remembered as a turning point, not only as a joke?', 'It was one of the first times bitcoin bought a real good, which showed it could be exchanged and gave it a price', ['It made Laszlo the richest man in the world', 'It was the day bitcoin was invented', 'The restaurant started accepting only bitcoin'], 'Price appears when people actually trade money for goods.'],
        ['A new game token is given free to players. Nobody has ever traded it for anything. A friend says it is "worth 1,000 dollars". What is the best reply, using this lecture?', 'Until people actually trade it for real goods or money, it has no tested price, so the claim is only a guess', ['It must be worth that, because the friend said so', 'All new tokens are worth at least 1,000 dollars', 'It is worth exactly zero forever'], 'A price is discovered by real trades, not declared.']],
      qj: [['ピザの取引が、冗談としてだけでなく、転換点として覚えられているのはなぜ？', 'ビットコインで本物のモノを買った最初のころの1回で、交換できることを示し、値段をあたえたから', ['ラズロを世界一のお金もちにしたから', 'ビットコインが発明された日だったから', '店がビットコインしか受けとらなくなったから'], '値段は、人がお金とモノを実際に交換するときに生まれる。'],
        ['新しいゲームのトークンがプレイヤーにただで配られました。まだだれも何とも交換したことがありません。友だちが「1000ドルの価値がある」と言います。この講を使った、いちばんよい答えは？', '人が本物のモノやお金と実際に交換するまで、ためされた値段はないので、その主張は予想にすぎない', ['友だちが言ったので、その価値があるはずだ', '新しいトークンはどれも1000ドル以上の価値がある', '永遠にちょうどゼロの価値だ'], '値段は、宣言ではなく、本当の取引で見つかる。']],
      x: [['Jevons says the value of a thing is shown in what others will give for it. How does the pizza story fit this?', 'Bitcoin’s value first appeared as the two pizzas someone would give for 10,000 coins', ['Pizza has no value', 'Value is set by the government', 'Bitcoin had a price before anyone traded it'], 'Exchange reveals value.'],
        ['Years later, the same 10,000 coins were worth hundreds of millions of dollars. What does this NOT prove?', 'That anyone could have known the future price at the time', ['That the price changed a lot', 'That bitcoin was later traded much more', 'That the pizza was bought with bitcoin'], 'Hindsight makes the past look obvious; nobody knew the future.']],
      xj: [['ジェヴォンズは、モノの価値は、ほかの人がそれに何を出すかに表れると言います。ピザの話はこれにどう合う？', 'ビットコインの価値は、まず、1万コインにだれかが出すピザ2枚として表れた', ['ピザには価値がない', '価値は政府が決める', 'だれも交換する前からビットコインに値段があった'], '交換が価値を明らかにする。'],
        ['何年もあとに、同じ1万コインは何億ドルにもなりました。これが証明しないことは？', 'そのとき、だれかが将来の値段をわかりえたこと', ['値段が大きく変わったこと', 'ビットコインがのちにずっと多く取引されたこと', 'ピザがビットコインで買われたこと'], 'あとから見ると過去は当たり前に見える。だれも未来は知らなかった。']],
      f: { tr: 'Imagine your class invents a new token for trading snacks. Write four sentences on how its first price would be found: who trades first, what they trade, how others learn the price, and what could make the price change.',
        trj: 'クラスで、おやつを交換するための新しいトークンを作ったとする。最初の値段がどう見つかるかを4文で書く：だれが最初に交換し、何と交換し、ほかの人がどう値段を知り、何が値段を変えうるか。',
        tm: 'At first, the token is worth nothing, because nobody has used it. Then one student offers 10 tokens for a bag of chips, and another accepts, so now "10 tokens = one bag" becomes the first price. Others hear about the trade and start offering similar amounts. If many students want tokens to buy snacks at the school festival, the price of a token would rise; if the festival is canceled, it would fall.',
        tmj: '最初、トークンはだれも使っていないので価値がない。そこで1人がポテトチップス1袋に10トークンを出し、別の人が受けると、「10トークン＝1袋」が最初の値段になる。ほかの人はその交換を聞き、同じくらいの量を出し始める。学園祭でおやつを買うためにトークンをほしがる人が多ければ、トークンの値段は上がり、学園祭が中止になれば下がる。',
        refs: ['Laszlo Hanyecz, "Pizza for bitcoins?", Bitcoin Forum, 18 May 2010', 'W. Stanley Jevons, Political Economy (1878), chapter "Exchange"', 'Carl Menger, "On the Origin of Money", The Economic Journal (1892)'] },
      ...RD(src('Laszlo Hanyecz and others, "Pizza for bitcoins?", Bitcoin Forum thread (May 2010)', 'ラズロ・ハニエツほか「ビットコインでピザを？」Bitcoin Forum のスレッド（2010年5月、英語）', 'https://bitcointalk.org/index.php?topic=137.0', 20,
          'Read the posts in order. What did people think bitcoin was worth? Find one post that shows how they tried to compare it with dollars.', '投稿を順に読む。人々はビットコインの価値をどう考えていたか。ドルとくらべようとしている投稿を1つ見つける。'),
        src('W. Stanley Jevons, Political Economy (1878), chapter XI "Exchange"', 'W・スタンレー・ジェヴォンズ『経済学』（1878年）11章「交換」（英語）', GB(33219), 24,
          'How does Jevons say a price is fixed in a market? Apply his idea to the first bitcoin trades.', 'ジェヴォンズは、市場で値段がどう決まると言うか。その考えを最初のビットコインの取引にあてはめる。'),
        tb('mic', '3.2', 'Shifts in Demand and Supply for Goods and Services', '3-2-shifts-in-demand-and-supply-for-goods-and-services', 30, 'List the factors that shift demand. Which of them could explain why bitcoin’s price rose after 2010?', '需要を動かす要因を書き出す。2010年のあとにビットコインの値段が上がった理由を説明できるのはどれか。'),
        tb('mic', '3.3', 'Changes in Equilibrium Price and Quantity: The Four-Step Process', '3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process', 19, 'Use the four-step process for this case: many more people want bitcoin, but the number of new coins is fixed.', '4つの手順を、この場合に使う：ビットコインをほしい人がずっとふえたが、新しいコインの数は決まっている。'),
        qp('mic', 3, CT, 15), qp('mic', 3, RV, 15)),
      px: [['What did Laszlo Hanyecz buy, and when?', 'Two large pizzas, delivered on May 22, 2010, in exchange for 10,000 bitcoins.', 'Fans now call May 22 Bitcoin Pizza Day.'],
        ['About how much were the coins worth then?', 'About 40 dollars.', 'Years later they would be worth hundreds of millions.'],
        ['Why did bitcoin have no price in its first year?', 'It was a hobby for programmers, and nobody had yet traded it for real goods.', 'A price needs trade.'],
        ['Using supply and demand, explain one reason bitcoin’s price later rose.', 'Demand grew as more people wanted it, while the supply of new coins was fixed by the code, so the price went up.', 'Fixed supply plus rising demand pushes the price up.'],
        ['What does the pizza story teach about new money?', 'A new money has no price until people actually trade it for real goods.', 'Belief must become trade.'],
        ['Why is it unfair to call Laszlo foolish?', 'At the time nobody knew the future price, and his trade helped show that bitcoin could buy real things.', 'Hindsight bias makes the past look obvious.']],
      pxj: [['ラズロ・ハニエツは、いつ何を買ったか。', '2010年5月22日に届いたLサイズのピザ2枚を、1万ビットコインと交換した。', 'ファンは今、5月22日をビットコイン・ピザの日と呼ぶ。'],
        ['そのころ、コインはいくらくらいだったか。', '約40ドル。', '何年もあとには何億ドルにもなった。'],
        ['最初の1年、ビットコインに値段がなかったのはなぜか。', 'プログラマーの趣味で、まだだれも本物のモノと交換していなかったから。', '値段には取引が要る。'],
        ['需要と供給を使って、のちにビットコインの値段が上がった理由を1つ説明する。', 'ほしい人がふえて需要がのびたが、新しいコインの供給はコードで決まっていたので、値段が上がった。', '決まった供給と、ふえる需要は、値段をおし上げる。'],
        ['ピザの話は、新しいお金について何を教えるか。', '新しいお金は、人が本物のモノと実際に交換するまで値段がない。', '信じることが、取引にならなければならない。'],
        ['ラズロをおろかだと言うのが不公平なのはなぜか。', 'そのころだれも将来の値段を知らず、かれの取引は、ビットコインで本物のモノが買えると示す助けになったから。', 'あと知恵のかたよりで、過去は当たり前に見える。']]
    },
    lbt6: {
      w: ['The drive held the private key to about 8,000 bitcoins that James Howells had mined in 2009.',
        'A private key is a very long secret number that lets you sign payments; whoever has it controls the coins.',
        'There is no "forgot password" button or customer service, so a lost key usually means the coins are lost for good.'],
      wj: ['ハードディスクには、ジェームズ・ハウエルズが2009年に掘った約8000ビットコインの秘密鍵が入っていた。',
        '秘密鍵は、支払いに署名できる、とても長いひみつの数。それをもつ人がコインを動かせる。',
        '「パスワードを忘れた」ボタンもお客の窓口もないので、鍵をなくすと、ふつうコインは永遠に失われる。'],
      q: [['Why could no company give James Howells his bitcoins back?', 'His coins were controlled only by the private key, and no bank or company kept a copy or could reset it', ['The city owned all his bitcoins', 'Bitcoin closed his account by law', 'His coins were moved to a museum'], 'With bitcoin, the key is the ownership; there is no account to reset.'],
        ['Mina writes her bitcoin seed phrase on a sticky note on her laptop "so she won’t forget". What is the main danger?', 'Anyone who sees or photographs the note can take all her coins, because the phrase gives full control', ['The note will make the laptop slower', 'Her bank will charge a fee', 'The coins will be halved'], 'Whoever has the key, or the phrase that rebuilds it, controls the coins.']],
      qj: [['どの会社も、ジェームズ・ハウエルズにビットコインを返せなかったのはなぜ？', 'コインは秘密鍵だけで動かせ、銀行も会社もその写しをもたず、作りなおしもできなかったから', ['市がかれのビットコインをすべてもっていたから', 'ビットコインが法律でかれの口座を閉じたから', 'コインが博物館に移されたから'], 'ビットコインでは鍵こそがもちぬしのしるし。作りなおす口座はない。'],
        ['ミナは「忘れないように」ビットコインのシードフレーズをノートパソコンにふせんで貼りました。いちばん大きな危険は？', 'ふせんを見たり写真にとったりした人はだれでも、すべてのコインをとれる。フレーズで完全に動かせるから', ['ふせんでパソコンがおそくなる', '銀行が手数料をとる', 'コインが半分になる'], '鍵、または鍵を作りなおせるフレーズをもつ人が、コインを動かせる。']],
      x: [['What is the difference between a private key and a public address?', 'The address can be shared to receive coins; the private key must stay secret because it signs payments', ['They are exactly the same', 'The address must be secret and the key can be shared', 'Both are printed on banknotes'], 'Share the address, guard the key.'],
        ['Researchers estimate millions of bitcoins may be lost forever. What does this mean for the coins still in use?', 'Fewer coins actually move than the total supply suggests', ['Lost coins come back after ten years', 'Lost coins are given to miners', 'The total supply grows to replace them'], 'Lost coins stay on the ledger but can never be spent.']],
      xj: [['秘密鍵と公開のアドレスのちがいは？', 'アドレスはコインを受けとるために人に教えてよいが、秘密鍵は支払いに署名するのでひみつにしなければならない', ['まったく同じもの', 'アドレスはひみつで、鍵は教えてよい', 'どちらもお札に印刷されている'], 'アドレスは教え、鍵は守る。'],
        ['何百万ものビットコインが永遠に失われたかもしれないと、研究者は見積もります。今使われているコインにとって、どういう意味？', '実際に動くコインは、供給の合計から思うより少ない', ['失われたコインは10年後にもどる', '失われたコインはマイナーにあたえられる', 'それをうめるために供給の合計がふえる'], '失われたコインは帳簿には残るが、決して使えない。']],
      f: { tr: 'Design a simple plan (four steps) for an older relative who wants to keep a small amount of a digital asset safely. Cover where the secret is stored, a backup, who else should know, and what to avoid.',
        trj: '少しのデジタル資産を安全にもちたい年上の家族のために、かんたんな計画（4つの手順）を作る。ひみつをどこにしまうか、予備、ほかにだれが知るべきか、さけることを入れる。',
        tm: 'First, write the seed phrase on paper, never in a photo, email or cloud note. Second, make one backup copy and keep it in a different safe place, such as a locked drawer at another family member’s home. Third, tell one trusted person where the backup is, so the coins are not lost if something happens. Finally, never type the phrase into any website or tell it to anyone who calls or messages, because real services never ask for it.',
        tmj: 'まず、シードフレーズを紙に書く。写真やメール、クラウドのメモには決して入れない。次に、予備を1部作り、別の安全な場所、たとえば別の家族の家のかぎのかかる引き出しに置く。3つめに、何かあってもコインが失われないよう、信頼できる1人に予備の場所を伝える。最後に、フレーズをウェブサイトに打ちこんだり、電話やメッセージで聞いてくる人に教えたりしない。本物のサービスは決して聞かないから。',
        refs: ['Bitcoin Wiki, "Private key", "Seed phrase" and "Storing bitcoins"', 'Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), section 2 "Transactions"', 'Whitfield Diffie and Martin Hellman, "New Directions in Cryptography", IEEE Transactions on Information Theory (1976)'] },
      ...RD(src('Bitcoin Wiki, "Private key"', 'Bitcoin Wiki「秘密鍵」（英語）', WIKI('Private_key'), 9,
          'What does the page say a private key is, and what can someone do with yours?', 'このページは、秘密鍵とは何だと言うか。あなたの鍵で、ほかの人は何ができるか。'),
        src('Bitcoin Wiki, "Seed phrase"', 'Bitcoin Wiki「シードフレーズ」（英語）', WIKI('Seed_phrase'), 14,
          'How does a seed phrase relate to private keys? Why is it just as dangerous to lose or share?', 'シードフレーズは秘密鍵とどう関係するか。なくしたり教えたりするのが同じくらい危ないのはなぜか。'),
        src('Bitcoin Wiki, "Storing bitcoins"', 'Bitcoin Wiki「ビットコインのしまい方」（英語）', WIKI('Storing_bitcoins'), 29,
          'Compare two ways of storing coins in the page. Which risks does each one protect against, and which does it not?', 'ページにある、コインのしまい方を2つくらべる。それぞれ、どの危険から守り、どの危険から守らないか。'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, parts "Common Cyber Threats" to "Access Control"', '14-2-cybersecurity-deep-dive', 12, 'Which of the cyber threats in these parts could steal a private key? Name two and one defense for each.', 'この部分のサイバーの脅威のうち、秘密鍵をぬすみうるのはどれか。2つあげ、それぞれの守り方を1つ。'),
        tb('cs', '6.6', 'Reliability and Security', '6-6-reliability-and-security', 22, 'What is the difference between reliability and security? Which one failed in James Howells’s case?', '信頼性と安全のちがいは何か。ジェームズ・ハウエルズの場合、だめだったのはどちらか。'),
        qp('cs', 14, RV, 15), qp('cs', 6, RV, 15)),
      px: [['What is a private key?', 'A very long secret number that lets you sign payments; whoever has it controls the coins.', 'It is not stored in an account with your name.'],
        ['What happened to James Howells’s hard drive?', 'He threw it away in 2013; it went to a city landfill, and the city and courts refused to let him dig for it.', 'It held the key to about 8,000 bitcoins.'],
        ['Why is there no "forgot password" button in Bitcoin?', 'No company holds your key, so nobody can reset it or prove you are the owner some other way.', 'Being your own bank means full responsibility.'],
        ['What share of all bitcoins may be lost?', 'Perhaps around a fifth of all coins created so far, by some estimates.', 'They remain on the ledger but cannot move.'],
        ['Name one good habit for protecting a key or seed phrase.', 'For example: keep it offline on paper in a safe place, with one backup stored somewhere else.', 'Never type it into a website.'],
        ['Explain the freedom and the responsibility of holding your own key.', 'Freedom: nobody can freeze or take your coins without the key. Responsibility: if you lose it or it is stolen, nobody can help.', 'The same feature gives both.']],
      pxj: [['秘密鍵とは何か。', '支払いに署名できる、とても長いひみつの数。それをもつ人がコインを動かせる。', '名前つきの口座にしまわれているのではない。'],
        ['ジェームズ・ハウエルズのハードディスクはどうなったか。', '2013年にすてられ、市のごみ処分場に行った。市も裁判所も、ほり返すことをゆるさなかった。', '約8000ビットコインの鍵が入っていた。'],
        ['ビットコインに「パスワードを忘れた」ボタンがないのはなぜか。', 'どの会社もあなたの鍵をもたないので、だれも作りなおせず、ほかの方法でもちぬしだと証明することもできないから。', '自分が自分の銀行になることは、すべての責任をもつこと。'],
        ['すべてのビットコインのどれくらいが失われたかもしれないか。', 'ある見積もりでは、これまでに作られたコインの約5分の1。', '帳簿には残るが、動かせない。'],
        ['鍵やシードフレーズを守るよい習慣を1つ。', 'たとえば：紙に書いてネットにつながない安全な場所にしまい、予備を1つ別の場所に置く。', 'ウェブサイトに決して打ちこまない。'],
        ['自分で鍵をもつことの自由と責任を説明する。', '自由：鍵がなければ、だれもあなたのコインを止めたりとったりできない。責任：なくしたりぬすまれたりしたら、だれも助けられない。', '同じ特ちょうが、両方を生む。']]
    },
    lbt7: {
      w: ['Mt. Gox began as a website for trading cards from a fantasy card game, which gave it its name.',
        'Mt. Gox’s security was poor; coins were stolen over a long time, and in 2014 it collapsed saying about 850,000 bitcoins were missing.',
        'When someone else holds your keys, you depend on their honesty and care: "Not your keys, not your coins."'],
      wj: ['Mt.Gox は、ファンタジーのカードゲームのカードを取引するウェブサイトとして始まり、それが名前になった。',
        'Mt.Gox の安全はお粗末で、長いあいだコインがぬすまれ、2014年に約85万ビットコインがないと言って破たんした。',
        'ほかの人が鍵をもつと、その人の正直さと注意にたよることになる。「自分の鍵でなければ、自分のコインではない」。'],
      q: [['Why did FTX’s collapse teach the same lesson as Mt. Gox, even though the causes were different?', 'In both cases customers had handed their coins to a company, so they lost them when the company failed or misused them', ['Both were hacked by the same group', 'Both were run by Satoshi', 'Both were banks owned by governments'], 'Poor security at Mt. Gox and misuse at FTX both show the risk of trusting a custodian.'],
        ['An exchange advertises 20 percent yearly interest on deposits but will not show any audited record of where the coins are. What should a careful user think, using this lecture?', 'High promises without proof of reserves mean the user depends entirely on the exchange’s honesty, which is a serious risk', ['High interest proves the exchange is safe', 'Audits are only needed for banks', 'Coins at exchanges cannot be lost'], 'FTX secretly used customer money for risky bets; trust needs evidence.']],
      qj: [['原因はちがうのに、FTX の破たんが Mt.Gox と同じ教えをあたえたのはなぜ？', 'どちらも、お客が会社にコインをあずけていたので、会社がつぶれたり、悪用したりしたときに失ったから', ['どちらも同じグループにハッキングされたから', 'どちらもサトシが動かしていたから', 'どちらも政府がもつ銀行だったから'], 'Mt.Gox のお粗末な安全も、FTX の悪用も、あずかる者を信じる危険を示す。'],
        ['ある取引所が、あずけると年20%の利子と宣伝していますが、コインがどこにあるかの監査された記録は見せません。この講を使うと、注意深い利用者はどう考えるべき？', '証拠のない高い約束は、利用者が取引所の正直さにすっかりたよることを意味し、大きな危険だ', ['高い利子は、取引所が安全な証拠だ', '監査は銀行にだけ必要だ', '取引所のコインは失われない'], 'FTX は、お客のお金をひそかに危ない賭けに使った。信頼には証拠が要る。']],
      x: [['Bagehot wrote that credit is "the disposition of one man to trust another". How does this help explain exchange collapses?', 'Exchanges run on customers’ trust; when people suspect the coins are missing, everyone tries to withdraw at once and the exchange fails', ['Trust has nothing to do with exchanges', 'Bagehot invented bitcoin', 'Credit means coins can never be lost'], 'A loss of trust can turn into a rush to withdraw, like a bank run.'],
        ['Why did Mt. Gox customers wait about ten years before repayments began?', 'The collapse led to long legal proceedings to find remaining coins and decide how to share them among many creditors', ['Bitcoin forbids repayments for ten years', 'Customers asked to wait', 'The coins were mined again first'], 'Failed custodians leave long, complex legal processes.']],
      xj: [['バジョットは、信用とは「ある人が別の人を信じようとする気持ち」だと書きました。これは取引所の破たんの説明にどう役立つ？', '取引所はお客の信頼で動いている。コインがないとうたがわれると、みんなが一度に引き出そうとして、取引所がつぶれる', ['信頼は取引所と関係ない', 'バジョットがビットコインを発明した', '信用とは、コインが決して失われないこと'], '信頼をなくすと、銀行の取りつけのように、引き出しへの殺到になりうる。'],
        ['Mt.Gox のお客が、返済が始まるまで約10年待ったのはなぜ？', '破たんのあと、残ったコインをさがし、多くの債権者にどう分けるかを決める長い法の手続きが続いたから', ['ビットコインが10年は返済を禁じているから', 'お客が待つようたのんだから', 'まずコインを掘りなおしたから'], 'つぶれたあずかり手は、長くて複雑な法の手続きを残す。']],
      f: { tr: 'Write a five-item checklist that a first-time user could use before putting money on any crypto exchange. Each item should be a yes/no question.',
        trj: '初めての人が、暗号資産の取引所にお金を入れる前に使える5項目のチェックリストを書く。どの項目も、はい・いいえで答える問いにする。',
        tm: '1. Is the exchange registered with the financial regulator in my country? 2. Does it publish independent audits or proof of the coins it holds? 3. Does it keep customer money separate from its own money, by law or contract? 4. Can I withdraw to my own wallet at any time, and have I tried a small withdrawal? 5. Am I putting in only an amount I could afford to lose completely?',
        tmj: '1. その取引所は、自分の国の金融の監督機関に登録されているか。2. 独立した監査や、もっているコインの証明を公開しているか。3. 法律や契約で、お客のお金を自分のお金と分けているか。4. いつでも自分の財布に引き出せ、少しの引き出しをためしたか。5. すっかり失っても困らない額だけを入れているか。',
        refs: ['John J. Ray III, Testimony before the House Committee on Financial Services, 13 December 2022', 'Walter Bagehot, Lombard Street: A Description of the Money Market (1873)', 'Mt. Gox Rehabilitation Trustee, announcements (2014–2024)'] },
      ...RD(src('John J. Ray III (CEO of the FTX debtors), prepared testimony to the US House Committee on Financial Services, 13 December 2022', 'ジョン・J・レイ3世（FTX の破たん処理の CEO）米下院金融サービス委員会での証言の原稿（2022年12月13日、英語）', 'https://democrats-financialservices.house.gov/UploadedFiles/HHRG-117-BA00-Wstate-RayJ-20221213.pdf', 16,
          'List three failures of control that Ray found at FTX. Which one would a customer have been able to notice from outside?', 'レイが FTX で見つけた管理の失敗を3つあげる。外からお客が気づけたかもしれないのはどれか。'),
        src('Walter Bagehot, Lombard Street (1873), Chapter I "Introductory"', 'ウォルター・バジョット『ロンバード街』（1873年）1章「序論」（英語）', GB(4359), 37,
          'Bagehot says the money market runs on credit that can suddenly vanish. Find one sentence about panic and apply it to an exchange.', 'バジョットは、金融の市場は、急に消えうる信用で動くと言う。パニックについての文を1つ見つけ、取引所にあてはめる。'),
        src('W. Stanley Jevons, Political Economy (1878), chapter XIII "Credit and Banking"', 'W・スタンレー・ジェヴォンズ『経済学』（1878年）13章「信用と銀行」（英語）', GB(33219), 15,
          'How does Jevons say banks use the money people leave with them? What is the risk if everyone asks for it back at once?', 'ジェヴォンズは、人があずけたお金を銀行がどう使うと言うか。みんなが一度に返してと言ったら、どんな危険があるか。'),
        tb('fin', '1.5', 'Markets and Participants', '1-5-markets-and-participants', 8, 'Which kinds of market participants are described? Where would a crypto exchange fit?', 'どんな市場の参加者が書かれているか。暗号資産の取引所はどこに入るか。'),
        tb('fin', '12.1', 'Overview of US Financial Markets', '12-1-overview-of-us-financial-markets', 31, 'What protections do regulated stock markets give investors? Which of them were missing at Mt. Gox and FTX?', '規制された株式市場は、投資する人にどんな守りをあたえるか。Mt.Gox や FTX になかったのはどれか。'),
        qp('fin', 12, RV, 15)),
      px: [['What is a crypto exchange?', 'A company where people buy and sell crypto, which usually holds the coins for its customers.', 'Most people do not hold their own keys.'],
        ['What happened at Mt. Gox in February 2014?', 'It stopped withdrawals and collapsed, saying about 850,000 bitcoins were missing.', 'Coins had been stolen over a long period.'],
        ['When did Mt. Gox repayments begin?', 'In 2024, about ten years after the collapse.', 'Some coins were later found.'],
        ['What went wrong at FTX in 2022?', 'Customer money was secretly used for risky bets; the exchange collapsed and its founder was sentenced to prison.', 'Ray found almost no proper controls.'],
        ['Explain "Not your keys, not your coins".', 'If a company holds your keys, the coins are really under its control, so you depend on its honesty and care.', 'Custody means trust.'],
        ['Compare an exchange collapse with a bank run.', 'In both, when people fear their money is not there, they rush to withdraw, and an institution that cannot pay everyone at once fails.', 'Bagehot and Jevons explain the bank side.']],
      pxj: [['暗号資産の取引所とは何か。', '人が暗号資産を売り買いする会社で、ふつうお客のためにコインをあずかる。', 'ほとんどの人は自分の鍵をもたない。'],
        ['2014年2月、Mt.Gox で何が起きたか。', '引き出しを止め、約85万ビットコインがないと言って破たんした。', 'コインは長いあいだぬすまれていた。'],
        ['Mt.Gox の返済が始まったのはいつか。', '破たんから約10年後の2024年。', 'のちに見つかったコインもあった。'],
        ['2022年、FTX で何がうまくいかなかったか。', 'お客のお金がひそかに危ない賭けに使われ、取引所は破たんし、創業者は刑務所に入る判決を受けた。', 'レイは、まともな管理がほとんどないことを見つけた。'],
        ['「自分の鍵でなければ、自分のコインではない」を説明する。', '会社が鍵をもつなら、コインは本当はその会社が動かせるので、その正直さと注意にたよることになる。', 'あずけることは、信じること。'],
        ['取引所の破たんを、銀行の取りつけとくらべる。', 'どちらも、お金がないかもしれないとおそれた人が引き出しに殺到し、一度に全員に払えない機関がつぶれる。', 'バジョットとジェヴォンズが銀行の側を説明する。']]
    },
    lbt8: {
      w: ['The halving cuts the miners’ reward in half every 210,000 blocks, roughly every four years.',
        'Because the reward keeps halving, the total can never go above 21 million bitcoins.',
        'As the reward shrinks, miners will depend more and more on payment fees, which is an open question for Bitcoin’s future.'],
      wj: ['半減期では、21万ブロックごと、だいたい4年ごとに、マイナーへのほうびが半分になる。',
        'ほうびが半分になり続けるので、合計は決して2100万ビットコインをこえない。',
        'ほうびが小さくなると、マイナーは支払いの手数料にますますたよる。それはビットコインの将来の、まだ答えの出ない問い。'],
      q: [['Why does a fixed supply not, by itself, guarantee that bitcoin keeps its value?', 'Value also needs people who want to use or hold it; scarcity alone does not create demand', ['Because the supply is not really fixed', 'Because governments set its value', 'Because miners can print more at any time'], 'Scarce things are valuable only if people want them.'],
        ['A country’s central bank creates a lot of new money during a crisis. A Bitcoin fan and a central banker argue. Which pair of arguments best matches this lecture?', 'Fan: a fixed supply protects savers from printing. Banker: a flexible supply can help in crises, while a fixed supply can make a currency unstable', ['Both agree that money should double every year', 'Fan: bitcoin can be printed too. Banker: central banks cannot create money', 'Both say supply does not matter'], 'The lecture compares fixed supply with the flexibility of central banks.']],
      qj: [['供給が決まっているだけでは、ビットコインが価値を保つとはかぎらないのはなぜ？', '価値には、使ったりもったりしたい人も必要で、少なさだけでは需要は生まれないから', ['本当は供給が決まっていないから', '政府が価値を決めるから', 'マイナーがいつでも多く刷れるから'], '少ないものは、人がほしがるときにだけ価値がある。'],
        ['ある国の中央銀行が、危機のときに新しいお金をたくさん作りました。ビットコインのファンと中央銀行の人が言い合います。この講にいちばん合う主張の組は？', 'ファン：決まった供給は、刷りすぎから預金を守る。中央銀行の人：動かせる供給は危機のときに役立ち、決まった供給は通貨を不安定にしうる', ['2人とも、お金は毎年2倍にすべきだと合意する', 'ファン：ビットコインも刷れる。中央銀行の人：中央銀行はお金を作れない', '2人とも、供給は関係ないと言う'], '講は、決まった供給と、中央銀行の柔軟さをくらべる。']],
      x: [['The reward was 50 bitcoins at first. What was it after the third halving, in 2020?', '6.25 bitcoins', ['25 bitcoins', '12.5 bitcoins', '3.125 bitcoins'], '50 → 25 (2012) → 12.5 (2016) → 6.25 (2020) → 3.125 (2024).'],
        ['Hume argued that more money in a country does not make it richer in the long run, only raises prices. Which side of today’s debate does this support most?', 'Those who say printing more money mainly raises prices, like many Bitcoin supporters', ['Those who say printing money always creates wealth', 'Those who say prices never change', 'Those who say money has no effect at all'], 'Hume’s "Of Money" links the quantity of money to prices.']],
      xj: [['ほうびは最初50ビットコインでした。3回目の半減期（2020年）のあとはいくつ？', '6.25ビットコイン', ['25ビットコイン', '12.5ビットコイン', '3.125ビットコイン'], '50 → 25（2012年）→ 12.5（2016年）→ 6.25（2020年）→ 3.125（2024年）。'],
        ['ヒュームは、国のお金がふえても長い目で見ればゆたかにはならず、値段が上がるだけだと論じました。今の議論のどちらの側をいちばん支える？', 'お金を多く刷ると、おもに値段が上がると言う側。多くのビットコイン支持者のように', ['お金を刷ると、いつも富が生まれると言う側', '値段は決して変わらないと言う側', 'お金にはまったく影響がないと言う側'], 'ヒュームの「貨幣について」は、お金の量を値段に結びつける。']],
      f: { tr: 'Make a small table of the block reward from 2009 to 2024 (start, each halving year, new reward). Then write two sentences: what the table shows about new supply, and one question it leaves open.',
        trj: '2009年から2024年までのブロックのほうびの小さな表を作る（始まり、半減期の年ごとの、新しいほうび）。次に2文書く：表が新しい供給について示すこと、表が残す問いを1つ。',
        tm: '2009: 50; 2012: 25; 2016: 12.5; 2020: 6.25; 2024: 3.125. The table shows that new supply shrinks by half every four years, so most bitcoins have already been created and the total approaches 21 million. It leaves open whether payment fees alone will pay miners enough to keep the network secure once the reward becomes tiny.',
        tmj: '2009年：50、2012年：25、2016年：12.5、2020年：6.25、2024年：3.125。表は、新しい供給が4年ごとに半分になり、ほとんどのビットコインがもう作られ、合計が2100万に近づくことを示す。ほうびがとても小さくなったあと、支払いの手数料だけで、ネットワークを守るのに足りるほどマイナーに払えるのか、という問いが残る。',
        refs: ['Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), section 6 "Incentive"', 'Bitcoin Wiki, "Controlled supply"', 'David Hume, "Of Money", Political Discourses (1752)'] },
      ...RD(src('Bitcoin Wiki, "Controlled supply"', 'Bitcoin Wiki「決められた供給」（英語）', WIKI('Controlled_supply'), 20,
          'Find the table of rewards. When is the last fraction of a bitcoin expected? Why is the total slightly below 21 million?', '報酬の表を見つける。ビットコインの最後のかけらはいつ生まれる見こみか。合計が2100万より少しだけ少ないのはなぜか。'),
        src('David Hume, "Of Money", in Political Discourses (1752)', 'デイヴィッド・ヒューム「貨幣について」『政治論集』（1752年、英語）', GB(59792), 35,
          'What does Hume say happens when a country’s money increases? Would he expect bitcoin’s fixed supply to make its users richer? Explain.', 'ヒュームは、国のお金がふえると何が起きると言うか。ビットコインの決まった供給は、使う人をゆたかにすると、かれは考えるだろうか。説明する。'),
        tb('mac', '15.3', 'How a Central Bank Executes Monetary Policy', '15-3-how-a-central-bank-executes-monetary-policy', 24, 'Which tools does a central bank use to change the money supply? Which of them could Bitcoin never use?', '中央銀行は、お金の量を変えるのにどんな道具を使うか。ビットコインが決して使えないのはどれか。'),
        tb('mac', '9.1', 'Tracking Inflation', '9-1-tracking-inflation', 16, 'How is inflation measured? Could you measure "inflation" in bitcoin terms? What would be strange about it?', 'インフレはどうはかるか。ビットコインで見た「インフレ」をはかれるか。何がふしぎになるか。'),
        qp('mac', 15, 'self-check-questions', 15)),
      px: [['What is the halving?', 'The cut in half of the miners’ block reward every 210,000 blocks, about every four years.', 'It is written into Bitcoin’s code.'],
        ['List the block rewards from 2009 to 2024.', '50, then 25 (2012), 12.5 (2016), 6.25 (2020) and 3.125 (2024).', 'Each halving cuts new supply in half.'],
        ['What is the maximum number of bitcoins, and when will the last fraction be created?', '21 million; the last tiny fractions around the year 2140.', 'The schedule is fixed.'],
        ['How is Bitcoin’s supply different from a central bank’s?', 'Bitcoin’s follows a fixed code schedule; a central bank can create more money when it decides it is needed.', 'Rules versus discretion.'],
        ['Give one argument for and one against a fixed supply.', 'For: no government can print it, like gold. Against: it can make a currency unstable and cannot respond to crises.', 'Scarcity alone does not create value.'],
        ['What will miners rely on as rewards shrink, and why is this an open question?', 'Payment fees; nobody yet knows if fees alone will pay enough to keep the network secure.', 'Security depends on miners being paid.']],
      pxj: [['半減期とは何か。', '21万ブロックごと、だいたい4年ごとに、マイナーのブロックのほうびが半分になること。', 'ビットコインのコードに書かれている。'],
        ['2009年から2024年までのブロックのほうびを書き出す。', '50、そして25（2012年）、12.5（2016年）、6.25（2020年）、3.125（2024年）。', '半減期のたびに、新しい供給が半分になる。'],
        ['ビットコインの最大の数はいくつで、最後のかけらはいつ生まれるか。', '2100万。最後の小さなかけらは2140年ごろ。', '予定は決まっている。'],
        ['ビットコインの供給は、中央銀行の供給とどうちがうか。', 'ビットコインはコードの決まった予定に従う。中央銀行は、必要だと決めればお金をふやせる。', '決まりか、判断か。'],
        ['決まった供給に賛成と反対の主張を1つずつ。', '賛成：金のように、どの政府も刷れない。反対：通貨を不安定にしうるし、危機に対応できない。', '少なさだけでは価値は生まれない。'],
        ['ほうびが小さくなると、マイナーは何にたよるか。それがまだ答えの出ない問いなのはなぜか。', '支払いの手数料。手数料だけで、ネットワークを守るのに足りるほど払えるか、まだだれもわからない。', '安全は、マイナーが払われることにかかっている。']]
    },
    lbt9: {
      w: ['After climbing close to 20,000 dollars in late 2017, bitcoin lost more than 80 percent within about a year.',
        'With no company profits or interest to anchor it, bitcoin’s price depends heavily on what people believe others will pay.',
        'An asset that can rise a lot can also fall a lot; the course explains risk and does not tell anyone to buy or sell.'],
      wj: ['2017年の終わりに2万ドル近くまで上がったあと、ビットコインは約1年で80%以上を失った。',
        '価値をつなぎとめる会社の利益や利子がないので、ビットコインの値段は、ほかの人がいくら払うと人々が信じるかに大きくよる。',
        '大きく上がりうるものは大きく下がりうる。この科目は危険を説明し、だれにも買え・売れとは言わない。'],
      q: [['Why does borrowed money make bitcoin’s swings bigger?', 'When prices fall, people who borrowed to buy may be forced to sell, which pushes prices down further; on the way up, borrowing adds extra buying', ['Borrowed money keeps prices fixed', 'Banks set the price of bitcoin', 'Borrowing only matters for houses'], 'Leverage adds fuel in both directions.'],
        ['A classmate says, "It has crashed four times and always come back, so it is safe to put all my savings in now." Using this lecture, what is the best reply?', 'Past recoveries do not guarantee future ones; an asset that can rise a lot can also fall a lot, so risking all savings is dangerous', ['That is correct, because history always repeats', 'Bitcoin can no longer fall', 'Only experts may buy bitcoin'], 'The general lesson is about risk, not a prediction.']],
      qj: [['借りたお金が、ビットコインの値動きを大きくするのはなぜ？', '値段が下がると、借りて買った人が売らされることがあり、値段がさらに下がる。上がるときは、借りたお金が買いをふやす', ['借りたお金が値段を一定にするから', '銀行がビットコインの値段を決めるから', '借金は家のときだけ関係するから'], 'てこ（借金）は、どちらの向きにも勢いを足す。'],
        ['クラスメートが「4回暴落して、いつももどった。だから今、貯金を全部入れても安全だ」と言います。この講を使った、いちばんよい答えは？', '過去にもどったことは、これからもどることを約束しない。大きく上がりうるものは大きく下がりうるので、貯金を全部かけるのは危ない', ['正しい。歴史はいつもくり返すから', 'ビットコインはもう下がらない', '専門家しかビットコインを買えない'], '一般的な教えは危険についてで、予想ではない。']],
      x: [['Mackay describes Dutch people in the 1630s selling houses and land to buy tulip bulbs. Which feature of a bubble does this show?', 'Prices driven by excitement and the belief that others will pay even more, far beyond any use value', ['Prices set by a government plan', 'Prices that never change', 'Bulbs that produced profits like a company'], 'A bubble is a rapid rise driven by excitement.'],
        ['An investment rises 400 percent in a year. What can you conclude about its risk from this fact alone?', 'Large rises often come with large possible falls, so the risk may be high', ['It is now risk-free', 'It will rise 400 percent again next year', 'Its price can no longer change'], 'Return and risk usually go together.']],
      xj: [['マッケイは、1630年代のオランダで、人々がチューリップの球根を買うために家や土地を売ったと書きます。これはバブルのどの特ちょうを示す？', '使い道の価値をはるかにこえて、興奮と「ほかの人がもっと払う」という思いで動く値段', ['政府の計画で決まる値段', '決して変わらない値段', '会社のように利益を生む球根'], 'バブルとは、興奮で動く急な値上がり。'],
        ['ある投資が1年で400%上がりました。この事実だけから、危険について何が言える？', '大きな値上がりには、大きな値下がりの可能性がともなうことが多いので、危険は高いかもしれない', ['もう危険はない', '来年も400%上がる', '値段はもう変わらない'], 'もうけと危険は、ふつういっしょに動く。']],
      f: { tr: 'Choose any asset that had a big boom and crash (tulips, a stock, a coin). Write four sentences: what pushed the price up, what made it fall, who was hurt most, and one rule you would follow to protect yourself.',
        trj: '大きな値上がりと暴落があった資産を1つ選ぶ（チューリップ、株、コイン）。4文書く：何が値段をおし上げたか、何が下げたか、だれがいちばん痛手を受けたか、自分を守るために従う決まりを1つ。',
        tm: 'In the Dutch tulip mania of the 1630s, prices rose because people saw neighbors getting rich and believed someone would always pay more. In early 1637 buyers suddenly stopped appearing, and prices collapsed within weeks. People who had sold houses or borrowed to buy bulbs late were hurt most. My rule: never put in money I need for daily life or borrowed money, however exciting the story.',
        tmj: '1630年代のオランダのチューリップ熱では、となりの人がお金もちになるのを見て、いつもだれかがもっと払うと信じたので値段が上がった。1637年のはじめ、急に買い手が現れなくなり、数週間で値段がくずれた。おそくに家を売ったり、借りたりして球根を買った人が、いちばん痛手を受けた。わたしの決まり：話がどんなにわくわくしても、暮らしに要るお金や借りたお金は決して入れない。',
        refs: ['Charles Mackay, Memoirs of Extraordinary Popular Delusions and the Madness of Crowds (1841), "The Tulipomania"', 'W. Stanley Jevons, Political Economy (1878), chapter "Credit Cycles"', 'Robert J. Shiller, Irrational Exuberance (2000)'] },
      ...RD(src('Charles Mackay, Memoirs of Extraordinary Popular Delusions and the Madness of Crowds (1841), chapter "The Tulipomania"', 'チャールズ・マッケイ『狂気とバブル（異常な大衆の妄想と群衆の狂気）』（1841年）「チューリップ熱」の章（英語）', GB(24518), 28,
          'Find two details that show excitement, not use, drove tulip prices. Historians now think Mackay exaggerated; which detail sounds most exaggerated to you?', '使い道ではなく興奮がチューリップの値段を動かしたことを示すところを2つ見つける。今の歴史家は、マッケイが大げさに書いたと考える。いちばん大げさに聞こえるのはどれか。'),
        src('W. Stanley Jevons, Political Economy (1878), chapter XIV "Credit Cycles"', 'W・スタンレー・ジェヴォンズ『経済学』（1878年）14章「信用の循環」（英語）', GB(33219), 22,
          'How does Jevons describe the stages of a boom and a crash? Match his stages to bitcoin’s 2017–2018 rise and fall.', 'ジェヴォンズは、好景気と暴落の段階をどう書くか。かれの段階を、ビットコインの2017〜2018年の上がり下がりにあてはめる。'),
        tb('fin', '15.1', 'Risk and Return to an Individual Asset', '15-1-risk-and-return-to-an-individual-asset', 26, 'How is risk measured in the section? Why would bitcoin show a large number on this measure?', '節では、危険をどうはかるか。この物差しで、ビットコインが大きな数を示すのはなぜか。'),
        tb('fin', '15.2', 'Risk and Return to Multiple Assets', '15-2-risk-and-return-to-multiple-assets', 12, 'What is diversification? Explain why putting all savings in one asset is riskier than spreading them.', '分散とは何か。貯金をすべて1つの資産に入れることが、分けるより危ない理由を説明する。'),
        tb('fin', '12.4', 'Historical Picture of Returns to Stocks', '12-4-historical-picture-of-returns-to-stocks', 12, 'How often have stock markets had large falls, and how long did recoveries take? What is different about bitcoin’s history?', '株式市場は、どれくらい大きな下げをくり返し、もどるのにどれくらいかかったか。ビットコインの歴史は何がちがうか。'),
        qp('fin', 15, RV, 15)),
      px: [['Describe two of bitcoin’s big crashes with years and sizes.', 'For example: in 2011 it fell by more than 90 percent; after late 2017 it lost more than 80 percent within about a year.', 'Falls of 70 percent or more also came in 2014 and 2022.'],
        ['Why is bitcoin’s price so volatile?', 'There are no profits or interest to anchor its value, so the price depends on beliefs about what others will pay.', 'News, fear, excitement and borrowed money push it.'],
        ['What is a bubble?', 'A rapid price rise driven by excitement and expectations of further rises rather than by underlying value.', 'Economists still argue about whether bitcoin is one.'],
        ['What happened in the Dutch tulip mania?', 'In the 1630s, tulip bulb prices rose to extreme levels and then collapsed in early 1637.', 'Mackay’s account is famous but partly exaggerated.'],
        ['State the general lesson of this lecture.', 'An asset that can rise a lot can also fall a lot.', 'The course explains risk; it does not tell you to buy or sell.'],
        ['Give one way a person can reduce the harm of a crash.', 'For example: diversify, never use borrowed money, and only risk money they could afford to lose.', 'From the finance reading.']],
      pxj: [['ビットコインの大きな暴落を2つ、年と大きさとともに書く。', 'たとえば：2011年に90%以上下がった。2017年の終わりのあと、約1年で80%以上を失った。', '70%以上の下げは、2014年と2022年にもあった。'],
        ['ビットコインの値動きがはげしいのはなぜか。', '価値をつなぎとめる利益や利子がないので、値段は、ほかの人がいくら払うかについての思いによるから。', 'ニュース、おそれ、興奮、借りたお金が動かす。'],
        ['バブルとは何か。', 'もとの価値ではなく、興奮と、もっと上がるという期待で起きる急な値上がり。', 'ビットコインがそうか、経済学者はまだ議論している。'],
        ['オランダのチューリップ熱では何が起きたか。', '1630年代にチューリップの球根の値段がとてつもなく上がり、1637年のはじめにくずれた。', 'マッケイの話は有名だが、一部は大げさ。'],
        ['この講の一般的な教えを書く。', '大きく上がりうるものは大きく下がりうる。', 'この科目は危険を説明し、買え・売れとは言わない。'],
        ['暴落の痛手を小さくする方法を1つ。', 'たとえば：分散する、借りたお金を決して使わない、失っても困らないお金だけをかける。', '金融の読み物から。']]
    },
    lbt10: {
      w: ['Silk Road was a hidden website that sold illegal drugs from 2011 to 2013 and accepted only bitcoin.',
        'Bitcoin is pseudonymous: payments link addresses, not names, but every payment is public and permanent.',
        'Investigators traced the Colonial Pipeline ransom on the public ledger and recovered most of it.'],
      wj: ['シルクロードは、2011年から2013年まで違法な薬物を売り、ビットコインだけを受けとった、かくれたウェブサイト。',
        'ビットコインは仮名：支払いは名前ではなくアドレスを結ぶが、どの支払いも公開で、永遠に残る。',
        '捜査する人は、コロニアル・パイプラインの身代金を公開の帳簿でたどり、ほとんどを取りもどした。'],
      q: [['Why can one link between an address and a real person reveal so much?', 'Because every past and future payment of that address is public, the link exposes the whole payment history', ['Because the link deletes the coins', 'Because addresses change every second', 'Because only banks can read the ledger'], 'Pseudonymity breaks once an address is tied to an identity.'],
        ['Jun uses the same bitcoin address for his salary, his rent and a gift to a friend. His landlord learns that address. What can the landlord now see?', 'All payments to and from that address, including his salary and the gift', ['Only the rent payment', 'Nothing, because bitcoin is anonymous', 'Only his name'], 'Reusing one address lets anyone who knows it follow all your payments.']],
      qj: [['アドレスと本物の人のつながりが1つわかるだけで、とても多くがわかるのはなぜ？', 'そのアドレスの過去と未来の支払いがすべて公開なので、つながりで支払いの歴史がまるごとわかるから', ['つながりがコインを消すから', 'アドレスが毎秒変わるから', '銀行しか帳簿を読めないから'], '仮名は、アドレスが身元と結びつくとくずれる。'],
        ['ジュンは、給料、家賃、友だちへのプレゼントに、同じビットコインのアドレスを使っています。大家さんがそのアドレスを知りました。大家さんに今、何が見える？', 'そのアドレスへの、またそこからのすべての支払い。給料やプレゼントもふくむ', ['家賃の支払いだけ', 'ビットコインは匿名なので何も見えない', 'かれの名前だけ'], '同じアドレスを使い回すと、それを知る人はあなたの支払いをすべて追える。']],
      x: [['Meiklejohn and her colleagues traced payments by grouping addresses. What made this possible?', 'Patterns in public transactions, such as addresses spent together, reveal which addresses probably belong to the same user, and some users are known services like exchanges', ['They hacked every wallet', 'Bitcoin publishes users’ names', 'Exchanges sent them all passwords'], 'Public data plus clever grouping can reveal identities.'],
        ['Why can a public ledger "protect privacy poorly while making some crimes easier to track"?', 'Because everything is visible to everyone forever, ordinary users lose privacy, but investigators can also follow criminal payments', ['Because it hides everything from police', 'Because only criminals can read it', 'Because it deletes old payments'], 'Transparency cuts both ways.']],
      xj: [['メイクルジョンらは、アドレスをまとめて支払いを追いました。それができたのはなぜ？', '公開の取引の型、たとえばいっしょに使われるアドレスから、どのアドレスがたぶん同じ人のものかがわかり、取引所のように身元のわかる利用者もいるから', ['すべての財布をハッキングしたから', 'ビットコインが利用者の名前を公開するから', '取引所がすべてのパスワードを送ったから'], '公開のデータと、うまいまとめ方で、身元が明らかになりうる。'],
        ['公開の帳簿が「プライバシーはあまり守らないのに、いくつかの犯罪は追いやすくする」のはなぜ？', 'すべてがみんなに永遠に見えるので、ふつうの利用者はプライバシーを失うが、捜査する人も犯罪の支払いを追えるから', ['警察からすべてをかくすから', '犯罪者しか読めないから', '古い支払いを消すから'], '見えることは、両方に働く。']],
      f: { tr: 'Write a short dialogue (six lines) between a privacy activist and a police officer about whether public ledgers are good for society. Each should make two real points from this lecture and listen to the other once.',
        trj: 'プライバシーを守る活動をする人と警察官の、短い会話（6行）を書く。公開の帳簿は社会によいか。それぞれがこの講から本当の論点を2つ出し、1回は相手の話を受けとめる。',
        tm: 'Activist: A public ledger shows everyone’s payments forever; one leak can expose your whole financial life. Officer: But that same openness let us trace and recover most of the Colonial Pipeline ransom. Activist: I agree that helps against crime, but ordinary people buying medicine or giving donations deserve privacy too. Officer: Fair; we only see names when an exchange or a mistake links an address to a person. Activist: Then rules should limit who can request that link and why. Officer: That seems reasonable, if courts check each request.',
        tmj: '活動家：公開の帳簿は、みんなの支払いを永遠に見せる。1つもれれば、お金の暮らしがまるごとわかってしまう。警察官：でも同じ公開のおかげで、コロニアル・パイプラインの身代金のほとんどを追って取りもどせた。活動家：それが犯罪に役立つのはみとめる。でも、薬を買ったり寄付をしたりするふつうの人にもプライバシーは要る。警察官：もっともだ。名前がわかるのは、取引所や本人のミスでアドレスが人と結びついたときだけだ。活動家：それなら、だれが、なぜそのつながりを求められるかを決まりで限るべきだ。警察官：裁判所がひとつひとつ確かめるなら、それはもっともだと思う。',
        refs: ['Sarah Meiklejohn and others, "A Fistful of Bitcoins: Characterizing Payments Among Men with No Names", Internet Measurement Conference (2013)', 'Satoshi Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System" (2008), section 10 "Privacy"', 'Bitcoin Wiki, "Privacy"'] },
      ...RD(src('Sarah Meiklejohn, Marjori Pomarole, Grant Jordan, Kirill Levchenko, Damon McCoy, Geoffrey M. Voelker and Stefan Savage, "A Fistful of Bitcoins: Characterizing Payments Among Men with No Names" (2013), sections "Introduction", "Bitcoin Background", "Account Clustering Heuristics" and "Conclusions"', 'セーラ・メイクルジョンほか「ひとにぎりのビットコイン：名前のない者たちの支払いを調べる」（2013年）「はじめに」「ビットコインの背景」「アカウントをまとめる手がかり」「結論」の節（英語）', 'https://cseweb.ucsd.edu/~smeiklejohn/files/imc13.pdf', 54,
          'How did the researchers learn which addresses belonged to known services? What did they conclude about anonymity?', '研究者は、どのアドレスが身元のわかるサービスのものかを、どうやって知ったか。匿名について何と結論したか。'),
        src('Bitcoin Wiki, "Privacy", sections from the start through "Address reuse"', 'Bitcoin Wiki「プライバシー」はじめから「アドレスの使い回し」まで（英語）', WIKI('Privacy'), 27,
          'Why does address reuse harm privacy? Give one example from the page.', 'アドレスの使い回しがプライバシーをそこなうのはなぜか。ページから例を1つ。'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, part "Anonymity and Privacy"', '14-2-cybersecurity-deep-dive', 20, 'What is the difference between anonymity and privacy in this part? Which one does Bitcoin offer, and how much?', 'この部分での匿名とプライバシーのちがいは何か。ビットコインはどちらを、どれくらいあたえるか。'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, part "Zero-Knowledge Proofs"', '14-2-cybersecurity-deep-dive', 8, 'What can a zero-knowledge proof show without revealing? How might it help payments stay private?', 'ゼロ知識証明は、何を明かさずに何を示せるか。支払いのプライバシーにどう役立ちうるか。'),
        qp('cs', 14, 'thought-provokers', 15)),
      px: [['What does "pseudonymous" mean for bitcoin?', 'Payments are linked to addresses, not names, but every payment is recorded publicly forever.', 'Not the same as anonymous.'],
        ['What was Silk Road, and what happened to its founder?', 'A hidden website selling illegal drugs for bitcoin (2011–2013); its founder was sentenced to life in 2015 and pardoned in 2025.', 'Investigators found him partly through his own online mistakes.'],
        ['How can investigators link an address to a person?', 'For example, through an exchange that checks identity, or through a mistake that reveals the address together with a name.', 'One link exposes the whole history.'],
        ['What happened after the Colonial Pipeline ransom in 2021?', 'The company paid about 4.4 million dollars in bitcoin, and weeks later the US government traced and recovered most of it.', 'The ledger made the trail visible.'],
        ['What did the "Fistful of Bitcoins" study show?', 'By grouping addresses and knowing some services’ addresses, researchers could follow money flows, so bitcoin is far from anonymous.', 'Published in 2013.'],
        ['Give one good habit for privacy on a public ledger.', 'For example: use a new address for each payment received, instead of reusing one address.', 'From the Bitcoin Wiki reading.']],
      pxj: [['ビットコインの「仮名」とはどういう意味か。', '支払いは名前ではなくアドレスに結びつくが、どの支払いも公開で永遠に記録される。', '匿名と同じではない。'],
        ['シルクロードとは何で、創業者はどうなったか。', 'ビットコインで違法な薬物を売るかくれたウェブサイト（2011〜2013年）。創業者は2015年に終身刑の判決を受け、2025年に恩赦を受けた。', '捜査する人は、本人のネットでのミスも手がかりにした。'],
        ['捜査する人は、アドレスと人をどう結びつけられるか。', 'たとえば、身元を確かめる取引所を通して、またはアドレスと名前がいっしょにもれるミスから。', '1つのつながりで、歴史がまるごとわかる。'],
        ['2021年のコロニアル・パイプラインの身代金のあと、何が起きたか。', '会社は約440万ドルをビットコインで払い、数週間後、アメリカ政府がそのほとんどをたどって取りもどした。', '帳簿がお金の道すじを見せた。'],
        ['「ひとにぎりのビットコイン」の研究は何を示したか。', 'アドレスをまとめ、いくつかのサービスのアドレスを知ることで、研究者はお金の流れを追えた。ビットコインは匿名からはほど遠い。', '2013年に発表された。'],
        ['公開の帳簿でプライバシーを守るよい習慣を1つ。', 'たとえば：1つのアドレスを使い回さず、受けとる支払いごとに新しいアドレスを使う。', 'Bitcoin Wiki の読み物から。']]
    },
    lbt11: {
      w: ['In September 2021, El Salvador made bitcoin legal tender alongside the US dollar, the first country to do so.',
        'Surveys found that few people kept using bitcoin regularly; many spent the bonus and went back to dollars.',
        'Money needs more than a law: people must trust it and find it useful, which is why El Salvador made acceptance voluntary in 2025.'],
      wj: ['2021年9月、エルサルバドルは、アメリカ・ドルとならんでビットコインを法定通貨にした。そうした最初の国。',
        '調査では、使い続けた人はわずかだった。多くはボーナスを使ってドルにもどった。',
        'お金には法律だけでは足りない。人が信じ、役立つと思う必要がある。だからエルサルバドルは2025年に、受けとりを自由にした。'],
      q: [['Why did a law requiring shops to accept bitcoin not make people use it?', 'People worried about price swings and technical problems and already had a stable money they trusted, the US dollar', ['Bitcoin could not be sent by phone', 'The law was never passed', 'Banks refused to open accounts for anyone'], 'Legal tender status cannot force trust or usefulness.'],
        ['Country X wants its own new digital currency to replace the dollar overnight. Using this lecture, which advice is best?', 'Test whether people trust and find it useful first; a law alone will not make people use it, and price swings can hurt savers', ['Pass a law, and everyone will use it immediately', 'Ban the dollar on the same day', 'Give a bonus, and success is guaranteed'], 'El Salvador shows that money needs trust and usefulness, not only law.']],
      qj: [['店にビットコインの受けとりを義務づける法律ができても、人が使わなかったのはなぜ？', '値動きや技術の問題が心配で、すでに信じている安定したお金、アメリカ・ドルがあったから', ['ビットコインは電話で送れなかったから', '法律が通らなかったから', '銀行がだれにも口座を開かなかったから'], '法定通貨にしても、信頼や役立つことは強制できない。'],
        ['X 国が、ドルを一晩で自国の新しいデジタル通貨におきかえたいと思っています。この講を使うと、いちばんよい助言は？', 'まず、人が信じ、役立つと思うかをためす。法律だけでは使われず、値動きは預金する人を傷つけうる', ['法律を通せば、みんなすぐに使う', '同じ日にドルを禁止する', 'ボーナスを配れば、かならず成功する'], 'エルサルバドルは、お金には法律だけでなく信頼と役立つことが要ると示す。']],
      x: [['El Salvador already used the US dollar before 2021. What did that mean for its own monetary policy, according to the textbook’s discussion of using another country’s currency?', 'It had no control over interest rates, which are set by the US Federal Reserve', ['It could print as many dollars as it liked', 'It controlled the US Federal Reserve', 'It had no money at all'], 'A country that uses another’s currency gives up its own monetary policy, as the textbook notes for Ecuador.'],
        ['China banned bitcoin trading and mining in 2021 while El Salvador embraced it. What does the contrast show?', 'Governments choose very different paths, from adoption to bans, reflecting different worries about control, stability and crime', ['All governments agree about bitcoin', 'Bans make bitcoin disappear worldwide', 'Laws have no effect on money'], 'Countries responded in opposite ways.']],
      xj: [['エルサルバドルは2021年より前からアメリカ・ドルを使っていました。教科書の、ほかの国の通貨を使うことについての話によると、それは自国のお金の政策にとって何を意味した？', '金利を決める力がなかった。金利はアメリカの連邦準備制度が決めるから', ['好きなだけドルを刷れた', 'アメリカの連邦準備制度を動かせた', 'お金がまったくなかった'], 'ほかの国の通貨を使う国は、自分のお金の政策を手ばなす。教科書はエクアドルの例をあげる。'],
        ['2021年、中国はビットコインの取引と採掘を禁止し、エルサルバドルは受け入れました。この対比は何を示す？', '政府は、受け入れから禁止まで、まったくちがう道を選ぶ。管理、安定、犯罪についての心配がちがうから', ['すべての政府がビットコインについて合意している', '禁止すると、ビットコインは世界から消える', '法律はお金に影響しない'], '国々は反対の向きに対応した。']],
      f: { tr: 'Write a one-paragraph memo (five sentences) to a finance minister of a small country considering bitcoin as legal tender. Use at least two lessons from El Salvador and give a clear recommendation.',
        trj: 'ビットコインを法定通貨にしようと考えている小さな国の財務大臣に、1段落（5文）のメモを書く。エルサルバドルの教えを2つ以上使い、はっきりした提案をする。',
        tm: 'El Salvador made bitcoin legal tender in 2021 to include people without bank accounts and cut the cost of remittances. In practice, few people kept using it, because prices swing and most families already trusted the dollar. International lenders warned about risks to public finances, and in 2025 the law was changed to make acceptance voluntary. I recommend not giving bitcoin legal tender status; instead, lower remittance costs by improving existing payment systems and allow private use under clear consumer protection rules. If you test anything, start with a small pilot and measure real use before any law.',
        tmj: 'エルサルバドルは2021年、銀行口座のない人をふくめ、海外からの送金の費用を下げるために、ビットコインを法定通貨にした。実際には、値動きがあり、多くの家族がすでにドルを信じていたので、使い続けた人はわずかだった。国際的な貸し手は国の財政への危険を警告し、2025年に法律は変わって受けとりは自由になった。わたしは、ビットコインを法定通貨にしないことを提案する。かわりに、今ある支払いのしくみを良くして送金の費用を下げ、わかりやすい利用者保護の決まりのもとで民間の利用をみとめる。何かをためすなら、小さなこころみから始め、法律の前に本当の利用をはかる。',
        refs: ['International Monetary Fund, "El Salvador: Staff Concluding Statement of the 2021 Article IV Mission" (2021)', 'International Monetary Fund, Press Release No. 22/13 (2022) and No. 25/043 (2025)', 'Fernando Alvarez, David Argente and Diana Van Patten, "Are Cryptocurrencies Currencies? Bitcoin as Legal Tender in El Salvador", NBER Working Paper 29968 (2022)'] },
      ...RD(src('International Monetary Fund, "El Salvador: Staff Concluding Statement of the 2021 Article IV Mission" (22 November 2021)', '国際通貨基金「エルサルバドル：2021年の4条協議の職員の結びの声明」（2021年11月22日、英語）', 'https://www.imf.org/en/News/Articles/2021/11/22/mcs-el-salvador-staff-concluding-statement-of-the-2021-article-iv-mission', 9,
          'Which risks of the Bitcoin law did the IMF staff name? Sort them into risks for people and risks for the government.', 'IMF の職員は、ビットコインの法律のどんな危険をあげたか。人々にとっての危険と、政府にとっての危険に分ける。'),
        src('International Monetary Fund, Press Release No. 22/13, "IMF Executive Board Concludes 2021 Article IV Consultation with El Salvador" (25 January 2022)', '国際通貨基金 プレスリリース 22/13「IMF 理事会、エルサルバドルとの2021年の4条協議を終える」（2022年1月25日、英語）', 'https://www.imf.org/en/news/articles/2022/01/25/pr2213-el-salvador-imf-executive-board-concludes-2021-article-iv-consultation', 9,
          'What did the Board urge El Salvador to do about bitcoin? What reasons did it give?', '理事会は、ビットコインについてエルサルバドルに何をするよう求めたか。どんな理由をあげたか。'),
        src('International Monetary Fund, Press Release No. 25/043 (26 February 2025) and No. 25/069 (19 March 2025) on El Salvador', '国際通貨基金 プレスリリース 25/043（2025年2月26日）と 25/069（2025年3月19日）エルサルバドルについて（英語）', 'https://www.imf.org/en/news/articles/2025/02/26/pr25043-el-salvador-imf-approves-new-40-month-us1-bn-eff-arr', 12,
          'Which legal changes about bitcoin were "prior actions" for the loan? What does the March release say about how much bitcoin was actually used?', 'ビットコインについてのどんな法の変更が、貸し付けの「前もっての行動」だったか。3月のリリースは、ビットコインが実際にどれくらい使われたと言うか。'),
        tb('mac', '16.4', 'Exchange Rate Policies', '16-4-exchange-rate-policies', 25, 'What does a country give up when it uses another country’s currency, as Ecuador does with the dollar? How does this apply to El Salvador?', 'エクアドルがドルを使うように、ほかの国の通貨を使うと、国は何を手ばなすか。エルサルバドルにどうあてはまるか。'),
        tb('mac', '14.2', 'Measuring Money: Currency, M1, and M2', '14-2-measuring-money-currency-m1-and-m2', 9, 'Would bitcoin held by Salvadorans count in M1 or M2? Explain why or why not.', 'エルサルバドルの人がもつビットコインは、M1 や M2 に入るか。理由を説明する。'),
        tb('fin', '3.5', 'Foreign Exchange Rates', '3-5-foreign-exchange-rates', 8, 'A worker abroad sends money home. How do exchange rates and fees affect what the family receives?', '海外で働く人が家にお金を送る。為替レートと手数料は、家族が受けとる額にどう影響するか。'),
        qp('mac', 16, CT, 15), qp('mac', 16, RV, 15)),
      px: [['What did El Salvador do in September 2021?', 'It made bitcoin legal tender alongside the US dollar, the first country to do so.', 'Businesses were required to accept it.'],
        ['What reasons did the government give?', 'To help people without bank accounts and to lower the cost of money sent home by family members abroad.', 'Remittances are a large part of the economy.'],
        ['What did surveys find about use?', 'Few people kept using bitcoin regularly; many spent the bonus and returned to dollars.', 'Price swings and technical problems worried them.'],
        ['What changed in early 2025, and why?', 'As part of a loan agreement with the IMF, the law was changed so that businesses no longer had to accept bitcoin.', 'Acceptance became voluntary.'],
        ['How did China respond to bitcoin in 2021?', 'It banned bitcoin trading and mining.', 'The opposite path from El Salvador.'],
        ['What do these experiments teach about money?', 'Money needs more than a law; people must trust it and find it useful.', 'Legal tender is not enough.']],
      pxj: [['2021年9月、エルサルバドルは何をしたか。', 'アメリカ・ドルとならんで、ビットコインを法定通貨にした。そうした最初の国。', '店は受けとりを義務づけられた。'],
        ['政府はどんな理由をあげたか。', '銀行口座のない人を助け、海外で働く家族が家に送るお金の費用を下げるため。', '送金は経済の大きな部分をしめる。'],
        ['調査では、利用について何がわかったか。', '使い続けた人はわずかで、多くはボーナスを使ってドルにもどった。', '値動きと技術の問題が心配された。'],
        ['2025年のはじめに何が変わり、なぜか。', 'IMF との貸し付けの合意の一部として法律が変わり、店はもうビットコインを受けとらなくてよくなった。', '受けとりは自由になった。'],
        ['2021年、中国はビットコインにどう対応したか。', 'ビットコインの取引と採掘を禁止した。', 'エルサルバドルと反対の道。'],
        ['これらの試みは、お金について何を教えるか。', 'お金には法律だけでは足りず、人が信じ、役立つと思う必要がある。', '法定通貨というだけでは足りない。']]
    },
    lbt12: {
      w: ['An ETF is a fund that holds assets and can be bought and sold on an ordinary stock market, like a share.',
        'The regulator approved spot bitcoin ETFs on January 10, 2024, after a court ruled in 2023 that one rejection had not been properly explained.',
        'The irony: a system designed to avoid financial middlemen is now often held through them.'],
      wj: ['ETF は、資産をもち、株のように、ふつうの株式市場で売り買いできるファンド。',
        '2023年に裁判所が、ある却下の説明が足りないと判断したあと、監督機関は2024年1月10日に現物ビットコイン ETF を認めた。',
        '皮肉なのは、金融の仲介役をさけるために作られたしくみが、今では多くの場合その仲介役を通してもたれていること。'],
      q: [['Why did the court decision in 2023 matter for the ETF approval?', 'The court said the regulator had treated similar products differently without a good explanation, so it had to reconsider', ['The court approved all ETFs itself', 'The court banned bitcoin', 'The court said ETFs were illegal'], 'An agency must treat like cases alike and explain its decisions.'],
        ['Sora’s parents want some exposure to bitcoin but are afraid of losing a private key. What does the ETF change for them, and what does it not change?', 'They can hold it through an ordinary investment account without handling keys, but the price can still swing just as much', ['It removes all price risk', 'It makes bitcoin a bank deposit with insurance', 'It lets them mine bitcoin at home'], 'The ETF solves key handling, not volatility.']],
      qj: [['2023年の裁判所の判断が、ETF の承認に大事だったのはなぜ？', '裁判所は、監督機関が、よく似た商品をきちんとした説明なしにちがうあつかいをしたと言い、考えなおさせたから', ['裁判所が自分ですべての ETF を認めたから', '裁判所がビットコインを禁止したから', '裁判所が ETF は違法だと言ったから'], '役所は、よく似たものを同じようにあつかい、判断を説明しなければならない。'],
        ['ソラの両親は、ビットコインに少しふれたいけれど、秘密鍵をなくすのがこわいと思っています。ETF で両親にとって変わることと、変わらないことは？', '鍵をあつかわずに、ふつうの投資の口座でもてるが、値動きは同じように大きいまま', ['値段の危険がすべてなくなる', 'ビットコインが保険つきの銀行預金になる', '家でビットコインを掘れる'], 'ETF は鍵のあつかいを解くが、値動きは解かない。']],
      x: [['For about ten years, the US regulator rejected bitcoin ETF proposals. What were its main worries?', 'Price manipulation in bitcoin markets and protecting investors', ['That ETFs were too cheap', 'That bitcoin had too few users', 'That stock markets would close'], 'The regulator cited manipulation and investor protection.'],
        ['Within months of approval, bitcoin ETFs held tens of billions of dollars. What does this show about who owns bitcoin?', 'Large financial firms now hold a big share on behalf of ordinary investors, changing who owns bitcoin and how', ['Only early miners own bitcoin', 'Satoshi bought the ETFs', 'Nobody uses ETFs'], 'The ETF changed who owns bitcoin and how.']],
      xj: [['約10年のあいだ、アメリカの監督機関はビットコイン ETF の申請を却下しました。おもな心配は何だった？', 'ビットコインの市場での値段のあやつりと、投資する人の保護', ['ETF が安すぎること', 'ビットコインの利用者が少なすぎること', '株式市場が閉まること'], '監督機関は、あやつりと投資する人の保護をあげた。'],
        ['承認から数か月で、ビットコイン ETF は何百億ドルももつようになりました。これは、だれがビットコインをもつかについて何を示す？', '大きな金融会社が、ふつうの投資する人にかわって大きな部分をもつようになり、だれがどうもつかが変わった', ['最初のマイナーしかもっていない', 'サトシが ETF を買った', 'だれも ETF を使わない'], 'ETF は、だれがどうビットコインをもつかを変えた。']],
      f: { tr: 'Make a two-column table: "holding bitcoin yourself" and "holding a bitcoin ETF". Compare them on four points: keys, fees, who you trust, and price risk. Then write one sentence on the irony in this lecture.',
        trj: '2列の表を作る：「ビットコインを自分でもつ」と「ビットコイン ETF をもつ」。4つの点でくらべる：鍵、手数料、だれを信じるか、値段の危険。次に、この講の皮肉について1文書く。',
        tm: 'Keys: yourself, you must guard the private key / ETF, the fund’s custodian holds the keys. Fees: yourself, small network fees / ETF, a yearly management fee. Trust: yourself, mainly your own care / ETF, the fund company, its custodian and regulators. Price risk: the same in both, because the ETF follows bitcoin’s price. The irony is that a system created to avoid trusted middlemen is now widely held through them.',
        tmj: '鍵：自分でもつと秘密鍵を自分で守る／ETF はファンドのあずかり手が鍵をもつ。手数料：自分でもつと小さなネットワークの手数料／ETF は毎年の運用の手数料。信頼：自分でもつとおもに自分の注意／ETF はファンドの会社、あずかり手、監督機関。値段の危険：ETF はビットコインの値段に従うので、どちらも同じ。皮肉なのは、信頼される仲介役をさけるために作られたしくみが、今では広くその仲介役を通してもたれていること。',
        refs: ['Grayscale Investments, LLC v. Securities and Exchange Commission, No. 22-1142 (D.C. Cir. 29 August 2023)', 'US Securities and Exchange Commission, approval orders for spot bitcoin exchange-traded products (10 January 2024)'] },
      ...RD(src('US Court of Appeals for the D.C. Circuit, Grayscale Investments, LLC v. Securities and Exchange Commission, No. 22-1142, opinion of 29 August 2023', 'アメリカ連邦控訴裁判所（コロンビア特別区巡回区）グレースケール対証券取引委員会 22-1142 の判決（2023年8月29日、英語）', 'https://www.govinfo.gov/content/pkg/USCOURTS-caDC-22-01142/pdf/USCOURTS-caDC-22-01142-0.pdf', 45,
          'What did Grayscale ask for, and why did the court say the SEC’s rejection was not reasonable? Use the court’s phrase about treating "like cases alike".', 'グレースケールは何を求め、裁判所はなぜ SEC の却下が理にかなわないと言ったか。「似たものを同じように」という裁判所のことばを使う。'),
        tb('fin', '1.7', 'Financial Instruments', '1-7-financial-instruments', 11, 'Where would an ETF fit among the instruments described? What makes it different from holding the asset directly?', '書かれている金融商品のうち、ETF はどこに入るか。資産を直接もつことと何がちがうか。'),
        tb('fin', '1.3', 'Importance of Data and Technology', '1-3-importance-of-data-and-technology', 9, 'How has technology changed who can invest and how? Connect one example to bitcoin ETFs.', '技術は、だれが、どう投資できるかをどう変えたか。例を1つ、ビットコイン ETF と結びつける。'),
        tb('fin', '11.5', 'Efficient Markets', '11-5-efficient-markets', 4, 'What does it mean for a market to be efficient? Why would price manipulation worry a regulator?', '市場が効率的とはどういうことか。値段のあやつりが監督機関を心配させるのはなぜか。'),
        tb('mac', '4.3', 'The Market System as an Efficient Mechanism for Information', '4-3-the-market-system-as-an-efficient-mechanism-for-information', 11, 'How do prices carry information? What happens to that information if a few traders can push the price?', '値段はどう情報を運ぶか。少数の取引する人が値段をおし動かせるなら、その情報はどうなるか。'),
        qp('fin', 1, RV, 15), qp('fin', 11, RV, 15)),
      px: [['What is an ETF?', 'A fund that holds assets and can be bought and sold on an ordinary stock market, like a share of a company.', 'Exchange-traded fund.'],
        ['Who first applied for a US bitcoin ETF, and when?', 'The Winklevoss twins, in 2013.', 'Their proposal was rejected.'],
        ['Why did the regulator reject bitcoin ETFs for years?', 'It worried about price manipulation and investor protection.', 'Many proposals were rejected.'],
        ['What happened in 2023 and on January 10, 2024?', 'A court ruled that one rejection had not been properly explained; then the regulator approved several spot bitcoin ETFs.', 'Large asset managers launched them.'],
        ['What does an ETF change for an ordinary investor?', 'They can get exposure to bitcoin through an ordinary investment account, without handling keys.', 'Price risk remains.'],
        ['Explain the irony in this lecture.', 'Bitcoin was designed to avoid financial middlemen, but many people now hold it through them.', 'The ETF changed who owns bitcoin and how.']],
      pxj: [['ETF とは何か。', '資産をもち、会社の株のように、ふつうの株式市場で売り買いできるファンド。', '上場投資信託。'],
        ['アメリカで最初にビットコイン ETF を申請したのはだれで、いつか。', 'ウィンクルボス兄弟、2013年。', 'その申請は却下された。'],
        ['監督機関が何年もビットコイン ETF を却下したのはなぜか。', '値段のあやつりと、投資する人の保護を心配したから。', '多くの申請が却下された。'],
        ['2023年と、2024年1月10日に何が起きたか。', '裁判所が、ある却下の説明が足りないと判断し、そのあと監督機関がいくつもの現物ビットコイン ETF を認めた。', '大きな資産運用会社が始めた。'],
        ['ETF は、ふつうの投資する人にとって何を変えるか。', '鍵をあつかわずに、ふつうの投資の口座でビットコインにふれられる。', '値段の危険は残る。'],
        ['この講の皮肉を説明する。', 'ビットコインは金融の仲介役をさけるために作られたが、今では多くの人がその仲介役を通してもっている。', 'ETF は、だれがどうビットコインをもつかを変えた。']]
    },
    lbt13: {
      w: ['A stablecoin is a digital token designed to stay worth one dollar, usually by claiming to hold dollars or safe assets in reserve.',
        'TerraUSD relied on computer rules and a sister token, Luna; when people rushed to sell in May 2022, both fell to almost nothing within days.',
        'The word "stable" is a promise, so you must ask what stands behind it.'],
      wj: ['ステーブルコインは、1ドルの価値を保つよう作られたデジタルのトークン。ふつう、ドルや安全な資産を準備としてもつと言う。',
        'テラUSD は、コンピュータの決まりと、姉妹のトークンのルナにたよった。2022年5月に売りが殺到すると、どちらも数日でほとんどゼロになった。',
        '「安定」ということばは約束なので、その後ろに何があるかを問わなければならない。'],
      q: [['Why was TerraUSD more fragile than a stablecoin fully backed by safe dollar assets?', 'Its value depended on confidence in its sister token, Luna, so when confidence fell, selling made both fall together', ['It had more dollars in reserve', 'It was printed by a central bank', 'Its price was set by law'], 'An algorithmic link can turn a loss of confidence into a spiral.'],
        ['A new coin offers 19 percent yearly interest and promises to be "always worth one dollar". What should a careful saver ask first?', 'What assets back the coin, who checks them, and where the high interest comes from', ['How beautiful the website is', 'Whether the founder is famous', 'Whether friends have already bought it'], 'Ask what stands behind the promise; very high interest is a warning sign.']],
      qj: [['テラUSD が、安全なドルの資産で完全に裏づけられたステーブルコインより、もろかったのはなぜ？', '価値が姉妹のトークンのルナへの信頼にかかっていたので、信頼が落ちると、売りで両方がいっしょに下がったから', ['準備のドルがもっと多かったから', '中央銀行が刷ったから', '値段が法律で決まっていたから'], 'プログラムによるつながりは、信頼の低下を、らせんのような下落に変えうる。'],
        ['新しいコインが、年19%の利子と「いつも1ドルの価値」を約束しています。注意深く預金する人が、まず聞くべきことは？', 'どんな資産がコインを裏づけ、だれがそれを確かめ、高い利子はどこから来るのか', ['ウェブサイトがどれくらいきれいか', '創業者が有名か', '友だちがもう買ったか'], '約束の後ろに何があるかを問う。とても高い利子は警告のしるし。']],
      x: [['How is a run on a stablecoin like a bank run?', 'When people doubt they will get a full dollar back, they rush to redeem or sell first, and the issuer may not be able to pay everyone', ['It is the opposite of a bank run', 'Runs only happen to cash', 'A run makes the coin worth more'], 'Both depend on confidence that the money is there.'],
        ['Many central banks are testing digital versions of their own currencies (CBDCs). How is a CBDC different from a private stablecoin?', 'A CBDC would be a direct claim on the central bank, while a stablecoin is a claim on a private company and its reserves', ['They are exactly the same', 'A CBDC is mined like bitcoin', 'A stablecoin is issued by the central bank'], 'Who stands behind the money is the key difference.']],
      xj: [['ステーブルコインの取りつけは、銀行の取りつけとどう似ている？', 'まるまる1ドルもどるかうたがうと、人は先に換金したり売ったりしようと殺到し、発行する者が全員に払えなくなることがある', ['銀行の取りつけの反対', '取りつけは現金にしか起きない', '取りつけでコインの価値が上がる'], 'どちらも、お金がそこにあるという信頼にかかっている。'],
        ['多くの中央銀行が、自国通貨のデジタル版（CBDC）をためしています。CBDC は、民間のステーブルコインとどうちがう？', 'CBDC は中央銀行への直接の請求権になるが、ステーブルコインは民間の会社とその準備への請求権', ['まったく同じ', 'CBDC はビットコインのように掘る', 'ステーブルコインは中央銀行が発行する'], 'だれがお金の後ろにいるかが、いちばんのちがい。']],
      f: { tr: 'Write a short "warning label" (five lines) that you would put on any coin calling itself stable. Each line should name one thing to check and why.',
        trj: '「安定」を名のるコインにつける短い「注意書き」（5行）を書く。どの行も、確かめることを1つと、その理由を書く。',
        tm: '1. Reserves: what exactly backs each coin, because an empty promise cannot pay you back. 2. Audits: who independently checks the reserves, because a company’s word is not proof. 3. Redemption: can you swap the coin for a dollar directly, and how fast, because that keeps the price at one dollar. 4. Interest: where unusually high interest comes from, because it may hide risky lending. 5. Rules: which regulator oversees it, because protection depends on the law where it is issued.',
        tmj: '1. 準備：それぞれのコインを何が裏づけるか。中身のない約束ではお金はもどらないから。2. 監査：だれが独立して準備を確かめるか。会社のことばは証拠ではないから。3. 換金：コインを直接1ドルに換えられるか、どれくらい速いか。それが値段を1ドルに保つから。4. 利子：ふつうでない高い利子はどこから来るか。危ない貸し付けをかくしているかもしれないから。5. 決まり：どの監督機関が見ているか。守りは、発行された場所の法律によるから。',
        refs: ['Board of Governors of the Federal Reserve System, "The stable in stablecoins", FEDS Notes (16 December 2022)', 'Board of Governors of the Federal Reserve System, Money and Payments: The U.S. Dollar in the Age of Digital Transformation (January 2022)', 'Bank for International Settlements, Annual Economic Report 2022, Chapter III "The future monetary system"'] },
      ...RD(src('Board of Governors of the Federal Reserve System, "The stable in stablecoins", FEDS Notes (16 December 2022)', 'アメリカ連邦準備制度理事会「ステーブルコインの『安定』」FEDS ノート（2022年12月16日、英語）', 'https://www.federalreserve.gov/econres/notes/feds-notes/the-stable-in-stablecoins-20221216.html', 35,
          'How do the authors compare stablecoins with older kinds of private money? What did they find about how stable they really were?', '著者は、ステーブルコインを昔の民間のお金とどうくらべるか。本当はどれくらい安定していたと見つけたか。'),
        src('Board of Governors of the Federal Reserve System, Money and Payments: The U.S. Dollar in the Age of Digital Transformation (January 2022), sections "Digital Assets" and "Central Bank Digital Currency"', 'アメリカ連邦準備制度理事会『お金と支払い：デジタル変革の時代の米ドル』（2022年1月）「デジタル資産」と「中央銀行デジタル通貨」の節（英語）', 'https://www.federalreserve.gov/publications/files/money-and-payments-20220120.pdf', 32,
          'List two possible benefits and two risks of a CBDC from the paper. Which risk connects to the TerraUSD story?', '論文から、CBDC のよい点の可能性と危険を2つずつあげる。テラUSD の話とつながる危険はどれか。'),
        tb('mac', '14.4', 'How Banks Create Money', '14-4-how-banks-create-money', 13, 'Read the part "Money and Banks—Benefits and Dangers". Which of money’s three functions does the section say cryptocurrencies find hardest to meet?', '「お金と銀行——よい点と危険」の部分を読む。節は、暗号資産にとって、お金の3つの働きのどれがいちばん満たしにくいと言うか。'),
        qp('mac', 14, 'self-check-questions', 15), qp('mac', 14, 'problems', 15)),
      px: [['What is a stablecoin designed to do?', 'Stay worth one dollar.', 'Most claim to hold dollars or safe assets in reserve.'],
        ['How was TerraUSD supposed to stay stable?', 'Through computer rules linking it to a sister token, Luna, rather than full dollar reserves.', 'It also offered very high interest.'],
        ['What happened in May 2022?', 'People rushed to sell, the link broke, and TerraUSD and Luna fell to almost nothing within days, wiping out about 40 billion dollars.', 'Many ordinary savers lost money.'],
        ['What happened to the founder?', 'He later faced criminal charges.', 'The collapse hurt savers in many countries, including Korea.'],
        ['What is a CBDC?', 'A digital version of a country’s currency issued by its central bank.', 'Many central banks, including those of China and Korea, have tested them.'],
        ['State the lecture’s lesson about "stable" coins.', 'The word "stable" is a promise; you must ask what stands behind it.', 'Check reserves, audits and redemption.']],
      pxj: [['ステーブルコインは何をするよう作られているか。', '1ドルの価値を保つこと。', '多くはドルや安全な資産を準備としてもつと言う。'],
        ['テラUSD は、どうやって安定するはずだったか。', '十分なドルの準備ではなく、姉妹のトークンのルナと結ぶコンピュータの決まりで。', 'とても高い利子も出していた。'],
        ['2022年5月に何が起きたか。', '売りが殺到してつながりがこわれ、テラUSD とルナは数日でほとんどゼロになり、約400億ドルの価値が消えた。', '多くのふつうの預金者がお金を失った。'],
        ['創業者はどうなったか。', 'のちに刑事の罪に問われた。', 'この破たんは、韓国をふくむ多くの国の預金者を傷つけた。'],
        ['CBDC とは何か。', '国の中央銀行が発行する、その国の通貨のデジタル版。', '中国や韓国をふくむ多くの中央銀行がためしてきた。'],
        ['「安定」コインについての、この講の教えを書く。', '「安定」ということばは約束なので、その後ろに何があるかを問わなければならない。', '準備、監査、換金を確かめる。']]
    },
    lbt14: {
      w: ['In 1994, Peter Shor showed that a large enough quantum computer could solve the kind of math problem behind Bitcoin’s signatures.',
        'Coins whose public keys are already visible on the blockchain, including about a million believed to be Satoshi’s, would be most at risk.',
        'Changing Bitcoin needs wide agreement among many independent people, so upgrades such as post-quantum signatures are slow.'],
      wj: ['1994年、ピーター・ショアは、十分に大きな量子コンピュータなら、ビットコインの署名の裏にある種類の数学の問題を解けると示した。',
        '公開鍵がすでにブロックチェーン上で見えているコインが、いちばん危ない。サトシのものとされる約100万ビットコインもふくむ。',
        'ビットコインを変えるには、多くの独立した人の広い合意が要るので、量子に強い署名のような改良はおそい。'],
      q: [['Why is the lack of a leader both a strength and a weakness when Bitcoin faces the quantum threat?', 'No one can change the rules alone, which protects users, but it also makes a needed upgrade slow to agree on', ['It is only a strength, because no upgrade is ever needed', 'It is only a weakness, because Satoshi will return', 'Leaders have nothing to do with upgrades'], 'Decentralization protects the rules but slows change.'],
        ['A bank uses the same kind of signature math as Bitcoin. What is its likely advantage in responding to the quantum threat?', 'One organization can decide and roll out new post-quantum methods quickly, using the standards published in 2024', ['Banks are immune to quantum computers', 'Banks can ignore all standards', 'Banks have no public keys'], 'Central control makes upgrades faster, the opposite trade-off of Bitcoin.']],
      qj: [['量子の脅威にむき合うとき、リーダーがいないことがビットコインの強みでも弱みでもあるのはなぜ？', 'だれもひとりで決まりを変えられないので利用者は守られるが、必要な改良の合意もおそくなるから', ['改良は決して要らないので、強みだけ', 'サトシがもどるので、弱みだけ', 'リーダーは改良と関係ない'], '分散は決まりを守るが、変化をおそくする。'],
        ['ある銀行が、ビットコインと同じ種類の署名の数学を使っています。量子の脅威への対応で、銀行がもちそうな有利な点は？', 'ひとつの組織が決めて、2024年に出された基準を使い、量子に強い新しい方法をすばやく入れられる', ['銀行は量子コンピュータにやられない', '銀行はすべての基準を無視できる', '銀行には公開鍵がない'], '中心がある管理は改良を速くする。ビットコインとは反対の取りかえ。']],
      x: [['Why are today’s quantum computers not yet a danger to bitcoin?', 'They are still far too small and error-prone to run Shor’s method on real keys', ['They have already been banned', 'Bitcoin does not use any math', 'Quantum computers only work on photos'], 'Experts disagree on how many years it might take.'],
        ['What did the US standards agency publish in 2024?', 'Its first official post-quantum methods for encryption and signatures', ['A ban on quantum computers', 'A new cryptocurrency', 'Satoshi’s real name'], 'NIST finalized its first post-quantum standards in August 2024.'],
        ['The course ends with a question for any new money. Apply it to a new national digital currency.', 'Ask who can change its rules, how they change them, and what could break it, such as technical failures or loss of trust', ['Ask only how fast its price will rise', 'Ask only what its logo looks like', 'Ask only how famous its designer is'], 'The closing question applies to all forms of money.']],
      xj: [['今の量子コンピュータが、まだビットコインの危険にならないのはなぜ？', 'まだ小さすぎ、まちがいも多すぎて、本物の鍵にショアの方法を使えないから', ['すでに禁止されたから', 'ビットコインは数学を使わないから', '量子コンピュータは写真にしか使えないから'], '何年かかるか、専門家の意見は分かれる。'],
        ['アメリカの標準を決める機関は、2024年に何を出した？', '暗号化と署名のための、量子に強い最初の正式な方法', ['量子コンピュータの禁止', '新しい暗号資産', 'サトシの本名'], 'NIST は2024年8月、量子に強い最初の標準を確定した。'],
        ['この科目は、新しいお金への問いで終わります。それを、ある国の新しいデジタル通貨にあてはめると？', 'だれが決まりを変えられ、どうやって変え、何がそれをこわしうるか（技術の故障や信頼の低下など）を問う', ['値段がどれくらい速く上がるかだけを問う', 'ロゴがどう見えるかだけを問う', '設計した人がどれくらい有名かだけを問う'], '結びの問いは、あらゆる形のお金にあてはまる。']],
      f: { tr: 'Apply the course’s final question to any money you use (won, dollars, a game currency, points). Answer in three sentences: who can change its rules, how, and what could break it.',
        trj: '科目の最後の問いを、自分が使うお金（ウォン、ドル、ゲームの通貨、ポイント）にあてはめる。3文で答える：だれが決まりを変えられ、どうやって変え、何がそれをこわしうるか。',
        tm: 'For the Korean won, the Bank of Korea sets interest rates and the National Assembly can change the laws about money and banks. Changes happen through policy meetings and legislation, which are public and slower than a company’s decision but faster than winning agreement among thousands of Bitcoin users. It could be broken by very high inflation, a banking crisis, or a loss of trust in the government’s finances.',
        tmj: '韓国のウォンでは、韓国銀行が金利を決め、国会がお金と銀行についての法律を変えられる。変更は、政策の会議や立法で起き、公開されていて、会社の判断よりおそいが、何千ものビットコインの利用者の合意をとるより速い。とても高いインフレ、銀行の危機、政府の財政への信頼の低下が、それをこわしうる。',
        refs: ['Peter W. Shor, "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer" (1994; revised 1995)', 'National Institute of Standards and Technology, "NIST Releases First 3 Finalized Post-Quantum Encryption Standards" (13 August 2024)', 'Bitcoin Wiki, "Quantum computing"'] },
      ...RD(src('Peter W. Shor, "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer" (1995 version), section 1 "Introduction"', 'ピーター・W・ショア「量子コンピュータでの素因数分解と離散対数の多項式時間アルゴリズム」（1995年版）1節「はじめに」（英語）', 'https://arxiv.org/abs/quant-ph/9508027', 18,
          'Skip the formulas. What two problems does Shor say a quantum computer could solve quickly? Which one is related to Bitcoin’s signatures?', '数式はとばす。ショアは、量子コンピュータがすばやく解けるという2つの問題に何をあげるか。ビットコインの署名に関係するのはどちらか。'),
        src('National Institute of Standards and Technology, "NIST Releases First 3 Finalized Post-Quantum Encryption Standards" (13 August 2024)', 'アメリカ国立標準技術研究所「NIST、量子に強い暗号の最初の3つの標準を確定」（2024年8月13日、英語）', 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards', 9,
          'Which three standards were released, and what is each for? What does NIST advise organizations to do now?', 'どの3つの標準が出され、それぞれ何のためか。NIST は組織に今なにをするよう勧めるか。'),
        src('Bitcoin Wiki, "Quantum computing"', 'Bitcoin Wiki「量子コンピュータ」（英語）', WIKI('Quantum_computing'), 20,
          'Which kinds of bitcoin addresses does the page say are most exposed, and what can users do to lower the risk?', 'このページは、どの種類のビットコインのアドレスがいちばんさらされていると言うか。利用者は危険を下げるために何ができるか。'),
        tb('cs', '14.2', 'Cybersecurity Deep Dive, parts "Open Problems in Cryptography", "Hardware Crisis" and "Supersociety Supercompute Platform Assurance"', '14-2-cybersecurity-deep-dive', 8, 'What does the reading say about quantum computing and today’s cryptography? Why should code be written so that it "can be changed easily"?', '読み物は、量子コンピュータと今の暗号について何と言うか。コードを「かんたんに変えられる」ように書くべきなのはなぜか。'),
        tb('cs', '1.3', 'Computer Science and the Future of Society', '1-3-computer-science-and-the-future-of-society', 23, 'Choose one future technology from the section. Who should decide its rules, and how? Compare with Bitcoin.', '節から未来の技術を1つ選ぶ。その決まりはだれが、どう決めるべきか。ビットコインとくらべる。'),
        qp('cs', 14, 'practice-exercises', 15), qp('cs', 1, 'thought-provokers', 15)),
      px: [['What did Peter Shor show in 1994?', 'That a large enough quantum computer could solve the kind of math problem behind digital signatures like Bitcoin’s.', 'Factoring and discrete logarithms.'],
        ['Why are today’s quantum computers not yet able to break bitcoin keys?', 'They are still far too small and error-prone.', 'Experts disagree about how many years it might take.'],
        ['Which coins would be most at risk, and why?', 'Coins whose public keys are already visible on the blockchain, because a quantum computer could work backward from the public key.', 'About a million coins believed to be Satoshi’s are in this group.'],
        ['What are "post-quantum" signatures?', 'Signature methods designed to stay secure even against large quantum computers; NIST published its first official ones in 2024.', 'Developers are discussing upgrades.'],
        ['Why is changing Bitcoin slow?', 'It requires wide agreement among many independent people, since no one is in charge.', 'Decentralization slows change.'],
        ['State the course’s final question for any new money.', 'Who can change the rules, how, and what could break it?', 'It applies to bitcoin, stablecoins, CBDCs and national money.']],
      pxj: [['1994年、ピーター・ショアは何を示したか。', '十分に大きな量子コンピュータなら、ビットコインのようなデジタルの署名の裏にある種類の数学の問題を解けること。', '素因数分解と離散対数。'],
        ['今の量子コンピュータが、まだビットコインの鍵をこわせないのはなぜか。', 'まだ小さすぎ、まちがいも多すぎるから。', '何年かかるか、専門家の意見は分かれる。'],
        ['いちばん危ないコインはどれで、なぜか。', '公開鍵がすでにブロックチェーン上で見えているコイン。量子コンピュータは公開鍵から逆算できるかもしれないから。', 'サトシのものとされる約100万コインがここに入る。'],
        ['「量子に強い（ポスト量子）」署名とは何か。', '大きな量子コンピュータに対しても安全であるよう作られた署名の方法。NIST が2024年に最初の正式なものを出した。', '開発者は改良を話し合っている。'],
        ['ビットコインを変えるのがおそいのはなぜか。', 'だれも責任者がいないので、多くの独立した人の広い合意が要るから。', '分散は変化をおそくする。'],
        ['どんな新しいお金にも向ける、科目の最後の問いを書く。', 'だれが、どうやって決まりを変えられ、何がそれをこわしうるのか。', 'ビットコイン、ステーブルコイン、CBDC、国のお金にもあてはまる。']]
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
TW_EDR('eco130', '2027-03', {
  "lbt2": {
    0: ["What problem did the Bitcoin paper set out to solve?","Paying each other directly online, with no bank in the middle",["Making online payments faster by adding more banks","Printing paper money that nobody can ever copy, even with the best machines","Letting governments track every payment people make"],"The nine-page paper described direct peer-to-peer payments, with a shared public record protected by computing power instead of a bank."]
  },
  "lbt12": {
    1: ["The first bitcoin ETF applications came years before any were approved. What does this long wait show?","Regulators were slow to accept bitcoin and had to explain each refusal",["Nobody at all wanted to own bitcoin until very recently, so there was no demand","Funds that trade on stock markets did not exist before then","Bitcoin could not legally be bought anywhere until then"],"The regulator rejected applications for years; after a court said one rejection was not properly explained, spot ETFs were approved."]
  },
  "lbt7": {
    1: ["What happened to Mt. Gox?","It collapsed, saying about 850,000 bitcoins were missing.",["It became a government bank.","It doubled all customers’ coins.","It moved to the Moon."],"Mt. Gox’s security was poor; coins were stolen over a long time, and in 2014 it collapsed saying about 850,000 bitcoins were missing."]
  },
  "lbt11": {
    0: ["What did El Salvador do?","Made bitcoin legal tender alongside the US dollar",["Banned bitcoin completely","Created its own new cryptocurrency","Stopped using the US dollar"],"In September 2021, El Salvador made bitcoin legal tender alongside the US dollar, the first country to do so."]
  },
  "lbt13": {
    1: ["What happened to TerraUSD and Luna?","They fell to almost nothing within days.",["They became official money in Korea.","Their prices stayed perfectly stable.","They were bought by a central bank."],"TerraUSD relied on computer rules and a sister token, Luna; when people rushed to sell in May 2022, both fell to almost nothing within days."]
  },
  "lbt14": {
    0: ["What did Peter Shor show?","A large quantum computer could solve the math behind these signatures.",["Bitcoin cannot be broken by any computer.","Quantum computers already control bitcoin.","Private keys are not needed."],"In 1994, Peter Shor showed that a large enough quantum computer could solve the kind of math problem behind Bitcoin’s signatures."]
  }
}, {
  "lbt2": {
    0: ["ビットコインの論文が解こうとした問題は？","銀行を通さずに、ネットで直接お金を送り合うこと",["銀行をふやして、ネットの支払いを速くすること","だれにもまねできない、特別な紙のお金を印刷すること","政府がすべての支払いを見られるようにすること"],"9ページの論文は、銀行のかわりに計算の力で守る共通の記録を使い、人どうしが直接払うしくみを示した。"]
  },
  "lbt12": {
    1: ["ビットコイン ETF の申請から、認められるまでに何年もかかった。この長い待ちが示すのは？","規制する機関は慎重で、断る理由をきちんと説明する必要があった",["最近まで、ビットコインをほしがる人はまったくいなかった","株の市場で売り買いできる基金というものが、それまで1つもなかった","それまで、ビットコインはどこでも法律で買えなかった"],"機関は何年も断り続けたが、裁判所が「断る理由の説明が足りない」と判断したあと、現物 ETF が認められた。"]
  },
  "lbt7": {
    1: ["世界最大のビットコイン取引所だった Mt.Gox に、2014年に何が起きた？","約85万ビットコインがなくなったと発表して破たんした。",["政府の銀行になった。","お客全員のコインを2倍にした。","月に移った。"],"Mt.Gox の安全はお粗末で、長いあいだコインがぬすまれ、2014年に約85万ビットコインがないと言って破たんした。"]
  },
  "lbt11": {
    0: ["2021年、エルサルバドルはビットコインについて何をした？","アメリカ・ドルとならんで、ビットコインを法定通貨にした",["ビットコインを完全に禁止した","自分の新しい暗号資産を作った","アメリカ・ドルを使うのをやめた"],"2021年9月、エルサルバドルは、アメリカ・ドルとならんでビットコインを法定通貨にした。そうした最初の国。"]
  },
  "lbt13": {
    1: ["テラUSD とルナに何が起きた？","数日のうちにほとんどゼロになった。",["韓国の正式なお金になった。","値段が完全に安定したままだった。","中央銀行が買い取った。"],"テラUSD は、コンピュータの決まりと、姉妹のトークンのルナにたよった。2022年5月に売りが殺到すると、どちらも数日でほとんどゼロになった。"]
  },
  "lbt14": {
    0: ["量子コンピュータとビットコインの話で、数学者ピーター・ショアは何を示した？","大きな量子コンピュータなら、署名の裏の数学を解けること。",["ビットコインはどのコンピュータにもこわせないこと。","量子コンピュータがすでにビットコインを動かしていること。","秘密鍵はいらないこと。"],"1994年、ピーター・ショアは、十分に大きな量子コンピュータなら、ビットコインの署名の裏にある種類の数学の問題を解けると示した。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('eco130', '2027-03', {
  "lbt1": { q: {
    0: "Prices of digital goods double every year, because copying them online costs nothing at all.",
    2: "How to copy photos and music files faster and share them with more people online",
    3: "It only worked for photos and music, not for money, because banks refused to let it handle payments",
    4: "It removes the need for any record at all, so players can trade items freely with each other and there is no risk left for anyone involved in the game"
  }, x: {
    0: "Points could never be spent at all, because a shared sheet locks itself whenever two members open it",
    1: "Banks do not allow photos to be stored on their servers, so copying photos is the only safe way to keep them"
  } },
  "lbt2": { q: {
    1: "Satoshi's real name and home address, written in code",
    2: "It is owned by one large bank that keeps its founder secret.",
    3: "Computers suddenly became free for everyone that year, so many more people around the world could run the new software at home for the first time",
    4: "The ETF approved in 2024, when large firms began holding bitcoin for their clients"
  }, x: {
    0: "Only friends who already know each other in real life are allowed to use it",
    1: "A court has already decided who Satoshi was, but the name is kept secret for safety reasons"
  } },
  "lbt3": { q: {
    0: "A chain made of metal that links bank vaults in different cities",
    1: "Only Satoshi can edit old payments, and Satoshi has not logged in since 2011.",
    2: "Paper receipts kept by each bank and checked once a year",
    3: "Yap invented the first computers long ago, and the islanders used them to count every stone, in the same way that Bitcoin computers count coins today",
    4: "Page 3 disappears from the notebook entirely, and the teacher has no way to see what was written there before"
  }, x: {
    0: "A special kind of coin that miners use to pay for the electricity their machines need in the network",
    1: "A logo and a website that look as official as Bitcoin's own"
  } },
  "lbt4": { q: {
    0: "Print paper bitcoins and carry them to the nearest bank",
    3: "To choose a new leader who will decide the rules for the following two weeks of the network",
    4: "Is the founder of the company famous, does the company have a nice modern logo, and will the local news report on the opening ceremony in the town square?"
  }, x: {
    0: "A certificate from a bank which says that a person has worked enough hours at a regular job to be allowed to own bitcoin",
    1: "Because Satoshi still secretly watches the whole network every day and will step in personally to stop anyone who tries to cheat or rewrite the chain"
  } },
  "lbt5": { q: {
    2: "Pizza is the best investment, since its price rose faster than bitcoin's.",
    3: "It was the very day bitcoin was invented, so the trade marks the true start of the whole network and its first block of payments",
    4: "It is worth exactly zero forever, because no newly created token can ever be traded for real goods, money or services by anyone."
  }, x: {
    0: "Pizza has no lasting value of its own, so the trade only showed that bitcoin was worthless from the start"
  } },
  "lbt6": { q: {
    1: "Your email address that you use to log in to a wallet app",
    3: "The city owned all of his bitcoins after the hard drive went to the landfill, so it kept them by law and refused every request",
    4: "The coins will be cut in half each time the laptop is opened in a public place like a café or library, until none are left"
  }, x: {
    0: "They are exactly the same thing with two names, so either one can be shared safely with anyone you want to pay or get paid by"
  } },
  "lbt7": { q: {
    0: "A Greek god of trade and markets that the founders admired",
    1: "It moved its whole business to the Moon to avoid all laws.",
    3: "Both were secretly run by Satoshi, so the very same person made the very same mistakes with customers' coins twice, a few years apart",
    4: "Audits are only needed for banks, so a crypto exchange that pays very high interest can be trusted fully without showing any proof at all"
  }, x: {
    0: "Bagehot invented bitcoin himself, so his words describe exactly how the exchanges were designed to fail on purpose from the very start of their business",
    1: "Customers themselves asked the court to wait, because they hoped that bitcoin's price would rise much higher before any repayment began"
  } },
  "lbt8": { q: {
    3: "Because governments set its value each year, and a fixed supply makes their job much easier",
    4: "Both of them say that supply does not matter at all, because only interest rates decide whether a currency keeps its value over a long time, in good times and bad"
  } },
  "lbt9": { q: {
    0: "It was fixed by law at one price for several years.",
    3: "Banks set the official price of bitcoin every morning, and borrowed money simply lets them change it by larger amounts each day, which has nothing to do with buyers or sellers",
    4: "Bitcoin can no longer fall, because after four big recoveries the market has proven that it is now completely safe to hold all of your savings in it"
  }, x: {
    0: "Prices that never change at all, because sellers and buyers always agree calmly on a fair value based on use",
    1: "It is now completely risk-free, because it has already shown that it can grow much faster than other investments"
  } },
  "lbt10": { q: {
    0: "A large bank in Tokyo that held bitcoin for customers",
    1: "Nobody can ever see any payment, because every transfer is hidden and encrypted.",
    2: "The pipeline closed forever, and the ransom was never found again.",
    3: "Because finding the link automatically deletes all the coins at that address and moves the full record into the police database",
    4: "Only his name, since the amounts of every payment are always hidden on the blockchain"
  }, x: {
    0: "They secretly hacked every single wallet on the whole network, broke the passwords one by one, and then read each owner's real name and address directly from private files stored on their computers",
    1: "Because the ledger quietly deletes all old payments after one year, so only recent crimes can be followed by the police while ordinary users keep their full privacy"
  } },
  "lbt11": { q: {
    3: "The law was never actually passed by the national assembly, so shops had no reason to accept bitcoin and simply ignored the whole idea",
    4: "Ban the dollar completely on the same day, so that people have no other choice but to start using the new digital currency right away"
  }, x: {
    0: "It had no money of its own at all, so it had to borrow every single dollar it used",
    1: "Laws have no real effect on money at all, so both countries ended up with exactly the same results despite making opposite choices in the same year"
  } },
  "lbt12": { q: {
    0: "A mining machine sold in large electronics stores everywhere",
    3: "The court banned bitcoin for a short time that year, so the regulator had no choice but to approve an ETF in order to bring bitcoin back again",
    4: "It removes all price risk completely, because the fund promises to buy back every share at the original price at any time the parents want"
  }, x: {
    0: "That ETFs were much too cheap and would hurt the profits of banks",
    1: "Nobody really uses ETFs, so all that money came almost entirely from Satoshi's own early coins being moved into the funds"
  } },
  "lbt13": { q: {
    3: "Its price was set by law in the United States, so it could never move at all unless Congress voted to change the official rule",
    4: "How beautiful the website is and how many famous people have posted about the coin online"
  }, x: {
    0: "Runs only ever happen to cash kept in banks, so a stablecoin can never face a sudden rush of people trying to sell or redeem it at the same time",
    1: "They are exactly the same thing, because both are always issued and run by the central bank and backed by its own official reserves"
  } },
  "lbt14": { q: {
    1: "Paper dollars kept safely in large bank vaults around the world",
    2: "Who is Satoshi Nakamoto, and where is Satoshi living now?",
    3: "Leaders have nothing to do with upgrades, since quantum computers will fix Bitcoin's code by themselves when needed",
    4: "Banks have no public keys at all in their systems, so quantum computers cannot attack their payments in any way whatsoever"
  }, x: {
    0: "They have already been banned in every country, so nobody is allowed to build one",
    1: "Satoshi's real name, found by matching old emails with computer records",
    2: "Ask only what its logo looks like, how its website feels to visitors, and whether famous people will promote it on social media"
  } }
}, {
  "lbt1": { q: {
    0: "デジタルの商品はコピーがただなので、値段が毎年かならず2倍になっていくこと。",
    2: "国の中央銀行が、ネットの上でお札をもっとたくさん、もっと安く刷るための方法",
    4: "会社がいるので記録というものがまったくいらなくなり、プレイヤーにはどんな危険も生まれず、いつでも安心してアイテムを交換できる"
  }, x: {
    0: "共有のシートは2人が同時に開くと自動でロックされるしくみなので、どんな問題もまったく起きない",
    1: "銀行が写真をあずかることをゆるさないので、写真はコピーして自分でもつしかなく、お金はその逆だから",
    2: "サーバーが会社の中にあるだけなので、じっさいにはだれも記録をもたず、みんなが自由に使える"
  } },
  "lbt2": { q: {
    1: "サトシが食べたピザの写真と、その日の日づけ",
    2: "ある国の政府がこっそり発明して、今もその国がすべてを管理していること。",
    3: "じつは銀行がサトシに論文を書くようにたのんでいて、そこで集めたお金を使って、つぶれかけた銀行を救うつもりだったから",
    4: "ビットコインで買った2枚のピザと、その日を祝うために毎年ひらかれるお祭り"
  }, x: {
    1: "裁判所がすでにだれがサトシかを決めているが、本人の安全を守るために、その名前をずっとひみつにしているから"
  } },
  "lbt3": { q: {
    0: "大きな銀行の金庫どうしを町から町へつないでいる、金属でできた長い鎖",
    2: "有名な人や大きな会社が、記録はまちがいなく正しいと保証してくれること",
    3: "ヤップ島でもビットコインでも、どちらも石やコインをじっさいに銀行の金庫へ運んでしまって、そこで銀行に管理してもらうしくみだから",
    4: "3ページめがノートからまるごと消えてしまい、前に何が書いてあったかはだれにもわからなくなる"
  }, x: {
    0: "マイナーがマシンの電気代を払うために使う、ネットワークの中だけで使えるコインの一種",
    1: "ビットコインと同じくらい立派で信用できそうに見える、会社のロゴとウェブサイト"
  } },
  "lbt4": { q: {
    3: "次の2週間、ネットワークのすべての決まりを決めることになる、新しいリーダーをみんなで選ぶため",
    4: "創業者は有名な人か。会社のロゴはかっこよく新しいか。センターの開所式は、地元のテレビや新聞のニュースで大きくとりあげられるか。"
  }, x: {
    0: "その人がふつうの仕事で十分な時間はたらいたので、ビットコインをもってもよいことを示すために、銀行が出してくれる正式な証明書",
    1: "サトシが今もこっそり毎日ネットワークを見はっていて、ずるをして書きかえようとする人が出たら、すぐに自分で止めに入るから"
  } },
  "lbt5": { q: {
    3: "ピザを売った人ではなく買ったラズロを、その取引だけでそのまま世界一のお金もちにした、とても有名な取引だったから",
    4: "新しいトークンは本物のモノやお金と交換されることが決してないので、これからもずっと、永遠にちょうどゼロの価値だ"
  } },
  "lbt6": { q: {
    2: "コインが自動で、もっている別のスマホに移るので心配はない。",
    3: "ハードディスクがごみ捨て場に行った時点で、コインは法律によって市の博物館へ移されてしまったから",
    4: "ふせんを貼ったままにしていると、銀行が毎月高い手数料をとるので、コインがだんだん少しずつ減っていってしまう"
  }, x: {
    0: "じつはまったく同じものに2つの名前があるだけなので、どちらを人に教えても、安全にコインを受けとったり払ったりできる"
  } },
  "lbt7": { q: {
    0: "日本でいちばん高い山の名前を、そのまま英語の文字にしたもの",
    1: "会社ごとまるごと月に移って、地球のすべての法律からのがれた。",
    3: "どちらもじつはサトシがこっそり動かしていて、同じ人が数年をおいて、同じまちがいを2回くり返してしまったから",
    4: "監査は銀行にだけ必要なものなので、高い利子を払ってくれる取引所なら、証拠を見せなくても安心して信じてよい"
  }, x: {
    0: "信頼は取引所とはまったく関係がなく、取引所がつぶれるのは、いつもコンピュータや機械の故障だけがほんとうの原因だから",
    1: "お客たちが、ビットコインの値段がもっと上がるまで返済を待ってほしいと、自分たちから裁判所にたのんだから"
  } },
  "lbt8": { q: {
    0: "マイナーが毎年、ほうびの中から国に払わなければならない税",
    3: "政府が毎年ビットコインの価値を決めるので、供給は価値とはまったく関係がないから",
    4: "2人とも、お金の供給の量は価値とまったく関係がなく、通貨の価値を決めるのは中央銀行が決める金利だけだと、まったく同じことを言い合う"
  }, x: {
    1: "国がお金をいくら刷っても、値段は決して変わらず、国全体がそのぶんだけゆたかになると言う側"
  } },
  "lbt9": { q: {
    3: "借金というものは家や車を買うときだけ関係するもので、ビットコインの値動きの大きさとは、まったく何の関係もないから",
    4: "4回も大きく下がってそのたびにもどったので、ビットコインはもう二度と下がらないと証明された。だから貯金を全部入れてもまったく安全だ"
  }, x: {
    0: "売る人と買う人がいつも落ち着いて公平な値段に合意するので、何があっても決して変わらない値段",
    1: "もう大きく上がることを示したので、これから先はまったく危険がなく、何年もずっと上がり続ける"
  } },
  "lbt10": { q: {
    0: "お客のビットコインをあずかって管理していた、東京の大きな銀行",
    1: "支払いは1日で消えるので、あとからだれも見ることができない。",
    2: "パイプラインが永遠に閉じてしまい、身代金はどこにも見つからなかった。",
    3: "アドレスは毎秒自動で変わるしくみなので、1つのつながりから、次々と新しいアドレスが見つかっていくから",
    4: "かれの名前だけ。支払いの金額は、ブロックチェーンではいつもかくされているから"
  }, x: {
    0: "ネットワークのすべての財布を一つずつハッキングしてパスワードをやぶり、持ち主の本名と住所を、パソコンの中のひみつのファイルから直接読みとったから",
    1: "帳簿は1年たつと古い支払いを自動で消してしまうので、最近の犯罪だけを警察が追うことができ、ふつうの利用者のプライバシーは守られるから"
  } },
  "lbt11": { q: {
    0: "ビットコインを国の中で完全に禁止し、もっている人を罰した",
    3: "法律がじっさいには議会を通らなかったので、店にはビットコインを受けとる理由がまったくなかったから",
    4: "同じ日にドルを完全に禁止してしまえば、人は新しい通貨を使うしかなくなるので、すぐに国中に広まる"
  }, x: {
    0: "自分の国の中で、アメリカのドルを好きなだけ自由にいくらでも刷ることができた",
    1: "法律はお金にまったく影響しないので、2つの国が選んだ正反対の道は、どちらも結局は同じ結果になった"
  } },
  "lbt12": { q: {
    0: "秘密鍵を安全にしまっておくための道具の一種",
    2: "ETF はアメリカでは違法なので、ファンドはすべて海外の銀行を通してもたれている。",
    3: "裁判所がビットコインを一時的に禁止したので、監督機関がETFを認めて、ビットコインを元にもどすしかなかったから",
    4: "家でビットコインを自分で掘れるようになり、そのうえ値動きの危険もまったくなくなる"
  }, x: {
    1: "サトシが自分のもっていたコインで ETF を買ったので、もち主は前とほとんど変わっていないということ"
  } },
  "lbt13": { q: {
    3: "テラUSD は中央銀行が刷ったお金だったので、中央銀行が発行をやめた日に、その価値がすっかりなくなったから",
    4: "創業者が有名か、サイトがきれいか、何人の有名人がSNSでそのコインを宣伝しているか"
  }, x: {
    0: "銀行の取りつけとはまったく正反対で、人がうたがえばうたがうほど、ステーブルコインはかえってもっとたくさん買われるようになる",
    1: "まったく同じもので、どちらも中央銀行がじかに出していて、中央銀行のもつ準備でしっかり裏づけられている"
  } },
  "lbt14": { q: {
    1: "世界中の大きな銀行の金庫に、しまわれている紙のドル",
    2: "ビットコイン1枚で、いま近くのお店の大きなピザを何枚買えるのか。",
    3: "リーダーは改良とはまったく関係がなく、量子コンピュータが自分でコードを直してくれるようになるから",
    4: "銀行のしくみには公開鍵というものがまったくないので、量子コンピュータにねらわれることは一度もない"
  }, x: {
    1: "古いメールやネットの記録を調べて見つけた、サトシの本名",
    2: "ロゴやお札のデザインがどう見えるか、有名人がSNSで宣伝してくれるかどうか、という見た目のことだけを問う"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('eco130', '2027-03', {
  "lbt1": {"now":["You send a digital concert ticket, and the app makes sure it can't be used twice.","Digital money must stop \"double spending\" because files copy easily. Payment systems still need a trusted way to prevent it."],"nowj":["デジタルのコンサートチケットを送り、アプリが2回使えないようにする。","ファイルはかんたんに写せるので、デジタルのお金は「二重支払い」を防ぐ必要がある。支払いのしくみは今も、それを防ぐ信頼できる方法を要する。"]},
  "lbt2": {"now":["A short online paper or post spreads quickly and starts a new industry.","Satoshi's nine-page paper launched cryptocurrency during a financial crisis. Ideas still spread fastest when they answer a moment of distrust."],"nowj":["ネットの短い論文や投稿が一気に広まり、新しい業界を生む。","サトシの9ページの論文は、金融危機のさなかに暗号資産を始めた。考えは今も、不信が高まる時期に応えるといちばん速く広まる。"]},
  "lbt3": {"now":["Friends keep a shared spreadsheet of who paid for what on a trip.","A blockchain is a ledger many people keep together, like Yap's stone money. Shared records still create trust without one boss."],"nowj":["友だちが旅行で、だれが何を払ったかの共有表をつける。","ブロックチェーンは、ヤップの石貨のように多くの人がいっしょに持つ帳簿だ。共有の記録は今も、1人のボスなしに信頼を作る。"]},
  "lbt4": {"now":["News reports that bitcoin mining uses as much electricity as a whole country.","Proof of work secures the network by making mining costly. The energy cost is still debated against the security it buys."],"nowj":["ビットコインの採掘が国1つ分の電気を使うと報道される。","プルーフ・オブ・ワークは、採掘を高くつかせてネットワークを守る。そのエネルギーの費用は今も、得られる安全とくらべて議論される。"]},
  "lbt5": {"now":["People joke about the pizzas once bought for coins later worth a fortune.","Early bitcoin had little value, and prices later soared. Prices still depend on how many people trust and want something."],"nowj":["昔コインで買ったピザが、のちに大金の値打ちになったと人が冗談を言う。","初期のビットコインにはほとんど価値がなく、のちに値段がはね上がった。値段は今も、どれだけの人が信じ、ほしがるかで決まる。"]},
  "lbt6": {"now":["Someone loses a password and can't get back into their crypto wallet.","Without a bank to reset access, a lost key means lost coins forever. Self-custody still requires careful backups."],"nowj":["パスワードをなくし、暗号資産のウォレットに入れなくなる人がいる。","リセットしてくれる銀行がないので、鍵をなくせばコインも永遠に失われる。自分で管理することは今も、ていねいなバックアップを要する。"]},
  "lbt7": {"now":["A crypto exchange suddenly freezes withdrawals and customers can't get their money.","Mt. Gox lost hundreds of thousands of bitcoins held for customers. Trusting a middleman still brings back the risks crypto tried to remove."],"nowj":["暗号資産の取引所が突然出金を止め、客がお金を引き出せなくなる。","マウントゴックスは、客から預かった何十万ものビットコインを失った。仲介者を信頼することは今も、暗号資産が消そうとしたリスクを呼びもどす。"]},
  "lbt8": {"now":["Headlines say the next \"halving\" may move bitcoin's price.","Bitcoin's supply is cut in half about every four years by its code. A fixed supply schedule still contrasts with central bank money."],"nowj":["見出しが、次の「半減期」がビットコインの値段を動かすかもと言う。","ビットコインの供給は、プログラムによって約4年ごとに半分になる。決まった供給の予定は今も、中央銀行のお金と対照的だ。"]},
  "lbt9": {"now":["A coin's price doubles in weeks and then falls by half.","Bitcoin has had repeated booms and crashes. Assets without stable cash flows still swing with fear and hype."],"nowj":["コインの値段が数週間で倍になり、そのあと半分に下がる。","ビットコインはブームと暴落をくり返してきた。安定した収入のない資産は今も、恐れと熱狂でゆれる。"]},
  "lbt10": {"now":["Police trace a ransom payment through the public blockchain.","Bitcoin transactions are public, so investigators can follow the money. Pseudonymous is still not the same as anonymous."],"nowj":["警察が、公開のブロックチェーンで身代金の支払いを追う。","ビットコインの取引は公開なので、捜査員はお金の流れを追える。仮名は今も、匿名と同じではない。"]},
  "lbt11": {"now":["A government announces a new national digital currency.","El Salvador made bitcoin legal tender, but few people used it for daily payments. A currency still needs everyday trust and stability, not just a law."],"nowj":["政府が新しい国のデジタル通貨を発表する。","エルサルバドルはビットコインを法定通貨にしたが、日々の支払いに使う人は少なかった。通貨には今も、法律だけでなく日々の信頼と安定が要る。"]},
  "lbt12": {"now":["A retirement fund adds a small bitcoin ETF to its options.","Spot bitcoin ETFs let ordinary investors buy through regular stock markets. Crypto is still moving closer to traditional finance."],"nowj":["退職年金の選択肢に、小さなビットコインETFが加わる。","現物ビットコインETFは、ふつうの投資家が株式市場で買えるようにした。暗号資産は今も、伝統的な金融に近づいている。"]},
  "lbt13": {"now":["A coin promising a \"stable\" price loses value and holders panic.","TerraUSD collapsed when trust in its mechanism broke. Stablecoins still depend on what really backs them."],"nowj":["「安定」した値段をうたうコインが価値を失い、持ち主があわてる。","テラUSDは、しくみへの信頼がこわれて崩壊した。ステーブルコインは今も、本当の裏づけが何かにかかっている。"]},
  "lbt14": {"now":["Tech news says quantum computers are getting closer to breaking current encryption.","Bitcoin's security rests on math that future quantum computers might crack. Systems still must plan upgrades before threats arrive."],"nowj":["量子コンピュータが今の暗号を破るのに近づいていると技術ニュースが言う。","ビットコインの安全は、将来の量子コンピュータが解くかもしれない数学に頼る。しくみは今も、脅威が来る前に更新を計画する必要がある。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('eco130', '2027-03', {
  "lbt1": {"0":["Imagine a digital coin is just a file that anyone can copy. What problem does that create for online money?","Digital money could be spent twice, because files can be copied.",["Prices of digital goods double every year, because copying them online costs nothing at all.","Two banks charge the same fee.","People forget their passwords."],"If money were only a file, it could be copied and spent twice, in one shop and then in another."],"1":["Before Bitcoin, Mina paid a friend online through her bank app. How was double spending usually prevented?","A trusted middleman, such as a bank, kept the official record.",["Everyone printed paper receipts.","Computers were not allowed to copy files.","Money could only be spent once a year."],"A bank kept the official record and refused a second payment from money that was already gone."]}
}, {
  "lbt1": {"0":["デジタルのお金が、だれでもコピーできるただのファイルだとする。それはオンラインのお金にどんな問題を生む？","ファイルはコピーできるので、デジタルのお金を2回使えてしまうこと。",["デジタルの商品はコピーがただなので、値段が毎年かならず2倍になっていくこと。","2つの銀行が同じ手数料をとること。","人がパスワードを忘れること。"],"お金がただのファイルなら、コピーして、ある店で使い、また別の店で使えてしまう。"],"1":["ビットコインの前、ミナは銀行のアプリで友だちにオンラインで払った。二重払いはふつうどう防がれていた？","銀行のような信頼できる仲介役が、公式の記録をつけていた。",["みんなが紙のレシートを印刷した。","コンピュータがファイルのコピーを禁じられていた。","お金は1年に1回しか使えなかった。"],"銀行が公式の記録をつけ、もうなくなったお金からの2回目の支払いをことわった。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('eco130', '2027-03', {"lbt11":{"1":["El Salvador made bitcoin legal money, gave each user a bonus of about 30 dollars and required shops to accept it. If money needs trust and habit, not only a law, what is most likely?","Few people keep using it; many spend the bonus and go back to dollars.",["Everyone uses it every day, because the law requires it.","Banks close.","Prices become perfectly stable, because bitcoin cannot be printed by any government at all."],"Surveys found that few people kept using bitcoin regularly; a law can make money legal, but not trusted or used."]}}, {"lbt11":{"1":["エルサルバドルはビットコインを法律上のお金にし、使う人に約30ドルのボーナスを配り、店に受け取りを義務づけた。お金に要るのが法律だけでなく信頼と習慣なら、いちばんありそうなのは？","使い続ける人はわずかで、多くはボーナスを使ってドルにもどる。",["法律で決まったので、みんなが毎日使う。","銀行がしまる。","ビットコインはどの政府も刷れないので、値段が完全に安定する。"],"調査では、使い続けた人はわずかだった。法律でお金を合法にはできても、信頼して使わせることはできない。"]}});
