# Firestoreの始め方

> もとは Claude のアーティファクト（ページ）。2026-10-25 更新。2026-12-11 に MD へ移して保管。

元のページ（見た目そのまま）は [Firestoreの始め方-41ad0a4a.html](Firestoreの始め方-41ad0a4a.html)。

Firestoreの始め方

# Firestore の始め方

「わたしもそうだった」の数を、みんなで見られるようにするための準備です。5分ほどで終わります。お金はかかりません（無料の枠）。

1

[Firebase コンソールの Firestore](https://console.firebase.google.com/project/triathlon-dcb18/firestore) を開きます。サイトにGoogleでログインするときと同じアカウントで入ります。

2

**「データベースの作成」**を押します。

3

場所は **asia-northeast3（ソウル）** を選びます。あとから変えられないので、ここだけ気をつけてください。

4

**「本番環境モードで開始」**を選んで、**「作成」**を押します。

5

上の**「ルール」**のタブを開き、中の文を全部消して、下の文を貼ります。**「公開」**を押します。
ルールをコピー

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 「わたしもそうだった」の数。だれでも読める。1ずつ増やす・減らすだけ書ける。
    match /me/{noteId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['n']) && request.resource.data.n == 1;
      allow update: if request.resource.data.keys().hasOnly(['n'])
        && (request.resource.data.n == resource.data.n + 1 || request.resource.data.n == resource.data.n - 1)
        && request.resource.data.n >= 0;
    }
    // ほかはすべて閉じる（管理者ページは、管理者のメールを決めたときに足す）
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

終わったら、スレッドで「できた」とだけ送ってください。そのあとの作業は、こちらでやります。
