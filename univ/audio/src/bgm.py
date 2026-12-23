"""学習BGM 4曲。どれも校歌の旋律（D F# A G F# E / A B D C# B A）をゆっくりにして、すき間を多く取る"""
import sys
from orch import *
IR=hall(2.6,.02,3800,9); TAG0=dict(artist='現来書院 / Genrai Academy',date='2026')
def voic(root,ivs): return [root+i for i in ivs]
def run(name,title,bpm,bars,parts,fn,lufs=-23,swing=0,tail=6,wetg=.6):
    rg=random.Random(hash(name)%1000 if 0 else sum(map(ord,name)))
    sp=60/bpm; P={k:Mid(v[0],i+3) for i,(k,v) in enumerate(parts.items())}
    fn(P,sp,rg); N=int((bars*4*sp+tail)*SR); dry=np.zeros((N,2),np.float32); rv=dry.copy()
    for k,(prog,g,p,w,*o) in parts.items():
        if not P[k].ev: continue
        x=P[k].render(f'{name}_{k}',KW if o and o[0]=='kw' else SF)
        if len(o)>1:
            from scipy.signal import butter,sosfilt; x=sosfilt(butter(2,o[1],'low',fs=SR,output='sos'),x,axis=0).astype(np.float32)
        x=x*np.array([1-max(0,p)*.6,1+min(0,p)*.6],np.float32); add(dry,x,0,g); add(rv,x,0,g*w)
        print(' ',k,round(20*np.log10(np.sqrt((x**2).mean())*g+1e-9),1),end='')
    print(); return dry,rv,N
def finish(name,title,dry,rv,lufs=-23,wetg=.6,extra=None):
    x=dry; add(x,wet(rv,IR),0,wetg)
    if extra is not None: x+=extra
    n=int(4*SR); x[-n:]*=np.linspace(1,0,n)[:,None]**1.5; m=int(.05*SR); x[:m]*=np.linspace(0,1,m)[:,None]
    save(x,'bgm-'+name,lufs,96,{**TAG0,'title':f'現来書院 {title}'})
# 和音（低音, 中の音）
Q={'Dmaj9':(38,[57,61,64,66]),'Bm7':(35,[57,62,66,69]),'Gmaj9':(31,[57,59,62,66]),'A9sus':(33,[57,59,62,64]),'Em9':(28,[55,59,62,66]),
 'F#m7':(30,[57,61,64,69]),'A7':(33,[55,61,64,66]),'D/F#':(30,[57,62,64,69]),'Gm6':(31,[58,62,64,67]),'Bm9':(35,[57,61,62,66]),'C9':(36,[58,62,64,67]),'Dadd9':(38,[57,62,64,66])}
# 旋律（拍, 長さ, 音）2小節。校歌の行を2倍にのばしたもの
M1=[(0,2,74),(2,2,78),(4,3,81),(7,1,79)]; M1b=[(0,4,78),(4,3,76)]
M2=[(0,2,76),(2,2,79),(4,3,83),(7,1,81)]; M2b=[(0,4,79),(4,3,78)]
M3=[(0,2,81),(2,2,83),(4,3,86),(7,1,85)]; M3b=[(0,4,83),(4,3,81)]
M4=[(0,2,79),(2,2,78),(4,3,76)]; M4b=[(0,6,74)]
LINES=[M1,M1b,M2,M2b,M3,M3b,M4,M4b]
PA=['Dmaj9','Bm7','Gmaj9','A9sus','Em9','Gmaj9','A7','Bm7','Bm9','Gmaj9','Em9','D/F#','Em9','A9sus','Dmaj9','Dadd9']
PB=['Gmaj9','A9sus','F#m7','Bm7','Em9','A7','Dmaj9','Dadd9']
def library(P,sp,rg):     # 図書館：やわらかいアップライトピアノだけ＋うすい弦
    prog=PA+PB+PA; pn=P['pf']
    for i,c in enumerate(prog):
        t=i*4*sp; b,v=Q[c]; pn.ped(t+.05,True); pn.ped(t+4*sp-.05,False)
        pn.n(t,4*sp,b+12 if b<33 else b,40,.012); pn.n(t+.5*sp,3*sp,b+19 if b<36 else b+12+7-12,30,.012)
        pat=rg.choice([[0,2,1,3],[0,1,2,3],[1,0,2,1]])
        for j,k in enumerate(pat):
            if j==3 and rg.random()<.35: continue
            pn.n(t+(1+j*.75)*sp,2*sp,v[k],33+rg.randint(-3,3),.014)
        for x in v[:3]: P['st'].n(t,4*sp,x,34,.03)
    for s,off,vel in((0,0,46),(24,0,42)):
        for li,L in enumerate(LINES):
            if s==24 and li in(2,3): L=[(a,d,m-12) for a,d,m in L]
            for a,d,m in L: pn.n(((s+li*2)*4+a)*sp,d*sp,m,vel,.016)
    for a,d,m in[(0,3,83),(3,1,81),(4,4,78),(12,3,81),(15,1,79),(16,4,79),(20,3,76),(24,6,74)]: pn.n((64+a)*sp,d*sp,m,38,.016)
