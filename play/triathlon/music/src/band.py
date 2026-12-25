"""「光の駅伝」の band.py（PR 1675）をもとに、トライアスロンの曲のために Synth（計算で作る電子音）を足した道具。
曲を作る道具：楽器ごとに MIDI → FluidSynth → 残響・音量をそろえて mp3。
音源は W/sf に置く：MuseScore_General.sf2（MIT）、SalamanderGrandPiano-V3+20200602.sf2（CC BY 3.0）"""
import os, random, subprocess, numpy as np, mido, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
W = os.environ.get('LIGHT_W', '/tmp/w'); SR = 44100
GM = f'{W}/sf/MuseScore_General.sf2'; PIANO = f'{W}/sf/SalamanderGrandPiano-V3+20200602.sf2'


class Part:
    """楽器1つ。時刻は秒。prog＝GM の番号（'piano' は Salamander）。gain＝主役を0とした大きさ（dB）。mix が鳴っている所の大きさを測ってそろえる"""
    def __init__(s, name, prog, gain=0, pan=0, wet=.4, low=None, high=None, hum=.007, drums=False):   # drums＝打楽器の組（10番チャンネル）
        s.drums = drums; s.name, s.prog, s.gain, s.pan, s.wet, s.low, s.high, s.hum, s.ev = name, prog, gain, pan, wet, low, high, hum, []
        s.r = random.Random(sum(map(ord, name)))
    def n(s, t, d, m, v):
        t = max(0, t + s.r.gauss(0, s.hum)); v = int(max(6, min(124, v + s.r.gauss(0, 2.5))))
        s.ev += [(t, 2, ('n', m, v)), (t + max(.05, d), 0, ('n', m, 0))]
    def ped(s, a, b): s.ev += [(a, 1, ('c', 64, 127)), (b, 0, ('c', 64, 0))]
    def swell(s, a, b, x, y):   # 強さ（CC11）をなめらかに x→y
        for i in range(13): s.ev.append((a + (b - a) * i / 12, 1, ('c', 11, int(x + (y - x) * i / 12))))
    def render(s, song, sec):
        p = f'{W}/out/{song}_{s.name}'; f = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); f.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=1000000))
        if s.prog != 'piano': tr.append(mido.Message('program_change', program=s.prog))
        last = 0
        for t, _, e in sorted(s.ev, key=lambda e: (e[0], e[1])):
            k = round(t * 1000); dt, last = k - last, k
            tr.append(mido.Message('control_change', control=e[1], value=e[2], time=dt) if e[0] == 'c' else mido.Message('note_on', note=e[1], velocity=e[2], time=dt))
        tr.append(mido.Message('control_change', control=7, value=100, time=5000))
        if s.drums:
            for q in tr:
                if not q.is_meta: q.channel = 9
        old = open(p + '.mid', 'rb').read() if os.path.exists(p + '.wav') and os.path.exists(p + '.mid') else None; f.save(p + '.mid')
        if open(p + '.mid', 'rb').read() != old: subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-r', str(SR), '-g', '.5', '-o', 'synth.dynamic-sample-loading=1', '-O', 'float', '-F', p + '.wav', PIANO if s.prog == 'piano' else GM, p + '.mid'], check=True, capture_output=True)
        x = sf.read(p + '.wav', dtype='float32')[0]; N = int(sec * SR); x = np.pad(x, ((0, max(0, N - len(x))), (0, 0)))[:N]
        if s.low: x = sosfilt(butter(2, s.low, 'low', fs=SR, output='sos'), x, axis=0)
        if s.high: x = sosfilt(butter(2, s.high, 'high', fs=SR, output='sos'), x, axis=0)
        return (x * np.array([min(1, 1 - s.pan), min(1, 1 + s.pan)])).astype(np.float32)


class Hits:
    """計算で作る小さな打楽器：shake（シェイカー）snap（指の音）brush（ブラシ）kick（やわらかい低い太鼓）swish（シンバルのふくらみ）"""
    def __init__(s, gain=-14, wet=.25): s.name, s.gain, s.wet, s.ev = 'hits', gain, wet, []
    def n(s, t, k, v, pan=0): s.ev.append((t, k, v, pan))
    def render(s, song, sec):
        r = np.random.default_rng(5); x = np.zeros((int(sec * SR), 2), np.float32)
        def nz(d, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), r.standard_normal(int(d * SR)))
        for t0, k, v, pan in s.ev:
            t0 += r.normal(0, .004)
            if k == 'shake': y = nz(.12, 5500, 12000); t = np.arange(len(y)) / SR; y = y * np.minimum(1, t / .018) * np.exp(-t * 38) * .5
            elif k == 'snap': y = nz(.2, 1500, 3800); t = np.arange(len(y)) / SR; y = y * np.exp(-t * 55) * 1.1 + np.sin(2 * np.pi * 2150 * t) * np.exp(-t * 95) * .35
            elif k == 'brush': y = nz(.3, 900, 6500); t = np.arange(len(y)) / SR; y = y * np.minimum(1, t / .01) * np.exp(-t * 17) * .5
            elif k == 'kick': t = np.arange(int(.4 * SR)) / SR; y = np.sin(2 * np.pi * (52 * t + 1.3 * (1 - np.exp(-t * 30)))) * np.exp(-t * 11) * np.minimum(1, t / .004)
            else: y = nz(3.4, 3000, 13000); t = np.arange(len(y)) / SR; y = y * np.where(t < 1.6, (t / 1.6) ** 3, np.exp(-(t - 1.6) * 2.4)) * .45   # swish の山は 1.6 秒め
            i = int(max(0, t0) * SR); n = min(len(y), len(x) - i)
            if n > 0: x[i:i + n] += (y[:n, None] * v * np.array([min(1, 1 - pan), min(1, 1 + pan)])).astype(np.float32)
        return x


