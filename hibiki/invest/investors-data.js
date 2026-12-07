// 投資家の声のデータ（AI用。人は investors.html と investor.html?id=… で見る）
// 更新：数字・出典は手で直す。updated を変える。
// 重み（0.0〜10.0、10点満点・小数第1位まで）＝ 4つの平均（2026-12-07 から。前は①②③の3つ）：
//   ①確かめられる（v 0〜2 → 0・5・10）、②当たった記録（0〜10、下の record から計算）、
//   ③お金をかけている（k 0〜2 → 0・5・10）、④話して得をしない（c 0〜2 → 0・5・10：0＝その話で商品・手数料・購読・自分の会社がもうかる／1＝宣伝・評判になる／2＝売る物がない）。有名さは入れない。
// 当たった記録＝ 10 ×（使えるものの平均：calls の当たり率、fund.score［上回る=1・同じくらい=0.5・下回る=0］）を小数第1位で四捨五入。
//   calls の当たり率＝（当たり＋1）÷（数えた件数＋2）［✓=1・△=0.5・✗=0、「未定」は数えない］。少ない記録は運でも当たるので、5に寄せる（ベイズの考え方）。
//   own: true ＝自分の持ち株を自分で宣伝した予想。お金と発言で自分でも値を動かせるので、✓でも0.5。
//   perma: true ＝何年もほぼ同じ向きしか言わない人。止まった時計も1日2回合うので、✓でも0.5。
//   selfPicked: true ＝本人が選んだ記録だけ。外れが抜けている可能性があるので、当たり率は0.5まで。
// 根拠は window.TRUST_STUDIES（研究のまとめ）。
// stance: up 攻め / mid 中間 / down 守り。src は [表示名, URL]。
window.INV_UPDATED = "2026-12-07";
window.INVESTORS = [
  { id: "burry", name: "マイケル・バーリ", who: "サイオン（いまの売買は本人のブログで公表）", stance: "down", v: 1, k: 2, c: 0,
    vWhy: "ブログでの公表（届け出なし）", kWhy: "実際に売り・買いしている", cWhy: "有料のブログ（購読 約34万人、年479ドル）。話すほど購読が増える",
    one: "アップル・コストコなど大型株10社を売り",
    now: "11/30、ブログで、アップル・コストコ・JPモルガン・コカ・コーラ・GEエアロスペース・モルガン・スタンレーなど10社のショートを公表。理由は「安全な会社でも高すぎる」（アップルは利益の約42倍、コストコ約56倍）。その前の11月末に、ナスダック100と半導体の下げに賭けたもの（プット）は手じまい。",
    nowSrc: [["Proactive Investors 12/1", "https://www.proactiveinvestors.com/companies/news/1102758/michael-burry-bets-against-apple-coca-cola-jpmorgan-and-costco-1102758.html"], ["24/7 Wall St. 11/28", "https://247wallst.com/investing/2026/11/28/the-big-long-michael-burry-closes-nasdaq-100-short-says-his-portfolio-is-now-almost-entirely-long/"]],
    fund: { what: "サイオン・キャピタル（手数料のあと）", period: "2000/11〜2008/6", ret: "+489%（合計）", bench: "S&P500 約+2〜3%", score: 1,
      src: [["Wikipedia（Scion）", "https://en.wikipedia.org/wiki/Scion_Asset_Management"]] },
    calls: [
      { date: "2005〜2007", kind: "売買", call: "米国の住宅ローンの崩れに賭ける（CDS）", res: "✓", out: "2008年の金融危機で大きくもうける（本人 約1億ドル、出資者 約7億ドル）", src: [["Wikipedia", "https://en.wikipedia.org/wiki/Michael_Burry"]] },
      { date: "2023/1", kind: "発言", call: "「売れ」とSNSに書く", res: "✗", out: "3月に「売れと言ったのはまちがいだった」と取り消す", src: [["ETF.com", "https://www.etf.com/sections/etf-basics/michael-burry-vs-spy-and-qqq-who-wins"]] },
      { date: "2023/8", kind: "売買", call: "S&P500 とナスダック100 の下げに大きく賭ける（プット）", res: "✗", out: "そこから S&P500 は約 +66%（2026年8月まで）", src: [["24/7 Wall St. 2026/8", "https://247wallst.com/investing/2026/08/06/is-michael-burry-wrong-about-everything/"]] },
      { date: "2025〜2026", kind: "売買", call: "エヌビディアの下げに賭ける（プット、2027年2月まで）", res: "未定", out: "11月にエヌビディア約 −25%。まだ終わっていない", src: [["Crypto Briefing", "https://cryptobriefing.com/michael-burry-sells-half-nvidia-short/"]] }
    ] },
  { id: "druckenmiller", name: "スタンレー・ドラッケンミラー", who: "デュケーヌ（いまは自分のお金だけ）", stance: "down", v: 2, k: 2, c: 2,
    vWhy: "公式の届け出（13F）", kWhy: "実際のお金", cWhy: "自分のお金だけ。売る物がない",
    one: "TSMC を94%売り、金の会社を買う",
    now: "9月末の届け出：TSMC −94%、アルファベット・AMDは全部売り、金の採掘会社（ニューモント・バリックなど）を新しく、シーゲイト +180%。銘柄数 95→65、総額 52→45億ドル。",
    nowSrc: [["BBAE 11/19", "https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/"]],
    fund: { what: "デュケーヌ・キャピタル", period: "1986〜2010", ret: "年 約+30%、損の年なし", bench: "S&P500 は年 約10%（目安）", score: 1,
      src: [["AOL 2010", "https://www.aol.com/2010/08/18/hedge-fund-legend-stanley-druckenmiller-closing-up-shop/"], ["MoneyWeek", "https://moneyweek.com/441992/the-worlds-greatest-investors-stanley-druckenmiller"]] },
    calls: [
      { date: "1992", kind: "売買", call: "ソロスのファンドで、英ポンドの下げに賭ける", res: "✓", out: "英国が為替のしくみから抜け、約15億ドルもうける", src: [["MoneyWeek", "https://moneyweek.com/441992/the-worlds-greatest-investors-stanley-druckenmiller"]] },
      { date: "2000", kind: "売買", call: "IT株に大きく賭ける", res: "✗", out: "IT株で大きく損をし、同じ年にソロスのもとを去る", src: [["MoneyWeek", "https://moneyweek.com/441992/the-worlds-greatest-investors-stanley-druckenmiller"]] },
      { date: "2022/9", kind: "発言", call: "「2023年に景気後退（ハードランディング）がなければ驚く」", res: "✗", out: "2023年の米国は景気後退にならず、S&P500 は上がった", src: [["CNBC 2022/9/28", "https://www.cnbc.com/2022/09/28/stanley-druckenmiller-sees-hard-landing-in-2023-with-a-possible-deeper-recession-than-many-expect.html"]] }
    ] },
  { id: "dalio", name: "レイ・ダリオ", who: "ブリッジウォーター創業者（運用からは引退）", stance: "down", v: 1, k: 1, c: 1,
    vWhy: "インタビューの発言", kWhy: "発言だけ（ファンドの売買は別の人）", cWhy: "本・講演（ファンドの運用からは引退）",
    one: "「AIはバブル」。金を10〜15%",
    now: "10月：「AIは典型的なバブル。はじける時が近づいている」。引き金は国の借金と金利の上がり。8月には「債券は少なめ、金を10〜15%」。ブリッジウォーター（9月末）はS&P500のETF −36%、アルファベット・アマゾン・マイクロソフトを半分以上へらした。",
    nowSrc: [["Yahoo Finance（10月）", "https://finance.yahoo.com/technology/ai/articles/ray-dalio-says-ai-bubble-003016920.html"], ["BBAE 11/19", "https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/"]],
    fund: { what: "ピュア・アルファ（ヘッジファンド）", period: "1991〜2022", ret: "年 約+11.4%", bench: "S&P500 も年 約10%（目安）", score: 0.5,
      src: [["Bloomberg 2022/7", "https://www.bloomberg.com/news/articles/2022-07-05/bridgewater-flagship-fund-gains-32-through-first-half-of-2022"]] },
    calls: [
      { date: "2020/1", kind: "発言", call: "「現金はゴミ（cash is trash）」、株などへ", res: "✗", out: "2〜3月にコロナで暴落。主力ファンドは2020年に約 −18.6%", src: [["Bloomberg 2020/11", "https://www.bloomberg.com/news/articles/2020-11-06/bridgewater-loss-stuck-at-18-6-in-main-fund-after-model-tweaks"]] },
      { date: "2022", kind: "売買", call: "インフレと金利の上がりに賭ける", res: "✓", out: "株も債券も下がった年に、主力ファンドは上半期 +32%", src: [["Bloomberg 2022/7", "https://www.bloomberg.com/news/articles/2022-07-05/bridgewater-flagship-fund-gains-32-through-first-half-of-2022"]] },
      { date: "2026/10", kind: "発言", call: "「AIバブルははじける時が近い」", res: "未定", out: "これから", src: [["Yahoo Finance", "https://finance.yahoo.com/technology/ai/articles/ray-dalio-says-ai-bubble-003016920.html"]] }
    ] },
  { id: "grantham", name: "ジェレミー・グランサム", who: "GMO 共同創業者", stance: "down", v: 1, k: 1, c: 1,
    vWhy: "論文で公表", kWhy: "ファンドの方針（本人の売買は見えない）", cWhy: "GMO は客のお金を預かる。意見がファンドの宣伝にもなる",
    perma: true, permaWhy: "2000年ごろから、ほぼいつも「米国株は高すぎ」（本人も「永遠の弱気」と呼ばれる）",
    one: "米国株は高すぎ。日本などを買う",
    now: "1月の論文で「バブルの中のバブル」。6月には米国の外（日本・カナダ・オーストラリア）をすすめる。ただし「天井のサイン（投機株の崩れなど）はまだ出ていない」とも。",
    nowSrc: [["GMO 1/28", "https://www.gmo.com/americas/research-library/valuing-ai-extreme-bubble-new-golden-era-or-both/"], ["Quartz 6月", "https://qz.com/jeremy-grantham-ai-stock-market-valuation-peak-062626"]],
    fund: { what: "GMO の株のファンド", period: "5年（〜2026）", ret: "9本のうち、世界株の指数に勝ったのは1本", bench: "MSCI世界株", score: 0,
      src: [["InvestmentNews 2026", "https://www.investmentnews.com/?p=216441"]] },
    calls: [
      { date: "2000", kind: "発言", call: "ITバブルがはじける", res: "✓", out: "ナスダックは2000〜2002年に約 −80%", src: [["Irish Times", "https://www.irishtimes.com/business/money-talk-grantham-s-track-record-1.710156"]] },
      { date: "2006〜2007", kind: "発言", call: "米国の住宅は「典型的なバブル」", res: "✓", out: "2008年に住宅と金融が崩れる", src: [["Fortune 2026/4", "https://fortune.com/2026/04/12/jeremy-grantham-making-of-a-permabear-interview/"]] },
      { date: "2021〜2022/1", kind: "発言", call: "「超バブル」。株は約45%下がる", res: "✗", out: "2022年は −19% で止まり、その後 S&P500 は約2倍に", src: [["CNBC 2022/1/20", "https://www.cnbc.com/2022/01/20/jeremy-grantham-says-the-end-of-bubble-extravaganza-is-coming-calls-for-stocks-to-drop-45percent.html"]] }
    ] },
  { id: "chanos", name: "ジム・チャノス", who: "キニコス（ヘッジファンドは2023年に閉じた）", stance: "down", v: 1, k: 2, c: 1,
    vWhy: "ポッドキャストの発言", kWhy: "実際に売っている（本人談）", cWhy: "ファンドを閉じた後は助言の仕事。意見が宣伝にもなる",
    one: "テスラ・スペースXなどを売り",
    now: "7月：約40社をショート（テスラ・スペースX、AI用データセンターを貸す会社など）。株価指数は持ったまま。「1997年より1999年に近い」。AIの設備は何年かに分けて費用にするので、いまの利益は大きく見えすぎていると見る。",
    nowSrc: [["Benzinga 7/31", "https://www.webull.com/news/15322411233076224"]],
    fund: { what: "キニコス（売り専門）", period: "2018〜2023", ret: "預かり資産 20億→4億ドル、2023年に閉じる", bench: "—", score: 0,
      src: [["Wikipedia", "https://en.wikipedia.org/wiki/Jim_Chanos"], ["Fortune 2023/11", "https://fortune.com/2023/11/17/short-seller-jim-chanos-enron-hedge-fund-closing/"]] },
    calls: [
      { date: "2000〜2001", kind: "売買", call: "エンロンを売り", res: "✓", out: "2001年にエンロン破綻", src: [["MoneyWeek", "https://moneyweek.com/495688/jim-chanos-the-short-seller-who-called-enron"]] },
      { date: "2009〜", kind: "売買", call: "中国の借金頼みの成長を売り", res: "△", out: "早すぎて3年ほど損。のちに不動産危機で当たる", src: [["Business Insider 2015", "https://www.businessinsider.in/after-three-years-of-losing-money-jim-chanos-is-back/articleshow/49001758.cms"]] },
      { date: "2010年代〜", kind: "売買", call: "テスラを売り", res: "✗", out: "テスラは大きく上がり、本人も「痛かった」と認める", src: [["Wikipedia", "https://en.wikipedia.org/wiki/Jim_Chanos"]] }
    ] },
  { id: "berkshire", name: "バークシャー", who: "グレッグ・エイベル（2026年からCEO。前はバフェット）", stance: "mid", v: 2, k: 2, c: 2,
    vWhy: "公式の届け出（13F）", kWhy: "実際のお金", cWhy: "客に売る物がない（株主への手紙だけ）",
    one: "現金が多い。住宅・航空を買い、銀行を売る",
    now: "9月末の届け出（11/16）：レナー（住宅）約2倍、デルタ航空 +12%、ベンディング・スプーンズを新しく。バンク・オブ・アメリカ −6%、キャピタル・ワン −62%、ベリサイン −34%。現金と短期国債 約3,520億ドル、自社株を96億ドル買い戻し。アップル・コカ・コーラは持ったまま。",
    nowSrc: [["Hedge Fund Alpha 11/20", "https://hedgefundalpha.com/news/q3-2026-13f-berkshire-hathaway/"], ["BBAE 11/19", "https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/"], ["ロイター 11/9", "https://www.thestar.com.my/business/business-news/2026/11/09/berkshire-hathaway-steps-up-stock-buybacks"]],
    fund: { what: "バークシャーの株（1株の値段）", period: "1965〜2025", ret: "年 +19.7%", bench: "S&P500（配当こみ）年 +10.5%", score: 1,
      src: [["Morningstar（2025年の手紙）", "https://www.morningstar.com/stocks/berkshire-hathaway-greg-abel-goes-conservative-with-his-debut-annual-letter-shareholders"]] },
    calls: [
      { date: "2008/10", kind: "発言", call: "バフェット「アメリカ株を買う。わたしは買っている」", res: "✓", out: "底は5か月後（2009/3）。その後、長く大きく上がった", src: [["New York Times 2008/10/16", "https://www.nytimes.com/2008/10/17/opinion/17buffett.html"]] }
    ],
    note: "長い成績はほとんどバフェットのもの。エイベルの記録はまだ1年。" },
  { id: "renaissance", name: "ルネサンス", who: "数学で売買するファンド", stance: "mid", v: 2, k: 2, c: 2,
    vWhy: "公式の届け出（13F）", kWhy: "実際のお金", cWhy: "ほとんど話さない。届け出だけ",
    one: "エヌビディアを売り、マイクロンを買う",
    now: "9月末の届け出：エヌビディア・メタをほぼ全部売り、マイクロン約7倍（いちばん多い）、AMD約2倍、スペースXを新しく。人の意見でなくデータで動くファンド。",
    nowSrc: [["BBAE 11/19", "https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/"]],
    fund: { what: "外部向けファンド RIEF（届け出に出るのはおもにこれ）", period: "2008〜2024", ret: "年によって大きく勝ち負け（2008 −16%、2011 指数より +32ポイント、2013 指数の約半分）", bench: "S&P500", score: 0.5,
      src: [["Institutional Investor", "https://www.institutionalinvestor.com/article/2bsugeigosv3bg1yyvzls/premium/renaissance-returns-to-form-with-rief-fund"]] },
    calls: [],
    note: "社員だけのメダリオン・ファンドは年30%以上と言われるが、外の人は入れず、届け出の中身とは別もの。" },
  { id: "marks", name: "ハワード・マークス", who: "オークツリー共同創業者", stance: "mid", v: 1, k: 0, c: 1,
    vWhy: "メモで公表", kWhy: "売買の話ではない", cWhy: "メモはオークツリーの宣伝にもなる（客のお金を集める）",
    one: "AIは無視できないが、勝ち組は当てにくい",
    now: "11月のメモ「素人がAIを考える」：AIは大きな変化なので持たないのはよくない。でも、だれが勝つかを上から当てるのはとても難しい。",
    nowSrc: [["Brookfield（11月のメモ）", "https://www.brookfield.com/ja/node/3730"]],
    fund: null,
    selfPicked: true,
    calls: [
      { date: "2000/1", kind: "発言", call: "メモ「bubble.com」：IT株はバブル", res: "✓", out: "2000〜2002年に S&P500 −46%、ナスダック −80%", src: [["Oaktree 2000/1/2", "https://www.oaktreecapital.com/docs/default-source/memos/2000-01-02-bubble.pdf"]] },
      { date: "2004〜2007/7", kind: "発言", call: "お金の貸し方がゆるすぎると何度も警告", res: "✓", out: "2007年の高値から2009年6月までに S&P500 −53%", src: [["Fortune 2023/7", "https://fortune.com/2023/07/11/billionaire-investor-howard-marks-5-market-calls-3-investing-lessons/"]] },
      { date: "2008/9", kind: "売買", call: "金融危機のさなかに買いはじめる", res: "✓", out: "底から S&P500 は約6倍に", src: [["Fortune 2023/7", "https://fortune.com/2023/07/11/billionaire-investor-howard-marks-5-market-calls-3-investing-lessons/"]] },
      { date: "2012", kind: "発言", call: "みんな悲観しすぎ（買い時）", res: "✓", out: "2012〜2021年に S&P500 は年 +16.5%", src: [["Fortune 2023/7", "https://fortune.com/2023/07/11/billionaire-investor-howard-marks-5-market-calls-3-investing-lessons/"]] },
      { date: "2020/3", kind: "売買", call: "コロナの暴落で買う", res: "✓", out: "底から S&P500 は +90% 以上", src: [["Fortune 2023/7", "https://fortune.com/2023/07/11/billionaire-investor-howard-marks-5-market-calls-3-investing-lessons/"]] }
    ],
    note: "2000年以外は、本人がメモで選んだ「当たった5つ」から。外れは入っていない可能性があるので、当たり率は半分まで（0.5）に数える。" },
  { id: "tepper", name: "デビッド・テッパー", who: "アパルーサ", stance: "up", v: 2, k: 2, c: 2,
    vWhy: "公式の届け出（13F）", kWhy: "実際のお金", cWhy: "2019年から、ほぼ自分のお金",
    one: "マイクロン・エヌビディアを買い増し",
    now: "9月末の届け出：マイクロン（いちばん多い、約18%）、エヌビディア +31%、スペースX 約17倍、オラクル・アプライド・マテリアルズを新しく。ブロードコム・AMD・クアルコム・アップルは全部売り。",
    nowSrc: [["BBAE 11/19", "https://www.bbae.com/blog/13f-highlights-where-top-investors-moved-in-q3-2026/"]],
    fund: { what: "アパルーサの主力ファンド", period: "1993〜2015", ret: "年 約+25%", bench: "S&P500 年 約9.5%", score: 1,
      src: [["CNBC 2016", "https://www.cnbc.com/2016/08/05/3-ways-to-invest-like-hedgie-legend-david-tepper.html"]] },
    calls: [
      { date: "2009", kind: "売買", call: "金融危機の底で、銀行の株と債券を買う（ファンドの約3割）", res: "✓", out: "数か月で最大 +330% の株も。出資者に約10億ドルの利益", src: [["MoneyWeek", "https://moneyweek.com/468619/the-worlds-greatest-investors-david-tepper"]] }
    ] },
  { id: "wood", name: "キャシー・ウッド", who: "ARK", stance: "up", v: 2, k: 2, c: 0,
    vWhy: "毎日の売買を公表", kWhy: "実際のお金", cWhy: "ETF の手数料は、お金が入るほど増える。テレビ・SNSでよく話す",
    perma: true, permaWhy: "2014年から、いつも「新しい技術は大きく上がる」",
    one: "下げたAI株・暗号資産株を買う",
    now: "11月：コアウィーブ（約 −45% の後）、エヌビディアを再び、コインベース・サークルなど暗号資産の会社を買う。パランティア・BYD を少し売り。",
    nowSrc: [["The Block 11/17", "https://theblock.co/news/business/2026-11-17-ark-invest-buys-crypto-stocks-sells-nvidia-442080"]],
    fund: { what: "ARKK（ETF）", period: "2014/10〜2026/4", ret: "年 +13.8%（途中で大きく上下）", bench: "S&P500 年 +13.6%", score: 0.5,
      src: [["Motley Fool 2026/4", "https://www.fool.com/investing/2026/04/09/meet-cathie-wood-ark-innovation-etf-crushed-sp-500/"]] },
    calls: [
      { date: "2018/2", kind: "発言", own: true, call: "テスラは5年で4,000ドル（いまの分割前）", res: "✓", out: "2021年1月に到達（予想より2年早い）。その後は大きく下げた", src: [["CNBC 2018/2/7", "https://www.cnbc.com/amp/2018/02/07/ark-chief-catherine-wood-sees-tesla-stock-going-to-4000.html"], ["Business Insider 2021/1", "https://www.businessinsider.in/stock-market/news/arks-cathie-wood-made-a-monster-call-in-2018-that-tesla-stock-would-hit-4000-her-prediction-just-came-true-2-years-early-/articleshow/80178879.cms"]] }
    ] },
  { id: "trump", name: "ドナルド・トランプ", who: "米国の大統領（2025〜）", stance: "up", v: 2, k: 2, c: 0,
    vWhy: "大統領令と年1回の資産の届け出（公式）", kWhy: "家族の会社が暗号資産で大きく得ている", cWhy: "家族の暗号資産の会社が、上がればもうかる",
    one: "米国株と暗号資産の攻め。下げは選挙のせいと言う",
    now: "11/4 に「株はまた最高値」と投稿。11/3 の中間選挙で民主党が大勝したあと、11/5 にナスダック −5.5%。本人は「民主党のせい」、11/25 にも「選挙の結果のせい」と投稿。暗号資産：ビットコインは 12/3 に1日で約 −12%、約5.3万ドル。家族の会社は2025年に暗号資産で約14億ドルの収入（6/30 の資産の届け出）。",
    nowSrc: [["Axios 11/6", "https://www.axios.com/2026/11/06/trump-stock-market-sell-off"], ["The Hill", "https://thehill.com/homenews/administration/6203425-donald-trump-stock-market-losses-2026-midterms-economy/"], ["Fortune 12/3", "https://fortune.com/article/price-of-bitcoin-12-03-2026/"], ["CNBC 6/30", "https://www.cnbc.com/2026/06/30/trump-financial-disclosure-released.html"]],
    fund: null,
    plan: [
      ["暗号資産", "国のビットコイン準備金、規制をゆるめる", "ビットコイン・取引所の株"],
      ["エネルギー", "「掘って掘りまくれ」石油・ガスを増やす、原子力を早く認める", "石油・ガス・ウラン・送電"],
      ["減税・規制", "米国で作る会社の法人税を下げる、金融の規制をゆるめる", "米国の小型株・銀行"],
      ["関税・防衛", "輸入品に関税、同盟国に防衛の負担を求める", "防衛・米国で作る会社"]
    ],
    planNote: "政策の向きは、本人の<b>行動</b>なので確か。でも、その先の株が上がるかは別：暗号資産は政策が追い風でも大きく下げた。",
    calls: [
      { date: "2025/1", kind: "売買", call: "自分の名前の暗号資産（$TRUMP）を出す", res: "✗", out: "出てすぐ74ドルをこえたが、2ドルより下に。本人の側は使用料で約6.35億ドルを得た", src: [["CNBC 2026/6/30", "https://www.cnbc.com/2026/06/30/trump-financial-disclosure-released.html"], ["Startup Fortune", "https://startupfortune.com/trumps-financial-disclosure-shows-635-million-in-meme-coin-royalties-while-retail-buyers-lost-more-than-700-million/"]] },
      { date: "2025/3", kind: "行動", call: "国のビットコイン準備金の大統領令。「米国を暗号資産の首都に」", res: "✗", out: "そのころ約9万ドル → 2026/12/3 は約5.3万ドル", src: [["Fortune 12/3", "https://fortune.com/article/price-of-bitcoin-12-03-2026/"]] },
      { date: "2025/4/9", kind: "発言", own: true, ownWhy: "自分で関税を止めると決めた本人なので半分に数える", call: "「いまは買い時だ」と投稿", res: "✓", out: "約4時間後に関税の90日停止を発表し、S&P500 はその日 +9.5%", src: [["PBS（AP）", "https://www.pbs.org/newshour/politics/trump-told-investors-to-buy-on-social-media-hours-before-his-tariff-pause-rose-stocks-raising-questions-about-manipulation"]] }
    ],
    note: "大統領は、自分の決めごとで値を動かせる。だから当たっても半分に数え、③は本気かどうかだけを見る。前のページ「トランプの波に乗る」はここにまとめた。" },
  { id: "claude", ai: true, name: "Claude", who: "AI", stance: "mid", v: 0, k: 0, c: 1,
    vWhy: "見立てだけ", kWhy: "お金をかけていない", cWhy: "お金の利害はない。でも聞く人に合わせがち",
    one: "世界の株を積立。AIへの集中をへらす",
    now: "立場：中間。買い＝世界の株の指数と、下げで買う待機のお金。へらす＝1社・AI・半導体への集中、レバレッジ。ショートしない（損に上限がない）。1年で −20%以上：25%。10年で株が預金に勝つ：65%（予報円から）。1年後：強気8,600・ふつう7,600・弱気6,700。",
    nowSrc: [["12/4 に同じ質問をした答え", ""]], fund: null, calls: [], note: "当たった記録はまだない。このページで、予想が当たったかを記録していく。" },
  { id: "chatgpt", ai: true, name: "ChatGPT", who: "AI", stance: "down", v: 0, k: 0, c: 1,
    vWhy: "見立てだけ", kWhy: "お金をかけていない", cWhy: "お金の利害はない。でも聞く人に合わせがち",
    one: "全世界株を定額で。半導体をへらす",
    now: "立場：守り寄りの中間。買い＝全世界株・S&P500 を定額、米国債・現金も少し。へらす＝半導体・AIの個別株。ショートしない。1年で −20%以上：25%。10年で勝つ：75%。1年後：強気9,000・ふつう8,200・弱気6,200。「短い先ほど予想しにくい」",
    nowSrc: [["12/4 に同じ質問をした答え", ""]], fund: null, calls: [], note: "当たった記録はまだない。" },
  { id: "gemini", ai: true, name: "Gemini", who: "AI", stance: "down", v: 0, k: 0, c: 1,
    vWhy: "見立てだけ", kWhy: "お金をかけていない", cWhy: "お金の利害はない。でも聞く人に合わせがち",
    one: "全世界株・短期国債・金。余力を残す",
    now: "立場：守り寄りの中間。買い＝全世界株の指数・米国の短期国債・金。へらす＝半導体・大きなIT株。ショートしない。1年で −20%以上：25%。10年で勝つ：85%。1年後：強気8,200・ふつう7,700・弱気6,200。「暴落の時に買い増す余力を残す」",
    nowSrc: [["12/4 に同じ質問をした答え", ""]], fund: null, calls: [], note: "当たった記録はまだない。" }
];
// 国・機関：同じ3つの平均。行動（金利・お金の量・国の支出）＝確かめられる10・効き目の記録7（株に効く研究はあるが、時期と大きさはぶれる）・本人のお金10 → 9.0。予想（IMF）＝確かめられる10・当たった記録0.3（153回中5回）・お金0 → 3.4。wind は株にとっての向き。予想は特別な加点なし（研究で当たりにくい）。
window.INSTITUTIONS = [
  { id: "rate", name: "金利（FRB）", kind: "行動", weight: 9, wind: "向かい風",
    one: "9月に利上げ 3.75〜4.00%。もっと上げたい人も",
    now: "9/16 に 0.25% 利上げして 3.75〜4.00%。10/28 は据え置き（10対2。反対の2人はもっと上げたい）。次は12/9。金利が上がると、預金や債券の取り分が増えるので、株の値打ちは下がりやすい。",
    nowSrc: [["FRB 10/28", "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm"], ["FRB 9/16", "https://federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm"]],
    why: "金利を決めるのは本人なので、決めたことは市場を直接動かす。" },
  { id: "money", name: "お金の量（M2・FRBの買い）", kind: "行動", weight: 9, wind: "追い風",
    one: "世の中のお金 前年比 +5.9%。FRBは国債を毎月買う",
    now: "M2（現金と預金の量）は10月に前年比 +5.9%（2022年半ばからいちばん速い増え方）。FRBは2025年11月にお金を吸い上げるのをやめ、12月から短期国債を毎月買っている（はじめ月約400億ドル、夏には月100億ドル＋満期分）。お金が増えると、株などの値段を押し上げやすい。",
    nowSrc: [["FRED（M2SL）", "https://fred.stlouisfed.org/series/M2SL"], ["ニューヨーク連銀", "https://tellerwindow.newyorkfed.org/2026/03/31/the-implementation-of-reserve-management-purchases-to-maintain-ample-reserves/"], ["Bloomberg Law 7月", "https://news.bloomberglaw.com/banking-law/fed-maintains-reserve-management-purchases-at-10-billion"]],
    why: "お金を刷る・吸うのは中央銀行の行動なので、予想ではなく事実。" },
  { id: "fiscal", name: "国の支出（赤字・支援金）", kind: "行動", weight: 9, wind: "追い風",
    one: "2026年度の赤字 約2兆ドル。国がお金を配る形",
    now: "米国の2026年度（〜9月）の赤字は約2兆ドル（議会予算局の7月の見通し 2.1兆ドル）。関税の収入が最高裁の判断で約2,500億ドル減った。国が借りて使うお金は、会社の売上や家計に回るので、短い目では株の追い風。長い目では借金が積み上がる（ダリオの心配）。",
    nowSrc: [["CBO 2026/8", "https://www.cbo.gov/publication/61983"], ["Tax Foundation", "https://taxfoundation.org/blog/cbo-baseline-deficits-tariff-revenue/"], ["Fortune 2026/8", "https://fortune.com/2026/08/10/how-big-deficit-national-debt-tariffs-cbo/"]],
    why: "使うと決めたお金は事実。ただ、借金がいつ問題になるかは予想しにくい。" },
  { id: "imf", name: "IMF の予想", kind: "予想", weight: 3.4, wind: "—",
    one: "世界の成長 3.1%。AIが空振りなら米国株 −20%",
    now: "10月の見通し：2026年の世界の成長 3.1%（7月の3.0%から上げ）、2027年 3.4%。AIの生産性が出なければ、米国株は約 −20%、2028年に世界の生産は1.1%下にずれる、という場面も示した。",
    nowSrc: [["Gleaner（AP）10/16", "https://jamaica-gleaner.com/article/business/20261016/imf-raises-its-forecast-world-growth-year-warns-risks-ai-boom-and-debt"], ["Wealth Professional", "https://www.wealthprofessional.ca/investments/equity-markets/imf-scenario-puts-us-equities-20-lower-if-ai-gains-stall/393774"]],
    why: "IMFの研究：1992〜2014年の153回の景気後退のうち、前の年の4月に予想できたのは5回だけ。国の機関も民間も同じくらい外す。" }
];
window.INV_STUDY = ["IMF 2018「How Well Do Economists Forecast Recessions?」", "https://www.imf.org/en/publications/wp/issues/2018/03/05/how-well-do-economists-forecast-recessions-45672"];
// 当たった記録（0〜2）と重みの計算。ページはこれを使う。
window.invRecord = function (p) {
  var parts = [], hit = 0, n = 0;
  (p.calls || []).forEach(function (c) { if (c.res === "✓") { hit += (c.own || p.perma) ? 0.5 : 1; n++; } else if (c.res === "△") { hit += 0.5; n++; } else if (c.res === "✗") n++; });
  var rate = n ? (hit + 1) / (n + 2) : null;
  if (n) parts.push(p.selfPicked ? Math.min(0.5, rate) : rate);
  if (p.fund && typeof p.fund.score === "number") parts.push(p.fund.score);
  if (!parts.length) return { r: 0, rate: null, raw: null, n: 0 };
  var avg = parts.reduce(function (a, b) { return a + b; }, 0) / parts.length;
  return { r: Math.round(100 * avg) / 10, rate: rate, raw: n ? hit / n : null, n: n };
};
window.invParts = function (p) { return [p.v * 5, window.invRecord(p).r, p.k * 5, (p.c || 0) * 5]; };
window.invWeight = function (p) { var a = window.invParts(p); return Math.round((a[0] + a[1] + a[2] + a[3]) / 4 * 10) / 10; };
// 表示は小数第1位まで（例 8.9・10.0・0.0）
window.invFmt = function (x) { return Number(x).toFixed(1); };
// 参考の数字（恐怖指数など）。重み（0.0〜10.0）＝ parts 3つの平均：①確かめられる（取引所・公的なデータ 10／会社のまとめ・アンケート 5）②当たった記録（研究で、株・景気を先に当てた強さ 0〜10）③くり返し確かめられた（別の研究・別の時代でも同じ 10／一部 5／ない・自分の記録だけ 0）。mood は市場の気分（fear 恐れ・mid ふつう・calm 楽観）。数字は手で直す。
window.SIGNALS_UPDATED = "2026-12-04";
window.SIGNALS = [
  { id: "vix", name: "恐怖指数（VIX）", mood: "mid", parts: [10, 6, 10],
    value: "18.5（12/3）。11/20 は約40", one: "ふつうの20より下。あわてる時期は過ぎた",
    what: "S&P500 のオプションの値段から出す、これから1か月のゆれの大きさ（年率%）。20 より上は不安、30 より上は強い恐れ。",
    research: "これからの<b>ゆれの大きさ</b>はよく当てる（過去のゆれより当たる。平均では少し大きめに出る）。<b>上がるか下がるか</b>はほとんど当てない（とても高い日のあとは、平均では少し上がりやすい程度）。だから上の予報円では幅に使っている。",
    partsWhy: "取引所の公式の数字・ゆれは当てるが上げ下げは当てない・何十年もくり返し確かめられている",
    src: [["Motley Fool 12/3", "https://fool.com/investing/2026/12/03/with-the-world-s-biggest-tech-stocks-down-as-much-as-57-here-s-what-the-most-popular-market-indicators-are-signaling"], ["Cboe 11/30", "https://www.cboe.com/insights/posts/week-of-11-30-2026-vix-falls-but-the-options-market-isnt-buying-the-rebound/"]] },
  { id: "hy", name: "社債の上乗せ金利（ハイイールド）", mood: "calm", parts: [10, 6, 5],
    value: "3.6%（11月末）。11月に +0.16", one: "長い平均（約5%）より低い＝まだ安心している",
    what: "危ない会社にお金を貸すとき、国債よりどれだけ高い金利をもらうか。みんながこわくなると広がる。",
    research: "研究（FRBなど）では、この中の「こわがり分」が、1年以内の景気後退をよく予想し、2007〜09年も当てた。株の上げ下げを直接当てる証拠は、それより弱い。",
    partsWhy: "公開の指数（FRED）・景気後退はよく当てる・同じ研究者たちの確かめが中心",
    src: [["Egan-Jones 12/3", "https://prnewswire.com/news-releases/egan-jones-examines-soft-november-clo-issuance-and-steady-credit-quality-302957259.html"], ["FRB の研究 2016", "https://www.federalreserve.gov/econresdata/notes/feds-notes/2016/recession-risk-and-the-excess-bond-premium-20160408.html"]] },
  { id: "curve", name: "長短金利の差（10年−2年）", mood: "mid", parts: [10, 5, 5],
    value: "+0.19%（11/30）", one: "逆転はしていないが、せまくなってきた",
    what: "10年の国債の金利から2年の金利を引いたもの。マイナス（逆転）は、景気が悪くなる合図と言われる。",
    research: "逆転のあと9か月〜2年半で景気後退、が長い間よく当たった。でも2022年7月からの逆転のあと、予想された2023〜24年の景気後退は来ず、空振りと見る人が多い。株のタイミングには使いにくい。",
    partsWhy: "国の公式の数字・長く当たったが最近は空振り・何十年も確かめられたが最近くずれた",
    src: [["FRED（T10Y2Y）", "https://fred.stlouisfed.org/series/T10Y2Y"], ["BMO 2024/9", "https://economics.bmo.com/publications/detail/9f5fe6ee-3de5-42b5-bf27-f67d7f591ebe/"]] },
  { id: "pc", name: "プットとコールの比（Cboe）", mood: "fear", parts: [10, 1, 0],
    value: "0.96（12/1 までの10日平均）", one: "下げへの備えがやや多め",
    what: "下げに備える取引（プット）と、上げに賭ける取引（コール）の量の比。1 に近い・こえるほど、こわがりが多い。",
    research: "株価指数でこの比を見ても、先の上げ下げを当てる力は研究ではほとんど見つからない（個別の株では少しある）。最近は別の目的のプットも多く、もっと当てにくいと言われる。",
    partsWhy: "取引所の公式の数字・指数ではほぼ当てない・くり返しの確認なし",
    src: [["MacroMicro", "https://en.macromicro.me/charts/449/us-cboe-options-put-call-ratio"], ["CXO Advisory", "https://www.cxoadvisory.com/sentiment-indicators/predictive-power-of-put-call-ratios"]] },
  { id: "fg", name: "恐怖と欲の指数（CNN）", mood: "mid", parts: [5, 2, 0],
    value: "49（12/3）。11/20 は 10（とても怖い）", one: "とても怖い → ふつうに戻った",
    what: "7つの数字（株の勢い・値上がりした株の数・プットとコール・VIX・社債など）を、CNN が 0〜100 にまとめたもの。",
    research: "中身の多くはもう起きた値動きなので、これからを当てる力は小さい。研究（2024）では先の株と少し関係があったが、売り買いの手間で消えるくらい小さい。",
    partsWhy: "CNN のまとめ・関係はとても小さい・記録が短く、くり返しの確認なし",
    src: [["Motley Fool 12/3", "https://fool.com/investing/2026/12/03/with-the-world-s-biggest-tech-stocks-down-as-much-as-57-here-s-what-the-most-popular-market-indicators-are-signaling"], ["CXO Advisory", "https://www.cxoadvisory.com/?p=45907"]] },
  { id: "fms", name: "プロの現金の割合（BofA 調査）", mood: "calm", parts: [5, 3, 0],
    value: "3.6%（11月）", one: "4%より低い＝銀行の言う「売りの合図」",
    what: "世界のファンドマネジャーが持っている現金の割合（毎月のアンケート）。",
    research: "4%より低いと「みんな買い切った」として売りの合図、と BofA は言う。ただ当たった記録は BofA 自身の数え方だけで、外れがどう数えられたか分からない（だから半分まで）。",
    partsWhy: "銀行のアンケート・自分で出した記録だけ・ほかの人の確かめなし",
    src: [["Newsquawk 11/17", "https://www.newsquawk.com/headlines/bofa-fund-manager-survey-says-just-3-of-investors-predict-a-recession-while-cash-levels-are-at-36"], ["Paperjam", "https://en.paperjam.lu/article/investors-cool-on-ai-but-keep-an-overall-faith-in-equities"]] },
  { id: "aaii", name: "個人投資家の強気・弱気（AAII）", mood: "calm", parts: [5, 1, 0],
    value: "強気 42.7%・弱気 34.7%（12/2 までの週）", one: "7月から一番の強気。前の週は弱気 45%",
    what: "米国の個人投資家への毎週のアンケート。",
    research: "「みんなが弱気なら買い時」と言われるが、研究では先の株を当てる力は弱いか、ない。時代によって向きまで変わる。",
    partsWhy: "会のアンケート・ほぼ当てない・結果が時代でばらばら",
    src: [["AAII", "https://www.aaii.com/sentimentsurvey"], ["AEA 2026 の論文", "https://benny.aeaweb.org/conference/2026/program/paper/6Z8QBKFb"]] }
];
window.sigWeight = function (s) { return Math.round((s.parts[0] + s.parts[1] + s.parts[2]) / 3 * 10) / 10; };