def courtyard(P,sp,rg):   # 中庭：ナイロンギターとフルート、3回目にハープ
    prog=PA+PB+PA
    for i,c in enumerate(prog):
        t=i*4*sp; b,v=Q[c]; bb=b+12 if b<38 else b; g=P['gt']
        g.n(t,3*sp,bb,58)
        for j,k in enumerate([0,1,2,3,2,1,2]): 
            if rg.random()<.12: continue
            g.n(t+(j+1)*.5*sp,1.4*sp,v[k],44+(6 if j%2 else 0)+rg.randint(-3,3),.01)
        if i%4==0 or i>=24:
            for j,x in enumerate(v): P['hp'].n(t+(.0+j*.06),3*sp,x+12,34)
    for s,ins in((0,'fl'),(24,'fl')):
        for li,L in enumerate(LINES):
            if s==0 and li in(1,5): continue
            for a,d,m in L: P[ins].n(((s+li*2)*4+a)*sp,d*sp*.95,m,46 if s else 42,.012)
    for a,d,m in[(0,3,83),(3,1,81),(4,4,78),(12,3,81),(15,1,79),(16,4,79),(20,3,76),(24,6,74)]: P['gl'].n((64+a)*sp,d*sp,m+12,40)
def morning(P,sp,rg):     # 朝の講堂：ピアノと弦、少し明るい
    prog=PA+PB+PA; pn=P['pf']
    for i,c in enumerate(prog):
        t=i*4*sp; b,v=Q[c]; pn.ped(t+.05,True); pn.ped(t+4*sp-.05,False); up=1 if i>=16 else 0
        pn.n(t,4*sp,b+12 if b<33 else b,50)
        for j,k in enumerate([0,1,2,3,2,3,1,2]): pn.n(t+j*.5*sp,sp,v[k]+(12 if i%2 and j>3 else 0),36+(5 if j%4==0 else 0)+rg.randint(-3,3),.009)
        for x in v[:3]: P['st'].n(t,4*sp,x,40+6*up,.03)
        P['vc'].n(t,4*sp,b+12 if b<36 else b,42+6*up,.02)
    for s,k in((0,'pf'),(24,'st')):
        for li,L in enumerate(LINES):
            for a,d,m in L:
                P['pf'].n(((s+li*2)*4+a)*sp,d*sp,m,54,.01)
                if s: P['st'].n(((s+li*2)*4+a)*sp,d*sp,m,44,.02)
    for a,d,m in[(0,3,83),(3,1,81),(4,4,78),(12,3,81),(15,1,79),(16,4,79),(20,3,76),(24,6,74)]: P['fl'].n((64+a)*sp,d*sp,m,44); P['pf'].n((64+a)*sp,d*sp,m,40)
