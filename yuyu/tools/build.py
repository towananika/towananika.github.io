"""yuyu/ の HTML を作る。文言を直すときはここを直して `python3 tools/build.py` を yuyu/ で実行する。"""
import json, html, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&family=Zen+Old+Mincho&family=Noto+Serif+Khmer&display=swap">')
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%233f6e6a'/%3E"
        "%3Ctext x='32' y='44' font-size='34' text-anchor='middle' fill='white' font-family='serif'%3E%E8%A6%B3%3C/text%3E%3C/svg%3E")
NAME_KM = "ព្រះវិហាគង់ស៊ីអ៊ឺម យួយួកាន់ណុង"

DETAILS = [
  ("about", "寺について", "3つの名前、紹介文、観音さま"),
  ("accounts", "SNSアカウント", "X・Instagram・Facebook とプロフィール"),
  ("calendar", "祭日と節気", "2026年に投稿した・投稿する祭日"),
  ("posts", "12月の投稿予定", "火・金の朝9時。日ごとの文案"),
  ("words", "朝のことば", "8月から毎朝Xに載せた短いことば"),
]

def page(path, title, desc, body, crumb=None, extra=""):
    up = "../" * (path.count("/") + 1) if path else ""
    crumbs = '<a href="/">とわなにか</a><span class="sep">›</span>'
    if crumb:
        crumbs += f'<a href="{up}">YUYU</a><span class="sep">›</span><span class="here">{crumb}</span>'
    else:
        crumbs += '<span class="here">YUYU</span>'
    doc = f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="{html.escape(desc)}">
{'<meta name="robots" content="noindex">' if extra else ''}
<meta name="theme-color" content="#eef1ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111a1b" media="(prefers-color-scheme: dark)">
<link rel="icon" href="{ICON}">
<title>{html.escape(title)}</title>
{FONTS}
<link rel="stylesheet" href="{up}style.css">
</head>
<body>
<header><nav aria-label="現在地">{crumbs}</nav></header>
<main>
{body}
</main>
<footer><span>YUYU KANNONDO · 游遊觀音堂</span><span>#yuyukannondo</span></footer>
{extra}</body>
</html>
"""
    out = ROOT / path / "index.html" if path else ROOT / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")

def head(title, lead):
    return f'<span class="label">YUYU KANNONDO</span>\n<h1>{title}</h1>\n<p class="lead">{lead}</p>'

def back():
    return '<p style="margin-top:40px"><a href="../">← YUYU にもどる</a></p>'

# ---------- /yuyu/ ----------
LOTUS = """<svg class="lotus" viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M32 4c6 7 7 18 0 30-7-12-6-23 0-30Z"/><path d="M32 34c-4-9-11-15-20-17 1 10 9 17 20 17Z"/><path d="M32 34c4-9 11-15 20-17-1 10-9 17-20 17Z"/><path d="M32 34C25 30 14 29 4 32c8 5 19 6 28 2Z"/><path d="M32 34c7-4 18-5 28-2-8 5-19 6-28 2Z"/><path d="M14 40h36"/></svg>"""
cards = "\n".join(f'<li><a href="{s}/"><b>{t}</b><span>{d}</span></a></li>' for s, t, d in DETAILS)
page("", "YUYU KANNONDO", "カンボジアの観音堂 YUYU KANNONDO（游遊觀音堂）のページ。SNSアカウント、祭日、投稿予定、朝のことば。", f"""
<section class="hero">
  <div class="pond" aria-hidden="true"><span></span><span></span><span></span></div>
  {LOTUS}
  <h1>YUYU KANNONDO</h1>
  <div class="names"><span class="han" lang="zh-Hant">游遊觀音堂</span><span class="km" lang="km">{NAME_KM}</span></div>
  <p class="lead">カンボジアの観音堂。寺の暮らし、境内、季節のうつろいを、X・Instagram・Facebook に毎週記録している。</p>
</section>
<ul class="details" aria-label="詳細ページ">
{cards}
</ul>
<p class="note" style="margin-top:28px">投稿は毎週火曜と金曜の朝9時（日本・韓国時間）。カンボジアでは朝7時。 <a href="admin/">管理</a></p>
""")

