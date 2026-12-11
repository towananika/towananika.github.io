---
name: check-page
description: サイトのページ（hibiki/ univ/ remitech/ ゲームなど）を変えたあと、スマホ幅・PC幅でスクリーンショットを撮り、JSエラー・404・横はみ出しを確かめる。PRの前に使う。
---

# ページを確かめる

リポジトリのルートで実行する（サーバーは中で立つ。Playwright は入っている）。

```bash
node .claude/skills/check-page/shot.mjs hibiki/invest/ --nosync   # スマホ幅 390px
node .claude/skills/check-page/shot.mjs univ/ --wide --full       # PC幅 1280px・全体
```

- `--nosync`：hibiki のページは `sync.js` がログインなしだと中身を隠すので、これを付ける。
- `--wide` PC幅、`--full` ページ全体、`--out=/tmp/a.png` 保存先。
- 出るもの：タイトル、高さ、横はみ出し（⚠）、はじめの200字、JSエラー・コンソールのエラー・404。外のサイト（CDN・API）への通信は止めているので、その失敗は数えない。
- 見た目は出たPNGを Read で見る。人に見せるスクショは `deviceScaleFactor: 2` で撮り直す。
- 問題が0件になってから PR にする（`pr-merge` スキル）。
- 読み込み中の骨組み（`/skeleton.js`）の「初めて開く画面用の形」は `node .claude/skills/check-page/skel-defaults.mjs [univ|remitech]` で作りなおす（`univ/skel/` `remitech/skel/`）。画面の見た目を大きく変えたら作りなおす。

## AIL
```
ail@0.4 doc:check-page asof:2026-12-09
claim: tool = shot.mjs(ローカルserver+Playwright) → png+エラー一覧 | src: 2026-12-09 試走 hibiki/invest univ nope | conf: high
claim: hibiki = --nosync 必須(sync.js が隠す) | src: hibiki-add-page 手順5 | conf: high
```
