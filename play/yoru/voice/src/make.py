# せりふの声を作る。使い方は ../README.md
#   python make.py say   <work> <list.json> <だれ> [声の元] [回数]   足りない文だけ録る（<work>/takes/）
#   python make.py check <work> <list.json> <だれ> [声の元]          聞き取りと高さを測り、よい回をえらぶ（<work>/pick-<声の元>.json）
#   python make.py pack  <work> <list.json> <だれ> [声の元]          ../<だれ>/<文の印>.mp3 と ../lines.json。台本から消えた文の音は消す
import sys, os, json, time, hashlib, re, subprocess, difflib
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE)
CAST = json.load(open(f'{HERE}/cast.json'))  # 声の元（架空の声。ref/ の音と、その音で言っている文）
YOMI = [('オチ、言って', 'おち、いって'), ('近道', 'ちかみち'), ('知って', 'しって'), ('の灯が', 'のあかりが'), ('二杯目', 'にはいめ'), ('一杯', 'いっぱい'), ('五秒', 'ごびょう'), ('三つ', 'みっつ'), ('一つ', 'ひとつ'), ('二周', 'にしゅう'), ('一周', 'いっしゅう'), ('二段', 'にだん'), ('石段', 'いしだん'), ('上が', 'あが'), ('上で', 'うえで'), ('角', 'かど'), ('行けたら', 'いけたら'), ('鈴の音', 'すずのね'), ('半歩', 'はんぽ'), ('二人', 'ふたり'),
        ('座りごこち', 'すわりごこち'), ('言おう', 'いおう'), ('着いてた', 'ついてた'), ('着いた', 'ついた'), ('着いちゃ', 'ついちゃ'), ('日曜', 'にちよう'), ('三日後', 'みっかご'), ('一人で', 'ひとりで'), ('一人', 'ひとり'), ('二人分', 'ふたりぶん'), ('三人', 'さんにん'), ('一本', 'いっぽん'), ('三日', 'みっか'), ('半分こ', 'はんぶんこ'), ('始発', 'しはつ'), ('早っ', 'はやっ'), ('「', ''), ('」', '、'), ('、、', '、'), ('　', ' ')]
mark = lambda t: hashlib.sha1(t.encode()).hexdigest()[:10]
def yomi(t):
    for a, b in YOMI: t = t.replace(a, b)
    return t if t[-1] in '。？！' else t + '。'
