"""トライアスロンのメインテーマ（2026-12-25、試作1）。使い方： LIGHT_W=… python3 main_theme.py [loop|listen]
♩=132、4拍子、ニ長調→最後のサビだけホ長調。世界の3曲と同じ「3つの音」（レ→ラ→ソ）から作る。
  はじめ4 → 泳ぐ8 → こぐ8 → ため4 → 走る（サビ）16 → 息つぎ8 → 最後のサビ18（3つのリズムが重なる）→ おわり4
loop＝ゲーム用（頭へもどって回る）、listen＝聞く用（最後に終止する）。"""
import sys, random
from band import *
MARK = np.zeros((int(.1 * SR), 2)); _k = np.arange(int(.002 * SR)); MARK[int(.05 * SR) + _k] = (.8 * np.exp(-_k / 12))[:, None]   # 頭0.05秒の目じるし（sound.js と同じ約束）
SP = 60 / 132
C = {'Dadd9': (38, [57, 62, 64, 66]), 'G/D': (38, [59, 62, 67, 69]), 'D': (38, [57, 62, 66, 69]), 'D/F#': (42, [57, 62, 66, 69]), 'Bm9': (35, [57, 61, 66, 69]), 'Bm7': (35, [57, 62, 66, 69]), 'G': (43, [59, 62, 67, 71]), 'Gmaj9': (43, [57, 59, 62, 66]),
     'A': (45, [57, 61, 64, 69]), 'A/C#': (37, [57, 61, 64, 69]), 'Asus': (45, [57, 62, 64, 69]), 'Em9': (40, [55, 59, 62, 64]), 'Em7': (40, [59, 62, 64, 67]), 'F#m7': (42, [57, 61, 64, 69]), 'C': (36, [55, 60, 64, 67]), 'Bb': (46, [57, 62, 65, 69]),
     'Bsus': (35, [59, 64, 66, 71]), 'B': (35, [59, 63, 66, 71]), 'Cmaj9': (36, [59, 62, 64, 67]), 'E': (40, [56, 59, 64, 68])}
SWIM = ['Bm9', 'Gmaj9', 'D', 'A/C#', 'Bm9', 'Gmaj9', 'Em9', 'Asus']; BIKE = ['D', 'C', 'G', 'D', 'D', 'C', 'G', 'A']; PRE = ['Em7', 'D/F#', 'G', 'A']
RUN = ['G', 'A', 'Bm7', 'F#m7', 'Em7', 'D/F#', 'G', 'Asus', 'G', 'A/C#', 'Bm7', 'F#m7', 'Em7', 'A', 'D', 'D']; REST = ['Bm9', 'Gmaj9', 'D/F#', 'A', 'G', 'A', 'Bsus', 'B']
# 旋律は (拍, 長さ, 音)
M_SWIM = [[(0, 2, 78), (2, 1, 71), (3, 1, 73)], [(0, 4, 74)], [(0, 2, 78), (2, 1, 69), (3, 1, 74)], [(0, 3, 76), (3, 1, 73)], [(0, 2, 74), (2, 1, 78), (3, 1, 81)], [(0, 2, 83), (2, 1, 81), (3, 1, 78)], [(0, 2, 79), (2, 1, 78), (3, 1, 74)], [(0, 4, 76)]]
M_BIKE = [[(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1.5, 76), (1.5, 1.5, 79), (3, 1, 76)], [(0, 1.5, 74), (1.5, 1.5, 83), (3, .5, 81), (3.5, .5, 79)], [(0, 3, 78)], [(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1.5, 76), (1.5, 1, 84), (2.5, .5, 83), (3, 1, 79)], [(0, 1, 83), (1, 1, 81), (2, 1, 79), (3, 1, 74)], [(0, 2.5, 76), (3, .5, 76), (3.5, .5, 78)]]
M_PRE = [[(0, 2, 79), (2, 1, 76), (3, 1, 79)], [(0, 2, 81), (2, 1, 78), (3, 1, 81)], [(0, 2, 83), (2, 1, 79), (3, 1, 83)], [(0, 2.5, 85)]]
M_RUN = [[(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1, 76), (1, .5, 78), (1.5, 1.5, 76), (3, 1, 73)], [(0, 1.5, 74), (1.5, 1.5, 83), (3, 1, 81)], [(0, 3, 78), (3, 1, 78)], [(0, 1.5, 79), (1.5, 1.5, 83), (3, 1, 81)], [(0, 2, 78), (2, 1, 74), (3, 1, 76)], [(0, 1.5, 79), (1.5, .5, 78), (2, 1, 76), (3, 1, 74)], [(0, 3, 76)],
         [(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1, 76), (1, .5, 78), (1.5, 1.5, 76), (3, 1, 81)], [(0, 1.5, 74), (1.5, 1.5, 86), (3, 1, 85)], [(0, 3, 81), (3, 1, 78)], [(0, 1.5, 79), (1.5, 1.5, 83), (3, 1, 86)], [(0, 1.5, 85), (1.5, .5, 83), (2, 1, 81), (3, 1, 76)], [(0, 1.5, 78), (1.5, .5, 76), (2, 2, 74)], []]
