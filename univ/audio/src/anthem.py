import json,sys
from orch import *
C=chords()
P={k:Mid(p,i) for i,(k,p) in enumerate(dict(piano=0,str=48,vc=42,cb=43,horn=60,tpt=56,flute=73,glock=9,harp=46,timp=47,choir=52).items())}
def tt(b): return T_(b)
def play(k,b,d,m,v,leg=.98): P[k].n(tt(b),(tt(b+d)-tt(b))*leg,m,v)
def lev(b): # 大きさの流れ
    return .8 if b<16 else .62 if b<48 else .8 if b<80 else .85 if b<88 else .95 if b<120 else 1.08 if b<152 else 1.18
MEL=seq(INTRO,0)+seq([(m,d) for m,d in MID],B_MID)
HI,HTe,HB=harmony([(m,d,'') for m,d in INTRO],0,CHINTRO,0)
A2,T2,B2=harmony(V2,B_V2,CH,B_V2); AT,TT_,BT=harmony(TAG,B_TAG,CHTAG,B_TAG)
A1,T1,B1=harmony(V1,B_V1,CH,B_V1)
# 前奏・間奏：弦の旋律とホルン
for b,d,m,_ in MEL:
    play('str',b,d,m,78); play('str',b,d,m+12,58); play('horn',b,d,m-12 if m>69 else m,60)
    if b<16: play('flute',b,d,m+12,62)
for L in(HI,HTe):
    for b,d,m,_ in L: play('str',b,d,m,60)
# 和音の土台
for s,d,n in C:
    bass,pcs=T[n]; v=lev(s)
    low=bass-12 if bass>=47 else bass
    if s>=16 or True:
        play('vc',s,d,bass,int(66*v)); 
        if s<16 or s>=48: play('cb',s,d,low if low>=28 else bass,int(64*v))
    vo=[]; 
    for p in pcs[:3]:
        x=55+(p-55)%12; vo.append(x)
    if s>=16:
        for x in vo: play('str',s,d,x,int((40 if s<48 else 54)*v))
    if s>=120 or s<8 and False:
        for x in vo: play('horn',s,d,x-0,int(56*v))
# ピアノ：1番は分散和音、2番は和音をきざむ
for s,d,n in C:
    bass,pcs=T[n]; v=lev(s); up=[60+(p-60)%12 for p in pcs[:3]]; up.sort()
    P['piano'].ped(tt(s)+.03,True); P['piano'].ped(tt(s+d)-.04,False)
    play('piano',s,d,bass,int(62*v)); play('piano',s,d,bass-12 if bass>=40 else bass,int(50*v))
    if s<152 and not(s<16):
        pat=[0,1,2,1]; i=0; x=0
        while x<d-1e-6:
            if s<88: play('piano',s+x,.5,([bass+12]+up if x==0 else up)[pat[i%4]%3],int((44 if x%1 else 50)*v),1.1); x+=.5
            else:
                for u in up: play('piano',s+x,1,u,int((56 if x==0 else 46)*v)); 
                x+=1
            i+=1
    else:
        for u in up: play('piano',s,d,u,int(58*v))
# 1番の後半から：対旋律のフルート、2番は旋律をそっと重ねる
for b,d,m,_ in A1:
    if 48<=b<80: play('flute',b,d,m+12,int(44))
for b,d,m,_ in seq(V2,B_V2): play('str',b,d,m,60); play('str',b,d,m+12,50 if b>=120 else 38)
for b,d,m,_ in seq(V2,B_V2)+seq(TAG,B_TAG):
    if b>=120: play('tpt',b,d,m,54 if b<152 else 66)
for b,d,m,_ in seq(TAG,B_TAG): play('str',b,d,m,76); play('str',b,d,m+12,70)
for L in(AT,TT_):
    for b,d,m,_ in L: play('horn',b,d,m,66); play('str',b,d,m,62)
# うっすら合唱の厚み（言葉なし）
for L in(A2,T2,AT,TT_):
    for b,d,m,_ in L: play('choir',b,d,m,40 if b<152 else 52)
# 鐘・ティンパニ・ハープ
for b,m in[(0,86),(16,81),(48,86),(88,86),(120,86),(152,86),(158,86),(158,90)]: play('glock',b,3,m,46)
for b in(48,120,158):
    for i,m in enumerate([50,57,62,66,69,74,78,81]): P['harp'].n(tt(b)-.32+i*.045,1.5,m,60)
for b,m,v in[(12,45,60),(14,45,66),(84,45,60),(86,45,72),(88,50,74),(104,47,56),(116,45,60),(118,45,72),(120,50,84),(136,43,66),(150,45,74),(152,43,84),(156,45,86),(157,45,92)]: play('timp',b,1,m,v)
def roll(b0,b1,m,v0,v1):
    t=tt(b0); e=tt(b1); k=0
    while t<e: P['timp'].n(t,.2,m,v0+(v1-v0)*(t-tt(b0))/(e-tt(b0)),.004); t+=.075
