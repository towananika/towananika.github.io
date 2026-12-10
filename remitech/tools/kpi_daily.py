# -*- coding: utf-8 -*-
"""フォロワー数の毎日の自動記録（GitHub Actions の remitech-kpi-daily.yml から呼ぶ。2026-12-10〜）。

PC がついていなくても、クラウドで毎日 X・YouTube・TikTok の数を取って kpi.json に足す。
  X       : api.fxtwitter.com（だめなら api.vxtwitter.com）。ログイン不要。following も取る
  YouTube : 公開ページ（urllib、kpi_fetch.youtube）
  TikTok  : ヘッドレスブラウザ（playwright、kpi_fetch.tiktok_followers）
  Instagram・Facebook はログインが要るので、ここでは取らない（毎日の Chrome 作業のついでに手で記録）。
  KPI（2026-12-10〜）：X は最近の投稿から views7・eng7・posts7（この7日の表示・反応・返信をのぞく投稿数）、
  YouTube は views（チャンネルの総再生）、TikTok は hearts（もらったいいねの累計）・videos。累計の7日の差はページで出す。

日付は韓国時間の今日。同じ日・同じアカウントの auto 行は上書き、manual 行は残す。
前回の半分以下・3倍超は書かずに知らせる（kpi_fetch.try_write と同じ決まり）。
結果は kpi.json の "daily" に残す（ran・ok・failed）。push はワークフローがする。

使い方: python3 tools/kpi_daily.py [--root remitech] [--only X,YT,TT]
       python3 tools/kpi_daily.py --manual "hiyoko:IG=3150, hiyoko:FB=49"   ← IG・FB を手で記録（取得はしない）
       "hiyoko:IG.posts=488" で IG の投稿数（プロフィールの「投稿N件」）も同じ行に入れられる
  --manual はワークフローの手動実行の入力 manual からも渡せる（Chrome 作業のついでに読んだ数を1回の呼び出しで記録する用）。
  日付を変えるときは "2026-12-09 hiyoko:IG=3140" のように先頭に日付。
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


def x_week(handle):
    """この7日の (views7, eng7, posts7)。自分の投稿と自分への返信（スレッド）を数え、posts7 は返信をのぞく。取れなければ None。"""
    h = handle.lstrip("@")
    now = time.time()
    got = []
    url = "https://api.fxtwitter.com/2/profile/%s/statuses" % h
    for page in range(3):
        d = None
        for attempt in range(8):  # fxtwitter はよく 404 を返すので、間をあけて何度か
            try:
                d = get_json(url)
            except Exception:
                d = None
            if d and d.get("code") == 200 and d.get("results"):
                break
            time.sleep(4)
        if not (d and d.get("code") == 200 and d.get("results")):
            break
        got += d["results"]
        bottom = (d.get("cursor") or {}).get("bottom")
        oldest = min(s.get("created_timestamp", now) for s in d["results"])
        if now - oldest > 7 * 86400 or not bottom:
            break
        url = "https://api.fxtwitter.com/2/profile/%s/statuses?cursor=%s" % (h, urllib.request.quote(bottom))
    if not got:
        return None
    seen, week = set(), []
    for s in got:
        if s.get("id") in seen or s.get("reposted_by") or (s.get("author") or {}).get("screen_name", "").lower() != h.lower():
            continue
        seen.add(s.get("id"))
        if now - s.get("created_timestamp", 0) < 7 * 86400:
            week.append(s)
    views = sum(s.get("views") or 0 for s in week)
    eng = sum((s.get("likes") or 0) + (s.get("reposts") or 0) + (s.get("replies") or 0) + (s.get("quotes") or 0) for s in week)
    posts = sum(1 for s in week if not s.get("replying_to"))
    return views, eng, posts


def yt_views(url):
    import re
    req = urllib.request.Request(url.rstrip("/") + "/about", headers={"User-Agent": kpi_fetch.UA, "Accept-Language": "en-US,en;q=0.9"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    m = re.search(r'"viewCountText":"([\d,]+) views"', html)
    return int(m.group(1).replace(",", "")) if m else None


def tiktok_stats(page, url):
    """(followers, hearts, videos)。ページの公開データ（__UNIVERSAL_DATA_FOR_REHYDRATION__）から。なければ画面の文字。"""
    page.goto(url, wait_until="domcontentloaded", timeout=30000)
    page.wait_for_timeout(5000)
    try:
        raw = page.eval_on_selector("#__UNIVERSAL_DATA_FOR_REHYDRATION__", "e => e.textContent")
        st = json.loads(raw)["__DEFAULT_SCOPE__"]["webapp.user-detail"]["userInfo"]["stats"]
        if isinstance(st.get("followerCount"), int):
            return st["followerCount"], st.get("heartCount"), st.get("videoCount")
    except Exception:
        pass
    v = kpi_fetch.num_from_text(page.inner_text("body"))
    if v is None:
        raise ValueError("フォロワー数が見つからない")
    return v, None, None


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


PF = {"X": "X", "IG": "IG", "FB": "FB", "TT": "TT", "YT": "YT", "INSTAGRAM": "IG", "FACEBOOK": "FB", "TIKTOK": "TT", "YOUTUBE": "YT"}


def manual(root, text):
    """手で読んだ数を source: manual で記録。書式 "[YYYY-MM-DD] ch:PF=数, ch:PF=数"。"""
    import re
    now = datetime.datetime.now(KST)
    m = re.match(r"\s*(\d{4}-\d{2}-\d{2})\s+(.*)", text, re.S)
    date, body = (m.group(1), m.group(2)) if m else (now.date().isoformat(), text)
    datetime.date.fromisoformat(date)
    if date > now.date().isoformat():
        print("未来の日付は記録しない: " + date)
        return 1
    posts = json.load(io.open(root / "posts.json", encoding="utf-8"))
    chans = {c["id"] for c in posts.get("channels", [])}
    kpi_path = root / "kpi.json"
    kpi = json.load(io.open(kpi_path, encoding="utf-8"))
    rows = kpi.setdefault("rows", [])
    ok, bad = [], []
    for part in re.split(r"[、\n]+|,\s*(?=[a-z])", body):
        part = part.strip()
        if not part:
            continue
        mm = re.fullmatch(r"([a-z0-9_-]+)\s*:\s*([A-Za-z]+)(?:\.(posts))?\s*=\s*([\d,]+)", part)
        pf = PF.get(mm.group(2).upper()) if mm else None
        if not mm or mm.group(1) not in chans or not pf:
            bad.append(part)
            continue
        v = int(mm.group(4).replace(",", ""))
        same = [r for r in rows if r["date"] == date and r["channel"] == mm.group(1) and r["platform"] == pf]
        if mm.group(3):  # ch:IG.posts=488 → 同じ日の行に投稿数だけ足す（行がなければ作らない）
            if not same:
                bad.append(part + "（先にフォロワー数を）")
                continue
            same[-1][mm.group(3)] = v
            ok.append("%s %s %s=%s" % (mm.group(1), pf, mm.group(3), v))
            continue
        keep = {k: x for r in same for k, x in r.items() if k == "posts"}
        rows[:] = [r for r in rows if r not in same]
        rows.append(dict({"date": date, "channel": mm.group(1), "platform": pf, "followers": v}, **keep, source="manual"))
        ok.append("%s %s %s" % (mm.group(1), pf, v))
    print("[%s] 手で記録: %s" % (date, "、".join(ok) or "なし"))
    if bad:
        print("::warning::読めなかった: " + " / ".join(bad))
    if not ok:
        return 1
    rows.sort(key=lambda r: (r["date"], r["channel"], r["platform"]))
    kpi["updated"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    io.open(kpi_path, "w", encoding="utf-8", newline="").write(json.dumps(kpi, ensure_ascii=False, indent=2) + "\n")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", type=Path, default=ROOT)
    ap.add_argument("--only", default="X,YT,TT")
    ap.add_argument("--manual", default="")
    args = ap.parse_args(argv)
    if args.manual.strip():
        return manual(args.root, args.manual)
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
                handle = l.get("handle") or l["url"].rstrip("/").rsplit("/", 1)[-1]
                f, g = x_counts(handle)
                extra = {"following": g}
                wk = x_week(handle)
                if wk:
                    extra.update(views7=wk[0], eng7=wk[1], posts7=wk[2])
                else:
                    failed.append("%s: この7日の投稿の数が取れなかった（フォロワーは記録）" % label)
                write(rows, today, ch, "X", f, extra, ok, failed, label)
            elif l.get("kind") == "YouTube" and "YT" in only:
                subs, vids = kpi_fetch.youtube(l["url"])
                try:
                    views = yt_views(l["url"])
                except Exception:
                    views = None
                write(rows, today, ch, "YT", subs, {"videos": vids, "views": views}, ok, failed, label)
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
                    v, err, more = None, None, (None, None)
                    for _ in range(2):  # 「Please wait...」の壁で空振りすることがあるので1回だけやり直す
                        try:
                            v, *more = tiktok_stats(page, l["url"])
                            break
                        except Exception as e:
                            err = e
                            page.wait_for_timeout(3000)
                    if v is None:
                        failed.append("%s: 取れなかった（%s）" % (label, str(err)[:160]))
                    else:
                        write(rows, today, ch, "TT", v, {"hearts": more[0], "videos": more[1]}, ok, failed, label)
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
