# TRIATHLON

> もとは Claude のアーティファクト（Design System）。2026-11-07 更新。2026-12-11 に MD へ移して保管。

元のファイル一式は [TRIATHLON/](TRIATHLON/) フォルダにあります。

---

## README.md

# TRIATHLON

九つの光が、一生をかけて灯る町。

このシステムは、絵を差しかえるだけで画面ができるように、色・文字・部品・絵の枠のきまりをまとめたものです。絵（GPTの画像）は、あとから「絵の枠」に入れます。

## 言葉のきまり（Content fundamentals）
- 日本語だけ。ハングルは使わない。
- 数字や順位で競わせない。画面に出すのは、1日1つの選択と、一行の記録。
- 年を重ねる人の悩み（性も含む）は、正直に、でも見せ物にしない。18歳未満を性的に描かない。
- 例：記録の一行は「アカリ：見えたことは、声で伝えないと、誰にも伝わらない」のように、本人のことばで書く。

## 見た目のきまり（Visual foundations）
- **地と文字**：純白・純黒は使わない。明るい面は `bg`（紙の白）に `surface`、文字は `ink`（墨の黒）。暗い面は夜の黒と月の白。
- **公式の色**：白・青・ターコイズ。いちばん目立たせたい所だけ `accent`（ターコイズ）。その上の文字は `accent-ink`。
- **三色の光**：`light-red`（体のあたたかさ）、`light-green`（外へ知りたい気持ち）、`light-blue`（内側の不安と想像）。人物・スキル・背景の色づかいを、この三色でそろえる。物語と人生の地図の中だけで使い、ボタンやリンクには使わない。
- **金**：`gold` は読者（名前のない声）を示すときだけ。
- **形**：灯は丸（`radius-pill`）、カードと絵の枠は `radius-lg`、ボタンは `radius-md`。影は使わない。
- **文字**：見出しと本文は Noto Sans JP、ロゴ（TRIATHLON）だけ Montserrat で字間を広くあける。

## 絵のきまり（Iconography・絵の入れ方）
絵は「絵の枠」の種類ごとに、比率と置き場所が決まっています。詳しくは `assets/ArtSlots/README.md`。
- 立ち絵（全身）2:3、顔 1:1、背景 16:9、場面 4:3、記録の挿絵 3:2。
- 人物の絵は透明PNG。明るい面と暗い面の両方で読めるように、輪郭を白でも黒でも縁取らない。
- 絵がまだない枠は、点線の枠に「ここに絵」と出す。空にしておかない。

## 部品
- **Lamp（灯）**：一人の光。消・点・強の3つ。
- **CharacterCard（人物カード）**：絵の枠、名前、クラス、光の色。
- **PatrolRecord（見回りの記録）**：1回の見回りの結果、助言が効いたか、覚えたこと、一言ねぎらう欄。
- **ArtSlot（絵の枠）**：比率が決まった、絵の入れ場所。
- **BattleSymbols（戦闘の記号）**：軍の地図の考え方で、陸・海・空の形と、味方・相手・推定・中立の塗り、矢印と範囲の記号をまとめた一覧。
- **BattleMap（戦闘の地図）**：戦いを2Dの地図で見せる。高さ・遮るもの・声の届く範囲を記号で描き、番号で記録の文章とつなぐ。

## 初めて見る人への約束
- 最初に覚えるものは3つまで。ほかは「くわしく」に分けて、あとから開く。
- 名前や意味は、絵や記号の横に直接書く。凡例を探さなくても読めるようにする。
- 番号は、地図と文章で同じものを使う。

## 使うときの約束
- 色は `var(--ink)` のように、トークンの名前で使う。16進の値を直接書かない。
- 光の色は意味で使う。飾りで赤・緑・青を並べない。
- 画面の左右の余白は `space-4`（16px）以上。


---

## assets/ArtSlots/README.md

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


---

## components/ArtSlot/README.md

比率が決まった、絵の入れ場所。絵がまだないときも、枠だけで画面が成り立つ。

- 種類は立ち絵2:3、顔1:1、背景16:9、場面4:3、記録の挿絵3:2。
- 絵がないときは、点線の枠に「ここに絵」と種類を出す。
- 絵が入ったら `object-fit: cover`（背景・場面）か `contain`（立ち絵・顔）で入れる。


---

## components/ArtSlot/preview.html

ここに絵

立ち絵 2:3

ここに絵

顔 1:1

