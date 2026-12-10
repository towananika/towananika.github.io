# とわなにか UI改善案

> もとは Claude のアーティファクト（ページ）。2026-11-30 更新。2026-12-11 に MD へ移して保管。

元のページ（見た目そのまま）は [とわなにか-UI改善案.html](とわなにか-UI改善案.html)。

とわなにか UI改善案

TOWANANIKA · UI RESEARCH

# とわなにか UI改善案

2026年11月30日 · 対象: とわなにかトップ、YUYU 公開ページ・管理・投稿管理・SNSアカウント、HIYOKO トップ · コードはまだ変更していません

研究・公的ガイドラインで確かめられている原則と、各ページを実際にスマホ幅（390px）とPC幅で開いて測った結果をもとに、改善案を「効果が大きく、手間が小さい」順に並べました。

まずやるとよい5つ

1. **YUYU の公開ページに写真を出す。**今は写真が1枚もなく、文字だけです。訪れた人の第一印象は0.05秒で決まります。
2. **YUYU トップに X・Instagram・Facebook のフォローボタンを直接置く。**今はフォローまで2回のタップが必要です。
3. **投稿管理に「まだ書き出していない変更があります」を常に表示する。**編集はこのブラウザにしか残らないので、消える危険が見えていません。
4. **管理画面のボタンを指で押しやすい高さ（44px）にする。**今の「コピー」「予約完了」は約28pxです。
5. **「済み」の表し方を、薄くする代わりに ✓ と文字で示す。**薄くすると文字が読みにくくなり、色だけでは状態が伝わりません。

## 改善案（優先度順）

効果: 目的（YUYU ならいいねとフォロー、管理なら運用者が迷わず間違えないこと）への影響。手間: 作業量の見込み。

1. 1

   ### YUYU 公開ページに写真を出す

   YUYU 公開トップ12月の投稿効果 大手間 中

   今
   :   トップも投稿ページも文字だけ。投稿ページは10本分の文章が縦に約5,000px続きます。

   提案
   :   トップの最初の画面に境内の写真を1枚。投稿ページは各投稿に実際の画像（4:5）を小さく添え、文章は2行で畳む。

   根拠
   :   ページの印象は50ミリ秒で決まり、その後も変わりにくい（Lindgaard ほか 2006）。人は中身を伝える写真をよく見て、飾りの写真は無視する（NN/g の視線計測）。見た人が「いいな」と思う場所に、実物の写真が必要です。
2. 2

   ### フォローボタンをトップに直接置く

   YUYU 公開トップ効果 大手間 小

   今
   :   フォローするには「Social accounts」を開き、さらにリンクを押す必要があります。

   提案
   :   紹介文のすぐ下に「Follow on X / Instagram / Facebook」の3つのボタンを横並びで。アイコンだけにせず、名前を添える。

   根拠
   :   目標に届くまでの手順が1つ増えるごとに途中で離れる人が増えます。押してほしいものは大きく近くに置く（フィッツの法則）。アイコンだけのボタンは意味が伝わりにくく、文字を添えると正しく選ばれやすい（NN/g アイコンの使いやすさ）。
3. 3

   ### 「書き出していない変更」を常に見せる

   投稿管理効果 大手間 小

   今
   :   追加・編集・削除はこのブラウザだけに残り、別のPCやスマホ、ブラウザのデータ削除で消えます。書き出しはページ下の畳まれた中にあります。

   提案
   :   編集があるときだけ、ページ上部に「このブラウザだけに保存中。md を書き出してください」と「md を書き出す」ボタンを出す。

   根拠
   :   ニールセンの10原則の1番「いまの状態を見せる」と5番「間違いを起こさせない」。運用者が技術に詳しくないほど、目に見えない保存先は事故になります。
4. 4

   ### 管理画面のボタンを44pxにする

   投稿管理SNSアカウント効果 中手間 小

   今
   :   「コピー」「予約完了」は高さ約28px、文字12px。「プロフィール文」の開閉は23px。

   提案
   :   押すものはすべて高さ44px以上、文字14px以上。「コピー」と「予約完了」の間は8px以上あける。

   根拠
   :   WCAG 2.2 は最低24px（2.5.8）、推奨44px（2.5.5）。Apple は44pt、Google は48dp を推奨。親指で押す実験では約9.2mm（およそ44px）から誤タップが減る（Parhi ほか 2006）。スマホの約半数は片手・親指で操作されています（Hoober 2013）。
