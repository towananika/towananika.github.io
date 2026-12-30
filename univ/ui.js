/* 画面の文字：言語を選んだあとは、その言語で表示する（2026-12-02 ひびき「その言語でのみ表示して」）。
   キーは日本語の元の文。ない文は日本語のまま出る。{0} {1} は差しこみ。
   en：英語・新英語のコース、zh：中国語のコース。 */
window.LANG_UI = {
  en: {
    // 毎日の学習（2026-12-23）
    'つづきから': 'Continue', '追加・変更': 'Add or change', '記録': 'Records', '学習の記録': 'Study records', 'ライブラリ': 'Library', '検索': 'Search', '知識図鑑': 'Key terms', 'つながり': 'Links', 'ノート': 'Notes', '研究・実践': 'Research and practice', '読書モードと文字の大きさ': 'Reading mode and text size',
    '言語学習': 'Language study', '日本語で表示': 'Show in Japanese', '効果音オン': 'Sound on', '効果音オフ': 'Sound off',
    '見習い': 'Apprentice', '灯りの旅人': 'Lamp traveler', 'ことば拾い': 'Word gatherer', '港の通訳': 'Harbor interpreter',
    '灯台守': 'Lighthouse keeper', '海図の読み手': 'Chart reader', 'ことばの船長': 'Word captain', '灯りの賢者': 'Lamp sage',
    'XP を 60 ためる': 'Earn 60 XP', '5問つづけて正解': 'Get 5 right in a row', '60秒ラッシュを1回': 'Play one 60-second rush',
    // 問題
    '本文の内容は？': 'What does the text say?', 'この音のつづりは？': 'Which spelling makes this sound?',
    'このつづりの音が入っている語は？': 'Which word has this sound?', 'つづりを矯正する': 'Fix the spelling', '新しいつづりを組み立てる': 'build the new spelling',
    '新つづりを読む': 'Read the new spelling', 'どの語？': 'Which word?', '聞いて新つづりを選ぶ': 'Listen and pick the new spelling', '正しい新つづりは？': 'Which new spelling is right?',
    'この意味の部品は？': 'Which part has this meaning?', '部品の意味は？': 'What does this part mean?', '部品で組み立てる': 'Build it from parts',
    '分けて意味を当てる': 'Split it and guess the meaning', '絵に合う語は？': 'Which word matches the picture?', '聞いて絵をえらぶ': 'Listen and pick the picture',
    'この語の説明は？': 'What does this word mean?', '聞いてえらぶ': 'Listen and choose', '説明に合う語は？': 'Which word fits the definition?',
    'ピンインに合う字は？': 'Which character matches the pinyin?', 'この字の読みは？': 'How do you read this character?', '{0}をえらぶ': 'Choose the {0} word',
    '聞いてならべる': 'Listen and put in order', 'ならべかえ': 'Put in order', '穴うめ': 'Fill the gap', 'つづりを組み立てる': 'Build the spelling',
    '文字を順にタップ': 'Tap the letters in order', '正しいつづりは？': 'Which spelling is right?', 'まちがいを見つける': 'Find the mistake',
    'つづりがおかしい語をタップ': 'Tap the misspelled word', '文字と音': 'Letters and sounds', '矯正して覚えることば': 'Words to respell',
    '単語と表現': 'Words and phrases', 'スペル矯正': 'Spelling', '語根': 'Roots',
    // 読み物・プレイ
    'やめる': 'Quit', 'やめる？': 'Quit?', '読み上げ': 'Read aloud', 'もう一度聞く': 'Listen again',
    'まず読む。線のある語をタップすると英語の説明が出ます': 'Read first. Tap an underlined word to see what it means.',
    '読んだ → 問題へ（{0}問）': 'Done reading → questions ({0})', 'こたえる': 'Check', '{0} / {1} 問目': 'Question {0} of {1}',
    '連鎖 ×{0}': 'Chain ×{0}', '{0} 連続': '{0} in a row', '灯台の問い': 'Lighthouse question', 'XP 2倍': 'XP ×2', '大事さ': 'Importance',
    'ヒント': 'Hint', '本文を見る': 'Show the text', 'ここに並ぶ': 'Your answer goes here', '例：': 'e.g. ',
    '灯りが連なる！': 'On a roll!', '正解！': 'Correct!', 'いいね！': 'Nice!', 'ともった！': 'Lit up!', 'おしい。正しくは': 'Close. The answer is',
    'はやい！': 'fast!', 'つぎへ': 'Next', 'けっかを見る': 'See results',
    // なぜ効く
    'なぜ効く？': 'Why it works:',
    '思い出す練習': 'Practice recalling', '答えを見る前に自分で思い出すと、読み返すより記憶に残ります（テスト効果：Roediger & Karpicke 2006）。': 'Recalling an answer before you see it sticks better than rereading (testing effect: Roediger & Karpicke 2006).',
    '間をあけて復習': 'Spaced review', '同じ日にくり返すより、1日・2日・4日…と間をあけたほうが長く残ります（Cepeda ほか 2006）。復習の日はこのページが決めます。': 'Reviewing after 1, 2, 4… days lasts longer than repeating on the same day (Cepeda et al. 2006). This page picks the review days for you.',
    'まぜて練習': 'Mixed practice', 'ちがう島の語や問題の形をまぜると、区別する力がつきます（交互練習：Rohrer & Taylor 2007）。': 'Mixing words and question types from different islands helps you tell them apart (interleaving: Rohrer & Taylor 2007).',
    'すぐ答え合わせ': 'Instant feedback', 'まちがえたらすぐ正しい形を見ると、まちがいが固まりません（フィードバック：Hattie & Timperley 2007）。': 'Seeing the right answer right after a mistake keeps the mistake from sticking (feedback: Hattie & Timperley 2007).',
    'よく使う語から': 'Common words first', 'よく出る語から覚えると、少ない語で多くの文が読めます（Nation 2001）。★が多い語ほど先に出ます。': 'Learning frequent words first lets you read more with fewer words (Nation 2001). Words with more ★ come first.',
    '声に出す': 'Say it out loud', '聞いたら 🔊 のあとにまねして言うと、話す力にもつながります（アウトプット仮説：Swain 1985）。': 'Repeating after 🔊 also builds speaking (output hypothesis: Swain 1985).',
    // 結果
    '🎓 {0} 修了！ もう「{1}」レベルです': '🎓 {0} complete! You can now: {1}', 'レベルアップ！ Lv {0}「{1}」': 'Level up! Lv {0} “{1}”',
    '{0} 認定テスト': '{0} exam', '{0}力テスト': '{0} transfer exam', '復習': 'Review', '{0} まで合格': 'Passed up to {0}', '{0} がちょうどいい段階': '{0} is your level',
    '{0} ＝「{1}」力はもうあります。': 'You already have {0}: {1}.',
    '合格！ この段階の単位をすべて認定': 'Passed! All credits for this term granted.', '合格（80% 以上）': 'Passed (80%+)', '80% で合格。もう一回！': 'The pass mark is 80%. Try again!',
    '＋宝箱 {0}': '+ chest {0}', '正解': 'Correct', '最長連鎖': 'Best chain', '全部ともった！ ボーナス +20 XP': 'All lit! Bonus +20 XP',
    '復習に入れたもの': 'Added to review', '合格': 'Passed', 'あと少し': 'Not yet', '合格は 80%': '80% to pass', '15週の流れ': 'The 15 weeks', '弱いところを復習（{0}問）': 'Practice weak spots ({0})', '成績を信頼できるものにするため、どの科目も期末を重くしています。': 'To keep grades trustworthy, every course weights the final exam more.', '第1〜14週：毎週1講とクイズ。第15週：期末試験。中間試験はありません。': 'Weeks 1–14: one lecture and a quiz each week. Week 15: final exam. No midterm.', 'いま開いている講：{0} / {1}（学期の中で足していきます）': 'Lectures open now: {0} / {1} (more are added during the term).', 'この授業の新しい語があと {0} つ。次の授業で紹介します。': '{0} new words left in this class. The next class introduces them.', '次の授業へ': 'Next class', 'ホームへ': 'Home', 'もう一回': 'Again', 'つづけて復習': 'Keep reviewing', 'この学期へ': 'Go to my year',
    // ラッシュ
    '正しいつづり？': 'Right spelling?', '60秒ラッシュ': '60-second rush', '合っていれば ○': '○ if it matches', 'まちがえると −3秒': 'miss = −3 s',
    '○ 合ってる': '○ Match', '× ちがう': '× No', ' 点': ' pts', '自己ベスト更新！': 'New best!', 'ベスト {0} 点': 'Best {0} pts', 'ミス': 'Misses',
    // 成績表
    '専門': 'Major', '準備中：': 'Coming soon: ', '・': ', ', 'もどる': 'Back', '{0} 成績表': '{0} transcript',
    '取得単位 <b>{0}</b> / 卒業 {1}': 'Credits <b>{0}</b> / {1} to graduate',
    '開講 {0} 単位（1学期 18 × 8）のうち {1} で卒業。いま取れる科目は {2} 単位分、のこりは準備中です。': '{0} credits offered (18 per term × 8); you graduate with {1}. Subjects worth {2} credits are open now; the rest are coming soon.',
    '{0}/{1} 単位': '{0}/{1} cr', '{0} 単位': '{0} cr', '🎓 修了すると：': '🎓 When you finish: ', 'できること：': 'Can do: ', '準備中': 'soon',
    '島を 80% 以上で合格すると、その科目の島がそろった時に単位がとれます。成績は島ごとの最高点の平均（S 95%〜、A 90%〜、B 80%〜）。': 'Pass an island with 80% or more. When every island in a subject is passed, you earn its credits. Grades are the average of your best scores (S 95%+, A 90%+, B 80%+).',
    // ホーム
    '島 {0}': 'Island {0}', '星 {0}': '{0} stars', '海図へもどる': 'Back to the chart', '非公式': 'unofficial', '成績表': 'Transcript',
    '今日 {0}問': '{0} due today', '今日の分はなし': 'Nothing due today', '今日のクエスト': 'Today’s quests', '宝箱 受けとり済み': 'Chest opened', '宝箱 +30': 'chest +30',
    'このコースは非公式です。自分たちで作った「規則的な英語のつづり」の実験で、実際の英語のつづりではありません。': 'This course is unofficial: our own experiment in regular English spelling. It is not real English spelling.',
    '{0}の決まり（同じ音はいつも同じつづり）': 'Rules of {0} (one sound, one spelling)',
    '🎯 目標': '🎯 Goal', '上の道': 'Advanced', 'ここが実用のゴール。英語で働けるなら、困ることはまずありません。': 'This is the practical goal. If you can work in English, you will rarely get stuck.',
    'B2 の先、もっと学びたい人のための上の道です。': 'Beyond B2, for those who want to go further.',
    '15問・80% で合格すると、この学期の科目の単位をまとめて認定（飛び級）': '15 questions. Pass with 80% to get all credits for this term at once.',
    'この端末には{0}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。': 'This device has no {0} voice, so listening questions are off. Add one in your device’s text-to-speech settings to turn them on.',
    '中国語': 'Chinese', '英語': 'English',
    '1ラウンド10問・約3分。最後の1問は XP 2倍。正解した語も、1日・2日・4日…と間をあけて復習に戻ってきます。': '10 questions, about 3 minutes. The last one is worth double XP. Words you get right come back for review after 1, 2, 4… days.',
    '復習 {0}問': 'Review {0}', 'つづき：': 'Continue: ',
    // 入学・学年
    '編入試験（約4分）': 'Transfer exam (about 4 min)', 'A1〜B2 を判定。B1 まで合格なら2年生、B2 まで合格なら3年生から始められます': 'Checks A1 to B2. Pass up to B1 to start in Year 2; pass up to B2 to start in Year 3.',
    'まず編入試験で、どの学年から始めるかを決めましょう。': 'First, take the transfer exam to find which year to start in.',
    '1年生から始める': 'Start in Year 1', '{0}年生': 'Year {0}', 'おすすめ': 'Recommended',
    'あなたは{0}年生。{0}年生の科目がおすすめですが、どの学年の科目も受けられます。': 'You are in Year {0}. Year {0} subjects are recommended, but you can take any subject.',
    '{0}年生から始めます。それより前の学年の単位は認定しました。': 'You start in Year {0}. Credits for the earlier years have been granted.',
    'A1 にまだ届いていません。1年生から始めます。': 'Not at A1 yet. You start in Year 1.', '{0}年生に進級！': 'Promoted to Year {0}!',
    '編入試験を受け直す': 'Retake the transfer exam', '新しいことば': 'New words', 'まず覚える': 'Learn first', '問題へ': 'Start the questions', 'よくある間違い': 'Common mistake', '声に出して言う': 'Say it out loud', 'ゆっくり': 'Slower', '1回目：聞くだけ（字は見ないで）': 'Round 1: just listen (no text)', '2回目：読みながら聞く（線の語はタップ）': 'Round 2: listen and read (tap underlined words)', '3回目：まねして言う（シャドーイング）': 'Round 3: repeat after them (shadowing)', '会話を見る': 'Show the conversation', '🎤 話す': '🎤 Speak', '今は話せない': 'Can’t speak now', '聞き取り中…': 'Listening…', '聞こえた：': 'I heard: ', '聞き取れませんでした。もう一度どうぞ': 'I didn’t catch that. Try again.', '語彙と文で見た目安です。': 'This is a rough guide based on words and sentences.'
  },
  zh: {
    // 毎日の学習（2026-12-23）
    'つづきから': '继续学习', '追加・変更': '添加或更改', '記録': '记录', '学習の記録': '学习记录', 'ライブラリ': '资料库', '検索': '搜索', '知識図鑑': '知识图鉴', 'つながり': '关联', 'ノート': '笔记', '研究・実践': '研究与实践', '読書モードと文字の大きさ': '阅读模式和字号',
    '言語学習': '语言学习', '日本語で表示': '用日语显示', '効果音オン': '音效开', '効果音オフ': '音效关',
    '見習い': '见习生', '灯りの旅人': '灯火旅人', 'ことば拾い': '拾词人', '港の通訳': '港口翻译', '灯台守': '灯塔守护人', '海図の読み手': '读海图的人', 'ことばの船長': '语言船长', '灯りの賢者': '灯火贤者',
    'XP を 60 ためる': '攒 60 XP', '5問つづけて正解': '连续答对 5 题', '60秒ラッシュを1回': '玩一次 60 秒快答',
    '絵に合う語は？': '哪个词和图一样？', '聞いて絵をえらぶ': '听一听，选图', '聞いてえらぶ': '听一听，选一选', 'ピンインに合う字は？': '哪个字是这个拼音？',
    'この字の読みは？': '这个字怎么读？', '{0}をえらぶ': '选{0}', '聞いてならべる': '听一听，排一排', 'ならべかえ': '排一排', '穴うめ': '填空',
    '正しいピンインは？': '哪个拼音对？', 'ピンインと声調': '拼音和声调', '単語と表現': '词语', 'スペル矯正': '拼写',
    'やめる': '退出', 'やめる？': '退出？', '読み上げ': '朗读', 'もう一度聞く': '再听一次', 'こたえる': '确定', '{0} / {1} 問目': '第 {0} / {1} 题',
    '連鎖 ×{0}': '连击 ×{0}', '{0} 連続': '连对 {0}', '灯台の問い': '灯塔题', 'XP 2倍': 'XP ×2', '大事さ': '重要度', 'ヒント': '提示', 'ここに並ぶ': '答案在这里', '例：': '例：',
    '灯りが連なる！': '连成一串！', '正解！': '答对了！', 'いいね！': '很好！', 'ともった！': '亮了！', 'おしい。正しくは': '差一点。正确答案是', 'はやい！': '真快！', 'つぎへ': '下一题', 'けっかを見る': '看结果',
    'なぜ効く？': '为什么有效？',
    '思い出す練習': '回想练习', '答えを見る前に自分で思い出すと、読み返すより記憶に残ります（テスト効果：Roediger & Karpicke 2006）。': '看答案前先自己想，比重读记得更牢（测试效应：Roediger & Karpicke 2006）。',
    '間をあけて復習': '间隔复习', '同じ日にくり返すより、1日・2日・4日…と間をあけたほうが長く残ります（Cepeda ほか 2006）。復習の日はこのページが決めます。': '隔 1、2、4…天复习，比同一天重复记得更久（Cepeda 等 2006）。复习日由本页决定。',
    'まぜて練習': '混合练习', 'ちがう島の語や問題の形をまぜると、区別する力がつきます（交互練習：Rohrer & Taylor 2007）。': '把不同岛的词和题型混在一起，更会分辨（交错练习：Rohrer & Taylor 2007）。',
    'すぐ答え合わせ': '马上对答案', 'まちがえたらすぐ正しい形を見ると、まちがいが固まりません（フィードバック：Hattie & Timperley 2007）。': '答错后马上看正确答案，错误就不会记住（反馈：Hattie & Timperley 2007）。',
    'よく使う語から': '先学常用词', 'よく出る語から覚えると、少ない語で多くの文が読めます（Nation 2001）。★が多い語ほど先に出ます。': '先学常用词，用少量的词就能读懂很多句子（Nation 2001）。★多的词先出。',
    '声に出す': '说出来', '聞いたら 🔊 のあとにまねして言うと、話す力にもつながります（アウトプット仮説：Swain 1985）。': '听了 🔊 以后跟着说，也能练口语（输出假设：Swain 1985）。',
    'レベルアップ！ Lv {0}「{1}」': '升级！Lv {0}「{1}」', '復習': '复习', '合格（80% 以上）': '合格（80% 以上）', '80% で合格。もう一回！': '80% 合格。再来一次！',
    '＋宝箱 {0}': '＋宝箱 {0}', '正解': '答对', '最長連鎖': '最长连击', '全部ともった！ ボーナス +20 XP': '全部点亮！奖励 +20 XP', '復習に入れたもの': '加入复习的词',
    'ホームへ': '回首页', '合格': '合格', 'あと少し': '还差一点', '合格は 80%': '80% 及格', 'この授業の新しい語があと {0} つ。次の授業で紹介します。': '这一课还有 {0} 个新词，下一课会介绍。', '次の授業へ': '下一课', 'もう一回': '再来一次', 'つづけて復習': '继续复习',
    '正しいつづり？': '拼写对吗？', '60秒ラッシュ': '60 秒快答', '合っていれば ○': '对就选 ○', 'まちがえると −3秒': '答错 −3 秒', '○ 合ってる': '○ 对', '× ちがう': '× 不对',
    ' 点': ' 分', '自己ベスト更新！': '新纪录！', 'ベスト {0} 点': '最好 {0} 分', 'ミス': '失误',
    '島 {0}': '岛 {0}', '星 {0}': '{0} 颗星', '海図へもどる': '回海图', '今日 {0}問': '今天 {0} 题', '今日の分はなし': '今天没有', '今日のクエスト': '今天的任务',
    '宝箱 受けとり済み': '宝箱已领取', '宝箱 +30': '宝箱 +30',
    'この端末には{0}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。': '这台设备没有{0}语音，所以暂时没有听力题。在设备的文字转语音设置里添加语音就会出现。',
    '中国語': '中文', '英語': '英语',
    '1ラウンド10問・約3分。最後の1問は XP 2倍。正解した語も、1日・2日・4日…と間をあけて復習に戻ってきます。': '一轮 10 题，约 3 分钟。最后一题 XP 翻倍。答对的词也会隔 1、2、4…天回来复习。',
    '復習 {0}問': '复习 {0} 题', 'つづき：': '继续：', '新しいことば': '新词', 'まず覚える': '先学一学', '問題へ': '开始做题', 'よくある間違い': '常见错误', '声に出して言う': '说出来', 'ゆっくり': '慢一点', '1回目：聞くだけ（字は見ないで）': '第1遍：只听（不看字）', '2回目：読みながら聞く（線の語はタップ）': '第2遍：边听边读（点有线的词）', '3回目：まねして言う（シャドーイング）': '第3遍：跟着说（影子跟读）', '会話を見る': '看对话', '🎤 話す': '🎤 说', '今は話せない': '现在不方便说', '聞き取り中…': '正在听…', '聞こえた：': '听到：', '聞き取れませんでした。もう一度どうぞ': '没听清，请再说一次。'
  }
};
// 大学（英語学科）：編入試験・科目選択・成績表・学位（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '今日の復習': 'Today’s review', '{0} / {1} 問 正解。また明日。': '{0} / {1} right. See you tomorrow.', '正しくは': 'The answer is', '本文：': 'The text says: ',
  '今週できるようになったこと：': 'This week you learned to:', '今週できた講：': 'Done this week:', 'ほか {0}': '+{0} more', '{0}：好きで、よくできる分野です。': '{0}: you enjoy it and do well.', 'おすすめ：': 'Try: ',
  '学科紹介・教育課程': 'Department and curriculum', 'この講の答え': 'The answer, in one line', 'もっと読む：': 'Read more: ', '物語と説明': 'Story and explanation', 'まず考えよう': 'Think first', 'ためしてみよう': 'Try it', '今につなぐ': 'Connect to today', '前の講を思い出す': 'Recall earlier lectures', '正しい答え：': 'Answer: ', '読む前に、前の講の問いを思い出してみよう。思い出すほど、長く覚えていられます。': 'Before you read, try to recall a question from an earlier lecture. The more you recall, the longer you remember.', '点にならない': 'not graded', '思い出せた！': 'You remembered!', 'おしい。正しい答えは ✓ の選択肢です。': 'Close. The answer is the one marked ✓.', '{0}問中 {1}問 思い出せました。では、本文を読もう ↓': 'You recalled {1} of {0}. Now read the lecture ↓', '今の場面': 'Today', '昔と同じところ': 'Same idea as then', '科目のレポート': 'Course paper', '任意・点にならない': 'optional, not graded', '{0}〜{1}字': '{0}–{1} characters', '{0}–{1} words': '{0}–{1} words', '確かめる点': 'Checklist', '見本とくらべる': 'Compare with samples', '3つの見本を読み、自分の文にいちばん近いものを選ぶ。': 'Read the three samples and pick the one closest to yours.', 'もう少し書いてみよう（50字から）': 'Write a little more (50 characters or more)', 'まとめ': 'Summary',
  'これまでの記録': 'Earlier record', '2年 延長学期': 'Sophomore · extra term', '4年 延長学期': 'Senior · extra term',
  '入学前': 'Not enrolled yet', '卒業': 'Graduated', '準学士 · 編入学テスト待ち': 'Associate degree · transfer exam next',
  '{0} 修了！': '{0} complete!', '{0} を取得！': 'You earned the {0}!', 'F（次の学期に取り直せます）：': 'F (you can retake it next term): ',
  '3年（学士の課程）へは、編入学テストに合格すると進めます。': 'Pass the transfer exam to move on to junior year (the bachelor\'s program).',
  '補強': 'Practice', '編入試験': 'Transfer exam', 'いまの英語の力を見て、何年生から始めるかを決めます。': 'We check your English now and decide which year you start in.',
  '約5分': 'About 5 minutes', 'A1 から B2 まで、1段階5問': 'A1 to B2, 5 questions per level', '語彙・文・読む・聞く': 'Vocabulary, sentences, reading, listening',
  '音が出せるところで': 'Find a place where you can play sound', 'B1 まで合格 → 2年生': 'Pass up to B1 → sophomore', 'B2 以上 → 3年生から': 'B2 or higher → junior',
  'テストを始める': 'Start the test', 'テストなしで1年生から始める': 'Skip the test and start as a freshman',
  '科目選択': 'Course registration',
  '1学期 18 単位（6科目）まで。おすすめの6科目を、必須科目から先に選んであります。ほかの科目も自由に受けられますが、単位外になります（記録は残ります）。': 'Up to 18 credits (6 courses) per term. Six recommended courses are already checked, required ones first. You can take any other course too, but it counts as non-credit (the record stays).',
  'この科目で始める': 'Register for these courses', 'いま申請できる科目がありません（受かったか、準備中です）。次の学期へ進めます。': 'There are no courses to register for right now (passed or coming soon). You can move on to the next term.',
  '次の学期へ': 'Go to the next term', '選んだ単位 <b>{0}</b> / {1}': 'Selected credits <b>{0}</b> / {1}', '編入学テスト': 'Transfer exam',
  '1年生から始めます。': 'You start as a freshman.', '分野ごと': 'By skill', '次は科目選択です。結果から、おすすめの6科目を選んであります。': 'Next is course registration. Six courses are recommended from your results.',
  '合格！ 3年生（学士の課程）へ進みます': 'Passed! You move on to junior year (bachelor\'s program)', '今回は不合格。準学士はそのままです': 'Not passed this time. You keep your associate degree',
  '次は3年の科目選択です。': 'Next is junior-year course registration.', '弱い分野の語を {0} 語、復習に入れました（補強）。{1} からまた受けられます。': 'We added {0} words from your weak skills to review (practice). You can retake it from {1}.',
  '科目選択へ': 'Go to course registration', '補強の復習': 'Practice weak skills', '{0} 取得': 'earned {0}',
  '専攻必須': 'Major required', '専攻選択': 'Major elective', '教養': 'General education', 'どの分野でも': 'Any area', '合計': 'Total',
  '申請中': 'In progress', '番号': 'No.', '科目': 'Course', '分野': 'Area', '単位': 'Credits', '成績': 'Grade', '現来書院': 'Genrai Academy', 'いま': 'Now',
  '認定（入学時・認定テスト）': 'Credit by placement or exam', 'いまの学期': 'This term', '単位外（申請していない科目）': 'Non-credit (not registered)',
  '受かった記録は残りますが、単位と GPA には入りません。': 'Your passes are recorded, but they do not count toward credits or GPA.',
  '成績は島ごとの最高点の平均：A 93%〜、A- 90%〜、B+ 87%〜、B 83%〜、B- 80%〜（合格）。学期を終えた時にまだ合格していない科目は F。GPA は A=4.0 … B-=2.7、F=0。T は認定。': 'Grade = average of your best score on each island: A 93%+, A- 90%+, B+ 87%+, B 83%+, B- 80%+ (pass). A registered course not passed when the term ends is an F. GPA: A=4.0 … B-=2.7, F=0. T = credit by placement or exam.',
  '認定': 'Credit (T)', '単位外': 'Non-credit', '{0} まで {1} / {2} 単位': '{0}: {1} / {2} credits',
  'この学期の科目を選ぶ（18単位・6科目まで）。おすすめの6科目が選んであります': 'Choose this term\'s courses (up to 18 credits, 6 courses). Six recommended courses are already checked',
  '準学士まで、あと少し。足りない分野の科目を申請しましょう。': 'Almost at your associate degree. Register for courses in the areas you still need.',
  '🎓 準学士を取得しました。': '🎓 You earned your associate degree. ', '前回の結果': 'Last result', '編入学テスト（約6分）': 'Transfer exam (about 6 min)',
  'B1〜B2 から18問。全体 80% と、語彙・文・読む・聞くがそれぞれ 60% 以上で合格': '18 questions from B1–B2. Pass with 80% overall and at least 60% in each of vocabulary, sentences, reading and listening',
  '次に受けられるのは {0} から。それまでは「復習」に入った弱いところを練習しましょう。': 'You can retake it from {0}. Until then, practice your weak spots in Review.',
  '落ちても準学士はそのまま。科目は単位外で受けられます。': 'If you fail, you keep the associate degree, and you can still take courses as non-credit.',
  '今学期の科目': 'This term\'s courses', '申請した科目がすべて合格すると、学期は自動で終わります。': 'The term ends by itself when you pass all your registered courses.',
  '学期を終える': 'End the term', 'すべての科目': 'All courses', 'どの学年の科目も受けられます。申請していない科目は単位外（記録は残ります）': 'You can take courses from any year. Courses you did not register for are non-credit (the record stays)',
  '15問・80% で合格すると、この学期の科目を「認定」としてまとめて単位に（申請の 18 単位とは別）': '15 questions. Score 80% to get credit for all of this term\'s courses at once (separate from the 18-credit limit)',
  '本当に終える？ まだの科目は F': 'End it? Unpassed courses become F',
  '次の学期の科目選択へ': 'Register for next term', '編入学テストへ': 'Go to the transfer exam',
  '語彙': 'Vocabulary', '文': 'Sentences', '読む': 'Reading', '聞く': 'Listening'
});
// 英語の画面はやさしく短く（2026-12-02 ひびき「英語が多くて複雑。シンプルに」）
Object.assign(window.LANG_UI.en, {
  'いまの英語の力を見て、何年生から始めるかを決めます。': 'Find your level. Start in the right year.',
  '約5分': '5 minutes', 'A1 から B2 まで、1段階5問': 'A1 → B2', '語彙・文・読む・聞く': 'Words · Sentences · Reading · Listening',
  '音が出せるところで': 'Turn your sound on', 'B1 まで合格 → 2年生': 'Up to B1 → Year 2', 'B2 以上 → 3年生から': 'B2 → Year 3',
  'テストを始める': 'Start', 'テストなしで1年生から始める': 'Skip. Start in Year 1',
  '1学期 18 単位（6科目）まで。おすすめの6科目を、必須科目から先に選んであります。ほかの科目も自由に受けられますが、単位外になります（記録は残ります）。': 'Pick up to 6 courses. We picked 6 for you. Other courses are free to take, but they give no credit.',
  'この科目で始める': 'Register', '選んだ単位 <b>{0}</b> / {1}': '<b>{0}</b> / {1} credits',
  'いま申請できる科目がありません（受かったか、準備中です）。次の学期へ進めます。': 'No courses to pick right now.',
  '次は科目選択です。結果から、おすすめの6科目を選んであります。': 'Next: pick your courses.',
  '{0}年生から始めます。それより前の学年の単位は認定しました。': 'You start in Year {0}.', 'A1 にまだ届いていません。1年生から始めます。': 'You start in Year 1.',
  '専攻必須': 'Required', '専攻選択': 'Elective', '教養': 'Gen Ed', 'どの分野でも': 'Any',
  '{0} / {1} 単位': '{0} / {1} credits', '科目選択': 'Pick courses', '科目選択へ': 'Pick courses', '次の学期の科目選択へ': 'Pick next term’s courses',
  'この学期の科目を選ぶ（18単位・6科目まで）。おすすめの6科目が選んであります': 'Up to 6 courses. We picked 6 for you.',
  '今学期の科目': 'My courses', 'すべての科目': 'All courses', '学期を終える': 'End term', '本当に終える？ まだの科目は F': 'Sure? Unfinished = F',
  '準学士まで、あと少し。足りない分野の科目を申請しましょう。': 'Almost there. Pick the courses you still need.',
  '🎓 準学士を取得しました。': '🎓 Associate degree! ', '3年（学士の課程）へは、編入学テストに合格すると進めます。': 'Pass the transfer exam to go to Year 3.',
  '編入学テスト（約6分）': 'Transfer exam (6 min)', 'B1〜B2 から18問。全体 80% と、語彙・文・読む・聞くがそれぞれ 60% 以上で合格': '18 questions. Pass: 80% total, 60% in each skill.',
  '次に受けられるのは {0} から。それまでは「復習」に入った弱いところを練習しましょう。': 'Next try: {0}. Practice in Review first.',
  '落ちても準学士はそのまま。科目は単位外で受けられます。': 'You keep your degree if you fail.',
  '弱い分野の語を {0} 語、復習に入れました（補強）。{1} からまた受けられます。': '{0} words added to Review. Next try: {1}.',
  '今回は不合格。準学士はそのままです': 'Not this time. You keep your degree.', '合格！ 3年生（学士の課程）へ進みます': 'Passed! On to Year 3.',
  '次は3年の科目選択です。': 'Next: pick your Year 3 courses.', '準学士 · 編入学テスト待ち': 'Next: transfer exam',
  'この端末には{0}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。': 'No {0} voice on this device, so listening is off.',
  '15問・80% で合格すると、この学期の科目を「認定」としてまとめて単位に（申請の 18 単位とは別）': '15 questions. 80% = credit for the whole term.',
  'F（次の学期に取り直せます）：': 'F (take it again next term): ',
  'おしい！ もう一度。': 'Close! Try again.', '2回目で正解！ 半分のポイント。復習でまた出します': 'Right on try 2! Half a point. It will come back in Review.', '2回目で正解！ また出します': 'Right on try 2! You will see it again.',
  '今日 {0} 分': 'Today {0} min', '合計 {0} 時間': 'Total {0} h',
  'コア科目': 'Core courses', '教養の分野': 'Gen Ed areas', 'ここでは、学ぶ言語だけを使います。': 'Here, I use English only.',
  'あなたへのおすすめ': 'For you', 'ほかの科目': 'More courses', 'すべて': 'All', 'ありません': 'None', '単位外 {0}': '{0} non-credit',
  '18単位をこえた科目は「単位外」で受けられます（記録は残ります）。': 'Over 18 credits? You can still take it as non-credit.', '科目選択を見直す': 'Change courses',
  '学校について': 'About the school', 'ビジョン': 'Vision', 'ミッション': 'Mission'
});
// My Campus・入学許可書・週の予定・適応型の編入試験・学び方（2026-12-02 企画書どおり。短い英語で）
Object.assign(window.LANG_UI.en, {
  '4年で、ゼロから B2 へ。': 'Zero to B2 in four years.', '年': 'years', '単位 / 学期': 'credits a term', 'レベル': 'level',
  'まず編入試験（約5分）。あなたのレベルから始めます。': 'First, a 5-minute test. You start at your level.', '編入試験を受ける': 'Take the transfer exam',
  'わたしの週': 'My week', '学ぶ曜日': 'Study days', 'いつ？（きっかけ）': 'When?', '時刻': 'Time', '1回': 'Each time', '{0} 分': '{0} min',
  '学期：{0} → {1}（15週）': 'Term: {0} → {1} (15 weeks)', 'この予定で1学期 約{0}分。選んだ科目は 約{1}分。': 'Your plan: about {0} min this term. Your courses: about {1} min.',
  '科目を減らすか、日をふやしましょう。': 'Pick fewer courses or add a day.', '曜日を選ばなくても申請できます。あとでメニューから決められます。': 'You can set your days later in the menu.',
  '{0} 問目': 'Q {0}', 'は、つづりがちがいます。': 'is not the right spelling.', 'は、この文に合いません。': 'does not fit here.', 'あなたの答え：': 'You chose: ',
  '{0} 問で判定（重みつきの推定）': 'Based on {0} questions.', '次は入学許可書と科目選択です。': 'Next: your admission letter.',
  'わたしの学び方': 'How I learn best', 'もう少し学ぶと、あなたに合う学び方がここに出ます。': 'Study a little more. Your learning profile will show here.',
  'いちばん正解が多い時間：{0}': 'Your best time: {0}', '「{0}」は少し多めに出しています。': 'You get a bit more “{0}” practice.',
  '7日以上たっても覚えていた語：{0}%': 'Words you remembered after 7+ days: {0}%', '学んだ日の平均：{0} 分': 'Average study day: {0} min',
  'この学期の科目を選ぶ': 'Choose this term’s courses', '3年へ進むテスト': 'The test for Year 3', '1日1回でOK': 'One round a day is OK', '忘れかけた語から': 'Words you may forget',
  '復習を1回': 'One review', '今日': 'today', '{0}問': '{0}', 'なし': 'none', '授業の日': 'Class days', '{0} / {1} 日': '{0} / {1} days',
  'ストーリー': 'Story', 'あと {0} 回': '{0} classes to go', '科目と週の予定': 'Courses & my week', 'アカウント': 'Account', 'ログイン': 'Log in',
  '今日は音なし': 'No sound today', 'ゆっくり読む': 'Slow voice', '学生証をもらう': 'Get my student ID', 'メニュー': 'Menu', '学生': 'Student',
  '第{0}週 / 15': 'Week {0} / 15', '今学期 {0} / {1} 単位': 'This term {0} / {1} credits', '次の授業': 'Next class', '今日はこれ': 'Today', '次にやること': 'Next step',
  '今週（軽いモード）': 'This week (easy mode)', '今週': 'This week', '週の予定を決める': 'Plan my week', '今日は授業の日。': 'Today is a class day.',
  'ミナの1年が、ここから始まる。': 'Mina’s year starts here.', '次の話「{0}」まで、あと {1} 回': 'Next: “{0}” in {1} classes',
  'おかえりなさい 👋': 'Welcome back 👋', '今週は復習だけで大丈夫。1日1回でOK。': 'This week, just review. One round a day is enough.',
  '今学期が重いなら': 'Too much this term?', '科目を減らす': 'Take fewer courses', '予定より少しゆっくり。それで大丈夫。': 'A little slow this term. That is OK.',
  '受け直す？ 結果で学年が決め直しになります': 'Retake? Your year may change.',
  '入学許可書': 'Letter of Admission', 'おめでとう！ {0}年生として入学を許可します。': 'Congratulations! You are admitted to Year {0}.',
  'あなたの名前': 'Your name', 'わたしの約束（小さく、具体的に）': 'My promise (small and clear)', '例：平日、夜ごはんのあとに10分': 'e.g. 10 minutes after dinner on weekdays',
  'いちばんの障害は？ そのときどうする？': 'What may stop you? What will you do then?',
  '例：つかれた日 → 復習を1回だけ': 'e.g. Tired → just one review', '名前と約束はこの端末にだけ残ります。': 'Your name and promise stay on this device.',
  '署名して入学する': 'Sign and enter', '入学': 'Entered', '記録を守る（ログイン）': 'Keep your progress safe',
  'ログインは読み込み中か、使えません。記録はこの端末に残ります。': 'Login is not ready. Your progress stays on this device.', 'ログイン中': 'Logged in',
  '記録を読み込み中…': 'Loading…', 'クラウドに保存できませんでした（この端末には残っています）': 'Could not save online (saved on this device).',
  '記録はクラウドにも保存中。別の端末でも続きから': 'Saved online. Go on from any device.',
  'サーバーに保存できていません。自動でもう一度送ります（この端末には残っています）': 'Not saved online yet. It will try again by itself (it is still on this device).',
  'サーバーに保存ずみ（{0}）。別の端末でも続きから': 'Saved online ({0}). Go on from any device.', '記録はこの端末だけ': 'Progress is only on this device', 'ログアウト': 'Log out',
  '<b>ログイン</b>すると、記録をクラウドにも保存して、別の端末でも続きから遊べます。しなくても遊べます。': '<b>Log in</b> to save your progress online and go on from any device. It is free and you can skip it.',
  'Google でログイン': 'Log in with Google', 'メールでログイン・登録': 'Log in with email', 'メールアドレス': 'Email', 'パスワード（6文字以上）': 'Password (6+ letters)',
  '新しく登録': 'Sign up', 'パスワードを忘れた': 'Forgot password', 'クラウドに置くのは学習の記録だけです。名前やメールアドレスは保存しません。': 'We save only your study record online. Not your name or email.',
  'パスワードを決め直すメールを送りました。': 'We sent you an email to reset your password.',
  'メールアドレスの形を確かめてください。': 'Please check your email.', 'パスワードを入れてください。': 'Please enter a password.', 'パスワードは6文字以上にしてください。': 'Use 6 or more letters.',
  'このメールはもう登録されています。「ログイン」を押してください。': 'This email is already signed up. Press “Log in”.', 'メールかパスワードがちがいます。': 'Wrong email or password.',
  'しばらく待ってからもう一度どうぞ。': 'Please wait and try again.', 'このページはまだログインに登録されていません。': 'Login is not set up for this page yet.',
  'ログインできませんでした。もう一度お試しください。': 'Could not log in. Please try again.',
  '朝起きたら': 'After I wake up', '電車に乗ったら': 'On the train', '昼休みに': 'At lunch', '夜ごはんのあと': 'After dinner', '寝る前に': 'Before bed',
  '朝': 'Morning', '昼': 'Afternoon', '夜': 'Evening', '深夜': 'Late night',
  '絵 → 語': 'Picture → word', '聞いて絵': 'Listen → picture', '聞きとり': 'Listening', '説明 → 語': 'Meaning → word', '語 → 説明': 'Word → meaning',
  'ならべかえ': 'Word order', '穴うめ': 'Fill the gap', 'つづり': 'Spelling', 'つづりを組み立てる': 'Build the spelling', 'まちがい探し': 'Find the mistake',
  '読む': 'Reading', '話す': 'Speaking', '語の部品': 'Word parts', '分けて当てる': 'Split and guess'
});
// 週の予定（いつでも / 時間を決める）・時間割・カレンダー・マイページ（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '時間': 'Time', 'いつでも': 'Anytime', '時間を決める': 'Set a time', '決まった時間のほうが続く人に。カレンダーに入れられます。': 'For people who like a fixed time. You can add it to your calendar.',
  'その日のうちなら、いつでも。': 'Any time that day.', 'きっかけ（任意）': 'Cue (optional)', 'いつでもどうぞ。': 'Any time.', 'カレンダーに入れる': 'Add to calendar',
  'マイページ': 'My page', 'ホーム': 'Home', 'コース': 'Courses', 'ほかの言語': 'Departments', 'ホーム画面に追加': 'Add to Home Screen', '別の端末へ移す': 'Move to another device',
  'ログインしなくても、記録をファイルに書き出して、別の端末で読み込めます。ファイルはあなたの手元にだけあります。': 'Without logging in, you can save your record as a file and load it on another device. The file stays with you.',
  '記録を書き出す': 'Save my record', '記録を読み込む': 'Load a record', '現来の記録のファイルではないようです。': 'This does not look like a Genrai record file.',
  '{0} に書き出した記録です。': 'This record was saved on {0}.', 'この端末の記録を、このファイルで置きかえる': 'Replace the record on this device with this file',
  '本当に置きかえますか？ もう一度押すと、この端末の今の記録は消えます。': 'Are you sure? Tap again and the record on this device will be replaced.', '読み込めませんでした。': 'Could not load the file.', '名前（この端末だけ）': 'Name (this device only)', '学びたい言語': 'Languages I want to learn', '第1': '1st', '第2': '2nd', '第3': '3rd',
  'もっとくわしく（任意）': 'More about me (optional)', 'いつまでに': 'Goal date',
  '入れなくても学習は何も変わりません。ログインしている時だけ記録といっしょに保存し、名前なしの数として、新しい学科や教材を決めるのに使います。': 'You can skip this. It changes nothing in your lessons. If you log in, we save it with your record and use only anonymous totals to plan new courses.',
  'くわしい情報を消す': 'Delete these details',
  'クラウドに置くのは学習の記録と、マイページで選んだ項目だけです。名前やメールアドレスは保存しません。': 'We save only your study record and your My page choices online. Not your name or email.'
});
// 文法の授業（2026-12-02）
Object.assign(window.LANG_UI.en, {
  'ルール': 'Rule', 'まず例を見る': 'Look at the examples first', '正しい文は？': 'Which sentence is right?',
  '文法の穴うめ': 'Fill the gap', 'まちがいを直す': 'Fix the mistake', 'まちがっている語をタップ': 'Tap the wrong word',
  '正しい文': 'Right sentence'
});
// 学ぶ量：1単位＝15時間（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '週 約{0}時間': 'about {0} h a week', '多めです。続けられる量にしましょう。': 'That is a lot. Pick an amount you can keep up.',
  '1単位＝自習もふくめて15時間（週1時間）。ふつうは 9〜12単位、やる気のある人は 18 まで。': '1 credit = 15 hours with self-study (1 hour a week). Most people take 9–12 credits. Up to 18 if you are very motivated.',
  'この予定で、アプリで週 約{0}分。のこりは読む・聞くなどの自習で。': 'Your plan: about {0} min a week in the app. Use the rest for reading and listening on your own.'
});
// 授業の最後の「使ってみる」（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '使ってみる': 'Use it', '聞いてから、{0}のせりふをまねして言う': 'Listen, then say {0}’s lines', '{0}のせりふを声に出して読む': 'Read {0}’s lines out loud',
  'あなた': 'You', 'おわり': 'Done'
});
Object.assign(window.LANG_UI.en, { 'いまのテーマ': 'Theme now' });
// AI と話す（2026-12-02）
Object.assign(window.LANG_UI.en, {
  'AI と話してみる': 'Talk with AI', 'AI と話すには、Google Gemini の API キーが要ります。キーはこの端末だけに保存します。': 'To talk with AI, you need a Google Gemini API key. It is saved only on this device.',
  '保存': 'Save', 'あなたは {0}。{1} と自由に話してみよう（{2}回まで）': 'You are {0}. Talk with {1} in your own words (up to {2} turns).',
  'こう言うと自然：': 'More natural: ', 'うまくつながりませんでした。': 'Could not connect.', 'おつかれさま！ 会話はここまで。': 'Great job! That is the end of the talk.',
  '英語で書く': 'Write in English', '送る': 'Send', 'あなたの文は返事を作るために Google Gemini に送られます。': 'Your messages are sent to Google Gemini to make replies.'
});
// アメリカの制度（2026-12-02）
Object.assign(window.LANG_UI.en, {
  'B2 チェック（任意）': 'B2 check (optional)', '12単位より少ないと、卒業が2年より先になります。': 'With fewer than 12 credits, it takes more than two years.',
  '1単位＝自習もふくめて15時間（週1時間）。2年で準学士なら1学期15単位。12がフルタイムの最低、18まで。': '1 credit = 15 hours with self-study (1 hour a week). For the associate degree in two years, take 15 credits a term. 12 is the full-time minimum. 18 is the most.'
});
Object.assign(window.LANG_UI.en, { '準学士がそろったので、3年（学士の課程）へ進みます。': 'You have your associate degree, so you go on to Year 3 (the bachelor’s program).' });
Object.assign(window.LANG_UI.en, { 'B2 に届いています！ 英語で働ける力です': 'You are at B2! You can work in English.', 'B2 まで、もう少し。弱い分野を復習に入れました': 'Almost B2. We added your weak areas to your reviews.' });
Object.assign(window.LANG_UI.en, { '聞き分ける': 'Which one do you hear?', '聞き分け': 'Hear the difference', '音とつづり': 'Sound and spelling' });
// 期末試験（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '期末試験': 'Final exam', '期末試験：{0}': 'Final exam: {0}', 'この科目で学んだことから出題。80 点で合格すると単位': 'Questions on what this course teaches. Score 80 to get the credits.',
  '島をすべて合格すると受けられます': 'Pass all islands first.', '合格！ {0} 点。この科目の単位がとれました': 'Passed with {0}! You earned the credits for this course.',
  '{0} 点。80 点で合格。弱い目標を復習して、もう一度': '{0} points. You need 80. Review the weak goals and try again.'
});
// 成績のきまり（2026-12-02）
Object.assign(window.LANG_UI.en, {
  '期末 {0} 点 · 科目の成績 {1}（クイズ {2}% ＋ 期末 {3}%）': 'Final {0} · Course grade {1} (quizzes {2}% + final {3}%)',
  '合格！ この科目の単位がとれました。': 'Passed! You earned the credits for this course.', '再試験なので成績は B- まで。': 'It was a retake, so the top grade is B-.',
  '80 で合格。✗ の目標を復習してから、学期中にもう1回だけ受けられます（最高 B-）。': 'You need 80. Review the ✗ goals, then you can take it one more time this term (top grade B-).',
  '今学期は F。後の学期にこの科目を取り直せます（2回まで）。': 'F for this term. You can take this course again in a later term (up to 2 times).',
  '弱い目標を復習': 'Review weak goals', '成績 {0}': 'grade {0}', '合格': 'Passed',
  'この科目で学んだことから出題。クイズ {0}% ＋ 期末 {1}% で 80 なら単位': 'Questions on what this course teaches. Quizzes {0}% + final {1}%. 80 = credits.',
  '再試験はあと1回（最高 B-）': 'One retake left (top grade B-)', '今学期の期末は終わり。後の学期に取り直せます': 'No more tries this term. Take the course again later.',
  '特別な事情がある時は「I（未完了）」に': 'Special situation? Ask for an Incomplete (I)', '次の学期の終わりまでに': 'finish by the end of next term',
  '未完了（I）の科目': 'Incomplete (I) courses', '優等の判定': 'Honors GPA',
  '期末試験がある科目は、クイズ 50% ＋ 期末 50%。R は取り直し（GPA は新しい成績）、I は未完了。優等は初回の成績で判定。': 'Courses with a final: quizzes + final, weighted as in each course syllabus. R = repeated (GPA uses the new grade). I = incomplete. Honors use first-try grades.'
});
Object.assign(window.LANG_UI.en, { '聞く・読む': 'Input', '話す・書く': 'Output', '語と文法': 'Form', 'すらすら': 'Fluency' });
// 編入試験の受け直し・試験で単位（Credit by Exam）（2026-12-03）
Object.assign(window.LANG_UI.en, {
  '試験で単位': 'Credit by exam', '{0} 点': '{0} points',
  '合格！ {0} の単位を認定しました（T。GPA には入りません）。': 'Passed! You get credit for {0} (T, not in your GPA).',
  '80 にとどきませんでした。この科目は授業で学びます（試験で単位は1回だけ）。': 'Not 80 this time. Take this course in class (credit by exam is one try).',
  'もう知っている？ 試験で単位をとる（1回だけ）': 'Already know it? Get credit by exam (one try)',
  'はじめる？ 1回だけ。80 で単位、とどかなければ授業で': 'Start? One try. 80 or more gets credit.',
  '編入試験を受け直す（1回だけ）': 'Retake the transfer exam (once)',
  '編入試験の受け直しは明日から（1回だけ）': 'Retake the transfer exam from tomorrow (once)',
  '受け直す？ 1回だけ。上がれば上の学年へ、下がっても今のまま': 'Retake? Once only. Higher moves you up. Lower keeps your year.',
  '上の学年へ移りました。{0}年生から始めます。': 'You moved up. You start in Year {0}.',
  '学年はそのまま（{0}年生）。受け直しは高いほうの結果を使います。': 'Your year stays the same (Year {0}). We use your higher result.'
});
// 入学許可書 → 科目選択 → 学ぶ約束（2026-12-03）
Object.assign(window.LANG_UI.en, {
  '入学許可書を見る': 'See your admission letter', '入学課': 'Office of Admissions', 'おめでとうございます。': 'Congratulations!',
  'あなたを{0}の{1}年生として、入学を許可します。': 'You are admitted to the {0} as a Year {1} student.',
  '学年': 'Year', '{0} 単位ぶん': '{0} credits', '認定した単位': 'Credits granted', '入学日': 'Date of entry', '卒業予定日': 'Expected graduation', '空欄': 'blank',
  '学期は自分のペースで進むので、卒業予定日は空けておきます。': 'You move through terms at your own pace, so this is left blank.',
  '現来書院 入学課': 'Office of Admissions, Genrai Academy',
  '次は、科目選択と、学ぶ約束の署名です。': 'Next: register for courses, then sign your study pledge.',
  '入学して、科目選択へ': 'Accept and register', '学ぶ約束': 'Study pledge',
  '{0}年生として、ここでしっかり学ぶことを約束します。': 'As a Year {0} student, I promise to do my best here.', '署名する': 'Sign', 'My Campus へ': 'Go to My Campus'
});
Object.assign(window.LANG_UI.en, { '上の約束を、そのまま書き写してください': 'Copy the pledge above, word for word', 'ぴったり': 'Perfect match', 'その調子': 'Keep going', 'ちがうところがあります': 'Something is different' });
Object.assign(window.LANG_UI.en, { 'こんにちは、{0}': 'Hi, {0}', 'こんにちは': 'Hi' });
// 学業上の誠実さ（2026-12-03）
Object.assign(window.LANG_UI.en, {
  '閉じたテスト': 'Closed test', '自分の力で': 'On my own',
  'ひとりで解きます。人・AI・翻訳・辞書・メモは使いません。': 'I work alone. No people, no AI, no translator, no dictionary, no notes.',
  'テスト中はこのページから離れません。1回目は注意、2回目でテストが終わり、違反になります。': 'I stay on this page. Leaving once gets a warning. Leaving twice ends the test, and it counts as a violation.',
  'コピーと貼りつけは使えません。途中でやめると、答えていない問いはまちがいになります。': 'Copy and paste are off. If I stop early, questions I did not answer are wrong.',
  '上の文を、そのまま書き写してください': 'Copy the sentence above, word for word', '学業上の誠実さの規定': 'Academic Integrity Policy', 'テストを始める': 'Start the test',
  'テストのページを離れました': 'You left the test page', '記録しました。もう一度離れると、テストは終わり、違反になります。': 'This is recorded. If you leave again, the test ends and it counts as a violation.', 'テストにもどる': 'Back to the test',
  '学業上の誠実さの違反': 'Academic integrity violation', 'テスト中にページを2回離れたため、テストは終わりました。この回は 0 点です。': 'You left the test page twice, so the test ended. This attempt scores 0.',
  '受け直しはこれで使いました。': 'Your one retest is used.', '編入試験は明日からまた受けられます。': 'You can take the transfer exam again from tomorrow.',
  '1回目の違反：成績表に警告が残ります。': 'First violation: a warning goes on your transcript.',
  '2回目の違反：この科目は XF になり、{0} まで謹慎です（授業とテストは受けられません。復習はできます）。': 'Second violation: this course gets XF, and you are suspended until {0} (no classes or tests; review is open).',
  '3回目の違反：退学です。': 'Third violation: you are dismissed.', '退学': 'Dismissed', '編入試験は明日から': 'Transfer exam: from tomorrow', '謹慎中': 'Suspended',
  '{0} に、学業上の誠実さの違反が3回になり、退学になりました。': 'On {0}, you reached three academic integrity violations and were dismissed.',
  'もう一度、新しく入学できます。前の記録は成績表に残ります。': 'You can now apply again as a new student. Your earlier record stays on the transcript.',
  '{0} から、新しく入学し直せます。': 'You can apply again as a new student from {0}.',
  'テスト中にページを2回離れたため、編入試験は明日からまた受けられます。': 'You left the test page twice, so you can take the transfer exam again from tomorrow.',
  '{0} まで、授業とテストは受けられません。復習はできます。': 'No classes or tests until {0}. Review is open.', 'もう一度入学する': 'Apply again', '復習': 'Review',
  '学業上の誠実さ': 'Academic integrity', '警告': 'Warning', 'XF・謹慎 {0} 日': 'XF · suspended {0} days'
});
Object.assign(window.LANG_UI.en, { 'この学期は、この {0} 科目（{1} 単位）をおすすめします。': 'For this term, we suggest these {0} courses ({1} credits).', '科目を変える': 'Change courses' });
// 回復相談（2026-12-03）
Object.assign(window.LANG_UI.en, {
  '回復相談': 'Recovery session', '回復相談を受ける': 'Start a recovery session', '回復相談 済': 'recovery completed',
  'これは罰ではなく、あなたのための時間です。約10分。答えはこの端末にだけ残り、だれにも送られません。': 'This is not a punishment. It is time for you. About 10 minutes. Your answers stay on this device and are not sent to anyone.',
  '何があったかをふり返る': 'Look back at what happened', '次の学び方を決める': 'Choose how to study next', '短い誠実さ講座（4問）': 'A short integrity lesson (4 questions)', '約束を書き写す': 'Copy a promise',
  '謹慎・退学のあとは、戻る前にこの相談を終えてください。': 'After a suspension or dismissal, please finish this session before you come back.',
  '警告のあとは任意です。終えて180日新しい違反がなければ、その警告は処分の段階に数えません。': 'After a warning, it is optional. If you finish it and have no new violation for 180 days, that warning no longer counts toward the next step.',
  '何があったか': 'What happened?', 'あてはまるものを選んでください（いくつでも）。正直に選んでも、処分は重くなりません。': 'Pick what fits (as many as you like). An honest answer never makes the result heavier.',
  '電話や用事で、離れるしかなかった': 'I had to step away (a call, the door…)', '点数が心配で、あせっていた': 'I was worried about my score', '答えをたしかめたくなった': 'I wanted to check an answer', '決まりをよく知らなかった': 'I did not know the rules well', '疲れていた・急いでいた': 'I was tired or in a hurry', 'ほかの理由': 'Something else',
  '次は、どうすれば？': 'What would help next time?', 'ありがとう。まちがいは学びの一部です。大事なのは、次にどうするかです。助けになりそうなものを選んでください。': 'Thank you. Mistakes are part of learning. What matters is what you do next. Pick what would help.',
  '休んだ元気な時にテストを受ける': 'Take tests when I am rested', 'テストの前に弱い目標を復習する': 'Review my weak goals before a test', 'テストの前にスマホを消音にする': 'Silence my phone before a test', '一度にまとめずに、毎日少しずつ学ぶ': 'Study a little every day, not all at once', 'まちがっていると思う問いは、調べずにテストのあとで伝える': 'If a question looks wrong, tell Genrai after the test instead of looking it up', '始める前に少し休む': 'Take a short break before I start',
  '誠実さ講座': 'Integrity lesson', 'もう一度選んでください。': 'Try again.', '約束': 'Promise', 'おかえりなさい': 'Welcome back',
  '回復相談を終えました。成績表に記録されます。': 'You finished the recovery session. It is noted on your transcript.',
  '{0} から、授業とテストにもどれます。それまでは復習ができます。': 'You can return to classes and tests on {0}. Until then, review is open.', '授業とテストに、またもどれます。': 'Classes and tests are open to you again.',
  'わたしの次の一歩': 'My next steps', 'あとで': 'Later', '始める': 'Start', '次へ': 'Next',
  '責めるためではなく、次に進むための時間があります。回復相談（約10分）を受けてください。': 'This is not about blame. There is time for you to move forward: please take a recovery session (about 10 minutes).',
  '謹慎の期間は終わりました。回復相談を終えると、授業とテストにもどれます。': 'Your suspension time is over. Finish the recovery session to return to classes and tests.',
  '回復相談が受けられます。約10分、あなたのための時間です。': 'A recovery session is open for you. About 10 minutes, just for you.'
});
Object.assign(window.LANG_UI.en, { 'レベル {0}': 'Level {0}', 'いまのレベル': 'Your level' });
Object.assign(window.LANG_UI.en, { '出典：': 'Source: ', '現来書院のオリジナル（AI を使って作成）。人物と出来事は架空です。': 'Original text written for Genrai Academy (AI-assisted). The people and events are fictional.', '現来書院のオリジナル（AI を使って作成）。': 'Original text written for Genrai Academy (AI-assisted).' });
Object.assign(window.LANG_UI.en, { '副専攻': 'Minor', '自由選択': 'Free electives' });
Object.assign(window.LANG_UI.en, { '総単位に数える': 'Counts toward total credits', '現来に同じ科目がない（総単位にだけ数える）': 'No matching Genrai course (counts toward total credits only)' });
Object.assign(window.LANG_UI.en, {
  '成績は島ごとの最初の1回の点の平均：A 93%〜、A- 90%〜、B+ 87%〜、B 83%〜、B- 80%〜（合格）。学期を終えた時にまだ合格していない科目は F。GPA は A=4.0 … B-=2.7、F=0。T は認定。': 'Quiz grade = average of your first try on each island (you can practice again, but the first try counts): A 93%+, A- 90%+, B+ 87%+, B 83%+, B- 80%+ (pass). A registered course not passed when the term ends is an F. GPA: A=4.0 … B-=2.7, F=0. T = credit by placement or exam.',
  '技能ごとの英語レベル': 'English level by skill', '語彙': 'Vocabulary', '読む': 'Reading', '聞く': 'Listening', '文法と書く': 'Grammar and writing',
  'その技能の科目で単位をとった、いちばん上のレベル（CEFR）。': 'The highest level (CEFR) where you earned credit in a course for that skill.',
  '利用規約': 'Terms of Use', 'プライバシーポリシー': 'Privacy Policy', 'あなたのデータ': 'Your data',
  '記録はこの端末にあります。ログインしている時は、クラウドにも写しがあります。': 'Your record is on this device. When you are signed in, there is also a copy in the cloud.',
  '記録を消す': 'Delete my record', 'ログインのアカウントを消す': 'Delete my sign-in account',
  'クラウドの写しも消すには、先にログインしてください。': 'To delete the cloud copy too, sign in first.',
  '本当に消しますか？ もう一度押すと、すべての科目・単位・成績が消えます。元にはもどせません。': 'Are you sure? Tap again to delete all your courses, credits and grades. This cannot be undone.',
  '本当に消しますか？ もう一度押すと、クラウドの記録とログインのアカウントが消えます。とわなにかの他のページのログインも消えます。': 'Are you sure? Tap again to delete the cloud record and your sign-in account. Your sign-in for the other towananika pages is deleted too.',
  'アカウントを消しました。この端末の記録は残っています。': 'Your account is deleted. The record on this device is still here.',
  '安全のため、いったんログアウトして、もう一度ログインしてから押してください。': 'For safety, log out, log in again, and then tap once more.',
  '消せませんでした。通信を確かめて、もう一度お試しください。': 'Could not delete. Check your connection and try again.',
  '問題がおかしい？ 知らせる': 'Something wrong with a question? Report it',
  '人もAIもまちがえます。おかしいと思う問題を選んで、理由を押してください。確かめて、正しければ問題を直します。': 'People and AI both make mistakes. Pick the question you think is wrong, then tap the reason. We check every report and fix the question if you are right.',
  '答えがまちがっている': 'The answer is wrong', '正しい答えが2つある': 'More than one answer is right', '問いがわかりにくい': 'The question is unclear', 'つづり・文のまちがい': 'Spelling or grammar mistake', '音・読み上げのまちがい': 'Audio or pronunciation problem',
  'くわしく（任意・英語で）': 'Details (optional, in English)', '報告を送る（GitHub が開きます）': 'Send the report (opens GitHub)',
  '報告は公開されます。名前や個人の情報は書かないでください。': 'Reports are public. Do not write your name or personal information.', '報告ずみ': 'Reported',
  '出席 {0}%': 'Attendance {0}%', 'なぜ毎日少しずつ？': 'Why a little every day?',
  '同じ時間なら、まとめて1回より、間をあけて何回かに分けたほうが長く覚えています（Cepeda ほか 2006）。習慣は毎日のくり返しでできますが、1日休んでもこわれません（Lally ほか 2010）。だから連続記録ではなく、週ごとの出席にしています。': 'For the same total time, study spread over several days is remembered longer than one long session (Cepeda et al., 2006). Habits grow from daily repetition, but missing one day does not break them (Lally et al., 2010). So Genrai counts weekly attendance, not a streak.',
  '出席：週の予定の日数まで、学んだ日を数えます（どの曜日でも）。学期に2週は、やむを得ない欠席として数えません。出席は成績表に出ますが、GPA には入りません。': 'Attendance: each week, the days you study count, up to the number of days in your week plan (any day of the week). Two weeks each term are excused. Attendance is shown on your transcript but is not part of your GPA.',
  '出席 {0}%（{1}週・やむを得ない欠席 {2}週を除く）': 'Attendance {0}% ({1} weeks, {2} excused)',
  'シラバス': 'Syllabus', '英語のレベル': 'English level', '目標 {0}': 'target {0}',
  'この科目でできるようになること': 'What you will be able to do', '評価の方法': 'How you are graded',
  '毎週の課のクイズ': 'Island quizzes', '各課の最初の1回の点': 'your first try on each island', '期末試験': 'Final exam',
  '目標ごとに出題。学期中に再試験1回（最高 B-）': 'questions on each goal; one retake this term (top grade B-)',
  '80 以上で単位（B-）。A 93・A- 90・B+ 87・B 83': '80 or more earns the credits (B-). A 93 · A- 90 · B+ 87 · B 83',
  'この科目は「できるか」を確かめる科目なので、期末を重くしています。': 'This course checks what you can do, so the final counts more.',
  'この科目は経験を積む科目なので、毎週の課を重くしています。': 'This course is about experience, so the weekly islands count more.',
  '毎週の課と期末を同じ重さで見ます。': 'Weekly islands and the final count the same.',
  '期末試験はありません。課のクイズだけで評価します。': 'No final exam. Your grade comes from the island quizzes.',
  '出席': 'Attendance', '週ごとの出席を成績表に記録します（成績には入りません）。': 'Weekly attendance is recorded on your transcript (it is not part of your grade).',
  'AI と手助け': 'AI and help', '課とクイズは自分の力で。期末試験は閉じたテストです。「Use it」の AI ロールプレイは自由に使えます。': 'Do islands and quizzes on your own. The final is a closed test. "Use it" AI role-play is open to use.',
  '教材と出典': 'Materials and sources', '授業は英語で行います。読み上げはその言語の声です。': 'Taught in English. Read-aloud uses a native voice for the language.',
  '合格の基準': 'To pass',
  '登録して終えた学期': 'Terms completed',
  '編入試験の結果と分析': 'Transfer exam report', '{0} 問': '{0} questions', '受け直しをふくめて {0} 回': '{0} tries, with the retest',
  'レベルごと': 'By level', 'まだ': 'Not yet', '出題なし': 'Not tested', '強み': 'Strengths', 'のばしたいところ': 'To work on',
  '読む・語彙は強く、聞くが弱めです。入試の英語で学んだ人によくある形です。音と会話の補講が、ちょうどこのために作ってあります。': 'Your reading and vocabulary are strong, and your listening is weaker. This is common for learners who studied English for entrance exams. The sound and conversation Bridge courses are made for exactly this.',
  'おすすめの補講': 'Recommended Bridge courses', '科目選択で選ぶ': 'Choose them in registration',
  '編入試験は、答えに合わせてむずかしさが変わります（正しければ上、まちがえれば下）。最後に、答えの重みつきでレベルを推定します。結果は受け直し（1回）の高いほうを使います。': 'The transfer exam adapts to your answers: it gets harder when you are right and easier when you are wrong. At the end, your level is estimated from weighted answers. If you retake it (once), the higher result counts.',
  'テストの途中でページを閉じたため、編入試験は明日からまた受けられます。': 'The page was closed during the test, so you can take the transfer exam again from tomorrow.',
  '前のテストは、終わる前にページが閉じられたので、1回受けたと数えました（答えていない問いはまちがい）。': 'Your last test was closed before it ended, so it counts as one try (unanswered questions count as wrong).'
  , '科目案内': 'Course Catalog'
});

