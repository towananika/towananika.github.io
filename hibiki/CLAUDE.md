# とわなにか（ひびきのライフサイト）作業メモ

> リポジトリは `towananika/towananika.github.io` の `hibiki/` フォルダ（2026-11-21 に単独リポジトリから移転。URL は同じ）。パスはこのフォルダからの相対、コマンドもこのフォルダで実行する。

ひびき（韓国在住・日本語でやりとり）が幸せに成長し、よい人生を送るための場所。公開: https://towananika.github.io/hibiki/
ひびきは日本語だけで読む（サイトの表示はすべて日本語）。**ハングルは使わない**（原本が韓国語でも）。韓国ならではの言葉は日本語に言いかえ、必要なら「補足」（`> 補足：…`）で説明する（2026-10-11）。新しい内容はトークン節約のため、まず `/mnt/project-files/hibiki/` に md で書き、Webページにするのは頼まれたときだけ（2026-10-11）。ページは文字を少なく、図・メーター・カードで見せる。
勉強の章は HTML を作らず `study/notes/chN.md`（絵の出る md）を書き、`study/view.html?n=chN` で見せる。科目は `study/index.html`（科目えらび）に1枚足す（デジタル経済は `study/digital.html`、食の暮らしは `view.html?n=tradition7`）。難しい言葉は `study/glossary.json` に足す（選んで「あとで聞く」に入れた言葉の答え）。書き方は `study/notes/README.md`、理由は `/mnt/project-files/hibiki/study/token-research.md`。

## 新しいページを足す手順
1. `<name>/index.html` を作る。既存ページ（`timeline/` `study/` `home/`）の head と `:root` の色をそのまま写す（木 `--wood`・セージ `--sage`・青 `--blue`・赤 `--red`、ダークモード対応、`max-width:480px`）。
   見やすさの決まり（2026-12-02）：文字は12px以上、説明文・小さい字は13px以上。色は文字が読める濃さにそろえてある（明るいとき `--muted:#6b6355` `--wood:#85633f` `--sage:#5f7358` `--blue:#52708e` `--red:#a8553f`、暗いとき `--muted:#b8ae9a`）。うすい色に戻さない。
2. head に `<meta name="robots" content="noindex, nofollow">` と `<script src="../sync.js"></script>` を入れる。（`sync.js` は日本語固定（翻訳オフ）と、PCでの拡大（700px以上で1.3倍、1200px以上で1.5倍）も全ページにかける。マージ直後の10分キャッシュで古い版と新しい版がまざらないよう、公開時刻（Last-Modified）をくらべて古いファイルを取り直し、中身が変わっていれば「新しい版に更新しています」を出して読み直す）ログインしていない端末ではページが隠れる（`window.HB_PUBLIC = true` で公開）。
3. 入口 `index.html` の `GROUPS` に1行足す。`new: "YYYY-MM-DD"` を付けると7日間「NEW」が出る。
4. ページで保存する値は localStorage の `hibiki-` で始まる鍵に入れる（`sync.js` が端末どうしでそろえる）。
5. スマホ幅（390px）で Playwright のスクリーンショットを撮って確かめる。`sync.js` は route で空にするか、`HibikiSync.open` を平文で差し替える。
6. ブランチ → PR → squash マージ（自分でマージしてよい）。README の一覧にも1行。
7. 検索に出したいページは `search/pages.json` に1件足し、`node tools/build-search.mjs` で `search/index.json` を作り直す。

同じカテゴリのページは新しく分けず、既存ページの下に節として足す（例：`grow/#growth`、`youtube/#instagram`）。ページを統合したら旧URLは転送ページ（`wishes/` `growth/` `instagram/` と同じ形）で残す。

## 個人情報
- リポジトリは公開。住所・お金の額・人生のできごとなど個人のことは平文で置かない。
- `private/<name>.json` に暗号で置く: `node tools/seal.mjs <平文.json> <name>`。平文は共有フォルダ（`/mnt/project-files/hibiki/private/`、`economy/private/`）に置き、リポジトリには入れない。
- ページでは `HibikiSync.open("<name>").then(...)` で読む。null ならロック表示。

## いまあるページ
入口 `index.html`（グループ分けメニュー）／ `trump/`（トランプの波に乗る：大統領の政策・行動に従い収益を享受する、`hibiki-trump-alloc-v1` `hibiki-trump-checks-v1` `hibiki-trump-memo-v1`）／ `board/`（AIとひびきの投稿・自由な記録、`hibiki-board-v1`）／ `health/`（上に健康ボード：元気・睡眠・水・歩く・からだのサイン・湿度をボタンで記録し、調子0〜100と気をつけること、14日の流れ。`hibiki-health-v1` の日ごとの記録（昔の5つの習慣の true/false も答えから作る）。睡眠メモ `hibiki-sleep-v1` の時刻があれば寝た時間に使う。アレルギー検査は `private/allergy.json`）／ `relations/` ／ `money/`（週間レポートは自動ルーチンが更新）／ `money/budget.html`（家計：所得と費用、`hibiki-budget-v1`）／ `money/assets.html`（響資産：預金と投資。上に「いま安い？」でビットコインと株の最高値からの下がり方と、上がる確率の目安％（手で書き換え）、下に「成長への投資」体・知・心・関係へのリンク。`hibiki-assets-v1`）／ `invest/`（投資：十分いい収益を小さなリスクで。3つの箱（3年以内は株に入れない）・これからのお金の流れ `hibiki-invest-flow-v1`・損の確率・株と債券の割合・データで勝ってきたやり方・韓国の口座の順番・複利（響資産と毎月の額から10/20/30年後）・バフェットの教え・わたしのルール `hibiki-invest-v1`）／ `money/vehicle.html`（乗り物の費用：実費と購入費の月割り、`hibiki-vehicle-v1`）／ `dreams/`（夢日記、`hibiki-dreams-v1`。🔒夢の暮らしは `private/dream-life.json`）／ `plan/`（3年計画：ビジョン・柱・3年→季節→4週。中身は `private/plan.json`、4週の✓は `hibiki-plan-v1`。見直しは4週ごと・季節ごと・1年ごと）／ `priority/`（いま、これを：優先の順番。判断は `priority/pri.js`）／ `home/` ／ `timeline/`（`private/timeline.json`）／ `study/`（放送大学「デジタル経済の理解」）。
年齢は `hibiki-life-age` を各ページで共有する。

## 本人について
`/mnt/project-files/hibiki/profile.md` を最初に読む。分かったことは日付つきで追記する。