# ---------- about ----------
page("about", "寺について · YUYU KANNONDO", "YUYU KANNONDO の名前と紹介文。", head("寺について", "観音さま（慈悲の菩薩）をまつる、カンボジアの寺。") + f"""
<h2>3つの名前</h2>
<dl class="facts">
  <div><dt>英語</dt><dd class="en">YUYU KANNONDO</dd></div>
  <div><dt>漢字</dt><dd class="han" lang="zh-Hant" style="font-size:20px">游遊觀音堂</dd></div>
  <div><dt>クメール語</dt><dd class="km" lang="km">{NAME_KM}</dd></div>
</dl>
<p class="note">3つの名前をそろえて出すのは固定投稿とプロフィールだけ。ふだんの投稿は英語のみ。クメール語の表記は、現地での確認待ち。</p>

<h2>紹介文</h2>
<blockquote lang="en">YUYU KANNONDO is a temple devoted to Kannon, the bodhisattva of compassion. We welcome anyone who wishes to visit and pray.</blockquote>

<h2>アカウントの方針</h2>
<ul>
  <li>朝、寺から届く短い記録。英語で書き、最後はかならず <span class="en">May your day be a peaceful one.</span> と <b>#yuyukannondo</b> の2行。</li>
  <li>寺の事実は写真に見えることだけ書く。現地で確かめていない行事や日程は書かない。</li>
  <li>AIで絵にした画像には <span class="en">Rendered from our own photograph.</span> を添える。</li>
</ul>

<h2>まだ決まっていないこと</h2>
<ul>
  <li>寺の住所（決まれば Facebook の地図と、このページに入れる）</li>
  <li>クメール語の名前と祭日名の表記の確認</li>
</ul>
""" + back(), crumb="寺について")

# ---------- accounts ----------
page("accounts", "SNSアカウント · YUYU KANNONDO", "YUYU KANNONDO の X・Instagram・Facebook。", head("SNSアカウント", "3つのチャンネルに、同じ日・同じ時刻に投稿する。") + """
<div class="table-wrap"><table>
<thead><tr><th>チャンネル</th><th>アカウント</th><th>表示名</th><th>状態</th></tr></thead>
<tbody>
<tr><td>X</td><td><a href="https://x.com/yuyukannondo" target="_blank" rel="noopener">@yuyukannondo</a></td><td>YUYU KANNONDO</td><td><span class="pill ok">確認済み</span></td></tr>
<tr><td>Instagram</td><td><a href="https://www.instagram.com/yuyu_kannondo/" target="_blank" rel="noopener">@yuyu_kannondo</a></td><td>YU YU KANNONDO</td><td><span class="pill wait">表示名とBioが企画と違う</span></td></tr>
<tr><td>Facebook</td><td>ページ名 Yuyu Kannondo</td><td>Yuyu Kannondo</td><td><span class="pill wait">URL未確認</span></td></tr>
</tbody>
</table></div>
<p class="note">Instagram は今、表示名「YU YU KANNONDO」、Bio「Spiritual spot in Cambodia」と地図のリンクになっている。企画上のプロフィールは下のとおり。</p>

<h2>X</h2>
<blockquote lang="en">Official account of YUYU KANNONDO, a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. #yuyukannondo</blockquote>

<h2>Instagram</h2>
<p class="note">名前欄: YUYU KANNONDO | Kannon Temple Cambodia · カテゴリ: 宗教団体 · リンク: なし</p>
<blockquote lang="en">Official account of YUYU KANNONDO
A Kannon temple in Cambodia
Quiet records of temple life — rituals, the grounds, the seasons
#yuyukannondo</blockquote>

<h2>Facebook</h2>
<p class="note">ページ名: Yuyu Kannondo（すべて大文字は使えない） · カテゴリ: Buddhist Temple · メッセージボタン: なし · 住所: 未登録</p>
<blockquote lang="en">Official account of YUYU KANNONDO (游遊觀音堂 · ព្រះវិហាគង់ស៊ីអ៊ឺម យួយួកាន់ណុង), a Kannon temple in Cambodia. Quiet records of temple life — rituals, the grounds, and the passing seasons. Visitors are always welcome. #yuyukannondo</blockquote>
""" + back(), crumb="SNSアカウント")

