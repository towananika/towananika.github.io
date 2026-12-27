# トライアスロンの公式サイト（/triathlon-game/）

2026-12-27 から。本人「トライアスロンのゲームウェブをつくって」「また、開発ページも」「普通あるゲームのウェブを参考して」。遊べるゲーム本体ではなく、紹介のサイトと、進みぐあいを見る開発ページ（`dev/`）。`/triathlon/`（九つの光）と `/play/triathlon/`（よるの灯）は別のゲーム。

- **直し方**：文章は `tools/data.mjs`（キャラ、お知らせ、質問、開発ページ）と `tools/build.mjs`（世界などの文章と形）。直したら `node triathlon-game/tools/build.mjs`。`index.html` と `voice.js` は作ったものなので、手で直さない。
- 見出しに新しい字を足したら `--font` を付ける（RocknRoll One、OFL。使う字だけを `img/head.woff2` に置く）。`site.css` などを直したら `build.mjs` の `V` を上げる。
- **お知らせ**は `NEWS` の上に足す。**開発ページ**は `WORK`（`asof` の日付も）と `DECIDED` を直す。何かが決まったら、ここも直す。
- **書かないこと**：だれでも読めるので、遊ぶ人に秘密の設定を、文章にもコードにもコミットにも書かない。どれが秘密かは、プロジェクトメモリの世界観のメモを見る。オーナーだけの資料があることも書かない（リンクは `/triathlon-notes/` の入口と、だれでも読めるページだけ）。
- 決まっていないこと（配信日、値段、遊ぶ機械など）を、あるように書かない。案は「試作」と書く。
- **絵**は、本人が選んだものだけを使う（元は `/mnt/project-files/world-images/`）。4人は背景を抜いた WebP。絵を差しかえたら、手足のすき間の白も抜けているか見る。
- **ログイン**は `/triathlon-notes/account.js` をそのまま読む。見る人の情報を預かるページ（マイページ、投票など）は、作る前に本人に聞く。
- 本人の確認が終わるまで `noindex`。`sitemap.xml` と、とわなにかのトップにも、まだのせない。
- 確かめ方：`check-page` スキル。トップは、4人に3つずつ声をかけて返事が変わるかも見る。

## AIL
```
ail@0.4 doc:triathlon-game asof:2026-12-27
claim: site = 公式の紹介サイト + dev/ (ゲーム本体ではない) | src: 本人 2026-12-27 | conf: high
claim: pages = news world characters gallery faq(+保護者) dev | src: ブルアカ, 原神, ウマ娘, アークナイツ, Sky の公式サイトのメニューを見て共通のもの (2026-12-27) | conf: high
claim: トップの声かけ = 断る/がまんする の仕組みを体験 ; セリフは案 | src: Claude案 | conf: proposal
claim: noindex を外す = 本人の確認のあと | src: Claude判断 | conf: med
```
