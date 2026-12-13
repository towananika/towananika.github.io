import sys,subprocess,os
from gtts import gTTS
d=sys.argv[1]; out=sys.argv[2]
lines=[l.rstrip('\n').split('|') for l in open(os.path.join(d,'script.txt'),encoding='utf8') if l.strip()]
parts=[]
for i,(lang,text,gap) in enumerate(lines):
    mp=os.path.join(d,f'p{i:03d}.mp3'); wv=os.path.join(d,f'p{i:03d}.wav')
    if not os.path.exists(mp): gTTS(text,lang=lang).save(mp)
    tempo='1.12' if lang=='ja' else '0.95'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',mp,'-af',f'atempo={tempo},apad=pad_dur={gap}','-ar','24000','-ac','1',wv],check=True)
    parts.append(wv)
lst=os.path.join(d,'list.txt'); open(lst,'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',lst,'-c:a','libmp3lame','-b:a','48k',out],check=True)
