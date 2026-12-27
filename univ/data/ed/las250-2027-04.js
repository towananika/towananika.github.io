/* LAS 250 経営学 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜240 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las250u1・las250u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・使う・分析する・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（コースのノーベル賞講演（1991年）・アダム・スミス『国富論』第5編の株式会社の所・フォード『わが一生と事業』（1922年）第7・8章・
     孫子（ジャイルズ訳）第1・3・6篇・コダックの1914年のカタログと会社の年表・テイラー『科学的管理法』（1911年）第2章の自転車の玉の検査・
     デミング研究所の「14の原則」・トヨタ生産方式の公式の説明・コロンビア号事故調査委員会の報告（2003年）6.3節の一部と7.4〜7.5節・
     ミュンスターバーグ『心理学と産業の能率』（1913年）第16・20章・ギャラップ「世界の職場の状態」・
     米国国家運輸安全委員会の大韓航空801便の事故報告（2000年）2.4.2・2.5・2.9.1節・コカ・コーラ社の「ニューコーク」の記事・
     パチョーリ『簿記論』（1494年、ガイスベーク英訳1914年）第1〜3章・ディケンズ『デイヴィッド・コパフィールド』第12章・
     ドロップボックスの創業者のハッカーニュースへの投稿（2007年）とその議論・ポール・グレアム「スケールしないことをせよ」（2013年）・
     J・M・クラーク「事業の加速と需要の法則」（1917年）・スタンフォード大学のブルウィップ効果の記事（1995年）・
     カーネギー「富の福音」（1889年）・ビジネス・ラウンドテーブルの「会社の目的についての声明」（2019年）・米国の改ざん防止包装の規則（21 CFR 211.132）・
     任天堂の沿革・佐々木の京都の老舗の聞き取りの記事（2019年））と
     📘 教科書（OpenStax の Principles of Management・Introduction to Business・Business Ethics・Principles of Marketing・Entrepreneurship・
     Principles of Accounting Volume 2・Principles of Economics 3e の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページ・論文は約140語/分、古い原典は約120語/分、
     技術的な報告と数式のある論文は約100語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（フォード第5章とテイラー第1章は SOC 110、スミスのピン工場は ECO 101、スミス第5編のうち道路と港の所は ECO 101、
     マズローは PSY 101、Business Ethics 3.2・6.2 などはほかの科目）。ホフステードの2011年の論文はサイトが機械の読み取りを止めるので文献だけにした。
     昔の本は、その時代の見方（フォードの「社会部」の家庭調査、テイラーの「選ばれた女工」、カーネギーの富の考え）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las250', ED = '2027-04', PM = 10;
  const BK = {
    pm: ['OpenStax Principles of Management', 'https://openstax.org/books/principles-management/pages/'],
    ib: ['OpenStax Introduction to Business', 'https://openstax.org/books/introduction-business/pages/'],
    be: ['OpenStax Business Ethics', 'https://openstax.org/books/business-ethics/pages/'],
    mk: ['OpenStax Principles of Marketing', 'https://openstax.org/books/principles-marketing/pages/'],
    en: ['OpenStax Entrepreneurship', 'https://openstax.org/books/entrepreneurship/pages/'],
    ma: ['OpenStax Principles of Accounting, Volume 2: Managerial Accounting', 'https://openstax.org/books/principles-managerial-accounting/pages/'],
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { cr: 'Chapter Review Questions', ct: 'Critical Thinking Case', ws: 'Preparing for Tomorrow’s Workplace Skills',
    aq: 'Assessment Questions', tp: 'Thought Provokers', ce: 'Critical Thinking Exercises', dq: 'Discussion Questions' };
  const QS = { cr: 'chapter-review-questions', ct: 'critical-thinking-case', ws: 'preparing-for-tomorrows-workplace-skills',
    aq: 'assessment-questions', tp: 'thought-provokers', ce: 'critical-thinking-exercises', dq: 'discussion-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const FORD = GB(7213), FORDR = 'H. Ford with S. Crowther, My Life and Work (1922)', FORDJ = 'H・フォード、S・クラウザー『わが一生と事業』（1922年）';
  const MUN = GB(15154), MUNR = 'H. Münsterberg, Psychology and Industrial Efficiency (1913)', MUNJ = 'H・ミュンスターバーグ『心理学と産業の能率』（1913年）';
  const CAIB = 'https://www.nasa.gov/wp-content/uploads/2025/04/caib-report.pdf';
  const NTSB = 'https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR0001.pdf';
  const KOD = 'https://www.kodak.com/en/company/page/milestones/';
  const D = {
    las250u1: {
      w: ['Coase argued that using the market has costs: finding the right person, discovering prices, negotiating, writing contracts and checking the work. Inside a firm a manager can direct work without a new bargain each time, so when these costs are high, the firm is cheaper.',
        null,
        'The Dutch East India Company sold shares that could be bought and sold in Amsterdam. An investor who wanted money back could sell to someone else, while the company kept its capital for voyages that took years.',
        'Transaction costs are the costs of using the market itself: searching, bargaining, writing and enforcing contracts. Raw materials, taxes and rent are costs of production, which a firm pays whether it buys outside or makes inside.',
        'With limited liability, a shareholder can lose the money invested but not a house or other savings. That made it much safer for strangers to put money into risky businesses they did not run themselves.'],
      wj: ['コースの考えでは、市場を使うにはお金や手間がかかる。ふさわしい人をさがし、値段を調べ、交渉し、契約を書き、仕事を確かめる。会社の中なら、毎回取り引きしなおさなくても管理者が仕事を指示できるので、この費用が高いときは会社のほうが安い。',
        null,
        'オランダ東インド会社は、アムステルダムで売り買いできる株を売った。お金を取りもどしたい出資者はほかの人に株を売ればよく、会社は何年もかかる航海のための資金を持ちつづけられた。',
        '取引費用は、市場そのものを使うための費用：さがす・交渉する・契約を書いて守らせる。原料・税金・家賃は生産の費用で、外から買っても中でつくっても払う。',
        '有限責任なら、株主は出したお金は失っても、家やほかの貯金までは失わない。だから、自分で経営しない危ない事業にも、知らない人どうしがずっと安心してお金を出せるようになった。'],
      r: {
        1: ['A small company used to keep three designers on staff. Now it hires freelance designers for each job through an online platform that shows ratings, prices and past work. By Coase’s logic, which explanation fits best?', 'The platform made finding, pricing and checking designers cheaper, so buying design on the market now costs less than organizing it inside',
          ['The platform made transaction costs higher, so the company had to stop hiring', 'Coase’s idea says firms should always do every task inside', 'Freelancers are always better designers than employees'],
          'Ratings, posted prices and examples of past work cut the costs of searching, bargaining and checking. When transaction costs fall, Coase predicts that firms buy more from the market and keep fewer tasks inside.']
      },
      rj: {
        1: ['ある小さな会社は、前はデザイナーを3人やとっていた。今は、評価・値段・前の作品が見えるネットの仲介サービスで、仕事ごとにフリーのデザイナーにたのんでいる。コースの理屈でいちばん合う説明は？', '仲介サービスでデザイナーをさがし、値段を決め、確かめるのが安くなったので、デザインを市場で買うほうが中で組織するより安くなった',
          ['仲介サービスで取引費用が上がったので、会社は人をやとえなくなった', 'コースの考えでは、会社はいつも全部の仕事を中でするべき', 'フリーのデザイナーはいつも社員よりうまい'],
          '評価・はっきりした値段・前の作品の例は、さがす・交渉する・確かめる費用を下げる。取引費用が下がると、コースの考えでは、会社は市場からより多く買い、中に残す仕事は少なくなる。']
      },
      x: [['In his 1991 Nobel lecture, what puzzle did Ronald Coase say led him to the idea of transaction costs?', 'If prices coordinate everything, why do firms, where managers coordinate by command, exist at all, some of them very large?',
          ['Why some countries have no money', 'Why the prices of shares rise and fall', 'Why governments tax profits'],
          'Coase said economists described the price system as doing all the coordination, yet there were managers whose job was to coordinate, and very large factories in the West, while Lenin said Russia would be run as one big factory. By the summer of 1932 he had the answer: using prices has costs.'],
        ['In The Wealth of Nations (1776), why did Adam Smith expect "negligence and profusion" in joint-stock companies?', 'Their directors manage other people’s money rather than their own, so they watch it less carefully',
          ['Their shareholders work too hard in the business', 'They are always too small to make a profit', 'They are not allowed to pay dividends'],
          'Smith wrote that directors are "the managers rather of other people’s money than of their own". Economists now call this the principal–agent problem, and modern companies try to reduce it with audits, boards and pay tied to results.'],
        ['A museum wants one sentence linking Adam Smith’s view of joint-stock companies (1776) and Coase’s view of the firm (1937). Which is most accurate?', 'Coase explained why firms exist at all, and Smith pointed to a cost of running them: managers of shared money may be careless. Together they show both a benefit and a cost of organizing inside a company',
          ['Both argued that companies should be banned', 'Smith invented transaction costs, and Coase only repeated him', 'Neither of them wrote about companies'],
          'Coase asks why firms exist (to save transaction costs); Smith shows a cost of running them (people managing money that is not theirs). A useful theory of the firm needs both sides.']],
      xj: [['1991年のノーベル賞講演で、ロナルド・コースは、どんな謎から取引費用の考えにたどりついたと言っている？', '値段がすべてを調整するなら、なぜ管理者が命令で調整する会社があり、とても大きな会社まであるのか',
          ['なぜお金のない国があるのか', 'なぜ株の値段が上がり下がりするのか', 'なぜ政府は利益に税をかけるのか'],
          'コースによると、経済学者は値段のしくみがすべてを調整すると説明したのに、調整を仕事にする管理者がいて、西側にはとても大きな工場があった。レーニンはロシアを一つの大きな工場のように動かすと言った。1932年の夏までに、彼は答えを見つけた：値段を使うには費用がかかる。'],
        ['『国富論』（1776年）で、アダム・スミスはなぜ株式会社では「怠慢と浪費」が起きると考えた？', '取締役は自分のお金でなくほかの人のお金を管理するので、注意が足りなくなるから',
          ['株主が仕事をしすぎるから', '株式会社はいつも小さすぎて利益が出ないから', '配当を払うことが禁じられているから'],
          'スミスは、取締役は「自分のお金というより、ほかの人のお金の管理者」だと書いた。今の経済学ではプリンシパル・エージェント問題と呼び、今の会社は監査・取締役会・成果に結びつけた報酬でそれを小さくしようとする。'],
        ['博物館が、アダム・スミスの株式会社の見方（1776年）とコースの会社の見方（1937年）を結ぶ一文をのせたい。いちばん正確なのは？', 'コースはそもそも会社がなぜあるかを説明し、スミスは会社を動かすときの費用（みんなのお金を管理する人は不注意になりうる）を示した。二人で、会社の中で組織することのよい点と費用の両方がわかる',
          ['二人とも会社は禁止すべきだと言った', 'スミスが取引費用を考え出し、コースはくり返しただけ', '二人とも会社について書いていない'],
          'コースは会社がなぜあるかを問い（取引費用をへらすため）、スミスは会社を動かす費用（自分のものでないお金を管理する人）を示す。役に立つ会社の理論には両方がいる。']],
      f: { tm: 'Example: "My café does these inside: making drinks, cleaning and training new staff. It buys these from outside: coffee beans, accounting and a delivery app. Drinks and training happen every day and need our own know-how, so hiring and directing people is cheaper than finding and bargaining with someone new each time. Accounting is needed only a few times a month and is easy to check, so buying it from an accountant costs less. This fits Coase: we keep inside the work that would cost too much to bargain for again and again."',
        tmj: '例：「わたしのカフェが中でしていること：飲みものをつくる、そうじ、新しい人の研修。外から買っているもの：コーヒー豆、会計、宅配アプリ。飲みものと研修は毎日あって店の中のノウハウがいるので、毎回新しい人をさがして交渉するより、人をやとって指示するほうが安い。会計は月に数回で、確かめやすいので、会計士から買うほうが安い。コースの考えに合う：何度も交渉しなおすと高くつく仕事を中に残している。」',
        refs: ['R. Coase (1937), The Nature of the Firm, Economica 4(16)', 'O. Williamson (1981), The Economics of Organization: The Transaction Cost Approach, American Journal of Sociology 87(3)', 'O. Gelderblom, A. de Jong, J. Jonker (2013), The Formative Years of the Modern Corporation: The Dutch East India Company VOC, 1602–1623, Journal of Economic History 73(4)'] },
      ...RD(src('R. H. Coase, "The Institutional Structure of Production", Nobel Prize lecture (1991)', 'R・H・コース「生産の制度的な構造」ノーベル経済学賞の講演（1991年）', 'https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/', 36,
          'Find where Coase says he had the answer "by the summer of 1932". Which costs does he list? Why does he call the firm "that little planned society", and what does he mean by "blackboard economics"?',
          'コースが「1932年の夏までに」答えを見つけたと言う所をさがす。どんな費用をあげている？ なぜ会社を「あの小さな計画社会」と呼ぶ？ 「黒板の経済学」とはどういう意味？'),
        src('A. Smith, The Wealth of Nations (1776), Book V, Chapter I, Part III, Article I, the passage on joint-stock companies, from "Joint-stock companies, established either by royal charter…" to "…both mismanaged and confined it"', 'アダム・スミス『国富論』（1776年）第5編第1章第3節第1項のうち株式会社の所（「勅許か議会の法でつくられた株式会社は…」から「…運営をあやまり、商売をせばめた」まで。英語）', GB(3300), 6,
          'Write Smith’s two differences between a private partnership and a joint-stock company. Copy the sentence about "other people’s money". Is his worry still true of companies today? Give one example.',
          'スミスがあげる、ふつうの共同経営と株式会社の二つのちがいを書く。「ほかの人のお金」の文を書きうつす。この心配は今の会社にもあてはまる？ 例を一つあげる。'),
        tb('ib', '4.3', 'Corporations: Limiting Your Liability', '4-3-corporations-limiting-your-liability', 19,
          'Make a table of the advantages and disadvantages of a corporation. Which advantage comes from limited liability, and which from shares that can be sold?',
          '株式会社のよい点と悪い点の表をつくる。どのよい点が有限責任から、どれが売り買いできる株から来ている？'),
        tb('ib', '4.1', 'Going It Alone: Sole Proprietorships', '4-1-going-it-alone-sole-proprietorships', 10,
          'Why does a sole proprietor have unlimited liability? Name one kind of small business for which this form still makes sense, and say why.',
          '個人事業主はなぜ無限責任？ この形が今でも合う小さな商売を一つあげ、理由を書く。'),
        tb('pm', '4.3', 'Organizational Designs and Structures', '4-3-organizational-designs-and-structures', 21,
          'Compare a mechanistic and an organic structure. Using Coase’s idea, which tasks would each kind of organization keep inside, and which would it buy?',
          '機械的な組織と有機的な組織をくらべる。コースの考えを使うと、それぞれどの仕事を中に残し、どれを外から買う？'),
        tb('pm', '3.3', 'The Industrial Revolution', '3-3-the-industrial-revolution', 7,
          'How did factories change the work of managers compared with work done at home? Name one new problem that factories created.',
          '工場は、家でする仕事とくらべて、管理者の仕事をどう変えた？ 工場が生んだ新しい問題を一つあげる。'),
        qp('ib', 4, 'ws', 'Choose two of the workplace-skills tasks and answer them briefly, using one company you know.',
          '「明日の職場のための力」の課題から二つえらび、知っている会社を一つ使って短く答える。')),
      px: [['What are transaction costs?', 'The costs of using the market: finding the right partner, discovering prices, negotiating, writing contracts, checking the work and settling disputes.', 'Searching, bargaining, checking.'],
        ['According to Coase, when does a firm stop growing?', 'When organizing one more task inside costs as much as buying it on the market, or as much as another firm would need to do it.', 'Compare the two costs.'],
        ['What puzzle did Lenin’s "one big factory" pose for Coase?', 'Economists said a whole economy could not be run by planning, yet large firms in the West were planned inside. Coase had to explain why planning works inside firms.', 'Planning inside and outside.'],
        ['Give Smith’s two differences between a private partnership and a joint-stock company.', 'In a joint-stock company a member can sell the share to another person without consent, and is liable only up to the share; in a partnership a member needs consent and is liable with the whole fortune.', 'Selling and liability.'],
        ['Why did limited liability and tradable shares help long, risky projects?', 'Investors could lose only what they put in and could sell their shares at any time, so many strangers were willing to pool money for many years.', 'Risk and a way out.'],
        ['Write a short paragraph: why might a company that uses many freelancers still keep some workers on staff?', 'Example: "Some tasks happen every day, need trust or knowledge of the company, or are hard to check from outside. For these, searching and bargaining again each time would cost more than hiring someone and directing them."', 'Frequent, hard to check.']],
      pxj: [['取引費用とは？', '市場を使う費用。ふさわしい相手をさがす、値段を調べる、交渉する、契約を書く、仕事を確かめる、もめごとを解決する。', 'さがす・交渉・確かめる。'],
        ['コースによると、会社はいつ大きくなるのを止める？', 'もう一つの仕事を中で組織する費用が、市場で買う費用（またはほかの会社がする費用）と同じになったとき。', '二つの費用をくらべる。'],
        ['レーニンの「一つの大きな工場」は、コースにどんな謎をなげかけた？', '経済学者は国全体を計画で動かすのは無理だと言うのに、西側の大会社の中は計画で動いていた。コースは、なぜ会社の中では計画がうまくいくのかを説明する必要があった。', '中の計画と外の計画。'],
        ['スミスがあげる、共同経営と株式会社の二つのちがいは？', '株式会社では、仲間の同意なしに株をほかの人に売れて、責任は株の分だけ。共同経営では、ゆずるのに同意がいり、責任は全財産におよぶ。', '売ること・責任。'],
        ['有限責任と売り買いできる株は、なぜ長くて危ない事業を助けた？', '出資者は出した分しか失わず、いつでも株を売れるので、多くの知らない人が何年もお金を出し合う気になった。', '危険と出口。'],
        ['短い段落で書く：フリーの人を多く使う会社でも、なぜ一部の人は社員として残す？', '例：「毎日ある仕事、会社への信頼や知識がいる仕事、外からは確かめにくい仕事がある。そういう仕事は、毎回さがして交渉するより、人をやとって指示するほうが安い。」', '毎日・確かめにくい。']]
    },
    las250u2: {
      w: ['In 1913 workers quit so often that Ford had to hire several workers a year for each job. Every new worker had to be found and trained, and new workers made more mistakes. Higher pay cut these costs.',
        null,
        'To receive the profit share, workers had to meet company standards for their home and private life, checked by investigators of the company’s Social (often called Sociological) Department. Ford himself admitted that "a certain amount of paternalism did develop".',
        'Turnover of about 370 percent means the company hired about 3.7 times as many workers in a year as it had jobs. Ford wrote that it had needed to hire about 53,000 a year to keep a force of 14,000.',
        'Ford moved to an eight-hour day with three shifts, so the factory could run longer while each worker worked fewer hours. Shorter, better-paid work made the jobs much more worth keeping.'],
      wj: ['1913年には人がやめすぎて、フォードは一つの仕事に1年で何人もやとう必要があった。新しい人は毎回さがして研修しなければならず、新人はまちがいも多かった。高い給料は、この費用をへらした。',
        null,
        '利益の分け前を受けるには、家庭や私生活が会社の基準に合う必要があり、会社の「社会部」（ふつう「社会学部」と呼ばれる）の調査員が確かめた。フォード自身も「いくらかの家父長主義が生まれた」とみとめている。',
        '離職率が約370%とは、1年に仕事の数の約3.7倍の人をやとったということ。フォードは、1万4000人の働き手を保つのに、1年に約5万3000人をやとう必要があったと書いている。',
        'フォードは1日8時間の3交代に変えたので、工場は長く動き、一人ひとりの働く時間は短くなった。短くて給料のよい仕事は、ずっと続けたい仕事になった。'],
      r: {
        1: ['A café loses about half its staff every few months, and each new worker needs two weeks of training. The owner is thinking of paying 20 percent above the local wage. Which result would show that the higher pay works as an efficiency wage?', 'Fewer people quit and the work is done better, so the savings on hiring and training cover the extra pay',
          ['More people apply, but just as many quit as before', 'The café raises its prices to pay for the higher wages', 'The owner pays the newest workers less to balance it out'],
          'An efficiency wage pays for itself: lower turnover, less training and more effort save as much as the extra pay costs, or more. If people do not quit less or work better, the higher wage is only a cost.']
      },
      rj: {
        1: ['あるカフェでは、数か月ごとに店員の約半分がやめ、新人には2週間の研修がいる。店主は地域の相場より20%高く払おうか考えている。高い給料が効率賃金として働いていると示すのは、どの結果？', 'やめる人がへり、仕事の質も上がって、やとう・研修する費用がへった分で上乗せの給料がまかなえる',
          ['応募はふえたが、やめる人の数は前と同じ', '高い給料のために、カフェが値段を上げる', 'つり合いをとるために、いちばん新しい人の給料を下げる'],
          '効率賃金は、自分で自分の費用をまかなう：やめる人がへり、研修がへり、がんばりがふえて、上乗せの分と同じかそれ以上の節約になる。やめる人がへらず、仕事もよくならないなら、高い給料はただの費用。']
      },
      x: [['In My Life and Work (1922), how did Henry Ford describe the five-dollar day of 1914?', 'As a kind of profit-sharing: a share of profits added to wages, but only for workers who met conditions about their home life and habits',
          ['As a gift that every worker received from the first day, with no conditions', 'As a wage set by the government', 'As a loan that workers had to pay back'],
          'Ford wrote that the plan "was to distribute profits" in advance to workers employed six months or more, "on conditions": the man and his home had to meet standards checked by about fifty investigators of the Social Department.'],
        ['According to Ford’s chapter "Wages", how many workers did the company have to hire in a year to keep a force of 14,000 before the plan, and how many did it hire in 1915?', 'About 53,000 a year before; only 6,508 in 1915, mostly because the business was growing',
          ['About 14,000 in both years', 'About 200 before and 2,000 in 1915', 'It never needed to hire anyone'],
          'Ford gives these numbers to show that the higher wage cut turnover. He adds that with the old turnover, the larger company would have needed to hire nearly 200,000 men a year.']],
      xj: [['『わが一生と事業』（1922年）で、ヘンリー・フォードは1914年の「日給5ドル」をどう説明している？', '一種の利益の分配：利益の分け前を給料に足すが、家庭生活や習慣についての条件を満たした人だけ',
          ['だれもが初日から条件なしで受けとる贈りもの', '政府が決めた給料', '働く人があとで返す貸付け'],
          'フォードは、この計画は「利益を分ける」もので、6か月以上働いた人に前もって分け、「条件つき」だったと書いた。本人と家庭が基準を満たすことを、社会部の約50人の調査員が確かめた。'],
        ['フォードの章「賃金」によると、計画の前、1万4000人の働き手を保つのに1年で何人やとう必要があった？ 1915年には何人やとった？', '前は1年に約5万3000人。1915年は6508人だけで、それもほとんどは事業が大きくなったため',
          ['どちらの年も約1万4000人', '前は約200人、1915年は2000人', 'やとう必要はまったくなかった'],
          'フォードはこの数字で、高い給料が離職をへらしたことを示す。さらに、昔の離職のままなら、大きくなった会社は1年に20万人近くやとう必要があったと書いている。']],
      f: { tm: 'Example: "I asked my cousin, who left a call-center job after eight months. The pay was a little low, but she said the real reason was the work: the same complaints all day, a timer on every call, and a supervisor who spoke to her only about mistakes. Her new job pays about the same, but she can solve problems herself. So for her, pay was not the main reason; the work and the people were."',
        tmj: '例：「8か月でコールセンターをやめたいとこに聞いた。給料は少し安かったが、本当の理由は仕事だったと言う：一日中同じ苦情、電話ごとのタイマー、まちがいのことしか話さない上司。今の仕事の給料はほとんど同じだが、自分で問題を解決できる。いとこにとって、いちばんの理由は給料ではなく、仕事と人だった。」',
        refs: ['D. Raff, L. Summers (1987), Did Henry Ford Pay Efficiency Wages?, Journal of Labor Economics 5(4)', 'C. Shapiro, J. Stiglitz (1984), Equilibrium Unemployment as a Worker Discipline Device, American Economic Review 74(3)', 'S. Meyer (1981), The Five Dollar Day: Labor Management and Social Control in the Ford Motor Company, 1908–1921'] },
      ...RD(src(FORDR + ', Chapter VIII "Wages"', FORDJ + '第8章「賃金」（英語）', FORD, 42,
          'Find the three groups of workers who could share in the profits, and Ford’s numbers on hiring in 1914 and 1915. Why did he say going back to the market rate would be "the worst sort of bad business"? Which of his conditions would we call an invasion of privacy today?',
          '利益の分け前を受けられた三つのグループと、1914年と1915年のやとった人数の数字をさがす。市場の相場にもどるのは「いちばん悪い商売」だと、なぜ言った？ 条件のうち、今ならプライバシーの侵害と呼ぶものはどれ？'),
        src(FORDR + ', Chapter VII "The Terror of the Machine"', FORDJ + '第7章「機械のおそろしさ」（英語）', FORD, 36,
          'Ford says repetitive work is "a terrifying prospect to a certain kind of mind" but not to most of his workers. What evidence does he give? Notice his old-fashioned words for disabled workers. What would a worker who quit in 1913 answer him?',
          'フォードは、くり返しの仕事は「ある種の人にはおそろしい」が、多くの働き手にはそうでないと言う。どんな証拠をあげている？ 障害のある働き手についての古い言葉づかいにも気をつける。1913年にやめた人なら、どう言い返す？'),
        tb('pm', '3.4', 'Taylor-Made Management', '3-4-taylor-made-management', 19,
          'How did scientific management and the moving assembly line raise output? What did workers lose?',
          '科学的管理法と流れ作業は、どうやって生産をふやした？ 働く人は何を失った？'),
        tb('be', '6.4', 'Privacy in the Workplace', '6-4-privacy-in-the-workplace', 18,
          'Which kinds of monitoring does the section accept, and which does it question? Compare them with the home visits of Ford’s Social Department.',
          'この節は、どんな見張りをみとめ、どれを疑問に思っている？ フォードの社会部の家庭訪問とくらべる。'),
        tb('ec', '21.3', 'What Causes Changes in Unemployment over the Short Run', '21-3-what-causes-changes-in-unemployment-over-the-short-run', 13,
          'Find the efficiency wage theory in this section. Why can it make wages "sticky" and keep some people unemployed?',
          'この節の効率賃金の理論をさがす。なぜ給料が下がりにくくなり、失業する人が出ることがある？'),
        qp('pm', 3, 'cr', 'Answer the review questions on scientific management and the human relations movement.',
          '科学的管理法と人間関係論についての章末の問いに答える。')),
      px: [['What was Ford’s turnover problem in 1913?', 'Workers quit so often that the company hired several times as many people a year as it had jobs (about 53,000 to keep 14,000), and every new worker had to be found and trained.', '53,000 for 14,000.'],
        ['Define an efficiency wage.', 'A wage above the market rate that pays for itself through lower turnover, less training, more effort and better workers.', 'It pays for itself.'],
        ['What conditions did Ford attach to the profit share?', 'Six months of service; belonging to one of three groups (married men caring for their families, thrifty single men over 22, young men or women supporting relatives); and a home that met company standards, checked by investigators.', 'Service, group, home.'],
        ['Why did Ford fear simply putting the raise "in the pay envelopes"?', 'He believed a sudden large raise might be taken as "easy money" and lower work standards.', 'Easy money.'],
        ['By Ford’s own account, how did turnover change after the plan?', 'In 1915 the company hired only 6,508 men, mostly for growth, and later turnover was about 3 to 6 percent a month.', '6,508.'],
        ['Write a short paragraph: when is high pay a good business decision, and when is it not?', 'Example: "High pay helps when turnover and training are costly and effort is hard to watch, as at Ford in 1913. It helps less when workers are easy to replace, or when the work itself drives people away, because then pay alone will not keep them."', 'Turnover, training, the work.']],
      pxj: [['1913年のフォードの離職の問題とは？', '人がやめすぎて、1年に仕事の数の何倍もの人をやとい（1万4000人を保つのに約5万3000人）、新人を毎回さがして研修する必要があった。', '1万4000人に5万3000人。'],
        ['効率賃金を説明する。', '市場の相場より高い給料で、離職がへる・研修がへる・がんばりがふえる・よい人が来ることで、自分の費用をまかなうもの。', '自分でまかなう。'],
        ['フォードは利益の分け前にどんな条件をつけた？', '6か月以上働くこと。三つのグループのどれかに入ること（家族の面倒を見る既婚の男性、22歳以上の倹約する独身の男性、親族をささえる若い男性か女性）。家庭が会社の基準に合うこと（調査員が確かめる）。', '勤続・グループ・家庭。'],
        ['フォードは、なぜ上乗せをそのまま「給料袋に入れる」ことをおそれた？', '急に大きく上がると「楽なお金」と受けとられ、仕事の水準が下がると考えたから。', '楽なお金。'],
        ['フォード自身の説明では、計画のあと離職はどう変わった？', '1915年にやとったのは6508人だけで、ほとんどは事業の拡大のため。のちの離職は月に約3〜6%。', '6508人。'],
        ['短い段落で書く：高い給料がよい判断なのはどんなとき？ そうでないのは？', '例：「1913年のフォードのように、離職と研修の費用が高く、がんばりを見張りにくいとき、高い給料は役に立つ。代わりの人をすぐ見つけられるときや、仕事そのものが人を遠ざけるときは、給料だけでは人は残らない。」', '離職・研修・仕事。']]
    },
    las250u3: {
      w: ['Porter calls doing the same activities better than rivals "operational effectiveness". It is necessary, but rivals copy best practices quickly. Strategy is a different set of activities with trade-offs, which is much harder to copy.',
        'With one type of plane, any pilot can fly any plane, mechanics train for one model, and fewer kinds of spare parts are needed. This simplicity cuts costs and speeds up turnarounds.',
        'The choices fit together: one plane type, short direct routes, no meals, no assigned seats and fast turnarounds each support low cost. A rival copying only cheap fares would still carry the costs of its hub system, so its costs would not fall.',
        'With no meals to load and no seats to assign, cleaning and boarding were faster, so a plane could leave the gate again in about 10 to 15 minutes and fly more trips a day.',
        null],
      wj: ['ポーターは、同じ活動をライバルよりうまくすることを「業務の効果」と呼ぶ。それは必要だが、ライバルはよいやり方をすぐまねる。戦略は、トレードオフのある、ちがう活動の組み合わせで、ずっとまねしにくい。',
        '機種が一つなら、どのパイロットもどの機体でも飛べ、整備士は一つの型だけ習えばよく、予備の部品の種類も少ない。この単純さが費用を下げ、折り返しを速くする。',
        '選んだことがかみ合っていた：一つの機種、短い直行便、食事なし、座席指定なし、速い折り返しが、どれも低い費用をささえる。安い運賃だけをまねたライバルは、ハブのしくみの費用をかかえたままなので、費用は下がらない。',
        '積みこむ食事も、決める座席もないので、そうじと搭乗が速く、飛行機は約10〜15分でまたゲートを出られ、1日に多くの便を飛べた。',
        null],
      r: {
        4: ['Mina is a second-year student who wants to become a data analyst. She also enjoys drama club, a part-time job, a language exchange and a reading circle, and has too little time for all of them. Which plan best follows Porter’s idea of strategy?', 'Choose activities that support each other for her goal, such as statistics classes and a data project at her job, and decide which good activities to drop for now',
          ['Do every activity a little faster by sleeping less', 'Copy exactly what the top student in her year does', 'Change her goal every month to keep every option open'],
          'Porter says strategy is a set of activities that fit together, and it requires trade-offs. Doing everything faster is only efficiency, and copying someone else gives no position of her own.']
      },
      rj: {
        4: ['ミナは2年生で、データ分析の仕事につきたい。演劇部・アルバイト・言語交換・読書会も好きだが、全部をする時間はない。ポーターの戦略の考えにいちばん合う計画は？', '目標のためにささえ合う活動（統計の授業、アルバイト先でのデータの仕事など）をえらび、今はやめるよい活動を決める',
          ['ねる時間をへらして、どの活動も少しずつ速くする', '学年でいちばんの学生がしていることを、そのまままねる', 'すべての道を残すために、毎月目標を変える'],
          'ポーターは、戦略はかみ合う活動の組み合わせで、トレードオフが必要だと言う。全部を速くするのは効率にすぎず、人のまねでは自分の立ち位置にならない。']
      },
      x: [['In The Art of War (Giles translation), chapter VI "Weak Points and Strong", what happens to an army that sends reinforcements everywhere?', 'It will everywhere be weak',
          ['It will win every battle', 'It will force the enemy to retreat at once', 'It will never need supplies'],
          'Sun Tzu writes: "If he sends reinforcements everywhere, he will everywhere be weak." Trying to be strong at every point spreads resources thin. It is an old form of Porter’s point that strategy needs trade-offs.'],
        ['In chapter VI of The Art of War, what does Sun Tzu compare military tactics to, and why?', 'Water: it runs away from high places and shapes its course to the ground, as tactics should avoid what is strong, strike at what is weak and fit each situation',
          ['Fire, because it destroys everything quickly', 'A mountain, because it never moves', 'The wind, because nobody can see it'],
          'Sun Tzu says water "runs away from high places", and so "the way is to avoid what is strong and to strike at what is weak"; as water has no constant shape, war has no constant conditions. Southwest did something similar: it flew short routes from smaller airports that the big airlines served poorly.']],
      xj: [['『孫子』（ジャイルズ英訳）第6「虚実」篇で、どこにでも援軍を送る軍はどうなる？', 'どこでも弱くなる',
          ['すべての戦いに勝つ', 'すぐに敵を退かせる', '補給がいらなくなる'],
          '孫子は「どこにでも援軍を送れば、どこでも弱くなる」と書く。どこでも強くあろうとすると、力がうすく広がる。戦略にはトレードオフがいるというポーターの考えの、古い形。'],
        ['『孫子』第6篇で、孫子は戦い方を何にたとえている？ それはなぜ？', '水：高い所をさけて流れ、地形に合わせて形を変える。戦い方も、強い所をさけて弱い所をつき、場面ごとに合わせるべきだから',
          ['火：何でもすぐにこわすから', '山：決して動かないから', '風：だれにも見えないから'],
          '孫子は、水は「高い所をさけて」流れるので、「強い所をさけ、弱い所をつく」のが道だと言い、水に決まった形がないように、戦いにも決まった条件はないと言う。サウスウエストも似たことをした：大手がよく飛ばない、小さな空港からの短い路線を飛んだ。']],
      f: { tm: 'Example: "My main goal this semester is to pass the bookkeeping exam in June. I will not join the weekend futsal team this semester, although I enjoy it, because it takes two half-days a week. That time goes to two practice tests every Saturday. Futsal is not a bad activity, but I cannot do everything well at once. I will rejoin after the exam."',
        tmj: '例：「今学期の目標は、6月の簿記の試験に受かること。好きだけれど、今学期は週末のフットサルのチームに入らない。週に半日を2回使うから。その時間は、毎週土曜の模擬試験2回にあてる。フットサルは悪い活動ではないが、全部を同時にうまくはできない。試験のあとでまた入る。」',
        refs: ['M. E. Porter (1996), What Is Strategy?, Harvard Business Review 74(6)', 'M. E. Porter (1985), Competitive Advantage: Creating and Sustaining Superior Performance', 'J. H. Gittell (2003), The Southwest Airlines Way: Using the Power of Relationships to Achieve High Performance'] },
      ...RD(src('Sun Tzu, The Art of War (translated by L. Giles, 1910), chapters I "Laying Plans", III "Attack by Stratagem" and VI "Weak Points and Strong"', '孫子『兵法』（ジャイルズの英訳、1910年）第1「計」・第3「謀攻」・第6「虚実」篇（英語）', GB(17405), 20,
          'Copy the sentence about sending reinforcements "everywhere" and the comparison with water. Which of Southwest’s choices fit "avoid what is strong and strike at what is weak"? Which of Sun Tzu’s ideas do not fit business at all?',
          '「どこにでも」援軍を送る文と、水のたとえを書きうつす。サウスウエストの選択のうち「強い所をさけ、弱い所をつく」に合うのはどれ？ 孫子の考えのうち、商売にはまったく合わないのはどれ？'),
        tb('pm', '8.4', 'A Firm’s Micro Environment: Porter’s Five Forces', '8-4-a-firms-micro-environment-porters-five-forces', 9,
          'Apply the five forces to the airline industry. Against which force does a low-cost system like Southwest’s protect a company best?',
          '五つの力を航空業界にあてはめる。サウスウエストのような低費用のしくみは、どの力からいちばんよく会社を守る？'),
        tb('pm', '8.5', 'The Internal Environment', '8-5-the-internal-environment', 11,
          'What makes a resource valuable, rare and hard to imitate? Is a set of activities that fit together such a resource? Why?',
          '資源が価値があり、めずらしく、まねしにくいのはどんなとき？ かみ合った活動の組み合わせは、そういう資源と言える？ なぜ？'),
        tb('pm', '8.6', 'Competition, Strategy, and Competitive Advantage', '8-6-competition-strategy-and-competitive-advantage', 9,
          'Explain cost leadership and differentiation. Why does trying to do both at once often fail?',
          'コストのリーダーシップと差別化を説明する。両方を同時にしようとすると、なぜうまくいかないことが多い？'),
        tb('pm', '9.4', 'Strategic Objectives and Levels of Strategy', '9-4-strategic-objectives-and-levels-of-strategy', 12,
          'Name the levels of strategy. At which level are choices like Southwest’s one plane type and quick turnarounds made?',
          '戦略の段階を書き出す。サウスウエストの一つの機種や速い折り返しのような選択は、どの段階で決まる？'),
        tb('pm', '9.5', 'Planning Firm Actions to Implement Strategies', '9-5-planning-firm-actions-to-implement-strategies', 15,
          'How does a firm turn a strategy into actions people take on Monday? Which of the actions in the section would Southwest have needed most when it first grew beyond Texas?',
          '会社は戦略を、月曜日に人がする行動にどう変える？ サウスウエストがテキサスの外へ広がりはじめたとき、この節の行動のうちどれがいちばん必要だった？'),
        qp('pm', 8, 'ct', 'Read the case and answer its questions. Then name one trade-off the company in the case would have to make.',
          '事例を読んで問いに答える。そのあと、事例の会社がしなければならないトレードオフを一つあげる。'),
        qp('pm', 9, 'cr', 'Answer the review questions on vision, mission and strategic objectives.',
          'ビジョン・使命・戦略目標についての章末の問いに答える。')),
      px: [['For Porter, what is the difference between operational effectiveness and strategy?', 'Operational effectiveness is doing similar activities better than rivals, which they can copy; strategy is choosing different activities, with trade-offs, to deliver a unique kind of value.', 'Better versus different.'],
        ['Name three Southwest choices that fit together.', 'One aircraft type (the Boeing 737); short direct routes, often from smaller airports; no meals and no assigned seats, for quick turnarounds.', 'Plane, routes, turnaround.'],
        ['Why is a system of activities harder to copy than one activity?', 'A rival must copy all the parts and the way they fit; copying one part gives little of the benefit and may clash with its other choices.', 'Fit.'],
        ['What does Sun Tzu say about sending reinforcements everywhere?', '"If he sends reinforcements everywhere, he will everywhere be weak."', 'Everywhere weak.'],
        ['Name the five forces.', 'Rivalry among existing firms, the threat of new entrants, the threat of substitutes, the bargaining power of buyers and the bargaining power of suppliers.', 'Five pressures.'],
        ['Write a short paragraph: choose a shop or app you use and name one thing it has clearly chosen not to do.', 'Example: "A cheap haircut chain takes no bookings, does not wash hair and sells no products. So each cut takes ten minutes and the price stays low. Customers who want a long, relaxing visit go elsewhere; that is the trade-off."', 'What it gives up.']],
      pxj: [['ポーターにとって、業務の効果と戦略のちがいは？', '業務の効果は、似た活動をライバルよりうまくすることで、まねされる。戦略は、トレードオフのあるちがう活動をえらび、独自の価値をとどけること。', 'うまく、とちがう。'],
        ['かみ合ったサウスウエストの選択を三つあげる。', '一つの機種（ボーイング737）。小さな空港からが多い短い直行便。速い折り返しのための、食事なし・座席指定なし。', '機種・路線・折り返し。'],
        ['活動の組み合わせは、なぜ一つの活動よりまねしにくい？', 'ライバルは全部の部分とそのかみ合い方をまねる必要がある。一つだけまねても効果は小さく、自分のほかの選択とぶつかることもある。', 'かみ合い。'],
        ['孫子は、どこにでも援軍を送ることについて何と言う？', '「どこにでも援軍を送れば、どこでも弱くなる」。', 'どこでも弱い。'],
        ['五つの力を書き出す。', '今ある会社どうしの競争、新しく入ってくる会社の脅威、代わりになるものの脅威、買い手の交渉力、売り手（仕入れ先）の交渉力。', '五つの圧力。'],
        ['短い段落で書く：使っている店かアプリを一つえらび、はっきり「しない」と決めていることを一つあげる。', '例：「安い散髪のチェーンは、予約を受けず、髪を洗わず、商品も売らない。だから1回10分で、値段も安い。ゆっくりくつろぎたい客はほかへ行く。それがトレードオフ。」', 'あきらめていること。']]
    },
    las250u4: {
      w: ['Film and photo printing earned Kodak large profits on every picture taken. A camera with no film threatened that income, so the company kept investing in digital technology but moved slowly to change its main business.',
        null,
        'Listening to the best customers and improving the most profitable products is usually the right thing to do. The trap is that the same good habits make leaders ignore cheap, weak new products until those products are good enough.',
        'Kodak filed for bankruptcy protection in January 2012, 37 years after its own engineer built the first digital camera in 1975.',
        'A separate team is not judged by the old business’s profits and customers, so it can grow a small new market and even compete with the company’s own products.'],
      wj: ['フィルムと写真のプリントは、写真が1枚とられるごとにコダックに大きな利益をもたらした。フィルムのいらないカメラはその収入をおびやかすので、会社はデジタル技術に投資しつづけたが、主な事業を変えるのはおそかった。',
        null,
        'いちばんよい客の声を聞き、いちばんもうかる製品をよくするのは、ふつうは正しい。わなは、同じよい習慣のせいで、安くて弱い新しい製品を、それが十分よくなるまで無視してしまうこと。',
        'コダックは2012年1月に破産の保護を申請した。自社の技術者が1975年に最初のデジタルカメラをつくってから37年後だった。',
        '別のチームは、古い事業の利益や客で評価されないので、小さな新しい市場を育て、自社の製品と競争することさえできる。'],
      r: {
        1: ['A free phone app edits photos much worse than professional software, but students and hobbyists use it because it is cheap and easy. It gets better every year. By Christensen’s idea, what is most likely to happen?', 'It may become good enough for many professional users, while the leading software firm keeps serving its most demanding customers until it is too late',
          ['It will stay a toy forever because it started out worse', 'The leading firm will win, because the better product always wins', 'Professional users will never change their software'],
          'A disruptive innovation starts worse and cheaper, in a market that the leaders ignore, and then improves faster than mainstream customers’ needs grow. By the time it is good enough, the leader’s customers have started to move.']
      },
      rj: {
        1: ['無料のスマホのアプリは、写真の編集がプロのソフトよりずっと下手だが、安くて簡単なので学生や趣味の人が使う。毎年よくなっていく。クリステンセンの考えで、いちばん起きそうなことは？', '多くのプロにとっても十分よいものになるかもしれず、そのあいだ大手のソフトの会社は、手おくれになるまで、いちばん要求の高い客に向けて仕事をつづける',
          ['はじめが下手だったので、ずっとおもちゃのまま', 'よいほうの製品がいつも勝つので、大手が勝つ', 'プロは決してソフトを変えない'],
          '破壊的イノベーションは、大手が無視する市場で、下手で安いものとして始まり、ふつうの客が求めるものより速くよくなる。十分よくなったころには、大手の客が動きはじめている。']
      },
      x: [['According to Kodak’s own company timeline, what was the first digital camera of 1975 like?', 'About the size of a toaster, capturing black-and-white images of 10,000 pixels (0.01 megapixels)',
          ['Pocket-sized and able to take color photos', 'Built into a phone with a touch screen', 'A camera that printed instant color photos'],
          'The timeline says the prototype was "the size of a toaster" and recorded 0.01 megapixels. It was far worse than film for ordinary users: exactly the kind of weak start that Christensen describes.'],
        ['In its 1914 catalog, what did the Canadian Kodak Company say "has never been a part of the Kodak plan"?', 'To sell a camera and then turn the customer adrift',
          ['To sell film to customers', 'To print instruction manuals', 'To make photography simpler'],
          'Kodak kept customers close through manuals, a free magazine called "Kodakery", its dealers and the film each camera needed. This model of service and repeat film sales made great profits, which is why a camera without film was such a threat later.']],
      xj: [['コダック自身の会社の年表によると、1975年の最初のデジタルカメラはどんなものだった？', 'トースターほどの大きさで、1万画素（0.01メガピクセル）の白黒の画像をとった',
          ['ポケットに入る大きさで、カラー写真がとれた', 'タッチ画面の電話に組みこまれていた', 'カラー写真をその場で印刷するカメラだった'],
          '年表は、試作品は「トースターほどの大きさ」で、0.01メガピクセルだったと言う。ふつうの人にとってフィルムよりずっと下手で、クリステンセンが言う弱い始まりそのもの。'],
        ['1914年のカタログで、カナダ・コダック社は何が「コダックのやり方には一度もなかった」と言っている？', 'カメラを売ったあと、客をほうっておくこと',
          ['客にフィルムを売ること', '使い方の説明書を印刷すること', '写真をもっと簡単にすること'],
          'コダックは、説明書・無料の雑誌『コダカリー』・販売店・カメラごとに必要なフィルムで、客とつながりつづけた。サービスとくり返し売れるフィルムのこのやり方は大きな利益を生んだ。だから、のちにフィルムのいらないカメラがあれほどの脅威になった。']],
      f: { tm: 'Example: "I use a free online spreadsheet instead of paid office software. Five years ago it was slow and missing many functions; now it does almost everything I need, and my team can edit together. It could replace paid software in many small offices. The paid software company may not worry, because its big business customers still need advanced features. That is exactly Christensen’s pattern."',
        tmj: '例：「有料のオフィスソフトの代わりに、無料のネットの表計算を使っている。5年前は遅くて機能も足りなかったが、今は必要なことはほとんどでき、チームでいっしょに編集できる。多くの小さな事務所で有料ソフトに代わるかもしれない。有料ソフトの会社は、大企業の客がまだ高度な機能を必要とするので、心配しないかもしれない。まさにクリステンセンの型。」',
        refs: ['C. M. Christensen (1997), The Innovator’s Dilemma: When New Technologies Cause Great Firms to Fail', 'M. Tripsas, G. Gavetti (2000), Capabilities, Cognition, and Inertia: Evidence from Digital Imaging, Strategic Management Journal 21(10–11)', 'G. A. Lloyd, S. J. Sasson (1978), Electronic Still Camera, U.S. Patent 4,131,919'] },
      ...RD(src('Eastman Kodak Company, "Milestones" (company timeline), the entries for 1878–1900 and 1975–2013', 'イーストマン・コダック社「沿革」（会社の年表）のうち1878〜1900年と1975〜2013年の所（英語）', KOD, 40,
          'Mark every entry about film, about digital products and about selling parts of the business. When do digital products first appear, and when does the timeline say Kodak began "phasing out" its digital capture business? Notice what a company’s own timeline leaves out, such as the bankruptcy.',
          'フィルム・デジタル製品・事業の一部を売ることについての項目に印をつける。デジタル製品が初めて出るのはいつ？ デジタルカメラの事業を「段階的にやめる」と書いてあるのはいつ？ 会社自身の年表が書かないこと（たとえば破産）にも気をつける。'),
        src('Canadian Kodak Co., Kodaks and Kodak Supplies (catalog, 1914), the opening pages "Kodak" and "Kodak Service" and the camera pages with their film prices', 'カナダ・コダック社『コダックとコダック用品』（カタログ、1914年）のはじめの「コダック」「コダックのサービス」とカメラのページ（フィルムの値段つき。英語）', GB(33183), 15,
          'What did Kodak promise its customers beyond the camera? Find the prices of film cartridges next to each camera. Why was every camera sold also a promise of future film sales?',
          'コダックはカメラのほかに客に何を約束した？ 各カメラのとなりのフィルムの値段をさがす。なぜ、売れたカメラ1台1台が、これからフィルムが売れるという約束でもあった？'),
        tb('pm', '18.2', 'Developing Technology and Innovation', '18-2-developing-technology-and-innovation', 6,
          'Distinguish incremental and radical (or disruptive) innovation. Which kind was the digital camera for Kodak?',
          '少しずつのイノベーションと根本的な（破壊的な）イノベーションを区別する。コダックにとってデジタルカメラはどちらだった？'),
        tb('pm', '18.3', 'External Sources of Technology and Innovation', '18-3-external-sources-of-technology-and-innovation', 4,
          'Which outside sources of innovation does the section name? How could buying a small company help a large one avoid the innovator’s dilemma?',
          'この節があげる、外からのイノベーションの源は？ 小さな会社を買うことは、大きな会社がイノベーションのジレンマをさけるのにどう役立つ？'),
        tb('pm', '18.4', 'Internal Sources of Technology and Innovation', '18-4-internal-sources-of-technology-and-innovation', 5,
          'How can a company organize innovation inside? Why might a separate unit work better than the main business?',
          '会社は中でイノベーションをどう組織できる？ なぜ、別の部門のほうが主な事業よりうまくいくことがある？'),
        tb('ib', '11.8', 'The Product Life Cycle', '11-8-the-product-life-cycle', 6,
          'Where was camera film in its life cycle around 2000, and around 2010? What should a company do with a product in maturity and decline?',
          '2000年ごろと2010年ごろ、カメラのフィルムは製品の一生のどこにあった？ 成熟期と衰退期の製品について、会社は何をするべき？'),
        qp('pm', 18, 'cr', 'Answer the review questions on managing technology and innovation.',
          '技術とイノベーションの管理についての章末の問いに答える。')),
      px: [['What made Kodak’s film business so profitable?', 'Each camera led to repeated sales of film and printing for every picture taken.', 'Repeat sales.'],
        ['Describe the first digital camera of 1975.', 'About the size of a toaster and about 4 kg; black-and-white images of 0.01 megapixels, recorded to cassette tape in 23 seconds and shown on a television.', 'A weak start.'],
        ['What is a disruptive innovation?', 'A product that starts worse and cheaper, aimed at small or new markets that leaders ignore, and then improves until it is good enough for mainstream customers.', 'Worse, cheaper, improving.'],
        ['Why is it called a "dilemma"?', 'The sensible actions (serving the best customers and the most profitable products) are the same ones that make leaders ignore disruptive products.', 'Good management can lead to failure.'],
        ['Name one way companies try to escape the dilemma.', 'Create a separate team or unit with its own goals, allowed to compete with the company’s own products.', 'A separate team.'],
        ['Write a short paragraph: was Kodak’s failure mainly a failure of technology or of management? Use the timeline.', 'Example: "Not of technology: Kodak built the first digital camera in 1975 and sold professional digital cameras by 1991. The problem was changing its main business while film earned so much. The timeline shows many digital products but no new business that replaced film’s profits."', 'Technology or business?']],
      pxj: [['コダックのフィルムの事業は、なぜあれほどもうかった？', 'カメラ1台ごとに、写真をとるたびフィルムとプリントがくり返し売れたから。', 'くり返しの売り上げ。'],
        ['1975年の最初のデジタルカメラを説明する。', 'トースターほどの大きさで約4kg。0.01メガピクセルの白黒の画像を、23秒かけてカセットテープに記録し、テレビで見た。', '弱い始まり。'],
        ['破壊的イノベーションとは？', '大手が無視する小さな市場や新しい市場に向けて、下手で安いものとして始まり、ふつうの客にも十分よくなるまでよくなっていく製品。', '下手・安い・よくなる。'],
        ['なぜ「ジレンマ」と呼ぶ？', '理にかなった行動（いちばんよい客ともうかる製品に力を入れる）こそが、大手に破壊的な製品を無視させるから。', 'よい経営が失敗をまねく。'],
        ['会社がジレンマからぬけ出そうとする方法を一つあげる。', '自分の目標をもち、自社の製品と競争してよい別のチームや部門をつくる。', '別のチーム。'],
        ['短い段落で書く：コダックの失敗は、主に技術の失敗？ 経営の失敗？ 年表を使う。', '例：「技術の失敗ではない。コダックは1975年に最初のデジタルカメラをつくり、1991年にはプロ用のデジタルカメラを売っていた。問題は、フィルムがあれほどもうかるあいだに主な事業を変えることだった。年表にはデジタル製品がたくさんあるが、フィルムの利益に代わる新しい事業はない。」', '技術か事業か。']]
    },
    las250u5: {
      w: [null,
        'Pulling the cord lets any worker stop the line when a problem appears, so a defect is fixed at its source instead of passing to later steps, where it costs much more to find and fix.',
        'In 1995 at its Gumi factory, Samsung burned about 150,000 phones and other devices, worth about 50 billion won, in front of about 2,000 employees. The loss itself was the message: quantity without quality would no longer be accepted.',
        'Before Japanese firms adopted quality methods after 1950, many of their exports were cheap and unreliable. By the 1980s, Japanese cars and electronics were famous for reliability.',
        'In Frankfurt in 1993, Lee Kun-hee told managers to change everything except their wives and children. He was demanding a complete break with the habit of putting quantity first.'],
      wj: [null,
        'ひもを引けば、問題が見えたときにだれでもラインを止められるので、不良はその場で直され、あとの工程に流れない。あとで見つけて直すほうが、ずっと費用がかかる。',
        '1995年、サムスンは亀尾の工場で、約2000人の社員の前で、約500億ウォン分、約15万台の電話などを燃やした。その損失そのものが、品質のない量はもうみとめないというメッセージだった。',
        '1950年以降に日本の会社が品質の方法を取り入れる前は、輸出品の多くが安くて当てにならなかった。1980年代には、日本の車と電子機器は信頼性で有名になった。',
        '1993年、フランクフルトで李健熙は、妻と子ども以外はすべて変えよと管理者に言った。量を先にする習慣と、きっぱり別れることを求めた。'],
      r: {
        0: ['A bakery finds that about 1 in 20 cakes comes out burned. The manager adds a worker at the end of the line who checks every cake and throws away the bad ones. What would Deming most likely suggest instead?', 'Measure when and why cakes burn, such as oven temperature or timing, and fix the process so that fewer bad cakes are made',
          ['Add a second checker so that no burned cake ever reaches a customer', 'Punish the bakers whose cakes burn', 'Sell the burned cakes at a lower price'],
          'Deming taught that quality is built into the process, not inspected in at the end. Inspection only catches defects that have already wasted materials and time; finding the causes of variation prevents them.']
      },
      rj: {
        0: ['あるケーキ店では、約20個に1個がこげる。店長はラインの最後に人を一人置き、全部のケーキを見てこげたものをすてることにした。デミングなら、代わりにいちばん何をすすめそう？', 'いつ、なぜこげるのか（オーブンの温度や時間など）をはかり、こげたケーキが少なくなるように工程を直す',
          ['こげたケーキが客にとどかないように、確かめる人をもう一人ふやす', 'ケーキをこがした人をばっする', 'こげたケーキを安く売る'],
          'デミングは、品質は最後の検査でなく工程の中でつくると教えた。検査は、すでに材料と時間をむだにした不良を見つけるだけ。ばらつきの原因を見つければ、不良そのものをふせげる。']
      },
      x: [['In The Principles of Scientific Management (1911), what results did F. W. Taylor report after reorganizing the women who inspected bicycle balls?', 'Thirty-five did the work formerly done by 120, accuracy rose by about two-thirds, wages rose and hours fell from 10½ to 8½ a day',
          ['The work was given to machines and all inspectors lost their jobs', 'Accuracy fell, but the company saved money', 'Nothing changed, because the work was too simple to improve'],
          'Taylor wrote that "thirty-five girls did the work formerly done by one hundred and twenty", with accuracy "two-thirds greater", wages 80 to 100 percent higher and shorter hours. All of this made inspection at the end better. Deming later asked a different question: why are there defective balls to inspect at all?'],
        ['Which of Deming’s 14 points says most directly that inspection at the end is not the road to quality?', '"Cease dependence on inspection to achieve quality", by building quality into the product in the first place',
          ['"Institute training on the job"', '"Break down barriers between departments"', '"Create constancy of purpose"'],
          'Point 3 says to eliminate the need for mass inspection by building quality in. The other points support it, but point 3 is the direct answer to inspection-based quality like Taylor’s bicycle-ball room.']],
      xj: [['『科学的管理法』（1911年）で、テイラーは自転車の玉を検査する女性たちのしくみを変えて、どんな結果になったと書いている？', '120人でしていた仕事を35人でし、正確さは約3分の2上がり、給料は上がり、1日の時間は10時間半から8時間半になった',
          ['仕事は機械にうつされ、検査の人は全員仕事を失った', '正確さは下がったが、会社はお金を節約した', '仕事が単純すぎて、何も変わらなかった'],
          'テイラーは「35人の女性が、前は120人でしていた仕事をした」と書き、正確さは「3分の2高く」、給料は80〜100%高く、時間は短くなった。どれも最後の検査をよくするもの。デミングはのちに別の問いを立てた：そもそも、なぜ検査すべき不良の玉があるのか。'],
        ['デミングの14の原則のうち、最後の検査が品質への道ではないと、いちばん直接言っているのはどれ？', '「品質を検査にたよるのをやめる」：はじめから品質を製品の中につくりこむ',
          ['「仕事の中で訓練する」', '「部門のあいだのかべをこわす」', '「目的の一貫性をつくる」'],
          '第3の原則は、品質をつくりこむことで大量の検査をいらなくせよと言う。ほかの原則もそれをささえるが、テイラーの自転車の玉の部屋のような、検査にたよる品質への直接の答えは第3の原則。']],
      f: { tm: 'Example: "In my group reports, most mistakes start when we copy numbers from the survey sheets into the spreadsheet. We usually find them only when the teacher marks the report. Next time, the person who types the numbers will read them back to a second person after each page, so a wrong number is caught at the step where it begins, not at the end."',
        tmj: '例：「グループのレポートでは、まちがいの多くは、アンケートの紙から表計算に数字をうつすときに始まる。ふつうは先生が採点してから気づく。次からは、入力した人が1ページごとにもう一人に数字を読み上げるので、まちがった数字は最後でなく、始まった段階で見つかる。」',
        refs: ['W. E. Deming (1986), Out of the Crisis', 'T. Ohno (1988), Toyota Production System: Beyond Large-Scale Production', 'J. P. Womack, D. T. Jones, D. Roos (1990), The Machine That Changed the World'] },
      ...RD(src('F. W. Taylor, The Principles of Scientific Management (1911), Chapter II, the example of inspecting bicycle balls, from "A case of this type is well illustrated…" to "…the scientific selection of the workers"', 'F・W・テイラー『科学的管理法』（1911年）第2章のうち自転車の玉の検査の例（「この型の例は…」から「…働き手の科学的な選抜」まで。英語）', GB(6435), 24,
          'List the changes Taylor made (selection, hours, rest periods, over-inspectors, pay). Which helped the workers and which helped the company? Notice his old-fashioned words about the "girls". Everything here improved inspection at the end; what would Deming have asked instead?',
          'テイラーが変えたこと（選び方・時間・休み・上の検査係・給料）を書き出す。どれが働く人を、どれが会社を助けた？ 「女工」についての古い言い方にも気をつける。ここではどれも最後の検査をよくしている。デミングなら代わりに何を問うた？'),
        src('The W. Edwards Deming Institute, "Dr. Deming’s 14 Points for Management" (condensed from Out of the Crisis, 1986)', 'W・エドワーズ・デミング研究所「デミング博士の経営の14の原則」（『危機からの脱出』1986年より。英語）', 'https://deming.org/explore/fourteen-points/', 7,
          'Which points are about inspection, fear and slogans? Choose one point that a school or workplace you know breaks, and say what would change if it followed that point.',
          '検査・おそれ・標語についての原則はどれ？ 知っている学校か職場が守っていない原則を一つえらび、それを守ったら何が変わるか書く。'),
        src('Toyota Motor Corporation, "Toyota Production System" (the company’s explanation of jidoka and just-in-time)', 'トヨタ自動車「トヨタ生産方式」（自働化とジャスト・イン・タイムについての会社の説明。英語）', 'https://global.toyota/en/company/vision-and-philosophy/production-system/', 12,
          'Explain jidoka and just-in-time in your own words. What happens when a worker pulls the stop cord, and why does stopping save money in the long run?',
          '自働化とジャスト・イン・タイムを自分の言葉で説明する。働く人が止めるひもを引くと何が起きる？ 止めることが、長い目で見るとなぜお金の節約になる？'),
        tb('ib', '10.5', 'Production and Operations Control', '10-5-production-and-operations-control', 8,
          'What are routing and scheduling? Where in a schedule would you put quality checks, and why?',
          '経路の計画と日程の計画とは？ 品質の確認を日程のどこに入れる？ それはなぜ？'),
        tb('ib', '10.6', 'Looking for a Better Way: Improving Production and Operations', '10-6-looking-for-a-better-way-improving-production-and-operations', 8,
          'Explain total quality management and Six Sigma. Which of Deming’s ideas do they carry on?',
          '総合的品質管理とシックス・シグマを説明する。デミングのどの考えを受けついでいる？'),
        tb('ib', '10.8', 'Trends in Production and Operations Management', '10-8-trends-in-production-and-operations-management', 9,
          'Which trends in operations does the section describe? Which one would help a small bakery most, and why?',
          'この節があげる生産管理の流れは？ 小さなパン屋にいちばん役立つのはどれ？ それはなぜ？'),
        tb('pm', '17.8', 'The Control- and Involvement-Oriented Approaches to Planning and Controlling', '17-8-the-control-and-involvement-oriented-approaches-to-planning-and-controlling', 9,
          'Compare control-oriented and involvement-oriented management. Which one is closer to letting any Toyota worker stop the line?',
          '管理型と参加型の経営をくらべる。トヨタのだれでもラインを止められるしくみに近いのはどちら？'),
        qp('ib', 10, 'ws', 'Choose two of the workplace-skills tasks on operations and answer them, using a shop or service you know.',
          '生産管理についての「明日の職場のための力」の課題を二つえらび、知っている店かサービスを使って答える。')),
      px: [['What was Deming’s main message about quality?', 'Build quality into the process: measure variation, find its causes and keep improving the system, instead of inspecting products at the end.', 'Process, not inspection.'],
        ['What does point 3 of Deming’s 14 points say?', 'Cease dependence on inspection to achieve quality; build quality into the product in the first place.', 'Inspection.'],
        ['What is jidoka?', '"Automation with a human touch": machines or workers stop the line as soon as an abnormality appears, so defects are not passed on.', 'Stop at once.'],
        ['What is just-in-time?', 'Making only what is needed, when it is needed and in the amount needed, in a continuous flow that links the processes.', 'What, when, how much.'],
        ['What did Taylor change for the bicycle-ball inspectors?', 'He selected workers with quick perception, cut hours from 10½ to 8½, added rest periods, checked their accuracy with over-inspectors and raised their wages by 80 to 100 percent.', 'Selection, hours, checks.'],
        ['Write a short paragraph: why is quality called "a culture, not a department"?', 'Example: "If only a quality department checks the products, everyone else can pass problems along. When every worker may stop the line and is thanked for finding defects, quality is built in at every step, as at Toyota."', 'Everyone’s job.']],
      pxj: [['品質についてのデミングの中心のメッセージは？', '品質は工程の中でつくる：ばらつきをはかり、原因を見つけ、しくみをよくしつづける。最後に製品を検査するのではない。', '検査でなく工程。'],
        ['デミングの14の原則の第3は何と言う？', '品質を検査にたよるのをやめ、はじめから製品の中に品質をつくりこむ。', '検査。'],
        ['自働化（ジドウカ）とは？', '「人の知恵をつけた自動化」：異常が出たらすぐに機械か人がラインを止め、不良を次に流さない。', 'すぐ止める。'],
        ['ジャスト・イン・タイムとは？', '必要なものを、必要なときに、必要な量だけ、工程をつなぐ流れの中でつくること。', '何を・いつ・どれだけ。'],
        ['テイラーは自転車の玉の検査係について何を変えた？', '気づくのが速い人を選び、時間を10時間半から8時間半にし、休みを入れ、上の検査係が正確さを確かめ、給料を80〜100%上げた。', '選ぶ・時間・確認。'],
        ['短い段落で書く：品質はなぜ「部門でなく文化」と言われる？', '例：「品質の部門だけが製品を確かめるなら、ほかの人は問題を次に回せる。トヨタのように、だれでもラインを止めてよく、不良を見つけた人が感謝されるなら、品質はどの段階でもつくりこまれる。」', 'みんなの仕事。']]
    },
    las250u6: {
      w: ['In Edmondson’s study, the better-led teams reported more errors because members felt safe enough to talk about mistakes. The numbers measured how willing people were to report, not only how many errors happened.',
        'Psychological safety is a shared belief that the team is safe for interpersonal risks: asking a question, admitting a mistake or disagreeing with a leader without being punished or humiliated.',
        'Project Aristotle, begun in 2012, looked at many factors, from personality to how often teams ate lunch together. Psychological safety was the strongest one: who was on the team mattered less than how members treated each other.',
        null,
        'When a leader asks questions, admits errors and thanks the people who raise problems, others see that speaking up is safe and useful, so problems reach the team early.'],
      wj: ['エドモンドソンの研究では、よいリーダーのチームほど、まちがいについて話しても安全だと感じていたので、多くのまちがいを報告した。数字がはかっていたのは、起きたまちがいの数だけでなく、報告する気持ちでもあった。',
        '心理的安全性とは、質問する・まちがいをみとめる・リーダーに反対するといった人間関係の危険をおかしても、ばっせられたりはずかしめられたりしないと、チームで共有している思い。',
        '2012年に始まったプロジェクト・アリストテレスは、性格からいっしょに昼食をとる回数まで、多くの要素を調べた。いちばん強いのは心理的安全性で、だれがチームにいるかより、メンバーがおたがいをどうあつかうかが大事だった。',
        null,
        'リーダーが質問し、自分のまちがいをみとめ、問題を言った人に感謝すると、ほかの人も、声を上げるのは安全で役に立つとわかるので、問題が早くチームにとどく。'],
      r: {
        3: ['A new hospital manager announces that every nurse who reports a medication error will get a formal warning. Six months later, reported errors have fallen by half. Based on Edmondson’s study, what is the most likely explanation?', 'Fewer errors are being reported, not necessarily fewer made, so the team now learns less from its mistakes',
          ['The warnings made the nurses make half as many errors', 'The hospital no longer has any errors that matter', 'Reported errors always match the real number of errors'],
          'Edmondson found that the number of reported errors depends on whether people feel safe to report them. When blame rises, errors are hidden, and the problems that cause them stay unfixed.']
      },
      rj: {
        3: ['新しい病院の管理者が、薬のまちがいを報告した看護師は全員、正式な警告を受けると発表した。6か月後、報告されたまちがいは半分になった。エドモンドソンの研究から、いちばんありそうな説明は？', '報告されるまちがいがへっただけで、起きたまちがいがへったとはかぎらず、チームはまちがいから学ぶことが少なくなった',
          ['警告のおかげで、看護師のまちがいが半分になった', '病院には、もう大事なまちがいがない', '報告されたまちがいの数は、いつも本当のまちがいの数と同じ'],
          'エドモンドソンは、報告されるまちがいの数は、報告しても安全だと感じるかどうかで変わることを見つけた。責められることがふえると、まちがいはかくされ、その原因の問題は直されないまま残る。']
      },
      x: [['According to the Columbia Accident Investigation Board (2003), what happens to information as it moves up a hierarchy?', 'It gets "rolled-up", shortened and simplified, and weak signals can be lost altogether',
          ['It becomes more detailed at each level', 'It always reaches the top unchanged', 'It is checked again by independent engineers at each level'],
          'The Board wrote that "the higher information is transmitted in a hierarchy, the more it gets ‘rolled-up,’ abbreviated, and simplified", so weak signals drop out of memos and presentations. This is one reason a team needs people who feel safe to raise a concern directly.'],
        ['What did the Columbia board mean when it said NASA had "inverted" the burden of proof?', 'Engineers had to prove that the foam damage was dangerous, without the images that could show it, instead of managers having to show that the flight was safe',
          ['Managers had to prove that the engineers were wrong', 'Nobody had to prove anything, because the decision was automatic', 'The astronauts had to prove the shuttle was safe before launch'],
          'The Board said the engineers were in "the untenable position of having to prove that a safety-of-flight issue existed without the very images that would permit such a determination", while in high-risk work "operations must be proved safe, rather than the other way around."']],
      xj: [['コロンビア号事故調査委員会（2003年）によると、情報は組織の上へ上がるにつれてどうなる？', '「まとめられ」、短く単純にされ、弱いサインはすっかり消えることもある',
          ['段階ごとにくわしくなる', 'いつもそのまま上までとどく', '段階ごとに、別の技術者がまた確かめる'],
          '委員会は「情報は上に伝わるほど『まとめられ』、短く単純にされる」と書き、弱いサインはメモや発表から落ちると言う。チームに、心配を直接言っても安全だと感じる人が必要な理由の一つ。'],
        ['コロンビア号の委員会が、NASA は証明の責任を「逆にした」と言ったのは、どういう意味？', '飛行が安全だと管理者が示すのではなく、技術者が、それを示せる画像もないまま、断熱材の傷が危ないと証明しなければならなかった',
          ['管理者が、技術者がまちがっていると証明しなければならなかった', '決定は自動だったので、だれも何も証明しなくてよかった', '打ち上げの前に、宇宙飛行士がシャトルの安全を証明しなければならなかった'],
          '委員会は、技術者は「それを判断できる画像そのものがないまま、飛行の安全の問題があることを証明しなければならない、ありえない立場」におかれたと書いた。危険の大きな仕事では「運用は安全だと証明されなければならない。その逆ではない」。']],
      f: { tm: 'Example: "At our project meeting I spoke first: I had misread the deadline, my part was two days late, and I did not understand the survey software. There was a short silence. Then another member said she did not understand the software either, and a third said he had not started yet. We made a new plan and asked the teacher for a short guide. Going first made it easier for the others to be honest."',
        tmj: '例：「プロジェクトの会議で、わたしが最初に言った：しめ切りを読みまちがえて担当が2日おくれている、アンケートのソフトの使い方もわからない。少しだまったあと、もう一人がソフトはわたしもわからないと言い、三人目はまだ始めていないと言った。新しい計画を立て、先生に短い説明をたのんだ。先に言ったことで、ほかの人も正直に話しやすくなった。」',
        refs: ['A. Edmondson (1999), Psychological Safety and Learning Behavior in Work Teams, Administrative Science Quarterly 44(2)', 'A. Edmondson (1996), Learning from Mistakes Is Easier Said Than Done: Group and Organizational Influences on the Detection and Correction of Human Error, Journal of Applied Behavioral Science 32(1)', 'C. Duhigg (2016), What Google Learned from Its Quest to Build the Perfect Team, New York Times Magazine, 25 February'] },
      ...RD(src('Columbia Accident Investigation Board, Report, Volume I (2003), section 6.3 "Decision-Making During the Flight of STS-107", from "Imagery Request 3" to the end of "Cancellation of the Request for Imagery"', 'コロンビア号事故調査委員会『報告書』第1巻（2003年）6.3節「STS-107の飛行中の意思決定」のうち「画像の依頼3」から「画像の依頼の取り消し」の終わりまで（英語）', CAIB, 18,
          'Follow the engineers’ request for images of the wing. Who asked, through which channel, and how was the request cancelled within about 90 minutes? At which points could someone have spoken up more strongly, and what made that hard?',
          '翼の画像をもとめた技術者の依頼を追う。だれが、どの道すじで依頼し、それはどうやって約90分で取り消された？ どこで、だれがもっと強く声を上げられた？ それを難しくしたものは？'),
        src('Columbia Accident Investigation Board, Report, Volume I (2003), sections 7.4 "Organizational Causes: A Broken Safety Culture" and 7.5 "Organizational Causes: Impact of a Flawed Safety Culture on STS-107"', 'コロンビア号事故調査委員会『報告書』第1巻（2003年）7.4節「組織の原因：こわれた安全の文化」と7.5節「組織の原因：欠けた安全の文化がSTS-107にあたえた影響」（英語）', CAIB, 50,
          'Find the sentences on information that gets "rolled-up" and on the "burden of proof". Which shortcomings belong to the program, to the engineering team and to the management team? Write one rule a team leader could take from them.',
          '「まとめられる」情報と「証明の責任」についての文をさがす。どの欠点が計画全体の、技術のチームの、管理のチームのもの？ チームのリーダーが学べる決まりを一つ書く。'),
        tb('pm', '15.1', 'Teamwork in the Workplace', '15-1-teamwork-in-the-workplace', 8,
          'What is the difference between a group and a team? Which features of a team does psychological safety support?',
          'グループとチームのちがいは？ 心理的安全性は、チームのどの特徴をささえる？'),
        tb('pm', '15.2', 'Team Development Over Time', '15-2-team-development-over-time', 10,
          'Describe the stages of team development. At which stage is it most important to make speaking up safe, and why?',
          'チームが育つ段階を説明する。声を上げやすくすることが、どの段階でいちばん大事？ それはなぜ？'),
        tb('pm', '15.4', 'Opportunities and Challenges to Team Building', '15-4-opportunities-and-challenges-to-team-building', 6,
          'Which challenges to teamwork does the section name? Which of them come from fear of blame?',
          'この節があげる、チームづくりの難しさは？ そのうち、責められるおそれから来るものはどれ？'),
        qp('pm', 15, 'ct', 'Read the case and answer its questions. Then write what the team leader could say in the next meeting to make it safer to speak up.',
          '事例を読んで問いに答える。そのあと、次の会議で声を上げやすくするためにリーダーが言えることを書く。')),
      px: [['What did Edmondson first expect, and what did she find?', 'She expected better-led teams to make fewer errors; she found they reported more, because members felt safe to talk about mistakes.', 'More reports.'],
        ['Define psychological safety.', 'A shared belief that it is safe to take interpersonal risks in the team, such as asking a question, admitting a mistake or disagreeing.', 'Interpersonal risk.'],
        ['Why is psychological safety not the same as low standards?', 'The best teams combine high standards with safety: members are expected to do excellent work and also feel free to admit errors or say they do not understand.', 'High standards plus safety.'],
        ['What did the Columbia board say about information in a hierarchy?', 'The higher it goes, the more it is "rolled-up", shortened and simplified, and weak signals can disappear.', 'Rolled up.'],
        ['What did the engineers ask for during the Columbia flight, and what happened to the request?', 'They asked for outside images of the damaged wing; the request to the Department of Defense was made and cancelled within about 90 minutes, partly because no one had an official "requirement" for it.', 'Images, cancelled.'],
        ['Write a short paragraph: what can a leader do in the first meeting to make speaking up safer?', 'Example: "Start by naming one of your own mistakes, ask openly for questions, and thank the first person who raises a problem, even if the problem turns out to be small."', 'Model, ask, thank.']],
      pxj: [['エドモンドソンは、はじめ何を予想し、何を見つけた？', 'よいリーダーのチームほどまちがいが少ないと予想したが、実際は多く報告していた。まちがいについて話しても安全だと感じていたから。', '報告が多い。'],
        ['心理的安全性を説明する。', 'チームの中で、質問する・まちがいをみとめる・反対するといった人間関係の危険をおかしても安全だと、共有している思い。', '人間関係の危険。'],
        ['心理的安全性は、なぜ低い基準と同じではない？', 'いちばんよいチームは、高い基準と安全を合わせもつ。すぐれた仕事が期待され、同時にまちがいやわからないことを言える。', '高い基準＋安全。'],
        ['コロンビア号の委員会は、組織の中の情報について何と言った？', '上へ行くほど「まとめられ」、短く単純にされ、弱いサインは消えることがある。', 'まとめられる。'],
        ['コロンビア号の飛行中、技術者は何をもとめ、その依頼はどうなった？', '傷ついた翼の外からの画像をもとめた。国防総省への依頼は約90分のうちに出され、取り消された。公式の「必要」がだれにもないことも理由だった。', '画像・取り消し。'],
        ['短い段落で書く：最初の会議で、声を上げやすくするためにリーダーができることは？', '例：「まず自分のまちがいを一つ言い、質問をはっきりもとめ、最初に問題を言った人に、それが小さな問題でも感謝する。」', '見せる・聞く・感謝する。']]
    },
    las250u7: {
      w: ['Herzberg found that bad times at work were usually about pay, company policy, supervision, working conditions and relations with coworkers. When these are poor, people are unhappy, but fixing them only brings people back to neutral.',
        'Good times were usually about achievement, recognition, the work itself, responsibility and growth. These come from the content of the work, not from the conditions around it.',
        'Higher pay and a better office are hygiene factors: they remove complaints but do not create enthusiasm. What is missing is the motivators: meaningful work, recognition and chances to grow.',
        null,
        'Satisfaction and dissatisfaction are not two ends of one line. Fixing the hygiene factors moves people from unhappy to "not unhappy", but enthusiasm needs the motivators.'],
      wj: ['ハーズバーグは、仕事の悪い時はたいてい、給料・会社の方針・監督・働く環境・同僚との関係についてだと見つけた。これが悪いと人は不満だが、直しても、ふつうの状態にもどるだけ。',
        'よい時はたいてい、達成・みとめられること・仕事そのもの・責任・成長についてだった。これは仕事のまわりの条件でなく、仕事の中身から来る。',
        '高い給料とよい事務所は衛生要因で、不満は消すが熱意は生まない。足りないのは動機づけ要因：意味のある仕事・みとめられること・成長の機会。',
        null,
        '満足と不満は、一本の線の両はしではない。衛生要因を直すと、不満から「不満でない」に動くが、熱意には動機づけ要因がいる。'],
      r: {
        3: ['Suppose you want to test Herzberg’s idea at your school. Which survey design is closest to his original method?', 'Ask students to describe a time they felt exceptionally good and a time they felt exceptionally bad about their studies, then sort the reasons into groups',
          ['Ask students to rate their school from 1 to 10 once', 'Count how many hours each student studies a week', 'Ask teachers which students seem motivated'],
          'Herzberg and his colleagues asked engineers and accountants to recall specific good and bad times at work, and then sorted what caused them. The reasons for good times and for bad times fell into different groups, which led to the two-factor theory.']
      },
      rj: {
        3: ['あなたの学校でハーズバーグの考えをたしかめたいとする。もとの方法にいちばん近いアンケートは？', '勉強についてとてもよい気持ちだった時と、とても悪い気持ちだった時を学生に書いてもらい、その理由をグループに分ける',
          ['学校を1〜10で1回評価してもらう', '一人ひとりが週に何時間勉強するか数える', 'やる気がありそうな学生はだれか先生に聞く'],
          'ハーズバーグたちは、技術者と会計士に、仕事でのよい時と悪い時を具体的に思い出してもらい、その原因を分けた。よい時の理由と悪い時の理由が別のグループに分かれたことから、二要因理論が生まれた。']
      },
      x: [['In Psychology and Industrial Efficiency (1913), what did Hugo Münsterberg learn from a woman who had packed light bulbs for 12 years, about 13,000 a day?', 'She found the work really interesting: she felt a tension about how many boxes she would fill before the next pause and noticed constant small variations',
          ['She hated the work and wanted only higher pay', 'She could no longer remember how to do other work', 'She asked to be moved to a machine that did the packing'],
          'Münsterberg looked for the most monotonous job and expected the worker to suffer, but she told him there was "continuous variation" and "always something to observe". He concluded that how monotonous work feels depends greatly on the person, an early sign that "the work itself" is experienced differently by different people.'],
        ['According to Gallup’s State of the Global Workplace 2026 report, what happened to global employee engagement in 2025?', 'It fell to 20 percent, the lowest since 2020, after a peak of 23 percent in 2022',
          ['It rose to about 50 percent', 'It stayed exactly the same for ten years', 'It fell to almost zero'],
          'Gallup also estimated that low engagement cost about 10 trillion dollars in lost productivity, around 9 percent of world GDP, and that managers’ engagement fell the most. Engagement surveys try to measure what Herzberg called motivators: recognition, growth and meaningful work.']],
      xj: [['『心理学と産業の能率』（1913年）で、ミュンスターバーグは、12年間、1日約1万3000個の電球をつつんできた女性から何を学んだ？', '仕事は本当におもしろいと言った：次の休みまでに何箱つめられるかの緊張感があり、いつも小さな変化に気づいていた',
          ['仕事をきらい、給料を上げることだけを望んだ', 'ほかの仕事のしかたを思い出せなくなった', 'つつむ仕事をする機械にうつしてほしいと言った'],
          'ミュンスターバーグは、いちばん単調な仕事をさがし、働く人は苦しんでいると思ったが、彼女は「たえず変化がある」「いつも何か見るものがある」と話した。彼は、仕事が単調に感じられるかは人によって大きくちがうと考えた。「仕事そのもの」の感じ方が人によってちがうことの、早い例。'],
        ['ギャラップの『世界の職場の状態』2026年版によると、2025年の世界の社員のエンゲージメントはどうなった？', '2022年の23%を頂点に、20%に下がり、2020年以来もっとも低くなった',
          ['約50%に上がった', '10年間まったく同じだった', 'ほぼゼロに下がった'],
          'ギャラップは、低いエンゲージメントが約10兆ドル（世界のGDPの約9%）の生産性を失わせたと見つもり、管理職のエンゲージメントがいちばん下がったと書いている。エンゲージメントの調査がはかろうとしているのは、ハーズバーグの言う動機づけ要因：みとめられること・成長・意味のある仕事。']],
      f: { tm: 'Example: "I felt proud when I fixed our club’s sign-up form so that it stopped losing answers. Nobody asked me to, and it took a whole Sunday. Afterwards the leader thanked me in front of everyone, but the proud feeling came earlier, when the form finally worked. So it was mainly achievement and the work itself, with recognition added on top."',
        tmj: '例：「サークルの申しこみフォームが回答をなくさないように直したとき、ほこらしかった。だれにもたのまれず、日曜日をまるごと使った。あとでリーダーがみんなの前で感謝してくれたが、ほこらしい気持ちはその前、フォームがやっと動いたときに来た。だから主に達成と仕事そのもので、みとめられることがその上に加わった。」',
        refs: ['F. Herzberg, B. Mausner, B. Snyderman (1959), The Motivation to Work', 'F. Herzberg (1968), One More Time: How Do You Motivate Employees?, Harvard Business Review 46(1)', 'Gallup (2026), State of the Global Workplace: 2026 Report'] },
      ...RD(src(MUNR + ', Chapter XVI "Experiments on the Problem of Monotony"', MUNJ + '第16章「単調さの問題についての実験」（英語）', MUN, 29,
          'Read the cases of the lamp packer and the machine feeder. Why does Münsterberg say that outsiders misjudge monotony? What does he suggest about choosing people for repetitive work, and do you agree?',
          '電球をつつむ人と機械に材料を送る人の例を読む。外の人は単調さを見あやまると、なぜ言う？ くり返しの仕事に人を選ぶことについて何をすすめている？ 賛成する？'),
        src('Gallup, "State of the Global Workplace" (web page of the 2026 report)', 'ギャラップ「世界の職場の状態」（2026年版の報告のページ。英語）', 'https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx', 30,
          'Write down the global engagement figures for 2022 and 2025 and the estimated cost of low engagement. Why does Gallup pay so much attention to managers? Which of Herzberg’s motivators can a manager control?',
          '2022年と2025年の世界のエンゲージメントの数字と、低いエンゲージメントの費用の見つもりを書き出す。ギャラップはなぜ管理職にこれほど注目する？ ハーズバーグの動機づけ要因のうち、管理職が左右できるのはどれ？'),
        tb('ib', '9.5', 'Herzberg’s Motivator-Hygiene Theory', '9-5-herzbergs-motivator-hygiene-theory', 4,
          'Sort the factors in the section into hygiene factors and motivators. Add one example of each from your own school or job.',
          'この節の要因を、衛生要因と動機づけ要因に分ける。自分の学校か仕事から、それぞれの例を一つ足す。'),
        tb('pm', '14.2', 'Content Theories of Motivation', '14-2-content-theories-of-motivation', 41,
          'Compare Maslow’s hierarchy, Alderfer’s ERG theory, McClelland’s needs and Herzberg’s two factors. Which one explains your own motivation best, and why?',
          'マズローの階層、アルダファーのERG理論、マクレランドの欲求、ハーズバーグの二要因をくらべる。自分のやる気をいちばんよく説明するのはどれ？ それはなぜ？'),
        tb('pm', '14.4', 'Recent Research on Motivation Theories', '14-4-recent-research-on-motivation-theories', 9,
          'What does recent research add to the older theories? Which finding would you use first as a manager?',
          '最近の研究は、古い理論に何を足している？ 管理職になったら、どの発見を最初に使う？'),
        qp('pm', 14, 'cr', 'Answer the review questions on content and process theories of motivation.',
          '動機づけの内容理論と過程理論についての章末の問いに答える。')),
      px: [['Name Herzberg’s hygiene factors.', 'Pay, company policy, supervision, working conditions and relations with coworkers.', 'Around the work.'],
        ['Name Herzberg’s motivators.', 'Achievement, recognition, the work itself, responsibility and growth.', 'In the work.'],
        ['Why are satisfaction and dissatisfaction "not two ends of one line"?', 'They have different causes: removing dissatisfaction (hygiene factors) does not create satisfaction (motivators).', 'Two scales.'],
        ['What did Münsterberg conclude about monotonous work?', 'Whether work feels monotonous depends a great deal on the person; some workers in very repetitive jobs found variation and interest in them.', 'It depends on the person.'],
        ['What did Gallup report about global engagement in 2025?', 'It fell to 20 percent, the lowest since 2020, and low engagement cost an estimated 10 trillion dollars, about 9 percent of world GDP.', '20 percent.'],
        ['Write a short paragraph: as the manager of a small café, what would you do beyond fair pay to motivate the staff?', 'Example: "Let staff design a seasonal drink, mention good work by name at the weekly meeting and train an experienced worker to run a shift. These add achievement, recognition, responsibility and growth."', 'Motivators.']],
      pxj: [['ハーズバーグの衛生要因をあげる。', '給料・会社の方針・監督・働く環境・同僚との関係。', '仕事のまわり。'],
        ['ハーズバーグの動機づけ要因をあげる。', '達成・みとめられること・仕事そのもの・責任・成長。', '仕事の中。'],
        ['満足と不満は、なぜ「一本の線の両はしではない」？', '原因がちがうから：不満を消す（衛生要因）ことは、満足を生む（動機づけ要因）ことではない。', '二つのものさし。'],
        ['ミュンスターバーグは単調な仕事について何と結論した？', '仕事が単調に感じられるかは人によって大きくちがう。とてもくり返しの多い仕事にも、変化とおもしろさを見つける人がいた。', '人による。'],
        ['ギャラップは2025年の世界のエンゲージメントについて何と報告した？', '20%に下がり、2020年以来もっとも低く、低いエンゲージメントの費用は約10兆ドル（世界のGDPの約9%）と見つもった。', '20%。'],
        ['短い段落で書く：小さなカフェの店長として、公正な給料のほかに、働く人のやる気のために何をする？', '例：「季節の飲みものを店員に考えてもらい、週の会議でよい仕事を名前をあげてほめ、経験のある人にシフトのまとめ役を教える。これで達成・みとめられること・責任・成長が加わる。」', '動機づけ要因。']]
    },
    las250u8: {
      w: ['Everyone worked for IBM, in similar jobs and under the same company policies. So differences in answers between countries were less likely to come from different companies or jobs, and more likely to reflect national culture.',
        'Power distance is how much the less powerful members of a society accept and expect that power is distributed unequally. In high power-distance cultures, people rarely challenge a boss openly.',
        'The scores describe the averages of countries, not individuals. Many Koreans or Dutch people differ from their country’s average, so using the scores as labels for persons turns them into stereotypes.',
        'Individualism versus collectivism asks whether people see themselves mainly as independent individuals, or as members of groups, such as a family or a company, whose interests come first.',
        null],
      wj: ['全員がIBMで、似た仕事を同じ会社の方針のもとでしていた。だから国ごとの答えのちがいは、会社や仕事のちがいからではなく、国の文化を表している見こみが高かった。',
        '権力の距離とは、社会の力の弱い人が、力が不平等に分かれていることをどれだけ受け入れ、当然と思うか。権力の距離が大きい文化では、上司に公然と反対することは少ない。',
        '点数は国の平均を表すもので、一人ひとりではない。多くの韓国人やオランダ人は自分の国の平均とちがうので、点数を個人のレッテルに使うと固定観念になる。',
        '個人主義と集団主義は、人が自分を主に独立した個人と見るか、家族や会社のような集団の一員と見て、集団の利益を先にするかを問う。',
        null],
      r: {
        4: ['In a new hospital, junior nurses rarely question senior doctors, even when they notice a problem. Which change is closest to what Korean Air did after its crashes in the late 1990s?', 'Train juniors to raise concerns in clear, set phrases, practise this in drills, and expect seniors to respond',
          ['Hire only senior staff, so that nobody is junior', 'Tell juniors to stay silent so that seniors can concentrate', 'Blame national culture and change nothing'],
          'Korean Air, with outside help, changed its training so that junior pilots spoke up clearly, used English as a shared cockpit language and practised crew coordination. The lesson was to change habits and procedures, not to accept culture as fate.']
      },
      rj: {
        4: ['新しい病院で、若い看護師は問題に気づいても、上の医師にほとんど質問しない。1990年代末の事故のあと大韓航空がしたことにいちばん近い変化は？', '心配を、はっきり決まった言い方で伝える訓練をし、演習でくり返し、上の人はそれにこたえるものとする',
          ['若い人がいないように、経験の長い人だけをやとう', '上の人が集中できるように、若い人はだまっているよう言う', '国の文化のせいにして、何も変えない'],
          '大韓航空は外の専門家の助けで訓練を変え、若いパイロットがはっきり声を上げ、操縦室の共通の言葉に英語を使い、乗員どうしの連携を練習するようにした。教訓は、文化を運命として受け入れず、習慣と手順を変えること。']
      },
      x: [['According to the US National Transportation Safety Board report on the 1997 crash of Korean Air flight 801 at Guam, when did the first officer first call for a missed approach, and could an earlier response have saved the plane?', 'About 6 seconds before impact; if a missed approach had begun at the "minimums" warning, about 12 seconds before impact, the plane would likely have cleared the terrain',
          ['About 2 minutes before impact, so the crash could not be avoided', 'He never spoke at all during the approach', 'Right after the crash, when it was too late'],
          'The Board found that a missed approach at the minimums callout would likely have cleared the terrain by about 450 feet. It also found that the first officer had not challenged the captain’s earlier descents, as Korean Air procedures required.'],
        ['In the Guam report, how did the NTSB explain why the other crew members did not challenge the captain earlier in the approach?', 'It said it could not tell whether it was poor preparation to monitor the approach, failing to notice the errors (perhaps sharing them), or unwillingness to confront the captain',
          ['It proved that national culture alone caused the silence', 'It said the radio between the pilots was broken', 'It said the other crew members were asleep'],
          'The Board listed several possible reasons and left the question open. It also criticized Korean Air’s training, which repeated the same few simulator scenarios. Like the lecture’s advice on Hofstede, it treats culture as one possible factor to examine, not as a ready answer.']],
      xj: [['1997年にグアムで大韓航空801便が墜落した事故についての米国国家運輸安全委員会の報告によると、副操縦士が着陸のやり直しを最初に言ったのはいつ？ もっと早く対応すれば助かった？', '衝突の約6秒前。衝突の約12秒前の「最低高度」の警告で着陸をやり直していれば、たぶん地面をこえられた',
          ['衝突の約2分前で、事故はさけられなかった', '進入のあいだ、一度も話さなかった', '衝突のすぐあとで、手おくれだった'],
          '委員会は、最低高度の呼びかけでやり直していれば、約450フィート（約140m）の余裕で地面をこえただろうと見た。また副操縦士は、大韓航空の手順で決まっていたのに、機長のそれより前の早すぎる降下に異をとなえなかったとした。'],
        ['グアムの報告で、NTSB は、ほかの乗員が進入の早い段階で機長に異をとなえなかった理由をどう説明した？', '進入を見守る準備が足りなかったのか、まちがいに気づかなかった（同じまちがいをしていた）のか、機長に向き合う気持ちがなかったのか、どれかは決められないと言った',
          ['国の文化だけが沈黙の原因だと証明した', 'パイロットどうしの無線がこわれていたと言った', 'ほかの乗員はねむっていたと言った'],
          '委員会はいくつかの理由をあげ、答えを開いたままにした。また、同じ少しの模擬飛行の場面をくり返す大韓航空の訓練を批判した。ホフステードについての講の助言と同じく、文化をすぐ使える答えではなく、調べるべき一つの要因としてあつかっている。']],
      f: { tm: 'Example: "At the restaurant where I work part-time, people almost never disagree with the manager in front of others. They complain to each other in the break room, or tell the assistant manager privately, who passes it on. So disagreement exists, but it travels indirectly. That fits a higher power distance, but it may also be because the manager once shouted at someone who disagreed. I would treat culture as a question here, not as the answer."',
        tmj: '例：「アルバイト先のレストランでは、みんなの前で店長に反対する人はほとんどいない。休けい室でおたがいに不満を言うか、副店長にこっそり伝え、副店長が店長に伝える。反対はあるが、遠回りで伝わる。権力の距離が大きいことに合うが、店長が反対した人をどなったことがあるせいかもしれない。ここでは文化を答えでなく、問いとしてあつかいたい。」',
        refs: ['G. Hofstede (1980), Culture’s Consequences: International Differences in Work-Related Values', 'G. Hofstede (2011), Dimensionalizing Cultures: The Hofstede Model in Context, Online Readings in Psychology and Culture 2(1)', 'R. L. Helmreich, A. C. Merritt (1998), Culture at Work in Aviation and Medicine: National, Organizational and Professional Influences'] },
      ...RD(src('US National Transportation Safety Board, Controlled Flight Into Terrain, Korean Air Flight 801, Nimitz Hill, Guam, August 6, 1997 (Aircraft Accident Report NTSB/AAR-00/01, 2000), sections 2.4.2 "Flight Crew Monitoring of the Approach", 2.5 "Pilot Training" and 2.9.1 "Korean Air"', '米国国家運輸安全委員会『大韓航空801便、グアムでの地形への衝突（1997年8月6日）』（事故報告書、2000年）2.4.2「乗員の進入の見守り」・2.5「パイロットの訓練」・2.9.1「大韓航空」節（英語）', NTSB, 33,
          'Make a timeline of the last 12 seconds. What did the first officer and the flight engineer say, and what did the captain do? Which explanations does the Board consider, and which does it leave open? What did it find wrong with the training?',
          '最後の12秒の時間の流れを書く。副操縦士と航空機関士は何を言い、機長は何をした？ 委員会はどんな説明を考え、どれを開いたままにした？ 訓練の何が問題だった？'),
        tb('pm', '6.2', 'Hofstede’s Cultural Framework', '6-2-hofstedes-cultural-framework', 19,
          'List the dimensions. Guess your own country’s position on two of them. What evidence would you need to check your guess?',
          '次元を書き出す。二つの次元で、自分の国がどこにあるか予想する。その予想をたしかめるには、どんな証拠がいる？'),
        tb('pm', '6.3', 'The GLOBE Framework', '6-3-the-globe-framework', 11,
          'How does GLOBE differ from Hofstede’s framework? Which dimension would help most a manager leading a team from several countries?',
          'GLOBE はホフステードの枠組みとどうちがう？ いくつもの国の人のチームをまとめる管理職に、いちばん役立つのはどの次元？'),
        tb('pm', '6.4', 'Cultural Stereotyping and Social Institutions', '6-4-cultural-stereotyping-and-social-institutions', 18,
          'How can cultural frameworks turn into stereotypes? Write one rule for using them fairly.',
          '文化の枠組みは、どうやって固定観念に変わる？ 公平に使うための決まりを一つ書く。'),
        tb('pm', '6.5', 'Cross-Cultural Assignments', '6-5-cross-cultural-assignments', 10,
          'What helps people succeed in an assignment abroad? Which of these could also help a junior pilot or nurse speak up?',
          '外国での仕事で成功するのに何が役立つ？ そのうち、若いパイロットや看護師が声を上げるのにも役立ちそうなものは？'),
        qp('pm', 6, 'cr', 'Answer the review questions on international management and cultural frameworks.',
          '国際経営と文化の枠組みについての章末の問いに答える。')),
      px: [['Why did Hofstede use IBM surveys?', 'People worked for the same company in similar jobs, so differences between countries were more likely to reflect national culture than differences in company or job.', 'The same company.'],
        ['Define power distance.', 'The extent to which less powerful people accept and expect that power is distributed unequally.', 'Accepting inequality.'],
        ['What problem did the NTSB find in Korean Air’s simulator training?', 'The scenarios were not varied: pilots practised the same few approaches, and the only nonprecision approach with DME that they practised was at Seoul’s Kimpo airport.', 'The same scenarios.'],
        ['What could have happened if the missed approach had begun at the "minimums" warning?', 'The NTSB found the plane would likely have cleared the terrain, by about 450 feet.', 'Twelve seconds.'],
        ['Why should Hofstede’s scores not be used as labels for individuals?', 'They describe national averages; individuals vary widely, and other factors such as training, fatigue and procedures also shape behavior.', 'Averages.'],
        ['Write a short paragraph: how would you help a junior colleague speak up to you?', 'Example: "I would ask directly for concerns before each decision, agree on a phrase like ‘I am concerned, please check’ that obliges me to stop and look, and thank them each time, even when I turn out to be right."', 'Ask, a set phrase, thanks.']],
      pxj: [['ホフステードはなぜIBMの調査を使った？', '同じ会社で似た仕事をしていたので、国ごとのちがいは会社や仕事のちがいでなく、国の文化を表している見こみが高かったから。', '同じ会社。'],
        ['権力の距離を説明する。', '力の弱い人が、力が不平等に分かれていることを受け入れ、当然と思う度合い。', '不平等を受け入れる。'],
        ['NTSB は大韓航空の模擬飛行の訓練にどんな問題を見つけた？', '場面に変化がなかった：同じ少しの進入をくり返し、練習した距離計つきの非精密進入はソウルの金浦空港の一つだけだった。', '同じ場面。'],
        ['「最低高度」の警告で着陸をやり直していたら、どうなった？', 'NTSB は、約450フィートの余裕で、たぶん地面をこえられたと見た。', '12秒。'],
        ['ホフステードの点数は、なぜ個人のレッテルに使ってはいけない？', '国の平均を表すものだから。個人は大きくちがい、訓練・つかれ・手順なども行動を左右する。', '平均。'],
        ['短い段落で書く：若い同僚があなたに声を上げやすくするには、どうする？', '例：「決める前にはいつも心配がないかはっきり聞き、『心配です、確かめてください』のような言い方を決めて、そう言われたら必ず止まって確かめる。結局自分が正しかったときも、毎回感謝する。」', '聞く・決まった言い方・感謝。']]
    },
    las250u9: {
      w: ['Pepsi was gaining market share with ads based on blind taste tests. In Coca-Cola’s own tests with nearly 200,000 consumers, a sweeter formula beat both the old Coke and Pepsi, so the company decided to change.',
        'Customers were not mainly angry about the taste. Coca-Cola was part of their memories and identity, and the company had taken it away without asking them.',
        null,
        'Customers called and wrote in huge numbers: by June 1985 the company received about 1,500 calls a day on its hotline instead of about 400. Protest groups formed, and some people stockpiled the old Coke.',
        'E. Jerome McCarthy proposed the four Ps in 1960: product, price, place (distribution) and promotion. New Coke changed only the product, and it still failed.'],
      wj: ['ペプシは目かくしの味テストを使った広告でシェアをのばしていた。コカ・コーラ自身の約20万人のテストで、もっと甘い味が昔のコークにもペプシにも勝ったので、会社は変えることにした。',
        '客が怒ったのは、主に味のことではなかった。コカ・コーラは客の思い出と自分らしさの一部で、会社がそれを聞かずに取り上げたから。',
        null,
        '客はものすごい数の電話と手紙を送った：1985年6月には、相談の電話が1日約400件から約1500件になった。反対の会ができ、昔のコークを買いだめする人もいた。',
        'E・ジェローム・マッカーシーは1960年に4つのPを考えた：製品・価格・場所（流通）・販売促進。ニューコークは製品だけを変えて、それでも失敗した。'],
      r: {
        2: ['A noodle shop plans to replace its 30-year-old broth recipe because a new recipe won one-bite blind taste tests. Given the New Coke story, what should it check first?', 'How regular customers feel about the old broth as part of their habits and memories, not only how one bite compares',
          ['Whether the new recipe wins by an even bigger margin in more one-bite tests', 'Whether the new recipe is cheaper to make', 'Whether other shops use the same broth'],
          'Coca-Cola’s researchers measured taste in a single sip and missed what customers were really buying: tradition, familiarity and a feeling. Before changing something people love, ask what job it does in their lives.']
      },
      rj: {
        2: ['あるラーメン屋は、新しいスープがひと口の目かくしテストで勝ったので、30年続いたスープを変えようとしている。ニューコークの話から、まず何を確かめるべき？', '常連の客が、昔のスープを習慣や思い出の一部としてどう感じているか。ひと口の味くらべだけでなく',
          ['ひと口のテストをふやして、新しいスープがもっと大きな差で勝つか', '新しいスープのほうが安くつくれるか', 'ほかの店が同じスープを使っているか'],
          'コカ・コーラの調査はひと口の味をはかり、客が本当に買っていたもの（伝統・なじみ・気持ち）を見のがした。人が愛するものを変える前に、それが暮らしの中でどんな役目をしているかを問う。']
      },
      x: [['According to The Coca-Cola Company’s own account, how long did "New Coke" replace the original formula, and how did calls to its hotline change?', '79 days, from 23 April to 11 July 1985; by June the company was getting about 1,500 calls a day instead of about 400',
          ['Ten years; calls stayed the same', 'One week; nobody called', '79 days; calls fell to almost zero'],
          'The company’s page gives these numbers, but it also calls the decision an example of "taking intelligent risks". A company history tells the story in the company’s favor, so it is worth comparing with independent accounts.'],
        ['In Psychology and Industrial Efficiency (1913), what did Hugo Münsterberg say about repeating an advertisement?', 'Repetition works mainly because recognizing the ad a second time stirs active attention, not because impressions simply add up',
          ['Repetition never has any effect on memory', 'An ad works only if it is the largest on the page', 'An ad should be shown only once to avoid boring people'],
          'He wrote that the "decisive factor here is not the fact of the mere repetition", but "the stimulation of the attention which results from the repetition". Early marketing research already tried to measure what people notice and remember, not only what they say they prefer.']],
      xj: [['コカ・コーラ社自身の説明では、「ニューコーク」は何日間もとの味に代わった？ 相談の電話はどう変わった？', '79日間（1985年4月23日〜7月11日）。6月には1日約400件から約1500件になった',
          ['10年間。電話は変わらなかった', '1週間。だれも電話しなかった', '79日間。電話はほぼゼロになった'],
          '会社のページにはこの数字があるが、同時にこの決定を「かしこい危険をおかした」例と呼んでいる。会社の歴史は会社に都合よく話を語るので、ほかの立場の記録とくらべる価値がある。'],
        ['『心理学と産業の能率』（1913年）で、ミュンスターバーグは広告をくり返すことについて何と言った？', 'くり返しが効くのは主に、2回目に見覚えがあることで注意がはたらくからで、印象がただ足されるからではない',
          ['くり返しは記憶に何の効果もない', '広告はページでいちばん大きいときだけ効く', 'あきさせないように、広告は1回だけ見せるべき'],
          '彼は、決め手は「ただくり返すことではなく」、「くり返しから生まれる注意のはたらき」だと書いた。昔のマーケティングの研究も、人が好きだと言うものだけでなく、何に気づき何を覚えるかをはかろうとしていた。']],
      f: { tm: 'Example: "I always buy the same brand of instant ramen, although cheaper ones taste almost the same. What I am really buying is the memory of late-night study sessions with my high-school friends, when we ate it together, and the comfort of not having to choose. If the company changed the taste or the package, I might stop buying it, even if a blind test said the new one was better."',
        tmj: '例：「安いものもほとんど同じ味なのに、いつも同じブランドのインスタントラーメンを買う。本当に買っているのは、高校の友だちと夜おそくまで勉強していっしょに食べた思い出と、えらばなくていい安心。会社が味や袋を変えたら、目かくしテストで新しいほうがよいと出ても、買わなくなるかもしれない。」',
        refs: ['E. J. McCarthy (1960), Basic Marketing: A Managerial Approach', 'T. Oliver (1986), The Real Coke, the Real Story', 'W. D. Scott (1903), The Theory of Advertising'] },
      ...RD(src('The Coca-Cola Company, "New Coke: The Most Memorable Marketing Blunder Ever?" (company history page)', 'コカ・コーラ社「ニューコーク：いちばん記憶に残るマーケティングの失敗？」（会社の歴史のページ。英語）', 'https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever', 15,
          'Make a timeline of 1985. Find the number of consumers in the taste tests, the hotline figures and the names of protest groups. How does the company tell the story in its own favor, for example as "taking intelligent risks"?',
          '1985年の時間の流れを書く。味テストの人数、相談の電話の数、反対の会の名前をさがす。会社は、たとえば「かしこい危険をおかした」のように、どうやって自分に都合よく話を語っている？'),
        src(MUNR + ', Chapter XX "Experiments on the Effects of Advertisements"', MUNJ + '第20章「広告の効果についての実験」（英語）', MUN, 29,
          'Which features of an advertisement did the experiments test (size, form, repetition)? Why does Münsterberg say experiments can be misused, and how does he answer? Design one small test for a poster at your school.',
          '実験は広告のどんな特徴（大きさ・形・くり返し）をためした？ 実験は悪用されうると、なぜ言う？ それにどう答えている？ 学校のポスターについて小さなテストを一つ考える。'),
        tb('mk', '1.2', 'The Marketing Mix and the 4Ps of Marketing', '1-2-the-marketing-mix-and-the-4ps-of-marketing', 9,
          'Describe New Coke with the four Ps. Which P changed, and what did the research leave out?',
          'ニューコークを4つのPで説明する。どのPが変わった？ 調査は何を見落とした？'),
        tb('mk', '6.3', 'Steps in a Successful Marketing Research Plan', '6-3-steps-in-a-successful-marketing-research-plan', 39,
          'Follow the steps of a research plan. At which step did Coca-Cola’s research go wrong: defining the problem, choosing the method or interpreting the results?',
          '調査の計画の段階を追う。コカ・コーラの調査はどの段階でまちがえた？ 問題を決めるところ、方法をえらぶところ、結果を読むところ？'),
        tb('ib', '11.6', 'What Is a Product?', '11-6-what-is-a-product', 10,
          'What is the difference between a product’s features and the benefits customers seek? Which benefits of Coca-Cola did the taste tests miss?',
          '製品の特徴と、客がもとめる利点のちがいは？ 味テストは、コカ・コーラのどの利点を見のがした？'),
        qp('mk', 6, 'ce', 'Answer the critical thinking exercises on marketing research.',
          'マーケティングの調査についての考える問いに答える。')),
      px: [['Why did Coca-Cola change its formula in 1985?', 'It was losing share to Pepsi, whose ads used blind taste tests, and in its own tests with nearly 200,000 people a sweeter formula won.', 'Pepsi and taste tests.'],
        ['How long did New Coke replace the original?', '79 days, from 23 April to 11 July 1985, when the original came back as Coca-Cola Classic.', '79 days.'],
        ['What did the taste tests fail to measure?', 'The bond customers felt with the brand: tradition, familiarity, memories and identity.', 'The bond.'],
        ['Name the four Ps.', 'Product, price, place and promotion (McCarthy, 1960).', 'Four Ps.'],
        ['According to Münsterberg, why does repetition work?', 'The second impression brings recognition, which stirs active attention, so the ad is remembered more vividly; passive repetition alone would not be enough.', 'Recognition.'],
        ['Write a short paragraph: how would you research a change to a product people love?', 'Example: "Interview regular customers about when and why they use it, test the change with a small group over several weeks instead of one sip, and ask what they would miss if it changed. Only then decide."', 'Over time; what would they miss?']],
      pxj: [['コカ・コーラは1985年になぜ味を変えた？', '目かくしの味テストを広告に使うペプシにシェアをうばわれ、自社の約20万人のテストで、もっと甘い味が勝ったから。', 'ペプシと味テスト。'],
        ['ニューコークは何日間もとの味に代わった？', '1985年4月23日から7月11日までの79日間。7月にもとの味が「コカ・コーラ・クラシック」としてもどった。', '79日。'],
        ['味テストは何をはかれなかった？', '客がブランドに感じていたつながり：伝統・なじみ・思い出・自分らしさ。', 'つながり。'],
        ['4つのPをあげる。', '製品・価格・場所（流通）・販売促進（マッカーシー、1960年）。', '4つのP。'],
        ['ミュンスターバーグによると、くり返しはなぜ効く？', '2回目の印象で見覚えが生まれ、それが注意をはたらかせるので、広告がより強く記憶される。ただ受け身でくり返すだけでは足りない。', '見覚え。'],
        ['短い段落で書く：人が愛している製品を変えるとき、どう調べる？', '例：「常連の客に、いつ、なぜ使うのか聞き、ひと口でなく数週間、小さなグループで変更をためし、変わったら何がなくてさびしいか聞く。それから決める。」', '時間をかけ、何をなくしたくないか聞く。']]
    },
    las250u10: {
      w: [null,
        'The cash flow statement shows the money that actually came in and went out during a period, from operations, investing and financing. Profit can be positive while cash falls.',
        'At the break-even point, revenue just covers all costs, fixed and variable. Each unit sold above it adds profit; below it, the business loses money.',
        'A growing firm buys materials and pays workers before its customers pay. More orders mean more cash tied up at the same time, so a fast-growing firm can run short of cash.',
        'The balance sheet is a snapshot at one moment: what the company owns (assets) equals what it owes (liabilities) plus the owners’ share (equity).'],
      wj: [null,
        'キャッシュフロー計算書は、ある期間に営業・投資・財務から実際に入り、出ていったお金を示す。利益がプラスでも、現金はへることがある。',
        '損益分岐点では、売り上げが固定費と変動費のすべてをちょうどまかなう。それより多く売れた1個ごとに利益がふえ、少ないと損をする。',
        '大きくなっている会社は、客から代金をもらう前に材料を買い、給料を払う。注文がふえるほど、同時に動けなくなる現金がふえるので、急成長の会社は現金が足りなくなることがある。',
        '貸借対照表は、ある時点の写真：会社がもっているもの（資産）は、借りているもの（負債）と持ち主の分（純資産）の合計に等しい。'],
      r: {
        0: ['A small furniture maker wins a large order. It must spend 30 million won on wood and wages now, and the store will pay 40 million won 90 days after delivery. The company has 10 million won in the bank and no loan. What is the main danger?', 'It may run out of cash before the store pays, even though the order is profitable',
          ['The order will show a loss on the income statement', 'The store will pay too early', 'The company will have too much cash to manage'],
          'On paper the order earns 10 million won, but the company needs 30 million in cash now and has only 10 million. Without a loan or faster payment it could fail to pay wages or suppliers while profitable.']
      },
      rj: {
        0: ['小さな家具の会社が大きな注文を受けた。今すぐ木材と給料に3000万ウォンを使う必要があり、店は納品の90日後に4000万ウォンを払う。会社の預金は1000万ウォンで、借り入れはない。いちばんの危険は？', '注文はもうかるのに、店が払う前に現金がなくなるかもしれない',
          ['損益計算書で、この注文は赤字になる', '店が早く払いすぎる', '会社の現金が多すぎて管理できなくなる'],
          '帳簿の上ではこの注文で1000万ウォンもうかるが、今3000万ウォンの現金がいるのに、1000万ウォンしかない。借りるか早く払ってもらわないと、黒字のまま給料や仕入れ先に払えなくなるかもしれない。']
      },
      x: [['In his 1494 treatise on bookkeeping, which of the three things a merchant needs did Luca Pacioli call the most important?', 'Cash or any equivalent, without which business can hardly be carried on',
          ['A large shop in a busy city', 'A partner from another country', 'An old family name'],
          'Pacioli lists cash or its equivalent first, then being a good bookkeeper and ready mathematician, then arranging all transactions systematically by debit and credit. He adds that some merchants without capital grew rich on credit that they "faithfully kept".'],
        ['In David Copperfield (1850), chapter 12, what is Mr. Micawber’s famous rule?', 'Annual income twenty pounds, expenditure nineteen pounds nineteen and six: happiness; expenditure twenty pounds and six: misery',
          ['Always spend twice what you earn', 'Never keep any savings', 'Income does not matter if you are happy'],
          'Micawber, who is himself always in debt, puts the idea of cash flow into one sentence: the same income can lead to happiness or misery depending on a tiny surplus or deficit. It is the household version of "cash is reality".']],
      xj: [['1494年の簿記の本で、ルカ・パチョーリは、商人に必要な三つのもののうちどれをいちばん大事と言った？', '現金かそれに代わるもの。それがなければ商売はほとんどできない',
          ['にぎやかな町の大きな店', '外国の仲間', '古い家の名前'],
          'パチョーリは、まず現金かそれに代わるもの、次によい帳簿係で計算ができること、そして全部の取り引きを借方と貸方で整理することをあげる。資本がなくても、信用を「誠実に守って」金持ちになった商人もいたと書きそえている。'],
        ['『デイヴィッド・コパフィールド』（1850年）第12章の、ミコーバー氏の有名な決まりは？', '年収20ポンド、支出19ポンド19シリング6ペンスなら幸せ。支出20ポンド6ペンスならみじめ',
          ['いつも収入の2倍使う', '貯金は決してしない', '幸せなら収入は関係ない'],
          'いつも借金をかかえているミコーバー自身が、キャッシュフローの考えを一文にまとめる：同じ収入でも、わずかな黒字か赤字かで、幸せにもみじめにもなる。「現金こそ現実」の家計版。']],
      f: { tm: 'Example: "I wrote down my money for November by date. My part-time pay comes on the 10th, but rent goes out on the 1st and my phone bill on the 5th. So from the 1st to the 9th my bank balance was very low, almost zero, although the month ended with some money left. The month was positive, but cash was lowest at the start. Paying rent after payday, or keeping a small cushion, would solve it."',
        tmj: '例：「11月のお金を日付ごとに書いた。アルバイトの給料は10日に入るが、家賃は1日、電話代は5日に出ていく。だから1日から9日まで、口座はほぼゼロに近かった。月末には少しお金が残ったのに。月全体ではプラスでも、現金がいちばん少ないのは月のはじめだった。家賃を給料日のあとにするか、少しの余裕をもっておけば解決する。」',
        refs: ['B. Yamey (1949), Scientific Bookkeeping and the Rise of Capitalism, Economic History Review 1(2/3)', 'J. Gleeson-White (2011), Double Entry: How the Merchants of Venice Created Modern Finance', 'OpenStax (2019), Principles of Accounting, Volume 1: Financial Accounting, Chapter 16 "Statement of Cash Flows"'] },
      ...RD(src('L. Pacioli, Particularis de computis et scripturis (1494), English translation by J. B. Geijsbeek in Ancient Double-Entry Bookkeeping (1914), chapters 1–3', 'L・パチョーリ『計算と記録の詳論』（1494年）、ガイスベークの英訳『古い複式簿記』（1914年）第1〜3章（英語）', 'https://archive.org/details/ancientdoubleent00geijuoft', 32,
          'Copy Pacioli’s three things a merchant needs. What does he say about merchants who had no capital but good credit? List what goes into the inventory in chapter 3. Which modern statement is closest to his inventory?',
          'パチョーリの、商人に必要な三つのものを書きうつす。資本はないが信用のある商人について何と言う？ 第3章の財産目録に入るものを書き出す。今のどの計算書が彼の財産目録にいちばん近い？'),
        src('C. Dickens, David Copperfield (1850), Chapter 12 "Liking Life on My Own Account No Better, I Form a Great Resolution"', 'C・ディケンズ『デイヴィッド・コパフィールド』（1850年）第12章「ひとりの暮らしも好きになれず、大きな決心をする」（英語）', GB(766), 33,
          'Find Mr. Micawber’s two pieces of advice. How does his own life contradict them? Rewrite his rule about income and expenditure for a student today.',
          'ミコーバー氏の二つの助言をさがす。彼自身の暮らしは、それとどう食いちがう？ 収入と支出の決まりを、今の学生向けに書きなおす。'),
        tb('ib', '14.4', 'The Balance Sheet', '14-4-the-balance-sheet', 8,
          'Write a simple balance sheet for a small café. Why must assets equal liabilities plus owners’ equity?',
          '小さなカフェのかんたんな貸借対照表を書く。資産はなぜ負債と純資産の合計に等しくなる？'),
        tb('ib', '14.5', 'The Income Statement', '14-5-the-income-statement', 7,
          'What is the difference between revenue and net profit? Find one item that lowers profit but uses no cash in that period.',
          '売り上げと純利益のちがいは？ その期間の現金は使わないのに、利益を下げる項目を一つさがす。'),
        tb('ib', '14.6', 'The Statement of Cash Flows', '14-6-the-statement-of-cash-flows', 3,
          'Name the three parts of a statement of cash flows. In which part would a new bank loan appear?',
          'キャッシュフロー計算書の三つの部分をあげる。新しい銀行の借り入れはどの部分に出る？'),
        tb('ma', '3.2', 'Calculate a Break-Even Point in Units and Dollars', '3-2-calculate-a-break-even-point-in-units-and-dollars', 27,
          'Work through the examples. Then find the break-even point for a café you imagine, with your own fixed costs, price and variable cost per cup.',
          '例を順に解く。そのあと、自分で考えたカフェの固定費・値段・1杯の変動費で、損益分岐点をもとめる。'),
        qp('ma', 3, 'tp', 'Answer two of the thought provokers on cost-volume-profit analysis.',
          '費用・量・利益の分析についての「考えを深める問い」を二つ答える。')),
      px: [['What is the difference between profit and cash?', 'Profit is sales minus costs over a period, as recorded in the accounts; cash is the actual money in the bank at a given moment.', 'Accounts versus bank.'],
        ['Name the three basic financial statements and what each shows.', 'Income statement: profit over a period; balance sheet: what the company owns and owes at one moment; cash flow statement: where cash came from and went.', 'Three statements.'],
        ['A café has fixed costs of 6 million won a month, sells coffee at 5,000 won a cup, and each cup costs 2,000 won in materials. What is its break-even point?', '6,000,000 ÷ (5,000 − 2,000) = 2,000 cups a month.', 'Fixed costs ÷ margin per unit.'],
        ['What three things did Pacioli say a merchant needs?', 'Cash or its equivalent; to be a good bookkeeper and ready mathematician; and to arrange all transactions systematically by debit and credit.', 'Cash, skill, order.'],
        ['What is Mr. Micawber’s rule?', 'Income twenty pounds, spending nineteen pounds nineteen and six: happiness; spending twenty pounds and six: misery.', 'A tiny gap decides.'],
        ['Write a short paragraph: why can a fast-growing business run out of cash?', 'Example: "Each new order needs materials and wages paid before customers pay. The faster orders grow, the more cash is tied up at once, so even a profitable business may be unable to pay its bills unless it borrows or gets paid sooner."', 'Cash up front.']],
      pxj: [['利益と現金のちがいは？', '利益は、帳簿に記録された、ある期間の売り上げから費用を引いたもの。現金は、ある時点で実際に口座にあるお金。', '帳簿と口座。'],
        ['三つの基本の財務諸表と、それぞれが示すものをあげる。', '損益計算書：ある期間の利益。貸借対照表：ある時点で会社がもつものと借りているもの。キャッシュフロー計算書：現金がどこから来てどこへ出たか。', '三つの表。'],
        ['あるカフェは、固定費が月600万ウォン、コーヒーは1杯5000ウォン、材料は1杯2000ウォン。損益分岐点は？', '6,000,000 ÷（5,000 − 2,000）＝ 月2000杯。', '固定費 ÷ 1個あたりの差額。'],
        ['パチョーリは、商人に何が必要だと言った？', '現金かそれに代わるもの。よい帳簿係で計算ができること。全部の取り引きを借方と貸方で整理すること。', '現金・技・整理。'],
        ['ミコーバー氏の決まりは？', '収入20ポンドで支出19ポンド19シリング6ペンスなら幸せ、支出20ポンド6ペンスならみじめ。', 'わずかな差が決める。'],
        ['短い段落で書く：急に大きくなる会社は、なぜ現金が足りなくなる？', '例：「新しい注文ごとに、客が払う前に材料と給料を払う。注文が速くふえるほど同時に動けない現金がふえるので、もうかっている会社でも、借りるか早く払ってもらわないと支払いができなくなる。」', '先に出ていく現金。']]
    },
    las250u11: {
      w: ['Ries argued that most new businesses fail not because they cannot build their product, but because they build something nobody wants, spending years before they learn whether customers care.',
        null,
        'Drew Houston made a short demo video for the tech community instead of first finishing a product that was hard to build. The beta waiting list reportedly jumped from about 5,000 to about 75,000 overnight, which showed real demand early.',
        'A pivot is a change of direction based on what customers have taught you, such as serving a new group of customers or a new use, while keeping what you have learned.',
        'An early, rough version can disappoint customers and damage a brand, and some products, such as medicines, cannot be tested on the public this way at all.'],
      wj: ['リースの考えでは、新しい事業の多くが失敗するのは、製品をつくれないからではなく、だれもほしがらないものをつくり、客が気にかけるかを知る前に何年も使ってしまうから。',
        null,
        'ドルー・ヒューストンは、つくるのが難しい製品を先に仕上げず、技術の好きな人たちに向けた短い説明の動画をつくった。試用版の順番待ちは、一晩で約5000人から約7万5000人にふえたと言われ、早くから本当の需要があるとわかった。',
        'ピボットとは、新しい客のグループや新しい使い道に向かうなど、客から学んだことにもとづいて方向を変えること。学んだことは残す。',
        '早い、あらい版は客をがっかりさせ、ブランドをきずつけることがある。薬のように、この方法で人々にためすことがまったくできない製品もある。'],
      r: {
        1: ['Your friend wants to start a weekend bicycle-repair service for students. Which is the best minimum viable product?', 'Put up a simple sign-up page and fix bikes by hand for the first ten students who sign up, recording what they need and what they pay',
          ['Rent a shop and buy all the tools before talking to any customer', 'Spend six months building a booking app with every feature', 'Ask friends whether they like the idea, and stop there'],
          'A minimum viable product is the smallest thing that tests the key guess with real customers: will students sign up and pay? Building everything first risks months on something nobody wants, and asking friends tests opinions, not behavior.']
      },
      rj: {
        1: ['友だちが、学生向けの週末の自転車修理のサービスを始めたい。いちばんよい最小限の製品（MVP）は？', 'かんたんな申しこみページをつくり、申しこんだ最初の10人の自転車を手で直して、何が必要でいくら払ったかを記録する',
          ['客と話す前に、店を借りて道具を全部買う', '6か月かけて、機能の全部そろった予約アプリをつくる', '友だちにアイデアが好きか聞いて、それで終わる'],
          'MVP は、いちばん大事な予想（学生は申しこんで、お金を払うか）を本当の客でためす、いちばん小さなもの。全部を先につくると、だれもほしがらないものに何か月も使うおそれがあり、友だちに聞くのは意見のテストで、行動のテストではない。']
      },
      x: [['When Drew Houston posted his Dropbox demo on Hacker News in April 2007, what did the most famous critical comment say?', 'That a Linux user could already build such a system "quite trivially" with an FTP account, curlftpfs and version-control software',
          ['That nobody would ever need to share files', 'That Dropbox was too cheap to be trusted', 'That the demo video was too long'],
          'The comment became famous because it judged the product by what an expert could do, not by what ordinary users wanted. Houston answered that many people want something "plug and play" that works well on Windows. Expert users are not always the target customers.'],
        ['In "Do Things That Don’t Scale" (2013), what does Paul Graham mean by the "Collison installation"?', 'When someone agreed to try Stripe, the founders said "give me your laptop" and set it up on the spot, instead of sending a link',
          ['A way of installing software on millions of computers at once', 'A rule that founders should never meet users in person', 'A program that removes old software automatically'],
          'Graham’s point is that startups must recruit their first users by hand. Like a minimum viable product, this gets real behavior from real users quickly, long before the company can grow at scale.']],
      xj: [['2007年4月、ドルー・ヒューストンがドロップボックスの説明をハッカーニュースにのせたとき、いちばん有名な批判のコメントは何と言った？', 'Linux の人なら、FTP のアカウント・curlftpfs・版の管理のソフトで、そういうしくみを「ごくかんたんに」もうつくれる',
          ['ファイルを共有する必要はだれにもない', 'ドロップボックスは安すぎて信用できない', '説明の動画が長すぎる'],
          'このコメントが有名になったのは、ふつうの人がほしいものでなく、専門家ができることで製品を判断したから。ヒューストンは、多くの人は Windows でちゃんと動く「つなぐだけで使える」ものをほしがると答えた。専門家が、いつもねらう客とはかぎらない。'],
        ['「スケールしないことをせよ」（2013年）で、ポール・グレアムが言う「コリソン式インストール」とは？', 'ストライプをためすと言った人に、創業者が「ノートパソコンを貸して」と言い、リンクを送るのでなく、その場で設定したこと',
          ['何百万台ものコンピューターに一度にソフトを入れる方法', '創業者は利用者と直接会ってはいけないという決まり', '古いソフトを自動で消すプログラム'],
          'グレアムの言いたいことは、スタートアップは最初の利用者を手で集めなければならないということ。MVP と同じく、会社が大きくなるずっと前に、本当の利用者の本当の行動をすばやく知ることができる。']],
      f: { tm: 'Example: "My idea is a weekly study café where first-year students review statistics together. The cheapest test this week: post one notice in the department chat with a date, a room and a sign-up form, and count how many people actually come, not how many say ‘sounds good’. If fewer than five come, I will ask them what time or topic would work better before trying again."',
        tmj: '例：「アイデアは、1年生がいっしょに統計を復習する週1回の勉強カフェ。今週できるいちばん安いテスト：学科のチャットに、日にち・教室・申しこみフォームをのせた知らせを1回出し、『いいね』と言った人ではなく、実際に来た人を数える。5人より少なければ、来た人にどの時間かどの話題がいいか聞いてから、またためす。」',
        refs: ['E. Ries (2011), The Lean Startup', 'S. Blank (2013), Why the Lean Start-Up Changes Everything, Harvard Business Review 91(5)', 'T. Eisenmann, E. Ries, S. Dillard (2012), Hypothesis-Driven Entrepreneurship: The Lean Startup, Harvard Business School Note 812-095'] },
      ...RD(src('D. Houston, "My YC app: Dropbox – Throw away your USB drive", post and discussion on Hacker News (April 2007)', 'D・ヒューストン「わたしの YC への応募：ドロップボックス——USBメモリはすてよう」ハッカーニュースへの投稿と議論（2007年4月。英語）', 'https://news.ycombinator.com/item?id=8863', 37,
          'Read the post and the comments. Sort the comments into technical objections, worries about trust and suggestions about the message. Which comments pointed to real problems, and which judged the product from an expert’s point of view instead of an ordinary user’s?',
          '投稿とコメントを読む。コメントを、技術の反対・信用の心配・伝え方の提案に分ける。どのコメントが本当の問題を指していて、どれが、ふつうの利用者でなく専門家の目で製品を判断していた？'),
        src('P. Graham, "Do Things That Don’t Scale" (essay, July 2013)', 'P・グレアム「スケールしないことをせよ」（エッセイ、2013年7月。英語）', 'https://paulgraham.com/ds.html', 32,
          'List the unscalable things Graham describes, such as recruiting users by hand, delighting users and acting like consultants. Why does he say startups are "fragile" at first? Which one could you do for your own idea this week?',
          'グレアムがあげる、スケールしないこと（利用者を手で集める、利用者を大よろこびさせる、相談役のようにふるまうなど）を書き出す。スタートアップは最初「こわれやすい」と、なぜ言う？ 自分のアイデアで今週できるのはどれ？'),
        tb('en', '10.1', 'Launching the Imperfect Business: Lean Startup', '10-1-launching-the-imperfect-business-lean-startup', 34,
          'Explain build–measure–learn, the minimum viable product and the pivot. Choose one example in the section and say what its key guess was.',
          'つくる・はかる・学ぶ、MVP、ピボットを説明する。この節の例を一つえらび、その大事な予想は何だったか書く。'),
        tb('pm', '7.4', 'Start Your Own Business', '7-4-start-your-own-business', 25,
          'Which steps in starting a business could be tested cheaply before spending much money, and which cannot? Give one example of each.',
          '事業を始める段階のうち、大金を使う前に安くためせるのはどれ？ ためせないのはどれ？ それぞれ例を一つ。'),
        qp('en', 10, 'dq', 'Answer two of the discussion questions on launching a business and learning from failure.',
          '事業の始め方と失敗から学ぶことについての話し合いの問いを二つ答える。')),
      px: [['In the lean startup view, why do many new businesses fail?', 'They build something nobody wants, and spend years before learning whether customers care.', 'Nobody wants it.'],
        ['What is a minimum viable product?', 'The smallest thing that can test the key guess with real customers.', 'The smallest test.'],
        ['Describe the build–measure–learn loop.', 'Build a minimum viable product, measure how real customers behave, learn whether to continue or pivot, and repeat quickly.', 'A loop.'],
        ['What concerns did Hacker News commenters raise in 2007?', 'That technical users could build it themselves with FTP tools; that people might not trust a stranger’s server with their files; that company laptops often block installs; and that "throw away your USB drive" was misleading, since USB works without the internet.', 'Technical, trust, message.'],
        ['What is the "Collison installation"?', 'Setting up the product on a new user’s laptop on the spot, instead of sending a link to try later.', 'Give me your laptop.'],
        ['Write a short paragraph: when is the lean startup method not appropriate?', 'Example: "When a weak first version could harm people, as with medicines, cars or financial products, or when a brand depends on high quality from the first day. Then testing must be careful and controlled, not quick and public."', 'Safety, brand.']],
      pxj: [['リーン・スタートアップの見方では、新しい事業の多くはなぜ失敗する？', 'だれもほしがらないものをつくり、客が気にかけるかを知る前に何年も使うから。', 'だれもほしがらない。'],
        ['最小限の製品（MVP）とは？', 'いちばん大事な予想を、本当の客でためせる、いちばん小さなもの。', 'いちばん小さなテスト。'],
        ['つくる・はかる・学ぶのくり返しを説明する。', 'MVP をつくり、本当の客の行動をはかり、続けるか方向を変えるかを学び、すばやくくり返す。', 'くり返し。'],
        ['2007年、ハッカーニュースのコメントはどんな心配をあげた？', '技術にくわしい人は FTP の道具で自分でつくれる。知らない人のサーバーにファイルをあずけるのは信用できない。会社のパソコンはソフトを入れられないことが多い。USB はネットなしで使えるので「USBメモリはすてよう」はまちがいをまねく。', '技術・信用・伝え方。'],
        ['「コリソン式インストール」とは？', 'あとでためすリンクを送るのでなく、新しい利用者のノートパソコンに、その場で製品を設定すること。', 'パソコンを貸して。'],
        ['短い段落で書く：リーン・スタートアップの方法が合わないのはどんなとき？', '例：「薬・車・お金の商品のように、弱い最初の版が人を傷つけうるとき。また、ブランドが最初の日から高い品質にかかっているとき。そのときのテストは、すばやく人前でではなく、ていねいに管理して行う。」', '安全・ブランド。']]
    },
    las250u12: {
      w: ['Each step up the chain sees only the orders from the step below, not the final sales. So small changes in demand at the store are amplified at each step, like the crack at the end of a whip.',
        null,
        'Zara makes much of its clothing near its headquarters and can move a new design into stores in a few weeks, producing small batches based on what is actually selling. It guesses less, so it needs less stock.',
        'Each company adds a little extra for safety, orders in large batches to save costs, overreacts to promotions and orders more than it needs when supplies are rationed. Each habit makes the swings bigger upstream.',
        'If every company sees real sales, it can plan for actual demand instead of guessing, and needs less safety stock: knowledge replaces part of the inventory.'],
      wj: ['供給網の上の段階は、下の段階からの注文しか見えず、最後の売り上げは見えない。だから店の需要の小さな変化が、むちの先の音のように、段階ごとに大きくなる。',
        null,
        'ザラは服の多くを本社の近くでつくり、新しいデザインを数週間で店に出せる。実際に売れているものにもとづいて、小さな量でつくる。予想にたよる部分が少ないので、在庫も少なくてすむ。',
        'どの会社も安全のために少し多めにし、費用をへらすためにまとめて注文し、値引きに反応しすぎ、品不足で割り当てになると必要より多く注文する。どの習慣も、上流でのゆれを大きくする。',
        'どの会社も本当の売り上げが見えれば、予想でなく実際の需要にもとづいて計画でき、安全のための在庫も少なくてすむ：知ることが在庫の一部に代わる。'],
      r: {
        1: ['A bakery chain’s flour supplier sees the chain’s orders jump up and down every month, although bread sales in the shops are steady. Which step would most reduce the swings?', 'Share daily bread sales from the shops with the supplier, so that both plan from real demand',
          ['Order flour in bigger, less frequent batches', 'Run more price promotions on bread', 'Keep the sales data secret from the supplier'],
          'The bullwhip effect comes from each step guessing from the orders it sees. Sharing real sales data lets everyone plan together, while bigger batches and promotions make the swings worse.']
      },
      rj: {
        1: ['パン屋のチェーンに小麦粉を売る会社は、店のパンの売り上げは安定しているのに、チェーンからの注文が毎月大きく上がり下がりする。ゆれをいちばんへらすのはどの手？', '店の毎日のパンの売り上げを小麦粉の会社と共有し、両方が本当の需要から計画する',
          ['小麦粉を、回数を少なく、大きなまとまりで注文する', 'パンの値引きをふやす', '売り上げのデータを小麦粉の会社にかくす'],
          'ブルウィップ効果は、どの段階も見えた注文から予想することで起きる。本当の売り上げのデータを共有すれば、みんなでいっしょに計画できる。大きなまとめ注文や値引きは、ゆれを大きくする。']
      },
      x: [['In "Business Acceleration and the Law of Demand" (1917), what did the economist J. M. Clark show would happen when demand for a finished product rises steadily by 10 percent a year and equipment is renewed at 5 percent a year?', 'The first effect is to treble the demand for the means of production, because new equipment is needed on top of normal replacement',
          ['Demand for equipment also rises by exactly 10 percent', 'Demand for equipment falls', 'There is no effect on the demand for equipment'],
          'Clark showed that the demand for equipment depends on whether sales are growing, not only on how large they are. So a small change in final demand becomes a large swing upstream. This "acceleration" principle is an early cousin of the bullwhip effect.'],
        ['In a 1995 Stanford article on the research of Hau Lee and Seungjin Whang, what is "gaming" in a supply chain?', 'Ordering more than you need when a product is rationed, such as asking for 200 printers in order to receive 100, which gives the maker a false picture of demand',
          ['Playing video games during work hours', 'Selling products below cost to win customers', 'Sharing true sales data with suppliers'],
          'The article’s example is a store chain that orders 200 printers, expecting to get half. When every retailer does the same, the maker sees demand that does not exist. The article also names forecasting from orders, batching and price promotions as causes.']],
      xj: [['「事業の加速と需要の法則」（1917年）で、経済学者J・M・クラークは、製品の需要が毎年10%ずつふえ、設備を毎年5%ずつ入れかえるとき、何が起きると示した？', 'はじめの効果は、生産の手段（設備）の需要が3倍になること。ふつうの入れかえの上に、新しい設備がいるから',
          ['設備の需要もちょうど10%ふえる', '設備の需要はへる', '設備の需要には何の影響もない'],
          'クラークは、設備の需要は売り上げの大きさだけでなく、売り上げがのびているかどうかで決まると示した。だから最後の需要の小さな変化が、上流で大きなゆれになる。この「加速」の原理は、ブルウィップ効果の早い親せき。'],
        ['ハウ・リーとスンジン・ワンの研究についての1995年のスタンフォード大学の記事で、供給網の「ゲーミング」とは？', '品物が割り当てになるとき、必要より多く注文すること。たとえば100台ほしくて200台のプリンターを注文し、つくる会社に需要をまちがって見せる',
          ['仕事の時間にゲームをすること', '客を取るために原価より安く売ること', '本当の売り上げのデータを仕入れ先と共有すること'],
          '記事の例は、半分しかとどかないと思って200台のプリンターを注文する店のチェーン。どの店も同じことをすると、つくる会社にはありもしない需要が見える。記事は、注文からの予想・まとめ注文・値引きも原因としてあげている。']],
      f: { tm: 'Example: "In spring 2020 I bought three packs of masks instead of one, because the shelves at the pharmacy near my house were half empty. My mother bought some too, and so did my aunt. The pharmacy saw its sales jump and ordered much more, and its supplier saw even bigger orders from many pharmacies. A few months later there were piles of unsold masks. Our fear made the real shortage worse and then left too much stock."',
        tmj: '例：「2020年の春、近くの薬局のたなが半分からだったので、マスクを1箱でなく3箱買った。母も、おばも買った。薬局は売り上げが急にふえたのを見てずっと多く注文し、仕入れ先はたくさんの薬局からもっと大きな注文を受けた。数か月後には、売れないマスクが山のようにあった。わたしたちのおそれが本当の品不足を悪くし、そのあと在庫を多すぎにした。」',
        refs: ['H. Lee, V. Padmanabhan, S. Whang (1997), Information Distortion in a Supply Chain: The Bullwhip Effect, Management Science 43(4)', 'J. W. Forrester (1958), Industrial Dynamics: A Major Breakthrough for Decision Makers, Harvard Business Review 36(4)', 'K. Ferdows, M. Lewis, J. Machuca (2004), Rapid-Fire Fulfillment, Harvard Business Review 82(11)'] },
      ...RD(src('J. M. Clark, "Business Acceleration and the Law of Demand: A Technical Factor in Economic Cycles", Journal of Political Economy 25(3) (1917), sections I–IV, VI and VII (free in JSTOR’s Early Journal Content)', 'J・M・クラーク「事業の加速と需要の法則：景気の波の技術的な要因」『政治経済学雑誌』25巻3号（1917年）第1〜4・6・7節（JSTOR の初期の雑誌の無料公開。英語）', 'https://archive.org/details/jstor-1819611', 57,
          'Follow Clark’s example of a 10 percent yearly rise in demand. Why does the demand for equipment treble at first, and what happens to it when demand stops growing? How is this like the diaper orders in the lecture?',
          '需要が毎年10%ふえるクラークの例を追う。設備の需要は、なぜはじめに3倍になる？ 需要がのびなくなると、どうなる？ 講の紙おむつの注文と、どこが似ている？'),
        src('J. Reese, "Whang and Lee: Eliminating the Bullwhip Effect in Supply Chains", Stanford Graduate School of Business (1 March 1995)', 'J・リース「ワンとリー：供給網のブルウィップ効果をなくす」スタンフォード大学経営大学院（1995年3月1日。英語）', 'https://www.gsb.stanford.edu/insights/whang-lee-eliminating-bullwhip-effect-supply-chains', 8,
          'List the four causes of the bullwhip effect in the article and one cure for each.',
          '記事にある、ブルウィップ効果の四つの原因と、それぞれの治し方を一つずつ書き出す。'),
        tb('ib', '12.4', 'Using Supply Chain Management to Increase Efficiency and Customer Satisfaction', '12-4-using-supply-chain-management-to-increase-efficiency-and-customer-satisfaction', 4,
          'What is supply chain management? Which links in a chain for diapers or clothes would need to share data?',
          '供給網の管理とは？ 紙おむつや服の供給網で、データを共有すべきつながりはどれ？'),
        tb('ib', '10.4', 'Pulling It Together: Resource Planning', '10-4-pulling-it-together-resource-planning', 19,
          'Explain inventory management, just-in-time and materials requirement planning. Why does just-in-time depend on accurate information?',
          '在庫の管理、ジャスト・イン・タイム、資材所要量計画を説明する。ジャスト・イン・タイムは、なぜ正確な情報にたよる？'),
        tb('ib', '10.7', 'Transforming the Factory Floor with Technology', '10-7-transforming-the-factory-floor-with-technology', 10,
          'Which technologies help companies see real demand and respond quickly? Choose one that would help a small clothing brand.',
          '会社が本当の需要を見て、すばやく応じるのに役立つ技術は？ 小さな服のブランドに役立つものを一つえらぶ。'),
        qp('ib', 12, 'ws', 'Choose two of the workplace-skills tasks on distribution and answer them, using a product you buy often.',
          '流通についての「明日の職場のための力」の課題を二つえらび、よく買う製品を使って答える。')),
      px: [['What is the bullwhip effect?', 'Small changes in final demand grow larger at each step up a supply chain.', 'Amplified swings.'],
        ['Name four causes of the bullwhip effect.', 'Forecasting from orders instead of real sales, batching orders, price promotions that cause stockpiling, and gaming when supplies are rationed.', 'Forecasts, batches, prices, gaming.'],
        ['What is the main cure?', 'Share real sales data across the chain and plan together; also order in smaller, steadier amounts and avoid sudden promotions.', 'Share data.'],
        ['What did Clark show in 1917?', 'The demand for equipment depends on the growth of final demand, so a steady 10 percent yearly rise can at first treble the demand for the means of production.', 'Acceleration.'],
        ['How does Zara use information?', 'It makes much of its clothing near its headquarters, moves new designs into stores in weeks and produces small batches based on what is actually selling.', 'Fast and small.'],
        ['Write a short paragraph: how can shoppers make a shortage worse?', 'Example: "By buying much more than usual out of fear. Stores see sales jump and order even more, suppliers see still bigger orders, and later the extra stock piles up. Buying normally helps the chain see real demand."', 'Fear buying.']],
      pxj: [['ブルウィップ効果とは？', '最後の需要の小さな変化が、供給網を上るごとに大きくなること。', '大きくなるゆれ。'],
        ['ブルウィップ効果の原因を四つあげる。', '本当の売り上げでなく注文から予想すること、まとめ注文、買いだめを生む値引き、割り当てのときのゲーミング。', '予想・まとめ・値段・ゲーミング。'],
        ['いちばんの治し方は？', '本当の売り上げのデータを供給網で共有し、いっしょに計画する。小さく安定した量で注文し、急な値引きをさける。', 'データの共有。'],
        ['クラークは1917年に何を示した？', '設備の需要は最後の需要ののびで決まるので、毎年10%の安定したのびが、はじめは生産の手段の需要を3倍にしうる。', '加速。'],
        ['ザラは情報をどう使う？', '服の多くを本社の近くでつくり、新しいデザインを数週間で店に出し、実際に売れているものにもとづいて小さな量でつくる。', '速く、小さく。'],
        ['短い段落で書く：買い物をする人は、どうやって品不足を悪くする？', '例：「おそれていつもよりずっと多く買うこと。店は売り上げが急にふえたのを見てもっと注文し、仕入れ先はさらに大きな注文を見て、あとで余った在庫が山になる。ふだんどおり買えば、供給網は本当の需要を見られる。」', 'おそれの買いだめ。']]
    },
    las250u13: {
      w: ['Friedman argued that managers are employees of the owners, so spending company money on their own social goals is like taxing owners, customers or workers without their consent. The firm’s duty is to make profits within the rules: open competition without deception or fraud.',
        'The stakeholder view says that a company affects customers, employees, suppliers, communities and the environment, and that good management must weigh all of them, not only shareholders.',
        null,
        'The Business Roundtable statement of 19 August 2019, signed by 181 chief executives, committed companies to customers, employees, suppliers, communities and shareholders. It replaced statements that, since 1997, had put shareholders first.',
        'Johnson & Johnson’s market share fell sharply after the recall but came back within about a year, helped by the new tamper-resistant packaging and by the trust that its quick action had earned.'],
      wj: ['フリードマンの考えでは、経営者は持ち主にやとわれた人なので、会社のお金を自分の社会的な目標に使うのは、持ち主・客・働く人に、同意なしに税をかけるようなもの。会社の義務は、決まりの中で利益を上げること：うそや不正のない、開かれた競争の中で。',
        'ステークホルダーの見方では、会社は客・社員・仕入れ先・地域・環境に影響するので、よい経営は株主だけでなく、そのすべてを考えに入れなければならない。',
        null,
        '2019年8月19日のビジネス・ラウンドテーブルの声明は、181人の最高経営責任者が署名し、客・社員・仕入れ先・地域・株主への約束をかかげた。1997年から株主を第一にしてきた声明に代わるもの。',
        'ジョンソン・エンド・ジョンソンのシェアは回収のあと大きく下がったが、約1年でもどった。改ざんしにくい新しい包装と、すばやい行動で得た信頼が助けになった。'],
      r: {
        2: ['A food company learns that someone outside the company has poisoned a few jars of its sauce in one city. The company is not at fault. Following the Tylenol case, what should it do first?', 'Warn the public at once and pull the product from shelves widely, accepting the cost, then improve the packaging',
          ['Keep selling in other places and say nothing until the police finish', 'Recall jars only from the one shop where the poison was found', 'Blame the customers for not checking the jars'],
          'In 1982 Johnson & Johnson was not at fault, yet it warned the public, recalled about 31 million bottles nationwide at a cost of about 100 million dollars, and introduced tamper-resistant packaging. Acting quickly protected customers and kept their trust.']
      },
      rj: {
        2: ['ある食品会社が、ある町でだれかが会社の外で自社のソースのびんのいくつかに毒を入れたと知った。会社に責任はない。タイレノールの例にならうと、まず何をするべき？', 'すぐに人々に知らせ、費用を受け入れて広く店から製品を引き上げ、そのあと包装をよくする',
          ['警察の調べが終わるまで、ほかの場所では売りつづけ、何も言わない', '毒が見つかった1店からだけ回収する', 'びんを確かめなかった客を責める'],
          '1982年、ジョンソン・エンド・ジョンソンに責任はなかったが、人々に知らせ、全国で約3100万本を約1億ドルかけて回収し、改ざんしにくい包装を取り入れた。すばやい行動が客を守り、信頼をつなぎとめた。']
      },
      x: [['In "The Gospel of Wealth" (1889), what did Andrew Carnegie say about a rich man who dies with his great fortune?', '"The man who dies thus rich dies disgraced": the rich should give away their surplus wealth for the good of the community during their lives',
          ['He has done his duty by keeping the money safe for his children', 'He should leave everything to the government', 'Wealth has no duties at all'],
          'Carnegie saw the rich as "trustees" of surplus wealth, which they should use for the public good while alive rather than leave to heirs. His view of responsibility differs from Friedman’s (the firm’s duty is profit) and from the stakeholder view (the company itself should serve many groups).'],
        ['After the 1982 Tylenol poisonings, US rules came to require tamper-evident packaging for medicines sold over the counter. Under 21 CFR 211.132, what is a tamper-evident package?', 'One with indicators or barriers to entry that, if breached or missing, give consumers visible evidence that tampering has occurred',
          ['A package that nobody can ever open', 'A package that shows the price clearly', 'A package that can be recycled'],
          'The rule also requires a label that tells consumers which feature to check. A crime against one company became a rule for every company: one way in which business responsibility turns into law.']],
      xj: [['「富の福音」（1889年）で、アンドリュー・カーネギーは、大きな財産をもったまま死ぬ金持ちについて何と言った？', '「そのように金持ちのまま死ぬ人は、はじをさらして死ぬ」：金持ちは生きているうちに、あまった富を社会のよいことのために手放すべき',
          ['子どものためにお金を守ったので、義務を果たした', '全部を政府にのこすべき', '富には何の義務もない'],
          'カーネギーは金持ちを、あまった富の「あずかり手」と考え、あとつぎにのこすより、生きているうちに社会のために使うべきだとした。フリードマン（会社の義務は利益）とも、ステークホルダーの見方（会社自身が多くの人に役立つ）ともちがう責任の考え。'],
        ['1982年のタイレノール毒物事件のあと、米国の決まりは、店で売る薬に改ざんがわかる包装をもとめるようになった。21 CFR 211.132 によると、改ざんがわかる包装とは？', 'やぶられたりなくなったりすると、改ざんがあったと客に目で見てわかる印やふさぎのある包装',
          ['だれも決して開けられない包装', '値段がはっきり見える包装', 'リサイクルできる包装'],
          'この決まりは、客がどこを確かめればよいかを書いたラベルももとめる。一つの会社への犯罪が、すべての会社の決まりになった：会社の責任が法になる道の一つ。']],
      f: { tm: 'Example: "I trust the small bakery near my station. Once I bought a cake that had gone bad. When I went back, the owner apologized, refunded me without asking for a receipt and showed me how they now date every cake. They lost money that day, but I have bought from them every week since. Like Johnson & Johnson, they acted before anyone forced them to."',
        tmj: '例：「駅の近くの小さなパン屋を信頼している。いたんだケーキを買ったことがあり、もどると店主があやまり、レシートも聞かずに返金し、今はケーキに日付をつけるようにしたと見せてくれた。その日は損をしたが、わたしはそれから毎週そこで買っている。ジョンソン・エンド・ジョンソンのように、だれかにさせられる前に行動した。」',
        refs: ['M. Friedman (1970), The Social Responsibility of Business Is to Increase Its Profits, New York Times Magazine, 13 September', 'R. E. Freeman (1984), Strategic Management: A Stakeholder Approach', 'Business Roundtable (2019), Statement on the Purpose of a Corporation'] },
      ...RD(src('A. Carnegie, "Wealth" (1889), reprinted as "The Gospel of Wealth", the first essay in The Gospel of Wealth and Other Timely Essays (1901)', 'A・カーネギー「富」（1889年）、『富の福音とそのほかの時を得た評論』（1901年）の最初の評論「富の福音」として再録（英語）', 'https://archive.org/details/gospelofwealthot00carn', 39,
          'Which three ways of using surplus wealth does Carnegie compare, and which does he choose? Find the sentence about dying rich. How is his idea of responsibility different from Friedman’s and from the stakeholder view?',
          'カーネギーは、あまった富の使い方を三つくらべる。それは何で、どれをえらぶ？ 金持ちのまま死ぬことについての文をさがす。彼の責任の考えは、フリードマンやステークホルダーの見方とどうちがう？'),
        src('Business Roundtable, "Business Roundtable Redefines the Purpose of a Corporation to Promote ‘An Economy That Serves All Americans’" (press release with the Statement on the Purpose of a Corporation, 19 August 2019)', 'ビジネス・ラウンドテーブル「会社の目的を定義しなおし、『すべての米国人に役立つ経済』をめざす」（2019年8月19日の発表と「会社の目的についての声明」。英語）', 'https://www.businessroundtable.org/business-roundtable-redefines-the-purpose-of-a-corporation-to-promote-an-economy-that-serves-all-americans', 6,
          'List the five commitments. Which stakeholder comes last, and why might that matter? What evidence would a critic ask for to believe that anything changed?',
          '五つの約束を書き出す。最後に来るステークホルダーはだれ？ それはなぜ大事かもしれない？ 何かが変わったと信じるには、批判する人はどんな証拠をもとめる？'),
        src('US Code of Federal Regulations, 21 CFR 211.132 "Tamper-evident packaging requirements for over-the-counter (OTC) human drug products"', '米国連邦規則集 21 CFR 211.132「店で売る人の薬の改ざんがわかる包装の決まり」（英語）', 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-211/subpart-G/section-211.132', 8,
          'What must a tamper-evident package do, and what must its label say? How did a crime against one company in 1982 become a rule for every company?',
          '改ざんがわかる包装は何をしなければならない？ ラベルには何を書く？ 1982年の一つの会社への犯罪は、どうやってすべての会社の決まりになった？'),
        tb('be', '3.1', 'Adopting a Stakeholder Orientation', '3-1-adopting-a-stakeholder-orientation', 16,
          'Who are a company’s main stakeholders? Draw a stakeholder map for a company you know.',
          '会社のおもなステークホルダーはだれ？ 知っている会社のステークホルダーの図をかく。'),
        tb('be', '3.4', 'Corporate Social Responsibility (CSR)', '3-4-corporate-social-responsibility-csr', 14,
          'What arguments for and against corporate social responsibility does the section give? Where would Friedman stand?',
          'この節は、会社の社会的責任に賛成・反対のどんな議論をあげる？ フリードマンはどこに立つ？'),
        tb('pm', '5.6', 'Corporate Social Responsibility (CSR)', '5-6-corporate-social-responsibility-csr', 12,
          'Which decisions in the Tylenol case fit the shareholder view, and which fit the stakeholder view? Could one decision fit both?',
          'タイレノールの例のどの決定が株主の見方に、どれがステークホルダーの見方に合う？ 一つの決定が両方に合うことはある？'),
        tb('ib', '2.4', 'Responsibilities to Stakeholders', '2-4-responsibilities-to-stakeholders', 13,
          'Name the responsibilities a company has to employees, customers, investors and society. Which one did Johnson & Johnson put first in 1982?',
          '会社が社員・客・投資家・社会にもつ責任をあげる。1982年のジョンソン・エンド・ジョンソンは、どれを第一にした？'),
        qp('be', 3, 'aq', 'Answer the assessment questions on stakeholders and corporate social responsibility.',
          'ステークホルダーと会社の社会的責任についての確認の問いに答える。')),
      px: [['What did Friedman argue in 1970?', 'The social responsibility of business is to increase its profits within the rules of the game: open and free competition without deception or fraud.', 'Profit within the rules.'],
        ['Who are the stakeholders in the stakeholder view?', 'Customers, employees, suppliers, communities, the environment and shareholders.', 'Everyone affected.'],
        ['What did Johnson & Johnson do in 1982?', 'It warned the public, recalled about 31 million bottles nationwide at a cost of about 100 million dollars and introduced tamper-resistant packaging.', 'Warn, recall, redesign.'],
        ['What did the 2019 Business Roundtable statement change?', 'Signed by 181 chief executives, it replaced statements that since 1997 had put shareholders first with a commitment to all stakeholders.', 'Beyond shareholders.'],
        ['How did Carnegie see the duty of the rich?', 'As "trustees" of surplus wealth who should give it away for the community’s good during their lives: "the man who dies thus rich dies disgraced".', 'Trustee.'],
        ['Write a short paragraph: can serving stakeholders also serve shareholders? Use the Tylenol case.', 'Example: "Often, over time. The recall cost about 100 million dollars and market share fell, but trust brought customers back within about a year. Still, not every responsible act pays, so sometimes a company must choose."', 'In the long run, not always.']],
      pxj: [['フリードマンは1970年に何を主張した？', '会社の社会的責任は、決まりの中で利益をふやすこと：うそや不正のない、開かれた自由な競争の中で。', '決まりの中の利益。'],
        ['ステークホルダーの見方でのステークホルダーはだれ？', '客・社員・仕入れ先・地域・環境・株主。', '影響を受けるみんな。'],
        ['1982年、ジョンソン・エンド・ジョンソンは何をした？', '人々に知らせ、全国で約3100万本を約1億ドルかけて回収し、改ざんしにくい包装を取り入れた。', '知らせる・回収・つくりなおす。'],
        ['2019年のビジネス・ラウンドテーブルの声明は何を変えた？', '181人の最高経営責任者が署名し、1997年から株主を第一にしてきた声明を、すべてのステークホルダーへの約束に変えた。', '株主の先へ。'],
        ['カーネギーは金持ちの義務をどう見た？', 'あまった富の「あずかり手」で、生きているうちに社会のために手放すべき：「そのように金持ちのまま死ぬ人は、はじをさらして死ぬ」。', 'あずかり手。'],
        ['短い段落で書く：ステークホルダーに役立つことは、株主にも役立つ？ タイレノールの例を使う。', '例：「長い目で見ると、多くの場合そう。回収には約1億ドルかかりシェアも下がったが、信頼のおかげで約1年で客がもどった。それでも、責任ある行動がいつも得になるとはかぎらないので、会社はえらばなければならないこともある。」', '長い目では。いつもではない。']]
    },
    las250u14: {
      w: ['A 2020 survey by Nikkei BP Consulting counted about 33,000 Japanese companies more than 100 years old, about 40 percent of all such companies found in its worldwide data.',
        'Kongō Gumi was founded in 578 by carpenters brought from the Korean kingdom of Baekje to build Shitennō-ji temple in Osaka. It operated for more than 1,400 years, until financial trouble led it to become part of another company in 2006.',
        null,
        'Nintendo began in Kyoto in 1889 making hanafuda playing cards, then Western playing cards, and much later toys and video games. Its products changed many times, but it stayed in the business of play.',
        'Adopting a capable adult, often a son-in-law, into the family lets a business pass to a skilled leader while keeping the family name and its continuity.'],
      wj: ['日経BPコンサルティングの2020年の調査は、創業100年をこえる日本の会社を約3万3000社と数えた。調査のデータの中の世界のそうした会社の約40%にあたる。',
        '金剛組は578年、大阪の四天王寺を建てるために朝鮮半島の百済からまねかれた大工たちがつくった。経営の難しさから2006年にほかの会社の一部になるまで、1400年以上続いた。',
        null,
        '任天堂は1889年に京都で花札をつくりはじめ、次にトランプ、ずっとあとにおもちゃとテレビゲームをつくった。製品は何度も変わったが、遊びの商売からははなれなかった。',
        '能力のある大人（多くはむすめの夫）を家に養子としてむかえると、家の名前と続くことを守りながら、腕のある人に事業をわたせる。'],
      r: {
        2: ['A family-run tofu shop founded in 1920 sees fewer customers buying fresh tofu. Which plan best fits the habits of long-lived firms?', 'Keep its tofu-making skill and use it for new products such as tofu desserts, growing step by step without heavy debt',
          ['Borrow heavily to open 50 shops at once', 'Stop making tofu and open a phone shop', 'Change nothing and wait for the old customers to return'],
          'Long-lived firms protect a core skill but change their products as times change, keep strong finances and avoid growing too fast with too much debt.']
      },
      rj: {
        2: ['1920年創業の家族経営のとうふ屋で、できたてのとうふを買う客がへっている。長く続く会社の習慣にいちばん合う計画は？', 'とうふづくりの腕を守り、それをとうふのデザートのような新しい製品に使い、大きな借金をせずに一歩ずつ大きくする',
          ['大きな借金をして、一度に50店を開く', 'とうふづくりをやめて、携帯電話の店を開く', '何も変えず、昔の客がもどるのを待つ'],
          '長く続く会社は、中心の腕を守りながら時代に合わせて製品を変え、お金の面を強くたもち、借金をかかえて速く大きくなりすぎるのをさける。']
      },
      x: [['According to Nintendo’s own company history, what did Fusajiro Yamauchi begin making in Kyoto in 1889, and what was the company’s name in 1951?', 'Hanafuda playing cards; in 1951 the company became Nintendo Playing Card Co., Ltd.',
          ['Video games; the company was called Nintendo Games in 1951', 'Construction materials; it was called Yamauchi Builders', 'Railway tickets; it was called Kyoto Transport'],
          'The history shows a core kept for more than a century, games and play, while the products changed: hanafuda, Western playing cards from 1902, and much later toys and video games.'],
        ['In Innan Sasaki’s 2019 article on shinise firms in Kyoto, what "dark side" did the interviews reveal?', 'At least half of the 17 firms spoke of hardships: pressure not to innovate, and personal sacrifices to keep the family and the business going',
          ['The firms were all losing money', 'The firms had no ties to their communities', 'The owners wanted to sell to foreign buyers'],
          'One vice president said that in a shinise "the firm is the same as the family" and that "we need to sacrifice our own will and our own feelings". Long life has costs as well as benefits.'],
        ['A student writes: "Old companies last because they never change." Which reply best uses this unit’s sources?', 'Not quite: Nintendo changed its products many times while keeping a core, and shinise owners describe weighing new opportunities against tradition, sometimes at a personal cost',
          ['Yes: Nintendo has made the same product since 1889', 'Yes: every shinise refuses every new opportunity', 'No: old companies change everything, including their core skill'],
          'The sources show a balance: keep the core and change the rest. The president of Unsoudou said he does not reject business opportunities, but asks whether they help create "a business that can live for a long time".']],
      xj: [['任天堂自身の会社の沿革によると、1889年に山内房治郎は京都で何をつくりはじめた？ 1951年の会社の名前は？', '花札。1951年に「任天堂骨牌株式会社」になった',
          ['テレビゲーム。1951年は「任天堂ゲームズ」', '建築の材料。「山内建設」', '鉄道の切符。「京都交通」'],
          '沿革からは、遊びという中心を100年以上守りながら、製品が変わってきたことがわかる：花札、1902年からのトランプ、ずっとあとのおもちゃとテレビゲーム。'],
        ['京都の老舗についての佐々木インナンの2019年の記事で、聞き取りからどんな「暗い面」がわかった？', '17社のうち少なくとも半分が苦しさを話した：新しいことをしないようにという圧力と、家と事業を続けるための個人の犠牲',
          ['どの会社も赤字だった', 'どの会社も地域とのつながりがなかった', '持ち主は外国の買い手に売りたがっていた'],
          'ある副社長は、老舗では「会社は家族と同じ」で、「自分の意思や気持ちをぎせいにしなければならない」と話した。長く続くことには、よい点とともに代わりにはらうものもある。'],
        ['ある学生が「古い会社が続くのは、決して変わらないから」と書いた。この講の資料をいちばんよく使った返事は？', 'そうとも言えない：任天堂は中心を守りながら製品を何度も変えたし、老舗の持ち主は、新しい機会と伝統をはかりにかけると話している。ときには個人の犠牲もはらって',
          ['そのとおり：任天堂は1889年から同じ製品をつくっている', 'そのとおり：どの老舗も新しい機会を全部ことわる', 'ちがう：古い会社は中心の腕もふくめて全部変える'],
          '資料が示すのはつり合い：中心を守り、ほかを変える。芸艸堂の社長は、商売の機会はことわらないが、それが「長く生きられる事業」をつくるのに役立つかを考えると言った。']],
      f: { tm: 'Example: "The core of my career: helping people understand numbers. Around it, I am willing to change the tools and the place. Today I make spreadsheets at a logistics company; next I may learn data visualization, or teach statistics at a learning center. If a job asked me to stop explaining numbers to people, it would be outside my core."',
        tmj: '例：「わたしの仕事の中心：人が数字をわかるのを助けること。そのまわりの道具と場所は変えてもいい。今は物流の会社で表計算をつくっている。次はデータの見える化を学ぶか、学習センターで統計を教えるかもしれない。人に数字を説明するのをやめてくれと言う仕事なら、それは中心の外。」',
        refs: ['I. Sasaki, D. Ravasi, E. Micelotta (2019), Family Firms as Institutions: Cultural Reproduction and Status Maintenance among Multi-Centenary Shinise in Kyoto, Organization Studies 40(6)', 'V. Mehrotra, R. Morck, J. Shim, Y. Wiwattanakantang (2013), Adoptive Expectations: Rising Sons in Japanese Family Firms, Journal of Financial Economics 108(3)', 'A. de Geus (1997), The Living Company'] },
      ...RD(src('Nintendo Co., Ltd., "Company History" (corporate information page)', '任天堂「会社の沿革」（会社情報のページ。英語）', 'https://www.nintendo.co.jp/corporate/en/history/index.html', 5,
          'Mark each year when Nintendo’s main product changed. What stayed the same through all the changes?',
          '任天堂の主な製品が変わった年に印をつける。どの変化をとおしても変わらなかったものは何？'),
        src('I. Sasaki, "How to Build a Business That Lasts More Than 200 Years – Lessons from Japan’s Shinise Companies", The Conversation (6 June 2019)', 'I・佐々木「200年以上続く事業のつくり方：日本の老舗から学ぶ」ザ・カンバセーション（2019年6月6日。英語）', 'https://theconversation.com/how-to-build-a-business-that-lasts-more-than-200-years-lessons-from-japans-shinise-companies-116839', 7,
          'Copy the Unsoudou president’s words about opportunities and the Shioyoshiken vice president’s words about the family. What are the benefits and the costs of long life for these firms?',
          '芸艸堂の社長の機会についての言葉と、塩芳軒の副社長の家族についての言葉を書きうつす。これらの会社にとって、長く続くことのよい点とはらうものは何？'),
        tb('pm', '11.6', 'Talent Development and Succession Planning', '11-6-talent-development-and-succession-planning', 16,
          'What is succession planning? In what way is adopting a capable adult into the family a form of succession planning?',
          'あとつぎの計画とは？ 能力のある大人を家に養子としてむかえることは、どういう意味であとつぎの計画と言える？'),
        tb('pm', '11.5', 'Building an Organization for the Future', '11-5-building-an-organization-for-the-future', 9,
          'Which practices help an organization stay strong for the future? Which of them do shinise already follow?',
          '組織がこれからも強くあるのに役立つやり方はどれ？ そのうち老舗がすでにしているのはどれ？'),
        tb('ib', '4.7', 'Trends in Business Ownership', '4-7-trends-in-business-ownership', 10,
          'Which trends in ownership does the section describe? Which of them make a long company life easier, and which harder?',
          'この節は、持ち主のあり方のどんな流れをあげる？ どれが会社が長く続くのを楽にし、どれが難しくする？'),
        tb('pm', '10.2', 'Organizational Change', '10-2-organizational-change', 12,
          'Why do organizations resist change? Which kinds of change could a shinise make without losing its core?',
          '組織はなぜ変化にさからう？ 老舗が中心を失わずにできる変化はどれ？'),
        tb('pm', '10.3', 'Managing Change', '10-3-managing-change', 43,
          'Describe one model of managing change in the section. Use it to plan a change for an old family business you imagine.',
          'この節の変化の管理の型を一つ説明する。それを使って、自分で考えた古い家族の会社の変化を計画する。'),
        qp('pm', 10, 'cr', 'Answer the review questions on organizational structure and change.',
          '組織の形と変化についての章末の問いに答える。')),
      px: [['About how many Japanese firms over 100 years old did the 2020 survey count?', 'About 33,000, around 40 percent of such firms in its worldwide data.', '33,000.'],
        ['When, and by whom, was Kongō Gumi founded?', 'In 578, by carpenters from the Korean kingdom of Baekje, to build Shitennō-ji temple in Osaka.', '578, Baekje.'],
        ['Name three habits of long-lived firms.', 'Protecting a core skill while changing products; keeping strong finances and avoiding fast, debt-heavy growth; valuing trust with customers and communities; passing leadership on carefully.', 'Core, money, trust, succession.'],
        ['How did Nintendo’s products change?', 'From hanafuda (1889) to Western playing cards (1902), and much later to toys and video games, while it stayed in the business of play.', 'Cards to games.'],
        ['What costs of long life did Sasaki’s interviews find?', 'Pressure not to innovate, and personal sacrifice to keep the family and the business going.', 'The dark side.'],
        ['Write a short paragraph: what can a person learn from shinise for a career?', 'Example: "Find a core skill worth keeping for decades, avoid risky debts, keep the trust of the people you work with, and change your tools and jobs as times change. But notice the cost: do not keep a role only because others expect it of you."', 'Core and change.']],
      pxj: [['2020年の調査は、100年をこえる日本の会社を約何社と数えた？', '約3万3000社。調査の世界のデータの約40%。', '3万3000社。'],
        ['金剛組は、いつ、だれがつくった？', '578年、大阪の四天王寺を建てるため、朝鮮半島の百済から来た大工たちがつくった。', '578年・百済。'],
        ['長く続く会社の習慣を三つあげる。', '製品を変えながら中心の腕を守る。お金の面を強くし、借金にたよって速く大きくなるのをさける。客や地域との信頼を大切にする。あとつぎにていねいにわたす。', '中心・お金・信頼・あとつぎ。'],
        ['任天堂の製品はどう変わった？', '花札（1889年）からトランプ（1902年）へ、ずっとあとにおもちゃとテレビゲームへ。遊びの商売にはいつづけた。', 'カードからゲームへ。'],
        ['佐々木の聞き取りは、長く続くことのどんな代わりのものを見つけた？', '新しいことをしないようにという圧力と、家と事業を続けるための個人の犠牲。', '暗い面。'],
        ['短い段落で書く：仕事について、老舗から人は何を学べる？', '例：「何十年も守る価値のある中心の腕を見つけ、危ない借金をさけ、いっしょに働く人の信頼を守り、時代に合わせて道具と仕事を変える。でも代わりにはらうものにも気をつける：ほかの人に期待されるからというだけで役目を続けない。」', '中心と変化。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las250', '2027-04', {
  "las250u4": {
    3: ["Why is Kodak’s story a classic case of the innovator’s dilemma?","It built an early digital camera but stayed with profitable film",["It never heard about digital cameras until it was far too late","It sold its film too cheaply for years and could no longer pay its many workers","It moved all its factories abroad and lost its famous quality"],"Kodak made one of the first digital cameras, but film earned so much that it did not lead the shift; years later it filed for bankruptcy."]
  }
}, {
  "las250u4": {
    3: ["コダックの話が、イノベーションのジレンマの代表例とされるのはなぜ？","早くデジタルカメラを作ったのに、もうかるフィルムにとどまったから",["手おくれになるまで、デジタルカメラのことを知らなかったから","フィルムを安く売りすぎて、働く人に給料を払えなくなったから","フィルムを何年も安く売りすぎて、たくさんの働く人に給料を払えなくなったから"],"コダックは早くデジタルカメラを作ったが、フィルムのもうけが大きく、変化を先に進めなかった。のちに破産を申請した。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las250', '2027-04', {
  "las250u1": { q: {
    0: "Managers enjoy giving orders, so they build companies to have more people working directly under their command",
    1: "Freelancers are always better designers than employees, because people who work alone care more about their own name and always try harder on each job they get",
    2: "The first paper money printed in Europe for trade",
    3: "The tax that a company pays on its profits at the end of every business year"
  }, x: {
    0: "Why governments tax the profits of firms at all, when the profits could instead be given to the workers who made them, and why some taxes are very large",
    1: "They are not allowed to pay dividends, so shareholders lose interest in the company and stop checking its accounts",
    2: "Neither of them wrote about companies at all: Smith wrote only about pins and markets, and Coase wrote only about radio and lighthouses, so any sentence linking the two of them to the firm would be misleading to visitors"
  } },
  "las250u2": { q: {
    1: "More people apply for each job, but just as many quit as before, and the work is done no better than it was, so the extra pay is simply a cost",
    2: "Workers were paid in company coins that could be spent only at Ford’s own stores",
    4: "It stopped making cars and moved into building tractors only"
  }, x: {
    0: "As a wage set by the government for all car makers in Michigan, which Ford said he had to follow even though he did not agree with the new law at all",
    1: "About 14,000 in both years, because the company kept exactly the same number of workers and nobody ever left the factory"
  } },
  "las250u3": { q: {
    0: "They are exactly the same thing: being more efficient than rivals is itself the whole of a company’s strategy",
    1: "Because no other planes existed that were small enough for its short routes",
    4: "Do every activity a little faster by sleeping less, so that she can keep the drama club, the job, the language exchange and the book club all at once without giving up any of them"
  }, x: {
    1: "A mountain, because it never moves and stands firm against every attack, as tactics should hold one strong position and wait for the enemy to come and break against it"
  } },
  "las250u4": { q: {
    0: "Kodak had no engineers who understood electronics, so it could not build a digital camera",
    1: "Professional users will never change their software, because they have spent years learning it, so the cheap new program will stay a toy for students forever",
    2: "Companies cannot hire enough engineers, so they cannot build the new technology in time",
    4: "They ban new technology inside the company so that old products are always protected"
  }, x: {
    0: "Built into a phone with a touch screen, taking colour photos of several megapixels that could be sent by email",
    1: "To sell film to customers at a lower price than any other shop"
  } },
  "las250u5": { q: {
    0: "Punish the bakers whose cakes burn, and give a bonus to the bakers whose cakes pass the final inspection at the end of the day",
    1: "To take longer breaks whenever they felt tired during the shift",
    2: "Opened its first factory there and held a large party for all of its employees and their families",
    4: "To burn all phones at once and then close the factory in Frankfurt for good"
  }, x: {
    0: "Accuracy fell, but the company saved money, because fewer women did the same work for lower wages and for longer hours each day than before",
    1: "\"Create constancy of purpose\", by keeping the same goals for the company for many years at a time without change"
  } },
  "las250u6": { q: {
    0: "They were careless and made more mistakes than the other teams did",
    1: "A rule that every worker must wear a safety helmet at all times in the building",
    3: "The hospital no longer has any errors that matter, because the warnings have made every nurse much more careful at work",
    4: "By lowering all standards so that nobody can ever fail and nobody feels any pressure at all at work"
  }, x: {
    1: "Managers had to prove that the engineers were wrong, using the clear images of the foam damage that the engineers had already taken during the flight and sent up to them"
  } },
  "las250u7": { q: {
    0: "Rules about cleaning the office and washing hands, which keep the workplace healthy",
    1: "A bigger office, a nicer company car and a higher salary every single year",
    2: "Even more pay and a bigger office for everyone",
    3: "Ask teachers which students seem motivated in class, and then count how many of those students got high grades at the end of the school year, comparing them with the rest of the class",
    4: "Dissatisfaction rises, because workers want even more pay"
  }, x: {
    0: "She hated the work and wanted only higher pay, and she told him that she counted every minute until the end of the day and that the work was the same boring thing all the time",
    1: "It fell to almost zero, the lowest level ever recorded since the survey first began"
  } },
  "las250u8": { q: {
    0: "IBM only hired people of one nationality, so the answers came out the same in every country it worked in",
    1: "The distance between the offices of managers and workers in a building",
    3: "How much people earn and how much of it they save for their own families each year",
    4: "Blame national culture and change nothing, since the habits of juniors cannot be changed by any amount of training"
  }, x: {
    0: "He never spoke at all during the approach, so the report said that no earlier response could have been expected from him or from any other crew member, and that nothing could have saved the plane",
    1: "It said the other crew members were asleep during the approach, so they could not have noticed anything at all, and that the captain alone was flying the plane that night without any help from anyone"
  } },
  "las250u9": { q: {
    0: "Customers had asked for a new name and a new can design, and the company simply listened to them",
    1: "New Coke was sold only in Japan, so American customers could not buy it at all in their own shops",
    3: "They thanked the company and bought more of the new drink than they had bought before"
  }, x: {
    0: "One week, from 23 April to 30 April 1985; nobody called the hotline at all during that time, so the company did not need to change its plans for the summer",
    1: "Repetition never has any effect on memory, so an advertisement should be shown only once to save the money that every extra showing costs the company"
  } },
  "las250u10": { q: {
    0: "The store will pay too early, before the goods are even ready to be delivered to its shops"
  }, x: {
    0: "An old family name that customers know, without which nobody will trust a merchant",
    1: "Never keep any savings, because money in the bank loses value every year; spend all of your income each year and simply borrow from friends when needed"
  } },
  "las250u11": { q: {
    1: "Ask friends whether they like the idea, and stop there if most of them say yes, then rent a shop and buy all of the tools before the first customer arrives",
    2: "It sold the company first and then let the buyer decide what to build"
  }, x: {
    0: "That the demo video was much too long and boring, and that nobody would ever watch more than the first minute of it before closing the page",
    1: "A program that removes old software automatically from a laptop, which the founders sold alongside Stripe to their very first business customers"
  } },
  "las250u12": { q: {
    0: "A sudden rise in the sales of whips in one region of a country after a popular film",
    1: "Run more price promotions on bread, so that the shops order larger amounts from the supplier",
    2: "It never changes its designs, so it can make very large batches a full year in advance",
    3: "Babies use diapers very unevenly from one week to the next, so demand jumps"
  }, x: {
    0: "Demand for equipment falls, because firms with growing sales need fewer machines to keep up with the orders, and they can keep their old machines running for longer",
    1: "Playing video games during work hours, which slows down the ordering staff in every company and causes long delays across the whole supply chain, from the shop to the factory"
  } },
  "las250u13": { q: {
    0: "Managers should ignore laws whenever breaking them would bring in more money for the owners",
    1: "Only competitors matter, so a company should watch its rivals and nothing else in the market",
    2: "Blame the customers for not checking the jars before using them, and keep the product on the shelves to avoid any cost",
    3: "A law against product recalls by any company in the United States",
    4: "It never recovered, and the brand was later sold off"
  }, x: {
    0: "Wealth has no duties at all: a rich man should keep his whole fortune for his own family and leave all of it to his children when he dies, as his father did before him",
    1: "A package that can be recycled after use, made of paper or glass instead of plastic, so that it does less harm to the environment and costs less to throw away"
  } },
  "las250u14": { q: {
    1: "It made playing cards and then became a famous video game company in Kyoto",
    2: "Stop making tofu and open a phone shop, since tofu sales are falling and phones sell well in every town, so the family can start again with a new business",
    3: "It stopped making games and went back to selling rice and noodles only"
  }, x: {
    1: "The firms were all losing money, and most of them said they planned to close within the next few years, because none of their children wanted to take over the family business",
    2: "Yes: every shinise refuses every new opportunity, and Nintendo is an exception only because it is not a real shinise at all, so the student’s claim fits all of this unit’s sources"
  } }
}, {
  "las250u1": { q: {
    0: "市場では値段をつけることができないので、会社の中で上の人が値段を決め、すべての仕事を命令で組み立てるしかないから",
    1: "フリーのデザイナーはいつも社員よりうまい。ひとりで働く人は自分の名前を大事にするので、どの仕事にもずっと力を入れ、質の高い作品を出すから",
    3: "仕事に使う原料の値段と、それを工場で加工するための機械の費用"
  }, x: {
    0: "なぜお金のない国があるのか、そしてなぜ国によって会社にかける税がこんなに大きくちがうのか、という疑問。そこから税の研究を始めた",
    1: "株主が仕事をしすぎて、取締役のかわりに毎日の決定をしてしまい、会社がまとまらなくなるから",
    2: "二人とも会社について書いていない。スミスは市場とピンの工場のことだけを書き、コースはラジオの電波と灯台のことだけを書いたので、二人を会社のことで結ぶ一文はどれも、博物館に来た人をまどわせてしまう"
  } },
  "las250u2": { q: {
    0: "政府がその年に法律で命じ、すべての工場に同じ日給を求めたから",
    1: "応募はふえたが、やめる人の数は前と同じで、仕事の質も変わらず、上乗せの給料はただ費用がふえただけになった"
  }, x: {
    0: "政府がすべての車の会社に決めた給料で、フォードは賛成していなかったが、法律なのでしたがったと説明している",
    1: "どちらの年も約1万4000人。会社は同じ人数を保ち、やめる人がほとんどいなかったので、ふやす必要もなかった"
  } },
  "las250u3": { q: {
    0: "まったく同じもので、ライバルより効率がよいことが、そのまま戦略のすべてになる",
    1: "乗客が頼んだから。同じ機体のほうが安心できると多くの人が言った",
    2: "特許で守られていて、ほかの航空会社はそのしくみを法律で使えなかったから",
    3: "客がそう求めたからで、静かに休みたい人が多かったため",
    4: "すべての道を残すために、毎月目標を変え、演劇部もアルバイトも言語交換も読書会も少しずつ続けて、やめるものは何も決めないでおく"
  }, x: {
    1: "山：決して動かず、どんな攻撃にもたえる。戦い方も、強い場所を1つだけ守りつづけ、敵がそこへ来てくだけるのを、ただじっと待つべきだから"
  } },
  "las250u4": { q: {
    0: "デジタルカメラは国の法律で禁じられていて、コダックは売ることができなかった",
    1: "プロは決してソフトを変えない。長い年月をかけて使い方を覚えたので、安い新しいソフトはずっと学生のおもちゃのままで、大手の会社は何も心配しなくてよい",
    2: "会社が技術者を十分にやとえないので、新しい技術を作るのが間に合わないこと"
  }, x: {
    0: "タッチ画面の電話に組みこまれていて、何メガピクセルものカラーの写真をとり、メールで送れた"
  } },
  "las250u5": { q: {
    2: "最初の工場を開き、社員とその家族のために、町で大きなお祝いの会を開いた",
    4: "すべての電話を燃やし、フランクフルトの工場を閉じること"
  }, x: {
    0: "仕事が単純すぎて、何も変わらなかった。人数も正確さも給料も1日の時間も、しくみを変える前とほとんど同じままで、テイラーは失敗だったと書いた",
    1: "「仕事の中で訓練する」：働きながら、上の人が毎日そばについてやり方を教える"
  } },
  "las250u6": { q: {
    0: "不注意で、ほかのチームより本当に多くのまちがいをしていたから",
    3: "病院には、もう大事なまちがいがない。警告のおかげで、看護師がみなずっと注意深くなり、まちがいそのものが半分になったから",
    4: "基準をすべて下げて、だれも失敗しないようにし、注意もしないこと"
  }, x: {
    0: "段階ごとにくわしくなり、上の人ほど細かいデータまでよく知るようになる",
    1: "決定は自動だったので、だれも何も証明しなくてよかった。コンピューターがすべてを決め、管理者も技術者もそれをただ見ているだけだった"
  } },
  "las250u7": { q: {
    0: "職場の色と、机の上をきれいにしておく決まり",
    1: "きびしい監督と、決まりを守らせるための罰と罰金",
    2: "さらに給料を上げ、オフィスをもっと広くすること",
    3: "学校を1〜10で1回だけ評価してもらい、その平均点を学年ごとにくらべて、いちばん点の高い学年と低い学年を調べ、その差を表にまとめる"
  }, x: {
    0: "ほかの仕事のしかたを思い出せなくなったと言い、毎日の仕事はただつらいだけで、何の楽しみも変化もないと話した。早くやめたいと言った",
    1: "約50%に上がり、調査が始まってからもっとも高くなった。ほとんどどの国でも上がった"
  } },
  "las250u8": { q: {
    0: "みんなが同じ答えだったので、国ごとのちがいがまったくないことを、はっきり示せたから",
    1: "会社の管理職の数と、ふつうの社員の数とのあいだの割合のこと",
    3: "どれだけかせぐか、そしてそれを家族や親せきとどのように分けるか",
    4: "国の文化のせいにして、何も変えない。若い人の習慣は訓練ではまったく変わらないので、すべて上の医師の判断にまかせる"
  }, x: {
    0: "進入のあいだ、一度も話さなかった。だから、もっと早い対応は、だれにも期待できず、何をしても助からなかったと報告は言った",
    1: "ほかの乗員はねむっていたと言った。だから何も気づくことができず、その夜は機長がひとりで飛行機を飛ばしていて、だれも助けることができなかったと、はっきり説明した"
  } },
  "las250u9": { q: {
    0: "砂糖が高くなりすぎたので、甘さを大きくへらした新しい処方にするしかなかったから",
    3: "会社に感謝の手紙を送り、新しい味を前よりずっと多く買うようになった"
  }, x: {
    0: "1週間（1985年4月23日〜30日）。そのあいだ、だれも電話しなかったので、会社は計画を変えなかった",
    1: "くり返しは記憶に何の効果もないので、広告は1回だけ見せて、2回目からのお金を節約したほうがよいと言った"
  } },
  "las250u10": { q: {
    0: "店が早く払いすぎて、会社の預金がふえすぎ、税が高くなってしまうこと",
    1: "損益計算書（売上と費用の表）",
    2: "会社が閉まる日と、そのときに手元に残っているお金の額"
  }, x: {
    0: "外国の仲間。それがなければ遠い国との商売はまったくできないから",
    1: "貯金は決してしない。お金は毎年すべて使いきり、足りないときは友だちや銀行から借りればよい、という決まり"
  } },
  "las250u11": { q: {
    1: "客と話す前に、店を借りて道具を全部そろえ、ちらしを大学じゅうにくばって、たくさんの客が来るのを店でゆっくりと待ちつづける",
    2: "先に会社を売って、買った人に何をつくるか決めてもらった",
    4: "何も教えてくれないので、時間のむだになること"
  }, x: {
    0: "説明の動画が長すぎて、たいくつなので、最初の1分よりあとはだれも見ないだろう。もっと短くして、明るい音楽を入れたほうがよい、と言った",
    1: "古いソフトをノートパソコンから自動で消すプログラムで、創業者がストライプといっしょに、最初の客たちに安い値段で売ったもの"
  } },
  "las250u12": { q: {
    0: "冬に工場が閉まり、品物がしばらくのあいだ店に届かなくなること",
    2: "1年前にだけ服を計画し、そのあとは一度も変えずに、同じ服を大量につくって売る",
    3: "週末に店が何も売らないので、月曜日にまとめて多めに注文しておくから",
    4: "在庫を数えなくなり、倉庫をすべて閉めること"
  }, x: {
    0: "設備の需要はへる。売上がふえる会社は、少ない機械で注文に間に合わせられ、古い機械も長く使いつづけられるから",
    1: "仕事の時間にゲームをすること。注文の係の仕事が遅くなり、店から工場まで、供給網のすべてに長い遅れが出て、品物がどこでも足りなくなってしまう"
  } },
  "las250u13": { q: {
    0: "管理職は、もうかるなら法律を無視すべきだということ",
    1: "株主だけが大事で、ほかの人のことは考えなくてよい",
    3: "配当をやめて、すべての利益を社員だけに分ける計画"
  }, x: {
    0: "富には何の義務もない：金持ちは財産を自分の家族のためにすべて守り、死ぬときに子どもに全部残せばよい。社会に手放す必要はまったくない",
    1: "使ったあとリサイクルできる、紙やガラスでできた包装で、プラスチックをまったく使わないもの"
  } },
  "las250u14": { q: {
    1: "1990年に創業し、すぐに大きくなった新しい建設会社",
    2: "何も変えず、昔の客がもどるのを待つ。伝統を守ることがいちばん大事なので、新しい製品や売り方には、どんなものでも手を出さない"
  }, x: {
    1: "どの会社も赤字で、ほとんどがこの数年のうちに店を閉めるつもりだと話した。子どもがだれも店を継ぎたがらないからだという",
    2: "そのとおり：どの老舗も新しい機会を全部ことわる。任天堂は本当の老舗ではないので例外にすぎず、学生の言うことは、この講の資料のすべてにそのまま合っていると言える"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las250', '2027-04', {
  "las250u1": {"now":["A company hires its own designers instead of buying designs from outside each time.","Coase said firms exist when organizing inside costs less than using the market. Make-or-buy choices still follow this logic."],"nowj":["会社が、毎回外から買うかわりに自社でデザイナーを雇う。","コースは、内部でまとめるほうが市場を使うより安いとき会社が生まれると言った。作るか買うかの選択は今も、この理屈に従う。"]},
  "las250u2": {"now":["A company raises pay to reduce staff turnover.","Ford doubled wages to cut costly quitting and improve effort. Paying above market can still save money."],"nowj":["会社が、離職を減らすため給料を上げる。","フォードは、高くつく離職を減らし働きをよくするため給料を2倍にした。市場以上に払うことは今も、お金の節約になりうる。"]},
  "las250u3": {"now":["A small café focuses on one excellent product instead of a long menu.","Porter said strategy means choosing what not to do. Clear trade-offs still create advantage."],"nowj":["小さなカフェが、長いメニューでなく1つの最高の商品に集中する。","ポーターは、戦略とはやらないことを選ぶことだと言った。はっきりした取捨選択は今も、強みを生む。"]},
  "las250u4": {"now":["A company ignores a new technology because it threatens its main product.","Kodak invented the digital camera but protected its film business and fell. Disruption still punishes firms that cling to the past."],"nowj":["会社が、主力商品をおびやかす新技術を無視する。","コダックはデジタルカメラを発明したが、フィルムの事業を守って倒れた。破壊的変化は今も、過去にしがみつく会社をこらしめる。"]},
  "las250u5": {"now":["A company publicly destroys faulty products to show quality matters.","Deming's quality ideas helped Japan, and Samsung burned faulty phones to reset its culture. Quality still builds lasting trust."],"nowj":["会社が、品質が大事だと示すため欠陥品を公に処分する。","デミングの品質の考えは日本を助け、サムスンは欠陥のある電話を燃やして文化を立て直した。品質は今も、長く続く信頼を作る。"]},
  "las250u6": {"now":["A team leader thanks a junior member for pointing out an error.","Edmondson found psychologically safe teams report more mistakes and learn faster. Safety to speak up still improves results."],"nowj":["チームのリーダーが、まちがいを指摘した若手にお礼を言う。","エドモンドソンは、心理的に安全なチームほどミスを報告し、速く学ぶと見つけた。発言できる安心は今も、成果をよくする。"]},
  "las250u7": {"now":["A company raises salaries but employees still feel unmotivated.","Herzberg found pay removes dissatisfaction, but growth and recognition motivate. Meaningful work still drives effort."],"nowj":["会社が給料を上げても、社員はやる気が出ない。","ハーズバーグは、給料は不満を消すが、成長と承認がやる気を生むと見つけた。意味のある仕事は今も、努力を動かす。"]},
  "las250u8": {"now":["An international team struggles because members expect different levels of hierarchy.","Hofstede found national cultures differ in power distance and individualism. These differences still shape global workplaces."],"nowj":["国際チームが、メンバーの上下関係の期待がちがうため苦労する。","ホフステードは、国の文化が権力格差や個人主義でちがうと見つけた。こうしたちがいは今も、国際的な職場を形づくる。"]},
  "las250u9": {"now":["A brand changes its classic product and loyal customers protest.","New Coke won taste tests but ignored emotional attachment. Customers still buy meaning, not only taste."],"nowj":["ブランドが定番商品を変え、ファンが抗議する。","ニューコークは味テストで勝ったが、思い入れを無視した。客は今も、味だけでなく意味を買う。"]},
  "las250u10": {"now":["A growing startup runs out of cash even though sales are rising.","A firm can be profitable but fail if cash runs out. Cash flow still decides survival."],"nowj":["売上が伸びているのに、成長中のスタートアップが現金不足になる。","会社は黒字でも、現金が尽きればつぶれる。資金繰りは今も、生き残りを決める。"]},
  "las250u11": {"now":["A founder posts a demo video to test interest before building the product.","Dropbox tested demand with a video first. Lean testing still saves time and money."],"nowj":["創業者が、製品を作る前に需要を確かめるためデモ動画を投稿する。","ドロップボックスは、先に動画で需要を確かめた。小さく試すことは今も、時間とお金を節約する。"]},
  "las250u12": {"now":["Stores over-order during a shortage, and suppliers face wild swings.","The bullwhip effect amplifies small changes up the supply chain. Sharing data still smooths orders."],"nowj":["品不足のときに店が多めに注文し、仕入れ先が大きなゆれに直面する。","ブルウィップ効果は、小さな変化を供給網の上流で大きくする。データを共有することは今も、注文をならす。"]},
  "las250u13": {"now":["A company recalls a product quickly even though it is costly.","Johnson & Johnson's Tylenol recall protected trust despite losses. Responsibility to customers still pays off long term."],"nowj":["会社が、費用がかかっても製品をすばやく回収する。","ジョンソン・エンド・ジョンソンのタイレノール回収は、損失があっても信頼を守った。客への責任は今も、長い目で実を結ぶ。"]},
  "las250u14": {"now":["A family business plans who will run it in the next generation.","Very old Japanese firms survived by caring about continuity over growth. Long-term thinking still helps companies last."],"nowj":["家族経営の会社が、次の世代の後継ぎを計画する。","とても古い日本の会社は、成長より続くことを大事にして生き残った。長い目の考え方は今も、会社を長続きさせる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las250', '2027-04', {
  "las250u1": {"0":["A small shop hires its own cleaner instead of finding and bargaining with a new one every day. According to Coase, why do companies exist?","Using the market has transaction costs, so organizing some work inside is cheaper",["Governments require every person to join a company","Markets cannot set any prices","Managers enjoy giving orders, so they build companies to have more people working directly under their command"],"Coase argued that using the market has costs: finding the right person, discovering prices, negotiating, writing contracts and checking the work. Inside a firm a manager can direct work without a new bargain each time, so when these costs are high, the firm is cheaper."],"3":["A firm hires a freelance designer for one project. Which is an example of a transaction cost?","Finding the right person, negotiating a price and checking the work",["The price of raw materials","The tax that a company pays on its profits at the end of every business year","The rent of the office"],"Transaction costs are the costs of using the market itself: searching, bargaining, writing and enforcing contracts. Raw materials, taxes and rent are costs of production, which a firm pays whether it buys outside or makes inside."],"4":["An investor buys a few shares, and the company later collapses with huge debts. What did limited liability mean for investors?","They could lose only what they put in",["They could never lose money","They had to manage the company","They paid no taxes"],"With limited liability, a shareholder can lose the money invested but not a house or other savings. That made it much safer for strangers to put money into risky businesses they did not run themselves."]},
  "las250u2": {"0":["A factory loses most of its workers every year and must keep training new ones. Why did Ford raise pay to five dollars a day in 1914?","Mainly to cut very high turnover and its training costs",["Because the government ordered it","Because cars had become more expensive","Because workers had stopped coming to apply"],"In 1913 workers quit so often that Ford had to hire several workers a year for each job. Every new worker had to be found and trained, and new workers made more mistakes. Higher pay cut these costs."]},
  "las250u3": {"1":["A new low-cost airline is choosing which planes to buy. Why did Southwest fly only Boeing 737s?","So pilots, mechanics and parts were interchangeable, cutting costs",["Because no other planes existed that were small enough for its short routes","Because passengers asked for it","To fly longer international routes"],"With one type of plane, any pilot can fly any plane, mechanics train for one model, and fewer kinds of spare parts are needed. This simplicity cuts costs and speeds up turnarounds."],"2":["A rival airline copies only Southwest's cheap tickets, and fails. Why was Southwest's system hard to copy?","Each choice supported the others, so copying one piece was not enough",["It was protected by a patent","Rivals were not allowed to sell cheap tickets","It had the largest airports"],"The choices fit together: one plane type, short direct routes, no meals, no assigned seats and fast turnarounds each support low cost. A rival copying only cheap fares would still carry the costs of its hub system, so its costs would not fall."]}
}, {
  "las250u1": {"0":["小さな店が、毎日新しい清掃の人をさがして値段を交渉する代わりに、自分で清掃の人をやとう。コースによると、会社があるのはなぜ？","市場を使うには取引費用がかかるので、一部の仕事は中で組み立てるほうが安いから",["政府が全員に会社に入るよう求めるから","市場では値段をつけることができないので、会社の中で上の人が値段を決め、すべての仕事を命令で組み立てるしかないから","管理職は命令するのが好きだから"],"コースの考えでは、市場を使うにはお金や手間がかかる。ふさわしい人をさがし、値段を調べ、交渉し、契約を書き、仕事を確かめる。会社の中なら、毎回取り引きしなおさなくても管理者が仕事を指示できるので、この費用が高いときは会社のほうが安い。"],"3":["会社が1つの仕事のために、フリーのデザイナーにたのむ。取引費用の例はどれ？","ふさわしい人をさがし、値段を交渉し、仕事を確かめること",["仕事に使う原料の値段と、それを工場で加工するための機械の費用","利益にかかる税金","事務所の家賃"],"取引費用は、市場そのものを使うための費用：さがす・交渉する・契約を書いて守らせる。原料・税金・家賃は生産の費用で、外から買っても中でつくっても払う。"],"4":["投資家が少し株を買い、その後会社が大きな借金をかかえてつぶれる。有限責任は投資家にとって何を意味した？","出したお金以上は失わない",["決してお金を失わない","会社を経営しなければならない","税金をはらわない"],"有限責任なら、株主は出したお金は失っても、家やほかの貯金までは失わない。だから、自分で経営しない危ない事業にも、知らない人どうしがずっと安心してお金を出せるようになった。"]},
  "las250u2": {"0":["工場が毎年ほとんどの働き手を失い、新しい人を育て続けなければならない。フォードが1914年に日給を5ドルに上げたのはなぜ？","おもに、とても高い離職と、その訓練の費用をへらすため",["政府がその年に法律で命じ、すべての工場に同じ日給を求めたから","車が高くなったから","応募する人が来なくなったから"],"1913年には人がやめすぎて、フォードは一つの仕事に1年で何人もやとう必要があった。新しい人は毎回さがして研修しなければならず、新人はまちがいも多かった。高い給料は、この費用をへらした。"]},
  "las250u3": {"1":["新しい格安航空会社が、どの飛行機を買うか選んでいる。サウスウエストがボーイング737だけを飛ばしたのはなぜ？","パイロット・整備士・部品を入れかえられ、コストが下がるから",["ほかの飛行機がなかったから","乗客が頼んだから。同じ機体のほうが安心できると多くの人が言った","長い国際線を飛ぶため"],"機種が一つなら、どのパイロットもどの機体でも飛べ、整備士は一つの型だけ習えばよく、予備の部品の種類も少ない。この単純さが費用を下げ、折り返しを速くする。"],"2":["ライバルの航空会社がサウスウエストの安い運賃だけをまね、失敗する。サウスウエストのしくみがまねしにくかったのはなぜ？","それぞれの選択がほかを支えていて、1つだけまねしても足りなかったから",["特許で守られていて、ほかの航空会社はそのしくみを法律で使えなかったから","ライバルは安い切符を売れなかったから","いちばん大きな空港をもっていたから"],"選んだことがかみ合っていた：一つの機種、短い直行便、食事なし、座席指定なし、速い折り返しが、どれも低い費用をささえる。安い運賃だけをまねたライバルは、ハブのしくみの費用をかかえたままなので、費用は下がらない。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las250', '2027-04', {"las250u3":{"0":["Two airlines both adopt the same online check-in and cost-cutting methods. A third serves no meals, flies only one type of plane and only short routes. Following the idea of strategy in this lecture, which one has a real strategy?","The third, because it chose a different set of activities with trade-offs that is hard to copy",["The first two, because doing the same things more cheaply and efficiently than rivals is the whole of strategy","None of them, because strategy means being best at everything","All three equally"],"Michael Porter (1996) separates operational effectiveness, which rivals copy quickly, from strategy: a unique set of activities that requires deciding what not to do."]},"las250u4":{"x":{"0":["In 1975, an engineer at Kodak built the first digital camera. It was the size of a toaster and made black-and-white images of 0.01 megapixels. Why might Kodak's managers then reasonably see it as no threat?","It was far worse than film for ordinary customers, as new technologies often are at first",["Because it already took better pictures than film, so customers would never want to change anything","Because digital images could never improve","Because the camera was illegal to sell"],"Kodak's own timeline describes the toaster-sized prototype. Christensen calls this the pattern of disruption: a new technology starts weak, improves fast, and the leader's good reasons to ignore it become its trap."]}},"las250u6":{"x":{"0":["An engineer has a detailed worry about possible foam damage to a spacecraft. In a meeting it becomes one bullet point on a slide, and in the report to the director it becomes half a line. What risk does this show?","As information moves up an organization it gets shortened, and weak signals can disappear",["That engineers write too much, so cutting their reports down always makes the organization's decisions better","That directors read every detail","That slides add new data at each step"],"The Columbia Accident Investigation Board (2003) wrote that \"the higher information is transmitted in a hierarchy, the more it gets 'rolled-up,' abbreviated, and simplified\". Teams need people who feel safe raising a concern directly."]}},"las250u7":{"4":["A company raises pay and improves office conditions, but the work stays dull and nobody's effort is recognized. Following Herzberg's two-factor idea, what is the most likely result?","Fewer complaints, but little more enthusiasm",["Everyone becomes highly motivated and starts to work harder, because pay is the strongest motivator of all","Complaints rise","Pay stops mattering"],"Pay and conditions are hygiene factors: fixing them moves people from unhappy to \"not unhappy\". Enthusiasm needs motivators such as recognition, growth and meaningful work."],"x":{"1":["A global survey found that 23 percent of employees were engaged at work in 2022 and 20 percent in 2025. In a company of 1,000 workers that matched these rates, about how many fewer would be engaged?","About 30",["About 3","About 300, because the rate fell by 3 and that has to be multiplied by 100 workers","About 200"],"23 percent of 1,000 is 230; 20 percent is 200. Gallup's State of the Global Workplace 2026 reported this fall, the lowest since 2020. Engagement surveys try to measure Herzberg's motivators."]}},"las250u14":{"0":["A survey counted about 33,000 Japanese companies older than 100 years, about 40 percent of all such companies in its worldwide data. Roughly how many century-old companies are in the data in all?","About 80,000",["About 13,000, because 40 percent of 33,000 is the total for the rest of the world","About 33,000","About 1 million"],"33,000 ÷ 0.4 ≈ 82,500. The 2020 survey was by Nikkei BP Consulting. Japan alone holds about two fifths of the world's very old firms."],"x":{"0":["A Kyoto company began making hanafuda cards in 1889, added Western playing cards in 1902, and much later made toys and then video games. What does its history suggest about companies that last a century?","They keep a core, here play, while the products change",["They succeed by never changing their products, making exactly the same thing in the same way for a hundred years","They change their core every decade","They last because of luck alone"],"This is Nintendo's own company history; in 1951 it was named Nintendo Playing Card Co. Long-lived firms tend to keep their purpose and finances steady while adapting what they sell."]}}}, {"las250u3":{"0":["二つの航空会社が、同じネットのチェックインと費用を下げる方法を入れた。三つめは機内食を出さず、一種類の飛行機だけで短い路線だけを飛ぶ。この講の戦略の考えで、本当に戦略があるのはどれ？","三つめ。トレードオフのある、まねしにくいちがう活動の組み合わせを選んだから",["はじめの二つ。ライバルより同じことを安く効率よくすることが、戦略のすべてだから","どれでもない。戦略とは何でもいちばんになること","三つとも同じ"],"マイケル・ポーター（1996年）は、ライバルがすぐまねる「業務の効果」と、何をしないかを決める独自の活動の組み合わせである戦略を分ける。"]},"las250u4":{"x":{"0":["1975年、コダックの技術者が最初のデジタルカメラをつくった。トースターほどの大きさで、0.01メガピクセルの白黒の画像だった。当時のコダックの管理職が、これをこわくないと考えたのはなぜ、もっともだった？","ふつうの客にとってフィルムよりずっと悪かったから。新しい技術ははじめはよくそうだ",["もうフィルムよりずっとよい写真がとれたので、満足した客はもう何も変えたくないだろうと思ったから","デジタルの画像は決してよくならないから","そのカメラは売ることが法律で禁止されていたから"],"コダック自身の年表に、トースター大の試作品がある。クリステンセンの言う破壊的な変化の形：新しい技術は弱く始まり、速くよくなり、リーダーが無視するもっともな理由がわなになる。"]}},"las250u6":{"x":{"0":["ある技術者は、宇宙船の断熱材の損傷の可能性について、くわしい心配をもっている。会議ではスライドの1行の箇条書きになり、責任者への報告では半行になる。これはどんな危険を示す？","情報は組織の上へ行くほど短くされ、弱いサインが消えることがある",["技術者は書きすぎるので、報告を短くすれば、組織の決定はいつもよくなる","責任者はすべての細かい点を読む","スライドは段階ごとに新しいデータを足す"],"コロンビア号事故調査委員会（2003年）は「情報は上に伝わるほど『まとめられ』、短く単純にされる」と書いた。チームには、心配を直接言っても安全だと感じる人が要る。"]}},"las250u7":{"4":["ある会社が給料を上げ、職場の環境をよくしたが、仕事はたいくつなままで、だれの努力もみとめられない。ハーズバーグの二要因の考えで、いちばんありそうな結果は？","不満はへるが、やる気はあまりふえない",["給料はいちばん強い動機なので、全員がとてもやる気になり、もっと働くようになる","不満がふえる","給料が関係なくなる"],"給料と環境は衛生要因：直すと「不満」から「不満でない」に動く。熱意には、みとめられること・成長・意味のある仕事という動機づけ要因が要る。"],"x":{"1":["世界の調査で、仕事に熱心な社員は2022年に23％、2025年に20％だった。1000人の会社がこの割合と同じなら、熱心な社員はおよそ何人へった？","約30人",["約3人","3ポイント下がったので、100人をかけて約300人","約200人"],"1000人の23％は230人、20％は200人。ギャラップの『世界の職場の状態』2026年版が、2020年以来いちばん低いこの下がり方を伝えた。エンゲージメントの調査は、ハーズバーグの動機づけ要因をはかろうとしている。"]}},"las250u14":{"0":["ある調査は、創業100年をこえる日本の会社を約3万3000社と数えた。調査の世界のデータの中のそうした会社の約40％にあたる。データ全体で、100年をこえる会社はおよそ何社？","約8万社",["3万3000の40％が世界のほかの国の数なので、約1万3000社","約3万3000社","約100万社"],"3万3000 ÷ 0.4 ≈ 8万2500。2020年の日経BPコンサルティングの調査。日本だけで、世界のとても古い会社の約5分の2をもつ。"],"x":{"0":["京都のある会社は1889年に花札をつくりはじめ、1902年にトランプを足し、ずっとあとにおもちゃ、そしてテレビゲームをつくった。この歴史は、100年続く会社について何を示す？","中心（ここでは遊び）は守りながら、製品は変えていく",["製品を決して変えず、100年間まったく同じものを同じやり方でつくり続けることで成功する","10年ごとに中心を変える","運だけで続く"],"これは任天堂自身の沿革で、1951年には「任天堂骨牌株式会社」だった。長く続く会社は、目的とお金の土台を保ちながら、売るものを変えていくことが多い。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las250', '2027-04', {
  "las250u2": {"3":["In 1913 so many workers quit Ford's factory that it had to hire several times as many people as it had jobs. Why is this costly even if wages stay the same?","New people must be found and trained, and make more mistakes",["New people must be paid more than the workers who stayed","Workers who quit are still paid until the end of the year","A factory must buy a new machine for each person it hires"],"Turnover was about 370 percent: Ford wrote that it had to hire about 53,000 people a year to keep a force of 14,000. Costs that do not appear in the wage can still be large."]}
}, {
  "las250u2": {"3":["1913年、フォードの工場では人が次々にやめ、仕事の数の何倍もの人をやとわなければならなかった。給料が同じままでも、これが高くつくのはなぜ？","新しい人をさがして育てる費用がかかり、まちがいも多いから",["新しい人には、残った人より高い給料を払う必要があるから","やめた人にも、その年の終わりまで給料を払い続けるから","1人やとうたびに、新しい機械を1台買う必要があるから"],"離職率は約370%。フォードは、1万4000人の働き手を保つのに、1年に約5万3000人をやとう必要があったと書いている。給料の額に出ない費用も、大きくなることがある。"]}
});
