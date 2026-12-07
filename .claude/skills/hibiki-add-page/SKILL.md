---
name: hibiki-add-page
description: ひびきのサイト（hibiki/）に新しいページを足す・ページを統合するときの手順。head の写し方、sync.js、GROUPS、localStorage の鍵、確かめ方、検索への登録。
---

# hibiki に新しいページを足す

パスは `hibiki/` からの相対。コマンドも `hibiki/` で実行する。

1. `<name>/index.html` を作る。既存ページ（`timeline/` `study/` `home/`）の head と `:root` の色をそのまま写す（木 `--wood`・セージ `--sage`・青 `--blue`・赤 `--red`、ダークモード対応、`max-width:480px`）。
   見やすさの決まり（2026-12-02）：文字は12px以上、説明文・小さい字は13px以上。色は文字が読める濃さにそろえてある（明るいとき `--muted:#6b6355` `--wood:#85633f` `--sage:#5f7358` `--blue:#52708e` `--red:#a8553f`、暗いとき `--muted:#b8ae9a`）。うすい色に戻さない。
2. head に `<meta name="robots" content="noindex, nofollow">` と `<script src="../sync.js"></script>` を入れる。（`sync.js` は日本語固定（翻訳オフ）と、PCでの拡大（700px以上で1.3倍、1200px以上で1.5倍）も全ページにかける。マージ直後の10分キャッシュで古い版と新しい版がまざらないよう、公開時刻（Last-Modified）をくらべて古いファイルを取り直し、中身が変わっていれば「新しい版に更新しています」を出して読み直す）ログインしていない端末ではページが隠れる（`window.HB_PUBLIC = true` で公開）。
3. 入口 `index.html` の `GROUPS` の合う分類（下の「いまあるページ」）に1行足す。`new: "YYYY-MM-DD"` を付けると7日間「NEW」が出る。
4. ページで保存する値は localStorage の `hibiki-` で始まる鍵に入れる（`sync.js` が端末どうしでそろえる）。
5. スマホ幅（390px）で Playwright のスクリーンショットを撮って確かめる。`sync.js` は route で空にするか、`HibikiSync.open` を平文で差し替える。
6. ブランチ → PR → squash マージ（自分でマージしてよい）。README の一覧にも1行。
7. 検索に出したいページは `search/pages.json` に1件足し、`node tools/build-search.mjs` で `search/index.json` を作り直す。

同じカテゴリのページは新しく分けず、既存ページの下に節として足す（例：`grow/#growth`、`youtube/#instagram`）。ページを統合したら旧URLは転送ページ（`wishes/` `growth/` `instagram/` と同じ形）で残す。
