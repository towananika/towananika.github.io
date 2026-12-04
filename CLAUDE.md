# towananika.github.io（とわなにか）

towananika の公開サイトはすべてこの1つのリポジトリにある（2026-11-21 に統合）。URL はフォルダ名そのまま。

| フォルダ | 公開URL | 中身 | 作業メモ |
|---|---|---|---|
| `board/` | /board/ | `/owner/board/` へ移すだけ（2026-12-01）。 | — |
| `owner/board/` | /owner/board/ | 投稿予約ボード（オーナーだけが見る。全プロジェクト。縦がプロジェクトとチャンネルの行、横が日付。行は `remitech/book_rows.json`、記録はハブの公開 `/book`。ログインなしで見られる。丸を押すと予約完了（ハブの編集用パスワード）。丸をダブルクリック／右クリック（スマホは長押し・2回タップ）で「投稿しない」を理由つきで選ぶ（枠は slots の skip、理由は memos の `skip|枠の鍵`）。予約の印は、オーナー以外（AI など）が押すと黄色の点線の「仮チェック」、オーナーでログインして押すと緑の確定 ✓（memos の `ok|枠の鍵` = `owner:日付`）。**AI は確定しない（仮チェックまで）**。色・右上メニューは `owner/` のものを使う） | — |
| `drive/` | /drive/ | ゲーム「漢江ハイウェイ」（ドライブ。元は claude.ai のアーティファクト。ここではオフラインで動き、記録・チャットは出ない） | — |
| `lang/` | /lang/ | とわな・言語学習（タップで遊ぶ3分ラウンドの言語ゲーム。中国語・新英語・英語（語根・スペル矯正つき）。問題は `lang/data/<言語>.js`、記録はブラウザの localStorage `towana-lang-v1` だけ。新英語＝いつもの英語の読み方のまま、同じ音のつづりをそろえた英語（`lang/data/nen.js` の先頭に決まり）） | — |
| `hibiki/` | /hibiki/ | ひびきのライフサイト | `hibiki/CLAUDE.md` |
| `hiyoko/` | /hiyoko/ | HIYOKO ファンサイト | `hiyoko/AGENTS.md` |
| `nacha/` | /nacha/ | NACHA | `nacha/NACHA_CORE.md` |
| `remitech/` | /remitech/ | REMITECH HUB（2026-12-01：古いリポジトリ towananika/remitech などの残りは全部ここへ取り込み済み（PR #219）。古いリポジトリが消えるまでは、そちらの Pages が /remitech/ を出すことがあるので、公開を確かめる時は注意） | `remitech/CLAUDE.md` |
| `owner/` | /owner/ | オーナーページ（リミテクハブとは別。プロジェクトごとの投稿管理の入口。プロジェクトとSNSは `remitech/posts.json` から読み、投稿管理があるものは `POSTS` に足す。いまは REEL → `/reel/admin/posts/`、YUYU → `/yuyu/admin/posts/`。YUYU の予定と予約完了は `owner/yuyu-plan.js` が YUYU 投稿管理の md（`/yuyu/admin/posts-data.js`）と、このブラウザの `yuyu-admin-marks` から読む（サーバーなし）。`owner/schedule/` は `/owner/board/` へ移すだけ。`owner/settings/` 設定（明るさ）。右上メニューは `owner/owner-nav.js`、色は `owner/owner.css`） | — |
| `reel/` | /reel/ | REEL（PLAY → REVIEW → REWARD の1枚ページ。`reel/login/` はトライアスロンと同じログイン（`triathlon/login/auth.js`）を使う。`reel/mypage/` マイページ、`reel/admin/` 管理ページ（`reel/owner/` はサイト共通のオーナーページ `/owner/` へ移すだけ）（`reel/admin/posts/` 投稿管理：文はリミテクハブの REEL 編集（Worker `/editor`）から読み、リポジトリには置かない）。右上メニューは `reel/site.js`） | — |
| `tool/` | /tool/ | 生活の道具（為替・保証金など） | `tool/CLAUDE.md` |
| `triathlon/` | /triathlon/ | ゲーム「トライアスロン」 | `triathlon/AGENTS.md` |
| `uso/` | /uso/ | ゲーム「ひとりだけ、うそ」（AIが演じる3人のうち1人だけがうそ。話を聞いて見抜く推理。見本の事件はキーなし、AIの事件は Gemini（キーは端末の `hb-gemini-key`、響の読み取りページと同じ）。企画書は project-files の `ai-game/plan.md`） | — |
| `yuyu/` | /yuyu/ | YUYU KANNONDO（カンボジアの観音堂の SNS の記録） | `yuyu/CLAUDE.md` |

- 作業は該当フォルダの中で。そのフォルダの CLAUDE.md / AGENTS.md の決まりに従う。コマンド（`node tools/...` など）もそのフォルダで実行する。
- サイト全体に効くもの: `.nojekyll`（Jekyll なし。`.md` はそのまま配る）、`404.html`（全体で1枚。`nacha/404.html` はここから読む）、`.github/workflows/`（Actions はルートにしか置けない。`hibiki-youtube-reader.yml`、`hibiki-youtube-summary.yml`（Gemini で要約、Secrets の GEMINI_API_KEY）、`tool-rates.yml`、`hibiki-deploy-worker.yml`（hibiki/worker を Cloudflare に公開。Secrets の CLOUDFLARE_API_TOKEN と CLOUDFLARE_ACCOUNT_ID が要る。2026-12-01 に towananika/hibiki から移した））。
- 1つのフォルダの変更が他のフォルダに混ざらないよう、コミットとPRはフォルダごとに分ける。
- 以前の別リポジトリ（towananika/hibiki・nacha・tool・remitech・triathlon）は履歴ごとここに取り込んだ。`git log -- hibiki/` で見られる。
