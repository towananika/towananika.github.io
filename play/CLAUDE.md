# あそび場（/play/）

2026-12-13 から。もとはユーザーの企画書 `play_game_plan.md`（第一期3作品）。響が自分で遊んで、好きなゲームを見つけて育てるための場所。
- `index.html`：入口。LIFE・REBIRTH・WORLD のカードと、100点の評価（6項目×1〜5、配点 20/25/20/10/15/10）。記録は localStorage `play-rating-v1`。
- `life/`：LIFE 人生を生きる。中身は `life/life.js`（場所 `PLACES`、できごと `EV`、1年の進み `step`、振り返り `review`）、画面は `life/index.html`。セーブは `play-life-v1`（`cur` と `past`）。
- できごとを足したら `node play/tools/sim.js 500` で確かめる（エラー0・一度も出ないできごと0・結末4種以上で終了コード0）。そのあと check-page。
- 決まり：会員登録・広告・課金・ログインなし。遊ぶ間に AI を呼ばない。記録は端末だけ（CITY だけは本人の希望でサーバーにも置く）。既存のゲームの名前・絵・キャラは写さない。
- 物語の軸：社会のゆがみで個人が受けた不運（`shock`）と、制度や人の支え（`help`）。メモリ hibiki-fun-project の物語テーマと同じ方向。
- `city/`：CITY 都市をつくる（2026-12-13、Trafficity を手本にした遊びのしくみだけ。名前・絵は写さない）。中身は `city/city.js`（画面なし・node でも動く：地形、道路・車線・信号、車1台ずつの列と A*、町の育ち、セーブ `toSave`/`fromSave`/`migrate`）、画面は `city/index.html`（平らな2D canvas）。セーブは `play-city-v1`。**セーブは更新しても消さない**：形を変えたら `SAVE_VER` を上げ `migrate` に変換を足す。企画 `/mnt/project-files/fun/city-plan.md`。町は hibiki-sync worker の /city/get|put にも保存（ログインなし、localStorage `play-city-id` の64桁の合言葉＝引き継ぎコード。☁️ボタン）。第2版（2026-12-13）：建物はキャラ（町の人・あなた）が自分のお金（通勤が着くと入る）と手間（工事の秒）で建てる＝無限には増えない。画面は 道路モード／建物モード の切りかえ。人の建物をこわすには立ち退き料。時間はリアルタイムだけ（早送りなし、本人 2026-12-13）。閉じている間も `catchUp` で進む（最大3日、車は動かさず渋滞のぶん0.4倍）。土地登記（`landMe`・`owner()`）：見る でタップすると登記が出て、町の土地は定価で買え、住民の建物は交渉で買い取る（住民ごとの欲ばり度・思い入れ `persona()`、言い値 `askPrice()`、安すぎると怒って45秒話さない、思い入れが強い人は売らない）。これからの本人の希望：地図が地球のようにつながる、車は工場で作り販売店で売る、鉄道・バス。
  第3版の整理（2026-12-13）：名前は bmw（Bus Metro Walk、略は小文字）。車は途中で消えない（25秒動けない→別の道、行けないまま15秒→出発地へ引き返す、40秒待った車は間をつめて先に通す）。画面は 見る・道路・建物・その他 の4つだけ。渋滞の色（`SHOW_JAM`）、土地登記と交渉（`SHOW_LAND`）、仕事の数は**消さずに非表示**（本人「機能は削除でなく非表示にするだけ」「要らない機能を消してシンプルに」）。新しい機能は本人の指示で止めている（「新規機能も中止」）。
- CITY を変えたら `node play/tools/city-sim.js 600` で確かめる（エラー0・人口100以上・車が着く・混む・セーブして読める）。
- REBIRTH・WORLD はまだ（準備中）。

## AIL
```
ail@0.4 doc:play asof:2026-12-13
claim: /play = LIFE+CITY(作った)+REBIRTH,WORLD(準備中) | src: user play_game_plan.md; 2026-12-13 card「LIFE から」 | conf: high
claim: test = sim.js 500人生: err0, 40できごと全部出る, 結末5種, 寿命平均73, 選択平均30 | src: node play/tools/sim.js 500 (2026-12-13) | conf: high
claim: rating = 6項目100点, 90+重点 80+継続 70+改善 60+再利用 | src: play_game_plan.md §9 | conf: high
```
