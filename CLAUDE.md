# towananika.github.io（とわなにか）

towananika の公開サイトはすべてこの1つのリポジトリにある（2026-11-21 に統合）。URL はフォルダ名そのまま。

| フォルダ | 公開URL | 中身 | 作業メモ |
|---|---|---|---|
| `board/` | /board/ | `/remitech/owner/board/` へ移すだけ（2026-12-01）。 | — |
| `remitech/owner/board/` | /remitech/owner/board/ | 投稿管理（旧名：投稿予約ボード・予約管理。2026-12-04 改名。説明は `guide/` 説明書）（2026-12-04 に /owner/board/ から移した。旧URLは転送）（オーナーだけが見る。全プロジェクト。縦がプロジェクトとチャンネルの行、横が日付。行は `remitech/book_rows.json`、記録はハブの公開 `/book`。ログインなしで見られる。丸を押すと予約完了（ハブの編集用パスワード）。丸をダブルクリック／右クリック（スマホは長押し・2回タップ）で「投稿しない」を理由つきで選ぶ（枠は slots の skip、理由は memos の `skip|枠の鍵`）。予約の印は、オーナー以外（AI など）が押すと黄色の点線の「仮チェック」、オーナーでログインして押すと緑の確定 ✓（memos の `ok|枠の鍵` = `owner:日付`）。**AI は確定しない（仮チェックまで）**。色・右上メニューは `remitech/owner/` のものを使う） | — |
| `drive/` | /drive/ | ゲーム「漢江ハイウェイ」（ドライブ。元は claude.ai のアーティファクト。ここではオフラインで動き、記録・チャットは出ない） | — |
| `login/` | /login/ | とわなにか共通ログイン（2026-12-04）。全プロジェクトで1つのアカウント（Firebase：Google かメール＋パスワード。メール登録は確認メールのリンクを押すまで「確認ずみ」にならず、サーバーは確認ずみのメールだけを信じる）。各サイトのログインボタンは `/login/?next=<戻るパス>` へ。仕組みは `triathlon/login/auth.js`。役割（関係者・管理者など）はプロジェクトごと | — |
| `univ/` | /univ/ | とわな大学（日本語名、2026-12-06。英語は Towana University（2026-12-06 に Academy から変更）。物語で学ぶオンラインの大学：英語学科・教養学科・心理・哲学・AI・韓国学・日本学・中国語圏の学科。2026-12-05 に /lang/ から移した。大学のサイトはトップ `/univ/` と `about/` 大学案内・`academics/` 学部と学科・`admissions/` 入学・`students/` 在学生の方へ（2026-12-06 に `life/` 学生生活から改名、`life/` は転送。5つのまとめ＋その下の項目は `students/<まとめ>/<項目>/`）・`news/` お知らせ（中身は `app.js` の `uniSite`、お知らせは `NEWS`）。科目は `univ/data/`（英語は `en.js`、教養は `la.js` と `c-<科目>.js`、学科は `depts.js`）、記録はブラウザの localStorage `towana-lang-v1`（キーの名前は移す前のまま）。ログインした人だけ Firestore `langProgress/{uid}` に写す（`univ/CLOUD.md`）。サービスワーカーの写しは `towana-univ-vNN`。**科目の内容を変えるのは月の区切りだけ、変えた科目に `sj.ed='YYYY-MM'`（誤字・バグはいつでも、版は変えない）**） | `univ/METHOD.md` |
| `lang/` | /lang/ | 転送だけ（2026-12-05 にとわな大学（当時はとわなアカデミー）を `/univ/` へ移した。`#` 以降もそのまま渡す。`lang/sw.js` は古いサービスワーカーの写しを消して外すだけ） | — |
| `hibiki/` | /hibiki/ | ひびきのライフサイト | `hibiki/CLAUDE.md` |
| `hiyoko/` | /hiyoko/ | HIYOKO ファンサイト | `hiyoko/AGENTS.md` |
| `nacha/` | /nacha/ | NACHA | `nacha/NACHA_CORE.md` |
| `remitech/` | /remitech/ | REMITECH HUB（2026-12-01：古いリポジトリ towananika/remitech などの残りは全部ここへ取り込み済み（PR #219）。古いリポジトリが消えるまでは、そちらの Pages が /remitech/ を出すことがあるので、公開を確かめる時は注意） | `remitech/CLAUDE.md` |
| `owner/` | /owner/ | 転送だけ（2026-12-04 にオーナーページをリミテク（REMITECH。オーナーが Corex とともにやっている会社で、各プロジェクトはそこでやっている）の下 `remitech/owner/` へ移した。`/owner/` → `/remitech/owner/posts/`、`board/` `schedule/` → `/remitech/owner/board/`、`settings/` → `/remitech/owner/settings/`）。オーナーページは `remitech/owner/`（旧 `/remitech/owner/` はハブのオーナー管理タブへの転送だったが、2026-12-04 からこのページ。ハブのオーナー管理は `/remitech/#tab=owner`）：入口（投稿管理と予約管理を選ぶ）・`posts/` 投稿管理（プロジェクトを選ぶと、そのプロジェクトの投稿管理を枠の中に出す。プロジェクトとSNSは `remitech/posts.json`、投稿管理があるものは `POSTS` に足す。いまは REEL → `/reel/admin/posts/`、YUYU → `/yuyu/admin/posts/`）・`board/` 予約管理・`settings/` 設定（明るさ）。YUYU の予定は `remitech/owner/yuyu-plan.js` が `/yuyu/admin/posts-data.js` と `yuyu-admin-marks` から読む。右上メニューは `remitech/owner/owner-nav.js`、色は `remitech/owner/owner.css` | `remitech/CLAUDE.md` |
| `reel/` | /reel/ | REEL（PLAY → REVIEW → REWARD の1枚ページ。`reel/login/` はトライアスロンと同じログイン（`triathlon/login/auth.js`）を使う。`reel/mypage/` マイページ、`reel/admin/` 管理ページ（`reel/owner/` はオーナーページの投稿管理 `/remitech/owner/posts/#reel` へ移すだけ）（`reel/admin/posts/` 投稿管理：文はリミテクハブの REEL 編集（Worker `/editor`）から読み、リポジトリには置かない）。右上メニューは `reel/site.js`） | — |
| `tool/` | /tool/ | 生活の道具（為替・保証金など） | `tool/CLAUDE.md` |
| `triathlon/` | /triathlon/ | ゲーム「トライアスロン」 | `triathlon/AGENTS.md` |
| `uso/` | /uso/ | ゲーム「ひとりだけ、うそ」（AIが演じる3人のうち1人だけがうそ。話を聞いて見抜く推理。見本の事件はキーなし、AIの事件は Gemini（キーは端末の `hb-gemini-key`、響の読み取りページと同じ）。企画書は project-files の `ai-game/plan.md`） | — |
| `asobi/` | /asobi/ | あそびの好みさがし（2026-12-05。1分のミニゲームを遊んで1タップで評価→好きなゲームの種類を％で。記録は localStorage `asobi-taste-v1`。結果はコピーしてAIに貼れる。ミニゲームは `MINI.<id>`、一覧は `GAMES`） | — |
| `nyanya/` | /nyanya/ | ゲーム「にゃん屋（仮）」（2026-12-05。ねこの屋台、絵文字の材料を2つまぜて料理を投げる。企画書は project-files の `emoji-game/plan.md`。記録は localStorage `nyanya-v1`。レシピは `RECIPES`、夜は `NIGHTS`） | — |
| `yuyu/` | /yuyu/ | YUYU KANNONDO（カンボジアの観音堂の SNS の記録） | `yuyu/CLAUDE.md` |

- 作業は該当フォルダの中で。そのフォルダの CLAUDE.md / AGENTS.md の決まりに従う。コマンド（`node tools/...` など）もそのフォルダで実行する。
- サイト全体に効くもの: `.nojekyll`（Jekyll なし。`.md` はそのまま配る）、`404.html`（全体で1枚。`nacha/404.html` はここから読む）、`.github/workflows/`（Actions はルートにしか置けない。`hibiki-youtube-reader.yml`、`hibiki-youtube-summary.yml`（Gemini で要約、Secrets の GEMINI_API_KEY）、`tool-rates.yml`、`hibiki-deploy-worker.yml`（hibiki/worker を Cloudflare に公開。Secrets の CLOUDFLARE_API_TOKEN と CLOUDFLARE_ACCOUNT_ID が要る。2026-12-01 に towananika/hibiki から移した））。
- 1つのフォルダの変更が他のフォルダに混ざらないよう、コミットとPRはフォルダごとに分ける。
- 以前の別リポジトリ（towananika/hibiki・nacha・tool・remitech・triathlon）は履歴ごとここに取り込んだ。`git log -- hibiki/` で見られる。
