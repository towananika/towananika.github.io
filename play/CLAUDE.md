# あそび場（/play/）

2026-12-13 から。もとはユーザーの企画書 `play_game_plan.md`（第一期3作品）。響が自分で遊んで、好きなゲームを見つけて育てるための場所。
- `index.html`：入口。LIFE・REBIRTH・WORLD のカードと、100点の評価（6項目×1〜5、配点 20/25/20/10/15/10）。記録は localStorage `play-rating-v1`。
- `life/`：LIFE 人生を生きる。中身は `life/life.js`（場所 `PLACES`、できごと `EV`、1年の進み `step`、振り返り `review`）、画面は `life/index.html`。セーブは `play-life-v1`（`cur` と `past`）。
- できごとを足したら `node play/tools/sim.js 500` で確かめる（エラー0・一度も出ないできごと0・結末4種以上で終了コード0）。そのあと check-page。
- 決まり：会員登録・広告・課金・ログインなし。遊ぶ間に AI を呼ばない。記録は端末だけ。既存のゲームの名前・絵・キャラは写さない。
- 物語の軸：社会のゆがみで個人が受けた不運（`shock`）と、制度や人の支え（`help`）。メモリ hibiki-fun-project の物語テーマと同じ方向。
- REBIRTH・WORLD はまだ（準備中）。

## AIL
```
ail@0.4 doc:play asof:2026-12-13
claim: /play = LIFE(作った)+REBIRTH,WORLD(準備中) | src: user play_game_plan.md; 2026-12-13 card「LIFE から」 | conf: high
claim: test = sim.js 500人生: err0, 40できごと全部出る, 結末5種, 寿命平均73, 選択平均30 | src: node play/tools/sim.js 500 (2026-12-13) | conf: high
claim: rating = 6項目100点, 90+重点 80+継続 70+改善 60+再利用 | src: play_game_plan.md §9 | conf: high
```
