/* LAS 210 天文学 2027年2月版（2026-12-16、自由七科の質をさらに上げる企画。ひびき「昔から考えた本質のことであって、それは別に現代でも今でも現在でも使えるものだと思う。
   この現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」。企画書 https://claude.ai/artifact/81e99qis1xwu1cStHQLqmd ）。
   1月版から変えたもの（学習目標・本文・問いと答え・80の合格線は同じ）：
   ・今につなぐ（now / nowj）を14講すべてに。うち5講でほかの自由七科（幾何学・数論・論理学・音と数・修辞学）へ
   ・選択肢の書きかえ（TW_EDB）：正解がいちばん長い問いが74%あった。いちばん短いちがう答えを、正解より長くもっともらしいものに（約3分の2）
   ・期末だけの初見の問いを2つ（幾何学・数論を使う）
   ・課題の原典を足す（ローウェル『火星とその運河』（1906）の「証拠」「結論」の章）。かわりに人物紹介3つ（ブラッドリー・ベッセル・ティコ）を外す
   ・科目のレポート（第14講、見本3段階）
   リンクは 2026-12-16 に curl で開くのを確かめた（ADS の1970年の PDF は遅いが開く）。 */
(() => {
  const ID = 'las210', ED = '2027-02', U = n => ID + 'u' + n;
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 0: 'The Earth’s orbit, which brings it about 5 million km closer to the Sun each summer', 2: 'Summer days are longer, which shows the Sun is closer to us for more hours each day', 3: 'It slowly turns to face the Sun in summer and away from it in winter' }, x: { 0: 'Strong seasons anyway, because the planet still moves nearer to and farther from the Sun each year', 1: 'The blog is nearly right: in December the Southern Hemisphere is several million kilometers closer to the Sun than the northern one' } },
    [U(2)]: { q: { 0: 'The Moon turning on its axis so that its bright side faces us only part of the month', 1: 'The Earth’s shadow is too narrow to reach the Moon except near the equinoxes', 2: 'The Earth’s spin throws the water outward twice a day, like water in a turning bucket', 4: 'A thin crescent in 7 days and a new moon in about 15 days, as the lit part shrinks' }, x: { 0: 'None: a crescent is the Earth’s shadow, which is why the dark part of a crescent is still faintly visible' } },
    [U(3)]: { q: { 0: 'They measured the stars shifting each year but blamed the shift on the bending of light in the air', 1: 'The distance to the Sun, using the transit of Venus across its disk', 2: 'Ancient thinkers were careless observers whose conclusions should not be trusted on any question' }, x: { 0: 'The medicine certainly does nothing, because a fair test of 20 people would show any real effect', 1: 'Your friend is right: astronomers watched the stars carefully for centuries, and the shift has never appeared in any telescope' } },
    [U(4)]: { q: { 0: 'Tycho told him that circles were against the Church’s teaching, so he looked for another shape', 1: 'Planets move in perfect circles around the Sun, but each circle is slightly off-center', 2: 'More accurate measurements of Mars, made with the first reflecting telescope that he built' }, x: { 1: 'Because 8 arcminutes was the most a model could be off, and Kepler wanted to set a new record for accuracy in his age' } },
    [U(5)]: { q: { 2: 'Young galaxies are closer to us, so their light reaches us before the light of old galaxies' }, x: { 1: 'Nothing: radio waves travel faster than light in empty space, so the delay is too small to notice', 2: 'It is young and dusty today, because light from a galaxy shows it exactly as it is right now' } },
    [U(6)]: { q: { 0: 'They weighed the Sun using the planets’ orbits and matched its density to known metals', 1: 'Stars are made of the same mix of elements as the Earth’s crust, mostly oxygen and silicon' }, x: { 0: 'The star is made only of that element, since no other element could produce lines there', 1: 'The website is right: light from a star only shows its temperature and brightness, never which elements it contains, so landing is the only way' } },
    [U(7)]: { q: { 0: 'It meant the Sun was far older than the Earth, so the planets must have formed much later', 1: 'By splitting heavy atoms such as uranium in its core, as nuclear power plants do on Earth', 2: 'About 4.6 million years old, with about 10 million years left before it begins to fade' }, x: { 1: 'True: the Sun makes new hydrogen as fast as it burns it, so its fuel will last as long as the universe exists, and a small copy could do the same' } },
    [U(8)]: { q: { 0: 'A bright comet that passed close to the Earth and was later named Halley’s Comet', 1: 'Chinese records drew its exact shape, and astronomers matched the drawing to photographs', 2: 'Court astronomers could predict supernovae, so their calendars should be studied for the next one' }, x: { 0: 'Assume it was a comet, since a guest star that stayed six months must have been moving through the sky' } },
    [U(9)]: { q: { 0: 'That the Andromeda nebula is a separate galaxy, using stars that pulse with the same rhythm', 2: 'The universe has an edge, like the skin of a balloon, and galaxies are rushing out toward it' }, x: { 1: 'The blogger is right: the Milky Way is the one galaxy from which every other galaxy is seen to be moving away' } },
    [U(10)]: { q: { 1: 'Radio noise from satellites and microwave ovens on Earth, spread through the atmosphere by the wind', 2: 'It proved that the universe has no beginning and has always looked the same as it does today' }, x: { 0: 'Announce the signal as a discovery quickly, before another team finds it and receives the credit', 1: 'Treat it as a new discovery at once and tell the press, because a signal that is the same in every direction, day and night, cannot come from anything on Earth' } },
    [U(11)]: { q: { 0: 'The galaxies contain far fewer stars than expected, so most of their light comes from gas', 4: 'Gravity is stronger near the edge of a galaxy than near its center, pulling the outer stars along' }, x: { 1: 'The galaxy’s center holds almost all of its mass, so all its stars move at the same speed' } },
    [U(12)]: { q: { 0: 'They photographed the planet directly by blocking the star’s glare with a small disk' }, x: { 0: 'Giant planets close to their stars are the most common kind in the universe, so surveys simply found what is there', 1: 'Correct: a 300-day orbit around a Sun-like star puts the planet in the same zone as Earth, so it is a twin' } },
    [U(13)]: { q: { 0: 'A rule that any civilization must destroy itself within 100 years of inventing radio telescopes' }, x: { 0: 'They are right: 60 years of listening covered nearly every star near the Sun, so silence is strong evidence that no one is there', 1: 'Correct: only living things can make a gas like that, so one clear reading is enough to confirm life there' } },
    [U(14)]: { q: { 2: 'It disappears on its own every winter, when long nights and cold air make the sky darker and clearer' }, x: { 1: 'Keep the lights as they are but move them higher, so their light spreads over a wider area' } },
  }, {
    [U(1)]: { q: { 0: '地球の軌道。夏には地球が太陽に約500万km近づくから', 2: '夏は昼が長い。太陽が1日のうち長い時間、近くにいるということだから', 3: '夏には太陽の方を向き、冬には太陽から遠ざかる向きに、ゆっくり回る' }, x: { 0: 'それでもはっきりした季節がある。惑星は毎年、太陽に近づいたり遠ざかったりするから', 1: 'ブログはほぼ正しい。12月には南半球のほうが北半球より、太陽に数百万km近いから' } },
    [U(2)]: { q: { 0: '月が自分の軸で回り、明るい側が月の一部の期間だけこちらを向くこと', 1: '地球の影がせまく、春分と秋分のころにしか月までとどかないから', 2: '地球の自転が、回るバケツの水のように、1日2回水を外へ投げ出すから' }, x: { 0: 'どこもまちがっていない。三日月は地球の影で、だから三日月の暗い部分もうっすら見える' } },
    [U(3)]: { q: { 0: '毎年星がずれるのを測ったが、そのずれを空気が光を曲げるせいだと考えたから', 1: '金星が太陽の前を通るのを使った、太陽までの距離', 2: '昔の思想家は不注意な観察者で、どの問いについても結論を信じてはいけない' }, x: { 0: '薬はまちがいなく何もしない。公平な20人の試験なら、本当の効果はかならず見えるから', 1: '友だちが正しい。天文学者が何世紀もていねいに星を見てきたが、どの望遠鏡にもずれは一度も出ていない' } },
    [U(4)]: { q: { 0: '円は教会の教えに反するとティコに言われ、ほかの形をさがしたから', 1: '惑星は太陽のまわりを完全な円で回るが、どの円も中心が少しずれている', 2: '自分で作った最初の反射望遠鏡による、火星のより正確な測定' }, x: { 1: '8分角は模型がずれてよい最大の量で、ケプラーはその時代の正確さの新記録を作りたかったから' } },
    [U(5)]: { q: { 2: '若い銀河はわたしたちに近いので、その光は古い銀河の光より先にとどくから' }, x: { 1: '何もおかしくない。電波は何もない宇宙では光より速く進むので、おくれは気づかないほど小さい', 2: 'いまも若くて、ちりが多い。銀河からの光は、いまのそのままの姿を見せるから' } },
    [U(6)]: { q: { 0: '惑星の軌道から太陽の重さを出し、その密度を知られている金属にあてはめた', 1: '星は地球の地殻と同じまぜ方の元素でできている。おもに酸素とケイ素' }, x: { 0: '星はその元素だけでできている。ほかのどの元素もそこに線を作れないから', 1: 'サイトが正しい。星の光からわかるのは温度と明るさだけで、どの元素でできているかはわからないので、降りるしかない' } },
    [U(7)]: { q: { 0: '太陽が地球よりずっと古くなり、惑星はずっとあとでできたことになったから', 1: 'ウランのような重い原子を中心で分裂させて。地球の原子力発電所と同じように', 2: '約460万歳で、暗くなりはじめるまであと約1000万年' }, x: { 1: '正しい。太陽は燃やすのと同じ速さで新しい水素を作るので、燃料は宇宙があるかぎり続き、小さな写しも同じことができる' } },
    [U(8)]: { q: { 0: '地球の近くを通った明るいほうき星で、のちにハレーすい星と名づけられたもの', 1: '中国の記録がその形を正確に描いていて、天文学者がその絵を写真と合わせたから', 2: '宮廷の天文官は超新星を予言できたので、次の超新星を知るにはその暦を調べるべきだ' }, x: { 0: 'ほうき星だと決める。6か月も見えていた客星は、空の中を動いていたにちがいないから' } },
    [U(9)]: { q: { 0: '同じリズムでまたたく星を使って、アンドロメダ星雲が別の銀河だと示した', 2: '宇宙には風船の皮のようなはしがあり、銀河はそこへ向かって飛び出している' }, x: { 1: 'ブロガーが正しい。天の川銀河は、ほかのすべての銀河が遠ざかって見える、ただ1つの銀河だから' } },
    [U(10)]: { q: { 1: '人工衛星や地球の電子レンジから出た電波の雑音が、風で大気中に広がったもの', 2: '宇宙にはじまりがなく、いつもいまと同じすがただったことを証明したから' }, x: { 0: 'ほかのチームに先をこされて手がらをとられないうちに、すぐに発見として発表する', 1: 'すぐに新発見として報道に伝える。どの向きでも昼も夜も同じ信号は、地球のものから来るはずがないから' } },
    [U(11)]: { q: { 0: '銀河の星は思ったよりずっと少なく、光のほとんどはガスから来ていることを示した', 4: '銀河のはしの近くでは中心より重力が強く、外側の星を引っぱって速くしている' }, x: { 1: '銀河の中心に質量のほとんどがあるので、すべての星が同じ速さで回る' } },
    [U(12)]: { q: { 0: '小さな円盤で星のまぶしさをかくし、惑星を直接写真にとった' }, x: { 0: '宇宙では星の近くを回る巨大惑星がいちばん多い種類なので、調査はそこにあるものを見つけただけ', 1: '正しい。太陽に似た星のまわりの300日の軌道は地球と同じ領域なので、ふたごと言ってよい' } },
    [U(13)]: { q: { 0: '電波望遠鏡を発明した文明は、どれも100年以内に自分をほろぼすという決まり' }, x: { 0: '正しい。60年聞き続けて太陽の近くのほとんどの星を調べたので、静かなのはだれもいない強い証拠', 1: '正しい。そういう気体は生き物にしか作れないので、1回のはっきりした測定で生命が確かめられる' } },
    [U(14)]: { q: { 2: '毎年冬になると、長い夜と冷たい空気で空が暗くすみわたり、自然に消えるから' }, x: { 1: 'あかりは今のままにして、もっと高い所につけ、光が広い範囲にとどくようにする' } },
  });

  // 2回め：1回めで正解より短いままだった日本語の選択肢を、3つまとめて入れかえる
  TW_EDB(ID, ED, {}, {
    [U(2)]: { q: { 0: ['地球の影が、月が回るにつれて毎晩ちがう部分をおおい、欠けて見える部分が変わっていくこと', '雲が月の前を通ること', '月が自分の軸で回り、明るい側がひと月のうち一部の期間だけこちらを向くこと'] } },
    [U(4)]: { q: { 0: ['ティコが円はまちがいだと言ったから', '円は教会の教えに反するとティコに言われ、円をやめてほかの形をさがすしかなかったから', '望遠鏡で火星を見たら、だ円の形に動いているのがはっきり見えたから'], 2: ['自分で作った最初の反射望遠鏡で何年も測りつづけた、火星の位置のより正確なデータ', '新しい惑星の発見', '軌道が円だという証明'] }, x: { 1: ['8分角は空全体より大きいから', 'ケプラーはティコがきらいだったから', '8分角は模型がずれてよい最大の量とされていて、ケプラーはその時代の正確さの新しい記録をどうしても作りたかったから'] } },
    [U(5)]: { x: { 2: ['いまも若くて、ちりが多い。銀河からとどく光は、その銀河のいまのそのままの姿を見せるから', 'その光は近くの星からのはず', '銀河は変わらない'] } },
    [U(6)]: { x: { 1: ['サイトが正しい。星の光からわかるのは温度と明るさだけで、どの元素でできているかまではわからないので、探査機が降りて岩をとって調べるしかない', '星は火星と同じ岩でできている', '望遠鏡で星のちりを集められる'] } },
    [U(10)]: { x: { 1: ['すぐに新しい物理を発表する', 'こわれたデータとして捨てる', 'すぐに新発見として報道に伝える。どの向きでも、昼も夜も、1年中変わらない信号は、地球の上にあるものから来るはずがないから'] } },
    [U(13)]: { x: { 0: ['正しい。60年聞き続けて太陽の近くのほとんどすべての星を調べたので、何も聞こえないのは、だれもいないという強い証拠', '宇宙人はわざとかくれているにちがいない', 'さがすのをやめるべき'] } },
    [U(14)]: { q: { 2: ['毎年冬に自然に消えるから', '望遠鏡にしか影響しないから', '空の明るさは雲と空気のよごれで決まり、あかりを変えても変わらないので、待てば天気が直してくれるから'] } },
  });

  const F = window.LA_FMT || {};
  const hw = (n, drop, add) => {
    const f = F[U(n)] || {}, ch = (h, k) => h ? Object.assign({}, h, { rd: (h.rd || []).filter(r => !drop.includes(r[1])).concat(add.map(a => a[k])) }) : h;
    return { hw: ch(f.hw, 0), hwj: ch(f.hwj, 1) };
  };
  const MT = 'https://mathshistory.st-andrews.ac.uk/Biographies/';
  const map = {
    [U(1)]: { now: ['Weather apps list sunrise and sunset: in Seoul the longest day has about 14 hours 45 minutes of daylight and the shortest about 9 hours 35 minutes. The heating bill follows the same curve.', 'The tilt that ancient astronomers tracked with sundials still sets our seasons. Geometry (LAS 190) gives the angle: the noon Sun stands about 47 degrees higher in June than in December.'],
      nowj: ['天気アプリには日の出と日の入りが出る。ソウルでは昼がいちばん長い日で約14時間45分、いちばん短い日で約9時間35分。暖房代も同じ曲線をたどる。', '昔の天文学者が日時計で追ったかたむきが、いまも季節を決めている。幾何学（LAS 190）で角度を出すと、正午の太陽は12月より6月のほうが約47度高い。'] },
    [U(2)]: { now: ['Tide apps for fishing, the full moon of Chuseok, and the mud flats of Korea’s west coast that open twice a day all follow the Moon.', 'Newton explained the two daily tides with the Moon’s gravity. Number Theory (LAS 180) shows the calendar puzzle: 12 lunar months of 29.5 days fall about 11 days short of a year.'],
      nowj: ['釣りの潮見アプリ、秋夕（チュソク）の満月、1日2回あらわれる韓国の西海岸の干潟。どれも月にしたがっている。', 'ニュートンは1日2回の潮を月の重力で説明した。数論（LAS 180）では暦のパズルを見る。29.5日の月を12回重ねると、1年に約11日足りない。'] },
    [U(3)]: { now: ['Hold up a finger and close one eye, then the other: the finger jumps. Phones and self-driving cars judge distance the same way with two cameras.', 'Bessel measured the tiny jump of 61 Cygni in 1838. As Logic (LAS 160) puts it, not seeing an effect does not prove there is none; the ancients’ tools were just too weak.'],
      nowj: ['指を立てて、片目ずつ閉じてみる。指がとぶ。スマホや自動運転の車も、2つのカメラで同じように距離をはかる。', 'ベッセルは1838年に、はくちょう座61番星の小さなとびを測った。論理学（LAS 160）のことばで言えば、効果が見えないことは、効果がないことの証明ではない。昔の道具が弱すぎただけ。'] },
    [U(4)]: { now: ['Navigation satellites, weather satellites and space probes all follow Kepler’s ellipses, and mission planners compute them every day.', 'Kepler refused to ignore an 8-arcminute gap in Tycho’s data. Taking a small, stubborn error seriously is still how engineers find what is wrong with a model.'],
      nowj: ['位置を知らせる衛星も、気象衛星も、探査機も、ケプラーのだ円を描き、運用する人は毎日その軌道を計算している。', 'ケプラーはティコのデータとの8分角のずれを無視しなかった。小さくてしつこい誤差を本気で受けとめることは、いまも技術者が模型のまちがいを見つけるやり方だ。'] },
    [U(5)]: { now: ['A video call to a friend abroad has a small delay, and a command to a Mars rover takes minutes to arrive. Light and radio are fast, but not instant.', 'Rømer timed the moons of Jupiter in 1676 and found that light takes time. Every photo of a star or galaxy is an old letter that shows the past.'],
      nowj: ['外国の友だちとのビデオ通話には少しおくれがあり、火星の探査車への命令は届くのに何分もかかる。光も電波も速いが、一瞬ではない。', 'レーマーは1676年に木星の月の時刻をはかり、光が進むのに時間がかかることを見つけた。星や銀河の写真はどれも、過去を見せる昔の手紙だ。'] },
    [U(6)]: { now: ['Street lamps glow orange or white depending on the gas or material inside, and phone apps can split light to check colors. Light carries a code of what made it.', 'Fraunhofer’s dark lines and Kirchhoff’s lab work showed that each element leaves its own lines. Comte said we could never know what stars are made of; spectra proved him wrong within 25 years.'],
      nowj: ['街灯は中のガスや材料によってオレンジや白に光り、スマホのアプリで光を分けて色を確かめることもできる。光は、それを出したものの暗号を運んでいる。', 'フラウンホーファーの暗い線とキルヒホッフの実験で、元素ごとに自分の線を残すことがわかった。コントは星の成分は決してわからないと言ったが、スペクトルは25年たたずにそれをくつがえした。'] },
    [U(7)]: { now: ['Solar panels on apartment balconies run on light made by fusion 150 million km away, and fusion reactors on Earth are trying to copy the Sun.', 'Kelvin’s shrinking Sun was too young for the rocks. Checking whether two sciences agree on one number, such as an age, is still how hidden mistakes come to light.'],
      nowj: ['マンションのベランダの太陽光パネルは、1億5000万km先の核融合が作った光で動く。地球の核融合炉は太陽をまねようとしている。', 'ケルヴィンのちぢむ太陽は、岩石の年齢には若すぎた。年齢のような1つの数について2つの学問が合うかを確かめることは、いまも、かくれたまちがいを見つけるやり方だ。'] },
    [U(8)]: { now: ['Old diaries, ship logs and village rain records now help scientists study past storms and climate.', 'Song-dynasty astronomers wrote down the guest star of 1054 with care. Nine centuries later it helped date the Crab Nebula: a careful record outlives the person who made it.'],
      nowj: ['昔の日記、船の航海日誌、村の雨の記録が、いまは過去の嵐や気候を調べる手がかりになっている。', '宋の天文官は1054年の客星をていねいに書きとめた。900年後、それがかに星雲の年齢を決める助けになった。ていねいな記録は、書いた人よりも長く生きる。'] },
    [U(9)]: { now: ['An ambulance siren sounds higher as it comes and lower as it goes. Speed cameras and weather radar use the same Doppler shift.', 'Hubble read the same shift in the light of galaxies, toward red, and found that farther galaxies move away faster. Sound and Number (LAS 290) hears the shift as pitch; astronomy sees it as color.'],
      nowj: ['救急車のサイレンは、近づくときは高く、遠ざかるときは低く聞こえる。スピード取りしまりのカメラも気象レーダーも、同じドップラー効果を使う。', 'ハッブルは銀河の光に同じずれ（赤い方へのずれ）を読み、遠い銀河ほど速く遠ざかることを見つけた。音と数（LAS 290）はずれを音の高さで聞き、天文学は色で見る。'] },
    [U(10)]: { now: ['Old analog TVs showed "snow" on empty channels, and a small part of that static was the afterglow of the early universe.', 'Penzias and Wilson first suspected pigeon droppings. Ruling out the boring causes before claiming a discovery is still the rule in labs, newsrooms and repair shops.'],
      nowj: ['昔のアナログのテレビは、放送のないチャンネルで「砂あらし」を映した。その雑音のほんの一部は、はじまりのころの宇宙の名残りだった。', 'ペンジアスとウィルソンは、まずハトのふんを疑った。発見と言う前に、ありふれた原因を消していくことは、いまも研究室でも報道でも修理の店でも守る決まりだ。'] },
    [U(11)]: { now: ['We see wind only by the moving leaves, and a doctor finds a hidden infection by the fever. Much of science finds what cannot be seen by what it does.', 'Zwicky and Rubin saw galaxies spinning too fast for their visible stars. "Dark matter" names an effect we can measure before we know its cause.'],
      nowj: ['風は動く葉でしか見えず、医者はかくれた感染を熱で見つける。科学の多くは、見えないものをそのはたらきで見つける。', 'ツビッキーとルービンは、見える星だけでは速すぎる回り方をする銀河を見た。「暗黒物質」は、原因がわかる前にはかれる効果につけた名前だ。'] },
    [U(12)]: { now: ['A smartwatch finds your pulse from tiny changes in light passing through your skin. Planet hunters find new worlds from tiny dips in a star’s light.', 'Mayor and Queloz saw a star wobble in 1995. A small, regular signal in noisy data, checked again and again, is still how hidden things are found.'],
      nowj: ['スマートウォッチは、皮ふを通る光の小さな変化から脈をはかる。惑星をさがす人は、星の光の小さなへこみから新しい世界を見つける。', 'マイヨールとケローは1995年に星のゆれを見た。雑音の多いデータの中の、小さく規則正しい信号を何度も確かめることが、いまも、かくれたものを見つけるやり方だ。'] },
    [U(13)]: { now: ['Headlines often shout "Signs of alien life found!", and a few weeks later the claim quietly fades.', 'Cocconi and Morrison proposed listening for radio signals in 1959, and the honest answer is still "no evidence yet". Rhetoric (LAS 140) shows how a headline can turn a maybe into a must.'],
      nowj: ['見出しはよく「宇宙人の生命のしるし発見！」とさけび、数週間後にその話はしずかに消える。', 'コッコーニとモリソンは1959年に電波を聞くことを提案し、正直な答えはいまも「まだ証拠はない」。修辞学（LAS 140）では、見出しが「かもしれない」を「にちがいない」に変えるやり方を見る。'] },
    [U(14)]: { now: ['Many city children have never seen the Milky Way. Billboards, streetlights and lit windows make the night sky over big cities many times brighter than nature.', 'For all of history people read seasons and directions in the stars. Shielded, warm lights bring part of that sky back, and light pollution is one of the easiest pollutions to fix.'],
      nowj: ['都会の子どもの多くは天の川を見たことがない。看板・街灯・窓のあかりで、大都市の夜空は自然の何倍も明るい。', '人はずっと、星で季節や方角を読んできた。かさをつけた暖かい色のあかりで、その空の一部はもどってくる。光害は、いちばん直しやすい汚染の1つだ。'] },
  };
  Object.assign(map[U(3)], hw(3, [MT + 'Bradley/', MT + 'Bessel/'], []));
  Object.assign(map[U(4)], hw(4, [MT + 'Brahe/'], []));
  Object.assign(map[U(13)], hw(13, [], [[['Percival Lowell, Mars and Its Canals (1906), Chapters XXX “Evidence” and XXXII “Conclusion”', 'https://www.gutenberg.org/ebooks/47015', 30, 'Lowell was sure the straight lines on Mars were canals built by Martians. What evidence does he give, what would have tested it, and why did later spacecraft photos settle the question?', 'src'], ['パーシヴァル・ローウェル『火星とその運河』（1906、英語）第30章「証拠」と第32章「結論」', 'https://www.gutenberg.org/ebooks/47015', 30, 'ローウェルは、火星のまっすぐな線は火星人が作った運河だと確信していた。どんな証拠をあげている？ 何があればそれを確かめられた？ のちの探査機の写真がなぜ答えを出した？', 'src']]]));
  map[U(14)].pp = { q: 'Choose one thing about the sky you met this month: the Moon or the Sun where you live, a sunrise time, a space story in the news, the light at night outside your window, or a claim in a video. In 150–300 words, say what you saw or read, explain it with at least two ideas from this course, and say what evidence supports your explanation. End with one question the sky left open for you.', n: [150, 300],
    ck: ['Describes one real observation or news item, not an invented one', 'Uses at least two ideas from this course correctly (tilt and seasons, phases, parallax, Kepler’s ellipses, light travel time, spectra, redshift, transits…)', 'Uses a number or a check, not only words', 'Says what evidence supports the explanation, or what is missing', 'Ends with one honest open question'],
    a: [['A: clear and connected', 'A news alert said: "Supermoon tonight, the Moon will look 30% bigger." I wanted to check. Kepler’s first law says the Moon’s orbit is an ellipse, so its distance changes, from about 356,000 km at its closest to about 406,000 km at its farthest. 406 ÷ 356 ≈ 1.14, so a close full moon is at most about 14% wider than a far one. Its area, and so its brightness, is about 1.14 × 1.14 ≈ 1.3 times larger. The headline mixed up size and brightness. The phase matters too: a "supermoon" is a full moon, which happens only when the Moon is opposite the Sun, and it is "super" when that happens near the closest point. I held a coin at arm’s length and could not see a difference, which fits: 14% is hard to notice without a photo to compare. My open question: why does the Moon still look huge near the horizon, when its distance there is almost the same?', 'A real news item, two course ideas used correctly (ellipses and phases), numbers that check the claim, evidence and its limit, and an honest open question.'],
      ['B: correct but thin', 'The news said there was a supermoon. A supermoon happens because the Moon is closer. It looked very bright and beautiful. Astronomy helps us understand the sky.', 'It names the right cause, but uses no numbers, only one idea, no check of the "30%" claim, and no open question.'],
      ['C: not yet', 'The sky is very beautiful and people have watched it for thousands of years. Astronomy is an old science but still important today.', 'Nothing real is observed or explained and no course idea is used: it praises the sky without doing any astronomy.']] };
  map[U(14)].ppj = { q: '今月出会った空のことを1つ選ぶ（住んでいる所の月や太陽、日の出の時刻、ニュースの宇宙の話、窓の外の夜のあかり、動画の主張など）。400〜800字で、見たこと・読んだことを書き、この科目の考えを2つ以上使って説明し、その説明を支える証拠を言う。最後に、空が自分に残した問いを1つ書く。', n: [400, 800],
    ck: ['本当に見たこと・読んだことを1つ書いている（作り話ではなく）', 'この科目の考えを2つ以上、正しく使っている（かたむきと季節、満ち欠け、視差、ケプラーのだ円、光が進む時間、スペクトル、赤方偏移、トランジットなど）', 'ことばだけでなく、数か確かめを使っている', '説明を支える証拠、または足りない証拠を言っている', '最後に正直な問いを1つ書いている'],
    a: [['A：はっきりして、つながっている', 'ニュースの通知に「今夜はスーパームーン。月が30%大きく見える」とあった。確かめたくなった。ケプラーの第1法則では月の軌道はだ円なので、距離は変わる。いちばん近いときで約35万6000km、いちばん遠いときで約40万6000km。406÷356≈1.14 なので、近い満月は遠い満月より、はばが多くて約14%大きいだけだ。面積、つまり明るさは約 1.14×1.14≈1.3 倍。見出しは大きさと明るさをまぜている。満ち欠けも関係する。スーパームーンは満月のことで、満月は月が太陽の反対側にあるときだけ起き、それがいちばん近い点の近くで起きると「スーパー」になる。うでをのばして硬貨とくらべたが、ちがいはわからなかった。くらべる写真がなければ14%は気づきにくいので、これは説明と合う。わたしに残った問い：地平線の近くでは距離はほとんど同じなのに、なぜ月はあんなに大きく見えるのか。', '本当のニュース、科目の考え2つ（だ円と満ち欠け）の正しい使い方、主張を確かめる数、証拠とその限界、正直な問いがある。'],
      ['B：正しいがうすい', 'ニュースでスーパームーンだと言っていた。スーパームーンは月が近いから起きる。とても明るくてきれいだった。天文学は空を理解するのに役立つ。', '原因は正しいが、数も、2つめの考えも、「30%」の確かめも、問いもない。'],
      ['C：まだ', '空はとても美しく、人は何千年も空を見てきた。天文学は古い学問だが、いまも大切だ。', '本当に見たものを説明しておらず、科目の考えも使っていない。空をほめるだけで、天文学をしていない。']] };
  TW_EDF(ID, ED, map);

  TW_EDX(ID, ED, {
    [U(1)]: [['Geometry (LAS 190) shows how Eratosthenes measured the Earth from the angle of the noon Sun. On the June solstice the noon Sun is straight overhead at latitude 23.4° N. About how high above the horizon is the noon Sun that day in Seoul, at latitude 37.5° N?', 'About 76 degrees: 90 − (37.5 − 23.4)', ['About 53 degrees, because you subtract the latitude from 90 and the tilt plays no part in summer', 'Exactly 90 degrees, straight overhead', 'About 23 degrees, the tilt itself'], 'Overhead at 23.4° N means the Sun is 37.5 − 23.4 = 14.1 degrees from straight up in Seoul, so it is 90 − 14.1 ≈ 76 degrees high. In December it is only about 29 degrees high: that difference is the season.']],
    [U(2)]: [['As in Number Theory (LAS 180), two cycles line up again at a common multiple. A grandmother notices that her lunar-calendar birthday and her solar-calendar birthday fall on the same day when she turns 19, 38 and 57. Why 19?', '235 lunar months (about 6,940 days) almost exactly equal 19 years, so the two calendars line up again', ['Because 19 is a prime number, and only a prime number of years can bring two different calendars back into line', 'Because the lunar calendar adds one day every year', 'By chance'], '19 × 365.25 ≈ 6,940 days and 235 × 29.53 ≈ 6,940 days. This 19-year cycle (the Metonic cycle) is why lunar and solar birthdays meet again about every 19 years.']],
  }, {
    [U(1)]: [['幾何学（LAS 190）では、エラトステネスが正午の太陽の角度から地球をはかったことを見る。夏至の日、正午の太陽は北緯23.4度で真上にある。その日、北緯37.5度のソウルでは、正午の太陽は地平線から約何度の高さ？', '約76度：90−（37.5−23.4）', ['約53度。90から緯度を引けばよく、夏にはかたむきは関係しないから', 'ちょうど90度。真上', '約23度。かたむきそのもの'], '北緯23.4度で真上なら、ソウルでは真上から 37.5−23.4＝14.1度ずれているので、高さは 90−14.1≈76度。12月には約29度しかない。この差が季節だ。']],
    [U(2)]: [['数論（LAS 180）と同じく、2つのめぐりは公倍数でまたそろう。あるおばあさんは、旧暦（陰暦）の誕生日と新暦（陽暦）の誕生日が、19歳・38歳・57歳で同じ日になったことに気づいた。なぜ19？', '月の235か月（約6940日）がほぼちょうど19年に等しいので、2つの暦がまたそろうから', ['19は素数で、2つのちがう暦をまたそろえられるのは素数の年数だけだから', '陰暦は毎年1日ずつふえるから', 'たまたま'], '19×365.25≈6940日、235×29.53≈6940日。この19年のめぐり（メトン周期）のために、旧暦と新暦の誕生日はほぼ19年ごとにまた重なる。']],
  });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las210', '2027-02', {
  "las210u3": {
    1: ["What did Friedrich Bessel measure?","The parallax of the star 61 Cygni",["The distance to the Moon","The distance to the Sun, using the transit of Venus across its disk","The age of the Sun"],"Bessel measured the parallax of 61 Cygni in 1838: about a third of an arcsecond."]
  },
  "las210u6": {
    1: ["What did Cecilia Payne conclude?","Stars are made mostly of hydrogen and helium",["Stars are made of the same mix as the Earth","Stars are made of the same mix of elements as the Earth’s crust, mostly oxygen and silicon","Stars have no elements at all"],"Payne’s spectra showed stars are mostly hydrogen and helium."]
  },
  "las210u9": {
    0: ["What did Henrietta Leavitt discover?","Brighter Cepheid stars pulse more slowly, so they can measure distance",["The Andromeda Galaxy","That the Sun is a star","That the Andromeda nebula is a separate galaxy, using stars that pulse with the same rhythm"],"Leavitt found that brighter Cepheids pulse more slowly, so their rhythm gives their true brightness and distance."]
  }
}, {
  "las210u3": {
    1: ["1838年、地球が動いている証拠として、フリードリヒ・ベッセルは何をはかった？","はくちょう座61番星の視差",["月までの距離","金星が太陽の前を通るのを使った、太陽までの距離","太陽の年齢"],"ベッセルは1838年に、はくちょう座61番星の視差、約3分の1秒角をはかった。"]
  },
  "las210u6": {
    1: ["星の光を調べたセシリア・ペインは、星が何でできていると結論した？","星はおもに水素とヘリウムでできている",["星は地球と同じまぜ方でできている","星は地球の地殻と同じまぜ方の元素でできている。おもに酸素とケイ素","星には元素がまったくない"],"ペインのスペクトルは、星がおもに水素とヘリウムだと示した。"]
  },
  "las210u9": {
    0: ["明るさが変わる星を調べたヘンリエッタ・リーヴィットは、何を見つけた？","明るいケフェイドほどゆっくりまたたくので、距離をはかれる",["アンドロメダ銀河","太陽は星であること","同じリズムでまたたく星を使って、アンドロメダ星雲が別の銀河だと示した"],"リーヴィットは、明るいケフェイドほどゆっくりまたたくと見つけた。リズムから本当の明るさと距離がわかる。"]
  }
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las210', '2027-02', {
  "las210u1": {"2":["A friend says summer comes when the Earth is nearest the Sun. Which fact best proves that distance does not cause the seasons?","The two hemispheres have opposite seasons at the same time",["Summer days are long","The Sun rises in the east","Summer days are longer, which shows the Sun is closer to us for more hours each day"],"If distance caused seasons, both hemispheres would have summer together; they do not."]},
  "las210u2": {"1":["A student expects a lunar eclipse at every full moon. Why is there not a lunar eclipse every month?","The Moon's orbit is tilted about 5 degrees",["The Earth’s shadow is too narrow to reach the Moon except near the equinoxes","The Sun turns off at night","Eclipses happen only in winter"],"The Moon’s orbit is tilted about 5 degrees, so the three bodies seldom line up exactly."]}
}, {
  "las210u1": {"2":["友だちが、夏は地球が太陽にいちばん近いときに来ると言う。距離が季節の原因でないことを、いちばんよく示す事実は？","南北の半球で、同じ時に季節が逆になる",["夏は昼が長い。太陽が1日のうち長い時間、近くにいるということだから","太陽は東からのぼる","冬には雪がふる"],"距離が原因なら南北いっしょに夏になるはずだが、そうならない。"]},
  "las210u2": {"1":["学生が、満月のたびに月食があると思っている。毎月月食がないのはなぜ？","月の軌道が約5度かたむいているから",["地球の影がせまく、春分と秋分のころにしか月までとどかないから","太陽が夜は消えるから","月食は冬にしか起きないから"],"月の軌道は約5度かたむいているので、3つがぴったり並ぶことはめったにない。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las210', '2027-02', {"las210u11":{"2":["Astronomers studied a kind of exploding star that always has about the same real brightness. Distant ones looked dimmer, meaning farther away, than expected if the expansion of the universe were steady or slowing. What does this suggest?","The expansion of the universe is speeding up",["The universe has stopped expanding, so distant stars have stopped moving away from us","The universe is shrinking","The stars are actually much closer than we thought"],"In 1998 two teams found that distant exploding stars (type Ia supernovae) were dimmer than expected: the expansion is accelerating, which is what \"dark energy\" names."]},"las210u14":{"0":["A 2016 world atlas of night-sky brightness found that more than a third of humanity cannot see the Milky Way from home. Who is most likely to be in that third?","People living in large, brightly lit cities",["Herders living in the open grasslands of Mongolia, far from towns and power lines","Sailors far out at sea","Villagers on small islands with little electric light"],"Light pollution is strongest where people crowd together. The 2016 atlas, led by Fabio Falchi, found the Milky Way hidden from more than a third of humanity, mostly city dwellers."],"3":["Suppose the visible night sky gets brighter by about 10 percent a year. Roughly how much brighter will it be after 7 years?","About twice as bright",["About 7 percent brighter, because the change is spread out over the whole seven years","About 70 percent darker","About ten times as bright"],"1.1 multiplied by itself 7 times is about 1.95, so the sky doubles in about 7 years. A 2023 citizen-science study estimated growth of about 10 percent a year."]}}, {"las210u11":{"2":["天文学者は、本当の明るさがいつもほぼ同じ種類の爆発する星を調べた。遠い星は、宇宙の膨張が一定かおそくなっている場合に予想されるより暗く、つまり遠くにあった。これは何を示す？","宇宙の膨張は速くなっている",["宇宙は膨張をやめたので、遠い星はもうわたしたちから遠ざかっていない","宇宙はちぢんでいる","星は、思っていたよりずっと近くにある"],"1998年、二つのチームが、遠い爆発する星（Ia型超新星）が予想より暗いことを見つけた。膨張は加速していて、それを「ダークエネルギー」と呼ぶ。"]},"las210u14":{"0":["2016年の夜空の明るさの世界地図では、人類の3分の1以上が家から天の川を見られない。その3分の1に入っていそうなのはだれ？","明るい大都市に住む人",["町や電線から遠い、モンゴルの広い草原でくらす遊牧の人","遠い海の上にいる船乗り","電気の明かりの少ない小さな島の村の人"],"光害は人が集まる所でいちばん強い。ファルキらの2016年の地図は、人類の3分の1以上から天の川がかくれていると示した。多くは都市に住む人。"],"3":["見える夜空が1年に約10％ずつ明るくなるとする。7年後には、およそどれくらい明るくなる？","約2倍",["7年間に分けて少しずつ変わるので、約7％明るくなるだけ","約70％暗くなる","約10倍"],"1.1を7回かけると約1.95なので、約7年で2倍。2023年の市民科学の研究は、1年に約10％と見積もった。"]}});
