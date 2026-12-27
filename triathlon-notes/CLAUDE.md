# トライアスロンの資料（/triathlon-notes/）

2026-12-27 から。本人「アーティファクトを作らない。GITHUBのウェブにのせること」「すでにアーティファクトを作ったのなら、ウェブにのせて削除」。新しいゲーム「トライアスロン」の研究と案を置く。新しい資料もアーティファクトにせず、ここに足す。

- **だれでも読めるページ**：文章は `src/<名前>.md` を直して `node triathlon-notes/tools/build.mjs`。`<名前>/index.html` は作ったものなので手で直さない。`images/` と `reference/` だけは `index.html` を直接直す。
- **オーナーだけのページ**（本人「非公開ページとして」「オーナーとしてログインした私には見せられるようにして」）：リポジトリには暗号文（`enc/*.bin`）だけを置く。題名と一覧も公開しない。元の文章と一覧（`pages.json`）は共有フォルダ `/mnt/project-files/triathlon-web/private/`、BGMのページは `/mnt/project-files/bgm/page/`。
  - 直したら `NOTES_PASS='合言葉' node triathlon-notes/tools/build-private.mjs /mnt/project-files/triathlon-web/private /mnt/project-files/bgm/page`、そのあと `build.mjs`。中身が変わったファイルだけ暗号化し直す。
  - 開き方：共通ログインの札を `hibiki/worker/notes.js` が確かめ、オーナーにだけ鍵を渡す。鍵がまだない最初の1回と、サーバーが使えない時（アドレスに `#key`）だけ合言葉を使う。画面の上だけの判定で開けない。
  - オーナーでない人には「ページが見つかりません」と出す。だれでも読めるページに、オーナーだけのページがあることや題名を書かない。リンクもしない。
  - **元の文章、秘密の設定の名前や中身、合言葉、本人のメールアドレスを、ファイル・コミット・PRの説明・ページの題名に書かない。** このリポジトリは公開で、履歴も残る。
- **ログインの表示**（本人「トライアスロンにログイン機能を導入。とわなにかの統合ログインシステムをもってくる」）：`account.js`。使い方はファイルの先頭。ゲームのサイトからも同じものを読む。統合ログイン（`/login/`、`/triathlon/login/auth.js`）は変えずに使う。
- ページの一覧は `tools/lib.mjs` の `PAGES`（だれでも読めるページだけ）。足したら `build.mjs` で入口も作り直す。
- 引用（`>`）にコピーのボタンを付けるページは、`PAGES` に `copy: 1`（`copy.js`）。
- 図は `::fig 名前.svg | 説明`。md と同じフォルダに SVG を置く（色は `notes.css` の変数）。
- どのページも案なので `noindex`（検索に出さない）。`sitemap.xml` にも入れない。
- 確かめ方：`check-page` スキル。オーナーだけのページは、ログインの代わりを置いて開いて見る。

## AIL
```
ail@0.4 doc:triathlon-notes asof:2026-12-27
claim: 資料はアーティファクトにせずここに置く | src: 本人 2026-12-27 | conf: high
claim: 秘密にふれる資料 = 暗号文だけをリポジトリへ, 元は共有フォルダ | src: 本人「非公開ページとして」2026-12-27 | conf: high
claim: 暗号 = PBKDF2-SHA256(100万回) + AES-256-GCM | src: lock.js, tools/build-private.mjs | conf: high
```
