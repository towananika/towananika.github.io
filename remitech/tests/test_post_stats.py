import unittest
from tools.post_stats import merge, prune, media_of, fetch_statuses

H = 3600
NOW = 1_800_000_000


def st(i, age_h, **kw):
    s = {"id": str(i), "url": "https://x.com/acct_a/status/%d" % i, "text": "post %d" % i,
         "author": {"screen_name": "Acct_A"}, "created_timestamp": NOW - age_h * H,
         "views": 100, "likes": 4, "replies": 3, "reposts": 1, "quotes": 0, "bookmarks": 2,
         "replying_to": None, "media": {}}
    s.update(kw)
    return s


class PostStatsTest(unittest.TestCase):
    def test_own_replies_are_removed_and_replies_skipped(self):
        data = {}
        sts = [st(1, 10), st(2, 9, replying_to={"screen_name": "acct_a", "status": "1"}, replies=0),
               st(3, 9, replying_to={"screen_name": "someone", "status": "99"}),
               st(4, 5, reposted_by={"screen_name": "acct_a"}, author={"screen_name": "other"})]
        n = merge(data, "p", "acct_a", sts, NOW)
        self.assertEqual(n, 1)
        rec = data["posts"]["p:1"]
        self.assertEqual(rec["now"]["r"], 2)      # 3件のうち1件は自分の返信
        self.assertEqual(rec["now"]["own"], 1)
        self.assertNotIn("h48", rec)              # まだ48時間前

    def test_h48_is_frozen_once(self):
        data = {}
        merge(data, "p", "acct_a", [st(1, 50, likes=5)], NOW)
        self.assertEqual(data["posts"]["p:1"]["h48"]["l"], 5)
        self.assertNotIn("late", data["posts"]["p:1"]["h48"])
        merge(data, "p", "acct_a", [st(1, 62, likes=9)], NOW)
        self.assertEqual(data["posts"]["p:1"]["h48"]["l"], 5)   # 48時間の数はそのまま
        self.assertEqual(data["posts"]["p:1"]["now"]["l"], 9)

    def test_first_seen_old_post_is_late(self):
        data = {}
        merge(data, "p", "acct_a", [st(1, 24 * 20)], NOW)
        self.assertTrue(data["posts"]["p:1"]["h48"]["late"])
        prune(data, NOW + 200 * 86400)
        self.assertEqual(data["posts"], {})

    def test_media(self):
        kinds, img = media_of({"media": {"all": [
            {"type": "video", "thumbnail_url": "https://pbs.twimg.com/t.jpg"},
            {"type": "photo", "url": "https://pbs.twimg.com/media/a.jpg?name=orig"}]}})
        self.assertEqual(kinds, {"video": 1, "photo": 1})
        self.assertEqual(img, "https://pbs.twimg.com/t.jpg")
        self.assertEqual(media_of({"media": {"all": [{"type": "photo", "url": "https://pbs.twimg.com/media/a.jpg?name=orig"}]}})[1],
                         "https://pbs.twimg.com/media/a.jpg?name=small")

    def test_fetch_retries_404_then_pages(self):
        calls = []
        replies = [{"code": 404}, {"code": 200, "results": [st(1, 1)], "cursor": {"bottom": "c1"}},
                   {"code": 200, "results": [st(2, 2)], "cursor": {"bottom": None}}]
        def get(url):
            calls.append(url)
            return replies[len(calls) - 1]
        got = fetch_statuses("acct_a", 3, get=get, sleep=lambda s: None)
        self.assertEqual([s["id"] for s in got], ["1", "2"])
        self.assertIn("cursor=c1", calls[-1])


if __name__ == "__main__":
    unittest.main()
