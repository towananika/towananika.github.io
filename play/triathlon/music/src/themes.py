"""3人の短いメロディと、3つが重なる最後の曲（2026-12-25、試作1）。使い方： LIGHT_W=… python3 themes.py [nesema|bimona|kapima|three]
♩=100、4拍子、ニ長調→最後だけホ長調。3つは同じ8小節の和音の上で、初めから同時に鳴るように書いた（対位法）。
  ネセマ：ひと拍おくれて始まり、長くのばす。メインテーマの「レ→ラ→ソ」を持つ   ビモナ：8分音符ではずみ、同じ話をくり返し、終わる前にいなくなる
  カピマ：同じ歩幅の4分音符。次の小節へ半拍早く着き、言い切らずに止まる
最後の曲：はじまり4 → ネセマ8 → ネセマとビモナ8 → 3人8 → 3人と全員の楽器8 → 3人が同時に着く2。くり返さない。"""
import sys, json, random
from band import *
MARK = np.zeros((int(.1 * SR), 2)); BPM = 100; SP = 60 / BPM
C = {'D': (38, [57, 62, 66, 69]), 'G/D': (38, [59, 62, 67, 71]), 'Bm7': (35, [57, 62, 66, 69]), 'G': (43, [59, 62, 67, 71]), 'D/F#': (42, [57, 62, 66, 69]), 'A/C#': (37, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67]), 'A': (45, [57, 61, 64, 69])}
GROUND = ['D', 'A/C#', 'Bm7', 'D/F#', 'G', 'D/F#', 'Em7', 'A']
# 小節ごとの (拍, 長さ, 音)。1つの声で歌えるように、同時に2音は置かず、2小節ごとに息をつぐ
NESEMA = [[(1, 1, 62), (2, 2, 69)], [(0, 1, 67), (1, 2, 64)], [(1, 1, 62), (2, 2, 66)], [(0, 1, 69), (1, 2, 66)], [(1, 1, 62), (2, 2, 67)], [(0, 1, 69), (1, 2, 66)], [(1, 1, 64), (2, 2, 67)], [(0, 1, 64), (1, 2, 61)]]
BIMONA = [[(0, .5, 66), (.5, .5, 69), (1, 1, 74), (2, .5, 73), (2.5, .5, 74), (3, 1, 69)], [(0, .5, 64), (.5, .5, 69), (1, 1, 73), (2, 1, 69)], [(0, .5, 66), (.5, .5, 69), (1, 1, 74), (2, .5, 73), (2.5, .5, 74), (3, 1, 71)], [(0, .5, 69), (.5, .5, 71), (1, 1, 74), (2, 1, 69)],
          [(0, .5, 67), (.5, .5, 71), (1, 1, 74), (2, .5, 73), (2.5, .5, 74), (3, 1, 71)], [(0, .5, 69), (.5, .5, 71), (1, 1, 74), (2, 1, 69)], [(0, .5, 67), (.5, .5, 71), (1, 1, 74), (2, 1, 71)], [(0, .5, 69), (.5, .5, 71), (1, 1, 73)]]
KAPIMA = [[(0, 1, 69), (1, 1, 66), (2, 1, 62), (3, 1, 64)], [(0, 1, 61), (1, 1, 69), (2, 1, 61), (3.5, .5, 62)], [(0, 1, 62), (1, 1, 66), (2, 1, 71), (3, 1, 69)], [(0, 1, 66), (1, 1, 69), (2, 1, 62), (3.5, .5, 67)],
          [(0, 1, 67), (1, 1, 71), (2, 1, 62), (3, 1, 64)], [(0, 1, 66), (1, 1, 62), (2, 1, 69), (3.5, .5, 67)], [(0, 1, 67), (1, 1, 71), (2, 1, 62), (3, 1, 64)], [(0, 1, 69), (1, 1, 64), (2, 1, 71)]]
VOICE = {'nesema': NESEMA, 'bimona': BIMONA, 'kapima': KAPIMA}
T = lambda b, q=0: (b * 4 + q) * SP


