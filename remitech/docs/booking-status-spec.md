# 各プロジェクトの予約状況をハブの予約タブに集める案（2026-11-30）

## 現状の調査
- towananika 傘下のリポジトリ（nacha / hibiki / tool / triathlon / towananika.github.io）に、投稿の「予約ボタン」はまだない。
- いま予約状況を持っているのはハブ自身だけ（予約タブ。`book_rows.json` の行 + Worker `/book` の印）。

## 各プロジェクトに置く予約ボタンの出力（案）
ボタンを押したら、次の1件をハブの Worker に送る（またはプロジェクト側の公開 JSON に書く）。

POST https://<hub-worker>/book  （既存の `{ kind, key, value, code }` に合わせる）

```json
{
  "project": "nacha",
  "account": "NACHA",
  "sns": "X",
  "postDate": "2026-12-03",
  "postTime": "09:00",
  "postId": "nacha-2026-12-03-x",
  "state": "booked",
  "bookedAt": "2026-11-30T09:12:00+09:00",
  "url": "https://..."
}
```

- `state` は `booked`（予約済み）/ `posted`（投稿済み）/ `cancelled`
- `postId` は日付+アカウント+SNSで一意。同じ id を送れば上書き（二重にならない）
- 書き込みは既存の編集用パスワード（code）で守る。読み取りは公開しない項目を含めない

## ハブ側
- 予約タブは `book_rows.json` の行（アカウント×SNS×日付）と、Worker から返る予約状況を `postId` / `account+sns+date` で突き合わせて「予約済み」を出す（今の仕組みと同じ）。
- プロジェクト側が送る形が上の JSON なら、ハブの変更は「受け取って印にする」だけで済む。
