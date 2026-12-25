# 走る・こぐ時の息：本物の息（CC0）から、1人ずつの息を作る。python air.py <work> <だれ>
# もと（<work> に置く）：freesound の 245596（吸う）・202271（はく）。どちらも FSD50K の CC0。声のまざる所は使わない
import sys, os, json, subprocess, numpy as np
from scipy.signal import resample, butter, sosfiltfilt
SR = 24000; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE)
IN = [(1.28, 1.53), (2.42, 2.68), (3.15, 3.42), (3.42, 3.66)]; EX = [(2.14, 2.95), (3.88, 4.62), (5.16, 5.86), (7.74, 8.36)]
# k＝のどの大きさ（大きいほど高い）、tin・tex＝吸う・はく長さ（秒）、air＝高い音の量、pace＝1回の長さ（秒、いちばん苦しい時）
WHO = {'nagi': dict(k=1.08, tin=.40, tex=.56, air=0, pace=1.25),  # 泳ぐ人。ゆっくり深い
       'ren': dict(k=1.17, tin=.32, tex=.44, air=2, pace=1.0),  # 小さい体。速い
       'kaya': dict(k=1.12, tin=.34, tex=.48, air=1, pace=1.12)}  # 走る人。みだれない
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', '1', '-af', 'highpass=f=180', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
def one(x, inn, g, T):
    k = g['k'] if not inn else 1 + (g['k'] - 1.13) * .7; x = resample(x, int(len(x) / k)); s = butter(2, [500 if inn else 250, 9000], 'band', fs=SR, output='sos'); y = sosfiltfilt(s, x); y = y + sosfiltfilt(butter(2, 2500, 'high', fs=SR, output='sos'), y) * (10 ** ((g['air'] + (0 if inn else 5)) / 20) - 1)
    n = int(T * SR); w = 960; h = w // 2; win = np.hanning(w + 1)[:w]; o = np.zeros(n + w); N = np.zeros(n + w); r = np.random.default_rng(3)  # 高さを変えずに、長さだけ合わせる
    for p in range(0, n, h): q = int(np.clip(p / n * (len(y) - w) + r.integers(-120, 120), 0, len(y) - w - 1)); o[p:p + w] += y[q:q + w] * win; N[p:p + w] += win
    z = o[:n] / np.maximum(N[:n], .3); a = int((.06 if inn else .035) * SR); b = int((.05 if inn else .55 * T) * SR); z[:a] *= np.sin(np.linspace(0, np.pi / 2, a)); z[-b:] *= np.cos(np.linspace(0, np.pi / 2, b)) ** 1.5; return z * ((.045 if inn else .06) / np.sqrt((z ** 2).mean()))
work, who = sys.argv[1:3]; g = WHO[who]; A, B = load(f'{work}/245596.wav'), load(f'{work}/202271.wav'); parts = [np.zeros(int(.05 * SR))]; p = .05; D = {'in': [], 'ex': []}
for kind, src, cuts, T in (('in', A, IN, g['tin']), ('ex', B, EX, g['tex'])):
    for a, b in cuts: y = one(src[int(a * SR):int(b * SR)], kind == 'in', g, T); D[kind].append([round(p, 3), round(T + .03, 3)]); parts += [y, np.zeros(int(.12 * SR))]; p += (len(y) + int(.12 * SR)) / SR
x = np.tanh(np.concatenate(parts) / .5) * .5; os.makedirs(f'{OUT}/{who}', exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '56k', f'{OUT}/{who}/air.mp3'], input=x.astype('<f4').tobytes(), check=True)
F = f'{OUT}/lines.json'; J = json.load(open(F)) if os.path.exists(F) else {}; J.setdefault(who, {})['air'] = {'file': f'{who}/air.mp3', 'pace': g['pace'], **D}; json.dump(J, open(F, 'w'), ensure_ascii=False, indent=1); print(who, round(p, 2), '秒', os.path.getsize(f'{OUT}/{who}/air.mp3') // 1024, 'KB', 'peak', round(float(abs(x).max()), 2))
