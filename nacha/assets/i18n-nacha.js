/* NACHA — 追補の翻訳辞書（ホームの未翻訳箇所と「今日の一礼」）
   既存の NACHA_I18N にマージする。en は全キーを埋め、他言語が欠けても
   日本語に落ちないようにする（site.js のフォールバック順が en → ja のため）。 */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": {
    "cta_meet": "ナチャと仲間に会う",
    "quiz_title": "今日の守護神診断",
    "quiz_lead1": "今のあなたを見守る神様はだれ？",
    "quiz_lead2": "3つの質問に答えて、ナチャたちからのひとことを受け取ろう。",
    "quiz_btn": "診断をはじめる",
    "mem_save": "この言葉を思い出に残す",
    "mem_saved": "残したよ！",
    "mem_list": "残した思い出",
    "nav_amulet": "お守り",
    "acct_link": "ログイン・マイページ",
    "pray_title": "今日の一礼",
    "pray_lead": "灯明をともして、今日の無事に手を合わせる。",
    "pray_btn": "手を合わせる",
    "pray_done": "お参りしました。また明日、灯りをともそうね。",
    "pray_again": "今日はもうお参りしたよ。ゆっくりしていってね。",
    "mem_1": "今日も生きていてくれて、ありがとう。はなまる満点だよ！",
    "mem_2": "小さな一歩も、ナチャはちゃんと見てるよ。",
    "mem_3": "疲れたら、ここで少し休んでいってね。",
    "mem_4": "君の笑顔が、僕の宝物だよ。",
    "mem_5": "内緒だけど、今日も加護をかけておいたからね。",
    "mem_6": "大丈夫、ナチャがそばにいるよ。",
    "mem_7": "今日のあなたは、十分頑張っているよ。"
  },
  "en": {
    "cta_meet": "Meet Nacha and friends",
    "quiz_title": "Today's guardian reading",
    "quiz_lead1": "Which guardian is watching over you right now?",
    "quiz_lead2": "Answer three questions and receive a word from Nacha and friends.",
    "quiz_btn": "Start the reading",
    "mem_save": "Keep this word as a memory",
    "mem_saved": "Saved!",
    "mem_list": "Saved memories",
    "nav_amulet": "Charms",
    "acct_link": "Log in · My page",
    "pray_title": "A daily bow",
    "pray_lead": "Light a lantern and bow for today's peace.",
    "pray_btn": "Bow",
    "pray_done": "You've bowed. Let's light it again tomorrow.",
    "pray_again": "You already bowed today. Take your time.",
    "mem_1": "Thank you for being here today. Full marks — a perfect score!",
    "mem_2": "Nacha notices every small step you take.",
    "mem_3": "If you're tired, rest here for a while.",
    "mem_4": "Your smile is my treasure.",
    "mem_5": "Don't tell anyone — I cast a blessing on you again today.",
    "mem_6": "It's okay. Nacha is right here with you.",
    "mem_7": "You have done more than enough today."
  },
  "ko": {
    "cta_meet": "나차와 친구들을 만나기",
    "quiz_title": "오늘의 수호신 진단",
    "quiz_lead1": "지금 당신을 지켜보는 신은 누구일까요?",
    "quiz_lead2": "세 가지 질문에 답하고 나차들이 건네는 한마디를 받아 보세요.",
    "quiz_btn": "진단 시작하기",
    "mem_save": "이 말을 기억으로 남기기",
    "mem_saved": "남겼어!",
    "mem_list": "남긴 기억",
    "nav_amulet": "부적",
    "acct_link": "로그인 · 마이페이지",
    "pray_title": "오늘의 배례",
    "pray_lead": "등불을 밝히고 오늘의 평안에 두 손을 모아요.",
    "pray_btn": "두 손 모으기",
    "pray_done": "참배했어요. 내일 또 등불을 밝혀요.",
    "pray_again": "오늘은 이미 참배했어요. 천천히 쉬다 가요.",
    "mem_1": "오늘도 살아 있어 줘서 고마워. 백점 만점이야!",
    "mem_2": "작은 한 걸음도 나차는 제대로 보고 있어.",
    "mem_3": "지치면 여기서 잠깐 쉬다 가.",
    "mem_4": "네 웃음이 내 보물이야.",
    "mem_5": "비밀인데, 오늘도 가호를 걸어 두었어.",
    "mem_6": "괜찮아, 나차가 곁에 있어.",
    "mem_7": "오늘의 너는 충분히 잘하고 있어."
  },
  "zh": {
    "cta_meet": "與哪吒和夥伴見面",
    "quiz_title": "今日守護神診斷",
    "quiz_lead1": "現在守護你的是哪位神明？",
    "quiz_lead2": "回答三個問題，接收哪吒他們的一句話。",
    "quiz_btn": "開始診斷",
    "mem_save": "把這句話留作回憶",
    "mem_saved": "留下了！",
    "mem_list": "留下的回憶",
    "nav_amulet": "護符",
    "acct_link": "登入・我的頁面",
    "pray_title": "今日的一禮",
    "pray_lead": "點亮燈明，為今天的平安合掌。",
    "pray_btn": "合掌",
    "pray_done": "參拜完成了。明天再一起點燈吧。",
    "pray_again": "今天已經參拜過了。慢慢休息吧。",
    "mem_1": "謝謝你今天也好好活著。滿分，一百分！",
    "mem_2": "小小的一步，哪吒也都好好看著喔。",
    "mem_3": "累了的話，就在這裡稍微休息一下吧。",
    "mem_4": "你的笑容，是我的寶物。",
    "mem_5": "偷偷跟你說，今天也替你加了護佑。",
    "mem_6": "沒事的，哪吒就在你身邊。",
    "mem_7": "今天的你，已經很努力了。"
  },
  "zhs": {
    "cta_meet": "与哪吒和伙伴见面",
    "quiz_title": "今日守护神诊断",
    "quiz_lead1": "现在守护你的是哪位神明？",
    "quiz_lead2": "回答三个问题，接收哪吒他们的一句话。",
    "quiz_btn": "开始诊断",
    "mem_save": "把这句话留作回忆",
    "mem_saved": "留下了！",
    "mem_list": "留下的回忆",
    "nav_amulet": "护符",
    "acct_link": "登录・我的页面",
    "pray_title": "今日的一礼",
    "pray_lead": "点亮灯明，为今天的平安合掌。",
    "pray_btn": "合掌",
    "pray_done": "参拜完成了。明天再一起点灯吧。",
    "pray_again": "今天已经参拜过了。慢慢休息吧。",
    "mem_1": "谢谢你今天也好好活着。满分，一百分！",
    "mem_2": "小小的一步，哪吒也都好好看着喔。",
    "mem_3": "累了的话，就在这里稍微休息一下吧。",
    "mem_4": "你的笑容，是我的宝物。",
    "mem_5": "偷偷跟你说，今天也替你加了护佑。",
    "mem_6": "没事的，哪吒就在你身边。",
    "mem_7": "今天的你，已经很努力了。"
  }
});

