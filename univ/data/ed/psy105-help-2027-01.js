/* PSY 105 心理学概論Ⅰ 2027年1月版：つまずきやすい所の箱 14（2026-12-31 本人「心理学概論講座を強化して」。p値の問いで「５％をこえたらどうなる」）。
   1講に1つ。身近な例・図・取りちがえやすい2つの見分け方。形は [何番めの小見出しのあとか（0から）, 題, しるしつきの文, 図]。出す所は app.js passageHtml（F.hlp）。
   図は考え方を示すための形で、実験の数字ではない（コインの図だけは計算した数）。学習目標・問い・合格線は変えていない */
(() => {
  const ID = 'psy105', ED = '2027-01', en = {}, ja = {};
  const add = (n, at, [te, xe], [tj, xj], fig) => { en[n] = [[at, te, xe, fig ? fig(0) : '']]; ja[n] = [[at, tj, xj, fig ? fig(1) : '']]; };
  const svg = (h, alt, s) => `<svg viewBox="0 0 320 ${h}" role="img" aria-label="${alt}" font-size="12.5" fill="currentColor" font-family="inherit">${s}</svg>`;
  const tx = (x, y, s, o) => `<text x="${x}" y="${y}" ${o || 'text-anchor="middle"'}>${s}</text>`;
  const B = 'var(--sea)', L = 'var(--lamp)', G = 'var(--line)';
  const box = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f || 'none'}" stroke="${G}" stroke-width="1.5"/>`;

  add(1, 0, ['How to spot a claim you can test', `Ask one thing: “What would I see if this were wrong?” If you can answer, it can be tested.
> “Tomorrow it will rain in this town.” → No rain means it was wrong. Testable.
> “Tomorrow something will happen.” → It can never be wrong. Not testable.
! A testable claim is not always a true one. It is one that lets us find out.`],
    ['確かめられる主張の見分け方', `「もしまちがいなら、何が見えるはず？」と聞いてみます。答えられれば、確かめられる主張です。
> 「あす、この町で雨が降る」→ 降らなければ外れ。確かめられる
> 「あす、何かが起こる」→ 外れることがない。確かめられない
! 確かめられる主張が、いつも正しいわけではありません。正しいかどうかを、調べて決められる主張のことです。`]);

  add(2, 1, ['One worry, five questions', `Schools are easier to tell apart by the question they ask. Take Mei, who cannot sleep before exams.
> Structuralism: what sensations is the worry made of?
> Functionalism: what is the worry good for?
> Psychoanalysis: what wish or conflict is hidden?
> Behaviorism: what happened before and after?
> Cognitive psychology: what does she notice, and how does she read it?`],
    ['同じ悩みに、5つの聞き方', `学派は、名前より「何を聞くか」で見分けると楽です。試験の前に眠れないメイの場合で比べます。
> 構成主義：その不安は、どんな感覚でできている？
> 機能主義：その不安は、何の役に立っている？
> 精神分析：気づいていない願いや葛藤は？
> 行動主義：その前とあとに、何が起きた？
> 認知心理学：何に気づき、それをどう受け取った？`]);

  const dots = (x0, f) => { let s = ''; for (let i = 0; i < 14; i++) { const a = 6 + i * 5.6, n = [5, -8, 9, -4, 7, -9, 3, 8, -6, -3, 9, -7, 4, -5][i]; s += `<circle cx="${x0 + a}" cy="${70 + f(i, n)}" r="2.8" fill="${B}"/>`; } return `<path d="M${x0} 22V112H${x0 + 90}" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/>` + s; };
  add(3, 1, ['Is a minus sign weak?', `No. The sign tells the direction, and the distance from 0 tells the strength.
> Left: when one goes up, the other goes up (+)
> Middle: when one goes up, the other goes down (−). The dots sit close to a line, so the link is strong
> Right: no line to be seen (near 0)
To compare strength, drop the sign. 0.9 is farther from 0 than 0.6, so −0.9 is stronger than +0.6.`],
    ['マイナスは「弱い」という意味？', `違います。符号は向きを、0からの遠さは強さを表します。
> 左：片方がふえると、もう片方もふえる（＋）
> 中：片方がふえると、もう片方はへる（−）。点が線の近くに集まるので、つながりは強い
> 右：線が見えない（0に近い）
強さを比べる時は、符号を外します。0.9は0.6より0から遠いので、−0.9は+0.6より強いつながりです。`],
    j => svg(132, j ? '3つの散らばり図' : 'Three scatter plots', dots(8, (i, n) => 32 - i * 4.9 + n * 1.5) + dots(116, (i, n) => -36 + i * 5.4 + n * .45) + dots(224, (i, n) => n * 3.6) + tx(53, 128, j ? '＋（中くらい）' : '+ (medium)') + tx(161, 128, j ? '−（強い）' : '− (strong)') + tx(269, 128, j ? '0に近い' : 'near 0')));

  const coin = [1, 5, 10, 10, 5, 1];
  add(4, 1, ['A coin makes the p-value clear', `You suspect a coin lands on heads too often. You toss it 5 times: all heads.
> 1. Suppose nothing is special about the coin
> 2. Then 5 heads in 5 tosses happens once in 32 tries, about 3%
> 3. That is rare. So you start to doubt “nothing is special”
This 3% is the p-value: how rare such data, or more extreme data, would be if there were no effect. Many studies draw a line at 5% and call results below it “significant.”
- Below 5%: rare if there were no effect. A reason to doubt “no effect,” but not proof
- Above 5%: not so rare. We cannot tell yet. It does not prove “no effect”
? 4 heads in 5 tosses. Four or more heads happens about 19% of the time with a fair coin. Can we say the coin is fair? ｜ No. We only lack enough evidence to doubt it. Toss it more times.
! The 5% line is an agreement among people. 4.9% and 5.1% are almost the same evidence.`],
    ['p値は、コインで考えると分かる', `「このコインは、表が出やすいのでは？」と疑い、5回投げたら全部表でした。
> 1. まず「ふつうのコインだ」と仮に決める
> 2. それなら、5回とも表になるのは32回に1回、約3%
> 3. めったにない。そこで「ふつうのコインだ」のほうを疑う
この約3%がp値です。「効果がない」と仮に決めた時、これほどの、またはもっと極端な結果が、どれくらい珍しいかを表します。多くの研究は5%に線を引き、それより小さいと「有意」と呼びます。
- 5%より小さい：効果がないなら、珍しい結果。「効果がない」を疑う理由になる。ただし、証明ではない
- 5%より大きい：それほど珍しくない。まだ分からない。「効果がない」と証明されたのでもない
? 5回のうち4回が表だった。ふつうのコインでも、4回以上表になることは約19%ある。「ふつうのコインだ」と言い切れる？ ｜ 言い切れない。疑うだけの証拠が、まだ足りないだけ。もっと多く投げて調べる。
! 5%の線は、人が決めた約束です。4.9%と5.1%は、証拠としてはほとんど同じ強さです。`],
    j => svg(150, j ? 'ふつうのコインを5回投げた時の、表の回数の出やすさ' : 'Chance of each number of heads in 5 fair tosses', coin.map((n, i) => `<rect x="${20 + i * 48}" y="${112 - n * 8}" width="38" height="${n * 8}" rx="3" fill="${i === 5 ? L : B}" opacity="${i === 5 ? 1 : .55}"/>` + tx(39 + i * 48, 108 - n * 8, ['3%', '16%', '31%', '31%', '16%', '3%'][i], 'text-anchor="middle"' + (i === 5 ? ' font-weight="700"' : '')) + tx(39 + i * 48, 128, i)).join('') + tx(160, 146, j ? '5回のうち、表が出た回数（ふつうのコイン）' : 'Heads in 5 tosses of a fair coin')));

  add(5, 1, ['Same keyhole, two kinds of key', `Think of the place where a transmitter fits as a keyhole.
> Transmitter: the real key. It fits and opens the door
> Agonist: a spare key. It also opens the door, or helps the real key
> Antagonist: a broken key. It fills the hole, so the real key cannot get in
Blocking is not the same as “calming.” If the message was “stop,” blocking it can make the cells more active.
? A drug fills the place for a “stop” message and does nothing else. Will the next cell be more active or less? ｜ More. The brake no longer reaches it.`],
    ['同じかぎ穴に、2種類のかぎ', `伝達物質がはまる場所を、かぎ穴だと考えます。
> 伝達物質：本物のかぎ。はまって、ドアが開く
> 作動薬：合いかぎ。同じようにドアを開ける。本物のかぎを手伝うものもある
> 拮抗薬：折れたかぎ。穴をふさぐので、本物のかぎが入らない
「じゃまする」は「おとなしくさせる」と同じではありません。じゃまされた伝言が「止まれ」なら、次の細胞はかえって活発になります。
? 「止まれ」の伝言がはまる場所を、ふさぐだけの薬がある。次の細胞は活発になる？ 静かになる？ ｜ 活発になる。ブレーキが届かなくなるから。`]);

  add(6, 0, ['Which one speeds the heart?', `Do not learn the two nerves as lists. Ask, “Do I need to run now, or can I rest?”
> Sympathetic (run now): heart fast, breathing fast, mouth dry, digestion slow
> Parasympathetic (rest now): heart slow, digestion active, hungry again
They are like an accelerator and a brake. Both are always working a little, and the balance shifts.
! “Sympathetic” here has nothing to do with sympathy or kindness.`],
    ['どちらが、心臓を速くする？', `2つの神経は、表で覚えるより「今は走る時？ 休む時？」と考えると分かります。
> 交感神経（走る時）：心臓も呼吸も速い。口がかわく。消化は後回し
> 副交感神経（休む時）：心臓はゆっくり。消化が進み、おなかがすく
アクセルとブレーキに似ています。どちらかだけが働くのではなく、いつも両方が少しずつ働いていて、つり合いが変わります。
! 「副」は「おまけ」という意味ではありません。休んで体を直す、大事な働きです。`]);

  add(7, 2, ['Four outcomes, two questions', `Ask two things in order: “Was it really there?” and “Did the person say yes?”
> A stricter line (say yes only when sure): fewer false alarms, more misses
> A looser line (say yes easily): more hits, more false alarms
If hits go up and false alarms do not, the eye itself (sensitivity) has improved.
? A smoke alarm now rings at toast. Did it become better at finding fire? ｜ We cannot say so. It rings more easily, so the line moved.`],
    ['4つの結果は、2つの質問で分かる', `「本当にあった？」「あると言った？」の順に聞きます。
> 線をきびしくする（確かな時だけ「あり」）：空振りはへるが、見のがしがふえる
> 線をゆるくする（すぐ「あり」と言う）：当たりはふえるが、空振りもふえる
当たりがふえて、空振りがふえないなら、見分ける力（感度）が上がったと考えられます。
? 火災報知器が、トーストの煙でも鳴るようになった。火事を見つける力が上がった？ ｜ そうとは言えない。鳴りやすくなっただけで、線が動いた。`],
    j => svg(128, j ? '信号検出の4つの結果' : 'Four outcomes of signal detection', tx(155, 16, j ? '「あり」と言った' : 'said yes') + tx(262, 16, j ? '「なし」と言った' : 'said no') + tx(48, 52, j ? '本当にある' : 'really there') + tx(48, 100, j ? '本当はない' : 'not there') + box(104, 26, 102, 44, 'var(--sea-soft)') + box(211, 26, 102, 44) + box(104, 76, 102, 44) + box(211, 76, 102, 44, 'var(--sea-soft)') + tx(155, 52, j ? '当たり ○' : 'hit ○') + tx(262, 52, j ? '見のがし ×' : 'miss ×') + tx(155, 102, j ? '空振り ×' : 'false alarm ×') + tx(262, 102, j ? '正しい否定 ○' : 'correct no ○')));

  const c = (x, y, f) => `<circle cx="${x}" cy="${y}" r="5" fill="${f ? B : 'none'}" stroke="${B}" stroke-width="1.5"/>`, R4 = [0, 1, 2, 3];
  add(8, 0, ['See the rules with your own eyes', `Look at the figure before you read on.
> Left: pairs of columns, because the near ones group (proximity)
> Middle: rows, because the same color groups (similarity)
> Right: a circle, though the line has gaps (closure)
In the first two, all the dots are the same size and shape. Only the spacing or the color changed, and the groups changed with it.
? A form has labels exactly halfway between two boxes, and people fill in the wrong one. What should change? ｜ Move each label closer to its own box. Proximity then does the work.`],
    ['まとまりの決まりを、自分の目で見る', `先に図を見てください。
> 左：2列ずつの組に見える。近いものがまとまる（近接）
> 中：横の並びに見える。同じ色がまとまる（類同）
> 右：線が切れているのに、丸に見える。すき間がうまる（閉合）
左と中は、点の大きさも形も同じです。間かくや色を変えただけで、まとまり方が変わりました。
? 申込書で、項目の名前が2つの記入らんのちょうど真ん中にあり、書きまちがいが多い。どう直す？ ｜ 名前を、自分のらんに近づける。「近接」が助けてくれる。`],
    j => svg(118, j ? '近接・類同・閉合の例' : 'Examples of proximity, similarity and closure', R4.map(y => [0, 14, 48, 62].map(x => c(18 + x, 18 + y * 22, 1)).join('')).join('') + R4.map(y => R4.map(x => c(128 + x * 21, 18 + y * 22, y % 2)).join('')).join('') + `<circle cx="268" cy="51" r="33" fill="none" stroke="${B}" stroke-width="4" stroke-dasharray="36 15.8"/>` + tx(49, 113, j ? '近接' : 'proximity') + tx(160, 113, j ? '類同' : 'similarity') + tx(268, 113, j ? '閉合' : 'closure')));

  add(9, 1, ['Two questions sort all four', `“Positive” and “negative” do not mean good and bad. They mean adding and taking away.
> Question 1: did the behavior increase? Yes → reinforcement. No, it decreased → punishment
> Question 2: was something added or taken away? Added → positive. Taken away → negative
? You break a rule and your phone is taken away for a day. You break it less. Which is it? ｜ Negative punishment. Something was taken away, and the behavior decreased.
! “Negative” feels bad, so negative reinforcement is often taken for punishment. Look first at whether the behavior increased.`],
    ['2つの質問で、4つに分けられる', `「正・負」は、よい・悪いではありません。足す・取りさる、という意味です。
> 質問1：行動はふえた？ → ふえたら「強化」、へったら「罰」
> 質問2：足した？ 取りさった？ → 足したら「正」、取りさったら「負」
? 約束を破ると、1日スマホを取り上げられる。破ることがへった。どれ？ ｜ 負の罰。取りさって、行動がへった。
! 「負」という字の感じから、負の強化を罰だと思いがちです。まず「行動はふえた？」から見ます。`],
    j => svg(136, j ? '正と負、強化と罰の表' : 'Table of reinforcement and punishment', tx(140, 16, j ? '足す（正）' : 'add (+)') + tx(255, 16, j ? '取りさる（負）' : 'take away (−)') + tx(42, 48, j ? 'ふえる' : 'increases') + tx(42, 64, j ? '（強化）' : '(reinforce)') + tx(42, 102, j ? 'へる' : 'decreases') + tx(42, 118, j ? '（罰）' : '(punish)') + box(86, 26, 108, 48, 'var(--sea-soft)') + box(200, 26, 112, 48, 'var(--sea-soft)') + box(86, 80, 108, 48) + box(200, 80, 112, 48) + tx(140, 47, j ? 'ほめられて' : 'praised,') + tx(140, 64, j ? '掃除がふえる' : 'cleans more') + tx(256, 47, j ? '音が止まるので' : 'alarm stops,') + tx(256, 64, j ? '押すのがふえる' : 'presses more') + tx(140, 101, j ? 'しかられて' : 'scolded,') + tx(140, 118, j ? 'さわぐのがへる' : 'shouts less') + tx(256, 101, j ? 'スマホがなくなり' : 'phone taken,') + tx(256, 118, j ? '破るのがへる' : 'breaks rule less')));

  add(10, 2, ['Which one is in the way?', `Interference has two directions. Ask, “Which memory am I trying to recall?”
> Proactive: the old gets in the way of the new. You changed your PIN but type the old one
> Retroactive: the new gets in the way of the old. After learning the new PIN, you cannot recall the old one
The figure shows the shape of forgetting: fast at first, then slow. So a short review soon after learning, then again a few days later, pays off.
? After studying Spanish, you mix Spanish words into the French you learned years ago. Which direction? ｜ Retroactive. The newer learning disturbs the older.
! “It faded” and “interference” are different. Fading is about time passing; interference is about similar memories.`],
    ['じゃまをしているのは、前？ あと？', `干渉には2つの向きがあります。「思い出したいのは、どちら？」と聞くと分かります。
> 順向干渉：前に覚えたことが、新しいことのじゃまをする。暗証番号を変えたのに、前の番号を打つ
> 逆向干渉：あとで覚えたことが、前のことのじゃまをする。新しい番号に慣れて、前の番号が出てこない
図は、忘れ方の形です。初めは速く、あとはゆっくり忘れます。だから、覚えたすぐあとと数日後に、短く思い出すのが役に立ちます。
? スペイン語を勉強したら、何年も前に習ったフランス語に、スペイン語がまざる。どちらの向き？ ｜ 逆向干渉。あとの学習が、前の学習のじゃまをしている。
! 「薄れる」と「干渉」は別です。薄れるのは時間がたつから、干渉は似た記憶があるからです。`],
    j => svg(138, j ? '忘れ方の形。初めは速く、あとはゆっくり' : 'Shape of forgetting: fast, then slow', `<path d="M40 14V108H308" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/><path d="M40 20C58 72 92 84 150 90S260 95 304 96" fill="none" stroke="${B}" stroke-width="3"/>` + tx(78, 40, j ? '初めは速く忘れる' : 'fast at first', 'text-anchor="start"') + tx(190, 82, j ? 'あとはゆっくり' : 'then slow', 'text-anchor="start"') + tx(174, 128, j ? '覚えてからの時間 →' : 'time since learning →') + `<text transform="translate(26 64) rotate(-90)" text-anchor="middle">${j ? '残る量' : 'kept'}</text>`));

  add(11, 1, ['One sentence through five layers', `Someone at the table says, “Can you reach the salt?”
> Phonemes: the sounds s, o, l, t
> Morphemes: small pieces with meaning, such as “salt”
> Syntax: the words are in the order of a question
> Semantics: it asks whether your hand can reach
> Pragmatics: in fact, it asks you to pass the salt
Semantics and pragmatics are the easiest to mix up. Semantics is what the words say. Pragmatics is what the speaker wants here.
? “It’s hot in here, isn’t it?” What might it mean in pragmatics? ｜ Perhaps “Please open the window.” In semantics it is only about temperature.`],
    ['1つの文を、5つの層で見る', `食事の時、となりの人が「塩、取れる？」と言いました。
> 音素：s・i・o のような、1つ1つの音
> 形態素：「塩」のように、意味を持つ小さな部品
> 統語：質問の形に、言葉が並んでいる
> 意味：手が届くかどうかを聞いている
> 語用：本当は「塩を取って」とたのんでいる
取りちがえやすいのは、意味と語用です。意味は「言葉が表すこと」、語用は「その場で、話し手がしてほしいこと」です。
? 「この部屋、暑いね」。語用で考えると？ ｜ 「窓を開けて」というお願いかもしれない。意味だけなら、部屋の温度の話。`]);

  add(12, 1, ['Draw circles when “if” confuses you', `“If it rains, the road is wet” puts the rain circle inside the wet circle.
> In the rain circle → always in the wet circle. Correct
> In the wet circle → perhaps not in the rain circle. Someone may have sprinkled water
> Outside the wet circle → never in the rain circle. “The road is dry, so it did not rain” is correct
? “If it is a cat, it is an animal. This is not a cat. So it is not an animal.” Correct? ｜ No. Dogs are also in the animal circle.`],
    ['「なら」で迷ったら、丸をかく', `「雨なら、道がぬれる」は、「雨」の丸が「ぬれている」の丸の中に入る、という意味です。
> 雨の丸の中 → 必ず、ぬれている丸の中。正しい
> ぬれている丸の中 → 雨の丸の外かもしれない。水をまいた場合もある
> ぬれている丸の外 → 雨の丸の中には入れない。「道がかわいている。だから雨は降っていない」は正しい
? 「ネコなら動物だ。これはネコではない。だから動物ではない」。正しい？ ｜ 正しくない。犬も、動物の丸の中にいる。`],
    j => svg(130, j ? '「雨」の丸が「ぬれている」の丸の中にある図' : 'The rain circle inside the wet circle', `<ellipse cx="160" cy="65" rx="142" ry="58" fill="var(--sea-soft)" stroke="${B}" stroke-width="2"/><ellipse cx="106" cy="72" rx="58" ry="34" fill="var(--card)" stroke="${B}" stroke-width="2"/>` + tx(106, 77, j ? '雨が降った' : 'it rained') + tx(188, 28, j ? '道がぬれている' : 'the road is wet') + tx(236, 76, j ? '水をまいた など' : 'sprinkler, etc.')));

  add(13, 2, ['Will this reward harm interest?', `Check three things. Interest is most at risk when all three are yes.
> 1. Did the person already enjoy it?
> 2. Is the reward a thing, such as money or a prize?
> 3. Was it promised beforehand: “If you do it, you get it”?
> “Read a book and get money” to a child who loves books → three yes. Risky
> A surprise “Thank you, let’s have cake” afterwards → not promised. Less risky
> Pay for sorting boring papers → not enjoyed to begin with. Less risky
! It is not that rewards are bad. When the reason changes from “I like it” to “I get paid,” the reason leaves with the pay.`],
    ['そのごほうびは、興味をへらす？', `3つを確かめます。3つともそろうと、興味が弱まりやすくなります。
> 1. もともと好きでしていた？
> 2. お金や品物のような、形のあるもの？
> 3. 「したら、あげる」と前もって約束した？
> 本が好きな子に「1冊読んだら、お金をあげる」→ 3つともそろう。気をつけたい
> 終わったあとに、思いがけず「ありがとう。ケーキを食べよう」→ 約束していない。弱まりにくい
> 退屈な書類の整理に、お金を払う → もともと好きではない。弱まりにくい
! ごほうびが悪いのではありません。理由が「好きだから」から「もらえるから」に変わると、もらえなくなった時に、理由も一緒になくなるのです。`]);

  add(14, 1, ['Meet a bear in three theories', `The theories differ in one thing: the order.
> James–Lange: bear → heart pounds → “My heart is pounding, so I am afraid”
> Cannon–Bard: bear → heart pounds and fear, at the same time
> Schachter–Singer: bear → heart pounds → “There is a bear, so this is fear”
James–Lange and Schachter–Singer both start with the body. The difference is whether you look at the situation to name the feeling.
? “I noticed that I was crying, and then I knew I was sad.” Which theory? ｜ James–Lange. The body came first, and noticing it became the feeling.
! No theory has won completely. Each explains some part.`],
    ['クマに会った時を、3つの説で', `3つの説の違いは、順番です。
> ジェームズ＝ランゲ説：クマ → どきどき → 「どきどきしている。だから、こわい」
> キャノン＝バード説：クマ → どきどきと、こわさが同時
> シャクター＝シンガー説：クマ → どきどき → 「クマがいる。だから、これはこわさだ」
初めと終わりの説は、どちらも体が先です。違いは、名前をつける時に状況を見るかどうかです。
? 「泣いている自分に気づいて、悲しいのだと分かった」。どの説？ ｜ ジェームズ＝ランゲ説。体が先で、それに気づくことが感情になる。
! どれか1つが、完全に勝ったわけではありません。それぞれが、感情の一部をよく説明します。`]);

  const map = {}; Object.keys(en).forEach(n => { map[ID + 'u' + n] = { hlp: en[n], hlpj: ja[n] }; });
  TW_EDF(ID, ED, map);
})();
