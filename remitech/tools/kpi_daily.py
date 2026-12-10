# -*- coding: utf-8 -*-
"""フォロワー数の毎日の自動記録（GitHub Actions の remitech-kpi-daily.yml から呼ぶ。2026-12-10〜）。

PC がついていなくても、クラウドで毎日 X・YouTube・TikTok の数を取って kpi.json に足す。
  X       : api.fxtwitter.com（だめなら api.vxtwitter.com）。ログイン不要。following も取る
  YouTube : 公開ページ（urllib、kpi_fetch.youtube）
  TikTok  : ヘッドレスブラウザ（playwright、kpi_fetch.tiktok_followers）
  Instagram・Facebook はログインが要るので、ここでは取らない（毎日の Chrome 作業のついでに手で記録）。

日付は韓国時間の今日。同じ日・同じアカウントの auto 行は上書き、manual 行は残す。
前回の半分以下・3倍超は書かずに知らせる（kpi_fetch.try_write と同じ決まり）。
結果は kpi.json の "daily" に残す（ran・ok・failed）。push はワークフローがする。

使い方: python3 tools/kpi_daily.py [--root remitech] [--only X,YT,TT]
"""
import argparse, io, json, sys, time, datetime, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kpi_fetch  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
KST = datetime.timezone(datetime.timedelta(hours=9))


def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "remitech-kpi/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def x_counts(handle):
    """(followers, following)。fxtwitter はたまに 404 を返すので、大小文字・vxtwitter・再試行で埋める。"""
    h = handle.lstrip("@")
    errors = []
    for attempt in range(3):
        for url in ("https://api.fxtwitter.com/" + h, "https://api.fxtwitter.com/" + h.lower(),
                    "https://api.vxtwitter.com/" + h):
            try:
                d = get_json(url)
            except Exception as e:  # 404 も HTTPError で来る
                errors.append("%s %s" % (url.split("/")[2], e))
                continue
            u = d.get("user") if isinstance(d.get("user"), dict) else d
            f = u.get("followers", u.get("followers_count"))
            g = u.get("following", u.get("following_count"))
            if isinstance(f, int):
                return f, (g if isinstance(g, int) else None)
            errors.append("%s %s" % (url.split("/")[2], str(d)[:80]))
        time.sleep(5 * (attempt + 1))
    raise ValueError("; ".join(errors[-3:]))


def write(rows, today, ch, platform, value, extra, ok, failed, label):
    same = [r for r in rows if r["date"] == today and r["channel"] == ch and r["platform"] == platform]
    if any(r.get("source") == "manual" for r in same):
        ok.append("%s: 手で入れた今日の数があるので残した" % label)
        return
    prev = [r for r in rows if r["channel"] == ch and r["platform"] == platform and r["date"] < today]
    prev = max(prev, key=lambda r: r["date"]) if prev else None
    if prev and prev.get("followers") and (value < prev["followers"] * 0.5 or value > prev["followers"] * 3 + 10):
        failed.append("%s: 前回 %s → 今回 %s。差が大きすぎるので書かなかった" % (label, prev["followers"], value))
        return
    rows[:] = [r for r in rows if r not in same]
    row = {"date": today, "channel": ch, "platform": platform, "followers": value}
    row.update({k: v for k, v in extra.items() if v is not None})
    row["source"] = "auto"
    rows.append(row)
    ok.append("%s: %s%s" % (label, value, "" if not prev else " (%+d)" % (value - prev["followers"])))


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", type=Path, default=ROOT)
    ap.add_argument("--only", default="X,YT,TT")
    args = ap.parse_args(argv)
    only = set(args.only.split(","))
    now = datetime.datetime.now(KST)
    today = now.date().isoformat()
    posts = json.load(io.open(args.root / "posts.json", encoding="utf-8"))
    kpi_path = args.root / "kpi.json"
    kpi = json.load(io.open(kpi_path, encoding="utf-8"))
    rows = kpi.setdefault("rows", [])
    ok, failed = [], []
    links = [(ch["id"], l) for ch in posts.get("channels", []) for l in ch.get("links", [])]

    for ch, l in links:
        label = "%s %s" % (ch, l.get("kind"))
        try:
            if l.get("kind") == "X" and "X" in only:
                f, g = x_counts(l.get("handle") or l["url"].rstrip("/").rsplit("/", 1)[-1])
                write(rows, today, ch, "X", f, {"following": g}, ok, failed, label)
            elif l.get("kind") == "YouTube" and "YT" in only:
                subs, vids = kpi_fetch.youtube(l["url"])
                write(rows, today, ch, "YT", subs, {"videos": vids}, ok, failed, label)
        except Exception as e:
            failed.append("%s: 取れなかった（%s）" % (label, str(e)[:160]))

    tt = [(ch, l) for ch, l in links if l.get("kind") == "TikTok"] if "TT" in only else []
    if tt:
        if kpi_fetch.sync_playwright is None:
            failed.append("TikTok: playwright が入っていない")
        else:
            with kpi_fetch.sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                ctx = browser.new_context(user_agent=kpi_fetch.UA, locale="en-US",
                                          viewport={"width": 1280, "height": 900})
                page = ctx.new_page()
                for ch, l in tt:
                    label = "%s TikTok" % ch
                    v, err = None, None
                    for _ in range(2):  # 「Please wait...」の壁で空振りすることがあるので1回だけやり直す
                        try:
                            v = kpi_fetch.tiktok_followers(page, l["url"])
                            break
                        except Exception as e:
                            err = e
                            page.wait_for_timeout(3000)
                    if v is None:
                        failed.append("%s: 取れなかった（%s）" % (label, str(err)[:160]))
                    else:
                        write(rows, today, ch, "TT", v, {}, ok, failed, label)
                browser.close()

    print("[%s KST] フォロワー数の自動記録" % now.strftime("%Y-%m-%d %H:%M"))
    print("\n".join(["OK  " + s for s in ok] + ["NG  " + s for s in failed]))
    kpi["daily"] = {"ran": now.isoformat(timespec="seconds"), "ok": len(ok), "failed": failed}
    if any(s for s in ok if "残した" not in s):
        rows.sort(key=lambda r: (r["date"], r["channel"], r["platform"]))
        kpi["updated"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    io.open(kpi_path, "w", encoding="utf-8", newline="").write(json.dumps(kpi, ensure_ascii=False, indent=2) + "\n")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
