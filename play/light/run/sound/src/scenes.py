"""光の駅伝の場面の曲（2026-12-25 本人「いいBGMも作ろう。もう作ってあるものも参考すること」）
walk＝町を歩く、wear＝着がえ、wish＝願いが叶う。節は、いままでの曲から聞きとったもの：
A＝レースの曲（川ぞい）の節、B＝タイトル（夜）の節。使い方： python3 scenes.py [walk|wear|wish]"""
import sys, random
from band import *
# (拍, 長さ, 音) ホ長調
A = [[(0, 1.5, 71), (1.5, 1.5, 76), (3, 1, 80)], [(0, 2, 78), (2, 1, 81), (3, 1, 78)], [(0, 1.5, 76), (1.5, .5, 78), (2, 1, 80), (3, 1, 85)], [(0, 1.5, 85), (1.5, .5, 83), (2, 2, 81)],
     [(0, 1, 81), (1, .5, 80), (1.5, .5, 78), (2, 1, 76), (3, 1, 85)], [(0, 2, 83), (2, 1, 81), (3, 1, 75)], [(0, 1.5, 76), (1.5, .5, 78), (2, 1, 80), (3, 1, 78)], [(0, 3, 76)]]
B = [[(0, 2, 80), (2, .5, 81), (2.5, .5, 80), (3, 1, 76)], [(0, 3, 71), (3, 1, 76)], [(0, 1.5, 81), (1.5, .5, 80), (2, 1, 78), (3, 1, 73)], [(0, 3, 76)],
     [(0, 2.5, 80), (2.5, .5, 81), (3, 1, 83)], [(0, 3, 80), (3, 1, 76)], [(0, 1, 75), (1, 1, 76), (2, 2, 80)], [(0, 4, 78)]]
# 和音：低音, 上の音4つ（ホ長調）
C = {'E': (40, [59, 64, 66, 68]), 'B/D#': (39, [59, 63, 66, 71]), 'C#m7': (37, [59, 64, 68, 71]), 'Amaj7': (33, [61, 64, 68, 71]), 'F#m7': (42, [57, 61, 64, 69]), 'Bsus': (35, [57, 61, 64, 66]), 'B7': (35, [57, 63, 66, 69]),
     'E/G#': (44, [59, 64, 66, 71]), 'A6': (33, [61, 64, 66, 69]), 'G#m7': (44, [59, 63, 66, 71]), 'E6': (40, [59, 61, 64, 68]), 'Am6': (33, [60, 64, 66, 69]), 'D9': (38, [60, 64, 66, 69]), 'Dsus': (38, [57, 60, 62, 67])}
CA = ['E', 'B/D#', 'C#m7', 'Amaj7', 'F#m7', 'B7', 'A6', 'E6']; CB = ['Amaj7', 'E/G#', 'F#m7', 'Bsus', 'Amaj7', 'G#m7', 'C#m7', 'Bsus']
MARK = sf.read(f'{W}/out/mark.wav')[0]