M_END = M_RUN[:14] + [[(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1.5, 76), (1.5, 1.5, 84), (3, 1, 83)], [(0, 4, 81)], [(0, 3.5, 86)]]
M_REST = [[(0, 2, 78), (2, 1, 71), (3, 1, 73)], [(0, 4, 74)], [(0, 2, 81), (2, 1, 74), (3, 1, 76)], [(0, 4, 73)], [(0, 1.5, 74), (1.5, 1.5, 81), (3, 1, 79)], [(0, 1.5, 76), (1.5, 1.5, 83), (3, 1, 81)], [(0, 1.5, 78), (1.5, 1.5, 85), (3, 1, 83)], [(0, 2.5, 87)]]
HORN = [59, 57, 62, 61, 59, 62, 59, 62, 62, 64, 66, 64, 62, 61, 62, 62]   # サビの裏で歌う長い音
S = dict(intro=0, swim=4, bike=12, pre=20, run=24, rest=40, end=48, out=66, stop=70)


def song(listen=False):
    r = random.Random(12); T = lambda b, q=0: (b * 4 + q) * SP
    up2 = lambda L: [(c, 2) for c in L]; same = lambda L: [(c, 0) for c in L]
    prog = same(['Dadd9', 'G/D', 'Dadd9', 'G/D'] + SWIM + BIKE + PRE + RUN + REST) + up2(RUN[:14] + ['Bb', 'C', 'D', 'D']) + same(['E', 'E'] if listen else ['E', 'Cmaj9', 'Gmaj9', 'Asus'])
    pf = Part('pf', 'piano', -1, .04, .4); lh = Part('lh', 'piano', -8, -.12, .3, 4000)
    v1 = Part('v1', 48, 1.5, -.25, .6, 9000, 180, .015); v2 = Part('v2', 48, -9, .28, .6, 6000, 150, .02); vc = Part('vc', 42, -5, .2, .55, 5500); ost = Part('ost', 45, -9, .35, .4)
    hn = Part('hn', 60, -6, -.2, .7, 5000); tp = Part('tp', 56, -7, .12, .55, 8000); br = Part('br', 61, -9, .1, .5, 7000); ch = Part('ch', 52, -9, 0, .9, 6000, 200, .03)
    fl = Part('fl', 73, -3, .1, .4, 9000); mb = Part('mb', 12, -9, -.5, .35); gt = Part('gt', 25, -8, .55, .2, 9000, 160); bs = Part('bs', 33, -4, 0, .04, 2400)
    tm = Part('tm', 47, -9, 0, .5); dr = Part('dr', 0, 2.5, 0, .16, drums=True, hum=.004); tk = Part('tk', 116, -8, 0, .4)
    pad = Synth('pad', -11, .6, 5000); arp = Synth('arp', -17, .6, 8000); sub = Synth('sub', -11, 0); wat = Synth('wat', -17, .3); fx = Hits(-13, .4)

    def sing(L, b0, p, v, up=0, k=.98):
        for i, X in enumerate(L):
            for q, d, m in X: p.n(T(b0 + i, q), d * k * SP, m + up, v + (6 if q == 0 else 3 if q == 1.5 else 0))

    for b, (c, tr) in enumerate(prog):
        low, v = C[c]; low += tr; v = [m + tr for m in v]; lo = low if low < 43 else low - 12
        sec = [k for k in S if S[k] <= b][-1]; k = b - S[sec]; run = sec in ('run', 'end') and not (sec == 'end' and k >= 17); big = sec == 'end' and run
        if sec in ('intro', 'swim', 'rest', 'out') or big:   # 水：息の長い和音と、よせる波
            for m in v: pad.n(T(b), 4 * SP, 'pad', m, .55 if big else 1)
        if sec in ('intro', 'swim', 'out') or (sec == 'rest' and k < 4):
            wat.n(T(b), 4.2 * SP, 'wave', 0, 1 if b % 2 == 0 else .7, .35 * (-1) ** b); sub.n(T(b), 3.9 * SP, 'sub', lo if lo >= 30 else lo + 12, 1)
            for j in range(8):
                if r.random() < .8: arp.n(T(b, j * .5), .7, 'pluck', v[[0, 2, 1, 3, 2, 1, 3, 2][j]] + 12, .45 + .25 * (j == 0), .6 * (-1) ** j)
            if sec in ('swim', 'rest'): fx.n(T(b), 'kick', 1.6); fx.n(T(b, .5), 'kick', .8)   # 心臓
        if sec == 'swim':
            for j in range(4): lh.n(T(b, j), 1.9 * SP, [low if low > 40 else low + 12, v[0], v[2], v[1]][j], 50 - 6 * (j > 0))
            if k >= 4: [v2.n(T(b), 4.03 * SP, m, 48 + 4 * (k - 4)) for m in v[:3]]
            if k >= 4: [dr.n(T(b, j * .5), .1, 42, 22 + 3 * k + 8 * (j % 2 == 0)) for j in range(8)]
        if sec == 'bike' or big:   # こぐ：3+3+2
            for i in range(8):
                on = i in (0, 3, 6)
                for j, m in enumerate(v if on else v[1:]): gt.n(T(b, i * .5) + j * .006, (.45 if on else .22) * SP, m, (80 if on else 50))
                mb.n(T(b, i * .5), .4 * SP, v[[0, 2, 3, 1, 2, 3, 0, 2][i]] + 12, 72 if on else 54)
        if sec == 'bike':
            for q, d, x, w in ((0, 1.35, 0, 92), (1.5, 1.35, 0, 82), (3, .9, 7, 82)): bs.n(T(b, q), d * SP, lo + x, w)
            dr.n(T(b), .2, 36, 100); dr.n(T(b, 1.5), .2, 36, 84); dr.n(T(b, 3), .2, 36, 88)
            for q in (1, 3): dr.n(T(b, q), .2, 38 if k >= 4 else 37, 74 + 2 * k)
            for i in range(16): dr.n(T(b, i * .25), .1, 42, [62, 26, 44, 30][i % 4] + (12 if i in (0, 6, 12) else 0))
            if k % 4 == 3: [dr.n(T(b, 2.5 + j * .25), .2, m, 70 + 6 * j) for j, m in enumerate((38, 38, 48, 48, 45, 45))]
            if k >= 4: [v2.n(T(b), 4.02 * SP, m, 58) for m in v[:3]]
        if sec == 'pre' or (sec == 'rest' and k >= 4):   # ため：だんだん細かく、最後の1.5拍だけ全員が息をすう
            kk = k if sec == 'pre' else k - 4; last = kk == 3; N = 2.5 if last else 4
            for m in v[:3]: v2.n(T(b), N * SP, m, 60 + 8 * kk); ch.n(T(b), N * SP, m + 12 * (m < 62), 60 + 8 * kk)
            hn.n(T(b), N * SP, v[1], 60 + 8 * kk); st = .5 if kk < 2 else .25
            for i in range(int(N / st)): dr.n(T(b, i * st), .1, 38, 34 + 14 * kk + (12 if i * st % 1 == 0 else 0) + (10 * i * st / N))
            for q in range(int(N + .5)): dr.n(T(b, q), .2, 36, 84 + 5 * kk); bs.n(T(b, q), .9 * SP if q < 2 or not last else .45 * SP, lo, 78 + 5 * kk)
            for i in range(int(N * 2)): ost.n(T(b, i * .5), .3 * SP, v[[0, 1, 2, 3, 2, 1, 2, 3][i]] + 12, 58 + 8 * kk)
            if kk >= 2: tm.n(T(b), 1.5 * SP, lo if lo >= 36 else lo + 12, 84 + 10 * (kk == 3)); [tk.n(T(b, q), .8 * SP, 45, 70 + 8 * q) for q in ((1, 2) if last else (1, 2, 3))]
            if last: fx.n(T(b + 1) - 1.6, 'swish', 1.3)   # すう息
        if run:
            for i in range(8):   # 走る足：とまらない8分
                on = i in (0, 3, 6); lh.n(T(b, i * .5), .45 * SP, (low if low > 40 else low + 12) if on else v[[0, 1, 2, 0, 2, 1, 0, 2][i]], 82 if on else 62)
                bs.n(T(b, i * .5), .46 * SP, lo + (12 if i == 7 else 7 if i == 5 and c not in ('A/C#', 'D/F#') else 0), 96 if i % 2 == 0 else 80)
            for i in range(16): ost.n(T(b, i * .25), .2 * SP, v[(i * 3) % 4] + 12, 74 if i % 4 == 0 else 52) if i % 2 == 0 or big else None
            for m in v[:3]: v2.n(T(b), 4.02 * SP, m, 76)
            for q in range(4): dr.n(T(b, q), .2, 36, 108 if q % 2 == 0 else 92)
            dr.n(T(b, 2.5), .2, 36, 84); [dr.n(T(b, q), .2, 38, 106) for q in (1, 3)]; [dr.n(T(b, q), .2, 39, 74) for q in (1, 3) if big or k >= 8]
            for i in range(8): dr.n(T(b, i * .5), .1, 46 if i % 2 and (k >= 8 or big) else 42, 62 if i % 2 else 72)
            for i in range(16): dr.n(T(b, i * .25), .1, 54, [40, 18, 32, 20][i % 4]) if k >= 8 or big else None
            if k % 4 == 3: [dr.n(T(b, 3 + j * .25), .2, m, 86 + 6 * j) for j, m in enumerate((48, 48, 45, 43))]
            if k % 8 == 0: dr.n(T(b), 2.5, 49, 100); tm.n(T(b), 2, lo if lo >= 36 else lo + 12, 100)
            elif k % 4 == 0: dr.n(T(b), 2, 57, 78)
            if big or k >= 8: [ch.n(T(b), 4 * SP, m + 12 * (m < 62), 76) for m in v[:3]]
            if big: [tk.n(T(b, q), .8 * SP, 45, w) for q, w in ((0, 100), (1.5, 82), (3, 88))]
            hn.n(T(b), 3.95 * SP, (HORN[k] if k < 14 else v[1] - tr) + tr, 82 if big else 72)
            if k in (7, 15): [br.n(T(b, q), d * SP, m + tr, 92) for m0 in (0, -5) for q, d, m in ((2, .4, 69 + m0), (2.5, .4, 69 + m0), (3, .9, 76 + m0))] if k == 7 else None
        for a, z in [(T(b, .06), T(b + 1, -.05))]: pf.ped(a, z)
    # はじめ：3つの音だけ
    for b, q, d, m in [(0, 0, 1.5, 74), (0, 1.5, 1.5, 81), (0, 3, 5, 79), (2, 0, 1.5, 74), (2, 1.5, 1.5, 83), (2, 3, 5, 81)]: pf.n(T(b, q), d * SP, m, 86)
    sing(M_SWIM, 4, pf, 70); sing(M_SWIM[4:], 8, vc, 78, -12, 1.02); sing(M_SWIM[:4], 4, vc, 60, -12, 1.02)
    sing(M_BIKE, 12, fl, 92); sing(M_BIKE, 12, pf, 72, -12); sing(M_BIKE[4:], 16, v1, 72, 0, 1.0)
    sing(M_PRE, 20, v1, 88, 0, 1.0); sing(M_PRE, 20, pf, 80); sing(M_PRE, 20, vc, 80, -12, 1.0)
    sing(M_RUN, 24, v1, 104, 0, 1.0); sing(M_RUN, 24, pf, 92); sing(M_RUN[8:15], 32, v1, 84, -12, 1.0); sing(M_RUN[8:15], 32, tp, 84, -12); sing(M_RUN[8:15], 32, pf, 76, 12)
    for q, d, m in [(0, 1.5, 62), (1.5, 1.5, 69), (3, .95, 67)]: tp.n(T(39, q), d * SP, m, 98); br.n(T(39, q), d * SP, m, 88)   # サビの最後、金管が3つの音で返事
    sing(M_REST[:4], 40, pf, 64); sing(M_REST[:4], 40, vc, 70, -12, 1.02); sing(M_REST[4:], 44, pf, 82); sing(M_REST[4:], 44, v1, 90, 0, 1.0); sing(M_REST[4:], 44, tp, 76, -12)
    sing(M_END, 48, v1, 112, 2, 1.0); sing(M_END, 48, pf, 98, 2); sing(M_END, 48, v1, 90, -10, 1.0); sing(M_END, 48, tp, 96, -10); sing(M_END, 48, fl, 88, 14); sing(M_END[:17], 48, pf, 80, 14)
    for q, w in ((0, 118), (.5, 0), (1.5, 100), (3, 112)):   # 最後の止め
        if w: [br.n(T(65, q), .4 * SP, m, w) for m in (59, 64, 68, 71)]; dr.n(T(65, q), .2, 36, w); dr.n(T(65, q), .2, 38, w); tk.n(T(65, q), .8 * SP, 45, w); bs.n(T(65, q), .45 * SP, 40, w)
    dr.n(T(65), 2.5, 49, 104); dr.n(T(66), 3, 49, 108); tm.n(T(66), 2, 40, 106); dr.n(T(66), .3, 36, 110)
    if listen:   # 聞く用の終わり：3つの音をホ長調で言って、ひとつ高いホへ
        for q, d, m in ((0, 1.5, 76), (1.5, 1.5, 83), (3, 1, 81)): pf.n(T(66, q), d * SP, m, 74)
        for m in (52, 59, 64, 68, 76, 88): pf.n(T(67), 8 * SP, m, 76)
        for m in (40, 52, 59, 64, 68): v2.n(T(66), 9 * SP, m, 70)
        v2.swell(T(66), T(69), 105, 40); bs.n(T(66), 7 * SP, 40, 84)
    else:   # くり返し用：ホ長調の余韻から、しずかにニ長調の頭へもどる
        for m in (52, 59, 64, 68): v2.n(T(66), 4 * SP, m, 66)
        for b, q, d, m in [(66, 0, 1.5, 76), (66, 1.5, 1.5, 83), (66, 3, 5, 79), (68, 0, 1.5, 74), (68, 1.5, 1.5, 81), (68, 3, 1, 79), (69, 0, 4, 76)]: pf.n(T(b, q), d * SP, m, 84)
        for b, c in ((67, 'Cmaj9'), (68, 'Gmaj9'), (69, 'Asus')): [v2.n(T(b), 4.03 * SP, m, 56) for m in C[c][1][:3]]
        v2.swell(T(66), T(70), 105, 50)
    v2.swell(T(8), T(12), 50, 90); v2.swell(T(12), T(13), 90, 100); v2.swell(T(20), T(23), 80, 122); v2.swell(T(44), T(47), 70, 124); vc.swell(T(4), T(6), 60, 105); ch.swell(T(20), T(23), 60, 118); ch.swell(T(44), T(47), 60, 122)
    v1.swell(T(16), T(20), 70, 110); v1.swell(T(20), T(24), 95, 122); v1.swell(T(44), T(48), 80, 125)
    for b in (4, 12, 24, 48, 56, 66): fx.n(T(b) - 1.6, 'swish', 1.1 if b in (24, 48) else .6)
    parts = [pf, lh, v1, v2, vc, ost, hn, tp, br, ch, fl, mb, gt, bs, tm, dr, tk, pad, arp, sub, wat, fx]
    return parts, T(68) + 3 if listen else T(70)


if __name__ == '__main__':
    for k in sys.argv[1:] or ['loop', 'listen']:
        parts, sec = song(k == 'listen'); name = 'main' if k == 'loop' else 'main_full'
        x = mix(name, parts, sec + (5 if k == 'loop' else 2), (2.0, 6000), .4); np.save(f'{W}/out/{name}.npy', x.astype(np.float32))
        finish(name, x, sec if k == 'loop' else sec + 2, k == 'loop', -15, MARK, 128)
