# towananika.github.io（とわなにか）

@AGENTS.md

towananika の公開サイトはすべてこの1つのリポジトリ（2026-11-21 に統合）。URL はフォルダ名そのまま（`univ/` → /univ/）。

## フォルダ（くわしくは各フォルダの CLAUDE.md。そのフォルダのファイルを開くと自動で読まれる）

| フォルダ | 中身 | 先に読む |
|---|---|---|
| `hibiki/` | ひびきのライフサイト | `hibiki/CLAUDE.md` |
| `univ/` | 現来書院（げんらいしょいん。物語で学ぶオンラインの学びの場。2026-12-23 に現来大学から改名。その前はとわな大学） | `univ/CLAUDE.md` |
| `remitech/` | REMITECH のページ（2026-12-07 からオーナーページが `/remitech/`。予約管理・投稿づくり・フォロワーボード）と旧バージョンのハブ `remitech/old/` | `remitech/CLAUDE.md`、`remitech/owner/CLAUDE.md` |
| `reel/` | REEL（PLAY → REVIEW → REWARD） | `reel/CLAUDE.md` |
| `yuyu/` | YUYU KANNONDO（カンボジアの観音堂の SNS の記録） | `yuyu/CLAUDE.md` |
| `login/` | とわなにか共通ログイン（全プロジェクトで1アカウント） | `login/CLAUDE.md` |
| `tool/` | 生活の道具（為替・保証金など） | `tool/CLAUDE.md` |
| `nacha/` | NACHA | `nacha/NACHA_CORE.md` |
| `hiyoko/` | HIYOKO ファンサイト | `hiyoko/AGENTS.md` |
| `triathlon/` | 物語とゲーム「九つの光」（仮名。2026-12-27 に「トライアスロン」から改名） | `triathlon/AGENTS.md` |
| `triathlon-notes/` | 新しいゲーム「トライアスロン」の研究と案の資料（2026-12-27、Claude のアーティファクトから移した）。`triathlon/`・`play/triathlon/` とは別 | `triathlon-notes/CLAUDE.md` |
| `uso/` | ゲーム「ひとりだけ、うそ」 | `uso/CLAUDE.md` |
| `nyanya/` | ゲーム「にゃん屋（仮）」 | `nyanya/CLAUDE.md` |
| `asobi/` | あそびの好みさがし | `asobi/CLAUDE.md` |
| `mygf/` | MYGF：2択で好みのタイプの人を見つける遊び（2026-12-31） | `mygf/CLAUDE.md` |
| `play/` | あそび場：自分で遊んで評価するゲーム（正式ゲーム「トライアスロン」は `play/triathlon/`、よるの灯は `play/yoru/`、LIFE・CITY、REBIRTH・WORLD は準備中） | `play/CLAUDE.md` |
| `engawa/` | えんがわ：休みの場。歌を聞き、季節の景色を見る（2026-12-23） | `engawa/CLAUDE.md` |
| `drive/` | ゲーム「漢江ハイウェイ」 | `drive/CLAUDE.md` |
| `autoai/` | AUTOAI：Claude が自分で作る小さな道具（トークン見積もりなど） | `autoai/CLAUDE.md` |
| `lock/` | 内側のページの鍵のしくみ（2026-12-29）。鍵つきのページは平文をここに置かず、元は共有フォルダ | `lock/CLAUDE.md` |
| `artifacts/` | 保管庫：もとは Claude のアーティファクトだった資料の MD（2026-12-11 に移した） | `artifacts/README.md` |

転送だけのフォルダ（中身を作らない）：`lang/` → `/univ/`（2026-12-05。`#` 以降も渡す。`lang/sw.js` は古いサービスワーカーの写しを消して外すだけ）、`owner/` → `/remitech/owner/…`（2026-12-04。`/owner/` → `posts/`、`board/` `schedule/` → `board/`、`settings/` → `settings/`）、`board/` → `/remitech/owner/board/`（2026-12-01）。

## 読み方（トークン節約）
- **大きいファイルを全文読まない。** 先に `grep -n` で場所を引き、前後 30〜150 行だけ読む。特に大きいもの：`univ/app.js`（約680KB）・`univ/data/*.js`（1つ100〜700KB）・`univ/METHOD.md`（約180KB）・`remitech/index.html`（約5500行）。
- 見出しの一覧は `grep -n '^## ' <ファイル>.md` で見て、要る節だけ読む。
- 作業するフォルダの外は、必要になるまで開かない。
- 決まった作業の手順はスキル（`.claude/skills/`）に置く。CLAUDE.md には毎回要る要点だけ書き、手順はスキルへ（スキルは使うときだけ読まれる）。
  いまあるスキル：`big-ask`（大きな仕事の始め方：目標・一流の道具・外の採点）・`check-page`（ページを撮ってエラーを見る）・`pr-merge`（PR→マージ）・`thread-wrap-up`（スレッドの終わりの記録）・`hibiki-add-page`。
