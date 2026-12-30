# REMITECH HUB 開発ルール

> リポジトリは `towananika/towananika.github.io` の `remitech/` フォルダ（2026-11-21 に単独リポジトリから移転。URL は同じ）。パスはこのフォルダからの相対、コマンドもこのフォルダで実行する。

日本語で簡潔に。結論→根拠→補足。

## 構成（覚えておけば全文を読まなくていい）
- **2026-12-07 から `/remitech/` は REMITECH のページ（`index.html`。前のオーナーページの入口：予約管理・投稿管理・フォロワー・タスク。2026-12-08 から「今日」の画面：今日の予約とタスクがあと何件か）。前のリミテクハブは旧バージョン `old/index.html`（/remitech/old/）。** `/remitech/#tab=…`・`#/…` や `kpi/` `today/` などの古いURLは old/ へ転送する。ハブのデータ（`posts.json` など）は今も `remitech/` 直下にあり、old/ からは `../` で読む
- 旧ハブ `old/index.html`（約8900行）1枚に全部。IIFE、文言は `T={en,ko,ja}` と `t()`、状態は `tab` / `filter` / `schedule` / `chores` / `kpi`
- データ: `posts.json`（チャンネル・docs・telegramAt）、`book_rows.json`（予約の行）、`chores.json`（いいね・フォロー）、`kpi.json`、`schedule.json`、`plans.json`（企画タブ。月ごとの投稿企画）
- サーバー: `worker/chores-worker.js`（Cloudflare Worker + Durable Object `HubDO`。/chores /book /code /ws）
- 投稿管理の共通（2026-12-08〜。全プロジェクトで1つ）：データは worker の `POST /posts`（KV。NACHA は今までの `nin:posts-*`、ほかは `posts:<project>:*`）、中身の処理は `posts-core.js`（見た目なし）。画面は各サイトのデザインのまま、これを読む（最初は `/nacha/admin/posts/`）。テストは `tests/posts-common.test.mjs`
- 投稿管理の画像（2026-12-09〜）：`worker/posts-images.js`（`/posts-img`。KV `pimg:<project>:<sns>-<YYYY-MM>:<日付>`、1日1枚・原寸・15MBまで。権限は /posts と同じ。`op:'link'` で1時間だけログインなしで取れるリンク（CORS *）＝ Claude が Typefully・Slack のページの中で画像を取る用）。画面は plan.js の `imgBox`（ドラッグでも入る）。2026-12-29〜 どの SNS でも1日に20枚まで入り、丸を押して選んだ1枚か複数枚が「確定」（押した順が投稿の順。`imgBox`・`setPicks`・`bigView`・`bulkBox`）。ほかは「ドラフト」。まだ選んでいない日は「仮」＝おすすめの1枚（`tent`）をカレンダーに見せ、日を開くと全部の案が同じ大きさでならび、1枚選んで「確定する」を押す。取り消しは「確定を取り消す」（仮に戻る）。カレンダーの画像に「✓ 確定」「仮」、月の上に確定の数とまだの日（`fixSum`）（2026-12-29 本人。これからの月も、試案を全部入れておすすめを `imgPick(…,n,true)` で仮にする）。小さい所は軽い画像、押すとFULL SIZE。入れる時に画素が同じ WebP にし（`PostsCore.imgPack`）、自動では消さない。容量と片づけは「⋯」（`storeView`、合計 800MB で止まる）。画面は2026-12-29〜 シンプルな形が最初（`drawSimple`）：カレンダー（はじめ。今月は今日の週から、前は「前の日程を見る」で押すたびに1か月ずつさかのぼり、「前の日程を閉じる」で戻る。週が月をまたぐ時は前の月も読む。韓国時間の日付が変わると開いたままでも切りかわる＝`calCut`・`dayTick`、2026-12-30。下へスクロールすると次の月が続けて出る＝`nextMonths`）・一覧・1日ずつを上のボタンで切りかえ、端末に覚える（`pm-form`）。いままでの画面・全SNS・しぼりこみ・月をつくるは「⋯」（`classic`）。REEL は X・Instagram・IGストーリー（`igs`）の3つ（2026-12-30 本人「REELはX IG IGストーリー3つなのでのせてね」。`plan.js` の `STORY`）。縦長の SNS は画像の箱も規格の比率（`fitBox`）。REEL は軽い画像（`LIGHT`・`PostsCore.imgLight`、品質90）だけを置き、元は Google Drive。日の `drive:{案の番号:URL}` があれば「元の画像を開く（Drive）」が出る（2026-12-30）。テスト `tests/posts-images.test.mjs`
- 投稿管理のバツ（2026-12-30、本人「ばつって投稿管理からクリックできるように」「全部罰も必要」）：使わない画像の印。画像は消えない。日を開いた画面と「大きく見る」で、画像ごとか「全部バツ」で押し、もう一度で戻る。カレンダーには押すボタンを置かない（12/30「ホームカレンダーには罰不要」）。記録は選んだ印と同じ鍵の `bad:[番号]`（`PostsCore.imgPicks(project, sns, date, ns, tent, bad)`、一覧は `bads`）
- 投稿管理のカレンダーの印（2026-12-30、本人「完了、済み（予約済み）、確定にしよ。イメージはじゃまにならないように」「完了より公開がいいね」、枠線の案を選択）：確定（画像が決まった・灰の枠）→ 予約済み（予約管理の仮も含む・太い緑。幅が足りない日だけ「済み」）→ 公開（予約管理の青＝公開を確認した・薄い青の二重線）。仮・バツ・空きは細い線。過ぎた日は状態に関係なく薄く。画像の上に印を重ねない。決めるのは `plan.js` の `calKey`
- 公開: GitHub Pages https://towananika.github.io/remitech/ （service worker なし）
- オーナーページ `owner/`（2026-12-04 に /owner/ から移した）: 入口は `/remitech/`（`owner/` は転送だけ）→ `owner/posts/` 投稿管理（旧名：投稿づくり。2026-12-08 に投稿管理へ戻した）（プロジェクトを選ぶと、そのプロジェクトの投稿管理 `/reel/admin/posts/`・`/yuyu/admin/posts/` を枠の中に出す）・`owner/board/` 投稿管理（旧名：投稿予約ボード・予約管理。説明書は `owner/board/guide/`）（`book_rows.json` と `/book`）・`owner/followers/` KPI（旧名：フォロワー・フォロワーボード。2026-12-10〜 フォロワー・見られた数・反応・投稿数のタブ）（`kpi.json` を見るだけ。X・YouTube・TikTok は毎日 GitHub Actions が自動で記録＝`tools/KPI_REFRESH.md`、IG・FB は手で記録）・`owner/tasks/` タスク（旧バージョンのタスクタブ `old/#tab=task` を枠の中にそのまま出す。2026-12-08）・`owner/settings/`。くわしくは `owner/CLAUDE.md`
- 2026-12-01：古いリポジトリ towananika/remitech などの残りは全部ここへ取り込み済み（PR #219）
- **AIの作業記録 `owner/ai/`（2026-12-24〜）：AI が予約・リプライ・投稿リンク集め・記録などの作業をしたら、成功でも失敗でも `aiLog.add` で「見たもの・判断と理由・操作・結果と確かめ方」を必ず書く。** いいね・フォロー・解除は相手と理由をタスクの記録に1回だけ書き、`aiLog.add` は結果と確かめ方の短い形でよい（2026-12-29）。書き方と決まりは `owner/ai/guide/index.html`

