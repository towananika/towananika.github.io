"""家に灯がともる時の短い音楽。使い方： LIGHT_W=音源のフォルダ（music/README.md） python3 lamp.py → /tmp/lamp.wav"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'music', 'src'))
from band import *; import soundfile as sf
pf=Part('pf','piano',0,0,.8,7000)
for t,d,m,v in((0,6,38,42),(0,6,50,44),(0,5.8,62,60),(.75,5,69,66),(1.6,4.4,67,60),(2.5,3.6,66,52),(2.5,3.6,74,46)): pf.n(t,d,m,v)
pf.ped(0,6); x=mix('lamp',[pf],7.5,(3,5000),.6); x=x/abs(x).max()*.4; k=int(2*SR); x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]**2; sf.write('/tmp/lamp.wav',x,SR)