/* 日本語の画面（2026-12-04 ひびき「UIやコンテンツはその言語で表示されるが、言語系学科でのみ、その言語ですべてが表示される」）：
   マイページの Language で 日本語 を選ぶと、言語の学科ではない学科（いまは教養）で画面も日本語。キーは日本語の元の文なので、英語で書いたキーだけここで訳す */
window.LANG_UI.ja = {
  'A few lessons are waiting. Late is OK. One at a time.': '授業がいくつか待っています。遅れても大丈夫。ひとつずつ。',
  'A few words want to see you again.': 'もう一度会いたい語があります。',
  'A new term! Pick your courses with me.': '新しい学期！ いっしょに科目を選ぼう。',
  'Almost there. Mistakes are how we learn. Once more?': 'あと少し。まちがいから学べます。もう1回？',
  'Catch-up week': '追いつく週',
  'Catch-up week. No new lessons are due. Finish what is left, or rest.': '追いつく週。新しい授業の締め切りはありません。残りを終えるか、休みましょう。',
  'Close': '閉じる', 'Done': '完了',
  'Final exam time. You have practiced for this.': '期末試験です。そのために練習してきました。',
  'Finals week': '期末試験の週',
  'Good review. Those words will stay longer now.': 'いい復習でした。これで長く覚えていられます。',
  "It's a class day. Just one short class?": '今日は授業の日。短い授業をひとつだけ？',
  'Language': '言語', 'Lessons': '授業',
  "Let's learn one thing today.": '今日はひとつ学ぼう。',
  'Liberal Arts': '教養', 'Liberal Arts courses': '教養の科目',
  'Make it official': '正式にする',
  'Nice work today. See you tomorrow!': '今日はよくがんばりました。また明日！',
  'Perfect! Every lamp is on.': 'パーフェクト！ ランプが全部ついた。',
  'Now we know where you start. Let us grow from here.': 'いまの力が分かりました。ここから伸ばしていこう。',
  'Play again': 'もう一度', 'Ready when you are.': 'いつでもどうぞ。',
  'Sign now': '署名する', 'Sign your study pledge and get your student ID. 1 minute.': '学びの誓いに署名して、学生証をもらおう。1分です。',
  'Small steps, every day.': '毎日、小さな一歩。',
  'Start': 'はじめる', 'Start my first class': '最初の授業をはじめる', 'Suggested': 'おすすめ',
  'Take it again': 'もう一度受ける', 'Take the test': 'テストを受ける',
  'Tap start. Your first class begins right away.': '「はじめる」を押すと、すぐに最初の授業です。',
  'Taught in clear English. They count as general education credits.': 'わかりやすい英語の授業。一般教養の単位になります。',
  'Today, {0}: one class.': '今日の{0}：授業をひとつ。',
  'Genrai Academy is not an accredited university yet. Its degrees, credits and GPA are its own honest records of learning.': '現来書院は、まだ公的な認定を受けていません。学位・単位・GPA は、学びの正直な記録です。',
  'Genrai is free, with no ads. If it helps your work or life,': '現来は無料で、広告もありません。仕事や暮らしの役に立ったら、',
  'you can support it': '応援できます',
  'Used for Liberal Arts classes. Language classes stay in the language you study.': '教養の授業と画面に使います。言語の学科は、学ぶ言語ですべて表示します。',
  'Welcome to Genrai! I will study with you.': '現来へようこそ！ いっしょに勉強します。',
  'When will you study today?': '今日はいつ勉強する？',
  'Morning': '朝', 'Lunch': '昼', 'Evening': '夕方', 'Night': '夜',
  'You can study in more than one department. Each keeps its own courses and credits.': '複数の学科で学べます。科目と単位は学科ごとです。',
  'You did it. Nice work!': 'できました。おつかれさま！',
  'You finished a whole level. I am so proud!': 'レベルをひとつ終えました。とてもうれしい！',
  'about {0} min': '約{0}分', 'change': '変える', 'on pace': '予定どおり', 'not measured': '測っていません',
  'Word origin': '語源', 'Your goal': 'あなたの目標',
  '{0} minutes of study. Time for a {1}-minute break?': '{0}分勉強しました。{1}分休けいしませんか？', 'A short break helps you focus again. Stand up, drink water, look far away.': '短い休けいで、また集中できます。立って、水を飲んで、遠くを見ましょう。', 'Take a break': '休けいする', 'Keep going': 'つづける', 'Break': '休けい', 'Back to study': '勉強にもどる', 'Break over': '休けいおわり', 'Breaks': '休けい', 'Off': 'オフ', '{0} min study · {1} min break': '{0}分勉強 · {1}分休けい', 'After this much study, Genrai suggests a short break at the end of a class.': 'この時間勉強すると、授業の終わりに短い休けいをすすめます。',
  '{0} minutes of study. Now a {1}-minute break.': '{0}分勉強しました。ここで{1}分の休けいです。', 'Classes open again at {0}.': '{0} に授業がまた開きます。', 'Start the break': '休けいを始める',
  'Classes open again when the timer ends.': 'タイマーが終わると、授業がまた開きます。', 'You can turn breaks off in My Page.': '休けいはマイページでオフにできます。', 'Home': 'ホーム',
  'Your brain keeps working while you rest. This is part of learning.': '休んでいる間も、脳は覚えたことを整理しています。これも勉強のうちです。', 'Stand up and stretch. Look at something far away.': '立って、のびをしましょう。遠くを見て。',
  'Drink some water. You did good work.': '水を一杯どうぞ。よくがんばりました。', 'Close your eyes for a minute. Breathe slowly.': '1分だけ目を閉じて、ゆっくり息をしましょう。', 'Walk a little. Moving helps memory.': '少し歩きましょう。体を動かすと覚えやすくなります。',
  'Your rhythm': 'あなたのリズム', 'Your answers stay steady even after {0} minutes.': '{0}分たっても、答えの正しさと速さは落ちていません。', 'After about {0} minutes, your accuracy falls by {1} points.': '{0}分ごろから、正答率が {1} 点下がります。',
  'After about {0} minutes, you answer more slowly.': '{0}分ごろから、答えるのがおそくなります。', 'Suggestion: {0} min study · {1} min break. (from {2} classes)': 'おすすめ：{0}分勉強 · {1}分休けい（{2}回の授業から）', 'You use this rhythm.': 'このリズムを使っています。', 'Use {0} + {1}': '{0} + {1} を使う',
  'To suggest your rhythm, Genrai needs some longer study sessions (20 minutes or more).': 'リズムを出すには、20分以上続けて勉強した記録がもう少し要ります。',
  'Genrai learns your rhythm as you study: when your answers slow down or start to slip. Suggestion after {0} classes ({1} so far).': '勉強しながら、答えがおそくなったり、まちがいが増えたりする時間を見つけます。{0}回の授業のあとに提案します（いま {1} 回）。',
  'When it is on, a break starts after this much study, and classes stay closed until the break ends.': 'オンにすると、この時間勉強したら休けいが始まり、終わるまで授業は開きません。', 'The rhythm record stays on this device only.': 'リズムの記録はこの端末の中だけに置きます。',
  'Human Studies, Psychology, Economics, Linguistics, Science, History': '人間学・心理学・経済学・言語学・科学・歴史', 'Mind, memory, emotion and relationships': '心・記憶・感情・人間関係', 'Big questions, logic and ethics': '大きな問い・論理・倫理', 'How AI works, how to use it, and its ethics': 'AI のしくみ・使い方・倫理', 'English from zero to B2': 'ゼロから B2 までの英語',
  'You can study in more than one department. Each keeps its own courses and credits.': 'いくつの学科でも学べます。科目と単位は学科ごとに別です。',
  'Classes are in clear English or in Japanese. Choose in My Page.': '授業は、わかりやすい英語か日本語で受けられます。マイページで選べます。',
  '{0} weeks left': 'あと {0} 週', '{0} left · by Sunday': 'あと {0} · 日曜まで', '{0} to catch up · late is OK': 'あと {0} · 遅れても大丈夫'
};
Object.assign(window.LANG_UI.en, {
  '合格したレベルから始めます。まずここでの学び方に慣れて、「自分はできる」という自信をつけてから、少しずつ上へ進みましょう。': 'You start at a level you have already passed. First get used to how we study here and build the feeling “I can do this.” Then move up step by step.',
  '学問の地図': 'Courses by field', '種類ごとに 入門 → 基礎 → 中級。上から順に進めば、最初から学べます': 'Each field goes Intro → Basic → Intermediate. Go from the top and you start from the beginning.',
  '入門': 'Intro', '基礎': 'Basic', '中級': 'Intermediate', 'その先': 'Further', 'ここから': 'Start here'
});
Object.assign(window.LANG_UI.en, { '{0} でできること': 'At {0}, you can…' });
Object.assign(window.LANG_UI.en, {
  'OK！ 次の学期も {0} です。2回目は、きっと楽に感じます。': 'OK! Next term is {0} again. The second time will feel easier.',
  'やっぱり次のレベルへ進む': 'Move up to the next level after all',
  'むずかしかった？ 同じレベルをもう1学期やってもいいです。単位と記録はそのまま。': 'Was it hard? You can stay at this level for one more term. Your credits and records stay as they are.',
  '{0} をもう1学期やる': 'Do {0} one more term'
});
window.LANG_UI.ja = window.LANG_UI.ja || {};
Object.assign(window.LANG_UI.ja, {
  'Random study': 'ランダム勉強', 'A very short story from any topic · about 1 min': 'いろいろな話題から、とても短い話 · 約1分', 'Listen': '聞く', 'Interesting!': '面白い！',
  '{0} quick questions': '{0}問だけ', 'Another one': 'もう1つ', 'Stories read: {0}.': 'これまで {0} 話。', 'Your top interest so far: {0}': 'いちばんの興味（今のところ）：{0}',
  'Your interests (Random study)': 'あなたの興味（ランダム勉強から）', 'Stories read: {0}. About 30 show the overall shape. Not part of your grades.': 'これまで {0} 話。30 話くらいで全体の形が見えます。成績には入りません。',
  'Grow it': '伸ばす', 'You like it and do well': '好きで、よくできる', 'Nurture it': '育てる', 'You like it. Skill is still growing': '好き。力はこれから', 'Hidden talent': '隠れた才能', 'You do well, even if it is not your favorite': 'いちばん好きではなくても、よくできる',
  'Try sometimes': 'ときどき試す', 'Still few signals here': 'まだ手がかりが少ない', 'Not sure yet:': 'まだわからない：'
});
Object.assign(window.LANG_UI.en, { 'まず読む。': 'Read first.' });
Object.assign(window.LANG_UI.en, { '授業をはじめる': 'Start class', '復習をはじめる': 'Start review', 'はじめる': 'Start' });
Object.assign(window.LANG_UI.zh, { '授業をはじめる': '开始上课', '復習をはじめる': '开始复习', 'はじめる': '开始' });
Object.assign(window.LANG_UI.en, { '正解の分だけ伸びるバー': 'Progress: grows with each correct answer' });
// 入学の署名（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '入学の署名': 'Matriculation signing', '2回目からの授業と期末試験は、入学の署名をしてから受けられます。約2分です。': 'From your second class on, classes and final exams open after you sign the matriculation register. About 2 minutes.',
  '{0}年生として、学生名簿に署名します。署名の前に、次の3つをしてください。': 'You are signing the student register as a Year {0} student. Before you sign, do these three things.',
  '学校の理念を読む': 'Read our mission', '誠実さの約束': 'Honor code',
  '課題とテストは、自分の力で取り組みます。人やAIに代わりに解いてもらいません。': 'I do my own assignments and tests. No person or AI does them for me.',
  'まちがいも、正直な記録として受け入れます。': 'I accept my mistakes as an honest record.',
  '約束を破ったときは、規定どおり謹慎や退学になることがあります。': 'Breaking this code can lead to suspension or expulsion, as the rules say.',
  '理念と誠実さの約束を読みました': 'I have read the mission and the honor code', '約束を書き写す': 'Copy the pledge',
  '名前を書いて署名する': 'Write your name and sign', '署名欄：指やマウスで名前を書きます': 'Signature box: write your name with a finger or mouse',
  '指やマウスで、署名欄に名前を書きます': 'Sign in the box with a finger or mouse', '書き直す': 'Clear and redo',
  '日付': 'Date', '学籍番号': 'Student ID', '名前と署名はこの端末にだけ残ります。': 'Your name and signature stay only on this device.',
  '署名して入学する': 'Sign and enroll', 'あとで署名する': 'Sign later', '理念を読む': 'read the mission', '名前': 'name', '署名': 'signature',
  'あと：{0}': 'Still to do: {0}', '署名できます': 'Ready to sign', '署名しました。ようこそ、現来書院へ。': 'Signed. Welcome to Genrai Academy.',
  '署名済み': 'Signed', '入学の署名の記録': 'Matriculation record', '署名した日': 'Signed on', '学科': 'Department',
  'この記録はこの端末にだけ残ります。': 'This record stays only on this device.', '授業へ進む': 'Go to class',
  '誠実さの宣誓': 'Honor statement', '理念を読み、約束を書き写して署名すると、2回目からの授業に進めます。約2分。': 'Read the mission, copy the pledge and sign to unlock your next classes. About 2 minutes.',
  '署名へ進む': 'Go to signing', '学生証と署名の記録': 'Student ID and signing record', '入学の署名をする': 'Sign the register'
});
Object.assign(window.LANG_UI.en, { '設定': 'Settings', 'ほかの学科・言語を見る': 'Other departments and languages' });
Object.assign(window.LANG_UI.en, {   // 出願（2026-12-05）
  '審査へ進む': 'Go to review', '出願して入学する（約5分）': 'Apply for admission (about 5 min)',
  'あなたが出願書に書いたこと': 'What you wrote in your application', '{0} / {1} 問': '{0} / {1}',
  '次は、入学の署名です。そのあと科目選択へ進みます。': 'Next: sign the register. Then you pick your courses.',
  '合格を受けて、入学の署名へ': 'Accept and sign the register'
});
Object.assign(window.LANG_UI.en, {   // 期末の準備（2026-12-05）
  'できている': 'Ready', 'もう少し': 'Almost', '復習しよう': 'Review this', '期末の準備': 'Final prep',
  '期末試験の準備はできた？': 'Ready for the final?',
  '学習目標ごとの準備度です。講のクイズの点と、練習テストの結果から出しています。80 が合格の目安。': 'How ready you are for each learning goal, from your class quizzes and practice tests. 80 is the passing line.',
  '最後の練習テスト：{0} · {1} 点（成績には入りません）': 'Last practice test: {0} · {1} points (not graded)',
  '弱い目標を復習（{0}つ）': 'Review weak goals ({0})', '練習テスト（成績に入らない）': 'Practice test (not graded)',
  '講の半分ができたら、練習テストを受けられます。': 'Finish half of the lectures to unlock the practice test.',
  '期末試験を受ける': 'Take the final exam', '期末試験のしくみ': 'How the final works',
  '学習目標ごとに {0} 問、ぜんぶで {1} 問。講のクイズと同じ形です。': '{0} questions per learning goal, {1} in all. Same format as your class quizzes.',
  'クイズ {0}% ＋ 期末 {1}% で 80 なら単位。': 'Quizzes {0}% + final {1}%. 80 earns the credit.',
  'はじめる前に誠実さの宣誓。ヒントなし、自分の力だけで。': 'Honor statement first. No hints; on your own.',
  '80 にとどかなければ、弱い目標を復習して、学期中にもう1回（最高 B-）。': 'Under 80? Review your weak goals and retake once this term (up to B-).',
  '練習テストは何回でも。毎回ちがう問いが出やすくなっています。': 'Practice as often as you like. Each try favors new questions.',
  '根拠：思い出す練習と、間をあけた復習が、いちばん効く学び方です。': 'Why: practice testing and spaced review are the best-supported ways to learn.',
  '練習テストと準備チェック（成績に入らない）': 'Practice test and readiness check (not graded)',
  '練習テスト': 'Practice test', '練習 {0} 点（成績には入りません）': 'Practice: {0} points (not graded)',
  'はじめの力チェック': 'Starting check', 'はじめの力 {0} 点（成績には入りません）': 'Starting point: {0} points (not graded)',
  'いまの力の記録です。期末のあと、ここからどれだけ伸びたかを見せます。知らなかった問いは、これから講で学びます。': 'This records where you start. After the final, you will see how much you grew. What you did not know yet, the lectures will teach.',
  '学ぶ前に、いまの力を {0} 問で記録します（約{1}分・成績に入りません）。期末のあと、どれだけ伸びたかが分かります。': 'Before you study, record where you start with {0} questions (about {1} min, not graded). After the final, you will see how much you grew.',
  '科目のページへ': 'To the course page', '成績を見る': 'See my grades',
  'なぜ': 'Why',
  '原典：': 'Sources: ',
  '目標ごとに一部は、初めて見る場面で使う問いです（練習には出ません）。': 'For each goal, some questions use a new situation you have not seen (they never appear in practice).',
  '問いに答えている': 'Answers the task', 'この講の考えや語を正しく使っている': 'Uses this lecture’s ideas and terms correctly', '自分の例か理由がある': 'Gives your own example or reason',
'少し': 'Partly', 'できた': 'Yes', '残しました（{0}）。点にはなりません。': 'Saved ({0}). Not graded.',
'この講の課題': 'Assignments for this lecture', '約{0}分・点にならない': 'about {0} min · not graded', '講（10分）のあとに。名門の授業と同じように、読んで、解いて、自分の力にします。': 'After the 10-minute lecture. As in a top university course, read, solve, and make it your own.', '教科書': 'Textbook', '原典': 'Primary source', '約{0}分': 'about {0} min', '読むときに：': 'While reading: ', '練習問題': 'Practice problems', '{0}問・約{1}分': '{0} problems · about {1} min', '答えを見る': 'Show answer', '✓ やった（{0}）': '✓ Done ({0})', '課題をやった': 'I did the assignments',
  '自分で確かめる': 'Check it yourself', '見本の答え（一例）': 'Sample answer (one example)', 'この講のまとめとくらべてみよう。': 'Compare it with this lecture’s summary.',
  '書いてみる（任意・点にならない）': 'Write it (optional, not graded)', '自分の言葉で、2〜5文': 'In your own words, 2–5 sentences',
  '書き直して残す': 'Rewrite and save', '残す': 'Save', 'もう少し書いてみよう（10字から）': 'Write a little more (at least 10 characters)',
  'はじめ {0} 点 → 期末 {1} 点': 'Start {0} → final {1}', '伸びしろの {0}% を伸ばしました': 'you grew {0}% of the room you had',
  'はじめの力 {0} 点（{1}）。期末のあと、伸びを見せます。': 'Starting point {0} ({1}). Your growth will show after the final.',
  '期末と同じ形で 80 を超えました。この調子です。': 'Over 80 in the final’s format. Keep it up.',
  '弱い目標を復習すると、期末の準備が進みます。': 'Review your weak goals to get ready for the final.',
  'まだ': 'not yet', '準備チェックへ': 'Readiness check',
  '講の半分を終えました。成績に入らない練習テストで、期末と同じ形を試せます。': 'You are halfway. Try the final’s format in an ungraded practice test.'
});
Object.assign(window.LANG_UI.en, { 'まだ学んでいない': 'Not studied yet' });
Object.assign(window.LANG_UI.en, { '講の80%ができたら受けられます': 'Finish 80% of the lectures first.', '講の半分を終えたら、成績に入らない練習テストと準備チェックで期末にそなえます。': 'From the halfway point, an ungraded practice test and a readiness check help you prepare for the final.' });
Object.assign(window.LANG_UI.en, { '単位は、かけた時間ではなく、学習目標を身につけたかで決まります。講のクイズと期末試験が、目標ごとに確かめます。時間は目安で、人によってちがいます。': 'Credit depends on mastering the learning goals, not on hours spent. Class quizzes and the final check each goal. Times are only a guide and differ from person to person.' });
Object.assign(window.LANG_UI.en, {   // 学び方の工夫（2026-12-05）
  '学び方の工夫': 'Study helpers', '1日の目安（60分）': 'Daily guide (60 min)', '夜は寝ることをすすめる': 'Suggest sleep at night', '20分ごとに目を休める': 'Rest your eyes every 20 min',
  '研究にもとづく小さな一言を、授業の終わりに出します。授業は止めません。押すとオン・オフ。': 'Short research-based tips at the end of a class. They never stop your class. Tap to turn each on or off.',
  'もう遅い時間です。眠っている間に、今日学んだことが記憶に整理されます。続きは明日の朝の復習で。': 'It is late. Sleep helps today’s learning settle into memory. Pick it up with tomorrow morning’s review.',
  '今日はもう {0} 分学びました。続きは明日に分けたほうが、長く残ります。': 'You have studied {0} minutes today. Spreading the rest over tomorrow helps it last longer.',
  '続けて20分学びました。20秒だけ、遠く（6メートルほど先）を見て目を休めましょう。': '20 minutes in a row. Rest your eyes: look at something about 6 meters away for 20 seconds.'
});
Object.assign(window.LANG_UI.ja, { 'Rest without your phone. Quiet rest helps new memories settle.': 'スマホを見ずに休みましょう。静かに休むと、覚えたことが残りやすくなります。' });
// 3つの層（大学・学科・学習）と4つのタブ（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '大学': 'University', '学科': 'Department', '学習': 'Study',
  '覚えたことを、60秒でどれだけ答えられるか': 'How much can you answer in 60 seconds?',
  '学科と教育課程': 'Department and curriculum', '4年の道すじ・知識ツリー・自分に合うか': 'The four years, the knowledge tree, and how well it fits you',
  '今学期': 'This term', '大学のページ（学科の一覧・出願）': 'University page (departments, applying)'
});
Object.assign(window.LANG_UI.en, { '合格通知を開く': 'Open your admission letter' });
// 科目の版（月ごと。2026-12-05）
Object.assign(window.LANG_UI.en, {
  'あなたが受け始めた版：{0}': 'You started with the {0}', '学習目標と合格基準（80%）はどの版でも同じです。月ごとに変わるのは例・話・データ・説明・問題だけです。': 'The learning goals and the pass mark (80%) are the same in every edition. Only examples, stories, data, explanations and questions change from month to month.', '版と改善': 'Editions and updates',
  '科目の内容は、月の区切りで直したり新しくしたりします（変えない月もあります）。誤字の直しはいつでも。': 'Course content is fixed or improved at the turn of each month (some months it does not change). Typos are fixed any time.',
  'あなたが学ぶのは、受講を申請した月の版です。学期の途中で新しい版が出ても、申請した版のまま終えられます。': 'You study the edition of the month you registered for the course. If a new edition comes out during the term, you finish in the edition you registered for.'
});
// 新しい版を先に学ぶ（2026-12-19）
Object.assign(window.LANG_UI.en, {
  '新しい版（{0}）で学んでいます': 'You are studying the new {0}', '前の版（{0}）にもどす': 'Go back to the {0}', '新しい版があります（{0}）': 'A new edition is ready ({0})',
  'いまは {0} で学んでいます。新しい版は、問いと解説・例を良くした版です。できた講と記録はそのまま残り、いつでも前の版にもどせます。': 'You are studying the {0}. The new edition has better questions, explanations and examples. Lectures you finished and your records stay, and you can go back at any time.',
  '新しい版で学ぶ': 'Study the new edition', 'あなたが学ぶ版：{0}（新しい版を選びました）': 'Your edition: {0} (you chose the new edition)',
  '用意ずみの新しい版があれば、科目のページで選んで先に学べます（いつでももどせます）。': 'When a new edition is ready, you can choose it early on the course page (and go back at any time).'
});
// わたしの伸ばしどころ（2026-12-05）
Object.assign(window.LANG_UI.en, {
  'わたしの伸ばしどころ': 'Where you can grow',
  '講を2つ以上すると、身につきやすい目標と、あと少しの目標がここに出ます。': 'After two or more lectures, the goals that come easily to you and the ones that need a little more will show here.',
  '全部できるまで平均 {0} 回': '{0} rounds on average to get everything right',
  '講のクイズの結果から、目標ごとに見ています。': 'Based on your lecture quizzes, goal by goal.',
  'あと少し（もう一度で伸びる）': 'Almost there (one more round helps)', '短い復習': 'Short review', 'まとめで見直す': 'See the summary',
  'よく身についている': 'Going well', '深める問い': 'Go deeper', '次の講へ': 'Next lecture', 'ふつう：{0} つの目標': 'Goals on track: {0}',
  'この伸ばし方について': 'About this way of growing',
  'まず「あと少し」の目標を短く復習して身につけてから、先へ進みます（マスタリー学習。効果が大きいと分かっている方法です）。よく身についた目標は、自分のことばで説明する「深める問い」でさらに伸ばします。': 'First, a short review of the goals that are almost there, so you master them before moving on (mastery learning, a method with strong evidence). For goals that are going well, "Go deeper" asks you to explain in your own words.',
  '「目で見る型」「耳で聞く型」のような学習スタイルで分けることはしません。合わせても成績が上がるという根拠が弱いためです。': 'We do not sort you into learning styles like "visual" or "auditory". There is little evidence that matching them improves results.',
  '点は成績には入りません。あなたの端末の記録だけから出しています。': 'This is not part of your grades. It comes only from the record on your device.',
  '大事な語': 'Key terms', '自分のことばで、1〜2文で説明してみよう（保存しません）': 'Explain it in your own words, in 1–2 sentences (not saved)',
  '答えと見くらべる': 'Compare with the answer', 'とじる': 'Close'
});
// 手順をならべる（2026-12-05）
Object.assign(window.LANG_UI.en, { '手順をならべる': 'Put the steps in order', '手順': 'Steps', '手順のならべかえ': 'Ordering steps' });
// 右上のプロフィールのメニュー（2026-12-05）
Object.assign(window.LANG_UI.en, {
  'アカウントと設定': 'Account and settings', 'ゲスト': 'Guest', 'ログイン中 · 記録はクラウドにも保存': 'Logged in · progress saved to the cloud',
  'ログインしていません': 'Not logged in', 'ログイン・登録': 'Log in or sign up', '学習ページ': 'Study page', 'ランダム勉強': 'Random study',
  '効果音': 'Sound effects', '授業の言語': 'Class language', 'すべての設定': 'All settings', '大学のページ': 'University page'
});
// わたしの目標（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '目標のグラフ：実績 {0} / {1} 講、締切 {2}': 'Goal chart: {0} of {1} lectures done, due {2}', '締切': 'Due', '実績': 'Done', '予定': 'Plan', 'このペースの予想': 'At this pace',
  '目標と締切日を決める': 'Set a goal and a due date', '進み具合をグラフで追って、締切に間に合いそうかがわかります': 'Track your progress on a chart and see if you will finish on time',
  '2週間後': 'In 2 weeks', '1か月後': 'In 1 month', '学期の終わり': 'End of term', 'わたしの目標': 'My goal', '何を': 'What', '今学期の全科目': 'All courses this term',
  'いつまでに': 'By when', '日付': 'Date', 'この目標にする': 'Set this goal', '変える': 'Change', '{0} まで': 'by {0}', 'あと {0} 日': '{0} days left', '講': 'lectures',
  '達成！ {0} 講すべてできました。': 'Done! You finished all {0} lectures.', '締切を過ぎました。あと {0} 講。新しい締切を決めましょう。': 'The due date has passed. {0} lectures left. Set a new date.',
  '1講できると、このペースの予想が出ます。締切までに、週 {0} 講が目安です。': 'Finish one lecture to see a forecast. To finish on time, aim for {0} lectures a week.',
  'このペースなら {0} に終わります（締切の {1} 日前）。': 'At this pace you will finish on {0} ({1} days early).',
  'このペースだと {0} になります（締切の {1} 日あと）。間に合わせるには、週 {2} 講。': 'At this pace you will finish on {0} ({1} days late). To finish on time: {2} lectures a week.',
  'できた講の数で見ています（期末試験は入りません）。予想は、目標を決めた日からの平均のペースです。': 'Counts finished lectures (not finals). The forecast uses your average pace since you set the goal.'
});
Object.assign(window.LANG_UI.en, { 'このペースなら、ちょうど締切の日に終わります。': 'At this pace you will finish right on the due date.' });
// 合格のきまり（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '成績に入りません · まちがえた問いだけを、できるまでもう一度': 'Not graded · only the questions you missed come back until you get them',
  'クイズは練習です。まちがえても大丈夫。まちがえた問いだけをその場でもう一度解いて、全部できたら次の講へ。点数は出しません。講は第1〜14講まで、どれからでも受けられます。成績を信頼できるものにするため、成績は期末試験で決めます。': 'Quizzes are practice. Mistakes are fine. Only the questions you missed come back, right away, and when you get them all you move on. No score is shown. All lectures 1–14 are open, in any order. To keep grades trustworthy, your grade comes from the final exam.',
  '期末 80 以上で単位。クイズの点は成績に入りません。': 'Credit at 80 or more on the final. Quiz scores are not graded.',
  'この科目で学んだことから出題。80 以上で単位': 'Questions from what you learned in this course. Credit at 80 or more',
  '期末 {0} 点 · 科目の成績 {1}': 'Final {0} · Course grade {1}'
});
Object.assign(window.LANG_UI.en, { '期末試験がある科目は、期末試験の点が成績（クイズは練習で、80% でその講に合格。何回でもやり直せます）。R は取り直し（GPA は新しい成績）、I は未完了。優等は初回の成績で判定。': 'In courses with a final exam, the final exam score is the grade (quizzes are practice: 80% passes the lecture, retake any time). R = retaken (GPA uses the new grade), I = incomplete. Honors use first-attempt grades.' });
Object.assign(window.LANG_UI.en, { 'どの科目も、押せば外せます（いつでも）。外しても、それまでの点は消えません。もう一度申請すれば続きから。': 'Tap any course to remove it (any time). Your scores so far stay. Register again to pick up where you left off.' });
Object.assign(window.LANG_UI.en, { '{0}年': 'Year {0}', '{0}年の科目': 'Year {0} courses', 'いまの学年': 'Your year' });
Object.assign(window.LANG_UI.en, { '{0}〜{1}年': 'Years {0}–{1}' });
// ページ名・科目のページ（2026-12-05）
Object.assign(window.LANG_UI.en, { '編入試験の結果': 'Transfer exam report', '適性ラボ': 'Aptitude Lab', '科目のページ': 'Course page', 'テスト': 'Test',
  'いまの科目': 'Now', 'できた講 {0} / {1}': 'Lectures done: {0} / {1}', '次の講：{0}': 'Next: {0}', '第 {0} 講': 'Lecture {0}' });
