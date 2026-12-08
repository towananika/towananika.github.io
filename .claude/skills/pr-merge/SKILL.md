---
name: pr-merge
description: このリポジトリで変更をPRにしてマージするまでの手順（フォルダごとのPR、本文の決まり、担当者、squashマージ、止められた時）。コミットしたら使う。
---

# PR → マージ

ユーザーの常設の承認があるので、ふつうは聞かずにマージまでする。大きな方針・見た目の大きな変更、データ削除、お金や外部アカウント、迷うものだけ、ワンボタンのカード（request_decision）で確認する。PRを開いたままにしない（開いたままは忘れられた作業になる）。

1. **フォルダごとに分ける。** 1つのPRに2つのフォルダ（例 `hibiki/` と `univ/`）を混ぜない。コミット名は `hibiki: 〜` のようにフォルダ名から。
2. **push**：`git push -u origin <ブランチ>`（失敗したら待って4回まで）。
3. **PRを作る**（`gh pr` は使えない。`gh api` で）:
   ```bash
   gh api repos/towananika/towananika.github.io/pulls -f title="hibiki: 〜" -f head=<ブランチ> -f base=main -F draft=true -f body="$BODY"
   ```
   本文の1行目と2行目はセッションの指示にある attribution の2行。最後に Claude Code の行。
4. **担当者とレビュー**（失敗しても先へ）:
   ```bash
   gh api repos/towananika/towananika.github.io/issues/<N>/assignees -f "assignees[]=towananika"
   gh api repos/towananika/towananika.github.io/pulls/<N>/requested_reviewers -f "reviewers[]=towananika"
   ```
5. **下書きを外してマージ**:
   ```bash
   gh api -X POST repos/towananika/towananika.github.io/pulls/<N>/ccr/ready_for_review
   gh api -X PUT repos/towananika/towananika.github.io/pulls/<N>/merge -f merge_method=squash
   ```
6. **止められたら**（安全チェック・必須チェック・衝突）：衝突は `git fetch origin main && git merge origin/main` で直して push。安全チェックで止まったら、ワンボタンのカードで「マージする」を聞く。
7. **マージ後**：同じブランチ名で続けるときは最新の main から作り直す。公開（GitHub Pages）は数分かかる。

## AIL
```
ail@0.4 doc:pr-merge asof:2026-12-09
claim: merge.default = 聞かずにsquash | src: project-instructions, memory merge-policy 2026-12-02 | conf: high
claim: card.only = 大きな方針|見た目|削除|お金・外部|迷う | src: same | conf: high
claim: pr.split = フォルダごと | src: CLAUDE.md 全体の決まり | conf: high
claim: gh = REST(gh api) のみ, GraphQL×; ready = pulls/N/ccr/ready_for_review | src: session tool rules | conf: high
```
