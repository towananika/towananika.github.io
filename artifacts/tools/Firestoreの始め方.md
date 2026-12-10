# Firestoreの始め方

> もとは Claude のアーティファクト（ページ）。2026-10-25 更新。2026-12-11 に MD へ移して保管。

元のページ（見た目そのまま）は [Firestoreの始め方.html](Firestoreの始め方.html)。

Firestoreの始め方

トライアスロン　あなたにお願いする作業　約5分

# Firestoreの始め方

「わたしもそうだった」ボタンの、みんなの数を保存する場所を作ります。無料枠の中で使えます。PCでもスマホでもできます。

1

**Firebaseを開く**

[console.firebase.google.com](https://console.firebase.google.com/project/triathlon-dcb18/firestore) を開きます。Googleログインを入れたときと同じアカウントで入ってください。プロジェクトは triathlon-dcb18 です。

2

**データベースを作る**

左のメニューで 構築 → Firestore Database を開き、データベースを作成 を押します。

3

**場所を選ぶ**

ロケーションは asia-northeast3（ソウル） を選びます。あとから変えられないので、ここだけ気をつけてください。

4

**モードを選ぶ**

本番環境モード を選んで 作成 を押します。1分ほどで終わります。

5

**ルールを貼る**

上のタブで ルール を開きます。中身をすべて消して、下の文を貼り付け、公開 を押します。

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

終わったら、スレッドに「Firestore できた」とだけ送ってください。あとはClaudeとサイト担当が続けます。