def walk():   # 町を歩く：♩=88、28小節。歩く速さ。はじめはギターだけ、節はピアノ→クラリネット→フルート。すき間を多く
    sp = 60 / 88; r = random.Random(8); T = lambda b, q=0: (b * 4 + q) * sp
    gt = Part('gt', 24, -5, -.25, .35, 7000); pf = Part('pf', 'piano', 0, .05, .45); cl = Part('cl', 71, -0.5, .2, .55, 5000); fl = Part('fl', 73, .5, .25, .7, 7000); bs = Part('bs', 32, -5, 0, .08, 1400)
    st = Part('st', 48, -11, -.05, .8, 3600, 160, .03); vb = Part('vb', 11, -10, .4, .8); pz = Part('pz', 45, -13, .3, .5); h = Hits(-15)
    prog = ['E', 'Amaj7', 'E', 'Bsus'] + CA + CB + CA[2:6] + ['Amaj7', 'Am6', 'E', 'Bsus']
    for b, c in enumerate(prog):
        lo, v = C[c]; full = 4 <= b < 26
        gt.n(T(b), 3.6 * sp, lo + 12 if lo < 40 else lo, 58)
        for i, k in enumerate([1, 2, 3, 2, 1, 3, 2]):
            if i in (3, 6) and r.random() < .35: continue
            gt.n(T(b, .5 + i * .5), 1.6 * sp, v[k], (50 if i % 2 else 43) + r.randint(-4, 4))
        if b >= 4: bs.n(T(b), 1.7 * sp, lo if lo >= 33 else lo + 12, 66); bs.n(T(b, 2.5), 1.2 * sp, (lo + 7 if lo < 40 else lo - 5), 52)
        if b >= 8:
            for m in v[:3]: st.n(T(b), 4.05 * sp, m, 50)
        if 12 <= b < 26:
            for q in (1, 3): pz.n(T(b, q), .4 * sp, v[1], 46); pz.n(T(b, q), .4 * sp, v[3], 44)
        for q in range(8):
            if b >= 2: h.n(T(b, q * .5), 'shake', (.9 if q % 4 == 2 else .5 if q % 2 == 0 else .32) * (.6 if b < 4 or b >= 26 else 1), .3)
        if full: h.n(T(b), 'kick', 1.5); h.n(T(b, 2.5), 'kick', .8)
        if full and b >= 8: h.n(T(b, 1), 'brush', .7, -.2); h.n(T(b, 3), 'brush', .8, -.2)
        if (b % 2 == 1 or b < 4) and b != 25:   # 灯がともるような、ひとつぶ
            q = r.choice([1.5, 2.5, 3]); m = r.choice(v[1:]) + 12; vb.n(T(b, q), 2 * sp, m, 44); vb.n(T(b, q + .5), 2 * sp, m + (5 if (m + 5) % 12 in (4, 6, 8, 11, 1) else 7), 38)
    for i, L in enumerate(A):
        for q, d, m in L: pf.n(T(4 + i, q), d * sp, m, 62 + (4 if q == 0 else 0)); 
        pf.ped(T(4 + i, .06), T(5 + i, -.04)); pf.n(T(4 + i), 3 * sp, C[CA[i]][1][0] - 12 * (C[CA[i]][1][0] > 62), 40)
    for i, L in enumerate(B):
        for q, d, m in L: cl.n(T(12 + i, q), d * .97 * sp, m - 12, 66)
        for q, d, m in (L[-1:] if i % 2 else []): pf.n(T(12 + i, 1.5), 2 * sp, m + 7 - 12 * (m > 78), 44)
    cl.swell(T(12), T(14), 88, 112); cl.swell(T(16), T(18), 95, 122); cl.swell(T(19), T(20), 118, 80)
    for i, L in enumerate(A[2:4] + A[4:6]):   # 帰り：節のうしろ半分だけをフルートで、ピアノがひとことずつ答える
        for q, d, m in (L if i % 2 == 0 else L[:2]): fl.n(T(20 + i, q), d * .96 * sp, m - (12 if i == 9 else 0), 62)
    for b, q, d, m in [(24, 0, 1.5, 80), (24, 1.5, .5, 78), (24, 2, 2, 76), (25, 0, 1.5, 78), (25, 1.5, .5, 76), (25, 2, 2, 72), (26, 0, 4, 71)]: pf.n(T(b, q), d * sp, m, 54)
    pf.ped(T(24), T(25, -.05)); pf.ped(T(25), T(26, -.05)); pf.ped(T(26), T(28, -.1))
    sec = T(28); finish('walk', mix('walk', [gt, pf, cl, fl, bs, st, vb, pz, h], sec + 5, (1.9, 5200), .42), sec, 1, -20.5, MARK)


