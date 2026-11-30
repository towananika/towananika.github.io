"""yuyu/ の HTML を作る。文言を直すときはここを直して、yuyu/ で `python3 tools/build.py`。

言語: 英語が既定（/yuyu/）、クメール語 /yuyu/km/、中国語（簡体字）/yuyu/zh/。日本語 /yuyu/ja/ はオーナーが読むためのもの（数に入れない）。言語を足すときは LANGS と T に1つ足す。
管理ページ /yuyu/admin/ は日本語だけ。
"""
import json, html, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&family=Zen+Old+Mincho&family=Noto+Serif+Khmer&family=Noto+Sans+Khmer&display=swap">')
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%233f6e6a'/%3E"
        "%3Ctext x='32' y='44' font-size='34' text-anchor='middle' fill='white' font-family='serif'%3E%E8%A6%B3%3C/text%3E%3C/svg%3E")
NAME_KM = "ព្រះវិហាគង់ស៊ីអ៊ឺម យួយួកាន់ណុង"
SITE = "https://towananika.github.io/yuyu/"

# 言語: (コード, URL の前置き, 切り替えの表示)
LANGS = [("en", "", "English"), ("km", "km/", "ខ្មែរ"), ("zh", "zh/", "中文"), ("ja", "ja/", "日本語")]
SLUGS = ["", "about/", "photos/", "accounts/", "calendar/", "posts/", "words/"]

