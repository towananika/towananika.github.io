"""主題歌「おそくなったけど」（英語の題名 Took a While、2026-12-25、試作1）。使い方： LIGHT_W=… python3 song.py [chorus|full] [guide|back]
♩=88、4拍子、ハ長調。歌が主役。guide＝歌の代わりに楽器が旋律を弾く、back＝伴奏だけ。
はじまり4 → 1番8（ネセマ）→ サビ8 → 間2 → 2番8（ビモナ）→ いちばん高い所8（カピマ→ビモナ）→ 1小節（予想の外の和音と、だまる2拍）→ しずかなサビ8 → 3人のサビ8 → おわり4。59小節、2分41秒
サビの頭は、メインテーマの「レ→ラ→ソ」をハ長調にした「ド→ソ→ファ」。"""
import sys, json
from band import *
MARK = np.zeros((int(.1 * SR), 2)); BPM = 88; SP = 60 / BPM; T = lambda b, q=0: (b * 4 + q) * SP
C = {'C': (36, [55, 60, 64, 67]), 'G/B': (35, [55, 59, 62, 67]), 'Am': (45, [57, 60, 64, 67]), 'Em7': (40, [55, 59, 62, 64]), 'F': (41, [57, 60, 65, 67]), 'C/E': (40, [55, 60, 64, 67]), 'Dm7': (38, [57, 60, 62, 65]), 'G': (43, [55, 59, 62, 67]), 'Gsus': (43, [55, 60, 62, 67]), 'Ab': (44, [56, 60, 63, 67])}   # Ab＝1回だけ予想を裏切る和音
V = ['C', 'G/B', 'Am', 'Em7', 'F', 'C/E', 'Dm7', 'G']; S = ['C', 'Am', 'F', 'C/E', 'Am', 'G', 'F', 'G|C']; B = S   # いちばん高い所はサビと同じ和音。だから最後に、サビと同時に歌える
PROG = ['C', 'Am', 'F', 'Gsus'] + V + S + ['F', 'Gsus'] + V + B + ['Ab'] + S + S + ['Am', 'F', 'C', 'C']
AT = dict(v1=4, s1=12, v2=22, br=30, s2=39, s3=47, out=55)
W = lambda s: s.split()


def bar(pitch, jp, en, q0=.5):   # 1小節に8分音符でならべ、最後の音だけのばす
    p, j, e = W(pitch), W(jp), W(en); assert len(p) == len(j) == len(e), (jp, en, len(p), len(j), len(e))
    return [(q0 + i * .5, .5 if i < len(p) - 1 else min(1, 4 - q0 - i * .5), int(m), a, b) for i, (m, a, b) in enumerate(zip(p, j, e))]


V1 = [bar('60 60 62 64 62 60', 'か え り み ち で', 'Half- way home I saw it'), bar('59 59 62 62 60 59', 'き づ い た ん だ', "all I'd left un- spo- ken"), bar('60 60 62 64 64', 'あ の と き は', 'I just stood there then'), bar('67 60 62 62 59', 'だ まっ て い た', "did- n't say a thing"),
      bar('57 57 60 60 62 64 65', 'こ と ば は い つ も', 'Words of mine are al- ways slow'), bar('64 64 62 60 62 60', 'ひ と あ し あ と', 'al- ways one step be- hind'), bar('62 65 64 62 62', 'き み は も う', 'you were on your way'), bar('62 62 64 65 64 62', 'か ど の む こ う', 'past the cor- ner and gone')]
V2 = [bar('60 60 62 64 62 60', 'へ ん じ を まっ て', 'You would wait for an- swers'), bar('62 67 65 62 62', 'く れ て た ね', 'nev- er rush- ing me'), bar('60 60 62 64 64 62', 'い そ が な い で', 'smil- ing there be- side me'), bar('67 67 64 62 62 64', 'と な り に い た', 'like you had all the time'),
      bar('60 60 60 60 62 64 65', 'あ た り ま え だ と', 'I be- lieved it was noth- ing'), bar('64 64 62 60 60', 'お もっ て い た', 'just an- oth- er day'), bar('62 62 65 65 64 62 62', 'い ま な ら わ か る', 'On- ly now I un- der- stand'), bar('62 64 65 64 62', 'う れ し かっ た', 'I was hap- py then')]
BR = [bar('64 71 69 71 72 71 67', 'わ す れ た こ ろ に', "Long af- ter you've for- got- ten"), bar('72 72 72 71 67 69', 'ド ア を た た く', 'some- one knocks on your door'), bar('72 72 69 72 72 71 67', 'ち い さ な こ え が', "Lis- ten there's a lit- tle voice"), bar('67 72 71 72 74', 'こ た え て る', 'an- swer- ing at last'),
      bar('69 76 74 76 74 72 72', 'い そ が な く て も', 'E- ven if you nev- er rush'), bar('71 74 72 74 76', 'き え な い よ', "it won't dis- ap- pear"), bar('72 72 76 76 74 72 72', 'き み が い る か ら', 'Now that you are here with me'), bar('71 72 71 74 72', 'い ま い え る', 'I can say it now')]


