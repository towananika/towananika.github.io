# 言語学習のログインと同期

- ログインは、とわなにかの他のページ（トライアスロン・REEL）と同じ Firebase プロジェクト `triathlon-dcb18` のアカウント（Google・メール）。だれでも登録できる。
- ログインしなくても遊べる。記録はこの端末の localStorage `towana-lang-v1`。
- ログインすると、記録を Firestore の `langProgress/{uid}` にも置く（`{ s: 記録のJSON, at: 時刻 }`）。名前やメールは置かない。
- ログインした時は、この端末の記録とクラウドの記録を合わせる（XP・星・単位・学年は多いほう、復習の状態は新しいほう）。
- 仕組みは `lang/sync.js`。`lang/app.js` の `save()` が `window.langSync.push()` を呼び、3秒まとめて送る。

## Firebase で必要な設定（オーナーが1回だけ）

Firebase コンソール → Firestore Database → ルール に、次の `match` を足す（ほかのルールはそのまま）。

```
match /langProgress/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

これがないと、ログインはできても「クラウドに保存できませんでした」と出る（記録は端末には残る）。