/* 静けさの設計（2026-11）で追加した見出し */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": {
    "hero_t1": "小さな守護神、",
    "hero_t2": "ナチャ。",
    "hero_lead": "カンボジア・プノンペンの実在するお寺から生まれた神様です。忙しい毎日に、やさしい祈りと小さな笑顔を。",
    "gallery_h": "姿絵",
    "entry_quiz_desc": "三つの質問に答えて、ナチャたちからのひとことを。"
  },
  "en": {
    "hero_t1": "Nacha,",
    "hero_t2": "the small guardian.",
    "hero_lead": "A small god born from a real temple in Phnom Penh, Cambodia — bringing gentle prayers and small smiles to busy days.",
    "gallery_h": "Portraits",
    "entry_quiz_desc": "Three questions, and a word from Nacha and friends."
  },
  "ko": {
    "hero_t1": "작은 수호신,",
    "hero_t2": "나차.",
    "hero_lead": "캄보디아 프놈펜의 실제 사원에서 태어난 작은 신. 바쁜 일상에 다정한 기도와 작은 미소를.",
    "gallery_h": "그림",
    "entry_quiz_desc": "세 가지 질문에 답하고 나차들이 건네는 한마디를."
  },
  "zh": {
    "hero_t1": "小小的守護神，",
    "hero_t2": "哪吒。",
    "hero_lead": "誕生於柬埔寨金邊真實寺廟的小神明。為忙碌的日常帶來溫柔的祈禱與微小笑容。",
    "gallery_h": "畫像",
    "entry_quiz_desc": "回答三個問題，接收哪吒他們的一句話。"
  },
  "zhs": {
    "hero_t1": "小小的守护神，",
    "hero_t2": "哪吒。",
    "hero_lead": "诞生于柬埔寨金边真实寺庙的小神明。为忙碌的日常带来温柔的祈祷与微小笑容。",
    "gallery_h": "画像",
    "entry_quiz_desc": "回答三个问题，接收哪吒他们的一句话。"
  }
});