def hook(p, j, e):   # サビの頭の形：短く、長く、あとは8分音符。最後の音は次の小節へかかる
    return [(q, d, int(m), a, b) for (q, d), m, a, b in zip(((0, .5), (.5, 1), (1.5, .5), (2, .5), (2.5, .5), (3, .5), (3.5, 1)), W(p), W(j), W(e), strict=True)]
def tail(p, j, e, last=.5):
    p, j, e = W(p), W(j), W(e); assert len(p) == len(j) == len(e); return [(1 + i * .5, .5 if i < len(p) - 1 else last, int(m), a, b) for i, (m, a, b) in enumerate(zip(p, j, e))]
def low4(p, j, e): return [(q, d, int(m), a, b) for (q, d), m, a, b in zip(((.5, .5), (1, .5), (1.5, 1), (2.5, .5), (3, 1)), W(p), W(j), W(e), strict=True)]
def words(P):
    a, b, c, d, e, f, g, h = P
    return [hook(a, 'お そ く なっ た け ど', 'I know I took a while but'), tail(b, 'あ り が と う', "here's my thank- you now"), hook(c, 'い え な かっ た こ と', 'All I could nev- er say I'), tail(d, 'もっ て き た', 'car- ried to you', 1),
            hook(e, 'お そ く なっ た け ど', 'I know I took a while but'), tail(f, 'ま に あ う か な', "tell me I'm not too late"), low4(g, 'ずっ と き み に', 'These were the words I'), [(.5 + i * .5, .5 if i < 4 else 1.5, int(m), a, b) for i, (m, a, b) in enumerate(zip(W(h), W('い い た かっ た'), W('meant for on- ly you'), strict=True))]]


LEAD = words(['60 67 65 67 64 62 64', '67 69 67 64 62', '60 67 65 67 64 62 64', '64 67 69 67', '60 69 67 69 67 64 67', '67 69 71 72 71 67', '69 69 72 71 67', '65 64 62 62 60'])
def echo(p, j, e, d=1): return [(3 + i * .5, .5 if i < len(W(p)) - 1 else d, int(m), a, b) for i, (m, a, b) in enumerate(zip(W(p), W(j), W(e), strict=True))]
ECHO = [[], echo('64 64 65 65 60', 'あ り が と う', "here's my thank- you now"), [], echo('64 67 64 60', 'もっ て き た', 'car- ried to you'), [], echo('62 67 65 65 65', 'ま に あ う よ', 'you are right in time'), [], [(2.5, 1.5, 67, 'た', 'you')]]   # カピマ：半小節おくれて答える
CAND = {'A': ('60 67 65 67 64 62 64', '67 69 67 64 62'), 'B': ('67 67 65 64 62 60 62', '64 65 67 64 62'), 'C': ('72 71 69 67 69 67 64', '69 71 72 71 67')}   # サビの頭の3案。Aを採用


def vocal(b0=None):
    """歌の全部。{ id: [小節, 拍, 長さ, 高さ, 日本語, 英語] }"""
    out = {'nagi': [], 'ren': [], 'kaya': []}
    def put(who, L, b): out[who].extend((b + i, *n) for i, X in enumerate(L) for n in X)
    if b0 is not None: put('nagi', LEAD, b0); return out
    put('nagi', V1, AT['v1']); put('nagi', LEAD, AT['s1']); put('ren', V2, AT['v2']); put('kaya', BR[:4], AT['br']); put('ren', BR[4:], AT['br'] + 4); put('nagi', LEAD, AT['s2']); put('nagi', LEAD, AT['s3']); put('ren', BR, AT['s3']); put('kaya', ECHO, AT['s3']); return out


