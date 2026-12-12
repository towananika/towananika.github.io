# GPT-6.3 Astra と Claude Opus 5.5 を同じ仕事でくらべた動画（2026-12-12）

- 動画：ソース遊び場（소스놀이터）「Claude どうしよう？ GPT-6.3 Astra に同じ仕事をさせたら鳥肌が立った」 https://www.youtube.com/watch?v=diDVcApuWio （約8分、2026-12-12公開）
- 読み方：PCの内蔵ブラウザで文字起こし（韓国語）を読んだ。

**結論：** Astra 6.3 は「速くて安い」、Opus 5.5 は「感情の演出が上手」。ただし1人が1回ためした体験談で、料金の差は「1単価」ではなく「使ったトークン量」の差から来ている。

## 動画の要点
1. **発売（12/11）**：アルトマンは「前のモデルは許して、戻ってきた」。開発者の Theo は「ほぼAGI」、Pietro Schirano は「GPT-7 と呼んでいい」と言った（動画の紹介）。
2. **使える量が3倍**：API の単価は 6.2 と同じだが、月額プランでは使える量が3倍。目と耳（画像・音声の理解）が強いと OpenAI が強調。
3. **2Dアニメ（猫が月を押し上げる）**：Opus は約1時間、Astra は約20分。絵の質は Astra が上、猫も自然。でも**猫が月を押すときの苦しそうな表情は Opus だけ**。Opus は「人間らしさ」で勝つ、と投稿者。
4. **3D映画（海の中のラッコ）**：Astra は**先にPCの性能を調べてから**描き方を決めた → 4K で、ほかの作業もできるほど軽かった。Opus のときはメモリ不足で止まったことがある。
5. **自分で評価**：Astra は「形・体の動き・魚の形・水のリアルさ」ごとに点をつけ、目標を立てて直した。最初30分＋直し30分＝1時間。効果音・BGM も波形からコードで作った（動画生成AIは使っていない）。
6. **コツ**：先にリアルな静止画を作らせ、それをもとに3Dを作らせると質が上がる。
7. **時間とお金（同じ仕事）**：

| | Opus 5.5 | Astra 6.3 |
|---|---|---|
| 時間 | 約1時間 | 25分 |
| トークン | 約5,000万 | 約1,400万（3.5分の1） |
| API代 | 20ドル | 9ドル |
| 月額プランでの体感 | 20ドル | 3ドル（量3倍なので） |

## 関連情報（調べたこと）
- **発売と料金**：12/11 発売。ChatGPT と Codex（Plus・Pro・Business など）と API（`gpt-6.3-astra`）。API は入力 100万トークン 8ドル・出力 40ドルで 6.2 と同じ。月額プランは 6.2 の3倍使える。OpenAI で初めて音と動画をそのまま読めるモデル。サイバー能力の評価は 6.2 と同じ「Critical」。出典：[MacRumors](https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/)・[Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)・[VentureBeat](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode)・[StockAnalysis](https://stockanalysis.com/news/openai-launches-gpt-6-3-astra/)・[ChatGPT リリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **前のモデルの評判**：6.2 は不評で、約3〜4週間で 6.3 が出た（[Yahoo](https://tech.yahoo.com/ai/chatgpt/articles/openai-launches-gpt-6-3-210541239.html)）。
- **Opus 5.5 の料金**：入力 100万トークン 4ドル・出力 20ドル（Opus 5 より約20%安い）。キャッシュ読みは入力の5%。出典：[Anthropic 料金](https://platform.claude.com/docs/en/about-claude/pricing)・[The New Stack](https://thenewstack.io/claude-opus-5-5-release/)・[Finout](https://www.finout.io/blog/claude-opus-5.5-pricing-2026-what-anthropics-new-flagship-actually-costs)
- **ベンチマークの見方**：Astra 系は「同じ仕事をずっと少ないトークンでこなす」のが特徴、という独立機関の評価が前からある（GPT-6 Astra のとき、Coding Agent Index で同程度の成績を1件あたり半分以下の費用で）。ただし OpenAI の表と独立評価が食い違う例もある。出典：[Artificial Analysis（GPT-6 Astra）](https://artificialanalysis.ai/zh/articles/benchmarking-gpt-6-astra)・[The Decoder](https://the-decoder.com/benchmarks-disagree-on-gpt-6-astra-but-its-human-beating-efficiency-on-arc-agi-3-pulls-chollets-agi-forecast-forward/)・[Latent Space](https://latent.space/p/ainews-gpt-6-astra-openais-biggest)
- **「先に画像→3D」のコツ**：OpenAI の公式手順は見つからなかった。作り手のあいだで広まっている形（参考画像→3Dモデル→コードで組み立て）。出典：[Hackernoon](https://hackernoon.com/gpt-6-astra-vs-meshy-7-for-3d-creation-what-three-creator-workflows-reveal)・[Vagon（Blender）](https://vagon.io/blog/reference-image-to-3d-scene-with-gpt-6-astra-blender)

## 気をつける点（Claude の見方）
- **1単価では Astra が Opus の2倍高い**（8/40ドル 対 4/20ドル）。それでも安く済んだのは、トークンを3.5分の1しか使わなかったから。仕事の種類で逆になることもある。
- 「3ドル」は API 代ではなく、月額プランの使える量を3倍として割った体感の数字。
- 1人・1回・自分のPCでの比較。2Dは GitHub の作例をもとにした指示で、条件は完全には同じでない。
- 書いている私（Claude）は Opus 5.5 なので、くらべられる側。数字は動画と出典のまま書いた。

## このプロジェクトとのつながり
- **3Dの世界（MYGF・3d-world）**：動画生成AIなしで、コードだけで4Kの3D映像が1時間で作れた例。「先にリアルな画像を作ってから3D」はそのまま使えるコツ。
- **AIで仕事が減ったときの経済**：同じ仕事のAI代が数か月で数分の1になっていく例（20ドル→9ドル→体感3ドル）。

## AIL
```
ail@0.4
claim: Astra6.3 released 2026-12-11; API $8/$40 per Mtok same as 6.2; subscription usage x3 | src: MacRumors, StockAnalysis | conf: high
claim: Opus5.5 API $4/$20 per Mtok | src: Anthropic pricing via TheNewStack/Finout | conf: high
num: video test (2D+3D same task) Opus 5.5 ~60min/~50M tok/$20 vs Astra 6.3 25min/~14M tok/$9 | src: video 06:59-07:32 | conf: med (n=1, creator's own run)
claim: cost gap comes from token count (3.5x fewer), not unit price (Astra 2x per tok) | src: calc from above | conf: high
claim: Opus better at emotional expression (cat straining face); Astra better graphics, speed, PC-aware rendering, self-critique | src: video 01:33-03:45 | conf: low-med (subjective)
claim: tip: make photoreal still first, then 3D from it | src: video 06:40; no official OpenAI doc found, creator pattern | conf: med
claim: $3 = subjective subscription-equivalent, not API | src: video 07:32 | conf: high
```