/* 名鑑ページの見出し */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": { "wep_h": "持ち物と武器" },
  "en": { "wep_h": "Tools and weapons" },
  "ko": { "wep_h": "도구와 무기" },
  "zh": { "wep_h": "持有物與武器" },
  "zhs": { "wep_h": "持有物与武器" }
});

/* 名鑑のヒーロー */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": {
    "cast_t1": "ナチャと、",
    "cast_t2": "三柱の仲間。",
    "cast_lead": "小さな守護神と、それを囲む三柱の神様。四人の姿と物語を、ひとりずつ。"
  },
  "en": {
    "cast_t1": "Nacha and",
    "cast_t2": "the three gods.",
    "cast_lead": "The small guardian and the three gods around him. Four figures, one by one."
  },
  "ko": {
    "cast_t1": "나차와",
    "cast_t2": "세 명의 신.",
    "cast_lead": "작은 수호신과 그를 둘러싼 세 신. 네 존재의 모습과 이야기를 하나씩."
  },
  "zh": {
    "cast_t1": "哪吒與",
    "cast_t2": "三位神明。",
    "cast_lead": "小小的守護神，以及圍繞他的三位神明。四位的身影與故事，逐一介紹。"
  },
  "zhs": {
    "cast_t1": "哪吒与",
    "cast_t2": "三位神明。",
    "cast_lead": "小小的守护神，以及围绕他的三位神明。四位的身影与故事，逐一介绍。"
  }
});

/* 下部ナビ「診断」タブ（2026-11-17 サイト構成の整理で追加） */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": { "nav_quiz": "診断", "nav_chars": "名鑑" },
  "en": { "nav_quiz": "Quiz" },
  "ko": { "nav_quiz": "진단" },
  "zh": { "nav_quiz": "診斷" },
  "zhs": { "nav_quiz": "诊断" },
  "th": { "nav_quiz": "ทายใจ" },
  "km": { "nav_quiz": "សាកល្បង" },
  "id": { "nav_quiz": "Kuis" }
});

/* 公式アカウント欄（2026-11-18） */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": { "off_lead": "ナチャの毎日は、公式アカウントで。", "off_hp": "公式サイト", "off_shop": "販売サイト", "off_trade": "取引所 Pionex" },
  "en": { "off_lead": "Follow Nacha's days on the official accounts.", "off_hp": "Official site", "off_shop": "Shop", "off_trade": "Pionex exchange" },
  "ko": { "off_lead": "나차의 하루는 공식 계정에서.", "off_hp": "공식 사이트", "off_shop": "판매 사이트", "off_trade": "거래소 Pionex" },
  "zh": { "off_lead": "哪吒的每一天，就在官方帳號。", "off_hp": "官方網站", "off_shop": "販售網站", "off_trade": "交易所 Pionex" },
  "zhs": { "off_lead": "哪吒的每一天，就在官方账号。", "off_hp": "官方网站", "off_shop": "销售网站", "off_trade": "交易所 Pionex" },
  "th": { "off_lead": "ติดตามทุกวันของนาชาได้ที่บัญชีทางการ", "off_hp": "เว็บไซต์ทางการ", "off_shop": "ร้านค้า", "off_trade": "กระดานเทรด Pionex" },
  "km": { "off_lead": "តាមដានជីវិតប្រចាំថ្ងៃរបស់ណាចា នៅគណនីផ្លូវការ", "off_hp": "គេហទំព័រផ្លូវការ", "off_shop": "ហាងលក់", "off_trade": "ផ្សារប្តូរ Pionex" },
  "id": { "off_lead": "Ikuti hari-hari Nacha di akun resmi.", "off_hp": "Situs resmi", "off_shop": "Toko", "off_trade": "Bursa Pionex" }
});

