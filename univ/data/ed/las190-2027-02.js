/* LAS 190 幾何学入門 2027年2月版（2026-12-16、自由七科の質をさらに上げる企画。ひびき「昔から考えた本質のことであって、それは別に現代でも今でも現在でも使えるものだと思う。
   この現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」。企画書 https://claude.ai/artifact/81e99qis1xwu1cStHQLqmd ）。
   1月版から変えたもの（学習目標・本文・問いと答え・80の合格線は同じ）：
   ・今につなぐ（now / nowj）を14講すべてに。今の場面と、昔の本質と同じところ。うち5講でほかの自由七科（数論・天文学・音と数・論理学）につなぐ
   ・選択肢の書きかえ（TW_EDB）：正解がいちばん長い問いが78%あった。いちばん短いちがう答えを、正解より長くもっともらしいものに入れかえる（約3分の2）
   ・期末だけの初見の問いを2つ（ほかの七科を使う：天文学・数論）
   ・講の課題の原典を足す（ディオゲネス・ラエルティオスのタレス、プラトン『メノン』、ダーウィン『種の起源』7章、デカルト『方法序説』2部、プラトン『ティマイオス』、デカルト『幾何学』3巻）。かわりに人物紹介を5つ外す
   ・科目のレポート（pp / ppj、第14講）：今の場面1つを幾何学で読み解く。見本3段階
   リンクは 2026-12-16 に curl で開くのを確かめた。 */
