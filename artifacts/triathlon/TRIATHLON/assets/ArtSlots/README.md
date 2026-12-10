# 絵の枠（ArtSlots）

絵を足すときの、置き場所・比率・名前のきまり。

| 種類 | 比率 | 形式 | 置き場所と名前の例 |
|---|---|---|---|
| 立ち絵（全身） | 2:3 | 透明PNG | `assets/char/akari-full.png` |
| 顔 | 1:1 | 透明PNG | `assets/char/akari-face.png` |
| 背景 | 16:9 | PNG/JPG | `assets/bg/market-alley.png` |
| 場面（物語の挿絵） | 4:3 | PNG/JPG | `assets/scene/ep03-1.png` |
| 記録の挿絵 | 3:2 | PNG/JPG | `assets/record/patrol-0001.png` |

- 名前は半角の小文字とハイフン。人物は「名前-種類」。
- 人物の絵は透明PNG。単色の縁取りは付けない。
- 1枚は15 MB以下。まず小さく（横1200px程度）で出して、決まってから大きくする。
- 絵がまだないときは、ArtSlot の点線の枠のままにしておく。
