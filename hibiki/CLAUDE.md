# とわなにか（ひびきのライフサイト）作業メモ

> リポジトリは `towananika/towananika.github.io` の `hibiki/` フォルダ（2026-11-21 に単独リポジトリから移転。URL は同じ）。パスはこのフォルダからの相対、コマンドもこのフォルダで実行する。

ひびき（韓国在住・日本語でやりとり）が幸せに成長し、よい人生を送るための場所。公開: https://towananika.github.io/hibiki/
ひびきは日本語だけで読む（サイトの表示はすべて日本語）。**ハングルは使わない**（原本が韓国語でも）。韓国ならではの言葉は日本語に言いかえ、必要なら「補足」（`> 補足：…`）で説明する（2026-10-11）。新しい内容はトークン節約のため、まず `/mnt/project-files/hibiki/` に md で書き、Webページにするのは頼まれたときだけ（2026-10-11）。ページは文字を少なく、図・メーター・カードで見せる。
勉強の章は HTML を作らず `study/notes/chN.md`（絵の出る md）を書き、`study/view.html?n=chN` で見せる。科目は `study/index.html`（科目えらび）に1枚足す（デジタル経済は `study/digital.html`、食の暮らしは `view.html?n=tradition7`）。難しい言葉は `study/glossary.json` に足す（選んで「あとで聞く」に入れた言葉の答え）。書き方は `study/notes/README.md`、理由は `/mnt/project-files/hibiki/study/token-research.md`。

「人間心理学」を探すときは、既存の教材 [人間理解学 — 自分と人を知る](study/notes/human-understanding.md) を参照する。講座の全体像と、第1〜3講の本文がある。学習ページは `study/view.html?n=human-understanding`。

## 新しいページを足す・統合する
手順はスキル `hibiki-add-page`（`/.claude/skills/hibiki-add-page/SKILL.md`）。ページを足す・統合するときだけ読む。

## 個人情報
- リポジトリは公開。住所・お金の額・人生のできごとなど個人のことは平文で置かない。
- `private/<name>.json` に暗号で置く: `node tools/seal.mjs <平文.json> <name>`。平文は共有フォルダ（`/mnt/project-files/hibiki/private/`、`economy/private/`）に置き、リポジトリには入れない。
- ページでは `HibikiSync.open("<name>").then(...)` で読む。null ならロック表示。

