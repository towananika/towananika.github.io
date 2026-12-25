# 歌声を作る（歌詞なしの「ラ」）。話し声の声の元から録った短い「らー」を、譜面の高さと長さに合わせて組み直す。歌手の声・歌で学習した道具は使わない
#   python sing.py make  <score.json> <だれ> <出す.wav>   歌だけ（響きなし、1拍目＝0秒）
#   python sing.py mix   <score.json> <だれ> <歌.wav> <出す.mp3> [曲.mp3]   息つぎと響きを足す。曲があれば重ねる
#   python sing.py check <score.json> <だれ> <見る.wav>   高さ（1音ごとの中央）と、出だしのずれを測る
# score.json は { bpm, parts: { だれ: [[MIDIの高さ, 始まりの拍, 長さの拍], …] } }。要る物：pyworld, praat-parselmouth, soundfile, scipy
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); FR = .005
# 声ごと：元の音、「ら」の子音の始まり・母音の始まり、のばす所（秒）、ふるえの深さ（セント）と速さ、明るさ
SING = {'nagi': dict(ref='sing-nagi.wav', con=.90, vow=.985, hold=(1.13, 1.42), vib=32, rate=5.3, bright=0.0)}
hz = lambda m: 440 * 2 ** ((np.asarray(m, float) - 69) / 12); ss = lambda x: (lambda x: x * x * (3 - 2 * x))(np.clip(x, 0, 1))
def smooth(x, n): k = np.hanning(n + 2)[1:-1]; k /= k.sum(); return np.convolve(np.pad(x, n, 'edge'), k, 'same')[n:-n]

def make(score, who, out):
    import pyworld as pw; from scipy.ndimage import gaussian_filter1d
    V = SING[who]; N = json.load(open(score)); b = 60 / N['bpm']; notes = [(m, s * b, d * b) for m, s, d in N['parts'][who]]; rng = np.random.default_rng(7)
    x, sr = sf.read(f'{HERE}/ref/{V["ref"]}'); x = x.astype(float); f, t = pw.harvest(x, sr, f0_floor=90, f0_ceil=600); f = pw.stonemask(x, f, t, sr); E = np.log(pw.cheaptrick(x, f, t, sr)); A = pw.d4c(x, f, t, sr)
    E = gaussian_filter1d(E, 1.5, axis=0); fr = np.arange(E.shape[1]) * sr / 2 / (E.shape[1] - 1); lo, hi = (int(v / FR) for v in V['hold']); mid = E[lo:hi].mean(0); lead = V['vow'] - V['con']
    gain = E[:, (fr > 200) & (fr < 4000)].mean(1); E[lo:hi] -= (gain[lo:hi] - gain[lo:hi].mean())[:, None]  # のばす所の大きさをそろえる
    n = int((max(s + d for _, s, d in notes) + 1.2) / FR); T = np.arange(n) * FR; P = np.zeros(n); G = np.zeros(n); IX = np.zeros(n); vib = np.zeros(n); air = np.zeros(n); on = np.zeros(n, bool); walk = np.cumsum(.55 + .25 * smooth(rng.standard_normal(n), 60) * 6)
    for i, (m, s, d) in enumerate(notes):
        first = i == 0 or s - (notes[i - 1][1] + notes[i - 1][2]) > .05; last = i == len(notes) - 1 or notes[i + 1][1] - s - d > .05; a = max(0, int((s - lead) / FR)); z = min(n, int((s + d + (.16 if last else 0)) / FR)) if last else int((notes[i + 1][1] - lead) / FR)
        q = slice(a, z); tt = T[q] - s; on[q] = True; P[q] = m
        k = V['vow'] / FR + tt / FR; w = hi - lo - 1; g = lo + np.abs((walk[q] - walk[a] + (V['hold'][0] - .02 - V['vow']) / FR) % (2 * w) - w); u = ss((tt - (V['hold'][0] - V['vow'] - .06)) / .08); IX[q] = k.clip(0, hi - 1) * (1 - u) + g * u  # 子音は元の速さ、そのあとは、のばす所を行き来する
        vib[q] = V['vib'] * ss((tt - .32) / .45) * ss((d + .2 - tt) / .3) * min(1, d / .8)
        if first: P[q] -= .9 * (1 - ss((tt + lead) / .16))  # 歌い出しは、少し下から入る
        hump = .82 + .18 * np.sin(np.pi * np.clip(tt / d, 0, 1) ** .8); G[q] = hump * (1 if d > .8 else .88) * (1 + .012 * (m - 65))
        if first: G[q] *= ss((tt + lead) / .07)
        if last: r = ss((tt - d + .16) / .32); G[q] *= 1 - r; air[q] = r
        if last: P[q] -= .25 * r
    ed = np.where(on, P, np.nan); c = ~np.isnan(ed); ed = np.interp(T, T[c], ed[c]); ed = smooth(ed, 19); drift = smooth(rng.standard_normal(n), 80) * 35 + smooth(rng.standard_normal(n), 9) * 5
    F = hz(ed + (vib * np.sin(2 * np.pi * np.cumsum(V['rate'] * (1 + .5 * smooth(rng.standard_normal(n), 100))) * FR) + drift) / 100); G = smooth(G, 7)
    i0 = np.floor(IX).astype(int); w = (IX - i0)[:, None]; i1 = np.minimum(i0 + 1, len(E) - 1); SP = E[i0] * (1 - w) + E[i1] * w; AP = A[i0] * (1 - w) + A[i1] * w
    loud = G / max(G.max(), 1e-9); tilt = np.clip(np.log2(np.maximum(fr, 60) / 800), 0, 3.5); SP = SP + (np.log(10) / 10) * ((V['bright'] - 4.5 * (1 - loud))[:, None] * tilt)  # 弱い所は、やわらかい音になる
    AP = np.clip(AP + air[:, None] * .35 * np.clip(fr / 4000, 0, 1), 1e-5, 1); F = np.where(on, F, 0)
    y = pw.synthesize(F.astype(float).copy(order='C'), np.exp(SP).copy(order='C'), AP.copy(order='C'), sr); g = np.interp(np.arange(len(y)) / sr, T, G * on); y = y * g; y *= .5 / np.abs(y).max(); sf.write(out, y, sr); print(out, round(len(y) / sr, 1), '秒')

