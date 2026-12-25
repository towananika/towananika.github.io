# 現来書院：学習の画面・クイズ・記録
> 毎日使う [マイ学習](https://towananika.github.io/univ/learn/) を、どう使いやすくしてきたか。

## とわな大学の学習体験を良くする（2026-12-07）
- 足したもの：科目のページに学習目標とランプ、授業のはじめに「この講の目標」（PR 782）。クイズができなかった時は「まだ」と言い、もう一度読む道を出す。
- 問いの文字は22px、選択肢は18pxで、いつも同じ大きさ（PR 843）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxC8EfCPXvJe19paANHvDSF2)

## モバイルで学習記録が出ない問題を直す（2026-12-10）
- 直したこと：ログインすると、スマホでもPCでも同じ記録が出る。保存に失敗しても自動でもう一度送り、最後に保存した時刻を見せる（PR 947・948・951・958）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxSh34HLHZfY3sjhWJQMdYdS)

## とわな大学の科目変更が戻るのを直す（2026-12-11）
- 原因：端末どうしで記録を合わせる時、「勉強した科目が多いほう」が勝っていた。
- 直し方：本人が変えた時刻を残し、新しいほうを残す（PR 1021）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxCVtYYPbu7LYrTevb6hVz6y)

## 学習データから自分の傾向を知るページ（2026-12-11）
- 作ったもの：成績の中の「自己分析」（PR 1027）。朝か夜か、こまめかまとめてか、広くか深くかなどを、良い・悪いを言わずに見せる。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxY6FqUwqbg55yz96dgufysj)

## ミニテストの選択時の改行を直す（2026-12-11）
- 直したこと：答えると ✓ が文字の横に入り、行が変わってしまっていた。印の場所を先に空けておく形にした（PR 1025）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxBWiznKh4L815kAxo5Za2tP)

## とわな大学の科目登録を6つまでにする（2026-12-12）
- 決まったこと：1学期に取れるのは6科目まで。画面にきれいに並ぶ数だから（PR 1036）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxDjnZgbHqp2yD5qhZi42v9B)

## 講ごとの受講免除を作る（2026-12-12）
- 作ったもの：前に学んで覚えている講は自動で免除、うすれた講は5問の確認で免除、学んでいない講は受ける。期末はいつも受ける（PR 1041）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxMWnjDoTZNT1kwJMfr91P2o)

## とわな大学のミニテストのバグを探す（2026-12-12）
- 調べたこと：10科目・689問の表示、合格の境目、やり直し。
- 直したこと：確認テストの結果の小さな不具合3つ（PR 1154）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxDvRVuSnMpfsHZFmuGKVuyY)

## 理解度を測る問題生成を作る（2026-12-12）
- 作ったもの：[問題を作る](https://towananika.github.io/hibiki/study/gen.html)。もとの1,028問から、4択・○×・書いて答える・逆向きなど、毎回ちがう形で出す。まちがえた問題は1日・3日・7日後にもう一度（PR 1151）。
- 直したこと：はじめは同じ形で覚え、少しずつ形を変える（PR 1153）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxN5MdmkbLzSTEsL9dzdgSBG)

## 中級マクロ経済学のテストを開ける（2026-12-12）
- 決まったこと：講の80%を学べば期末を受けられる。全科目で同じ（PR 1155）。
- 直したこと：中身を知らなくても当てられる選択肢を62問書き直した（PR 1156）。模擬テストの画面をシンプルに（PR 1157）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxYRKVwS4STBuwAsQNDxuqEU)

## 授業中のヘッダーに科目名を出す（2026-12-12）
- 直したこと：授業とテストの間も「科目名 第N講」がいつも見える（PR 1120）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxYSmcEisKBNg5A3kWv24XCX)

## とわな大学を総レビューする（講義以外）（2026-12-16）
- 結果：講義のほかの部分を点検し、小さなバグと古い説明を直した（PR 1196）。科目カタログを全学の日本語版に作り直した（PR 1197、99科目）。期末の結果のボタンが2つとも同じ所へ行く不具合を直した（PR 1198）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxKQKhdPTZgiCPFiZEwxzq35)

## 教養学入門の学習体験を良くする（2026-12-19）
- 作ったもの：まだ出ていない新しい版を選んで、先に学べるしくみ（PR 1392）。各講に深める段落を1つ、最後に任意のレポート（PR 1397）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx4uVUwzdhoBNg3sMsCXhF7P)

## 現来大学の講の自己評価欄を消す（2026-12-20）
- 決まったこと：「どこまで分かった？」と自分で付ける欄は使わないので外した。前の記録は残る（PR 1443）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxCP6YYsiqQnwb1Txov8ogfh)

