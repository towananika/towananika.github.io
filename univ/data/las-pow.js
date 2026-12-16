/* 教養学科（LAS）の各科目で「鍛える力」を1行（2026-12-06、教養学科の科目を磨く ③。ひびき「もうすでにある科目をもっと磨くようにしよう。教養学科のだけね」）。
   自由七科を「7つの考える道具」として今に合わせる考え（7つの学び sj.ga）に、科目ごとの具体的な力を足す。シラバスの名前の下に出す（app.js syllabus の sj.pow）。
   講の中身は変えないので版は変えない。c-las*.js のあとに読む。 */
(() => {
  const P = {
    las101: ['1つの問題を、いくつもの分野の目で見る力', 'Seeing one problem through the eyes of several fields'],
    las105: ['アイデアを、思いつきを待たずに自分から出す力', 'Making ideas on purpose instead of waiting for them'],
    las110: ['ざっと見積もり、数の大きさと確率を正しく感じる力', 'Estimating quickly and sensing sizes and chances correctly'],
    las115: ['よい問いを立て、大きな問いを小さく分ける力', 'Asking good questions and breaking big ones into small ones'],
    las120: ['身の回りのものを、原子と分子のしくみで説明する力', 'Explaining everyday things with atoms and molecules'],
    las125: ['失敗から立ち直り、次に生かす力', 'Getting back up after failure and using it next time'],
    las130: ['地図を疑い、場所が暮らしをどう形づくるか読む力', 'Questioning maps and reading how places shape lives'],
    las135: ['よく聞き、意見のちがう人と話し合って決める力', 'Listening well and deciding together with people who disagree'],
    las140: ['相手に合わせて伝え、説得の手口を見抜く力', 'Speaking to fit your listener and seeing through persuasion'],
    las150: ['ニュースやSNSがどう作られ、心をどう動かすか見抜く力', 'Seeing how news and social media are made and how they move us'],
    las160: ['理由と結論のつながりを確かめ、まちがった推論を見つける力', 'Checking how reasons lead to conclusions and spotting bad reasoning'],
    las170: ['ことばのしくみをくらべ、あいまいな文を正確に読む力', 'Comparing how languages work and reading unclear sentences precisely'],
    las180: ['数の性質とパターンを見つけ、身近なしくみに使う力', 'Finding properties and patterns in numbers and using them in everyday systems'],
    las190: ['形と長さで考え、直接はかれないものをはかる力', 'Thinking with shapes and lengths to measure what you cannot reach'],
    las210: ['空の見え方を証拠から説明し、宇宙の大きさを感じる力', 'Explaining the sky from evidence and sensing the size of space'],
    las220: ['情報をビットで考え、探す・並べる・守るしくみがわかる力', 'Thinking in bits and understanding how searching, sorting and protecting data work'],
    las230: ['渋滞・家賃・暑さなど町の問題のしくみを読み、対策をくらべる力', 'Reading how city problems like traffic, rent and heat work and comparing fixes'],
    las240: ['毎日の食べものを、体・文化・歴史・経済から見る力', 'Seeing everyday food through the body, culture, history and economics'],
    las250: ['組織がどう動き、何を選び何をやめるかを考える力', 'Thinking about how organizations work and what they choose and drop'],
    las260: ['技術と社会がおたがいを形づくる様子を読み、技術の決め方を考える力', 'Reading how technology and society shape each other and how to decide about technology'],
    las270: ['創造性の研究をもとに、自分のアイデアの出し方を変える力', 'Using creativity research to change how you make ideas'],
    las280: ['時間の決まりと感じ方を知り、時間の使い方を見直す力', 'Knowing how time is set and felt, and rethinking how you use it'],
    las290: ['比とパターンで音を聞き、数のしくみを耳で感じる力', 'Hearing ratio and pattern in sound and feeling number with your ears'],
    las295: ['今の場面（規約・広告・投稿・AI・数・グラフ・決定）を、自由七科を組み合わせて読み、確かめる力', 'Reading and checking today’s scenes (rules, ads, posts, AI, numbers, graphs, decisions) by combining the seven liberal arts'],
    las310: ['1つの大きな問題を、データといくつもの分野を組み合わせて考える力', 'Thinking about one big problem by combining data and many fields'],
    las320: ['正解のない決定を、原則と事例で筋道立てて考える力', 'Reasoning through hard decisions with principles and cases'],
    las330: ['確率とわからなさの中で、よりよく決める力', 'Deciding better under risk and uncertainty'],
    las340: ['記憶のあやうさを知り、記録と語りをくらべて読む力', 'Knowing the limits of memory and comparing records with stories'],
    las350: ['単純なルールから全体の動きとパターンを読む力', 'Reading whole patterns that grow from simple rules'],
    las255: ['年金のしくみ（賦課・積立、給付建て・拠出建て）を国をこえてくらべ、自分の老後を設計する力', 'Comparing how pension systems work across countries and planning your own retirement'],
    las360: ['争いの原因としくみをデータで読み、防ぐ手立てを考える力', 'Reading the causes of conflict with data and thinking about how to prevent it']
  };
  const la = (window.LANG_PACKS || {}).la; if (!la || !la.levels) return;
  la.levels.forEach(l => (l.subjects || []).forEach(sj => { if (sj && P[sj.id]) sj.pow = P[sj.id]; }));
})();