# ---------- calendar ----------
CAL = [
  ("7/29（水）", "Asalha Puja", "អាសាឡ្ហបូជា", "仏陀の最初の説法を記念する満月の日", "投稿済み"),
  ("7/30（木）", "Chol Vossa", "ចូលព្រះវស្សា", "雨安居（3か月の修行期間）のはじまり", "投稿済み"),
  ("9/27（日）", "Kan Ben", "កាន់បិណ្ឌ", "プチュムバンまで15日間つづく先祖への供養", "投稿済み"),
  ("10/10（土）", "Pchum Ben", "ភ្ជុំបិណ្ឌ", "カンボジア最大級の祭日。先祖をしのぶ", "投稿済み"),
  ("10/26（月）", "Chenh Vossa", "ចេញព្រះវស្សា", "雨安居の終わり。雨季も終わりに向かう", "投稿済み"),
  ("11/23（月）", "Bon Om Touk", "បុណ្យអុំទូក", "水祭り（国の祝日）", "投稿済み"),
  ("12/22（火）", "Winter solstice", "", "冬至。一年でいちばん昼が短い日", "予定"),
  ("12/31（木）", "Looking back on 2026", "", "一年をふりかえる（写真4枚）", "予定"),
]
rows = "\n".join(
  f'<tr><td class="date">{d}</td><td><span class="en">{n}</span>' + (f' <span class="km" lang="km">{k}</span>' if k else "") +
  f'</td><td>{x}</td><td><span class="pill {"ok" if s=="投稿済み" else "wait"}">{s}</span></td></tr>' for d, n, k, x, s in CAL)
page("calendar", "祭日と節気 · YUYU KANNONDO", "YUYU KANNONDO が投稿する祭日と節気（2026年）。", head("祭日と節気", "カンボジアの祭日・仏教の祭日・節気は、かならず投稿する。2026年の分。") + f"""
<div class="table-wrap"><table>
<thead><tr><th>日付</th><th>名前</th><th>内容</th><th>状態</th></tr></thead>
<tbody>
{rows}
</tbody>
</table></div>
<p class="note">クメール語の表記は現地で確認待ち。カティナ（Kathina）は寺の日程がわかったときだけ投稿する。2027年はクメール正月（4月中旬）とヴィサック・ボチア（5月ごろ）を加える。</p>
""" + back(), crumb="祭日と節気")

# ---------- posts ----------
POSTS = [
  ("12/1（火）", "写真", "池と建物", "December begins.\nThere is no need to hurry the year to its end.", "The pond beside the temple buildings."),
  ("12/4（金）", "絵", "白い花（ガッシュ）", "Small things done with care are never small.", "White flowers among the rocks, in gouache. Rendered from our own photograph."),
  ("12/8（火）", "写真", "庭", "Some of the best work is done where no one is watching.", "Garden beds around the temple buildings."),
  ("12/11（金）", "絵", "蓮池（青花）", "Blue and white, water and sky.\nSimple colors can hold a great calm.", "The lotus pond, painted in blue and white. Rendered from our own photograph."),
  ("12/15（火）", "写真", "石の庭", "Halfway through December.\nLook back on the year with kindness.", "Stones and young trees in the temple garden."),
  ("12/18（金）", "絵", "建物と空（木炭）", "Charcoal keeps only what matters.\nSo does a quiet mind.", "The temple buildings and the open sky, in charcoal. Rendered from our own photograph."),
  ("12/22（火）", "写真・冬至", "本堂の祭壇", None, "Today is the winter solstice, the shortest day of the year. From tomorrow, the light returns a little each day."),
  ("12/25（金）", "絵", "庭（リソグラフ）", "Give what you can, where you are.\nThat is enough.", "The temple garden, as a risograph print. Rendered from our own photograph."),
  ("12/29（火）", "写真", "池の水面", "Before the year ends, set down one thing you no longer need to carry.", "Still water on the temple pond."),
  ("12/31（木）", "写真4枚・年末", "祭壇・庭・池のふりかえり", None, "Looking back on 2026 at YUYU KANNONDO: the altar, the garden, the pond, and the seasons in between. Thank you for spending this year with us."),
]
SIG = "\n\nMay your day be a peaceful one.\n#yuyukannondo"
blocks = []
for d, kind, img, x, ig in POSTS:
    same = x is None
    xb = "" if same else f'<p class="label" style="margin:12px 0 6px">X</p><blockquote lang="en">{html.escape(x + SIG)}</blockquote>'
    igl = "X · Instagram · Facebook（同じ文）" if same else "Instagram · Facebook"
    blocks.append(f'<section><h2 style="margin-top:36px"><span class="date">{d}</span></h2>'
                  f'<p class="note" style="margin:4px 0 0"><span class="pill">{kind}</span> {img}</p>{xb}'
                  f'<p class="label" style="margin:12px 0 6px">{igl}</p><blockquote lang="en">{html.escape(ig + SIG)}</blockquote></section>')
