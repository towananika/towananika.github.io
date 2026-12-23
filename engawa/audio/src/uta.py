"""えんがわの四つの唱歌の楽譜。音は [音, 拍, 言葉]（四分音符＝1拍）。言葉が '-' の音は前の言葉をのばす。"""
import re
N={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}
def notes(s,tr=0):
    """'c4:4. d4:8' → [(60+tr,1.5),...]"""
    out=[]
    for w in s.split():
        p,d=w.split(':'); dot=d.endswith('.'); q=4/int(d.rstrip('.'))*(1.5 if dot else 1)
        if p=='r': out.append((None,q)); continue
        m=re.match(r'([a-g])([b#]?)(\d)',p); out.append((12*(int(m[3])+1)+N[m[1]]+{'':0,'b':-1,'#':1}[m[2]]+tr,q))
    return out
def kana(s):
    return re.findall(r'[ァ-ヶ][ャュョ]?|-',s)
def line(mel,words):
    w=kana(words); out=[]; i=0
    for m,d in mel:
        if m is None: out.append((None,d,'')); continue
        l=w[i]; i+=1
        out.append((m,d,l))
    assert i==len(w),(words,i,len(w)); return out
def chd(s):
    """'D:3 A7:1' → [(名前,拍)]"""
    return [(a,float(b)) for a,b in (w.split(':') for w in s.split())]
SONGS={}
# ── 春 朧月夜（1914 尋常小学唱歌 第六学年用。詞 高野辰之、曲 岡野貞一）ニ長調 3/4 弱起
m=notes('''e4:8 e4:8 c4:4. d4:8 e4:8 g4:8 g4:8 a4:8 g4:4 d4:4 e4:4. c4:8 d4:8 g4:8 e4:2 g4:8 g4:8
 e4:4. f4:8 g4:8 c5:8 c5:8 d5:8 c5:4 g4:4 a4:4. e4:8 d4:8 d4:8 c4:2 g4:8 g4:8
 c5:4. c5:8 c5:8 d5:8 c5:8 a4:8 g4:4 g4:8 e4:8 g4:4. a4:8 e4:8 e4:8 d4:2 c4:8 d4:8
 e4:4. c4:8 e4:8 f4:8 g4:8 c5:8 a4:4 g4:4 a4:4. e4:8 d4:8 d4:8 c4:2''',2)
SONGS['haru']=dict(title='朧月夜',bpm=72,pick=1,bar=3,mel=m,
 words=['ナノ ハナバタケ-ニ イリヒウスレ ミワ タスヤマノ-ハ カスミフカシ ハル カゼソヨフ-ク ソ-ラヲミレバ ユウ ヅキカカリ-テ ニオイアワシ',
        'サト ワノホカゲ-モ モリノイロモ タナ カノコミチ-ヲ タドルヒトモ カワ ズノナクネ-モ カ-ネノオトモ サナ ガラカスメ-ル オボロヅキヨ'],
 ch=chd('D:3 D:2 A7:1 D:2 A7:1 D:3 D:3 G:2 D:1 G:2 A7:1 D:3 Bm:3 G:1 D:2 D:2 Bm:1 A7:3 D:3 D:1 G:1 D:1 G:2 A7:1 D:3'),
 lead=3016,second=3002,inst='haru')
# ── 夏 浜辺の歌（詞 林古溪、曲 成田為三、1918 出版）ヘ長調 6/8 弱起。原曲は変イ長調
A='''eb4:8 eb4:4 ab4:16 bb4:16 c5:4 bb4:16 ab4:16 bb4:4 f4:8 ab4:4 g4:16 f4:16 eb4:4 ab4:8 c5:4 bb4:16 ab4:16 bb4:2 r:8 '''
B='''eb4:8 eb4:4 ab4:16 bb4:16 c5:4 bb4:16 ab4:16 bb4:4 f4:8 ab4:4 g4:16 f4:16 eb4:4 c5:8 eb4:4 bb4:8 ab4:2 r:8 '''
C='''eb5:8 eb5:4 bb4:8 eb5:4 b4:8 eb5:4. c5:4 f5:8 f5:4 db5:8 ab4:4 bb4:8 eb5:2 r:8 '''
W1='- -'
SONGS['natsu']=dict(title='浜辺の歌',bpm=58,pick=.5,bar=3,mel=notes(A+B+C+B,-3),
 words=['ア シタ-ハマ-ベ ヲサマ-ヨ-エ--バ ム カシ-ノコ-ト ゾシノ-バ-ル-ル カ ゼノオトヨ-ク モノサマヨ ヨ スル-ナミ-モ カイノ-イ-ロ-モ',
        'ユ ウベ-ハマ-ベ ヲモト-オ-レ--バ ム カシ-ノヒ-ト ゾシノ-バ-ル-ル ヨ スルナミヨ-カ エスナミヨ ツ キノ-イロ-モ ホシノ-カ-ゲ-モ'],
 ch=chd('F:3 Gm:1.5 Bb:1.5 F:3 C7:3 F:3 Gm:1.5 Bb:1.5 F/C:1.5 C7:1.5 F:3 C:1.5 C+:1.5 F:3 Bb:1.5 G7:1.5 C7:3 F:3 Gm:1.5 Bb:1.5 F/C:1.5 C7:1.5 F:3'),
 lead=3009,second=3016,inst='natsu')
