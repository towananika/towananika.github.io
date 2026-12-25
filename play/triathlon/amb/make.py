"""環境の音を作る。使い方： RAW=録音のフォルダ W=作業 python3 make.py  （RAW に <Freesoundの番号>.mp3。番号は README.md）
録音から、始まりと終わりの大きさがそろう所を切り、終わりを頭に重ねて、つなぎ目のない繰り返しにする。頭の0.05秒に目じるし、0.5秒から中身（music.js と同じ約束）"""
import os, json, subprocess, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import butter, sosfilt, sosfiltfilt
SR = 44100; RAW = os.environ['RAW']; W = os.environ.get('W', '/tmp'); HERE = os.path.dirname(os.path.abspath(__file__)); X = 3   # X＝重ねる秒
SET = {  # 名前: 番号, 秒, 下を切るHz, 大きさLUFS, ステレオ, kbps, 探す範囲
 'sea': (578524, 28, 50, -24, 2, 80, (2, 170)), 'grass': (351609, 24, 140, -28, 2, 72, (1, 56)), 'fire': (588401, 22, 120, -30, 1, 56, (75, 112)), 'rain': (572267, 18, 80, -25, 2, 80, (2, 90)),
 'drip': (628404, 22, 200, -29, 2, 64, (2, 100)), 'night': (425425, 16, 150, -32, 2, 64, (12, 118)), 'birds': (440807, 26, 700, -30, 2, 64, (3, 66))}
db = lambda x: 10 * np.log10(np.mean(x ** 2) + 1e-12)


def load(i):
    p = f'{W}/{i}.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{RAW}/{i}.mp3', '-ac', '2', '-ar', str(SR), p], check=True); return sf.read(p)[0]


def write(n, y, kbps, ch):
    y = y[:, :1] * .5 + y[:, 1:] * .5 if ch == 1 else y; head = np.zeros((SR // 2, y.shape[1])); k = np.arange(88); head[2205 + k] = (.8 * np.exp(-k / 12))[:, None]
    sf.write(f'{W}/{n}.wav', np.concatenate([head, y]), SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/{n}.wav', '-b:a', f'{kbps}k', '-map_metadata', '-1', f'{HERE}/{n}.mp3'], check=True)


def loop(n):
    i, sec, hp, lufs, ch, kbps, (a, b) = SET[n]; x = sosfiltfilt(butter(2, hp, 'high', fs=SR, output='sos'), load(i), axis=0); N = sec * SR; best = None
    for t in np.arange(a, min(b, len(x) / SR) - sec - X, .5):
        s = int(t * SR); w = x[s:s + N + X * SR]; e = np.array([db(w[k * SR // 2:(k + 2) * SR // 2]) for k in range(2 * (sec + X) - 1)])
        c = abs(db(w[:X * SR]) - db(w[N:])) + (0 if n == 'sea' else .6 * (e.max() - np.median(e))) + .3 * e.std()   # 端の大きさの差と、とびぬけた音をさける
        if best is None or c < best[0]: best = (c, t, w)
    c, t, w = best; f = np.linspace(0, np.pi / 2, X * SR)[:, None]; y = w[:N].copy(); y[:X * SR] = y[:X * SR] * np.sin(f) + w[N:] * np.cos(f)
    y *= 10 ** ((lufs - pl.Meter(SR).integrated_loudness(y)) / 20); pk = np.abs(y).max(); lim = .7
    y = np.where(np.abs(y) > lim * .7, np.sign(y) * (lim * .7 + lim * .3 * np.tanh((np.abs(y) - lim * .7) / (lim * .3))), y)
    write(n, np.concatenate([y, y[:int(.6 * SR)]]), kbps, ch); print(n, '始まり', t, '秒 点', round(c, 1), 'ピーク', round(pk, 2), 'つなぎ目', np.abs(y[0] - y[-1]).max().round(4)); return sec


def taps():
    """木を打つ音：1回ずつに切り、大きさをそろえて 0.7 秒おきにならべる"""
    x = sosfilt(butter(2, 90, 'high', fs=SR, output='sos'), load(204946), axis=0); m = np.abs(x).max(1); H = SR // 100; e = m[:len(m) // H * H].reshape(-1, H).max(1); on = []
    for k in np.argsort(-e):
        if all(abs(k - j) > 30 for j in on) and k > 5 and k + 60 < len(e): on.append(int(k))
        if len(on) == 6: break
    out = []
    for k in sorted(on):
        s = k * H - 400; w = x[s:s + int(.6 * SR)].copy(); w[:200] *= np.linspace(0, 1, 200)[:, None]; w *= np.exp(-np.maximum(0, np.arange(len(w)) / SR - .15) * 9)[:, None]; w[-2000:] *= np.linspace(1, 0, 2000)[:, None]; out += [w / np.abs(w).max() * .6, np.zeros((int(.1 * SR), 2))]
    write('taps', np.concatenate(out), 64, 1); print('taps', len(on))


if __name__ == '__main__':
    T = {n: loop(n) for n in SET}; taps()
    if os.environ.get('LAMP'):   # 灯がともる時の短い音楽（music/src の道具で作った物）
        y = sf.read(os.environ['LAMP'])[0]; write('lamp', y * .8, 96, 2)
    print(T, '合計KB', sum(os.path.getsize(f'{HERE}/{f}') for f in os.listdir(HERE) if f.endswith('.mp3')) // 1024)
