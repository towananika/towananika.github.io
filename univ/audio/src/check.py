"""外の採点：①独唱の音程（楽譜とのずれ、セント）②歌詞の聞きとり（Whisper）③音量・つなぎ目"""
import sys,json,numpy as np,soundfile as sf,subprocess
from song import *
what=sys.argv[1]
if what=='pitch':
    import parselmouth
    meta=json.load(open('/tmp/w/out/meta.json')) if len(sys.argv)<3 else {'v1_ritsu':T_(16)-.5}
    H2=harmony(V2,B_V2,CH,B_V2); HT=harmony(TAG,B_TAG,CHTAG,B_TAG)
    ln=dict(v1=seq(V1,16),v1r=[(b,d,m-12,l) for b,d,m,l in seq(V1,16) if b>=48],v2S=seq(V2,88),v2A=H2[0],v2T=H2[1],v2B=H2[2],tagS=seq(TAG,152),tagA=HT[0],tagT=HT[1],tagB=HT[2])
    for n,t0 in meta.items():
        x=np.load(f'/tmp/w/out/{n}.npy')[::2].astype(float); s=parselmouth.Sound(x,24000); p=s.to_pitch_ac(time_step=.01,pitch_floor=60,pitch_ceiling=900); f=p.selected_array['frequency']; ts=p.xs()+t0
        e=[]
        for b,d,m,l in ln[n.split('_')[0]]:
            if d<1: continue
            a,z=T_(b)+.25*(T_(b+d)-T_(b)),T_(b+d)-.2*(T_(b+d)-T_(b)); q=f[(ts>a)&(ts<z)]; q=q[q>0]
            if len(q)>5: e.append(1200*np.log2(np.median(q)/(440*2**((m-69)/12))))
        e=np.array(e); print(n,'notes',len(e),'median',round(float(np.median(e)),1),'|err|>50c',int((abs(e)>50).sum()),'max',round(float(abs(e).max())))
elif what=='asr':
    from faster_whisper import WhisperModel
    m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
    for a,z in((T_(16)-.5,T_(80)+.5),(T_(88)-.5,T_(164))):
        x,_=sf.read('/tmp/w/out/anthem.wav',dtype='float32'); x=x[int(a*48000):int(z*48000)].mean(1)
        from scipy.signal import resample_poly
        seg,_=m.transcribe(resample_poly(x,1,3).astype(np.float32),language='ja',beam_size=5,vad_filter=False); print(' / '.join(s.text for s in seg))
elif what=='level':
    for n in('anthem','anthem-inst','bgm-library','bgm-morning','bgm-night','bgm-courtyard'):
        r=subprocess.run(['ffmpeg','-hide_banner','-i',f'/tmp/w/out/{n}.mp3','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr[-900:]
        g=lambda k:[l.split(':')[1].strip() for l in r.splitlines() if l.strip().startswith(k+':')][-1]
        x,sr=sf.read(f'/tmp/w/out/{n}.wav'); e=lambda y:round(20*np.log10(np.sqrt((y**2).mean())+1e-9)); print(n,g('I'),'LRA',g('LRA'),'peak',g('Peak'),'始め',e(x[:sr//20]),'終わり',e(x[-sr//20:]),'dB',round(len(x)/sr),'s')
