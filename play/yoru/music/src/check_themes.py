"""3つのメロディを数字で確かめる：重ねた時のぶつかり、平行5度・8度、息つぎ、音域、よく知られた形、音の大きさ"""
import itertools, numpy as np, soundfile as sf, pyloudnorm as pl, themes as S, band
from scipy.signal import resample_poly
G = np.arange(0, 32, .5); at = {}
for w, L in S.VOICE.items():
    N = [(b * 4 + q, d, m) for b, X in enumerate(L) for q, d, m in X]; at[w] = [next((m for t, d, m in N if t <= g < t + d), None) for g in G]
    assert all(a[0] + a[1] <= b[0] for a, b in zip(N, N[1:])), '2音が重なる'
    gap = [a[0] + a[1] for a, b in zip(N, N[1:] + [(32, 0, 0)]) if b[0] - a[0] - a[1] >= .5]; iv = list(np.diff([n[2] for n in N])); print(w, '音域', min(n[2] for n in N), max(n[2] for n in N) + 2, '息つぎの拍', gap, '最長の続き', max(np.diff([0] + gap)), '「5度上がって4つおりる」', any(iv[i:i + 4] in ([7, -2, -1, -2],) for i in range(len(iv))))
for a, b in itertools.combinations(at, 2):
    bad = []; par = []; uni = 0
    for i, g in enumerate(G):
        x, y = at[a][i], at[b][i]
        if x is None or y is None: continue
        s = abs(x - y) % 12; uni += s == 0
        if s in (1, 11): bad.append((g, x, y))
        if i and g % 1 == 0 and None not in (at[a][i - 2], at[b][i - 2]) and x != at[a][i - 2] and y != at[b][i - 2] and s in (0, 7) and abs(at[a][i - 2] - at[b][i - 2]) % 12 == s and np.sign(x - at[a][i - 2]) == np.sign(y - at[b][i - 2]): par.append(g)
    print(a, b, '半音のぶつかり', bad, '平行', par, f'同じ音 {uni}/64')
m = pl.Meter(44100)
for k in [*S.VOICE, 'three']:
    try: y = sf.read(f'{band.W}/out/song-{k}-listen.wav')[0]
    except Exception: continue
    print(k, '秒', round(len(y) / 44100, 1), 'LUFS', round(m.integrated_loudness(y), 1), '真のピーク', round(20 * np.log10(np.abs(resample_poly(y, 4, 1, axis=0)).max()), 1), [round(m.integrated_loudness(y[int(a * 2.4 * 44100):int(b * 2.4 * 44100)]), 1) for a, b in ((0, 4), (4, 12), (12, 20), (20, 28), (28, 36))] if k == 'three' else '')
