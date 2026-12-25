# 歌声を作る（歌詞なしの「ラ」）。話し声の声の元から録った短い「らー」を、譜面の高さと長さに合わせて組み直す。歌手の声・歌で学習した道具は使わない
#   python sing.py make  <score.json> <だれ> <出す.wav> [bank.json]   歌だけ（響きなし、1拍目＝0秒）
#   python sing.py mix   <score.json> <だれ>=<歌.wav>,… <出す.mp3> [曲.mp3]   息つぎと響きを足す。曲があれば重ねる
#   python sing.py three <score.json> <three.json>        最後の曲で3人が歌う譜面を作る
#   python sing.py check <score.json> <だれ> <見る.wav>   高さ（1音ごとの中央）と、出だしのずれを測る
# score.json は { bpm, parts: { だれ: [[MIDIの高さ, 始まりの拍, 長さの拍], …] } }。要る物：pyworld, praat-parselmouth, soundfile, scipy
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); FR = .005
# 声ごと：元の音、「ら」の子音の始まり・母音の始まり、のばす所（秒）、ふるえの深さ（セント）と速さ、明るさ
SING = {'nagi': dict(ref='sing-nagi.wav', con=.90, vow=.985, hold=(1.13, 1.42), vib=32, rate=5.3, bright=0.0, pan=0),
        'ren': dict(ref='sing-ren.wav', con=.645, vow=.715, hold=(.90, 1.14), vib=24, rate=5.8, bright=-1.0, pan=-.35),
        'kaya': dict(ref='sing-kaya.wav', con=1.17, vow=1.255, hold=(1.48, 1.72), vib=28, rate=5.1, bright=0.0, pan=.35)}
BARS = {'nagi': (4, 12, 20, 28), 'ren': (12, 20, 28), 'kaya': (20, 28)}; LAST = {'nagi': 64, 'ren': 71, 'kaya': 68}  # 最後の曲（../music/src/themes.py の three）で歌いはじめる小節と、3人が同時に着く音
hz = lambda m: 440 * 2 ** ((np.asarray(m, float) - 69) / 12); ss = lambda x: (lambda x: x * x * (3 - 2 * x))(np.clip(x, 0, 1))
def smooth(x, n): k = np.hanning(n + 2)[1:-1]; k /= k.sum(); return np.convolve(np.pad(x, n, 'edge'), k, 'same')[n:-n]