5. 5

   ### 「済み」を ✓ と文字で示す

   投稿管理効果 中手間 小

   今
   :   済んだ日は全体を半透明（55%）にして、X・M の丸は塗りの色だけで状態を区別。丸は直径18px、文字10px。

   提案
   :   薄くせず「✓ 済」と書く。X・M は「X ✓」「Meta 未」のように文字で。

   根拠
   :   色だけで情報を伝えない（WCAG 1.4.1）。半透明にすると文字のコントラストが基準の4.5:1を下回る（WCAG 1.4.3）。覚えておかせるより、見れば分かる形に（ニールセン6番）。
6. 6

   ### 小さい文字と薄い文字をなくす

   YUYU 全ページHIYOKO効果 中手間 小

   今
   :   YUYU の表の見出しや状態（Planned、URL not confirmed）は12pxでコントラスト3.2:1。HIYOKO の下のタブは10.5px、言語の文字は10.9px。

   提案
   :   読ませる文字は最小13px、本文は16〜18px。状態の小さな札は4.5:1以上の色に。

   根拠
   :   文字を大きくすると読みやすさと理解が上がり、18pt以上で効果がはっきり出た（Rello・Pielot・Marcos 2016、CHI）。コントラストは WCAG 1.4.3 の4.5:1。
7. 7

   ### 写真の上の文字に下地を敷く

   HIYOKO トップ効果 小〜中手間 小

   今
   :   空の写真の上に白い見出し。影だけで読ませています。

   提案
   :   文字の後ろに半透明の暗いグラデーションを敷く。

   根拠
   :   背景が明るい部分では白文字のコントラストが足りなくなる（WCAG 1.4.3）。
8. 8

   ### ページに要るフォントだけ読み込む

   YUYU 全ページ効果 小〜中手間 小

   今
   :   どのページも4種類のWebフォント（クメール文字2種を含む）を読み込みます。管理画面や英語ページでも同じです。

   提案
   :   クメール文字のフォントはクメール語ページだけで読む。

   根拠
   :   スマホでは表示に3秒以上かかると訪問の53%が離脱する（Google の調査 2016）。カンボジアのモバイル回線では特に効きます。
9. 9

   ### 管理の入口から「次の投稿」へ直行

   YUYU 管理効果 小手間 小

   今
   :   管理を開くと3つのカードがあり、毎回「投稿管理」を押してから作業します。

   提案
   :   入口のいちばん上に「次: 12/4（金）9:00 予約 → 開く」を1つだけ大きく出す。

   根拠
   :   選択肢が増えるほど決めるのに時間がかかる（ヒックの法則）。よく使う1つを先に出し、残りは後ろへ（段階的開示、NN/g）。
10. 10

    ### 単独の「戻る」リンクを押しやすく

    YUYU 全ページ効果 小手間 小

    今
    :   「← Back to YUYU」「← 管理にもどる」は高さ20px。

    提案
    :   上下に余白をつけて44pxに。

    根拠
    :   改善案4と同じ（WCAG 2.5.8・2.5.5）。

## SNS画像についての研究（YUYU の投稿向け）

* **顔が写った写真は、いいねが約38%、コメントが約32%多い。**110万枚の Instagram 写真の分析（Bakhshi・Shamma・Gilbert 2014、CHI）。YUYU は「人の顔は使わない」決まりなので、顔の代わりに**手や後ろ姿など人の気配**を入れると近い効果があるかもしれません（これは研究の結果ではなく、私の仮説です）。
* **フィルターをかけた写真は、見られる確率が21%、コメントされる確率が45%高い。**暖かい色、コントラストと明るさを上げる加工がよく効いた（Bakhshi ほか 2015、ICWSM）。金曜の「写真をもとにした絵」の方向は、この結果と合っています。
* **見た目が整理されていて色が適度なものほど、最初の印象がよい。**ごちゃごちゃしすぎても単調すぎても下がる（Reinecke ほか 2013、CHI）。投稿画像も「主役1つ、余白多め」が向いています。

## 今のままでよいところ

測った範囲で、次の点はすでに研究やガイドラインに沿っています。変えるときも残してください。

