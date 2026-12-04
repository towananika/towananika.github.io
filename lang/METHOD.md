# とわな・言語学習の学び方（研究にもとづく決まり）

ページの中の仕組みと、そのもとになった研究。

| 仕組み | どう動くか | もとの研究 |
|---|---|---|
| 思い出す練習 | 答えを見せる前に、選ぶ・組み立てる | Roediger & Karpicke (2006). Test-enhanced learning. *Psychological Science* 17(3) |
| 間をあけた復習 | 正解するたび次の復習を 1・2・4・7・15・30 日後へ（ライトナー方式）。まちがえたら今日もう一度 | Cepeda et al. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin* 132(3); Leitner (1972) *So lernt man lernen* |
| まぜる練習 | 1ラウンドに、ほかの島で復習の日が来た語を2つまぜる。問題の形もまぜる | Rohrer & Taylor (2007). The shuffling of mathematics problems improves learning. *Instructional Science* 35 |
| すぐ答え合わせ | 答えた直後に正しい形・意味・発音を出す | Hattie & Timperley (2007). The power of feedback. *Review of Educational Research* 77(1) |
| よく使う語から | ★（大事さ）が多い語ほど先に・多く出る | Nation (2001). *Learning Vocabulary in Another Language*. Cambridge UP |
| 声に出す | 🔊 で聞いて、まねして言う | Swain (1985). Communicative competence: some roles of comprehensible input and output |
| わかる読み物（予定） | 少しだけむずかしい短い文を読む | Krashen (1982). *Principles and Practice in Second Language Acquisition* |

コードは `app.js`（`GAP`・`reviewList`・`startUnit`・`TIPS`）。

## 科目案内（Course Catalog）と AI 向けの案内
`data/en.js` の科目を変えたら、lang フォルダで `node tools/catalog.js` を実行する。`catalog/index.html`（人が読む）・`catalog.json`（AI・アプリ）・`llms.txt`（AI 向けの案内）が作り直される。問題と答えは出さない（テストの信頼のため）。

## 話し言葉の教材（2026-12-03 ひびき「日常英語は YouTube や TV で話す内容から」）
- YouTube・TV の字幕の書き写しや動画の埋め込みはしない（著作権・追跡・動画が消える心配）。代わりに、vlog・街頭インタビュー・コメディの一場面などの**話し方をまねた自作の台本**を書く（言いよどみ、くだけた言い方、皮肉、割りこみ）。
- `src` に「in the style of a YouTube vlog」などと書き、作り話であることを示す。はじめは brl（bl4・bl5）と ftv（fv5）。

## スマホと PC・ホーム画面に追加（2026-12-03 ひびき「PC・モバイル両方で使えるウェブに」）
- 入学後の4ページは下のタブ（PC では校名の下）。課・テスト・入学の画面（`body.focus`）では出さない。
- `manifest.webmanifest`・`icons/`・`sw.js` で、ホーム画面に追加でき、電波がない時も開ける。`sw.js` はいつもネットを先に見て、ない時だけ端末の写しを出すので、ファイルを変えても `CACHE` の名前を変える必要はない。置くのはこのサイトのファイルだけ（記録・名前は置かない）。自動テスト中（`navigator.webdriver`）は登録しない。

## アプリ風の見た目とマスコット Nex（2026-12-04 ひびき「アプリのように」「キャラ使って良いかも。絵文字使えば工数は減らせる」）
- 丸いカード・ゴシック見出し・次の授業カードに Continue。下のタブはそのまま。
- マスコットは **Nex**（ラッコ 🦦 の絵文字だけ。絵を描かない）。ラッコは手をつないで眠る＝標語の Nexus（つながり）。
- 出るのは2か所だけ：ホーム（次の授業カードの上で一言。今日やった・申請・期末・復習・授業の日で変わる）と、授業・テストの結果（できた／満点／もう一回）。セリフは英語で短く、責めない。
- 顔の横の小さな絵文字で気分を出す（🎉 満点・✨ できた・💪 もう一回・🌙 今日はおしまい）。新しいセリフは `app.js` の `homeLine` / `resLine` に足す。

## 適性ラボ（2026-12-04 ひびき「人によって外国語の適性がある。それを開発させる」→「適性ラボ＋目標をえらべる」）
- 任意・約8分。入学ページ・☰メニュー・マイページから。作った小さな言語 **Lumi** で、だれも有利にならないようにする（MLAT の考え方）。
- 3つの力：👂 音（聞いたつづりを選ぶ。音が出ない端末では飛ばす）、🧠 単語の記憶（8語を覚えて6問）、🧩 パターン（例から規則を見つける5問）。正誤は見せない。成績に入らない。
- 結果：いちばんの強みとそのための学び方、「Listen first」か「See first」、そして目標（🗣 Speak ／ 📚 Read & listen）。どちらも同じ単位・学位の正式な道で、いつでも変えられる。
- 目標は受講申請のおすすめで選択科目を少しだけ寄せる（`goalFit`。必須は変わらない）。記録は `S.apt`（学習記録の一部）。

## 週のペースと期限（2026-12-04 ひびき「学期のように期限を、週ごとにやることを見せて、勉強しなきゃと思わせる」）
- 自分のペースだけの講座は修了が 5〜15% ほど。期限と週のまとまりがあると上がる。ただし罰ではなく、進みを見せる。
- 15週：授業は13週に均等（`pace()`）。**8週目は追いつく週**（新しい締めなし）、**15週目は期末**（かたい締め切りはここだけ）。
- ホームの「今週」の先頭に **Lessons**：「2 left · by Sunday」。遅れは「10 to catch up · late is OK」（遅れても受けられる）。見出しの下に「Week 5 / 15 · 10 weeks left」。連続記録やログインボーナスは使わない。