def make(score, who, out, bank=None):  # bank＝音節の表（bank.json）。歌詞は譜面の5つ目に、1音に1音節で書く。なければ「ラ」
    import pyworld as pw; from scipy.ndimage import gaussian_filter1d
    V = SING[who]; N = json.load(open(score)); b = 60 / N['bpm']; notes = [(m, s * b, d * b) for m, s, d, *_ in N['parts'][who]]; force = [q[3] if len(q) > 3 else 1 for q in N['parts'][who]]; rng = np.random.default_rng(sum(map(ord, who)))
    notes = [(m, max(0, s + float(np.clip(rng.normal(0, .007), -.014, .014))), d) for m, s, d in notes]  # 人の歌のように、ほんの少しだけ前後する
    def load_ref(U):  # 元の音を分け、のばす所の大きさをそろえる
        x, sr = sf.read(U['file'] if 'file' in U else f'{HERE}/ref/{U["ref"]}'); x = x.astype(float); f, t = pw.harvest(x, sr, f0_floor=90, f0_ceil=600); f = pw.stonemask(x, f, t, sr); E = np.log(pw.cheaptrick(x, f, t, sr)); A = pw.d4c(x, f, t, sr)
        E = gaussian_filter1d(E, 1.5 if not bank else .8, axis=0); fr = np.arange(E.shape[1]) * sr / 2 / (E.shape[1] - 1); lo, hi = (int(v / FR) for v in U['hold']); g = E[:, (fr > 200) & (fr < 4000)].mean(1); E[lo:hi] -= (g[lo:hi] - g[lo:hi].mean())[:, None]
        if bank: E -= np.log(np.exp(E[lo:hi]).sum(1).mean())  # 音節どうしの大きさをそろえる
        return E, A, f > 0, fr, sr
    words = [q[4] for q in N['parts'][who]] if bank else [None] * len(notes); B = json.load(open(bank))[who] if bank else {None: V}
    if bank: B = {k: {**u, 'con': max(u['con'], u['vow'] - .13)} for k, u in B.items()}  # 長い子音は、前の音をつぶさないように短くする
    R = {k: load_ref(B[k]) for k in dict.fromkeys(words)}; off = {}; z = 0
    for k in R: off[k] = z; z += len(R[k][0])
    E, A, VO = (np.concatenate([R[k][c] for k in R]) for c in (0, 1, 2)); fr, sr = next(iter(R.values()))[3:]; joint = []; said = np.ones(int((max(s + d for _, s, d in notes) + 1.2) / FR), bool); lead_of = [B[k]['vow'] - B[k]['con'] for k in words]
    n = int((max(s + d for _, s, d in notes) + 1.2) / FR); T = np.arange(n) * FR; P = np.zeros(n); G = np.zeros(n); IX = np.zeros(n); vib = np.zeros(n); air = np.zeros(n); on = np.zeros(n, bool); walk = np.cumsum(.55 + .25 * smooth(rng.standard_normal(n), 60) * 6)
    over = np.zeros(n)
    for i, (m, s, d) in enumerate(notes):
        rest = .28 if bank else .05; first = i == 0 or s - (notes[i - 1][1] + notes[i - 1][2]) > rest; last = i == len(notes) - 1 or notes[i + 1][1] - s - d > rest; stop = bank and not last and notes[i + 1][1] - s - d > .06;  # stop＝小さい「っ」。息をつがずに、音だけ止める
        U = B[words[i]]; lead = lead_of[i]; lo, hi = (int(v / FR) for v in U['hold']); a = max(0, int((s - lead) / FR)); z = min(n, int((s + d + (.16 if last else 0)) / FR)) if last else int((notes[i + 1][1] - lead_of[i + 1]) / FR)
        q = slice(a, z); tt = T[q] - s; on[q] = True; P[q] = m; over[q] = .22 if d > .4 else .05
        k = U['vow'] / FR + tt / FR; w = hi - lo - 1; g = lo + np.abs((walk[q] - walk[a] + (U['hold'][0] - .02 - U['vow']) / FR) % (2 * w) - w); u = ss((tt - (U['hold'][0] - U['vow'] - .06)) / .08); IX[q] = off[words[i]] + np.where(u >= 1, g, k.clip(0, hi - 1) * (1 - u) + g * u); joint.append(a)  # 子音は元の速さ、そのあとは、のばす所を行き来する
        if bank: c = tt < min(.05, U['hold'][0] - U['vow']); said[q] = np.where(c, VO[off[words[i]] + np.clip(k, 0, hi - 1).astype(int)], True)  # 息だけの子音は、声を出さない
        vib[q] = V['vib'] * rng.uniform(.75, 1.2) * ss((tt - rng.uniform(.26, .42)) / .45) * ss((d + .2 - tt) / .3) * min(1, d / .8)
        if first: P[q] -= (.9 if d > .4 else .4) * (1 - ss((tt + lead) / .16))  # 歌い出しは、少し下から入る
        hump = .82 + .18 * np.sin(np.pi * np.clip(tt / d, 0, 1) ** .8); G[q] = hump * (1 if d > .8 else .88) * (1 + .012 * (m - 65)) * force[i] * rng.uniform(.94, 1.04)
        if first: G[q] *= ss((tt + lead) / .07); air[q] = .6 * (1 - ss((tt + lead) / .22))  # 息まじりで入る
        if stop: G[q] *= 1 - ss((tt - (z * FR - s - .16)) / .04)
        if last: r = ss((tt - d + .16) / .32); G[q] *= 1 - r; air[q] = np.maximum(air[q], r)
        if last: P[q] -= .25 * r
    ed = np.where(on, P, np.nan); c = ~np.isnan(ed); ed = np.interp(T, T[c], ed[c]); near, wide = smooth(ed, 19), smooth(ed, 47); ed = near + smooth(over, 9) * (near - wide);  # 音が変わる時、行きすぎてからもどる
    drift = smooth(rng.standard_normal(n), 80) * 35 + smooth(rng.standard_normal(n), 9) * 5
    wave = np.sin(2 * np.pi * np.cumsum(V['rate'] * (1 + .5 * smooth(rng.standard_normal(n), 100))) * FR); F = hz(ed + (vib * wave + drift) / 100); G = smooth(G, 7) * (1 + .0016 * vib * wave + .12 * smooth(rng.standard_normal(n), 40))  # 高さがゆれると、大きさも少しゆれる
    i0 = np.floor(IX).astype(int); w = (IX - i0)[:, None]; i1 = np.minimum(i0 + 1, len(E) - 1); SP = E[i0] * (1 - w) + E[i1] * w; AP = A[i0] * (1 - w) + A[i1] * w
    if bank:  # 音節のつなぎ目を、なめらかにつなぐ
        for a in joint[1:]:
            w0, w1 = max(1, a - 5), min(n - 1, a + 3); w = ss(np.linspace(0, 1, w1 - w0))[:, None]
            if on[w0] and on[w1]: SP[w0:w1] = SP[w0 - 1] * (1 - w) + SP[w1] * w; AP[w0:w1] = AP[w0 - 1] * (1 - w) + AP[w1] * w
    loud = G / max(G.max(), 1e-9); tilt = np.clip(np.log2(np.maximum(fr, 60) / 800), 0, 3.5); SP = SP + (np.log(10) / 10) * ((V['bright'] - 4.5 * (1 - loud))[:, None] * tilt)  # 弱い所は、やわらかい音になる
    AP = np.clip(AP + (.04 + air)[:, None] * .35 * np.clip(fr / 4000, 0, 1), 1e-5, 1); F = np.where(on & said, F, 0)
    y = pw.synthesize(F.astype(float).copy(order='C'), np.exp(SP).copy(order='C'), AP.copy(order='C'), sr); g = np.interp(np.arange(len(y)) / sr, T, G * on); y = y * g; y *= .5 / np.abs(y).max(); sf.write(out, y, sr); print(out, round(len(y) / sr, 1), '秒')