def check(score, who, wav):
    import parselmouth as pm
    N = json.load(open(score)); b = 60 / N['bpm']; s0 = pm.Sound(wav); p = s0.to_pitch_ac(.005, 120, very_accurate=True, pitch_ceiling=900); f = p.selected_array['frequency']; t = p.xs(); x, sr = sf.read(wav); C = []; D = []
    e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, 'same')); prev = -9
    for m, s, d in N['parts'][who]:
        s *= b; d *= b; q = f[(t > s + .3 * d) & (t < s + .9 * d) & (f > 0)]; c = 1200 * np.log2(np.median(q) / hz(m)); C.append(c)
        j = np.arange(int(max(0, s - .15) * sr), int((s + .2) * sr)); top = e[int((s + .1) * sr):int((s + .3) * sr)].mean(); r = j[e[j] > top * .5]; low = j[np.argmin(e[j[: int(.17 * sr)]])]; r = r[r > low]; D.append((r[0] / sr - s) * 1000)
    C, D = np.array(C), np.array(D); print('高さのずれ（セント）', np.round(C).astype(int).tolist(), '最大', round(np.abs(C).max())); print('出だしのずれ（ミリ秒）', np.round(D).astype(int).tolist(), '最大', round(np.abs(D).max()))
def mix(score, who, wav, out, band=None):
    import subprocess; from scipy.signal import fftconvolve, butter, sosfilt
    load = lambda f, ch: np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-ar', '44100', '-ac', str(ch), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).astype(float)
    sr = 44100; N = json.load(open(score)); b = 60 / N['bpm']; J = json.load(open(f'{HERE}/../lines.json'))[who]['air']; B = load(f'{HERE}/../{J["file"]}', 1)[:, 0]; x = load(wav, 1)[:, 0]; x = np.concatenate([x, np.zeros(2 * sr)]); end = -9; k = 0
    for m, s, d in N['parts'][who]:
        if s - end > .4: q, L = J['in'][k % 4]; k += 1; g = B[int(q * sr):int((q + L) * sr)]; at = int((s * b - .13 - L) * sr); g = g * .05 / (np.abs(g).max() + 1e-9); g = g[max(0, -at):]; x[max(0, at):max(0, at) + len(g)] += g  # 息つぎ
        end = s + d
    rng = np.random.default_rng(3); n = int(1.9 * sr); t = np.arange(n) / sr; ir = rng.standard_normal((n, 2)) * (10 ** (-3 * t / 1.7) * ss(t / .02))[:, None]; ir = sosfilt(butter(2, [250, 5200], 'band', fs=sr, output='sos'), ir, axis=0); ir = np.concatenate([np.zeros((int(.022 * sr), 2)), ir]); ir /= np.sqrt((ir ** 2).sum(0))
    y = np.stack([x, x], 1); w = np.stack([fftconvolve(x, ir[:, c])[:len(x)] for c in (0, 1)], 1); y = y + .3 * w
    if band: M = load(band, 2); n = max(len(M), len(y)); y = np.pad(y, ((0, n - len(y)), (0, 0))); M = np.pad(M, ((0, n - len(M)), (0, 0))); r = lambda a: np.sqrt((a[np.abs(a).max(1) > .01] ** 2).mean()); y = y + M * r(y) / r(M) * .8
    y *= .84 / np.abs(y).max(); y[-sr // 2:] *= np.linspace(1, 0, sr // 2)[:, None]; subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-', '-b:a', '128k', out], input=y.astype('<f4').tobytes(), check=True); print(out, round(len(y) / sr, 1), '秒')
{'make': make, 'mix': mix, 'check': check}[sys.argv[1]](*sys.argv[2:])
