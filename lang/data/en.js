/* 英語パック：大学の4年・8学期（levels）。1年1学期 A1 → 1年2学期 A2 → 2年 B1・B2 → 3年 C1・C2 → 4年は専門。
   ヨーロッパ言語共通参照枠（CEFR）が基準。アメリカ式の学期（秋・春）。各学期 18 単位（3単位×6科目）まで申請。2年で準学士（60）、編入学テストに受かると3年へ、4年で学士（120）。
   基準はアメリカ英語の標準（General American：全国ニュースの発音。つづり・読み上げ en-US）。
   イギリス・オーストラリア・アメリカの地方の英語は教養の科目で（優先は低い）。
   B2（英語で働ける）が実用の目標。C1・C2 はもっと学びたい人への上の道（2026-12-02 ひびき）。
   A1・A2 は「絵 ↔ 語」、B1 からは「英語の説明 ↔ 語」で覚える。
   方針：翻訳で覚えない。はじめは絵（絵文字）→英語、慣れたら英語の説明・英文で。日本語（m）は「ヒント」を押した時だけ出す。
   level.can：CEFR の「できること」（Can-do）。
   unit.kind
     vocab: words [英語, 日本語ヒント, 大事さ(1〜3), 絵, 英語の説明]、sentences { s: 英文, m: ヒント, blank: 穴の語, opts: 4択, star }
     spell: words [正しいつづり, 日本語ヒント, 大事さ, よくある間違い...]
     read:  text 記事、gloss [語, 日本語ヒント, 大事さ, 英語の説明]（本文でタップすると説明）、qs { q, a, bad[], star }（英語で内容を問う）
     roots: list  [部品, 日本語ヒント, 例, 大事さ, 英語の意味]
     build: list  [語, 部品[], 部品の意味（日本語）, 日本語ヒント, 大事さ, 部品の意味（英語）, 英語の説明]
   subject.credits：単位。科目の島をすべて 80% 以上で合格すると単位がとれる。soon: true は準備中。level.cefr：CEFR の段階、track：専門課程。 */