(() => {
  const ID = 'las190', ED = '2027-02', U = n => ID + 'u' + n;
  // ---- 選択肢（文字列＝いちばん短いちがう答えと入れかえ） ----
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 1: 'To redraw temple walls each year after the flood, because the priests needed exact copies', 3: 'Euclid, in the opening lines of the first book of the Elements' }, x: { 0: 'Measuring the same 20 circles again with better tools until the result is certain for all' } },
    [U(2)]: { q: { 1: 'About 1/360 of a circle, which is exactly one degree of arc', 2: 'Two shadows of equal sticks always have the same length anywhere on Earth' }, x: { 0: '4,500 km: one degree of angle equals 1,000 km on any planet', 1: 'About 8,100 km: 300 × 27, because 2.7° must be multiplied by ten' } },
    [U(3)]: { q: { 1: 'In 1720, carried by Japanese students who had studied it in Nagasaki', 2: '"Shape of the land", from an old word for field', 4: 'A player who answers 5 times will always end with more points than one who answers 4 times' }, x: { 0: 'Trial and error, testing each claim on real cases until none fails' } },
    [U(4)]: { q: { 1: 'He stood at the top and dropped a stone, timing its fall to the ground', 2: 'How to sail between islands at night by following the angle of the stars' }, x: { 0: 'Symmetry: the map is a mirror of the land, so 6 cm on paper means 6 km on the ground', 1: '8 m: half the car length for every centimeter' } },
    [U(5)]: { q: { 1: 'By rolling a wheel one turn and dividing the length of its track by its width', 2: 'He proved that π is exactly 22/7, which Chinese builders then used' }, x: { 1: 'About 2 m: the same as the change in diameter' } },
    [U(6)]: { q: { 0: 'An Egyptian list of field sizes along the Nile, used to collect taxes after floods', 3: 'Measuring the height of the stars above the horizon for festival dates' }, x: { 1: 'About 22 cm, so it fits only if the box is made deeper than it is wide', 2: '6.5 m, because you add the rise to the length of the sloping surface' } },
    [U(7)]: { q: { 1: 'Their sides are too short to meet the sides of the next tile along a straight edge', 2: 'Bees can count the six sides of each cell and copy them from older bees' }, x: { 0: 'The square, because it has straight right angles that pack without any wasted space' } },
    [U(8)]: { q: { 3: 'Reflection symmetry, like a butterfly whose two wings mirror each other' }, x: { 1: 'It must also have 8-fold rotation, because 90 degrees is half of 180' } },
    [U(9)]: { q: { 0: 'That mirrors bend straight lines, so painters must curve the edges of buildings', 2: 'They place all lines toward a single vanishing point in the middle of the scroll', 3: 'Filippo Brunelleschi, who built the dome of Florence Cathedral' }, x: { 0: 'About 360 pixels: farther objects look bigger on a wide screen' } },
    [U(10)]: { q: { 2: 'A straight line that crosses both axes at the point (5, 5)' }, x: {} },
    [U(11)]: { q: { 0: 'Proved the parallel postulate from Euclid’s other four postulates at last', 2: 'Planes must avoid the open Pacific because there are no airports for emergencies' }, x: { 0: 'The straight east–west line on the flat map, because the map shows true distances' } },
    [U(12)]: { q: { 0: 'Copper coins with geometric patterns used by merchants in Osaka and Edo', 2: 'It was mainly a secret tool that only government surveyors were allowed to learn' } },
    [U(13)]: { q: { 1: 'Edges plus faces equals the number of corners times two', 2: 'The icosahedron is the only shape that can hold liquid without leaking out' }, x: { 0: 'It is possible: it is a cube, which has 6 squares and 4 squares at each corner' } },
    [U(14)]: { q: { 0: 'Every angle can be trisected with a compass if the circle is drawn large enough', 2: 'Making the paper cranes that are folded for wishes at Japanese shrines' }, x: { 1: 'It is very hard, so keep trying; nobody has proved that it cannot be done' } },
  }, {
    [U(1)]: { q: { 0: '星の動きをはかる', 1: '毎年の洪水のあと、神殿の壁画を正確に写しなおすため', 3: 'ユークリッド。『原論』の第1巻のはじめで' }, x: { 0: '同じ20この円を、もっとよい道具で、結果がたしかになるまでもう一度はかる' } },
    [U(2)]: { q: { 1: '約1度、円の360分の1', 2: '同じ長さの棒の影は、地球のどこでも同じ長さになる' }, x: { 0: '4500km：角の1度は、どの星でも1000km', 1: '約8100km：2.7度を10倍して300をかける' } },
    [U(3)]: { q: { 1: '1720年、長崎で学んだ日本の学生が持ちこんで', 2: '「土地の形」、畑をさす古いことば', 4: '5回答えた人は、4回答えた人より、いつも点が多い' }, x: { 0: '試行錯誤。一つずつ実際の場合でためし、だめなものがなくなるまで続ける' } },
    [U(4)]: { q: { 1: 'てっぺんから石を落とし、地面までの時間をはかった', 2: '夜に星の角度をたよりに、島から島へ船を進める方法' }, x: { 0: '対称：地図は土地を鏡にうつしたもの。紙の6cm は地面の6km', 1: '8m：1cm ごとに車の半分の長さ' } },
    [U(5)]: { q: { 1: '車輪を1回転ころがし、そのあとの長さを車輪のはばでわって', 2: 'πはちょうど22/7だと証明し、中国の大工がそれを使った' }, x: { 1: '約2m：直径がのびた分と同じ' } },
    [U(6)]: { q: { 0: '洪水のあと税を集めるため、ナイル川ぞいの畑の広さを並べたエジプトの表', 3: '祭りの日を決めるため、地平線からの星の高さをはかる' }, x: { 1: '約22cm。だから、箱をはばより深くしないと入らない', 2: '6.5m：上がる高さを、ななめの面の長さにたす' } },
    [U(7)]: { q: { 1: '辺が短すぎて、となりのタイルとまっすぐの線でそろわないから', 2: 'ハチは1つの部屋の6つの辺を数え、年上のハチからまねをする' }, x: { 0: '正方形。直角なので、むだなすき間なくならぶから' } },
    [U(8)]: { q: { 2: '雪は、雲の中の風が60度ずつ回すように吹くから', 3: 'チョウの2枚の羽のように、左右が鏡になる線対称' }, x: { 1: '90度は180度の半分なので、8回の回転も必ずある' } },
    [U(9)]: { q: { 1: '画面の上でも平行のまま、どこまでも同じ間かくで続く', 2: '巻物のまん中に消失点を1つ置き、すべての線をそこへ集める' }, x: { 0: '約360ピクセル：遠くのものは広い画面では大きく見える' } },
    [U(10)]: { q: { 0: 'フランス全土の最初の正確な地図をつくる方法', 2: '点 (5, 5) で2本の軸と交わるまっすぐな線' } },
    [U(11)]: { q: { 0: 'ユークリッドのほかの4つの公準から、平行線の公準をついに証明した', 3: 'ユークリッド。『原論』を書く前から考えていた' }, x: {} },
    [U(12)]: { q: { 0: '大阪や江戸の商人が使った、幾何学の模様のある銅の硬貨', 1: '寺の僧だけ。ほかの人は算額を見ることもできなかった' }, x: { 0: '定規とコンパスの作図。技術者が設計に使う正確な方法だから' } },
    [U(13)]: { q: { 1: '辺たす面は、頂点の数の2倍', 2: '正二十面体は、液体をもらさずに入れられるただ1つの形だから' }, x: { 0: 'ありえる。立方体で、正方形6枚、どの頂点にも4枚集まる' } },
    [U(14)]: { q: { 1: '紙は定規よりやわらかく、どんな曲線でも正確にかけるから', 2: '願いをこめて神社にささげる折りづるをつくる' }, x: { 0: 'そのとおり。定規とコンパスでできないことは、どの道具でもできない', 1: 'とてもむずかしいだけ。不可能だと証明した人はいないので、ためし続けるべき' } },
  });

  // 2回め：1回めで正解より短かったもの（入れかえはいちばん短いちがう答え）
  TW_EDB(ID, ED, {
    [U(1)]: { q: { 2: 'How to measure faster, so that farmers could finish their fields before the next flood' }, x: { 0: 'Checking 200 more circles of many different sizes, so that no possible exception is left untested anywhere' } },
    [U(3)]: { q: { 0: 'Measuring every figure carefully with a ruler and recording the results in a large table', 3: 'Count how often each player has won before, and let the better player decide what the rules mean' } },
    [U(4)]: { q: { 2: 'How to estimate an island’s size from the number of days it takes to row around its coast', 3: 'By measuring how long a shout took to echo back from the summit to the valley' }, x: { 0: 'Perspective: far towns look smaller on paper, so the 6 cm must be doubled to give about 6 km on real ground' } },
    [U(6)]: { q: { 0: 'A Greek scroll in which Pythagoras proved his theorem, copied by monks in the Middle Ages and now in Iraq', 1: 'The three steps of measuring a field: walk three paces, then four, then five', 4: '45 inches: the average of 50 and 40, rounded' } },
    [U(7)]: { q: { 2: 'That squares and hexagons use exactly the same amount of edge when they cover the same area', 3: 'Yes: any regular tile covers a floor alone if it is made small enough to hide the gaps', 4: 'Octagons tile perfectly by themselves because 135 is more than 120, so they press together tightly with no gaps' } },
    [U(8)]: { q: { 4: 'Only reflection symmetry, because the logo looks the same when the page is turned' }, x: { 0: 'It should be published as a new group, because a new picture always makes a new kind of symmetry pattern' } },
    [U(9)]: { q: { 1: 'They stay parallel and the same distance apart, as they are in the real world' } },
    [U(10)]: { q: { 0: 'A way to draw the first accurate map of France using church towers as fixed points', 4: '1,400 m: add the two legs, 600 m east plus 800 m north' }, x: { 0: 'They are on the same horizontal line, 1,200 pixels apart, so one is left of the other' } },
    [U(12)]: { q: { 1: 'Only samurai teachers in official schools, because farmers and merchants were not allowed to study', 4: '10: each small circle has the same radius as the big circle' } },
    [U(13)]: { x: { 0: 'It is possible, and it is the cube; a Platonic solid only needs equal faces, not a fixed number at each corner' } },
    [U(14)]: { q: { 1: 'Paper is cheaper and easier to carry than a set of drawing tools', 2: 'Making paper cranes and other figures that are folded for wishes and gifts at Japanese shrines' } },
  }, {
    [U(1)]: { q: { 1: 'ナイル川の洪水のたびに神殿の壁画が消えるので、神官が毎年正確な写しを描きなおす必要があったから' } },
    [U(2)]: { q: { 0: '昼のいちばん長い日には太陽が一日中しずまず、真夜中になっても井戸の底の水を明るく照らし続けていた', 2: '円の中心を通る線は、どこで引いても円をちょうど半分の広さに分ける' }, x: { 0: '2万2500km：500 × 45。4.5度を10倍してから距離にかける' } },
    [U(3)]: { q: { 0: '何でも定規ではかり、その結果を大きな表にまとめて、いちばん多い答えを正しいとすること' } },
    [U(4)]: { q: { 2: '島のまわりを船で一周する日数から、島の広さと高さを見積もる方法' }, x: { 0: '遠近法：地図では遠い町ほど小さくかかれるので、紙の上の6cm を2倍にして、地面では約6km になる' } },
    [U(5)]: { q: { 2: 'πは3.14よりずっと大きい3.16だと示し、その値が中国の暦に使われた' } },
    [U(6)]: { q: { 0: 'ピタゴラスが自分の定理を証明したギリシャの巻物を、中世の修道士が写した、いまイラクにある古い本', 4: '45インチ：50と40の平均を、小数を切りすてて出した' }, x: { 1: '約22cm。ななめにすればどんな大きさの箱にも入るが、まっすぐ入れると入らない' } },
    [U(7)]: { q: { 2: 'しきつめでは、正方形と六角形が同じ広さをおおうとき、まわりの長さの合計がまったく同じになること', 4: '正八角形は135度で120度より大きいので、おたがいに押し合い、すき間なくぴったりしきつめられる' } },
    [U(8)]: { q: { 1: 'ちょうど3：ずらす・回す・鏡にうつすの3つしかないから' }, x: { 0: '絵が新しければ、新しい対称の種類になる。論文にして18番めとして発表すべきだ' } },
    [U(9)]: { q: { 3: 'ブルネレスキ。フィレンツェ大聖堂のドームをつくった建築家' }, x: { 1: '約40cm：遠いほど4倍大きく写る' } },
    [U(10)]: { x: { 0: '同じ横の線の上にあり、1200ピクセルはなれているので、左右にならんでいる' } },
    [U(11)]: { q: { 4: '180度。地球儀の上でも、どの三角形の角の和もいつも同じ' } },
    [U(12)]: { q: { 1: '藩の学校の武士の先生だけ。農民や商人は学ぶことをゆるされていなかった', 4: '10：どちらの小さな円も、大きな円の半径とちょうど同じ大きさになる' } },
    [U(13)]: { q: { 0: 'ちょうど12：正十二面体の面の数と同じ', 3: '正二十面体。五角形を12枚使うと面が20になる' }, x: { 0: 'ありえる。それは立方体で、プラトンの立体は面が同じなら、頂点に集まる数は決まっていなくてよい' } },
    [U(14)]: { q: { 2: '願いや感謝をこめて神社にささげる、折りづるやそのほかの小さな紙の飾りをつくること' } },
  });

  // ---- 今につなぐ・課題の原典・科目のレポート ----
  const F = window.LA_FMT || {};
  // 課題の読む物を変える：外す URL と、足す原典 [英, 日]（[題, URL, 分, 読むときの問い, 'src']）
  const hw = (n, drop, add) => {
    const f = F[U(n)] || {}, ch = (h, k) => h ? Object.assign({}, h, { rd: (h.rd || []).filter(r => !drop.includes(r[1])).concat(add.map(a => a[k])) }) : h;
    return { hw: ch(f.hw, 0), hwj: ch(f.hwj, 1) };
  };
  const MT = 'https://mathshistory.st-andrews.ac.uk/Biographies/';
  const map = {
    [U(1)]: { now: ['Every apartment listing in Seoul gives an area in square meters, and a land register records the exact corners of each lot. When floods or construction move a boundary, surveyors re-measure it.', 'The Egyptians re-measured fields after the Nile flood for tax. We still need a shared, exact way to say whose land is where, and geometry is that way.'],
      nowj: ['ソウルの部屋さがしでは広さを平方メートルで見る。土地の台帳には区画の角が正確に記され、工事や災害で境目が動くと、測量士がはかりなおす。', 'エジプト人が洪水のあと税のために畑をはかりなおしたのと同じ。だれの土地がどこかを、みなが同じように言える正確な方法が、いまも幾何学。'] },
    [U(2)]: { now: ['A phone’s GPS finds your position from the timing of signals from satellites in known orbits, and a map app turns that into a dot on a sphere.', 'Eratosthenes turned a shadow angle into the size of the Earth. GPS also turns angles and distances into a place, and Astronomy (LAS 210) shows how the same geometry measures the sky.'],
      nowj: ['スマホの GPS は、決まった軌道の衛星から届く信号の時間で位置を出し、地図アプリがそれを球の上の点にする。', 'エラトステネスは影の角度を地球の大きさに変えた。GPS も角度と距離を場所に変える。同じ幾何学で空をはかる話は天文学（LAS 210）で。'] },
    [U(3)]: { now: ['A building code, a contract or the rules of a board game start from a few agreed points and derive everything else. Software engineers do the same when they write the rules a program must never break.', 'Euclid built geometry from a few definitions and postulates. Any system that starts from agreed rules and derives the rest uses his axiomatic method, the same habit Logic (LAS 160) trains.'],
      nowj: ['建物の基準、契約書、ボードゲームのルールは、みとめた少しの点から出発して、ほかをみちびく。プログラムが決してやぶってはいけない決まりを書くときも同じ。', 'ユークリッドは少しの定義と公準から幾何学をつくった。決まりから出発して残りをみちびく仕組みはどれも公理の方法。論理学（LAS 160）で鍛える考え方と同じ。'] },
    [U(4)]: { now: ['A map app’s scale bar, a drone photo with a car for size, and a phone app that measures a tree by its shadow all use the same trick: compare with something you already know.', 'Thales compared shadows and Liu Hui used two poles. Similar triangles keep angles and scale lengths, so a small known length tells you a big unknown one.'],
      nowj: ['地図アプリの縮尺の線、車を物差しにしたドローン写真、影で木の高さをはかるアプリ。どれも「知っている長さとくらべる」同じ方法。', 'タレスは影をくらべ、劉徽は2本の棒を使った。相似な三角形は角を保ち、長さを同じ比でちぢめるので、小さな既知の長さから大きな未知の長さがわかる。'] },
    [U(5)]: { now: ['A running track staggers the starting lines, and a bicycle computer counts wheel turns to show distance. Both depend on the length of a circle, π times the diameter.', 'Archimedes and Zu Chongzhi trapped π between known values. Engineers still work with known limits of error instead of exact answers, and they say how close is close enough.'],
      nowj: ['陸上のトラックはスタートの位置をずらし、自転車のメーターは車輪の回転から距離を出す。どちらも円周＝π×直径にたよる。', 'アルキメデスと祖沖之は、πを2つの値ではさんだ。いまの技術者も、ぴったりの答えではなく「誤差はここまで」と範囲を決めて仕事をする。'] },
    [U(6)]: { now: ['A TV size is its diagonal, a ramp must fit a fixed slope, and a carpenter checks a corner with a 3–4–5 tape. The right-triangle rule is inside each.', 'Babylonian tablets and Indian altar manuals used the same rule. Number Theory (LAS 180) asks which whole numbers fit it, like 3, 4, 5.'],
      nowj: ['テレビの大きさは対角線、スロープは決まった傾きにおさめ、大工は3・4・5のメジャーで角をたしかめる。どれにも直角三角形の決まりがある。', 'バビロニアの粘土板もインドの祭壇の手引きも同じ決まりを使った。3・4・5のようにどの整数の組が合うかは、数論（LAS 180）の問い。'] },
    [U(7)]: { now: ['Phone networks are drawn as hexagon cells, and many board games use hexagon grids, because six neighbors at equal distance cover a plane with no gaps and short borders.', 'Bees save wax with hexagons. Designers save towers, cables or moves the same way: the best tiling covers the most with the least edge.'],
      nowj: ['携帯電話の基地局は六角形のセルで描かれ、多くのボードゲームも六角形のマスを使う。6つのとなりが同じ距離で、すき間なく、境目が短いから。', 'ハチは六角形でろうを節約する。設計者も同じように塔やケーブルや手数を節約する。いちばんよいしきつめは、少ない辺で多くをおおう。'] },
    [U(8)]: { now: ['Wallpaper, phone cases, game textures and company logos repeat by sliding, turning and mirroring. Design software has buttons for exactly these moves.', 'Alhambra artists and today’s designers work inside the same 17 kinds of repeating pattern. Rhythm in Sound and Number (LAS 290) is a repeating pattern in time.'],
      nowj: ['壁紙、スマホのケース、ゲームの地面の絵、会社のロゴは、ずらす・回す・鏡にうつすでくり返す。デザインのソフトにはちょうどこの操作のボタンがある。', 'アルハンブラの職人も今のデザイナーも、同じ17種類のくり返し模様の中で作る。音と数（LAS 290）のリズムは、時間の中のくり返し模様。'] },
    [U(9)]: { now: ['3D games, AR filters and phone cameras turn a 3D world into a flat screen with the rules of perspective: farther things shrink in proportion to distance.', 'Brunelleschi’s mirror and Alberti’s window are the ancestors of every game engine’s camera. East Asian scrolls show another choice: a moving eye.'],
      nowj: ['3D ゲーム、AR のフィルター、スマホのカメラは、遠近法の決まりで立体の世界を平らな画面に変える。遠いものは距離に比例して小さくなる。', 'ブルネレスキの鏡とアルベルティの窓は、どのゲームエンジンのカメラの先祖。東アジアの巻物は、動く目というもう一つの選び方を見せる。'] },
    [U(10)]: { now: ['Every tap on a phone screen is a pair of numbers (x, y), and a delivery app finds the distance between two points on its map with the right-triangle rule.', 'Descartes named every point by numbers. Screens, spreadsheets and maps all use his coordinates, so shapes can be computed and numbers can be drawn.'],
      nowj: ['スマホの画面をタップすると、それは数の組 (x, y) になる。配達アプリは地図の2点の距離を直角三角形の決まりで出す。', 'デカルトはすべての点を数で名づけた。画面も表計算も地図も、この座標を使うので、形を計算でき、数を絵にできる。'] },
    [U(11)]: { now: ['Flights from Seoul to New York curve north on a flat map, and a GPS route on a globe is not a straight line on paper. Pilots plan on the sphere, not on the flat map.', 'Lobachevsky and Gauss showed that Euclid’s parallel rule is a choice. On the curved Earth, the shortest path and the angle sum follow different rules.'],
      nowj: ['ソウル発ニューヨーク行きの飛行機は、平らな地図では北へ曲がる。地球儀の上の最短の道は、紙の上ではまっすぐではない。パイロットは平らな地図ではなく球で計画する。', 'ロバチェフスキーやガウスは、ユークリッドの平行線の決まりが「選んだ前提」だと示した。曲がった地球では、最短の道も角の和も別の決まりに従う。'] },
    [U(12)]: { now: ['People share puzzle apps, post math problems on social media and solve them together in comments, often for fun and not for work.', 'Edo farmers, merchants and children hung sangaku at shrines to share a beautiful problem. Geometry can still be a shared game and a gift, not only a tool.'],
      nowj: ['パズルのアプリを分け合い、SNS に数学の問題をのせ、コメントでみんなで解く。仕事のためではなく、楽しみのことが多い。', '江戸の農民・商人・子どもは、きれいな問題を神社の算額にして分け合った。幾何学はいまも、道具だけでなく、分け合う遊びや贈り物になる。'] },
    [U(13)]: { now: ['Soccer balls, geodesic domes, the shells of many viruses and the meshes in 3D games are built from many copies of a few flat faces.', 'Plato’s five solids and Euler’s rule V − E + F = 2 still check whether a 3D model can close up, and why a few repeated parts make a strong shell.'],
      nowj: ['サッカーボール、ドームの屋根、多くのウイルスのから、3D ゲームのモデル。どれも少しの種類の平らな面をたくさん写してつくる。', 'プラトンの5つの立体と、オイラーの決まり V − E ＋ F ＝ 2 は、いまも 3D モデルが閉じられるか、くり返す部品がなぜ強い殻（から）になるかを教える。'] },
    [U(14)]: { now: ['Satellites fold solar panels and antennas with origami patterns, and engineers fold airbags and heart stents the same way to open them in one motion.', 'Greek geometers proved some tasks impossible with ruler and compass, and folding solved one of them. What a tool can do, and proving what it cannot, are as old as Euclid and as new as a rocket.'],
      nowj: ['人工衛星は折り紙の型で太陽電池パネルやアンテナをたたみ、技術者はエアバッグや心臓のステントも同じように、1回の動きで開くようにたたむ。', 'ギリシャの幾何学者は、定規とコンパスではできないことを証明し、折り紙はその一つを解いた。道具に何ができ、何ができないかを証明する考えは、ユークリッドと同じくらい古く、ロケットと同じくらい新しい。'] },
  };
  Object.assign(map[U(4)], hw(4, [MT + 'Thales/'], [[['Diogenes Laertius, Lives of the Eminent Philosophers, Book I: Thales (Hicks translation)', 'https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_I#Thales', 20, 'Find how Thales measured the pyramids. What did he compare, and why does it work?', 'src'], ['ディオゲネス・ラエルティオス『ギリシア哲学者列伝』第1巻「タレス」（英語、ヒックス訳）', 'https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_I#Thales', 20, 'タレスがピラミッドをどうはかったかをさがす。何と何をくらべ、なぜそれでうまくいく？', 'src']]]));
  Object.assign(map[U(6)], hw(6, [], [[['Plato, Meno (Jowett translation): Socrates and the slave boy double the square', 'https://www.gutenberg.org/ebooks/1643', 25, 'Why is the side of the doubled square not 4? Which line gives it, and how is that the right-triangle rule?', 'src'], ['プラトン『メノン』（英語、ジャウェット訳）：ソクラテスと少年が正方形を2倍にする場面', 'https://www.gutenberg.org/ebooks/1643', 25, '2倍の正方形の1辺はなぜ4ではない？ どの線がそれになり、それがなぜ直角三角形の決まり？', 'src']]]));
  Object.assign(map[U(7)], hw(7, [MT + 'Pappus/'], [[['Charles Darwin, On the Origin of Species (1859), Chapter VII: the cell-making instinct of the hive-bee', 'https://www.gutenberg.org/ebooks/1228', 30, 'Darwin says the comb saves wax. How does he think bees could build hexagons without knowing geometry?', 'src'], ['チャールズ・ダーウィン『種の起源』（1859、英語）第7章：ミツバチの巣づくりの本能', 'https://www.gutenberg.org/ebooks/1228', 30, 'ダーウィンは巣がろうを節約すると言う。幾何学を知らないハチが、どうして六角形をつくれると考えた？', 'src']]]));
  Object.assign(map[U(10)], hw(10, [], [[['René Descartes, Discourse on the Method (1637), Part II: the four rules', 'https://www.gutenberg.org/ebooks/59', 25, 'Descartes says he joined geometry and algebra. Which of his four rules does a coordinate graph follow?', 'src'], ['ルネ・デカルト『方法序説』（1637、英語）第2部：4つの規則', 'https://www.gutenberg.org/ebooks/59', 25, 'デカルトは幾何学と代数を合わせたと言う。座標のグラフは4つの規則のどれに従っている？', 'src']]]));
  Object.assign(map[U(11)], hw(11, [MT + 'Bolyai/'], []));
  Object.assign(map[U(13)], hw(13, [MT + 'Euler/'], [[['Plato, Timaeus (Jowett translation), on the four elements and the regular solids', 'https://www.gutenberg.org/ebooks/1572', 20, 'Which solid does Plato give to fire, earth, air and water? Why did he think triangles were the building blocks?', 'src'], ['プラトン『ティマイオス』（英語、ジャウェット訳）：4つの元素と正多面体', 'https://www.gutenberg.org/ebooks/1572', 20, 'プラトンは火・土・空気・水にどの立体をあてた？ なぜ三角形を部品と考えた？', 'src']]]));
  Object.assign(map[U(14)], hw(14, [MT + 'Wantzel/'], [[['René Descartes, The Geometry (1637), Book III: solving the trisection with a cubic equation', 'https://archive.org/details/geometryofrene00desc', 20, 'Descartes turns trisecting an angle into an equation. Why is it a cubic, and why can ruler and compass not solve it?', 'src'], ['ルネ・デカルト『幾何学』（1637、英語）第3巻：角の三等分を3次方程式で解く', 'https://archive.org/details/geometryofrene00desc', 20, 'デカルトは角の三等分を方程式に変える。なぜ3次になり、なぜ定規とコンパスでは解けない？', 'src']]]));
  // 科目のレポート（第14講）：今の場面1つを、この科目の道具で読み解く
  map[U(14)].pp = { q: 'Choose one thing in your life that geometry quietly runs: a map app’s route, a TV size, a room plan, a game camera, a logo, a phone screen. In 150–300 words, explain how it works using at least two tools from this course, give one number you computed yourself, and say what the old idea (from Thales to Descartes) has in common with it.', n: [150, 300],
    ck: ['Names one concrete thing from today, not a general topic', 'Uses at least two tools from the course correctly (similarity, right-triangle rule, π, coordinates, symmetry, perspective…)', 'Shows one calculation with real numbers and units', 'Connects it to a historical idea and says what is the same', 'Says one limit: where the geometry is only an approximation'],
    a: [['A: clear and connected', 'My map app says the walk from my home to the station is 900 m, but the straight line is shorter. On the app’s grid, the station is 480 m east and 600 m north of me. By the right-triangle rule, √(480² + 600²) ≈ 768 m, so the streets add about 130 m. The app also draws the map at a fixed scale: 1 cm on my screen is 50 m, so the map is a similar figure of the city, the same idea Thales used when he compared shadows. Descartes made this possible: every place on the map is a pair of numbers, so the phone can compute instead of measure. The limit is that the city is not flat and the streets are not straight lines, so the app’s distance is an estimate; for long flights, the curved Earth matters, as in lecture 11.', 'One real thing, two tools (coordinates and the right-triangle rule, plus similarity), a worked number with units, a clear link to Thales and Descartes, and an honest limit.'],
      ['B: correct but thin', 'Map apps use coordinates, which Descartes invented. The app finds the distance with the Pythagorean theorem. For example, 3 and 4 give 5. This is useful because we can find the shortest way. Geometry from long ago is still used today.', 'Correct ideas, but the example is not the writer’s own, the numbers have no units and do not come from the situation, and there is no limit.'],
      ['C: not yet', 'Geometry is everywhere in modern life. Phones, games and buildings all use geometry. The Greeks were very smart and their ideas are still important. I think geometry is useful and interesting.', 'No single thing is explained, no tool is used, no number is computed: it says geometry matters without showing how.']] };
  map[U(14)].ppj = { q: '幾何学が静かに動かしている身近なものを1つ選ぶ（地図アプリの道順、テレビの大きさ、部屋の図面、ゲームのカメラ、ロゴ、スマホの画面など）。400〜800字で、この科目の道具を2つ以上使ってしくみを説明し、自分で計算した数を1つ示し、昔の考え（タレスからデカルトまで）と同じところを書く。', n: [400, 800],
    ck: ['今の具体的なもの1つを取り上げている（大きな話題ではなく）', 'この科目の道具を2つ以上、正しく使っている（相似・直角三角形の決まり・π・座標・対称・遠近法など）', '実際の数と単位で計算を1つ示している', '昔の考えとつなぎ、何が同じかを言っている', '限界を1つ言っている（幾何学がおよその値にすぎないところ）'],
    a: [['A：はっきりして、つながっている', '地図アプリでは、家から駅まで歩いて900m と出るが、まっすぐならもっと近い。アプリの方眼で、駅は家から東に480m、北に600m。直角三角形の決まりで √(480² ＋ 600²) ≈ 768m だから、道を曲がる分で約130m 長くなる。アプリの地図は決まった縮尺でかかれ、画面の1cm が50m にあたる。つまり地図は町の相似な図で、タレスが影をくらべたのと同じ考えだ。これを可能にしたのはデカルトで、地図のどの場所も数の組なので、スマホははからずに計算できる。限界もある。町は平らではなく道はまっすぐな線ではないので、アプリの距離は見積もりにすぎない。遠い飛行機の道なら、第11講のように地球の丸さが効いてくる。', '身近なもの1つ、道具2つ以上（座標・直角三角形の決まり・相似）、単位つきの自分の計算、タレスとデカルトへのはっきりしたつながり、正直な限界がある。'],
      ['B：正しいがうすい', '地図アプリは座標を使う。座標はデカルトが考えた。アプリはピタゴラスの定理で距離を出す。たとえば3と4なら5になる。これで近い道がわかるので便利だ。昔の幾何学は今も使われている。', '考えは正しいが、例が自分のものではなく、数が場面から出ておらず単位もなく、限界がない。'],
      ['C：まだ', '幾何学は今の生活のどこにでもある。スマホもゲームも建物も幾何学を使う。ギリシャ人はとても賢く、その考えは今も大切だ。幾何学は役に立ち、おもしろいと思う。', '何か1つのしくみを説明しておらず、道具も計算もない。「大切だ」と言うだけで、どう使われるかを見せていない。']] };
  TW_EDF(ID, ED, map);

  // ---- 期末だけの初見の問い（ほかの自由七科を使う） ----
  TW_EDX(ID, ED, {
    [U(2)]: [['Astronomy (LAS 210) tells you the Moon is about 384,000 km away. At full moon it covers about 0.5° of sky. Using the geometry of this course, about how wide is the Moon?', 'About 3,400 km: 0.5° is 1/720 of a circle of radius 384,000 km, about 2.4 million km ÷ 720', ['About 192,000 km: half of 384,000, because 0.5 means one half of the distance from the Earth to the Moon', 'About 768,000 km: twice the distance', 'It cannot be found without flying there with a measuring tape'], 'The Moon is a small arc of a huge circle around us: 2π × 384,000 km ≈ 2.41 million km, and 0.5° is 1/720 of that, about 3,350 km. Its real diameter is about 3,474 km.']],
    [U(6)]: [['Number Theory (LAS 180) looks for whole numbers that fit a² + b² = c². A carpenter wants a right angle with a tape longer than 3–4–5. Which set works?', '5, 12, 13', ['5, 10, 15, because each number grows by five', '4, 5, 6', '6, 7, 9, which add up to the same total as 5, 12, 13 minus 3'], '25 + 144 = 169 = 13². The others fail: 25 + 100 ≠ 225, 16 + 25 ≠ 36, 36 + 49 ≠ 81.']],
  }, {
    [U(2)]: [['天文学（LAS 210）によると、月までは約38万4000km。満月は空の約0.5度をおおう。この科目の幾何学で、月の直径はおよそ？', '約3400km：0.5度は半径38万4000km の円の720分の1。約240万km ÷ 720', ['約19万2000km：0.5は半分という意味なので、地球から月までの距離38万4000km をちょうど半分にする', '約76万8000km：距離の2倍', 'メジャーを持って月まで行かないとわからない'], '月は、わたしたちのまわりの大きな円の小さな弧。2π × 38万4000km ≈ 241万km、その720分の1で約3350km。本当の直径は約3474km。']],
    [U(6)]: [['数論（LAS 180）は a² ＋ b² ＝ c² に合う整数をさがす。大工が3・4・5より長いメジャーで直角をつくりたい。合う組は？', '5、12、13', ['5、10、15。どれも5ずつふえるから', '4、5、6', '6、7、9。合計が5・12・13から3を引いたのと同じだから'], '25 ＋ 144 ＝ 169 ＝ 13²。ほかは合わない：25 ＋ 100 ≠ 225、16 ＋ 25 ≠ 36、36 ＋ 49 ≠ 81。']],
  });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las190', '2027-02', {
  "las190u3": {
    1: ["When Ricci and Xu translated Euclid into Chinese, why did they choose the word jihe for the subject?","It meant \"how much\", and perhaps sounded a little like geo",["It was the name of a famous Chinese emperor of the time","It meant \"earth measure\" in the ancient Greek language","It was the only Chinese word for any kind of number, large or small"],"Jihe means \"how much\" or \"what quantity\", and it may also have echoed the sound of geo."]
  },
  "las190u9": {
    3: ["What is the key idea of the perspective method written down for painters?","Lines going straight away from you meet at a vanishing point",["Far objects should be painted larger than near ones","Every line in the picture should stay parallel","Painters should copy shapes only from memory, never from what they see"],"In linear perspective, parallel lines running away from the viewer meet at one vanishing point on the horizon."]
  },
  "las190u11": {
    3: ["What changes in non-Euclidean geometry?","The parallel postulate no longer holds",["Triangles there no longer have any angles","Straight lines can no longer be drawn","A point can be in two places at once"],"Dropping Euclid’s parallel postulate gives other consistent geometries, for example ones where a triangle’s angles do not add up to 180°."]
  },
  "las190u5": {
    2: ["What did Zu Chongzhi achieve with pi?","He showed π lies between 3.1415926 and 3.1415927",["He proved that π is exactly 22/7, which Chinese builders then used","He invented the circle","He calculated π to a trillion digits"],"Zu Chongzhi narrowed π to between 3.1415926 and 3.1415927."]
  },
  "las190u10": {
    0: ["What did Descartes introduce?","Naming every point on a plane with a pair of numbers (coordinates)",["The first map of France","A new kind of triangle","A way to draw the first accurate map of France using church towers as fixed points"],"Two numbers, distances from two axes, fix any point on a plane."]
  }
}, {
  "las190u3": {
    1: ["マテオ・リッチと徐光啓がユークリッドを中国語にしたとき、「幾何」ということばを選んだのはなぜ？","「どれだけ」という意味で、少しgeoにも音が似ていたから",["そのころの中国の、有名な皇帝の名前だったから","古代ギリシャ語で「土地をはかる」という意味だったから","数をあらわすために使われた、ただ1つの中国語のことばだったから"],"「幾何（ジーホー）」は「どれだけ」という意味で、geo の音にも少し似ていた。"]
  },
  "las190u9": {
    3: ["画家のために書かれた遠近法のやり方の、かぎとなる考えは？","見る人から遠ざかる平行な線は、消失点で1つに集まる",["遠いものほど、近いものより大きくかく","絵の中の線は、すべて平行のままにかく","形は、目の前のものを見ずに記憶だけをたよりに写してかく"],"線遠近法では、見る人から遠ざかる平行な線が、地平線の上の1つの消失点に集まる。"]
  },
  "las190u11": {
    3: ["非ユークリッド幾何学で変わるのは？","平行線の公準が成り立たなくなる",["三角形に角がまったくなくなる","まっすぐな線が、1本もかけなくなる","1つの点が2か所に同時にある"],"ユークリッドの平行線の公準をはずしても、むじゅんのない別の幾何学ができる。たとえば三角形の角の和が180°にならない。"]
  },
  "las190u5": {
    2: ["祖沖之は、円周率について何をなしとげた？","πが3.1415926と3.1415927のあいだにあると示した",["πは3.14よりずっと大きい3.16だと示し、その値が中国の暦に使われた","πはちょうど22/7だと証明し、中国の大工がそれを使った","πを1兆けた計算した"],"祖沖之は π を 3.1415926 と 3.1415927 のあいだまでせまくした。"]
  },
  "las190u10": {
    0: ["幾何学に代数を取り入れたデカルトが、示したものは？","平面のどの点も数の組（座標）で名づけること",["フランスの最初の地図","新しい種類の三角形","フランス全土の最初の正確な地図をつくる方法"],"2つの数（2本の軸からの距離）で、平面のどの点も決まる。"]
  }
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las190', '2027-02', {
  "las190u2": {"3":["A student says Syene and Alexandria must see the sun from different directions. Why could Eratosthenes treat the sun's rays as parallel?","The sun is so far away that its rays arrive almost parallel",["The sun is very close to Egypt","Mirrors made them parallel","He measured only at night"],"The sun is so far that its rays reach Earth almost parallel."]},
  "las190u4": {"0":["A girl measures her own shadow and a tree's shadow at the same moment to find the tree's height. When are two triangles similar?","When they have the same angles",["When they have the same area","When they are the same color","When they are both right triangles"],"Same angles force the sides into the same proportion, whatever the size."]}
}, {
  "las190u2": {"3":["学生が、シエネとアレクサンドリアでは太陽の見える向きがちがうはずだと言う。エラトステネスが太陽の光を平行とみなせたのはなぜ？","太陽はとても遠く、光はほぼ平行に届くから",["太陽はエジプトのすぐ近くにあるから","鏡で平行にしたから","夜にだけはかったから"],"太陽はとても遠いので、その光はほぼ平行に地球へ届く。"]},
  "las190u4": {"0":["少女が、木の高さを知るために、同じ時刻に自分の影と木の影をはかる。2つの三角形が相似なのはどんなとき？","角が同じとき",["面積が同じとき","色が同じとき","どちらも直角三角形のとき"],"角が同じなら、大きさにかかわらず辺は同じ比になる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las190', '2027-02', {"las190u9":{"0":["Brunelleschi painted a building using rules that make parallel lines meet at one point. A viewer looked through a small hole in the back of the painting at a mirror that reflected it, then lowered the mirror and saw the real building in the same place. If the outlines lined up, what does that support?","The geometric rules reproduce what the eye actually sees from that point",["Mirrors make every painting look real, whether or not it follows any rules at all","The building had been built to match the painting","Only a painter with a perfect eye can draw a building well"],"Around 1415 in Florence, Brunelleschi's mirror test showed that linear perspective works: a painting made by geometric rules matched the real Baptistery seen from the same spot."]}}, {"las190u9":{"0":["ブルネレスキは、平行な線が一点に集まる決まりで建物をかいた。見る人は絵のうらの小さな穴から、絵を映す鏡をのぞき、それから鏡を下ろして本物の建物を同じ場所に見た。輪郭が重なったら、何が支えられる？","幾何学の決まりで、その点から目に見えるとおりの形がかける",["鏡を使えば、どんな決まりにもしたがっていない絵でも、みな本物のように見える","建物のほうが、絵に合わせて建てられていた","目がとてもよい画家だけが、建物をうまくかける"],"1415年ごろフィレンツェで、ブルネレスキの鏡の実験は、線遠近法が正しいと示した。幾何学の決まりでかいた絵が、同じ場所から見た本物の洗礼堂と合った。"]}});
