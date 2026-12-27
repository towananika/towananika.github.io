/* LAS 350 複雑系科学 2027年1月版：各講に2問ずつ足して5問に（data/ed/edq.js）。2026-12-06 の事実の見直しでは直すところはなかった。 */
TW_EDQ('las350', '2027-01', {
  las350u1: [['What is the boids rule of alignment?', 'Fly in the same direction as your neighbors', ['Do not crowd your neighbors', 'Move toward the middle of your neighbors', 'Follow the leader']],
    ['Why does responding to a few neighbors help starlings escape a falcon?', 'A wave of turning passes through thousands of birds in a fraction of a second', ['Each bird sees the whole flock', 'The leader gives a signal', 'Birds stop flying']]],
  las350u2: [['In the Game of Life, what happens to a live cell with four live neighbors?', 'It dies of crowding', ['It survives', 'It splits into two', 'It moves diagonally']],
    ['What did Bill Gosper’s team find?', 'A glider gun that shoots out a new glider every 30 steps', ['A pattern that never moves', 'A proof that the game is simple', 'A five-cell still block']]],
  las350u3: [['Why does pheromone evaporation matter?', 'It is negative feedback: unused paths fade, so the colony can forget old food', ['It makes paths stronger', 'It tells the queen where food is', 'It has no effect']],
    ['What does the ant queen do?', 'She lays eggs; she does not give orders', ['She plans the routes', 'She lays pheromone trails', 'She chooses the short branch']]],
  las350u4: [['What does the slime mold Physarum lack?', 'A brain and nerves', ['Body fluid', 'Tubes', 'The ability to grow toward food']],
    ['Besides total length, how else did the slime mold network compare well with the railway?', 'In travel efficiency and in surviving a cut link', ['In ticket prices', 'In the number of stations named', 'In train speed']]],
  las350u5: [['What is synchronization?', 'Separate rhythms pulling each other into step through weak coupling', ['One clock stopping another', 'A leader setting every rhythm', 'Random flashing']],
    ['How did audiences keep rhythmic clapping in sync?', 'They clapped more slowly', ['They clapped faster', 'They stopped clapping', 'A conductor led them']]],
  las350u6: [['When did Lorenz publish his discovery of chaos?', 'In 1963', ['In 1665', 'In 1992', 'In 2000']],
    ['What is an attractor in Lorenz’s system?', 'The butterfly-shaped figure the system always stays on', ['A real butterfly', 'A weather station', 'A random number']]],
  las350u7: [['In the logistic map, what does x stand for?', 'A population as a share of the maximum the habitat can hold', ['The growth rate', 'The number of years', 'The temperature']],
    ['What did Feigenbaum use when he noticed the ratio of about 4.669?', 'A pocket calculator', ['A supercomputer', 'Liquid helium', 'A pendulum clock']]],
  las350u8: [['What happens when you measure a coastline with a smaller ruler?', 'The measured length grows', ['It shrinks', 'It stays exactly the same', 'It becomes zero']],
    ['What is the fractal dimension of the Koch curve, roughly?', 'About 1.26, between a line and a surface', ['Exactly 1', 'Exactly 2', 'About 4.67']]],
  las350u9: [['What does the activator do in a Turing pattern?', 'It makes more of itself and of the inhibitor', ['It blocks everything', 'It spreads faster than the inhibitor', 'It paints the pattern once']],
    ['Why did many biologists ignore Turing’s idea for decades?', 'No one could see it working', ['It was kept secret', 'It was written in German only', 'It was proven wrong']]],
  las350u10: [['About how often does "the" appear in a well-known million-word collection of American English?', 'About 70,000 times (7 percent)', ['About 700 times', 'About 7 times', 'About half of all words']],
    ['Why don’t city sizes fit Zipf’s law in some countries?', 'One dominant capital is much bigger than the rule predicts', ['Cities have no sizes', 'All cities are equal', 'Cities are not ranked']]],
  las350u11: [['How did the 1996 Oslo team test the sandpile idea?', 'With real rice in a narrow box', ['With computer birds', 'With slime mold', 'With liquid helium']],
    ['What happened when people put out every small forest fire for decades?', 'Dead wood built up and later fires grew larger', ['Fires stopped forever', 'Forests became smaller', 'Nothing changed']]],
  las350u12: [['In 2016, about how many people separated Facebook users on average?', 'About 3.6', ['About 30', 'About 100', 'Exactly 1']],
    ['How did the 2003 blackout begin?', 'Overloaded power lines touched trees and an alarm system stopped working', ['A hacker attacked every station', 'A storm hit all of North America', 'A hub airport closed']]],
  las350u13: [['How does lifespan change with body size, roughly?', 'It rises with mass to the power of 1/4', ['It falls with mass', 'It does not change', 'It rises in proportion to mass']],
    ['What explanation for 3/4 was proposed in 1997?', 'Branching supply networks like blood vessels that waste little energy', ['Animals choose to eat less', 'Bigger animals sleep more', 'Random chance']]],
  las350u14: [['How many wolves were released in Yellowstone in 1995 and 1996?', '31', ['3', '310', '3,100']],
    ['Which is one of the course’s practical lessons for acting in complex systems?', 'Try small, reversible experiments and watch the feedback', ['Change only the numbers', 'Expect exact predictions', 'Remove all buffers']]]
}, {
  las350u1: [['ボイドの「整列」のルールとは何ですか。', 'となりと同じ向きに飛ぶ', ['となりに近づきすぎない', 'となりたちの真ん中へ向かう', 'リーダーについていく']],
    ['少数のとなりに反応することが、ムクドリがハヤブサから逃げるのに役立つのはなぜですか。', '曲がる動きの波が、何千羽にあっという間に伝わるから', ['どの鳥も群れ全体を見ているから', 'リーダーが合図するから', '鳥が飛ぶのをやめるから']]],
  las350u2: [['ライフゲームで、生きている隣が4つある生きたセルはどうなりますか。', '混みすぎで死ぬ', ['生きのこる', '2つに分かれる', 'ななめに動く']],
    ['ビル・ゴスパーのチームは何を見つけましたか。', '30手ごとに新しいグライダーをうち出すグライダー銃', ['決して動かない形', 'このゲームはかんたんだという証明', '5つのセルの止まったブロック']]],
  las350u3: [['フェロモンが蒸発することが大事なのはなぜですか。', '負のフィードバックで、使わない道が消え、古いえさ場を忘れられるから', ['道をもっと強くするから', '女王にえさの場所を教えるから', '何の効果もないから']],
    ['アリの女王は何をしますか。', '卵を産む。命令はしない', ['道を計画する', 'フェロモンの道をつくる', '短い枝を選ぶ']]],
  las350u4: [['粘菌フィザルムには何がありませんか。', '脳と神経', ['体の液', '管', 'えさに向かって育つ力']],
    ['全体の長さのほかに、粘菌の網は鉄道とどこがよく似ていましたか。', '移動の効率と、つながりが切れたときのしぶとさ', ['切符の値段', '駅の名前の数', '列車の速さ']]],
  las350u5: [['同期とは何ですか。', '別々のリズムが、弱いつながりを通じておたがいを引きよせてそろうこと', ['1つの時計がほかを止めること', 'リーダーがすべてのリズムを決めること', 'でたらめな点めつ']],
    ['観客は、そろった拍手をどうやって保ちましたか。', 'もっとゆっくりたたいた', ['もっと速くたたいた', 'たたくのをやめた', '指揮者がみちびいた']]],
  las350u6: [['ローレンツがカオスの発見を発表したのはいつですか。', '1963年', ['1665年', '1992年', '2000年']],
    ['ローレンツの系のアトラクターとは何ですか。', '系がいつもその上にとどまる、チョウの形の図形', ['本物のチョウ', '気象観測所', 'でたらめな数']]],
  las350u7: [['ロジスティック写像で、xは何をあらわしますか。', 'すみかが養える最大に対する、個体数の割合', ['成長率', '年数', '気温']],
    ['ファイゲンバウムが約4.669の比に気づいたとき、何を使っていましたか。', 'ポケット電卓', ['スーパーコンピューター', '液体ヘリウム', 'ふり子時計']]],
  las350u8: [['もっと小さな物差しで海岸線をはかると、どうなりますか。', 'はかった長さがのびる', ['ちぢむ', 'まったく同じ', 'ゼロになる']],
    ['コッホ曲線のフラクタル次元はおよそいくつですか。', '約1.26。線と面の間', ['ちょうど1', 'ちょうど2', '約4.67']]],
  las350u9: [['チューリング・パターンで、活性因子は何をしますか。', '自分自身と抑制因子をもっとつくる', ['すべてを止める', '抑制因子より速く広がる', '一度で模様を描く']],
    ['多くの生物学者が何十年もチューリングの考えを無視したのはなぜですか。', 'それがはたらいているところをだれも見られなかったから', ['秘密にされていたから', 'ドイツ語だけで書かれていたから', 'まちがいと証明されたから']]],
  las350u10: [['よく知られた100万語のアメリカ英語の集まりで、"the" は約何回出ますか。', '約7万回（7％）', ['約700回', '約7回', 'すべての語の約半分']],
    ['ある国々で、都市の大きさがジップの法則に合わないのはなぜですか。', '1つの大きな首都が、法則の予測よりずっと大きいから', ['都市に大きさがないから', 'すべての都市が同じだから', '都市は順位づけされないから']]],
  las350u11: [['1996年、オスロのチームは砂山の考えをどうためしましたか。', 'せまい箱に入れた本物の米で', ['コンピューターの鳥で', '粘菌で', '液体ヘリウムで']],
    ['人が何十年も小さな山火事をすべて消し続けると、どうなりましたか。', '枯れ木がたまり、のちの火事が大きくなった', ['火事が永遠になくなった', '森が小さくなった', '何も変わらなかった']]],
  las350u12: [['2016年、フェイスブックの利用者は平均で約何人をへだてていましたか。', '約3.6人', ['約30人', '約100人', 'ちょうど1人']],
    ['2003年の北アメリカの大停電は、どう始まりましたか。', '負荷のかかった送電線が木にふれ、警報のしくみが止まっていた', ['ハッカーがすべての発電所をおそった', '嵐が北米全体をおそった', 'ハブ空港が閉じた']]],
  las350u13: [['寿命は体の大きさとともにどう変わりますか。', '体重の4分の1乗でのびる', ['体重とともに短くなる', '変わらない', '体重に比例してのびる']],
    ['動物の体の大きさと使うエネルギーの「4分の3」のきまりの理由として、1997年に何が提案されましたか。', '血管のように、むだの少ない枝分かれした供給の網', ['動物が食べる量を自分で減らす', '大きな動物はよくねる', 'ただの偶然']]],
  las350u14: [['1995年と1996年に、イエローストーンに放されたオオカミは何頭ですか。', '31頭', ['3頭', '310頭', '3,100頭']],
    ['複雑な系の中で動くための、この科目の実用的な教訓の1つはどれですか。', '小さく、もどせる実験をして、フィードバックを見る', ['数だけを変える', 'ぴったりの予測を期待する', 'ゆとりをすべてなくす']]]
});

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('las350', '2027-01', {
  "las350u6": {
    3: ["Lorenz’s weather model gave a totally different forecast after he rounded one number. What did this show?","Tiny changes in starting values can grow into huge differences",["His computer was broken and was giving random results","Rounding numbers always makes a forecast more accurate","Weather is easy to predict far into the future once we have enough data"],"This is sensitive dependence on initial conditions, later called the butterfly effect: a tiny rounding changed the forecast completely."]
  },
  "las350u4": {
    0: ["What did the slime mold do in the maze experiment?","It kept a single tube along the shortest route",["It ate the maze","It stayed at the entrance","It split into 36 pieces"],"In the 2000 maze experiment the slime mould first spread through all the corridors. Where tubes led to dead ends they carried little flow and withdrew; the tube connecting the two food sources along the shortest route remained, so the cell had \"solved\" the maze without seeing it."]
  },
  "las350u5": {
    0: ["What did Huygens notice about his two clocks?","They fell into step through vibrations in the shared beam",["One clock stopped the other","They always ran at different speeds","They worked only when he was ill"],"Huygens found that his two clocks, hung from a common beam, always ended up swinging in opposite directions (antiphase), and returned to that state when disturbed. He guessed correctly that tiny movements of the beam carried the coupling. Modern experiments show that whether clocks end in antiphase, in phase or stop depends on how the support moves."]
  },
  "las350u9": {
    1: ["What did Kondo and Asai see in growing angelfish?","New stripes appeared between old ones, keeping the spacing the same",["The stripes stretched like rubber","The stripes disappeared","The fish changed color randomly"],"Kondo and Asai saw that as the young angelfish Pomacanthus grew, its stripes did not stretch. Instead, new stripes appeared in the gaps between old ones, keeping the spacing nearly constant, which is what a running reaction–diffusion pattern predicts and a pattern laid down once does not."]
  }
}, {
  "las350u6": {
    3: ["ローレンツの天気のモデルは、数を1つ丸めただけでまったくちがう予報になった。これは何を示した？","はじめのわずかなちがいが、のちに大きなちがいに育つ",["コンピューターがこわれて、でたらめな答えを出した","数を丸めると、予報はいつももっと正確になる","データが十分あれば、天気はずっと先まで、かんたんに予測できる"],"初期値へのするどい依存（のちのバタフライ効果）：わずかな丸めで、予報がすっかり変わった。"]
  },
  "las350u4": {
    0: ["迷路の実験で粘菌は何をした？","最短の道に1本の管だけを残した",["迷路を食べた","入口にとどまった","36個に分かれた"],"2000年の迷路の実験で、粘菌ははじめすべての通路に広がった。行き止まりにつながる管は流れが少なく、しりぞいた。2つの食べ物を最短の道でつなぐ管だけが残ったので、細胞は迷路を見ないで「解いた」。"]
  },
  "las350u5": {
    0: ["ホイヘンスは2つの時計の何に気づいた？","共通のはりの振動を通じてそろった",["片方の時計がもう片方を止めた","いつもちがう速さで動いた","病気のときだけ動いた"],"ホイヘンスは、共通のはりにつるした2つの時計が、いつも反対向きにふれる状態（逆位相）に落ちつき、乱しても、その状態にもどることを見つけた。はりのごく小さな動きがむすびつきを運ぶと、正しく見ぬいた。今の実験では、時計が逆位相になるか、同位相になるか、止まるかは、ささえの動き方による。"]
  },
  "las350u9": {
    1: ["動物の模様を調べた近藤滋たちは、育つキンチャクダイの仲間のしまに何を見た？","古いしまのあいだに新しいしまがあらわれ、間かくが同じに保たれた",["しまがゴムのようにのびた","しまが消えた","魚の色がでたらめに変わった"],"近藤と浅井は、若いタテジマキンチャクダイ（ポマカンサス）が育つとき、しまがのびないことを見た。かわりに古いしまのあいだに新しいしまがあらわれ、間かくがほぼ同じに保たれた。これは動きつづける反応拡散のパターンが予測することで、1度ぬられたパターンでは起きない。"]
  }
});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las350', '2027-01', {
  "las350u12": {"3":["A rumor starts among friends in one small town. If social networks are \"small worlds\", what should we expect?","It can reach distant groups in a few steps, through a few long links",["It stays in the town, because most of the friends know each other","It moves outward slowly, from each town to the next one beside it","It spreads only if everyone knows the person who started it"],"A few long-range links make the whole network small. In 2016 Facebook reported that two of its users were separated by only about 3.6 people on average."]}
}, {
  "las350u12": {"3":["ある小さな町の友だちの間で、うわさが始まった。人のつながりが「小さな世界」なら、何が起こると考えられる？","遠くへのびる少しのつながりを通って、数段で遠い人たちにも届く",["友だちはほとんど知り合いどうしなので、うわさは町の中にとどまる","町からとなりの町へと順に、少しずつゆっくり外へ広がっていく","始めた人のことをみんなが知っている時だけ、うわさは広がる"],"遠くへのびる少しのつながりが、網全体を小さくする。2016年のフェイスブックの発表では、利用者どうしの間に入る人は平均で約3.6人だった。"]}
});