// だれの話を信じるか：信頼度の研究（2026-12-07）。重みのつけ方の根拠。人は investors.html の「だれの話を信じる？」で見る。
// tag＝短い名前、stat＝いちばん大事な数字、one＝1行、body＝くわしく、use＝このページでの使い方、src＝[表示名, URL]
window.TRUST_STUDIES = [
  { id: "fame", tag: "有名", stat: "逆", title: "有名で自信満々な人ほど外れる",
    one: "テレビによく出る専門家ほど、予想が当たらなかった",
    body: "テトロックの研究：専門家284人の約2.8万の予想を20年近く調べた。長い先の予想は、たまたまより少しよいだけ。<b>メディアによく出る人ほど外れ</b>、1つの大きな考えにこだわる人（ハリネズミ型）は、いろいろ見て考えを直す人（キツネ型）より外れた。",
    use: "有名さは重みに入れない。何年も同じ向きしか言わない人（perma）は、当たっても半分。",
    src: [["Wharton（テトロック）", "https://knowledge.wharton.upenn.edu/article/expert-political-judgement"]] },
  { id: "base", tag: "基準", stat: "73%", title: "「いつも上がる」だけで7割当たる",
    one: "米国株は1928年からの約73%の年で上がった",
    body: "ずっと「上がる」と言う人は、何も分かっていなくても約7割当たる。だから当たり率は<b>7割をこえて初めて腕</b>。反対に、ずっと「下がる」と言う人は、たまの暴落で有名になりやすい（止まった時計も1日2回合う）。",
    use: "当たり率は73%とくらべて読む。いつも同じ向きの人は、✓でも半分。",
    src: [["Advisorpedia（1928〜2023）", "https://advisorpedia.com/chart-center/stocks-more-ups-than-downs-in-historical-trends"]] },
  { id: "guru", tag: "予想", stat: "47%", title: "市場の専門家の予想は、コイン投げ以下",
    one: "68人・6,582件の米国株の予想（2005〜2012）の当たりは平均47%",
    body: "CXO の調べ：3人に2人は50%未満。1人ごとの当たりは20〜72%で、たまたまの形（つりがね）とほぼ同じ。年末の株価の予想も、平均で年約14ポイント外れる。",
    use: "言葉の予想は重みを低く、行動（売買・届け出・政策）を高く。",
    src: [["CXO Guru Grades（WealthManagement）", "https://www.wealthmanagement.com/equities/inaccuracy-market-forecasts"], ["Math Investor", "https://mathinvestor.org/2014/03/a-sobering-analysis-of-financial-gurus-market-forecasts/"]] },
  { id: "action", tag: "行動", stat: "年10%", title: "言葉より行動、とくに「いつもと違う買い」",
    one: "会社の中の人の「いつもと違う売買」は、月0.82%（年 約10%）上回った",
    body: "ラコニショクとリー（1975〜95年）：会社の中の人の<b>買いは先を当て、売りはほぼ当てない</b>（売りは税金・家・分散など理由が多い）。コーエンほか（2012）：毎年同じ時期の決まった売買は0、いつもと違う売買だけが月0.82%上回った。",
    use: "③お金をかけている を高く。売りより買いを強い合図に。いつもの積立（決まった買い）は合図にしない。",
    src: [["Lakonishok & Lee 2001", "https://ideas.repec.org/a/oup/rfinst/v14y2001i1p79-111.html"], ["Cohen ほか 2012（NBER）", "https://www.nber.org/digest/apr11/w16454.html"]] },
  { id: "conflict", tag: "利害", stat: "56%", title: "話して得をする人の話は、割り引く",
    one: "SNSの投資インフルエンサーの約56%は、まねすると損する側。しかもフォロワーが多い",
    body: "カクボドほか（2023）：腕がある28%・ない16%・<b>逆に損させる56%</b>（まねすると月 −2.3%）。損させる側ほどフォロワーが多い。ミカエリとウォマック（1999）：株の発行を手伝った証券会社のアナリストの「買い」は、関係ない会社の「買い」より成績が悪い。ルオ：会議で薦められた株は、上げの大半が薦める前（18か月で+20%）、薦めた後の9か月は+7ポイントで、本人は後で売ることが多い。",
    use: "④話して得をしない を新しく入れた（2026-12-07）。商品・手数料・購読・自分の会社がもうかる人は0。",
    src: [["Finfluencers（SFI）", "https://www.sfi.ch/en/publications/n-23-30-finfluencers"], ["Michaely & Womack 1999", "https://ideas.repec.org/a/oup/rfinst/v12y1999i4p653-86.html"], ["Luo（Bloomberg）", "https://www.bloombergquint.com/markets/2018/06/13/hedge-fund-stock-pitches-revealed-winning-bets-that-got-boring"]] },
  { id: "luck", tag: "回数", stat: "≈0", title: "少しの当たりは、運かもしれない",
    one: "2021年に上位4分の1だった米国株ファンドで、2025年まで上位に残ったのはほぼ0",
    body: "S&P の調べ（SPIVA 2025）：成績上位のファンドは、ほとんど次の5年は上位に残らない。たまたまなら約半分は残るはずなのに、それより少ない。反対に、<b>たくさんの問いで測った</b>予想の上手さは続く（スーパー予測者は、翌年も約7割が上位に残った）。",
    use: "②当たった記録は「当たり＋1」÷「件数＋2」で、件数が少ないと5に寄せる（3件中3つ当たりでも 8.0）。",
    src: [["SPIVA 2025", "https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-year-end-2025.pdf"], ["CAS 2016（テトロックの大会のまとめ）", "https://casact.org/sites/default/files/presentation/annual_2016_presentations_c-27.pdf"]] },
  { id: "crowd", tag: "集める", stat: "−12%", title: "1人より、重みをつけて平均する",
    one: "いくつもの予想を平均すると、外れの大きさが平均約12.5%へる",
    body: "アームストロング（2001）：30の比較で、ふつうに平均するだけで外れが3〜24%（平均12.5%）へった。ちがう方法・ちがうデータの予想を混ぜるほどよく効く。",
    use: "「だれが、どっち向き？」は1人を信じず、重みで割った全体を見る。",
    src: [["Armstrong「Combining Forecasts」", "https://repository.upenn.edu/marketing_papers/34"], ["Clemen 1989", "https://people.duke.edu/~clemen/bio/Published%20Papers/13.CombiningReview-Clemen-IJOF-89.pdf"]] }
];
