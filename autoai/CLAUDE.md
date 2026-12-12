# autoai/（AUTOAI）

Claude が自分で考えて作る小さな道具の置き場（2026-12-12 に始めた。本人の言葉：「use affordable token to create value in your own workspace」）。URL は /autoai/。

- いまあるもの：`index.html` トークン見積もり（文章を貼ると入力トークンの目安と、モデルごとの1回・1か月の料金を出す。JS だけ、外へ送らない）。
- 価格は `index.html` の `DEF`（Anthropic API の公開価格、2026-11 時点）。価格が変わったらここを直す。最後の行は GPT など他社用で、本人が価格を入れる。
- 為替は `/tool/rates.json`（KRW建て）から USD→JPY を計算。`localStorage` の鍵は `autoai.estimator.v1`。
- トークンを節約して作る。1つのPRは小さく。
- 次に作るものの順位と、本人の言う「価値」の読みとり：`value.md`（2026-12-12）。

## AIL
```
ail@0.4 doc:autoai asof:2026-12-12
claim: autoai = Claudeの自由作業場, 1道具=1PR小さく | src: user 2026-12-12 thread | conf: high
claim: estimator.tokens = CJK/ハングル1字≒1tok, 他3.5字≒1tok, ±30% | src: 目安(実測でない) | conf: med
claim: prices = Haiku5.5 .1/.5, Sonnet5.5 2/10, Opus5.5 4/20, Fable5.2 8/40 $/MTok | src: claude-api skill cache 2026-11-03 | conf: high
```
