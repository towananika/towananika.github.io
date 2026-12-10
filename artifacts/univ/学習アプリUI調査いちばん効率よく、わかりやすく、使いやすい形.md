# 学習アプリUI調査：いちばん効率よく、わかりやすく、使いやすい形

> もとは Claude のアーティファクト（Docs）。2026-12-04 更新。2026-12-11 に MD へ移して保管。

日付：Dec 4, 2026
## 結論

いちばん効くのは「見た目」より「画面が学び方を正しく運ぶこと」。研究の量がいちばん多いのは、思い出す練習・間隔をあけた復習・理由つきのすぐの答え合わせの3つで、口コミ（Duolingo の Google Play レビュー10万件超の分類）でいちばん多い話題は「中身」（74.2%）、次が「教え方」（14%）、「動作」（9.1%）で、見た目や操作そのものへの声は少なめでした。つまり画面は、中身と学び方を邪魔しないことがいちばん大事です。トワナに入れる上位5つはこれです。

1. **授業の中心を「読む」から「思い出して答える」へ。** 小テストを授業の途中と最後に入れる（217件の研究のまとめ）。
2. **復習は自動で、日をあけて出す。** 今日のページに「今日の復習 N問」を1つだけ出す（317件の実験のまとめ）。
3. **答えた直後に「なぜ」を1行。** 正解を出すだけより、理由まで出すほうが効く。
4. **1画面に大きなボタン1つ。** 今日タブは「次の授業を始める」だけを大きく。選ぶものを減らす。
5. **軽く、速く、止めない。** 広告・回数制限・連続日数の圧はなし。口コミでは同じ問題のくり返し、回数制限（エネルギー）、夜の通知への不満が目立つ。

## 調べた件数と数え方

合計は研究 約1,500件、アプリのデザイン859件、口コミ 10万件超で、2,000件は超えています。ただし1件ずつ読んだのではありません。たくさんの研究をまとめた「メタ分析」や、口コミを機械で分類した論文を約30本読み、その中に入っている件数を数えました。

| 種類 | 何を数えたか | 件数 | 確かさ |
| --- | --- | --- | --- |
| 研究のまとめ | メタ分析など18本に入っている研究・実験の数（重なりあり） | 約1,516件 | 要旨・まとめで確認 |
| 大きな実験 | ハーバード・MIT・スタンフォードのオンライン講座247個の受講生 | 約25万人 | 要旨で確認 |
| 操作の実験 | NN/g のメニューを隠す・見せるの比較 | 179人 | 要旨で確認 |
| アプリの画面 | 連続日数（ストリーク）の画面デザイン | 859件 | 記事を読んで確認 |
| 口コミ | Duolingo の Google Play レビューの分類 | 10万件超 | 要旨を読んで確認 |
| 口コミ | Duolingo と Babbel のレビュー | 380件 | 要旨を読んで確認 |
| 口コミ（参考） | 学習アプリ16個のレビュー200万件、教育アプリ800個のレビュー100万件 | 約300万件 | 検索の要約だけ。本文は出版社が開かせず未確認 |

注意：研究の件数は、別々のまとめに同じ研究が入っていることがあるので、重なりを除くと少し減ります。口コミは自分で投稿を読んだのではなく、論文の集計を使いました。

## ランキング：効く形トップ16

重みは10点満点・0.1刻み。研究の量と確かさ、効果の大きさ、口コミとの一致、トワナの画面にどれだけ直接かかわるかを合わせて決めました。効果の大きさ（g や d）は 0.2 で小、0.5 で中、0.8 で大の目安です。

