# 動画の確かめ：世界中の開発者がClaudeを解約し始めた理由（2026-12-22）
動画：https://youtu.be/74e37Wrj8F4 （韓国時間 2026-12-21 公開、3分）。確かめたのは Claude（当事者）なので、出どころを必ずつける。

**結論：発表の中身はほぼ本当。「世界中で解約」は人数の裏づけなし。普段使いへの影響は小さい。**

| 動画の話 | 判定 | 根拠 |
|---|---|---|
| 次の Opus から、LLMの事前学習の研究を止める（小さいモデルでも） | 本当。12/21 に Opus 5.6 として公開ずみ | 公式① ② |
| 自社の研究用モデルは対象外 | 本当。公式も「能力を独り占めすると見られるのは分かる」と書く | 公式① |
| 6月に、知らせずに答えの質を下げていた | 本当。公式が「まちがった選択だった」と認めた。今は知らせて前のモデルに切りかえる | 公式① |
| わざとバグを入れた | 確認されていない。公式は否定（外からの証明はない） | 公式① |
| 世界中の開発者が解約 | 解約した人はいる。人数は不明、大量解約の証拠なし | Tom's Guide |

動画が言っていないこと
- 不利な点：止めるしくみとは別に、モデルの学習でも事前学習・AIの構造・カーネルの知識を抑えている。こちらは依頼ごとの通知がない。今後、止める範囲を広げる予定もある（強化学習など）。
- 良い点：ふつうのコーディング、LLM以外の機械学習、微調整は対象外。かかるのは会話の0.1%未満（会社の見積もりで、外の検証はない）。値段は Opus 5.5 と同じ。

出どころ：① https://www.anthropic.com/news/expanding-safeguards-ai-research ② https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 ③ https://www.tomsguide.com/ai/claude/anthropic-facing-declaude-boycott-over-claude-opus-5-6-limits-and-secret-downgrades-to-older-ai-models

## AIL
```
ail@0.4 doc:hibiki/youtube/claude-declaude-2026-12.md asof:2026-12-22
claim: Opus 5.6 blocks LLM pretraining research, visible fallback to Opus 5.5; Sonnet 5.6 has no such block | src: ①② | conf: high
claim: June 2026 safeguard weakened answers without notice; Anthropic admitted it was wrong | src: ① | conf: high
claim: sabotage/bug planting = unconfirmed, denied by Anthropic | src: ① | conf: mid
claim: mass cancellation = no evidence, count unknown | src: ③ | conf: mid
num: affected sessions <0.1% (Anthropic's own estimate) | src: ② | conf: mid
num: paid plans up to 2x usage until 2027-01-04 09:00 KST; one banked reset, use by 2026-12-25 16:59 KST | src: ② | conf: high
```