def check(score, who, wav):
    import parselmouth as pm
    N = json.load(open(score)); b = 60 / N['bpm']; s0 = pm.Sound(wav); p = s0.to_pitch_ac(.005, 120, very_accurate=True, pitch_ceiling=900); f = p.selected_array['frequency']; t = p.xs(); x, sr = sf.read(wav); C = []; D = []
    e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, 'same')); prev = -9
    for m, s, d, *_ in N['parts'][who]:
        s *= b; d *= b; q = f[(t > s + .3 * d) & (t < s + .9 * d) & (f > 0)]; c = 1200 * np.log2(np.median(q) / hz(m)); C.append(c if c == c else 0)
        j = np.arange(int(max(0, s - .15) * sr), int((s + .2) * sr)); top = e[int((s + .1) * sr):int((s + .3) * sr)].mean(); r = j[e[j] > top * .5]; low = j[np.argmin(e[j[: int(.17 * sr)]])]; r = r[r > low]; D.append((r[0] / sr - s) * 1000)
    C, D = np.array(C), np.array(D); print('高さのずれ（セント）', np.round(C).astype(int).tolist(), '最大', round(np.abs(C).max())); print('出だしのずれ（ミリ秒）', np.round(D).astype(int).tolist(), '最大', round(np.abs(D).max()))
def load(f, ch):
    import subprocess; return np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-ar', '44100', '-ac', str(ch), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).astype(float)
