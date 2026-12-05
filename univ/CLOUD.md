# 言語学習のログインと同期

- ログインは、とわなにかの他のページ（トライアスロン・REEL）と同じ Firebase プロジェクト `triathlon-dcb18` のアカウント（Google・メール）。だれでも登録できる。
- ログインしなくても遊べる。記録はこの端末の localStorage `towana-lang-v1`。
- ログインすると、記録を Firestore の `langProgress/{uid}` にも置く（`{ s: 記録のJSON, at: 時刻 }`）。名前やメールは置かない。
- ログインした時は、この端末の記録とクラウドの記録を合わせる（XP・星・単位・学年は多いほう、復習の状態は新しいほう）。
- 仕組みは `univ/sync.js`。`univ/app.js` の `save()` が `window.langSync.push()` を呼び、3秒まとめて送る。
- 2026-12-05（ひびき「PC で勉強したことがスマホでログインしたら同期されなくなった」）：
  - 合わせる記録に、学科（`lang`）・出願（`apl`）・期末試験（`fin`）・練習テスト・合格した日・完了の記録を足した。まだこの端末にない記録は、クラウドのものを使う（あとで足した記録も抜けない）。
  - 入学している学科は、入学していない端末に移る。どちらも入学していれば、新しく使ったほう（`S.at`＝最後に記録が変わった時。最初に合わせる時は、開いた時の時刻で比べる）。
  - 送る前にいちどクラウドを読んで合わせる（古い端末の記録で上書きしない）。ログインして合わせ終わるまでは送らない。画面を離れる時はすぐ送り、もどった時（15秒より後）は読む。
  - 合わせて記録が変わった時だけ、いまのページを描き直す（課・テストの途中は描き直さない）。

## Firebase で必要な設定（オーナーが1回だけ）

Firebase コンソール → Firestore Database → ルール に、次の `match` を足す（ほかのルールはそのまま）。

```
match /langProgress/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

これがないと、ログインはできても「クラウドに保存できませんでした」と出る（記録は端末には残る）。

## 記録を消す（2026-12-03）

- マイページ →「Your data」→「Delete my record」：この端末の `towana-lang-*` をすべて消し、ログイン中なら `langProgress/{uid}` も消す（`langSync.wipe()`）。
- 「Delete my sign-in account」：`langProgress/{uid}` とログインのアカウント（triathlon/REEL と共通）を消す（`langSync.deleteAccount()`）。
- 上のルールの `write` に削除もふくまれる。規約は `univ/terms/`、`univ/privacy/`（書いたことは実際に守る。データの扱いを変えたら先にここを直す）。

## ログインしないで別の端末へ（2026-12-03 ひびき「Firebase＋引っ越しコード」）

- マイページ →「Your data」→「Save my record」：この端末の `towana-lang-*` を `towana-record-日付.json` に書き出す（AI のキー `hb-gemini-key` は入れない）。サーバーには何も送らない。
- 「Load a record」：そのファイルを読み、2回押して確定すると、この端末の `towana-lang-*` をファイルの中身で置きかえて読み込み直す。置きかえの間は `save()` を止める（`frozen`）。
