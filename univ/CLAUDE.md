# とわな大学（/univ/）作業メモ

とわな大学（日本語名、2026-12-06。英語は Towana University（2026-12-06 に Academy から変更））。物語で学ぶオンラインの大学：英語学科・教養学科・心理・哲学・AI・韓国学・日本学・中国語圏の学科。2026-12-05 に /lang/ から移した（`/lang/` は転送だけ）。

## どこに何があるか
- 大学のサイト：トップ `/univ/` と `about/` 大学案内・`academics/` 学部と学科・`admissions/` 入学・`students/` 在学生の方へ（2026-12-06 に `life/` 学生生活から改名、`life/` は転送。5つのまとめ＋その下の項目は `students/<まとめ>/<項目>/`）・`news/` お知らせ。中身は `app.js` の `uniSite`、お知らせは `NEWS`。
- 科目は `data/`（英語は `en.js`、教養は `la.js` と `c-<科目>.js`、学科は `depts.js`）。
- 記録はブラウザの localStorage `towana-lang-v1`（キーの名前は移す前のまま）。ログインした人だけ Firestore `langProgress/{uid}` に写す（`CLOUD.md`）。
- サービスワーカーの写しは `towana-univ-vNN`。
- 決まりと経緯は `METHOD.md`、科目のテーマは `THEMES.md`。

## 決まり
- **科目の内容を変えるのは月の区切りだけ。変えた科目に `sj.ed='YYYY-MM'`**（誤字・バグはいつでも直してよく、版は変えない）。

## 読み方（トークン節約。ここのファイルはとても大きい）
- `app.js`（約680KB）・`ui.js`（約110KB）・`data/*.js`（1つ100〜700KB）・`METHOD.md`（約180KB、780行）は**全文読まない**。
- `METHOD.md` は、まず `grep -n '^## ' METHOD.md` で見出しを見て、要る節だけ読む（節は日付つき。新しい決まりほど下）。
- コードは `grep -n 'function 名前\|名前 *=' app.js` で行を引き、前後だけ読む。科目は `grep -n "id:'HUM 100'" data/*.js` のように科目番号で引く。
- METHOD.md に足すときは、末尾に `## 題（日付 ひびき「本人の言葉」）` の節を1つ足す（既存の節を書き換えない）。