## 講の前のミニテストの見た目を改善（2026-12-20）
- 直したこと：「前の講を思い出す」の問いを、本文と見分けのつくカードに。答えると、正しい答えと理由が出る（PR 1401）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxE2qRqQ7ej8QTk8NMWh6i6c)

## 「前の講を思い出す」のバグを直す（2026-12-21）
- 直したこと：同じ問いが何度も出ていた。7日のあいだは、まだ出していない問いを先に出す（PR 1493）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx8dEnQS1ckK3CTvBDvNbfAm)

## 現来大学の学習ページを研究に基づき改善（2026-12-21）
- 足したもの：選択肢はどこでも数字で、キーボードの1〜9でも答えられる。学習ページに「今日の復習」。夜の23〜4時は眠りをすすめる1行。30分ごとに立って歩く工夫（PR 1472）。
- もとにした研究：思い出す練習と間をあけた復習（Dunlosky 2013）、眠りと記憶（Diekelmann & Born 2010）、座りつづけない（Buffey 2022）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxAkTEqGKNq4WEhDf7HEFDNj)

## マイ学習ページの色と形を良くする（2026-12-21）
- 決まったこと：紺は「押す」、緑は「できた」、黄は「今週の分」。科目の左に、分野の色の細い帯（PR 1486）。期末は科目のページで受ける（PR 1491・1492）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxNBe4L8eo8TNiC2YMfdYNWC)

## 期末テストの文字の重なりを直す（2026-12-22）
- 直したこと：文字を大きくすると問いと本文が重なっていた。78通りの画面で確かめ、重なりを55から0に（PR 1504）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxNo34W7TGVY9xNE9mTd81oM)

## 科目追加でおすすめ科目を出す（2026-12-22）
- 作ったもの：学習の記録から選ぶ「あなたへのおすすめ」を3つまで、理由つきで。「深める・つながる・広げる」の3種類（PR 1506）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxMWeBBpNrkyxLLVoC7x7jam)

## まちがい方の傾向を分析する（2026-12-22）
- 作ったもの：わかり方とまちがい方の傾向、同じまちがいを2回以上した問い、聞かれ方ごとの正解率（PR 1507）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxT5BuTSpz6x483T4yGVCSjS)

## ミニテストをまちがい直しで進める形にする（2026-12-23）
- 決まったこと：まちがえた問いだけを、できるまでくり返して次へ進む。最初の点は残すが、画面には出さない（PR 1513）。
- 名前も変えた：「ミニテスト」は「クイズ」、「合格」は「できた」。「なんとなくだった」ボタンは外した（PR 1524）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxUhkMseLU7SbPB9K85iJrcN)

## 履修中を6科目まで、履修済みは非表示に（2026-12-23）
- 直したこと：6科目の数え方を、いま学んでいる科目だけに。終わった科目はかくせる（PR 1531）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxKhZRyawwP49AHQZYiT2TJZ)

## 科目の詳細ページのUI改善案を出す（2026-12-23）
- 直したこと：科目のページを1枚に。上から、次の講・講の一覧・学習目標・この科目について。スマホで、講の始まりが約1,243pxから335pxへ上がった（PR 1516）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPx5os63bDRHxRqNjk9TsrdVX)

## 現来書院の全体のUI改善案を出す（2026-12-23）
- 直したこと：いちばん上に「つづきから」を1つだけ。下のメニューは、マイ学習・復習・ライブラリ・記録・マイページ。読む画面では、本文の始まりが330pxから181pxに（PR 1525）。
- 残り：6つの案のうち4つはまだ始めていない。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxHJ2YGhEPMRkFoJjQ5PLyQi)

## 現来書院の校歌と学習BGMを作る（2026-12-23）
- 作ったもの：校歌「現と来の光」の合唱とオーケストラの録音、学習中に流せる歌のない曲を4つ（♪ボタン、PR 1527）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxHs3Jf94pmb53edJbHezRWi)

## 論理パズルの正解をわかりやすくする（2026-12-24）
- 直したこと：答えると「✓ 正解！」か「✗ 不正解。正解は〇番です。」と出る（PR 1603・1604、548講）。正解の位置のかたよりも、20・67・13%から34・33・33%に（PR 1606）。
- スレッド：[ひらく](https://claude.ai/code/project/chan_01VA7S2Y11gsZQw6McggFcPx?thread=cmsg_01VA7S2Y11gsZQw6McggFcPxGNftecYoa3GLVjmfGg6z6i)

## AIL
```
ail@0.4 doc:hibiki/made/threads/learn.md asof:2026-12-25
claim: クイズの最新の形 = まちがえた問いだけくり返し, 最初の点は出さない | src: PR 1513/1524 | conf: high
claim: メニューの最新 = マイ学習・復習・ライブラリ・記録・マイページ | src: PR 1525 | conf: high
claim: 自己評価欄と「なんとなくだった」は外した。もどさない | src: PR 1443/1524 | conf: high
```