def breathe(score, who, wav):  # 歌に息つぎを足す。響きのもとも返す
    from scipy.signal import butter, sosfilt
    sr = 44100; N = json.load(open(score)); b = 60 / N['bpm']; J = json.load(open(f'{HERE}/../lines.json'))[who]['air']; B = load(f'{HERE}/../{J["file"]}', 1)[:, 0]; x = load(wav, 1)[:, 0]; x = np.concatenate([x, np.zeros(2 * sr)]); end = -9; k = 0
    for m, s, d, *_ in N['parts'][who]:
        if s - end > .4: q, L = J['in'][k % 4]; k += 1; g = B[int(q * sr):int((q + L) * sr)]; at = int((s * b - .13 - L) * sr); g = g * .05 / (np.abs(g).max() + 1e-9); g = g[max(0, -at):]; x[max(0, at):max(0, at) + len(g)] += g  # 息つぎ
        end = s + d
    rng = np.random.default_rng(3); n = int(1.9 * sr); t = np.arange(n) / sr; ir = rng.standard_normal((n, 2)) * (10 ** (-3 * t / 1.7) * ss(t / .02))[:, None]; ir = sosfilt(butter(2, [250, 5200], 'band', fs=sr, output='sos'), ir, axis=0); ir = np.concatenate([np.zeros((int(.022 * sr), 2)), ir]); ir /= np.sqrt((ir ** 2).sum(0))
    return x, ir
N_words = lambda f: [q for P in json.load(open(f))['parts'].values() for q in P]
def mix(score, wavs, out, band=None):  # wavs は「だれ=歌.wav」をコンマで並べる
    import subprocess; from scipy.signal import fftconvolve; sr = 44100; W = [w.split('=') for w in wavs.split(',')]; S = []
    for who, f in W: x, ir = breathe(score, who, f); a = (SING[who]['pan'] if len(W) > 1 else 0) * np.pi / 4 + np.pi / 4; S.append((x, np.cos(a) * 2 ** .5, np.sin(a) * 2 ** .5))
    y = np.zeros((max(len(x) for x, _, _ in S), 2))
    for x, l, r in S: y[:len(x)] += np.stack([x * l, x * r], 1); w = np.stack([fftconvolve(x, ir[:, c])[:len(x)] for c in (0, 1)], 1); y[:len(x)] += .3 * w
    if band:  # 曲は、歌の2倍弱の小ささを目安に、場面ごとにゆっくり合わせる
        M = load(band, 2); n = max(len(M), len(y)); y = np.pad(y, ((0, n - len(y)), (0, 0))); M = np.pad(M, ((0, n - len(M)), (0, 0))); h = sr // 10; e = lambda a: np.sqrt(np.add.reduceat((a ** 2).mean(1), np.arange(0, n, h))); ev, em = smooth(e(y), 41), smooth(e(M), 41)
        on = ev > .15 * ev.max(); g = np.clip(.8 * ev / (em + 1e-6), 0, None); base = np.median(g[on]); g = np.where(on, np.clip(g, .6 * base, (2.4 if len(W) > 1 and any(len(q) > 4 for q in N_words(score)) else 1.25) * base), base); g = smooth(g, 31); y = y + M * np.interp(np.arange(n), np.arange(len(g)) * h, g)[:, None]
    y *= .84 / np.abs(y).max(); y[-sr // 2:] *= np.linspace(1, 0, sr // 2)[:, None]; subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-', '-b:a', '128k', out], input=y.astype('<f4').tobytes(), check=True); print(out, round(len(y) / sr, 1), '秒')
def three(score, out):  # 1人の夜の譜面から、最後の曲で3人が歌う譜面を作る。くり返すたびに少し強く、後半は2半音上がる
    N = json.load(open(score)); K = {4: (0, .8), 12: (0, .86), 20: (0, .92), 28: (2, 1)}
    P = {w: [[m + K[b][0], b * 4 + s, d, K[b][1]] for b in BARS[w] for m, s, d in N['parts'][w]] + [[LAST[w], 144, 6, .95]] for w in N['parts']}; json.dump(dict(bpm=N['bpm'], parts=P), open(out, 'w'))
{'three': three, 'make': make, 'mix': mix, 'check': check}[sys.argv[1]](*sys.argv[2:])