page("posts", "12月の投稿予定 · YUYU KANNONDO", "YUYU KANNONDO の2026年12月の投稿予定。", head("12月の投稿予定", "12月は週2回。火曜は写真、金曜は写真をもとにした絵。朝9時（日本・韓国時間）に3チャンネル同時に出す。") +
     "\n".join(blocks) + back(), crumb="12月の投稿予定")

# ---------- words ----------
words = json.loads((ROOT / "words.json").read_text(encoding="utf-8"))
by_month = {}
for w in words:
    by_month.setdefault(w["date"][:7], []).append(w)
secs = []
for m in sorted(by_month, reverse=True):
    rows = "\n".join(f'<tr><td class="date">{int(w["date"][5:7])}/{int(w["date"][8:])}</td><td class="en" lang="en">{html.escape(w["text"])}</td></tr>' for w in reversed(by_month[m]))
    secs.append(f'<h2>{int(m[5:])}月 <span class="note">{len(by_month[m])}本</span></h2><div class="table-wrap"><table><tbody>{rows}</tbody></table></div>')
page("words", "朝のことば · YUYU KANNONDO", "YUYU KANNONDO が毎朝Xに載せた短いことば。", head("朝のことば", f"8月から11月まで、毎朝Xに載せた短いことば（{len(words)}本、新しい順）。観音さまの慈悲、水、季節が軸。祭日の日は祭日の投稿になるので抜けている。") +
     "\n".join(secs) + back(), crumb="朝のことば")
# ---------- admin（管理者だけ。中身はサーバーから） ----------
page("admin", "管理 · YUYU KANNONDO", "YUYU KANNONDO の管理ページ（管理者だけ）。", head("管理", "管理者だけが使うページ。投稿ドラフトの md を登録すると、その月の投稿を読み出す。") + """
<div id="gate" class="gate"><p>確認しています…</p></div>
<div id="admin-body" hidden>
  <h2 id="posts-head">投稿管理</h2>
  <p class="note" id="posts-count"></p>
  <p class="check-links">予約の確認：<a href="https://x.com/compose/post/unsent/scheduled" target="_blank" rel="noopener">X の予約済みポスト</a> · <a href="https://business.facebook.com/latest/posts/scheduled_posts" target="_blank" rel="noopener">Instagram・Facebook の予約済み投稿（Meta Business Suite）</a> · <a href="https://business.facebook.com/latest/content_calendar" target="_blank" rel="noopener">Meta のカレンダー</a></p>
  <div id="posts" class="posts"></div>
  <h2>下書き（md）</h2>
  <div class="doc-row">
    <div><b>投稿ドラフト</b><br><small class="note" id="doc-st">—</small></div>
    <label class="btn ghost">下書きを登録（.md）<input id="doc-file" type="file" accept=".md,text/markdown,text/plain" hidden></label>
  </div>
  <p class="note" id="doc-note" role="status"></p>
  <details id="doc-view" hidden><summary>全文を見る</summary><pre id="doc-full"></pre></details>
</div>
""" + back(), crumb="管理", extra='<script src="posts.js?v=1"></script>\n<script type="module" src="admin.js?v=2"></script>\n')
print("built")