def sing(L, b0, p, v, up=0):
    for i, X in enumerate(L):
        for q, d, m in X: p.n(T(b0 + i, q), d * .97 * SP, m + up, v + (5 if q == 0 else 0))


def solo(who):
    """1人の夜の曲。そのメロディだけ、少ない楽器で"""
    pf = Part('pf', 'piano', -6, -.1, .5, 6000); h = Hits(-15, .25); out = [pf, h]
    if who == 'nesema': p = Part('vc', 42, 0, .1, .7, 5500); sing(NESEMA, 0, p, 84); pad = Synth('pad', -9, .7, 3500); out += [p, pad]
    elif who == 'bimona': p = Part('fl', 73, 0, -.1, .45, 9000); sing(BIMONA, 0, p, 88, 12); gt = Part('gt', 25, -6, .4, .3, 9000, 160); out += [p, gt]
    else: p = Part('hn', 60, 0, -.05, .55, 6000); sing(KAPIMA, 0, p, 88); v2 = Part('v2', 48, -9, .28, .65, 5000, 150, .02); out += [p, v2]
    for b, c in enumerate(GROUND):
        low, v = C[c]; low = low if low > 40 else low + 12
        if who == 'nesema':
            pf.n(T(b), 3.8 * SP, low, 50); pf.n(T(b, 1.5), 2.4 * SP, v[1] + 12, 40); pf.n(T(b, 3), .9 * SP, v[3] + 12, 38); [pad.n(T(b), 4 * SP, 'pad', m, 1) for m in v[:3]]
        elif who == 'bimona':
            pf.n(T(b), 1.4 * SP, low, 64); pf.n(T(b, 2), 1.4 * SP, v[0], 54)
            for i in range(8): [gt.n(T(b, i * .5) + j * .007, .4 * SP, m, 72 if i in (0, 3, 6) else 50) for j, m in enumerate(v)]; h.n(T(b, i * .5), 'shake', .8 if i % 2 else .5, .3)
            h.n(T(b, 1), 'snap', .8); h.n(T(b, 3), 'snap', .8)
        else:
            for i in range(4): pf.n(T(b, i), .9 * SP, low if i % 2 == 0 else v[1], 58 - 6 * (i % 2)); h.n(T(b, i), 'brush', .8, .2 * (-1) ** i); h.n(T(b, i + .5), 'brush', .5, -.2 * (-1) ** i)
            [v2.n(T(b), 4.02 * SP, m, 54) for m in v[:3]]
        pf.ped(T(b, .06), T(b + 1, -.05))
    return out, T(8) + 2.2