## トークン節約
- **old/index.html を全文読まない。** 先に Grep で行を引き、`Read(offset, limit)` で 30〜150 行だけ読む
  - タブの画面: `function render(Today|Likes|Book|Prep|Prep2|Kpi|Telegram|Guide|Overview|Plan)`
  - タブの切り替え: `function renderNav` / `if (tab === "`
  - 文言: `navTg:` のような key で3言語の行を一度に引く（`-o` で値だけ）
  - CSS: `^\s*\.クラス名`
- 編集は Edit ツールで、一意な短い文字列を狙う。`\u` エスケープや正規表現をシェルのヒアドキュメントに書かない
- 互いに関係ない読み取り・編集・確認は、1回の応答にまとめて並べる
- 大きな変更の前にだけ計画を書く。小さな変更は即実行して報告

## 確かめ方（毎回この順）
1. 構文: `<script>` を抜き出して `node --check`（スクラッチパッドに書き出す）
2. 画面: `python -m http.server 8899 --bind 127.0.0.1` → Browser ペインで開き、`javascript_tool` で表示テキストを読む（スクショは要る時だけ）
3. スマホ幅: `resize_window` mobile で横はみ出しを確認し、desktop に戻す
4. 本物のデータ（kpi.json・サーバー）に書き込む操作は試さない。試していないと報告に書く

## 公開
- コミットはこまめにローカルへ。**push は Hibiki が「プッシュして」「アップして」など公開を指示したときに行う**（「アップして」は「プッシュして」と同じ指示。再確認は不要）
  - **例外: KPIの記録（`kpi.json` だけのコミット）は聞かずに push してよい**（2026-10-07 Hibiki）。他のファイルが混ざるときは従来どおり聞く
- push は `git pull --rebase` → `git push`。その後、公開ファイルに変更の目印が入るまで curl で待つ
- 報告は「公開ファイルに入った」と「端末の画面は未確認」を分けて書く

## 文の決まり
- **準備タブの「ランダムにコピー」の文は25字以下**（IGストーリーのリンクボタンの上限）。文を足す・直すときは必ず25字以下で書く（2026-10-07 Hibiki指定）
  - `posts.json` の各定型文に `"max": 25` がある。超えた文はランダムで引かれず赤く出るが、そもそも作らない
  - 画面に文字数は出さない（不要と言われた）

## セキュリティ
- パスワード・トークンを扱わない。編集パスワードは Hibiki が `worker/set-team-code.ps1` で設定する
