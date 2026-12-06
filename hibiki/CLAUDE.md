# とわなにか（ひびきのライフサイト）作業メモ

> リポジトリは `towananika/towananika.github.io` の `hibiki/` フォルダ（2026-11-21 に単独リポジトリから移転。URL は同じ）。パスはこのフォルダからの相対、コマンドもこのフォルダで実行する。

ひびき（韓国在住・日本語でやりとり）が幸せに成長し、よい人生を送るための場所。公開: https://towananika.github.io/hibiki/
ひびきは日本語だけで読む（サイトの表示はすべて日本語）。**ハングルは使わない**（原本が韓国語でも）。韓国ならではの言葉は日本語に言いかえ、必要なら「補足」（`> 補足：…`）で説明する（2026-10-11）。新しい内容はトークン節約のため、まず `/mnt/project-files/hibiki/` に md で書き、Webページにするのは頼まれたときだけ（2026-10-11）。ページは文字を少なく、図・メーター・カードで見せる。
勉強の章は HTML を作らず `study/notes/chN.md`（絵の出る md）を書き、`study/view.html?n=chN` で見せる。科目は `study/index.html`（科目えらび）に1枚足す（デジタル経済は `study/digital.html`、食の暮らしは `view.html?n=tradition7`）。難しい言葉は `study/glossary.json` に足す（選んで「あとで聞く」に入れた言葉の答え）。書き方は `study/notes/README.md`、理由は `/mnt/project-files/hibiki/study/token-research.md`。

「人間心理学」を探すときは、既存の教材 [人間理解学 — 自分と人を知る](study/notes/human-understanding.md) を参照する。講座の全体像と、第1〜3講の本文がある。学習ページは `study/view.html?n=human-understanding`。

## 新しいページを足す手順
1. `<name>/index.html` を作る。既存ページ（`timeline/` `study/` `home/`）の head と `:root` の色をそのまま写す（木 `--wood`・セージ `--sage`・青 `--blue`・赤 `--red`、ダークモード対応、`max-width:480px`）。
   見やすさの決まり（2026-12-02）：文字は12px以上、説明文・小さい字は13px以上。色は文字が読める濃さにそろえてある（明るいとき `--muted:#6b6355` `--wood:#85633f` `--sage:#5f7358` `--blue:#52708e` `--red:#a8553f`、暗いとき `--muted:#b8ae9a`）。うすい色に戻さない。
2. head に `<meta name="robots" content="noindex, nofollow">` と `<script src="../sync.js"></script>` を入れる。（`sync.js` は日本語固定（翻訳オフ）と、PCでの拡大（700px以上で1.3倍、1200px以上で1.5倍）も全ページにかける。マージ直後の10分キャッシュで古い版と新しい版がまざらないよう、公開時刻（Last-Modified）をくらべて古いファイルを取り直し、中身が変わっていれば「新しい版に更新しています」を出して読み直す）ログインしていない端末ではページが隠れる（`window.HB_PUBLIC = true` で公開）。
3. 入口 `index.html` の `GROUPS` の合う分類（下の「いまあるページ」）に1行足す。`new: "YYYY-MM-DD"` を付けると7日間「NEW」が出る。
4. ページで保存する値は localStorage の `hibiki-` で始まる鍵に入れる（`sync.js` が端末どうしでそろえる）。
5. スマホ幅（390px）で Playwright のスクリーンショットを撮って確かめる。`sync.js` は route で空にするか、`HibikiSync.open` を平文で差し替える。
6. ブランチ → PR → squash マージ（自分でマージしてよい）。README の一覧にも1行。
7. 検索に出したいページは `search/pages.json` に1件足し、`node tools/build-search.mjs` で `search/index.json` を作り直す。

同じカテゴリのページは新しく分けず、既存ページの下に節として足す（例：`grow/#growth`、`youtube/#instagram`）。ページを統合したら旧URLは転送ページ（`wishes/` `growth/` `instagram/` と同じ形）で残す。

## 個人情報
- リポジトリは公開。住所・お金の額・人生のできごとなど個人のことは平文で置かない。
- `private/<name>.json` に暗号で置く: `node tools/seal.mjs <平文.json> <name>`。平文は共有フォルダ（`/mnt/project-files/hibiki/private/`、`economy/private/`）に置き、リポジトリには入れない。
- ページでは `HibikiSync.open("<name>").then(...)` で読む。null ならロック表示。