ここに絵

背景 16:9

ここに絵

場面 4:3

ここに絵

記録 3:2

---

## components/BattleMap/README.md

戦いを2Dの地図の上で見せる部品。文章の記録と番号でつながり、「どこで何があったか」が一目で分かる。記号は BattleSymbols（陸・海・空）に従う。

- 戦いは自動なので、地図は見るだけ。操作する場所は朝の準備と助言だけ。
- 味方は塗り、相手は赤い枠の白抜き、見えない相手は点線と「?」、中立（渡し舟など）は灰色。形は領域（陸は長方形、海は円、空は半円）。
- 高さは等高線（高台）、遮るものは岩、川・海は水色で描く。
- 声が届く範囲は点線の円、見えている線は細い実線と点で示す。
- 番号①②③は、見回りの記録の行とそろえる。記録を読みながら地図を追える。
- 数字（体力・ダメージ）は出さない。

## 初めて見る人のために
- 覚える記号は3つだけ：味方（塗り）・相手（赤い枠）・見えない相手（点線と「?」）。くわしい記号は BattleSymbols にまとめ、地図には出さない。
- 名前は地図の上に直接書く（頭文字だけにしない）。
- 地図の下に、番号ごとの一文を置く。番号は地図の丸い数字と同じ。


---

## components/BattleMap/preview.html

### 渡し場の北・川ぞい草地

結果：相手を引かせた。味方は全員戻った。

川


高台


舟

?


ツ
ア
シ
アカリ
シオン
ツバサ（班長）
相手
見えない相手
渡し舟
1
2
3

味方
相手
見えない相手

丸い番号の順に、記録を読みながら地図を見ます。

1. 1ツバサが、高台を先に取った。
2. 2アカリが降りかけて、呼ばれて止まった。
3. 3相手が回りこむのを、アカリだけが見ていた。

---

## components/BattleSymbols/README.md

戦闘の地図で使う記号の一覧。軍の地図の考え方（形で領域、色と塗りで立場を分け、矢印で動きを示す）を、この世界に合わせて使う。陸・海・空のどれにも使える。

- **形＝領域**：陸は長方形、海（水上）は円、空は上が丸い半円。同じ立場でも形で領域が分かる。
- **塗り＝立場**：味方はターコイズの塗り、相手は赤い枠の白抜き、推定（見えない・見失った）は点線の枠と「?」、中立（町の人・渡し舟）は灰色。色だけに頼らず、塗りかたでも区別する。
- 班の記号は、上に点1つ（軍の「分隊」の印）。班長は二重の枠。
- 戦闘不能は斜線の×。死は描かない。
- 矢印：前進＝太い矢印、待ち伏せ＝止めの横線つき、側面から＝曲がった矢印、制圧射撃＝ぎざぎざの矢印。
- 赤・緑・青の光の色は、この地図には出さない（相手の赤と混ざるため）。
- 海の中（潜る）や宇宙が必要になったら、同じ考えで形を足す。

## 初めて見る人のために
- 最初に見せるのは3つだけ（味方・相手・見えない相手）。残りは「くわしく」に分ける。
- 専門用語は使わず、ふだんの言葉で書く。


---

## components/BattleSymbols/preview.html

### まずは、この3つだけ

**味方**塗りつぶし

**相手**赤い枠・白抜き

?**見えない相手**点線と「?」

### くわしく：領域（形）と立場（塗り）

|  | 陸 | 海（水上） | 空 |
| --- | --- | --- | --- |
| 味方 塗り |  |  |  |
| 相手 赤い枠 |  |  |  |
| 推定 点線＋? | ? | ? | ? |
| 中立 灰 |  |  |  |

### くわしく：印・動き・範囲

班**味方の班**上の点＝班（5人）

長**班長**二重の枠

**戦闘不能**倒れた（死ではない）

**前進**制圧前進

**待ち伏せ**止まって待つ

**側面から**回りこむ

**制圧射撃**動きを止める

**目標**行く先・守る所

**声の範囲**点線の円

**見えている線**先の点＝見えた相手

**区画の境**見回りの範囲

---

## components/CharacterCard/README.md

人物を1枚で見せるカード。絵の枠（立ち絵）、名前、クラス、光の色が入る。

- 絵がまだない人は、絵の枠を点線のまま出す。
- 光の色は Lamp と同じ色。クラスの色（R・G・B）と、その人の光の色を混ぜない。
- 名前は1行。クラスは補足（`muted`）。