def night(P,sp,rg):       # 夜の自習室：エレピとベース。ドラムは下で足す
    prog=(PB+PA[8:16])*2+PB[:8]
    sw=lambda x:x+(.09 if abs(x%1-.5)<.01 else 0)
    for i,c in enumerate(prog):
        t=i*4*sp; b,v=Q[c]
        for x in v: P['ep'].n(t+.01,2.4*sp,x,46,.012)
        for x in v[1:]: P['ep'].n(t+sw(2.5)*sp,1.3*sp,x,36,.012)
        bb=b+12 if b<33 else b
        P['bs'].n(t,1.4*sp,bb,62); P['bs'].n(t+sw(2.5)*sp,1.2*sp,bb+(7 if rg.random()<.5 else 0),50)
        for x in v[:3]: P['pd'].n(t,4*sp,x,34,.03)
    PH=[[(1,1.5,78),(2.5,1.5,76),(4,3,74)],[(1,1,73),(2,1,74),(3,3,69)],[(.5,1.5,74),(2,1,76),(3,1,78),(4,3,79)],[(1,2,78),(3,1,76),(4,3,74)]]
    for r in range(5):
        for li,L in enumerate(PH):
            if r in(0,) and li%2: continue
            for a,d,m in L: P['pf'].n(((r*8+li*2)*4+sw(a))*sp,d*sp,m-(12 if r==3 else 0),40,.016)
def beat(bars,sp,N,first=8):   # とても小さいビート（やわらかい低い太鼓・ブラシ・レコードの空気）
    from scipy.signal import butter,sosfilt
    r=np.random.default_rng(4); x=np.zeros(N,np.float32); t=np.arange(int(.5*SR))/SR
    kick=np.sin(2*np.pi*(48*t+18*(1-np.exp(-t*28))/28*2.2))*np.exp(-t*11)*np.minimum(1,t/.004)
    nz=lambda lo,hi,k,a:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.standard_normal(len(t)))*np.exp(-t*k)*np.minimum(1,t/a)
    def put(y,at,g):
        i=int(at*SR); 
        if i+len(y)<N: x[i:i+len(y)]+=y*g
    for b in range(first,bars-2):
        s=b*4*sp
        put(kick,s,.20); put(kick,s+2.59*sp,.13)
        for q in(1,3): put(nz(900,4200,17,.006),s+q*sp+.012,.10)
        for q in range(8): put(nz(5000,9000,45,.002),s+(q*.5+(.09 if q%2 else 0))*sp,.028 if q%2 else .018)
    air=sosfilt(butter(1,[200,2200],'band',fs=SR,output='sos'),r.standard_normal(N))*.0035
    return np.stack([x+air,x+np.roll(air,900)],1).astype(np.float32)
S={ # 名前:(題, bpm, 小節, 楽器{prog,音量,左右,残響,音源,高音を落とす}, 作り方)
 'library':('図書館（集中）',63,40,dict(pf=(0,1.,0,.45,'kw',5200),st=(48,.5,0,.8,'gm',2200)),library),
 'morning':('朝の講堂',76,40,dict(pf=(0,.9,0,.4,'kw',9000),st=(48,.34,-.1,.8,'gm',5000),vc=(42,.3,.25,.6,'gm',3000),fl=(73,.3,.2,.8,'gm',7000)),morning),
 'courtyard':('中庭（ひと休み）',80,40,dict(gt=(24,1.,-.1,.35,'gm',7000),fl=(73,.8,.25,.8,'gm',6000),hp=(46,.8,.3,.6,'gm',6000),gl=(9,2.4,-.3,.9,'gm',7000)),courtyard),
 'night':('夜の自習室',68,40,dict(ep=(4,.8,0,.4,'gm',2600),bs=(32,.8,0,.05,'gm',900),pd=(89,.6,0,.6,'gm',1800),pf=(0,1.7,.1,.5,'kw',4200)),night)}
for k in(sys.argv[1:] or S):
    title,bpm,bars,parts,fn=S[k]; dry,rv,N=run(k,title,bpm,bars,parts,fn)
    finish(k,title,dry,rv,extra=beat(bars,60/bpm,N) if k=='night' else None)