## いまあるページ（AI用の地図、2026-12-04 に整理）
分類は2つを別々に持つ（本人の希望 2026-12-04）。①人が見る分類＝入口 `index.html` の `GROUPS`（見やすさ優先、出すページをしぼる）。②AIが使う地図＝この節（全ページ・保存の鍵・暗号の記録・転送ページまで書く。親→子は「→」）。2つの並びは同じでなくてよい。ページを足す・動かすときは両方を直す。
入口 `index.html` の `GROUPS` は7つの分類（各分類に色 `c` とアイコン、ひとこと `sub`。入口では分類ごとに色つきの枠で見せ、よく使うタイルも分類の色）。新しいページは合う分類に足し、分類は増やさない。階層は「入口の分類 → ページ → くわしい分析」の3段まで（4段目はくわしい分析だけ）。フォルダとURLは分類に合わせて動かさない（保存の鍵・暗号の記録・ブックマークが壊れるため）。戻るリンクは1つ上へ（入口へ戻るときは `../#<分類id>` で「← ひびき」）。
- 毎日 `daily`：`productivity/`（今日の一歩、入口の上のカード）・`plan/`（3年計画。中身は `private/plan.json`、4週の✓は `hibiki-plan-v1`）→ `priority/`（いま、これを。判断は `priority/pri.js`）・`board/`（`hibiki-board-v1`）・`notes/`
- 健康 `health`：`health/`（上に健康ボード：元気・睡眠・水・歩く・からだのサイン・湿度をボタンで記録し、調子0〜100と気をつけること、14日の流れ。`hibiki-health-v1` の日ごとの記録（昔の5つの習慣の true/false も答えから作る）。睡眠メモ `hibiki-sleep-v1` の時刻があれば寝た時間に使う。下に体・運動・食事・睡眠。アレルギー検査は `private/allergy.json`）・`sleep/`（睡眠メモと眠っているときの夢。旧 `sleep-dreams/` は転送、投稿は一度だけ引き継ぐ）
- お金（自由） `money`：会計の形で3つの表（`money/fs.js` の切りかえ）：①貸借対照表 `money/assets.html`・②損益計算書 `money/budget.html`・③お金の流れ `invest/salary.html`。入口は①から。／`money/assets.html`（響資産 `hibiki-assets-v1`。上にバランスシート：資産・負債（種類 `debt`）・純資産。保証金は `deposit`、暗号資産は `coin`。投資の配分は `debt` `deposit` を除く。🔒`private/balance.json`）・`invest/`（投資。いちばん上＝「いまの答え」（買ってよい・売る/減らす・待つ。中身は先頭の `ANS` だけ直す。売る/減らすは響資産の持ち物から決まり（1社10%・コイン5%・レバレッジなし・3年以内のお金）で自動、持ち物の名前はリポジトリに書かない）→ 商品ごとの入口 → わたしの計画（箱・流れ `hibiki-invest-flow-v1`・ポートフォリオ・下落買い・複利・所得）→ 考え方 `invest/mind.html`（態度・マインド：方針・4つの決まり・わたしのルール `hibiki-invest-v1`・下がった時の3つ・バフェットなど。2026-12-06 に投資ページから移した。旧 `invest/#rules` `#buffett10` は転送）。わたしの所得の伸び `#income` は指数だけ、金額つきの元は共有フォルダ `invest/income-forecast-2026-12-01.md`）→ `invest/salary.html`（給料から投資へ `hibiki-salary-v1`、🔒`private/salary.json`）・`invest/stocks.html`・`invest/bitcoin.html`（ビットコインのボード。上＝今、下＝日付ごとの記録。中身は先頭の `B` だけ直す。旧 `money/bitcoin.html` は転送）・`invest/leverage.html`（レバレッジETFと1倍版のくらべ。値段は先頭の `L` だけ直す）・`invest/investors.html`（投資家の声：一覧・重み・国の行動・参考の数字（恐怖指数など `SIGNALS`、手で直す）は `invest/investors-data.js`（AI用のデータ。過去の予想と結果・ファンドの成績・出典、重みの計算 `invWeight` `sigWeight`、10点満点）から作る。予報円は `S0` `G` `VIX` を直す）→ `invest/investor.html?id=…`（1人ずつの記録。トランプ `?id=trump` は政策の表と、旧ページのメモ `hibiki-trump-memo-v1`・配分 `hibiki-trump-alloc-v1` も出す）・`invest/realestate.html` → `invest/capital.html`・`money/budget.html`（家計 `hibiki-budget-v1`）・`home/`（住まい）→ `home/value-map.html`・`money/vehicle.html`（乗り物 `hibiki-vehicle-v1`。旧 `taurus.html` `lexus-350e.html` は転送）・`money/`（経済ノート：金利のダッシュボード）→ `report.html` `choices.html` `video.html` `sim.html` `flow.html` `support.html` `cities.html` `yen.html`
- 愛と関係 `love`：`relations/`（🔒気持ちの記録 `private/feelings.json`）・`sns/`
- 自分 `self`：`me/` → `me/quest/`・`about/`・`grow/`・`ask/`・`dreams/`（`hibiki-dreams-v1`、🔒夢の暮らし `private/dream-life.json`）・`timeline/`（`private/timeline.json`）・`made/`（これまで作ったもの：ページ・ドキュメント・スレッドの一覧。データはページ先頭の `G` `D` `TH`。スレッドごとのまとめは共有フォルダ `threads/<日付>-<タイトル>.md`、目次 `threads/README.md`。2026-12-05）
- 学ぶ `learn`：人間心理学（人間理解学の教材へ直接 → `study/view.html?n=human-understanding`）・韓国学（`study/view.html?n=korea-power`、教材は `study/notes/korea-power.md`）・`study/`（科目えらび → `digital.html` `view.html?n=…` `islm.html` `ch7.html` `growth.html` `words.html` `language/` `language/pictures.html`）・`license/`・`bible/`・`agi/`
- 道具 `tools`：`youtube/`（Reader）・`money/yen.html`・`stopwatch/`・`../tool/`・`../remitech/`（REMITECH：ひびきの会社。響の下に置く＝入口の道具から入る。URLは /remitech/ のまま。プロジェクトの並びは HIYOKO・NACHA・REEL・YUYU・RET、2026-12-04）・`../remitech/owner/posts/`（投稿管理）・`../remitech/owner/board/`（予約管理）（オーナーページはリミテクの下 `remitech/owner/`。2026-12-04）
- メニューに出さないもの：`sync/`（ログイン）・`game/charge.html`・転送だけのページ（`wishes/` `growth/` `instagram/` `sleep-dreams/` `money/taurus.html` `money/lexus-350e.html` `money/bitcoin.html` `trump/`）
年齢は `hibiki-life-age` を各ページで共有する。

## 本人について
`/mnt/project-files/hibiki/profile.md` を最初に読む。分かったことは日付つきで追記する。
