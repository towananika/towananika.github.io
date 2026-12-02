/* 新英語（しんえいご）：いつもの英語の読み方（th・sh・ch・ng・ee・oo…）はそのまま使い、
   「同じ音なのにつづりがバラバラ」なところだけを直した英語。1つのつづり＝いつも1つの音。
   発音はアメリカ英語が元。
   もとにした試み：ウェブスター（1828, color/center）、簡易つづり委員会（1906, thru/tho/enuf）、
   シカゴ・トリビューンのつづり（1934〜, thru/tho）、SoundSpel・Truespel などの規則的なつづり案、フランクリンの表音アルファベット（1768）。
   rules:   [つづり, 音]（ホームの「決まり」表）
   chunks:  ひとかたまりで1つの音になるつづり（タイルで1枚になる）
   swap:    まちがえやすいつづりの組（おしい選択肢を作る）。昔のつづり（igh・ph・ea…）もわざと入れる
   letters: [つづり, どの音か, 例（ふつう → 新）, 読み上げ, 大事さ]
   words:   [ふつうのつづり, 新英語, 意味, 大事さ] */
(window.LANG_PACKS = window.LANG_PACKS || {}).nen = {
  id: 'nen', name: '新英語', self: 'New English', ui: 'en', aboutT: 'Unofficial: our own experimental English, not real English spelling. Letters keep their usual English sounds; the same sound is always spelled the same way. You learn it by respelling normal words.', tts: 'en-US', reform: true, unofficial: true,
  about: '非公式（自分たちで作った実験の英語）です。実際の英語のつづりではありません。いつもの英語の読み方はそのまま。同じ音はいつも同じつづりにそろえた英語です。ふつうのつづりを「矯正」して覚えます。',
  rules: [
    ['ee', 'see・me・sea → ee'], ['oo', 'food・book・you → oo'], ['ay', 'day・they・eight → ay'], ['ie', 'my・night・buy → ie'],
    ['oe', 'go・know・though → oe'], ['aw', 'law・office → aw'], ['ow', 'now・house → ow'], ['u', 'cup・money・enough → u'],
    ['o', 'hot・stock → o'], ['er', 'her・dollar・colonel → er'], ['air', 'share・there → air'],
    ['k', 'cat・back・school → k（c は使わない）'], ['s / z', 'city → s、is → z'], ['j', 'judge・giant → j'], ['f', 'phone・laugh → f'], ['kw', 'queen → kw']
  ],
  chunks: ['air', 'th', 'sh', 'ch', 'zh', 'ng', 'ee', 'oo', 'ay', 'ie', 'oe', 'aw', 'ow', 'oy', 'er', 'ar', 'or', 'kw'],
  swap: [['ee', 'i', 'ea', 'e'], ['oo', 'u', 'ew', 'ou'], ['ay', 'e', 'ai', 'ei'], ['ie', 'i', 'igh', 'y'], ['oe', 'o', 'ow', 'ou'], ['aw', 'o', 'au'],
    ['u', 'o', 'a', 'ou'], ['o', 'a', 'aw'], ['th', 't', 'd'], ['sh', 's', 'ch'], ['ch', 'sh', 'tch'], ['ng', 'n'], ['k', 'c', 'ck'], ['j', 'g', 'dg'],
    ['z', 's'], ['f', 'ph', 'gh'], ['er', 'ur', 'ar', 'or'], ['air', 'are', 'er'], ['kw', 'qu'], ['a', 'e'], ['i', 'e', 'y']],
  letters: [
    { id: 'l1', title: '母音のつづり', titleT: 'Vowel spellings', icon: 'ee',
      list: [
        ['ee', 'see の「イー」', 'she → shee', 'she', 3], ['oo', 'food の「ウー」', 'you → yoo', 'you', 3], ['ay', 'day の「エイ」', 'eight → ayt', 'eight', 3],
        ['ie', 'my の「アイ」', 'night → niet', 'night', 3], ['oe', 'go の「オウ」', 'know → noe', 'know', 3], ['u', 'cup の「ア」', 'money → munee', 'money', 3],
        ['o', 'hot の「ア（口を大きく）」', 'stock → stok', 'stock', 2], ['aw', 'law の「オー」', 'office → awfis', 'office', 2],
        ['ow', 'now の「アウ」', 'house → hows', 'house', 2], ['er', 'her の「アー（舌をまく）」', 'word → werd', 'word', 2]
      ] },
    { id: 'l2', title: '子音のつづり', titleT: 'Consonant spellings', icon: 'k',
      list: [
        ['k', 'cat の c・back の ck', 'cat → kat', 'cat', 3], ['s', 'city の c', 'city → sitee', 'city', 2], ['z', 'is の s', 'is → iz', 'is', 2],
        ['j', 'giant の g・judge の dge', 'giant → jieunt', 'giant', 2], ['f', 'phone の ph・laugh の gh', 'phone → foen', 'phone', 3],
        ['kw', 'queen の qu', 'queen → kween', 'queen', 2], ['th', 'think・this の th（そのまま）', 'the → thu', 'the', 3],
        ['air', 'share の are', 'share → shair', 'share', 2]
      ] }
  ],
  units: [
    { id: 'n1', title: 'いちばんよく使う語', titleT: 'Most common words', icon: '💬',
      words: [
        ['the', 'thu', '（その）', 3], ['said', 'sed', '言った', 3], ['have', 'hav', '持っている', 3], ['are', 'ar', '〜である', 3],
        ['was', 'wuz', '〜だった', 3], ['you', 'yoo', 'あなた', 3], ['they', 'thay', '彼ら', 2], ['people', 'peepul', '人々', 2],
        ['know', 'noe', '知っている', 3], ['could', 'kood', '〜できた', 2]
      ] },
    { id: 'n2', title: 'つづりがひどい語', titleT: 'Words with awful spelling', icon: '🌀',
      words: [
        ['night', 'niet', '夜', 3], ['through', 'throo', '〜を通って', 3], ['though', 'thoe', '〜だけれど', 3], ['enough', 'enuf', '十分な', 3],
        ['laugh', 'laf', '笑う', 2], ['one', 'wun', '1', 3], ['two', 'too', '2', 2], ['eight', 'ayt', '8', 2],
        ['women', 'wimin', '女性たち', 2], ['colonel', 'kernul', '大佐', 1]
      ] },
    { id: 'n3', title: 'お金と株', titleT: 'Money and stocks', icon: '📈',
      words: [
        ['money', 'munee', 'お金', 3], ['stock', 'stok', '株式', 3], ['market', 'markit', '市場', 3], ['price', 'pries', '価格', 3],
        ['share', 'shair', '株・分ける', 3], ['buy', 'bie', '買う', 3], ['dollar', 'doler', 'ドル', 2], ['interest', 'intrest', '金利・関心', 3],
        ['investor', 'invester', '投資家', 2], ['economy', 'ikonumee', '経済', 2]
      ] },
    { id: 'n4', title: '仕事のことば', titleT: 'Work words', icon: '💼',
      words: [
        ['business', 'biznis', '仕事・事業', 3], ['schedule', 'skejool', '予定', 3], ['colleague', 'koleeg', '同僚', 2], ['report', 'riport', '報告（書）', 3],
        ['deadline', 'dedlien', '締め切り', 3], ['email', 'eemayl', 'メール', 2], ['manager', 'manijer', '管理者', 2], ['question', 'kweschun', '質問', 3],
        ['office', 'awfis', '事務所', 2], ['receive', 'riseev', '受け取る', 3]
      ] }
  ]
};
