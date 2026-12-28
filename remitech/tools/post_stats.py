# -*- coding: utf-8 -*-
"""投稿ごとの反応の記録（X だけ。投稿分析 A 案、2026-12-18 remitech「Aで。」）。

GitHub Actions の remitech-kpi-daily.yml（韓国時間 07:17・19:17）から kpi_daily.py のあとに呼ぶ。
PC もログインも要らない：api.fxtwitter.com の公開の数字（フォロワー数の自動記録と同じところ）。

各アカウントの自分の投稿（返信・リポストをのぞく）ごとに
  表示 v・いいね l・返信 r（自分の返信をのぞく）・リポスト rp・引用 q・保存 b・自分の返信 own
を post_stats.json に入れる。
  now : いま読んだ数（7日くらいまでは毎回更新される）
  h48 : 投稿から48時間を過ぎて最初に読んだ数（X のおすすめは48時間より古い投稿を外すので、比べるときはこれ）。
        最初の回で48時間をとうに過ぎていた投稿は late:true（そのときの数）。
点数や文の特徴は画面（owner/posts/analysis/）で計算する。ここは集めるだけ。

使い方: python3 tools/post_stats.py [--root remitech] [--pages N]
"""
import argparse, datetime, io, json, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KST = datetime.timezone(datetime.timedelta(hours=9))
KEEP_DAYS = 120          # これより古い投稿は捨てる
PAGES = 3                # ふだん読むページ数（1ページ約20件）。初回（記録なし）は FIRST_PAGES
FIRST_PAGES = 10
FRESH_DAYS = 8           # これより古い投稿の now は、読めても更新しない（数がほぼ止まるので）


def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "remitech-kpi/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def fetch_statuses(handle, pages, get=get_json, sleep=time.sleep):
    """自分のタイムライン（新しい順）。fxtwitter はよく 404 を返すので、間をあけて何度か。"""
    got, url = [], "https://api.fxtwitter.com/2/profile/%s/statuses" % handle
    for _ in range(pages):
        d = None
        for _attempt in range(8):
            try:
                d = get(url)
            except Exception:
                d = None
            if d and d.get("code") == 200 and d.get("results"):
                break
            sleep(4)
        if not (d and d.get("code") == 200 and d.get("results")):
            break
        got += d["results"]
        bottom = (d.get("cursor") or {}).get("bottom")
        if not bottom:
            break
        url = "https://api.fxtwitter.com/2/profile/%s/statuses?cursor=%s" % (handle, urllib.parse.quote(bottom))
    return got


def media_of(s):
    m = s.get("media") or {}
    items = m.get("all") or []
    kinds = {}
    for it in items:
        k = it.get("type") or "photo"
        k = "video" if k in ("video", "gif") else "photo"
        kinds[k] = kinds.get(k, 0) + 1
    img = ""
    for it in items:
        img = it.get("thumbnail_url") or (it.get("url") if (it.get("type") or "photo") == "photo" else "") or ""
        if img:
            break
    if img.endswith("?name=orig"):
        img = img[: -len("?name=orig")] + "?name=small"
    return kinds, img


def merge(data, ch, handle, statuses, now_ts):
    """読んだ投稿を data['posts'] に入れる。返す: 入れた・更新した投稿の数"""
    h = handle.lower()
    mine = [s for s in statuses if not s.get("reposted_by")
            and ((s.get("author") or {}).get("screen_name") or "").lower() == h]
    own_replies = {}
    for s in mine:
        rt = s.get("replying_to") or {}
        if rt and (rt.get("screen_name") or "").lower() == h and rt.get("status"):
            own_replies[str(rt["status"])] = own_replies.get(str(rt["status"]), 0) + 1
    posts = data.setdefault("posts", {})
    n = 0
    for s in mine:
        if s.get("replying_to"):
            continue  # 返信（自分のスレッドの続きも）は投稿として数えない
        sid = str(s.get("id") or "")
        ts = s.get("created_timestamp")
        if not sid or not isinstance(ts, (int, float)):
            continue
        age = (now_ts - ts) / 3600.0
        if age > KEEP_DAYS * 24:
            continue
        own = own_replies.get(sid, 0)
        m = {"v": s.get("views") or 0, "l": s.get("likes") or 0,
             "r": max(0, (s.get("replies") or 0) - own), "rp": s.get("reposts") or 0,
             "q": s.get("quotes") or 0, "b": s.get("bookmarks") or 0, "own": own}
        key = "%s:%s" % (ch, sid)
        rec = posts.get(key)
        kinds, img = media_of(s)
        if rec is None:
            rec = posts[key] = {
                "ch": ch, "sns": "X", "id": sid, "url": s.get("url") or "https://x.com/%s/status/%s" % (handle, sid),
                "at": datetime.datetime.fromtimestamp(ts, KST).strftime("%Y-%m-%d %H:%M"),
                "ts": int(ts), "text": s.get("text") or "", "lang": s.get("lang") or "",
                "media": kinds, "img": img,
            }
        elif age > FRESH_DAYS * 24 and "now" in rec:
            if "h48" not in rec:
                rec["h48"] = dict(m, age=round(age), late=True)
            continue
        rec["text"] = s.get("text") or rec.get("text", "")
        rec["media"], rec["img"] = kinds, img or rec.get("img", "")
        rec["now"] = dict(m, age=round(age))
        if age >= 48 and "h48" not in rec:
            rec["h48"] = dict(m, age=round(age))
            if age > 72:
                rec["h48"]["late"] = True
        n += 1
    return n


def prune(data, now_ts):
    posts = data.get("posts", {})
    for k in [k for k, p in posts.items() if now_ts - p.get("ts", 0) > KEEP_DAYS * 86400]:
        del posts[k]


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", type=Path, default=ROOT)
    ap.add_argument("--pages", type=int, default=0)
    args = ap.parse_args(argv)
    chans = json.load(io.open(args.root / "posts.json", encoding="utf-8")).get("channels", [])
    out = args.root / "post_stats.json"
    try:
        data = json.load(io.open(out, encoding="utf-8"))
    except (OSError, ValueError):
        data = {}
    first = not data.get("posts")
    now = time.time()
    ok, failed = [], []
    for c in chans:
        for l in c.get("links", []):
            if l.get("kind") != "X":
                continue
            handle = l.get("handle") or l["url"].rstrip("/").rsplit("/", 1)[-1]
            handle = handle.lstrip("@")
            pages = args.pages or (FIRST_PAGES if first else PAGES)
            try:
                st = fetch_statuses(handle, pages)
            except Exception as e:  # 念のため
                st, err = [], str(e)[:120]
            else:
                err = "読めなかった（fxtwitter が404のまま）"
            if not st:
                failed.append("%s X: %s" % (c["id"], err))
                continue
            n = merge(data, c["id"], handle, st, now)
            ok.append("%s X: %d件" % (c["id"], n))
    prune(data, now)
    data["ran"] = datetime.datetime.now(KST).isoformat(timespec="seconds")
    data["failed"] = failed
    data["note"] = "X の公開の数字（fxtwitter）。h48 = 投稿から48時間すぎの数、now = 最新。r は自分の返信をのぞく。tools/post_stats.py"
    data["posts"] = dict(sorted(data.get("posts", {}).items(), key=lambda kv: (-kv[1].get("ts", 0), kv[0])))
    io.open(out, "w", encoding="utf-8", newline="").write(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    print("投稿ごとの反応（X）: " + " / ".join(ok + ["NG " + f for f in failed]))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
