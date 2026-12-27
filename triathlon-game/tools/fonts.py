"""文字のファイルを、使う字だけに分けて作る。font/*.woff2 と、brand.css の /*font*/ の間を書きかえる。
使い方（リポジトリのルートで。fonttools と brotli が要る）:
  python3 triathlon-game/tools/fonts.py M-PLUS-1p-Medium.ttf M-PLUS-1p-Bold.ttf ShipporiMinchoB1-ExtraBold.ttf [字を集めるHTMLのフォルダ ...]
a = 公式サイトと、フォルダの入口と dept/（部門）で使う字、b = そのフォルダのほかのページで使う字、c... = 残りの JIS 第1水準。ブラウザは、ページに出る字の入ったファイルだけを読む。
"""
import glob, html, re, sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
ROOT = Path(__file__).resolve().parent.parent
med, bold, minc, *dirs = sys.argv[1:]
strip = lambda s: html.unescape(re.sub(r'data:[^"\')]+|<style[\s\S]*?</style>|<script[\s\S]*?</script>', '', s))
def files(d, top=None):
    ps = [Path(p) for p in glob.glob(f'{d}/**/*.html', recursive=True)]
    return [p.read_text('utf8') for p in ps if top is None or top == (p.parent == Path(d) or 'dept' in p.parts)]
def heads(t): return ''.join(re.sub('<[^>]+>', '', m) for m in re.findall(r'<(?:h[12]|title|nav|b|em)\b[^>]*>[\s\S]*?</(?:h[12]|title|nav|b|em)>|class="tate[^>]*>[\s\S]*?</div>|class="(?:logo|mark|sample)[^>]*>[^<]*', t))
near = files(ROOT) + [t for d in dirs for t in files(d, True)]; far = [t for d in dirs for t in files(d, False)]
off = [strip(t) for t in near] + [(ROOT / 'voice.js').read_text('utf8')]
oth = [strip(t) for t in far]
kana = {chr(i) for i in range(0x3041, 0x3100)} | set('、。「」『』（）！？・ー…―～：／％＋×　')
base = {chr(i) for i in range(32, 127)} | kana
jis = {bytes([a, b]).decode('euc_jp', 'ignore') for a in range(0xA1, 0xD0) for b in range(0xA1, 0xFF)}
jis = {c for c in jis if len(c) == 1}
def tiers(a, b, n):
    a = base | {c for t in a for c in t if ord(c) > 31}; b = {c for t in b for c in t if ord(c) > 126} - a
    rest = sorted(jis - a - b); k = -(-len(rest) // n)
    return [a, b] + [set(rest[i:i + k]) for i in range(0, len(rest), k)]
def ranges(cs):
    out = []
    for c in sorted(map(ord, cs)):
        if out and out[-1][1] == c - 1: out[-1][1] = c
        else: out.append([c, c])
    return ','.join(f'U+{a:X}' + (f'-{b:X}' if b > a else '') for a, b in out)
css = []
for old in (ROOT / 'font').glob('*.woff2'): old.unlink()
for key, fam, w, src, ts in [('m5', 'Tri Sans', 500, med, tiers(off, oth, 3)), ('m7', 'Tri Sans', 700, bold, tiers(off, oth, 3)), ('s8', 'Tri Mincho', 800, minc, tiers(map(heads, near), map(heads, far), 6))]:
    have = set(map(chr, TTFont(src).getBestCmap()))
    # 残りの字は先に書き、範囲をおおまかにする（同じ字が2つの範囲に入る時は、あとに書いた a と b が使われる）
    for i, t in [*enumerate(ts)][2:] + [*enumerate(ts)][:2]:
        t &= have
        if not t: continue
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'vert', 'vrt2', 'liga']
        f = subset.load_font(src, o); s = subset.Subsetter(o); s.populate(unicodes=map(ord, t)); s.subset(f)
        name = f'{key}{"abcdefghijk"[i]}.woff2'; subset.save_font(f, str(ROOT / 'font' / name), o)
        css.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(font/{name}) format("woff2");unicode-range:{ranges(t) if i < 2 else f"U+{ord(min(t)):X}-{ord(max(t)):X}"}}}')
        print(name, len(t), (ROOT / 'font' / name).stat().st_size)
b = ROOT / 'brand.css'
b.write_text(re.sub(r'/\*font\*/[\s\S]*?/\*/font\*/', lambda _: '/*font*/\n' + '\n'.join(css) + '\n/*/font*/', b.read_text('utf8')), 'utf8')
