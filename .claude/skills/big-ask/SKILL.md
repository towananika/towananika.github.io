---
name: big-ask
description: 新しく作る・大きく直す・調べる・企画する仕事を始める前に使う。作業を「目標＋外の採点」に直し、その分野の一流の道具と手順を先に調べてから始める。1か所の小さな修正では使わない。
---

# 大きな仕事の始め方（目標・道具・外の採点）

もと：Anthropic の Felix Rieseberg の講演「Be More Ambitious」（本人が「適用して」と言った、2026-12-12）。要約 `/mnt/project-files/hibiki/youtube/rieseberg-ambitious-claude-2026-12.md`。
**始める前に、次の1〜5を3〜6行でユーザーへの最初の報告（またはチェックリスト）に書く。** 長い計画書は作らない。

1. **目標にする**：頼まれた作業を、その先の目標と「達成をどう測るか」に言いかえる。例「このページを直して」→「スマホで横はみ出し0・JSエラー0・3秒以内に出る」。目標に要る道具（データ・環境・アカウント）が足りなければ、何が要るかを先に言う。
2. **一流の道具と手順を先に**：「あなたは専門家です」のような役は使わない（正確さは上がらない）。かわりに先に「この分野の一流は、どんな道具・手順を使い、良し悪しをどう確かめるか」を調べて（Web検索）短く書き、それを使う。
3. **無茶な目標を1つ横に置く**：ふつうの目標のほかに、桁ちがいの目標（例 10秒→5秒なら「0.1秒」）を書き、そこへ近づく案を1つは考える。ただし5の測り方がないときは使わない（それらしい嘘の結果になる）。
4. **外の採点を先に決める**：同じ会話の中で、自分が作ったものを自分で「よい」と採点しない。作る前に、外で測る仕組みを決める。まずすでにあるものを使う：
   - ページ → `check-page` スキル（はみ出し・エラー・404）
   - とわなの科目 → `univ/tools/quality.js`（名門100大学＝100%）
   - autoai → `.claude/rules/autoai-demand.md` の4つの問いと PR のチェック
   - 計算・データ → 本物の数字・出典とつき合わせる小さなスクリプト
   なければ、測る小さなスクリプトを先に作る。数字で測れない大事な成果物（企画・講義・大きなデザイン）だけ、作った会話を知らない新しいサブエージェントに、成果物と物差しだけを渡して採点させてよい（トークンがかかるので小さな仕事ではしない）。
5. **いない専門家を呼ぶ**：この仕事に効くのに、ふだん呼ばない分野を2〜3つ挙げ（例：ゲームならモーションデザイナー・語り手、勉強ページなら学習科学者・編集者）、その分野の一流の確かめ方で1回見なおす。

報告では、4の結果（数字）をそのまま書く。測っていないことは「測っていない」と書く。

## AIL
```
ail@0.4 doc:big-ask asof:2026-12-12
claim: use = 新規作成|大きな修正|調査|企画 の始め; 小修正× | src: user「先のリンクの助言を適用して」2026-12-12 | conf: high
claim: 5 tips = goal+measure, expert tools/process not persona, stretch goal (only w/ measure), outside judge, extra domains | src: Rieseberg "Be More Ambitious" Slush 2026 (要約md) | conf: high
claim: persona doesn't raise accuracy | src: Wharton Prompting Science Report 4, arXiv 2512.05858 | conf: med-high
claim: outside judges reuse = check-page, univ/tools/quality.js, autoai-demand rule+workflow | src: repo | conf: high
claim: fresh subagent judge only for important unmeasurable work (token cost) | src: token-optimization memo | conf: med
```
