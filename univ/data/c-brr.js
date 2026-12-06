/* 補講：ラテン語・ギリシャ語の語根（brr）を14講に（2026-12-06 ひびき「補講を改善して講座としてつくりあげたい」→ カード「聞き取りから、順に全部」）。
   英語語彙の6段の B2（「語根をまとめる」。2026-12-06 ひびき「I IIとか使わずにA1~B2+」）。名前は 2027年1月版から「英語語彙 B2：ラテン語・ギリシャ語の語根」。
   語根の科目の形：最初の紹介カードに 💡 話のつかみ（u.pre）と「この講の部品」（u.kit）→ 部品を1つずつ覚える（例の語5つ）→ 問い。分解の講は長い語を部品に分ける。
   前の4講（br1〜br4）の id と中身はそのまま。足したのは br5〜br14。ほかの語根の科目（形態論 I・語根 II・語根 III）にある部品は入れない（記録のキーが重なるため）。
   学習目標の文は変えず、講の割り当てだけ広げた。まだ14講そろっていなかった（準備中の）科目を開くので、新しい科目と同じあつかい。 */
(() => {
  const en = (window.LANG_PACKS || {}).en; if (!en) return;
  let sj = null; en.levels.forEach(l => l.subjects.forEach(x => { if (x.id === 'brr') sj = x; }));
  if (!sj || sj.units.length >= 14) return;
  const by = {}; sj.units.forEach(u => { by[u.id] = u; });
  const H = 'この講の部品';
  const K = (n, nT, ex) => ({ h: H, n, nT, ex });
  const Rt = (id, title, titleT, icon, pre, kit, list) => ({ id, title, titleT, icon, kind: 'roots', pre, kit, list });
  const Bd = (id, title, titleT, icon, pre, kit, list) => ({ id, title, titleT, icon, kind: 'build', pre, kit, list });
  Object.assign(by.br1, { pre: 'Un- alone can turn about 2,000 common English words into their opposites.', kit: K('前につく部品は、語の意味に「ない・反対・多すぎ」などを足します。', 'A prefix in front adds a meaning such as not, opposite or too much.', [['un- / dis-', 'not'], ['mis-', 'wrongly'], ['over- / under-', 'too much / too little']]) });
  Object.assign(by.br2, { pre: 'About half of all English words come from Latin, often through French.', kit: K('ラテン語の語根は、英語の「漢字」のような芯です。', 'Latin roots are like the kanji of English: the core of meaning.', [['vis / vid', 'see'], ['scrib / script', 'write'], ['mit / miss', 'send']]) });
  Object.assign(by.br3, { pre: 'Most science and technology words are built from Greek parts.', kit: K('ギリシャ語の語根は、科学と技術の語に多い部品です。', 'Greek roots are common in science and technology words.', [['bio', 'life'], ['tele', 'far'], ['-logy', 'study of']]) });
  Object.assign(by.br4, { pre: 'A 14-letter word is often just three or four small parts you already know.', kit: K('長い語は、前 ＋ 芯 ＋ 後ろ に分けると読めます。', 'Split a long word into front + core + end, and it becomes readable.', [['un + pre + dict + able', 'cannot be said before'], ['trans + port + ation', 'carrying across']]) });
  const add = [
    // ---- 前の部品 ----
    Rt('br5', '数と大きさの部品', 'Prefixes for number and size', '🔢', 'A bicycle has two wheels and a tricycle has three. What is a unicycle?',
      K('数（1・2・3・100）と大きさ（とても大きい・小さい）を表す部品です。', 'These prefixes show number (one, two, three, hundred) and size (huge, tiny).', [['uni- / mono-', 'one'], ['bi- / tri-', 'two / three'], ['mega- / mini-', 'huge / small']]),
      [['uni-', '1つ', 'uniform', 3, 'one'], ['mono-', '1つ・ひとり', 'monologue', 2, 'one; alone'], ['bi-', '2つ', 'bicycle', 3, 'two'], ['tri-', '3つ', 'triangle', 3, 'three'], ['cent-', '100', 'century', 3, 'hundred'],
       ['mega-', 'とても大きい', 'megaphone', 2, 'very large'], ['mini-', '小さい', 'minimum', 3, 'small'], ['ultra-', '〜をこえた', 'ultraviolet', 2, 'beyond; extremely'], ['super-', '上に・こえて', 'supermarket', 3, 'above; more than'], ['hyper-', '過度に', 'hyperactive', 2, 'too much; over']]),
    Rt('br6', '場所と向きの部品', 'Prefixes for place and direction', '🧭', 'Why does "extraordinary" mean amazing? Extra- means outside: outside the ordinary.',
      K('「どこへ・どこから・まわり・外・中」を表す部品です。', 'These prefixes show where: to, away, around, outside, inside.', [['ad- / ab-', 'toward / away'], ['circum-', 'around'], ['extra- / intra-', 'outside / inside']]),
      [['ad-', '〜へ', 'advance', 3, 'to; toward'], ['ab-', '〜から離れて', 'absent', 3, 'away from'], ['circum-', 'まわりに', 'circumstance', 2, 'around'], ['extra-', '外の・こえた', 'extraordinary', 3, 'outside; beyond'], ['intra-', '中の', 'intranet', 2, 'inside; within'],
       ['peri-', 'まわり', 'perimeter', 2, 'around'], ['se-', '離して', 'select', 2, 'apart'], ['ob-', '〜に向かって・さからって', 'obstacle', 2, 'against; in the way'], ['en- / em-', '〜の中へ・〜にする', 'enable', 3, 'in; make'], ['fore-', '前に', 'forecast', 3, 'before; front']]),
    // ---- ラテン語 ----
    Rt('br7', 'ラテン語：体と命', 'Latin roots: body and life', '🫀', 'A pedestrian walks on foot, and a pedal is pushed by the foot. Both come from Latin ped, foot.',
      K('体の部分と「生きる・死ぬ・生まれる」を表すラテン語の語根です。', 'Latin roots for body parts and for living, dying and being born.', [['corp', 'body'], ['manu', 'hand'], ['vit / viv', 'life']]),
      [['corp', '体', 'corporation', 3, 'body'], ['manu', '手', 'manual', 3, 'hand'], ['ped', '足', 'pedestrian', 2, 'foot'], ['cord / cour', '心', 'courage', 2, 'heart'], ['vit / viv', '命・生きる', 'vital', 3, 'life; live'],
       ['mort', '死', 'mortal', 2, 'death'], ['nat', '生まれる', 'native', 3, 'born'], ['spir', '息', 'inspire', 2, 'breathe'], ['carn', '肉', 'carnivore', 2, 'flesh; meat'], ['dent', '歯', 'dentist', 3, 'tooth']]),
    Rt('br8', 'ラテン語：考えることば', 'Latin roots: thinking and saying', '💭', 'To recognize something is to "know it again": re + cogn, know.',
      K('「知る・考える・言う・作る・進む」を表すラテン語の語根です。', 'Latin roots for knowing, thinking, saying, making and moving forward.', [['cogn / sci', 'know'], ['loqu / locut', 'speak'], ['fac / fect', 'make; do']]),
      [['cogn', '知る', 'recognize', 3, 'know'], ['sci', '知る', 'science', 3, 'know'], ['loqu / locut', '話す', 'eloquent', 2, 'speak'], ['ment', '心・考え', 'mental', 3, 'mind'], ['memor', '覚える', 'memory', 3, 'remember'],
       ['nounc / nunc', '告げる', 'announce', 3, 'say; report'], ['ver', '本当の', 'verify', 2, 'true'], ['fac / fect', '作る・する', 'factory', 3, 'make; do'], ['cur / curs', '走る', 'current', 2, 'run'], ['grad / gress', '歩む・段', 'progress', 3, 'step; go']]),
    Rt('br9', 'ラテン語：人と町', 'Latin roots: people and places', '🏙️', 'A city in Latin was civitas, the place of citizens. That is why civil and civilization share a root.',
      K('人の集まり・家族・家・土地・町を表すラテン語の語根です。', 'Latin roots for people, family, home, land and cities.', [['civ / popul', 'citizen / people'], ['mater / pater', 'mother / father'], ['terr / urb', 'land / city']]),
      [['civ', '市民', 'civil', 3, 'citizen'], ['popul', '人々', 'popular', 3, 'people'], ['soci', '仲間', 'social', 3, 'companion; group'], ['mater / matr', '母', 'maternal', 2, 'mother'], ['pater / patr', '父', 'paternal', 2, 'father'],
       ['dom', '家', 'domestic', 2, 'house; home'], ['terr', '土地', 'territory', 3, 'land; earth'], ['urb', '都市', 'urban', 3, 'city'], ['migr', '移る', 'migrate', 2, 'move; wander'], ['hab / hibit', '持つ・住む', 'habitat', 2, 'have; live']]),
    // ---- ギリシャ語 ----
    Rt('br10', 'ギリシャ語：体と医学', 'Greek roots: body and medicine', '🩺', 'Doctors say "cardiac" instead of "heart" because medicine took its words from Greek.',
      K('病院のことばの多くは、ギリシャ語の部品でできています。', 'Many hospital words are made of Greek parts.', [['cardi', 'heart'], ['derm', 'skin'], ['-itis', 'swelling; illness']]),
      [['cardi', '心臓', 'cardiac', 3, 'heart'], ['derm', '皮ふ', 'dermatology', 2, 'skin'], ['neur', '神経', 'neuron', 2, 'nerve'], ['gastr', '胃', 'gastric', 2, 'stomach'], ['hem / hemat', '血', 'hemoglobin', 2, 'blood'],
       ['ortho', 'まっすぐ・正しい', 'orthodontist', 2, 'straight; correct'], ['oste', '骨', 'osteoporosis', 2, 'bone'], ['-itis', '炎症', 'arthritis', 2, 'swelling; illness'], ['-algia', '痛み', 'nostalgia', 2, 'pain'], ['pharm', '薬', 'pharmacy', 3, 'drug; medicine']]),
    Rt('br11', 'ギリシャ語：考えと世界', 'Greek roots: ideas and the world', '🌌', 'Philosophy means "love of wisdom": phil, love + sophy, wisdom.',
      K('人・愛・はじまり・宇宙・色・動きなど、考えと世界を表す部品です。', 'Greek roots for people, love, beginnings, the universe, color and movement.', [['anthrop', 'human'], ['phil', 'love'], ['cosm', 'world; order']]),
      [['anthrop', '人間', 'anthropology', 2, 'human'], ['phil', '愛する', 'philosophy', 3, 'love'], ['arch', 'はじめ・支配', 'architect', 2, 'first; ruler'], ['cosm', '宇宙・秩序', 'cosmos', 2, 'world; order'], ['chrom', '色', 'chromosome', 2, 'color'],
       ['cine / kine', '動き', 'cinema', 2, 'movement'], ['techn', '技', 'technique', 3, 'skill; art'], ['pan', 'すべて', 'pandemic', 2, 'all'], ['homo', '同じ', 'homogeneous', 2, 'same'], ['hetero', 'ちがう', 'heterogeneous', 2, 'different']]),
    // ---- 分解 ----
    Bd('br12', '分解：ふだんの語', 'Taking apart everyday words', '🧩', 'Manufacture once meant "made by hand." Factories changed the meaning, but the parts stayed.',
      K('ふだんの語も、知っている部品でできています。', 'Everyday words are made of parts you know.', [['manu + fact + ure', 'made by hand'], ['re + cogn + ize', 'know again']]),
      [['manufacture', ['manu', 'fact', 'ure'], '手＋作る＋こと', '製造する', 3, 'hand + make + act', 'to make goods, usually in a factory'],
       ['recognize', ['re', 'cogn', 'ize'], 'もう一度＋知る＋する', '見覚えがある・認める', 3, 'again + know + make', 'to know someone or something you have seen before'],
       ['circumstance', ['circum', 'stance'], 'まわり＋立つもの', '状況', 2, 'around + standing', 'the facts around an event'],
       ['monologue', ['mono', 'logue'], '1人＋話', '独白', 2, 'one + speech', 'a long speech by one person'],
       ['abnormal', ['ab', 'norm', 'al'], '離れて＋ふつう＋の', '異常な', 3, 'away + rule + of', 'not normal'],
       ['extraordinary', ['extra', 'ordin', 'ary'], '外＋ふつう＋の', 'ふつうでない・すばらしい', 3, 'outside + order + of', 'very unusual or special'],
       ['forecast', ['fore', 'cast'], '前に＋投げる', '予報', 3, 'before + throw', 'a statement about what will happen'],
       ['minimum', ['mini', 'mum'], '小さい＋いちばん', '最小', 3, 'small + most', 'the smallest amount possible']]),
    Bd('br13', '分解：健康と科学', 'Taking apart health and science words', '🔬', 'Arthritis looks hard, but it is just arthr, joint + itis, swelling.',
      K('医学と科学の長い語は、ギリシャ語とラテン語の部品の組み合わせです。', 'Long medical and science words combine Greek and Latin parts.', [['cardi + ology', 'study of the heart'], ['derm + at + itis', 'skin swelling']]),
      [['cardiology', ['cardi', 'ology'], '心臓＋学問', '心臓学', 2, 'heart + study of', 'the study and treatment of the heart'],
       ['dermatitis', ['derm', 'at', 'itis'], '皮ふ＋炎症', '皮ふ炎', 2, 'skin + swelling', 'red, painful skin'],
       ['neuralgia', ['neur', 'algia'], '神経＋痛み', '神経痛', 2, 'nerve + pain', 'sharp pain along a nerve'],
       ['mortality', ['mort', 'al', 'ity'], '死＋の＋こと', '死亡率', 2, 'death + of + state', 'the number of deaths in a group'],
       ['pharmacist', ['pharm', 'ac', 'ist'], '薬＋人', '薬剤師', 3, 'drug + person', 'a person who prepares and sells medicine'],
       ['vitality', ['vit', 'al', 'ity'], '命＋の＋こと', '活力', 2, 'life + of + state', 'energy and strength'],
       ['chronic', ['chron', 'ic'], '時間＋の', '慢性の', 3, 'time + of', 'lasting a long time'],
       ['heterogeneous', ['hetero', 'gen', 'eous'], 'ちがう＋種類＋の', '不均一な', 2, 'different + kind + of', 'made of different kinds']]),
    Bd('br14', '分解：社会とニュース', 'Taking apart words in the news', '🗞️', 'Philanthropy is "love of humans": rich people giving money for others.',
      K('ニュースの長い語は、人・町・動き・愛の部品から読めます。', 'Long news words can be read from parts for people, cities, movement and love.', [['popul + ation', 'the people of a place'], ['phil + anthrop + y', 'love of humans']]),
      [['population', ['popul', 'ation'], '人々＋こと', '人口', 3, 'people + act', 'the number of people living in a place'],
       ['civilization', ['civ', 'il', 'iz', 'ation'], '市民＋の＋する＋こと', '文明', 3, 'citizen + of + make + act', 'a developed society with cities and culture'],
       ['migration', ['migr', 'ation'], '移る＋こと', '移住', 3, 'move + act', 'moving from one place to live in another'],
       ['philanthropy', ['phil', 'anthrop', 'y'], '愛する＋人間＋こと', '慈善活動', 2, 'love + human + act', 'giving money or time to help other people'],
       ['domestic', ['dom', 'estic'], '家＋の', '国内の・家庭の', 3, 'home + of', 'inside a country or a home'],
       ['urbanization', ['urb', 'an', 'iz', 'ation'], '都市＋の＋する＋こと', '都市化', 2, 'city + of + make + act', 'more and more people moving to cities'],
       ['technology', ['techn', 'ology'], '技＋学問', '技術', 3, 'skill + study of', 'tools and machines made with science'],
       ['pandemic', ['pan', 'dem', 'ic'], 'すべて＋人々＋の', '世界的大流行', 3, 'all + people + of', 'a disease that spreads over the whole world']])
  ];
  add.forEach(u => { by[u.id] = u; });
  sj.units = ['br1', 'br5', 'br6', 'br2', 'br7', 'br8', 'br9', 'br3', 'br10', 'br11', 'br4', 'br12', 'br13', 'br14'].map(id => by[id]);
  sj.goals = [['Know common prefixes and what they add', ['br1', 'br5', 'br6']], ['Know common Latin roots', ['br2', 'br7', 'br8', 'br9']], ['Know common Greek roots', ['br3', 'br10', 'br11']], ['Take long words apart to guess their meaning', ['br4', 'br12', 'br13', 'br14']]];
  sj.descT = 'Latin and Greek roots are the kanji of English. Learn about 100 parts, from everyday prefixes to the roots of medicine, science and the news, and read long words by taking them apart.';
  sj.desc = 'ラテン語・ギリシャ語の語根は、英語の「漢字」。ふだんの前の部品から、医学・科学・ニュースの語根まで約100の部品を学び、長い語を分解して読めるようにします。';
  // 例の語（データの1つ ＋ ここの4つ ＝ 5つ。en-roots.js と同じ決まり）
  Object.assign(window.EN_ROOTS = window.EN_ROOTS || {}, {
    'uni-': ['unit', 'unique', 'universe', 'unify'], 'mono-': ['monotone', 'monopoly', 'monorail', 'monolingual'], 'bi-': ['bilingual', 'biweekly', 'binoculars', 'billion'], 'tri-': ['triple', 'tricycle', 'trio', 'triathlon'], 'cent-': ['cent', 'percent', 'centimeter', 'centennial'],
    'mega-': ['megabyte', 'megacity', 'megastore', 'megahit'], 'mini-': ['minibus', 'miniature', 'minimal', 'minimize'], 'ultra-': ['ultrasound', 'ultramodern', 'ultralight', 'ultrafine'], 'super-': ['superhero', 'supervisor', 'superior', 'superstar'], 'hyper-': ['hypertension', 'hyperlink', 'hypersensitive', 'hyperinflation'],
    'ad-': ['adapt', 'adjust', 'admit', 'address'], 'ab-': ['absorb', 'abnormal', 'abuse', 'abroad'], 'circum-': ['circumference', 'circumvent', 'circus', 'circulate'], 'extra-': ['extracurricular', 'extraterrestrial', 'extreme', 'extravagant'], 'intra-': ['intravenous', 'intramural', 'intrastate', 'intracellular'],
    'peri-': ['period', 'periscope', 'peripheral', 'perimeter'], 'se-': ['separate', 'secure', 'segregate', 'seclude'], 'ob-': ['object', 'obstruct', 'obvious', 'oppose'], 'en- / em-': ['enjoy', 'encourage', 'empower', 'endanger'], 'fore-': ['forehead', 'foresee', 'foreword', 'foremost'],
    'corp': ['corpse', 'corporal', 'corps', 'incorporate'], 'manu': ['manuscript', 'manufacture', 'manicure', 'manipulate'], 'ped': ['pedal', 'pedicure', 'centipede', 'impede'], 'cord / cour': ['cordial', 'encourage', 'accord', 'discord'], 'vit / viv': ['vitamin', 'survive', 'vivid', 'revive'],
    'mort': ['mortgage', 'immortal', 'mortuary', 'mortality'], 'nat': ['nation', 'nature', 'natal', 'innate'], 'spir': ['spirit', 'respiration', 'expire', 'conspire'], 'carn': ['carnival', 'carnation', 'reincarnation', 'carnivorous'], 'dent': ['dental', 'denture', 'trident', 'indent'],
    'cogn': ['cognitive', 'incognito', 'cognition', 'precognition'], 'sci': ['conscious', 'conscience', 'scientist', 'omniscient'], 'loqu / locut': ['colloquial', 'soliloquy', 'loquacious', 'elocution'], 'ment': ['mention', 'mentality', 'comment', 'dementia'], 'memor': ['memorize', 'memorial', 'commemorate', 'memorandum'],
    'nounc / nunc': ['pronounce', 'denounce', 'pronunciation', 'renounce'], 'ver': ['verdict', 'very', 'veracity', 'verifiable'], 'fac / fect': ['effect', 'perfect', 'facility', 'affect'], 'cur / curs': ['occur', 'cursor', 'recur', 'excursion'], 'grad / gress': ['grade', 'graduate', 'aggressive', 'congress'],
    'civ': ['civilian', 'civic', 'civilization', 'civility'], 'popul': ['population', 'populate', 'populous', 'populist'], 'soci': ['society', 'associate', 'sociology', 'sociable'], 'mater / matr': ['maternity', 'matrix', 'matriarch', 'material'], 'pater / patr': ['patron', 'patriot', 'paternity', 'pattern'],
    'dom': ['dominate', 'domain', 'dome', 'domesticate'], 'terr': ['terrace', 'terrain', 'terrestrial', 'Mediterranean'], 'urb': ['suburb', 'urbanize', 'suburban', 'urbane'], 'migr': ['migrant', 'immigration', 'emigrate', 'migratory'], 'hab / hibit': ['habit', 'inhabit', 'exhibit', 'prohibit'],
    'cardi': ['cardiology', 'cardiologist', 'cardiogram', 'cardiovascular'], 'derm': ['epidermis', 'dermatitis', 'dermatologist', 'hypodermic'], 'neur': ['neurology', 'neurotic', 'neuroscience', 'neural'], 'gastr': ['gastritis', 'gastronomy', 'gastroenterology', 'gastrointestinal'], 'hem / hemat': ['hemorrhage', 'hemophilia', 'hematology', 'anemia'],
    'ortho': ['orthopedic', 'orthodox', 'orthography', 'orthotics'], 'oste': ['osteopath', 'osteoarthritis', 'osteology', 'periosteum'], '-itis': ['tonsillitis', 'bronchitis', 'gastritis', 'tendinitis'], '-algia': ['neuralgia', 'myalgia', 'analgesic', 'fibromyalgia'], 'pharm': ['pharmacist', 'pharmaceutical', 'pharmacology', 'pharma'],
    'anthrop': ['philanthropy', 'misanthrope', 'anthropologist', 'anthropomorphic'], 'phil': ['philanthropy', 'philharmonic', 'bibliophile', 'Philadelphia'], 'arch': ['archive', 'monarch', 'hierarchy', 'archaeology'], 'cosm': ['cosmic', 'cosmopolitan', 'cosmetic', 'microcosm'], 'chrom': ['chrome', 'monochrome', 'chromatic', 'polychrome'],
    'cine / kine': ['kinetic', 'cinematic', 'kinesiology', 'cinematography'], 'techn': ['technology', 'technical', 'technician', 'polytechnic'], 'pan': ['panorama', 'pantheon', 'panacea', 'pan-Asian'], 'homo': ['homogeneous', 'homonym', 'homophone', 'homograph'], 'hetero': ['heterogeneity', 'heterodox', 'heterochromia', 'heteronym']
  });
})();