---

## components/CharacterCard/preview.html

ここに絵

アカリ

ファイター

赤の光

ここに絵

ツバサ

ウォリアー

赤の光

ここに絵

シオン

ナイト

赤の光

---

## components/Cover/preview.html

# TRIATHLON

九つの光が、一生をかけて灯る町

---

## components/Lamp/README.md

一人の光を、丸い灯で見せる部品。赤・緑・青の三色と、消・点・強の3つの状態がある。

- 色は人物・スキル・背景の光の色に合わせる。意味のない飾りには使わない。
- 消＝まだ灯っていない／点＝灯った／強＝その話で特に強く灯った。
- 色だけで状態を伝えない。点と強は、輪の太さも変える。


---

## components/Lamp/preview.html

消

点

強

---

## components/PatrolRecord/README.md

見回り1回分の結果を、文章で読ませる記録の部品。

- 上に区画と結果、中に「助言が効いたか」と出来事、下に覚えたことと、一言ねぎらう欄。
- 戦いの様子は絵にせず文章で書く。誰が何を見て、どう決めたかを一行ずつ。
- 数字は出さない。覚えたことは、本人のことばで一行。


---

## components/PatrolRecord/preview.html

### 渡し場の北・川ぞい草地

結果：引かせた。味方は全員戻る。

* 効いた助言「高台を先に」。ツバサが従い、高台を取れた。
* 効かなかったアカリは待てずに降りかけたが、名前を呼ばれて止まった。
* 声が届かず右への回りこみを見たのはアカリだけ。自分の判断で止めた。

覚えたこと

> アカリ：見えたことは、声で伝えないと、誰にも伝わらない。

一言ねぎらう

例：アカリ、よく見ていた

送る

---

## design-system.json

```json
{
  "v": 3,
  "assetGroups": {
    "ArtSlots": {
      "files": {},
      "name": "ArtSlots",
      "order": [],
      "tile": "m"
    }
  },
  "blobs": {},
  "createdOnFiles": {
    "at": "2026-11-07T03:30:00Z",
    "v": 1
  },
  "docs": {
    "readme": "project/README.md",
    "sections": []
  },
  "groups": [
    "ArtSlots"
  ],
  "lastChange": {
    "at": "2026-11-07T04:40:00Z",
    "by": "remitech",
    "note": "初めてでも分かる形に：記号3つ、名前の直書き、番号つきの読み方",
    "via": "Claude Code"
  },
  "layout": "files",
  "libraries": [],
  "namespace": "Triathlon",
  "sections": {},
  "title": "TRIATHLON"
}
```

---

## tokens.json

