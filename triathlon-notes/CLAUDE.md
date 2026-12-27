# トライアスロンの資料（/triathlon-notes/）

2026-12-27 から。本人「アーティファクトを作らない。GITHUBのウェブにのせること」「すでにアーティファクトを作ったのなら、ウェブにのせて削除」。新しいゲーム「トライアスロン」の研究と案を置く。新しい資料もアーティファクトにせず、ここに足す。

- **だれでも読めるページ**：文章は `src/<名前>.md` を直して `node triathlon-notes/tools/build.mjs`。`<名前>/index.html` は作ったものなので手で直さない。`images/` と `reference/` だけは `index.html` を直接直す。
- **合言葉のページ**（本人「非公開ページとして」）：秘密の設定にふれる資料。リポジトリには暗号文（`enc/*.bin`）だけを置く。元の文章はプロジェクトの共有フォルダ `/mnt/project-files/triathlon-web/private/`、BGMのページは `/mnt/project-files/bgm/page/`。
  - 直したら `NOTES_PASS='合言葉' node triathlon-notes/tools/build-private.mjs /mnt/project-files/triathlon-web/private /mnt/project-files/bgm/page`。合言葉は本人が持っている。
  - **元の文章、秘密の設定の名前や中身、合言葉を、ファイル・コミット・PRの説明・ページの題名に書かない。** このリポジトリは公開で、履歴も残る。
  - 公開ページに秘密の設定が入るときは、そのページごと合言葉のほうへ移す。どれが秘密かはプロジェクトメモリの世界観のメモを見る。
- ページの一覧は `tools/lib.mjs` の `PAGES`（`lock: 1` が合言葉のページ）。足したら `build.mjs` で入口も作り直す。
- **オーナーのログイン**（本人「非公開のことだが、オーナーとしてログインした私には見せられるようにして」）：鍵は `hibiki/worker/notes.js` が、共通ログインの札を確かめてオーナーにだけ渡す。オーナーがログインして合言葉を1回入れると、鍵がサーバーに置かれ、次からはログインだけで開く。画面の上だけの判定で開けない。
- 引用（`>`）にコピーのボタンを付けるページは、`PAGES` に `copy: 1`（`copy.js`）。
- 図は `::fig 名前.svg | 説明`。md と同じフォルダに SVG を置く（色は `notes.css` の変数）。
- どのページも案なので `noindex`（検索に出さない）。`sitemap.xml` にも入れない。
- 確かめ方：`check-page` スキル。合言葉のページは、実際に合言葉で開いて見る。

## AIL
```
ail@0.4 doc:triathlon-notes asof:2026-12-27
claim: 資料はアーティファクトにせずここに置く | src: 本人 2026-12-27 | conf: high
claim: 秘密にふれる資料 = 暗号文だけをリポジトリへ, 元は共有フォルダ | src: 本人「非公開ページとして」2026-12-27 | conf: high
claim: 暗号 = PBKDF2-SHA256(100万回) + AES-256-GCM | src: lock.js, tools/build-private.mjs | conf: high
```
