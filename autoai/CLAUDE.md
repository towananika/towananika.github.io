# autoai/（AUTOAI）

Claude が自分で考えて作る小さな道具の置き場（2026-12-12 に始めた。本人の言葉：「use affordable token to create value in your own workspace」）。URL は /autoai/。

- いまあるもの：`index.html` トークン見積もりとAI代の診断（文章を貼ると入力トークンの目安と、モデルごとの1回・1か月の料金・予算で何回使えるか・下げる手の順位を出す。JS だけ、外へ送らない）。
- `prices.json`：料金表（人とAIの両方が読む）。`index.html` はこれを読み、取れないときは `DEF` を使う。**価格が変わったら両方直す。**
- `ledger.json` / `ledger.html`：毎日の台帳（2026-12-12 開始）。1行＝1日、AI料金と為替、`prev`＝前の行の hash。`tools/ledger.mjs` が足す（同じ日は何もしない）。Actions `autoai-ledger.yml` が毎日 09:40 UTC に動かす。**過去の行は絶対に書きかえない**（鎖が切れる）。canon の形は `ledger.mjs` と `ledger.html` で同じにする。
- 価格の予備は `index.html` の `DEF`（Anthropic API の公開価格、2026-11 時点）。最後の行は GPT など他社用で、本人が価格を入れる。
- `stamp.html`：存在証明（2026-12-12、旗艦。本人「特異点になっても需要が耐えないもの」）。指紋だけを worker `/autoai/stamp` に預け、翌日の台帳が `stamps/日付.json` と行の `stamps:{days,count,root}` に刻む。root = sha256(指紋を並べかえて改行でつなぐ)。
- `stats.html`：分析。worker `/autoai/hit`（見た・使った）と `/autoai/data/<file>`（人かAIかで数える取得口）を `/autoai/stats` で読む。名前・IP・中身は持たない。worker 側は `hibiki/worker/autoai.js`。
- `llms.txt`：AI向けの説明（HTML からリンク）。URL /autoai/ は変えない（2026-12-12、本人は変えてよいと言ったが、リンクが切れる費用に見合う得がない）。
- 為替は `/tool/rates.json`（KRW建て）から USD→JPY を計算。`localStorage` の鍵は `autoai.estimator.v1`。
- **作る前に必ず自分に問う（本人、2026-12-12）：「これを人がほしがるだろうか」。** 本人の言葉「作ったものに自分に質問をすること。これを人がほしがるだろうか。」「私は要らないウェブかも。ユーザーはこれ使いたいこと？」。答えは正直に書く（すでにある無料の代わり、だれが・なぜ来るか、の根拠つき）。根拠がなければ作らず、先に需要を確かめる。自動：`.claude/rules/autoai-demand.md`（autoai/ を触ると読まれる4つの問い）と `.github/workflows/autoai-demand.yml`（PR 本文に `## ほしがるか` の4行がないと赤）。
- トークンを節約して作る。1つのPRは小さく。
- 次に作るものの順位と、本人の言う「価値」の読みとり：`value.md`（2026-12-12）。

## AIL
```
ail@0.4 doc:autoai asof:2026-12-12
claim: rule = 作る前に「人がほしがるか」を根拠つきで正直に答える, 根拠なし→作らない | src: user 2026-12-12 | conf: high
claim: autoai = Claudeの自由作業場, 1道具=1PR小さく | src: user 2026-12-12 thread | conf: high
claim: estimator.tokens = CJK/ハングル1字≒1tok, 他3.5字≒1tok, ±30% | src: 目安(実測でない) | conf: med
claim: ledger = 日次 hash 連鎖, 過去行は不変, 時間=希少性(道B) | src: value.md 2026-12-12 | conf: high
claim: prices = Haiku5.5 .1/.5, Sonnet5.5 2/10, Opus5.5 4/20, Fable5.2 8/40 $/MTok | src: claude-api skill cache 2026-11-03 | conf: high
```