// 今日の復習のページ（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '忘れかけたものから3問。点数はつきません。': 'Three questions on things you are starting to forget. No score.',
  '今日の復習はありません。また明日。': 'No review for today. See you tomorrow.',
  'もっと復習する（{0}問）': 'Review more ({0} questions)', '今日': 'Today', '第{0}講': 'Lecture {0}', '修了': 'Completed'
});
// 科目選択＝好きなものを探すページ（2026-12-05）
Object.assign(window.LANG_UI.en, {
  '今学期にとる科目': 'Courses this term', '{0} / {1} 単位': '{0} / {1} credits', '外す': 'Remove', '下から気になる科目を選んでください。': 'Pick anything that looks interesting below.',
  'どれも、試すだけで大丈夫。合わなければいつでも外せて、点は消えません。': 'Just try things. If a course is not for you, remove it any time. Your scores stay.',
  '好きなものを探す': 'Find what you like', 'おすすめ': 'For you', 'まだ試していない分野': 'Fields you have not tried', 'ほかの学科': 'Other departments', 'すべて': 'All',
  'とる': 'Take', 'シラバス': 'Syllabus', 'そのほか': 'Other', 'どの分野も、もう試しています。': 'You have tried every field.', 'ここに出せる科目はありません。': 'No courses here.',
  '経済学': 'Economics', '心理学': 'Psychology', '人間学': 'Human studies', '人間科学': 'Human sciences', '物理学': 'Physics', '自然科学': 'Natural science', '歴史': 'History', '教養の基礎': 'Liberal arts basics', '言語学': 'Linguistics',
  '統計': 'Statistics', '文学': 'Literature', '哲学': 'Philosophy', '生物学': 'Biology', '社会学': 'Sociology', '人類学': 'Anthropology', '韓国学': 'Korean studies', '日本学': 'Japanese studies', '中国語圏': 'Chinese-speaking world', '教養': 'General education', '英語': 'English'
});
// 1科目1行（2026-12-06）
Object.assign(window.LANG_UI.en, { '{0} 科目': '{0} courses', '期末': 'Final', 'まだ試していない': 'Not tried yet', '試すだけで大丈夫。いつでも外せて、点は消えません。': 'Just try. Remove any time; your scores stay.' });
// ミニテストの見なおし（2026-12-06）
Object.assign(window.LANG_UI.en, { '2回目で正解（½）': 'Right on try 2 (½)', '{0} 問連続！': '{0} in a row!', '問題がおかしい？': 'Problem with this question?' });
// ページ名と修了日（2026-12-06）
Object.assign(window.LANG_UI.en, { 'クイズ': 'Quiz', '授業': 'Class', '認定テスト': 'Level test', 'の結果': ' · Result', '修了日を決める': 'Set a finish date', '{0} 修了': 'Finish by {0}', 'あと {0} 週': '{0} weeks left', '今週 あと {0} 講': '{0} more this week', '今週の分はおわり': 'This week done', '全部おわり': 'All done', '今週 第{0}講まで': 'this week: to L{0}', '今週 ✓': 'this week ✓', '決める': 'Set', 'なしにする': 'Remove' });
Object.assign(window.LANG_UI.en, { '冬学期': 'Winter term', '春学期': 'Spring term', '夏学期': 'Summer term', '秋学期': 'Fall term' });
Object.assign(window.LANG_UI.en, { '知識マップ': 'Knowledge map', 'わたし': 'Me', '{0} 科目 · {1} 講': '{0} courses · {1} lectures', '{0} 講に出てくる': 'in {0} lectures', '授業を開く': 'Open the class', '講ができると、ここに知識が広がります。': 'Finish a lecture and your knowledge grows here.' });
// 季節の学期（2026-12-06）
Object.assign(window.LANG_UI.en, { '冬': 'Winter', '春': 'Spring', '夏': 'Summer', '秋': 'Fall', '{0}〜{1}学期': '{0}–{1} term', '{0}学期': '{0} term', '延長中': 'extended', '延長の終わり': 'End of extension', '{0}：{1} → {2}。終わらない科目は、自動で{3}の終わり（{4}）まで延長': '{0}: {1} → {2}. Unfinished courses extend automatically to the end of the {3} ({4})', '第{0}週 / {1}': 'Week {0} / {1}', '学期：{0} → {1}（{2}週）': 'Term: {0} → {1} ({2} weeks)' });
Object.assign(window.LANG_UI.en, { '今週 第{0}講まで（あと {1}）': 'This week: to Lecture {0} ({1} to go)' });
Object.assign(window.LANG_UI.en, { '科目をさがす': 'Search courses', '見つかりません': 'No courses found' });
// 「受講申請」→「科目選択」（2026-12-06 ひびき「科目選択にしよ」）
Object.assign(window.LANG_UI.en, { '科目選択': 'Courses', '科目を追加・変更': 'Add or change courses', '科目選択へ': 'Go to courses', '次の学期の科目選択へ': 'Pick next term’s courses', '科目選択を見直す': 'Change courses', 'この科目で始める': 'Start these courses' });
Object.assign(window.LANG_UI.en, { '全体': 'All', '学科': 'Department' });
Object.assign(window.LANG_UI.en, { '学科選択': 'Departments', '系列': 'Division', '人文系列': 'Humanities', '社会系列': 'Social sciences', '自然系列': 'Natural sciences', '工学系列': 'Engineering', '単位は {0} まで。いまは {1} 単位なので、ほかの科目を単位外にしてから。': 'Up to {0} credits. You have {1} now, so set another course to non-credit first.' });
Object.assign(window.LANG_UI.en, { 'マイ学習': 'My Learning' });   // 学習 → 私の科目 → マイ学習（2026-12-06 ひびき「まいがくしゅうにする」）
Object.assign(window.LANG_UI.en, { '教養学ツリー': 'Liberal arts tree' });   // マイ学習の下のリンク（2026-12-21 色と形の改善）
Object.assign(window.LANG_UI.en, { '学部': 'School', '人文学部': 'School of Humanities', '社会科学部': 'School of Social Sciences', '理学部': 'School of Science', '工学部': 'School of Engineering', '医療保健学部': 'School of Health Sciences', '経営学部': 'School of Business', '法学部': 'School of Law', '教育学部': 'School of Education', '芸術学部': 'School of Arts', '教養学部': 'School of Liberal Arts', '経営学': 'Business', '法学': 'Law', '教育学': 'Education', '芸術学': 'Art and Music', '健康科学': 'Health Sciences', 'メディア制作': 'Media Production', '宗教学': 'Religious Studies', '教養学': 'Liberal Studies', '医療保健': 'Health', '経営': 'Business', '法': 'Law', '教育': 'Education', '芸術': 'Arts', '自由専攻': 'Open major' });   // 系列 → 学部（2026-12-06）。学部の英語名は School of 〇〇。Business School・Law School・College of 〇〇 はその上の〇〇大学の名前（CLG in app.js、2026-12-07 ひびき「各学部ごとに大学をつけよう」）
Object.assign(window.LANG_UI.en, { '専攻': 'Major', '経済理論': 'Economic theory', '金融': 'Finance', '行動・デジタル経済': 'Behavioral & digital economics', '社会と暮らし': 'Society & life', '政治と論争': 'Politics & debates', 'ビジネス・金融の英語': 'Business & finance English', '英語学（音・語・文法）': 'English linguistics', '読む・書く': 'Reading & writing', '話す・聞く': 'Speaking & listening' });   // 専攻（2026-12-06）
Object.assign(window.LANG_UI.en, { 'もう一度押すとやめる': 'Tap again to quit', 'やめても、ここまでの記録は消えません。': 'If you quit, your progress so far is kept.', 'もう一度押すと終わります。答えていない問いはまちがいになり、1回と数えます。': 'Tap again to end. Unanswered questions count as wrong, and this counts as one attempt.' });
Object.assign(window.LANG_UI.en, { '選択した科目': 'Selected courses', '未確定': 'Not confirmed', '未確定の変更': 'Changes not confirmed', '確定済み': 'Confirmed', '確定する': 'Confirm', '変更を確定': 'Confirm changes', '下の一覧から科目を選んでください。': 'Choose courses from the list below.', '選んだだけでは登録されません。「確定する」を押すと今学期の科目になります。確定のあとも、科目はいつでも外せます（それまでの点は消えません）。': 'Choosing is not registering. Press Confirm to make them this term’s courses. After that you can still drop a course any time (your scores stay).', '確定せずにもどる？': 'Leave without confirming?', '外す': 'Remove' });

