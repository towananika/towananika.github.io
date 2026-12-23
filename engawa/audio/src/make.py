"""四つの唱歌を歌声＋伴奏にする。python3 make.py [haru natsu aki fuyu]（VOICEVOX ENGINE が :50021、音源は univ/audio/README.md と同じ /tmp/w/sf）"""
import sys,os,json,io,urllib.request as u
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../univ/audio/src'))
from orch import *
from uta import SONGS,chord
from scipy.signal import butter,sosfilt
API='http://localhost:50021'; FPS=93.75; LEAD=.6
def post(p,b): return u.urlopen(u.Request(API+p,json.dumps(b).encode(),{'Content-Type':'application/json'}),timeout=900).read()
class Song:
    def __init__(s,k):
        s.k=k; s.d=d=SONGS[k]; B=d['bar']; s.L=16 if B==4 else 12
        n=len(d['v']); s.intro=s.L; s.gap=2*B; s.S=[s.intro+i*(d['len']+s.gap) for i in range(n)]; s.S=[x+(0) for x in s.S]
        s.end=s.S[-1]+d['len']; s.out=s.L; s.total=s.end+s.out
        sp=60/d['bpm']; q=.25/2; s.t=[0.]; b=0
        while b<s.total+16:
            x=sp
            if s.end-B<=b<s.end: x*=1+.10*(b-s.end+B)/B
            if b>=s.total-B-3: x*=1+.45*min(1,(b-(s.total-B-3))/(B+1))
            s.t.append(s.t[-1]+x*q); b+=q
    def T(s,b):
        b=max(0,b); i=int(b*8); f=b*8-i; return LEAD+s.t[i]+f*(s.t[i+1]-s.t[i])
    def mel(s,v,S):
        o=[]; c=-s.d['pick']
        for m,d,l in s.d['v'][v]:
            if m is not None: o.append((S+c,d,m,l))
            c+=d
        return o
    def chords(s):
        ch=[]; b=0
        for n,d in s.d['ch']: ch.append((b,d,n)); b+=d
        tail=[(b-(s.d['len']-s.L),d,n) for b,d,n in ch if b>=s.d['len']-s.L-1e-6]
        out=[(b,d,n) for b,d,n in tail]
        for S in s.S: out+=[(S+b,d,n) for b,d,n in ch]
        key=s.d['ch'][0][0]; dom=[n for n,_ in s.d['ch'] if n.endswith('7')][-1]; B=s.d['bar']
        for S in s.S[:-1]: e=S+s.d['len']; out+=[(e,B,key),(e+B,B,dom)]
        out+=[(s.end+b,d,n) for b,d,n in tail]
        return sorted(out)
    def tail_mel(s,at):
        a=s.mel(0,0); lo=s.d['len']-s.L-s.d['pick']-1e-6
        return [(at+b-(s.d['len']-s.L),d,m) for b,d,m,_ in a if b>=lo]
    def low(s,line):
        """旋律の下の声（和音の音で3〜9半音下、動きは少なく）"""
        cs=s.chords(); o=[]; p=None
        for b,d,m,l in line:
            n=[c for c in cs if c[0]<=b+1e-6][-1][2]; pcs=chord(n)[1]
            c=[x for x in range(m-9,m-2) if x%12 in pcs] or [m-12]
            x=min(c,key=lambda x:abs(m-x-4)*.6+(abs(x-p)*.5 if p else 0)); o.append((b,d,x,l)); p=x
        return o
