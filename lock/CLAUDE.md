# lock/（内側のページの鍵）

2026-12-29、本人「GITHUB全ページに関して暗号化を追加」、範囲はカードの答え「内側の資料だけ」。区分は「一般、関係者、管理者、オーナー」で、「上位は下位の権限を基本もっている」。

- 見せるページ（ゲーム、公式サイト、現来書院、天気など）には鍵をかけない。社内の数字、分析、手順、企画のページだけ。
- **元の文章は、共有フォルダ `/mnt/project-files/locked/<サイト>/`**（リポジトリと同じ形のフォルダ）。直す時は元を直し、`node lock/build.mjs /mnt/project-files/locked <サイト>` で作り直してPRにする。入れ物（`index.html`）と `enc/` は手で直さない。平文と `keys.json` を、このリポジトリに入れない。
- 鍵は、サーバー（`hibiki/worker/notes.js` の `site`）が、そのプロジェクトの役割を毎回確かめて渡す。絵や共通の部品（CSS、JS）は公開のまま読む。
- 鍵がもれた心配がある時は、オーナーの鍵（`/triathlon-notes/` の合言葉）ごと替える。
- いま鍵があるもの：`triathlon/dev/` の開発と企画の12ページ（管理者以上）、`play/light/plan/`（オーナーだけ）。遊べる試作（`triathlon/dev/battle.html` など）は公開のまま。SNSの実数（`hiyoko/analysis`）も、本人の答え「そのままにする」（2026-12-29）で公開のまま。
- ほかに `yuyu/admin/`（管理者以上）、`reel/admin/`（REEL の関係者以上）。
- 段階を変える時は、共有フォルダの `levels.json`。`<script src>` で読む部品は暗号化できないので、元のフォルダに入れず公開の場所に置くか、ページの中に書く。
- 役割は `hibiki/worker/people.js` の `ROLE_PROJECTS` にあるプロジェクトだけ。ないサイト（`play`）は、オーナーだけが開ける。

しくみ：`lock.js`（開く）、`build.mjs`（暗号化）、`lock.css`（ログイン前の画面）。

## AIL
```
ail@0.4 doc:lock asof:2026-12-29
claim: 範囲 = 内側の資料だけ; 公開ページは閉じない | src: 本人のカードの答え 2026-12-29 | conf: high
claim: 段階 = member < admin < owner (上は下を含む), 役割はプロジェクトごと | src: 本人 2026-12-29, worker people.js | conf: high
claim: 平文の正本 = /mnt/project-files/locked/ ; repo には暗号文だけ | src: build.mjs | conf: high
```