// ミニテストの結果・聞き取りの科目（2026-12-06）
Object.assign(window.LANG_UI.en, { 'この講のポイント': 'Key points of this lecture', '答え': 'Answer', '本文より': 'From the text', 'まちがえた {0} 問は、復習に入れました。': 'The {0} you missed went into your review.', 'マイ学習へ': 'My Learning', 'まちがい': 'Wrong', '聞く前に': 'Before you listen', 'この講の音': 'Sounds in this lecture', 'この講の型': 'Patterns in this lecture', 'この講の部品': 'Word parts in this lecture', '週 約{0}時間': 'about {0} h a week', '目安は {0}〜{1} 単位（1単位＝毎週1時間）。': 'Aim for {0}–{1} credits (1 credit = about 1 hour a week). ', '前の学期の成績が優秀（GPA {0}）なので、今学期は {1} 単位までとれます。': 'Your last term was excellent (GPA {0}), so you can take up to {1} credits this term.', '上限は {0} 単位。前の学期の GPA が {1} 以上なら {2} 単位まで。': 'The limit is {0} credits; {2} if your last term GPA was {1} or higher.' });
// 登録金（2026-12-06）
Object.assign(window.LANG_UI.en, { '登録金': 'Tuition', '科目': 'Course', '単位': 'Credits', '登録金（{0} 単位 × {1}）': 'Tuition ({0} credits × {1})', '現来支援金（全額）': 'Genrai grant (full)', 'お支払い': 'You pay', '0ドルで登録を確定する': 'Confirm registration for $0', 'カードの入力や支払いはありません。登録金の全額を、現来支援金でまかないます。': 'No card and no payment. The Genrai grant covers all of your tuition.', '登録を確定しました': 'Registration confirmed', 'お支払い {0}': 'paid {0}', '今学期の科目がまだ確定していません。科目選択で科目を確定すると、登録金が出ます。': 'Your courses for this term are not confirmed yet. Confirm them in Course selection to see your tuition.', '科目選択へ': 'Go to course selection', '登録金の決め方（仮）': 'How tuition is set (provisional)', '現来支援金': 'Genrai grant', '確定する（{0}）': 'Confirm ({0})', '確定済み（{0}）': 'Confirmed ({0})', '学籍': 'Enrollment', '入学のとき（1回だけ）': 'When you enter (once)', '出願料': 'Application fee', '入学金': 'Enrollment fee', '出願料の払い戻し（入学したので）': 'Application fee refund (you enrolled)', '現来支援金（入学金の全額）': 'Genrai grant (full enrollment fee)', '登録金（学期ごと）': 'Tuition (each term)' });
Object.assign(window.LANG_UI.en, { '教養大学': 'College of Liberal Arts', '人文大学': 'College of Humanities', '社会科学大学': 'College of Social Sciences', '理学大学': 'College of Science', '工科大学': 'College of Engineering', '医療保健大学': 'College of Health Sciences', '経営大学': 'Business School', '法科大学': 'Law School', '教育大学': 'College of Education', '芸術大学': 'College of the Arts' });   // 〇〇大学（2026-12-07）
Object.assign(window.LANG_UI.en, { '学費': 'Fees', '入学時（1回のみ）': 'When you enter (once)', '出願料の返還（入学のため）': 'Application fee refund (you enrolled)', '入学金の免除（全額）': 'Enrollment fee waived (full)', 'お支払い額': 'Amount due', '授業料（学期ごと）': 'Tuition (each term)', '授業料（定額）': 'Tuition (flat rate)', '取る科目の数にかかわらず同じ額です（いまは {0} 科目・{1} 単位）': 'Same amount however many courses you take (now {0} courses, {1} credits)', '授業料の免除（全額）': 'Tuition waived (full)', '履修登録を確定する（お支払い額 {0}）': 'Confirm registration (amount due {0})', 'カードの入力や支払いはありません。授業料は全額免除です。': 'No card and no payment. Your tuition is fully waived.', '履修登録を確定しました': 'Registration confirmed', 'お支払い額 {0}': 'amount due {0}', '今学期の科目がまだ確定していません。科目選択で科目を確定すると、授業料が表示されます。': 'Your courses for this term are not confirmed yet. Confirm them in Course selection to see your tuition.', '授業料の決め方（仮）': 'How tuition is set (provisional)', '学費の免除について': 'About fee waivers' });   // 学費の用語（2026-12-07）
// 学習体験の改善（2026-12-07）：科目のページの学習目標・授業の目標・ミニテストの結果
Object.assign(window.LANG_UI.en, { '学習目標': 'Learning goals', '目標{0}': 'Goal {0}', '学習中': 'In progress', '学習中 {0}/{1}': 'in progress {0}/{1}', '目標の講がすべてできると点が出ます（クイズと練習テストから。80 が目安）。': 'A score appears once you finish all lectures for a goal (from quizzes and practice tests; 80 is the target).', 'まだ': 'Not yet', 'もう一度読む': 'Read it again' });
Object.assign(window.LANG_UI.zh, { '学習目標': '学习目标', '目標{0}': '目标 {0}', '学習中': '学习中', '学習中 {0}/{1}': '学习中 {0}/{1}', '目標の講がすべてできると点が出ます（クイズと練習テストから。80 が目安）。': '完成该目标的所有课后显示分数（来自小测验和练习测试，80 为目标）。', 'まだ': '还没', 'もう一度読む': '再读一遍' });
Object.assign(window.LANG_UI.en, { '{0} / {1} 科目': '{0} / {1} courses', '1学期は {0} 科目まで（単位外もふくむ）。': 'Up to {0} courses a term (non-credit included). ', '1学期は {0} 科目までです。ほかの科目を外してから足してください。': 'Up to {0} courses a term. Remove one first, then add.' });
Object.assign(window.LANG_UI.en, { '教養学の学問ツリーで見る': 'See the liberal arts knowledge tree' });   // 科目選択の教養学から、教養学部ページのツリーへ（2026-12-12）
// 講ごとの免除と学習データ（2026-12-12）
Object.assign(window.LANG_UI.en, {
  '免除': 'Exempt', '確認で免除': 'Check to skip', '確認テスト': 'Check test', '前に学んだ講': 'Lectures you studied before',
  '{0} 講すべて、いまも覚えているので免除です。期末試験だけで単位になります。': 'You still remember all {0} lectures, so they are exempt. Pass the final exam for credit.',
  'いまも覚えている {0} 講は免除です（受けなくてよい講）。': 'You still remember {0} lectures, so you can skip them.',
  '前に学んだけれど、うすれてきた講が {0} あります。確認テストで 80% なら免除、とどかなければその講を受けます。': '{0} lectures you studied before are fading. Score 80% on a check test to skip them; otherwise take the lecture again.',
  '確認テスト（{0} 講・約{1}分）': 'Check test ({0} lectures, about {1} min)',
  '覚えている度合いは、問いに最後に答えた日と復習の回数から出しています。期末試験はいつも受けます。': 'How well you remember comes from when you last answered and how many reviews you did. You always take the final exam.',
  '免除 {0} / {1} 講': 'Exempt: {0} of {1} lectures', '科目のページへ': 'Back to the course',
  '覚えていました。この講は受けなくてよくなりました。': 'You remembered. You can skip these lectures now.',
  '✗ の講は、もう一度受けてください。答えは復習にも入れました。': 'Take the ✗ lectures again. Your answers also went into review.',
  '覚えている度合い': 'How much you remember', '{0} / {1} 講': '{0} of {1} lectures',
  'できた講 {0} のうち、いま覚えている（80%以上）講は {1}（{2}）': 'Of {0} finished lectures, you remember {1} now (80% or more, {2})',
  'もうすぐうすれる講（7日以内に 80% を下まわる）': 'Fading soon (below 80% within 7 days)', 'うすれそうな講を復習': 'Review the fading lectures',
  '講の問いに最後に答えた日と、続けて正解した復習の回数から出しています（次の復習の日に 90%、日がたつほど下がる）。80% 以上の講は、科目や版が変わっても受講を免除できます。': 'Based on when you last answered each lecture’s questions and how many reviews in a row you got right (90% on the next review day, lower as days pass). Lectures at 80% or more can be skipped even when a course or edition changes.',
  'もうすぐうすれる講が {0} あります。いま1回思い出しておくと、覚えている期間がのびて、科目が変わっても免除のまま使えます（間隔反復）。': '{0} lectures are fading soon. Recalling them once now makes the memory last longer, so they stay exempt when courses change (spaced repetition).'
});
Object.assign(window.LANG_UI.en, { '教養学ツリーで、自分の進み方を見る': 'See your path on the liberal arts tree' });
/* 閉講（2026-12-12） */
Object.assign(window.LANG_UI.en, {
  '閉講': 'Inactive', '{0}に閉講': 'Inactive since {0}', 'この科目は {0} に閉講しました': 'This course became inactive in {0}',
  '単位はそのまま。成績・成績証明書・受けた版のシラバスは、いつでもここで見られます。': 'Your credit stays. Your grade, transcript and the syllabus of the edition you took remain available here.',
  'いま受けている学期のうちは、最後まで受けて単位をとれます。新しく登録・取り直しはできません。': 'You can finish it for credit in the term you are taking it now. New registrations and repeats are closed.',
  '新しく登録・取り直しはできません。前の記録・成績・シラバスは、このまま見られます。': 'New registrations and repeats are closed. Past records, grades and the syllabus stay available.',
  '必修やコア科目に入っていた時は、代わりの科目で満たせます：': 'Where it was a required or core course, this substitute fulfills it: '
});
// まちがい直し（2026-12-23、js/retry.js）
Object.assign(window.LANG_UI.en, { 'できた！': 'Done', 'あと {0} 問': '{0} to go', 'まちがえた問いだけ、もう一度': 'Try the ones you missed', '全部できたら、次へ進みます。': 'Get them all and you move on.', 'まちがえた問いの解説': 'What you missed', '本文を読み返す': 'Read the text again', '2回目で正解（あとでもう一度）': 'Right on try 2 (you will see it once more)', '2回目で正解（点はなし）': 'Right on try 2 (no points)' });
Object.assign(window.LANG_UI.zh, { 'できた！': '完成', 'クイズ': '小测验', 'あと {0} 問': '还剩 {0} 题', 'まちがえた問いだけ、もう一度': '只重做答错的题', '全部できたら、次へ進みます。': '全部答对后进入下一课。', 'まちがえた問いの解説': '答错题目的解说', '本文を読み返す': '重读正文', '2回目で正解（あとでもう一度）': '第二次答对（稍后再做一次）' });
// 学習ページの改善（2026-12-21 ひびき「健康かつ学習効率で研究で立証されたものをてきよう」）：今日の復習の1行・夜の1行・30分ごとに歩く
Object.assign(window.LANG_UI.en, { '忘れかけたものから · 点はつかない': 'Fading ones first · not graded', 'もう遅い時間です。新しい講は明日にして、眠りましょう。眠っている間に、今日学んだことが記憶に整理されます。': 'It is late. Leave new lectures for tomorrow and sleep: while you sleep, today\'s learning settles into memory.', '30分ごとに立って歩く': 'Walk every 30 min', '続けて30分座って学びました。2〜3分、立って歩きましょう。遠くも見ると、目も休まります。': 'You have sat and studied for 30 minutes. Stand up and walk for 2–3 minutes. Look far away to rest your eyes too.' });
// 科目選択の「あなたへのおすすめ」（2026-12-22、js/rec.js）
Object.assign(window.LANG_UI.en, { '自己分析': 'About my learning', 'あなたへのおすすめ': 'For you', '標準': 'Standard', '深める': 'Go deeper', '固める': 'Build the base', 'つながる': 'Connect', '広げる': 'Explore', '{0}は、学んだ {1} 講がよく身についています。次の科目に進めます。': '{0}: the {1} lectures you took have sunk in well. You are ready for the next course.', '{0}は、学んだ {1} 講がもう少しで身につきます。同じ分野の別の科目で、土台を固められます。': '{0}: the {1} lectures you took are almost there. Another course in this field can strengthen your base.', '{0}は、まだ学んでいない分野です。': '{0} is a field you have not studied yet.', 'ランダム勉強で「{0}」を面白いと答えています。': 'In Random study, you found “{0}” interesting.', '前に学んだ{0}が、第{1}講に出てきます。': 'You already met {0}. They come back in lecture {1}.', 'あと {0} 講できると、あなたの記録からのおすすめがここに出ます。': 'Finish {0} more lecture(s) to see suggestions based on your record here.', 'できた講 {0} の記録から選んでいます。目安なので、自由に選んでください。': 'Chosen from your record of {0} finished lectures. They are only a guide, so pick freely.' });
// わかり方・まちがい方（2026-12-22、js/miss.js）
Object.assign(window.LANG_UI.en, { 'もう一度で正解': 'Right on try 2', 'わかり方': 'How well you knew it', '1回で正解': 'Right first time', 'まちがい': 'Missed', '{0} 問': '{0} questions',
  '答えた {0} 問から。': 'From {0} answers.', '1回で正解のうち {0} 問は、前に「なんとなくだった」を押したものです。': ' You had marked {0} of the first-time right answers "Just a hunch".',
  'まだあやふやな講：{0}': 'Lectures still shaky: {0}',
  'あと {0} 問答えると、1回で正解・もう一度で正解・まちがいの割合が出ます。': 'After {0} more answers, your shares of right first time, right on try 2 and missed appear here.',
  'まちがい方': 'How you miss', 'かたより：{0}': 'Tendency: {0}', 'はっきりしたかたよりは、まだありません': 'No clear tendency yet',
  '最初に選んだまちがい {0} 問のうち、惜しいもの {1}・離れたもの {2}。でたらめに選ぶと、離れたものは {3} になります。': 'Of {0} first wrong picks, {1} were close and {2} were far off. Picking at random would give {3} far off.',
  '最初に選んだまちがい {0} 問から。この問いには、離れた選択肢はほとんど出ていません。': 'From {0} first wrong picks. These questions had almost no far-off choices.', '正解の割合の多い順。右は答えた数です。': 'Highest accuracy first. On the right, the number of answers.',
  'たて線は、同じ選択肢からでたらめに選んだ時の割合です。線より大きくこえた種類が、あなたのかたよりです。': 'The vertical line is the share you would get by picking at random from the same choices. A type well past the line is your tendency.',
  'ほかの {0} 問は、選択肢の種類分けがまだの科目なので入れていません。': 'Another {0} are left out because the choices in those courses are not sorted into types yet.',
  '「{0}」のまちがいを見る': 'See your "{0}" misses', 'あと {0} 問まちがえると、逆にしやすい・混ざりやすいなどの傾向が出ます。': 'After {0} more misses, tendencies such as reversing or mixing up appear here.',
  '同じまちがいを2回以上（覚えちがいかもしれない）': 'The same miss twice or more (maybe learned wrong)', '聞かれ方と正解': 'Type of question and accuracy',
  '意味や事実をたずねる問い': 'Asks for a meaning or fact', '理由をたずねる問い': 'Asks for a reason', '場面で使う問い': 'Uses it in a situation',
  '混ざり': 'Mix-up', '逆': 'Reversed', '半分': 'Half right', '思いこみ': 'Assumption', '言いすぎ': 'Overstated', '離れた': 'Far off',
  'となりの知識や、ほかの問いの答えと取りちがえた': 'Took a neighboring idea or another answer for this one', '向きや大小を反対にした': 'Turned the direction or size around',
  '一部は合っているが、数・範囲・条件がちがう': 'Partly right, but the number, range or condition is off', 'ありそうな話だが、講の中身とはちがう': 'Sounds likely, but is not what the lecture says',
  '「いつも・だけ・まったく」のような強すぎる言い方を選んだ': 'Chose wording that is too strong, like always, only or never', '中身を知っていれば外せるもの': 'Could be ruled out by knowing the lecture',
  '似た2つをならべて、ちがいを1行で書くと、見分けやすくなります（くらべて学ぶ）。': 'Put the two similar ideas side by side and write the difference in one line.',
  '「なぜそうなるか」を、→ でつないで1回書いてみると、向きを取りちがえにくくなります。': 'Write out why it happens once, step by step with arrows, to keep the direction straight.',
  '答えを見る前に「どんな時に？どこまで？」を足して思い出すと、細かいところが残ります。': 'Before you look at the answers, also recall when it holds and how far.',
  '選ぶ前に「本文のどこに書いてあった？」と1回だけ自分に聞いてみてください。': 'Before you choose, ask yourself once where the text said so.',
  '強い言い方の選択肢は、あてはまらない例を1つさがしてから選ぶと外せます。': 'For a strongly worded choice, look for one counterexample first.',
  'まだ中身に入る前かもしれません。問いより先に、講のまとめを読みなおすのが近道です。': 'The content may not be in yet. Rereading the lecture summary before the questions is the short way.' });