```json
{
 "name": "TRIATHLON",
 "version": 1,
 "color": {
  "themes": [
   {
    "id": "light",
    "name": "明るい（紙）"
   },
   {
    "id": "dark",
    "name": "暗い（夜）"
   }
  ],
  "tokens": [
   {
    "name": "bg",
    "value": {
     "light": "#f3f6f5",
     "dark": "#131b20"
    },
    "usage": "ページの地。紙の白／夜の黒。純白・純黒は使わない。"
   },
   {
    "name": "surface",
    "value": {
     "light": "#fbfcfc",
     "dark": "#1b262c"
    },
    "usage": "カードの面。bg の上に重ねる。"
   },
   {
    "name": "ink",
    "value": {
     "light": "#26323a",
     "dark": "#e3ebea"
    },
    "usage": "本文と見出しの文字。bg と surface の上で使う。"
   },
   {
    "name": "muted",
    "value": {
     "light": "#5b6b73",
     "dark": "#9db0b3"
    },
    "usage": "補足・ラベルの文字。bg と surface の上で使う。"
   },
   {
    "name": "line",
    "value": {
     "light": "#d5dfde",
     "dark": "#2a3a42"
    },
    "usage": "区切り線と枠線。"
   },
   {
    "name": "accent",
    "value": {
     "light": "#22aaa6",
     "dark": "#3cc4bf"
    },
    "usage": "ボタンなど、いちばん目立たせたい所の面。文字には使わず、上の文字は accent-ink。"
   },
   {
    "name": "accent-ink",
    "value": {
     "light": "#0f2a2c",
     "dark": "#0f2a2c"
    },
    "usage": "accent の上の文字。"
   },
   {
    "name": "blue",
    "value": {
     "light": "#2f6fb8",
     "dark": "#6fa3e0"
    },
    "usage": "見出しとリンク。青の光（心の内側）にも使う。"
   },
   {
    "name": "navy",
    "value": {
     "light": "#173a63",
     "dark": "#335e8f"
    },
    "usage": "濃い面（バナー・ロゴの地）。"
   },
   {
    "name": "mist",
    "value": {
     "light": "#dcf1ef",
     "dark": "#1f3a3b"
    },
    "usage": "カードの背景に使う、ごくうすい水色。"
   },
   {
    "name": "gold",
    "value": {
     "light": "#c9a646",
     "dark": "#d9ba63"
    },
    "usage": "読者（名前のない声）を示すときだけ使う。"
   },
   {
    "name": "light-red",
    "value": {
     "light": "#d9707a",
     "dark": "#e58a94"
    },
    "usage": "赤の光：体のあたたかさ・ひかれる気持ち。物語と人生の地図の中だけ。"
   },
   {
    "name": "light-green",
    "value": {
     "light": "#4fae84",
     "dark": "#6cc79f"
    },
    "usage": "緑の光：外へ知りたい気持ち。物語と人生の地図の中だけ。"
   },
   {
    "name": "light-blue",
    "value": {
     "light": "{blue}",
     "dark": "{blue}"
    },
    "usage": "青の光：内側の不安と想像。blue と同じ色。"
   },
   {
    "name": "side-foe",
    "value": {
     "light": "#c4523f",
     "dark": "#e8856f"
    },
    "usage": "戦闘の地図で「相手」の記号の枠に使う。赤の光（light-red）とは別。光の色は戦闘の地図には出さない。"
   }
  ]
 },
 "type": {
  "fonts": [],
  "families": {
   "sans": "\"Noto Sans JP\", system-ui, -apple-system, sans-serif",
   "logo": "\"Montserrat\", \"Noto Sans JP\", system-ui, sans-serif"
  },
  "groups": [
   {
    "name": "見出し",
    "family": "sans",
    "styles": [
     {
      "name": "title",
      "fontSize": "28px",
      "lineHeight": "36px",
      "fontWeight": 700,
      "usage": "ページの題。"
     },
     {
      "name": "heading",
      "fontSize": "20px",
      "lineHeight": "28px",
      "fontWeight": 700,
      "usage": "節の見出し。"
     }
    ]
   },
   {
    "name": "本文",
    "family": "sans",
    "styles": [
     {
      "name": "body",
      "fontSize": "16px",
      "lineHeight": "28px",
      "fontWeight": 400,
      "usage": "物語と説明の本文。1行は全角30字前後まで。"
     },
     {
      "name": "label",
      "fontSize": "13px",
      "lineHeight": "20px",
      "fontWeight": 500,
      "letterSpacing": "0.04em",
      "usage": "ラベル・補足。"
     }
    ]
   },
   {
    "name": "ロゴ",
    "family": "logo",
    "styles": [
     {
      "name": "logo",
      "fontSize": "72px",
      "lineHeight": "68px",
      "fontWeight": 700,
      "letterSpacing": "0.12em",
      "usage": "TRIATHLON の文字。英字の間をあける。"
     }
    ]
   }
  ]
 },
 "spacing": {
  "tokens": [
   {
    "name": "space-1",
    "value": "4px",
    "usage": "小さな余白。"
   },
   {
    "name": "space-2",
    "value": "8px",
    "usage": "部品の中の余白。"
   },
   {
    "name": "space-3",
    "value": "12px",
    "usage": "行どうしの間。"
   },
   {
    "name": "space-4",
    "value": "16px",
    "usage": "カードの内側。画面の左右の余白の最小。"
   },
   {
    "name": "space-6",
    "value": "24px",
    "usage": "部品どうしの間。"
   },
   {
    "name": "space-8",
    "value": "32px",
    "usage": "節どうしの間。"
   }
  ]
 },
 "radius": {
  "tokens": [
   {
    "name": "radius-sm",
    "value": "6px",
    "usage": "小さなラベル・チップ。"
   },
   {
    "name": "radius-md",
    "value": "12px",
    "usage": "ボタン・入力欄。"
   },
   {
    "name": "radius-lg",
    "value": "20px",
    "usage": "カード・絵の枠。"
   },
   {
    "name": "radius-pill",
    "value": "999px",
    "usage": "灯（丸）とピル形のボタン。"
   }
  ]
 }
}
```
