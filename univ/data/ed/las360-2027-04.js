/* LAS 360 平和学 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜350 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを19、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、1・5・8・12・14講は2つ。合わせて19。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las360u1・las360u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「定義して読む・説明する・比べる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（経済平和研究所『積極的平和の報告 2024』・国連憲章・PRIO『紛争の傾向 1946〜2024』（CC BY）・Our World in Data「戦争と平和」・
     ガーツキ「戦争は誤差の項にある」（1999年、著者の写し）・米ソのホットラインの覚書（1963年）と核戦争の危険をへらす協定（1971年）・ストックホルム文書（1986年）・
     国家安全保障アーカイブの B-59 の資料集（2022年）・核兵器不拡散条約・アクセルロッド「協力の進化」（1988年の再録）・スタンフォード哲学百科事典「囚人のジレンマ」・
     ステファンとチェノウェス「市民の抵抗はなぜ効くのか」（2008年）・シューマン宣言（1950年）・カント『永遠平和のために』（1795年、英訳）・
     アチェのヘルシンキの覚書（2005年）・アハティサーリ／サントス／ボウイー／ロートブラット／ウィリアムズのノーベル賞講演・ザートマン「機が熟すこと」・
     コリアーほか『紛争のわなを断つ』（世界銀行、2003年）・国際平和研究所『和平づくりを考えなおす』（2015年）・ブラヒミ報告（2000年）・
     フォートナ「国家間の平和維持」（2004年、著者の版）・ヨフェ／ウルフ／ジョルダーノの「危険な流域」の章・世界銀行のインダス川水利条約の説明・
     ラッセル＝アインシュタイン宣言（1955年）・対人地雷禁止条約（1997年））と
     📘 教科書（OpenStax の Introduction to Political Science 2.1・5.3・14.1・14.2・14.4・14.5・14.6・14.7・15.2・15.4・15.5・15.6・16.5 と2・14・15章の復習問題、
     Principles of Economics 3e 10.2 と10・12章の考える問い、World History Vol. 2 14.1）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事・講演は約150語/分、
     古い原典・報告・論文・条約は約120語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（Introduction to Political Science 4.6・6.3・6.4・6.5・14.3・15.1・15.3・16.6 と16章の復習問題、Principles of Economics 3e 12.1・12.5・13.3、
     World History Vol. 2 14.4、Introduction to Sociology 20.3 は ECO 101・LAS 135・LAS 240・LAS 310・LAS 340 など。決議1325の話は LAS 135 も使うが、ここは別の資料）。
     有料・正規の写しが見つからないもの、自動の取得を止めているもの（ガルトゥング1969・フィアロン1995・ジャーヴィス1978・ハーツ1950・ギャディス1986・
     ラセットとオニール2001・フォートナ2004（ISQ）・ウォルターほか2021・マックほか2019・ウルフほか2003（Water Policy）・
     安保理決議1325の本文（国連の文書の頁が自動の取得を止める））は文献だけにした。 */
