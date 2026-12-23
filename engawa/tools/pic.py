"""景色の絵 → 画面用。絵（webp）と、R＝近さ・G＝水・B＝風でゆれる所 をまとめた1枚（webp 可逆）を作る。
使い方：python3 pic.py <絵と _d.png のある所> <出す所>。近さ（_d.png）は Depth Anything V2 small（Apache-2.0）で作った"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
src,out=sys.argv[1:3]
WATER=dict(fuyu=((900,506),[(215,312),(300,322),(530,375),(700,405),(900,432),(900,500),(760,468),(560,415),(380,368),(235,335)]),
 natsu=((800,450),[(0,192),(410,194),(600,222),(560,240),(300,284),(0,318)]),
 aki=((900,492),[(345,345),(470,305),(500,330),(560,350),(620,380),(900,412),(900,482),(700,482),(520,452),(440,440),(340,440)]),haru=None)
SWAY=dict(haru=((800,450),[(0,285),(200,300),(480,370),(800,385),(800,450),(0,450)]),
 natsu=((800,450),[(560,320),(800,290),(800,450),(140,450),(420,375)]),
 aki=((900,492),[(120,0),(480,0),(480,95),(360,185),(180,190),(60,60)]),fuyu=None)
def mask(m,size,blur):
    im=Image.new('L',size,0)
    if m: ImageDraw.Draw(im).polygon([(x*size[0]/m[0][0],y*size[1]/m[0][1]) for x,y in m[1]],fill=255); im=im.filter(ImageFilter.GaussianBlur(blur))
    return im
for k in WATER:
    im=Image.open(f'{src}/{k}.png').convert('RGB'); W=2000 if k=='aki' else 2400; H=round(im.size[1]*W/im.size[0])
    if k=='haru':   # 朧月：月のまわりをにじませる
        s=im.size[0]/800; cx,cy=272*s,124*s; g=Image.new('L',im.size,0); d=ImageDraw.Draw(g)
        d.ellipse([cx-30*s,cy-30*s,cx+30*s,cy+30*s],fill=235); g=g.resize((672,378)).filter(ImageFilter.GaussianBlur(9)).resize(im.size)
        im=Image.composite(im.resize((672,378)).filter(ImageFilter.GaussianBlur(2.2)).resize(im.size,3),im,g)
        h=Image.new('L',(672,378),0); q=672/800; ImageDraw.Draw(h).ellipse([(272-34)*q,(124-34)*q,(272+34)*q,(124+34)*q],fill=120); h=h.filter(ImageFilter.GaussianBlur(20)).resize(im.size)
        im=Image.composite(Image.new('RGB',im.size,(255,240,214)),im,h)
    im.resize((W,H),3).save(f'{out}/{k}.webp',quality=80,method=6)
    d=Image.open(f'{src}/{k}_d.png').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    Image.merge('RGB',(d,mask(WATER[k],d.size,7),mask(SWAY[k],d.size,14))).save(f'{out}/{k}-d.webp',lossless=True,method=6)
    im.resize((24,14),3).resize((1,1),2); print(k,(W,H),im.resize((1,1),2).getpixel((0,0)))
