// 上のログインの表示と、管理者以上の人にだけ出す下のリンク。
// 中身を見せてよいかは、リンクの先でサーバーが確かめる。
import { role } from '/triathlon-notes/account.js?v=2';
if (await role()) {
  const a = document.createElement('a'); a.href = '/triathlon-notes/'; a.textContent = '開発サイト';
  document.querySelector('footer a').after(a);
}
