"""メインテーマを数字で確かめる：半音のぶつかり、くり返しのつなぎ目、場面ごとの大きさ、高さの帯、旋律の聞こえやすさ、スマホの小さなスピーカー、音の高さ、よく知られた形とのかさなり"""
import sys, collections, numpy as np, soundfile as sf, pyloudnorm as pl, main_theme as M, band
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import resample_poly, welch, butter, sosfilt
W, SR = band.W, 44100; N = 'C C# D D# E F F# G G# A A# B'.split(); nm = lambda m: N[m % 12] + str(m // 12 - 1); BAR = 4 * M.SP
parts, sec = M.song(False); notes = []
for p in parts:
    if p.name in ('hits', 'wat', 'arp', 'dr', 'tk', 'tm'): continue
    if isinstance(p, band.Synth): notes += [(t, t + d, m, p.name) for t, d, k, m, v, _ in p.ev if k in ('pad', 'sub')]; continue
    on = {}
    for t, o, e in sorted(p.ev, key=lambda e: (e[0], e[1])):
        if e[0] == 'n':
            if e[2]: on[e[1]] = t
            elif e[1] in on: notes.append((on.pop(e[1]), t, e[1], p.name))
c = collections.Counter()
for i, a in enumerate(notes):
    for b in notes[i + 1:]:
        ov = min(a[1], b[1]) - max(a[0], b[0]); lo, hi = sorted((a, b), key=lambda n: n[2])
        if ov > .4 and hi[2] - lo[2] in (1, 13): c[(int((max(a[0], b[0]) + .05) / BAR), nm(lo[2]), lo[3], nm(hi[2]), hi[3])] += ov
print('半音のぶつかり（0.4秒より長い）', len(c)); [print('  ', k, round(v, 1)) for k, v in sorted(c.items())]
y = sf.read(f'{W}/out/song-main.wav')[0]; z = int(.5 * SR); n = round(sec * SR); L = y[z:z + n]
j = np.concatenate([L[-2000:], L[:2000]]); print('つなぎ目の段差', np.abs(L[0] - L[-1]).max().round(4), '近くの最大', np.abs(np.diff(j, axis=0)).max().round(4))
print('真のピーク dB', round(20 * np.log10(np.abs(resample_poly(L, 4, 1, axis=0)).max()), 2), '左右の似かた', np.corrcoef(L.T)[0, 1].round(2), '無音の最長秒', round(max((len(s) for s in ''.join('1' if v < 1e-3 else '0' for v in np.abs(L).max(1)[:len(L) // 441 * 441].reshape(-1, 441).max(1)).split('0')), default=0) * .01, 2))
m = pl.Meter(SR); s = sorted(M.S.items(), key=lambda k: k[1]); st = {}
def stem(p):
    x = p.render('main', sec + 5); l = m.integrated_loudness(x); return p.name, x * 10 ** ((p.gain - 24 - l) / 20)
with ThreadPoolExecutor(4) as ex: st = dict(ex.map(stem, parts))
tot = sum(st.values()); ph = lambda x: sosfilt(butter(4, [400, 8000], 'band', fs=SR, output='sos'), x.mean(1)); mel = {'intro': ['pf'], 'swim': ['pf', 'vc'], 'bike': ['fl', 'pf', 'v1'], 'pre': ['v1', 'pf', 'vc'], 'run': ['v1', 'pf', 'tp'], 'rest': ['pf', 'vc', 'v1', 'tp'], 'end': ['v1', 'pf', 'tp', 'fl'], 'out': ['pf']}
for (k, a), (_, b) in zip(s, s[1:]):
    i, e = int(a * BAR * SR), int(b * BAR * SR); q = tot[i:e]; me = sum(st[u] for u in mel[k])[i:e]; r = lambda x: 10 * np.log10((x ** 2).mean() + 1e-12)
    F, P = welch(L[i:e].mean(1), SR, nperseg=8192); E = np.array([P[(F >= u) & (F < v)].sum() for u, v in ((30, 120), (120, 500), (500, 2000), (2000, 8000), (8000, 16000))])
    top = sorted(((r(ph(x[i:e])), u) for u, x in st.items()), reverse=True)[:5]
    print(f'{k:5} LUFS {m.integrated_loudness(L[i:e]):.1f}  旋律−伴奏 {r(ph(me)) - r(ph(q - me)):+.1f}dB  帯 {(10 * np.log10(E / E.sum())).round(0).astype(int).tolist()}  大きい順', ' '.join(f'{u}{v:.0f}' for v, u in top))
o = []
for p in parts:   # 楽譜どおりの高さで鳴っているか：いちばん長い単音のまわり
    if not isinstance(p, band.Part) or p.name in ('dr', 'tk'): continue
    nn = [(e - t, t, q) for t, e, q, u in notes if u == p.name]
    if not nn: continue
    d, t, q = max(nn); x = st[p.name][int((t + .05) * SR):int((t + .05 + min(d, .8)) * SR)].mean(1); z2 = 1 << 17; F = np.abs(np.fft.rfft(x * np.hanning(len(x)), z2)); hz = 440 * 2 ** ((q - 69) / 12); g = lambda f: F[int(f * .985 * z2 / SR):int(f * 1.015 * z2 / SR) + 1].max(); o.append(f'{p.name}:{20 * np.log10(g(hz / 2) / F.max() + 1e-9):.0f}/{20 * np.log10(g(hz) / F.max() + 1e-9):.0f}')
print('下のオクターブ/書いた音 dB', *o)
for nme, X in (('泳ぐ', M.M_SWIM), ('こぐ', M.M_BIKE), ('ため', M.M_PRE), ('走る', M.M_RUN), ('息つぎ', M.M_REST), ('最後', M.M_END)):
    q = [b for l in X for _, _, b in l]; iv = [b - a for a, b in zip(q, q[1:])]; bad = [i for i in range(len(iv) - 3) if iv[i:i + 4] in ([7, -2, -1, -2], [7, -2, -2, -1])]; print(nme, '音域', nm(min(q)), nm(max(q)), '「5度上がって4つおりる」形', bad or 'なし')