* スマホで横にはみ出すページがない
* ダークモードと「動きを減らす」設定に対応している
* 言語の選択肢をその言語自身の名前（ខ្មែរ、中文）で出している。国旗を使っていない（NN/g）
* クメール語ページの行間を1.9に広げている（クメール文字は上下に重なる記号が多い）
* 各言語ページを検索エンジンに知らせる設定（hreflang）がある
* 投稿管理は日付を押すとその日の作業だけが開く（段階的開示）
* 次にやる日がオレンジの枠で分かる
* コピー後に「コピーしました ✓」と出る（状態を見せる）
* 削除はポップアップではなく、その場で「削除する / やめる」を聞く
* とわなにかトップは1列のカードで迷う所が少ない

## とわなにか共通のUIルール（案）

どのサイトにもそのまま使える形にしました。新しいページを作るときと、見直すときのチェックに使えます。

1. 押せるものは高さ・幅とも44px以上。隣との間は8px以上。
2. 本文は16px以上（読み物は18px）。小さい注記でも13px以上。
3. 文字と背景のコントラストは4.5:1以上（大きい見出しは3:1以上）。写真の上の文字には下地を敷く。
4. 状態は色だけで示さない。✓ や「済」などの文字を添える。
5. 1画面でいちばんしてほしいことは1つ。それを最も大きく、最初の画面に。
6. めったに使わないものは畳んで後ろへ（段階的開示）。ただし消えると困る操作は畳まない。
7. 保存がどこにあるか、まだ保存されていない変更があるかを常に見せる。
8. 取り消せる操作は確認を挟まず「元に戻す」を出す。取り消せない操作だけ、その場で確認する。
9. アイコンだけのボタンを作らない。名前を添える。
10. 言語はその言語の名前で選ばせ、国旗は使わない。ページの言語は lang で正しく示す。
11. 本文の1行は日本語で35〜40字、英語で60〜75字程度に（組版の目安）。
12. 読み込むフォントや画像はそのページで使うものだけ。
13. スマホ幅（約390px）で横スクロールが出ないことを毎回確かめる。

## 出典

* W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)（1.4.1 色の使用、1.4.3 コントラスト、2.5.5 / 2.5.8 ターゲットの大きさ）
* W3C, [Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
* Nielsen Norman Group, [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)
* Nielsen Norman Group, [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
* Nielsen Norman Group, [Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/)（視線計測）
* Nielsen Norman Group, [Icon Usability](https://www.nngroup.com/articles/icon-usability/)
* Nielsen Norman Group, [Flags Are Not Languages](https://www.nngroup.com/alertbox/flagproblem.html)
* Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. *Journal of Experimental Psychology*, 47(6).
* Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology*, 4(1).
* Parhi, Karlson & Bederson (2006). Target size study for one-handed thumb use on small touchscreen devices. *MobileHCI ’06*.
* Hoober, S. (2013). [How Do Users Really Hold Mobile Devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) UXmatters.
* Lindgaard, Fernandes, Dudek & Brown (2006). Attention web designers: You have 50 milliseconds to make a good first impression! *Behaviour & Information Technology*, 25(2).
* Reinecke, Yeh, Miratrix, Mardiko, Zhao, Liu & Gajos (2013). [Predicting users’ first impressions of website aesthetics with a quantification of perceived visual complexity and colorfulness](https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf). *CHI ’13*.
* Rello, Pielot & Marcos (2016). [Make It Big! The Effect of Font Size and Line Spacing on Online Readability](https://researchr.org/publication/RelloPM16). *CHI ’16*.
* Bakhshi, Shamma & Gilbert (2014). Faces engage us: Photos with faces attract more likes and comments on Instagram. *CHI ’14*（[Georgia Tech の発表](https://www.news.gatech.edu/news/2014/03/20/face-it-instagram-pictures-faces-are-more-popular)）
* Bakhshi, Shamma, Kennedy & Gilbert (2015). Why we filter our photos and how it impacts engagement. *ICWSM ’15*.
* Apple, [Human Interface Guidelines: Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)（44pt）
* Google / SOASTA (2016). The need for mobile speed（3秒で53%離脱）

測り方: 2026年11月30日のリポジトリをスマホ幅390px・PC幅1280pxで開き、押せる要素の大きさ、文字の大きさ、文字と背景のコントラストを自動で測り、画面を目で確認しました。管理画面はログイン後の表示を再現して確認しました。HIYOKO はトップだけを見ています。