def main():
    cmd, work, lst, who = sys.argv[1:5]; v = sys.argv[5] if len(sys.argv) > 5 else who; L = json.load(open(lst))[who]; T = f'{work}/takes/{v}'; os.makedirs(T, exist_ok=True); fn = lambda t, n: f'{T}/{mark(t)}-{n}.wav'
    if cmd == 'say':
        N = int(sys.argv[6]) if len(sys.argv) > 6 else 1; J = [(t, n) for n in range(1, N + 1) for t in L if not os.path.exists(fn(t, n))]; J.sort(key=lambda j: len(j[0])); print(len(J), '本', flush=True)
        if not J: return
        import torch, soundfile as sf; from qwen_tts import Qwen3TTSModel
        torch.set_num_threads(os.cpu_count()); m = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cpu', dtype=torch.bfloat16); p = m.create_voice_clone_prompt(ref_audio=f'{HERE}/ref/{CAST[v]["ref"]}', ref_text=CAST[v]['text'])[0]
        for b in range(0, len(J), 9):  # 一度に9本まで（メモリ15GB）
            K = J[b:b + 9]; t0 = time.time(); torch.manual_seed(1000 * K[0][1] + b)
            with torch.inference_mode(): a, sr = m.generate_voice_clone(text=[yomi(t) for t, n in K], language=['Japanese'] * len(K), voice_clone_prompt=[p] * len(K), max_new_tokens=110)
            for (t, n), x in zip(K, a): sf.write(fn(t, n), x, sr)
            print(b, round(sum(map(len, a)) / sr), '秒ぶん', round(time.time() - t0), '秒', flush=True)
    if cmd == 'check':
        import numpy as np, parselmouth, pykakasi; from faster_whisper import WhisperModel
        kk = pykakasi.kakasi(); kana = lambda s: re.sub(r'[^ぁ-んー]', '', ''.join(x['hira'] for x in kk.convert(yomi(s)))); w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=os.cpu_count()); R = {}
        for t in L:
            for f in sorted(x for x in os.listdir(T) if x.startswith(mark(t))):
                x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f'{T}/{f}', '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); hyp = ''.join(s.text for s in w.transcribe(x, language='ja', beam_size=3)[0])
                s = parselmouth.Sound(f'{T}/{f}').to_pitch_ac(0.01, 90, pitch_ceiling=600, octave_jump_cost=.6).selected_array['frequency']; s = s[s > 0]; f0 = float(np.median(s)) if len(s) else 0
                R.setdefault(t, []).append(dict(file=f, ok=round(100 * difflib.SequenceMatcher(None, kana(t), kana(hyp), autojunk=False).ratio()), f0=round(f0), sec=round(len(x) / 16000, 1), hyp=hyp))
        mid = float(np.median([r['f0'] for q in R.values() for r in q])); P = {}
        for t, q in R.items():
            r = min(q, key=lambda r: (100 - r['ok']) + 25 * abs(np.log2(max(60, r['f0']) / mid)) + 4 * max(0, r['sec'] - len(t) / 4.5)); P[t] = r['file']; r['use'] = True
            if r['ok'] < 92: print(r['ok'], t, '→', r['hyp'])
        json.dump(P, open(f'{work}/pick-{v}.json', 'w'), ensure_ascii=False, indent=0); U = [r for q in R.values() for r in q if r.get('use')]; print(len(P), '文 聞き取り平均', round(np.mean([r['ok'] for r in U]), 1), '高さ', round(mid), 'Hz', round(min(r['f0'] for r in U)), '-', round(max(r['f0'] for r in U)))
    if cmd == 'pack':
        P = json.load(open(f'{work}/pick-{v}.json')); d = f'{OUT}/{who}'; os.makedirs(d, exist_ok=True); J = json.load(open(f'{OUT}/lines.json')) if os.path.exists(f'{OUT}/lines.json') else {}; S = {}
        import numpy as np, soundfile as sf
        def level(x, sr):  # 前後の無音を切り、声のある所の大きさをそろえる（-19dB）。とがった所だけ丸める
            n = sr // 50; e = np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same')); on = np.where(e > max(.003, e.max() * .02))[0]; x = x[max(0, on[0] - sr // 25):on[-1] + sr // 8].copy(); a = sr // 100; b = sr // 20; x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b)
            e = np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same')); x *= .112 / np.sqrt((x[e > e.max() * .1] ** 2).mean()); p = np.abs(x); return np.where(p > .55, np.sign(x) * (.55 + .3 * np.tanh((p - .55) / .3)), x)
        for t in L:
            f = f'{who}/{mark(t)}.mp3'; x, sr = sf.read(f'{T}/{P[t]}'); x = level(x, sr); S[t] = [f, round(len(x) / sr, 2)]
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-b:a', '56k', f'{OUT}/{f}'], input=x.astype('<f4').tobytes(), check=True)
        for f in os.listdir(d):
            if f.endswith('.mp3') and f != 'air.mp3' and f'{who}/{f}' not in {r[0] for r in S.values()}: os.remove(f'{d}/{f}')
        J.setdefault(who, {})['say'] = S; json.dump(J, open(f'{OUT}/lines.json', 'w'), ensure_ascii=False, indent=1); print(len(S), '文', sum(os.path.getsize(f'{OUT}/{r[0]}') for r in S.values()) // 1024, 'KB', round(sum(r[1] for r in S.values())), '秒')
main()
