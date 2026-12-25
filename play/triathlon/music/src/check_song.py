"""主題歌を数字で確かめる：音域、息つぎ、重なりのぶつかり、和音とのぶつかり、サビの3案の比べ、音の大きさ"""
import itertools, numpy as np, soundfile as sf, pyloudnorm as pl, song as S, band
LIM = {'nagi': (57, 72), 'ren': (60, 76), 'kaya': (59, 74)}; vo = S.vocal(); N = {w: sorted((b * 4 + q, d, m) for b, q, d, m, *_ in L) for w, L in vo.items()}
for w, L in N.items():
    assert all(a[0] + a[1] <= b[0] + 1e-9 for a, b in zip(L, L[1:])), w; run = 0; best = 0; st = L[0][0]
    for a, b in zip(L, L[1:]): st = b[0] if b[0] - a[0] - a[1] >= .5 else st; best = max(best, b[0] + b[1] - st)
    ms = [m for *_, m in L]; print(w, '音域', min(ms), max(ms), LIM[w], '範囲内' if LIM[w][0] <= min(ms) and max(ms) <= LIM[w][1] else '×', '息つぎなしの最長', round(best * S.SP, 1), '秒', '最大の跳躍', max(abs(a[2] - b[2]) for a, b in zip(L, L[1:]) if b[0] - a[0] - a[1] < .5))
for a, b in itertools.combinations(N, 2): print(a, b, '半音のぶつかり(半拍以上)', [(x[0], x[2], y[2]) for x in N[a] for y in N[b] if abs(x[2] - y[2]) % 12 in (1, 11) and min(x[0] + x[1], y[0] + y[1]) - max(x[0], y[0]) >= .5])
bad = [(w, t, m, c) for w, L in N.items() for t, d, m in L for c in [(lambda k: k[int(t % 4 // (4 // len(k)))])(S.PROG[int(t // 4)].split('|'))] if d >= 1 and any((m - v) % 12 in (1,) for v in S.C[c][1])]; print('長い音が和音の半音上', bad)
for k, (p, q) in S.CAND.items(): x = [int(i) for i in (p + ' ' + q).split()]; iv = np.diff(x); print('案', k, '幅', max(x) - min(x), '最高音の位置', f'{x.index(max(x)) + 1}/{len(x)}', '最大の跳躍', abs(iv).max(), 'ド→ソ→ファ', x[:3] == [60, 67, 65], '度数', [(i - 60) % 12 for i in x])
for f in ('chorus_guide', 'chorus_back', 'full_guide', 'full_back'):
    try: y = sf.read(f'{band.W}/out/song-song_{f}-listen.wav')[0]
    except Exception: continue
    m = pl.Meter(44100); bar = lambda a, b: round(m.integrated_loudness(y[int(a * 4 * S.SP * 44100):int(b * 4 * S.SP * 44100)]), 1); print(f, round(len(y) / 44100, 1), '秒 LUFS', round(m.integrated_loudness(y), 1), 'ピーク', round(20 * np.log10(abs(y).max()), 1), [bar(*p) for p in ((0, 4), (4, 12), (12, 20), (22, 30), (30, 38), (38, 39), (39, 47), (47, 55))] if 'full' in f else '')