roll(158,162,50,40,88); play('timp',162,2,50,96)
END_T=tt(164)
N=int((END_T+4.5)*SR)
G=dict(piano=(.75,.0,.25),str=(.55,0,.5),vc=(.55,.25,.4),cb=(.6,.3,.3),horn=(.5,-.3,.6),tpt=(.5,.25,.6),flute=(.45,-.15,.6),glock=(3.,.3,.7),harp=(.5,-.35,.5),timp=(.75,.1,.5),choir=(.35,0,.7))
IR=hall()
dry=np.zeros((N,2),np.float32); rv=dry.copy()
from concurrent.futures import ThreadPoolExecutor
def r(k):
    # 弦・合唱は少しふくらむ（長い音の中で）
    return k,P[k].render('st_'+k,KW if k=='piano' else SF)
with ThreadPoolExecutor(4) as ex:
    for k,x in ex.map(r,[k for k in P if P[k].ev]):
        g,p,w=G[k]; x=x*np.array([1-max(0,p)*.6,1+min(0,p)*.6],np.float32)
        rms=np.sqrt((x**2).mean()); print(k,'rms',round(20*np.log10(rms*g+1e-9),1))
        add(dry,x,0,g); add(rv,x,0,g*w)
np.save('/tmp/w/out/inst_dry.npy',dry); 
inst=dry; add(inst,wet(rv,IR),0,.55); np.save('/tmp/w/out/inst.npy',inst)
def fade(x):
    n=int(2.5*SR); x[-n:]*=np.linspace(1,0,n)[:,None]**1.5; return x
tag=dict(title='現来書院 校歌「現と来の光」（伴奏）',artist='現来書院 / Genrai Academy',date='2026')
save(fade(inst.copy()),'anthem-inst',-17,112,tag)
if 'inst' in sys.argv: sys.exit()
meta=json.load(open('/tmp/w/out/meta.json'))
vd=np.zeros((N,2),np.float32); vr=vd.copy(); rg=random.Random(5)
from scipy.signal import butter,sosfilt
hp=butter(2,110,'high',fs=SR,output='sos')
PAN=dict(ritsu=0,sora=-.35,cul=.35,metan=-.55,take=.45,akashi=-.45,mesuo=.15)
GA=dict(v1=1.,v1r=.55,v2S=1.05,v2A=.62,v2T=.6,v2B=.62,tagS=1.1,tagA=.7,tagT=.68,tagB=.7)
for n,t0 in meta.items():
    x=np.load(f'/tmp/w/out/{n}.npy'); sec,who=n.split('_'); x=sosfilt(hp,x).astype(np.float32)
    on=np.abs(x)>.01; x=x/ (np.sqrt((x[on]**2).mean())+1e-9)*.08
    lead=who=='ritsu'
    # 1番のはじめは独唱、5行目（とわのひかり）から人がふえる
    if sec=='v1' and not lead:
        e=np.clip((np.arange(len(x))/SR+t0-(tt(48)-.4))/.3,0,1); x=x*e*.75
    # 少しずらした重ね（1人を2人に聞かせる）
    for rep in range(1 if (sec=='v1' and lead) else 2):
        dt=0 if rep==0 else .018+rg.random()*.014; c=0 if rep==0 else rg.uniform(-9,9)
        y=x if rep==0 else np.interp(np.arange(0,len(x),2**(c/1200)),np.arange(len(x)),x).astype(np.float32)
        s=pan(y,PAN[who]*(1 if rep==0 else -.8))*GA[sec]*(1 if rep==0 else .38)*(1.6 if lead else .75)
        add(vd,s,t0+dt); add(vr,s,t0+dt)
# 校名の行（どちらも4行目）は、独唱を前に出し、伴奏をさげる。校名が聞きとれるように
def line4(lo,hi):
    t=np.arange(N)/SR; g=np.zeros(N,np.float32)
    for a,b in((64,80),(136,152)): g=np.maximum(g,np.clip(np.minimum((t-tt(a)+.6)/.6,(tt(b)-t)/.6),0,1))
    return (lo+(hi-lo)*g)[:,None].astype(np.float32)
for sec,ln in(('v1',0),('v2S',0)):
    x=sosfilt(hp,np.load(f'/tmp/w/out/{sec}_ritsu.npy')).astype(np.float32); on=np.abs(x)>.01; x=x/np.sqrt((x[on]**2).mean())*.08
    y=np.zeros((N,2),np.float32); add(y,pan(x,0),meta[f'{sec}_ritsu']); vd+=y*line4(0,1.3)
voc=vd*.9; add(voc,wet(vr,IR),0,.24)
def act(x): 
    e=(x**2).mean(1); e=e[int(tt(16)*SR):int(tt(80)*SR)]; return 10*np.log10(e.mean())
d=act(voc)-act(inst); print('voice - inst before',round(d,1)); inst2=inst*10**((d-4.5)/20)   # 歌を伴奏より4.5dB前に
inst2=inst2*line4(1,.68)
save(fade(voc+inst2),'anthem',-16,128,{**tag,'title':'現来書院 校歌「現と来の光」','comment':'歌声: VOICEVOX:波音リツ / 九州そら / WhiteCUL / 四国めたん / 玄野武宏 / 雀松朱司 / 剣崎雌雄'})