## いまあるページ（AI用の地図、2026-12-04 に整理）
分類は2つを別々に持つ（本人の希望 2026-12-04）。①人が見る分類＝入口 `index.html` の `GROUPS`（見やすさ優先、出すページをしぼる）。②AIが使う地図＝この節（全ページ・保存の鍵・暗号の記録・転送ページまで書く。親→子は「→」）。2つの並びは同じでなくてよい。ページを足す・動かすときは両方を直す。
入口 `index.html` の `GROUPS` は7つの分類（各分類に色 `c` とアイコン、ひとこと `sub`。入口では分類ごとに色つきの枠で見せ、よく使うタイルも分類の色）。新しいページは合う分類に足し、分類は増やさない。階層は「入口の分類 → ページ → くわしい分析」の3段まで（4段目はくわしい分析だけ）。フォルダとURLは分類に合わせて動かさない（保存の鍵・暗号の記録・ブックマークが壊れるため）。戻るリンクは1つ上へ（入口へ戻るときは `../#<分類id>` で「← ひびき」）。
- 毎日 `daily`：`productivity/`（今日の一歩、入口の上のカード）・`plan/`（3年計画。中身は `private/plan.json`、4週の✓は `hibiki-plan-v1`）→ `priority/`（いま、これを。判断は `priority/pri.js`）・`board/`（`hibiki-board-v1`）・`notes/`・`fun/`（たのしみラボ：Claude の企画カードに😆🙂🙅で反応→好き度％で次の企画を寄せる・やりたいリストに★・Claude に貼るコピー。企画は `fun/ideas.js` の `IDEAS`（版 v1、`island.html` と共有）。`hibiki-fun-v1`。→ `fun/island.html`（たのしみの島・試作：やりたい＝芽、やった★＝箱の建物。canvas だけの、ななめ上から見る3D。90度ずつ回す）・`fun/town.html`（ジャンル試作1 町づくり：道をなぞって引く・家/店/公園/学校・足りない場所が箱・村→町→市・地図3つ・2本指で拡大・マンガの集中線の山場。`hibiki-town-v1`、ジャンルごとの反応は `hibiki-genre-v1`）・`fun/bus.html`（バスのまち M1：上から見る平らな2D、道路と方向ごとの車線1〜3・住/商/工は1〜3段階で自動・バス停と路線（修正・延長できる）・徒歩/自転車/バス/車を実際の速さで選ぶ・混雑・閉じていても育つ。`hibiki-bus-v1`。版が上がっても町は消さない：`SAVE_VER` と `migrate()` で古いセーブを引き継ぐ）。「楽しいこと」プロジェクト、2026-12-08）
- 健康 `health`：`health/`（上に健康ボード：元気・睡眠・水・歩く・からだのサイン・湿度をボタンで記録し、調子0〜100と気をつけること、14日の流れ。`hibiki-health-v1` の日ごとの記録（昔の5つの習慣の true/false も答えから作る）。睡眠メモ `hibiki-sleep-v1` の時刻があれば寝た時間に使う。下に体・運動・食事・睡眠。アレルギー検査は `private/allergy.json`）・`sleep/`（睡眠メモ・☀️日の出から寝る時刻を逆算するカード（韓国12都市 `SUN_CITIES` から選ぶ・選んだ都市は `hibiki-sleep-v1` の `sunCity`・日の入り/昼の長さ・都市くらべ・夏至冬至でいちばん昼が長い場所。NOAA の式、決まりはカード上の AIL コメント。2026-12-09）・眠っているときの夢（チャットで聞いた夢は `SEED_DREAMS` に足し、続きは `rev` を上げる）。旧 `sleep-dreams/` は転送、投稿は一度だけ引き継ぐ）
- お金（自由） `money`：会計の形で3つの表（`money/fs.js` の切りかえ）：①貸借対照表 `money/assets.html`・②損益計算書 `money/budget.html`・③お金の流れ `invest/salary.html`。入口は①から。／`money/assets.html`（響資産 `hibiki-assets-v1`。上にバランスシート：資産・負債（種類 `debt`）・純資産。保証金は `deposit`、暗号資産は `coin`。投資の配分は `debt` `deposit` を除く。🔒`private/balance.json`）・`invest/`（投資。いちばん上＝「いまの答え」（買ってよい・売る/減らす・待つ。中身は先頭の `ANS` だけ直す。売る/減らすは響資産の持ち物から決まり（1社10%・コイン5%・レバレッジなし・3年以内のお金）で自動、持ち物の名前はリポジトリに書かない）→ 商品ごとの入口 → わたしの計画（箱・流れ `hibiki-invest-flow-v1`・ポートフォリオ・下落買い・複利・所得）→ 考え方 `invest/mind.html`（態度・マインド：方針・4つの決まり・わたしのルール `hibiki-invest-v1`・下がった時の3つ・バフェットなど。2026-12-06 に投資ページから移した。旧 `invest/#rules` `#buffett10` は転送）。情報源の信頼度のものさし＝`invest/trust.js` の `SRC`（0.0〜10.0、「確かめられる・当たった記録・話して得をしない」の平均。`ANS` の行の6つめに情報源と役割の大きさ、2026-12-11）。わたしの所得の伸び `#income` は指数だけ、金額つきの元は共有フォルダ `invest/income-forecast-2026-12-01.md`）→ `invest/salary.html`（給料から投資へ `hibiki-salary-v1`、🔒`private/salary.json`）・`invest/stocks.html`（30社の点数。データは `invest/stocks-data.js`、点数×根拠の信頼度÷10。入口の「いまの答え」の個別株・ポートフォリオの上位3社/10社もここから自動）・`invest/bitcoin.html`（ビットコインのボード。上＝今、下＝日付ごとの記録。中身は先頭の `B` だけ直す。旧 `money/bitcoin.html` は転送）・`invest/leverage.html`（レバレッジETFと1倍版のくらべ。値段は先頭の `L` だけ直す）・`invest/investors.html`（投資家の声：一覧・重み・国の行動・参考の数字（恐怖指数など `SIGNALS`、手で直す）は `invest/investors-data.js`（AI用のデータ。過去の予想と結果・ファンドの成績・出典、重みの計算 `invWeight` `sigWeight`、10点満点）から作る。予報円は `S0` `G` `VIX` を直す）→ `invest/investor.html?id=…`（1人ずつの記録。トランプ `?id=trump` は政策の表と、旧ページのメモ `hibiki-trump-memo-v1`・配分 `hibiki-trump-alloc-v1` も出す）・`invest/realestate.html` → `invest/capital.html`・`money/budget.html`（家計 `hibiki-budget-v1`）・`home/`（住まい）→ `home/value-map.html`・`home/ideal.html`（理想の住処：全国の川辺の町を重みつきでくらべる。重み `hibiki-ideal-w-v5`、候補は先頭の `C`。2026-12-09）・`money/vehicle.html`（乗り物 `hibiki-vehicle-v1`。旧 `taurus.html` `lexus-350e.html` は転送）・`money/`（経済ノート：金利のダッシュボード）→ `report.html` `choices.html` `video.html` `sim.html` `flow.html` `support.html` `cities.html` `yen.html`
- 愛と関係 `love`：`relations/`（🔒気持ちの記録 `private/feelings.json`）・`sns/`
- 自分 `self`：`me/` → `me/quest/`・`about/`・`grow/`・`ask/`・`dreams/`（`hibiki-dreams-v1`、🔒夢の暮らし `private/dream-life.json`）・`timeline/`（`private/timeline.json`）・`made/`（これまで作ったもの：ページ・ドキュメント・スレッドの一覧。データはページ先頭の `G` `D` `TH`。スレッドごとのまとめは共有フォルダ `threads/<日付>-<タイトル>.md`、目次 `threads/README.md`。2026-12-05）
- 学ぶ `learn`：人間心理学（人間理解学の教材へ直接 → `study/view.html?n=human-understanding`）・韓国学（`study/view.html?n=korea-power`、教材は `study/notes/korea-power.md`）・楽しさの科学（`study/view.html?n=fun-science`、教材は `study/notes/fun-science.md`。「楽しいこと」プロジェクトの1つめ、2026-12-08）・愛される遊びの研究（`study/view.html?n=loved-play`、教材は `study/notes/loved-play.md`。メニューには出さず、勉強の科目えらび・楽しさの科学・たのしみラボからつなぐ、2026-12-08）・`study/`（科目えらび。外の講座 IFPK オンライン講座（AFPK の協会の教室、ログインが必要、とわな大学には載せない、2026-12-10）へのカードもここ → `digital.html` `view.html?n=…` `islm.html` `ch7.html` `growth.html` `words.html` `language/` `language/pictures.html`）・`license/`・`bible/`・`agi/`・`ail/`（AI言語 AIL の公開仕様。わざと公開：`sync.js` なし・検索エンジンに出す。版を上げたら変更履歴に1行。新しい資料への使い方は `#v04`）
- 道具 `tools`：`youtube/`（Reader）・`money/yen.html`・`stopwatch/`・`../tool/#/counter`（カウンターへ直接、2026-12-11）・`../tool/`・`../remitech/`（REMITECH：ひびきの会社。響の下に置く＝入口の道具から入る。URLは /remitech/ のまま。プロジェクトの並びは HIYOKO・NACHA・REEL・YUYU・RET、2026-12-04）・`../remitech/owner/posts/`（投稿管理）・`../remitech/owner/board/`（予約管理）（オーナーページはリミテクの下 `remitech/owner/`。2026-12-04）
- メニューに出さないもの：`sync/`（ログイン）・`game/charge.html`・転送だけのページ（`wishes/` `growth/` `instagram/` `sleep-dreams/` `money/taurus.html` `money/lexus-350e.html` `money/bitcoin.html` `trump/`）
年齢は `hibiki-life-age` を各ページで共有する。

## 本人について
`/mnt/project-files/hibiki/profile.md` を最初に読む。分かったことは日付つきで追記する。
