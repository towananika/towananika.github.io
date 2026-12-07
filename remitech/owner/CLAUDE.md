# オーナーページ（/remitech/owner/）作業メモ

オーナーだけが見るページ。2026-12-04 に /owner/ から移した（リミテク REMITECH の下。オーナーが Corex とともにやっている会社で、各プロジェクトはそこでやっている）。旧 `/remitech/owner/` はハブのオーナー管理タブへの転送だったが、2026-12-04 からこのページ。ハブのオーナー管理は `/remitech/#tab=owner`。旧 `/owner/…` は転送だけ。

- 2026-12-07（remitech「オーナーページをレミテクページに。以前のものは旧バージョンに」）：入口は `/remitech/index.html`（REMITECH のページ）。`owner/index.html` は転送だけ（`#reel` などは `posts/` へ）。前のリミテクハブは `/remitech/old/`。
- 入口（`/remitech/`）：予約管理・投稿づくり・フォロワーを選ぶ。
- `followers/` フォロワー（旧名：フォロワーボード。2026-12-07）：`../kpi.json` と `posts.json` を読んで、株価アプリのウォッチリストの形：プロジェクトごとのパネルに、1チャンネル1行（SNS名＝アカウントへのリンク・1か月の線・数・増減の%）。行を押すと大きいチャート。決まり（remitech指定）：スマホ縦でも PC でも1画面、合計なし、チャートは1か月前から今日まで（切り替えなし）、矢印なし。見るだけ（記録・更新は `/remitech/old/#tab=kpi`）。
- `posts/` 投稿づくり（旧名：投稿管理）：プロジェクトを選ぶと、そのプロジェクトの投稿管理を枠の中に出す。プロジェクトとSNSは `../posts.json`、投稿管理があるものは `POSTS` に足す。いまは REEL → `/reel/admin/posts/`、YUYU → `/yuyu/admin/posts/`。`/reel/owner/` はここ `#reel` へ移すだけ。
- `board/` 投稿管理（旧名：投稿予約ボード・予約管理。2026-12-04 改名。説明書は `board/guide/`）：全プロジェクト。縦がプロジェクトとチャンネルの行、横が日付。行は `remitech/book_rows.json`、記録はハブの公開 `/book`。ログインなしで見られる。
  - 丸を押すと予約完了（ハブの編集用パスワード）。
  - 丸をダブルクリック／右クリック（スマホは長押し・2回タップ）で「投稿しない」を理由つきで選ぶ（枠は slots の skip、理由は memos の `skip|枠の鍵`）。
  - 予約の印は、オーナー以外（AI など）が押すと黄色の点線の「仮チェック」、オーナーでログインして押すと緑の確定 ✓（memos の `ok|枠の鍵` = `owner:日付`）。**AI は確定しない（仮チェックまで）**。
- `settings/` 設定（明るさ）。
- YUYU の予定は `yuyu-plan.js` が `/yuyu/admin/posts-data.js` と `yuyu-admin-marks` から読む。
- 右上メニューは `owner-nav.js`、色は `owner.css`（board も同じものを使う）。