(() => {
  const ID = 'las360', ED = '2027-04', PM = 10;
  const BK = {
    ip: ['OpenStax Introduction to Political Science', 'https://openstax.org/books/introduction-political-science/pages/'],
    pe: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/'],
    wh: ['OpenStax World History, Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const NB = 'https://www.nobelprize.org/prizes/peace/';
  const AV = 'https://avalon.law.yale.edu/20th_century/';
  const D = {
    las360u1: {
      w: ['Galtung called the absence of direct violence negative peace: no war, no killing, no beatings. It is called negative because it is defined by what is missing, not because it is bad. It is the first thing people need, but it says nothing yet about whether they can live full lives.',
        null,
        'Peace studies does not try to remove disagreement. Families, companies and countries always disagree. The aim is that conflicts are settled by talking, rules and fair procedures instead of force, which is also how the UN Charter asks states to settle disputes.',
        null,
        'Conflict is normal in any group. What peace studies tries to change is the way it is handled: from force to procedures that people accept. A society with many open arguments can be more peaceful than a silent one where people are afraid to speak.'],
      wj: ['ガルトゥングは、直接の暴力がないこと（戦争・殺人・なぐることがないこと）を消極的平和とよんだ。「消極的」というのは、悪いという意味ではなく、何かが「ない」ことで決めるからだ。人にまず必要なものだが、それだけでは、人が十分に生きられるかどうかはまだわからない。',
        null,
        '平和学は、意見のちがいをなくそうとはしない。家族も会社も国も、いつも意見がちがう。めざすのは、争いが力ではなく、話し合い・ルール・公正な手続きで解決されることだ。国連憲章が国々に争いの解決をもとめるやり方も同じだ。',
        null,
        '争いはどんな集まりにもふつうにある。平和学が変えようとするのは、そのあつかい方だ。力から、人々が受け入れる手続きへ。ひらかれた議論が多い社会は、人々がこわくて話せない静かな社会より、平和なことがある。'],
      r: {
        1: ['A city has no war and little crime, but in one district people live on average 15 years less than in the rest of the city because the district has no hospital, poor water and few jobs. No one in particular decided this. Which description fits Galtung’s ideas best?',
          'It is structural violence: harm caused by how the society is arranged, even though no single person is to blame',
          ['It is not violence at all, because no one hit anyone', 'It is direct violence by the people who live in the district', 'It is negative peace, so nothing needs to change'],
          'Galtung argued that when people die early or cannot reach their potential because of how a society is arranged, that is violence too. The 15-year gap is the kind of avoidable difference he meant. Calling it violence moves attention from individual blame to the structures that could be changed.'],
        3: ['After a ceasefire, a government must choose where to spend its first peace budget. One adviser says: "There is no fighting now, so peace is done; spend it all on new tanks." Based on the idea of positive peace, which plan is better?',
          'Invest in fair institutions, health, schools and courts that let people live full lives and handle conflicts without violence, while keeping basic security',
          ['Spend everything on tanks, since the absence of war is all that peace means', 'Stop all public spending, since peace needs nothing', 'Ban all disagreement so no new conflict can start'],
          'A ceasefire gives negative peace. Positive peace is the presence of the attitudes, institutions and structures that sustain peaceful societies, in the words of the Institute for Economics and Peace. Without them, the same grievances can bring the fighting back.']
        },
      rj: {
        1: ['ある市には戦争がなく、犯罪も少ない。しかし1つの地区では、病院がなく、水が悪く、仕事が少ないので、人々の平均寿命が市のほかの所より15年短い。だれかがとくにそう決めたわけではない。ガルトゥングの考えにいちばん合う説明は？',
          '構造的暴力。だれか1人のせいではないが、社会のしくみがもたらす害だ',
          ['だれもだれもなぐっていないので、まったく暴力ではない', 'その地区に住む人たちによる直接の暴力だ', '消極的平和なので、何も変えなくてよい'],
          'ガルトゥングは、社会のしくみのせいで人が早く死んだり、力をのばせなかったりするなら、それも暴力だと論じた。15年の差は、彼の言うさけられる差だ。暴力とよぶことで、注意は1人の責任から、変えられるしくみへうつる。'],
        3: ['停戦のあと、政府は最初の平和の予算をどこに使うか決めなければならない。ある補佐役は言う。「もう戦いはない。平和は終わった。全部を新しい戦車に使おう」。積極的平和の考えにもとづくと、どちらの計画がよい？',
          '基本の安全はたもちながら、人が十分に生き、争いを暴力なしにあつかえるようにする、公正な制度・保健・学校・裁判所にお金を使う',
          ['戦争がないことが平和のすべてなので、全部を戦車に使う', '平和には何もいらないので、公の支出をすべてやめる', '新しい争いが起きないよう、意見のちがいをすべて禁じる'],
          '停戦がもたらすのは消極的平和だ。積極的平和は、経済平和研究所のことばでは、平和な社会をつくり、たもつ態度・制度・しくみがあることだ。それがないと、同じ不満がまた戦いをよびもどしうる。']
        },
      x: [['According to the Institute for Economics and Peace, Positive Peace Report 2024, what does Positive Peace describe, and how is it measured?',
          'The attitudes, institutions and structures that create and sustain peaceful societies, measured by a Positive Peace Index built on eight Pillars, such as Well-Functioning Government and Low Levels of Corruption',
          ['Only the number of soldiers in a country, counted once a year', 'The number of peace treaties a country has signed', 'How quiet a country’s cities are at night'],
          'The report opens with "Peace is more than the absence of violence." Its index covers 163 countries. The eight Pillars are Well-Functioning Government, Sound Business Environment, Equitable Distribution of Resources, Acceptance of the Rights of Others, Good Relations with Neighbours, Free Flow of Information, High Levels of Human Capital and Low Levels of Corruption.'],
        ['The Preamble of the UN Charter (1945) lists several aims. Which pair shows that the Charter cares about both negative and positive peace?',
          'To save succeeding generations from the scourge of war, and to promote social progress and better standards of life in larger freedom',
          ['To build the largest army in the world, and to keep all borders closed', 'To choose one ruler for all nations, and to end all trade', 'To forbid all disagreement, and to close all courts'],
          'Saving people from the scourge of war is negative peace: stopping direct violence. Social progress, better standards of life, human rights and justice are conditions of positive peace. The Charter puts them side by side, and Article 33 asks states to settle disputes by negotiation, mediation, arbitration and other peaceful means.'],
        ['A newspaper ranks two countries. Country A has had no war for decades, but its courts are corrupt and journalists are jailed. Country B had a short border clash last year, but has fair courts, free media and strong schools. A reader asks which is more peaceful in the long run. What is the best answer?',
          'It depends on both kinds of peace: A has more negative peace now, but B has stronger positive peace, which tends to make societies more resilient and better at handling future conflict',
          ['A, because only the absence of war counts', 'B, because a border clash proves a country is peaceful', 'Neither can be compared, because peace cannot be measured at all'],
          'Galtung’s distinction asks two questions at once. IEP reports that countries with higher Positive Peace are more resilient to shocks and recover faster. A careful reader separates the two measures instead of letting one number decide.']],
      xj: [['経済平和研究所『積極的平和の報告 2024』によると、積極的平和は何を表し、どうはかられる？',
          '平和な社会をつくり、たもつ態度・制度・しくみ。よく働く政府・汚職の少なさなど、8つの柱でつくる積極的平和指数ではかる',
          ['国の兵士の数だけで、年に1回数える', '国が結んだ平和条約の数', '国の町が夜どれほど静かか'],
          '報告は「平和は暴力がないことより大きい」で始まる。指数は163か国をあつかう。8つの柱は、よく働く政府・よいビジネスの環境・資源の公平な分配・他者の権利の受け入れ・となりの国とのよい関係・情報の自由な流れ・高い人的資本・汚職の少なさだ。'],
        ['国連憲章の前文（1945年）はいくつかの目的をあげる。憲章が消極的平和と積極的平和の両方を大事にしていることを示す組み合わせは？',
          '戦争の惨害から将来の世代を救うことと、一層大きな自由の中で社会の進歩と生活の水準の向上をうながすこと',
          ['世界一の軍隊をつくることと、すべての国境を閉じること', 'すべての国に1人の支配者を選ぶことと、すべての貿易をやめること', 'すべての意見のちがいを禁じることと、すべての裁判所を閉じること'],
          '戦争の惨害から人々を救うのは消極的平和、つまり直接の暴力を止めることだ。社会の進歩・よりよい生活・人権・正義は積極的平和の条件だ。憲章はこれらをならべ、第33条では、国々に交渉・仲介・仲裁などの平和的な手段で争いを解決するようもとめる。'],
        ['ある新聞が2つの国をくらべる。A国は何十年も戦争がないが、裁判所は汚職だらけで、記者がろうやに入れられている。B国は去年、国境で短い衝突があったが、公正な裁判所・自由なメディア・よい学校がある。読者が、長い目で見てどちらがより平和かとたずねる。いちばんよい答えは？',
          '両方の平和による。A国はいま消極的平和が多いが、B国は積極的平和が強く、それは社会を打たれづよくし、これからの争いをあつかう力を高めやすい',
          ['戦争がないことだけが大事なので、A国', '国境の衝突は国が平和なことの証明なので、B国', '平和はまったくはかれないので、くらべられない'],
          'ガルトゥングの区別は、2つの問いを同時にたずねる。経済平和研究所は、積極的平和が高い国ほどショックに強く、早く立ち直ると報告する。注意深い読者は、1つの数で決めず、2つのものさしを分ける。']],
      f: { tm: 'Example: "I mapped peace in my own neighbourhood. Negative peace: in a year of local news I found no shootings and two fights. Positive peace: the public library closes at 6 p.m., the nearest clinic is a 40-minute bus ride for the older apartment blocks, and the residents’ meeting has a clear rule that anyone can speak for three minutes. My neighbourhood scores well on negative peace and mixed on positive peace. One structural change I would propose is an evening clinic day, because the bus time is an avoidable gap that falls on the oldest residents."',
        tmj: '例：「自分の町の平和を地図にした。消極的平和：1年分の地元のニュースで、銃の事件はなく、けんかが2件だった。積極的平和：公立図書館は午後6時に閉まり、古い団地からいちばん近い診療所までバスで40分かかる。住民の集まりには、だれでも3分話せるというはっきりしたルールがある。わたしの町は消極的平和では点が高く、積極的平和ではまちまちだ。しくみを変える案として、夜にあく診療の日を出したい。バスの時間は、いちばん年をとった住民にかかる、さけられる差だからだ。」',
        refs: ['J. Galtung (1969), "Violence, Peace, and Peace Research", Journal of Peace Research 6(3)', 'J. Galtung (1964), "An Editorial", Journal of Peace Research 1(1)', 'C. Webel and J. Galtung, eds. (2007), Handbook of Peace and Conflict Studies, Routledge', 'D. P. Barash and C. P. Webel (2022), Peace and Conflict Studies, 5th ed., SAGE'] },
      ...RD(src('Institute for Economics and Peace (2024), Positive Peace Report 2024: Analysing the Factors that Build, Predict and Sustain Peace, Executive Summary, Key Findings and the section on the Pillars of Positive Peace', '経済平和研究所『積極的平和の報告 2024』（英語）の要約・おもな結果・積極的平和の柱の部分', 'https://www.visionofhumanity.org/wp-content/uploads/2024/04/PPR-2024-web.pdf', 60,
          'How does the report define Positive Peace? What are the eight Pillars? What links does it find between Positive Peace, resilience and economic performance, and which of these are correlations rather than proven causes?',
          '報告は積極的平和をどう定義するか。8つの柱は何か。積極的平和・打たれづよさ・経済の成果のあいだにどんな関係を見つけ、そのうちどれが証明された原因ではなく相関なのか。'),
        src('Charter of the United Nations (1945), Preamble, Chapter I (Articles 1–2) and Article 33', '国連憲章（1945年、英語）の前文・第1章（第1〜2条）・第33条', 'https://www.un.org/en/about-us/un-charter/full-text', 10,
          'What aims does the Preamble list? Which purposes in Article 1 are about stopping war, and which are about justice and well-being? What peaceful means does Article 33 name?',
          '前文はどんな目的をあげるか。第1条の目的のうち、戦争を止めることについてのものと、正義や暮らしについてのものはどれか。第33条はどんな平和的な手段をあげるか。'),
        tb('ip', '2.1', 'What Goals Should We Seek in Politics?', '2-1-what-goals-should-we-seek-in-politics', 25,
          'Read the parts on human rights and on social justice. How do different views of justice change what a "peaceful" society must provide?',
          '人権と社会正義の部分を読もう。正義についての見方のちがいは、「平和な」社会が用意すべきものをどう変えるか。'),
        qp('ip', 2, 'rq', 'Answer five review questions on political goals. Then write two sentences: one example of negative peace and one of positive peace from your own country.', '政治の目的についての復習問題を5つ解こう。つぎに、自分の国から消極的平和の例と積極的平和の例を1つずつ、2文で書こう。')),
      px: [['What is negative peace?', 'The absence of direct violence such as war and killing.', 'What is missing.'],
        ['What is positive peace?', 'The presence of conditions such as fair institutions, health and justice that let people live full lives.', 'What is present.'],
        ['What is structural violence?', 'Avoidable harm caused by how a society is arranged, with no single person to blame.', 'Life expectancy gaps.'],
        ['What is the aim of peace studies?', 'Not a world without conflict, but one where conflict is handled without force.', 'Procedures.'],
        ['How many Pillars of Positive Peace does IEP use?', 'Eight, from Well-Functioning Government to Low Levels of Corruption.', 'Index.'],
        ['Which peaceful means does UN Charter Article 33 name?', 'Negotiation, enquiry, mediation, conciliation, arbitration, judicial settlement and regional arrangements.', 'First of all.']],
      pxj: [['消極的平和とは？', '戦争や殺人のような直接の暴力がないこと。', 'ないもの。'],
        ['積極的平和とは？', '人が十分に生きられる、公正な制度・保健・正義などの条件があること。', 'あるもの。'],
        ['構造的暴力とは？', 'だれか1人のせいではなく、社会のしくみがもたらすさけられる害。', '寿命の差。'],
        ['平和学がめざすものは？', '争いのない世界ではなく、争いが力なしにあつかわれる世界。', '手続き。'],
        ['経済平和研究所の積極的平和の柱はいくつ？', '8つ。よく働く政府から汚職の少なさまで。', '指数。'],
        ['国連憲章第33条があげる平和的な手段は？', '交渉・審査・仲介・調停・仲裁・司法による解決・地域の取り決め。', 'まず第一に。']]
    },
    las360u2: {
      w: ['The Uppsala Conflict Data Program counts a state-based armed conflict when there is a contested incompatibility over government or territory, at least one side is a government, armed force is used, and at least 25 people are killed in battle in a calendar year. Clear thresholds let researchers compare years and regions.',
        'PRIO’s overview of UCDP data reports 61 state-based conflicts in 2024, the highest number since 1946, including four interstate wars, the most since 1987. About 129,000 people died in battle, making 2024 the fourth most violent year since 1989.',
        null,
        'Historians use "Long Peace" for the decades after 1945 in which the great powers did not fight each other directly. It does not mean there was no war: many civil wars and wars involving smaller states continued, often with great-power involvement.',
        'Deaths in organized violence rose sharply in 2022, mainly because of the war in Ethiopia’s Tigray region and Russia’s full-scale invasion of Ukraine. PRIO lists these, with the bombing of Gaza, among the main reasons that recent years have been the most violent since the 1990s.'],
      wj: ['ウプサラ紛争データ計画は、政府や領土をめぐって対立があり、少なくとも一方が政府で、武力が使われ、1年に戦闘で少なくとも25人が死んだとき、国家がかかわる武力紛争として数える。はっきりした基準があるので、年や地域をくらべられる。',
        'PRIO のまとめによると、2024年の国家がかかわる紛争は61で、1946年からでいちばん多かった。国どうしの戦争は4つで、1987年からでいちばん多かった。戦闘で約12万9000人が死に、2024年は1989年から4番目に暴力の多い年になった。',
        null,
        '歴史家は、1945年のあと大国どうしが直接たたかわなかった何十年かを「長い平和」とよぶ。戦争がなかったという意味ではない。多くの内戦や小さな国の戦争は、しばしば大国がかかわりながら、つづいた。',
        '組織的な暴力による死は、おもにエチオピアのティグレ地方の戦争と、ロシアのウクライナへの全面侵攻のために、2022年に大きくふえた。PRIO は、ガザへの爆撃とならべて、これらを近年が1990年代から最も暴力の多い年になったおもな理由にあげる。'],
      r: {
        2: ['A headline says: "Only 3,000 killed: the war in Country X was small." A relief worker who was there says the real toll was much higher. Based on this lecture, what is the most likely reason the two numbers differ?',
          'The headline counts only battle deaths, while many more people died of hunger and disease caused by the war, which battle-death counts leave out',
          ['The relief worker must be lying, because data are always complete', 'Battle deaths are always exaggerated, so the real toll was smaller', 'Wars never cause deaths outside battle'],
          'Our World in Data notes that the number of people killed while fighting would be much higher still if it included the civilians who died and the deaths from hunger and disease caused by the war. Such indirect deaths can be several times the battle deaths. A careful reader asks what was counted and what was left out before calling a war small.']
        },
      rj: {
        2: ['ある見出しが言う。「死者はわずか3,000人。X国の戦争は小さかった」。その場にいた支援の働き手は、本当の死者はずっと多いと言う。この講にもとづくと、2つの数がちがういちばんありそうな理由は？',
          '見出しは戦闘での死だけを数えているが、戦争がもたらした飢えや病気で、もっと多くの人が死んでいて、戦闘の死者の数はそれをふくまない',
          ['データはいつも完全なので、支援の働き手がうそをついている', '戦闘の死者はいつも大げさなので、本当の死者はもっと少ない', '戦争は戦闘の外で死をもたらすことはない'],
          'Our World in Data は、戦って死んだ人の数に、死んだ市民や、戦争がもたらす飢えや病気による死を入れれば、数はもっとずっと大きくなると注意する。こうした間接の死は、戦闘の死の何倍にもなりうる。注意深い読者は、戦争を小さいとよぶ前に、何を数え、何をのこしたかをたずねる。']
        },
      x: [['According to Siri Aas Rustad, Conflict Trends: A Global Overview, 1946–2024 (PRIO, 2025), which statements about 2024 are correct?',
          'It had 61 state-based conflicts, the highest number since 1946, four interstate wars, the most since 1987, and about 129,000 battle deaths',
          ['It had no interstate wars and fewer than 1,000 battle deaths', 'It had 6 state-based conflicts, the lowest since 1946', 'All conflicts in 2024 were between great powers'],
          'The report uses Uppsala Conflict Data Program data. It also counts non-state conflicts between armed groups, none of them a government, and one-sided violence against civilians, so the full picture needs all three categories.'],
        ['A student reads that battle deaths per 100,000 people fell sharply from the early 1950s to the 2000s and writes: "So war will keep declining; it is a law of history." Based on Our World in Data and PRIO, what is wrong with this conclusion?',
          'A past trend is not a law: conflict deaths rose again in the Middle East, Africa and Europe, and whether fewer people die in wars depends on choices and institutions',
          ['Nothing is wrong; trends always continue', 'Battle deaths have never fallen at any time', 'War deaths cannot be counted, so no trend exists'],
          'Our World in Data says fewer people died in conflicts in recent decades than in most of the twentieth century, but that conflict deaths recently increased and the future of these trends is uncertain; how many wars are avoided "is up to our own actions." PRIO reports record conflict numbers in 2024.']],
      xj: [['シリ・アース・ルスタ『紛争の傾向：世界のまとめ 1946〜2024年』（PRIO、2025年）によると、2024年について正しいのは？',
          '国家がかかわる紛争が61で1946年から最多、国どうしの戦争が4つで1987年から最多、戦闘の死者は約12万9000人',
          ['国どうしの戦争はなく、戦闘の死者は1,000人より少ない', '国家がかかわる紛争は6で、1946年から最少', '2024年の紛争はすべて大国どうしだった'],
          '報告はウプサラ紛争データ計画のデータを使う。どれも政府ではない武装集団どうしの紛争と、市民への一方的な暴力も数えるので、全体を見るには3つの種類すべてが要る。'],
        ['ある学生は、人口10万人あたりの戦闘の死者が1950年代のはじめから2000年代に大きく減ったと読み、「だから戦争は減りつづける。歴史の法則だ」と書く。Our World in Data と PRIO にもとづくと、この結論の何がまちがい？',
          '過去の傾向は法則ではない。中東・アフリカ・ヨーロッパで紛争の死はまたふえ、戦争で死ぬ人が減るかどうかは、選択と制度による',
          ['何もまちがいはない。傾向はいつもつづく', '戦闘の死者は一度も減ったことがない', '戦争の死者は数えられないので、傾向はない'],
          'Our World in Data は、近年の紛争の死者は20世紀の多くの時期より少ないが、最近ふえており、傾向の先はわからないと言う。どれだけの戦争をさけられるかは「わたしたち自身の行動しだい」だ。PRIO は2024年に紛争の数が記録的だったと報告する。']],
      f: { tm: 'Example: "I compared two sources on the same war. A news article said 3,000 people had been killed. The Uppsala data for the same country and year listed about 2,800 battle-related deaths, so the two agreed. But a UN humanitarian report for the same year estimated that several times more people had died from disease and hunger in the war zone. My conclusion: the 3,000 figure is accurate for what it counts, battle deaths, but it describes only part of the harm. When I read a war statistic now, I first look for the definition."',
        tmj: '例：「同じ戦争について2つの資料をくらべた。ニュースの記事は3,000人が殺されたと書いていた。同じ国と年のウプサラのデータでは、戦闘での死者は約2,800人で、2つはだいたい合っていた。けれども、同じ年の国連の人道の報告は、戦場で病気や飢えで死んだ人は何倍も多いと見つもっていた。わたしの結論：3,000という数は、それが数えるもの、つまり戦闘の死者については正しいが、害の一部しか表していない。いまは戦争の統計を読むとき、まず定義をさがす。」',
        refs: ['J. L. Gaddis (1986), "The Long Peace: Elements of Stability in the Postwar International System", International Security 10(4)', 'S. Davies, T. Pettersson and M. Öberg, "Organized violence 1989–2024", Journal of Peace Research (UCDP annual article)', 'B. Lacina and N. P. Gleditsch (2005), "Monitoring Trends in Global Combat: A New Dataset of Battle Deaths", European Journal of Population 21', 'S. Pinker (2011), The Better Angels of Our Nature, Viking'] },
      ...RD(src('S. A. Rustad (2025), Conflict Trends: A Global Overview, 1946–2024, PRIO Paper, Peace Research Institute Oslo (CC BY 4.0)', 'S・A・ルスタ『紛争の傾向：世界のまとめ 1946〜2024年』（2025年、オスロ国際平和研究所、英語）', 'https://cdn.cloud.prio.org/files/31b69202-0728-4852-94e9-a08bdf662fe9/Rustad%20-%20Conflict%20Trends%201946-2024%20-%20PRIO%20Paper.pdf', 50,
          'What three kinds of organized violence does UCDP count, and what are the thresholds? What happened in 2024 in numbers? Which regions and conflicts drive the trends?',
          'UCDP は組織的な暴力の3つの種類を数えるが、それは何で、基準は何か。2024年に数で何が起きたか。どの地域と紛争が傾向を動かしているか。'),
        src('B. Herre, L. Rodés-Guirao and M. Roser, "War and Peace", Our World in Data', 'B・ヘレ、L・ロデス＝ギラオ、M・ローザー「戦争と平和」（Our World in Data、英語）', 'https://ourworldindata.org/war-and-peace', 25,
          'How many people have died fighting in wars since 1800, and what does that number leave out? Why do different datasets give different counts? What does the page say about the future of the trend?',
          '1800年から戦争で戦って死んだ人は何人で、その数は何をのこしているか。データによって数がちがうのはなぜか。傾向の先について、ページは何と言うか。'),
        tb('ip', '14.2', 'Understanding the Different Types of Actors in the International System', '14-2-understanding-the-different-types-of-actors-in-the-international-system', 9,
          'What makes a state a state? Which non-state actors appear in international politics? Use these terms to explain the difference between a state-based conflict and a non-state conflict.',
          '国を国にするものは何か。国際政治にはどんな国家ではない主体が出てくるか。これらのことばを使って、国家がかかわる紛争と、国家がかかわらない紛争のちがいを説明しよう。')),
      px: [['When does UCDP count an armed conflict?', 'When organized armed force over government or territory kills at least 25 people in battle in a year, with a government on at least one side.', '25 deaths.'],
        ['How many state-based conflicts were counted in 2024?', '61, the most since 1946.', 'Record.'],
        ['What is the Long Peace?', 'The decades after 1945 without direct war between the great powers.', 'Not no war.'],
        ['What do battle-death counts leave out?', 'Deaths from hunger and disease caused by war.', 'Indirect deaths.'],
        ['Why did 2022 see so many deaths?', 'Mainly the wars in Ethiopia and Ukraine.', 'Tigray.'],
        ['What should you ask of any peace statistic?', 'What was counted and what was left out.', 'Definitions.']],
      pxj: [['UCDP はいつ武力紛争を数える？', '政府か領土をめぐる組織的な武力で、1年に戦闘で少なくとも25人が死に、少なくとも一方が政府のとき。', '25人。'],
        ['2024年に数えられた国家がかかわる紛争はいくつ？', '61で、1946年から最多。', '記録。'],
        ['「長い平和」とは？', '1945年のあと、大国どうしの直接の戦争がなかった何十年か。', '戦争ゼロではない。'],
        ['戦闘の死者の数は何をのこす？', '戦争がもたらす飢えや病気による死。', '間接の死。'],
        ['2022年に死者が多かったのはなぜ？', 'おもにエチオピアとウクライナの戦争。', 'ティグレ。'],
        ['平和の統計にいつも何をたずねる？', '何を数え、何をのこしたか。', '定義。']]
    },
    las360u3: {
      w: ['Fighting destroys lives and money on both sides. So for almost any dispute there is a range of deals, such as a division of land or power, that both sides would prefer to the expected result of war minus its costs. Fearon’s question is what stops leaders from finding or keeping such a deal.',
        'A commitment problem arises when power is shifting. A rising side cannot credibly promise not to demand more later, so the declining side may prefer to fight now while it is still strong. A promise is only as good as the reasons to keep it tomorrow.',
        null,
        'Each side knows its own strength and resolve better than the other does, and each has a reason to exaggerate to get a better deal. Because bluffs are cheap, the other side cannot simply believe them, and war can become a costly way of finding out who was right.',
        'Some issues, such as a holy site, seem impossible to divide. Peacemakers look for creative ways to share: shared management, different rights to different parts, side payments or time-sharing. Often an issue looks indivisible because of how it is framed, not because of its nature.'],
      wj: ['戦えば、どちらの側も命とお金を失う。だから、ほとんどどんな争いにも、土地や権力の分け方のように、両方が戦争の見こみの結果からコストを引いたものよりこのむ取り決めの幅がある。フィアロンの問いは、何が指導者にその取り決めを見つけさせず、守らせないのか、だ。',
        'コミットメント問題は、力がうつりかわるときに起きる。強くなる側は、あとでもっと要求しないとしんじてもらえる約束ができない。だから弱くなる側は、まだ強いうちに今たたかうほうをえらぶかもしれない。約束は、あすそれを守る理由があるときだけたしかだ。',
        null,
        'どちらの側も、自分の強さと決意を相手よりよく知っていて、よりよい取り決めのために大げさに言う理由がある。はったりは安いので、相手はそれをそのまま信じられず、戦争がだれが正しかったかをたしかめる高くつく方法になりうる。',
        '聖地のように、分けられないように見える問題もある。平和をつくる人は、共同の管理、部分ごとにちがう権利、つぐないのお金、時間で分けるなど、分けあうくふうをさがす。問題が分けられないように見えるのは、その性質よりも、語られ方のせいのことが多い。'],
      r: {
        2: ['Two neighbouring countries both claim a river valley. Each believes its army would win easily, and each refuses to show the other its real troop numbers. Talks have broken down. A mediator wants to lower the risk of war. Based on Fearon’s argument, which step fits the cause best?',
          'Arrange ways to share credible information, such as neutral observers or verified data on forces, so that both sides’ expectations about a war move closer together',
          ['Encourage both sides to exaggerate their strength even more', 'Cut all contact so that neither side learns anything', 'Tell both sides privately that they will certainly win'],
          'When both sides are optimistic about war because of private information, each finds fighting better than any offer the other will make. Credible information narrows the gap between their expectations and makes a deal visible. Gartzke adds that because such information is hidden, outsiders cannot predict exactly which disputes will become wars.']
        },
      rj: {
        2: ['となりあう2つの国が、どちらも川の谷を自分のものだと言う。どちらも自分の軍がかんたんに勝つと信じていて、本当の兵の数を相手に見せない。話し合いはとだえた。仲介者は戦争の危険を下げたい。フィアロンの議論にもとづくと、原因にいちばん合う一歩は？',
          '中立の観察者や、たしかめられた兵力のデータのように、しんじられる情報を分けあう方法をととのえ、戦争についての両方の見こみを近づける',
          ['両方に、自分の強さをもっと大げさに言うようすすめる', 'どちらも何も知らないように、すべての連絡を切る', '両方に、ないしょで「きっと勝つ」と言う'],
          'かくれた情報のせいで両方が戦争に楽観的だと、どちらも相手のどんな申し出より戦うほうがよいと考える。しんじられる情報は見こみの差をちぢめ、取り決めを見えるようにする。ガーツキは、そうした情報がかくれているので、外の人はどの争いが戦争になるかを正確には予測できないとつけくわえる。']
        },
      x: [['According to Erik Gartzke, "War Is in the Error Term" (1999), what follows from the rationalist explanation of war?',
          'Because war depends on private information that is unobservable beforehand, even to researchers, we cannot predict in individual cases whether states will go to war, though we can still estimate probabilities',
          ['That every war can be predicted exactly from public data', 'That states never act on purpose', 'That uncertainty plays no role in war'],
          'Gartzke builds on Fearon: if war comes from information that the sides hide, then outsiders cannot see it either. Research can narrow down which states may use force, but anticipating which crises become wars will remain hard. This is why the course speaks of patterns and risks rather than certain predictions.'],
        ['A rising power tells a declining neighbour: "Accept our terms today, and we promise never to ask for more." The neighbour’s leaders still consider attacking first. Based on the commitment problem, what would most help them accept a deal?',
          'A guarantee that makes the promise believable later, such as a third-party guarantee, power-sharing or a step-by-step agreement with monitoring',
          ['A longer speech repeating the promise', 'Hiding the rising power’s growth so that no one notices', 'Telling the neighbour that its fear is irrational'],
          'The problem is not whether the promise is sincere today, but whether the rising side will still want to keep it once it is stronger. Institutions and outside guarantees change tomorrow’s incentives, which words alone cannot do.']],
      xj: [['エリック・ガーツキ「戦争は誤差の項にある」（1999年）によると、戦争の合理的な説明から何が言える？',
          '戦争は、研究者にさえ前もって見えないかくれた情報によるので、1つひとつの場合に国が戦争をするかどうかは予測できない。ただし確率は見つもれる',
          ['どの戦争も公のデータから正確に予測できる', '国は決してわざと行動しない', '不確かさは戦争に何の役もはたさない'],
          'ガーツキはフィアロンの上に考えを組み立てる。戦争が当事者のかくす情報から来るなら、外の人にもそれは見えない。研究は、どの国が力を使いうるかをしぼれるが、どの危機が戦争になるかを前もって知るのはむずかしいままだ。だからこの科目は、確かな予測ではなく、パターンと危険について話す。'],
        ['強くなりつつある国が、弱くなりつつあるとなりの国に言う。「今日わたしたちの条件を受け入れれば、もう何も求めないと約束する」。となりの国の指導者は、それでも先に攻めることを考える。コミットメント問題にもとづくと、取り決めを受け入れるのにいちばん役立つのは？',
          '第三者の保証・権力の分けあい・見張りつきの一歩ずつの合意のように、あとになっても約束を信じられるようにする保証',
          ['約束をくり返す、もっと長い演説', 'だれも気づかないよう、強くなる国の成長をかくすこと', 'となりの国に、その不安は不合理だと言うこと'],
          '問題は、今日の約束が本心かどうかではなく、強くなったあとの側がまだそれを守りたいかどうかだ。制度や外からの保証は、あすの動機を変える。ことばだけではそれはできない。']],
      f: { tm: 'Example: "I applied Fearon’s three causes to a dispute in my student club over who controls the club budget. Private information: each faction claimed more members would quit if it lost, and neither would show its list. Commitment problem: the larger faction was growing, so the smaller one feared any deal would be reopened next year. Indivisibility: both said the treasurer post could not be shared. We tried two fixes: a joint count of active members, and a written rule that the budget split could only change with a two-thirds vote. The treasurer post became two co-treasurers. The dispute ended within a month."',
        tmj: '例：「フィアロンの3つの原因を、サークルの予算をだれがにぎるかという争いにあてはめた。かくれた情報：どちらの派も、負けたらもっと多くのメンバーがやめると言い、名簿を見せなかった。コミットメント問題：大きい派はふえていたので、小さい派は、どんな取り決めも来年また見なおされるとおそれた。分けられなさ：両方が会計係の役は分けられないと言った。2つの手をためした。いっしょに活動中のメンバーを数えることと、予算の分け方は3分の2の賛成でしか変えられないという書いたルールだ。会計係は2人の共同の会計係になった。争いは1か月で終わった。」',
        refs: ['J. D. Fearon (1995), "Rationalist Explanations for War", International Organization 49(3)', 'G. Blainey (1973), The Causes of War, Free Press', 'R. Powell (2006), "War as a Commitment Problem", International Organization 60(1)', 'C. Blattman (2022), Why We Fight: The Roots of War and the Paths to Peace, Viking'] },
      ...RD(src('E. Gartzke (1999), "War Is in the Error Term", International Organization 53(3) (author’s copy)', 'E・ガーツキ「戦争は誤差の項にある」（1999年、著者の写し、英語）', 'https://pages.ucsd.edu/~egartzke/publications/gartzke_io_99.pdf', 90,
          'What is the puzzle of costly war that Gartzke takes from Fearon? Why does private information make war "theoretically indeterminate"? What can researchers still do, and what can they not do?',
          'ガーツキがフィアロンから受けつぐ、高くつく戦争のなぞとは何か。かくれた情報があると、なぜ戦争は「理論の上で決まらない」のか。研究者にまだできることと、できないことは何か。'),
        tb('ip', '14.1', 'What Is Power and How Do We Measure It?', '14-1-what-is-power-and-how-do-we-measure-it', 15,
          'How do political scientists measure military and economic power? Why is power hard to measure exactly, and how could misjudging power lead to war?',
          '政治学者は軍事力と経済力をどうはかるか。力を正確にはかるのはなぜむずかしく、力を見あやまることはどう戦争につながりうるか。')),
      px: [['Why should a deal usually beat war?', 'Fighting destroys what could have been divided.', 'Costs.'],
        ['Name Fearon’s three causes of war between rational states.', 'Private information with incentives to bluff, commitment problems, and issue indivisibility.', 'Three.'],
        ['What is the commitment problem?', 'With shifting power, a side cannot credibly promise to keep a deal later.', 'Tomorrow.'],
        ['What helps against hidden information?', 'Sharing credible information and allowing observers.', 'Transparency.'],
        ['What did Gartzke conclude?', 'Because war depends on hidden information, individual wars cannot be predicted exactly.', 'Error term.'],
        ['What helps with seemingly indivisible issues?', 'Creative ways to share, such as joint management.', 'Reframe.']],
      pxj: [['なぜふつうは取り決めが戦争にまさる？', '戦いは分けられたはずのものをこわすから。', 'コスト。'],
        ['合理的な国どうしの戦争について、フィアロンの3つの原因をあげよ。', 'はったりの動機があるかくれた情報、コミットメント問題、問題の分けられなさ。', '3つ。'],
        ['コミットメント問題とは？', '力がうつりかわるとき、取り決めをあとまで守るとしんじてもらえる約束ができないこと。', 'あす。'],
        ['かくれた情報に効くのは？', 'しんじられる情報を分けあい、観察者を受け入れること。', '透明さ。'],
        ['ガーツキの結論は？', '戦争はかくれた情報によるので、1つひとつの戦争は正確には予測できない。', '誤差の項。'],
        ['分けられないように見える問題に効くのは？', '共同の管理など、分けあうくふう。', '語りなおす。']]
    },
    las360u4: {
      w: ['In a world with no higher authority, states arm for safety, but one state’s defense can look like a threat to its neighbour, who arms in turn. Both spend more and feel less safe, though neither wanted conflict. The OpenStax text calls this a security dilemma: policies meant for one’s own safety appear aggressive to others.',
        null,
        'The 1963 Memorandum of Understanding set up a direct communications link between Washington and Moscow for use in emergencies. In 1971 the two countries agreed to make primary use of that link to notify each other of accidents or unexplained incidents that could be mistaken for an attack.',
        'In 1906 Britain launched HMS Dreadnought, a battleship so advanced that it made older ships outdated. Germany built its own, Britain built more, and the race fed fear and mistrust on both sides before 1914. Each step made sense alone; together they made both sides less safe.',
        'Jervis argued that the dilemma is worst when attack has the advantage, because striking first pays, and when defensive and offensive weapons look the same, because no one can tell what the other intends. Both conditions make fear reasonable and arms races likely.'],
      wj: ['上に権威のない世界では、国は安全のために軍備をもつ。しかし、ある国の守りは、となりの国にはおどしに見え、となりも軍備をもつ。両方がもっとお金を使い、もっと不安になる。どちらも争いをのぞんでいないのにだ。OpenStax の教科書はこれを安全保障のジレンマとよぶ。自分の安全のための政策が、ほかの国には攻撃的に見えるのだ。',
        null,
        '1963年の覚書は、緊急のときに使う、ワシントンとモスクワをむすぶ直通の通信線をつくった。1971年、両国は、攻撃とまちがえられうる事故や、わけのわからない出来事を知らせるのに、おもにその通信線を使うと合意した。',
        '1906年、イギリスは、古い船を時代おくれにするほど進んだ戦艦ドレッドノートを進水させた。ドイツも自分の戦艦をつくり、イギリスはもっとつくり、競争は1914年の前の両方の不安と不信を大きくした。1歩ずつは筋が通っていたが、あわせると両方の安全が下がった。',
        'ジャーヴィスは、攻撃が有利なとき（先に打つと得をする）と、守りの武器と攻めの武器が同じに見えるとき（相手の意図がわからない）に、ジレンマはいちばん悪くなると論じた。どちらの条件も、不安をもっともなものにし、軍拡競争を起こしやすくする。'],
      r: {
        1: ['Two neighbouring countries keep staging large military exercises near their shared border, and each side reads the other’s exercises as preparation for invasion. A regional organisation wants to lower the danger without asking either side to disarm. Based on Jervis and the Stockholm Document, which package is best?',
          'Announce exercises well in advance, exchange an annual calendar of military activities, invite observers and allow inspections, so that intentions can be seen clearly',
          ['Keep all exercises secret so that the other side cannot copy them', 'Hold exercises without warning to show strength', 'Stop all communication until one side backs down'],
          'Jervis showed that the dilemma softens when weapons and intentions can be seen clearly. The 1986 Stockholm Document turned this into rules: prior notification of certain military activities 42 days in advance, an annual calendar, observers and on-site inspection. Transparency does not end disagreement, but it reduces the chance that fear alone creates a war.']
        },
      rj: {
        1: ['となりあう2つの国が、共通の国境の近くで大きな軍事演習をくり返し、どちらも相手の演習を侵攻の準備だと読む。地域の機関は、どちらにも軍備をへらせと言わずに、危険を下げたい。ジャーヴィスとストックホルム文書にもとづくと、いちばんよい組み合わせは？',
          '演習をずっと前に知らせ、軍事活動の年間の予定表を交換し、観察者をまねき、査察を受け入れて、意図がはっきり見えるようにする',
          ['相手がまねできないよう、演習をすべてひみつにする', '強さを見せるため、予告なしに演習をする', '一方が引くまで、すべての連絡を止める'],
          'ジャーヴィスは、武器と意図がはっきり見えるとき、ジレンマはやわらぐことを示した。1986年のストックホルム文書はそれをルールにした。ある種の軍事活動を42日前に知らせること、年間の予定表、観察者、現地の査察だ。透明さは意見のちがいをなくさないが、不安だけで戦争が起きる見こみを下げる。']
        },
      x: [['According to the Document of the Stockholm Conference (1986), which confidence- and security-building measures did the participating states agree on?',
          'Prior notification of certain military activities, normally 42 days in advance, an annual calendar of such activities, invitations to observers (up to two from each state) and on-site inspections',
          ['A promise to abolish all armies within a year', 'A rule that only one state may hold exercises', 'A ban on all communication between militaries'],
          'The Stockholm Conference ran from 1984 to 1986 during the Cold War. Its measures did not reduce weapons; they made military activity predictable and visible, which is exactly the remedy Jervis recommended for the security dilemma.'],
        ['A defence ministry plans to buy a new missile that could be used either to defend its coast or to strike deep into a neighbour’s territory. Based on Jervis, which option would make the security dilemma less dangerous?',
          'Choose clearly defensive systems where possible, and explain their range and purpose openly to the neighbour',
          ['Choose the dual-use missile and keep its range secret', 'Buy as many offensive weapons as possible so that attack has the advantage', 'Refuse to say anything about any weapon'],
          'The dilemma is worse when offensive and defensive weapons look the same and when attack has the advantage. Weapons that can only defend, together with openness about them, let a neighbour see that the purchase is not a threat.']],
      xj: [['ストックホルム会議の文書（1986年）によると、参加した国々は、どの信頼と安全をきずく措置に合意した？',
          'ある種の軍事活動をふつう42日前に知らせること、その年間の予定表、観察者をまねくこと（各国から2人まで）、現地の査察',
          ['1年以内にすべての軍をなくす約束', '1つの国だけが演習できるというルール', '軍どうしのすべての連絡の禁止'],
          'ストックホルム会議は冷戦のさなか、1984年から1986年まで開かれた。その措置は武器をへらさなかったが、軍事活動を予測でき、見えるものにした。これはジャーヴィスが安全保障のジレンマにすすめた手当てそのものだ。'],
        ['ある国防省が、海岸を守るのにも、となりの国の奥深くを攻めるのにも使える新しいミサイルを買おうとしている。ジャーヴィスにもとづくと、安全保障のジレンマを危なくしない選び方は？',
          'できるだけはっきり守りのための仕組みをえらび、その射程と目的をとなりの国にひらいて説明する',
          ['両方に使えるミサイルをえらび、射程をひみつにする', '攻撃が有利になるよう、攻めの武器をできるだけ多く買う', 'どの武器についても何も言わない'],
          '攻めと守りの武器が同じに見え、攻撃が有利なとき、ジレンマは悪くなる。守りにしか使えない武器と、それについての率直さは、となりの国に、買い物がおどしではないことを見せる。']],
      f: { tm: 'Example: "I looked for a security dilemma in everyday life. In my apartment building, one family installed a camera pointing at the shared hallway for safety. The family next door felt watched and installed their own camera pointing back. Both families now complain that the hallway feels hostile. Using Jervis, the problem is that a defensive camera looks the same as surveillance. My proposal at the residents’ meeting: agree that cameras point only at each family’s own door, post a notice explaining what is recorded, and keep the footage for seven days. That makes intentions visible."',
        tmj: '例：「ふだんの暮らしの中に安全保障のジレンマをさがした。わたしのマンションで、ある家族が安全のため、共用のろうかに向けてカメラをつけた。となりの家族は見はられていると感じ、自分たちもカメラを向けかえしてつけた。いまは両方の家族が、ろうかの空気がとげとげしいと不満を言う。ジャーヴィスで言えば、問題は、守りのためのカメラが見はりと同じに見えることだ。住民の集まりでの提案：カメラはそれぞれの家のドアだけに向け、何を記録するかを知らせる紙をはり、映像は7日だけのこす。そうすれば意図が見える。」',
        refs: ['J. H. Herz (1950), "Idealist Internationalism and the Security Dilemma", World Politics 2(2)', 'R. Jervis (1978), "Cooperation under the Security Dilemma", World Politics 30(2)', 'R. Jervis (1976), Perception and Misperception in International Politics, Princeton University Press', 'R. K. Massie (1991), Dreadnought: Britain, Germany, and the Coming of the Great War, Random House'] },
      ...RD(src('Memorandum of Understanding between the United States and the Soviet Union Regarding the Establishment of a Direct Communications Link (20 June 1963), Avalon Project, Yale Law School', '米ソの直通の通信線をつくる覚書（1963年6月20日、イェール大学ロースクールのアヴァロン・プロジェクト、英語）', AV + 'sov003.asp', 5,
          'What does the hotline consist of, and for what situations is it meant?',
          'ホットラインは何でできていて、どんなときのためのものか。'),
        src('Agreement on Measures to Reduce the Risk of Outbreak of Nuclear War between the United States and the Soviet Union (30 September 1971), Avalon Project', '米ソの核戦争の危険をへらす措置の協定（1971年9月30日、アヴァロン・プロジェクト、英語）', AV + 'sov001.asp', 7,
          'What must each side do if an accidental or unauthorized incident could cause nuclear war? Why does the agreement insist on using the direct link?',
          '核戦争を起こしうる事故や、許されていない出来事が起きたら、それぞれの側は何をしなければならないか。協定はなぜ直通の通信線を使うことを強くもとめるのか。'),
        src('Document of the Stockholm Conference on Confidence- and Security-Building Measures and Disarmament in Europe (19 September 1986), University of Minnesota Human Rights Library', '欧州の信頼と安全をきずく措置と軍縮についてのストックホルム会議の文書（1986年9月19日、ミネソタ大学人権図書館、英語）', 'https://hrlibrary.umn.edu/osce/basics/stkhlm86.htm', 50,
          'Which military activities must be notified, how far in advance, and what information is required? How do observation and inspection work? Which parts most directly answer the security dilemma?',
          'どの軍事活動を、どれだけ前に、どんな情報とともに知らせなければならないか。観察と査察はどう行われるか。どの部分が安全保障のジレンマにいちばんじかに答えているか。'),
        tb('ip', '14.5', 'The Realist Worldview', '14-5-the-realist-worldview', 17,
          'What do realists assume about states and the international system? Find the passage on the security dilemma and explain it in your own words with an example.',
          '現実主義者は、国と国際システムについて何を前提にするか。安全保障のジレンマの部分を見つけ、例をあげて自分のことばで説明しよう。'),
        qp('ip', 14, 'rq', 'Answer five review questions on international relations. Then list two confidence-building measures from this lecture and say which cause of fear each one addresses.', '国際関係の復習問題を5つ解こう。つぎに、この講の信頼をきずく措置を2つあげ、それぞれがどの不安の原因に答えるか書こう。')),
      px: [['What is the security dilemma?', 'One side’s defense looks like a threat, so both arm and both feel less safe.', 'Spiral.'],
        ['Who named the security dilemma in 1950?', 'John Herz.', 'No higher authority.'],
        ['When is the dilemma worse, according to Jervis?', 'When attack has the advantage and offensive and defensive weapons look alike.', 'Offense.'],
        ['What started the Anglo-German naval race?', 'Britain’s HMS Dreadnought in 1906.', 'Battleship.'],
        ['What was the 1963 hotline for?', 'Direct communication so that accidents are not mistaken for attacks.', 'Washington–Moscow.'],
        ['How far ahead does the Stockholm Document require notice of certain exercises?', '42 days.', 'Transparency.']],
      pxj: [['安全保障のジレンマとは？', '一方の守りがおどしに見え、両方が軍備をもち、両方が不安になること。', 'らせん。'],
        ['1950年に安全保障のジレンマと名づけたのは？', 'ジョン・ハーツ。', '上の権威なし。'],
        ['ジャーヴィスによると、ジレンマが悪くなるのはいつ？', '攻撃が有利で、攻めと守りの武器が同じに見えるとき。', '攻め。'],
        ['英独の海軍の競争を始めたのは？', '1906年のイギリスの戦艦ドレッドノート。', '戦艦。'],
        ['1963年のホットラインは何のため？', '事故が攻撃とまちがえられないよう、じかに連絡するため。', 'ワシントンとモスクワ。'],
        ['ストックホルム文書は、ある種の演習を何日前に知らせるよう求める？', '42日前。', '透明さ。']]
    },
    las360u5: {
      w: ['Deterrence is the idea that no one will attack because the answer would be unbearable. During the Cold War it rested on the threat of nuclear retaliation. It can prevent deliberate war, but it depends on people and machines working perfectly, and it does nothing against accidents and false alarms.',
        null,
        'The world’s nuclear stockpile peaked at about 70,000 warheads in 1986 and has fallen to about 12,000. Arms control treaties and the end of the Cold War made the cut possible. Article VI of the NPT commits its parties to negotiate in good faith on ending the arms race and on disarmament, which is why reductions are also a legal promise, not only a choice.',
        null,
        'The Soviet satellites had mistaken sunlight reflecting off high clouds for the flash of missile launches. Machines can be fooled by ordinary nature, which is why early-warning systems need human judgment and time to check before anyone acts.'],
      wj: ['抑止とは、答えがたえられないものになるので、だれも攻撃しないという考えだ。冷戦では、核の報復のおどしにもとづいていた。わざと始める戦争はふせげるが、人と機械が完全に動くことにたより、事故やまちがった警報にはまったく効かない。',
        null,
        '世界の核弾頭は1986年に約7万発でいちばん多く、いまは約1万2000発に減った。軍備管理の条約と冷戦の終わりが、その削減を可能にした。核兵器不拡散条約（NPT）の第6条は、締約国に、軍拡競争を止め軍縮を進める交渉を誠実に行うことを約束させる。だから削減は選択であるだけでなく、法の約束でもある。',
        null,
        'ソ連の衛星は、高い雲に反射した日光を、ミサイルの発射の光とまちがえた。機械はふつうの自然にもだまされる。だから早期警戒の仕組みには、だれかが動く前に、人の判断とたしかめる時間が要る。'],
      r: {
        1: ['An early-warning officer’s screen suddenly shows a single enemy missile launch. The rules say to report an attack at once, which could trigger a counterattack within minutes. Based on the 1983 Petrov case, what should a well-designed system allow the officer to do?',
          'Check the alarm against other evidence, such as whether the pattern makes sense and whether other sensors confirm it, before reporting it as a real attack',
          ['Report a full attack immediately without checking, since machines are never wrong', 'Switch off the system so that no alarm can ever be reported', 'Launch a counterattack personally to save time'],
          'Petrov judged that a real first strike would involve hundreds of missiles, not five, and reported a false alarm; sunlight on high clouds had fooled the satellites. The lesson is about design: give people the time, information and authority to question a machine, so that one error does not start a war.'],
        3: ['A company is designing the control system for a very dangerous machine that could cause a disaster if switched on by mistake or in anger. Based on the B-59 story, which rule is wisest?',
          'Require the agreement of several responsible people before the machine can be activated, so that one person’s fear or anger is not enough',
          ['Let any one operator switch it on alone, to save time', 'Hide the switch so that no one knows who can use it', 'Remove all communication with the head office during a crisis'],
          'According to later accounts, launching B-59’s nuclear torpedo needed the agreement of three officers, and Vasili Arkhipov refused. The National Security Archive notes that the submarine was cut off from Moscow and under heavy pressure. Rules that require several people to agree are a simple way to protect against panic and error.']
        },
      rj: {
        1: ['早期警戒の担当者の画面に、とつぜん敵のミサイルの発射が1つ出る。ルールでは、すぐに攻撃を報告しなければならず、それは数分で反撃を始めうる。1983年のペトロフの例にもとづくと、よくつくられた仕組みは担当者に何をさせるべき？',
          '本当の攻撃として報告する前に、パターンが筋が通っているか、ほかのセンサーもたしかめているかなど、ほかの証拠と警報をつきあわせる',
          ['機械は決してまちがえないので、たしかめずにすぐ全面攻撃を報告する', 'どんな警報も報告されないよう、仕組みを止める', '時間をかせぐため、自分で反撃する'],
          'ペトロフは、本当の先制攻撃なら5発ではなく何百発になると判断し、まちがった警報だと報告した。高い雲に当たった日光が衛星をだましていた。教訓は仕組みのつくり方にある。人に、機械をうたがう時間・情報・権限をあたえれば、1つのまちがいが戦争を始めない。'],
        3: ['ある会社が、まちがえたり、かっとなったりしてスイッチを入れると大きな災害を起こしうる、とても危ない機械の制御の仕組みをつくっている。B-59 の話にもとづくと、いちばん賢いルールは？',
          '機械を動かす前に、責任ある何人かの同意を必要にして、1人の不安や怒りだけでは足りないようにする',
          ['時間をかせぐため、どの操作員も1人でスイッチを入れられるようにする', 'だれが使えるかだれにもわからないよう、スイッチをかくす', '危機のときは本社との連絡をすべて切る'],
          'のちの証言によると、B-59 の核魚雷を発射するには3人の士官の同意が要り、ヴァシーリー・アルヒーポフはことわった。国家安全保障アーカイブは、潜水艦がモスクワと連絡がとれず、強いおいつめられた状態にあったと書く。何人かの同意を必要にするルールは、パニックやまちがいをふせぐかんたんな方法だ。']
        },
      x: [['According to the National Security Archive’s briefing book "The Underwater Cuban Missile Crisis at 60" (2022), what is known about the B-59 incident?',
          'Four Soviet submarines each carried one nuclear-armed torpedo; on 27 October 1962 B-59’s captain, Valentin Savitsky, came close to using his, and Arkhipov, who was on board, helped him avoid that decision. The story stayed secret until a 1995 newspaper article',
          ['The Americans knew about the nuclear torpedoes at the time and asked the submarines to fire', 'No Soviet submarine carried nuclear weapons', 'Arkhipov ordered the torpedo to be launched'],
          'The archive publishes Arkhipov’s 1997 conference presentation, which "implicitly confirms" the near-launch while avoiding the word "nuclear". The editors also warn about sensationalist accounts, a reminder to read close calls from the documents, not from legends.'],
        ['According to the Treaty on the Non-Proliferation of Nuclear Weapons (1968, in force 1970), what do the nuclear-weapon states promise in Article VI?',
          'To pursue negotiations in good faith on effective measures to end the nuclear arms race at an early date and on nuclear disarmament, and on a treaty on general and complete disarmament',
          ['To give nuclear weapons to any state that asks', 'To keep their arsenals at the 1968 level forever', 'To leave the United Nations'],
          'The NPT is a bargain: states without nuclear weapons promise not to acquire them (Article II), all parties may use nuclear energy peacefully (Article IV), and nuclear-weapon states promise to work toward disarmament (Article VI). Debates about whether Article VI is being kept continue at every review conference.']],
      xj: [['国家安全保障アーカイブの資料集「海の中のキューバ危機から60年」（2022年）によると、B-59 の出来事について何がわかっている？',
          'ソ連の4隻の潜水艦は、それぞれ核の魚雷を1本つんでいた。1962年10月27日、B-59 の艦長ヴァレンチン・サヴィツキーはそれを使う寸前までいき、乗っていたアルヒーポフが、その決定をさけるのを助けた。この話は1995年の新聞の記事までひみつだった',
          ['アメリカ側は当時、核魚雷のことを知っていて、潜水艦に撃てと言った', 'ソ連の潜水艦は核兵器をまったくつんでいなかった', 'アルヒーポフが魚雷の発射を命じた'],
          'アーカイブは、アルヒーポフの1997年の会議での発表をのせる。それは「核」ということばをさけながら、発射の寸前だったことを「それとなくみとめている」。編集者は、話を大きくした記事にも注意をうながす。危機一髪の出来事は、伝説ではなく文書から読もう、という注意だ。'],
        ['核兵器不拡散条約（1968年、1970年発効）の第6条で、核兵器をもつ国は何を約束する？',
          '核の軍拡競争を早く止める効果的な措置と、核軍縮、そして全面的で完全な軍縮の条約について、誠実に交渉すること',
          ['もとめるどの国にも核兵器をわたすこと', '核兵器を永遠に1968年の水準にたもつこと', '国際連合をぬけること'],
          'NPT は取引だ。核兵器をもたない国はそれを手に入れないと約束し（第2条）、すべての締約国は原子力を平和に使え（第4条）、核兵器をもつ国は軍縮に向けて努力すると約束する（第6条）。第6条が守られているかどうかの議論は、毎回の再検討会議でつづいている。']],
      f: { tm: 'Example: "I studied a close call from the documents, not from a film. In the National Security Archive briefing book on B-59, I read that the submarine was out of contact with Moscow and under practice depth charges, and that Arkhipov’s own 1997 account avoids the word ‘nuclear’. I listed three safeguards that mattered: a rule that needed several officers to agree, one officer willing to say no, and the decision to surface and communicate. Then I compared it with the 1983 Petrov case: there, the safeguard was one officer’s judgment that five missiles did not fit an attack pattern. In both, a person had time to doubt."',
        tmj: '例：「映画ではなく文書から、危機一髪の出来事を調べた。国家安全保障アーカイブの B-59 の資料集で、潜水艦がモスクワと連絡がとれず、練習用の爆雷を受けていたこと、アルヒーポフ自身の1997年の話が『核』ということばをさけていることを読んだ。大事だった3つの安全装置をあげた。何人かの士官の同意が要るルール、いいえと言う士官が1人いたこと、浮上して連絡すると決めたことだ。つぎに1983年のペトロフの例とくらべた。そこでの安全装置は、5発のミサイルは攻撃のパターンに合わないという1人の判断だった。どちらでも、人にうたがう時間があった。」',
        refs: ['T. C. Schelling (1966), Arms and Influence, Yale University Press', 'S. D. Sagan (1993), The Limits of Safety: Organizations, Accidents, and Nuclear Weapons, Princeton University Press', 'D. E. Hoffman (2009), The Dead Hand, Doubleday', 'H. M. Kristensen, M. Korda and others, "Status of World Nuclear Forces", Federation of American Scientists (updated yearly)'] },
      ...RD(src('S. Savranskaya, ed. (2022), "The Underwater Cuban Missile Crisis at 60", National Security Archive Briefing Book No. 808', 'S・サヴランスカヤ編「海の中のキューバ危機から60年」（2022年、国家安全保障アーカイブ、英語）', 'https://nsarchive.gwu.edu/briefing-book/russia-programs/2022-10-03/soviet-submarines-nuclear-torpedoes-cuban-missile-crisis', 40,
          'What were the four submarines carrying and why? What happened on B-59 on 27 October 1962, according to the documents? How does Arkhipov’s own account differ from popular stories?',
          '4隻の潜水艦は何を、なぜつんでいたか。文書によると、1962年10月27日に B-59 で何が起きたか。アルヒーポフ自身の話は、よく知られた話とどうちがうか。'),
        src('Treaty on the Non-Proliferation of Nuclear Weapons (1968), full text, United Nations', '核兵器不拡散条約（1968年、全文、国際連合、英語）', 'https://www.un.org/en/conf/npt/2005/npttreaty.html', 15,
          'What does each group of states promise in Articles I, II, IV and VI? Why might a state without nuclear weapons accept this bargain?',
          '第1・2・4・6条で、それぞれの国のグループは何を約束するか。核兵器をもたない国は、なぜこの取引を受け入れるのだろうか。'),
        tb('ip', '14.4', 'Using Levels of Analysis to Understand Conflict', '14-4-using-levels-of-analysis-to-understand-conflict', 15,
          'How does the section use the Cuban Missile Crisis to explain the individual, state and global levels of analysis? At which level do the Arkhipov and Petrov stories belong?',
          'この節はキューバ危機を使って、個人・国家・世界の分析のレベルをどう説明するか。アルヒーポフとペトロフの話は、どのレベルに入るか。'),
        tb('wh', '14.1', 'The Cold War Begins', '14-1-the-cold-war-begins', 25,
          'How did the Cold War begin, and how did the nuclear arms race develop after 1945? Find one moment when a crisis could have become a war.',
          '冷戦はどう始まり、1945年のあと核の軍拡競争はどう進んだか。危機が戦争になりえた瞬間を1つ見つけよう。')),
      px: [['What is deterrence?', 'The idea that no one attacks because the answer would be unbearable.', 'Threat.'],
        ['Why did Petrov judge the 1983 alarm false?', 'A real first strike would use hundreds of missiles, not five.', 'Pattern.'],
        ['What had fooled the satellites?', 'Sunlight on high clouds.', 'Nature.'],
        ['What did Arkhipov do on B-59?', 'He helped the captain avoid launching a nuclear torpedo.', '27 October 1962.'],
        ['What does NPT Article VI require?', 'Negotiations in good faith on ending the arms race and on disarmament.', 'Bargain.'],
        ['How has the global stockpile changed since 1986?', 'From about 70,000 to about 12,000 warheads.', 'Still enough.']],
      pxj: [['抑止とは？', '答えがたえられないので、だれも攻撃しないという考え。', 'おどし。'],
        ['ペトロフはなぜ1983年の警報をまちがいと判断した？', '本当の先制攻撃なら5発ではなく何百発を使うから。', 'パターン。'],
        ['衛星をだましたものは？', '高い雲に当たった日光。', '自然。'],
        ['アルヒーポフは B-59 で何をした？', '艦長が核魚雷を撃つのをさけるのを助けた。', '1962年10月27日。'],
        ['NPT 第6条は何をもとめる？', '軍拡競争を止めることと軍縮についての誠実な交渉。', '取引。'],
        ['1986年から世界の核弾頭はどう変わった？', '約7万発から約1万2000発へ。', 'まだ十分多い。']]
    },
    las360u6: {
      w: ['Tit for tat cooperates on the first move and then does whatever the other player did on the previous move. Axelrod called it a strategy of simple reciprocity. It was the shortest program in the tournament, entered by Anatol Rapoport.',
        'The shadow of the future is the weight players give to meeting again. When it is long, the gains from cooperating many times outweigh the one-time gain from cheating, so cooperation can pay even between rivals. Axelrod notes that making interactions more frequent and durable lengthens the shadow.',
        'Commanders broke the live-and-let-live system by rotating units, so that opponents no longer faced each other for long, and by ordering raids, which forced fighting that the other side would answer. Both changes shortened the shadow of the future.',
        'In a single round, defecting always pays more for you, whatever the other does: if the other cooperates you gain more, and if the other defects you lose less. Yet if both defect, both do worse than if both had cooperated. That is the dilemma.',
        null],
      wj: ['しっぺ返しは、最初は協力し、そのあとは相手が前の回にしたことをそのままする。アクセルロッドはこれを、単純なお返しの戦略とよんだ。大会でいちばん短いプログラムで、アナトール・ラパポートが出した。',
        '未来の影とは、また会うことを、プレイヤーがどれだけ重く見るかだ。それが長いと、何回も協力する得が、1回だけ裏切る得より大きくなり、ライバルどうしでも協力が引き合う。アクセルロッドは、やりとりをひんぱんで長つづきするものにすると、影が長くなると書く。',
        '指揮官は、部隊をいれかえて相手と長く向き合わないようにし、襲撃を命じて相手が反撃する戦いを起こさせ、「生きよ、生かせ」の仕組みをこわした。どちらも未来の影を短くした。',
        '1回だけなら、相手が何をしても、裏切るほうがいつも自分の得が大きい。相手が協力すればもっと得をし、相手が裏切れば損が少ない。けれども両方が裏切ると、両方が協力したときより、両方とも悪くなる。それがジレンマだ。',
        null],
      r: {
        4: ['Two neighbouring farms share an irrigation ditch. For years they have taken turns, but last week Farm B took extra water once. Farm A answered by taking extra water the next day. Now Farm B is back to taking its normal share. Based on Axelrod’s findings, what should Farm A do next?',
          'Return to taking its normal share, since Farm B has returned to cooperating; being forgiving after answering keeps cooperation going',
          ['Keep taking extra water forever to punish Farm B', 'Take extra water every day without reason, so as to be first', 'Stop talking to Farm B and act at random'],
          'Successful strategies in Axelrod’s tournaments were nice, provocable, forgiving and clear. Farm A has already been provocable by answering the defection; staying angry would start an endless cycle of retaliation. Returning to cooperation once the other does is what made tit for tat succeed.']
        },
      rj: {
        4: ['となりあう2つの農場が、1本の用水路を分けあっている。何年も交代で使ってきたが、先週、B 農場が一度だけ多く水をとった。A 農場は次の日に多く水をとってこたえた。いま B 農場はいつもの分にもどっている。アクセルロッドの結果にもとづくと、A 農場は次に何をするべき？',
          'B 農場が協力にもどったので、自分もいつもの分にもどる。こたえたあとにゆるすことが、協力をつづけさせる',
          ['B 農場をこらしめるため、ずっと多く水をとりつづける', '先手をとるため、わけもなく毎日多く水をとる', 'B 農場と話すのをやめ、でたらめに動く'],
          'アクセルロッドの大会でうまくいった戦略は、やさしく、こたえ、ゆるし、わかりやすかった。A 農場は裏切りにこたえて、もうこたえる力を見せた。おこりつづけると、終わらない仕返しのくり返しが始まる。相手が協力にもどったら自分ももどることが、しっぺ返しを成功させたことだ。']
        },
      x: [['According to Robert Axelrod, "The Evolution of Cooperation" (as reprinted in Breakthrough, 1988), which four properties tend to make a strategy successful in the repeated Prisoner’s Dilemma?',
          'Avoiding unnecessary conflict by cooperating as long as the other does, provocability in the face of an uncalled-for defection, forgiveness after responding, and clarity so that others can recognize the pattern',
          ['Secrecy, surprise, speed and size', 'Always defecting, never forgiving, being unpredictable and threatening', 'Cooperating no matter what, never answering, and hiding one’s moves'],
          'Axelrod summarizes the tournaments: a strategy of simple reciprocity won both rounds, even though entrants in the second round knew the first results. He then shows the same logic in the "live and let live" system of the First World War trenches, where small units cooperated tacitly against the orders of their own commanders.'],
        ['According to Steven Kuhn’s entry "Prisoner’s Dilemma" in the Stanford Encyclopedia of Philosophy, why does the logic change when the game is repeated an indefinite number of times rather than a known, finite number?',
          'With a known last round, defection in the last round can unravel cooperation backwards, but when players do not know when the game will end, conditional strategies such as tit for tat can sustain cooperation',
          ['Repetition never changes anything', 'In repeated games cooperation becomes impossible', 'Players are forced by law to cooperate in repeated games'],
          'The entry explains that if both players know the exact last round, the backward induction argument suggests defecting throughout, while indefinite iteration, where the future always casts a shadow, allows many cooperative equilibria. This is the formal version of Axelrod’s "shadow of the future".']],
      xj: [['ロバート・アクセルロッド「協力の進化」（1988年の『ブレイクスルー』に再録）によると、くり返しの囚人のジレンマで戦略をうまくいかせやすい4つの性質は？',
          '相手が協力するかぎり協力して、いらない争いをさけること、理由のない裏切りにはこたえること、こたえたあとはゆるすこと、ほかの人がパターンを見分けられるわかりやすさ',
          ['ひみつ・不意打ち・速さ・大きさ', 'いつも裏切り、決してゆるさず、予測できず、おどすこと', '何があっても協力し、決してこたえず、自分の手をかくすこと'],
          'アクセルロッドは大会をまとめる。2回目の参加者は1回目の結果を知っていたのに、単純なお返しの戦略が両方の回で勝った。そして同じ論理を、第一次世界大戦の塹壕の「生きよ、生かせ」の仕組みに見る。そこでは小さな部隊が、自分の上官の命令にそむいて、ことばなしに協力した。'],
        ['スタンフォード哲学百科事典のスティーヴン・クーンの項目「囚人のジレンマ」によると、決まった回数ではなく、いつ終わるかわからない回数くり返すと、なぜ論理が変わる？',
          '最後の回がわかっていると、最後の回の裏切りから協力がうしろ向きにほどけうるが、いつ終わるかわからないと、しっぺ返しのような条件つきの戦略が協力をささえられる',
          ['くり返しは何も変えない', 'くり返しのゲームでは協力はできなくなる', 'くり返しのゲームでは、法によって協力させられる'],
          '項目は、両方が最後の回を正確に知っていれば、うしろ向きの推論はずっと裏切ることをすすめるが、いつも未来が影を落とす終わりの見えないくり返しでは、多くの協力のつりあいがありうると説明する。これはアクセルロッドの「未来の影」の、形式の上の言い方だ。']],
      f: { tm: 'Example: "I played 20 rounds of a cooperate-or-defect game with three classmates, using coins as points (both cooperate: 3 each; one defects: 5 and 0; both defect: 1 each). Against a classmate who always defected I ended with 19 points; against a tit-for-tat player, 60; against a random player, 41. When we announced in round 15 that round 20 would be the last, two players began defecting in round 19, as the Stanford Encyclopedia’s discussion of finite games predicts. Cooperation held best when no one knew when the game would end."',
        tmj: '例：「協力か裏切りかのゲームを、3人のクラスメートと20回ずつ、コインを点にしてやった（両方協力：3点ずつ、一方が裏切る：5点と0点、両方裏切る：1点ずつ）。いつも裏切る人とは19点、しっぺ返しの人とは60点、でたらめな人とは41点だった。15回目に『20回目で終わり』と知らせると、2人が19回目から裏切りはじめた。スタンフォード哲学百科事典の、回数が決まったゲームの説明のとおりだ。いつ終わるかだれも知らないとき、協力がいちばん長くつづいた。」',
        refs: ['R. Axelrod (1984), The Evolution of Cooperation, Basic Books', 'R. Axelrod and W. D. Hamilton (1981), "The Evolution of Cooperation", Science 211', 'R. Axelrod (1980), "Effective Choice in the Prisoner’s Dilemma", Journal of Conflict Resolution 24(1)', 'T. Ashworth (1980), Trench Warfare 1914–1918: The Live and Let Live System, Macmillan'] },
      ...RD(src('R. Axelrod, "The Evolution of Cooperation", in A. Gromyko and M. Hellman, eds. (1988), Breakthrough: Emerging New Thinking (reprint hosted by Stanford University)', 'R・アクセルロッド「協力の進化」（1988年『ブレイクスルー』所収、スタンフォード大学の写し、英語）', 'https://ee.stanford.edu/~hellman/Breakthrough/book/pdfs/axelrod.pdf', 20,
          'How does Axelrod set up the Prisoner’s Dilemma? Which strategy won and why? How did the "live and let live" system work in the trenches, and what lessons does Axelrod draw for relations between rival nations?',
          'アクセルロッドは囚人のジレンマをどう組み立てるか。どの戦略がなぜ勝ったか。塹壕の「生きよ、生かせ」の仕組みはどう働き、アクセルロッドはライバルの国どうしの関係にどんな教訓を引き出すか。'),
        src('S. Kuhn, "Prisoner’s Dilemma", Stanford Encyclopedia of Philosophy (revised 2025), sections 1, 5, 11, 13 and 14', 'S・クーン「囚人のジレンマ」（スタンフォード哲学百科事典、英語）の第1・5・11・13・14節', 'https://plato.stanford.edu/entries/prisoner-dilemma/', 60,
          'What makes a game a Prisoner’s Dilemma? How do many-player versions model tragedies of the commons? Why does finite iteration differ from infinite and indefinite iteration?',
          'ゲームを囚人のジレンマにするのは何か。たくさんのプレイヤーの形は、共有地の悲劇をどう表すか。決まった回数のくり返しは、なぜ終わりのない・終わりのわからないくり返しとちがうのか。'),
        tb('pe', '10.2', 'Oligopoly', '10-2-oligopoly', 25,
          'Read the part on the prisoner’s dilemma and on collusion among firms. Why do cartels tend to break down, and what does this have in common with arms races?',
          '囚人のジレンマと会社どうしの談合の部分を読もう。カルテルはなぜくずれやすいのか。それは軍拡競争と何が共通しているか。'),
        qp('pe', 10, 'ct', 'Answer two critical thinking questions on oligopoly. Then draw a payoff table for two countries deciding whether to build new weapons, and explain why both might build even though both would prefer not to.', '寡占についての考える問いを2つ解こう。つぎに、新しい武器をつくるかどうか決める2つの国の利得の表をかき、両方ともつくらないほうがよいのに、なぜ両方がつくりうるのか説明しよう。')),
      px: [['What does tit for tat do?', 'Cooperates first, then copies the other player’s last move.', 'Reciprocity.'],
        ['Who entered tit for tat?', 'Anatol Rapoport.', 'Shortest program.'],
        ['What is the shadow of the future?', 'The expectation of meeting again, which makes cooperation pay.', 'Repetition.'],
        ['Name the four properties of successful strategies.', 'Nice, provocable, forgiving and clear.', 'Four.'],
        ['What was the live-and-let-live system?', 'Tacit restraint between opposing trench units in World War I.', 'Western Front.'],
        ['How did commanders break it?', 'By rotating units and ordering raids.', 'Shorter shadow.']],
      pxj: [['しっぺ返しは何をする？', '最初は協力し、あとは相手の前の手をまねる。', 'お返し。'],
        ['しっぺ返しを出したのは？', 'アナトール・ラパポート。', 'いちばん短い。'],
        ['未来の影とは？', 'また会うという見こみで、それが協力を引き合わせる。', 'くり返し。'],
        ['うまくいく戦略の4つの性質は？', 'やさしい・こたえる・ゆるす・わかりやすい。', '4つ。'],
        ['「生きよ、生かせ」の仕組みとは？', '第一次世界大戦で、向き合う塹壕の部隊どうしの、ことばなしのひかえめ。', '西部戦線。'],
        ['指揮官はそれをどうこわした？', '部隊をいれかえ、襲撃を命じて。', '影が短くなる。']]
    },
    las360u7: {
      w: ['Chenoweth and Stephan studied 323 major campaigns from 1900 to 2006 that aimed to remove a government, end an occupation or win independence. Nonviolent campaigns succeeded about 53 percent of the time, compared with 26 percent for violent ones, about twice as often.',
        null,
        'In the 2010s the success rate of nonviolent campaigns fell to about one in three. Governments learned to counter them, and movements relied more on fast online mobilization than on long organizing. The finding is a reminder that strategies work under conditions, not forever.',
        'Nonviolent campaigns use tools such as mass protests, strikes, boycotts and refusing to cooperate with the regime. The political scientist Gene Sharp catalogued 198 such methods. All of them raise the cost of governing without giving the regime a reason to use military force.',
        'When soldiers, police or officials refuse to obey, a regime loses the people it needs to rule. Chenoweth and Stephan argue that nonviolent campaigns make such defections more likely, because security forces find it harder to shoot unarmed neighbours, relatives and fellow believers.'],
      wj: ['チェノウェスとステファンは、1900年から2006年の、政府をたおす・占領を終わらせる・独立をかちとることをめざした大きな運動323を調べた。非暴力の運動は約53パーセント成功し、暴力の運動は26パーセントだった。約2倍だ。',
        null,
        '2010年代、非暴力の運動の成功は約3回に1回に下がった。政府は対処を学び、運動は長い組織づくりより、ネットでの速い動員にたよるようになった。この結果は、戦略がいつまでも効くのではなく、条件のもとで効くことを思い出させる。',
        '非暴力の運動は、大きなデモ・ストライキ・ボイコット・政権への協力をこばむことなどの道具を使う。政治学者ジーン・シャープは、そうした方法を198も集めた。どれも、政権に軍の力を使う理由をあたえずに、統治のコストを上げる。',
        '兵士・警察・役人が命令にしたがわなくなると、政権は統治に要る人々を失う。チェノウェスとステファンは、非暴力の運動はそうした離反を起こしやすくすると論じる。武器をもたないとなりの人・親せき・同じ信仰の人を撃つのは、治安部隊にとってむずかしいからだ。'],
      r: {
        1: ['A movement against a corrupt government has 2,000 committed young activists. One leader proposes forming an armed wing to look strong; another proposes a long campaign of strikes, boycotts and neighbourhood meetings that older people, workers and religious groups could join. Based on Chenoweth and Stephan, which plan is more likely to succeed, and why?',
          'The broad nonviolent campaign, because it can draw much larger and more diverse participation, which raises the cost of governing and makes defections by security forces more likely',
          ['The armed wing, because violence is always more realistic', 'Neither, because no campaign has ever succeeded', 'The armed wing, because small groups always beat large ones'],
          'The main explanation in "Why Civil Resistance Works" is participation. Lower physical, moral and informational barriers let far more people join nonviolent campaigns. Large, diverse participation shifts loyalties within the regime, while violence tends to unite security forces against the challengers.']
        },
      rj: {
        1: ['汚職の政府に反対する運動に、熱心な若い活動家が2,000人いる。1人のリーダーは強く見せるために武装した部門をつくろうと言い、もう1人は、年配の人・働く人・宗教の集まりも加われる、ストライキ・ボイコット・地域の集まりの長い運動を提案する。チェノウェスとステファンにもとづくと、どちらの計画が成功しやすく、それはなぜ？',
          '広い非暴力の運動。ずっと多く、さまざまな人が加われるので、統治のコストが上がり、治安部隊の離反が起きやすくなる',
          ['暴力のほうがいつも現実的なので、武装した部門', 'どの運動も成功したことがないので、どちらでもない', '小さな集まりはいつも大きな集まりに勝つので、武装した部門'],
          '「市民の抵抗はなぜ効くのか」のおもな説明は参加だ。体・心・情報のかべが低いので、非暴力の運動にはずっと多くの人が加われる。大きくさまざまな参加は政権の中の忠誠をゆさぶるが、暴力は治安部隊をまとめて、挑戦する側に向かわせやすい。']
        },
      x: [['According to Stephan and Chenoweth, "Why Civil Resistance Works" (2008), which mechanisms help nonviolent campaigns succeed?',
          'Greater domestic and international legitimacy, broader participation, a higher chance that regime supporters and security forces defect, and a greater chance that repression backfires against the regime',
          ['Better weapons and secret training camps', 'Help from foreign armies in every case', 'Shorter campaigns with fewer participants'],
          'The authors compare cases such as the Philippines and East Timor, where nonviolent campaigns succeeded, with Burma, where one failed. They argue that repression of unarmed people often provokes backlash at home and abroad, while violent insurgencies give governments a justification for force.'],
        ['A government has started arresting protest leaders, and the movement is debating its next step. Based on this lecture, which lesson from the 2010s should it keep in mind?',
          'Fast online mobilization is not enough; long-term organizing, planning, discipline and broad coalitions matter, because governments have learned to counter quick, leaderless protests',
          ['Online posts alone guarantee success', 'Nonviolence always fails after the first arrest', 'Switching to violence will make security forces defect'],
          'Chenoweth has noted that success rates of nonviolent campaigns fell in the 2010s as regimes adapted and movements relied on rapid mobilization. Nonviolence works best as a strategy with structure, not as a single burst of feeling.']],
      xj: [['ステファンとチェノウェス「市民の抵抗はなぜ効くのか」（2008年）によると、どの仕組みが非暴力の運動の成功を助ける？',
          '国の中と外でのより大きな正当性、より広い参加、政権の支持者や治安部隊が離反する見こみの高さ、弾圧が政権に跳ね返る見こみの高さ',
          ['よりよい武器とひみつの訓練所', 'どの場合も外国の軍の助け', '参加者が少ない、より短い運動'],
          '著者たちは、非暴力の運動が成功したフィリピンや東ティモールと、失敗したビルマをくらべる。武器をもたない人々への弾圧は、国の中と外で反発を生みやすく、暴力の反乱は政府に力を使う理由をあたえると論じる。'],
        ['政府が抗議のリーダーをつかまえはじめ、運動は次の一歩を話し合っている。この講にもとづくと、2010年代のどの教訓をおぼえておくべき？',
          'ネットでの速い動員だけでは足りない。政府は速くリーダーのいない抗議への対処を学んだので、長い組織づくり・計画・規律・広い連合が大事だ',
          ['ネットの投稿だけで成功はまちがいない', '非暴力は最初の逮捕のあといつも失敗する', '暴力に切りかえれば治安部隊が離反する'],
          'チェノウェスは、政権が適応し、運動が速い動員にたよるにつれて、2010年代に非暴力の運動の成功が下がったと指摘している。非暴力は、ひとときの感情ではなく、しくみのある戦略としていちばんよく働く。']],
      f: { tm: 'Example: "I analysed a campaign at my school to keep the library open in the evening. Participants: we started with 12 students, then added parents, two teachers and the cleaning staff, who also wanted safer late hours. Tools: a petition with 640 signatures, a ‘study-in’ where 80 students sat quietly in the hall at 7 p.m., and a meeting with the board. The turning point came when two teachers, who were part of the system, publicly supported us. Using Chenoweth and Stephan, participation and a ‘defection’ from inside mattered more than any single event."',
        tmj: '例：「学校で、夜も図書館をあけておく運動を分析した。参加者：12人の学生から始め、親、2人の先生、夜おそくの安全をのぞんでいた清掃の人たちが加わった。道具：640人の署名、80人の学生が午後7時にろうかで静かにすわる『勉強の座りこみ』、理事会との話し合い。転機は、仕組みの中の人である2人の先生が、おおやけに味方したときだった。チェノウェスとステファンで言えば、どの1つの出来事よりも、参加と、中からの『離反』が大事だった。」',
        refs: ['E. Chenoweth and M. J. Stephan (2011), Why Civil Resistance Works: The Strategic Logic of Nonviolent Conflict, Columbia University Press', 'G. Sharp (1973), The Politics of Nonviolent Action, Porter Sargent', 'E. Chenoweth (2020), "The Future of Nonviolent Resistance", Journal of Democracy 31(3)', 'E. Chenoweth (2021), Civil Resistance: What Everyone Needs to Know, Oxford University Press'] },
      ...RD(src('M. J. Stephan and E. Chenoweth (2008), "Why Civil Resistance Works: The Strategic Logic of Nonviolent Conflict", International Security 33(1), Belfer Center for Science and International Affairs', 'M・J・ステファン、E・チェノウェス「市民の抵抗はなぜ効くのか」（2008年、ハーバード大学ベルファー・センター、英語）', 'https://www.belfercenter.org/sites/default/files/legacy/files/IS3301_pp007-044_Stephan_Chenoweth.pdf', 110,
          'What assumption do the authors challenge? How did they build their data set, and what are the main results? Which mechanisms explain them, and what do the case studies of the Philippines, East Timor and Burma add?',
          '著者たちはどの前提に挑むか。データをどうつくり、おもな結果は何か。どの仕組みがそれを説明し、フィリピン・東ティモール・ビルマの事例は何をくわえるか。'),
        tb('ip', '5.3', 'How Do Individuals Participate Other Than Voting?', '5-3-how-do-individuals-participate-other-than-voting', 25,
          'Read the parts on protest, boycotts and civil disobedience. Which forms of participation are open to people who cannot vote, and why does that matter for nonviolent campaigns?',
          '抗議・ボイコット・市民的不服従の部分を読もう。投票できない人にもひらかれている参加の形はどれか。それが非暴力の運動にとってなぜ大事なのか。')),
      px: [['How often did nonviolent campaigns succeed, 1900–2006?', 'About 53 percent, versus 26 percent for violent ones.', 'Twice.'],
        ['What is Chenoweth and Stephan’s main explanation?', 'Larger and more diverse participation.', 'Low barriers.'],
        ['Why do defections matter?', 'Regimes cannot rule if soldiers and officials refuse to obey.', 'Loyalty shifts.'],
        ['Name three nonviolent tools.', 'Mass protests, strikes and boycotts.', 'Sharp’s 198.'],
        ['What happened to success rates in the 2010s?', 'They fell to about one in three.', 'Regimes adapted.'],
        ['What is the 3.5 percent pattern?', 'No campaign in the data failed once about 3.5% of the population took part actively; it is a pattern, not a law.', 'Exceptions.']],
      pxj: [['1900〜2006年、非暴力の運動はどれほど成功した？', '約53パーセント。暴力の運動は26パーセント。', '2倍。'],
        ['チェノウェスとステファンのおもな説明は？', 'より大きく、さまざまな参加。', '低いかべ。'],
        ['離反はなぜ大事？', '兵士や役人がしたがわなければ、政権は統治できないから。', '忠誠がうごく。'],
        ['非暴力の道具を3つあげよ。', '大きなデモ・ストライキ・ボイコット。', 'シャープの198。'],
        ['2010年代に成功はどうなった？', '約3回に1回に下がった。', '政権が適応。'],
        ['3.5パーセントのパターンとは？', '人口の約3.5%が活発に参加した運動は、データの中で失敗しなかった。法則ではなくパターン。', '例外。']]
    },
    las360u8: {
      w: [null,
        'Russett and Oneal turned Kant’s ideas into three measurable factors: democracy, economic interdependence and membership in shared international organizations. Pairs of countries that score high on all three have rarely fought each other. The OpenStax text calls the broader view liberalism and describes complex interdependence.',
        null,
        'The Élysée Treaty of 1963 between France and West Germany set up regular meetings between their governments and, among other things, an office for youth exchange. More than nine million young French and Germans have since taken part in exchanges, building the ordinary contacts on which trust rests.',
        'Kant’s three definitive articles say that the civil constitution of every state shall be republican, that the law of nations shall be founded on a federation of free states, and that the rights of people as citizens of the world shall be limited to universal hospitality: a stranger’s right not to be treated with hostility.'],
      wj: [null,
        'ラセットとオニールは、カントの考えを、民主主義・経済の相互依存・共通の国際機関への加盟という、はかれる3つの要因にした。3つともそろう国の組では、たがいに戦うことはまれだった。OpenStax の教科書は、もっと広い見方を自由主義とよび、複合的な相互依存を説明する。',
        null,
        '1963年のフランスと西ドイツのエリゼ条約は、両国の政府の定期の会合と、ほかにも若者の交流の機関をつくった。それ以来、900万人をこえるフランスとドイツの若者が交流に参加し、信頼をささえるふだんのつながりをきずいてきた。',
        'カントの3つの確定条項は、どの国の市民の体制も共和制であること、国際法は自由な国々の連合にもとづくこと、世界市民としての人の権利は普遍的な歓待、つまりよそから来た人が敵としてあつかわれない権利にかぎられることを言う。'],
      r: {
        0: ['Two towns on opposite banks of a river have fought for decades over a bridge and the factory beside it. A mediator wants a solution that makes future fighting not just unwanted but practically impossible. Based on the Schuman Declaration, which plan is closest to Schuman’s idea?',
          'Put the factory and the bridge under a joint authority run by both towns, open to other nearby towns, so that each depends on the other for the resource they used to fight over',
          ['Give the factory to the stronger town so that the weaker one gives up', 'Close the bridge forever so that the towns never meet', 'Let each town build its own separate factory and compete'],
          'Schuman proposed placing Franco-German production of coal and steel as a whole under a common High Authority, open to other European countries. The aim was that "any war between France and Germany becomes not merely unthinkable, but materially impossible." Shared control of the raw materials of conflict turns rivals into partners.'],
        2: ['A student finds that pairs of democracies with strong trade ties have rarely fought each other and writes: "So if two countries trade a lot, they will never go to war." Based on this lecture, what is the best correction?',
          'The Kantian triangle shows a strong correlation, not a guarantee; trade and democracy make war less likely, but exceptions and other causes exist, and scholars still debate why the link holds',
          ['The student is right: trade makes war impossible', 'Trade causes war, so the student has it backwards', 'There is no relationship at all between trade and peace'],
          'Russett and Oneal found that democracy, interdependence and shared organizations together are linked with much less conflict. But a correlation can hide other causes, and the 1914 war broke out between major trading partners. Good readers keep the finding and its limits together.']
        },
      rj: {
        0: ['川の両岸にある2つの町が、橋とそのそばの工場をめぐって何十年も争ってきた。仲介者は、これからの争いを、のぞまれないだけでなく、事実の上でできなくする解決をのぞむ。シューマン宣言にもとづくと、シューマンの考えにいちばん近い計画は？',
          '工場と橋を、両方の町が運営し、近くのほかの町にもひらかれた共同の機関のもとにおき、争ってきた資源について、たがいにたよりあうようにする',
          ['弱い町があきらめるよう、工場を強い町にあたえる', '町どうしが会わないよう、橋を永遠に閉じる', 'それぞれの町に別々の工場をつくらせて競わせる'],
          'シューマンは、フランスとドイツの石炭と鉄鋼の生産全体を、ほかのヨーロッパの国々にもひらかれた共通の最高機関のもとにおくことを提案した。ねらいは「フランスとドイツのあいだのどんな戦争も、考えられないだけでなく、事実の上で不可能になる」ことだった。争いのもとになる原料を共同で管理すると、ライバルがなかまになる。'],
        2: ['ある学生は、貿易のつながりが強い民主主義の国どうしは、めったに戦わなかったと知り、「だから2つの国がたくさん貿易すれば、決して戦争しない」と書く。この講にもとづくと、いちばんよい直しは？',
          'カントの三角形が示すのは強い相関で、保証ではない。貿易と民主主義は戦争を起こしにくくするが、例外やほかの原因があり、なぜそうなるのか学者はまだ議論している',
          ['学生は正しい。貿易は戦争を不可能にする', '貿易は戦争の原因なので、学生は逆に考えている', '貿易と平和にはまったく関係がない'],
          'ラセットとオニールは、民主主義・相互依存・共通の機関がそろうと、争いがずっと少ないことと結びつくと見つけた。けれども相関はほかの原因をかくしうるし、1914年の戦争は大きな貿易の相手どうしで起きた。よい読み手は、結果とその限界をいっしょにたもつ。']
        },
      x: [['According to the Schuman Declaration (9 May 1950), what exactly did France propose, and how did it describe the purpose?',
          'To place Franco-German production of coal and steel as a whole under a common High Authority, in an organization open to other European countries, so that war between France and Germany would become not merely unthinkable but materially impossible',
          ['To divide German industry among the winners of the war', 'To ban coal and steel production in Europe', 'To create a joint army under French command'],
          'The Declaration calls this pooling "the first concrete foundation of a European federation". It did not ask former enemies to trust each other first; it created shared interests that made trust easier. The European Coal and Steel Community followed in 1951.'],
        ['In Perpetual Peace (1795), what does Kant mean by the right of hospitality in the Third Definitive Article?',
          'The right of a stranger arriving in foreign territory not to be treated with hostility, a right of visit rather than a right to be a guest or to settle',
          ['The duty of every state to give strangers free housing forever', 'The right of powerful states to conquer weaker ones', 'A rule that travel between states must be forbidden'],
          'Kant stresses that he is speaking "not of philanthropy, but of right". He also criticizes the "inhospitable" conduct of the commercial states of his time in the lands they visited, which he says amounted to conquest. Hospitality links peace to how people, not only states, are treated.']],
      xj: [['シューマン宣言（1950年5月9日）によると、フランスはいったい何を提案し、そのねらいをどう述べた？',
          'フランスとドイツの石炭と鉄鋼の生産全体を、ほかのヨーロッパの国々にもひらかれた組織の中の共通の最高機関のもとにおき、両国の戦争を、考えられないだけでなく、事実の上で不可能にすること',
          ['ドイツの産業を戦争の勝者のあいだで分けること', 'ヨーロッパでの石炭と鉄鋼の生産を禁じること', 'フランスの指揮のもとで共同の軍をつくること'],
          '宣言は、この共同の管理を「ヨーロッパの連邦の最初の具体的な土台」とよぶ。かつての敵に、まず信頼しあえとはもとめなかった。信頼をしやすくする共通の利益をつくったのだ。1951年に欧州石炭鉄鋼共同体ができた。'],
        ['『永遠平和のために』（1795年）の第3確定条項で、カントは歓待の権利を何という意味で使う？',
          'よその土地に来た人が、敵としてあつかわれない権利。客としてもてなされる権利や住みつく権利ではなく、訪問の権利',
          ['どの国も、よそから来た人に永遠にただで家をあたえる義務', '強い国が弱い国を征服する権利', '国どうしの旅を禁じなければならないというルール'],
          'カントは、「博愛ではなく、権利」について話していると強調する。また、当時の商業の国々が、訪れた土地で「歓待にそむく」ふるまいをし、それが征服にひとしかったと批判する。歓待は、国だけでなく人がどうあつかわれるかを、平和と結びつける。']],
      f: { tm: 'Example: "I looked at how two former rivals near me became partners: the two high schools in my district, which had a long sports rivalry with fights after matches. Five years ago they started a joint robotics team that uses one lab owned by both schools, and a weekly exchange where students teach each other’s classes. Using the Kantian triangle as a frame: shared institutions (the joint team), interdependence (one lab they both need) and ordinary meetings (the exchange). Last season there were no fights after the football match. This is a correlation, not proof; a new coach also arrived."',
        tmj: '例：「近くのかつてのライバルがどうなかまになったかを見た。わたしの地区の2つの高校は、長いスポーツのライバルで、試合のあとにけんかもあった。5年前、両方の学校がもつ1つの実験室を使う共同のロボットのチームと、生徒がたがいの授業で教える毎週の交流を始めた。カントの三角形を枠にすると、共通の制度（共同のチーム）、相互依存（両方に要る1つの実験室）、ふだんの出会い（交流）だ。去年はサッカーの試合のあとにけんかがなかった。これは相関で証明ではない。新しいコーチも来たからだ。」',
        refs: ['B. Russett and J. R. Oneal (2001), Triangulating Peace: Democracy, Interdependence, and International Organizations, W. W. Norton', 'M. W. Doyle (1983), "Kant, Liberal Legacies, and Foreign Affairs", Philosophy & Public Affairs 12(3–4)', 'K. W. Deutsch and others (1957), Political Community and the North Atlantic Area, Princeton University Press', 'A. Acharya (2001), Constructing a Security Community in Southeast Asia, Routledge'] },
      ...RD(src('R. Schuman (1950), The Schuman Declaration, 9 May 1950, full text, European Union', 'R・シューマン「シューマン宣言」（1950年5月9日、全文、欧州連合、英語）', 'https://european-union.europa.eu/principles-countries-history/history-eu/1945-59/schuman-declaration-may-1950_en', 9,
          'What problem does the Declaration say Europe must solve first? What exactly is proposed, and why coal and steel? What larger goal does it name?',
          '宣言は、ヨーロッパがまず何の問題を解かなければならないと言うか。いったい何を提案し、なぜ石炭と鉄鋼なのか。どんな大きな目標をあげるか。'),
        src('I. Kant (1795), Perpetual Peace: A Philosophical Essay, translated by M. Campbell Smith (1903), First Section (Preliminary Articles) and Second Section (Definitive Articles), Project Gutenberg', 'I・カント『永遠平和のために』（1795年、キャンベル・スミスの英訳、英語）の第1章（予備条項）と第2章（確定条項）', 'https://www.gutenberg.org/ebooks/50922', 75,
          'List the six preliminary articles and the three definitive articles. Why does Kant think republics are less likely to start wars? Why a federation of free states rather than a world state? What does hospitality mean?',
          '6つの予備条項と3つの確定条項を書き出そう。カントはなぜ共和制の国は戦争を始めにくいと考えるのか。なぜ世界国家ではなく自由な国々の連合なのか。歓待とは何を意味するか。'),
        tb('ip', '14.6', 'The Liberal and Social Worldview', '14-6-the-liberal-and-social-worldview', 14,
          'How do liberal and constructivist views differ from realism? What is complex interdependence, and how does it apply to France and Germany after 1950?',
          '自由主義と構成主義の見方は、現実主義とどうちがうか。複合的な相互依存とは何で、1950年のあとのフランスとドイツにどうあてはまるか。')),
      px: [['What did the Schuman Declaration propose?', 'Pooling French and German coal and steel under a common High Authority.', '1950.'],
        ['What was the aim, in Schuman’s words?', 'To make war between France and Germany not merely unthinkable but materially impossible.', 'Materially.'],
        ['What are the three sides of the Kantian triangle?', 'Democracy, economic interdependence and shared international organizations.', 'Russett and Oneal.'],
        ['What are Kant’s three definitive articles?', 'Republican constitutions, a federation of free states, and universal hospitality.', '1795.'],
        ['What did the Élysée Treaty create among other things?', 'An office for French–German youth exchange.', '1963.'],
        ['How should the Kantian triangle be read?', 'As a strong correlation, not a guarantee.', 'Debate.']],
      pxj: [['シューマン宣言は何を提案した？', 'フランスとドイツの石炭と鉄鋼を、共通の最高機関のもとにまとめること。', '1950年。'],
        ['シューマンのことばでは、ねらいは？', 'フランスとドイツの戦争を、考えられないだけでなく、事実の上で不可能にすること。', '事実の上で。'],
        ['カントの三角形の3つの辺は？', '民主主義・経済の相互依存・共通の国際機関。', 'ラセットとオニール。'],
        ['カントの3つの確定条項は？', '共和制の体制・自由な国々の連合・普遍的な歓待。', '1795年。'],
        ['エリゼ条約がつくったものの1つは？', 'フランスとドイツの若者の交流の機関。', '1963年。'],
        ['カントの三角形はどう読むべき？', '強い相関として。保証ではない。', '議論。']]
    },
    las360u9: {
      w: ['In the Helsinki Memorandum of Understanding of 15 August 2005, the Free Aceh Movement (GAM) gave up its demand for independence and committed to hand over 840 arms. In return the government withdrew non-local troops, granted Aceh broad self-government and an amnesty, and agreed to allow local political parties.',
        null,
        'Indonesian law did not normally allow local parties. The agreement made an exception so that former fighters could compete in elections instead of fighting. Turning an armed movement into a political actor gives it a reason to keep the peace: it now has something to win at the ballot box.',
        'The talks were mediated by the former Finnish president Martti Ahtisaari through his organization, the Crisis Management Initiative. In his Nobel lecture he said that wars and conflicts are not inevitable and that "peace is a question of will".',
        'Ahtisaari’s principle that nothing is agreed until everything is agreed lets each side make small concessions without losing them if the talks fail. It encourages bold offers, because no one is stuck with half a deal.'],
      wj: ['2005年8月15日のヘルシンキの覚書で、自由アチェ運動（GAM）は独立のもとめをすて、840の武器を引きわたすと約束した。かわりに政府は、地元でない部隊を引き上げ、アチェに広い自治と恩赦をあたえ、地元の政党をみとめることに合意した。',
        null,
        'インドネシアの法は、ふつう地元の政党をみとめていなかった。合意は、かつての戦士が戦うかわりに選挙で競えるよう、例外をつくった。武装した運動を政治の主体に変えると、平和を守る理由ができる。投票で勝ちとれるものができるからだ。',
        '話し合いは、フィンランドの元大統領マルッティ・アハティサーリが、自分の団体「危機管理イニシアチブ」を通して仲介した。ノーベル賞の講演で、彼は、戦争や争いはさけられないものではなく、「平和は意志の問題だ」と言った。',
        'アハティサーリの「すべてが合意されるまで、何も合意されていない」という原則は、話し合いが失敗しても、小さなゆずりがむだにならないようにする。だれも半分だけの取り決めにしばられないので、大胆な申し出がしやすくなる。'],
      r: {
        1: ['A long civil war has settled into a stalemate. Both sides are losing soldiers and money, neither can win, and a severe drought has just hit the region, bringing international aid workers and media. A mediator wonders whether to propose new talks now. Based on Zartman’s idea of ripeness, what is the best judgment?',
          'This may be a ripe moment: both sides may perceive a mutually hurting stalemate, and the disaster may make a way out visible, so the mediator should offer a credible proposal now',
          ['Wait until one side has completely won, since only victory ends wars', 'Never propose talks during a disaster, because it is impolite', 'Ripeness means waiting exactly one year after any disaster'],
          'Zartman defines the ripe moment as the parties’ perception of a mutually hurting stalemate, a situation in which neither side can win yet continuing is very harmful, together with a sense of a way out. In Aceh the tsunami did not create peace, but it changed the costs and made a way out visible. Ripeness is about perception, so mediators also help parties see it.']
        },
      rj: {
        1: ['長い内戦が行きづまっている。両方が兵とお金を失い、どちらも勝てず、ひどい干ばつが地域をおそって、国際的な支援の働き手とメディアが来た。仲介者は、いま新しい話し合いを提案するべきかまよう。ザートマンの「機が熟す」という考えにもとづくと、いちばんよい判断は？',
          'いまは機が熟した時かもしれない。両方がおたがいに痛い行きづまりを感じ、災害が出口を見えるようにしているかもしれないので、仲介者はいま、しんじられる提案を出すべきだ',
          ['戦争を終わらせるのは勝利だけなので、一方が完全に勝つまで待つ', '災害のあいだに話し合いを提案するのは失礼なので、決してしない', '機が熟すとは、どんな災害のあともちょうど1年待つことだ'],
          'ザートマンは、機が熟した時を、当事者が、どちらも勝てないがつづけるととても害が大きい「おたがいに痛い行きづまり」を感じ、出口があると思うことと定義する。アチェでは津波が平和をつくったのではないが、コストを変え、出口を見えるようにした。機が熟すのは感じ方の問題なので、仲介者は当事者がそれに気づくのも助ける。']
        },
      x: [['According to the Helsinki Memorandum of Understanding between the Government of Indonesia and the Free Aceh Movement (2005), which arrangements were made to keep the peace?',
          'GAM committed to hand over 840 arms, the government relocated non-local military and police forces, Aceh received self-government and local political parties, an amnesty was granted, and an Aceh Monitoring Mission with the EU and ASEAN countries supervised implementation, with binding rulings on disputes',
          ['Aceh became an independent country with its own army', 'All elections in Aceh were cancelled for ten years', 'No outside monitors were allowed'],
          'The memorandum is short and concrete. The Monitoring Mission’s head could make rulings binding on both parties, an answer to the commitment problem: neither side had to trust the other’s promise alone.'],
        ['In his Nobel lecture (2008), what does Martti Ahtisaari say about whether conflicts can be ended?',
          'That wars and conflicts are not inevitable, that peace is a question of will, and that the political leadership’s commitment to a solution was decisive in Aceh',
          ['That some conflicts are natural and can never be ended', 'That only military victory ends wars', 'That mediators should avoid all contact with armed groups'],
          'Ahtisaari draws on his work in Namibia and Aceh. He also stresses that work remains after an agreement, such as building a system that protects and improves people’s lives in Aceh, which links mediation to positive peace.']],
      xj: [['インドネシア政府と自由アチェ運動のヘルシンキの覚書（2005年）によると、平和をたもつためにどんな取り決めがされた？',
          'GAM は840の武器を引きわたすと約束し、政府は地元でない軍と警察を移し、アチェは自治と地元の政党を得て、恩赦があたえられ、EU と ASEAN の国々によるアチェ監視団が実行を見守り、争いには拘束力のある判断を出した',
          ['アチェは自分の軍をもつ独立国になった', 'アチェのすべての選挙が10年中止された', '外からの監視団はいっさいみとめられなかった'],
          '覚書は短く具体的だ。監視団の長は、両方をしばる判断を出せた。これはコミットメント問題への答えで、どちらも相手の約束だけを信じなくてよかった。'],
        ['ノーベル賞の講演（2008年）で、マルッティ・アハティサーリは、争いを終わらせられるかについて何と言う？',
          '戦争や争いはさけられないものではなく、平和は意志の問題で、アチェでは政治の指導者が解決に本気だったことが決め手だった',
          ['ある争いは自然で、決して終わらせられない', '戦争を終わらせるのは軍事の勝利だけだ', '仲介者は武装した集団とのすべての接触をさけるべきだ'],
          'アハティサーリは、ナミビアとアチェでの仕事をふりかえる。合意のあとにも、アチェの人々の暮らしを守り、よくする仕組みをつくる仕事がのこると強調し、仲介を積極的平和と結びつける。']],
      f: { tm: 'Example: "I mediated a conflict between two groups in my dormitory over noise and the common room. Using Zartman, I waited until both sides were tired of complaints to the housing office, which had threatened to close the room for everyone: a mutually hurting stalemate with a visible way out. I used Ahtisaari’s rule: we discussed hours, cleaning and guests together, and nothing was agreed until all three were. The agreement included a ‘monitor’: one neutral resident who checked the first month. It has held for one term."',
        tmj: '例：「寮で、さわがしさと共用の部屋をめぐる2つのグループの争いを仲介した。ザートマンにならい、両方が、全員のために部屋を閉めるとおどしていた寮の事務所への苦情につかれるまで待った。おたがいに痛い行きづまりと、見える出口だ。アハティサーリのルールも使った。時間・そうじ・お客の3つをいっしょに話し、3つともまとまるまで何も決まらないことにした。合意には『監視役』として、最初の1か月をたしかめる中立の寮生を1人入れた。1学期のあいだ守られている。」',
        refs: ['I. W. Zartman (1989), Ripe for Resolution: Conflict and Intervention in Africa, Oxford University Press', 'K. Kingsbury (2006), Peace in Aceh: A Personal Account of the Helsinki Peace Process, Equinox', 'E. Aspinall (2005), The Helsinki Agreement: A More Promising Basis for Peace in Aceh?, East-West Center Washington', 'Crisis Management Initiative, materials on the Aceh peace process'] },
      ...RD(src('Memorandum of Understanding between the Government of the Republic of Indonesia and the Free Aceh Movement (Helsinki, 15 August 2005), PA-X Peace Agreements Database, University of Edinburgh', 'インドネシア共和国政府と自由アチェ運動の覚書（2005年8月15日、ヘルシンキ、エディンバラ大学の和平合意データベース、英語）', 'https://www.peaceagreements.org/view/450/', 20,
          'What does each side give and receive? Which sections deal with political participation, amnesty, security arrangements and monitoring? Which provisions address the commitment problem?',
          'それぞれの側は何をあたえ、何を受けとるか。政治への参加・恩赦・安全の取り決め・監視は、どの節にあるか。どの条項がコミットメント問題に答えているか。'),
        src('M. Ahtisaari (2008), Nobel Lecture, Oslo, 10 December 2008', 'M・アハティサーリ「ノーベル賞講演」（2008年12月10日、オスロ、英語）', NB + '2008/ahtisaari/lecture/', 18,
          'What does Ahtisaari say about the causes of conflict and the role of political will? What does he learn from Namibia and Aceh?',
          'アハティサーリは、争いの原因と政治の意志の役割について何と言うか。ナミビアとアチェから何を学ぶか。'),
        src('I. W. Zartman (2003, updated 2013), "Ripeness", Beyond Intractability, University of Colorado Conflict Information Consortium', 'I・W・ザートマン「機が熟すこと」（2003年、2013年改訂、Beyond Intractability、英語）', 'https://www.beyondintractability.org/essay/ripeness', 16,
          'What is a mutually hurting stalemate? Why is ripeness a matter of perception, and what can mediators do when a conflict is not yet ripe?',
          'おたがいに痛い行きづまりとは何か。機が熟すことはなぜ感じ方の問題なのか。争いがまだ熟していないとき、仲介者には何ができるか。'),
        tb('ip', '15.6', 'Non-state Actors beyond NGOs', '15-6-non-state-actors-beyond-ngos', 23,
          'Read the part on national identity groups and regional autonomy movements. Why does the section call regional autonomy a relatively peaceful solution, and how does Aceh fit?',
          '民族のアイデンティティの集団と、地域の自治をもとめる運動の部分を読もう。この節はなぜ地域の自治を比較的平和な解決とよぶのか。アチェはどうあてはまるか。')),
      px: [['What did GAM give up in 2005?', 'Its demand for independence, and its weapons (840 arms).', 'Helsinki.'],
        ['What did the government grant?', 'Broad self-government, amnesty and local political parties.', 'Elections.'],
        ['Who mediated the Aceh talks?', 'Martti Ahtisaari, former president of Finland.', 'Nobel 2008.'],
        ['What is a mutually hurting stalemate?', 'Neither side can win, yet continuing is very harmful to both.', 'Ripeness.'],
        ['What does "nothing is agreed until everything is agreed" protect?', 'Small concessions are not wasted if talks fail.', 'Package.'],
        ['Who monitored the agreement?', 'The Aceh Monitoring Mission of the EU and ASEAN countries.', 'Binding rulings.']],
      pxj: [['2005年に GAM は何をすてた？', '独立のもとめと武器（840）。', 'ヘルシンキ。'],
        ['政府は何をあたえた？', '広い自治・恩赦・地元の政党。', '選挙。'],
        ['アチェの話し合いを仲介したのは？', 'フィンランドの元大統領マルッティ・アハティサーリ。', '2008年のノーベル賞。'],
        ['おたがいに痛い行きづまりとは？', 'どちらも勝てないが、つづけると両方にとても害が大きいこと。', '機が熟す。'],
        ['「すべてが合意されるまで何も合意されていない」は何を守る？', '話し合いが失敗しても、小さなゆずりがむだにならない。', 'まとめて。'],
        ['合意を見守ったのは？', 'EU と ASEAN の国々のアチェ監視団。', '拘束力のある判断。']]
    },
    las360u10: {
      w: ['On 2 October 2016 Colombian voters rejected the first peace agreement by 50.2 percent to 49.8 percent. In his Nobel lecture Santos recalled that the world was shocked when there were "slightly more No votes than Yes votes". The process did not collapse: the agreement was revised and Congress approved it in November.',
        'DDR stands for disarmament (handing in weapons), demobilization (leaving armed units) and reintegration (finding work, housing, safety and a place in society). About 13,000 FARC members went through the process, and the group became a political party.',
        'Collier and colleagues at the World Bank call it the conflict trap: a typical civil war lasts around seven years, sets development in reverse, and leaves a country at high risk of new war, so that a large share of new conflicts break out in countries that have only recently ended one.',
        'Many voters felt the first agreement was too soft on former fighters, especially in its system of justice. Santos said that the peace process placed the victims and their rights at the centre, and that victims want justice but most of all the truth.',
        null],
      wj: ['2016年10月2日、コロンビアの有権者は、最初の和平合意を50.2パーセント対49.8パーセントでしりぞけた。サントスはノーベル賞の講演で、「反対」が「賛成」をわずかに上まわり、世界がおどろいたとふりかえった。プロセスはこわれなかった。合意は直され、議会が11月にみとめた。',
        'DDR は、武装解除（武器を引きわたす）・動員解除（武装した部隊をはなれる）・社会への再統合（仕事・住まい・安全・社会の中の居場所を見つける）のことだ。約1万3000人の FARC のメンバーがこのプロセスをへて、グループは政党になった。',
        '世界銀行のコリアーらは、これを紛争のわなとよぶ。ふつうの内戦は約7年つづき、発展を逆もどりさせ、国に新しい戦争の高い危険をのこす。だから新しい紛争の多くが、紛争を終えたばかりの国で起きる。',
        '多くの有権者は、最初の合意が、とくに正義の仕組みで、かつての戦士にあますぎると感じた。サントスは、和平のプロセスが被害者とその権利を中心においたと言い、被害者は正義をもとめるが、何よりも真実を知りたいのだと語った。',
        null],
      r: {
        4: ['A country has just signed an agreement ending a ten-year civil war. Donors offer money for one year only, and the government plans to exclude former fighters from all jobs in public service. Based on research on what helps peace last, what is the best advice?',
          'Plan for long-term support: security guarantees for former fighters, real economic opportunities including for them, justice that victims can accept, and steady outside help over many years',
          ['Exclude former fighters from society completely, so that they cannot cause trouble', 'Spend all aid in the first year and then stop, since the war is over', 'Ignore victims so that the past is forgotten faster'],
          'Collier and colleagues show that the risk of relapse is highest in the first decade after a war, so aid and security support matter most then. Colombia’s experience, with killings of former fighters and slow rural development, shows what happens when guarantees and opportunities lag. A signature is the start of peace, not the end.']
        },
      rj: {
        4: ['ある国が、10年の内戦を終わらせる合意に署名したところだ。援助する国々は1年だけお金を出すと言い、政府はかつての戦士を公務のすべての仕事からしめ出すつもりだ。平和を長つづきさせるものについての研究にもとづくと、いちばんよい助言は？',
          '長い支えを計画する。かつての戦士の安全の保証、かれらもふくめた本当の経済の機会、被害者が受け入れられる正義、何年もつづく外からの助け',
          ['さわぎを起こさないよう、かつての戦士を社会から完全にしめ出す', '戦争は終わったので、援助を最初の1年で全部使ってやめる', '過去を早くわすれるよう、被害者を気にしない'],
          'コリアーらは、戦争のあとの最初の10年に、ふたたび戦争になる危険がいちばん高いことを示す。だから援助と安全の支えは、そのときにいちばん大事だ。かつての戦士が殺され、農村の発展がおくれたコロンビアの経験は、保証と機会がおくれると何が起きるかを示す。署名は平和の終わりではなく始まりだ。']
        },
      x: [['In his Nobel lecture (2016), how does Juan Manuel Santos describe the victims of Colombia’s conflict and their place in the peace process?',
          'He receives the prize on behalf of more than 8 million victims and displaced people and more than 220,000 people killed, and says the process is the first to place the victims and their rights at the centre of the solution',
          ['He says the war had no victims because it was fought only by soldiers', 'He says the victims asked for the war to continue', 'He says victims should be kept out of the process'],
          'Santos adds that victims want justice but most of all the truth, and that they desire that no new victims should suffer as they did. Later counts by Colombia’s truth commission put the dead even higher, a reminder that numbers in ongoing processes change.'],
        ['According to Collier and colleagues, Breaking the Conflict Trap (World Bank, 2003), why is the period after a civil war so dangerous?',
          'A typical civil war sets development in reverse and lasts around seven years; afterwards weak economies, damaged institutions and armed groups keep the risk of a new war high, so a large share of new conflicts occur in post-conflict countries',
          ['Because peace always makes economies collapse', 'Because no post-conflict country ever receives aid', 'Because civil wars never end, only pause for one week'],
          'The report argues that the international community should concentrate aid and, where needed, military support in the first decade of peace, when the risk of relapse is greatest, and that halving the post-conflict risk would greatly reduce war worldwide.']],
      xj: [['ノーベル賞の講演（2016年）で、フアン・マヌエル・サントスは、コロンビアの紛争の被害者と、和平のプロセスでのその位置をどう語る？',
          '800万人をこえる被害者と家を追われた人々、22万人をこえる殺された人々にかわって賞を受けると言い、このプロセスは被害者とその権利を解決の中心においた初めてのものだと言う',
          ['戦争は兵士だけで戦われたので、被害者はいなかったと言う', '被害者は戦争をつづけるようもとめたと言う', '被害者はプロセスから遠ざけるべきだと言う'],
          'サントスは、被害者は正義をもとめるが、何よりも真実を知りたく、自分たちのように苦しむ新しい被害者が出ないことをのぞんでいる、とつけくわえる。のちのコロンビアの真実委員会の数え方では、死者はさらに多い。進行中のプロセスの数は変わることを思い出させる。'],
        ['コリアーら『紛争のわなを断つ』（世界銀行、2003年）によると、内戦のあとの時期はなぜそれほど危ない？',
          'ふつうの内戦は発展を逆もどりさせ、約7年つづく。そのあとも、弱い経済・こわれた制度・武装した集団が新しい戦争の危険を高いままにするので、新しい紛争の多くが紛争後の国で起きる',
          ['平和はいつも経済をこわすから', '紛争後の国はどこも援助を受けないから', '内戦は決して終わらず、1週間止まるだけだから'],
          '報告は、ふたたび戦争になる危険がいちばん大きい平和の最初の10年に、国際社会は援助と、必要なら軍事の支えを集中させるべきだと論じ、紛争後の危険を半分にすれば、世界の戦争は大きく減ると言う。']],
      f: { tm: 'Example: "I tracked one promise from the Colombian agreement for this task: rural development in former conflict zones. I read the agreement’s summary, Santos’s lecture, and two news reports from 2021 and 2024. I made a three-column table: what was promised, what was done, and who was affected. Roads and land titles came slowly, and in two regions other armed groups moved in. My conclusion matches Collier: the years right after the signing decided more than the signing itself, and the weakest point was economic opportunity in the countryside."',
        tmj: '例：「この課題のために、コロンビアの合意の約束を1つ追った。かつての紛争の地域の農村の発展だ。合意の要約、サントスの講演、2021年と2024年のニュースを2つ読んだ。約束されたこと・行われたこと・影響を受けた人の3列の表をつくった。道路と土地の権利はなかなか進まず、2つの地域ではほかの武装集団が入ってきた。わたしの結論はコリアーと合う。署名そのものより、署名のすぐあとの年月が多くを決め、いちばん弱いところは農村の経済の機会だった。」',
        refs: ['B. F. Walter (2002), Committing to Peace: The Successful Settlement of Civil Wars, Princeton University Press', 'V. P. Fortna (2008), Does Peacekeeping Work?, Princeton University Press', 'Kroc Institute for International Peace Studies, reports on the implementation of the Colombian Final Agreement (Peace Accords Matrix)', 'Comisión de la Verdad (2022), Hay futuro si hay verdad: Informe Final, Bogotá'] },
      ...RD(src('J. M. Santos (2016), Nobel Lecture, Oslo, 10 December 2016', 'J・M・サントス「ノーベル賞講演」（2016年12月10日、オスロ、英語）', NB + '2016/santos/lecture/', 27,
          'How does Santos describe the referendum result and what followed? What does he say about victims, justice and truth? Why does he call peace a process?',
          'サントスは、国民投票の結果とそのあとをどう語るか。被害者・正義・真実について何と言うか。なぜ平和をプロセスとよぶのか。'),
        src('P. Collier, V. L. Elliott, H. Hegre, A. Hoeffler, M. Reynal-Querol and N. Sambanis (2003), Breaking the Conflict Trap: Civil War and Development Policy, World Bank Policy Research Report, Overview', 'P・コリアーほか『紛争のわなを断つ：内戦と開発の政策』（2003年、世界銀行、英語）の概要', 'https://openknowledge.worldbank.org/bitstreams/ce680d98-c240-5747-a573-b4896762e5f5/download', 50,
          'What is the conflict trap? How long does a typical civil war last, and what does it do to development? Which policies does the report recommend for the first decade of peace?',
          '紛争のわなとは何か。ふつうの内戦はどれほどつづき、発展に何をするか。報告は平和の最初の10年にどんな政策をすすめるか。'),
        tb('ip', '15.2', 'International Law', '15-2-international-law', 14,
          'What is the difference between the International Court of Justice and the International Criminal Court? How do international rules on justice shape what a peace agreement can offer former fighters?',
          '国際司法裁判所と国際刑事裁判所はどうちがうか。正義についての国際的なルールは、和平合意がかつての戦士に出せるものをどう形づくるか。')),
      px: [['What happened in Colombia’s 2016 referendum?', 'Voters narrowly rejected the first agreement, 50.2% to 49.8%.', 'Then revised.'],
        ['What does DDR stand for?', 'Disarmament, demobilization and reintegration.', 'Three steps.'],
        ['What is the conflict trap?', 'War sets development back and raises the risk of more war.', 'Collier.'],
        ['How long does a typical civil war last, according to Collier?', 'Around seven years.', 'Long.'],
        ['What did Santos put at the centre of the process?', 'The victims and their rights.', 'Truth.'],
        ['What helps peace last after civil war?', 'Security guarantees, real economic opportunities, acceptable justice and steady outside support.', 'First decade.']],
      pxj: [['2016年のコロンビアの国民投票で何が起きた？', '有権者は最初の合意を50.2%対49.8%のわずかな差でしりぞけた。', 'そのあと直された。'],
        ['DDR は何の略？', '武装解除・動員解除・社会への再統合。', '3つの段階。'],
        ['紛争のわなとは？', '戦争が発展をおしもどし、さらなる戦争の危険を高めること。', 'コリアー。'],
        ['コリアーによると、ふつうの内戦はどれほどつづく？', '約7年。', '長い。'],
        ['サントスはプロセスの中心に何をおいた？', '被害者とその権利。', '真実。'],
        ['内戦のあと平和を長つづきさせるものは？', '安全の保証・本当の経済の機会・受け入れられる正義・つづく外の支え。', '最初の10年。']]
    },
    las360u11: {
      w: ['When the peace talks in Accra dragged on, a group of Liberian women travelled there, sat down outside the hall and linked arms to block the doors until the negotiators reached an agreement. An agreement was signed weeks later. In her Nobel lecture Gbowee says the world now remembers Liberia not only for child soldiers but for "the white t-shirt women".',
        'Security Council Resolution 1325 (2000) calls for women’s equal participation in preventing and resolving conflicts, in peace negotiations and in peacekeeping, and for the protection of women and girls in war. It was the first Council resolution to treat women’s roles in peace and security as a core issue.',
        'The International Peace Institute report Reimagining Peacemaking (2015) cites statistical research finding that when women took part as negotiators, mediators or signatories, the probability of a peace agreement lasting at least fifteen years rose by about 35 percent. The authors note that democracy was also an important predictor.',
        'Women of Liberia Mass Action for Peace brought Christian and Muslim women together. In her lecture Gbowee recalls that it began in early 2003 when seven women met in a makeshift office, "armed with nothing but our conviction and $10".',
        null],
      wj: ['アクラでの和平の話し合いが長引くと、リベリアの女性の一団がそこへ行き、会場の外にすわって腕を組み、交渉する人たちが合意するまでドアをふさいだ。合意は数週間後に署名された。ノーベル賞の講演でボウイーは、世界はいまリベリアを、少年兵だけでなく「白いTシャツの女性たち」で思い出すと言う。',
        '安全保障理事会の決議1325（2000年）は、争いの予防と解決、和平の交渉、平和維持への女性の平等な参加と、戦争の中での女性と少女の保護をもとめる。女性が平和と安全ではたす役割を、中心の問題としてあつかった初めての理事会の決議だった。',
        '国際平和研究所の報告『和平づくりを考えなおす』（2015年）は、女性が交渉する人・仲介者・署名する人として加わると、和平合意が少なくとも15年つづく確率が約35パーセント上がったという統計の研究を引く。著者たちは、民主主義も大事な予測の手がかりだったと書く。',
        '「平和のためのリベリア女性の大行動」は、キリスト教とイスラム教の女性をむすびつけた。ボウイーは講演で、それが2003年のはじめ、7人の女性がまにあわせの事務所に集まって、「信念と10ドルのほかは何ももたずに」始まったとふりかえる。',
        null],
      r: {
        4: ['A peace process for a regional conflict includes only the commanders of the two armed groups and the government. Civil society groups, including women’s organisations that run schools and clinics in the war zone, ask to take part. Based on this lecture, why might including them make the agreement stronger?',
          'They often bring issues close to daily life, such as schools, health, land and the safety of returning families, and connect the talks to the wider society that must live with the result',
          ['Because they always agree with the armed groups', 'Because including more people always makes talks shorter', 'Because they can replace the mediators entirely'],
          'The IPI report argues that if the goal is only to end violence, people who did not fight seem irrelevant; if the goal is to build peace, the inputs of those who will live with the decisions matter. The broader lesson goes beyond gender: processes that include more of the people affected tend to be stronger.']
        },
      rj: {
        4: ['ある地域の紛争の和平のプロセスには、2つの武装集団の指揮官と政府しか入っていない。戦場で学校や診療所を運営する女性の団体をふくむ市民の団体が、参加させてほしいともとめる。この講にもとづくと、かれらを入れると、合意がなぜ強くなりうる？',
          'かれらは学校・保健・土地・帰ってくる家族の安全のような、暮らしに近い問題をもちこみ、結果とともに生きなければならない広い社会と話し合いをつなぐことが多いから',
          ['かれらはいつも武装集団に賛成するから', 'もっと多くの人を入れると、話し合いはいつも短くなるから', 'かれらが仲介者にすっかりとってかわれるから'],
          'IPI の報告は、ねらいが暴力を終わらせることだけなら、戦わなかった人は関係なく見えるが、ねらいが平和をきずくことなら、決定とともに生きる人々の声が大事だと論じる。もっと広い教訓は性別をこえる。影響を受ける人をより多くふくむプロセスほど、強くなりやすい。']
        },
      x: [['According to O’Reilly, Ó Súilleabháin and Paffenholz, Reimagining Peacemaking: Women’s Roles in Peace Processes (IPI, 2015), how often were women chief mediators and negotiators between 1992 and 2011, and what did statistical research find about their participation?',
          'Just 2 percent of chief mediators and 9 percent of negotiators were women; women’s participation as negotiators, mediators or signatories was linked to a 20 percent higher probability of an agreement lasting at least two years and a 35 percent higher probability of it lasting fifteen years',
          ['Half of all chief mediators were women, and their participation made no difference', 'Women were banned from all peace processes by law', 'Women’s participation made agreements fail more often'],
          'The report lists barriers to participation: a narrow view of peace as only ending violence, a focus on state rather than human security, weaker influence of the UN in today’s mediation, and the reluctance of conflict parties to share power.'],
        ['In her Nobel lecture (2011), how does Leymah Gbowee describe the beginning of Women of Liberia Mass Action for Peace?',
          'In early 2003 seven women gathered in a makeshift office to discuss the war approaching the capital, Monrovia, and began the campaign "armed with nothing but our conviction and $10"',
          ['It was founded by the United Nations with a large budget', 'It began as a political party in 1989', 'It was organised by the armed groups themselves'],
          'Gbowee shared the 2011 prize with Ellen Johnson Sirleaf and Tawakkol Karman. Her lecture names women who lost their lives working for peace and receives the prize "in the name of women who continue to work for peace, equality and justice".']],
      xj: [['オライリー、オー・スーラヴァーン、パッフェンホルツ『和平づくりを考えなおす：和平のプロセスでの女性の役割』（IPI、2015年）によると、1992〜2011年に女性は主任の仲介者と交渉する人のどれだけで、統計の研究はその参加について何を見つけた？',
          '主任の仲介者のわずか2パーセント、交渉する人の9パーセントが女性だった。女性が交渉する人・仲介者・署名する人として加わると、合意が少なくとも2年つづく確率は20パーセント、15年つづく確率は35パーセント高かった',
          ['主任の仲介者の半分が女性で、その参加は何も変えなかった', '女性は法によってすべての和平のプロセスから閉め出されていた', '女性が加わると、合意はもっと失敗した'],
          '報告は参加のかべをあげる。平和を暴力を終わらせることだけと見るせまい見方、人間の安全より国の安全を重く見ること、いまの仲介での国連の影響の弱さ、そして紛争の当事者が力を分けたがらないことだ。'],
        ['ノーベル賞の講演（2011年）で、リーマ・ボウイーは「平和のためのリベリア女性の大行動」の始まりをどう語る？',
          '2003年のはじめ、7人の女性がまにあわせの事務所に集まり、首都モンロビアにせまる戦争について話し合い、「信念と10ドルのほかは何ももたずに」運動を始めた',
          ['国連が大きな予算でつくった', '1989年に政党として始まった', '武装集団自身が組織した'],
          'ボウイーは2011年の賞を、エレン・ジョンソン・サーリーフとタワックル・カルマンと分けあった。講演は、平和のために働いて命を失った女性たちの名をあげ、「平和・平等・正義のために働きつづける女性たちの名において」賞を受けると言う。']],
      f: { tm: 'Example: "I checked who was at the table in a decision at my university: the committee that planned the new campus bus routes. It had six members: four administrators, one bus company manager and one student representative. No one represented night-shift staff or students with disabilities, the two groups most affected. I asked both groups for their top concern (safe stops after 10 p.m.; step-free buses) and brought a one-page note to the committee. Two of our three suggestions were adopted. Inclusion changed what the committee saw as the problem."',
        tmj: '例：「大学のある決定で、だれが席にいたかを調べた。新しい学内バスの路線を決める委員会だ。メンバーは6人で、事務の人4人、バス会社の人1人、学生の代表1人だった。いちばん影響を受ける、夜勤の職員と障がいのある学生を代表する人はいなかった。2つのグループに、いちばんの心配（午後10時のあとの安全な停留所、段差のないバス）を聞き、1ページのメモを委員会にもっていった。3つの提案のうち2つが受け入れられた。ふくめることで、委員会が問題と見るものが変わった。」',
        refs: ['UN Security Council Resolution 1325 (2000), S/RES/1325', 'L. Gbowee with C. Mithers (2011), Mighty Be Our Powers, Beast Books', 'G. Reticker, director (2008), Pray the Devil Back to Hell, documentary film', 'J. Krause, W. Krause and P. Bränfors (2018), "Women’s Participation in Peace Negotiations and the Durability of Peace", International Interactions 44(6)'] },
      ...RD(src('L. Gbowee (2011), Nobel Lecture, Oslo, 10 December 2011', 'L・ボウイー「ノーベル賞講演」（2011年12月10日、オスロ、英語）', NB + '2011/gbowee/lecture/', 14,
          'How did the women’s campaign begin, and what did women experience in the war? What does Gbowee ask of the world, and how does she connect peace with equality and justice?',
          '女性たちの運動はどう始まり、女性たちは戦争で何を経験したか。ボウイーは世界に何をもとめ、平和を平等や正義とどう結びつけるか。'),
        src('M. O’Reilly, A. Ó Súilleabháin and T. Paffenholz (2015), Reimagining Peacemaking: Women’s Roles in Peace Processes, International Peace Institute, Executive Summary, Introduction and the sections on women’s impact', 'M・オライリーほか『和平づくりを考えなおす：和平のプロセスでの女性の役割』（2015年、国際平和研究所、英語）の要約・はじめに・女性の影響の部分', 'https://www.ipinst.org/wp-content/uploads/2015/06/IPI-E-pub-Reimagining-Peacemaking.pdf', 80,
          'What barriers keep women from high-level peacemaking? What does the evidence say about the effect of women’s participation, and how strong is that evidence? Which ways of including women does the report describe?',
          'どんなかべが、女性を高いレベルの和平づくりから遠ざけているか。証拠は女性の参加の効果について何と言い、その証拠はどれほど強いか。報告は女性を入れるどんなやり方を説明するか。'),
        tb('ip', '14.7', 'Critical Worldviews', '14-7-critical-worldviews', 7,
          'What does feminist theory say about the state and international relations? How does this view explain why women have been absent from peace tables?',
          'フェミニズムの理論は、国と国際関係について何と言うか。この見方は、女性が和平の席にいなかったことをどう説明するか。')),
      px: [['What did the Liberian women do at the Accra talks?', 'They sat outside the hall and blocked the doors until an agreement was reached.', '2003.'],
        ['Who led Women of Liberia Mass Action for Peace?', 'Leymah Gbowee, among others.', 'Nobel 2011.'],
        ['What does Resolution 1325 call for?', 'Women’s participation in peace and security and their protection in war.', '2000.'],
        ['What share of chief mediators were women, 1992–2011?', 'About 2 percent.', 'IPI.'],
        ['How did women’s participation relate to peace lasting 15 years?', 'It was linked to about a 35 percent higher probability.', 'Correlation.'],
        ['What is the broader lesson?', 'Including more of the people affected tends to make peace processes stronger.', 'Inclusion.']],
      pxj: [['リベリアの女性たちはアクラの話し合いで何をした？', '会場の外にすわり、合意までドアをふさいだ。', '2003年。'],
        ['「平和のためのリベリア女性の大行動」をひきいたのは？', 'リーマ・ボウイーたち。', '2011年のノーベル賞。'],
        ['決議1325は何をもとめる？', '平和と安全への女性の参加と、戦争の中での保護。', '2000年。'],
        ['1992〜2011年、主任の仲介者のうち女性はどれだけ？', '約2パーセント。', 'IPI。'],
        ['女性の参加は、平和が15年つづくこととどう関係した？', '確率が約35パーセント高いことと結びついていた。', '相関。'],
        ['もっと広い教訓は？', '影響を受ける人をより多くふくむと、和平のプロセスは強くなりやすい。', 'ふくめる。']]
    },
    las360u12: {
      w: ['In July 1995 about 8,000 Muslim men and boys were killed at Srebrenica in Bosnia, in an area the UN had declared safe and where Dutch peacekeepers were present. The Brahimi Report, written five years later, admitted that the UN had "repeatedly failed" to meet the challenge of the previous decade.',
        null,
        null,
        'UN peacekeeping began in 1948 with unarmed military observers in the Middle East, monitoring a truce. Traditional peacekeeping meant lightly armed or unarmed personnel watching a ceasefire with the consent of the parties; later missions in civil wars took on far more tasks.',
        'Fortna explains that peacekeepers help adversaries keep peace by making surprise attack more difficult, by reducing uncertainty about the enemy’s intentions, and by preventing and controlling accidents and incidents that could spiral back into war. These are answers to the information and commitment problems of lecture 3.'],
      wj: ['1995年7月、ボスニアのスレブレニツァで、国連が安全地帯と宣言し、オランダの平和維持部隊がいた所で、約8,000人のイスラム教徒の男性と少年が殺された。5年後に書かれたブラヒミ報告は、国連がそれまでの10年の課題に「何度もこたえられなかった」とみとめた。',
        null,
        null,
        '国連の平和維持は1948年、中東で休戦を見守る、武器をもたない軍の監視団から始まった。昔ながらの平和維持は、当事者の同意のもとで、軽く武装した、または武器をもたない人員が停戦を見守ることだった。のちの内戦での任務は、ずっと多くの仕事を引き受けた。',
        'フォートナは、平和維持の人員は、不意打ちをむずかしくし、相手の意図についての不確かさをへらし、戦争にもどるきっかけになりうる事故や出来事をふせぎ、おさえることで、敵どうしが平和をたもつのを助けると説明する。これは第3講の情報とコミットメントの問題への答えだ。'],
      r: {
        1: ['A journalist compares countries after civil wars and notices that peace often broke down where peacekeepers were sent. She concludes: "Peacekeepers make peace fail." Based on Fortna’s research, what is the key flaw in this reasoning?',
          'Peacekeepers are usually sent to the hardest cases; once researchers take that into account, peace lasts much longer where peacekeepers are present',
          ['There is no flaw: peacekeepers always make wars longer', 'Peacekeepers are only ever sent to easy cases', 'Peace cannot be measured, so no comparison is possible'],
          'This is a selection problem. Fortna studies where peacekeepers tend to be deployed and finds they go to difficult situations, which makes them look worse in a simple comparison. Duration analysis that accounts for this shows that peacekeeping significantly increases the chances that peace will last.'],
        2: ['A citizen says: "After Rwanda, Srebrenica and the cholera outbreak in Haiti, the UN peacekeeping system should be shut down." Based on this lecture, what is the most reasonable response?',
          'The failures were real and must be fixed, but an institution should be judged against the realistic alternative of having no peacekeepers, and studies across many conflicts find that peacekeeping on average helps',
          ['The failures prove that peacekeeping never works anywhere', 'The failures should be ignored because peacekeepers mean well', 'Peacekeeping should be judged only by its best success'],
          'The Brahimi Report admitted repeated failure and called for clear, credible and achievable mandates, enough resources and the ability to project credible force, adding that force alone cannot create peace, only the space in which peace may be built. Comparative studies show the average effect is positive. Both facts belong in a fair judgement.']
        },
      rj: {
        1: ['ある記者が、内戦のあとの国々をくらべ、平和維持部隊が送られた所で平和がよくこわれたことに気づく。そして「平和維持部隊は平和を失敗させる」と結論する。フォートナの研究にもとづくと、この考え方のいちばんのあやまりは？',
          '平和維持部隊はふつういちばんむずかしい所に送られる。研究者がそれを考えに入れると、平和維持部隊がいる所のほうが平和はずっと長くつづく',
          ['あやまりはない。平和維持部隊はいつも戦争を長くする', '平和維持部隊はやさしい所にしか送られない', '平和ははかれないので、くらべられない'],
          'これはえらばれ方の問題だ。フォートナは、平和維持部隊がどこに送られやすいかを調べ、むずかしい状況に行くので、単純なくらべ方では悪く見えると見つける。それを考えに入れた期間の分析では、平和維持は平和がつづく見こみを大きく高める。'],
        2: ['ある市民が言う。「ルワンダ、スレブレニツァ、ハイチのコレラのあとでは、国連の平和維持の仕組みはやめるべきだ」。この講にもとづくと、いちばん筋の通った答えは？',
          '失敗は本当で、直さなければならない。けれども制度は、平和維持部隊がいないという現実の選択肢とくらべて判断すべきで、多くの紛争をくらべた研究では、平和維持は平均して役に立つ',
          ['失敗は、平和維持がどこでも決して効かないことの証明だ', '平和維持部隊は善意なので、失敗は気にしなくてよい', '平和維持は、いちばんの成功だけで判断すべきだ'],
          'ブラヒミ報告は、くり返された失敗をみとめ、はっきりして、しんじられ、実行できる任務、十分な資源、しんじられる力を示す能力をもとめた。そして力だけでは平和はつくれず、平和をきずける空間をつくれるだけだとつけくわえた。くらべる研究は、平均の効果がプラスだと示す。公正な判断には、両方の事実が入る。']
        },
      x: [['According to the Report of the Panel on United Nations Peace Operations (the Brahimi Report, 2000), what had the UN learned "bitterly and repeatedly" over the previous decade?',
          'That no amount of good intentions can substitute for the fundamental ability to project credible force if complex peacekeeping is to succeed, though force alone cannot create peace but only the space in which peace may be built',
          ['That peacekeepers should never carry any weapons', 'That the Security Council should stop sending missions', 'That member states had given too much money'],
          'The report also asks for clear, credible and achievable mandates and for member states to summon the political will to support the UN politically, financially and operationally. Its frankness about failure is itself a model of how an institution can learn.'],
        ['According to Virginia Page Fortna, "Interstate Peacekeeping: Causal Mechanisms and Empirical Effects" (2004), what is the effect of peacekeeping after wars between states, and how does it work?',
          'All else equal, peacekeeping significantly increases the chances that peace will last, by making surprise attack harder, reducing uncertainty about intentions, and preventing and controlling incidents that could spiral back into war',
          ['Peacekeeping has no measurable effect at all', 'Peacekeeping works by choosing a winner and enforcing victory', 'Peacekeeping works only when the war has already restarted'],
          'Fortna also examines where peacekeepers are deployed, to take into account that they may go to harder or easier cases. Her later book extended the analysis to civil wars, with a similar overall result.']],
      xj: [['国連平和活動パネルの報告（ブラヒミ報告、2000年）によると、国連はそれまでの10年で何を「苦く、くり返し」学んだ？',
          '複雑な平和維持が成功するには、どれほどの善意も、しんじられる力を示す根本の能力のかわりにはならない。ただし力だけでは平和はつくれず、平和をきずける空間をつくれるだけだ',
          ['平和維持の人員は決して武器をもつべきではない', '安全保障理事会は任務を送るのをやめるべきだ', '加盟国はお金を出しすぎていた'],
          '報告は、はっきりして、しんじられ、実行できる任務と、加盟国が国連を政治・お金・実務で支える政治の意志をもつこともとめる。失敗についての率直さそのものが、制度が学ぶやり方の手本だ。'],
        ['ヴァージニア・ペイジ・フォートナ「国家間の平和維持：因果の仕組みと実証の効果」（2004年）によると、国どうしの戦争のあとの平和維持の効果は何で、それはどう働く？',
          'ほかの条件が同じなら、平和維持は平和がつづく見こみを大きく高める。不意打ちをむずかしくし、意図についての不確かさをへらし、戦争にもどるきっかけになりうる出来事をふせぎ、おさえることによって',
          ['平和維持にはまったくはかれる効果がない', '平和維持は勝者を選び、勝利をおしつけることで働く', '平和維持は戦争がもうまた始まったときだけ働く'],
          'フォートナは、平和維持部隊がどこに送られるかも調べ、むずかしい場合ややさしい場合に行くかもしれないことを考えに入れる。のちの本では内戦にも分析を広げ、全体として似た結果を得た。']],
      f: { tm: 'Example: "I evaluated one UN mission, the force in South Sudan, by comparing it with the realistic alternative rather than with perfection. From the mission’s public reports I listed what it did well (sheltering civilians at its bases during the 2013 and 2016 fighting) and what failed (an independent inquiry found peacekeepers did not respond to attacks nearby in 2016). Then I asked what would likely have happened without it. My judgement: a flawed mission that saved many lives, which needed a clearer mandate and better command, as the Brahimi Report recommends."',
        tmj: '例：「国連の1つの任務、南スーダンの部隊を、完全さではなく現実の選択肢とくらべて評価した。任務の公の報告から、うまくいったこと（2013年と2016年の戦闘のあいだ、基地で市民をかくまったこと）と失敗（2016年に近くの攻撃に平和維持部隊がこたえなかったと独立の調査が見つけたこと）を書き出した。つぎに、任務がなければ何が起きていそうかを考えた。わたしの判断：多くの命を救ったが欠点のある任務で、ブラヒミ報告がすすめるように、もっとはっきりした任務と、よりよい指揮が必要だった。」',
        refs: ['V. P. Fortna (2004), "Does Peacekeeping Keep Peace? International Intervention and the Duration of Peace after Civil War", International Studies Quarterly 48(2)', 'L. Hultman, J. Kathman and M. Shannon (2013), "United Nations Peacekeeping and Civilian Protection in Civil War", American Journal of Political Science 57(4)', 'B. F. Walter, L. M. Howard and V. P. Fortna (2021), "The Extraordinary Relationship between Peacekeeping and Peace", British Journal of Political Science 51(4)', 'UN Secretary-General (1999), Report on the fall of Srebrenica, A/54/549'] },
      ...RD(src('Report of the Panel on United Nations Peace Operations (2000), A/55/305–S/2000/809 (the Brahimi Report), Executive Summary and Part I', '国連平和活動パネルの報告（2000年、ブラヒミ報告、英語）の要約と第1部', 'https://peacekeeping.un.org/sites/default/files/a_55_305_e_brahimi_report.pdf', 45,
          'What does the Panel say about the UN’s record in the 1990s? What does it mean by clear, credible and achievable mandates? Why does it say both that credible force is needed and that force alone cannot create peace?',
          'パネルは1990年代の国連の記録について何と言うか。はっきりして、しんじられ、実行できる任務とは何か。しんじられる力が要ると言いながら、力だけでは平和はつくれないとも言うのはなぜか。'),
        src('V. P. Fortna (2004), "Interstate Peacekeeping: Causal Mechanisms and Empirical Effects", World Politics 56(4) (author’s version, Columbia University), abstract, introduction, mechanisms and conclusion', 'V・P・フォートナ「国家間の平和維持：因果の仕組みと実証の効果」（2004年、著者の版、英語）の要旨・はじめに・仕組み・結論', 'https://www.columbia.edu/~vpf4/WP%20pk%20text.pdf', 35,
          'Through which mechanisms can peacekeepers keep peace? Why must the study ask where peacekeepers are sent? What does the duration analysis find?',
          '平和維持の人員は、どんな仕組みで平和をたもてるか。研究はなぜ、平和維持部隊がどこに送られるかを問わなければならないのか。期間の分析は何を見つけるか。'),
        src('Charter of the United Nations (1945), Chapter VI (Articles 33–38) and Chapter VII (Articles 39–42)', '国連憲章（1945年、英語）の第6章（第33〜38条）と第7章（第39〜42条）', 'https://www.un.org/en/about-us/un-charter/full-text', 12,
          'What is the difference between the peaceful settlement of disputes in Chapter VI and the measures of Chapter VII? Where would peacekeeping fit, given that the Charter never mentions it?',
          '第6章の争いの平和的な解決と、第7章の措置はどうちがうか。憲章は平和維持にふれていないが、平和維持はどこにあてはまるだろうか。'),
        tb('ip', '15.4', 'How Do Regional IGOs Contribute to Global Governance?', '15-4-how-do-regional-igos-contribute-to-global-governance', 25,
          'How do regional organizations such as the African Union and ASEAN take part in peacekeeping and conflict management? What are their strengths and weaknesses compared with the UN?',
          'アフリカ連合や ASEAN のような地域の機関は、平和維持と紛争の管理にどうかかわるか。国連とくらべて、強みと弱みは何か。'),
        qp('ip', 15, 'rq', 'Answer five review questions on global governance. Then write one sentence each on a failure and a success of UN peacekeeping and say what made the difference.', '世界のガバナンスの復習問題を5つ解こう。つぎに、国連の平和維持の失敗と成功を1文ずつ書き、何がちがいを生んだか書こう。')),
      px: [['How did UN peacekeeping begin?', 'With unarmed military observers in the Middle East in 1948.', 'Truce.'],
        ['Name one famous failure of peacekeeping.', 'Srebrenica 1995, where about 8,000 men and boys were killed in a UN safe area.', 'Bosnia.'],
        ['What did Fortna find?', 'Peace lasts much longer where peacekeepers are present, even though they go to hard cases.', 'Selection.'],
        ['How do peacekeepers help keep peace?', 'They make surprise attack harder, reduce uncertainty and control incidents.', 'Commitment.'],
        ['What did the Brahimi Report say about force?', 'Credible force is needed, but force alone only creates space for peace.', '2000.'],
        ['How should an institution be judged?', 'Against the realistic alternative, while fixing what failed.', 'Not perfection.']],
      pxj: [['国連の平和維持はどう始まった？', '1948年、中東の武器をもたない軍の監視団から。', '休戦。'],
        ['平和維持の有名な失敗を1つあげよ。', '1995年のスレブレニツァ。国連の安全地帯で約8,000人の男性と少年が殺された。', 'ボスニア。'],
        ['フォートナは何を見つけた？', 'むずかしい所に行くのに、平和維持部隊がいると平和はずっと長くつづく。', 'えらばれ方。'],
        ['平和維持の人員はどう平和をたもつのを助ける？', '不意打ちをむずかしくし、不確かさをへらし、出来事をおさえる。', 'コミットメント。'],
        ['ブラヒミ報告は力について何と言った？', 'しんじられる力は要るが、力だけでは平和のための空間しかつくれない。', '2000年。'],
        ['制度はどう判断すべき？', '失敗を直しながら、現実の選択肢とくらべて。', '完全さではない。']]
    },
    las360u13: {
      w: [null,
        'The Indus Waters Treaty was signed in 1960 after nine years of negotiations with the help of the World Bank, also a signatory. It gives the western rivers (Indus, Jhelum, Chenab) to Pakistan and the eastern rivers (Ravi, Beas, Sutlej) to India. It survived the wars of 1965 and 1971, but in April 2025 India declared it in abeyance.',
        'A 2019 review in which experts assessed the evidence concluded that climate has affected the risk of armed conflict, but much less than factors such as poverty, weak government and past violence. Climate is a stress multiplier, not usually the main cause.',
        'About 310 river basins are shared by two or more countries, and they hold a large share of the world’s fresh water. The Basins at Risk project, using an older map, counted 263 international basins. Shared rivers mean that upstream and downstream countries depend on each other.',
        'The Indus Treaty created the Permanent Indus Commission, with one commissioner from each country, and set out steps for disagreements: questions go to the Commission, differences to a Neutral Expert, and disputes to a Court of Arbitration. Data sharing and clear rules for dry years work the same way, turning competition into procedure.'],
      wj: [null,
        'インダス川水利条約は、世界銀行の助けで9年の交渉のあと1960年に署名され、世界銀行も署名した。西の川（インダス・ジェルム・チェナブ）をパキスタンに、東の川（ラヴィ・ビアス・サトレジ）をインドにわりあてる。1965年と1971年の戦争をのりこえたが、2025年4月、インドは条約の停止を宣言した。',
        '2019年に専門家が証拠を評価したまとめは、気候は武力紛争の危険に影響してきたが、貧しさ・弱い政府・過去の暴力のような要因よりずっと小さいと結論した。気候はふつう、おもな原因ではなく、ストレスを大きくするものだ。',
        '約310の流域が2つ以上の国に分けもたれ、世界の淡水の大きな部分をふくむ。「危険な流域」計画は、古い地図で263の国際流域を数えた。川を分けもつことは、上流の国と下流の国がたがいにたよりあうことを意味する。',
        'インダス条約は、両国から1人ずつ委員が出るインダス常設委員会をつくり、意見のちがいへの手順を決めた。「問い」は委員会へ、「相違」は中立の専門家へ、「紛争」は仲裁裁判所へ。データの共有や、かわいた年のためのはっきりしたルールも同じように働き、競争を手続きに変える。'],
      r: {
        0: ['A television documentary says: "Water scarcity is driving the world toward water wars; countries sharing rivers are bound to fight." Based on the Basins at Risk research, which response is best supported by the evidence?',
          'From 1948 to 1999 most interactions over shared water were cooperative, no formal war was declared over water, and conflict risk rose mainly with rapid change such as new dams, while treaties helped reduce it',
          ['The documentary is right: most water interactions have been wars', 'Countries sharing rivers never interact at all', 'Water has nothing to do with international relations'],
          'Yoffe, Wolf and Giordano coded 1,831 events: 67 percent cooperative, 28 percent conflictive and the rest neutral, with no formal declarations of war over water. No single factor such as climate or water stress explained conflict; rapid or extreme changes in a basin and the absence of institutions mattered more.']
        },
      rj: {
        0: ['あるテレビのドキュメンタリーが言う。「水不足が世界を水戦争に向かわせている。川を分けもつ国々は戦うにきまっている」。「危険な流域」の研究にもとづくと、証拠がいちばんささえる答えは？',
          '1948年から1999年まで、分けもつ水をめぐるやりとりの多くは協力で、水をめぐって正式に戦争が宣言されたことはなく、紛争の危険は新しいダムのような急な変化でおもに高まり、条約がそれを下げるのを助けた',
          ['ドキュメンタリーは正しい。水をめぐるやりとりの多くは戦争だった', '川を分けもつ国々はまったくやりとりしない', '水は国際関係と何の関係もない'],
          'ヨフェ、ウルフ、ジョルダーノは1,831の出来事を分類した。67パーセントが協力、28パーセントが対立、のこりは中立で、水をめぐる正式な宣戦布告はなかった。気候や水のストレスのような1つの要因では紛争は説明できず、流域の急な、または極端な変化と、制度がないことのほうが大事だった。']
        },
      x: [['According to Yoffe, Wolf and Giordano’s Basins at Risk study of international freshwater events from 1948 to 1999, which indicators were most promising for predicting water conflict?',
          'Rapid or extreme changes in a basin’s institutional or physical system, such as a basin becoming international or the building of large dams, together with the absence of institutional mechanisms such as freshwater treaties',
          ['Climate alone, since all water conflict is caused by drought', 'Government type alone, since only dictatorships fight over water', 'The number of fish in a river'],
          'The authors found that no single indicator, including climate, water stress, government type or dependence on water for agriculture, explained conflict and cooperation. Even significant factors such as high population density or low income explained only a small part. Change outpacing institutions was the key risk.'],
        ['According to the World Bank’s fact sheet on the Indus Waters Treaty, how does the treaty handle disagreements between India and Pakistan?',
          'Questions are handled by the Permanent Indus Commission, differences by a Neutral Expert and disputes by a Court of Arbitration, with the World Bank’s role limited and procedural',
          ['The World Bank decides every disagreement itself', 'Disagreements must be settled by force', 'The treaty has no procedure for disagreements'],
          'A graded procedure lets small issues be settled by the two commissioners and reserves outside bodies for harder cases. The treaty’s survival through two wars shows the value of such institutions; the 2025 suspension shows that they still depend on political will.']],
      xj: [['1948〜1999年の国際的な淡水の出来事についての、ヨフェ・ウルフ・ジョルダーノの「危険な流域」の研究によると、水の紛争を予測するのにいちばん見こみのある手がかりは？',
          '流域が国際的になることや大きなダムをつくることのような、流域の制度や自然の仕組みの急な、または極端な変化と、淡水の条約のような制度の仕組みがないこと',
          ['すべての水の紛争は日照りが原因なので、気候だけ', '水をめぐって戦うのは独裁の国だけなので、政府の型だけ', '川の魚の数'],
          '著者たちは、気候・水のストレス・政府の型・農業への水のたよりかたなど、どの1つの手がかりも、紛争と協力を説明しないと見つけた。人口の密度の高さや所得の低さのような意味のある要因でさえ、説明できるのは小さな部分だけだった。制度より速く進む変化が、いちばんの危険だった。'],
        ['インダス川水利条約についての世界銀行の説明によると、条約はインドとパキスタンの意見のちがいをどうあつかう？',
          '「問い」はインダス常設委員会、「相違」は中立の専門家、「紛争」は仲裁裁判所があつかい、世界銀行の役割はかぎられた手続きのものだ',
          ['世界銀行がすべての意見のちがいを自分で決める', '意見のちがいは力で解決しなければならない', '条約には意見のちがいのための手続きがない'],
          '段階のある手続きは、小さな問題を2人の委員で解決させ、外の機関はむずかしい場合のためにとっておく。条約が2つの戦争をのりこえたことは、こうした制度の値打ちを示す。2025年の停止は、それでも制度が政治の意志にたよることを示す。']],
      f: { tm: 'Example: "I studied the water shared by two neighbouring farming villages in my grandparents’ county. Both take water from the same reservoir. In the drought of 2022 there were angry meetings, but no fights, because a 1990s agreement already set a rule: in dry years each village gets water on alternate days, and a joint committee publishes the reservoir level every Monday. I compared this with Wolf’s findings: the risk was a rapid change (the drought), and the protection was an institution with shared data and a rule for dry years."',
        tmj: '例：「祖父母の郡で、となりあう2つの農村が分けもつ水を調べた。両方が同じため池から水をとる。2022年の日照りでははげしい話し合いがあったが、けんかにはならなかった。1990年代の取り決めに、かわいた年はそれぞれの村が1日おきに水をとり、共同の委員会が毎週月曜にため池の水位を知らせるというルールがあったからだ。ウルフの結果とくらべた。危険は急な変化（日照り）で、守りは、データを分けあい、かわいた年のルールをもつ制度だった。」',
        refs: ['A. T. Wolf, S. B. Yoffe and M. Giordano (2003), "International waters: identifying basins at risk", Water Policy 5(1)', 'K. J. Mach and others (2019), "Climate as a risk factor for armed conflict", Nature 571', 'E. Ostrom (1990), Governing the Commons, Cambridge University Press', 'Indus Waters Treaty (1960), United Nations Treaty Series 419'] },
      ...RD(src('S. Yoffe, A. T. Wolf and M. Giordano, "Conflict and Cooperation over International Freshwater Resources: Indicators and Findings of the Basins at Risk Project", Chapter 4 of the Basins at Risk study, Oregon State University Program in Water Conflict Management and Transformation', 'S・ヨフェ、A・T・ウルフ、M・ジョルダーノ「国際的な淡水をめぐる対立と協力：危険な流域計画の手がかりと結果」（オレゴン州立大学、英語）', 'https://transboundarywaters.ceoas.oregonstate.edu/sites/transboundarywaters.ceoas.oregonstate.edu/files/Database/ResearchProjects/BAR/BAR_chapter4.pdf', 100,
          'How did the authors define and score water events? What share were cooperative and conflictive? Which indicators did not explain conflict, and which did? What do they recommend watching?',
          '著者たちは水の出来事をどう定義し、点をつけたか。協力と対立はそれぞれどれだけだったか。どの手がかりが紛争を説明せず、どれが説明したか。何を見守るようすすめるか。'),
        src('World Bank, "Fact Sheet: The Indus Waters Treaty 1960 and the Role of the World Bank"', '世界銀行「インダス川水利条約（1960年）と世界銀行の役割」（英語）', 'https://www.worldbank.org/en/region/sar/brief/fact-sheet-the-indus-waters-treaty-1960-and-the-world-bank', 10,
          'How are the rivers divided? What does the Permanent Indus Commission do? How are questions, differences and disputes handled, and what is the World Bank’s role?',
          '川はどう分けられているか。インダス常設委員会は何をするか。問い・相違・紛争はどうあつかわれ、世界銀行の役割は何か。'),
        tb('ip', '16.5', 'From the 1990s to the 2020s: Current Issues in IPE', '16-5-from-the-1990s-to-the-2020s-current-issues-in-ipe', 15,
          'Read the parts on climate change and the environment. How do global economic and environmental pressures create new reasons for both conflict and cooperation?',
          '気候変動と環境の部分を読もう。世界の経済と環境のプレッシャーは、対立と協力の両方の新しい理由をどうつくるか。'),
        qp('pe', 12, 'ct', 'Answer two critical thinking questions on environmental protection. Then design a simple rule for two countries sharing a river in a drought year, and say how both would check that it is kept.', '環境の保護についての考える問いを2つ解こう。つぎに、日照りの年に川を分けもつ2つの国のためのかんたんなルールをつくり、両方がそれが守られているかどうやってたしかめるか書こう。')),
      px: [['What share of water events from 1948 to 1999 were cooperative?', 'About two thirds (67 percent).', '1,831 events.'],
        ['Were any formal wars declared over water in that period?', 'No.', 'Cooperation.'],
        ['What raised the risk of water conflict most?', 'Rapid change, such as new dams or a basin becoming international, without institutions.', 'Change vs. institutions.'],
        ['How does the Indus Treaty divide the rivers?', 'Western rivers to Pakistan, eastern rivers to India.', '1960.'],
        ['What happened to the Indus Treaty in 2025?', 'India declared it in abeyance after a deadly attack.', 'Limits.'],
        ['What did a 2019 expert review say about climate and conflict?', 'Climate matters, but much less than poverty, weak government and past violence.', 'Multiplier.']],
      pxj: [['1948〜1999年の水の出来事のうち、協力はどれだけ？', '約3分の2（67パーセント）。', '1,831の出来事。'],
        ['その時期に、水をめぐって正式に宣言された戦争はあった？', 'なかった。', '協力。'],
        ['水の紛争の危険をいちばん高めたのは？', '制度がないまま進む、新しいダムや流域の国際化のような急な変化。', '変化と制度。'],
        ['インダス条約は川をどう分ける？', '西の川をパキスタンに、東の川をインドに。', '1960年。'],
        ['2025年にインダス条約はどうなった？', '死者の出た攻撃のあと、インドが停止を宣言した。', '限界。'],
        ['2019年の専門家のまとめは、気候と紛争について何と言った？', '気候は影響するが、貧しさ・弱い政府・過去の暴力よりずっと小さい。', 'ストレスを大きくするもの。']]
    },
    las360u14: {
      w: ['The Russell–Einstein Manifesto of July 1955 led to the Pugwash Conferences on Science and World Affairs, where scientists from both sides of the Cold War met privately. Joseph Rotblat, who signed the Manifesto, quoted it again in his 1995 Nobel lecture when Pugwash and he received the Peace Prize.',
        null,
        null,
        'The Manifesto closes: "We appeal, as human beings, to human beings: Remember your humanity, and forget the rest." It speaks "not as members of this or that nation, continent or creed, but as human beings", the stance that allowed scientists from rival blocs to meet.',
        'Recorded casualties from landmines fell sharply in the decade after the Ottawa Treaty, as stockpiles were destroyed and minefields cleared. They rose again later with new wars and improvised mines, a reminder that treaties need continuing work and that progress can be reversed.'],
      wj: ['1955年7月のラッセル＝アインシュタイン宣言は、冷戦の両側の科学者がないしょで会う「科学と世界の問題についてのパグウォッシュ会議」につながった。宣言に署名したジョセフ・ロートブラットは、1995年にパグウォッシュとともに平和賞を受けたとき、ノーベル賞の講演でまた宣言を引いた。',
        null,
        null,
        '宣言はこう結ぶ。「わたしたちは、人間として、人間にうったえる。あなたがたの人間性を思い出し、そのほかのことはわすれよ」。宣言は「あの国、あの大陸、あの信条の一員としてではなく、人間として」語る。この立場が、対立する陣営の科学者が会うことを可能にした。',
        '地雷による記録された死傷者は、オタワ条約のあとの10年に、たくわえがこわされ、地雷原が取りのぞかれるにつれて大きく減った。のちに新しい戦争と手製の地雷でまたふえた。条約にはつづく努力が要り、進歩は逆もどりしうることを思い出させる。'],
      r: {
        1: ['A group of students wants their country to sign an international ban on a weapon that harms civilians long after wars end. They have no money and no political office. Based on the International Campaign to Ban Landmines, which strategy is most promising?',
          'Join or build a broad coalition of organisations, gather evidence from affected people, and work with sympathetic governments that can lead a treaty process',
          ['Wait for the most powerful military states to act first', 'Work alone and avoid other organisations so that the message stays pure', 'Give up, because citizens cannot affect international treaties'],
          'Jody Williams describes how a few organisations in 1992 grew into a coalition of 1,000 organisations in 60 countries, and how they worked with governments such as Canada to bring 121 countries to sign the ban in Ottawa in 1997. The campaign shows that coalitions plus willing states can move a treaty even without the great powers.'],
        2: ['In 2025 several countries bordering Russia, including Finland, Poland and the Baltic states, began to withdraw from the Ottawa Treaty, citing their security. A student asks whether this proves the treaty was useless. Based on this lecture, what is the best answer?',
          'No: the treaty helped cut casualties sharply for years, but the withdrawals show that peace agreements must be maintained, debated and renewed by each generation as conditions change',
          ['Yes: any treaty that a country leaves was always worthless', 'Yes: landmines were never used before the treaty', 'No: all countries remain bound forever whatever they decide'],
          'Many states joined and casualties fell, yet several major military powers never joined, and new wars raised casualties again. A treaty is a tool that works while states support it. Its value lies in what it achieved and in the norm it sets, which people must keep defending.']
        },
      rj: {
        1: ['学生のグループが、戦争のあとも長く市民を傷つける兵器を禁じる国際的な取り決めに、自分の国が署名することをのぞんでいる。お金も政治の役職もない。地雷禁止国際キャンペーンにもとづくと、いちばん見こみのある戦略は？',
          '団体の広い連合に加わるか、それをつくり、被害を受けた人々から証拠を集め、条約づくりをひきいることのできる、理解のある政府と組む',
          ['いちばん強い軍事の国がまず動くまで待つ', 'メッセージがにごらないよう、ほかの団体をさけて1人で動く', '市民は国際条約に影響できないので、あきらめる'],
          'ジョディ・ウィリアムズは、1992年のいくつかの団体が、60か国の1,000の団体の連合になり、カナダのような政府と組んで、1997年にオタワで121か国に禁止の条約に署名させたことを語る。このキャンペーンは、連合とやる気のある国があれば、大国ぬきでも条約を動かせることを示す。'],
        2: ['2025年、フィンランド・ポーランド・バルト三国など、ロシアと国境を接するいくつかの国が、安全を理由にオタワ条約からぬけはじめた。学生が、これは条約が役に立たなかったことの証明かとたずねる。この講にもとづくと、いちばんよい答えは？',
          'ちがう。条約は何年も死傷者を大きく減らすのを助けたが、ぬける国が出たことは、条件が変わる中で、平和の取り決めは世代ごとに守られ、議論され、新しくされなければならないことを示す',
          ['そうだ。ある国がぬけた条約は、はじめから値打ちがなかった', 'そうだ。条約の前に地雷が使われたことはなかった', 'ちがう。どの国も何を決めても永遠にしばられる'],
          '多くの国が加わり、死傷者は減ったが、いくつかの大きな軍事の国は加わらず、新しい戦争で死傷者はまたふえた。条約は、国々がささえるあいだ働く道具だ。その値打ちは、なしとげたことと、それがつくる規範にあり、人々は守りつづけなければならない。']
        },
      x: [['In the Russell–Einstein Manifesto (1955), what stark choice do the signers put to the world, and in what capacity do they speak?',
          'Whether to put an end to the human race or to renounce war; they speak not as members of a nation, continent or creed but as human beings whose species’ continued existence is in doubt',
          ['Whether to build more weapons or fewer schools; they speak as government officials', 'Whether to explore space or the oceans; they speak as businessmen', 'Whether to choose communism or capitalism; they speak for one side'],
          'The Manifesto admits that "most of us are not neutral in feeling", yet asks readers to think of the issue as human beings. It ends with a short resolution calling on governments to find peaceful means to settle disputes.'],
        ['According to Jody Williams’s Nobel lecture (1997), how large had the International Campaign to Ban Landmines become, and what happened in Ottawa?',
          'It had become a coalition of 1,000 organisations working in 60 countries, and 121 countries came together in Ottawa to sign the treaty banning anti-personnel mines, with three ratifying on signature',
          ['It had 10 members, and the treaty was rejected', 'It was a government agency, and Ottawa hosted a military parade', 'It had no members, and the treaty was signed only by great powers'],
          'Williams describes the campaign’s "inauspicious beginning" and the partnership between civil society and governments. She also points out that most mine-affected countries are in the developing world and lack the resources to clear mines and care for victims, which is why assistance is part of the treaty.'],
        ['A community worries that a new factory will pollute its river. One resident says that ordinary people can do nothing. Using the tools of this whole course, which plan is most likely to work?',
          'Separate the immediate harm from the long-term conditions, find out what blocks an agreement with the factory, make information visible, build a broad coalition, include those affected and propose an institution such as a joint monitoring committee that makes promises believable',
          ['Threaten the factory with violence so that it leaves', 'Wait quietly and hope the problem disappears', 'Let one person negotiate in secret without telling anyone'],
          'This answer uses negative and positive peace (lecture 1), bargaining problems (lecture 3), transparency (lecture 4), nonviolent participation (lecture 7), inclusion (lecture 11) and institutions that make commitments credible (lectures 9, 12 and 13). Peace is maintained by such ordinary work at every scale.']],
      xj: [['ラッセル＝アインシュタイン宣言（1955年）で、署名した人々は世界にどんな厳しい選択をつきつけ、どんな立場で語る？',
          '人類を終わらせるか、戦争をすてるか。かれらは国・大陸・信条の一員としてではなく、種としてこれからも生きられるかがあやうい人間として語る',
          ['武器をふやすか学校をへらすか。政府の役人として語る', '宇宙を探検するか海を探検するか。実業家として語る', '共産主義か資本主義か。一方の側として語る'],
          '宣言は、「わたしたちの多くは、気持ちの上では中立ではない」とみとめながらも、読み手に、人間としてこの問題を考えるようもとめる。最後に、政府に争いを平和的な手段で解決するようよびかける短い決議でしめくくる。'],
        ['ジョディ・ウィリアムズのノーベル賞の講演（1997年）によると、地雷禁止国際キャンペーンはどれほど大きくなり、オタワで何が起きた？',
          '60か国で働く1,000の団体の連合になり、オタワで121か国が対人地雷を禁じる条約に署名し、3か国は署名と同時に批准した',
          ['メンバーは10で、条約はしりぞけられた', '政府の機関で、オタワでは軍のパレードがあった', 'メンバーはいなく、条約は大国だけが署名した'],
          'ウィリアムズは、キャンペーンの「さえない始まり」と、市民社会と政府の協力を語る。また、地雷の被害を受けた国の多くは発展途上国で、地雷を取りのぞき被害者をケアする資源がないと指摘する。だから支援も条約の一部になっている。'],
        ['ある地域の人々が、新しい工場が川をよごすのではと心配している。ある住民は、ふつうの人には何もできないと言う。この科目全体の道具を使うと、いちばんうまくいきそうな計画は？',
          'すぐの害と長い目の条件を分け、工場との取り決めをはばむものを見つけ、情報を見えるようにし、広い連合をつくり、影響を受ける人をふくめ、共同の監視の委員会のような、約束をしんじられるものにする制度を提案する',
          ['工場が出ていくよう、暴力でおどす', '問題が消えるのを静かに待つ', 'だれにも知らせず、1人がないしょで交渉する'],
          'この答えは、消極的平和と積極的平和（第1講）、取り決めの問題（第3講）、透明さ（第4講）、非暴力の参加（第7講）、ふくめること（第11講）、約束をしんじられるものにする制度（第9・12・13講）を使う。平和は、どの大きさでも、こうしたふだんの仕事でたもたれる。']],
      f: { tm: 'Example: "For my final task I chose one treaty and one local issue. The treaty: the Ottawa Convention. I read Jody Williams’s lecture and the treaty’s Articles 1 to 5, then the 2025 news on withdrawals, and wrote one paragraph on what the treaty achieved and one on why some states left. The local issue: a dangerous crossing near my school. Using the course tools, I made information visible (I counted 46 near-misses in one week), built a coalition (parents, two shop owners, the school), and proposed a small, reversible trial: a crossing guard for one month. The city agreed to the trial."',
        tmj: '例：「最後の課題に、1つの条約と1つの地元の問題をえらんだ。条約：オタワ条約。ジョディ・ウィリアムズの講演と条約の第1〜5条、そして2025年のぬける国のニュースを読み、条約がなしとげたことと、ある国々がぬけた理由を1段落ずつ書いた。地元の問題：学校の近くの危ない横断歩道。科目の道具を使い、情報を見えるようにし（1週間で46回のひやりを数えた）、連合をつくり（親、2人の店主、学校）、小さくもどせるためしとして、1か月の横断の見守り役を提案した。市はためしに同意した。」',
        refs: ['J. Rotblat, ed. (1972), Scientists in the Quest for Peace: A History of the Pugwash Conferences, MIT Press', 'M. A. Cameron, R. J. Lawson and B. W. Tomlin, eds. (1998), To Walk Without Fear: The Global Movement to Ban Landmines, Oxford University Press', 'International Campaign to Ban Landmines, Landmine Monitor (annual report)', 'M. Evangelista (1999), Unarmed Forces: The Transnational Movement to End the Cold War, Cornell University Press'] },
      ...RD(src('B. Russell, A. Einstein and others (1955), The Russell–Einstein Manifesto, 9 July 1955, Pugwash Conferences on Science and World Affairs', 'B・ラッセル、A・アインシュタインほか「ラッセル＝アインシュタイン宣言」（1955年7月9日、パグウォッシュ会議、英語）', 'https://pugwash.org/1955/07/09/statement-manifesto/', 9,
          'What danger do the signers describe, and what choice do they put before humanity? Why do they insist on speaking as human beings? What does the resolution at the end ask governments to do?',
          '署名した人々はどんな危険をえがき、人類にどんな選択をつきつけるか。なぜ人間として語ることにこだわるのか。最後の決議は政府に何をもとめるか。'),
        src('J. Rotblat (1995), Nobel Lecture, "Remember Your Humanity", Oslo, 10 December 1995', 'J・ロートブラット「ノーベル賞講演：あなたの人間性を思い出せ」（1995年12月10日、オスロ、英語）', NB + '1995/rotblat/lecture/', 27,
          'What does Rotblat say about nuclear weapons fifty years after the war? Why does he call for the abolition of war, not only of nuclear weapons? What does he ask of scientists?',
          'ロートブラットは、戦争から50年たった核兵器について何と言うか。なぜ核兵器だけでなく戦争そのものをなくすようもとめるのか。科学者に何をもとめるか。'),
        src('J. Williams (1997), Nobel Lecture, Oslo, 10 December 1997', 'J・ウィリアムズ「ノーベル賞講演」（1997年12月10日、オスロ、英語）', NB + '1997/williams/lecture/', 24,
          'How did the campaign grow, and how did civil society and governments work together? Why does Williams stress the developing world and victim assistance?',
          'キャンペーンはどう大きくなり、市民社会と政府はどう協力したか。ウィリアムズはなぜ発展途上国と被害者の支援を強調するのか。'),
        src('Convention on the Prohibition of the Use, Stockpiling, Production and Transfer of Anti-Personnel Mines and on their Destruction (1997), Articles 1–7, United Nations Treaty Collection', '対人地雷の使用・貯蔵・生産・移譲の禁止と廃棄の条約（1997年、国連条約集、英語）の第1〜7条', 'https://treaties.un.org/doc/Treaties/1997/09/19970918%2007-53%20AM/Ch_XXVI_05p.pdf', 15,
          'What does Article 1 forbid? What deadlines do the articles set for destroying stockpiles and clearing mined areas? How does Article 7 make states report what they do?',
          '第1条は何を禁じるか。たくわえをこわし、地雷原を取りのぞくのに、条文はどんな期限を決めているか。第7条は国にしたことをどう報告させるか。'),
        tb('ip', '15.5', 'Non-state Actors: Nongovernmental Organizations (NGOs)', '15-5-non-state-actors-nongovernmental-organizations-ngos', 10,
          'What are NGOs, and how do they influence international politics? Find the example of the landmine campaign and explain why it worked.',
          'NGO とは何で、国際政治にどう影響するか。地雷のキャンペーンの例を見つけ、なぜうまくいったか説明しよう。')),
      px: [['What did the Russell–Einstein Manifesto lead to?', 'The Pugwash Conferences, where scientists from both Cold War sides met.', '1955.'],
        ['How does the Manifesto end?', '"Remember your humanity, and forget the rest."', 'As human beings.'],
        ['What did the landmine campaign achieve?', 'The 1997 Ottawa Treaty banning anti-personnel mines.', 'Nobel 1997.'],
        ['How large was the ICBL by 1997?', 'About 1,000 organisations in 60 countries.', 'Coalition.'],
        ['What happened to landmine casualties after the treaty?', 'They fell sharply for a decade, then rose again with new wars.', 'Not permanent.'],
        ['What does the 2025 withdrawal show?', 'Peace agreements must be maintained and renewed.', 'Each generation.']],
      pxj: [['ラッセル＝アインシュタイン宣言は何につながった？', '冷戦の両側の科学者が会ったパグウォッシュ会議。', '1955年。'],
        ['宣言はどう結ぶ？', '「あなたがたの人間性を思い出し、そのほかのことはわすれよ」。', '人間として。'],
        ['地雷のキャンペーンは何をなしとげた？', '対人地雷を禁じる1997年のオタワ条約。', '1997年のノーベル賞。'],
        ['1997年までに地雷禁止国際キャンペーンはどれほど大きくなった？', '60か国で約1,000の団体。', '連合。'],
        ['条約のあと、地雷の死傷者はどうなった？', '10年のあいだ大きく減り、新しい戦争でまたふえた。', 'ずっとではない。'],
        ['2025年にぬける国が出たことは何を示す？', '平和の取り決めは守られ、新しくされなければならない。', '世代ごと。']]
    },
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las360', '2027-04', {
  "las360u9": {
    3: ["In the Aceh talks, what was the principle \"nothing is agreed until everything is agreed\" meant to do?","Keep small concessions from being wasted if the talks failed",["Force both sides to agree to everything on the first day","Let the mediator decide every point without the parties","Make sure the talks would end in less than one week, whatever the result was"],"Holding every point open until the whole package was agreed meant small concessions were not lost if the talks broke down."]
  }
}, {
  "las360u9": {
    3: ["アチェの話し合いで「すべてが合意されるまで、何も合意されない」という原則は、何のため？","話し合いが失敗しても、小さな歩みよりがむだにならないため",["初日のうちに、両方にすべての点を一度に合意させてしまうため","仲立ちの人が、両方ぬきで全部を決めるため","話し合いを1週間以内に必ず終わらせるため"],"全体がまとまるまでどの点も決めないので、話し合いがこわれても、小さな歩みよりは失われない。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las360', '2027-04', {
  "las360u1": { q: {
    3: "Ban all disagreement and public criticism so that no new conflict can ever start, and spend the rest of the budget on new tanks and soldiers along the old front line",
    4: "Conflict is always violent, so the aim is to stop every disagreement before it starts"
  }, x: {
    0: "How quiet a country’s cities are at night, measured by counting the number of police calls and the noise in the streets, with no pillars or index of any kind, only one simple yearly survey, run by one office in the capital",
    2: "A, because only the absence of war counts as peace, so courts, free media and schools have nothing to do with whether a country is peaceful now or will stay peaceful in the long run, whatever happens later"
  } },
  "las360u2": { q: {
    2: "Wars never cause any deaths outside battle, so the aid worker must be mistaken, and the headline number already includes everyone who died because of the war"
  }, x: {
    0: "All conflicts in 2024 were between great powers, and battle deaths fell to the lowest number ever recorded since the end of the Second World War",
    1: "Nothing is wrong with it; trends always continue in the same direction, so the number of deaths in wars will certainly keep falling every year from now on, whatever governments decide to do"
  } },
  "las360u3": { q: {
    2: "Cut all contact between the two sides so that neither side learns anything about the other, and wait until both armies become tired of waiting and go home on their own"
  }, x: {
    0: "That states never act on purpose, so wars happen only by accident, and researchers can predict every single war exactly if they collect enough data about armies and borders, so no probabilities are needed at all",
    1: "A longer and louder speech repeating the same promise many times on television, so that the neighbouring leader hears it often enough to believe it"
  } },
  "las360u4": { q: {
    1: "Hold exercises without any warning to show strength, and keep all military plans secret, so that the other side is afraid to start anything and backs down first, whatever the cost",
    2: "Selling weapons faster between the two great powers, and buying more each year",
    3: "A nuclear weapon tested at sea near its coast",
    4: "When defense is easy and defensive weapons look very different from offensive ones"
  }, x: {
    0: "A promise to abolish all armies within a year, and a complete ban on any contact or exchange of information between the armed forces of different states, with no observers allowed, and no calendar"
  } },
  "las360u5": { q: {
    0: "A type of missile that can fly very far and very fast, carried on ships and planes",
    2: "It doubled, to about 140,000 warheads, worldwide",
    3: "Hide the switch so that no one knows who can use it, and let any single person activate the machine whenever they feel that it is necessary"
  }, x: {
    0: "No Soviet submarine carried nuclear weapons at all during the crisis, so the B-59 incident was only an ordinary training exercise that was reported wrongly in a 1995 newspaper article and later forgotten by historians, who did not take the story seriously at all",
    1: "To leave the United Nations and keep their weapons forever, without any negotiations on disarmament or on ending the arms race, and to keep building new warheads for as long as other states have them too"
  } },
  "las360u6": { q: {
    0: "Always defect, whatever the other player did before, every single round",
    1: "Fear of the dark, which makes players more carefulat night and in the game",
    4: "Stop talking to Farm B and act at random from now on, since one broken promise shows that no cooperation is possible with that farm again"
  }, x: {
    0: "Secrecy, surprise, speed and size: hiding your plans, striking first without warning, acting faster than the other player and being as large as possible so that others are afraid to defect, at all times, in every game",
    1: "Repetition never changes anything, because each round is played exactly as if it were the only one, so players always defect whether or not they know when the game will end, and cooperation cannot ever be sustained in any version"
  } },
  "las360u7": { q: {
    0: "Both kinds succeeded equally often over the whole period, in every region",
    1: "Neither of them, because no campaign of any kind has ever succeeded against a government, so the group should stop its work and go home; neither plan has any chance, whichever they choose",
    3: "Bombings, kidnappings and armed attacks on soldiersin the capital"
  }, x: {
    0: "Help from foreign armies in every case, together with money and weapons from abroad, without which no nonviolent campaign has ever been able to win anywhere in the world, as many studies of the twentieth century show",
    1: "Online posts alone guarantee success, so the movement should simply post more often and more loudly, without any planning or organizing, and without any leaders at all, ever, as fast as possible"
  } },
  "las360u8": { q: {
    0: "Close the bridge forever so that the towns never meet again, and let each town build its own separate factory on its own side of the river without sharing anything, ever again, forever",
    1: "Army, navy and air force, working together under one commandof one alliance",
    2: "The student is right: trade makes war completely impossible between any two countries, whatever their governments are like, so no other causes need to be studied at all; the correction is not needed",
    4: "It is impossible, because human beings will always go to war with one another, and no form of government or treaty can ever change that fact"
  }, x: {
    0: "To ban coal and steel production in Europe completely, so that no country would ever again have the materials to build weapons, and to close every mine and factory on the border, and to replace both industries with farming and small trades across the region instead",
    1: "The right of powerful states to conquer weaker ones, and to settle anywhere they like as guests without asking the people who already live there, by force"
  } },
  "las360u9": { q: {
    1: "Ripeness means waiting exactly one year after any disaster before speaking, so the mediator should say nothing now and wait for the anniversary, whatever the two sides feel about it",
    2: "To end all elections in the region, since parties would only cause new fighting"
  }, x: {
    0: "No outside monitors were allowed in Aceh, and the government kept all its forces there, while GAM kept its weapons; no amnesty was granted, and no self-government or local parties were permitted, so the agreement depended only on goodwill; the monitors and amnesty that are often mentioned in reports never actually existed",
    1: "That only military victory ends wars, and that negotiations in Aceh succeeded only because one side had already been completely defeated by the otherin the field"
  } },
  "las360u10": { q: {
    4: "Ignore the victims so that the past is forgotten faster, keep the former fighters out of every job, and end all outside help as soon as the agreement is signed, so that the country can move on"
  }, x: {
    0: "He says that the victims asked for the war to continue until one side won, and that the peace process left them out so that the talks could move faster between the leaders; he does not mention any numbers of victims in the lecture at all",
    1: "Because peace always makes economies collapse, as soldiers lose their jobs and factories that made weapons close, so the years after any war are always poorer than the war itself, which is why new conflicts rarely start in post-conflict countries"
  } },
  "las360u11": { q: {
    0: "They left the country and asked foreign governments to stop the war for them, at once",
    2: "Nothing changed, and the agreements lasted just as longas before",
    4: "Because they always agree with the armed groups, so including them makes the talks shorter and easier for the leaders, whatever the result for the rest of society, so the group helps the armed leaders get what they want"
  }, x: {
    0: "Women were banned from all peace processes by law in every country between 1992 and 2011, so there are no numbers on their participation and no statistical research has ever been possible on what happens when they take part, so the numbers are only guesses; the lecture gives no data on women",
    1: "It began as a political party in 1989, founded by the government in Monrovia, with large offices and money from abroad, long before the war came near the capital, with many paid staff"
  } },
  "las360u12": { q: {
    0: "Japan sending personnel abroad to take part in UN missions, which the lecture calls its worst failure",
    1: "Peacekeepers are only ever sent to the easiest cases, so the student should conclude that they are not needed anywhere, since peace would last there anyway",
    2: "Peacekeeping should be judged only by its best success, and every failure should be ignored, since one good mission proves that the whole system works perfectly everywhere, so the student’s worry is simply not relevant"
  }, x: {
    0: "That member states had given too much money to peace operations, so the budget should be cut sharply and the missions made smaller, with no armed force at all, and that peacekeepers should never be allowed to carry weapons of any kind in any mission",
    1: "Peacekeeping has no measurable effect at all after wars between states, because peace depends only on the balance of military power between the two former enemies and nothing else; the presence of a mission changes nothing about the risk of surprise attack"
  } },
  "las360u13": { q: {
    0: "Countries sharing rivers never interact at all, so water has nothing to do with international relations, and neither war nor cooperation over water has ever been recorded anywhere in the world, so the claim cannot be tested",
    1: "It was never signed, because India and Pakistan could not agree on any of its terms",
    2: "Climate has no connection at all with conflict, so it can be left out of every study of war and peace",
    4: "Banning all dams and stopping any use of river water for farms, everywhere"
  }, x: {
    0: "The number of fish in a river, the colour of its water and the amount of rain each year, measured by satellites from space, with no attention to treaties, dams or institutions of any kind, and with no other signs used at all",
    1: "Disagreements must be settled by force, since the treaty gives no procedure at all, and the World Bank decides every case itself as the final judge, with no Commission or Neutral Expert"
  } },
  "las360u14": { q: {
    0: "A new army made up of scientists from many countries, ready to fight for peace in the Cold War",
    1: "Wait for the most powerful military states to act first, since small groups without money or office can never change anything about weapons, so individuals should simply stay silent",
    2: "Yes: landmines were never used before the treaty, so the treaty only created a problem that did not exist, and the withdrawals simply correct that mistake, so the student is right, of course",
    3: "Build more weapons, so that no one dares attack"
  }, x: {
    0: "Whether to explore space or the oceans; they speak as businessmen representing the largest companies of their own nations and continents, and they ask for more money for research and trade",
    1: "It had only 10 members in one country, and the treaty was rejected in Ottawa by every government that came, so no country signed or ratified it that year, and the whole campaign ended there in failure",
    2: "Wait quietly and hope the problem disappears on its own, since ordinary people can do nothing about a factory, and asking questions or sharing information will only make the company angry; meetings, coalitions and new committees only waste the time of busy families, and nothing they do can make any promise more believable"
  } }
}, {
  "las360u1": { q: {
    3: "平和には何もいらないので、公の支出をすべてやめる。学校や病院や裁判所はそれぞれの町が自分で何とかすればよく、国はもう戦いがないことだけを喜んでいればよい",
    4: "対立はいつも暴力的なので、意見のちがいが出ないよう、はじめからおさえるのが目的"
  }, x: {
    0: "国が結んだ平和条約の数と、夜の町の静かさ。毎年の警察への通報の数だけで、柱も指数も使わずにかんたんにはかることができる",
    2: "戦争がないことだけが平和として大事なので、A国。裁判所やメディアや学校は、国がいま平和か、これからも平和でいられるかとはまったく関係がない"
  } },
  "las360u2": { q: {
    0: "国どうしが正式に宣戦したときだけで、死者の数は関係がない",
    1: "紛争がまったくなく、1946年からはじめての平和な年になった。",
    2: "戦争は戦闘の外で死をもたらすことは決してないので、支援の働き手がまちがっている。見出しの数には、戦争で死んだすべての人がもうふくまれている",
    3: "冷戦の軍拡競争がつづき、大国どうしがたびたび戦った年月のこと",
    4: "大きな地震や洪水などの自然災害のためだけだった"
  }, x: {
    0: "2024年の紛争はすべて大国どうしだけのもので、戦闘の死者は第二次世界大戦のあとでいちばん少なく、平和な年だったとまとめられている",
    1: "戦闘の死者は一度も減ったことがなく、1946年からずっとふえつづけているので、グラフの読み方がそもそもまちがっていると言える"
  } },
  "las360u3": { q: {
    1: "指導者が前にした約束を、時間がたつとうっかり忘れてしまうことで、わざとではない",
    2: "両方の指導者に、ないしょで「あなたがきっと勝つ」と言い、相手の兵の数は見せないまま、自信をもたせて話し合いにもどらせるようにするのがよい",
    3: "相手の情報がまったくないので、何もわからずにただ当てずっぽうで話すから"
  }, x: {
    0: "国は決してわざと行動しないので、戦争はすべて事故で起きる。だから研究者は、軍と国境のデータを十分に集めれば、どの戦争もきちんと予測できると言う",
    1: "同じ約束を何度もくり返す、もっと長く力強い演説をテレビで流して、となりの国の指導者が信じるまで聞かせるようにする"
  } },
  "las360u4": { q: {
    1: "一方が引くまで、すべての連絡を止める。予定も見せず、観察者もまねかないで、相手がこわがって先に下がるのを待つようにするのがよい",
    2: "武器を前よりもっと早く売り買いするためだったと言える",
    4: "守りがやさしく、守りの武器と攻めの武器がはっきりちがって見えるとき"
  }, x: {
    0: "軍どうしのすべての連絡の禁止と、1年以内にすべての軍をなくすという約束。観察者をまねくことも、査察も認めないことにした"
  } },
  "las360u5": { q: {
    0: "遠くまで速く飛ぶことのできる、ミサイルの一種のこと。陸から打つ",
    1: "時間をかせぐため、ほかの証拠はたしかめずに、自分ですぐに反撃を始める。警報はいつも正しいので、まよう必要はないと考えさせるようにする",
    2: "0になり、どの国ももっていないと言える"
  }, x: {
    0: "アルヒーポフが魚雷の発射を命じ、艦長のサヴィツキーがそれを止めた。ソ連の潜水艦は核の武器をまったくつんでおらず、この話はふつうの訓練をまちがって書いた新聞の記事から広まっただけで、まじめに調べた人はだれもいなかった。だから本当のことは何もわかっていない",
    1: "国際連合をぬけて、軍縮の交渉はせず、核兵器をいつまでもそのままもちつづけることで、ほかの国も同じようにすればよいとする"
  } },
  "las360u6": { q: {
    0: "いつも裏切り、相手が何をしても協力しないで、毎回そうする",
    1: "暗やみや夜をこわがる気持ちのことで、ゲームとは関係ない"
  }, x: {
    0: "ひみつ・不意打ち・速さ・大きさ。計画をかくし、前ぶれなく先に裏切り、相手より速く動き、できるだけ大きく見せて、相手をこわがらせること。それがいつも勝つ道だと言う",
    1: "くり返しは何も変えない。どの回も、それだけしかないかのように遊ばれるので、いつ終わるかを知っていても知らなくても、人はいつも裏切るから。協力はどうしてもつづかない"
  } },
  "las360u7": { q: {
    0: "両方の運動が、ちょうど同じ割合で成功したことがわかった",
    1: "暴力のほうがいつも現実的なので、武装した部門。少ない人数でも強い力で政府をおどせば、すぐに勝てるからと考えられる",
    3: "爆破や誘拐、兵士への武装した攻撃や、建物をこわすこと"
  }, x: {
    0: "どの場合も外国の軍の助けと、外からのお金と武器。それがなければ、非暴力の運動はどこでも勝てないし、成功したことは一度もないと言われる",
    1: "ネットの投稿だけで成功はまちがいないので、もっとたくさん、もっと大きな声で投稿すればよく、組織づくりや計画はいらないと考えればよいだろう"
  } },
  "las360u8": { q: {
    0: "町どうしが二度と会わないよう、橋を永遠に閉じ、それぞれの町が川の自分の側に別の工場を建てて、何も分けあわないようにする。それが平和への道だ",
    1: "陸軍・海軍・空軍の3つの軍で、共通の指揮のもとにある",
    2: "貿易と平和にはまったく関係がない。民主主義の国どうしがあまり戦わなかったのも、ただのぐうぜんにすぎず、学者もみなそう結論している。だから学生の文に直しはいらない",
    4: "不可能である。人間はいつまでもたがいに戦争をしつづけるものなので、どんな制度もそれを変えられない"
  }, x: {
    0: "ヨーロッパでの石炭と鉄鋼の生産をすべて禁じ、どの国も武器をつくる材料をもてないようにし、国境の鉱山と工場をすべて閉じること。そのかわりに農業を広げて、地域の人をやしなうようにすることだった",
    1: "強い国が弱い国を征服する権利と、そこにいる人にたずねずに、どこにでも住みつける権利のこと。力でみとめさせることもふくむ"
  } },
  "las360u9": { q: {
    1: "機が熟すとは、どんな災害のあとでもちょうど1年待つことだ。だから仲介者はいま何も言わず、災害から1年たつ日を待つべきだ。両方が何を感じていても関係ないと考えるべきだ",
    4: "一方がすべてを取れるようにし、もう一方は何も言えなくなる"
  }, x: {
    0: "アチェは自分の軍をもつ独立国になり、インドネシアの軍と警察はすべて残り、GAM は武器をもちつづけた。外からの監視団は入らず、恩赦もなかったので、取り決めは両方のよい気持ちだけにたよっていた。それでも長くつづいたと言われている",
    1: "戦争を終わらせるのは軍事の勝利だけで、アチェの話し合いがうまくいったのも、一方がすでに完全に負けていたからにすぎないと言う"
  } },
  "las360u10": { q: {
    4: "過去を早くわすれるよう、被害者を気にしない。かつての戦士はすべての仕事からしめ出し、外からの助けも合意のあとすぐに終えるようにするのがよい"
  }, x: {
    0: "被害者は戦争をつづけるようもとめたと言い、話し合いを速めるため、和平のプロセスでは被害者を外して、指導者どうしだけで決めたと言う。被害者の数については、何も言わずに話を終える",
    1: "平和はいつも経済をこわすから。兵士は仕事を失い、武器の工場は閉じるので、戦争のあとはいつも戦争のときより貧しくなる。だから紛争後の国で新しい戦争はめったに起きないと言われている"
  } },
  "las360u11": { q: {
    0: "国を出て、外国の政府に助けをもとめた。話し合いには行かなかった",
    2: "戦争が長くなり、合意はより早くこわれたことがわかった",
    3: "兵士とその家族の男性たちだけで、女性は入れなかった",
    4: "かれらはいつも武装集団に賛成するので、入れると話し合いが短くかんたんになり、指導者たちはそれだけ早く合意に署名できるから。早く署名できれば、それだけ合意も強くなる"
  }, x: {
    0: "女性が加わると、合意はもっと失敗した。1992〜2011年には、主任の仲介者と交渉する人の半分が女性だったが、合意が2年つづく確率は20パーセント低く、15年つづく確率は35パーセント低かったと見つけたと書いている",
    1: "武装集団自身が組織した運動で、1989年に大きな事務所と外国からの多くのお金をもって始まり、女性たちはあとから加わっただけだった。女性は先頭に立たなかった"
  } },
  "las360u12": { q: {
    0: "日本が国連の活動に要員を出したこと。この講ではそれを、いちばん大きな失敗の1つとしてあつかう",
    1: "平和ははかれないので、そもそも平和維持部隊のいる所といない所をくらべることはできず、何も結論できない。研究者もそう言っていると考えるべきだ",
    2: "平和維持は、いちばんの成功だけで判断すべきだ。失敗はすべて気にしなくてよく、1つのよい活動があれば、仕組み全体がどこでも完ぺきに働いていると言える。だから仕組みはそのままでよい",
    4: "情報をかくして、相手に何も知らせないようにする"
  }, x: {
    0: "加盟国はお金を出しすぎていたので、平和活動の予算を大きくへらし、武器をもたない小さな活動だけにするべきだということ。力は平和をきずくのにまったく役に立たないからだという",
    1: "平和維持にはまったくはかれる効果がない。国どうしの戦争のあとの平和は、もとの敵どうしの軍事の力のつり合いだけで決まり、ほかのものは何も関係しないから。活動があっても、不意打ちの危険は変わらない"
  } },
  "las360u13": { q: {
    0: "水は国際関係と何の関係もない。川を分けもつ国々はそもそもやりとりをしないので、水をめぐる協力も争いも、これまで世界のどこでも一度も記録されていない。だから友だちの主張には、証拠で答えることがそもそもできない",
    1: "結ばれなかった。インドとパキスタンが、どの決まりにもまったく合意できなかったからだ",
    2: "まったく関係がなく、戦争の研究では気候を考えなくてよいと結論した。影響は見つからなかった",
    4: "ダムをすべて禁じ、川の水を農地に使うことをやめることである"
  }, x: {
    0: "川の魚の数と、水の色と、毎年の雨の量。宇宙の衛星ではかり、ダムや条約や制度のことはまったく考えない。その3つだけで、水の紛争を十分に予測できるとした",
    1: "意見のちがいは力で解決しなければならない。条約には手続きがまったくなく、世界銀行がどの場合も自分で最後の判断を下す。委員会もない"
  } },
  "las360u14": { q: {
    0: "科学者たちだけでつくる新しい軍隊と、その本部",
    1: "いちばん強い軍事の国がまず動くまで待つ。お金も役職もない人や小さな団体には、武器について何も変えることはできないから。待つほかない",
    2: "ちがう。どの国も一度決めたことには何を決めても永遠にしばられるので、ぬけることはそもそもできず、ニュースはまちがっている。ぬけたというのはうそのニュースだから、気にしなくてよい",
    3: "平和は不可能だ、と静かにみとめよ。武器をもっとつくれ"
  }, x: {
    0: "共産主義か資本主義か。かれらは一方の側の国の科学者として、自分の国と信条を守るために語り、人類全体がこれからも生きられるかどうかは考えない",
    1: "メンバーは1つの国の10の団体だけで、オタワで条約はすべての政府にしりぞけられ、その年に署名した国はなかった。運動もそこで終わった",
    2: "問題が消えるのを静かに待つ。ふつうの人には工場について何もできず、質問したり情報を分けあったりすると、会社をおこらせるだけだから。会合や連合や委員会をつくっても、時間のむだで、約束が信じられるようにはならない"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las360', '2027-04', {
  "las360u1": {"now":["A country with no war still has deep poverty and discrimination.","Galtung separated negative peace (no war) from positive peace (justice). Peace still means more than the absence of fighting."],"nowj":["戦争のない国にも、深い貧困と差別がある。","ガルトゥングは、戦争のない消極的平和と、正義のある積極的平和を分けた。平和は今も、戦いがないこと以上を意味する。"]},
  "las360u2": {"now":["A news headline says the world is more violent than ever.","Data from Uppsala and others shows war deaths rise and fall rather than move in one direction. Careful counting still corrects impressions."],"nowj":["ニュースの見出しが、世界はかつてなく暴力的だと言う。","ウプサラなどのデータは、戦争の死者が一方向でなく上下すると示す。ていねいに数えることは今も、印象を正す。"]},
  "las360u3": {"now":["Two companies end up in a costly lawsuit even though a settlement would save money.","Fearon said wars happen through hidden information, broken commitments and indivisible stakes. These causes still explain costly fights."],"nowj":["2つの会社が、和解のほうが安いのに高くつく訴訟になる。","フィアロンは、戦争はかくれた情報、守れない約束、分けられないものから起こると言った。これらの原因は今も、高くつく争いを説明する。"]},
  "las360u4": {"now":["A country builds up defenses, and its neighbor feels threatened and does the same.","Herz's security dilemma shows defense can look like offense. Arms races still follow this trap."],"nowj":["国が守りを固め、となりの国がおびやかされて同じことをする。","ハーツの安全保障のジレンマは、守りが攻めに見えうると示す。軍拡競争は今も、このわなに従う。"]},
  "las360u5": {"now":["A warning system flags a threat, and an officer must decide whether to trust it.","Petrov judged a missile alert to be false and avoided nuclear war. Human judgment still matters in automated systems."],"nowj":["警報のしくみが脅威を示し、担当者がそれを信じるか決めなければならない。","ペトロフはミサイルの警報をまちがいと判断し、核戦争を避けた。自動のしくみでも今も、人の判断が大事だ。"]},
  "las360u6": {"now":["Two coworkers build trust by returning favors and forgiving small slips.","Axelrod's tournament showed tit for tat wins by being nice, retaliatory and forgiving. Cooperation still grows this way."],"nowj":["2人の同僚が、お返しをし小さな失敗を許して信頼を作る。","アクセルロッドの大会は、しっぺ返しがやさしく、やり返し、許すことで勝つと示した。協力は今も、この形で育つ。"]},
  "las360u7": {"now":["A peaceful protest movement gains wide public support.","Chenoweth and Stephan found nonviolent campaigns succeeded more often than violent ones. Broad participation still drives success."],"nowj":["平和的な抗議の運動が、広い市民の支持を得る。","チェノウェスとステファンは、非暴力の運動のほうが暴力より成功が多いと見つけた。広い参加は今も、成功を生む。"]},
  "las360u8": {"now":["Neighboring countries share an energy grid and trade deeply.","The European Coal and Steel Community tied former enemies together. Economic ties still make war costlier."],"nowj":["となりの国どうしが、電力網を共有し深く取引する。","欧州石炭鉄鋼共同体は、かつての敵どうしを結びつけた。経済のつながりは今も、戦争を高くつかせる。"]},
  "las360u9": {"now":["After a disaster, rival groups work together on rebuilding.","The 2004 tsunami helped open the path to peace in Aceh. Shared crises can still create openings for peace."],"nowj":["災害のあと、対立していた集団が復興でいっしょに働く。","2004年の津波は、アチェの和平への道を開く助けになった。共通の危機は今も、平和への入口を作りうる。"]},
  "las360u10": {"now":["A peace deal is signed, but violence continues where promises aren't kept.","Colombia's deal with FARC showed implementation is the hardest part. Follow-through still decides whether peace holds."],"nowj":["和平合意が結ばれるが、約束が守られない所で暴力が続く。","コロンビアとFARCの合意は、実行がいちばんむずかしいと示した。実行は今も、平和が続くかを決める。"]},
  "las360u11": {"now":["Women's groups organize to demand an end to conflict.","Leymah Gbowee's women in white pressured Liberia's leaders toward peace. Civil society still pushes peace forward."],"nowj":["女性の団体が、争いを終わらせるよう求めて組織する。","リーマ・ボウイーの白い服の女性たちは、リベリアの指導者に和平を迫った。市民社会は今も、平和を前に進める。"]},
  "las360u12": {"now":["A UN mission is deployed to monitor a ceasefire.","Studies find peacekeeping reduces violence on average, though not always. It is still one of the main tools for peace."],"nowj":["国連の部隊が、停戦を見守るために派遣される。","研究では、平和維持活動は平均で暴力を減らすが、いつもではない。今も、平和のおもな道具の1つだ。"]},
  "las360u13": {"now":["Countries sharing a river sign an agreement on water use.","Shared rivers lead to cooperation more often than war. Water treaties still prevent conflict."],"nowj":["川を共有する国々が、水の使い方の合意を結ぶ。","共有の川は、戦争より協力につながることが多い。水の条約は今も、争いを防ぐ。"]},
  "las360u14": {"now":["Scientists and citizens campaign for a ban on a dangerous weapon.","The Russell-Einstein Manifesto and later campaigns helped create arms treaties. Public pressure still shapes arms control."],"nowj":["科学者と市民が、危険な兵器の禁止を求めて運動する。","ラッセル＝アインシュタイン宣言とのちの運動は、軍縮条約を生む助けになった。市民の圧力は今も、軍備管理を形づくる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las360', '2027-04', {"las360u1":{"x":{"0":["Two countries both have no war. In one, the government works well, corruption is low and information flows freely; in the other, corruption is high and many groups are excluded. Following the idea of Positive Peace, which is more likely to stay peaceful?","The first, because its institutions and attitudes sustain peace",["Both are equally peaceful, because peace simply means that there is no fighting at this moment","The second","Neither can be judged"],"The Institute for Economics and Peace's Positive Peace Report 2024 measures peace by eight Pillars, such as Well-Functioning Government and Low Levels of Corruption: \"Peace is more than the absence of violence.\""]}},"las360u2":{"1":["In 2024, conflict researchers counted 61 state-based conflicts, the most since records began in 1946, and four wars between states, the most since 1987. What lesson does this support?","Peace is not a natural direction of history; it depends on choices and institutions that can weaken",["That wars are now over for good, because the number of conflicts has fallen every single year since 1946","That data collection stopped","That only great powers fight"],"PRIO's overview of Uppsala data reports these figures; about 129,000 people died in battle, making 2024 the fourth most violent year since 1989."],"x":{"0":["One count of the world's armed conflicts includes only fights involving a government, with at least 25 battle deaths a year. In 2024 it found 61 such conflicts, the most since 1946. Why might this number still miss part of the violence?","It leaves out fights among non-state armed groups and violence against civilians",["Because it counts every small argument between neighbors, so the real number is much smaller","Because 2024 had no wars","Because battle deaths are never counted"],"Siri Aas Rustad's Conflict Trends (PRIO, 2025) uses Uppsala data. It also counts non-state conflicts and one-sided violence; 2024 had four interstate wars and about 129,000 battle deaths."]}},"las360u4":{"x":{"0":["During the Cold War, each side feared that the other's large military exercises might hide a surprise attack. Which agreement would most directly reduce that fear without cutting any weapons?","Announcing large exercises weeks ahead and inviting the other side's observers",["Promising to abolish all armies within a year, and banning every contact between the armed forces","Letting only one side hold exercises","Keeping all exercises secret"],"The Stockholm Conference document (1986) agreed prior notification normally 42 days ahead, an annual calendar, observers and on-site inspections. Making activity predictable is Jervis's remedy for the security dilemma."]}},"las360u5":{"x":{"1":["Under a treaty, countries without nuclear weapons promise never to get them, and all may use nuclear energy peacefully. What would they reasonably ask the nuclear-weapon states to promise in return, to make the bargain fair?","To negotiate in good faith toward ending the arms race and toward disarmament",["To give nuclear weapons to any country that asks for them, so that everyone ends up with the same power","To keep their arsenals forever","To leave the United Nations"],"Article VI of the Nuclear Non-Proliferation Treaty (1968, in force 1970) contains this promise. Whether it is kept is debated at every review conference."]}},"las360u8":{"x":{"0":["France and Germany fought three wars between 1870 and 1945. Coal and steel were the raw materials of war. In 1950, how could they make a new war between them not only unthinkable but materially impossible, without first asking them to trust each other?","Put both countries' coal and steel under one shared authority that other countries could join",["Ban all coal and steel production in Europe and close every mine and factory along the border for good","Divide German industry among the winners","Create an army under French command"],"The Schuman Declaration (9 May 1950) proposed this pooling, \"the first concrete foundation of a European federation\". The European Coal and Steel Community followed in 1951."]}},"las360u9":{"x":{"0":["After decades of civil war, a government and a rebel movement sign a peace deal. Each fears the other will break its promises once it has given something up. Which arrangement best addresses this commitment problem?","Outside monitors who oversee each step and can make rulings binding on both sides",["Trusting each other's goodwill alone, with no monitors, so that neither side feels watched or insulted","Cancelling all elections","Letting both sides keep all their weapons"],"The Helsinki agreement between Indonesia and the Free Aceh Movement (2005) included handing over 840 arms, moving non-local forces, self-government, amnesty and an EU–ASEAN Aceh Monitoring Mission whose head could make binding rulings."]}},"las360u10":{"2":["A typical civil war lasts years, sets the economy back, and leaves armed groups, grievances and weak institutions behind. What would you predict for countries in the decade after a civil war ends?","A high risk that fighting restarts",["Almost no risk, because people who have suffered a war never want to fight again","Certain war within a year","They always turn into wars between states"],"Collier and colleagues at the World Bank call this the conflict trap: many civil wars restart within a decade, and a large share of new conflicts break out in countries that recently ended one."]},"las360u11":{"2":["In some peace talks, women's groups take part as negotiators, mediators or signatories, bringing in concerns from the wider society, not only the armed parties. What would you predict about how long the resulting agreements last?","They tend to last longer",["They fail more often, because more people at the table always makes agreement harder to keep","No difference","Wars become longer"],"The International Peace Institute's Reimagining Peacemaking (2015) cites research that women's meaningful participation raised the chance of an agreement lasting at least 15 years by about 35 percent. Democracy was also an important predictor."],"x":{"0":["Between 1992 and 2011, only 2 percent of chief mediators and 9 percent of negotiators in peace processes were women, even though their participation was linked to more lasting agreements. What does this gap suggest?","Talks leave out people who help peace last, often because parties resist sharing power",["That women are not interested in peace, since so few of them ever chose to take part in the talks","That women's participation makes agreements fail","That there are no data"],"O'Reilly, Ó Súilleabháin and Paffenholz (IPI, 2015) report these numbers and list barriers: a narrow view of peace, focus on state security, weaker UN influence, and parties' reluctance to share power."]}},"las360u13":{"2":["Researchers find that droughts and heat raise the risk of armed conflict a little, but poverty, weak government and past violence raise it much more. How is climate best described?","A stress multiplier, not usually the main cause",["The main cause of almost every war, since droughts are behind nearly all fighting between groups","Unconnected to conflict","A cause only in cold places"],"A 2019 expert review concluded that climate has affected conflict risk, but much less than poverty, weak government and past violence."],"x":{"0":["Over 50 years, about two thirds of countries' interactions over shared rivers were cooperative, and violent conflict was rare. If water stress alone does not predict conflict, which situation would you watch most closely?","A big new dam on a shared river, with no treaty to manage it",["A dry river basin that has had a strong water treaty and a joint commission for many decades","A country with many fish","A rainy country"],"Yoffe, Wolf and Giordano's Basins at Risk study (1948–1999) found that rapid change, such as large dams or a basin becoming international, together with no institutions like treaties, was the most promising indicator. Change outpacing institutions was the key risk."]}},"las360u14":{"x":{"1":["In 1992 a few organizations launched a campaign to ban landmines. It grew to about 1,000 groups in 60 countries and worked with friendly governments such as Canada and Norway. What does its result in Ottawa in 1997 show?","Citizens' groups working with willing states can create a new treaty quickly",["That only great powers can make treaties, and citizens' campaigns never change what governments do","That the campaign failed","That treaties need no governments"],"In Ottawa, 121 countries signed the treaty banning anti-personnel mines, with three ratifying on signature. Jody Williams described this partnership in her 1997 Nobel lecture."]}}}, {"las360u1":{"x":{"0":["二つの国には、どちらも戦争がない。一つめは政府がよく働き、汚職が少なく、情報が自由に流れる。二つめは汚職が多く、多くの集団が閉め出されている。積極的平和の考えで、どちらが平和をたもちやすい？","一つめ。制度と態度が平和を支えるから",["どちらも同じだけ平和。平和とは、いま戦いがないことだけだから","二つめ","どちらとも言えない"],"経済平和研究所の『積極的平和の報告 2024』は、よく働く政府・汚職の少なさなど8つの柱で平和をはかる：「平和は暴力がないことより大きい」。"]}},"las360u2":{"1":["2024年、紛争の研究者は、国家がかかわる紛争を61数えた。記録が始まった1946年から最多で、国どうしの戦争も4つで1987年から最多。これはどんな教訓を支える？","平和は歴史の自然な向きでなく、選択と制度しだい",["紛争の数は1946年から毎年へってきたので、戦争はもう終わった","データ集めが止まった","大国だけが戦う"],"PRIO のウプサラのデータのまとめがこの数を伝える。戦闘で約12万9000人が死に、2024年は1989年から4番目に暴力の多い年だった。"],"x":{"0":["世界の武力紛争のある数え方は、政府がかかわり、1年に戦闘の死者が25人以上の戦いだけを入れる。2024年は、そうした紛争が61で1946年から最多だった。それでもこの数が暴力の一部を見のがしうるのはなぜ？","政府のない武装集団どうしの戦いと、市民への暴力が入らないから",["となりどうしの小さな口げんかまで数えるので、本当の数はずっと少ないから","2024年には戦争がなかったから","戦闘の死者は数えないから"],"シリ・アース・ルスタ『紛争の傾向』（PRIO、2025年）はウプサラのデータを使い、政府のない紛争と一方的な暴力も数える。2024年は国どうしの戦争が4つ、戦闘の死者は約12万9000人。"]}},"las360u4":{"x":{"0":["冷戦のあいだ、どちらの側も、相手の大きな軍事演習が不意打ちをかくしているのではとおそれた。武器を1つもへらさずに、そのおそれをいちばんまっすぐへらす取り決めはどれ？","大きな演習を何週間も前に知らせ、相手の観察者をまねく",["1年以内にすべての軍をなくすと約束し、軍どうしのすべての連絡を禁じる","一方だけが演習できるようにする","すべての演習を秘密にする"],"ストックホルム会議の文書（1986年）は、ふつう42日前の通知、年間の予定表、観察者、現地の査察に合意した。活動を予測できるようにするのは、ジャーヴィスが安全保障のジレンマにすすめた手当て。"]}},"las360u5":{"x":{"1":["ある条約で、核兵器をもたない国はそれを決して手に入れないと約束し、すべての国が原子力を平和に使える。取引を公平にするため、核兵器をもつ国にお返しに何を約束してもらうのがもっとも？","軍拡競争を止め、軍縮に向けて誠実に交渉すること",["みんなが同じ力をもてるよう、もとめるどの国にも核兵器をわたすこと","核兵器をいつまでも保つこと","国際連合をぬけること"],"核兵器不拡散条約（1968年、1970年発効）の第6条にこの約束がある。守られているかは、毎回の再検討会議で議論される。"]}},"las360u8":{"x":{"0":["フランスとドイツは1870〜1945年に3回戦争をした。石炭と鉄鋼は戦争の原料だった。1950年、まず信頼しあえと求めずに、両国の新しい戦争を、考えられないだけでなく事実の上で不可能にするには、どうすればよい？","両国の石炭と鉄鋼を、ほかの国も加われる1つの共通の機関のもとに置く",["ヨーロッパの石炭と鉄鋼の生産をすべて禁じ、国境の鉱山と工場をみな閉じる","ドイツの産業を勝者で分ける","フランスの指揮の軍をつくる"],"シューマン宣言（1950年5月9日）はこの共同の管理を提案し、「ヨーロッパの連邦の最初の具体的な土台」とよんだ。1951年に欧州石炭鉄鋼共同体ができた。"]}},"las360u9":{"x":{"0":["何十年もの内戦のあと、政府と反乱の運動が和平に署名する。どちらも、何かを手放したら相手が約束をやぶるのではとおそれる。このコミットメント問題にいちばん答える取り決めは？","一歩ごとに見守り、両方をしばる判断を出せる外からの監視団",["監視団はおかず、相手のよい気持ちだけを信じる。どちらも見張られている、ばかにされていると感じないように","すべての選挙をやめる","両方が武器をすべてもちつづける"],"インドネシアと自由アチェ運動のヘルシンキの覚書（2005年）には、840の武器の引きわたし、地元でない軍の移動、自治、恩赦、そして長が拘束力のある判断を出せる EU と ASEAN のアチェ監視団が入っていた。"]}},"las360u10":{"2":["ふつうの内戦は何年もつづき、経済を後もどりさせ、武装集団・うらみ・弱い制度を残す。内戦が終わったあとの10年、その国はどうなると予想できる？","戦いがまた始まる危険が高い",["戦争で苦しんだ人は二度と戦いたくないので、危険はほとんどない","1年以内にかならず戦争","いつも国どうしの戦争になる"],"世界銀行のコリアーらは、これを紛争のわなとよぶ。多くの内戦は10年以内に再開し、新しい紛争の多くが、紛争を終えたばかりの国で起きる。"]},"las360u11":{"2":["ある和平の話し合いでは、女性のグループが交渉する人・仲介者・署名する人として加わり、武装した当事者だけでなく、社会全体の心配をもちこむ。できた合意がどれだけつづくと予想できる？","長くつづく傾向がある",["人が多いと合意を守るのがいつもむずかしくなるので、よく失敗する","ちがいはない","戦争が長くなる"],"国際平和研究所の『和平づくりを考えなおす』（2015年）は、女性が意味ある形で加わると、合意が少なくとも15年つづく確率が約35％上がったという研究を引く。民主主義も大事な手がかりだった。"],"x":{"0":["1992〜2011年、和平のプロセスで主任の仲介者の2％、交渉する人の9％しか女性でなかった。女性の参加は長くつづく合意と結びつくのに。この差は何を示す？","平和を長つづきさせる人を閉め出している。当事者が力を分けたがらないから",["女性は平和に関心がない。話し合いに加わることを選んだ人がとても少ないから","女性が加わると合意は失敗する","データがない"],"オライリー、オー・スーラヴァーン、パッフェンホルツ（IPI、2015年）がこの数を伝え、平和のせまい見方、国の安全の重視、国連の影響の弱さ、当事者が力を分けたがらないことをかべとしてあげる。"]}},"las360u13":{"2":["研究者は、日照りや暑さが武力紛争の危険を少し上げるが、貧しさ・弱い政府・過去の暴力はずっと大きく上げると見つける。気候はどう言うのがいちばんよい？","ストレスを大きくするもので、ふつうはおもな原因ではない",["ほとんどすべての戦争のおもな原因。集団どうしの戦いのほとんどの裏に日照りがあるから","紛争と関係がない","寒い所だけの原因"],"2019年の専門家のまとめは、気候は紛争の危険に影響してきたが、貧しさ・弱い政府・過去の暴力よりずっと小さいと結論した。"],"x":{"0":["50年のあいだ、共有の川をめぐる国どうしのやりとりの約3分の2は協力で、暴力の紛争はまれだった。水の足りなさだけでは紛争を予測できないなら、どの場面をいちばん注意して見る？","共有の川の新しい大きなダムで、条約がないもの",["何十年も強い水の条約と共同の委員会のある、かわいた流域","魚の多い国","雨の多い国"],"ヨフェ・ウルフ・ジョルダーノの「危険な流域」の研究（1948〜1999年）は、大きなダムや流域の国際化のような急な変化と、条約のような制度がないことを、いちばん見こみのある手がかりとした。制度より速い変化がいちばんの危険。"]}},"las360u14":{"x":{"1":["1992年、いくつかの団体が地雷を禁止する運動を始めた。60か国の約1,000の団体に広がり、カナダやノルウェーのような協力的な政府と組んだ。1997年のオタワでの結果は何を示す？","市民の団体が、乗り気の国と組めば、新しい条約を速くつくれる",["条約をつくれるのは大国だけで、市民の運動は政府のすることを決して変えない","運動は失敗した","条約に政府は要らない"],"オタワでは121か国が対人地雷を禁じる条約に署名し、3か国は署名と同時に批准した。ジョディ・ウィリアムズは1997年のノーベル賞の講演で、この協力を語った。"]}}});
