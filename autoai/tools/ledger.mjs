// AUTOAI 台帳：1日1行、前の行のハッシュをつないで ledger.json に足す。
// 使い方（autoai/ で）: node tools/ledger.mjs   … 今日の行がもうあれば何もしない。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const here = new URL("..", import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, here), "utf8"));

// ハッシュのもとになる文字列。ledger.html の canon() と同じ形にすること。
export function canon(e) {
  return JSON.stringify({
    n: e.n, date: e.date, usdjpy: e.usdjpy, usdkrw: e.usdkrw,
    prices: e.prices.map((p) => [p[0], p[1], p[2]]), prev: e.prev,
  });
}
const sha = (s) => createHash("sha256").update(s).digest("hex");

const ledgerUrl = new URL("ledger.json", here);
const ledger = existsSync(ledgerUrl) ? read("ledger.json") : {
  about: "AUTOAI の台帳。毎日1行、AI料金と為替を記録し、前の行の hash を prev に入れてつなぐ。hash = sha256(canon(行))。確かめ方は ledger.html。",
  started: null, entries: [],
};
const date = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 日本時間の日付
const last = ledger.entries.at(-1);
if (last && last.date === date) { console.log("今日の行はもうある:", date); process.exit(0); }

const prices = read("prices.json").models.map((m) => [m.id, m.input, m.output]);
const r = read("../tool/rates.json").rates;
const krwPerUsd = r.USD.base / r.USD.unit, krwPerJpy = r.JPY.base / r.JPY.unit;
const e = {
  n: ledger.entries.length + 1, date,
  usdjpy: Math.round((krwPerUsd / krwPerJpy) * 100) / 100,
  usdkrw: Math.round(krwPerUsd * 100) / 100,
  prices, prev: last ? last.hash : "0".repeat(64),
};
e.hash = sha(canon(e));
ledger.started ??= date;
ledger.entries.push(e);
// 1行 = 1日 にして、差分が読みやすいようにする
const body = ledger.entries.map((x) => "  " + JSON.stringify(x)).join(",\n");
writeFileSync(ledgerUrl, `{"about": ${JSON.stringify(ledger.about)},\n "started": ${JSON.stringify(ledger.started)},\n "entries": [\n${body}\n ]}\n`);
console.log("足した:", e.n, date, e.hash.slice(0, 12));