def three():
    prog = ['D', 'G/D', 'D', 'G/D'] + GROUND * 4 + ['D', 'D']; key = [0] * 28 + [2] * 10
    pf = Part('pf', 'piano', -1, .04, .5); lh = Part('lh', 'piano', -9, -.12, .4, 4000); vc = Part('vc', 42, 0, .25, .6, 5500); fl = Part('fl', 73, -1, -.3, .5, 9000); hn = Part('hn', 60, 1, .05, .6, 6000)
    v1 = Part('v1', 48, -2, -.2, .65, 9000, 180, .015); v2 = Part('v2', 48, -11, .28, .65, 6000, 150, .02); bs = Part('bs', 32, -6, 0, .06, 2000); gt = Part('gt', 25, -12, .5, .3, 9000, 160)
    dr = Part('dr', 0, -5, 0, .2, drums=True, hum=.004); tm = Part('tm', 47, -10, 0, .5); pad = Synth('pad', -13, .6, 4500); h = Hits(-14, .25)
    for b, c in enumerate(prog):
        if b == 37: continue
        low, v = C[c]; k = key[b]; low += k; v = [m + k for m in v]; end = b == 36; n = 8 if end else 4; big = 28 <= b < 36; sub = low if low < 43 else low - 12
        for m in v[:3]: pad.n(T(b), n * SP, 'pad', m, 1 if b < 20 else .6)
        if not end:
            st = 1 if b < 12 else .5
            for i in range(int(4 / st)): lh.n(T(b, i * st), 1.1 * SP, (low if low > 40 else low + 12) if i == 0 else v[[0, 2, 1, 3, 2, 1, 2, 1][i]], 44 + min(b, 28) + (8 if i == 0 else 0))
            for i in range(8):   # 足音：1人、2人、3人とふえる
                if b >= 4: h.n(T(b, i * .5), 'brush', .5, .25 * (-1) ** i)
                if b >= 12: h.n(T(b, i * .5) + .07, 'brush', .3, -.5)
                if b >= 20: h.n(T(b, i * .5) + .13, 'brush', .25, .5)
            pf.ped(T(b, .06), T(b + 1, -.05))
        if b >= 12: bs.n(T(b), (7 if end else 1.9) * SP, sub, 74); None if end else bs.n(T(b, 2), 1.9 * SP, sub, 62)
        if b >= 16: [v2.n(T(b), (n + .03) * SP, m, 52 + b // 2) for m in v[:3]]
        if 20 <= b < 36:
            for i in range(8): [gt.n(T(b, i * .5) + j * .007, .45 * SP, m, 66 if i % 2 == 0 else 48) for j, m in enumerate(v)]; dr.n(T(b, i * .5), .1, 42, 50 if i % 2 == 0 else 34)
            dr.n(T(b), .2, 36, 82 + 14 * big); dr.n(T(b, 2.5), .2, 36, 70 + 10 * big); [dr.n(T(b, q), .2, 38 if big else 37, 68 + 14 * big) for q in (1, 3)]
        if b in (20, 28, 36): tm.n(T(b), 2, sub if sub >= 36 else sub + 12, 86); dr.n(T(b), 3, 49, 70 + (b - 20)); h.n(T(b) - 1.6, 'swish', .9)
    [dr.n(T(27, 2 + i * .25), .1, 38, 38 + 7 * i) for i in range(8)]
    for q, d, m, b in ((0, 2, 74, 0), (2, 2, 81, 0), (0, 4, 79, 1), (0, 2, 74, 2), (2, 2, 81, 2), (0, 4, 79, 3)): pf.n(T(b, q), d * SP, m, 88)
    for b0 in (4, 12, 20, 28):
        u = key[b0]; sing(NESEMA, b0, vc, 84, u)
        if b0 >= 12: sing(BIMONA, b0, fl, 86, 12 + u)
        if b0 >= 20: sing(KAPIMA, b0, hn, 90, u)
    sing(NESEMA, 28, v1, 100, 14); sing(NESEMA, 28, pf, 84, 14); sing(BIMONA, 28, pf, 70, 14); sing(KAPIMA, 28, pf, 80, 2)
    # 終わり：いつもおくれるネセマも、先に帰るビモナも、言い切らないカピマも、同じ拍に着く
    vc.n(T(36), 7 * SP, 64, 84); fl.n(T(36), 6 * SP, 83, 76); hn.n(T(36), 7 * SP, 68, 76); v1.n(T(36), 7 * SP, 76, 88)
    for q, m in ((0, 52), (1, 76), (2, 83), (4, 88)): pf.n(T(36, q), (8 - q) * SP, m, 70)
    v1.swell(T(28), T(30), 95, 120); v1.swell(T(36), T(38), 108, 30); v2.swell(T(16), T(28), 60, 115); v2.swell(T(36), T(38), 105, 30)
    return [pf, lh, vc, fl, hn, v1, v2, bs, gt, dr, tm, pad, h], T(38) + 2.5


def score():
    """歌う人のための音の並び。ニ長調（1人の夜の高さ）。最後の曲では、後半だけ全員2半音上がる"""
    ids = dict(nesema='nagi', bimona='ren', kapima='kaya'); return dict(bpm=BPM, bars=8, parts={ids[w]: [[m, b * 4 + q, d] for b, X in enumerate(L) for q, d, m in X] for w, L in VOICE.items()})


if __name__ == '__main__':
    for k in sys.argv[1:] or [*VOICE, 'three']:
        parts, sec = three() if k == 'three' else solo(k); finish(k, mix(k, parts, sec, (2.4, 5500), .42), sec, 0, -16 if k == 'three' else -18, MARK, 128)
