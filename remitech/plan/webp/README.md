# webp（画像を画素そのままで軽くする道具）
- `webp_enc_simd.js`・`webp_enc_simd.wasm`：[@jsquash/webp](https://github.com/jamsinclair/jSquash) 1.5.0（Apache-2.0、元は Google の Squoosh と libwebp）の写し。変えていない。
- `pack-worker.js`：投稿管理で使う裏方。`pack`＝PNG → 画素が同じ WebP（開き直して1つずつ比べ、違えば使わない）、`png`＝WebP → PNG。
- canvas は使わない。Brave などは追跡よけのため canvas の読み取りを少し変え、画素が 1 ずつずれる（2026-12-29 に本人のブラウザで確認。1枚で約700画素）。