class Synth:
    """計算で作る電子音。pad＝広がる和音、pluck＝はじく音、sub＝とても低い音、bub＝泡、wave＝水が寄せて引く音、call＝遠くの生きもののような声、bell＝自転車のベル"""
    def __init__(s, name, gain, wet=.5, low=None): s.name, s.gain, s.wet, s.low, s.ev = name, gain, wet, low, []
    def n(s, t, d, k, m, v=1, pan=0): s.ev.append((t, d, k, m, v, pan))
    def render(s, song, sec):
        r = np.random.default_rng(11); x = np.zeros((int(sec * SR), 2), np.float32); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
        for t0, d, k, m, v, pan in s.ev:
            rel = {'pad': 1.8, 'sub': .5, 'call': .6}.get(k, 0); t = np.arange(int((d + rel) * SR)) / SR; two = None
            if k == 'pad':   # 少しずつ高さのちがう波を左右に。上の倍音はゆっくり開いて閉じる
                f = hz(m); e = np.minimum(1, t / min(1.4, d * .45)) * np.where(t < d, 1, np.cos(np.minimum(1, (t - d) / rel) * np.pi / 2) ** 2); op = .35 + .65 * np.sin(np.pi * np.minimum(1, t / (d + rel))) ** 2; two = []
                for side in (0, 1):
                    y = np.zeros(len(t))
                    for cent in (-7, 1, 6): 
                        p = 2 * np.pi * f * 2 ** ((cent + side * 2.5) / 1200) * t + r.uniform(0, 6.28)
                        for h in range(1, 9):
                            if f * h < 7000: y += np.sin(h * p) / h ** 1.5 * (op ** (h - 1))
                    two.append(y * e * .2)
                y = np.stack(two, 1)
            elif k == 'pluck': f = hz(m); y = sum(np.sin(2 * np.pi * f * h * t) / h * np.exp(-t * (4 + 5 * h)) for h in range(1, 9) if f * h < 12000) * np.minimum(1, t / .003)
            elif k == 'sub': f = hz(m); y = (np.sin(2 * np.pi * f * t) + .22 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / .06) * np.where(t < d, 1, np.exp(-(t - d) * 9))
            elif k == 'bub': f = hz(m); y = np.sin(2 * np.pi * (f * t + f * .9 * t ** 2 / (2 * d))) * np.sin(np.pi * np.minimum(1, t / d)) ** 1.5 * np.exp(-t * 7)
            elif k == 'wave': y = sosfilt(butter(2, [180, 1500], 'band', fs=SR, output='sos'), r.standard_normal(len(t))) * np.where(t < d * .38, np.sin(np.pi / 2 * t / (d * .38)) ** 2, np.cos(np.pi / 2 * np.minimum(1, (t - d * .38) / (d * .62))) ** 2)
            elif k == 'call': f = hz(m) * 2 ** ((5 * np.sin(np.pi * np.minimum(1, t / d)) + .12 * np.sin(2 * np.pi * 4.6 * t)) / 12); p = 2 * np.pi * np.cumsum(f) / SR; y = (np.sin(p) + .3 * np.sin(2 * p) + .1 * np.sin(3 * p)) * np.sin(np.pi * np.minimum(1, t / (d + rel))) ** 1.3
            else: f = hz(m); y = sum(a * np.sin(2 * np.pi * f * q * t) * np.exp(-t * c) for q, a, c in ((1, 1, 6), (2.76, .5, 9), (5.4, .25, 14))) * np.minimum(1, t / .001)
            if y.ndim == 1: y = np.stack([y * min(1, 1 - pan), y * min(1, 1 + pan)], 1)
            i = int(max(0, t0) * SR); n = min(len(y), len(x) - i)
            if n > 0: x[i:i + n] += (y[:n] * v).astype(np.float32)
        return sosfilt(butter(2, s.low, 'low', fs=SR, output='sos'), x, axis=0).astype(np.float32) if s.low else x


