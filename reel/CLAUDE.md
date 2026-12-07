# REEL（/reel/）

PLAY → REVIEW → REWARD の1枚ページ。
- `login/` はトライアスロンと同じログイン（`triathlon/login/auth.js`）を使う。
- `mypage/` マイページ、`admin/` 管理ページ。
- `admin/posts/` 投稿管理：文はリミテクハブの REEL 編集（Worker `/editor`）から読み、リポジトリには置かない。
- `owner/` はオーナーページの投稿づくり `/remitech/owner/posts/#reel` へ移すだけ。
- 右上メニューは `site.js`。