| 順位 | UIの形 | 重み | 根拠 | 出典 |
| --- | --- | --- | --- | --- |
| 1 | 授業の途中と最後に「思い出して答える」小テスト（選ぶ問題と書く問題を混ぜる） | 9.6 | 研究217件。読み直すより、テストのほうが覚える。2種類を混ぜた形がいちばん | [Adesope ほか 2017](https://www.learningscientists.org/blog/2017/2/9-1) |
| 2 | 復習は日をあけて自動で出す（今日の復習 N問） | 9.4 | 317実験（184論文）。まとめてやるより間をあけるほうが残る | [Cepeda ほか 2006](https://pubmed.ncbi.nlm.nih.gov/16719566/) |
| 3 | 答えた直後に「なぜ」を1行。間違えたらもう一度答えさせる | 9.0 | 40研究：理由つき 0.49、正解だけ 0.32、○×だけ 0.05。46研究：正しく答えるまで続ける形が最強 | [Van der Kleij ほか 2015](https://people.acer.org/en/publications/effects-of-feedback-in-a-computer-based-learning-environment-on-s/)、[ネットワーク・メタ分析](https://hal.in2p3.fr/LARAC/hal-04607898v1) |
| 4 | 1画面に大きなボタン1つ。選ぶものを減らす | 8.5 | 選択肢が多すぎると決められない：99件（7,202人）。複雑さや迷いがあると強く出る | [Chernev ほか 2015](https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual) |
| 5 | 授業を小さく区切る（1つ5分前後、自分で「次へ」） | 8.3 | 56研究・88比較で、覚える・使える両方に小〜中の効果 | [Mayer 原則のまとめ](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) |
| 6 | 飾りを削る・大事なところだけ目立たせる | 8.2 | 飾りを削る：19中18で効果（中央値0.86）。目立たせる：28中26（0.70）、別のまとめで29研究 d=0.38 | [Mayer 2021](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) |
| 7 | 下に固定したタブ4つ（メニューを隠さない） | 8.0 | メニューを隠すと見つけられる率がほぼ半分に（179人）。タブは5つまで | [NN/g 隠れたメニュー](https://www.nngroup.com/articles/hamburger-menus/)、[NN/g モバイルの案内](https://www.nngroup.com/articles/mobile-navigation-patterns/) |
| 8 | 押す場所は大きく（約1cm角、44pt / 48dp 以上） | 7.9 | 小さいと押し間違いが増える。Apple・Google・WCAG がそろって基準を出している | [NN/g タッチの大きさ](https://www.nngroup.com/articles/touch-target-size/) |
| 9 | 解き方の見本を先に見せてから解かせる | 7.4 | 数学の研究43〜55件で g=0.48 | [Barbieri ほか 2023](https://oaks.kent.edu/hcri/meta-analysis-worked-examples-effect-mathematics-performance) |
| 10 | 「今日いつ勉強する？」を1タップで決める | 7.3 | 94研究・8,000人超で d=0.65。ただし25万人のオンライン講座では効果がかなり小さくなった | [Gollwitzer & Sheeran 2006](https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions)、[Kizilcec ほか 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459) |
| 11 | 自分で選べる余地（順番・量・休み）と、理由の説明 | 7.2 | 144研究・7.9万人。「できる」「自分で選べる」感じがやる気の土台 | [Bureau ほか 2021](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8935530/) |
| 12 | スマホで1日数分ずつ | 7.0 | 110研究で 0.52（中） | [Sung ほか 2016](https://scholar.lib.ntnu.edu.tw/en/publications/the-effects-of-integrating-mobile-devices-with-teaching-and-learn-2/) |
| 13 | ゲーム要素は軽く（星・バッジ・進み具合） | 6.4 | 理解に g=0.49（19研究）、やる気 0.36。厳しい研究だけだとやる気・行動への効果は不安定 | [Sailer & Homner 2020](https://link.springer.com/article/10.1007/s10648-019-09498-w) |
| 14 | 似ているもの同士を混ぜて出す（区別の練習） | 6.2 | 59研究で g=0.42。ただし単語だけは逆効果（-0.39）。似たもの同士の区別にだけ使う | [Brunmair & Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/) |
| 15 | 進み具合のバーは「速く進んで見える」形だけ | 5.6 | 32実験：いつも同じ速さのバーは途中でやめる人を減らさない。遅く見えるバーは逆に増やす | [Villar ほか 2013](https://research.google/pubs/where-am-i-a-meta-analysis-of-experiments-on-the-effects-of-progress-indicators-for-web-surveys/) |
| 16 | 成績グラフは「次にやること」とセットで | 5.3 | 38研究：グラフだけでは成績は上がらない。参加は増える | [学習ダッシュボードのまとめ](https://arxiv.org/abs/2312.15042) |

## 口コミから見えたこと

口コミの声のほとんどは「中身と教え方」についてで、画面の見た目はあまり話題になりません。画面の役目は、良い中身に早く、迷わずたどり着かせることです。

| アプリ | 好かれている点 | 不満 | 出典 |
| --- | --- | --- | --- |
| Duolingo（Google Play 10万件超） | — | 話題の割合：中身 74.2%、教え方 14%、動作 9.1% | [iJIM 2025](https://online-journals.org/index.php/i-jim/article/view/52891) |
| Duolingo・Babbel（380件） | Duolingo：ゲームらしさと、授業がかんたんで短いこと。Babbel：筋道だった教え方と文化の説明 | Duolingo：同じ問題のくり返し、深さが足りない。Babbel：高い、自分向けにならない | [Frontiers 2025](https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2025.1569058/full) |
| Duolingo（Trustpilot） | 単語の練習、短い授業、リーグ | 連続日数の通知、授業ごとの広告、回数制限（エネルギー）、くり返しが多い | [Trustpilot](https://www.trustpilot.com/review/duolingo.com?page=7)（検索の要約） |
| Anki | すっきり、効く | 覚えるまでが大変、画面がごちゃごちゃ、設定が多い | [G2](https://www.g2.com/products/anki/reviews)（検索の要約） |
| 連続日数の画面 859件 | 休みを許す仕組み（フリーズ、直す道具）は好評 | 怖がらせる言葉、タイマー、夜11時の通知。1日休んでも習慣づくりにはほとんど影響しない（研究の引用） | [Mobbin](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs) |

Duolingo 自身の実験（会社の発表）では、休み券を1枚から2枚にすると毎日20万人多く戻り、1日の目標を1授業に下げると7日続く人が40%以上増えました。ハードルを下げて、休みを許すほうが続きます。

## トワナへの具体案

下のタブ4つ（今日・科目・成績・わたし）のままでよく、各画面で「大きな行動1つ」を守れば、上の研究と口コミのほとんどに合います。括弧の数字はランキングの順位です。

| 画面 | 大きな行動1つ | 入れるもの | 入れないもの |
| --- | --- | --- | --- |
| 今日 | 「次の授業を始める（約5分）」 | 復習がたまっている日は、そのボタンが「今日の復習 N問→授業」の順になる（2）。「今日いつ？」は1タップで、答えなくても進める（10）。今学期の進みは細い線1本（15） | 連続日数、ランキング、たくさんのカード |
| 授業 | 「次へ」 | 1画面1つのこと（5）。説明は短く、大事な語だけ色（6）。解き方の見本→自分で解く（9）。途中で2〜3問、思い出して答える（1） | 飾りの絵、動く背景、説明と同じ文の読み上げ（だぶりは効果0.10と弱い） |
| テスト | 「答える」 | 選ぶ問題と書く問題を混ぜる（1）。答えたらすぐ○×＋「なぜ」1行。間違えたらもう1回（3）。似たもの同士は混ぜて出す（14）。ボタンは大きく（8） | 制限時間の圧、ライフ（ハート）制、答えが問題文に漏れること |
| 科目 | 「この科目を取る」 | おすすめを1つ上に、他は下に短く（4）。順番と量は自分で変えられる（11） | 最初から全科目を同じ大きさで並べる |
| 成績 | 「弱いところを復習」 | GPA・単位・一覧のあとに、弱い診断とその復習ボタン（16） | グラフだけで終わる画面 |
| わたし（設定） | なし（必要な時だけ来る） | 言語、明るさ、文字の大きさ、通知の時刻（自分で選ぶ。夜遅くは出さない）、記録の保存・削除 | 設定を深い階層に隠す |

全体の決まり：下のタブは4つのままで固定し、授業とテストの間だけ隠す（集中のため）。押す場所は44pt以上。生活の中の時間でも続くよう、どの画面も途中でやめて、次にそこから戻れるようにする。

## やらないほうがいいこと

- **連続日数で怖がらせる。** 859画面の分析で、連続日数は「失う怖さ」で動かす仕組みだとわかった。1日休んでも習慣にはほぼ影響しないので、出すなら「今週何日やったか」程度に。
- **回数制限・広告で授業を止める。** Duolingo の口コミで持続的に不満が出ている。
- **メニューを≡に隠す。** 見つけられる率がほぼ半分になる（NN/g、179人）。
- **飾りや、画面の文をそのまま読み上げる音声。** 削ったほうが覚える（19中18の実験）。だぶりは効果が弱い（0.10）。
- **グラフやダッシュボードだけで成績が上がると期待する。** 38研究で成績への効果は小さいかなし。
- **単語をばらばらに混ぜて覚えさせる。** 単語の混ぜ出しは逆効果（-0.39）。混ぜるのは似た文法や紛らわしい語の区別だけ。
- **答え合わせを「○×だけ」にする。** 効果は0.05でほぼゼロ。理由を付けると0.49。
- **「次に何をする？」を学生に選ばせる画面を增やす。** 迷うと、選ばずに閉じる。

## 出典

要旨やまとめページで数字を確かめました。論文の本文までは読んでいないものが多く、小数点以下の数字は元の論文で少し違うことがあります。

- 思い出す練習：[Adesope, Trevisan & Sundararajan 2017（217研究）](https://www.learningscientists.org/blog/2017/2/9-1)
- 間隔をあける：[Cepeda ほか 2006（317実験）](https://pubmed.ncbi.nlm.nih.gov/16719566/)
- 答え合わせ：[Van der Kleij ほか 2015（40研究）](https://people.acer.org/en/publications/effects-of-feedback-in-a-computer-based-learning-environment-on-s/)、[Swart ほか 2019（104比較）](https://scholarlypublications.universiteitleiden.nl/handle/1887/82748)、[ネットワーク・メタ分析（46研究）](https://hal.in2p3.fr/LARAC/hal-04607898v1)
- 選択肢の多すぎ：[Chernev ほか 2015（99件）](https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual)
- マルチメディアの原則：[Mayer 2021 のまとめ](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)
- メニューとタブ：[NN/g 隠れたメニュー](https://www.nngroup.com/articles/hamburger-menus/)、[NN/g モバイルの案内](https://www.nngroup.com/articles/mobile-navigation-patterns/)、[NN/g タッチの大きさ](https://www.nngroup.com/articles/touch-target-size/)
- 解き方の見本：[Barbieri ほか 2023](https://oaks.kent.edu/hcri/meta-analysis-worked-examples-effect-mathematics-performance)
- いつやるか決める：[Gollwitzer & Sheeran 2006（94研究）](https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions)、[Kizilcec ほか 2020（約25万人）](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459)
- やる気の土台：[Bureau ほか 2021（144研究）](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8935530/)
- スマホ学習：[Sung, Chang & Liu 2016（110研究）](https://scholar.lib.ntnu.edu.tw/en/publications/the-effects-of-integrating-mobile-devices-with-teaching-and-learn-2/)
- ゲーム要素：[Sailer & Homner 2020](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- 混ぜて出す：[Brunmair & Richter 2019（59研究）](https://pubmed.ncbi.nlm.nih.gov/31556629/)
- 進み具合のバー：[Villar, Callegaro & Yang 2013（32実験）](https://research.google/pubs/where-am-i-a-meta-analysis-of-experiments-on-the-effects-of-progress-indicators-for-web-surveys/)
- 学習ダッシュボード：[システマティックレビュー（38研究）](https://arxiv.org/abs/2312.15042)
- 口コミ：[Duolingo レビュー10万件超の分類](https://online-journals.org/index.php/i-jim/article/view/52891)、[Duolingo・Babbel 380件](https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2025.1569058/full)、[連続日数の画面859件](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)、[学習アプリ16個・200万件（本文未確認）](https://link.springer.com/article/10.1007/s10639-026-14069-y)