def sing(s,name,line,sp,tr=0):
    """1声を歌わせる。休みの前と句の終わりは少し早く切る（息つぎ）"""
    t0=s.T(line[0][0])-.5; pos=round(.5*FPS); N=[dict(key=None,frame_length=pos,lyric='')]
    # のばす音は前の言葉の母音でつなぐ
    V=dict(zip('アイウエオ','アイウエオ'))
    def vowel(l):
        import unicodedata
        if l[-1] in 'ャュョ': return {'ャ':'ア','ュ':'ウ','ョ':'オ'}[l[-1]]
        for v,row in dict(ア='アカサタナハマヤラワガザダバパ',イ='イキシチニヒミリギジヂビピ',ウ='ウクスツヌフムユルグズヅブプ',エ='エケセテネヘメレゲゼデベペ',オ='オコソトノホモヨロヲゴゾドボポ').items():
            if l in row: return v
        return None
    last=None
    for i,(b,d,m,l) in enumerate(line):
        a=round((s.T(b)-t0)*FPS); e=round((s.T(b+d)-t0)*FPS); nx=line[i+1][0] if i+1<len(line) else 1e9
        cut=round(.10*FPS) if (nx-(b+d)>.01 or d>=1.9) else 0
        if a>pos: N.append(dict(key=None,frame_length=a-pos,lyric=''))
        if l=='-': l=vowel(last)
        elif l not in('ッ','ン'): last=l
        N.append(dict(key=m+tr,frame_length=e-a-cut,lyric=l)); pos=e-cut
    N.append(dict(key=None,frame_length=60,lyric=''))
    q=json.loads(post('/sing_frame_audio_query?speaker=6000',{'notes':N}))
    q['f0']=[f*2**(-tr/12) for f in q['f0']]; q['outputSamplingRate']=48000; q['outputStereo']=False
    x,_=sf.read(io.BytesIO(post(f'/frame_synthesis?speaker={sp}',q))); np.save(f'/tmp/w/out/{name}.npy',np.float32(x)); return name,t0
STYLE={ # 楽器: 番号, (音量, 左右, 残響)
 'haru':dict(harp=(46,1.0,-.25,.5),flute=(73,.55,.15,.6),str=(48,.42,0,.6),vc=(42,.5,.2,.45),koto=(107,.42,.35,.5)),
 'natsu':dict(piano=(0,.8,0,.35),str=(48,.42,0,.6),vc=(42,.6,.25,.5),flute=(71,.5,-.2,.6),harp=(46,.7,-.4,.5)),
 'aki':dict(guitar=(24,.95,-.2,.35),koto=(107,.5,.35,.5),flute=(68,.42,.1,.6),str=(48,.42,0,.6),vc=(42,.5,.2,.45)),
 'fuyu':dict(piano=(0,.75,0,.4),box=(10,.6,.3,.7),str=(48,.46,0,.65),vc=(42,.55,.2,.5),choir=(52,.35,0,.8),flute=(73,.45,-.15,.6))}