T = {
"en": {
  "home": "とわなにか", "back": "← Back to YUYU",
  "details": [("about", "About the temple", "Three names, introduction, Kannon"),
              ("photos", "Photos", "The grounds, the altar and the pond"),
              ("accounts", "Social accounts", "X, Instagram, Facebook and profiles"),
              ("calendar", "Observances", "Festivals and seasons we mark in 2026"),
              ("posts", "December posts", "Tuesday and Friday mornings, post by post"),
              ("words", "Morning words", "Short reflections shared on X each morning")],
  "lead": "A Kannon temple in Cambodia. Quiet records of temple life, the grounds and the passing seasons, shared every week on X, Instagram and Facebook.",
  "when": "New posts every Tuesday and Friday at 9:00 a.m. (Japan and Korea time), 7:00 a.m. in Cambodia.",
  "desc": "YUYU KANNONDO (游遊觀音堂), a Kannon temple in Cambodia: social accounts, observances, posts and morning words.",
  "about_t": "About the temple", "about_l": "A temple in Cambodia devoted to Kannon, the bodhisattva of compassion.",
  "names": "Three names", "en": "English", "han": "Chinese characters", "km": "Khmer",
  "names_n": "All three names appear only in the pinned post and the profiles. Regular posts are in English. The Khmer spelling is still being checked locally.",
  "intro": "Introduction", "policy": "How the account works",
  "policy_l": ["Short morning records from the temple, written in English. Every post ends with <span class=\"en\">May your day be a peaceful one.</span> and <b>#yuyukannondo</b>.",
               "We only describe what can be seen in our photos. Events or dates not confirmed locally are not posted.",
               "Images turned into artwork with AI always carry <span class=\"en\">Rendered from our own photograph.</span>"],
  "open": "Still to be confirmed", "open_l": ["The temple's address (it will be added to Facebook's map and to this page)", "The Khmer spelling of the temple name and festival names"],
  "acc_t": "Social accounts", "acc_l": "The same post goes out on all three channels, on the same day and at the same time.",
  "acc_h": ["Channel", "Account", "Display name", "Status"], "ok": "Confirmed",
  "ig_wait": "Name and bio differ from the plan", "fb_wait": "URL not confirmed", "fb_page": "Page name: Yuyu Kannondo",
  "ig_note": "Instagram currently shows the name “YU YU KANNONDO” and the bio “Spiritual spot in Cambodia” with a map link. The planned profiles are below.",
  "ig_meta": "Name field: YUYU KANNONDO | Kannon Temple Cambodia · Category: Religious organization · Link: none",
  "fb_meta": "Page name: Yuyu Kannondo (all capitals are not allowed) · Category: Buddhist Temple · Message button: off · Address: not yet registered",
  "cal_t": "Observances", "cal_l": "Cambodian holidays, Buddhist festivals and seasonal turning points are always posted. These are the 2026 dates.",
  "cal_h": ["Date", "Name", "What it is", "Status"], "posted": "Posted", "planned": "Planned",
  "cal_n": "Khmer spellings are still being checked locally. Kathina is posted only once the temple's own date is known. Khmer New Year (mid-April) and Visak Bochea (around May) will be added for 2027.",
  "cal": [("29 July (Wed)", "the full-moon day that recalls the Buddha's first sermon"),
          ("30 July (Thu)", "the beginning of Vassa, the three-month rains retreat"),
          ("27 September (Sun)", "fifteen days of offerings to ancestors leading up to Pchum Ben"),
          ("10 October (Sat)", "one of Cambodia's largest festivals, remembering the ancestors"),
          ("26 October (Mon)", "the end of Vassa, as the rainy season ends"),
          ("23 November (Mon)", "the Water Festival, a national holiday"),
          ("22 December (Tue)", "the winter solstice, the shortest day of the year"),
          ("31 December (Thu)", "looking back on the year in four photographs")],
  "posts_t": "December posts", "posts_l": "Two posts a week in December: a photograph on Tuesdays and an artwork made from our photograph on Fridays. All three channels at 9:00 a.m. (Japan and Korea time).",
  "photo": "Photo", "art": "Artwork", "same": "X · Instagram · Facebook (same text)",
  "words_t": "Morning words", "words_l": "Short reflections posted on X every morning from August to November ({n}, newest first). Compassion, water and the seasons are at their heart. Festival days are missing because those days carry the festival post.",
  "count": "{n}", "month": lambda m: ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m],
  "dow": {"火": "Tue", "金": "Fri", "木": "Thu"},
},
"ja": {
  "home": "とわなにか", "back": "← YUYU にもどる",
  "details": [("about", "寺について", "3つの名前、紹介文、観音さま"),
              ("photos", "写真", "境内・祭壇・池"),
              ("accounts", "SNSアカウント", "X・Instagram・Facebook とプロフィール"),
              ("calendar", "祭日と節気", "2026年に投稿した・投稿する祭日"),
              ("posts", "12月の投稿予定", "火・金の朝9時。日ごとの文案"),
              ("words", "朝のことば", "8月から毎朝Xに載せた短いことば")],
  "lead": "カンボジアの観音堂。寺の暮らし、境内、季節のうつろいを、X・Instagram・Facebook に毎週記録している。",
  "when": "投稿は毎週火曜と金曜の朝9時（日本・韓国時間）。カンボジアでは朝7時。",
  "desc": "カンボジアの観音堂 YUYU KANNONDO（游遊觀音堂）のページ。SNSアカウント、祭日、投稿予定、朝のことば。",
  "about_t": "寺について", "about_l": "観音さま（慈悲の菩薩）をまつる、カンボジアの寺。",
  "names": "3つの名前", "en": "英語", "han": "漢字", "km": "クメール語",
  "names_n": "3つの名前をそろえて出すのは固定投稿とプロフィールだけ。ふだんの投稿は英語のみ。クメール語の表記は、現地での確認待ち。",
  "intro": "紹介文", "policy": "アカウントの方針",
  "policy_l": ["朝、寺から届く短い記録。英語で書き、最後はかならず <span class=\"en\">May your day be a peaceful one.</span> と <b>#yuyukannondo</b> の2行。",
               "寺の事実は写真に見えることだけ書く。現地で確かめていない行事や日程は書かない。",
               "AIで絵にした画像には <span class=\"en\">Rendered from our own photograph.</span> を添える。"],
  "open": "まだ決まっていないこと", "open_l": ["寺の住所（決まれば Facebook の地図と、このページに入れる）", "クメール語の名前と祭日名の表記の確認"],
  "acc_t": "SNSアカウント", "acc_l": "3つのチャンネルに、同じ日・同じ時刻に投稿する。",
  "acc_h": ["チャンネル", "アカウント", "表示名", "状態"], "ok": "確認済み",
  "ig_wait": "表示名とBioが企画と違う", "fb_wait": "URL未確認", "fb_page": "ページ名 Yuyu Kannondo",
  "ig_note": "Instagram は今、表示名「YU YU KANNONDO」、Bio「Spiritual spot in Cambodia」と地図のリンクになっている。企画上のプロフィールは下のとおり。",
  "ig_meta": "名前欄: YUYU KANNONDO | Kannon Temple Cambodia · カテゴリ: 宗教団体 · リンク: なし",
  "fb_meta": "ページ名: Yuyu Kannondo（すべて大文字は使えない） · カテゴリ: Buddhist Temple · メッセージボタン: なし · 住所: 未登録",
  "cal_t": "祭日と節気", "cal_l": "カンボジアの祭日・仏教の祭日・節気は、かならず投稿する。2026年の分。",
  "cal_h": ["日付", "名前", "内容", "状態"], "posted": "投稿済み", "planned": "予定",
  "cal_n": "クメール語の表記は現地で確認待ち。カティナ（Kathina）は寺の日程がわかったときだけ投稿する。2027年はクメール正月（4月中旬）とヴィサック・ボチア（5月ごろ）を加える。",
  "cal": [("7/29（水）", "仏陀の最初の説法を記念する満月の日"),
          ("7/30（木）", "雨安居（3か月の修行期間）のはじまり"),
          ("9/27（日）", "プチュムバンまで15日間つづく先祖への供養"),
          ("10/10（土）", "カンボジア最大級の祭日。先祖をしのぶ"),
          ("10/26（月）", "雨安居の終わり。雨季も終わりに向かう"),
          ("11/23（月）", "水祭り（国の祝日）"),
          ("12/22（火）", "冬至。一年でいちばん昼が短い日"),
          ("12/31（木）", "一年をふりかえる（写真4枚）")],
  "posts_t": "12月の投稿予定", "posts_l": "12月は週2回。火曜は写真、金曜は写真をもとにした絵。朝9時（日本・韓国時間）に3チャンネル同時に出す。",
  "photo": "写真", "art": "絵", "same": "X · Instagram · Facebook（同じ文）",
  "words_t": "朝のことば", "words_l": "8月から11月まで、毎朝Xに載せた短いことば（{n}本、新しい順）。観音さまの慈悲、水、季節が軸。祭日の日は祭日の投稿になるので抜けている。",
  "count": "{n}本", "month": lambda m: f"{m}月",
  "dow": {"火": "火", "金": "金", "木": "木"},
},
"km": {
  "home": "とわなにか", "back": "← ត្រឡប់ទៅ YUYU",
  "details": [("about", "អំពីវត្ត", "ឈ្មោះបី សេចក្តីណែនាំ និងព្រះគង់ស៊ីអ៊ឺម"),
              ("photos", "រូបថត", "បរិវេណវត្ត អាសនៈ និងស្រះ"),
              ("accounts", "គណនីបណ្តាញសង្គម", "X, Instagram, Facebook និងប្រវត្តិរូប"),
              ("calendar", "បុណ្យ និងរដូវកាល", "បុណ្យដែលយើងប្រារព្ធក្នុងឆ្នាំ ២០២៦"),
              ("posts", "ការផ្សាយខែធ្នូ", "ព្រឹកថ្ងៃអង្គារ និងថ្ងៃសុក្រ តាមថ្ងៃនីមួយៗ"),
              ("words", "ពាក្យពេលព្រឹក", "ពាក្យខ្លីៗដែលចែករំលែកលើ X រៀងរាល់ព្រឹក")],
  "lead": "វត្តព្រះគង់ស៊ីអ៊ឺមមួយនៅប្រទេសកម្ពុជា។ យើងកត់ត្រាជីវិតក្នុងវត្ត បរិវេណវត្ត និងរដូវកាលដែលកន្លងទៅ ហើយចែករំលែកជារៀងរាល់សប្តាហ៍លើ X, Instagram និង Facebook។",
  "when": "ផ្សាយរៀងរាល់ថ្ងៃអង្គារ និងថ្ងៃសុក្រ វេលាម៉ោង ៧ ព្រឹក (ម៉ោងកម្ពុជា)។",
  "desc": "YUYU KANNONDO (游遊觀音堂) វត្តព្រះគង់ស៊ីអ៊ឺមនៅប្រទេសកម្ពុជា៖ គណនីបណ្តាញសង្គម បុណ្យ ការផ្សាយ និងពាក្យពេលព្រឹក។",
  "about_t": "អំពីវត្ត", "about_l": "វត្តមួយនៅប្រទេសកម្ពុជា ដែលឧទ្ទិសដល់ព្រះគង់ស៊ីអ៊ឺម ព្រះពោធិសត្វនៃមេត្តាករុណា។",
  "names": "ឈ្មោះបី", "en": "អង់គ្លេស", "han": "អក្សរចិន", "km": "ខ្មែរ",
  "names_n": "ឈ្មោះទាំងបីបង្ហាញតែក្នុងការផ្សាយដែលខ្ទាស់ និងប្រវត្តិរូបប៉ុណ្ណោះ។ ការផ្សាយធម្មតាប្រើភាសាអង់គ្លេស។ អក្ខរាវិរុទ្ធភាសាខ្មែរកំពុងត្រូវបានពិនិត្យនៅក្នុងស្រុក។",
  "intro": "សេចក្តីណែនាំ", "policy": "របៀបដំណើរការគណនី",
  "policy_l": ["កំណត់ត្រាខ្លីៗពីវត្តនៅពេលព្រឹក សរសេរជាភាសាអង់គ្លេស។ រាល់ការផ្សាយបញ្ចប់ដោយ <span class=\"en\">May your day be a peaceful one.</span> និង <b>#yuyukannondo</b>។",
               "យើងសរសេរតែអ្វីដែលឃើញក្នុងរូបថតប៉ុណ្ណោះ។ ពិធី ឬកាលបរិច្ឆេទដែលមិនទាន់បញ្ជាក់នៅក្នុងស្រុក មិនត្រូវបានផ្សាយទេ។",
               "រូបភាពដែលប្តូរជាគំនូរដោយ AI តែងមានឃ្លា <span class=\"en\">Rendered from our own photograph.</span>"],
  "open": "កំពុងរង់ចាំការបញ្ជាក់", "open_l": ["អាសយដ្ឋានវត្ត (នឹងបន្ថែមលើផែនទី Facebook និងទំព័រនេះ)", "អក្ខរាវិរុទ្ធខ្មែរនៃឈ្មោះវត្ត និងឈ្មោះបុណ្យ"],
  "acc_t": "គណនីបណ្តាញសង្គម", "acc_l": "ការផ្សាយដូចគ្នាចេញលើបណ្តាញទាំងបី នៅថ្ងៃ និងម៉ោងតែមួយ។",
  "acc_h": ["បណ្តាញ", "គណនី", "ឈ្មោះបង្ហាញ", "ស្ថានភាព"], "ok": "បានបញ្ជាក់",
  "ig_wait": "ឈ្មោះ និងប្រវត្តិរូបខុសពីផែនការ", "fb_wait": "មិនទាន់បញ្ជាក់ URL", "fb_page": "ឈ្មោះទំព័រ Yuyu Kannondo",
  "ig_note": "Instagram បច្ចុប្បន្នបង្ហាញឈ្មោះ “YU YU KANNONDO” និងប្រវត្តិរូប “Spiritual spot in Cambodia” ជាមួយតំណផែនទី។ ប្រវត្តិរូបតាមផែនការមាននៅខាងក្រោម។",
  "ig_meta": "ឈ្មោះ៖ YUYU KANNONDO | Kannon Temple Cambodia · ប្រភេទ៖ អង្គការសាសនា · តំណ៖ គ្មាន",
  "fb_meta": "ឈ្មោះទំព័រ៖ Yuyu Kannondo · ប្រភេទ៖ Buddhist Temple · ប៊ូតុងផ្ញើសារ៖ បិទ · អាសយដ្ឋាន៖ មិនទាន់ចុះឈ្មោះ",
  "cal_t": "បុណ្យ និងរដូវកាល", "cal_l": "បុណ្យជាតិកម្ពុជា បុណ្យព្រះពុទ្ធសាសនា និងការផ្លាស់ប្តូររដូវ តែងតែត្រូវបានផ្សាយ។ នេះជាកាលបរិច្ឆេទឆ្នាំ ២០២៦។",
  "cal_h": ["កាលបរិច្ឆេទ", "ឈ្មោះ", "អត្ថន័យ", "ស្ថានភាព"], "posted": "បានផ្សាយ", "planned": "គ្រោងទុក",
  "cal_n": "អក្ខរាវិរុទ្ធខ្មែរកំពុងត្រូវបានពិនិត្យនៅក្នុងស្រុក។ បុណ្យកឋិនផ្សាយតែនៅពេលដឹងកាលបរិច្ឆេទរបស់វត្តប៉ុណ្ណោះ។ ឆ្នាំ ២០២៧ នឹងបន្ថែមបុណ្យចូលឆ្នាំខ្មែរ (ពាក់កណ្តាលខែមេសា) និងបុណ្យវិសាខបូជា (ប្រហែលខែឧសភា)។",
  "cal": [("២៩ កក្កដា (ពុធ)", "ថ្ងៃពេញបូណ៌មីរំលឹកដល់ធម្មទេសនាដំបូងរបស់ព្រះពុទ្ធ"),
          ("៣០ កក្កដា (ព្រហស្បតិ៍)", "ការចាប់ផ្តើមនៃព្រះវស្សា រយៈពេលបីខែ"),
          ("២៧ កញ្ញា (អាទិត្យ)", "ការធ្វើបុណ្យឧទ្ទិសដល់ដូនតារយៈពេលដប់ប្រាំថ្ងៃ មុនបុណ្យភ្ជុំបិណ្ឌ"),
          ("១០ តុលា (សៅរ៍)", "បុណ្យធំបំផុតមួយរបស់កម្ពុជា ដើម្បីរំលឹកដល់ដូនតា"),
          ("២៦ តុលា (ច័ន្ទ)", "ការចេញព្រះវស្សា ខណៈរដូវវស្សាជិតបញ្ចប់"),
          ("២៣ វិច្ឆិកា (ច័ន្ទ)", "ពិធីបុណ្យអុំទូក (ថ្ងៃឈប់សម្រាកជាតិ)"),
          ("២២ ធ្នូ (អង្គារ)", "ថ្ងៃដែលពេលថ្ងៃខ្លីជាងគេបំផុតក្នុងមួយឆ្នាំ"),
          ("៣១ ធ្នូ (ព្រហស្បតិ៍)", "រំលឹកឡើងវិញពីមួយឆ្នាំកន្លងមក តាមរូបថតបួនសន្លឹក")],
  "posts_t": "ការផ្សាយខែធ្នូ", "posts_l": "ខែធ្នូផ្សាយពីរដងក្នុងមួយសប្តាហ៍៖ រូបថតនៅថ្ងៃអង្គារ និងគំនូរដែលធ្វើពីរូបថតរបស់យើងនៅថ្ងៃសុក្រ។ ផ្សាយលើបណ្តាញទាំងបី ម៉ោង ៧ ព្រឹក (ម៉ោងកម្ពុជា)។",
  "photo": "រូបថត", "art": "គំនូរ", "same": "X · Instagram · Facebook (អត្ថបទដូចគ្នា)",
  "words_t": "ពាក្យពេលព្រឹក", "words_l": "ពាក្យខ្លីៗដែលផ្សាយលើ X រៀងរាល់ព្រឹក ពីខែសីហាដល់ខែវិច្ឆិកា ({n} ថ្មីបំផុតមុនគេ)។ មេត្តាករុណា ទឹក និងរដូវកាល គឺជាស្នូល។ ថ្ងៃបុណ្យមិនមានទេ ព្រោះថ្ងៃនោះផ្សាយអំពីបុណ្យ។",
  "count": "{n}", "month": lambda m: ["", "មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"][m],
  "dow": {"火": "អង្គារ", "金": "សុក្រ", "木": "ព្រហស្បតិ៍"},
},
"zh": {
  "home": "とわなにか", "back": "← 返回 YUYU",
  "details": [("about", "关于本寺", "三个名称、简介、观音菩萨"),
              ("photos", "照片", "寺院、祭坛与池塘"),
              ("accounts", "社交账号", "X、Instagram、Facebook 与简介"),
              ("calendar", "节日与节气", "2026 年发布的节日"),
              ("posts", "十二月发布计划", "每周二、周五早上，逐日内容"),
              ("words", "晨语", "每天早上在 X 上分享的短句")],
  "lead": "柬埔寨的一座观音堂。我们记录寺中的日常、寺院景致和季节更替，每周在 X、Instagram 和 Facebook 上分享。",
  "when": "每周二和周五柬埔寨时间早上 7 点发布（北京时间早上 8 点）。",
  "desc": "YUYU KANNONDO（游遊觀音堂），柬埔寨的观音堂：社交账号、节日、发布计划与晨语。",
  "about_t": "关于本寺", "about_l": "柬埔寨一座供奉观音菩萨（慈悲菩萨）的寺院。",
  "names": "三个名称", "en": "英文", "han": "汉字", "km": "高棉文",
  "names_n": "三个名称只在置顶帖和账号简介中一起出现，平时的帖子只用英文。高棉文写法仍在当地确认中。",
  "intro": "简介", "policy": "账号方针",
  "policy_l": ["每天早上来自寺院的简短记录，用英文书写。每条帖子都以 <span class=\"en\">May your day be a peaceful one.</span> 和 <b>#yuyukannondo</b> 结尾。",
               "关于寺院的事实，只写照片中看得到的内容。未经当地确认的法会或日期不会发布。",
               "用 AI 转成画作的图片，一定附上 <span class=\"en\">Rendered from our own photograph.</span>"],
  "open": "尚待确认", "open_l": ["寺院地址（确认后会加到 Facebook 地图和本页）", "寺名与节日名称的高棉文写法"],
  "acc_t": "社交账号", "acc_l": "三个平台在同一天、同一时间发布相同的内容。",
  "acc_h": ["平台", "账号", "显示名称", "状态"], "ok": "已确认",
  "ig_wait": "名称与简介和计划不同", "fb_wait": "网址未确认", "fb_page": "主页名称 Yuyu Kannondo",
  "ig_note": "Instagram 目前显示名称为 “YU YU KANNONDO”，简介为 “Spiritual spot in Cambodia” 并附地图链接。计划中的简介如下。",
  "ig_meta": "名称：YUYU KANNONDO | Kannon Temple Cambodia · 类别：宗教组织 · 链接：无",
  "fb_meta": "主页名称：Yuyu Kannondo（不能全部大写） · 类别：Buddhist Temple · 发消息按钮：关闭 · 地址：未登记",
  "cal_t": "节日与节气", "cal_l": "柬埔寨节日、佛教节日和节气一定会发布。以下是 2026 年的日期。",
  "cal_h": ["日期", "名称", "内容", "状态"], "posted": "已发布", "planned": "计划中",
  "cal_n": "高棉文写法仍在当地确认中。功德衣节（Kathina）只在知道本寺日期时发布。2027 年将加入高棉新年（4 月中旬）和卫塞节（5 月前后）。",
  "cal": [("7月29日（周三）", "纪念佛陀初转法轮的满月日"),
          ("7月30日（周四）", "为期三个月的雨安居开始"),
          ("9月27日（周日）", "亡人节前连续十五天供养祖先"),
          ("10月10日（周六）", "柬埔寨最大的节日之一，缅怀祖先"),
          ("10月26日（周一）", "雨安居结束，雨季也接近尾声"),
          ("11月23日（周一）", "送水节（国家节日）"),
          ("12月22日（周二）", "冬至，一年中白天最短的一天"),
          ("12月31日（周四）", "用四张照片回顾这一年")],
  "posts_t": "十二月发布计划", "posts_l": "十二月每周发布两次：周二是照片，周五是以我们自己的照片为基础的画作。三个平台在柬埔寨时间早上 7 点同时发布。",
  "photo": "照片", "art": "画作", "same": "X · Instagram · Facebook（同一内容）",
  "words_t": "晨语", "words_l": "8 月到 11 月每天早上在 X 上发布的短句（{n} 条，最新在前）。核心是观音的慈悲、水与季节。节日当天发布节日内容，所以那几天没有晨语。",
  "count": "{n} 条", "month": lambda m: f"{m}月",
  "dow": {"火": "周二", "金": "周五", "木": "周四"},
},
}

