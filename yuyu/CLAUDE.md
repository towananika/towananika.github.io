# YUYU KANNONDO（/yuyu/）

カンボジアの観音堂 YUYU KANNONDO の SNS（X・Instagram・Facebook）のページ。3段階: とわなにか（/）› YUYU（/yuyu/）› 詳細（/yuyu/about/ など）。

- 言語: 英語が既定（/yuyu/）、クメール語 /yuyu/km/、中国語（簡体字）/yuyu/zh/。日本語 /yuyu/ja/ はオーナーが読むためのもので「3言語」に数えない（2026-11-30 指定。韓国語は不要）。文言は build.py の `T`。クメール語と中国語は Claude の翻訳なので、読める人の確認待ち
- HTML は `tools/build.py` が全部作る。文言や表を直すときは build.py を直して、このフォルダで `python3 tools/build.py`。生成された index.html を手で直さない
- 朝のことばは `words.json`（日付と英文）。月が変わったら、その月に投稿した分を足す
- 12月の投稿予定は月ごとの投稿ドラフト（`게시물_드래프트_YYYY-MM_vX.Y.md`）から写す。翌月分は build.py の `POSTS` を差し替え、ページ名も直す
- 公開サイトなので載せないもの: ログイン情報・担当者名、AI表示を消す手順、他プロジェクト（NACHA など）の話
- 寺の事実（住所・行事の日程）は確認できたものだけ書く。クメール語の表記は現地確認待ち
- 管理ページ `/yuyu/admin/`（管理者＝オーナーだけ）。投稿ドラフトの md はサーバー（hibiki-sync の `/yuyu/doc` `/yuyu/put` `/yuyu/mark`、`hibiki/worker/yuyu.js`）に登録し、リポジトリには置かない。`admin/posts.js` が md の「📋 ○월 게시 목록」を読み出す（テスト: `node --test admin/posts.test.cjs`、実物で試すときは `YUYU_DRAFT=md のパス`）
- 管理は3枚: `/yuyu/admin/`（入口: 投稿管理へのカード、md の登録）と `/yuyu/admin/posts/`（投稿管理: 日付ごとの投稿だけ）と `/yuyu/admin/accounts/`（SNSアカウント: X・Instagram・Facebook・Google マップのリンク、予約画面、プロフィール文、投稿の決まり）。投稿管理には投稿管理の内容だけ置く（2026-11-30 指定）。どちらも `admin/admin.js` で、ページにある要素だけ描く。管理ページの HTML も公開リポジトリに入るので、公開してよいことだけ書く
- 投稿管理の日付ごとの投稿は投稿日のボタンの一覧（月に10本ほどなのでカレンダーにはしない、2026-11-30 指定。X・I・F の丸で予約の状態、オレンジの枠が次にやる日）。日付を押すとその日の作業が下に出る（最初は次にやる日。URL の `#12-4` で日を指せる。前の日・次の日のボタンあり）。中は ①画像（絵の日は md の「○월 스타일화 프롬프트」節から日付で引いたプロンプト。`I-3 ④ 프롬프트 그대로` のような参照もたどる）→ ②X ③Instagram ④Facebook（文のコピー・予約画面を開く・「予約完了」）
- 「予約完了」は X・Instagram・Facebook ごとにサーバーへ残る（key は `2026-12-1:x` の形。年は md の見出しの `YYYY-MM` から）。サーバーに /yuyu/ が無い・つながらないときは「この端末だけ」で動き、md と予約完了はそのブラウザの localStorage（`yuyu-admin-md` `yuyu-admin-marks`）に残る
- ヘッダー右は HIYOKO と同じ形のつまみ: 言語（地球のアイコン、選んだ言語は localStorage `yuyu-lang` に覚え、英語のページに来たらそちらへ）と、とわなにかの統合ログイン（`/triathlon/login/auth.js`）。どちらも `account.js`。ヘッダーに「とわなにか」は出さない（2026-11-30 指定）。ログイン中は「管理ページ」が出るが、見られるかどうかはサーバーが決める
