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
    C: { e: '🧑🏾‍🍳', name: 'Carlos', pitch: 0.85 }, A: { e: '👩🏼', name: 'Amélie', pitch: 1.1 },
    S: { e: '📢', name: 'Announcer', pitch: 1.0 }, K: { e: '🧑🏻‍✈️', name: 'Captain', pitch: 0.85 }, R: { e: '🧔🏻', name: 'Mr. Russo', pitch: 0.8 }, W: { e: '🧑🏽', name: 'Server', pitch: 1.05 }, E: { e: '🧑🏼‍💼', name: 'Clerk', pitch: 0.95 } },
  promise: '4年で、ゼロから B2 へ。むずかしい時は、やり直していい。英語で考えて、自分で学び続けられる力を。', promiseT: 'Zero to B2 in four years. When it gets hard, it’s OK to go back and redo. Think in English, and keep learning on your own.', tts: 'en-US', start: 'S4',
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
    // 2026-12-04 ひびき：最上位を目指すのではなく、できるだけ多くの学生が、効率よく高い学習成果を出すこと
    mission: 'できるだけ多くの学び手が、むだなく、高い学習成果を出せるようにする。ゼロから4年で（ゆとりをもって）B2 に届く学びを通して、英語で考え、自分で判断し、世界の人とつながって働ける力を育てる。',
    missionT: 'Help as many learners as possible reach strong results, efficiently: from zero to B2 in four years at a humane pace, able to think in English, judge for themselves, and connect and work with people around the world.' },
  degrees: [
    { id: 'aa', title: '準学士（英語）', titleT: 'Associate of Arts in English', after: 4, total: 60, req: 33, maj: 6, gen: 15, core: ['w101', 'a1r', 'b1ge', 'sp201'] },
    { id: 'ba', title: '学士（英語）', titleT: 'Bachelor of Arts in English', after: 8, total: 120, req: 60, maj: 12, gen: 30, min: 6, core: ['w101', 'a1r', 'b1ge', 'sp201', 'c2w', 'g1'], areas: ['arts', 'society', 'science', 'culture'] }
  ],
  /* 学問の地図（2026-12-04 ひびき「学問に種類をつけて、基礎から応用まで段階…レベル分けして見やすく最初から勉強できるように」「応用は扱わない。最初から中級まで」）。
     段階：1 入門・2 基礎・3 中級（科目の stage、なければ英語のレベルから：A1/A2→1・B1→2・B2→3・C1 以上→4「その先」＝英語の科目だけ） */
  fields: [
    { id: 'words', icon: '🔤', title: '語彙とつづり', titleT: 'Words and spelling', ids: ['a1v', 'a1s', 'a2v', 'a2s', 'b1r', 'b1s', 'brr', 'gmc', 'lyr', 'b2r', 'b2s', 'c1a', 'c1g'] },
    { id: 'gram', icon: '✍️', title: '文法と書く', titleT: 'Grammar and writing', ids: ['a1g', 'w101', 'a2g', 'b1g', 'b1w', 'b2g', 'c1s', 'c2n', 'c2w', 'g1', 'g5'] },
    { id: 'talk', icon: '🎧', title: '聞く・話す', titleT: 'Listening and speaking', ids: ['a1p', 'a1st', 'a2st', 'sp201', 'brs', 'brl', 'brc', 'l201', 'b2d', 'c1l', 'c1d', 'c2p', 'c2i', 'm4', 'g2', 'tut'] },
    { id: 'read', icon: '📖', title: '読む・物語', titleT: 'Reading and stories', ids: ['a1r', 'b1ge', 'brf', 'stb', 'c2b'] },
    { id: 'biz', icon: '💼', title: 'ビジネスとお金', titleT: 'Business and finance', ids: ['b1v', 'b2v', 'b2b', 'b2n', 'nd210', 'c1r', 'c2f', 'mnb', 'mnf', 'm1', 'm2', 'm3'] },
    { id: 'life', icon: '🏙️', title: 'くらしと文化', titleT: 'Life and culture', ids: ['a2life', 'a2r', 'usu', 'lvus', 'ftv', 'art', 'm5', 'g4'] },
    { id: 'mind', icon: '🧠', title: '心と社会', titleT: 'Mind and society', ids: ['psy', 'lhl', 'eth', 'm6'] },
    { id: 'sci', icon: '🔬', title: '自然科学（理学）', titleT: 'Natural science', ids: ['sci', 'lgq', 'sci2', 'hlt', 'sci3', 'g3'] },
    { id: 'lang', icon: '🌍', title: '世界のことば', titleT: 'World languages', ids: ['spa1', 'spa2', 'fre1', 'fre2'] }
  ],
  /* 各レベルでできること（2026-12-04 ひびき「各レベル別どれくらいできるのか説明の文」）。CEFR の全体の尺度（Council of Europe、プラスの段階は 2020 年の補遺）を、自分のことばで短く */
  cando: {
    A1: [['よく使う、ごく簡単な言い方がわかり、使える', 'Understand and use very common, simple everyday phrases'], ['自己紹介をして、住んでいる所や知り合いについて簡単に聞ける', 'Introduce yourself and ask simple questions about where people live and who they know'], ['相手がゆっくり話して助けてくれれば、簡単なやりとりができる', 'Have a simple exchange if the other person talks slowly and helps']],
    A2: [['家族・買い物・近所・仕事など身近な話の文がわかる', 'Understand sentences about familiar things: family, shopping, your area, work'], ['決まった流れの簡単な用事を、情報をやりとりして済ませられる', 'Handle simple, routine tasks that need a direct exchange of information'], ['自分のことや今ほしいものを簡単なことばで言える', 'Describe your background and what you need in simple words']],
    B1: [['仕事・学校・趣味など身近な話題なら、はっきりした話や文の要点がわかる', 'Get the main points of clear speech and writing on familiar topics'], ['旅行中のたいていの場面に対応できる', 'Deal with most situations while traveling'], ['経験や夢、予定を話し、意見に短い理由をつけられる', 'Describe experiences, dreams and plans, and give short reasons for your opinions']],
    'B1+': [['決まった流れでない場面でも、問題を説明したり、細かいことを確かめたりできる', 'Handle less routine situations: explain a problem, complain, check details'], ['映画や本、ニュースについて、ある程度の自信をもって意見を言える', 'Give opinions on films, books and news with some confidence'], ['ふつうの速さの日常会話や簡単な話の多くについていける', 'Follow much of everyday talk at normal speed']],
    B2: [['自分の分野の専門的な話もふくめ、複雑な文の主な考えがわかる', 'Understand the main ideas of complex texts, including technical talk in your field'], ['ネイティブと、おたがい無理なく自然に話せる', 'Talk with native speakers naturally, without strain on either side'], ['はっきりした詳しい文を書き、良い点と悪い点をあげて考えを説明できる', 'Write clear, detailed text and explain a view with its pros and cons']],
    'B2+': [['筋道を立てて相手を説得し、反論にも答えられる', 'Argue a point persuasively and answer objections'], ['ネイティブどうしのにぎやかな会話にも、だいたいついていける', 'Follow lively conversations between native speakers'], ['場面に合わせて話し方を変え、細かい意味のちがいも伝えられる', 'Adjust your style to the situation and express fine differences in meaning']],
    C1: [['長くむずかしい文を読み、言外の意味もくみとれる', 'Understand long, demanding texts and catch what is only implied'], ['ことばを探すことなく、なめらかに話せる', 'Express yourself fluently without searching for words'], ['人づきあい・勉強・仕事で、英語を自在に使える', 'Use English flexibly for social, academic and work purposes']]
  },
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
      { id: 'a1v', code: 'ENG 101', title: '基礎語彙 I', titleT: 'Core vocabulary I', credits: 3, cat: 'req', goals: [['Talk about people and family', ['a1fam']], ['Name foods and everyday things', ['a1food', 'a1life']], ['Name actions, clothes and colors', ['a1verb', 'a1cloth']], ['Talk about time and weather', ['a1time', 'a1wx']], ['Name places in town and in nature', ['a1town', 'a1nat']]], units: [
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
      { id: 'a1s', code: 'ENG 102', title: 'つづり I', titleT: 'Spelling I', credits: 3, cat: 'maj', goals: [['Spell common tricky words', ['sp0']]], units: [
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
      { id: 'a1g', code: 'ENG 103', title: '基礎文法 I', titleT: 'Basic grammar I', credits: 3, cat: 'req', goals: [['Use am, is, are', ['g1be']], ['Use a, an and plurals', ['g1art']], ['Use the present simple (works, goes)', ['g1pres']], ['Make negatives and questions (don\'t, can)', ['g1neg', 'g1can']], ['Say what there is', ['g1there']]], units: [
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
      { id: 'a1st', code: 'ENG 104', title: '物語で学ぶ英語 I', titleT: 'English Through Narrative I', descT: 'Mina moves to Seattle: arriving, a lost bag, the first night. Each episode uses the week’s grammar in a real scene.', credits: 3, cat: 'req', goals: [['Understand what happens in each episode', ['ep1', 'ep2', 'ep3'], ['c']], ['Know the key words of the story', ['ep1', 'ep2', 'ep3'], ['w']]], units: [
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
          gloss: [['roommate', 'ルームメイト', 3, 'a person who shares a home with you'], ['find', '見つける', 3, 'to see something you were looking for'], ['color', '色', 3, 'red, blue and green are examples of it'], ['big', '大きい', 3, 'large; not small'], ['hungry', 'おなかがすいた', 3, 'wanting to eat']],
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
      { id: 'w101', code: 'ENG 105', title: 'Writing 101：英語で書く', titleT: 'Writing 101: Writing in English', credits: 3, cat: 'req', goals: [['Use capital letters', ['wcap']], ['End sentences with . ? !', ['wpunc']], ['Join ideas with and, but, because', ['wjoin']], ['Put words in the right order', ['word']]], units: [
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
      { id: 'a1p', code: 'ENG 106', title: '英語音声学 I：音の対立', titleT: 'English Phonetics I: Sound Contrasts', descT: 'Hear and say the pairs that East Asian learners mix up most: r/l, b/v and more.', credits: 3, cat: 'maj', goals: [['Hear and say r and l', ['prl']], ['Hear and say b/v and th/s', ['pbv']], ['Hear short and long vowels', ['pvow']]], units: [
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
      { id: 'a1r', code: 'GEN 107', stage: 1, title: 'Core Reading I（物語）', titleT: 'Core Reading I: Stories', credits: 3, cat: 'gen', goals: [['Understand short stories', ['cr1', 'cr2', 'cr3'], ['c']], ['Know the key words of the stories', ['cr1', 'cr2', 'cr3'], ['w']]], area: 'arts', core: true, units: [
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
      { id: 'a2v', code: 'ENG 108', title: '基礎語彙 II（仕事とお金）', titleT: 'Core vocabulary II (work and money)', credits: 3, cat: 'req', goals: [['Use basic words for work', ['work']], ['Talk about numbers, prices and money', ['money']]], units: [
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
      { id: 'a2s', code: 'ENG 109', title: 'つづり II', titleT: 'Spelling II', credits: 3, cat: 'maj', goals: [['Spell tricky everyday words correctly', ['sp1']]], units: [
        { id: 'sp1', title: 'よく間違えるつづり 1', titleT: 'Tricky spellings 1', icon: '📝', kind: 'spell',
          words: [
            ['receive', '受け取る', 3, 'recieve', 'receve', 'recive'], ['necessary', '必要な', 3, 'neccessary', 'necesary', 'neccesary'],
            ['separate', '分ける', 3, 'seperate', 'separete', 'saparate'], ['definitely', '確かに', 3, 'definately', 'definitly', 'defenitely'],
            ['business', '仕事・事業', 3, 'buisness', 'busness', 'bussiness'], ['schedule', '予定', 2, 'schedual', 'shedule', 'scedule'],
            ['believe', '信じる', 2, 'beleive', 'belive', 'beleave'], ['address', '住所', 2, 'adress', 'addres', 'addresss'],
            ['calendar', 'カレンダー', 2, 'calender', 'calandar', 'callendar'], ['beginning', '始まり', 2, 'begining', 'beggining', 'beginnig']
          ] }
      ] },
      { id: 'a2g', code: 'ENG 110', title: '基礎文法 II', titleT: 'Basic grammar II', credits: 3, cat: 'req', goals: [['Talk about the past (went, didn’t go)', ['g2past']], ['Talk about the future (will, going to)', ['g2fut']], ['Compare things (bigger, more expensive)', ['g2cmp']]], units: [
        { id: 'g2past', title: '過去形', titleT: 'I went, I didn’t go', icon: '⏪', kind: 'grammar', scene: { titleT: 'Last weekend', title: 'Last weekend', icon: '🏕️', lines: [['J', 'What did you do last weekend?'], ['M', 'I went hiking with my friends.'], ['J', 'Did you see any animals?'], ['M', 'We saw a deer! But we didn’t see any bears.']] },
          rule: ['I *walked* to work. (regular: + -ed)', 'She *went* home. (go → went)', 'We *didn’t go* out. (didn’t + base verb)', '*Did* you *see* it? (did + base verb)'],
          ruleT: 'past: + -ed, or a special form (went, saw, ate) · not: didn’t + verb · question: did … + verb',
          items: [
            ['I went to the beach yesterday.', 'I go to the beach yesterday.', 'went', 3, ['go', 'went', 'goed']],
            ['She didn’t call me last night.', 'She didn’t called me last night.', 'call', 3, ['call', 'called', 'calls']],
            ['Did you eat breakfast?', 'Did you ate breakfast?', 'eat', 3, ['eat', 'ate', 'eaten']],
            ['We watched a movie on Friday.', 'We watch a movie on Friday.', 'watched', 3, ['watch', 'watched', 'watching']],
            ['He bought a new phone last week.', 'He buyed a new phone last week.', 'bought', 2, ['buyed', 'bought', 'buys']],
            ['They saw a deer in the park.', 'They seed a deer in the park.', 'saw', 2, ['seed', 'saw', 'see']]
          ] },
        { id: 'g2fut', title: '未来（will・going to）', titleT: 'will and going to', icon: '⏩', kind: 'grammar', scene: { titleT: 'Plans for Saturday', title: 'Plans for Saturday', icon: '🗓️', lines: [['M', 'What are you going to do on Saturday?'], ['J', 'I’m going to visit my parents.'], ['M', 'It will probably rain, so take an umbrella.'], ['J', 'Good idea. I’ll take one.']] },
          rule: ['I’m *going to* visit my parents. (a plan)', 'It *will* probably rain. (a guess)', 'I’*ll* help you! (a quick decision)'],
          ruleT: 'going to = a plan you already made · will = a guess, or a decision right now',
          items: [
            ['I’m going to study tonight.', 'I’m going study tonight.', 'going', 3, ['go', 'going', 'went']],
            ['It will be sunny tomorrow.', 'It will is sunny tomorrow.', 'be', 3, ['be', 'is', 'are']],
            ['She is going to buy a car next year.', 'She going to buy a car next year.', 'is', 3, ['is', 'are', 'am']],
            ['The phone is ringing. I’ll answer it.', 'The phone is ringing. I answer it tomorrow.', 'I’ll', 2, ['I’ll', 'I', 'I’m']],
            ['We are going to move in June.', 'We is going to move in June.', 'are', 2, ['is', 'are', 'am']]
          ] },
        { id: 'g2cmp', title: 'くらべる（bigger・more）', titleT: 'bigger, more expensive', icon: '⚖️', kind: 'grammar', scene: { titleT: 'Two apartments', title: 'Two apartments', icon: '🏢', lines: [['M', 'The first apartment is bigger.'], ['J', 'Yes, but it’s more expensive.'], ['M', 'The second one is closer to the station.'], ['J', 'Then the second one is better for you.']] },
          rule: ['big → *bigger* · cheap → *cheaper*', 'expensive → *more expensive*', 'good → *better* · bad → *worse*', 'Seoul is bigger *than* Busan.'],
          ruleT: 'short words + -er · long words: more + word · good → better, bad → worse · use "than"',
          items: [
            ['My room is bigger than yours.', 'My room is more big than yours.', 'bigger', 3, ['bigger', 'more big', 'biggest']],
            ['This bag is more expensive than that one.', 'This bag is expensiver than that one.', 'more', 3, ['more', 'most', 'much']],
            ['Today is better than yesterday.', 'Today is gooder than yesterday.', 'better', 3, ['gooder', 'better', 'best']],
            ['The train is faster than the bus.', 'The train is faster then the bus.', 'than', 2, ['than', 'then', 'that']],
            ['Her English is worse than she thinks? No, it’s better!', 'Her English is badder than she thinks? No, it’s better!', 'worse', 2, ['worse', 'badder', 'worst']]
          ] }
      ] },
      { id: 'a2st', code: 'ENG 111', title: '物語で学ぶ英語 II', titleT: 'English Through Narrative II', descT: 'Mina gets sick far from home: from the first cough to the clinic and the pharmacy.', credits: 3, cat: 'req', goals: [['Explain how you feel when you are sick', ['ep4'], ['c']], ['Talk with a doctor at a clinic', ['ep5'], ['c']], ['Get medicine at a pharmacy', ['ep6'], ['c']], ['Know the key words', ['ep4', 'ep5', 'ep6'], ['w']]], units: [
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
          gloss: [['form', '用紙', 3, 'a paper with spaces where you write your name and other details'], ['insurance', '保険', 3, 'a plan that pays your costs when something bad happens'], ['swallow', '飲みこむ', 2, 'to make food or drink go down your throat'], ['mouth', '口', 3, 'the part of your face you eat and speak with'], ['cold', 'かぜ', 3, 'a common illness with a runny nose and sore throat'], ['rest', '休み', 3, 'time when you relax or sleep'], ['plenty', 'たっぷり', 2, 'a lot'], ['medicine', '薬', 3, 'something you take to get better when you are sick'], ['prescription', '処方せん', 3, 'a doctor’s note that lets you get medicine'], ['pharmacy', '薬局', 3, 'a store that sells medicine']],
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
      { id: 'a2life', code: 'GEN 112', stage: 1, title: '医療場面の英語', titleT: 'English for Health Care Settings', descT: 'Your body, the clinic and the pharmacy: what to say when you feel sick abroad.', credits: 3, cat: 'gen', goals: [['Name parts of the body and say what hurts', ['body']], ['Use English at a clinic and pharmacy', ['clinic']]], area: 'culture', units: [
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
      { id: 'usu', code: 'GEN 113', stage: 1, title: '教養：アメリカの度量衡', titleT: 'Gen ed: US Systems of Measurement', descT: 'How tall is 5 feet 6? Is 80°F hot? Pounds, miles, cups and Fahrenheit, made easy.', credits: 3, cat: 'gen', goals: [['Picture lengths in inches, feet and miles', ['uslen']], ['Picture weights and amounts in pounds, cups and gallons', ['uswt']], ['Read temperatures in °F', ['ustemp']]], area: 'science', units: [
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
      { id: 'a2r', code: 'GEN 114', stage: 1, title: '教養：アメリカ研究入門', titleT: 'Gen ed: Introduction to American Studies', descT: 'Thanksgiving, national parks and a nation of immigrants: the stories behind American life.', credits: 3, cat: 'gen', area: 'culture', goals: [['Understand short texts about American holidays, food and history', ['us1', 'us2', 'us3'], ['c']], ['Know the key words', ['us1', 'us2', 'us3'], ['w']]], units: [
        { id: 'us1', title: '感謝祭', titleT: 'Thanksgiving', icon: '🦃', kind: 'read',
          text: 'Thanksgiving is on the fourth Thursday of November. Many families travel long distances to eat dinner together. The usual meal is roast turkey with stuffing, mashed potatoes, cranberry sauce and pumpkin pie. Before eating, some families say what they are thankful for. On TV, people watch parades and American football. The next day is called Black Friday, and many stores have big sales. For many Americans, Thanksgiving is the busiest travel weekend of the year.',
          src: 'Original text written for Towana University (AI-assisted), describing common American customs.',
          gloss: [['distances', '距離', 2, 'how far it is from one place to another'], ['stuffing', '詰め物', 2, 'bread and herbs cooked inside or next to a turkey'], ['thankful', '感謝している', 3, 'happy and grateful for something'], ['parades', 'パレード', 2, 'groups of people marching in the street to celebrate']],
          qs: [
            { q: 'When is Thanksgiving?', a: 'The fourth Thursday of November', bad: ['The first Monday of September', 'December 25', 'The last Friday of October'], star: 3 },
            { q: 'What is the usual main dish?', a: 'Roast turkey', bad: ['Fried chicken', 'Hamburgers', 'Fish'], star: 3 },
            { q: 'What happens on Black Friday?', a: 'Many stores have big sales.', bad: ['People stay home and fast.', 'Schools start.', 'There is a big parade.'], star: 2 }
          ] },
        { id: 'us2', title: '国立公園', titleT: 'National parks', icon: '🏞️', kind: 'read',
          text: 'In 1872, Yellowstone became the first national park in the world. Today the United States has more than 60 national parks, from the deserts of Utah to the glaciers of Alaska. Many Americans plan summer road trips to visit them. Visitors hike, camp and watch animals like bears, elk and bison. The parks have one simple rule: leave no trace. Take your trash with you, stay on the trails, and do not feed the animals.',
          src: 'Original text written for Towana University (AI-assisted). Facts: U.S. National Park Service (Yellowstone established 1872).',
          gloss: [['national park', '国立公園', 3, 'a large area of nature protected by the government'], ['glaciers', '氷河', 2, 'very large areas of ice that move slowly'], ['road trips', '車の旅', 3, 'long trips by car for fun'], ['leave no trace', '跡を残さない', 3, 'leave a place exactly as you found it'], ['trails', '山道', 3, 'paths through nature for walking']],
          qs: [
            { q: 'What was special about Yellowstone in 1872?', a: 'It became the world’s first national park.', bad: ['It became a state.', 'It closed to visitors.', 'It was found by bears.'], star: 3 },
            { q: 'What does "leave no trace" mean?', a: 'Leave nature as you found it.', bad: ['Do not take photos.', 'Do not walk at night.', 'Leave your name on a rock.'], star: 3 },
            { q: 'How do many Americans visit parks?', a: 'On summer road trips', bad: ['By plane only', 'On winter ski trips', 'On school buses'], star: 2 }
          ] },
        { id: 'us3', title: '移民の国', titleT: 'A nation of immigrants', icon: '🗽', kind: 'read',
          text: 'From 1892 to 1954, about 12 million immigrants came through Ellis Island, near the Statue of Liberty in New York. They came from Ireland, Italy, Germany, Poland and many other countries. Later, many people came from Latin America and Asia, including Korea, China, Vietnam and the Philippines. This is one reason why American English has words from so many languages, like "pizza", "taco" and "kimchi". It is also why many Americans can tell you where their grandparents came from.',
          src: 'Original text written for Towana University (AI-assisted). Facts: National Park Service, Ellis Island (about 12 million immigrants, 1892–1954).',
          gloss: [['immigrants', '移民', 3, 'people who come to live in a new country'], ['including', '〜をふくめて', 3, 'with something as part of a group'], ['grandparents', '祖父母', 3, 'the parents of your parents']],
          qs: [
            { q: 'What was Ellis Island?', a: 'A place where many immigrants entered the US', bad: ['A national park', 'A famous restaurant', 'A university'], star: 3 },
            { q: 'Why does American English have words like "taco" and "kimchi"?', a: 'People came from many countries and brought their words.', bad: ['Americans invented them.', 'They are old English words.', 'Schools teach them.'], star: 3 },
            { q: 'About how many immigrants came through Ellis Island?', a: 'About 12 million', bad: ['About 12 thousand', 'About 1 million', 'About 120 million'], star: 2 }
          ] }
      ] }
    ] },
    { id: 'S3', title: '2年 秋学期', titleT: 'Sophomore · Fall', cefr: 'B1', life: '英語の国で暮らせる（仕事はまだ少し大変）', lifeT: 'live in an English-speaking country (work is still a bit hard)', can: '仕事のメールや会議、市場の話の要点がわかる', canT: 'get the main points of work emails, meetings and market talk', subjects: [
      { id: 'b1v', code: 'ENG 201', title: 'ビジネス英語', titleT: 'Business English', credits: 3, cat: 'req', goals: [['Use the language of meetings and email', ['mail']], ['Talk about stocks and markets', ['market']]], units: [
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
      { id: 'b1r', code: 'ENG 202', title: '形態論 I：語根', titleT: 'Morphology I: Word Roots', descT: 'Roots are the “kanji” of English: learn one root and unlock many words.', credits: 3, cat: 'maj', goals: [['Use common prefixes to guess meanings', ['rt1']], ['Recognize core Latin roots in new words', ['rt2']]], units: [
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
      { id: 'b1s', code: 'ENG 203', title: 'つづり III', titleT: 'Spelling III', credits: 3, cat: 'maj', goals: [['Spell tricky intermediate words correctly', ['sp2']]], units: [
        { id: 'sp2', title: 'よく間違えるつづり 2', titleT: 'Tricky spellings 2', icon: '🖊️', kind: 'spell',
          words: [
            ['accommodate', '対応する', 3, 'accomodate', 'acommodate', 'accommadate'], ['recommend', 'すすめる', 3, 'reccomend', 'recomend', 'reccommend'],
            ['guarantee', '保証する', 3, 'garantee', 'guarentee', 'guaranty'], ['occurrence', '出来事', 2, 'occurence', 'ocurrence', 'occurrance'],
            ['colleague', '同僚', 3, 'collegue', 'colleage', 'coleague'], ['committee', '委員会', 2, 'commitee', 'comittee', 'committe'],
            ['maintenance', '保守', 2, 'maintainance', 'maintenence', 'maintanance'], ['privilege', '特権', 2, 'priviledge', 'privelege', 'privilage'],
            ['government', '政府', 3, 'goverment', 'governmant', 'govenment'], ['successful', '成功した', 3, 'succesful', 'successfull', 'sucessful']
          ] }
      ] },
      { id: 'b1g', code: 'ENG 204', title: '中級文法', titleT: 'Intermediate grammar', credits: 3, cat: 'req', goals: [['Use the present perfect (have been, have done)', ['g3pp']], ['Use if-sentences about real situations', ['g3if']], ['Use the passive (is made, was built)', ['g3pas']]], units: [
        { id: 'g3pp', title: '現在完了', titleT: 'I have been, I have done', icon: '🧳', kind: 'grammar',
          rule: ['I *have been* to Japan. (some time in my life)', 'She *has lived* here *for* ten years. (and still does)', 'I *went* to Japan *in 2019*. (a finished time → past)'],
          ruleT: 'have/has + past participle = life experience or from the past until now · with a finished time (yesterday, in 2019) use the past',
          items: [
            ['I have visited Seattle twice.', 'I have visit Seattle twice.', 'visited', 3, ['visit', 'visited', 'visiting']],
            ['She has worked here since 2020.', 'She have worked here since 2020.', 'has', 3, ['have', 'has', 'is']],
            ['I saw him yesterday.', 'I have seen him yesterday.', 'saw', 3, ['saw', 'have seen', 'see']],
            ['Have you ever eaten kimchi?', 'Have you ever ate kimchi?', 'eaten', 3, ['ate', 'eaten', 'eat']],
            ['We have known each other for years.', 'We have knew each other for years.', 'known', 2, ['knew', 'known', 'know']]
          ] },
        { id: 'g3if', title: 'もし〜なら（現実）', titleT: 'If it rains, I will…', icon: '🌧️', kind: 'grammar',
          rule: ['*If* it *rains*, I *will* stay home.', 'Not: If it will rain …', '*If* you *heat* ice, it *melts*. (always true)'],
          ruleT: 'if + present, will + verb (a real future) · if + present, present (always true) · no "will" after if',
          items: [
            ['If it rains, I will stay home.', 'If it will rain, I will stay home.', 'rains', 3, ['rains', 'will rain', 'rained']],
            ['If you heat ice, it melts.', 'If you heat ice, it will melted.', 'melts', 3, ['melts', 'melted', 'melting']],
            ['If she calls, I will tell you.', 'If she will call, I tell you.', 'calls', 3, ['calls', 'will call', 'called']],
            ['We will be late if we don’t leave now.', 'We will be late if we won’t leave now.', 'don’t', 2, ['don’t', 'won’t', 'didn’t']]
          ] },
        { id: 'g3pas', title: '受け身', titleT: 'It is made, it was built', icon: '🏗️', kind: 'grammar',
          rule: ['Cars *are made* in this factory.', 'The bridge *was built* in 1937.', 'English *is spoken* in many countries.'],
          ruleT: 'be (is/are/was/were) + past participle · use it when the action matters more than who did it',
          items: [
            ['The bridge was built in 1937.', 'The bridge was build in 1937.', 'built', 3, ['build', 'built', 'building']],
            ['English is spoken in many countries.', 'English is speak in many countries.', 'spoken', 3, ['speak', 'spoke', 'spoken']],
            ['These phones are made in Korea.', 'These phones is made in Korea.', 'are', 3, ['is', 'are', 'be']],
            ['The package was delivered this morning.', 'The package delivered this morning.', 'was', 2, ['was', 'is', 'has']]
          ] }
      ] },
      { id: 'b1ge', code: 'GEN 205', stage: 2, title: 'Core Reading II（社会と考え）', titleT: 'Core Reading II: Society and ideas', credits: 3, cat: 'gen', goals: [['Explain American tipping customs', ['ge1'], ['c']], ['Explain how sleep affects memory', ['ge2'], ['c']], ['Discuss the pros and cons of working from home', ['ge3'], ['c']], ['Know the key words', ['ge1', 'ge2', 'ge3'], ['w']]], area: 'society', core: true, units: [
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
      { id: 'b1w', code: 'ENG 206', title: 'Writing 102：メールと短い意見文', titleT: 'Writing 102: Emails and short opinions', credits: 3, cat: 'req', goals: [['Write a polite email with a clear request', ['w2mail'], ['c']], ['Write a short opinion with a reason and an example', ['w2op'], ['c']], ['Join ideas with the right linking words', ['w2link']]], units: [
        { id: 'w2mail', title: 'ていねいなメール', titleT: 'A polite email', icon: '✉️', kind: 'read',
          text: 'Subject: Question about my order. Dear Customer Service, I ordered a blue jacket (order #4521) on May 3, but I received a black one. Could you please send me the blue jacket, or tell me how to return this one? I have attached a photo of the label. Thank you for your help. Best regards, Mina Park. — A good email has a clear subject line, a polite greeting, the problem in one or two sentences, a clear request ("Could you please …?"), and a polite closing.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['received', '受け取った', 3, 'got something that was sent'], ['attached', '添付した', 3, 'added a file to an email'], ['label', 'ラベル', 2, 'a small piece of paper with information on a product'], ['closing', '結び', 2, 'the polite words at the end of a letter or email']],
          qs: [
            { q: 'What is Mina’s problem?', a: 'She got a black jacket instead of a blue one.', bad: ['Her jacket was too small.', 'Her order never arrived.', 'She paid twice.'], star: 3 },
            { q: 'Which sentence is Mina’s request?', a: 'Could you please send me the blue jacket?', bad: ['I ordered a blue jacket.', 'Thank you for your help.', 'I have attached a photo.'], star: 3 },
            { q: 'What should a good email have, according to the text?', a: 'A clear subject, the problem, a clear request and a polite closing', bad: ['A long story about your day', 'Only the order number', 'Many questions at once'], star: 2 }
          ] },
        { id: 'w2op', title: '短い意見文', titleT: 'A short opinion', icon: '💭', kind: 'read',
          text: 'Should students wear school uniforms? In my opinion, yes. The main reason is that uniforms save time and money. For example, my younger brother never has to choose clothes in the morning, and my parents spend less on fashion. Some people say uniforms stop students from showing their personality. That is true, but students can still show who they are through their ideas and activities. For these reasons, I think uniforms are a good idea. — Notice the shape: opinion, reason, example, the other side, and a short conclusion.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['uniforms', '制服', 3, 'the same clothes that everyone in a group wears'], ['in my opinion', '私の意見では', 3, 'used before saying what you think'], ['personality', '個性', 3, 'the special character of a person'], ['conclusion', '結論', 3, 'the final part that gives the main idea again']],
          qs: [
            { q: 'What is the writer’s opinion?', a: 'Uniforms are a good idea.', bad: ['Uniforms should be banned.', 'Uniforms are too expensive.', 'It depends on the school.'], star: 3 },
            { q: 'What example does the writer give?', a: 'The younger brother never has to choose clothes.', bad: ['Teachers like uniforms.', 'Uniforms are colorful.', 'The writer’s school has no uniforms.'], star: 3 },
            { q: 'How does the writer answer the other side?', a: 'Students can still show who they are through ideas and activities.', bad: ['The other side is completely wrong.', 'Personality does not matter.', 'The writer does not answer it.'], star: 3 }
          ] },
        { id: 'w2link', title: 'つなぎのことば', titleT: 'Linking words', icon: '🔗', kind: 'grammar', set: ['because', 'so', 'however', 'for example'],
          rule: ['I stayed home *because* I was sick. (reason)', 'I was sick, *so* I stayed home. (result)', 'It was cheap. *However*, it broke soon. (contrast)', 'I like fruit, *for example* apples. (example)'],
          ruleT: 'because = reason · so = result · however = contrast (new sentence) · for example = an example',
          items: [
            ['I was tired, so I went to bed early.', 'I was tired, because I went to bed early.', 'so', 3],
            ['She was late because the bus broke down.', 'She was late so the bus broke down.', 'because', 3],
            ['The hotel was cheap. However, it was very noisy.', 'The hotel was cheap. So, it was very noisy.', 'However', 3],
            ['I like many sports, for example tennis and swimming.', 'I like many sports, however tennis and swimming.', 'for example', 2]
          ] }
      ] },
      { id: 'sp201', code: 'ENG 207', title: 'Speaking & Presenting 201：調べて話す', titleT: 'Speaking & Presenting 201', credits: 3, cat: 'req', core: true, goals: [['Describe a place clearly', ['sp1t'], ['c']], ['Give a short opinion with reasons', ['sp2t'], ['c']], ['Answer questions in an interview', ['sp3t'], ['c']], ['Know useful phrases for talking', ['sp1t', 'sp2t', 'sp3t'], ['w']]], units: [
        { id: 'sp1t', title: '場所を紹介する', titleT: 'Describing a place', icon: '📍', kind: 'story',
          lines: [
            ['M', 'I’d like to tell you about my favorite place in Seattle: Pike Place Market.'],
            ['M', 'It’s right next to the water, so you can see the boats.'],
            ['M', 'The best part is the fish market. The workers throw big fish to each other!'],
            ['M', 'It gets very crowded on weekends, so I recommend going early in the morning.'],
            ['M', 'If you visit, don’t forget to try the clam chowder.']
          ],
          src: 'Original text written for Towana University (AI-assisted). Pike Place Market is a real public market in Seattle.',
          gloss: [['I’d like to tell you about', '〜について紹介します', 3, 'a polite way to start a short talk'], ['the best part', 'いちばんいいところ', 3, 'the most enjoyable or important part'], ['crowded', '混んでいる', 3, 'full of people'], ['don’t forget to', '忘れずに〜して', 3, 'a friendly way to remind someone to do something']],
          qs: [
            { q: 'What is Mina’s favorite part of the market?', a: 'Where the workers throw fish', bad: ['Where you watch the boats', 'The parking lot', 'The flower shop'], star: 3 },
            { q: 'When does Mina recommend going?', a: 'Early in the morning', bad: ['On weekend afternoons', 'Late at night', 'Only in summer'], star: 3 },
            { q: 'How does Mina start her talk?', a: 'I’d like to tell you about…', bad: ['Any questions?', 'In summary…', 'Don’t forget…'], star: 2 }
          ] },
        { id: 'sp2t', title: '意見を短く話す', titleT: 'A short opinion, out loud', icon: '🗨️', kind: 'story',
          lines: [
            ['J', 'Mina, do you think people should work from home?'],
            ['M', 'I think it depends. For focused work, home is great.'],
            ['M', 'For example, I write reports faster at home because it’s quiet.'],
            ['M', 'But for new people, the office is better. They can learn by watching others.'],
            ['M', 'So my answer is: a mix of both.']
          ],
          gloss: [['it depends', '場合による', 3, 'the answer changes with the situation'], ['focused', '集中した', 3, 'giving all your attention to one thing'], ['a mix of both', '両方の組み合わせ', 3, 'some of each of two things']],
          qs: [
            { q: 'What is Mina’s final answer?', a: 'A mix of home and office', bad: ['Always work from home', 'Always work in the office', 'She does not know'], star: 3 },
            { q: 'Why does Mina work faster at home?', a: 'It is quiet.', bad: ['She sleeps more.', 'Her boss is there.', 'The internet is faster.'], star: 3 },
            { q: 'Why is the office better for new people?', a: 'They can learn by watching others.', bad: ['It has free lunch.', 'It is closer to home.', 'They can work alone.'], star: 2 }
          ] },
        { id: 'sp3t', title: '面接で答える', titleT: 'Answering in an interview', icon: '💼', kind: 'story',
          lines: [
            ['B', 'Thank you for coming. Could you tell me a little about yourself?'],
            ['M', 'Sure. I’m Mina. I’ve worked in customer service for three years.'],
            ['B', 'What is one of your strengths?'],
            ['M', 'I stay calm with difficult customers. For example, last month I helped an angry customer find a lost package.'],
            ['B', 'And why do you want this job?'],
            ['M', 'I want to use English every day, and I like solving problems for people.']
          ],
          gloss: [['tell me about yourself', '自己紹介してください', 3, 'a common first question in an interview'], ['strengths', '強み', 3, 'things you are good at'], ['calm', '落ち着いた', 3, 'not angry, nervous or excited'], ['solving', '解決する', 3, 'finding an answer to a problem']],
          qs: [
            { q: 'What strength does Mina talk about?', a: 'Staying calm with difficult customers', bad: ['Speaking many languages', 'Working fast', 'Selling a lot'], star: 3 },
            { q: 'How does Mina support her strength?', a: 'She gives a real example from last month.', bad: ['She shows a certificate.', 'She says her boss agrees.', 'She does not explain.'], star: 3 },
            { q: 'Why does Mina want the job?', a: 'To use English and solve problems for people', bad: ['For a higher salary only', 'Because it is close to home', 'Because her friend works there'], star: 2 }
          ] }
      ] }
    ] },
    { id: 'S4', title: '2年 春学期', titleT: 'Sophomore · Spring', cefr: 'B1+', life: '英語で働きはじめられる（まだゆっくり）', lifeT: 'start working in English (still at a slower pace)', can: '映画や会話、身近な話題の長めの文を、ふつうの速さでだいたいわかる', canT: 'follow films, conversations and longer texts on familiar topics at normal speed', subjects: [
      // B2 の科目を足す（2026-12-03 ひびき「B2科目追加して」）：生活の聞き取り・アメリカの暮らし・心理学。文はすべてオリジナル
      { id: 'l201', code: 'ENG 208', title: 'リスニング 201：生活の英語', titleT: 'Listening 201: Real-life English', credits: 3, cat: 'maj', cefr: 'B1+', goals: [['Follow casual talk between friends and coworkers', ['li1', 'li12'], ['c']], ['Get things done on the phone', ['li2', 'li9', 'li10', 'li13'], ['c']], ['Catch the key facts in messages and announcements', ['li3', 'li5', 'li6', 'li11'], ['c']], ['Handle everyday conversations with landlords, servers and clerks', ['li7', 'li8', 'li14'], ['c']], ['Follow fast live commentary', ['li4'], ['c']], ['Know the key phrases', ['li1', 'li2', 'li3', 'li4', 'li5', 'li6', 'li7', 'li8', 'li9', 'li10', 'li11', 'li12', 'li13', 'li14'], ['w']]], units: [
        { id: 'li1', title: 'ポッドキャスト：お金の話', titleT: 'Podcast: friends talk about money', icon: '🎙️', kind: 'story',
          lines: [
            ['J', 'Okay, we’re recording. So, Mina, confession time: do you actually stick to a budget?'],
            ['M', 'Ha, kind of? I track everything, but I still splurge on concert tickets.'],
            ['J', 'Same, but for me it’s food delivery. It adds up so fast. Like, I looked last month and almost cried.'],
            ['M', 'What helped me was paying myself first. Savings go out on payday, before I can touch it.'],
            ['J', 'Huh. So the money’s just gone before you can blow it.'],
            ['M', 'Exactly. Out of sight, out of mind.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a casual podcast. It is general advice, not financial advice.',
          gloss: [['confession', '告白', 2, 'telling the truth about something you feel a little bad about'], ['stick to', '守る・続ける', 3, 'to keep following a plan or rule'], ['splurge', '散財する', 2, 'to spend a lot of money on something you enjoy'], ['paying myself first', '先に自分に払う（先取り貯金）', 3, 'saving money as soon as you are paid, before spending'], ['blow it', '使い果たす', 2, 'in casual talk, to spend money quickly and carelessly'], ['out of sight, out of mind', '見えなければ忘れる', 3, 'you stop thinking about things you cannot see']],
          qs: [
            { q: 'What is Jake’s money problem?', a: 'He spends too much on food delivery.', bad: ['He buys too many concert tickets.', 'He has no job.', 'He never checks his spending.'], star: 3 },
            { q: 'What does Mina do on payday?', a: 'She moves money into savings right away.', bad: ['She buys concert tickets.', 'She checks her bank once a year.', 'She orders food to celebrate.'], star: 3 },
            { q: '"Out of sight, out of mind" means …', a: 'If you cannot see the money, you do not think about spending it.', bad: ['You should hide your bank card.', 'Saving is hard to understand.', 'You should check your money every day.'], star: 2 }
          ] },
        { id: 'li2', title: '電話：カスタマーサービス', titleT: 'Phone call: customer service', icon: '☎️', kind: 'story',
          lines: [
            ['B', 'Thanks for calling. You’re speaking with Lin. How can I help you today?'],
            ['M', 'Hi. My internet has been down since last night, and I work from home.'],
            ['B', 'I’m sorry to hear that. Can I get the account holder’s name, please?'],
            ['M', 'Mina Park. P-A-R-K.'],
            ['B', 'Thanks. I see an outage in your area. A crew is on it, and it should be back up by noon.'],
            ['M', 'Okay. Is there any way to get a credit for the lost day?'],
            ['B', 'Absolutely. I’ve applied a one-day credit to your next bill. Anything else I can help with?']
          ],
          src: 'Original script written for Towana University (AI-assisted). The company and people are fictional.',
          gloss: [['down', '止まっている', 3, 'not working (for a system or the internet)'], ['account holder', '契約者', 3, 'the person whose name is on the account'], ['on it', '対応中で', 3, 'already working on a problem'], ['back up', '復旧して', 3, 'working again'], ['a credit', '返金・値引き', 3, 'money taken off what you must pay'], ['anything else', 'ほかにご用は', 3, 'a polite question at the end of a service call']],
          qs: [
            { q: 'Why is Mina calling?', a: 'Her internet is not working.', bad: ['Her bill is too high.', 'She wants to move.', 'She wants a faster plan.'], star: 3 },
            { q: 'When should the internet work again?', a: 'By noon', bad: ['Tonight', 'Next week', 'In one hour'], star: 3 },
            { q: 'What does Mina get in the end?', a: 'A one-day credit on her next bill', bad: ['A new router', 'A free month', 'A visit from a technician'], star: 3 }
          ] },
        { id: 'li3', title: '留守電：歯医者から', titleT: 'Voicemail from the dentist', icon: '📞', kind: 'story',
          lines: [
            ['N', 'Hi, this message is for Mina Park. This is Kelly calling from Bright Smile Dental.'],
            ['N', 'I’m calling to confirm your cleaning this Thursday, the twelfth, at three fifteen.'],
            ['N', 'Please arrive ten minutes early to fill out some forms, and bring your insurance card.'],
            ['N', 'If you need to reschedule, give us a call at least twenty-four hours ahead, or there’s a fifty-dollar fee.'],
            ['N', 'Our number is five-five-five, two-oh-one, eight-eight-four-oh. Thanks, and have a great day.']
          ],
          src: 'Original script written for Towana University (AI-assisted). The clinic and phone number are fictional (555 numbers are not real).',
          gloss: [['twelfth', '12日', 2, 'number 12 in order, used for dates'], ['cleaning', '歯のクリーニング', 2, 'a visit to have your teeth cleaned'], ['have a great day', '良い一日を', 3, 'a friendly way to end a call or talk'], ['insurance card', '保険証', 3, 'a card that shows you have health insurance'], ['give us a call', 'お電話ください', 3, 'a friendly way to say “call us”'], ['ahead', '前もって', 3, 'before a certain time']],
          qs: [
            { q: 'When is Mina’s visit?', a: 'Thursday at 3:15', bad: ['Tuesday at 3:15', 'Thursday at 3:50', 'Friday at 2:15'], star: 3 },
            { q: 'What does Mina need to bring?', a: 'Her insurance card', bad: ['Fifty dollars', 'Her passport', 'Her old X-rays'], star: 3 },
            { q: 'What happens if she changes the time less than a day before?', a: 'She pays a fifty-dollar fee.', bad: ['She loses her insurance.', 'Nothing happens.', 'She must wait a month.'], star: 3 }
          ] },
        { id: 'li4', title: 'スポーツ実況：最後の2分', titleT: 'Sports radio: the last two minutes', icon: '🏀', kind: 'story',
          lines: [
            ['A', 'Two minutes left, and the Hawks are down by three. You can feel the tension in here, folks.'],
            ['A', 'Reed brings it up the court, looks left, finds Ortiz in the corner… Ortiz for three… it’s good! Tie game!'],
            ['A', 'Timeout on the floor. What a comeback. The Hawks were down fifteen at halftime.'],
            ['A', 'Thirty seconds to go. Reed drives, he’s fouled! He’ll go to the line for two.'],
            ['A', 'First one… good. Second one… good! The Hawks lead by two with four seconds left!'],
            ['A', 'The pass is in, a desperate shot from half court… no good! The Hawks win it! Unbelievable!']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of live basketball radio. The teams and players are fictional.',
          gloss: [['down by three', '3点負けている', 3, 'behind by three points'], ['tension', '緊張', 3, 'a feeling of worry and excitement before something happens'], ['tie game', '同点', 3, 'both teams have the same score'], ['comeback', '逆転・追い上げ', 3, 'when a team that was losing starts to win'], ['fouled', 'ファウルを受けた', 2, 'hit or stopped by a player against the rules'], ['desperate', '必死の', 2, 'tried with little hope, because there is no other choice']],
          qs: [
            { q: 'What happened in the game?', a: 'The Hawks came back from far behind and won.', bad: ['The Hawks lost by two.', 'The game ended in a tie.', 'The Hawks led the whole game.'], star: 3 },
            { q: 'How did Ortiz tie the game?', a: 'With a three-point shot from the corner', bad: ['With two free throws', 'With a shot from half court', 'With a pass to Reed'], star: 3 },
            { q: 'Why did Reed go to the line?', a: 'He was fouled.', bad: ['He called a timeout.', 'It was halftime.', 'He missed a shot.'], star: 2 }
          ] },
        { id: 'li5', title: '空港のアナウンス', titleT: 'Airport gate announcement', icon: '🛫', kind: 'story', hook: 'Your gate just changed, and the announcement is fast. Can you catch the new number?',
          lines: [
            ['S', 'Good afternoon, passengers on Flight 482 to Chicago. We have a gate change.'],
            ['S', 'This flight will now depart from Gate C14, not B7. Again, Gate C14.'],
            ['S', 'Due to a late-arriving aircraft, our new departure time is 4:50 p.m., about forty minutes behind schedule.'],
            ['S', 'We’ll begin boarding in about twenty minutes, starting with passengers who need extra time, followed by Group 1.'],
            ['S', 'Please have your boarding pass and ID ready. We apologize for the inconvenience, and thank you for your patience.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of an airport announcement. The flight is fictional.',
          gloss: [['depart', '出発する', 3, 'leave, especially to start a trip'], ['behind schedule', '予定より遅れて', 3, 'later than planned'], ['boarding pass', '搭乗券', 3, 'a ticket that lets you get on a plane'], ['inconvenience', '不便', 3, 'a small problem that causes trouble']],
          qs: [
            { q: 'Where should passengers go now?', a: 'Gate C14', bad: ['Gate B7', 'Gate C40', 'Gate B14'], star: 3 },
            { q: 'Why is the flight late?', a: 'The plane arrived late from another trip.', bad: ['The weather in Chicago is bad.', 'A passenger is missing.', 'The crew is sick.'], star: 3 },
            { q: 'Who gets on the plane first?', a: 'People who need more time', bad: ['Group 1', 'People going to Chicago for work', 'People with no bags'], star: 2 }
          ] },
        { id: 'li6', title: '機長からのお知らせ', titleT: 'A word from the captain', icon: '✈️', kind: 'story', hook: 'The captain says “a little bumpy.” Should you be worried?',
          lines: [
            ['K', 'Folks, this is your captain speaking. We’re cruising at thirty-six thousand feet.'],
            ['K', 'We’re expecting some light chop over the next twenty minutes or so, so I’ve turned on the seat belt sign.'],
            ['K', 'Nothing to worry about, it’s just a little bumpy. Please stay in your seats with your belts fastened.'],
            ['K', 'The good news is we’ve got a tailwind, so we should land about fifteen minutes early, around 6:10 local time.'],
            ['K', 'Weather in Denver is clear and cold, about twenty-eight degrees. Sit back, relax, and enjoy the rest of the flight.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of an in-flight announcement. The flight is fictional.',
          gloss: [['cruising', '巡航している', 2, 'flying or moving at a steady speed'], ['chop', '小さな揺れ', 2, 'small, quick movements of a plane in the air'], ['fastened', '締めた', 3, 'closed or tied so it stays in place'], ['tailwind', '追い風', 2, 'wind blowing from behind that helps you go faster']],
          qs: [
            { q: 'Why is the seat belt sign on?', a: 'Some light turbulence is expected.', bad: ['The plane is landing now.', 'There is a fire.', 'Food is being served.'], star: 3 },
            { q: 'Why will they arrive early?', a: 'Wind from behind is pushing the plane.', bad: ['The pilot is flying lower.', 'They skipped a stop.', 'The weather is warm.'], star: 3 },
            { q: 'What is the weather like at the destination?', a: 'Clear and below freezing', bad: ['Rainy and warm', 'Snowy and windy', 'Cloudy and hot'], star: 2 }
          ] },
        { id: 'li7', title: '大家さんと話す', titleT: 'Talking to the landlord', icon: '🔧', kind: 'story', hook: 'The heater is broken and the rent is going up. How do you push back politely?',
          lines: [
            ['M', 'Hi, Mr. Russo. The heater in my bedroom stopped working again on Sunday.'],
            ['R', 'Again? Okay, I’ll have the repair guy swing by. Does Wednesday morning work for you?'],
            ['M', 'Wednesday’s fine. Also, I got your letter about the rent going up a hundred and fifty dollars.'],
            ['R', 'Yeah, my costs went up too. Taxes, insurance, you name it.'],
            ['M', 'I understand, but that’s a big jump. If I sign for another year, could we meet halfway, say seventy-five?'],
            ['R', 'Hmm… a full year? You’ve been a good tenant. Let me think it over and get back to you by Friday.']
          ],
          src: 'Original script written for Towana University (AI-assisted). The people are fictional.',
          gloss: [['swing by', 'ちょっと寄る', 3, 'visit a place quickly'], ['you name it', 'なんでも', 2, 'and many other things too'], ['meet halfway', '歩み寄る', 3, 'agree to a deal between what two people want'], ['tenant', '借り主', 3, 'a person who pays rent to live in a place']],
          qs: [
            { q: 'What does Mina offer?', a: 'To stay another year if the increase is cut in half', bad: ['To pay the full increase now', 'To fix the heater herself', 'To move out on Friday'], star: 3 },
            { q: 'Why does the landlord say he raised the rent?', a: 'His own expenses grew.', bad: ['Mina broke the heater.', 'He wants to sell the building.', 'Mina pays late.'], star: 3 },
            { q: 'What will happen on Wednesday?', a: 'Someone will come to repair the heater.', bad: ['Mina will sign a new lease.', 'The rent will go up.', 'Mr. Russo will call her back.'], star: 2 }
          ] },
        { id: 'li8', title: 'レストランで注文', titleT: 'Ordering at a restaurant', icon: '🍽️', kind: 'story', hook: 'The server talks fast and asks four questions at once. Ready?',
          lines: [
            ['W', 'Hi there, welcome in! Can I start you off with something to drink? We’ve got a lemonade special today.'],
            ['M', 'Just water for now, thanks. Is the pasta special very spicy? And does it have nuts? I’m allergic.'],
            ['W', 'It’s got a little kick, but not too much. No nuts, but let me double-check with the kitchen to be safe.'],
            ['M', 'Great, thank you. Then I’ll have the pasta, and could I get the dressing on the side for the salad?'],
            ['W', 'You got it. And will this be on one check, or are you splitting it?'],
            ['M', 'One check is fine. Oh, and could we get a box for leftovers later?']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of an American restaurant. The people are fictional.',
          gloss: [['start you off', 'まずお持ちする', 2, 'bring the first thing you order'], ['a little kick', '少しピリッとする', 2, 'a slightly spicy or strong taste'], ['on the side', '別の皿で', 3, 'served separately, not mixed in'], ['leftovers', '食べ残し', 3, 'food that is not finished and can be eaten later']],
          qs: [
            { q: 'Why does the server want to ask the kitchen?', a: 'To be sure there is nothing that could cause Mina’s allergy', bad: ['To check if the lemonade is free', 'To ask how spicy Mina wants it', 'To find a table'], star: 3 },
            { q: 'How does Mina want her salad?', a: 'With the dressing in a separate dish', bad: ['With no dressing at all', 'With extra nuts', 'Very spicy'], star: 3 },
            { q: 'What does Mina ask for at the end?', a: 'A container to take uneaten food home', bad: ['Separate checks', 'Another drink', 'The dessert menu'], star: 2 }
          ] },
        { id: 'li9', title: '電話面接', titleT: 'A phone interview', icon: '💼', kind: 'story', hook: '“So, tell me about yourself.” What should you say in the first thirty seconds?',
          lines: [
            ['B', 'Thanks for making time today, Mina. To start, could you walk me through your background?'],
            ['M', 'Sure. I’ve worked in planning at a finance company for four years, mostly on our mobile app.'],
            ['M', 'Last year I led a small project that cut the sign-up steps from nine to four, and sign-ups went up thirty percent.'],
            ['B', 'Impressive. What are you looking for in your next role?'],
            ['M', 'I’d like to work closer to investment products, where I can combine data and customer insight.'],
            ['B', 'Great. Do you have any questions for me?'],
            ['M', 'Yes, what does success look like in this role after the first six months?']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a job phone screen. The people and companies are fictional.',
          gloss: [['walk me through', '順に説明する', 3, 'explain something step by step'], ['background', '経歴', 3, 'your past education and work experience'], ['led', '率いた', 3, 'was in charge of (past of lead)'], ['insight', '洞察', 3, 'a clear, deep understanding of something']],
          qs: [
            { q: 'What result does Mina give as proof of her skills?', a: 'Her project raised sign-ups by 30%.', bad: ['She worked at four companies.', 'She wrote nine apps.', 'She managed a bank branch.'], star: 3 },
            { q: 'What kind of job does she want next?', a: 'One nearer to investment products, using data and customer understanding', bad: ['A job with fewer customers', 'A sales job abroad', 'The same job she has now'], star: 3 },
            { q: 'Why is her final question a good one?', a: 'It shows she cares about doing well in the job.', bad: ['It asks about vacation days.', 'It is about the salary only.', 'It repeats the interviewer’s question.'], star: 2 }
          ] },
        { id: 'li10', title: 'オンライン診療', titleT: 'A video call with the doctor', icon: '🩺', kind: 'story', hook: 'Describing pain in English is hard. Here are the questions doctors usually ask.',
          lines: [
            ['D', 'Hi, Mina. Can you hear me okay? What’s been going on?'],
            ['M', 'I’ve had a sore throat and a low fever for three days. It hurts when I swallow.'],
            ['D', 'On a scale of one to ten, how bad is the pain? Any cough or trouble breathing?'],
            ['M', 'Maybe a five. A little cough, but breathing is fine.'],
            ['D', 'Okay. It sounds like a viral infection, so antibiotics won’t help. Rest, drink plenty of fluids, and you can take something for the fever.'],
            ['D', 'If it isn’t better in a week, or if you have trouble breathing, come in to the clinic right away.']
          ],
          src: 'Original script written for Towana University (AI-assisted). The people are fictional. It is not medical advice.',
          gloss: [['sore throat', 'のどの痛み', 3, 'pain in the throat'], ['on a scale of', '〜段階で', 3, 'using numbers to show how much'], ['viral', 'ウイルス性の', 3, 'caused by a virus'], ['fluids', '水分', 3, 'liquids such as water or juice']],
          qs: [
            { q: 'Why won’t the doctor give antibiotics?', a: 'The illness is probably caused by a virus.', bad: ['Mina is allergic.', 'The pain is too small.', 'The pharmacy is closed.'], star: 3 },
            { q: 'When should Mina go to the clinic?', a: 'If she is not better in a week or cannot breathe well', bad: ['Tomorrow morning', 'Only if her cough stops', 'Never'], star: 3 },
            { q: 'How does Mina describe her pain level?', a: 'Five out of ten', bad: ['One out of ten', 'Ten out of ten', 'Three out of ten'], star: 2 }
          ] },
        { id: 'li11', title: 'ラジオの交通情報', titleT: 'Traffic and weather on the radio', icon: '🚗', kind: 'story', hook: 'Two minutes of radio can save you an hour in traffic, if you catch the right detail.',
          lines: [
            ['A', 'Traffic and weather on the eights. If you’re heading downtown on I-5, give yourself extra time.'],
            ['A', 'A crash near exit 165 has two left lanes blocked, and backups stretch about three miles.'],
            ['A', 'Your best bet is Highway 99 or the light rail. Crews expect to clear the scene in about an hour.'],
            ['A', 'Meanwhile, the bridge is moving well in both directions.'],
            ['A', 'As for the weather, rain this morning, tapering off by noon, with a high of fifty-four. Grab that umbrella.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a local radio update. The crash is fictional.',
          gloss: [['heading', '向かっている', 3, 'going toward a place'], ['backups', '渋滞', 2, 'lines of cars that cannot move quickly'], ['your best bet', 'いちばんいい手', 3, 'the best thing you can do'], ['tapering off', 'だんだん弱まる', 2, 'slowly becoming less']],
          qs: [
            { q: 'What advice does the host give drivers going downtown?', a: 'Take another highway or the train.', bad: ['Use the two left lanes.', 'Wait until tomorrow.', 'Drive faster on I-5.'], star: 3 },
            { q: 'How long will the problem last?', a: 'About an hour', bad: ['All day', 'About three miles', 'Until noon tomorrow'], star: 3 },
            { q: 'What will the weather be like in the afternoon?', a: 'The rain should stop, and it will be cool.', bad: ['Heavy snow', 'Hot and sunny all day', 'Stronger rain'], star: 2 }
          ] },
        { id: 'li12', title: 'オンライン会議', titleT: 'A video meeting', icon: '💻', kind: 'story', hook: '“You’re on mute!” Five phrases every online meeting uses.',
          lines: [
            ['J', 'Okay, looks like everyone’s here. Carlos, I think you’re on mute.'],
            ['C', 'Sorry, sorry! Can you hear me now? Okay. Quick update: the survey closed yesterday with about four hundred responses.'],
            ['J', 'Nice. Mina, can you take a first pass at the results by Thursday?'],
            ['M', 'Sure, I can have a rough draft by Thursday, but the final charts might slip to Monday.'],
            ['J', 'That works. Let’s circle back on Monday then. Carlos, can you send everyone the raw data?'],
            ['C', 'Will do. I’ll drop the link in the chat right after this call.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a work video call. The people are fictional.',
          gloss: [['on mute', 'ミュートで', 3, 'with your microphone turned off'], ['take a first pass', 'ざっと取りかかる', 2, 'do a first, quick version of a task'], ['slip', '遅れる', 3, 'happen later than planned'], ['circle back', 'あとでまた話す', 3, 'return to a topic later']],
          qs: [
            { q: 'What will Mina deliver by Thursday?', a: 'A rough version of the results', bad: ['The final charts', 'The raw data', 'A new survey'], star: 3 },
            { q: 'What will Carlos do after the call?', a: 'Share a link to the data in the chat', bad: ['Write the final report', 'Close the survey', 'Call each person'], star: 3 },
            { q: 'Why did nobody hear Carlos at first?', a: 'His microphone was turned off.', bad: ['He was late.', 'The internet was down.', 'He was speaking Spanish.'], star: 2 }
          ] },
        { id: 'li13', title: '銀行からの不正利用の電話', titleT: 'A fraud alert from the bank', icon: '🛡️', kind: 'story', hook: 'A real bank and a scammer can sound the same. One question tells them apart.',
          lines: [
            ['B', 'Hello, this is the fraud department at Harbor Bank. Am I speaking with Mina Park?'],
            ['M', 'Yes, speaking.'],
            ['B', 'We noticed two unusual charges on your card: $480 at an electronics store in Miami, and $12 at a gas station. Did you make these?'],
            ['M', 'No, I’ve never been to Miami. But wait, how do I know this call is really from my bank?'],
            ['B', 'Good question. We will never ask for your PIN or a code we text you. You can hang up and call the number on the back of your card.'],
            ['M', 'Okay, I’ll do that. Thanks.']
          ],
          src: 'Original script written for Towana University (AI-assisted). The bank and people are fictional. Real advice: never share PINs or one-time codes on the phone.',
          gloss: [['fraud', '詐欺・不正', 3, 'illegal tricks used to get money'], ['charges', '請求・利用額', 3, 'amounts of money taken for something you buy'], ['hang up', '電話を切る', 3, 'end a phone call'], ['PIN', '暗証番号', 3, 'a secret number for a bank card']],
          qs: [
            { q: 'Why does the bank call Mina?', a: 'There are purchases on her card she may not have made.', bad: ['She forgot to pay a bill.', 'She won a prize.', 'Her card is expiring.'], star: 3 },
            { q: 'What is the safest thing Mina can do?', a: 'Call back using the number printed on her card', bad: ['Give the caller her PIN', 'Read out the code sent to her phone', 'Visit the store in Miami'], star: 3 },
            { q: 'What will a real bank never ask for?', a: 'Your secret number or a code sent by text', bad: ['Your name', 'Whether you made a purchase', 'If you have time to talk'], star: 3 }
          ] },
        { id: 'li14', title: '返品カウンター', titleT: 'Returning something at the store', icon: '🧾', kind: 'story', hook: 'No receipt? You might still get your money back if you know what to ask.',
          lines: [
            ['M', 'Hi, I’d like to return this jacket. It’s a little too tight in the shoulders.'],
            ['E', 'Sure. Do you have the receipt?'],
            ['M', 'I don’t, sorry. It was a gift, but the tags are still on.'],
            ['E', 'No problem. Without a receipt, I can give you store credit for the current price, or you can exchange it for another size.'],
            ['M', 'An exchange sounds good. Do you have it in a large?'],
            ['E', 'Let me check in the back… you’re in luck, we’ve got one left. Want to try it on first? The fitting rooms are right over there.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of an American store. The people are fictional.',
          gloss: [['receipt', 'レシート', 3, 'a paper that shows what you paid'], ['store credit', 'その店で使えるクレジット', 3, 'money you can spend only at that store'], ['exchange', '交換', 3, 'giving something back and getting something else'], ['fitting rooms', '試着室', 3, 'small rooms in a store where you try on clothes']],
          qs: [
            { q: 'Why does Mina want to return the jacket?', a: 'It does not fit well.', bad: ['It is broken.', 'She does not like the color.', 'It was too expensive.'], star: 3 },
            { q: 'What can Mina get without a receipt?', a: 'Credit for that store or a different size', bad: ['Her money back in cash', 'Nothing at all', 'A free jacket'], star: 3 },
            { q: 'What does Mina decide to do?', a: 'Swap it for a bigger size', bad: ['Take store credit', 'Keep the jacket', 'Come back tomorrow'], star: 2 }
          ] }
      ] },
      { id: 'lvus', code: 'ENG 209', title: '米国生活の英語', titleT: 'English for Life in the United States', descT: 'Renting, banking, the DMV and small talk: the English you need when you move to the US.', credits: 3, cat: 'maj', cefr: 'B1+', goals: [['Use the words for renting, banks and credit', ['lu1', 'lu2']], ['Handle a home problem and set up daily services', ['lu3', 'lu13', 'lu14'], ['c']], ['Explain how money systems work: credit, insurance and taxes', ['lu4', 'lu5', 'lu6'], ['c']], ['Stay safe and get care: driving, emergencies and shopping', ['lu7', 'lu8', 'lu9'], ['c']], ['Explain American customs at work and in daily life', ['lu10', 'lu11', 'lu12'], ['c']]], units: [
        { id: 'lu1', title: '部屋を借りる', titleT: 'Renting a home', icon: '🔑', kind: 'vocab',
          words: [
            ['lease', '賃貸契約', 3, '📝', 'a contract to rent a home for a set time'], ['security deposit', '敷金', 3, '💰', 'money you pay before moving in, returned if nothing is damaged'],
            ['utilities', '光熱費', 3, '💡', 'services such as power, water and gas'], ['tenant', '借り主', 3, '🧍', 'a person who rents a home'],
            ['sublet', '又貸しする', 2, '🔁', 'to rent your rented home to someone else for a while'], ['furnished', '家具つきの', 2, '🛋️', 'with furniture already in it'],
            ['maintenance', '修理・管理', 3, '🔧', 'the work of keeping a building in good condition'], ['application fee', '申込料', 2, '🧾', 'money you pay when you apply to rent'],
            ['month-to-month', '月ごとの契約', 2, '🗓️', 'a rental that goes on one month at a time, with no long contract'], ['amenities', '共用設備', 2, '🏊', 'useful extras such as a gym, pool or laundry room']
          ],
          sentences: [
            { s: 'The lease is for twelve months.', m: '契約は12か月です。', blank: 'lease', opts: ['lease', 'tenant', 'deposit', 'fee'], star: 3 },
            { s: 'Are utilities included in the rent?', m: '光熱費は家賃にふくまれますか？', blank: 'utilities', opts: ['utilities', 'amenities', 'tenants', 'leases'], star: 3 },
            { s: 'I sent a maintenance request about the sink.', m: 'シンクの修理依頼を出しました。', blank: 'maintenance', opts: ['maintenance', 'application', 'utilities', 'lease'], star: 2 }
          ] },
        { id: 'lu2', title: '銀行とクレジット', titleT: 'Banks and credit', icon: '🏦', kind: 'vocab',
          words: [
            ['checking account', '普通預金口座（決済用）', 3, '🧾', 'a bank account for everyday payments'], ['savings account', '貯蓄口座', 3, '🐖', 'a bank account for keeping money and earning a little interest'],
            ['credit score', '信用スコア', 3, '📈', 'a number that shows how safely you borrow and pay back'], ['overdraft', '残高不足の引き落とし', 2, '⛔', 'taking out more money than you have in your account'],
            ['direct deposit', '給与の振り込み', 3, '⬇️', 'pay sent straight into your bank account'], ['wire transfer', '電信送金', 2, '🌐', 'a fast way to send money from one bank to another'],
            ['routing number', '銀行番号', 2, '🔢', 'a number that shows which US bank an account is at'], ['minimum payment', '最低支払額', 3, '🪙', 'the smallest amount you must pay on a card each month'],
            ['late fee', '延滞料', 3, '⌛', 'money you pay because you paid after the due date'], ['due date', '支払期日', 3, '📆', 'the last day to pay']
          ],
          sentences: [
            { s: 'My salary comes by direct deposit.', m: '給料は口座に直接振り込まれます。', blank: 'direct', opts: ['direct', 'wire', 'late', 'minimum'], star: 3 },
            { s: 'Paying on time helps your credit score.', m: '期日どおりに払うと信用スコアが上がります。', blank: 'credit', opts: ['credit', 'savings', 'routing', 'checking'], star: 3 },
            { s: 'If you miss the due date, you pay a late fee.', m: '期日をすぎると延滞料がかかります。', blank: 'late', opts: ['late', 'due', 'early', 'minimum'], star: 2 }
          ] },
        { id: 'lu3', title: 'ヒーターがこわれた', titleT: 'Calling about a broken heater', icon: '🥶', kind: 'story',
          lines: [
            ['M', 'Hi Carlos, it’s Mina in 3B. Sorry to bother you, but the heater stopped working last night.'],
            ['C', 'Oh no. Is it making any noise, or just blowing cold air?'],
            ['M', 'Just cold air. It got down to fifty-five degrees in here.'],
            ['C', 'That’s no good. I can have someone come by tomorrow between nine and twelve. Does that work?'],
            ['M', 'I have work, but is it okay if they let themselves in?'],
            ['C', 'Sure, we’ll give you a heads-up before we enter. In the meantime, I’ll drop off a space heater tonight.'],
            ['M', 'That would be great. Thanks so much.']
          ],
          src: 'Original script written for Towana University (AI-assisted). The people are fictional.',
          gloss: [['sorry to bother you', 'お手数ですが', 3, 'a polite way to start asking for help'], ['blowing', '吹き出している', 2, 'pushing air out'], ['let themselves in', '自分で鍵をあけて入る', 2, 'to open the door and go in without help'], ['a heads-up', '事前の知らせ', 3, 'a short warning before something happens'], ['in the meantime', 'それまでの間', 3, 'until something else happens'], ['space heater', '小型ヒーター', 2, 'a small heater you can carry to warm one room']],
          qs: [
            { q: 'What is the problem in Mina’s apartment?', a: 'The heater blows only cold air.', bad: ['The heater is too loud.', 'The door does not lock.', 'The water is cold.'], star: 3 },
            { q: 'What will Carlos do tonight?', a: 'Bring a small heater.', bad: ['Fix the heater himself.', 'Call Mina’s work.', 'Change the lock.'], star: 3 },
            { q: 'Why does Mina ask if the repair person can let themselves in?', a: 'She will be at work.', bad: ['She lost her key.', 'She is sick.', 'She is moving out.'], star: 2 }
          ] },
        { id: 'lu4', title: '信用スコアって何？', titleT: 'What is a credit score?', icon: '📊', kind: 'read',
          text: 'In the United States, a three-digit number follows you almost everywhere: your credit score. Most scores run from 300 to 850, and a higher score tells lenders that you are likely to pay back what you borrow. Landlords may check it before they rent you an apartment, and it can change the interest rate on a car loan by several percentage points. Newcomers are often surprised to find that they have no score at all, because their history from home does not count. The main factors are simple. Paying every bill on time matters most. Using only a small part of your credit limit helps, too; many advisers suggest staying under 30 percent. A long history raises your score, so closing your oldest card can hurt. To build a score from zero, many people start with a secured card, which is backed by a deposit, and pay it off in full each month.',
          src: 'Original text written for Towana University (AI-assisted). It explains the US system in general terms; it is not financial advice.',
          gloss: [['three-digit', '3けたの', 2, 'with three numbers, such as 720'], ['lenders', '貸し手', 3, 'banks or companies that lend money'], ['newcomers', '新しく来た人', 3, 'people who have just arrived in a place'], ['credit limit', '利用限度額', 3, 'the most you are allowed to borrow on a card'], ['secured card', 'デポジット型カード', 2, 'a credit card backed by money you pay first'], ['in full', '全額', 3, 'all of it, not just part']],
          qs: [
            { q: 'What is the text mainly about?', a: 'A credit score affects much of US life, and you can build one with simple habits.', bad: ['Credit cards are dangerous for newcomers.', 'Scores from other countries count in the US.', 'Only car buyers need a credit score.'], star: 3 },
            { q: 'Why do many newcomers have no score?', a: 'Their credit history from home does not count.', bad: ['They pay all bills late.', 'They use too many cards.', 'Scores are only for citizens.'], star: 3 },
            { q: 'Which habit would lower a score?', a: 'Closing your oldest card', bad: ['Paying every bill on time', 'Using under 30% of your limit', 'Paying a secured card in full'], star: 3 }
          ] },
        { id: 'lu5', title: '医療保険のことば', titleT: 'How health insurance works', icon: '🏥', kind: 'read', hook: 'You pay every month, and you still pay at the doctor. Here is why.',
          text: 'Health insurance in the United States has its own vocabulary, and knowing it can save you a lot of money. The premium is what you pay every month just to have the insurance, even if you never see a doctor. The deductible is the amount you must pay yourself each year before the insurance starts paying most costs. If your deductible is $1,500, you pay the first $1,500 of covered care. A copay is a fixed fee for a visit, such as $30 to see a doctor. Most plans also have a network: doctors and hospitals that have agreed on prices with your insurer. Going out of network can cost much more. Plans with low premiums usually have high deductibles, so young, healthy people often choose them, while people who expect many visits may pay more each month for lower costs later.',
          src: 'Original text written for Towana University (AI-assisted), explaining common U.S. health insurance terms. It is general information, not advice.',
          gloss: [['premium', '保険料', 3, 'money paid regularly for insurance'], ['deductible', '免責額', 3, 'what you pay yourself before insurance pays'], ['covered', '保険の対象の', 3, 'included in what the insurance pays for'], ['copay', '自己負担額（定額）', 3, 'a fixed amount you pay for each visit'], ['network', '提携先のネットワーク', 3, 'the doctors and hospitals that work with your insurer'], ['insurer', '保険会社', 3, 'a company that sells insurance']],
          qs: [
            { q: 'What do you pay even if you never get sick?', a: 'The monthly premium', bad: ['The deductible', 'The copay', 'The out-of-network fee'], star: 3 },
            { q: 'If your deductible is $1,500, what happens with your first $1,500 of care?', a: 'You pay it yourself.', bad: ['The insurance pays all of it.', 'It is free.', 'Your employer pays it.'], star: 3 },
            { q: 'Who might choose a plan with a low monthly cost?', a: 'Healthy people who rarely see a doctor', bad: ['People with many hospital visits', 'People who want no deductible', 'Doctors'], star: 3 }
          ] },
        { id: 'lu6', title: '税金の申告', titleT: 'Filing your taxes', icon: '🧾', kind: 'read', hook: 'Every spring, Americans do something most Japanese and Korean workers never have to do.',
          text: 'In many countries, employers handle most of their workers’ income tax. In the United States, most people must file a tax return themselves every year. Federal returns are usually due on April 15. During the year, your employer withholds some tax from each paycheck, a bit like a down payment. In January, the employer sends you a form called a W-2, which shows how much you earned and how much tax was already withheld. When you file, you calculate the tax you actually owe. If too much was withheld, you get a refund, and many people look forward to it every spring. If too little was withheld, you must pay the difference. Most people now file online with tax software, and many states have their own income tax return as well.',
          src: 'Original text written for Towana University (AI-assisted), explaining the basics of U.S. income tax filing. It is general information, not tax advice.',
          gloss: [['file', '提出する', 3, 'officially send a document to an organization'], ['tax return', '確定申告書', 3, 'a form you send to the government to report income and tax'], ['federal', '連邦の', 3, 'of the national government of the United States'], ['withholds', '源泉徴収する', 3, 'keeps back part of your pay to pay tax'], ['refund', '還付金', 3, 'money paid back to you'], ['owe', '支払う義務がある', 3, 'need to pay money to someone']],
          qs: [
            { q: 'What does a W-2 show?', a: 'Your pay for the year and the tax already taken out', bad: ['Your bank balance', 'Your health insurance plan', 'Your next salary'], star: 3 },
            { q: 'Why do many people get money back in spring?', a: 'More tax was taken from their pay than they really owed.', bad: ['The government gives everyone a bonus.', 'They filed late.', 'Their employer forgot to pay them.'], star: 3 },
            { q: 'When are federal returns usually due?', a: 'April 15', bad: ['January 1', 'December 31', 'July 4'], star: 2 }
          ] },
        { id: 'lu7', title: 'アメリカで運転する', titleT: 'Driving rules to know', icon: '🚦', kind: 'read', hook: 'In most U.S. states you may turn right on a red light. But never pass this yellow vehicle.',
          text: 'Driving in the United States is mostly straightforward, but a few rules surprise visitors. In most places, you may turn right at a red light after coming to a complete stop, unless a sign says “No turn on red.” New York City is a well-known exception. At a four-way stop, every car must stop, and the car that arrived first goes first; if two arrive together, the one on the right goes first. School buses deserve special attention. When a school bus flashes red lights and puts out its stop sign, traffic usually must stop in both directions, and passing it can bring a heavy fine. Driver’s licenses are handled by each state, usually at an office called the DMV. Speed limits are in miles per hour, so 65 means about 105 kilometers per hour.',
          src: 'Original text written for Towana University (AI-assisted). Rules vary by state; always check local laws.',
          gloss: [['straightforward', 'わかりやすい', 3, 'easy to understand or do'], ['complete stop', '完全停止', 3, 'when a car stops moving totally'], ['exception', '例外', 3, 'something that does not follow the usual rule'], ['flashes', '点滅させる', 2, 'turns a light on and off quickly'], ['fine', '罰金', 3, 'money you must pay for breaking a rule'], ['speed limits', '制限速度', 3, 'the fastest speed allowed on a road']],
          qs: [
            { q: 'When may you turn right at a red light?', a: 'After stopping fully, if no sign forbids it', bad: ['Only at night', 'Without stopping', 'Never in any state'], star: 3 },
            { q: 'What should drivers do when a school bus shows its stop sign?', a: 'Stop, usually even on the other side of the road', bad: ['Pass it slowly', 'Honk the horn', 'Turn right on red'], star: 3 },
            { q: 'How fast is a 65 limit in kilometers per hour?', a: 'About 105', bad: ['About 65', 'About 40', 'About 150'], star: 2 }
          ] },
        { id: 'lu8', title: '緊急のとき', titleT: 'Emergency or urgent care?', icon: '🚑', kind: 'read', hook: 'A sprained ankle can cost $200 or $2,000, depending on which door you walk through.',
          text: 'In a real emergency, such as chest pain, a serious injury or trouble breathing, call 911 or go straight to a hospital emergency room, often called the ER. Emergency rooms must treat everyone, but they are designed for serious cases, and a visit can be very expensive. For problems that need attention today but are not life-threatening, like a high fever, a small cut that needs stitches, or a sprained ankle, an urgent care clinic is often a better choice. Many are open in the evening and on weekends, waits are usually shorter, and the cost is typically far lower than the ER. For minor issues, many insurers also offer telehealth, a video visit with a doctor from home. Before you need it, find the nearest urgent care and check whether it is in your insurance network.',
          src: 'Original text written for Towana University (AI-assisted). It is general information, not medical advice. In an emergency, call 911.',
          gloss: [['emergency room', '救急外来', 3, 'the part of a hospital for very urgent cases'], ['life-threatening', '命にかかわる', 3, 'so serious that a person could die'], ['stitches', '縫合', 2, 'thread used to close a cut in the skin'], ['sprained', 'ねんざした', 2, 'injured by twisting a joint'], ['typically', 'ふつうは', 3, 'usually; in most cases'], ['minor', '軽い', 3, 'small and not serious']],
          qs: [
            { q: 'Where should you go with chest pain?', a: 'The emergency room, or call 911', bad: ['An urgent care clinic next week', 'A video visit tomorrow', 'A pharmacy'], star: 3 },
            { q: 'Why is urgent care often better for a sprained ankle?', a: 'It is usually quicker and much cheaper.', bad: ['It is always free.', 'Emergency rooms do not treat ankles.', 'It is open only in the morning.'], star: 3 },
            { q: 'What does the writer suggest doing ahead of time?', a: 'Find a nearby clinic that works with your insurance.', bad: ['Buy stitches at home.', 'Call 911 to ask questions.', 'Avoid getting insurance.'], star: 2 }
          ] },
        { id: 'lu9', title: 'スーパーで買い物', titleT: 'Shopping at the supermarket', icon: '🛍️', kind: 'read', hook: 'The price tag says $10.00, but you pay $10.88. Nobody made a mistake.',
          text: 'Shopping in an American supermarket can be confusing at first. Prices for fruit, vegetables and meat are often shown per pound, which is about 450 grams. Many stores have a free membership card that gives you lower prices, so the price on the shelf may show two numbers: one for members and one for everyone else. The biggest surprise for many visitors is sales tax. In most states, the price on the tag does not include tax; it is added at the register, so a $10 item may cost $10.88. Each state, and sometimes each city, sets its own rate, and a few states, such as Oregon, have no statewide sales tax. Many states do not tax basic groceries at all. Finally, bring your own bags, because some cities charge a small fee for them.',
          src: 'Original text written for Towana University (AI-assisted). Sales tax rules vary by state and city.',
          gloss: [['per pound', '1ポンドあたり', 3, 'for each pound in weight'], ['membership', '会員', 3, 'being a member of a group or club'], ['shelf', '棚', 3, 'a flat board for putting things on'], ['register', 'レジ', 3, 'the place where you pay in a store'], ['statewide', '州全体の', 2, 'in the whole state'], ['groceries', '食料品', 3, 'food and things you buy at a supermarket']],
          qs: [
            { q: 'Why might you pay more than the shelf price?', a: 'Tax is often added only when you pay.', bad: ['The cashier made a mistake.', 'Bags are always $1.', 'Members pay more.'], star: 3 },
            { q: 'What does a free store card usually give you?', a: 'Cheaper prices on some items', bad: ['Free bags forever', 'No sales tax', 'Weight in kilograms'], star: 3 },
            { q: 'How heavy is a pound?', a: 'About 450 grams', bad: ['About 1 kilogram', 'About 100 grams', 'About 2 kilograms'], star: 2 }
          ] },
        { id: 'lu10', title: '雑談の決まり', titleT: 'The rules of small talk', icon: '💬', kind: 'read', hook: '“How are you?” is not really a question. So what do you say?',
          text: 'Americans are often described as friendly, and small talk is a big part of that. A cashier or coworker may ask, “How are you?” or “How’s it going?” This is usually a greeting, not a real question. The expected answer is short and positive, like “Good, thanks! How about you?” A long story about your headache would surprise people. Safe topics include the weather, weekend plans, sports, food and local events. Compliments are common too; a stranger might say, “I love your jacket,” and a simple “Thank you!” is the right response. Questions about salary, age, weight or religion are usually avoided with people you do not know well. Personal space matters as well: most Americans like to keep about an arm’s length between themselves and others when talking.',
          src: 'Original text written for Towana University (AI-assisted), describing common customs. Habits vary from person to person and region to region.',
          gloss: [['small talk', '雑談', 3, 'light, friendly conversation about everyday things'], ['greeting', 'あいさつ', 3, 'something you say when you meet someone'], ['compliments', 'ほめ言葉', 3, 'nice things you say about someone'], ['stranger', '知らない人', 3, 'a person you do not know'], ['religion', '宗教', 3, 'a belief in a god or gods'], ['personal space', 'パーソナルスペース', 3, 'the distance people like to keep from others']],
          qs: [
            { q: 'What is the best reply when a cashier asks how you are?', a: 'A short, friendly answer and the same question back', bad: ['A detailed health report', 'Silence', 'A question about their salary'], star: 3 },
            { q: 'Which topic is usually avoided with new acquaintances?', a: 'How much money someone earns', bad: ['The weather', 'Weekend plans', 'Local sports'], star: 3 },
            { q: 'How should you respond when a stranger praises your jacket?', a: 'Just say thank you.', bad: ['Explain where you bought it and the price.', 'Say it is not very nice.', 'Ignore them.'], star: 2 }
          ] },
        { id: 'lu11', title: '祝日と季節の行事', titleT: 'Holidays through the year', icon: '🦃', kind: 'read', hook: 'Why do millions of Americans travel on the fourth Thursday of November?',
          text: 'The American year is shaped by a few big holidays. Thanksgiving, on the fourth Thursday of November, is one of the most important. Families gather, often traveling long distances, to share a large meal, usually with turkey, stuffing and pumpkin pie. The next day is Black Friday, when stores offer huge discounts and the holiday shopping season begins. The Fourth of July celebrates the Declaration of Independence in 1776 with fireworks, parades and barbecues. Memorial Day, at the end of May, honors soldiers who died in service and is also seen as the unofficial start of summer, while Labor Day, in early September, marks the end. Halloween, on October 31, is not a day off, but children dress up in costumes and go from door to door saying “Trick or treat!” to collect candy.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['gather', '集まる', 3, 'come together in one place'], ['stuffing', '詰め物（料理）', 2, 'bread mixed with herbs, cooked inside or beside a turkey'], ['declaration', '宣言', 3, 'an official statement'], ['parades', 'パレード', 3, 'public events where people march through streets'], ['honors', '敬意を表す', 3, 'shows respect for someone'], ['costumes', '仮装', 3, 'clothes that make you look like someone or something else']],
          qs: [
            { q: 'What happens the day after Thanksgiving?', a: 'Big sales start the holiday shopping season.', bad: ['Children collect candy.', 'People watch fireworks.', 'Summer officially begins.'], star: 3 },
            { q: 'Which holiday is seen as the unofficial start of summer?', a: 'Memorial Day', bad: ['Labor Day', 'Halloween', 'Thanksgiving'], star: 3 },
            { q: 'What does the Fourth of July celebrate?', a: 'The country’s independence in 1776', bad: ['The harvest', 'Workers', 'The end of summer'], star: 2 }
          ] },
        { id: 'lu12', title: 'アメリカの職場', titleT: 'Work culture in the US', icon: '🗂️', kind: 'read', hook: 'You can be let go tomorrow, and you can quit tomorrow. What is “at-will” work?',
          text: 'Workplaces in the United States can feel different from those in East Asia. In almost every state, employment is “at will”: an employer can end a job at any time for almost any legal reason, and a worker can quit at any time too. Still, it is polite and common to give two weeks’ notice before leaving, and doing so helps you get good references later. Paid time off, or PTO, is set by each company rather than by national law, and ten to fifteen days a year is typical at many full-time jobs. Communication tends to be direct but friendly. Managers often expect employees to speak up in meetings and share ideas, even if they are new. Job titles matter less than results, and it is normal to call your boss by their first name.',
          src: 'Original text written for Towana University (AI-assisted). Laws and customs vary by state and company; this is general information.',
          gloss: [['at will', '随意（いつでも解約できる）', 3, 'able to be ended at any time by either side'], ['notice', '予告', 3, 'information that something will happen, given in advance'], ['references', '推薦者・照会先', 3, 'people who say what kind of worker you are'], ['paid time off', '有給休暇', 3, 'days off work that you are still paid for'], ['direct', '率直な', 3, 'saying clearly what you mean'], ['speak up', '発言する', 3, 'say what you think, especially in a group']],
          qs: [
            { q: 'What does “at-will” employment mean?', a: 'Either side can end the job at almost any time.', bad: ['Workers must stay for ten years.', 'Jobs are given by the government.', 'You must give two years’ notice.'], star: 3 },
            { q: 'Why give two weeks’ notice if it is not required?', a: 'It is polite and helps you get good references.', bad: ['It is the law in every state.', 'You get double pay.', 'It gives you more PTO.'], star: 3 },
            { q: 'What do managers often expect from new employees in meetings?', a: 'To share their ideas', bad: ['To stay silent for a year', 'To use their boss’s full title', 'To take notes only'], star: 2 }
          ] },
        { id: 'lu13', title: '郵便と荷物', titleT: 'Mail and packages', icon: '📦', kind: 'read', hook: 'A package “left at the front door” in America is normal. So is a missing one.',
          text: 'Most mail in the United States is delivered by the U.S. Postal Service, or USPS, six days a week. Every address has a ZIP code, a five-digit number that shows the delivery area. Private companies such as UPS and FedEx deliver many packages too. One surprise for visitors is that couriers usually leave packages at the front door without asking for a signature, unless the sender requests one. This is convenient but risky; stolen packages, taken by so-called “porch pirates,” are a common problem in some neighborhoods. Many people use delivery lockers, have packages sent to their workplace, or track deliveries on their phones so they can bring boxes inside quickly. To send a letter, you need a stamp; a “Forever” stamp stays valid for a standard letter even after prices go up.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['delivered', '配達された', 3, 'brought to a person or place'], ['digit', '桁・数字', 3, 'any number from 0 to 9'], ['couriers', '配達業者', 2, 'people or companies that deliver packages'], ['signature', '署名', 3, 'your name written by you'], ['lockers', 'ロッカー', 3, 'small boxes with doors that lock'], ['valid', '有効な', 3, 'legally or officially acceptable']],
          qs: [
            { q: 'What is a ZIP code?', a: 'A number that shows the delivery area', bad: ['A type of stamp', 'A password for lockers', 'A package tracking app'], star: 3 },
            { q: 'Why do some people use lockers or work addresses?', a: 'Packages left outside can be stolen.', bad: ['Couriers do not deliver to homes.', 'Lockers are always free.', 'Stamps are cheaper there.'], star: 3 },
            { q: 'What is special about a “Forever” stamp?', a: 'It still works for a normal letter after price increases.', bad: ['It is free.', 'It is only for packages.', 'It expires in one year.'], star: 2 }
          ] },
        { id: 'lu14', title: '携帯と公共料金', titleT: 'Phones, power and internet', icon: '🔌', kind: 'read', hook: 'New in the US and no credit history? Here is how to get a phone and electricity anyway.',
          text: 'Setting up daily services is one of the first jobs after moving to the United States. For phones, there are two main choices. A contract, or postpaid, plan often includes a discount on a new phone but usually requires a credit check. A prepaid plan is paid in advance each month, needs no credit check, and can be canceled easily, which makes it popular with newcomers. Utilities such as electricity, gas and water are often set up by calling or visiting the provider’s website with your address and move-in date. Without a credit history, a company may ask for a deposit, which is usually returned after a year of on-time payments. Internet service often comes from one or two local providers, and it is worth asking about introductory prices that rise after twelve months.',
          src: 'Original text written for Towana University (AI-assisted). Rules vary by company and state.',
          gloss: [['postpaid', '後払いの', 2, 'paid after you use the service'], ['credit check', '信用調査', 3, 'a look at your history of borrowing and paying back'], ['canceled', '解約された', 3, 'stopped officially'], ['newcomers', '新しく来た人', 3, 'people who have recently arrived'], ['utilities', '公共料金のサービス', 3, 'services like electricity, gas and water'], ['introductory', '初回の・お試しの', 2, 'offered at the beginning to attract new customers']],
          qs: [
            { q: 'Why do many new arrivals choose prepaid phone plans?', a: 'No credit check is needed and it is easy to stop.', bad: ['They include a free phone.', 'They are always faster.', 'They are required by law.'], star: 3 },
            { q: 'What might a utility company ask for if you have no credit history?', a: 'A deposit returned later if you pay on time', bad: ['A higher monthly rate forever', 'A letter from your school', 'Nothing at all'], star: 3 },
            { q: 'What should you ask an internet provider about?', a: 'Whether the low starting price goes up later', bad: ['Their favorite holiday', 'Their ZIP code', 'Free electricity'], star: 2 }
          ] }
      ] },
      { id: 'b2d', code: 'ENG 210H', title: '英語で議論 I', titleT: 'Discussing in English I', credits: 3, cat: 'req', goals: [['Give and support opinions politely', ['disc1']], ['Link ideas clearly in a discussion', ['disc2']]], hard: true, units: [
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
      { id: 'psy', code: 'GEN 211', stage: 1, title: '教養：心理学概論', titleT: 'Gen ed: Survey of Psychology', descT: 'Why we put things off, why losses hurt more, why rewards can backfire: 14 short stories from psychology.', credits: 3, cat: 'gen', area: 'society', cefr: 'B1+', goals: [['Explain how habits, putting things off and stress work', ['py1', 'py2', 'py4'], ['c']], ['Explain how memory and sleep work', ['py5', 'py6'], ['c']], ['Explain how other people and first impressions shape our judgment', ['py3', 'py7'], ['c']], ['Explain common biases in decisions', ['py8', 'py9', 'py10'], ['c']], ['Explain what motivates us and makes us happy', ['py11', 'py12', 'py13', 'py14'], ['c']], ['Know the key words', ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11', 'py12', 'py13', 'py14'], ['w']]], units: [
        { id: 'py1', title: '習慣はどうできる', titleT: 'How habits form', icon: '🔁', kind: 'read',
          text: 'Why do you check your phone the moment you wake up? Psychologists describe many habits as a loop with three parts. First comes a cue, something that triggers the behavior, like the alarm going off. Then comes the routine itself: you reach for the phone. Finally there is a reward, such as a small burst of news or messages. Repeat the loop enough times, and the behavior becomes automatic; you no longer decide to do it. This explains why willpower alone often fails. Instead of fighting the routine, it is usually easier to change the cue or the reward. If you keep your phone in another room, the cue disappears. If you want a new habit, attach it to something you already do: after I pour my coffee, I will read one page. Research suggests that new habits take weeks or even months to feel natural, so missing one day is not a disaster. What matters is getting back on track.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas in psychology.',
          gloss: [['loop', '輪・くり返し', 2, 'a set of steps that keeps repeating'], ['behavior', '行動', 3, 'the way a person acts'], ['cue', 'きっかけ', 3, 'a signal that tells you to start doing something'], ['willpower', '意志の力', 3, 'the strength to control what you do'], ['disaster', '大失敗', 3, 'something very bad that causes a lot of trouble'], ['back on track', '元の調子にもどる', 3, 'doing the right thing again after a problem']],
          qs: [
            { q: 'What does the writer say about habits?', a: 'Habits run as a loop, and changing the cue or reward works better than willpower alone.', bad: ['Phones are bad for everyone.', 'Habits never change.', 'Willpower is the only way to change.'], star: 3 },
            { q: 'In the example, what is the cue?', a: 'The alarm going off', bad: ['Reaching for the phone', 'Reading the news', 'Pouring coffee'], star: 3 },
            { q: 'What should you do if you miss a day?', a: 'Get back on track; it is not a disaster.', bad: ['Start the habit over from week one.', 'Give up the habit.', 'Change the reward.'], star: 2 }
          ] },
        { id: 'py2', title: 'なぜ先のばしにする', titleT: 'Why we put things off', icon: '⏳', kind: 'read',
          text: 'Almost everyone procrastinates sometimes, but it is not simply laziness. Many researchers now see it as a problem of managing feelings. When a task makes us feel bored, anxious or unsure, avoiding it brings quick relief. We clean the kitchen, scroll through videos, or answer easy emails instead. The relief is real, but short, and the task is still waiting, now with less time. One useful trick is to make the first step tiny: open the document and write one sentence. Starting is often the hardest part, and once we begin, the bad feeling usually shrinks. Another is to be kind to yourself. In one study, students who forgave themselves for putting off studying for one exam procrastinated less before the next one. Blaming yourself tends to add more bad feelings, which makes avoiding the task even more tempting.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported research on procrastination.',
          gloss: [['procrastinates', '先のばしにする', 3, 'delays doing something that should be done'], ['laziness', '怠け', 2, 'not wanting to work or make an effort'], ['relief', '安心・ほっとすること', 3, 'a good feeling when something bad stops'], ['shrinks', '小さくなる', 2, 'becomes smaller'], ['forgave', '許した', 2, 'stopped being angry at someone (past of forgive)'], ['tempting', 'ひかれる', 2, 'making you want to do something']],
          qs: [
            { q: 'According to the text, what is procrastination mainly about?', a: 'Avoiding bad feelings', bad: ['Being lazy', 'Having too much free time', 'Not being smart enough'], star: 3 },
            { q: 'Why does a tiny first step help?', a: 'Starting is hard, and the bad feeling often shrinks once you begin.', bad: ['Small tasks are more fun.', 'It makes the deadline later.', 'It gives you a reward.'], star: 3 },
            { q: 'What happened to students who forgave themselves?', a: 'They put off studying less the next time.', bad: ['They studied less.', 'They got lower grades.', 'They stopped taking exams.'], star: 3 }
          ] },
        { id: 'py3', title: '第一印象は消えにくい', titleT: 'Why first impressions stick', icon: '👀', kind: 'read',
          text: 'We often form an opinion of a person within seconds, and that first impression is surprisingly hard to change. Part of the reason is the halo effect: if we notice one good quality, such as a warm smile, we tend to assume other good qualities too, like honesty or intelligence. Another reason is confirmation bias. Once we have an opinion, we pay more attention to information that supports it and quietly ignore what does not. If a new coworker arrives late on the first day, we may remember every later delay and forget the many days they were early. None of this means first impressions are always wrong. But it does mean that good decisions, in hiring or in friendship, need more than a quick feeling. Some companies now use the same set of questions for every job candidate, so that a strong first impression does not decide everything.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas in social psychology.',
          gloss: [['first impression', '第一印象', 3, 'the opinion you form when you first meet someone'], ['halo effect', 'ハロー効果', 3, 'when one good quality makes us think a person is good in other ways'], ['hiring', '採用', 3, 'choosing and employing new workers'], ['confirmation bias', '確証バイアス', 3, 'noticing only information that supports what we already believe'], ['coworker', '同僚', 3, 'a person you work with'], ['candidate', '候補者', 3, 'a person who is trying to get a job or position']],
          qs: [
            { q: 'What is the writer’s main point about first impressions?', a: 'First impressions are hard to change because of mental shortcuts, so big decisions need more than a feeling.', bad: ['First impressions are always wrong.', 'People should smile more at work.', 'Companies should not hire late people.'], star: 3 },
            { q: 'Which example shows the halo effect?', a: 'Thinking a person with a warm smile is also honest', bad: ['Remembering every time a coworker is late', 'Asking every candidate the same questions', 'Changing your mind after many days'], star: 3 },
            { q: 'Why do some companies ask every candidate the same questions?', a: 'So a quick first impression does not decide everything', bad: ['To make interviews shorter', 'To find the friendliest person', 'Because candidates ask them to'], star: 3 }
          ] },
        { id: 'py4', title: 'ストレスから立ち直る力', titleT: 'Bouncing back from stress', icon: '🌿', kind: 'read',
          text: 'Stress is not always the enemy. A little pressure before a presentation can sharpen your focus. The trouble starts when stress stays high for weeks with no recovery. Psychologists use the word resilience for the ability to bounce back, and the good news is that it is not a fixed trait. It can be built. Three things show up again and again in research. The first is connection: people who have someone to talk to recover faster. The second is the basics, which sound boring but work: sleep, movement and regular meals. The third is how we explain bad events to ourselves. Telling yourself “this is temporary, and it is only one part of my life” protects you better than “this always happens, and it ruins everything.” Resilient people still feel pain. The difference is that they do not see it as the end of the story.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas in psychology. It is not medical advice.',
          gloss: [['sharpen', '鋭くする', 2, 'to make clearer or stronger'], ['recovery', '回復', 3, 'getting better after something bad or tiring'], ['resilience', '立ち直る力', 3, 'the ability to recover after something difficult'], ['bounce back', '立ち直る', 3, 'to return to a good state after a problem'], ['trait', '性格の特徴', 2, 'a quality that is part of who a person is'], ['temporary', '一時的な', 3, 'lasting only for a short time']],
          qs: [
            { q: 'What is the main message about resilience?', a: 'Resilience can be built through connection, healthy basics and how we explain bad events.', bad: ['All stress is bad for you.', 'Resilient people feel no pain.', 'Resilience is something you are born with.'], star: 3 },
            { q: 'When does stress become a problem?', a: 'When it stays high for weeks with no recovery', bad: ['Before every presentation', 'When you have one bad day', 'When you sleep well'], star: 3 },
            { q: 'Which thought protects you better?', a: '“This is temporary, and it is only one part of my life.”', bad: ['“This always happens to me.”', '“This ruins everything.”', '“I should never feel stress.”'], star: 3 }
          ] },
        { id: 'py5', title: '忘れるのはふつう', titleT: 'Why we forget', icon: '🧩', kind: 'read', hook: 'You will forget most of today’s new words by next week. Unless you do one simple thing.',
          text: 'In the 1880s, the German psychologist Hermann Ebbinghaus did something strange: he spent years memorizing lists of nonsense syllables, like “wid” and “zof,” and testing himself on them. He found that memory fades quickly at first. Much of a new list was gone within a day, and then the loss slowed down. This pattern is now called the forgetting curve. Ebbinghaus also found the cure. Each time he reviewed a list, it took less effort to relearn, and the memory lasted longer before fading again. Modern research agrees: spreading practice out over days and weeks, called spaced practice, beats studying the same amount in one long session. Testing yourself works even better than rereading, because pulling an answer out of memory makes it stronger. This is why apps that ask you old words again at growing intervals are effective. Forgetting is not a sign that you are bad at learning. It is the signal that it is the right time to review.',
          src: 'Original text written for Towana University (AI-assisted), based on Ebbinghaus (1885) and widely replicated research on spacing and retrieval practice.',
          gloss: [['nonsense', '意味のない', 3, 'words or ideas that have no meaning'], ['fades', '薄れる', 3, 'slowly becomes weaker and disappears'], ['cure', '治す方法', 2, 'something that solves a problem or makes a sickness go away'], ['spreading', '広げる・分ける', 3, 'dividing something over a period of time'], ['intervals', '間隔', 3, 'periods of time between two events'], ['signal', '合図', 3, 'something that tells you to do something']],
          qs: [
            { q: 'What does the forgetting curve show?', a: 'We lose a lot quickly, and then the loss slows down.', bad: ['Memory gets stronger every day.', 'We forget everything at once after a year.', 'Old people forget faster than children.'], star: 3 },
            { q: 'Which study plan works best according to the text?', a: 'Short self-tests repeated over several weeks', bad: ['Rereading notes for five hours the night before', 'Studying one list only once', 'Copying words without looking at them'], star: 3 },
            { q: 'How does the writer want you to think about forgetting?', a: 'As a sign that a review would help now', bad: ['As proof that you cannot learn', 'As something that never happens', 'As a reason to stop studying'], star: 3 }
          ] },
        { id: 'py6', title: '眠りと記憶', titleT: 'Sleep and memory', icon: '😴', kind: 'read', hook: 'Is staying up all night before an exam a smart move? Your brain disagrees.',
          text: 'Many students treat sleep as wasted time, especially before exams. Research suggests the opposite. While you sleep, your brain is busy. It seems to replay what you learned during the day and move important information into longer-term storage. In experiments, people who learn something and then sleep usually remember it better than people who learn it and stay awake for the same number of hours. Sleep before learning matters too. After a night without sleep, the brain is much less able to take in new information, a bit like a full sponge that cannot absorb more water. Lack of sleep also affects mood and attention, so tired students make more careless mistakes. An all-night study session therefore costs twice: it weakens what you learned earlier and makes it harder to think during the test. The practical advice is simple and a little boring. Study a bit every day, keep a regular bedtime, and let sleep finish the job.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported research on sleep and memory. It is not medical advice.',
          gloss: [['replay', '再生する・くり返す', 3, 'play again something that happened before'], ['storage', '保管', 3, 'keeping something so you can use it later'], ['sponge', 'スポンジ', 2, 'a soft object full of holes that holds water'], ['lack of', '〜の不足', 3, 'not having enough of something'], ['careless', '不注意な', 3, 'not paying enough attention, so you make mistakes'], ['bedtime', '寝る時間', 3, 'the time when you usually go to sleep']],
          qs: [
            { q: 'What does the brain seem to do during sleep?', a: 'It replays the day’s learning and stores it for longer.', bad: ['It deletes everything from the day.', 'It stops working completely.', 'It learns new languages on its own.'], star: 3 },
            { q: 'Why does an all-night study session “cost twice”?', a: 'It hurts both old memories and thinking on test day.', bad: ['Coffee is expensive.', 'You must study two nights.', 'It doubles the exam score.'], star: 3 },
            { q: 'What is the sponge used to explain?', a: 'A sleepless brain cannot take in much new information.', bad: ['Sleep makes you thirsty.', 'The brain is soft.', 'Water helps memory.'], star: 2 }
          ] },
        { id: 'py7', title: 'みんなに合わせる', titleT: 'Going along with the group', icon: '👥', kind: 'read', hook: 'Three lines, one obvious answer. Why did so many people choose the wrong one?',
          text: 'In the 1950s, the psychologist Solomon Asch invited students to a simple vision test. They looked at a line and chose which of three other lines matched its length. The answer was obvious. But the room was full of actors working for Asch, and on certain rounds they all gave the same wrong answer, one by one, before the real participant spoke. Would the participant trust their eyes or the group? About three quarters of participants went along with the wrong answer at least once, although most answers overall were still correct. Later interviews showed different reasons. Some people truly began to doubt their own eyes; others knew the right answer but did not want to stand out. Asch also found that one ally changed everything. When just one other person gave the correct answer, conformity dropped sharply. The lesson for meetings, classrooms and online comments is clear: a single honest voice can make it much easier for others to say what they really think.',
          src: 'Original text written for Towana University (AI-assisted), based on Asch’s conformity experiments (1950s) as widely taught.',
          gloss: [['vision', '視覚', 3, 'the ability to see'], ['participant', '参加者', 3, 'a person who takes part in an activity or study'], ['went along with', '〜に従った', 3, 'agreed with or did what others did'], ['stand out', '目立つ', 3, 'be easy to notice because you are different'], ['ally', '味方', 2, 'a person who supports you'], ['conformity', '同調', 3, 'behaving the same way as the people around you']],
          qs: [
            { q: 'Why was the task in Asch’s study unusual?', a: 'The right answer was easy, but the other “participants” said something false.', bad: ['The lines were all the same length.', 'The participants could not see.', 'There was no correct answer.'], star: 3 },
            { q: 'What reduced conformity a lot?', a: 'Having one other person give the true answer', bad: ['Making the lines longer', 'Adding more actors', 'Giving people money'], star: 3 },
            { q: 'Why did some people give the wrong answer even when they knew the right one?', a: 'They did not want to be different from everyone.', bad: ['They wanted to win a prize.', 'They forgot the question.', 'They were paid to lie.'], star: 3 }
          ] },
        { id: 'py8', title: '損はなぜ痛い', titleT: 'Why losses hurt more', icon: '📉', kind: 'read', hook: 'Losing $100 hurts more than finding $100 feels good. How much more?',
          text: 'Imagine a coin toss. If it lands on heads, you win some money; if tails, you lose $100. How much would the win need to be before you agreed to play? Most people ask for around $200, even though a fair bet would only need a bit more than $100. The psychologists Daniel Kahneman and Amos Tversky called this loss aversion: losses feel roughly twice as strong as gains of the same size. Loss aversion explains many everyday habits. Investors often hold on to falling stocks too long, because selling would make the loss feel real. Shoppers respond more to “don’t lose your discount” than to “get a discount.” Even a free trial plays on it: once something feels like yours, giving it up hurts. Loss aversion is not always bad; it protects us from foolish risks. But knowing about it helps. Before a decision, try asking: if I did not already own this, would I choose it today?',
          src: 'Original text written for Towana University (AI-assisted), based on Kahneman and Tversky’s prospect theory (1979) as widely taught. Not financial advice.',
          gloss: [['coin toss', 'コイン投げ', 3, 'throwing a coin to decide something by chance'], ['fair', '公平な', 3, 'equal for everyone; not favoring one side'], ['aversion', '強い嫌悪', 2, 'a strong feeling of not liking something'], ['hold on to', '手放さない', 3, 'keep something and not give it away or sell it'], ['discount', '割引', 3, 'an amount taken off the usual price'], ['trial', 'お試し', 3, 'a short period to test something before you decide']],
          qs: [
            { q: 'What does the coin-toss example show?', a: 'People want a much bigger possible win than the possible loss.', bad: ['People love gambling.', 'Coins are not fair.', 'Most people refuse to play at any price.'], star: 3 },
            { q: 'Why might an investor keep a falling stock too long?', a: 'Selling would turn the loss into something painful and real.', bad: ['Selling is against the law.', 'Falling stocks always go up again.', 'They do not know the price.'], star: 3 },
            { q: 'What question does the writer suggest asking before a decision?', a: 'Would I pick this today if it were not already mine?', bad: ['How much did I pay for it?', 'What do my friends own?', 'Is it on sale?'], star: 3 }
          ] },
        { id: 'py9', title: '最初の数字に引っぱられる', titleT: 'The power of the first number', icon: '⚓', kind: 'read', hook: 'A random number from a wheel changed people’s guesses about Africa. How?',
          text: 'In a famous experiment, Kahneman and Tversky spun a wheel that secretly stopped only at 10 or 65. Participants were then asked whether the percentage of African countries in the United Nations was higher or lower than that number, and then to give their own estimate. People who saw 10 guessed about 25 percent on average; people who saw 65 guessed about 45 percent. A number they knew was random still pulled their answers toward it. This effect is called anchoring. It appears wherever numbers are involved. The first price mentioned in a negotiation tends to shape the final deal. A shirt “reduced from $120 to $60” feels like a bargain because of the first number, whether or not it was ever worth $120. Even experts are affected; in some studies, judges and real estate agents were influenced by numbers that should not have mattered. The best defense is to form your own estimate before you see anyone else’s, and to ask where a number came from.',
          src: 'Original text written for Towana University (AI-assisted), based on Tversky and Kahneman (1974) and later research on anchoring.',
          gloss: [['spun', '回した', 2, 'turned around quickly (past of spin)'], ['estimate', '見積もり・推定', 3, 'a guess about a number based on what you know'], ['random', 'でたらめの・無作為の', 3, 'chosen by chance, without a plan'], ['negotiation', '交渉', 3, 'a discussion to reach an agreement'], ['bargain', 'お買い得品', 3, 'something bought for less than its usual price'], ['defense', '守り・防御', 3, 'a way to protect yourself from something']],
          qs: [
            { q: 'Why is the wheel experiment surprising?', a: 'A number people knew meant nothing still changed their guesses.', bad: ['Nobody could answer the question.', 'The wheel was broken.', 'Everyone guessed the same number.'], star: 3 },
            { q: 'How do sellers use this effect?', a: 'They show a high “before” price so the sale price seems cheap.', bad: ['They hide all prices.', 'They let customers spin a wheel.', 'They sell only to experts.'], star: 3 },
            { q: 'What defense does the writer suggest?', a: 'Make your own guess before hearing other numbers.', bad: ['Always choose the first price.', 'Never buy anything on sale.', 'Ask a judge for help.'], star: 3 }
          ] },
        { id: 'py10', title: '選択肢が多すぎると', titleT: 'Too many choices?', icon: '🍓', kind: 'read', hook: 'Twenty-four jams attracted more shoppers, but six jams sold ten times more. Or did they?',
          text: 'In a well-known study from 2000, researchers set up a tasting table for jam in a supermarket. On some days it offered 24 flavors; on others, only 6. The big display attracted more visitors, but far fewer of them bought anything: about 3 percent, compared with about 30 percent at the small display. The study made “choice overload” famous. Too many options, it suggested, can make us anxious and less likely to decide at all, or less happy with what we pick. Companies took note and cut their product lines; financial advisers noticed that people often avoid choosing a retirement plan when there are dozens of funds. Later research, however, found a more complicated picture. When scientists combined many choice studies, the average effect was close to zero. Choice overload seems to appear only under certain conditions: when options are hard to compare, when people do not know what they want, or when they feel rushed. So more choice is not always bad, but well-organized choice is usually better.',
          src: 'Original text written for Towana University (AI-assisted), based on Iyengar and Lepper (2000) and later meta-analyses of choice overload.',
          gloss: [['flavors', '味（の種類）', 3, 'different tastes of a food or drink'], ['display', '陳列・展示', 3, 'an arrangement of things for people to look at'], ['overload', '過剰な負担', 3, 'too much of something to deal with'], ['anxious', '不安な', 3, 'worried and nervous'], ['complicated', '複雑な', 3, 'having many parts, so it is hard to understand'], ['rushed', '急かされた', 3, 'made to do something too quickly']],
          qs: [
            { q: 'What happened at the large jam display?', a: 'More people stopped, but a much smaller share bought jam.', bad: ['Nobody visited it.', 'Everyone bought two jars.', 'It sold the most jam overall.'], star: 3 },
            { q: 'What did later research find?', a: 'Across many studies, the effect was usually very small.', bad: ['The effect was even bigger.', 'The jam study was never done.', 'People prefer one option only.'], star: 3 },
            { q: 'When is too much choice most likely to cause problems?', a: 'When options are hard to compare or people feel hurried', bad: ['When people know exactly what they want', 'When there are only two options', 'When the products are free'], star: 3 }
          ] },
        { id: 'py11', title: '夢中になるとき', titleT: 'Flow: losing track of time', icon: '🌊', kind: 'read', hook: 'Why does one hour of a game feel like ten minutes, and ten minutes of homework like an hour?',
          text: 'Have you ever been so absorbed in something that you forgot to eat and lost track of time? The psychologist Mihaly Csikszentmihalyi spent decades studying this feeling, which he called flow. He interviewed rock climbers, chess players, surgeons and painters, and later asked ordinary people to write down what they were doing when an electronic pager beeped at random moments. Flow appeared most often when two things matched: the challenge of the activity and the person’s skill. If a task is far too hard, we feel anxious. If it is far too easy, we feel bored. In the narrow channel between, attention becomes complete, and the activity feels rewarding in itself. Clear goals and quick feedback also help, which is one reason games produce flow so easily. Csikszentmihalyi found that people often reported more flow at work than in their free time, even though they said they would rather be at home. Learning can be designed the same way: steady challenges just above your current level.',
          src: 'Original text written for Towana University (AI-assisted), based on Csikszentmihalyi’s research on flow as widely reported.',
          gloss: [['absorbed', '夢中になった', 3, 'so interested in something that you notice nothing else'], ['lost track of', '〜がわからなくなった', 3, 'stopped knowing where or what something was'], ['surgeons', '外科医', 2, 'doctors who do operations'], ['challenge', '挑戦・難しさ', 3, 'something difficult that tests your ability'], ['narrow', 'せまい', 3, 'small from one side to the other'], ['rewarding', 'やりがいのある', 3, 'giving satisfaction']],
          qs: [
            { q: 'When does flow happen most often?', a: 'When a task’s difficulty fits the person’s ability', bad: ['When a task is very easy', 'When a person is very tired', 'When there are no goals'], star: 3 },
            { q: 'Why do games often create this state?', a: 'They give clear goals and fast feedback.', bad: ['They are always easy.', 'They are played at night.', 'They have no rules.'], star: 3 },
            { q: 'What surprising result did the pager study show?', a: 'People often had more of this experience at work than at leisure.', bad: ['People never felt it at work.', 'Only artists experienced it.', 'Free time always felt better.'], star: 3 }
          ] },
        { id: 'py12', title: 'ごほうびの落とし穴', titleT: 'When rewards backfire', icon: '🎖️', kind: 'read', hook: 'Children who loved drawing were given prizes for it. Then they drew less. Why?',
          text: 'In a classic study from the early 1970s, researchers watched preschool children who already liked drawing with colored markers. Some children were told in advance that they would receive a “Good Player” certificate for drawing. Others got no reward, or got one as a surprise. A week or two later, the markers appeared again during free play. The children who had expected a reward now spent less time drawing than the others. Psychologists call this the overjustification effect. When we are paid for something we already enjoy, we may start to explain our behavior by the reward rather than by our interest, and the activity begins to feel like work. In other words, the reward can backfire. This does not mean rewards are always harmful. For boring tasks, rewards can help people start. Unexpected praise, especially praise that gives useful information, rarely causes problems. But for things people already love, such as reading or learning a language, piling on points and prizes may weaken the very interest that kept them going.',
          src: 'Original text written for Towana University (AI-assisted), based on Lepper, Greene and Nisbett (1973) and later research on motivation.',
          gloss: [['backfire', '裏目に出る', 3, 'have the opposite effect to what was intended'], ['in advance', '前もって', 3, 'before something happens'], ['certificate', '証明書・賞状', 3, 'an official paper that shows you did something'], ['justification', '正当化・理由づけ', 2, 'a reason that explains why something is right'], ['praise', 'ほめ言葉', 3, 'words that say someone did well'], ['piling on', '山ほど加えること', 2, 'adding more and more of something']],
          qs: [
            { q: 'Which children drew less later?', a: 'Those who knew beforehand that they would get a certificate', bad: ['Those who got no reward', 'Those who got a surprise reward', 'Those who did not like drawing'], star: 3 },
            { q: 'Why can an expected reward lower interest?', a: 'People begin to see the activity as done for the prize.', bad: ['Prizes make people tired.', 'Certificates are boring.', 'Rewards are always given late.'], star: 3 },
            { q: 'According to the text, when can rewards be useful?', a: 'To help people begin dull tasks', bad: ['For activities people already love', 'Only for very young children', 'Never'], star: 3 }
          ] },
        { id: 'py13', title: '幸せはすぐ慣れる', titleT: 'Getting used to happiness', icon: '🎡', kind: 'read', hook: 'A new phone makes you happy for how long? Psychologists have measured it.',
          text: 'Think about the last thing you really wanted: a new phone, a pay raise, a bigger apartment. It probably felt wonderful at first. A few months later, it simply felt normal. Psychologists call this hedonic adaptation. Our feelings react strongly to changes, but they slowly return toward a usual level as the new situation becomes ordinary. Adaptation works in both directions, which is good news. After many painful events, people often recover more than they expected. It is also why “I will be happy when…” is a risky way to live; the finish line keeps moving. Some things seem to resist adaptation better. Experiences, such as trips or concerts, are often remembered more fondly than objects, partly because they become stories we share. Variety also slows adaptation: small, changing pleasures keep feeling fresh. Some daily problems, like a long, unpredictable commute or constant noise, are hard to get used to. So when making big choices, it may be wise to avoid the things you will never adapt to, rather than chase the things you soon will.',
          src: 'Original text written for Towana University (AI-assisted), based on research on hedonic adaptation as widely reported.',
          gloss: [['pay raise', '昇給', 3, 'an increase in the money you earn at work'], ['adaptation', '適応・慣れ', 3, 'the process of changing to fit a new situation'], ['ordinary', 'ふつうの', 3, 'normal; not special'], ['resist', '耐える・逆らう', 3, 'fight against something or not be changed by it'], ['fondly', 'なつかしく・愛情をこめて', 2, 'in a loving or warm way'], ['commute', '通勤', 3, 'the trip to and from work or school']],
          qs: [
            { q: 'What is the main idea of the text?', a: 'Strong feelings after a change slowly return to normal.', bad: ['New phones make people happy forever.', 'Pain never ends.', 'Money is the key to happiness.'], star: 3 },
            { q: 'Why might experiences keep their value longer than objects?', a: 'They turn into stories we tell other people.', bad: ['They are always cheaper.', 'They last longer.', 'They are easier to buy.'], star: 3 },
            { q: 'What advice does the writer give about big decisions?', a: 'Avoid daily problems you will never get used to.', bad: ['Buy the most expensive option.', 'Choose whatever brings the biggest thrill.', 'Move every year.'], star: 3 }
          ] },
        { id: 'py14', title: '人のために使うお金', titleT: 'Spending money on others', icon: '🎁', kind: 'read', hook: 'Two groups got money to spend by evening. One group ended the day happier. Which one?',
          text: 'In a study published in 2008, researchers in Vancouver stopped people on the street and handed them an envelope containing either five or twenty dollars. Some were told to spend the money on themselves, perhaps on a bill or a treat, by five o’clock. Others were told to spend it on someone else, as a gift or a donation. That evening, the researchers called everyone and asked how happy they felt. People who had spent the money on others reported feeling happier than those who had spent it on themselves. The amount, five or twenty dollars, made little difference. Similar patterns have since appeared in many countries, rich and poor, and even in toddlers, who seemed happier when giving treats away than when receiving them. Not every study finds a large effect, and giving that feels forced may not help at all. Still, the idea is worth testing in your own life: the next time you have a little extra money, try using it to make one other person’s day better.',
          src: 'Original text written for Towana University (AI-assisted), based on Dunn, Aknin and Norton (2008) and later research on prosocial spending.',
          gloss: [['envelope', '封筒', 3, 'a paper cover for a letter or money'], ['treat', 'ごほうび・おやつ', 3, 'something special that you enjoy'], ['donation', '寄付', 3, 'money or things given to help others'], ['reported', '報告した', 3, 'said or told what happened'], ['toddlers', 'よちよち歩きの幼児', 2, 'very young children who are learning to walk'], ['forced', '無理やりの', 3, 'done because you must, not because you want to']],
          qs: [
            { q: 'Who felt happier that evening?', a: 'People who used the cash for someone else', bad: ['People who received twenty dollars', 'People who kept the money', 'People who paid their bills'], star: 3 },
            { q: 'What did the amount of money change?', a: 'Very little', bad: ['Everything', 'Only the size of the gift', 'How many people were asked'], star: 3 },
            { q: 'Which limit of the research does the text mention?', a: 'Giving may not help if a person feels they have no choice.', bad: ['It only worked in Vancouver.', 'Children were never studied.', 'It works only with large amounts.'], star: 3 }
          ] }
      ] },
      { id: 'stb', stage: 1, code: 'GEN 350', title: 'バラエティ：文学と思想', titleT: 'Variety: Literature and Ideas', descT: 'Famous short stories and big ideas, side by side: O. Henry, Sherlock Holmes, Frankenstein, the marshmallow test and more.', credits: 3, cat: 'gen', area: 'culture', cefr: 'B1+', variety: true, goals: [['Retell classic short stories and explain their twists', ['ss1', 'ss3', 'ss7', 'ss8'], ['c']], ['Explain how characters in famous novels think', ['ss2', 'ss9', 'ss10'], ['c']], ['Explain key ideas from popular nonfiction books', ['ss4', 'ss5', 'ss11', 'ss12'], ['c']], ['Judge famous studies and scientific explanations', ['ss6', 'ss13', 'ss14'], ['c']], ['Know the key words', ['ss1', 'ss2', 'ss3', 'ss4', 'ss5', 'ss6', 'ss7', 'ss8', 'ss9', 'ss10', 'ss11', 'ss12', 'ss13', 'ss14'], ['w']]], units: [
        { id: 'ss1', title: '賢者の贈り物', titleT: 'The Gift of the Magi', icon: '🎁', kind: 'read', hook: 'Two people sell their most precious things for each other. Why is that a happy ending?',
          text: 'It is Christmas Eve in New York, and Della has only one dollar and eighty-seven cents. She wants to buy a present for her husband, Jim, but they are poor, and she has been saving pennies for months. The couple own two treasures: Jim’s gold watch, which once belonged to his father, and Della’s long, beautiful hair. Della makes a quick decision. She sells her hair for twenty dollars and spends almost all of it on a fine chain for Jim’s watch. When Jim comes home, he stares at her short hair, not angry, but stunned. Then he hands her his gift: a set of expensive combs for the long hair she no longer has. He had sold his watch to buy them. Neither present is useful now. Yet the narrator says these two foolish young people were the wisest of all gift-givers, because each gave up the best thing they had out of love.',
          src: 'Retold for Towana University from “The Gift of the Magi” by O. Henry (1905), a public-domain story.',
          gloss: [['treasure', '宝物', 3, 'something that is very valuable to you'], ['belonged to', '〜のものだった', 3, 'was owned by'], ['stunned', 'あぜんとした', 2, 'so surprised that you cannot speak or move'], ['narrator', '語り手', 3, 'the person who tells a story'], ['foolish', 'おろかな', 2, 'not sensible or wise'], ['gave up', '手放した', 3, 'stopped having or keeping something']],
          qs: [
            { q: 'Why is neither present useful at the end?', a: 'Each person sold the very thing the other’s gift was meant for.', bad: ['Both presents were broken.', 'They returned the gifts to the store.', 'Jim did not like chains.'], star: 3 },
            { q: 'How does Jim react when he first sees Della?', a: 'He is shocked and cannot stop looking at her.', bad: ['He shouts at her.', 'He laughs and walks away.', 'He does not notice anything.'], star: 2 },
            { q: 'Why does the narrator call them the wisest gift-givers?', a: 'They each sacrificed their greatest treasure out of love.', bad: ['They spent very little money.', 'Their gifts were the most expensive.', 'They planned their gifts together.'], star: 3 }
          ] },
        { id: 'ss2', title: 'シャーロック・ホームズの推理', titleT: 'How Sherlock Holmes thinks', icon: '🔍', kind: 'read', hook: 'Holmes knows where a stranger has been, seconds after meeting him. How?',
          text: 'When Dr. Watson first meets Sherlock Holmes in a London hospital laboratory, Holmes shakes his hand and says, “You have been in Afghanistan, I perceive.” Watson is amazed. Nobody has told Holmes anything about him. Later, Holmes explains that it was not magic but a chain of small observations. Watson looked like a doctor, but he stood like a soldier, so he was probably an army doctor. His face was dark from the sun, yet his wrists were pale, so the tan was not natural; he had just come back from a hot country. His face was tired and thin, which suggested illness and hardship. He held his left arm stiffly, as if it had been injured. Where could an English army doctor have recently suffered and been wounded in a hot country? Holmes says the whole chain of thought took less than a second. Readers loved this method so much that many real detectives later said the stories had inspired them.',
          src: 'Retold for Towana University from “A Study in Scarlet” by Arthur Conan Doyle (1887), a public-domain novel. The short quote is from the original.',
          gloss: [['perceive', '見てとる', 2, 'to notice or understand something by seeing it'], ['observation', '観察', 3, 'something you notice by watching carefully'], ['pale', '青白い', 2, 'lighter in color than usual'], ['hardship', '苦難', 3, 'a difficult situation, such as not having enough food or money'], ['stiffly', 'こわばって', 2, 'in a way that does not bend or move easily'], ['inspired', '刺激を与えた', 3, 'gave someone the idea or wish to do something']],
          qs: [
            { q: 'How did Holmes know where Watson had been?', a: 'He linked several small details into one conclusion.', bad: ['A friend told him beforehand.', 'He read Watson’s letters.', 'He made a lucky guess.'], star: 3 },
            { q: 'What did the pale wrists tell Holmes?', a: 'The dark face came from the sun, not from birth.', bad: ['Watson was very ill.', 'Watson worked in a laboratory.', 'Watson had injured his arm.'], star: 3 },
            { q: 'How long did the reasoning take, according to Holmes?', a: 'Less than a second', bad: ['A few hours', 'One whole day', 'About ten minutes'], star: 2 }
          ] },
        { id: 'ss3', title: '猿の手', titleT: 'The Monkey’s Paw', icon: '🐒', kind: 'read', hook: 'A charm grants three wishes. What could possibly go wrong?',
          text: 'One stormy night, an old soldier visits the White family and shows them a dried monkey’s paw from India. He says a holy man put a spell on it to prove that fate rules people’s lives: three men may each have three wishes. He warns them that the wishes come true in terrible ways and throws the paw into the fire. Mr. White pulls it out. Half as a joke, he wishes for two hundred pounds to finish paying for the house. Nothing happens. The next day, a man from his son Herbert’s factory arrives with awful news: Herbert has been killed by the machines. The company offers the family two hundred pounds. Mad with grief, Mrs. White begs her husband to use the second wish to bring Herbert back. Late that night, there is a knock at the door. As his wife runs to open it, Mr. White, terrified of what might be outside, makes the third wish. The knocking stops, and the road is empty.',
          src: 'Retold for Towana University from “The Monkey’s Paw” by W. W. Jacobs (1902), a public-domain story.',
          gloss: [['spell', '呪文・魔法', 3, 'words that are believed to have magic power'], ['fate', '運命', 3, 'a power that some people believe controls what happens'], ['grief', '深い悲しみ', 3, 'great sadness, especially after someone dies'], ['begs', '懇願する', 2, 'asks for something in a very strong, emotional way'], ['terrified', 'ひどくおびえた', 3, 'very frightened'], ['awful', 'ひどい', 3, 'very bad']],
          qs: [
            { q: 'How did the first wish come true?', a: 'The money arrived as payment for their son’s death.', bad: ['They found the money in the house.', 'Mr. White won a prize.', 'The soldier gave them the money.'], star: 3 },
            { q: 'What did Mr. White most likely use the third wish for?', a: 'To send away whatever was knocking at the door', bad: ['To get more money', 'To make the storm stop', 'To make the soldier come back'], star: 3 },
            { q: 'What is the main lesson of the story?', a: 'Trying to control fate can bring terrible results.', bad: ['Old soldiers tell lies.', 'Money always brings happiness.', 'Factories are safe places.'], star: 3 }
          ] },
        { id: 'ss4', title: '速い思考と遅い思考', titleT: 'Fast and slow thinking', icon: '🧠', kind: 'read', hook: 'A bat and a ball cost $1.10. Most smart people get this puzzle wrong. Will you?',
          text: 'Try this puzzle. A bat and a ball cost $1.10 in total. The bat costs one dollar more than the ball. How much is the ball? Most people quickly answer ten cents, and most are wrong. If the ball cost ten cents, the bat would cost $1.10, and together they would cost $1.20. The right answer is five cents. In his best-selling book Thinking, Fast and Slow, the psychologist Daniel Kahneman explains mistakes like this with two kinds of thinking. System 1 is fast and automatic: it reads faces, finishes familiar phrases and jumps to answers without effort. System 2 is slow and careful: it does long division and checks whether an answer actually makes sense. System 2 is lazy, though. It often accepts whatever System 1 suggests. Kahneman, who won a Nobel Prize in economics, argued that knowing this helps us slow down when a decision really matters, such as choosing an investment or a job.',
          src: 'Original summary for Towana University of ideas from “Thinking, Fast and Slow” by Daniel Kahneman (2011). The bat-and-ball puzzle is a well-known test question.',
          gloss: [['in total', '合計で', 3, 'when everything is added together'], ['automatic', '自動的な', 3, 'happening without thinking about it'], ['effort', '努力・労力', 3, 'the physical or mental energy you use to do something'], ['familiar', 'なじみのある', 3, 'well known to you'], ['makes sense', '筋が通る', 3, 'is reasonable or easy to understand'], ['argued', '主張した', 3, 'gave reasons to show that an idea is true']],
          qs: [
            { q: 'Why do many people give the wrong answer to the puzzle?', a: 'A fast, automatic guess feels right, so they do not check it.', bad: ['The puzzle has no correct answer.', 'They are bad at addition.', 'The prices in the puzzle are unrealistic.'], star: 3 },
            { q: 'Which task belongs to System 2?', a: 'Doing long division', bad: ['Reading a friend’s face', 'Finishing a familiar phrase', 'Jumping to an answer'], star: 3 },
            { q: 'According to Kahneman, when is it most useful to know about the two systems?', a: 'When an important decision needs careful thought', bad: ['When you are reading faces', 'When you want to answer quickly', 'When you are tired'], star: 2 }
          ] },
        { id: 'ss5', title: 'お金の心理学', titleT: 'The psychology of money', icon: '💰', kind: 'read', hook: 'Why did most of one famous investor’s fortune arrive after he turned 60?',
          text: 'Why do some smart people go broke while some ordinary people retire rich? In The Psychology of Money, the writer Morgan Housel argues that doing well with money depends less on intelligence and more on behavior. One of his favorite examples is Warren Buffett. Buffett is a brilliant investor, but Housel points out another secret: time. Buffett started investing as a child and never stopped, and most of his huge fortune arrived after his sixtieth birthday. That is the power of compounding, where earnings produce more earnings, year after year. Housel also suggests being “reasonable” rather than perfectly rational. A plan you can stick with when markets fall is better than a perfect plan you abandon in panic. Finally, he asks readers to decide what “enough” means. Without that line, he warns, the goal keeps moving, and people take risks they do not need.',
          src: 'Original summary for Towana University of ideas from “The Psychology of Money” by Morgan Housel (2020). Not financial advice.',
          gloss: [['go broke', '破産する', 3, 'lose all your money'], ['retire', '引退する', 3, 'stop working, usually because of age'], ['brilliant', 'すばらしい・優秀な', 3, 'extremely clever or skilled'], ['compounding', '複利', 3, 'when earnings are added to the money and then earn more themselves'], ['stick with', '続ける', 3, 'continue doing something, even when it is hard'], ['abandon', '見すてる', 3, 'stop doing or supporting something completely']],
          qs: [
            { q: 'What is Housel’s main idea about money?', a: 'Doing well with money depends more on behavior than on intelligence.', bad: ['Only geniuses become rich.', 'Investing is mostly luck.', 'Saving money is not important.'], star: 3 },
            { q: 'What does the Buffett example show?', a: 'Time lets compounding grow wealth a great deal.', bad: ['He became rich by age twenty.', 'Investing late in life is best.', 'Smart people never lose money.'], star: 3 },
            { q: 'Why does Housel prefer a “reasonable” plan?', a: 'You are more likely to stay with it when markets drop.', bad: ['It earns the highest return.', 'It needs no saving.', 'It is easier to explain to a bank.'], star: 3 }
          ] },
        { id: 'ss6', title: 'マシュマロ・テストの真実', titleT: 'The marshmallow test, revisited', icon: '🍬', kind: 'read', hook: 'A famous study said waiting for a sweet predicts your future. Then scientists checked again.',
          text: 'You may have seen the videos: a child sits alone with one marshmallow. If they wait about fifteen minutes without eating it, they get two. Starting in the late 1960s, the psychologist Walter Mischel ran this test at Stanford. Years later, his team found that children who had waited longer tended to have better school results. The marshmallow test became famous as proof that self-control decides success. Then other scientists took a second look. In 2018, a much larger and more varied study found the link was far weaker, and that much of it disappeared once family income and home background were considered. Another experiment showed that children waited less when an adult had just broken a promise to them. For those children, eating the sweet now was a sensible choice. The lesson is not that the original study was useless. It is that one clever experiment is a starting point, not the final answer.',
          src: 'Original explainer script for Towana University, in the style of a science video, based on widely reported studies (Mischel; Watts, Duncan and Quan 2018; Kidd and colleagues 2013).',
          gloss: [['self-control', '自制心', 3, 'the ability to control what you do and feel'], ['tended to', '〜する傾向があった', 3, 'usually did something, or were likely to'], ['varied', '多様な', 2, 'including many different kinds'], ['link', 'つながり', 3, 'a connection between two things'], ['broken a promise', '約束を破った', 3, 'not done what you said you would do'], ['sensible', '賢明な・理にかなった', 3, 'reasonable and practical']],
          qs: [
            { q: 'What did the 2018 study find?', a: 'The connection was much smaller, partly explained by family background.', bad: ['Waiting predicted success even more strongly.', 'Children no longer like marshmallows.', 'The original study was faked.'], star: 3 },
            { q: 'Why might eating the sweet right away be a smart choice?', a: 'If adults have not kept their word, waiting may not pay off.', bad: ['Marshmallows are healthy.', 'Children are always hungry.', 'The test only lasted one minute.'], star: 3 },
            { q: 'What is the writer’s final point?', a: 'One experiment should be checked by more research.', bad: ['Self-control does not matter.', 'Psychology is not a science.', 'Parents should not give sweets.'], star: 2 }
          ] },
        { id: 'ss7', title: '告げ口心臓', titleT: 'The Tell-Tale Heart', icon: '💓', kind: 'read', hook: 'A man swears he is not mad, then tells you exactly how he committed a murder.',
          text: 'Edgar Allan Poe’s short story begins with a voice that insists, again and again, that it is not mad. The narrator lives with an old man he says he loves. The old man has never hurt him. The only problem is one of his eyes, pale blue and covered with a thin film, which the narrator compares to the eye of a vulture. For a week he opens the old man’s door at midnight, slowly, proud of how careful he is. On the eighth night the old man wakes up, and the narrator kills him and hides the body under the floorboards. When the police arrive, he calmly shows them around and even places his chair right above the body. Then he begins to hear a low, beating sound, louder and louder. Sure that it is the dead man’s heart and that the officers can hear it too, he screams a confession. Poe never tells us whether the sound is real. That uncertainty is what makes the story so frightening.',
          src: 'Retold for Towana University from “The Tell-Tale Heart” by Edgar Allan Poe (1843), a public-domain story.',
          gloss: [['insists', '言い張る', 3, 'says firmly that something is true, even if others doubt it'], ['mad', '正気でない', 3, 'mentally ill (old-fashioned use)'], ['vulture', 'ハゲワシ', 2, 'a large bird that eats dead animals'], ['floorboards', '床板', 2, 'the long pieces of wood that make a floor'], ['confession', '自白', 3, 'a statement that you did something wrong'], ['uncertainty', '不確かさ', 3, 'the state of not being sure']],
          qs: [
            { q: 'Why does the narrator kill the old man?', a: 'He cannot stand the old man’s strange eye.', bad: ['The old man stole his money.', 'The old man hurt him many times.', 'He wants to take the house.'], star: 3 },
            { q: 'What makes the narrator tell the police everything?', a: 'He believes he hears the dead man’s heart beating.', bad: ['The officers find the body.', 'The old man wakes up again.', 'A neighbor saw him at midnight.'], star: 3 },
            { q: 'Why does the writer of this text find the story frightening?', a: 'We never learn if the sound exists or is only in his mind.', bad: ['The police are cruel.', 'The story has a happy ending.', 'The old man is a ghost.'], star: 2 }
          ] },
        { id: 'ss8', title: 'リップ・ヴァン・ウィンクル', titleT: 'Rip Van Winkle', icon: '⛰️', kind: 'read', hook: 'A man takes a nap in the mountains and wakes up in a different country. Without moving.',
          text: 'Rip Van Winkle is a friendly, easygoing man in a Dutch village near New York’s Catskill Mountains. Children and dogs love him, but he avoids any work on his own farm, and his wife scolds him constantly. One autumn day he escapes into the mountains with his gun and his dog. There he meets a group of strange men in old-fashioned clothes, silently playing ninepins, a kind of bowling. He drinks from their barrel and falls into a deep sleep. When he wakes, his beard is long and white, his gun is rusty, and his dog is gone. In the village, nobody knows him. The picture of King George on the inn has been changed into a picture of George Washington, and people argue loudly about elections. Twenty years have passed, and the American Revolution has happened while he slept. Washington Irving’s story, published in 1819, became one of the first great American tales, and its hero’s name is still used for anyone who is badly out of date.',
          src: 'Retold for Towana University from “Rip Van Winkle” by Washington Irving (1819), a public-domain story.',
          gloss: [['easygoing', 'のんびりした', 3, 'relaxed and not easily worried or annoyed'], ['scolds', '叱る', 2, 'speaks angrily to someone because they did something wrong'], ['barrel', 'たる', 2, 'a large round wooden container for drinks'], ['rusty', 'さびた', 2, 'covered with the brown layer that forms on old metal'], ['inn', '宿屋', 2, 'a small hotel, often with a place to eat and drink'], ['out of date', '時代遅れの', 3, 'old-fashioned; no longer modern']],
          qs: [
            { q: 'How does Rip learn that time has passed?', a: 'His beard is white, his gun has rusted, and nobody recognizes him.', bad: ['His wife tells him the date.', 'He reads a newspaper in the forest.', 'The strange men explain it.'], star: 3 },
            { q: 'What does the changed picture on the inn show?', a: 'The country has become independent from Britain.', bad: ['The inn has a new owner.', 'The painter made a mistake.', 'The king has visited the village.'], star: 3 },
            { q: 'If someone calls you a “Rip Van Winkle,” what do they mean?', a: 'You do not know about recent changes.', bad: ['You are very lazy.', 'You sleep well.', 'You love the mountains.'], star: 2 }
          ] },
        { id: 'ss9', title: '高慢と偏見', titleT: 'Pride and Prejudice', icon: '💃', kind: 'read', hook: 'One rude comment at a dance starts the most famous love story in English.',
          text: '“It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.” So begins Jane Austen’s Pride and Prejudice, published in 1813. The line is a joke: the novel is really about families who badly want their daughters to marry rich men. At a local dance, the clever Elizabeth Bennet overhears the wealthy Mr. Darcy say that she is “tolerable,” but not pretty enough to tempt him. From that moment she decides he is proud and unpleasant, and she believes every bad story she hears about him. Darcy, meanwhile, slowly falls for her. When he finally proposes, he does it so arrogantly that she refuses him. A long letter from him then shows her that some of her judgments were simply wrong. Both must change: he must lose some of his pride, and she must admit her prejudice. Two centuries later, readers still recognize how a quick first impression can control what we see.',
          src: 'Retold for Towana University from “Pride and Prejudice” by Jane Austen (1813), a public-domain novel. The opening sentence and one word are quoted from the original.',
          gloss: [['universally', 'あまねく・だれもが', 2, 'by everyone; everywhere'], ['acknowledged', '認められた', 2, 'accepted as true'], ['overhears', 'ふと耳にする', 3, 'hears something by chance that was not said to you'], ['tolerable', 'まあまあの', 2, 'acceptable, but not very good'], ['arrogantly', '傲慢に', 3, 'in a way that shows you think you are better than others'], ['prejudice', '偏見', 3, 'an unfair opinion formed without enough knowledge']],
          qs: [
            { q: 'Why is the famous first sentence a joke?', a: 'The families are the ones eager for rich husbands, not the men.', bad: ['Rich men never marry.', 'Austen disliked weddings.', 'The sentence is about money only.'], star: 3 },
            { q: 'What changes Elizabeth’s opinion of Darcy?', a: 'A letter that shows some of her judgments were wrong', bad: ['A second dance', 'Advice from her mother', 'His large house'], star: 3 },
            { q: 'Which idea from psychology fits this story best?', a: 'A first impression can shape how we see later information.', bad: ['People always marry for money.', 'Letters are better than talking.', 'Clever people never make mistakes.'], star: 3 }
          ] },
        { id: 'ss10', title: 'フランケンシュタインの誕生', titleT: 'How Frankenstein was born', icon: '⚡', kind: 'read', hook: 'The first great science-fiction novel began as a holiday game. Its author was eighteen.',
          text: 'In the summer of 1816, the weather in Europe was strangely cold and wet; a huge volcanic eruption in Indonesia the year before had darkened skies around the world. Near Lake Geneva in Switzerland, a group of young writers were stuck indoors. The poet Lord Byron suggested a game: each of them would write a ghost story. One of the guests, eighteen-year-old Mary Godwin, soon to marry the poet Percy Shelley, struggled for days. Then, she later wrote, an image came to her of a scientist kneeling beside the creature he had made. The result was Frankenstein, published in 1818. Many people are surprised to learn that Frankenstein is the name of the scientist, Victor, not the monster. The creature has no name at all. He is intelligent, reads books, and becomes violent only after everyone, including his creator, rejects him. Often called the first modern science-fiction novel, it asks a question that feels new in the age of AI: what do creators owe to what they create?',
          src: 'Original text for Towana University about “Frankenstein” by Mary Shelley (1818), a public-domain novel.',
          gloss: [['eruption', '噴火', 3, 'when a volcano suddenly throws out smoke, rock and fire'], ['stuck', '動けない', 3, 'unable to move or leave'], ['struggled', '苦労した', 3, 'tried hard to do something difficult'], ['kneeling', 'ひざまずいている', 2, 'resting on your knees'], ['rejects', '拒む', 3, 'refuses to accept someone or something'], ['owe', '負っている', 3, 'should give or do something because of what someone did for you']],
          qs: [
            { q: 'Why were the writers indoors that summer?', a: 'A volcano had made the weather cold and wet.', bad: ['They were ill.', 'There was a war outside.', 'Lord Byron locked the doors.'], star: 2 },
            { q: 'What surprises many people about the name “Frankenstein”?', a: 'It belongs to the scientist, while the creature is unnamed.', bad: ['It was the name of the lake.', 'It is Mary’s family name.', 'It means “monster” in German.'], star: 3 },
            { q: 'According to the text, why does the creature become violent?', a: 'Everyone, even the person who made him, turns him away.', bad: ['He was made from bad parts.', 'He cannot read.', 'He wants to rule the world.'], star: 3 }
          ] },
        { id: 'ss11', title: '1%のちがい', titleT: 'Tiny habits, big results', icon: '📈', kind: 'read', hook: 'Get 1% better every day. After a year, how much better are you? The answer is not 365%.',
          text: 'In his best-selling book Atomic Habits, James Clear asks readers to think about very small changes. If you get just one percent better every day for a year, the math says you end up about thirty-seven times better, because each day’s gain builds on the last. One percent worse every day, and you fall close to zero. The point is not the exact numbers but the direction: habits work like compound interest for your life. Clear also argues that goals are less important than systems. Every team in a competition wants to win, so the goal itself does not explain who succeeds. What matters is the daily process. His most memorable idea is identity. Instead of saying “I want to run a marathon,” say “I am a runner,” and let each small run be a vote for that identity. To build a habit, he suggests making it obvious, attractive, easy and satisfying. To break one, do the opposite: make it invisible, unattractive, difficult and unsatisfying.',
          src: 'Original summary for Towana University of ideas from “Atomic Habits” by James Clear (2018).',
          gloss: [['builds on', '〜の上に積み重なる', 3, 'uses something as a base to grow more'], ['compound interest', '複利', 3, 'interest paid on both the money and the interest already earned'], ['argues', '主張する', 3, 'gives reasons to show that something is true'], ['memorable', '覚えやすい・印象に残る', 3, 'easy to remember because it is special'], ['identity', '自分らしさ・自己像', 3, 'who you are; the way you think about yourself'], ['attractive', '魅力的な', 3, 'pleasant and interesting, making you want it']],
          qs: [
            { q: 'Why does 1% a day add up to far more than 365%?', a: 'Each day’s improvement grows on top of the earlier ones.', bad: ['Clear made a calculation mistake.', 'People improve faster in winter.', 'There are bonus days in a year.'], star: 3 },
            { q: 'Why does Clear say goals alone do not explain success?', a: 'Winners and losers usually want the same thing.', bad: ['Goals are too difficult.', 'Nobody sets goals.', 'Goals change every day.'], star: 3 },
            { q: 'How would you break a bad habit, using his method?', a: 'Make it harder to do and less rewarding.', bad: ['Make it easy and fun.', 'Set a bigger goal.', 'Do it only on weekends.'], star: 3 }
          ] },
        { id: 'ss12', title: '早く決めるか、広く試すか', titleT: 'Range: why generalists win', icon: '🎾', kind: 'read', hook: 'Tiger Woods held a golf club before he could walk. Roger Federer tried a dozen sports. Who had the better path?',
          text: 'We love stories of early starters. Tiger Woods was swinging a golf club before age two and became perhaps the greatest golfer ever. Many parents conclude that children should pick one activity early and practice it hard. In his book Range, the journalist David Epstein argues that this story is the exception, not the rule. He points to Roger Federer, who played many sports as a boy, including skiing, basketball and football, and focused on tennis relatively late. According to Epstein, research on many athletes suggests that those who reach the top often had a “sampling period” first. The same pattern appears in other fields. Golf and chess are “kind” learning environments: the rules are clear and feedback is quick. Most of real life is “wicked”: rules change, and feedback is slow or misleading. In wicked environments, generalists, people with broad experience, can borrow ideas from one area and apply them in another. Epstein does not say specialists are wrong, only that a late, wandering start is not a failure.',
          src: 'Original summary for Towana University of ideas from “Range” by David Epstein (2019).',
          gloss: [['generalist', '幅広く知る人', 3, 'a person who knows about many different things'], ['exception', '例外', 3, 'something that does not follow the usual rule'], ['relatively', '比較的', 3, 'when compared with other people or things'], ['sampling', 'いろいろ試すこと', 2, 'trying a little of many different things'], ['feedback', '結果の知らせ・フィードバック', 3, 'information about how well you did'], ['misleading', '誤解をまねく', 3, 'making you believe something that is not true']],
          qs: [
            { q: 'What is Epstein’s main claim?', a: 'Many top performers tried several things before specializing.', bad: ['Children should choose one sport at age two.', 'Golf is harder than tennis.', 'Specialists always fail.'], star: 3 },
            { q: 'Why is chess called a “kind” environment?', a: 'Its rules are clear and you quickly learn how you did.', bad: ['The players are polite.', 'It is easy to win.', 'It needs no practice.'], star: 3 },
            { q: 'In “wicked” environments, why does broad experience help?', a: 'Ideas from one area can solve problems in another.', bad: ['The rules never change.', 'Feedback is always fast.', 'Only one skill is needed.'], star: 3 }
          ] },
        { id: 'ss13', title: '空はなぜ青い', titleT: 'Why is the sky blue?', icon: '🌅', kind: 'read', hook: 'If blue light is scattered most, why is the sky not violet? (Science has an answer.)',
          text: 'Sunlight looks white, but it is a mix of all the colors of the rainbow, each with a different wavelength. Red light has long waves; blue and violet have short ones. When sunlight enters the atmosphere, it hits tiny molecules of nitrogen and oxygen. These molecules scatter short waves much more strongly than long waves, sending blue light bouncing in every direction across the sky. Wherever you look, some of that scattered blue reaches your eyes, so the whole sky glows blue. This is called Rayleigh scattering, after the British scientist who explained it. But wait: violet waves are even shorter. Why is the sky not violet? Partly because the sun gives off less violet light, some of it is absorbed high in the atmosphere, and our eyes are simply more sensitive to blue. At sunrise and sunset, light travels through much more air to reach you. Most of the blue is scattered away along the path, and the remaining light looks orange and red.',
          src: 'Original explainer script for Towana University, in the style of a science video, based on standard physics.',
          gloss: [['wavelength', '波長', 3, 'the distance between one wave and the next'], ['atmosphere', '大気', 3, 'the layer of gases around the earth'], ['molecules', '分子', 3, 'the smallest parts of a substance, made of atoms'], ['scatter', '散乱させる・まき散らす', 3, 'to send something in many different directions'], ['absorbed', '吸収された', 3, 'taken in, like water into a towel'], ['sensitive', '敏感な', 3, 'quick to notice or react to something']],
          qs: [
            { q: 'Why does the whole sky look blue?', a: 'Air molecules throw short blue waves in every direction.', bad: ['The sky reflects the ocean.', 'Blue light has the longest waves.', 'The sun is a blue star.'], star: 3 },
            { q: 'Which reason explains why the sky is not violet?', a: 'Our eyes respond to blue more strongly.', bad: ['Violet waves are the longest.', 'Violet light cannot reach the earth at noon.', 'Nitrogen is blue.'], star: 3 },
            { q: 'Why are sunsets orange and red?', a: 'Light crosses more air, so most blue is lost on the way.', bad: ['The sun gets colder in the evening.', 'Clouds are always red.', 'Red light is scattered most.'], star: 3 }
          ] },
        { id: 'ss14', title: 'ダニング＝クルーガー効果を疑う', titleT: 'The Dunning–Kruger effect, questioned', icon: '📊', kind: 'read', hook: 'The famous graph says beginners think they are experts. Some statisticians say the graph fools us too.',
          text: 'In 1999, the psychologists David Dunning and Justin Kruger published a study that became an internet favorite. Students took tests on logic, grammar and humor, then guessed how well they had done. The weakest students rated themselves far above their real scores, while the strongest slightly underrated themselves. The researchers argued that the skills you need to do something well are the same skills you need to notice your own mistakes. It is a neat idea, and it may be partly true. However, later researchers pointed out a problem. Almost everyone thinks they are a little above average, and nobody can guess their own score perfectly. If you combine those two facts, the bottom group will always seem to overrate itself and the top group to underrate itself, even with completely random guesses. Some studies with better methods still find a small effect; others find very little. The lesson fits this whole course: a famous result deserves a second look, and the popular version is often stronger than the evidence.',
          src: 'Original explainer script for Towana University, based on Kruger and Dunning (1999) and later published critiques of the effect.',
          gloss: [['rated', '評価した', 3, 'judged how good something is'], ['underrated', '低く見積もった', 3, 'thought something was less good than it really is'], ['neat', 'すっきりした・うまい', 2, 'simple and clever'], ['above average', '平均より上', 3, 'better than most people'], ['random', 'でたらめの・無作為の', 3, 'happening by chance, without a plan'], ['evidence', '証拠・根拠', 3, 'facts that show whether something is true']],
          qs: [
            { q: 'What did the original study report?', a: 'Low scorers guessed they had done much better than they had.', bad: ['Everyone guessed their scores exactly.', 'Strong students rated themselves far too high.', 'Humor tests were too easy.'], star: 3 },
            { q: 'What is the critics’ main point?', a: 'Part of the pattern can appear from statistics alone.', bad: ['The researchers invented their data.', 'Students are always honest.', 'Logic cannot be tested.'], star: 3 },
            { q: 'Which lesson links this to the marshmallow test lecture?', a: 'Well-known findings should be checked again.', bad: ['Psychology is always wrong.', 'Beginners are smarter than experts.', 'Popular ideas are always true.'], star: 3 }
          ] }
      ] },
      { id: 'sci', code: 'SCI 101', stage: 1, title: '教養：自然科学入門', titleT: 'Gen ed: Introduction to Natural Science', descT: 'A hammer and a feather on the Moon, glowing notebooks, a messy lab that gave us penicillin: one surprising story a week.', credits: 3, cat: 'gen', area: 'science', cefr: 'B1+', goals: [['Explain how things fall, move and use energy', ['sc1', 'sc2', 'sc3', 'sc4'], ['c']], ['Explain what matter is made of and why water is strange', ['sc5', 'sc6', 'sc7'], ['c']], ['Explain how living things work and change', ['sc8', 'sc9', 'sc10', 'sc11'], ['c']], ['Explain how we learned about Earth and space', ['sc12', 'sc13', 'sc14'], ['c']], ['Know the key words', ['sc1', 'sc2', 'sc3', 'sc4', 'sc5', 'sc6', 'sc7', 'sc8', 'sc9', 'sc10', 'sc11', 'sc12', 'sc13', 'sc14'], ['w']]], units: [
        { id: 'sc1', title: '月の上のハンマーと羽', titleT: 'A hammer and a feather on the Moon', icon: '🪶', kind: 'read', hook: 'Drop a hammer and a feather on the Moon. Which one lands first?',
          text: 'For about two thousand years, many people followed Aristotle: heavy objects fall faster than light ones. It seems obvious. Drop a book and a sheet of paper, and the book wins. In the early 1600s, Galileo Galilei argued that this was wrong. He rolled balls down slopes, timed them carefully, and concluded that without air in the way, all objects would fall at the same rate. The paper is slow only because air pushes against it. But how could anyone prove this without removing the air? In 1971, an astronaut named David Scott stood on the Moon, where there is almost no air. With a camera running, he held a hammer in one hand and a falcon feather in the other, and let go. Both hit the dust at the same moment. “Mr. Galileo was correct in his findings,” he said. The test took a few seconds, but it settled an argument that had lasted for centuries.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of science and the Apollo 15 mission (1971).',
          gloss: [['obvious', '明らかな', 2, 'easy to see or understand'], ['slopes', '坂・斜面', 2, 'surfaces where one end is higher than the other'], ['concluded', '結論を出した', 3, 'decided something was true after thinking about it'], ['rate', '速さ・割合', 3, 'how fast something happens'], ['astronaut', '宇宙飛行士', 2, 'a person who travels into space'], ['settled', '決着をつけた', 3, 'ended an argument by deciding what is right']],
          qs: [
            { q: 'Why does a sheet of paper fall more slowly than a book on Earth?', a: 'Air pushes against the paper.', bad: ['Gravity pulls light things less.', 'Paper has no weight at all.', 'The book is closer to the ground.'], star: 3 },
            { q: 'What did Galileo think would happen if there were no air?', a: 'All objects would fall at the same speed.', bad: ['Heavy objects would fall even faster.', 'Nothing would fall at all.', 'Light objects would float up.'], star: 3 },
            { q: 'Why was the Moon a good place for the test?', a: 'There is almost no air there.', bad: ['Gravity there is stronger.', 'It is very cold there.', 'The ground there is soft.'], star: 2 }
          ] },
        { id: 'sc2', title: '空はなぜ青い', titleT: 'Why the sky is blue', icon: '🌅', kind: 'read', hook: 'If sunlight is white, why is the sky blue, and why does it turn red at sunset?',
          text: 'Sunlight looks white, but it is really a mix of all the colors of the rainbow. You can see this when light passes through a raindrop and spreads out into colors. Each color travels as a wave, and blue light has a shorter wavelength than red light. When sunlight enters the atmosphere, it hits tiny gas molecules in the air. These molecules scatter short blue waves in every direction much more than long red ones. So wherever you look in the daytime sky, blue light is coming at you from all sides, and the whole sky appears blue. At sunset the sun is low, and its light must travel through far more air to reach your eyes. By then most of the blue has been scattered away, and mainly oranges and reds are left. Why isn’t the sky violet, which has an even shorter wavelength? Partly because the sun gives off less violet light, and partly because our eyes are more sensitive to blue.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught physics.',
          gloss: [['spreads out', '広がる', 2, 'moves apart to cover a wider area'], ['wavelength', '波長', 3, 'the distance between the tops of two waves'], ['atmosphere', '大気', 3, 'the layer of air around the Earth'], ['molecules', '分子', 3, 'the smallest pieces of a substance, made of atoms'], ['scatter', '散らす', 3, 'to send things off in many directions'], ['sensitive', '敏感な', 3, 'quick to notice or react to something']],
          qs: [
            { q: 'Why does the daytime sky look blue?', a: 'Air scatters blue light in all directions more than red light.', bad: ['The sky reflects the blue ocean.', 'Space behind the air is blue.', 'Blue is the only color in sunlight.'], star: 3 },
            { q: 'Why are sunsets orange and red?', a: 'The light passes through more air, so most of the blue is scattered away.', bad: ['The sun gets colder in the evening.', 'Clouds paint the light red.', 'Red light is faster than blue light.'], star: 3 },
            { q: 'Why is the sky not violet?', a: 'The sun gives off less violet, and our eyes notice blue more.', bad: ['Violet light cannot enter the air.', 'Violet has the longest wavelength.', 'Gas molecules turn violet into green.'], star: 2 }
          ] },
        { id: 'sc3', title: '月はいつも落ちている', titleT: 'The Moon is always falling', icon: '🌙', kind: 'read', hook: 'The Moon is falling toward Earth right now. So why does it never hit us?',
          text: 'A famous story says that Isaac Newton watched an apple fall from a tree and wondered: does the same pull reach all the way to the Moon? Whether or not the apple was real, the idea was. Newton imagined a cannon on a very high mountain. Fire a ball gently, and it curves down and lands nearby. Fire it faster, and it lands farther away. Now fire it so fast that, as it falls, the curved ground drops away beneath it just as quickly. The ball keeps falling but never reaches the ground. It is in orbit. This is exactly what the Moon is doing. Earth’s gravity pulls it inward all the time, while its sideways speed, about one kilometer per second, carries it forward. The result is a path that bends around our planet again and again. Astronauts in a space station feel weightless for the same reason. They are not beyond gravity; they are falling around Earth together with their station.',
          src: 'Original text written for Towana University (AI-assisted), based on Newton’s well-known “cannonball” thought experiment.',
          gloss: [['wondered', '不思議に思った', 2, 'asked yourself about something'], ['cannon', '大砲', 2, 'a large old gun that fires heavy balls'], ['orbit', '軌道', 3, 'the curved path of one object around another in space'], ['gravity', '重力', 3, 'the force that pulls things toward each other'], ['sideways', '横向きの', 2, 'toward one side, not forward or down'], ['weightless', '無重力の', 2, 'feeling as if you weigh nothing']],
          qs: [
            { q: 'Why does the Moon never crash into Earth?', a: 'Its sideways speed carries it forward as it falls, so it keeps missing.', bad: ['Gravity does not reach that far.', 'The Sun pushes it away from us.', 'It is too light to fall.'], star: 3 },
            { q: 'In Newton’s cannon idea, what happens when the ball is fast enough?', a: 'It keeps falling but never reaches the ground.', bad: ['It stops in the air.', 'It flies straight to the Moon.', 'It breaks into pieces.'], star: 3 },
            { q: 'Why do astronauts float in a space station?', a: 'They and the station are falling around Earth together.', bad: ['There is no gravity in space.', 'The station spins very fast.', 'Their suits are filled with air.'], star: 3 }
          ] },
        { id: 'sc4', title: '人の体は電球1個分', titleT: 'Your body, a 100-watt light bulb', icon: '💡', kind: 'read', hook: 'Sitting still, you give off about as much heat as an old 100-watt light bulb.',
          text: 'Energy is never created or destroyed; it only changes form. This simple rule, the conservation of energy, explains a lot about daily life. The food you eat stores chemical energy. Your body turns it into the movement of your muscles, the work of your brain and, above all, heat. Even when you are sitting still, an adult body uses energy at roughly the rate of a 100-watt light bulb. That is why a small room full of people quickly gets warm. Food labels measure this energy in calories. One food calorie is enough to heat one liter of water by about one degree Celsius. So a bowl of rice with around 300 calories could, in theory, heat three liters of cold water almost to boiling. Your brain is only about two percent of your body weight, yet it uses roughly a fifth of your energy at rest. Thinking hard does not burn as much extra as people hope, but the brain is never really switched off.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught physics and biology.',
          gloss: [['conservation', '保存（なくならないこと）', 3, 'keeping something from being lost'], ['muscles', '筋肉', 2, 'the parts of the body that make it move'], ['roughly', 'おおよそ', 3, 'about; not exactly'], ['labels', '表示ラベル', 2, 'pieces of paper on products that give information'], ['in theory', '理論上は', 3, 'if things worked exactly as the idea says'], ['burn', '（エネルギーを）使う', 2, 'to use up energy']],
          qs: [
            { q: 'What does the conservation of energy mean?', a: 'Energy is not made or lost; it only changes form.', bad: ['We should save electricity at home.', 'Energy slowly disappears over time.', 'Only food contains energy.'], star: 3 },
            { q: 'Why does a small room full of people get warm?', a: 'Each body turns food energy into heat.', bad: ['People breathe out hot air on purpose.', 'The lights get brighter.', 'Walls store the heat of the day.'], star: 3 },
            { q: 'What is surprising about the brain?', a: 'It is small but uses about a fifth of the body’s energy at rest.', bad: ['It stops using energy during sleep.', 'Hard thinking burns huge amounts of energy.', 'It weighs about half of the body.'], star: 2 }
          ] },
        { id: 'sc5', title: 'ほとんど空っぽの原子', titleT: 'Atoms are mostly empty', icon: '⚛️', kind: 'read', hook: 'Almost all of you is empty space. A famous experiment with gold showed it.',
          text: 'Around 1909, in Ernest Rutherford’s lab in Manchester, two young researchers, Hans Geiger and Ernest Marsden, fired tiny particles at a sheet of gold foil so thin that it was almost see-through. Most particles went straight through, as expected. But a very small number bounced off at sharp angles, and a few came almost straight back. Rutherford later compared it to firing a heavy shell at tissue paper and having it return to hit you. He found it incredible. The only explanation was that almost all the mass of an atom sits in a tiny, dense center, the nucleus, with electrons moving far away around it. If an atom were the size of a football stadium, the nucleus would be about the size of a marble in the middle. Everything around us, including our own bodies, is mostly empty space. We do not fall through the floor because the electrons in our feet and in the floor push strongly against each other.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the Geiger–Marsden experiment.',
          gloss: [['particles', '粒子', 3, 'extremely small pieces of matter'], ['foil', '箔（はく）', 2, 'metal made into a very thin sheet'], ['incredible', '信じられない', 2, 'very hard to believe'], ['dense', '密度の高い', 3, 'having a lot of mass packed into a small space'], ['nucleus', '原子核', 3, 'the tiny center of an atom'], ['marble', 'ビー玉', 2, 'a small glass ball used in children’s games']],
          qs: [
            { q: 'What surprised the researchers in the gold experiment?', a: 'A few particles bounced back from the gold.', bad: ['Every particle went straight through.', 'The gold sheet melted.', 'Light could not pass the sheet.'], star: 3 },
            { q: 'What did the result show about atoms?', a: 'Almost all their mass is in a tiny center.', bad: ['They are solid all the way through.', 'They are much bigger than people thought.', 'They contain no electrons.'], star: 3 },
            { q: 'Why don’t we fall through the floor?', a: 'Electrons in our feet and the floor push against each other.', bad: ['The floor has no empty space.', 'Our feet are heavier than atoms.', 'Gravity pulls the floor upward.'], star: 2 }
          ] },
        { id: 'sc6', title: '氷が浮くふしぎ', titleT: 'Why ice floats', icon: '🧊', kind: 'read', hook: 'Ice floats. That small fact may be the reason fish survive the winter.',
          text: 'Most liquids shrink when they freeze, so their solid form sinks. Water does the opposite. As it cools below about four degrees Celsius, its molecules start to line up in an open, honeycomb-like pattern held together by hydrogen bonds. This pattern takes up more space, so ice is about nine percent less dense than liquid water, and it floats. That is also why a full bottle of water can crack in the freezer. This strange behavior shapes life on Earth. In winter, a lake freezes from the top down. The layer of ice works like a lid that keeps the water underneath from losing heat quickly, and the water at the bottom stays at around four degrees. Fish and plants can survive there until spring. If ice sank, lakes could freeze solid from the bottom up, and many might stay frozen for much of the year. A tiny detail of chemistry turns out to matter for whole ecosystems.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught chemistry.',
          gloss: [['shrink', '縮む', 2, 'to become smaller'], ['sinks', '沈む', 2, 'goes down below the surface of water'], ['hydrogen bonds', '水素結合', 3, 'weak links that hold water molecules together'], ['crack', '割れる', 2, 'to break so that lines appear on the surface'], ['lid', 'ふた', 2, 'a cover on the top of a container'], ['ecosystems', '生態系', 3, 'all the living things in an area and how they depend on each other']],
          qs: [
            { q: 'Why does ice float on water?', a: 'Its molecules form an open pattern, so it is less dense than water.', bad: ['Ice is full of tiny air bubbles.', 'Cold things always rise.', 'Ice is made of a different chemical.'], star: 3 },
            { q: 'How can fish live in a lake that is frozen?', a: 'The ice on top keeps the water below from losing heat quickly.', bad: ['Fish sleep inside the ice.', 'The bottom of the lake is warmed by the sun.', 'Fish swim to the sea for the winter.'], star: 3 },
            { q: 'Why can a full water bottle break in the freezer?', a: 'Water takes up more space when it freezes.', bad: ['The plastic shrinks in the cold.', 'Ice is heavier than water.', 'Freezers push air into bottles.'], star: 2 }
          ] },
        { id: 'sc7', title: 'キュリー夫人のノート', titleT: 'Marie Curie’s glowing notebooks', icon: '☢️', kind: 'read', hook: 'Her notebooks are still radioactive more than a hundred years later.',
          text: 'In the 1890s, Marie Curie, a Polish-born scientist working in Paris, studied a strange, invisible energy given off by uranium. She named it radioactivity. Working with her husband Pierre in a cold, leaking shed, she processed tons of rock by hand and discovered two new elements: polonium, named after her homeland, and radium, which glowed faintly in the dark. She became the first woman to win a Nobel Prize, in physics in 1903, and then won a second one, in chemistry in 1911. She is still the only person to win Nobel Prizes in two different sciences. At the time, no one understood how dangerous radiation was. Curie carried samples in her pockets and kept them in her desk. She died in 1934 of an illness linked to her exposure. Her notebooks are still so contaminated that they are kept in lead-lined boxes, and readers who want to see them are asked to wear protective clothing.',
          src: 'Original text written for Towana University (AI-assisted), based on the widely told life of Marie Curie.',
          gloss: [['invisible', '目に見えない', 2, 'impossible to see'], ['shed', '小屋', 2, 'a small, simple building used for work or storage'], ['elements', '元素', 3, 'basic chemical substances, like gold or oxygen'], ['glowed', '光った', 2, 'gave off a soft light'], ['exposure', 'さらされること', 3, 'being in contact with something harmful'], ['contaminated', '汚染された', 3, 'made dirty or harmful by something dangerous']],
          qs: [
            { q: 'What makes Curie’s Nobel record special?', a: 'She is the only person to win in two different sciences.', bad: ['She won the very first Nobel Prize.', 'She won three Nobel Prizes.', 'She won them both in the same year.'], star: 3 },
            { q: 'Where did the name polonium come from?', a: 'From Poland, the country she was born in.', bad: ['From her husband’s name.', 'From a Greek word for light.', 'From the city of Paris.'], star: 2 },
            { q: 'Why are her notebooks kept in special boxes?', a: 'They still give off radiation.', bad: ['They are too old to touch.', 'They contain secret formulas.', 'They were damaged by water.'], star: 3 }
          ] },
        { id: 'sc8', title: 'ダーウィンのフィンチ', titleT: 'Evolution in a few dry years', icon: '🐦', kind: 'read', hook: 'One dry year changed the shape of birds’ beaks, and scientists measured it.',
          text: 'When Charles Darwin visited the Galápagos Islands in 1835, he collected small birds that later became famous as Darwin’s finches. Different islands had finches with different beaks: thick ones for cracking hard seeds, thin ones for catching insects. Darwin proposed that living things change over many generations through natural selection. Individuals that happen to suit their surroundings survive, have more young, and pass on their traits. For a long time, people assumed this was far too slow to watch. Then, from 1973, two biologists, Peter and Rosemary Grant, began measuring almost every finch on one small island, Daphne Major, year after year. In 1977 a severe drought struck. Small, soft seeds ran out, and mostly large, hard seeds remained. Most of the finches died, but those with bigger, deeper beaks could crack the hard seeds and survived. Their chicks inherited those beaks, and the next generation’s beaks were measurably larger. Evolution had happened in a few years, right in front of the scientists.',
          src: 'Original text written for Towana University (AI-assisted), based on Darwin’s voyage and the Grants’ widely reported finch studies.',
          gloss: [['proposed', '唱えた・提案した', 3, 'suggested an idea for others to consider'], ['natural selection', '自然選択', 3, 'the process in which living things that fit their surroundings survive and have young'], ['traits', '特徴', 3, 'qualities that a living thing has, like size or color'], ['drought', '干ばつ', 3, 'a long time with little or no rain'], ['inherited', '受け継いだ', 3, 'got a quality from a parent'], ['evolution', '進化', 3, 'the slow change of living things over generations']],
          qs: [
            { q: 'What happened to the finches during the 1977 drought?', a: 'Mostly hard seeds were left, and birds with bigger beaks survived.', bad: ['All the birds flew to another island.', 'Birds with thin beaks survived best.', 'The birds stopped eating seeds.'], star: 3 },
            { q: 'Why was the Grants’ work important?', a: 'It showed evolution happening within a few years.', bad: ['It proved Darwin never visited the islands.', 'It showed that finches never change.', 'It found a new kind of insect.'], star: 3 },
            { q: 'What does natural selection mean in the text?', a: 'Living things that suit their surroundings survive and pass on their traits.', bad: ['Scientists choose which animals live.', 'Animals choose their own beaks.', 'All living things change at the same speed.'], star: 3 }
          ] },
        { id: 'sc9', title: 'DNA と写真51', titleT: 'DNA and Photo 51', icon: '🧬', kind: 'read', hook: 'The DNA in one of your cells, stretched out, would be about two meters long.',
          text: 'Inside almost every cell in your body is a set of instructions written in a four-letter chemical code: A, T, G and C. This is DNA. Stretched out, the DNA in a single cell would be about two meters long, yet it is folded into a space far too small to see. In the early 1950s, several teams raced to discover its shape. At King’s College London, Rosalind Franklin used X-rays to take extremely clear pictures of DNA. One of them, later known as Photo 51, showed an X-shaped pattern. Without Franklin’s knowledge, a colleague showed it to James Watson, who was working with Francis Crick in Cambridge. The photo helped them confirm their model: two strands twisted around each other, the famous double helix, published in 1953. Watson, Crick and Maurice Wilkins won the Nobel Prize in 1962. Franklin had died in 1958, at just 37, and the prize is not given after death. Today many people see her as one of science’s great overlooked figures.',
          src: 'Original text written for Towana University (AI-assisted), based on the widely told history of the discovery of DNA’s structure.',
          gloss: [['instructions', '指示・説明', 2, 'information that tells you how to do or build something'], ['folded', '折りたたまれた', 2, 'bent so that one part lies on another'], ['raced', '競い合った', 2, 'tried to be the first to do something'], ['colleague', '同僚', 3, 'a person you work with'], ['strands', '鎖（ひも状のもの）', 3, 'long, thin pieces, like threads'], ['overlooked', '見過ごされた', 3, 'not noticed or given the credit deserved']],
          qs: [
            { q: 'How did Photo 51 help Watson and Crick?', a: 'It helped them confirm the shape of their DNA model.', bad: ['It showed them a new kind of cell.', 'It proved DNA was a single straight line.', 'It gave them money for their research.'], star: 3 },
            { q: 'Why didn’t Rosalind Franklin share the 1962 Nobel Prize?', a: 'She had already died, and it is not given after death.', bad: ['She refused to accept it.', 'Her photos were judged to be wrong.', 'Women could not win at that time.'], star: 3 },
            { q: 'How is the information in DNA written?', a: 'In a code of four chemical letters.', bad: ['In a code of two numbers.', 'In tiny pictures inside each cell.', 'In twenty-six letters like English.'], star: 2 }
          ] },
        { id: 'sc10', title: '散らかった実験室とペニシリン', titleT: 'A messy lab and penicillin', icon: '🧫', kind: 'read', hook: 'A forgotten dish in a messy lab led to one of the most important medicines ever.',
          text: 'In September 1928, Alexander Fleming returned to his London lab after a summer holiday. He was not known for being tidy, and a stack of glass dishes growing bacteria had been left out. On one of them, a fuzzy blue-green mold had started to grow, and around it the bacteria had died, leaving a clear ring. Many people would have thrown the dish away. Fleming instead asked why. The mold, Penicillium, was producing a substance that killed bacteria. He called it penicillin. Yet Fleming could not make enough of it, and for about ten years little happened. Around 1940, a team in Oxford led by Howard Florey and Ernst Chain found a way to purify and produce it. By the end of the Second World War, penicillin was saving the lives of many soldiers with infected wounds. Fleming later warned that bacteria could become resistant if the drug was misused, a warning doctors still repeat today.',
          src: 'Original text written for Towana University (AI-assisted), based on the widely told history of penicillin.',
          gloss: [['tidy', 'きちんとした', 2, 'keeping things neat and in order'], ['fuzzy', 'ふわふわした', 2, 'covered with soft, short hairs'], ['mold', 'カビ', 2, 'a soft growth that appears on old food or in wet places'], ['substance', '物質', 3, 'a material of a particular kind'], ['purify', '純粋にする', 3, 'to remove the unwanted parts from something'], ['resistant', '耐性のある', 3, 'not harmed or changed by something']],
          qs: [
            { q: 'What did Fleming notice on the dish?', a: 'Bacteria had died in a ring around a mold.', bad: ['The dish had cracked in the heat.', 'The bacteria had grown twice as fast.', 'Someone had cleaned the dish.'], star: 3 },
            { q: 'Why did it take years before penicillin was widely used?', a: 'Fleming could not make enough, until an Oxford team found a way.', bad: ['Doctors did not believe in medicine.', 'The war stopped all research.', 'Fleming kept it a secret.'], star: 3 },
            { q: 'What did Fleming warn people about?', a: 'Misusing the drug could make bacteria stop responding to it.', bad: ['The drug was too expensive.', 'Mold is always dangerous to eat.', 'Labs should never be messy.'], star: 3 }
          ] },
        { id: 'sc11', title: '宇宙でも生きのびるクマムシ', titleT: 'The animal that survived space', icon: '🐻', kind: 'read', hook: 'A tiny animal survived a trip into open space with no protection at all.',
          text: 'Tardigrades, also called water bears, are animals usually less than a millimeter long. Under a microscope they look like chubby bears with eight legs, slowly climbing through moss. They live almost everywhere: on mountaintops, in the deep sea, and probably in a garden near you. What makes them famous is their toughness. When their home dries out, many tardigrades pull in their legs, lose almost all the water in their bodies, and curl into a dry ball called a tun. In this state their activity almost stops, and they can survive freezing temperatures, great pressure and strong radiation. In 2007, scientists sent dried tardigrades into orbit on a satellite and exposed them to the vacuum of space. After returning to Earth and getting water again, some of them came back to life and even had young. Learning how tardigrades protect their cells may one day help scientists store medicines and vaccines without refrigeration.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported tardigrade research, including a 2007 space experiment.',
          gloss: [['microscope', '顕微鏡', 2, 'a tool that makes very small things look bigger'], ['chubby', 'ぽっちゃりした', 2, 'a little round and fat in a cute way'], ['moss', '苔（こけ）', 2, 'a small, soft green plant that grows on rocks and trees'], ['toughness', 'たくましさ', 3, 'the ability to survive hard conditions'], ['vacuum', '真空', 3, 'a space with no air in it'], ['refrigeration', '冷蔵', 3, 'keeping things cold so they last longer']],
          qs: [
            { q: 'What do tardigrades do when their home dries out?', a: 'They lose almost all their water and curl into a dry ball.', bad: ['They dig deep under the ground.', 'They swim to a new lake.', 'They grow a hard shell of ice.'], star: 3 },
            { q: 'What happened after the 2007 trip to space?', a: 'Some came back to life with water and even had young.', bad: ['All of them died in space.', 'They grew much larger.', 'They were left on the satellite.'], star: 3 },
            { q: 'Why might scientists study tardigrades?', a: 'To learn how to keep medicines safe without cooling.', bad: ['To build faster rockets.', 'To grow more moss in gardens.', 'To make bears smaller.'], star: 2 }
          ] },
        { id: 'sc12', title: '大陸は動いている', titleT: 'The man who said continents move', icon: '🌍', kind: 'read', hook: 'A scientist said the continents move. For decades, almost no one believed him.',
          text: 'Look at a world map and you may notice that South America and Africa fit together like pieces of a puzzle. In 1912, a German scientist named Alfred Wegener took this seriously. He pointed out that the same fossils of ancient plants and reptiles appear on both sides of the Atlantic, and that rock layers match too. His idea, continental drift, was that the continents were once joined and had slowly moved apart. Most geologists laughed. Wegener could not explain what force could push whole continents across the Earth, and he was not even a geologist by training. He died in 1930 on an expedition in Greenland, his idea still rejected. Then, in the 1950s and 60s, new maps of the ocean floor revealed long underwater mountain ranges where new crust forms and spreads outward. The theory of plate tectonics was born, and Wegener was proven largely right. The continents are still moving today, at about the speed your fingernails grow.',
          src: 'Original text written for Towana University (AI-assisted), based on the widely told history of plate tectonics.',
          gloss: [['fossils', '化石', 3, 'the remains of very old plants or animals kept in rock'], ['ancient', '大昔の', 2, 'from a very long time ago'], ['continental drift', '大陸移動説', 3, 'the idea that the continents slowly move'], ['geologists', '地質学者', 3, 'scientists who study rocks and the Earth'], ['expedition', '探検', 3, 'a long trip to explore or study a place'], ['crust', '地殻', 3, 'the hard outer layer of the Earth']],
          qs: [
            { q: 'What evidence did Wegener use for his idea?', a: 'Matching coastlines, fossils and rock layers on both sides of the Atlantic.', bad: ['Photos taken from space.', 'Measurements of earthquakes.', 'Old maps drawn by sailors.'], star: 3 },
            { q: 'Why did most scientists reject his idea at first?', a: 'He could not explain what force moved the continents.', bad: ['His maps were drawn wrong.', 'He had never seen a fossil.', 'He refused to share his data.'], star: 3 },
            { q: 'What finally supported his idea?', a: 'Maps of the ocean floor showing new crust spreading out.', bad: ['A new fossil found in Greenland.', 'A vote among geologists.', 'His own notes found after his death.'], star: 3 }
          ] },
        { id: 'sc13', title: '光で見る過去', titleT: 'Looking back in time', icon: '🔭', kind: 'read', hook: 'When you look at the Sun, you see it as it was about eight minutes ago.',
          text: 'Light is the fastest thing we know, traveling about 300,000 kilometers every second. It could circle the Earth more than seven times in one second. Yet space is so large that even light takes time to cross it. Sunlight needs about eight minutes to reach us, so if the Sun suddenly vanished, we would not notice for eight minutes. Light from the Moon takes just over one second. On a very dark night you may see the Andromeda Galaxy as a faint smudge. Its light set out about two and a half million years ago, long before modern humans existed. This means that looking far away is also looking back in time. Astronomers use this as a kind of time machine. With powerful telescopes such as the James Webb Space Telescope, launched in 2021, they can catch light that left distant galaxies more than thirteen billion years ago, when the universe was young, and see what those galaxies looked like then.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught astronomy.',
          gloss: [['vanished', '消えた', 2, 'disappeared suddenly'], ['faint', 'かすかな', 2, 'difficult to see or hear'], ['smudge', 'ぼんやりしたしみ', 2, 'a small, unclear mark'], ['astronomers', '天文学者', 3, 'scientists who study stars and space'], ['telescopes', '望遠鏡', 2, 'tools that make faraway things look closer'], ['distant', '遠い', 3, 'far away']],
          qs: [
            { q: 'If the Sun suddenly disappeared, when would we notice?', a: 'About eight minutes later', bad: ['At the same moment', 'About one second later', 'About one year later'], star: 3 },
            { q: 'Why is looking far into space like looking into the past?', a: 'The light we see left those objects long ago.', bad: ['Old stars are brighter than young ones.', 'Telescopes slow light down.', 'Space makes our eyes see slowly.'], star: 3 },
            { q: 'When did the light we see from Andromeda start its trip?', a: 'About two and a half million years ago', bad: ['About eight minutes ago', 'About two thousand years ago', 'Last year'], star: 2 }
          ] },
        { id: 'sc14', title: '棒と影で地球をはかる', titleT: 'Measuring the Earth with a stick', icon: '📏', kind: 'read', hook: 'Over 2,000 years ago, a man measured the whole Earth using a stick and a shadow.',
          text: 'Around 240 BCE, Eratosthenes, the head of the great library in Alexandria, Egypt, heard a curious report. In the town of Syene, far to the south, on the longest day of the year, the noon sun shone straight down a deep well, and upright posts cast no shadow. In Alexandria on the same day, however, a vertical stick did cast a short shadow. Eratosthenes reasoned that if the Earth were flat, the shadows would be the same in both places. Since they were not, the ground must be curved. He measured the angle of the shadow in Alexandria: about seven degrees, or roughly one fiftieth of a full circle. So the distance between the two towns must be one fiftieth of the Earth’s circumference. Multiplying that distance by fifty, he reached a figure that, by many estimates, was within about ten percent of the true value. He needed no trip around the world and no satellites, only careful observation and a clear line of thinking.',
          src: 'Original text written for Towana University (AI-assisted), based on the widely told story of Eratosthenes.',
          gloss: [['curious', '興味をひく', 2, 'strange and interesting'], ['well', '井戸', 2, 'a deep hole in the ground for getting water'], ['vertical', '垂直の', 3, 'standing straight up'], ['reasoned', '筋道を立てて考えた', 3, 'thought carefully and logically'], ['circumference', '円周', 3, 'the distance all the way around a circle'], ['observation', '観察', 3, 'watching something carefully to learn about it']],
          qs: [
            { q: 'How did the two different shadows show that the Earth is curved?', a: 'On a flat Earth, the shadows would be the same in both towns.', bad: ['The sun was closer to one town.', 'The stick in Alexandria was longer.', 'The well in Syene was very deep.'], star: 3 },
            { q: 'How did Eratosthenes get the size of the whole Earth?', a: 'He multiplied the distance between the towns by fifty.', bad: ['He walked all the way around it.', 'He asked sailors how far they had gone.', 'He measured the size of the Moon.'], star: 3 },
            { q: 'What does the writer admire most about him?', a: 'He used careful watching and clear thinking, not travel.', bad: ['He owned the biggest library.', 'He built the first satellite.', 'He traveled further than anyone.'], star: 2 }
          ] }
      ] },
    ] },
    { id: 'S5', title: '3年 秋学期', titleT: 'Junior · Fall', cefr: 'B2', goal: true, life: '英語で働ける', lifeT: 'work in English', can: '経済ニュースや投資の話を、細かいところまで理解できる', canT: 'understand economic news and investing talk in detail', subjects: [
      { id: 'b2v', code: 'ENG 301', title: '金融英語：金融史入門', titleT: 'Financial English: Introduction to Financial History', descT: 'When tulips cost more than a house, the weekend Lehman fell, the GameStop squeeze: the famous money stories that explain how markets work.', credits: 3, cat: 'maj', goals: [['Explain famous bubbles and crashes and what caused them', ['mf1', 'mf2', 'mf6', 'mf10'], ['c']], ['Explain how shares, index funds and fees work', ['mf3', 'mf4', 'mf5'], ['c']], ['Explain how money and banks can fail, and how to spot fraud', ['mf7', 'mf8', 'mf9', 'mf11'], ['c']], ['Know the key words of investing, economic news and earnings', ['invest', 'news', 'earn'], ['w']]], units: [
        { id: 'mf1', title: 'チューリップ・バブル', titleT: 'When tulips cost more than a house', icon: '🌷', kind: 'read', hook: 'In 1637, one flower bulb was said to be worth more than a house in Amsterdam.',
          text: 'In the 1630s, the Dutch Republic was rich, and tulips were the latest luxury. Rare bulbs with striped, flame-like petals were especially prized. Soon people who had never grown a flower began to speculate, buying bulbs, or simply contracts to buy them later, only because they expected to sell them at a higher price. At the peak, in early 1637, a single rare bulb was reportedly priced higher than a fine house in Amsterdam. Then, in February 1637, buyers suddenly stopped showing up at an auction, and prices collapsed within days. For centuries, “tulip mania” has been told as the first great financial bubble. Modern historians say the legend is exaggerated: few people were ruined, and the trade involved a fairly small group of merchants. But the basic pattern is familiar. When people buy something only because the price is rising, the price can fall just as fast.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 1630s Dutch tulip trade and modern research such as Anne Goldgar’s.',
          gloss: [['luxury', 'ぜいたく品', 3, 'something expensive that you enjoy but do not need'], ['speculate', '投機する', 3, 'to buy something hoping to sell it quickly at a higher price'], ['peak', '頂点', 3, 'the highest point'], ['collapsed', '暴落した', 3, 'fell suddenly and by a large amount'], ['bubble', 'バブル', 3, 'a time when prices rise far above what things are really worth'], ['exaggerated', '大げさな', 3, 'made to seem bigger or worse than it really is']],
          qs: [
            { q: 'Why did many people buy tulip bulbs in the 1630s?', a: 'They expected to sell them later at a higher price.', bad: ['They wanted to plant large gardens.', 'Bulbs were needed for medicine.', 'The government told them to.'], star: 3 },
            { q: 'What happened in February 1637?', a: 'Buyers stopped coming, and prices fell within days.', bad: ['A new kind of tulip was discovered.', 'Tulips became illegal.', 'Prices doubled again.'], star: 3 },
            { q: 'What do modern historians say about the story?', a: 'The legend is exaggerated; the damage was smaller than people think.', bad: ['It never happened at all.', 'It ruined the whole country.', 'It was about roses, not tulips.'], star: 2 }
          ] },
        { id: 'mf2', title: 'ニュートンも損をした', titleT: 'Even Newton lost money', icon: '🍎', kind: 'read', hook: 'One of history’s greatest minds lost a fortune in a stock bubble. Why?',
          text: 'Isaac Newton explained gravity and the motion of the planets, but in 1720 he could not explain the stock market. That year, shares of Britain’s South Sea Company soared. The company had a deal with the government and promised huge profits from trade with South America, profits that never really came. Newton bought shares early, sold them, and made a good gain. But as the price kept climbing and his friends grew rich, he jumped back in near the top. When the bubble burst later that year, the shares lost most of their value, and Newton reportedly lost about £20,000, a fortune at the time. A line often attributed to him, though without firm evidence, says he could calculate the movements of stars but not the madness of people. The lesson investors still repeat is that intelligence does not protect you from fear of missing out.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 1720 South Sea Bubble.',
          gloss: [['shares', '株', 3, 'equal parts of a company that people can buy'], ['soared', '急上昇した', 3, 'rose very quickly to a high level'], ['gain', '利益', 3, 'money you make when something rises in value'], ['burst', 'はじけた', 3, 'broke open suddenly'], ['fortune', '大金', 3, 'a very large amount of money'], ['attributed to', '〜が言ったとされる', 3, 'said to be written or said by someone']],
          qs: [
            { q: 'Why did Newton buy shares a second time?', a: 'The price kept rising and his friends were getting rich.', bad: ['The company paid him to buy.', 'He had studied the company’s trade.', 'The government forced him.'], star: 3 },
            { q: 'What does the text say about the famous line on “madness”?', a: 'There is no firm evidence that he said it.', bad: ['He wrote it in his science book.', 'He said it to the king.', 'It was carved on his grave.'], star: 2 },
            { q: 'What lesson do investors take from the story?', a: 'Being smart does not protect you from fear of missing out.', bad: ['Scientists should not invest.', 'Trade with South America is always safe.', 'Selling early is always wrong.'], star: 3 }
          ] },
        { id: 'invest', title: '投資の考え方', titleT: 'How investing works', icon: '🌱', kind: 'vocab', hook: 'Ten words every investor uses, including the slow snowball that makes money grow.',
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
        { id: 'mf3', title: '世界初の株式会社', titleT: 'The world’s first shares', icon: '⛵', kind: 'read', hook: 'Every stock you can buy today goes back to a trading company founded in 1602.',
          text: 'Sending ships from Europe to Asia in the 1600s was extremely risky. A voyage took years, and many ships never came back. In 1602, the Dutch East India Company found a new way to share that risk: it sold small parts of the company to the public. Anyone, from merchants to servants, could buy shares. Instead of being paid back after one voyage, investors owned a piece of the company for as long as it existed, and they could sell their shares to other people in Amsterdam. That trading place is often called the first modern stock exchange. The company paid dividends and lasted almost two hundred years. Its history is not simply a success story, though: much of its profit came from violence, monopolies and forced labor in Asia. Still, the basic idea, many small owners sharing risk and profit, is how stock markets work today.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the Dutch East India Company (VOC).',
          gloss: [['voyage', '航海', 3, 'a long journey, especially by ship'], ['merchants', '商人', 2, 'people who buy and sell goods'], ['stock exchange', '証券取引所', 3, 'a place where shares are bought and sold'], ['dividends', '配当', 3, 'part of a company’s profit paid to its shareholders'], ['monopolies', '独占', 3, 'complete control of a trade by one company'], ['forced labor', '強制労働', 3, 'work that people are made to do against their will']],
          qs: [
            { q: 'What problem did selling shares help solve?', a: 'It spread the risk of long, dangerous voyages among many people.', bad: ['It made ships faster.', 'It let the company avoid taxes.', 'It stopped ships from sinking.'], star: 3 },
            { q: 'How were shares different from earlier ways of investing in a voyage?', a: 'Investors owned part of the company long-term and could sell to others.', bad: ['Investors got their money back after one week.', 'Only the king could own shares.', 'Shares could never be sold.'], star: 3 },
            { q: 'Why does the writer say it is “not simply a success story”?', a: 'Much of its profit came from violence and forced labor.', bad: ['It closed after one year.', 'It never paid dividends.', 'Its ships were too small.'], star: 2 }
          ] },
        { id: 'mf4', title: '「ボーグルの愚行」', titleT: 'Bogle’s folly', icon: '📈', kind: 'read', hook: 'A fund that people laughed at in 1976 now holds trillions of dollars.',
          text: 'In the 1970s, most investment funds paid experts to pick stocks they believed would beat the market. John Bogle, who founded the company Vanguard, thought this was usually a waste of money. After fees, he argued, most professional managers did worse than the market as a whole. So in 1976 he launched a fund for ordinary investors that simply bought all the companies in the S&P 500 index and held them, with very low costs. Wall Street laughed. People called it “Bogle’s folly,” and the fund raised only about 11 million dollars, far less than its goal. Over the following decades, research kept supporting his idea: over long periods, most actively managed funds fail to beat their index after costs. Today, index funds hold trillions of dollars, and many investors use them as the core of their portfolio.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of Vanguard and the first index fund (1976).',
          gloss: [['beat the market', '市場平均に勝つ', 3, 'earn more than the average of the whole market'], ['fees', '手数料', 3, 'money paid for a service'], ['index', '指数', 3, 'a number that shows the average value of a group of stocks'], ['folly', '愚かな行い', 2, 'a very foolish idea or action'], ['actively managed', 'アクティブ運用の', 3, 'run by managers who choose stocks to try to beat the market'], ['core', '中心', 3, 'the most important part']],
          qs: [
            { q: 'Why did Bogle think stock-picking funds were a waste of money?', a: 'After fees, most of them did worse than the market.', bad: ['Stocks were too risky for anyone.', 'The managers were lazy.', 'Banks paid higher interest.'], star: 3 },
            { q: 'What did his fund do?', a: 'It bought all the companies in an index and held them at low cost.', bad: ['It picked ten exciting companies.', 'It invested only in gold.', 'It traded every day to find bargains.'], star: 3 },
            { q: 'How did people react at first?', a: 'They laughed and called it a folly.', bad: ['They rushed to invest billions.', 'The government banned it.', 'They praised it as genius.'], star: 2 }
          ] },
        { id: 'mf5', title: 'バフェットの賭け', titleT: 'Buffett’s million-dollar bet', icon: '🎲', kind: 'read', hook: 'Warren Buffett bet a million dollars that a simple fund would beat Wall Street experts. Who won?',
          text: 'In 2008, Warren Buffett made a public bet. He said that over ten years, a simple, low-cost index fund tracking the S&P 500 would beat a group of hedge funds chosen by professionals. A firm called Protégé Partners accepted and picked five funds of hedge funds, run by some of the best-paid managers in the world. The money would go to charity. The first year was bad for the index fund, because 2008 was a crash year. But by the end of 2017, the index fund had grown about 7 percent a year on average, while the hedge fund group averaged about 2 percent. Buffett won easily. His point was not that the managers were foolish. It was that high fees take a big bite out of returns every single year, and over a long time that bite adds up.',
          src: 'Original text written for Towana University (AI-assisted), based on Berkshire Hathaway’s 2017 shareholder letter and news reports.',
          gloss: [['bet', '賭け', 2, 'an agreement that the loser will pay the winner'], ['tracking', '連動する', 3, 'following the movement of something'], ['hedge funds', 'ヘッジファンド', 3, 'private investment funds that use complex strategies and charge high fees'], ['charity', '慈善団体', 2, 'an organization that helps people in need'], ['crash', '暴落', 3, 'a sudden large fall in prices'], ['adds up', '積み重なる', 3, 'becomes a large amount over time']],
          qs: [
            { q: 'What did Buffett bet?', a: 'That an index fund would beat a group of hedge funds over ten years.', bad: ['That stocks would crash in 2008.', 'That he could pick the best ten stocks.', 'That gold would beat stocks.'], star: 3 },
            { q: 'Why was the first year bad for the index fund?', a: '2008 was a crash year.', bad: ['Its fees were very high.', 'It invested in the wrong country.', 'Buffett sold it early.'], star: 2 },
            { q: 'What was Buffett’s main point?', a: 'High fees reduce returns every year, and that adds up.', bad: ['Hedge fund managers are foolish.', 'Nobody should invest in stocks.', 'Charities are good investors.'], star: 3 }
          ] },
        { id: 'mf6', title: 'ブラックマンデー', titleT: 'Black Monday', icon: '📉', kind: 'read', hook: 'On one Monday in 1987, the US stock market lost almost a quarter of its value in a single day.',
          text: 'On October 19, 1987, the Dow Jones Industrial Average fell 22.6 percent in one day, still the largest one-day percentage drop in its history. Markets in Hong Kong, London and Tokyo were falling too. There was no single piece of bad news to explain it. Many experts blamed a new kind of computer-driven strategy called portfolio insurance, which automatically sold stocks as prices fell, which pushed prices down further, which triggered more selling. Panic spread from trader to trader. Afterwards, exchanges introduced “circuit breakers,” rules that pause trading when prices drop too fast, giving people time to think. And here is the part people often forget: investors who did not sell saw the market recover its losses within about two years. The crash taught two lessons. Markets can fall shockingly fast, and selling in a panic is often the most expensive decision of all.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 1987 stock market crash.',
          gloss: [['percentage', '割合', 3, 'an amount shown as part of 100'], ['strategy', '戦略', 3, 'a plan for reaching a goal'], ['triggered', '引き起こした', 3, 'caused something to start'], ['panic', 'パニック', 3, 'sudden strong fear that makes people act without thinking'], ['circuit breakers', 'サーキットブレーカー（取引の一時停止）', 3, 'rules that stop trading for a while when prices fall too fast'], ['recover', '回復する', 3, 'to return to a normal or earlier level']],
          qs: [
            { q: 'What did many experts blame for the speed of the crash?', a: 'Computer-driven selling that caused more selling', bad: ['A war that started that day', 'A bank that closed', 'A new tax on shares'], star: 3 },
            { q: 'What are circuit breakers for?', a: 'To pause trading so people have time to think', bad: ['To make computers trade faster', 'To stop people from buying', 'To fix broken electricity'], star: 3 },
            { q: 'What happened to investors who did not sell?', a: 'The market recovered their losses within about two years.', bad: ['They lost everything.', 'They had to pay a fine.', 'Their shares were cancelled.'], star: 3 }
          ] },
        { id: 'news', title: '経済ニュース', titleT: 'Economic news', icon: '📰', kind: 'vocab', hook: 'The words behind every morning money headline: inflation, rates, recession.',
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
        { id: 'mf7', title: '100兆ドル札', titleT: 'The 100-trillion-dollar note', icon: '💵', kind: 'read', hook: 'Zimbabwe once printed a single banknote for 100 trillion dollars. It could not buy a bus ticket.',
          text: 'In 2009, Zimbabwe’s central bank issued a banknote worth 100 trillion Zimbabwean dollars. That is a one with fourteen zeros. Yet the note was nearly worthless. Zimbabwe was going through hyperinflation, one of the worst ever recorded. By late 2008, prices were roughly doubling every day. Shops changed prices several times between morning and evening, and people carried bags of cash to buy bread. How did it happen? Farm production had collapsed, the economy was shrinking, and the government paid its bills by printing more and more money. When much more money chases the same amount of goods, each note buys less. In 2009, Zimbabwe gave up and let people use foreign currencies such as the US dollar instead. Today, collectors buy the 100-trillion note online as a souvenir, and economists use it as a warning about what happens when people lose trust in money.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported history of Zimbabwe’s hyperinflation (2007–2009).',
          gloss: [['issued', '発行した', 3, 'officially produced and gave out'], ['worthless', '価値のない', 3, 'having no value'], ['hyperinflation', 'ハイパーインフレ', 3, 'extremely fast rising of prices'], ['shrinking', '縮んでいる', 2, 'becoming smaller'], ['currencies', '通貨', 3, 'the types of money used in different countries'], ['souvenir', '記念品', 2, 'something you keep to remember a place or event']],
          qs: [
            { q: 'Why was the 100-trillion-dollar note nearly worthless?', a: 'Prices were rising so fast that money lost its value.', bad: ['It was a fake note.', 'It was printed on bad paper.', 'Shops did not accept large notes.'], star: 3 },
            { q: 'What was one main cause of the hyperinflation?', a: 'The government printed more and more money.', bad: ['Too many tourists came.', 'Banks paid high interest.', 'Prices were fixed by law.'], star: 3 },
            { q: 'What did Zimbabwe do in 2009?', a: 'It let people use foreign currencies instead.', bad: ['It printed a bigger note.', 'It closed all shops.', 'It stopped using money completely.'], star: 2 }
          ] },
        { id: 'mf8', title: 'リーマン・ショック', titleT: 'The weekend Lehman fell', icon: '🏦', kind: 'read', hook: 'A 158-year-old bank disappeared in one weekend, and the whole world felt it.',
          text: 'Lehman Brothers began in 1850 as a small shop in Alabama and grew into one of the biggest investment banks on Wall Street. In the 2000s, it borrowed heavily to invest in assets tied to home loans, including subprime mortgages given to people who could barely afford them. When US house prices began to fall, those assets lost value fast, and other banks stopped lending to Lehman. Over the weekend of September 13 and 14, 2008, officials searched for a buyer and failed. The government decided not to rescue it. On Monday, September 15, Lehman filed for the largest bankruptcy in US history. Panic spread: banks around the world stopped trusting each other, stock markets crashed, and a deep global recession followed. Governments then spent huge sums to save other banks. People still argue about whether letting Lehman fail was a mistake, and the phrase “too big to fail” entered everyday English.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 2008 financial crisis.',
          gloss: [['borrowed heavily', '大きく借金した', 3, 'took a very large amount of money as loans'], ['subprime mortgages', 'サブプライムローン', 3, 'home loans given to people with a high risk of not paying back'], ['afford', '（お金の）余裕がある', 3, 'to have enough money to pay for something'], ['rescue', '救済する', 3, 'to save someone or something from danger'], ['bankruptcy', '破産', 3, 'a legal state in which a company cannot pay its debts'], ['too big to fail', '大きすぎてつぶせない', 3, 'so large that its failure would harm the whole economy']],
          qs: [
            { q: 'Why did Lehman’s assets lose value?', a: 'They were tied to home loans, and house prices fell.', bad: ['Its offices burned down.', 'It invested only in gold.', 'Its managers stole the money.'], star: 3 },
            { q: 'What did the government decide that weekend?', a: 'Not to rescue Lehman', bad: ['To buy Lehman itself', 'To close all banks', 'To print new money for Lehman'], star: 3 },
            { q: 'What happened after the bankruptcy?', a: 'Banks stopped trusting each other and a global recession followed.', bad: ['Markets rose to record highs.', 'Nothing changed outside the US.', 'House prices doubled.'], star: 3 }
          ] },
        { id: 'mf9', title: 'スマホで起きた取り付け騒ぎ', titleT: 'A bank run by smartphone', icon: '📱', kind: 'read', hook: 'In 2023, customers tried to pull 42 billion dollars out of one bank in a single day.',
          text: 'Silicon Valley Bank was a favorite of tech startups in California. During the pandemic, startups deposited huge amounts of cash, and the bank invested much of it in long-term government bonds, which seemed very safe. But in 2022 interest rates rose quickly. When rates go up, the value of older bonds with lower rates goes down, so the bank was sitting on large hidden losses. In March 2023, it announced it needed to raise money. Worried investors and founders messaged each other in group chats and on social media, and on March 9, customers tried to withdraw about 42 billion dollars in a single day, all through their phones. The next morning, regulators closed the bank. It was one of the largest bank failures in US history. Old bank runs meant long lines outside a branch. This one showed that in the age of smartphones, a run can happen in hours.',
          src: 'Original text written for Towana University (AI-assisted), based on reports about the collapse of Silicon Valley Bank (March 2023).',
          gloss: [['startups', 'スタートアップ企業', 3, 'new, small companies, often in technology'], ['deposited', '預けた', 3, 'put money into a bank account'], ['bonds', '債券', 3, 'loans to a government or company that pay interest'], ['withdraw', '引き出す', 3, 'to take money out of a bank account'], ['regulators', '規制当局', 3, 'official groups that control how banks and markets work'], ['bank run', '取り付け騒ぎ', 3, 'when many customers take their money out of a bank at the same time']],
          qs: [
            { q: 'Why did the bank have hidden losses?', a: 'Interest rates rose, so its older bonds lost value.', bad: ['Its startups stopped paying rent.', 'Its computers were hacked.', 'It lent money to other countries.'], star: 3 },
            { q: 'How was this bank run different from older ones?', a: 'Customers pulled money out through their phones within hours.', bad: ['Nobody took any money out.', 'People waited in long lines for weeks.', 'Only the government withdrew money.'], star: 3 },
            { q: 'What spread the worry so quickly?', a: 'Group chats and social media', bad: ['TV commercials', 'Letters from the bank', 'Newspapers the next week'], star: 2 }
          ] },
        { id: 'earn', title: '決算を読む', titleT: 'Reading earnings', icon: '📑', kind: 'vocab', hook: 'What a company is really saying when it reports its numbers.',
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
          ] },
        { id: 'mf10', title: 'ゲームストップ騒動', titleT: 'The GameStop squeeze', icon: '🎮', kind: 'read', hook: 'Ordinary people on an internet forum took on Wall Street, and for a few weeks, they won.',
          text: 'In early 2021, GameStop, a struggling video game store chain, was one of the most shorted stocks in America. Short sellers, often big hedge funds, borrow shares and sell them, hoping to buy them back later at a lower price. If the price rises instead, they lose money and may be forced to buy shares to close their bets. Members of a Reddit forum called WallStreetBets noticed this and started buying GameStop shares and call options together. As the price rose, short sellers rushed to buy, which pushed the price even higher. This is called a short squeeze. In January 2021, the stock went from under 20 dollars to an intraday high of over 480 dollars. At least one large hedge fund lost billions and needed a rescue. But the story did not end well for everyone: many people who bought near the top lost much of their money when the price fell back down.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported events of January 2021.',
          gloss: [['struggling', '苦しんでいる', 3, 'having a lot of difficulty'], ['shorted', '空売りされた', 3, 'sold by people who borrowed the shares and hope the price falls'], ['forum', '掲示板', 2, 'a website where people discuss a subject'], ['options', 'オプション', 3, 'contracts giving the right to buy or sell a share at a set price'], ['short squeeze', 'ショートスクイーズ（踏み上げ）', 3, 'a fast price rise that forces short sellers to buy'], ['intraday', '日中の', 3, 'during a single trading day']],
          qs: [
            { q: 'How do short sellers make money?', a: 'They sell borrowed shares and buy them back later at a lower price.', bad: ['They buy shares and wait for dividends.', 'They lend money to stores.', 'They sell video games.'], star: 3 },
            { q: 'What is a short squeeze?', a: 'A price rise that forces short sellers to buy, pushing the price higher.', bad: ['A sudden price fall caused by bad news.', 'A rule that stops trading.', 'A way to split shares into smaller ones.'], star: 3 },
            { q: 'Who lost money at the end of the story?', a: 'Many people who bought near the top', bad: ['Nobody at all', 'Only the video game store', 'Only the Reddit company'], star: 2 }
          ] },
        { id: 'mf11', title: 'うますぎる話', titleT: 'Too good to be true', icon: '🎭', kind: 'read', hook: 'The biggest investment fraud in history had one strange warning sign: it never had a bad year.',
          text: 'In 1920, Charles Ponzi promised investors in Boston a 50 percent return in 45 days. In reality, he paid early investors with money from new ones, and the scheme collapsed within months. His name has stuck to this kind of fraud ever since. Almost ninety years later, Bernard Madoff, a respected former chairman of the Nasdaq stock market, was arrested for running the largest Ponzi scheme in history. For decades, his clients received steady returns of around 10 percent a year, almost never with a losing month. That smoothness should have been a warning: real investments go up and down. A financial analyst named Harry Markopolos tried for years to tell regulators that Madoff’s numbers were impossible, but he was ignored. When the 2008 crisis hit and clients asked for their money back, there was nothing left. Madoff was sentenced to 150 years in prison. The lesson: if returns look too good and too steady to be true, ask hard questions.',
          src: 'Original text written for Towana University (AI-assisted), based on the histories of Charles Ponzi (1920) and Bernard Madoff (2008).',
          gloss: [['scheme', '（悪い）計画・仕組み', 3, 'a clever plan, often a dishonest one'], ['fraud', '詐欺', 3, 'the crime of tricking people to get money'], ['respected', '尊敬された', 2, 'admired by many people'], ['steady', '安定した', 3, 'not changing much'], ['analyst', 'アナリスト', 3, 'a person who studies information to give advice'], ['sentenced', '刑を言い渡された', 3, 'officially given a punishment by a court']],
          qs: [
            { q: 'How does a Ponzi scheme pay its investors?', a: 'With money from newer investors', bad: ['With real profits from trade', 'With money from the government', 'With interest from bonds'], star: 3 },
            { q: 'Why was Madoff’s smooth record a warning sign?', a: 'Real investments go up and down.', bad: ['His returns were too low.', 'He lost money every year.', 'He only invested in gold.'], star: 3 },
            { q: 'What did Harry Markopolos do?', a: 'He warned regulators for years, but was ignored.', bad: ['He helped Madoff hide money.', 'He invested all his savings with Madoff.', 'He wrote the 1920 law.'], star: 2 }
          ] }
      ] },
      { id: 'b2b', code: 'ENG 302H', title: 'ビジネス英語：交渉学', titleT: 'Business English: Negotiation Studies', descT: 'Two sisters and one orange, thirteen days at Camp David, Van Halen’s brown M&M’s: the deals that teach how negotiation works.', credits: 3, cat: 'req', goals: [['Explain the key ideas of negotiation: interests, anchors and your plan B', ['ng1', 'ng2', 'ng3', 'ng10'], ['c']], ['Retell famous negotiations and why they worked', ['ng4', 'ng5', 'ng6', 'ng7', 'ng11'], ['c']], ['Handle contracts, culture and your own pay with care', ['ng8', 'ng9', 'ng12'], ['c']], ['Use the words and word partners of deals and contracts', ['deal', 'colloc'], ['w']]], hard: true, units: [
        { id: 'ng1', title: 'オレンジを分ける', titleT: 'Two sisters and one orange', icon: '🍊', kind: 'read', hook: 'Two sisters fight over one orange. Cutting it in half is the worst answer. Why?',
          text: 'A famous story in negotiation classes goes like this. Two sisters both want the last orange. After arguing, they cut it in half and each takes one piece. The first sister squeezes her half for juice and throws away the peel. The second sister peels her half, uses the peel to bake a cake, and throws away the fruit. Each could have had twice as much if they had asked one simple question: why do you want it? In the 1981 book Getting to Yes, Roger Fisher and William Ury used examples like this to explain the difference between positions and interests. A position is what you say you want: “I want the orange.” An interest is the reason behind it: juice, or peel for a cake. When people argue only about positions, they often split things in half. When they talk about interests, they can find solutions that give both sides more.',
          src: 'Original text written for Towana University (AI-assisted), retelling a classic teaching example associated with Fisher and Ury’s Getting to Yes (1981).',
          gloss: [['negotiation', '交渉', 3, 'a discussion to reach an agreement'], ['squeezes', 'しぼる', 2, 'presses something hard to get liquid out'], ['peel', '皮', 2, 'the outer skin of a fruit'], ['positions', '立場（言っている要求）', 3, 'what people say they want in a negotiation'], ['interests', '利害（本当の理由）', 3, 'the real needs or reasons behind what people want'], ['solutions', '解決策', 3, 'ways of solving a problem']],
          qs: [
            { q: 'Why was cutting the orange in half a poor result?', a: 'Each sister needed a different part, so both could have had more.', bad: ['The orange was too small.', 'One sister got a bigger half.', 'Neither sister liked oranges.'], star: 3 },
            { q: 'What is the difference between a position and an interest?', a: 'A position is what you say you want; an interest is the reason behind it.', bad: ['A position is secret; an interest is public.', 'They mean exactly the same thing.', 'An interest is always about money.'], star: 3 },
            { q: 'What simple question would have helped the sisters?', a: 'Why do you want it?', bad: ['Who is older?', 'How much does it cost?', 'Where did you buy it?'], star: 2 }
          ] },
        { id: 'deal', title: '交渉と契約', titleT: 'Deals and contracts', icon: '🤝', kind: 'vocab', hook: 'The words people use when real money is on the table.',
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
        { id: 'ng2', title: '最初の数字が勝つ', titleT: 'The power of the first number', icon: '⚓', kind: 'read', hook: 'Whoever names a number first often shapes the whole deal. Should you go first?',
          text: 'Imagine you are selling a used car. You say 9,000 dollars. The buyer thinks it is too much and offers 7,000. You meet at 8,000. Now imagine you had started at 11,000. You might have ended at 9,500. That first number is called an anchor. Psychologists have shown that people adjust away from an anchor, but usually not far enough, even when they know it is just an opening move. Studies of negotiation found that the side that makes the first offer often ends with a better result, as long as the offer is ambitious but still reasonable. Another finding: precise numbers, like 8,750 instead of 9,000, can work as stronger anchors, because they suggest you have done careful research. Of course, there is a risk. If you know very little about the real value, going first can give away too much. So do your homework, then consider making the first move.',
          src: 'Original text written for Towana University (AI-assisted), based on research on anchoring and first offers (e.g. Galinsky & Mussweiler, 2001; Mason et al., 2013).',
          gloss: [['used', '中古の', 2, 'owned by someone before'], ['anchor', 'アンカー（基準になる数字）', 3, 'a first number that strongly affects later judgments'], ['adjust', '調整する', 3, 'to change something a little'], ['opening move', '最初の一手', 3, 'the first action in a game or negotiation'], ['ambitious', '野心的な', 3, 'aiming high'], ['precise', '細かく正確な', 3, 'exact and detailed']],
          qs: [
            { q: 'What is an anchor in negotiation?', a: 'A first number that pulls the final deal toward it', bad: ['A promise to never change your price', 'The last offer before you leave', 'A lawyer who helps you'], star: 3 },
            { q: 'Why can a precise number work better?', a: 'It suggests you have done careful research.', bad: ['It is easier to remember.', 'It is always lower.', 'It confuses the other side.'], star: 3 },
            { q: 'When is going first risky?', a: 'When you know very little about the real value', bad: ['When you have done your homework', 'When the other side is friendly', 'When the item is a car'], star: 2 }
          ] },
        { id: 'ng3', title: 'BATNA：交渉のお守り', titleT: 'Your best plan B', icon: '🛟', kind: 'read', hook: 'The strongest person in a negotiation is often the one who is happy to walk away.',
          text: 'Before any important negotiation, experts say you should answer one question: what will I do if we do not agree? Fisher and Ury called the answer your BATNA, the Best Alternative To a Negotiated Agreement. If you are negotiating salary with a new company, your BATNA might be another job offer, or staying in your current job. The better your BATNA, the more power you have, because you do not need this particular deal. That is why job seekers with two offers often get better pay. A weak BATNA, on the other hand, can make you accept a bad deal out of fear. The idea also works in reverse. Try to understand the other side’s BATNA. If the company has struggled for months to fill the position, their alternative to hiring you may be quite poor. Knowing both sides’ alternatives tells you where a fair agreement is likely to be.',
          src: 'Original text written for Towana University (AI-assisted), based on the BATNA concept from Fisher and Ury, Getting to Yes (1981).',
          gloss: [['alternative', '代わりの選択肢', 3, 'another thing you can choose'], ['salary', '給料', 3, 'the money you are paid for your job, usually each month or year'], ['particular', '特定の', 3, 'this one and not others'], ['job seekers', '求職者', 2, 'people who are looking for work'], ['in reverse', '逆向きに', 3, 'in the opposite direction'], ['fill the position', 'ポストを埋める', 3, 'find a person for an empty job']],
          qs: [
            { q: 'What is your BATNA?', a: 'What you will do if you do not reach an agreement', bad: ['Your first offer', 'The best price you can imagine', 'The contract you sign'], star: 3 },
            { q: 'Why does a good BATNA give you power?', a: 'You do not need this particular deal.', bad: ['It makes the other side like you.', 'It lets you lie about prices.', 'It means you must accept any offer.'], star: 3 },
            { q: 'Why might a company that struggled to hire someone have a weak BATNA?', a: 'Its alternative to hiring you may be poor.', bad: ['It has too many candidates.', 'It pays very high salaries.', 'It does not need workers.'], star: 2 }
          ] },
        { id: 'ng4', title: '13日間のキャンプ・デービッド', titleT: 'Thirteen days at Camp David', icon: '🕊️', kind: 'read', hook: 'Two leaders who would not talk to each other made peace after 13 days in the woods.',
          text: 'In September 1978, US President Jimmy Carter invited Egypt’s President Anwar Sadat and Israel’s Prime Minister Menachem Begin to Camp David, a quiet presidential retreat in the woods of Maryland. The two countries had fought several wars, and the meetings went badly. At one point Sadat and Begin were so angry that they stopped meeting face to face. Carter then switched methods. He wrote a single draft agreement and carried it back and forth between the two cabins, asking each side for changes, over and over. Reports say the draft went through more than twenty versions. On the last day, when talks seemed to be failing, Carter gave Begin signed photos for his grandchildren, writing each child’s name. Begin reportedly became emotional and returned to the table. After 13 days, the leaders signed the Camp David Accords, which led to a peace treaty between Egypt and Israel in 1979 that has lasted ever since.',
          src: 'Original text written for Towana University (AI-assisted), based on widely told history of the 1978 Camp David negotiations.',
          gloss: [['retreat', '保養地', 3, 'a quiet place where people go to rest or think'], ['face to face', '直接会って', 2, 'meeting in person'], ['draft', '草案', 3, 'an early version of a document that will be changed'], ['back and forth', '行ったり来たり', 2, 'from one place to another and back again'], ['emotional', '感情が高ぶった', 2, 'showing strong feelings'], ['treaty', '条約', 3, 'a formal written agreement between countries']],
          qs: [
            { q: 'What did Carter do when the two leaders stopped meeting?', a: 'He carried one draft between their cabins and asked for changes.', bad: ['He sent everyone home.', 'He wrote two separate agreements.', 'He asked another country to decide.'], star: 3 },
            { q: 'What helped bring Begin back to the table on the last day?', a: 'Personal photos for his grandchildren', bad: ['A large payment', 'A threat from the army', 'A speech on television'], star: 3 },
            { q: 'What was the long-term result?', a: 'A peace treaty between Egypt and Israel that has lasted', bad: ['A new war in 1979', 'Nothing changed', 'Camp David was closed'], star: 2 }
          ] },
        { id: 'ng5', title: 'ほしかったのは港だけ', titleT: 'They only wanted a port', icon: '🗺️', kind: 'read', hook: 'The US asked to buy one city and was offered half a continent.',
          text: 'In 1803, the United States had a problem. American farmers sent their crops down the Mississippi River to the port of New Orleans, which was controlled by France. President Thomas Jefferson sent negotiators to Paris with a simple goal: buy New Orleans, and maybe a little land nearby. They were authorized to pay up to about 10 million dollars. But France, under Napoleon, had its own problems. It needed money for a coming war with Britain, and its army had suffered terrible losses in Haiti. To the Americans’ surprise, the French offered to sell the entire Louisiana territory, about 2.1 million square kilometers. The negotiators did not have permission for such a deal, and there was no quick way to ask Washington. They decided to say yes anyway and agreed on about 15 million dollars. The Louisiana Purchase roughly doubled the size of the country, at a cost of only a few cents per acre.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 1803 Louisiana Purchase.',
          gloss: [['crops', '作物', 2, 'plants grown by farmers for food'], ['port', '港', 2, 'a town where ships load and unload'], ['authorized', '権限を与えられた', 3, 'officially allowed to do something'], ['suffered', '（損害を）受けた', 3, 'experienced something bad'], ['territory', '領土', 3, 'land that belongs to a country'], ['permission', '許可', 3, 'being allowed to do something']],
          qs: [
            { q: 'What did the US originally want to buy?', a: 'The port city of New Orleans', bad: ['All of France', 'The island of Haiti', 'Land in Britain'], star: 3 },
            { q: 'Why was France willing to sell so much land?', a: 'It needed money for a war and had suffered losses in Haiti.', bad: ['It did not like farming.', 'The US threatened to attack Paris.', 'The land had no rivers.'], star: 3 },
            { q: 'What difficult choice did the negotiators make?', a: 'They agreed to a much bigger deal without permission.', bad: ['They refused the offer.', 'They waited a year for an answer.', 'They paid with land instead of money.'], star: 3 }
          ] },
        { id: 'ng6', title: '「愚かな買い物」アラスカ', titleT: 'Seward’s folly', icon: '🧊', kind: 'read', hook: 'Americans mocked the purchase of Alaska as a waste of money. Then gold was found.',
          text: 'In 1867, US Secretary of State William Seward agreed to buy Alaska from Russia for 7.2 million dollars, about two cents per acre. Russia was willing to sell because Alaska was far from its capital, hard to defend, and it feared losing the land to Britain in a future war without getting anything in return. In the United States, many people thought the deal was ridiculous. Newspapers called Alaska a frozen wasteland, and critics mocked it as “Seward’s folly” and “Seward’s icebox.” Seward argued that the land’s value would show itself over time. He was right. In the 1890s, gold was discovered in the Klondike region nearby, and thousands of people rushed north. Later came fish, timber and, in the twentieth century, huge amounts of oil. Today Alaska is valued for its natural resources and its position. The story is a reminder that a deal can look terrible in the short term and brilliant in the long run.',
          src: 'Original text written for Towana University (AI-assisted), based on the history of the 1867 Alaska Purchase.',
          gloss: [['defend', '守る', 3, 'to protect from attack'], ['ridiculous', 'ばかげた', 2, 'very silly or unreasonable'], ['wasteland', '不毛の地', 3, 'empty land where little can grow'], ['mocked', 'あざ笑った', 3, 'laughed at in an unkind way'], ['timber', '木材', 2, 'wood used for building'], ['natural resources', '天然資源', 3, 'useful things from nature, such as oil, fish and wood']],
          qs: [
            { q: 'Why was Russia willing to sell Alaska?', a: 'It was far away, hard to defend, and might be lost in a war.', bad: ['It had no animals or plants.', 'Russia needed it for farming.', 'The US threatened Russia.'], star: 3 },
            { q: 'Why did critics call it “Seward’s folly”?', a: 'They thought buying frozen land was a waste of money.', bad: ['Seward lost the money on the way.', 'The price was far too low.', 'Alaska was already American.'], star: 3 },
            { q: 'What is the lesson of the story?', a: 'A deal can look bad at first and turn out brilliant later.', bad: ['Never buy cold land.', 'Newspapers are always right.', 'Gold is the only valuable resource.'], star: 2 }
          ] },
        { id: 'colloc', title: 'いっしょに使う語', titleT: 'Word partners', icon: '🧷', kind: 'vocab', hook: 'Make a decision, not do a decision: the word pairs that make business English sound natural.',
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
          ] },
        { id: 'ng7', title: 'ライバルからの1億5000万ドル', titleT: 'When a rival came to the rescue', icon: '🍏', kind: 'read', hook: 'In 1997, Apple was close to dying, and help came from its biggest rival, Microsoft.',
          text: 'In 1997, Apple was in serious trouble. Its sales were falling, it had lost money for several years, and some experts predicted it would not survive. Steve Jobs had just returned to the company he co-founded. At a big Apple conference that August, he made a surprising announcement: Microsoft, Apple’s long-time rival, would invest 150 million dollars in Apple and promise to keep making Microsoft Office for the Mac for five years. Bill Gates appeared on a giant screen behind Jobs, and some fans in the audience booed. Why would Microsoft help a competitor? Microsoft gained too: Office sold well on Macs, and the two companies settled a long legal dispute over software patents. Some observers also thought a living Apple helped Microsoft argue it was not a monopoly. Jobs told the crowd that people had to let go of the idea that for Apple to win, Microsoft had to lose. Within a decade, Apple had become one of the most valuable companies in the world.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported events of August 1997.',
          gloss: [['predicted', '予想した', 3, 'said that something would happen in the future'], ['co-founded', '共同で創業した', 3, 'started a company together with others'], ['rival', 'ライバル', 3, 'a person or company that competes with you'], ['booed', 'ブーイングした', 2, 'shouted to show they did not like something'], ['dispute', '争い', 3, 'a serious disagreement'], ['patents', '特許', 3, 'legal rights that stop others from copying an invention']],
          qs: [
            { q: 'What did Microsoft agree to do in 1997?', a: 'Invest in Apple and keep making Office for the Mac', bad: ['Buy Apple completely', 'Stop selling Windows', 'Hire Steve Jobs'], star: 3 },
            { q: 'What did Microsoft get from the deal?', a: 'Office sales on Macs and an end to a legal dispute', bad: ['Free iPhones', 'Control of Apple’s design', 'Nothing at all'], star: 3 },
            { q: 'What idea did Jobs ask people to let go of?', a: 'That Apple could only win if Microsoft lost', bad: ['That computers were useful', 'That Apple should make phones', 'That fans should buy Office'], star: 2 }
          ] },
        { id: 'ng8', title: 'ヴァン・ヘイレンの茶色い M&M’s', titleT: 'Van Halen and the brown M&M’s', icon: '🍬', kind: 'read', hook: 'A rock band demanded a bowl of M&M’s with all the brown ones removed. It was a clever test.',
          text: 'In the 1980s, the rock band Van Halen became famous for a strange rule in its concert contracts. Hidden in the middle of a long technical document was a line saying there must be M&M’s backstage, but absolutely no brown ones. People thought it showed how spoiled rock stars were. Years later, singer David Lee Roth explained the real reason. Van Halen traveled with one of the biggest stage shows of its time, with heavy equipment that needed strong floors and correct electrical power. If a local promoter did not read the contract carefully, the stage could collapse or someone could get hurt. The candy rule was a quick test. If Roth walked backstage and saw brown M&M’s in the bowl, he knew the promoter had not read every line, and the crew checked everything again. The lesson for any contract: small details can reveal whether the other side is paying attention.',
          src: 'Original text written for Towana University (AI-assisted), based on David Lee Roth’s widely reported explanation of the Van Halen contract rider.',
          gloss: [['backstage', '舞台裏', 2, 'the area behind a stage'], ['spoiled', 'わがままな', 2, 'used to getting everything you want'], ['equipment', '機材', 3, 'the tools and machines needed for a job'], ['promoter', '主催者', 3, 'a person who organizes and sells tickets for events'], ['crew', 'スタッフ', 2, 'a group of people who work together'], ['reveal', '明らかにする', 3, 'to show something that was hidden']],
          qs: [
            { q: 'What was the real purpose of the “no brown M&M’s” rule?', a: 'To check whether the promoter had read the contract carefully', bad: ['The band hated the color brown.', 'Brown candy was dangerous.', 'It was a joke for fans.'], star: 3 },
            { q: 'Why did careful reading matter so much?', a: 'The heavy stage needed strong floors and correct power, or people could get hurt.', bad: ['The band wanted cheaper tickets.', 'The concerts were very short.', 'The promoters were famous.'], star: 3 },
            { q: 'What did the crew do if they found brown M&M’s?', a: 'They checked everything again.', bad: ['They canceled the concert.', 'They ate all the candy.', 'They called the police.'], star: 2 }
          ] },
        { id: 'ng9', title: '「はい」の意味', titleT: 'When “yes” does not mean yes', icon: '🌏', kind: 'read', hook: 'In some meetings, “yes” means “I agree.” In others, it only means “I hear you.”',
          text: 'Negotiators who work across cultures learn that the same words can mean different things. In many American and Northern European business settings, people tend to speak directly. If they disagree, they say so, and a “yes” usually means agreement. In many East Asian settings, communication is often more indirect, and preserving harmony in the room matters. A Korean or Japanese partner might say “yes” to show they are listening, or answer “that may be difficult” when they mean no. Neither style is better. Problems happen when each side reads the other through its own habits. A direct negotiator may hear indirect politeness as agreement and be shocked later. An indirect negotiator may hear blunt criticism as rude or even hostile. Good international negotiators check meaning carefully. They ask open questions, summarize what they think was agreed, and follow up in writing, so that a polite “yes” does not turn into an expensive misunderstanding.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas in cross-cultural business communication (e.g. Erin Meyer’s work).',
          gloss: [['directly', '率直に', 3, 'in a clear way, without hiding your meaning'], ['indirect', '遠回しの', 3, 'not saying something in a clear, open way'], ['preserving', '保つこと', 3, 'keeping something safe or unchanged'], ['harmony', '調和', 3, 'a peaceful situation where people agree'], ['blunt', 'ぶっきらぼうな', 3, 'saying what you think without trying to be polite'], ['hostile', '敵対的な', 3, 'unfriendly and ready to fight']],
          qs: [
            { q: 'What might “that may be difficult” mean in an indirect style?', a: 'No', bad: ['Yes, definitely', 'Please send the contract now', 'I need more money'], star: 3 },
            { q: 'According to the text, which style is better?', a: 'Neither style is better.', bad: ['The direct style is always better.', 'The indirect style is always better.', 'Only written English is clear.'], star: 2 },
            { q: 'How do good international negotiators avoid misunderstandings?', a: 'They ask open questions, summarize, and follow up in writing.', bad: ['They only speak their own language.', 'They agree to everything quickly.', 'They avoid meetings.'], star: 3 }
          ] },
        { id: 'ng10', title: '締め切りの力', titleT: 'Why deals happen at the last minute', icon: '⏰', kind: 'read', hook: 'So many deals are signed in the final hour. Is that a coincidence?',
          text: 'Labor talks, trade agreements and even family arguments share a pattern: very little happens for a long time, and then everything is decided right before the deadline. Researchers who study negotiation see this “deadline effect” again and again. One reason is that people avoid giving up anything until they must, hoping the other side will move first. Another is that as time runs out, the cost of no deal suddenly feels real. Interestingly, studies suggest many negotiators hide their deadlines, believing it makes them look weak. But the other side usually has a deadline too, because time pressure rarely affects only one party. Some researchers found that revealing a deadline can even help, because it makes the other side speed up their concessions. Practical advice: set your own deadlines realistically, find out about the other side’s, and do not panic in the final hour. Last-minute pressure can push people into agreements they later regret.',
          src: 'Original text written for Towana University (AI-assisted), based on research on deadlines in negotiation (e.g. Moore, 2004).',
          gloss: [['labor talks', '労使交渉', 3, 'negotiations between workers and employers'], ['deadline', '締め切り', 3, 'the time by which something must be done'], ['party', '当事者', 3, 'one side in an agreement or argument'], ['concessions', '譲歩', 3, 'things you give up to reach an agreement'], ['realistically', '現実的に', 3, 'in a way that fits what is possible'], ['regret', '後悔する', 3, 'to feel sorry about something you did']],
          qs: [
            { q: 'What is the “deadline effect”?', a: 'Most decisions are made right before the deadline.', bad: ['Deals always fail at the deadline.', 'Deadlines make people work slowly.', 'Contracts end on a fixed day.'], star: 3 },
            { q: 'Why might revealing your deadline help?', a: 'It can make the other side give things up faster.', bad: ['It makes you look strong.', 'It cancels the other side’s deadline.', 'It means you can ask for more money.'], star: 3 },
            { q: 'What warning does the text give about the final hour?', a: 'Pressure can push people into deals they regret.', bad: ['You should always leave early.', 'The final hour is always the best time.', 'Deadlines are illegal in contracts.'], star: 2 }
          ] },
        { id: 'ng11', title: 'ディズニーとピクサー', titleT: 'Disney, Pixar and a broken partnership', icon: '🎬', kind: 'read', hook: 'Pixar walked away from Disney. Two years later, Disney paid 7.4 billion dollars to get it back.',
          text: 'Disney released Pixar’s Toy Story in 1995, the first fully computer-animated feature film. Under their deal, Disney paid for and distributed Pixar’s movies and took a large share of the profits. As Pixar’s hits grew, from Monsters, Inc. to Finding Nemo, Pixar wanted better terms. Talks between Steve Jobs, then Pixar’s chief executive, and Disney’s boss Michael Eisner went badly, and in 2004 Pixar announced it would look for a new partner. Meanwhile, Disney’s own animated films were struggling. When Bob Iger became Disney’s new chief executive in 2005, he made fixing the relationship a top priority. Instead of fighting over a new distribution deal, he proposed something bigger: Disney would buy Pixar. In 2006, Disney agreed to pay about 7.4 billion dollars in stock, and Pixar’s leaders were put in charge of Disney’s animation studio too. A broken partnership turned into one of the most successful deals in entertainment history.',
          src: 'Original text written for Towana University (AI-assisted), based on widely reported history of Disney and Pixar (1995–2006).',
          gloss: [['released', '公開した', 3, 'made available to the public'], ['distributed', '配給した', 3, 'supplied films or products to cinemas or shops'], ['terms', '条件', 3, 'the conditions of an agreement'], ['chief executive', '最高経営責任者', 3, 'the person with the highest position in a company'], ['priority', '優先事項', 3, 'something more important than other things'], ['in charge of', '〜を任されて', 3, 'responsible for controlling or managing']],
          qs: [
            { q: 'Why did Pixar want a new deal?', a: 'Its movies were big hits, and it wanted better terms.', bad: ['Disney stopped making movies.', 'Pixar wanted to make live-action films.', 'Steve Jobs wanted to retire.'], star: 3 },
            { q: 'What did Bob Iger propose instead of a new distribution deal?', a: 'That Disney buy Pixar', bad: ['That Pixar buy Disney', 'That they stop working together', 'That Disney make its own Toy Story'], star: 3 },
            { q: 'What happened to Pixar’s leaders after the deal?', a: 'They also took charge of Disney’s animation studio.', bad: ['They left the film business.', 'They were fired.', 'They moved to another country.'], star: 2 }
          ] },
        { id: 'ng12', title: '給料の交渉', titleT: 'Asking for a better offer', icon: '💼', kind: 'read', hook: 'Many people accept their first job offer without asking. What could one polite question be worth?',
          text: 'When a company makes a job offer, many people, especially at the start of their careers, accept it immediately. They worry that asking for more will seem rude or that the offer could be taken away. In fact, many employers expect some negotiation and leave room for it. Advice from negotiation teachers is fairly consistent. First, thank them and show real enthusiasm for the role. Then do your research: know the typical pay range for the job, the city and your experience. Ask about the whole package, not only salary: start date, remote work, training budgets and vacation can also be negotiable. When you name a number, give a reason based on market data or the value you bring, not on your personal expenses. And remember that a small difference at the start can grow over a whole career, because future raises are often a percentage of your current pay. A polite question rarely costs you the job.',
          src: 'Original text written for Towana University (AI-assisted), based on common advice from negotiation research and teaching.',
          gloss: [['immediately', 'すぐに', 2, 'at once, without waiting'], ['consistent', '一貫した', 3, 'staying the same over time or across sources'], ['enthusiasm', '熱意', 3, 'strong interest and excitement'], ['package', '待遇一式', 3, 'all the things offered together, like pay and benefits'], ['negotiable', '交渉できる', 3, 'able to be changed through discussion'], ['raises', '昇給', 3, 'increases in pay']],
          qs: [
            { q: 'Why do many people accept their first offer right away?', a: 'They fear asking will seem rude or lose them the offer.', bad: ['The first offer is always the highest.', 'Companies do not allow questions.', 'They want to start the next day.'], star: 3 },
            { q: 'What should your number be based on?', a: 'Market data or the value you bring', bad: ['Your rent and personal costs', 'Your friend’s salary', 'A random high number'], star: 3 },
            { q: 'Why does a small difference at the start matter?', a: 'Future raises are often a percentage of current pay.', bad: ['Taxes are lower for new workers.', 'You can never change jobs later.', 'Companies pay a bonus only once.'], star: 3 }
          ] }
      ] },
      { id: 'b2n', code: 'ENG 303H', title: '経済報道の講読', titleT: 'Reading Economic Journalism', descT: 'Read real-style economic news: rates, prices, jobs and markets.', credits: 3, cat: 'req', goals: [['Understand central bank and interest-rate news', ['rd1', 'rd11'], ['c']], ['Understand company news: earnings, buybacks, mergers and IPOs', ['rd2', 'rd8', 'rd9', 'rd10'], ['c']], ['Understand reports on jobs, shopping, housing and confidence', ['rd4', 'rd6', 'rd7', 'rd13'], ['c']], ['Explain how currencies, oil and trade affect companies and people', ['rd3', 'rd5', 'rd12'], ['c']], ['Follow a daily market report', ['rd14'], ['c']], ['Know the key words', ['rd1', 'rd2', 'rd3', 'rd4', 'rd5', 'rd6', 'rd7', 'rd8', 'rd9', 'rd10', 'rd11', 'rd12', 'rd13', 'rd14'], ['w']]], hard: true, units: [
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
          ] },
        { id: 'rd4', title: '雇用統計が予想を上回る', titleT: 'Hiring beats expectations', icon: '👷', kind: 'read', hook: 'Good news about jobs made stocks fall. How can that be?',
          text: 'Employers added 260,000 jobs last month, far more than the 180,000 that economists had predicted, according to a government report released on Friday. The unemployment rate stayed at 3.9%. Hiring was strongest in health care, restaurants and construction. Average hourly pay rose 4.3% from a year earlier. The numbers suggest the economy is still growing at a healthy pace. Strangely, stocks fell after the report. Investors worried that a hot job market could keep inflation high and make the central bank wait longer before cutting interest rates. Bond yields, which tend to rise when rate cuts look less likely, climbed to their highest level in a month.',
          gloss: [['employers', '雇い主', 3, 'people or companies that pay others to work for them'], ['predicted', '予測した', 3, 'said what would happen in the future'], ['unemployment rate', '失業率', 3, 'the share of people who want a job but do not have one'], ['construction', '建設', 3, 'the work of building houses, roads and so on'], ['hourly', '1時間あたりの', 3, 'for each hour'], ['yields', '利回り', 3, 'the income an investment pays, shown as a percentage']],
          qs: [
            { q: 'How did the report compare with forecasts?', a: 'Many more people were hired than economists thought.', bad: ['Fewer people found work than expected.', 'The report matched forecasts exactly.', 'Unemployment rose sharply.'], star: 3 },
            { q: 'Why did stocks go down after good news?', a: 'Investors feared interest rates would stay high for longer.', bad: ['Companies stopped hiring.', 'Pay fell for most workers.', 'The report was delayed.'], star: 3 },
            { q: 'In which areas did hiring grow the most?', a: 'Health care, restaurants and building', bad: ['Banks and insurance', 'Factories and farms', 'Schools and government'], star: 2 }
          ] },
        { id: 'rd5', title: '原油価格が急騰', titleT: 'Oil prices jump', icon: '🛢️', kind: 'read', hook: 'A decision in one meeting can change what you pay for gas and plane tickets.',
          text: 'Oil prices rose more than 5% on Monday after a group of major oil-producing countries agreed to cut output by one million barrels a day starting next month. Brent crude, the global benchmark, traded above $90 a barrel for the first time this year. Shares of energy companies gained, while airlines, which spend heavily on fuel, fell. Higher oil prices can spread through the economy: transport becomes more expensive, and companies often pass on those costs to customers. Some analysts said the cut could add a few tenths of a percentage point to inflation. Others noted that weaker demand from slowing economies might limit how high prices can go.',
          gloss: [['output', '生産量', 3, 'the amount of something that is produced'], ['barrels', 'バレル（たる）', 2, 'a unit for measuring oil, about 159 liters'], ['benchmark', '指標', 3, 'a standard used to compare other things'], ['fuel', '燃料', 3, 'something burned to make energy, like gas or oil'], ['pass on', '転嫁する', 3, 'make someone else pay a cost'], ['limit', '抑える', 3, 'stop something from becoming larger']],
          qs: [
            { q: 'What caused the price jump?', a: 'Producers agreed to pump less oil.', bad: ['A new oil field was found.', 'Airlines bought more fuel.', 'Demand fell around the world.'], star: 3 },
            { q: 'Why did airline shares fall?', a: 'They pay a lot for fuel.', bad: ['They own oil companies.', 'Fewer people want to fly at night.', 'Their prices are set by the government.'], star: 3 },
            { q: 'What might stop prices from rising much further?', a: 'Slower economies may want less oil.', bad: ['Airlines will stop flying.', 'Inflation will fall to zero.', 'Producers will cut more.'], star: 2 }
          ] },
        { id: 'rd6', title: '住宅市場が冷える', titleT: 'The housing market cools', icon: '🏠', kind: 'read', hook: 'Prices are still high, but fewer people are buying. What is going on?',
          text: 'Sales of existing homes dropped for the third month in a row, falling 4% in October, as higher mortgage rates kept many buyers on the sidelines. The average 30-year mortgage rate is now about 7%, more than double its level three years ago. That means the monthly payment on the same house is hundreds of dollars higher. Yet prices have barely fallen. Many current owners locked in low rates years ago and do not want to sell and borrow again at today’s rates, so few homes come onto the market. With low supply and weak demand, the market is stuck. Real estate agents say first-time buyers are hit hardest.',
          gloss: [['existing', '既存の', 3, 'already there; not new'], ['mortgage', '住宅ローン', 3, 'a loan used to buy a house'], ['on the sidelines', '様子見で', 2, 'not taking part, waiting'], ['barely', 'ほとんど〜ない', 3, 'almost not'], ['locked in', '固定した', 3, 'fixed something so it cannot change'], ['supply', '供給', 3, 'the amount of something available to buy']],
          qs: [
            { q: 'Why are fewer homes being sold?', a: 'Borrowing to buy a house now costs much more.', bad: ['House prices have crashed.', 'Banks stopped making loans.', 'Nobody wants to live in cities.'], star: 3 },
            { q: 'Why have prices stayed high?', a: 'Owners with cheap old loans do not want to move.', bad: ['Builders are making too many homes.', 'Rates are falling quickly.', 'Buyers are paying in cash.'], star: 3 },
            { q: 'Who suffers most in this market?', a: 'People buying their first home', bad: ['Owners with low rates', 'Real estate agents', 'Banks'], star: 2 }
          ] },
        { id: 'rd7', title: '小売売上が減少', titleT: 'Shoppers pull back', icon: '🛒', kind: 'read', hook: 'Shoppers spent less, but the stock of one discount store went up. Why?',
          text: 'Retail sales fell 0.6% last month, the biggest drop since early last year, as consumers spent less on furniture, electronics and eating out. Economists had expected a small gain. The weakness suggests that high prices and rising credit card balances are starting to weigh on household budgets. Spending at grocery stores and discount chains held up better, a sign that shoppers are trading down to cheaper options rather than stopping spending altogether. Because consumer spending makes up roughly two-thirds of the U.S. economy, the report raised fresh concerns about growth. Shares of discount retailers rose, while department store stocks declined.',
          gloss: [['retail', '小売', 3, 'selling goods to the public in stores or online'], ['consumers', '消費者', 3, 'people who buy goods and services'], ['balances', '残高', 3, 'the amount of money owed or kept in an account'], ['weigh on', '重荷になる', 3, 'cause problems or worry for'], ['trading down', 'より安い物に切り替えること', 2, 'buying cheaper things than before'], ['concerns', '懸念', 3, 'worries']],
          qs: [
            { q: 'What does the report suggest about households?', a: 'Their budgets are under pressure.', bad: ['They have more money than ever.', 'They stopped buying food.', 'They pay no credit card bills.'], star: 3 },
            { q: 'Why did discount store shares rise?', a: 'Shoppers are switching to cheaper stores.', bad: ['They opened department stores.', 'They raised prices.', 'Retail sales grew strongly.'], star: 3 },
            { q: 'Why is consumer spending important for growth?', a: 'It is about two-thirds of the economy.', bad: ['It is paid by the government.', 'It is only one percent of the economy.', 'It never changes.'], star: 3 }
          ] },
        { id: 'rd8', title: '自社株買いと配当', titleT: 'Buybacks and dividends', icon: '💵', kind: 'read', hook: 'A company gave money back to shareholders. Some investors were happy, others were not.',
          text: 'A large technology company announced a $50 billion share buyback on Thursday and raised its quarterly dividend by 10%. In a buyback, a company uses its cash to purchase its own shares, which reduces the number of shares in the market. Each remaining share then represents a slightly bigger slice of the company, which can lift earnings per share. A dividend, by contrast, pays cash directly to shareholders. The stock rose 3% in after-hours trading. Not all investors cheered. Some argued that the money would be better spent on research or on new products, especially as competitors invest heavily in artificial intelligence.',
          gloss: [['buyback', '自社株買い', 3, 'when a company buys its own shares'], ['dividend', '配当', 3, 'money a company pays regularly to its shareholders'], ['represents', '表す', 3, 'stands for or is equal to'], ['slice', '一切れ・分け前', 2, 'a part of something'], ['by contrast', '対照的に', 3, 'used to show a difference'], ['competitors', '競合他社', 3, 'companies that try to win the same customers']],
          qs: [
            { q: 'How can a buyback help earnings per share?', a: 'Profit is divided among fewer shares.', bad: ['The company sells more shares.', 'Taxes go down.', 'Customers pay more.'], star: 3 },
            { q: 'What is the difference between a buyback and a dividend?', a: 'A dividend pays cash to owners directly.', bad: ['A dividend reduces the number of shares.', 'A buyback pays cash to customers.', 'There is no difference.'], star: 3 },
            { q: 'Why did some investors complain?', a: 'They wanted the money used for growth, such as research.', bad: ['The dividend was cut.', 'The stock fell 30%.', 'The company had no cash.'], star: 2 }
          ] },
        { id: 'rd9', title: '大型合併', titleT: 'A big merger', icon: '🤝', kind: 'read', hook: 'Two rivals agree to become one company. Who has to say yes first?',
          text: 'Two of the country’s largest grocery chains agreed to merge in a deal worth about $25 billion, the companies said on Monday. Shareholders of the smaller chain will receive $34 a share, a 30% premium over Friday’s closing price. The companies say the combined business will save $1 billion a year by sharing warehouses and buying in larger amounts, and they promise lower prices for customers. However, the deal must still be approved by competition regulators, who may worry that one company would control too much of the market in some cities. To win approval, the companies said they are ready to sell several hundred stores to a rival.',
          gloss: [['merge', '合併する', 3, 'combine two companies into one'], ['premium', '上乗せ分・プレミアム', 3, 'an amount paid above the normal price'], ['combined', '合わさった', 3, 'joined together'], ['warehouses', '倉庫', 2, 'large buildings for storing goods'], ['approved', '承認された', 3, 'officially accepted'], ['regulators', '規制当局', 3, 'officials who make sure companies follow the rules']],
          qs: [
            { q: 'Why did the smaller chain’s shareholders get a premium?', a: 'The buyer pays more than the recent market price to win the deal.', bad: ['The shares had fallen to zero.', 'Regulators demanded it.', 'Customers paid it.'], star: 3 },
            { q: 'What concern might the officials have?', a: 'One company could dominate local markets.', bad: ['The stores are too small.', 'Prices will fall too much.', 'The warehouses are old.'], star: 3 },
            { q: 'What will the companies offer to get the deal accepted?', a: 'Selling some stores to a competitor', bad: ['Raising their prices', 'Closing all warehouses', 'Paying a bigger dividend'], star: 3 }
          ] },
        { id: 'rd10', title: '新規上場', titleT: 'A hot IPO', icon: '🚀', kind: 'read', hook: 'A stock rose 40% on its first day. Was that good news for the company?',
          text: 'Shares of a popular food delivery app soared 40% in their stock market debut on Wednesday, giving the company a value of about $12 billion. The company had sold its shares to investors at $28 each in its initial public offering, or IPO, raising $1.5 billion. By the end of the day, they were trading at $39. A big first-day jump makes headlines, but some experts say it means the company “left money on the table”: if investors were willing to pay $39, the company could have sold its shares for more. The app is growing quickly but is not yet profitable, and analysts warned that its shares could be volatile in the months ahead.',
          gloss: [['soared', '急上昇した', 3, 'rose very quickly to a high level'], ['debut', '初登場', 3, 'the first time something appears in public'], ['initial', '最初の', 3, 'happening at the beginning'], ['offering', '売り出し', 2, 'shares or bonds that are offered for sale'], ['profitable', '黒字の', 3, 'making more money than it spends'], ['volatile', '変動の激しい', 3, 'likely to change suddenly and by large amounts']],
          qs: [
            { q: 'How much money did the company raise from the IPO?', a: '$1.5 billion', bad: ['$12 billion', '$39 billion', '$28 billion'], star: 3 },
            { q: 'What does “left money on the table” mean here?', a: 'It could have sold its shares at a higher price.', bad: ['It lost cash in a restaurant.', 'It paid too much tax.', 'It forgot to sell some shares.'], star: 3 },
            { q: 'Why did analysts warn about the shares?', a: 'The company is not making a profit yet, so prices may swing.', bad: ['The app is shrinking.', 'The IPO was cancelled.', 'The shares fell on day one.'], star: 3 }
          ] },
        { id: 'rd11', title: '逆イールド', titleT: 'An inverted yield curve', icon: '〽️', kind: 'read', hook: 'When short loans pay more than long ones, many economists start to worry. Why?',
          text: 'The yield on the two-year Treasury note rose above the yield on the ten-year note this week, an event known as an inverted yield curve. Normally, investors demand a higher return for lending money for a longer time, so long-term yields are higher. When the curve inverts, it suggests that investors expect interest rates to fall in the future, often because they think the economy will slow. An inverted curve has come before most U.S. recessions in the past fifty years, which is why it gets so much attention. However, it is not a perfect signal. The timing between inversion and recession has varied widely, and some inversions were followed by years of growth.',
          gloss: [['Treasury note', '米国債（中期）', 2, 'a loan to the U.S. government that pays interest'], ['inverted', '逆転した', 3, 'turned the other way around'], ['demand', '求める', 3, 'ask for something firmly'], ['recessions', '景気後退', 3, 'periods when the economy shrinks and jobs are lost'], ['signal', '合図・兆し', 3, 'a sign that something may happen'], ['varied', 'ばらついた', 3, 'changed; was different each time']],
          qs: [
            { q: 'Why are long-term yields usually higher?', a: 'Lenders want more reward for tying up money longer.', bad: ['Long loans are always safer.', 'The government sets them higher by law.', 'Short loans have no risk.'], star: 3 },
            { q: 'What does an inversion often suggest?', a: 'Investors expect rates to drop because growth may slow.', bad: ['The economy will grow faster.', 'Inflation will rise sharply.', 'Banks will stop lending.'], star: 3 },
            { q: 'Why is it not a perfect warning?', a: 'The time until a downturn has been very different each time.', bad: ['It has never come before a recession.', 'It only happens in Europe.', 'Nobody measures it.'], star: 3 }
          ] },
        { id: 'rd12', title: '関税と輸出', titleT: 'Tariffs and trade', icon: '🚢', kind: 'read', hook: 'A tax on imports is meant to protect local factories. Who ends up paying it?',
          text: 'The government announced a 25% tariff on imported steel and aluminum, saying it wants to protect domestic producers and jobs. A tariff is a tax paid by the company that brings goods into the country. Local steelmakers welcomed the move, and their shares rose. Car makers and appliance companies, which buy large amounts of metal, warned that their costs would rise and that some of the increase would reach consumers through higher prices. Trading partners said they were considering tariffs of their own on farm products in response. Economists noted that in past trade disputes, both sides often lost some exports, and the overall effect on jobs was small or negative.',
          gloss: [['tariff', '関税', 3, 'a tax on goods that come from another country'], ['aluminum', 'アルミニウム', 2, 'a light silver-colored metal'], ['domestic', '国内の', 3, 'inside your own country'], ['appliance', '家電', 2, 'a machine used at home, like a washing machine'], ['in response', 'それに応じて', 3, 'as a reaction to something'], ['disputes', '紛争・対立', 3, 'serious disagreements']],
          qs: [
            { q: 'Who pays the tariff directly?', a: 'The company that imports the goods', bad: ['The foreign government', 'The local steelmaker', 'The central bank'], star: 3 },
            { q: 'Why are car makers unhappy?', a: 'They use a lot of metal, so their costs go up.', bad: ['They sell steel abroad.', 'They do not use metal.', 'Their exports will become cheaper.'], star: 3 },
            { q: 'What happened in past trade disputes, according to economists?', a: 'Both sides tended to lose some exports.', bad: ['Everyone gained many jobs.', 'Prices fell everywhere.', 'Only one side was affected.'], star: 3 }
          ] },
        { id: 'rd13', title: '消費者の気持ち', titleT: 'How consumers feel', icon: '🌡️', kind: 'read', hook: 'Can a survey about feelings move the stock market? Sometimes it can.',
          text: 'Consumer confidence fell to a six-month low in November, according to a monthly survey that asks households about their finances and the economy. People said they were less optimistic about finding jobs and more worried about prices. The survey also asks what inflation people expect over the next year. That number rose to 4.5%, up from 3.9%. Central banks watch inflation expectations closely, because if people believe prices will keep rising, they may ask for bigger pay raises and accept higher prices, which can make inflation harder to bring down. Still, economists caution that people’s mood does not always match what they actually do; confidence surveys and spending sometimes move in different directions.',
          gloss: [['confidence', '信頼感・自信', 3, 'a feeling that things will go well'], ['survey', '調査', 3, 'a set of questions asked to many people'], ['finances', '家計・財政', 3, 'the money a person or organization has'], ['optimistic', '楽観的な', 3, 'expecting good things to happen'], ['expectations', '予想・期待', 3, 'beliefs about what will happen'], ['caution', '注意をうながす', 2, 'warn someone to be careful']],
          qs: [
            { q: 'What did people say in the survey?', a: 'They felt worse about jobs and prices.', bad: ['They expected prices to fall.', 'They felt richer than ever.', 'They stopped answering questions.'], star: 3 },
            { q: 'Why do central banks care about expected inflation?', a: 'Beliefs about rising prices can make inflation last longer.', bad: ['It decides the survey’s date.', 'It sets the price of oil.', 'It has no effect at all.'], star: 3 },
            { q: 'What warning do economists give about this kind of survey?', a: 'How people feel and how they spend can differ.', bad: ['The survey is always wrong.', 'Only rich people answer it.', 'It is published once every ten years.'], star: 3 }
          ] },
        { id: 'rd14', title: '今日の市場まとめ', titleT: 'A day on the market', icon: '📰', kind: 'read', hook: 'One paragraph can tell you everything that happened in the market today. Here is how to read it.',
          text: 'U.S. stocks ended mixed on Tuesday. The S&P 500 slipped 0.2%, the Dow Jones Industrial Average gained 0.1%, and the tech-heavy Nasdaq fell 0.5% as chip stocks gave back some of last week’s gains. Utilities and consumer staples, sectors seen as defensive, outperformed. Investors were cautious ahead of Wednesday’s inflation data. The ten-year Treasury yield edged up to 4.4%, and the dollar strengthened against the yen. Gold was little changed. In company news, a large bank rose 4% after beating profit estimates, while a sportswear maker tumbled 9% after cutting its forecast. Trading volume was lighter than average, a sign that many investors were waiting on the sidelines.',
          gloss: [['mixed', 'まちまちの', 3, 'some up and some down'], ['sectors', '業種・セクター', 3, 'parts of the economy, like energy or banking'], ['defensive', 'ディフェンシブな（景気に左右されにくい）', 3, 'not affected much when the economy is weak'], ['outperformed', '上回った', 3, 'did better than others'], ['edged up', 'わずかに上がった', 3, 'rose slowly by a small amount'], ['volume', '出来高', 3, 'the number of shares bought and sold']],
          qs: [
            { q: 'Which index fell the most?', a: 'The Nasdaq', bad: ['The Dow Jones', 'The S&P 500', 'None of them fell'], star: 3 },
            { q: 'Why were investors careful?', a: 'Important price data was coming the next day.', bad: ['The market was closed.', 'Gold prices jumped.', 'A bank failed.'], star: 3 },
            { q: 'What does lighter trading volume suggest here?', a: 'Many people were waiting before buying or selling.', bad: ['Everyone sold their shares.', 'Prices were very high.', 'Banks stopped trading.'], star: 2 }
          ] }
      ] },
      { id: 'nd210', code: 'ENG 304', title: 'Numbers & Data in English：数字とグラフを英語で読む', titleT: 'Numbers & Data in English', credits: 3, cat: 'maj', goals: [['Say and read big numbers (thousand, million, billion)', ['nd1']], ['Describe rises and falls with the right words', ['nd2', 'nd3']], ['Read charts and percentages without being misled', ['nd4', 'nd5', 'nd8', 'nd11'], ['c']], ['Choose the right statistic: median, per person, real numbers', ['nd6', 'nd10', 'nd13'], ['c']], ['Judge claims from data: correlation, growth and polls', ['nd7', 'nd9', 'nd12'], ['c']], ['Present numbers clearly in English', ['nd14'], ['c']]], units: [
        { id: 'nd1', title: '大きい数', titleT: 'Big numbers', icon: '🔢', kind: 'vocab',
          words: [
            ['thousand', '千', 3, '1️⃣', '1,000; English groups numbers in threes'], ['ten thousand', '1万', 3, '🔟', '10,000; there is no single English word for it'],
            ['hundred thousand', '10万', 3, '💯', '100,000'], ['million', '100万', 3, '🏙️', '1,000,000; a thousand thousands'],
            ['ten million', '1000万', 3, '🏟️', '10,000,000'], ['hundred million', '1億', 3, '🌏', '100,000,000'],
            ['billion', '10億', 3, '🏦', '1,000,000,000; a thousand millions'], ['trillion', '1兆', 3, '🌌', '1,000,000,000,000; a thousand billions'],
            ['decimal point', '小数点', 2, '⏺️', 'the dot in a number such as 2.5'], ['round', '四捨五入する', 2, '🔄', 'to change a number to the nearest simple number']
          ],
          sentences: [
            { s: 'The city has about ten million people.', m: 'その都市の人口は約1000万人だ。', blank: 'ten', opts: ['ten', 'one', 'hundred', 'thousand'], star: 3 },
            { s: 'The deal is worth 300 million dollars.', m: 'その取引は3億ドルの価値がある。', blank: 'million', opts: ['million', 'billion', 'thousand', 'trillion'], star: 3 },
            { s: 'Sales reached 2.5 billion won.', m: '売上は25億ウォンに達した。', blank: 'billion', opts: ['billion', 'million', 'trillion', 'thousand'], star: 3 },
            { s: 'Let’s round it to the nearest thousand.', m: '千の位で四捨五入しよう。', blank: 'round', opts: ['round', 'turn', 'cut', 'drop'], star: 2 }
          ] },
        { id: 'nd2', title: '上がる・下がる', titleT: 'Up and down', icon: '📈', kind: 'vocab',
          words: [
            ['soar', '急騰する', 3, '🚀', 'to rise suddenly and strongly'], ['plunge', '急落する', 3, '🪂', 'to fall suddenly and a lot'],
            ['triple', '3倍になる', 2, '3️⃣', 'to become three times as big'], ['halve', '半分になる', 2, '🌓', 'to become half as big'],
            ['peak', 'ピーク・頂点に達する', 3, '⛰️', 'the highest point; to reach the highest point'], ['bottom out', '底を打つ', 2, '🕳️', 'to stop falling and stay at the lowest point'],
            ['level off', '横ばいになる', 2, '➖', 'to stop rising or falling and stay about the same'], ['slump', '落ち込む', 2, '😞', 'to fall suddenly and stay low'],
            ['flat', '横ばいの', 3, '➖', 'not going up or down'], ['sharp', '急な', 3, '📐', 'sudden and large (prices went up very fast)']
          ],
          sentences: [
            { s: 'Oil prices soared after the news.', m: 'ニュースのあと原油価格が急騰した。', blank: 'soared', opts: ['soared', 'plunged', 'halved', 'slumped'], star: 3 },
            { s: 'The stock plunged 20% in one day.', m: 'その株は1日で20%急落した。', blank: 'plunged', opts: ['plunged', 'soared', 'tripled', 'peaked'], star: 3 },
            { s: 'House prices peaked in 2021.', m: '住宅価格は2021年にピークをつけた。', blank: 'peaked', opts: ['peaked', 'bottomed', 'leveled', 'halved'], star: 2 },
            { s: 'After a sharp fall, sales leveled off.', m: '急に落ちたあと、売上は横ばいになった。', blank: 'sharp', opts: ['sharp', 'flat', 'still', 'calm'], star: 2 }
          ] },
        { id: 'nd3', title: 'by と to と from', titleT: 'Rise by, rise to, from … to', icon: '🎚️', kind: 'grammar',
          rule: ['Sales *rose by* 10%. (the size of the change)', 'Sales *rose to* $5 million. (the new level)', 'Prices *fell from* $80 *to* $60.', 'a 10% *rise in* sales (noun + in)'],
          ruleT: 'by = how much it changed · to = where it ended · from … to = start and end · a rise / fall / increase in + thing',
          items: [
            ['Profits rose by 15% this year.', 'Profits rose of 15% this year.', 'by', 3, ['by', 'of', 'at']],
            ['The rate fell to 3.5%.', 'The rate fell at 3.5%.', 'to', 3, ['to', 'at', 'by']],
            ['Prices went up from $50 to $65.', 'Prices went up since $50 to $65.', 'from', 3, ['from', 'since', 'by']],
            ['There was a sharp increase in demand.', 'There was a sharp increase of demand.', 'in', 3, ['in', 'of', 'on']],
            ['Costs stood at $2 million.', 'Costs stood in $2 million.', 'at', 2, ['at', 'in', 'by']]
          ] },
        { id: 'nd4', title: 'パーセントとポイント', titleT: 'Percent and percentage points', icon: '％', kind: 'read',
          text: 'Numbers about change can be confusing, even for native speakers. Imagine that an interest rate goes from 2% to 3%. It is correct to say that the rate rose by one percentage point. But it is also correct to say that it rose by 50%, because 1 is half of 2. News writers usually say "percentage point" for the first meaning, so that readers do not mix them up. Another trap is "basis point". One basis point is one hundredth of a percentage point, so 25 basis points is 0.25 percentage points. Central banks often move rates by 25 or 50 basis points. Finally, be careful with "times". "Three times as much" means the new number is three times the old one, but "three times more" is used in different ways by different writers. In your own writing, the clearest choice is to give the two numbers: from 2% to 3%.',
          gloss: [
            ['native speakers', 'ネイティブスピーカー', 2, 'people who learned a language as their first language'], ['percentage point', 'パーセントポイント', 3, 'the simple difference between two percents'],
            ['correct', '正しい', 2, 'right; without mistakes'], ['imagine', '想像する', 2, 'to form a picture in your mind'],
            ['trap', 'わな', 2, 'something that makes you make a mistake'], ['basis point', 'ベーシスポイント', 3, 'one hundredth of a percentage point'],
            ['hundredth', '100分の1', 2, 'one of a hundred equal parts'], ['clearest', 'いちばんはっきりした', 2, 'the easiest to understand']
          ],
          qs: [
            { q: 'A rate goes from 2% to 3%. Which is NOT correct?', a: 'It rose by 1%.', bad: ['It rose by one percentage point.', 'It rose by 50%.', 'It went from 2% to 3%.'], star: 3 },
            { q: 'How many percentage points is 25 basis points?', a: '0.25', bad: ['25', '2.5', '0.025'], star: 3 },
            { q: 'Why do news writers say "percentage point"?', a: 'So readers do not mix up the two meanings.', bad: ['Because it sounds more polite.', 'Because "percent" is old English.', 'Because central banks require it.'], star: 2 },
            { q: 'What is the clearest way to describe a change?', a: 'Give the old and the new number.', bad: ['Use "three times more".', 'Use only basis points.', 'Round both numbers to zero.'], star: 2 }
          ] },
        { id: 'nd5', title: 'グラフを読む', titleT: 'Reading a chart', icon: '📊', kind: 'read',
          text: 'The chart shows the number of visitors to a small museum in each quarter of last year. In the first quarter, the museum had about 12,000 visitors. The number rose sharply in the second quarter to 20,000, when a popular exhibition opened. It peaked in the third quarter at 26,000, helped by the summer holidays. In the fourth quarter, visitors fell back to 15,000, which was still a quarter more than at the start of the year. Overall, the museum welcomed roughly 73,000 people, its best year so far. The director said the goal for next year is to keep the fourth-quarter level from dropping below 15,000 by adding evening events in winter.',
          gloss: [
            ['welcomed', '迎えた', 2, 'received people in a friendly way'], ['visitors', '来場者', 2, 'people who come to a place'],
            ['exhibition', '展覧会', 2, 'a public show of art or objects'], ['fell back', '（もとの方へ）下がった', 2, 'went down again after rising'],
            ['dropping', '下がること', 2, 'going down'], ['roughly', 'およそ', 3, 'about; not exactly'],
            ['so far', 'これまでで', 2, 'until now'], ['director', '館長・責任者', 2, 'the person who runs an organization']
          ],
          qs: [
            { q: 'When did the number of visitors peak?', a: 'In the third quarter.', bad: ['In the first quarter.', 'In the second quarter.', 'In the fourth quarter.'], star: 3 },
            { q: 'Why did visitors rise in the second quarter?', a: 'A popular exhibition opened.', bad: ['Evening events started.', 'Tickets became free.', 'The summer holidays began.'], star: 3 },
            { q: 'How did the fourth quarter compare with the first?', a: 'About 25% higher.', bad: ['About the same.', 'About half.', 'About twice as high.'], star: 2 },
            { q: 'What is the museum’s goal for next year?', a: 'Keep winter visitors at 15,000 or more.', bad: ['Double the summer visitors.', 'Close in the first quarter.', 'Reach 26,000 every quarter.'], star: 2 }
          ] },
        { id: 'nd6', title: '平均と中央値', titleT: 'Average or median?', icon: '⚖️', kind: 'read', hook: 'A billionaire walks into a café, and the average customer becomes a millionaire. Nobody got richer.',
          text: 'Imagine ten people in a café, each earning $50,000 a year. Their average income is $50,000. Now a billionaire walks in. The average income in the room jumps to around $90 million, yet nobody else earned a single extra dollar. This is why news reports about income and house prices often use the median instead of the average, or mean. The median is the middle value when all the numbers are lined up from smallest to largest. With the billionaire in the room, the median income is still $50,000. The mean is useful when values are spread fairly evenly, but a few extreme values can pull it far away from what is typical. When you see a statistic, ask which one is being used, and whether a few unusual cases might be distorting the picture.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['average', '平均', 3, 'the total divided by the number of values'], ['median', '中央値', 3, 'the middle value in a list of numbers in order'], ['mean', '平均値', 3, 'another word for the average'], ['extreme', '極端な', 3, 'very far from the usual'], ['typical', '典型的な・ふつうの', 3, 'normal for a group'], ['distorting', 'ゆがめている', 3, 'changing something so it is no longer true or accurate']],
          qs: [
            { q: 'Why did the café example change the average so much?', a: 'One very large income pulled the number up.', bad: ['Everyone earned more money.', 'The café raised its prices.', 'The median also became huge.'], star: 3 },
            { q: 'Why do reports on house prices often use the median?', a: 'A few very expensive homes cannot pull it far.', bad: ['It is always higher.', 'It is easier to say.', 'It uses only expensive houses.'], star: 3 },
            { q: 'What should you ask when you see a statistic?', a: 'Which measure is used and whether unusual values affect it', bad: ['Who is the richest person', 'How many cafés there are', 'Whether the number is even'], star: 3 }
          ] },
        { id: 'nd7', title: '相関と因果', titleT: 'Correlation is not causation', icon: '🍦', kind: 'read', hook: 'When ice cream sales rise, so do shark attacks. Should we ban ice cream?',
          text: 'In many beach towns, ice cream sales and shark attacks rise and fall together. Does ice cream attract sharks? Of course not. Both go up in summer, when it is hot and more people swim. Statisticians say the two are correlated, meaning they move together, but one does not cause the other. A hidden third factor, here hot weather, explains both. Confusing correlation with causation is one of the most common mistakes in news and business. A study might find that people who drink coffee live longer, but coffee drinkers might also differ in income, health or habits. To show that one thing really causes another, researchers try to run experiments in which only one factor changes, or use careful methods to rule out other explanations. When you read “linked to,” think “moves together with,” not “causes.”',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['correlated', '相関している', 3, 'connected so that they change together'], ['causation', '因果関係', 3, 'when one thing makes another thing happen'], ['factor', '要因', 3, 'one of the things that affects a result'], ['confusing', '混同すること', 3, 'thinking one thing is another'], ['rule out', '除外する', 3, 'decide that something is not possible'], ['linked to', '〜と関連がある', 3, 'connected with in some way']],
          qs: [
            { q: 'What really explains the beach example?', a: 'Hot weather brings both more ice cream and more swimmers.', bad: ['Sharks like sweet food.', 'Ice cream shops are near the water.', 'Swimmers eat ice cream in the sea.'], star: 3 },
            { q: 'Why can’t a coffee study alone prove coffee helps you live longer?', a: 'Coffee drinkers may be different in other ways too.', bad: ['Coffee has no effect on anything.', 'The study was too long.', 'Old people do not drink coffee.'], star: 3 },
            { q: 'How should you read the phrase in the news?', a: 'As “they change together,” not as “one makes the other happen”', bad: ['As proof of a cause', 'As a sign the study is false', 'As a type of experiment'], star: 3 }
          ] },
        { id: 'nd8', title: 'だますグラフ', titleT: 'Charts that mislead', icon: '📊', kind: 'read', hook: 'Two charts, same numbers. One looks like a disaster, the other like nothing happened.',
          text: 'Charts are powerful because we read them in a second. That is also why they can mislead. The most common trick is a cut-off vertical axis. If a chart of sales starts at 95 instead of 0, a change from 96 to 98 can look like sales doubled, even though they rose only about 2%. Always check where the axis begins. A second trick is choosing the time period. A stock that fell all year can look like a winner if the chart shows only the last two weeks. Third, watch out for charts that compare totals instead of rates; a big country will have more of almost everything simply because it has more people. Finally, three-dimensional pie charts make slices at the front look bigger. None of these charts contain false numbers, yet each can leave a false impression.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['mislead', '誤解させる', 3, 'make someone believe something that is not true'], ['vertical axis', '縦軸', 3, 'the line on the left side of a chart that shows amounts'], ['doubled', '2倍になった', 3, 'became twice as big'], ['period', '期間', 3, 'a length of time'], ['rates', '比率・割合', 3, 'amounts measured against something else, like per person'], ['impression', '印象', 3, 'the feeling or idea you get about something']],
          qs: [
            { q: 'What is the problem with an axis that starts at 95?', a: 'Small changes look much larger than they are.', bad: ['The numbers become false.', 'The chart cannot show sales.', 'It makes growth disappear.'], star: 3 },
            { q: 'How can choosing the time period trick readers?', a: 'A short window can hide a long fall.', bad: ['It changes the units.', 'It adds fake data.', 'It shows only totals.'], star: 3 },
            { q: 'What does the writer say all these charts have in common?', a: 'The numbers are real, but the picture can be wrong.', bad: ['They all use pie charts.', 'They all contain errors in the data.', 'They are illegal.'], star: 3 }
          ] },
        { id: 'nd9', title: '72の法則', titleT: 'The rule of 72', icon: '⏳', kind: 'read', hook: 'One simple division tells you when your money will double. No calculator needed.',
          text: 'How long does it take for money to double? Bankers and investors use a quick shortcut called the rule of 72. Divide 72 by the yearly growth rate, and you get the approximate number of years. At 6% a year, money doubles in about 12 years; at 9%, in about 8; at 3%, in about 24. The rule works because of compounding: each year’s growth is added to the total, and the next year’s growth is calculated on that bigger total. The same rule works in reverse for things you do not want to grow. With inflation at 4% a year, prices double in roughly 18 years, which means money kept in cash loses half its buying power. The rule is an estimate, most accurate for rates between about 4% and 12%, but it is a handy way to think about long-term numbers.',
          src: 'Original text written for Towana University (AI-assisted). Not financial advice.',
          gloss: [['double', '2倍になる', 3, 'become twice as big'], ['shortcut', '近道・簡便法', 3, 'a quicker way of doing something'], ['approximate', 'おおよその', 3, 'close to the exact number but not exact'], ['in reverse', '逆に', 3, 'in the opposite direction'], ['buying power', '購買力', 3, 'how much you can buy with an amount of money'], ['handy', '便利な', 3, 'useful and easy to use']],
          qs: [
            { q: 'At 8% a year, about how long does it take money to double?', a: 'About 9 years', bad: ['About 8 years', 'About 72 years', 'About 4 years'], star: 3 },
            { q: 'Why does the rule work?', a: 'Growth each year is earned on a larger total.', bad: ['Banks add a bonus.', 'Inflation helps savings.', 'The rate rises every year.'], star: 3 },
            { q: 'What does the rule tell us about 4% inflation?', a: 'Cash loses half its value in about 18 years.', bad: ['Prices fall by half.', 'Cash doubles in 18 years.', 'Inflation stops after 18 years.'], star: 3 }
          ] },
        { id: 'nd10', title: '名目と実質', titleT: 'Nominal and real numbers', icon: '🧮', kind: 'read', hook: 'Your salary went up 3%. Did you actually get a raise?',
          text: 'Suppose your salary rises 3% this year. That sounds like good news, but if prices also rose 4%, you can buy less than before. Economists separate nominal numbers, which are measured in today’s money, from real numbers, which are adjusted for inflation. In this example, your nominal pay rose 3%, but your real pay fell about 1%. The same idea applies to the whole economy. Nominal GDP, the total value of goods and services, can grow simply because prices went up. Real GDP removes the effect of higher prices to show whether the economy actually produced more. Long-term comparisons need real numbers too. A movie that earned $100 million in 1980 would need far more than that today to match it. When someone shows a big rise over many years, ask: is this nominal or real?',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['nominal', '名目の', 3, 'measured in current money, without adjusting for inflation'], ['adjusted', '調整された', 3, 'changed slightly to make it correct'], ['GDP', '国内総生産', 3, 'the total value of goods and services a country produces'], ['produced', '生産した', 3, 'made or grew goods'], ['comparisons', '比較', 3, 'looking at how things are similar or different'], ['match', '並ぶ・匹敵する', 3, 'be as good or as big as something else']],
          qs: [
            { q: 'If pay rises 3% and prices rise 4%, what happens to real pay?', a: 'It falls by about 1%.', bad: ['It rises by 7%.', 'It rises by 1%.', 'It stays the same.'], star: 3 },
            { q: 'Why can nominal GDP grow without more production?', a: 'Higher prices alone can raise the total value.', bad: ['More people move abroad.', 'Real GDP is always higher.', 'Inflation lowers prices.'], star: 3 },
            { q: 'What question does the writer suggest asking about long-term rises?', a: 'Has the number been corrected for inflation?', bad: ['Who made the movie?', 'Is the number written in dollars?', 'Did the economy grow last month?'], star: 3 }
          ] },
        { id: 'nd11', title: '割合とベース', titleT: 'Percentages and the base', icon: '🎯', kind: 'read', hook: 'A drug “doubles your risk.” From what to what? That one question changes everything.',
          text: 'Headlines love relative numbers. “New study: this medicine doubles the risk of headaches!” sounds alarming. But double from what? If the risk goes from 1 in 10,000 to 2 in 10,000, the absolute change is tiny: one extra person in 10,000. Relative risk tells you the size of a change compared with the starting point; absolute risk tells you the actual chance. Both are true, but they create very different feelings. The same trick works in the other direction. A company might say profits grew 200%, which sounds amazing, until you learn they rose from $1 million to $3 million in a year when competitors earned billions. Percentages always need a base. When you see one, try to find the starting number and the final number, and then decide for yourself how big the change really is.',
          src: 'Original text written for Towana University (AI-assisted). The medicine example is fictional.',
          gloss: [['relative', '相対的な', 3, 'compared with something else'], ['alarming', '不安にさせる', 3, 'making people worried or afraid'], ['absolute', '絶対的な', 3, 'real and complete, not compared with anything'], ['tiny', 'とても小さい', 3, 'very small'], ['base', '基準となる数', 3, 'the starting number used to calculate a percentage'], ['competitors', '競合他社', 3, 'companies trying to win the same customers']],
          qs: [
            { q: 'In the headache example, how big is the real change?', a: 'One more person out of 10,000', bad: ['Half of all patients', 'Twice as many people in total', '10,000 more people'], star: 3 },
            { q: 'Why can a 200% rise in profit be unimpressive?', a: 'The starting amount was very small.', bad: ['Profits always rise 200%.', 'It means profits fell.', 'Competitors lost money.'], star: 3 },
            { q: 'What does the writer suggest doing with a percentage?', a: 'Look for the start and end numbers.', bad: ['Ignore it.', 'Double it.', 'Trust the headline.'], star: 3 }
          ] },
        { id: 'nd12', title: '世論調査の誤差', titleT: 'Polls and the margin of error', icon: '🗳️', kind: 'read', hook: 'A poll says 48% vs 46%. Is someone really ahead?',
          text: 'Before elections, news reports are full of polls. A poll asks a sample of people, often about 1,000, instead of the whole population. If the sample is chosen well, it can describe millions of people surprisingly accurately, but never perfectly. That is why polls report a margin of error, often around plus or minus three percentage points for a sample of 1,000. If a poll says Candidate A has 48% and Candidate B has 46%, with a three-point margin, A’s true support could be anywhere from about 45% to 51%, and B’s from 43% to 49%. The race is too close to call. The margin of error also does not include other problems, such as people who refuse to answer or who change their minds. Looking at the average of many polls is usually more reliable than trusting any single one.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['sample', '標本・サンプル', 3, 'a small group chosen to represent a larger group'], ['population', '母集団・全体', 3, 'all the people in a group being studied'], ['margin of error', '誤差の範囲', 3, 'how far a result could be from the true number'], ['candidate', '候補者', 3, 'a person trying to be elected'], ['too close to call', '接戦で予測できない', 3, 'so close that you cannot say who will win'], ['reliable', '信頼できる', 3, 'able to be trusted']],
          qs: [
            { q: 'Why is a 48% to 46% result not a clear lead?', a: 'The difference is smaller than the possible error.', bad: ['48 is less than 46.', 'Only 46 people answered.', 'The poll was not published.'], star: 3 },
            { q: 'Which problem is NOT covered by the margin of error?', a: 'People who refuse to take part', bad: ['The small size of the sample', 'Random chance in who is chosen', 'Normal differences between samples'], star: 3 },
            { q: 'What does the writer recommend?', a: 'Combine many polls instead of trusting one.', bad: ['Ask only 10 people.', 'Ignore all polls.', 'Trust the newest poll only.'], star: 3 }
          ] },
        { id: 'nd13', title: '人口あたりで比べる', titleT: 'Per person comparisons', icon: '👤', kind: 'read', hook: 'Which country is richer: the one with the bigger economy, or the one where each person has more?',
          text: 'China’s economy is far larger than Switzerland’s, but the average Swiss person is much richer than the average Chinese person. Both statements are true, and the difference comes from population. When comparing places of very different sizes, totals can be misleading. That is why economists often use per capita numbers, meaning “per person.” GDP per capita divides a country’s total output by its population. The same idea applies everywhere: a big city will have more crimes, more hospitals and more coffee shops than a small town simply because more people live there. Rates per 100,000 people make fair comparisons possible. Per capita numbers have limits too. An average can hide large differences between rich and poor within a country. A good habit is to look at both the total and the per person number, and to ask which one fits the question.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['statements', '主張・文', 3, 'things that someone says or writes'], ['per capita', '一人あたり', 3, 'for each person'], ['output', '産出量', 3, 'the amount produced'], ['crimes', '犯罪', 3, 'actions that are against the law'], ['fair', '公平な', 3, 'treating everyone in the same way'], ['hide', '隠す', 3, 'keep something from being seen']],
          qs: [
            { q: 'How can both statements about China and Switzerland be true?', a: 'China has many more people, so its total is bigger but each share is smaller.', bad: ['Switzerland is larger.', 'The numbers are from different years.', 'China has no GDP data.'], star: 3 },
            { q: 'Why compare crime per 100,000 people?', a: 'So places of different sizes can be compared fairly', bad: ['Because big cities hide crimes', 'Because small towns have none', 'Because it makes numbers larger'], star: 3 },
            { q: 'What weakness of per person numbers does the text mention?', a: 'They can hide gaps between rich and poor.', bad: ['They are always too big.', 'They only work for cities.', 'They ignore population.'], star: 3 }
          ] },
        { id: 'nd14', title: 'データで話す', titleT: 'Presenting numbers clearly', icon: '🎤', kind: 'read', hook: 'Your audience will remember one number at most. Make it the right one.',
          text: 'When you present data in English, remember that less is more. Research on memory suggests that listeners hold only a few new pieces of information at once, so start with your main point, then give the one number that supports it best. Instead of “Revenue was 12,481,233 dollars,” say “Revenue was about 12.5 million dollars, up 8% from last year.” Rounded numbers are easier to hear and remember. Give comparisons that people can picture: “That is about the size of three football fields” works better than an area in square meters for most audiences. Say clearly what a chart shows before discussing details: “This chart shows monthly sales over the past two years. Notice the sharp drop in March.” Finally, end by repeating the key number and what it means for the decision your audience has to make.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['present', '発表する', 3, 'show or explain information to a group'], ['less is more', '少ないほうが伝わる', 3, 'a simpler version is often more effective'], ['supports', '裏づける', 3, 'shows that something is true'], ['rounded', '丸めた（概数の）', 3, 'changed to the nearest simple number'], ['picture', '思い浮かべる', 3, 'imagine something in your mind'], ['audience', '聞き手', 3, 'the people who listen to or watch something']],
          qs: [
            { q: 'Why say “about 12.5 million” instead of the full number?', a: 'Listeners hear and remember simple numbers more easily.', bad: ['The full number is wrong.', 'It sounds more exact.', 'It hides bad results.'], star: 3 },
            { q: 'What should you do before talking about a chart’s details?', a: 'Explain in one sentence what it shows.', bad: ['Show ten more slides.', 'Read every number aloud.', 'Ask the audience to guess.'], star: 3 },
            { q: 'How should a data presentation end?', a: 'With the key figure and what it means for the decision', bad: ['With a new topic', 'With a long list of numbers', 'With the first slide again'], star: 3 }
          ] }
      ] },
      { id: 'b2g', code: 'ENG 305', title: '上級文法（B2）', titleT: 'Advanced grammar: B2', credits: 3, cat: 'maj', goals: [['Talk about unreal situations now (If I had…, I would…)', ['g4if2']], ['Talk about the past that did not happen (If I had known…)', ['g4if3']], ['Use the present perfect continuous (I have been working)', ['g4ppc']], ['Use passives with modals and reporting verbs', ['g4pas2']]], units: [
        { id: 'g4if2', title: 'もし今〜なら（仮定）', titleT: 'If I had…, I would…', icon: '💭', kind: 'grammar',
          rule: ['*If* I *had* more time, I *would* travel more. (but I don’t have time)', '*If* I *were* you, I *would* ask her.', 'Not: If I would have …'],
          ruleT: 'if + past, would + verb = not true now, imagined · use "were" for all people in formal English (If I were…) · no "would" after if',
          items: [
            ['If I had more money, I would buy a house.', 'If I would have more money, I would buy a house.', 'had', 3, ['had', 'have', 'would have']],
            ['If I were you, I would take the job.', 'If I am you, I would take the job.', 'were', 3, ['were', 'am', 'will be']],
            ['She would call if she knew the number.', 'She would call if she knows the number.', 'knew', 3, ['knew', 'knows', 'would know']],
            ['What would you do if you lost your job?', 'What will you do if you lost your job?', 'would', 2, ['would', 'will', 'did']],
            ['If prices fell, more people would buy.', 'If prices fell, more people will buy.', 'would', 2, ['would', 'will', 'are']]
          ] },
        { id: 'g4if3', title: 'もしあの時〜だったら', titleT: 'If I had known…', icon: '⏪', kind: 'grammar',
          rule: ['*If* I *had known*, I *would have helped*. (but I didn’t know)', 'We *would have won if* we *had played* better.', 'had + past participle / would have + past participle'],
          ruleT: 'if + had done, would have done = a past that did not happen · regret and "what if" about the past',
          items: [
            ['If I had left earlier, I would have caught the train.', 'If I left earlier, I would have caught the train.', 'had left', 3, ['had left', 'left', 'would leave']],
            ['She would have passed if she had studied.', 'She would pass if she had studied.', 'would have passed', 3, ['would have passed', 'would pass', 'passed']],
            ['If we had sold in May, we would have made money.', 'If we would have sold in May, we would have made money.', 'had sold', 3, ['had sold', 'would have sold', 'sold']],
            ['I wouldn’t have bought it if I had seen the reviews.', 'I wouldn’t have bought it if I saw the reviews.', 'had seen', 2, ['had seen', 'saw', 'have seen']]
          ] },
        { id: 'g4ppc', title: '現在完了進行形', titleT: 'I have been working', icon: '⏳', kind: 'grammar',
          rule: ['I *have been studying* English *for* two years. (and I still am)', 'It *has been raining since* this morning.', 'I *have read* three books. (finished, how many → not continuous)'],
          ruleT: 'have/has been + -ing = an activity from the past until now · for + length, since + start · count finished things with the simple present perfect',
          items: [
            ['I have been waiting for an hour.', 'I am waiting for an hour.', 'have been waiting', 3, ['have been waiting', 'am waiting', 'was waiting']],
            ['She has been working here since 2022.', 'She has been working here for 2022.', 'since', 3, ['since', 'for', 'from']],
            ['How long have you been learning English?', 'How long are you learning English?', 'have you been', 3, ['have you been', 'are you', 'did you']],
            ['I have written three reports today.', 'I have been writing three reports today.', 'have written', 2, ['have written', 'have been writing', 'am writing']]
          ] },
        { id: 'g4pas2', title: '受け身の応用', titleT: 'It should be done, it is said that…', icon: '📰', kind: 'grammar',
          rule: ['The report *must be finished* by Friday.', 'The form *can be downloaded* online.', '*It is said that* prices will rise. / Prices *are expected to* rise.'],
          ruleT: 'modal (can, must, should, will) + be + past participle · news style: It is said / expected / reported that … · or: X is expected to …',
          items: [
            ['The contract should be signed today.', 'The contract should signed today.', 'be', 3, ['be', 'been', 'being']],
            ['It is expected that rates will fall.', 'It expects that rates will fall.', 'is expected', 3, ['is expected', 'expects', 'expected']],
            ['The company is reported to be in talks.', 'The company is reported being in talks.', 'to be', 3, ['to be', 'being', 'be']],
            ['All tickets must be shown at the gate.', 'All tickets must show at the gate.', 'be shown', 2, ['be shown', 'show', 'shown']]
          ] }
      ] },
      { id: 'b2r', code: 'ENG 306', title: '語根 II（英語の漢字）', titleT: 'Roots II', credits: 3, cat: 'maj', goals: [['Use word endings to know the part of speech', ['rt3']], ['Take money words apart into their roots', ['rt4']]], units: [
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
      { id: 'b2s', code: 'ENG 307', title: 'つづり IV', titleT: 'Spelling IV', credits: 3, cat: 'maj', goals: [['Spell money and business words correctly', ['sp3']]], units: [
        { id: 'sp3', title: 'お金のつづり', titleT: 'Money spelling', icon: '🪙', kind: 'spell',
          words: [
            ['financial', '金融の', 3, 'finantial', 'financal', 'finacial'], ['interest', '利子', 3, 'intrest', 'interst', 'intrerest'],
            ['dividend', '配当', 3, 'divident', 'dividand', 'devidend'], ['investment', '投資', 3, 'investmant', 'invesment', 'investement'],
            ['opportunity', '機会', 3, 'oppurtunity', 'oportunity', 'opportunaty'], ['management', '経営', 2, 'managment', 'manegement', 'managemant'],
            ['independent', '独立した', 2, 'independant', 'indipendent', 'independint'], ['portfolio', 'ポートフォリオ', 2, 'portfollio', 'portfoleo', 'portfolo'],
            ['currency', '通貨', 3, 'currancy', 'curency', 'currensy'], ['commission', '手数料', 2, 'comission', 'commision', 'commissian']
          ] }
      ] },
      // 補講（Bridge）：編入生が飛ばした下の学年の大事なところと、「受験英語 → 使える英語」（2026-12-03 ひびき）。東アジアの学習者が弱いところ（発音・聞き取り・会話の型・速読）。どの学年でも取れる専攻選択
      { id: 'brr', code: 'ENG 212', title: '補講：ラテン語・ギリシャ語の語根', titleT: 'Bridge: Latin and Greek roots', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Know common prefixes and what they add', ['br1']], ['Know common Latin roots', ['br2']], ['Know common Greek roots', ['br3']], ['Take long words apart to guess their meaning', ['br4']]], units: [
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
      { id: 'brs', code: 'ENG 213', title: '補講：まちがえやすい音（f/p・s/sh・語の終わり）', titleT: 'Bridge: Sounds that are easy to mix up', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Hear and say f and p', ['bs1']], ['Hear and say s, sh and z', ['bs2']], ['Hear and say the last sound of a word', ['bs3']]], units: [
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
      { id: 'brl', code: 'ENG 214', title: '補講：ふつうの速さで聞き取る', titleT: 'Bridge: Listening at real speed', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Understand gonna, wanna and gotta', ['bl1']], ['Understand sounds that join together', ['bl2']], ['Follow a fast, casual talk', ['bl3'], ['c']], ['Follow YouTube-style talk: vlogs and street interviews', ['bl4', 'bl5'], ['c']], ['Know the casual phrases of online video', ['bl4', 'bl5'], ['w']]], units: [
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
          ] },
        { id: 'bl4', title: 'Vlog：ある1日', titleT: 'Vlog: a day in my life', icon: '📹', kind: 'story',
          lines: [
            ['J', 'Hey guys, welcome back to the channel! So today I’m gonna show you, like, a normal day in my life.'],
            ['J', 'Okay, so first things first: coffee. I literally can’t function without it. Don’t judge me.'],
            ['J', 'Then I’m heading to the gym. Not gonna lie, I almost skipped it today, but I’m here, so… yay me.'],
            ['J', 'Quick update: it’s pouring outside, so, uh, change of plans. We’re doing a little grocery haul instead.'],
            ['J', 'Anyway, that’s it for today. If you liked this, you know what to do. See you in the next one!']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a YouTube vlog. Jake’s channel is fictional.',
          gloss: [['first things first', 'まずは', 3, 'used to say what you do before anything else'], ['literally', 'ほんとに（強めることば）', 3, 'in casual talk, used to make a point stronger'], ['not gonna lie', '正直に言うと', 3, 'a casual way to say "to be honest"'], ['pouring', '土砂降りの', 2, 'raining very hard'], ['haul', '買ってきた物', 2, 'the things you bought, shown in a video'], ['you know what to do', 'わかってるよね（いいね・登録を）', 2, 'a vlogger’s way to ask you to like the video or subscribe']],
          qs: [
            { q: 'What is the video about?', a: 'An ordinary day in Jake’s life', bad: ['How to make good coffee', 'A trip to another city', 'How to get strong fast'], star: 3 },
            { q: 'Why does Jake change his plans?', a: 'It is raining very hard.', bad: ['The gym is closed.', 'He is too tired.', 'He has no coffee.'], star: 3 },
            { q: '"Not gonna lie, I almost skipped it" means …', a: 'Honestly, he almost did not go.', bad: ['He is lying about the gym.', 'He never goes to the gym.', 'He almost forgot his gym bag.'], star: 3 }
          ] },
        { id: 'bl5', title: '街頭インタビュー', titleT: 'Street interview: your comfort food', icon: '🎤', kind: 'story',
          lines: [
            ['A', 'Hi! Quick question for our channel: what’s your go-to comfort food?'],
            ['C', 'Oh man, that’s easy. Mac and cheese, hands down.'],
            ['A', 'Nice. And you?'],
            ['M', 'Hmm, good question. I’d have to say my mom’s kimchi stew. Nothing beats it.'],
            ['J', 'Wait, can I pick two? Pizza and… okay, fine, just pizza.'],
            ['A', 'Love it. Thanks, guys! So far it’s cheese two, everything else one.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a YouTube street interview. The people are fictional.',
          gloss: [['go-to', 'いつもの・定番の', 3, 'the one you always choose'], ['comfort food', 'ほっとする食べ物', 3, 'food that makes you feel happy and safe'], ['oh man', 'うわあ・いやあ', 2, 'a casual sound people make before they answer'], ['hands down', '文句なしに', 3, 'without any doubt'], ['I’d have to say', 'しいて言えば', 2, 'used before you give your answer after thinking'], ['nothing beats it', 'これにかなうものはない', 3, 'it is the best']],
          qs: [
            { q: 'What does the interviewer want to know?', a: 'What food people eat to feel good', bad: ['Where people eat lunch', 'How to cook mac and cheese', 'What food people do not like'], star: 3 },
            { q: 'What does "hands down" show about Carlos?', a: 'He is completely sure.', bad: ['He is not sure at all.', 'He wants to raise his hand.', 'He does not like cheese.'], star: 3 },
            { q: 'Why does the interviewer say "cheese two"?', a: 'Two of the answers have cheese in them.', bad: ['Only two people answered.', 'Cheese is her favorite food.', 'She wants two pizzas.'], star: 2 }
          ] }
      ] },
      { id: 'brc', code: 'ENG 215', title: '補講：会話の型（受け答え・聞き返し）', titleT: 'Bridge: Conversation patterns', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Start small talk and answer naturally', ['bc1'], ['c']], ['Keep a talk going with short reactions', ['bc2'], ['c']], ['Ask again and buy time when you do not understand', ['bc3'], ['c']], ['Know the key phrases', ['bc1', 'bc2', 'bc3'], ['w']]], units: [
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
      { id: 'brf', code: 'ENG 216', title: '補講：速く読む（訳さずに読む）', titleT: 'Bridge: Fast reading without translating', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Find the main idea quickly', ['bf1'], ['c']], ['Read in chunks, in the order English is written', ['bf4', 'bf5'], ['c']], ['Scan for facts you need', ['bf2'], ['c']], ['Guess new words from the words around them', ['bf3'], ['c']], ['Know the key words of the texts', ['bf1', 'bf2', 'bf3'], ['w']]], units: [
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
          ] },
        { id: 'bf4', title: 'かたまりで読む', titleT: 'Read in chunks', icon: '✂️', kind: 'read',
          text: 'Good readers do not read one word at a time. / They read in chunks: / small groups of words / that carry one idea. / A chunk often ends / before the verb, / before a word like in, at or from, / or before words like who, that, because and when. / Look at this sentence: / The woman in the red coat / who lives next door / works at the hospital / near the station. / Each chunk answers one question: / Who? / Which woman? / What does she do? / Where? / When you read this way, / you understand English / in the order it is written, / without going back / to translate from the end.',
          src: 'Original text written for Towana University (AI-assisted). The slashes show where the chunks are.',
          gloss: [['chunks', '意味のかたまり', 3, 'small groups of words that carry one idea'], ['one word at a time', '1語ずつ', 3, 'each word alone, not in groups'], ['next door', '隣に', 3, 'in the house or room beside yours'], ['in the order', '順番どおりに', 3, 'one after another, the same way it comes'], ['going back', 'もどること', 3, 'returning to an earlier place']],
          qs: [
            { q: 'Which is the most natural way to split this sentence? "My brother who lives in Busan is a nurse."', a: 'My brother / who lives in Busan / is a nurse.', bad: ['My / brother who / lives in Busan is / a nurse.', 'My brother who / lives in / Busan is a nurse.', 'My brother who lives / in Busan is / a nurse.'], star: 3 },
            { q: 'Which is the most natural way to split this sentence? "I couldn’t sleep last night because the neighbors were having a party."', a: 'I couldn’t sleep / last night / because the neighbors / were having a party.', bad: ['I couldn’t / sleep last / night because / the neighbors were having / a party.', 'I / couldn’t sleep last night because the / neighbors were / having a party.', 'I couldn’t sleep last / night because / the neighbors were having a / party.'], star: 3 },
            { q: 'According to the text, why read in chunks?', a: 'To understand English in the order it is written', bad: ['To read every word more slowly', 'To translate from the end of the sentence', 'To skip the small words'], star: 3 },
            { q: 'Where does a chunk often end?', a: 'Before the verb, or before words like who, because and when', bad: ['After every word', 'Only at a period', 'In the middle of a name'], star: 2 }
          ] },
        { id: 'bf5', title: 'スラッシュなしで区切る', titleT: 'Chunks without slashes', icon: '🗣️', kind: 'read',
          text: 'Most people who start learning a language as adults worry about their accent. Research on second-language speakers suggests that a light accent rarely stops people from understanding you. What causes more trouble is putting the stress on the wrong part of a word, or pausing in the wrong place. If you stop in the middle of a chunk, your listeners have to guess where the idea ends. So when you read aloud, pause between chunks, not inside them. The same skill helps in reading: once your eyes learn to see groups of words, you stop translating word by word and start reading for meaning.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas about second-language speech.',
          gloss: [['accent', 'なまり', 3, 'the way a person pronounces words, often showing where they are from'], ['rarely', 'めったに〜ない', 3, 'not often'], ['pausing', '間をとること', 2, 'stopping for a short time'], ['listeners', '聞き手', 3, 'people who listen'], ['read aloud', '音読する', 3, 'to read so that other people can hear'], ['word by word', '1語ずつ', 2, 'one word and then the next, not in groups']],
          qs: [
            { q: 'Which is the best way to split the first sentence of the text?', a: 'Most people / who start learning a language / as adults / worry about their accent.', bad: ['Most / people who start / learning a / language as adults worry / about their accent.', 'Most people who start / learning a language as / adults worry about / their accent.', 'Most people who / start learning / a language as adults worry about / their accent.'], star: 3 },
            { q: 'What does the writer say causes more trouble than an accent?', a: 'Stress on the wrong part of a word, and pauses in the wrong place', bad: ['Speaking too slowly', 'Using difficult words', 'Reading too much'], star: 3 },
            { q: 'Where should you pause when you read aloud?', a: 'Between chunks', bad: ['Inside chunks', 'After every word', 'Only at the end of the text'], star: 3 }
          ] }
      ] },
      // 補講：英語の芯（ゲルマン語の基本語）（2026-12-05 ひびき「単語をいっぱい覚えるんじゃなくて、まずゲルマン語の単語を使って講座に」）
      // 英語の文法と毎日の語はゲルマン語。ラテン語・フランス語の語はあとから入った「かたい」層（和語と漢語、고유어と한자어に近い）。自分の番号（ENG 250）でほかの番号をずらさない
      { id: 'gmc', code: 'ENG 250', title: '補講：英語の芯（ゲルマン語の基本語）', titleT: 'Bridge: The Germanic core of English', descT: 'Why does English have two words for almost everything: begin and commence, ask and inquire, cow and beef? The short everyday words are Germanic; the long formal ones came later from French and Latin. Master the core first.', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Explain where the two layers of English words came from', ['gw1', 'gw2', 'gw3', 'gw11', 'gw12'], ['c']], ['Match everyday Germanic words with their formal French and Latin partners', ['gw3', 'gw5', 'gw6', 'gw7'], ['c']], ['Build meaning with Germanic tools: phrasal verbs, strong verbs and compounds', ['gw4', 'gw8', 'gw9', 'gw13'], ['c']], ['Choose the right layer for speaking and writing', ['gw5', 'gw10', 'gw13', 'gw14'], ['c']], ['Know the key words', ['gw1', 'gw2', 'gw3', 'gw4', 'gw5', 'gw6', 'gw7', 'gw8', 'gw9', 'gw10', 'gw11', 'gw12', 'gw13', 'gw14'], ['w']]], units: [
        { id: 'gw1', title: '1066年：英語が2つの層になった日', titleT: '1066: The year English got two layers', icon: '⚔️', kind: 'read', hook: 'Why does English have two words for almost everything?',
          text: 'In 1066, William, Duke of Normandy, crossed the sea from France and defeated the English king at the Battle of Hastings. The new rulers spoke Norman French. For about three hundred years, French was the language of the king’s court, the law and the rich, and Latin was the language of the church and of learning. Ordinary people in the fields and villages kept speaking English, a Germanic language that had come to Britain with the Angles and Saxons around the fifth century. The two worlds slowly mixed. English survived, but it took in thousands of French words, and later many Latin ones too. That is why English today has two layers. The bottom layer is old, short and Germanic: house, eat, begin, ask, help, love. It carries the grammar and the words of daily life. The top layer is newer, longer and more formal: residence, consume, commence, inquire, assist. Japanese has a similar split between native wago and Chinese-based kango, and Korean between native words and Sino-Korean words.',
          src: 'Original text written for Towana University (AI-assisted), based on standard histories of the English language.',
          gloss: [['defeated', '打ち負かした', 3, 'won against someone in a fight or game'], ['rulers', '支配者', 2, 'people who control a country'], ['court', '宮廷', 2, 'the king or queen and the people around them'], ['ordinary', 'ふつうの', 3, 'normal, not special'], ['survived', '生き残った', 3, 'continued to live or exist'], ['layer', '層', 3, 'one level of something that lies on top of another']],
          qs: [
            { q: 'Which event in 1066 brought French into England?', a: 'The Norman Conquest', bad: ['The Viking raids', 'The arrival of the Romans', 'The printing press'], star: 3 },
            { q: 'For about how long was French the language of the English court after 1066?', a: 'About 300 years', bad: ['About 30 years', 'About 1,000 years', 'It never was'], star: 2 },
            { q: 'Which group of words belongs to the old Germanic layer of English?', a: 'house, eat, begin, ask', bad: ['residence, consume, commence, inquire', 'information, education, nation', 'biology, telephone, photograph'], star: 3 },
            { q: 'In Japanese, the split between wago and kango is most like the split in English between …', a: 'Germanic words and French or Latin words', bad: ['British and American spelling', 'nouns and verbs', 'spoken and written letters'], star: 2 }
          ] },
        { id: 'gw2', title: 'いちばんよく使う語は、ほぼゲルマン語', titleT: 'The most common words are Germanic', icon: '🔟', kind: 'read', hook: 'The ten most common English words all come from the same family. Which one?',
          text: 'Take the ten most common words in English: the, be, to, of, and, a, in, that, have and I. Every one of them comes from Old English, the Germanic language of the Anglo-Saxons. The same is true for almost all of the hundred most common words: you, it, he, she, we, they, do, say, go, get, make, know, think, see, come, give, good, new, first, day, man, time. Dictionaries tell a different story. If you count every word in a large dictionary, words from French and Latin are more numerous than Germanic ones. But a dictionary counts rare words like ambulatory as much as common words like walk. In real speech, the Germanic words win easily, because people use them again and again. This has a practical lesson for learners. Vocabulary research shows that the 2,000 most frequent word families cover about 80 percent of the words in ordinary written text, and even more of conversation. Most of that core is Germanic. A learner who masters these short words well, in all their uses, gets more from each hour of study than one who collects rare long words.',
          src: 'Original text written for Towana University (AI-assisted). The coverage figure follows I. S. P. Nation, Learning Vocabulary in Another Language (Cambridge University Press).',
          gloss: [['numerous', '数が多い', 2, 'many'], ['frequent', 'よく出る', 3, 'happening or used often'], ['cover', '占める', 2, 'to include a certain amount of something'], ['practical', '実際に役立つ', 3, 'useful in real life'], ['core', '芯・中心', 3, 'the most important central part'], ['masters', '身につける', 3, 'learns something completely']],
          qs: [
            { q: 'Where do the ten most common English words, such as the, be, of and and, come from?', a: 'Old English, a Germanic language', bad: ['Latin', 'Norman French', 'Greek'], star: 3 },
            { q: 'In a full dictionary, which words are more numerous than Germanic ones?', a: 'Words from French and Latin', bad: ['Words from Japanese', 'Words from Arabic', 'Words from Old Norse'], star: 2 },
            { q: 'About how much of ordinary written text do the 2,000 most frequent English word families cover?', a: 'About 80 percent', bad: ['About 20 percent', 'About 50 percent', 'Almost 100 percent'], star: 3 },
            { q: 'Why do Germanic words dominate real speech even though they are fewer in the dictionary?', a: 'They are the short, common words people use again and again.', bad: ['They are longer and more exact.', 'They are used mainly in law and science.', 'They were added most recently.'], star: 3 }
          ] },
        { id: 'gw3', title: '牛は cow、牛肉は beef', titleT: 'Cow in the field, beef on the table', icon: '🐄', kind: 'read', hook: 'Why is it cow in the field but beef on the plate?',
          text: 'In Walter Scott’s novel Ivanhoe (1819), a jester named Wamba makes a sharp joke. A pig, he says, is called by its Saxon name while it is alive and cared for by Saxon servants. But when it is cooked and served to Norman lords, it becomes pork, a French word. The joke points to something real. After 1066, the English-speaking people raised the animals, and the French-speaking upper class ate them. So the living animals kept their Germanic names, and the meat on the table took French ones: cow and beef (from French boeuf), pig and pork (porc), sheep and mutton (mouton), calf and veal (veau), deer and venison. Historians add that the pattern is not perfect. Some French meat words came later, and English speakers also ate meat. Still, the pairs give a clear picture of the two layers: the Germanic word belongs to the farm and daily work, and the French word belongs to the kitchen of the rich. You can feel the same split in modern restaurant menus, where fancy dishes often use French words.',
          src: 'Original text written for Towana University (AI-assisted), with a short summary of a scene from Ivanhoe by Walter Scott (1819), a public-domain novel.',
          gloss: [['jester', '道化師', 1, 'a man whose job was to make a king or lord laugh'], ['servants', '使用人', 2, 'people who work in someone else’s house'], ['lords', '領主', 2, 'men of high rank who owned land'], ['upper class', '上流階級', 3, 'the richest and most powerful group in a society'], ['pattern', '型・傾向', 3, 'the regular way something happens'], ['fancy', '高級な', 2, 'expensive and decorated']],
          qs: [
            { q: 'Which word for meat comes from French?', a: 'pork', bad: ['pig', 'cow', 'sheep'], star: 3 },
            { q: 'Which pair matches a Germanic animal name with its French meat name?', a: 'sheep → mutton', bad: ['beef → cow', 'pork → swine', 'veal → deer'], star: 3 },
            { q: 'Why did the living animals mostly keep Germanic names?', a: 'English-speaking farmers raised them, while the French-speaking upper class ate the meat.', bad: ['The French had no words for animals.', 'Latin was the language of farms.', 'The animals came from Germany.'], star: 3 },
            { q: 'Which famous novel made the pig-and-pork joke well known?', a: 'Ivanhoe by Walter Scott', bad: ['Hamlet by Shakespeare', 'Frankenstein by Mary Shelley', 'A Christmas Carol by Dickens'], star: 2 }
          ] },
        { id: 'gw4', title: '句動詞：短い動詞＋小さな語', titleT: 'Phrasal verbs: small verbs, big meanings', icon: '🧩', kind: 'read', hook: 'Native speakers rarely say “postpone the meeting”. What do they say instead?',
          text: 'Many learners from East Asia know the word postpone but freeze when a coworker says, “Can we put it off till Friday?” Put off means postpone. It is a phrasal verb: a short Germanic verb plus a small word like up, off, out, in or over. English speakers use phrasal verbs constantly in speech, because they are built from the old core words everyone knows. For many formal Latin verbs there is a plain phrasal partner. Find out means discover. Give up means abandon or quit. Look into means investigate. Come up with means invent or think of. Go on means continue. Set up means establish. The phrasal verb usually sounds friendly and spoken, and the single Latin verb sounds formal and written. Learners often avoid phrasal verbs because the meaning is not always clear from the parts. A good method is to learn them in pairs with the formal verb you already know, and to notice the small word: out often means “to the end” or “into the open”, up often means “completely” or “higher”, and off often means “away”.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['put off', '延期する', 3, 'to move an event to a later time'], ['find out', '知る・調べてわかる', 3, 'to learn a fact that you did not know'], ['give up', 'やめる・あきらめる', 3, 'to stop trying or stop doing something'], ['look into', '調べる', 3, 'to try to find the facts about a problem'], ['come up with', '思いつく', 3, 'to think of an idea or plan'], ['set up', '立ち上げる・用意する', 3, 'to start or arrange something']],
          qs: [
            { q: 'Which phrasal verb means the same as “postpone”?', a: 'put off', bad: ['put on', 'give in', 'look up'], star: 3 },
            { q: 'Which phrasal verb means the same as “investigate”?', a: 'look into', bad: ['look after', 'give up', 'set off'], star: 3 },
            { q: 'Which phrasal verb means the same as “abandon” or “quit”?', a: 'give up', bad: ['find out', 'come up with', 'go on'], star: 3 },
            { q: 'Compared with a single Latin verb, a phrasal verb usually sounds …', a: 'more spoken and friendly', bad: ['more formal and written', 'more technical', 'older and poetic'], star: 2 }
          ] },
        { id: 'gw5', title: 'begin と commence：同じ意味、ちがう温度', titleT: 'Begin or commence: same meaning, different feeling', icon: '🌡️', kind: 'read', hook: 'A wedding invitation says “The ceremony will commence at noon.” Would you say that to a friend?',
          text: 'Begin and commence mean the same thing, but they do not feel the same. Begin is Germanic and plain. Commence came from French and sounds formal, the kind of word you see on an invitation or a legal notice. English is full of such pairs: ask and inquire, help and assist, buy and purchase, end and terminate, need and require, enough and sufficient, get and obtain, show and demonstrate. Sometimes there are even three layers. Kingly is Germanic, royal came from French, and regal came straight from Latin. The same goes for rise, mount and ascend, or ask, question and interrogate: the further up the ladder, the colder and more official the word. Linguists call this difference register. Using the wrong register is a common mistake for learners who studied English mainly through exams, where the formal word is often taught first. “I will purchase a sandwich” is correct but sounds like a robot. If you speak Japanese or Korean, you already know this feeling: hajimeru and kaishi suru, or 시작하다 and 개시하다, mean nearly the same, yet one belongs to daily talk and the other to notices and reports.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['commence', '開始する（かたい）', 2, 'a formal word for begin'], ['inquire', '問い合わせる（かたい）', 2, 'a formal word for ask'], ['purchase', '購入する（かたい）', 3, 'a formal word for buy'], ['sufficient', '十分な（かたい）', 2, 'a formal word for enough'], ['register', '言葉の改まり度', 3, 'how formal or informal your words are'], ['official', '公式の', 3, 'connected with a government or organization; formal']],
          qs: [
            { q: 'Which word is the plain Germanic partner of “commence”?', a: 'begin', bad: ['start up', 'initiate', 'launch'], star: 3 },
            { q: 'Which pair shows a Germanic word with its formal French or Latin partner?', a: 'help → assist', bad: ['assist → aid', 'purchase → acquire', 'inquire → interrogate'], star: 3 },
            { q: 'Kingly, royal and regal form three layers. Which one is Germanic?', a: 'kingly', bad: ['royal', 'regal', 'All three'], star: 2 },
            { q: 'What do linguists call the level of formality of a word?', a: 'Register', bad: ['Accent', 'Grammar', 'Spelling'], star: 3 }
          ] },
        { id: 'gw6', title: 'からだの語：hand と manual', titleT: 'Body words: hand and manual', icon: '✋', kind: 'read', hook: 'Why does a doctor say “cardiac” when everyone else says “heart”?',
          text: 'Almost all the basic words for the human body are Germanic: head, hand, arm, foot, heart, eye, ear, mouth, tooth, nose, bone, blood. You learned them as a child and they never sound formal. But when English speakers want an adjective or a technical word, they often switch to Latin or Greek. Hand gives you nothing new, but Latin manus gives manual and manicure. Heart is plain, but doctors talk about cardiac problems, from Greek kardia through Latin. Foot is everyday, yet a bicycle has pedals and a foot doctor is a podiatrist. Tooth becomes dental, mouth becomes oral, nose becomes nasal, eye becomes ocular or optical, and head becomes capital, the “head” city of a country. This is why medical English can feel like a different language: a doctor may tell you that you have a nasal problem and need an oral medicine, which simply means a nose problem and medicine you take by mouth. Knowing the pairs helps in two ways. You can guess formal words from the plain ones, and you can explain formal words to others in plain English.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['adjective', '形容詞', 3, 'a word that describes a noun, like big or nasal'], ['technical', '専門的な', 3, 'used by experts in a special field'], ['manual', '手の・手でする', 3, 'done with the hands'], ['cardiac', '心臓の', 2, 'connected with the heart'], ['dental', '歯の', 3, 'connected with the teeth'], ['oral', '口の・口から', 2, 'connected with the mouth']],
          qs: [
            { q: 'What does “cardiac” refer to?', a: 'The heart', bad: ['The hand', 'The head', 'The teeth'], star: 3 },
            { q: 'Which word comes from the Latin word for “hand”?', a: 'manual', bad: ['pedal', 'dental', 'capital'], star: 3 },
            { q: 'A doctor prescribes an “oral” medicine. How do you take it?', a: 'By mouth', bad: ['Through the nose', 'On the skin', 'Through the eyes'], star: 3 },
            { q: 'Which pair matches a plain body word with its formal adjective?', a: 'nose → nasal', bad: ['foot → dental', 'eye → cardiac', 'mouth → manual'], star: 2 }
          ] },
        { id: 'gw7', title: '家族と家：ドイツ語・オランダ語のいとこ', titleT: 'Home and family: words with German cousins', icon: '🏠', kind: 'read', hook: 'A German says “Mutter”, a Dutch person says “moeder”. Can you guess the English word?',
          text: 'The words of home and family are some of the oldest in English, and you can still see their cousins in German and Dutch. Mother is Mutter in German and moeder in Dutch. Father is Vater and vader. Brother is Bruder and broer. House is Haus and huis. Bread is Brot and brood. Water is Wasser and water. Even simple verbs match: English drink, German trinken, Dutch drinken. These are cognates: words in related languages that grew from the same older word. English kept these home words because no conqueror could replace the language people used at the kitchen table. The French layer added formal partners for some of them: paternal and maternal for father and mother, domestic and residence for home and house, fraternal for brother. But you will rarely hear a child say “my maternal parent”. For learners, cognates are a gift. If you later study German or Dutch, hundreds of everyday words will already feel familiar. And if you know a few German words today, you can sometimes guess an English word you have never seen.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['cousins', 'いとこ・親戚にあたるもの', 2, 'here: words in other languages that are related'], ['cognates', '同じ語源の語', 3, 'words in different languages that come from the same older word'], ['related', '親戚関係の', 3, 'connected, coming from the same family'], ['conqueror', '征服者', 2, 'a person or army that takes control of another country'], ['maternal', '母の（かたい）', 2, 'a formal word meaning of a mother'], ['familiar', 'なじみのある', 3, 'known to you because you have seen it before']],
          qs: [
            { q: 'German “Haus” and English “house” come from the same older word. What are such words called?', a: 'Cognates', bad: ['Synonyms', 'Loanwords from French', 'Phrasal verbs'], star: 3 },
            { q: 'Which language is most closely related to English?', a: 'Dutch', bad: ['French', 'Italian', 'Finnish'], star: 3 },
            { q: 'Which word is the formal French or Latin partner of “mother”?', a: 'maternal', bad: ['motherly', 'mom', 'mummy'], star: 2 },
            { q: 'German “Brot” matches which English word?', a: 'bread', bad: ['brother', 'broad', 'brown'], star: 2 }
          ] },
        { id: 'gw8', title: '不規則動詞はゲルマン語の名残り', titleT: 'Why the most common verbs are irregular', icon: '🔁', kind: 'read', hook: 'Why is it “sing, sang, sung” but “walk, walked, walked”?',
          text: 'Students often complain that English irregular verbs make no sense. In fact, most of them follow an old Germanic system. In Old English, many verbs showed the past not with an ending but by changing the vowel inside the word: sing, sang, sung; drink, drank, drunk; ride, rode, ridden; give, gave, given. Linguists call these strong verbs. Other verbs, called weak verbs, simply added an ending, which became our -ed. Over the centuries many strong verbs became weak. People once said “help, holp” and “climb, clomb”, but now we say helped and climbed. New verbs always join the weak group: texted, googled, emailed. So why do any strong verbs survive? Because people use them so often that every child hears them thousands of times: be, have, do, say, go, get, make, know, take, see, come, think, give. Rare verbs drift to the regular pattern; very common verbs keep their old forms. That is why the irregular list is short (fewer than 200 verbs in modern English) but those few verbs fill a huge share of everyday sentences. Learn them as families with the same vowel pattern, not as a random list.',
          src: 'Original text written for Towana University (AI-assisted), based on standard descriptions of English verb history.',
          gloss: [['irregular', '不規則な', 3, 'not following the usual rule'], ['vowel', '母音', 3, 'a sound like a, e, i, o or u'], ['strong verbs', '強変化動詞', 2, 'Germanic verbs that change their vowel for the past, like sing, sang'], ['ending', '語尾', 3, 'the last part added to a word, like -ed'], ['drift', 'だんだん移る', 2, 'to move slowly, without a plan'], ['share', '割合', 3, 'a part of a total amount']],
          qs: [
            { q: 'How does a Germanic “strong verb” form its past tense?', a: 'By changing the vowel inside the word', bad: ['By adding -ed', 'By adding a helper verb', 'It has no past tense'], star: 3 },
            { q: 'Which verb is a strong verb?', a: 'drink (drank, drunk)', bad: ['walk (walked)', 'text (texted)', 'help (helped)'], star: 3 },
            { q: 'Why have the most common verbs stayed irregular?', a: 'They are used so often that people keep hearing the old forms.', bad: ['They were borrowed from French.', 'Dictionaries forbid changing them.', 'They are new words.'], star: 3 },
            { q: 'A brand-new verb like “to google” forms its past tense how?', a: 'With -ed: googled', bad: ['With a vowel change: goggle', 'With no change: google', 'With -en: googlen'], star: 2 }
          ] },
        { id: 'gw9', title: '語を組み立てる：sunrise、homework、kindness', titleT: 'Building words the Germanic way', icon: '🧱', kind: 'read', hook: 'You know “home” and “work”. Do you know how many words you can build from them?',
          text: 'Germanic languages love to build new words from old ones. The simplest way is a compound: put two words together. Sun and rise make sunrise. Home and work make homework. Hand and book make handbook. Day and dream make daydream. German takes this further and builds very long words, but English does it too, often with a space or hyphen: bus stop, toothbrush, eye-opener. The second tool is a set of old Germanic endings and beginnings. -ness turns an adjective into a noun: kind, kindness; dark, darkness. -ful and -less mean “with” and “without”: careful, careless; hopeful, hopeless. -ship and -hood make ideas of a group or state: friendship, childhood, neighborhood. un- means “not”: unkind, unclear. over- and under- mean “too much” and “too little”: overwork, underpaid. Compare these with Latin endings like -tion and -ity, which usually join Latin roots: information, ability. Germanic word-building is a powerful shortcut for learners. If you know a few hundred core words and these simple parts, you can understand, and even create, thousands of words without memorizing each one.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['compound', '複合語', 3, 'a word made from two or more words, like sunrise'], ['daydream', '空想', 2, 'pleasant thoughts that take your mind away from what you are doing'], ['hyphen', 'ハイフン', 2, 'the short line (-) between parts of a word'], ['careless', '不注意な', 3, 'not taking enough care'], ['neighborhood', '近所・地域', 3, 'the area around your home'], ['shortcut', '近道', 3, 'a quicker way to do something']],
          qs: [
            { q: 'What is a compound word?', a: 'A word made by joining two words, like sunrise', bad: ['A word borrowed from Latin', 'A word with an irregular past', 'A very short word'], star: 3 },
            { q: 'What does the Germanic ending -less mean?', a: 'Without', bad: ['With', 'Again', 'Before'], star: 3 },
            { q: 'Which ending turns the adjective “kind” into a noun?', a: '-ness (kindness)', bad: ['-ful (kindful)', '-ly (kindly)', '-er (kinder)'], star: 3 },
            { q: 'Which word is built with Germanic parts?', a: 'friendship', bad: ['information', 'ability', 'construction'], star: 2 }
          ] },
        { id: 'gw10', title: '短い語の力：チャーチルとオーウェル', titleT: 'The power of short words', icon: '🎙️', kind: 'read', hook: 'One of the most famous speeches in English uses almost only Germanic words. Why does it work?',
          text: 'On 4 June 1940, with German armies sweeping across France, Winston Churchill gave a speech to the British Parliament. Its most famous passage repeats “we shall fight” on the beaches, on the landing grounds, in the fields, in the streets and in the hills. Language historians like to point out that nearly every word in that passage is Germanic. The great exception comes at the very end: “we shall never surrender”. Surrender is French. Whether or not Churchill planned it, the plain words make the passage feel solid and close to ordinary people, and the one foreign word stands out as the thing the British would refuse to do. Six years later, George Orwell gave writers a famous rule: “Never use a long word where a short one will do.” He believed that long, Latin-heavy phrases often hide unclear thinking. Modern plain-language guides for governments and businesses say much the same. Short Germanic words are faster to read, easier to understand, and harder to hide behind. That does not make Latin words bad. It means that when you want to move or persuade people, the old core of English is often your strongest tool.',
          src: 'Original text written for Towana University (AI-assisted). Short quotes from Winston Churchill’s speech of 4 June 1940 and George Orwell’s essay “Politics and the English Language” (1946).',
          gloss: [['passage', '一節', 3, 'a short part of a speech or text'], ['exception', '例外', 3, 'something that does not follow the rule'], ['surrender', '降伏する', 3, 'to stop fighting and accept that you have lost'], ['solid', 'しっかりした', 2, 'strong and steady'], ['persuade', '説得する', 3, 'to make someone agree or believe something'], ['plain', '平易な', 3, 'simple and easy to understand']],
          qs: [
            { q: 'In Churchill’s “We shall fight on the beaches” passage, which key word is French, not Germanic?', a: 'surrender', bad: ['fight', 'beaches', 'hills'], star: 3 },
            { q: 'Which writer gave the rule “Never use a long word where a short one will do”?', a: 'George Orwell', bad: ['William Shakespeare', 'Charles Dickens', 'Walter Scott'], star: 3 },
            { q: 'What do plain-language guides recommend for government and business writing?', a: 'Short, common words and clear sentences', bad: ['As many Latin words as possible', 'Long sentences to sound official', 'Technical terms in every line'], star: 3 },
            { q: 'Why can short Germanic words be more persuasive in a speech?', a: 'They are quick to understand and feel close to ordinary people.', bad: ['They sound more scientific.', 'They are always longer.', 'They come from the law courts.'], star: 2 }
          ] },
        { id: 'gw11', title: 'father と pater：音のきまり', titleT: 'Father and pater: a sound rule', icon: '🔊', kind: 'read', hook: 'Latin says “pater”, English says “father”. Is that a coincidence?',
          text: 'In 1822, the German scholar Jacob Grimm, one of the Brothers Grimm who collected fairy tales, described a pattern that linguists still teach. Long ago, the Germanic languages changed some consonants in a regular way, while Latin and Greek kept the older sounds. Where Latin has p, English often has f: Latin pater, English father; Latin pes, pedis, English foot; Latin piscis, English fish. Where Latin has k (written c), English often has h: Latin cornu, English horn; Latin centum, English hundred; Latin cor, cordis, English heart. Where Latin has t, English often has th: Latin tres, English three; Latin tu, English thou, the old word for you. This pattern is called Grimm’s law. It explains why English is full of hidden pairs. The plain Germanic word and the formal Latin word are often the same ancient word in two forms. Paternal and father, pedal and foot, cordial and heart, century and hundred: you have been learning the same roots twice. Once you see the pattern, many formal Latin words become easier to remember, because you can connect them to a core word you already know.',
          src: 'Original text written for Towana University (AI-assisted), based on standard accounts of Grimm’s law.',
          gloss: [['scholar', '学者', 3, 'a person who studies a subject deeply'], ['consonants', '子音', 3, 'speech sounds like p, t, k, f, h'], ['regular', '規則的な', 3, 'following a rule or pattern'], ['ancient', '大昔の', 3, 'very, very old'], ['hidden', '隠れた', 3, 'not easy to see'], ['cordial', '心からの', 1, 'friendly and warm']],
          qs: [
            { q: 'What is Grimm’s law about?', a: 'Regular sound changes in the Germanic languages', bad: ['How to collect fairy tales', 'The rules of Latin grammar', 'English spelling reform'], star: 3 },
            { q: 'Following Grimm’s law, Latin “p” often matches which English sound?', a: 'f, as in pater → father', bad: ['b, as in pater → bather', 'k, as in pater → cater', 'It never changes'], star: 3 },
            { q: 'Latin “centum” (hundred) gives “century”. Which plain English word is its Germanic twin?', a: 'hundred', bad: ['cent', 'thousand', 'count'], star: 2 },
            { q: 'Which pair is one ancient word in a Latin form and a Germanic form?', a: 'pedal and foot', bad: ['pedal and pedestrian', 'foot and football', 'pedal and bicycle'], star: 3 }
          ] },
        { id: 'gw12', title: 'they はバイキングのことば', titleT: 'The word “they” came from the Vikings', icon: '⛵', kind: 'read', hook: 'One of the ten most common English words was brought by Viking settlers. Which one?',
          text: 'Long before the Normans, another group changed English: the Vikings. From the late 700s, Norse raiders from Scandinavia attacked Britain, and later many settled in the north and east of England, an area called the Danelaw. Their language, Old Norse, was a Germanic cousin of Old English, so the two groups could partly understand each other. They lived side by side as farmers and neighbors, and English borrowed everyday words, not fancy ones. Sky, egg, skin, knife, window, husband, take, get, give, die, ill, ugly and law all came from Norse. Window means “wind eye”, a hole in the wall for air. Most surprising, English took the pronouns they, them and their from Norse, replacing the old English forms. Borrowing pronouns is very rare in any language, which shows how closely the two peoples lived. Many words with sk-, like sky and skirt, are Norse; the Old English sound became sh-, as in shirt. So skirt and shirt are really the same word, borrowed twice. Norse words are part of the core layer: short, common and friendly, unlike the formal French words that came later.',
          src: 'Original text written for Towana University (AI-assisted), based on standard histories of the English language.',
          gloss: [['raiders', '襲撃者', 2, 'people who attack a place to steal things'], ['settled', '住みついた', 3, 'started to live in a place for a long time'], ['borrowed', '借りた・取り入れた', 3, 'took a word from another language'], ['pronouns', '代名詞', 3, 'words like he, she, they and them'], ['replacing', '取って代わる', 3, 'taking the place of something'], ['side by side', '並んで・隣り合って', 2, 'next to each other']],
          qs: [
            { q: 'Which common English pronouns came from Old Norse?', a: 'they, them, their', bad: ['he, him, his', 'I, me, my', 'we, us, our'], star: 3 },
            { q: 'What was the area of Viking settlement in England called?', a: 'The Danelaw', bad: ['Normandy', 'Wessex', 'The Highlands'], star: 2 },
            { q: 'What did the word “window” originally mean in Old Norse?', a: 'Wind eye', bad: ['Glass door', 'House light', 'Sky hole'], star: 2 },
            { q: 'Why were Norse borrowings everyday words rather than formal ones?', a: 'Vikings and English people lived together as farmers and neighbors.', bad: ['The Vikings ruled the law courts.', 'Norse was the language of the church.', 'The words came through French.'], star: 3 }
          ] },
        { id: 'gw13', title: '仕事の英語も芯の語で', titleT: 'Core words at work', icon: '💼', kind: 'read', hook: '“I will investigate the issue and contact you subsequently.” How would a colleague really say it?',
          text: 'Many learners think business English means long Latin words. Real office talk often sounds different. In meetings and messages, people lean on short Germanic verbs with small words. “Let’s set up a meeting” instead of “let’s arrange a meeting.” “I’ll look into it” instead of “I will investigate the matter.” “Can you find out the price?” instead of “Can you determine the price?” “I’ll follow up next week” instead of “I will pursue this next week.” “Let’s go over the numbers” instead of “Let’s review the figures.” “She brought up a good point” instead of “She raised a valid issue.” “We need to back up our plan with data” instead of “support our proposal with evidence.” Formal words still matter. Contracts, reports and official letters use them, and you need to understand them when you read. But in speech, chat and friendly emails, the core verbs sound warmer and more natural, and they are what you will hear. A good habit is to keep both: when you learn a formal verb at work, ask what a colleague would say out loud, and when you hear a phrasal verb in a meeting, note its formal partner for writing.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['lean on', '頼る', 2, 'to depend on something'], ['follow up', 'あとで確認する・続けて対応する', 3, 'to check or act again later'], ['go over', 'ざっと見直す', 3, 'to look at something carefully again'], ['bring up', '（話題を）出す', 3, 'to start talking about a subject'], ['back up', '裏づける・支える', 3, 'to support with facts or help'], ['contracts', '契約書', 3, 'official written agreements']],
          qs: [
            { q: 'In everyday office talk, which phrasal verb means “review”?', a: 'go over', bad: ['go off', 'give in', 'take off'], star: 3 },
            { q: 'Which phrasal verb means “raise a topic in a meeting”?', a: 'bring up', bad: ['bring down', 'look up', 'set off'], star: 3 },
            { q: 'Which is the natural spoken way to say “I will investigate the matter”?', a: 'I’ll look into it.', bad: ['I’ll look after it.', 'I’ll give it up.', 'I’ll put it off.'], star: 3 },
            { q: 'Where are formal Latin and French words most expected?', a: 'In contracts, reports and official letters', bad: ['In chats with friends', 'In children’s stories', 'In quick spoken meetings'], star: 2 }
          ] },
        { id: 'gw14', title: '2つの層を使い分ける', titleT: 'Using both layers well', icon: '⚖️', kind: 'read', hook: 'Is it better to learn 10,000 words, or 2,000 words very well?',
          text: 'You now know the shape of English: a strong Germanic core and a large formal layer from French and Latin on top. How should a learner use this? First, put the core first. The most frequent couple of thousand words, mostly Germanic, do most of the work in any conversation or article. Learn them deeply: their phrasal verbs, their irregular forms, their compounds and their common phrases. A learner who can use get, take, make, put, go and come in twenty ways each will understand far more real English than one who memorized long word lists for an exam. Second, learn the formal layer in pairs. When you meet commence, link it to begin; when you meet purchase, link it to buy. The pair tells you both the meaning and the register. Third, choose the layer for the situation. In speech, chat and stories, prefer the core. In contracts, academic papers and official notices, the formal layer is normal and expected. Finally, use what you already know. Japanese and Korean speakers live with the same double system every day. The skill of feeling when a word is too stiff or too casual is one you already have; now you can use it in English too.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['deeply', '深く', 3, 'very well, in many ways'], ['memorized', '暗記した', 3, 'learned by heart'], ['situation', '場面', 3, 'what is happening at a time and place'], ['academic', '学術的な', 3, 'connected with university study'], ['stiff', 'かたい・ぎこちない', 2, 'too formal; not relaxed'], ['casual', 'くだけた', 3, 'relaxed and informal']],
          qs: [
            { q: 'For a learner, which step gives the biggest return first?', a: 'Learning the most frequent core words deeply', bad: ['Memorizing rare academic words', 'Learning Latin grammar', 'Studying Old English texts'], star: 3 },
            { q: 'Why is it useful to learn formal words in pairs with core words (commence – begin)?', a: 'The pair shows both the meaning and the level of formality.', bad: ['It makes the formal word shorter.', 'It changes the spelling.', 'It turns the word into a phrasal verb.'], star: 3 },
            { q: 'In which situation is the formal Latin and French layer most normal?', a: 'Writing an academic paper', bad: ['Chatting with a close friend', 'Telling a bedtime story', 'Cheering at a football game'], star: 3 },
            { q: 'Which sentence uses the core layer in a natural spoken way?', a: 'Let’s get started.', bad: ['Let us commence the proceedings.', 'Let us initiate the activity.', 'Let us inaugurate the session.'], star: 2 }
          ] }
      ] },
      // 補講：語彙の2つの層を見分ける（2026-12-06 ひびき「語彙としてゲルマン語派生とラテン語派生を理解できる講座が必要」）
      // ENG 250 は芯（ゲルマン語）を身につける科目。こちらは見分け方（長さ・語尾・つづり・強勢）と、上の層の中身（フランス語・ラテン語・ギリシャ語）と、使い分け。目標がちがうので新しい番号
      { id: 'lyr', code: 'ENG 251', title: '補講：語彙の2つの層（ゲルマン語とラテン語を見分ける）', titleT: 'Bridge: Two layers of English words', descT: 'Is “table” Germanic or Latin? What about “beautiful”? Learn four clues that tell you where a word came from, see the French, Latin and Greek waves inside the formal layer, and use both layers on purpose, the way you already use wago and kango.', credits: 3, cat: 'maj', bridge: true, cefr: 'B1', goals: [['Tell a word’s layer from its length, endings, spelling and stress', ['ly2', 'ly3', 'ly4', 'ly5', 'ly13'], ['c']], ['Explain the French, Latin and Greek waves in the formal layer', ['ly1', 'ly6', 'ly7', 'ly8'], ['c']], ['Connect plain words with their Latin and Greek partners to read academic English', ['ly9', 'ly10', 'ly11', 'ly12'], ['c']], ['Rewrite a message in the right layer for the reader', ['ly10', 'ly14'], ['c']], ['Know the key words', ['ly1', 'ly2', 'ly3', 'ly4', 'ly5', 'ly6', 'ly7', 'ly8', 'ly9', 'ly10', 'ly11', 'ly12', 'ly13', 'ly14'], ['w']]], units: [
        { id: 'ly1', title: '英語の語彙の地図', titleT: 'A map of English words', icon: '🗺️', kind: 'read', hook: 'More than half of the words in an English dictionary came from just two languages. Which two?',
          text: 'In 1973, two German scholars, Thomas Finkenstaedt and Dieter Wolff, counted the origins of about 80,000 words in the Shorter Oxford English Dictionary. Their result is still quoted today. About 28 percent of the words came from Latin and about 28 percent from French. About 25 percent came from the Germanic family: Old English, Old Norse and Dutch. About 5 percent came from Greek, and the rest from many other languages or from unknown sources. So by dictionary count, English looks more like a Romance language than a Germanic one. But a dictionary is not a conversation. As you learned if you took ENG 250, the words people use most are Germanic. The picture that helps most is two layers. The bottom layer is Germanic: short, old and used every minute. The top layer is French, Latin and Greek: larger, more formal and used more in writing, law, science and business. In this course you will learn to see which layer a word belongs to, what is inside the top layer, and how to move between the two on purpose.',
          src: 'Original text written for Towana University (AI-assisted), based on Finkenstaedt and Wolff, Ordered Profusion (1973).',
          gloss: [['origins', '起源', 3, 'where something comes from'], ['scholars', '学者', 2, 'people who study a subject deeply'], ['quoted', '引用される', 2, 'repeated from what someone said or wrote'], ['Romance language', 'ロマンス語（ラテン語から生まれた言語）', 2, 'a language that grew from Latin, like French or Spanish'], ['layer', '層', 3, 'one level lying on top of another'], ['on purpose', 'わざと・意図して', 3, 'because you choose to, not by chance']],
          qs: [
            { q: 'In the 1973 dictionary study, which two sources gave the most English words?', a: 'Latin and French', bad: ['Old English and Old Norse', 'Greek and Dutch', 'German and Spanish'], star: 3 },
            { q: 'About what share of dictionary words came from the Germanic family in that study?', a: 'About a quarter', bad: ['Almost all', 'About three quarters', 'Less than one percent'], star: 2 },
            { q: 'Why can English look “Romance” in a dictionary but feel Germanic in conversation?', a: 'Dictionaries count rare words equally, but the most used words are Germanic.', bad: ['Conversation uses only Latin words.', 'Dictionaries leave out French words.', 'Germanic words are longer.'], star: 3 },
            { q: 'Which three languages make up most of the formal top layer of English?', a: 'French, Latin and Greek', bad: ['Old English, Old Norse and Dutch', 'German, Dutch and Danish', 'Spanish, Italian and Arabic'], star: 3 }
          ] },
        { id: 'ly2', title: '手がかり1：長さ', titleT: 'Clue 1: Length', icon: '📏', kind: 'read', hook: 'Count the syllables. Can that tell you where a word came from?',
          text: 'The fastest clue is length. Most Germanic words that people use daily have one or two syllables: go, eat, house, help, water, open, answer. Old English lost many of its word endings over the centuries, so its words wore down to short forms. Latin words, by contrast, usually came into English with their prefixes and endings attached, so they often have three or more syllables: information, community, responsible, investigation. Compare the pairs: buy and purchase, end and terminate, help and assistance, ask and inquiry. In each case the shorter word is the Germanic one. This clue is a good bet, not a law. Some French words became very short after centuries of use in speech: face, pay, fine, use, try, change. And Germanic words can grow long through compounds and endings: understanding, neighborhood, overwhelming. So use length as the first test, and then check the other clues you will learn next: endings, spelling and stress. When two or more clues point the same way, you can be fairly sure.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['syllables', '音節', 3, 'parts of a word with one vowel sound'], ['wore down', 'すり減った', 2, 'became smaller from long use'], ['by contrast', 'それに対して', 3, 'used to show a difference'], ['attached', 'ついた', 3, 'joined to something'], ['a good bet', 'たいてい当たる手', 2, 'something likely to be right'], ['fairly sure', 'かなり確か', 3, 'quite certain']],
          qs: [
            { q: 'Which word is most likely Germanic, judging by length alone?', a: 'help', bad: ['assistance', 'responsible', 'investigation'], star: 3 },
            { q: 'Why are many everyday Germanic words so short?', a: 'Old English lost many word endings over time.', bad: ['Latin removed their endings.', 'Printers cut them to save space.', 'They were always one letter long.'], star: 2 },
            { q: 'Which short word is actually from French, not Germanic?', a: 'face', bad: ['eat', 'house', 'go'], star: 3 },
            { q: 'What should you do when the length clue is unclear?', a: 'Check other clues such as endings, spelling and stress.', bad: ['Decide the word is Greek.', 'Count the letters instead.', 'Ignore the word.'], star: 2 }
          ] },
        { id: 'ly3', title: '手がかり2：語尾', titleT: 'Clue 2: Endings', icon: '🔚', kind: 'read', hook: 'Kindness and kindliness are Germanic. Generosity is not. The ending tells you why.',
          text: 'Word endings, called suffixes, are one of the best clues, because each layer brought its own set. Germanic endings include -ness, -ship, -hood, -dom, -ful, -less, -ly, -en and -some: darkness, friendship, childhood, freedom, careful, homeless, quickly, wooden, lonesome. Latin endings, many of them through French, include -tion, -sion, -ity, -ment, -ance, -ence, -ous, -al, -ive and -ible: nation, decision, ability, payment, distance, silence, famous, natural, active, possible. Greek endings include -ology, -ism, -ist, -ize, -ic and -sis: biology, tourism, artist, organize, magic, crisis. The same idea often appears with endings from both layers. Kind gives kindness; the Latin-based partner is generosity. Free gives freedom; the Latin partner is liberty. Child gives childhood; the Latin partner is infancy. Notice that a Germanic ending usually sits on a whole English word you can see, like kind or free, while a Latin ending usually sits on a root that is not an English word alone, like gener- or liber-. That difference is itself a clue.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['suffixes', '接尾辞', 3, 'parts added to the end of a word'], ['generosity', '気前のよさ', 2, 'being kind in giving'], ['liberty', '自由', 2, 'freedom, especially political freedom'], ['infancy', '幼年期', 2, 'the time when you are a baby'], ['root', '語根', 3, 'the main part of a word that carries meaning'], ['sits on', '〜につく', 2, 'is joined to']],
          qs: [
            { q: 'Which group shows Germanic endings?', a: '-ness, -ship, -hood, -ful', bad: ['-tion, -ity, -ous, -ive', '-ology, -ism, -sis, -ic', '-ance, -ence, -ment, -al'], star: 3 },
            { q: 'Which word has a Latin-based ending?', a: 'ability', bad: ['freedom', 'careful', 'childhood'], star: 3 },
            { q: 'Which pair shows the same idea with a Germanic and a Latin-based ending?', a: 'freedom and liberty', bad: ['friendship and hardship', 'biology and geology', 'nation and decision'], star: 3 },
            { q: 'A Germanic ending usually attaches to …', a: 'a whole English word, like kind in kindness', bad: ['a Latin root that is not a word alone', 'a Greek number', 'a French article'], star: 2 }
          ] },
        { id: 'ly4', title: '手がかり3：つづり', titleT: 'Clue 3: Spelling', icon: '🔤', kind: 'read', hook: 'Why is “phone” spelled with ph, but “fun” with f?',
          text: 'Spelling keeps fingerprints of a word’s history. Greek words often show ph for the f sound, ch for the k sound, rh, ps at the start, and y inside the word: photo, chaos, rhythm, psychology, system. These spellings were kept because Latin writers copied Greek words letter by letter. French words often show qu, -que, -eau, -ette, -age with a soft g, and ch for the sh sound: quality, unique, bureau, cigarette, garage, machine, chef. Latin words often show clusters like -ct- and -pt-, and double consonants made when a prefix joined a root: act, adopt, accept, collect, illegal, immense. Germanic words show other fingerprints: kn- and wr- with silent letters, gh and -ight, th, and w at the start: knee, write, laugh, night, think, word. These old spellings once matched real sounds that English later lost. Spelling clues are strong for Greek and French words and a little weaker for Latin and Germanic ones, because centuries of change have mixed some patterns. Still, a ph or a kn tells you a lot at a glance.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['fingerprints', '指紋・あと', 2, 'marks that show who or what was there'], ['letter by letter', '1文字ずつ', 3, 'one letter at a time'], ['clusters', '連なり', 2, 'groups of things close together'], ['silent', '発音しない', 3, 'written but not spoken'], ['at a glance', 'ひと目で', 3, 'with one quick look'], ['patterns', '型・パターン', 3, 'ways that repeat']],
          qs: [
            { q: 'Which spelling is a typical sign of a Greek word?', a: 'ph for the f sound, as in photo', bad: ['kn at the start, as in knee', '-eau at the end, as in bureau', '-ight, as in night'], star: 3 },
            { q: 'Which word shows typical French spelling?', a: 'unique', bad: ['knight', 'rhythm', 'wrist'], star: 3 },
            { q: 'Silent letters at the start, as in knee and write, are a sign of which layer?', a: 'Germanic', bad: ['Greek', 'French', 'Latin'], star: 3 },
            { q: 'Why do Greek words in English keep spellings like ph and ch?', a: 'Latin writers copied Greek words letter by letter.', bad: ['English speakers say every Greek sound.', 'French printers invented them.', 'They were added in the 20th century.'], star: 2 }
          ] },
        { id: 'ly5', title: '手がかり4：強勢', titleT: 'Clue 4: Stress', icon: '🎵', kind: 'read', hook: 'PHOtograph, phoTOgraphy, photoGRAPHic. Why does the stress jump?',
          text: 'The fourth clue is where the stress falls. Germanic words usually put the stress on the root, and it stays there when you add endings: KIND, KINDness, unKIND; FRIEND, FRIENDly, FRIENDship. Words from Latin, French and Greek behave differently. Their stress often moves when the ending changes: PHOtograph, phoTOgraphy, photoGRAPHic; ECOnomy, ecoNOmic; CAnada, caNAdian. Some endings even pull the stress to a fixed place. Words ending in -tion and -sion take the stress on the syllable just before the ending: inforMAtion, deCIsion. Words ending in -ic do the same: draMAtic, scienTIFic. Words ending in -ity put it two syllables before the end: aBIlity, uniVERsity. This matters for listening as well as for history. When an English speaker says a long word with the stress in the wrong place, native listeners often fail to recognize it, even if every sound is correct. So the stress rules of the Latin layer are not only a clue to origin; they are a tool for being understood.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['stress', '強勢・アクセント', 3, 'saying one part of a word more strongly'], ['root', '語根', 3, 'the main part of a word'], ['behave', 'ふるまう', 2, 'act in a certain way'], ['fixed', '決まった', 3, 'not changing'], ['recognize', 'それとわかる', 3, 'to know something when you hear or see it'], ['origin', '起源', 3, 'where something comes from']],
          qs: [
            { q: 'In Germanic words like kind and kindness, the stress usually …', a: 'stays on the root', bad: ['moves to the ending', 'falls on the last syllable', 'changes every time'], star: 3 },
            { q: 'Where is the stress in “information”?', a: 'On MA, just before -tion', bad: ['On IN, the first syllable', 'On FOR, the second syllable', 'On TION, the last syllable'], star: 3 },
            { q: 'Which word follows the -ity rule, with stress two syllables before the end?', a: 'aBIlity', bad: ['ABility', 'abiLIty', 'abiliTY'], star: 2 },
            { q: 'Why do stress rules matter for learners?', a: 'Wrong stress can stop listeners from recognizing a word.', bad: ['Stress changes the spelling.', 'Stress shows a word is Greek.', 'Native speakers never use stress.'], star: 3 }
          ] },
        { id: 'ly6', title: 'ラテン語は3つの波で来た', titleT: 'Latin came in three waves', icon: '🌊', kind: 'read', hook: 'Wine, street and cheese are Latin too. They just came very early.',
          text: 'Latin did not enter English all at once. It came in three main waves. The first wave came early, through trade with the Roman Empire and later through the church, which arrived in England around 600. Words from this time became so ordinary that they no longer feel foreign: wine, street, cheese, butter, school, candle, priest. The second wave was French, after the Norman Conquest of 1066. French itself grew from Latin, so thousands of Latin roots came in a French form, carrying the language of power: government, court, justice, army, fashion, dinner. The third wave was the Renaissance, roughly 1500 to 1650, when scholars borrowed directly from written Latin and Greek to talk about science, medicine and ideas: educate, exist, area, atmosphere, skeleton. Some writers of the time attacked these new learned words as “inkhorn terms”, showy words smelling of the scholar’s ink. Many inkhorn terms died, but many survived and are now normal in academic English. Knowing the waves explains why some Latin words feel homely and others feel bookish.',
          src: 'Original text written for Towana University (AI-assisted), based on standard histories of the English language.',
          gloss: [['waves', '波', 3, 'groups that come one after another'], ['Renaissance', 'ルネサンス', 2, 'the period of new learning in Europe, about 1300–1650'], ['borrowed', '借りた', 3, 'took a word from another language'], ['inkhorn terms', 'インク壺語（気取った学者ことば）', 1, 'showy learned words criticized in the 1500s'], ['homely', '身近な', 2, 'simple and familiar'], ['bookish', '本くさい・かたい', 2, 'sounding like it comes from books']],
          qs: [
            { q: 'Which words came in the earliest wave of Latin?', a: 'wine, street, cheese', bad: ['government, justice, army', 'atmosphere, skeleton, exist', 'biology, telephone, psychology'], star: 3 },
            { q: 'In the second wave, Latin roots came in which form?', a: 'French, after the Norman Conquest', bad: ['Greek, through science', 'Old Norse, through the Vikings', 'Spanish, through trade'], star: 3 },
            { q: 'When did scholars borrow many words directly from written Latin and Greek?', a: 'During the Renaissance, about 1500 to 1650', bad: ['Around 600, with the church', 'In 1066, with the Normans', 'In the 20th century, with computers'], star: 2 },
            { q: 'What were “inkhorn terms”?', a: 'Learned words borrowed from Latin, criticized as showy', bad: ['Words for writing tools', 'Old Germanic farm words', 'French words for food'], star: 2 }
          ] },
        { id: 'ly7', title: '同じラテン語の双子：loyal と legal', titleT: 'Latin twins: loyal and legal', icon: '👯', kind: 'read', hook: 'Loyal and legal come from the same Latin word. Why do they look so different?',
          text: 'Some Latin words entered English twice: once through French, worn down by centuries of speech, and once directly from written Latin, looking much closer to the original. Linguists call such pairs doublets. Latin legalis, “of the law”, gave French loyal and later the direct borrowing legal. Latin regalis, “of the king”, gave royal through French and regal straight from Latin. Latin fragilis gave frail and fragile. Securus gave sure and secure. Pauper gave poor and pauper. Computare gave count and compute. Strictus gave strait, as in a narrow sea passage, and strict. In each pair the French form is usually shorter and more everyday, and the Latin form is longer, more formal or more technical. The meanings have also drifted apart. Loyal now describes faithful people, while legal describes what the law allows. Count is something children do, while compute belongs to machines and mathematics. Doublets show that the top layer itself has two levels: older French forms that feel natural, and newer Latin forms that feel learned.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['doublets', '二重語（同じ語源の2語）', 1, 'two words from the same source that came by different paths'], ['borrowing', '借用語', 2, 'a word taken from another language'], ['passage', '通り道', 2, 'a narrow way through'], ['drifted apart', '離れていった', 2, 'slowly became different'], ['faithful', '忠実な', 2, 'staying loyal to someone'], ['learned', '学問的な', 2, 'showing much study; scholarly']],
          qs: [
            { q: 'What is a doublet in this lesson?', a: 'Two English words from the same Latin word that came by different paths', bad: ['A word with two meanings', 'Two words that rhyme', 'A Germanic word and its Greek opposite'], star: 3 },
            { q: 'Which word in the pair royal and regal came through French?', a: 'royal', bad: ['regal', 'Both came directly from Latin', 'Neither; both are Germanic'], star: 3 },
            { q: 'Which pair is a French–Latin doublet?', a: 'frail and fragile', bad: ['buy and purchase', 'kind and generous', 'house and home'], star: 3 },
            { q: 'In a doublet, the form taken straight from written Latin usually sounds …', a: 'longer and more formal or technical', bad: ['shorter and more casual', 'older and more poetic', 'exactly the same in use'], star: 2 }
          ] },
        { id: 'ly8', title: 'ギリシャ語の層：学問と科学', titleT: 'The Greek layer: science and ideas', icon: '🏛️', kind: 'read', hook: 'Telephone, democracy and photosynthesis. Who built these words?',
          text: 'Greek is the smallest part of the top layer, but it rules the language of science and big ideas. Most Greek words did not come straight from Greece. They came through Latin, which had borrowed heavily from Greek, and many were built in modern times by scientists who joined Greek parts to name new things. Nobody in ancient Athens said telephone or photosynthesis. Tele- means far, phone means sound, photo means light, and synthesis means putting together. A small set of Greek parts unlocks thousands of words: bio- life, geo- earth, hydro- water, chrono- time, micro- small, -logy study, -graph writing, -cracy rule, -phobia fear. Democracy is the rule of the people; chronology is the study of time order; hydrophobia is fear of water. Greek words usually sit at the top of the formality ladder. Time is everyday, temporal is formal Latin, and chronological is technical Greek. For learners from East Asia, Greek parts work much like the kanji or hanja in scientific terms: once you know a few parts, new technical words become readable instead of frightening.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['rules', '支配する・大部分を占める', 2, 'has the strongest place in'], ['heavily', '大量に', 2, 'a lot'], ['unlocks', '開く・わかるようにする', 2, 'makes something open or understandable'], ['formality', 'かたさ・改まり', 2, 'how formal something is'], ['ladder', 'はしご・段階', 3, 'a set of steps from low to high'], ['frightening', 'こわい', 3, 'making you afraid']],
          qs: [
            { q: 'How did most Greek words reach English?', a: 'Through Latin, or built in modern times from Greek parts', bad: ['Directly from Athens in 1066', 'Through Old Norse traders', 'Through Spanish explorers'], star: 3 },
            { q: 'What does the Greek part “chrono-” mean?', a: 'time', bad: ['life', 'water', 'small'], star: 3 },
            { q: 'Which word means “rule by the people”?', a: 'democracy', bad: ['chronology', 'hydrophobia', 'geography'], star: 3 },
            { q: 'Put the formality ladder in order, from everyday to technical.', a: 'time → temporal → chronological', bad: ['chronological → temporal → time', 'temporal → time → chronological', 'time → chronological → temporal'], star: 3 }
          ] },
        { id: 'ly9', title: '名詞はゲルマン語、形容詞はラテン語', titleT: 'Plain nouns, Latin adjectives', icon: '🌙', kind: 'read', hook: 'Why is it a “lunar” eclipse and not a “moony” one?',
          text: 'A strange habit of English is that many plain Germanic nouns borrow their adjectives from Latin. The moon is Germanic, but a moon eclipse is a lunar eclipse, from Latin luna. The sun gives solar, as in solar power. A star gives stellar, a year gives annual, a town gives urban, the mind gives mental, a home gives domestic, the earth gives terrestrial, water gives aquatic, and a bird gives avian, as in avian flu. Sometimes a Greek word sits one step higher for the science: birds are studied in ornithology, the earth in geology, and water in hydrology. Germanic adjectives also exist, like yearly, homely and earthly, but they often have a different feeling or meaning. Earthly means “of this world”, not “of the planet”, and homely can mean plain or simple. For readers, the lesson is practical. When you meet an unknown adjective in a news story or a textbook, ask which everyday noun it belongs to. Urban planning is town planning, domestic violence is violence at home, and mental health is the health of the mind.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['eclipse', '食（日食・月食）', 2, 'when the sun or moon is hidden by another body'], ['urban', '都市の', 3, 'of towns and cities'], ['domestic', '家庭の・国内の', 3, 'of the home or of one’s own country'], ['terrestrial', '地球の・陸の', 1, 'of the earth or land'], ['aquatic', '水の・水生の', 2, 'living in or connected with water'], ['avian', '鳥の', 1, 'of birds']],
          qs: [
            { q: 'Which adjective belongs to the noun “sun”?', a: 'solar', bad: ['lunar', 'stellar', 'annual'], star: 3 },
            { q: '“Urban planning” is planning for …', a: 'towns and cities', bad: ['the sea', 'the moon', 'farm animals'], star: 3 },
            { q: 'Which word is the Latin adjective for “mind”?', a: 'mental', bad: ['manual', 'domestic', 'aquatic'], star: 3 },
            { q: 'Which field studies birds, using Greek parts?', a: 'ornithology', bad: ['geology', 'hydrology', 'chronology'], star: 2 }
          ] },
        { id: 'ly10', title: '名詞にする書き方：学術英語の重さ', titleT: 'Heavy nouns: the academic style', icon: '🧱', kind: 'read', hook: '“We decided to cut costs” or “A decision was made regarding cost reduction”?',
          text: 'Academic and official English has a recognizable style: it turns actions into Latin nouns. Instead of “We decided to cut costs,” a report says “A decision was made regarding cost reduction.” Instead of “Prices went up quickly,” it says “There was a rapid increase in prices.” Linguists call this nominalization. The verbs decide, reduce and increase become the nouns decision, reduction and increase, and most of these nouns carry Latin endings like -tion, -ment and -ance. Nominalization has real uses. It lets writers pack a lot of information into one sentence, treat a process as a thing they can discuss, and sound neutral by hiding who acted. That is why textbooks and research papers are full of it. But it also makes text slower to read, and too much of it sounds stiff or evasive. For learners, the skill goes in two directions. When reading, unpack heavy nouns back into actions: “cost reduction” means someone cut costs. When writing, use nominalization where the genre expects it, and plain verbs where you want to be clear and direct.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['recognizable', 'それとわかる', 2, 'easy to notice as a type'], ['nominalization', '名詞化', 1, 'turning a verb or adjective into a noun'], ['neutral', '中立の', 2, 'not taking a side'], ['evasive', 'はぐらかす', 1, 'avoiding a clear answer'], ['unpack', 'ほどく・ひもとく', 2, 'take apart to understand'], ['genre', 'ジャンル・文章の種類', 2, 'a type of writing, like a report or a story']],
          qs: [
            { q: 'What is nominalization?', a: 'Turning actions (verbs) into nouns, like decide → decision', bad: ['Giving a person a nickname', 'Using only Germanic words', 'Removing all nouns from a sentence'], star: 3 },
            { q: 'Which sentence is the nominalized version of “Prices went up quickly”?', a: 'There was a rapid increase in prices.', bad: ['Prices quickly went up.', 'Up went the prices.', 'Prices are going up fast.'], star: 3 },
            { q: 'Which is a reason academic writers use nominalization?', a: 'To pack much information into one sentence', bad: ['To make text faster to read aloud', 'To sound more casual', 'To use more phrasal verbs'], star: 2 },
            { q: 'When reading, how should you handle “cost reduction”?', a: 'Unpack it into an action: someone cut costs.', bad: ['Skip it as unimportant.', 'Read it as two unrelated words.', 'Translate each letter.'], star: 2 }
          ] },
        { id: 'ly11', title: '学術語の8割はラテン語・ギリシャ語', titleT: 'Academic words are mostly Latin and Greek', icon: '🎓', kind: 'read', hook: 'University reading is hard. One list of 570 word families explains a big part of why.',
          text: 'In 2000, the New Zealand researcher Averil Coxhead published the Academic Word List: 570 word families that appear again and again in university texts across many subjects, but are not among the most common 2,000 words of English. Examples are analyze, concept, data, establish, factor, method, process, significant and theory. These words cover roughly ten percent of the words in a typical academic text, which is a large share for such a short list. Coxhead also noted something important about their origin: the great majority, about 82 percent, come from Latin or Greek. In other words, the gap between everyday English and academic English is largely the gap between the Germanic core and the Latin and Greek layer. This explains a common experience of East Asian learners. Many can read academic texts better than they can follow casual talk, because exam study focused on formal Latin words. Others are strong in conversation but struggle with textbooks. Seeing the two layers clearly tells you which one you need to build next.',
          src: 'Original text written for Towana University (AI-assisted), based on Coxhead, A New Academic Word List (TESOL Quarterly, 2000).',
          gloss: [['word families', '語族（同じ語のなかま）', 2, 'a word with its related forms, like analyze, analysis, analytical'], ['cover', '占める', 3, 'make up a part of'], ['share', '割合', 3, 'a part of the whole'], ['majority', '大部分', 3, 'more than half'], ['gap', '差・すき間', 3, 'a difference between two things'], ['struggle', '苦労する', 3, 'find something very hard']],
          qs: [
            { q: 'What is the Academic Word List?', a: '570 word families common in university texts but outside the 2,000 most frequent words', bad: ['A list of every English word', 'The 100 most common English words', 'A list of Greek letters used in science'], star: 3 },
            { q: 'About what share of Academic Word List words come from Latin or Greek?', a: 'About 82 percent', bad: ['About 10 percent', 'About 50 percent', 'All of them'], star: 3 },
            { q: 'Which word is a typical Academic Word List word?', a: 'analyze', bad: ['go', 'house', 'eat'], star: 2 },
            { q: 'The gap between everyday and academic English is largely the gap between …', a: 'the Germanic core and the Latin and Greek layer', bad: ['British and American English', 'spoken and sung English', 'old and new spelling'], star: 3 }
          ] },
        { id: 'ly12', title: '和語・漢語・外来語と比べる', titleT: 'Compare with wago, kango and gairaigo', icon: '🗾', kind: 'read', hook: 'You already live with two layers in Japanese or Korean.',
          text: 'Japanese has three main layers of vocabulary. Wago are native Japanese words like hajimeru, kiku and ie. Kango are words built from Chinese characters and readings, like kaishi, shitsumon and jutaku. Gairaigo are newer loanwords, mostly from English, like terebi and konpyuta. A famous survey by Japan’s National Institute for Japanese Language, based on magazines from 1956, found a pattern that should sound familiar. Counting each different word once, kango were the largest group, close to half. But counting every use in running text, wago came first, more than half. Korean is similar: more than half of the words in its standard dictionary are Sino-Korean, yet daily speech leans on native words. The parallels with English are close. Wago and native Korean words play the role of the Germanic core. Kango and Sino-Korean words play the role of Latin and French: more formal, more abstract, built from reusable parts. And science terms in kango, like seibutsugaku for biology, are built the same way Greek parts build English science words. You can use this map to judge the feeling of an English word.',
          src: 'Original text written for Towana University (AI-assisted), based on the National Institute for Japanese Language survey of 90 magazines (1964).',
          gloss: [['native', '固有の・もとからの', 3, 'belonging to a place from the beginning'], ['loanwords', '借用語・外来語', 2, 'words taken from another language'], ['survey', '調査', 3, 'a study that collects data'], ['running text', '実際の文章（延べ語数）', 1, 'real continuous text, where repeated words are counted each time'], ['parallels', '似ているところ', 2, 'ways two things are alike'], ['abstract', '抽象的な', 2, 'about ideas, not physical things']],
          qs: [
            { q: 'Which Japanese layer plays the role of the Germanic core of English?', a: 'Wago, native Japanese words', bad: ['Kango, Chinese-based words', 'Gairaigo, recent loanwords', 'Katakana names'], star: 3 },
            { q: 'In the 1956 magazine survey, which layer was largest when each different word was counted once?', a: 'Kango', bad: ['Wago', 'Gairaigo', 'All were equal'], star: 2 },
            { q: 'When every use in running text was counted, which layer came first?', a: 'Wago', bad: ['Kango', 'Gairaigo', 'English words'], star: 3 },
            { q: 'Kango science terms like seibutsugaku are built most like which English words?', a: 'Greek-based science words like biology', bad: ['Germanic compounds like sunrise', 'Phrasal verbs like find out', 'French food words like beef'], star: 2 }
          ] },
        { id: 'ly13', title: 'まざった語と、だまされやすい語', titleT: 'Mixed words and tricky words', icon: '🧩', kind: 'read', hook: '“Beautiful” is half French and half Germanic. How is that possible?',
          text: 'Once the two layers mixed, English speakers stopped caring where parts came from, and they began to build hybrids. Beautiful joins French beauty with the Germanic ending -ful. Readable puts the Latin-based ending -able on the Germanic verb read. Because is Germanic by plus French cause. Television joins Greek tele- with Latin vision, which made purists complain when the word appeared in the early 20th century. Hybrids are normal and nothing to avoid; they show that the parts became fully English. There are also tricky words that break the clues. Many short words look Germanic but came from French: face, pay, fine, cry, very, just, use, try, push, chair and table. Some Norse words look like plain English too: they, sky, egg, skin, take. And a few long words are entirely Germanic: understanding, neighborhood, nevertheless. That is why the clues from earlier lessons give probabilities, not certainties. If the origin matters to you, any good dictionary gives it in a short note called the etymology, usually at the end of the entry.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['hybrids', '混種語', 2, 'words made of parts from different languages'], ['purists', '純粋主義者', 1, 'people who want a language to stay pure'], ['probabilities', '確率・見込み', 2, 'how likely something is'], ['certainties', '確かなこと', 2, 'things that are sure'], ['etymology', '語源', 2, 'the history of where a word came from'], ['entry', '（辞書の）項目', 3, 'one word and its information in a dictionary']],
          qs: [
            { q: 'Which word is a hybrid of French and Germanic parts?', a: 'beautiful', bad: ['friendship', 'information', 'photograph'], star: 3 },
            { q: '“Television” joins parts from which two languages?', a: 'Greek and Latin', bad: ['French and Old English', 'German and Dutch', 'Latin and Old Norse'], star: 3 },
            { q: 'Which short word looks Germanic but actually came from French?', a: 'table', bad: ['house', 'water', 'hand'], star: 3 },
            { q: 'Where can you check the real origin of a word?', a: 'The etymology note in a good dictionary', bad: ['The number of letters in the word', 'The first letter of the word', 'Its plural form'], star: 2 }
          ] },
        { id: 'ly14', title: '相手に合わせて層を選ぶ', titleT: 'Choosing the layer for your reader', icon: '🎯', kind: 'read', hook: 'One message, three readers: a friend, your manager and a journal editor.',
          text: 'Here is the same message for three readers. To a friend: “We need to find out why sales went down, and fix it fast.” To a manager: “We need to identify why sales fell and take action quickly.” In a research paper: “Further investigation is required to determine the causes of the decline in sales and to implement corrective measures.” The first version is almost all Germanic: short verbs, phrasal verbs and plain nouns. The second keeps the plain structure but swaps in a few Latin words, identify and action, which sound professional without being heavy. The third uses Latin nouns and nominalization throughout: investigation, determine, decline, implement, measures. None of them is wrong; each fits its reader. A practical rule for learners is “read in both, speak in the core, write in the mix.” Understand the Latin layer well enough to read reports and textbooks. Speak mostly with Germanic words, because they sound natural and are easier to hear. When you write, start plain, and add Latin words only where they make your meaning more precise or where the genre expects them.',
          src: 'Original text written for Towana University (AI-assisted).',
          gloss: [['identify', '特定する', 3, 'find out exactly what something is'], ['swaps in', '入れ替える', 2, 'puts something in place of another'], ['professional', 'プロらしい・仕事向きの', 3, 'suitable for work'], ['implement', '実行する', 2, 'put a plan into action'], ['corrective', '是正の', 1, 'meant to fix something'], ['precise', '正確な', 2, 'exact and clear']],
          qs: [
            { q: 'Which version is written mostly in the Germanic core?', a: 'We need to find out why sales went down, and fix it fast.', bad: ['Further investigation is required to determine the causes of the decline.', 'Corrective measures shall be implemented.', 'The decline necessitates comprehensive evaluation.'], star: 3 },
            { q: 'Which word from the research version is a Latin-based noun?', a: 'investigation', bad: ['need', 'fast', 'went'], star: 3 },
            { q: 'What is the rule suggested for learners?', a: 'Read in both, speak in the core, write in the mix.', bad: ['Use only Latin words in speech.', 'Never use Latin words in writing.', 'Avoid phrasal verbs everywhere.'], star: 3 },
            { q: 'When writing, when should you add Latin words?', a: 'Where they make the meaning more precise or the genre expects them', bad: ['In every sentence, to sound smart', 'Only in messages to friends', 'Never, because they are always wrong'], star: 2 }
          ] }
      ] },
    ] },
    { id: 'S6', title: '3年 春学期', titleT: 'Junior · Spring', cefr: 'B2+', life: '英語で大学の授業についていける', lifeT: 'keep up with university classes in English', can: '講義や議論を英語のまま追い、自分の考えを筋道立てて伝えられる', canT: 'follow lectures and debates in English and argue your view clearly', subjects: [
      { id: 'c1s', code: 'ENG 308', title: '要約と言い換え', titleT: 'Summarizing and paraphrasing', credits: 3, cat: 'maj', goals: [['Report what writers say with the right verb', ['sm1']], ['Find the main idea and the best summary', ['sm2']], ['Say the same idea in other words', ['sm3']], ['Summarize a short talk and use sources honestly', ['sm4', 'sm5']]], units: [
        { id: 'sm1', title: '引用の動詞', titleT: 'Reporting verbs', icon: '🗞️', kind: 'vocab',
          words: [
            ['state', '述べる', 3, '📢', 'to say something clearly and formally'], ['assert', '断言する', 2, '💡', 'to state firmly that something is true'],
            ['point out', '指摘する', 3, '👉', 'to tell people a fact they may not have noticed'], ['conclude', '結論づける', 3, '🏁', 'to decide something after looking at the facts'],
            ['contend', '強く論じる', 2, '🥊', 'to say firmly that something is true, in an argument'], ['concede', '（しぶしぶ）認める', 2, '🙇', 'to admit that something is true, often unwillingly'],
            ['propose', '提案する', 2, '📝', 'to offer a plan or idea for others to consider'], ['question', '疑問を投げかける', 2, '❓', 'to say you are not sure something is true'],
            ['maintain', '主張し続ける', 2, '🧱', 'to keep saying that something is true'], ['outline', '概要を述べる', 2, '🗺️', 'to describe the main points only']
          ],
          sentences: [
            { s: 'The author suggests that cities need more trees.', m: '著者は都市にもっと木が必要だと示唆している。', blank: 'suggests', opts: ['suggests', 'denies', 'forgets', 'orders'], star: 3 },
            { s: 'She points out that the data is ten years old.', m: '彼女はそのデータが10年前のものだと指摘している。', blank: 'points', opts: ['points', 'shows', 'turns', 'makes'], star: 3 },
            { s: 'The study concludes that sleep helps memory.', m: 'その研究は睡眠が記憶を助けると結論づけている。', blank: 'concludes', opts: ['concludes', 'includes', 'excludes', 'precludes'], star: 3 },
            { s: 'He concedes that his plan is expensive.', m: '彼は自分の計画が高くつくことを認めている。', blank: 'concedes', opts: ['concedes', 'conceals', 'conceives', 'concerns'], star: 2 }
          ] },
        { id: 'sm2', title: '要点をつかむ', titleT: 'Find the main idea', icon: '🎯', kind: 'read',
          text: 'Many people believe that multitasking makes them more productive. They answer emails during meetings, check their phones while studying, and listen to podcasts while writing. Research tells a different story. When we switch between two tasks, the brain needs time to stop one set of rules and start another, and this "switching cost" adds up over a day. In one well-known type of experiment, people who switched often made more mistakes and finished more slowly than people who did one task at a time. There are exceptions: walking while talking is easy, because one of the tasks is automatic. But for work that needs thinking, doing one thing at a time is usually faster in the end. The practical lesson is simple: group similar tasks, turn off notifications, and give hard work your full attention for a set period.',
          gloss: [
            ['multitasking', '同時に複数のことをすること', 3, 'doing several things at the same time'], ['set period', '決まった時間', 2, 'a fixed length of time'],
            ['switch', '切り替える', 3, 'to change from one thing to another'], ['adds up', '積み重なる', 2, 'becomes large when you put small amounts together'],
            ['exceptions', '例外', 2, 'cases that do not follow the rule'], ['automatic', '無意識の・自動の', 2, 'done without thinking'],
            ['in the end', '結局は', 2, 'finally, after everything'], ['attention', '注意', 3, 'the act of focusing your mind on something']
          ],
          qs: [
            { q: 'What is the best one-sentence summary?', a: 'For thinking work, doing one task at a time is usually faster than multitasking.', bad: ['Multitasking makes most people more productive.', 'Walking and talking at the same time is hard.', 'Podcasts help people write faster.'], star: 3 },
            { q: 'What is the "switching cost"?', a: 'The time the brain needs to change from one task to another.', bad: ['The price of a new phone.', 'The money lost in meetings.', 'The energy used for walking.'], star: 3 },
            { q: 'Why is walking while talking easy?', a: 'One of the tasks is automatic.', bad: ['Both tasks need a lot of thinking.', 'It is done for a set period.', 'There are no notifications.'], star: 2 },
            { q: 'Which detail is an example, not the main idea?', a: 'People answer emails during meetings.', bad: ['Switching tasks has a cost.', 'One task at a time is usually faster.', 'Hard work needs full attention.'], star: 2 }
          ] },
        { id: 'sm3', title: '言い換えのことば', titleT: 'Saying it another way', icon: '🔁', kind: 'vocab',
          words: [
            ['diminish', '減る・減らす', 2, '⬇️', 'a formal way to say "get smaller"'], ['commence', '始まる', 2, '▶️', 'a formal way to say "begin"'],
            ['crucial', 'きわめて重要な', 3, '🔑', 'another way to say "very important"'], ['approximately', 'およそ', 3, '≈', 'another way to say "about" (with numbers)'],
            ['obtain', '得る', 2, '📥', 'a formal way to say "get"'], ['demonstrate', '示す', 3, '🧪', 'a formal way to say "show"'],
            ['numerous', '多数の', 2, '🔢', 'a formal way to say "many"'], ['sufficient', '十分な', 2, '✅', 'a formal way to say "enough"'],
            ['consequently', 'その結果', 2, '➡️', 'a formal way to say "so"'], ['primarily', '主に', 2, '🥇', 'a formal way to say "mainly"']
          ],
          sentences: [
            { s: 'The results demonstrate a clear link.', m: '結果ははっきりした関係を示している。', blank: 'demonstrate', opts: ['demonstrate', 'demand', 'decline', 'deny'], star: 3 },
            { s: 'Sales declined by approximately 5%.', m: '売上はおよそ5%減少した。', blank: 'approximately', opts: ['approximately', 'exactly', 'appropriately', 'apparently'], star: 3 },
            { s: 'Sleep is crucial for learning.', m: '睡眠は学習にきわめて重要だ。', blank: 'crucial', opts: ['crucial', 'cruel', 'crude', 'casual'], star: 2 },
            { s: 'We did not have sufficient data.', m: '十分なデータがなかった。', blank: 'sufficient', opts: ['sufficient', 'efficient', 'deficient', 'proficient'], star: 2 }
          ] },
        { id: 'sm4', title: '話を要約する', titleT: 'Summarizing a short talk', icon: '🎙️', kind: 'read',
          text: 'Good morning. Today I want to talk about why small companies often grow faster than large ones, at least for a while. The first reason is size itself: if a company with ten customers wins ten more, it doubles, but a company with ten thousand customers needs ten thousand more to do the same. The second reason is speed. Small teams can decide in a day what a large firm might discuss for a month. The third reason is focus. A small company usually does one thing, so all its energy goes there. However, I want to be careful here. Most small companies do not grow at all, and many close within five years. So the fair conclusion is not that small is better, but that the small companies which survive have a natural advantage in growth rate. Next week, we will look at what happens when they become large.',
          gloss: [
            ['at least', '少なくとも', 2, 'not less than; used to limit what you say'], ['doubles', '2倍になる', 2, 'becomes twice as big'],
            ['firm', '会社', 2, 'a company'], ['focus', '集中', 3, 'giving attention to one main thing'],
            ['survive', '生き残る', 3, 'to continue to exist after a difficult time'], ['advantage', '有利な点', 3, 'something that helps you do better than others'],
            ['growth rate', '成長率', 3, 'how fast something gets bigger, often shown as a percent'], ['fair', '公平な・妥当な', 2, 'reasonable and based on the facts']
          ],
          qs: [
            { q: 'Which summary is the most accurate?', a: 'Small companies that survive can grow faster because of size, speed and focus.', bad: ['Small companies are always better than large ones.', 'Most small companies double every year.', 'Large companies decide faster than small ones.'], star: 3 },
            { q: 'What warning does the speaker give?', a: 'Most small companies do not grow, and many close.', bad: ['Large companies will soon disappear.', 'Speed is not important.', 'Customers prefer large firms.'], star: 3 },
            { q: 'Which is the best paraphrase of "small teams can decide in a day"?', a: 'Small teams make decisions quickly.', bad: ['Small teams work only one day a week.', 'Small teams never discuss plans.', 'Small teams decide every day.'], star: 2 },
            { q: 'What will the next talk be about?', a: 'What happens when small companies become large.', bad: ['Why small companies close.', 'How to win ten customers.', 'Why focus is bad.'], star: 1 }
          ] },
        { id: 'sm5', title: '出典を正直に使う', titleT: 'Using sources honestly', icon: '🧾', kind: 'read',
          text: 'When you use another person’s ideas, you must say where they came from. There are three honest ways to do this. A quotation copies the exact words and puts them in quotation marks, with the source. Use it when the wording itself matters. A paraphrase gives one idea in your own words and your own sentence structure, at about the same length, with the source. A summary gives only the main points, much shorter than the original, also with the source. A common mistake is "patchwriting": changing a few words in the original sentence but keeping its shape. Even with a source, this is not a real paraphrase. A simple method helps: read the passage, close it, write the idea from memory, and then check that you have kept the meaning but not the sentence. Remember that facts everybody knows, such as the date of a famous event, do not need a source.',
          gloss: [
            ['quotation marks', '引用符', 3, 'the marks " " put around words copied exactly'], ['wording', '言葉づかい', 2, 'the exact words used to say something'],
            ['from memory', '記憶から', 2, 'without looking at the text'], ['structure', '構造', 2, 'the way the parts of something are put together'],
            ['original', '原文', 3, 'the first text, before any changes'], ['patchwriting', '継ぎはぎ書き', 2, 'changing only a few words of a source sentence'],
            ['passage', '一節', 2, 'a short part of a text'], ['source', '出典', 3, 'where information comes from']
          ],
          qs: [
            { q: 'What is the difference between a paraphrase and a summary?', a: 'A summary is much shorter and gives only the main points.', bad: ['A paraphrase needs no source.', 'A summary copies the exact words.', 'There is no difference.'], star: 3 },
            { q: 'Why is "patchwriting" a problem?', a: 'It keeps the original sentence shape, so it is not your own writing.', bad: ['It is too short.', 'It uses quotation marks.', 'It changes the meaning completely.'], star: 3 },
            { q: 'When should you use a quotation?', a: 'When the exact wording matters.', bad: ['When you want to save time.', 'For facts everybody knows.', 'When you do not know the source.'], star: 2 },
            { q: 'What does NOT need a source?', a: 'A fact that everybody knows.', bad: ['A paraphrase of an article.', 'A summary of a book.', 'A short quotation.'], star: 2 }
          ] }
      ] },
      { id: 'c1d', code: 'ENG 309H', title: 'ディスカッション', titleT: 'Discussion', credits: 3, cat: 'req', hard: true, goals: [['Follow each person’s position in a discussion', ['dc1', 'dc2', 'dc3', 'dc4', 'dc5'], ['c']], ['Use phrases for agreeing, disagreeing and building on ideas', ['dc1', 'dc2', 'dc3', 'dc4', 'dc5'], ['w']]], units: [
        { id: 'dc1', title: '週4日勤務？', titleT: 'A four-day work week?', icon: '🗓️', kind: 'story',
          lines: [
            ['B', 'Let’s hear everyone’s view. Should we try a four-day work week?'],
            ['J', 'I’m all for it. People would be more rested and focused.'],
            ['C', 'I see where you’re coming from, but our customers call five days a week.'],
            ['M', 'Building on that, what if we split the team, so someone is always here?'],
            ['B', 'That’s a fair compromise. Could we test it for three months and measure the results?'],
            ['C', 'I could live with that, as long as we track customer complaints.']
          ],
          gloss: [['I’m all for it', '大賛成です', 3, 'I fully support the idea'], ['I see where you’re coming from', 'おっしゃることはわかります', 3, 'I understand your reason (before you disagree)'], ['building on that', 'それに付け加えると', 3, 'adding a new idea to what someone just said'], ['measure', '測る', 3, 'to find the size or amount of something'], ['I could live with that', 'それならいいです', 2, 'I can accept that, even if it is not perfect']],
          qs: [
            { q: 'What is Carlos’s concern?', a: 'Customers need help five days a week.', bad: ['People will be too tired.', 'Three months is too long.', 'Mina is not focused.'], star: 3 },
            { q: 'What does Mina do in the discussion?', a: 'She adds an idea that answers Carlos’s concern.', bad: ['She strongly disagrees with Jake.', 'She ends the meeting.', 'She asks for more money.'], star: 3 },
            { q: 'What do they finally agree to?', a: 'A three-month test that tracks results', bad: ['A four-day week starting now', 'No change at all', 'A five-day week with longer hours'], star: 3 }
          ] },
        { id: 'dc2', title: '現金はなくなる？', titleT: 'Will cash disappear?', icon: '💵', kind: 'story',
          lines: [
            ['J', 'Honestly, I haven’t used cash in months. It’s only a matter of time.'],
            ['M', 'That may be true for us, but not for everyone. My grandmother only uses cash.'],
            ['C', 'Good point. And if the system goes down, cash still works.'],
            ['J', 'Fair enough. I hadn’t thought about outages.'],
            ['M', 'So maybe the real question is how to keep both options open.'],
            ['C', 'Exactly. Convenience for most, and a backup for everyone.']
          ],
          gloss: [['a matter of time', '時間の問題', 3, 'sure to happen sooner or later'], ['good point', 'いい指摘です', 3, 'a short way to agree with a smart idea'], ['outages', '停止・障害', 2, 'times when a system or power stops working'], ['fair enough', 'なるほど、もっともです', 3, 'I accept your point'], ['backup', '予備', 3, 'something you can use if the main thing fails']],
          qs: [
            { q: 'How does Jake’s opinion change?', a: 'He accepts that cash still has a role.', bad: ['He decides to use only cash.', 'He does not change his mind at all.', 'He thinks cards should end.'], star: 3 },
            { q: 'Why does Mina mention her grandmother?', a: 'To show that some people still depend on cash', bad: ['To change the topic', 'To ask for money', 'To show that cash is old-fashioned'], star: 3 },
            { q: 'What does "Fair enough" show?', a: 'Jake accepts the other person’s point.', bad: ['Jake thinks something is unfair.', 'Jake wants to stop talking.', 'Jake is angry.'], star: 2 }
          ] },
        { id: 'dc3', title: '仕事に AI を', titleT: 'AI at work', icon: '🤖', kind: 'story',
          lines: [
            ['B', 'Some teams want to use AI to write first drafts of reports. Thoughts?'],
            ['M', 'It could save hours. But who checks the facts?'],
            ['J', 'That’s my worry too. AI can sound confident and still be wrong.'],
            ['C', 'Then let’s be clear: AI writes the draft, a person checks every number.'],
            ['B', 'I like that. And we say in the report when AI helped.'],
            ['M', 'Agreed. Being open about it builds trust.']
          ],
          gloss: [['first drafts', '下書き', 3, 'the first version of a piece of writing'], ['thoughts?', 'どう思う？', 3, 'a short way to ask for opinions'], ['confident', '自信のある', 3, 'sure that you are right'], ['let’s be clear', 'はっきりさせましょう', 2, 'used to state a rule or point exactly'], ['agreed', '賛成', 3, 'I agree'], ['trust', '信頼', 3, 'the belief that someone is honest and reliable']],
          qs: [
            { q: 'What is the group’s main worry about AI?', a: 'It can be wrong while sounding sure.', bad: ['It is too slow.', 'It costs too much.', 'It cannot write reports.'], star: 3 },
            { q: 'What rule do they agree on?', a: 'A person checks every number, and AI help is shown in the report.', bad: ['Nobody may use AI.', 'AI checks the numbers after people write.', 'Only managers may use AI.'], star: 3 },
            { q: 'Why does Mina want to be open about AI?', a: 'It builds trust.', bad: ['It saves time.', 'It is required by law.', 'It makes reports shorter.'], star: 2 }
          ] },
        { id: 'dc4', title: '観光客が多すぎる？', titleT: 'Too many tourists?', icon: '🧳', kind: 'story',
          lines: [
            ['B', 'Our town had twice as many visitors this year. Is that good news?'],
            ['C', 'For business, definitely. The shops on Main Street have never been busier.'],
            ['M', 'With all due respect, rents have gone up so fast that some locals are moving away.'],
            ['J', 'I’d go along with Mina on that. My landlord turned two apartments into short-term rentals.'],
            ['C', 'Point taken. So the problem isn’t tourism itself, but where the money goes.'],
            ['B', 'Then let me sum up: we welcome visitors, but we limit short-term rentals. Does that work for everyone?']
          ],
          gloss: [['with all due respect', '失礼ながら', 3, 'a polite way to begin disagreeing'], ['go along with', '〜に賛成する', 2, 'to agree with someone’s idea'], ['locals', '地元の人', 3, 'people who live in a place'], ['landlord', '大家', 2, 'a person who rents a home to others'], ['point taken', 'その点はわかりました', 3, 'I accept what you said'], ['sum up', 'まとめる', 3, 'to say the main points briefly']],
          qs: [
            { q: 'What is Mina’s concern?', a: 'Rising rents are pushing locals out.', bad: ['Shops are losing customers.', 'Visitors are too noisy.', 'Main Street has too many cars.'], star: 3 },
            { q: 'How does Carlos’s view change?', a: 'He agrees the problem is where the money goes, not tourism itself.', bad: ['He decides tourism should stop.', 'He does not change his view.', 'He wants more short-term rentals.'], star: 3 },
            { q: 'What does Ms. Chen do at the end?', a: 'She sums up and suggests a rule.', bad: ['She ends the talk without a plan.', 'She sides only with Carlos.', 'She asks for more visitors.'], star: 2 }
          ] },
        { id: 'dc5', title: 'チップはいる？', titleT: 'Tipping: yes or no?', icon: '💁', kind: 'story',
          lines: [
            ['B', 'Let’s talk about tipping. Some restaurants now ask for twenty percent or more.'],
            ['J', 'To be honest, I find it stressful. I never know what’s expected.'],
            ['M', 'I take your point, but in the US many servers depend on tips to pay their rent.'],
            ['C', 'That’s true. On the other hand, why not just pay servers more and raise prices?'],
            ['M', 'Some places do that, but their menus look more expensive, so customers sometimes go elsewhere.'],
            ['B', 'So it seems we agree on the goal, fair pay, but not on the best way to get there.']
          ],
          gloss: [['to be honest', '正直に言うと', 3, 'used before saying what you really think'], ['stressful', 'ストレスになる', 2, 'making you feel worried or nervous'], ['I take your point', 'おっしゃることはわかります', 2, 'I understand and accept part of what you said'], ['on the other hand', '一方で', 3, 'used to give the other side of an idea'], ['elsewhere', 'よそで', 2, 'in or to another place'], ['fair pay', '正当な賃金', 3, 'money for work that is right for the work done']],
          qs: [
            { q: 'What does the group agree on?', a: 'Servers should get fair pay.', bad: ['Tips should be twenty percent.', 'Prices should never go up.', 'Tipping is never stressful.'], star: 3 },
            { q: 'Why does Mina defend tipping?', a: 'Many servers need tips to live.', bad: ['She likes leaving big tips.', 'Restaurants are too cheap.', 'Customers like higher prices.'], star: 3 },
            { q: 'What problem does Mina see with higher prices?', a: 'Customers may go to other restaurants.', bad: ['Servers would earn less.', 'Menus would be harder to read.', 'Tips would go up too.'], star: 2 }
          ] }
      ] },
      { id: 'c1l', code: 'ENG 310', title: '上級リスニング（講義とラジオ）', titleT: 'Advanced listening: lectures and radio', credits: 3, cat: 'req', goals: [['Follow the main idea of a talk', ['al1', 'al2', 'al3', 'al4', 'al5'], ['c']], ['Know the key words of the talks', ['al1', 'al2', 'al3', 'al4', 'al5'], ['w']]], units: [
        { id: 'al1', title: '講義：ことばはなぜ変わる', titleT: 'Lecture: why languages change', icon: '🎓', kind: 'story',
          lines: [
            ['D', 'Good morning. Today’s question is simple: why do languages change?'],
            ['D', 'First, contact. When groups meet through trade or travel, they borrow words. English took "coffee" and "tea" through trade.'],
            ['D', 'Second, efficiency. Speakers shorten what they say often. "Going to" becomes "gonna".'],
            ['D', 'Third, identity. Young people create new words to sound different from their parents.'],
            ['D', 'So change is not a sign that a language is getting worse. It shows that people are using it.'],
            ['D', 'For next week, find one word your language borrowed, and trace where it came from.']
          ],
          src: 'Original lecture written for Towana University (AI-assisted), based on widely taught ideas in introductory linguistics.',
          gloss: [['contact', '接触', 2, 'meeting and communicating with other people or groups'], ['borrow', '借りる', 3, 'to take a word from another language'], ['efficiency', '効率', 3, 'doing something with less time or effort'], ['identity', '自分らしさ', 3, 'who a person or group feels they are'], ['trace', 'たどる', 2, 'to find the origin or history of something']],
          qs: [
            { q: 'What is the lecturer’s main message?', a: 'Languages change because people use them, and that is normal.', bad: ['English is getting worse.', 'Young people speak badly.', 'Trade is the only cause of change.'], star: 3 },
            { q: 'Which example shows "efficiency"?', a: '"Going to" becoming "gonna"', bad: ['Borrowing "coffee"', 'Young people making new words', 'Finding where a word came from'], star: 3 },
            { q: 'What is the homework?', a: 'Find a borrowed word and trace its origin.', bad: ['Write about trade.', 'Learn ten new words.', 'Interview a young person.'], star: 2 }
          ] },
        { id: 'al2', title: 'ラジオ：朝のニュース', titleT: 'Radio: the morning brief', icon: '📻', kind: 'story',
          lines: [
            ['B', 'Good morning, it’s seven o’clock, and here’s your morning brief.'],
            ['B', 'The city council voted last night to add twenty miles of protected bike lanes over the next three years.'],
            ['B', 'Supporters say it will make streets safer. Some shop owners worry about losing parking spaces.'],
            ['B', 'In weather, expect rain this morning, clearing by the afternoon, with a high of 54 degrees.'],
            ['B', 'And traffic is heavy on the bridge, so give yourself an extra fifteen minutes.'],
            ['B', 'That’s the brief. Have a good day.']
          ],
          src: 'Original radio script written for Towana University (AI-assisted). The city and news are fictional.',
          gloss: [['brief', '短いニュース', 3, 'a short report with the main news'], ['council', '議会', 3, 'a group of people elected to make decisions for a city'], ['protected', '守られた', 2, 'kept safe, for example by a barrier'], ['clearing', '晴れていく', 2, 'becoming clear, with no more rain or clouds'], ['give yourself', '自分に〜をとる', 2, 'allow yourself (extra time)']],
          qs: [
            { q: 'What did the city council decide?', a: 'To add protected bike lanes', bad: ['To build a new bridge', 'To close shops downtown', 'To add parking spaces'], star: 3 },
            { q: 'Why are some shop owners worried?', a: 'They may lose parking spaces.', bad: ['Bikes are too fast.', 'Rain will keep customers away.', 'The bridge is closed.'], star: 3 },
            { q: 'What should drivers on the bridge do?', a: 'Leave about fifteen minutes earlier.', bad: ['Take a bike.', 'Wait until the afternoon.', 'Drive faster.'], star: 2 }
          ] },
        { id: 'al3', title: 'ポッドキャスト：失敗の話', titleT: 'Podcast: a story about failing', icon: '🎧', kind: 'story',
          lines: [
            ['J', 'Welcome back to the show. Today I want to talk about the year I failed my first business.'],
            ['J', 'I opened a small bakery. The bread was great, honestly. The location was the problem.'],
            ['J', 'Hardly anyone walked by, and I didn’t have the money to advertise.'],
            ['J', 'After eleven months, I closed it. For a while, I felt like a failure.'],
            ['J', 'But looking back, I learned more that year than in any class: costs, customers, and how to keep going.'],
            ['J', 'So if you’re afraid to start something, my advice is: start small, and expect to learn.']
          ],
          src: 'Original podcast script written for Towana University (AI-assisted). Jake’s story is fictional.',
          gloss: [['location', '場所', 3, 'the place where something is'], ['hardly anyone', 'ほとんどだれも〜ない', 3, 'almost nobody'], ['advertise', '宣伝する', 3, 'to tell people about a product so they buy it'], ['looking back', 'ふり返ると', 3, 'thinking now about the past'], ['keep going', '続ける', 3, 'to continue even when it is hard']],
          qs: [
            { q: 'Why did Jake’s bakery fail?', a: 'Its location had too few people walking by.', bad: ['The bread was not good.', 'He opened it for only one month.', 'He spent too much on ads.'], star: 3 },
            { q: 'How does Jake feel about the failure now?', a: 'He sees it as a year of learning.', bad: ['He is still ashamed.', 'He wants to forget it.', 'He blames his customers.'], star: 3 },
            { q: 'What is Jake’s advice?', a: 'Start small and expect to learn.', bad: ['Never start a business.', 'Always choose a big location.', 'Wait until you have a lot of money.'], star: 3 }
          ] },
        { id: 'al4', title: '講義：お金の歴史', titleT: 'Lecture: a short history of money', icon: '🪙', kind: 'story',
          lines: [
            ['D', 'Today we look at a tool you use every day without thinking about it: money.'],
            ['D', 'Before money, people traded goods directly. This is called barter, and it only works if each side wants what the other has.'],
            ['D', 'So societies chose objects that everyone would take, such as shells, salt or metal. Coins made metal easy to count.'],
            ['D', 'Later, paper notes stood for metal kept in a bank. Today most money is just numbers in computers.'],
            ['D', 'What all of these share is trust. A note is only paper. It is worth something because we believe others will take it.'],
            ['D', 'For next time, think about this: what would happen if that trust disappeared?']
          ],
          src: 'Original lecture written for Towana University (AI-assisted), based on widely taught ideas about the history of money.',
          gloss: [['barter', '物々交換', 3, 'trading goods for other goods, without money'], ['societies', '社会', 2, 'large groups of people who live together with shared rules'], ['stood for', '〜を表した', 3, 'was a sign or symbol of something'], ['worth something', '価値がある', 3, 'having value'], ['disappeared', '消えた', 3, 'stopped existing or could not be seen']],
          qs: [
            { q: 'What is the main idea of the lecture?', a: 'Money has changed form many times, but it always depends on trust.', bad: ['Paper money is better than coins.', 'Barter is the best way to trade.', 'Banks made money to keep metal safe.'], star: 3 },
            { q: 'What is the problem with barter?', a: 'Each side must want what the other has.', bad: ['Metal is too heavy to carry.', 'It needs computers.', 'Shells break too easily.'], star: 3 },
            { q: 'Why is a paper note worth something?', a: 'People believe others will take it.', bad: ['Paper is rare.', 'It is made with metal.', 'Banks print very few notes.'], star: 3 }
          ] },
        { id: 'al5', title: 'ラジオ：歩くことの力', titleT: 'Radio interview: the power of walking', icon: '🚶', kind: 'story',
          lines: [
            ['B', 'Welcome back. With me in the studio is Dr. Lee. Doctor, you say walking is underrated. Why?'],
            ['D', 'Because it’s free, it’s easy, and the benefits are well studied: a healthier heart, a better mood and better sleep.'],
            ['B', 'How much do we really need? Many people have heard of ten thousand steps a day.'],
            ['D', 'That number actually started as a marketing slogan. Studies suggest many of the benefits come well before that, at around seven or eight thousand steps.'],
            ['B', 'That’s encouraging. Any tips for busy listeners?'],
            ['D', 'Take phone calls on foot, get off the bus one stop early, and walk with a friend. It all adds up.']
          ],
          src: 'Original radio script written for Towana University (AI-assisted). It reflects widely reported research in general terms; it is not medical advice.',
          gloss: [['underrated', '過小評価された', 3, 'better or more important than people think'], ['well studied', '十分に研究された', 2, 'looked at carefully in many studies'], ['slogan', '宣伝文句', 2, 'a short, easy phrase used in advertising'], ['encouraging', '励みになる', 3, 'giving you hope or confidence'], ['on foot', '歩いて', 3, 'walking, not using a car or bus']],
          qs: [
            { q: 'What is Dr. Lee’s main message?', a: 'Walking has real benefits, and you may not need ten thousand steps.', bad: ['Everyone must walk ten thousand steps.', 'Walking only helps sleep.', 'Busy people cannot walk enough.'], star: 3 },
            { q: 'Where did the ten-thousand-step number start?', a: 'As a marketing slogan', bad: ['In a large medical study', 'In Dr. Lee’s research', 'From a government rule'], star: 3 },
            { q: 'Which tip does Dr. Lee give?', a: 'Get off the bus one stop early.', bad: ['Walk only in the morning.', 'Buy a step counter.', 'Walk alone so you can focus.'], star: 2 }
          ] }
      ] },
      // 教養（どの学年でも。B1）：学び方の科学と、論理・数のパズル（2026-12-03 ひびき「頭を良くする科目」「言語ばかりだと疲れる」）。効果は研究の範囲で、言いすぎない
      { id: 'lhl', code: 'GEN 217', stage: 1, title: '教養：学習科学', titleT: 'Gen ed: Learning Science', descT: 'Why studying a little, often, beats cramming, and why testing yourself works.', credits: 3, cat: 'gen', area: 'science', cefr: 'B1', goals: [['Explain spacing and retrieval practice', ['lh1', 'lh2'], ['c']], ['Explain how sleep and exercise support learning', ['lh3'], ['c']], ['Know the key words', ['lh1', 'lh2', 'lh3'], ['w']]], units: [
        { id: 'lh1', title: '間をあけて復習する', titleT: 'Spacing: study a little, often', icon: '📅', kind: 'read',
          text: 'Imagine you have three hours to study new words. You can study for three hours on one night, or for one hour on three different days. Most people feel that the long session works better, because the words feel familiar at the end. But many studies show the opposite. When study is spread out over time, people usually remember more weeks later. This is called the spacing effect. A large review of studies in 2006 found it again and again, with many kinds of learners and materials. One reason may be that a short break lets you forget a little, so the next review takes more effort, and that effort helps memory. This is why Towana brings words back after one day, then a few days, then longer. A little, often, beats a lot, once.',
          src: 'Based on: Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3). Text written for Towana University (AI-assisted).',
          gloss: [['session', '1回の学習時間', 3, 'a period of time spent doing one activity'], ['familiar', 'なじみのある', 3, 'easy to recognize because you have seen it before'], ['spread out', '分散した', 3, 'divided over a longer time'], ['spacing effect', '分散効果', 3, 'better memory when study is spread out over time'], ['effort', '努力', 3, 'hard work of the mind or body']],
          qs: [
            { q: 'What is the spacing effect?', a: 'People remember more when study is spread over time.', bad: ['People remember more after one long session.', 'Breaks make people forget everything.', 'Only children learn better with breaks.'], star: 3 },
            { q: 'Why do many people prefer one long session?', a: 'The material feels familiar at the end.', bad: ['It is proven to work better.', 'Teachers require it.', 'It needs less effort.'], star: 3 },
            { q: 'How does Towana use this idea?', a: 'It brings words back after growing gaps of time.', bad: ['It shows all words on one day.', 'It removes old words.', 'It asks you to study three hours at once.'], star: 2 }
          ] },
        { id: 'lh2', title: '思い出す練習', titleT: 'Retrieval: test yourself', icon: '🧠', kind: 'read',
          text: 'Many students review by reading their notes again. It feels productive, but it is often not the best use of time. In a well-known 2006 study, students read a short text. Some read it again; others took a practice test where they had to recall what they read. Five minutes later, the re-readers did slightly better. But one week later, the students who had practiced recalling remembered much more. Pulling information out of memory seems to make it easier to find the next time. In 2013, a team of psychologists rated ten popular study methods. Practice testing and spaced practice were the two they rated most useful. Highlighting and re-reading were rated low. So when you close the book and try to remember, you are not just checking what you know. You are building it.',
          src: 'Based on: Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3); Dunlosky, J., et al. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1). Text written for Towana University (AI-assisted).',
          gloss: [['productive', '生産的な', 2, 'getting a lot done'], ['recall', '思い出す', 3, 'to bring something back into your mind'], ['retrieval', '想起', 3, 'getting information back out of memory'], ['rated', '評価した', 2, 'judged how good something is'], ['highlighting', '線を引くこと', 2, 'marking text with a bright pen']],
          qs: [
            { q: 'What happened one week after the study?', a: 'Students who practiced recalling remembered much more.', bad: ['Re-readers remembered much more.', 'Both groups remembered the same.', 'Nobody remembered anything.'], star: 3 },
            { q: 'Which methods did the 2013 review rate most useful?', a: 'Practice testing and spaced practice', bad: ['Highlighting and re-reading', 'Re-reading and summarizing', 'Listening to music while studying'], star: 3 },
            { q: 'What does the writer mean by "You are building it"?', a: 'Trying to remember makes memory stronger.', bad: ['You are writing a new book.', 'You should build better notes.', 'Tests are only for checking.'], star: 2 }
          ] },
        { id: 'lh3', title: '眠りと運動', titleT: 'Sleep and exercise', icon: '🌙', kind: 'read',
          text: 'Learning does not stop when you close the book. During sleep, the brain seems to replay and strengthen what you learned during the day. Studies of sleep and memory suggest that a good night’s sleep after studying helps new memories last, while staying up all night before a test tends to hurt. Exercise may help too. Reviews of research link regular aerobic exercise, such as brisk walking, running or cycling, with better attention and memory in many adults and children. The effects are real but modest: exercise will not make you a genius, and scientists are still studying how much and what kind is best. A practical plan is simple. Study a little, move your body, and protect your sleep. None of these is a shortcut. Together, they give your brain better conditions to learn.',
          src: 'Based on: Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2); Hillman, C. H., Erickson, K. I., & Kramer, A. F. (2008). Be smart, exercise your heart. Nature Reviews Neuroscience, 9(1). Text written for Towana University (AI-assisted).',
          gloss: [['replay', '再生する', 2, 'to go through something again'], ['strengthen', '強める', 3, 'to make stronger'], ['aerobic', '有酸素の', 3, 'exercise that makes you breathe harder for a long time'], ['brisk', 'きびきびした', 2, 'quick and full of energy'], ['modest', 'ほどほどの', 3, 'not very large']],
          qs: [
            { q: 'What does the text say about sleep?', a: 'Sleep after studying helps new memories last.', bad: ['Staying up all night helps on tests.', 'The brain rests completely during sleep.', 'Sleep has no link to memory.'], star: 3 },
            { q: 'How does the writer describe the effects of exercise?', a: 'Real but modest', bad: ['Huge and fast', 'Not real at all', 'Only for children'], star: 3 },
            { q: 'What practical plan does the text give?', a: 'Study a little, move your body, and protect your sleep.', bad: ['Study all night before tests.', 'Exercise instead of studying.', 'Find a shortcut to learning.'], star: 2 }
          ] }
      ] },
      { id: 'lgq', code: 'GEN 218', stage: 1, title: '教養：論理学と数学的思考', titleT: 'Gen ed: Logic and Mathematical Reasoning', descT: 'Who sits where? Is that a good reason? Puzzles that train clear thinking.', credits: 3, cat: 'gen', area: 'science', cefr: 'B1', goals: [['Solve logic puzzles in English', ['lp1'], ['c']], ['Reason with everyday numbers', ['lp2'], ['c']], ['Spot weak arguments', ['lp3'], ['c']]], units: [
        { id: 'lp1', title: 'だれがどこに？', titleT: 'Who sits where?', icon: '🧩', kind: 'read',
          text: 'Four friends, Ana, Ben, Cho and Dev, sit in a row of four seats, numbered 1 to 4 from left to right. Ana is not at either end. Ben sits directly to the right of Ana. Cho sits in seat 1. Dev does not sit next to Cho. Take your time: draw four boxes and try each clue. Remember that "directly to the right" means the very next seat with a higher number.',
          src: 'Original puzzle written for Towana University (AI-assisted).',
          gloss: [['in a row', '一列に', 3, 'one next to another in a line'], ['either end', 'どちらの端', 3, 'the first or the last place'], ['directly', 'すぐ', 3, 'with nothing in between'], ['clue', '手がかり', 3, 'a piece of information that helps you solve something']],
          qs: [
            { q: 'Who sits in seat 2?', a: 'Ana', bad: ['Ben', 'Cho', 'Dev'], star: 3 },
            { q: 'Who sits in seat 4?', a: 'Dev', bad: ['Ana', 'Ben', 'Cho'], star: 3 },
            { q: 'Who sits next to Cho?', a: 'Ana', bad: ['Ben', 'Dev', 'Nobody'], star: 2 }
          ] },
        { id: 'lp2', title: '暮らしの数', titleT: 'Everyday numbers', icon: '🧮', kind: 'read',
          text: 'Mina has lunch in Seattle. The bill is $40 before tax and tip. Sales tax is 10%, so the tax is $4. In many US restaurants, people tip 15% to 20% of the bill before tax. Later, Mina sees two offers for the same $80 jacket. Store A gives 25% off. Store B says "Buy one, get the second at half price", but Mina needs only one jacket. Finally, the weather app says it is 68°F. Mina remembers a simple rule: subtract 30 and divide by 2 to get a rough number in °C.',
          src: 'Original problems written for Towana University (AI-assisted). Tax and tip customs vary by city and restaurant.',
          gloss: [['subtract', '引く', 3, 'to take one number away from another'], ['divide', '割る', 3, 'to split a number into equal parts'], ['offer', '提案・特売', 3, 'a special price'], ['rough', 'おおよその', 3, 'not exact']],
          qs: [
            { q: 'What is a 20% tip on the $40 bill?', a: '$8', bad: ['$4', '$10', '$20'], star: 3 },
            { q: 'Which jacket offer is better for Mina?', a: 'Store A: $60 for one jacket', bad: ['Store B: it is half price', 'They are the same', 'Store B: two jackets for $80'], star: 3 },
            { q: 'About what is 68°F in °C, using Mina’s rule?', a: 'About 19°C', bad: ['About 34°C', 'About 38°C', 'About 9°C'], star: 2 }
          ] },
        { id: 'lp3', title: 'その理由で大丈夫？', titleT: 'Is that a good reason?', icon: '🤨', kind: 'read',
          text: 'Read three short arguments. First: "Everyone in my office uses this app, so it must be the best app." Second: "Since the city added more ice cream shops, the number of sunburns has gone up. Ice cream must cause sunburn." Third: "My friend’s grandfather smoked and lived to 95, so smoking can’t be that bad." Each one sounds reasonable at first. But each has a weak step. Good thinkers ask: Is popular the same as best? Could a third thing explain both changes? Is one story enough to judge what happens to most people?',
          src: 'Original examples written for Towana University (AI-assisted), using common reasoning errors taught in critical thinking courses.',
          gloss: [['argument', '論証', 3, 'reasons given to show that something is true'], ['reasonable', 'もっともらしい', 3, 'sensible; seeming fair'], ['popular', '人気のある', 3, 'liked by many people'], ['judge', '判断する', 3, 'to form an opinion after thinking']],
          qs: [
            { q: 'What is wrong with the first argument?', a: 'Being popular does not prove it is the best.', bad: ['The office is too small.', 'Apps cannot be compared.', 'Nothing is wrong with it.'], star: 3 },
            { q: 'What probably explains both ice cream shops and sunburns?', a: 'Hot, sunny weather', bad: ['Ice cream itself', 'More shops cause more sun', 'New city rules'], star: 3 },
            { q: 'Why is the third argument weak?', a: 'One person’s story does not show what happens to most people.', bad: ['Grandfathers do not smoke.', '95 is not old.', 'Friends are not reliable.'], star: 3 }
          ] }
      ] },
      // 教養の第二外国語（2026-12-03 ひびき「スペイン語、フランス語とか」「A2まで」）：英語で教える入門。どの学年でも。番号は SPA・FRE、声はその言語（tts）
      // 英語の技能レベル（成績表）には入れない。101＝A1、102＝A2（準備中）
      { id: 'spa1', stage: 1, title: '教養：スペイン語 101', titleT: 'Gen ed: Spanish 101 — First steps', code: 'SPA 101', tts: 'es-ES', tlv: 'A1', credits: 3, cat: 'gen', area: 'language', cefr: 'B1', goals: [['Greet people and introduce yourself in Spanish', ['es1'], ['w']], ['Use numbers and café words', ['es2'], ['w']], ['Order in a café and ask the price', ['es3'], ['w', 'c']]], units: [
        { id: 'es1', title: 'あいさつ', titleT: 'Hola! Greetings', icon: '👋', kind: 'vocab',
          words: [
            ['hola', 'こんにちは', 3, '👋', 'hello; a friendly greeting'], ['adiós', 'さようなら', 3, '🙋', 'goodbye'],
            ['gracias', 'ありがとう', 3, '🙏', 'thank you'], ['por favor', 'お願いします', 3, '🤲', 'please'],
            ['buenos días', 'おはよう', 3, '🌅', 'good morning'], ['buenas noches', 'こんばんは・おやすみ', 2, '🌙', 'good evening or good night'],
            ['me llamo', '私の名前は', 3, '🪪', 'my name is (literally: I call myself)'], ['mucho gusto', 'はじめまして', 3, '🤝', 'nice to meet you'],
            ['¿cómo estás?', '元気？', 3, '🙂', 'how are you? (to a friend)'], ['bien', '元気・よい', 3, '👍', 'well; fine']
          ] },
        { id: 'es2', title: '数とカフェ', titleT: 'Numbers and the café', icon: '☕', kind: 'vocab',
          words: [
            ['uno', '1', 3, '1️⃣', 'one'], ['dos', '2', 3, '2️⃣', 'two'], ['tres', '3', 3, '3️⃣', 'three'],
            ['un café', 'コーヒー1杯', 3, '☕', 'a coffee'], ['agua', '水', 3, '💧', 'water'], ['pan', 'パン', 3, '🥖', 'bread'],
            ['quiero', 'ほしい', 3, '🙋', 'I want'], ['la cuenta', 'お会計', 2, '🧾', 'the bill; the check in a restaurant'],
            ['¿cuánto cuesta?', 'いくら？', 3, '💶', 'how much does it cost?'], ['para llevar', '持ち帰り', 2, '🥡', 'to go; to take away']
          ] },
        { id: 'es3', title: 'カフェで', titleT: 'At a café in Madrid', icon: '🇪🇸', kind: 'story',
          lines: [
            ['C', '¡Hola! Buenos días. ¿Qué quieres?'],
            ['M', 'Hola. Quiero un café, por favor.'],
            ['C', 'Muy bien. ¿Algo más?'],
            ['M', 'Sí, pan. ¿Cuánto cuesta?'],
            ['C', 'Son tres euros.'],
            ['M', 'Aquí tienes. ¡Gracias, adiós!']
          ],
          src: 'Original dialogue written for Towana University (AI-assisted).',
          gloss: [['¿Qué quieres?', '何にする？', 3, 'what do you want? (to a friend or customer)'], ['muy bien', 'いいですね', 3, 'very good; OK'], ['¿algo más?', 'ほかには？', 3, 'anything else?'], ['son tres euros', '3ユーロです', 2, 'that is three euros'], ['aquí tienes', 'はい、どうぞ', 2, 'here you are (when you give something)']],
          qs: [
            { q: 'What does Mina order?', a: 'A coffee and some bread', bad: ['Water and bread', 'Only water', 'Two coffees'], star: 3 },
            { q: 'How much does it cost?', a: 'Three euros', bad: ['One euro', 'Two euros', 'Ten euros'], star: 3 },
            { q: 'What does "¿Algo más?" mean?', a: 'Anything else?', bad: ['How are you?', 'What is your name?', 'Where is it?'], star: 2 }
          ] }
      ] },
      { id: 'spa2', stage: 2, title: '教養：スペイン語 102', titleT: 'Gen ed: Spanish 102 — Everyday Spanish', code: 'SPA 102', tts: 'es-ES', tlv: 'A2', credits: 3, cat: 'gen', area: 'language', cefr: 'B1', soon: true },
      { id: 'fre1', stage: 1, title: '教養：フランス語 101', titleT: 'Gen ed: French 101 — First steps', code: 'FRE 101', tts: 'fr-FR', tlv: 'A1', credits: 3, cat: 'gen', area: 'language', cefr: 'B1', goals: [['Greet people and introduce yourself in French', ['fr1'], ['w']], ['Use numbers and café words', ['fr2'], ['w']], ['Order in a café and ask the price', ['fr3'], ['w', 'c']]], units: [
        { id: 'fr1', title: 'あいさつ', titleT: 'Bonjour! Greetings', icon: '👋', kind: 'vocab',
          words: [
            ['bonjour', 'こんにちは', 3, '👋', 'hello; good morning (used all day)'], ['au revoir', 'さようなら', 3, '🙋', 'goodbye'],
            ['merci', 'ありがとう', 3, '🙏', 'thank you'], ['s’il vous plaît', 'お願いします', 3, '🤲', 'please (polite)'],
            ['bonsoir', 'こんばんは', 2, '🌙', 'good evening'], ['je m’appelle', '私の名前は', 3, '🪪', 'my name is (literally: I call myself)'],
            ['enchanté', 'はじめまして', 3, '🤝', 'nice to meet you'], ['ça va ?', '元気？', 3, '🙂', 'how are you? (casual)'],
            ['oui', 'はい', 3, '✅', 'yes'], ['excusez-moi', 'すみません', 3, '🙇', 'excuse me (to get attention or say sorry)']
          ] },
        { id: 'fr2', title: '数とカフェ', titleT: 'Numbers and the café', icon: '🥐', kind: 'vocab',
          words: [
            ['un', '1', 3, '1️⃣', 'one'], ['deux', '2', 3, '2️⃣', 'two'], ['trois', '3', 3, '3️⃣', 'three'],
            ['un croissant', 'クロワッサン', 3, '🥐', 'a croissant (a soft, curved bread)'], ['de l’eau', '水', 3, '💧', 'some water'], ['un thé', '紅茶1杯', 3, '🍵', 'a tea'],
            ['je voudrais', '〜がほしいのですが', 3, '🙋', 'I would like (polite)'], ['l’addition', 'お会計', 2, '🧾', 'the bill; the check in a restaurant'],
            ['c’est combien ?', 'いくら？', 3, '💶', 'how much is it?'], ['à emporter', '持ち帰り', 2, '🥡', 'to go; to take away']
          ] },
        { id: 'fr3', title: 'カフェで', titleT: 'At a café in Paris', icon: '🇫🇷', kind: 'story',
          lines: [
            ['A', 'Bonjour ! Qu’est-ce que vous désirez ?'],
            ['M', 'Bonjour. Je voudrais un croissant et un thé, s’il vous plaît.'],
            ['A', 'Sur place ou à emporter ?'],
            ['M', 'Sur place. C’est combien ?'],
            ['A', 'Cinq euros, s’il vous plaît.'],
            ['M', 'Voilà. Merci, au revoir !']
          ],
          src: 'Original dialogue written for Towana University (AI-assisted).',
          gloss: [['qu’est-ce que vous désirez ?', '何になさいますか', 3, 'what would you like? (polite, in a shop or café)'], ['sur place', '店内で', 3, 'to eat or drink here, in the café'], ['cinq', '5', 3, 'five'], ['voilà', 'はい、どうぞ', 2, 'here you are; there it is']],
          qs: [
            { q: 'What does Mina order in Paris?', a: 'A croissant and a tea', bad: ['A coffee and water', 'Two croissants', 'Only a tea'], star: 3 },
            { q: 'Does Mina eat in the café or take it away?', a: 'She eats in the café.', bad: ['She takes it away.', 'She does not order.', 'She eats at home.'], star: 3 },
            { q: 'How much does Mina pay in Paris?', a: 'Five euros', bad: ['Three euros', 'Two euros', 'Ten euros'], star: 2 }
          ] }
      ] },
      { id: 'fre2', stage: 2, title: '教養：フランス語 102', titleT: 'Gen ed: French 102 — Everyday French', code: 'FRE 102', tts: 'fr-FR', tlv: 'A2', credits: 3, cat: 'gen', area: 'language', cefr: 'B1', soon: true },
      { id: 'ftv', stage: 2, code: 'GEN 451', title: 'バラエティ：映像メディアの英語', titleT: 'Variety: English in Film and Television', descT: 'Learn how people really talk, from famous kinds of scenes in movies and TV (original scripts).', credits: 3, cat: 'gen', area: 'arts', variety: true, goals: [['Talk about films and series with the right words', ['fv1']], ['Understand how natural TV dialogue works', ['fv2']], ['Read a scene and catch what people really mean', ['fv3']], ['Use subtitles wisely to learn', ['fv4']], ['Follow a fast sitcom scene and its jokes', ['fv5'], ['c']]], units: [
        { id: 'fv1', title: '映画のことば', titleT: 'Words of film', icon: '🎬', kind: 'vocab',
          words: [
            ['plot', '筋・あらすじ', 3, '🧵', 'the story of a film or book: what happens'], ['scene', '場面', 3, '🎞️', 'one part of a film that happens in one place and time'],
            ['character', '登場人物', 3, '🎭', 'a person in a story'], ['sequel', '続編', 3, '2️⃣', 'a film or book that continues an earlier story'],
            ['spoiler', 'ネタバレ', 3, '🙊', 'information that tells you what happens before you watch it'], ['cliffhanger', '続きが気になる終わり方', 2, '🧗', 'an ending that stops at an exciting moment'],
            ['binge-watch', '一気見する', 2, '📺', 'to watch many episodes of a series one after another'], ['genre', 'ジャンル', 3, '🗂️', 'a type of film or music, such as comedy or horror'],
            ['audience', '観客・視聴者', 3, '👥', 'the people who watch or listen to something'], ['script', '脚本', 3, '📃', 'the written words of a film or play']
          ],
          sentences: [
            { s: 'Please don’t tell me any spoilers!', m: 'ネタバレは言わないで！', blank: 'spoilers', opts: ['spoilers', 'sequels', 'scripts', 'scenes'], star: 3 },
            { s: 'The episode ended on a cliffhanger.', m: 'その回は続きが気になるところで終わった。', blank: 'cliffhanger', opts: ['cliffhanger', 'spoiler', 'genre', 'audience'], star: 2 },
            { s: 'I binge-watched the whole series this weekend.', m: '週末にシリーズを全部一気見した。', blank: 'binge-watched', opts: ['binge-watched', 'overlooked', 'outplayed', 'rewrote'], star: 2 }
          ] },
        { id: 'fv2', title: 'ドラマの会話はなぜ自然か', titleT: 'Why TV dialogue sounds real', icon: '💬', kind: 'read',
          text: 'Real conversation is messy. People start a sentence, stop, and start again. They say "you know" and "I mean", and they finish each other’s sentences. Good TV writers copy some of this mess, but not all of it, because a script that is too real would be slow and hard to follow. So they keep the features that make speech feel alive. Characters use contractions such as "I’m" and "won’t". They answer a question with another question. They interrupt each other when they are angry or excited. They often leave out words that are clear from the situation: "Coffee?" instead of "Would you like some coffee?" For learners, this is useful. TV English is a cleaned-up version of real speech, so it is a good bridge between textbook English and the English you hear in the street.',
          gloss: [
            ['messy', 'ごちゃごちゃした', 2, 'not tidy or well organized'], ['contractions', '短縮形', 3, 'short forms such as I’m (I am) and won’t (will not)'],
            ['interrupt', '話をさえぎる', 3, 'to start talking while someone else is talking'], ['features', '特徴', 2, 'typical parts or qualities of something'],
            ['alive', '生き生きした', 2, 'full of energy and feeling'], ['situation', '状況', 2, 'what is happening at a certain time and place'],
            ['cleaned-up', '整えられた', 2, 'made tidier and clearer'], ['bridge', '橋渡し', 2, 'something that connects two things']
          ],
          qs: [
            { q: 'Why don’t writers copy real conversation exactly?', a: 'It would be slow and hard to follow.', bad: ['It is against the law.', 'Actors cannot say contractions.', 'Audiences prefer textbook English.'], star: 3 },
            { q: 'What does "Coffee?" show?', a: 'People leave out words that are clear from the situation.', bad: ['People always speak in full sentences.', 'People interrupt when they are angry.', 'People use too many contractions.'], star: 3 },
            { q: 'Why is TV English useful for learners?', a: 'It is between textbook English and real street English.', bad: ['It is exactly like real speech.', 'It has no contractions.', 'It is slower than textbook English.'], star: 2 },
            { q: 'When do characters often interrupt?', a: 'When they are angry or excited.', bad: ['When they are bored.', 'Only at the end of an episode.', 'When they are reading a script.'], star: 2 }
          ] },
        { id: 'fv3', title: '場面を読む', titleT: 'Reading a scene', icon: '🎭', kind: 'read',
          text: 'INT. SMALL OFFICE – NIGHT. JAMIE is still at the desk. ROSA enters with two cups. ROSA: Still here? JAMIE: The report. Due at nine. ROSA: Nine tomorrow? JAMIE: Nine today. It’s past midnight. ROSA (putting down a cup): Then you’ll need this. JAMIE: You’re a lifesaver. ROSA: I know. Is it any good, the report? JAMIE: It’s… getting there. ROSA (reading over the shoulder): "Getting there" might be generous. JAMIE: Thanks a lot. ROSA (smiling): Move over. Two people type faster than one. (The written note at the top of a scene is called a heading. INT. means the scene is inside, and NIGHT tells the crew the time of day. This scene is an original script written for Towana.)',
          gloss: [
            ['enters', '入ってくる', 2, 'comes into a place'], ['due', '締め切りの', 3, 'expected or required at a certain time'],
            ['shoulder', '肩', 2, 'the part of the body between the neck and the arm'], ['getting there', 'もう少しで（できる）', 3, 'making progress but not finished yet'],
            ['generous', '甘い・寛大な', 2, 'kinder than the truth; giving more than needed'], ['move over', 'つめて・場所をあけて', 2, 'move to make space for someone'],
            ['heading', '見出し・柱', 2, 'the words at the top of a part of a text'], ['crew', 'スタッフ', 2, 'the people who work together to make a film']
          ],
          qs: [
            { q: 'What does Rosa really mean by "Getting there might be generous"?', a: 'The report is not as close to finished as Jamie says.', bad: ['The report is excellent.', 'Jamie is a generous person.', 'The coffee is too strong.'], star: 3 },
            { q: 'When is the report due?', a: 'At nine in the morning, in a few hours.', bad: ['At nine the next evening.', 'Next week.', 'It was due yesterday.'], star: 3 },
            { q: 'What does "Thanks a lot" mean here?', a: 'Jamie is annoyed, not really thankful.', bad: ['Jamie is very thankful.', 'Jamie wants more coffee.', 'Jamie is saying goodbye.'], star: 3 },
            { q: 'What does INT. in the heading mean?', a: 'The scene happens inside.', bad: ['The scene is international.', 'The scene is an interview.', 'The scene happens at night.'], star: 2 }
          ] },
        { id: 'fv4', title: '字幕を上手に使う', titleT: 'Using subtitles wisely', icon: '💡', kind: 'read',
          text: 'Should you watch films with subtitles in your own language, in English, or with none at all? Research on this question is still growing, but a few points are widely accepted. Subtitles in your own language help you enjoy the story, but you may end up reading instead of listening, so you learn less English. English subtitles are different: they let you see the words you hear, which can help you match sounds to spelling, especially with fast or unclear speech. Many teachers therefore suggest a simple plan. Watch with English subtitles first. When you understand most of it, turn them off for a scene you already know, and listen for the words you saw. Short, repeated viewing of the same scene often works better than watching a whole film once. Finally, choose something you actually enjoy, because you will watch it more.',
          gloss: [
            ['subtitles', '字幕', 3, 'words at the bottom of the screen that show what people say'], ['widely', '広く', 2, 'by many people'],
            ['accepted', '受け入れられた', 2, 'believed to be true or right by most people'], ['end up', '結局〜することになる', 3, 'to be in a situation you did not plan'],
            ['match', '結びつける', 2, 'to put together things that belong together'], ['unclear', 'はっきりしない', 2, 'not easy to hear or understand'],
            ['repeated', 'くり返しの', 2, 'done again and again'], ['viewing', '視聴', 2, 'the act of watching something']
          ],
          qs: [
            { q: 'What is the problem with subtitles in your own language?', a: 'You may read instead of listening.', bad: ['They make the story hard to follow.', 'They are always wrong.', 'They slow the film down.'], star: 3 },
            { q: 'How can English subtitles help?', a: 'They help you match sounds to spelling.', bad: ['They translate every word for you.', 'They remove fast speech.', 'They replace listening practice.'], star: 3 },
            { q: 'What does the text suggest after you understand most of a scene?', a: 'Turn the subtitles off and listen again.', bad: ['Watch a different film.', 'Switch to subtitles in your own language.', 'Stop watching that scene.'], star: 2 },
            { q: 'Why should you choose something you enjoy?', a: 'You will watch it more.', bad: ['It has better subtitles.', 'It is always shorter.', 'Teachers require it.'], star: 2 }
          ] },
        { id: 'fv5', title: 'コメディの一場面', titleT: 'Sitcom scene: whose dishes?', icon: '🍽️', kind: 'story',
          lines: [
            ['C', 'Jake. Buddy. Are those your dishes in the sink?'],
            ['J', 'Define "your."'],
            ['C', 'Wow. Real mature. They’ve been there since Tuesday.'],
            ['J', 'I’m letting them soak. It’s a process.'],
            ['M', 'Hi, sorry, am I interrupting something?'],
            ['C', 'Nope. Jake was just about to wash the dishes. Weren’t you, Jake?'],
            ['J', '…Yes. Yes, I was.']
          ],
          src: 'Original script written for Towana University (AI-assisted), in the style of a TV sitcom. The scene is fictional.',
          gloss: [['buddy', 'おい（友だちへの呼びかけ）', 2, 'a friendly word for a friend, often used when you are a little annoyed'], ['define', '意味をはっきり言う', 2, 'to say exactly what a word means'], ['real mature', '大人だねえ（皮肉）', 3, 'a sarcastic way to say someone is acting like a child'], ['soak', 'つけ置きする', 2, 'to leave something in water for a long time'], ['interrupting', 'じゃまをしている', 3, 'stopping something while it is happening']],
          qs: [
            { q: 'Why is Carlos annoyed?', a: 'Jake has left his dishes in the sink for days.', bad: ['Jake broke a dish.', 'Mina came in without knocking.', 'Jake used Carlos’s cup.'], star: 3 },
            { q: 'When Carlos says "Real mature", he means …', a: 'Jake is acting like a child.', bad: ['Jake is very grown-up.', 'The dishes are clean now.', 'Jake is older than him.'], star: 3 },
            { q: 'Why does Jake finally say "Yes, I was"?', a: 'Carlos puts him on the spot in front of Mina.', bad: ['He loves washing dishes.', 'Mina asks him to help.', 'The dishes have finished soaking.'], star: 2 }
          ] }
      ] },
      { id: 'hlt', stage: 2, code: 'GEN 452', title: 'バラエティ：医療英語', titleT: 'Variety: Medical English', descT: 'Health news, doctors’ visits and how medicine finds out what works.', credits: 3, cat: 'gen', area: 'science', variety: true, goals: [['Use the words doctors and patients use', ['hm1']], ['Explain how the body fights illness', ['hm2']], ['Read the directions and warnings on medicine', ['hm3']], ['Understand health news without being misled', ['hm4']]], units: [
        { id: 'hm1', title: '診察のことば', titleT: 'Words at the doctor’s', icon: '🩺', kind: 'vocab',
          words: [
            ['symptom', '症状', 3, '🤒', 'a sign of an illness, such as a fever or a cough'], ['diagnosis', '診断', 3, '🔎', 'what a doctor decides is wrong with you'],
            ['side effect', '副作用', 3, '⚠️', 'an unwanted effect of a medicine'], ['chronic', '慢性の', 3, '🔁', 'lasting a long time or coming back again and again'],
            ['vaccine', 'ワクチン', 3, '💉', 'something that trains the body to fight a disease'], ['immune system', '免疫系', 3, '🛡️', 'the parts of the body that fight illness'],
            ['blood pressure', '血圧', 3, '🩸', 'how strongly the blood pushes as it moves through the body'], ['check-up', '健康診断', 3, '📋', 'a general medical exam to see if you are healthy'],
            ['recover', '回復する', 3, '🌤️', 'to become healthy again after an illness'], ['dose', '（1回の）服用量', 3, '🥄', 'the amount of medicine you take at one time']
          ],
          sentences: [
            { s: 'What symptoms do you have?', m: 'どんな症状がありますか？', blank: 'symptoms', opts: ['symptoms', 'systems', 'signals', 'samples'], star: 3 },
            { s: 'Headaches are a common side effect.', m: '頭痛はよくある副作用だ。', blank: 'side', opts: ['side', 'sign', 'safe', 'slide'], star: 3 },
            { s: 'Take one dose every eight hours.', m: '8時間ごとに1回分を飲んでください。', blank: 'dose', opts: ['dose', 'does', 'dozen', 'doze'], star: 2 }
          ] },
        { id: 'hm2', title: 'ワクチンのしくみ', titleT: 'How vaccines train the body', icon: '🛡️', kind: 'read',
          text: 'When a new germ enters the body, the immune system needs time to learn how to fight it. During those days, the germ can multiply and make you sick. A vaccine gives the immune system a safe preview. It contains a weakened or harmless part of the germ, or instructions for making one harmless piece of it. The body reacts by making antibodies and special memory cells. If the real germ arrives later, these memory cells recognize it quickly, and the body can fight back before the illness becomes serious. This is why some vaccines need a second dose or a "booster": each dose helps the memory grow stronger. Mild side effects such as a sore arm or a light fever are common, and they usually mean the immune system is doing its job.',
          gloss: [
            ['germ', '病原菌', 3, 'a very small living thing that can cause disease'], ['multiply', '増える', 2, 'to grow in number quickly'],
            ['preview', '予告・下見', 2, 'a chance to see something before it really happens'], ['weakened', '弱められた', 2, 'made less strong'],
            ['antibodies', '抗体', 3, 'substances the body makes to fight a particular germ'], ['recognize', '見分ける', 3, 'to know someone or something because you have seen it before'],
            ['booster', '追加接種', 2, 'an extra dose that makes protection stronger'], ['harmless', '無害な', 2, 'not able to hurt anyone']
          ],
          qs: [
            { q: 'What does a vaccine give the immune system?', a: 'A safe preview of the germ.', bad: ['The real disease in a small amount.', 'A new immune system.', 'Antibodies from another person.'], star: 3 },
            { q: 'What do memory cells do?', a: 'They recognize the germ quickly later.', bad: ['They make the germ multiply.', 'They cause a sore arm.', 'They replace antibodies.'], star: 3 },
            { q: 'Why do some vaccines need a booster?', a: 'Each dose makes the memory stronger.', bad: ['The first dose is always fake.', 'The germ changes every day.', 'To stop all side effects.'], star: 2 },
            { q: 'What does a light fever after a vaccine usually mean?', a: 'The immune system is working.', bad: ['The vaccine failed.', 'You have the real disease.', 'You need a different vaccine.'], star: 2 }
          ] },
        { id: 'hm3', title: '薬の説明を読む', titleT: 'Reading medicine directions', icon: '💊', kind: 'read',
          text: 'DIRECTIONS. Adults and children 12 years and over: take 1 to 2 tablets every 4 to 6 hours while symptoms last. Do not take more than 6 tablets in 24 hours. Children under 12: ask a doctor. WARNINGS. Do not use with any other medicine that contains the same active ingredient. Ask a doctor before use if you have liver disease or drink three or more alcoholic drinks every day. Stop use and ask a doctor if pain gets worse or lasts more than 10 days, or if fever lasts more than 3 days. Keep out of reach of children. STORAGE. Store at room temperature, away from heat and moisture. (This is a sample label written for Towana, not the label of a real product. Always follow the label of your own medicine.)',
          gloss: [
            ['directions', '用法・指示', 3, 'instructions that tell you how to use something'], ['active ingredient', '有効成分', 3, 'the part of a medicine that makes it work'],
            ['liver', '肝臓', 2, 'a large organ that cleans the blood'], ['alcoholic', 'アルコールを含む', 2, 'containing alcohol'],
            ['lasts', '続く', 2, 'continues for a period of time'], ['reach', '手の届く範囲', 2, 'the distance you can stretch your arm to touch something'],
            ['storage', '保管', 2, 'keeping things in a place until they are needed'], ['moisture', '湿気', 2, 'small amounts of water in the air or on something']
          ],
          qs: [
            { q: 'What is the most an adult may take in one day?', a: '6 tablets.', bad: ['2 tablets.', '12 tablets.', 'As many as needed.'], star: 3 },
            { q: 'What should a parent of a 9-year-old do?', a: 'Ask a doctor.', bad: ['Give 1 tablet.', 'Give half the adult dose.', 'Give it with food.'], star: 3 },
            { q: 'When should you stop and ask a doctor?', a: 'If a fever lasts more than 3 days.', bad: ['After the first tablet.', 'If you feel better.', 'If you store it in a cool place.'], star: 3 },
            { q: 'Why should you not take another medicine with the same active ingredient?', a: 'You might take too much of it.', bad: ['It makes the tablets weaker.', 'It must be stored differently.', 'It only works for children.'], star: 2 }
          ] },
        { id: 'hm4', title: '健康ニュースの読み方', titleT: 'Reading health news', icon: '📰', kind: 'read',
          text: 'Headlines love surprising health claims: "Coffee makes you live longer!" or "Chocolate protects your heart!" Before you change your life, ask a few questions. First, what kind of study was it? Many studies only observe people. They might find that coffee drinkers live longer, but that does not prove coffee is the reason; coffee drinkers may differ in other ways, such as income or exercise. This is the difference between correlation and causation. Second, who was studied? Results from mice, or from a small group of people, may not apply to you. Third, how big is the effect? "Doubles the risk" sounds frightening, but if the risk goes from 1 in 10,000 to 2 in 10,000, it is still very small. Finally, look for agreement. One study is a clue; many studies that point the same way are much stronger evidence.',
          gloss: [
            ['headlines', '見出し', 3, 'the title of a news story, in large letters'], ['observe', '観察する', 3, 'to watch carefully'],
            ['prove', '証明する', 3, 'to show that something is true'], ['differ', '異なる', 2, 'to be not the same'],
            ['causation', '因果関係', 3, 'when one thing really makes another thing happen'], ['apply', '当てはまる', 2, 'to be true or useful for someone'],
            ['frightening', '恐ろしい', 2, 'making you feel afraid'], ['point the same way', '同じ方向を示す', 2, 'give the same result or answer']
          ],
          qs: [
            { q: 'Coffee drinkers live longer in a study. What is the careful conclusion?', a: 'Coffee may or may not be the reason.', bad: ['Coffee makes people live longer.', 'Coffee is dangerous.', 'Everyone should drink coffee.'], star: 3 },
            { q: 'What is the difference between correlation and causation?', a: 'Things changing together vs one thing making the other happen.', bad: ['Mice vs people.', 'Small studies vs big studies.', 'Good news vs bad news.'], star: 3 },
            { q: 'A risk goes from 1 in 10,000 to 2 in 10,000. What is true?', a: 'It doubled, but it is still very small.', bad: ['It is now very high.', 'It did not change.', 'It went down by half.'], star: 3 },
            { q: 'What makes evidence stronger?', a: 'Many studies pointing the same way.', bad: ['A surprising headline.', 'One very large mouse study.', 'A famous newspaper.'], star: 2 }
          ] }
      ] },
      { id: 'sci2', code: 'SCI 201', stage: 2, title: '教養：自然科学基礎', titleT: 'Gen ed: Foundations of Natural Science', descT: 'How nature works, one level deeper.', credits: 3, cat: 'gen', area: 'science', soon: true },
      { id: 'eth', stage: 2, code: 'GEN 453', title: 'バラエティ：倫理学入門', titleT: 'Variety: Introduction to Ethics', descT: 'The trolley problem, the ring of invisibility and other big questions about right and wrong.', credits: 3, cat: 'gen', area: 'society', variety: true, goals: [['Use the words of moral arguments', ['et1']], ['Explain a classic thought experiment', ['et2']], ['Discuss fairness with reasons on both sides', ['et3']], ['Argue about AI and decisions about people', ['et4']]], units: [
        { id: 'et1', title: '倫理のことば', titleT: 'Words of ethics', icon: '⚖️', kind: 'vocab',
          words: [
            ['ethics', '倫理', 3, '🧭', 'ideas about what is right and wrong'], ['moral', '道徳的な', 3, '😇', 'about what is right and wrong in behavior'],
            ['dilemma', 'ジレンマ', 3, '🔀', 'a hard choice between two options that both have problems'], ['fairness', '公正さ', 3, '🤝', 'treating people equally and reasonably'],
            ['duty', '義務', 3, '📌', 'something you must do because it is right or required'], ['rights', '権利', 3, '🗽', 'things every person should be allowed to have or do'],
            ['harm', '害', 3, '🩹', 'damage or injury'], ['justify', '正当化する', 3, '🧾', 'to give good reasons for something'],
            ['principle', '原則', 3, '🏛️', 'a basic rule or belief that guides how you act'], ['outcome', '結果', 3, '🎯', 'the result of an action or event']
          ],
          sentences: [
            { s: 'It is a real moral dilemma.', m: 'それは本当に道徳的なジレンマだ。', blank: 'dilemma', opts: ['dilemma', 'diploma', 'dialogue', 'distance'], star: 3 },
            { s: 'How can you justify that decision?', m: 'その決定をどう正当化できるの？', blank: 'justify', opts: ['justify', 'satisfy', 'simplify', 'qualify'], star: 3 },
            { s: 'Honesty is an important principle for me.', m: '正直さは私にとって大切な原則だ。', blank: 'principle', opts: ['principle', 'principal', 'practice', 'privilege'], star: 2 }
          ] },
        { id: 'et2', title: 'トロッコ問題', titleT: 'The trolley problem', icon: '🚃', kind: 'read',
          text: 'The trolley problem is a famous thought experiment in ethics. A runaway trolley is heading toward five people on the track. You are standing next to a lever. If you pull it, the trolley will switch to a side track, where it will hit one person instead of five. Should you pull the lever? Many people say yes: saving five lives is better than saving one. This view looks at outcomes. Now change the story. You are on a bridge above the track, next to a large stranger. The only way to stop the trolley is to push him onto the track. The numbers are the same, five against one, but most people say no. Why the difference? One answer is that there is a moral line between letting harm happen and using a person as a tool. Philosophers still argue about where that line is, and the question matters today for self-driving cars.',
          gloss: [
            ['thought experiment', '思考実験', 3, 'an imagined situation used to test an idea'], ['runaway', '暴走する', 2, 'moving and out of control'],
            ['track', '線路', 2, 'the metal rails that a train runs on'], ['lever', 'レバー', 2, 'a handle you pull or push to control a machine'],
            ['stranger', '見知らぬ人', 2, 'a person you do not know'], ['tool', '道具', 2, 'something you use to do a job'],
            ['philosophers', '哲学者', 3, 'people who study deep questions about life, truth and right and wrong'], ['self-driving', '自動運転の', 3, 'able to drive without a human driver']
          ],
          qs: [
            { q: 'In the first story, why do many people pull the lever?', a: 'Saving five lives is better than saving one.', bad: ['They want to stop the trolley completely.', 'They know the one person.', 'The lever is easy to reach.'], star: 3 },
            { q: 'What changes in the bridge story?', a: 'You must push a person to stop the trolley.', bad: ['There are more people on the track.', 'The trolley is slower.', 'There is no side track and no bridge.'], star: 3 },
            { q: 'What possible moral line does the text describe?', a: 'Between letting harm happen and using a person as a tool.', bad: ['Between trains and cars.', 'Between strangers and friends.', 'Between five and six people.'], star: 3 },
            { q: 'Why does the question matter today?', a: 'Self-driving cars may face similar choices.', bad: ['Trolleys are common again.', 'Bridges are getting higher.', 'Philosophers have finally agreed.'], star: 2 }
          ] },
        { id: 'et3', title: '公平な給料とは', titleT: 'What is a fair wage?', icon: '💵', kind: 'read',
          text: 'Two people do the same job in the same company. One works faster and makes fewer mistakes. Should they be paid the same? There are good arguments on both sides. Supporters of equal pay say that the same job should have the same price, and that judging "speed" can be unfair, because some tasks are easier than others and managers may have favorites. Supporters of pay for performance say that rewarding better work is fair, and that it encourages everyone to improve. Many companies try to combine the two ideas: a base salary that is the same for the same role, plus a bonus based on clear, measurable goals. Whatever you think, notice how the word "fair" can support both answers. In a good discussion, you first agree on what "fair" means, and only then argue about the answer.',
          gloss: [
            ['arguments', '論拠', 3, 'reasons given to show that something is true or right'], ['judging', '評価すること', 2, 'forming an opinion about how good something is'],
            ['favorites', 'お気に入り', 2, 'people who are liked more than others'], ['performance', '成果', 3, 'how well someone does their work'],
            ['rewarding', '報いること', 2, 'giving something good in return for good work'], ['encourages', '促す', 2, 'makes someone more likely to do something'],
            ['base salary', '基本給', 3, 'the fixed pay before any extra money'], ['measurable', '測ることができる', 2, 'able to be counted or measured']
          ],
          qs: [
            { q: 'What is one argument for equal pay?', a: 'Judging speed can be unfair.', bad: ['Faster workers deserve more.', 'Bonuses encourage everyone.', 'Managers never have favorites.'], star: 3 },
            { q: 'What is one argument for pay for performance?', a: 'It encourages everyone to improve.', bad: ['The same job should have the same price.', 'Some tasks are easier than others.', 'It removes the need for goals.'], star: 3 },
            { q: 'How do many companies combine the two ideas?', a: 'The same base salary plus a bonus for clear goals.', bad: ['No salary, only bonuses.', 'Higher pay for older workers only.', 'Random bonuses for everyone.'], star: 2 },
            { q: 'What does the text say a good discussion should do first?', a: 'Agree on what "fair" means.', bad: ['Decide who is right.', 'Ask a manager.', 'Avoid the word "fair".'], star: 2 }
          ] },
        { id: 'et4', title: 'AI に人を判断させるべきか', titleT: 'Should AI decide about people?', icon: '🤖', kind: 'read',
          text: 'Banks, employers and even courts have started to use computer programs to help decide who gets a loan, a job interview or an early release. Supporters argue that algorithms can be more consistent than humans, who get tired, hungry or influenced by first impressions. Critics answer that an algorithm learns from past data, and past data can contain old unfairness. If a company hired mostly one type of person in the past, a program trained on those records may continue the pattern. There is also the question of accountability: if a program rejects you, who explains why, and who can you appeal to? Many experts suggest a middle path. Programs may help, but a human should make the final decision, the reasons should be explained in plain words, and the results should be checked regularly for unfair patterns.',
          gloss: [
            ['employers', '雇用主', 2, 'people or companies that pay others to work'], ['release', '釈放', 2, 'letting someone go free'],
            ['algorithms', 'アルゴリズム', 3, 'sets of steps a computer follows to solve a problem'], ['consistent', '一貫した', 3, 'always behaving in the same way'],
            ['impressions', '印象', 2, 'feelings or opinions about someone from the first meeting'], ['courts', '裁判所', 2, 'places where legal cases are decided'],
            ['accountability', '説明責任', 3, 'being responsible for decisions and able to explain them'], ['appeal', '異議を申し立てる', 2, 'to ask for a decision to be changed']
          ],
          qs: [
            { q: 'Why do supporters like algorithms?', a: 'They can be more consistent than tired or hungry humans.', bad: ['They never use data.', 'They are always kind.', 'They give everyone a loan.'], star: 3 },
            { q: 'What is the critics’ main worry?', a: 'Programs can repeat unfairness in past data.', bad: ['Programs are too slow.', 'Programs cost too much.', 'Programs cannot read.'], star: 3 },
            { q: 'What is the problem of accountability?', a: 'It may be unclear who explains a decision and handles appeals.', bad: ['Programs refuse to work at night.', 'Humans make too many decisions.', 'Courts do not use computers.'], star: 2 },
            { q: 'Which is part of the "middle path"?', a: 'A human makes the final decision.', bad: ['Programs decide everything alone.', 'Stop using data completely.', 'Keep the reasons secret.'], star: 2 }
          ] }
      ] },
      { id: 'art', stage: 2, code: 'GEN 454', title: 'バラエティ：美術・デザイン論', titleT: 'Variety: Art and Design Studies', descT: 'Why some art and design works on us: color, shape, and the stories behind famous works.', credits: 3, cat: 'gen', area: 'arts', variety: true, goals: [['Describe art with the right words', ['ar1']], ['Look at a painting slowly and talk about it', ['ar2']], ['Explain what makes everyday design good', ['ar3']], ['Read about an artist’s life and work', ['ar4']]], units: [
        { id: 'ar1', title: 'アートのことば', titleT: 'Words of art', icon: '🎨', kind: 'vocab',
          words: [
            ['curator', '学芸員', 2, '🧑‍💼', 'a person who chooses and looks after the art in a museum'], ['gallery', '画廊・展示室', 3, '🏛️', 'a room or building where art is shown'],
            ['sculpture', '彫刻', 3, '🗿', 'art made by shaping stone, wood or metal'], ['portrait', '肖像画', 3, '🧑‍🎨', 'a painting or photo of a person'],
            ['landscape', '風景画', 3, '🏞️', 'a picture of the countryside or nature'], ['abstract', '抽象的な', 3, '🔷', 'showing shapes and colors, not real things'],
            ['composition', '構図', 2, '📐', 'the way the parts of a picture are arranged'], ['contrast', '対比・コントラスト', 3, '🌗', 'a clear difference, such as light against dark'],
            ['masterpiece', '傑作', 3, '🏆', 'a very great work of art'], ['sketch', 'スケッチ', 3, '✏️', 'a quick, simple drawing']
          ],
          sentences: [
            { s: 'The museum has a famous portrait of the queen.', m: 'その美術館には有名な女王の肖像画がある。', blank: 'portrait', opts: ['portrait', 'landscape', 'sculpture', 'sketch'], star: 3 },
            { s: 'I like the strong contrast between light and dark.', m: '明暗の強い対比が好きだ。', blank: 'contrast', opts: ['contrast', 'contract', 'context', 'contest'], star: 3 },
            { s: 'Abstract art does not show real objects.', m: '抽象芸術は実際の物を描かない。', blank: 'Abstract', opts: ['Abstract', 'Absent', 'Absolute', 'Abroad'], star: 2 }
          ] },
        { id: 'ar2', title: '絵をゆっくり見る', titleT: 'Looking at a painting slowly', icon: '🖼️', kind: 'read',
          text: 'Studies of museum visitors have found that many people look at a painting for only a few seconds before moving on. Some museums now invite visitors to try "slow looking": choosing one work and spending ten minutes with it. A simple method has three steps. First, describe only what you see, without judging: colors, shapes, people, light. Second, ask questions: Where is the light coming from? What is happening just outside the frame? Why did the artist place this figure in the corner? Third, think about feeling: What mood does the picture create, and how? This method is also excellent language practice. You need precise words for colors and positions, and you need to give reasons. Try describing a painting out loud in English, and you will discover how much you see when you are forced to name it.',
          gloss: [
            ['seconds', '秒', 2, 'very short units of time; 60 make a minute'], ['invite', '誘う', 2, 'to ask someone to do something'],
            ['spending', '（時間を）過ごすこと', 2, 'using time for something'], ['frame', '額縁・枠', 2, 'the border around a picture'],
            ['figure', '人物（像）', 2, 'the shape of a person in a picture'], ['mood', '雰囲気', 3, 'the feeling that something creates'],
            ['precise', '正確な', 3, 'exact and clear'], ['discover', '気づく・発見する', 2, 'to find out something new']
          ],
          qs: [
            { q: 'What is "slow looking"?', a: 'Spending about ten minutes with one work.', bad: ['Walking slowly through the whole museum.', 'Looking only at famous paintings.', 'Reading every label first.'], star: 3 },
            { q: 'What should you do in the first step?', a: 'Describe what you see without judging.', bad: ['Decide if the painting is good.', 'Read about the artist.', 'Take a photo.'], star: 3 },
            { q: 'Which is a question from the second step?', a: 'Where is the light coming from?', bad: ['How much is the painting worth?', 'Is the museum open late?', 'Who bought it?'], star: 2 },
            { q: 'Why is this good language practice?', a: 'You need precise words and reasons.', bad: ['You can stay silent.', 'You only use simple words.', 'You read a lot of history.'], star: 2 }
          ] },
        { id: 'ar3', title: 'よいデザインは目立たない', titleT: 'Good design goes unnoticed', icon: '🚪', kind: 'read',
          text: 'Have you ever pulled a door that should be pushed? If so, it was probably not your fault. Designers say that a good object tells you how to use it. A flat metal plate on a door says "push", while a handle says "pull". When a door has a handle but must be pushed, people get confused, and a sign saying PUSH is a sign of poor design. The same idea applies to many things: a light switch that sits right next to the light it controls, a phone app whose most important button is the biggest, a kettle whose shape keeps your hand away from the steam. Good design often goes unnoticed, because everything simply works. We only notice design when it fails. Next time you feel stupid using an object, ask yourself whether the object, not you, is to blame.',
          gloss: [
            ['fault', '責任・落ち度', 2, 'responsibility for a mistake'], ['designers', 'デザイナー', 2, 'people who plan how things look and work'],
            ['plate', '板', 2, 'a flat, thin piece of metal or glass'], ['handle', '取っ手', 3, 'the part of an object you hold'],
            ['confused', '混乱した', 2, 'not able to understand or decide'], ['kettle', 'やかん', 2, 'a pot used to boil water'],
            ['steam', '湯気', 2, 'the hot gas that comes from boiling water'], ['unnoticed', '気づかれない', 2, 'not seen or noticed']
          ],
          qs: [
            { q: 'What does a flat metal plate on a door tell you?', a: 'Push.', bad: ['Pull.', 'Knock.', 'Lock.'], star: 3 },
            { q: 'Why is a PUSH sign often "a sign of poor design"?', a: 'A good door would show how to use it without a sign.', bad: ['Signs are too expensive.', 'Nobody can read signs.', 'Doors should always be pulled.'], star: 3 },
            { q: 'Why does good design often go unnoticed?', a: 'Everything simply works.', bad: ['It is always hidden.', 'It is very ugly.', 'People never use it.'], star: 2 },
            { q: 'What does the writer suggest when you feel stupid using an object?', a: 'Ask whether the object is to blame.', bad: ['Read the manual twice.', 'Buy a new one.', 'Ask a designer for help.'], star: 2 }
          ] },
        { id: 'ar4', title: 'ゴッホの手紙', titleT: 'Van Gogh’s letters', icon: '🌻', kind: 'read',
          text: 'Vincent van Gogh is one of the most famous painters in history, but during his life he was almost unknown, and he sold very little of his work. Much of what we know about him comes from letters. He wrote hundreds of them, most to his younger brother Theo, an art dealer who supported him with money for years. In the letters, Vincent describes the paintings he is working on, sometimes with small sketches, and explains why he chose certain colors. He writes about books, about other painters, and about his hopes and struggles. The letters show a man who worked extremely hard and thought deeply about his art. After both brothers died, Theo’s widow, Jo, collected the letters and the paintings and worked to make Vincent known. Without her, the world might never have heard of him.',
          gloss: [
            ['unknown', '無名の', 2, 'not known by many people'], ['dealer', '画商・販売人', 2, 'a person who buys and sells things'],
            ['supported', '支えた', 2, 'helped someone, often with money'], ['certain', 'ある・特定の', 2, 'particular; specific'],
            ['struggles', '苦闘', 2, 'difficult efforts over a long time'], ['extremely', 'きわめて', 2, 'very; to a very great degree'],
            ['widow', '未亡人', 2, 'a woman whose husband has died'], ['collected', '集めた', 2, 'brought things together in one place']
          ],
          qs: [
            { q: 'Was Van Gogh famous during his life?', a: 'No, he was almost unknown.', bad: ['Yes, he was very rich.', 'Yes, in every country.', 'Only as a writer.'], star: 3 },
            { q: 'Who received most of his letters?', a: 'His younger brother Theo.', bad: ['His teacher.', 'Other painters.', 'A museum.'], star: 3 },
            { q: 'What do the letters often include?', a: 'Small sketches and reasons for his colors.', bad: ['Prices of his paintings.', 'Photos of his family.', 'Only short greetings.'], star: 2 },
            { q: 'What did Jo do?', a: 'She collected his work and letters and made him known.', bad: ['She painted with him.', 'She sold his letters to a dealer.', 'She wrote his biography in his lifetime.'], star: 2 }
          ] }
      ] },
      { id: 'sci3', code: 'SCI 301', stage: 3, title: '教養：自然科学（中級）', titleT: 'Gen ed: Intermediate Natural Science', descT: 'The big open questions scientists are still asking.', credits: 3, cat: 'gen', area: 'science', soon: true },
    ] },
    { id: 'S7', title: '4年 秋学期', titleT: 'Senior · Fall', cefr: 'C1', extra: true, track: '専門', life: '英語で大学の勉強ができる', lifeT: 'study at university in English', can: '自分の仕事の分野（金融・証券）で、英語の資料を読み書きできる', canT: 'read and write English documents in your field (finance and securities)', subjects: [
      // 3年（C1）：B2 からは授業より「経験」を増やす（2026-12-03 ひびき）。長く読む・聞く・話し合う量を多く、問いは要旨・意図・推論を中心に
      { id: 'c1a', code: 'ENG 401', title: 'アカデミック語彙', titleT: 'Academic vocabulary', credits: 3, cat: 'req', goals: [['Use words for ideas and arguments', ['av1']], ['Use words for change and cause', ['av2']], ['Use words for research and evidence', ['av3']], ['Compare and contrast ideas', ['av4']], ['Make careful claims without saying too much', ['av5']]], units: [
        { id: 'av1', title: '考えと主張のことば', titleT: 'Words for ideas and arguments', icon: '💡', kind: 'vocab',
          words: [
            ['concept', '概念', 3, '💡', 'a general idea about what something is or how it works'], ['assumption', '前提', 3, '🧱', 'something you believe is true without proof'],
            ['framework', '枠組み', 2, '🗂️', 'a set of ideas used to understand or plan something'], ['implication', '含意・影響', 3, '🌊', 'a possible result or meaning that is not said directly'],
            ['interpret', '解釈する', 3, '🔎', 'to decide what something means'], ['emphasize', '強調する', 3, '❗', 'to show that something is very important'],
            ['acknowledge', '認める', 2, '🙇', 'to accept that something is true'], ['contradict', '矛盾する', 2, '⚡', 'to say or show the opposite of something'],
            ['coherent', '筋の通った', 2, '🧵', 'clear and logical, with parts that fit together'], ['valid', '妥当な', 3, '✔️', 'based on good reasons; logically correct']
          ] },
        { id: 'av2', title: '変化と原因のことば', titleT: 'Words for change and cause', icon: '📈', kind: 'vocab',
          words: [
            ['fluctuate', '上下に変動する', 3, '〰️', 'to go up and down again and again'], ['decline', '減少（する）', 3, '📉', 'to become smaller or weaker'],
            ['surge', '急増（する）', 2, '🚀', 'to rise suddenly and strongly'], ['stabilize', '安定する', 2, '⚓', 'to stop changing and become steady'],
            ['trigger', '引き金（になる）', 3, '🔫', 'to make something start to happen'], ['consequence', '結果', 3, '🧨', 'something that happens because of an action'],
            ['factor', '要因', 3, '🧩', 'one of the things that causes a result'], ['shift', '移行（する）', 3, '↪️', 'a change from one state or direction to another'],
            ['gradual', '徐々の', 2, '🐌', 'happening slowly over a long time'], ['substantial', 'かなりの', 2, '🏋️', 'large in amount or importance']
          ] },
        { id: 'av3', title: '調査と証拠のことば', titleT: 'Words for research and evidence', icon: '🔬', kind: 'vocab',
          words: [
            ['hypothesis', '仮説', 3, '❓', 'an idea that is tested to see if it is true'], ['sample', '標本・サンプル', 3, '🧪', 'a small group chosen to study a larger group'],
            ['data', 'データ', 3, '📊', 'facts and numbers collected to study something'], ['indicate', '示す', 3, '👉', 'to show that something is probably true'],
            ['correlation', '相関', 2, '🔗', 'a connection where two things change together'], ['bias', '偏り', 3, '⚖️', 'an unfair tendency that changes a result'],
            ['significant', '有意な・重要な', 3, '⭐', 'large or important enough to matter'], ['method', '方法', 2, '🛠️', 'a planned way of doing something'],
            ['findings', '研究結果', 3, '📄', 'the results of a study'], ['limitation', '限界', 2, '🚧', 'a weak point that makes a result less certain']
          ] },
        { id: 'av4', title: '比べることば', titleT: 'Words for comparing and contrasting', icon: '🆚', kind: 'vocab',
          words: [
            ['comparable', '比べられる・同程度の', 3, '🟰', 'similar enough to be compared'], ['distinct', 'はっきり異なる', 3, '🔀', 'clearly different from something else'],
            ['whereas', '〜である一方', 3, '↔️', 'used to show how two facts are different'], ['similarity', '類似点', 3, '👯', 'a way in which two things are alike'],
            ['equivalent', '同等のもの', 2, '⚖️', 'something equal in value, amount or meaning'], ['parallel', '似ている点', 2, '🛤️', 'a way in which two things are similar'],
            ['resemble', '似ている', 2, '🪞', 'to look like or be like something else'], ['counterpart', '相当するもの', 2, '🤝', 'a person or thing with the same role in another place'],
            ['relative', '相対的な', 2, '📏', 'judged by comparing it with something else'], ['conversely', '逆に', 2, '🔄', 'in the opposite way']
          ] },
        { id: 'av5', title: '慎重に言うことば', titleT: 'Words for careful claims', icon: '🤔', kind: 'vocab',
          words: [
            ['arguably', '〜と言ってもよい', 3, '🗣️', 'used to say something can be argued, though not everyone agrees'], ['tend', '〜しがちだ', 3, '📐', 'to usually do or be something'],
            ['imply', 'それとなく示す', 3, '💭', 'to show that something may be true, without saying it directly'], ['presumably', 'おそらく', 2, '🧐', 'used to say what you think is probably true'],
            ['potential', '可能性のある', 3, '🌱', 'possible in the future but not yet real'], ['somewhat', 'いくぶん', 2, '🤏', 'to some degree; a little'],
            ['uncertain', '不確かな', 3, '🌫️', 'not known or not sure'], ['generally', '一般に', 3, '🌐', 'in most cases'],
            ['to some extent', 'ある程度', 3, '🎚️', 'partly, but not fully'], ['likelihood', '見込み', 2, '🎲', 'how probable it is that something will happen']
          ] }
      ] },
      { id: 'c1r', code: 'ENG 402H', title: '長文読解（経済の記事）', titleT: 'Long reading: economics articles', credits: 3, cat: 'req', hard: true, goals: [['Find the main argument of a long article', ['lr1', 'lr2', 'lr3', 'lr4', 'lr5'], ['c']], ['Know the key words of the articles', ['lr1', 'lr2', 'lr3', 'lr4', 'lr5'], ['w']]], units: [
        { id: 'lr1', title: '物価が上がるとき', titleT: 'When prices rise', icon: '🛒', kind: 'read',
          text: 'When people talk about inflation, they usually mean that the general level of prices keeps going up. A cup of coffee that cost $3 last year now costs $3.30. That may sound small, but if your salary stays the same, you can buy less with every paycheck. Economists often point to two kinds of causes. In one, demand grows faster than supply: many people want to buy, and businesses cannot produce enough, so prices rise. In the other, costs rise: energy or materials become expensive, and companies pass those costs on to customers. Central banks try to keep inflation low and steady, often around 2% a year. Their main tool is the interest rate. When rates go up, borrowing becomes more expensive, people and companies spend less, and price growth tends to slow. The trade-off is that higher rates can also slow the economy and cost jobs. That is why every rate decision is a careful balance.',
          src: 'Original text written for Towana University (AI-assisted). It explains general economics ideas; the prices are examples.',
          gloss: [['steady', '安定した', 3, 'not changing much'], ['paycheck', '給料', 2, 'the money you get from your job each pay period'], ['borrowing', '借り入れ', 3, 'taking money that you must pay back later'], ['supply', '供給', 3, 'how much is available to buy'], ['careful', '慎重な', 3, 'thinking before you act to avoid mistakes'], ['trade-off', 'トレードオフ', 3, 'a balance where getting one thing means losing another']],
          qs: [
            { q: 'What is the main point of the article?', a: 'Inflation has different causes, and fighting it with interest rates has costs.', bad: ['Coffee is becoming too expensive in the US.', 'Central banks want prices to fall every year.', 'Higher interest rates always create jobs.'], star: 3 },
            { q: 'Why can a small price rise hurt people?', a: 'If salaries stay the same, people can buy less.', bad: ['Because coffee is a need, not a want.', 'Because banks close when prices rise.', 'Because supply always falls first.'], star: 3 },
            { q: 'What is the "trade-off" of higher interest rates?', a: 'They can slow prices but also slow the economy.', bad: ['They make borrowing cheaper.', 'They raise salaries for everyone.', 'They stop all spending.'], star: 3 }
          ] },
        { id: 'lr2', title: '複利の力', titleT: 'The quiet power of compounding', icon: '🌱', kind: 'read',
          text: 'Imagine two friends. Jin starts saving $200 a month at 25 and stops at 35. Ava starts at 35 and saves $200 a month until 65. Jin saves for ten years; Ava saves for thirty. Who has more at 65? If both earn the same yearly return, say 6%, Jin can end up with more, even though he put in far less money. The reason is compounding: returns earn their own returns, and time makes the effect grow faster each year. This example is simplified. Real returns go up and down, and nobody can promise 6% a year. Fees and taxes also reduce growth. Still, the lesson is widely accepted: starting early matters more than starting big. For many young workers, the hardest part is not choosing an investment. It is building a habit of saving a little, every month, before spending the rest.',
          src: 'Original text written for Towana University (AI-assisted). The numbers are a simplified example, not financial advice.',
          gloss: [['compounding', '複利', 3, 'when returns earn more returns over time'], ['promise', '約束する', 3, 'to say that something will surely happen'], ['simplified', '単純化した', 2, 'made easier to understand by leaving out details'], ['fees', '手数料', 2, 'money you pay for a service'], ['habit', '習慣', 3, 'something you do often and regularly']],
          qs: [
            { q: 'What is the main lesson of the article?', a: 'Starting to save early can matter more than saving a lot later.', bad: ['Everyone should invest $200 a month.', 'A 6% return is guaranteed.', 'Fees and taxes do not matter.'], star: 3 },
            { q: 'Why might Jin have more money at 65?', a: 'His money had more time to compound.', bad: ['He saved more money in total.', 'He chose a better bank.', 'Ava stopped saving early.'], star: 3 },
            { q: 'Which statement would the writer agree with?', a: 'The example is simplified, and real returns change.', bad: ['Returns are the same every year.', 'Saving is easy for young workers.', 'Choosing an investment is the hardest part.'], star: 2 }
          ] },
        { id: 'lr3', title: '在宅勤務と都市', titleT: 'Remote work and the city', icon: '🏙️', kind: 'read',
          text: 'Since 2020, many office workers have spent part of the week working from home. This change has had effects far beyond the office. Downtown lunch spots that depended on office workers saw fewer customers on Mondays and Fridays, while cafes in residential areas got busier. Some companies reduced their office space to save money. Others redesigned their offices for meetings and teamwork rather than quiet desk work. For workers, the benefits are clear: less commuting time and more flexibility. But there are costs too. Some people feel lonely, and new employees may find it harder to learn by watching experienced colleagues. Most experts now expect a mix, often called hybrid work, to last. The open question is not whether offices will exist, but what they are for.',
          src: 'Original text written for Towana University (AI-assisted). It describes widely reported trends in general terms.',
          gloss: [['residential', '住宅の', 2, 'with many homes, not many offices or shops'], ['redesigned', '作り直した', 2, 'planned or made again in a new way'], ['experienced', '経験のある', 3, 'having done something many times'], ['flexibility', '柔軟性', 3, 'the ability to change easily'], ['depended', '頼っていた', 2, 'needed something in order to work or live']],
          qs: [
            { q: 'What is the writer’s main question at the end?', a: 'What offices will be used for in the future', bad: ['Whether offices will disappear', 'How much lunch costs downtown', 'Why people like cafes'], star: 3 },
            { q: 'Which is a cost of remote work in the article?', a: 'New employees may learn less from colleagues.', bad: ['Workers spend more time commuting.', 'Cafes near homes get fewer customers.', 'Companies need more office space.'], star: 3 },
            { q: 'Why did downtown lunch spots see fewer customers?', a: 'Fewer office workers came downtown on some days.', bad: ['Prices downtown went up.', 'They closed on Mondays and Fridays.', 'People stopped eating lunch.'], star: 2 }
          ] },
        { id: 'lr4', title: '都市の家はなぜ高い', titleT: 'Why city homes cost so much', icon: '🏠', kind: 'read',
          text: 'Why do homes in big cities cost so much? The simple answer is supply and demand, but the details matter. Jobs, schools and hospitals gather in large cities, so many people want to live there. Building new homes, however, is slow. Land near the center is limited, rules often decide how tall buildings can be, and construction takes years. When demand grows quickly and supply grows slowly, prices climb. Low interest rates can push prices even higher, because buyers can borrow more for the same monthly payment. Rising prices then attract investors, who buy homes hoping prices will keep going up. Governments try different tools: building public housing, changing zoning rules, or taxing people who own many homes. Each tool has its problems. Building more takes time, and some taxes may simply be passed on to renters. Many economists agree on one point, though: in the long run, cities that build more homes tend to see slower price growth.',
          src: 'Original text written for Towana University (AI-assisted). It explains general economics ideas, not any one city.',
          gloss: [['gather', '集まる', 3, 'to come together in one place'], ['limited', '限られた', 3, 'not much; only a small amount'], ['construction', '建設', 3, 'the work of building something'], ['attract', '引きつける', 3, 'to make someone want to come or take part'], ['zoning', '用途地域の決まり', 2, 'rules that say what can be built in each part of a city'], ['renters', '借りて住む人', 2, 'people who pay money to live in a home they do not own']],
          qs: [
            { q: 'What is the writer’s main argument?', a: 'City home prices rise when demand grows faster than supply, and there is no easy fix.', bad: ['Low interest rates are the only cause of high prices.', 'Governments should stop building public housing.', 'Investors make cities cheaper to live in.'], star: 3 },
            { q: 'Why can low interest rates push prices higher?', a: 'Buyers can borrow more for the same monthly payment.', bad: ['Builders can work faster.', 'Investors leave the market.', 'Land near the center grows.'], star: 3 },
            { q: 'What do many economists agree on?', a: 'Cities that build more homes tend to see slower price growth.', bad: ['Taxes always lower rents.', 'Public housing raises prices.', 'Prices never fall in big cities.'], star: 3 }
          ] },
        { id: 'lr5', title: 'お金のまちがいと心', titleT: 'Why we make money mistakes', icon: '🧠', kind: 'read',
          text: 'Traditional economics often assumed that people make rational choices with money. Behavioral economics asks what people actually do, and the answer is often surprising. Take loss aversion: for many people, losing $100 feels about twice as bad as winning $100 feels good. This is one reason investors hold falling stocks too long; selling would make the loss feel real. Another idea is mental accounting. People treat money differently depending on where it came from. A tax refund may be spent on a trip, while the same amount from a salary would be saved. Default options matter too. When companies automatically enroll workers in a retirement plan, far more people save, even though they could easily opt out. None of this means people are foolish. It means our minds use shortcuts, and good rules can work with those shortcuts instead of against them.',
          src: 'Original text written for Towana University (AI-assisted), based on widely taught ideas in behavioral economics. The numbers are rough averages from research.',
          gloss: [['rational', '合理的な', 3, 'based on clear thinking, not feelings'], ['aversion', '強く嫌うこと', 2, 'a strong feeling of not wanting something'], ['refund', '払い戻し', 2, 'money that is paid back to you'], ['enroll', '加入させる', 2, 'to put someone’s name on a list to join something'], ['opt out', '抜ける', 3, 'to choose not to take part'], ['shortcuts', '近道', 3, 'quick ways of doing something, which are not always the best']],
          qs: [
            { q: 'What does the writer mainly want us to understand?', a: 'People use mental shortcuts with money, and good rules can work with them.', bad: ['People are foolish with money.', 'Traditional economics was always right.', 'Tax refunds should always be saved.'], star: 3 },
            { q: 'What does loss aversion mean?', a: 'A loss feels stronger than a gain of the same size.', bad: ['People avoid spending money on trips.', 'Investors sell falling stocks quickly.', 'People prefer cash to stocks.'], star: 3 },
            { q: 'Why do more people save when they are enrolled automatically?', a: 'Most people keep the default option.', bad: ['They are not allowed to opt out.', 'The company pays all their savings.', 'Their salaries go up.'], star: 3 }
          ] }
      ] },
      { id: 'c1g', code: 'ENG 403', title: '語根 III', titleT: 'Roots III', credits: 3, cat: 'maj', goals: [['Know the endings of academic words (-logy, -ism, -cracy)', ['rt5']], ['Know Greek roots used in science', ['rt6']], ['Know Latin roots used in law and money', ['rt7']], ['Take long academic words apart', ['rt8']]], units: [
        { id: 'rt5', title: '学問の部品', titleT: 'Endings of academic words', icon: '🎓', kind: 'roots',
          list: [
            ['-sophy', '〜の知恵', 'philosophy', 2, 'wisdom'], ['-ism', '〜主義', 'capitalism', 3, 'a belief or system'], ['-ist', '〜する人・〜主義者', 'economist', 3, 'a person who does or believes'],
            ['-cracy', '〜による政治', 'democracy', 3, 'rule by'], ['-graphy', '〜を書いたもの', 'biography', 2, 'writing about'], ['-meter', '〜を測るもの', 'thermometer', 2, 'a tool that measures'],
            ['-phobia', '〜への恐れ', 'claustrophobia', 1, 'a strong fear of'], ['-scope', '〜を見る道具', 'microscope', 2, 'a tool for looking'], ['-ics', '〜学（技術）', 'economics', 3, 'the science or skill of'], ['-nomy', '〜の法則・管理', 'astronomy', 2, 'the laws or management of']
          ] },
        { id: 'rt6', title: '科学のギリシャ語', titleT: 'Greek roots in science', icon: '🔬', kind: 'roots',
          list: [
            ['geo', '大地', 'geology', 3, 'earth'], ['path', '感情・病気', 'empathy', 2, 'feeling, disease'], ['gen', '生まれ', 'genetics', 3, 'birth, kind'],
            ['therm', '熱', 'thermal', 2, 'heat'], ['hydr', '水', 'hydrogen', 2, 'water'], ['astr', '星', 'astronaut', 2, 'star'],
            ['crypt', '隠れた', 'cryptocurrency', 3, 'hidden'], ['morph', '形', 'metamorphosis', 1, 'shape'], ['poly', '多くの', 'polygon', 2, 'many'], ['dynam', '力', 'dynamic', 2, 'power']
          ] },
        { id: 'rt7', title: '法律とお金のラテン語', titleT: 'Latin roots in law and money', icon: '⚖️', kind: 'roots',
          list: [
            ['jud / jur', '裁く・法', 'jury', 3, 'judge, law'], ['leg', '法律', 'legal', 3, 'law'], ['fid', '信じる', 'confidence', 3, 'trust'],
            ['just', '正しい', 'justice', 2, 'right, fair'], ['merc', '取引', 'commerce', 2, 'trade'], ['pend / pens', 'つるす・払う', 'pension', 2, 'hang, pay'],
            ['sum', '最高・全体', 'summary', 2, 'highest, total'], ['nom', '名前', 'nominal', 2, 'name'], ['cens', '評価する', 'census', 1, 'assess, count'], ['deb', '借りがある', 'debit', 2, 'owe']
          ] },
        { id: 'rt8', title: '長い学術語を分解', titleT: 'Taking long academic words apart', icon: '🧩', kind: 'build',
          list: [
            ['chronological', ['chrono', 'log', 'ical'], '時間＋言葉・理＋の', '年代順の', 3, 'time + word, reason + related to', 'arranged in the order things happened'],
            ['autobiography', ['auto', 'bio', 'graphy'], '自分＋生命＋書いたもの', '自伝', 3, 'self + life + writing', 'a book a person writes about their own life'],
            ['jurisdiction', ['juris', 'dict', 'ion'], '法＋言う＋こと', '管轄', 2, 'law + say + act', 'the official power to make legal decisions'],
            ['fiduciary', ['fid', 'uciary'], '信じる＋に関する', '受託者の', 2, 'trust + related to', 'holding money for someone who trusts you'],
            ['hydroelectric', ['hydro', 'electr', 'ic'], '水＋電気＋の', '水力発電の', 2, 'water + electricity + related to', 'making electricity from moving water'],
            ['legislation', ['legis', 'lat', 'ion'], '法律＋運ぶ＋こと', '法律・立法', 3, 'law + carry + act', 'laws made by a government'],
            ['geothermal', ['geo', 'therm', 'al'], '大地＋熱＋の', '地熱の', 2, 'earth + heat + related to', 'using the heat inside the earth'],
            ['psychotherapy', ['psycho', 'therapy'], '心＋手当て', '心理療法', 2, 'mind + care', 'treating problems of the mind by talking'],
            ['democratic', ['demo', 'crat', 'ic'], '人びと＋支配＋の', '民主的な', 3, 'people + rule + related to', 'based on the idea that people choose their leaders'],
            ['confidential', ['con', 'fid', 'ential'], 'ともに＋信じる＋の', '機密の', 3, 'with + trust + related to', 'meant to be kept secret']
          ] }
      ] },
      { id: 'm1', code: 'ENG 404', title: '証券レポート講読', titleT: 'Reading broker reports', credits: 3, cat: 'maj', soon: true },
      { id: 'm2', code: 'ENG 405H', title: 'IR・決算説明会の英語', titleT: 'English for IR and earnings calls', credits: 3, cat: 'maj', hard: true, soon: true },
      { id: 'm3', code: 'ENG 406', title: '金融英語演習', titleT: 'Financial English practice', credits: 3, cat: 'maj', soon: true },
      { id: 'm4', code: 'ENG 407', title: 'ゼミ I', titleT: 'Seminar I', credits: 3, cat: 'req', soon: true },
      { id: 'm5', code: 'ENG 408', stage: 2, title: '教養：世界英語論（イギリス・オーストラリア・アメリカの地方）', titleT: 'Gen ed: World Englishes', descT: 'British, Australian and regional American English: how and why English sounds different around the world.', credits: 3, cat: 'gen', area: 'culture', soon: true },
      { id: 'm6', code: 'ENG 409', stage: 2, title: '教養：心理学の英語', titleT: 'Gen ed: psychology in English', credits: 3, cat: 'gen', area: 'science', soon: true },
      { id: 'tut', code: 'ENG 410H', title: 'AI チュートリアル（毎週の作文と話し合い）', titleT: 'AI tutorial (weekly essay and talk)', credits: 3, cat: 'maj', hard: true, soon: true }
    ] },
    { id: 'S8', title: '4年 春学期', titleT: 'Senior · Spring', cefr: 'C1', extra: true, track: '専門', life: '専門家として英語を使える', lifeT: 'use English as a professional', can: '英語で調べ、まとめ、発表できる（卒業研究）', canT: 'research, summarize and present in English (graduation project)', subjects: [
      // Minor（副専攻）：「English for ___」。学士の卒業単位のうち少し（6単位）を必須に（2026-12-03 ひびき）
      { id: 'mnb', code: 'ENG 411', title: '副専攻：ビジネスの英語', titleT: 'Minor: English for Business', credits: 3, cat: 'min', goals: [['Write clear work emails', ['eb1'], ['c']], ['Run and follow a short meeting', ['eb2'], ['c']], ['Know business words', ['eb1', 'eb2', 'eb3'], ['w']]], units: [
        { id: 'eb1', title: '仕事のメール', titleT: 'Work emails that get answers', icon: '📧', kind: 'read',
          text: 'Subject: Request: sales numbers for Q3 by Friday. Hi Carlos, I hope your week is going well. Could you send me the Q3 sales numbers for the West region by Friday, December 12? I need them for the client presentation on Monday. If Friday is difficult, please let me know by Wednesday, and we can find another way. Thanks in advance, Mina. — Notice how the email works. The subject line says what is needed and when. The first sentence is friendly but short. The request comes early, with a clear deadline and a reason. It also gives the reader an easy way to say no. Short, clear, and polite emails get faster answers.',
          src: 'Original text written for Towana University (AI-assisted). The people are fictional.',
          gloss: [['subject line', '件名', 3, 'the short title of an email'], ['request', '依頼', 3, 'a polite act of asking for something'], ['presentation', 'プレゼン', 3, 'a talk that shows information to a group'], ['in advance', '前もって', 3, 'before something happens'], ['region', '地域', 2, 'a large area of a country']],
          qs: [
            { q: 'What is the main purpose of Mina’s email?', a: 'To ask for sales numbers by a deadline', bad: ['To invite Carlos to a meeting', 'To complain about late work', 'To give a presentation'], star: 3 },
            { q: 'Why does Mina mention Wednesday?', a: 'So Carlos can tell her early if Friday is hard', bad: ['Because the meeting is on Wednesday', 'Because she is on vacation', 'Because the client asked'], star: 3 },
            { q: 'According to the text, which emails get faster answers?', a: 'Short, clear and polite ones', bad: ['Long and detailed ones', 'Very casual ones', 'Ones with many questions'], star: 2 }
          ] },
        { id: 'eb2', title: '短い会議', titleT: 'A short meeting', icon: '👥', kind: 'story',
          lines: [
            ['B', 'Thanks for joining. We have fifteen minutes, so let’s stick to the agenda.'],
            ['B', 'First item: the launch date. Mina, where are we?'],
            ['M', 'We’re on track for March 1, but testing could push it back a week.'],
            ['J', 'If it slips, marketing needs to know by February 10.'],
            ['B', 'Got it. Action item: Mina will confirm the date by February 10.'],
            ['B', 'Let’s wrap up. Thanks, everyone.']
          ],
          gloss: [['item', '項目', 3, 'one thing on a list'], ['launch', '発売', 3, 'the start of selling a new product'], ['on track', '予定どおり', 3, 'going as planned'], ['push it back', '延期する', 3, 'to move something to a later time'], ['action item', '担当タスク', 3, 'a task someone must do after a meeting'], ['wrap up', '終える', 2, 'to finish']],
          qs: [
            { q: 'What could delay the launch?', a: 'Testing', bad: ['Marketing', 'The client', 'The budget'], star: 3 },
            { q: 'What is Mina’s action item?', a: 'Confirm the launch date by February 10', bad: ['Start marketing on March 1', 'Test the product again', 'Write the agenda'], star: 3 },
            { q: 'Why does Ms. Chen say "let’s stick to the agenda"?', a: 'The meeting is short.', bad: ['She is angry.', 'Jake is late.', 'The agenda is wrong.'], star: 2 }
          ] },
        { id: 'eb3', title: 'チームで働くことば', titleT: 'Words for teamwork', icon: '💼', kind: 'vocab',
          words: [
            ['deadline-driven', '締め切り重視の', 2, '⏰', 'working hard to finish by a set time'], ['streamline', '効率化する', 3, '🌊', 'to make a process simpler and faster'],
            ['alignment', '足並み', 2, '📐', 'agreement about goals and direction'], ['bottleneck', 'ネック', 3, '🍾', 'one slow part that slows down everything else'],
            ['scope', '範囲', 3, '🔭', 'the limits of what a project covers'], ['milestone', '節目', 3, '🚩', 'an important point in the progress of a project'],
            ['escalate', '上に上げる', 2, '⬆️', 'to pass a problem to someone with more power'], ['consensus', '合意', 3, '🤝', 'agreement by most or all of a group'],
            ['bandwidth', '余力', 2, '📶', 'the time or energy someone has for more work'], ['ownership', '主体性', 3, '🙋', 'taking responsibility for a task and its result']
          ] }
      ] },
      { id: 'mnf', code: 'ENG 412', title: '副専攻：金融の英語', titleT: 'Minor: English for Finance', credits: 3, cat: 'min', goals: [['Read a short earnings summary', ['ef2'], ['c']], ['Explain risk to a client in plain English', ['ef3'], ['c']], ['Know market words', ['ef1', 'ef2', 'ef3'], ['w']]], units: [
        { id: 'ef1', title: '資産運用のことば', titleT: 'Investing words', icon: '📈', kind: 'vocab',
          words: [
            ['asset allocation', '資産配分', 3, '🥧', 'how you divide money between stocks, bonds, cash and more'], ['drawdown', '下落幅', 3, '📉', 'how far an investment falls from its highest point'],
            ['time horizon', '運用期間', 3, '⏳', 'how long you plan to keep an investment'], ['index fund', 'インデックスファンド', 3, '🧺', 'a fund that follows a whole market index'],
            ['expense ratio', '経費率', 2, '🧾', 'the yearly fee of a fund, shown as a percent'], ['capital gain', '値上がり益', 3, '⬆️', 'profit from selling something for more than you paid'],
            ['market cap', '時価総額', 2, '🏢', 'the total value of a company’s shares'], ['hedge', 'ヘッジする', 2, '🛡️', 'to reduce a risk by taking an opposite position'],
            ['bond', '債券', 3, '📜', 'a loan to a company or government that pays interest'], ['risk tolerance', 'リスク許容度', 3, '🎚️', 'how much loss a person can accept']
          ] },
        { id: 'ef2', title: '決算の要約を読む', titleT: 'Reading an earnings summary', icon: '🧾', kind: 'read',
          text: 'Northwind Foods reported third-quarter revenue of $2.1 billion, up 6% from a year earlier. Net income fell 3% to $140 million, as higher shipping and ingredient costs reduced margins. The company raised its full-year sales forecast but kept its profit outlook unchanged. "Demand for our frozen meals remains strong," the chief executive said, "but we expect cost pressures to continue into next year." Shares fell 2% in early trading. Analysts said investors had hoped for stronger profits after two quarters of solid growth.',
          src: 'Original text written for Towana University (AI-assisted). Northwind Foods and all numbers are fictional.',
          gloss: [['trading', '取引', 3, 'the buying and selling of shares'], ['net', '純〜', 3, 'after all costs are taken away'], ['margins', '利益率', 3, 'the part of sales that is profit'], ['reported', '発表した', 3, 'officially said or published'], ['solid', '堅調な', 2, 'good and steady'], ['raised', '引き上げた', 3, 'made higher']],
          qs: [
            { q: 'What happened to revenue and profit?', a: 'Revenue rose, but profit fell.', bad: ['Both rose.', 'Both fell.', 'Revenue fell, but profit rose.'], star: 3 },
            { q: 'Why did profit fall?', a: 'Shipping and ingredient costs went up.', bad: ['Fewer people bought frozen meals.', 'The company lowered prices.', 'The CEO left.'], star: 3 },
            { q: 'Why did the shares fall?', a: 'Investors had hoped for stronger profits.', bad: ['Revenue was lower than last year.', 'The sales forecast was cut.', 'The company stopped selling frozen meals.'], star: 3 }
          ] },
        { id: 'ef3', title: 'お客さまにリスクを説明', titleT: 'Explaining risk to a client', icon: '🛡️', kind: 'story',
          lines: [
            ['C', 'My friend made 40% on one tech stock last year. Should I put all my savings in it?'],
            ['M', 'I understand why that sounds exciting. But one stock can also drop 40% just as fast.'],
            ['C', 'So what would you suggest?'],
            ['M', 'Keep money you need in the next few years in savings. For the long term, diversify across many companies.'],
            ['C', 'So less exciting, but safer?'],
            ['M', 'Exactly. The goal is a good return you can stay with, even in a bad year.']
          ],
          src: 'Original dialogue written for Towana University (AI-assisted). For language practice only, not financial advice.',
          gloss: [['exciting', 'わくわくする', 3, 'making you feel very interested and happy'], ['drop', '下がる', 3, 'to fall suddenly'], ['suggest', '提案する', 3, 'to offer an idea for someone to think about'], ['long term', '長期', 3, 'a long period of time in the future'], ['stay with', '続けられる', 2, 'to keep doing or keep holding something']],
          qs: [
            { q: 'What is Mina’s main warning?', a: 'One stock can fall as fast as it rises.', bad: ['Tech stocks always lose money.', 'Carlos’s friend lied.', 'Savings accounts are risky.'], star: 3 },
            { q: 'What does Mina suggest for money needed soon?', a: 'Keep it in savings.', bad: ['Put it in one tech stock.', 'Spend it now.', 'Lend it to a friend.'], star: 3 },
            { q: 'What does Mina mean by "a return you can stay with"?', a: 'A plan you can keep even when markets are bad', bad: ['The highest possible return', 'A return that never changes', 'Money that stays in one company'], star: 2 }
          ] }
      ] },
      { id: 'c2b', code: 'ENG 413', title: '原書講読（パブリックドメインの名作）', titleT: 'Reading original texts: classics', credits: 3, cat: 'maj', goals: [['Understand short passages from classic English texts', ['ot1', 'ot2', 'ot3'], ['c']], ['Know older and literary words', ['ot1', 'ot2', 'ot3'], ['w']]], units: [
        { id: 'ot1', title: 'トム・ソーヤーのペンキぬり', titleT: 'Tom Sawyer paints the fence', icon: '🖌️', kind: 'read',
          text: 'Tom appeared on the sidewalk with a bucket of whitewash and a long-handled brush. He surveyed the fence, and all gladness left him and a deep melancholy settled down upon his spirit. Thirty yards of board fence nine feet high. Life to him seemed hollow, and existence but a burden. … (Later, after tricking his friends into doing the work and paying him for the chance:) He had discovered a great law of human action, without knowing it—namely, that in order to make a man or a boy covet a thing, it is only necessary to make the thing difficult to attain.',
          src: 'Mark Twain, The Adventures of Tom Sawyer (1876), Chapter 2. Public domain. The note in parentheses was added by Towana.',
          gloss: [['whitewash', '白い塗料', 2, 'a cheap white paint for walls and fences'], ['surveyed', '見わたした', 3, 'looked carefully at the whole of something'], ['melancholy', '憂うつ', 3, 'a deep, quiet sadness'], ['burden', '重荷', 3, 'something heavy or hard that you must carry'], ['covet', '欲しがる', 3, 'to want something very much, often something that is not yours'], ['attain', '手に入れる', 3, 'to get or reach something, usually with effort']],
          qs: [
            { q: 'How does Tom feel when he first sees the fence?', a: 'Deeply unhappy', bad: ['Excited', 'Proud', 'Angry at his friends'], star: 3 },
            { q: 'What "law of human action" does Tom discover?', a: 'People want things more when they are hard to get.', bad: ['Hard work always pays.', 'Friends always help each other.', 'Painting is fun if the brush is long.'], star: 3 },
            { q: 'Why is "nine feet high" in the text?', a: 'To show how big and tiring the job is', bad: ['To show Tom is tall', 'To describe the house', 'To give the price of paint'], star: 2 }
          ] },
        { id: 'ot2', title: '高慢と偏見のはじまり', titleT: 'The first lines of Pride and Prejudice', icon: '💍', kind: 'read',
          text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
          src: 'Jane Austen, Pride and Prejudice (1813), Chapter 1. Public domain. British spelling ("neighbourhood") kept as in the original.',
          gloss: [['universally', '広く・だれもが', 3, 'by everyone; everywhere'], ['acknowledged', '認められた', 3, 'accepted as true'], ['fortune', '財産', 3, 'a large amount of money'], ['in want of', '〜を必要として', 2, 'needing something (old style)'], ['rightful', '当然の', 2, 'fair and correct by law or custom']],
          qs: [
            { q: 'What does the first sentence say "everyone" believes?', a: 'A rich single man must want a wife.', bad: ['A rich man never marries.', 'Every woman wants money.', 'Families do not care about marriage.'], star: 3 },
            { q: 'Who really believes this "truth", according to the second sentence?', a: 'The local families with daughters', bad: ['The rich man himself', 'Everyone in the world', 'The writer’s friends'], star: 3 },
            { q: 'What is the tone of the passage?', a: 'Gently ironic: it laughs at what people assume', bad: ['Angry and serious', 'Sad and lonely', 'Scientific and exact'], star: 3 }
          ] },
        { id: 'ot3', title: 'ゲティスバーグ演説', titleT: 'The Gettysburg Address', icon: '🎙️', kind: 'read',
          text: 'Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure.',
          src: 'Abraham Lincoln, the Gettysburg Address (November 19, 1863), opening lines. Public domain.',
          gloss: [['score', '20（の単位）', 3, 'an old word for twenty'], ['brought forth', '生み出した', 2, 'created; started (old style)'], ['conceived', '生まれた・考え出された', 2, 'formed as an idea'], ['proposition', '命題・考え', 3, 'an idea or statement to be accepted or tested'], ['endure', '持ちこたえる', 3, 'to continue to exist through difficult times']],
          qs: [
            { q: 'How many years is "four score and seven"?', a: '87', bad: ['47', '74', '407'], star: 3 },
            { q: 'What idea was the nation "dedicated to"?', a: 'That all people are created equal', bad: ['That war is necessary', 'That the nation is the oldest', 'That fathers should rule'], star: 3 },
            { q: 'What is the civil war "testing", according to Lincoln?', a: 'Whether such a nation can survive', bad: ['Which army is stronger', 'Whether the continent is large', 'How old the nation is'], star: 3 }
          ] }
      ] },
      { id: 'c2w', code: 'ENG 414H', title: 'Junior Paper：短い調べ書き', titleT: 'Junior Paper: a short research paper', credits: 3, cat: 'req', hard: true, core: true, goals: [['Turn a topic into a clear research question and thesis', ['jw1'], ['c']], ['Use sources honestly: quote, paraphrase and cite', ['jw2'], ['c']], ['Organize a short paper', ['jw3'], ['c']], ['Know research-writing words', ['jw1', 'jw2', 'jw3'], ['w']]], units: [
        { id: 'jw1', title: 'テーマから主張へ', titleT: 'From topic to thesis', icon: '🎯', kind: 'read',
          text: 'A topic is a general area, like "remote work". A research question narrows it: "Does remote work help or hurt new employees in their first year?" A thesis is your answer, stated in one or two sentences: "Remote work can slow the learning of new employees, but regular mentoring can reduce this problem." A good thesis is specific, can be argued, and can be supported with evidence. "Remote work is interesting" is not a thesis, because nobody would disagree and there is nothing to prove. Before you write, test your thesis: Could a reasonable person disagree? Can I find evidence for it? Is it narrow enough for about 1,500 words?',
          src: 'Original text written for Towana University (AI-assisted), following common guidance in university writing courses.',
          gloss: [['narrows', '絞る', 3, 'makes smaller or more focused'], ['thesis', '主張（論文の中心）', 3, 'the main claim that a paper argues'], ['mentoring', '指導・メンタリング', 2, 'help and advice from someone with more experience'], ['specific', '具体的な', 3, 'clear and exact, not general']],
          qs: [
            { q: 'Which is the best thesis?', a: 'Remote work can slow the learning of new employees, but mentoring can reduce this.', bad: ['Remote work is interesting.', 'This paper is about remote work.', 'Many people work from home.'], star: 3 },
            { q: 'Why is "Remote work is interesting" not a thesis?', a: 'Nobody would disagree, so there is nothing to prove.', bad: ['It is too long.', 'It uses a difficult word.', 'It is about the future.'], star: 3 },
            { q: 'What does a research question do?', a: 'It narrows a general topic.', bad: ['It gives the final answer.', 'It lists all sources.', 'It ends the paper.'], star: 2 }
          ] },
        { id: 'jw2', title: '出典を正直に使う', titleT: 'Using sources honestly', icon: '📚', kind: 'read',
          text: 'Every idea or sentence you take from someone else must be credited. You have three tools. A quotation copies the exact words and puts them in quotation marks. A paraphrase restates the idea fully in your own words and sentence structure. A summary gives only the main point, much shorter. All three need a citation: the author, the year and, for quotes, the page. Changing a few words in someone’s sentence is not a paraphrase; it is still copying. Presenting another person’s words or ideas as your own is plagiarism, and at Towana it is an academic integrity violation. The same rule applies to AI: if an AI tool helped you write, say so, and check every fact it gives you against a real source.',
          src: 'Original text written for Towana University (AI-assisted). See also the Towana Academic Integrity Policy.',
          gloss: [['credited', 'クレジットされた・出典を示した', 3, 'shown as coming from a certain person'], ['quotation', '引用', 3, 'the exact words of another person'], ['paraphrase', '言い換え', 3, 'the same idea in your own words'], ['citation', '出典表示', 3, 'a note that shows where information came from'], ['plagiarism', '剽窃', 3, 'using someone else’s words or ideas as your own']],
          qs: [
            { q: 'Which is a real paraphrase?', a: 'The idea in your own words and your own sentence structure', bad: ['The original sentence with a few words changed', 'The original words without quotation marks', 'A copy of the whole page'], star: 3 },
            { q: 'Which uses need a citation?', a: 'Quotations, paraphrases and summaries', bad: ['Only quotations', 'Only long quotations', 'None, if the idea is famous'], star: 3 },
            { q: 'What does the text say about AI?', a: 'Say that AI helped, and check its facts against real sources.', bad: ['AI text never needs checking.', 'Using AI is always plagiarism.', 'AI text needs no citation.'], star: 3 }
          ] },
        { id: 'jw3', title: '短い論文の形', titleT: 'The shape of a short paper', icon: '🏛️', kind: 'read',
          text: 'Most short research papers in English follow a simple shape. The introduction gives background, states the research question, and ends with the thesis. Each body paragraph makes one point that supports the thesis. It starts with a topic sentence, gives evidence from sources, and explains how that evidence supports the point. A good paper also answers a counterargument: what would someone who disagrees say, and why is your thesis still reasonable? The conclusion does not just repeat the introduction. It shows what the reader should now understand, and it may suggest what further research is needed. Finally, the reference list gives full details of every source you cited.',
          src: 'Original text written for Towana University (AI-assisted), following common guidance in university writing courses.',
          gloss: [['background', '背景', 3, 'information that helps you understand a topic'], ['topic sentence', '主題文', 3, 'the first sentence of a paragraph that states its main point'], ['counterargument', '反論', 3, 'an argument against your own position'], ['reference list', '参考文献一覧', 3, 'a list of all sources used in a paper']],
          qs: [
            { q: 'Where does the thesis usually go?', a: 'At the end of the introduction', bad: ['In the reference list', 'In the middle of the conclusion', 'In every body paragraph'], star: 3 },
            { q: 'Why should a paper answer a counterargument?', a: 'To show the thesis is still reasonable when someone disagrees', bad: ['To make the paper longer', 'To agree with everyone', 'To avoid using sources'], star: 3 },
            { q: 'What should a good conclusion do?', a: 'Show what the reader should now understand', bad: ['Repeat the introduction word for word', 'Add new sources without explanation', 'Start a new topic'], star: 2 }
          ] }
      ] },
      { id: 'c2n', code: 'ENG 415', title: 'ニュアンスと言い回し', titleT: 'Nuance and phrasing', credits: 3, cat: 'maj', goals: [['Choose the right verb for looking and speaking', ['nu1', 'nu2']], ['Choose words with the right strength', ['nu3']]], units: [
        { id: 'nu1', title: '見かたの動詞', titleT: 'Ways of looking', icon: '👀', kind: 'grammar', set: ['glanced', 'stared', 'gazed', 'peeked'],
          rule: ['*glance*: a quick look', '*stare*: a long look, often rude or surprised', '*gaze*: a long, calm look, often with feeling', '*peek*: a quick, secret look'],
          ruleT: 'glance = quick · stare = long, surprised · gaze = long, calm · peek = quick, secret',
          items: [
            ['She glanced at her watch and hurried out.', 'She gazed at her watch and hurried out.', 'glanced', 3],
            ['The child peeked at the presents before Christmas.', 'The child stared at the presents before Christmas.', 'peeked', 2],
            ['They gazed at the sunset over the water.', 'They glanced at the sunset over the water.', 'gazed', 3],
            ['Everyone stared at the man in the clown costume.', 'Everyone peeked at the man in the clown costume.', 'stared', 3],
            ['He glanced at the menu and ordered quickly.', 'He gazed at the menu and ordered quickly.', 'glanced', 2]
          ] },
        { id: 'nu2', title: '言いかたの動詞', titleT: 'Ways of speaking', icon: '🗣️', kind: 'grammar', set: ['whispered', 'shouted', 'muttered', 'insisted'],
          rule: ['*whisper*: speak very quietly', '*shout*: speak very loudly', '*mutter*: speak quietly, often unhappily, to yourself', '*insist*: say firmly, again and again'],
          ruleT: 'whisper = very quiet · shout = very loud · mutter = quiet and unhappy · insist = firm',
          items: [
            ['She whispered the answer so the baby would not wake up.', 'She shouted the answer so the baby would not wake up.', 'whispered', 3],
            ['He shouted for help from the top of the hill.', 'He muttered for help from the top of the hill.', 'shouted', 3],
            ['"This is not fair," he muttered as he walked away.', '"This is not fair," he whispered loudly as he walked away.', 'muttered', 2],
            ['She insisted on paying for dinner, even after I said no.', 'She whispered on paying for dinner, even after I said no.', 'insisted', 3]
          ] },
        { id: 'nu3', title: '強いことば・やわらかいことば', titleT: 'Strong and soft words', icon: '🌡️', kind: 'grammar', set: ['furious', 'annoyed', 'thrilled', 'pleased', 'starving', 'hungry'],
          rule: ['annoyed → *furious* (very angry)', 'pleased → *thrilled* (very happy)', 'hungry → *starving* (very hungry)', 'Strong words do not go with "very": not "very furious".'],
          ruleT: 'Strong words already mean "very": furious, thrilled, starving. Do not add "very".',
          items: [
            ['I am absolutely starving. I skipped lunch.', 'I am very starving. I skipped lunch.', 'starving', 3],
            ['She was a little annoyed that the bus was late.', 'She was a little furious that the bus was late.', 'annoyed', 3],
            ['We were thrilled to hear we won first prize!', 'We were slightly thrilled to hear we won first prize!', 'thrilled', 3],
            ['He was pleased with the result, but not excited.', 'He was thrilled with the result, but not excited.', 'pleased', 2]
          ] }
      ] },
      { id: 'c2p', code: 'ENG 416H', title: 'プレゼンテーション', titleT: 'Presentations', credits: 3, cat: 'req', hard: true, goals: [['Follow a short talk and its structure', ['ps2'], ['c']], ['Handle questions after a talk', ['ps3'], ['c']], ['Use signposting phrases', ['ps1', 'ps2', 'ps3'], ['w']]], units: [
        { id: 'ps1', title: '道しるべのことば', titleT: 'Signposting phrases', icon: '🪧', kind: 'vocab',
          words: [
            ['to begin with', 'まず', 3, '1️⃣', 'used to introduce the first point'], ['moving on', '次に', 3, '➡️', 'used to change to the next point'],
            ['as you can see', 'ご覧のとおり', 3, '👀', 'used to point to a chart or picture'], ['to put it simply', '簡単に言うと', 3, '🧸', 'used before a simpler version of an idea'],
            ['let me highlight', '強調したいのは', 2, '🖍️', 'used to point out something important'], ['on the next slide', '次のスライドで', 2, '🖼️', 'used when changing slides'],
            ['in summary', 'まとめると', 3, '🧾', 'used before a short version of the main points'], ['to wrap up', '最後に', 2, '🎁', 'used near the end of a talk'],
            ['that brings me to', 'そこで次は', 2, '🌉', 'used to link one point to the next'], ['any questions', '質問はありますか', 3, '🙋', 'used to invite the audience to ask']
          ] },
        { id: 'ps2', title: '3分の発表', titleT: 'A three-minute talk', icon: '📊', kind: 'story',
          lines: [
            ['M', 'Good afternoon. Today I’ll talk about why our app users stop after the first week.'],
            ['M', 'To begin with, as you can see, sixty percent of new users leave within seven days.'],
            ['M', 'Moving on to the reasons. Our survey shows two: the first lesson is too long, and there are too many notifications.'],
            ['M', 'That brings me to our proposal: a five-minute first lesson, and one reminder a day.'],
            ['M', 'In summary, small changes at the start could keep many more users.'],
            ['M', 'Thank you. Any questions?']
          ],
          gloss: [['survey', '調査', 3, 'a set of questions asked to many people'], ['notifications', '通知', 3, 'messages from an app that appear on your phone'], ['reminder', 'リマインダー', 3, 'a message that helps you remember to do something']],
          qs: [
            { q: 'What problem is Mina talking about?', a: 'Many new users stop using the app in the first week.', bad: ['The app is too expensive.', 'Users want more notifications.', 'The survey was too long.'], star: 3 },
            { q: 'Which phrase does Mina use to introduce her proposal?', a: 'That brings me to', bad: ['To begin with', 'As you can see', 'In summary'], star: 3 },
            { q: 'What does she propose?', a: 'A shorter first lesson and fewer notifications', bad: ['A longer first lesson', 'More notifications', 'A new survey'], star: 3 }
          ] },
        { id: 'ps3', title: '質問に答える', titleT: 'Handling questions', icon: '🙋', kind: 'story',
          lines: [
            ['J', 'Thanks, Mina. How many people answered the survey?'],
            ['M', 'Good question. About eight hundred users answered.'],
            ['B', 'Do we know if shorter lessons really keep people longer?'],
            ['M', 'Honestly, I’m not sure yet. That’s why I’d like to test it with ten percent of new users first.'],
            ['C', 'And what about users who like long lessons?'],
            ['M', 'Let me come back to that. I don’t want to guess, so I’ll check the data and send an answer by Friday.']
          ],
          gloss: [['good question', 'いい質問ですね', 3, 'a polite way to start answering a question'], ['honestly', '正直に言うと', 3, 'used before telling the truth, even if it is not perfect'], ['come back to', 'あとで戻る', 3, 'to talk about something again later'], ['guess', '推測する', 3, 'to give an answer without being sure']],
          qs: [
            { q: 'How does Mina answer when she does not know?', a: 'She says she is not sure and suggests a test.', bad: ['She makes up a number.', 'She changes the topic.', 'She asks Jake to answer.'], star: 3 },
            { q: 'Why does Mina say "Let me come back to that"?', a: 'She wants to check the data instead of guessing.', bad: ['She did not hear the question.', 'She disagrees with Carlos.', 'She is out of time.'], star: 3 },
            { q: 'How many users answered the survey?', a: 'About 800', bad: ['About 80', 'About 8,000', 'Ten percent'], star: 2 }
          ] }
      ] },
      { id: 'c2f', code: 'ENG 417', title: '専門語彙（金融）', titleT: 'Specialist vocabulary (finance)', credits: 3, cat: 'maj', goals: [['Read the main financial statements', ['fs1']], ['Use the words of stocks and bonds', ['fs2']], ['Explain funds and how they are run', ['fs3']], ['Talk about risk and the rules of finance', ['fs4']], ['Follow the words of the whole economy', ['fs5']]], units: [
        { id: 'fs1', title: '財務諸表', titleT: 'Financial statements', icon: '📒', kind: 'vocab',
          words: [
            ['balance sheet', '貸借対照表', 3, '⚖️', 'a list of what a company owns and owes on one day'], ['income statement', '損益計算書', 3, '🧾', 'a report of sales, costs and profit over a period'],
            ['cash flow', 'キャッシュフロー', 3, '💧', 'the money that actually comes in and goes out'], ['liability', '負債', 3, '⛓️', 'money or a duty that a company owes'],
            ['depreciation', '減価償却', 2, '📉', 'spreading the cost of a machine or building over the years it is used'], ['operating income', '営業利益', 3, '🏭', 'profit from the main business, before interest and tax'],
            ['net income', '純利益', 3, '🥅', 'the profit left after all costs, interest and tax'], ['inventory', '在庫', 2, '📦', 'goods a company has but has not sold yet'],
            ['receivables', '売掛金', 2, '📨', 'money customers owe a company for things already sold'], ['write-off', '償却・損失処理', 2, '🗑️', 'removing the value of something that is lost from the accounts']
          ],
          sentences: [
            { s: 'Net income is the profit after all costs and taxes.', m: '純利益は、すべての費用と税金を引いたあとの利益だ。', blank: 'Net', opts: ['Net', 'Gross', 'Operating', 'Total'], star: 3 },
            { s: 'Strong cash flow lets the firm pay its debts.', m: '強いキャッシュフローで会社は借金を返せる。', blank: 'cash', opts: ['cash', 'cost', 'case', 'cast'], star: 3 },
            { s: 'Inventory piled up because demand slowed.', m: '需要が鈍ったので在庫が積み上がった。', blank: 'Inventory', opts: ['Inventory', 'Invention', 'Investment', 'Invoice'], star: 2 }
          ] },
        { id: 'fs2', title: '株と債券', titleT: 'Stocks and bonds', icon: '📜', kind: 'vocab',
          words: [
            ['convertible bond', '転換社債', 2, '🔄', 'a bond that can be changed into shares'], ['coupon', '利札・表面利率', 2, '🎟️', 'the regular interest a bond pays'],
            ['maturity', '満期', 3, '⏰', 'the date when a bond must be paid back'], ['principal', '元本', 3, '💰', 'the original amount of money lent or invested'],
            ['default', '債務不履行', 3, '💥', 'failing to pay back a debt'], ['issuer', '発行体', 2, '🏢', 'the company or government that sells a bond or share'],
            ['IPO', '新規株式公開', 3, '🔔', 'the first time a company sells its shares to the public'], ['earnings per share', '1株当たり利益（EPS）', 3, '🧮', 'a company’s profit divided by the number of its shares'],
            ['P/E ratio', '株価収益率（PER）', 3, '➗', 'the share price divided by earnings per share'], ['spread', 'スプレッド・利回り差', 2, '↔️', 'the difference between two prices or rates']
          ],
          sentences: [
            { s: 'The bond pays a coupon of 4% a year.', m: 'その債券は年4%の利札を払う。', blank: 'coupon', opts: ['coupon', 'cushion', 'column', 'counter'], star: 2 },
            { s: 'Investors fear the company may default.', m: '投資家は会社が債務不履行になるのを恐れている。', blank: 'default', opts: ['default', 'defeat', 'defend', 'delete'], star: 3 },
            { s: 'Its market cap passed one trillion dollars.', m: 'その時価総額は1兆ドルを超えた。', blank: 'cap', opts: ['cap', 'cup', 'cab', 'cape'], star: 3 },
            { s: 'You get your principal back at maturity.', m: '満期に元本が戻ってくる。', blank: 'maturity', opts: ['maturity', 'majority', 'minority', 'machinery'], star: 2 }
          ] },
        { id: 'fs3', title: 'ファンド', titleT: 'Funds', icon: '🧺', kind: 'vocab',
          words: [
            ['ETF', '上場投資信託', 3, '🧺', 'a fund that is bought and sold on a stock exchange like a share'], ['tracking error', 'トラッキングエラー', 2, '📏', 'how far a fund’s return differs from its index'],
            ['management fee', '運用報酬', 3, '🧾', 'the money a fund manager charges for running a fund'], ['net asset value', '基準価額', 2, '🏷️', 'the value of one unit of a fund'],
            ['mutual fund', '投資信託', 3, '🫙', 'a fund that pools money from many investors and invests it'], ['diversification', '分散投資', 3, '🌈', 'spreading money across many investments to lower risk'],
            ['benchmark', 'ベンチマーク', 3, '🎯', 'a standard used to judge how well an investment did'], ['redemption', '解約・償還', 2, '🚪', 'taking your money out of a fund, or paying back a bond'],
            ['active management', 'アクティブ運用', 2, '🕹️', 'choosing investments to try to beat the market'], ['passive investing', 'パッシブ投資', 3, '🛋️', 'following the market instead of trying to beat it']
          ],
          sentences: [
            { s: 'Index funds usually have a low expense ratio.', m: 'インデックスファンドはふつう経費率が低い。', blank: 'expense', opts: ['expense', 'expanse', 'expert', 'extent'], star: 3 },
            { s: 'I rebalance my portfolio once a year.', m: '年に1回ポートフォリオをリバランスする。', blank: 'rebalance', opts: ['rebalance', 'rebuild', 'rebound', 'rebel'], star: 3 },
            { s: 'The fund beat its benchmark last year.', m: 'そのファンドは昨年ベンチマークを上回った。', blank: 'benchmark', opts: ['benchmark', 'bookmark', 'landmark', 'trademark'], star: 2 }
          ] },
        { id: 'fs4', title: 'リスクとルール', titleT: 'Risk and regulation', icon: '🛡️', kind: 'vocab',
          words: [
            ['compliance', 'コンプライアンス・法令遵守', 3, '✅', 'following the laws and rules that apply to a business'], ['disclosure', '開示', 3, '📢', 'making information public, as the law requires'],
            ['insider trading', 'インサイダー取引', 3, '🤫', 'trading shares using secret company information; it is illegal'], ['fiduciary duty', '受託者責任', 2, '🤲', 'the duty to act in the best interest of the person whose money you manage'],
            ['suitability', '適合性', 2, '🧩', 'whether a product fits a customer’s needs and risk level'], ['counterparty', '取引相手', 2, '🤝', 'the other side in a financial deal'],
            ['collateral', '担保', 3, '🏠', 'something you promise to give up if you cannot repay a loan'], ['margin call', '追証', 2, '📞', 'a demand to add money when a borrowed investment loses value'],
            ['stress test', 'ストレステスト', 2, '🧯', 'a check of how a bank would do in a very bad economy'], ['regulator', '規制当局', 3, '👮', 'an official body that makes and checks the rules']
          ],
          sentences: [
            { s: 'The bank failed to meet compliance rules.', m: 'その銀行は法令遵守のルールを守れなかった。', blank: 'compliance', opts: ['compliance', 'complaint', 'compliment', 'completion'], star: 3 },
            { s: 'Exporters hedge against currency moves.', m: '輸出企業は為替の動きに備えてヘッジする。', blank: 'hedge', opts: ['hedge', 'hide', 'edge', 'pledge'], star: 3 },
            { s: 'He used his apartment as collateral.', m: '彼は自分のマンションを担保にした。', blank: 'collateral', opts: ['collateral', 'colleague', 'collection', 'cultural'], star: 2 }
          ] },
        { id: 'fs5', title: 'マクロ経済', titleT: 'The whole economy', icon: '🌐', kind: 'vocab',
          words: [
            ['GDP', '国内総生産', 3, '🏗️', 'the total value of goods and services a country makes in a year'], ['CPI', '消費者物価指数', 3, '🛒', 'a measure of the prices of things people usually buy'],
            ['monetary policy', '金融政策', 3, '🏦', 'what a central bank does with interest rates and money'], ['fiscal policy', '財政政策', 3, '🏛️', 'what a government does with taxes and spending'],
            ['quantitative easing', '量的緩和', 2, '🖨️', 'when a central bank buys bonds to put more money into the economy'], ['yield curve', 'イールドカーブ', 2, '〽️', 'a line showing interest rates for loans of different lengths'],
            ['tariff', '関税', 3, '🚢', 'a tax on goods that come from another country'], ['trade deficit', '貿易赤字', 3, '➖', 'when a country buys more from abroad than it sells'],
            ['deflation', 'デフレ', 3, '🧊', 'when prices in general keep going down'], ['stagflation', 'スタグフレーション', 2, '🐌', 'high inflation and slow growth at the same time']
          ],
          sentences: [
            { s: 'GDP grew 2% in the last quarter.', m: '前の四半期に GDP は2%成長した。', blank: 'GDP', opts: ['GDP', 'CPI', 'IPO', 'ETF'], star: 3 },
            { s: 'The government raised tariffs on imported steel.', m: '政府は輸入鉄鋼の関税を引き上げた。', blank: 'tariffs', opts: ['tariffs', 'traffic', 'terrific', 'territory'], star: 2 },
            { s: 'Fiscal policy is decided by the government.', m: '財政政策は政府が決める。', blank: 'Fiscal', opts: ['Fiscal', 'Monetary', 'Physical', 'Final'], star: 3 }
          ] }
      ] },
      { id: 'c2i', code: 'ENG 418H', title: '通訳・翻訳入門', titleT: 'Intro to interpreting and translation', credits: 3, cat: 'maj', hard: true, goals: [['Know the basic words of interpreting and translation', ['it1']], ['Avoid false friends between Asian languages and English', ['it2']], ['Change big numbers between Asian and English units', ['it3']], ['Choose natural English over word-for-word translation', ['it4']]], units: [
        { id: 'it1', title: '通訳のことば', titleT: 'Words of interpreting', icon: '🎧', kind: 'vocab',
          words: [
            ['interpreter', '通訳者', 3, '🗣️', 'a person who changes spoken words into another language'], ['translator', '翻訳者', 3, '✍️', 'a person who changes written text into another language'],
            ['consecutive', '逐次の', 3, '⏯️', 'speaking after the speaker stops, in turns'], ['simultaneous', '同時の', 3, '🎙️', 'speaking at the same time as the speaker'],
            ['sight translation', 'サイトラ（目で見て訳す）', 2, '👀', 'reading a text and saying it aloud in another language'], ['source language', '起点言語', 3, '🅰️', 'the language you translate from'],
            ['target language', '目標言語', 3, '🅱️', 'the language you translate into'], ['register', '言葉の硬さ（文体）', 2, '🎚️', 'how formal or casual language is'],
            ['literal', '直訳の', 3, '🔤', 'following the exact words, not the meaning'], ['glossary', '用語集', 2, '📚', 'a list of special words and their meanings']
          ],
          sentences: [
            { s: 'She works as a simultaneous interpreter.', m: '彼女は同時通訳者として働いている。', blank: 'simultaneous', opts: ['simultaneous', 'consecutive', 'literal', 'similar'], star: 3 },
            { s: 'A literal translation can sound strange.', m: '直訳は不自然に聞こえることがある。', blank: 'literal', opts: ['literal', 'liberal', 'lateral', 'literary'], star: 3 },
            { s: 'Make a glossary before the meeting.', m: '会議の前に用語集を作りなさい。', blank: 'glossary', opts: ['glossary', 'grocery', 'gallery', 'glossy'], star: 2 }
          ] },
        { id: 'it2', title: 'にせの友だち', titleT: 'False friends', icon: '🎭', kind: 'vocab',
          words: [
            ['complaint', '苦情（「クレーム」ではない）', 3, '😤', 'saying you are unhappy about something; a "claim" in English means saying something is true or asking for money you are owed'],
            ['apartment', 'マンション・アパート', 3, '🏢', 'a home in a large building; a "mansion" in English is a very large, rich house'],
            ['outlet', 'コンセント', 3, '🔌', 'the place in a wall where you plug things in'],
            ['slim', 'スマートな（体形）', 2, '🧍', 'thin in an attractive way; "smart" in English usually means clever'],
            ['part-time job', 'アルバイト', 3, '⏱️', 'paid work for only some hours of the week'],
            ['celebrity', '芸能人（「タレント」ではない）', 2, '🌟', 'a famous person; "talent" in English means a natural skill'],
            ['tense', '緊張した', 2, '😬', 'nervous and not relaxed; "high tension" is not used to mean excited'],
            ['free of charge', '無料の（「サービス」）', 3, '🎁', 'costing nothing; "service" in English means help or work done for customers'],
            ['laptop', 'ノートパソコン', 3, '💻', 'a small computer you can carry; "notebook" usually means a paper book'],
            ['signature', 'サイン（署名）', 3, '✒️', 'your name written by hand; a famous person gives an "autograph"']
          ],
          sentences: [
            { s: 'I want to make a complaint about the noise.', m: '騒音について苦情を言いたい。', blank: 'complaint', opts: ['complaint', 'claim', 'compliment', 'comment'], star: 3 },
            { s: 'Is there an outlet near the desk?', m: '机の近くにコンセントはありますか？', blank: 'outlet', opts: ['outlet', 'consent', 'concert', 'outlook'], star: 3 },
            { s: 'Please put your signature here.', m: 'ここに署名してください。', blank: 'signature', opts: ['signature', 'sign', 'signal', 'autograph'], star: 2 }
          ] },
        { id: 'it3', title: '数字を訳す', titleT: 'Interpreting numbers', icon: '🔢', kind: 'read',
          text: 'Numbers are where interpreters make the most mistakes, especially between East Asian languages and English. Japanese, Korean and Chinese count in groups of four zeros. They have one word for 10,000 (man in Japanese and Korean, wan in Chinese) and the next word for 100,000,000 (oku, eok, yi). English counts in groups of three: thousand, million, billion, trillion. So "one man" is ten thousand, "ten man" is a hundred thousand, "a hundred man" is one million, and "one oku" is one hundred million. "Ten oku" is one billion. A useful trick is to write the number with commas every three digits before you say it. For example, "three oku and five thousand man" becomes 350,000,000, which you read as three hundred and fifty million. Professional interpreters often write numbers down at once, even when they remember everything else. When you are not sure, it is better to give the exact number slowly than to guess quickly, because one wrong zero can change a deal.',
          gloss: [
            ['especially', '特に', 3, 'more than usual; in particular'], ['zeros', 'ゼロ（の桁）', 2, 'the number 0, many times'],
            ['digits', '桁・数字', 3, 'the single numbers 0 to 9 that make up a number'], ['commas', 'コンマ', 2, 'the mark , used to separate groups of digits'],
            ['professional', 'プロの', 2, 'doing a job with training and skill'], ['at once', 'すぐに', 2, 'immediately'],
            ['exact', '正確な', 3, 'completely correct in every detail'], ['count', '数える', 2, 'to say numbers in order; to work out how many']
          ],
          qs: [
            { q: 'How do you say "one oku" (100,000,000) in English?', a: 'One hundred million.', bad: ['One billion.', 'Ten million.', 'One million.'], star: 3 },
            { q: 'How do you say "ten man" (100,000) in English?', a: 'A hundred thousand.', bad: ['Ten thousand.', 'One million.', 'Ten million.'], star: 3 },
            { q: 'How do you read 350,000,000?', a: 'Three hundred and fifty million.', bad: ['Thirty-five million.', 'Three billion five hundred million.', 'Three million five hundred thousand.'], star: 3 },
            { q: 'What trick does the text suggest?', a: 'Write the number with commas every three digits.', bad: ['Always round to the nearest billion.', 'Count in groups of four zeros.', 'Guess quickly to save time.'], star: 2 }
          ] },
        { id: 'it4', title: '直訳しない', titleT: 'Beyond word for word', icon: '🌉', kind: 'read',
          text: 'A good translation sounds as if it was first written in the target language. Word-for-word translation often fails because languages package ideas differently. For example, a polite Asian request may begin with an apology, such as "Sorry to bother you, but…". In English the same politeness is often carried by a question: "Could you possibly…?" Many Asian sentences also leave out the subject when it is clear, but English almost always needs one. Fixed phrases are another trap. A phrase used at the end of a business email to ask for kind treatment has no direct English match, so translators write something natural, like "Thank you for your help" or "I look forward to working with you." The skill is to keep the meaning, the purpose and the level of politeness, and to change the words as much as needed. A simple test: if an English speaker would never say it, rewrite it.',
          gloss: [
            ['package', '包む・まとめる', 2, 'to put things together in a certain form'], ['apology', '謝罪', 3, 'saying you are sorry'],
            ['bother', '邪魔をする', 2, 'to annoy or interrupt someone'], ['politeness', '丁寧さ', 3, 'behaving or speaking in a kind and respectful way'],
            ['subject', '主語', 3, 'the person or thing that does the action in a sentence'], ['fixed phrase', '決まり文句', 3, 'a group of words always used together in the same way'],
            ['purpose', '目的', 2, 'the reason for doing something'], ['rewrite', '書き直す', 2, 'to write something again in a different way']
          ],
          qs: [
            { q: 'What is the main message of the text?', a: 'Keep the meaning and politeness, and change the words as needed.', bad: ['Always translate every word exactly.', 'English has no polite requests.', 'Never use questions in requests.'], star: 3 },
            { q: 'How does English often show politeness in a request?', a: 'With a question like "Could you possibly…?"', bad: ['With a long apology at the start.', 'By leaving out the subject.', 'With a fixed phrase at the end.'], star: 3 },
            { q: 'What does English almost always need that Asian sentences may leave out?', a: 'A subject.', bad: ['An apology.', 'A fixed phrase.', 'A question mark.'], star: 2 },
            { q: 'What is the simple test in the text?', a: 'If an English speaker would never say it, rewrite it.', bad: ['If it is short, it is correct.', 'If it has an apology, it is polite.', 'If it is literal, it is natural.'], star: 2 }
          ] }
      ] },
      { id: 'g1', code: 'ENG 419H', title: '卒業研究（英文レポート）', titleT: 'Senior thesis (English report)', credits: 6, cat: 'req', hard: true, core: true, soon: true },
      { id: 'g2', code: 'ENG 420', title: 'ゼミ II', titleT: 'Seminar II', credits: 3, cat: 'req', soon: true },
      { id: 'g3', code: 'ENG 421', stage: 3, title: '教養：科学と技術の英語', titleT: 'Gen ed: science and technology in English', credits: 3, cat: 'gen', area: 'science', soon: true },
      { id: 'g4', code: 'ENG 422', stage: 2, title: '教養：アメリカの政治と社会', titleT: 'Gen ed: American Government and Society', credits: 3, cat: 'gen', area: 'society', soon: true },
      { id: 'g5', code: 'ENG 423', title: '専攻選択：英語の歴史', titleT: 'Major elective: history of English', credits: 3, cat: 'maj', soon: true }
    ] }
  ]
};