/* トップページ「普通のサイト」化（2026-12-08）：ヒーロー・ナチャってだれ？・あそぶ・今日のひとこと・ギャラリー・SNS */
(function (a) {
  for (var l in a) Object.assign(window.NACHA_I18N[l] = window.NACHA_I18N[l] || {}, a[l]);
})({
  "ja": { "h_eyebrow": "カンボジアのお寺で暮らす、小さな神様", "h_title": "ナチャ", "h_lead": "いたずら好きで、こっそり人助けをする小さな守護神。忙しい毎日に、やさしいひとことと小さな笑顔を届けます。", "h_cta1": "キャラクターを見る", "h_cta2": "X でフォロー", "about_h2": "ナチャってだれ？", "about_p1": "ナチャは、カンボジア・プノンペンに実在するお寺「悠遊観音堂」で暮らす小さな神様です。", "about_p2": "いたずら好きだけど、まっすぐで努力家。だれにも気づかれないように、こっそりいいことをしています。白衣観音・不動明王・南極老人の3人の仲間がいます。", "play_h2": "ナチャとあそぶ", "c_chars_t": "キャラクター", "c_chars_d": "ナチャと仲間3人（白衣観音・不動明王・南極老人）のプロフィールと物語。", "c_quiz_d": "3つの質問・約1分。今日のあなたに合う守護神と、ひとことが届きます。", "c_amu_t": "お守りをつくる", "c_amu_d": "願いと好きな色を選んで、あなただけのお守りをつくれます。", "c_more": "見る", "c_try": "やってみる", "today_h2": "今日のひとこと", "gal_h2": "ギャラリー", "follow_h2": "SNSでナチャをフォロー" },
  "en": { "h_eyebrow": "A little god living in a temple in Cambodia", "h_title": "Nacha", "h_lead": "A mischievous little guardian who secretly helps people. Nacha brings a kind word and a small smile to your busy days.", "h_cta1": "Meet the characters", "h_cta2": "Follow on X", "about_h2": "Who is Nacha?", "about_p1": "Nacha is a little god who lives at Yuyu Kannondo, a real temple in Phnom Penh, Cambodia.", "about_p2": "Mischievous but honest and hard-working, Nacha does good deeds in secret so no one notices. Nacha has three friends: White Kun Sim, Fdo King and Preah Sousang.", "play_h2": "Play with Nacha", "c_chars_t": "Characters", "c_chars_d": "Profiles and stories of Nacha and the three friends (White Kun Sim, Fdo King, Preah Sousang).", "c_quiz_d": "3 questions, about 1 minute. Find today's guardian and get a word from them.", "c_amu_t": "Make an amulet", "c_amu_d": "Pick a wish and your favorite color to make an amulet that is yours alone.", "c_more": "See", "c_try": "Try it", "today_h2": "Today's word", "gal_h2": "Gallery", "follow_h2": "Follow Nacha on social media" },
  "ko": { "h_eyebrow": "캄보디아의 사원에 사는 작은 신", "h_title": "나차", "h_lead": "장난을 좋아하고, 몰래 사람을 돕는 작은 수호신. 바쁜 하루에 다정한 한마디와 작은 미소를 전해요.", "h_cta1": "캐릭터 보기", "h_cta2": "X에서 팔로우", "about_h2": "나차는 누구?", "about_p1": "나차는 캄보디아 프놈펜에 실제로 있는 사원 ‘유유관음당’에 사는 작은 신이에요.", "about_p2": "장난꾸러기지만 곧고 노력파. 아무도 모르게 몰래 좋은 일을 해요. 백의관음·부동명왕·남극노인, 세 명의 친구가 있어요.", "play_h2": "나차와 놀기", "c_chars_t": "캐릭터", "c_chars_d": "나차와 세 친구(백의관음·부동명왕·남극노인)의 프로필과 이야기.", "c_quiz_d": "질문 3개·약 1분. 오늘의 당신에게 맞는 수호신과 한마디가 도착해요.", "c_amu_t": "부적 만들기", "c_amu_d": "소원과 좋아하는 색을 골라 나만의 부적을 만들 수 있어요.", "c_more": "보기", "c_try": "해 보기", "today_h2": "오늘의 한마디", "gal_h2": "갤러리", "follow_h2": "SNS에서 나차 팔로우" },
  "zh": { "h_eyebrow": "住在柬埔寨寺廟裡的小神明", "h_title": "那茶", "h_lead": "愛惡作劇、卻會偷偷幫助別人的小守護神。為忙碌的每一天，送上溫柔的一句話和小小的笑容。", "h_cta1": "看看角色", "h_cta2": "在 X 追蹤", "about_h2": "那茶是誰？", "about_p1": "那茶是住在柬埔寨金邊真實寺廟「悠遊觀音堂」的小神明。", "about_p2": "愛惡作劇，但正直又努力，總是偷偷做好事不讓人發現。有白衣觀音、不動明王、南極老人三位夥伴。", "play_h2": "和那茶一起玩", "c_chars_t": "角色", "c_chars_d": "那茶與三位夥伴（白衣觀音・不動明王・南極老人）的介紹與故事。", "c_quiz_d": "3 個問題・約 1 分鐘。找到今天適合你的守護神，收下一句話。", "c_amu_t": "製作御守", "c_amu_d": "選擇心願與喜歡的顏色，做出專屬於你的御守。", "c_more": "查看", "c_try": "試試看", "today_h2": "今天的一句話", "gal_h2": "圖庫", "follow_h2": "在社群追蹤那茶" },
  "zhs": { "h_eyebrow": "住在柬埔寨寺庙里的小神明", "h_title": "那茶", "h_lead": "爱恶作剧、却会偷偷帮助别人的小守护神。为忙碌的每一天，送上温柔的一句话和小小的笑容。", "h_cta1": "看看角色", "h_cta2": "在 X 关注", "about_h2": "那茶是谁？", "about_p1": "那茶是住在柬埔寨金边真实寺庙“悠游观音堂”的小神明。", "about_p2": "爱恶作剧，但正直又努力，总是偷偷做好事不让人发现。有白衣观音、不动明王、南极老人三位伙伴。", "play_h2": "和那茶一起玩", "c_chars_t": "角色", "c_chars_d": "那茶与三位伙伴（白衣观音・不动明王・南极老人）的介绍与故事。", "c_quiz_d": "3 个问题・约 1 分钟。找到今天适合你的守护神，收下一句话。", "c_amu_t": "制作御守", "c_amu_d": "选择心愿与喜欢的颜色，做出专属于你的御守。", "c_more": "查看", "c_try": "试试看", "today_h2": "今天的一句话", "gal_h2": "图库", "follow_h2": "在社交媒体关注那茶" },
  "th": { "h_eyebrow": "เทพตัวน้อยที่อาศัยอยู่ในวัดที่กัมพูชา", "h_title": "นาจา", "h_lead": "เทพผู้พิทักษ์ตัวน้อยขี้เล่นที่แอบช่วยเหลือผู้คน มอบคำพูดอบอุ่นและรอยยิ้มเล็ก ๆ ให้วันที่วุ่นวายของคุณ", "h_cta1": "ดูตัวละคร", "h_cta2": "ติดตามบน X", "about_h2": "นาจาคือใคร?", "about_p1": "นาจาคือเทพตัวน้อยที่อาศัยอยู่ที่หยูหยูกวนอิมถัง วัดที่มีอยู่จริงในพนมเปญ กัมพูชา", "about_p2": "ซุกซนแต่ตรงไปตรงมาและขยัน แอบทำความดีโดยไม่ให้ใครรู้ มีเพื่อนสามคนคือ White Kun Sim, Fdo King และ Preah Sousang", "play_h2": "เล่นกับนาจา", "c_chars_t": "ตัวละคร", "c_chars_d": "โปรไฟล์และเรื่องราวของนาจากับเพื่อนทั้งสาม", "c_quiz_d": "3 คำถาม ประมาณ 1 นาที ค้นหาเทพผู้พิทักษ์ของวันนี้", "c_amu_t": "สร้างเครื่องราง", "c_amu_d": "เลือกคำอธิษฐานและสีที่ชอบ เพื่อสร้างเครื่องรางของคุณเอง", "c_more": "ดู", "c_try": "ลองเลย", "today_h2": "คำพูดของวันนี้", "gal_h2": "แกลเลอรี", "follow_h2": "ติดตามนาจาบนโซเชียล" },
  "km": { "h_eyebrow": "ទេវតាតូចដែលរស់នៅវត្តក្នុងប្រទេសកម្ពុជា", "h_title": "ណាចា", "h_lead": "ទេវតាការពារតូចដែលចូលចិត្តលេងសើច ហើយជួយមនុស្សដោយស្ងាត់ៗ។ នាំមកនូវពាក្យល្អ និងស្នាមញញឹមតូចៗ ក្នុងថ្ងៃមមាញឹករបស់អ្នក។", "h_cta1": "មើលតួអង្គ", "h_cta2": "តាមដាននៅ X", "about_h2": "តើណាចាជានរណា?", "about_p1": "ណាចា គឺជាទេវតាតូចដែលរស់នៅវត្តយូយូក្វាន់អ៊ីមដូ ដែលមានពិតប្រាកដនៅភ្នំពេញ កម្ពុជា។", "about_p2": "ចូលចិត្តលេងសើច ប៉ុន្តែត្រង់ និងឧស្សាហ៍ព្យាយាម។ ធ្វើអំពើល្អដោយស្ងាត់ៗ។ មានមិត្តបីនាក់គឺ White Kun Sim, Fdo King និង Preah Sousang។", "play_h2": "លេងជាមួយណាចា", "c_chars_t": "តួអង្គ", "c_chars_d": "ប្រវត្តិរូប និងរឿងរ៉ាវរបស់ណាចា និងមិត្តទាំងបី។", "c_quiz_d": "សំណួរ 3 ប្រហែល 1 នាទី។ ស្វែងរកទេវតាការពាររបស់អ្នកថ្ងៃនេះ។", "c_amu_t": "បង្កើតខ្មែរយ័ន្ត", "c_amu_d": "ជ្រើសបំណង និងពណ៌ដែលអ្នកចូលចិត្ត ដើម្បីបង្កើតខ្មែរយ័ន្តផ្ទាល់ខ្លួន។", "c_more": "មើល", "c_try": "សាកល្បង", "today_h2": "ពាក្យថ្ងៃនេះ", "gal_h2": "វិចិត្រសាល", "follow_h2": "តាមដានណាចានៅបណ្តាញសង្គម" },
  "id": { "h_eyebrow": "Dewa kecil yang tinggal di kuil di Kamboja", "h_title": "Nacha", "h_lead": "Dewa pelindung kecil yang jahil dan diam-diam suka menolong. Membawa kata-kata hangat dan senyum kecil untuk harimu yang sibuk.", "h_cta1": "Lihat karakter", "h_cta2": "Ikuti di X", "about_h2": "Siapa Nacha?", "about_p1": "Nacha adalah dewa kecil yang tinggal di Yuyu Kannondo, kuil nyata di Phnom Penh, Kamboja.", "about_p2": "Jahil tapi jujur dan pekerja keras, Nacha diam-diam berbuat baik tanpa ketahuan. Nacha punya tiga teman: White Kun Sim, Fdo King, dan Preah Sousang.", "play_h2": "Bermain dengan Nacha", "c_chars_t": "Karakter", "c_chars_d": "Profil dan kisah Nacha dan tiga temannya.", "c_quiz_d": "3 pertanyaan, sekitar 1 menit. Temukan dewa pelindungmu hari ini.", "c_amu_t": "Buat jimat", "c_amu_d": "Pilih harapan dan warna favoritmu untuk membuat jimat milikmu sendiri.", "c_more": "Lihat", "c_try": "Coba", "today_h2": "Kata hari ini", "gal_h2": "Galeri", "follow_h2": "Ikuti Nacha di media sosial" }
});
