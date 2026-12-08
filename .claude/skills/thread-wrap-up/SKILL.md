---
name: thread-wrap-up
description: スレッドの作業が終わったとき、あとでスレッドを消しても戻せるように、まとめMD（threads/）と目次と「これまで作ったもの」ページに記録する手順。スレッドを解決（resolve）する前に使う。
---

# スレッドの終わりに記録する

ユーザーの決まり（2026-12-05）：使わないスレッドは消してよいが、その前に MD から戻せること。形は自由（「後で見て分かればいい」）。

1. **まとめMD** を `/mnt/project-files/threads/<YYYY-MM-DD>-<スレッドの題>.md` に書く（日付はスレッドを始めた日）。形：
   ```
   # <スレッドの題>
   - 期間：<始めた日>〜<終えた日>（完了 / 保留 / 答え待ち）
   - スレッド：https://claude.ai/code/project/<project id>?thread=<thread id>

   ## 頼んだこと
   ## やったこと・決まったこと   ← 本人の言葉・数字・PR番号を残す
   ## 作ったもの                  ← ページURL、ドキュメント、ファイル
   ## 残ったこと
   ```
   気持ちや個人の話のスレッド（気持ち・親密さ・新しい話など）は、題だけ記録して中身は書かない。
2. **目次** `/mnt/project-files/threads/README.md` に1行足す（まだ作業中・答え待ちなら「残しておくスレッド」、終わったら「もう使わない候補」）。書く直前に読み直す（ほかのスレッドも書く）。
3. **人が見るページ** `hibiki/made/index.html` の配列 `TH` に `["YYYY-MM-DD", "題", "<thread id の cmsg_…Px のあと>", 0]` を足す（残すなら最後を 1）。新しいページは `G`、ドキュメントは `D` にも。これは `hibiki:` のPRにして `pr-merge` スキルでマージ。
4. それから thread を resolve する。

まだ記録のないスレッドを見つけたら、ついでに足してよい（2026-12-05 以降は抜けが多い）。

## AIL
```
ail@0.4 doc:thread-wrap-up asof:2026-12-09
claim: 目的 = スレッドを消しても MD で戻せる | src: memory thread-archive, ユーザー 2026-12-05 | conf: high
claim: 抜け = threads/ は 2026-12-05 で止まっている(85件) | src: ls threads/ 2026-12-09 | conf: high
```