Object.assign(window.LANG_UI.zh, { 'もう一度で正解': '第二次答对', 'わかり方': '理解程度', '1回で正解': '一次答对', 'まちがい': '答错', 'まちがい方': '答错的方式', '混ざり': '混淆', '逆': '相反', '半分': '对一半', '思いこみ': '想当然', '言いすぎ': '说得太绝对', '離れた': '差得远' });
/* 科目のページを1ページにまとめた形（2026-12-23） */
Object.assign(window.LANG_UI.en, { '学習目標 {0}つ': '{0} learning goals', 'この科目について': 'About this course', '切りかえ': 'Switch', 'もどす': 'Go back', '次': 'Next',
  'できた講と記録はそのまま。いつでももどせます': 'Finished lectures and records stay. You can go back any time',
  '単位の科目として受けています': 'Taking it for credit', '単位外で受けています': 'Taking it as non-credit', '単位外に変えられます': 'You can change to non-credit', '単位の科目に変えられます': 'You can change to credit',
  '学ぶ前に {0} 問・約{1}分・成績に入りません': 'Before you study: {0} questions, about {1} min, not graded' });
Object.assign(window.LANG_UI.zh, { '学習目標 {0}つ': '{0} 个学习目标', 'この科目について': '关于这门课', '切りかえ': '切换', 'もどす': '返回', '次': '下一讲',
  'できた講と記録はそのまま。いつでももどせます': '已完成的讲和记录保留，随时可以换回',
  '単位の科目として受けています': '正在按学分课学习', '単位外で受けています': '正在按非学分课学习', '単位外に変えられます': '可以改为非学分', '単位の科目に変えられます': '可以改为学分课',
  '学ぶ前に {0} 問・約{1}分・成績に入りません': '学习前 {0} 题・约{1}分钟・不计入成绩' });