def hall(sec, dark, pre=.02, seed=3):
    r = np.random.default_rng(seed); n = int(sec * 1.3 * SR); t = np.arange(n) / SR; ir = np.zeros((n + int(pre * SR), 2))
    for c in (0, 1):
        x = r.standard_normal(n); lo = sosfilt(butter(2, 900, 'low', fs=SR, output='sos'), x); hi = sosfilt(butter(2, [900, dark], 'band', fs=SR, output='sos'), x)
        ir[int(pre * SR):, c] = (lo * 10 ** (-3 * t / sec) * 1.2 + hi * 10 ** (-3 * t / (sec * .6))) * np.minimum(1, t / .015)
    ir = sosfilt(butter(2, 200, 'high', fs=SR, output='sos'), ir, axis=0); return ir / np.sqrt((ir ** 2).sum(0).mean())


def mix(song, parts, sec, room=(2.2, 5000), wet=.5):
    dry = np.zeros((int(sec * SR), 2)); send = dry.copy()
    with ThreadPoolExecutor(os.cpu_count() or 3) as ex: xs = list(ex.map(lambda p: p.render(song, sec), parts))
    import pyloudnorm as pl
    m = pl.Meter(SR); print('  ', end='')
    for p, x in zip(parts, xs):
        L = m.integrated_loudness(x); g = 10 ** ((p.gain - 24 - L) / 20) if np.isfinite(L) else 0
        dry += x * g; send += x * g * p.wet; print(f' {p.name} {p.gain}({L:.0f})', end='')
    print()
    ir = hall(*room); return dry + wet * np.stack([fftconvolve(send[:, c], ir[:, c])[:len(dry)] for c in (0, 1)], 1)


def ride(x, N, keep=.55):
    """静かな所と大きな所の差を keep 倍に縮める（ゲームの中で、はじめが聞こえないのを防ぐ）。くり返しのつなぎ目もなめらか"""
    p = (x[:N] ** 2).mean(1); p[:len(x) - N] += (x[N:] ** 2).mean(1); w = 6 * SR; e = uniform_filter1d(p, w, mode='wrap'); d = 10 * np.log10(e + 1e-9); g = 10 ** ((np.clip(d.mean() - d, -9, 9) * (1 - keep)) / 20)
    return x * np.concatenate([g, g[:len(x) - N]])[:, None]


def finish(name, x, sec, loop, lufs, mark, kbps=96):
    """loop なら、終わりの余韻を頭に重ねて、sec ぴったりで回る形にする。sound.js の約束（頭0.05秒に目じるし、0.5秒から中身）で書き出す"""
    import pyloudnorm as pl
    N = int(round(sec * SR)); x = sosfilt(butter(2, 30, 'high', fs=SR, output='sos'), x, axis=0)
    if loop: x = ride(x, N)
    if loop: y = x[:N].copy(); t = x[N:]; y[:len(t)] += t; more = y[:int(.6 * SR)]; y = np.concatenate([y, more])
    else: y = x[:N].copy(); k = int(1.5 * SR); y[-k:] *= np.cos(np.linspace(0, np.pi / 2, k))[:, None] ** 2; y = np.concatenate([y, np.zeros((int(.3 * SR), 2))])
    m = pl.Meter(SR); y *= 10 ** ((lufs - m.integrated_loudness(y)) / 20)
    lim = 10 ** (-2 / 20); g = np.minimum(1, lim / np.maximum(maximum_filter1d(np.abs(y).max(1), 441), 1e-6)); y *= uniform_filter1d(g, 441)[:, None]
    head = np.zeros((int(.5 * SR), 2)); head[:len(mark)] = mark; p = f'{W}/out/song-{name}'; peak = 20 * np.log10(np.abs(y).max())
    sf.write(p + '.wav', np.concatenate([head, y]), SR, subtype='PCM_16')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p + '.wav', '-b:a', f'{kbps}k', '-map_metadata', '-1', p + '.mp3'], check=True)
    # 聞くだけの版：目じるしなし。くり返す曲は最後の余韻まで
    q = np.concatenate([x[:N], x[N:]]) if loop else y; q = q * 10 ** ((lufs - m.integrated_loudness(q)) / 20); g2 = np.minimum(1, lim / np.maximum(maximum_filter1d(np.abs(q).max(1), 441), 1e-6)); q *= uniform_filter1d(g2, 441)[:, None]; k = int(1.5 * SR); q[-k:] *= np.cos(np.linspace(0, np.pi / 2, k))[:, None] ** 2
    sf.write(p + '-listen.wav', q, SR, subtype='PCM_16'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p + '-listen.wav', '-b:a', '160k', '-map_metadata', '-1', p + '-listen.mp3'], check=True)
    print(name, 'peak', round(peak, 1), 'sec', round(N / SR, 4), 'LUFS', round(m.integrated_loudness(y), 1), 'limiter', round(20 * np.log10(g.min()), 1), 'dB')