# 公開ページの見た目（写真・トップの各段）の文言
N = {
"en": {"welcome_h": "A temple of compassion", "intro": "YUYU KANNONDO is a temple devoted to Kannon, the bodhisattva of compassion. We welcome anyone who wishes to visit and pray.",
       "more": "About the temple", "word_h": "Morning word", "all_words": "All morning words", "gallery_h": "From the grounds", "all_photos": "All photos",
       "follow_h": "Follow us", "explore_h": "Explore", "visit_h": "Visiting",
       "visit_p": "Everyone is welcome to visit and pray. Directions and opening hours will be added here once they are confirmed.",
       "fb_soon": "Page link coming soon", "photos_l": "The temple grounds, the altar and the pond, from photographs we have shared on our accounts.",
       "date": lambda m, d: f"{d} {T['en']['month'](m)}"},
"ja": {"welcome_h": "慈悲の寺", "intro": "YUYU KANNONDO は、慈悲の菩薩・観音さまをまつる寺です。お参りしたい方は、どなたでも歓迎します。",
       "more": "寺について", "word_h": "朝のことば", "all_words": "朝のことばをすべて見る", "gallery_h": "境内から", "all_photos": "写真をすべて見る",
       "follow_h": "フォローする", "explore_h": "もっと見る", "visit_h": "参拝",
       "visit_p": "どなたでもお参りできます。道順と参拝できる時間は、確認でき次第ここに載せます。",
       "fb_soon": "ページのリンクは準備中", "photos_l": "境内、祭壇、池。SNS で紹介してきた写真から。",
       "date": lambda m, d: f"{m}/{d}"},
"km": {"welcome_h": "វត្តនៃមេត្តាករុណា", "intro": "YUYU KANNONDO គឺជាវត្តដែលឧទ្ទិសដល់ព្រះគង់ស៊ីអ៊ឺម ព្រះពោធិសត្វនៃមេត្តាករុណា។ យើងស្វាគមន៍អ្នកទាំងអស់ដែលចង់មកទស្សនា និងបួងសួង។",
       "more": "អំពីវត្ត", "word_h": "ពាក្យពេលព្រឹក", "all_words": "ពាក្យពេលព្រឹកទាំងអស់", "gallery_h": "ពីបរិវេណវត្ត", "all_photos": "រូបថតទាំងអស់",
       "follow_h": "តាមដានយើង", "explore_h": "ស្វែងរកបន្ថែម", "visit_h": "ការមកទស្សនា",
       "visit_p": "អ្នកទាំងអស់អាចមកទស្សនា និងបួងសួងបាន។ ផ្លូវមក និងម៉ោងបើក នឹងបន្ថែមនៅទីនេះ នៅពេលបានបញ្ជាក់។",
       "fb_soon": "តំណទំព័រនឹងមកដល់ឆាប់ៗ", "photos_l": "បរិវេណវត្ត អាសនៈ និងស្រះ ពីរូបថតដែលយើងបានចែករំលែក។",
       "date": lambda m, d: f"{khnum(d)} {T['km']['month'](m)}"},
"zh": {"welcome_h": "慈悲之寺", "intro": "YUYU KANNONDO 是一座供奉慈悲菩萨——观音菩萨的寺院。欢迎所有希望前来参拜的人。",
       "more": "关于本寺", "word_h": "晨语", "all_words": "查看全部晨语", "gallery_h": "寺院一景", "all_photos": "查看全部照片",
       "follow_h": "关注我们", "explore_h": "了解更多", "visit_h": "参拜",
       "visit_p": "欢迎所有人前来参拜。路线和开放时间确认后会在这里公布。",
       "fb_soon": "主页链接即将公布", "photos_l": "寺院、祭坛与池塘，选自我们在社交账号上分享过的照片。",
       "date": lambda m, d: f"{m}月{d}日"},
}
# 写真（img/<名前>-800.jpg と -1600.jpg。SNS に公開済みのものだけ、EXIF なし）。ファイルが無いものは使わない
PHOTOS = [
  ("pond-grounds", "l", {"en": "The pond and the temple grounds", "ja": "池と境内", "zh": "池塘与寺院", "km": "ស្រះ និងបរិវេណវត្ត"}),
  ("altar", "p", {"en": "Kannon on the altar", "ja": "祭壇の観音さま", "zh": "祭坛上的观音", "km": "ព្រះគង់ស៊ីអ៊ឺមលើអាសនៈ"}),
  ("pond", "l", {"en": "Stones along the pond", "ja": "石にふちどられた池", "zh": "石砌的池边", "km": "ថ្មនៅមាត់ស្រះ"}),
  ("building-sky", "p", {"en": "Temple roofs and the open sky", "ja": "寺の屋根と空", "zh": "寺院屋顶与天空", "km": "ដំបូលវត្ត និងមេឃ"}),
  ("garden-july", "p", {"en": "A water lily in the pond", "ja": "池の睡蓮", "zh": "池中的睡莲", "km": "ផ្កាព្រលិតក្នុងស្រះ"}),
  ("hall", "p", {"en": "The altar of the main hall", "ja": "本堂の祭壇", "zh": "正殿祭坛", "km": "អាសនៈក្នុងព្រះវិហារ"}),
]
HAVE = {n for n, _, _ in PHOTOS if (ROOT / "img" / f"{n}-800.jpg").exists()}
SIZE = {"l": (800, 600), "p": (450, 800)}


