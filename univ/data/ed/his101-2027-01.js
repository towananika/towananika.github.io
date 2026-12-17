/* HIS 101 ビッグヒストリー入門 2027年1月版（2026-12-12、授業の物差し ②「教養必修7科目を深く」の2つめ。形は phi101-2027-01.js と同じ）。
   12月版から変えたもの（学習目標と80の合格線は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講1つ（x / xj。練習には出ない）
   ・講の形（答え・まとめ・大事な語・ためしてみよう・見本の答え）と原典（f）
   本文（物語）は12月版のまま。数字は本文と同じ丸め方。 */
(() => {
  const ID = 'his101', ED = '2027-01';
  const D = {
    lhi1: {
      w: ['Heat and pressure inside stars join small atoms into larger ones. The Big Bang itself made mostly hydrogen and helium.',
        'The carbon and oxygen in our bodies were made in stars that died before the Earth existed, so we are literally built from their remains.',
        'Gravity pulls matter together. Clouds of gas collapsed under their own weight until they became hot enough to shine.'],
      wj: ['星の中の熱と圧力が、小さな原子をくっつけて大きな原子にする。ビッグバンそのものがつくったのは、おもに水素とヘリウムだった。',
        'からだの炭素や酸素は、地球ができる前に死んだ星の中でつくられた。だから、わたしたちは文字どおり星の残りからできている。',
        '重力はものを引き寄せる。ガスの雲が自分の重さでちぢみ、光るほど熱くなって星になった。'],
      q: [['A friend says, "Everything in the universe has existed in the same form since the Big Bang." Which fact from the lecture best answers this?', 'Heavier elements like carbon were made later, inside stars', ['The Big Bang happened 13.8 billion years ago', 'Gravity is weaker than heat', 'The Sun is the oldest star'], 'Right after the Big Bang there was mostly hydrogen and helium. Carbon, oxygen and other heavier elements appeared only after stars formed and died.'],
        ['Why do dying large stars matter for life on Earth?', 'Their explosions spread the elements that later formed planets and living things.', ['They made the Earth spin faster.', 'They removed all hydrogen from space.', 'They ended the Big Bang.'], 'Elements made inside stars stay locked there until the star explodes. The explosion scatters them, and later they can collect into new suns, planets and bodies.']],
      qj: [['友だちが「宇宙のすべてのものは、ビッグバンのときから同じ形であった」と言う。講のどの事実がいちばんの答えになる？', '炭素のような重い元素は、あとで星の中でつくられた', ['ビッグバンは138億年前に起きた', '重力は熱より弱い', '太陽はいちばん古い星だ'], 'ビッグバンの直後にあったのは、おもに水素とヘリウム。炭素や酸素などの重い元素は、星ができて死んだあとにあらわれた。'],
        ['大きな星が死ぬことは、なぜ地球の生命にとって大事なのか？', 'その爆発が、のちに惑星や生きものになる元素をまき散らしたから。', ['地球の回転を速くしたから。', '宇宙から水素をすべて消したから。', 'ビッグバンを終わらせたから。'], '星の中でできた元素は、星が爆発するまで中にとじこめられている。爆発でまき散らされて、やがて新しい太陽や惑星やからだに集まる。']],
      x: [['A science video claims, "The gold in your ring was made on Earth by volcanoes." Using the idea of this lecture, what is the best first question to ask?', 'Where were heavy elements like gold first made, before the Earth existed?', ['How old is the ring?', 'Which country sells the most gold?', 'Is gold heavier than water?'], 'Volcanoes move elements around, but they do not make them. Heavy elements were made in dying stars and star collisions long before the Earth formed.']],
      xj: [['科学の動画が「あなたの指輪の金は、地球の火山がつくった」と言う。この講の考えを使うと、まず聞くべきいちばんよい問いは？', '金のような重い元素は、地球ができる前に、もともとどこでつくられたのか？', ['その指輪は何年前のものか？', 'どの国がいちばん金を売っているか？', '金は水より重いか？'], '火山は元素を運ぶが、元素をつくりはしない。重い元素は、地球ができるずっと前に、死ぬ星や星どうしの衝突でつくられた。']],
      f: { b: 'The elements in our bodies were made inside stars: Big History begins with the universe building more complex things over time.', bj: 'わたしたちのからだの元素は星の中でつくられた。ビッグヒストリーは、宇宙が時間をかけてより複雑なものをつくっていく物語から始まる。',
        s: ['Big Bang, 13.8 billion years ago: mostly hydrogen and helium.', 'Gravity made stars; stars made heavier elements.', 'Exploding stars spread them: we are made of star dust.'], sj: ['138億年前のビッグバン：おもに水素とヘリウム。', '重力が星をつくり、星が重い元素をつくった。', '爆発した星がまき散らした。わたしたちは星くずでできている。'],
        k: ['Big Bang', 'element'], kj: ['ビッグバン', '元素'],
        tr: 'Pick one object near you (a cup, your hand, a phone). Trace one material in it back as far as you can, in four or five steps.', trj: '近くのものを1つえらぶ（コップ、自分の手、スマホなど）。その中の材料を1つ、4〜5歩でできるだけ昔までさかのぼってみる。',
        tm: 'My phone has glass. Glass is made from sand. Sand is mostly silicon and oxygen from rocks. Those rocks formed from material in the cloud that made the Earth. The silicon and oxygen were made inside stars that exploded before the Sun was born.',
        tmj: 'スマホにはガラスがある。ガラスは砂からつくる。砂はおもに岩のケイ素と酸素。その岩は、地球をつくった雲の材料からできた。ケイ素と酸素は、太陽が生まれる前に爆発した星の中でつくられた。',
        refs: ['Burbidge, Burbidge, Fowler & Hoyle, “Synthesis of the Elements in Stars”, Reviews of Modern Physics 29 (1957)', 'David Christian, Maps of Time (2004)'] }
    },
    lhi4: {
      w: ['The calendar starts the whole story of the universe at the first moment of the year.',
        'On this scale modern humans fill only the last few minutes, because our species is very young compared with the universe.',
        'Sagan’s point was scale: squeezing 13.8 billion years into one year shows how recent and short human history is.'],
      wj: ['このカレンダーは、宇宙の物語の全体を1年の最初の瞬間から始める。',
        'この縮尺では、今の人間は最後の数分しかない。わたしたちの種は、宇宙にくらべてとても新しいから。',
        'セーガンのねらいは大きさの感覚。138億年を1年におしこめると、人間の歴史がどれほど新しく短いかが見える。'],
      q: [['Imagine you make a "cosmic calendar" of your own life so far, squeezed into one year. Which part would fill the most days?', 'The longest stretches of time, even if little seemed to happen in them', ['Only the most exciting days', 'Only the last week', 'Only the days you remember clearly'], 'A calendar like this is built by length of time, not by how important or memorable something feels. That is exactly why it surprises us.'],
        ['Why does the cosmic calendar help us understand time?', 'Huge numbers are hard to feel, but a year is a scale we know well.', ['It makes the universe younger.', 'It shows the exact date of each event.', 'It proves humans came first.'], 'People cannot feel the difference between a million and a billion years. Turning it into days and minutes gives us a sense of scale.']],
      qj: [['自分の今までの人生を1年にちぢめて「宇宙カレンダー」を作るとする。いちばん多くの日をしめるのは？', 'あまり何も起きなかったように思えても、いちばん長く続いた時期', ['いちばんわくわくした日だけ', '最後の1週間だけ', 'はっきり覚えている日だけ'], 'このカレンダーは、大事さや思い出の強さではなく、時間の長さで作る。だからこそおどろきがある。'],
        ['宇宙カレンダーは、なぜ時間を分かる助けになるのか？', '大きな数は感じにくいが、1年はよく知っている大きさだから。', ['宇宙を若くするから。', 'できごとの正確な日を示すから。', '人間が最初だったと示すから。'], '人は100万年と10億年のちがいを感じられない。それを日や分にすると、大きさの感覚がつかめる。']],
      x: [['On the cosmic calendar, dinosaurs disappear on December 30, and modern humans appear late on December 31. A student says, "Humans and dinosaurs lived at the same time." What is the best reply?', 'No: a full calendar day is about 38 million years, so they were tens of millions of years apart', ['Yes: they are both in December', 'Yes: one day apart is very close', 'We cannot know, because the calendar is only a story'], 'Each calendar day stands for about 38 million years. One day apart on the calendar is a huge gap in real time.']],
      xj: [['宇宙カレンダーでは、恐竜は12月30日に消え、今の人間は12月31日の終わりにあらわれる。学生が「人間と恐竜は同じ時代に生きていた」と言う。いちばんよい答えは？', 'いいえ。カレンダーの1日は約3800万年なので、何千万年もはなれている', ['はい。どちらも12月だから', 'はい。1日ちがいはとても近いから', 'カレンダーはただの話なので分からない'], 'カレンダーの1日は約3800万年。カレンダーで1日ちがえば、本当の時間ではとても大きなへだたり。']],
      f: { b: 'If the universe’s history were one year, humans would appear in the last minutes of December 31: we are very new.', bj: '宇宙の歴史を1年にすると、人間は12月31日の最後の数分にあらわれる。わたしたちはとても新しい。',
        s: ['Big Bang: January 1. Sun and Earth: early September.', 'Dinosaurs: Christmas to December 30.', 'Humans: about ten minutes before midnight.'], sj: ['ビッグバン：1月1日。太陽と地球：9月のはじめ。', '恐竜：クリスマスから12月30日。', '人間：真夜中の10分ほど前。'],
        k: ['cosmic calendar', 'scale'], kj: ['宇宙カレンダー', '時間の縮尺'],
        tr: 'Squeeze the history of your country, or your family, into one day (24 hours). Place three events on the clock.', trj: '自分の国か家族の歴史を、1日（24時間）にちぢめる。3つのできごとを時計の上に置いてみる。',
        tm: 'Korea’s history, about 5,000 years, as 24 hours: each hour is about 200 years. Hangul (1443) appears around 21:00. The Korean War (1950) is at about 23:25. Smartphones arrive in the last minute and a half.',
        tmj: '韓国の歴史およそ5000年を24時間にすると、1時間は約200年。ハングル（1443年）は21時ごろ。朝鮮戦争（1950年）は23時25分ごろ。スマホは最後の1分半にやってくる。',
        refs: ['Carl Sagan, The Dragons of Eden (1977), ch. 1 “The Cosmic Calendar”'] }
    },
    lhi5: {
      w: ['Stromatolites are layered rocks built slowly by mats of cyanobacteria that trap and bind sediment.',
        'Like plants, cyanobacteria use sunlight to make food, and oxygen is left over.',
        'One event can have both costs and gains: oxygen killed many old microbes but made room for complex life.'],
      wj: ['ストロマトライトは、シアノバクテリアの膜が砂やどろをとらえて、ゆっくり積み上げた層のある岩。',
        '植物と同じように、シアノバクテリアは日光で栄養をつくり、酸素があまって出てくる。',
        'ひとつのできごとに、失うものと得るものの両方がある。酸素は多くの古い微生物を死なせたが、複雑な生命の場所を作った。'],
      q: [['Suppose a planet far away has a lot of oxygen in its air. Based on Earth’s story, what is one reasonable guess?', 'Something there, perhaps living, may be making oxygen', ['The planet must have humans', 'The planet has no water', 'The planet is younger than the Earth'], 'On Earth, the oxygen in the air came from living things. Oxygen is a possible sign of life, though scientists would still need to check other causes.'],
        ['Why did oxygen take so long to build up in the air?', 'For a long time, rocks and seas absorbed it first.', ['Cyanobacteria stopped making it.', 'There was no sunlight.', 'Humans used it up.'], 'Oxygen reacts with iron and other materials. Only after those were "filled up" could oxygen start to collect in the air, around 2.4 billion years ago.']],
      qj: [['遠い惑星の空気に、酸素がたくさんあるとする。地球の物語から、筋の通った予想は？', 'そこで何か、たぶん生きものが酸素を作っているかもしれない', ['その惑星には人間がいるはずだ', 'その惑星には水がない', 'その惑星は地球より若い'], '地球の空気の酸素は、生きものから来た。酸素は生命のしるしの候補になる。ただし、ほかの原因がないかも確かめる必要がある。'],
        ['酸素が空気の中にたまるまで、なぜこれほど時間がかかったのか？', '長いあいだ、まず岩や海が酸素をすいこんでいたから。', ['シアノバクテリアが作るのをやめたから。', '日光がなかったから。', '人間が使いきったから。'], '酸素は鉄などと結びつく。それが「いっぱい」になってはじめて、約24億年前から空気の中にたまりはじめた。']],
      x: [['A company advertises, "Oxygen is always good for every living thing." Using this lecture, which reply is best?', 'Not always: for many early microbes, oxygen was a poison', ['Yes: all life has always needed oxygen', 'Yes: oxygen only appeared with humans', 'We cannot say anything about oxygen'], 'When oxygen rose, many early microbes died or retreated to airless places. Whether something is good depends on which living thing you ask.']],
      xj: [['ある会社が「酸素はどんな生きものにもいつもよい」と宣伝している。この講を使うと、いちばんよい答えは？', 'いつもではない。初期の多くの微生物にとって、酸素は毒だった', ['はい。すべての生命はずっと酸素を必要としてきた', 'はい。酸素は人間と一緒にあらわれた', '酸素については何も言えない'], '酸素がふえたとき、初期の多くの微生物は死ぬか、空気のない場所にのがれた。よいかどうかは、どの生きものにとってかで変わる。']],
      f: { b: 'Tiny cyanobacteria filled the air with oxygen: it poisoned many early microbes but made complex life possible.', bj: '小さなシアノバクテリアが、空気を酸素でみたした。それは初期の多くの微生物には毒だったが、複雑な生命を可能にした。',
        s: ['Stromatolites: rocks built by cyanobacteria, over 3 billion years old.', 'Oxygen rose in the air around 2.4 billion years ago.', 'Gains and costs: poison for some, energy and ozone for others.'], sj: ['ストロマトライト：シアノバクテリアが作った岩。30億年以上前から。', '約24億年前、空気の酸素がふえはじめた。', '得と損：ある生きものには毒、ほかにはエネルギーとオゾン層。'],
        k: ['cyanobacteria', 'oxygen'], kj: ['シアノバクテリア', '酸素'],
        tr: 'Think of one change in your life or in society that was good for some people and bad for others. Write who gained and who lost.', trj: '暮らしや社会の変化で、ある人にはよく、ある人には悪かったものを1つ考える。だれが得をして、だれが損をしたか書く。',
        tm: 'Online shopping. Gained: people who live far from shops and people who are busy. Lost: small local shops, and delivery workers who must work very fast. Like oxygen, one change helped some and hurt others.',
        tmj: 'ネット通販。得をした人：店から遠くに住む人、いそがしい人。損をした人：町の小さな店、とても速く働かなければならない配達の人。酸素と同じで、ひとつの変化がある人を助け、ある人を苦しめた。',
        refs: ['Lyons, Reinhard & Planavsky, “The rise of oxygen in Earth’s early ocean and atmosphere”, Nature 506 (2014)'] }
    },
    lhi6: {
      w: ['The thin clay layer had far more iridium than normal rock, a strange signal at exactly the moment of the extinction.',
        'Iridium is rare at Earth’s surface but common in asteroids, so a big spike suggests something came from space.',
        'Mammals spread after the dinosaurs were gone. Without that chance event, the path to humans might never have opened.'],
      wj: ['薄い粘土の層には、ふつうの岩よりずっと多いイリジウムがあった。ちょうど絶滅の時にあらわれた、ふしぎなしるし。',
        'イリジウムは地球の表面ではめずらしいが、小惑星には多い。だから急にふえていれば、宇宙から来たものが考えられる。',
        '恐竜がいなくなってから、ほ乳類が広がった。その偶然がなければ、人間への道は開かなかったかもしれない。'],
      q: [['A scientist proposes a bold idea, and many others doubt it. According to this story, what is the best way to settle it?', 'Look for new, independent evidence, like the crater found in Mexico', ['Vote among famous scientists', 'Accept it because the scientist is famous', 'Reject it because it is surprising'], 'The asteroid idea was doubted until a crater of the right age and size was found. New evidence, not fame or votes, changed minds.'],
        ['Why did the asteroid impact cool the planet?', 'Dust and gases blocked sunlight.', ['It moved the Earth farther from the Sun.', 'It brought ice from space.', 'It stopped the Earth from turning.'], 'The impact threw dust and gases high into the sky. With less sunlight reaching the ground, the Earth cooled and plants and food chains collapsed.']],
      qj: [['ある科学者が大胆な考えを出し、多くの人が疑っている。この話によると、決着をつけるいちばんよい方法は？', 'メキシコで見つかったクレーターのような、新しい別の証拠を探す', ['有名な科学者たちで投票する', 'その科学者が有名だから受け入れる', 'おどろく考えだから退ける'], '小惑星の考えは、時期と大きさの合うクレーターが見つかるまで疑われていた。考えを変えたのは、名声や投票ではなく新しい証拠。'],
        ['小惑星の衝突は、なぜ地球を冷やしたのか？', 'ちりやガスが日光をさえぎったから。', ['地球を太陽から遠ざけたから。', '宇宙から氷を運んだから。', '地球の回転を止めたから。'], '衝突でちりやガスが空高く舞い上がった。地面に届く日光がへり、地球は冷え、植物と食べ物のつながりがくずれた。']],
      x: [['You find a strange thin layer in a rock cliff, with unusual material in it. What does the Alvarez story suggest you do first?', 'Measure what is in the layer and compare it with normal rock and with possible sources', ['Decide it must be from an asteroid', 'Ignore it because thin layers are not important', 'Ask people which explanation they like best'], 'The Alvarez team measured iridium and compared it with normal levels before suggesting a cause. Careful measuring and comparing comes before the conclusion.']],
      xj: [['がけの岩に、めずらしいものがふくまれたふしぎな薄い層を見つけた。アルバレスの話からすると、まず何をする？', '層にふくまれるものを測り、ふつうの岩や、考えられる出どころとくらべる', ['小惑星から来たにちがいないと決める', '薄い層は大事ではないので無視する', 'どの説明が好きかを人に聞く'], 'アルバレスたちは、原因を考える前に、イリジウムを測ってふつうの量とくらべた。結論の前に、ていねいに測ってくらべる。']],
      f: { b: 'A rare metal in a thin clay layer led to the idea that an asteroid ended the dinosaurs, which opened the way for mammals and later humans.', bj: '薄い粘土の層のめずらしい金属から、小惑星が恐竜を終わらせたという考えが生まれた。それがほ乳類と、のちの人間への道を開いた。',
        s: ['About 66 million years ago, dinosaurs and ¾ of species disappeared.', 'Iridium clue (1980) → crater in Mexico confirmed the impact.', 'Dust blocked the Sun; small mammals survived and spread.'], sj: ['約6600万年前、恐竜と4分の3の種が消えた。', 'イリジウムの手がかり（1980）→メキシコのクレーターで衝突が確かに。', 'ちりが日光をさえぎり、小さなほ乳類が生きのびて広がった。'],
        k: ['extinction', 'iridium'], kj: ['絶滅', 'イリジウム'],
        tr: 'Think of a chance event that changed your path (a meeting, an accident, a cancelled plan). Write what happened and what might have happened without it.', trj: '自分の道を変えた偶然のできごと（出会い、事故、なくなった予定など）を1つ考える。何が起きたか、それがなければどうなっていたかを書く。',
        tm: 'In high school my bus was cancelled, so I walked and passed a small library. I started going there every week and found books about economics. Without the cancelled bus I might never have chosen this field.',
        tmj: '高校のとき、バスが運休になって歩いたら、小さな図書館の前を通った。毎週通うようになり、経済の本に出会った。運休がなければ、この分野をえらばなかったかもしれない。',
        refs: ['Alvarez, Alvarez, Asaro & Michel, “Extraterrestrial Cause for the Cretaceous-Tertiary Extinction”, Science 208 (1980)', 'Hildebrand et al., “Chicxulub Crater”, Geology 19 (1991)'] }
    },
    lhi2: {
      w: ['Collective learning means ideas are shared in detail and kept, so each generation starts where the last one stopped.',
        'Without detailed language to share and store it, a clever discovery can disappear with the one who made it.',
        'Each of these made it easier to store and spread ideas to more people, faster.'],
      wj: ['集団的学習とは、考えをくわしく伝えて残し、どの世代も前の世代が止まったところから始められること。',
        'くわしく伝えて残す言葉がなければ、かしこい発見も、見つけた本人と一緒に消えてしまう。',
        'どれも、考えをより多くの人に、より速く、残して広げやすくした。'],
      q: [['Mina learns a faster way to solve a math problem but never tells anyone. Her classmate shares a small trick online, and thousands improve it. Which shows collective learning?', 'The classmate’s trick, which others keep and improve', ['Mina’s method, because it is faster', 'Both equally, because both learned something', 'Neither, because math is not history'], 'Collective learning is not about one person being clever. It happens when an idea is shared, kept and improved by many people over time.'],
        ['Why does human knowledge grow faster and faster?', 'Each generation builds on improvements that were kept and passed on.', ['Human brains get larger every generation.', 'Humans stopped using tools.', 'Other animals give humans their ideas.'], 'Small improvements add up when they are not lost. Each new step starts from a higher place, so growth speeds up.']],
      qj: [['ミナは数学の問題を速く解く方法を見つけたが、だれにも言わない。同級生は小さな工夫をネットで共有し、何千人もがそれをよくした。集団的学習を示しているのは？', '同級生の工夫。ほかの人が残してよくしていくから', ['ミナの方法。速いから', 'どちらも同じ。どちらも何かを学んだから', 'どちらでもない。数学は歴史ではないから'], '集団的学習は、ひとりがかしこいことではない。考えが共有され、残され、多くの人に時間をかけてよくされるときに起きる。'],
        ['人間の知識が、どんどん速くふえるのはなぜか？', 'どの世代も、残されて受け継がれた改良の上に積み上げるから。', ['人間の脳が世代ごとに大きくなるから。', '人間が道具を使わなくなったから。', 'ほかの動物が人間に考えを教えるから。'], '小さな改良も、失われなければ積み重なる。新しい一歩はより高いところから始まるので、ふえ方が速くなる。']],
      x: [['A small island community loses contact with the outside world, and its population becomes very small. Based on collective learning, what is likely to happen to its skills over time?', 'Some skills may be lost, because fewer people keep and pass them on', ['Their skills will grow faster than before', 'Nothing will change, because skills are in the genes', 'They will invent the internet sooner'], 'Collective learning needs many people to store and pass on knowledge. When a group becomes small and isolated, skills can be forgotten.']],
      xj: [['小さな島の人びとが外の世界と連絡を失い、人口がとても少なくなった。集団的学習から考えると、時間がたつとその技術はどうなりそうか？', 'いくつかの技術は失われるかもしれない。残して伝える人が少なくなるから', ['前より速く技術がふえる', '技術は遺伝子にあるので何も変わらない', 'もっと早くインターネットを発明する'], '集団的学習には、知識を残して伝える多くの人が必要。集団が小さくなって孤立すると、技術が忘れられることがある。']],
      f: { b: 'Humans are different because of collective learning: we share, keep and improve ideas, so knowledge builds up across generations.', bj: '人間がちがうのは集団的学習があるから。考えを伝え、残し、よくするので、知識が世代をこえて積み上がる。',
        s: ['Many animals use tools, but their discoveries are often lost.', 'Language lets humans share ideas in detail and pass them on.', 'Writing, printing and the internet sped this up.'], sj: ['道具を使う動物は多いが、その発見は消えてしまうことが多い。', '言葉で、人間は考えをくわしく伝えて受け継げる。', '文字・印刷・インターネットがそれを速くした。'],
        k: ['collective learning', 'generation'], kj: ['集団的学習', '世代'],
        tr: 'Choose one skill you have (a recipe, a game strategy, a study method). Write who you learned it from, and one way you improved it.', trj: '自分のもっている技術を1つえらぶ（料理、ゲームの作戦、勉強のしかたなど）。だれから学んだか、自分でどうよくしたかを書く。',
        tm: 'I learned to make kimchi stew from my mother, who learned it from her mother. I added a little tuna, which my friends liked. If I write my version down, someone else can start from there.',
        tmj: 'キムチチゲの作り方を母から学んだ。母はその母から学んだ。わたしはツナを少し入れて、友だちに好評だった。わたしのやり方を書き残せば、だれかがそこから始められる。',
        refs: ['David Christian, Maps of Time (2004)', 'Michael Tomasello, The Cultural Origins of Human Cognition (1999)'] }
    },
    lhi7: {
      w: ['Four teenagers found Lascaux by chance in 1940, following their dog.',
        'The paintings show imagination and symbols, not only survival. They are signs of a mind that can share ideas.',
        'Visitors’ breath carried moisture and mold that damaged the paintings, so the real cave was closed in 1963.'],
      wj: ['1940年、犬を追いかけた4人の少年が、偶然ラスコーを見つけた。',
        '絵が示すのは、生きのびることだけでなく、想像としるし。考えを分かち合える心のしるし。',
        '見学者の息が湿気とカビを運んで絵をいためたので、本物の洞窟は1963年に閉じられた。'],
      q: [['A famous old temple is being damaged by millions of tourists. Using the Lascaux story, which plan best protects it while still letting people learn from it?', 'Limit entry to the real site and offer a careful copy or virtual tour', ['Let everyone in, because history belongs to all', 'Close it forever and show nothing', 'Paint it again in brighter colors'], 'Lascaux was closed to protect the real paintings, and careful copies let people still see them. Protection and learning can both be served.'],
        ['Why are cave paintings important evidence about the human mind?', 'They show the ability to imagine things not in front of us and share them.', ['They prove early humans could write.', 'They show humans had farms.', 'They were made only to mark property.'], 'Drawing an animal on a dark wall means holding it in the mind. Imagining and sharing are what make collective learning possible.']],
      qj: [['有名な古い寺が、何百万人もの観光客でいたんでいる。ラスコーの話を使うと、守りながら学べるいちばんよい案は？', '本物には入る人を限り、ていねいな複製やバーチャル見学を用意する', ['歴史はみんなのものなので、だれでも入れる', '永遠に閉じて何も見せない', 'もっと明るい色でぬり直す'], 'ラスコーは本物の絵を守るために閉じられ、ていねいな複製で人びとは今も見られる。守ることと学ぶことは両立できる。'],
        ['洞窟の絵は、なぜ人間の心についての大事な証拠なのか？', '目の前にないものを想像し、それを分かち合う力を示すから。', ['初期の人間が文字を書けた証拠だから。', '人間が畑をもっていたことを示すから。', '持ち物のしるしのためだけに描かれたから。'], '暗いかべに動物を描くには、それを心にえがいていなければならない。想像して分かち合うことが、集団的学習を可能にする。']],
      x: [['An archaeologist finds a 30,000-year-old shell with a careful pattern of lines but no practical use. What does this most likely suggest, in the spirit of the lecture?', 'Its makers could think in symbols, which is a sign of the modern human mind', ['It was a tool for cutting meat', 'Its makers could already write sentences', 'It must be a modern fake'], 'Like cave art, a pattern with no practical use suggests symbolic thinking: making marks that mean something to others.']],
      xj: [['考古学者が、実用には使えないが、ていねいに線の模様が刻まれた3万年前の貝を見つけた。講の考えからすると、これは何を示していそう？', '作った人がしるしで考えられた。今の人間の心のしるし', ['肉を切る道具だった', '作った人はもう文を書けた', '今の時代のにせものにちがいない'], '洞窟の絵と同じで、実用のない模様は、しるしで考える力を示す。ほかの人に意味をもつしるしを作ること。']],
      f: { b: 'Cave paintings show that early humans could imagine and share ideas, the kind of mind that makes collective learning possible.', bj: '洞窟の絵は、初期の人間が想像し、考えを分かち合えたことを示す。それが集団的学習を可能にする心。',
        s: ['1940: four teenagers and a dog found Lascaux (~17,000 years old).', 'Paintings show symbols, stories and beauty.', 'The real cave closed in 1963; copies protect it.'], sj: ['1940年：4人の少年と犬がラスコーを見つけた（約1万7000年前）。', '絵は、しるし・物語・美しさを示す。', '1963年に本物は閉じられ、複製で守っている。'],
        k: ['symbol', 'hunter-gatherer'], kj: ['しるし（象徴）', '狩猟採集'],
        tr: 'Find one sign or symbol around you that has no words. Write what it means and how people know its meaning.', trj: '身のまわりで、言葉のない記号やしるしを1つ見つける。何を意味するか、人はどうやってその意味を知るのかを書く。',
        tm: 'The green running-man sign above an exit door. It means "go this way in an emergency." No one reads it; we learn it by seeing it everywhere and being told once. Like cave art, it works because a group shares the same meaning.',
        tmj: '出口の上にある緑の「走る人」のマーク。「非常のときはこちらへ」という意味。だれも文字を読まない。いろいろな所で見て、一度教わって覚える。洞窟の絵と同じで、集団が同じ意味を分かち合うから働く。',
        refs: ['Jean Clottes, Cave Art (2008)', 'Ministère de la Culture (France), Lascaux site description'] }
    },
    lhi8: {
      w: ['Hunter-gatherers built Göbekli Tepe before farming began in the region, against the old textbook order.',
        'Klaus Schmidt’s phrase "First came the temple, then the city" reverses the usual idea that farming came first.',
        'New discoveries can change the order we thought history followed, so we should hold simple stories loosely.'],
      wj: ['ギョベクリ・テペは、その地域で農業が始まる前に、狩猟採集の人びとが建てた。昔の教科書の順番とは逆。',
        'クラウス・シュミットの「まず神殿、それから町」は、農業が先という考えをひっくり返す。',
        '新しい発見は、歴史の順番の考えを変えることがある。単純な物語は、ゆるく持っておくのがよい。'],
      q: [['A textbook says, "First farming, then cities, then temples." A new site shows a big temple built before farming. What should a good historian do?', 'Update the story to fit the new evidence, while testing it further', ['Ignore the site because the textbook is older', 'Say the site must be a mistake', 'Throw away all history books'], 'Good history follows the evidence. New finds can change the order of events, but they are also tested and debated before the story changes for good.'],
        ['Why did building Göbekli Tepe need a lot of food?', 'Hundreds of people had to work together for a long time.', ['The stones were made of food.', 'The animals carved on it had to be fed.', 'It was built as a market.'], 'Moving and carving huge pillars took many workers. Feeding them all may have pushed people to look for more reliable food, perhaps toward farming.']],
      qj: [['教科書に「まず農業、次に町、それから神殿」とある。新しい遺跡は、農業の前に建てられた大きな神殿を示した。よい歴史家はどうする？', '新しい証拠に合うように物語を直し、さらに確かめる', ['教科書の方が古いので遺跡を無視する', '遺跡がまちがいにちがいないと言う', 'すべての歴史の本をすてる'], 'よい歴史は証拠にしたがう。新しい発見はできごとの順番を変えることがあるが、物語が変わる前に確かめられ、議論される。'],
        ['ギョベクリ・テペを建てるのに、なぜたくさんの食べ物が必要だったのか？', '何百人もの人が、長いあいだ一緒に働く必要があったから。', ['石が食べ物でできていたから。', '彫られた動物にえさをやる必要があったから。', '市場として建てられたから。'], '巨大な柱を運んで彫るには、多くの働き手がいる。みんなを食べさせるために、より確かな食べ物を探し、農業へ向かったのかもしれない。']],
      x: [['Two researchers disagree: one says shared rituals pushed people toward farming, the other says farming came first for other reasons. Based on the lecture, what is the most honest summary?', 'It is still debated, and new finds keep changing the picture', ['The first researcher is proven right', 'The second researcher is proven right', 'Neither idea can ever be tested'], 'The lecture says not everyone agrees with Schmidt and that new finds keep changing the picture. An honest summary keeps the uncertainty.']],
      xj: [['2人の研究者の意見がちがう。ひとりは、儀式のための集まりが人びとを農業へ向かわせたと言い、もうひとりは、ほかの理由で農業が先だったと言う。講から考えて、いちばん正直なまとめは？', 'まだ議論が続いていて、新しい発見が見方を変え続けている', ['ひとりめが正しいと証明された', 'ふたりめが正しいと証明された', 'どちらの考えも決して確かめられない'], '講では、シュミットの考えにみんなが賛成ではなく、新しい発見が見方を変え続けているとある。正直なまとめは、分からないことを残す。']],
      f: { b: 'Göbekli Tepe, built by hunter-gatherers about 11,600 years ago, suggests shared rituals may have come before farming: history is not always in textbook order.', bj: '約1万1600年前に狩猟採集の人びとが建てたギョベクリ・テペは、儀式が農業より先だったかもしれないことを示す。歴史は教科書の順番どおりとはかぎらない。',
        s: ['Huge carved pillars, about 11,600 years old, in Türkiye.', 'Built before pottery, writing and local farming.', '"First the temple, then the city" is still debated.'], sj: ['トルコの、彫刻のある巨大な柱。約1万1600年前。', '土器・文字・その地域の農業より前に建てられた。', '「まず神殿、それから町」は今も議論中。'],
        k: ['archaeology', 'ritual'], kj: ['考古学', '儀式'],
        tr: 'Think of something you once learned as a simple order (A then B then C). Write one case where the order might not hold.', trj: '「AのあとにB、そしてC」と、単純な順番で習ったことを1つ考える。その順番が当てはまらないかもしれない例を1つ書く。',
        tm: 'I learned "study first, then you get a good job." But some people start working first, find a problem they care about, and only then study deeply. For them, the order is reversed, like the temple before the city.',
        tmj: '「まず勉強、それからよい仕事」と習った。でも、先に働きはじめ、大事だと思う問題に出会ってから深く勉強する人もいる。その人には順番が逆。町より先の神殿のように。',
        refs: ['Klaus Schmidt, Göbekli Tepe: A Stone Age Sanctuary in South-Eastern Anatolia (2012; German 2006)'] }
    },
    lhi3: {
      w: ['Farming made more food than farmers needed. That surplus could feed people doing other jobs.',
        'Crowds of people and animals living close together let diseases spread more easily.',
        'The lecture says farming brought gains (more food, cities, writing) and costs (disease, poorer diets, inequality).'],
      wj: ['農業は、農家に必要な分より多い食べ物を生んだ。そのあまりで、ほかの仕事をする人を食べさせられた。',
        '人や動物が密集して暮らすと、病気が広がりやすくなる。',
        '講では、農業には得るもの（多くの食べ物、町、文字）と失うもの（病気、まずしい食事、格差）があったと言う。'],
      q: [['Imagine a village that switches from hunting and gathering to growing only one crop. Which new risk should it worry about most?', 'If that crop fails, there may be famine', ['There will be too many kinds of food', 'People will have to move every week', 'Nobody will be able to specialize'], 'Relying on one or a few crops gives more food in good years but less variety, and a bad harvest can hit everyone at once.'],
        ['Why did differences between rich and poor grow after farming?', 'Surplus food and land could be stored and owned, and some people controlled more.', ['Everyone had exactly the same land.', 'Money did not exist yet.', 'People stopped trading.'], 'Hunter-gatherers moved often and could keep little. Stored food and owned land let some families or rulers build up wealth and power.']],
      qj: [['狩猟採集をやめて、ひとつの作物だけを育てるようになった村を想像する。いちばん気をつけるべき新しい危険は？', 'その作物が不作になると、飢きんになるかもしれない', ['食べ物の種類が多くなりすぎる', '毎週移動しなければならない', 'だれも専門の仕事ができなくなる'], '1つか少しの作物にたよると、よい年は食べ物が多いが、種類は少ない。不作は全員を一度におそう。'],
        ['農業のあと、豊かな人と貧しい人の差が大きくなったのはなぜか？', 'あまった食べ物や土地をためて持てるようになり、一部の人がより多くを支配したから。', ['全員がまったく同じ土地をもっていたから。', 'お金がまだなかったから。', '人びとが交換をやめたから。'], '狩猟採集の人は移動が多く、ほとんど物をためられなかった。ためた食べ物と自分の土地で、一部の家や支配者が富と力を積み上げた。']],
      x: [['A city today grows very fast: more jobs and shops, but also more crowding and a bigger gap between rich and poor. Which part of this lecture does it echo most?', 'Big changes bring both gains and costs, as farming did', ['Farming made everyone equal', 'Cities always make people healthier', 'Humans never change how they live'], 'Farming gave more food and new jobs but also disease and inequality. Many big changes, including fast city growth, follow the same pattern.']],
      xj: [['今のある町がとても速く大きくなっている。仕事や店はふえたが、混雑や豊かな人と貧しい人の差も大きくなった。この講のどの考えにいちばん重なる？', '大きな変化には、農業と同じく、得るものと失うものの両方がある', ['農業は全員を平等にした', '町はいつも人を健康にする', '人間は暮らし方を変えたことがない'], '農業は食べ物と新しい仕事を生んだが、病気と格差ももたらした。速い町の成長など、多くの大きな変化が同じ形をしている。']],
      f: { b: 'Farming produced surplus food, which made cities, writing and governments possible, but it also brought disease, poorer diets and inequality.', bj: '農業はあまる食べ物を生み、町・文字・政府を可能にしたが、病気やまずしい食事や格差ももたらした。',
        s: ['About 10,000 years ago, farming began in several places.', 'Surplus → specialists, cities, writing, laws, money.', 'Costs: less varied diets, disease, rich–poor gap.'], sj: ['約1万年前、いくつかの場所で農業が始まった。', 'あまり→専門の仕事、町、文字、法、お金。', '失うもの：食事の種類がへる、病気、貧富の差。'],
        k: ['surplus', 'specialization'], kj: ['余剰', '専門化'],
        tr: 'Many people call farming "progress." Write two sentences for and two sentences against that word.', trj: '農業を「進歩」と呼ぶ人は多い。その言葉に賛成の文を2つ、反対の文を2つ書く。',
        tm: 'For: farming fed many more people, and cities, writing and science grew from it. It made most of today’s life possible. Against: early farmers often had worse health than hunter-gatherers. Many people became poor or unfree under new rulers.',
        tmj: '賛成：農業はずっと多くの人を食べさせ、町・文字・科学がそこから育った。今の暮らしのほとんどを可能にした。反対：初期の農民は狩猟採集の人より健康が悪いことが多かった。新しい支配者のもとで、まずしくなったり自由を失ったりした人も多い。',
        refs: ['Jared Diamond, “The Worst Mistake in the History of the Human Race”, Discover (May 1987)', 'James C. Scott, Against the Grain (2017)'] }
    },
    lhi9: {
      w: ['Most early tablets record goods: barley, sheep, beer rations. Writing began as accounting.',
        'When cities grew large, too many goods and people had to be tracked for memory alone.',
        'Written knowledge stays after its owner dies, so later people can build on it.'],
      wj: ['初期の粘土板のほとんどは、大麦・羊・配ったビールなど、ものの記録。文字は帳簿として始まった。',
        '町が大きくなると、記憶だけでは追いきれないほどのものと人を記録する必要が出た。',
        '書かれた知識は持ち主が死んでも残るので、あとの人がその上に積み上げられる。'],
      q: [['A small club of five friends keeps track of who paid for snacks by memory. When the club grows to 200 members, what would early Mesopotamian history predict?', 'They will start writing records, because memory alone is no longer enough', ['They will stop buying snacks', 'They will remember even better', 'They will write poems first'], 'Uruk developed writing when the city grew too large for memory. Size and complexity push groups toward written records.'],
        ['Why is the name "Kushim" special?', 'It may be one of the first personal names ever written.', ['He invented cuneiform.', 'He was the king of Uruk.', 'He wrote the first poem.'], 'The tablet about barley is signed with this name. Since early writing was mostly records, the first known names may belong to accountants, not kings.']],
      qj: [['5人の友だちのクラブは、おやつをだれが払ったかを記憶で覚えている。クラブが200人になったら、メソポタミアの歴史からどうなると予想できる？', '記憶だけではたりなくなるので、記録を書きはじめる', ['おやつを買うのをやめる', 'もっとよく覚えられるようになる', 'まず詩を書く'], 'ウルクでは、町が大きくなって記憶だけではたりなくなったときに文字が生まれた。大きさと複雑さが、集団を書いた記録へ向かわせる。'],
        ['「クシム」という名前は、なぜ特別なのか？', '記録に残る最初の人の名前のひとつかもしれないから。', ['楔形文字を発明したから。', 'ウルクの王だったから。', '最初の詩を書いたから。'], '大麦の粘土板にこの名前がある。初期の文字はほとんど記録だったので、知られている最初の名前は王ではなく会計係のものかもしれない。']],
      x: [['Your grandmother knows hundreds of family recipes but has never written them down. Using this lecture, what is the strongest reason to record them?', 'Writing lets the knowledge outlive the person who holds it', ['Written recipes always taste better', 'Writing was invented for recipes', 'Memories never fade, so it does not matter'], 'Writing let knowledge outlive the people who held it. Without a record, knowledge held by one person can be lost.']],
      xj: [['祖母は家の料理を何百も知っているが、一度も書いたことがない。この講を使うと、記録するいちばん強い理由は？', '書けば、知識がそれをもつ人より長く生きられる', ['書いたレシピはいつもおいしい', '文字はレシピのために発明された', '記憶は消えないので関係ない'], '文字のおかげで、知識はもっていた人より長く生きられるようになった。記録がなければ、ひとりがもつ知識は失われることがある。']],
      f: { b: 'Writing began in Uruk about 5,200 years ago as record-keeping for big cities, and it let knowledge outlive the people who held it.', bj: '文字は約5200年前のウルクで、大きな町の記録として始まった。そして知識が、もっていた人より長く生きられるようにした。',
        s: ['Cuneiform: marks pressed in clay with a reed.', 'First texts were records: barley, sheep, beer.', 'Later invented separately in Egypt, China, Central America.'], sj: ['楔形文字：葦で粘土におしつけたしるし。', '最初の文章は記録：大麦、羊、ビール。', 'のちにエジプト・中国・中央アメリカでも別々に生まれた。'],
        k: ['cuneiform', 'record'], kj: ['楔形文字', '記録'],
        tr: 'Look at the last thing you wrote down (a list, a message, a note). Was it a record, a story, or something else? Write why you needed to write it.', trj: '最後に書いたもの（リスト、メッセージ、メモなど）を見る。それは記録か、物語か、ほかのものか。なぜ書く必要があったかを書く。',
        tm: 'The last thing I wrote was a shopping list: eggs, rice, tofu, soap. It was a record, like the first tablets. I wrote it because I always forget one thing when the list is longer than three items.',
        tmj: '最後に書いたのは買い物リスト：卵、米、豆腐、せっけん。最初の粘土板と同じで記録だった。3つより多いと必ずひとつ忘れるので書いた。',
        refs: ['Nissen, Damerow & Englund, Archaic Bookkeeping (1993)', 'Yuval Noah Harari, Sapiens (2014), ch. 7 (Kushim tablet)'] }
    },
    lhi11: {
      w: ['Jikji (1377) is the oldest surviving book printed with movable metal type, older than Gutenberg’s press.',
        'An alphabet needs only a few dozen letters, and Europe had many competing cities and a growing book market.',
        'King Sejong created Hangul in the 1440s so that anyone could learn to read and write quickly.'],
      wj: ['直指（1377年）は、動かせる金属の活字で刷られた本の中で残っているもっとも古いもの。グーテンベルクの印刷機より古い。',
        'アルファベットは数十の文字ですみ、ヨーロッパには競い合う町と大きくなる本の市場があった。',
        '世宗大王は1440年代、だれでもすぐに読み書きを覚えられるようにハングルを作った。'],
      q: [['A student says, "Gutenberg was first, so Korea’s printing did not matter." Which reply best fits the lecture?', 'Korea printed with metal type earlier; Gutenberg’s press spread faster for other reasons', ['The student is right, because Gutenberg is more famous', 'Korea invented the alphabet first', 'Printing did not matter anywhere'], 'Being first and spreading fastest are different questions. Jikji came first; the alphabet and markets help explain why Gutenberg’s press spread quickly.'],
        ['Why did printing Chinese characters with movable type need thousands of pieces?', 'Each character is a separate symbol, and there are thousands of them.', ['Chinese books were longer.', 'Metal was cheaper in China.', 'Chinese has only a few letters.'], 'An alphabet builds words from a few dozen letters. Chinese writing uses thousands of characters, so each needed its own piece of type.']],
      qj: [['学生が「グーテンベルクが最初だから、韓国の印刷は大事ではない」と言う。講にいちばん合う答えは？', '韓国は金属活字でもっと早く刷った。グーテンベルクの印刷機が速く広がったのは別の理由', ['グーテンベルクの方が有名なので、学生が正しい', '韓国が最初にアルファベットを発明した', '印刷はどこでも大事ではなかった'], '「最初」と「いちばん速く広がった」は別の問い。直指が先で、アルファベットと市場がグーテンベルクの印刷機が速く広がった理由を説明する。'],
        ['漢字を活字で刷るのに、なぜ何千もの活字が必要だったのか？', '一つひとつの字が別の記号で、それが何千もあるから。', ['中国の本が長かったから。', '中国では金属が安かったから。', '中国語には文字が少ししかないから。'], 'アルファベットは数十の文字で言葉を作る。漢字は何千もの字を使うので、それぞれに活字が要った。']],
      x: [['A country wants as many people as possible to read the news quickly. Based on Sejong’s and Gutenberg’s stories, which two things would help most?', 'An easy writing system and a cheap way to make many copies', ['A harder writing system and fewer books', 'Only handwritten copies by experts', 'Reading only allowed for officials'], 'Sejong made reading easy to learn; the printing press made copies cheap. Together, they make knowledge easier to share.']],
      xj: [['ある国が、できるだけ多くの人にニュースを速く読んでほしい。世宗とグーテンベルクの話から、いちばん役に立つ2つは？', '覚えやすい文字と、たくさんの写しを安く作る方法', ['むずかしい文字と、少ない本', '専門家が手で書いた写しだけ', '読むのは役人だけに許す'], '世宗は読み書きを覚えやすくし、印刷機は写しを安くした。合わせると、知識を分かち合いやすくなる。']],
      f: { b: 'Korea printed Jikji with metal type in 1377; Gutenberg’s press spread fast thanks to the alphabet and markets, and Sejong’s Hangul made reading easy: all made knowledge easier to share.', bj: '韓国は1377年に金属活字で直指を刷った。グーテンベルクの印刷機はアルファベットと市場のおかげで速く広がり、世宗のハングルは読み書きを覚えやすくした。どれも知識を分かち合いやすくした。',
        s: ['Jikji (1377): oldest surviving book from metal movable type.', 'Gutenberg (~1450): spread fast with alphabet and markets.', 'Hangul (1440s): an alphabet anyone can learn quickly.'], sj: ['直指（1377）：金属活字で刷られ残っているもっとも古い本。', 'グーテンベルク（1450ごろ）：アルファベットと市場で速く広がった。', 'ハングル（1440年代）：だれでもすぐ覚えられる文字。'],
        k: ['movable type', 'alphabet'], kj: ['活字', 'アルファベット'],
        tr: '"Who was first?" and "Why did it spread?" are different questions. Pick one invention you know and write one sentence for each question.', trj: '「だれが最初？」と「なぜ広がった？」は別の問い。知っている発明を1つえらび、それぞれの問いに1文ずつ書く。',
        tm: 'Smartphones. First: there were touch-screen phones before the iPhone. Spread: the iPhone spread fast because of an easy screen, an app store, and cheap mobile internet.',
        tmj: 'スマホ。最初：iPhone の前にもタッチ画面の電話はあった。広がり：iPhone が速く広がったのは、使いやすい画面、アプリの店、安いモバイル通信があったから。',
        refs: ['UNESCO Memory of the World, “Baegun hwasang chorok buljo jikji simche yojeol (vol. II)” (inscribed 2001)', 'Elizabeth Eisenstein, The Printing Revolution in Early Modern Europe (1983)'] }
    },
    lhi10: {
      w: ['Estimates say about one third to one half of Europe’s people died.',
        'With so many workers dead, labor became scarce, so the survivors had more bargaining power.',
        'By changing who had bargaining power, disease reshaped society as much as kings and wars did.'],
      wj: ['推計では、ヨーロッパの人口の3分の1から半分ほどが亡くなった。',
        'とても多くの働き手が亡くなり、働き手がたりなくなったので、生きのこった人の交渉の力が強くなった。',
        'だれが交渉の力をもつかを変えることで、病気は王や戦争と同じくらい社会を変えた。'],
      q: [['After a disaster, a town suddenly has far fewer nurses than it needs. Based on the Black Death story, what is likely to happen to nurses’ pay if nothing else changes?', 'It is likely to rise, because nurses are scarce', ['It will fall, because there are fewer patients', 'It will stay exactly the same', 'Nurses will be paid only in food'], 'When workers are scarce, each worker is worth more to employers. That is why survivors after the plague could ask for higher wages.'],
        ['Why did rulers pass laws that capped wages?', 'They wanted to stop workers from demanding more pay.', ['They wanted to help workers.', 'They had too many workers.', 'Money had disappeared.'], 'Landowners lost from rising wages, so they used laws to hold wages down. The anger that followed helped lead to revolts like 1381.']],
      qj: [['災害のあと、ある町で看護師が必要な数よりずっと少なくなった。黒死病の話から、ほかに何も変わらなければ、看護師の給料はどうなりそう？', '上がりそう。看護師がたりないから', ['下がる。患者が少ないから', 'まったく同じままだ', '看護師は食べ物だけで払われる'], '働き手がたりないと、ひとりの働き手の価値が上がる。だから疫病のあと、生きのこった人は高い給料を求められた。'],
        ['支配者たちは、なぜ給料に上限をつける法律を作ったのか？', '働き手がもっと高い給料を求めるのを止めたかったから。', ['働き手を助けたかったから。', '働き手が多すぎたから。', 'お金が消えたから。'], '給料が上がると土地の持ち主が損をするので、法律で給料をおさえようとした。その怒りが1381年のような反乱につながった。']],
      x: [['A historian writes, "Only kings and wars change history." Using this lecture, which is the strongest objection?', 'A disease like the Black Death changed wages, power and society', ['Kings were not real', 'Wars never happened in Europe', 'History has never changed'], 'The Black Death shifted power from landowners toward surviving workers. Disease is one of the forces that shapes history.']],
      xj: [['ある歴史家が「歴史を変えるのは王と戦争だけだ」と書いた。この講を使うと、いちばん強い反論は？', '黒死病のような病気が、給料・力・社会を変えた', ['王は本当はいなかった', 'ヨーロッパで戦争は起きなかった', '歴史は一度も変わっていない'], '黒死病は、力を土地の持ち主から生きのこった働き手の方へ動かした。病気も歴史を形づくる力のひとつ。']],
      f: { b: 'The Black Death killed a third to a half of Europe, and the shortage of workers shifted power toward survivors: disease shapes history too.', bj: '黒死病はヨーロッパの3分の1から半分の命をうばい、働き手不足が力を生きのこった人の方へ動かした。病気も歴史を形づくる。',
        s: ['1347–1351: plague spread across Europe and beyond.', 'Labor became scarce → workers asked for higher wages.', 'Wage caps → anger → revolts (1381).'], sj: ['1347〜1351年：疫病がヨーロッパとその外に広がった。', '働き手不足→高い給料を求めた。', '給料の上限→怒り→反乱（1381）。'],
        k: ['plague', 'labor shortage'], kj: ['疫病', '働き手不足'],
        tr: 'Think of COVID-19. Write one way it changed who had power or choice at work (for workers, companies or customers).', trj: '新型コロナを思い出す。仕事の場で、だれが力やえらぶ自由をもつかがどう変わったか（働く人・会社・客）を1つ書く。',
        tm: 'During COVID-19, many office workers proved they could work from home. Afterwards, some workers could ask for remote days, and companies that refused had trouble hiring. Like after the plague, a shock changed bargaining power.',
        tmj: 'コロナのあいだ、多くの会社員が家でも働けることを示した。そのあと、在宅の日を求められる人も出て、断る会社は人をやといにくくなった。疫病のあとと同じで、大きな出来事が交渉の力を変えた。',
        refs: ['Ole J. Benedictow, The Black Death 1346–1353: The Complete History (2004)', 'Statute of Labourers (England, 1351)'] }
    },
    lhi12: {
      w: ['After 1492, plants, animals, people and diseases moved between the Americas and the rest of the world.',
        'Chili peppers reached Korea around 1600, but red kimchi became common only in the 1700s.',
        'Smallpox and other diseases killed a huge share of Native Americans, who had no resistance to them.'],
      wj: ['1492年のあと、植物・動物・人・病気が、アメリカ大陸とほかの世界のあいだを行き来した。',
        'トウガラシは1600年ごろに韓国に届いたが、赤いキムチがふつうになったのは1700年代。',
        '天然痘などの病気に、アメリカ大陸の先住民はていこう力がなく、とても多くの人が亡くなった。'],
      q: [['A menu calls a spicy red kimchi dish "an ancient Korean tradition from 2,000 years ago." What is the best correction based on the lecture?', 'Red kimchi needs chili peppers, which arrived only after 1492', ['Kimchi was invented in Italy', 'Chili peppers grew in Korea first', 'The menu is right'], 'Pickled vegetables are old in Korea, but chili peppers came from the Americas. Red, spicy kimchi became common only in the 1700s.'],
        ['Why did diseases like smallpox kill so many Native Americans?', 'They had never been exposed to these diseases and had no resistance.', ['They refused to eat new foods.', 'Horses carried the diseases only to them.', 'They had too much sugar.'], 'Europeans had lived with these diseases for centuries. Peoples in the Americas had never met them, so epidemics spread with terrible speed.']],
      qj: [['あるメニューに、赤くからいキムチ料理が「2000年前からの韓国の伝統」と書いてある。講から考えて、いちばんよい直し方は？', '赤いキムチにはトウガラシが要り、それは1492年のあとにしか来なかった', ['キムチはイタリアで発明された', 'トウガラシは最初に韓国で育った', 'メニューは正しい'], '野菜のつけものは韓国で古くからあるが、トウガラシはアメリカ大陸から来た。赤くからいキムチがふつうになったのは1700年代。'],
        ['天然痘のような病気で、なぜあれほど多くの先住民が亡くなったのか？', 'その病気に出会ったことがなく、ていこう力がなかったから。', ['新しい食べ物を食べなかったから。', '馬が病気を先住民にだけ運んだから。', 'さとうを食べすぎたから。'], 'ヨーロッパの人びとは何百年もその病気と暮らしてきた。アメリカ大陸の人びとは出会ったことがなかったので、流行がおそろしい速さで広がった。']],
      x: [['A new crop from another continent is introduced and quickly feeds many more people. Based on the Columbian Exchange, what should a careful planner also check?', 'What pests, diseases or harms might travel with it, and who might pay the cost', ['Nothing, because more food is always only good', 'Only whether it tastes good', 'Only how many tourists it brings'], 'The Columbian Exchange brought great gains, like potatoes and corn, but also disease and slavery. Exchanges carry both gains and costs.']],
      xj: [['ほかの大陸から新しい作物が入り、すぐにずっと多くの人を食べさせた。コロンブス交換から考えると、ていねいな計画者はほかに何を確かめるべき？', '一緒に運ばれる害虫・病気・害は何か、そしてそのコストをだれがはらうか', ['何も。食べ物がふえるのはよいことだけ', 'おいしいかどうかだけ', '観光客が何人来るかだけ'], 'コロンブス交換はジャガイモやトウモロコシのような大きな得をもたらしたが、病気と奴隷制ももたらした。交換には得とコストの両方がある。']],
      f: { b: 'After 1492, the Columbian Exchange moved crops, animals, people and diseases across the world: it gave us red kimchi and fed billions, but also brought epidemics and slavery.', bj: '1492年のあと、コロンブス交換は作物・動物・人・病気を世界に動かした。赤いキムチを生み、何十億人を食べさせたが、疫病と奴隷制ももたらした。',
        s: ['Tomatoes, chili, potatoes, corn: from the Americas.', 'Horses, cattle, wheat, sugar: to the Americas.', 'Costs: smallpox deaths and the slave trade.'], sj: ['トマト・トウガラシ・ジャガイモ・トウモロコシ：アメリカ大陸から。', '馬・牛・小麦・さとう：アメリカ大陸へ。', 'コスト：天然痘の死と奴隷貿易。'],
        k: ['Columbian Exchange', 'smallpox'], kj: ['コロンブス交換', '天然痘'],
        tr: 'Pick one meal you ate this week. List its ingredients and guess which continent each first came from.', trj: '今週食べた食事を1つえらぶ。材料を書き出し、それぞれが最初にどの大陸から来たかを予想する。',
        tm: 'Tteokbokki: rice (Asia), chili pepper (the Americas), fish cake (Asia), sugar (sugarcane from Asia, but grown on a huge scale in the Americas), green onion (Asia). Without the Columbian Exchange it would not be red.',
        tmj: 'トッポッキ：米（アジア）、トウガラシ（アメリカ大陸）、おでん（アジア）、さとう（さとうきびはアジアだが、大きく作ったのはアメリカ大陸）、ねぎ（アジア）。コロンブス交換がなければ、赤くならなかった。',
        refs: ['Alfred W. Crosby, The Columbian Exchange (1972)', 'Nunn & Qian, “The Columbian Exchange: A History of Disease, Food, and Ideas”, Journal of Economic Perspectives 24 (2010)'] }
    },
    lhi13: {
      w: ['Fossil fuels formed from the remains of ancient plants and sea creatures, buried for millions of years.',
        'Around 1800 there were about one billion people. Fossil-fuel energy helped the number reach eight billion by 2022.',
        'Burning them releases carbon dioxide, which traps heat and warms the planet.'],
      wj: ['化石燃料は、何百万年もうまっていた大昔の植物や海の生きもののなきがらからできた。',
        '1800年ごろには約10億人。化石燃料のエネルギーが、2022年の80億人へと人口をふやす助けになった。',
        '燃やすと二酸化炭素が出て、熱をとじこめて地球をあたためる。'],
      q: [['A country wants to keep its factories running but cut its carbon dioxide. Based on the lecture, which plan attacks the problem most directly?', 'Get more of its energy from sources that do not burn fossil fuels', ['Build more coal power plants', 'Stop counting its population', 'Use more steam engines'], 'The warming comes from burning fossil fuels. Keeping energy while cutting carbon dioxide means changing where the energy comes from.'],
        ['Why does the lecture say burning fossil fuels releases "ancient sunlight"?', 'The plants that became fossil fuels stored the Sun’s energy millions of years ago.', ['Coal glows like the Sun.', 'Fossil fuels come from the Sun directly today.', 'Steam engines make light.'], 'Ancient plants captured sunlight through photosynthesis. That energy stayed locked in the remains until we burned them.']],
      qj: [['ある国が、工場を動かし続けながら二酸化炭素をへらしたい。講から考えて、問題にいちばん直接きく案は？', 'エネルギーのより多くを、化石燃料を燃やさない源から得る', ['石炭の発電所をもっと建てる', '人口を数えるのをやめる', '蒸気機関をもっと使う'], 'あたたまる原因は化石燃料を燃やすこと。エネルギーを保ちながら二酸化炭素をへらすには、エネルギーの出どころを変える。'],
        ['化石燃料を燃やすと「大昔の太陽の光」が出る、と講が言うのはなぜ？', '化石燃料になった植物が、何百万年も前に太陽のエネルギーをたくわえたから。', ['石炭が太陽のように光るから。', '今、化石燃料が太陽から直接来るから。', '蒸気機関が光を作るから。'], '大昔の植物は光合成で日光をとりこんだ。そのエネルギーは、わたしたちが燃やすまでなきがらの中にとじこめられていた。']],
      x: [['A friend says, "Fossil fuels were simply bad for humanity." Using this lecture, which is the most balanced reply?', 'They powered huge growth in food and population, and now they cause a serious warming problem', ['They had no benefits at all', 'They have no problems at all', 'They were never really used'], 'The lecture shows both sides: fossil fuels made modern life possible and are now one of its biggest challenges.']],
      xj: [['友だちが「化石燃料は人類にとってただ悪いものだった」と言う。この講を使うと、いちばんバランスのとれた答えは？', '食べ物と人口の大きな成長を動かしたし、今は深刻な温暖化の問題を起こしている', ['よいことはまったくなかった', '問題はまったくない', '本当は使われたことがない'], '講は両方を示している。化石燃料は今の暮らしを可能にし、今ではいちばん大きな課題のひとつになっている。']],
      f: { b: 'Coal, oil and gas release ancient stored sunlight; this energy built the modern world and its eight billion people, but its carbon dioxide is warming the planet.', bj: '石炭・石油・ガスは、大昔にたくわえられた太陽の光を出す。このエネルギーが今の世界と80億人の暮らしを作ったが、その二酸化炭素が地球をあたためている。',
        s: ['1700s Britain: coal and steam engines (James Watt).', 'Factories, cities, more food: ~1 billion (1800) → 8 billion (2022).', 'Carbon dioxide → global warming.'], sj: ['1700年代のイギリス：石炭と蒸気機関（ジェームズ・ワット）。', '工場・町・食べ物：約10億人（1800）→80億人（2022）。', '二酸化炭素→地球温暖化。'],
        k: ['fossil fuel', 'Industrial Revolution'], kj: ['化石燃料', '産業革命'],
        tr: 'List five things you used today that needed a lot of energy. For each, guess whether the energy probably came from fossil fuels.', trj: '今日使ったもので、たくさんのエネルギーが要ったものを5つ書く。それぞれ、エネルギーがたぶん化石燃料から来たかを予想する。',
        tm: '1. Bus to work: diesel, fossil. 2. Phone charging: electricity, partly coal and gas. 3. Hot shower: gas boiler, fossil. 4. Rice: grown with fertilizer made using natural gas. 5. Office lights: electricity, partly nuclear. Most of my day runs on ancient sunlight.',
        tmj: '1. 通勤のバス：軽油、化石。2. スマホの充電：電気、一部は石炭とガス。3. あたたかいシャワー：ガスのボイラー、化石。4. 米：天然ガスで作った肥料で育った。5. 会社の明かり：電気、一部は原子力。わたしの1日の多くは大昔の太陽の光で動いている。',
        refs: ['E. A. Wrigley, Energy and the English Industrial Revolution (2010)', 'United Nations, World Population Prospects 2022'] }
    },
    lhi14: {
      w: ['William Anders took the photograph from Apollo 8 on December 24, 1968.',
        'Anthropocene means "the age of humans": a time when people have become a major force changing the planet.',
        'Big History ends by asking what we will do with our new power over the planet.'],
      wj: ['ウィリアム・アンダースが、1968年12月24日にアポロ8号から写真をとった。',
        '人新世は「人間の時代」。人間が地球を変える大きな力になった時代という意味。',
        'ビッグヒストリーは、地球を変える新しい力で何をするのかという問いで終わる。'],
      q: [['In 2024 a committee of geologists decided not to make the Anthropocene an official unit of time. A news headline says, "Scientists say humans don’t change the planet." What is wrong with the headline?', 'The vote was about the official time scale, not about whether humans change the planet', ['Nothing, the headline is correct', 'The committee was not made of scientists', 'The Anthropocene was made official'], 'The decision was about formal geological naming rules. It did not deny that humans strongly change the air, oceans and life.'],
        ['Why might one photograph like Earthrise change how people act?', 'Seeing the whole Earth as small and alone made people feel it needed care.', ['It showed the Moon was blue.', 'It proved the Earth was flat.', 'It made space travel cheap.'], 'Numbers and reports can feel distant. A single image of the whole planet gave many people a feeling of responsibility, which helped the environmental movement.']],
      qj: [['2024年、地質学者の委員会は人新世を正式な時代の区分にしないと決めた。ニュースの見出しは「科学者は、人間は地球を変えないと言った」。見出しの何がまちがい？', '投票は正式な時代の区分についてで、人間が地球を変えるかどうかではない', ['何もない。見出しは正しい', '委員会は科学者ではなかった', '人新世は正式になった'], '決定は地質の名前のつけ方の決まりについてだった。人間が空気や海や生命を強く変えていることを否定したのではない。'],
        ['「地球の出」のような1枚の写真が、人の行動を変えることがあるのはなぜ？', '地球全体を小さくひとりぼっちに見て、大切にしなければと感じたから。', ['月が青いと示したから。', '地球が平らだと証明したから。', '宇宙旅行を安くしたから。'], '数字や報告は遠く感じることがある。地球全体の1枚の写真は多くの人に責任の気持ちをあたえ、環境運動を助けた。']],
      x: [['Your town debates whether to fill in a wetland to build a mall. Using the closing question of Big History, what is the most useful question to ask?', 'What will this choice do to the land, water and life over the long run, and who decides?', ['Which mall brand is most popular?', 'Has anyone ever built a mall before?', 'How many photos of the wetland exist?'], 'Big History ends by asking what we will do with our power to change the planet. Local choices are small examples of that big question.']],
      xj: [['あなたの町で、湿地をうめてショッピングモールを作るかどうかを話し合っている。ビッグヒストリーの最後の問いを使うと、いちばん役に立つ問いは？', 'この選択は、長い目で見て土地・水・生きものに何をするのか。だれが決めるのか？', ['どのモールのブランドがいちばん人気か？', 'モールを建てた人は前にいるか？', '湿地の写真は何枚あるか？'], 'ビッグヒストリーは、地球を変える力で何をするのかという問いで終わる。町の選択は、その大きな問いの小さな例。']],
      f: { b: 'Earthrise showed the whole Earth as small and alone; humans now shape the planet, and Big History ends by asking what we will do with that power.', bj: '「地球の出」は、地球全体を小さくひとりぼっちに見せた。今、人間は地球を形づくっている。ビッグヒストリーは、その力で何をするのかと問いかけて終わる。',
        s: ['1968: Apollo 8, Earthrise photo by William Anders.', 'Helped start the environmental movement; Earth Day 1970.', 'Anthropocene: humans as a planet-changing force (not official, 2024).'], sj: ['1968年：アポロ8号、ウィリアム・アンダースの「地球の出」。', '環境運動のきっかけに。1970年に最初のアースデイ。', '人新世：地球を変える力としての人間（2024年、正式にはならず）。'],
        k: ['Anthropocene', 'environment'], kj: ['人新世', '環境'],
        tr: 'Answer the last question of Big History for yourself: name one small thing you will do with your share of human power, and why.', trj: 'ビッグヒストリーの最後の問いに、自分で答える。人間の力の自分の分で、何か小さなことを1つするとしたら何か、なぜかを書く。',
        tm: 'I will stop buying bottled water and carry my own bottle. It is small, but plastic bottles are made from oil and many end up in the sea. If many people do small things, a planet-sized force can change direction.',
        tmj: 'ペットボトルの水を買うのをやめ、自分の水筒を持つ。小さなことだが、ペットボトルは石油から作られ、多くが海に行きつく。たくさんの人が小さなことをすれば、地球の大きさの力も向きを変えられる。',
        refs: ['NASA, Apollo 8 photograph AS08-14-2383 “Earthrise” (1968)', 'Paul J. Crutzen, “Geology of mankind”, Nature 415 (2002)', 'International Union of Geological Sciences, statement on the Anthropocene proposal (March 2024)'] }
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, pick('f'));
  TW_EDW(ID, ED, pick('w'), pick('wj'));
  TW_EDQ(ID, ED, pick('q'), pick('qj'));
  TW_EDX(ID, ED, pick('x'), pick('xj'));
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('his101', '2027-01', {
  "lhi11": {
    2: ["How did King Sejong’s Hangul help collective learning?","It let many more ordinary people read and write",["It replaced paper with metal plates for books","It made Chinese characters easier to print","It kept writing for officials and scholars only"],"Hangul was designed so that anyone could learn it quickly, so far more people could record and share what they knew."]
  },
  "lhi12": {
    1: ["Why could Korean kimchi not be red before the Columbian Exchange?","Chili peppers grew only in the Americas",["Koreans did not yet know how to ferment","Red foods were banned by Korean kings","Cabbage grew only in the Americas then"],"Chili peppers came from the Americas; they reached Korea only after the exchange began, so red kimchi became common later."]
  },
  "lhi13": {
    1: ["How did fossil fuels change the number of people on Earth?","More energy and food let it grow from about 1 to 8 billion",["It stayed about the same because farmland became smaller","It fell because factories made cities too unhealthy","It doubled once in the 1800s and then stopped growing for good"],"Around 1800 about one billion people lived on Earth; fossil-fuel energy for farms and factories helped the number reach eight billion by 2022."]
  },
  "lhi14": {
    0: ["Why is the Earthrise photograph said to have mattered?","It showed the whole Earth as small and alone in space",["It proved that the Moon has air and liquid water","It showed that cities can be seen from the Moon","It was the first photo ever taken by a person standing on another world"],"Seeing the whole Earth small and fragile helped start the modern environmental movement; the first Earth Day came soon after."]
  }
}, {
  "lhi11": {
    2: ["世宗大王のハングルは、集団的学習をどう助けた？","ずっと多くのふつうの人が読み書きできるようにした",["本を紙ではなく金属の板に刷れるようにした","漢字を、木の板で印刷しやすい形にすべて作りかえた","読み書きを役人と学者だけのものにした"],"ハングルはだれでもすぐ覚えられるように作られたので、知識を書き残して分け合える人がずっと多くなった。"]
  },
  "lhi12": {
    1: ["コロンブス交換の前、キムチが赤くなかったのはなぜ？","トウガラシはアメリカ大陸にしかなかったから",["韓国ではまだ発酵の方法を知らなかったから","赤い食べ物は、王が宮廷の外では食べることを禁じていたから","白菜もアメリカ大陸にしかなかったから"],"トウガラシはアメリカ大陸の植物で、交換が始まってから韓国に届いた。だから赤いキムチはあとで広まった。"]
  },
  "lhi13": {
    1: ["化石燃料は、地球の人の数をどう変えた？","エネルギーと食べ物がふえ、約10億人から80億人へふえた",["農地がへったので、人の数はほとんど変わらなかった","工場のけむりで町が不健康になり、人の数がどんどんへってしまった","一度だけ2倍になり、そのあとはまったくふえなかった"],"1800年ごろは約10億人。化石燃料のエネルギーが農業と工場を変え、2022年の80億人へとふやした。"]
  },
  "lhi14": {
    0: ["「地球の出」の写真が大事だと言われるのはなぜ？","地球全体が、宇宙にうかぶ小さく孤独な星だと見せたから",["月に空気と水があることを、はじめて証明したから","月から地球の町の明かりがはっきり見えると、はじめて示したから","人がとった、世界ではじめての写真だったから"],"小さくこわれやすい地球の全体を見たことが、今の環境運動の始まりを助けた。"]
  }
});
