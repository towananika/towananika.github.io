# AIの使い方と、作った道具
> Claude や Gemini に上手に頼むための決まりと、だれでも使える小さな道具。

## PCなしで動画リーダーを使えるように（2026-11-21）
- 作ったもの：動画や投稿のリンクを入れると、AIが読んで日本語にする [Reader](https://towananika.github.io/hibiki/youtube/)。PCがなくても使える。
- 分かったこと：クラウドから直接は、動画の字幕を取れない（ロボットかどうかの確認が出る）。その確認を抜ける方法は使わない。
- スレッド：[1](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxVPE6ggK6tsWa5iVm9dxneL)・[2](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxYbLoPVmhCUXMKN8J41pix4)・[3](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxNL9wMzvrDCHU2Hq3wEQRws)

## ClaudeからGeminiを使えるようにする（2026-12-04）
- PCがつながっていなかったので、設定は途中まで。その後は、ブラウザの Gemini に頼む形にした（下の「Geminiでいいものを作る」）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxT6N3oPRfdkqz2YucUHrXNT)

## トークン使用を最適化する（2026-12-07）
- 決まったこと：いつも読まれる説明書は目次だけにし、中身は各フォルダへ、手順はスキルへ分ける。毎回読む量が約55%減った（PR 753・755・780・875）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxQKA1dMpYJjouTEDbqWizGm)

## AI言語（AIL）を強化する（2026-12-08）
- 作ったもの：資料の最後に付ける、AIのための短いまとめの書き方 [AIL](https://towananika.github.io/hibiki/ail/)。主張・数字・根拠・確かさを1行ずつ書く（PR 787〜815）。
- 決まったこと：目標は最短ではなく、ニュアンスを保つこと。人が読む本文はふつうの文章のまま残す。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxBAceRzdoMgfVixaH7W7Tk7)

## Claude Code に役立つ機能を入れる（2026-12-08）
- 作ったもの：ページの確かめ方・公開の手順・スレッドの記録という3つのスキル（PR 846）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxBxHc5Jx5ft5rEpcZCYaNCD)

## AIへの頼み方の助言を作業に取り入れる（2026-12-12）
- 決まったこと：大きな仕事は、作業ではなく「目標と測り方」から始める。その分野の一流の道具を先に調べる。自分で作った物を、同じ会話の中で自分で「よい」と決めない（PR 1119）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxL7HEK8cdsQ3gWjMX24QZMr)

## ダウンロードの資料で新しい企画を始める（2026-12-12）
- 作ったもの：ファイルを外へ送らない [PDFの道具](https://towananika.github.io/tool/pdf/) と [画像の変換](https://towananika.github.io/tool/img/)（PR 1107）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxNuswG2qKNUbGaSadsEXNCp)

## 自動の要約（/autocompack）（2026-12-16）
- 答え：長い会話の自動の要約は、はじめから入っている。早めに要約させると中身がこぼれやすいので、そのままがよい。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx86XPsd2vKy43RF8YeWkc2E)

## GeminiにHTMLを渡して結果を受け取る（2026-12-19）
- 残り：どのファイルを、何と聞くかの返事待ちで止まっている。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx6XPvbe4NiHFbV4jPzQJmcz)

## 収益が出るウェブ道具を3案考える（2026-12-20）
- 作ったもの：12の規格に合わせられる [証明写真メーカー](https://towananika.github.io/tool/photo/)。写真は端末の中だけで処理する。用途ごとの説明ページも14枚（PR 1481・1483）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx5kxoaWqLyD99vkhvNEeBQM)

## Geminiでいいものを作る（2026-12-21）
- 作ったもの：韓国語の文字数やバイト数、原稿用紙の枚数まで数える [文字数カウンター](https://towananika.github.io/tool/count/)。Gemini が作り、Claude が仕上げた（PR 1484）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxYb5gAbk8WGP81hdWJ2cWzf)

## 広告で人が来るサービスを深く調べる（2026-12-21）
- 分かったこと：人が検索で来るのは「今すぐ用事を片づけたい」道具。向いている順は、証明写真、PDFと画像の変換、文字数カウンター。くり返し来てもらうなら毎日1問のパズル。広告には「広告」と書く。
- 注意：Gemini の調べで、数字までは確かめていない。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxQ8s3ydgfTDAgAAVRbJNoxs)

## AIページ用に料金と使用量を集める（2026-12-21）
- 作ったもの：[AIのページ](https://towananika.github.io/hibiki/ai/) に、使用量の上限のくらべと「AIの性格は本当か」の確かめ（PR 1480）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx2bDuNyzcaWCvqNBv8vbdrh)

## Claude の中国コピー版を調べる（2026-12-21）
- 分かったこと：中国のAIの1つに名前を聞くと、自分の会社の名前を正しく答えた。ほかのAIは、ログインが要るので試していない。
- 残り：本人のログイン待ち。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxSt4DeTSzVaBAiDbn6qF2Xb)

## AIL
```
ail@0.4 doc:hibiki/made/threads/ai-tools.md asof:2026-12-25
claim: 頼み方の決まり = 目標と測り方を先に, 採点は外のしくみで | src: PR 1119 big-ask | conf: high
claim: 道具は「送らない・端末の中だけで処理」を売りにする | src: PR 1107/1481 | conf: high
claim: 広告に向く順 = 証明写真 > PDF・画像変換 > 文字数 | src: Gemini の調査 2026-12-21, 数字は未確認 | conf: low
```