def photo(up, name, lang, cls="", eager=False):
    """<figure>。up は /yuyu/ への相対。"""
    kind, cap = next((k, c) for n, k, c in PHOTOS if n == name)
    w, h = SIZE[kind] if name != "building-sky" else (600, 800)
    alt = html.escape(cap.get(lang, cap["en"]))
    return (f'<figure class="ph {kind} {cls}"><a href="{up}img/{name}-1600.jpg"><img src="{up}img/{name}-800.jpg" '
            f'srcset="{up}img/{name}-800.jpg 800w, {up}img/{name}-1600.jpg 1600w" sizes="(max-width:760px) 100vw, 760px" '
            f'width="{w}" height="{h}" alt="{alt}"{"" if eager else " loading=\"lazy\""} decoding="async"></a>'
            f'<figcaption>{alt}</figcaption></figure>')


CAL = [("Asalha Puja", "អាសាឡ្ហបូជា", True), ("Chol Vossa", "ចូលព្រះវស្សា", True), ("Kan Ben", "កាន់បិណ្ឌ", True),
       ("Pchum Ben", "ភ្ជុំបិណ្ឌ", True), ("Chenh Vossa", "ចេញព្រះវស្សា", True), ("Bon Om Touk", "បុណ្យអុំទូក", True),
       ("Winter solstice", "", False), ("Looking back on 2026", "", False)]