(window.LANG_PACKS = window.LANG_PACKS || {}).en = {
  id: 'en', name: '英語', self: 'English', ui: 'en',
  // ストーリーの登場人物（e：絵、pitch：声の高さ）。オリジナルの人物
  cast: { M: { e: '👩🏻', name: 'Mina', pitch: 1.15, side: 'me' }, J: { e: '🧑🏼', name: 'Jake', pitch: 0.8 }, O: { e: '👮🏽', name: 'Officer', pitch: 0.9 },
    N: { e: '👩🏾‍⚕️', name: 'Nurse', pitch: 1.05 }, D: { e: '🧑🏻‍⚕️', name: 'Dr. Lee', pitch: 0.95 }, P: { e: '🧑🏽‍🔬', name: 'Pharmacist', pitch: 1.0 }, B: { e: '👩🏻‍💼', name: 'Ms. Chen', pitch: 1.1 },
    C: { e: '🧑🏾‍🍳', name: 'Carlos', pitch: 0.85 } },
  promise: '2年で、ゼロから B2 へ。英語で考えて、自分で学び続けられる力を。', promiseT: 'Zero to B2 in two years. Think in English, and keep learning on your own.', tts: 'en-US', start: 'S4',
  // 英語学科（Department of English）。アメリカ式：秋・春の2学期、1学期 18 単位まで申請（2026-12-02 ひびき）
  // 科目の cat：req 専攻必須 / maj 専攻選択 / gen 教養。hard：Honors（むずかしい専攻科目）
  // アメリカの教育制度に従う（2026-12-02 ひびき）：準学士（2年）60、学士（4年）120。期限どおりは 15 単位×学期、12 がフルタイムの最低、18 まで。卒業は単位と分野の条件だけ（出口のテストなし。B2 チェックは任意の目安）。数字は分野ごとの最低単位、any はどの分野でもよい分
  // 名門大学を参考に（2026-12-02）：1年に全員 Writing 101（Harvard・Stanford）、コア読書 I→II（Columbia Core）、Speaking & Presenting 201（Stanford PWR 2）、
  // 3年 Junior Paper → 4年 卒業研究（Princeton）、AI チュートリアル（Oxford）。core: true は学位の必修（準備中の科目は条件から外す）。
  // 教養は4分野（area：arts 芸術と物語 / society 社会と経済 / science 科学と技術 / culture 文化と世界）。学士は各分野1科目（Harvard Gen Ed）
  dept: '英語学科', deptT: 'Department of English',
  // 学校について（2026-12-02 ひびき：標語は「人をつなげる」こと。Lux et Nexus＝光とつながり）
  about: { motto: 'Lux et Nexus', mottoJ: '光と、つながり', mottoJT: 'Light and connection',
    vision: '言葉の光で、人と人がつながる世界。だれもが自分の力で、世界の人とつながれる未来。',
    visionT: 'A world where the light of language connects people, and anyone can reach the world on their own.',
    mission: 'とわな大学は、ゼロから2年で B2 に届く学びを通して、英語で考え、自分で判断し、世界の人とつながって働ける学び手を育てる。',
    missionT: 'Towana University helps learners go from zero to B2 in two years, so they can think in English, judge for themselves, and connect and work with people around the world.' },
  degrees: [
    { id: 'aa', title: '準学士（英語）', titleT: 'Associate of Arts in English', after: 4, total: 60, req: 33, maj: 12, gen: 9, core: ['w101', 'a1r', 'b1ge', 'sp201'] },
    { id: 'ba', title: '学士（英語）', titleT: 'Bachelor of Arts in English', after: 8, total: 120, req: 60, maj: 30, gen: 18, core: ['w101', 'a1r', 'b1ge', 'sp201', 'c2w', 'g1'], areas: ['arts', 'society', 'science', 'culture'] }
  ],
  levels: [
    { id: 'S1', title: '1年 秋学期', titleT: 'Freshman · Fall', cefr: 'A1', life: '旅行のあいさつ・買い物ができる', lifeT: 'greet people and shop when you travel', can: '身のまわりのものや、ごく簡単な文がわかる', canT: 'understand everyday things and very simple sentences',
      // 週のテーマ：科目をこえて同じテーマ・同じ語で学ぶ（語彙・文法・書く・読む・ストーリーがつながる）。科目の中の順番は守る
      weeks: [
        { theme: 'こんにちは、シアトル', themeT: 'Hello, Seattle', icon: '👋', units: ['ep1', 'a1fam', 'g1be', 'wcap', 'prl'] },
        { theme: '食べものとカフェ', themeT: 'Food and the cafe', icon: '☕', units: ['a1food', 'g1art', 'wpunc', 'pbv'] },
        { theme: 'わたしのもの、わたしの毎日', themeT: 'My things, my day', icon: '👜', units: ['a1life', 'a1verb', 'g1pres', 'ep2', 'cr1', 'pvow'] },
        { theme: '好きなこと', themeT: 'What I like', icon: '🎨', units: ['a1cloth', 'a1nat', 'g1neg', 'wjoin', 'cr2'] },
        { theme: '時間と予定', themeT: 'Time and plans', icon: '🕖', units: ['a1time', 'a1wx', 'g1can', 'ep3', 'word'] },
        { theme: '新しい家', themeT: 'A new home', icon: '🏠', units: ['a1town', 'g1there', 'cr3', 'sp0'] }
      ], subjects: [
      { id: 'a1v', title: '基礎語彙 I', titleT: 'Core vocabulary I', credits: 3, cat: 'req', goals: [['Talk about people and family', ['a1fam']], ['Name foods and everyday things', ['a1food', 'a1life']], ['Name actions, clothes and colors', ['a1verb', 'a1cloth']], ['Talk about time and weather', ['a1time', 'a1wx']], ['Name places in town and in nature', ['a1town', 'a1nat']]], units: [
        { id: 'a1fam', title: '人と家族', titleT: 'People and family', icon: '👪', kind: 'vocab',
          words: [
            ['mother', '母', 3, '👩', 'a woman who has a child'],
            ['father', '父', 3, '👨', 'a man who has a child'],
            ['sister', '姉妹', 3, '👧', 'a girl or woman with the same parents as you'],
            ['brother', '兄弟', 3, '👦', 'a boy or man with the same parents as you'],
            ['baby', '赤ちゃん', 2, '👶', 'a very young child'],
            ['child', '子ども', 2, '🧒', 'a young boy or girl'],
            ['friend', '友だち', 3, '🤝', 'a person you know and like'],
            ['teacher', '先生', 2, '🧑‍🏫', 'a person who helps people learn'],
            ['family', '家族', 3, '👪', 'parents and children together'],
            ['name', '名前', 3, '🏷️', 'what people call you']
          ],
          sentences: [
            { s: 'This is my mother.', m: 'こちらは母です。', blank: 'mother', opts: ['mother', 'bread', 'car', 'morning'], star: 3 },
            { s: 'I have one brother and two sisters.', m: '兄弟が1人と姉妹が2人います。', blank: 'brother', opts: ['brother', 'apple', 'clock', 'week'], star: 3 },
            { s: 'My friend is a teacher.', m: '友だちは先生です。', blank: 'teacher', opts: ['teacher', 'door', 'water', 'night'], star: 2 }
          ] },
        { id: 'a1food', title: '食べもの', titleT: 'Food', icon: '🍎', kind: 'vocab', scene: { titleT: 'At the cafe', title: 'At the cafe', icon: '☕', lines: [['C', 'Good morning! What can I get you?'], ['M', 'A coffee, please. And some bread.'], ['C', 'Sure. Milk in your coffee?'], ['M', 'Yes, please. Can I have some water too?'], ['C', 'Of course. Here you go. Have a nice day!']] },
          words: [
            ['apple', 'りんご', 3, '🍎', 'a round red or green fruit'], ['bread', 'パン', 3, '🍞', 'a food made from flour, often eaten at breakfast'],
            ['water', '水', 3, '💧', 'a clear drink with no taste'], ['coffee', 'コーヒー', 2, '☕', 'a hot brown drink that helps you wake up'],
            ['rice', 'ごはん・米', 3, '🍚', 'small white grains, a main food in Asia'], ['egg', '卵', 2, '🥚', 'a round food that comes from a chicken'],
            ['milk', '牛乳', 2, '🥛', 'a white drink that comes from cows'], ['fish', '魚', 2, '🐟', 'an animal that lives in water'],
            ['noodles', '麺', 2, '🍜', 'long thin food, often eaten in soup'], ['cake', 'ケーキ', 1, '🍰', 'a sweet food for birthdays']
          ],
          sentences: [
            { s: 'I drink coffee every morning.', m: '毎朝コーヒーを飲みます。', blank: 'coffee', opts: ['coffee', 'bread', 'rice', 'egg'], star: 3 },
            { s: 'She eats an apple.', m: '彼女はりんごを食べます。', blank: 'eats', opts: ['eats', 'drinks', 'reads', 'sleeps'], star: 3 },
            { s: 'Can I have some water?', m: 'お水をもらえますか？', blank: 'water', opts: ['water', 'rice', 'bread', 'cake'], star: 2 }
          ] },
        { id: 'a1life', title: '毎日のもの', titleT: 'Everyday things', icon: '🏠', kind: 'vocab', scene: { titleT: 'Where is my key?', title: 'Where is my key?', icon: '🔑', lines: [['M', 'Jake, where is my key?'], ['J', 'Is it in your bag?'], ['M', 'No. My phone is in my bag, but not my key.'], ['J', 'Look! It is on the chair, next to the door.'], ['M', 'Thank you!']] },
          words: [
            ['house', '家', 3, '🏠', 'a building where people live'], ['car', '車', 3, '🚗', 'a machine with four wheels that you drive'],
            ['book', '本', 3, '📕', 'something with pages that you read'], ['phone', '電話', 3, '📱', 'you use it to call people'],
            ['bed', 'ベッド', 2, '🛏️', 'you sleep on it'], ['door', 'ドア', 2, '🚪', 'you open it to go into a room'],
            ['bag', 'かばん', 2, '👜', 'you carry things in it'], ['clock', '時計', 2, '🕰️', 'it shows the time on a wall'],
            ['key', '鍵', 2, '🔑', 'you use it to open a lock'], ['chair', 'いす', 2, '🪑', 'you sit on it']
          ],
          sentences: [
            { s: 'I read a book in bed.', m: 'ベッドで本を読みます。', blank: 'read', opts: ['read', 'eat', 'drink', 'drive'], star: 3 },
            { s: 'Where is my phone?', m: '私の電話はどこ？', blank: 'Where', opts: ['Where', 'What', 'Who', 'When'], star: 3 },
            { s: 'Please open the door.', m: 'ドアを開けてください。', blank: 'open', opts: ['open', 'eat', 'sleep', 'read'], star: 2 }
          ] },
        { id: 'a1verb', title: '毎日すること', titleT: 'Everyday actions', icon: '🏃', kind: 'vocab',
          words: [
            ['eat', '食べる', 3, '🍴', 'to put food in your mouth'],
            ['drink', '飲む', 3, '🍹', 'to take water, milk or coffee into your mouth'],
            ['sleep', '眠る', 3, '😴', 'to rest at night with your eyes closed'],
            ['walk', '歩く', 3, '🚶', 'to move on your feet'],
            ['run', '走る', 2, '🏃', 'to move very fast on your feet'],
            ['read', '読む', 3, '📖', 'to look at words and understand them'],
            ['write', '書く', 3, '✍️', 'to make words with a pen'],
            ['cook', '料理する', 2, '🍳', 'to make food hot and ready to eat'],
            ['buy', '買う', 3, '🛍️', 'to get something for money'],
            ['listen', '聞く', 2, '👂', 'to hear something on purpose']
          ],
          sentences: [
            { s: 'I walk to work every day.', m: '毎日歩いて仕事に行きます。', blank: 'walk', opts: ['walk', 'sleep', 'cook', 'drink'], star: 3 },
            { s: 'She cooks dinner at night.', m: '彼女は夜に夕食を作ります。', blank: 'cooks', opts: ['cooks', 'sleeps', 'drinks', 'reads'], star: 2 },
            { s: 'Do you read books?', m: '本を読みますか？', blank: 'read', opts: ['read', 'eat', 'run', 'buy'], star: 2 }
          ] },
        { id: 'a1cloth', title: '服と色', titleT: 'Clothes and colors', icon: '👕', kind: 'vocab',
          words: [
            ['shirt', 'シャツ', 3, '👕', 'you wear it on the top of your body'],
            ['shoes', '靴', 3, '👟', 'you wear them on your feet'],
            ['jacket', '上着', 2, '🧥', 'you wear it over your shirt when it is cool'],
            ['hat', '帽子', 2, '👒', 'you wear it on your head'],
            ['pants', 'ズボン', 2, '👖', 'you wear them on your legs'],
            ['red', '赤', 3, '🟥', 'the color of an apple or a fire truck'],
            ['blue', '青', 3, '🟦', 'the color of the sky on a sunny day'],
            ['green', '緑', 2, '🟩', 'the color of grass and leaves'],
            ['black', '黒', 2, '⬛', 'the color of the night sky'],
            ['white', '白', 2, '⬜', 'the color of snow and milk']
          ],
          sentences: [
            { s: 'I like your red shirt.', m: 'あなたの赤いシャツ、いいね。', blank: 'shirt', opts: ['shirt', 'bus', 'egg', 'rain'], star: 3 },
            { s: 'These shoes are new.', m: 'この靴は新しいです。', blank: 'shoes', opts: ['shoes', 'pants', 'hats', 'eggs'], star: 2 },
            { s: 'Wear a jacket. It is cool outside.', m: '上着を着て。外は涼しいよ。', blank: 'jacket', opts: ['jacket', 'apple', 'phone', 'clock'], star: 2 }
          ] },
        { id: 'a1nat', title: '動物と自然', titleT: 'Animals and nature', icon: '🐾', kind: 'vocab',
          words: [
            ['dog', '犬', 3, '🐕', 'an animal that people keep; it says “woof”'],
            ['cat', '猫', 3, '🐈', 'a small animal that people keep; it says “meow”'],
            ['bird', '鳥', 2, '🐦', 'an animal that can fly'],
            ['tree', '木', 2, '🌲', 'a tall plant with leaves'],
            ['flower', '花', 2, '🌸', 'a pretty part of a plant with colors'],
            ['sea', '海', 2, '🌊', 'a lot of salt water'],
            ['river', '川', 2, '🏞️', 'water that moves across the land'],
            ['mountain', '山', 2, '⛰️', 'a very high hill'],
            ['sky', '空', 2, '🌌', 'the space above you outside'],
            ['moon', '月', 1, '🌕', 'you see it in the sky at night']
          ],
          sentences: [
            { s: 'My dog likes the park.', m: 'うちの犬は公園が好きです。', blank: 'dog', opts: ['dog', 'sea', 'moon', 'shirt'], star: 3 },
            { s: 'There is a bird in the tree.', m: '木に鳥がいます。', blank: 'bird', opts: ['bird', 'river', 'shoe', 'mountain'], star: 2 },
            { s: 'We swim in the sea in summer.', m: '夏は海で泳ぎます。', blank: 'sea', opts: ['sea', 'sky', 'tree', 'cat'], star: 2 }
          ] },
        { id: 'a1time', title: '数と時間', titleT: 'Numbers and time', icon: '🕖', kind: 'vocab', scene: { titleT: 'See you tomorrow', title: 'See you tomorrow', icon: '🕖', lines: [['J', 'What time is the meeting tomorrow?'], ['M', 'At ten in the morning.'], ['J', 'OK. I work at night this week.'], ['M', 'No problem. See you tomorrow at ten!']] },
          words: [
            ['one', '1', 3, '1', 'the first number'], ['two', '2', 3, '2', 'one more than one'], ['three', '3', 2, '3', 'one more than two'],
            ['ten', '10', 2, '10', 'the number of fingers on two hands'], ['hundred', '100', 2, '100', 'ten times ten'],
            ['morning', '朝', 3, '🌅', 'the early part of the day'], ['night', '夜', 3, '🌙', 'the dark time when people sleep'],
            ['today', '今日', 3, '📍', 'this day'], ['tomorrow', '明日', 3, '⏭️', 'the day after today'], ['week', '週', 2, '🗓️', 'seven days']
          ],
          sentences: [
            { s: 'I get up at seven in the morning.', m: '朝7時に起きます。', blank: 'morning', opts: ['morning', 'night', 'week', 'today'], star: 3 },
            { s: 'See you tomorrow!', m: 'また明日！', blank: 'tomorrow', opts: ['tomorrow', 'morning', 'week', 'hundred'], star: 3 },
            { s: 'There are seven days in a week.', m: '1週間は7日です。', blank: 'week', opts: ['week', 'night', 'morning', 'today'], star: 2 }
          ] },
        { id: 'a1wx', title: '天気と気持ち', titleT: 'Weather and feelings', icon: '🌦️', kind: 'vocab',
          words: [
            ['hot', '暑い', 3, '🥵', 'very warm; 90°F is hot'],
            ['warm', '暖かい', 2, '🌤️', 'a little hot, nice; about 70°F'],
            ['rain', '雨', 3, '🌧️', 'water that falls from the sky'],
            ['sunny', '晴れた', 3, '☀️', 'with a lot of sun'],
            ['cloudy', 'くもりの', 2, '☁️', 'with a lot of clouds in the sky'],
            ['snow', '雪', 2, '❄️', 'soft white ice that falls when it is very cold'],
            ['wind', '風', 2, '💨', 'air that moves fast'],
            ['happy', 'うれしい', 3, '😊', 'feeling good'],
            ['sad', '悲しい', 3, '😢', 'feeling bad; you may cry'],
            ['angry', '怒った', 2, '😠', 'feeling very upset with someone']
          ],
          sentences: [
            { s: 'It is hot today. It is 95°F!', m: '今日は暑い。95°F（35℃）だ！', blank: 'hot', opts: ['hot', 'snow', 'happy', 'wind'], star: 3 },
            { s: 'I am sad. My cat is sick.', m: '悲しい。猫が病気なんだ。', blank: 'sad', opts: ['sad', 'sunny', 'warm', 'wind'], star: 2 },
            { s: 'It is sunny and 75°F.', m: '晴れて75°F（24℃）です。', blank: 'sunny', opts: ['sunny', 'sad', 'angry', 'snow'], star: 2 }
          ] },
        { id: 'a1town', title: '町の中', titleT: 'Around town', icon: '🏙️', kind: 'vocab',
          words: [
            ['station', '駅', 3, '🚉', 'a place where trains stop'],
            ['bank', '銀行', 3, '🏦', 'a place that keeps your money'],
            ['store', '店', 3, '🏪', 'a place where you buy things'],
            ['park', '公園', 3, '🌳', 'a place with grass and trees in a town'],
            ['school', '学校', 3, '🏫', 'a place where children learn'],
            ['hotel', 'ホテル', 2, '🏨', 'a building where you pay to sleep when you travel'],
            ['restaurant', 'レストラン', 2, '🍽️', 'a place where you buy and eat a meal'],
            ['street', '通り', 2, '🚏', 'a road in a town, with houses and stores'],
            ['bus', 'バス', 3, '🚌', 'a big car that takes many people'],
            ['map', '地図', 2, '🗺️', 'a picture that shows where places are']
          ],
          sentences: [
            { s: 'Where is the station?', m: '駅はどこですか？', blank: 'station', opts: ['station', 'shirt', 'sister', 'moon'], star: 3 },
            { s: 'The bank is next to the park.', m: '銀行は公園のとなりです。', blank: 'bank', opts: ['bank', 'bird', 'baby', 'rain'], star: 2 },
            { s: 'I take the bus to school.', m: 'バスで学校に行きます。', blank: 'bus', opts: ['bus', 'hat', 'dog', 'snow'], star: 2 }
          ] }
      ] },
      { id: 'a1s', title: 'つづり I', titleT: 'Spelling I', credits: 3, cat: 'maj', goals: [['Spell common tricky words', ['sp0']]], units: [
        { id: 'sp0', title: 'よく使う語のつづり', titleT: 'Spelling common words', icon: '✏️', kind: 'spell',
          words: [
            ['friend', '友だち', 3, 'frend', 'freind', 'friand'], ['because', 'なぜなら', 3, 'becuase', 'becose', 'beacause'],
            ['people', '人々', 3, 'poeple', 'peaple', 'pepole'], ['Wednesday', '水曜日', 2, 'Wensday', 'Wednsday', 'Wendesday'],
            ['February', '2月', 2, 'Febuary', 'Februery', 'Febrary'], ['beautiful', '美しい', 3, 'beautifull', 'beatiful', 'beutiful'],
            ['would', '〜だろう', 3, 'woud', 'wuold', 'whould'], ['different', '違う', 3, 'diffrent', 'diferent', 'differant'],
            ['tomorrow', '明日', 3, 'tommorow', 'tomorow', 'tommorrow'], ['until', '〜まで', 2, 'untill', 'untl', 'intil']
          ] }
      ] },
      // 文法：ルールは英語の例文で見せる（*語* が大事なところ）。items [正しい文, よくあるまちがい, 大事な語, 大事さ, 穴うめの選択肢（なければ set）]
      { id: 'a1g', title: '基礎文法 I', titleT: 'Basic grammar I', credits: 3, cat: 'req', goals: [['Use am, is, are', ['g1be']], ['Use a, an and plurals', ['g1art']], ['Use the present simple (works, goes)', ['g1pres']], ['Make negatives and questions (don\'t, can)', ['g1neg', 'g1can']], ['Say what there is', ['g1there']]], units: [
        { id: 'g1be', title: 'am・is・are', titleT: 'I am, you are', icon: '👋', kind: 'grammar', scene: { titleT: 'Nice to meet you', title: 'Nice to meet you', icon: '👋', lines: [['J', 'Hi! I am Jake. Are you new?'], ['M', 'Yes, I am. I am Mina. Nice to meet you.'], ['J', 'Nice to meet you too. Is this your first week?'], ['M', 'Yes, it is. Everyone is very kind.']] }, set: ['am', 'is', 'are'],
          rule: ['I *am* Mina.', 'You *are* kind.', 'He / She / It *is* here.', 'We / They *are* friends.'],
          ruleT: 'I → am · he, she, it → is · you, we, they → are',
          items: [
            ['I am a student.', 'I is a student.', 'am', 3], ['She is my sister.', 'She are my sister.', 'is', 3],
            ['They are from Seattle.', 'They is from Seattle.', 'are', 3], ['It is cold today.', 'It are cold today.', 'is', 3],
            ['You are late.', 'You am late.', 'are', 2], ['We are happy.', 'We is happy.', 'are', 2],
            ['My bag is red.', 'My bag are red.', 'is', 2], ['Tom and Ana are teachers.', 'Tom and Ana is teachers.', 'are', 2]
          ] },
        { id: 'g1art', title: 'a・an と複数', titleT: 'a, an, and plurals', icon: '🍎', kind: 'grammar', scene: { titleT: 'A shopping list', title: 'A shopping list', icon: '🛒', lines: [['M', 'I need an egg and some bread.'], ['J', 'Get two eggs. I want one too!'], ['M', 'OK. And an apple?'], ['J', 'Three apples, please. They are on sale.']] }, set: ['a', 'an'],
          rule: ['*a* book · *a* cat', '*an* apple · *an* egg', 'one dog → two *dogs*', 'one box → two *boxes*'],
          ruleT: 'a + consonant sound · an + vowel sound · two or more → -s / -es',
          items: [
            ['I have a dog.', 'I have an dog.', 'a', 3], ['She eats an apple.', 'She eats a apple.', 'an', 3],
            ['I want an egg.', 'I want a egg.', 'an', 2], ['It is an old book.', 'It is a old book.', 'an', 2],
            ['I have two cats.', 'I have two cat.', 'cats', 3, ['cat', 'cats', 'cates']],
            ['I need two boxes.', 'I need two boxs.', 'boxes', 2, ['box', 'boxs', 'boxes']],
            ['We have five classes today.', 'We have five class today.', 'classes', 2, ['class', 'classs', 'classes']],
            ['Two children play in the park.', 'Two childs play in the park.', 'children', 2, ['child', 'childs', 'children']],
            ['This is a university.', 'This is an university.', 'a', 1]
          ] },
        { id: 'g1pres', title: '現在形（works・goes）', titleT: 'I work, she works', icon: '☀️', kind: 'grammar', scene: { titleT: 'Every morning', title: 'Every morning', icon: '☀️', lines: [['J', 'What do you do every morning?'], ['M', 'I drink coffee and I read the news.'], ['J', 'My sister reads the news too. She works at a bank.'], ['M', 'Does she like her job?'], ['J', 'Yes, she loves it.']] },
          rule: ['I *work* at a cafe.', 'She *works* at a bank.', 'He *goes* to school.', 'It *has* a long name.'],
          ruleT: 'he, she, it → add -s (works, goes, has)',
          items: [
            ['She works at a bank.', 'She work at a bank.', 'works', 3, ['work', 'works', 'working']],
            ['I live in Seoul.', 'I lives in Seoul.', 'live', 3, ['live', 'lives', 'living']],
            ['He goes to school by bus.', 'He go to school by bus.', 'goes', 3, ['go', 'goes', 'gos']],
            ['She has a big family.', 'She have a big family.', 'has', 3, ['have', 'has', 'haves']],
            ['My father drinks coffee.', 'My father drink coffee.', 'drinks', 2, ['drink', 'drinks', 'drinking']],
            ['They play soccer on Sunday.', 'They plays soccer on Sunday.', 'play', 2, ['play', 'plays', 'playing']],
            ['Mina studies English.', 'Mina study English.', 'studies', 2, ['study', 'studys', 'studies']],
            ['We eat lunch at noon.', 'We eats lunch at noon.', 'eat', 2, ['eat', 'eats', 'eating']]
          ] },
        { id: 'g1neg', title: "否定と疑問（don't・does）", titleT: "don't, doesn't, do you…?", icon: '❓', kind: 'grammar', scene: { titleT: 'Do you like spicy food?', title: 'Do you like spicy food?', icon: '🌶️', lines: [['J', 'Do you like spicy food?'], ['M', 'Yes, I do. Do you?'], ['J', 'No, I don\'t. My mom doesn\'t cook spicy food.'], ['M', 'Then let\'s eat noodles. They are not spicy.']] },
          rule: ["I *don't* eat meat.", "He *doesn't* drink coffee.", '*Do* you like tea?', '*Does* she work here?'],
          ruleT: "I, you, we, they → don't / Do …? · he, she, it → doesn't / Does …? · then the base verb",
          items: [
            ["I don't like milk.", "I doesn't like milk.", "don't", 3, ["don't", "doesn't", 'not']],
            ["She doesn't eat fish.", "She don't eat fish.", "doesn't", 3, ["don't", "doesn't", "isn't"]],
            ['Do you speak English?', 'Does you speak English?', 'Do', 3, ['Do', 'Does', 'Are']],
            ['Does he work here?', 'Do he work here?', 'Does', 3, ['Do', 'Does', 'Is']],
            ["He doesn't have a car.", "He doesn't has a car.", 'have', 2, ['have', 'has', 'having']],
            ['Does she live in Seattle?', 'Does she lives in Seattle?', 'live', 2, ['live', 'lives', 'living']],
            ["We don't watch TV.", 'We not watch TV.', "don't", 2, ["don't", "doesn't", 'not']],
            ['Where do you live?', 'Where you live?', 'do', 2, ['do', 'does', 'are']]
          ] },
        { id: 'g1can', title: 'can', titleT: 'I can swim', icon: '🏊', kind: 'grammar', scene: { titleT: 'Can you help me?', title: 'Can you help me?', icon: '🙋', lines: [['M', 'Excuse me. Can you help me?'], ['B', 'Sure. What can I do?'], ['M', 'I can\'t open this file.'], ['B', 'Let me see. Click here. Now you can open it.'], ['M', 'Oh! I can see it now. Thank you!']] },
          rule: ['I *can* swim.', 'She *can* speak Korean.', "He *can't* drive.", '*Can* you help me?'],
          ruleT: "can + base verb (no -s, no to) · can't = cannot",
          items: [
            ['I can swim.', 'I can swimming.', 'swim', 3, ['swim', 'swims', 'swimming']],
            ['She can speak three languages.', 'She cans speak three languages.', 'can', 3, ['can', 'cans', 'is']],
            ['He can drive a car.', 'He can to drive a car.', 'drive', 3, ['drive', 'drives', 'to drive']],
            ['Can you help me?', 'Do you can help me?', 'Can', 3, ['Can', 'Cans', 'Is']],
            ["I can't come today.", "I can't to come today.", 'come', 2, ['come', 'comes', 'to come']],
            ['Can she cook?', 'Can she cooks?', 'cook', 2, ['cook', 'cooks', 'cooking']],
            ['We can meet at six.', 'We can meeting at six.', 'meet', 2, ['meet', 'meets', 'meeting']],
            ['My cat can open the door.', 'My cat cans open the door.', 'can', 1, ['can', 'cans', 'is']]
          ] },
        { id: 'g1there', title: 'There is・There are', titleT: 'There is, there are', icon: '🏠', kind: 'grammar', scene: { titleT: 'My new apartment', title: 'My new apartment', icon: '🏠', lines: [['J', 'How is your new apartment?'], ['M', 'I like it. There is a big window, and there are two chairs.'], ['J', 'Is there a park near your house?'], ['M', 'Yes, there is. It is half a mile away.']] },
          rule: ['*There is* a cat on the bed.', '*There are* two books on the desk.', '*Is there* a bank near here?', "*There aren't* any chairs."],
          ruleT: 'one thing → there is · two or more → there are',
          items: [
            ['There is a park near my house.', 'There are a park near my house.', 'is', 3, ['is', 'are', 'am']],
            ['There are three bedrooms.', 'There is three bedrooms.', 'are', 3, ['is', 'are', 'be']],
            ['Is there a bank near here?', 'Are there a bank near here?', 'Is', 3, ['Is', 'Are', 'Do']],
            ['There are many people in the park.', 'There is many people in the park.', 'are', 2, ['is', 'are', 'am']],
            ['Are there any eggs?', 'Is there any eggs?', 'Are', 2, ['Is', 'Are', 'Do']],
            ["There isn't a TV in my room.", "There aren't a TV in my room.", "isn't", 2, ["isn't", "aren't", "don't"]],
            ['There is some water in the glass.', 'There are some water in the glass.', 'is', 1, ['is', 'are', 'am']]
          ] }
      ] },
      { id: 'a1st', title: 'ストーリー I（ミナ、シアトルへ）', titleT: 'Story I: Mina goes to Seattle', credits: 3, cat: 'req', goals: [['Understand what happens in each episode', ['ep1', 'ep2', 'ep3'], ['c']], ['Know the key words of the story', ['ep1', 'ep2', 'ep3'], ['w']]], units: [
        { id: 'ep1', title: '1話 シアトルに着く', titleT: 'Episode 1: Arriving in Seattle', icon: '🛬', kind: 'story', next: '…Where is Mina’s bag? (next episode)', nextT: '…Where is Mina’s bag? (next episode)',
          lines: [
            ['O', 'Hello. Can I see your passport, please?'],
            ['M', 'Yes. Here you are.'],
            ['O', 'Why are you visiting the United States?'],
            ['M', 'I am here to work. I start a new job on Monday.'],
            ['O', 'Welcome to Seattle. Have a nice day.'],
            ['M', 'Thank you! Oh no. Where is my bag?']
          ],
          gloss: [['passport', 'パスポート', 3, 'a small book that shows who you are when you travel'], ['visiting', '訪れている', 2, 'going to see a place or a person'], ['job', '仕事', 3, 'work that you do for money'], ['welcome', 'ようこそ', 3, 'a word you say when someone arrives'], ['bag', 'かばん', 3, 'a thing you carry your things in']],
          qs: [
            { q: 'Where is Mina?', a: 'At the airport in Seattle', bad: ['At a hotel in Tokyo', 'At her office', 'At a hospital'], star: 3 },
            { q: 'Why is Mina in the United States?', a: 'To work', bad: ['To study', 'To visit her family', 'To see a doctor'], star: 3 },
            { q: 'What is the problem at the end?', a: 'She cannot find her bag.', bad: ['She lost her passport.', 'She is late for work.', 'She is sick.'], star: 2 }
          ] },
        { id: 'ep2', title: '2話 なくしたかばん', titleT: 'Episode 2: The lost bag', icon: '🧳', kind: 'story',
          lines: [
            ['M', 'Excuse me. My bag is not here.'],
            ['J', 'Hi! Are you Mina? I am Jake, your new roommate.'],
            ['M', 'Nice to meet you, Jake. I can’t find my bag.'],
            ['J', 'What color is it?'],
            ['M', 'It is big and red.'],
            ['J', 'Look! Is that your bag over there?'],
            ['M', 'Yes! Thank you so much!'],
            ['J', 'Let’s go home. You must be hungry.']
          ],
          gloss: [['roommate', 'ルームメイト', 3, 'a person who shares a home with you'], ['find', '見つける', 3, 'to see something you were looking for'], ['color', '色', 3, 'red, blue and green are colors'], ['big', '大きい', 3, 'large; not small'], ['hungry', 'おなかがすいた', 3, 'wanting to eat']],
          qs: [
            { q: 'Who is Jake?', a: 'Mina’s new roommate', bad: ['A police officer', 'Mina’s brother', 'A doctor'], star: 3 },
            { q: 'What color is Mina’s bag?', a: 'Red', bad: ['Blue', 'Black', 'Green'], star: 3 },
            { q: 'Where do they go next?', a: 'Home', bad: ['To the hospital', 'To the office', 'To a hotel'], star: 2 }
          ] },
        { id: 'ep3', title: '3話 はじめての夜', titleT: 'Episode 3: The first night', icon: '🌙', kind: 'story', next: '…Is Mina OK? (next: Year 1, Term 2)', nextT: '…Is Mina OK? (next: Year 1, Term 2)',
          lines: [
            ['J', 'This is your room. The kitchen is downstairs.'],
            ['M', 'It is small, but I like it.'],
            ['J', 'Do you want some pizza?'],
            ['M', 'Yes, please. I am very hungry.'],
            ['J', 'Tomorrow is Sunday. What do you want to do?'],
            ['M', 'I want to see the city. Ouch! My head hurts.'],
            ['J', 'Are you OK? You look tired.']
          ],
          gloss: [['room', '部屋', 3, 'a part of a house with walls and a door'], ['kitchen', '台所', 3, 'the room where you cook'], ['downstairs', '下の階に', 2, 'on a lower floor'], ['tomorrow', '明日', 3, 'the day after today'], ['city', '街', 3, 'a big town'], ['hurts', '痛む', 3, 'feels pain'], ['tired', '疲れた', 3, 'needing rest or sleep']],
          qs: [
            { q: 'Where is the kitchen?', a: 'Downstairs', bad: ['Next to Mina’s room', 'Outside', 'Upstairs'], star: 3 },
            { q: 'What do they eat?', a: 'Pizza', bad: ['Rice', 'Noodles', 'Cake'], star: 2 },
            { q: 'How does Mina feel at the end?', a: 'Her head hurts.', bad: ['She is very happy.', 'She is cold.', 'She is not hungry.'], star: 3 }
          ] }
      ] },
      // Writing 101：書くための基本（大文字・句読点・つなぐ語・語順）。文法の島と同じしくみ。exact：大文字・小文字をそのまま選択肢に
      { id: 'w101', title: 'Writing 101：英語で書く', titleT: 'Writing 101: Writing in English', credits: 3, cat: 'req', goals: [['Use capital letters', ['wcap']], ['End sentences with . ? !', ['wpunc']], ['Join ideas with and, but, because', ['wjoin']], ['Put words in the right order', ['word']]], units: [
        { id: 'wcap', title: '大文字', titleT: 'Capital letters', icon: '🔠', kind: 'grammar', exact: true,
          rule: ['*I* live in *Seattle*.', '*My* friend *Tom* is from *Canada*.', 'We meet on *Monday* in *May*.'],
          ruleT: 'Capital letters for: the first word, I, names, places, languages, days, months',
          items: [
            ['My name is Ana.', 'my name is Ana.', 'My', 3, ['My', 'my']], ['I live in Seattle.', 'I live in seattle.', 'Seattle', 3, ['Seattle', 'seattle']],
            ['Tom and I are friends.', 'Tom and i are friends.', 'I', 3, ['I', 'i']], ['See you on Friday.', 'See you on friday.', 'Friday', 2, ['Friday', 'friday']],
            ['My birthday is in May.', 'My birthday is in may.', 'May', 2, ['May', 'may']], ['She speaks Korean and English.', 'She speaks korean and English.', 'Korean', 2, ['Korean', 'korean']],
            ['We go to the park on Sunday.', 'We go to the Park on Sunday.', 'park', 1, ['park', 'Park']]
          ] },
        { id: 'wpunc', title: 'ピリオドと？', titleT: 'Periods and question marks', icon: '❔', kind: 'grammar', exact: true,
          rule: ['I like tea*.*', 'Do you like tea*?*', 'Wow*!* It is beautiful.', 'I have a cat*,* a dog*,* and a bird.'],
          ruleT: 'A sentence ends with a period (.) · a question ends with ? · a strong feeling ends with ! · lists use commas',
          items: [
            ['Where do you live?', 'Where do you live.', 'live?', 3, ['live?', 'live.']], ['I am from Korea.', 'I am from Korea?', 'Korea.', 3, ['Korea.', 'Korea?']],
            ['Can you help me?', 'Can you help me.', 'me?', 3, ['me?', 'me.']], ['What a beautiful day!', 'What a beautiful day?', 'day!', 2, ['day!', 'day?']],
            ['I need milk, eggs, and bread.', 'I need milk eggs and bread.', 'milk, eggs,', 2, ['milk, eggs,', 'milk eggs']], ['How are you?', 'How are you.', 'you?', 2, ['you?', 'you.']]
          ] },
        { id: 'wjoin', title: 'and・but・because', titleT: 'and, but, because', icon: '🔗', kind: 'grammar',
          rule: ['I like tea *and* coffee.', "I like tea, *but* I don't like milk.", 'I am happy *because* it is Friday.'],
          ruleT: 'and → add · but → something different · because → the reason',
          items: [
            ["I like cats, but I don't like dogs.", "I like cats, because I don't like dogs.", 'but', 3, ['but', 'because']],
            ['I am tired because I work a lot.', 'I am tired but I work a lot.', 'because', 3, ['because', 'but']],
            ['She can sing and dance.', 'She can sing because dance.', 'and', 3, ['and', 'but', 'because']],
            ['I study English because I want to travel.', 'I study English but I want to travel.', 'because', 2, ['because', 'but']],
            ['He is rich, but he is not happy.', 'He is rich, because he is not happy.', 'but', 2, ['but', 'because']],
            ['I have a brother and a sister.', 'I have a brother because a sister.', 'and', 2, ['and', 'because']]
          ] },
        { id: 'word', title: '語の順番', titleT: 'Word order', icon: '🧩', kind: 'grammar',
          rule: ['a *red car*', 'I *always drink* tea.', 'I go to school *every day*.'],
          ruleT: 'color and size words go before the thing · always, often go before the action · time often goes at the end',
          items: [
            ['I have a red car.', 'I have a car red.', 'red car', 3, ['red car', 'car red']], ['She has long hair.', 'She has hair long.', 'long hair', 3, ['long hair', 'hair long']],
            ['I always drink coffee.', 'I drink always coffee.', 'always drink', 3, ['always drink', 'drink always']], ['He often plays tennis.', 'He plays often tennis.', 'often plays', 2, ['often plays', 'plays often']],
            ['I go to the gym every day.', 'I every day go to the gym.', 'go to the gym every day', 2, ['go to the gym every day', 'every day go to the gym']],
            ['It is a big house.', 'It is a house big.', 'big house', 2, ['big house', 'house big']]
          ] }
      ] },
      // 発音と聞き分け：ミニマルペア（1つの音だけちがう2語）。声がない端末は絵とつづりで。ルールのカードに口の形のコツ
      { id: 'a1p', title: '発音と聞き分け（r/l・b/v など）', titleT: 'Sounds: hear and say (r/l, b/v …)', credits: 3, cat: 'maj', goals: [['Hear and say r and l', ['prl']], ['Hear and say b/v and th/s', ['pbv']], ['Hear short and long vowels', ['pvow']]], units: [
        { id: 'prl', title: 'r と l', titleT: 'r and l', icon: '👅', kind: 'pairs',
          rule: ['*r*: round your lips. The tongue does not touch.', '*l*: the tongue touches behind your top teeth.', '*r*ight ➡️ · *l*ight 💡'],
          ruleT: 'r: the tongue touches nothing · l: the tongue touches behind the top teeth',
          pairs: [['right', 'light', '➡️', '💡', 3], ['rock', 'lock', '🪨', '🔒', 2], ['fry', 'fly', '🍳', '🪰', 2], ['grass', 'glass', '🌿', '🥛', 2], ['pray', 'play', '🙏', '🎮', 2]] },
        { id: 'pbv', title: 'b と v、th と s', titleT: 'b and v, th and s', icon: '👄', kind: 'pairs',
          rule: ['*b*: close both lips, then open.', '*v*: top teeth on your bottom lip.', '*th*: put your tongue between your teeth.'],
          ruleT: 'b: lips together · v: teeth on the lip · th: tongue between the teeth',
          pairs: [['best', 'vest', '🏆', '🦺', 3], ['boat', 'vote', '⛵', '🗳️', 2], ['ban', 'van', '🚫', '🚐', 2], ['think', 'sink', '🤔', '🚰', 3], ['mouth', 'mouse', '👄', '🐭', 2]] },
        { id: 'pvow', title: '短い音と長い音', titleT: 'Short and long vowels', icon: '🔊', kind: 'pairs',
          rule: ['sh*i*p 🚢 (short) · sh*ee*p 🐑 (long)', 'c*a*p 🧢 · c*u*p ☕', 'h*a*t 🎩 · h*o*t 🔥'],
          ruleT: 'Some words change with one vowel sound. Listen for short and long sounds.',
          pairs: [['ship', 'sheep', '🚢', '🐑', 3], ['cap', 'cup', '🧢', '☕', 2], ['hat', 'hot', '🎩', '🔥', 2], ['pan', 'pen', '🥘', '🖊️', 2], ['walk', 'work', '🚶', '💼', 3]] }
      ] },
      // Core Reading I：A1 のオリジナルの短い物語（思い出に残る、小さな出来事。2026-12-02 ひびき「思い出になるようなコンテンツも」）
      { id: 'a1r', title: 'Core Reading I（物語）', titleT: 'Core Reading I: Stories', credits: 3, cat: 'gen', goals: [['Understand short stories', ['cr1', 'cr2', 'cr3'], ['c']], ['Know the key words of the stories', ['cr1', 'cr2', 'cr3'], ['w']]], area: 'arts', core: true, units: [
        { id: 'cr1', title: '赤いかさ', titleT: 'The red umbrella', icon: '🌂', kind: 'read',
          text: 'Ana lives in Seattle. It rains a lot there. Every morning, Ana walks to the bus stop with her red umbrella. One cold morning, it is 45°F and very wet. An old man stands at the stop. He has no umbrella, and his hat is wet. Ana gives him her umbrella. “Thank you,” he says with a smile. The next week, the old man is at the stop again. He has two umbrellas, a red one and a blue one. “The blue one is for you,” he says. “I like the red one. Can I keep it?” Ana laughs. Now they talk every morning at the bus stop.',
          gloss: [
            ['umbrella', 'かさ', 3, 'a thing you hold over your head in the rain'], ['wet', 'ぬれた', 3, 'covered with water'],
            ['smile', '笑顔', 2, 'a happy look on your face'], ['keep', '持っておく', 2, 'to have something and not give it back'],
            ['laughs', '笑う', 2, 'makes a happy sound because something is funny']
          ],
          qs: [
            { q: 'Where does Ana live?', a: 'In Seattle', bad: ['In New York', 'In Seoul', 'In Tokyo'], star: 3 },
            { q: 'Why is the old man’s hat wet?', a: 'He has no umbrella.', bad: ['He likes water.', 'He swims every day.', 'Ana gives him water.'], star: 3 },
            { q: 'What does the man give Ana?', a: 'A blue umbrella', bad: ['A red umbrella', 'A hat', 'A bus ticket'], star: 2 },
            { q: 'What happens every morning now?', a: 'They talk at the bus stop.', bad: ['They take a taxi.', 'They never meet.', 'They buy umbrellas.'], star: 2 }
          ] },
        { id: 'cr2', title: 'となりの画家', titleT: 'The painter next door', icon: '🎨', kind: 'read',
          text: 'Leo is ten years old. His neighbor, Mrs. Park, is a painter. Every Saturday, she paints in her garden. She paints flowers, birds, and the sky. One Saturday, Leo watches her. “Can I try?” he asks. Mrs. Park gives him a brush and some paper. Leo paints a big yellow sun. It is not perfect, but it is happy. Mrs. Park puts his picture on her wall, next to her own paintings. “Every artist starts with one picture,” she says. Now Leo paints with her every Saturday.',
          gloss: [
            ['neighbor', '近所の人', 3, 'a person who lives next to you'], ['painter', '画家', 2, 'a person who makes pictures with paint'],
            ['brush', '筆', 2, 'a tool with hair at the end, for painting'], ['perfect', '完ぺきな', 2, 'with no mistakes'],
            ['artist', '芸術家', 3, 'a person who makes art'], ['wall', '壁', 2, 'the side of a room']
          ],
          qs: [
            { q: 'Who is Mrs. Park?', a: 'Leo’s neighbor, a painter', bad: ['Leo’s teacher', 'Leo’s mother', 'A doctor'], star: 3 },
            { q: 'What does Leo paint?', a: 'A big yellow sun', bad: ['A red bird', 'Blue flowers', 'Mrs. Park'], star: 3 },
            { q: 'Where does Mrs. Park put Leo’s picture?', a: 'On her wall', bad: ['In the trash', 'In a museum', 'On the bus'], star: 2 },
            { q: 'What does Mrs. Park say?', a: 'Every artist starts with one picture.', bad: ['Your picture is bad.', 'Please go home.', 'I do not like yellow.'], star: 2 }
          ] },
        { id: 'cr3', title: '本の中の手紙', titleT: 'The letter in the book', icon: '📚', kind: 'read',
          text: 'Mina finds an old book at the library. It is a book of poems. Inside the book, there is a small letter. It says: “To the next reader: This book helped me on a sad day. I hope it helps you too. Please write your own letter and leave it here.” Mina reads the poems. They are short and beautiful. That night, Mina writes a letter: “To the next reader: I am new in this city, and I am a little lonely. This book is my first friend here.” She puts her letter in the book and takes it back to the library.',
          gloss: [
            ['library', '図書館', 3, 'a place where you can borrow books'], ['poems', '詩', 2, 'short pieces of writing with a special sound and feeling'],
            ['reader', '読む人', 2, 'a person who reads'], ['hope', '願う', 2, 'to want something good to happen'],
            ['leave', '置いていく', 2, 'to put something in a place and go away'], ['lonely', 'さびしい', 3, 'sad because you are alone']
          ],
          qs: [
            { q: 'What does Mina find in the book?', a: 'A small letter', bad: ['Some money', 'A photo', 'A map'], star: 3 },
            { q: 'What kind of book is it?', a: 'A book of poems', bad: ['A cookbook', 'A dictionary', 'A math book'], star: 3 },
            { q: 'How does Mina feel in the new city?', a: 'A little lonely', bad: ['Very angry', 'Very busy', 'Bored'], star: 2 },
            { q: 'What does Mina do at the end?', a: 'She writes a letter and puts it in the book.', bad: ['She keeps the book.', 'She throws the letter away.', 'She buys the book.'], star: 2 }
          ] }
      ] }
    ] },
    { id: 'S2', title: '1年 春学期', titleT: 'Freshman · Spring', cefr: 'A2', life: 'アメリカに行っても、日常の会話で困らない', lifeT: 'get by in everyday conversation in America', can: '仕事やお金の身近な話で、よく使う表現がわかる', canT: 'understand common phrases about work and money', subjects: [
      { id: 'a2v', title: '基礎語彙 II（仕事とお金）', titleT: 'Core vocabulary II (work and money)', credits: 3, cat: 'req', units: [
        { id: 'work', title: '仕事の基本', titleT: 'Work basics', icon: '💼', kind: 'vocab',
          words: [
            ['deadline', '締め切り', 3, '⏰', 'the last time you can finish something'], ['schedule', '予定', 2, '📅', 'a plan of when things will happen'],
            ['meeting', '会議', 2, '👥', 'when people get together to talk about work'], ['colleague', '同僚', 2, '🤝', 'a person you work with'],
            ['manager', '上司・管理者', 2, '👔', 'the person who leads a team'], ['report', '報告書', 3, '📄', 'a document that gives information about something'],
            ['confirm', '確認する', 3, '✅', 'to say that something is true or will happen'], ['available', '都合がつく', 3, '🟢', 'free to meet or talk; ready to use'],
            ['attach', '添付する', 2, '📎', 'to add a file to an email'], ['postpone', '延期する', 2, '⏸️', 'to move something to a later time']
          ],
          sentences: [
            { s: 'Please send me the report by Friday.', m: '金曜までに報告書を送ってください。', blank: 'by', opts: ['by', 'until', 'at', 'in'], star: 3 },
            { s: 'I am available on Tuesday afternoon.', m: '火曜の午後なら空いています。', blank: 'available', opts: ['available', 'capable', 'valuable', 'reliable'], star: 3 },
            { s: 'Could you confirm the meeting time?', m: '会議の時間を確認していただけますか？', blank: 'confirm', opts: ['confirm', 'conform', 'confine', 'concern'], star: 2 }
          ] },
        { id: 'money', title: '数字とお金', titleT: 'Numbers and money', icon: '💴', kind: 'vocab',
          words: [
            ['revenue', '売上', 3, '💵', 'all the money a company gets from selling'], ['profit', '利益', 3, '💰', 'the money left after paying all costs'],
            ['loss', '損失', 3, '📉', 'money you lose'], ['cost', '費用', 2, '🏷️', 'the money you must pay for something'],
            ['budget', '予算', 2, '🧮', 'a plan for how much money you can spend'], ['increase', '増える', 3, '⬆️', 'to become bigger'],
            ['decrease', '減る', 3, '⬇️', 'to become smaller'], ['average', '平均', 2, '⚖️', 'the usual or middle amount'],
            ['double', '2倍になる', 2, '×2', 'to become two times bigger'], ['quarter', '四半期', 3, '¼', 'three months of the year']
          ],
          sentences: [
            { s: 'Sales increased by 5 percent this year.', m: '今年、売上は5%増えた。', blank: 'by', opts: ['by', 'to', 'at', 'for'], star: 3 },
            { s: 'The company reported a loss last quarter.', m: 'その会社は前四半期に損失を出した。', blank: 'loss', opts: ['loss', 'lose', 'lost', 'losing'], star: 3 },
            { s: 'We must stay within the budget.', m: '予算内に収めなければならない。', blank: 'within', opts: ['within', 'among', 'between', 'beside'], star: 2 }
          ] }
      ] },
      { id: 'a2s', title: 'つづり II', titleT: 'Spelling II', credits: 3, cat: 'maj', units: [
        { id: 'sp1', title: 'よく間違えるつづり 1', titleT: 'Tricky spellings 1', icon: '📝', kind: 'spell',
          words: [
            ['receive', '受け取る', 3, 'recieve', 'receve', 'recive'], ['necessary', '必要な', 3, 'neccessary', 'necesary', 'neccesary'],
            ['separate', '分ける', 3, 'seperate', 'separete', 'saparate'], ['definitely', '確かに', 3, 'definately', 'definitly', 'defenitely'],
            ['business', '仕事・事業', 3, 'buisness', 'busness', 'bussiness'], ['schedule', '予定', 2, 'schedual', 'shedule', 'scedule'],
            ['believe', '信じる', 2, 'beleive', 'belive', 'beleave'], ['address', '住所', 2, 'adress', 'addres', 'addresss'],
            ['calendar', 'カレンダー', 2, 'calender', 'calandar', 'callendar'], ['beginning', '始まり', 2, 'begining', 'beggining', 'beginnig']
          ] }
      ] },
      { id: 'a2g', title: '基礎文法 II', titleT: 'Basic grammar II', credits: 3, cat: 'req', soon: true },
      { id: 'a2st', title: 'ストーリー II（ミナ、体をこわす）', titleT: 'Story II: Mina gets sick', credits: 3, cat: 'req', units: [
        { id: 'ep4', title: '4話 熱が出た', titleT: 'Episode 4: Feeling sick', icon: '🤒', kind: 'story',
          lines: [
            ['J', 'Good morning, Mina. How are you feeling?'],
            ['M', 'Not good. I have a headache and a sore throat.'],
            ['J', 'Do you have a fever?'],
            ['M', 'I think so. I feel hot, and my whole body aches.'],
            ['J', 'You should see a doctor. There is a clinic near here.'],
            ['M', 'But I don’t have an appointment.'],
            ['J', 'It is a walk-in clinic. You don’t need one. I will take you.']
          ],
          gloss: [['headache', '頭痛', 3, 'a pain in your head'], ['sore', '痛い', 3, 'painful'], ['throat', 'のど', 3, 'the inside of your neck'], ['fever', '熱', 3, 'a body temperature that is higher than normal'], ['aches', 'うずく', 2, 'feels a dull pain'], ['clinic', '診療所', 3, 'a small place where doctors see patients'], ['appointment', '予約', 3, 'a set time to meet someone'], ['walk-in', '予約なしの', 2, 'you can go without an appointment']],
          qs: [
            { q: 'What is wrong with Mina?', a: 'She has a headache and a sore throat.', bad: ['She broke her leg.', 'She lost her bag again.', 'She is just hungry.'], star: 3 },
            { q: 'Why can Mina go without an appointment?', a: 'It is a walk-in clinic.', bad: ['Jake is a doctor.', 'It is Sunday.', 'The clinic is closed.'], star: 3 },
            { q: 'Who will take Mina to the clinic?', a: 'Jake', bad: ['A taxi driver', 'Her boss', 'Nobody'], star: 2 }
          ] },
        { id: 'ep5', title: '5話 診療所で', titleT: 'Episode 5: At the clinic', icon: '🏥', kind: 'story',
          lines: [
            ['N', 'Hi. Please fill out this form and show me your insurance card.'],
            ['M', 'Here is my card. I just moved here from Korea.'],
            ['D', 'So, what brings you in today?'],
            ['M', 'I have had a fever since last night, and my throat hurts when I swallow.'],
            ['D', 'Let me check. Open your mouth and say ah.'],
            ['D', 'It looks like a cold. Get some rest and drink plenty of water.'],
            ['M', 'Do I need any medicine?'],
            ['D', 'Here is a prescription. You can pick it up at the pharmacy.']
          ],
          gloss: [['form', '用紙', 3, 'a paper with spaces where you write information'], ['insurance', '保険', 3, 'a plan that pays your costs when something bad happens'], ['swallow', '飲みこむ', 2, 'to make food or drink go down your throat'], ['mouth', '口', 3, 'the part of your face you eat and speak with'], ['cold', 'かぜ', 3, 'a common illness with a runny nose and sore throat'], ['rest', '休み', 3, 'time when you relax or sleep'], ['plenty', 'たっぷり', 2, 'a lot'], ['medicine', '薬', 3, 'something you take to get better when you are sick'], ['prescription', '処方せん', 3, 'a doctor’s note that lets you get medicine'], ['pharmacy', '薬局', 3, 'a store that sells medicine']],
          qs: [
            { q: 'What does the nurse ask for?', a: 'An insurance card', bad: ['A passport', 'Money', 'A phone number'], star: 3 },
            { q: 'What does the doctor say Mina has?', a: 'A cold', bad: ['A broken arm', 'A bad tooth', 'Nothing at all'], star: 3 },
            { q: 'Where can Mina get her medicine?', a: 'At the pharmacy', bad: ['At the airport', 'At the clinic desk', 'At her office'], star: 3 }
          ] },
        { id: 'ep6', title: '6話 薬局で', titleT: 'Episode 6: At the pharmacy', icon: '💊', kind: 'story', next: '…What is the big problem at work? (next: Year 2)', nextT: '…What is the big problem at work? (next: Year 2)',
          lines: [
            ['P', 'Hi there. Are you picking up a prescription?'],
            ['M', 'Yes. The name is Mina Park.'],
            ['P', 'Here you go. Take one tablet three times a day, after meals.'],
            ['M', 'Will it make me sleepy?'],
            ['P', 'It might, so don’t drive after you take it.'],
            ['M', 'OK. I don’t have a car anyway.'],
            ['P', 'Feel better soon!'],
            ['B', 'Hello, Mina? This is Ms. Chen, your new boss. Can you come in early on Monday? We have a big problem.']
          ],
          gloss: [['tablet', '錠剤', 3, 'a small hard piece of medicine'], ['meals', '食事', 3, 'breakfast, lunch or dinner'], ['sleepy', '眠い', 3, 'wanting to sleep'], ['drive', '運転する', 3, 'to make a car move'], ['anyway', 'どっちみち', 2, 'used to say something is true in any case'], ['boss', '上司', 3, 'the person in charge of you at work'], ['early', '早く', 3, 'before the usual time'], ['problem', '問題', 3, 'something that is wrong and needs to be fixed']],
          qs: [
            { q: 'How often should Mina take the medicine?', a: 'Three times a day, after meals', bad: ['Once a week', 'Before every meal', 'Only at night'], star: 3 },
            { q: 'Why should Mina not drive after taking it?', a: 'It might make her sleepy.', bad: ['She lost her license.', 'The roads are closed.', 'Her car is broken.'], star: 3 },
            { q: 'Who calls Mina at the end?', a: 'Her new boss', bad: ['Jake', 'The doctor', 'Her mother'], star: 2 }
          ] }
      ] },
      { id: 'a2life', title: '生活英語（体・病院・薬局）', titleT: 'Everyday English: body, clinic, pharmacy', credits: 3, cat: 'gen', area: 'culture', units: [
        { id: 'body', title: '体', titleT: 'The body', icon: '🖐️', kind: 'vocab',
          words: [
            ['eye', '目', 3, '👁️', 'the part of your body you see with'], ['ear', '耳', 3, '👂', 'the part of your body you hear with'],
            ['nose', '鼻', 3, '👃', 'the part of your face you smell with'], ['mouth', '口', 3, '👄', 'the part of your face you eat and speak with'],
            ['tooth', '歯', 3, '🦷', 'one of the hard white things in your mouth'], ['hand', '手', 3, '✋', 'the part at the end of your arm'],
            ['arm', '腕', 3, '💪', 'the long part between your shoulder and your hand'], ['leg', '脚', 3, '🦵', 'the long part you stand and walk on'],
            ['foot', '足', 3, '🦶', 'the part at the end of your leg'], ['heart', '心臓', 2, '🫀', 'the organ that pumps blood']
          ],
          sentences: [
            { s: 'My tooth hurts.', m: '歯が痛い。', blank: 'tooth', opts: ['tooth', 'foot', 'heart', 'ear'], star: 3 },
            { s: 'Wash your hands before you eat.', m: '食べる前に手を洗って。', blank: 'hands', opts: ['hands', 'feet', 'eyes', 'ears'], star: 3 },
            { s: 'I broke my leg last year.', m: '去年、脚を骨折した。', blank: 'leg', opts: ['leg', 'ear', 'nose', 'tooth'], star: 2 }
          ] },
        { id: 'clinic', title: '病院と薬局', titleT: 'Clinic and pharmacy', icon: '🏥', kind: 'vocab',
          words: [
            ['doctor', '医者', 3, '🧑‍⚕️', 'a person whose job is to treat sick people'], ['nurse', '看護師', 3, '👩‍⚕️', 'a person who cares for sick people in a hospital'],
            ['hospital', '病院', 3, '🏥', 'a big building where sick people get care'], ['fever', '熱', 3, '🤒', 'a body temperature that is higher than normal'],
            ['cough', 'せき', 3, '😷', 'to push air out of your throat with a loud sound'], ['pain', '痛み', 3, '🤕', 'the feeling when part of your body hurts'],
            ['medicine', '薬', 3, '💊', 'something you take to get better when you are sick'], ['ambulance', '救急車', 2, '🚑', 'a car that takes sick or hurt people to hospital'],
            ['appointment', '予約', 3, '📅', 'a set time to meet someone'], ['allergy', 'アレルギー', 2, '🤧', 'when your body reacts badly to food, dust or medicine']
          ],
          sentences: [
            { s: 'Call an ambulance!', m: '救急車を呼んで！', blank: 'ambulance', opts: ['ambulance', 'nurse', 'fever', 'medicine'], star: 3 },
            { s: 'I need to make an appointment with the doctor.', m: '医者の予約をとらないと。', blank: 'appointment', opts: ['appointment', 'ambulance', 'allergy', 'fever'], star: 3 },
            { s: 'Take this medicine twice a day.', m: 'この薬を1日2回飲んで。', blank: 'medicine', opts: ['medicine', 'doctor', 'hospital', 'pain'], star: 3 }
          ] }
      ] },
      // 教養：アメリカの単位。アメリカでは実際にフィート・ポンド・°F を使う。体でわかる目安で「どれくらい？」をつかむ（2026-12-02 ひびき）
      { id: 'usu', title: '教養：アメリカの単位（どれくらい？）', titleT: 'Gen ed: US units, how much is that?', credits: 3, cat: 'gen', goals: [['Picture lengths in inches, feet and miles', ['uslen']], ['Picture weights and amounts in pounds, cups and gallons', ['uswt']], ['Read temperatures in °F', ['ustemp']]], area: 'science', units: [
        { id: 'uslen', title: '長さと身長', titleT: 'Length and height', icon: '📏', kind: 'vocab',
          words: [
            ['inch', 'インチ（約2.5cm）', 3, '📏', 'about 2.5 cm, about the width of your thumb'], ['feet', 'フィート（1フィート約30cm）', 3, '👣', 'one foot is 12 inches, about 30 cm; a tall man is about 6 feet'],
            ['yard', 'ヤード（約90cm）', 2, '🏈', '3 feet, about 90 cm, about one big step'], ['mile', 'マイル（約1.6km）', 3, '🛣️', 'about 1.6 km, about a 20-minute walk'],
            ['tall', '背が高い', 3, '🦒', 'high from the ground; we say “I am 5 feet 6 inches tall.”'], ['short', '短い・背が低い', 2, '🤏', 'not tall, or not long'],
            ['far', '遠い', 2, '🔭', 'a long way away'], ['near', '近い', 2, '📍', 'not far, close'],
            ['distance', '距離', 2, '↔️', 'how far it is from one place to another'], ['step', '一歩', 2, '👟', 'one move of your foot when you walk, about 2.5 feet']
          ],
          sentences: [
            { s: 'He is six feet tall.', m: '彼は身長6フィート（約183cm）です。', blank: 'feet', opts: ['feet', 'miles', 'pounds', 'cups'], star: 3 },
            { s: 'The station is one mile from here.', m: '駅はここから1マイル（歩いて20分ほど）です。', blank: 'mile', opts: ['mile', 'inch', 'pound', 'cup'], star: 3 },
            { s: 'My phone is six inches long.', m: '私の電話は長さ6インチ（約15cm）です。', blank: 'inches', opts: ['inches', 'miles', 'gallons', 'pounds'], star: 2 }
          ] },
        { id: 'uswt', title: '重さと量（料理も）', titleT: 'Weight and volume', icon: '⚖️', kind: 'vocab',
          words: [
            ['pound', 'ポンド（約450g）', 3, '🧈', 'about 450 g, about the weight of a loaf of bread'], ['ounce', 'オンス（約28g）', 2, '💌', 'about 28 g; a letter weighs about one ounce'],
            ['gallon', 'ガロン（約3.8L）', 3, '🪣', 'about 3.8 liters, a big bottle of milk in America'], ['cup', 'カップ（約240ml）', 3, '🥤', 'about 240 ml, used in recipes'],
            ['quart', 'クォート（約1L）', 1, '🧃', 'a quarter of a gallon, about one liter'], ['tablespoon', '大さじ', 2, '🥄', 'a big spoon for recipes, about 15 ml'],
            ['heavy', '重い', 2, '🏋️', 'weighing a lot'], ['light', '軽い', 2, '🪶', 'not heavy'],
            ['weigh', '重さがある・量る', 2, '⚖️', 'to be a certain weight, or to find out how heavy something is'], ['gas', 'ガソリン', 2, '⛽', 'fuel for a car; in America you buy it by the gallon']
          ],
          sentences: [
            { s: 'I weigh 150 pounds.', m: '私の体重は150ポンド（約68kg）です。', blank: 'pounds', opts: ['pounds', 'miles', 'cups', 'feet'], star: 3 },
            { s: 'Add two cups of milk.', m: '牛乳をカップ2杯入れてください。', blank: 'cups', opts: ['cups', 'miles', 'feet', 'inches'], star: 2 },
            { s: 'Gas is four dollars a gallon.', m: 'ガソリンは1ガロン4ドルです。', blank: 'gallon', opts: ['gallon', 'mile', 'foot', 'inch'], star: 2 }
          ] },
        { id: 'ustemp', title: '気温は °F で', titleT: 'Temperature in °F', icon: '🌡️', kind: 'read',
          text: 'In the United States, people use Fahrenheit (°F) for temperature. Here are some easy numbers to remember. Water starts to freeze at 32°F. A nice spring day is about 70°F, so 70 feels comfortable. 90°F is very hot, and 100°F is a heat wave. Your body is about 98.6°F, so a fever is 100°F or more. In the kitchen, people often bake cookies in the oven at 350°F. Here is a quick way to change Celsius to Fahrenheit: double it and add 30. For example, 20°C is about 70°F.',
          gloss: [
            ['Fahrenheit', '華氏', 3, 'the temperature scale used in the US (°F)'], ['temperature', '温度・気温', 3, 'how hot or cold something is'],
            ['freeze', '凍る', 3, 'to become ice'], ['comfortable', '快適な', 3, 'feeling nice, not too hot or too cold'],
            ['bake', '焼く', 2, 'to cook in an oven'], ['oven', 'オーブン', 2, 'a hot box in the kitchen for cooking']
          ],
          qs: [
            { q: 'At what temperature does water start to freeze?', a: '32°F', bad: ['0°F', '50°F', '70°F'], star: 3 },
            { q: 'Which temperature feels comfortable?', a: '70°F', bad: ['32°F', '100°F', '10°F'], star: 3 },
            { q: 'Your temperature is 101°F. What do you have?', a: 'A fever', bad: ['A cold room', 'Nothing, it is normal', 'A heat wave'], star: 2 },
            { q: 'What is a quick way to change °C to °F?', a: 'Double it and add 30.', bad: ['Add 100.', 'Cut it in half.', 'Take away 30.'], star: 2 }
          ] }
      ] },
      { id: 'a2r', title: '教養：アメリカの文化と歴史', titleT: 'Gen ed: American culture and history', credits: 3, cat: 'gen', area: 'culture', soon: true }
    ] },
    { id: 'S3', title: '2年 秋学期', titleT: 'Sophomore · Fall', cefr: 'B1', life: '英語の国で暮らせる（仕事はまだ少し大変）', lifeT: 'live in an English-speaking country (work is still a bit hard)', can: '仕事のメールや会議、市場の話の要点がわかる', canT: 'get the main points of work emails, meetings and market talk', subjects: [
      { id: 'b1v', title: 'ビジネス英語', titleT: 'Business English', credits: 3, cat: 'req', units: [
        { id: 'mail', title: '会議とメール', titleT: 'Meetings and email', icon: '✉️', kind: 'vocab',
          words: [
            ['agenda', '議題', 2, '📝', 'a list of things to talk about in a meeting'], ['proposal', '提案', 3, '💡', 'an idea or plan that you offer to others'],
            ['reply', '返信する', 2, '↩️', 'to answer a message'], ['inquiry', '問い合わせ', 2, '❓', 'a question asking for information'],
            ['follow up', '追って連絡する', 3, '🔁', 'to contact someone again later about something'], ['appreciate', '感謝する', 3, '🙏', 'to be thankful for something'],
            ['regarding', '〜に関して', 3, '👉', 'about; on the subject of'], ['reschedule', '予定を変える', 2, '🔄', 'to change the time of a plan'],
            ['summary', '要約', 2, '🗒️', 'a short version of something longer'], ['approve', '承認する', 3, '👍', 'to officially say yes to a plan']
          ],
          sentences: [
            { s: 'Thank you for your prompt reply.', m: '早速のご返信ありがとうございます。', blank: 'prompt', opts: ['prompt', 'late', 'slow', 'sudden'], star: 2 },
            { s: 'I will follow up with you next week.', m: '来週あらためてご連絡します。', blank: 'follow', opts: ['follow', 'fall', 'fill', 'feel'], star: 3 },
            { s: 'I am writing regarding your inquiry.', m: 'お問い合わせの件でご連絡しています。', blank: 'regarding', opts: ['regarding', 'regard', 'regarded', 'regards'], star: 3 }
          ] },
        { id: 'market', title: '株と市場', titleT: 'Stocks and markets', icon: '📈', kind: 'vocab',
          words: [
            ['stock', '株式', 3, '📊', 'a part of a company that people can buy'], ['share', '株・持ち分', 3, '🍰', 'one equal part of a company that you can own'],
            ['investor', '投資家', 3, '🧑‍💼', 'a person who puts money into something to make more money'], ['market', '市場', 2, '🏪', 'a place where people buy and sell'],
            ['dividend', '配当', 3, '💸', 'money a company pays to the people who own its shares'], ['volatile', '値動きが激しい', 2, '🎢', 'changing quickly and by a lot'],
            ['index', '指数', 2, '📋', 'a number that shows how a group of stocks is doing'], ['bull market', '上がり相場', 2, '🐂', 'a time when prices keep going up'],
            ['bear market', '下がり相場', 2, '🐻', 'a time when prices keep going down'], ['valuation', '企業価値の評価', 2, '🔍', 'how much something is worth']
          ],
          sentences: [
            { s: 'The stock price rose sharply today.', m: '今日、株価が急に上がった。', blank: 'rose', opts: ['rose', 'raised', 'risen', 'rise'], star: 3 },
            { s: 'The company pays a dividend every quarter.', m: 'その会社は四半期ごとに配当を払う。', blank: 'dividend', opts: ['dividend', 'deposit', 'discount', 'deficit'], star: 3 },
            { s: 'Investors are worried about higher interest rates.', m: '投資家は金利の上昇を心配している。', blank: 'worried', opts: ['worried', 'worry', 'worrying', 'worries'], star: 2 }
          ] }
      ] },
      { id: 'b1r', title: '語根 I（英語の漢字）', titleT: 'Roots I', credits: 3, cat: 'maj', units: [
        { id: 'rt1', title: '前につく部品', titleT: 'Prefixes', icon: 're', kind: 'roots',
          list: [
            ['re-', 'もう一度・戻る', 'return', 3, 'again; back'], ['pre-', '前に', 'preview', 3, 'before'], ['in- / im-', '中へ・〜でない', 'import', 3, 'in; not'],
            ['ex-', '外へ', 'export', 3, 'out'], ['con- / com-', 'いっしょに', 'connect', 3, 'together'], ['de-', '下へ・離れて', 'decrease', 3, 'down; away'],
            ['sub-', '下に', 'subway', 2, 'under'], ['inter-', 'あいだ', 'international', 2, 'between'], ['trans-', '越えて', 'transfer', 2, 'across'], ['pro-', '前へ', 'progress', 2, 'forward']
          ] },
        { id: 'rt2', title: '中心の部品', titleT: 'Core roots', icon: 'port', kind: 'roots',
          list: [
            ['port', '運ぶ', 'transport', 3, 'carry'], ['spect', '見る', 'inspect', 3, 'look'], ['dict', '言う', 'predict', 3, 'say'],
            ['cap / cept', 'つかむ・頭', 'accept', 3, 'take; head'], ['duc / duct', '導く', 'product', 3, 'lead'], ['fin', '終わり', 'finance', 3, 'end; settle'],
            ['cred', '信じる', 'credit', 3, 'believe'], ['val', '価値・強い', 'value', 3, 'worth; strong'], ['vest', '着せる', 'invest', 2, 'clothe'], ['pos', '置く', 'deposit', 2, 'put']
          ] }
      ] },
      { id: 'b1s', title: 'つづり III', titleT: 'Spelling III', credits: 3, cat: 'maj', units: [
        { id: 'sp2', title: 'よく間違えるつづり 2', titleT: 'Tricky spellings 2', icon: '🖊️', kind: 'spell',
          words: [
            ['accommodate', '対応する', 3, 'accomodate', 'acommodate', 'accommadate'], ['recommend', 'すすめる', 3, 'reccomend', 'recomend', 'reccommend'],
            ['guarantee', '保証する', 3, 'garantee', 'guarentee', 'guaranty'], ['occurrence', '出来事', 2, 'occurence', 'ocurrence', 'occurrance'],
            ['colleague', '同僚', 3, 'collegue', 'colleage', 'coleague'], ['committee', '委員会', 2, 'commitee', 'comittee', 'committe'],
            ['maintenance', '保守', 2, 'maintainance', 'maintenence', 'maintanance'], ['privilege', '特権', 2, 'priviledge', 'privelege', 'privilage'],
            ['government', '政府', 3, 'goverment', 'governmant', 'govenment'], ['successful', '成功した', 3, 'succesful', 'successfull', 'sucessful']
          ] }
      ] },
      { id: 'b1g', title: '中級文法', titleT: 'Intermediate grammar', credits: 3, cat: 'req', soon: true },
      { id: 'b1ge', title: 'Core Reading II（社会と考え）', titleT: 'Core Reading II: Society and ideas', credits: 3, cat: 'gen', area: 'society', core: true, units: [
        { id: 'ge1', title: '文化：アメリカのチップ', titleT: 'Culture: tipping in America', icon: '🍽️', kind: 'read',
          text: 'In the United States, people usually leave a tip when they eat at a restaurant. A tip is extra money for the server, often 15 to 20 percent of the bill. Many servers earn a low hourly wage, so tips are an important part of their income. Tipping is also common for taxi drivers and hair stylists. However, you do not usually tip at a fast-food restaurant, where you order at the counter. Visitors from countries without tipping often find this custom confusing at first.',
          gloss: [
            ['tip', 'チップ', 3, 'extra money you give for good service'], ['server', '給仕係', 2, 'a person who brings your food in a restaurant'],
            ['bill', '勘定書', 3, 'a paper that shows how much you must pay'], ['hourly', '1時間あたりの', 2, 'for each hour'], ['wage', '賃金', 3, 'money paid to a worker'],
            ['income', '収入', 3, 'money you receive regularly'], ['common', 'よくある', 3, 'happening often'], ['counter', 'カウンター', 2, 'a long table where you order or pay'],
            ['custom', '習慣', 3, 'a usual way of doing something in a culture'], ['confusing', 'わかりにくい', 2, 'hard to understand']
          ],
          qs: [
            { q: 'How much is a tip usually?', a: '15 to 20 percent of the bill', bad: ['5 percent of the bill', 'Half of the bill', 'Always one dollar'], star: 3 },
            { q: 'Why are tips important for servers?', a: 'Their hourly wage is low.', bad: ['They pay for the food.', 'The law says they must ask.', 'They do not work every day.'], star: 3 },
            { q: 'Where do people usually NOT tip?', a: 'At a fast-food restaurant', bad: ['At a restaurant with servers', 'In a taxi', 'At a hair salon'], star: 2 },
            { q: 'How do many visitors feel about tipping at first?', a: 'Confused', bad: ['Angry', 'Bored', 'Proud'], star: 2 }
          ] },
        { id: 'ge2', title: '科学：眠りと記憶', titleT: 'Science: sleep and memory', icon: '🧠', kind: 'read',
          text: 'Scientists have found that sleep plays an important role in memory. While we sleep, the brain replays what we learned during the day and moves it into long-term memory. In one study, students who slept after studying remembered more words the next day than students who stayed awake. A short nap can also help. This is one reason why studying a little every day works better than studying all night before a test.',
          gloss: [
            ['scientists', '科学者', 2, 'people whose job is science'], ['role', '役割', 3, 'the part that something plays'], ['brain', '脳', 3, 'the organ in your head that you think with'],
            ['replays', '再生する', 2, 'plays or goes through again'], ['long-term', '長期の', 2, 'lasting for a long time'], ['study', '研究', 3, 'a piece of research'],
            ['awake', '起きている', 2, 'not sleeping'], ['nap', '昼寝', 2, 'a short sleep during the day']
          ],
          qs: [
            { q: 'What does the brain do while we sleep?', a: 'It moves what we learned into long-term memory.', bad: ['It forgets what we learned.', 'It stops working.', 'It learns new words by itself.'], star: 3 },
            { q: 'Which students remembered more words?', a: 'Students who slept after studying', bad: ['Students who stayed awake', 'Students who studied all night', 'Students who did not study'], star: 3 },
            { q: 'What is the main advice of the text?', a: 'Study a little every day.', bad: ['Study all night before a test.', 'Sleep less to study more.', 'Never take a nap.'], star: 2 }
          ] },
        { id: 'ge3', title: '社会：在宅勤務', titleT: 'Society: working from home', icon: '🏡', kind: 'read',
          text: 'Since 2020, many companies have let employees work from home on some days of the week. Supporters say remote work saves commuting time and helps people balance work and family. Some studies show that productivity stays the same or even rises. On the other hand, critics worry that young workers learn less when they cannot watch experienced colleagues. As a result, many firms now use a hybrid model: three days in the office and two days at home.',
          gloss: [
            ['employees', '従業員', 3, 'people who work for a company'], ['supporters', '支持する人', 2, 'people who agree with an idea'], ['remote', '離れた', 2, 'done from a distant place'],
            ['commuting', '通勤', 3, 'traveling between home and work'], ['balance', '両立させる', 2, 'to give the right amount of time to each thing'], ['productivity', '生産性', 3, 'how much work someone does'],
            ['critics', '批判する人', 2, 'people who say something is wrong or bad'], ['experienced', '経験のある', 2, 'having a lot of skill from practice'],
            ['colleagues', '同僚', 3, 'people you work with'], ['hybrid', '組み合わせの', 2, 'a mix of two things']
          ],
          qs: [
            { q: 'What is one benefit of remote work in the text?', a: 'It saves commuting time.', bad: ['It raises salaries.', 'It makes offices bigger.', 'It ends all meetings.'], star: 3 },
            { q: 'What do critics worry about?', a: 'Young workers may learn less.', bad: ['Productivity always falls.', 'Families get less time.', 'Offices become too crowded.'], star: 3 },
            { q: 'What is the hybrid model in the text?', a: 'Three days in the office and two at home', bad: ['Five days at home', 'Five days in the office', 'One day in the office and four at home'], star: 2 }
          ] }
      ] },
      { id: 'b1w', title: 'Writing 102：メールと短い意見文', titleT: 'Writing 102: Emails and short opinions', credits: 3, cat: 'req', soon: true },
      { id: 'sp201', title: 'Speaking & Presenting 201：調べて話す', titleT: 'Speaking & Presenting 201', credits: 3, cat: 'req', core: true, soon: true }
    ] },
    { id: 'S4', title: '2年 春学期', titleT: 'Sophomore · Spring', cefr: 'B2', goal: true, life: '英語で働ける', lifeT: 'work in English', can: '経済ニュースや投資の話を、細かいところまで理解できる', canT: 'understand economic news and investing talk in detail', subjects: [
      { id: 'b2v', title: '金融英語', titleT: 'Financial English', credits: 3, cat: 'maj', units: [
        { id: 'invest', title: '投資の考え方', titleT: 'How investing works', icon: '🌱', kind: 'vocab',
          words: [
            ['risk', 'リスク', 3, '⚠️', 'the chance that something bad will happen'], ['return', 'リターン', 3, '💹', 'the money you get back from an investment'],
            ['diversify', '分散する', 3, '🧺', 'to spread your money over many different things'], ['long-term', '長期の', 3, '🌳', 'lasting for a long time'],
            ['portfolio', 'ポートフォリオ', 3, '🗂️', 'all the investments that one person has'], ['asset', '資産', 3, '🏠', 'something valuable that you own'],
            ['fund', 'ファンド', 2, '🏦', 'money collected from many people to invest together'], ['compound interest', '複利', 3, '⛄', 'interest that also earns interest, like a growing snowball'],
            ['fee', '手数料', 2, '🧾', 'money you pay for a service'], ['rebalance', '配分を戻す', 2, '🔧', 'to bring your investments back to your plan']
          ],
          sentences: [
            { s: 'Diversify your portfolio to reduce risk.', m: 'リスクを減らすために分散しよう。', blank: 'reduce', opts: ['reduce', 'raise', 'remove', 'reach'], star: 3 },
            { s: 'Compound interest works best over the long term.', m: '複利は長い期間でいちばん効く。', blank: 'over', opts: ['over', 'under', 'above', 'among'], star: 2 },
            { s: 'Lower fees mean higher returns for investors.', m: '手数料が低いほどリターンは高くなる。', blank: 'fees', opts: ['fees', 'feels', 'fields', 'feeds'], star: 2 }
          ] },
        { id: 'news', title: '経済ニュース', titleT: 'Economic news', icon: '📰', kind: 'vocab',
          words: [
            ['inflation', 'インフレ', 3, '🎈', 'when prices go up over time'], ['interest rate', '金利', 3, '%', 'the percent you pay to borrow money'],
            ['central bank', '中央銀行', 3, '🏛️', 'the bank that controls the money of a country'], ['exchange rate', '為替レート', 3, '💱', 'how much one currency is worth in another'],
            ['recession', '景気後退', 3, '🥶', 'a time when the economy gets smaller'], ['growth', '成長', 2, '🌱', 'the act of getting bigger'],
            ['forecast', '予測する', 2, '🔮', 'to say what will probably happen'], ['unemployment', '失業', 2, '🙅', 'not having a job'],
            ['earnings', '決算・収益', 3, '📑', 'the money a company makes in a period'], ['consumer', '消費者', 2, '🛒', 'a person who buys things']
          ],
          sentences: [
            { s: 'The central bank raised interest rates again.', m: '中央銀行がまた金利を上げた。', blank: 'raised', opts: ['raised', 'rose', 'risen', 'arose'], star: 3 },
            { s: 'The won weakened against the dollar.', m: 'ウォンがドルに対して安くなった。', blank: 'against', opts: ['against', 'toward', 'beside', 'along'], star: 3 },
            { s: 'Economists forecast slower growth next year.', m: '来年は成長が鈍ると予測されている。', blank: 'forecast', opts: ['forecast', 'forget', 'forgive', 'forbid'], star: 2 }
          ] },
        { id: 'earn', title: '決算を読む', titleT: 'Reading earnings', icon: '📑', kind: 'vocab',
          words: [
            ['guidance', '業績見通し', 3, '🧭', "a company's own forecast of its future results"], ['margin', '利益率', 3, '📐', 'the part of sales that is profit, shown as a percent'],
            ['outlook', '見通し', 3, '🔭', 'what people expect to happen in the future'], ['shareholder', '株主', 3, '🙋', 'a person who owns shares in a company'],
            ['acquisition', '買収', 2, '🧲', 'when one company buys another company'], ['merger', '合併', 2, '🔗', 'when two companies join and become one'],
            ['debt', '借金・負債', 3, '💳', 'money that you owe'], ['liquidity', '流動性', 2, '🚰', 'how easily something can be turned into cash'],
            ['yield', '利回り', 3, '🌾', 'the income from an investment, shown as a percent'], ['volatility', '変動の大きさ', 2, '🌊', 'how much and how fast prices move']
          ],
          sentences: [
            { s: 'The company raised its full-year guidance.', m: '会社は通期の見通しを引き上げた。', blank: 'guidance', opts: ['guidance', 'guide', 'guided', 'guiding'], star: 3 },
            { s: 'Margins improved thanks to lower costs.', m: 'コストが下がったおかげで利益率が改善した。', blank: 'thanks', opts: ['thanks', 'despite', 'instead', 'regardless'], star: 2 },
            { s: 'Bond yields rose after the announcement.', m: '発表のあと債券の利回りが上がった。', blank: 'yields', opts: ['yields', 'fields', 'shields', 'wields'], star: 2 }
          ] }
      ] },
      { id: 'b2b', title: 'ビジネス交渉', titleT: 'Business negotiation', credits: 3, cat: 'req', hard: true, units: [
        { id: 'deal', title: '交渉と契約', titleT: 'Deals and contracts', icon: '🤝', kind: 'vocab',
          words: [
            ['negotiate', '交渉する', 3, '🤝', 'to talk with others to reach an agreement'], ['contract', '契約', 3, '📜', 'a written legal agreement'],
            ['agreement', '合意', 3, '✍️', 'a decision that two or more sides accept'], ['terms', '条件', 3, '📃', 'the conditions of a deal'],
            ['priority', '優先事項', 2, '🥇', 'something more important than other things'], ['compromise', '妥協', 2, '⚖️', 'when each side gives up something to agree'],
            ['stakeholder', '利害関係者', 2, '👥', 'a person or group affected by a business'], ['counteroffer', '対案', 2, '🔁', 'a new offer made in reply to an offer'],
            ['leverage', '交渉力・てこ', 2, '🏋️', 'power to influence a result; using borrowed money to invest'], ['commitment', '約束・責任', 3, '🔒', 'a promise to do something']
          ],
          sentences: [
            { s: 'We need to reach an agreement by Friday.', m: '金曜までに合意する必要がある。', blank: 'reach', opts: ['reach', 'make', 'do', 'take'], star: 3 },
            { s: 'Both sides made a compromise.', m: '両者が歩み寄った。', blank: 'made', opts: ['made', 'did', 'took', 'had'], star: 2 },
            { s: 'Please review the terms of the contract.', m: '契約の条件を確認してください。', blank: 'terms', opts: ['terms', 'turns', 'teams', 'tears'], star: 2 }
          ] },
        { id: 'colloc', title: 'いっしょに使う語', titleT: 'Word partners', icon: '🧷', kind: 'vocab',
          words: [
            ['make a decision', '決める', 3, '🎯', 'to choose what to do'], ['take a risk', 'リスクをとる', 3, '🎲', 'to do something that might fail'],
            ['meet a deadline', '締め切りを守る', 3, '🏁', 'to finish something on time'], ['raise capital', '資金を集める', 2, '🏗️', 'to get money to start or grow a business'],
            ['cut costs', 'コストを削る', 3, '✂️', 'to spend less money'], ['place an order', '注文する', 2, '🛍️', 'to ask to buy something'],
            ['run a business', '事業を営む', 2, '🏪', 'to manage a company'], ['pay attention', '注意する', 3, '👂', 'to listen or watch carefully'],
            ['do research', '調べる', 3, '🔬', 'to study something carefully to find facts'], ['keep track of', '把握しておく', 2, '📌', 'to keep knowing what is happening with something']
          ],
          sentences: [
            { s: 'We have to make a decision today.', m: '今日決めなければならない。', blank: 'make', opts: ['make', 'do', 'take', 'give'], star: 3 },
            { s: 'I always do my research before investing.', m: '投資の前にいつも調べる。', blank: 'do', opts: ['do', 'make', 'take', 'have'], star: 3 },
            { s: 'Can you keep track of our expenses?', m: '経費を把握しておいてくれる？', blank: 'track', opts: ['track', 'trace', 'trick', 'truck'], star: 2 }
          ] }
      ] },
      { id: 'b2r', title: '語根 II（英語の漢字）', titleT: 'Roots II', credits: 3, cat: 'maj', units: [
        { id: 'rt3', title: 'うしろの部品', titleT: 'Endings', icon: '-tion', kind: 'roots',
          list: [
            ['-tion', '〜すること', 'inflation', 3, 'the act of'], ['-ment', '〜すること・もの', 'payment', 3, 'the result of'], ['-er / -or', '〜する人', 'investor', 3, 'a person who'],
            ['-able', '〜できる', 'payable', 3, 'can be'], ['-ity', '〜な性質', 'liquidity', 2, 'the quality of'], ['-ize', '〜にする', 'maximize', 2, 'to make'],
            ['-al', '〜の', 'financial', 2, 'related to'], ['-ive', '〜する性質の', 'expensive', 2, 'tending to'], ['-ology', '〜の学問', 'biology', 1, 'the study of'], ['-ous', '〜に満ちた', 'prosperous', 1, 'full of']
          ] },
        { id: 'rt4', title: 'お金のことばを分解', titleT: 'Taking money words apart', icon: '🧩', kind: 'build',
          list: [
            ['dividend', ['divid', 'end'], '分ける＋されるもの', '配当', 3, 'divide + thing', 'money paid to people who own shares'],
            ['inflation', ['in', 'fla', 'tion'], '中へ＋吹く＋こと', 'インフレ', 3, 'in + blow + act', 'when prices keep going up'],
            ['capital', ['capit', 'al'], '頭＋の', '資本', 3, 'head + related to', 'money used to start or grow a business'],
            ['equity', ['equ', 'ity'], '等しい＋性質', '株主資本', 3, 'equal + quality', "the owners' part of a company"],
            ['credit', ['cred', 'it'], '信じる＋もの', '信用・貸し', 3, 'believe + thing', 'trust that you will pay later'],
            ['investment', ['in', 'vest', 'ment'], '中へ＋着せる＋こと', '投資', 3, 'in + clothe + result', 'putting money into something to earn more'],
            ['portfolio', ['port', 'folio'], '運ぶ＋紙', 'ポートフォリオ', 2, 'carry + paper', 'all the investments you have'],
            ['revenue', ['re', 'venue'], '戻って＋来るもの', '売上', 3, 'back + come', 'money that comes in from sales'],
            ['deposit', ['de', 'pos', 'it'], '下に＋置く＋もの', '預金', 2, 'down + put + thing', 'money you put in a bank'],
            ['interest', ['inter', 'est'], 'あいだ＋ある', '利子', 3, 'between + be', 'money paid for using money']
          ] }
      ] },
      { id: 'b2s', title: 'つづり IV', titleT: 'Spelling IV', credits: 3, cat: 'maj', units: [
        { id: 'sp3', title: 'お金のつづり', titleT: 'Money spelling', icon: '🪙', kind: 'spell',
          words: [
            ['financial', '金融の', 3, 'finantial', 'financal', 'finacial'], ['interest', '利子', 3, 'intrest', 'interst', 'intrerest'],
            ['dividend', '配当', 3, 'divident', 'dividand', 'devidend'], ['investment', '投資', 3, 'investmant', 'invesment', 'investement'],
            ['opportunity', '機会', 3, 'oppurtunity', 'oportunity', 'opportunaty'], ['management', '経営', 2, 'managment', 'manegement', 'managemant'],
            ['independent', '独立した', 2, 'independant', 'indipendent', 'independint'], ['portfolio', 'ポートフォリオ', 2, 'portfollio', 'portfoleo', 'portfolo'],
            ['currency', '通貨', 3, 'currancy', 'curency', 'currensy'], ['commission', '手数料', 2, 'comission', 'commision', 'commissian']
          ] }
      ] },
      { id: 'b2n', title: '経済ニュース読解', titleT: 'Reading economic news', credits: 3, cat: 'req', hard: true, units: [
        { id: 'rd1', title: '金利は据え置き', titleT: 'Rates on hold', icon: '🏦', kind: 'read',
          text: 'The central bank decided to keep interest rates unchanged on Wednesday, saying that inflation is slowing but is still above its 2% target. Officials noted that the job market remains strong, which gives them time to wait for more data. Many economists had expected this decision, so the stock market reacted calmly. However, some analysts warned that if prices keep rising faster than wages, households will cut back on spending. The bank said it would consider lowering rates next year only if inflation falls steadily.',
          gloss: [
            ['unchanged', '変わらない', 3, 'not different from before'], ['inflation', 'インフレ', 3, 'a general rise in prices'], ['target', '目標', 2, 'a goal you try to reach'],
            ['officials', '当局者', 2, 'people with an important job in an organization'], ['economists', '経済学者', 2, 'experts who study how money and trade work'],
            ['calmly', '落ち着いて', 2, 'without strong or sudden feeling'], ['analysts', 'アナリスト', 3, 'people who study information and explain it'],
            ['wages', '賃金', 3, 'money paid to workers for their work'], ['households', '世帯', 2, 'all the people who live together in one home'], ['steadily', '着実に', 2, 'slowly and regularly']
          ],
          qs: [
            { q: 'What did the central bank do?', a: 'It kept interest rates the same.', bad: ['It raised interest rates.', 'It lowered interest rates.', 'It stopped publishing data.'], star: 3 },
            { q: 'Why did the stock market react calmly?', a: 'Most economists expected the decision.', bad: ['Inflation reached its target.', 'Wages rose quickly.', 'The bank cut rates.'], star: 3 },
            { q: 'What risk did some analysts mention?', a: 'Households may spend less.', bad: ['Banks may close.', 'The job market may grow too fast.', 'Prices may fall below 2%.'], star: 2 },
            { q: 'When might the bank lower rates?', a: 'Next year, if inflation falls steadily.', bad: ['Next week, no matter what.', 'When the job market gets stronger.', 'Only if wages fall.'], star: 2 }
          ] },
        { id: 'rd2', title: '決算で株価が上昇', titleT: 'Strong earnings lift a stock', icon: '💹', kind: 'read',
          text: "Shares of a large chipmaker jumped 8% after it reported quarterly revenue well above analysts' forecasts. Demand for chips used in AI data centers more than doubled compared with a year earlier. The company also raised its guidance for the rest of the year. Not everything was positive, though: its profit margin narrowed slightly because of higher production costs. The chief executive said the company plans to build a new factory to meet demand, a project that will cost billions of dollars over the next three years.",
          gloss: [
            ['shares', '株', 3, 'small equal parts of a company that people can buy'], ['quarterly', '四半期の', 3, 'happening every three months'],
            ['revenue', '売上高', 3, 'the money a company receives from sales'], ['forecasts', '予想', 3, 'statements about what will probably happen'],
            ['demand', '需要', 3, 'how much people want to buy something'], ['guidance', '業績見通し', 2, "a company's own forecast of its future results"],
            ['margin', '利益率', 2, 'the part of sales that is left as profit'], ['narrowed', '縮小した', 2, 'became smaller'],
            ['executive', '経営幹部', 2, 'a senior manager in a company'], ['costs', 'コスト', 2, 'the money needed to make or do something']
          ],
          qs: [
            { q: 'Why did the share price rise?', a: 'Revenue was much higher than expected.', bad: ['The company cut its costs.', 'Demand for phones doubled.', 'The company was sold.'], star: 3 },
            { q: 'What happened to the profit margin?', a: 'It became a little smaller.', bad: ['It doubled.', 'It stayed exactly the same.', 'It grew because costs fell.'], star: 3 },
            { q: 'What did the company do with its guidance?', a: 'It raised it.', bad: ['It lowered it.', 'It stopped giving it.', 'It kept it unchanged.'], star: 2 },
            { q: 'Why does the company plan a new factory?', a: 'To meet growing demand.', bad: ['To lower its revenue.', 'To replace a closed office.', 'To pay its shareholders.'], star: 2 }
          ] },
        { id: 'rd3', title: 'ウォン安と輸出企業', titleT: 'A weak won and exporters', icon: '💱', kind: 'read',
          text: 'The won fell to its weakest level against the dollar in two years this week. A weaker currency usually helps exporters, because their products become cheaper for foreign buyers, and profits earned abroad are worth more when they are changed back into won. Car makers and shipbuilders saw their shares rise. On the other hand, imported goods such as oil and food become more expensive, which can push up inflation at home. Some investors are now moving money into dollar assets, hoping to protect their savings from further losses in the currency.',
          gloss: [
            ['currency', '通貨', 3, 'the money used in a country'], ['exporters', '輸出企業', 3, 'companies that sell goods to other countries'],
            ['abroad', '海外で', 2, 'in another country'], ['shipbuilders', '造船会社', 1, 'companies that make ships'],
            ['imported', '輸入された', 3, 'brought in from another country'], ['assets', '資産', 3, 'things you own that have value'],
            ['savings', '貯蓄', 2, 'money you keep and do not spend'], ['further', 'さらなる', 2, 'more; additional'], ['losses', '損失', 3, 'money that you lose']
          ],
          qs: [
            { q: 'Why does a weak won help exporters?', a: 'Their products become cheaper for foreign buyers.', bad: ['Oil becomes cheaper.', 'Foreign buyers must pay in won.', 'Their factories move abroad.'], star: 3 },
            { q: 'Whose shares rose?', a: 'Car makers and shipbuilders.', bad: ['Banks and insurers.', 'Oil importers.', 'Food companies.'], star: 2 },
            { q: 'What is a downside of a weak won?', a: 'Imported goods become more expensive.', bad: ['Exporters earn less.', 'Savings grow faster.', 'Interest rates fall.'], star: 3 },
            { q: 'Why are some investors buying dollar assets?', a: 'To protect their savings from currency losses.', bad: ['To help exporters.', 'Because the dollar is getting weaker.', 'To pay for imported oil.'], star: 2 }
          ] }
      ] },
      { id: 'b2d', title: '英語で議論 I', titleT: 'Discussing in English I', credits: 3, cat: 'req', hard: true, units: [
        { id: 'disc1', title: '意見を言う', titleT: 'Giving opinions', icon: '🗣️', kind: 'vocab',
          words: [
            ['argue', '主張する', 3, '🗣️', 'to give reasons for what you believe'], ['claim', '主張（する）', 2, '📣', 'to say something is true without proving it'],
            ['evidence', '証拠', 3, '🔍', 'facts that show something is true'], ['agree', '賛成する', 3, '👍', 'to have the same opinion as someone'],
            ['disagree', '反対する', 3, '👎', 'to have a different opinion from someone'], ['point', '論点', 2, '📍', 'an idea or opinion in a discussion'],
            ['assume', '思い込む・仮定する', 2, '🤔', 'to think something is true without checking'], ['convince', '納得させる', 3, '🤝', 'to make someone believe something'],
            ['concern', '懸念', 3, '😟', 'a feeling of worry about something'], ['perspective', '見方', 2, '🔭', 'a way of thinking about something']
          ],
          sentences: [
            { s: 'I see your point, but I disagree.', m: '言いたいことはわかるけど、反対です。', blank: 'point', opts: ['point', 'evidence', 'concern', 'target'], star: 3 },
            { s: 'Do you have any evidence for that?', m: 'それには何か証拠がありますか？', blank: 'evidence', opts: ['evidence', 'concern', 'agenda', 'reply'], star: 3 },
            { s: 'My main concern is the cost.', m: 'いちばんの懸念はコストです。', blank: 'concern', opts: ['concern', 'evidence', 'perspective', 'agenda'], star: 2 }
          ] },
        { id: 'disc2', title: '話をつなぐ', titleT: 'Linking ideas', icon: '🔗', kind: 'vocab',
          words: [
            ['however', 'しかし', 3, '↔️', 'used before a fact that is different from what was just said'], ['therefore', 'したがって', 3, '➡️', 'for that reason; as a result'],
            ['moreover', 'さらに', 2, '➕', 'used to add more information'], ['although', '〜だけれども', 3, '⚖️', 'even though'],
            ['instead', '代わりに', 2, '🔁', 'in place of something else'], ['overall', '全体として', 2, '🌐', 'when you consider everything'],
            ['for instance', 'たとえば', 3, '👉', 'used to give an example'], ['in contrast', '対照的に', 2, '🌗', 'used to show a clear difference'],
            ['as a result', 'その結果', 3, '🎯', 'because of what was just said'], ['to sum up', 'まとめると', 2, '🧾', 'used before a short summary']
          ],
          sentences: [
            { s: 'Sales rose. However, profits fell.', m: '売上は増えた。しかし利益は減った。', blank: 'However', opts: ['However', 'Therefore', 'Moreover', 'Overall'], star: 3 },
            { s: 'Demand fell. Therefore, the company cut production.', m: '需要が減った。だから会社は生産を減らした。', blank: 'Therefore', opts: ['Therefore', 'However', 'Although', 'Instead'], star: 3 },
            { s: 'We should not sell now. Instead, we should wait.', m: '今は売らずに、代わりに待つべきだ。', blank: 'Instead', opts: ['Instead', 'Moreover', 'Overall', 'Although'], star: 2 }
          ] }
      ] },
      { id: 'nd210', title: 'Numbers & Data in English：数字とグラフを英語で読む', titleT: 'Numbers & Data in English', credits: 3, cat: 'maj', soon: true }
    ] },
    { id: 'S5', title: '3年 秋学期', titleT: 'Junior · Fall', cefr: 'C1', extra: true, life: '英語で大学の勉強ができる', lifeT: 'study at university in English', can: '専門的な記事や議論を、英語のまま深く理解できる', canT: 'understand specialist articles and debates deeply, in English', subjects: [
      // 補講（Bridge）：編入生が飛ばした下の学年の大事なところと、「受験英語 → 使える英語」（2026-12-03 ひびき）。東アジアの学習者が弱いところ（発音・聞き取り・会話の型・速読）。どの学年でも取れる専攻選択
      { id: 'brr', title: '補講：ラテン語・ギリシャ語の語根', titleT: 'Bridge: Latin and Greek roots', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Know common prefixes and what they add', ['br1']], ['Know common Latin roots', ['br2']], ['Know common Greek roots', ['br3']], ['Take long words apart to guess their meaning', ['br4']]], units: [
        { id: 'br1', title: 'よく使う前の部品', titleT: 'Prefixes you see every day', icon: 'un', kind: 'roots',
          list: [
            ['un-', '〜でない', 'unhappy', 3, 'not'], ['dis-', '反対・〜でない', 'disagree', 3, 'not; the opposite'], ['mis-', 'まちがって', 'misunderstand', 3, 'wrongly'],
            ['over-', '多すぎ・上に', 'overwork', 2, 'too much; above'], ['under-', '少なすぎ・下に', 'underpaid', 2, 'too little; below'], ['anti-', '反対', 'antivirus', 2, 'against'],
            ['co-', 'いっしょに', 'coworker', 3, 'together'], ['post-', '後で', 'postpone', 2, 'after'], ['multi-', 'たくさん', 'multinational', 2, 'many'], ['semi-', '半分', 'semifinal', 2, 'half']
          ] },
        { id: 'br2', title: 'ラテン語の語根', titleT: 'Latin roots', icon: 'vis', kind: 'roots',
          list: [
            ['vis / vid', '見る', 'visible', 3, 'see'], ['scrib / script', '書く', 'describe', 3, 'write'], ['mit / miss', '送る', 'submit', 3, 'send'],
            ['struct', '建てる', 'structure', 3, 'build'], ['rupt', '壊れる', 'interrupt', 2, 'break'], ['tract', '引く', 'attract', 3, 'pull'],
            ['ject', '投げる', 'project', 3, 'throw'], ['mov / mot', '動く', 'motor', 2, 'move'], ['voc / vok', '声・呼ぶ', 'vocal', 2, 'voice; call'], ['sens / sent', '感じる', 'sensitive', 3, 'feel']
          ] },
        { id: 'br3', title: 'ギリシャ語の語根', titleT: 'Greek roots', icon: 'bio', kind: 'roots',
          list: [
            ['bio', '命', 'biology', 3, 'life'], ['graph', '書く・描く', 'autograph', 3, 'write; draw'], ['phon', '音', 'microphone', 3, 'sound'],
            ['tele', '遠く', 'television', 3, 'far'], ['auto', '自分で', 'automatic', 3, 'self'], ['-logy', '学問', 'psychology', 3, 'study of'],
            ['micro', '小さい', 'microscope', 2, 'small'], ['psych', '心', 'psychiatrist', 2, 'mind'], ['chron', '時間', 'chronic', 2, 'time'], ['photo', '光', 'photograph', 2, 'light']
          ] },
        { id: 'br4', title: '長い語を分解', titleT: 'Taking long words apart', icon: '🧩', kind: 'build',
          list: [
            ['transportation', ['trans', 'port', 'ation'], '越えて＋運ぶ＋こと', '輸送', 3, 'across + carry + act', 'moving people or things from place to place'],
            ['unpredictable', ['un', 'pre', 'dict', 'able'], '〜でない＋前に＋言う＋できる', '予測できない', 3, 'not + before + say + can be', 'impossible to know before it happens'],
            ['misinformation', ['mis', 'in', 'form', 'ation'], 'まちがって＋中へ＋形＋こと', '誤情報', 2, 'wrongly + in + shape + act', 'information that is not true'],
            ['biography', ['bio', 'graph', 'y'], '命＋書く＋もの', '伝記', 3, 'life + write + thing', 'a book about the life of a real person'],
            ['telescope', ['tele', 'scope'], '遠く＋見る', '望遠鏡', 2, 'far + look', 'a tool that makes far things look close'],
            ['interruption', ['inter', 'rupt', 'ion'], 'あいだ＋壊れる＋こと', '中断', 2, 'between + break + act', 'when something stops for a short time'],
            ['manuscript', ['manu', 'script'], '手＋書いた', '原稿', 2, 'hand + written', 'a text written before it is printed'],
            ['synchronize', ['syn', 'chron', 'ize'], 'いっしょ＋時間＋する', '同時にする', 2, 'together + time + make', 'to make things happen at the same time']
          ] }
      ] },
      { id: 'brs', title: '補講：まちがえやすい音（f/p・s/sh・語の終わり）', titleT: 'Bridge: Sounds East Asian learners mix up', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Hear and say f and p', ['bs1']], ['Hear and say s, sh and z', ['bs2']], ['Hear and say the last sound of a word', ['bs3']]], units: [
        { id: 'bs1', title: 'f と p', titleT: 'f and p', icon: '🦷', kind: 'pairs',
          rule: ['*f*: top teeth on your bottom lip, then blow.', '*p*: close both lips, then pop them open.', '*f*ork 🍴 · *p*ork 🥓'],
          ruleT: 'f: teeth on the lip and blow · p: lips together, then pop',
          pairs: [['fill', 'pill', '🪣', '💊', 2], ['fork', 'pork', '🍴', '🥓', 3], ['coffee', 'copy', '☕', '📄', 3], ['fast', 'past', '⚡', '⏪', 2], ['fine', 'pine', '👌', '🌲', 2]] },
        { id: 'bs2', title: 's・sh・z', titleT: 's, sh and z', icon: '🤫', kind: 'pairs',
          rule: ['*s*: like a snake, ssss.', '*sh*: round your lips, like "be quiet!" 🤫', '*z*: like s, but with your voice, like a bee: zzzz 🐝'],
          ruleT: 's: a snake sound · sh: round lips, "be quiet" · z: s with your voice, like a bee',
          pairs: [['save', 'shave', '💾', '🪒', 2], ['seat', 'sheet', '💺', '📃', 3], ['sell', 'shell', '🏷️', '🐚', 2], ['rice', 'rise', '🍚', '🌅', 2], ['bus', 'buzz', '🚌', '🐝', 2]] },
        { id: 'bs3', title: '語の終わりの音', titleT: 'The last sound of a word', icon: '🔚', kind: 'pairs',
          rule: ['Say the last sound clearly, but add no vowel after it.', 'ba*g* 👜 (no "bagu") · ba*ck* 🔙', 'car*d* 💳 · car*t* 🛒'],
          ruleT: 'Say the last sound, but add no extra vowel after it',
          pairs: [['bag', 'back', '👜', '🔙', 3], ['card', 'cart', '💳', '🛒', 3], ['pig', 'pick', '🐷', '⛏️', 2], ['bed', 'bet', '🛏️', '🎲', 2], ['eyes', 'ice', '👀', '🧊', 3]] }
      ] },
      { id: 'brl', title: '補講：ふつうの速さで聞き取る', titleT: 'Bridge: Listening at real speed', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Understand gonna, wanna and gotta', ['bl1']], ['Understand sounds that join together', ['bl2']], ['Follow a fast, casual talk', ['bl3'], ['c']]], units: [
        { id: 'bl1', title: 'gonna・wanna・gotta', titleT: 'Gonna, wanna, gotta', icon: '🗣️', kind: 'story',
          lines: [
            ['C', 'Hey Mina. What are you gonna do this weekend?'],
            ['M', 'I wanna go hiking, but I gotta finish my report first.'],
            ['C', 'You gotta take a break sometimes. Wanna come to my barbecue on Sunday?'],
            ['M', 'Sounds great. I’m gonna bring some kimbap.'],
            ['C', 'Perfect. It’s gonna be sunny, about 75°F.']
          ],
          gloss: [['gonna', 'going to', 3, 'a fast way to say "going to"'], ['wanna', 'want to', 3, 'a fast way to say "want to"'], ['gotta', 'have got to', 3, 'a fast way to say "have to"'], ['barbecue', 'バーベキュー', 2, 'a party where you cook food outside'], ['take a break', '休む', 3, 'to stop working for a short time']],
          qs: [
            { q: 'What does Mina have to do first?', a: 'Finish her report', bad: ['Go hiking', 'Make kimbap', 'Call Carlos'], star: 3 },
            { q: '"I wanna go" means …', a: 'I want to go.', bad: ['I went.', 'I am not going.', 'I have gone.'], star: 3 },
            { q: 'What will the weather be like on Sunday?', a: 'Sunny and warm', bad: ['Rainy and cold', 'Snowy', 'Very hot, about 100°F'], star: 2 }
          ] },
        { id: 'bl2', title: 'つながる音', titleT: 'Sounds that join together', icon: '🔗', kind: 'story',
          lines: [
            ['J', 'Did you eat yet? (Didja eat yet?)'],
            ['M', 'Not yet. What do you want to get? (Whaddaya wanna get?)'],
            ['J', 'Let me check it out. (Lemme check it out.) There’s a new taco place on the corner.'],
            ['M', 'Oh, I’ve heard of it. Let’s go!'],
            ['J', 'Give me a minute. (Gimme a minute.) I need to grab my jacket.']
          ],
          gloss: [['didja', 'did you', 3, 'how "did you" sounds when people talk fast'], ['whaddaya', 'what do you', 3, 'how "what do you" sounds when people talk fast'], ['lemme', 'let me', 3, 'how "let me" sounds when people talk fast'], ['gimme', 'give me', 3, 'how "give me" sounds when people talk fast'], ['grab', 'さっと取る', 2, 'to take something quickly']],
          qs: [
            { q: 'When Jake says "Didja eat yet?", he is asking …', a: 'if Mina has eaten.', bad: ['what Mina ate.', 'where Mina eats.', 'if Mina is hungry for tacos.'], star: 3 },
            { q: 'Where is the new taco place?', a: 'On the corner', bad: ['At the airport', 'Next to the bank', 'In Mina’s office'], star: 2 },
            { q: 'Why does Jake need a minute?', a: 'To get his jacket', bad: ['To call a friend', 'To finish his work', 'To find his wallet'], star: 2 }
          ] },
        { id: 'bl3', title: '休み時間の早い会話', titleT: 'A fast talk on a break', icon: '☕', kind: 'story',
          lines: [
            ['B', 'Mina, got a sec? The meeting’s been moved up to two.'],
            ['M', 'Two? I thought it was at four.'],
            ['B', 'Yeah, the client’s gotta leave early. Can you swing by my desk at one thirty?'],
            ['M', 'Sure, no problem. Should I bring the numbers?'],
            ['B', 'Yep, the sales numbers. Thanks, you’re a lifesaver.']
          ],
          gloss: [['got a sec', 'ちょっといい？', 3, 'a fast way to ask "do you have a second?"'], ['moved up', '早まった', 3, 'changed to an earlier time'], ['swing by', 'ちょっと寄る', 2, 'to visit a place quickly'], ['client', '取引先', 3, 'a person or company that pays for your work'], ['lifesaver', '助かる人', 2, 'a person who helps you a lot when you need it']],
          qs: [
            { q: 'What time is the meeting now?', a: 'At two', bad: ['At four', 'At one thirty', 'Tomorrow'], star: 3 },
            { q: 'Why was the meeting changed?', a: 'The client has to leave early.', bad: ['Ms. Chen is sick.', 'Mina is busy at four.', 'The room is not free.'], star: 3 },
            { q: 'What should Mina bring?', a: 'The sales numbers', bad: ['Coffee', 'Her laptop', 'A new report'], star: 2 }
          ] }
      ] },
      { id: 'brc', title: '補講：会話の型（受け答え・聞き返し）', titleT: 'Bridge: Conversation patterns', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Start small talk and answer naturally', ['bc1'], ['c']], ['Keep a talk going with short reactions', ['bc2'], ['c']], ['Ask again and buy time when you do not understand', ['bc3'], ['c']], ['Know the key phrases', ['bc1', 'bc2', 'bc3'], ['w']]], units: [
        { id: 'bc1', title: 'あいさつは短く、返す', titleT: 'Small talk: answer and ask back', icon: '👋', kind: 'story',
          lines: [
            ['J', 'Hey Mina, how’s it going?'],
            ['M', 'Pretty good, thanks. How about you?'],
            ['J', 'Not bad. A little tired. Long week.'],
            ['M', 'I know what you mean. Any plans for the weekend?'],
            ['J', 'Nothing much. Just relaxing. You?'],
            ['M', 'Same here. Maybe a movie.']
          ],
          gloss: [['how’s it going', '調子どう？', 3, 'a friendly way to say "how are you?"'], ['pretty good', 'まあいいよ', 3, 'quite good; a common answer to "how are you?"'], ['how about you', 'あなたは？', 3, 'a way to ask the same question back'], ['not bad', '悪くないよ', 3, 'okay; a little good'], ['same here', '私も', 2, 'it is the same for me']],
          qs: [
            { q: 'Jake says "How’s it going?" What is a natural answer?', a: 'Pretty good, thanks. How about you?', bad: ['It is going to the station.', 'I am fine, thank you. And you? I am a student.', 'Yes, it is going.'], star: 3 },
            { q: 'Why does Mina ask "How about you?"', a: 'To ask Jake the same question back', bad: ['To end the talk', 'To ask about the weather', 'To say goodbye'], star: 3 },
            { q: 'What will Mina maybe do this weekend?', a: 'Watch a movie', bad: ['Go to work', 'Visit Jake', 'Go hiking'], star: 2 }
          ] },
        { id: 'bc2', title: 'あいづちで話を続ける', titleT: 'Keep it going: short reactions', icon: '💬', kind: 'story',
          lines: [
            ['C', 'I went to Portland last weekend.'],
            ['M', 'Oh, nice! What did you do there?'],
            ['C', 'I visited my sister. She just had a baby.'],
            ['M', 'Really? Congratulations! Boy or girl?'],
            ['C', 'A girl. Her name is Lucia.'],
            ['M', 'That’s such a pretty name.']
          ],
          gloss: [['oh, nice', 'へえ、いいね', 3, 'a short happy reaction to good news'], ['really', '本当に？', 3, 'a short reaction that shows surprise or interest'], ['congratulations', 'おめでとう', 3, 'a word you say when something good happens to someone'], ['that’s such a', 'なんて〜なんだ', 2, 'a way to make your reaction stronger']],
          qs: [
            { q: 'Carlos says "I went to Portland." What keeps the talk going?', a: 'Oh, nice! What did you do there?', bad: ['OK.', 'I see. Goodbye.', 'Portland is a city in Oregon.'], star: 3 },
            { q: 'Why did Carlos go to Portland?', a: 'To visit his sister', bad: ['For work', 'To see a game', 'To buy a car'], star: 3 },
            { q: 'What happened to Carlos’s sister?', a: 'She had a baby girl.', bad: ['She got married.', 'She moved to Seattle.', 'She found a new job.'], star: 2 }
          ] },
        { id: 'bc3', title: '聞き返す・考える時間をとる', titleT: 'Ask again and buy time', icon: '🤔', kind: 'story',
          lines: [
            ['N', 'Can you fill out this form and bring it back to the front desk?'],
            ['M', 'Sorry, could you say that again a little slower?'],
            ['N', 'Sure. Please write your name and address here, then bring it to the front desk.'],
            ['M', 'Got it. And what do you mean by "emergency contact"?'],
            ['N', 'A person we can call if something happens to you.'],
            ['M', 'Let me think… I’ll put my friend Jake.']
          ],
          gloss: [['could you say that again', 'もう一度言ってもらえますか', 3, 'a polite way to ask someone to repeat'], ['got it', 'わかりました', 3, 'I understand'], ['what do you mean by', '〜ってどういう意味ですか', 3, 'a way to ask about a word you do not know'], ['let me think', 'ちょっと考えさせて', 3, 'a way to take time before you answer'], ['fill out', '記入する', 2, 'to write the needed information on a form']],
          qs: [
            { q: 'Mina did not catch what the nurse said. What does she say?', a: 'Sorry, could you say that again?', bad: ['What?', 'I don’t know English.', 'No.'], star: 3 },
            { q: 'Mina does not know a word. What does she ask?', a: 'What do you mean by "emergency contact"?', bad: ['Emergency contact is difficult.', 'Please speak Korean.', 'I have no emergency.'], star: 3 },
            { q: 'Who is Mina’s emergency contact?', a: 'Her friend Jake', bad: ['The nurse', 'Her mother', 'Dr. Lee'], star: 2 }
          ] }
      ] },
      { id: 'brf', title: '補講：速く読む（訳さずに読む）', titleT: 'Bridge: Fast reading without translating', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Find the main idea quickly', ['bf1'], ['c']], ['Scan for facts you need', ['bf2'], ['c']], ['Guess new words from the words around them', ['bf3'], ['c']], ['Know the key words of the texts', ['bf1', 'bf2', 'bf3'], ['w']]], units: [
        { id: 'bf1', title: '大事な一文を見つける', titleT: 'Find the main idea', icon: '🎯', kind: 'read',
          text: 'Many students in East Asia study English for years, but they still feel nervous when they speak. Why? In school, most of their time goes to grammar rules and reading tests. They learn to find the right answer, not to say what they think. Real English is different. In a real talk, nobody checks your grammar. People care about your message. A short, simple answer is often better than a perfect, long one. So the best way to start is easy: speak a little every day, make mistakes, and keep going.',
          gloss: [['nervous', '緊張した', 3, 'worried and a little afraid'], ['message', '伝えたいこと', 3, 'the idea you want to share'], ['care about', '気にする', 2, 'to think something is important'], ['mistakes', 'まちがい', 3, 'things that are wrong'], ['main idea', '要旨', 3, 'the most important point of a text']],
          qs: [
            { q: 'What is the main idea of the text?', a: 'To speak well, use English a little every day and don’t fear mistakes.', bad: ['Grammar is the most important part of English.', 'Students in East Asia do not study English.', 'Long answers are always better.'], star: 3 },
            { q: 'Why do many students feel nervous when they speak?', a: 'School taught them tests, not speaking.', bad: ['They never studied English.', 'English has no grammar.', 'They speak too much.'], star: 3 },
            { q: 'In a real talk, what do people care about most?', a: 'Your message', bad: ['Your grammar', 'Your test score', 'Your accent'], star: 2 }
          ] },
        { id: 'bf2', title: '必要な情報だけ探す', titleT: 'Scan for facts', icon: '🔎', kind: 'read',
          text: 'Greenlake Community Center — Winter Classes. Yoga: Mondays and Wednesdays, 7:00 to 8:00 p.m., $40 a month. Cooking for Beginners: Saturdays, 10:00 a.m. to noon, $60 a month, food included. English Conversation Club: Thursdays, 6:30 to 7:30 p.m., free. Classes start on January 6. Sign up at the front desk or on our website. Parking is free after 6 p.m.',
          gloss: [['community center', '地域センター', 2, 'a building where people in a town meet and take classes'], ['beginners', '初心者', 3, 'people who are just starting to learn'], ['included', 'ふくまれた', 3, 'part of the price'], ['sign up', '申しこむ', 3, 'to put your name on a list to join'], ['scan', 'ざっと探す', 3, 'to read fast to find one piece of information']],
          qs: [
            { q: 'Which class is free?', a: 'English Conversation Club', bad: ['Yoga', 'Cooking for Beginners', 'All of them'], star: 3 },
            { q: 'When is the cooking class?', a: 'Saturday mornings', bad: ['Monday evenings', 'Thursday evenings', 'Sunday afternoons'], star: 3 },
            { q: 'When do the classes start?', a: 'January 6', bad: ['December 6', 'January 16', 'June 1'], star: 2 }
          ] },
        { id: 'bf3', title: '知らない語は前後から推測', titleT: 'Guess words from context', icon: '🧠', kind: 'read',
          text: 'Jun was exhausted after his first week at the new job. He had worked late every night, and on Friday he could barely keep his eyes open. His coworker Sara noticed. "You look worn out," she said. "Go home and get some rest." Jun was reluctant to leave before his boss, but Sara insisted. "Really, go. I’ll tell her." Jun finally left, slept for ten hours, and woke up feeling like a new person.',
          gloss: [['exhausted', 'へとへとの', 3, 'very, very tired'], ['barely', 'かろうじて', 2, 'almost not'], ['worn out', '疲れきった', 3, 'very tired'], ['reluctant', '気が進まない', 3, 'not wanting to do something'], ['insisted', '強く言った', 2, 'said again strongly that something must happen']],
          qs: [
            { q: '"Exhausted" probably means …', a: 'very tired', bad: ['very happy', 'very hungry', 'very busy'], star: 3 },
            { q: 'Which words in the text help you guess "exhausted"?', a: 'worked late every night; could barely keep his eyes open', bad: ['first week; new job', 'his coworker Sara', 'ten hours'], star: 3 },
            { q: '"Jun was reluctant to leave" means Jun …', a: 'did not really want to leave.', bad: ['was happy to leave.', 'left very early.', 'forgot to leave.'], star: 3 }
          ] }
      ] },
      { id: 'c1a', title: 'アカデミック語彙', titleT: 'Academic vocabulary', credits: 3, cat: 'req', soon: true },
      { id: 'c1r', title: '長文読解（経済記事）', titleT: 'Long reading (economics articles)', credits: 3, cat: 'req', hard: true, soon: true },
      { id: 'c1d', title: 'ディスカッション', titleT: 'Discussion', credits: 3, cat: 'req', hard: true, soon: true },
      { id: 'c1s', title: '要約と言い換え', titleT: 'Summarizing and paraphrasing', credits: 3, cat: 'maj', soon: true },
      { id: 'c1g', title: '語根 III', titleT: 'Roots III', credits: 3, cat: 'maj', soon: true },
      { id: 'c1l', title: '上級リスニング', titleT: 'Advanced listening', credits: 3, cat: 'req', soon: true }
    ] },
    { id: 'S6', title: '3年 春学期', titleT: 'Junior · Spring', cefr: 'C1', extra: true, life: '専門家として英語を使える', lifeT: 'use English as a professional', can: 'どんな話題でも、ほぼ母語のように正確にわかり、細かいニュアンスも伝えられる', canT: 'understand almost anything precisely and express fine nuances', subjects: [
      { id: 'c2f', title: '専門語彙（金融）', titleT: 'Specialist vocabulary (finance)', credits: 3, cat: 'maj', soon: true },
      { id: 'c2b', title: '原書講読', titleT: 'Reading original texts', credits: 3, cat: 'maj', hard: true, soon: true },
      { id: 'c2w', title: 'Junior Paper：短い調べ書き', titleT: 'Junior Paper: a short research paper', credits: 3, cat: 'req', hard: true, core: true, soon: true },
      { id: 'c2i', title: '通訳・翻訳入門', titleT: 'Intro to interpreting and translation', credits: 3, cat: 'maj', hard: true, soon: true },
      { id: 'c2n', title: 'ニュアンスと言い回し', titleT: 'Nuance and phrasing', credits: 3, cat: 'maj', soon: true },
      { id: 'c2p', title: 'プレゼンテーション', titleT: 'Presentations', credits: 3, cat: 'req', hard: true, soon: true }
    ] },
    { id: 'S7', title: '4年 秋学期', titleT: 'Senior · Fall', track: '専門', can: '自分の仕事の分野（金融・証券）で、英語の資料を読み書きできる', canT: 'read and write English documents in your field (finance and securities)', subjects: [
      { id: 'm1', title: '証券レポート講読', titleT: 'Reading broker reports', credits: 3, cat: 'maj', soon: true },
      { id: 'm2', title: 'IR・決算説明会の英語', titleT: 'English for IR and earnings calls', credits: 3, cat: 'maj', hard: true, soon: true },
      { id: 'm3', title: '金融英語演習', titleT: 'Financial English practice', credits: 3, cat: 'maj', soon: true },
      { id: 'm4', title: 'ゼミ I', titleT: 'Seminar I', credits: 3, cat: 'req', soon: true },
      { id: 'm5', title: '教養：いろいろな地域の英語（イギリス・オーストラリア・アメリカの地方）', titleT: 'General studies: Englishes around the world (UK, Australia, US regions)', credits: 3, cat: 'gen', area: 'culture', soon: true },
      { id: 'm6', title: '教養：心理学の英語', titleT: 'Gen ed: psychology in English', credits: 3, cat: 'gen', area: 'science', soon: true },
      { id: 'tut', title: 'AI チュートリアル（毎週の作文と話し合い）', titleT: 'AI tutorial (weekly essay and talk)', credits: 3, cat: 'maj', hard: true, soon: true }
    ] },
    { id: 'S8', title: '4年 春学期', titleT: 'Senior · Spring', track: '専門', can: '英語で調べ、まとめ、発表できる（卒業研究）', canT: 'research, summarize and present in English (graduation project)', subjects: [
      { id: 'g1', title: '卒業研究（英文レポート）', titleT: 'Senior thesis (English report)', credits: 6, cat: 'req', hard: true, core: true, soon: true },
      { id: 'g2', title: 'ゼミ II', titleT: 'Seminar II', credits: 3, cat: 'req', soon: true },
      { id: 'g3', title: '教養：科学と技術の英語', titleT: 'Gen ed: science and technology in English', credits: 3, cat: 'gen', area: 'science', soon: true },
      { id: 'g4', title: '教養：アメリカの社会と政治', titleT: 'Gen ed: American society and politics', credits: 3, cat: 'gen', area: 'society', soon: true },
      { id: 'g5', title: '専攻選択：英語の歴史', titleT: 'Major elective: history of English', credits: 3, cat: 'maj', soon: true }
    ] }
  ]
};
