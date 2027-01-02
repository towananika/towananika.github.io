# 録った音節（<音節の置き場>/<だれ>/<音節>-<回>.wav）から、子音の始まり・母音の始まり・のばす所を計算し、bank.json を作る
#   python bank.py <音節の置き場> <だれ> <bank.json>
import sys, os, json, glob, numpy as np, soundfile as sf, parselmouth as pm
D, who, out = sys.argv[1:]; J = json.load(open(out)) if os.path.exists(out) else {}; R = {}
for f in sorted(glob.glob(f'{D}/{who}/*.wav')):
    k = os.path.basename(f).split('-')[0]; x, sr = sf.read(f); h = sr // 200; s = pm.Sound(f); P = s.to_pitch_ac(.005, 90, pitch_ceiling=600); n = len(x) // h - 3
    e = np.array([10 * np.log10((x[i * h:i * h + 2 * h] ** 2).mean() + 1e-10) for i in range(n)]); f0 = np.nan_to_num([P.get_value_at_time((i + 1) * .005) for i in range(n)]); C = s.to_mfcc(12, .015, .005).to_array(); C = C[1:, :]
    on = e > e.max() - 34; i = 0
    while i < n - 60:  # 音のかたまりごとに
        if not on[i:i + 4].all(): i += 1; continue
        j = i
        while j < n and on[j:j + 6].any(): j += 1
        if j - i >= 50:
            a = i; best = None; lim = min(j - 8, i + 120)
            v = next((q for q in range(a, lim) if (f0[q:q + 6] > 0).all() and e[q] > e[a:lim + 20].max() - 8), None)
            if v is not None:
                for q in range(v + 10, lim - 24):
                    w = slice(q, q + 32)
                    if w.stop > j or (f0[w] <= 0).any() or w.stop >= C.shape[1]: continue
                    c = 1200 * np.std(np.log2(f0[w])) / 20 + C[:, w].std(1).mean() / 12 + e[w].std() / 2 + abs(np.log2(f0[w].mean() / 270)) * 3 + (e.max() - e[w].mean()) / 8
                    if best is None or c < best[0]: best = (c, q)
            if best and v - a < 90: a = max(a, v - 40); R.setdefault(k, []).append((round(float(best[0]), 2), dict(file=os.path.abspath(f), con=round(a * .005, 3), vow=round(v * .005, 3), hold=[round(best[1] * .005, 3), round((best[1] + 32) * .005, 3)], _c=C[:, best[1]:best[1] + 32].mean(1))))
        i = j + 1
# 言いちがいを外す：同じ母音の音節どうしで、音色の真ん中から遠い物ほど点を悪くする
ROW = {v: s for v, s in zip('aiueo', ('あかがさざただなはばぱまやらわ', 'いきぎしじちぢにひびぴみり', 'うくぐすずつづぬふぶぷむゆる', 'えけげせぜてでねへべぺめれ', 'おこごそぞとどのほぼぽもよろを'))}
MID = {v: np.median([u['_c'] for k in R if k in s for _, u in R[k]], axis=0) for v, s in ROW.items() if any(k in s for k in R)}
for k in R:
    v = next((v for v, s in ROW.items() if k in s), None); q = []
    for c, u in R[k]:
        m = u.pop('_c')
        if v: d = {w: float(np.sqrt(((m - M) ** 2).mean())) for w, M in MID.items()}; c += d[v] / 8 + (6 if min(d, key=d.get) != v else 0)
        q.append((round(c, 2), u))
    R[k] = q
for k in 'あいうえお':  # 母音だけの音は、ゆれのない所から始める（出だしの「や」のような音を避ける）
    for _, u in R.get(k, []): w = u['hold'][0]; u['con'], u['vow'] = max(u['con'], round(w - .06, 3)), max(u['vow'], round(w - .03, 3))
J[who] = {k: min(r, key=lambda q: q[0])[1] for k, r in R.items()}; json.dump(J, open(out, 'w'), ensure_ascii=False, indent=0)
for k, r in R.items(): b = min(r, key=lambda q: q[0]); print(k, len(r), b[0], os.path.basename(b[1]['file']), '子音', round((b[1]['vow'] - b[1]['con']) * 1000))
