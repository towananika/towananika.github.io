import mido,subprocess,numpy as np,soundfile as sf,random
from song import *
SF='/tmp/w/sf/MuseScore_General.sf2'; KW='/tmp/w/sf/kw/UprightPianoKW-small-SF2-20190703/UprightPianoKW-small-20190703.sf2'
SR=48000
class Mid:
    """楽器1つ＝1ファイル。時刻は秒で置く"""
    def __init__(s,prog,seed=1): s.p=prog; s.ev=[]; s.r=random.Random(seed)
    def n(s,t,d,m,v,hum=.008):
        t=max(0,t+s.r.gauss(0,hum)); v=int(max(8,min(120,v+s.r.gauss(0,3))))
        s.ev+=[(t,1,('note_on',m,v)),(t+max(.05,d),0,('note_off',m,0))]
    def ped(s,t,on): s.ev.append((t,2 if on else 0,('cc',64,127 if on else 0)))
    def cc(s,t,c,v): s.ev.append((t,0,('cc',c,int(v))))
    def render(s,name,sf2=SF,gain=.6,dur=None):
        f=mido.MidiFile(ticks_per_beat=1000); tr=mido.MidiTrack(); f.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo',tempo=1000000)); tr.append(mido.Message('program_change',program=s.p))
        last=0
        for t,_,e in sorted(s.ev,key=lambda e:(e[0],e[1])):
            k=round(t*1000); dt=k-last; last=k
            tr.append(mido.Message('control_change',control=e[1],value=e[2],time=dt) if e[0]=='cc' else mido.Message(e[0],note=e[1],velocity=e[2],time=dt))
        tr.append(mido.Message('control_change',control=7,value=100,time=6000))
        p=f'/tmp/w/out/{name}'; f.save(p+'.mid')
        subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-r',str(SR),'-g',str(gain),'-O','float','-F',p+'.wav',sf2,p+'.mid'],check=True,capture_output=True)
        return sf.read(p+'.wav',dtype='float32')[0]
def hall(sec=2.2,pre=.018,dark=4500,seed=3):
    """ホールの残響（指数で消えるノイズ、高い音ほど早く消える）"""
    from scipy.signal import butter,sosfilt
    r=np.random.default_rng(seed); n=int(sec*1.4*SR); t=np.arange(n)/SR
    ir=np.zeros((n+int(pre*SR),2),np.float32)
    for c in range(2):
        x=r.standard_normal(n); lo=sosfilt(butter(2,900,'low',fs=SR,output='sos'),x); hi=sosfilt(butter(2,[900,dark],'band',fs=SR,output='sos'),x)
        y=lo*10**(-3*t/sec)*1.3+hi*10**(-3*t/(sec*.6)); y*=np.minimum(1,t/.02)
        ir[int(pre*SR):,c]=y
    ir=sosfilt(butter(2,180,'high',fs=SR,output='sos'),ir,axis=0)
    return ir/np.sqrt((ir**2).sum(0).mean())
def wet(x,ir):
    from scipy.signal import fftconvolve
    return np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1).astype(np.float32)
def pan(x,p):  # p -1..1
    a=(p+1)*np.pi/4; return np.stack([x*np.cos(a),x*np.sin(a)],1)*1.0
def add(buf,x,t=0,g=1.):
    i=int(t*SR); n=min(len(x),len(buf)-i); buf[i:i+n]+=x[:n]*g
def save(x,name,lufs,kbps,tags):
    import pyloudnorm as pl
    m=pl.Meter(SR); L=m.integrated_loudness(x); x=x*10**((lufs-L)/20)
    # なめらかに頭打ち（-1.5dB）
    lim=10**(-1.5/20); from scipy.ndimage import maximum_filter1d,uniform_filter1d
    pk=maximum_filter1d(np.abs(x).max(1),481); g=np.minimum(1,lim/np.maximum(pk,1e-6)); g=uniform_filter1d(g,481); x=x*g[:,None]
    p=f'/tmp/w/out/{name}'; sf.write(p+'.wav',x,SR,subtype='PCM_16')
    a=[]; 
    for k,v in tags.items(): a+=['-metadata',f'{k}={v}']
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p+'.wav',*a,'-ar','44100','-b:a',f'{kbps}k',p+'.mp3'],check=True)
    print(name,'LUFS',round(m.integrated_loudness(x),1),'peak',round(float(np.abs(x).max()),3),'min gain',round(float(g.min()),2),'sec',round(len(x)/SR,1))
