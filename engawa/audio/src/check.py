"""外の採点：①音程（楽譜とのずれ、セント） ②歌詞の聞きとり（Whisper small）③音量"""
import sys,json,numpy as np,subprocess
from make import Song,SONGS
from orch import SR
k,what=sys.argv[1:3]; s=Song(k); M=json.load(open(f'/tmp/w/out/{k}.json'))
if what=='pitch':
    import parselmouth
    for n,t0 in M['meta'].items():
        i=int(n[-2]); ln=s.mel(i,s.S[i]); ln=s.low(ln) if n[-1]=='H' else ln
        x=np.load(f'/tmp/w/out/{n}.npy')[::2].astype(float); p=parselmouth.Sound(x,24000).to_pitch_ac(time_step=.01,pitch_floor=90,pitch_ceiling=1000); f=p.selected_array['frequency']; ts=p.xs()+t0; e=[]
        for b,d,m,l in ln:
            if d<.5: continue
            a,z=s.T(b)+.3*(s.T(b+d)-s.T(b)),s.T(b+d)-.25*(s.T(b+d)-s.T(b)); q=f[(ts>a)&(ts<z)]; q=q[q>0]
            if len(q)>3: e.append((1200*np.log2(np.median(q)/(440*2**((m-69)/12))),l,b-s.S[i]))
        v=np.array([c[0] for c in e]); print(n,'音',len(v),'中央',round(float(np.median(v)),1),'50セント超',[(c[1],c[2],round(c[0])) for c in e if abs(c[0])>50],'最大',round(float(abs(v).max())))
else:
    from faster_whisper import WhisperModel; import soundfile as sf
    from scipy.signal import resample_poly
    w=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2); x,_=sf.read(f'/tmp/w/out/eng-{k}.wav',dtype='float32')
    for i,(a,z) in enumerate(M['verse']):
        y=resample_poly(x[int((a-.4)*SR):int((z+.4)*SR)].mean(1),1,3).astype(np.float32); print(k,i+1,' / '.join(t.text for t in w.transcribe(y,language='ja',beam_size=5)[0]))