# 12月の投稿: (日, 曜日, 種類, 画像の説明 {en, ja, ko}, X の文 or None（3チャンネル同じ）, IG・FB の文)
POSTS = [
  (1, "火", "photo", {"en": "the pond and buildings", "ja": "池と建物", "zh": "池塘与建筑", "km": "ស្រះ និងអគារ"}, "December begins.\nThere is no need to hurry the year to its end.", "The pond beside the temple buildings."),
  (4, "金", "art", {"en": "white flowers, in gouache", "ja": "白い花（ガッシュ）", "zh": "白花（水粉画）", "km": "ផ្កាពណ៌ស (គំនូរហ្គូអាស)"}, "Small things done with care are never small.", "White flowers among the rocks, in gouache. Rendered from our own photograph."),
  (8, "火", "photo", {"en": "the garden", "ja": "庭", "zh": "庭院", "km": "សួនច្បារ"}, "Some of the best work is done where no one is watching.", "Garden beds around the temple buildings."),
  (11, "金", "art", {"en": "the lotus pond, in blue and white", "ja": "蓮池（青花）", "zh": "莲池（青花）", "km": "ស្រះឈូក (ពណ៌ខៀវ និងស)"}, "Blue and white, water and sky.\nSimple colors can hold a great calm.", "The lotus pond, painted in blue and white. Rendered from our own photograph."),
  (15, "火", "photo", {"en": "the stone garden", "ja": "石の庭", "zh": "石庭", "km": "សួនថ្ម"}, "Halfway through December.\nLook back on the year with kindness.", "Stones and young trees in the temple garden."),
  (18, "金", "art", {"en": "buildings and sky, in charcoal", "ja": "建物と空（木炭）", "zh": "建筑与天空（炭笔）", "km": "អគារ និងមេឃ (គំនូរធ្យូង)"}, "Charcoal keeps only what matters.\nSo does a quiet mind.", "The temple buildings and the open sky, in charcoal. Rendered from our own photograph."),
  (22, "火", "photo", {"en": "the main altar · winter solstice", "ja": "本堂の祭壇・冬至", "zh": "正殿祭坛 · 冬至", "km": "អាសនៈព្រះវិហារ · ថ្ងៃខ្លីបំផុត"}, None, "Today is the winter solstice, the shortest day of the year. From tomorrow, the light returns a little each day."),
  (25, "金", "art", {"en": "the garden, as a risograph", "ja": "庭（リソグラフ）", "zh": "庭院（孔版印刷）", "km": "សួនច្បារ (ការបោះពុម្ពរីសូ)"}, "Give what you can, where you are.\nThat is enough.", "The temple garden, as a risograph print. Rendered from our own photograph."),
  (29, "火", "photo", {"en": "still water on the pond", "ja": "池の水面", "zh": "平静的池面", "km": "ផ្ទៃទឹកស្ងប់នៃស្រះ"}, "Before the year ends, set down one thing you no longer need to carry.", "Still water on the temple pond."),
  (31, "木", "photo", {"en": "four photos · year end", "ja": "写真4枚・年末", "zh": "四张照片 · 年末", "km": "រូបថតបួន · ចុងឆ្នាំ"}, None, "Looking back on 2026 at YUYU KANNONDO: the altar, the garden, the pond, and the seasons in between. Thank you for spending this year with us."),
]
SIG = "\n\nMay your day be a peaceful one.\n#yuyukannondo"
LOTUS = """<svg class="lotus" viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M32 4c6 7 7 18 0 30-7-12-6-23 0-30Z"/><path d="M32 34c-4-9-11-15-20-17 1 10 9 17 20 17Z"/><path d="M32 34c4-9 11-15 20-17-1 10-9 17-20 17Z"/><path d="M32 34C25 30 14 29 4 32c8 5 19 6 28 2Z"/><path d="M32 34c7-4 18-5 28-2-8 5-19 6-28 2Z"/><path d="M14 40h36"/></svg>"""


def khnum(n):
    return str(n).translate(str.maketrans("0123456789", "០១២៣៤៥៦៧៨៩"))


def write(rel, doc):
    out = ROOT / rel / "index.html" if rel else ROOT / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")


