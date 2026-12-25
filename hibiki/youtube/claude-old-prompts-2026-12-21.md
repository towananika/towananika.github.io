# 「まだClaudeに『段階的に考えて』と書いてますか？」の要点（2026-12-21）

- 動画: https://www.youtube.com/watch?v=tAfTsYalS0g （12分）
- 元の講演: AI Engineer での Anthropic の Lance Martin 氏「Your old prompts are making Claude worse」 https://www.youtube.com/watch?v=ys6YQ2yfBpM
- まとめ方: Gemini に要約と検索での確認を頼み、Claude が知っている公式情報と照らした。

## 要点
1. 古いプロンプトは負債（0:00〜）。「段階的に考えて」「二重チェックして」「絶対に〜」のような旧世代向けの指示は、新しいモデルでは要らないうえ、トークンを増やしたり、ルール同士がぶつかって質を下げたりする。
2. プロンプトを見直して不要な指示を消し、プロンプトキャッシュが効く並び（前半を毎回同じにする）にすると、質を保ったまま安くなる（2:00〜）。
3. 採点（eval）を先に作れば、Claude 自身がプロンプトやスキルを少しずつ改善できる（6:00〜）。
4. モデルの大きさ × 考える量（effort）を探すと、カスタマーサポートの例で費用90%減・質は上がった。上位モデルの低effortが、下位モデルの高effortより安くて良いこともある（8:00〜）。
5. AIが1人で続けられる作業時間は数分→数時間→1〜2日へ伸びている。長く動かす仕組みと採点の設計が大事になる（10:00〜）。

## 本当か
- 1（古い指示が逆効果）: ほぼ正しい。Anthropic の公式の書き方ガイドも、新しいモデルは指示に忠実なので強すぎる言い方を弱めるよう勧めている。考える機能があるモデルでは「段階的に考えて」は要らない。
- 2（キャッシュ）: 正しい。キャッシュの読み出しは通常の約1/10の値段。ただし書き込みは5分保存で1.25倍、1時間保存で2倍かかるので、毎回同じ前半が続くときだけ得。
- 4（90%減・72%減）: 講演者の会社の中での例。数字そのものは外から確かめられない。考え方（安いモデルにしぼる前に、上位モデルの低effortも試す）は筋が通る。
- 5（作業時間が伸びている）: 傾向は正しい（METR の測定）。「1〜2日」という具体的な数字は確認できなかった。
- 動画で出るコマンド名（/claude-api …）: 細かい名前は未確認。

## AIL
```
ail@0.4 doc:hibiki/youtube/claude-old-prompts-2026-12-21.md asof:2026-12-21
claim: video tAfTsYalS0g = KR summary of Lance Martin (Anthropic) AI Engineer talk ys6YQ2yfBpM | src: Gemini+YouTube desc | conf: high
claim: old prompt patterns (step-by-step, double-check, ALL CAPS rules) = waste/harm on new Claude | src: talk; Anthropic prompting docs | conf: med-high
claim: cache read ≈0.1x; write 1.25x(5m)/2x(1h) | src: Anthropic pricing | conf: high
claim: cost -90% (support eval), -72% | src: speaker's internal evals, not verifiable | conf: low
claim: autonomous task horizon minutes→hours→(1-2 days?) | src: METR trend; day-scale unconfirmed | conf: med
```