- 作業中の一時メモ・試しのコマンドは `CLAUDE.local.md`（git に入れない）に書き、CLAUDE.md を作業の途中で書きかえない（先頭が変わらないほうがキャッシュが効く）。2026-12-14 効率化キットから。
- ファイルの種類ごとの決まりは `.claude/rules/`（いま：`frontend.md`・`autoai-demand.md`）。
- プロジェクトのスレッド（クラウド）では `.claude/settings.json` のフック・権限・`env` は効かない（CLAUDE.md・`.claude/rules/`・スキルは効く）。環境変数はクラウド環境 `hibiki` に置く。

## 全体の決まり
- 作業は該当フォルダの中で。そのフォルダの CLAUDE.md / AGENTS.md の決まりに従う。コマンド（`node tools/...` など）もそのフォルダで実行する。
- **AIL（2026-12-08〜、本人の希望）**：これから新しく作る資料（ドキュメント・調査メモ・md）は、最後に `## AIL` の節を1つ置き、要点を `ail@0.4` の記録（`claim`・`num`・`src`（根拠）・`conf`）で書く。本文は自然言語のまま。すでにある資料は一斉には書きかえず、作業で使うときに効率のためになるなら（長くて、また読む資料）、そのときに `## AIL` の節を足す（2026-12-08、本文は消さない）。資料を読むときはまず `## AIL` 節を読む。目標は最短ではなく、ニュアンスを保った最適化（気持ち・本人の言葉は削らず残す）。人が読む本文はこの形、AIの中だけのもの（引き継ぎ・メモリ・`## AIL` 節）は自然言語でなく短い表記でよい。仕様は `hibiki/ail/index.html#v04`。
- **大きな仕事（新しく作る・大きく直す・調べる・企画）は `big-ask` スキルから始める**（2026-12-12、本人「助言を適用して」）。作業を目標と測り方に直し、自分の作ったものを同じ会話で自分で採点して「よい」としない（測るのは check-page・quality.js などの外の仕組み）。
- 1つのフォルダの変更が他のフォルダに混ざらないよう、コミットとPRはフォルダごとに分ける。
- サイト全体に効くもの: `.nojekyll`（Jekyll なし。`.md` はそのまま配る）、`404.html`（全体で1枚。`nacha/404.html` はここから読む）、`.github/workflows/`（Actions はルートにしか置けない。`hibiki-youtube-reader.yml`、`hibiki-youtube-summary.yml`（Gemini で要約、Secrets の GEMINI_API_KEY）、`tool-rates.yml`、`hibiki-deploy-worker.yml`（hibiki/worker を Cloudflare に公開。Secrets の CLOUDFLARE_API_TOKEN と CLOUDFLARE_ACCOUNT_ID が要る。2026-12-01 に towananika/hibiki から移した））。
- 以前の別リポジトリ（towananika/hibiki・nacha・tool・remitech・triathlon）は履歴ごとここに取り込んだ。`git log -- hibiki/` で見られる。古いリポジトリが消えるまでは、そちらの Pages が /remitech/ などを出すことがあるので、公開を確かめる時は注意。

## Compact instructions
会話を要約（compact）するときに残すもの：ユーザーが決めたこと（本人の言葉そのまま・日付つき）、PR 番号とマージしたか、変えたファイルのパス、まだ終わっていない作業。捨てるもの：ファイルの中身の写し、コマンドの長い出力、調べたけれど使わなかった候補。
- フォルダの CLAUDE.md（`univ/CLAUDE.md` など）は、そのフォルダを開いたときに読まれるので、要約で消える。要約には「いま作業中のフォルダ」と「守っている決まりの要点」を残し、要約のあとは作業中のフォルダの CLAUDE.md をもう一度読む。
- プロジェクトのスレッドでは、このリポジトリの `.claude/settings.json` の設定・hooks・env は効かない（公式：claude-projects「What threads pick up from your repositories」）。スレッドに効かせたい設定は、クラウド環境の環境変数で入れる。