def page(lang, slug, title, desc, body, crumb=None, extra="", switch=True):
    """lang の言語で slug（"" か "about/" など）のページを書く。"""
    prefix = dict((c, p) for c, p, _ in LANGS).get(lang, "")
    rel = (prefix + slug).rstrip("/")
    up = "../" * (rel.count("/") + 1) if rel else ""     # /yuyu/ への相対
    home = up + prefix                                     # その言語の YUYU トップ
    t = T.get(lang, T["ja"])
    if isinstance(crumb, (list, tuple)):  # [(href, 名前), ..., 今のページ]
        mid = "".join(f'<a href="{h}">{n}</a><span class="sep">›</span>' for h, n in crumb[:-1])
        crumbs = f'<a href="{home or "./"}">YUYU</a><span class="sep">›</span>{mid}<span class="here">{crumb[-1]}</span>'
    else:
        crumbs = (f'<a href="{home or "./"}">YUYU</a><span class="sep">›</span><span class="here">{crumb}</span>' if crumb
                  else '<span class="here brand">YUYU KANNONDO</span>')
    alts, sw = "", ""
    if switch:
        items = ""
        for c, p, name in LANGS:
            alts += f'<link rel="alternate" hreflang="{c}" href="{SITE}{p}{slug}">\n'
            href = (up + p + slug) or "./"
            cur = ' aria-current="true"' if c == lang else ""
            items += f'<a role="menuitem" href="{href}" hreflang="{c}" lang="{c}" data-lang="{c}"{cur}>{name}</a>'
        alts += f'<link rel="alternate" hreflang="x-default" href="{SITE}{slug}">\n'
        now = dict((c, n) for c, _, n in LANGS)[lang]
        sw = ('<details class="pick lang"><summary aria-label="Language">'
              '<svg class="globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>'
              f'<span class="pick-n" lang="{lang}">{now}</span><span class="pick-v" aria-hidden="true">▾</span></summary>'
              f'<div class="pick-p" role="menu">{items}</div></details>')
    doc = f"""<!doctype html>
<html lang="{lang.split("-")[0]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="{html.escape(desc)}">
{'<meta name="robots" content="noindex">' if extra else ''}
<meta name="theme-color" content="#eef1ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111a1b" media="(prefers-color-scheme: dark)">
<link rel="icon" href="{ICON}">
<title>{html.escape(title)}</title>
{alts}{FONTS}
<link rel="stylesheet" href="{up}style.css">
</head>
<body>
<header><nav aria-label="breadcrumb">{crumbs}</nav><div class="head-right">{sw}<div class="account" id="account" data-admin="{up}admin/"></div></div></header>
<main>
{body}
</main>
<footer><span>YUYU KANNONDO · 游遊觀音堂</span><span>#yuyukannondo</span></footer>
<script type="module" src="{up}account.js?v=3"></script>
{extra}</body>
</html>
"""
    write(rel, doc)


def head(title, lead):
    return f'<span class="label">YUYU KANNONDO</span>\n<h1>{title}</h1>\n<p class="lead">{lead}</p>'


def back(t):
    return f'<p style="margin-top:40px"><a href="../">{t["back"]}</a></p>'


words = json.loads((ROOT / "words.json").read_text(encoding="utf-8"))

