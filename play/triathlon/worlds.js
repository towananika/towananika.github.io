(()=>{var R0=Object.create;var cu=Object.defineProperty;var P0=Object.getOwnPropertyDescriptor;var I0=Object.getOwnPropertyNames;var L0=Object.getPrototypeOf,D0=Object.prototype.hasOwnProperty;var hu=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Sn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var B0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of I0(t))!D0.call(i,s)&&s!==e&&cu(i,s,{get:()=>t[s],enumerable:!(n=P0(t,s))||n.enumerable});return i};var Tn=(i,t,e)=>(e=i!=null?R0(L0(i)):{},B0(t||!i||!i.__esModule?cu(e,"default",{value:i,enumerable:!0}):e,i));var fl=Sn((r2,ul)=>{(function(i){"use strict";let t=(h,p,g)=>h.map((T,v)=>T+p[v]*(g??1)),e=(h,p)=>h.map((g,T)=>g-p[T]),n=(h,p)=>h[0]*p[0]+h[1]*p[1]+h[2]*p[2],s=h=>{let p=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/p,h[1]/p,h[2]/p]},r=(h,p)=>[h[1]*p[2]-h[2]*p[1],h[2]*p[0]-h[0]*p[2],h[0]*p[1]-h[1]*p[0]],o=(h,p,g)=>h.map((T,v)=>T+(p[v]-T)*g),a=(h,p,g)=>h+(p-h)*g,c=(h,p,g)=>Math.max(p,Math.min(g,h)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function u(h,p,g){let T=s(o(p,s(t(h,p,.42)),g)),v=n(T,h),f=c(v,-.342,.588),m=s(r(h,[1,0,0])),b=e(T,h.map(P=>P*v)),S=n(b,m)>.02?s(b):m;return s(t(S.map(P=>P*Math.sqrt(1-f*f)),h,f))}function d(h,p){let g=h.q,T=s(g.sp),v=(y,A,E)=>{let _=[Math.cos(A),E||0,-Math.sin(A)],z=n(y,_);return s(e(_,[y[0]*z,y[1]*z,y[2]*z]))},f=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),m=v(T,g.pt||0,(g.pdrop||0)*.6),b={};b.pel=[0,0,0],b.wai=t(b.pel,T,l.lo);let S=s(g.ch),P=v(S,g.tw||0,-(g.pdrop||0)*.5),M=r(P,S),x=s(g.hd);b.che=t(b.wai,S,l.up),b.nec=t(t(b.che,s(o(S,x,.4)),l.neck),M,.008),b.hea=t(t(b.nec,x,l.head*.92),[0,0,1],.012);for(let[y,A]of[["L",1],["R",-1]]){let E=g["g"+y]||0,_=s(g["a"+y]),z=Math.max(0,_[1]+.25);b["sh"+y]=t(t(t(b.che,P,(l.sh-z*.022)*A),S,-.034+z*.05+(g.br||0)*.02),M,E),b["el"+y]=t(b["sh"+y],_,l.ua);let O=s(g["f"+y]);b["wr"+y]=t(b["el"+y],O,l.fa),b["fd"+y]=O,b["ha"+y]=t(b["wr"+y],O,.075),b["hi"+y]=t(t(b.pel,f,l.hip*A),T,-.03);let Y=s(g["t"+y]),q=s(g["s"+y]);b["kn"+y]=t(b["hi"+y],Y,l.thigh),b["an"+y]=t(b["kn"+y],q,l.shin);let J=g["p"+y],Z=g["y"+y]||0,j=[Math.sin(Z),0,Math.cos(Z)],nt=s(e(j,[q[0]*n(j,q)*.3,q[1]*n(j,q)*.3,q[2]*n(j,q)*.3])),$=g["d"+y]?s(g["d"+y]):u(q,j,c(J,0,1)),tt=s(r([1,0,0],$));!g["d"+y]&&tt[1]>0&&Math.abs(tt[1])>.02&&J<.2&&tt.forEach((ut,at)=>tt[at]=-ut);let st=n(tt,q)<0?tt.map(ut=>-ut):tt;b["fw"+y]=$,b["so"+y]=st,b["tw"+y]=g["e"+y]?s(g["e"+y]):s(t($,st,-.62*c(J,0,1)*(q[2]<-.1&&q[1]<-.5?1:.25))),b["he"+y]=t(t(b["an"+y],$,-.052),st,l.ank),b["ba"+y]=t(t(b["an"+y],$,.098),st,l.ank),b["to"+y]=t(b["ba"+y],b["tw"+y],.062),b["b0"+y]=b["he"+y],b["b1"+y]=t(b["ba"+y],st,.004),b["b2"+y]=b["to"+y]}let C=9;for(let y of["b0L","b1L","b2L","b0R","b1R","b2R"])C=Math.min(C,b[y][1]);h.lo!=null&&(C=h.lo);let N=g.w>=0?a(b.anL[2],b.anR[2],g.w):0,D=Math.cos(h.yaw),R=Math.sin(h.yaw),w=Math.cos(h.bank||0),I=Math.sin(h.bank||0),F=y=>{let A=y[1]-C,E=y[0]*w-A*I,_=y[0]*I+A*w,z=y[2]-N;return[E*D+z*R+p[0],_,-E*R+z*D+p[2]]},B=F([0,0,0]),U=y=>e(F(y),B),k={},V=/^(so|fw|tw|fd)[LR]$/;for(let y in b)k[y]=V.test(y)?U(b[y]):F(b[y]);k.low=C,k.up=U(T),k.left=U(m),k.cu=U(S),k.cl=U(P),k.cf=U(M),k.pf=U(r(m,T)),k.hu=U(x);let W=g.hy||0,L=[Math.sin(W),0,Math.cos(W)],G=n(x,L);return k.hf=U(s(e(L,x.map(y=>y*G)))),k.bodyL=U([1,0,0]),k.ground=[p[0],0,p[2]],k}i.LightJoints={L:l,joints:d},typeof ul<"u"&&ul.exports&&(ul.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var od=Sn((o2,dl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof hu<"u"&&fl();function s(r,o,a,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,u=a||0,d=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*u],br:.25*u});return n.joints({q:d,yaw:o||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof dl<"u"&&dl.exports&&(dl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var ad=Sn((l2,pl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,c=9.8,l=.052,u=.062,d=(A,E,_)=>Math.max(E,Math.min(_,A)),h=(A,E,_)=>A+(E-A)*_,p=A=>(A=d(A,0,1),A*A*(3-2*A)),g=A=>(A%1+1)%1,T=A=>{let E=Math.hypot(...A)||1;return A.map(_=>_/E)},v=(A,E,_)=>T(A.map((z,O)=>h(z,E[O],_)));function f(A,E){let _=0;for(;_<A.length-2&&A[_+1][0]<=E;)_++;let z=A[_],O=A[_+1],Y=A[_-1]||[2*z[0]-O[0],z[1]],q=A[_+2]||[2*O[0]-z[0],O[1]],J=O[0]-z[0],Z=d((E-z[0])/J,0,1),j=(O[1]-Y[1])/(O[0]-Y[0])*J,nt=(q[1]-z[1])/(q[0]-z[0])*J,$=Z*Z,tt=$*Z;return(2*tt-3*$+1)*z[1]+(tt-2*$+Z)*j+(-2*tt+3*$)*O[1]+(tt-$)*nt}let m={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},b=A=>Math.min(.62+.205*A,1.6+.051*A),S=A=>Math.min(.95,.59+.055*A),P=5.4,M=(n+s)*.997,x=64,C=.17,N=-.27,D=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function R(A,E){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},m,A),size:E||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:C,b:2,g:!0},R:{z:N,b:22,g:!0}}}}function w(A,E){let _=D[0],z=D[1],O=p(E),Y=h(_.px,z.px,O);A.on=!1,A.set=O,A.f.L.z=C-Y,A.f.R.z=N-Y,A.slope=0,A.load=1,A.f.L.b=h(_.bL,z.bL,O),A.f.R.b=h(_.bR,z.bR,O),A.px=Y*A.size}function I(A){A.on=!0,A.t=0,A.ph=.5,A.acc=.9,A.f.L.g=!0,A.f.R.g=!1,A.f.L.len=A.f.L.z+.5,A.f.L.z0=A.f.L.z,A.f.R.u0=.5,A.f.L.b0=null}let F=(A,E,_,z)=>4+1.55*Math.max(0,A-5.5)+Math.atan(E/c)/t+Math.atan(.0049*_*Math.abs(_)/c)/t+z*(z>0?26:17),B=A=>-.05-.27*Math.max(0,A.acc)+.16*Math.max(0,-A.acc)+(A.CL||S(A.v))*.47,U=A=>p(Math.max(0,A.acc)/.5),k=3.9;function V(A,E,_){let z=Math.max(0,E.v)/A.size;A.t+=_,A.v=z,A.acc+=(d((E.a||0)/P,-.6,1)-A.acc)*(1-Math.exp(-_/.1)),A.slope+=((E.slope||0)-A.slope)*(1-Math.exp(-_/.15)),A.tired=E.tired||0;let O=A.slope;A.SL=h(b(z),Math.min(b(z),Math.max(.6,z/k)),A.on?U(A):0)*A.st.len*(1-.6*O)*(1-.22*d((Math.abs(E.bend||0)-.35)/.65,0,1)),A.CL=S(z)*(1+1.2*O)*(1+.1*A.tired),A.sd=d(A.CL/(2*A.SL),.12,.42);let Y=z*_,q=A.ph;A.hit="";let J=E.hop;if(A.pre=0,A.leap){let Z=A.leap;A.sd=Z.c2/2,A.ph+=_*(1-Z.c2)/2/Z.tf,Math.floor(A.ph*2)>Z.n&&(A.leap=null,A.abs=1,A.absT=Z.tf)}else{let Z=d(A.sd*2,.05,.98),j=g(A.ph*2);if(A.abs&&j>Z&&(A.abs=0),J&&J.id!==A.did&&A.on){let $=J.d/A.size,tt=g(Z-j),st=Math.max(0,Math.round($/A.SL-tt)),ut=(tt+st)*A.SL;ut>.12&&(A.SL*=d($/ut,.84,1.18)),st===0&&j<Z&&(A.pre=1,A.preT=J.tf)}A.ph+=Y/(2*A.SL);let nt=g(A.ph*2);A.pre&&nt>=Z&&(A.leap={tf:J.tf,c2:Z,n:Math.floor(A.ph*2)},A.did=J.id,A.pre=0)}for(let Z of["R","L"]){let j=Z==="R"?0:.5,nt=g(A.ph+j),$=g(q+j),tt=A.f[Z];nt<$&&(tt.g=!0,tt.out=!1,tt.z=B(A),tt.z0=tt.z,tt.len=A.CL,A.hit=Z==="R"?"right":"left",A.n++),tt.g&&(tt.z-=Y,tt.s=d((tt.z0-tt.z)/tt.len,0,1),(tt.out||tt.z<=tt.z0-tt.len||nt>=Math.max(A.sd,.44))&&(tt.g=!1,tt.u0=Math.min(nt,.6)))}}let W=(A,E)=>(E*15+4*(1-p(A/.25)))*(1-p((A-.3)/.2))+(58+8*E)*Math.pow(p((A-.34)/.86),1.05);function L(A,E,_,z,O){let Y=Math.atan(O||0);z-=A*(O||0);let q,J,Z,j;do q=E*t-Y,J=A-a*Math.cos(q)+o*Math.sin(q)-_,Z=z-(a*Math.sin(q)+o*Math.cos(q)+.004),j=Math.hypot(J,Z),E+=.4;while(j>M&&J<0&&E<x);let nt=j>M;return j=d(j,.3,M),{th:(Math.atan2(J,Z)+Math.acos(d((n*n+j*j-s*s)/(2*n*j),-1,1)))/t,out:nt,kn:180-Math.acos(d((n*n+s*s-j*j)/(2*n*s),-1,1))/t,b:q}}function G(A,E){E=E||{};let _=A.st,z=A.v,O=Math.max(0,A.acc),Y=Math.max(0,-A.acc),q=E.tired||0,J=A.on&&E.dig||0,Z=J*(1-q*.28),j=U(A),nt=A.on?p((J-.62)/.34)*(1-q*.25)*(1-.6*j):0,$=E.br||0,tt=A.slope,st=A.sd,ut=d(z/6.5,0,1.1),at=g(A.ph),xt=D[0],pt=D[1],yt=_.rd||{},Pt=Ht=>h(xt[Ht],pt[Ht]+(yt[Ht]||0),A.set),Ot=A.on?p(A.t/.42):0,K=Math.cos(e*2*at),Dt=A.on?d(.35+z/4,0,1):0,Xt=F(z*A.size,A.acc*P*A.size,E.wind==null?z*A.size:E.wind,tt)+_.lean+15*j+2.2*K*ut,qt=Xt*.93-3*K*ut+q*4+Z*1.5-$*2.2,At=Math.min(Xt*.42,22)-4+q*2.5*(1+Math.sin(e*2*at)*.8)-$*1.5*(J+q)+_.head,me=.17*Dt*_.twist*Math.cos(e*(at-.8))*(1+O*.5+Z*.2),Qt=-me*(1.75+.95*Z+.45*nt+.4*q),zt=A.SL/Math.max(1.2,z),Q=g(at*2),H=d(st*2,.05,.98),ot=zt*H,Mt=A.leap?A.leap.tf:zt-ot,gt=A.leap?Math.sin(Math.PI*d((Q-H)/(1-H),0,1)):0,Tt=c*Mt/2,St=.835-.085*O-.012*q,ft=(Q-H)/(1-H)*Mt,mt=Ht=>Math.min(.1,c*Ht/2*ot/Math.PI*1.1),wt=Math.min(.05,Tt*ot/Math.PI*1.25+.006)*_.bounce*(1+q*.3),Ut=p(Q/H),et=A.pre?h(wt,Math.max(wt,mt(A.preT)),Ut):A.abs?h(Math.max(wt,mt(A.absT)),wt,Ut):wt,dt=Math.sin(Math.PI*d(Q/H,0,1));A.load=A.on?Q<H?1+et*Math.pow(Math.PI/ot,2)/c*dt:0:1;let _t=Q<H?St-et*dt:St+(Tt*ft-c*ft*ft/2)*(A.leap?1:_.bounce);Xt+=3*gt,qt-=2*gt,Ot<1&&(Xt=h(Pt("sp"),Xt,Ot),qt=h(Pt("ch"),qt,Ot),At=h(Pt("hd"),At,Ot),me=h(Pt("pt"),me,Ot),Qt=h(Pt("tw"),Qt,Ot),_t=h(Pt("Y"),_t,Ot));let bt=Q<H?Math.sin(Math.PI*Q/H):0,It=at<.5?-1:1,Lt=It*(.022*bt*ut+.03*q*Math.sin(Math.PI*Q))*Ot,Jt=It*.07*bt*ut*Ot,vt={w:-1,hy:0,ph:at,amp:1,roll:0,pt:me,tw:Qt,pdrop:Jt,px:A.on?0:A.px||0},ee=(Ht,ue)=>[Ht,-Math.cos(ue),Math.sin(ue)],Wt=(25+5.6*Math.min(z,7.6))*_.knee*(1-q*.13)+O*6+Z*(19-15*j)+nt*9+tt*90,Bt=(52+10*Math.min(z,7.4))*_.kick*(1-q*.07)-O*24+Z*8+nt*6;for(let[Ht,ue,an]of[["R",-1,0],["L",1,.5]]){let ge=A.f[Ht],Xi=g(at+an),hs=[Math.sin(ue*.05),0,Math.cos(.05)],us=-.03*Math.sin(Xt*t)-Math.sin(me)*r*ue,fs=_t-.03*Math.cos(Xt*t),ze,dn,pn;vt["y"+Ht]=ue*.05;let ds=Pe=>[hs[0]*Math.cos(Pe),-Math.sin(Pe),Math.cos(Pe)];if(ge.g){A.on&&(ge.b=A.n<1&&Ht==="L"?h(ge.b0=ge.b0==null?ge.b:ge.b0,62,p((ge.s||0)/.95)):W(ge.s||0,O)+60*tt*(1-p((ge.s||0)/.3)));let Pe=L(ge.z,ge.b,us,fs,tt);ze=Pe.th,dn=Pe.kn,pn=ds(Pe.b),ge.th=ze,ge.kn=dn,ge.ba=Pe.b,ge.out=Pe.out&&A.on&&ge.z<0,vt["e"+Ht]=[hs[0],tt-.02,1],vt["p"+Ht]=d(Pe.b/1.1,0,1)}else{let Pe=ge.u=d((Xi-(ge.u0||0))/(1-(ge.u0||0)),0,1),X=.17*Dt*_.twist*Math.cos(e*(an-.8+(ue<0,0)))*(1+O*.5),it=L(B(A),W(0,O)+60*tt,-.03*Math.sin(Xt*t)-Math.sin(X)*r*ue,St-.03,tt),ht={th:ge.th,kn:ge.kn};if(ht.th==null){let ie=L(ge.z,ge.b,us,fs,tt);ht.th=ge.th=ie.th,ht.kn=ge.kn=ie.kn}let lt=Math.max(Wt,it.th+8),ct=Math.max(Bt,ht.kn+10);ze=f([[-.1,ht.th+7],[0,ht.th],[.1,ht.th+1-6*nt],[.3,h(ht.th,lt,.36-.05*nt)],[.55,lt*.94],[.68,lt],[.84,h(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],Pe),dn=f([[-.1,ht.kn-4],[0,ht.kn],[.14,h(ht.kn,ct,.6-.12*nt)],[.36,ct],[.56,ct*.9],[.76,h(ct,it.kn,.55)],[.92,Math.max(9,h(ct,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],Pe),gt&&(Xi>.5?(ze+=20*gt,dn=Math.max(8,dn-6*gt)):(ze-=9*gt,dn+=16*gt));let Ct=ge.ba==null?ge.b*t:ge.ba,kt=it.b,Rt=.045*Math.sin(Math.PI*d(Pe,0,1)),Ft=0,Yt,jt;do{let ie=(ze-dn)*t,Gt=ie+(88-36*Math.exp(-Pe*9))*t;pn=v(v([hs[0]*.8,-Math.cos(Gt),Math.sin(Gt)],ds(Ct),1-p(Pe/.22)),ds(kt),p((Pe-.66)/.34)),jt=v([hs[0],tt-.02,1],pn,p(Pe/.16));let se=fs-n*Math.cos(ze*t)-s*Math.cos(ie),Te=Math.hypot(pn[0],pn[2]),ye=-o*Te*(pn[2]<0?-1:1);Yt=Math.min(se+ye-l*pn[1],se+ye+a*pn[1],se+ye+a*pn[1]+u*jt[1])-Rt-tt*(us+n*Math.sin(ze*t)+s*Math.sin(ie)),Yt<0&&(ze+=Math.min(3,-Yt*90),dn+=Math.min(6,-Yt*180))}while(Yt<-.001&&++Ft<14);vt["p"+Ht]=.2,vt["e"+Ht]=jt}vt["d"+Ht]=pn,vt["t"+Ht]=ee(-ue*.05+ue*.03*q,ze*t),vt["s"+Ht]=ee(-ue*.015,(ze-dn)*t);let bi=Math.cos(e*(Xi-.29)),wn=bi*(1+.3*Z*(1-bi*bi)),Wi=-ue*(E.bend||0),Yi=(14+26*ut+O*15+Z*25+nt*12)*_.arm*(1-q*.16)*(Wi>0?1+.22*Wi:1+.32*Wi),ar=y(A,Ht),si=-13-27*j+Yi*(1-.24*j)*wn+(wn>0?3:0)-4*Z,ps=93+_.elbow+(11+24*Z)*Math.max(0,wn)+11*Math.min(0,wn)-14*Math.exp(-Math.pow((wn+.1)/.35,2))-q*6-Z*10*Math.max(0,-wn),lr=.16+.12*Math.max(0,-wn)+q*.16+_.out+.12*Math.max(0,Wi)+.2*gt,ms=A.on?p(A.t/.3):0;si=h(ar[0],si,ms),lr=h(ar[1],lr,ms),ps=h(ar[2],ps,ms);let so=(si+ps)*t;si*=t,vt["a"+Ht]=[ue*lr,-Math.cos(si),Math.sin(si)],vt["f"+Ht]=[-ue*h(.05,.42,d(.5+wn*.5,0,1))*h(.3,1,ms),-Math.cos(so),Math.sin(so)],vt["g"+Ht]=wn*.03*ut}return vt.br=$*.9+q*.7+J*.25,vt.lo=-_t,vt.sp=[Lt,Math.cos(Xt*t),Math.sin(Xt*t)],vt.ch=[-Lt*.7+(E.turn||0),Math.cos(qt*t),Math.sin(qt*t)],vt.hd=[Lt*.3+Math.sin(e*at)*(.03*q+.05*q*J),Math.cos(At*t),Math.sin(At*t)],vt}let y=(A,E)=>D[0].arm["a"+E].map((_,z)=>h(_,D[1].arm["a"+E][z]+(A.st.rd&&z!==1?z?A.st.rd.el||0:(E==="L"?-1:1)*(A.st.rd.arm||0):0),A.set));i.LightStride={create:R,stand:w,go:I,step:V,pose:G,STYLE:m,AMAX:P,stepLen:b,contact:S,lean:F},typeof pl<"u"&&pl.exports&&(pl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var ld=Sn((c2,ml)=>{(function(i){"use strict";let t={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},o=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function a(c,l){let u=o(c),d=t[c][0],h=Math.max(0,Math.min(d-1.001,l*t[c][2])),p=Math.floor(h),g=h-p,T=f=>(u[p*s+f]+(u[(p+1)*s+f]-u[p*s+f])*g)/126,v={pL:0,pR:0};return e.forEach((f,m)=>{v[f]=[T(m*3),T(m*3+1),T(m*3+2)]}),n.forEach((f,m)=>{v[f]=T(e.length*3+m)*2}),v}i.LightActs={at:a,secs:c=>t[c][0]/t[c][2]},typeof ml<"u"&&ml.exports&&(ml.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var cd=Sn((h2,gl)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(f,m)=>Object.assign({},m==="body"?t:m==="wear"?n:e,(s[f]||{})[m]);function o(f,m){let b=Math.pow(f.H/159,.35),S=m.leftUpperLeg[1],P=m.leftFoot[1],M=m.leftLowerLeg[1],x=m.neck[1],C=m.head[1],N=(f.H/100-b*(1.59-C)-P*b)/((M-P)*f.leg*f.shin+(S-M)*f.leg+(x-S)*f.tor+(C-x)*f.nk),D=(b+N)/2,R={hips:[N*f.hi*1.045,N*f.tor,N*(1+(f.hi-1)*.8)],spine:[N*f.wa*1.03,N*f.tor,N*(1+(f.wa-1)*.9)],chest:[N*(f.wa+f.ch)/2*1.05,N*f.tor,N*f.ch*1.05],upperChest:[N*f.ch*1.05,N*f.tor,N*f.ch*1.05],neck:[N*(1+(f.ch-1)*.4),N*f.nk,N],head:[b,b,b]};for(let w of["left","right"])R[w+"Shoulder"]=[N*(1+(f.sh-f.ch)*2.2+(f.ch-1)),N,N],R[w+"UpperArm"]=[N*f.arm,N*f.gA,N*f.gA],R[w+"LowerArm"]=[N*f.arm,N*f.gF,N*f.gF],R[w+"Hand"]=[D,D,D],R[w+"UpperLeg"]=[N*f.gT,N*f.leg,N*f.gT],R[w+"LowerLeg"]=[N*f.gC,N*f.leg*f.shin,N*f.gC],R[w+"Foot"]=R[w+"Toes"]=[b,b,b];return R}let a=(f,m,b)=>{let S=o(r(f,"body"),m),P=m.leftUpperLeg[1],M=m.leftLowerLeg[1],x=m.leftFoot[1];return((P-M)*S.leftUpperLeg[1]+(M-x)*S.leftLowerLeg[1]+x*S.leftFoot[1])/P/b};function c(f,m,b,S,P){let M=o(r(f,"body"),S),x=a(f,S,P),C=m.length,N={},D=[],R=[];m.forEach((G,y)=>{N[G]=y,D[y]=b[G]==null?-1:N[b[G]],R[y]=M[G].map(A=>A/P)});let w=m.map(G=>S[G]),I=m.map(()=>[0,0,0]),F=["left","right"].map(G=>({u:N[G+"UpperLeg"],l:N[G+"LowerLeg"],f:N[G+"Foot"],t:N[G+"Toes"],b:[S[G+"Toes"][0],0,S[G+"Toes"][2]]})),B=(G,y,A)=>{let E=y*12,_=[0,0,0];for(let z=0;z<3;z++)_[z]=G[E+z*4]*A[0]+G[E+z*4+1]*A[1]+G[E+z*4+2]*A[2]+G[E+z*4+3];return _},U=(G,y,A)=>{let E=y*12,_=w[y];for(let z=0;z<3;z++)G[E+z*4+3]=A[z]-(G[E+z*4]*_[0]+G[E+z*4+1]*_[1]+G[E+z*4+2]*_[2])},k=(G,y,A,E)=>{let _=y*12,z=A[1]*E[2]-A[2]*E[1],O=A[2]*E[0]-A[0]*E[2],Y=A[0]*E[1]-A[1]*E[0],q=A[0]*E[0]+A[1]*E[1]+A[2]*E[2],J=1/(1+q),Z=[q+z*z*J,z*O*J-Y,z*Y*J+O,z*O*J+Y,q+O*O*J,O*Y*J-z,z*Y*J-O,O*Y*J+z,q+Y*Y*J];for(let j=0;j<3;j++){let nt=G[_+j],$=G[_+4+j],tt=G[_+8+j];for(let st=0;st<3;st++)G[_+st*4+j]=Z[st*3]*nt+Z[st*3+1]*$+Z[st*3+2]*tt}},V=(G,y)=>[G[0]-y[0],G[1]-y[1],G[2]-y[2]],W=G=>Math.hypot(G[0],G[1],G[2]),L=G=>{let y=W(G)||1;return[G[0]/y,G[1]/y,G[2]/y]};return G=>{let y=F.map(_=>B(G,_.u,w[_.u])),A=F.map(_=>B(G,_.f,_.b));for(let _=0;_<C;_++){let z=_*12,O=D[_],Y=w[_],q=I[_];if(O<0){let J=B(G,_,Y);q[0]=J[0],q[1]=J[1],q[2]=J[2]}else{let J=O*12,Z=w[O];for(let j=0;j<3;j++)q[j]=I[O][j]+G[J+j*4]*(Y[0]-Z[0])+G[J+j*4+1]*(Y[1]-Z[1])+G[J+j*4+2]*(Y[2]-Z[2])}for(let J=0;J<3;J++)for(let Z=0;Z<3;Z++)G[z+J*4+Z]*=R[_][Z];U(G,_,q)}let E=[0,1,2].map(_=>(x*(y[0][_]+y[1][_])-I[F[0].u][_]-I[F[1].u][_])/2);for(let _=0;_<C;_++)for(let z=0;z<3;z++)I[_][z]+=E[z],G[_*12+z*4+3]+=E[z];return F.forEach((_,z)=>{let O=I[_.u],Y=I[_.l],q=I[_.f],J=B(G,_.f,_.b),Z=W(V(Y,O)),j=W(V(q,Y)),nt=[0,1,2].map(K=>x*A[z][K]+q[K]-J[K]),$=V(nt,O),tt=Math.min(W($),(Z+j)*.9998),st=L($),ut=V(Y,O),at=ut[0]*st[0]+ut[1]*st[1]+ut[2]*st[2],xt=L(ut.map((K,Dt)=>K-st[Dt]*at)),pt=(Z*Z+tt*tt-j*j)/(2*tt),yt=Math.sqrt(Math.max(0,Z*Z-pt*pt)),Pt=O.map((K,Dt)=>K+st[Dt]*pt+xt[Dt]*yt),Ot=O.map((K,Dt)=>K+st[Dt]*tt);k(G,_.u,L(V(Y,O)),L(V(Pt,O))),k(G,_.l,L(V(q,Y)),L(V(Ot,Pt))),U(G,_.u,O),U(G,_.l,Pt);for(let K of[_.f,_.t])for(let Dt=0;Dt<3;Dt++)G[K*12+Dt*4+3]+=Ot[Dt]-q[Dt]}),G}}let l=f=>{let m=Math.hypot(f[0],f[1],f[2])||1;return[f[0]/m,f[1]/m,f[2]/m]},u=(f,m,b)=>l(f.map((S,P)=>S+(m[P]-S)*b));function d(f,m){let b=r(m,"move"),S=Object.assign({},f),P=Math.PI/180;for(let[C,N]of[["L",1],["R",-1]])S["a"+C]=u([N*.2,-.97,.05],f["a"+C],b.arm),S["f"+C]=u([N*.05,-.96,.27],f["f"+C],b.arm);S.sp=u([0,1,0],f.sp,b.body),S.ch=u([0,1,0],f.ch,b.body),S.hy=(f.tw||0)+((f.hy||0)-(f.tw||0))*b.turn;let M=b.head*P,x=S.hy;S.hd=l(f.hd.map((C,N)=>C+[Math.sin(x),0,Math.cos(x)][N]*Math.tan(M)));{let C=Math.hypot(S.hd[0],S.hd[2]),N=Math.atan2(C,S.hd[1]),D=26*P,R=D*Math.tanh(N/D),w=C>1e-4?Math.sin(R)/C:0;S.hd=[S.hd[0]*w,Math.cos(R),S.hd[2]*w]}return S}let h=f=>Math.atan2(Math.sin(f),Math.cos(f)),p=(f,m,b)=>{let S=Object.assign({},f);for(let P in m){let M=m[P],x=f[P];S[P]=Array.isArray(M)?Array.isArray(x)?l(x.map((C,N)=>C+(M[N]-C)*b)):M:typeof x=="number"||x==null?(x||0)+(P==="hy"||P==="pt"||P==="tw"?h(M-(x||0)):M-(x||0))*b:M}return S},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function v(f,m,b){let S=i.LightActs,P=r(m,"move"),M=S.secs("wait"),x=1.6,C=(b*P.tempo+40-P.late)%(M+x),N=Math.min(1,C/1.2,Math.max(0,M-C)/1.2);if(N<=0)return f;let D=N*N*(3-2*N),R=S.at("wait",C),w=Object.assign({},f);T=T||S.at("wait",0);for(let I in g){let F=D*g[I]*(I==="sp"||I==="ch"?P.body:I==="hd"?1:P.arm);w[I]=l(f[I].map((B,U)=>B+(R[I][U]-T[I][U])*F))}return w.hy=(f.hy||0)+.5*Math.tanh(h(R.hy-T.hy)*P.turn/.5)*D,w.tw=(f.tw||0)+h(R.tw-T.tw)*D*P.body*.6,w}i.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:c,move:d,blend:p,sway:v},typeof gl<"u"&&gl.exports&&(gl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var hd=Sn((u2,xl)=>{(function(i){"use strict";let e=Math.PI*2,n=(f,m,b)=>Math.max(m,Math.min(b,f)),s=f=>(f=n(f,0,1),f*f*(3-2*f)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=f=>({o:f,x:[[0,-f.l,0],[0,-2*f.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(f,m)=>({wear:m||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(f||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(f,m)=>{let b=Math.cos(m),S=Math.sin(m),P=f[1]*b-f[2]*S;f[2]=f[1]*S+f[2]*b,f[1]=P};function u(f,m,b,S){let P=Math.max(1,Math.ceil(S/.006)),M=S/P,x=e*o.f,C=m.on&&m.v>.8?n(m.load,0,4)-1:0,N=m.tired||0;for(let F=0;F<P;F++)f.sv+=(C*9.8-x*x*f.s-2*o.z*(1-N*.3)*x*f.sv)*M,f.s+=f.sv*M,f.h+=(f.s-f.h)*(1-Math.exp(-M/.045));let D=Math.PI/180,R=n(f.s,-.035,.045),w=n(f.h,-.035,.045),I=1+N*.4;l(b.ch,R*o.chest*I*D),l(b.hd,w*o.nod*I*D);for(let F of r)b["f"+F][1]-=R*o.arm;return f.br=-R*o.sh,b}function d(f,m,b,S,P){let M=f.o,x=M.l;f.a||(f.a=m.slice());let C=Math.max(1,Math.ceil(P/.008)),N=P/C,D=f.a,R=0;for(let w=0;w<3;w++)R=Math.max(R,Math.abs(m[w]-D[w]));if(R>.5){f.a=m.slice();return}f.w||(f.w=f.x.map(w=>w.map((I,F)=>I+D[F])));for(let w=1;w<=C;w++){let I=m.map((B,U)=>D[U]+(B-D[U])*w/C),F=I;for(let B=0;B<2;B++){let U=f.w[B],k=f.v[B],V=U.slice();for(let L=0;L<3;L++){let G=I[L]-(L===1?x*(B+1):0),y=(L===1?-9.8:0)+b[L]*M.drag*(1+B*.35)-S[L]-M.c*k[L]-M.k*(U[L]-G);k[L]+=y*N,U[L]+=k[L]*N}let W=Math.hypot(U[0]-F[0],U[1]-F[1],U[2]-F[2])||1;if(W>x)for(let L=0;L<3;L++)U[L]=F[L]+(U[L]-F[L])*x/W;for(let L=0;L<3;L++)k[L]=n((U[L]-V[L])/N,-9,9);F=U}}f.a=m.slice();for(let w=0;w<2;w++)for(let I=0;I<3;I++)f.out[w][I]=f.w[w][I]-m[I]+(I===1?x*(w+1):0)}let h=(f,m)=>f>0?m*Math.tanh(f/m):f;function p(f,m,b){f.out.forEach((S,P)=>{let M=f.o.l/.17*(P+1),x=S[0]*m+S[2]*b,C=S[0]*b-S[2]*m,N=h(x,.022*M),D=Math.sign(C)*h(Math.abs(C),.055*M);S[0]=N*m+D*b,S[2]=N*b-D*m,S[1]=h(S[1],.03*M+.6*Math.max(0,-N))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(f,m,b,S){let P=Math.max(b,g.idle),M=Math.hypot(m[0],m[2]),x=Math.min(1,S*6),C=f.flow;if(M>.05){C[0]+=(m[0]/M-C[0])*x,C[1]+=(m[2]/M-C[1])*x;let D=Math.hypot(C[0],C[1])||1;C[0]/=D,C[1]/=D}C[2]=(C[2]+S*(g.wave[0]+g.wave[1]*P)/Math.sqrt(f.wear.topW))%(e*100);let N=D=>g.max*P*P/(P*P+g.half*D);f.flap[0]+=(N(f.wear.topW)-f.flap[0])*x,f.flap[1]+=(N(f.wear.legW)*.8-f.flap[1])*x,f.flap[2]=n(f.cloth.out[1][1]*.4,-.02,.025)/f.wear.topW}function v(f,m,b,S,P,M){if(!P)return f;let x=m.v*(m.size||1),C=Math.sin(S),N=Math.cos(S),D=m.wf==null?x:m.wf,R=m.ws||0,w=Math.hypot(D,R),I=w*D,F=w*R,B=[-C*I+N*F,.1*I,-N*I-C*F],U=(m.acc||0)*5.4,k=m.al||0,V=[C*U+N*k,0,N*U-C*k],W=f.tm=(f.tm||Math.random()*9)+P,L=w*w*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(B[1]+=L,B[0]+=N*L*.6,B[2]-=C*L*.6,d(f.hair,b.hea,B,V,P),p(f.hair,C,N),d(f.cloth,b.pel,B,V,P),T(f,B,w,P),M===0)return f;let G=m.tired||0,y=m.slope||0,A=n(m.load||0,0,4)/3.4,E=m.on&&x>.5?1:0;return r.forEach((_,z)=>{let O=m.f[_],Y=O.g&&E,q=O.s||0,J=O.u||0,Z=f.act[_],j=f.sh[_],nt=(xt,pt,yt)=>s((yt-xt)/(pt-xt)),$=1+.3*Math.max(0,m.acc),tt=E?Y?[A*(1.05-nt(.4,.95,q))*$+Math.max(0,-y)*2.5,.6*(1-nt(.1,.6,q)),A*(.35+.75*nt(.15,.55,q))*$+Math.max(0,y)*2.5]:[.3*nt(.6,.85,J)+.2*(1-nt(.1,.4,J)),.85*nt(.6,.85,J),.35*nt(.8,1,J)]:[m.set*.6,m.set*.3,m.set*.6];for(let xt=0;xt<3;xt++){let pt=n(tt[xt],0,1.15);Z[xt]+=(pt-Z[xt])*(1-Math.exp(-P/(pt>Z[xt]?.022:.05)))}if(Y&&!f.was[_]){let xt=o.shake[2]*n(x/6.5,0,1.2)*(1+G*.25-y*2);j[1]-=xt,j[3]-=xt*.8}f.was[_]=Y;let st=Math.max(1,Math.ceil(P/.004)),ut=P/st;for(let xt=0;xt<st;xt++)for(let pt of[0,2]){let yt=pt?Z[2]:Math.max(Z[0],Z[1]),Pt=e*(o.shake[0]+4*yt);j[pt+1]+=(-Pt*Pt*j[pt]-2*(o.shake[1]+.2*yt)*Pt*j[pt+1])*ut,j[pt]+=j[pt+1]*ut}let at=M??1;for(let xt=0;xt<3;xt++){let pt=f.mu[z*4+xt],yt=j[xt===2?2:0]*at;pt[0]=o.bulge[xt]*Z[xt]*at,pt[1]=C*yt*-.35,pt[2]=yt,pt[3]=N*yt*-.35}}),f}i.LightWeight={create:c,body:u,soft:v,P:o,F:g},typeof xl<"u"&&xl.exports&&(xl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var ud=Sn((f2,vl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,c=.052,l=(n+s)*.999,u=.62,d=(C,N,D)=>Math.max(N,Math.min(D,C)),h=(C,N,D)=>C+(N-C)*D,p=C=>(C=d(C,0,1),C*C*(3-2*C)),g=C=>(C%1+1)%1;function T(C,N){let D=0;for(;D<C.length-2&&C[D+1][0]<=N;)D++;let R=C[D],w=C[D+1],I=C[D-1]||[2*R[0]-w[0],R[1]],F=C[D+2]||[2*w[0]-R[0],w[1]],B=w[0]-R[0],U=d((N-R[0])/B,0,1),k=(w[1]-I[1])/(w[0]-I[0])*B,V=(F[1]-R[1])/(F[0]-R[0])*B,W=U*U,L=W*U;return(2*L-3*W+1)*R[1]+(L-2*W+U)*k+(-2*L+3*W)*w[1]+(L-W)*V}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},f=C=>.36+.24*C,m=(C,N)=>({ph:.1,k:0,v:0,SL:.6,size:N||1,st:Object.assign({},v,C),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function b(C,N,D,R){N=Math.max(0,N)/C.size,C.v=N,C.k+=((N>.12?1:0)-C.k)*(1-Math.exp(-D/.22)),C.slope+=((R||0)-C.slope)*(1-Math.exp(-D/.3)),C.SL=f(N)*C.st.len*(1-.5*Math.abs(C.slope));let w=C.ph;C.ph+=N*D/(2*C.SL),C.hit="";for(let[I,F]of[["right",0],["left",.5]])g(C.ph+F)<g(w+F)&&(C.hit=I)}let S=C=>C<.09?-17*(1-p(C/.09)):C<.36?0:52*Math.pow(p((C-.36)/.36),1.15);function P(C,N){let D=N*t;return D<0?[C-c+c*Math.cos(D)+o*Math.sin(D),o*Math.cos(D)-c*Math.sin(D)]:[C+a-a*Math.cos(D)+o*Math.sin(D),a*Math.sin(D)+o*Math.cos(D)]}function M(C,N,D,R){let w=C-D,I=R-N,F=Math.hypot(w,I);return F=d(F,.3,l),{th:(Math.atan2(w,I)+Math.acos(d((n*n+F*F-s*s)/(2*n*F),-1,1)))/t,kn:180-Math.acos(d((n*n+s*s-F*F)/(2*n*s),-1,1))/t}}function x(C,N){let D=C.st,R=C.k,w=g(C.ph),I=2*C.SL,F=C.slope,B=Math.cos(e*w),U=N||0,k=h(.862,.853+.021*D.bounce*Math.cos(e*2*(w-.31))-Math.max(0,F)*.05,R),V=.085*D.twist*R*Math.cos(e*(w-.98)),W=-V*.9,L=D.sp+2.2*R+F*40,G=L*.6-1.2*U,y=-.017*R*Math.sin(e*(w+0)),A=.05*R*Math.sin(e*(w-.04)),E={w:-1,hy:0,ph:w,amp:1,roll:0,pt:V,tw:W,pdrop:-A,px:0},_=(q,J)=>[q,-Math.cos(J),Math.sin(J)],z=k-.03,O=.5*u*I*.98;C.load=1;for(let[q,J,Z]of[["R",-1,0],["L",1,.5]]){let j=g(w+Z),nt=-Math.sin(V)*r*J-.03*Math.sin(L*t),$=C.f[q],tt,st,ut,at=K=>{let Dt=S(K),Xt=P(O-K*I-.035,Dt),qt=F*Xt[0];return Object.assign(M(Xt[0],Xt[1]+qt,nt,z),{b:Dt})};if($.g=j<u,j<u){let K=at(j);tt=K.th,st=K.kn,ut=K.b,$.s=j/u}else{let K=(j-u)/(1-u),Dt=at(u),Xt=at(u-.03),qt=at(0),At=P(O-.035,-17),me=(Dt.kn-Xt.kn)/.03*(1-u),Qt=(Dt.th-Xt.th)/.03*(1-u),zt=Math.max(60,Dt.kn+14)+Math.max(0,F)*90;st=T([[-.12,Dt.kn-me*.12],[0,Dt.kn],[.32,zt],[.55,zt*.78],[.8,h(zt,qt.kn,.72)],[1,qt.kn],[1.1,qt.kn+2]],K),tt=T([[-.12,Dt.th-Qt*.12],[0,Dt.th],[.32,h(Dt.th,qt.th+6,.62)],[.62,qt.th+6+Math.max(0,F)*60],[.85,qt.th+3],[1,qt.th],[1.1,qt.th-2]],K),ut=h(h(Dt.b,4,p(K/.5)),-17,p((K-.45)/.5)),$.s=1,$.u=K}let xt=M(-.02+J*.012,o,nt,z);tt=h(xt.th,tt,R),st=h(xt.kn,st,R),ut=h(0,ut,R);let pt=ut*t-Math.atan(F)*(j<u?1:.5);E["t"+q]=_(J*h(.03,-.045,R)-y*.4,tt*t),E["s"+q]=_(J*-.012*R-y*.4,(tt-st)*t),E["d"+q]=[Math.sin(J*.09)*Math.cos(pt),-Math.sin(pt),Math.cos(pt)];{let K=j<u?1-p((ut-2)/-6):1-p((j-u)/.12),Dt=E["d"+q];E["e"+q]=[h(Dt[0],J*.09,K),h(Dt[1],F,K),h(Dt[2],1,K)]}E["p"+q]=0,E["y"+q]=J*.09;let yt=Math.cos(e*(j-.52)),Pt=(yt>0?17:21)*yt*D.arm*R-3,Ot=14+D.elbow+(yt>0?17:5)*yt*R*D.arm+3;E["a"+q]=[J*(.15+D.out),-Math.cos(Pt*t),Math.sin(Pt*t)],E["f"+q]=[J*-.02,-Math.cos((Pt+Ot)*t),Math.sin((Pt+Ot)*t)],E["g"+q]=.01*yt*R}E.br=U*.35,E.lo=-k,E.sp=[y,Math.cos(L*t),Math.sin(L*t)],E.ch=[-y*.9,Math.cos(G*t),Math.sin(G*t)];let Y=D.hd+1.2*R*Math.cos(e*2*(w-.1));return E.hd=[y*.3,Math.cos(Y*t),Math.sin(Y*t)],E}i.LightGait={create:m,step:b,pose:x,stepLen:f,SD:u},typeof vl<"u"&&vl.exports&&(vl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Yr=Sn((_2,bl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof bl<"u"&&bl.exports,s=n?fl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(B,U){let k=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(B,U)}finally{Object.assign(s.L,k)}}let a=(B,U,k)=>Math.max(U,Math.min(k,B)),c=(B,U,k)=>B+(U-B)*k,l=B=>(B=a(B,0,1),B*B*(3-2*B)),u=B=>(B%1+1)%1,d=(B,U)=>1-Math.exp(-B/U);function h(B,U,k,V,W){let L=2/V,G=L*W,y=1/(1+G+.48*G*G+.235*G*G*G),A="~"+U,E=B[U]-k,_=((B[A]||0)+L*E)*W;B[A]=((B[A]||0)-L*_)*y,B[U]=k+(E+_)*y}let p=(B,U,k)=>B.map((V,W)=>V+U[W]*(k??1)),g=(B,U)=>B.map((k,V)=>k-U[V]),T=(B,U)=>B[0]*U[0]+B[1]*U[1]+B[2]*U[2],v=B=>Math.hypot(B[0],B[1],B[2]),f=B=>{let U=v(B)||1;return B.map(k=>k/U)},m=(B,U)=>[B[1]*U[2]-B[2]*U[1],B[2]*U[0]-B[0]*U[2],B[0]*U[1]-B[1]*U[0]],b=(B,U,k)=>B.map((V,W)=>V+(U[W]-V)*k);function S(B,U){U=u(U);let k=B.length,V=k-1;for(let $=0;$<k;$++)B[$][0]<=U&&(V=$);U<B[0][0]&&(V=k-1);let W=$=>{let tt=Math.floor($/k),st=B[($%k+k)%k];return[st,st[0]+tt]},[L,G]=W(V),[y,A]=W(V+1),[E,_]=W(V-1),[z,O]=W(V+2),Y=U<G?U+1:U,q=A-G,J=(Y-G)/q,Z=J*J,j=Z*J,nt=[];for(let $=1;$<L.length;$++){let tt=(L[$]-E[$])/(G-_),st=(y[$]-L[$])/q,ut=(z[$]-y[$])/(O-A),at=(yt,Pt,Ot,K)=>yt*Pt<=0?0:(Ot+K)*3/((2*K+Ot)/yt+(K+2*Ot)/Pt),xt=at(tt,st,G-_,q)*q,pt=at(st,ut,q,O-A)*q;nt.push((2*j-3*Z+1)*L[$]+(j-2*Z+J)*xt+(-2*j+3*Z)*y[$]+(j-Z)*pt)}return nt}function P(B,U,k,V,W){let L=g(U,B),G=f(L),y=a(v(L),Math.abs(k-V)+.02,(k+V)*.9995),A=(k*k+y*y-V*V)/(2*k*y),E=Math.sqrt(Math.max(0,1-A*A)),_=f(g(W,G.map(q=>q*T(W,G)))),z=p(G.map(q=>q*A),_,E),O=z.map(q=>q*k),Y=G.map(q=>q*y);return[z,f(g(Y,O))]}let M=(B,U,k)=>{let V=[Math.cos(U),k||0,-Math.sin(U)];return f(g(V,B.map(W=>W*T(B,V))))};function x(B,U,k){let V=f(B.sp),W=f(B.ch),L=M(W,B.tw||0,-(B.pdrop||0)*.5),G=m(L,W),y=Math.max(0,k[1]+.25);return p(p(p(p(V.map(A=>A*r.lo),W,r.up),L,(r.sh-y*.022)*U),W,-.034+y*.05+(B.br||0)*.02),G,B[U>0?"gL":"gR"]||0)}function C(B,U){let k=f([Math.cos(B.pt||0),B.pdrop||0,-Math.sin(B.pt||0)]);return p(k.map(V=>V*r.hip*U),f(B.sp),-.03)}function N(B,U,k,V){let W=f(g(k,[U*.15,.35,0])),L=W;for(let G=0;G<4;G++)[W,L]=P(x(B,U,W),k,r.ua,r.fa,V);return[W,L]}function D(B,U,k){if(k<=0)return B;if(k>=1)return U;let V=Object.assign({},B);for(let W in U){let L=B[W],G=U[W];V[W]=Array.isArray(G)?Array.isArray(L)?f(b(L,G,k)):G:typeof G=="number"?c(typeof L=="number"?L:G,G,k):G}return V}let R=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,w=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function I(B){let U=B.size||1,k=B.off||[0,0,0],V=B.tip||0,W=B.bank||0,L=Math.atan(B.slope||0),G=B.yaw||0,y=B.at||[0,0,0],A=Math.cos(V),E=Math.sin(V),_=Math.cos(W),z=Math.sin(W),O=Math.cos(L),Y=Math.sin(L),q=Math.cos(G),J=Math.sin(G),Z=j=>{let[nt,$,tt]=j;return[$,tt]=[$*A-tt*E,$*E+tt*A],[nt,$]=[nt*_+$*z,$*_-nt*z],[$,tt]=[$*O+tt*Y,tt*O-$*Y],[nt*q+tt*J,$,tt*q-nt*J]};return{dir:Z,pt:j=>p(Z([(j[0]+k[0])*U,(j[1]+k[1])*U,(j[2]+k[2])*U]),y)}}function F(B,U){let k=o({q:B,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let W in k)V[W]=w.test(W)?U.pt(k[W]):R.test(W)?U.dir(k[W]):k[W];return V}i.TriCore={D:t,TAU:e,L:r,clamp:a,mix:c,ss:l,cyc:u,ease:d,soft:h,add:p,sub:g,dot:T,len:v,norm:f,cross:m,lerp:b,loop:S,reach:P,arm:N,hip:C,shoulder:x,blend:D,frame:I,place:F,joints:o},n&&(bl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var yd=Sn((M2,wl)=>{(function(i){"use strict";let t=typeof wl<"u"&&wl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,c=159,l=(m,b)=>{let S=n[b],P=m.frame*m.frame,M=r[b]?m.muU:m.muL,x=Math.max(.25,m.fat*(1+m.low*s[b]));return[S[0]*P,S[1]*M,S[2]*x,S[3]*(.75+.25*P)]},u=m=>m.reduce((b,S)=>b+S,0),d=m=>m[0]*e.bone+m[1]*e.mus+m[2]*e.fat+m[3]*e.org,h=m=>{m=Object.assign({},o,m);let b={};for(let S in n)b[S]=Math.sqrt(u(l(m,S))/u(n[S]));return b},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]};function g(m){m=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,m);let b=m.H/c,S={nk:1,tor:m.tor,arm:m.arm,leg:m.leg,shin:m.leg*m.shin},P={},M=[0,0,0,0],x=0,C=0;for(let W in p){let[L,G,y]=p[W],A=G?G.split(" "):null,E=A?A.map(q=>l(m,q)):[[.15,.25,.12,.48]],_=A?A.map(q=>n[q]):E,z=u(_.map(d)),O=(W==="head"?Math.pow(b,1.05):b*b*b)*S[y]*(W==="trunk"?.6+.4*m.sh:1),Y=a*L/100*O*u(E.map(d))/z;P[W]=Y,x+=Y,[e.bone,e.mus,e.fat,e.org].forEach((q,J)=>{let Z=a*L/100*O*u(E.map(j=>j[J]))*q/z;M[J]+=Z,J===1&&(W==="thigh"||W==="shank")&&(C+=Z)})}let N=.353*m.leg,D=.415*m.leg*m.shin,R=.101,w=.47*m.tor,I=m.H/100/(1.59+(N+D-.768)+(w-.47)),F=(R+D+N)*I,B=F+w*I,U={head:B+.17*I,trunk:B-.4151*(w+.03)*I,upperArm:B-(.05+.5754*.22*m.arm)*I,foreArm:B-(.05+.22*m.arm+.4559*.215*m.arm)*I,hand:B-(.05+.435*m.arm+.05)*I,thigh:F-.3612*N*I,shank:(R+D*(1-.4416))*I,foot:.04},k=0;for(let W in P)k+=P[W]*U[W];let V=C/(.55*b);return{mass:x,height:m.H/100,bmi:x/Math.pow(m.H/100,2),com:k/x,leg:F,radius:.19*b*m.sh,fat:M[2]/x,muscle:M[1]/x,power:V/x,parts:P,tissue:{bone:M[0],muscle:M[1],fat:M[2],other:M[3]}}}let T=g({}).power,v=m=>{let b=g(m);return b.power/=T,b},f={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:o,girths:h,body:v,MADE:f,DEN:e},t&&(wl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var _d=Sn((A2,Sl)=>{(function(i){"use strict";let t=typeof Sl<"u"&&Sl.exports,e=t?Yr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=a.length,l=.37,u={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},d=3.2,h=(b,S)=>b<S?b/S*l:l+(b-S)/(1-S)*(1-l),p=(b,S,P)=>r(u[b],h(s(S),P))[0]/d,g=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function T(b,S,P,M){M=M||{};let x=S.v*(S.size||1),C=S.on&&x>.5?o((x-.5)/1.8):0,N=n(.62+.13*x,.6,1.5)*.92,D=n((M.acc||0)/4,-1,1),R=M.slope||0;for(let[w,I]of[["R",0],["L",.5]]){let F=s(S.ph+I),B=S.sd||.3,U=F>.8||F<.2?N:.55+.45*N,k=b.act[w],V=A=>p(A,F,B)*U,W=Math.cos(e.TAU*(F-.29)),L=-Math.sin(e.TAU*(F-.29)),G=F<B?Math.sin(Math.PI*F/B):0,y=[V("glut")*(1+.4*Math.max(0,D)+2.5*Math.max(0,R)),V("quad")*(1+.35*Math.max(0,-D)+1.5*Math.abs(R)),V("ham")*(1+.3*Math.max(0,D)),V("calf")*(1+.35*Math.max(0,D)+1.8*Math.max(0,R)),V("shin"),V("psoas")*(1+.3*Math.max(0,D)),.12+.38*N*Math.max(0,L-.3*W),.12+.45*N*Math.max(0,-L+.3*W),.28+.18*N*Math.max(0,W),.1+.25*N*Math.max(0,-L),.18+.4*N*G,.15+.35*N*Math.max(0,Math.sin(e.TAU*F))];for(let A=0;A<c;A++){let E=n(y[A],0,1)*C+.04*(1-C);k[A]+=(E-k[A])*(1-Math.exp(-P/(E>k[A]?.02:.045)))}}return b}let v=(b,S)=>{for(let P of["L","R"])for(let M=0;M<c;M++)b.act[P][M]+=(.04-b.act[P][M])*(1-Math.exp(-S/.15))},f=(b,S,P)=>{let M=n(1-Math.abs(b-S)/P,0,1);return M*M*(3-2*M)};function m(b,S,P,M,x,C){let N=Math.abs(b),D=o(M*1.1+.4),R=o(-M*1.1+.4);if(/UpperLeg$/.test(C)&&S<.8){let w=(.868-S)/.353,I=f(w,.55,.52);return D>R?[1,I*D]:[2,I*R]}if(/LowerLeg$/.test(C)){let w=(.515-S)/.415;return R>D*.9?[3,f(w,.3,.42)*R]:[4,f(w,.36,.4)*D]}if(/^hips$|UpperLeg$/.test(C))return M<0?[0,f(S,.865,.11)*R]:[5,f(S,.86,.09)*D*(N>.03?1:.3)];if(/UpperArm$/.test(C)){let w=(N-.109)/.22;return w<.32?[M>0?6:7,f(w,.1,.34)]:x>-.1&&M>-.3?[8,f(w,.62,.38)]:[9,f(w,.58,.42)]}return/Shoulder$/.test(C)?[M>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(C)?M<-.25?[10,f(S,1.12,.2)*R*(N<.11?1:.5)]:N>.055?[11,f(S,1.05,.12)]:[11,.35*f(S,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:a,N:c,EMG:u,at:p,create:g,step:T,rest:v,where:m},t&&(Sl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Md=Sn((b2,Tl)=>{(function(i){"use strict";let t=typeof Tl<"u"&&Tl.exports,e=t?Yr():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:c,cyc:l,ease:u,soft:d,add:h,sub:p,norm:g,lerp:T,reach:v,arm:f}=e,m={cad:1,sway:1,heel:0,knee:0,head:0},b=.145,S=78*n,P=.012,M=.105,x=.336,C=.268,N=.405,D=.575,R=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([j,nt])=>j/nt),w=j=>j,I=(j,nt)=>15+18*Math.cos(s*(j-.75))+(nt?nt.heel:0),F=(j,nt)=>[0,b*Math.cos(s*j),b*Math.sin(s*j)].map(($,tt)=>$+nt[tt]),B=(j,nt,$)=>{let tt=nt*n,st=[Math.sin($)*Math.cos(tt),-Math.sin(tt),Math.cos($)*Math.cos(tt)],ut=[0,-Math.cos(tt),-Math.sin(tt)];return[h(h(j,st,-.098),ut,-(r.ank+P)),st]},U=(j,nt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(j[1]-nt[1],j[2]-nt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,k={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(j,nt)=>{let $=tt=>[0,Math.cos(tt*n),Math.sin(tt*n)];j.sp=$(nt[0]),j.ch=$(nt[1]),j.hd=$(nt[2])},W=(()=>{let j={pt:0,tw:0,pdrop:0};V(j,k.lo);let nt=e.hip(j,1),$=.5,tt=1,st=xt=>{let pt=180;for(let yt=0;yt<60;yt++)pt=Math.min(pt,U([0,xt*Math.sin(S)+nt[1],-xt*Math.cos(S)+nt[2]],B(F(yt/60,[0,0,0]),I(yt/60),0)[0]));return pt};for(let xt=0;xt<40;xt++){let pt=($+tt)/2;st(pt)>37?$=pt:tt=pt}let ut=[0,$*Math.sin(S),-$*Math.cos(S)],at=Object.assign({},j);return V(at,k.aero),{pel:ut,lo:h(ut,e.shoulder(j,1,[0,-.6,.8])),aero:h(ut,e.shoulder(at,1,[0,-.9,.3]))}})();function L(j,nt,$,tt){let st=($+tt)/(r.ua+r.fa),ut=.422*st,at=-.3*st,xt=[.17,j[1]+at,j[2]+Math.sqrt(ut*ut-at*at-.03*.03)],pt=h(nt,[-.03,-$*Math.cos(20*n),$*Math.sin(20*n)]);return{hood:xt,pad:pt,bar:h(pt,[-.03,.035,tt*.98])}}let G=Object.assign({crank:b,seat:h(W.pel,[0,-.098,-.015]),foot:M,wheel:x,bb:C},L(W.lo,W.aero,r.ua,r.fa)),y=(j,nt,$,tt,st)=>{j.G=Object.assign({},G,L(nt,$,tt,st))},A=(j,nt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},m,j),up:0,hover:0,stop:1,on:0,G,size:nt||1});function E(j,nt,$){let tt=Math.max(0,nt.v||0),st=(Ot,K,Dt)=>d(j,Ot,K,Dt*1.6,$);j.v=tt,j.w+=tt*$/x,j.gt-=$;let ut=Ot=>tt/(s*x*R[Ot])*60,at=78*j.st.cad*(nt.stand>.5?.82:1),xt=96*j.st.cad;j.gt<=0&&(ut(j.g)>xt&&j.g<R.length-1?(j.g++,j.gt=.45):ut(j.g)<at&&j.g>0&&(j.g--,j.gt=.45));let pt=tt<.35;st("stop",pt?1:0,.22);let yt=nt.coast||nt.air||pt,Pt=yt?0:ut(j.g)/60;if(yt){let Ot=pt?0:.25,K=pt?1:.5,Dt=l((Ot-j.ph)/K)*K;j.cad=Math.min(j.cad+$*2,Dt<.004?0:Math.max(.12,Math.min(1.6,Dt*5))),j.ph+=Math.min(Dt,j.cad*$),Dt<.004&&(j.cad=0)}else st("cad",Pt,.12),j.ph+=j.cad*$;st("lean",o(nt.lean||0,0,1),.3),st("hover",nt.air?1:0,.1),st("up",o(Math.max(nt.stand||0,nt.air?.55:0),0,1),.22),st("on",yt?0:1,.2)}let _=j=>.07*j.st.sway*c(j.up)*j.on*Math.sin(s*j.ph)+.07*c(j.stop),z=j=>C/j.size;function O(j){let nt=_(j),$=Math.cos(nt),tt=Math.sin(nt),st=z(j);return ut=>{let at=ut[0],xt=ut[1]+st;return[at*$+xt*tt,xt*$-at*tt,ut[2]]}}function Y(j){let nt=j.G,$=c(j.up),tt=c(j.lean)*(1-$),st=c(j.stop),ut=c(j.hover),at={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(j.w*.05),pt:0,tw:0,gL:0,gR:0},xt=j.ph,pt=Math.sin(s*xt),yt=j.on,Pt=j.st,Ot=zt=>a(a(a(k.lo[zt],k.aero[zt],tt),k.up[zt],$),[16,24,4][zt],st)+(zt===2?Pt.head:0)+(zt<2?6*ut:0);V(at,[Ot(0)+$*yt*2*Math.cos(s*2*xt),Ot(1),Ot(2)]),at.pt=.035*yt*(1+$)*Math.cos(s*xt),at.tw=-.03*yt*(1+1.6*$)*Math.cos(s*xt),at.pdrop=.03*yt*pt*(1+$);let K=z(j),Dt=h(W.pel,[0,K,0]),Xt=[0,K+W.pel[1]+.02+.022*Math.cos(s*2*(xt-.14))*yt-.05*ut,a(-.06,-.12,ut)],qt=[.03,.845,.03],At=T(T(Dt,Xt,$),qt,st);At[0]+=-.028*$*yt*pt,j.pel=At;let me=O(j),Qt=zt=>p(me(zt),At);for(let[zt,Q,H]of[["R",-1,0],["L",1,.5]]){let ot=l(xt+H),Mt=Q*.06,gt=a(I(ot,Pt),14,1-yt)+7*$*yt+ut*4,Tt=Qt(h(F(ot,[0,0,0]),[Q*M,0,0])),[St,ft]=B(Tt,gt,Mt);if(Q>0&&st>0){let[_t,bt]=B([.2-At[0],P*0-At[1],.1-At[2]],2,.16);St=T(St,_t,st),St[1]+=.1*Math.sin(Math.PI*st),ft=g(T(ft,bt,st))}let[mt,wt]=v(e.hip(at,Q),St,r.thigh,r.shin,[Q*(.05+Pt.knee)+Q*.03*$,.35,1]);at["t"+zt]=mt,at["s"+zt]=wt,at["d"+zt]=ft,at["e"+zt]=ft,at["p"+zt]=0,at["y"+zt]=Mt;let Ut=T(nt.hood,nt.bar,tt);Ut[1]+=.05*Math.sin(Math.PI*tt);let et=Qt([Q*Ut[0],Ut[1],Ut[2]]),dt=T([Q*.75,-1,-.3],[Q*.35,-1,.1],tt);[at["a"+zt],at["f"+zt]]=f(at,Q,et,dt)}return at.lo=-At[1],at}let q=(j,nt,$)=>e.frame({size:nt.unit?1:j.size,off:$,bank:nt.bank,slope:nt.slope,yaw:nt.yaw,at:nt.at}),J=(j,nt,$)=>e.place(nt,q(j,$,j.pel||h(W.pel,[0,z(j),0])));function Z(j,nt){let $=j.G,tt=O(j),st=q(j,nt),ut=j.size,at=(K,Dt,Xt)=>st.pt(tt([K,Dt,Xt])),xt=x/ut,pt=xt-C/ut,yt={size:ut,radius:x,spin:j.w},Pt=$.hood[2]-.115,Ot=$.hood[1]-.045;yt.bb=at(0,0,0),yt.rear=at(0,pt,-N),yt.front=at(0,pt,Math.max(D,(x+.27)/ut)),yt.seat=at(0,$.seat[1],$.seat[2]),yt.nose=at(0,$.seat[1]-.005,$.seat[2]+.16),yt.tail=at(0,$.seat[1]+.012,$.seat[2]-.1),yt.tailL=at(.068,$.seat[1]+.01,$.seat[2]-.085),yt.tailR=at(-.068,$.seat[1]+.01,$.seat[2]-.085),yt.seatTop=at(0,$.seat[1]*.8,$.seat[2]*.8),yt.headTop=at(0,Ot-.05,Pt-.075),yt.headLow=at(0,Ot-.17,Pt-.035),yt.stem=at(0,Ot,Pt);for(let[K,Dt]of[["L",1],["R",-1]]){yt["bar"+K]=at(Dt*$.hood[0],Ot,Pt),yt["hood"+K]=at(Dt*$.hood[0],$.hood[1]-.02,$.hood[2]+.02),yt["lever"+K]=at(Dt*$.hood[0],$.hood[1]+.045,$.hood[2]+.075),yt["drop1"+K]=at(Dt*$.hood[0],$.hood[1]-.12,$.hood[2]-.005),yt["drop2"+K]=at(Dt*$.hood[0],$.hood[1]-.145,$.hood[2]-.12),yt["pad"+K]=at(Dt*$.pad[0],$.pad[1]-.035,$.pad[2]),yt["aero"+K]=at(Dt*$.bar[0],$.bar[1]-.03,$.bar[2]+.03),yt["tip"+K]=at(Dt*$.bar[0],$.bar[1]+.03,$.bar[2]+.1);let Xt=j.ph+(Dt>0?.5:0),qt=F(Xt,[0,0,0]);yt["arm"+K]=at(Dt*.055,qt[1],qt[2]),yt["ped"+K]=at(Dt*M,qt[1],qt[2]),yt["pedal"+K]=at(Dt*(M+.045),qt[1],qt[2]),yt["bb"+K]=at(Dt*.055,0,0)}return yt.dir=K=>st.dir(((Dt,Xt,qt)=>[K[0]*Xt+K[1]*qt,K[1]*Xt-K[0]*qt,K[2]])(0,Math.cos(_(j)),Math.sin(_(j)))),yt}i.TriBike={create:A,step:E,pose:Y,body:J,parts:Z,GEOM:G,tune:y,TRUNK:k,STYLE:m,GEAR:R,pitch:I,bend:U,tilt:_},t&&(Tl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Ad=Sn((w2,El)=>{(function(i){"use strict";let t=typeof El<"u"&&El.exports,e=t?Yr():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:c,cyc:l,ease:u,soft:d,add:h,norm:p,loop:g,arm:T,blend:v}=e,f={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},m=.13,b=y=>y<1.3?a(.4,.61,o((y-.7)/.6,0,1)):.61+(y-1.3)*.596,S=(y,A)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:A||1,st:Object.assign({},f,y)}),P=y=>{y.one||(y.one=1)};function M(y,A,E){let _=Math.max(0,A.v||0)/y.size,z=y.ph;d(y,"v",_,.6,E),d(y,"un",o(A.under||0,0,1),.6,E),d(y,"sp",y.v>.25||A.push>.05||y.one?1:0,.75,E),y.hit="",d(y,"push",A.push==null?o(y.v/1.3,0,1):o(A.push,0,1),.45,E),y.ph+=b(y.v)*y.st.rate*E,y.fp+=E*.55,Math.floor(y.ph)!==Math.floor(z)&&(y.hit="left",y.n++),Math.floor(y.ph+.5)!==Math.floor(z+.5)&&(y.hit="right",y.n++);let O=y.push>.08||y.one,Y=y.up;if((O||l(y.up)>.22)&&(y.up+=E*a(.42,.72,y.push)),Math.floor(y.up)!==Math.floor(Y)&&(y.one=0,O||(y.up=Math.floor(y.up))),y.kp+=y.un<.5?(y.ph-z)*3:E*a(1.1,2.1,y.push),y.un<.5){let q=y.ph*3-y.kp;y.kp+=(q-Math.round(q))*u(E,.4)}}let x=(r.ua+r.fa)/.475,C=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],N=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],D=[.785,1],R=.875,w=(y,A)=>y<A?y/A*.43:.43+(y-A)/(1-A)*.57,I=(y,A)=>y<.43?y/.43*A:A+(y-.43)/.57*(1-A),F=y=>o(.43-o((y.v-1.3)/.52,0,1)*.13+y.st.glide,.25,.55);function B(y,A,E,_,z,O){for(let[Y,q,J]of[["L",1,0],["R",-1,.5]]){let Z=s*(A+J),j=(O||0)+E*Math.sin(Z),nt=Math.pow(.5+.5*Math.cos(Z+.35),1.4),$=4+_*nt,tt=j-$,st=24+11*Math.cos(Z),ut=z*.6,at=(xt,pt)=>[q*xt+Math.sin(ut)*Math.sin(pt*n),-Math.cos(pt*n),Math.cos(ut)*Math.sin(pt*n)];y["t"+Y]=p(at(-.045,j)),y["s"+Y]=p(at(-.03,tt)),y["d"+Y]=p(at(-.1,tt+st)),y["e"+Y]=p(at(-.1,tt+st-6)),y["p"+Y]=0,y["y"+Y]=0}}let U=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function k(y,A){let E=y.st,_=U(),z=F(y),O=I(R,z),Y=o((y.v-.7)/1.1,0,1),q=l(y.ph),J=0,Z=Math.floor(y.ph);if(E.breath)for(let[ut,at]of[[1,0],[-1,.5]]){let xt=y.ph+at,pt=Math.floor(xt-O+.5),yt=pt*2+(ut<0?-1:0),Pt=E.breath===2?ut===E.side:(yt%E.breath+E.breath)%E.breath===0,Ot=xt-pt-O+.085;Pt&&(J+=ut*(1-c((Math.abs(Ot)-.055)/.135)))}y.br=Math.abs(J);let j=(52+9*Math.abs(J))*E.roll,nt=Math.cos(s*(q-O));_.tw=j*n*nt,_.pt=25*n*E.roll*Math.cos(s*(q-O-.03)),_.hy=J*88*n,_.br=y.br*.6;let $=A.sight||0,tt=-12-E.head-48*$,st=-4-10*$;_.sp=[0,1,0],_.ch=[0,Math.cos(st*n),Math.sin(st*n)],_.hd=p([J*.03,Math.cos(tt*n*(1-.6*y.br)),Math.sin(tt*n*(1-.6*y.br))]);for(let[ut,at,xt]of[["L",1,0],["R",-1,.5]]){let pt=w(l(q+xt),z),[yt,Pt,Ot,K,Dt,Xt]=g(C,pt),qt=e.shoulder(_,at,[0,a(-.9,.7,c((Pt+.45)/.9)),0]),At=pt>.4&&pt<.7?1-Math.abs(pt-.55)/.15:0;_["g"+ut]=0,[_["a"+ut],_["f"+ut]]=T(_,at,h(qt,[at*yt,Pt,Ot].map(me=>me*x)),[at*K*a(1,E.elbow,At),Dt,Xt])}return B(_,y.kp+.12,a(6,10,Y)*E.kick,a(17,30,Y)*E.kick,_.pt,11),_}function V(y){let A=U(),E=l(y.up),_=Math.sin(s*(E-.42))*a(2,5,y.push),z=-6-16*c((E-.45)/.2)*(1-c((E-.8)/.18));A.sp=[0,Math.cos(_*.6*n),Math.sin(_*.6*n)],A.ch=[0,Math.cos(-_*n),Math.sin(-_*n)],A.hd=[0,Math.cos(z*n),Math.sin(z*n)],A.pt=.05*Math.sin(s*y.kp);for(let[O,Y]of[["L",1],["R",-1]]){let[q,J,Z,j,nt,$]=g(N,E),tt=e.shoulder(A,Y,[0,a(-.9,.9,c((J+.45)/.9)),0]);A["g"+O]=0,[A["a"+O],A["f"+O]]=T(A,Y,h(tt,[Y*q,J,Z].map(st=>st*x)),[Y*j,nt,$])}return B(A,y.kp,a(7,14,y.push)*y.st.kick,a(22,46,y.push)*y.st.kick,0,1),A}function W(y){let A=U(),E=y.fp,_=Math.sin(s*E*.4);A.sp=[0,Math.cos(5*n),Math.sin(5*n)],A.ch=[.02*_,Math.cos(3*n),Math.sin(3*n)],A.hd=[0,1,-.03],A.br=.3*_,A.tw=.05*_;for(let[z,O,Y]of[["L",1,0],["R",-1,.08]]){let q=s*(E+Y),J=e.shoulder(A,O,[0,-.5,0]);A["g"+z]=0,[A["a"+z],A["f"+z]]=T(A,O,h(J,[O*(.19+.11*Math.sin(q)),-.2+.035*Math.cos(q),.27-.06*Math.sin(q)]),[O*.8,-.6,-.4])}for(let[z,O,Y]of[["L",1,0],["R",-1,.5]]){let q=s*(E*.9+Y),J=34+17*Math.sin(q),Z=50+24*Math.cos(q-.3),j=(nt,$)=>p([O*nt,-Math.cos($*n),Math.sin($*n)]);A["t"+z]=j(.14,J),A["s"+z]=j(.02,J-Z),A["d"+z]=j(.05,J-Z+42+10*Math.sin(q)),A["e"+z]=A["d"+z],A["p"+z]=0,A["y"+z]=0}return A}function L(y,A){A=A||{};let E=c(y.sp),_=c(y.un),z=null;if(E>0&&_<1&&(z=k(y,A)),E>0&&_>0){let O=V(y);z=z?v(z,O,_):O}if(E<1){let O=W(y);z=z?v(O,z,E):O}return z.lay=E,z}function G(y,A,E){let _=A.lay==null?1:A.lay,z=c(y.un),O=a(82*n,a(6.5*n,0,z)+(E.pitch||0),_),Y=E.at||[0,0,0],q=E.unit?1:y.size,J=.008*Math.sin(s*2*y.ph)*_*(1-z),Z=(a(-.62,-m,_)+J)*q*(1-z)+.015*Math.sin(s*y.fp*.4)*(1-_);return e.place(A,e.frame({size:q,tip:Math.PI/2-O,yaw:E.yaw,bank:E.bank,at:[Y[0],Y[1]+Z,Y[2]]}))}i.TriSwim={create:S,step:M,pose:L,body:G,pull:P,rate:b,glide:F,crawl:k,STYLE:f,DEEP:m,REC:D,warp:w,unwarp:I},t&&(El.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Fu=0,_c=1,Nu=2;var Pr=1,Uu=2,ks=3,Fi=0,Ne=1,Ee=2,ns=0,Hs=1,Mc=2,Ac=3,bc=4,ua=5;var is=100,zu=101,Ou=102,ku=103,Hu=104,fa=200,da=201,Gu=202,Vu=203,wc=204,Sc=205,pa=206,ma=207,Xu=208,Wu=209,Yu=210,qu=211,Qu=212,ju=213,Ju=214,Bo=0,Fo=1,No=2,Ps=3,Uo=4,zo=5,Is=6,Oo=7,Tc=0,Ku=1,Zu=2,Kn=0,Ec=1,Cc=2,Rc=3,Pc=4,Ic=5,Lc=6,Dc=7;var Bc=300,fi=301,Ni=302,Ir=303,Lr=304,ko=1e3,Yn=1001,Ho=1002,Ce=1003,ga=1004;var Fc=1005;var sn=1006,$u=1007;var di=1008;var yn=1009,Nc=1010,Uc=1011,Gs=1012,xa=1013,_n=1014,Rn=1015,zn=1016,va=1017,ya=1018,ss=1020,zc=35902,Oc=35899,kc=1021,Hc=1022,On=1023,Qn=1026,Zn=1027,Gc=1028,_a=1029,Ui=1030,Ma=1031;var Aa=1033,Dr=33776,Br=33777,Fr=33778,Nr=33779,ba=35840,wa=35841,Sa=35842,Ta=35843,Ea=36196,Ca=37492,Ra=37496,Pa=37488,Ia=37489,Ur=37490,La=37491,Da=37808,Ba=37809,Fa=37810,Na=37811,Ua=37812,za=37813,Oa=37814,ka=37815,Ha=37816,Ga=37817,Va=37818,Xa=37819,Wa=37820,Ya=37821,qa=36492,Qa=36494,ja=36495,Ja=36283,Ka=36284,zr=36285,Za=36286;var dr=2300,Go=2301,Lo=2302,pc=2303,mc=2400,gc=2401,xc=2402;var tf=3200;var Vc=0,ef=1,kn="",We="srgb",Ri="srgb-linear",pr="linear",_e="srgb";var Do=7680;var nf=519,sf=512,rf=513,of=514,Xc=515,af=516,lf=517,Wc=518,Yc=519,cf=35044,qc=35048;var Qc="300 es",Cn=2e3,mr=2001;function F0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N0.Float16Array=Float16Array);function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=gr("canvas");return i.style.display="block",i}var uu={},Ls=null;function jc(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=uf(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=uf(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in uu||(uu[t]=!0,Zt(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df={[Bo]:Bo,[No]:Is,[Uo]:Uo,[Ps]:zo,[Fo]:Fo,[Is]:No,[Oo]:Oo,[zo]:Ps},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,Vo=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function Yl(i,t,e){return(1-e)*i+e*t}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function k0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var eh=class eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eh.prototype.isVector2=!0;var ae=eh,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],p=r[o+1],g=r[o+2],T=r[o+3];if(d!==T||c!==h||l!==p||u!==g){let v=c*h+l*p+u*g+d*T;v<0&&(h=-h,p=-p,g=-g,T=-T,v=-v);let f=1-a;if(v<.9995){let m=Math.acos(v),b=Math.sin(m);f=Math.sin(f*m)/b,a=Math.sin(a*m)/b,c=c*f+h*a,l=l*f+p*a,u=u*f+g*a,d=d*f+T*a}else{c=c*f+h*a,l=l*f+p*a,u=u*f+g*a,d=d*f+T*a;let m=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=m,l*=m,u*=m,d*=m}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*d+c*p-l*h,t[e+1]=c*g+u*h+l*d-a*p,t[e+2]=l*g+u*p+a*h-c*d,t[e+3]=u*g-a*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var rt=nh,ql=new rt,fu=new ln,ih=class ih{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],T=s[0],v=s[3],f=s[6],m=s[1],b=s[4],S=s[7],P=s[2],M=s[5],x=s[8];return r[0]=o*T+a*m+c*P,r[3]=o*v+a*b+c*M,r[6]=o*f+a*S+c*x,r[1]=l*T+u*m+d*P,r[4]=l*v+u*b+d*M,r[7]=l*f+u*S+d*x,r[2]=h*T+p*m+g*P,r[5]=h*v+p*b+g*M,r[8]=h*f+p*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=e*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/g;return t[0]=d*T,t[1]=(s*l-u*n)*T,t[2]=(a*n-s*o)*T,t[3]=h*T,t[4]=(u*e-s*c)*T,t[5]=(s*r-a*e)*T,t[6]=p*T,t[7]=(n*c-l*e)*T,t[8]=(o*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ih.prototype.isMatrix3=!0;var te=ih,Ql=new te,du=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ce=H0();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=gr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},G0=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var V0=0,Jl=new rt,Je=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=sn,o=di,a=On,c=yn,l=i.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Or(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ko:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ko:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Bc;Je.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],T=c[2],v=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-T)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+T)<.1&&Math.abs(g+v)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,S=(p+1)/2,P=(f+1)/2,M=(u+h)/4,x=(d+T)/4,C=(g+v)/4;return b>S&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=C/r),this.set(n,s,r,e),this}let m=Math.sqrt((v-g)*(v-g)+(d-T)*(d-T)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(d-T)/m,this.z=(h-u)/m,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var le=sh,Wo=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ha=class ha{constructor(t,e,n,s,r,o,a,c,l,u,d,h,p,g,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,h,p,g,T,v)}set(t,e,n,s,r,o,a,c,l,u,d,h,p,g,T,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=T,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ha().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*d,g=a*u,T=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=h-T*l,e[9]=-a*c,e[2]=T-h*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,p=c*d,g=l*u,T=l*d;e[0]=h+T*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=T+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,p=c*d,g=l*u,T=l*d;e[0]=h-T*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=T-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,p=o*d,g=a*u,T=a*d;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+T,e[1]=c*d,e[5]=T*l+h,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,p=o*l,g=a*c,T=a*l;e[0]=c*u,e[4]=T-h*d,e[8]=g*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+g,e[10]=h-T*d}else if(t.order==="XZY"){let h=o*c,p=o*l,g=a*c,T=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+T,e[5]=o*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*u,e[10]=T*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,W0)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Si.crossVectors(n,mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Si.crossVectors(n,mn)),Si.normalize(),oo.crossVectors(mn,Si),s[0]=Si.x,s[4]=oo.x,s[8]=mn.x,s[1]=Si.y,s[5]=oo.y,s[9]=mn.y,s[2]=Si.z,s[6]=oo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],T=n[6],v=n[10],f=n[14],m=n[3],b=n[7],S=n[11],P=n[15],M=s[0],x=s[4],C=s[8],N=s[12],D=s[1],R=s[5],w=s[9],I=s[13],F=s[2],B=s[6],U=s[10],k=s[14],V=s[3],W=s[7],L=s[11],G=s[15];return r[0]=o*M+a*D+c*F+l*V,r[4]=o*x+a*R+c*B+l*W,r[8]=o*C+a*w+c*U+l*L,r[12]=o*N+a*I+c*k+l*G,r[1]=u*M+d*D+h*F+p*V,r[5]=u*x+d*R+h*B+p*W,r[9]=u*C+d*w+h*U+p*L,r[13]=u*N+d*I+h*k+p*G,r[2]=g*M+T*D+v*F+f*V,r[6]=g*x+T*R+v*B+f*W,r[10]=g*C+T*w+v*U+f*L,r[14]=g*N+T*I+v*k+f*G,r[3]=m*M+b*D+S*F+P*V,r[7]=m*x+b*R+S*B+P*W,r[11]=m*C+b*w+S*U+P*L,r[15]=m*N+b*I+S*k+P*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],T=t[7],v=t[11],f=t[15],m=c*p-l*h,b=a*p-l*d,S=a*h-c*d,P=o*p-l*u,M=o*h-c*u,x=o*d-a*u;return e*(T*m-v*b+f*S)-n*(g*m-v*P+f*M)+s*(g*b-T*P+f*x)-r*(g*S-T*M+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],T=t[13],v=t[14],f=t[15],m=e*a-n*o,b=e*c-s*o,S=e*l-r*o,P=n*c-s*a,M=n*l-r*a,x=s*l-r*c,C=u*T-d*g,N=u*v-h*g,D=u*f-p*g,R=d*v-h*T,w=d*f-p*T,I=h*f-p*v,F=m*I-b*w+S*R+P*D-M*N+x*C;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(a*I-c*w+l*R)*B,t[1]=(s*w-n*I-r*R)*B,t[2]=(T*x-v*M+f*P)*B,t[3]=(h*M-d*x-p*P)*B,t[4]=(c*D-o*I-l*N)*B,t[5]=(e*I-s*D+r*N)*B,t[6]=(v*S-g*x-f*b)*B,t[7]=(u*x-h*S+p*b)*B,t[8]=(o*w-a*D+l*C)*B,t[9]=(n*D-e*w-r*C)*B,t[10]=(g*M-T*S+f*m)*B,t[11]=(d*S-u*M-p*m)*B,t[12]=(a*N-o*R-c*C)*B,t[13]=(e*R-n*N+s*C)*B,t[14]=(T*b-g*P-v*m)*B,t[15]=(u*P-d*b+h*m)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,h=r*l,p=r*u,g=r*d,T=o*u,v=o*d,f=a*d,m=c*l,b=c*u,S=c*d,P=n.x,M=n.y,x=n.z;return s[0]=(1-(T+f))*P,s[1]=(p+S)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(h+f))*M,s[6]=(v+m)*M,s[7]=0,s[8]=(g+b)*x,s[9]=(v-m)*x,s[10]=(1-(h+T))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let l=1/o,u=1/a,d=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Cn,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),g,T;if(c)g=r/(o-r),T=o*r/(o-r);else if(a===Cn)g=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===mr)g=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),g,T;if(c)g=1/(o-r),T=o/(o-r);else if(a===Cn)g=-2/(o-r),T=-(o+r)/(o-r);else if(a===mr)g=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ha.prototype.isMatrix4=!0;var Me=ha,xs=new rt,Ln=new Me,X0=new rt(0,0,0),W0=new rt(1,1,1),Si=new rt,oo=new rt,mn=new rt,mu=new Me,gu=new ln,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,xu=new rt,vs=new ln,ri=new Me,ao=new rt,cr=new rt,q0=new rt,Q0=new ln,vu=new rt(1,0,0),yu=new rt(0,1,0),_u=new rt(0,0,1),Mu={type:"added"},j0={type:"removed"},ys={type:"childadded",child:null},Kl={type:"childremoved",child:null},Zl=!0,$l=!0,xn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Pi,n=new ln,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new te}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(cr,ao,this.up):ri.lookAt(ao,cr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ri),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),ys.child=t,this.dispatchEvent(ys),ys.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};xn.DEFAULT_UP=new rt(0,1,0);var nn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let T of t.hand.values()){let v=e.getJointPose(T,n),f=this._getHandJoint(l,T);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=z0(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ce.workingToColorSpace(je.copy(this),t),Math.round(he(je.r*255,0,255))*65536+Math.round(he(je.g*255,0,255))*256+Math.round(he(je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=We){ce.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(ji),Dn.s===0&&(Dn.h=ji.h),ji.s===0&&(ji.h=Dn.h);let n=Yl(Dn.h,ji.h,e),s=Yl(Dn.s,ji.s,e),r=Yl(Dn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new re;re.NAMES=pf;var yr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new rt,oi=new rt,ec=new rt,ai=new rt,_s=new rt,Ms=new rt,Au=new rt,nc=new rt,ic=new rt,sc=new rt,rc=new le,oc=new le,ac=new le,_r=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),oi.subVectors(n,e),ec.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(oi),c=Bn.dot(ec),l=oi.dot(oi),u=oi.dot(ec),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),oi.subVectors(t,e),Bn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),Ms.subVectors(r,n),nc.subVectors(t,n);let c=_s.dot(nc),l=Ms.dot(nc);if(c<=0&&l<=0)return e.copy(n);ic.subVectors(t,s);let u=_s.dot(ic),d=Ms.dot(ic);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(_s,o);sc.subVectors(t,r);let p=_s.dot(sc),g=Ms.dot(sc);if(g>=0&&p<=g)return e.copy(r);let T=p*l-c*g;if(T<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ms,a);let v=u*g-p*d;if(v<=0&&d-u>=0&&p-g>=0)return Au.subVectors(r,s),a=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(Au,a);let f=1/(v+T+h);return o=T*f,a=h*f,e.copy(n).addScaledVector(_s,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),co.subVectors(this.max,hr),As.subVectors(t.a,hr),bs.subVectors(t.b,hr),ws.subVectors(t.c,hr),!lc(K0,As,bs,ws,co)))return!1;Ti.subVectors(bs,As),Ei.subVectors(ws,bs),Ji.subVectors(As,ws);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Ji.z,Ji.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Ji.z,0,-Ji.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Ji.y,Ji.x,0];return lc(e,As,bs,ws,co)?(ho.crossVectors(Ti,Ei),e=[ho.x,ho.y,ho.z],lc(e,As,bs,ws,co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Fn=new rt,lo=new Jn,As=new rt,bs=new rt,ws=new rt,Ti=new rt,Ei=new rt,Ji=new rt,hr=new rt,co=new rt,ho=new rt,Ki=new rt,K0=[1,0,0,0,1,0,0,0,1];function lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Fe=new rt,uo=new ae,Z0=0,ke=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):O0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):k0(t,this.array)}};var Mr=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},$0=new Jn,ur=new rt,cc=new rt,Ii=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(cc)),this.expandByPoint(ur.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tp=0,En=new Me,hc=new xn,Ss=new rt,gn=new Jn,fr=new Jn,Xn=new rt,fo=new rt,po=new rt,on=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?Ar:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,gn.min),po.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(fo.addVectors(gn.min,fr.min),po.addVectors(gn.max,fr.max),gn.expandByPoint(fo),gn.expandByPoint(po)):(gn.expandByPoint(fr.min),gn.expandByPoint(fr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xn.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(t,l),Xn.add(Ss)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new rt,c[N]=new rt;let u=new rt,d=new rt,h=new rt,p=new ae,g=new ae,T=new ae,v=new rt,f=new rt;function m(N,D,R){l[N]=l[D]=l[R]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,D),h.fromBufferAttribute(n,R),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,D),T.fromBufferAttribute(r,R),d.sub(u),h.sub(u),g.sub(p),T.sub(p);let w=1/(g.x*T.y-T.x*g.y);isFinite(w)&&(v.copy(d).multiplyScalar(T.y).addScaledVector(h,-g.y).multiplyScalar(w),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-T.x).multiplyScalar(w),a[N].add(v),a[D].add(v),a[R].add(v),c[N].add(f),c[D].add(f),c[R].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,D=b.length;N<D;++N){let R=b[N],w=R.start,I=R.count;for(let F=w,B=Math.min(t.count,w+I);F<B;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new rt,P=new rt,M=new rt,x=new rt;function C(N){M.fromBufferAttribute(s,N),x.copy(M);let D=a[N];S.copy(D),S.sub(M.multiplyScalar(M.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),P.crossVectors(x,D);let w=P.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,w)}for(let N=0,D=n.count;N<D;++N)l[N]&&C(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,c=new rt,l=new rt,u=new rt,d=new rt;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),T=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,T),o.fromBufferAttribute(e,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let T=0,v=c.length;T<v;T++){a.isInterleavedBufferAttribute?p=c[T]*a.data.stride+a.offset:p=c[T]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new ke(h,u,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new rt,ep=new rt,np=new te,Nn=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ip=0,ts=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Hs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Sc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new rt,fc=new rt,mo=new rt,go=new rt,qo=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),go.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=go.dot(this.direction),c=-go.dot(mo),l=go.lengthSq(),u=Math.abs(1-o*o),d,h,p,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let T=1/u;d*=T,h*=T,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fc).addScaledVector(mo,h),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,p=t.z-o.z,g=e.x-o.x,T=e.y-o.y,v=e.z-o.z,f=n.x-o.x,m=n.y-o.y,b=n.z-o.z,S=Math.abs(c),P=Math.abs(l),M=Math.abs(u),x,C,N,D,R,w,I,F,B,U,k,V;if(S>=P&&S>=M?(N=c,w=d,B=g,V=f,c>=0?(x=l,C=u,D=h,R=p,I=T,F=v,U=m,k=b):(x=u,C=l,D=p,R=h,I=v,F=T,U=b,k=m)):P>=M?(N=l,w=h,B=T,V=m,l>=0?(x=u,C=c,D=p,R=d,I=v,F=g,U=b,k=f):(x=c,C=u,D=d,R=p,I=g,F=v,U=f,k=b)):(N=u,w=p,B=v,V=b,u>=0?(x=c,C=l,D=d,R=h,I=g,F=T,U=f,k=m):(x=l,C=c,D=h,R=d,I=T,F=g,U=m,k=f)),N===0)return null;let W=x/N,L=C/N,G=1/N,y=D-W*w,A=R-L*w,E=I-W*B,_=F-L*B,z=U-W*V,O=k-L*V,Y=z*_-O*E,q=y*O-A*z,J=E*A-_*y;if(s){if(Y<0||q<0||J<0)return null}else if((Y<0||q<0||J<0)&&(Y>0||q>0||J>0))return null;let Z=Y+q+J;if(Z===0)return null;let j=G*(Y*w+q*B+J*V);return(Z>0?j<0:j>0)?null:this.at(j/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qo=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new Me,Zi=new qo,xo=new Ii,wu=new rt,vo=new rt,yo=new rt,_o=new rt,Su=new rt,Tu=new rt,Eu=new rt,Mo=new ae,Ao=new ae,bo=new ae,dc=new le,wo=new le,Cu=new rt,So=new rt,Le=class extends xn{constructor(t=new on,e=new Qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){wo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let d=c[l];d!==0&&(dc.fromBufferAttribute(o[l],e),a?wo.addScaledVector(dc,d):wo.addScaledVector(dc.sub(n),d))}n.add(wo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(xo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(xo,wu)===null||Zi.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,T=h.length;g<T;g++){let v=h[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),b=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=m,P=b;S<P;S+=3){let M=a.getX(S),x=a.getX(S+1),C=a.getX(S+2);s=To(this,f,t,n,l,u,d,M,x,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),T=Math.min(a.count,p.start+p.count);for(let v=g,f=T;v<f;v+=3){let m=a.getX(v),b=a.getX(v+1),S=a.getX(v+2);s=To(this,o,t,n,l,u,d,m,b,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,T=h.length;g<T;g++){let v=h[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),b=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let S=m,P=b;S<P;S+=3){let M=S,x=S+1,C=S+2;s=To(this,f,t,n,l,u,d,M,x,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let v=g,f=T;v<f;v+=3){let m=v,b=v+1,S=v+2;s=To(this,o,t,n,l,u,d,m,b,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function sp(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fi,a),c===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(So);return l<e.near||l>e.far?null:{distance:l,point:So.clone(),object:i}}function To(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,vo),i.getVertexAttribute("position",c,yo),i.getVertexAttribute("position",l,_o);let u=sp(i,t,e,n,vo,yo,_o,Cu);if(u){let d=new rt;_r.getBarycoord(Cu,vo,yo,_o,d),s&&(i.getVertexAttribute("uv",a,Mo),i.getVertexAttribute("uv",c,Ao),i.getVertexAttribute("uv",l,bo),u.uv=new ae().addScaledVector(Mo,d.x).addScaledVector(Ao,d.y).addScaledVector(bo,d.z)),r&&(i.getVertexAttribute("uv1",a,Mo),i.getVertexAttribute("uv1",c,Ao),i.getVertexAttribute("uv1",l,bo),u.uv1=new ae().addScaledVector(Mo,d.x).addScaledVector(Ao,d.y).addScaledVector(bo,d.z)),o&&(i.getVertexAttribute("normal",a,Su),i.getVertexAttribute("normal",c,Tu),i.getVertexAttribute("normal",l,Eu),u.normal=new rt().addScaledVector(Su,d.x).addScaledVector(Tu,d.y).addScaledVector(Eu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new rt,materialIndex:0};_r.getNormal(vo,yo,_o,h.normal),u.face=h,u.barycoord=d}return u}var Fs=class extends Je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ce,u=Ce,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var $i=new Ii,rp=new ae(.5,.5),Eo=new rt,es=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],T=r[9],v=r[10],f=r[11],m=r[12],b=r[13],S=r[14],P=r[15];if(s[0].setComponents(l-o,p-u,f-g,P-m).normalize(),s[1].setComponents(l+o,p+u,f+g,P+m).normalize(),s[2].setComponents(l+a,p+d,f+T,P+b).normalize(),s[3].setComponents(l-a,p-d,f-T,P-b).normalize(),n)s[4].setComponents(c,h,v,S).normalize(),s[5].setComponents(l-c,p-h,f-v,P-S).normalize();else if(s[4].setComponents(l-c,p-h,f-v,P-S).normalize(),e===Cn)s[5].setComponents(l+c,p+h,f+v,P+S).normalize();else if(e===mr)s[5].setComponents(c,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=rp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Me,jo=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var br=class extends Je{constructor(t=[],e=fi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Un=class extends Je{constructor(t,e,n=_n,s,r,o,a=Ce,c=Ce,l,u=Qn,d=1){if(u!==Qn&&u!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends Un{constructor(t,e=_n,n=fi,s,r,o=Ce,a=Ce,c,l=Qn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ns=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function g(T,v,f,m,b,S,P,M,x,C,N){let D=S/x,R=P/C,w=S/2,I=P/2,F=M/2,B=x+1,U=C+1,k=0,V=0,W=new rt;for(let L=0;L<U;L++){let G=L*R-I;for(let y=0;y<B;y++){let A=y*D-w;W[T]=A*m,W[v]=G*b,W[f]=F,l.push(W.x,W.y,W.z),W[T]=0,W[v]=0,W[f]=M>0?1:-1,u.push(W.x,W.y,W.z),d.push(y/x),d.push(1-L/C),k+=1}}for(let L=0;L<C;L++)for(let G=0;G<x;G++){let y=h+G+B*L,A=h+G+B*(L+1),E=h+(G+1)+B*(L+1),_=h+(G+1)+B*L;c.push(y,A,_),c.push(A,E,_),V+=6}a.addGroup(p,V,N),p+=V,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Tr=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,h=e/c,p=[],g=[],T=[],v=[];for(let f=0;f<u;f++){let m=f*h-o;for(let b=0;b<l;b++){let S=b*d-r;g.push(S,-m,0),T.push(0,0,1),v.push(b/a),v.push(1-f/c)}}for(let f=0;f<c;f++)for(let m=0;m<a;m++){let b=m+l*f,S=m+l*(f+1),P=m+1+l*(f+1),M=m+1+l*f;p.push(b,S,M),p.push(S,P,M)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(T,3)),this.setAttribute("uv",new Ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Er=class i extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new rt,h=new rt,p=[],g=[],T=[],v=[];for(let f=0;f<=n;f++){let m=[],b=f/n,S=o+b*a,P=t*Math.cos(S),M=Math.sqrt(t*t-P*P),x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let N=C/e,D=s+N*r;d.x=-M*Math.cos(D),d.y=P,d.z=M*Math.sin(D),g.push(d.x,d.y,d.z),h.copy(d).normalize(),T.push(h.x,h.y,h.z),v.push(N+x,1-b),m.push(l++)}u.push(m)}for(let f=0;f<n;f++)for(let m=0;m<e;m++){let b=u[f][m+1],S=u[f][m],P=u[f+1][m],M=u[f+1][m+1];(f!==0||o>0)&&p.push(b,S,M),(f!==n-1||c<Math.PI)&&p.push(S,P,M)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(T,3)),this.setAttribute("uv",new Ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var mf={clone:rs,merge:Ke},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ko=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=t,a=2*e-n;break;case xc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gc:o=t,c=2*n-e;break;case xc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),T=g*g,v=T*g,f=-h*v+2*h*T-h*g,m=(1+h)*v+(-1.5-2*h)*T+(-.5+h)*g+1,b=(-1-p)*v+(1.5+p)*T+.5*g,S=p*v-p*T;for(let P=0;P!==a;++P)r[P]=f*o[u+P]+m*o[l+P]+b*o[c+P]+S*o[d+P];return r}},ta=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},ea=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},na=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-e)/(s-e),T=1-g;for(let v=0;v!==a;++v)r[v]=o[l+v]*T+o[c+v]*g;return r}let h=a*2,p=t-1;for(let g=0;g!==a;++g){let T=o[l+g],v=o[c+g],f=p*h+g*2,m=d[f],b=d[f+1],S=t*h+g*2,P=u[S],M=u[S+1],x=hp(n,e,m,P,s);r[g]=gf(x,T,b,M,v)}return r}};function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=gf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=cp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Co(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Co(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Co(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&U0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let T=e[d+g];if(T!==e[h+g]||T!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Go;var Di=class extends vn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=dr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="color";var sa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="number";var ra=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends vn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=dr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new aa,la=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=new rt,Po=new ln,Wn=new rt,Rr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ro,Po,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Po,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ro,Po,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Po,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new rt,Du=new ae,Bu=new ae,en=class extends Rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Bu),e.subVectors(Bu,Du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Us=class extends Rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zs=class extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Es=-90,Cs=1,Os=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Es,Cs,t,e);s.layers=this.layers,this.add(s);let r=new en(Es,Cs,t,e);r.layers=this.layers,this.add(r);let o=new en(Es,Cs,t,e);o.layers=this.layers,this.add(o);let a=new en(Es,Cs,t,e);a.layers=this.layers,this.add(a);let c=new en(Es,Cs,t,e);c.layers=this.layers,this.add(c);let l=new en(Es,Cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",up=new RegExp("["+Zc+"]","g"),$c="[^"+Zc+"]",fp="[^"+Zc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",$c),pp=/(WCOD+)?/.source.replace("WCOD",fp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),xp=new RegExp("^"+dp+pp+mp+gp+"$"),vp=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],vc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(e.objectIndex)||Io.includes(s)||Io.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=vc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var rh=class rh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rh.prototype.isMatrix2=!0;var yc=rh;function th(i,t,e,n){let s=yp(n);switch(e){case kc:return i*t;case Gc:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case Hc:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Aa:return i*t*4/s.components*s.byteLength;case Dr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ca:case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ur:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qa:case Qa:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zr:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case yn:case Nc:return{byteLength:1,components:1};case Gs:case Uc:case zn:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case _n:case xa:case Rn:return{byteLength:4,components:1};case zc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){let t=new WeakMap;function e(c,l){let u=c.array,d=c.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let T=h[p],v=h[g];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++p,h[p]=v)}h.length=p+1;for(let g=0,T=h.length;g<T;g++){let v=h[g];i.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Np=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_m=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Im=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$g=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Ap,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Sp,alphatest_fragment:Tp,alphatest_pars_fragment:Ep,aomap_fragment:Cp,aomap_pars_fragment:Rp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Bp,iridescence_fragment:Fp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Xp,common:Wp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:qp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:Zp,envmap_fragment:$p,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:ym,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:Am,lightprobes_pars_fragment:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Em,map_fragment:Cm,map_pars_fragment:Rm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Bm,morphcolor_vertex:Fm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:zm,normal_fragment_begin:Om,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Zm,dithering_fragment:$m,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:_g,background_vert:Mg,background_frag:Ag,backgroundCube_vert:bg,backgroundCube_frag:wg,cube_vert:Sg,cube_frag:Tg,depth_vert:Eg,depth_frag:Cg,distance_vert:Rg,distance_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Bg,meshbasic_vert:Fg,meshbasic_frag:Ng,meshlambert_vert:Ug,meshlambert_frag:zg,meshmatcap_vert:Og,meshmatcap_frag:kg,meshnormal_vert:Hg,meshnormal_frag:Gg,meshphong_vert:Vg,meshphong_frag:Xg,meshphysical_vert:Wg,meshphysical_frag:Yg,meshtoon_vert:qg,meshtoon_frag:Qg,points_vert:jg,points_frag:Jg,shadow_vert:Kg,shadow_frag:Zg,sprite_vert:$g,sprite_frag:t1},Gr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ns(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:ns});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=sn),new Os(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Le(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,t,e){return new Gr(i,{minFilter:di,generateMipmaps:t,type:zn,colorSpace:Ri,depthBuffer:e})}function Xs(i,t,e){return new He({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Ne,blending:ns,depthTest:!1,depthWrite:!1})}function vf(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yf(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e1=256,_f=256,n1=512,lh=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($a(6/r),16),e1),a=Math.min(2*o,_f),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=il(o,!1,!1),n.texture.minFilter=sn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=i1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),_f),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function i1(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Nt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ti={basic:{uniforms:Ke([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ke([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ke([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ke([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ke([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ke([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ke([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ke([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ke([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ke([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ke([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Ke([Nt.common,Nt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Ke([Nt.lights,Nt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ti.physical={uniforms:Ke([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var tl={r:0,b:0,g:0},s1=new Me,kf=new te;kf.set(-1,0,0,0,1,0,0,0,1);function r1(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,c,l,u=null,d=0,h=null,p=new WeakMap,g=null;function T(P){let M=P.isScene===!0?P.background:null;if(M&&M.isTexture){let x=M.mapping;(x===fi||x===Ni||x===Ir||x===Lr)&&P.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(P):M=t.get(M)}return M}function v(P){let M=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let C=P.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==C){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new lh(i)),x.renderTarget=g.fromTexture(M,C,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=C}return x.renderTarget.texture}function f(P){let M=!1,x=T(P);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(P,M){let x=T(M);x&&x.isCubeTexture?(l===void 0&&(l=new Le(new Ns(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:rs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kf),l.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Le(new Tr(2,2),new He({name:"BackgroundMaterial",uniforms:rs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function b(P,M){P.getRGB(tl,Kc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,M,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(P,M=1){o.set(P),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,b(o,a)},render:f,addToRenderList:m,dispose:S}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(R,w,I,F,B){let U=!1,k=d(R,F,I,w);r!==k&&(r=k,l(r.object)),U=p(R,F,I,B),U&&g(R,F,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,S(R,w,I,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,w,I,F){let B=F.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let k=R.isInstancedMesh===!0?R.id:0,V=U[k];V===void 0&&(V={},U[k]=V);let W=V[I.id];W===void 0&&(W={},V[I.id]=W);let L=W[B];return L===void 0&&(L=h(c()),W[B]=L),L}function h(R){let w=[],I=[],F=[];for(let B=0;B<e;B++)w[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,w,I,F){let B=r.attributes,U=w.attributes,k=0,V=I.getAttributes();for(let W in V)if(V[W].location>=0){let G=B[W],y=U[W];if(y===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(y=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(y=R.instanceColor)),G===void 0||G.attribute!==y||y&&G.data!==y.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(R,w,I,F){let B={},U=w.attributes,k=0,V=I.getAttributes();for(let W in V)if(V[W].location>=0){let G=U[W];G===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));let y={};y.attribute=G,G&&G.data&&(y.data=G.data),B[W]=y,k++}r.attributes=B,r.attributesNum=k,r.index=F}function T(){let R=r.newAttributes;for(let w=0,I=R.length;w<I;w++)R[w]=0}function v(R){f(R,0)}function f(R,w){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),B[R]!==w&&(i.vertexAttribDivisor(R,w),B[R]=w)}function m(){let R=r.newAttributes,w=r.enabledAttributes;for(let I=0,F=w.length;I<F;I++)w[I]!==R[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function b(R,w,I,F,B,U,k){k===!0?i.vertexAttribIPointer(R,w,I,B,U):i.vertexAttribPointer(R,w,I,F,B,U)}function S(R,w,I,F){T();let B=F.attributes,U=I.getAttributes(),k=w.defaultAttributeValues;for(let V in U){let W=U[V];if(W.location>=0){let L=B[V];if(L===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(L=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(L=R.instanceColor)),L!==void 0){let G=L.normalized,y=L.itemSize,A=t.get(L);if(A===void 0)continue;let E=A.buffer,_=A.type,z=A.bytesPerElement,O=_===i.INT||_===i.UNSIGNED_INT||L.gpuType===xa;if(L.isInterleavedBufferAttribute){let Y=L.data,q=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,J=L.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)f(W.location+Z,Y.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<W.locationSize;Z++)v(W.location+Z);i.bindBuffer(i.ARRAY_BUFFER,E);for(let Z=0;Z<W.locationSize;Z++)b(W.location+Z,y/W.locationSize,_,G,q*z,(J+y/W.locationSize*Z)*z,O)}else{if(L.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)f(W.location+Y,L.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Y=0;Y<W.locationSize;Y++)v(W.location+Y);i.bindBuffer(i.ARRAY_BUFFER,E);for(let Y=0;Y<W.locationSize;Y++)b(W.location+Y,y/W.locationSize,_,G,y*z,y/W.locationSize*Y*z,O)}}else if(k!==void 0){let G=k[V];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(W.location,G);break;case 3:i.vertexAttrib3fv(W.location,G);break;case 4:i.vertexAttrib4fv(W.location,G);break;default:i.vertexAttrib1fv(W.location,G)}}}}m()}function P(){N();for(let R in n){let w=n[R];for(let I in w){let F=w[I];for(let B in F){let U=F[B];for(let k in U)u(U[k].object),delete U[k];delete F[B]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let w=n[R.id];for(let I in w){let F=w[I];for(let B in F){let U=F[B];for(let k in U)u(U[k].object),delete U[k];delete F[B]}}delete n[R.id]}function x(R){for(let w in n){let I=n[w];for(let F in I){let B=I[F];if(B[R.id]===void 0)continue;let U=B[R.id];for(let k in U)u(U[k].object),delete U[k];delete B[R.id]}}}function C(R){for(let w in n){let I=n[w],F=R.isInstancedMesh===!0?R.id:0,B=I[F];if(B!==void 0){for(let U in B){let k=B[U];for(let V in k)u(k[V].object),delete k[V];delete B[U]}delete I[F],Object.keys(I).length===0&&delete n[w]}}}function N(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:v,disableUnusedAttributes:m}}function a1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function l1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==On&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let C=x===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Rn&&!C&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:T,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:b,maxFragmentUniforms:S,maxSamples:P,samples:M}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,T=d.clipIntersection,v=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!v)r?u(null):l();else{let m=r?0:n,b=m*4,S=f.clippingState||null;c.value=S,S=u(g,h,b,p);for(let P=0;P!==b;++P)S[P]=e[P];f.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,g){let T=d!==null?d.length:0,v=null;if(T!==0){if(v=c.value,g!==!0||v===null){let f=p+T*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let b=0,S=p;b!==T;++b,S+=4)o.copy(d[b]).applyMatrix4(m,a),o.normal.toArray(v,S),v[S+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,v}}var Mf=256,h1=3,u1=20,Hf=256,Gf=16,f1=3,d1=new rt,p1=new re,sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(p1));let v=new Os(n,s,u);return v.position.copy(a),v.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=g,t.background=T,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,$a(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ni?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-h1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function m1(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g1(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x1(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function v1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ir||p===Lr)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let T=new Gr(g.height);return T.fromEquirectangularTexture(i,h),t.set(h,T),h.addEventListener("dispose",l),a(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Ir||p===Lr,T=p===fi||p===Ni;if(g||T){let v=e.get(h),f=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new sl(i)),v=g?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let m=h.image;return g&&m&&m.height>0||T&&m&&c(m)?(n===null&&(n=new sl(i)),v=g?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function a(h,p){return p===Ir?h.mapping=fi:p===Lr&&(h.mapping=Ni),h}function c(h){let p=0,g=6;for(let T=0;T<g;T++)h[T]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function _1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let T=r.get(g);T&&(t.remove(T),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,T){return s[T.id]!==void 0||(T.addEventListener("dispose",a),s[T.id]=new WeakRef(T),o.register(T,T.id,T),e.memory.geometries++),T}function u(g){let T=g.attributes;for(let v in T)t.update(T[v],i.ARRAY_BUFFER)}function d(g){let T=g.index,v=g.attributes.position,f=0;if(v===void 0)return;let m=T!==null?T.count:v.count-1,b=v.count>=65535?Ar:Mr,S=new b(Math.ceil(m/3)*6,1),P=S.array;if(T!==null){let x=T.array;f=T.version;for(let C=0,N=0;C<m;C+=3){let D=x[C+0],R=x[C+1],w=x[C+2];P[N++]=D,P[N++]=R,P[N++]=R,P[N++]=w,P[N++]=w,P[N++]=D}}else{f=v.version;for(let x=0,C=0;x<m;x+=3){let N=x+0,D=x+1,R=x+2;P[C++]=N,P[C++]=D,P[C++]=D,P[C++]=R,P[C++]=R,P[C++]=N}}S.version=f;let M=r.get(g);M&&t.remove(M),r.set(g,S)}function h(g){let T=r.get(g);if(T){let v=g.index;v!==null&&T.version<v.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let T=s[g].deref();T!==void 0&&c(T)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function M1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*o,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let T=0;for(let v=0;v<p;v++)T+=h[v];e.update(T,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function A1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new le;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),T===!0&&(b=3);let S=a.attributes.position.count*b,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*P*4*d),x=new xr(M,S,P,d);x.type=Rn,x.needsUpdate=!0;let C=b*4;for(let D=0;D<d;D++){let R=v[D],w=f[D],I=m[D],F=S*P*4*D;for(let B=0;B<R.count;B++){let U=B*C;p===!0&&(s.fromBufferAttribute(R,B),M[F+U+0]=s.x,M[F+U+1]=s.y,M[F+U+2]=s.z,M[F+U+3]=0),g===!0&&(s.fromBufferAttribute(w,B),M[F+U+4]=s.x,M[F+U+5]=s.y,M[F+U+6]=s.z,M[F+U+7]=0),T===!0&&(s.fromBufferAttribute(I,B),M[F+U+8]=s.x,M[F+U+9]=s.y,M[F+U+10]=s.z,M[F+U+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ae(S,P)},n.set(a,h),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function w1(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var S1={[Ec]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function T1(i,t,e,n,s,r){let o=new rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new on;u.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Le(u,d),p=new Us(-1,1,1,-1,0,1),g=null,T=null,v=!1,f,m=null,b=[],S=!1,P=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),c!==null&&c.setSize(M,x);for(let C=0;C<b.length;C++){let N=b[C];N.setSize&&N.setSize(M,x)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let x=o.width,C=o.height;b.length>0&&a===null&&(a=new rn(x,C,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new rn(x,C,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&b.some(D=>D.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&l===null&&(l=new Un(x,C),r===!0&&(l.format=Zn,l.type=ss)),o.dispose(),o.depthTexture=N?l:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let D=0;D<b.length;D++){let R=b[D];R.setSize&&R.setSize(x,C),N&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,x){if(v||M.toneMapping===Kn&&b.length===0)return!1;if(m=x,x!==null){let C=x.width,N=x.height;(o.width!==C||o.height!==N)&&this.setSize(C,N)}return S===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=f,v=!0;let x=performance.now(),C=(x-P)/1e3;P=x;let N=o,D=a;for(let R=0;R<b.length;R++){let w=b[R];w.enabled!==!1&&(w.render(M,D,N,C),w.needsSwap!==!1&&(N=D,D=D===a?c:a))}if(g!==M.outputColorSpace||T!==M.toneMapping){g=M.outputColorSpace,T=M.toneMapping,d.defines={},ce.getTransfer(g)===_e&&(d.defines.SRGB_TRANSFER="");let R=S1[T];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(m),M.render(h,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Vf=new Je,Xf=new Un(1,1),Wf=new wr(1),Yf=new xr,qf=new Yo,Qf=new br,Af=[],bf=[],wf=new Float32Array(16),Sf=new Float32Array(9),Tf=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Ve(e,n)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Ve(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Ve(e,n)}}function B1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function al(i){return i.version===0&&(i.compareFunction=Yc,i.needsUpdate=!0),i}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(Xf):r=Vf,e.setTexture2D(t||r,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qf,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(Wf):r=Qf,e.setTextureCube(t||r,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function Y1(i){switch(i){case 5126:return E1;case 35664:return C1;case 35665:return R1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return B1;case 35667:case 35671:return F1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return z1;case 36294:return O1;case 36295:return k1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(i,t){i.uniform1fv(this.addr,t)}function Q1(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function j1(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function J1(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function K1(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z1(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $1(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tx(i,t){i.uniform1iv(this.addr,t)}function ex(i,t){i.uniform2iv(this.addr,t)}function nx(i,t){i.uniform3iv(this.addr,t)}function ix(i,t){i.uniform4iv(this.addr,t)}function sx(i,t){i.uniform1uiv(this.addr,t)}function rx(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function ax(i,t){i.uniform4uiv(this.addr,t)}function lx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(Xf):o=Vf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function cx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qf,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(Wf):o=Qf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yf,r[o])}function fx(i){switch(i){case 5126:return q1;case 35664:return Q1;case 35665:return j1;case 35666:return J1;case 35674:return K1;case 35675:return Z1;case 35676:return $1;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ef(e,l===void 0?new ch(a,i,t):new hh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new uh(a),Ef(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);dx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var px=37297,mx=0;function gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rf=new te;function xx(i){ce._getMatrix(Rf,ce.workingColorSpace,i);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case pr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gx(i.getShaderSource(t),a)}else return r}function vx(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Ec]:"Linear",[Cc]:"Reinhard",[Rc]:"Cineon",[Pc]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Ic]:"Custom"};function _x(i,t){let e=yx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new rt;function Mx(){ce.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function bx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function If(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(Sx,Tx)}function Tx(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(Ex,Cx)}function Cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Rx={[Pr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Rx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[Ni]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Px(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lx(e),d=Bx(e),h=Ax(e),p=bx(r),g=s.createProgram(),T,v,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hr).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hr).join(`
`),v.length>0&&(v+=`
`)):(T=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),v=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Kn?_x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=fh(o),o=If(o,e),o=Lf(o,e),a=fh(a),a=If(a,e),a=Lf(a,e),o=Df(o),a=Df(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let m=f+T+o,b=f+v+a,S=Cf(s,s.VERTEX_SHADER,m),P=Cf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(D){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",w=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(P)||"",F=R.trim(),B=w.trim(),U=I.trim(),k=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,P);else{let W=Pf(s,S,"vertex"),L=Pf(s,P,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+W+`
`+L)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(B===""||U==="")&&(V=!1);V&&(D.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:T},fragmentShader:{log:U,prefix:v}})}s.deleteShader(S),s.deleteShader(P),x=new Vs(s,g),C=wx(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let C;this.getAttributes=function(){return C===void 0&&M(this),C};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,px)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}var Nx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};function Ux(i){return i===Ui||i===Ur||i===zr}function zx(i,t,e,n,s,r){let o=new vr,a=new dh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,C,N,D,R,w){let I=D.fog,F=R.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||B,U),V=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=L!==void 0?L.length:0,y=0;F.morphAttributes.position!==void 0&&(y=1),F.morphAttributes.normal!==void 0&&(y=2),F.morphAttributes.color!==void 0&&(y=3);let A,E,_,z;if(V){let Bt=ti[V];A=Bt.vertexShader,E=Bt.fragmentShader}else{A=x.vertexShader,E=x.fragmentShader;let Bt=a.getVertexShaderStage(x),Ht=a.getFragmentShaderStage(x);a.update(x,Bt,Ht),_=Bt.id,z=Ht.id}let O=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),q=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,Z=!!x.map,j=!!x.matcap,nt=!!k,$=nt&&k.isPMREMTexture===!0,tt=!!x.aoMap,st=!!x.lightMap,ut=!!x.bumpMap&&x.wireframe===!1,at=!!x.normalMap,xt=!!x.displacementMap,pt=!!x.emissiveMap,yt=!!x.metalnessMap,Pt=!!x.roughnessMap,Ot=x.anisotropy>0,K=x.clearcoat>0,Dt=x.diffuseRoughness>0,Xt=x.dispersion>0,qt=x.retroreflectivity>0,At=x.iridescence>0,me=x.sheen>0,Qt=x.transmission>0,zt=Ot&&!!x.anisotropyMap,Q=K&&!!x.clearcoatMap,H=K&&!!x.clearcoatNormalMap,ot=K&&!!x.clearcoatRoughnessMap,Mt=Dt&&!!x.diffuseRoughnessMap,gt=At&&!!x.iridescenceMap,Tt=At&&!!x.iridescenceThicknessMap,St=me&&!!x.sheenColorMap,ft=me&&!!x.sheenRoughnessMap,mt=!!x.specularMap,wt=!!x.specularColorMap,Ut=!!x.specularIntensityMap,et=Qt&&!!x.transmissionMap,dt=Qt&&!!x.thicknessMap,_t=!!x.gradientMap,bt=!!x.alphaMap,It=x.alphaTest>0,Lt=!!x.alphaHash,Jt=!!x.extensions,vt=Kn;x.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ee=$?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Wt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:A,fragmentShader:E,defines:x.defines,customVertexShaderID:_,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:q,instancingColor:q&&R.instanceColor!==null,instancingMorph:q&&R.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Z,matcap:j,envMap:nt,envMapMode:nt&&k.mapping,envMapPMREM:$,envMapMaxLod:$?ee.length-1:null,envMapSize:$?ee[0].width:null,aoMap:tt,lightMap:st,bumpMap:ut,normalMap:at,displacementMap:xt,emissiveMap:pt,normalMapObjectSpace:at&&x.normalMapType===ef,normalMapTangentSpace:at&&x.normalMapType===Vc,packedNormalMap:at&&x.normalMapType===Vc&&Ux(x.normalMap.format),metalnessMap:yt,roughnessMap:Pt,anisotropy:Ot,anisotropyMap:zt,clearcoat:K,clearcoatMap:Q,clearcoatNormalMap:H,clearcoatRoughnessMap:ot,diffuseRoughness:Dt,diffuseRoughnessMap:Mt,dispersion:Xt,retroreflection:qt,iridescence:At,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:me,sheenColorMap:St,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:wt,specularIntensityMap:Ut,transmission:Qt,transmissionMap:et,thicknessMap:dt,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:It,alphaHash:Lt,combine:x.combine,mapUv:Z&&p(x.map.channel),aoMapUv:tt&&p(x.aoMap.channel),lightMapUv:st&&p(x.lightMap.channel),bumpMapUv:ut&&p(x.bumpMap.channel),normalMapUv:at&&p(x.normalMap.channel),displacementMapUv:xt&&p(x.displacementMap.channel),emissiveMapUv:pt&&p(x.emissiveMap.channel),metalnessMapUv:yt&&p(x.metalnessMap.channel),roughnessMapUv:Pt&&p(x.roughnessMap.channel),anisotropyMapUv:zt&&p(x.anisotropyMap.channel),clearcoatMapUv:Q&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:H&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&p(x.sheenRoughnessMap.channel),specularMapUv:mt&&p(x.specularMap.channel),specularColorMapUv:wt&&p(x.specularColorMap.channel),specularIntensityMapUv:Ut&&p(x.specularIntensityMap.channel),transmissionMapUv:et&&p(x.transmissionMap.channel),thicknessMapUv:dt&&p(x.thicknessMap.channel),alphaMapUv:bt&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(at||Ot),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Z||bt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&at===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Y,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:y,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Z&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Ne,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function T(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)C.push(N),C.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(v(C,x),f(C,x)),C.push(x.customProgramCacheKey),C.join()}function v(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function f(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function m(x){let C=h[x.type],N;if(C){let D=ti[C];N=mf.clone(D.uniforms)}else N=x.uniforms;return N}function b(x,C){let N=u.get(C);return N!==void 0?++N.usedTimes:(N=new Fx(i,C,x,s),l.push(N),u.set(C,N)),N}function S(x){if(--x.usedTimes===0){let C=l.indexOf(x);l[C]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){a.remove(x)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:T,getUniforms:m,acquireProgram:b,releaseProgram:S,releaseShaderCache:P,programs:l,dispose:M}}function Ox(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,T,v,f){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:v,group:f},i[t]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=g,m.materialVariant=o(h),m.groupOrder=T,m.renderOrder=h.renderOrder,m.z=v,m.group=f),t++,m}function c(h,p,g,T,v,f,m){m.reversedDepth===!0&&(v=-v);let b=a(h,p,g,T,v,f);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(h,p,g,T,v,f){let m=a(h,p,g,T,v,f);g.transmission>0?n.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function u(h,p){e.length>1&&e.sort(h||kx),n.length>1&&n.sort(p||Ff),s.length>1&&s.sort(p||Ff)}function d(){for(let h=t,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Hx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nf,i.set(n,[o])):s>=r.length?(o=new Nf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new re};break;case"SpotLight":e={position:new rt,direction:new rt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function Wx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yx(i){let t=new Gx,e=Vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Me,o=new Me;function a(l){let u=0,d=0,h=0,p=0,g=0,T=0,v=0,f=0,m=0,b=0,S=0,P=0,M=0,x=0,C=0,N=0;l.sort(Wx);for(let R=0,w=l.length;R<w;R++){let I=l[R],F=I.color,B=I.intensity,U=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ui?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*B,d+=F.g*B,h+=F.b*B;else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=k;let G=W.getViewportCount();for(let y=0;y<G;y++)n.sunShadowMatrix[T+y]=W.getMatrix(y),n.sunShadowCascade[T+y]=W._cascadeData[y];T+=G,g++}n.sun[p]=V,p++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.directionalShadow[v]=L,n.directionalShadowMap[v]=k,n.directionalShadowMatrix[v]=I.shadow.matrix,P++}n.directional[v]=V,v++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(F).multiplyScalar(B),V.distance=U,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[m]=V;let W=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,W.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[m]=W.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.spotShadow[m]=L,n.spotShadowMap[m]=k,x++}m++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(F).multiplyScalar(B),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=V,b++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,L.shadowCameraNear=W.camera.near,L.shadowCameraFar=W.camera.far,n.pointShadow[f]=L,n.pointShadowMap[f]=k,n.pointShadowMatrix[f]=I.shadow.matrix,M++}n.point[f]=V,f++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(B),V.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[S]=V,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.sunLength!==p||D.directionalLength!==v||D.pointLength!==f||D.spotLength!==m||D.rectAreaLength!==b||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==P||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==C)&&(n.sun.length=p,n.directional.length=v,n.spot.length=m,n.rectArea.length=b,n.point.length=f,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+C-N,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=N,D.sunLength=p,D.directionalLength=v,D.pointLength=f,D.spotLength=m,D.rectAreaLength=b,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=P,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=C,n.version=Xx++)}function c(l,u){let d=0,h=0,p=0,g=0,T=0,v=0,f=u.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let S=l[m];if(S.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),h++}else if(S.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),o.identity(),r.copy(S.matrixWorld),r.premultiply(f),o.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),T++}else if(S.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let P=n.hemi[v];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(f),v++}}}return{setup:a,setupView:c,state:n}}function Uf(i){let t=new Yx(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function qx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uf(i),t.set(s,[a])):r>=o.length?(a=new Uf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jx=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],Kx=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],zf=new Me,kr=new rt,ah=new rt;function Zx(i,t,e){let n=new es,s=new ae,r=new ae,o=new le,a=new Ko,c=new Zo,l={},u=e.maxTextureSize,d={[Fi]:Ne,[Ne]:Fi,[Ee]:Ee},h=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Qx,fragmentShader:jx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Le(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let f=this.type;this.render=function(M,x,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Uu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let N=i.getRenderTarget(),D=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),w=i.state;w.setBlending(ns),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let I=f!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let U=M[F],k=U.shadow;if(k===void 0){Zt("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();s.multiply(V),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ks){if(U.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new rn(s.x,s.y,{format:Ui,type:zn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new Un(s.x,s.y,Rn),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ce,k.map.depthTexture.magFilter=Ce}else U.isPointLight?(k.map=new Gr(s.x),k.map.depthTexture=new wr(s.x,_n)):(k.map=new rn(s.x,s.y),k.map.depthTexture=new Un(s.x,s.y,_n)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===Pr?(k.map.depthTexture.compareFunction=W?Wc:Xc,k.map.depthTexture.minFilter=sn,k.map.depthTexture.magFilter=sn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ce,k.map.depthTexture.magFilter=Ce);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let L=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,C);let G=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:C.layers;for(let y=0;y<L;y++){let A=k.getCamera(y);if(U.isPointLight){let E=k.camera,_=k.matrix,z=U.distance||E.far;z!==E.far&&(E.far=z,E.updateProjectionMatrix()),kr.setFromMatrixPosition(U.matrixWorld),E.position.copy(kr),ah.copy(E.position),ah.add(Jx[y]),E.up.copy(Kx[y]),E.lookAt(ah),E.updateMatrixWorld(),_.makeTranslation(-kr.x,-kr.y,-kr.z),zf.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zf,E.coordinateSystem,E.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,y),i.clear();else{y===0&&(i.setRenderTarget(k.map),i.clear());let E=k.getViewport(y);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),w.viewport(o)}n=k.getFrustum(y),S(x,C,A,U,G,this.type)}k.isPointLightShadow!==!0&&this.type===ks&&m(k,C),k.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(N,D,R)};function m(M,x){let C=t.update(T);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new rn(s.x,s.y,{format:Ui,type:zn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,C,h,T,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,C,p,T,null)}function b(M,x,C,N){let D=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)D=R;else if(D=C.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let w=D.uuid,I=x.uuid,F=l[w];F===void 0&&(F={},l[w]=F);let B=F[I];B===void 0&&(B=D.clone(),F[I]=B,x.addEventListener("dispose",P)),D=B}if(D.visible=x.visible,D.wireframe=x.wireframe,N===ks?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:d[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let w=i.properties.get(D);w.light=C}return D}function S(M,x,C,N,D,R){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ks)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let U=F.groups;for(let k=0,V=U.length;k<V;k++){let W=U[k],L=B[W.materialIndex];if(L&&L.visible){let G=b(M,L,N,R);M.onBeforeShadow(i,M,x,C,F,G,W),i.renderBufferDirect(C,null,F,G,M,W),M.onAfterShadow(i,M,x,C,F,G,W)}}}else if(B.visible){let U=b(M,B,N,R);M.onBeforeShadow(i,M,x,C,F,U,null),i.renderBufferDirect(C,null,F,U,M,null),M.onAfterShadow(i,M,x,C,F,U,null)}}let I=M.children;for(let F=0,B=I.length;F<B;F++)S(I[F],x,C,N,D,R)}function P(M){M.target.removeEventListener("dispose",P);for(let C in l){let N=l[C],D=M.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function $x(i,t){function e(){let et=!1,dt=new le,_t=null,bt=new le(0,0,0,0);return{setMask:function(It){_t!==It&&!et&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){et=It},setClear:function(It,Lt,Jt,vt,ee){ee===!0&&(It*=vt,Lt*=vt,Jt*=vt),dt.set(It,Lt,Jt,vt),bt.equals(dt)===!1&&(i.clearColor(It,Lt,Jt,vt),bt.copy(dt))},reset:function(){et=!1,_t=null,bt.set(-1,0,0,0)}}}function n(){let et=!1,dt=!1,_t=null,bt=null,It=null;return{setReversed:function(Lt){if(dt!==Lt){let Jt=t.get("EXT_clip_control");Lt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),dt=Lt;let vt=It;It=null,this.setClear(vt)}},getReversed:function(){return dt},setTest:function(Lt){Lt?Y(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Lt){_t!==Lt&&!et&&(i.depthMask(Lt),_t=Lt)},setFunc:function(Lt){if(dt&&(Lt=df[Lt]),bt!==Lt){switch(Lt){case Bo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Is:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Lt}},setLocked:function(Lt){et=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,dt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){et=!1,_t=null,bt=null,It=null,dt=!1}}}function s(){let et=!1,dt=null,_t=null,bt=null,It=null,Lt=null,Jt=null,vt=null,ee=null;return{setTest:function(Wt){et||(Wt?Y(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Wt){dt!==Wt&&!et&&(i.stencilMask(Wt),dt=Wt)},setFunc:function(Wt,Bt,Ht){(_t!==Wt||bt!==Bt||It!==Ht)&&(i.stencilFunc(Wt,Bt,Ht),_t=Wt,bt=Bt,It=Ht)},setOp:function(Wt,Bt,Ht){(Lt!==Wt||Jt!==Bt||vt!==Ht)&&(i.stencilOp(Wt,Bt,Ht),Lt=Wt,Jt=Bt,vt=Ht)},setLocked:function(Wt){et=Wt},setClear:function(Wt){ee!==Wt&&(i.clearStencil(Wt),ee=Wt)},reset:function(){et=!1,dt=null,_t=null,bt=null,It=null,Lt=null,Jt=null,vt=null,ee=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},d={},h={},p=new WeakMap,g=[],T=null,v=!1,f=null,m=null,b=null,S=null,P=null,M=null,x=null,C=new re(0,0,0),N=0,D=!1,R=null,w=null,I=null,F=null,B=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=V>=2);let L=null,G={},y=i.getParameter(i.SCISSOR_BOX),A=i.getParameter(i.VIEWPORT),E=new le().fromArray(y),_=new le().fromArray(A);function z(et,dt,_t,bt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(et,Lt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<_t;Jt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(dt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let O={};O[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Ps),at(!1),xt(_c),Y(i.CULL_FACE),st(ns);function Y(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function q(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function J(et,dt){return et===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===dt&&h[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),h[i.DRAW_FRAMEBUFFER]=dt,h[i.READ_FRAMEBUFFER]=dt,!0):h[et]===dt?!1:(i.bindFramebuffer(et,dt),h[et]=dt,!0)}function Z(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),h[et]||null}function j(et,dt){let _t=g,bt=!1;if(et){_t=p.get(dt),_t===void 0&&(_t=[],p.set(dt,_t));let It=et.textures;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Jt=It.length;Lt<Jt;Lt++)_t[Lt]=i.COLOR_ATTACHMENT0+Lt;_t.length=It.length,bt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,bt=!0);bt&&i.drawBuffers(_t)}function nt(et){return T!==et?(i.useProgram(et),T=et,!0):!1}let $={[is]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};$[ku]=i.MIN,$[Hu]=i.MAX;let tt={[fa]:i.ZERO,[da]:i.ONE,[Gu]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[pa]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[ma]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function st(et,dt,_t,bt,It,Lt,Jt,vt,ee,Wt){if(et===ns){v===!0&&(q(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),et!==ua){if(et!==f||Wt!==D){if((m!==is||P!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,P=is),Wt)switch(et){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",et);break}else switch(et){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",et);break}b=null,S=null,M=null,x=null,C.set(0,0,0),N=0,f=et,D=Wt}return}It=It||dt,Lt=Lt||_t,Jt=Jt||bt,(dt!==m||It!==P)&&(i.blendEquationSeparate($[dt],$[It]),m=dt,P=It),(_t!==b||bt!==S||Lt!==M||Jt!==x)&&(i.blendFuncSeparate(tt[_t],tt[bt],tt[Lt],tt[Jt]),b=_t,S=bt,M=Lt,x=Jt),(vt.equals(C)===!1||ee!==N)&&(i.blendColor(vt.r,vt.g,vt.b,ee),C.copy(vt),N=ee),f=et,D=!1}function ut(et,dt){et.side===Ee?q(i.CULL_FACE):Y(i.CULL_FACE);let _t=et.side===Ne;dt&&(_t=!_t),at(_t),et.blending===Hs&&et.transparent===!1?st(ns):st(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let bt=et.stencilWrite;a.setTest(bt),bt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),yt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(et){R!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),R=et)}function xt(et){et!==Fu?(Y(i.CULL_FACE),et!==w&&(et===_c?i.cullFace(i.BACK):et===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),w=et}function pt(et){et!==I&&(k&&i.lineWidth(et),I=et)}function yt(et,dt,_t){et?(Y(i.POLYGON_OFFSET_FILL),(F!==dt||B!==_t)&&(F=dt,B=_t,o.getReversed()&&(dt=-dt,_t=-_t),i.polygonOffset(dt,_t))):q(i.POLYGON_OFFSET_FILL)}function Pt(et){et?Y(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Ot(et){et===void 0&&(et=i.TEXTURE0+U-1),L!==et&&(i.activeTexture(et),L=et)}function K(et,dt,_t){_t===void 0&&(L===null?_t=i.TEXTURE0+U-1:_t=L);let bt=G[_t];bt===void 0&&(bt={type:void 0,texture:void 0},G[_t]=bt),(bt.type!==et||bt.texture!==dt)&&(L!==_t&&(i.activeTexture(_t),L=_t),i.bindTexture(et,dt||O[et]),bt.type=et,bt.texture=dt)}function Dt(){let et=G[L];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function At(){try{i.texSubImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function me(){try{i.texSubImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function Q(){try{i.texStorage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function H(){try{i.texStorage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function ot(){try{i.texImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function Mt(){try{i.texImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function gt(et){return d[et]!==void 0?d[et]:i.getParameter(et)}function Tt(et,dt){d[et]!==dt&&(i.pixelStorei(et,dt),d[et]=dt)}function St(et){E.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),E.copy(et))}function ft(et){_.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),_.copy(et))}function mt(et,dt){let _t=l.get(dt);_t===void 0&&(_t=new WeakMap,l.set(dt,_t));let bt=_t.get(et);bt===void 0&&(bt=i.getUniformBlockIndex(dt,et.name),i.uniformBlockBinding(dt,bt,bt),_t.set(et,bt))}function wt(et,dt,_t){let It=l.get(dt).get(et);c[It]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,_t),c[It]=_t)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},L=null,G={},h={},c={},p=new WeakMap,g=[],T=null,v=!1,f=null,m=null,b=null,S=null,P=null,M=null,x=null,C=new re(0,0,0),N=0,D=!1,R=null,w=null,I=null,F=null,B=null,E.set(0,0,i.canvas.width,i.canvas.height),_.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:q,bindFramebuffer:J,getBoundFramebuffer:Z,drawBuffers:j,useProgram:nt,setBlending:st,setMaterial:ut,setFlipSided:at,setCullFace:xt,setLineWidth:pt,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:Ot,bindTexture:K,unbindTexture:Dt,compressedTexImage2D:Xt,compressedTexImage3D:qt,texImage2D:ot,texImage3D:Mt,pixelStorei:Tt,getParameter:gt,updateUBOMapping:mt,uniformBlockBinding:wt,texStorage2D:Q,texStorage3D:H,texSubImage2D:At,texSubImage3D:me,compressedTexSubImage2D:Qt,compressedTexSubImage3D:zt,scissor:St,viewport:ft,reset:Ut}}function tv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,d=new Set,h,p=new WeakMap,g=new Set,T=new FinalizationRegistry(Q=>g.delete(Q)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(Q,H){return v?new OffscreenCanvas(Q,H):gr("canvas")}function m(Q,H,ot){let Mt=1,gt=zt(Q);if((gt.width>ot||gt.height>ot)&&(Mt=ot/Math.max(gt.width,gt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let Tt=Math.floor(Mt*gt.width),St=Math.floor(Mt*gt.height);h===void 0&&(h=f(Tt,St));let ft=H?f(Tt,St):h;return ft.width=Tt,ft.height=St,ft.getContext("2d").drawImage(Q,0,0,Tt,St),Zt("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Tt+"x"+St+")."),ft}else return"data"in Q&&Zt("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),Q;return Q}function b(Q){return Q.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function S(Q){i.generateMipmap(Q)}function P(Q){return Q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?i.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(Q,H,ot,Mt,gt,Tt=!1){if(Q!==null){if(i[Q]!==void 0)return i[Q];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let St;Mt&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=H;if(H===i.RED&&(ot===i.FLOAT&&(ft=i.R32F),ot===i.HALF_FLOAT&&(ft=i.R16F),ot===i.UNSIGNED_BYTE&&(ft=i.R8),ot===i.UNSIGNED_SHORT&&St&&(ft=St.R16_EXT),ot===i.SHORT&&St&&(ft=St.R16_SNORM_EXT)),H===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ft=i.R8UI),ot===i.UNSIGNED_SHORT&&(ft=i.R16UI),ot===i.UNSIGNED_INT&&(ft=i.R32UI),ot===i.BYTE&&(ft=i.R8I),ot===i.SHORT&&(ft=i.R16I),ot===i.INT&&(ft=i.R32I)),H===i.RG&&(ot===i.FLOAT&&(ft=i.RG32F),ot===i.HALF_FLOAT&&(ft=i.RG16F),ot===i.UNSIGNED_BYTE&&(ft=i.RG8),ot===i.UNSIGNED_SHORT&&St&&(ft=St.RG16_EXT),ot===i.SHORT&&St&&(ft=St.RG16_SNORM_EXT)),H===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ft=i.RG8UI),ot===i.UNSIGNED_SHORT&&(ft=i.RG16UI),ot===i.UNSIGNED_INT&&(ft=i.RG32UI),ot===i.BYTE&&(ft=i.RG8I),ot===i.SHORT&&(ft=i.RG16I),ot===i.INT&&(ft=i.RG32I)),H===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),ot===i.UNSIGNED_INT&&(ft=i.RGB32UI),ot===i.BYTE&&(ft=i.RGB8I),ot===i.SHORT&&(ft=i.RGB16I),ot===i.INT&&(ft=i.RGB32I)),H===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),ot===i.UNSIGNED_INT&&(ft=i.RGBA32UI),ot===i.BYTE&&(ft=i.RGBA8I),ot===i.SHORT&&(ft=i.RGBA16I),ot===i.INT&&(ft=i.RGBA32I)),H===i.RGB&&(ot===i.UNSIGNED_SHORT&&St&&(ft=St.RGB16_EXT),ot===i.SHORT&&St&&(ft=St.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),H===i.RGBA){let mt=Tt?pr:ce.getTransfer(gt);ot===i.FLOAT&&(ft=i.RGBA32F),ot===i.HALF_FLOAT&&(ft=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(ft=mt===_e?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&St&&(ft=St.RGBA16_EXT),ot===i.SHORT&&St&&(ft=St.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function x(Q,H){let ot;return Q?H===null||H===_n||H===ss?ot=i.DEPTH24_STENCIL8:H===Rn?ot=i.DEPTH32F_STENCIL8:H===Gs&&(ot=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):H===null||H===_n||H===ss?ot=i.DEPTH_COMPONENT24:H===Rn?ot=i.DEPTH_COMPONENT32F:H===Gs&&(ot=i.DEPTH_COMPONENT16),ot}function C(Q,H){return b(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==Ce&&Q.minFilter!==sn?Math.log2(Math.max(H.width,H.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?H.mipmaps.length:1}function N(Q){let H=new WeakRef(Q);n.get(Q).__ref=H,g.add(H),T.register(Q,H,H)}function D(Q){let H=n.get(Q).__ref;H!==void 0&&(g.delete(H),T.unregister(H))}function R(Q){I(Q.target)}function w(Q){F(Q.target)}function I(Q){Q.removeEventListener("dispose",R),D(Q),U(Q),Q.isVideoTexture&&u.delete(Q),Q.isHTMLTexture&&d.delete(Q)}function F(Q){Q.removeEventListener("dispose",w),D(Q),V(Q)}function B(){for(let Q of g){let H=Q.deref();H!==void 0&&(H.isRenderTarget===!0?F(H):I(H))}g.clear(),d.clear()}function U(Q){let H=n.get(Q);if(H.__webglInit===void 0)return;let ot=Q.source,Mt=p.get(ot);if(Mt){let gt=Mt[H.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(Q),Object.keys(Mt).length===0&&p.delete(ot)}n.remove(Q)}function k(Q){let H=n.get(Q);i.deleteTexture(H.__webglTexture);let ot=Q.source,Mt=p.get(ot);delete Mt[H.__cacheKey],o.memory.textures--}function V(Q){let H=n.get(Q);H.__depthDisposeCallback&&H.__depthDisposeCallback();let ot=Q.depthTexture;if(ot&&ot.renderTarget===Q&&I(ot),Q.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(H.__webglFramebuffer[gt]))for(let Tt=0;Tt<H.__webglFramebuffer[gt].length;Tt++)i.deleteFramebuffer(H.__webglFramebuffer[gt][Tt]);else i.deleteFramebuffer(H.__webglFramebuffer[gt]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[gt])}else{if(Array.isArray(H.__webglFramebuffer))for(let gt=0;gt<H.__webglFramebuffer.length;gt++)i.deleteFramebuffer(H.__webglFramebuffer[gt]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let gt=0;gt<H.__webglColorRenderbuffer.length;gt++)H.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[gt]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let Mt=Q.textures;for(let gt=0,Tt=Mt.length;gt<Tt;gt++){let St=n.get(Mt[gt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(Mt[gt])}n.remove(Q)}let W=0;function L(){W=0}function G(){return W}function y(Q){W=Q}function A(){let Q=W;return Q>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,Q}function E(Q){let H=[];return H.push(Q.wrapS),H.push(Q.wrapT),H.push(Q.wrapR||0),H.push(Q.magFilter),H.push(Q.minFilter),H.push(Q.anisotropy),H.push(Q.internalFormat),H.push(Q.format),H.push(Q.type),H.push(Q.generateMipmaps),H.push(Q.mipmapsAutoUpdate),H.push(Q.premultiplyAlpha),H.push(Q.flipY),H.push(Q.unpackAlignment),H.push(Q.colorSpace),H.join()}function _(Q,H){let ot=n.get(Q);if(Q.isVideoTexture&&me(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&ot.__version!==Q.version){let Mt=Q.image;if(Mt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(ot,Q,H);return}}else Q.isExternalTexture&&(ot.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+H)}function z(Q,H){let ot=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ot.__version!==Q.version){st(ot,Q,H);return}else Q.isExternalTexture&&(ot.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+H)}function O(Q,H){let ot=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ot.__version!==Q.version){st(ot,Q,H);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+H)}function Y(Q,H){let ot=n.get(Q);if(Q.version>0&&ot.__version!==Q.version){ut(ot,Q,H);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+H)}let q={[ko]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},J={[Ce]:i.NEAREST,[ga]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[$u]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Z={[sf]:i.NEVER,[Yc]:i.ALWAYS,[rf]:i.LESS,[Xc]:i.LEQUAL,[of]:i.EQUAL,[Wc]:i.GEQUAL,[af]:i.GREATER,[lf]:i.NOTEQUAL};function j(Q,H){let ot=H.magFilter,Mt=H.minFilter;if(H.type===Rn&&H.format!==Qn&&H.format!==Zn&&t.has("OES_texture_float_linear")===!1&&((ot!==Ce||Mt!==Ce&&Mt!==ga)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=Ce,Mt=Mt!==Ce&&Mt!==sn&&H.mipmaps.length>0?ga:Ce),i.texParameteri(Q,i.TEXTURE_WRAP_S,q[H.wrapS]),i.texParameteri(Q,i.TEXTURE_WRAP_T,q[H.wrapT]),(Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Q,i.TEXTURE_WRAP_R,q[H.wrapR]),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,J[ot]),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,J[Mt]),H.compareFunction&&(i.texParameteri(Q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Q,i.TEXTURE_COMPARE_FUNC,Z[H.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(H.magFilter===Ce||H.minFilter!==Fc&&H.minFilter!==di||H.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(H.anisotropy>1||n.get(H).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Q,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(H.anisotropy,s.getMaxAnisotropy())),n.get(H).__currentAnisotropy=H.anisotropy}}}function nt(Q,H){let ot=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,H.addEventListener("dispose",R),N(H));let Mt=H.source,gt=p.get(Mt);gt===void 0&&(gt={},p.set(Mt,gt));let Tt=E(H);if(Tt!==Q.__cacheKey){gt[Tt]===void 0&&(gt[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),gt[Tt].usedTimes++;let St=gt[Q.__cacheKey];St!==void 0&&(gt[Q.__cacheKey].usedTimes--,St.usedTimes===0&&k(H)),Q.__cacheKey=Tt,Q.__webglTexture=gt[Tt].texture}return ot}function $(Q,H,ot){return Math.floor(Math.floor(Q/ot)/H)}function tt(Q,H,ot,Mt){let Tt=Q.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,H.width,H.height,ot,Mt,H.data);else{Tt.sort((Ut,et)=>Ut.start-et.start);let St=0;for(let Ut=1;Ut<Tt.length;Ut++){let et=Tt[St],dt=Tt[Ut],_t=et.start+et.count,bt=$(dt.start,H.width,4),It=$(et.start,H.width,4);dt.start<=_t+1&&bt===It&&$(dt.start+dt.count-1,H.width,4)===bt?et.count=Math.max(et.count,dt.start+dt.count-et.start):(++St,Tt[St]=dt)}Tt.length=St+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,H.width);for(let Ut=0,et=Tt.length;Ut<et;Ut++){let dt=Tt[Ut],_t=Math.floor(dt.start/4),bt=Math.ceil(dt.count/4),It=_t%H.width,Lt=Math.floor(_t/H.width),Jt=bt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,Jt,vt,ot,Mt,H.data)}Q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function st(Q,H,ot){let Mt=i.TEXTURE_2D;(H.isDataArrayTexture||H.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),H.isData3DTexture&&(Mt=i.TEXTURE_3D);let gt=nt(Q,H),Tt=H.source;e.bindTexture(Mt,Q.__webglTexture,i.TEXTURE0+ot);let St=n.get(Tt);if(Tt.version!==St.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&H.image instanceof ImageBitmap)===!1){let vt=ce.getPrimaries(ce.workingColorSpace),ee=H.colorSpace===kn?null:ce.getPrimaries(H.colorSpace),Wt=H.colorSpace===kn||vt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,H.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,H.unpackAlignment);let mt=m(H.image,!1,s.maxTextureSize);mt=Qt(H,mt);let wt=r.convert(H.format,H.colorSpace),Ut=r.convert(H.type),et=M(H.internalFormat,wt,Ut,H.normalized,H.colorSpace,H.isVideoTexture);j(Mt,H);let dt,_t=H.mipmaps,bt=H.isVideoTexture!==!0,It=St.__version===void 0||gt===!0,Lt=Tt.dataReady,Jt=C(H,mt);if(H.isDepthTexture)et=x(H.format===Zn,H.type),It&&(bt?e.texStorage2D(i.TEXTURE_2D,1,et,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,et,mt.width,mt.height,0,wt,Ut,null));else if(H.isDataTexture)if(_t.length>0){bt&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,et,_t[0].width,_t[0].height);for(let vt=0,ee=_t.length;vt<ee;vt++)dt=_t[vt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,wt,Ut,dt.data):e.texImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,wt,Ut,dt.data);H.generateMipmaps=!1}else bt?(It&&e.texStorage2D(i.TEXTURE_2D,Jt,et,mt.width,mt.height),Lt&&tt(H,mt,wt,Ut)):e.texImage2D(i.TEXTURE_2D,0,et,mt.width,mt.height,0,wt,Ut,mt.data);else if(H.isCompressedTexture)if(H.isCompressedArrayTexture){bt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,et,_t[0].width,_t[0].height,mt.depth);for(let vt=0,ee=_t.length;vt<ee;vt++)if(dt=_t[vt],H.format!==On)if(wt!==null)if(bt){if(Lt)if(H.layerUpdates.size>0){let Wt=th(dt.width,dt.height,H.format,H.type);for(let Bt of H.layerUpdates){let Ht=dt.data.subarray(Bt*Wt/dt.data.BYTES_PER_ELEMENT,(Bt+1)*Wt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Bt,dt.width,dt.height,1,wt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,mt.depth,wt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,et,dt.width,dt.height,mt.depth,0,dt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,mt.depth,wt,Ut,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,et,dt.width,dt.height,mt.depth,0,wt,Ut,dt.data);H.layerUpdates.size>0&&H.clearLayerUpdates()}else{bt&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,et,_t[0].width,_t[0].height);for(let vt=0,ee=_t.length;vt<ee;vt++)dt=_t[vt],H.format!==On?wt!==null?bt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,wt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,dt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,wt,Ut,dt.data):e.texImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,wt,Ut,dt.data)}else if(H.isDataArrayTexture)if(bt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,et,mt.width,mt.height,mt.depth),Lt)if(H.layerUpdates.size>0){let vt=th(mt.width,mt.height,H.format,H.type);for(let ee of H.layerUpdates){let Wt=mt.data.subarray(ee*vt/mt.data.BYTES_PER_ELEMENT,(ee+1)*vt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,mt.width,mt.height,1,wt,Ut,Wt)}H.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,Ut,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,mt.width,mt.height,mt.depth,0,wt,Ut,mt.data);else if(H.isData3DTexture)bt?(It&&e.texStorage3D(i.TEXTURE_3D,Jt,et,mt.width,mt.height,mt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,Ut,mt.data)):e.texImage3D(i.TEXTURE_3D,0,et,mt.width,mt.height,mt.depth,0,wt,Ut,mt.data);else if(H.isFramebufferTexture){if(It)if(bt)e.texStorage2D(i.TEXTURE_2D,Jt,et,mt.width,mt.height);else{let vt=mt.width,ee=mt.height;for(let Wt=0;Wt<Jt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,et,vt,ee,0,wt,Ut,null),vt>>=1,ee>>=1}}else if(H.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==vt){vt.appendChild(mt),d.add(H),vt.onpaint=Ht=>{let ue=Ht.changedElements;for(let an of d)ue.includes(an.image)&&(an.needsUpdate=!0)},vt.requestPaint();return}let ee;try{ee=vt.getElementImageDefaultSize(mt)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;vt.requestPaint();return}let Wt=Math.ceil(ee.width),Bt=Math.ceil(ee.height);if(Wt===0||Bt===0)return;(It||Q.__width!==Wt||Q.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),Q.__width=Wt,Q.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Wt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&It){let vt=zt(_t[0]);e.texStorage2D(i.TEXTURE_2D,Jt,et,vt.width,vt.height)}for(let vt=0,ee=_t.length;vt<ee;vt++)dt=_t[vt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,wt,Ut,dt):e.texImage2D(i.TEXTURE_2D,vt,et,wt,Ut,dt);H.generateMipmaps=!1}else if(bt){if(It){let vt=zt(mt);e.texStorage2D(i.TEXTURE_2D,Jt,et,vt.width,vt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ut,mt)}else e.texImage2D(i.TEXTURE_2D,0,et,wt,Ut,mt);b(H)&&H.mipmapsAutoUpdate===!0&&S(Mt),St.__version=Tt.version,H.onUpdate&&H.onUpdate(H)}Q.__version=H.version}function ut(Q,H,ot){if(H.image.length!==6)return;let Mt=nt(Q,H),gt=H.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+ot);let Tt=n.get(gt);if(gt.version!==Tt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+ot);let St=ce.getPrimaries(ce.workingColorSpace),ft=H.colorSpace===kn?null:ce.getPrimaries(H.colorSpace),mt=H.colorSpace===kn||St===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,H.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,H.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let wt=H.isCompressedTexture||H.image[0].isCompressedTexture,Ut=H.image[0]&&H.image[0].isDataTexture,et=[];for(let Bt=0;Bt<6;Bt++)!wt&&!Ut?et[Bt]=m(H.image[Bt],!0,s.maxCubemapSize):et[Bt]=Ut?H.image[Bt].image:H.image[Bt],et[Bt]=Qt(H,et[Bt]);let dt=et[0],_t=r.convert(H.format,H.colorSpace),bt=r.convert(H.type),It=M(H.internalFormat,_t,bt,H.normalized,H.colorSpace),Lt=H.isVideoTexture!==!0,Jt=Tt.__version===void 0||Mt===!0,vt=gt.dataReady,ee=C(H,dt);j(i.TEXTURE_CUBE_MAP,H);let Wt;if(H.isDepthTexture){if(It=x(H.format===Zn,H.type),Jt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,dt.width,dt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,dt.width,dt.height,0,_t,bt,null)}else if(wt){Lt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,dt.width,dt.height);for(let Bt=0;Bt<6;Bt++){Wt=et[Bt].mipmaps;for(let Ht=0;Ht<Wt.length;Ht++){let ue=Wt[Ht];H.format!==On?_t!==null?Lt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht,0,0,ue.width,ue.height,_t,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht,It,ue.width,ue.height,0,ue.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht,0,0,ue.width,ue.height,_t,bt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht,It,ue.width,ue.height,0,_t,bt,ue.data)}}}else{if(Wt=H.mipmaps,Lt&&Jt){Wt.length>0&&ee++;let Bt=zt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ut){Lt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,et[Bt].width,et[Bt].height,_t,bt,et[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,et[Bt].width,et[Bt].height,0,_t,bt,et[Bt].data);for(let Ht=0;Ht<Wt.length;Ht++){let an=Wt[Ht].image[Bt].image;Lt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht+1,0,0,an.width,an.height,_t,bt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht+1,It,an.width,an.height,0,_t,bt,an.data)}}else{Lt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,_t,bt,et[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,_t,bt,et[Bt]);for(let Ht=0;Ht<Wt.length;Ht++){let ue=Wt[Ht];Lt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht+1,0,0,_t,bt,ue.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht+1,It,_t,bt,ue.image[Bt])}}}b(H)&&H.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Tt.__version=gt.version,H.onUpdate&&H.onUpdate(H)}Q.__version=H.version}function at(Q,H,ot,Mt,gt,Tt){let St=r.convert(ot.format,ot.colorSpace),ft=r.convert(ot.type),mt=M(ot.internalFormat,St,ft,ot.normalized,ot.colorSpace),wt=n.get(H),Ut=n.get(ot);if(Ut.__renderTarget=H,!wt.__hasExternalTextures){let et=Math.max(1,H.width>>Tt),dt=Math.max(1,H.height>>Tt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Tt,mt,et,dt,H.depth,0,St,ft,null):e.texImage2D(gt,Tt,mt,et,dt,0,St,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,Q),At(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,gt,Ut.__webglTexture,0,qt(H)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,gt,Ut.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(Q,H,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,Q),H.depthBuffer){let Mt=H.depthTexture,gt=Mt&&Mt.isDepthTexture?Mt.type:null,Tt=x(H.stencilBuffer,gt),St=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(H)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(H),Tt,H.width,H.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(H),Tt,H.width,H.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Q)}else{let Mt=H.textures;for(let gt=0;gt<Mt.length;gt++){let Tt=Mt[gt],St=r.convert(Tt.format,Tt.colorSpace),ft=r.convert(Tt.type),mt=M(Tt.internalFormat,St,ft,Tt.normalized,Tt.colorSpace);At(H)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(H),mt,H.width,H.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(H),mt,H.width,H.height):i.renderbufferStorage(i.RENDERBUFFER,mt,H.width,H.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(Q,H,ot){let Mt=H.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Q),!(H.depthTexture&&H.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(H.depthTexture);gt.__renderTarget=H;let Tt=Mt?H.depthTexture.image[0]:H.depthTexture.image;(!gt.__webglTexture||Tt.width!==H.width||Tt.height!==H.height)&&(Tt.width=H.width,Tt.height=H.height,H.depthTexture.needsUpdate=!0),Mt?Y(H.depthTexture,0):_(H.depthTexture,0);let St=gt.__webglTexture,ft=qt(H),mt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,wt=H.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(H.depthTexture.format===Qn)At(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,mt,St,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,wt,mt,St,0);else if(H.depthTexture.format===Zn)At(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,mt,St,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,wt,mt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(Q){let H=n.get(Q),ot=Q.isWebGLCubeRenderTarget===!0;if(H.__boundDepthTexture!==Q.depthTexture){let Mt=Q.depthTexture;if(H.__depthDisposeCallback&&H.__depthDisposeCallback(),Mt){let gt=()=>{delete H.__boundDepthTexture,delete H.__depthDisposeCallback,Mt.removeEventListener("dispose",gt)};Mt.addEventListener("dispose",gt),H.__depthDisposeCallback=gt}H.__boundDepthTexture=Mt}if(Q.depthTexture&&!H.__autoAllocateDepthBuffer)if(ot)for(let Mt=0;Mt<6;Mt++)pt(H.__webglFramebuffer[Mt],Q,Mt);else Q.texture.mipmaps.length>0?pt(H.__webglFramebuffer[0],Q,0):pt(H.__webglFramebuffer,Q,0);else if(ot){H.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer[Mt]),H.__webglDepthbuffer[Mt]===void 0)H.__webglDepthbuffer[Mt]=i.createRenderbuffer(),xt(H.__webglDepthbuffer[Mt],Q,!1);else{let gt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=H.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),H.__webglDepthbuffer===void 0)H.__webglDepthbuffer=i.createRenderbuffer(),xt(H.__webglDepthbuffer,Q,!1);else{let gt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=H.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(Q,H,ot){let Mt=n.get(Q);H!==void 0&&at(Mt.__webglFramebuffer,Q,Q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&yt(Q)}function Ot(Q){let H=Q.texture,ot=n.get(Q),Mt=n.get(H);Q.addEventListener("dispose",w),N(Q);let gt=Q.textures,Tt=Q.isWebGLCubeRenderTarget===!0,St=gt.length>1;if(St||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=H.version,o.memory.textures++),Tt){ot.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(H.mipmaps.length>0){ot.__webglFramebuffer[ft]=[];for(let mt=0;mt<H.mipmaps.length;mt++)ot.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else ot.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(H.mipmaps.length>0){ot.__webglFramebuffer=[];for(let ft=0;ft<H.mipmaps.length;ft++)ot.__webglFramebuffer[ft]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(St)for(let ft=0,mt=gt.length;ft<mt;ft++){let wt=n.get(gt[ft]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(Q.samples>0&&At(Q)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let ft=0;ft<gt.length;ft++){let mt=gt[ft];ot.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[ft]);let wt=r.convert(mt.format,mt.colorSpace),Ut=r.convert(mt.type),et=M(mt.internalFormat,wt,Ut,mt.normalized,mt.colorSpace,Q.isXRRenderTarget===!0),dt=qt(Q);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,et,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),Q.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(ot.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),j(i.TEXTURE_CUBE_MAP,H);for(let ft=0;ft<6;ft++)if(H.mipmaps.length>0)for(let mt=0;mt<H.mipmaps.length;mt++)at(ot.__webglFramebuffer[ft][mt],Q,H,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else at(ot.__webglFramebuffer[ft],Q,H,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);b(H)?S(i.TEXTURE_CUBE_MAP):H.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,H.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ft=0,mt=gt.length;ft<mt;ft++){let wt=gt[ft],Ut=n.get(wt),et=i.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(et=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Ut.__webglTexture),j(et,wt),at(ot.__webglFramebuffer,Q,wt,i.COLOR_ATTACHMENT0+ft,et,0),b(wt)&&S(et)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(ft=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Mt.__webglTexture),j(ft,H),H.mipmaps.length>0)for(let mt=0;mt<H.mipmaps.length;mt++)at(ot.__webglFramebuffer[mt],Q,H,i.COLOR_ATTACHMENT0,ft,mt);else at(ot.__webglFramebuffer,Q,H,i.COLOR_ATTACHMENT0,ft,0);b(H)?S(ft):H.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,H.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&yt(Q)}function K(Q){let H=Q.textures;for(let ot=0,Mt=H.length;ot<Mt;ot++){let gt=H[ot];if(b(gt)&&gt.mipmapsAutoUpdate===!0){let Tt=P(Q),St=n.get(gt).__webglTexture;e.bindTexture(Tt,St),S(Tt),e.unbindTexture()}}}let Dt=[];function Xt(Q){if(Q.samples>0){if(At(Q)===!1){let H=Q.textures,ot=Q.width,Mt=Q.height,gt=i.COLOR_BUFFER_BIT,Tt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(Q),ft=H.length>1;if(ft)for(let wt=0;wt<H.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let wt=0;wt<H.length;wt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let Ut=n.get(H[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,ot,Mt,0,0,ot,Mt,gt,i.NEAREST),c===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+wt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Dt.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let wt=0;wt<H.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let Ut=n.get(H[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&c){let H=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[H])}}}function qt(Q){return Math.min(s.maxSamples,Q.samples)}function At(Q){let H=n.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&H.__useRenderToTexture!==!1}function me(Q){let H=o.render.frame;u.get(Q)!==H&&(u.set(Q,H),Q.update())}function Qt(Q,H){let ot=Q.colorSpace,Mt=Q.format,gt=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||ot!==Ri&&ot!==kn&&(ce.getTransfer(ot)===_e?(Mt!==On||gt!==yn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",ot)),H}function zt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(l.width=Q.naturalWidth||Q.width,l.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(l.width=Q.displayWidth,l.height=Q.displayHeight):(l.width=Q.width,l.height=Q.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=L,this.getTextureUnits=G,this.setTextureUnits=y,this.setTexture2D=_,this.setTexture2DArray=z,this.setTexture3D=O,this.setTextureCube=Y,this.rebindTextures=Pt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=At,this.dispose=B}function ev(i,t){function e(n,s=kn){let r,o=ce.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===On)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Dr||n===Br||n===Fr||n===Nr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Sa||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ca||n===Ra||n===Pa||n===Ia||n===Ur||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ca)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===La)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Ba||n===Fa||n===Na||n===Ua||n===za||n===Oa||n===ka||n===Ha||n===Ga||n===Va||n===Xa||n===Wa||n===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Qa||n===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Ka||n===zr||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null,T=typeof XRWebGLBinding<"u",v=new mh,f={},m=e.getContextAttributes(),b=null,S=null,P=[],M=[],x=new ae,C=null,N=null,D=new en;D.viewport=new le;let R=new en;R.viewport=new le;let w=[D,R],I=new ca,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let _=P[E];return _===void 0&&(_=new Bs,P[E]=_),_.getTargetRaySpace()},this.getControllerGrip=function(E){let _=P[E];return _===void 0&&(_=new Bs,P[E]=_),_.getGripSpace()},this.getHand=function(E){let _=P[E];return _===void 0&&(_=new Bs,P[E]=_),_.getHandSpace()};function U(E){let _=M.indexOf(E.inputSource);if(_===-1)return;let z=P[_];z!==void 0&&(z.update(E.inputSource,E.frame,l||o),z.dispatchEvent({type:E.type,data:E.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let E=0;E<P.length;E++){let _=M[E];_!==null&&(M[E]=null,P[E].disconnect(_))}F=null,B=null,v.reset();for(let E in f)delete f[E];if(t.setRenderTarget(b),p=null,h=null,d=null,s=null,S=null,A.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(x.width,x.height,!1),N!==null){let E=N.camera;E.fov=N.fov,E.zoom=N.zoom,E.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,O=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=m.stencil?Zn:Qn,O=m.stencil?ss:_n);let q={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(q),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new rn(h.textureWidth,h.textureHeight,{format:On,type:yn,depthTexture:new Un(h.textureWidth,h.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rn(p.framebufferWidth,p.framebufferHeight,{format:On,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),A.setContext(s),A.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(E){for(let _=0;_<E.removed.length;_++){let z=E.removed[_],O=M.indexOf(z);O>=0&&(M[O]=null,P[O].disconnect(z))}for(let _=0;_<E.added.length;_++){let z=E.added[_],O=M.indexOf(z);if(O===-1){for(let q=0;q<P.length;q++)if(q>=M.length){M.push(z),O=q;break}else if(M[q]===null){M[q]=z,O=q;break}if(O===-1)break}let Y=P[O];Y&&Y.connect(z)}}function W(E,_){_===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(_.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let _=E.near,z=E.far;v.texture!==null&&(v.depthNear>0&&(_=v.depthNear),v.depthFar>0&&(z=v.depthFar)),I.near=R.near=D.near=_,I.far=R.far=D.far=z,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=E.layers.mask|6,D.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let O=E.parent,Y=I.cameras;W(I,O);for(let q=0;q<Y.length;q++)W(Y[q],O);I.projectionMatrix.copy(D.projectionMatrix),I.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&E.isPerspectiveCamera&&(N={camera:E,fov:E.fov,zoom:E.zoom}),L(E,I,O)};function L(E,_,z){z===null?E.matrix.copy(_.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(_.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(_.projectionMatrix),E.projectionMatrixInverse.copy(_.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Vo*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(E){c=E,h!==null&&(h.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(E){return f[E]};let G=null;function y(E,_){if(u=_.getViewerPose(l||o),g=_,u!==null){let z=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let O=!1;z.length!==I.cameras.length&&(I.cameras.length=0,O=!0);for(let Z=0;Z<z.length;Z++){let j=z[Z],nt=null;if(p!==null)nt=p.getViewport(j);else{let tt=d.getViewSubImage(h,j);nt=tt.viewport,Z===0&&(t.setRenderTargetTextures(S,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(S))}let $=w[Z];$===void 0&&($=new en,$.layers.enable(Z),$.viewport=new le,w[Z]=$),$.matrix.fromArray(j.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(j.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(nt.x,nt.y,nt.width,nt.height),Z===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),O===!0&&I.cameras.push($)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();let Z=d.getDepthInformation(z[0]);Z&&Z.isValid&&Z.texture&&v.init(Z,s.renderState)}if(Y&&Y.includes("camera-access")&&T){t.state.unbindTexture(),d=n.getBinding();for(let Z=0;Z<z.length;Z++){let j=z[Z].camera;if(j){let nt=f[j];nt||(nt=new Sr,f[j]=nt);let $=d.getCameraImage(j);nt.sourceTexture=$}}}}for(let z=0;z<P.length;z++){let O=M[z],Y=P[z];O!==null&&Y!==void 0&&Y.update(O,_,l||o)}G&&G(E,_),_.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_}),g=null}let A=new Of;A.setAnimationLoop(y),this.setAnimationLoop=function(E){G=E},this.dispose=function(){}}},sv=new Me,jf=new te;jf.set(-1,0,0,0,1,0,0,0,1);function rv(i,t){function e(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function n(v,f){f.color.getRGB(v.fogColor.value,Kc(i)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function s(v,f,m,b,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(v,f):f.isMeshLambertMaterial?(r(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(v,f),d(v,f)):f.isMeshPhongMaterial?(r(v,f),u(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(v,f),h(v,f),f.isMeshPhysicalMaterial&&p(v,f,S)):f.isMeshMatcapMaterial?(r(v,f),g(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),T(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?c(v,f,m,b):f.isSpriteMaterial?l(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,e(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Ne&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,e(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Ne&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,e(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,e(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);let m=t.get(f),b=m.envMap,S=m.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jf),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function c(v,f,m,b){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=b*.5,f.map&&(v.map.value=f.map,e(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function l(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function h(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function T(v,f){let m=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={};function o(m,b){let S=b.program;n.uniformBlockBinding(m,S,s[m.id])}function a(m,b){let S=s[m.id];S===void 0&&(g(m),S=c(m),s[m.id]=S,m.addEventListener("dispose",v));let P=b.program;n.updateUBOMapping(m,P);let M=t.render.frame;r[m.id]!==M&&(l(m),r[m.id]=M)}function c(m){let b=i.createBuffer(),S=m.__size,P=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(m){let b=s[m.id],S=m.uniforms,P=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=S.length;M<x;M++){let C=S[M];if(Array.isArray(C))for(let N=0,D=C.length;N<D;N++)u(C[N],M,N,P);else u(C,M,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(m,b,S,P){if(h(m,b,S,P)===!0){let M=m.__offset,x=m.value;if(Array.isArray(x)){let C=0;for(let N=0;N<x.length;N++){let D=x[N],R=T(D,!0);d(D,m.__data,C),C+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,m.__data)}}function d(m,b,S){typeof m=="number"||typeof m=="boolean"?b[S]=m:m.isMatrix3?(b[S]=m.elements[0],b[S+1]=m.elements[1],b[S+2]=m.elements[2],b[S+3]=0,b[S+4]=m.elements[3],b[S+5]=m.elements[4],b[S+6]=m.elements[5],b[S+7]=0,b[S+8]=m.elements[6],b[S+9]=m.elements[7],b[S+10]=m.elements[8],b[S+11]=0):ArrayBuffer.isView(m)?b.set(m.subarray(0,b.length-S),S):m.toArray(b,S)}function h(m,b,S,P){let M=m.value,x=b+"_"+S;if(Array.isArray(M)){P[x]===void 0&&(P[x]=[]);let C=P[x],N=!1;for(let D=0;D<M.length;D++)p(M[D],C,D)===!0&&(N=!0);return N}return p(M,P,x)}function p(m,b,S){if(b[S]===void 0)return typeof m=="number"||typeof m=="boolean"?b[S]=m:ArrayBuffer.isView(m)?b[S]=m.slice():b[S]=m.clone(),!0;{let P=b[S];if(typeof m=="number"||typeof m=="boolean"){if(P!==m)return b[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(P.equals(m)===!1)return P.copy(m),!0}}return!1}function g(m){let b=m.uniforms,S=0,P=16;for(let x=0,C=b.length;x<C;x++){let N=Array.isArray(b[x])?b[x]:[b[x]];for(let D=0,R=N.length;D<R;D++){let w=N[D],I=Array.isArray(w.value)?w.value:[w.value],F=Array.isArray(b[x])||Array.isArray(w.value),B=S;for(let k=0,V=I.length;k<V;k++){let W=I[k],L=T(W,F),G=S%P,y=G%L.boundary,A=G+y;S+=y,A!==0&&P-A<L.storage&&(S+=P-A),k===0&&(B=S),S+=L.storage}let U=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new U((S-B)/Float32Array.BYTES_PER_ELEMENT),w.__offset=B}}let M=S%P;return M>0&&(S+=P-M),m.__size=S,m.__cache={},this}function T(m,b){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",m),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(m){let b=m.target;b.removeEventListener("dispose",v),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let m in s)i.deleteBuffer(s[m]);s={},r={}}return{bind:o,update:a,dispose:f}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function lv(){return $n===null&&($n=new Fs(av,16,16,Ui,zn),$n.name="DFG_LUT",$n.minFilter=sn,$n.magFilter=sn,$n.wrapS=Yn,$n.wrapT=Yn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var rl=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let T=p,v=new Set([Aa,Ma,_a]),f=new Set([yn,_n,Gs,ss,va,ya]),m=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,M=null,x=[],C=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,R=!1,w=null,I=null,F=null,B=null;this._outputColorSpace=We;let U=0,k=0,V=null,W=-1,L=null,G=new le,y=new le,A=null,E=new re(0),_=0,z=e.width,O=e.height,Y=1,q=null,J=null,Z=new le(0,0,z,O),j=new le(0,0,z,O),nt=!1,$=new es,tt=new jo,st=!1,ut=!1,at=new Me,xt=new rt,pt=new le,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ot(){return V===null?Y:1}let K=n;function Dt(X,it){return e.getContext(X,it)}let Xt,qt,At,me,Qt,zt,Q,H,ot,Mt,gt,Tt,St,ft,mt,wt,Ut,et,dt,_t,bt,It,Lt;try{let X={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),K===null){let it="webgl2";if(K=Dt(it,X),K===null)throw Dt(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(X){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Kt("WebGLRenderer: "+X.message),X}function Jt(){Xt=new y1(K),Xt.init(),bt=new ev(K,Xt),qt=new l1(K,Xt,t,bt),At=new $x(K,Xt),qt.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),I=K.createFramebuffer(),F=K.createFramebuffer(),B=K.createFramebuffer(),me=new A1(K),Qt=new Ox,zt=new tv(K,Xt,At,Qt,qt,bt,me),Q=new v1(D),H=new Mp(K),It=new o1(K,H),ot=new _1(K,H,me,It),Mt=new w1(K,ot,H,It,me),et=new b1(K,qt,zt),mt=new c1(Qt),gt=new zx(D,Q,Xt,qt,It,mt),Tt=new rv(D,Qt),St=new Hx,ft=new qx(Xt),Ut=new r1(D,Q,At,Mt,g,c),wt=new Zx(D,Mt,qt),Lt=new ov(K,me,qt,At),dt=new a1(K,Xt,me),_t=new M1(K,Xt,me),me.programs=gt.programs,D.capabilities=qt,D.extensions=Xt,D.properties=Qt,D.renderLists=St,D.shadowMap=wt,D.state=At,D.info=me}T!==yn&&(N=new T1(T,e.width,e.height,a,s,r));let vt=new gh(D,K);this.xr=vt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let X=Xt.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=Xt.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(X){X===void 0||X===Y||(Y=X,this.setSize(z,O,!1))},this.getSize=function(X){return X.set(z,O)},this.setSize=function(X,it,ht=!0){if(vt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=X,O=it,e.width=Math.floor(X*Y),e.height=Math.floor(it*Y),ht===!0&&(e.style.width=X+"px",e.style.height=it+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.getDrawingBufferSize=function(X){return X.set(z*Y,O*Y).floor()},this.setDrawingBufferSize=function(X,it,ht){z=X,O=it,Y=ht,e.width=Math.floor(X*ht),e.height=Math.floor(it*ht),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.setEffects=function(X){if(T===yn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(X){for(let it=0;it<X.length;it++)if(X[it].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(X||[])},this.getCurrentViewport=function(X){return X.copy(G)},this.getViewport=function(X){return X.copy(Z)},this.setViewport=function(X,it,ht,lt){X.isVector4?Z.set(X.x,X.y,X.z,X.w):Z.set(X,it,ht,lt),At.viewport(G.copy(Z).multiplyScalar(Ot()).round())},this.getScissor=function(X){return X.copy(j)},this.setScissor=function(X,it,ht,lt){X.isVector4?j.set(X.x,X.y,X.z,X.w):j.set(X,it,ht,lt),At.scissor(y.copy(j).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(X){At.setScissorTest(nt=X)},this.setOpaqueSort=function(X){q=X},this.setTransparentSort=function(X){J=X},this.getClearColor=function(X){return X.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(X=!0,it=!0,ht=!0){let lt=0;if(X){let ct=!1;if(V!==null){let Ct=V.texture.format;ct=v.has(Ct)}if(ct){let Ct=V.texture.type,kt=f.has(Ct),Rt=Ut.getClearColor(),Ft=Ut.getClearAlpha(),Yt=Rt.r,jt=Rt.g,ie=Rt.b;kt?(m[0]=Yt,m[1]=jt,m[2]=ie,m[3]=Ft,K.clearBufferuiv(K.COLOR,0,m)):(b[0]=Yt,b[1]=jt,b[2]=ie,b[3]=Ft,K.clearBufferiv(K.COLOR,0,b))}else lt|=K.COLOR_BUFFER_BIT}it&&(lt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(lt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&K.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(X){X.setRenderer(this),w=X},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),N!==null&&N.dispose(),Ut.dispose(),St.dispose(),ft.dispose(),zt.dispose(),Qt.dispose(),Q.dispose(),Mt.dispose(),ot.dispose(),It.dispose(),Lt.dispose(),gt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",us),vt.removeEventListener("sessionend",fs),ze.stop()};function ee(X){X.preventDefault(),jc("WebGLRenderer: Context Lost."),R=!0}function Wt(){jc("WebGLRenderer: Context Restored."),R=!1;let X=me.autoReset,it=wt.enabled,ht=wt.autoUpdate,lt=wt.needsUpdate,ct=wt.type;Jt(),me.autoReset=X,wt.enabled=it,wt.autoUpdate=ht,wt.needsUpdate=lt,wt.type=ct}function Bt(X){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function Ht(X){let it=X.target;it.removeEventListener("dispose",Ht),ue(it)}function ue(X){an(X),Qt.remove(X)}function an(X){let it=Qt.get(X).programs;it!==void 0&&(it.forEach(function(ht){gt.releaseProgram(ht)}),(X.isShaderMaterial||X.isNodeMaterial)&&gt.releaseShaderCache(X))}this.renderBufferDirect=function(X,it,ht,lt,ct,Ct){it===null&&(it=yt);let kt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Rt=lr(X,it,ht,lt,ct);At.setMaterial(lt,kt);let Ft=ht.index,Yt=1;if(lt.wireframe===!0){if(Ft=ot.getWireframeAttribute(ht),Ft===void 0)return;Yt=2}let jt=ht.drawRange,ie=ht.attributes.position,Gt=jt.start*Yt,se=(jt.start+jt.count)*Yt;Ct!==null&&(Gt=Math.max(Gt,Ct.start*Yt),se=Math.min(se,(Ct.start+Ct.count)*Yt)),Ft!==null?(Gt=Math.max(Gt,0),se=Math.min(se,Ft.count)):ie!=null&&(Gt=Math.max(Gt,0),se=Math.min(se,ie.count));let Te=se-Gt;if(Te<0||Te===1/0)return;It.setup(ct,lt,Rt,ht,Ft);let ye,Ae=dt;if(Ft!==null&&(ye=H.get(Ft),Ae=_t,Ae.setIndex(ye)),ct.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*Ot()),Ae.setMode(K.LINES)):Ae.setMode(K.TRIANGLES);else if(ct.isLine){let Ye=lt.linewidth;Ye===void 0&&(Ye=1),At.setLineWidth(Ye*Ot()),ct.isLineSegments?Ae.setMode(K.LINES):ct.isLineLoop?Ae.setMode(K.LINE_LOOP):Ae.setMode(K.LINE_STRIP)}else ct.isPoints?Ae.setMode(K.POINTS):ct.isSprite&&Ae.setMode(K.TRIANGLES);if(ct.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Ye=ct._multiDrawStarts,Vt=ct._multiDrawCounts,tn=ct._multiDrawCount,xe=Ft?H.get(Ft).bytesPerElement:1,qi=Qt.get(lt).currentProgram.getUniforms();for(let qe=0;qe<tn;qe++)qi.setValue(K,"_gl_DrawID",qe),Ae.render(Ye[qe]/xe,Vt[qe])}else if(ct.isInstancedMesh)Ae.renderInstances(Gt,Te,ct.count);else if(ht.isInstancedBufferGeometry){let Ye=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Vt=Math.min(ht.instanceCount,Ye);Ae.renderInstances(Gt,Te,Vt)}else Ae.render(Gt,Te)};function ge(X,it,ht,lt){w!==null&&X.isNodeMaterial&&w.setObject(lt,X),st===!0&&mt.setState(X,ht,!1),X.transparent===!0&&X.side===Ee&&X.forceSinglePass===!1?(X.side=Ne,X.needsUpdate=!0,Yi(X,it,lt),X.side=Fi,X.needsUpdate=!0,Yi(X,it,lt),X.side=Ee):Yi(X,it,lt)}this.compile=function(X,it,ht=null){ht===null&&(ht=X),w!==null&&w.renderStart(X,it,ht),M=ft.get(ht),M.init(it),C.push(M),ht.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(M.pushLight(ct),ct.castShadow&&M.pushShadow(ct))}),X!==ht&&X.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(M.pushLight(ct),ct.castShadow&&M.pushShadow(ct))}),M.setupLights(),w!==null&&w.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,st=mt.init(this.clippingPlanes,ut),st===!0&&mt.setGlobalState(this.clippingPlanes,it),w!==null&&wt.render(M.state.shadowsArray,ht,it);let lt=new Set;return X.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Ct=ct.material;if(Ct)if(Array.isArray(Ct))for(let kt=0;kt<Ct.length;kt++){let Rt=Ct[kt];ge(Rt,ht,it,ct),lt.add(Rt)}else ge(Ct,ht,it,ct),lt.add(Ct)}),M=C.pop(),w!==null&&w.renderEnd(),lt},this.compileAsync=function(X,it,ht=null){let lt=this.compile(X,it,ht);return new Promise(ct=>{function Ct(){if(lt.forEach(function(kt){let Ft=Qt.get(kt).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(kt)}),lt.size===0){ct(X);return}setTimeout(Ct,10)}Xt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Xi=null;function hs(X){Xi&&Xi(X)}function us(){ze.stop()}function fs(){ze.start()}let ze=new Of;ze.setAnimationLoop(hs),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(X){Xi=X,vt.setAnimationLoop(X),X===null?ze.stop():ze.start()},vt.addEventListener("sessionstart",us),vt.addEventListener("sessionend",fs),this.render=function(X,it){if(it!==void 0&&it.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;w!==null&&w.renderStart(X,it);let ht=vt.enabled===!0&&vt.isPresenting===!0,lt=N!==null&&(V===null||ht)&&N.begin(D,V);if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(it),it=vt.getCamera()),X.isScene===!0&&X.onBeforeRender(D,X,it,V),M=ft.get(X,C.length),M.init(it),M.state.textureUnits=zt.getTextureUnits(),C.push(M),at.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?tt.setFromArrayCamera(it):$.setFromProjectionMatrix(at,Cn,it.reversedDepth),ut=this.localClippingEnabled,st=mt.init(this.clippingPlanes,ut),P=St.get(X,x.length),P.init(),x.push(P),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let kt=D.xr.getDepthSensingMesh();kt!==null&&dn(kt,it,-1/0,D.sortObjects)}dn(X,it,0,D.sortObjects),P.finish(),w!==null&&w.updateLights(M.state.lightsArray),D.sortObjects===!0&&P.sort(q,J),Pt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Pt&&Ut.addToRenderList(P,X),this.info.autoReset===!0&&this.info.reset(),st===!0&&mt.beginShadows();let ct=M.state.shadowsArray;if(wt.render(ct,X,it),st===!0&&mt.endShadows(),(lt&&N.hasRenderPass())===!1){let kt=P.opaque,Rt=P.transmissive;if(M.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(Rt.length>0)for(let Yt=0,jt=Ft.length;Yt<jt;Yt++){let ie=Ft[Yt];ds(kt,Rt,X,ie)}Pt&&Ut.render(X);for(let Yt=0,jt=Ft.length;Yt<jt;Yt++){let ie=Ft[Yt];pn(P,X,ie,ie.viewport)}}else Rt.length>0&&ds(kt,Rt,X,it),Pt&&Ut.render(X),pn(P,X,it)}V!==null&&k===0&&(zt.updateMultisampleRenderTarget(V),zt.updateRenderTargetMipmap(V)),lt&&N.end(D),X.isScene===!0&&X.onAfterRender(D,X,it),It.resetDefaultState(),W=-1,L=null,C.pop(),C.length>0?(M=C[C.length-1],zt.setTextureUnits(M.state.textureUnits),st===!0&&mt.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,w!==null&&w.renderEnd()};function dn(X,it,ht,lt){if(X.visible===!1)return;if(X.layers.test(it.layers)){if(X.isGroup)ht=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(it);else if(X.isLight)M.pushLight(X),X.castShadow&&M.pushShadow(X);else if(X.isSprite){let kt=it.isArrayCamera?tt:$;if(!X.frustumCulled||X.intersectsFrustum(kt)){lt&&pt.setFromMatrixPosition(X.matrixWorld).applyMatrix4(at);let Rt=Mt.update(X),Ft=X.material;Ft.visible&&P.push(X,Rt,Ft,ht,pt.z,null,it)}}else if(X.isMesh||X.isLine||X.isPoints){let kt=it.isArrayCamera?tt:$;if(!X.frustumCulled||X.intersectsFrustum(kt)){let Rt=Mt.update(X),Ft=X.material;if(lt&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),pt.copy(X.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),pt.copy(Rt.boundingSphere.center)),pt.applyMatrix4(X.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){let Yt=Rt.groups;for(let jt=0,ie=Yt.length;jt<ie;jt++){let Gt=Yt[jt],se=Ft[Gt.materialIndex];se&&se.visible&&P.push(X,Rt,se,ht,pt.z,Gt,it)}}else Ft.visible&&P.push(X,Rt,Ft,ht,pt.z,null,it)}}}let Ct=X.children;for(let kt=0,Rt=Ct.length;kt<Rt;kt++)dn(Ct[kt],it,ht,lt)}function pn(X,it,ht,lt){let{opaque:ct,transmissive:Ct,transparent:kt}=X;M.setupLightsView(ht),st===!0&&mt.setGlobalState(D.clippingPlanes,ht),lt&&At.viewport(G.copy(lt)),ct.length>0&&bi(ct,it,ht),Ct.length>0&&bi(Ct,it,ht),kt.length>0&&bi(kt,it,ht),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ds(X,it,ht,lt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[lt.id]===void 0){let Gt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[lt.id]=new rn(1,1,{generateMipmaps:!0,type:Gt?zn:yn,minFilter:di,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Ct=M.state.transmissionRenderTarget[lt.id],kt=lt.viewport||G;Ct.setSize(kt.z*D.transmissionResolutionScale,kt.w*D.transmissionResolutionScale);let Rt=D.getRenderTarget(),Ft=D.getActiveCubeFace(),Yt=D.getActiveMipmapLevel();D.setRenderTarget(Ct),D.getClearColor(E),_=D.getClearAlpha(),_<1&&D.setClearColor(16777215,.5),D.clear(),Pt&&Ut.render(ht);let jt=D.toneMapping;D.toneMapping=Kn;let ie=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),M.setupLightsView(lt),st===!0&&mt.setGlobalState(D.clippingPlanes,lt),bi(X,ht,lt),zt.updateMultisampleRenderTarget(Ct),zt.updateRenderTargetMipmap(Ct),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let se=0,Te=it.length;se<Te;se++){let ye=it[se],{object:Ae,geometry:Ye,material:Vt,group:tn}=ye;if(Vt.side===Ee&&Ae.layers.test(lt.layers)){let xe=Vt.side;Vt.side=Ne,Vt.needsUpdate=!0,wn(Ae,ht,lt,Ye,Vt,tn),Vt.side=xe,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(zt.updateMultisampleRenderTarget(Ct),zt.updateRenderTargetMipmap(Ct))}D.setRenderTarget(Rt,Ft,Yt),D.setClearColor(E,_),ie!==void 0&&(lt.viewport=ie),D.toneMapping=jt}function bi(X,it,ht){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ct=0,Ct=X.length;ct<Ct;ct++){let kt=X[ct],{object:Rt,geometry:Ft,group:Yt}=kt,jt=kt.material;jt.allowOverride===!0&&lt!==null&&(jt=lt),Rt.layers.test(ht.layers)&&wn(Rt,it,ht,Ft,jt,Yt)}}function wn(X,it,ht,lt,ct,Ct){w!==null&&ct.isNodeMaterial&&w.setObject(X,ct),X.onBeforeRender(D,it,ht,lt,ct,Ct),X.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),ct.onBeforeRender(D,it,ht,lt,X,Ct),ct.transparent===!0&&ct.side===Ee&&ct.forceSinglePass===!1?(ct.side=Ne,ct.needsUpdate=!0,D.renderBufferDirect(ht,it,lt,ct,X,Ct),ct.side=Fi,ct.needsUpdate=!0,D.renderBufferDirect(ht,it,lt,ct,X,Ct),ct.side=Ee):D.renderBufferDirect(ht,it,lt,ct,X,Ct),X.onAfterRender(D,it,ht,lt,ct,Ct)}function Wi(X){let it=0;for(let ht of X)ht.texture!==null&&it++;return it}function Yi(X,it,ht){it.isScene!==!0&&(it=yt);let lt=Qt.get(X),ct=M.state.lights,Ct=M.state.shadowsArray,kt=ct.state.version,Rt=gt.getParameters(X,ct.state,Ct,it,ht,M.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(Rt),Yt=lt.programs;lt.environment=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let jt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap;lt.envMap=Q.get(X.envMap||lt.environment,jt),lt.envMapRotation=lt.environment!==null&&X.envMap===null?it.environmentRotation:X.envMapRotation,Yt===void 0&&(X.addEventListener("dispose",Ht),Yt=new Map,lt.programs=Yt,lt.programVariants=new Map);let ie=Yt.get(Ft);if(ie!==void 0){if(lt.currentProgram===ie&&lt.lightsStateVersion===kt)return ps(X,Rt),ie}else Rt.uniforms=gt.getUniforms(X),w!==null&&X.isNodeMaterial&&w.build(X,ht,Rt),X.onBeforeCompile(Rt,D),ie=gt.acquireProgram(Rt,Ft),Yt.set(Ft,ie),lt.uniforms=Rt.uniforms;let Gt=lt.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),ps(X,Rt),lt.needsLights=so(X),lt.lightsStateVersion=kt,lt.needsLights&&(Gt.ambientLightColor.value=ct.state.ambient,Gt.sunLights.value=ct.state.sun,Gt.sunLightShadows.value=ct.state.sunShadow,Gt.directionalLights.value=ct.state.directional,Gt.directionalLightShadows.value=ct.state.directionalShadow,Gt.spotLights.value=ct.state.spot,Gt.spotLightShadows.value=ct.state.spotShadow,Gt.rectAreaLights.value=ct.state.rectArea,Gt.ltc_1.value=ct.state.rectAreaLTC1,Gt.ltc_2.value=ct.state.rectAreaLTC2,Gt.pointLights.value=ct.state.point,Gt.pointLightShadows.value=ct.state.pointShadow,Gt.hemisphereLights.value=ct.state.hemi,Gt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Gt.sunShadowCascade.value=ct.state.sunShadowCascade,Gt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Gt.spotLightMatrix.value=ct.state.spotLightMatrix,Gt.spotLightMap.value=ct.state.spotLightMap,Gt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=Wi(M.state.lightProbeGridArray),lt.currentProgram=ie,lt.uniformsList=null,ie}function ar(X,it,ht,lt,ct){let Ct=Qt.get(X),kt=Ct.currentProgram.id+","+lt+","+ct,Rt=Ct.programVariants.get(kt);return Rt===void 0?(Rt=Yi(X,it,ht),Ct.programVariants.set(kt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=lt,Ct.toneMapping=ct),Rt}function si(X){if(X.uniformsList===null){let it=X.currentProgram.getUniforms();X.uniformsList=Vs.seqWithValue(it.seq,X.uniforms)}return X.uniformsList}function ps(X,it){let ht=Qt.get(X);ht.outputColorSpace=it.outputColorSpace,ht.batching=it.batching,ht.batchingColor=it.batchingColor,ht.instancing=it.instancing,ht.instancingColor=it.instancingColor,ht.instancingMorph=it.instancingMorph,ht.skinning=it.skinning,ht.morphTargets=it.morphTargets,ht.morphNormals=it.morphNormals,ht.morphColors=it.morphColors,ht.morphTargetsCount=it.morphTargetsCount,ht.numClippingPlanes=it.numClippingPlanes,ht.numIntersection=it.numClipIntersection,ht.vertexAlphas=it.vertexAlphas,ht.vertexTangents=it.vertexTangents,ht.toneMapping=it.toneMapping}function lr(X,it,ht,lt,ct){it.isScene!==!0&&(it=yt),zt.resetTextureUnits();let Ct=it.fog,kt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,Rt=V===null?D.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ce.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Yt=Q.get(lt.envMap||kt,Ft),jt=lt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,ie=!!ht.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Gt=!!ht.morphAttributes.position,se=!!ht.morphAttributes.normal,Te=!!ht.morphAttributes.color,ye=Kn;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ye=D.toneMapping);let Ae=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ye=Ae!==void 0?Ae.length:0,Vt=Qt.get(lt),tn=M.state.lights;if(st===!0&&(ut===!0||X!==L)){let we=X===L&&lt.id===W;mt.setState(lt,X,we)}let xe=!1,qi=!1;lt.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==tn.state.version||ct.isBatchedMesh&&Vt.batching===!1||!ct.isBatchedMesh&&Vt.batching===!0||ct.isBatchedMesh&&Vt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Vt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Vt.instancing===!1||!ct.isInstancedMesh&&Vt.instancing===!0||ct.isSkinnedMesh&&Vt.skinning===!1||!ct.isSkinnedMesh&&Vt.skinning===!0||ct.isInstancedMesh&&Vt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Vt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Vt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Vt.instancingMorph===!1&&ct.morphTexture!==null||Vt.envMap!==Yt||lt.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==mt.numPlanes||Vt.numIntersection!==mt.numIntersection)||Vt.vertexAlphas!==jt||Vt.vertexTangents!==ie||Vt.morphTargets!==Gt||Vt.morphNormals!==se||Vt.morphColors!==Te||Vt.morphTargetsCount!==Ye||Vt.numLightProbeGrids!==Wi(M.state.lightProbeGridArray)?xe=!0:(Vt.outputColorSpace!==Rt||Vt.toneMapping!==ye)&&(qi=!0):(xe=!0,Vt.__version=lt.version);let qe=Vt.currentProgram;(xe===!0||qi===!0)&&(qe=qi===!0?ar(lt,it,ct,Rt,ye):Yi(lt,it,ct),w&&lt.isNodeMaterial&&w.onUpdateProgram(lt,qe,Vt));let ro=!1,wi=!1,Qi=!1,pe=qe.getUniforms(),Xe=Vt.uniforms;if(At.useProgram(qe.program)&&(ro=!0,wi=!0,Qi=!0),lt.id!==W&&(W=lt.id,wi=!0),ro||L!==X){At.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),pe.setValue(K,"projectionMatrix",X.projectionMatrix),pe.setValue(K,"viewMatrix",X.matrixWorldInverse);let Oe=pe.map.cameraPosition;Oe!==void 0&&Oe.setValue(K,xt.setFromMatrixPosition(X.matrixWorld)),qt.logarithmicDepthBuffer&&pe.setValue(K,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&pe.setValue(K,"isOrthographic",X.isOrthographicCamera===!0),L!==X&&(L=X,wi=!0,Qi=!0)}if(Vt.needsLights&&(tn.state.sunShadowMap.length>0&&pe.setValue(K,"sunShadowMap",tn.state.sunShadowMap,zt),tn.state.directionalShadowMap.length>0&&pe.setValue(K,"directionalShadowMap",tn.state.directionalShadowMap,zt),tn.state.spotShadowMap.length>0&&pe.setValue(K,"spotShadowMap",tn.state.spotShadowMap,zt),tn.state.pointShadowMap.length>0&&pe.setValue(K,"pointShadowMap",tn.state.pointShadowMap,zt)),ct.isSkinnedMesh){pe.setOptional(K,ct,"bindMatrix"),pe.setOptional(K,ct,"bindMatrixInverse");let we=ct.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),pe.setValue(K,"boneTexture",we.boneTexture,zt))}ct.isBatchedMesh&&(pe.setOptional(K,ct,"batchingTexture"),pe.setValue(K,"batchingTexture",ct._matricesTexture,zt),pe.setOptional(K,ct,"batchingIdTexture"),pe.setValue(K,"batchingIdTexture",ct._indirectTexture,zt),pe.setOptional(K,ct,"batchingColorTexture"),ct._colorsTexture!==null&&pe.setValue(K,"batchingColorTexture",ct._colorsTexture,zt));let In=ht.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&et.update(ct,ht,qe),(wi||Vt.receiveShadow!==ct.receiveShadow)&&(Vt.receiveShadow=ct.receiveShadow,pe.setValue(K,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(Xe.envMapIntensity.value=it.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=lv()),wi){if(pe.setValue(K,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&ms(Xe,Qi),Ct&&lt.fog===!0&&Tt.refreshFogUniforms(Xe,Ct),Tt.refreshMaterialUniforms(Xe,lt,Y,O,M.state.transmissionRenderTarget[X.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let we=S,Oe=0;for(let Vn of M.state.lightProbeGridArray)Vn.texture!==null&&(we.textures[Oe]=Vn.texture,we.min[Oe]=Vn.boundingBox.min,we.max[Oe]=Vn.boundingBox.max,we.resolution[Oe]=Vn.resolution,we.intensity[Oe]=Vn.intensity,Oe++);for(let Vn in we)we[Vn].length=Oe;Xe.probesSH.value=we.textures,Xe.probesMin.value=we.min,Xe.probesMax.value=we.max,Xe.probesResolution.value=we.resolution,Xe.probesIntensity.value=we.intensity}Vs.upload(K,si(Vt),Xe,zt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Vs.upload(K,si(Vt),Xe,zt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&pe.setValue(K,"center",ct.center),pe.setValue(K,"modelViewMatrix",ct.modelViewMatrix),pe.setValue(K,"normalMatrix",ct.normalMatrix),pe.setValue(K,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let we=lt.uniformsGroups;for(let Oe=0,Vn=we.length;Oe<Vn;Oe++){let lu=we[Oe];Lt.update(lu,qe),Lt.bind(lu,qe)}}return qe}function ms(X,it){X.ambientLightColor.needsUpdate=it,X.sunLights.needsUpdate=it,X.sunLightShadows.needsUpdate=it,X.directionalLights.needsUpdate=it,X.directionalLightShadows.needsUpdate=it,X.pointLights.needsUpdate=it,X.pointLightShadows.needsUpdate=it,X.spotLights.needsUpdate=it,X.spotLightShadows.needsUpdate=it,X.rectAreaLights.needsUpdate=it,X.hemisphereLights.needsUpdate=it}function so(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(X,it,ht){let lt=Qt.get(X);lt.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Qt.get(X.texture).__webglTexture=it,Qt.get(X.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ht,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,it){let ht=Qt.get(X);ht.__webglFramebuffer=it,ht.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(X,it=0,ht=0){V=X,U=it,k=ht;let lt=null,ct=!1,Ct=!1;if(X){let Rt=Qt.get(X);if(Rt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(K.FRAMEBUFFER,Rt.__webglFramebuffer),G.copy(X.viewport),y.copy(X.scissor),A=X.scissorTest,At.viewport(G),At.scissor(y),At.setScissorTest(A),W=-1;return}else if(Rt.__webglFramebuffer===void 0)zt.setupRenderTarget(X);else if(Rt.__hasExternalTextures)zt.rebindTextures(X,Qt.get(X.texture).__webglTexture,Qt.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let jt=X.depthTexture;if(Rt.__boundDepthTexture!==jt){if(jt!==null&&Qt.has(jt)&&(X.width!==jt.image.width||X.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(X)}}let Ft=X.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Yt=Qt.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(Yt[it])?lt=Yt[it][ht]:lt=Yt[it],ct=!0):X.samples>0&&zt.useMultisampledRTT(X)===!1?lt=Qt.get(X).__webglMultisampledFramebuffer:Array.isArray(Yt)?lt=Yt[ht]:lt=Yt,G.copy(X.viewport),y.copy(X.scissor),A=X.scissorTest}else G.copy(Z).multiplyScalar(Y).round(),y.copy(j).multiplyScalar(Y).round(),A=nt;if(ht!==0&&(lt=I),At.bindFramebuffer(K.FRAMEBUFFER,lt)&&At.drawBuffers(X,lt),At.viewport(G),At.scissor(y),At.setScissorTest(A),ct){let Rt=Qt.get(X.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt.__webglTexture,ht)}else if(Ct){let Rt=it;for(let Ft=0;Ft<X.textures.length;Ft++){let Yt=Qt.get(X.textures[Ft]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ft,Yt.__webglTexture,ht,Rt)}}else if(X!==null&&ht!==0){let Rt=Qt.get(X.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Rt.__webglTexture,ht)}W=-1};function Pe(X){let it=Qt.get(X);return(it.__readFormat!==X.format||it.__readType!==X.type)&&(it.__readFormat=X.format,it.__readType=X.type,it.__formatReadable=qt.textureFormatReadable(X.format),it.__typeReadable=qt.textureTypeReadable(X.type)),it}this.readRenderTargetPixels=function(X,it,ht,lt,ct,Ct,kt,Rt=0){if(!(X&&X.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Qt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Yt=At.getBoundFramebuffer(K.READ_FRAMEBUFFER);At.bindFramebuffer(K.READ_FRAMEBUFFER,Ft);try{let jt=X.textures[Rt],ie=jt.format,Gt=jt.type;X.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Rt);let se=Pe(jt);if(se.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=X.width-lt&&ht>=0&&ht<=X.height-ct&&K.readPixels(it,ht,lt,ct,bt.convert(ie),bt.convert(Gt),Ct)}finally{At.bindFramebuffer(K.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(X,it,ht,lt,ct,Ct,kt,Rt=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Qt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=X.width-lt&&ht>=0&&ht<=X.height-ct){let Yt=At.getBoundFramebuffer(K.READ_FRAMEBUFFER);At.bindFramebuffer(K.READ_FRAMEBUFFER,Ft);let jt=X.textures[Rt],ie=jt.format,Gt=jt.type;X.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Rt);let se=Pe(jt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Te),K.bufferData(K.PIXEL_PACK_BUFFER,Ct.byteLength,K.STREAM_READ),K.readPixels(it,ht,lt,ct,bt.convert(ie),bt.convert(Gt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(K.READ_FRAMEBUFFER,Yt);let ye=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await ff(K,ye,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Te),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ct),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Te),K.deleteSync(ye),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,it=null,ht=0){let lt=Math.pow(2,-ht),ct=Math.floor(X.image.width*lt),Ct=Math.floor(X.image.height*lt),kt=it!==null?it.x:0,Rt=it!==null?it.y:0;zt.setTexture2D(X,0),At.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,ht,0,0,kt,Rt,ct,Ct),At.unbindTexture()},this.copyTextureToTexture=function(X,it,ht=null,lt=null,ct=0,Ct=0){let kt,Rt,Ft,Yt,jt,ie,Gt,se,Te,ye=X.isCompressedTexture?X.mipmaps[Ct]:X.image;if(ht!==null)kt=ht.max.x-ht.min.x,Rt=ht.max.y-ht.min.y,Ft=ht.isBox3?ht.max.z-ht.min.z:1,Yt=ht.min.x,jt=ht.min.y,ie=ht.isBox3?ht.min.z:0;else{let pe=Math.pow(2,-ct);kt=Math.floor(X.width*pe),Rt=Math.floor(X.height*pe),X.isDataArrayTexture?Ft=ye.depth:X.isData3DTexture?Ft=Math.floor(ye.depth*pe):Ft=1,Yt=0,jt=0,ie=0}lt!==null?(Gt=lt.x,se=lt.y,Te=lt.z):(Gt=0,se=0,Te=0);let Ae=bt.convert(it.format),Ye=bt.convert(it.type),Vt;it.isData3DTexture?(zt.setTexture3D(it,0),Vt=K.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(zt.setTexture2DArray(it,0),Vt=K.TEXTURE_2D_ARRAY):(zt.setTexture2D(it,0),Vt=K.TEXTURE_2D),At.activeTexture(K.TEXTURE0),At.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,it.flipY),At.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),At.pixelStorei(K.UNPACK_ALIGNMENT,it.unpackAlignment);let tn=At.getParameter(K.UNPACK_ROW_LENGTH),xe=At.getParameter(K.UNPACK_IMAGE_HEIGHT),qi=At.getParameter(K.UNPACK_SKIP_PIXELS),qe=At.getParameter(K.UNPACK_SKIP_ROWS),ro=At.getParameter(K.UNPACK_SKIP_IMAGES);At.pixelStorei(K.UNPACK_ROW_LENGTH,ye.width),At.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ye.height),At.pixelStorei(K.UNPACK_SKIP_PIXELS,Yt),At.pixelStorei(K.UNPACK_SKIP_ROWS,jt),At.pixelStorei(K.UNPACK_SKIP_IMAGES,ie);let wi=X.isDataArrayTexture||X.isData3DTexture,Qi=it.isDataArrayTexture||it.isData3DTexture;if(X.isDepthTexture){let pe=Qt.get(X),Xe=Qt.get(it),In=Qt.get(pe.__renderTarget),we=Qt.get(Xe.__renderTarget);At.bindFramebuffer(K.READ_FRAMEBUFFER,In.__webglFramebuffer),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Ft;Oe++)wi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Qt.get(X).__webglTexture,ct,ie+Oe),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Qt.get(it).__webglTexture,Ct,Te+Oe)),K.blitFramebuffer(Yt,jt,Yt+kt,jt+Rt,Gt,se,Gt+kt,se+Rt,K.DEPTH_BUFFER_BIT,K.NEAREST);At.bindFramebuffer(K.READ_FRAMEBUFFER,null),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ct!==0||X.isRenderTargetTexture||Qt.has(X)){let pe=Qt.get(X),Xe=Qt.get(it);At.bindFramebuffer(K.READ_FRAMEBUFFER,F),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,B);for(let In=0;In<Ft;In++)wi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pe.__webglTexture,ct,ie+In):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pe.__webglTexture,ct),Qi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xe.__webglTexture,Ct,Te+In):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Xe.__webglTexture,Ct),ct!==0?K.blitFramebuffer(Yt,jt,Yt+kt,jt+Rt,Gt,se,Gt+kt,se+Rt,K.COLOR_BUFFER_BIT,K.NEAREST):Qi?K.copyTexSubImage3D(Vt,Ct,Gt,se,Te+In,Yt,jt,kt,Rt):K.copyTexSubImage2D(Vt,Ct,Gt,se,Yt,jt,kt,Rt);At.bindFramebuffer(K.READ_FRAMEBUFFER,null),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Qi?X.isDataTexture||X.isData3DTexture?K.texSubImage3D(Vt,Ct,Gt,se,Te,kt,Rt,Ft,Ae,Ye,ye.data):it.isCompressedArrayTexture?K.compressedTexSubImage3D(Vt,Ct,Gt,se,Te,ye.width,ye.height,Ft,Ae,ye.data):K.texSubImage3D(Vt,Ct,Gt,se,Te,kt,Rt,Ft,Ae,Ye,ye):X.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ct,Gt,se,kt,Rt,Ae,Ye,ye.data):X.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ct,Gt,se,ye.width,ye.height,Ae,ye.data):K.texSubImage2D(K.TEXTURE_2D,Ct,Gt,se,kt,Rt,Ae,Ye,ye);At.pixelStorei(K.UNPACK_ROW_LENGTH,tn),At.pixelStorei(K.UNPACK_IMAGE_HEIGHT,xe),At.pixelStorei(K.UNPACK_SKIP_PIXELS,qi),At.pixelStorei(K.UNPACK_SKIP_ROWS,qe),At.pixelStorei(K.UNPACK_SKIP_IMAGES,ro),Ct===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&K.generateMipmap(Vt),At.unbindTexture()},this.initRenderTarget=function(X){Qt.get(X).__webglFramebuffer===void 0&&zt.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?zt.setTextureCube(X,0):X.isData3DTexture?zt.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?zt.setTexture2DArray(X,0):zt.setTexture2D(X,0),At.unbindTexture()},this.resetState=function(){U=0,k=0,V=null,At.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Qs=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Vr=(i,t,e)=>({value:new rt(i,t,e)}),xh=new Fs(new Uint8Array([255,255,255,255]),1,1);xh.needsUpdate=!0;var ll={uT:{value:0},uRes:{value:new ae(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new re},uTop:{value:new re},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Vr(.4,.8,.45),uSunC:Vr(.6,.6,.6),uSkyC:Vr(.5,.5,.5),uGndC:Vr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new le(0,-999,0,0))},uLampC:Vr(1,.72,.4),uSh:{value:xh},uShM:{value:new Me},uShOn:{value:0}},cv=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Jf=xh,De=ll,js=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Kf="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",hv=Qs?.3:.8,Zf=()=>new He({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},ll),side:Ee,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Kf}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Qs?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),uv=()=>new He({uniforms:Object.assign({uSway:{value:0}},ll),side:Ee,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Kf}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${cv}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${hv});
    ${Qs?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),Ze=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,c)=>Math.round(a[c]*50)+","+Math.round(a[c+1]*50)+","+Math.round(a[c+2]*50),e=new Set,{p:n,a:s,b:r,g:o}=this;for(let a=0;a<n.length;a+=9){let c=[t(n,a),t(n,a+3),t(n,a+6)];for(let l=0;l<3;l++){let u=c[l],d=c[(l+1)%3];e.add(u<d?u+d:d+u)}}for(let a=0;a<s.length;a+=3){let c=t(s,a),l=t(r,a),u=a/3*2+1;o[u]>0&&e.has(c<l?c+l:l+c)&&(o[u]=-o[u])}return this}poly(t,e,n,s,r){for(let o=0;o<t.length-(n?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,c,l)=>[t+a*r+l*o,e+c,n-a*o+l*r]}box(t,e,n,s,r,o,a,c,l){l=l||{};let u=this.put(t,e,n,a),d=s/2,h=o/2,p=l.slope||0,g=this.fc,T=[u(-d,0,-h),u(d,0,-h),u(d,0,h),u(-d,0,h),u(-d,r,-h),u(d,r,-h),u(d,r+p,h),u(-d,r+p,h)];c&&(this.fc=c);for(let v of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...v.map(f=>T[f]),l.g);if(this.fc=g,c)for(let[v,f]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!l.flat||v>3||f>3)&&this.line(T[v],T[f],c,l.g,l.w);return u}tube(t,e,n,s,r,o,a,c,l){l=l||{};let u=this.fc;c&&(this.fc=c);let d=(h,p,g)=>{let T=(g/a+(l.turn||0))*Math.PI*2;return[t+Math.sin(T)*h,e+p,n+Math.cos(T)*h]};for(let h=0;h<a;h++){let p=d(s,0,h),g=d(s,0,h+1),T=d(r,o,h+1),v=d(r,o,h);l.open||this.quad(p,g,T,v,l.g),c&&(s&&this.line(p,g,c,l.g,l.w),r&&this.line(v,T,c,l.g,l.w),l.skip&&h%l.skip||this.line(p,v,c,l.g,l.w))}return this.fc=u,this}ring(t,e,n,s,r,o){let a=Array.from({length:n},(c,l)=>{let u=l/n*Math.PI*2;return t(Math.cos(u)*e,Math.sin(u)*e)});return this.poly(a,s,!0,r,o)}land(t,e,n,s){let r=(a,c)=>[t.x0+a*t.step,t.h[c*t.nx+a],t.z0+c*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+c])||o,this.tri(r(c,a),r(c,a+1),r(c+1,a),s).tri(r(c+1,a),r(c,a+1),r(c+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&a%e===0){let l=n(t.x0+(c+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+c]);l&&this.line(r(c,a),r(c+1,a),l,s)}if(a<t.nz-1&&c%e===0){let l=n(t.x0+c*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+c]);l&&this.line(r(c,a),r(c,a+1),l,s)}}return this}mesh(t){t=t||{};let e=new nn;if(this.p.length){let l=new on;l.setAttribute("position",new Ie(this.p,3)),l.setAttribute("fc",new Ie(this.pc,3)),l.setAttribute("g",new Ie(this.pg,1));let u=new Le(l,uv());u.material.uniforms.uSway.value=t.sway||0,u.frustumCulled=!!t.cull,u.matrixAutoUpdate=!t.still,e.add(u)}let{a:n,b:s,c:r,g:o}=this;if(Qs)o=o.map((l,u)=>u%2?Math.abs(l):l);else{let l=[];for(let d=0;d<n.length/3;d++)o[d*2+1]>0&&l.push(d);let u=(d,h)=>{let p=new Float32Array(l.length*h);return l.forEach((g,T)=>{for(let v=0;v<h;v++)p[T*h+v]=d[g*h+v]}),p};[n,s,r,o]=[u(n,3),u(s,3),u(r,3),u(o,2)]}let a=new zs;a.setAttribute("position",new Ie([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new ui(new Float32Array(n),3)),a.setAttribute("iB",new ui(new Float32Array(s),3)),a.setAttribute("iC",new ui(new Float32Array(r),3)),a.setAttribute("iG",new ui(new Float32Array(o),2)),a.instanceCount=n.length/3;let c=new Le(a,Zf());return c.material.uniforms.uSway.value=t.sway||0,c.frustumCulled=!1,c.renderOrder=1,c.layers.set(1),e.add(c),e.lines=c,e.count=a.instanceCount,e}},qs=class{constructor(t){this.max=t;let e=this.geo=new zs;e.setAttribute("position",new Ie([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new ui(new Float32Array(t*s),s);r.setUsage(qc),e.setAttribute(n,r)}this.mesh=new Le(e,Zf()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(n,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function $f(){let i=new Le(new Er(1,24,16),new He({uniforms:ll,side:Ne,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var Js=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Ks=Math.PI*2,td=56,cl=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function fv(i){let t=new Map,e=(d,h,p)=>{let g=d===5||d===7?"all"+d:Math.floor(h/td)+","+Math.floor(p/td),T=t.get(g);return T||(T=new Ze,T.box3=new Jn,T.all=g[0]==="a",t.set(g,T)),T},n=new rt,{p:s,pg:r,a:o,b:a,c,g:l}=i,u=Object.keys(i).filter(d=>d!=="p"&&!["a","b","c"].includes(d)&&Array.isArray(i[d])&&s.length&&i[d].length===s.length);for(let d=0;d<r.length;d+=3){let h=d*3,p=e(r[d],(s[h]+s[h+3]+s[h+6])/3,(s[h+2]+s[h+5]+s[h+8])/3);for(let g=0;g<9;g++)p.p.push(s[h+g]);for(let g of u)for(let T=0;T<9;T++)p[g].push(i[g][h+T]);p.pg.push(r[d],r[d],r[d]);for(let g=0;g<9;g+=3)p.box3.expandByPoint(n.set(s[h+g],s[h+g+1],s[h+g+2]))}for(let d=0;d<o.length;d+=3){let h=d/3*2,p=e(l[h],(o[d]+a[d])/2,(o[d+2]+a[d+2])/2);p.a.push(o[d],o[d+1],o[d+2]),p.b.push(a[d],a[d+1],a[d+2]),p.c.push(c[d],c[d+1],c[d+2]),p.g.push(l[h],l[h+1]),p.box3.expandByPoint(n.set(o[d],o[d+1],o[d+2])).expandByPoint(n.set(a[d],a[d+1],a[d+2]))}return[...t.values()]}function ed(i,t={}){let e=i.pal,n=new nn,s=[],r=[],o=new qs(14e3),a=[0,0,0,0,0,7,1,1],c=()=>{De.uBg.value.setRGB(...e.bg,Ri),De.uTop.value.setRGB(...e.top,Ri),De.uFog.value=e.fog,De.uDay.value=e.day};c(),n.add($f());let l=(w,I,F)=>{for(let B of fv(w.sort())){let U=B.mesh(Object.assign({still:1},F)),k=B.box3.getBoundingSphere(new Ii);k.radius+=3;for(let V of U.children)V.material.side=Ee,!B.all&&(V.geometry.boundingSphere=k,V.frustumCulled=!0);n.add(U),B.all?i.water==null&&r.push(U):s.push({G:U,s:k,far:I})}},u=e.reach||3.6/e.fog;l(i.frame,u),i.fine&&l(i.fine,e.fine||90),i.weed&&l(i.weed,u,{sway:i.weedBase});let d=(i.mills||[]).map(w=>{let I=w.frame.sort().mesh();return I.lines.material.side=Ee,I.position.set(w.x,w.y,w.z),I.rotation.order="YXZ",I.rotation.y=w.yaw||0,n.add(I),{G:I,m:w}});o.mesh.material.side=Ee,n.add(o.mesh);let h=(w,I,F,B)=>o.line(w,I,F,B),p=(w,I,F,B,U)=>{let k=w(I,0);for(let V=1;V<=F;V++){let W=V/F*Ks,L=w(Math.cos(W)*I,Math.sin(W)*I);h(k,L,B,U),k=L}},g=(w,I,F)=>(B,U)=>[w+B,I,F+U],T=(w,I,F,B)=>{let U=Math.cos(B),k=Math.sin(B);return(V,W)=>[w+V*U,I+W,F-V*k]};function v(w,I,F,B){let U=w.col||e.lamp,k=w.y+(w.float?0:1.2),V=.42+.06*Math.sin(B*2+I),W=G=>(y,A)=>[w.x+y*Math.cos(G),k+A,w.z+y*Math.sin(G)];for(let G=0;G<3;G++)p(W(B*.5+G*Ks/6),V,14,U,1.8);p(g(w.x,w.y+(w.float?-1:.1),w.z),1.3+.5*(B*.5%1),20,U,1);let L=5+F*34;for(let[G,y]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])h([w.x+G,k+.6,w.z+y],[w.x+G,k+L,w.z+y],cl(e.bg,U,.35+.65*F),1+F)}function f(w,I,F){let B=cl(e.ink,e.lamp,I),U=w.up?g(w.x,w.y,w.z):T(w.x,w.y+w.r*.96,w.z,w.yaw);for(let k=0;k<3;k++)p(U,w.r*(1-k*.07),40,B,1.6-k*.3);for(let k=0;k<12;k++){let V=k/12*Ks+F*(.1+I*.5),W=Math.cos(V),L=Math.sin(V);h(U(W*w.r,L*w.r),U(W*w.r*1.12,L*w.r*1.12),B,1.6)}if(I>.05)for(let k=0;k<5;k++)p(U,w.r*((k/5+F*.12)%1),30,cl(e.bg,B,I),.9)}let m=t.props===!1?[]:i.props.map(w=>{let I=new Ze,F=w.col||e.lamp;if(w.r){let U=(k,V)=>{let W=Math.PI*k/6,L=Ks*V/10;return[Math.sin(W)*Math.cos(L)*w.r,Math.cos(W)*w.r,Math.sin(W)*Math.sin(L)*w.r]};I.fc=F;for(let k=0;k<6;k++)for(let V=0;V<10;V++)I.quad(U(k,V),U(k,V+1),U(k+1,V+1),U(k+1,V));for(let k of[(V,W)=>[V,W,0],(V,W)=>[0,V,W],(V,W)=>[V,0,W]])I.ring(k,w.r*1.005,16,F,0,1.2)}else if(w.cone)I.tube(0,-w.hy,0,w.hx*1.2,.03,w.hy*2,8,F,{w:1.1}).ring((U,k)=>[U,-w.hy*.1,k],w.hx*.7,8,F,0,1.4);else if(I.fc=F,I.box(0,-w.hy,0,w.hx*2,w.hy*2,w.hz*2,0,F,{w:1.2}),w.hx>.3)for(let U of[w.hz,-w.hz])I.line([-w.hx,-w.hy,U],[w.hx,w.hy,U],F);let B=I.mesh();return B.lines.material.side=Ee,B.matrixAutoUpdate=!1,n.add(B),B}),b=new ln,S=new rt,P=new rt(1,1,1);function M(w,I){if(w.r)I.matrix.compose(S.set(...w.c),b.set(...w.rot),P);else{let[F,B,U,k]=i.P.basis(w);I.matrix.set(F[0],B[0],U[0],k[0],F[1],B[1],U[1],k[1],F[2],B[2],U[2],k[2],0,0,0,1)}I.matrixWorldNeedsUpdate=!0}let x=(w,I,F)=>Math.abs(w-C.x)+Math.abs(I-C.z)<F,C=new rt;function N(w,I){let F=I*(w.v||.06),B=(w.x||0)+Math.cos(F)*w.r,U=(w.z||0)+Math.sin(F)*w.r,k=w.y+Math.sin(I*.2)*3,V=w.k||1,W=Math.cos(-F),L=Math.sin(-F),G=(J,Z,j)=>[B+J*W+j*L,k+Z,U-J*L+j*W],y=16,A=J=>V*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+J*.94)),.75)*(1-J*.45),E=J=>V*Math.sin(I*.9-J*3)*1.2*J*J,_=19*V,z=null;for(let J=0;J<=y;J++){let Z=J/y,j=_*(.45-Z),nt=Math.max(.12,A(Z)),$=[];for(let tt=0;tt<12;tt++){let st=tt/12*Ks;$.push(G(Math.cos(st)*nt,Math.sin(st)*nt*.86+E(Z),j))}for(let tt=0;tt<12;tt++)h($[tt],$[(tt+1)%12],e.whale,.8),z&&tt%2===0&&h(z[tt],$[tt],e.whale,1);z=$}let O=E(1),Y=O+Math.sin(I*.9-3.4)*1.3*V,q=-_*.55;for(let J of[1,-1]){o.poly([G(0,O,q),G(J*3.4*V,Y,q-2.6*V),G(J*2.6*V,Y,q-1.6*V),G(0,Y*.6+O*.4,q-1.2*V)],e.whale,0,1.2);let Z=Math.sin(I*.7)*.8;o.poly([G(J*2.2*V,-1*V,_*.2),G(J*5.6*V,(-2+Z)*V,_*.05),G(J*4.6*V,(-2+Z)*V,-_*.03),G(J*2.2*V,-1*V,_*.1)],e.whale,0,1.2)}}function D(w,I){let F=.5+.5*Math.sin(I*1.3+w.p),B=w.y+Math.sin(I*.4+w.p)*1.2,U=w.r*(.86+.2*F),k=w.r*(.95-.25*F),V=e.jelly;for(let[W,L]of[[1,0],[.82,.5],[.45,.85]])p(g(w.x,B+k*L,w.z),U*W,14,V,1);for(let W=0;W<7;W++){let L=W/7*Ks,G=Math.cos(L),y=Math.sin(L);o.poly([[w.x,B+k,w.z],[w.x+G*U*.45,B+k*.85,w.z+y*U*.45],[w.x+G*U*.82,B+k*.5,w.z+y*U*.82],[w.x+G*U,B,w.z+y*U]],V,0,.8);let A=[];for(let E=0;E<=5;E++)A.push([w.x+G*U*(1-E*.1)+Math.sin(I*1.1+E+W)*.12*E,B-E*w.r*.5,w.z+y*U*(1-E*.1)+Math.cos(I*.9+E+W)*.12*E]);o.poly(A,V,0,.6)}}function R(w,I){for(let F=0;F<w.n;F++){let B=w.a+I*w.v+F*.09+Math.sin(F*7)*.05,U=w.r+Math.sin(F*3.7)*1.8,k=(w.x||0)+Math.cos(B)*U,V=(w.z||0)+Math.sin(B)*U,W=w.y+Math.sin(F*5.1)*1.4+Math.sin(I+F)*.2,L=-Math.sin(B),G=Math.cos(B),y=.38,A=Math.sin(I*9+F)*.12,E=(_,z,O)=>[k+L*_+Math.cos(B)*O,W+z,V+G*_+Math.sin(B)*O];o.poly([E(y,0,0),E(0,.16,0),E(-y*.7,0,A),E(-y*1.2,.15,A*2),E(-y*1.2,-.15,A*2),E(-y*.7,0,A),E(0,-.16,0),E(y,0,0)],e.fish,0,1)}}return{root:n,live:o,parts:s,lit:a,tick(w,I,F,B,U,k=w){c(),De.uT.value=w,C.copy(F.position);let V=Math.min(1,I*1.6);for(let L=0;L<3;L++)a[L+1]+=((B.includes(L)?1:0)-a[L+1])*V;let W=i.lights.length&&B.length>=i.lights.length;a[4]+=((W||!i.lights.length?1:0)-a[4])*V,De.uLit.value=a;for(let L of s)L.G.visible=U?L.far>95:C.distanceTo(L.s.center)-L.s.radius<L.far;for(let L of r)L.visible=!U;for(let{G:L,m:G}of d)L.rotation.z=w*(G.v||.5);i.tick&&i.tick(w,I),o.begin(),i.lights.forEach((L,G)=>v(L,G,a[G+1],w)),i.gate&&f(i.gate,a[4],w);for(let L of i.rings||[])if(x(L.x,L.z,160)){let G=T(L.x,L.y,L.z,L.yaw);for(let y=0;y<3;y++)p(G,L.r*(1-.12*((w*.8+y/3)%1)),26,e.lamp,1.4)}if(m.forEach((L,G)=>{let y=i.props[G];L.visible=x(y.c[0],y.c[2],110),L.visible&&M(y,L)}),i.whale)for(let L of[].concat(i.whale))N(L,w);for(let L of i.jelly||[])x(L.x,L.z,110)&&D(L,w);for(let L of i.fish||[])R(L,w);i.draw&&i.draw(o,k,e,{ring:p,flat:g,face:T,near:x,mix:cl}),o.end()},dispose(){n.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&w.material.dispose()}),n.removeFromParent()}}}function nd(i){let t=new rl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new yr,n=new en(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,o=new rn(r,r,{depthTexture:new Un(r,r,_n)}),a=new Us(-s,s,s,-s,1,260),c=new rt,l=new rt,u=new rt,d=new rt(0,1,0),h=De.uLamp.value,p={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}};function g(D){let R=Object.assign({},p[D.mode==="swim"?"sea":D.pal.day?"day":"night"],D.pal.light);De.uSun.value.set(...R.sun).normalize(),De.uSunC.value.set(...R.c),De.uSkyC.value.set(...R.sky),De.uGndC.value.set(...R.gnd)}function T(D){let R=De.uSun.value,w=s*2/r;l.crossVectors(d,R).normalize(),u.crossVectors(R,l),c.set(D.x,D.y,D.z);let I=Math.round(c.dot(l)/w)*w,F=Math.round(c.dot(u)/w)*w,B=c.dot(R);c.set(0,0,0).addScaledVector(l,I).addScaledVector(u,F).addScaledVector(R,B),a.position.copy(c).addScaledVector(R,130),a.up.set(0,1,0),a.lookAt(c),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),De.uShOn.value=0,De.uSh.value=Jf,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),De.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),De.uSh.value=o.depthTexture,De.uShOn.value=1}function v(D,R){let w=(D.lamps||[]).map(I=>[Math.hypot(I[0]-R.x,I[2]-R.z),I]).sort((I,F)=>I[0]-F[0]);for(let I=0;I<6;I++){let F=w[I];F?h[I].set(...F[1],1.1*Math.min(1,Math.max(0,(70-F[0])/15))):h[I].set(0,-999,0,0)}}let f=null,m=null,b=null,S=1.5;function P(D){f&&f.dispose(),f=ed(D.w),e.add(f.root),m=D.w.pal,g(D.w),b&&M(m)}let M=D=>{b.look.uInk.value.setRGB(...D.hero),b.look.uBg.value.setRGB(...D.bg),b.look.uFace?b.look.uFace.value=.32:b.look.uTint.value=D.day?.25:1,b.bikeMat.color.setRGB(...D.lamp,We)};function x(D){b&&e.remove(b.root),b=D,e.add(D.root),m&&M(m)}function C(D,R,w,I){f.tick(w,I,n,R.lit,!1,D.space.time),Qs||(v(D.w,D.b),T(D.b)),t.render(e,n)}return{gl:t,cam:n,world:P,setHero:x,draw:C,size:(D,R,w)=>{S=Math.min(w,window.devicePixelRatio||1),t.setPixelRatio(S),t.setSize(D,R,!1),n.aspect=D/R,De.uRes.value.set(D/2,R/2),De.uPx.value=.62}}}var vh=(i,t,e)=>Math.max(t,Math.min(e,i)),yh=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xr=(i,t)=>1-Math.exp(-i/t),_h=(i,t,e)=>i+(t-i)*e,dv={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},hl=.17;function id(){let i={yaw:0,pitch:hl,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=hl,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=yh(i.yaw+t),i.pitch=vh(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-hl,o=Math.cos(r),a=[n*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+n*t.x],c=Math.hypot(...a);return c>1&&(a=a.map(l=>l/c)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=yh(i.yaw+vh(yh(t.yaw-i.yaw),-1.4,1.4)*Xr(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(hl-i.pitch)*Xr(n,1.6))),i.y=t.air||t.mode==="swim"?_h(i.y,t.y,Xr(n,.08)):_h(i.y,t.y,Xr(n,.12))},i.place=(t,e,n,s,r)=>{let o=e.b,a=t.aspect<1,c=dv[o.mode],l=vh((o.v-6)/10,0,1),u=i.yaw,d=i.pitch,h=(a?c[1]:c[0])+l*1.2;s&&(u=o.yaw+2.5+Math.sin(r*.13)*.35,d=.06,h=a?5.6:5);let p=[o.x,i.y+c[2],o.z],g=Math.cos(d),T=[p[0]-Math.sin(u)*g*h,p[1]+.3+Math.sin(d)*h,p[2]-Math.cos(u)*g*h],v=Math.min(e.w.P.clear(p,T),e.space.sight(p,T));i.k=Math.min(v,i.k+(v-i.k)*Xr(n,.35));let f=p.map((b,S)=>_h(b,T[S],i.k));f[1]=Math.max(f[1],e.w.P.at(f[0],f[2])+.3),e.w.water!=null&&(f[1]=Math.max(f[1],e.w.water+.35)),t.position.set(...f);let m=[p[0]+Math.sin(u)*1.6,p[1]+.1,p[2]+Math.cos(u)*1.6];s&&(m=a?[p[0],p[1]-1.35,p[2]]:[p[0]+Math.cos(u)*1.55,p[1]-.1,p[2]-Math.sin(u)*1.55]),t.lookAt(...m),t.fov=(a?62:52)+l*8,t.updateProjectionMatrix()},i}var sd={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function rd(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,o=u=>{n.delete(u.pointerId),s===u.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},a=i.canvas,c=i.stick.firstElementChild;a.addEventListener("pointerdown",u=>{if(i.on()){try{a.setPointerCapture(u.pointerId)}catch{}n.set(u.pointerId,[u.clientX,u.clientY]),u.pointerType!=="mouse"&&s===null&&u.clientX<innerWidth/2&&(s=u.pointerId,e.o=[u.clientX,u.clientY],i.stick.style.left=u.clientX+"px",i.stick.style.top=u.clientY+"px",c.style.transform="",i.stick.hidden=!1)}}),a.addEventListener("pointermove",u=>{let d=n.get(u.pointerId);if(d){if(u.pointerId===s){let h=(u.clientX-e.o[0])/52,p=(u.clientY-e.o[1])/52,g=Math.hypot(h,p);g>1&&(h/=g,p/=g),e.x=h,e.y=-p,c.style.transform=`translate(${h*40}px,${p*40}px)`}else{let h=3.4/Math.min(innerWidth,800);i.look(-(u.clientX-d[0])*h,(u.clientY-d[1])*h*.7)}n.set(u.pointerId,[u.clientX,u.clientY])}});for(let u of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(u,o);for(let[u,d]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(u,h=>{r=d,h.preventDefault()});i.button.addEventListener("contextmenu",u=>u.preventDefault());for(let u of["touchstart","touchmove"])a.addEventListener(u,d=>{i.on()&&d.preventDefault()},{passive:!1});addEventListener("keydown",u=>{if(!i.on()||u.ctrlKey||u.metaKey||u.altKey)return;let d=sd[u.code];!d||d==="act"&&u.target.closest&&u.target.closest("button")||(t[d]=1,u.preventDefault())}),addEventListener("keyup",u=>{let d=sd[u.code];d&&(t[d]=0)});let l=()=>{for(let u in t)t[u]=0;r=0;for(let u of[...n.keys()])o({pointerId:u})};return addEventListener("blur",l),document.addEventListener("visibilitychange",l),{calm:l,key:t,st:e,read(){let u=e.x+(t.d?1:0)-(t.a?1:0),d=e.y+(t.w?1:0)-(t.s?1:0),h=Math.hypot(u,d);h>1&&(u/=h,d/=h,h=1),h<.12&&(u=d=0);let p=t.slow?.3:1;return{x:u*p,y:d*p,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var R2=Tn(fl()),P2=Tn(od()),I2=Tn(ad()),L2=Tn(ld()),D2=Tn(cd()),B2=Tn(hd()),F2=Tn(ud());var yl=i=>new rt(i[0],i[1],i[2]),Mn=(i,t,e,n)=>{let s=(r,o)=>{let a=r.clone().normalize(),c=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Me().makeBasis(a,c,new rt().crossVectors(a,c))};return new ln().setFromRotationMatrix(s(yl(e),yl(n)).multiply(s(yl(i),yl(t)).transpose()))};function fd(i){let t=i.humanoid,e=m=>t.getNormalizedBoneNode(m),n=m=>t.getRawBoneNode(m),s=m=>m.getWorldPosition(new rt);i.scene.updateMatrixWorld(!0);let r={};for(let m of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[m]=s(n(m));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),c={},l=(m,b,S)=>{c[m]=b;let P=e(m);P&&P.quaternion.copy(S?c[S].clone().invert().multiply(b):b)},u=[1,0,0],d=[0,1,0],h=[0,0,1],p=m=>m.map(b=>-b),g=(m,b,S)=>m.map((P,M)=>P+(b[M]-P)*S),T=(m,b)=>m.map((S,P)=>S-b[P]),v=(m,b)=>[m[1]*b[2]-m[2]*b[1],m[2]*b[0]-m[0]*b[2],m[0]*b[1]-m[1]*b[0]];function f(m,b){l("hips",Mn(d,u,m.up,m.left)),l("spine",Mn(d,u,g(m.up,m.cu,.4),g(m.left,m.cl,.35)),"hips"),l("chest",Mn(d,u,g(m.up,m.cu,.8),g(m.left,m.cl,.7)),"spine"),l("upperChest",Mn(d,u,m.cu,m.cl),"chest");let S=v(m.hu,m.hf);l("neck",Mn(d,u,g(m.cu,m.hu,.5),g(m.cl,S,.5)),"upperChest"),l("head",Mn(d,u,m.hu,S),"neck");for(let[M,x,C]of[["left","L",1],["right","R",-1]]){let N=T(m["kn"+x],m["hi"+x]),D=T(m["an"+x],m["kn"+x]),R=m.left,w=p(d);l(M+"UpperLeg",Mn(w,u,N,R),"hips"),l(M+"LowerLeg",Mn(w,u,D,R),M+"UpperLeg"),l(M+"Foot",Mn(h,d,m["fw"+x],p(m["so"+x])),M+"LowerLeg"),l(M+"Toes",Mn(h,d,m["tw"+x],g(p(m["so"+x]),d,.2)),M+"Foot");let I=T(m["el"+x],m["sh"+x]),F=m["fd"+x],B=[C,0,0],U=[0,-C,0],k=v(I,F);Math.hypot(...k)<.04&&(k=v(I,m.cf));let V=Math.max(0,I[1]/.25+.2)*.45,W=T(m["sh"+x],m.che),L=W[0]*m.cf[0]+W[1]*m.cf[1]+W[2]*m.cf[2],G=g(g(m.cl.map(z=>z*C),m.cu,V-.06+(b.br||0)*.1),m.cf,L*3.2);l(M+"Shoulder",Mn(B,h,G,m.cf),"upperChest"),l(M+"UpperArm",Mn(B,U,I,k),M+"Shoulder"),l(M+"LowerArm",Mn(B,U,F,k),M+"UpperArm"),l(M+"Hand",c[M+"LowerArm"].clone(),M+"LowerArm");let y=b.open?.12:1;for(let z of["Index","Middle","Ring","Little"])for(let[O,Y]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let q=e(M+z+O);q&&q.rotation.set(0,0,-C*Y*y)}let A=e(M+"ThumbMetacarpal"),E=e(M+"ThumbProximal"),_=e(M+"ThumbDistal");A&&A.rotation.set(0,C*.35*y,-C*.25*y),E&&E.rotation.set(0,C*.55*y,0),_&&_.rotation.set(0,C*.6*y,0)}let P=((m.hiL[1]+m.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+m.pel[0]*o,a.y+P-r.leftUpperLeg.y,a.z+m.pel[2]*o)}return{N:e,RAW:n,wp:s,rest:r,legS:o,pose:f}}var dd=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var pv=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],mv=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,gv=(i,t)=>{let e=0;for(let[n,s,r,o,a,c]of pv){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?o:a),2))}return e};var pd=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=gv(t,Math.atan2(Math.abs(i)-.077,e-mv(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*dd(.16,.26,t)*(1-dd(.56,.63,t))};var Mh=Math.PI/2,Hn=(i,t,e)=>Math.max(t,Math.min(e,i)),os=(i,t,e)=>(e=Hn((e-i)/(t-i),0,1),e*e*(3-2*e)),Ml=(i,t)=>Math.exp(-i*i/(2*t*t)),pi=(i,t,e,n,s=1.4,r=0)=>(o,a)=>{let c=o-i[0],l=a-i[1],u=Math.hypot(c,l)||1e-9,d=t[0]-i[0],h=t[1]-i[1],p=Math.hypot(d,h),g=Math.acos(Hn((c*d+l*h)/(u*p),-1,1))*57.3;if(g>=n||u>=p*s)return[0,0,0];let T=Math.cos(g/n*Mh)**2,v=T*(u<p?Math.sin(u/p*Mh)**1.5:Math.cos((u-p)/(p*(s-1))*Mh)**1.2)*e*.001;return[-c/u*v,-l/u*v,u<p?r*.001*T*Math.sin(u/p*Math.PI):0]},cn=(i,t,e,n)=>(s,r)=>{let o=Ml(s-i[0],t)*Ml(r-i[1],e)*.001;return[n[0]*o,n[1]*o,(n[2]||0)*o]},zi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},xv={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},gi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],_l=gi.length,mi=Object.fromEntries(gi.map((i,t)=>[i,t])),Ah=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],vv=([i,t,e,n,s,r,o,a,c,l])=>{let u=Math.min(12.5,s*1e3),d=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),h=[.06,t-.016],p=[.058,r+.002];return{frontM:pi([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:pi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:zi(pi([.002,a-.02],[o+.01,a],5.2,42,1.55),cn([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:zi(pi([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),cn([.004,t+.006],.006,.006,[0,0,.8])),palp:zi(cn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),cn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:zi(cn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),cn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),cn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),cn([c,l],.014,.008,[-.4,-1,0])),lev:cn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:zi(pi(h,[s,r],u*.62,40,d(h),1.2),cn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:zi(pi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),cn([.01,1.409],.006,.007,[1,1.6,.3])),ris:pi(p,[s,r],u*.42,30,d([.058,r])),dep:pi([s+.012,r-.034],[s,r],u*.36,24,1.25),depL:pi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:zi(cn([0,r-.02],.012,.008,[0,3.4,1]),cn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,T)=>{let v=1-os(.012,.03,Math.hypot(g,(T-r)*1.6));return[-g*.3*v,-(T-r)*.18*v,1.6*.001*v*Ml(g,.012)]},mass:zi(cn([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,T)=>{let v=(1-os(.01,.022,Math.abs(g)))*Ml(T-r,.007);return[0,-(T-r)*.38*v,-.4*.001*v]}),jaw:(g,T)=>{let v=os(r-.002,r-.03,T)*(1-os(.045,.07,Math.abs(g)));return[0,-6*.001*v,-1.2*.001*v]}}},yv={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function _v(i,t){let e=1-Hn(i.mouth*1.6,0,1),n=Math.max(os(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(o,a)=>{t[mi[o]]=a};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Hn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Wr=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function md(i,t,e){let n=xv[i.id],s=yv[i.id];if(!n)return null;let r=i.n,o=t.attributes.position.array,a=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,u=t.attributes.mb.array,d=t.attributes.ma.array,h=t.attributes.sway.array,p=[],g=[];for(let O=0;O<r;O++){if(l[O*4]!==5||h[O])continue;let Y=Wr(c,O,255,210,200)?0:Wr(c,O,220,211,220)?1:Wr(c,O,255,255,255)?2:Wr(c,O,200,154,154)?3:Wr(c,O,240,232,232)?4:-1;Y>=0&&(p.push(O),g.push(Y))}let T=p.length;if(!T)return null;let v=(O,Y)=>i.lo[Y]+o[O*3+Y]/65535*(i.hi[Y]-i.lo[Y]),f=p.map(O=>v(O,0)),m=p.map(O=>v(O,1)),b=p.map(O=>v(O,2)),S=[];for(let O=0;O<T;O++)!g[O]&&b[O]>-.02&&a[p[O]*3+2]>20&&S.push(O);let P=(O,Y)=>{let q=0,J=0;for(let Z of S){let j=(f[Z]-O)**2+(m[Z]-Y)**2+4e-6,nt=1/(j*j);q+=nt*b[Z],J+=nt}return q/J},M=.004,x=vv(n),C=gi.map(()=>[]);for(let O=0;O<T;O++){let Y=f[O],q=m[O],J=b[O];if(J<-.045||g[O]===4)continue;let Z=os(-.045,-.01,J),j=null,nt=0;gi.forEach(($,tt)=>{if(!(g[O]===1&&$!=="palp"&&$!=="orb"&&$!=="lev"))for(let st of[1,-1]){let ut=os(-.004,.004,st*Y)*Z;if(!ut)continue;let at=x[$](st*Y,q),xt=at[0]*st*ut*Ah[tt],pt=at[1]*ut*Ah[tt];Math.abs(xt)+Math.abs(pt)+Math.abs(at[2])<2e-5||(j===null&&(j=J>0?(P(Y+M,q)-P(Y-M,q))/(2*M):0,nt=J>0?(P(Y,q+M)-P(Y,q-M))/(2*M):0),C[tt].push(O,st>0?0:1,xt,pt,at[2]*ut*Ah[tt]+Hn(j,-1.5,1.5)*xt+Hn(nt,-1.5,1.5)*pt))}})}let N=C.map(O=>Float32Array.from(O)),D=new Float32Array(T*3),R=new Float32Array(T*3);p.forEach((O,Y)=>{for(let q=0;q<3;q++)D[Y*3+q]=u[O*3+q]/127*i.mo,R[Y*3+q]=d[O*3+q]/127*i.mo});let w=new e(new Float32Array(r*3),3);w.setUsage(35048),t.setAttribute("mb",w);let I=[];{let O=p[0],Y=O;for(let q of p)q>Y+40&&(I.push([O*3,(Y-O+1)*3]),O=q),Y=q;I.push([O*3,(Y-O+1)*3])}let F=new Float32Array(_l),B=new Float32Array(_l),U=new Float32Array(T*3),k={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),W=gi.map(O=>(s.g[O]||1)*(O==="palp"?V:1)),L=gi.map(O=>s.r[O]||0),G=gi.map(O=>s.lr&&s.lr[O]||[1,1]),y=s.r.close||0,A=gi.map(O=>s.e&&s.e[O]||0),E=r*7%10,_=0,z=(O,Y)=>{U.fill(0);let q=[0,0],J=1-_;for(let nt=0;nt<2;nt++)q[nt]=Hn(y*J+O[mi.orb]*.42+O[mi.palp]*.22-O[mi.lev]*.15,-.12,1)*(1-Y)+Y;let Z=O[mi.jaw]*.84;for(let nt=0;nt<T;nt++){let $=f[nt]>0?q[0]:q[1];for(let tt=0;tt<3;tt++)U[nt*3+tt]=D[nt*3+tt]*$+R[nt*3+tt]*Z;g[nt]===4&&(U[nt*3+2]=-.0024-.0016*Math.max(0,$))}for(let nt=0;nt<_l;nt++){let $=O[nt];if($<.004)continue;let tt=N[nt],st=Math.min(1.5,$*G[nt][0]),ut=Math.min(1.5,$*G[nt][1]);for(let at=0;at<tt.length;at+=5){let xt=tt[at]*3,pt=tt[at+1]?ut:st;U[xt]+=tt[at+2]*pt,U[xt+1]+=tt[at+3]*pt,U[xt+2]+=tt[at+4]*pt}}let j=w.array;for(let nt=0;nt<T;nt++){let $=p[nt]*3;j[$]=U[nt*3],j[$+1]=U[nt*3+1],j[$+2]=U[nt*3+2]}w.clearUpdateRanges();for(let[nt,$]of I)w.addUpdateRange(nt,$);w.needsUpdate=!0};return{now:B,count:T,names:gi,write:z,drive(O,Y){for(let J in k)k[J]=Hn(O[J]||0,0,1);_v(k,F),E+=Y,_+=(Hn(k.ef*1.3+k.joy+k.grit+k.wow,0,1)-_)*(Y>0?Math.min(1,Y*4):1);let q=1+.07*Math.sin(E*31)*k.ef;for(let J=0;J<_l;J++){let Z=Hn((F[J]*W[J]+A[J]*k.ef)*1.2*(J===mi.mass||J===mi.palp?q:1)+L[J]*(1-.6*_)*(J===mi.zyg?1-k.ef:1),0,1.4),j=Z>B[J];B[J]+=(Z-B[J])*(Y>0?Math.min(1,Y*(J===mi.jaw?22:j?12:4)):1)}z(B,Hn(O.blink||0,0,1))}}}var ei=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ei.push(i+t);var Al=ei.length,Oi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Oi[i+"Shoulder"]="upperChest",Oi[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Oi[i+t]=i+e}function Mv(i){let t={},e=new xn;for(let s of ei){let r=t[s]=new xn,o=i[s],a=Oi[s]?i[Oi[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(Oi[s]?t[Oi[s]]:e).add(r)}let n=fd({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{n.pose(s,r),e.updateMatrixWorld(!0),ei.forEach((a,c)=>{let l=t[a].matrixWorld.elements,u=i[a],d=c*12;for(let h=0;h<3;h++){let p=l[h],g=l[4+h],T=l[8+h];o[d+h*4]=p,o[d+h*4+1]=g,o[d+h*4+2]=T,o[d+h*4+3]=l[12+h]-(p*u[0]+g*u[1]+T*u[2])}})}}var wh=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Al*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,gd=wh+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Av=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,xd=Av+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,bv=wh+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",wv="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Sv={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Me},uSd:{value:null},uSdM:{value:new Me}},Tv=["haru","mio","tou"];function Ev(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.si.array,a=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,u=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),d=(p,g,T,v)=>u(1-Math.abs(p-g)/(p<g?T:v)),h=t.joints;for(let p=0;p<e;p++){if(c[p]||l[p]>50)continue;let g=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),T=r[p*3+2]/127;["left","right"].forEach((v,f)=>{let m=ei.indexOf(v+"UpperLeg"),b=m+1,S=0;for(let R=0;R<4;R++)(o[p*4+R]===m||o[p*4+R]===b)&&(S+=a[p*4+R]/255);if(S<.3)return;let P=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),M=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round(Tv.includes(t.id)?0:pd(P,g,M)*127);let x=h[v+"UpperLeg"][1],C=h[v+"LowerLeg"][1],N=h[v+"Foot"][1];[R=>d((x-R)/(x-C),.52,.42,.4)*u(T*.9+.45),R=>d((x-R)/(x-C),.6,.28,.34)*u(-T*.9+.35),R=>d((C-R)/(C-N),.27,.22,.42)*u(-T*.8+.5)].forEach((R,w)=>{let I=R(g)*S;I>n[p*4+1]/127&&(n[p*4]=f*4+w,n[p*4+1]=Math.round(Math.min(1,I)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(R(g+.01)-R(g-.01))/.02*S/20))*127))})})}return n}function Cv(i,t){let e=t.n,n=new Int8Array(e*2),s=M=>i.attributes[M].array,r=s("position"),o=s("normal"),a=s("si"),c=s("sw"),l=s("shade"),u=s("sway"),d=s("glow"),h=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let g=(M,x)=>t.lo[x]+r[M*3+x]/65535*(t.hi[x]-t.lo[x]),T=M=>l[M*3]<<16|l[M*3+1]<<8|l[M*3+2],v=new Uint8Array(e),f=new Map;for(let M=0;M<e;M++){let x=0;for(let w=1;w<4;w++)c[M*4+w]>c[M*4+x]&&(x=w);let C=v[M]=a[M*4+x],N=g(M,1);if(u[M]||d[M]||l[M*3]>250&&l[M*3+1]<216)continue;let D=T(M),R=f.get(D)||{chest:0,y1:0,y0:9,shin:0,x1:0};f.set(D,R),C===3&&R.chest++,R.y1=Math.max(R.y1,N),N>.3&&N<.5&&R.shin++,N>.3&&(R.y0=Math.min(R.y0,N)),C>5&&C<9&&(R.x1=Math.max(R.x1,Math.abs(g(M,0))))}let m=[...f.entries()].sort((M,x)=>x[1].chest-M[1].chest)[0];if(!m)return n;let b=m[1],S=M=>M>5&&M<9||M>13&&M<17,P=M=>M===10||M===11||M===18||M===19;for(let M=0;M<e;M++){let x=f.get(T(M)),C=v[M];if(!x||u[M]||d[M])continue;let N=g(M,0),D=g(M,1),R=o[M*3+2]/127,w=T(M)===m[0],I=0,F=0;if(S(C)){let B=Math.max(0,Math.min(1,(Math.abs(N)-.17)/(b.x1-.17)));I=(b.x1>.42?Math.sin(Math.PI*B):B)*p.top,F=N>0?1:-1}else if(w&&C<4)I=(.3+.7*h((1.15-D)/.32))*h((1.34-D)/.1)*(1-h(R*2)*h((D-.95)/.08))*p.top;else if(x.y1>.8&&(!w||b.shin>9)&&(P(C)||C===0)&&D>.03){let B=x.shin>9?.1:x.y0;I=(x.shin>9?.55:.25+.75*h((.8-D)/Math.max(.05,.8-B)))*h((.74-D)/.14)*h((D-.08)/.1)*p.leg,F=.5}n[M*2]=Math.round(Math.min(1,I)*127),n[M*2+1]=Math.round(F*127)}return n}var bh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function vd(i,t){let e={},n=null;async function s(c,l,u){let d=await fetch(c);if(!d.ok)throw new Error("lite.bin "+d.status);let h=new Uint8Array(await d.arrayBuffer());h[0]===31&&h[1]===139&&(h=new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(h.buffer),g=p.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(h.subarray(4,4+g))),v=4+g;for(let f of T){let m=h.slice(v+f.at,v+f.at+f.bin).buffer,b=0,S=(I,F)=>{let B=new I(m,b,F);return b+=B.byteLength,B},P=new on,M=f.n,x=(I,F,B,U)=>P.setAttribute(I,new ke(F,B,U)),C=S(Uint16Array,f.ni);P.setIndex(new ke(C,1)),x("position",S(Uint16Array,M*3),3,!0),x("uv",S(Uint16Array,M*2),2,!0),x("normal",S(Int8Array,M*3),3,!0);let N=S(Int8Array,M*12);["mb","ma","mh","ms"].forEach((I,F)=>{let B=new Int8Array(M*3);for(let U=0;U<M;U++)for(let k=0;k<3;k++)B[U*3+k]=N[U*12+F*3+k];x(I,B,3,!0)}),x("sway",S(Uint8Array,M),1,!0),x("shade",S(Uint8Array,M*3),3,!0),x("line",S(Uint8Array,M*3),3,!0),x("glow",S(Uint8Array,M),1,!0),x("si",S(Uint8Array,M*4),4,!1),x("sw",S(Uint8Array,M*4),4,!0),P.setAttribute("mu",new ke(Ev(P,f),4,!0)),P.setAttribute("fl",new ke(Cv(P,f),2,!0));let D=md(f,P,ke),R=await createImageBitmap(new Blob([h.slice(v+f.at+f.bin,v+f.at+f.bin+f.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),w=new Je(R);w.flipY=!1,w.colorSpace=kn,w.anisotropy=4,w.generateMipmaps=!0,w.minFilter=di,w.needsUpdate=!0,e[l||f.id]={h:f,g:P,t:w,face:D},n=n||Mv(f.joints),u&&u(Object.keys(e).length/T.length)}return T}let r=await s(i,"",t),o=wh+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,u){let d=Object.assign({},c.U,{uK:{value:l},uLn:{value:u}});return new He({uniforms:d,vertexShader:o,fragmentShader:a,side:u?Ne:Ee})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:u,t:d,face:h}=e[c],p=l.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(p,ei,Oi,l.joints,l.h):null,T=Array.from({length:Al*3},()=>new le),v=new Float32Array(Al*12),f=Array.from({length:4},()=>new le(0,0,0,.112)),m=[new le,new le],b=(U,k)=>{let V=ei.indexOf(U)*12,W=l.joints[U],L=v,G=y=>L[V+y*4]*W[0]+L[V+y*4+1]*W[1]+L[V+y*4+2]*W[2]+L[V+y*4+3];k.x=G(0),k.y=G(1),k.z=G(2)},S=Object.assign({map:{value:d},uB:{value:T},uLo:{value:new rt(...l.lo)},uSz:{value:new rt(...l.hi.map((U,k)=>U-l.lo[k]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new le},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new le(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new le(...bh[p]||bh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new le},uSoft:{value:l.soft||0},uMir:{value:new rt},uLg:{value:f},uFw:{value:new le(0,1,0,0)},uFa:{value:new rt},uTo:{value:m}},Sv),P=U=>new He(Object.assign({uniforms:S},U)),M=new nn,x=new on;for(let U in u.attributes)x.setAttribute(U,u.attributes[U]);x.setIndex(u.index),x.setDrawRange(0,l.nl);let C=new Le(u,P({vertexShader:gd,fragmentShader:xd,side:Ee})),N=new Le(x,P({vertexShader:bv,fragmentShader:wv,side:Ne}));for(let U of[C,N])U.frustumCulled=!1,M.add(U);C.renderOrder=1,N.renderOrder=2;let D=new Le(u,P({vertexShader:gd,fragmentShader:xd,side:Ee,defines:{MIR:1},depthWrite:!1,depthFunc:Is,blending:ua,blendSrc:ma,blendDst:pa,blendSrcAlpha:fa,blendDstAlpha:da}));D.frustumCulled=!1,D.renderOrder=.5,D.visible=!1,M.add(D);let R=new rt,w=new rt,I=new rt,F=null,B=0;return{id:p,G:M,body:C,mir:D,face:h,h:l.h*(g?globalThis.LightPeople.legs(p,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:N,U:S,bone:(U,k)=>{let V=ei.indexOf(U)*12,W=l.joints[U],L=v,G=y=>(L[V+y*4]*W[0]+L[V+y*4+1]*W[1]+L[V+y*4+2]*W[2]+L[V+y*4+3])*l.h;return(k||new rt).set(G(0),G(1),G(2)).add(S.uAt.value)},set(U,k,V){let W=V.weight;{let _=bh[p];if(_){let z=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*_[4];S.uFlk.value+=(z-S.uFlk.value)*Math.min(1,(V.dt||0)/_[5])}}n(U,{open:!1,br:(V.br||0)-.3+(W&&W.br||0)},v),g&&g(v);for(let _=0;_<Al*3;_++)T[_].fromArray(v,_*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((_,z)=>b(_,f[z])),b("spine",m[0]),b("upperChest",m[1]),S.uAt.value.set(k[0],k[1],k[2]);{let _=V.bb||0,z=V.ex||0;S.uBr.value.set(.009*_,.02*_,.0042*_-.003*z,.0035*_)}if(h?(S.uMo.value.set(1,0,0,0),V.near===!1?h.skip=1:(h.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},h.skip?0:Math.min(.05,V.dt||0)),h.skip=0)):S.uMo.value.set((V.blink||0)*l.mo,(V.mouth||0)*l.mo,(V.smile||0)*l.mo,(V.fight||0)*l.mo),W){S.uSm.value.fromArray(W.hair.out[0]),S.uSw.value.fromArray(W.hair.out[1]),S.uCm.value.fromArray(W.cloth.out[0]),S.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((_,z)=>S.uMu.value[z].fromArray(_)),S.uFw.value.fromArray(W.flow),S.uFa.value.fromArray(W.flap);return}let L=Math.min(.05,V.dt||0),G=U.pel[1];if(F!=null&&L){let _=(G-F)/L;I.set(0,-(_-B)*.012,0),B+=(_-B)*Math.min(1,L*20)}else I.set(0,0,0);F=G,I.y=Math.max(-.12,Math.min(.12,I.y-B*.05));let y=V.wind||[0,0,0];I.x+=y[0],I.y+=y[1],I.z+=y[2],w.addScaledVector(I.sub(R).multiplyScalar(130).addScaledVector(w,-12),L),R.addScaledVector(w,L),R.length()>.6&&R.setLength(.6),S.uSw.value.copy(R),S.uSm.value.copy(R).multiplyScalar(.39),S.uSm.value.y-=.03*Math.hypot(R.x,R.z),S.uSw.value.y-=.12*Math.hypot(R.x,R.z),S.uCm.value.copy(S.uSm.value),S.uCt.value.copy(S.uSw.value)}}}}}var U2=Tn(Yr()),z2=Tn(yd()),O2=Tn(_d()),k2=Tn(Md()),H2=Tn(Ad());var bd={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},wd={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Sd={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Th={nagi:{H:171,leg:.985,shin:1,tor:1.04,arm:1.05,sh:1.15,nk:1.03},ren:{H:160,leg:.985,shin:.985,tor:1,arm:.98,sh:1,nk:1.02},kaya:{H:166,leg:1.045,shin:1.045,tor:.965,arm:1.02,sh:.95,nk:1.07}},Td={nagi:{frame:1.02,muU:1.5,muL:1.02,fat:1.08,low:-.1},ren:{frame:1,muU:.98,muL:1.62,fat:.95,low:.25},kaya:{frame:.98,muU:.84,muL:.98,fat:.5,low:.1}},Ed={nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}}},Cd={ren:1.1,kaya:1.1};var Rd={nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92}},Pd={nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9}},Id={nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1}},Sh={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Eh={nagi:{...Sh,sp:[0,1,0],ch:[0,.999,-.045],hd:[.03,.998,.03],tw:.04,hy:.1,aL:[.34,-.93,-.1],fL:[.12,-.95,.28],aR:[-.34,-.93,-.1],fR:[-.12,-.95,.28],tL:[.13,-.99,.01],sL:[.1,-.99,-.06],dL:[.24,0,.97],eL:[.24,0,.97],tR:[-.13,-.99,.01],sR:[-.1,-.99,-.06],dR:[-.24,0,.97],eR:[-.24,0,.97]},ren:{...Sh,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Sh,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]}},Cl={asa:.875,nagi:.85,ren:.86,kaya:.85};var Zs=Math.PI*2;var Ld=(i,t)=>i.map((e,n)=>e-t[n]),Rv=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ch=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Dd=190;function Bd(i,t,e,n,s){let r=(c,l,u,d)=>i.line(c,l,d||n,u||1),o=t.dir([1,0,0]),a=(c,l)=>c.map((u,d)=>u+o[d]*l);for(let c of[t.rear,t.front]){let l=t.dir([0,1,0]),u=t.dir([0,0,1]),d=(h,p,g)=>c.map((T,v)=>T+(l[v]*Math.cos(h)+u[v]*Math.sin(h))*p+o[v]*g);for(let h=0;h<30;h++){let p=h/30*Zs,g=(h+1)/30*Zs;r(d(p,t.radius,0),d(g,t.radius,0),1.7),h%2===0&&r(d(p,t.radius-.045,0),d(g+Zs/30,t.radius-.045,0),.7)}for(let h=0;h<10;h++){let p=t.spin+h/10*Zs,g=h%2?.03:-.03;r(d(p,.02,g),d(p,t.radius-.045,0),.55)}}for(let[c,l]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])r(c,l,2.4,s);r(t.seatTop,t.tail.map((c,l)=>(c+t.nose[l])/2),1.6);for(let c of[.045,-.045])r(a(t.bb,c*.7),a(t.rear,c),1.2,s),r(a(t.seatTop,c*.4),a(t.rear,c),1.2,s),r(a(t.headLow,c*.8),a(t.front,c),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,1.5),r(t.headTop,t.stem,1.8),r(t.barL,t.barR,1.7);for(let c of["L","R"])r(t["bar"+c],t["hood"+c],1.9),r(t["hood"+c],t["lever"+c],1.9),r(t["lever"+c],t["drop1"+c],1.2),r(t["drop1"+c],t["drop2"+c],1.7),r(t.stem,t["pad"+c],.9),r(t["pad"+c],t["aero"+c],1.3),r(t["aero"+c],t["tip"+c],1.3);{let c=Ch(Ld(t.armL,t.armR)),l=Ch(Rv(o,c)),u=.082,d=a(t.bb,-.05);for(let h=0;h<16;h++){let p=g=>d.map((T,v)=>{let f=Ch(Ld(c,o.map(m=>m*c.reduce((b,S,P)=>b+S*o[P],0))));return T+(f[v]*Math.cos(g)+l[v]*Math.sin(g))*u});r(p(h/16*Zs),p((h+1)/16*Zs),1)}r(d,a(t.rear,-.05),.6)}for(let c of["L","R"])r(t["bb"+c],t["arm"+c],2),r(t["arm"+c],t["pedal"+c],2.2);r(t.bbL,t.bbR,1.6)}var Rl=Math.PI/180,Pv=(i,t,e)=>Math.max(t,Math.min(e,i)),hn=(i,t,e)=>i+(t-i)*e,Iv=i=>(i=Pv(i,0,1),i*i*(3-2*i)),qr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Rh=i=>[0,Math.cos(i*Rl),Math.sin(i*Rl)];function Fd(i,t){let e=Iv((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Rh(hn(3,9,e)),ch:Rh(hn(1,7,e)),hd:Rh(hn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Rl),Math.sin(a*Rl)],r={L:[hn(24,74,e),hn(30,86,e)],R:[hn(6,-24,e),hn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[c,l]=r[o],u=s(a,c-l+72-20*e);n["t"+o]=qr(s(a,c)),n["s"+o]=qr(s(a,c-l)),n["d"+o]=n["e"+o]=qr(u),n["p"+o]=0,n["y"+o]=0;let d=Math.sin(t*9+a)*.06*(1-e);n["a"+o]=qr([a*hn(.85,.42,e),hn(.12,-.75,e)+d,a>0?hn(0,-.5,e):hn(.1,.6,e)]),n["f"+o]=qr([a*hn(.7,.05,e),hn(.3,-.05,e),hn(.35,.9,e)]),n["g"+o]=0}return n}var zd=window.LightJoints,Ph=window.LightGait,$s=window.LightStride,Lv=window.LightStand,Pl=window.LightWeight,as=window.LightPeople,Dv=window.TriCore,Gn=window.TriBike,Qr=window.TriSwim,Kr=window.TriBody,ni=window.TriMuscle,Bv={...bd,...Rd},Fv={...wd,...Pd},Nv={...Sd,...Id},{clamp:tr,mix:Dl,ss:Ih,soft:q2,sub:jr,add:Jr,len:Il,reach:Uv}=Dv,zv={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Cd},Nd=[["L","left",1],["R","right",-1]],Lh=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],o=t[s];n[s]=r==null?o:typeof o=="number"?Dl(r,o,e):o.map((a,c)=>Dl(r[c],a,e))}return n};as.TABLE.asa=as.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Th)as.TABLE[i]={body:{...Th[i]},...Ed[i]},Kr.MADE[i]=Td[i];var Dh=i=>Object.assign({},as.get(i,"body"),Kr.BASE,Kr.MADE[i]);function Ud(i,t){let e=Object.assign(Dh(i),t||{});return Object.assign(as.TABLE[i].body,e,Kr.girths(e)),Kr.body(e)}async function Od(i){let t=await vd(i),e={};for(let n of t.ids)e[n]=Ud(n);return{ids:t.ids,body:n=>e[n],flesh:Dh,shape:(n,s)=>e[n]=Ud(n,s),make:n=>Gv(t,n,e[n])}}var Ov=(i,t,e,n)=>{if(!Eh[i])return Lv.joints(i==="asa"?"rina":i,t,e,n);let s=as.sway(Eh[i],i,n),r=Object.assign({},s,{ch:[s.ch[0],s.ch[1],s.ch[2]-.012*e],br:.25*e});return zd.joints({q:r,yaw:t,bank:0},[0,0,0])},kv=`uniform sampler2D map;uniform vec3 uInk,uBg,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP;varying vec2 vU;varying float vSash,vEye,vAct;
void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.7))*.7*mix(.62,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.7,1.,smoothstep(.1,.6,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Ll=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],Hv=i=>{i=tr(i,2,6.5);let t=0;for(;t<Ll.length-2&&i>Ll[t+1][0];)t++;let[e,n]=Ll[t],[s,r]=Ll[t+1];return Math.min(1,Dl(n,r,(i-e)/(s-e))/$s.stepLen(i))};function Gv(i,t,e){let n=i.make(t),s=n.h,r=new nn,o=new Float32Array(ni.N*2),a={uInk:{value:new re(1,1,1)},uBg:{value:new re},uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new re(1,.36,.12)},uAct:{value:o}},c=Dh(t),l=n.body.geometry.toNonIndexed(),u=l.attributes.position,d=u.count,h=l.attributes.si.array,p=l.attributes.sw.array,g=l.attributes.normal.array,T=l.attributes.mu.array,v=n.U.uLo.value,f=n.U.uSz.value,m=new Float32Array(d*3);for(let _=0;_<d;_++){let z=0;for(let nt=1;nt<4;nt++)p[_*4+nt]>p[_*4+z]&&(z=nt);let O=v.x+u.getX(_)*f.x,Y=v.y+u.getY(_)*f.y,q=v.z+u.getZ(_)*f.z,J=l.attributes.sway.array[_]>0,[Z,j]=J?[0,0]:ni.where(O,Y,q,g[_*3+2]/127,g[_*3+1]/127,ei[h[_*4+z]]);m[_*3]=_%3,m[_*3+1]=Z+(O<0?ni.N:0),m[_*3+2]=j,Z===8&&j>0&&(T[_*4]=(O>0?0:4)+3,T[_*4+1]=Math.round(j*127))}l.setAttribute("cm",new ke(m,3)),l.deleteAttribute("line");let b=n.body.material,S=new He({uniforms:Object.assign({},b.uniforms,a),side:Ee,fragmentShader:kv,vertexShader:`attribute vec3 cm;uniform float uAct[${ni.N*2}];varying vec3 vB;varying float vSash,vEye,vAct;`+b.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Cl[t]||.9)).toFixed(4)+";vEye=step(sway,.01)*step("+(Cl[t]?".036":".055")+",q.z)*step("+(Cl[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),P=new Le(l,S);P.frustumCulled=!1,r.add(P);let M={color:new re(1,1,1)},x=new qs(Dd);r.add(x.mesh),x.mesh.visible=!1;let C=new re,N=Ph.create({},s),D=$s.create(Bv[t]||{},s),R=Pl.create(zv[t],as.get(t,"wear")),w=ni.create(),I=Gn.create(Fv[t],s),F=Qr.create(Nv[t],s),B=D.st.len||1;$s.stand(D,0),$s.go(D);let U=0,k=2,V="",W=0,L={k:0},G=new rt,y=_=>n.bone(_,G).toArray(),A=(_,z,O)=>zd.joints({q:_,yaw:z,lo:_.lo,bank:-(O||0)},[0,0,0]);function E(_,z,O,Y){let q=Jr(z,_.hiL.map((j,nt)=>(j+_.hiR[nt])/2*s)),J={dt:0,wind:O.wind,lid:O.lid,blink:O.blink,smile:O.smile},Z=z;for(let j=0;j<(Y?2:1);j++){n.set(_,Z,J);let nt=y("leftUpperLeg"),$=y("rightUpperLeg");if(Z=Z.map((tt,st)=>tt+q[st]-(nt[st]+$[st])/2),Y)for(let[tt,st]of Nd){let ut=y(st+"UpperArm"),at=y(st+"LowerArm"),xt=y(st+"Hand"),pt=q.map((Dt,Xt)=>Dt-(nt[Xt]+$[Xt])/2),yt=Jr(ut,pt),Pt=jr(_["el"+tt],_["sh"+tt]),[Ot,K]=Uv(yt,Y[tt],Il(jr(at,ut)),Il(jr(xt,at)),Pt);_["el"+tt]=Jr(_["sh"+tt],Ot,.25),_["fd"+tt]=K}}return n.set(_,Z,O),Z}{let _=[0,1].map(z=>{let O=Gn.create({},s);for(let nt=0;nt<90;nt++)Gn.step(O,{v:9,lean:z},.05);let Y=Gn.body(O,Gn.pose(O),{unit:1,at:[0,0,0]});E(Y,[0,0,0],{dt:0});let q=y("leftUpperArm"),J=y("rightUpperArm"),Z=y("leftLowerArm"),j=y("leftHand");return{sh:[(q[0]-J[0])/2/s,((q[1]+J[1])/2-Gn.GEOM.bb)/s,(q[2]+J[2])/2/s],ua:Il(jr(Z,q))/s,fa:Il(jr(j,Z))/s}});Gn.tune(I,_[0].sh,_[1].sh,_[0].ua,_[0].fa)}return{id:t,root:r,look:a,bikeMat:M,body:e,act:w.act,bike:I,run:D,get hit(){return V},get stroke(){return F.ph},head:()=>n.bone("head"),bone:_=>n.bone(_),set(_,z,O){V="";let Y=_.yaw,q=Math.sin(Y),J=Math.cos(Y),Z=[_.x,_.y,_.z];U+=((_.air?1:0)-U)*(1-Math.exp(-O/.07)),(k-=O)<-.14&&(k=2+Math.random()*3);let j={dt:O,wind:[0,0,0],blink:k<0?1:0,lid:k<0?1:0,smile:_.joy?.7:.15,mouth:0,ef:0};if(x.mesh.visible=_.mode==="bike",_.mode==="bike"){let nt=Math.tan(tr(_.tilt||0,-1,1)),$=!_.coast&&!_.air&&!_.dash&&nt>(L.k>.5?.04:.08)&&_.v<9&&_.v>.8?1:0;L.k=$,Gn.step(I,{v:_.v,lean:_.dash?1:0,stand:$,coast:_.coast,air:_.air},O);let tt=Gn.pose(I),st={yaw:Y,bank:_.bank||0,slope:nt},ut=Gn.body(I,tt,{unit:1,at:[0,0,0],...st}),at=Gn.parts(I,{at:Z,...st});j.wind=[-q*_.v*.035,.012*_.v,-J*_.v*.035],E(ut,Z,j,{L:Jr(Z,ut.wrL,s),R:Jr(Z,ut.wrR,s)}),ni.rest(w,O);let xt=M.color.getRGB(C,We).toArray(),pt=a.uInk.value.toArray();x.begin(),Bd(x,at,0,xt,pt.map((yt,Pt)=>Dl(yt,xt[Pt],.45))),x.end()}else if(_.mode==="swim"){let nt=Math.sin(z*1.7)*.05;_.dash&&!F.one&&F.push<.6&&Qr.pull(F),Qr.step(F,{v:_.v,under:_.surf?0:1,push:_.dash?1:tr(_.v/3.4,0,.85)},O);let $=Ih(F.sp),tt=Qr.body(F,Qr.pose(F,{}),{unit:1,at:[0,0,0],yaw:Y,pitch:_.pitch||0,bank:_.bank||0});F.hit&&_.surf&&(V=F.hit),j.wind=[-q*_.v*.05+J*nt,.07*(1-$)-(_.vy||0)*.05,-J*_.v*.05-q*nt],E(tt,Z,j),ni.rest(w,O)}else{let nt=_.v,$=Ih((nt-1.9)/.9),tt=O?(nt-W)/O:0;W=nt,Ph.step(N,Math.min(nt,2.4),O,_.slope||0),D.st.len=B*Hv(Math.max(nt,2.2)),$s.step(D,{v:Math.max(nt,2.2),a:tr(_.acc==null?tt:_.acc,-5,5),slope:_.slope||0},O),!_.air&&nt>.4&&(V=nt>2.2?D.hit:N.hit);let st=$<1?A(Ph.pose(N,Math.sin(z*1.7)*.4),Y):null;if($>0){let xt=$s.pose(D,{dig:tr((nt-4.5)/3.5,0,.55)});_.air&&(D.load=0),Pl.body(R,D,xt,O);let pt=A(xt,Y,_.bank);st=st?Lh(st,pt,$):pt}let ut=tr(1-nt/.5,0,1);ut>0&&(st=Lh(st,Ov(t,Y,Math.sin(z*1.7),z),ut)),U>.01&&(st=Lh(st,A(Fd(_.vy||0,z),Y),Ih(U))),_.air||$<=0?ni.rest(w,O):ni.step(w,D,O,{acc:_.acc||0,slope:_.slope||0});let at=D.v;D.v=nt/s,Pl.soft(R,D,st,Y,O),D.v=at,Nd.forEach(([xt],pt)=>{let yt=w.act[xt],Pt=R.mu,Ot=Pl.P.bulge;Pt[pt*4][0]=Ot[0]*yt[1]*c.muL,Pt[pt*4+1][0]=Ot[1]*yt[2]*c.muL,Pt[pt*4+2][0]=Ot[2]*yt[3]*c.muL,Pt[pt*4+3][0]=.006*yt[8]*c.muU}),j.weight=R,n.set(st,Z,j)}o.set(w.act.L,0),o.set(w.act.R,ni.N)}}}var ki=(i,t,e)=>Math.max(t,Math.min(e,i));function er(i,t,e,n,s,r){let o=Math.round((e-i)/s)+1,a=Math.round((n-t)/s)+1,c=new Float32Array(o*a);for(let d=0;d<a;d++)for(let h=0;h<o;h++)c[d*o+h]=r(i+h*s,t+d*s);let l=(d,h)=>{let p=ki((d-i)/s,0,o-1.001),g=ki((h-t)/s,0,a-1.001),T=p|0,v=g|0,f=p-T,m=g-v,b=v*o+T,S=c[b],P=c[b+1],M=c[b+o],x=c[b+o+1];return f+m<1?S+(P-S)*f+(M-S)*m:x+(M-x)*(1-f)+(P-x)*(1-m)},u={x0:i,z0:t,step:s,nx:o,nz:a,h:c,at:l};return l.field=u,u}function nr(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,a,c,l)=>{let u=t.seen=(t.seen||0)+1;for(let d=Math.floor((o-c)/8);d<=Math.floor((o+c)/8);d++)for(let h=Math.floor((a-c)/8);h<=Math.floor((a+c)/8);h++)for(let p of t.grid.get(d+","+h)||[])p.seen!==u&&(p.seen=u,l(p))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let c=Math.floor((o.x-a)/8);c<=Math.floor((o.x+a)/8);c++)for(let l=Math.floor((o.z-a)/8);l<=Math.floor((o.z+a)/8);l++){let u=c+","+l;t.grid.has(u)||t.grid.set(u,[]),t.grid.get(u).push(o)}return t.solids.push(o),o};let n=(o,a,c)=>{let l=a-o.x,u=c-o.z;return[l*o.c-u*o.s,l*o.s+u*o.c]},s=(o,a,c)=>[o.x+a*o.c+c*o.s,o.z-a*o.s+c*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*ki((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,c,l)=>{let u=t.at(o,a),d=null;return e(o,a,.1,h=>{let p;if(h.r){if(Math.hypot(o-h.x,a-h.z)>h.r)return;p=h.y1}else{let[g,T]=n(h,o,a);if(Math.abs(g)>h.hx||Math.abs(T)>h.hz)return;p=r(h,T)}p>u&&p<=c+(l??.42)&&(u=p,d=h)}),t.on=d,u},t.push=(o,a,c,l)=>{let u=null,d=o.y+(l??.42),h=o.y+c;for(let p=0;p<2;p++)e(o.x,o.z,a+.1,g=>{if(g.r){if(g.y1<=d||g.y0>=h)return;let C=o.x-g.x,N=o.z-g.z,D=Math.hypot(C,N)||1e-4,R=g.r+a-D;R>0&&(o.x+=C/D*R,o.z+=N/D*R,u=[C/D,N/D]);return}let[T,v]=n(g,o.x,o.z);if(r(g,v)<=d||g.y0>=h)return;let f=ki(T,-g.hx,g.hx),m=ki(v,-g.hz,g.hz),b=T-f,S=v-m,P=Math.hypot(b,S);if(P>=a)return;if(P<1e-5){let C=g.hx-Math.abs(T),N=g.hz-Math.abs(v);C<N?(b=Math.sign(T)||1,S=0,P=-C):(b=0,S=Math.sign(v)||1,P=-N)}else b/=P,S/=P;let[M,x]=s(g,T+b*(a-P),v+S*(a-P));o.x=M,o.z=x,u=[b*g.c+S*g.s,-b*g.s+S*g.c]});return u},t.clear=(o,a)=>{for(let l=2;l<=18;l++){let u=l/18,d=o[0]+(a[0]-o[0])*u,h=o[1]+(a[1]-o[1])*u,p=o[2]+(a[2]-o[2])*u,g=h<t.at(d,p)+.2;if(g||e(d,p,.25,T=>{if(!(T.thin||g)&&!(h<T.y0||h>T.y1+Math.max(0,T.slope||0)))if(T.r)Math.hypot(d-T.x,p-T.z)<T.r+.2&&(g=!0);else{let[v,f]=n(T,d,p);Math.abs(v)<T.hx+.2&&Math.abs(f)<T.hz+.2&&(g=!0)}}),g)return Math.max(.12,(l-1.4)/18)}return 1},t.box=(o,a,c,l,u,d,h,p)=>{let g=(h||0)/2,T=Object.assign({hx:l,hy:u,hz:d,c:[o,a+u,c],rot:[0,Math.sin(g),0,Math.cos(g)],fric:.5,bounce:.1,R:Math.hypot(l,u,d)},p);return T.mass==null&&(T.mass=T.cone?3.2*l*l*u/.0144:l*u*d*8*24),T.home={c:T.c.slice(),rot:T.rot.slice()},t.props.push(T),T},t.ball=(o,a,c,l,u)=>{let d=Object.assign({r:l,c:[o,a+l,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:l},u);return d.mass==null&&(d.mass=4*Math.PI*l*l*1.2),d.home={c:d.c.slice(),rot:d.rot.slice()},t.props.push(d),d},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,c,l,u]=o.rot;return[[1-2*(c*c+l*l),2*(a*c+l*u),2*(a*l-c*u)],[2*(a*c-l*u),1-2*(a*a+l*l),2*(c*l+a*u)],[2*(a*l+c*u),2*(c*l-a*u),1-2*(a*a+c*c)],o.c]},t}function kd(i,t){let e=i.length,n=i[0].length,s=[],r=(u,d,h,p,g)=>.5*(2*d+(h-u)*g+(2*u-5*d+4*h-p)*g*g+(3*d-u-3*h+p)*g*g*g),o=u=>t?i[(u+e)%e]:i[ki(u,0,e-1)],a=0;for(let u=0;u<(t?e:e-1);u++)for(let d=0;d<16;d++){let h=[];for(let p=0;p<n;p++)h.push(r(o(u-1)[p],o(u)[p],o(u+1)[p],o(u+2)[p],d/16));s.push(h)}return s.push(o(t?0:e-1).slice()),s.forEach((u,d)=>{d&&(a+=Math.hypot(u[0]-s[d-1][0],u[1]-s[d-1][1])),u.s=a}),{S:s,L:a,at:u=>{u=ki(u,0,a);let d=0,h=s.length-1;for(;h-d>1;){let T=d+h>>1;s[T].s<=u?d=T:h=T}let p=(u-s[d].s)/(s[h].s-s[d].s||1),g=s[d].map((T,v)=>T+(s[h][v]-T)*p);return g.yaw=Math.atan2(s[h][0]-s[d][0],s[h][1]-s[d][1]),g},near:(u,d)=>{let h=1e9,p=0,g=null;for(let T=1;T<s.length;T++){let v=s[T-1],f=s[T],m=f[0]-v[0],b=f[1]-v[1],S=m*m+b*b||1,P=ki(((u-v[0])*m+(d-v[1])*b)/S,0,1),M=(u-v[0]-m*P)**2+(d-v[1]-b*P)**2;M<h&&(h=M,p=v.s+(f.s-v.s)*P,g=v.map((x,C)=>x+(f[C]-x)*P))}return{d:Math.sqrt(h),s:p,p:g}}}}var Bh=8,Zr=26,un=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Bl(i,t,e){e=e||[];let n=new Map;i.forEach((h,p)=>{h.P=kd(h.pts),h.P.S.forEach(g=>{g[2]=h.h?h.h(g[0],g[1]):t(g[0],g[1])});for(let g=1;g<h.P.S.length;g++){let T=h.P.S[g-1],v=h.P.S[g],f=m=>Math.floor(m/Bh);for(let m=f(Math.min(T[0],v[0])-Zr);m<=f(Math.max(T[0],v[0])+Zr);m++)for(let b=f(Math.min(T[1],v[1])-Zr);b<=f(Math.max(T[1],v[1])+Zr);b++){let S=m*4096+b;n.has(S)||n.set(S,[]),n.get(S).push(p,g)}}});for(let h of e)h.h==null&&(h.h=t(h.x,h.z));let s=(h,p,g)=>h.r?Math.max(0,Math.hypot(p-h.x,g-h.z)-h.r):Math.hypot(Math.max(0,Math.abs(p-h.x)-h.hx),Math.max(0,Math.abs(g-h.z)-h.hz));function r(h,p){let g=n.get(Math.floor(h/Bh)*4096+Math.floor(p/Bh)),T=new Map;if(!g)return[];for(let v=0;v<g.length;v+=2){let f=i[g[v]].P.S,m=f[g[v+1]-1],b=f[g[v+1]],S=b[0]-m[0],P=b[1]-m[1],M=S*S+P*P||1,x=Math.max(0,Math.min(1,((h-m[0])*S+(p-m[1])*P)/M)),C=Math.hypot(h-m[0]-S*x,p-m[1]-P*x),N=T.get(g[v]);(!N||C<N.d)&&T.set(g[v],{r:i[g[v]],d:C,s:m.s+(b.s-m.s)*x,h:m[2]+(b[2]-m[2])*x})}return[...T.values()]}function o(h,p){let g={d:99,r:null};for(let T of r(h,p))T.d-T.r.w<g.d&&(g={d:T.d-T.r.w,r:T.r,s:T.s,h:T.h});return g}function a(h,p,g,T,v){let f=0,m=0,b=99,S=(P,M)=>{let x=1/(P+.5)**3;f+=x,m+=x*M,b=Math.min(b,P)};for(let P of r(h,p))S(Math.max(0,P.d-P.r.w),P.h);for(let P of e){let M=s(P,h,p);M<Zr&&S(M,P.h)}return f?m/f+(g-m/f)*un((b-T)/v):g}let c=(h,p)=>e.reduce((g,T)=>Math.min(g,s(T,h,p)),99),l=null;function u(){l=[],i.forEach((h,p)=>{if(h.rail)return;let g=Math.max(1,Math.round(h.P.L/7)),T=null;for(let v=0;v<=g;v++){let f=h.P.at(h.P.L*v/g),m={x:f[0],y:f[2],z:f[1],n:p,e:[]};T&&(m.e.push(T),T.e.push(m)),l.push(m),T=m}});for(let h=0;h<l.length;h++)for(let p=h+1;p<l.length;p++)l[h].n!==l[p].n&&Math.hypot(l[h].x-l[p].x,l[h].z-l[p].z)<5&&(l[h].e.push(l[p]),l[p].e.push(l[h]))}function d(h,p){l||u();let g=P=>l.reduce((M,x)=>Math.hypot(x.x-P[0],x.z-P[1])<Math.hypot(M.x-P[0],M.z-P[1])?x:M),T=g(h),v=g(p),f=new Map([[T,0]]),m=new Map,b=new Set([T]);for(;b.size;){let P=null;for(let M of b)(!P||f.get(M)<f.get(P))&&(P=M);if(b.delete(P),P===v)break;for(let M of P.e){let x=f.get(P)+Math.hypot(M.x-P.x,M.z-P.z);(!f.has(M)||x<f.get(M)-1e-6)&&(f.set(M,x),m.set(M,P),b.add(M))}}let S=[];for(let P=v;P;P=m.get(P))S.unshift([P.x,P.y,P.z]);return f.has(v)?S:null}return{roads:i,pads:e,around:r,near:o,ground:a,pad:c,way:d,by:h=>i.find(p=>p.id===h).P}}var $r=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function ir(){let i=[],t=(n,s)=>{let r=[],o=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let c of[-1,-.33,.33,1])for(let l of[-1,-.33,.33,1]){let u=c*(n.hx+s),d=l*(n.hz+s);r.push([n.x+u*o+d*a,n.z-u*a+d*o])}return r},e=(n,[s,r],o)=>{let a=s-n.x,c=r-n.z,l=Math.cos(n.yaw),u=Math.sin(n.yaw);return Math.abs(a*l-c*u)<n.hx+o&&Math.abs(a*u+c*l)<n.hz+o};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),o=t(n,0);return!i.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(c=>e(a,c,s))||t(a,0).some(c=>e(n,c,s))))},at:(n,s,r)=>i.some(o=>e(o,[n,s],r||0))}}function to(i,t,e,n,s,r,o){o=o||{};let[a,c,l,u]=e,d=t.at,h=o.up==null?.03:o.up,p=(g,T)=>{let v=0;for(;v<g;){let f=o.max||3;for(;f>1;f--){if(v+f>g)continue;let M=T(v),x=T(v+f),C=!0;for(let N=1;N<f*2&&C;N++){let D=N/(f*2),R=M[0]+(x[0]-M[0])*D,w=M[1]+(x[1]-M[1])*D;(Math.abs(d(R,w)-(d(...M)+(d(...x)-d(...M))*D))>.05||!r(R,w,d(R,w)))&&(C=!1)}if(C)break}let m=T(v),b=T(v+f),S=[(m[0]+b[0])/2,(m[1]+b[1])/2],P=r(S[0],S[1],d(S[0],S[1]));P&&(f>1||r(...m,d(...m))&&r(...b,d(...b)))&&i.line([m[0],d(...m)+h,m[1]],[b[0],d(...b)+h,b[1]],P,o.g,o.w),v+=f}};if(!o.only||o.only==="x")for(let g=c;g<=u+.01;g+=n)p(Math.round((l-a)/s),T=>[a+T*s,g]);if(!o.only||o.only==="z")for(let g=a;g<=l+.01;g+=o.gapZ||n)p(Math.round((u-c)/s),T=>[g,c+T*s])}function sr(i,t,e,n){let s=i.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(n&&(i.fc=n(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),i.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));i.fc=s}function Fl(i,t,e,n,s){let r=t.P.L,o=Math.ceil(r/n),a=4,c=(u,d)=>{let h=$r(t.P,r*u/o,t.w*(d/a*2-1));return[h.x,e(h.x,h.z)+s,h.z]},l=Array.from({length:a+1},(u,d)=>c(0,d));for(let u=1;u<=o;u++){let d=Array.from({length:a+1},(h,p)=>c(u,p));for(let h=0;h<a;h++)i.quad(l[h],d[h],d[h+1],l[h+1]);l=d}for(let u of t.P.close?[]:[0,r]){let d=t.P.at(u),h=Math.max(2,Math.ceil(t.w/n)),p=(g,T)=>{let v=t.w*g/h,f=T*Math.PI/8,m=d[0]+Math.cos(f)*v,b=d[1]+Math.sin(f)*v;return[m,e(m,b)+s,b]};for(let g=0;g<h;g++)for(let T=0;T<16;T++)i.quad(p(g,T),p(g,T+1),p(g+1,T+1),p(g+1,T))}}function Hd(i,t,e,n,s){let{nx:r,nz:o,h:a}=t;for(let c=0;c<o-1;c++)for(let l=0;l<r-1;l++){let u=t.x0+l*t.step,d=t.z0+c*t.step,h=a[c*r+l],p=a[c*r+l+1],g=a[(c+1)*r+l],T=a[(c+1)*r+l+1],v=[[[u,h,d],[u,g,d+t.step],[u+t.step,p,d]],[[u+t.step,p,d],[u,g,d+t.step],[u+t.step,T,d+t.step]]];for(let f of v){let m=Math.min(f[0][1],f[1][1],f[2][1]),b=Math.max(f[0][1],f[1][1],f[2][1]);for(let S=Math.ceil(m/e);S*e<b;S++){let P=S*e+1e-4,M=[];for(let x=0;x<3;x++){let C=f[x],N=f[(x+1)%3];if(C[1]<P!=N[1]<P){let D=(P-C[1])/(N[1]-C[1]);M.push([C[0]+(N[0]-C[0])*D,P+.05,C[2]+(N[2]-C[2])*D])}}if(M.length===2){let x=n(M[0][0],M[0][2],P,S);x&&i.line(M[0],M[1],x,0,S%5===0?s||1.3:.8)}}}}}var xi=Math.PI*2,$t=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(o,a,c)=>[i+o*s+c*r,t+a,e-o*r+c*s]},Hi=(i,t,e,n,s,r)=>{let o=$t(i,t,e,n),a=Math.cos(s),c=Math.sin(s),l=Math.cos(r||0),u=Math.sin(r||0);return(d,h,p)=>{let g=d*a-h*c,T=d*c+h*a;return o(g,T*l-p*u,T*u+p*l)}},vi=(i,t,e,n,s)=>{let r=$t(t,e,n,s);return(o,a,c)=>i(...r(o,a,c))};function ve(i,t,e,n,s,r,o,a,c,l,u){let d=r/2,h=a/2,p=[[-d,0,-h],[d,0,-h],[d,0,h],[-d,0,h],[-d,o,-h],[d,o,-h],[d,o,h],[-d,o,h]].map(([T,v,f])=>t(e+T,n+v,s+f)),g=i.fc;c&&!g&&(i.fc=c);for(let T of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(p[T[0]],p[T[1]],p[T[2]],p[T[3]],l);if(i.fc=g,c)for(let[T,v]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(p[T],p[v],c,l,u);return p}function fe(i,t,e,n,s,r,o,a,c,l,u){u=u||{};let d=(p,g,T)=>{let v=(T/c+(u.turn||0))*xi;return t(e+Math.sin(v)*p,n+g,s+Math.cos(v)*p)},h=i.fc;l&&!h&&(i.fc=l);for(let p=0;p<c;p++){let g=d(r,0,p),T=d(r,0,p+1),v=d(o,a,p+1),f=d(o,a,p);u.open||i.quad(g,T,v,f,u.g),l&&(r>.05&&!u.nobase&&i.line(g,T,l,u.g,u.w),o>.05&&i.line(f,v,l,u.g,u.w),p%(u.skip||1)||i.line(g,f,l,u.g,u.w))}i.fc=h}var yi=(i,t,e,n,s,r,o)=>i.poly(Array.from({length:n},(a,c)=>t(Math.cos(c/n*xi)*e,Math.sin(c/n*xi)*e)),s,!0,r,o),rr=(i,t,e,n,s)=>(r,o)=>i.poly(r.map(a=>t(...a)),e,o,n,s);function _i(i,t,e,n,s,r){let{w:o,d:a,fl:c,kind:l,g:u}=n,d=n.lift||0,h=c*2.7+.5+d,p=rr(i,e,s.ink),g=n.pane||(()=>r()<.3?0:u);ve(i,e,0,0,0,o,h,a,s.ink);let T=(v,f,m)=>{let b=Math.max(1,Math.round(f/(l===3?2.3:2.7)));for(let S=0;S<c;S++)if(!(m&&l===1&&!S))for(let P=0;P<b;P++){if(r()<(l>1?.06:.22))continue;let M=-f/2+(P+.5)*f/b,x=d+1.05+S*2.7,C=l===3?.8:.5,N=l===3?1.25:1.05,D=g(),R=D==="off"?s.dim:s.lamp,w=D==="off"?0:D;i.poly([v(M-C,x),v(M+C,x),v(M+C,x+N),v(M-C,x+N)],R,!0,w,1.05),t.line(v(M,x),v(M,x+N),R,w,.8),l!==3&&t.line(v(M-C,x+N*.5),v(M+C,x+N*.5),R,w,.6)}};if(T((v,f)=>e(v,f,a/2+.03),o,1),T((v,f)=>e(v,f,-a/2-.03),o),T((v,f)=>e(o/2+.03,f,v),a),T((v,f)=>e(-o/2-.03,f,v),a),l<2){let f=h+1.4+(n.rise==null?r():n.rise),m=[[-o/2-.5,h,-a/2-.5],[o/2+.5,h,-a/2-.5],[o/2+.5,h,a/2+.5],[-o/2-.5,h,a/2+.5],[-o/2-.5,f,0],[o/2+.5,f,0]].map(S=>e(...S));i.fc=n.roof||s.dim,i.quad(m[0],m[1],m[5],m[4]).quad(m[3],m[2],m[5],m[4]).tri(m[0],m[3],m[4]).tri(m[1],m[2],m[5]),i.fc=null,i.poly([m[0],m[1],m[2],m[3]],s.ink,!0).line(m[4],m[5],s.ink,0,1.3);for(let[S,P]of[[0,4],[3,4],[1,5],[2,5]])i.line(m[S],m[P],s.ink);let b=Math.round(o/1.1);for(let[S,P]of[[3,2],[0,1]])for(let M=1;M<b;M++)t.line(m[S].map((x,C)=>x+(m[P][C]-x)*M/b),m[4].map((x,C)=>x+(m[5][C]-x)*M/b),s.dim,0,.8)}else if(ve(i,e,0,h,0,o+.3,.6,a+.3,s.ink),l===2){fe(i,e,o*.2,h+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let v=1;v<c;v++){let f=d+v*2.7+.35,m=a/2,b=a/2+.9;i.fc=s.ink,i.quad(e(-o/2,f,m),e(o/2,f,m),e(o/2,f,b),e(-o/2,f,b)),i.fc=null,p([[-o/2,f,m],[-o/2,f,b],[o/2,f,b],[o/2,f,m]]),p([[-o/2,f,b],[-o/2,f+.95,b],[o/2,f+.95,b],[o/2,f,b]]);let S=Math.round(o/.5);for(let P=1;P<S;P++)t.line(e(-o/2+P*o/S,f,b),e(-o/2+P*o/S,f+.95,b),s.dim,0,.7)}}else ve(i,e,-o*.2,h+.6,0,o*.3,2.2,a*.4,s.dim),p([[o*.3,h+.6,0],[o*.3,h+6,0]]);if(l===1){let v=d+2.6,f=[-o/2,v,a/2],m=[o/2,v,a/2],b=[o/2,v-.5,a/2+1.3],S=[-o/2,v-.5,a/2+1.3];i.fc=s.warm,i.quad(e(...f),e(...m),e(...b),e(...S)),i.fc=null,rr(i,e,s.warm,u,1.2)([f,m,b,S],!0);for(let P=1;P<9;P++)t.line(e(-o/2+o*P/9,v,a/2),e(-o/2+o*P/9,v-.5,a/2+1.3),s.warm,u);rr(i,e,s.lamp,u,1.3)([[-o*.34,v+.2,a/2+.1],[o*.34,v+.2,a/2+.1],[o*.34,v+.95,a/2+.1],[-o*.34,v+.95,a/2+.1]],!0),rr(i,e,s.lamp,u)([[-o*.42,d+.5,a/2+.04],[o*.18,d+.5,a/2+.04],[o*.18,d+2,a/2+.04],[-o*.42,d+2,a/2+.04]],!0)}return p([[o*.3-.45,d,a/2+.04],[o*.3-.45,d+2,a/2+.04],[o*.3+.45,d+2,a/2+.04],[o*.3+.45,d,a/2+.04]]),h}function Nl(i,t,e,n,s){for(let r of[-1.7,1.7])fe(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});ve(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),ve(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function Ul(i,t,e,n,s,r){rr(i,e,n.ink)([[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]]),ve(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5);for(let o of[-.35,.35])i.line(e(-1.6+o,4.7,0),e(-1.6+o*5.4,.1,0),n.lamp,s,.6);if(r)for(let[o,a]of[[2.1,i],[1.1,t]])a.poly(Array.from({length:14},(c,l)=>r(e(-1.6+Math.cos(l/14*xi)*o,0,Math.sin(l/14*xi)*o))),n.lamp,!0,s,.9)}function Gd(i,t,e,n,s){fe(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1}),fe(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),fe(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function Fh(i,t,e,n){fe(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1});for(let s=0;s<3;s++)fe(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function Vd(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=l=>r.map(([u,d])=>e(l*(d>1.2?.7:.85),d,u)),a=o(1),c=o(-1);i.fc=n;for(let l=0;l<r.length;l++){let u=(l+1)%r.length;i.quad(a[l],a[u],c[u],c[l]),i.line(a[l],c[l],n)}for(let l of[a,c]){i.poly(l,n,!0);for(let u=1;u<7;u++)i.tri(l[0],l[u],l[u+1])}i.fc=null;for(let l of[.87,-.87])for(let u of[-1.3,1.3])yi(t,(d,h)=>e(l,.34+h,u+d),.34,10,s.ink)}function Nh(i,t,e){ve(i,t,0,.4,0,1.7,.06,.45,e),ve(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function Xd(i,t,e,n){ve(i,e,0,0,0,1,1.85,.7,n.ink),rr(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function Wd(i,t,e,n){let s=l=>2.6*(1-l/e)**.8+.35,o=l=>e*.86*(1-(1-l/7)**1.25),a=(l,u)=>{let d=s(o(l));return t([-d,d,d,-d][u],o(l),[-d,-d,d,d][u])};for(let l=0;l<7;l++)for(let u=0;u<4;u++){let d=a(l,u),h=a(l+1,u),p=a(l,(u+1)%4),g=a(l+1,(u+1)%4);i.line(d,h,n,0,1.2).line(h,g,n).line(d,g,n,0,.7).line(p,h,n,0,.7)}for(let l=0;l<4;l++)i.line(a(7,l),t(0,e,0),n);let c=[];for(let[l,u]of[[.7,4.2],[.82,3.4]])for(let d of[1,-1]){let h=t(d*u,e*l,0);i.line(t(d*.4,e*l+.7,0),h,n).line(t(d*.6,e*l-.1,0),h,n),c.push(t(d*u,e*l-.6,0)),i.line(h,c[c.length-1],n)}return c}function ls(i,t,e,n,s,r,o,a){let c=t;for(let l=1;l<=s;l++){let u=l/s,d=[t[0]+(e[0]-t[0])*u,t[1]+(e[1]-t[1])*u-n*4*u*(1-u),t[2]+(e[2]-t[2])*u];i.line(c,d,r,o,a),c=d}}function zl(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=u=>r.map(([d,h,p])=>t(u*h*e,p*e,d*e)),a=o(1),c=o(-1),l=r.map(([u,d])=>t(0,(.05+(u>2.5?.5:0))*e,u*e*.92));i.fc=n.ink;for(let u=0;u<4;u++)i.quad(a[u],a[u+1],l[u+1],l[u],s).quad(c[u],c[u+1],l[u+1],l[u],s).quad(a[u],a[u+1],c[u+1],c[u],s);i.fc=null;for(let u of[a,c,l])i.poly(u,n.ink,!1,s,1.1);for(let u=0;u<4;u++)i.line(a[u],l[u],n.ink,s).line(c[u],l[u],n.ink,s);i.line(a[0],c[0],n.ink,s),ve(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),l[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function Yd(i,t,e,n,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)i.line(t((r-e/2)*n,0,(o-e/2)*n),t((r-e/2)*n,e*n,(o-e/2)*n),s,0,1.2),o&&(i.line(t(-e/2*n,o*n,(r-e/2)*n),t(e/2*n,o*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,o*n,-e/2*n),t((r-e/2)*n,o*n,e/2*n),s,0,1.2))}function qd(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);ve(i,t,s,.46,0,.5,.05,.2,e)}}function Qd(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=e,i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function Ol(i,t,e,n,s){let c=(l,u)=>[[-8.4,l,u],[8.4,l,u]];for(let l of[-1.35,1.35]){for(let u of[.6,1.5,2.5,3.1])i(t(...c(u,l)[0]),t(...c(u,l)[1]),e,u===3.1||u===.6?1.5:.9,0);for(let u=0;u<=8;u++){let d=-8.4+u*8.4/4;i(t(d,u%8?1.5:.6,l),t(d,u%8?2.5:3.1,l),u%8?n:e,1.2,u%8?s:0)}for(let u of[-4.2,4.2])i(t(u-.6,.6,l),t(u-.6,2.6,l),e,1,0),i(t(u+.6,.6,l),t(u+.6,2.6,l),e,1,0);for(let u of[-6,6])for(let d=0;d<10;d++)i(t(u+Math.cos(d/10*xi)*.42,.42+Math.sin(d/10*xi)*.42,l),t(u+Math.cos((d+1)/10*xi)*.42,.42+Math.sin((d+1)/10*xi)*.42,l),e,.9,0)}for(let l of[-8.4,8.4])for(let u of[.6,1.4,2.6,3.1])i(t(l,u,-1.35),t(l,u,1.35),e,1.2,0)}var Vv={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},Gi=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],jd=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Xv=i=>{if(i<=Gi[0][0])return Gi[0][1];for(let t=1;t<Gi.length;t++)if(i<Gi[t][0]){let[e,n]=Gi[t-1],[s,r]=Gi[t];return n+(r-n)*(i-e)/(s-e)}return Gi[Gi.length-1][1]},Jd=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=Xv(t+n*7)/5;return e+jd(i,t,-150,18,15,44)+jd(i,t,246,268,6,24)},An=[-176,-76,276],kl=i=>240+52*Math.exp(-(((i-246)/32)**2)),fn=222,$e=2.2,Wv=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function zh(i){let t=Object.fromEntries(Object.entries(Vv[i?"dawn":"night"]).map(([y,A])=>[y,typeof A=="string"?js(A):A])),e=Js(11),n=new Ze,s=new Ze,r=!!i,o=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],a=Bl([...Wv.map(([y,A,E])=>({id:y,w:A,pts:E})),{id:"rail",rail:1,w:2.4,pts:[[-184,fn],[50,fn],[284,fn]],h:()=>$e}],Jd,o),c=a.by("main"),l=y=>o.find(A=>A.id===y),u=(y,A)=>Math.sin(y*.07+1.3)*Math.cos(A*.055)*1.1+Math.sin(y*.023-A*.031)*1.6,d=(y,A)=>15*un((Math.max(-150-y,y-252,-48-A)-4)/44),h=er(-200,-100,300,305,2.5,(y,A)=>{let E=kl(y),_=un((A-E+12)/18),z=a.ground(y,A,Jd(y,A)+u(y,A)*(1-_)+d(y,A),2.6,15);return z+(-1.4-z)*(A>E-12?_:0)}),p=h.at,g=nr({g:9.8,drag:.02,at:p}),T=ir(),v=(y,A,E,_)=>g.solid(Object.assign({yaw:0,y0:A,y1:E},y,_?{thin:1}:{})),f=(y,A)=>A>196?3:y>70?2:1,m=(y,A,E)=>[y,A??p(y,E),E],b=(y,A,E,_)=>$t(y,p(y,A)+(_||0),A,E),S=(y,A,E)=>{let _=$r(y,A,E);return _.y=p(_.x,_.z),_};sr(n,h,(y,A)=>p(y,A)>-1.3||A<kl(y)+14,(y,A,E)=>a.near(y,A).d<-1?t.road:E<1.5?t.sand:a.pad(y,A)<1?t.dim:t.leaf),to(n,h,[-200,-100,300,300],10,5,(y,A,E)=>E<-.6||a.near(y,A).d<1.6||a.pad(y,A)<.5?null:t.dim,{max:2});for(let y=0;y<40;y++)for(let A=0;A<14;A++){let E=-260+y*16,_=236+A*16;_<kl(E)-4||(n.line([E,0,_],[E+16,0,_],t.sea,7,.8),A<13&&n.line([E,0,_],[E,0,_+16],t.sea,7,.6))}let P=(y,A,E)=>a.around(y,A).every(_=>_.r===E||_.d>_.r.w-.1);n.fc=t.road;for(let y of a.roads)y.rail||Fl(n,y,p,2,.03);n.fc=null;for(let y of a.roads){if(y.rail)continue;let A=y.P.L,E=3;for(let _ of[1,-1])for(let z=0;z<A-.1;z+=E){let O=S(y.P,z,y.w*_),Y=S(y.P,Math.min(A,z+E),y.w*_);P((O.x+Y.x)/2,(O.z+Y.z)/2,y)&&n.line([O.x,O.y+.05,O.z],[Y.x,Y.y+.05,Y.z],t.road,0,1.2)}if(y.w>=2.6)for(let _=1;_<A-2;_+=5){let z=S(y.P,_,0),O=S(y.P,_+2.4,0);P(z.x,z.z,y)&&P(O.x,O.z,y)&&n.line([z.x,z.y+.05,z.z],[O.x,O.y+.05,O.z],t.road,0,1)}}let M=(y,A)=>{for(let E=0;E<6;E++){let _=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([z,O])=>{let Y=S(a.by(y),A+z,-2.7+E*.98+O);return[Y.x,Y.y+.06,Y.z]});n.poly(_,t.road,!0,0,.9)}};for(let[y,A]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])M(y,A);for(let y of[fn-.55,fn+.55])for(let A=-184;A<284;A+=9)n.line([A,$e+.12,y],[A+9,$e+.12,y],t.ink,0,1.3);for(let y=-183;y<284;y+=1.5)s.line([y,$e+.05,fn-1],[y,$e+.05,fn+1],t.dim,0,1.1);for(let[y,A]of[[-184,1],[284,-1]]){let E=$t(y,$e,fn,0);ve(n,E,-A*5,0,0,9,7.4,9,t.ink);let _=[];for(let z=0;z<=12;z++){let O=Math.PI*z/12;_.push(E(-A*.45,2.6+Math.sin(O)*2.6,-Math.cos(O)*2.6))}n.poly([E(-A*.45,0,-2.6),..._,E(-A*.45,0,2.6)],t.lamp,!1,0,1.4),v({x:y-A*5,z:fn,hx:4.5,hz:4.5},0,$e+7.4)}let x=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[y,A]of x)for(let E of[1,-1]){let _=y+E*(A+.7),z=fn-E*3.6,O=$t(_,p(_,z),z,0);fe(n,O,0,0,0,.09,.09,3.2,5,t.ink);for(let Y of[1,-1])n.line(O(-.55,2.6-Y*.35,-E*.12),O(.55,2.6+Y*.35,-E*.12),t.lamp,0,1.8);v({x:_,z,r:.14},p(_,z)-1,p(_,z)+3.2,1)}let C=52,N=y=>{let A=Math.floor(y/C),E=y-A*C,_=A%2?-1:1,z=nt=>1-(1-nt)**2,O=146,Y=_>0?-206:306,q=_>0?306:-206,J=Math.abs(O-Y)/13.5,Z=Math.abs(q-O)/13.5,j;if(E<J)j=Y+(O-Y)*(E/J<.8?E/J*.8/.72:.8/.9+(1-.8/.9)*z((E/J-.8)/.2));else if(E<J+8)j=O;else if(E<J+8+Z){let nt=(E-J-8)/Z;j=O+(q-O)*(nt<.2?nt*nt/.36:(.04+.4*(nt-.2))/.36)}else return null;return{x:j,dir:_}};g.mover&&g.mover(y=>{let A=N(y);return A&&{x:A.x,y:$e,z:fn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let y=l("station").h,A=$t(146,y,214.6,Math.PI),E={x:146,z:226.6,hx:26,hz:1.7};_i(n,s,A,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),v({x:146,z:214.6,hx:7.5,hz:2.5},y-1,y+3.2),T.take({x:146,z:213.5,hx:9,hz:4.5}),yi(n,(z,O)=>A(z,4.1+O,2.7),.55,16,t.lamp,0,1.5),n.line(A(0,4.1,2.7),A(0,4.5,2.7),t.lamp).line(A(0,4.1,2.7),A(.28,4.1,2.7),t.lamp);let _=$t(E.x,$e-1,E.z,0);ve(n,_,0,0,0,52,1.35,3.4,t.road),n.line(_(-26,1.37,-1.2),_(26,1.37,-1.2),t.lamp,0,1.4),v(E,$e-1.5,$e+.35);for(let z of[-20,-7,7,20])fe(n,_,z,1.35,1.1,.1,.1,3,5,t.ink),v({x:146+z,z:E.z+1.1,r:.14},$e,$e+3.4,1);ve(n,_,0,4.35,.3,44,.2,3.4,t.ink);for(let z of[-13,0,13])Nh(n,vi(_,z,1.35,1,Math.PI),t.ink),v({x:146+z,z:E.z+1,hx:.85,hz:.3},$e+.3,$e+.8)}{let y=l("school"),A=y.h,E=$t(y.x-8,A,y.z,Math.PI/2);_i(n,s,E,{w:42,d:8,fl:3,kind:3,g:1},t,e),v({x:y.x-8,z:y.z,hx:21,hz:4,yaw:Math.PI/2},A-1,A+9.2),ve(n,E,0,9.2,0,5,3.4,5,t.ink),yi(n,(_,z)=>E(_,11+z,2.55),1.1,20,t.lamp,0,1.5),n.line(E(0,11,2.55),E(0,11.8,2.55),t.lamp,0,1.5).line(E(0,11,2.55),E(-.5,10.8,2.55),t.lamp,0,1.5);for(let _ of[0,1]){let z=[];for(let O=0;O<40;O++){let Y=O/40*6.2832,q=Math.cos(Y),J=Math.sin(Y);z.push([y.x+6.5+q*(5+_),A+.06,y.z+J*(5+_)+Math.sign(J)*12])}n.poly(z,t.road,!0)}for(let _ of[1,-1]){let z=$t(y.x+6.5,A,y.z+_*10,0);for(let O of[-1.6,1.6])n.line(z(O,0,0),z(O,2,0),t.ink,0,1.4).line(z(O,2,0),z(O,0,_),t.dim),v({x:y.x+6.5+O,z:y.z+_*10,r:.08},A,A+2,1);n.line(z(-1.6,2,0),z(1.6,2,0),t.ink,0,1.4)}T.take({x:y.x,z:y.z,hx:16,hz:28})}{let y=l("park"),A=$t(y.x,y.h,y.z,.5),E=(_,z,O,Y,q,J)=>{let Z=A(_,0,z);v({x:Z[0],z:Z[2],hx:O,hz:Y,yaw:.5+(J||0)},y.h-.5,y.h+q)};Yd(n,vi(A,-4.5,0,-2,.2),3,.8,t.warm),E(-4.5,-2,1.2,1.2,2.4,.2),qd(n,vi(A,3.5,0,-5,0),t.ink,t.dim);for(let _ of[1.3,5.7])for(let z of[-6,-4]){let O=A(_,0,z);v({x:O[0],z:O[2],r:.08},y.h,y.h+2,1)}Qd(n,vi(A,4,0,2,0),t.lamp),E(4,1.7,.4,.4,2.1);{let _=A(4,0,3.5);g.solid({x:_[0],z:_[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:y.h-.5,y1:y.h+.3,slope:1.7})}yi(n,(_,z)=>A(-3+_,.12,4.5+z),2,18,t.dim);for(let[_,z,O]of[[-8,3,1.9],[0,8,3.1]])Nh(n,vi(A,_,0,z,O),t.ink),E(_,z,.85,.3,.46,O);T.take({x:y.x,z:y.z,hx:9.5,hz:9.5})}let D=l("shrine"),R=(()=>{let y=[-119,56],A=[D.x+6,D.z+9],E=[];for(let _=0;_<=10;_++){let z=_/10;E.push([y[0]+(A[0]-y[0])*z,y[1]+(A[1]-y[1])*z])}return E})();{let[y,A]=[R[0],R[10]],E=Math.atan2(A[0]-y[0],A[1]-y[1]),_=Math.hypot(A[0]-y[0],A[1]-y[1]),z=Math.cos(E),O=Math.sin(E),Y=(J,Z)=>{let j=y[0]+O*J+z*Z,nt=y[1]+z*J-O*Z;return[j,p(j,nt)+.06,nt]};for(let J=3;J<_;J+=1.1)(Math.round(J/1.1)%2?s:n).line(Y(J,-1.6),Y(J,1.6),t.road,0,.9);for(let J of[-1.6,1.6])for(let Z=3;Z<_;Z+=2.5)n.line(Y(Z,J),Y(Math.min(_,Z+2.5),J),t.road);for(let J=0;J<5;J++){let Z=Y(5+J*(_-7)/4,0),j=$t(Z[0],Z[1]-.2,Z[2],E);Nl(n,j,1.25,t.warm,1);for(let nt of[-2.12,2.12]){let $=j(nt,0,0);v({x:$[0],z:$[2],r:.22},$[1]-1,$[1]+4,1)}}T.take({x:(y[0]+A[0])/2,z:(y[1]+A[1])/2,hx:3.4,hz:_/2,yaw:E});let q=$t(D.x-2,D.h,D.z-4,E+Math.PI);ve(n,q,0,0,0,7,.35,5.4,t.ink),v({x:D.x-2,z:D.z-4,hx:3.5,hz:2.7,yaw:E+Math.PI},D.h-1,D.h+.35),_i(n,s,vi(q,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let J=q(0,0,-.6);v({x:J[0],z:J[2],hx:2.5,hz:1.5,yaw:E+Math.PI},D.h,D.h+3.5)}T.take({x:D.x,z:D.z,hx:9,hz:9})}{let y=l("cape"),A=249,E=270,_=p(A,E),z=$t(A,_-.3,E,0);fe(n,z,0,0,0,2.4,1.5,13,12,t.ink);for(let O=1;O<5;O++)yi(n,(Y,q)=>z(Y,O*2.6,q),2.4-.9*O/5,12,t.dim);fe(n,z,0,13,0,2.2,2.2,.3,12,t.ink),fe(n,z,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),fe(n,z,0,15.5,0,1.5,.05,1.3,8,t.ink),v({x:A,z:E,r:2.4},_-2,_+17),T.take({x:A,z:E,hx:5,hz:5})}let w=l("fair"),I={x:w.x,y:w.h+17,z:w.z,r:14.5};{let y=$t(w.x,w.h,w.z,0);for(let A of[-2.4,2.4])for(let E of[1,-1])n.line(y(E*6,0,A),y(0,17,A),t.ink,0,1.6),v({x:w.x+E*6,z:w.z+A,r:.3},w.h-1,w.h+3,1);n.line(y(0,17,-2.4),y(0,17,2.4),t.lamp,0,2),ve(n,y,0,0,0,5,.35,4,t.road),v({x:w.x,z:w.z,hx:2.5,hz:2},w.h-1,w.h+.35),T.take({x:w.x,z:w.z,hx:15,hz:12})}{let y={x:-92,z:239.5,hx:42,hz:10.5},A=$t(y.x,0,243,0);ve(n,A,0,-2.5,-3.5,84,4.2,21,t.road),v(y,-3,1.7);for(let _=-36;_<=36;_+=12)fe(n,A,_,1.7,6.2,.22,.3,.5,6,t.ink),v({x:y.x+_,z:249.2,r:.3},1.6,2.2,1);for(let[_,z]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])zl(n,$t(y.x+_,0,254.4+z,Math.PI/2),z,t,7);let E=$t(-134,0,262,0);ve(n,E,0,-2.5,0,4.4,4.2,38,t.ink),v({x:-134,z:262,hx:2.2,hz:19},-3,1.7),fe(n,E,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),v({x:-134,z:278.5,r:.7},1,5.1),T.take({x:-92,z:240,hx:46,hz:12})}let F=312;{let A=F-229,E=$t(60,0,229+A/2,0);ve(n,E,0,1.1,0,6.4,.3,A,t.road),v({x:60,z:229+A/2,hx:3.2,hz:A/2},.9,1.4);for(let z=231;z<F;z+=2)s.line([56.8,1.42,z],[63.2,1.42,z],t.dim);for(let z=237;z<F;z+=8)for(let O of[57.2,62.8])fe(n,$t(O,-3,z,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let _=(z,O,Y)=>{n.line([z,2.3,O],[z,2.3,Y],t.ink).line([z,1.85,O],[z,1.85,Y],t.dim);for(let q=O;q<=Y;q+=4)n.line([z,1.4,q],[z,2.3,q],t.ink);v({x:z,z:(O+Y)/2,hx:.06,hz:(Y-O)/2},1.3,2.3,1)};_(56.9,256,F),_(63.1,256,276),_(63.1,282,F),n.line([56.9,2.3,F],[63.1,2.3,F],t.ink).line([56.9,1.85,F],[63.1,1.85,F],t.dim),v({x:60,z:F,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([z,O],Y)=>{let q=1.15+Y%2*.25,J=Y===3?2.1:1.15;fe(n,$t(z,-1.6,O,0),0,0,0,J*1.05,J,1.6+q,8,t.ink),v({x:z,z:O,r:J},-2,q)})}let B=[];{let y=D.h,A=D.x+2,E=D.z+3;B.push({x:A,y,z:E,from:[...a.way([0,42],R[0]),...R.map(([_,z])=>[_,p(_,z),z])]})}{let y=a.by("mise"),A=y.near(166,161).s,E=S(y,A,15),_=E.yaw-Math.PI/2,z=E.y,O=$t(E.x,z,E.z,_);for(let Z of[-3.4,3.4]){ve(n,O,Z,-1.5,1.5,.4,4.2,10,t.ink);let j=O(Z,0,1.5);v({x:j[0],z:j[2],hx:.2,hz:5,yaw:_},z-1.5,z+2.7)}{ve(n,O,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let Z=O(0,0,-3.6);v({x:Z[0],z:Z[2],hx:3.6,hz:.2,yaw:_},z-1.5,z+2.7)}let Y=O(0,0,-1.2),q=O(0,0,11),J=O(0,0,14.5);B.push({x:Y[0],y:p(Y[0],Y[2]),z:Y[2],from:[...a.way([100,172],[J[0],J[2]]),[J[0],p(J[0],J[2]),J[2]],[q[0],p(q[0],q[2]),q[2]],O(0,0,5)]});for(let Z=0;Z<3;Z++)for(let j=0;j<6;j++){let nt=O(-2.65+j*1.06+Z%2*.1,0,4.4);g.box(nt[0],p(nt[0],nt[2])+Z*.92,nt[2],.46,.45,.46,_,{col:t.warm})}T.take({x:E.x,z:E.z,hx:5,hz:8,yaw:_})}B.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});let U=(y,A,E,_)=>{let z=_===3?12+e()*4:_===2?11:7+e()*2.4,O=_===3?10:_===2?8:6.6+e()*1.6,Y=A+z/2,q=S(y.P,Y,E*(y.w+1.9+O/2+e()*(_===1?.2:1.6))),J=q.yaw-E*Math.PI/2,Z={x:q.x,z:q.z,hx:z/2,hz:O/2,yaw:J};if(Y+z/2>y.P.L+2||q.z>kl(q.x)-26||q.z>214&&q.z<230)return 0;let j=T.pts(Z,.4);if(j.some(([at,xt])=>a.near(at,xt).d<1.3)||a.pad(q.x,q.z)<1||!T.free(Z,1))return 0;let nt=j.map(([at,xt])=>p(at,xt)),$=Math.min(...nt)-.3,tt=Math.max(...nt)-$;if(tt>4)return 0;let st=_===3?4+(e()*4|0):_===2?3+(e()*2|0):e()<.15?1:2,ut=_i(n,s,$t(q.x,$,q.z,J),{w:z,d:O,fl:st,kind:_,lift:tt,g:f(q.x,q.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:f(q.x,q.z)},t,e);return v({x:q.x,z:q.z,hx:z/2,hz:O/2,yaw:J},$-1,$+ut+(_<2?.8:.6)),T.take(Z),z};for(let y of a.roads){if(y.rail)continue;let A=y.id==="mise"?.85:y.id==="ekimae"||y.id==="main"?.3:.08,E=y.id==="eki"||y.id==="ekimae"?.4:0;for(let _ of[1,-1]){let z=5;for(;z<y.P.L-6;){let O=e(),Y=O<A?1:O<A+E?3:O<A+E+.12?2:0,q=U(y,z,_,Y);z+=q?q+1.4+e()*3.2:2.5}}}let k=(y,A,E)=>!T.at(y,A,E)&&a.near(y,A).d>.35&&a.pad(y,A)>0;for(let y of a.roads)if(!y.rail)for(let A=9;A<y.P.L-4;A+=25){let E=y.id==="main"||Math.round(A/25)%2?1:-1,_=S(y.P,A,E*(y.w+.8));if(!k(_.x,_.z,.3)||_.y<1)continue;let z=$t(_.x,_.y,_.z,E>0?_.yaw:_.yaw+Math.PI);Ul(n,s,z,t,e()<.35?0:f(_.x,_.z),O=>[O[0],p(O[0],O[2])+.06,O[2]]),v({x:_.x,z:_.z,r:.1},_.y-1,_.y+5,1)}for(let y of["main","eki","umi","ue","kita"]){let A=a.roads.find(_=>_.id===y),E=null;for(let _=14;_<A.P.L-6;_+=28){let z=S(A.P,_,-(A.w+1));if(!k(z.x,z.z,.3)||z.y<1.2){E=null;continue}let O=$t(z.x,z.y,z.z,z.yaw);fe(n,O,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(O(-.9,7.4,0),O(.9,7.4,0),t.ink).line(O(-.7,6.8,0),O(.7,6.8,0),t.ink),v({x:z.x,z:z.z,r:.16},z.y-1,z.y+8,1);let Y=[-.8,0,.8].map(q=>O(q,7.45,0));E&&Y.forEach((q,J)=>ls(n,E[J],q,.8,6,t.dim,0,.8)),E=Y}}let V=0;for(let y=0;y<260&&V<16;y++){let A=a.roads[e()*(a.roads.length-1)|0],E=e()<.5?1:-1,_=S(A.P,e()*A.P.L,E*(A.w+1.25)),z={x:_.x,z:_.z,hx:.95,hz:2.2,yaw:_.yaw};A.rail||_.z>214||T.pts(z,.2).some(([O,Y])=>a.near(O,Y).d<.15)||!T.free(z,.5)||Math.abs(p(_.x+Math.sin(_.yaw)*2,_.z+Math.cos(_.yaw)*2)-p(_.x-Math.sin(_.yaw)*2,_.z-Math.cos(_.yaw)*2))>.5||(Vd(n,s,$t(_.x,_.y,_.z,_.yaw),[t.ink,t.warm,t.sea][V%3],t),v(z,_.y-.5,_.y+1.45),T.take(z),V++)}let W=0;for(let y=0;y<200&&W<9;y++){let A=a.roads[e()*(a.roads.length-1)|0],E=e()<.5?1:-1,_=S(A.P,e()*A.P.L,E*(A.w+.9)),z={x:_.x,z:_.z,hx:.5,hz:.35,yaw:_.yaw-E*Math.PI/2};A.rail||_.z>214||T.pts(z,.1).some(([O,Y])=>a.near(O,Y).d<.3)||!T.free(z,.4)||(Xd(n,s,$t(_.x,_.y,_.z,z.yaw),t),v(z,_.y-.5,_.y+1.85),T.take(z),W++)}{let y=null;for(let[A,E]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let _=p(A,E),z=Wd(n,$t(A,_-.3,E,Math.atan2(1,.2)),27,t.ink);v({x:A,z:E,r:2.6},_-2,_+24),T.take({x:A,z:E,hx:3.5,hz:3.5}),y&&z.forEach((O,Y)=>ls(n,y[Y],O,5,10,t.dim,5,.8)),y=z}}for(let y=0,A=0;y<1500&&A<330;y++){let E=-190+e()*480,_=-92+e()*320,z=a.near(E,_).d,O=p(E,_),Y=Math.max(-154-E,E-256,-40-_)>0;if(z<3||O<1.6||T.at(E,_,1.6)||a.pad(E,_)<1.5||_>212&&_<232||!Y&&e()<.35)continue;let q=4+e()*3.4;Gd(n,$t(E,O-.15,_,e()*6),q,t.leaf),v({x:E,z:_,r:.24},O-1,O+q*.9,1),T.take({x:E,z:_,hx:.5,hz:.5}),A++}{let y=(A,E)=>{let _=Math.hypot(E[0]-A[0],E[1]-A[1]),z=Math.round(_/6),O=Math.atan2(E[0]-A[0],E[1]-A[1]),Y=null;for(let q=0;q<=z;q++){let J=A[0]+(E[0]-A[0])*q/z,Z=A[1]+(E[1]-A[1])*q/z,j=p(J,Z);if(j<.6||Math.abs(Z-fn)<5){Y=null;continue}if(n.line([J,j,Z],[J,j+1.15,Z],t.ink,0,1.3),Y){for(let nt of[.5,1])n.line([Y[0],Y[1]+nt,Y[2]],[J,j+nt,Z],t.ink);v({x:(Y[0]+J)/2,z:(Y[2]+Z)/2,hx:.08,hz:_/z/2+.05,yaw:O},Math.min(Y[1],j)-1,Math.max(Y[1],j)+1.15,1)}Y=[J,j,Z]}};y([An[0],236],[An[0],An[1]]),y([An[0],An[1]],[An[2],An[1]]),y([An[2],An[1]],[An[2],286])}for(let[y,A]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let E=S(c,y,A);g.box(E.x,E.y,E.z,.2,.36,.2,E.yaw,{cone:1,col:t.warm,kick:.9})}for(let[y,A,E]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])g.ball(y,p(y,A),A,E,{col:t.lamp,bounce:.62,kick:1.1});for(let[y,A,E]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let _=0;_<E;_++){let z=y+_%3*1,O=A+_%3*.1,Y=g.floor(z,O,9e3,0);g.box(z,Y+(_/3|0)*.72,O,.38,.35,.38,.1*(_%3),{col:t.ink})}if(r){let y=(A,E)=>[60+A,40+E,520];n.ring(y,32,48,t.warm,5,2.4),n.ring(y,26,48,t.lamp,5,1.4);for(let A=0;A<24;A++){let E=A/24*6.283,_=A%2?43:51;n.line(y(Math.cos(E)*37,Math.sin(E)*37),y(Math.cos(E)*_,Math.sin(E)*_),t.lamp,5,1.6)}}else{for(let E=0;E<300;E++){let _=e()*6.283,z=.1+e()*1.3,O=420,Y=Math.sin(_)*Math.cos(z)*O+50,q=Math.sin(z)*O,J=Math.cos(_)*Math.cos(z)*O+100,Z=.5+e()*1.1;n.line([Y-Z,q,J],[Y+Z,q,J],t.road,5,1).line([Y,q-Z,J],[Y,q+Z,J],t.road,5,1)}let y=(E,_)=>[-90+E,150+_,480],A=[];for(let E=0;E<=20;E++){let _=-1.57+E/20*Math.PI;A.push(y(Math.cos(_)*20,Math.sin(_)*20))}for(let E=20;E>=0;E--){let _=-1.57+E/20*Math.PI;A.push(y(Math.cos(_)*11,Math.sin(_)*20))}n.poly(A,t.lamp,!0,5,1.6)}let L=S(c,c.near(100,172).s,0),G=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:p(0,3),z:3,yaw:0};return{mode:"run",P:g,pal:t,W:c,frame:n,fine:s,land:h,net:a,lights:i?[]:B,props:g.props,start:G,gate:i?{x:L.x,y:L.y,z:L.z,yaw:L.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:y=>{y.x=Math.max(An[0]+.4,Math.min(An[2]-.4,y.x)),y.z=Math.max(An[1]+.4,Math.min(F-.4,y.z))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([y,A,E,_,z])=>({name:y,x:A,z:E,at:[_,z],r:y==="\u685F\u6A4B"?26:y==="\u6E2F"?32:20,h:y==="\u89B3\u89A7\u8ECA"?34:y==="\u706F\u53F0"?20:y==="\u9244\u5854"?28:12})),draw(y,A,E,_){let z=(tt,st,ut,at)=>y.line(tt,st,ut,at),O=N(A),Y=1e9;if(O){for(let tt of[-8.7,8.7]){let st=O.x+tt;st>-190&&st<290&&Ol(z,$t(st,$e,fn,0),t.ink,t.lamp)}Y=O.x}for(let[tt,st]of x){let ut=O?(Y-tt)*O.dir:99,at=ut>-75&&ut<22,xt=at?.02:1.25;for(let pt of[1,-1]){let yt=tt+pt*(st+.7),Pt=fn-pt*3.6,Ot=p(yt,Pt)+.9;if(z([yt,Ot,Pt],[yt-pt*Math.cos(xt)*(st*2+.4),Ot+Math.sin(xt)*(st*2+.4),Pt],t.warm,1.8),at)for(let K of[0,1])Math.floor(A*2.4)%2===K&&_.ring((Dt,Xt)=>[yt+(K?.4:-.4)+Dt,Ot+1.1+Xt,Pt-pt*.15],.16,8,t.warm,2.4)}}let{x:q,y:J,z:Z,r:j}=I,nt=A*.06,$=12;for(let tt of[-1.4,1.4])_.ring((st,ut)=>[q+st,J+ut,Z+tt],j,36,t.lamp,1.4),_.ring((st,ut)=>[q+st,J+ut,Z+tt],j*.62,24,t.ink,.9);for(let tt=0;tt<$;tt++){let st=nt+tt/$*6.2832,ut=Math.cos(st),at=Math.sin(st),xt=Pt=>[q+ut*j,J+at*j,Z+Pt];z(xt(-1.4),xt(1.4),t.lamp,1.2);for(let Pt of[-1.4,1.4])z([q,J,Z+Pt],xt(Pt),t.ink,.9);let pt=q+ut*j,yt=J+at*j-.4;for(let Pt of[-.8,.8])y.poly([[pt-.8,yt,Z+Pt],[pt+.8,yt,Z+Pt],[pt+1,yt-1.7,Z+Pt],[pt-1,yt-1.7,Z+Pt]],tt%2?t.warm:t.road,1,1);for(let[Pt,Ot]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])z([pt+Pt,yt+Ot,Z-.8],[pt+Pt,yt+Ot,Z+.8],tt%2?t.warm:t.road,1)}if(!r){let tt=A*.5,st=249,ut=270,at=p(249,270)+14.2;for(let xt of[0,Math.PI])for(let pt of[-.05,0,.05])z([st,at,ut],[st+Math.sin(tt+xt+pt)*90,at+1+pt*40,ut+Math.cos(tt+xt+pt)*90],_.mix(t.bg,t.lamp,.4),1)}},route:(y,A)=>{let E=[],_=Math.sign(A-y)||1;for(let z=y+4*_;(A-z)*_>0;z+=5*_){let O=c.at(z);E.push([O[0],O[2],O[1]])}return E}}}var Et=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([i,t])=>[i,js(t)]));Object.assign(Et,{fog:.0034,day:1});var eo=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Oh=224,Kd=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},Zd=(i,t)=>{let e=Math.hypot(i,t);return un(1-(e-182)/56)*(6.5+eo(i,t,0,8,24,56)+eo(i,t,-104,-72,17,46)+eo(i,t,70,-122,11,48)+eo(i,t,142,62,8,36)+eo(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},Be=9,Yv=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function $d(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:Be},{id:"hn",x:-186,z:-47,r:3.5,h:Be}],t=(R,w)=>{let I=0;for(let[U,k]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])I+=Zd(R+U,w+k)/5;let F=Math.max(1.6,I),B=un(1-(Math.min(Math.hypot(R+186,w-34),Math.hypot(R+186,w+50))-4)/40);return F+(Be-F)*B},e=Bl(Yv.map(([R,w,I])=>({id:R,w,pts:I})),t,i),n=e.by("loop"),s=n.L,r=Js(5),o=new Ze,a=new Ze,c=R=>i.find(w=>w.id===R),l=ir(),u=er(-268,-268,268,268,4,(R,w)=>{let I=Math.max(-2.6,e.ground(R,w,Zd(R,w),1.6,17)),F=Kd(R,w),B=un((F-13)/12);return R>-132?I:-3+(I+3)*B}),d=u.at,h=nr({g:5.2,drag:.01,at:d}),p=(R,w,I)=>{let F=$r(R,w,I);return F.y=d(F.x,F.z),F},g=(R,w,I,F)=>h.solid(Object.assign({yaw:0,y0:w,y1:I},R,F?{thin:1}:{})),T=(R,w,I,F)=>$t(R,d(R,w)+(F||0),w,I||0),v=(R,w)=>{let I=Math.hypot(R+104,w+72),F=Math.hypot(R-46,w+128),B=Math.hypot(R-152,w-40),U=Math.min(I,F,B);return U>78?null:U===I?Et.red:U===F?Et.green:Et.blue},f=(R,w,I)=>R.map((F,B)=>F+(w[B]-F)*I);sr(o,u,(R,w)=>d(R,w)>-2.55||Math.hypot(R,w)<240,(R,w,I)=>e.near(R,w).d<-2.2?Et.road:I<1.1?Et.sand:v(R,w)||Et.green);{let R=(w,I,F)=>{if(F<-.3||e.near(w,I).d<.4)return null;let B=v(w,I);return B?f(Et.dim,B,.34):Et.dim};to(o,u,[-240,-240,240,240],6,6,R,{only:"x",max:3,up:.05}),to(o,u,[-240,-240,240,240],24,6,R,{only:"z",max:3,up:.05})}for(let w=-16;w<16;w++)for(let I=-16;I<16;I++){let F=w*28,B=I*28;d(F,B)>.5&&d(F+28,B)>.5&&d(F,B+28)>.5||o.line([F,0,B],[F+28,0,B],Et.sea,7,.8).line([F,0,B],[F,0,B+28],Et.sea,7,.6)}let m=(R,w,I)=>e.around(R,w).every(F=>F.r===I||F.d>F.r.w-.1);o.fc=Et.road;for(let R of e.roads)Fl(o,R,d,1.6,.09);o.fc=null;for(let R of e.roads){let w=R.P.L,I=R.id==="loop";for(let F of[1,-1])for(let B=0;B<w-.1;B+=4){let U=p(R.P,B,R.w*F),k=p(R.P,Math.min(w,B+4),R.w*F);m((U.x+k.x)/2,(U.z+k.z)/2,R)&&o.line([U.x,U.y+.12,U.z],[k.x,k.y+.12,k.z],Et.road,0,I?1.6:1.2)}for(let F=2;F<w-3;F+=I?8:12){let B=p(R.P,F,0),U=p(R.P,F+2.4,0);m(B.x,B.z,R)&&o.line([B.x,B.y+.12,B.z],[U.x,U.y+.12,U.z],Et.road,0,1)}}{let B=$t(-186,0,-8,0),U=2.6;ve(o,B,0,Be-.4,0,U*2,.4,81,Et.road),g({x:-186,z:-8,hx:U,hz:78/2+1.5},Be-.5,Be);for(let k=-78/2;k<78/2;k+=2)a.line(B(-U,Be+.02,k),B(U,Be+.02,k),Et.road,0,.7);for(let k of[1,-1]){g({x:-186+k*(U+.05),z:-8,hx:.08,hz:78/2+1},Be-.5,Be+1.1,1),o.line(B(k*U,Be+1.1,-78/2-1),B(k*U,Be+1.1,78/2+1),Et.lamp,0,1.3);let V=[-78/2+13,78/2-13];for(let G of V)ve(o,B,k*(U+.45),-4,G,.7,Be+15,.9,Et.lamp,0,1.3),g({x:-186+k*(U+.45),z:-8+G,hx:.35,hz:.45},-5,Be+11,1);let W=G=>B(k*(U+.1),Be+10.6,G),L=G=>B(k*(U+.1),Be+.6,G);ls(o,W(V[0]),W(V[1]),8.6,16,Et.lamp,0,1.6),ls(o,L(-78/2-4),W(V[0]),.6,4,Et.lamp,0,1.6),ls(o,W(V[1]),L(78/2+4),.6,4,Et.lamp,0,1.6);for(let G=1;G<16;G++){let y=G/16,A=V[0]+(V[1]-V[0])*y,E=Be+10.6-8.6*4*y*(1-y);o.line(B(k*(U+.1),E,A),B(k*U,Be,A),Et.ink,0,.8)}}for(let k of[-78/2+13,78/2-13])for(let V of[Be+5.2,Be+10.4])ve(o,B,0,V,k,U*2+1.4,.4,.5,Et.lamp)}let b=[],S=(R,w)=>{let I=p(R,w,0);b.push({x:I.x,y:I.y+1.5,z:I.z,yaw:I.yaw,r:2.5})};for(let[R,w]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let I=e.by(R),F=p(I,w,0),B=$t(F.x,0,F.z,F.yaw),U=B(0,0,-3.6),k=B(0,0,3.6),V=d(U[0],U[2])+.03,W=d(k[0],k[2])+.03,L=Math.max(V,W,F.y)+1.45,G=2.1;for(let[y,A]of[[-1,V],[1,W]]){let E=[[-G,A,y*3.6],[G,A,y*3.6],[G,L,0],[-G,L,0]].map(O=>B(...O)),_=[[-G,A-1,0],[G,A-1,0],[-G,A-1,y*3.6],[G,A-1,y*3.6]].map(O=>B(...O));o.fc=Et.lamp,o.quad(E[0],E[1],E[2],E[3]).quad(E[0],E[3],_[0],_[2]).quad(E[1],E[2],_[1],_[3]),o.fc=null,o.poly(E,Et.lamp,!0,0,1.6);let z=B(0,0,y*1.8);h.solid({x:z[0],z:z[2],hx:G,hz:1.8,yaw:F.yaw+(y>0?Math.PI:0),y0:A-1.5,y1:A,slope:L-A});for(let O=1;O<3;O++){let Y=J=>A+(L-A)*(1-J/3.6)+.05,q=O*1.2;o.poly([B(-1.1,Y(q+.7),y*(q+.7)),B(0,Y(q),y*q),B(1.1,Y(q+.7),y*(q+.7))],Et.lamp,!1,0,1.6)}}S(I,w-24),l.take({x:F.x,z:F.z,hx:2.5,hz:4,yaw:F.yaw})}for(let[R,w]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])S(e.by(R),w);let P=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([R,w,I])=>{let F=d(R,w),B=15*I,U=$t(R,F-.3,w,0);fe(o,U,0,0,0,1.6*I,.8*I,B,8,Et.ink),fe(o,U,0,B,0,1*I,.1,1.5*I,8,Et.ink),o.poly([U(-.5,.3,1.6*I),U(-.5,2.4,1.5*I),U(.5,2.4,1.5*I),U(.5,.3,1.6*I)],Et.lamp),g({x:R,z:w,r:1.65*I},F-2,F+B+1),l.take({x:R,z:w,hx:2.5*I,hz:2.5*I});let k=new Ze;for(let V=0;V<4;V++){let W=V*Math.PI/2,L=Math.cos(W),G=Math.sin(W),y=(A,E)=>[(A*L-E*G)*I,(A*G+E*L)*I,0];k.line(y(0,0),y(0,8),Et.lamp,0,1.4).poly([y(0,1.5),y(1.7,1.5),y(1.7,8),y(0,8)],Et.lamp);for(let A=1;A<6;A++)k.line(y(0,1.5+A*1.08),y(1.7,1.5+A*1.08),Et.lamp,0,.7)}return{frame:k,x:R,y:F+B-.4,z:w+1.6*I,yaw:0,v:.35+.05*I*(R%5)}});{let R=c("big"),w=$t(R.x,R.h,R.z,0);fe(o,w,0,-.5,0,2,1.1,9,9,Et.rock);for(let I=0;I<6;I++){let F=I/6*6.283;o.line(w(Math.cos(F)*1.8,.2,Math.sin(F)*1.8),w(Math.cos(F)*4,0,Math.sin(F)*4),Et.rock,0,1.5)}for(let[I,F,B,U]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])fe(o,w,0,I,0,F,B,U,12,Et.green,{nobase:I>7});g({x:R.x,z:R.z,r:1.9},R.h-1,R.h+9),l.take({x:R.x,z:R.z,hx:9,hz:9})}{let R=c("camp");for(let[w,I,F]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let B=$t(R.x+w,R.h,R.z+I,F),U=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(k=>B(...k));o.fc=Et.lamp,o.quad(U[0],U[2],U[5],U[3]).quad(U[1],U[4],U[5],U[2]).tri(U[3],U[5],U[4]).tri(U[0],U[1],U[2]),o.fc=null,o.poly([U[0],U[1],U[2]],Et.lamp,!0).poly([U[3],U[4],U[5]],Et.lamp,!0).line(U[0],U[3],Et.lamp).line(U[1],U[4],Et.lamp).line(U[2],U[5],Et.lamp,0,1.4).line(U[2],B(0,0,2),Et.lamp),g({x:R.x+w,z:R.z+I,hx:1.3,hz:2,yaw:F},R.h-1,R.h+1.8)}for(let w=0;w<8;w++){let I=w/8*6.283;ve(o,$t(R.x+Math.cos(I)*1.1,R.h,R.z+Math.sin(I)*1.1,I),0,-.1,0,.35,.35,.35,Et.rock)}g({x:R.x,z:R.z,r:1.2},R.h-1,R.h+.25);for(let w=0;w<5;w++){let I=w/5*6.283;o.line([R.x+Math.cos(I)*.7,R.h,R.z+Math.sin(I)*.7],[R.x,R.h+1.3,R.z],Et.lamp,0,1.6)}l.take({x:R.x,z:R.z,hx:12,hz:12})}{let R=c("farm"),w=$t(R.x,R.h,R.z,0),I=_i(o,a,vi(w,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},Et,{ink:Et.red}),r);g({x:R.x-9,z:R.z,hx:4.5,hz:3.5,yaw:Math.PI/2},R.h-1,R.h+I+1);for(let F=0;F<9;F++){let B=-2+F*1.8;o.poly([w(B,.08,-10),w(B,.08,10)],Et.ink);for(let U=-9;U<=9;U+=2){let k=.5+r()*.3;a.line(w(B,0,U),w(B-.25,k,U+.1),Et.green).line(w(B,0,U),w(B+.25,k,U-.1),Et.green)}}l.take({x:R.x,z:R.z,hx:16,hz:13})}for(let[R,w,I,F]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let B=Math.max(-.5,d(R,w)),U=$t(R,B-1,w,I),k=[];for(let V=0;V<=10;V++){let W=V/10*Math.PI,L=6*F,G=2.1*F*(1+.25*Math.sin(V*2.7));k.push([[Math.cos(W)*(L-G*.5),Math.sin(W)*(L-G*.5)*1.15,-1.3*F],[Math.cos(W)*(L+G*.5),Math.sin(W)*(L+G*.5)*1.15,-1.3*F],[Math.cos(W)*(L+G*.5),Math.sin(W)*(L+G*.5)*1.15,1.3*F],[Math.cos(W)*(L-G*.5),Math.sin(W)*(L-G*.5)*1.15,1.3*F]].map(y=>U(...y)))}o.fc=Et.rock;for(let V=0;V<10;V++)for(let W=0;W<4;W++){let L=(W+1)%4;o.quad(k[V][W],k[V][L],k[V+1][L],k[V+1][W]),o.line(k[V][W],k[V+1][W],Et.rock)}o.fc=null;for(let V of k)o.poly(V,Et.rock,!0);for(let V of[1,-1]){let W=U(V*6*F,0,0);g({x:W[0],z:W[2],hx:1.4*F,hz:1.3*F,yaw:I},B-4,B+5*F,1)}}for(let R=0;R<9;R++){let w=-40+R*9.5+r()*3,I=197+r()*5-Math.abs(R-4)*1.3,F=d(w,I);if(F<.4||e.near(w,I).d<3)continue;let B=$t(w,F,I,r()*6);fe(o,B,0,1.7,0,1.6,.05,.6,8,[Et.red,Et.blue,Et.lamp][R%3]),o.line(B(0,0,0),B(0,1.8,0),Et.ink,0,1.4),g({x:w,z:I,r:.08},F-1,F+1.7,1)}let M=[["blue",Et.blue],["big",Et.green],["red",Et.red]].map(([R,w],I)=>{let F=c(R),B=R==="big"?5:0,U=F.x,k=F.z+B,V=d(U,k),W=n.near(U,k),L=e.way([W.p[0],W.p[1]],[U,k]),G=[...L];for(let A=0;A<8;A++){let E=A/8*6.283,_=U+Math.cos(E)*6.4,z=k+Math.sin(E)*6.4;if(e.near(_,z).d<1.4||Math.hypot(_-F.x,z-F.z)<3||l.at(_,z,0)&&R!=="big")continue;let O=d(_,z),Y=2.4+A%2*.9;ve(o,$t(_,O-.5,z,-E),0,0,0,.8,Y,.6,Et.rock,I+1),g({x:_,z,hx:.4,hz:.3,yaw:-E},O-1,O+Y-.5,1)}R!=="big"&&l.take({x:U,z:k,hx:8,hz:8});for(let A=0;A<L.length-1;A++)A>L.length-4&&o.line([L[A][0],d(L[A][0],L[A][2])+.12,L[A][2]],[L[A+1][0],d(L[A+1][0],L[A+1][2])+.12,L[A+1][2]],w,0,2);let y=L[L.length-1];return o.line([y[0],d(y[0],y[2])+.12,y[2]],[U+(y[0]-U)*.4,d(U+(y[0]-U)*.4,k+(y[2]-k)*.4)+.12,k+(y[2]-k)*.4],w,0,2),{x:U,y:V,z:k,s:W.s,col:w,from:G}}),x=(R,w,I)=>{fe(o,R,0,0,0,.24,.14,w*.42,4,Et.rock,{nobase:1}),fe(o,R,0,w*.34,0,w*.16,w*.33,w*.2,7,I),fe(o,R,0,w*.54,0,w*.33,w*.27,w*.22,7,I,{nobase:1}),fe(o,R,0,w*.76,0,w*.27,.05,w*.2,7,I,{nobase:1})},C=(R,w,I,F)=>{let B=.5+r()*.4,U=r()*3;a.line([R,w,I],[R,w+B,I],Et.ink,0,.8);for(let k=0;k<3;k++){let V=Math.cos(U+k*1.05)*.2,W=Math.sin(U+k*1.05)*.2;a.line([R-V,w+B+.05,I-W],[R+V,w+B+.05,I+W],F,0,1.2)}};for(let R=0;R<1e3;R++){let w=r()*6.283,I=Math.sqrt(r())*208,F=Math.cos(w)*I,B=Math.sin(w)*I,U=e.near(F,B).d,k=d(F,B);if(U<3||k<1.2||l.at(F,B,2)||Kd(F,B)<20&&F<-120)continue;let V=v(F,B),W=5+r()*5;if(V===Et.blue||!V&&r()<.7){for(let G=0;G<5;G++){let y=F+r()*6-3,A=B+r()*6-3;e.near(y,A).d>.6&&C(y,d(y,A),A,V||[Et.lamp,Et.red,Et.blue][r()*3|0])}if(r()<.93)continue}let L=$t(F,k-.15,B,r()*6);V===Et.red||V===Et.blue?x(L,W,V):Fh(o,L,W*1.2,Et.green),g({x:F,z:B,r:.34},k-1,k+W,1),l.take({x:F,z:B,hx:.5,hz:.5})}for(let R of e.roads)for(let w=0;w<R.P.L*.9;w++){let I=p(R.P,r()*R.P.L,(R.w+.4+r()*5)*(r()<.5?1:-1));I.y<.8||e.near(I.x,I.z).d<.2||a.line([I.x,I.y,I.z],[I.x+r()*.3-.15,I.y+.25+r()*.35,I.z+r()*.3-.15],Et.ink,0,.8)}for(let R=0,w=0;R<300&&w<34;R++){let I=r()*6.283,F=60+r()*150,B=Math.cos(I)*F,U=Math.sin(I)*F,k=d(B,U),V=.7+r()*1.3;e.near(B,U).d<3+V||k<.8||l.at(B,U,V+1)||(fe(o,$t(B,k-.6,U,r()*6),0,0,0,V,V*.55,.6+V*.8,6,Et.rock),g({x:B,z:U,r:V*.85},k-1,k+V*.8),l.take({x:B,z:U,hx:V,hz:V}),w++)}for(let[R,w,I,F]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let B=[];for(let V=0;V<12;V++){let W=V/12*6.283,L=F*(.8+r()*.35);B.push([R+Math.cos(W)*L,w+r()*1.5,I+Math.sin(W)*L])}let U=[R+2,w-F*1.1,I],k=B.map(V=>[R+(V[0]-R)*.62,w-F*.42-r()*2,I+(V[2]-I)*.62]);o.fc=Et.rock,B.forEach((V,W)=>{let L=B[(W+1)%12],G=k[W],y=k[(W+1)%12];o.tri([R,w+1,I],V,L,5).quad(V,L,y,G,5).tri(G,y,U,5),o.line(V,L,Et.ink,5,1.3).line(G,y,Et.rock,5).line(V,G,Et.rock,5).line(G,U,Et.rock,5)}),o.fc=null;for(let V=0;V<4;V++)Fh(o,$t(R+r()*F-F/2,w+.6,I+r()*F-F/2,0),6,Et.green)}for(let R=0;R<22;R++){let w=r()*6.283,I=150+r()*190,F=Math.cos(w)*I,B=Math.sin(w)*I,U=70+r()*50,k=16+r()*18,V=[Math.cos(w+1.57),Math.sin(w+1.57)],W=[];for(let L=0;L<=24;L++){let G=L/24*Math.PI,y=.32+.2*Math.abs(Math.sin(G*3.5+R));W.push([F+V[0]*Math.cos(G)*k,U+Math.sin(G)*k*y,B+V[1]*Math.cos(G)*k])}o.poly(W,Et.cloud,!0,5,1.3)}for(let R=0;R<26;R++){let w=e.roads[R%3===0?0:1+R%(e.roads.length-1)],I=p(w.P,20+r()*(w.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));l.at(I.x,I.z,1)||Math.abs(I.z+8)<48&&I.x<-170||h.ball(I.x,I.y,I.z,.45+r()*.25,{col:[Et.red,Et.green,Et.blue][R%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let R=c("farm");for(let w=0;w<7;w++)h.box(R.x-3+w%4*.98,R.h+(w>>2)*.86,R.z+9,.46,.42,.46,0,{col:Et.road})}let N=p(n,s-1,0),D=n.at(2);return{mode:"bike",P:h,pal:Et,W:n,frame:o,fine:a,land:u,net:e,lights:M,props:h.props,rings:b,mills:P,start:{x:0,y:d(0,184),z:184,yaw:D.yaw},gate:{x:N.x,y:N.y,z:N.z,yaw:N.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:R=>{let w=Math.hypot(R.x,R.z);w>Oh&&(R.x*=Oh/w,R.z*=Oh/w)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([R,w,I,F,B])=>({name:R,x:w,z:I,at:[F,B],y:R==="\u3064\u308A\u6A4B"?Be:void 0,r:R==="\u3064\u308A\u6A4B"?40:22,h:R==="\u5927\u304D\u306A\u6728"?24:R==="\u3064\u308A\u6A4B"?22:R==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(R,w,I,F){for(let[B,U,k,V,W]of[[40,118,40,Et.red,0],[-120,-150,46,Et.blue,2],[120,-30,52,Et.lamp,4]]){let L=k+Math.sin(w*.25+W)*4,G=B+Math.sin(w*.07+W)*10,y=6,A=(E,_)=>[G+Math.cos(E)*Math.sin(_)*y,L-Math.cos(_)*y*1.15,U+Math.sin(E)*Math.sin(_)*y];for(let E=0;E<12;E++){let _=E/12*6.2832,z=[];for(let O=0;O<=8;O++)z.push(A(_,.42+O/8*2.72));R.poly(z,V,0,1.2),E%3===0&&R.line(z[0],[G+Math.cos(_)*.9,L-9.6,U+Math.sin(_)*.9],Et.ink,.9)}for(let E of[.42,1,1.57,2.2]){let _=Math.sin(E)*y;F.ring((z,O)=>[G+z,L-Math.cos(E)*y*1.15,U+O],_,16,V,1)}for(let E of[-9.6,-10.8])R.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([_,z])=>[G+_,L+E,U+z]),Et.road,1,1.2);for(let[E,_]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])R.line([G+E,L-9.6,U+_],[G+E,L-10.8,U+_],Et.road,1.2)}},route:(R,w)=>{let I=[],F=Math.sign(w-R)||1;for(let B=R+8*F;(w-B)*F>0;B+=8*F){let U=n.at(B);I.push([U[0],U[2],U[1]])}return I}}}var ne=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,js(t)]));Object.assign(ne,{fog:.0125,day:0});var kh=132,qv=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*un((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*un((e-60)/50)-21*un(1-s/15)*un((112-e)/26)};function t0(){let i=Js(23),t=new Ze,e=new Ze,n=new Ze,s=ir(),r=(m,b)=>{let S=m+66,P=b+6;return Math.hypot(Math.max(0,Math.abs(S)-30),Math.max(0,Math.abs(P)-34))},o=-43,a=er(-172,-172,172,172,4,(m,b)=>{let S=qv(m,b),P=un(r(m,b)/18);return o+(S-o)*P}),c=a.at,l=nr({g:-.25,drag:1.6,at:c}),u=(m,b,S,P)=>l.solid(Object.assign({yaw:0,y0:b,y1:S},m,P?{thin:1}:{}));sr(t,a,null,(m,b,S)=>S<-50?ne.dim:r(m,b)<1?ne.rock:ne.ink),Hd(t,a,2,(m,b,S,P)=>P%5===0?ne.rock:ne.dim,1.2);{for(let b=-15;b<15;b++)for(let S=-15;S<15;S++){let P=b*12,M=S*12,x=Math.sin(b*3.1+S*1.7)*4;Math.hypot(P,M)>176||t.line([P+x,0,M],[P+12,0,M+x],ne.road,7,.9).line([P+x,0,M],[P,0,M+12],ne.ink,7,.7)}for(let b=0;b<70;b++){let S=i()*6.283,P=i()*110,M=Math.cos(S)*P,x=Math.sin(S)*P,C=10+i()*16,N=4;for(let D=0;D<N;D++){let R=ne.road.map((w,I)=>ne.bg[I]+(w-ne.bg[I])*(.42-D*.1));t.line([M+D*C*.05,-D*C/N,x],[M+(D+1)*C*.05,-(D+1)*C/N,x],R,0,.8)}}}let d=(m,b,S,P,M)=>{let x=c(m,b)-(M.sink||1),C=Hi(m,x,b,S,P,M.b),N=_i(t,e,C,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},M),ne,i),D=Math.sin(Math.abs(P))*N*.5;u({x:m-Math.cos(S)*Math.sin(P)*N*.4,z:b+Math.sin(S)*Math.sin(P)*N*.4,hx:M.w/2+D*.5,hz:M.d/2,yaw:S},x-2,x+N*Math.cos(P)*.98),s.take({x:m,z:b,hx:M.w/2+1,hz:M.d/2+1,yaw:S})},h=-66;for(let m of[1,-1]){let b=-40;for(;b<26;){let S=i()<.3,P=S?11:7+i()*2,M=S?9:7,x=h+m*(5+M/2+i());m>0&&b>-14&&b<2||d(x,b+P/2,-m*Math.PI/2,(i()-.5)*.24,{w:P,d:M,fl:S?4:2,kind:S?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),b+=P+1.6+i()*2}}for(let m of[1,-1])for(let b=-40;b<30;b+=3)t.line([h+m*3,o+.08,b],[h+m*3,o+.08,b+3],ne.road,0,1.2);for(let m=-40;m<30;m+=5)t.line([h,o+.08,m],[h,o+.08,m+2.4],ne.road);for(let[m,b,S,P,M]of[[h-3.8,-30,0,.16,1],[h+3.8,-8,3.1,-.2,0],[h-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let x=c(m,b)-.4,C=Hi(m,x,b,S,P);Ul(t,e,C,ne,M);let N=C(0,2.4,0);u({x:N[0],z:N[2],r:.3},x-1,x+5,1)}{let m=h+1,b=44,S=c(m,b)-.3,P=Hi(m,S,b,1.2,.1,.12),M=Hi(m+16.5,c(m+15,b-7)-.2,b-8.5,1,-.06,.05);for(let[x,C,N,D]of[[P,m,b,1.2],[M,m+16.5,b-8.5,1]])ve(t,x,0,.6,0,16.8,2.5,2.7,ne.ink),Ol((R,w,I,F,B)=>t.line(R,w,I,B,F),x,ne.ink,ne.lamp,1),u({x:C,z:N,hx:8.4,hz:1.5,yaw:D},S-2,S+3.6),s.take({x:C,z:N,hx:9,hz:2.5,yaw:D})}for(let m=0;m<4;m++){let b=-34+m*7,S=-58-m*3,P=c(b,S)-.5,M=Hi(b,P,S,1.95,m%2?.09:-.07,0);Nl(t,M,1.9,ne.warm,1);for(let x of[-3.2,3.2]){let C=M(x,2,0);u({x:C[0],z:C[2],r:.36},P-1,P+6,1)}}{let S=c(6,-84)-1,P=Hi(6,S,-84,.5,.22,.1);fe(t,P,0,0,0,1.9,.95,17,9,ne.ink),fe(t,P,0,17,0,1.2,.1,1.8,9,ne.ink);for(let M=0;M<4;M++){let x=M*Math.PI/2+.3,C=Math.cos(x),N=Math.sin(x),D=(R,w)=>P(R*C-w*N,16.6+R*N+w*C,1.9);t.line(D(0,0),D(0,9),ne.lamp,2,1.4).poly([D(0,1.6),D(1.9,1.6),D(1.9,9),D(0,9)],ne.lamp,!1,2);for(let R=1;R<6;R++)t.line(D(0,1.6+R*1.2),D(1.9,1.6+R*1.2),ne.lamp,2,.7)}for(let M=0;M<4;M++){let x=P(0,2+M*4.2,0);u({x:x[0],z:x[2],r:1.8-M*.2},x[1]-2.4,x[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let S=c(40,78)-.8,P=Hi(40,S,78,2.2,.32,.05);zl(t,P,4.2,ne),u({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},S-2,S+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let p=[{x:-27,y:o+6,z:8},{x:46,y:c(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let m=p[0];for(let b=0;b<4;b++){let S=5+b*.3,P=m.x+4+b*5;for(let M of[0,.8])yi(t,(x,C)=>[P+M,m.y+C,m.z+x],S,14,ne.ink,b<2?1:0,1.3);for(let[M,x]of[[S,ne.ink],[S+.9,ne.dim]])for(let C=0;C<14;C++){let N=C/14*6.283,D=Math.cos(N)*M,R=Math.sin(N)*M;t.line([P,m.y+R,m.z+D],[P+.8,m.y+R,m.z+D],x)}yi(t,(M,x)=>[P+.4,m.y+x,m.z+M],S+.9,14,ne.dim),t.fc=ne.rock;for(let M=0;M<14;M++){let x=(D,R)=>[P+.4,m.y+Math.sin(D)*R,m.z+Math.cos(D)*R],C=M/14*6.283,N=(M+1)/14*6.283;t.quad(x(C,S),x(N,S),x(N,S+.9),x(C,S+.9))}t.fc=null;for(let M of[1,-1])u({x:P+.4,z:m.z+M*(S+.45),hx:.45,hz:.5},m.y-3.2,m.y+3.2,1);u({x:P+.4,z:m.z,hx:.45,hz:3.6},m.y+S,m.y+S+.9,1),s.take({x:P,z:m.z,hx:2,hz:7})}}for(let m=0;m<90;m++){let b=i()*6.283,S=16+i()*118,P=Math.cos(b)*S,M=Math.sin(b)*S,x=2+i()*8,C=1.4+i()*3.4;if(r(P,M)<3||s.at(P,M,C+1.5)||p.some(R=>Math.hypot(R.x-P,R.z-M)<8+C))continue;let N=c(P,M)-1.5,D=$t(P,N,M,i()*6);fe(t,D,0,0,0,C,C*.62,x,6,ne.rock,{nobase:1}),fe(t,D,0,x,0,C*.62,.1,x*.25,6,ne.rock,{nobase:1}),u({x:P,z:M,r:C*.86},N-6,N+x*1.08),s.take({x:P,z:M,hx:C,hz:C})}let g=(m,b,S,P)=>{let M=c(m,b),x=(C,N,D,R,w)=>{let I=[C[0]+Math.cos(N)*Math.cos(D)*R,C[1]+Math.sin(D)*R,C[2]+Math.sin(N)*Math.cos(D)*R];if((w>1?t:e).line(C,I,P,0,.8+w*.35),w)for(let F of[-.6,.55])x(I,N+F*(1+i()),D+(i()-.4)*.5,R*.72,w-1)};for(let C=0;C<3;C++)x([m,M,b],i()*6.283,1+i()*.4,S,3)},T=(m,b,S,P)=>{let M=c(m,b),x=i()*3.14,C=(N,D)=>[m+Math.cos(x)*N*S,M+D*S,b+Math.sin(x)*N*S];for(let N=0;N<=8;N++){let D=Math.PI*(.12+.76*N/8);t.line(C(0,0),C(Math.cos(D),.25+Math.sin(D)),P,0,.9)}for(let N of[.5,.75,1])t.poly(Array.from({length:9},(D,R)=>{let w=Math.PI*(.12+.76*R/8);return C(Math.cos(w)*N,(.25+Math.sin(w))*N)}),P,!1,0,N===1?1.2:.7)};for(let m=0;m<90;m++){let b=i()*6.283,S=i()*26,P=4+Math.cos(b)*S*1.3,M=34+Math.sin(b)*S;if(s.at(P,M,1))continue;let x=[ne.coral,ne.warm,ne.jelly][i()*3|0];i()<.6?g(P,M,.8+i()*.9,x):T(P,M,1+i()*1.6,x)}let v=(m,b,S)=>{let P=c(m,b),M=[m,P,b],x=Math.ceil(S/1.7);for(let C=1;C<=x;C++){let N=[m+Math.sin(C*.9+m)*.25,P+C*S/x,b+Math.cos(C*.7+b)*.25];if(n.line(M,N,ne.weed,6,1.1),C<x){let D=C%2?1:-1,R=[N[0]+.75*D,N[1]+.65,N[2]+.3*D];n.line(N,R,ne.weed,6,1).line(R,[N[0]+.1,N[1]+.9,N[2]],ne.weed,6,.8)}M=N}};for(let m=0;m<330;m++){let b=m<220,S=i()*6.283,P=b?5+Math.sqrt(i())*34:10+i()*105,M=(b?p[1].x:0)+Math.cos(S)*P,x=(b?p[1].z:0)+Math.sin(S)*P;Math.hypot(M,x)>124||r(M,x)<1||s.at(M,x,.6)||v(M,x,b?9+i()*13:4+i()*9)}for(let m=0;m<40;m++){let b=i()*6.283,S=8+i()*90,P=Math.cos(b)*S,M=Math.sin(b)*S,x=Math.max(c(P,M)+4,-36+i()*30),C=.25+i()*.3;s.at(P,M,1.5)||r(P,M)<1||l.box(P,x,M,C,C*1.2,C,i()*3,{col:m%3?ne.lamp:ne.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let f=p.map((m,b)=>Object.assign({col:[ne.road,ne.weed,ne.jelly][b],float:1,from:b?[[m.x*.55,Math.max(m.y+10,-26),m.z*.55]]:[[2,-28,4],[-6,m.y,8]],back:b===0?[[-6,m.y,8],[2,-28,4]]:[[m.x*.7,m.y+12,m.z*.7]]},m));return{mode:"swim",P:l,pal:ne,frame:t,fine:e,weed:n,land:a,lights:f,props:l.props,jelly:Array.from({length:30},(m,b)=>{let S=b<20,P=i()*6.283,M=S?4+i()*17:24+i()*70,x=(S?p[2].x:0)+Math.cos(P)*M,C=(S?p[2].z:0)+Math.sin(P)*M;return{x,y:Math.max(c(x,C)+5,(S?p[2].y:-20)-7+i()*14),z:C,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(m,b)=>({n:22,r:13+b*9,y:-12-b*2.4,a:b*1.4,v:(b%2?-1:1)*(.1+.016*(8-b))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([m,b,S,P,M,x,C])=>({name:m,x:b,z:S,at:[P,M],y:Math.max(x,c(P,M)+1.5),yaw:C,r:m==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:m=>{let b=Math.hypot(m.x,m.z);b>kh&&(m.x*=kh/b,m.z*=kh/b),m.y=Math.min(-.9,Math.max(c(m.x,m.z)+.9,m.y))}}}var e0=["real","tria","athlon","home"],n0={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},Qv=()=>({i:0,lit:[],times:{},t:0,done:!1}),i0=i=>e0[i.i],Hh=i=>i.lit.length>=n0[i0(i)].lights;function s0(i,t){return i.done||i.lit.includes(t)||t<0||t>=n0[i0(i)].lights?!1:(i.lit.push(t),!0)}var r0=i=>Object.assign(Qv(),{i:Math.max(0,e0.indexOf(i))});var Hl=(i,t,e)=>Math.max(t,Math.min(e,i));var o0=.008333333333333333,a0={x:0,y:0,z:0,w:1},or=(i,t)=>i<<16|t,l0=or(1,15),c0=or(2,15),jv=or(4,1),Jv=or(8,2),Kv=or(4,3),h0={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function u0(i,t,e,n,s){let r={...h0[e]},o=new i.World({x:0,y:-t.g,z:0}),a=i.CoefficientCombineRule.Min,c=new Map,l=e==="swim";o.timestep=o0;let u=(L,G,y)=>L.setFriction(G).setRestitution(y).setFrictionCombineRule(a).setRestitutionCombineRule(a),d=L=>o.createCollider(u(L,1,1).setCollisionGroups(l0)),h=L=>({x:0,y:Math.sin(L/2),z:0,w:Math.cos(L/2)}),p=t.at.field;if(p){let L=new Float32Array(p.nx*p.nz);for(let A=0;A<p.nz;A++)for(let E=0;E<p.nx;E++)L[E*p.nz+A]=p.h[A*p.nx+E];let G=(p.nx-1)*p.step,y=(p.nz-1)*p.step;d(i.ColliderDesc.heightfield(p.nz-1,p.nx-1,L,{x:G,y:1,z:y}).setTranslation(p.x0+G/2,0,p.z0+y/2))}for(let L of t.solids){let G=(L.y1-L.y0)/2;if(!(G<=0))if(L.r)d(i.ColliderDesc.cylinder(G,L.r).setTranslation(L.x,L.y0+G,L.z));else if(L.slope){let y=[];for(let E of[-L.hx,L.hx])for(let _ of[-L.hz,L.hz])y.push(E,L.y0,_,E,L.y1+(_>0?L.slope:0),_);let A=i.ColliderDesc.convexHull(new Float32Array(y));A&&d(A.setTranslation(L.x,0,L.z).setRotation(h(L.yaw||0)))}else d(i.ColliderDesc.cuboid(L.hx,G,L.hz).setTranslation(L.x,L.y0+G,L.z).setRotation(h(L.yaw||0)))}l&&s!==null&&d(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let g=t.g>0?t.g:1;for(let L of t.props){L.c=L.home.c.slice(),L.rot=L.home.rot.slice();let[G,y,A]=L.c,E=L.rot,_=i.RigidBodyDesc.dynamic().setTranslation(G,y,A).setRotation({x:E[0],y:E[1],z:E[2],w:E[3]}).setLinearDamping((t.drag||0)+(L.drag||0)).setAngularDamping((t.drag||0)+(L.drag||0)+.15).setCcdEnabled(!!L.r).setGravityScale(L.g==null||!t.g?1:L.g/t.g),z=L.body=o.createRigidBody(_),O=Y=>o.createCollider(u(Y,L.fric,L.bounce).setCollisionGroups(c0),z);if(L.r){let Y=.6666666666666666*L.mass*L.r*L.r;O(i.ColliderDesc.ball(L.r).setMassProperties(L.mass,{x:0,y:0,z:0},{x:Y,y:Y,z:Y},a0))}else L.cone?(O(i.ColliderDesc.cuboid(L.hx,.02,L.hz).setTranslation(0,.02-L.hy,0).setMass(L.mass*.65)),O(i.ColliderDesc.cone(L.hy-.02,L.hx*.72).setTranslation(0,.02,0).setMass(L.mass*.35))):O(i.ColliderDesc.cuboid(L.hx,L.hy,L.hz).setMass(L.mass));c.set(z.handle,L),L.vol=L.r?4.19*L.r**3:L.cone?L.hx*L.hz*L.hy*2:L.hx*L.hy*L.hz*8,L.half=L.r||L.hy,L.was={x:0,y:0,z:0},z.sleep()}let T=L=>{let G=o.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(L.x,L.y+L.hy,L.z).setRotation(h(L.yaw||0)));return o.createCollider(u(i.ColliderDesc.cuboid(L.hx,L.hy,L.hz),1,.2).setCollisionGroups(l0),G),G},v=t.movers.map(L=>{let G=L(0);return[L,G&&T(G)]}),f=l?0:(r.tall-r.low-2*r.r)/2,m=l?0:r.low+r.r+f,b=o.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+m,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),S=o.createCollider(u(l?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(f,r.r),0,0).setMass(r.mass).setCollisionGroups(l?Kv:jv),b),P=l?S:o.createCollider(u(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-m,0).setCollisionGroups(Jv),b),M=l?null:new i.Ball(r.foot),x=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),C={x:0,y:-1,z:0},N={R:i,W:o,me:b,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},D=L=>{let G=L.parent()&&c.get(L.parent().handle);return!G||!F.has(G)};function R(L,G){let y=o.castShape(L,a0,C,M,0,m-r.foot+G,!0,void 0,void 0,void 0,b,D);if(!y)return null;let A=L.y-y.time_of_impact-r.foot,E=y.normal1;x.origin=L;let _=o.castRayAndGetNormal(x,m+G+.3,!0,void 0,void 0,void 0,b,D);if(_){let O=L.y-_.timeOfImpact;Math.abs(O-A)<.14&&(A=O,E=_.normal)}let z=(_&&Math.abs(L.y-_.timeOfImpact-A)<1e-6?_:y).collider.parent();return{y:A,n:E,b:z&&c.get(z.handle)||null,o:z}}let w=()=>{let L=!1;return o.contactPairsWith(S,()=>{L=!0}),L};function I(L,G){let y=null;return o.contactPairsWith(P,A=>{let E=A.parent(),_=E&&c.get(E.handle);if(!_||y)return;let z=!1;if(o.contactPair(P,A,q=>{q.numContacts()>0&&(z=!0)}),!z)return;let O=b.translation(),Y=E.translation();(Y.x-O.x)*L+(Y.z-O.z)*G>0&&(y=_)}),y}let F=new Set,B=(L,G)=>{for(let y=0;y<L.body.numColliders();y++)L.body.collider(y).setCollisionGroups(G)};function U(L,G,y,A,E){if(L.mass>6||L.half>.45)return;let _=(G.x*y.x+G.z*y.z)/A;N.time-L.seen<.05||(L.v0=_,L.jam=0),L.seen=N.time,!((L.jam+=E)<.1)&&(_<A*.8&&_-L.v0<.1&&(L.over=.7,F.add(L),B(L,or(2,7))),L.v0=_,L.jam=0)}let k=L=>{let G=L.parent()&&c.get(L.parent().handle);return!!G&&G.half>.38};N.sight=(L,G)=>{let y={x:G[0]-L[0],y:G[1]-L[1],z:G[2]-L[2]},A=o.castRay(new i.Ray({x:L[0],y:L[1],z:L[2]},y),1,!0,void 0,void 0,void 0,b,k);return A?Math.max(.12,A.timeOfImpact-.08):1};function V(L,G){let y=L.body,A=y.translation(),[E,_,z]=t.basis({rot:Object.values(y.rotation())}),O=(L.r||L.hx)/2,Y=(L.r||L.hy)/2,q=(L.r||L.hz)/2,J=Math.abs(E[1])*O+Math.abs(_[1])*Y+Math.abs(z[1])*q;for(let Z=0;Z<8;Z++){let j=Z&1?O:-O,nt=Z&2?Y:-Y,$=Z&4?q:-q,tt={x:A.x+E[0]*j+_[0]*nt+z[0]*$,y:A.y+E[1]*j+_[1]*nt+z[1]*$,z:A.z+E[2]*j+_[2]*nt+z[2]*$},st=Hl((s-tt.y+J)/(2*J),0,1);if(!st)continue;let ut=y.velocityAtPoint(tt),at=L.mass/8,xt=st*L.vol/8*1e3*t.g,pt=Math.min(.12,9*G*Math.sqrt(st));y.applyImpulseAtPoint({x:-ut.x*at*pt*.2,y:Math.min(xt,at*t.g*8)*G-ut.y*at*pt,z:-ut.z*at*pt*.2},tt,!0)}}N.go=(L,G,y)=>{let A=Math.max(1,Math.round(y/o0)),E=y/A,_={land:0,hit:0};o.timestep=E,N.push=0;for(let z=0;z<A;z++){let O=b.translation(),Y=b.linvel(),q=Y.x,J=Y.y,Z=Y.z,j=Math.hypot(G.x,G.z),nt=j>.1?I(G.x/j,G.z/j):null;N.touch=nt,nt&&!l&&U(nt,Y,G,j,E);for(let tt of F)(tt.over-=E)<=0&&(F.delete(tt),B(tt,c0));let $=r.push/r.mass*E;if(l){G.kick&&!z&&(q+=G.kick[0],J+=G.kick[1],Z+=G.kick[2]);let tt=1-Math.exp(-E*G.soft),st=(G.x-q)*tt,ut=(G.y-J)*tt,at=(G.z-Z)*tt;if(nt){let xt=Math.hypot(st,ut,at),pt=xt>$?$/xt:1;st*=pt,ut*=pt,at*=pt,N.push=Math.min(xt,$)/E*r.mass}q+=st,J+=ut,Z+=at}else{N.off-=E,G.up&&!z&&(N.on&&N.on.body.applyImpulseAtPoint({x:0,y:-r.mass*G.up,z:0},{x:O.x,y:O.y-m,z:O.z},!0),J=G.up+Math.max(0,J*.6),N.ground=!1,N.on=null,N.off=.12);let tt=O.y-m,st=R(O,N.ground?r.stick:.03);N.off>0&&st&&st.y<tt+.08&&(st=null);let ut=0,at=0;if(st&&(N.ground||J<=.5+Math.max(0,-(st.n.x*q+st.n.z*Z)/st.n.y))&&st.n.y>.35){N.ground||(_.land=Math.max(_.land,-J),st.b&&st.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,J),z:0},{x:O.x,y:st.y,z:O.z},!0),N.ground=!0,J=0),N.n=st.n,N.on=st.b;let K=0;if(st.o&&!st.o.isFixed()){let qt=st.o.velocityAtPoint({x:O.x,y:st.y,z:O.z});ut=qt.x,K=qt.y,at=qt.z}let Dt=Hl(-(st.n.x*(q-ut)+st.n.z*(Z-at))/st.n.y,-12,12),Xt=Hl((st.y-tt)*900+(Dt+K-J)*60,e==="bike"?-t.g:-90,160);J+=Xt*E,st.b&&st.o.applyImpulseAtPoint({x:0,y:-r.mass*Hl(Xt+t.g,0,30)*E,z:0},{x:O.x,y:st.y,z:O.z},!0)}else N.ground=!1,N.on=null,N.n={x:0,y:1,z:0},J-=t.g*E,G.cut&&J>1.6&&(J-=14*E);let xt=G.x+ut-q,pt=G.z+at-Z,yt=Math.hypot(xt,pt),Pt=nt?Math.min($,G.acc*E):(N.ground?G.acc:G.air)*E,Ot=yt>Pt?Pt/yt:1;nt&&(N.push=Math.min(yt,Pt)/E*r.mass),q+=xt*Ot,Z+=pt*Ot}b.setLinvel({x:q,y:J,z:Z},!0),N.on&&N.on.body&&N.on.body.wakeUp();for(let tt of v){let st=tt[0](N.time+E),ut=tt[1];if(!st||!ut){ut&&o.removeRigidBody(ut),tt[1]=st?T(st):null;continue}ut.setNextKinematicTranslation({x:st.x,y:st.y+st.hy,z:st.z}),ut.setNextKinematicRotation(h(st.yaw||0))}for(let tt of t.props){let st=tt.body;st.isSleeping()||(!l&&s!=null&&st.translation().y-tt.R<s&&V(tt,E),tt.was=st.linvel())}if(o.step(),N.time+=E,nt&&!l&&nt.mass<=6){let tt=b.linvel(),st=G.x/j,ut=G.z/j,at=q*st+Z*ut,xt=at*r.mass/(r.mass+nt.mass)-$,pt=tt.x*st+tt.z*ut;at>0&&pt<xt&&!w()&&b.setLinvel({x:tt.x+st*(xt-pt),y:Math.min(tt.y,Math.max(J,0)),z:tt.z+ut*(xt-pt)},!0)}for(let tt of t.props){let st=tt.body;if(st.isSleeping())continue;let ut=st.translation(),at=st.rotation(),xt=st.linvel();tt.c[0]=ut.x,tt.c[1]=ut.y,tt.c[2]=ut.z,tt.rot=[at.x,at.y,at.z,at.w];let pt=Math.hypot(xt.x-tt.was.x,xt.y-tt.was.y+t.g*E,xt.z-tt.was.z);pt>.5&&Math.hypot(ut.x-L.x,ut.z-L.z)<14&&(_.hit=Math.max(_.hit,pt)),(ut.y<-90||!Number.isFinite(ut.y))&&N.back(tt)}}return W(L),_};let W=L=>{let G=b.translation(),y=b.linvel();L.x=G.x,L.y=G.y-m,L.z=G.z,L.vx=y.x,L.vy=y.y,L.vz=y.z,L.air=!l&&!N.ground};return N.move=(L,G)=>{b.setTranslation({x:L.x,y:L.y+m,z:L.z},!0),G&&(b.setLinvel({x:0,y:0,z:0},!0),N.ground=!1,N.off=0,N.on=null)},N.back=L=>{let{c:G,rot:y}=L.home;L.c=G.slice(),L.rot=y.slice(),L.body.setTranslation({x:G[0],y:G[1],z:G[2]},!0),L.body.setRotation({x:y[0],y:y[1],z:y[2],w:y[3]},!0),L.body.setLinvel({x:0,y:0,z:0},!0),L.body.setAngvel({x:0,y:0,z:0},!0)},N.body=L=>{r.mass=L.mass+(e==="bike"?10:0),r.push=h0[e].push*L.mass*L.power/55,S.setMass(r.mass)},N.free=()=>{for(let L of t.props)L.body=null;o.free()},N}var Mi=(i,t,e)=>Math.max(t,Math.min(e,i)),no=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},Zv={real:()=>zh(!1),tria:$d,athlon:t0,home:()=>zh(!0)},$v={run:1.9,bike:3.4,swim:3};function f0(i,t){let e=Zv[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:u0(t,e.P,e.mode,n,e.water)}}function Gh(i,t){i.space.body(t);let e=Mi(t.power,.7,1.4);i.man={acc:e,top:e**.3,jump:e**.2}}var Pn=(i,t,e)=>i.ev.push({type:t,v:e});function Vh(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function Xh(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,o=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Pn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&i.space.move(e)}var Wh=(i,t)=>{t.land>.8&&Pn(i,"land",t.land),t.hit>0&&Pn(i,"bump",t.hit)};function ty(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Vh(n,t,e),n.warm=Mi(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let o=(5.4+1.3*n.warm)*i.man.top;n.coy=n.air?n.coy-e:.12;let a=0;n.buf>0&&n.coy>0&&(a=4.8*i.man.jump,n.buf=n.coy=0,Pn(i,"jump")),Wh(i,i.space.go(n,{x:t.x*o,z:t.z*o,acc:22*i.man.acc,air:7,up:a,cut:!t.hold},e));let c=Math.hypot(n.vx,n.vz),l=n.yaw;n.acc+=((c-n.v)/e-n.acc)*Math.min(1,e*8),n.v=c;let u=r>.1&&c<1?Math.atan2(t.x,t.z):c>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=no(n.yaw,u)*Math.min(1,e*12),n.bank+=(Mi(no(l,n.yaw)/e*c*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let d=Math.sin(n.yaw),h=Math.cos(n.yaw);n.slope+=((s.at(n.x+d,n.z+h)-s.at(n.x-d,n.z-h))/2-n.slope)*Math.min(1,e*6),Xh(i,e)}function ey(i,t,e){let n=i.b,s=i.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));Vh(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let a=0,c=0;if(o>.1){a=no(n.yaw,Math.atan2(t.x,t.z));let m=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),b=Mi(a*5,-m,m)*e;n.yaw+=b,c=b/e*n.v*.055}n.bank+=(Mi(c,-.55,.55)-n.bank)*Math.min(1,e*7);let l=(n.boost>0?15:10.5)*i.man.top,u=o*l*(Math.abs(a)>1.2?.35:1);n.coast=o<.1,n.air||(n.v+=Mi(u-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5*i.man.acc)*e)-n.slope*r.g*.32*e,n.v=Mi(n.v,0,18));let d=0;n.buf>0&&!n.air&&(d=3.6*i.man.jump,n.buf=0,Pn(i,"jump"));let h=Math.sin(n.yaw),p=Math.cos(n.yaw),g=n.v;Wh(i,i.space.go(n,{x:h*n.v,z:p*n.v,acc:45,air:3,up:d},e));let T=n.vx*h+n.vz*p;T<n.v*.6&&(g>5&&Pn(i,"bump",g),n.v=Math.max(o>.1?1.2:0,T));let v=(r.floor(n.x+h*.6,n.z+p*.6,n.y)-r.floor(n.x-h*.6,n.z-p*.6,n.y))/1.2;n.slope+=((n.air?0:Mi(v,-1,1))-n.slope)*Math.min(1,e*9);let f=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(f-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(m=>{n.boost<1&&Math.hypot(m.x-n.x,m.z-n.z)<m.r+.6&&Math.abs(n.y+.8-m.y)<m.r&&(n.boost=1.6,m.hit=i.t,Pn(i,"ring",m))}),Xh(i,e)}function ny(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Vh(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let c=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*c,Math.sin(n.pitch),Math.cos(n.yaw)*c]).map(u=>u*4.2),Pn(i,"swish")}let o=3.7*i.man.top;Wh(i,i.space.go(n,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),Xh(i,e);let a=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(a,n.vy),a>.25){let c=n.yaw;n.yaw+=no(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Mi(no(c,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,a)):0)-n.pitch)*Math.min(1,e*4)}var iy={run:ty,bike:ey,swim:ny};function d0(i,t,e,n){if(i.over)return;let s=i.b,r=i.w;i.t+=n,iy[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),r.lights.forEach((c,l)=>{if(t.lit.includes(l))return;(c.float?Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z):Math.abs(c.y-s.y)<2.5?Math.hypot(c.x-s.x,c.z-s.z):99)<$v[s.mode]&&s0(t,l)&&(s.joy=2.5,Pn(i,"light",l),Hh(t)&&Pn(i,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?Hh(t)?(i.over=!0,Pn(i,"gate")):i.near||(i.near=!0,Pn(i,"shut",r.lights.length-t.lit.length)):a>o.r+3&&(i.near=!1)}function p0(i,t){let e=null,n=1e9;i.w.lights.forEach((r,o)=>{if(t.lit.includes(o))return;let a=Math.hypot(r.x-i.b.x,r.z-i.b.z);a<n&&(n=a,e={x:r.x,y:r.y+(r.float?0:1.2),z:r.z,n:o})});let s=i.w.gate;return e||{x:s.x,y:s.y+(s.up?0:1.6),z:s.z,n:-1}}var Yh=127.27272727272727,g0="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",vb=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),m0=.1;function x0(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,o=null,a=0,c=null,l=0,u=()=>r||(r=fetch(n).then(h=>{if(!h.ok)throw new Error(n+" "+h.status);return h.arrayBuffer()}).then(h=>new Promise((p,g)=>i.decodeAudioData(h,p,g))).then(h=>{let p=h.getChannelData(0),g=0,T=0;for(let v=0;v<h.sampleRate*.25;v++){let f=Math.abs(p[v]);f>T&&(T=f,g=v)}a=g/h.sampleRate+.45-5e-4,o=h}).catch(h=>{throw r=null,h})),d=(h,p)=>{let g=i.currentTime;h.g.gain.cancelScheduledValues(g),h.g.gain.setTargetAtTime(0,g,p/3),h.s.stop(g+p*2)};return{load:u,async play(h=0,p=.05){let g=++l;if(await u(),g!==l)return;c&&d(c,.15);let T=i.createBufferSource(),v=i.createGain(),f=i.currentTime+.02;h=Math.max(0,h)%Yh,T.buffer=o,T.loop=!0,T.loopStart=a+m0,T.loopEnd=a+m0+Yh,T.connect(v),v.connect(s),v.gain.setValueAtTime(0,f),v.gain.linearRampToValueAtTime(1,f+p),T.start(f,a+h),c={s:T,g:v,t:f,at:h}},stop(h=.8){l++,c&&(d(c,h),c=null)},volume(h,p=.3){s.gain.setTargetAtTime(h,i.currentTime,p/3)},get now(){return c?(c.at+Math.max(0,i.currentTime-c.t))%Yh:null}}}var sy={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},qh={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function v0(){let i=null,t,e,n=null,s=!0,r="",o=null,a=!1,c=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let T=i.createDynamicsCompressor();t.connect(T),T.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let v=e.getChannelData(0),f=0;for(let m=0;m<v.length;m++)f=f*.6+(Math.random()*2-1)*.4,v[m]=f}i.resume()}catch{i=null}},l=()=>{o||(o=x0(i,t,{dir:"music/"})),a=!0,o.play(0,1.2).then(()=>{a?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):o.stop(.1)}).catch(()=>{})},u=()=>{if(a=!1,o&&o.stop(),n){let T=n;n=null,T.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>T.all.forEach(v=>{try{v.stop()}catch{}}),2500)}},d=T=>{if(r=T,!i||!s)return;u();let v=i.createGain(),f=i.currentTime,m=[];v.gain.value=0,v.gain.setTargetAtTime(1,f,1.6),v.connect(t);let b=i.createBiquadFilter();b.type="lowpass",b.frequency.value=T==="athlon"?520:1300;let S=i.createGain();b.connect(S),S.connect(v),sy[T].forEach((C,N)=>{for(let D of[-3,4]){let R=i.createOscillator(),w=i.createGain(),I=i.createOscillator(),F=i.createGain();R.type=N?"triangle":"sine",R.frequency.value=C/(N?1:2),R.detune.value=D,w.gain.value=.017,I.frequency.value=.05+N*.023+(D>0?.011:0),F.gain.value=.013,I.connect(F),F.connect(w.gain),R.connect(w),w.connect(b),R.start(),I.start(),m.push(R,I)}});let P=i.createBufferSource(),M=i.createBiquadFilter(),x=i.createGain();P.buffer=e,P.loop=!0,M.type="lowpass",M.frequency.value=qh[T][0],x.gain.value=qh[T][1],P.connect(M),M.connect(x),x.connect(v),P.start(),m.push(P),n={g:v,all:m,n:x,f:M,k:T,ch:S},l()},h=(T,v,f,m,b)=>{let S=i.currentTime+v,P=i.createOscillator(),M=i.createGain();P.type=b||"sine",P.frequency.value=T,M.gain.setValueAtTime(0,S),M.gain.linearRampToValueAtTime(m,S+.012),M.gain.exponentialRampToValueAtTime(1e-4,S+f),P.connect(M),M.connect(t),P.start(S),P.stop(S+f+.05)},p=(T,v,f,m)=>{let b=i.currentTime,S=i.createBufferSource(),P=i.createBiquadFilter(),M=i.createGain();S.buffer=e,S.playbackRate.value=.8+Math.random()*.4,P.type="bandpass",P.frequency.value=T,P.Q.value=m||.8,M.gain.setValueAtTime(f,b),M.gain.exponentialRampToValueAtTime(1e-4,b+v),S.connect(P),P.connect(M),M.connect(t),S.start(b,Math.random()),S.stop(b+v)},g=()=>i&&s&&i.state==="running";return{start:c,world:d,stop:u,get tune(){return o&&o.now},get on(){return s},set(T){s=T,T?(c(),r&&d(r)):i&&(u(),i.suspend())},hide(T){i&&(T?i.suspend():s&&i.resume())},speed(T){g()&&n&&n.n.gain.setTargetAtTime(qh[n.k][1]*(1+T*.32),i.currentTime,.2)},step(T){g()&&p(170+Math.random()*60,.09,.1+T*.025,1.1)},jump(){g()&&p(520,.22,.1)},land(T){g()&&p(110,.2,Math.min(.5,.12+T*.04),.9)},bump(T){g()&&p(260+Math.random()*200,.12,Math.min(.4,.1+T*.04),2)},swish(){g()&&p(380,.7,.22,.5)},ring(){g()&&(p(1400,.7,.2,.6),h(587,0,.6,.06),h(880,.07,.7,.06))},lamp(T){if(!g())return;let v=[523.3,659.3,784,1046.5,1318.5];for(let f=0;f<=T+1;f++)h(v[f],f*.11,1.5,.12),h(v[f]*2,f*.11,.7,.03)},gate(){g()&&[261.6,392,523.3,659.3,784,1046.5].forEach((T,v)=>h(T,v*.09,2.2,.08,"triangle"))}}}var ry="vendor/rapier.js",Jh=null,de=i=>document.getElementById(i),M0="triathlon-worlds-v1",Qh=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,oy=i=>Math.atan2(Math.sin(i),Math.cos(i)),iu={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},A0={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4"},ay={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},Kh=new URLSearchParams(location.search),Ai=id(),Ue=v0(),Re={world:"real",who:"rina",sound:!0};try{Object.assign(Re,JSON.parse(localStorage.getItem(M0))||{})}catch{}Kh.get("world")&&(Re.world=Kh.get("world"));iu[Re.world]||(Re.world="real");A0[Re.who]||(Re.who="rina");var b0=()=>{try{localStorage.setItem(M0,JSON.stringify(Re))}catch{}},Vi=null,w0=null,be=null,ii=null,cs=null,bn="load",Vl=0,Zh=0,$h=0,y0={},io=(i,t)=>{de("say").textContent=i,de("say").style.opacity=1,$h=t||3},su=()=>{for(let[i,t]of[["worlds","world"],["who","who"]])for(let e of de(i).children)e.setAttribute("aria-pressed",e.dataset.v===Re[t]);de("snd").textContent=Re.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057"};function ly(i){let t=document.documentElement;t.style.setProperty("--bg",Qh(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Qh(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Qh(i.bg)}function ru(){be&&be.space.free(),ii=r0(Re.world),be=f0(Re.world,Jh),cs&&Gh(be,cs.body),Vi.world(be),ly(be.w.pal),Ai.reset(be.b),de("dots").innerHTML=be.w.lights.map(()=>"<i></i>").join(""),T0()}function S0(){cs=y0[Re.who]||(y0[Re.who]=w0.make(Re.who)),Vi.setHero(cs),be&&Gh(be,cs.body)}var T0=()=>{[...de("dots").children].forEach((i,t)=>{i.className=t<ii.lit.length?"on":""}),de("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${ii.lit.length} / ${be.w.lights.length}`)},ou=rd({canvas:de("cv"),stick:de("stick"),button:de("act"),on:()=>bn==="play",look:(i,t)=>Ai.look(i,t)});function E0(){Re.sound&&(Ue.start(),Ue.world(be.w.sound)),bn="play",document.body.className="play",de("top").hidden=!0;for(let i of["bar","near","act"])de(i).hidden=!1;de("act").textContent=iu[Re.world][2],document.activeElement.blur(),Ai.reset(be.b),io(ay[be.b.mode][matchMedia("(pointer:coarse)").matches?1:0],7)}function Xl(i){bn="top",ou.calm(),document.body.className="",de("top").hidden=!1;for(let t of["bar","near","act"])de(t).hidden=!0;de("say").style.opacity=0,de("lead").textContent=i||de("lead").dataset.v,Ue.stop&&Ue.on&&cy(),ru(),de("go").focus({preventScroll:!0})}var cy=()=>{try{Ue.stop()}catch{}},_0={light:i=>{T0(),Ue.lamp(ii.lit.length),ii.lit.length<be.w.lights.length&&io(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u3042\u3068${be.w.lights.length-ii.lit.length}\u3064`)},open:()=>io("\u706F\u304C3\u3064\u3068\u3082\u3063\u305F\u3002\u9580\u304C\u958B\u3044\u305F",5),shut:i=>io(`\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u304C\u3042\u3068${i}\u3064`),splash:()=>{Ue.swish(),io("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Ue.jump(),land:i=>Ue.land(i),bump:i=>Ue.bump(i),swish:()=>Ue.swish(),ring:()=>Ue.ring(),gate:()=>{Ue.gate(),bn="end",setTimeout(()=>Xl("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}};function tu(i){Vl+=i;let t=be.b;if(bn==="play"){let e=ou.read();t.mode!=="swim"&&e.qe&&Ai.look(-e.qe*1.9*i,0),d0(be,ii,Ai.steer(e,t.mode),i),Ai.step(t,e,i);for(let n of be.ev.splice(0))_0[n.type]&&_0[n.type](n.v);Ue.speed(t.v)}cs.set({...t,joy:t.joy>0},Vl,i),bn==="play"&&cs.hit&&t.mode==="run"&&!t.air&&Ue.step(t.v),$h>0&&($h-=i)<=0&&(de("say").style.opacity=0)}function eu(i){if(Ai.place(Vi.cam,be,i,bn==="top",Vl),Vi.draw(be,ii,Vl,i),bn!=="play")return;let t=p0(be,ii),e=be.b,n=Math.hypot(t.x-e.x,t.z-e.z,e.mode==="swim"?t.y-e.y:0),s=e.mode==="swim"&&Math.abs(t.y-e.y)>4?t.y>e.y?"\uFF08\u4E0A\u306E\u307B\u3046\uFF09":"\uFF08\u4E0B\u306E\u307B\u3046\uFF09":"";de("dist").textContent=`${t.n<0?"\u9580":"\u706F"}\u307E\u3067 ${Math.round(n)}m${s}`,de("arw").setAttribute("transform",`rotate(${(-oy(Math.atan2(t.x-e.x,t.z-e.z)-Ai.yaw)*57.2958).toFixed(1)})`)}var nu=2,Gl=0,jh=0,au=()=>Vi.size(innerWidth,innerHeight,nu);function C0(i){requestAnimationFrame(C0);let t=i-Zh,e=Math.min(.05,t/1e3);Zh=i,!(document.hidden||!be)&&(++jh>40&&t<300&&(Gl+=(t-Gl)*.04,Gl>30&&nu>.8&&jh>100&&(nu-=.4,jh=0,Gl=0,au())),tu(e),eu(e))}de("worlds").innerHTML=Object.entries(iu).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");de("who").innerHTML=Object.entries(A0).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");de("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||bn!=="top")return;let e=t.parentNode.id==="who"?"who":"world";Re[e]!==t.dataset.v&&(Re[e]=t.dataset.v,b0(),su(),e==="who"?S0():ru())});de("go").addEventListener("click",()=>{bn==="top"&&E0()});de("back").addEventListener("click",()=>Xl());de("snd").addEventListener("click",()=>{Re.sound=!Re.sound,b0(),su(),Ue.set(Re.sound),Re.sound&&Ue.world(be.w.sound),de("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&bn==="play"&&Xl()});addEventListener("resize",()=>Vi&&au());document.addEventListener("visibilitychange",()=>Ue.hide(document.hidden));de("piano").textContent=g0;(async()=>{su();try{Vi=nd(de("cv"))}catch{de("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([Od("frame.bin?v=2"),import(new URL(ry,location.href).href)]);w0=i,Jh=t.default,await Jh.init()}catch(i){de("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}Re.sound||Ue.set(!1),au(),ru(),S0(),bn="top",de("go").disabled=!1,de("go").textContent="\u3053\u306E\u4E16\u754C\u3078\u5165\u308B",window.__tri={V:Vi,C:Ai,inp:ou,tick:tu,draw:eu,play:E0,title:Xl,snd:Ue,get G(){return be},get S(){return ii},get mode(){return bn}},Kh.has("still")?(tu(1/60),eu(1/60)):requestAnimationFrame(i=>{Zh=i,C0(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