/* 1章＝約25分の形（2026-12-23、js/chapter.js） */
Object.assign(window.LANG_UI.en, { '読む 約{0}分': 'Read, about {0} min', 'クイズ 約{0}分': 'Quiz, about {0} min', '使ってみる 約{0}分': 'Use it, about {0} min', '使ってみる（約{0}分）': 'Use it (about {0} min)', '使ってみる': 'Use it', '場面': 'The scene', '場面にもどると': 'Back to the scene',
  'そのとおり！': 'Exactly!', 'ちょっと確認': 'Quick check', 'つづける': 'Continue', '全部ひらく': 'Show everything', 'お手本を見る': 'Watch one solved', '1つ目の手順を見る': 'See step 1', '次の手順を見る': 'See the next step', '答え': 'Answer', '自分で解いてみる': 'Now try it yourself', '自分で解く': 'Solve it yourself',
  '3行で書く': 'Write three lines', '書き出し': 'Start with', '残して、見本とくらべる': 'Save and compare with a sample', '書かずに終える': 'Finish without writing', 'できた。ひと休みへ': 'Done. Take a break', '残しました。': 'Saved.',
  'ひと休み': 'Take a break', '画面から目をはなして、遠くを見よう。何も覚えなくていい時間です。': 'Look away from the screen, into the distance. You need not remember anything now.', 'とばしても、だいじょうぶ。': 'You can skip this.', '次の講へ': 'Next lecture', 'おつかれさま': 'Well done', 'もっと深く（自由）': 'Go deeper (optional)', '原典と練習。やらなくても、次へ進めます': 'Original texts and practice. You can move on without it' });
