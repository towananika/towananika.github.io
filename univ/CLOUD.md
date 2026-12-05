# 言語学習のログインと同期

- ログインは、とわなにかの他のページ（トライアスロン・REEL）と同じ Firebase プロジェクト `triathlon-dcb18` のアカウント（Google・メール）。だれでも登録できる。
- ログインしなくても遊べる。記録はこの端末の localStorage `towana-lang-v1`。
- ログインすると、記録を Firestore の `langProgress/{uid}` にも置く（`{ s: 記録のJSON, at: 時刻 }`）。名前やメールは置かない。
- ログインした時は、この端末の記録とクラウドの記録を合わせる（XP・星・単位・学年は多いほう、復習の状態は新しいほう）。
- 仕組みは `univ/sync.js`。`univ/app.js` の `save()` が `window.langSync.push()` を呼び、3秒まとめて送る。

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