def wear():   # 着がえ：♩=112、はねる、20小節。イ長調。つまむ弦と木の音、クラリネットが鏡の前でくるっと回る
    sp = 60 / 112; r = random.Random(4); K = -7
    def T(b, q=0): f = q % 1; return (b * 4 + q + (.12 if abs(f - .5) < .01 else 0)) * sp   # うら拍を少しおそく
    pz = Part('pz', 45, -7, -.25, .35); mb = Part('mb', 12, -7, .3, .3); cl = Part('cl', 71, 0, .1, .4, 6000); gl = Part('gl', 9, -7, .35, .6); bs = Part('bs', 32, -5, 0, .05, 1800); pf = Part('pf', 'piano', -6, -.1, .3); fl = Part('fl', 73, -1, -.2, .5, 8000); h = Hits(-13)
    prog = ['E', 'F#m7', 'E/G#', 'B7'] + CA + CB[:4] + ['Amaj7', 'G#m7', 'F#m7', 'B7']
    for b, c in enumerate(prog):
        lo, v = C[c]; lo = lo + K + (12 if lo + K < 31 else 0); v = [m + K + 12 for m in v]; nx = C[prog[(b + 1) % 20]][0] + K; nx += 12 if nx < 31 else 0
        if b != 3: bs.n(T(b), .8 * sp, lo, 78); bs.n(T(b, 2), .8 * sp, lo + 7 if lo < 38 else lo - 5, 70)
        if b % 2 and b != 3: bs.n(T(b, 3.5), .4 * sp, nx + (1 if nx < lo else -1), 60)
        for q in (1, 2.5, 3) if b % 2 == 0 else (1, 3):
            if b == 3: break
            for m in v[1:]: pz.n(T(b, q), .3 * sp, m - 12 if m > 66 else m, 60 + 5 * (q == 2.5))
        if b >= 4:
            for i, q in enumerate((0, .5, 1.5, 2, 3, 3.5)):
                if r.random() < .85: mb.n(T(b, q), .4 * sp, v[[0, 2, 1, 3, 2, 1][i]], 50 + 8 * (q in (0, 1.5)))
        if b != 3:
            h.n(T(b), 'kick', 1.6); h.n(T(b, 2), 'kick', 1.0)
            for q in (1, 3): h.n(T(b, q), 'snap', .9, .15)
            if b >= 4: [h.n(T(b, q * .5), 'shake', .6 if q % 2 else .35, -.3) for q in range(8)]
    # はじめの3小節：節の頭の「ソ・ド・ミ」だけが、かくれんぼ
    for b, ins, up in ((0, mb, 12), (1, gl, 24), (2, mb, 12)):
        for j, m in enumerate((71, 76, 80) if b != 1 else (73, 76, 81)): ins.n(T(b, 1.5 + j * .5), .4 * sp, m + K + up - (12 if ins is mb and b == 0 else 0), 66)
    for j, m in enumerate((59, 63, 66, 69, 71, 75, 78, 81)): pf.n(T(3, j * .25), .3 * sp, m + K + 12, 50 + 3 * j)   # くるっ
    pf.ped(T(3), T(3, 2.6)); gl.n(T(3, 2), 1.5 * sp, 83 + K + 12, 60); h.n(T(3, 2), 'snap', 1.1, -.2); h.n(T(3, 3), 'snap', 1, .2)
    # 節A：クラリネットが短く切って歌い、鉄琴が後ろで返事
    cut = [[(0, .5, 71), (.5, .5, 71), (1.5, 1, 76), (3, .6, 80)], [(0, 1.3, 78), (1.5, .4, 80), (2, .5, 81), (3, .6, 78)], [(0, .5, 76), (.5, .5, 76), (1.5, .5, 78), (2, .6, 80), (3, .6, 85)], [(0, 1.3, 85), (1.5, .5, 83), (2, 1.5, 81)],
           [(0, .5, 81), (.5, .5, 80), (1.5, .5, 78), (2, .6, 76), (3, .6, 85)], [(0, 1.3, 83), (1.5, .4, 81), (2, .5, 78), (3, .6, 75)], [(0, .5, 76), (.5, .5, 78), (1.5, .5, 80), (2, .6, 78), (3, .6, 75)], [(0, 1.5, 76)]]
    for i, L in enumerate(cut):
        for q, d, m in L: cl.n(T(4 + i, q), d * .9 * sp, m + K, 78)
        if i % 2: a, z = [(80, 85), (81, 78), (78, 83), (83, 88)][i // 2]; gl.n(T(4 + i, 3), .4 * sp, a + K + 12, 54); gl.n(T(4 + i, 3.5), .8 * sp, z + K + 12, 58)
    for j, m in enumerate((71, 76, 80)): mb.n(T(11, 2 + j * .5), .5 * sp, m + K + 12, 66)
    # 節B：フルートとピアノ。鏡を見て、少しだけ考える
    for i, L in enumerate(B):
        L = [(0, 1, 75), (1, .5, 76), (1.5, .5, 78), (2, 1, 80)] if i == 6 else [(0, 1, 78), (1.5, .5, 81), (2, .5, 80), (2.5, .5, 78), (3, .6, 75)] if i == 7 else L
        for q, d, m in L: fl.n(T(12 + i, q), d * .93 * sp, m + K + 12, 70); pf.n(T(12 + i, q), d * sp, m + K, 58)
        if i % 2 and i < 7: gl.n(T(12 + i, 2), sp, C[CB[i]][1][3] + K + 24, 50)
    sec = T(20); finish('wear', mix('wear', [pz, mb, cl, gl, bs, pf, fl, h], sec + 4, (1.3, 6000), .34), sec, 1, -19.5, MARK)


def wish():   # 願いが叶う：1回で終わる。オルゴール1つ → ピアノ → 弦 → ト長調にひらいて全員 → またオルゴール
    G = 3; bpm = [80, 72] + [78, 80] + [82, 76] + [84, 84, 85, 85, 84, 82, 76, 66] + [60, 50]; at = [0]
    for x in bpm: at.append(at[-1] + 240 / x)
    T = lambda b, q=0: at[b] + (at[b + 1] - at[b]) * q / 4 if b < len(bpm) else at[-1] + q * 1.2; D = lambda b, q, d: T(b + int((q + d) // 4), (q + d) % 4) - T(b, q)
    mb = Part('mb', 10, -3, .1, .8); pf = Part('pf', 'piano', -3, 0, .45); v1 = Part('v1', 48, 0, -.3, .6, 9000, 180, .02); lo = Part('lo', 48, -6, .3, .6, 5000, None, .02); vc = Part('vc', 42, -6, .25, .5, 5000); hn = Part('hn', 60, -6, -.15, .7, 5000)
    ch = Part('ch', 52, -6, 0, .9, 6000, 200, .03); hp = Part('hp', 46, -9, .35, .6); tb = Part('tb', 14, -12, -.35, .8); tm = Part('tm', 47, -10, .1, .5); gl = Part('gl', 9, -11, .4, .8); bs = Part('bs', 43, -6, .1, .3, 2500); h = Hits(-13, .5)
    for b, q, d, m in [(0, 0, 1.5, 83), (0, 1.5, 1.5, 88), (0, 3, 1, 92), (1, 0, 3, 90)]: mb.n(T(b, q), D(b, q, d), m, 62)
    mb.n(T(1, 2), 1.5, 83, 44)
    for i in range(2):   # ピアノの独り言に、弦がそっと入る
        b, c = 2 + i, C[CA[i]]; pf.ped(T(b, .05), T(b + 1) - .05)
        for q, d, m in A[i]: pf.n(T(b, q), D(b, q, d), m, 62 + 6 * i)
        pf.n(T(b), 2, c[0], 50 + 2 * i)
        for j, k in enumerate([0, 1, 2, 3, 2, 1, 2]): pf.n(T(b, .5 + j * .5), .8, c[1][k] - 12 * (c[1][k] > 69), 38 + 2 * i)
        for m in c[1][:3]: lo.n(T(b), D(b, 0, 4), m, 48 + 8 * i)
        if i: vc.n(T(b), D(b, 0, 4), c[0] + 12, 56)
    lo.swell(T(2), T(4), 60, 100)
    for b, c, L in [(4, 'F#m7', A[4]), (5, 'Dsus', [(0, 1.5, 81), (1.5, .5, 83), (2, 1, 84), (3, 1, 86)])]:   # のぼる。D7 でト長調へ
        for q, d, m in L: v1.n(T(b, q), D(b, q, d) * 1.02, m, 80); pf.n(T(b, q), D(b, q, d), m, 70)
        for m in C[c][1][:3]: lo.n(T(b), D(b, 0, 4), m, 72); hn.n(T(b), D(b, 0, 4), m, 58)
        bs.n(T(b), D(b, 0, 4), C[c][0], 74); pf.n(T(b), 2, C[c][0], 66); pf.ped(T(b, .05), T(b + 1) - .05)
    for p in (lo, v1, hn): p.swell(T(4), T(6) - .05, 84, 127)
    t, n = T(5, 1), 0
    while t < T(6) - .04: tm.n(t, .1, 38, 34 + 56 * (t - T(5, 1)) / (T(6) - T(5, 1))); t += .085
    h.n(T(6) - 1.6, 'swish', 1.0)
    for j, m in enumerate([50, 55, 57, 60, 62, 67, 69, 72, 74, 79, 81, 84, 86, 91]): hp.n(T(5, 2) + j * (T(6) - T(5, 2)) / 14, 1, m, 50 + 3 * j)
    CL = ['E', 'B/D#', 'C#m7', 'Amaj7', 'F#m7', 'B7', 'A6', 'E']
    for i, c in enumerate(CL):
        b = 6 + i; low, v = C[c]; low += G; v = [m + G for m in v]; f = [1, .97, 1, 1.05, 1.04, 1, .86, .72][i]; L = A[i] if i < 7 else [(0, 4, 76)]
        for q, d, m in L:
            v1.n(T(b, q), D(b, q, d) * 1.02, m + G, 100 * f); v1.n(T(b, q), D(b, q, d) * 1.02, m + G - 12, 90 * f); pf.n(T(b, q), D(b, q, d), m + G, 88 * f); pf.n(T(b, q), D(b, q, d), m + G + 12, 78 * f)
            if q in (0, 2) or d >= 1: gl.n(T(b, q), 1, m + G + 12, 62 * f)
        for m in v[:3]: lo.n(T(b), D(b, 0, 4), m, 86 * f); ch.n(T(b), D(b, 0, 4), m + 12 * (m < 64), 84 * f)
        vc.n(T(b), D(b, 0, 2), low + 12, 86 * f); vc.n(T(b, 2), D(b, 2, 2), low + 12 + (7 if low < 40 else 0), 80 * f)
        bs.n(T(b), D(b, 0, 4), low if low >= 28 else low + 12, 90 * f); pf.n(T(b), 2.5, low, 84 * f); pf.n(T(b), 2.5, low - 12 if low >= 40 else low + 12, 76 * f); pf.ped(T(b, .05), T(b + 1) - .05)
        hn.n(T(b), D(b, 0, 2.5), v[2], 82 * f); hn.n(T(b, 2.5), D(b, 2.5, 1.5), v[1], 76 * f)
        for j in range(8): hp.n(T(b, j * .5), 1, ([v[0], v[1], v[2], v[3]] * 2)[j] + 12 * (j > 3), 56 * f)
        if i in (0, 2, 4): tm.n(T(b), 1.5, 43 if i == 0 else 38, 88 * f)
        if i in (0, 4): tb.n(T(b), 4, 74 if i == 0 else 76, 78); h.n(T(b), 'kick', 2)
    h.n(T(10) - 1.6, 'swish', .7); v1.swell(T(6), T(7), 112, 124); v1.swell(T(11), T(14), 124, 66); lo.swell(T(6), T(7), 112, 120); lo.swell(T(11), T(14), 118, 56); ch.swell(T(6), T(9), 90, 124); ch.swell(T(11), T(14), 118, 50); hn.swell(T(6), T(7), 105, 118); hn.swell(T(11), T(14), 112, 50)
    # 終わり：またオルゴール1つ。ト長調のまま
    for m in (55, 62, 67): lo.n(T(14), D(14, 0, 4) + D(15, 0, 3), m, 52)
    lo.swell(T(14, .2), T(15, 3), 60, 24)
    for b, q, d, m in [(14, 0, 1.5, 74), (14, 1.5, 1.5, 79), (14, 3, 1, 83), (15, 0, 1, 81), (15, 1, 3, 79)]: mb.n(T(b, q), 1.5, m + 12, 56)
    pf.n(T(15, 1), 4, 43, 40); pf.n(T(15, 1), 4, 50, 38); pf.n(T(15, 1), 4, 91, 36); pf.ped(T(15, .9), T(15) + 7.5)
    sec = round(at[-1] + 3.6, 3); print('climax at', round(T(6), 2)); finish('wish', mix('wish', [mb, pf, v1, lo, vc, hn, ch, hp, tb, tm, gl, bs, h], sec + 1, (2.8, 6000), .5), sec, 0, -18, MARK)


if __name__ == '__main__':
    for k in sys.argv[1:] or ['walk', 'wear', 'wish']: {'walk': walk, 'wear': wear, 'wish': wish}[k]()
