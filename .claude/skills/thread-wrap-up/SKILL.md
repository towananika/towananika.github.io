---
name: thread-wrap-up
description: スレッドの作業が終わったとき、あとでスレッドを消しても戻せるように、まとめMD（threads/）と目次と「これまで作ったもの」ページに記録する手順。スレッドを解決（resolve）する前に使う。
---

# スレッドの終わりに記録する

ユーザーの決まり（2026-12-05）：使わないスレッドは消してよいが、その前に MD から戻せること。形は自由（「後で見て分かればいい」）。

1. **公開してよい物か分ける。** リポジトリは公開。住まい・お金・仕事・学校の課題・体・検査・気持ち・人の名前・PCの中身・SNSの運営は公開しない。迷う物も公開しない。気持ち・親密さ・新しい話などのスレッドは、題だけ書く。
2. **話題のMDに節を1つ足す**（2026-12-25 から。同じ話題は1つのMD。すでにページや資料がある物は、写さずリンクだけ）。
   - 公開：`hibiki/made/threads/<話題>.md`（school・courses・learn・how-to-learn・games・site・ai-tools・videos・research）。
   - 個人：`/mnt/project-files/threads/個人/<話題>.md`。書く直前に読み直す（ほかのスレッドも書く）。
   ```
   ## <スレッドの題>（YYYY-MM-DD）
   - 作ったもの／決まったこと／分かったこと／残ったこと：…（PR 番号）
   - スレッド：[ひらく](https://claude.ai/code/project/<project id>?thread=<thread id>)
   ```
3. **公開の分だけ** `hibiki/made/index.html` の配列 `TH` に `["YYYY-MM-DD", "題", "<thread id の cmsg_…Px のあと>", 0, "<話題>"]` を足し、`N` の本数を1つ増やす。個人の題は足さない。新しいページは `G`、ドキュメントは `D` にも。`hibiki:` のPRにして `pr-merge` スキルでマージ。
4. それから thread を resolve する。

まだ記録のないスレッドを見つけたら、ついでに足してよい（2026-12-25 に全289本まで記録ずみ）。

## AIL
```
ail@0.4 doc:thread-wrap-up asof:2026-12-25
claim: 目的 = スレッドを消しても MD で戻せる | src: memory thread-archive, ユーザー 2026-12-05 | conf: high
claim: 置き場 = 公開 made/threads/<話題>.md、個人 共有フォルダ threads/個人/ | src: PR 1669 | conf: high
```