Object.assign(window.LANG_UI.zh, { '読む 約{0}分': '阅读 约{0}分钟', 'クイズ 約{0}分': '小测验 约{0}分钟', '使ってみる 約{0}分': '试着用 约{0}分钟', '使ってみる（約{0}分）': '试着用（约{0}分钟）', '使ってみる': '试着用', '場面': '场景', '場面にもどると': '回到场景',
  'そのとおり！': '没错！', 'ちょっと確認': '小确认', 'つづける': '继续', '全部ひらく': '全部展开', 'お手本を見る': '看示范', '1つ目の手順を見る': '看第1步', '次の手順を見る': '看下一步', '答えを見る': '看答案', '答え': '答案', '自分で解いてみる': '自己试一试', '自分で解く': '自己解',
  '3行で書く': '写三行', '書き出し': '开头', '残して、見本とくらべる': '保存并与范例比较', '書かずに終える': '不写，结束', 'できた。ひと休みへ': '完成，去休息', '残しました。': '已保存。',
  'ひと休み': '休息一下', '画面から目をはなして、遠くを見よう。何も覚えなくていい時間です。': '把目光移开屏幕，看看远处。现在什么都不用记。', 'とばしても、だいじょうぶ。': '跳过也没关系。', '次の講へ': '下一讲', 'おつかれさま': '辛苦了', 'もっと深く（自由）': '更深入（自由）', '原典と練習。やらなくても、次へ進めます': '原典与练习。不做也可以继续' });
