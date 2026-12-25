# 「GPT 無料版を30万ウォン版に変える方法」の確かめ（2026-12-22）

動画：https://www.youtube.com/shorts/lnksbBy4q4E（2025-07-30、42秒、約138万回）。説明文なし、自動字幕で読んだ。

結論：**もう使えない。** 動画がすすめるカスタムGPTは 2026-12-11 に全プランで終了した。残っていたとしても有料並みにはならない。

## 動画の中身
1. 「Chain of Thought（順を追って考える）方式で答えて」と頼む。
2. GPTs で「超論理的な答え」という名前のもの（自分の答えを何度も検証・批判させるGPT）を検索して使う。
3. 有料なら o3 モデルと合わせる。

## 確かめ
| 言っていること | 判定 | 根拠 |
|---|---|---|
| 検索してそのGPTを使う | ✕ 終了 | OpenAI：標準の終了日は 2026-12-11。そのGPTが開けないことは実際には試していない |
| 無料が30万ウォン版になる | ✕ 誇張 | 変わるのは頼み方だけ。モデル・上限は料金で決まる |
| 順を追って考えさせると正確になる | △ 昔のモデルでは効いた | Wharton 2025：考えるモデルでは +2.9〜3.1% か低下、時間は20〜80%増 |
| 自分で検証させれば誤りが全部消える | ✕ | Huang ら 2023：外の情報なしの自己修正はうまくいかず、悪くなることも |

危険：頼み方を変えるだけなので、規約違反や停止につながる点は見つからない。

## いま無料でできること
- 入力欄の「Think」（スマホは＋の「Think harder」）を選ぶ。無料の回数は公式ページで確認できず。
- 「検索して、根拠のURLをつけて」と頼む（外の情報で確かめさせる）。

## AIL
```
ail@0.4 doc:hibiki/youtube/gpt-free-to-paid-2026-12.md asof:2026-12-22
claim: custom GPTs retired on all ChatGPT plans, standard 2026-12-11 10:00 PT; some Enterprise until 2027-02-28 | src: help.openai.com/en/articles/20001519 | conf: high
claim: Free = unlimited everyday text (abuse guardrails); Think selectable; Think quota unknown; model name conflicts (GPT-5.6 Luna vs GPT-6) | src: help.openai.com/en/articles/9275245-chatgpt-free-tier-faq; chatgpt.com/pricing | conf: high
num: CoT prompt gain = o3-mini +2.9%, o4-mini +3.1%, Gemini Flash 2.5 -3.3%; time +20-80% | src: arxiv.org/abs/2506.07142 | conf: high
claim: intrinsic self-correction often fails or worsens reasoning | src: arxiv.org/abs/2310.01798 | conf: high (older models)
```
