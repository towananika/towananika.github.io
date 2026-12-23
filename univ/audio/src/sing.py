import json,urllib.request as u,numpy as np,io,soundfile as sf,sys
from concurrent.futures import ThreadPoolExecutor
from song import *
FPS=93.75; API='http://localhost:50021'
def post(p,b):
    r=u.Request(API+p,json.dumps(b).encode(),{'Content-Type':'application/json'}); return u.urlopen(r,timeout=600).read()
def part(name,line,speaker,tr):
    """line: [(拍,長さ,音,言葉)] 4小節ずつに分けて歌わせる。tr: 先生の声域に合わせる移調（あとで戻す）"""
    t0=T_(line[0][0])-.5; notes=[{'key':None,'frame_length':0,'lyric':''}]; pos=round(.5*FPS); notes[0]['frame_length']=pos
    for k,(b,d,m,l) in enumerate(line):
        a=round((T_(b)-t0)*FPS); e=round((T_(b+d)-t0)*FPS); 
        phrase=((b+d-line[0][0])%8==0)          # 2小節ごとに息つぎ
        cut=round(.17*FPS) if phrase else 0
        if a>pos: notes.append({'key':None,'frame_length':a-pos,'lyric':''})
        notes.append({'key':m+tr,'frame_length':e-a-cut,'lyric':l}); pos=e-cut
    notes.append({'key':None,'frame_length':60,'lyric':''})
    q=json.loads(post('/sing_frame_audio_query?speaker=6000',{'notes':notes}))
    k=2**(-tr/12); q['f0']=[f*k for f in q['f0']]
    q['outputSamplingRate']=48000; q['outputStereo']=False
    w=post(f'/frame_synthesis?speaker={speaker}',q)
    x,sr=sf.read(io.BytesIO(w)); assert sr==48000
    np.save(f'/tmp/w/out/{name}.npy',np.float32(x)); return name,t0,len(x)/sr
if __name__=='__main__':
    a1=seq(V1,B_V1); a2=seq(V2,B_V2); tg=seq(TAG,B_TAG)
    H2=harmony(V2,B_V2,CH,B_V2); HT=harmony(TAG,B_TAG,CHTAG,B_TAG)
    jobs=[]
    lo=lambda L:[(b,d,m-12,l) for b,d,m,l in L]
    F={'ritsu':3009,'sora':3016,'cul':3023}; M={'take':3011,'akashi':3052,'mesuo':3021}
    for n,s in F.items(): jobs.append((f'v1_{n}',a1,s,0))
    for n in('take','akashi'): jobs.append((f'v1r_{n}',lo([x for x in a1 if x[0]>=B_V1+32]),M[n],12))
    for sec,mel,h in(('v2',a2,H2),('tag',tg,HT)):
        for n,s in F.items(): jobs.append((f'{sec}S_{n}',mel,s,0))
        jobs+= [(f'{sec}A_metan',h[0],3002,0),(f'{sec}A_cul',h[0],3023,0),
                (f'{sec}T_take',h[1],3011,12),(f'{sec}T_akashi',h[1],3052,12),
                (f'{sec}B_akashi',h[2],3052,12),(f'{sec}B_mesuo',h[2],3021,12)]
    only=sys.argv[1:] 
    if only: jobs=[j for j in jobs if j[0] in only]
    meta={}
    with ThreadPoolExecutor(2) as ex:
        for n,t0,L in ex.map(lambda j:part(*j),jobs): meta[n]=t0; print(n,round(t0,2),round(L,1),flush=True)
    if not only: json.dump(meta,open('/tmp/w/out/meta.json','w'))