for lang, _, _ in LANGS:
    t = T[lang]
    pick = dict((s, (n, d)) for s, n, d in t["details"])

    # ---------- トップ ----------
    n = N[lang]
    prefix = dict((c, q) for c, q, _ in LANGS)[lang]
    up0 = "../" if prefix else ""          # トップから /yuyu/ へ
    up1 = up0 + "../"                      # 詳細ページから /yuyu/ へ
    cards = "\n".join(f'<li><a href="{s}/"><b>{nm}</b><span>{d}</span></a></li>' for s, nm, d in t["details"])
    admin = ' <a href="../admin/">管理</a>' if lang == "ja" else ""
    names = f'<div class="names"><span class="han" lang="zh-Hant">游遊觀音堂</span><span class="km" lang="km">{NAME_KM}</span></div>'
    if "pond-grounds" in HAVE:
        cover = (f'<section class="cover"><img src="{up0}img/pond-grounds-1600.jpg" srcset="{up0}img/pond-grounds-800.jpg 800w, {up0}img/pond-grounds-1600.jpg 1280w" sizes="100vw" alt="" fetchpriority="high">'
                 f'<div class="cover-in">{LOTUS}<h1>YUYU KANNONDO</h1>{names}<p class="lead">{t["lead"]}</p></div></section>')
    else:
        cover = (f'<section class="hero"><div class="pond" aria-hidden="true"><span></span><span></span><span></span></div>{LOTUS}'
                 f'<h1>YUYU KANNONDO</h1>{names}<p class="lead">{t["lead"]}</p></section>')
    last = words[-1]
    lm, ld = int(last["date"][5:7]), int(last["date"][8:])
    intro_img = photo(up0, "altar", lang) if "altar" in HAVE else ""
    gal = [x for x in ("pond", "building-sky", "garden-july", "hall") if x in HAVE]
    gallery = (f'<section class="band"><h2>{n["gallery_h"]}</h2><div class="strip">' + "".join(photo(up0, x, lang) for x in gal) +
               f'</div><p class="more"><a href="photos/">{n["all_photos"]} →</a></p></section>') if gal else ""
    page(lang, "", "YUYU KANNONDO", t["desc"], f"""
{cover}
<section class="band intro{' has-img' if intro_img else ''}">
  {intro_img}
  <div><h2>{n["welcome_h"]}</h2><p>{n["intro"]}</p><p class="more"><a href="about/">{n["more"]} →</a></p></div>
</section>
<section class="band word">
  <span class="label">{n["word_h"]} · {n["date"](lm, ld)}</span>
  <p class="word-q" lang="en">{html.escape(last["text"])}</p>
  <p class="more"><a href="words/">{n["all_words"]} →</a></p>
</section>
{gallery}
<section class="band">
  <h2>{n["follow_h"]}</h2>
  <div class="follow">
    <a href="https://x.com/yuyukannondo" target="_blank" rel="noopener"><b>X</b><span>@yuyukannondo</span></a>
    <a href="https://www.instagram.com/yuyu_kannondo/" target="_blank" rel="noopener"><b>Instagram</b><span>@yuyu_kannondo</span></a>
    <span class="off"><b>Facebook</b><span>{n["fb_soon"]}</span></span>
  </div>
  <p class="note">{t["when"]}{admin}</p>
</section>
<section class="band">
  <h2>{n["explore_h"]}</h2>
  <ul class="details">
{cards}
  </ul>
</section>
""")

    # ---------- 写真 ----------
    figs = "".join(photo(up1, x, lang) for x, _, _ in PHOTOS if x in HAVE)
    page(lang, "photos/", f'{pick["photos"][0]} · YUYU KANNONDO', n["photos_l"], head(pick["photos"][0], n["photos_l"]) +
         f'<div class="gallery">{figs}</div>' + back(t), crumb=pick["photos"][0])

    # ---------- 寺について ----------
    pol = "\n".join(f"  <li>{x}</li>" for x in t["policy_l"])
    page(lang, "about/", f'{t["about_t"]} · YUYU KANNONDO', t["about_l"], head(t["about_t"], t["about_l"]) + f"""
<h2>{t["names"]}</h2>
<dl class="facts">
  <div><dt>{t["en"]}</dt><dd class="en">YUYU KANNONDO</dd></div>
  <div><dt>{t["han"]}</dt><dd class="han" lang="zh-Hant" style="font-size:20px">游遊觀音堂</dd></div>
  <div><dt>{t["km"]}</dt><dd class="km" lang="km">{NAME_KM}</dd></div>
</dl>
<p class="note">{t["names_n"]}</p>
<h2>{t["intro"]}</h2>
{photo(up1, "hall", lang, "wide") if "hall" in HAVE else ""}
<blockquote lang="en">YUYU KANNONDO is a temple devoted to Kannon, the bodhisattva of compassion. We welcome anyone who wishes to visit and pray.</blockquote>
<h2>{t["policy"]}</h2>
<ul>
{pol}
</ul>
<h2>{n["visit_h"]}</h2>
<p>{n["visit_p"]}</p>
""" + back(t), crumb=pick["about"][0])

    # ---------- SNS アカウント（見る人向け。状態や企画のメモは管理の投稿管理へ） ----------
    page(lang, "accounts/", f'{t["acc_t"]} · YUYU KANNONDO', t["acc_l"], head(t["acc_t"], t["acc_l"]) + f"""
<div class="follow big">
  <a href="https://x.com/yuyukannondo" target="_blank" rel="noopener"><b>X</b><span>@yuyukannondo</span></a>
  <a href="https://www.instagram.com/yuyu_kannondo/" target="_blank" rel="noopener"><b>Instagram</b><span>@yuyu_kannondo</span></a>
  <span class="off"><b>Facebook</b><span>Yuyu Kannondo · {n["fb_soon"]}</span></span>
</div>
<p class="note">{t["when"]}</p>
<h2>X</h2>
<blockquote lang="en">Official account of YUYU KANNONDO, a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. #yuyukannondo</blockquote>
<h2>Facebook</h2>
<blockquote lang="en">Official account of YUYU KANNONDO (游遊觀音堂 · {NAME_KM}), a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. Visitors are always welcome. #yuyukannondo</blockquote>
""" + back(t), crumb=pick["accounts"][0])

    # ---------- 祭日と節気 ----------
    h = t["cal_h"]
    rows = "\n".join(
        f'<tr><td class="date">{d}</td><td><span class="en">{n}</span>' + (f' <span class="km" lang="km">{k}</span>' if k else "") +
        f'</td><td>{x}</td><td><span class="pill {"ok" if done else "wait"}">{t["posted"] if done else t["planned"]}</span></td></tr>'
        for (n, k, done), (d, x) in zip(CAL, t["cal"]))
    page(lang, "calendar/", f'{t["cal_t"]} · YUYU KANNONDO', t["cal_l"], head(t["cal_t"], t["cal_l"]) + f"""
<div class="table-wrap"><table>
<thead><tr><th>{h[0]}</th><th>{h[1]}</th><th>{h[2]}</th><th>{h[3]}</th></tr></thead>
<tbody>
{rows}
</tbody>
</table></div>
<p class="note">{t["cal_n"]}</p>
""" + back(t), crumb=pick["calendar"][0])

    # ---------- 12月の投稿予定 ----------
    blocks = []
    for day, dow, kind, img, x, ig in POSTS:
        d = {"en": f'{t["dow"][dow]} {day} December', "ja": f"12/{day}（{dow}）", "zh": f'12月{day}日（{t["dow"][dow]}）',
             "km": f'ថ្ងៃ{t["dow"][dow]} ទី{khnum(day)} ខែធ្នូ'}[lang]
        xb = "" if x is None else f'<p class="label" style="margin:12px 0 6px">X</p><blockquote lang="en">{html.escape(x + SIG)}</blockquote>'
        igl = t["same"] if x is None else "Instagram · Facebook"
        blocks.append(f'<section><h2 style="margin-top:36px">{d}</h2>'
                      f'<p class="note" style="margin:4px 0 0"><span class="pill">{t[kind]}</span> {img.get(lang, img["en"])}</p>{xb}'
                      f'<p class="label" style="margin:12px 0 6px">{igl}</p><blockquote lang="en">{html.escape(ig + SIG)}</blockquote></section>')
    page(lang, "posts/", f'{t["posts_t"]} · YUYU KANNONDO', t["posts_l"], head(t["posts_t"], t["posts_l"]) + "\n".join(blocks) + back(t), crumb=pick["posts"][0])

    # ---------- 朝のことば ----------
    by_month = {}
    for w in words:
        by_month.setdefault(w["date"][:7], []).append(w)
    secs = []
    for m in sorted(by_month, reverse=True):
        rs = "\n".join(f'<tr><td class="date">{int(w["date"][5:7])}/{int(w["date"][8:])}</td><td class="en" lang="en">{html.escape(w["text"])}</td></tr>' for w in reversed(by_month[m]))
        secs.append(f'<h2>{t["month"](int(m[5:]))} <span class="note">{t["count"].format(n=len(by_month[m]))}</span></h2><div class="table-wrap"><table><tbody>{rs}</tbody></table></div>')
    page(lang, "words/", f'{t["words_t"]} · YUYU KANNONDO', t["words_l"].format(n=len(words)), head(t["words_t"], t["words_l"].format(n=len(words))) + "\n".join(secs) + back(t), crumb=pick["words"][0])

# ---------- admin（管理者だけ。中身はサーバーから。日本語だけ） ----------
# /yuyu/admin/ は入口（投稿管理へのカードと、下書き md の登録）。/yuyu/admin/posts/ が投稿管理（投稿に要るものを1枚に）。
# 公開リポジトリに入るので、ここに書くのは公開してよいことだけ（ログイン情報・AI表示を消す手順・他プロジェクトの話は書かない）。
T["ja-admin"] = T["ja"]
GATE = '<div id="gate" class="gate"><p>確認しています…</p></div>\n'
MODE = '  <p class="note mode" id="mode" role="status" hidden></p>\n'

_hub = head("管理", "管理者だけが使うページ。投稿ドラフトの md を登録すると、その月の投稿を日付ごとに読み出す。") + GATE + """<div id="admin-body" hidden>
""" + MODE + """  <ul class="details">
    <li><a href="posts/"><b>投稿管理 →</b><span id="hub-sum">日付ごとの投稿と予約。文案・画像プロンプト</span></a></li>
    <li><a href="accounts/"><b>SNSアカウント →</b><span>X・Instagram・Facebook・Google マップ、投稿の決まり</span></a></li>
    <li><a href="../ja/"><b>公開ページ</b><span>YUYU KANNONDO（日本語）</span></a></li>
  </ul>
  <h2>下書き（md）</h2>
  <div class="doc-row">
    <div><b>投稿ドラフト</b><br><small class="note" id="doc-st">—</small></div>
    <label class="btn ghost">下書きを登録（.md）<input id="doc-file" type="file" accept=".md,text/markdown,text/plain" hidden></label>
  </div>
  <p class="note" id="doc-note" role="status"></p>
  <details id="doc-view" hidden><summary>全文を見る</summary><pre id="doc-full"></pre></details>
</div>
<p style="margin-top:40px"><a href="../ja/">← YUYU にもどる</a></p>
"""
ADMIN_JS = '<script src="{up}posts.js?v=4"></script>\n<script type="module" src="{up}admin.js?v=13"></script>\n'
page("ja-admin", "admin/", "管理 · YUYU KANNONDO", "YUYU KANNONDO の管理ページ（管理者だけ）。", _hub, crumb="管理",
     extra=ADMIN_JS.format(up=""), switch=False)


