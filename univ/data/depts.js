/* 学科の紹介と、教養から生まれた新しい学科（2026-12-05）
   ひびき「学科紹介とか教育課程紹介とかあればいいな」「教養学科に力を入れたい」「関連に心理学科、哲学学科なども」「AI学科」。
   - 心理学科（psy）・哲学科（phi）・AI学科（ai）：教養学科（la）と同じしくみ（content: true。表示は選んだ言語、語の説明なし）。
     入門（100番台）→ 基礎（200番台）→ 中級（300番台）。応用は扱わない（ひびき「この十和名大学では応用は扱わない」）。4年は中級のゼミと卒業研究。
   - 開いている教養の科目（心理学入門・批判的思考など）は、同じ科目をそのまま共有する（講の記録は学科ごとに別）。
   - まだ中身のない科目は soon（準備中）。学科紹介の4年の道すじには出す。
   - DEPT_INTRO：学科紹介のページ（#dept/学科）の文。日本語（ja）と英語（en）。英語学科のページは英語だけ（言語の学科は学ぶ言語で）。 */
(() => {
  const P = window.LANG_PACKS = window.LANG_PACKS || {};
  const la = P.la;
  const find = id => { for (const l of (la ? la.levels : [])) for (const sj of l.subjects) if (sj.id === id) return sj; return null; };
  // 教養の科目を共有する（区分だけ変える）。units は同じもの
  const share = (id, extra) => { const sj = find(id); return sj ? Object.assign({}, sj, extra || {}) : null; };
  const soon = (id, code, title, titleT, cat, extra) => Object.assign({ id, code, title, titleT, credits: 3, cat, soon: true, units: [] }, extra || {});
  const lv = (id, title, titleT, cefr, subjects) => ({ id, title, titleT, cefr, subjects: subjects.filter(Boolean) });
  const T = [['1年 秋学期', 'Freshman · Fall'], ['1年 春学期', 'Freshman · Spring'], ['2年 秋学期', 'Sophomore · Fall'], ['2年 春学期', 'Sophomore · Spring'], ['3年 秋学期', 'Junior · Fall'], ['3年 春学期', 'Junior · Spring'], ['4年 秋学期', 'Senior · Fall'], ['4年 春学期', 'Senior · Spring']];
  const CEFR = ['B1', 'B1', 'B2', 'B2', 'C1', 'C1', 'C1', 'C1'];
  const levels = semesters => semesters.map((subs, i) => lv('S' + (i + 1), T[i][0], T[i][1], CEFR[i], subs));
  const about = la ? la.about : undefined;
  const base = (id, name, self, dept, deptT, promise, promiseT, core1, core2) => ({
    id, name, self, ui: 'en', tts: 'en-US', noPlace: true, content: true, dept, deptT, promise, promiseT, about,
    pledge: la ? la.pledge : 'I will learn a little every day. I will think with evidence and explain in my own words. I will not give up.',
    pledgeJ: la ? la.pledgeJ : '毎日少しずつ学びます。根拠をもとに考え、自分の言葉で説明します。あきらめません。',
    degrees: [
      { id: 'aa', title: '準学士（' + name + '）', titleT: 'Associate of Arts in ' + self, after: 4, total: 60, req: 30, maj: 12, gen: 9, core: core1 },
      { id: 'ba', title: '学士（' + name + '）', titleT: 'Bachelor of Arts in ' + self, after: 8, total: 120, req: 54, maj: 24, gen: 18, core: core1.concat(core2) }
    ]
  });

  /* ---------- 心理学科 ---------- */
  P.psy = Object.assign(base('psy', '心理学', 'Psychology', '心理学科', 'Department of Psychology', '心のしくみを、証拠で学ぶ。', 'Learn how the mind works, with evidence.', ['psy101', 'psy110'], ['psy310', 'psy490']), {
    levels: levels([
      [share('psy101', { cat: 'req', core: true }), share('eco120', { code: 'PSY 120', cat: 'maj' }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' }), soon('psb110', 'BIO 110', '人体生物学', 'Human Biology', 'gen', { area: 'science' })],
      [soon('psy110', 'PSY 110', '心理学研究法入門', 'Introduction to Research Methods in Psychology', 'req', { core: true, descT: 'How do psychologists know what they know? Experiments, surveys and the famous studies that changed the field.', desc: '心理学者はどうやって確かめるのか。実験、調査、そして分野を変えた有名な研究。' }),
        soon('psy130', 'PSY 130', '発達心理学入門', 'Introduction to Developmental Psychology', 'req'), soon('psy140', 'PSY 140', '社会心理学入門', 'Introduction to Social Psychology', 'req'), soon('pss110', 'STA 110', '統計学入門', 'Introduction to Statistics', 'gen', { area: 'math' }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('psy201', 'PSY 201', '認知心理学', 'Cognitive Psychology', 'req'), soon('psy210', 'PSY 210', '学習と記憶の心理学', 'Psychology of Learning and Memory', 'req'), soon('psy220', 'PSY 220', '感情の心理学', 'Psychology of Emotion', 'maj'), soon('psy230', 'PSY 230', 'パーソナリティ心理学', 'Personality Psychology', 'maj')],
      [soon('psy240', 'PSY 240', '生物心理学：脳と行動', 'Biological Psychology: Brain and Behavior', 'req'), soon('psy250', 'PSY 250', '臨床心理学の基礎', 'Foundations of Clinical Psychology', 'maj'), soon('psy260', 'PSY 260', '文化心理学', 'Cultural Psychology', 'maj'), soon('psy270', 'PSY 270', '幸福の心理学', 'Psychology of Well-Being', 'maj')],
      [soon('psy301', 'PSY 301', '意思決定の心理学', 'Psychology of Judgment and Decision Making', 'req'), soon('psy310', 'PSY 310', '心理統計', 'Statistics for Psychology', 'req', { core: true }), soon('psy320', 'PSY 320', '人間関係の心理学：友情・恋愛・家族', 'Psychology of Relationships: Friendship, Love and Family', 'maj')],
      [soon('psy330', 'PSY 330', '動機づけの心理学', 'Psychology of Motivation', 'maj'), soon('psy340', 'PSY 340', '健康心理学', 'Health Psychology', 'maj'), soon('psy350', 'PSY 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('psy410', 'PSY 410', '心理学ゼミ', 'Seminar in Psychology', 'req'), soon('psy420', 'PSY 420', '心と人工知能', 'Mind and Artificial Intelligence', 'maj')],
      [soon('psy490', 'PSY 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- 哲学科 ---------- */
  P.phi = Object.assign(base('phi', '哲学', 'Philosophy', '哲学科', 'Department of Philosophy', '大きな問いを、ていねいに考える。', 'Think carefully about the big questions.', ['phi101', 'phi110'], ['phi301', 'phi490']), {
    levels: levels([
      [soon('phi101', 'PHI 101', '哲学入門', 'Introduction to Philosophy', 'req', { core: true }), soon('phi110', 'PHI 110', '論理学入門', 'Introduction to Logic', 'req', { core: true }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' })],
      [soon('phi120', 'PHI 120', '倫理学入門', 'Introduction to Ethics', 'req'), soon('phi130', 'PHI 130', '古代ギリシャ哲学', 'Ancient Greek Philosophy', 'maj'), soon('phi140', 'PHI 140', '東アジア思想入門', 'Introduction to East Asian Thought', 'maj'), share('his101', { cat: 'gen', area: 'culture' }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('phi201', 'PHI 201', '認識論：知るとはどういうことか', 'Epistemology: What Is Knowledge?', 'req'), soon('phi210', 'PHI 210', '近代哲学', 'Modern Philosophy', 'maj'), soon('phi220', 'PHI 220', '政治哲学：正義とは', 'Political Philosophy: Justice', 'maj'), soon('phi230', 'PHI 230', '美学', 'Aesthetics', 'maj')],
      [soon('phi240', 'PHI 240', '科学哲学', 'Philosophy of Science', 'req'), soon('phi250', 'PHI 250', '心の哲学', 'Philosophy of Mind', 'maj'), soon('phi260', 'PHI 260', '言語哲学', 'Philosophy of Language', 'maj'), share('sci101', { cat: 'gen', area: 'science' })],
      [soon('phi301', 'PHI 301', '現代倫理学', 'Contemporary Ethics', 'req', { core: true }), soon('phi310', 'PHI 310', '実存主義', 'Existentialism', 'maj'), soon('phi320', 'PHI 320', '東アジアの哲学', 'East Asian Philosophy', 'maj')],
      [soon('phi330', 'PHI 330', '幸福と生きる意味の哲学', 'Philosophy of Happiness and Meaning', 'maj'), soon('phi340', 'PHI 340', '人工知能の哲学', 'Philosophy of Artificial Intelligence', 'maj'), soon('phi350', 'PHI 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('phi410', 'PHI 410', '哲学ゼミ', 'Seminar in Philosophy', 'req')],
      [soon('phi490', 'PHI 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- AI学科 ---------- */
  P.ai = Object.assign(base('ai', 'AI', 'Artificial Intelligence', 'AI学科', 'Department of Artificial Intelligence', 'AI のしくみを知り、上手に、正しく使う。', 'Understand how AI works, and use it well and wisely.', ['ai101', 'ai110'], ['ai301', 'ai490']), {
    levels: levels([
      [soon('ai101', 'AI 101', '人工知能入門', 'Introduction to Artificial Intelligence', 'req', { core: true }), soon('ai110', 'AI 110', 'AI リテラシー', 'AI Literacy', 'req', { core: true }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' })],
      [soon('ai120', 'AI 120', 'コンピューティングの基礎', 'Foundations of Computing', 'req'), soon('ai130', 'AI 130', 'AI 倫理入門', 'Introduction to AI Ethics', 'req'), soon('ais110', 'STA 110', '統計学入門', 'Introduction to Statistics', 'gen', { area: 'math' }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('ai201', 'AI 201', '機械学習の基礎', 'Foundations of Machine Learning', 'req'), soon('ai210', 'AI 210', 'AI のための確率', 'Probability for AI', 'req'), soon('ai220', 'AI 220', '言語と AI', 'Language and AI', 'maj'), share('lin110', { cat: 'gen', area: 'culture' })],
      [soon('ai240', 'AI 240', 'ニューラルネットワーク入門', 'Introduction to Neural Networks', 'req'), soon('ai250', 'AI 250', '人と AI のインタラクション', 'Human–AI Interaction', 'maj'), soon('ai260', 'AI 260', '人工知能と社会', 'Artificial Intelligence and Society', 'maj')],
      [soon('ai301', 'AI 301', '機械学習（中級）', 'Intermediate Machine Learning', 'req', { core: true }), soon('ai310', 'AI 310', '大規模言語モデルのしくみ', 'How Large Language Models Work', 'maj'), soon('ai320', 'AI 320', 'AI の安全性と信頼性', 'AI Safety and Reliability', 'maj')],
      [soon('ai330', 'AI 330', '認知科学と AI', 'Cognitive Science and AI', 'maj'), soon('ai340', 'AI 340', 'AI ガバナンス', 'AI Governance', 'maj'), soon('ai350', 'AI 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('ai410', 'AI 410', 'AI ゼミ', 'Seminar in AI', 'req')],
      [soon('ai490', 'AI 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- 韓国学科（2026-12-05 ひびき「韓国・日本・中国の学科」「文化とか」「生活とか」） ----------
     地域研究（area studies）の学科：歴史・文化（大衆文化・食・祝日）・今の暮らし（住まい・仕事・旅・新しいもの）・ことばの入門。表示は選んだ言語 */
  P.kor = Object.assign(base('kor', '韓国学', 'Korean Studies', '韓国学科', 'Department of Korean Studies', '韓国の歴史・文化・暮らし・ことばを、物語で知る。', 'Know Korea through stories: its history, culture, daily life and language.', ['kor101', 'kor110'], ['kor301', 'kor490']), {
    levels: levels([
      [soon('kor101', 'KOR 101', '韓国学入門', 'Introduction to Korean Studies', 'req', { core: true }), soon('kor110', 'KOR 110', '韓国語入門 I', 'Elementary Korean I', 'req', { core: true }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' }), soon('kor105', 'KOR 105', '韓国で暮らす：場面と手順', 'Living in Korea: Situations and Steps', 'maj', { tp: ['バス・地下鉄・銀行口座・スマホ・住まいの契約・病院・買い物と支払い。場面ごとに、知っておくこと → 必要なもの → 手順 → よくある失敗', 'Bus, subway, bank account, phone, renting a home, hospitals, shopping and paying. For each situation: what to know, what you need, the steps, and common mistakes'] })],
      [soon('kor111', 'KOR 111', '韓国語入門 II', 'Elementary Korean II', 'req'), soon('kor120', 'KOR 120', '韓国の歴史', 'Korean History', 'req'), soon('kor130', 'KOR 130', '韓国社会のしくみ', 'How Korean Society Works', 'maj', { tp: ['家族・学校と入試・会社・兵役・社会保険と福祉・地域と自治体', 'Family, school and exams, companies, military service, social insurance and welfare, local government'] }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('kor201', 'KOR 201', '現代韓国の大衆文化', 'Contemporary Korean Popular Culture', 'req'), soon('kor210', 'KOR 210', '韓国の経済と企業', 'Korean Economy and Business', 'maj'), soon('kor215', 'KOR 215', '韓国の政治と政府', 'Politics and Government in Korea', 'maj', { tp: ['憲法・大統領と国会・選挙と政党・地方自治・弾劾の手続き・南北関係。事実と、いくつもの見方を並べる', 'The constitution, president and National Assembly, elections and parties, local government, impeachment, inter-Korean relations. Facts first, with several views side by side'] }), soon('kor220', 'KOR 220', '韓国語中級 I', 'Intermediate Korean I', 'req'), share('his101', { cat: 'gen', area: 'culture' })],
      [soon('kor230', 'KOR 230', '韓国の食と祝祭', 'Food and Festivals of Korea', 'maj'), soon('kor240', 'KOR 240', '韓国の旅と地域', 'Travel and Regions of Korea', 'maj'), soon('kor250', 'KOR 250', '韓国の人々の悩み', 'What People in Korea Worry About', 'maj', { tp: ['受験と塾・就職・住まい（チョンセと家賃）・結婚とお金・老後・心の健康', 'Exams and cram schools, finding a job, housing (jeonse and rent), marriage and money, old age, mental health'] }), soon('kor221', 'KOR 221', '韓国語中級 II', 'Intermediate Korean II', 'req'), share('lin110', { cat: 'gen', area: 'culture' })],
      [soon('kor301', 'KOR 301', '韓国と東アジア', 'Korea and East Asia', 'req', { core: true }), soon('kor310', 'KOR 310', '韓国の映画とドラマ', 'Korean Film and Drama', 'maj'), soon('kor320', 'KOR 320', '韓国の文学', 'Korean Literature', 'maj'), soon('kor340', 'KOR 340', '韓国の社会問題と論争', 'Social Issues and Debates in Korea', 'maj', { tp: ['少子化・高齢者の貧困・首都圏への集中と地方・ジェンダーをめぐる論争・移民と多文化家庭・自殺予防。データと、いくつもの見方', 'Low birth rate, poverty in old age, the capital region and the regions, debates on gender, immigration and multicultural families, suicide prevention. Data and several views'] })],
      [soon('kor330', 'KOR 330', '変わる韓国の家族と仕事', 'Family and Work in a Changing Korea', 'maj'), soon('kor350', 'KOR 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('kor410', 'KOR 410', '韓国学ゼミ', 'Seminar in Korean Studies', 'req')],
      [soon('kor490', 'KOR 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- 日本学科（2026-12-05 ひびき「韓国・日本・中国の学科」）：韓国学科と同じ形の地域研究 ---------- */
  P.jps = Object.assign(base('jps', '日本学', 'Japanese Studies', '日本学科', 'Department of Japanese Studies', '日本の歴史・文化・暮らし・ことばを、物語で知る。', 'Know Japan through stories: its history, culture, daily life and language.', ['jpn101', 'jpn110'], ['jpn301', 'jpn490']), {
    levels: levels([
      [soon('jpn101', 'JPN 101', '日本学入門', 'Introduction to Japanese Studies', 'req', { core: true }), soon('jpn110', 'JPN 110', '日本語入門 I', 'Elementary Japanese I', 'req', { core: true }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' }), soon('jpn105', 'JPN 105', '日本で暮らす：場面と手順', 'Living in Japan: Situations and Steps', 'maj', { tp: ['電車とバス・銀行口座・スマホ・住民登録と部屋を借りる・病院・買い物と支払い・ごみの出し方。場面ごとに、知っておくこと → 必要なもの → 手順 → よくある失敗', 'Trains and buses, bank account, phone, resident registration and renting, hospitals, shopping and paying, sorting trash. For each situation: what to know, what you need, the steps, and common mistakes'] })],
      [soon('jpn111', 'JPN 111', '日本語入門 II', 'Elementary Japanese II', 'req'), soon('jpn120', 'JPN 120', '日本の歴史', 'Japanese History', 'req'), soon('jpn130', 'JPN 130', '日本社会のしくみ', 'How Japanese Society Works', 'maj', { tp: ['家族・学校と入試・会社と雇用・社会保険と年金・町内会と自治体', 'Family, school and exams, companies and employment, social insurance and pensions, neighborhood associations and local government'] }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('jpn201', 'JPN 201', '現代日本の大衆文化：アニメ・漫画・ゲーム', 'Contemporary Japanese Popular Culture: Anime, Manga and Games', 'req'), soon('jpn210', 'JPN 210', '日本の経済と企業', 'Japanese Economy and Business', 'maj'), soon('jpn215', 'JPN 215', '日本の政治と政府', 'Politics and Government in Japan', 'maj', { tp: ['憲法・天皇・国会と内閣・選挙と政党・地方自治・憲法改正の議論。事実と、いくつもの見方を並べる', 'The constitution, the emperor, the Diet and cabinet, elections and parties, local government, the debate on revising the constitution. Facts first, with several views side by side'] }), soon('jpn220', 'JPN 220', '日本語中級 I', 'Intermediate Japanese I', 'req'), share('his101', { cat: 'gen', area: 'culture' })],
      [soon('jpn230', 'JPN 230', '日本の食と季節の行事', 'Food and Seasonal Festivals of Japan', 'maj'), soon('jpn240', 'JPN 240', '日本の旅と地域', 'Travel and Regions of Japan', 'maj'), soon('jpn250', 'JPN 250', '日本の人々の悩み', 'What People in Japan Worry About', 'maj', { tp: ['物価と給料・非正規の仕事・受験・住まい・親の介護・孤独と孤立', 'Prices and wages, non-regular jobs, exams, housing, caring for parents, loneliness and isolation'] }), soon('jpn221', 'JPN 221', '日本語中級 II', 'Intermediate Japanese II', 'req'), share('lin110', { cat: 'gen', area: 'culture' })],
      [soon('jpn301', 'JPN 301', '日本と東アジア', 'Japan and East Asia', 'req', { core: true }), soon('jpn310', 'JPN 310', '日本の映画とアニメーション', 'Japanese Film and Animation', 'maj'), soon('jpn320', 'JPN 320', '日本の文学', 'Japanese Literature', 'maj'), soon('jpn340', 'JPN 340', '日本の社会問題と論争', 'Social Issues and Debates in Japan', 'maj', { tp: ['少子化と人口減少・地方の過疎・外国人労働者と移民・災害への備え・ジェンダー・年金。データと、いくつもの見方', 'Low birth rate and population decline, depopulating regions, foreign workers and immigration, disaster preparedness, gender, pensions. Data and several views'] })],
      [soon('jpn330', 'JPN 330', '高齢化する社会と働き方', 'An Aging Society and the Future of Work', 'maj'), soon('jpn350', 'JPN 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('jpn410', 'JPN 410', '日本学ゼミ', 'Seminar in Japanese Studies', 'req')],
      [soon('jpn490', 'JPN 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- 中国語圏学科（2026-12-05 ひびき「中国は北京・上海・広州・台湾のちがいも」）：韓国・日本と同じ形の地域研究。政治の立場はとらない ---------- */
  P.chs = Object.assign(base('chs', '中国語圏研究', 'Chinese Studies', '中国語圏学科', 'Department of Chinese Studies', '北京・上海・広州・台湾。中国語圏の歴史・文化・暮らし・ことばを、物語で知る。', 'Beijing, Shanghai, Guangzhou and Taiwan: know the Chinese-speaking world through stories.', ['chn101', 'chn110'], ['chn301', 'chn490']), {
    levels: levels([
      [soon('chn101', 'CHN 101', '中国語圏入門', 'Introduction to the Chinese-Speaking World', 'req', { core: true }), soon('chn110', 'CHN 110', '中国語入門 I', 'Elementary Mandarin I', 'req', { core: true }), share('la101', { cat: 'gen', area: 'thinking' }), share('hum100', { cat: 'gen', core: false, area: 'society' }), soon('chn105', 'CHN 105', '中国語圏で暮らす：場面と手順', 'Living in the Chinese-Speaking World: Situations and Steps', 'maj', { tp: ['中国本土と台湾の、地下鉄とバス・銀行口座・スマホ決済・住まいの契約・病院・買い物。場面ごとに、知っておくこと → 必要なもの → 手順 → よくある失敗', 'In mainland China and Taiwan: subway and bus, bank account, mobile payment, renting, hospitals, shopping. For each situation: what to know, what you need, the steps, and common mistakes'] })],
      [soon('chn111', 'CHN 111', '中国語入門 II', 'Elementary Mandarin II', 'req'), soon('chn120', 'CHN 120', '中国の歴史', 'Chinese History', 'req'), soon('chn130', 'CHN 130', '地域でくらべる中国語圏：北京・上海・広州・台湾', 'Regions of the Chinese-Speaking World: Beijing, Shanghai, Guangzhou and Taiwan', 'maj'), soon('chn135', 'CHN 135', '中国語圏の社会のしくみ', 'How Society Works in the Chinese-Speaking World', 'maj', { tp: ['家族・学校と入試（高考・学測）・会社・戸籍（戸口）・社会保険・地域', 'Family, school and exams (gaokao, GSAT), companies, household registration (hukou), social insurance, communities'] }), share('la105', { cat: 'gen', core: false, area: 'writing' })],
      [soon('chn201', 'CHN 201', '現代中国語圏の大衆文化', 'Contemporary Popular Culture in the Chinese-Speaking World', 'req'), soon('chn210', 'CHN 210', '中国語圏の経済と企業', 'Economy and Business in the Chinese-Speaking World', 'maj'), soon('chn215', 'CHN 215', '中国語圏の政治と政府', 'Politics and Government in the Chinese-Speaking World', 'maj', { tp: ['中国本土・台湾・香港・シンガポールの制度（憲法・議会・選挙・政党）を事実でくらべる。両岸関係などの論点は、いくつもの立場を並べる', 'The systems of mainland China, Taiwan, Hong Kong and Singapore (constitution, legislature, elections, parties) compared by facts. Contested questions such as cross-strait relations are shown with several positions side by side'] }), soon('chn220', 'CHN 220', '中国語中級 I', 'Intermediate Mandarin I', 'req'), share('his101', { cat: 'gen', area: 'culture' })],
      [soon('chn230', 'CHN 230', '中国語圏の食と祝祭', 'Food and Festivals of the Chinese-Speaking World', 'maj'), soon('chn240', 'CHN 240', '広東語入門', 'Introduction to Cantonese', 'maj'), soon('chn250', 'CHN 250', '中国語圏の人々の悩み', 'What People in the Chinese-Speaking World Worry About', 'maj', { tp: ['受験・就職・住まい・結婚とお金・老後・長い労働時間（「内巻」「寝そべり」ということば）', 'Exams, finding a job, housing, marriage and money, old age, long working hours (the words "involution" and "lying flat")'] }), soon('chn221', 'CHN 221', '中国語中級 II', 'Intermediate Mandarin II', 'req'), share('lin110', { cat: 'gen', area: 'culture' })],
      [soon('chn301', 'CHN 301', '中国語圏と東アジア', 'The Chinese-Speaking World and East Asia', 'req', { core: true }), soon('chn310', 'CHN 310', '中国語圏の映画', 'Film of the Chinese-Speaking World', 'maj'), soon('chn320', 'CHN 320', '中国語圏の文学', 'Literature of the Chinese-Speaking World', 'maj'), soon('chn340', 'CHN 340', '中国語圏の社会問題と論争', 'Social Issues and Debates in the Chinese-Speaking World', 'maj', { tp: ['少子化と高齢化・都市と農村・戸籍の改革・環境・ジェンダー・住宅市場。データと、いくつもの見方', 'Low birth rate and aging, city and countryside, hukou reform, the environment, gender, the housing market. Data and several views'] })],
      [soon('chn330', 'CHN 330', '変わる家族と若者', 'Changing Families and Young People', 'maj'), soon('chn350', 'CHN 350', 'ジュニア論文', 'Junior Paper', 'req')],
      [soon('chn410', 'CHN 410', '中国語圏研究ゼミ', 'Seminar in Chinese Studies', 'req')],
      [soon('chn490', 'CHN 490', '卒業研究', 'Senior Thesis', 'req', { core: true, credits: 6 })]
    ])
  });

  /* ---------- 学科紹介 ---------- */
  window.DEPT_INTRO = {
    en: { icon: '🗽', en: {
      learn: 'American English from zero, with a real college structure: vocabulary, grammar, sounds, reading, listening, speaking and writing, plus general education about life and culture in the US.',
      reach: 'Six levels, one per semester: A1, A2, B1, B1+, B2, B2+. The goal is B2 in four years. If a level is hard, you can redo it. Year 4 adds C1 for those who want more.',
      years: ['Foundations: everyday words, basic grammar, sounds, and short stories (A1–A2).', 'Into real life: business English, intermediate grammar, roots, reading and listening (B1–B1+).', 'Reaching B2: financial English, negotiation, discussion, economic news, and variety courses.', 'Going further: B2+ and C1, a junior paper, seminars, and a minor if you like.'] } },
    la: { icon: '📚', ja: {
      learn: 'アメリカのリベラルアーツ大学の形で、心・社会・自然・歴史・ことばを広く学びます。考える力（批判的思考）と書く力を土台に、ひとつの問いを、いくつもの分野の目で見る習慣を育てます。',
      reach: 'どの分野も 入門 → 基礎 → 中級 まで。応用や専門の研究は扱いません（もっと深く進みたい人は、ここで作った土台を持って次の学校へ）。',
      years: ['広く始める：人間学入門・批判的思考・学術的文章作法、心理学・経済学・科学・歴史・言語学の入門。', '土台を固める：統計・倫理・社会・文化・芸術の基礎。2年で準学士（60単位）。', '中級へ：研究方法論とゼミ。自分の問いを立て、調べて、説明する。', 'つなげる：分野をつなぐ学際研究と、卒業研究。'] },
      en: {
      learn: 'In the style of an American liberal arts college, you study the mind, society, nature, history and language. Critical thinking and writing are the base, and you build the habit of looking at one question through many fields.',
      reach: 'Every field goes Intro → Basic → Intermediate. Advanced and specialist study is not offered here: take the base you build here to your next school.',
      years: ['Start wide: Human Studies, Critical Thinking, Academic Writing, and introductions to psychology, economics, science, history and linguistics.', 'Build the base: statistics, ethics, society, culture and the arts. An associate degree (60 credits) after two years.', 'Go intermediate: research methods and seminars. Ask your own question, look into it, and explain it.', 'Connect: interdisciplinary study and a senior thesis.'] } },
    psy: { icon: '🧠', ja: {
      learn: '人はなぜそう考え、感じ、行動するのか。記憶・学習・感情・人間関係・意思決定を、実験とデータで学びます。毎回、有名な研究や身近な話から始めます。',
      reach: '入門 → 基礎 → 中級まで。カウンセリングなどの臨床の資格や、専門の研究は扱いません。',
      years: ['入門：心理学入門・経済心理学・研究法入門・発達・社会心理学。', '基礎：認知・学習と記憶・感情・パーソナリティ・脳と行動。', '中級：意思決定・心理統計・人間関係（友情・恋愛・家族）・動機づけ・健康。', 'まとめ：心理学ゼミと卒業研究。'] },
      en: {
      learn: 'Why do people think, feel and act the way they do? Study memory, learning, emotion, relationships and decisions through experiments and data. Each class starts from a famous study or an everyday story.',
      reach: 'Intro → Basic → Intermediate. Clinical training (such as counseling licenses) and specialist research are not offered.',
      years: ['Intro: Introduction to Psychology, Economic Psychology, research methods, development and social psychology.', 'Basic: cognition, learning and memory, emotion, personality, brain and behavior.', 'Intermediate: decision making, statistics, relationships (friendship, love, family), motivation and health.', 'Bring it together: a psychology seminar and a senior thesis.'] } },
    phi: { icon: '🏛️', ja: {
      learn: '何が正しいのか、知るとはどういうことか、よく生きるとは。ソクラテスから東アジアの思想、AI の時代の問いまで、大きな問いをていねいに考え、自分の言葉で説明する力を育てます。',
      reach: '入門 → 基礎 → 中級まで。専門の研究や原典の深い読みは扱いません。',
      years: ['入門：哲学入門・論理学入門・倫理学入門・古代ギリシャ・東アジアの思想。', '基礎：認識論・近代哲学・正義・美学・科学と心と言語の哲学。', '中級：現代倫理学・実存主義・東アジアの哲学・幸福と生きる意味・AI の哲学。', 'まとめ：哲学ゼミと卒業研究。'] },
      en: {
      learn: 'What is right? What does it mean to know something? How should we live? From Socrates to East Asian thought to questions of the AI age, learn to think carefully about big questions and explain them in your own words.',
      reach: 'Intro → Basic → Intermediate. Specialist research and close reading of original texts are not offered.',
      years: ['Intro: Introduction to Philosophy, Logic, Ethics, Ancient Greek Philosophy and East Asian Thought.', 'Basic: knowledge, modern philosophy, justice, beauty, and the philosophy of science, mind and language.', 'Intermediate: contemporary ethics, existentialism, East Asian philosophy, happiness and meaning, and the philosophy of AI.', 'Bring it together: a philosophy seminar and a senior thesis.'] } },
    ai: { icon: '🤖', ja: {
      learn: 'AI はどう生まれ、どう動き、社会をどう変えるのか。歴史としくみ、上手な使い方、倫理と安全を、物語から学びます。プログラミングの経験はいりません。',
      reach: '入門 → 基礎 → 中級まで。AI を作る仕事のための専門の技術（応用・研究開発）は扱いません。',
      years: ['入門：人工知能入門（歴史としくみ）・AI リテラシー・コンピューティングの基礎・AI 倫理入門。', '基礎：機械学習・確率・言語と AI・ニューラルネットワーク・人と AI。', '中級：機械学習（中級）・大規模言語モデルのしくみ・安全性と信頼性・ガバナンス。', 'まとめ：AI ゼミと卒業研究。'] },
      en: {
      learn: 'Where did AI come from, how does it work, and how is it changing society? Learn its history and inner workings, how to use it well, and its ethics and safety, through stories. No programming experience needed.',
      reach: 'Intro → Basic → Intermediate. Specialist skills for building AI (advanced engineering and research) are not offered.',
      years: ['Intro: Introduction to AI (history and how it works), AI Literacy, Foundations of Computing, and AI Ethics.', 'Basic: machine learning, probability, language and AI, neural networks, and people and AI.', 'Intermediate: machine learning, how large language models work, safety and reliability, and governance.', 'Bring it together: an AI seminar and a senior thesis.'] } }
  };
  window.DEPT_INTRO.kor = { icon: '🇰🇷', ja: {
      learn: 'ハングルと王朝、戦争と成長、民主化といった歴史から、キムチ・祝日・韓流・人づきあいの文化、マンションとチョンセ・受験・家族の変化といった今の暮らし、そして韓国語の入門まで。韓国を、物語で知ります。',
      reach: '入門 → 基礎 → 中級まで。韓国語は入門と中級の会話・読み書きまで。専門の研究や通訳・翻訳の訓練は扱いません。',
      years: ['入門：韓国学入門・韓国語入門・韓国で暮らす（場面と手順）・韓国の歴史・社会のしくみ。', '基礎：政治と政府・人々の悩み・大衆文化・経済と企業・食と祝祭・旅と地域・韓国語中級。', '中級：社会問題と論争・韓国と東アジア・映画とドラマ・文学・家族と仕事。', 'まとめ：韓国学ゼミと卒業研究。'] },
    en: {
      learn: 'From history (Hangul, kingdoms, war and growth, democracy) to culture (kimchi, holidays, the Korean Wave, how people relate) and everyday life (apartments and jeonse, exams, a changing family), plus a first step into Korean. Know Korea through stories.',
      reach: 'Intro → Basic → Intermediate. Korean language up to intermediate conversation, reading and writing. Specialist research and interpreter or translator training are not offered.',
      years: ['Intro: Introduction to Korean Studies, Elementary Korean, Living in Korea (situations and steps), Korean history, and how society works.', 'Basic: politics and government, what people worry about, popular culture, economy and business, food and festivals, travel and regions, and Intermediate Korean.', 'Intermediate: social issues and debates, Korea and East Asia, film and drama, literature, and family and work.', 'Bring it together: a Korean Studies seminar and a senior thesis.'] } };
  window.DEPT_INTRO.jps = { icon: '🗾', ja: {
      learn: 'かな文字の誕生、鎖国と黒船、明治の改革、新幹線と戦後の成長といった歴史から、和食とうま味・季節の行事・アニメ・おもてなしの文化、時間どおりの鉄道・コンビニ・働き方・高齢化といった今の暮らし、そして日本語の入門まで。日本を、物語で知ります。',
      reach: '入門 → 基礎 → 中級まで。日本語は入門と中級の会話・読み書きまで。専門の研究や通訳・翻訳の訓練は扱いません。',
      years: ['入門：日本学入門・日本語入門・日本で暮らす（場面と手順）・日本の歴史・社会のしくみ。', '基礎：政治と政府・人々の悩み・大衆文化（アニメ・漫画・ゲーム）・経済と企業・食と季節の行事・旅と地域・日本語中級。', '中級：社会問題と論争・日本と東アジア・映画とアニメーション・文学・高齢化と働き方。', 'まとめ：日本学ゼミと卒業研究。'] },
    en: {
      learn: 'From history (the birth of kana, the closed country and the black ships, the Meiji reforms, the bullet train and postwar growth) to culture (washoku and umami, seasonal festivals, anime, omotenashi) and everyday life (on-time trains, convenience stores, work, an aging society), plus a first step into Japanese. Know Japan through stories.',
      reach: 'Intro → Basic → Intermediate. Japanese language up to intermediate conversation, reading and writing. Specialist research and interpreter or translator training are not offered.',
      years: ['Intro: Introduction to Japanese Studies, Elementary Japanese, Living in Japan (situations and steps), Japanese history, and how society works.', 'Basic: politics and government, what people worry about, popular culture (anime, manga, games), economy and business, food and seasonal festivals, travel and regions, and Intermediate Japanese.', 'Intermediate: social issues and debates, Japan and East Asia, film and animation, literature, and aging and work.', 'Bring it together: a Japanese Studies seminar and a senior thesis.'] } };
  window.DEPT_INTRO.chs = { icon: '🏮', ja: {
      learn: '漢字と科挙、四大発明、20世紀の大きな変化という歴史から、北京・上海・広州・台湾の地域のちがい（歴史・食・話し方）、スーパーアプリ・米と麦・春節の大移動・若者のプレッシャーといった今の暮らし、そして中国語（標準中国語）の入門まで。中国語圏を、物語で知ります。政治については事実を伝え、立場はとりません。',
      reach: '入門 → 基礎 → 中級まで。標準中国語は中級の会話・読み書きまで、広東語は入門まで。専門の研究や通訳・翻訳の訓練は扱いません。',
      years: ['入門：中国語圏入門・中国語入門・中国語圏で暮らす（場面と手順）・中国の歴史・地域でくらべる・社会のしくみ。', '基礎：政治と政府・人々の悩み・大衆文化・経済と企業・食と祝祭・広東語入門・中国語中級。', '中級：社会問題と論争・中国語圏と東アジア・映画・文学・家族と若者。', 'まとめ：中国語圏研究ゼミと卒業研究。'] },
    en: {
      learn: 'From history (one script, the imperial exams, the four great inventions, the 20th century) to regional differences between Beijing, Shanghai, Guangzhou and Taiwan (history, food and speech) and everyday life (super-apps, rice and wheat, the New Year journey, pressures on young people), plus a first step into Mandarin. Politics is presented as facts, without taking sides.',
      reach: 'Intro → Basic → Intermediate. Mandarin up to intermediate conversation, reading and writing; Cantonese at the intro level. Specialist research and interpreter or translator training are not offered.',
      years: ['Intro: Introduction to the Chinese-Speaking World, Elementary Mandarin, Living in the Chinese-speaking world (situations and steps), Chinese history, regions compared, and how society works.', 'Basic: politics and government, what people worry about, popular culture, economy and business, food and festivals, Introduction to Cantonese, and Intermediate Mandarin.', 'Intermediate: social issues and debates, the Chinese-speaking world and East Asia, film, literature, and families and young people.', 'Bring it together: a Chinese Studies seminar and a senior thesis.'] } };
  window.DEPT_HOW = {
    ja: ['少なく教えて、多く学ぶ。1回の講は5分ほど。毎回、話のつかみ（物語・意外な事実）から始めます。', '読んだら、すぐ自分で思い出す小テスト。忘れかけたころに自動で復習します。', '根拠で考え、自分の言葉で説明する。どの学科も、この考える習慣を大事にします。'],
    en: ['Teach less, learn more. Each class takes about 5 minutes and starts with a hook: a story or a surprising fact.', 'Right after reading, a short quiz helps you recall it. Reviews come back just as you start to forget.', 'Think with evidence and explain in your own words. Every department builds these habits of mind.']
  };
})();