def play(part, guide):
    ch = part == 'chorus'; prog = ['F', 'Gsus'] + S + ['C'] if ch else PROG; vo = vocal(2 if ch else None); last = len(prog)
    pf = Part('pf', 'piano', 0, -.05, .45); gt = Part('gt', 25, -6, .5, .3, 9000, 160); v1 = Part('v1', 48, -6, -.28, .65, 7000, 180, .02); vc = Part('vc', 42, -7, .28, .6, 5000); bs = Part('bs', 33, -3, 0, .05, 2000)
    dr = Part('dr', 0, -2, 0, .2, drums=True, hum=.004); pad = Synth('pad', -12, .6, 4000); h = Hits(-14, .25)
    for b, c in enumerate(prog):
        if c == 'Ab': [pf.n(T(b), 1.6 * SP, m, 50) for m in (44, 56, 60, 63, 67)]; continue   # あとの2拍は、だれも鳴らさない
        lv = (2 if b >= 2 else 1) if ch else (0 if b < 12 else 2 if b < 20 else 1 if b < 34 else 2 if b < 38 else 0 if b < 43 else 2 if b < 47 else 3 if b < 55 else 0); end = b == last - 1; two = c.split('|')
        if not ch and b == last - 1: break
        for i, k in enumerate(two):
            low, v = C[k]; n = 4 // len(two); q0 = i * n; hold = (n + 4 if not ch and b == last - 2 else n); fin = end or (not ch and b == last - 2)
            for m in v[:3]: pad.n(T(b, q0), hold * SP, 'pad', m, 1)
            pf.n(T(b, q0), hold * .97 * SP, low if low >= 40 else low + 12, 58 + 7 * lv); pf.n(T(b, q0), hold * .97 * SP, low - 12 if low >= 40 else low, 46 + 6 * lv)
            if fin: [pf.n(T(b, j * .25), 3.5 * SP, m, 56) for j, m in enumerate(v + [v[1] + 12, v[2] + 12])]
            elif lv < 2: [pf.n(T(b, q0 + j * .5), .9 * SP, v[[1, 2, 3, 2, 1, 2, 3, 2][j]], 46 + 8 * lv) for j in range(1, n * 2)]
            else: [pf.n(T(b, q0 + j), .9 * SP, m, 58 + 6 * lv - 5 * (j % 2)) for j in range(n) for m in v]
            if lv and not fin:
                for j in range(n * 2): [gt.n(T(b, q0 + j * .5) + x * .008, .45 * SP, m, (66 if j % 2 == 0 else 48) + 4 * lv) for x, m in enumerate(v)]
            if lv or fin: bs.n(T(b, q0), (1.4 if n == 4 else 1.8) * SP, low if low >= 35 and low < 46 else low - 12, 80); (bs.n(T(b, 1.5), .45 * SP, low, 66), bs.n(T(b, 2), 1.9 * SP, low, 76)) if n == 4 and not fin else None
            if lv >= 2 or (8 <= b < 38 and not ch): [v1.n(T(b, q0), (hold + .03) * SP, m + 12 * (m < 60), 58 + 9 * lv) for m in v[1:]]
            pf.ped(T(b, q0 + .06), T(b, q0 + hold - .05))
        if lv and not (end or (not ch and b >= last - 2)):
            dr.n(T(b), .2, 36, 84 + 7 * lv); dr.n(T(b, 2.5), .2, 36, 70 + 7 * lv)
            for q in (1, 3): dr.n(T(b, q), .2, 38 if lv >= 2 else 37, 66 + 10 * lv)
            for i in range(8): dr.n(T(b, i * .5), .1, 42, (56 if i % 2 == 0 else 38) + 4 * lv)
            if lv == 3: [dr.n(T(b, i * .5), .1, 54, 30 if i % 2 else 44) for i in range(8)]
    for b in ([2] if ch else [12, 47]): dr.n(T(b), 3, 49, 84); h.n(T(b) - 1.6, 'swish', .8); [dr.n(T(b - 1, 3 + i * .25), .15, m, 66 + 6 * i) for i, m in enumerate((38, 38, 45, 43))]
    # 裏で歌うチェロ（サビだけ）。はじまりと間は、ピアノが3つの音
    for b0 in ([2] if ch else [12, 39, 47]):
        for i, m in enumerate((52, 57, 53, 52, 57, 55, 57)): vc.n(T(b0 + i), 4 * SP, m, 80)
        vc.n(T(b0 + 7), 2 * SP, 55, 78); vc.n(T(b0 + 7, 2), 2 * SP, 52, 78)
    for b, L in ([(0, [(0, 1, 72), (1, 2, 79), (3, 1, 77)])] if ch else [(0, [(0, 1, 72), (1, 2, 79), (3, 1, 77)]), (2, [(0, 1, 72), (1, 2, 81), (3, 1, 79)]), (20, [(0, 1, 72), (1, 2, 79), (3, 1, 77)]), (55, [(0, 1, 72), (1, 2, 79), (3, 1, 77)]), (57, [(1, 1, 72), (2, 1, 79), (3, 4, 84)])]): [pf.n(T(b, q), d * SP, m, 74) for q, d, m in L]
    parts = [pf, gt, v1, vc, bs, dr, pad, h]
    if guide:
        G = {'nagi': Part('g1', 71, 4, 0, .4, 6000), 'ren': Part('g2', 73, 2, -.3, .4, 9000), 'kaya': Part('g3', 60, 1, .3, .4, 6000)}
        for w, L in vo.items():
            for b, q, d, m, *_ in L: G[w].n(T(b, q), d * .95 * SP, m, 88)
            if L: parts.append(G[w])
    return parts, T(last) + 1.5


def score(ch):
    return dict(title='おそくなったけど', title_en='Took a While', bpm=BPM, offset_beats=0, note='1行=[MIDIの高さ, 始まりの拍(0から), 長さの拍, 日本語, 英語]。っ は前の字といっしょ。伴奏と頭がそろう', parts={w: [[m, b * 4 + q, d, j, e] for b, q, d, m, j, e in L] for w, L in vocal(2 if ch else None).items() if L})


if __name__ == '__main__':
    part, kind = (sys.argv[1:] + ['chorus', 'guide'][len(sys.argv) - 1:])[:2]; parts, sec = play(part, kind == 'guide'); n = f'song_{part}_{kind}'; finish(n, mix(n, parts, sec, (2.0, 5500), .4), sec, 0, -16 if kind == 'guide' else -18, MARK, 128)