def copyable(label, text, lang="en"):
    return (f'<div class="copyable"><div class="copy-top"><span class="label">{label}</span>'
            f'<button type="button" class="btn small" data-copy>コピー</button></div>'
            f'<blockquote lang="{lang}">{html.escape(text)}</blockquote></div>')


def ext(href, text, cls="btn ghost small"):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{text}</a>'


BIO_X = "Official account of YUYU KANNONDO, a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. #yuyukannondo"
BIO_IG = "Official account of YUYU KANNONDO\nA Kannon temple in Cambodia\nQuiet records of temple life — rituals, the grounds, the seasons\n#yuyukannondo"
BIO_FB = f"Official account of YUYU KANNONDO (游遊觀音堂 · {NAME_KM}), a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. Visitors are always welcome. #yuyukannondo"
_sns = [
  ("X", "@yuyukannondo", '<span class="pill ok">確認済み</span>',
   [("https://x.com/yuyukannondo", "プロフィール"), ("https://x.com/compose/post", "投稿・予約"), ("https://x.com/compose/post/unsent/scheduled", "予約済み一覧")],
   "投稿画面の時計のアイコンで日時を決めて「予約設定」。", copyable("プロフィール文", BIO_X)),
  ("Instagram", "@yuyu_kannondo", '<span class="pill wait">表示名と Bio が企画と違う</span>',
   [("https://www.instagram.com/yuyu_kannondo/", "プロフィール"), ("https://business.facebook.com/latest/composer", "投稿・予約（Meta）"), ("https://business.facebook.com/latest/posts/scheduled_posts", "予約済み一覧")],
   "今の表示名は「YU YU KANNONDO」、Bio は「游遊觀音堂🇯🇵 ＋クメール語名 / Spiritual spot in Cambodia🇰🇭」と Google マップのリンク（2026-11-30 時点、フォロワー59）。名前欄の案: YUYU KANNONDO | Kannon Temple Cambodia · カテゴリ: 宗教団体 · リンク: なし。Meta Business Suite で Facebook と同時に予約できる。",
   copyable("プロフィール文（案）", BIO_IG)),
  ("Facebook", "Yuyu Kannondo", '<span class="pill wait">ページの URL 未確認</span>',
   [("https://business.facebook.com/latest/composer", "投稿・予約（Meta）"), ("https://business.facebook.com/latest/posts/scheduled_posts", "予約済み一覧"), ("https://business.facebook.com/latest/content_calendar", "カレンダー")],
   "ページ名: Yuyu Kannondo（すべて大文字は使えない） · カテゴリ: Buddhist Temple · メッセージボタン: なし · 住所: 未登録。",
   copyable("ページの紹介文", BIO_FB)),
  ("Google マップ", "YUYU KANNONDO", '<span class="pill">Instagram の Bio から</span>',
   [("https://maps.app.goo.gl/MwQsiscRQdkthJYm7", "地図を開く")],
   "プノンペン近くに登録されている場所。公開ページに載せるかは未定（住所は確認待ちのまま）。", ""),
]
_acc = "\n".join(
  f'<section class="sns"><div class="sns-h"><b>{n}</b> <span class="note">{h}</span> {st}</div>'
  f'<div class="acts">{"".join(ext(u, l) for u, l in links)}</div><p class="note">{memo}</p>' +
  (f'<details><summary>プロフィール文</summary>{bio}</details>' if bio else '') + '</section>'
  for n, h, st, links, memo, bio in _sns)
_posts = head("投稿管理", "投稿日を選んで、準備と予約をする。") + GATE + """<div id="admin-body" hidden>
""" + MODE + """  <h2 id="days"><span id="posts-head">日付ごとの投稿</span></h2>
  <p class="progress" id="posts-count"></p>
  <details class="more-info howto"><summary>使い方</summary>
    <p>投稿日を押す → ① 画像（絵の日はプロンプトをコピーして ChatGPT か Gemini へ）→ ② X ③ Meta（Instagram と Facebook を同時に）の順に、文を「コピー」して予約画面に貼り、予約 →「予約完了」。</p>
    <p>日付の下の丸は X と M（Meta = Instagram・Facebook）。塗りつぶしが予約完了、オレンジの枠が次にやる日。</p>
  </details>
  <div id="posts" class="posts"></div>
  <div class="doc-row" style="margin-top:28px">
    <div><b>投稿の下書き（md）</b><br><small class="note" id="doc-st">—</small></div>
    <label class="btn ghost">md を選び直す<input id="doc-file" type="file" accept=".md,text/markdown,text/plain" hidden></label>
  </div>
  <p class="note" id="doc-note" role="status"></p>
</div>
<p style="margin-top:40px"><a href="../">← 管理にもどる</a></p>
"""
page("ja-admin", "admin/posts/", "投稿管理 · YUYU KANNONDO", "YUYU KANNONDO の投稿管理（管理者だけ）。", _posts, crumb=[("../", "管理"), "投稿管理"],
     extra=ADMIN_JS.format(up="../"), switch=False)

# アカウントと投稿の決まり（/yuyu/admin/accounts/）。投稿管理から分けた（2026-11-30 指定: 投稿管理には投稿管理の内容だけ）
_accp = head("SNSアカウント", "X・Instagram・Facebook・Google マップのアカウントと、投稿の決まり。") + GATE + f"""<div id="admin-body" hidden>
  <h2 id="sns">アカウント</h2>
  <div class="snss">
{_acc}
  </div>
  <h2 id="basics">投稿の決まり</h2>
  <dl class="facts">
    <div><dt>時刻</dt><dd>毎週 火曜・金曜 9:00（日本・韓国）＝ カンボジア 7:00。3つとも同じ日・同じ時刻</dd></div>
    <div><dt>中身</dt><dd>火曜は写真、金曜は写真をもとにした絵。英語だけ</dd></div>
    <div><dt>写真</dt><dd>人の顔・ナンバープレートが写るものは使わない</dd></div>
  </dl>
  <div class="basics-copy">
    {copyable("最後の2行（全部の投稿）", "May your day be a peaceful one.\n#yuyukannondo")}
    {copyable("絵の日に本文へ入れる一文", "Rendered from our own photograph.")}
  </div>
</div>
<p style="margin-top:40px"><a href="../">← 管理にもどる</a></p>
"""
page("ja-admin", "admin/accounts/", "SNSアカウント · YUYU KANNONDO", "YUYU KANNONDO の SNS アカウント（管理者だけ）。", _accp, crumb=[("../", "管理"), "SNSアカウント"],
     extra=ADMIN_JS.format(up="../"), switch=False)
print("built")