def build(k):
    s=Song(k); st=STYLE[k]; P={n:Mid(v[0],i) for i,(n,v) in enumerate(st.items())}
    def play(n,b,d,m,v,leg=.98): P[n].n(s.T(b),(s.T(b+d)-s.T(b))*leg,m,v)
    main={'haru':'harp','natsu':'piano','aki':'guitar','fuyu':'piano'}[k]
    nv=len(s.S); B=s.d['bar']; six=k=='natsu'
    def vi(b): return -1 if b<s.S[0]-1 else nv if b>=s.end else max(i for i,S in enumerate(s.S) if b>=S-1.01)
    CH=s.chords()
    for b,d,n in CH:
        bass,pcs=chord(n); v=vi(b); up=sorted(57+(p-57)%12 for p in pcs[:3]); lv=.9 if v<1 else 1. if v<nv else .85
        if main=='piano': P['piano'].ped(s.T(b)+.03,True); P['piano'].ped(s.T(b+d)-.04,False)
        lastc=b+d>=s.total-1e-6
        if lastc:
            for i,x in enumerate([bass,bass+12]+up+[up[0]+12]): P[main].n(s.T(b)+i*.09,4.5,x,int(50*lv))
        else:
            step=.5; seq=[bass+12 if main!='guitar' else bass+(12 if bass<40 else 0)]+up; pat=[0,1,2,3,2,1]if B==3 else [0,1,2,3,1,2,3,2]
            x=0.; i=0
            while x<d-1e-6:
                p=i%len(pat) if d>=B-1e-6 else i%4
                play(main,b+x,step,seq[pat[p]%len(seq)],int((52 if i==0 else 40)*lv),1.6); x+=step; i+=1
            if main=='piano': play('piano',b,d,bass,int(46*lv))
        play('vc',b,d,bass+(12 if bass<41 else 0),int((44 if v>=0 else 38)*lv))
        if v!=0 or b>=s.S[0]+s.d['len']/2:
            for x in up: play('str',b,d,x,int((38 if v<nv-1 else 46)*lv))
        if 'choir' in P and v>=nv-1:
            for x in up: play('choir',b,d,x,44)
        if 'koto' in P and (v!=0) and d>=2: 
            for i,x in enumerate(up): P['koto'].n(s.T(b)+.03*i+(s.T(b+1)-s.T(b)),1.2,x+12,40)
        if 'box' in P and (v<0 or v==nv or v==1) and d>=2: play('box',b+1,1,up[-1]+12,46); play('box',b+2,1,up[1]+12,40)
    for at in(0,s.end):
        for b,d,m in s.tail_mel(at):
            if at+0<=b or at: play('flute',b,d,m+(12 if k in('haru','fuyu') else 0),62)
            if 'box' in P: play('box',b,d,m+12,44)
    for i,S in enumerate(s.S):
        ln=s.mel(i,S)
        if i>=1:
            for b,d,m,_ in s.low(ln): play('str',b,d,m,40)
        if i==nv-1:
            for b,d,m,_ in ln:
                if b>=S+s.d['len']/2-1: play('flute',b,d,m+12 if k in('haru','fuyu') else m,34)
    N=int((s.T(s.total)+5)*SR); dry=np.zeros((N,2),np.float32); rv=dry.copy(); IR=hall(2.6)
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(2) as ex: R=dict(ex.map(lambda n:(n,P[n].render(f'{k}_{n}',KW if n=='piano' else SF)),[n for n in P if P[n].ev]))
    for n,x in R.items():
        _,g,p,w=st[n]; x=x*np.array([1-max(0,p)*.6,1+min(0,p)*.6],np.float32); add(dry,x,0,g); add(rv,x,0,g*w)
    inst=dry; add(inst,wet(rv,IR),0,.6)
    jobs=[]
    for i,S in enumerate(s.S):
        ln=s.mel(i,S); jobs.append((f'{k}{i}L',ln,s.d['lead']))
        if i>=1: jobs.append((f'{k}{i}H',s.low(ln),s.d['second']))
    vd=np.zeros((N,2),np.float32); vr=vd.copy(); hp=butter(2,120,'high',fs=SR,output='sos'); meta={}
    for nm,ln,sp in jobs:
        f=f'/tmp/w/out/{nm}.npy'; _,t0=sing(s,nm,ln,sp); meta[nm]=t0; x=np.load(f)
        x=sosfilt(hp,x).astype(np.float32); on=np.abs(x)>.01; x=x/np.sqrt((x[on]**2).mean())*.08
        hi=nm.endswith('H'); y=pan(x,.35 if hi else 0)*(.5 if hi else 1.4); add(vd,y,t0); add(vr,y,t0)
    voc=vd; add(voc,wet(vr,IR),0,.34); np.save(f'/tmp/w/out/{k}_lead.npy',voc.mean(1)[::3])
    a,z=int(s.T(s.S[0])*SR),int(s.T(s.S[0]+s.d['len'])*SR); e=lambda x:10*np.log10((x[a:z]**2).mean())
    inst*=10**((e(voc)-e(inst)-5)/20)
    x=voc+inst; n=int(3*SR); x[-n:]*=np.linspace(1,0,n)[:,None]**1.5
    save(x,'eng-'+k,-18,112,dict(title=s.d['title'],artist='えんがわ / とわなにか',date='2026'))
    # 歌詞を音に合わせて出すための時刻（行ごと）
    json.dump(dict(meta=meta,verse=[[round(s.T(S-s.d['pick']),2),round(s.T(S+s.d['len']),2)] for S in s.S],half=[round(s.T(S+s.d['len']/2-s.d['pick']),2) for S in s.S],q=[[round(s.T(S+s.d['len']*j/4-s.d['pick']),2) for j in range(4)] for S in s.S],dur=round(N/SR,1)),open(f'/tmp/w/out/{k}.json','w'))
if __name__=='__main__':
    for k in sys.argv[1:] or list(SONGS): build(k)