// 履修中・履修済み（2026-12-23）
Object.assign(window.LANG_UI.en, { '履修中の科目': 'Courses in progress', '履修済み': 'Completed', '履修済みの科目': 'Completed courses', '非表示にする': 'Hide', '表示する': 'Show', '今学期の科目はすべて履修済みです。「＋ 追加・変更」から次の科目を足せます。': 'You have completed all your courses this term. Tap “＋” to add the next one.', '今学期の履修済み {0} 科目。': '{0} completed this term. ', '同時に学べるのは {0} 科目まで（単位外もふくむ。履修済みは数えません）。': 'Up to {0} courses at a time (non-credit included; completed courses do not count). ', '同時に学べるのは {0} 科目までです。1つ終えるか、外してから足してください。': 'Up to {0} courses at a time. Finish or remove one first, then add.' });
Object.assign(window.LANG_UI.zh, { '履修中の科目': '在修课程', '履修済み': '已修完', '履修済みの科目': '已修完的课程', '非表示にする': '隐藏', '表示する': '显示', '今学期の科目はすべて履修済みです。「＋ 追加・変更」から次の科目を足せます。': '本学期的课程已全部修完。可以从“＋”添加下一门。', '今学期の履修済み {0} 科目。': '本学期已修完 {0} 门。', '同時に学べるのは {0} 科目まで（単位外もふくむ。履修済みは数えません）。': '同时最多学习 {0} 门（含非学分课程，不计已修完的课程）。', '同時に学べるのは {0} 科目までです。1つ終えるか、外してから足してください。': '同时最多学习 {0} 门。请先修完或移除一门，再添加。' });
/* 週・章・節（2026-12-23、js/week.js） */
Object.assign(window.LANG_UI.en, { '第{0}章': 'Chapter {0}', '第{0}週：{1}': 'Week {0}: {1}', '{0}つの節': '{0} sections', '途中から': 'Resume', 'できた問い {0}': 'Correct: {0}', '約{0}時間。好きな所で切り上げて、続きから始められます。': 'About {0} hours. Stop anywhere and pick up where you left off.', 'このあとの講（これから週に組みかえます）': 'Later lectures (to be regrouped into weeks)',
  '前の画面': 'Previous', '自分で答えてみる': 'Try it yourself', '頭の中で答えても、紙に書いてもよい。先に自分の答えを決めてから、見本とくらべよう。': 'Answer in your head or on paper. Decide on your answer first, then compare with the sample.', '答えを決めた。見本を見る': 'I have my answer. Show the sample', '書いて残す': 'Write and save', '書かずに進む': 'Go on without writing', '週のクイズ {0} / {1}': 'Weekly quiz {0} / {1}', '{0} 問中 {1} 問できた': '{1} of {0} correct',
  'まちがえた問いは、上に並べました。なぜかを、自分の言葉で言ってから次へ。': 'The ones you missed are at the top. Say why in your own words before you go on.', 'えらんだ答え': 'Your answer', '第{0}週が終わりました': 'Week {0} is done', 'ここまで、できました': 'Done so far', 'この週の章・練習・クイズを、すべて終えました。': 'You finished every chapter, practice and quiz of this week.', 'ここで休んでも、続きから始められます。': 'You can rest here and pick up later.' });
Object.assign(window.LANG_UI.zh, { '第{0}章': '第{0}章', '第{0}週：{1}': '第{0}周：{1}', '{0}つの節': '{0}节', '途中から': '继续', 'できた問い {0}': '答对 {0}', '約{0}時間。好きな所で切り上げて、続きから始められます。': '约{0}小时。随时可以停下，下次接着学。', 'このあとの講（これから週に組みかえます）': '后面的讲（之后会按周重新编排）',
  '前の画面': '上一页', '自分で答えてみる': '自己回答看看', '頭の中で答えても、紙に書いてもよい。先に自分の答えを決めてから、見本とくらべよう。': '在心里回答或写在纸上都可以。先定好自己的答案，再和范例比较。', '答えを決めた。見本を見る': '答案定好了，看范例', '書いて残す': '写下并保存', '書かずに進む': '不写，继续', '週のクイズ {0} / {1}': '每周小测 {0} / {1}', '{0} 問中 {1} 問できた': '{0}题中答对{1}题',
  'まちがえた問いは、上に並べました。なぜかを、自分の言葉で言ってから次へ。': '答错的题排在最上面。先用自己的话说出原因，再继续。', 'えらんだ答え': '你的答案', '第{0}週が終わりました': '第{0}周学完了', 'ここまで、できました': '到这里都完成了', 'この週の章・練習・クイズを、すべて終えました。': '本周的章节、练习和小测都完成了。', 'ここで休んでも、続きから始められます。': '可以在这里休息，下次接着学。' });
/* 単位は準備中（2026-12-23） */
Object.assign(window.LANG_UI.en, { '単位は準備中': 'credit on hold', '準備中 {0}': 'on hold {0}', '（単位は準備中）': ' (credit on hold)', '単位外に変えられます · 単位は準備中': 'You can change to non-credit · credit on hold',
  'いまは、どの科目も単位を「準備中」にしています。学ぶ量が 1単位＝15時間 にとどいた科目から、単位として数えます。成績と学習の記録は、すべて残っています。': 'Credit is on hold for every course right now. A course will count once its study load reaches 15 hours per credit. Your grades and study records are all kept.',
  '準備中の単位 {0}': 'Credits on hold: {0}', '期末 80 以上で合格。クイズの点は成績に入りません。': 'Pass with 80 or more on the final. Quiz scores do not count.', 'クイズ {0}% ＋ 期末 {1}% で 80 なら合格。': 'Pass with 80 from quizzes {0}% + final {1}%.',
  '80 以上で合格（B-）。A 93・A- 90・B+ 87・B 83': 'Pass at 80 (B-). A 93, A- 90, B+ 87, B 83', '合格！ この科目は履修済みです。単位は準備中で、成績は残ります。': 'Passed! This course is complete. Credit is on hold; your grade is kept.',
  'この科目で学んだことから出題。クイズ {0}% ＋ 期末 {1}% で 80 なら合格': 'Covers this course. Pass with 80 from quizzes {0}% + final {1}%', 'この科目で学んだことから出題。80 以上で合格': 'Covers this course. Pass with 80 or more',
  '{0} 講すべて、いまも覚えているので免除です。期末試験だけで合格できます。': 'You still remember all {0} lectures, so they are waived. The final exam alone is enough to pass.', '記録はそのまま。成績・成績証明書・受けた版のシラバスは、いつでもここで見られます。': 'Your record is kept. Grades, transcript and the syllabus you took are always here.', 'いま受けている学期のうちは、最後まで受けられます。新しく登録・取り直しはできません。': 'You can finish it this term. New registration and retakes are closed.' });
Object.assign(window.LANG_UI.zh, { '単位は準備中': '学分准备中', '準備中 {0}': '准备中 {0}', '（単位は準備中）': '（学分准备中）', '単位外に変えられます · 単位は準備中': '可改为不计学分 · 学分准备中',
  'いまは、どの科目も単位を「準備中」にしています。学ぶ量が 1単位＝15時間 にとどいた科目から、単位として数えます。成績と学習の記録は、すべて残っています。': '目前所有科目的学分都处于“准备中”。学习量达到每学分15小时的科目，才会计入学分。成绩和学习记录都完整保留。',
  '準備中の単位 {0}': '准备中的学分 {0}', '期末 80 以上で合格。クイズの点は成績に入りません。': '期末80分以上即合格。小测验分数不计入成绩。', 'クイズ {0}% ＋ 期末 {1}% で 80 なら合格。': '小测验{0}%＋期末{1}%，达到80分即合格。',
  '80 以上で合格（B-）。A 93・A- 90・B+ 87・B 83': '80分以上合格（B-）。A 93・A- 90・B+ 87・B 83', '合格！ この科目は履修済みです。単位は準備中で、成績は残ります。': '合格！这门科目已修完。学分准备中，成绩会保留。',
  'この科目で学んだことから出題。クイズ {0}% ＋ 期末 {1}% で 80 なら合格': '出自本科目所学。小测验{0}%＋期末{1}%，80分合格', 'この科目で学んだことから出題。80 以上で合格': '出自本科目所学。80分以上合格',
  '{0} 講すべて、いまも覚えているので免除です。期末試験だけで合格できます。': '{0}讲你都还记得，全部免修。只考期末即可合格。', '記録はそのまま。成績・成績証明書・受けた版のシラバスは、いつでもここで見られます。': '记录保持不变。成绩、成绩单和所修版本的大纲随时可在这里查看。', 'いま受けている学期のうちは、最後まで受けられます。新しく登録・取り直しはできません。': '本学期内可以学完。不能新登记或重修。' });
/* 週の試しの記録（2026-12-23、js/week.js） */
Object.assign(window.LANG_UI.en, { '実際 {0}分（目安 {1}分）': 'took {0} min (guide {1})', '1週間後の確かめ': 'One-week check', '{0}問・どれだけ残っているか': '{0} questions · see what stayed', '{0} に開きます': 'Opens {0}', 'ここまで {0}分。': 'So far: {0} min.', '問い {0} / {1}': 'Question {0} / {1}', '確かめが終わりました': 'Check complete',
  'まちがえた所は、その章をもう一度読むと思い出せます。': 'Read the chapter again for anything you missed.', 'この週の章・練習・クイズを、すべて終えました。1週間後に、おぼえているかを確かめる問いが出ます。': 'You finished every chapter, practice and quiz of this week. A short memory check opens in one week.', 'どうでしたか（答えなくてもよい）': 'How was it? (optional)', 'ちょうどいい': 'Just right', '長い': 'Too long', 'むずかしい': 'Hard', 'やさしすぎる': 'Too easy', 'つまらない': 'Boring' });
Object.assign(window.LANG_UI.zh, { '実際 {0}分（目安 {1}分）': '实际{0}分钟（参考{1}分钟）', '1週間後の確かめ': '一周后的检查', '{0}問・どれだけ残っているか': '{0}题 · 看看还记得多少', '{0} に開きます': '{0}开放', 'ここまで {0}分。': '目前{0}分钟。', '問い {0} / {1}': '第{0}题 / 共{1}题', '確かめが終わりました': '检查完成',
  'まちがえた所は、その章をもう一度読むと思い出せます。': '答错的地方，重读那一章就能想起来。', 'この週の章・練習・クイズを、すべて終えました。1週間後に、おぼえているかを確かめる問いが出ます。': '本周的章节、练习和小测都完成了。一周后会有一个小检查，看看还记得多少。', 'どうでしたか（答えなくてもよい）': '感觉怎么样？（可不答）', 'ちょうどいい': '刚刚好', '長い': '太长', 'むずかしい': '难', 'やさしすぎる': '太简单', 'つまらない': '无聊' });
/* パズルの正解・不正解（2026-12-24、app.js prePick） */
Object.assign(window.LANG_UI.en, { '正しい答え': 'Right answer', 'あなたの答え': 'Your answer', '不正解。正解は {0}番です。': 'Not quite. The answer is number {0}.' });
Object.assign(window.LANG_UI.zh, { '正しい答え': '正确答案', 'あなたの答え': '你的答案', '不正解。正解は {0}番です。': '答错了。正确答案是第{0}个。' });
/* 週と期限は科目ごと（2026-12-30、app.js runOf・weekCard） */
Object.assign(window.LANG_UI.en, {"{0}週目": "Week {0}", "今週やること": "This week", "日曜まで": "by Sunday", "あと {0} 講": "{0} lectures left", "期末 {0} 科目": "{0} final exam(s)", "うち {0} 講は先週までの分。遅れても受けられます。": "{0} of these are from earlier weeks. Late is OK.", "15週目は {0} まで": "Week 15 ends {0}", "期限 {0}": "Deadline {0}", "15週目の終わり": "End of week 15", "次の学期に取り直せます": "Retake next term", "期限を過ぎたので F になりました。次の学期に取り直せます。": "The deadline has passed, so this is an F. You can retake it next term.", "また足した時は、続きの週から始まります。": " If you add a course back, it continues from the week you left.", "学んでいる途中の {0} 科目は、週も期限もそのままで、次の学期に続きます。": "{0} course(s) in progress continue into the next term, with the same week and deadline.", "週は科目ごとに、足した週を1週目として数えます。15週で終わる目安で、期限はそのあと {0} 週。": "Weeks are counted for each course from the week you add it. Plan on 15 weeks; the deadline is {0} weeks after that."});
Object.assign(window.LANG_UI.zh, {"{0}週目": "第{0}周", "今週やること": "本周任务", "日曜まで": "周日前", "あと {0} 講": "还剩{0}讲", "期末 {0} 科目": "期末考试{0}门", "うち {0} 講は先週までの分。遅れても受けられます。": "其中{0}讲是之前几周的。晚一点也可以学。", "15週目は {0} まで": "第15周到{0}", "期限 {0}": "截止日期 {0}", "15週目の終わり": "第15周结束", "次の学期に取り直せます": "下学期可重修", "期限を過ぎたので F になりました。次の学期に取り直せます。": "已过截止日期，成绩为F。下学期可以重修。", "また足した時は、続きの週から始まります。": "再次添加时，从离开时的那一周继续。", "学んでいる途中の {0} 科目は、週も期限もそのままで、次の学期に続きます。": "正在学习的{0}门课会延续到下学期，周数和截止日期不变。", "週は科目ごとに、足した週を1週目として数えます。15週で終わる目安で、期限はそのあと {0} 週。": "每门课从添加的那一周算作第1周。计划15周学完，截止日期在那之后{0}周。"});