# ── 秋 紅葉（1911 尋常小学唱歌 第二学年用。詞 高野辰之、曲 岡野貞一）ヘ長調 4/4
m=notes('''a4:4 g4:8 f4:8 g4:4 a4:4 f4:2 c4:4 r:4 f4:4 e4:8 f4:8 g4:4 c5:4 a4:4 g4:8 f4:8 g4:4 r:4
 a4:4 g4:8 f4:8 g4:4 a4:4 f4:2 c4:4 r:4 f4:4 e4:8 f4:8 g4:4 c5:4 a4:4 g4:4 f4:4 r:4
 c5:4 a4:8 bb4:8 c5:4 d5:4 c5:2 a4:4 r:4 c5:4 d5:8 c5:8 a4:4 g4:8 f4:8 g4:4 a4:4 g4:4 r:4
 c5:4 d5:8 c5:8 a4:4 g4:4 f4:2 c4:4 r:4 f4:4 e4:8 f4:8 a4:4 g4:4 f4:2.''')
SONGS['aki']=dict(title='紅葉',bpm=84,pick=0,bar=4,mel=m,
 words=['アキノユウヒニ テル-ヤマモミ-ジ コイモウスイモ カズ-アルナカニ マツヲイロドル カエ-デヤ-ツタハ ヤマノフモトノ スソ-モヨウ',
        'タニノナガレニ チリ-ウクモミ-ジ ナミニユラレテ ハナ-レテヨッテ アカヤキイロノ イロ-サマ-ザマニ ミズノウエニモ オル-ニシキ'],
 ch=chd('F:4 Dm:4 Bb:2 C7:2 F:2 C:2 F:4 Dm:4 Bb:2 C7:2 F:1 C7:1 F:2 F:3 Bb:1 F:4 F:4 C:4 F:3 C7:1 Dm:4 Bb:2 F/C:1 C7:1 F:4'),
 lead=3023,second=3009,inst='aki')
# ── 冬 故郷（1914 尋常小学唱歌 第六学年用。詞 高野辰之、曲 岡野貞一）ト長調 3/4
m=notes('''g4:4 g4:4 g4:4 a4:4. b4:8 a4:4 b4:4 b4:4 c5:4 d5:2 r:4 c5:4 d5:4 e5:4 b4:4. c5:8 b4:4 a4:4 a4:4 f#4:4 g4:2 r:4
 a4:8 g4:8 a4:4 d4:4 g4:8 a4:8 b4:4 b4:4 c5:8 b4:8 c5:4. e5:8 d5:8 c5:8 b4:4 r:4 d5:4 d5:4 d5:4 g4:4. a4:8 b4:4 c5:4 c5:4 a4:4 g4:2.''',-1)
SONGS['fuyu']=dict(title='故郷',bpm=76,pick=0,bar=3,mel=m,
 words=['ウサギオイシ カノヤマ コブナツリシ カノカワ ユ-メワ イ-マモ メ-グ-リ-テ ワスレガタキ フルサト',
        'イカニイマス チチハハ ツツガナシヤ トモガキ ア-メニ カ-ゼニ ツ-ケ-テ-モ オモイイズル フルサト',
        'ココロザシヲ ハタシテ イツノヒニカ カエラン ヤ-マワ ア-オキ フ-ル-サ-ト ミズワキヨキ フルサト'],
 ch=chd('F#:3 C#7:3 F#:2 C#7:1 F#:3 B:3 F#:3 C#7:3 F#:3 C#7:3 F#:3 B:3 F#:3 F#:3 D#m:3 G#m:2 C#7:1 F#:3'),
 lead=3002,second=3009,inst='fuyu')
PC={'C':0,'C#':1,'Db':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'Bb':10,'B':11}
Q={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'+':[0,4,8],'m7':[0,3,7,10]}
def chord(n):
    """(根音の低い音, 音の種類)"""
    n,_,b=n.partition('/'); r=re.match(r'[A-G][#b]?',n)[0]; pcs=[(PC[r]+x)%12 for x in Q[n[len(r):]]]
    bass=PC[b] if b else PC[r]; return 36+(bass-0)%12+(12 if (bass%12)<4 else 0),pcs
for k,s in SONGS.items():
    s['v']=[line(s['mel'],w) for w in s['words']]
    L=sum(d for _,d in s['mel']); C_=sum(d for _,d in s['ch'])
    s['len']=C_; assert abs(L-(C_+0*s['pick']))<=s['bar'],(k,L,C_)
if __name__=='__main__':
    for k,s in SONGS.items(): print(k,s['title'],'旋律',sum(d for _,d in s['mel']),'和音',s['len'],'音域',min(m for m,_ in s['mel'] if m),max(m for m,_ in s['mel'] if m))
