# フォロワー数の記録

## 毎日の自動記録（2026-12-10〜、PC 不要）
- `.github/workflows/remitech-kpi-daily.yml` が韓国時間の毎日 07:17 と 19:17 に `tools/kpi_daily.py` を動かし、`kpi.json` だけを main にコミットする（GitHub Actions のボット）。Actions の画面から手動でも動かせる（workflow_dispatch）。
- 取るもの：X（api.fxtwitter.com、だめなら api.vxtwitter.com。following も）・YouTube（公開ページ）・TikTok（playwright）。
- IG・FB はログインが要るので取らない。毎日 Chrome を使う作業（リプライ・投稿確認）のついでにプロフィールの数を読み、`source: manual` で記録する。
  - 記録は PR なしで1回の呼び出し：`gh api -X POST repos/towananika/towananika.github.io/actions/workflows/remitech-kpi-daily.yml/dispatches -f ref=main -f "inputs[manual]=hiyoko:IG=3150, hiyoko:FB=49"`（先頭に `2026-12-09 ` で日付指定、未来日は不可）。Actions のボットが `kpi.json` にコミットする。
  - 書式は `チャンネルid:SNS=数`（SNS は IG・FB・X・TT・YT）。1,200 のようなカンマ入りも可。
- KPI（2026-12-10〜、KPI ページの「見られた数・反応・投稿数」）：X の行に `views7`・`eng7`・`posts7`（fxtwitter の最近の投稿から、この7日）、YouTube の行に `views`（総再生）、TikTok の行に `hearts`・`videos`（累計）。累計の7日の差はページで出す。IG の投稿数は manual の `hiyoko:IG.posts=488`。
- 結果は `kpi.json` の `daily`（ran・ok・failed）。フォロワーページは SNS ごとの最終更新日と、取れなかったものを出す。
- 同じ日の `manual` 行は上書きしない。前回の半分以下・3倍超は書かない。

## 旧：更新ボタン（PC の posts_poll.py 頼み。2026-12-07 に PC 側で失敗して止まった）


KPI画面の「更新」でYouTube・Instagram・TikTokの取得を依頼する。
X・Facebookは従来どおり数字を押して手入力する。

- KPIは `/fetchreq?scope=kpi` の独立した依頼として管理する。
- 既存の `tools/posts_poll.py` が2分ごとに依頼を確認する。依頼がなければ取得しない。
- 実行PCが動いていない場合は待機し、画面はタイムアウトを表示する。
- `tools/kpi_manual.py` は公開ブランチの一時cloneで取得・記録し、`kpi.json`だけを公開する。
- 全取得失敗なら保存しない。一部成功なら成功分を保存し、取得失敗の件数を表示する。
- 古い定時実行が `tools/kpi_fetch.py` を引数なしで呼んでも、取得・保存せず終了する。

反映にはサイトとWorkerの公開、および実行PCへの最新コードの取り込みが必要。
実行PCの古い定時タスクは削除してよい。投稿確認の定時タスクと依頼監視タスクは残す。
この環境からWindowsのタスクスケジューラ自体は変更できない。
