# REEL（/reel/）

PLAY → REVIEW → REWARD の1枚ページ。
- `login/` はトライアスロンと同じログイン（`triathlon/login/auth.js`）を使う。
- `mypage/` マイページ、`admin/` 管理ページ（2026-12-29 から鍵つき。REEL の関係者以上。元は共有フォルダ `/mnt/project-files/locked/reel/`、作り直しは `lock/CLAUDE.md`）。
- 2026-12-18 から REEL の投稿管理は REMITECH の共通の投稿管理（`/remitech/plan/#p=reel`、サーバー `/posts` の reel）。10月〜1月の文はそこへ写した。下の `admin/posts/` は前の記録を見るだけ（「移りました」の案内つき）。新しい月の文は共通の投稿管理に入れる
- `admin/posts/` 投稿管理（旧）：文はリミテクハブの REEL 編集（Worker `/editor`）から読み、リポジトリには置かない。
- `owner/` はオーナーページの投稿づくり `/remitech/owner/posts/#reel` へ移すだけ。
- 右上メニューは `site.js`。
