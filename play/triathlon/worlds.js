(()=>{var cg=Object.create;var Hf=Object.defineProperty;var lg=Object.getOwnPropertyDescriptor;var hg=Object.getOwnPropertyNames;var ug=Object.getPrototypeOf,fg=Object.prototype.hasOwnProperty;var Gf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Wn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var dg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hg(t))!fg.call(i,s)&&s!==e&&Hf(i,s,{get:()=>t[s],enumerable:!(n=lg(t,s))||n.enumerable});return i};var Yn=(i,t,e)=>(e=i!=null?cg(ug(i)):{},dg(t||!i||!i.__esModule?Hf(e,"default",{value:i,enumerable:!0}):e,i));var xl=Wn((BS,gl)=>{(function(i){"use strict";let t=(u,p,m)=>u.map((_,v)=>_+p[v]*(m??1)),e=(u,p)=>u.map((m,_)=>m-p[_]),n=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],o=(u,p,m)=>u.map((_,v)=>_+(p[v]-_)*m),a=(u,p,m)=>u+(p-u)*m,l=(u,p,m)=>Math.max(p,Math.min(m,u)),c={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function h(u,p,m){let _=s(o(p,s(t(u,p,.42)),m)),v=n(_,u),d=l(v,-.342,.588),g=s(r(u,[1,0,0])),T=e(_,u.map(A=>A*v)),w=n(T,g)>.02?s(T):g;return s(t(w.map(A=>A*Math.sqrt(1-d*d)),u,d))}function f(u,p){let m=u.q,_=s(m.sp),v=(k,F,M)=>{let S=[Math.cos(F),M||0,-Math.sin(F)],B=n(k,S);return s(e(S,[k[0]*B,k[1]*B,k[2]*B]))},d=s([Math.cos(m.pt||0),m.pdrop||0,-Math.sin(m.pt||0)]),g=v(_,m.pt||0,(m.pdrop||0)*.6),T={};T.pel=[0,0,0],T.wai=t(T.pel,_,c.lo);let w=s(m.ch),A=v(w,m.tw||0,-(m.pdrop||0)*.5),y=r(A,w),x=s(m.hd);T.che=t(T.wai,w,c.up),T.nec=t(t(T.che,s(o(w,x,.4)),c.neck),y,.008),T.hea=t(t(T.nec,x,c.head*.92),[0,0,1],.012);for(let[k,F]of[["L",1],["R",-1]]){let M=m["g"+k]||0,S=s(m["a"+k]),B=Math.max(0,S[1]+.25);T["sh"+k]=t(t(t(T.che,A,(c.sh-B*.022)*F),w,-.034+B*.05+(m.br||0)*.02),y,M),T["el"+k]=t(T["sh"+k],S,c.ua);let C=s(m["f"+k]);T["wr"+k]=t(T["el"+k],C,c.fa),T["fd"+k]=C,T["ha"+k]=t(T["wr"+k],C,.075),T["hi"+k]=t(t(T.pel,d,c.hip*F),_,-.03);let P=s(m["t"+k]),G=s(m["s"+k]);T["kn"+k]=t(T["hi"+k],P,c.thigh),T["an"+k]=t(T["kn"+k],G,c.shin);let j=m["p"+k],$=m["y"+k]||0,q=[Math.sin($),0,Math.cos($)],tt=s(e(q,[G[0]*n(q,G)*.3,G[1]*n(q,G)*.3,G[2]*n(q,G)*.3])),J=m["d"+k]?s(m["d"+k]):h(G,q,l(j,0,1)),K=s(r([1,0,0],J));!m["d"+k]&&K[1]>0&&Math.abs(K[1])>.02&&j<.2&&K.forEach((at,ot)=>K[ot]=-at);let it=n(K,G)<0?K.map(at=>-at):K;T["fw"+k]=J,T["so"+k]=it,T["tw"+k]=m["e"+k]?s(m["e"+k]):s(t(J,it,-.62*l(j,0,1)*(G[2]<-.1&&G[1]<-.5?1:.25))),T["he"+k]=t(t(T["an"+k],J,-.052),it,c.ank),T["ba"+k]=t(t(T["an"+k],J,.098),it,c.ank),T["to"+k]=t(T["ba"+k],T["tw"+k],.062),T["b0"+k]=T["he"+k],T["b1"+k]=t(T["ba"+k],it,.004),T["b2"+k]=T["to"+k]}let E=9;for(let k of["b0L","b1L","b2L","b0R","b1R","b2R"])E=Math.min(E,T[k][1]);u.lo!=null&&(E=u.lo);let L=m.w>=0?a(T.anL[2],T.anR[2],m.w):0,U=Math.cos(u.yaw),W=Math.sin(u.yaw),R=Math.cos(u.bank||0),D=Math.sin(u.bank||0),O=k=>{let F=k[1]-E,M=k[0]*R-F*D,S=k[0]*D+F*R,B=k[2]-L;return[M*U+B*W+p[0],S,-M*W+B*U+p[2]]},b=O([0,0,0]),I=k=>e(O(k),b),z={},V=/^(so|fw|tw|fd)[LR]$/;for(let k in T)z[k]=V.test(k)?I(T[k]):O(T[k]);z.low=E,z.up=I(_),z.left=I(g),z.cu=I(w),z.cl=I(A),z.cf=I(y),z.pf=I(r(g,_)),z.hu=I(x);let X=m.hy||0,N=[Math.sin(X),0,Math.cos(X)],H=n(x,N);return z.hf=I(s(e(N,x.map(k=>k*H)))),z.bodyL=I([1,0,0]),z.ground=[p[0],0,p[2]],z}i.LightJoints={L:c,joints:f},typeof gl<"u"&&gl.exports&&(gl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var sp=Wn((NS,vl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Gf<"u"&&xl();function s(r,o,a,l){let c=l!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,h=a||0,f=Object.assign({},c,{ch:[c.ch[0],c.ch[1],c.ch[2]-.012*h],br:.25*h});return n.joints({q:f,yaw:o||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof vl<"u"&&vl.exports&&(vl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var rp=Wn((FS,yl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,l=9.8,c=.052,h=.062,f=(F,M,S)=>Math.max(M,Math.min(S,F)),u=(F,M,S)=>F+(M-F)*S,p=F=>(F=f(F,0,1),F*F*(3-2*F)),m=F=>(F%1+1)%1,_=F=>{let M=Math.hypot(...F)||1;return F.map(S=>S/M)},v=(F,M,S)=>_(F.map((B,C)=>u(B,M[C],S)));function d(F,M){let S=0;for(;S<F.length-2&&F[S+1][0]<=M;)S++;let B=F[S],C=F[S+1],P=F[S-1]||[2*B[0]-C[0],B[1]],G=F[S+2]||[2*C[0]-B[0],C[1]],j=C[0]-B[0],$=f((M-B[0])/j,0,1),q=(C[1]-P[1])/(C[0]-P[0])*j,tt=(G[1]-B[1])/(G[0]-B[0])*j,J=$*$,K=J*$;return(2*K-3*J+1)*B[1]+(K-2*J+$)*q+(-2*K+3*J)*C[1]+(K-J)*tt}let g={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},T=F=>Math.min(.62+.205*F,1.6+.051*F),w=F=>Math.min(.95,.59+.055*F),A=5.4,y=(n+s)*.997,x=64,E=.17,L=-.27,U=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function W(F,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},g,F),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:E,b:2,g:!0},R:{z:L,b:22,g:!0}}}}function R(F,M){let S=U[0],B=U[1],C=p(M),P=u(S.px,B.px,C);F.on=!1,F.set=C,F.f.L.z=E-P,F.f.R.z=L-P,F.slope=0,F.load=1,F.f.L.b=u(S.bL,B.bL,C),F.f.R.b=u(S.bR,B.bR,C),F.px=P*F.size}function D(F){F.on=!0,F.t=0,F.ph=.5,F.acc=.9,F.f.L.g=!0,F.f.R.g=!1,F.f.L.len=F.f.L.z+.5,F.f.L.z0=F.f.L.z,F.f.R.u0=.5,F.f.L.b0=null}let O=(F,M,S,B)=>4+1.55*Math.max(0,F-5.5)+Math.atan(M/l)/t+Math.atan(.0049*S*Math.abs(S)/l)/t+B*(B>0?26:17),b=F=>-.05-.27*Math.max(0,F.acc)+.16*Math.max(0,-F.acc)+(F.CL||w(F.v))*.47,I=F=>p(Math.max(0,F.acc)/.5),z=3.9;function V(F,M,S){let B=Math.max(0,M.v)/F.size;F.t+=S,F.v=B,F.acc+=(f((M.a||0)/A,-.6,1)-F.acc)*(1-Math.exp(-S/.1)),F.slope+=((M.slope||0)-F.slope)*(1-Math.exp(-S/.15)),F.tired=M.tired||0;let C=F.slope;F.SL=u(T(B),Math.min(T(B),Math.max(.6,B/z)),F.on?I(F):0)*F.st.len*(1-.6*C)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),F.CL=w(B)*(1+1.2*C)*(1+.1*F.tired),F.sd=f(F.CL/(2*F.SL),.12,.42);let P=B*S,G=F.ph;F.hit="";let j=M.hop;if(F.pre=0,F.leap){let $=F.leap;F.sd=$.c2/2,F.ph+=S*(1-$.c2)/2/$.tf,Math.floor(F.ph*2)>$.n&&(F.leap=null,F.abs=1,F.absT=$.tf)}else{let $=f(F.sd*2,.05,.98),q=m(F.ph*2);if(F.abs&&q>$&&(F.abs=0),j&&j.id!==F.did&&F.on){let J=j.d/F.size,K=m($-q),it=Math.max(0,Math.round(J/F.SL-K)),at=(K+it)*F.SL;at>.12&&(F.SL*=f(J/at,.84,1.18)),it===0&&q<$&&(F.pre=1,F.preT=j.tf)}F.ph+=P/(2*F.SL);let tt=m(F.ph*2);F.pre&&tt>=$&&(F.leap={tf:j.tf,c2:$,n:Math.floor(F.ph*2)},F.did=j.id,F.pre=0)}for(let $ of["R","L"]){let q=$==="R"?0:.5,tt=m(F.ph+q),J=m(G+q),K=F.f[$];tt<J&&(K.g=!0,K.out=!1,K.z=b(F),K.z0=K.z,K.len=F.CL,F.hit=$==="R"?"right":"left",F.n++),K.g&&(K.z-=P,K.s=f((K.z0-K.z)/K.len,0,1),(K.out||K.z<=K.z0-K.len||tt>=Math.max(F.sd,.44))&&(K.g=!1,K.u0=Math.min(tt,.6)))}}let X=(F,M)=>(M*15+4*(1-p(F/.25)))*(1-p((F-.3)/.2))+(58+8*M)*Math.pow(p((F-.34)/.86),1.05);function N(F,M,S,B,C){let P=Math.atan(C||0);B-=F*(C||0);let G,j,$,q;do G=M*t-P,j=F-a*Math.cos(G)+o*Math.sin(G)-S,$=B-(a*Math.sin(G)+o*Math.cos(G)+.004),q=Math.hypot(j,$),M+=.4;while(q>y&&j<0&&M<x);let tt=q>y;return q=f(q,.3,y),{th:(Math.atan2(j,$)+Math.acos(f((n*n+q*q-s*s)/(2*n*q),-1,1)))/t,out:tt,kn:180-Math.acos(f((n*n+s*s-q*q)/(2*n*s),-1,1))/t,b:G}}function H(F,M){M=M||{};let S=F.st,B=F.v,C=Math.max(0,F.acc),P=Math.max(0,-F.acc),G=M.tired||0,j=F.on&&M.dig||0,$=j*(1-G*.28),q=I(F),tt=F.on?p((j-.62)/.34)*(1-G*.25)*(1-.6*q):0,J=M.br||0,K=F.slope,it=F.sd,at=f(B/6.5,0,1.1),ot=m(F.ph),dt=U[0],ut=U[1],yt=S.rd||{},It=qt=>u(dt[qt],ut[qt]+(yt[qt]||0),F.set),Lt=F.on?p(F.t/.42):0,et=Math.cos(e*2*ot),bt=F.on?f(.35+B/4,0,1):0,Tt=O(B*F.size,F.acc*A*F.size,M.wind==null?B*F.size:M.wind,K)+S.lean+15*q+2.2*et*at,Gt=Tt*.93-3*et*at+G*4+$*1.5-J*2.2,vt=Math.min(Tt*.42,22)-4+G*2.5*(1+Math.sin(e*2*ot)*.8)-J*1.5*(j+G)+S.head,fe=.17*bt*S.twist*Math.cos(e*(ot-.8))*(1+C*.5+$*.2),Yt=-fe*(1.75+.95*$+.45*tt+.4*G),Ht=F.SL/Math.max(1.2,B),Z=m(ot*2),Y=f(it*2,.05,.98),ct=Ht*Y,wt=F.leap?F.leap.tf:Ht-ct,xt=F.leap?Math.sin(Math.PI*f((Z-Y)/(1-Y),0,1)):0,Pt=l*wt/2,Rt=.835-.085*C-.012*G,pt=(Z-Y)/(1-Y)*wt,gt=qt=>Math.min(.1,l*qt/2*ct/Math.PI*1.1),Ct=Math.min(.05,Pt*ct/Math.PI*1.25+.006)*S.bounce*(1+G*.3),kt=p(Z/Y),nt=F.pre?u(Ct,Math.max(Ct,gt(F.preT)),kt):F.abs?u(Math.max(Ct,gt(F.absT)),Ct,kt):Ct,mt=Math.sin(Math.PI*f(Z/Y,0,1));F.load=F.on?Z<Y?1+nt*Math.pow(Math.PI/ct,2)/l*mt:0:1;let _t=Z<Y?Rt-nt*mt:Rt+(Pt*pt-l*pt*pt/2)*(F.leap?1:S.bounce);Tt+=3*xt,Gt-=2*xt,Lt<1&&(Tt=u(It("sp"),Tt,Lt),Gt=u(It("ch"),Gt,Lt),vt=u(It("hd"),vt,Lt),fe=u(It("pt"),fe,Lt),Yt=u(It("tw"),Yt,Lt),_t=u(It("Y"),_t,Lt));let At=Z<Y?Math.sin(Math.PI*Z/Y):0,Nt=ot<.5?-1:1,zt=Nt*(.022*At*at+.03*G*Math.sin(Math.PI*Z))*Lt,$t=Nt*.07*At*at*Lt,Mt={w:-1,hy:0,ph:ot,amp:1,roll:0,pt:fe,tw:Yt,pdrop:$t,px:F.on?0:F.px||0},ae=(qt,ye)=>[qt,-Math.cos(ye),Math.sin(ye)],Jt=(25+5.6*Math.min(B,7.6))*S.knee*(1-G*.13)+C*6+$*(19-15*q)+tt*9+K*90,Ft=(52+10*Math.min(B,7.4))*S.kick*(1-G*.07)-C*24+$*8+tt*6;for(let[qt,ye,wn]of[["R",-1,0],["L",1,.5]]){let we=F.f[qt],Ts=m(ot+wn),$s=[Math.sin(ye*.05),0,Math.cos(.05)],tr=-.03*Math.sin(Tt*t)-Math.sin(fe)*r*ye,er=_t-.03*Math.cos(Tt*t),Ze,Rn,Pn;Mt["y"+qt]=ye*.05;let nr=Ye=>[$s[0]*Math.cos(Ye),-Math.sin(Ye),Math.cos(Ye)];if(we.g){F.on&&(we.b=F.n<1&&qt==="L"?u(we.b0=we.b0==null?we.b:we.b0,62,p((we.s||0)/.95)):X(we.s||0,C)+60*K*(1-p((we.s||0)/.3)));let Ye=N(we.z,we.b,tr,er,K);Ze=Ye.th,Rn=Ye.kn,Pn=nr(Ye.b),we.th=Ze,we.kn=Rn,we.ba=Ye.b,we.out=Ye.out&&F.on&&we.z<0,Mt["e"+qt]=[$s[0],K-.02,1],Mt["p"+qt]=f(Ye.b/1.1,0,1)}else{let Ye=we.u=f((Ts-(we.u0||0))/(1-(we.u0||0)),0,1),Q=.17*bt*S.twist*Math.cos(e*(wn-.8+(ye<0,0)))*(1+C*.5),st=N(b(F),X(0,C)+60*K,-.03*Math.sin(Tt*t)-Math.sin(Q)*r*ye,Rt-.03,K),ft={th:we.th,kn:we.kn};if(ft.th==null){let ce=N(we.z,we.b,tr,er,K);ft.th=we.th=ce.th,ft.kn=we.kn=ce.kn}let lt=Math.max(Jt,st.th+8),ht=Math.max(Ft,ft.kn+10);Ze=d([[-.1,ft.th+7],[0,ft.th],[.1,ft.th+1-6*tt],[.3,u(ft.th,lt,.36-.05*tt)],[.55,lt*.94],[.68,lt],[.84,u(lt,st.th,.45)],[1,st.th],[1.1,st.th-9]],Ye),Rn=d([[-.1,ft.kn-4],[0,ft.kn],[.14,u(ft.kn,ht,.6-.12*tt)],[.36,ht],[.56,ht*.9],[.76,u(ht,st.kn,.55)],[.92,Math.max(9,u(ht,st.kn,.97))],[1,st.kn],[1.1,st.kn+6]],Ye),xt&&(Ts>.5?(Ze+=20*xt,Rn=Math.max(8,Rn-6*xt)):(Ze-=9*xt,Rn+=16*xt));let Dt=we.ba==null?we.b*t:we.ba,Xt=st.b,Bt=.045*Math.sin(Math.PI*f(Ye,0,1)),Ut=0,Kt,Zt;do{let ce=(Ze-Rn)*t,Qt=ce+(88-36*Math.exp(-Ye*9))*t;Pn=v(v([$s[0]*.8,-Math.cos(Qt),Math.sin(Qt)],nr(Dt),1-p(Ye/.22)),nr(Xt),p((Ye-.66)/.34)),Zt=v([$s[0],K-.02,1],Pn,p(Ye/.16));let le=er-n*Math.cos(Ze*t)-s*Math.cos(ce),Fe=Math.hypot(Pn[0],Pn[2]),Se=-o*Fe*(Pn[2]<0?-1:1);Kt=Math.min(le+Se-c*Pn[1],le+Se+a*Pn[1],le+Se+a*Pn[1]+h*Zt[1])-Bt-K*(tr+n*Math.sin(Ze*t)+s*Math.sin(ce)),Kt<0&&(Ze+=Math.min(3,-Kt*90),Rn+=Math.min(6,-Kt*180))}while(Kt<-.001&&++Ut<14);Mt["p"+qt]=.2,Mt["e"+qt]=Zt}Mt["d"+qt]=Pn,Mt["t"+qt]=ae(-ye*.05+ye*.03*G,Ze*t),Mt["s"+qt]=ae(-ye*.015,(Ze-Rn)*t);let is=Math.cos(e*(Ts-.29)),Xn=is*(1+.3*$*(1-is*is)),Es=-ye*(M.bend||0),Cs=(14+26*at+C*15+$*25+tt*12)*S.arm*(1-G*.16)*(Es>0?1+.22*Es:1+.32*Es),$r=k(F,qt),Li=-13-27*q+Cs*(1-.24*q)*Xn+(Xn>0?3:0)-4*$,ir=93+S.elbow+(11+24*$)*Math.max(0,Xn)+11*Math.min(0,Xn)-14*Math.exp(-Math.pow((Xn+.1)/.35,2))-G*6-$*10*Math.max(0,-Xn),to=.16+.12*Math.max(0,-Xn)+G*.16+S.out+.12*Math.max(0,Es)+.2*xt,sr=F.on?p(F.t/.3):0;Li=u($r[0],Li,sr),to=u($r[1],to,sr),ir=u($r[2],ir,sr);let oa=(Li+ir)*t;Li*=t,Mt["a"+qt]=[ye*to,-Math.cos(Li),Math.sin(Li)],Mt["f"+qt]=[-ye*u(.05,.42,f(.5+Xn*.5,0,1))*u(.3,1,sr),-Math.cos(oa),Math.sin(oa)],Mt["g"+qt]=Xn*.03*at}return Mt.br=J*.9+G*.7+j*.25,Mt.lo=-_t,Mt.sp=[zt,Math.cos(Tt*t),Math.sin(Tt*t)],Mt.ch=[-zt*.7+(M.turn||0),Math.cos(Gt*t),Math.sin(Gt*t)],Mt.hd=[zt*.3+Math.sin(e*ot)*(.03*G+.05*G*j),Math.cos(vt*t),Math.sin(vt*t)],Mt}let k=(F,M)=>U[0].arm["a"+M].map((S,B)=>u(S,U[1].arm["a"+M][B]+(F.st.rd&&B!==1?B?F.st.rd.el||0:(M==="L"?-1:1)*(F.st.rd.arm||0):0),F.set));i.LightStride={create:W,stand:R,go:D,step:V,pose:H,STYLE:g,AMAX:A,stepLen:T,contact:w,lean:O},typeof yl<"u"&&yl.exports&&(yl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var op=Wn((US,Ml)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},o=l=>r[l]||(r[l]=Int8Array.from(typeof atob=="function"?atob(t[l][1]):Buffer.from(t[l][1],"base64").toString("binary"),c=>c.charCodeAt(0)));function a(l,c){let h=o(l),f=t[l][0],u=Math.max(0,Math.min(f-1.001,c*t[l][2])),p=Math.floor(u),m=u-p,_=d=>(h[p*s+d]+(h[(p+1)*s+d]-h[p*s+d])*m)/126,v={pL:0,pR:0};return e.forEach((d,g)=>{v[d]=[_(g*3),_(g*3+1),_(g*3+2)]}),n.forEach((d,g)=>{v[d]=_(e.length*3+g)*2}),v}i.LightActs={at:a,secs:l=>t[l][0]/t[l][2]},typeof Ml<"u"&&Ml.exports&&(Ml.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var ap=Wn((OS,_l)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,g)=>Object.assign({},g==="body"?t:g==="wear"?n:e,(s[d]||{})[g]);function o(d,g){let T=Math.pow(d.H/159,.35),w=g.leftUpperLeg[1],A=g.leftFoot[1],y=g.leftLowerLeg[1],x=g.neck[1],E=g.head[1],L=(d.H/100-T*(1.59-E)-A*T)/((y-A)*d.leg*d.shin+(w-y)*d.leg+(x-w)*d.tor+(E-x)*d.nk),U=(T+L)/2,W={hips:[L*d.hi*1.045,L*d.tor,L*(1+(d.hi-1)*.8)],spine:[L*d.wa*1.03,L*d.tor,L*(1+(d.wa-1)*.9)],chest:[L*(d.wa+d.ch)/2*1.05,L*d.tor,L*d.ch*1.05],upperChest:[L*d.ch*1.05,L*d.tor,L*d.ch*1.05],neck:[L*(1+(d.ch-1)*.4),L*d.nk,L],head:[T,T,T]};for(let R of["left","right"])W[R+"Shoulder"]=[L*(1+(d.sh-d.ch)*2.2+(d.ch-1)),L,L],W[R+"UpperArm"]=[L*d.arm,L*d.gA,L*d.gA],W[R+"LowerArm"]=[L*d.arm,L*d.gF,L*d.gF],W[R+"Hand"]=[U,U,U],W[R+"UpperLeg"]=[L*d.gT,L*d.leg,L*d.gT],W[R+"LowerLeg"]=[L*d.gC,L*d.leg*d.shin,L*d.gC],W[R+"Foot"]=W[R+"Toes"]=[T,T,T];return W}let a=(d,g,T)=>{let w=o(r(d,"body"),g),A=g.leftUpperLeg[1],y=g.leftLowerLeg[1],x=g.leftFoot[1];return((A-y)*w.leftUpperLeg[1]+(y-x)*w.leftLowerLeg[1]+x*w.leftFoot[1])/A/T};function l(d,g,T,w,A){let y=o(r(d,"body"),w),x=a(d,w,A),E=g.length,L={},U=[],W=[];g.forEach((H,k)=>{L[H]=k,U[k]=T[H]==null?-1:L[T[H]],W[k]=y[H].map(F=>F/A)});let R=g.map(H=>w[H]),D=g.map(()=>[0,0,0]),O=["left","right"].map(H=>({u:L[H+"UpperLeg"],l:L[H+"LowerLeg"],f:L[H+"Foot"],t:L[H+"Toes"],b:[w[H+"Toes"][0],0,w[H+"Toes"][2]]})),b=(H,k,F)=>{let M=k*12,S=[0,0,0];for(let B=0;B<3;B++)S[B]=H[M+B*4]*F[0]+H[M+B*4+1]*F[1]+H[M+B*4+2]*F[2]+H[M+B*4+3];return S},I=(H,k,F)=>{let M=k*12,S=R[k];for(let B=0;B<3;B++)H[M+B*4+3]=F[B]-(H[M+B*4]*S[0]+H[M+B*4+1]*S[1]+H[M+B*4+2]*S[2])},z=(H,k,F,M)=>{let S=k*12,B=F[1]*M[2]-F[2]*M[1],C=F[2]*M[0]-F[0]*M[2],P=F[0]*M[1]-F[1]*M[0],G=F[0]*M[0]+F[1]*M[1]+F[2]*M[2],j=1/(1+G),$=[G+B*B*j,B*C*j-P,B*P*j+C,B*C*j+P,G+C*C*j,C*P*j-B,B*P*j-C,C*P*j+B,G+P*P*j];for(let q=0;q<3;q++){let tt=H[S+q],J=H[S+4+q],K=H[S+8+q];for(let it=0;it<3;it++)H[S+it*4+q]=$[it*3]*tt+$[it*3+1]*J+$[it*3+2]*K}},V=(H,k)=>[H[0]-k[0],H[1]-k[1],H[2]-k[2]],X=H=>Math.hypot(H[0],H[1],H[2]),N=H=>{let k=X(H)||1;return[H[0]/k,H[1]/k,H[2]/k]};return H=>{let k=O.map(S=>b(H,S.u,R[S.u])),F=O.map(S=>b(H,S.f,S.b));for(let S=0;S<E;S++){let B=S*12,C=U[S],P=R[S],G=D[S];if(C<0){let j=b(H,S,P);G[0]=j[0],G[1]=j[1],G[2]=j[2]}else{let j=C*12,$=R[C];for(let q=0;q<3;q++)G[q]=D[C][q]+H[j+q*4]*(P[0]-$[0])+H[j+q*4+1]*(P[1]-$[1])+H[j+q*4+2]*(P[2]-$[2])}for(let j=0;j<3;j++)for(let $=0;$<3;$++)H[B+j*4+$]*=W[S][$];I(H,S,G)}let M=[0,1,2].map(S=>(x*(k[0][S]+k[1][S])-D[O[0].u][S]-D[O[1].u][S])/2);for(let S=0;S<E;S++)for(let B=0;B<3;B++)D[S][B]+=M[B],H[S*12+B*4+3]+=M[B];return O.forEach((S,B)=>{let C=D[S.u],P=D[S.l],G=D[S.f],j=b(H,S.f,S.b),$=X(V(P,C)),q=X(V(G,P)),tt=[0,1,2].map(et=>x*F[B][et]+G[et]-j[et]),J=V(tt,C),K=Math.min(X(J),($+q)*.9998),it=N(J),at=V(P,C),ot=at[0]*it[0]+at[1]*it[1]+at[2]*it[2],dt=N(at.map((et,bt)=>et-it[bt]*ot)),ut=($*$+K*K-q*q)/(2*K),yt=Math.sqrt(Math.max(0,$*$-ut*ut)),It=C.map((et,bt)=>et+it[bt]*ut+dt[bt]*yt),Lt=C.map((et,bt)=>et+it[bt]*K);z(H,S.u,N(V(P,C)),N(V(It,C))),z(H,S.l,N(V(G,P)),N(V(Lt,It))),I(H,S.u,C),I(H,S.l,It);for(let et of[S.f,S.t])for(let bt=0;bt<3;bt++)H[et*12+bt*4+3]+=Lt[bt]-G[bt]}),H}}let c=d=>{let g=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/g,d[1]/g,d[2]/g]},h=(d,g,T)=>c(d.map((w,A)=>w+(g[A]-w)*T));function f(d,g){let T=r(g,"move"),w=Object.assign({},d),A=Math.PI/180;for(let[E,L]of[["L",1],["R",-1]])w["a"+E]=h([L*.2,-.97,.05],d["a"+E],T.arm),w["f"+E]=h([L*.05,-.96,.27],d["f"+E],T.arm);w.sp=h([0,1,0],d.sp,T.body),w.ch=h([0,1,0],d.ch,T.body),w.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*T.turn;let y=T.head*A,x=w.hy;w.hd=c(d.hd.map((E,L)=>E+[Math.sin(x),0,Math.cos(x)][L]*Math.tan(y)));{let E=Math.hypot(w.hd[0],w.hd[2]),L=Math.atan2(E,w.hd[1]),U=26*A,W=U*Math.tanh(L/U),R=E>1e-4?Math.sin(W)/E:0;w.hd=[w.hd[0]*R,Math.cos(W),w.hd[2]*R]}return w}let u=d=>Math.atan2(Math.sin(d),Math.cos(d)),p=(d,g,T)=>{let w=Object.assign({},d);for(let A in g){let y=g[A],x=d[A];w[A]=Array.isArray(y)?Array.isArray(x)?c(x.map((E,L)=>E+(y[L]-E)*T)):y:typeof x=="number"||x==null?(x||0)+(A==="hy"||A==="pt"||A==="tw"?u(y-(x||0)):y-(x||0))*T:y}return w},m={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},_=null;function v(d,g,T){let w=i.LightActs,A=r(g,"move"),y=w.secs("wait"),x=1.6,E=(T*A.tempo+40-A.late)%(y+x),L=Math.min(1,E/1.2,Math.max(0,y-E)/1.2);if(L<=0)return d;let U=L*L*(3-2*L),W=w.at("wait",E),R=Object.assign({},d);_=_||w.at("wait",0);for(let D in m){let O=U*m[D]*(D==="sp"||D==="ch"?A.body:D==="hd"?1:A.arm);R[D]=c(d[D].map((b,I)=>b+(W[D][I]-_[D][I])*O))}return R.hy=(d.hy||0)+.5*Math.tanh(u(W.hy-_.hy)*A.turn/.5)*U,R.tw=(d.tw||0)+u(W.tw-_.tw)*U*A.body*.6,R}i.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:l,move:f,blend:p,sway:v},typeof _l<"u"&&_l.exports&&(_l.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var cp=Wn((kS,wl)=>{(function(i){"use strict";let e=Math.PI*2,n=(d,g,T)=>Math.max(g,Math.min(T,d)),s=d=>(d=n(d,0,1),d*d*(3-2*d)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),l=(d,g)=>({wear:g||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(d||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),c=(d,g)=>{let T=Math.cos(g),w=Math.sin(g),A=d[1]*T-d[2]*w;d[2]=d[1]*w+d[2]*T,d[1]=A};function h(d,g,T,w){let A=Math.max(1,Math.ceil(w/.006)),y=w/A,x=e*o.f,E=g.on&&g.v>.8?n(g.load,0,4)-1:0,L=g.tired||0;for(let O=0;O<A;O++)d.sv+=(E*9.8-x*x*d.s-2*o.z*(1-L*.3)*x*d.sv)*y,d.s+=d.sv*y,d.h+=(d.s-d.h)*(1-Math.exp(-y/.045));let U=Math.PI/180,W=n(d.s,-.035,.045),R=n(d.h,-.035,.045),D=1+L*.4;c(T.ch,W*o.chest*D*U),c(T.hd,R*o.nod*D*U);for(let O of r)T["f"+O][1]-=W*o.arm;return d.br=-W*o.sh,T}function f(d,g,T,w,A){let y=d.o,x=y.l;d.a||(d.a=g.slice());let E=Math.max(1,Math.ceil(A/.008)),L=A/E,U=d.a,W=0;for(let R=0;R<3;R++)W=Math.max(W,Math.abs(g[R]-U[R]));if(W>.5){d.a=g.slice();return}d.w||(d.w=d.x.map(R=>R.map((D,O)=>D+U[O])));for(let R=1;R<=E;R++){let D=g.map((b,I)=>U[I]+(b-U[I])*R/E),O=D;for(let b=0;b<2;b++){let I=d.w[b],z=d.v[b],V=I.slice();for(let N=0;N<3;N++){let H=D[N]-(N===1?x*(b+1):0),k=(N===1?-9.8:0)+T[N]*y.drag*(1+b*.35)-w[N]-y.c*z[N]-y.k*(I[N]-H);z[N]+=k*L,I[N]+=z[N]*L}let X=Math.hypot(I[0]-O[0],I[1]-O[1],I[2]-O[2])||1;if(X>x)for(let N=0;N<3;N++)I[N]=O[N]+(I[N]-O[N])*x/X;for(let N=0;N<3;N++)z[N]=n((I[N]-V[N])/L,-9,9);O=I}}d.a=g.slice();for(let R=0;R<2;R++)for(let D=0;D<3;D++)d.out[R][D]=d.w[R][D]-g[D]+(D===1?x*(R+1):0)}let u=(d,g)=>d>0?g*Math.tanh(d/g):d;function p(d,g,T){d.out.forEach((w,A)=>{let y=d.o.l/.17*(A+1),x=w[0]*g+w[2]*T,E=w[0]*T-w[2]*g,L=u(x,.022*y),U=Math.sign(E)*u(Math.abs(E),.055*y);w[0]=L*g+U*T,w[2]=L*T-U*g,w[1]=u(w[1],.03*y+.6*Math.max(0,-L))})}let m={max:.075,half:45,idle:1.1,wave:[3,3.2]};function _(d,g,T,w){let A=Math.max(T,m.idle),y=Math.hypot(g[0],g[2]),x=Math.min(1,w*6),E=d.flow;if(y>.05){E[0]+=(g[0]/y-E[0])*x,E[1]+=(g[2]/y-E[1])*x;let U=Math.hypot(E[0],E[1])||1;E[0]/=U,E[1]/=U}E[2]=(E[2]+w*(m.wave[0]+m.wave[1]*A)/Math.sqrt(d.wear.topW))%(e*100);let L=U=>m.max*A*A/(A*A+m.half*U);d.flap[0]+=(L(d.wear.topW)-d.flap[0])*x,d.flap[1]+=(L(d.wear.legW)*.8-d.flap[1])*x,d.flap[2]=n(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function v(d,g,T,w,A,y){if(!A)return d;let x=g.v*(g.size||1),E=Math.sin(w),L=Math.cos(w),U=g.wf==null?x:g.wf,W=g.ws||0,R=Math.hypot(U,W),D=R*U,O=R*W,b=[-E*D+L*O,.1*D,-L*D-E*O],I=(g.acc||0)*5.4,z=g.al||0,V=[E*I+L*z,0,L*I-E*z],X=d.tm=(d.tm||Math.random()*9)+A,N=R*R*.055*(Math.sin(X*31)+.6*Math.sin(X*47+1));if(b[1]+=N,b[0]+=L*N*.6,b[2]-=E*N*.6,f(d.hair,T.hea,b,V,A),p(d.hair,E,L),f(d.cloth,T.pel,b,V,A),_(d,b,R,A),y===0)return d;let H=g.tired||0,k=g.slope||0,F=n(g.load||0,0,4)/3.4,M=g.on&&x>.5?1:0;return r.forEach((S,B)=>{let C=g.f[S],P=C.g&&M,G=C.s||0,j=C.u||0,$=d.act[S],q=d.sh[S],tt=(dt,ut,yt)=>s((yt-dt)/(ut-dt)),J=1+.3*Math.max(0,g.acc),K=M?P?[F*(1.05-tt(.4,.95,G))*J+Math.max(0,-k)*2.5,.6*(1-tt(.1,.6,G)),F*(.35+.75*tt(.15,.55,G))*J+Math.max(0,k)*2.5]:[.3*tt(.6,.85,j)+.2*(1-tt(.1,.4,j)),.85*tt(.6,.85,j),.35*tt(.8,1,j)]:[g.set*.6,g.set*.3,g.set*.6];for(let dt=0;dt<3;dt++){let ut=n(K[dt],0,1.15);$[dt]+=(ut-$[dt])*(1-Math.exp(-A/(ut>$[dt]?.022:.05)))}if(P&&!d.was[S]){let dt=o.shake[2]*n(x/6.5,0,1.2)*(1+H*.25-k*2);q[1]-=dt,q[3]-=dt*.8}d.was[S]=P;let it=Math.max(1,Math.ceil(A/.004)),at=A/it;for(let dt=0;dt<it;dt++)for(let ut of[0,2]){let yt=ut?$[2]:Math.max($[0],$[1]),It=e*(o.shake[0]+4*yt);q[ut+1]+=(-It*It*q[ut]-2*(o.shake[1]+.2*yt)*It*q[ut+1])*at,q[ut]+=q[ut+1]*at}let ot=y??1;for(let dt=0;dt<3;dt++){let ut=d.mu[B*4+dt],yt=q[dt===2?2:0]*ot;ut[0]=o.bulge[dt]*$[dt]*ot,ut[1]=E*yt*-.35,ut[2]=yt,ut[3]=L*yt*-.35}}),d}i.LightWeight={create:l,body:h,soft:v,P:o,F:m},typeof wl<"u"&&wl.exports&&(wl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var lp=Wn((HS,bl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,l=.052,c=(n+s)*.999,h=.62,f=(E,L,U)=>Math.max(L,Math.min(U,E)),u=(E,L,U)=>E+(L-E)*U,p=E=>(E=f(E,0,1),E*E*(3-2*E)),m=E=>(E%1+1)%1;function _(E,L){let U=0;for(;U<E.length-2&&E[U+1][0]<=L;)U++;let W=E[U],R=E[U+1],D=E[U-1]||[2*W[0]-R[0],W[1]],O=E[U+2]||[2*R[0]-W[0],R[1]],b=R[0]-W[0],I=f((L-W[0])/b,0,1),z=(R[1]-D[1])/(R[0]-D[0])*b,V=(O[1]-W[1])/(O[0]-W[0])*b,X=I*I,N=X*I;return(2*N-3*X+1)*W[1]+(N-2*X+I)*z+(-2*N+3*X)*R[1]+(N-X)*V}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=E=>.36+.24*E,g=(E,L)=>({ph:.1,k:0,v:0,SL:.6,size:L||1,st:Object.assign({},v,E),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function T(E,L,U,W){L=Math.max(0,L)/E.size,E.v=L,E.k+=((L>.12?1:0)-E.k)*(1-Math.exp(-U/.22)),E.slope+=((W||0)-E.slope)*(1-Math.exp(-U/.3)),E.SL=d(L)*E.st.len*(1-.5*Math.abs(E.slope));let R=E.ph;E.ph+=L*U/(2*E.SL),E.hit="";for(let[D,O]of[["right",0],["left",.5]])m(E.ph+O)<m(R+O)&&(E.hit=D)}let w=E=>E<.09?-17*(1-p(E/.09)):E<.36?0:52*Math.pow(p((E-.36)/.36),1.15);function A(E,L){let U=L*t;return U<0?[E-l+l*Math.cos(U)+o*Math.sin(U),o*Math.cos(U)-l*Math.sin(U)]:[E+a-a*Math.cos(U)+o*Math.sin(U),a*Math.sin(U)+o*Math.cos(U)]}function y(E,L,U,W){let R=E-U,D=W-L,O=Math.hypot(R,D);return O=f(O,.3,c),{th:(Math.atan2(R,D)+Math.acos(f((n*n+O*O-s*s)/(2*n*O),-1,1)))/t,kn:180-Math.acos(f((n*n+s*s-O*O)/(2*n*s),-1,1))/t}}function x(E,L){let U=E.st,W=E.k,R=m(E.ph),D=2*E.SL,O=E.slope,b=Math.cos(e*R),I=L||0,z=u(.862,.853+.021*U.bounce*Math.cos(e*2*(R-.31))-Math.max(0,O)*.05,W),V=.085*U.twist*W*Math.cos(e*(R-.98)),X=-V*.9,N=U.sp+2.2*W+O*40,H=N*.6-1.2*I,k=-.017*W*Math.sin(e*(R+0)),F=.05*W*Math.sin(e*(R-.04)),M={w:-1,hy:0,ph:R,amp:1,roll:0,pt:V,tw:X,pdrop:-F,px:0},S=(G,j)=>[G,-Math.cos(j),Math.sin(j)],B=z-.03,C=.5*h*D*.98;E.load=1;for(let[G,j,$]of[["R",-1,0],["L",1,.5]]){let q=m(R+$),tt=-Math.sin(V)*r*j-.03*Math.sin(N*t),J=E.f[G],K,it,at,ot=et=>{let bt=w(et),Tt=A(C-et*D-.035,bt),Gt=O*Tt[0];return Object.assign(y(Tt[0],Tt[1]+Gt,tt,B),{b:bt})};if(J.g=q<h,q<h){let et=ot(q);K=et.th,it=et.kn,at=et.b,J.s=q/h}else{let et=(q-h)/(1-h),bt=ot(h),Tt=ot(h-.03),Gt=ot(0),vt=A(C-.035,-17),fe=(bt.kn-Tt.kn)/.03*(1-h),Yt=(bt.th-Tt.th)/.03*(1-h),Ht=Math.max(60,bt.kn+14)+Math.max(0,O)*90;it=_([[-.12,bt.kn-fe*.12],[0,bt.kn],[.32,Ht],[.55,Ht*.78],[.8,u(Ht,Gt.kn,.72)],[1,Gt.kn],[1.1,Gt.kn+2]],et),K=_([[-.12,bt.th-Yt*.12],[0,bt.th],[.32,u(bt.th,Gt.th+6,.62)],[.62,Gt.th+6+Math.max(0,O)*60],[.85,Gt.th+3],[1,Gt.th],[1.1,Gt.th-2]],et),at=u(u(bt.b,4,p(et/.5)),-17,p((et-.45)/.5)),J.s=1,J.u=et}let dt=y(-.02+j*.012,o,tt,B);K=u(dt.th,K,W),it=u(dt.kn,it,W),at=u(0,at,W);let ut=at*t-Math.atan(O)*(q<h?1:.5);M["t"+G]=S(j*u(.03,-.045,W)-k*.4,K*t),M["s"+G]=S(j*-.012*W-k*.4,(K-it)*t),M["d"+G]=[Math.sin(j*.09)*Math.cos(ut),-Math.sin(ut),Math.cos(ut)];{let et=q<h?1-p((at-2)/-6):1-p((q-h)/.12),bt=M["d"+G];M["e"+G]=[u(bt[0],j*.09,et),u(bt[1],O,et),u(bt[2],1,et)]}M["p"+G]=0,M["y"+G]=j*.09;let yt=Math.cos(e*(q-.52)),It=(yt>0?17:21)*yt*U.arm*W-3,Lt=14+U.elbow+(yt>0?17:5)*yt*W*U.arm+3;M["a"+G]=[j*(.15+U.out),-Math.cos(It*t),Math.sin(It*t)],M["f"+G]=[j*-.02,-Math.cos((It+Lt)*t),Math.sin((It+Lt)*t)],M["g"+G]=.01*yt*W}M.br=I*.35,M.lo=-z,M.sp=[k,Math.cos(N*t),Math.sin(N*t)],M.ch=[-k*.9,Math.cos(H*t),Math.sin(H*t)];let P=U.hd+1.2*W*Math.cos(e*2*(R-.1));return M.hd=[k*.3,Math.cos(P*t),Math.sin(P*t)],M}i.LightGait={create:g,step:T,pose:x,stepLen:d,SD:h},typeof bl<"u"&&bl.exports&&(bl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Xo=Wn((jS,Cl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof Cl<"u"&&Cl.exports,s=n?xl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(b,I){let z=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(b,I)}finally{Object.assign(s.L,z)}}let a=(b,I,z)=>Math.max(I,Math.min(z,b)),l=(b,I,z)=>b+(I-b)*z,c=b=>(b=a(b,0,1),b*b*(3-2*b)),h=b=>(b%1+1)%1,f=(b,I)=>1-Math.exp(-b/I);function u(b,I,z,V,X){let N=2/V,H=N*X,k=1/(1+H+.48*H*H+.235*H*H*H),F="~"+I,M=b[I]-z,S=((b[F]||0)+N*M)*X;b[F]=((b[F]||0)-N*S)*k,b[I]=z+(M+S)*k}let p=(b,I,z)=>b.map((V,X)=>V+I[X]*(z??1)),m=(b,I)=>b.map((z,V)=>z-I[V]),_=(b,I)=>b[0]*I[0]+b[1]*I[1]+b[2]*I[2],v=b=>Math.hypot(b[0],b[1],b[2]),d=b=>{let I=v(b)||1;return b.map(z=>z/I)},g=(b,I)=>[b[1]*I[2]-b[2]*I[1],b[2]*I[0]-b[0]*I[2],b[0]*I[1]-b[1]*I[0]],T=(b,I,z)=>b.map((V,X)=>V+(I[X]-V)*z);function w(b,I){I=h(I);let z=b.length,V=z-1;for(let J=0;J<z;J++)b[J][0]<=I&&(V=J);I<b[0][0]&&(V=z-1);let X=J=>{let K=Math.floor(J/z),it=b[(J%z+z)%z];return[it,it[0]+K]},[N,H]=X(V),[k,F]=X(V+1),[M,S]=X(V-1),[B,C]=X(V+2),P=I<H?I+1:I,G=F-H,j=(P-H)/G,$=j*j,q=$*j,tt=[];for(let J=1;J<N.length;J++){let K=(N[J]-M[J])/(H-S),it=(k[J]-N[J])/G,at=(B[J]-k[J])/(C-F),ot=(yt,It,Lt,et)=>yt*It<=0?0:(Lt+et)*3/((2*et+Lt)/yt+(et+2*Lt)/It),dt=ot(K,it,H-S,G)*G,ut=ot(it,at,G,C-F)*G;tt.push((2*q-3*$+1)*N[J]+(q-2*$+j)*dt+(-2*q+3*$)*k[J]+(q-$)*ut)}return tt}function A(b,I,z,V,X){let N=m(I,b),H=d(N),k=a(v(N),Math.abs(z-V)+.02,(z+V)*.9995),F=(z*z+k*k-V*V)/(2*z*k),M=Math.sqrt(Math.max(0,1-F*F)),S=d(m(X,H.map(G=>G*_(X,H)))),B=p(H.map(G=>G*F),S,M),C=B.map(G=>G*z),P=H.map(G=>G*k);return[B,d(m(P,C))]}let y=(b,I,z)=>{let V=[Math.cos(I),z||0,-Math.sin(I)];return d(m(V,b.map(X=>X*_(b,V))))};function x(b,I,z){let V=d(b.sp),X=d(b.ch),N=y(X,b.tw||0,-(b.pdrop||0)*.5),H=g(N,X),k=Math.max(0,z[1]+.25);return p(p(p(p(V.map(F=>F*r.lo),X,r.up),N,(r.sh-k*.022)*I),X,-.034+k*.05+(b.br||0)*.02),H,b[I>0?"gL":"gR"]||0)}function E(b,I){let z=d([Math.cos(b.pt||0),b.pdrop||0,-Math.sin(b.pt||0)]);return p(z.map(V=>V*r.hip*I),d(b.sp),-.03)}function L(b,I,z,V){let X=d(m(z,[I*.15,.35,0])),N=X;for(let H=0;H<4;H++)[X,N]=A(x(b,I,X),z,r.ua,r.fa,V);return[X,N]}function U(b,I,z){if(z<=0)return b;if(z>=1)return I;let V=Object.assign({},b);for(let X in I){let N=b[X],H=I[X];V[X]=Array.isArray(H)?Array.isArray(N)?d(T(N,H,z)):H:typeof H=="number"?l(typeof N=="number"?N:H,H,z):H}return V}let W=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,R=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function D(b){let I=b.size||1,z=b.off||[0,0,0],V=b.tip||0,X=b.bank||0,N=Math.atan(b.slope||0),H=b.yaw||0,k=b.at||[0,0,0],F=Math.cos(V),M=Math.sin(V),S=Math.cos(X),B=Math.sin(X),C=Math.cos(N),P=Math.sin(N),G=Math.cos(H),j=Math.sin(H),$=q=>{let[tt,J,K]=q;return[J,K]=[J*F-K*M,J*M+K*F],[tt,J]=[tt*S+J*B,J*S-tt*B],[J,K]=[J*C+K*P,K*C-J*P],[tt*G+K*j,J,K*G-tt*j]};return{dir:$,pt:q=>p($([(q[0]+z[0])*I,(q[1]+z[1])*I,(q[2]+z[2])*I]),k)}}function O(b,I){let z=o({q:b,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let X in z)V[X]=R.test(X)?I.pt(z[X]):W.test(X)?I.dir(z[X]):z[X];return V}i.TriCore={D:t,TAU:e,L:r,clamp:a,mix:l,ss:c,cyc:h,ease:f,soft:u,add:p,sub:m,dot:_,len:v,norm:d,cross:g,lerp:T,loop:w,reach:A,arm:L,hip:E,shoulder:x,blend:U,frame:D,place:O,joints:o},n&&(Cl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var xp=Wn((JS,Rl)=>{(function(i){"use strict";let t=typeof Rl<"u"&&Rl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,l=159,c=(A,y)=>{let x=n[y],E=A.frame*A.frame,L=r[y]?A.muU:A.muL,U=Math.max(.25,A.fat*(1+A.low*s[y]));return[x[0]*E,x[1]*L,x[2]*U,x[3]*(.75+.25*E)]},h=A=>A.reduce((y,x)=>y+x,0),f=A=>A[0]*e.bone+A[1]*e.mus+A[2]*e.fat+A[3]*e.org,u=A=>{A=Object.assign({},o,A);let y={};for(let x in n)y[x]=Math.sqrt(h(c(A,x))/h(n[x]))*(x==="hi"&&A.pel||1);return y},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},m={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},_={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},v=[.4151,.5754,.4559,.3612,.4416];function d(A){A=Object.assign({H:l,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,A);let y=A.H/l,x={nk:1,tor:A.tor,arm:A.arm,leg:A.leg,shin:A.leg*A.shin},E={},L=[0,0,0,0],U=0,W=0,R=m[A.sex],D=_[A.sex]||v;for(let M in p){let[S,B,C]=p[M],P=R?R[M]:S,G=B?B.split(" "):null,j=G?G.map(K=>c(A,K)):[[.15,.25,.12,.48]],$=G?G.map(K=>n[K]):j,q=h($.map(f)),tt=(M==="head"?Math.pow(y,1.05):y*y*y)*x[C]*(M==="trunk"?.6+.4*A.sh:1),J=a*P/100*tt*h(j.map(f))/q;E[M]=J,U+=J,[e.bone,e.mus,e.fat,e.org].forEach((K,it)=>{let at=a*P/100*tt*h(j.map(ot=>ot[it]))*K/q;L[it]+=at,it===1&&(M==="thigh"||M==="shank")&&(W+=at)})}let O=.353*A.leg,b=.415*A.leg*A.shin,I=.101,z=.47*A.tor,V=A.H/100/(1.59+(O+b-.768)+(z-.47)),X=(I+b+O)*V,N=X+z*V,H={head:N+.17*V,trunk:N-D[0]*(z+.03)*V,upperArm:N-(.05+D[1]*.22*A.arm)*V,foreArm:N-(.05+.22*A.arm+D[2]*.215*A.arm)*V,hand:N-(.05+.435*A.arm+.05)*V,thigh:X-D[3]*O*V,shank:(I+b*(1-D[4]))*V,foot:.04},k=0;for(let M in E)k+=E[M]*H[M];let F=W/(.55*y);return{mass:U,height:A.H/100,bmi:U/Math.pow(A.H/100,2),com:k/U,leg:X,radius:.19*y*A.sh,fat:L[2]/U,muscle:L[1]/U,power:F/U,parts:E,tissue:{bone:L[0],muscle:L[1],fat:L[2],other:L[3]}}}let g=d({}).power,T=A=>{let y=d(A);return y.power/=g,y},w={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:o,girths:u,body:T,MADE:w,DEN:e},t&&(Rl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var vp=Wn((KS,Pl)=>{(function(i){"use strict";let t=typeof Pl<"u"&&Pl.exports,e=t?Xo():i.TriCore,{clamp:n,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],l=a.length,c=.37,h={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,u=(T,w)=>T<w?T/w*c:c+(T-w)/(1-w)*(1-c),p=(T,w,A)=>r(h[T],u(s(w),A))[0]/f,m=()=>({act:{L:new Float32Array(l),R:new Float32Array(l)},a0:{L:0,R:0}});function _(T,w,A,y){y=y||{};let x=w.v*(w.size||1),E=w.on&&x>.5?o((x-.5)/1.8):0,L=n(.62+.13*x,.6,1.5)*.92,U=n((y.acc||0)/4,-1,1),W=y.slope||0;for(let[R,D]of[["R",0],["L",.5]]){let O=s(w.ph+D),b=w.sd||.3,I=O>.8||O<.2?L:.55+.45*L,z=T.act[R],V=F=>p(F,O,b)*I,X=Math.cos(e.TAU*(O-.29)),N=-Math.sin(e.TAU*(O-.29)),H=O<b?Math.sin(Math.PI*O/b):0,k=[V("glut")*(1+.4*Math.max(0,U)+2.5*Math.max(0,W)),V("quad")*(1+.35*Math.max(0,-U)+1.5*Math.abs(W)),V("ham")*(1+.3*Math.max(0,U)),V("calf")*(1+.35*Math.max(0,U)+1.8*Math.max(0,W)),V("shin"),V("psoas")*(1+.3*Math.max(0,U)),.12+.38*L*Math.max(0,N-.3*X),.12+.45*L*Math.max(0,-N+.3*X),.28+.18*L*Math.max(0,X),.1+.25*L*Math.max(0,-N),.18+.4*L*H,.15+.35*L*Math.max(0,Math.sin(e.TAU*O))];for(let F=0;F<l;F++){let M=n(k[F],0,1)*E+.04*(1-E);z[F]+=(M-z[F])*(1-Math.exp(-A/(M>z[F]?.02:.045)))}}return T}let v=(T,w)=>{for(let A of["L","R"])for(let y=0;y<l;y++)T.act[A][y]+=(.04-T.act[A][y])*(1-Math.exp(-w/.15))},d=(T,w,A)=>{let y=n(1-Math.abs(T-w)/A,0,1);return y*y*(3-2*y)};function g(T,w,A,y,x,E){let L=Math.abs(T),U=o(y*1.1+.4),W=o(-y*1.1+.4);if(/UpperLeg$/.test(E)&&w<.8){let R=(.868-w)/.353,D=d(R,.55,.52);return U>W?[1,D*U]:[2,D*W]}if(/LowerLeg$/.test(E)){let R=(.515-w)/.415;return W>U*.9?[3,d(R,.3,.42)*W]:[4,d(R,.36,.4)*U]}if(/^hips$|UpperLeg$/.test(E))return y<0?[0,d(w,.865,.11)*W]:[5,d(w,.86,.09)*U*(L>.03?1:.3)];if(/UpperArm$/.test(E)){let R=(L-.109)/.22;return R<.32?[y>0?6:7,d(R,.1,.34)]:x>-.1&&y>-.3?[8,d(R,.62,.38)]:[9,d(R,.58,.42)]}return/Shoulder$/.test(E)?[y>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(E)?y<-.25?[10,d(w,1.12,.2)*W*(L<.11?1:.5)]:L>.055?[11,d(w,1.05,.12)]:[11,.35*d(w,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:a,N:l,EMG:h,at:p,create:m,step:_,rest:v,where:g},t&&(Pl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var yp=Wn((ZS,Il)=>{(function(i){"use strict";let t=typeof Il<"u"&&Il.exports,e=t?Xo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,sub:p,norm:m,lerp:_,reach:v,arm:d}=e,g={cad:1,sway:1,heel:0,knee:0,head:0},T=.145,w=78*n,A=.012,y=.105,x=.336,E=.268,L=.405,U=.575,W=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([q,tt])=>q/tt),R=q=>q,D=(q,tt)=>15+18*Math.cos(s*(q-.75))+(tt?tt.heel:0),O=(q,tt)=>[0,T*Math.cos(s*q),T*Math.sin(s*q)].map((J,K)=>J+tt[K]),b=(q,tt,J)=>{let K=tt*n,it=[Math.sin(J)*Math.cos(K),-Math.sin(K),Math.cos(J)*Math.cos(K)],at=[0,-Math.cos(K),-Math.sin(K)];return[u(u(q,it,-.098),at,-(r.ank+A)),it]},I=(q,tt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(q[1]-tt[1],q[2]-tt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,z={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(q,tt)=>{let J=K=>[0,Math.cos(K*n),Math.sin(K*n)];q.sp=J(tt[0]),q.ch=J(tt[1]),q.hd=J(tt[2])},X=(()=>{let q={pt:0,tw:0,pdrop:0};V(q,z.lo);let tt=e.hip(q,1),J=.5,K=1,it=dt=>{let ut=180;for(let yt=0;yt<60;yt++)ut=Math.min(ut,I([0,dt*Math.sin(w)+tt[1],-dt*Math.cos(w)+tt[2]],b(O(yt/60,[0,0,0]),D(yt/60),0)[0]));return ut};for(let dt=0;dt<40;dt++){let ut=(J+K)/2;it(ut)>37?J=ut:K=ut}let at=[0,J*Math.sin(w),-J*Math.cos(w)],ot=Object.assign({},q);return V(ot,z.aero),{pel:at,lo:u(at,e.shoulder(q,1,[0,-.6,.8])),aero:u(at,e.shoulder(ot,1,[0,-.9,.3]))}})();function N(q,tt,J,K){let it=(J+K)/(r.ua+r.fa),at=.422*it,ot=-.3*it,dt=[.17,q[1]+ot,q[2]+Math.sqrt(at*at-ot*ot-.03*.03)],ut=u(tt,[-.03,-J*Math.cos(20*n),J*Math.sin(20*n)]);return{hood:dt,pad:ut,bar:u(ut,[-.03,.035,K*.98])}}let H=Object.assign({crank:T,seat:u(X.pel,[0,-.098,-.015]),foot:y,wheel:x,bb:E},N(X.lo,X.aero,r.ua,r.fa)),k=(q,tt,J,K,it)=>{q.G=Object.assign({},H,N(tt,J,K,it))},F=(q,tt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},g,q),up:0,hover:0,stop:1,on:0,G:H,size:tt||1});function M(q,tt,J){let K=Math.max(0,tt.v||0),it=(Lt,et,bt)=>f(q,Lt,et,bt*1.6,J);q.v=K,q.w+=K*J/x,q.gt-=J;let at=Lt=>K/(s*x*W[Lt])*60,ot=78*q.st.cad*(tt.stand>.5?.82:1),dt=96*q.st.cad;q.gt<=0&&(at(q.g)>dt&&q.g<W.length-1?(q.g++,q.gt=.45):at(q.g)<ot&&q.g>0&&(q.g--,q.gt=.45));let ut=K<.35;it("stop",ut?1:0,.22);let yt=tt.coast||tt.air||ut,It=yt?0:at(q.g)/60;if(yt){let Lt=ut?0:.25,et=ut?1:.5,bt=c((Lt-q.ph)/et)*et;q.cad=Math.min(q.cad+J*2,bt<.004?0:Math.max(.12,Math.min(1.6,bt*5))),q.ph+=Math.min(bt,q.cad*J),bt<.004&&(q.cad=0)}else it("cad",It,.12),q.ph+=q.cad*J;it("lean",o(tt.lean||0,0,1),.3),it("hover",tt.air?1:0,.1),it("up",o(Math.max(tt.stand||0,tt.air?.55:0),0,1),.22),it("on",yt?0:1,.2)}let S=q=>.07*q.st.sway*l(q.up)*q.on*Math.sin(s*q.ph)+.07*l(q.stop),B=q=>E/q.size;function C(q){let tt=S(q),J=Math.cos(tt),K=Math.sin(tt),it=B(q);return at=>{let ot=at[0],dt=at[1]+it;return[ot*J+dt*K,dt*J-ot*K,at[2]]}}function P(q){let tt=q.G,J=l(q.up),K=l(q.lean)*(1-J),it=l(q.stop),at=l(q.hover),ot={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(q.w*.05),pt:0,tw:0,gL:0,gR:0},dt=q.ph,ut=Math.sin(s*dt),yt=q.on,It=q.st,Lt=Ht=>a(a(a(z.lo[Ht],z.aero[Ht],K),z.up[Ht],J),[16,24,4][Ht],it)+(Ht===2?It.head:0)+(Ht<2?6*at:0);V(ot,[Lt(0)+J*yt*2*Math.cos(s*2*dt),Lt(1),Lt(2)]),ot.pt=.035*yt*(1+J)*Math.cos(s*dt),ot.tw=-.03*yt*(1+1.6*J)*Math.cos(s*dt),ot.pdrop=.03*yt*ut*(1+J);let et=B(q),bt=u(X.pel,[0,et,0]),Tt=[0,et+X.pel[1]+.02+.022*Math.cos(s*2*(dt-.14))*yt-.05*at,a(-.06,-.12,at)],Gt=[.03,.845,.03],vt=_(_(bt,Tt,J),Gt,it);vt[0]+=-.028*J*yt*ut,q.pel=vt;let fe=C(q),Yt=Ht=>p(fe(Ht),vt);for(let[Ht,Z,Y]of[["R",-1,0],["L",1,.5]]){let ct=c(dt+Y),wt=Z*.06,xt=a(D(ct,It),14,1-yt)+7*J*yt+at*4,Pt=Yt(u(O(ct,[0,0,0]),[Z*y,0,0])),[Rt,pt]=b(Pt,xt,wt);if(Z>0&&it>0){let[_t,At]=b([.2-vt[0],A*0-vt[1],.1-vt[2]],2,.16);Rt=_(Rt,_t,it),Rt[1]+=.1*Math.sin(Math.PI*it),pt=m(_(pt,At,it))}let[gt,Ct]=v(e.hip(ot,Z),Rt,r.thigh,r.shin,[Z*(.05+It.knee)+Z*.03*J,.35,1]);ot["t"+Ht]=gt,ot["s"+Ht]=Ct,ot["d"+Ht]=pt,ot["e"+Ht]=pt,ot["p"+Ht]=0,ot["y"+Ht]=wt;let kt=_(tt.hood,tt.bar,K);kt[1]+=.05*Math.sin(Math.PI*K),q.hand=kt;let nt=Yt([Z*kt[0],kt[1],kt[2]]),mt=_([Z*.75,-1,-.3],[Z*.35,-1,.1],K);[ot["a"+Ht],ot["f"+Ht]]=d(ot,Z,nt,mt)}return ot.lo=-vt[1],ot}let G=(q,tt,J)=>e.frame({size:tt.unit?1:q.size,off:J,bank:tt.bank,slope:tt.slope,yaw:tt.yaw,at:tt.at}),j=(q,tt,J)=>e.place(tt,G(q,J,q.pel||u(X.pel,[0,B(q),0])));function $(q,tt){let J=q.G,K=C(q),it=G(q,tt),at=q.size,ot=(et,bt,Tt)=>it.pt(K([et,bt,Tt])),dt=x/at,ut=dt-E/at,yt={size:at,radius:x,spin:q.w},It=J.hood[2]-.115,Lt=J.hood[1]-.045;yt.bb=ot(0,0,0),yt.rear=ot(0,ut,-L),yt.front=ot(0,ut,Math.max(U,(x+.27)/at)),yt.seat=ot(0,J.seat[1],J.seat[2]),yt.nose=ot(0,J.seat[1]-.005,J.seat[2]+.16),yt.tail=ot(0,J.seat[1]+.012,J.seat[2]-.1),yt.tailL=ot(.068,J.seat[1]+.01,J.seat[2]-.085),yt.tailR=ot(-.068,J.seat[1]+.01,J.seat[2]-.085),yt.seatTop=ot(0,J.seat[1]*.8,J.seat[2]*.8),yt.headTop=ot(0,Lt-.05,It-.075),yt.headLow=ot(0,Lt-.17,It-.035),yt.stem=ot(0,Lt,It);for(let[et,bt]of[["L",1],["R",-1]]){let Tt=q.hand||J.hood;yt["wrist"+et]=ot(bt*Tt[0],Tt[1],Tt[2]),yt["bar"+et]=ot(bt*J.hood[0],Lt,It),yt["hood"+et]=ot(bt*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),yt["lever"+et]=ot(bt*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),yt["drop1"+et]=ot(bt*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),yt["drop2"+et]=ot(bt*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),yt["pad"+et]=ot(bt*J.pad[0],J.pad[1]-.035,J.pad[2]),yt["aero"+et]=ot(bt*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),yt["tip"+et]=ot(bt*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Gt=q.ph+(bt>0?.5:0),vt=O(Gt,[0,0,0]);yt["arm"+et]=ot(bt*.055,vt[1],vt[2]),yt["ped"+et]=ot(bt*y,vt[1],vt[2]),yt["pedal"+et]=ot(bt*(y+.045),vt[1],vt[2]),yt["bb"+et]=ot(bt*.055,0,0)}return yt.dir=et=>it.dir(((bt,Tt,Gt)=>[et[0]*Tt+et[1]*Gt,et[1]*Tt-et[0]*Gt,et[2]])(0,Math.cos(S(q)),Math.sin(S(q)))),yt}i.TriBike={create:F,step:M,pose:P,body:j,parts:$,GEOM:H,tune:k,TRUNK:z,STYLE:g,GEAR:W,pitch:D,bend:I,tilt:S},t&&(Il.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Mp=Wn(($S,Ll)=>{(function(i){"use strict";let t=typeof Ll<"u"&&Ll.exports,e=t?Xo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,norm:p,loop:m,arm:_,blend:v}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},g=.13,T=k=>k<1.3?a(.4,.61,o((k-.7)/.6,0,1)):.61+(k-1.3)*.596,w=(k,F)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:F||1,st:Object.assign({},d,k)}),A=k=>{k.one||(k.one=1)};function y(k,F,M){let S=Math.max(0,F.v||0)/k.size,B=k.ph;f(k,"v",S,.6,M),f(k,"un",o(F.under||0,0,1),.6,M),f(k,"sp",k.v>.25||F.push>.05||k.one?1:0,.75,M),k.hit="",f(k,"push",F.push==null?o(k.v/1.3,0,1):o(F.push,0,1),.45,M),k.ph+=T(k.v)*k.st.rate*M,k.fp+=M*.55,Math.floor(k.ph)!==Math.floor(B)&&(k.hit="left",k.n++),Math.floor(k.ph+.5)!==Math.floor(B+.5)&&(k.hit="right",k.n++);let C=k.push>.08||k.one,P=k.up;if((C||c(k.up)>.22)&&(k.up+=M*a(.42,.72,k.push)),Math.floor(k.up)!==Math.floor(P)&&(k.one=0,C||(k.up=Math.floor(k.up))),k.kp+=k.un<.5?(k.ph-B)*3:M*a(1.1,2.1,k.push),k.un<.5){let G=k.ph*3-k.kp;k.kp+=(G-Math.round(G))*h(M,.4)}}let x=(r.ua+r.fa)/.475,E=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],L=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],U=[.785,1],W=.875,R=(k,F)=>k<F?k/F*.43:.43+(k-F)/(1-F)*.57,D=(k,F)=>k<.43?k/.43*F:F+(k-.43)/.57*(1-F),O=k=>o(.43-o((k.v-1.3)/.52,0,1)*.13+k.st.glide,.25,.55);function b(k,F,M,S,B,C){for(let[P,G,j]of[["L",1,0],["R",-1,.5]]){let $=s*(F+j),q=(C||0)+M*Math.sin($),tt=Math.pow(.5+.5*Math.cos($+.35),1.4),J=4+S*tt,K=q-J,it=24+11*Math.cos($),at=B*.6,ot=(dt,ut)=>[G*dt+Math.sin(at)*Math.sin(ut*n),-Math.cos(ut*n),Math.cos(at)*Math.sin(ut*n)];k["t"+P]=p(ot(-.045,q)),k["s"+P]=p(ot(-.03,K)),k["d"+P]=p(ot(-.1,K+it)),k["e"+P]=p(ot(-.1,K+it-6)),k["p"+P]=0,k["y"+P]=0}}let I=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function z(k,F){let M=k.st,S=I(),B=O(k),C=D(W,B),P=o((k.v-.7)/1.1,0,1),G=c(k.ph),j=0,$=Math.floor(k.ph);if(M.breath)for(let[at,ot]of[[1,0],[-1,.5]]){let dt=k.ph+ot,ut=Math.floor(dt-C+.5),yt=ut*2+(at<0?-1:0),It=M.breath===2?at===M.side:(yt%M.breath+M.breath)%M.breath===0,Lt=dt-ut-C+.085;It&&(j+=at*(1-l((Math.abs(Lt)-.055)/.135)))}k.br=Math.abs(j);let q=(52+9*Math.abs(j))*M.roll,tt=Math.cos(s*(G-C));S.tw=q*n*tt,S.pt=25*n*M.roll*Math.cos(s*(G-C-.03)),S.hy=j*88*n,S.br=k.br*.6;let J=F.sight||0,K=-12-M.head-48*J,it=-4-10*J;S.sp=[0,1,0],S.ch=[0,Math.cos(it*n),Math.sin(it*n)],S.hd=p([j*.03,Math.cos(K*n*(1-.6*k.br)),Math.sin(K*n*(1-.6*k.br))]);for(let[at,ot,dt]of[["L",1,0],["R",-1,.5]]){let ut=R(c(G+dt),B),[yt,It,Lt,et,bt,Tt]=m(E,ut),Gt=e.shoulder(S,ot,[0,a(-.9,.7,l((It+.45)/.9)),0]),vt=ut>.4&&ut<.7?1-Math.abs(ut-.55)/.15:0;S["g"+at]=0,[S["a"+at],S["f"+at]]=_(S,ot,u(Gt,[ot*yt,It,Lt].map(fe=>fe*x)),[ot*et*a(1,M.elbow,vt),bt,Tt])}return b(S,k.kp+.12,a(6,10,P)*M.kick,a(17,30,P)*M.kick,S.pt,11),S}function V(k){let F=I(),M=c(k.up),S=Math.sin(s*(M-.42))*a(2,5,k.push),B=-6-16*l((M-.45)/.2)*(1-l((M-.8)/.18));F.sp=[0,Math.cos(S*.6*n),Math.sin(S*.6*n)],F.ch=[0,Math.cos(-S*n),Math.sin(-S*n)],F.hd=[0,Math.cos(B*n),Math.sin(B*n)],F.pt=.05*Math.sin(s*k.kp);for(let[C,P]of[["L",1],["R",-1]]){let[G,j,$,q,tt,J]=m(L,M),K=e.shoulder(F,P,[0,a(-.9,.9,l((j+.45)/.9)),0]);F["g"+C]=0,[F["a"+C],F["f"+C]]=_(F,P,u(K,[P*G,j,$].map(it=>it*x)),[P*q,tt,J])}return b(F,k.kp,a(7,14,k.push)*k.st.kick,a(22,46,k.push)*k.st.kick,0,1),F}function X(k){let F=I(),M=k.fp,S=Math.sin(s*M*.4);F.sp=[0,Math.cos(5*n),Math.sin(5*n)],F.ch=[.02*S,Math.cos(3*n),Math.sin(3*n)],F.hd=[0,1,-.03],F.br=.3*S,F.tw=.05*S;for(let[B,C,P]of[["L",1,0],["R",-1,.08]]){let G=s*(M+P),j=e.shoulder(F,C,[0,-.5,0]);F["g"+B]=0,[F["a"+B],F["f"+B]]=_(F,C,u(j,[C*(.19+.11*Math.sin(G)),-.2+.035*Math.cos(G),.27-.06*Math.sin(G)]),[C*.8,-.6,-.4])}for(let[B,C,P]of[["L",1,0],["R",-1,.5]]){let G=s*(M*.9+P),j=34+17*Math.sin(G),$=50+24*Math.cos(G-.3),q=(tt,J)=>p([C*tt,-Math.cos(J*n),Math.sin(J*n)]);F["t"+B]=q(.14,j),F["s"+B]=q(.02,j-$),F["d"+B]=q(.05,j-$+42+10*Math.sin(G)),F["e"+B]=F["d"+B],F["p"+B]=0,F["y"+B]=0}return F}function N(k,F){F=F||{};let M=l(k.sp),S=l(k.un),B=null;if(M>0&&S<1&&(B=z(k,F)),M>0&&S>0){let C=V(k);B=B?v(B,C,S):C}if(M<1){let C=X(k);B=B?v(C,B,M):C}return B.lay=M,B}function H(k,F,M){let S=F.lay==null?1:F.lay,B=l(k.un),C=a(82*n,a(6.5*n,0,B)+(M.pitch||0),S),P=M.at||[0,0,0],G=M.unit?1:k.size,j=.008*Math.sin(s*2*k.ph)*S*(1-B),$=(a(-.62,-g,S)+j)*G*(1-B)+.015*Math.sin(s*k.fp*.4)*(1-S);return e.place(F,e.frame({size:G,tip:Math.PI/2-C,yaw:M.yaw,bank:M.bank,at:[P[0],P[1]+$,P[2]]}))}i.TriSwim={create:w,step:y,pose:N,body:H,pull:A,rate:T,glide:O,crawl:z,STYLE:d,DEEP:g,REC:U,warp:R,unwarp:D},t&&(Ll.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var d0=0,Ih=1,p0=2;var Ao=1,m0=2,Pr=3,ms=0,We=1,Ce=2,Us=0,Ir=1,Lh=2,Dh=3,Bh=4,uc=5;var Os=100,g0=101,x0=102,v0=103,y0=104,fc=200,dc=201,M0=202,_0=203,Nh=204,zh=205,pc=206,mc=207,w0=208,b0=209,A0=210,S0=211,T0=212,E0=213,C0=214,Na=0,za=1,Fa=2,yr=3,Ua=4,Oa=5,Mr=6,ka=7,Fh=0,R0=1,P0=2,Si=0,Uh=1,Oh=2,kh=3,Hh=4,Gh=5,Vh=6,Xh=7;var Wh=300,ki=301,gs=302,So=303,To=304,Ha=1e3,Mi=1001,Ga=1002,He=1003,gc=1004;var Yh=1005;var Mn=1006,I0=1007;var Hi=1008;var Nn=1009,qh=1010,Qh=1011,Lr=1012,xc=1013,zn=1014,jn=1015,ai=1016,vc=1017,yc=1018,ks=1020,jh=35902,Jh=35899,Kh=1021,Zh=1022,ci=1023,wi=1026,Ti=1027,$h=1028,Mc=1029,xs=1030,_c=1031;var wc=1033,Eo=33776,Co=33777,Ro=33778,Po=33779,bc=35840,Ac=35841,Sc=35842,Tc=35843,Ec=36196,Cc=37492,Rc=37496,Pc=37488,Ic=37489,Io=37490,Lc=37491,Dc=37808,Bc=37809,Nc=37810,zc=37811,Fc=37812,Uc=37813,Oc=37814,kc=37815,Hc=37816,Gc=37817,Vc=37818,Xc=37819,Wc=37820,Yc=37821,qc=36492,Qc=36494,jc=36495,Jc=36283,Kc=36284,Lo=36285,Zc=36286;var ro=2300,Va=2301,Da=2302,Sh=2303,Th=2400,Eh=2401,Ch=2402;var L0=3200;var tu=0,D0=1,li="",on="srgb",ls="srgb-linear",oo="linear",Te="srgb";var Ba=7680;var B0=519,N0=512,z0=513,F0=514,eu=515,U0=516,O0=517,nu=518,iu=519,k0=35044,Do=35048;var su="300 es",Qn=2e3,ao=2001;function pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mg.Float16Array=Float16Array);function gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=co("canvas");return i.style.display="block",i}var Vf={},_r=null;function ru(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function G0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=G0(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=G0(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Vf||(Vf[t]=!0,ie(...i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var X0={[Na]:Na,[Fa]:Mr,[Ua]:Ua,[yr]:Oa,[za]:za,[Mr]:Fa,[ka]:ka,[Oa]:yr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,Xa=180/Math.PI;function Bo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function xg(i,t){return(i%t+t)%t}function ih(i,t,e){return(1-e)*i+e*t}function $c(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var uu=class uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var de=uu,bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==m){let v=l*u+c*p+h*m+f*_;v<0&&(u=-u,p=-p,m=-m,_=-_,v=-v);let d=1-a;if(v<.9995){let g=Math.acos(v),T=Math.sin(g);d=Math.sin(d*g)/T,a=Math.sin(a*g)/T,l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a;let g=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=g,c*=g,h*=g,f*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var rt=fu,sh=new rt,Xf=new bn,du=class du{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],v=s[3],d=s[6],g=s[1],T=s[4],w=s[7],A=s[2],y=s[5],x=s[8];return r[0]=o*_+a*g+l*A,r[3]=o*v+a*T+l*y,r[6]=o*d+a*w+l*x,r[1]=c*_+h*g+f*A,r[4]=c*v+h*T+f*y,r[7]=c*d+h*w+f*x,r[2]=u*_+p*g+m*A,r[5]=u*v+p*T+m*y,r[8]=u*d+p*w+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var se=du,rh=new se,Wf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ge=Mg();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=co("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Bo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var wg=0,ah=new rt,un=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Mn,o=Hi,a=ci,l=Nn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Bo(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Wh;un.DEFAULT_ANISOTROPY=1;var pu=class pu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],v=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(p+1)/2,A=(d+1)/2,y=(h+u)/4,x=(f+_)/4,E=(m+v)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=y/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=E/r),this.set(n,s,r,e),this}let g=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-_)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;var oe=pu,Ya=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hc=class hc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Ag)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),rs.crossVectors(n,In),rs.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),rs.crossVectors(n,In)),rs.normalize(),ca.crossVectors(In,rs),s[0]=rs.x,s[4]=ca.x,s[8]=In.x,s[1]=rs.y,s[5]=ca.y,s[9]=In.y,s[2]=rs.z,s[6]=ca.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],v=n[10],d=n[14],g=n[3],T=n[7],w=n[11],A=n[15],y=s[0],x=s[4],E=s[8],L=s[12],U=s[1],W=s[5],R=s[9],D=s[13],O=s[2],b=s[6],I=s[10],z=s[14],V=s[3],X=s[7],N=s[11],H=s[15];return r[0]=o*y+a*U+l*O+c*V,r[4]=o*x+a*W+l*b+c*X,r[8]=o*E+a*R+l*I+c*N,r[12]=o*L+a*D+l*z+c*H,r[1]=h*y+f*U+u*O+p*V,r[5]=h*x+f*W+u*b+p*X,r[9]=h*E+f*R+u*I+p*N,r[13]=h*L+f*D+u*z+p*H,r[2]=m*y+_*U+v*O+d*V,r[6]=m*x+_*W+v*b+d*X,r[10]=m*E+_*R+v*I+d*N,r[14]=m*L+_*D+v*z+d*H,r[3]=g*y+T*U+w*O+A*V,r[7]=g*x+T*W+w*b+A*X,r[11]=g*E+T*R+w*I+A*N,r[15]=g*L+T*D+w*z+A*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],v=t[11],d=t[15],g=l*p-c*u,T=a*p-c*f,w=a*u-l*f,A=o*p-c*h,y=o*u-l*h,x=o*f-a*h;return e*(_*g-v*T+d*w)-n*(m*g-v*A+d*y)+s*(m*T-_*A+d*x)-r*(m*w-_*y+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],v=t[14],d=t[15],g=e*a-n*o,T=e*l-s*o,w=e*c-r*o,A=n*l-s*a,y=n*c-r*a,x=s*c-r*l,E=h*_-f*m,L=h*v-u*m,U=h*d-p*m,W=f*v-u*_,R=f*d-p*_,D=u*d-p*v,O=g*D-T*R+w*W+A*U-y*L+x*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/O;return t[0]=(a*D-l*R+c*W)*b,t[1]=(s*R-n*D-r*W)*b,t[2]=(_*x-v*y+d*A)*b,t[3]=(u*y-f*x-p*A)*b,t[4]=(l*U-o*D-c*L)*b,t[5]=(e*D-s*U+r*L)*b,t[6]=(v*w-m*x-d*T)*b,t[7]=(h*x-u*w+p*T)*b,t[8]=(o*R-a*U+c*E)*b,t[9]=(n*U-e*R-r*E)*b,t[10]=(m*y-_*w+d*g)*b,t[11]=(f*w-h*y-p*g)*b,t[12]=(a*L-o*W-l*E)*b,t[13]=(e*W-n*L+s*E)*b,t[14]=(_*T-m*A-v*g)*b,t[15]=(h*A-f*T+u*g)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,_=o*h,v=o*f,d=a*f,g=l*c,T=l*h,w=l*f,A=n.x,y=n.y,x=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+w)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(p-w)*y,s[5]=(1-(u+d))*y,s[6]=(v+g)*y,s[7]=0,s[8]=(m+T)*x,s[9]=(v-g)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,h=1/a,f=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Qn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ao)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Qn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ao)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hc.prototype.isMatrix4=!0;var Ae=hc,or=new rt,ei=new Ae,bg=new rt(0,0,0),Ag=new rt(1,1,1),rs=new rt,ca=new rt,In=new rt,qf=new Ae,Qf=new bn,hs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sg=0,jf=new rt,ar=new bn,Di=new Ae,la=new rt,eo=new rt,Tg=new rt,Eg=new bn,Jf=new rt(1,0,0),Kf=new rt(0,1,0),Zf=new rt(0,0,1),$f={type:"added"},Cg={type:"removed"},cr={type:"childadded",child:null},ch={type:"childremoved",child:null},lh=!0,hh=!0,Dn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new hs,n=new bn,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new se}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=hh,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return jf.copy(t).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(eo,la,this.up):Di.lookAt(la,eo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Di),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($f),cr.child=t,this.dispatchEvent(cr),cr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($f),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh=t}};Dn.DEFAULT_UP=new rt(0,1,0);var qe=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),d=this._getHandJoint(c,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Is={h:0,s:0,l:0};function uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=xg(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uh(o,r,t+1/3),this.g=uh(o,r,t),this.b=uh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=W0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ge.workingToColorSpace(hn.copy(this),t),Math.round(xe(hn.r*255,0,255))*65536+Math.round(xe(hn.g*255,0,255))*256+Math.round(xe(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){ge.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Is),ni.s===0&&(ni.h=Is.h),Is.s===0&&(Is.h=ni.h);let n=ih(ni.h,Is.h,e),s=ih(ni.s,Is.s,e),r=ih(ni.l,Is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new he;he.NAMES=W0;var uo=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new rt,Bi=new rt,fh=new rt,Ni=new rt,lr=new rt,hr=new rt,t0=new rt,dh=new rt,ph=new rt,mh=new rt,gh=new oe,xh=new oe,vh=new oe,fo=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Bi.subVectors(n,e),fh.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Bi),l=ii.dot(fh),c=Bi.dot(Bi),h=Bi.dot(fh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Bi.subVectors(t,e),ii.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ii.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),dh.subVectors(t,n);let l=lr.dot(dh),c=hr.dot(dh);if(l<=0&&c<=0)return e.copy(n);ph.subVectors(t,s);let h=lr.dot(ph),f=hr.dot(ph);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(lr,o);mh.subVectors(t,r);let p=lr.dot(mh),m=hr.dot(mh);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(hr,a);let v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return t0.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(t0,a);let d=1/(v+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(no),ua.subVectors(this.max,no),ur.subVectors(t.a,no),fr.subVectors(t.b,no),dr.subVectors(t.c,no),!yh(Pg,ur,fr,dr,ua)))return!1;os.subVectors(fr,ur),as.subVectors(dr,fr),Ls.subVectors(ur,dr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Ls.z,Ls.y,os.z,0,-os.x,as.z,0,-as.x,Ls.z,0,-Ls.x,-os.y,os.x,0,-as.y,as.x,0,-Ls.y,Ls.x,0];return yh(e,ur,fr,dr,ua)?(fa.crossVectors(os,as),e=[fa.x,fa.y,fa.z],yh(e,ur,fr,dr,ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],si=new rt,ha=new Ai,ur=new rt,fr=new rt,dr=new rt,os=new rt,as=new rt,Ls=new rt,no=new rt,ua=new rt,fa=new rt,Ds=new rt,Pg=[1,0,0,0,1,0,0,0,1];function yh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new rt,da=new de,Ig=0,tn=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=k0,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yg(t,this.array)}};var po=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=new Ai,io=new rt,Mh=new rt,us=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Mh)),this.expandByPoint(io.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dg=0,qn=new Ae,_h=new Dn,pr=new rt,Ln=new Ai,so=new Ai,vi=new rt,pa=new rt,ma=new rt,fn=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,Ln.min),ma.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(pa.addVectors(Ln.min,so.min),ma.addVectors(Ln.max,so.max),Ln.expandByPoint(pa),Ln.expandByPoint(ma)):(Ln.expandByPoint(so.min),Ln.expandByPoint(so.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),vi.add(pr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new rt,l[L]=new rt;let h=new rt,f=new rt,u=new rt,p=new de,m=new de,_=new de,v=new rt,d=new rt;function g(L,U,W){c[L]=c[U]=c[W]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,W),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,W),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(R),a[L].add(v),a[U].add(v),a[W].add(v),l[L].add(d),l[U].add(d),l[W].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,U=T.length;L<U;++L){let W=T[L],R=W.start,D=W.count;for(let O=R,b=Math.min(t.count,R+D);O<b;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new rt,A=new rt,y=new rt,x=new rt;function E(L){y.fromBufferAttribute(s,L),x.copy(y);let U=a[L];w.copy(U),w.sub(y.multiplyScalar(y.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,U);let R=A.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,R)}for(let L=0,U=n.count;L<U;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),v=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new tn(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new rt,Bg=new rt,Ng=new se,ri=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zg=0,zs=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=Ir,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=zh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new rt,bh=new rt,ga=new rt,xa=new rt,Qa=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bh.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ga),a=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bh).addScaledVector(ga,u),p}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,_=e.y-o.y,v=e.z-o.z,d=n.x-o.x,g=n.y-o.y,T=n.z-o.z,w=Math.abs(l),A=Math.abs(c),y=Math.abs(h),x,E,L,U,W,R,D,O,b,I,z,V;if(w>=A&&w>=y?(L=l,R=f,b=m,V=d,l>=0?(x=c,E=h,U=u,W=p,D=_,O=v,I=g,z=T):(x=h,E=c,U=p,W=u,D=v,O=_,I=T,z=g)):A>=y?(L=c,R=u,b=_,V=g,c>=0?(x=h,E=l,U=p,W=f,D=v,O=m,I=T,z=d):(x=l,E=h,U=f,W=p,D=m,O=v,I=d,z=T)):(L=h,R=p,b=v,V=T,h>=0?(x=l,E=c,U=f,W=u,D=m,O=_,I=d,z=g):(x=c,E=l,U=u,W=f,D=_,O=m,I=g,z=d)),L===0)return null;let X=x/L,N=E/L,H=1/L,k=U-X*R,F=W-N*R,M=D-X*b,S=O-N*b,B=I-X*V,C=z-N*V,P=B*S-C*M,G=k*C-F*B,j=M*F-S*k;if(s){if(P<0||G<0||j<0)return null}else if((P<0||G<0||j<0)&&(P>0||G>0||j>0))return null;let $=P+G+j;if($===0)return null;let q=H*(P*R+G*b+j*V);return($>0?q<0:q>0)?null:this.at(q/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ar=class extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},e0=new Ae,Bs=new Qa,va=new us,n0=new rt,ya=new rt,Ma=new rt,_a=new rt,i0=new rt,s0=new rt,r0=new rt,wa=new de,ba=new de,Aa=new de,Ah=new oe,Sa=new oe,o0=new rt,Ta=new rt,Be=class extends Dn{constructor(t=new fn,e=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Sa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ah.fromBufferAttribute(o[c],e),a?Sa.addScaledVector(Ah,f):Sa.addScaledVector(Ah.sub(n),f))}n.add(Sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(va.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(va,n0)===null||Bs.origin.distanceToSquared(n0)>(t.far-t.near)**2))&&(e0.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(e0),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),T=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let w=g,A=T;w<A;w+=3){let y=a.getX(w),x=a.getX(w+1),E=a.getX(w+2);s=Ea(this,d,t,n,c,h,f,y,x,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){let g=a.getX(v),T=a.getX(v+1),w=a.getX(v+2);s=Ea(this,o,t,n,c,h,f,g,T,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),T=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let w=g,A=T;w<A;w+=3){let y=w,x=w+1,E=w+2;s=Ea(this,d,t,n,c,h,f,y,x,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){let g=v,T=v+1,w=v+2;s=Ea(this,o,t,n,c,h,f,g,T,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Fg(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ms,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",l,Ma),i.getVertexAttribute("position",c,_a);let h=Fg(i,t,e,n,ya,Ma,_a,o0);if(h){let f=new rt;fo.getBarycoord(o0,ya,Ma,_a,f),s&&(i.getVertexAttribute("uv",a,wa),i.getVertexAttribute("uv",l,ba),i.getVertexAttribute("uv",c,Aa),h.uv=new de().addScaledVector(wa,f.x).addScaledVector(ba,f.y).addScaledVector(Aa,f.z)),r&&(i.getVertexAttribute("uv1",a,wa),i.getVertexAttribute("uv1",l,ba),i.getVertexAttribute("uv1",c,Aa),h.uv1=new de().addScaledVector(wa,f.x).addScaledVector(ba,f.y).addScaledVector(Aa,f.z)),o&&(i.getVertexAttribute("normal",a,i0),i.getVertexAttribute("normal",l,s0),i.getVertexAttribute("normal",c,r0),h.normal=new rt().addScaledVector(i0,f.x).addScaledVector(s0,f.y).addScaledVector(r0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};fo.getNormal(ya,Ma,_a,u.normal),h.face=u,h.barycoord=f}return h}var Sr=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ns=new us,Ug=new de(.5,.5),Ca=new rt,Fs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],v=r[10],d=r[11],g=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,d-m,A-g).normalize(),s[1].setComponents(c+o,p+h,d+m,A+g).normalize(),s[2].setComponents(c+a,p+f,d+_,A+T).normalize(),s[3].setComponents(c-a,p-f,d-_,A-T).normalize(),n)s[4].setComponents(l,u,v,w).normalize(),s[5].setComponents(c-l,p-u,d-v,A-w).normalize();else if(s[4].setComponents(c-l,p-u,d-v,A-w).normalize(),e===Qn)s[5].setComponents(c+l,p+u,d+v,A+w).normalize();else if(e===ao)s[5].setComponents(l,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Ug.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},a0=new Ae,ja=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];a0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(a0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var go=class extends un{constructor(t=[],e=ki,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var oi=class extends un{constructor(t,e,n=zn,s,r,o,a=He,l=He,c,h=wi,f=1){if(h!==wi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends oi{constructor(t,e=zn,n=ki,s,r,o=He,a=He,l,c=wi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tr=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function m(_,v,d,g,T,w,A,y,x,E,L){let U=w/x,W=A/E,R=w/2,D=A/2,O=y/2,b=x+1,I=E+1,z=0,V=0,X=new rt;for(let N=0;N<I;N++){let H=N*W-D;for(let k=0;k<b;k++){let F=k*U-R;X[_]=F*g,X[v]=H*T,X[d]=O,c.push(X.x,X.y,X.z),X[_]=0,X[v]=0,X[d]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(k/x),f.push(1-N/E),z+=1}}for(let N=0;N<E;N++)for(let H=0;H<x;H++){let k=u+H+b*N,F=u+H+b*(N+1),M=u+(H+1)+b*(N+1),S=u+(H+1)+b*N;l.push(k,F,S),l.push(F,M,S),V+=6}a.addGroup(p,V,L),p+=V,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yo=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],_=[],v=[];for(let d=0;d<h;d++){let g=d*u-o;for(let T=0;T<c;T++){let w=T*f-r;m.push(w,-g,0),_.push(0,0,1),v.push(T/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){let T=g+c*d,w=g+c*(d+1),A=g+1+c*(d+1),y=g+1+c*d;p.push(T,w,y),p.push(w,A,y)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Mo=class i extends fn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new rt,m=new de;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){let d=r+v/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<s;_++){let v=_*(n+1);for(let d=0;d<n;d++){let g=d+v,T=g,w=g+n+1,A=g+n+2,y=g+1;a.push(T,w,y),a.push(w,A,y)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _o=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,p=[],m=[],_=[],v=[];for(let d=0;d<=n;d++){let g=[],T=d/n,w=o+T*a,A=t*Math.cos(w),y=Math.sqrt(t*t-A*A),x=0;d===0&&o===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let L=E/e,U=s+L*r;f.x=-y*Math.cos(U),f.y=A,f.z=y*Math.sin(U),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),v.push(L+x,1-T),g.push(c++)}h.push(g)}for(let d=0;d<n;d++)for(let g=0;g<e;g++){let T=h[d][g+1],w=h[d][g],A=h[d+1][g],y=h[d+1][g+1];(d!==0||o>0)&&p.push(T,w,y),(d!==n-1||l<Math.PI)&&p.push(w,A,y)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(c0(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(c0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function c0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Og(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Y0={clone:Hs,merge:dn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ka=class extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,a=2*e-n;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=t,l=2*n-e;break;case Ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,v=_*m,d=-u*v+2*u*_-u*m,g=(1+u)*v+(-1.5-2*u)*_+(-.5+u)*m+1,T=(-1-p)*v+(1.5+p)*_+.5*m,w=p*v-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+g*o[c+A]+T*o[l+A]+w*o[f+A];return r}},tc=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ec=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let v=0;v!==a;++v)r[v]=o[c+v]*_+o[l+v]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let _=o[c+m],v=o[l+m],d=p*u+m*2,g=f[d],T=f[d+1],w=t*u+m*2,A=h[w],y=h[w+1],x=Vg(n,e,g,A,s);r[m]=q0(x,_,T,y,v)}return r}};function q0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=q0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Gg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ra(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case Sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ra(this.settings)&&(l0(this.settings.inTangents,t),l0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ra(this.settings)&&(h0(this.settings.inTangents,t),h0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function h0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Va;var ds=class extends Bn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ro;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Bn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ro;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Q0=new ac,cc=class{constructor(t){this.manager=t!==void 0?t:Q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new rt,Ia=new bn,yi=new rt,bo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,Ia,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new rt,u0=new de,f0=new de,yn=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,u0,f0),e.subVectors(f0,u0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Er=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Cr=class extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,xr=1,Rr=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new yn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new yn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new yn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new yn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new yn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},lc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",Xg=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",Wg="[^"+cu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",lu),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Jg=new RegExp("^"+Yg+qg+Qg+jg+"$"),Kg=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(n)||La.includes(e.objectIndex)||La.includes(s)||La.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Rh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L2=new Float32Array(1);var mu=class mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};mu.prototype.isMatrix2=!0;var Ph=mu;function hu(i,t,e,n){let s=Zg(n);switch(e){case Kh:return i*t;case $h:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Cc:case Pc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Io:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Qc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(i){switch(i){case Nn:case qh:return{byteLength:1,components:1};case Lr:case Qh:case ai:return{byteLength:2,components:1};case vc:case yc:return{byteLength:2,components:4};case zn:case xc:case jn:return{byteLength:4,components:1};case jh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function t1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let _=u[p],v=u[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,u[p]=v)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let v=u[m];i.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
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
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y1=`#ifdef USE_ANISOTROPY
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K1=`PhysicalMaterial material;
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
#endif`,Z1=`uniform sampler2D dfgLUT;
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
}`,$1=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform float backgroundBlurriness;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:e1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:s1,alphatest_fragment:r1,alphatest_pars_fragment:o1,aomap_fragment:a1,aomap_pars_fragment:c1,batching_pars_vertex:l1,batching_vertex:h1,begin_vertex:u1,beginnormal_vertex:f1,bsdfs:d1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:v1,clipping_planes_vertex:y1,color_fragment:M1,color_pars_fragment:_1,color_pars_vertex:w1,color_vertex:b1,common:A1,defaultnormal_vertex:S1,displacementmap_pars_vertex:T1,displacementmap_vertex:E1,emissivemap_fragment:C1,emissivemap_pars_fragment:R1,colorspace_fragment:P1,colorspace_pars_fragment:I1,envmap_fragment:L1,envmap_common_pars_fragment:D1,envmap_pars_fragment:B1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:Y1,envmap_vertex:z1,fog_vertex:F1,fog_pars_vertex:U1,fog_fragment:O1,fog_pars_fragment:k1,gradientmap_pars_fragment:H1,lightmap_pars_fragment:G1,lights_lambert_fragment:V1,lights_lambert_pars_fragment:X1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:Q1,lights_phong_fragment:j1,lights_phong_pars_fragment:J1,lights_physical_fragment:K1,lights_physical_pars_fragment:Z1,lights_fragment_begin:$1,lights_fragment_maps:tx,lights_fragment_end:ex,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:ax,map_pars_fragment:cx,map_particle_fragment:lx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:fx,morphinstance_vertex:dx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:_x,normal_vertex:wx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ex,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Px,project_vertex:Ix,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Ox,skinbase_vertex:kx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Vx,specularmap_fragment:Xx,specularmap_pars_fragment:Wx,tonemapping_fragment:Yx,tonemapping_pars_fragment:qx,transmission_fragment:Qx,transmission_pars_fragment:jx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:Zx,worldpos_vertex:$x,background_vert:tv,background_frag:ev,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:ov,depth_frag:av,distance_vert:cv,distance_frag:lv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:fv,linedashed_frag:dv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:vv,meshmatcap_frag:yv,meshnormal_vert:Mv,meshnormal_frag:_v,meshphong_vert:wv,meshphong_frag:bv,meshphysical_vert:Av,meshphysical_frag:Sv,meshtoon_vert:Tv,meshtoon_frag:Ev,points_vert:Cv,points_frag:Rv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Dv},Fo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Us});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Mn),new Rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Be(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=j0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,t,e){return new Fo(i,{minFilter:Hi,generateMipmaps:t,type:ai,colorSpace:ls,depthBuffer:e})}function Br(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:We,blending:Us,depthTest:!1,depthWrite:!1})}function j0(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function J0(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bv=256,K0=256,Nv=512,vu=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($c(6/r),16),Bv),a=Math.min(2*o,K0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=il(o,!1,!1),n.texture.minFilter=Mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($c(s),K0),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zv(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ci={basic:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:dn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:dn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:dn([Ot.points,Ot.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:dn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:dn([Ot.common,Ot.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:dn([Ot.sprite,Ot.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:dn([Ot.common,Ot.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:dn([Ot.lights,Ot.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:dn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var tl={r:0,b:0,g:0},Fv=new Ae,xd=new se;xd.set(-1,0,0,0,1,0,0,0,1);function Uv(i,t,e,n,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let x=y.mapping;(x===ki||x===gs||x===So||x===To)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=v(A):y=t.get(y)}return y}function v(A){let y=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let E=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==E){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new vu(i)),x.renderTarget=m.fromTexture(y,E,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function d(A){let y=!1,x=_(A);x===null?T(o,a):x&&x.isColor&&(T(x,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new Be(new Tr(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Hs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new yo(2,2),new Xe({name:"BackgroundMaterial",uniforms:Hs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,y){A.getRGB(tl,au(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:d,addToRenderList:g,dispose:w}}function Ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(W,R,D,O,b){let I=!1,z=f(W,O,D,R);r!==z&&(r=z,c(r.object)),I=p(W,O,D,b),I&&m(W,O,D,b),b!==null&&t.update(b,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,w(W,R,D,O),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function f(W,R,D,O){let b=O.wireframe===!0,I=n[R.id];I===void 0&&(I={},n[R.id]=I);let z=W.isInstancedMesh===!0?W.id:0,V=I[z];V===void 0&&(V={},I[z]=V);let X=V[D.id];X===void 0&&(X={},V[D.id]=X);let N=X[b];return N===void 0&&(N=u(l()),X[b]=N),N}function u(W){let R=[],D=[],O=[];for(let b=0;b<e;b++)R[b]=0,D[b]=0,O[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:O,object:W,attributes:{},index:null}}function p(W,R,D,O){let b=r.attributes,I=R.attributes,z=0,V=D.getAttributes();for(let X in V)if(V[X].location>=0){let H=b[X],k=I[X];if(k===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(k=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(k=W.instanceColor)),H===void 0||H.attribute!==k||k&&H.data!==k.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function m(W,R,D,O){let b={},I=R.attributes,z=0,V=D.getAttributes();for(let X in V)if(V[X].location>=0){let H=I[X];H===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(H=W.instanceColor));let k={};k.attribute=H,H&&H.data&&(k.data=H.data),b[X]=k,z++}r.attributes=b,r.attributesNum=z,r.index=O}function _(){let W=r.newAttributes;for(let R=0,D=W.length;R<D;R++)W[R]=0}function v(W){d(W,0)}function d(W,R){let D=r.newAttributes,O=r.enabledAttributes,b=r.attributeDivisors;D[W]=1,O[W]===0&&(i.enableVertexAttribArray(W),O[W]=1),b[W]!==R&&(i.vertexAttribDivisor(W,R),b[W]=R)}function g(){let W=r.newAttributes,R=r.enabledAttributes;for(let D=0,O=R.length;D<O;D++)R[D]!==W[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function T(W,R,D,O,b,I,z){z===!0?i.vertexAttribIPointer(W,R,D,b,I):i.vertexAttribPointer(W,R,D,O,b,I)}function w(W,R,D,O){_();let b=O.attributes,I=D.getAttributes(),z=R.defaultAttributeValues;for(let V in I){let X=I[V];if(X.location>=0){let N=b[V];if(N===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(N=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(N=W.instanceColor)),N!==void 0){let H=N.normalized,k=N.itemSize,F=t.get(N);if(F===void 0)continue;let M=F.buffer,S=F.type,B=F.bytesPerElement,C=S===i.INT||S===i.UNSIGNED_INT||N.gpuType===xc;if(N.isInterleavedBufferAttribute){let P=N.data,G=P.isInterleavedBuffer===!0?P.stride:P.itemSize,j=N.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)d(X.location+$,P.meshPerAttribute);W.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let $=0;$<X.locationSize;$++)v(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,M);for(let $=0;$<X.locationSize;$++)T(X.location+$,k/X.locationSize,S,H,G*B,(j+k/X.locationSize*$)*B,C)}else{if(N.isInstancedBufferAttribute){for(let P=0;P<X.locationSize;P++)d(X.location+P,N.meshPerAttribute);W.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let P=0;P<X.locationSize;P++)v(X.location+P);i.bindBuffer(i.ARRAY_BUFFER,M);for(let P=0;P<X.locationSize;P++)T(X.location+P,k/X.locationSize,S,H,k*B,k/X.locationSize*P*B,C)}}else if(z!==void 0){let H=z[V];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(X.location,H);break;case 3:i.vertexAttrib3fv(X.location,H);break;case 4:i.vertexAttrib4fv(X.location,H);break;default:i.vertexAttrib1fv(X.location,H)}}}}g()}function A(){L();for(let W in n){let R=n[W];for(let D in R){let O=R[D];for(let b in O){let I=O[b];for(let z in I)h(I[z].object),delete I[z];delete O[b]}}delete n[W]}}function y(W){if(n[W.id]===void 0)return;let R=n[W.id];for(let D in R){let O=R[D];for(let b in O){let I=O[b];for(let z in I)h(I[z].object),delete I[z];delete O[b]}}delete n[W.id]}function x(W){for(let R in n){let D=n[R];for(let O in D){let b=D[O];if(b[W.id]===void 0)continue;let I=b[W.id];for(let z in I)h(I[z].object),delete I[z];delete b[W.id]}}}function E(W){for(let R in n){let D=n[R],O=W.isInstancedMesh===!0?W.id:0,b=D[O];if(b!==void 0){for(let I in b){let z=b[I];for(let V in z)h(z[V].object),delete z[V];delete b[I]}delete D[O],Object.keys(D).length===0&&delete n[R]}}}function L(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function kv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==jn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:y}}function Gv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{let g=r?0:n,T=g*4,w=d.clippingState||null;l.value=w,w=h(m,u,T,p);for(let A=0;A!==T;++A)w[A]=e[A];d.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=l.value,m!==!0||v===null){let d=p+_*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let T=0,w=p;T!==_;++T,w+=4)o.copy(f[T]).applyMatrix4(g,a),o.normal.toArray(v,w),v[w+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}var Z0=256,Vv=3,Xv=20,vd=256,yd=16,Wv=3,Yv=new rt,qv=new he,sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qv));let v=new Rr(n,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Z0,$c(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===gs?this._setSize(t.image.length===0?Z0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-Vv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=jv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qv(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function jv(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function Jv(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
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
	`)}function Kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===So||p===To)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Fo(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===So||p===To,_=p===ki||p===gs;if(m||_){let v=e.get(u),d=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new sl(i)),v=m?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{let g=u.image;return m&&g&&g.height>0||_&&g&&l(g)?(n===null&&(n=new sl(i)),v=m?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function a(u,p){return p===So?u.mapping=ki:p===To&&(u.mapping=gs),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Zv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let v in _)t.update(_[v],i.ARRAY_BUFFER)}function f(m){let _=m.index,v=m.attributes.position,d=0;if(v===void 0)return;let g=_!==null?_.count:v.count-1,T=v.count>=65535?mo:po,w=new T(Math.ceil(g/3)*6,1),A=w.array;if(_!==null){let x=_.array;d=_.version;for(let E=0,L=0;E<g;E+=3){let U=x[E+0],W=x[E+1],R=x[E+2];A[L++]=U,A[L++]=W,A[L++]=W,A[L++]=R,A[L++]=R,A[L++]=U}}else{d=v.version;for(let x=0,E=0;x<g;x+=3){let L=x+0,U=x+1,W=x+2;A[E++]=L,A[E++]=U,A[E++]=U,A[E++]=W,A[E++]=W,A[E++]=L}}w.version=d;let y=r.get(m);y&&t.remove(y),r.set(m,w)}function u(m){let _=r.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function ty(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let v=0;v<p;v++)_+=u[v];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ey(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ny(i,t,e){let n=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*A*4*f),x=new lo(y,w,A,f);x.type=jn,x.needsUpdate=!0;let E=T*4;for(let U=0;U<f;U++){let W=v[U],R=d[U],D=g[U],O=w*A*4*U;for(let b=0;b<W.count;b++){let I=b*E;p===!0&&(s.fromBufferAttribute(W,b),y[O+I+0]=s.x,y[O+I+1]=s.y,y[O+I+2]=s.z,y[O+I+3]=0),m===!0&&(s.fromBufferAttribute(R,b),y[O+I+4]=s.x,y[O+I+5]=s.y,y[O+I+6]=s.z,y[O+I+7]=0),_===!0&&(s.fromBufferAttribute(D,b),y[O+I+8]=s.x,y[O+I+9]=s.y,y[O+I+10]=s.z,y[O+I+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new de(w,A)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function iy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var sy={[Uh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function ry(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fn;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,f),p=new Er(-1,1,1,-1,0,1),m=null,_=null,v=!1,d,g=null,T=[],w=!1,A=performance.now();this.setSize=function(y,x){o.setSize(y,x),a!==null&&a.setSize(y,x),l!==null&&l.setSize(y,x);for(let E=0;E<T.length;E++){let L=T[E];L.setSize&&L.setSize(y,x)}},this.setEffects=function(y){T=y,w=T.length>0&&T[0].isRenderPass===!0;let x=o.width,E=o.height;T.length>0&&a===null&&(a=new _n(x,E,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,E,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(U=>U.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new oi(x,E),r===!0&&(c.format=Ti,c.type=ks)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let U=0;U<T.length;U++){let W=T[U];W.setSize&&W.setSize(x,E),L&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(y,x){if(v||y.toneMapping===Si&&T.length===0)return!1;if(g=x,x!==null){let E=x.width,L=x.height;(o.width!==E||o.height!==L)&&this.setSize(E,L)}return w===!1&&y.setRenderTarget(o),d=y.toneMapping,y.toneMapping=Si,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=d,v=!0;let x=performance.now(),E=(x-A)/1e3;A=x;let L=o,U=a;for(let W=0;W<T.length;W++){let R=T[W];R.enabled!==!1&&(R.render(y,U,L,E),R.needsSwap!==!1&&(L=U,U=U===a?l:a))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,f.defines={},ge.getTransfer(m)===Te&&(f.defines.SRGB_TRANSFER="");let W=sy[_];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(g),y.render(u,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Md=new un,_d=new oi(1,1),wd=new xo(1),bd=new lo,Ad=new qa,Sd=new go,$0=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$0[s];if(r===void 0&&(r=new Float32Array(s),$0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),nn(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),nn(e,n)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),nn(e,n)}}function dy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function al(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(_d):r=Md,e.setTexture2D(t||r,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ad,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(wd):r=Sd,e.setTextureCube(t||r,s)}function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bd,s)}function Sy(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return cy;case 35666:return ly;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ay}}function Ty(i,t){i.uniform1fv(this.addr,t)}function Ey(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cy(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iy(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ly(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dy(i,t){i.uniform1iv(this.addr,t)}function By(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function zy(i,t){i.uniform4iv(this.addr,t)}function Fy(i,t){i.uniform1uiv(this.addr,t)}function Uy(i,t){i.uniform2uiv(this.addr,t)}function Oy(i,t){i.uniform3uiv(this.addr,t)}function ky(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(_d):o=Md;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Gy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ad,r[o])}function Vy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(wd):o=Sd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Xy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bd,r[o])}function Wy(i){switch(i){case 5126:return Ty;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return By;case 35668:case 35672:return Ny;case 35669:case 35673:return zy;case 5125:return Fy;case 36294:return Uy;case 36295:return Oy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Xy}}var yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}},Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function Yy(i,t,e){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),o=gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sd(e,c===void 0?new yu(a,i,t):new Mu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new _u(a),sd(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qy=37297,Qy=0;function jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new se;function Jy(i){ge._getMatrix(od,ge.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jy(i.getShaderSource(t),a)}else return r}function Ky(i,t){let e=Jy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zy={[Uh]:"Linear",[Oh]:"Reinhard",[kh]:"Cineon",[Hh]:"ACESFilmic",[Vh]:"AgX",[Xh]:"Neutral",[Gh]:"Custom"};function $y(i,t){let e=Zy[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new rt;function tM(){ge.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function nM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zo(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(sM,rM)}function rM(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(oM,aM)}function aM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var cM={[Ao]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function lM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={[gs]:"ENVMAP_MODE_REFRACTION"};function uM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[R0]:"ENVMAP_BLENDING_MIX",[P0]:"ENVMAP_BLENDING_ADD"};function dM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function pM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uM(e),f=dM(e),u=eM(e),p=nM(r),m=s.createProgram(),_,v,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zo).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zo).join(`
`),v.length>0&&(v+=`
`)):(_=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),v=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ue.tonemapping_pars_fragment:"",e.toneMapping!==Si?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),tM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=wu(o),o=cd(o,e),o=ld(o,e),a=wu(a),a=cd(a,e),a=ld(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let g=d+_+o,T=d+v+a,w=rd(s,s.VERTEX_SHADER,g),A=rd(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(U){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",O=W.trim(),b=R.trim(),I=D.trim(),z=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,A);else{let X=ad(s,w,"vertex"),N=ad(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+X+`
`+N)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(b===""||I==="")&&(V=!1);V&&(U.diagnostics={runnable:z,programLog:O,vertexShader:{log:b,prefix:_},fragmentShader:{log:I,prefix:v}})}s.deleteShader(w),s.deleteShader(A),x=new Dr(s,m),E=iM(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,qy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}var mM=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=mM++,this.code=t,this.usedTimes=0}};function gM(i){return i===xs||i===Io||i===Lo}function xM(i,t,e,n,s,r){let o=new ho,a=new bu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,L,U,W,R){let D=U.fog,O=W.geometry,b=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||b,I),V=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let N=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,H=N!==void 0?N.length:0,k=0;O.morphAttributes.position!==void 0&&(k=1),O.morphAttributes.normal!==void 0&&(k=2),O.morphAttributes.color!==void 0&&(k=3);let F,M,S,B;if(V){let Ft=Ci[V];F=Ft.vertexShader,M=Ft.fragmentShader}else{F=x.vertexShader,M=x.fragmentShader;let Ft=a.getVertexShaderStage(x),qt=a.getFragmentShaderStage(x);a.update(x,Ft,qt),S=Ft.id,B=qt.id}let C=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),G=W.isInstancedMesh===!0,j=W.isBatchedMesh===!0,$=!!x.map,q=!!x.matcap,tt=!!z,J=tt&&z.isPMREMTexture===!0,K=!!x.aoMap,it=!!x.lightMap,at=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,dt=!!x.displacementMap,ut=!!x.emissiveMap,yt=!!x.metalnessMap,It=!!x.roughnessMap,Lt=x.anisotropy>0,et=x.clearcoat>0,bt=x.diffuseRoughness>0,Tt=x.dispersion>0,Gt=x.retroreflectivity>0,vt=x.iridescence>0,fe=x.sheen>0,Yt=x.transmission>0,Ht=Lt&&!!x.anisotropyMap,Z=et&&!!x.clearcoatMap,Y=et&&!!x.clearcoatNormalMap,ct=et&&!!x.clearcoatRoughnessMap,wt=bt&&!!x.diffuseRoughnessMap,xt=vt&&!!x.iridescenceMap,Pt=vt&&!!x.iridescenceThicknessMap,Rt=fe&&!!x.sheenColorMap,pt=fe&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Ct=!!x.specularColorMap,kt=!!x.specularIntensityMap,nt=Yt&&!!x.transmissionMap,mt=Yt&&!!x.thicknessMap,_t=!!x.gradientMap,At=!!x.alphaMap,Nt=x.alphaTest>0,zt=!!x.alphaHash,$t=!!x.extensions,Mt=Si;x.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ae=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Jt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:F,fragmentShader:M,defines:x.defines,customVertexShaderID:S,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:j,batchingColor:j&&W._colorsTexture!==null,instancing:G,instancingColor:G&&W.instanceColor!==null,instancingMorph:G&&W.morphTexture!==null,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$,matcap:q,envMap:tt,envMapMode:tt&&z.mapping,envMapPMREM:J,envMapMaxLod:J?ae.length-1:null,envMapSize:J?ae[0].width:null,aoMap:K,lightMap:it,bumpMap:at,normalMap:ot,displacementMap:dt,emissiveMap:ut,normalMapObjectSpace:ot&&x.normalMapType===D0,normalMapTangentSpace:ot&&x.normalMapType===tu,packedNormalMap:ot&&x.normalMapType===tu&&gM(x.normalMap.format),metalnessMap:yt,roughnessMap:It,anisotropy:Lt,anisotropyMap:Ht,clearcoat:et,clearcoatMap:Z,clearcoatNormalMap:Y,clearcoatRoughnessMap:ct,diffuseRoughness:bt,diffuseRoughnessMap:wt,dispersion:Tt,retroreflection:Gt,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:fe,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:kt,transmission:Yt,transmissionMap:nt,thicknessMap:mt,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:Nt,alphaHash:zt,combine:x.combine,mapUv:$&&p(x.map.channel),aoMapUv:K&&p(x.aoMap.channel),lightMapUv:it&&p(x.lightMap.channel),bumpMapUv:at&&p(x.bumpMap.channel),normalMapUv:ot&&p(x.normalMap.channel),displacementMapUv:dt&&p(x.displacementMap.channel),emissiveMapUv:ut&&p(x.emissiveMap.channel),metalnessMapUv:yt&&p(x.metalnessMap.channel),roughnessMapUv:It&&p(x.roughnessMap.channel),anisotropyMapUv:Ht&&p(x.anisotropyMap.channel),clearcoatMapUv:Z&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(x.sheenRoughnessMap.channel),specularMapUv:gt&&p(x.specularMap.channel),specularColorMapUv:Ct&&p(x.specularColorMap.channel),specularIntensityMapUv:kt&&p(x.specularIntensityMap.channel),transmissionMapUv:nt&&p(x.transmissionMap.channel),thicknessMapUv:mt&&p(x.thicknessMap.channel),alphaMapUv:At&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||Lt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!O.attributes.uv&&($||At),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:P,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:k,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(E,x),d(E,x)),E.push(x.customProgramCacheKey),E.join()}function v(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function d(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){let E=u[x.type],L;if(E){let U=Ci[E];L=Y0.clone(U.uniforms)}else L=x.uniforms;return L}function T(x,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new pM(i,E,x,s),c.push(L),h.set(E,L)),L}function w(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:g,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:y}}function vM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,v,d){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:v,group:d},i[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=m,g.materialVariant=o(u),g.groupOrder=_,g.renderOrder=u.renderOrder,g.z=v,g.group=d),t++,g}function l(u,p,m,_,v,d,g){g.reversedDepth===!0&&(v=-v);let T=a(u,p,m,_,v,d);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(u,p,m,_,v,d){let g=a(u,p,m,_,v,d);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function h(u,p){e.length>1&&e.sort(u||yM),n.length>1&&n.sort(p||fd),s.length>1&&s.sort(p||fd)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function MM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new he};break;case"SpotLight":e={position:new rt,direction:new rt,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bM=0;function AM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function SM(i){let t=new _M,e=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Ae,o=new Ae;function a(c){let h=0,f=0,u=0,p=0,m=0,_=0,v=0,d=0,g=0,T=0,w=0,A=0,y=0,x=0,E=0,L=0;c.sort(AM);for(let W=0,R=c.length;W<R;W++){let D=c[W],O=D.color,b=D.intensity,I=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xs?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*b,f+=O.g*b,u+=O.b*b;else if(D.isSunLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,N=e.get(D);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=N,n.sunShadowMap[m]=z;let H=X.getViewportCount();for(let k=0;k<H;k++)n.sunShadowMatrix[_+k]=X.getMatrix(k),n.sunShadowCascade[_+k]=X._cascadeData[k];_+=H,m++}n.sun[p]=V,p++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,N=e.get(D);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,n.directionalShadow[v]=N,n.directionalShadowMap[v]=z,n.directionalShadowMatrix[v]=D.shadow.matrix,A++}n.directional[v]=V,v++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(b),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[g]=V;let X=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[g]=X.matrix,D.castShadow){let N=e.get(D);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=z,x++}g++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(O).multiplyScalar(b),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=V,T++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let X=D.shadow,N=e.get(D);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,N.shadowCameraNear=X.camera.near,N.shadowCameraFar=X.camera.far,n.pointShadow[d]=N,n.pointShadowMap[d]=z,n.pointShadowMatrix[d]=D.shadow.matrix,y++}n.point[d]=V,d++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(b),V.groundColor.copy(D.groundColor).multiplyScalar(b),n.hemi[w]=V,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==d||U.spotLength!==g||U.rectAreaLength!==T||U.hemiLength!==w||U.numSunShadows!==m||U.numDirectionalShadows!==A||U.numPointShadows!==y||U.numSpotShadows!==x||U.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=v,n.spot.length=g,n.rectArea.length=T,n.point.length=d,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,U.sunLength=p,U.directionalLength=v,U.pointLength=d,U.spotLength=g,U.rectAreaLength=T,U.hemiLength=w,U.numSunShadows=m,U.numDirectionalShadows=A,U.numPointShadows=y,U.numSpotShadows=x,U.numSpotMaps=E,n.version=bM++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,v=0,d=h.matrixWorldInverse;for(let g=0,T=c.length;g<T;g++){let w=c[g];if(w.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),f++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(w.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),m++}else if(w.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let A=n.hemi[v];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:n}}function pd(i){let t=new SM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function TM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pd(i),t.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,RM=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],PM=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],md=new Ae,No=new rt,xu=new rt;function IM(i,t,e){let n=new Fs,s=new de,r=new de,o=new oe,a=new Ka,l=new Za,c={},h=e.maxTextureSize,f={[ms]:We,[We]:ms,[Ce]:Ce},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:EM,fragmentShader:CM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let d=this.type;this.render=function(y,x,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===m0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let L=i.getRenderTarget(),U=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Us),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=d!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(b=>b.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,b=y.length;O<b;O++){let I=y[O],z=I.shadow;if(z===void 0){ie("WebGLShadowMap:",I,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Pr){if(I.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:xs,type:ai,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),z.map.texture.name=I.name+".shadowMap",z.map.depthTexture=new oi(s.x,s.y,jn),z.map.depthTexture.name=I.name+".shadowMapDepth",z.map.depthTexture.format=wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He}else I.isPointLight?(z.map=new Fo(s.x),z.map.depthTexture=new xo(s.x,zn)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new oi(s.x,s.y,zn)),z.map.depthTexture.name=I.name+".shadowMap",z.map.depthTexture.format=wi,this.type===Ao?(z.map.depthTexture.compareFunction=X?nu:eu,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let N=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();I.isPointLight!==!0&&z.updateMatrices(I,E);let H=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let k=0;k<N;k++){let F=z.getCamera(k);if(I.isPointLight){let M=z.camera,S=z.matrix,B=I.distance||M.far;B!==M.far&&(M.far=B,M.updateProjectionMatrix()),No.setFromMatrixPosition(I.matrixWorld),M.position.copy(No),xu.copy(M.position),xu.add(RM[k]),M.up.copy(PM[k]),M.lookAt(xu),M.updateMatrixWorld(),S.makeTranslation(-No.x,-No.y,-No.z),md.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),z._frustum.setFromProjectionMatrix(md,M.coordinateSystem,M.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,k),i.clear();else{k===0&&(i.setRenderTarget(z.map),i.clear());let M=z.getViewport(k);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),R.viewport(o)}n=z.getFrustum(k),w(x,E,F,I,H,this.type)}z.isPointLightShadow!==!0&&this.type===Pr&&g(z,E),z.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(L,U,W)};function g(y,x){let E=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:xs,type:ai}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,E,u,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,E,p,_,null)}function T(y,x,E,L){let U=null,W=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(W!==void 0)U=W;else if(U=E.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=U.uuid,D=x.uuid,O=c[R];O===void 0&&(O={},c[R]=O);let b=O[D];b===void 0&&(b=U.clone(),O[D]=b,x.addEventListener("dispose",A)),U=b}if(U.visible=x.visible,U.wireframe=x.wireframe,L===Pr?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let R=i.properties.get(U);R.light=E}return U}function w(y,x,E,L,U,W){if(y.visible===!1)return;if(y.layers.test(U)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&W===Pr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let O=t.update(y),b=y.material;if(Array.isArray(b)){let I=O.groups;for(let z=0,V=I.length;z<V;z++){let X=I[z],N=b[X.materialIndex];if(N&&N.visible){let H=T(y,N,L,W);y.onBeforeShadow(i,y,x,E,O,H,X),i.renderBufferDirect(E,null,O,H,y,X),y.onAfterShadow(i,y,x,E,O,H,X)}}}else if(b.visible){let I=T(y,b,L,W);y.onBeforeShadow(i,y,x,E,O,I,null),i.renderBufferDirect(E,null,O,I,y,null),y.onAfterShadow(i,y,x,E,O,I,null)}}let D=y.children;for(let O=0,b=D.length;O<b;O++)w(D[O],x,E,L,U,W)}function A(y){y.target.removeEventListener("dispose",A);for(let E in c){let L=c[E],U=y.target.uuid;U in L&&(L[U].dispose(),delete L[U])}}}function LM(i,t){function e(){let nt=!1,mt=new oe,_t=null,At=new oe(0,0,0,0);return{setMask:function(Nt){_t!==Nt&&!nt&&(i.colorMask(Nt,Nt,Nt,Nt),_t=Nt)},setLocked:function(Nt){nt=Nt},setClear:function(Nt,zt,$t,Mt,ae){ae===!0&&(Nt*=Mt,zt*=Mt,$t*=Mt),mt.set(Nt,zt,$t,Mt),At.equals(mt)===!1&&(i.clearColor(Nt,zt,$t,Mt),At.copy(mt))},reset:function(){nt=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let nt=!1,mt=!1,_t=null,At=null,Nt=null;return{setReversed:function(zt){if(mt!==zt){let $t=t.get("EXT_clip_control");zt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),mt=zt;let Mt=Nt;Nt=null,this.setClear(Mt)}},getReversed:function(){return mt},setTest:function(zt){zt?P(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(zt){_t!==zt&&!nt&&(i.depthMask(zt),_t=zt)},setFunc:function(zt){if(mt&&(zt=X0[zt]),At!==zt){switch(zt){case Na:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Mr:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=zt}},setLocked:function(zt){nt=zt},setClear:function(zt){Nt!==zt&&(Nt=zt,mt&&(zt=1-zt),i.clearDepth(zt))},reset:function(){nt=!1,_t=null,At=null,Nt=null,mt=!1}}}function s(){let nt=!1,mt=null,_t=null,At=null,Nt=null,zt=null,$t=null,Mt=null,ae=null;return{setTest:function(Jt){nt||(Jt?P(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Jt){mt!==Jt&&!nt&&(i.stencilMask(Jt),mt=Jt)},setFunc:function(Jt,Ft,qt){(_t!==Jt||At!==Ft||Nt!==qt)&&(i.stencilFunc(Jt,Ft,qt),_t=Jt,At=Ft,Nt=qt)},setOp:function(Jt,Ft,qt){(zt!==Jt||$t!==Ft||Mt!==qt)&&(i.stencilOp(Jt,Ft,qt),zt=Jt,$t=Ft,Mt=qt)},setLocked:function(Jt){nt=Jt},setClear:function(Jt){ae!==Jt&&(i.clearStencil(Jt),ae=Jt)},reset:function(){nt=!1,mt=null,_t=null,At=null,Nt=null,zt=null,$t=null,Mt=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,T=null,w=null,A=null,y=null,x=null,E=new he(0,0,0),L=0,U=!1,W=null,R=null,D=null,O=null,b=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=V>=2);let N=null,H={},k=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),M=new oe().fromArray(k),S=new oe().fromArray(F);function B(nt,mt,_t,At){let Nt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(nt,zt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<_t;$t++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(mt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return zt}let C={};C[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),C[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),C[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(yr),ot(!1),dt(Ih),P(i.CULL_FACE),it(Us);function P(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function G(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function j(nt,mt){return nt===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===mt&&u[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),u[i.DRAW_FRAMEBUFFER]=mt,u[i.READ_FRAMEBUFFER]=mt,!0):u[nt]===mt?!1:(i.bindFramebuffer(nt,mt),u[nt]=mt,!0)}function $(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),u[nt]||null}function q(nt,mt){let _t=m,At=!1;if(nt){_t=p.get(mt),_t===void 0&&(_t=[],p.set(mt,_t));let Nt=nt.textures;if(_t.length!==Nt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,$t=Nt.length;zt<$t;zt++)_t[zt]=i.COLOR_ATTACHMENT0+zt;_t.length=Nt.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function tt(nt){return _!==nt?(i.useProgram(nt),_=nt,!0):!1}let J={[Os]:i.FUNC_ADD,[g0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};J[v0]=i.MIN,J[y0]=i.MAX;let K={[fc]:i.ZERO,[dc]:i.ONE,[M0]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[A0]:i.SRC_ALPHA_SATURATE,[w0]:i.DST_COLOR,[pc]:i.DST_ALPHA,[_0]:i.ONE_MINUS_SRC_COLOR,[zh]:i.ONE_MINUS_SRC_ALPHA,[b0]:i.ONE_MINUS_DST_COLOR,[mc]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[T0]:i.ONE_MINUS_CONSTANT_COLOR,[E0]:i.CONSTANT_ALPHA,[C0]:i.ONE_MINUS_CONSTANT_ALPHA};function it(nt,mt,_t,At,Nt,zt,$t,Mt,ae,Jt){if(nt===Us){v===!0&&(G(i.BLEND),v=!1);return}if(v===!1&&(P(i.BLEND),v=!0),nt!==uc){if(nt!==d||Jt!==U){if((g!==Os||A!==Os)&&(i.blendEquation(i.FUNC_ADD),g=Os,A=Os),Jt)switch(nt){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lh:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",nt);break}T=null,w=null,y=null,x=null,E.set(0,0,0),L=0,d=nt,U=Jt}return}Nt=Nt||mt,zt=zt||_t,$t=$t||At,(mt!==g||Nt!==A)&&(i.blendEquationSeparate(J[mt],J[Nt]),g=mt,A=Nt),(_t!==T||At!==w||zt!==y||$t!==x)&&(i.blendFuncSeparate(K[_t],K[At],K[zt],K[$t]),T=_t,w=At,y=zt,x=$t),(Mt.equals(E)===!1||ae!==L)&&(i.blendColor(Mt.r,Mt.g,Mt.b,ae),E.copy(Mt),L=ae),d=nt,U=!1}function at(nt,mt){nt.side===Ce?G(i.CULL_FACE):P(i.CULL_FACE);let _t=nt.side===We;mt&&(_t=!_t),ot(_t),nt.blending===Ir&&nt.transparent===!1?it(Us):it(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let At=nt.stencilWrite;a.setTest(At),At&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),yt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(nt){W!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),W=nt)}function dt(nt){nt!==d0?(P(i.CULL_FACE),nt!==R&&(nt===Ih?i.cullFace(i.BACK):nt===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),R=nt}function ut(nt){nt!==D&&(z&&i.lineWidth(nt),D=nt)}function yt(nt,mt,_t){nt?(P(i.POLYGON_OFFSET_FILL),(O!==mt||b!==_t)&&(O=mt,b=_t,o.getReversed()&&(mt=-mt,_t=-_t),i.polygonOffset(mt,_t))):G(i.POLYGON_OFFSET_FILL)}function It(nt){nt?P(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function Lt(nt){nt===void 0&&(nt=i.TEXTURE0+I-1),N!==nt&&(i.activeTexture(nt),N=nt)}function et(nt,mt,_t){_t===void 0&&(N===null?_t=i.TEXTURE0+I-1:_t=N);let At=H[_t];At===void 0&&(At={type:void 0,texture:void 0},H[_t]=At),(At.type!==nt||At.texture!==mt)&&(N!==_t&&(i.activeTexture(_t),N=_t),i.bindTexture(nt,mt||C[nt]),At.type=nt,At.texture=mt)}function bt(){let nt=H[N];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function vt(){try{i.texSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function fe(){try{i.texSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Z(){try{i.texStorage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Y(){try{i.texStorage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function ct(){try{i.texImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function wt(){try{i.texImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function xt(nt){return f[nt]!==void 0?f[nt]:i.getParameter(nt)}function Pt(nt,mt){f[nt]!==mt&&(i.pixelStorei(nt,mt),f[nt]=mt)}function Rt(nt){M.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function pt(nt){S.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),S.copy(nt))}function gt(nt,mt){let _t=c.get(mt);_t===void 0&&(_t=new WeakMap,c.set(mt,_t));let At=_t.get(nt);At===void 0&&(At=i.getUniformBlockIndex(mt,nt.name),i.uniformBlockBinding(mt,At,At),_t.set(nt,At))}function Ct(nt,mt,_t){let Nt=c.get(mt).get(nt);l[Nt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,_t),l[Nt]=_t)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,H={},u={},l={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,T=null,w=null,A=null,y=null,x=null,E=new he(0,0,0),L=0,U=!1,W=null,R=null,D=null,O=null,b=null,M.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:G,bindFramebuffer:j,getBoundFramebuffer:$,drawBuffers:q,useProgram:tt,setBlending:it,setMaterial:at,setFlipSided:ot,setCullFace:dt,setLineWidth:ut,setPolygonOffset:yt,setScissorTest:It,activeTexture:Lt,bindTexture:et,unbindTexture:bt,compressedTexImage2D:Tt,compressedTexImage3D:Gt,texImage2D:ct,texImage3D:wt,pixelStorei:Pt,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:Z,texStorage3D:Y,texSubImage2D:vt,texSubImage3D:fe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Ht,scissor:Rt,viewport:pt,reset:kt}}function DM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(Z=>m.delete(Z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(Z,Y){return v?new OffscreenCanvas(Z,Y):co("canvas")}function g(Z,Y,ct){let wt=1,xt=Ht(Z);if((xt.width>ct||xt.height>ct)&&(wt=ct/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Pt=Math.floor(wt*xt.width),Rt=Math.floor(wt*xt.height);u===void 0&&(u=d(Pt,Rt));let pt=Y?d(Pt,Rt):u;return pt.width=Pt,pt.height=Rt,pt.getContext("2d").drawImage(Z,0,0,Pt,Rt),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Pt+"x"+Rt+")."),pt}else return"data"in Z&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),Z;return Z}function T(Z){return Z.type===jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function w(Z){i.generateMipmap(Z)}function A(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Z,Y,ct,wt,xt,Pt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Rt;wt&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=Y;if(Y===i.RED&&(ct===i.FLOAT&&(pt=i.R32F),ct===i.HALF_FLOAT&&(pt=i.R16F),ct===i.UNSIGNED_BYTE&&(pt=i.R8),ct===i.UNSIGNED_SHORT&&Rt&&(pt=Rt.R16_EXT),ct===i.SHORT&&Rt&&(pt=Rt.R16_SNORM_EXT)),Y===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.R8UI),ct===i.UNSIGNED_SHORT&&(pt=i.R16UI),ct===i.UNSIGNED_INT&&(pt=i.R32UI),ct===i.BYTE&&(pt=i.R8I),ct===i.SHORT&&(pt=i.R16I),ct===i.INT&&(pt=i.R32I)),Y===i.RG&&(ct===i.FLOAT&&(pt=i.RG32F),ct===i.HALF_FLOAT&&(pt=i.RG16F),ct===i.UNSIGNED_BYTE&&(pt=i.RG8),ct===i.UNSIGNED_SHORT&&Rt&&(pt=Rt.RG16_EXT),ct===i.SHORT&&Rt&&(pt=Rt.RG16_SNORM_EXT)),Y===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RG16UI),ct===i.UNSIGNED_INT&&(pt=i.RG32UI),ct===i.BYTE&&(pt=i.RG8I),ct===i.SHORT&&(pt=i.RG16I),ct===i.INT&&(pt=i.RG32I)),Y===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),ct===i.UNSIGNED_INT&&(pt=i.RGB32UI),ct===i.BYTE&&(pt=i.RGB8I),ct===i.SHORT&&(pt=i.RGB16I),ct===i.INT&&(pt=i.RGB32I)),Y===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(pt=i.RGBA32UI),ct===i.BYTE&&(pt=i.RGBA8I),ct===i.SHORT&&(pt=i.RGBA16I),ct===i.INT&&(pt=i.RGBA32I)),Y===i.RGB&&(ct===i.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGB16_EXT),ct===i.SHORT&&Rt&&(pt=Rt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),Y===i.RGBA){let gt=Pt?oo:ge.getTransfer(xt);ct===i.FLOAT&&(pt=i.RGBA32F),ct===i.HALF_FLOAT&&(pt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(pt=gt===Te?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGBA16_EXT),ct===i.SHORT&&Rt&&(pt=Rt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(Z,Y){let ct;return Z?Y===null||Y===zn||Y===ks?ct=i.DEPTH24_STENCIL8:Y===jn?ct=i.DEPTH32F_STENCIL8:Y===Lr&&(ct=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Y===null||Y===zn||Y===ks?ct=i.DEPTH_COMPONENT24:Y===jn?ct=i.DEPTH_COMPONENT32F:Y===Lr&&(ct=i.DEPTH_COMPONENT16),ct}function E(Z,Y){return T(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==He&&Z.minFilter!==Mn?Math.log2(Math.max(Y.width,Y.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?Y.mipmaps.length:1}function L(Z){let Y=new WeakRef(Z);n.get(Z).__ref=Y,m.add(Y),_.register(Z,Y,Y)}function U(Z){let Y=n.get(Z).__ref;Y!==void 0&&(m.delete(Y),_.unregister(Y))}function W(Z){D(Z.target)}function R(Z){O(Z.target)}function D(Z){Z.removeEventListener("dispose",W),U(Z),I(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&f.delete(Z)}function O(Z){Z.removeEventListener("dispose",R),U(Z),V(Z)}function b(){for(let Z of m){let Y=Z.deref();Y!==void 0&&(Y.isRenderTarget===!0?O(Y):D(Y))}m.clear(),f.clear()}function I(Z){let Y=n.get(Z);if(Y.__webglInit===void 0)return;let ct=Z.source,wt=p.get(ct);if(wt){let xt=wt[Y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&z(Z),Object.keys(wt).length===0&&p.delete(ct)}n.remove(Z)}function z(Z){let Y=n.get(Z);i.deleteTexture(Y.__webglTexture);let ct=Z.source,wt=p.get(ct);delete wt[Y.__cacheKey],o.memory.textures--}function V(Z){let Y=n.get(Z);Y.__depthDisposeCallback&&Y.__depthDisposeCallback();let ct=Z.depthTexture;if(ct&&ct.renderTarget===Z&&D(ct),Z.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(Y.__webglFramebuffer[xt]))for(let Pt=0;Pt<Y.__webglFramebuffer[xt].length;Pt++)i.deleteFramebuffer(Y.__webglFramebuffer[xt][Pt]);else i.deleteFramebuffer(Y.__webglFramebuffer[xt]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[xt])}else{if(Array.isArray(Y.__webglFramebuffer))for(let xt=0;xt<Y.__webglFramebuffer.length;xt++)i.deleteFramebuffer(Y.__webglFramebuffer[xt]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let xt=0;xt<Y.__webglColorRenderbuffer.length;xt++)Y.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[xt]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let wt=Z.textures;for(let xt=0,Pt=wt.length;xt<Pt;xt++){let Rt=n.get(wt[xt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(wt[xt])}n.remove(Z)}let X=0;function N(){X=0}function H(){return X}function k(Z){X=Z}function F(){let Z=X;return Z>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,Z}function M(Z){let Y=[];return Y.push(Z.wrapS),Y.push(Z.wrapT),Y.push(Z.wrapR||0),Y.push(Z.magFilter),Y.push(Z.minFilter),Y.push(Z.anisotropy),Y.push(Z.internalFormat),Y.push(Z.format),Y.push(Z.type),Y.push(Z.generateMipmaps),Y.push(Z.mipmapsAutoUpdate),Y.push(Z.premultiplyAlpha),Y.push(Z.flipY),Y.push(Z.unpackAlignment),Y.push(Z.colorSpace),Y.join()}function S(Z,Y){let ct=n.get(Z);if(Z.isVideoTexture&&fe(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&ct.__version!==Z.version){let wt=Z.image;if(wt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(ct,Z,Y);return}}else Z.isExternalTexture&&(ct.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+Y)}function B(Z,Y){let ct=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ct.__version!==Z.version){it(ct,Z,Y);return}else Z.isExternalTexture&&(ct.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+Y)}function C(Z,Y){let ct=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ct.__version!==Z.version){it(ct,Z,Y);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+Y)}function P(Z,Y){let ct=n.get(Z);if(Z.version>0&&ct.__version!==Z.version){at(ct,Z,Y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+Y)}let G={[Ha]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},j={[He]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[Yh]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[I0]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},$={[N0]:i.NEVER,[iu]:i.ALWAYS,[z0]:i.LESS,[eu]:i.LEQUAL,[F0]:i.EQUAL,[nu]:i.GEQUAL,[U0]:i.GREATER,[O0]:i.NOTEQUAL};function q(Z,Y){let ct=Y.magFilter,wt=Y.minFilter;if(Y.type===jn&&Y.format!==wi&&Y.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((ct!==He||wt!==He&&wt!==gc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ct=He,wt=wt!==He&&wt!==Mn&&Y.mipmaps.length>0?gc:He),i.texParameteri(Z,i.TEXTURE_WRAP_S,G[Y.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,G[Y.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,G[Y.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,j[ct]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,j[wt]),Y.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,$[Y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Y.magFilter===He||Y.minFilter!==Yh&&Y.minFilter!==Hi||Y.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(Y.anisotropy>1||n.get(Y).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Y.anisotropy,s.getMaxAnisotropy())),n.get(Y).__currentAnisotropy=Y.anisotropy}}}function tt(Z,Y){let ct=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,Y.addEventListener("dispose",W),L(Y));let wt=Y.source,xt=p.get(wt);xt===void 0&&(xt={},p.set(wt,xt));let Pt=M(Y);if(Pt!==Z.__cacheKey){xt[Pt]===void 0&&(xt[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),xt[Pt].usedTimes++;let Rt=xt[Z.__cacheKey];Rt!==void 0&&(xt[Z.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(Y)),Z.__cacheKey=Pt,Z.__webglTexture=xt[Pt].texture}return ct}function J(Z,Y,ct){return Math.floor(Math.floor(Z/ct)/Y)}function K(Z,Y,ct,wt){let Pt=Z.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,ct,wt,Y.data);else{Pt.sort((kt,nt)=>kt.start-nt.start);let Rt=0;for(let kt=1;kt<Pt.length;kt++){let nt=Pt[Rt],mt=Pt[kt],_t=nt.start+nt.count,At=J(mt.start,Y.width,4),Nt=J(nt.start,Y.width,4);mt.start<=_t+1&&At===Nt&&J(mt.start+mt.count-1,Y.width,4)===At?nt.count=Math.max(nt.count,mt.start+mt.count-nt.start):(++Rt,Pt[Rt]=mt)}Pt.length=Rt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,Y.width);for(let kt=0,nt=Pt.length;kt<nt;kt++){let mt=Pt[kt],_t=Math.floor(mt.start/4),At=Math.ceil(mt.count/4),Nt=_t%Y.width,zt=Math.floor(_t/Y.width),$t=At,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Nt,zt,$t,Mt,ct,wt,Y.data)}Z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function it(Z,Y,ct){let wt=i.TEXTURE_2D;(Y.isDataArrayTexture||Y.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),Y.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=tt(Z,Y),Pt=Y.source;e.bindTexture(wt,Z.__webglTexture,i.TEXTURE0+ct);let Rt=n.get(Pt);if(Pt.version!==Rt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&Y.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),ae=Y.colorSpace===li?null:ge.getPrimaries(Y.colorSpace),Jt=Y.colorSpace===li||Mt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment);let gt=g(Y.image,!1,s.maxTextureSize);gt=Yt(Y,gt);let Ct=r.convert(Y.format,Y.colorSpace),kt=r.convert(Y.type),nt=y(Y.internalFormat,Ct,kt,Y.normalized,Y.colorSpace,Y.isVideoTexture);q(wt,Y);let mt,_t=Y.mipmaps,At=Y.isVideoTexture!==!0,Nt=Rt.__version===void 0||xt===!0,zt=Pt.dataReady,$t=E(Y,gt);if(Y.isDepthTexture)nt=x(Y.format===Ti,Y.type),Nt&&(At?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,kt,null));else if(Y.isDataTexture)if(_t.length>0){At&&Nt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],At?zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,kt,mt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,kt,mt.data);Y.generateMipmaps=!1}else At?(Nt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,gt.width,gt.height),zt&&K(Y,gt,Ct,kt)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,kt,gt.data);else if(Y.isCompressedTexture)if(Y.isCompressedArrayTexture){At&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,nt,_t[0].width,_t[0].height,gt.depth);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)if(mt=_t[Mt],Y.format!==ci)if(Ct!==null)if(At){if(zt)if(Y.layerUpdates.size>0){let Jt=hu(mt.width,mt.height,Y.format,Y.type);for(let Ft of Y.layerUpdates){let qt=mt.data.subarray(Ft*Jt/mt.data.BYTES_PER_ELEMENT,(Ft+1)*Jt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ft,mt.width,mt.height,1,Ct,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,mt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,kt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,Ct,kt,mt.data);Y.layerUpdates.size>0&&Y.clearLayerUpdates()}else{At&&Nt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],Y.format!==ci?Ct!==null?At?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,mt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,kt,mt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,kt,mt.data)}else if(Y.isDataArrayTexture)if(At){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,nt,gt.width,gt.height,gt.depth),zt)if(Y.layerUpdates.size>0){let Mt=hu(gt.width,gt.height,Y.format,Y.type);for(let ae of Y.layerUpdates){let Jt=gt.data.subarray(ae*Mt/gt.data.BYTES_PER_ELEMENT,(ae+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,gt.width,gt.height,1,Ct,kt,Jt)}Y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,kt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,Ct,kt,gt.data);else if(Y.isData3DTexture)At?(Nt&&e.texStorage3D(i.TEXTURE_3D,$t,nt,gt.width,gt.height,gt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,kt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,Ct,kt,gt.data);else if(Y.isFramebufferTexture){if(Nt)if(At)e.texStorage2D(i.TEXTURE_2D,$t,nt,gt.width,gt.height);else{let Mt=gt.width,ae=gt.height;for(let Jt=0;Jt<$t;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,nt,Mt,ae,0,Ct,kt,null),Mt>>=1,ae>>=1}}else if(Y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(Y),Mt.onpaint=qt=>{let ye=qt.changedElements;for(let wn of f)ye.includes(wn.image)&&(wn.needsUpdate=!0)},Mt.requestPaint();return}let ae;try{ae=Mt.getElementImageDefaultSize(gt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;Mt.requestPaint();return}let Jt=Math.ceil(ae.width),Ft=Math.ceil(ae.height);if(Jt===0||Ft===0)return;(Nt||Z.__width!==Jt||Z.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),Z.__width=Jt,Z.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Jt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Nt){let Mt=Ht(_t[0]);e.texStorage2D(i.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],At?zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct,kt,mt):e.texImage2D(i.TEXTURE_2D,Mt,nt,Ct,kt,mt);Y.generateMipmaps=!1}else if(At){if(Nt){let Mt=Ht(gt);e.texStorage2D(i.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,kt,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,Ct,kt,gt);T(Y)&&Y.mipmapsAutoUpdate===!0&&w(wt),Rt.__version=Pt.version,Y.onUpdate&&Y.onUpdate(Y)}Z.__version=Y.version}function at(Z,Y,ct){if(Y.image.length!==6)return;let wt=tt(Z,Y),xt=Y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+ct);let Pt=n.get(xt);if(xt.version!==Pt.__version||wt===!0){e.activeTexture(i.TEXTURE0+ct);let Rt=ge.getPrimaries(ge.workingColorSpace),pt=Y.colorSpace===li?null:ge.getPrimaries(Y.colorSpace),gt=Y.colorSpace===li||Rt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=Y.isCompressedTexture||Y.image[0].isCompressedTexture,kt=Y.image[0]&&Y.image[0].isDataTexture,nt=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!kt?nt[Ft]=g(Y.image[Ft],!0,s.maxCubemapSize):nt[Ft]=kt?Y.image[Ft].image:Y.image[Ft],nt[Ft]=Yt(Y,nt[Ft]);let mt=nt[0],_t=r.convert(Y.format,Y.colorSpace),At=r.convert(Y.type),Nt=y(Y.internalFormat,_t,At,Y.normalized,Y.colorSpace),zt=Y.isVideoTexture!==!0,$t=Pt.__version===void 0||wt===!0,Mt=xt.dataReady,ae=E(Y,mt);q(i.TEXTURE_CUBE_MAP,Y);let Jt;if(Y.isDepthTexture){if(Nt=x(Y.format===Ti,Y.type),$t)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,mt.width,mt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,mt.width,mt.height,0,_t,At,null)}else if(Ct){zt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Nt,mt.width,mt.height);for(let Ft=0;Ft<6;Ft++){Jt=nt[Ft].mipmaps;for(let qt=0;qt<Jt.length;qt++){let ye=Jt[qt];Y.format!==ci?_t!==null?zt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,0,0,ye.width,ye.height,_t,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,Nt,ye.width,ye.height,0,ye.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,0,0,ye.width,ye.height,_t,At,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,Nt,ye.width,ye.height,0,_t,At,ye.data)}}}else{if(Jt=Y.mipmaps,zt&&$t){Jt.length>0&&ae++;let Ft=Ht(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Nt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(kt){zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,nt[Ft].width,nt[Ft].height,_t,At,nt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,nt[Ft].width,nt[Ft].height,0,_t,At,nt[Ft].data);for(let qt=0;qt<Jt.length;qt++){let wn=Jt[qt].image[Ft].image;zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,0,0,wn.width,wn.height,_t,At,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,Nt,wn.width,wn.height,0,_t,At,wn.data)}}else{zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,_t,At,nt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,_t,At,nt[Ft]);for(let qt=0;qt<Jt.length;qt++){let ye=Jt[qt];zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,0,0,_t,At,ye.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,Nt,_t,At,ye.image[Ft])}}}T(Y)&&Y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Pt.__version=xt.version,Y.onUpdate&&Y.onUpdate(Y)}Z.__version=Y.version}function ot(Z,Y,ct,wt,xt,Pt){let Rt=r.convert(ct.format,ct.colorSpace),pt=r.convert(ct.type),gt=y(ct.internalFormat,Rt,pt,ct.normalized,ct.colorSpace),Ct=n.get(Y),kt=n.get(ct);if(kt.__renderTarget=Y,!Ct.__hasExternalTextures){let nt=Math.max(1,Y.width>>Pt),mt=Math.max(1,Y.height>>Pt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Pt,gt,nt,mt,Y.depth,0,Rt,pt,null):e.texImage2D(xt,Pt,gt,nt,mt,0,Rt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,0,Gt(Y)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(Z,Y,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),Y.depthBuffer){let wt=Y.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Pt=x(Y.stencilBuffer,xt),Rt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),Pt,Y.width,Y.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),Pt,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Z)}else{let wt=Y.textures;for(let xt=0;xt<wt.length;xt++){let Pt=wt[xt],Rt=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),gt=y(Pt.internalFormat,Rt,pt,Pt.normalized,Pt.colorSpace);vt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,Y.width,Y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(Z,Y,ct){let wt=Y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(Y.depthTexture&&Y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(Y.depthTexture);xt.__renderTarget=Y;let Pt=wt?Y.depthTexture.image[0]:Y.depthTexture.image;(!xt.__webglTexture||Pt.width!==Y.width||Pt.height!==Y.height)&&(Pt.width=Y.width,Pt.height=Y.height,Y.depthTexture.needsUpdate=!0),wt?P(Y.depthTexture,0):S(Y.depthTexture,0);let Rt=xt.__webglTexture,pt=Gt(Y),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Ct=Y.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(Y.depthTexture.format===wi)vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else if(Y.depthTexture.format===Ti)vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(Z){let Y=n.get(Z),ct=Z.isWebGLCubeRenderTarget===!0;if(Y.__boundDepthTexture!==Z.depthTexture){let wt=Z.depthTexture;if(Y.__depthDisposeCallback&&Y.__depthDisposeCallback(),wt){let xt=()=>{delete Y.__boundDepthTexture,delete Y.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),Y.__depthDisposeCallback=xt}Y.__boundDepthTexture=wt}if(Z.depthTexture&&!Y.__autoAllocateDepthBuffer)if(ct)for(let wt=0;wt<6;wt++)ut(Y.__webglFramebuffer[wt],Z,wt);else Z.texture.mipmaps.length>0?ut(Y.__webglFramebuffer[0],Z,0):ut(Y.__webglFramebuffer,Z,0);else if(ct){Y.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[wt]),Y.__webglDepthbuffer[wt]===void 0)Y.__webglDepthbuffer[wt]=i.createRenderbuffer(),dt(Y.__webglDepthbuffer[wt],Z,!1);else{let xt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=Y.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Pt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),Y.__webglDepthbuffer===void 0)Y.__webglDepthbuffer=i.createRenderbuffer(),dt(Y.__webglDepthbuffer,Z,!1);else{let xt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=Y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(Z,Y,ct){let wt=n.get(Z);Y!==void 0&&ot(wt.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&yt(Z)}function Lt(Z){let Y=Z.texture,ct=n.get(Z),wt=n.get(Y);Z.addEventListener("dispose",R),L(Z);let xt=Z.textures,Pt=Z.isWebGLCubeRenderTarget===!0,Rt=xt.length>1;if(Rt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=Y.version,o.memory.textures++),Pt){ct.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(Y.mipmaps.length>0){ct.__webglFramebuffer[pt]=[];for(let gt=0;gt<Y.mipmaps.length;gt++)ct.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else ct.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(Y.mipmaps.length>0){ct.__webglFramebuffer=[];for(let pt=0;pt<Y.mipmaps.length;pt++)ct.__webglFramebuffer[pt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=n.get(xt[pt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(Z.samples>0&&vt(Z)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let gt=xt[pt];ct.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Ct=r.convert(gt.format,gt.colorSpace),kt=r.convert(gt.type),nt=y(gt.internalFormat,Ct,kt,gt.normalized,gt.colorSpace,Z.isXRRenderTarget===!0),mt=Gt(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,nt,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(ct.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),q(i.TEXTURE_CUBE_MAP,Y);for(let pt=0;pt<6;pt++)if(Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[pt][gt],Z,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else ot(ct.__webglFramebuffer[pt],Z,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);T(Y)?w(i.TEXTURE_CUBE_MAP):Y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=xt[pt],kt=n.get(Ct),nt=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(nt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,kt.__webglTexture),q(nt,Ct),ot(ct.__webglFramebuffer,Z,Ct,i.COLOR_ATTACHMENT0+pt,nt,0),T(Ct)&&w(nt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(pt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,wt.__webglTexture),q(pt,Y),Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[gt],Z,Y,i.COLOR_ATTACHMENT0,pt,gt);else ot(ct.__webglFramebuffer,Z,Y,i.COLOR_ATTACHMENT0,pt,0);T(Y)?w(pt):Y.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&yt(Z)}function et(Z){let Y=Z.textures;for(let ct=0,wt=Y.length;ct<wt;ct++){let xt=Y[ct];if(T(xt)&&xt.mipmapsAutoUpdate===!0){let Pt=A(Z),Rt=n.get(xt).__webglTexture;e.bindTexture(Pt,Rt),w(Pt),e.unbindTexture()}}}let bt=[];function Tt(Z){if(Z.samples>0){if(vt(Z)===!1){let Y=Z.textures,ct=Z.width,wt=Z.height,xt=i.COLOR_BUFFER_BIT,Pt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(Z),pt=Y.length>1;if(pt)for(let Ct=0;Ct<Y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<Y.length;Ct++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let kt=n.get(Y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,ct,wt,0,0,ct,wt,xt,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+Ct),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&bt.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ct=0;Ct<Y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let kt=n.get(Y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let Y=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Y])}}}function Gt(Z){return Math.min(s.maxSamples,Z.samples)}function vt(Z){let Y=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Y.__useRenderToTexture!==!1}function fe(Z){let Y=o.render.frame;h.get(Z)!==Y&&(h.set(Z,Y),Z.update())}function Yt(Z,Y){let ct=Z.colorSpace,wt=Z.format,xt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||ct!==ls&&ct!==li&&(ge.getTransfer(ct)===Te?(wt!==ci||xt!==Nn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",ct)),Y}function Ht(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=H,this.setTextureUnits=k,this.setTexture2D=S,this.setTexture2DArray=B,this.setTexture3D=C,this.setTextureCube=P,this.rebindTextures=It,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=vt,this.dispose=b}function BM(i,t){function e(n,s=li){let r,o=ge.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===ci)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===$h)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===Po)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Ac||n===Sc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Io||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Cc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dc||n===Bc||n===Nc||n===zc||n===Fc||n===Uc||n===Oc||n===kc||n===Hc||n===Gc||n===Vc||n===Xc||n===Wc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Qc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===Lo||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:NM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",v=new Su,d={},g=e.getContextAttributes(),T=null,w=null,A=[],y=[],x=new de,E=null,L=null,U=new yn;U.viewport=new oe;let W=new yn;W.viewport=new oe;let R=[U,W],D=new lc,O=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let S=A[M];return S===void 0&&(S=new br,A[M]=S),S.getTargetRaySpace()},this.getControllerGrip=function(M){let S=A[M];return S===void 0&&(S=new br,A[M]=S),S.getGripSpace()},this.getHand=function(M){let S=A[M];return S===void 0&&(S=new br,A[M]=S),S.getHandSpace()};function I(M){let S=y.indexOf(M.inputSource);if(S===-1)return;let B=A[S];B!==void 0&&(B.update(M.inputSource,M.frame,c||o),B.dispatchEvent({type:M.type,data:M.inputSource}))}function z(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let M=0;M<A.length;M++){let S=y[M];S!==null&&(y[M]=null,A[M].disconnect(S))}O=null,b=null,v.reset();for(let M in d)delete d[M];if(t.setRenderTarget(T),p=null,u=null,f=null,s=null,w=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),L!==null){let M=L.camera;M.fov=L.fov,M.zoom=L.zoom,M.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,C=null,P=null;g.depth&&(P=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=g.stencil?Ti:wi,C=g.stencil?ks:zn);let G={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(G),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new _n(u.textureWidth,u.textureHeight,{format:ci,type:Nn,depthTexture:new oi(u.textureWidth,u.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new _n(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(M){for(let S=0;S<M.removed.length;S++){let B=M.removed[S],C=y.indexOf(B);C>=0&&(y[C]=null,A[C].disconnect(B))}for(let S=0;S<M.added.length;S++){let B=M.added[S],C=y.indexOf(B);if(C===-1){for(let G=0;G<A.length;G++)if(G>=y.length){y.push(B),C=G;break}else if(y[G]===null){y[G]=B,C=G;break}if(C===-1)break}let P=A[C];P&&P.connect(B)}}function X(M,S){S===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(S.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let S=M.near,B=M.far;v.texture!==null&&(v.depthNear>0&&(S=v.depthNear),v.depthFar>0&&(B=v.depthFar)),D.near=W.near=U.near=S,D.far=W.far=U.far=B,(O!==D.near||b!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,b=D.far),D.layers.mask=M.layers.mask|6,U.layers.mask=D.layers.mask&-5,W.layers.mask=D.layers.mask&-3;let C=M.parent,P=D.cameras;X(D,C);for(let G=0;G<P.length;G++)X(P[G],C);D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),L===null&&M.isPerspectiveCamera&&(L={camera:M,fov:M.fov,zoom:M.zoom}),N(M,D,C)};function N(M,S,B){B===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(B.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Xa*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(M){l=M,u!==null&&(u.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(M){return d[M]};let H=null;function k(M,S){if(h=S.getViewerPose(c||o),m=S,h!==null){let B=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let C=!1;B.length!==D.cameras.length&&(D.cameras.length=0,C=!0);for(let $=0;$<B.length;$++){let q=B[$],tt=null;if(p!==null)tt=p.getViewport(q);else{let K=f.getViewSubImage(u,q);tt=K.viewport,$===0&&(t.setRenderTargetTextures(w,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(w))}let J=R[$];J===void 0&&(J=new yn,J.layers.enable($),J.viewport=new oe,R[$]=J),J.matrix.fromArray(q.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(q.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),$===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),C===!0&&D.cameras.push(J)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let $=f.getDepthInformation(B[0]);$&&$.isValid&&$.texture&&v.init($,s.renderState)}if(P&&P.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let $=0;$<B.length;$++){let q=B[$].camera;if(q){let tt=d[q];tt||(tt=new vo,d[q]=tt);let J=f.getCameraImage(q);tt.sourceTexture=J}}}}for(let B=0;B<A.length;B++){let C=y[B],P=A[B];C!==null&&P!==void 0&&P.update(C,S,c||o)}H&&H(M,S),S.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:S}),m=null}let F=new gd;F.setAnimationLoop(k),this.setAnimationLoop=function(M){H=M},this.dispose=function(){}}},FM=new Ae,Td=new se;Td.set(-1,0,0,0,1,0,0,0,1);function UM(i,t){function e(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,au(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,g,T,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),f(v,d)):d.isMeshPhongMaterial?(r(v,d),h(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),u(v,d),d.isMeshPhysicalMaterial&&p(v,d,w)):d.isMeshMatcapMaterial?(r(v,d),m(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),_(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,T):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,e(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,e(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===We&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,e(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===We&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,e(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,e(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let g=t.get(d),T=g.envMap,w=g.envMapRotation;T&&(v.envMap.value=T,v.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Td),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,e(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,T){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=T*.5,d.map&&(v.map.value=d.map,e(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,e(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function u(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){let g=t.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OM(i,t,e,n){let s={},r={};function o(g,T){let w=T.program;n.uniformBlockBinding(g,w,s[g.id])}function a(g,T){let w=s[g.id];w===void 0&&(m(g),w=l(g),s[g.id]=w,g.addEventListener("dispose",v));let A=T.program;n.updateUBOMapping(g,A);let y=t.render.frame;r[g.id]!==y&&(c(g),r[g.id]=y)}function l(g){let T=i.createBuffer(),w=g.__size,A=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(g){let T=s[g.id],w=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,x=w.length;y<x;y++){let E=w[y];if(Array.isArray(E))for(let L=0,U=E.length;L<U;L++)h(E[L],y,L,A);else h(E,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,T,w,A){if(u(g,T,w,A)===!0){let y=g.__offset,x=g.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let U=x[L],W=_(U,!0);f(U,g.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,g.__data)}}function f(g,T,w){typeof g=="number"||typeof g=="boolean"?T[w]=g:g.isMatrix3?(T[w]=g.elements[0],T[w+1]=g.elements[1],T[w+2]=g.elements[2],T[w+3]=0,T[w+4]=g.elements[3],T[w+5]=g.elements[4],T[w+6]=g.elements[5],T[w+7]=0,T[w+8]=g.elements[6],T[w+9]=g.elements[7],T[w+10]=g.elements[8],T[w+11]=0):ArrayBuffer.isView(g)?T.set(g.subarray(0,T.length-w),w):g.toArray(T,w)}function u(g,T,w,A){let y=g.value,x=T+"_"+w;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);let E=A[x],L=!1;for(let U=0;U<y.length;U++)p(y[U],E,U)===!0&&(L=!0);return L}return p(y,A,x)}function p(g,T,w){if(T[w]===void 0)return typeof g=="number"||typeof g=="boolean"?T[w]=g:ArrayBuffer.isView(g)?T[w]=g.slice():T[w]=g.clone(),!0;{let A=T[w];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return T[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(g){let T=g.uniforms,w=0,A=16;for(let x=0,E=T.length;x<E;x++){let L=Array.isArray(T[x])?T[x]:[T[x]];for(let U=0,W=L.length;U<W;U++){let R=L[U],D=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(T[x])||Array.isArray(R.value),b=w;for(let z=0,V=D.length;z<V;z++){let X=D[z],N=_(X,O),H=w%A,k=H%N.boundary,F=H+k;w+=k,F!==0&&A-F<N.storage&&(w+=A-F),z===0&&(b=w),w+=N.storage}let I=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new I((w-b)/Float32Array.BYTES_PER_ELEMENT),R.__offset=b}}let y=w%A;return y>0&&(w+=A-y),g.__size=w,g.__cache={},this}function _(g,T){let w={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(w.boundary=4,w.storage=4):g.isVector2?(w.boundary=8,w.storage=8):g.isVector3||g.isColor?(w.boundary=16,w.storage=12):g.isVector4?(w.boundary=16,w.storage=16):g.isMatrix3?(w.boundary=16,w.storage=48):g.isMatrix4?(w.boundary=16,w.storage=64):g.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(w.boundary=16,w.storage=g.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",g),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(g){let T=g.target;T.removeEventListener("dispose",v),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:d}}var kM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function HM(){return Ei===null&&(Ei=new Sr(kM,16,16,xs,ai),Ei.name="DFG_LUT",Ei.minFilter=Mn,Ei.magFilter=Mn,Ei.wrapS=Mi,Ei.wrapT=Mi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var rl=class{constructor(t={}){let{canvas:e=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=p,v=new Set([wc,_c,Mc]),d=new Set([Nn,zn,Lr,ks,vc,yc]),g=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,x=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,W=!1,R=null,D=null,O=null,b=null;this._outputColorSpace=on;let I=0,z=0,V=null,X=-1,N=null,H=new oe,k=new oe,F=null,M=new he(0),S=0,B=e.width,C=e.height,P=1,G=null,j=null,$=new oe(0,0,B,C),q=new oe(0,0,B,C),tt=!1,J=new Fs,K=new ja,it=!1,at=!1,ot=new Ae,dt=new rt,ut=new oe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Lt(){return V===null?P:1}let et=n;function bt(Q,st){return e.getContext(Q,st)}let Tt,Gt,vt,fe,Yt,Ht,Z,Y,ct,wt,xt,Pt,Rt,pt,gt,Ct,kt,nt,mt,_t,At,Nt,zt;try{let Q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),et===null){let st="webgl2";if(et=bt(st,Q),et===null)throw bt(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(Q){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),te("WebGLRenderer: "+Q.message),Q}function $t(){Tt=new Zv(et),Tt.init(),At=new BM(et,Tt),Gt=new Hv(et,Tt,t,At),vt=new LM(et,Tt),Gt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),D=et.createFramebuffer(),O=et.createFramebuffer(),b=et.createFramebuffer(),fe=new ey(et),Yt=new vM,Ht=new DM(et,Tt,vt,Yt,Gt,At,fe),Z=new Kv(U),Y=new t1(et),Nt=new Ov(et,Y),ct=new $v(et,Y,fe,Nt),wt=new iy(et,ct,Y,Nt,fe),nt=new ny(et,Gt,Ht),gt=new Gv(Yt),xt=new xM(U,Z,Tt,Gt,Nt,gt),Pt=new UM(U,Yt),Rt=new MM,pt=new TM(Tt),kt=new Uv(U,Z,vt,wt,m,l),Ct=new IM(U,wt,Gt),zt=new OM(et,fe,Gt,vt),mt=new kv(et,Tt,fe),_t=new ty(et,Tt,fe),fe.programs=xt.programs,U.capabilities=Gt,U.extensions=Tt,U.properties=Yt,U.renderLists=Rt,U.shadowMap=Ct,U.state=vt,U.info=fe}_!==Nn&&(L=new ry(_,e.width,e.height,a,s,r));let Mt=new Tu(U,et);this.xr=Mt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let Q=Tt.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Tt.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(Q){Q===void 0||Q===P||(P=Q,this.setSize(B,C,!1))},this.getSize=function(Q){return Q.set(B,C)},this.setSize=function(Q,st,ft=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}B=Q,C=st,e.width=Math.floor(Q*P),e.height=Math.floor(st*P),ft===!0&&(e.style.width=Q+"px",e.style.height=st+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,Q,st)},this.getDrawingBufferSize=function(Q){return Q.set(B*P,C*P).floor()},this.setDrawingBufferSize=function(Q,st,ft){B=Q,C=st,P=ft,e.width=Math.floor(Q*ft),e.height=Math.floor(st*ft),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,Q,st)},this.setEffects=function(Q){if(_===Nn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let st=0;st<Q.length;st++)if(Q[st].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy(H)},this.getViewport=function(Q){return Q.copy($)},this.setViewport=function(Q,st,ft,lt){Q.isVector4?$.set(Q.x,Q.y,Q.z,Q.w):$.set(Q,st,ft,lt),vt.viewport(H.copy($).multiplyScalar(Lt()).round())},this.getScissor=function(Q){return Q.copy(q)},this.setScissor=function(Q,st,ft,lt){Q.isVector4?q.set(Q.x,Q.y,Q.z,Q.w):q.set(Q,st,ft,lt),vt.scissor(k.copy(q).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(Q){vt.setScissorTest(tt=Q)},this.setOpaqueSort=function(Q){G=Q},this.setTransparentSort=function(Q){j=Q},this.getClearColor=function(Q){return Q.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(Q=!0,st=!0,ft=!0){let lt=0;if(Q){let ht=!1;if(V!==null){let Dt=V.texture.format;ht=v.has(Dt)}if(ht){let Dt=V.texture.type,Xt=d.has(Dt),Bt=kt.getClearColor(),Ut=kt.getClearAlpha(),Kt=Bt.r,Zt=Bt.g,ce=Bt.b;Xt?(g[0]=Kt,g[1]=Zt,g[2]=ce,g[3]=Ut,et.clearBufferuiv(et.COLOR,0,g)):(T[0]=Kt,T[1]=Zt,T[2]=ce,T[3]=Ut,et.clearBufferiv(et.COLOR,0,T))}else lt|=et.COLOR_BUFFER_BIT}st&&(lt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(lt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&et.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),R=Q},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),L!==null&&L.dispose(),kt.dispose(),Rt.dispose(),pt.dispose(),Ht.dispose(),Yt.dispose(),Z.dispose(),wt.dispose(),ct.dispose(),Nt.dispose(),zt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",tr),Mt.removeEventListener("sessionend",er),Ze.stop()};function ae(Q){Q.preventDefault(),ru("WebGLRenderer: Context Lost."),W=!0}function Jt(){ru("WebGLRenderer: Context Restored."),W=!1;let Q=fe.autoReset,st=Ct.enabled,ft=Ct.autoUpdate,lt=Ct.needsUpdate,ht=Ct.type;$t(),fe.autoReset=Q,Ct.enabled=st,Ct.autoUpdate=ft,Ct.needsUpdate=lt,Ct.type=ht}function Ft(Q){te("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function qt(Q){let st=Q.target;st.removeEventListener("dispose",qt),ye(st)}function ye(Q){wn(Q),Yt.remove(Q)}function wn(Q){let st=Yt.get(Q).programs;st!==void 0&&(st.forEach(function(ft){xt.releaseProgram(ft)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&xt.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,st,ft,lt,ht,Dt){st===null&&(st=yt);let Xt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Bt=to(Q,st,ft,lt,ht);vt.setMaterial(lt,Xt);let Ut=ft.index,Kt=1;if(lt.wireframe===!0){if(Ut=ct.getWireframeAttribute(ft),Ut===void 0)return;Kt=2}let Zt=ft.drawRange,ce=ft.attributes.position,Qt=Zt.start*Kt,le=(Zt.start+Zt.count)*Kt;Dt!==null&&(Qt=Math.max(Qt,Dt.start*Kt),le=Math.min(le,(Dt.start+Dt.count)*Kt)),Ut!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Ut.count)):ce!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,ce.count));let Fe=le-Qt;if(Fe<0||Fe===1/0)return;Nt.setup(ht,lt,Bt,ft,Ut);let Se,Pe=mt;if(Ut!==null&&(Se=Y.get(Ut),Pe=_t,Pe.setIndex(Se)),ht.isMesh)lt.wireframe===!0?(vt.setLineWidth(lt.wireframeLinewidth*Lt()),Pe.setMode(et.LINES)):Pe.setMode(et.TRIANGLES);else if(ht.isLine){let an=lt.linewidth;an===void 0&&(an=1),vt.setLineWidth(an*Lt()),ht.isLineSegments?Pe.setMode(et.LINES):ht.isLineLoop?Pe.setMode(et.LINE_LOOP):Pe.setMode(et.LINE_STRIP)}else ht.isPoints?Pe.setMode(et.POINTS):ht.isSprite&&Pe.setMode(et.TRIANGLES);if(ht.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let an=ht._multiDrawStarts,jt=ht._multiDrawCounts,vn=ht._multiDrawCount,be=Ut?Y.get(Ut).bytesPerElement:1,Rs=Yt.get(lt).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)Rs.setValue(et,"_gl_DrawID",cn),Pe.render(an[cn]/be,jt[cn])}else if(ht.isInstancedMesh)Pe.renderInstances(Qt,Fe,ht.count);else if(ft.isInstancedBufferGeometry){let an=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,jt=Math.min(ft.instanceCount,an);Pe.renderInstances(Qt,Fe,jt)}else Pe.render(Qt,Fe)};function we(Q,st,ft,lt){R!==null&&Q.isNodeMaterial&&R.setObject(lt,Q),it===!0&&gt.setState(Q,ft,!1),Q.transparent===!0&&Q.side===Ce&&Q.forceSinglePass===!1?(Q.side=We,Q.needsUpdate=!0,Cs(Q,st,lt),Q.side=ms,Q.needsUpdate=!0,Cs(Q,st,lt),Q.side=Ce):Cs(Q,st,lt)}this.compile=function(Q,st,ft=null){ft===null&&(ft=Q),R!==null&&R.renderStart(Q,st,ft),y=pt.get(ft),y.init(st),E.push(y),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(st.layers)&&(y.pushLight(ht),ht.castShadow&&y.pushShadow(ht))}),Q!==ft&&Q.traverseVisible(function(ht){ht.isLight&&ht.layers.test(st.layers)&&(y.pushLight(ht),ht.castShadow&&y.pushShadow(ht))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),at=this.localClippingEnabled,it=gt.init(this.clippingPlanes,at),it===!0&&gt.setGlobalState(this.clippingPlanes,st),R!==null&&Ct.render(y.state.shadowsArray,ft,st);let lt=new Set;return Q.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Dt=ht.material;if(Dt)if(Array.isArray(Dt))for(let Xt=0;Xt<Dt.length;Xt++){let Bt=Dt[Xt];we(Bt,ft,st,ht),lt.add(Bt)}else we(Dt,ft,st,ht),lt.add(Dt)}),y=E.pop(),R!==null&&R.renderEnd(),lt},this.compileAsync=function(Q,st,ft=null){let lt=this.compile(Q,st,ft);return new Promise(ht=>{function Dt(){if(lt.forEach(function(Xt){let Ut=Yt.get(Xt).currentProgram;(Ut===void 0||Ut.isReady())&&lt.delete(Xt)}),lt.size===0){ht(Q);return}setTimeout(Dt,10)}Tt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ts=null;function $s(Q){Ts&&Ts(Q)}function tr(){Ze.stop()}function er(){Ze.start()}let Ze=new gd;Ze.setAnimationLoop($s),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(Q){Ts=Q,Mt.setAnimationLoop(Q),Q===null?Ze.stop():Ze.start()},Mt.addEventListener("sessionstart",tr),Mt.addEventListener("sessionend",er),this.render=function(Q,st){if(st!==void 0&&st.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;R!==null&&R.renderStart(Q,st);let ft=Mt.enabled===!0&&Mt.isPresenting===!0,lt=L!==null&&(V===null||ft)&&L.begin(U,V);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(st),st=Mt.getCamera()),Q.isScene===!0&&Q.onBeforeRender(U,Q,st,V),y=pt.get(Q,E.length),y.init(st),y.state.textureUnits=Ht.getTextureUnits(),E.push(y),ot.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?K.setFromArrayCamera(st):J.setFromProjectionMatrix(ot,Qn,st.reversedDepth),at=this.localClippingEnabled,it=gt.init(this.clippingPlanes,at),A=Rt.get(Q,x.length),A.init(),x.push(A),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Xt=U.xr.getDepthSensingMesh();Xt!==null&&Rn(Xt,st,-1/0,U.sortObjects)}Rn(Q,st,0,U.sortObjects),A.finish(),R!==null&&R.updateLights(y.state.lightsArray),U.sortObjects===!0&&A.sort(G,j),It=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,It&&kt.addToRenderList(A,Q),this.info.autoReset===!0&&this.info.reset(),it===!0&&gt.beginShadows();let ht=y.state.shadowsArray;if(Ct.render(ht,Q,st),it===!0&&gt.endShadows(),(lt&&L.hasRenderPass())===!1){let Xt=A.opaque,Bt=A.transmissive;if(y.setupLights(),st.isArrayCamera){let Ut=st.cameras;if(Bt.length>0)for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let ce=Ut[Kt];nr(Xt,Bt,Q,ce)}It&&kt.render(Q);for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let ce=Ut[Kt];Pn(A,Q,ce,ce.viewport)}}else Bt.length>0&&nr(Xt,Bt,Q,st),It&&kt.render(Q),Pn(A,Q,st)}V!==null&&z===0&&(Ht.updateMultisampleRenderTarget(V),Ht.updateRenderTargetMipmap(V)),lt&&L.end(U),Q.isScene===!0&&Q.onAfterRender(U,Q,st),Nt.resetDefaultState(),X=-1,N=null,E.pop(),E.length>0?(y=E[E.length-1],Ht.setTextureUnits(y.state.textureUnits),it===!0&&gt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,R!==null&&R.renderEnd()};function Rn(Q,st,ft,lt){if(Q.visible===!1)return;if(Q.layers.test(st.layers)){if(Q.isGroup)ft=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(st);else if(Q.isLight)y.pushLight(Q),Q.castShadow&&y.pushShadow(Q);else if(Q.isSprite){let Xt=st.isArrayCamera?K:J;if(!Q.frustumCulled||Q.intersectsFrustum(Xt)){lt&&ut.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(ot);let Bt=wt.update(Q),Ut=Q.material;Ut.visible&&A.push(Q,Bt,Ut,ft,ut.z,null,st)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let Xt=st.isArrayCamera?K:J;if(!Q.frustumCulled||Q.intersectsFrustum(Xt)){let Bt=wt.update(Q),Ut=Q.material;if(lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),ut.copy(Q.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ut.copy(Bt.boundingSphere.center)),ut.applyMatrix4(Q.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){let Kt=Bt.groups;for(let Zt=0,ce=Kt.length;Zt<ce;Zt++){let Qt=Kt[Zt],le=Ut[Qt.materialIndex];le&&le.visible&&A.push(Q,Bt,le,ft,ut.z,Qt,st)}}else Ut.visible&&A.push(Q,Bt,Ut,ft,ut.z,null,st)}}}let Dt=Q.children;for(let Xt=0,Bt=Dt.length;Xt<Bt;Xt++)Rn(Dt[Xt],st,ft,lt)}function Pn(Q,st,ft,lt){let{opaque:ht,transmissive:Dt,transparent:Xt}=Q;y.setupLightsView(ft),it===!0&&gt.setGlobalState(U.clippingPlanes,ft),lt&&vt.viewport(H.copy(lt)),ht.length>0&&is(ht,st,ft),Dt.length>0&&is(Dt,st,ft),Xt.length>0&&is(Xt,st,ft),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function nr(Q,st,ft,lt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[lt.id]===void 0){let Qt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[lt.id]=new _n(1,1,{generateMipmaps:!0,type:Qt?ai:Nn,minFilter:Hi,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Dt=y.state.transmissionRenderTarget[lt.id],Xt=lt.viewport||H;Dt.setSize(Xt.z*U.transmissionResolutionScale,Xt.w*U.transmissionResolutionScale);let Bt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),Kt=U.getActiveMipmapLevel();U.setRenderTarget(Dt),U.getClearColor(M),S=U.getClearAlpha(),S<1&&U.setClearColor(16777215,.5),U.clear(),It&&kt.render(ft);let Zt=U.toneMapping;U.toneMapping=Si;let ce=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),it===!0&&gt.setGlobalState(U.clippingPlanes,lt),is(Q,ft,lt),Ht.updateMultisampleRenderTarget(Dt),Ht.updateRenderTargetMipmap(Dt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,Fe=st.length;le<Fe;le++){let Se=st[le],{object:Pe,geometry:an,material:jt,group:vn}=Se;if(jt.side===Ce&&Pe.layers.test(lt.layers)){let be=jt.side;jt.side=We,jt.needsUpdate=!0,Xn(Pe,ft,lt,an,jt,vn),jt.side=be,jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(Ht.updateMultisampleRenderTarget(Dt),Ht.updateRenderTargetMipmap(Dt))}U.setRenderTarget(Bt,Ut,Kt),U.setClearColor(M,S),ce!==void 0&&(lt.viewport=ce),U.toneMapping=Zt}function is(Q,st,ft){let lt=st.isScene===!0?st.overrideMaterial:null;for(let ht=0,Dt=Q.length;ht<Dt;ht++){let Xt=Q[ht],{object:Bt,geometry:Ut,group:Kt}=Xt,Zt=Xt.material;Zt.allowOverride===!0&&lt!==null&&(Zt=lt),Bt.layers.test(ft.layers)&&Xn(Bt,st,ft,Ut,Zt,Kt)}}function Xn(Q,st,ft,lt,ht,Dt){R!==null&&ht.isNodeMaterial&&R.setObject(Q,ht),Q.onBeforeRender(U,st,ft,lt,ht,Dt),Q.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),ht.onBeforeRender(U,st,ft,lt,Q,Dt),ht.transparent===!0&&ht.side===Ce&&ht.forceSinglePass===!1?(ht.side=We,ht.needsUpdate=!0,U.renderBufferDirect(ft,st,lt,ht,Q,Dt),ht.side=ms,ht.needsUpdate=!0,U.renderBufferDirect(ft,st,lt,ht,Q,Dt),ht.side=Ce):U.renderBufferDirect(ft,st,lt,ht,Q,Dt),Q.onAfterRender(U,st,ft,lt,ht,Dt)}function Es(Q){let st=0;for(let ft of Q)ft.texture!==null&&st++;return st}function Cs(Q,st,ft){st.isScene!==!0&&(st=yt);let lt=Yt.get(Q),ht=y.state.lights,Dt=y.state.shadowsArray,Xt=ht.state.version,Bt=xt.getParameters(Q,ht.state,Dt,st,ft,y.state.lightProbeGridArray),Ut=xt.getProgramCacheKey(Bt),Kt=lt.programs;lt.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?st.environment:null,lt.fog=st.fog;let Zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;lt.envMap=Z.get(Q.envMap||lt.environment,Zt),lt.envMapRotation=lt.environment!==null&&Q.envMap===null?st.environmentRotation:Q.envMapRotation,Kt===void 0&&(Q.addEventListener("dispose",qt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let ce=Kt.get(Ut);if(ce!==void 0){if(lt.currentProgram===ce&&lt.lightsStateVersion===Xt)return ir(Q,Bt),ce}else Bt.uniforms=xt.getUniforms(Q),R!==null&&Q.isNodeMaterial&&R.build(Q,ft,Bt),Q.onBeforeCompile(Bt,U),ce=xt.acquireProgram(Bt,Ut),Kt.set(Ut,ce),lt.uniforms=Bt.uniforms;let Qt=lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),ir(Q,Bt),lt.needsLights=oa(Q),lt.lightsStateVersion=Xt,lt.needsLights&&(Qt.ambientLightColor.value=ht.state.ambient,Qt.sunLights.value=ht.state.sun,Qt.sunLightShadows.value=ht.state.sunShadow,Qt.directionalLights.value=ht.state.directional,Qt.directionalLightShadows.value=ht.state.directionalShadow,Qt.spotLights.value=ht.state.spot,Qt.spotLightShadows.value=ht.state.spotShadow,Qt.rectAreaLights.value=ht.state.rectArea,Qt.ltc_1.value=ht.state.rectAreaLTC1,Qt.ltc_2.value=ht.state.rectAreaLTC2,Qt.pointLights.value=ht.state.point,Qt.pointLightShadows.value=ht.state.pointShadow,Qt.hemisphereLights.value=ht.state.hemi,Qt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Qt.sunShadowCascade.value=ht.state.sunShadowCascade,Qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Qt.spotLightMatrix.value=ht.state.spotLightMatrix,Qt.spotLightMap.value=ht.state.spotLightMap,Qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=Es(y.state.lightProbeGridArray),lt.currentProgram=ce,lt.uniformsList=null,ce}function $r(Q,st,ft,lt,ht){let Dt=Yt.get(Q),Xt=Dt.currentProgram.id+","+lt+","+ht,Bt=Dt.programVariants.get(Xt);return Bt===void 0?(Bt=Cs(Q,st,ft),Dt.programVariants.set(Xt,Bt)):(Dt.currentProgram=Bt,Dt.uniformsList=null,Dt.outputColorSpace=lt,Dt.toneMapping=ht),Bt}function Li(Q){if(Q.uniformsList===null){let st=Q.currentProgram.getUniforms();Q.uniformsList=Dr.seqWithValue(st.seq,Q.uniforms)}return Q.uniformsList}function ir(Q,st){let ft=Yt.get(Q);ft.outputColorSpace=st.outputColorSpace,ft.batching=st.batching,ft.batchingColor=st.batchingColor,ft.instancing=st.instancing,ft.instancingColor=st.instancingColor,ft.instancingMorph=st.instancingMorph,ft.skinning=st.skinning,ft.morphTargets=st.morphTargets,ft.morphNormals=st.morphNormals,ft.morphColors=st.morphColors,ft.morphTargetsCount=st.morphTargetsCount,ft.numClippingPlanes=st.numClippingPlanes,ft.numIntersection=st.numClipIntersection,ft.vertexAlphas=st.vertexAlphas,ft.vertexTangents=st.vertexTangents,ft.toneMapping=st.toneMapping}function to(Q,st,ft,lt,ht){st.isScene!==!0&&(st=yt),Ht.resetTextureUnits();let Dt=st.fog,Xt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?st.environment:null,Bt=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,Ut=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=Z.get(lt.envMap||Xt,Ut),Zt=lt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ce=!!ft.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!ft.morphAttributes.position,le=!!ft.morphAttributes.normal,Fe=!!ft.morphAttributes.color,Se=Si;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Se=U.toneMapping);let Pe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,an=Pe!==void 0?Pe.length:0,jt=Yt.get(lt),vn=y.state.lights;if(it===!0&&(at===!0||Q!==N)){let Le=Q===N&&lt.id===X;gt.setState(lt,Q,Le)}let be=!1,Rs=!1;lt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==vn.state.version||ht.isBatchedMesh&&jt.batching===!1||!ht.isBatchedMesh&&jt.batching===!0||ht.isBatchedMesh&&jt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&jt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&jt.instancing===!1||!ht.isInstancedMesh&&jt.instancing===!0||ht.isSkinnedMesh&&jt.skinning===!1||!ht.isSkinnedMesh&&jt.skinning===!0||ht.isInstancedMesh&&jt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&jt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&jt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&jt.instancingMorph===!1&&ht.morphTexture!==null||jt.envMap!==Kt||lt.fog===!0&&jt.fog!==Dt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==Zt||jt.vertexTangents!==ce||jt.morphTargets!==Qt||jt.morphNormals!==le||jt.morphColors!==Fe||jt.morphTargetsCount!==an||jt.numLightProbeGrids!==Es(y.state.lightProbeGridArray)?be=!0:(jt.outputColorSpace!==Bt||jt.toneMapping!==Se)&&(Rs=!0):(be=!0,jt.__version=lt.version);let cn=jt.currentProgram;(be===!0||Rs===!0)&&(cn=Rs===!0?$r(lt,st,ht,Bt,Se):Cs(lt,st,ht),R&&lt.isNodeMaterial&&R.onUpdateProgram(lt,cn,jt));let aa=!1,ss=!1,Ps=!1,Me=cn.getUniforms(),sn=jt.uniforms;if(vt.useProgram(cn.program)&&(aa=!0,ss=!0,Ps=!0),lt.id!==X&&(X=lt.id,ss=!0),aa||N!==Q){vt.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),Me.setValue(et,"projectionMatrix",Q.projectionMatrix),Me.setValue(et,"viewMatrix",Q.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(et,dt.setFromMatrixPosition(Q.matrixWorld)),Gt.logarithmicDepthBuffer&&Me.setValue(et,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Me.setValue(et,"isOrthographic",Q.isOrthographicCamera===!0),N!==Q&&(N=Q,ss=!0,Ps=!0)}if(jt.needsLights&&(vn.state.sunShadowMap.length>0&&Me.setValue(et,"sunShadowMap",vn.state.sunShadowMap,Ht),vn.state.directionalShadowMap.length>0&&Me.setValue(et,"directionalShadowMap",vn.state.directionalShadowMap,Ht),vn.state.spotShadowMap.length>0&&Me.setValue(et,"spotShadowMap",vn.state.spotShadowMap,Ht),vn.state.pointShadowMap.length>0&&Me.setValue(et,"pointShadowMap",vn.state.pointShadowMap,Ht)),ht.isSkinnedMesh){Me.setOptional(et,ht,"bindMatrix"),Me.setOptional(et,ht,"bindMatrixInverse");let Le=ht.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(et,"boneTexture",Le.boneTexture,Ht))}ht.isBatchedMesh&&(Me.setOptional(et,ht,"batchingTexture"),Me.setValue(et,"batchingTexture",ht._matricesTexture,Ht),Me.setOptional(et,ht,"batchingIdTexture"),Me.setValue(et,"batchingIdTexture",ht._indirectTexture,Ht),Me.setOptional(et,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Me.setValue(et,"batchingColorTexture",ht._colorsTexture,Ht));let ti=ft.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&nt.update(ht,ft,cn),(ss||jt.receiveShadow!==ht.receiveShadow)&&(jt.receiveShadow=ht.receiveShadow,Me.setValue(et,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&st.environment!==null&&(sn.envMapIntensity.value=st.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=HM()),ss){if(Me.setValue(et,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&sr(sn,Ps),Dt&&lt.fog===!0&&Pt.refreshFogUniforms(sn,Dt),Pt.refreshMaterialUniforms(sn,lt,P,C,y.state.transmissionRenderTarget[Q.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Le=w,$e=0;for(let xi of y.state.lightProbeGridArray)xi.texture!==null&&(Le.textures[$e]=xi.texture,Le.min[$e]=xi.boundingBox.min,Le.max[$e]=xi.boundingBox.max,Le.resolution[$e]=xi.resolution,Le.intensity[$e]=xi.intensity,$e++);for(let xi in Le)Le[xi].length=$e;sn.probesSH.value=Le.textures,sn.probesMin.value=Le.min,sn.probesMax.value=Le.max,sn.probesResolution.value=Le.resolution,sn.probesIntensity.value=Le.intensity}Dr.upload(et,Li(jt),sn,Ht)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Dr.upload(et,Li(jt),sn,Ht),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Me.setValue(et,"center",ht.center),Me.setValue(et,"modelViewMatrix",ht.modelViewMatrix),Me.setValue(et,"normalMatrix",ht.normalMatrix),Me.setValue(et,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let Le=lt.uniformsGroups;for(let $e=0,xi=Le.length;$e<xi;$e++){let kf=Le[$e];zt.update(kf,cn),zt.bind(kf,cn)}}return cn}function sr(Q,st){Q.ambientLightColor.needsUpdate=st,Q.sunLights.needsUpdate=st,Q.sunLightShadows.needsUpdate=st,Q.directionalLights.needsUpdate=st,Q.directionalLightShadows.needsUpdate=st,Q.pointLights.needsUpdate=st,Q.pointLightShadows.needsUpdate=st,Q.spotLights.needsUpdate=st,Q.spotLightShadows.needsUpdate=st,Q.rectAreaLights.needsUpdate=st,Q.hemisphereLights.needsUpdate=st}function oa(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(Q,st,ft){let lt=Yt.get(Q);lt.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Yt.get(Q.texture).__webglTexture=st,Yt.get(Q.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ft,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,st){let ft=Yt.get(Q);ft.__webglFramebuffer=st,ft.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(Q,st=0,ft=0){V=Q,I=st,z=ft;let lt=null,ht=!1,Dt=!1;if(Q){let Bt=Yt.get(Q);if(Bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(et.FRAMEBUFFER,Bt.__webglFramebuffer),H.copy(Q.viewport),k.copy(Q.scissor),F=Q.scissorTest,vt.viewport(H),vt.scissor(k),vt.setScissorTest(F),X=-1;return}else if(Bt.__webglFramebuffer===void 0)Ht.setupRenderTarget(Q);else if(Bt.__hasExternalTextures)Ht.rebindTextures(Q,Yt.get(Q.texture).__webglTexture,Yt.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let Zt=Q.depthTexture;if(Bt.__boundDepthTexture!==Zt){if(Zt!==null&&Yt.has(Zt)&&(Q.width!==Zt.image.width||Q.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(Q)}}let Ut=Q.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Dt=!0);let Kt=Yt.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Kt[st])?lt=Kt[st][ft]:lt=Kt[st],ht=!0):Q.samples>0&&Ht.useMultisampledRTT(Q)===!1?lt=Yt.get(Q).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[ft]:lt=Kt,H.copy(Q.viewport),k.copy(Q.scissor),F=Q.scissorTest}else H.copy($).multiplyScalar(P).round(),k.copy(q).multiplyScalar(P).round(),F=tt;if(ft!==0&&(lt=D),vt.bindFramebuffer(et.FRAMEBUFFER,lt)&&vt.drawBuffers(Q,lt),vt.viewport(H),vt.scissor(k),vt.setScissorTest(F),ht){let Bt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt.__webglTexture,ft)}else if(Dt){let Bt=st;for(let Ut=0;Ut<Q.textures.length;Ut++){let Kt=Yt.get(Q.textures[Ut]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,ft,Bt)}}else if(Q!==null&&ft!==0){let Bt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Bt.__webglTexture,ft)}X=-1};function Ye(Q){let st=Yt.get(Q);return(st.__readFormat!==Q.format||st.__readType!==Q.type)&&(st.__readFormat=Q.format,st.__readType=Q.type,st.__formatReadable=Gt.textureFormatReadable(Q.format),st.__typeReadable=Gt.textureTypeReadable(Q.type)),st}this.readRenderTargetPixels=function(Q,st,ft,lt,ht,Dt,Xt,Bt=0){if(!(Q&&Q.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ut=Ut[Xt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);try{let Zt=Q.textures[Bt],ce=Zt.format,Qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Bt);let le=Ye(Zt);if(le.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=Q.width-lt&&ft>=0&&ft<=Q.height-ht&&et.readPixels(st,ft,lt,ht,At.convert(ce),At.convert(Qt),Dt)}finally{vt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(Q,st,ft,lt,ht,Dt,Xt,Bt=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ut=Ut[Xt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(st>=0&&st<=Q.width-lt&&ft>=0&&ft<=Q.height-ht){let Kt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);let Zt=Q.textures[Bt],ce=Zt.format,Qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Bt);let le=Ye(Zt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Fe),et.bufferData(et.PIXEL_PACK_BUFFER,Dt.byteLength,et.STREAM_READ),et.readPixels(st,ft,lt,ht,At.convert(ce),At.convert(Qt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt);let Se=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await V0(et,Se,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Fe),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Dt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Fe),et.deleteSync(Se),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,st=null,ft=0){let lt=Math.pow(2,-ft),ht=Math.floor(Q.image.width*lt),Dt=Math.floor(Q.image.height*lt),Xt=st!==null?st.x:0,Bt=st!==null?st.y:0;Ht.setTexture2D(Q,0),vt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ft,0,0,Xt,Bt,ht,Dt),vt.unbindTexture()},this.copyTextureToTexture=function(Q,st,ft=null,lt=null,ht=0,Dt=0){let Xt,Bt,Ut,Kt,Zt,ce,Qt,le,Fe,Se=Q.isCompressedTexture?Q.mipmaps[Dt]:Q.image;if(ft!==null)Xt=ft.max.x-ft.min.x,Bt=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,Kt=ft.min.x,Zt=ft.min.y,ce=ft.isBox3?ft.min.z:0;else{let Me=Math.pow(2,-ht);Xt=Math.floor(Q.width*Me),Bt=Math.floor(Q.height*Me),Q.isDataArrayTexture?Ut=Se.depth:Q.isData3DTexture?Ut=Math.floor(Se.depth*Me):Ut=1,Kt=0,Zt=0,ce=0}lt!==null?(Qt=lt.x,le=lt.y,Fe=lt.z):(Qt=0,le=0,Fe=0);let Pe=At.convert(st.format),an=At.convert(st.type),jt;st.isData3DTexture?(Ht.setTexture3D(st,0),jt=et.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(Ht.setTexture2DArray(st,0),jt=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(st,0),jt=et.TEXTURE_2D),vt.activeTexture(et.TEXTURE0),vt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,st.flipY),vt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),vt.pixelStorei(et.UNPACK_ALIGNMENT,st.unpackAlignment);let vn=vt.getParameter(et.UNPACK_ROW_LENGTH),be=vt.getParameter(et.UNPACK_IMAGE_HEIGHT),Rs=vt.getParameter(et.UNPACK_SKIP_PIXELS),cn=vt.getParameter(et.UNPACK_SKIP_ROWS),aa=vt.getParameter(et.UNPACK_SKIP_IMAGES);vt.pixelStorei(et.UNPACK_ROW_LENGTH,Se.width),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Se.height),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,Kt),vt.pixelStorei(et.UNPACK_SKIP_ROWS,Zt),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,ce);let ss=Q.isDataArrayTexture||Q.isData3DTexture,Ps=st.isDataArrayTexture||st.isData3DTexture;if(Q.isDepthTexture){let Me=Yt.get(Q),sn=Yt.get(st),ti=Yt.get(Me.__renderTarget),Le=Yt.get(sn.__renderTarget);vt.bindFramebuffer(et.READ_FRAMEBUFFER,ti.__webglFramebuffer),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<Ut;$e++)ss&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,ht,ce+$e),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(st).__webglTexture,Dt,Fe+$e)),et.blitFramebuffer(Kt,Zt,Kt+Xt,Zt+Bt,Qt,le,Qt+Xt,le+Bt,et.DEPTH_BUFFER_BIT,et.NEAREST);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ht!==0||Q.isRenderTargetTexture||Yt.has(Q)){let Me=Yt.get(Q),sn=Yt.get(st);vt.bindFramebuffer(et.READ_FRAMEBUFFER,O),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,b);for(let ti=0;ti<Ut;ti++)ss?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Me.__webglTexture,ht,ce+ti):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Me.__webglTexture,ht),Ps?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,sn.__webglTexture,Dt,Fe+ti):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,sn.__webglTexture,Dt),ht!==0?et.blitFramebuffer(Kt,Zt,Kt+Xt,Zt+Bt,Qt,le,Qt+Xt,le+Bt,et.COLOR_BUFFER_BIT,et.NEAREST):Ps?et.copyTexSubImage3D(jt,Dt,Qt,le,Fe+ti,Kt,Zt,Xt,Bt):et.copyTexSubImage2D(jt,Dt,Qt,le,Kt,Zt,Xt,Bt);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Ps?Q.isDataTexture||Q.isData3DTexture?et.texSubImage3D(jt,Dt,Qt,le,Fe,Xt,Bt,Ut,Pe,an,Se.data):st.isCompressedArrayTexture?et.compressedTexSubImage3D(jt,Dt,Qt,le,Fe,Se.width,Se.height,Ut,Pe,Se.data):et.texSubImage3D(jt,Dt,Qt,le,Fe,Xt,Bt,Ut,Pe,an,Se):Q.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Dt,Qt,le,Xt,Bt,Pe,an,Se.data):Q.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Dt,Qt,le,Se.width,Se.height,Pe,Se.data):et.texSubImage2D(et.TEXTURE_2D,Dt,Qt,le,Xt,Bt,Pe,an,Se);vt.pixelStorei(et.UNPACK_ROW_LENGTH,vn),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,Rs),vt.pixelStorei(et.UNPACK_SKIP_ROWS,cn),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,aa),Dt===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&et.generateMipmap(jt),vt.unbindTexture()},this.initRenderTarget=function(Q){Yt.get(Q).__webglFramebuffer===void 0&&Ht.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Ht.setTextureCube(Q,0):Q.isData3DTexture?Ht.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Ht.setTexture2DArray(Q,0):Ht.setTexture2D(Q,0),vt.unbindTexture()},this.resetState=function(){I=0,z=0,V=null,vt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Ge=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Uo=(i,t,e)=>({value:new rt(i,t,e)}),Eu=new Sr(new Uint8Array([255,255,255,255]),1,1);Eu.needsUpdate=!0;var cl={uT:{value:0},uRes:{value:new de(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new he},uTop:{value:new he},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Uo(.4,.8,.45),uSunC:Uo(.6,.6,.6),uSkyC:Uo(.5,.5,.5),uGndC:Uo(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new oe(0,-999,0,0))},uLampC:Uo(1,.72,.4),uSh:{value:Eu},uShM:{value:new Ae},uShOn:{value:0}},Fr=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Ed=Eu,Ie=cl,ke=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Cd="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",GM=Ge?.3:.8,Rd=()=>new Xe({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},cl),side:Ce,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Cd}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ge?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),VM=()=>new Xe({uniforms:Object.assign({uSway:{value:0}},cl),side:Ce,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Cd}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Fr}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${GM});
    ${Ge?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),Oe=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,l)=>Math.round(a[l]*50)+","+Math.round(a[l+1]*50)+","+Math.round(a[l+2]*50),e=new Set,{p:n,a:s,b:r,g:o}=this;for(let a=0;a<n.length;a+=9){let l=[t(n,a),t(n,a+3),t(n,a+6)];for(let c=0;c<3;c++){let h=l[c],f=l[(c+1)%3];e.add(h<f?h+f:f+h)}}for(let a=0;a<s.length;a+=3){let l=t(s,a),c=t(r,a),h=a/3*2+1;o[h]>0&&e.has(l<c?l+c:c+l)&&(o[h]=-o[h])}return this}poly(t,e,n,s,r){for(let o=0;o<t.length-(n?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,l,c)=>[t+a*r+c*o,e+l,n-a*o+c*r]}box(t,e,n,s,r,o,a,l,c){c=c||{};let h=this.put(t,e,n,a),f=s/2,u=o/2,p=c.slope||0,m=this.fc,_=[h(-f,0,-u),h(f,0,-u),h(f,0,u),h(-f,0,u),h(-f,r,-u),h(f,r,-u),h(f,r+p,u),h(-f,r+p,u)];l&&(this.fc=l);for(let v of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...v.map(d=>_[d]),c.g);if(this.fc=m,l)for(let[v,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!c.flat||v>3||d>3)&&this.line(_[v],_[d],l,c.g,c.w);return h}tube(t,e,n,s,r,o,a,l,c){c=c||{};let h=this.fc;l&&(this.fc=l);let f=(u,p,m)=>{let _=(m/a+(c.turn||0))*Math.PI*2;return[t+Math.sin(_)*u,e+p,n+Math.cos(_)*u]};for(let u=0;u<a;u++){let p=f(s,0,u),m=f(s,0,u+1),_=f(r,o,u+1),v=f(r,o,u);c.open||this.quad(p,m,_,v,c.g),l&&(s&&this.line(p,m,l,c.g,c.w),r&&this.line(v,_,l,c.g,c.w),c.skip&&u%c.skip||this.line(p,v,l,c.g,c.w))}return this.fc=h,this}ring(t,e,n,s,r,o){let a=Array.from({length:n},(l,c)=>{let h=c/n*Math.PI*2;return t(Math.cos(h)*e,Math.sin(h)*e)});return this.poly(a,s,!0,r,o)}land(t,e,n,s){let r=(a,l)=>[t.x0+a*t.step,t.h[l*t.nx+a],t.z0+l*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let l=0;l<t.nx-1;l++)this.fc=n(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l])||o,this.tri(r(l,a),r(l,a+1),r(l+1,a),s).tri(r(l+1,a),r(l,a+1),r(l+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let l=0;l<t.nx;l++){if(l<t.nx-1&&a%e===0){let c=n(t.x0+(l+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l+1,a),c,s)}if(a<t.nz-1&&l%e===0){let c=n(t.x0+l*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l,a+1),c,s)}}return this}mesh(t){t=t||{};let e=new qe;if(this.p.length){let c=new fn;c.setAttribute("position",new Ue(this.p,3)),c.setAttribute("fc",new Ue(this.pc,3)),c.setAttribute("g",new Ue(this.pg,1));let h=new Be(c,VM());h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!!t.cull,h.matrixAutoUpdate=!t.still,e.add(h)}let{a:n,b:s,c:r,g:o}=this;if(Ge)o=o.map((c,h)=>h%2?Math.abs(c):c);else{let c=[];for(let f=0;f<n.length/3;f++)o[f*2+1]>0&&c.push(f);let h=(f,u)=>{let p=new Float32Array(c.length*u);return c.forEach((m,_)=>{for(let v=0;v<u;v++)p[_*u+v]=f[m*u+v]}),p};[n,s,r,o]=[h(n,3),h(s,3),h(r,3),h(o,2)]}let a=new Cr;a.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new Oi(new Float32Array(n),3)),a.setAttribute("iB",new Oi(new Float32Array(s),3)),a.setAttribute("iC",new Oi(new Float32Array(r),3)),a.setAttribute("iG",new Oi(new Float32Array(o),2)),a.instanceCount=n.length/3;let l=new Be(a,Rd());return l.material.uniforms.uSway.value=t.sway||0,l.frustumCulled=!1,l.renderOrder=1,l.layers.set(1),e.add(l),e.lines=l,e.count=a.instanceCount,e}},zr=class{constructor(t){this.max=t;let e=this.geo=new Cr;e.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Oi(new Float32Array(t*s),s);r.setUsage(Do),e.setAttribute(n,r)}this.mesh=new Be(e,Rd()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(n,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function Pd(){let i=new Be(new _o(1,24,16),new Xe({uniforms:cl,side:We,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var Ur=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Fn=Math.PI*2,ee=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(o,a,l)=>[i+o*s+l*r,t+a,e-o*r+l*s]},vs=(i,t,e,n,s,r)=>{let o=ee(i,t,e,n),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r||0),h=Math.sin(r||0);return(f,u,p)=>{let m=f*a-u*l,_=f*l+u*a;return o(m,_*c-p*h,_*h+p*c)}},Or=(i,t)=>i.sur&&i.sur.get(t)||t,rn=(i,t,e,n)=>{let s=i.fc,r=i.glow;i.fc=t,i.glow=n?1:0,e(),i.fc=s,i.glow=r},Re=(i,t)=>{let e=i.wire;i.wire=!0,t(),i.wire=e},ve=(i,t,e,n,s)=>rn(i,e,()=>{for(let r=1;r<t.length-1;r++)i.tri(t[0],t[r],t[r+1],n)},s),pn=(i,t,e,n,s,r,o)=>{let a=Math.hypot(e[0]-t[0],e[2]-t[2])||1,l=(e[2]-t[2])/a*n/2,c=-(e[0]-t[0])/a*n/2;ve(i,[[t[0]-l,t[1],t[2]-c],[e[0]-l,e[1],e[2]-c],[e[0]+l,e[1],e[2]+c],[t[0]+l,t[1],t[2]+c]],s,r,o)},Ee=(i,t,e,n,s,r,o,a)=>{let l=e.map((T,w)=>T-t[w]),c=Math.hypot(...l)||1,[h,f,u]=l.map(T=>T/c),p=Math.hypot(h,u),m=p>.01?[u/p,0,-h/p]:[1,0,0],_=[f*m[2]-u*m[1],u*m[0]-h*m[2],h*m[1]-f*m[0]],v=o||4,d=(T,w,A)=>{let y=(w+.5)/v*Fn,x=Math.cos(y)*A,E=Math.sin(y)*A;return[T[0]+m[0]*x+_[0]*E,T[1]+m[1]*x+_[1]*E,T[2]+m[2]*x+_[2]*E]},g=a??n;rn(i,s,()=>{for(let T=0;T<v;T++)i.quad(d(t,T,n),d(t,T+1,n),d(e,T+1,g),d(e,T,g),r)})},hi=(i,t,e,n,s,r,o,a,l)=>rn(i,o,()=>{let c=(f,u,p)=>{let m=u/r*Fn;return t(Math.cos(m)*f,Math.sin(m)*f,p)},h=s/2;for(let f=0;f<r;f++){let u=f+1;i.quad(c(e,f,h),c(n,f,h),c(n,u,h),c(e,u,h),a),s&&i.quad(c(e,f,-h),c(n,f,-h),c(n,u,-h),c(e,u,-h),a).quad(c(n,f,-h),c(n,f,h),c(n,u,h),c(n,u,-h),a).quad(c(e,f,-h),c(e,f,h),c(e,u,h),c(e,u,-h),a)}},l),Vi=(i,t,e,n,s,r,o)=>ve(i,Array.from({length:n},(a,l)=>t(Math.cos(l/n*Fn)*e,Math.sin(l/n*Fn)*e)),s,r,o),Cu=(i,t)=>{let[e,,n]=i(0,0,0),s=Math.sin(e*12.99+n*78.23+t*37.7)*43758.5;return s-Math.floor(s)},Ru=(i,t)=>i&&i[t*i.length|0],Xi=(i,t,e,n,s)=>{let r=ee(t,e,n,s);return(o,a,l)=>i(...r(o,a,l))};function _e(i,t,e,n,s,r,o,a,l,c,h){let f=r/2,u=a/2,p=[[-f,0,-u],[f,0,-u],[f,0,u],[-f,0,u],[-f,o,-u],[f,o,-u],[f,o,u],[-f,o,u]].map(([_,v,d])=>t(e+_,n+v,s+d)),m=i.fc;l&&!m&&(i.fc=Or(i,l));for(let _ of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(p[_[0]],p[_[1]],p[_[2]],p[_[3]],c);if(i.fc=m,l)for(let[_,v]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(p[_],p[v],l,c,h);return p}function pe(i,t,e,n,s,r,o,a,l,c,h){h=h||{};let f=(p,m,_)=>{let v=(_/l+(h.turn||0))*Fn;return t(e+Math.sin(v)*p,n+m,s+Math.cos(v)*p)},u=i.fc;h.fc?i.fc=h.fc:c&&!u&&(i.fc=Or(i,c));for(let p=0;p<l;p++){let m=f(r,0,p),_=f(r,0,p+1),v=f(o,a,p+1),d=f(o,a,p);h.open||i.quad(m,_,v,d,h.g),c&&(r>.05&&!h.nobase&&i.line(m,_,c,h.g,h.w),o>.05&&i.line(d,v,c,h.g,h.w),p%(h.skip||1)||i.line(m,d,c,h.g,h.w))}i.fc=u}var Wi=(i,t,e,n,s,r,o)=>i.poly(Array.from({length:n},(a,l)=>t(Math.cos(l/n*Fn)*e,Math.sin(l/n*Fn)*e)),s,!0,r,o),Oo=(i,t,e,n,s)=>(r,o)=>i.poly(r.map(a=>t(...a)),e,o,n,s);function Yi(i,t,e,n,s,r){let{w:o,d:a,fl:l,kind:c,g:h}=n,f=n.lift||0,u=l*2.7+.5+f,p=Oo(i,e,s.ink),m=n.pane||(()=>r()<.3?0:h),_=s.S||{},v=n.wall||Ru(c>1?_.blocks:_.walls,Cu(e,1))||s.ink,d=n.roof||Ru(_.roofs,Cu(e,2))||s.dim,g=Ru(_.awns,Cu(e,3))||s.warm;rn(i,v,()=>_e(i,e,0,0,0,o,u,a,s.ink));let T=(w,A,y)=>{let x=Math.max(1,Math.round(A/(c===3?2.3:2.7)));for(let E=0;E<l;E++)if(!(y&&c===1&&!E))for(let L=0;L<x;L++){if(r()<(c>1?.06:.22))continue;let U=-A/2+(L+.5)*A/x,W=f+1.05+E*2.7,R=c===3?.8:.5,D=c===3?1.25:1.05,O=m(),b=O==="off"?s.dim:s.lamp,I=O==="off"?0:O;ve(i,[w(U-R,W),w(U+R,W),w(U+R,W+D),w(U-R,W+D)],O==="off"?_.glass||b:_.light||b,I,O!=="off"),i.poly([w(U-R,W),w(U+R,W),w(U+R,W+D),w(U-R,W+D)],b,!0,I,1.05),t.line(w(U,W),w(U,W+D),b,I,.8),c!==3&&t.line(w(U-R,W+D*.5),w(U+R,W+D*.5),b,I,.6)}};if(T((w,A)=>e(w,A,a/2+.05),o,1),T((w,A)=>e(w,A,-a/2-.05),o),T((w,A)=>e(o/2+.05,A,w),a),T((w,A)=>e(-o/2-.05,A,w),a),c<2){let A=u+1.4+(n.rise==null?r():n.rise),y=[[-o/2-.5,u,-a/2-.5],[o/2+.5,u,-a/2-.5],[o/2+.5,u,a/2+.5],[-o/2-.5,u,a/2+.5],[-o/2-.5,A,0],[o/2+.5,A,0]].map(E=>e(...E));i.fc=d,i.quad(y[0],y[1],y[5],y[4]).quad(y[3],y[2],y[5],y[4]),i.fc=v,i.tri(y[0],y[3],y[4]).tri(y[1],y[2],y[5]),i.fc=null,i.poly([y[0],y[1],y[2],y[3]],s.ink,!0).line(y[4],y[5],s.ink,0,1.3);for(let[E,L]of[[0,4],[3,4],[1,5],[2,5]])i.line(y[E],y[L],s.ink);let x=Math.round(o/1.1);Re(t,()=>{for(let[E,L]of[[3,2],[0,1]])for(let U=1;U<x;U++)t.line(y[E].map((W,R)=>W+(y[L][R]-W)*U/x),y[4].map((W,R)=>W+(y[5][R]-W)*U/x),s.dim,0,.8)})}else if(_e(i,e,0,u,0,o+.3,.6,a+.3,s.ink),c===2){pe(i,e,o*.2,u+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let w=1;w<l;w++){let A=f+w*2.7+.35,y=a/2,x=a/2+.9;i.fc=d,i.quad(e(-o/2,A,y),e(o/2,A,y),e(o/2,A,x),e(-o/2,A,x)),i.quad(e(-o/2,A,x),e(o/2,A,x),e(o/2,A+.95,x),e(-o/2,A+.95,x));for(let L of[-o/2,o/2])i.quad(e(L,A,y),e(L,A,x),e(L,A+.95,x),e(L,A+.95,y));i.fc=null,Re(i,()=>{p([[-o/2,A,y],[-o/2,A,x],[o/2,A,x],[o/2,A,y]]),p([[-o/2,A,x],[-o/2,A+.95,x],[o/2,A+.95,x],[o/2,A,x]])});let E=Math.round(o/.5);Re(t,()=>{for(let L=1;L<E;L++)t.line(e(-o/2+L*o/E,A,x),e(-o/2+L*o/E,A+.95,x),s.dim,0,.7)})}}else _e(i,e,-o*.2,u+.6,0,o*.3,2.2,a*.4,s.dim),p([[o*.3,u+.6,0],[o*.3,u+6,0]]);if(c===1){let w=f+2.6,A=[-o/2,w,a/2],y=[o/2,w,a/2],x=[o/2,w-.5,a/2+1.3],E=[-o/2,w-.5,a/2+1.3];i.fc=g,i.quad(e(...A),e(...y),e(...x),e(...E)),i.fc=null,ve(i,[[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]].map(L=>e(...L)),_.sign||s.lamp,h,1),ve(i,[[-o*.42,f+.5,a/2+.06],[o*.18,f+.5,a/2+.06],[o*.18,f+2,a/2+.06],[-o*.42,f+2,a/2+.06]].map(L=>e(...L)),_.light||s.lamp,h,1),Oo(i,e,s.warm,h,1.2)([A,y,x,E],!0),Re(t,()=>{for(let L=1;L<9;L++)t.line(e(-o/2+o*L/9,w,a/2),e(-o/2+o*L/9,w-.5,a/2+1.3),s.warm,h)}),Oo(i,e,s.lamp,h,1.3)([[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]],!0),Oo(i,e,s.lamp,h)([[-o*.42,f+.5,a/2+.04],[o*.18,f+.5,a/2+.04],[o*.18,f+2,a/2+.04],[-o*.42,f+2,a/2+.04]],!0)}return ve(i,[[o*.3-.45,f,a/2+.06],[o*.3-.45,f+2,a/2+.06],[o*.3+.45,f+2,a/2+.06],[o*.3+.45,f,a/2+.06]].map(w=>e(...w)),_.door||s.dim),Re(i,()=>p([[o*.3-.45,f,a/2+.04],[o*.3-.45,f+2,a/2+.04],[o*.3+.45,f+2,a/2+.04],[o*.3+.45,f,a/2+.04]])),u}function ll(i,t,e,n,s){for(let r of[-1.7,1.7])pe(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});_e(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),_e(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function hl(i,t,e,n,s,r){let o=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(l=>e(...l)),a=Or(i,n.ink);for(let l=0;l<3;l++)Ee(i,o[l],o[l+1],l?.05:.075,a,0,5);Re(i,()=>i.poly(o,n.ink)),rn(i,n.lamp,()=>_e(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5),1),i.wire=t.wire=!0;for(let l of[-.35,.35])i.line(e(-1.6+l,4.7,0),e(-1.6+l*5.4,.1,0),n.lamp,s,.6);if(r)for(let[l,c]of[[2.1,i],[1.1,t]])c.poly(Array.from({length:14},(h,f)=>r(e(-1.6+Math.cos(f/14*Fn)*l,0,Math.sin(f/14*Fn)*l))),n.lamp,!0,s,.9);return i.wire=t.wire=!1,e(-1.6,4.6,0)}function Id(i,t,e,n,s){pe(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1,fc:i.trunk}),pe(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),pe(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function Pu(i,t,e,n){pe(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1,fc:i.trunk});for(let s=0;s<3;s++)pe(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function Ld(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=h=>r.map(([f,u])=>e(h*(u>1.2?.7:.85),u,f)),a=o(1),l=o(-1),c=(s.S||{}).glass||s.dim;i.fc=Or(i,n);for(let h=0;h<r.length;h++){let f=(h+1)%r.length;i.quad(a[h],a[f],l[f],l[h]),i.line(a[h],l[h],n)}for(let h of[a,l]){i.poly(h,n,!0);for(let f=1;f<7;f++)i.tri(h[0],h[f],h[f+1])}i.fc=null;for(let h of[1,-1]){ve(i,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,u])=>e(h*(u>1.2?.735:.86),u,f)),c);for(let f of[-1.3,1.3])Vi(i,(u,p)=>e(h*.88,.34+p,f+u),.34,10,(s.S||{}).tire||s.bg),Wi(t,(u,p)=>e(h*.89,.34+p,f+u),.34,10,s.ink)}for(let[h,f,u,p]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let m=h>0?.03:-.03;ve(i,[e(-.72,f,h+m),e(.72,f,h+m),e(.6,p,u+m),e(-.6,p,u+m)],c)}}function Iu(i,t,e){_e(i,t,0,.4,0,1.7,.06,.45,e),_e(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function Dd(i,t,e,n){rn(i,n.warm,()=>_e(i,e,0,0,0,1,1.85,.7,n.ink)),ve(i,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(n.S||{}).light||n.lamp,0,1),Oo(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function Bd(i,t,e,n){let s=c=>2.6*(1-c/e)**.8+.35,o=c=>e*.86*(1-(1-c/7)**1.25),a=(c,h)=>{let f=s(o(c));return t([-f,f,f,-f][h],o(c),[-f,-f,f,f][h])};for(let c=0;c<7;c++)for(let h=0;h<4;h++){let f=a(c,h),u=a(c+1,h),p=a(c,(h+1)%4),m=a(c+1,(h+1)%4);Ee(i,f,u,.11,Or(i,n)),i.line(f,u,n,0,1.2).line(u,m,n).line(f,m,n,0,.7).line(p,u,n,0,.7)}for(let c=0;c<4;c++)i.line(a(7,c),t(0,e,0),n);let l=[];for(let[c,h]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let u=t(f*h,e*c,0);i.line(t(f*.4,e*c+.7,0),u,n).line(t(f*.6,e*c-.1,0),u,n),l.push(t(f*h,e*c-.6,0)),i.line(u,l[l.length-1],n)}return l}function Gs(i,t,e,n,s,r,o,a){let l=t;for(let c=1;c<=s;c++){let h=c/s,f=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h-n*4*h*(1-h),t[2]+(e[2]-t[2])*h];i.line(l,f,r,o,a),l=f}}function ul(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=h=>r.map(([f,u,p])=>t(h*u*e,p*e,f*e)),a=o(1),l=o(-1),c=r.map(([h,f])=>t(0,(.05+(h>2.5?.5:0))*e,h*e*.92));i.fc=(n.S||{}).hull||n.ink;for(let h=0;h<4;h++)i.quad(a[h],a[h+1],c[h+1],c[h],s).quad(l[h],l[h+1],c[h+1],c[h],s).quad(a[h],a[h+1],l[h+1],l[h],s);i.fc=null;for(let h of[a,l,c])i.poly(h,n.ink,!1,s,1.1);for(let h=0;h<4;h++)i.line(a[h],c[h],n.ink,s).line(l[h],c[h],n.ink,s);i.line(a[0],l[0],n.ink,s),_e(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),c[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function Nd(i,t,e,n,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)i.line(t((r-e/2)*n,0,(o-e/2)*n),t((r-e/2)*n,e*n,(o-e/2)*n),s,0,1.2),o&&(i.line(t(-e/2*n,o*n,(r-e/2)*n),t(e/2*n,o*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,o*n,-e/2*n),t((r-e/2)*n,o*n,e/2*n),s,0,1.2))}function zd(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);_e(i,t,s,.46,0,.5,.05,.2,e)}}function Fd(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=Or(i,e),i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function fl(i,t,e,n,s){let l=(c,h)=>[[-8.4,c,h],[8.4,c,h]];for(let c of[-1.35,1.35]){for(let h of[.6,1.5,2.5,3.1])i(t(...l(h,c)[0]),t(...l(h,c)[1]),e,h===3.1||h===.6?1.5:.9,0);for(let h=0;h<=8;h++){let f=-8.4+h*8.4/4;i(t(f,h%8?1.5:.6,c),t(f,h%8?2.5:3.1,c),h%8?n:e,1.2,h%8?s:0)}for(let h of[-4.2,4.2])i(t(h-.6,.6,c),t(h-.6,2.6,c),e,1,0),i(t(h+.6,.6,c),t(h+.6,2.6,c),e,1,0);for(let h of[-6,6])for(let f=0;f<10;f++)i(t(h+Math.cos(f/10*Fn)*.42,.42+Math.sin(f/10*Fn)*.42,c),t(h+Math.cos((f+1)/10*Fn)*.42,.42+Math.sin((f+1)/10*Fn)*.42,c),e,.9,0)}for(let c of[-8.4,8.4])for(let h of[.6,1.4,2.6,3.1])i(t(c,h,-1.35),t(c,h,1.35),e,1.2,0)}function dl(i,t,e,n){let s=e.S||{},r=1.35,o=8.4,a=s.train||e.ink,l=(c,h,f,u,p,m,_)=>ve(i,[t(h,u,c),t(f,u,c),t(f,p,c),t(h,p,c)],m,n,_);rn(i,a,()=>{for(let[c,h,f,u]of[[[-o,.6,r],[o,.6,r],[o,3.1,r],[-o,3.1,r]],[[-o,.6,-r],[o,.6,-r],[o,3.1,-r],[-o,3.1,-r]],[[-o,.6,-r],[-o,.6,r],[-o,3.1,r],[-o,3.1,-r]],[[o,.6,-r],[o,.6,r],[o,3.1,r],[o,3.1,-r]],[[-o,.6,-r],[o,.6,-r],[o,.6,r],[-o,.6,r]]])i.quad(t(...c),t(...h),t(...f),t(...u))}),rn(i,s.trainTop||e.dim,()=>i.quad(t(-o,3.12,-r),t(o,3.12,-r),t(o,3.12,r),t(-o,3.12,r)));for(let c of[1,-1]){let h=c*(r+.03);l(h,-o,o,.95,1.2,e.warm);for(let f=0;f<8;f++){let u=-o+f*o/4;l(h,u+.25,u+o/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])l(h+c*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])Vi(i,(u,p)=>t(f+u,.42+p,h),.42,10,s.tire||e.bg);ve(i,[t(c*(o+.03),1.5,-1.1),t(c*(o+.03),1.5,1.1),t(c*(o+.03),2.6,1.1),t(c*(o+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])Vi(i,(u,p)=>t(c*(o+.04),1.05+p,f+u),.16,8,s.light||e.lamp,n,1)}}var Ri=Math.PI*2,Ud=56,qi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function XM(i){let t=new Map,e=(f,u,p)=>{let m=f===5||f===7?"all"+f:Math.floor(u/Ud)+","+Math.floor(p/Ud),_=t.get(m);return _||(_=new Oe,_.box3=new Ai,_.all=m[0]==="a",_.sky=f===5,t.set(m,_)),_},n=new rt,{p:s,pg:r,a:o,b:a,c:l,g:c}=i,h=Object.keys(i).filter(f=>f!=="p"&&!["a","b","c"].includes(f)&&Array.isArray(i[f])&&s.length&&i[f].length===s.length);for(let f=0;f<r.length;f+=3){let u=f*3,p=e(r[f],(s[u]+s[u+3]+s[u+6])/3,(s[u+2]+s[u+5]+s[u+8])/3);for(let m=0;m<9;m++)p.p.push(s[u+m]);for(let m of h)for(let _=0;_<9;_++)p[m].push(i[m][u+_]);p.pg.push(r[f],r[f],r[f]);for(let m=0;m<9;m+=3)p.box3.expandByPoint(n.set(s[u+m],s[u+m+1],s[u+m+2]))}for(let f=0;f<o.length;f+=3){let u=f/3*2,p=e(c[u],(o[f]+a[f])/2,(o[f+2]+a[f+2])/2);p.a.push(o[f],o[f+1],o[f+2]),p.b.push(a[f],a[f+1],a[f+2]),p.c.push(l[f],l[f+1],l[f+2]),p.g.push(c[u],c[u+1]),p.box3.expandByPoint(n.set(o[f],o[f+1],o[f+2])).expandByPoint(n.set(a[f],a[f+1],a[f+2]))}return[...t.values()]}var Lu=class{constructor(t){let e=new Oe,n=[0,-999,0];for(let r=0;r<t;r++)e.tri(n,n,n);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(Do);this.mesh.frustumCulled=!1,this.mesh.material.side=Ce,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,n){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,o=this.c.array,a=this.fc,l=this.glow?2:0;for(let c=0;c<3;c++)r[s+c]=t[c],r[s+3+c]=e[c],r[s+6+c]=n[c],o[s+c]=o[s+3+c]=o[s+6+c]=a[c]+l;return this}quad(t,e,n,s){return this.tri(t,e,n).tri(t,n,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function Od(i,t={}){let e=i.pal,n=new qe,s=[],r=[],o=new zr(14e3),a=new Lu(9e3),l=[0,0,0,0,0,Ge?7:1,1,1],c=()=>{Ie.uBg.value.setRGB(...e.bg,ls),Ie.uTop.value.setRGB(...e.top,ls),Ie.uFog.value=e.fog,Ie.uDay.value=e.day};c(),n.add(Pd());let h=(b,I,z)=>{for(let V of XM(b.sort())){let X=V.mesh(Object.assign({still:1},z)),N=V.box3.getBoundingSphere(new us);N.radius+=3;for(let H of X.children)H.material.side=Ce,V.sky&&(H.material.uniforms.uFog={value:4e-4}),!V.all&&(H.geometry.boundingSphere=N,H.frustumCulled=!0);n.add(X),V.all?i.water==null&&r.push(X):s.push({G:X,s:N,far:I})}},f=e.reach||3.6/e.fog;h(i.frame,f),i.fine&&h(i.fine,e.fine||90),i.weed&&h(i.weed,f,{sway:i.weedBase});let u=(i.mills||[]).map(b=>{let I=b.frame.sort().mesh();return I.lines.material.side=Ce,I.position.set(b.x,b.y,b.z),I.rotation.order="YXZ",I.rotation.y=b.yaw||0,n.add(I),{G:I,m:b}});o.mesh.material.side=Ce,n.add(o.mesh,a.root);let p=b=>{a.glow=1,b(),a.glow=0},m={tri:(...b)=>(p(()=>a.tri(...b)),m),quad:(...b)=>(p(()=>a.quad(...b)),m),get fc(){return a.fc},set fc(b){a.fc=b},line(){return m},poly(){return m}},_=(b,I,z,V)=>o.line(b,I,z,V),v=(b,I,z,V,X)=>{let N=b(I,0);for(let H=1;H<=z;H++){let k=H/z*Ri,F=b(Math.cos(k)*I,Math.sin(k)*I);_(N,F,V,X),N=F}},d=(b,I,z)=>(V,X,N)=>[b+V,I+(N||0),z+X],g=(b,I,z,V)=>{let X=Math.cos(V),N=Math.sin(V);return(H,k,F)=>[b+H*X+(F||0)*N,I+k,z-H*N+(F||0)*X]};function T(b,I,z,V){let X=b.wake==null?1:b.wake,N=qi(e.bg,b.col||e.lamp,.25+.75*X),H=b.y+(b.float?0:1.2)+2.6*z,k=.42+.06*Math.sin(V*2+I),F=S=>(B,C)=>[b.x+B*Math.cos(S),H+C,b.z+B*Math.sin(S)],M=.9+4*X+z*34;rn(m,N,()=>{let S=k*.86,B=C=>[b.x+Math.cos(V*.5+C*Ri/6)*S,H,b.z+Math.sin(V*.5+C*Ri/6)*S];for(let C=0;C<6;C++)m.tri(B(C),B(C+1),[b.x,H+k*1.25,b.z]).tri(B(C),B(C+1),[b.x,H-k*1.25,b.z])});{let S=1.3+.5*(V*.5%1);hi(m,d(b.x,b.y+(b.float?-1:.1),b.z),S-.07,S+.07,0,24,N)}if(Ee(m,[b.x,H+k*1.25,b.z],[b.x,H+M,b.z],.05+.13*z,qi(e.bg,N,.35+.65*z),0,6),!!Ge){for(let S=0;S<3;S++)v(F(V*.5+S*Ri/6),k,14,N,1.8);v(d(b.x,b.y+(b.float?-1:.1),b.z),1.3+.5*(V*.5%1),20,N,1);for(let[S,B]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])_([b.x+S,H+.6,b.z+B],[b.x+S,H+M,b.z+B],qi(e.bg,N,.35+.65*z),1+z)}}function w(b,I,z){let V=qi(e.S&&e.S.gate||e.ink,e.lamp,I),X=b.up?d(b.x,b.y,b.z):g(b.x,b.y+b.r*.96,b.z,b.yaw),N=I>.5?m:a;hi(N,X,b.r*.93,b.r*1.03,.5,40,V);for(let H=0;H<12;H++){let k=H/12*Ri+z*(.1+I*.5),F=(M,S)=>X(Math.cos(k+S)*M,Math.sin(k+S)*M);ve(N,[F(b.r*1.06,-.05),F(b.r*1.16,0),F(b.r*1.06,.05)],V)}if(I>.05)for(let H=0;H<5;H++){let k=b.r*.92*((H/5+z*.12)%1);hi(m,X,Math.max(0,k-.05),k,0,30,qi(e.bg,V,I))}if(Ge){for(let H=0;H<3;H++)v(X,b.r*(1-H*.07),40,V,1.6-H*.3);for(let H=0;H<12;H++){let k=H/12*Ri+z*(.1+I*.5),F=Math.cos(k),M=Math.sin(k);_(X(F*b.r,M*b.r),X(F*b.r*1.12,M*b.r*1.12),V,1.6)}if(I>.05)for(let H=0;H<5;H++)v(X,b.r*((H/5+z*.12)%1),30,qi(e.bg,V,I),.9)}}let A=t.props===!1?[]:i.props.map(b=>{let I=new Oe,z=b.col||e.lamp;if(b.r){let X=(N,H)=>{let k=Math.PI*N/6,F=Ri*H/10;return[Math.sin(k)*Math.cos(F)*b.r,Math.cos(k)*b.r,Math.sin(k)*Math.sin(F)*b.r]};I.fc=z;for(let N=0;N<6;N++)for(let H=0;H<10;H++)I.quad(X(N,H),X(N,H+1),X(N+1,H+1),X(N+1,H));for(let N of[(H,k)=>[H,k,0],(H,k)=>[0,H,k],(H,k)=>[H,0,k]])I.ring(N,b.r*1.005,16,z,0,1.2)}else if(b.cone)I.tube(0,-b.hy,0,b.hx*1.2,.03,b.hy*2,8,z,{w:1.1}).ring((X,N)=>[X,-b.hy*.1,N],b.hx*.7,8,z,0,1.4);else if(I.fc=z,I.box(0,-b.hy,0,b.hx*2,b.hy*2,b.hz*2,0,z,{w:1.2}),b.hx>.3)for(let X of[b.hz,-b.hz])I.line([-b.hx,-b.hy,X],[b.hx,b.hy,X],z);let V=I.sort().mesh();return V.lines.material.side=Ce,V.matrixAutoUpdate=!1,n.add(V),V}),y=new bn,x=new rt,E=new rt(1,1,1);function L(b,I){if(b.r)I.matrix.compose(x.set(...b.c),y.set(...b.rot),E);else{let[z,V,X,N]=i.P.basis(b);I.matrix.set(z[0],V[0],X[0],N[0],z[1],V[1],X[1],N[1],z[2],V[2],X[2],N[2],0,0,0,1)}I.matrixWorldNeedsUpdate=!0}let U=(b,I,z)=>Math.abs(b-W.x)+Math.abs(I-W.z)<z,W=new rt;function R(b,I){let z=I*(b.v||.06),V=(b.x||0)+Math.cos(z)*b.r,X=(b.z||0)+Math.sin(z)*b.r,N=b.y+Math.sin(I*.2)*3,H=b.k||1,k=Math.cos(-z),F=Math.sin(-z),M=(K,it,at)=>[V+K*k+at*F,N+it,X-K*F+at*k],S=16,B=K=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+K*.94)),.75)*(1-K*.45),C=K=>H*Math.sin(I*.9-K*3)*1.2*K*K,P=19*H,G=e.S&&e.S.whale||e.whale,j=e.S&&e.S.belly||e.whale,$=null;for(let K=0;K<=S;K++){let it=K/S,at=P*(.45-it),ot=Math.max(.12,B(it)),dt=[];for(let ut=0;ut<12;ut++){let yt=ut/12*Ri;dt.push(M(Math.cos(yt)*ot,Math.sin(yt)*ot*.86+C(it),at))}if($)for(let ut=0;ut<12;ut++){a.fc=ut>6&&ut<11?j:G;let yt=(ut+1)%12;a.quad($[ut],$[yt],dt[yt],dt[ut])}if(Ge)for(let ut=0;ut<12;ut++)_(dt[ut],dt[(ut+1)%12],e.whale,.8),$&&ut%2===0&&_($[ut],dt[ut],e.whale,1);$=dt}let q=C(1),tt=q+Math.sin(I*.9-3.4)*1.3*H,J=-P*.55;a.fc=G;for(let K of[1,-1]){let it=Math.sin(I*.7)*.8;if(a.quad(M(0,q,J),M(K*3.4*H,tt,J-2.6*H),M(K*2.6*H,tt,J-1.6*H),M(0,tt*.6+q*.4,J-1.2*H)).quad(M(K*2.2*H,-1*H,P*.2),M(K*5.6*H,(-2+it)*H,P*.05),M(K*4.6*H,(-2+it)*H,-P*.03),M(K*2.2*H,-1*H,P*.1)),!Ge)continue;o.poly([M(0,q,J),M(K*3.4*H,tt,J-2.6*H),M(K*2.6*H,tt,J-1.6*H),M(0,tt*.6+q*.4,J-1.2*H)],e.whale,0,1.2);let at=Math.sin(I*.7)*.8;o.poly([M(K*2.2*H,-1*H,P*.2),M(K*5.6*H,(-2+at)*H,P*.05),M(K*4.6*H,(-2+at)*H,-P*.03),M(K*2.2*H,-1*H,P*.1)],e.whale,0,1.2)}}function D(b,I){let z=.5+.5*Math.sin(I*1.3+b.p),V=b.y+Math.sin(I*.4+b.p)*1.2,X=b.r*(.86+.2*z),N=b.r*(.95-.25*z),H=e.jelly,k=[[1,0],[.82,.5],[.45,.85],[0,1]],F=(M,S)=>{let B=S/14*Ri;return[b.x+Math.cos(B)*X*k[M][0],V+N*k[M][1],b.z+Math.sin(B)*X*k[M][0]]};if(rn(m,H,()=>{for(let M=0;M<3;M++){a.fc=qi(e.bg,H,.5+M*.18);for(let S=0;S<14;S++)m.quad(F(M,S),F(M,S+1),F(M+1,S+1),F(M+1,S))}}),Ge)for(let[M,S]of[[1,0],[.82,.5],[.45,.85]])v(d(b.x,V+N*S,b.z),X*M,14,H,1);for(let M=0;M<7;M++){let S=M/7*Ri,B=Math.cos(S),C=Math.sin(S);Ge&&o.poly([[b.x,V+N,b.z],[b.x+B*X*.45,V+N*.85,b.z+C*X*.45],[b.x+B*X*.82,V+N*.5,b.z+C*X*.82],[b.x+B*X,V,b.z+C*X]],H,0,.8);let P=[];for(let G=0;G<=5;G++)P.push([b.x+B*X*(1-G*.1)+Math.sin(I*1.1+G+M)*.12*G,V-G*b.r*.5,b.z+C*X*(1-G*.1)+Math.cos(I*.9+G+M)*.12*G]);o.poly(P,qi(e.bg,H,.7),0,Ge?.6:1.6)}}function O(b,I){for(let z=0;z<b.n;z++){let V=b.a+I*b.v+z*.09+Math.sin(z*7)*.05,X=b.r+Math.sin(z*3.7)*1.8,N=(b.x||0)+Math.cos(V)*X,H=(b.z||0)+Math.sin(V)*X,k=b.y+Math.sin(z*5.1)*1.4+Math.sin(I+z)*.2,F=-Math.sin(V),M=Math.cos(V),S=.38,B=Math.sin(I*9+z)*.12,C=(P,G,j)=>[N+F*P+Math.cos(V)*j,k+G,H+M*P+Math.sin(V)*j];if(!Ge){let P=C(S,0,0),G=C(0,.17,0),j=C(0,-.17,0),$=C(-S*.7,0,B);a.fc=z%5?e.fish:e.warm;for(let q of[.07,-.07]){let tt=C(.05,0,q);a.tri(P,G,tt).tri(G,$,tt).tri($,j,tt).tri(j,P,tt)}a.tri($,C(-S*1.2,.15,B*2),C(-S*1.2,-.15,B*2));continue}o.poly([C(S,0,0),C(0,.16,0),C(-S*.7,0,B),C(-S*1.2,.15,B*2),C(-S*1.2,-.15,B*2),C(-S*.7,0,B),C(0,-.16,0),C(S,0,0)],e.fish,0,1)}}return{root:n,live:o,parts:s,lit:l,tick(b,I,z,V,X,N=b){c(),Ie.uT.value=b,W.copy(z.position);let H=Math.min(1,I*1.6);for(let F=0;F<3;F++)l[F+1]+=((V.includes(F)?1:0)-l[F+1])*H;let k=V.length>0;l[4]+=((k||!i.lights.length?1:0)-l[4])*H,Ie.uLit.value=l;for(let F of s)F.G.visible=X?F.far>95:W.distanceTo(F.s.center)-F.s.radius<F.far;for(let F of r)F.visible=!X;for(let{G:F,m:M}of u)F.rotation.z=b*(M.v||.5);i.tick&&i.tick(b,I),o.begin(),a.begin(),i.lights.forEach((F,M)=>T(F,M,l[M+1],b)),i.gate&&!i.gate.hide&&w(i.gate,l[4],b);for(let F of i.rings||[])if(U(F.x,F.z,160)){let M=g(F.x,F.y,F.z,F.yaw);for(let S=0;S<3;S++){let B=F.r*(1-.12*((b*.8+S/3)%1));hi(m,M,B-.06,B,S?0:.16,28,e.lamp)}if(Ge)for(let S=0;S<3;S++)v(M,F.r*(1-.12*((b*.8+S/3)%1)),26,e.lamp,1.4)}if(A.forEach((F,M)=>{let S=i.props[M];F.visible=U(S.c[0],S.c[2],110),F.visible&&L(S,F)}),i.whale)for(let F of[].concat(i.whale))R(F,b);for(let F of i.jelly||[])U(F.x,F.z,110)&&D(F,b);for(let F of i.fish||[])O(F,b);i.draw&&i.draw(o,N,e,{ring:v,flat:d,face:g,near:U,mix:qi,fill:a,shine:m,dev:Ge}),o.end(),a.end()},dispose(){n.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&b.material.dispose()}),n.removeFromParent()}}}var Jn={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6},Hd=()=>({list:[],fx:[],last:new Map}),kd=(i,t,e,n)=>{let s=i.echo,r=t.pushT,o=i.t,a=r!=null&&o-r<Jn.TOGETHER;t.pushT=o;let l=Math.min(Jn.PUSH,Jn.MAX/t.mass),c=Jn.LIFT*l/Jn.PUSH;t.heavy&&(a?(l=Jn.HEAVY,c=0,t.pushT=null):(l=.05,c=0)),t.body.applyImpulse({x:e[0]*l*t.mass,y:c*t.mass,z:e[1]*l*t.mass},!0),s.fx.push({o:t,t:o,late:n,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}),i.ev.push({type:n?"echo":"push",v:{o:t,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}})};function Gd(i,t,e){let n=i.echo,s=i.b,r=i.t,o=Math.hypot(t.x,t.z);n.fx=n.fx.filter(f=>r-f.t<.9);for(let f of n.list.filter(u=>r>=u.t))kd(i,f.o,f.d,!0);if(n.list=n.list.filter(f=>r<f.t),o<.3||s.v<Jn.SPEED)return;let a=t.x/o,l=t.z/o,c=null,h=1e9;for(let f of i.w.P.props){if(f.ride)continue;let u=f.c[0]-s.x,p=f.c[2]-s.z,m=f.c[1]-s.y,_=f.r||Math.max(f.hx,f.hz),v=u*a+p*l,d=Math.abs(u*l-p*a);m<-1||m>2.6||v<=0||v-_>Jn.REACH||d>_+.5||r-(n.last.has(f)?n.last.get(f):-9)<Jn.REST||v<h&&(h=v,c=f)}if(c){n.last.set(c,r);let f=[a,l];kd(i,c,f,!1),n.list.push({o:c,d:f,t:r+Jn.DELAY})}}function Vd(i){let t=new qe,e=new Mo(.86,1,40),n=[],s=new rt;t.visible=!!i.echo;let r=o=>n[o]||(n[o]=(()=>{let a=new Be(e,new Ar({transparent:!0,depthWrite:!1,side:Ce}));return a.layers.set(1),a.renderOrder=3,t.add(a),a})());return{root:t,tick(o){if(!i.echo)return;let a=0,l=(c,h,f,u)=>{let p=r(a++),m=c.r||Math.max(c.hx,c.hy,c.hz);p.visible=!0,p.position.set(...c.c),p.quaternion.copy(o.quaternion),p.scale.setScalar(m*h),p.material.opacity=f,p.material.color.set(u)};for(let c of i.echo.list){let h=1-(c.t-i.t)/Jn.DELAY;l(c.o,3-1.7*h,.25+.55*h,"#3f7bff")}for(let c of i.echo.fx){let h=(i.t-c.t)/.9;l(c.o,1.2+(c.both?6:c.no?.6:2.6)*h,.9*(1-h),c.both?"#ffffff":c.no?"#8a93a8":"#7fb0ff")}for(;a<n.length;a++)n[a].visible=!1},dispose(){e.dispose();for(let o of n)o.material.dispose();t.removeFromParent()}}}var On=(i,t,e)=>Math.max(t,Math.min(e,i)),WM=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wd=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ui=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ko=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Qi=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Un=i=>({x:i[0],y:i[1],z:i[2]}),fi=i=>[i.x,i.y,i.z],ji={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",on:"run",half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",on:"bike",half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}},YM={run:55,bike:65};function qM(i,t){if(i.rides)return i.rides;let e=Object.keys(ji).find(p=>ji[p].on===i.mode);if(t||!e)return[];let n=ji[e],s=i.P,r=i.start,o=[],a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=Math.hypot(n.half[0],n.half[2])+.25,h=i.mode==="bike"?4.6:2.3,f=i.W?i.W.L:0,u=i.W?i.W.near(r.x,r.z).s:0;for(let p of[6,.32*f,.64*f]){let m=null;for(let _=0;_<160&&!m;_++){let v=u+p+(_>>3)*2,d=i.W?i.W.at(v%f):[r.x+a*p,r.z+l*p],g=i.W?d.yaw:r.yaw,T=(_&1?-1:1)*(h+(_>>1&3)*.8),w=d[0]+Math.cos(g)*T,A=d[1]-Math.sin(g)*T;jM(s,w,A,c,i.water)&&!o.some(y=>Math.hypot(y.x-w,y.z-A)<25)&&(m={kind:e,x:w,z:A,yaw:g})}if(m&&o.push(m),!i.W)break}return o}var QM=(i,t,e,n,s,r)=>{let o={x:t,y:e,z:n};return!i.push(o,s,r,.05)&&!i.props.some(a=>Math.hypot(a.c[0]-t,a.c[2]-n)<s+a.R&&Math.abs(a.c[1]-e)<r+a.R)};function jM(i,t,e,n,s){let r=i.at(t,e);if(s!=null&&r<s+.4||Math.abs(i.floor(t,e,9e3,0)-r)>.05)return!1;for(let o=0;o<8;o++){let a=o/8*6.283;if(Math.abs(i.at(t+Math.cos(a)*n,e+Math.sin(a)*n)-r)>n*.1)return!1}return QM(i,t,r,e,n,2)}function Yd(i,t){let e=qM(i,t).map((n,s)=>{let r=ji[n.kind],[o,a,l]=r.half,c=i.P.at(n.x,n.z);return Object.assign(i.P.box(n.x,c,n.z,o,a,l,n.yaw,{mass:r.mass,fric:.7,bounce:.05}),{ride:n.kind,K:r,paint:s,spin:0,steer:0})});if(e.length){i.props=i.P.props.filter(n=>!n.ride),i.lamps=[...i.lamps||[]];for(let n of e)i.lamps.push(n.lamp=[9e4,0,9e4])}return i.vehicles=e,e}function Bu(i){let t=i.b;if(i.ride)return null;let e=null,n=9;for(let s of i.w.vehicles||[]){let r=Math.hypot(s.c[0]-t.x,s.c[2]-t.z),o=s.c[1]-t.y-s.K.half[1];r<s.K.reach&&Math.abs(o)<1&&r<n&&i.w.P.basis(s)[1][1]>.5&&(n=r,e=s)}return e}var qd=(i,t,e)=>{let[n,s,r]=t.K.half,o=t.K.clear||0,a=t.body.collider(0);a.setShape(new i.R.Cuboid(n,s-(e?o/2:0),r)),a.setTranslationWrtParent({x:0,y:e?o/2:0,z:0})};function JM(i,t){let e=i.space,n=i.b,s=t.K,r=e.R;if(i.ride||n.air)return!1;let o=e.mass?e.mass():YM[n.mode],a=i.ride={o:t,K:s,man:o,t:0,from:[n.x,n.y,n.z],stuck:0,back:0,off:!1,wet:0,ground:0,safe:null,safeT:0};e.me.setEnabled(!1),qd(e,t,!0),t.body.enableCcd(!0),t.body.setAdditionalSolverIterations(4);let l=s.deck!=null?s.deck+.25:s.seat[1]+.05,c=s.deck!=null?1.5:.85,h=.24;return a.rider=e.W.createCollider(r.ColliderDesc.capsule(c/2-h,h).setTranslation(0,l+c/2,s.deck!=null?0:s.seat[2]).setMass(0).setFriction(.1).setRestitution(0).setCollisionGroups(2<<16|3),t.body),t.body.setAdditionalMassProperties(o,{x:0,y:s.deck!=null?.35:.1,z:0},{x:o*.2,y:o*.08,z:o*.2},{x:0,y:0,z:0,w:1},!0),t.body.setLinvel({x:n.vx,y:0,z:n.vz},!0),e.seat=t,e.on=null,e.drive=f=>t_(i,a,f),n.ride=null,!0}function KM(i,t,e){let n=i.space,s=i.w,[r,,o,a]=s.P.basis(t),l=Qi([o[0],0,o[2]]),c=[l[2],0,-l[0]],[h,f,u]=e.half,p=a[1]-f-(i.ride.wet||e.hover?.5:0),m=e.on==="bike"?.5:.36,_=new n.R.Capsule(.35,m-.02),v={x:0,y:0,z:0,w:1};for(let[d,g]of[[c,h+m+.12],[c,-h-m-.12],[l,-u-m-.12],[l,u+m+.12]])for(let T of[0,.7,-.7]){let w=d===c?l:c,A=a[0]+d[0]*g+w[0]*T,y=a[2]+d[2]*g+w[2]*T,x=s.P.floor(A,y,p+.3,.42);if(Math.abs(x-p)>.75||s.water!=null&&x<s.water+.05)continue;let E={x:A,y:x+.45+.35+m,z:y},L=R=>R.parent()!==t.body;if(n.W.intersectionWithShape(E,v,_,void 0,void 0,void 0,n.me,L))continue;let U={x:a[0],y:a[1]+.6,z:a[2]},W={x:E.x-U.x,y:E.y-U.y,z:E.z-U.z};if(!n.W.castRay(new n.R.Ray(U,W),1,!0,void 0,void 0,void 0,n.me,L))return[A,x,y]}return null}function ZM(i,t){let e=i.ride,n=i.space,s=i.b;if(!e)return!1;let{o:r,K:o}=e,a=KM(i,r,o);if(!a){if(!t)return!1;a=[r.c[0],r.c[1]+o.half[1]+.05,r.c[2]]}return n.W.removeCollider(e.rider,!0),r.body.setAdditionalMass(0,!0),qd(n,r,!1),r.lamp&&(r.lamp[0]=r.lamp[2]=9e4),r.steer=0,n.drive=null,n.seat=null,i.ride=null,s.ride=null,s.bank=s.tilt=s.slope=0,n.me.setEnabled(!0),[s.x,s.y,s.z]=a,n.move(s,!0),s.vx=s.vy=s.vz=s.v=0,s.yaw=Du(i,r),s.air=!1,s.safe=[...a],s.next=null,!0}var Du=(i,t)=>{let e=i.w.P.basis(t)[2];return Math.atan2(e[0],e[2])},$M={x:0,y:-1,z:0};function t_(i,t,e){let{o:n,K:s}=t,r=i.space,o=i.w,a=n.body,l=fi(a.translation()),c=Object.values(a.rotation()),[h,f,u]=o.P.basis({rot:c,c:l}),p=fi(a.linvel()),m=fi(a.angvel()),_=a.mass(),v=o.P.g;a.wakeUp();let d=s.wheels.length,g=s.half[1],T=-g+(s.clear||0),w=s.clear+s.rest,A=v/s.sag/d,y=2*.55*Math.sqrt(v/s.sag)/d,x=s.grip,E=n.steer,L=0,U=0,W=[0,0,0],R=[];for(let[S,B]of s.wheels){let C=[0,1,2].map(K=>l[K]+h[K]*S+f[K]*T+u[K]*B),P=.3,G=r.W.castRayAndGetNormal(new r.R.Ray({x:C[0],y:C[1]+P,z:C[2]},$M),P+w+.5,!0,void 0,void 0,void 0,r.me,K=>K.parent()!==a),j=G?C[1]+P-G.timeOfImpact:-1e3,$=G?fi(G.normal):[0,1,0];$[1]<.4&&($=[0,1,0]),s.hover&&o.water!=null&&j<o.water&&(j=o.water,$=[0,1,0],U++);let q=w-(C[1]-j);if(q<=0)continue;let tt=fi(a.velocityAtPoint(Un(C))),J=On(A*Math.min(q,w+.1)-y*ui(tt,$),0,3.5*v/d)*_;a.applyImpulseAtPoint(Un($.map(K=>K*J*e)),Un(C),!0),L+=J;for(let K=0;K<3;K++)W[K]+=$[K]*J;R.push([B,J,$,tt,C])}t.ground=R.length/d,t.wet=U;let D=L>0?Qi(W):[0,1,0],O=Qi(Wd(u,D,-ui(u,D))),b=ui(p,O);if(L>0){let S=On((t.want-b)*4+v*O[1],-(t.stop?s.brake:t.want<.1?1.6:s.brake),t.want<0?s.brake:s.acc),B=On(S*_,-L*.9,L*.9),C=O.map(P=>P*B*e);a.applyImpulse(Un(C),!0),t.push=B}if(s.hover){let S=Qi(ko(D,O)),B=ui(p,S),C=x*v*e*t.ground;a.applyImpulse(Un(S.map(G=>G*On(-B*e*3,-C,C)*_)),!0);let P=1-Math.exp(-e*4);a.setAngvel(Un([0,1,2].map(G=>m[G]*(1-e*1.5)+f[G]*(t.turn-ui(m,f))*P)),!0),a.setAngvel(Un(fi(a.angvel()).map(G=>On(G,-4,4))),!0);return}for(let[S,B,C,,P]of R){let G=S>0?E:0,j=Qi([0,1,2].map(at=>u[at]*Math.cos(G)+h[at]*Math.sin(G))),$=Qi(ko(C,j)),q=[P[0],l[1]-.12,P[2]],tt=fi(a.velocityAtPoint(Un(q))),J=ui(tt,$),K=B*x*e,it=On(-J*_/d*.35,-K,K);a.applyImpulseAtPoint(Un($.map(at=>at*it)),Un(q),!0)}let I=fi(a.angvel()),z=L>0?On(Math.atan(b*ui(I,D)/v),-.6,.6):0,V=Qi(ko([0,1,0],u)),X=Qi(ko(u,V)),N=[0,1,2].map(S=>X[S]*Math.cos(z)+V[S]*Math.sin(z)),H=ui(ko(f,N),u),k=ui(I,u),F=(H*90-k*17)*e,M=L>0?0:(-ui(I,h)*3+u[1]*6)*e;a.setAngvel(Un([0,1,2].map(S=>I[S]+u[S]*F+h[S]*M)),!0),n.spin+=b*e/.22}function Qd(i,t,e){let n=i.ride,{o:s,K:r}=n,o=i.b,a=i.space,l=i.w,c=(D,O)=>i.ev.push({type:D,v:O});n.t+=e;let h=Math.min(1,Math.hypot(t.x,t.z)),f=Du(i,s),u=fi(s.body.linvel()),p=Math.hypot(u[0],u[2]);if(n.off&&(n.offT+=e,p<1.2||n.offT>6)){let D=ZM(i);if(c(D?"off":"noexit",s),D)return;n.off=!1}let m=n.off?0:h;n.stop=n.off||t.hold;{let D=u[0]*Math.sin(f)+u[2]*Math.cos(f),O=m>.1?WM(Math.atan2(t.x,t.z)-f):0;n.want=0,n.turn=0;let b=0;if(m>.1&&!n.stop){n.stuck=n.back<=0&&Math.abs(D)<.35?n.stuck+e:0,n.stuck>.7&&(n.back=1.1,n.stuck=0),n.back-=e;let I=!r.hover&&(n.back>0||Math.abs(O)>2.3&&D<1.5),z=Math.min(.62,Math.atan(r.base*l.P.g*.55/Math.max(1,D*D)));b=On(O*1.1,-z,z)*(I?-1:1),n.turn=On(O*2.2,-1.3,1.3),n.want=I?-1.6:m*r.top*(Math.abs(O)>.9?.45:1),r.hover&&Math.abs(O)>1.6&&(n.want=0)}else n.back=n.stuck=0;s.steer+=On(b-s.steer,-3.2*e,3.2*e)}let _={x:o.x,y:o.y,z:o.z},v=a.go(o,{x:0,y:0,z:0,acc:0,air:0,soft:1},e);v.hit>1.2&&c("bump",v.hit);let d={x:s.c[0],y:s.c[1],z:s.c[2]};if(l.bound(d),Math.hypot(d.x-s.c[0],d.y-s.c[1],d.z-s.c[2])>1e-4){let D=Qi([d.x-s.c[0],d.y-s.c[1],d.z-s.c[2]]),O=fi(s.body.linvel()),b=Math.min(0,ui(O,D));s.body.setTranslation(d,!0),s.body.setLinvel(Un(Wd(O,D,-b)),!0),s.c=[d.x,d.y,d.z]}let[g,T,w,A]=l.P.basis(s);if(n.ground===1&&T[1]>.8&&!n.wet&&(n.safeT+=e)>.5&&(n.safeT=0,n.safe=n.next||n.safe,n.next=[...A,f]),n.tip=T[1]<.35?(n.tip||0)+e:0,!r.hover&&l.water!=null&&A[1]-r.half[1]<l.water-.35||A[1]<-60||n.tip>1.2){let D=n.safe||n.next||[s.home.c[0],s.home.c[1],s.home.c[2],f];c("splash",{x:A[0],y:l.water,z:A[2]}),s.body.setTranslation({x:D[0],y:D[1]+.1,z:D[2]},!0),s.body.setRotation({x:0,y:Math.sin(D[3]/2),z:0,w:Math.cos(D[3]/2)},!0),s.body.setLinvel({x:0,y:0,z:0},!0),s.body.setAngvel({x:0,y:0,z:0},!0),n.next=null,n.tip=0}let y=D=>[0,1,2].map(O=>A[O]+g[O]*D[0]+T[O]*D[1]+w[O]*D[2]),x=r.half[1],E=On(n.t/.35,0,1),L=E*E*(3-2*E),U=y([0,r.deck!=null?r.deck:-x,0]),W=U.map((D,O)=>n.from[O]+(D-n.from[O])*L),R=fi(s.body.linvel());if([o.x,o.y,o.z]=W,[o.vx,o.vy,o.vz]=r.deck!=null?[0,0,0]:R,o.yaw=Du(i,s),o.go=Math.hypot(...R),o.v=r.deck!=null?0:Math.hypot(R[0],R[2]),o.air=!1,o.coast=!0,o.dash=!1,o.acc=0,o.slope=w[1],o.pitch=Math.asin(On(w[1],-1,1)),o.tilt=o.pitch,o.bank=Math.asin(On(-g[1],-1,1)),a.me.setTranslation(Un(W),!1),o.ride={kind:s.ride,k:L,up:T,x:g,z:w,seat:r.seat?y(r.seat):null,hands:r.hands?{L:y(Xd(r,r.hands,s.steer,1)),R:y(Xd(r,r.hands,s.steer,-1))}:null},s.lamp&&!l.pal.day){let D=y([0,.2,2.6]);s.lamp[0]=D[0],s.lamp[1]=D[1],s.lamp[2]=D[2]}}var Vs={scooter:.42},Xd=(i,t,e,n)=>{let s=Math.cos(e),r=Math.sin(e),o=t[2]-Vs.scooter;return[t[0]*n*s+o*r,t[1],Vs.scooter-t[0]*n*r+o*s]};function jd(i){if(i.ride)return i.ride.off=!i.ride.off,i.ride.offT=0,i.ride.off?"stopping":"stay";let t=Bu(i);return!t||!JM(i,t)?null:(i.ev.push({type:"ride",v:t}),"on")}var kr=Math.PI*2,Ho=ke("#23262d"),ys=ke("#8b929c"),Jd=ke("#d9dee4"),e_=ke("#ff4a3a"),n_=ke("#fff0c4"),Kd={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(ke),ferry:["#b98f5e","#8d9a76","#a5838c"].map(ke)},Zd=(i,t)=>i.map(e=>e*t);function kn(i,t,e,n=10,s=.6,r){i.fc=e,i.glow=!!r;let o=t.map(a=>Array.from({length:n},(l,c)=>{let h=(c+.5)/n*kr,f=Math.cos(h),u=Math.sin(h),p=Math.sign(f)*Math.abs(f)**s*a.a,m=Math.sign(u)*Math.abs(u)**s*a.b,_=a.u||[1,0,0],v=a.v||[0,1,0];return a.at.map((d,g)=>d+_[g]*p+v[g]*m)}));for(let a=0;a<o.length-1;a++)for(let l=0;l<n;l++)i.quad(o[a][l],o[a][(l+1)%n],o[a+1][(l+1)%n],o[a+1][l]);for(let[a,l]of[[o[0],t[0]],[o[o.length-1],t[t.length-1]]])for(let c=0;c<n;c++)i.tri(l.at,a[c],a[(c+1)%n]);return i.glow=!1,i}function Kn(i,t,e,n,s,r=6,o){let a=e.map((_,v)=>_-t[v]),l=Math.hypot(...a)||1,c=a.map(_=>_/l),h=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]],u=Math.hypot(...f),p=f.map(_=>_/u),m=[c[1]*p[2]-c[2]*p[1],c[2]*p[0]-c[0]*p[2],c[0]*p[1]-c[1]*p[0]];return kn(i,[{at:t,a:n,b:n,u:p,v:m},{at:e,a:n,b:n,u:p,v:m}],s,r,1,o)}function Nu(i,t,e,n,s,r=18,o){i.fc=s,i.glow=!!o;let a=(c,h,f)=>{let u=c/r*kr;return[f,Math.cos(u)*h,Math.sin(u)*h]},l=[[t,-e*.3],[t,e*.3],[t-n*.35,e*.5],[t-n,e*.42],[t-n,-e*.42],[t-n*.35,-e*.5]];for(let c=0;c<r;c++)for(let h=0;h<6;h++){let[f,u]=l[h],[p,m]=l[(h+1)%6];i.quad(a(c,f,u),a(c,p,m),a(c+1,p,m),a(c+1,f,u))}return i.glow=!1,i}var i_={scooter(i){let t=new Oe,e=new Oe,n=new Oe,s=ji.scooter.half[1],r=h=>h-s,o=Zd(i,.62);kn(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],Ho,10,.5);let a=[0,.3,.95];kn(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:a},{at:[0,r(.45),.37],a:.2,b:.05,v:a},{at:[0,r(.7),.31],a:.19,b:.055,v:a},{at:[0,r(.86),.26],a:.1,b:.045,v:a}],i,12,.55),kn(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],i,12,.6),kn(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],ke("#4a3a33"),12,.6);for(let h of[1,-1])Kn(t,[h*.075,r(.3),-.3],[h*.075,r(.22),-.6],.028,ys);kn(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],e_,8,.6,!0);for(let h of[1,-1])Kn(t,[h*.09,r(.72),-.6],[h*.09,r(.74),-.88],.012,ys,5);Kn(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,ys,5),Kn(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,ys,5);let l=h=>h-Vs.scooter;Kn(e,[0,r(.86),l(.25)],[0,r(.99),l(.21)],.045,o,8);for(let h of[1,-1])Kn(e,[0,r(.985),l(.21)],[h*.18,r(.985),l(.19)],.017,ys),Kn(e,[h*.18,r(.985),l(.19)],[h*.31,r(.965),l(.155)],.02,Ho),Kn(e,[h*.2,r(.99),l(.2)],[h*.25,r(1.13),l(.23)],.007,ys,5),kn(e,[{at:[h*.26,r(1.17),l(.24)],a:.055,b:.036},{at:[h*.26,r(1.17),l(.215)],a:.055,b:.036}],Ho,8,.8),Kn(e,[h*.075,r(.22),.64-Vs.scooter],[h*.07,r(.5),l(.48)],.022,ys);kn(e,[{at:[0,r(.93),l(.2)],a:.1,b:.06},{at:[0,r(.95),l(.3)],a:.1,b:.065},{at:[0,r(.94),l(.345)],a:.075,b:.05}],i,10,.75),kn(e,[{at:[0,r(.94),l(.34)],a:.062,b:.042},{at:[0,r(.94),l(.362)],a:.05,b:.034}],n_,10,.9,!0),e.fc=i;let c=(h,f,u)=>[u,r(.22)+Math.cos(h)*f,l(.64)+Math.sin(h)*f];for(let h=0;h<7;h++){let f=-1.35+h*.3,u=f+.3;e.quad(c(f,.255,-.07),c(f,.255,.07),c(u,.255,.07),c(u,.255,-.07));for(let p of[1,-1])e.quad(c(f,.255,p*.07),c(f,.2,p*.075),c(u,.2,p*.075),c(u,.255,p*.07))}Nu(n,.22,.1,.07,Ho),Nu(n,.15,.06,.02,Jd,14);for(let h=0;h<5;h++){let f=h/5*kr;Kn(n,[0,0,0],[0,Math.cos(f)*.14,Math.sin(f)*.14],.016,Jd,5)}return Kn(n,[-.075,0,0],[.075,0,0],.03,ys,8),{body:t,front:e,hub:[0,0,Vs.scooter],turn:n,wheels:[[0,.22-s,.64-Vs.scooter,1],[0,.22-s,-.6,0]]}},ferry(i){let t=new Oe,e=new Oe,[n,s,r]=ji.ferry.half,o=ke("#7fe6c8"),a=ke("#a9b0ad"),l=[0,0,1];kn(t,[{at:[0,-s,0],a:n*.72,b:r*.78,v:l},{at:[0,-s*.2,0],a:n,b:r,v:l},{at:[0,s*.7,0],a:n,b:r,v:l}],a,20,.4);for(let c=0;c<9;c++){let h=(c-4)*.232,f=Zd(i,c%3===0?.86:c%3===1?1:.94),u=r*(Math.abs(c-4)===4?.8:.93);t.fc=f,t.box(h,s*.7,0,.222,s*.3+.004,u*2,0)}for(let c of[1,-1]){for(let h of[1,-1]){let f=[c*(n-.1),s,h*(r-.32)];kn(t,[{at:f,a:.07,b:.07,v:l},{at:[f[0],s+.34,f[2]],a:.05,b:.05,v:l}],a,6,1),kn(t,[{at:[f[0],s+.36,f[2]],a:.015,b:.015,v:l},{at:[f[0],s+.45,f[2]],a:.055,b:.055,v:l},{at:[f[0],s+.58,f[2]],a:.008,b:.008,v:l}],o,6,1,!0)}Kn(t,[c*(n-.1),s+.27,r-.32],[c*(n-.1),s+.27,-r+.32],.018,ke("#8a6f52"))}Nu(e,.62,.05,.09,o,24,!0);for(let c=0;c<6;c++){let h=c/6*kr;kn(e,[{at:[0,Math.cos(h)*.42,Math.sin(h)*.42],a:.02,b:.05},{at:[0,Math.cos(h)*.52,Math.sin(h)*.52],a:.02,b:.05}],o,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function s_(i){let t=new Oe,e=14,n=6,s=(r,o,a)=>{let l=r/e*kr,c=o/n*1.95;return[Math.sin(l)*Math.sin(c)*.15*a,Math.cos(c)*.148*a,Math.cos(l)*Math.sin(c)*(Math.cos(l)<0?.178:.162)*a]};for(let r=0;r<e;r++)for(let o=0;o<n;o++){let a=(r+.5)/e*kr,l=Math.cos(a)>.35;l&&o>=4||(t.fc=o===3&&l?Ho:i,t.quad(s(r,o,1),s(r+1,o,1),s(r+1,o+1,1),s(r,o+1,1)))}return t}function $d(i){let t=new qe,e=i.w.vehicles||[],n=new Ae,s=new Map,r=new rt,o=new rt,a=new rt,l=h=>{let f=h.mesh({cull:!0});return f.lines.visible=h.a.length>0,f.children[0].geometry.computeBoundingSphere(),f.children[0].geometry.boundingSphere.radius*=1.3,f},c=e.map(h=>{let f=Kd[h.ride][h.paint%Kd[h.ride].length],u=i_[h.ride](f),p=new qe,m=new qe,_=[];p.matrixAutoUpdate=!1,p.add(l(u.body)),u.front&&(m.add(l(u.front)),m.position.set(...u.hub),p.add(m));let v=l(u.turn);return u.wheels.forEach(([d,g,T,w],A)=>{let y=A?v.clone():v;y.position.set(d,g,T),y.rotation.order="YZX",u.flat&&(y.rotation.z=Math.PI/2),(w?m:p).add(y),_.push(y)}),t.add(p),{o:h,m:u,g:p,front:m,spins:_,col:f,turn:0}});return{root:t,items:c,tick(h,f,u,p){for(let w of c){let{o:A,g:y,m:x}=w,E=i.ride&&i.ride.o===A;if(y.visible=Math.abs(A.c[0]-p.position.x)+Math.abs(A.c[2]-p.position.z)<170,!y.visible)continue;let[L,U,W,R]=i.w.P.basis(A);y.matrix.set(L[0],U[0],W[0],R[0],L[1],U[1],W[1],R[1],L[2],U[2],W[2],R[2],0,0,0,1),y.matrixWorldNeedsUpdate=!0,w.front.rotation.y=A.steer,w.turn+=f*(x.flat?E?1.6:.25:0);for(let D of w.spins)D.rotation.x=x.flat?w.turn:A.spin}let m=i.ride&&i.ride.o.ride==="scooter"&&u;for(let w of s.values())w.visible=!1;if(!m)return;let _=i.ride.o.paint;if(!s.has(_)){let w=l(s_(c.find(A=>A.o===i.ride.o).col));w.matrixAutoUpdate=!1,s.set(_,w),t.add(w)}let v=s.get(_);o.copy(u.bone("head")),a.copy(u.bone("neck")),r.copy(o).sub(a).normalize();let d=i.b.yaw,g=new rt(Math.sin(d),0,Math.cos(d));g.addScaledVector(r,-g.dot(r)).normalize();let T=new rt().crossVectors(r,g);v.matrix.makeBasis(T,r,g).setPosition(o.x+r.x*.1-g.x*.004,o.y+r.y*.1,o.z+r.z*.1-g.z*.004),v.matrixWorldNeedsUpdate=!0,v.visible=i.ride.t>.25},dispose(){t.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),t.removeFromParent()}}}function tp(i){let t=new rl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new uo,n=new yn(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,o=new _n(r,r,{depthTexture:new oi(r,r,zn)}),a=new Er(-s,s,s,-s,1,260),l=new rt,c=new rt,h=new rt,f=new rt(0,1,0),u=Ie.uLamp.value,p={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},m=b=>Object.assign({},p[b.mode==="swim"?"sea":b.pal.day?"day":"night"],b.pal.light);function _(b){Ie.uSun.value.set(...b.sun).normalize(),Ie.uSunC.value.set(...b.c),Ie.uSkyC.value.set(...b.sky),Ie.uGndC.value.set(...b.gnd)}function v(b){let I=Ie.uSun.value,z=s*2/r;c.crossVectors(f,I).normalize(),h.crossVectors(I,c),l.set(b.x,b.y,b.z);let V=Math.round(l.dot(c)/z)*z,X=Math.round(l.dot(h)/z)*z,N=l.dot(I);l.set(0,0,0).addScaledVector(c,V).addScaledVector(h,X).addScaledVector(I,N),a.position.copy(l).addScaledVector(I,130),a.up.set(0,1,0),a.lookAt(l),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Ie.uShOn.value=0,Ie.uSh.value=Ed,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Ie.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Ie.uSh.value=o.depthTexture,Ie.uShOn.value=1}function d(b,I){let z=(b.lamps||[]).map(V=>[Math.hypot(V[0]-I.x,V[2]-I.z),V]).sort((V,X)=>V[0]-X[0]);for(let V=0;V<6;V++){let X=z[V];X?u[V].set(...X[1],1.1*Math.min(1,Math.max(0,(70-X[0])/15))):u[V].set(0,-999,0,0)}}let g=null,T=null,w=null,A=null,y=null,x=null,E=1.5;function L(b){w&&w.dispose(),w=Od(b.w),e.add(w.root),g&&g.dispose(),g=$d(b),e.add(g.root),T&&T.dispose(),T=Vd(b),e.add(T.root),A=b.w.pal,_(m(b.w)),x&&R(null),y&&U(y,A)}let U=(b,I)=>{b.look.uInk.value.setRGB(...I.hero),b.look.uBg.value.setRGB(...I.bg),b.look.uFace?b.look.uFace.value=.32:b.look.uTint.value=I.day?.25:1,b.bikeMat.color.setRGB(...I.lamp,on)};function W(b){y&&e.remove(y.root),y=b,e.add(b.root),A&&U(b,A)}function R(b){x&&e.remove(x.root),x=b,b&&(e.add(b.root),U(b,A))}function D(b,I,z,V){w.tick(z,V,n,I.lit,!1,b.space.time),g.tick(z,V,y,n),T.tick(n),Ge||(d(b.w,b.b),v(b.b)),t.render(e,n)}return{gl:t,cam:n,world:L,base:m,light:_,meet:R,setHero:W,draw:D,size:(b,I,z)=>{E=Math.min(z,window.devicePixelRatio||1),t.setPixelRatio(E),t.setSize(b,I,!1),n.aspect=b/I,Ie.uRes.value.set(b/2,I/2),Ie.uPx.value=.62}}}var zu=(i,t,e)=>Math.max(t,Math.min(e,i)),Fu=i=>Math.atan2(Math.sin(i),Math.cos(i)),Go=(i,t)=>1-Math.exp(-i/t),Uu=(i,t,e)=>i+(t-i)*e,r_={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},ml=.17;function ep(){let i={mid:null,yaw:0,pitch:ml,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=ml,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Fu(i.yaw+t),i.pitch=zu(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-ml,o=Math.cos(r),a=[n*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+n*t.x],l=Math.hypot(...a);return l>1&&(a=a.map(c=>c/l)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Fu(i.yaw+zu(Fu(t.yaw-i.yaw),-1.4,1.4)*Go(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(ml-i.pitch)*Go(n,1.6))),i.y=t.air||t.mode==="swim"?Uu(i.y,t.y,Go(n,.08)):Uu(i.y,t.y,Go(n,.12))},i.place=(t,e,n,s,r)=>{let o=e.b,a=t.aspect<1,l=o.ride&&e.ride?e.ride.K.far:r_[o.mode],c=zu((o.v-6)/10,0,1),h=i.yaw,f=i.pitch,u=(a?l[1]:l[0])+c*1.2;s&&(h=o.yaw+2.5+Math.sin(r*.13)*.35,f=.06,u=a?5.6:5),i.mid&&!s&&(u=a?4.5:3.1);let p=i.mid&&!s?[i.mid.x,i.mid.y+(a?1:1.12),i.mid.z]:[o.x,i.y+l[2],o.z],m=Math.cos(f),_=[p[0]-Math.sin(h)*m*u,p[1]+.3+Math.sin(f)*u,p[2]-Math.cos(h)*m*u],v=Math.min(e.w.P.clear(p,_),e.space.sight(p,_));i.k=Math.min(v,i.k+(v-i.k)*Go(n,.35));let d=p.map((T,w)=>Uu(T,_[w],i.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let g=[p[0]+Math.sin(h)*1.6,p[1]+.1,p[2]+Math.cos(h)*1.6];s&&(g=a?[p[0],p[1]-1.35,p[2]]:[p[0]+Math.cos(h)*1.55,p[1]-.1,p[2]-Math.sin(h)*1.55]),t.lookAt(...g),t.fov=(a?62:i.mid&&!s?46:52)+c*8,t.updateProjectionMatrix()},i}var np={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function ip(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,o=h=>{n.delete(h.pointerId),s===h.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},a=i.canvas,l=i.stick.firstElementChild;a.addEventListener("pointerdown",h=>{if(i.on()){try{a.setPointerCapture(h.pointerId)}catch{}n.set(h.pointerId,[h.clientX,h.clientY]),h.pointerType!=="mouse"&&s===null&&h.clientX<innerWidth/2&&(s=h.pointerId,e.o=[h.clientX,h.clientY],i.stick.style.left=h.clientX+"px",i.stick.style.top=h.clientY+"px",l.style.transform="",i.stick.hidden=!1)}}),a.addEventListener("pointermove",h=>{let f=n.get(h.pointerId);if(f){if(h.pointerId===s){let u=(h.clientX-e.o[0])/52,p=(h.clientY-e.o[1])/52,m=Math.hypot(u,p);m>1&&(u/=m,p/=m),e.x=u,e.y=-p,l.style.transform=`translate(${u*40}px,${p*40}px)`}else{let u=3.4/Math.min(innerWidth,800);i.look(-(h.clientX-f[0])*u,(h.clientY-f[1])*u*.7)}n.set(h.pointerId,[h.clientX,h.clientY])}});for(let h of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(h,o);for(let[h,f]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(h,u=>{r=f,u.preventDefault()});i.button.addEventListener("contextmenu",h=>h.preventDefault());for(let h of["touchstart","touchmove"])a.addEventListener(h,f=>{i.on()&&f.preventDefault()},{passive:!1});addEventListener("keydown",h=>{if(!i.on()||h.ctrlKey||h.metaKey||h.altKey)return;let f=np[h.code];!f||f==="act"&&h.target.closest&&h.target.closest("button")||(t[f]=1,h.preventDefault())}),addEventListener("keyup",h=>{let f=np[h.code];f&&(t[f]=0)});let c=()=>{for(let h in t)t[h]=0;r=0;for(let h of[...n.keys()])o({pointerId:h})};return addEventListener("blur",c),document.addEventListener("visibilitychange",c),{calm:c,key:t,st:e,read(){let h=e.x+(t.d?1:0)-(t.a?1:0),f=e.y+(t.w?1:0)-(t.s?1:0),u=Math.hypot(h,f);u>1&&(h/=u,f/=u,u=1),u<.12&&(h=f=0);let p=t.slow?.3:1;return{x:h*p,y:f*p,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var f3=Yn(xl()),d3=Yn(sp()),p3=Yn(rp()),m3=Yn(op()),g3=Yn(ap()),x3=Yn(cp()),v3=Yn(lp());var Al=i=>new rt(i[0],i[1],i[2]),Hn=(i,t,e,n)=>{let s=(r,o)=>{let a=r.clone().normalize(),l=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Ae().makeBasis(a,l,new rt().crossVectors(a,l))};return new bn().setFromRotationMatrix(s(Al(e),Al(n)).multiply(s(Al(i),Al(t)).transpose()))};function hp(i){let t=i.humanoid,e=g=>t.getNormalizedBoneNode(g),n=g=>t.getRawBoneNode(g),s=g=>g.getWorldPosition(new rt);i.scene.updateMatrixWorld(!0);let r={};for(let g of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[g]=s(n(g));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),l={},c=(g,T,w)=>{l[g]=T;let A=e(g);A&&A.quaternion.copy(w?l[w].clone().invert().multiply(T):T)},h=[1,0,0],f=[0,1,0],u=[0,0,1],p=g=>g.map(T=>-T),m=(g,T,w)=>g.map((A,y)=>A+(T[y]-A)*w),_=(g,T)=>g.map((w,A)=>w-T[A]),v=(g,T)=>[g[1]*T[2]-g[2]*T[1],g[2]*T[0]-g[0]*T[2],g[0]*T[1]-g[1]*T[0]];function d(g,T){c("hips",Hn(f,h,g.up,g.left)),c("spine",Hn(f,h,m(g.up,g.cu,.4),m(g.left,g.cl,.35)),"hips"),c("chest",Hn(f,h,m(g.up,g.cu,.8),m(g.left,g.cl,.7)),"spine"),c("upperChest",Hn(f,h,g.cu,g.cl),"chest");let w=v(g.hu,g.hf);c("neck",Hn(f,h,m(g.cu,g.hu,.5),m(g.cl,w,.5)),"upperChest"),c("head",Hn(f,h,g.hu,w),"neck");for(let[y,x,E]of[["left","L",1],["right","R",-1]]){let L=_(g["kn"+x],g["hi"+x]),U=_(g["an"+x],g["kn"+x]),W=g.left,R=p(f);c(y+"UpperLeg",Hn(R,h,L,W),"hips"),c(y+"LowerLeg",Hn(R,h,U,W),y+"UpperLeg"),c(y+"Foot",Hn(u,f,g["fw"+x],p(g["so"+x])),y+"LowerLeg"),c(y+"Toes",Hn(u,f,g["tw"+x],m(p(g["so"+x]),f,.2)),y+"Foot");let D=_(g["el"+x],g["sh"+x]),O=g["fd"+x],b=[E,0,0],I=[0,-E,0],z=v(D,O);Math.hypot(...z)<.04&&(z=v(D,g.cf));let V=Math.max(0,D[1]/.25+.2)*.45,X=_(g["sh"+x],g.che),N=X[0]*g.cf[0]+X[1]*g.cf[1]+X[2]*g.cf[2],H=m(m(g.cl.map(B=>B*E),g.cu,V-.06+(T.br||0)*.1),g.cf,N*3.2);c(y+"Shoulder",Hn(b,u,H,g.cf),"upperChest"),c(y+"UpperArm",Hn(b,I,D,z),y+"Shoulder"),c(y+"LowerArm",Hn(b,I,O,z),y+"UpperArm"),c(y+"Hand",l[y+"LowerArm"].clone(),y+"LowerArm");let k=T.open?.12:1;for(let B of["Index","Middle","Ring","Little"])for(let[C,P]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let G=e(y+B+C);G&&G.rotation.set(0,0,-E*P*k)}let F=e(y+"ThumbMetacarpal"),M=e(y+"ThumbProximal"),S=e(y+"ThumbDistal");F&&F.rotation.set(0,E*.35*k,-E*.25*k),M&&M.rotation.set(0,E*.55*k,0),S&&S.rotation.set(0,E*.6*k,0)}let A=((g.hiL[1]+g.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+g.pel[0]*o,a.y+A-r.leftUpperLeg.y,a.z+g.pel[2]*o)}return{N:e,RAW:n,wp:s,rest:r,legS:o,pose:d}}var up=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var o_=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],a_=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,c_=(i,t)=>{let e=0;for(let[n,s,r,o,a,l]of o_){let c=Math.abs(t-n);c>180&&(c=360-c),e+=l*Math.exp(-Math.pow(c/s,2)-Math.pow((i-r)/(i>r?o:a),2))}return e};var fp=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=c_(t,Math.atan2(Math.abs(i)-.077,e-a_(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*up(.16,.26,t)*(1-up(.56,.63,t))};var Ou=Math.PI/2,di=(i,t,e)=>Math.max(t,Math.min(e,i)),Xs=(i,t,e)=>(e=di((e-i)/(t-i),0,1),e*e*(3-2*e)),Tl=(i,t)=>Math.exp(-i*i/(2*t*t)),Ji=(i,t,e,n,s=1.4,r=0)=>(o,a)=>{let l=o-i[0],c=a-i[1],h=Math.hypot(l,c)||1e-9,f=t[0]-i[0],u=t[1]-i[1],p=Math.hypot(f,u),m=Math.acos(di((l*f+c*u)/(h*p),-1,1))*57.3;if(m>=n||h>=p*s)return[0,0,0];let _=Math.cos(m/n*Ou)**2,v=_*(h<p?Math.sin(h/p*Ou)**1.5:Math.cos((h-p)/(p*(s-1))*Ou)**1.2)*e*.001;return[-l/h*v,-c/h*v,h<p?r*.001*_*Math.sin(h/p*Math.PI):0]},An=(i,t,e,n)=>(s,r)=>{let o=Tl(s-i[0],t)*Tl(r-i[1],e)*.001;return[n[0]*o,n[1]*o,(n[2]||0)*o]},Ms=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},l_={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Zi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Sl=Zi.length,Ki=Object.fromEntries(Zi.map((i,t)=>[i,t])),ku=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],h_=([i,t,e,n,s,r,o,a,l,c])=>{let h=Math.min(12.5,s*1e3),f=m=>1+s*1.6/Math.hypot(s-m[0],r-m[1]),u=[.06,t-.016],p=[.058,r+.002];return{frontM:Ji([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:Ji([l-.004,c+.06],[l-.012,c+.002],5,34,1.35),corr:Ms(Ji([.002,a-.02],[o+.01,a],5.2,42,1.55),An([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:Ms(Ji([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),An([.004,t+.006],.006,.006,[0,0,.8])),palp:Ms(An([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),An([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:Ms(An([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),An([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),An([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),An([l,c],.014,.008,[-.4,-1,0])),lev:An([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:Ms(Ji(u,[s,r],h*.62,40,f(u),1.2),An([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Ms(Ji([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),An([.01,1.409],.006,.007,[1,1.6,.3])),ris:Ji(p,[s,r],h*.42,30,f([.058,r])),dep:Ji([s+.012,r-.034],[s,r],h*.36,24,1.25),depL:Ji([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Ms(An([0,r-.02],.012,.008,[0,3.4,1]),An([0,r-.004],.01,.004,[0,1.3,.6])),oris:(m,_)=>{let v=1-Xs(.012,.03,Math.hypot(m,(_-r)*1.6));return[-m*.3*v,-(_-r)*.18*v,1.6*.001*v*Tl(m,.012)]},mass:Ms(An([.052,r+.004],.01,.014,[1.3,.2,.6]),(m,_)=>{let v=(1-Xs(.01,.022,Math.abs(m)))*Tl(_-r,.007);return[0,-(_-r)*.38*v,-.4*.001*v]}),jaw:(m,_)=>{let v=Xs(r-.002,r-.03,_)*(1-Xs(.045,.07,Math.abs(m)));return[0,-6*.001*v,-1.2*.001*v]}}},u_={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function f_(i,t){let e=1-di(i.mouth*1.6,0,1),n=Math.max(Xs(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(o,a)=>{t[Ki[o]]=a};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",di(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Vo=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function dp(i,t,e){let n=l_[i.id],s=u_[i.id];if(!n)return null;let r=i.n,o=t.attributes.position.array,a=t.attributes.normal.array,l=t.attributes.shade.array,c=t.attributes.si.array,h=t.attributes.mb.array,f=t.attributes.ma.array,u=t.attributes.sway.array,p=[],m=[];for(let C=0;C<r;C++){if(c[C*4]!==5||u[C])continue;let P=Vo(l,C,255,210,200)?0:Vo(l,C,220,211,220)?1:Vo(l,C,255,255,255)?2:Vo(l,C,200,154,154)?3:Vo(l,C,240,232,232)?4:-1;P>=0&&(p.push(C),m.push(P))}let _=p.length;if(!_)return null;let v=(C,P)=>i.lo[P]+o[C*3+P]/65535*(i.hi[P]-i.lo[P]),d=p.map(C=>v(C,0)),g=p.map(C=>v(C,1)),T=p.map(C=>v(C,2)),w=[];for(let C=0;C<_;C++)!m[C]&&T[C]>-.02&&a[p[C]*3+2]>20&&w.push(C);let A=(C,P)=>{let G=0,j=0;for(let $ of w){let q=(d[$]-C)**2+(g[$]-P)**2+4e-6,tt=1/(q*q);G+=tt*T[$],j+=tt}return G/j},y=.004,x=h_(n),E=Zi.map(()=>[]);for(let C=0;C<_;C++){let P=d[C],G=g[C],j=T[C];if(j<-.045||m[C]===4)continue;let $=Xs(-.045,-.01,j),q=null,tt=0;Zi.forEach((J,K)=>{if(!(m[C]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let it of[1,-1]){let at=Xs(-.004,.004,it*P)*$;if(!at)continue;let ot=x[J](it*P,G),dt=ot[0]*it*at*ku[K],ut=ot[1]*at*ku[K];Math.abs(dt)+Math.abs(ut)+Math.abs(ot[2])<2e-5||(q===null&&(q=j>0?(A(P+y,G)-A(P-y,G))/(2*y):0,tt=j>0?(A(P,G+y)-A(P,G-y))/(2*y):0),E[K].push(C,it>0?0:1,dt,ut,ot[2]*at*ku[K]+di(q,-1.5,1.5)*dt+di(tt,-1.5,1.5)*ut))}})}let L=E.map(C=>Float32Array.from(C)),U=new Float32Array(_*3),W=new Float32Array(_*3);p.forEach((C,P)=>{for(let G=0;G<3;G++)U[P*3+G]=h[C*3+G]/127*i.mo,W[P*3+G]=f[C*3+G]/127*i.mo});let R=new e(new Float32Array(r*3),3);R.setUsage(35048),t.setAttribute("mb",R);let D=[];{let C=p[0],P=C;for(let G of p)G>P+40&&(D.push([C*3,(P-C+1)*3]),C=G),P=G;D.push([C*3,(P-C+1)*3])}let O=new Float32Array(Sl),b=new Float32Array(Sl),I=new Float32Array(_*3),z={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),X=Zi.map(C=>(s.g[C]||1)*(C==="palp"?V:1)),N=Zi.map(C=>s.r[C]||0),H=Zi.map(C=>s.lr&&s.lr[C]||[1,1]),k=s.r.close||0,F=Zi.map(C=>s.e&&s.e[C]||0),M=r*7%10,S=0,B=(C,P)=>{I.fill(0);let G=[0,0],j=1-S;for(let tt=0;tt<2;tt++)G[tt]=di(k*j+C[Ki.orb]*.42+C[Ki.palp]*.22-C[Ki.lev]*.15,-.12,1)*(1-P)+P;let $=C[Ki.jaw]*.84;for(let tt=0;tt<_;tt++){let J=d[tt]>0?G[0]:G[1];for(let K=0;K<3;K++)I[tt*3+K]=U[tt*3+K]*J+W[tt*3+K]*$;m[tt]===4&&(I[tt*3+2]=-.0024-.0016*Math.max(0,J))}for(let tt=0;tt<Sl;tt++){let J=C[tt];if(J<.004)continue;let K=L[tt],it=Math.min(1.5,J*H[tt][0]),at=Math.min(1.5,J*H[tt][1]);for(let ot=0;ot<K.length;ot+=5){let dt=K[ot]*3,ut=K[ot+1]?at:it;I[dt]+=K[ot+2]*ut,I[dt+1]+=K[ot+3]*ut,I[dt+2]+=K[ot+4]*ut}}let q=R.array;for(let tt=0;tt<_;tt++){let J=p[tt]*3;q[J]=I[tt*3],q[J+1]=I[tt*3+1],q[J+2]=I[tt*3+2]}R.clearUpdateRanges();for(let[tt,J]of D)R.addUpdateRange(tt,J);R.needsUpdate=!0};return{now:b,count:_,names:Zi,write:B,drive(C,P){for(let j in z)z[j]=di(C[j]||0,0,1);f_(z,O),M+=P,S+=(di(z.ef*1.3+z.joy+z.grit+z.wow,0,1)-S)*(P>0?Math.min(1,P*4):1);let G=1+.07*Math.sin(M*31)*z.ef;for(let j=0;j<Sl;j++){let $=di((O[j]*X[j]+F[j]*z.ef)*1.2*(j===Ki.mass||j===Ki.palp?G:1)+N[j]*(1-.6*S)*(j===Ki.zyg?1-z.ef:1),0,1.4),q=$>b[j];b[j]+=($-b[j])*(P>0?Math.min(1,P*(j===Ki.jaw?22:q?12:4)):1)}B(b,di(C.blink||0,0,1))}}}var Pi=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Pi.push(i+t);var El=Pi.length,_s={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){_s[i+"Shoulder"]="upperChest",_s[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])_s[i+t]=i+e}function d_(i){let t={},e=new Dn;for(let s of Pi){let r=t[s]=new Dn,o=i[s],a=_s[s]?i[_s[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(_s[s]?t[_s[s]]:e).add(r)}let n=hp({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{n.pose(s,r),e.updateMatrixWorld(!0),Pi.forEach((a,l)=>{let c=t[a].matrixWorld.elements,h=i[a],f=l*12;for(let u=0;u<3;u++){let p=c[u],m=c[4+u],_=c[8+u];o[f+u*4]=p,o[f+u*4+1]=m,o[f+u*4+2]=_,o[f+u*4+3]=c[12+u]-(p*h[0]+m*h[1]+_*h[2])}})}}var Gu=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${El*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,pp=Gu+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,p_=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,mp=p_+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,m_=Gu+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",g_="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",x_={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Ae},uSd:{value:null},uSdM:{value:new Ae}},v_=["haru","mio","tou"];function y_(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.si.array,a=i.attributes.sw.array,l=i.attributes.sway.array,c=i.attributes.glow.array,h=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),f=(p,m,_,v)=>h(1-Math.abs(p-m)/(p<m?_:v)),u=t.joints;for(let p=0;p<e;p++){if(l[p]||c[p]>50)continue;let m=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),_=r[p*3+2]/127;["left","right"].forEach((v,d)=>{let g=Pi.indexOf(v+"UpperLeg"),T=g+1,w=0;for(let W=0;W<4;W++)(o[p*4+W]===g||o[p*4+W]===T)&&(w+=a[p*4+W]/255);if(w<.3)return;let A=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),y=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round(v_.includes(t.id)?0:fp(A,m,y)*127);let x=u[v+"UpperLeg"][1],E=u[v+"LowerLeg"][1],L=u[v+"Foot"][1];[W=>f((x-W)/(x-E),.52,.42,.4)*h(_*.9+.45),W=>f((x-W)/(x-E),.6,.28,.34)*h(-_*.9+.35),W=>f((E-W)/(E-L),.27,.22,.42)*h(-_*.8+.5)].forEach((W,R)=>{let D=W(m)*w;D>n[p*4+1]/127&&(n[p*4]=d*4+R,n[p*4+1]=Math.round(Math.min(1,D)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(W(m+.01)-W(m-.01))/.02*w/20))*127))})})}return n}function M_(i,t){let e=t.n,n=new Int8Array(e*2),s=y=>i.attributes[y].array,r=s("position"),o=s("normal"),a=s("si"),l=s("sw"),c=s("shade"),h=s("sway"),f=s("glow"),u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let m=(y,x)=>t.lo[x]+r[y*3+x]/65535*(t.hi[x]-t.lo[x]),_=y=>c[y*3]<<16|c[y*3+1]<<8|c[y*3+2],v=new Uint8Array(e),d=new Map;for(let y=0;y<e;y++){let x=0;for(let R=1;R<4;R++)l[y*4+R]>l[y*4+x]&&(x=R);let E=v[y]=a[y*4+x],L=m(y,1);if(h[y]||f[y]||c[y*3]>250&&c[y*3+1]<216)continue;let U=_(y),W=d.get(U)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(U,W),E===3&&W.chest++,W.y1=Math.max(W.y1,L),L>.3&&L<.5&&W.shin++,L>.3&&(W.y0=Math.min(W.y0,L)),E>5&&E<9&&(W.x1=Math.max(W.x1,Math.abs(m(y,0))))}let g=[...d.entries()].sort((y,x)=>x[1].chest-y[1].chest)[0];if(!g)return n;let T=g[1],w=y=>y>5&&y<9||y>13&&y<17,A=y=>y===10||y===11||y===18||y===19;for(let y=0;y<e;y++){let x=d.get(_(y)),E=v[y];if(!x||h[y]||f[y])continue;let L=m(y,0),U=m(y,1),W=o[y*3+2]/127,R=_(y)===g[0],D=0,O=0;if(w(E)){let b=Math.max(0,Math.min(1,(Math.abs(L)-.17)/(T.x1-.17)));D=(T.x1>.42?Math.sin(Math.PI*b):b)*p.top,O=L>0?1:-1}else if(R&&E<4)D=(.3+.7*u((1.15-U)/.32))*u((1.34-U)/.1)*(1-u(W*2)*u((U-.95)/.08))*p.top;else if(x.y1>.8&&(!R||T.shin>9)&&(A(E)||E===0)&&U>.03){let b=x.shin>9?.1:x.y0;D=(x.shin>9?.55:.25+.75*u((.8-U)/Math.max(.05,.8-b)))*u((.74-U)/.14)*u((U-.08)/.1)*p.leg,O=.5}n[y*2]=Math.round(Math.min(1,D)*127),n[y*2+1]=Math.round(O*127)}return n}var Hu={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function gp(i,t){let e={},n=null;async function s(l,c,h){let f=await fetch(l);if(!f.ok)throw new Error("lite.bin "+f.status);let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),m=p.getUint32(0,!0),_=JSON.parse(new TextDecoder().decode(u.subarray(4,4+m))),v=4+m;for(let d of _){let g=u.slice(v+d.at,v+d.at+d.bin).buffer,T=0,w=(D,O)=>{let b=new D(g,T,O);return T+=b.byteLength,b},A=new fn,y=d.n,x=(D,O,b,I)=>A.setAttribute(D,new tn(O,b,I)),E=w(Uint16Array,d.ni);A.setIndex(new tn(E,1)),x("position",w(Uint16Array,y*3),3,!0),x("uv",w(Uint16Array,y*2),2,!0),x("normal",w(Int8Array,y*3),3,!0);let L=w(Int8Array,y*12);["mb","ma","mh","ms"].forEach((D,O)=>{let b=new Int8Array(y*3);for(let I=0;I<y;I++)for(let z=0;z<3;z++)b[I*3+z]=L[I*12+O*3+z];x(D,b,3,!0)}),x("sway",w(Uint8Array,y),1,!0),x("shade",w(Uint8Array,y*3),3,!0),x("line",w(Uint8Array,y*3),3,!0),x("glow",w(Uint8Array,y),1,!0),x("si",w(Uint8Array,y*4),4,!1),x("sw",w(Uint8Array,y*4),4,!0),A.setAttribute("mu",new tn(y_(A,d),4,!0)),A.setAttribute("fl",new tn(M_(A,d),2,!0));let U=dp(d,A,tn),W=await createImageBitmap(new Blob([u.slice(v+d.at+d.bin,v+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),R=new un(W);R.flipY=!1,R.colorSpace=li,R.anisotropy=4,R.generateMipmaps=!0,R.minFilter=Hi,R.needsUpdate=!0,e[c||d.id]={h:d,g:A,t:R,face:U},n=n||d_(d.joints),h&&h(Object.keys(e).length/_.length)}return _}let r=await s(i,"",t),o=Gu+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,c,h){let f=Object.assign({},l.U,{uK:{value:c},uLn:{value:h}});return new Xe({uniforms:f,vertexShader:o,fragmentShader:a,side:h?We:Ce})},has:l=>!!e[l],add:(l,c)=>s(l,c),drop(l){let c=e[l];c&&(c.g.dispose(),c.t.dispose(),delete e[l])},make(l){let{h:c,g:h,t:f,face:u}=e[l],p=c.id,m=globalThis.LightPeople?globalThis.LightPeople.shaper(p,Pi,_s,c.joints,c.h):null,_=Array.from({length:El*3},()=>new oe),v=new Float32Array(El*12),d=Array.from({length:4},()=>new oe(0,0,0,.112)),g=[new oe,new oe],T=(I,z)=>{let V=Pi.indexOf(I)*12,X=c.joints[I],N=v,H=k=>N[V+k*4]*X[0]+N[V+k*4+1]*X[1]+N[V+k*4+2]*X[2]+N[V+k*4+3];z.x=H(0),z.y=H(1),z.z=H(2)},w=Object.assign({map:{value:f},uB:{value:_},uLo:{value:new rt(...c.lo)},uSz:{value:new rt(...c.hi.map((I,z)=>I-c.lo[z]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new oe},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new oe(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new oe(...Hu[p]||Hu.rina)},uFlk:{value:0},uH:{value:c.h},uBr:{value:new oe},uSoft:{value:c.soft||0},uMir:{value:new rt},uLg:{value:d},uFw:{value:new oe(0,1,0,0)},uFa:{value:new rt},uTo:{value:g}},x_),A=I=>new Xe(Object.assign({uniforms:w},I)),y=new qe,x=new fn;for(let I in h.attributes)x.setAttribute(I,h.attributes[I]);x.setIndex(h.index),x.setDrawRange(0,c.nl);let E=new Be(h,A({vertexShader:pp,fragmentShader:mp,side:Ce})),L=new Be(x,A({vertexShader:m_,fragmentShader:g_,side:We}));for(let I of[E,L])I.frustumCulled=!1,y.add(I);E.renderOrder=1,L.renderOrder=2;let U=new Be(h,A({vertexShader:pp,fragmentShader:mp,side:Ce,defines:{MIR:1},depthWrite:!1,depthFunc:Mr,blending:uc,blendSrc:mc,blendDst:pc,blendSrcAlpha:fc,blendDstAlpha:dc}));U.frustumCulled=!1,U.renderOrder=.5,U.visible=!1,y.add(U);let W=new rt,R=new rt,D=new rt,O=null,b=0;return{id:p,G:y,body:E,mir:U,face:u,h:c.h*(m?globalThis.LightPeople.legs(p,c.joints,c.h):1),bare:c.bare||0,tris:(c.ni+c.nl)/3,line:L,U:w,bone:(I,z)=>{let V=Pi.indexOf(I)*12,X=c.joints[I],N=v,H=k=>(N[V+k*4]*X[0]+N[V+k*4+1]*X[1]+N[V+k*4+2]*X[2]+N[V+k*4+3])*c.h;return(z||new rt).set(H(0),H(1),H(2)).add(w.uAt.value)},set(I,z,V){let X=V.weight;{let S=Hu[p];if(S){let B=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*S[4];w.uFlk.value+=(B-w.uFlk.value)*Math.min(1,(V.dt||0)/S[5])}}n(I,{open:!1,br:(V.br||0)-.3+(X&&X.br||0)},v),m&&m(v);for(let S=0;S<El*3;S++)_[S].fromArray(v,S*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((S,B)=>T(S,d[B])),T("spine",g[0]),T("upperChest",g[1]),w.uAt.value.set(z[0],z[1],z[2]);{let S=V.bb||0,B=V.ex||0;w.uBr.value.set(.009*S,.02*S,.0042*S-.003*B,.0035*S)}if(u?(w.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):w.uMo.value.set((V.blink||0)*c.mo,(V.mouth||0)*c.mo,(V.smile||0)*c.mo,(V.fight||0)*c.mo),X){w.uSm.value.fromArray(X.hair.out[0]),w.uSw.value.fromArray(X.hair.out[1]),w.uCm.value.fromArray(X.cloth.out[0]),w.uCt.value.fromArray(X.cloth.out[1]),X.mu.forEach((S,B)=>w.uMu.value[B].fromArray(S)),w.uFw.value.fromArray(X.flow),w.uFa.value.fromArray(X.flap);return}let N=Math.min(.05,V.dt||0),H=I.pel[1];if(O!=null&&N){let S=(H-O)/N;D.set(0,-(S-b)*.012,0),b+=(S-b)*Math.min(1,N*20)}else D.set(0,0,0);O=H,D.y=Math.max(-.12,Math.min(.12,D.y-b*.05));let k=V.wind||[0,0,0];D.x+=k[0],D.y+=k[1],D.z+=k[2],R.addScaledVector(D.sub(W).multiplyScalar(130).addScaledVector(R,-12),N),W.addScaledVector(R,N),W.length()>.6&&W.setLength(.6),w.uSw.value.copy(W),w.uSm.value.copy(W).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(W.x,W.z),w.uSw.value.y-=.12*Math.hypot(W.x,W.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var M3=Yn(Xo()),_3=Yn(xp()),w3=Yn(vp()),b3=Yn(yp()),A3=Yn(Mp());var _p={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},wp={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},bp={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Ap={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Sp=(i,t)=>{let e={H:t.H};for(let n in Ap[i])e[n]=+(Ap[i][n]*(t[n]||1)).toFixed(4);return e};var __=["taku","sou","kai"],w_=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],b_=i=>__.includes(i)?"m":w_.includes(i)?"f":"";var Tp={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:1,tor:1,arm:1.03,sh:1.08},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},Dl=Object.fromEntries(Object.keys(Tp).map(i=>[i,Sp(b_(i),Tp[i])])),Ep={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},Cp={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Rp={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Pp={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Ip={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Lp={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Sn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Ii=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Vu={taku:{...Sn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Ii(.13,.1,.26)},sou:{...Sn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Ii(.09,.06,.2)},kai:{...Sn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Ii(.13,.1,.24)},nagi:{...Sn,sp:[-.035,.999,.03],ch:[.03,.999,-.03],hd:[.045,.997,0],pdrop:.055,tw:.05,hy:.08,aL:[.24,-.965,-.05],fL:[.03,-.965,.26],aR:[-.25,-.965,-.08],fR:[-.02,-.97,.24],tL:[.095,-.985,.07],sL:[.035,-.99,-.13],dL:[.36,0,.93],eL:[.36,0,.93],tR:[.012,-1,0],sR:[.012,-.998,-.05],dR:[-.14,0,.99],eR:[-.14,0,.99]},ren:{...Sn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Sn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Sn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Sn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Ii(.09,.06,.2)},mio:{...Sn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Ii(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Sn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Ii(.1,.07,.2)},tomo:{...Sn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Ii(.08,.05,.22)},shino:{...Sn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Ii(.05,.03,.16)},ritsu:{...Sn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Ii(.08,.05,.16)},maki:{...Sn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Ii(.14,.11,.26)}},Hr={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Gr=Math.PI*2;var Dp=(i,t)=>i.map((e,n)=>e-t[n]),A_=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Xu=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Bp=240,Bl=44,S_=[.13,.14,.17],T_=[.62,.65,.7];function Np(i,t,e,n,s,r){r&&(s=n,n=S_);let o=r?.64:1,a=r?T_:n,l=r?.16:.55,c=(u,p,m,_)=>i.line(u,p,_||n,(m||1)*o),h=t.dir([1,0,0]),f=(u,p)=>u.map((m,_)=>m+h[_]*p);for(let u of[t.rear,t.front]){let p=t.dir([0,1,0]),m=t.dir([0,0,1]),_=(v,d,g)=>u.map((T,w)=>T+(p[w]*Math.cos(v)+m[w]*Math.sin(v))*d+h[w]*g);for(let v=0;v<Bl;v++){let d=v/Bl*Gr,g=(v+1)/Bl*Gr;c(_(d,t.radius,0),_(g,t.radius,0),1.7),v%2===0&&c(_(d,t.radius-.045,0),_(g+Gr/Bl,t.radius-.045,0),.7,a)}for(let v=0;v<10;v++){let d=t.spin+v/10*Gr,g=v%2?.03:-.03;c(_(d,.02,g),_(d,t.radius-.045,0),l,a)}}for(let[u,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])c(u,p,2.4,s);c(t.seatTop,t.tail.map((u,p)=>(u+t.nose[p])/2),1.6);for(let u of[.045,-.045])c(f(t.bb,u*.7),f(t.rear,u),1.2,s),c(f(t.seatTop,u*.4),f(t.rear,u),1.2,s),c(f(t.headLow,u*.8),f(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),c(t.headTop,t.stem,1.8),c(t.barL,t.barR,1.7);for(let u of["L","R"])c(t["bar"+u],t["hood"+u],1.9),c(t["hood"+u],t["lever"+u],1.9),c(t["lever"+u],t["drop1"+u],1.2),c(t["drop1"+u],t["drop2"+u],1.7),c(t.stem,t["pad"+u],.9),c(t["pad"+u],t["aero"+u],1.3),c(t["aero"+u],t["tip"+u],1.3);{let u=Xu(Dp(t.armL,t.armR)),p=Xu(A_(h,u)),m=.082,_=f(t.bb,-.05);for(let v=0;v<16;v++){let d=g=>_.map((T,w)=>{let A=Xu(Dp(u,h.map(y=>y*u.reduce((x,E,L)=>x+E*h[L],0))));return T+(A[w]*Math.cos(g)+p[w]*Math.sin(g))*m});c(d(v/16*Gr),d((v+1)/16*Gr),1)}c(_,f(t.rear,-.05),.6)}for(let u of["L","R"])c(t["bb"+u],t["arm"+u],2),c(t["arm"+u],t["pedal"+u],2.2);c(t.bbL,t.bbR,1.6)}var Nl=Math.PI/180,E_=(i,t,e)=>Math.max(t,Math.min(e,i)),Tn=(i,t,e)=>i+(t-i)*e,C_=i=>(i=E_(i,0,1),i*i*(3-2*i)),Wo=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Wu=i=>[0,Math.cos(i*Nl),Math.sin(i*Nl)];function zp(i,t){let e=C_((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Wu(Tn(3,9,e)),ch:Wu(Tn(1,7,e)),hd:Wu(Tn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Nl),Math.sin(a*Nl)],r={L:[Tn(24,74,e),Tn(30,86,e)],R:[Tn(6,-24,e),Tn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[l,c]=r[o],h=s(a,l-c+72-20*e);n["t"+o]=Wo(s(a,l)),n["s"+o]=Wo(s(a,l-c)),n["d"+o]=n["e"+o]=Wo(h),n["p"+o]=0,n["y"+o]=0;let f=Math.sin(t*9+a)*.06*(1-e);n["a"+o]=Wo([a*Tn(.85,.42,e),Tn(.12,-.75,e)+f,a>0?Tn(0,-.5,e):Tn(.1,.6,e)]),n["f"+o]=Wo([a*Tn(.7,.05,e),Tn(.3,-.05,e),Tn(.35,.9,e)]),n["g"+o]=0}return n}var Ws=ji.scooter,Fp=Ws.half[1],Up=Math.PI/180,Yu=i=>[0,Math.cos(i*Up),Math.sin(i*Up)];function Op(i,t,e){let{L:n}=i,s=1/t,r=[Ws.seat[0]*s,(Ws.seat[1]+Fp)*s,Ws.seat[2]*s],o=i.clamp((e.v||0)/8,0,1),a={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Yu(9+4*o),ch:Yu(16+5*o),hd:Yu(3+2*o)};for(let[l,c]of[["L",1],["R",-1]]){let h=[c*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[f,u]=i.reach(i.hip(a,c),h,n.thigh,n.shin,[c*.1,1,.9]),p=i.norm([c*.12,.02,1]);a["t"+l]=f,a["s"+l]=u,a["d"+l]=a["e"+l]=p,a["p"+l]=0,a["y"+l]=c*.12;let m=[c*Ws.hands[0]*s-r[0],(Ws.hands[1]+Fp)*s-r[1],Ws.hands[2]*s-r[2]];[a["a"+l],a["f"+l]]=i.arm(a,c,m,[c*.7,-1,-.2])}return a.lo=-r[1],i.place(a,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var c3=Math.PI*2,kp=(i,t,e)=>i+(t-i)*e,Gp=(i,t,e)=>Math.max(t,Math.min(e,i)),zl=i=>(i=Gp(i,0,1),i*i*(3-2*i)),R_={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9}},P_={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Hp=["squint","knit","brow","sad","smile","shrug","tire"];function Vp(i,t){let e={...P_,...R_[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Hp.map(v=>[v,0]))},o=0,a=0,l=1,c=1.5,h=-1,f=0,u=0,p=0,m=0,_=4;return r.step=(v,d,g,T=0)=>{if(d=d||{},(l-=v)<0){let L=s()<.45,U=e.wide*(1-.8*T);o=L?0:(s()-.5)*1*U,a=L?0:(s()-.55)*.35*U,l=e.look*(.35+1.3*s()),Math.abs(o-r.x)>.3&&s()<.6&&h<0&&(h=0)}let w=g?g[0]:o,A=g?g[1]:a,y=1-Math.exp(-v/.035),x=1-Math.exp(-v/.32);r.x+=(w-r.x)*y,r.y+=(A-r.y)*y,r.hx+=(w*.55-r.hx)*x,r.hy+=(A*.5-r.hy)*x,h<0&&(c-=v)<0&&(h=0,f=s()<.18?1:0,c=e.blink*(.4+1.2*s())),h>=0&&(h+=v,r.blink=h<.07?zl(h/.07):h<.1?1:1-zl((h-.1)/.15),h>.27&&(r.blink=0,h=f?-0:-1,f&&(f=0,h=0))),(_-=v)<0&&(m=s()<.5?0:.35+.5*s(),_=3+4*s()),p+=(m-p)*(1-Math.exp(-v/.7));for(let L of Hp){let U=L==="squint"||L==="shrug"?.12:L==="smile"||L==="sad"?e.late:.3;r.f[L]+=((d[L]||0)-r.f[L])*(1-Math.exp(-v/U))}u=(u+v*kp(e.breath,38,r.f.tire)/60)%1;let E=u<.4?zl(u/.4):1-zl((u-.4)/.5);return r.breath=(E-.45)*kp(1,1.8,r.f.tire),r.wake+=v,r.smile=Gp(e.smile+.35*p+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Xp={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#a8714a",shine:"#cda98c"}},I_={bare:{lip:["#dd9284",.24],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},L_={},Wp=i=>!!Xp[i]&&!Ge,Yo=i=>new rt(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),qu=([i,t])=>{let e=Yo(i);return new oe(e.x,e.y,e.z,t)};function ju(i,t,e){let n={...I_[e],...(L_[t]||{})[e]||{}};i.uLipC.value.copy(qu(n.lip)),i.uChk.value.copy(qu(n.cheek)),i.uLid.value.copy(qu(n.lid))}var Qu={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},D_={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]}};function Ju(i,t,e){let n=Qu[e]||D_[t]||Qu.base,s=Yo(n.tone),r=Yo(Qu.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,0)}var Yp=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,B_=`${Fr}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead;uniform vec3 uSkin;uniform vec4 uMark, uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB;varying float vAct,vGw;${Yp}
void main(){vec4 t=texture2D(map,vU);if(t.a<.5)discard;if(vGw>.2&&vGw<.3)discard;vec3 b=t.rgb,n=normalize(vN),v=normalize(cameraPosition-vP),m=normalize(vB);if(!gl_FrontFacing&&dot(n,v)<0.){n=-n;}
float skin=step(distance(vS,vec3(.941,.690,.643)),.03),hair=step(abs(vS.b-.353),.004)*step(vGw,.02),eye=step(.04,vGw)*step(vGw,.15),head=step(.02,vGw)*step(vGw,.04)*skin;
if(hair>.5&&nape(vU.x*uTuft,vH))discard;
float d=dot(n,uSun),sh=shadow(vP,n),nv=max(0.,dot(n,v)),up=n.y*.5+.5;
// \u5149\u306E\u5F37\u3055\uFF1A\u307E\u308F\u308A\u306E\u5149\uFF0B\u65E5\u306A\u305F\u3002\u8272\u306E\u6BB5\u306F\u3001\u4E0B\u306E lit \u3060\u3051\u3067\u6C7A\u3081\u308B
vec3 amb=mix(uGndC,uSkyC,mix(.62,up,.45)),lamp=vec3(0.);float ln=0.;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q),a=uLamp[i].w/(1.+r*r*.09),k=dot(n,q/r);lamp+=uLampC*a*(.45+.55*smoothstep(-.05,.1,k));}
float lit=mix(mix(smoothstep(-.02,.05,d+.02),smoothstep(-.12,.10,d),skin),smoothstep(-.42,-.28,d),head)*sh;
vec3 tint=vec3(.76,.79,.90);
if(hair>.5){float j=nz(vU.x*80.)*.6+nz(vU.x*223.+3.)*.4,dn=smoothstep(.75,-.25,m.y);b=mix(b,uTip,vS.r*(.35+.6*j));b*=.98+.06*j;
 float cl=nz(vU.x*64.+2.)*.65+nz(vU.x*167.+9.)*.35;b*=mix(vec3(1.),vec3(.66,.62,.72),smoothstep(.02,-.02,cl-.30-.20*dn)*.55);b*=mix(vec3(1.),vec3(.62,.58,.68),max(vS.g,smoothstep(.15,-.45,m.y)*.8));
 b+=vec3(.075,.07,.085)*smoothstep(-.1,.75,m.y+(j-.5)*.12);
 // \u5149\u306E\u8F2A\uFF1A\u6BDB\u675F\u3054\u3068\u306B\u3001\u4E0A\u4E0B\u304C\u3068\u304C\u3063\u305F\u77ED\u3044\u5149\u3092\u3001\u540C\u3058\u9AD8\u3055\u306B\u306A\u3089\u3079\u308B
 float u=vU.x*uTuft,hi=0.;for(int k=0;k<2;k++){float q=u*(k==0?1.:2.7)+float(k)*.37,f=fract(q),r=h1(floor(q)+float(k)*17.),w=1.-abs(f*2.-1.),y=m.y-.50-(r-.5)*.10,g=(k==0?.115:.06)*(.35+.65*r)*w,aa=max(fwidth(y),.004);hi=max(hi,smoothstep(aa,-aa,abs(y)-g)*step(.22,r)*(k==0?1.:.7));}
 b=mix(b,uShine,hi*smoothstep(.25,.6,nv)*.42*(1.-vS.g));float sn=nz(vU.x*90.+4.),fw=fwidth(sn);b*=1.-.30*smoothstep(1.4,.4,abs(sn-.5)/max(fw,1e-5))*step(fw,.12);tint=vec3(.70,.67,.80);}
if(skin>.5){tint=vec3(.90,.70,.68);
 // \u306F\u3060\uFF1A\u8272\u3042\u3044\uFF08uSkin\uFF09\u3001\u65E5\u3084\u3051\uFF08\u3044\u3064\u3082\u306E\u904B\u52D5\u7740\u304B\u3089\u51FA\u3066\u3044\u308B\u6240\u3060\u3051\uFF09\u3001\u305D\u3070\u304B\u3059\u3001\u8D64\u307F
 vec3 q0=vec3(0.,1.38627,-.02471)+(vH-vec3(0.,1.38627,-.02471))*uHead;float ax=abs(q0.x),out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);
 if(head>.5&&uMark.y>0.&&vB.z>0.){vec2 g=vec2(vH.x+vH.y*.31,vH.y-vH.x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((abs(vH.x)-.026)/.024,2.)-pow((vH.y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}if(head>.5&&vB.z>-.2){vec2 q=vec2(abs(vH.x)-.047,vH.y-uAtF.w);float bl=exp(-dot(q/vec2(.0145,.0080),q/vec2(.0145,.0080)));b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z)));
  float ly=vH.y-uAtF.x+vH.x*vH.x*-6.,lx=vH.x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r)*step(.3,b.g);b=mix(b,b*uLipC.rgb*1.12,lp*uLipC.a);b+=vec3(.10)*uLipC.a*exp(-pow(vH.x/.0032,2.)-pow((ly+.0030)/.0009,2.));
  vec2 e=vec2((abs(vH.x)-uAtF.z-.002)/.0225,(vH.y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*smoothstep(1.,.2,dot(e,e)));}}
vec3 L=amb+uSunC*.82+lamp,D=amb*.96+uSunC*.46+lamp*.9;vec3 c=b*mix(D*tint,L,lit);
if(skin>.5)c+=b*vec3(.10,.0,-.02)*exp(-pow((d+(head>.5?.35:-.01))*9.,2.))*sh;
// \u3075\u3061\u306E\u5149\u3002\u65E5\u306E\u5074\u306F\u660E\u308B\u304F\u3001\u304B\u3052\u306E\u5074\u306F\u3046\u3059\u304F
float fr=1.-nv,rim=smoothstep(.66,.74,fr)*smoothstep(-.25,.35,dot(n,uSun))*sh;c+=(uSunC*.42+uSkyC*.10)*(b*.6+.25)*rim*(1.-eye)*(1.-.5*head);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5){float lid=step(.1,vGw)*smoothstep(uAtF.w*0.+1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.46,.42,.50),lid*step(b.r,.8)*.75)*mix(vec3(1.),L,.55);}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function qp(i,t,e,n,s){let r=Xp[i],o={uTuft:{value:r.tuft||60},uHead:{value:s},uSkin:{value:new rt(1,1,1)},uMark:{value:new oe},uTip:{value:Yo(r.tip)},uShine:{value:Yo(r.shine)},uGaze:{value:new rt},uFace:{value:new oe},uLipC:{value:new oe},uChk:{value:new oe},uLid:{value:new oe},uAtF:{value:new oe(r.lipY,r.mouthW,r.eyeX,r.cheekY)}};ju(o,i,"bare"),Ju(o,i);let a=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=h=>h.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",a+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new Xe({uniforms:Object.assign({},t.uniforms,Ie,e,o),side:Ce,fragmentShader:B_,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];varying vec3 vH,vB;varying float vAct,vGw;`+l(t.vertexShader).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}function Qp(i,t,e){let n=i.material,s=new Be(i.geometry,new Xe({side:We,uniforms:Object.assign({},n.uniforms,Ie,t,{uPx:{value:6e-4},uTuft:{value:60}}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+n.vertexShader.replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute"),fragmentShader:`${Fr}${Yp}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;gl_FragColor=vec4(fogged(vL*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return s.frustumCulled=!1,s}var Kp=window.LightJoints,Ku=window.LightGait,Vr=window.LightStride,N_=window.LightStand,Fl=window.LightWeight,Ys=window.LightPeople,Zp=window.TriCore,pi=window.TriBike,qo=window.TriSwim,jo=window.TriBody,Zn=window.TriMuscle,z_={..._p,...Pp},F_={...wp,...Ip},U_={...bp,...Lp},{clamp:mi,mix:kl,ss:Zu,soft:D3,sub:Qo,add:$u,len:Ul,reach:O_}=Zp,k_={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Rp},jp=[["L","left",1],["R","right",-1]],tf=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],o=t[s];n[s]=r==null?o:typeof o=="number"?kl(r,o,e):o.map((a,l)=>kl(r[l],a,e))}return n};Ys.TABLE.asa=Ys.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Dl)Ys.TABLE[i]={body:{...Dl[i]},...Cp[i]},jo.MADE[i]=Ep[i];var ef=i=>Object.assign({},Ys.get(i,"body"),jo.BASE,jo.MADE[i]);function Jp(i,t){let e=Object.assign(ef(i),t||{});return Object.assign(Ys.TABLE[i].body,e,jo.girths(e)),jo.body(e)}async function $p(i){let t=await gp(i),e={};for(let n of t.ids)e[n]=Jp(n);return{ids:t.ids,body:n=>e[n],flesh:ef,shape:(n,s)=>e[n]=Jp(n,s),make:n=>W_(t,n,e[n])}}var H_=(i,t,e,n,s)=>{if(!Vu[i])return N_.joints(i==="asa"?"rina":i,t,e,n);let r=Ys.sway(Vu[i],i,n),o=Object.assign({},r,{ch:[r.ch[0],r.ch[1],r.ch[2]-.012*e],br:.25*e});if(s){let a=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[r.ch[0]-.012*a,r.ch[1],r.ch[2]-.016*s.breath+.05*l],o.sp=[r.sp[0]+.01*a,r.sp[1],r.sp[2]],o.pdrop=r.pdrop*(1+.25*a),o.hy=r.hy+s.hx,o.hd=[r.hd[0]+.012*a+.03*s.hx,r.hd[1],r.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let c of["aL","aR","fL","fR"])o[c]=[r[c][0]*(1+.05*s.breath-.35*l),r[c][1],r[c][2]+.012*a+(c[0]==="f"?.12:.05)*l]}return Kp.joints({q:o,yaw:t,bank:0},[0,0,0])},G_=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,V_=`${Fr}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ge?"":`{${G_}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Ol=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],X_=i=>{i=mi(i,2,6.5);let t=0;for(;t<Ol.length-2&&i>Ol[t+1][0];)t++;let[e,n]=Ol[t],[s,r]=Ol[t+1];return Math.min(1,kl(n,r,(i-e)/(s-e))/Vr.stepLen(i))};function W_(i,t,e){let n=i.make(t),s=n.h,r=new qe,o=new Float32Array(Zn.N*2),a={uInk:{value:new he(1,1,1)},uBg:Ie.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new he(1,.36,.12)},uAct:{value:o}},l=ef(t),c=n.body.geometry.toNonIndexed(),h=c.attributes.position,f=h.count,u=c.attributes.si.array,p=c.attributes.sw.array,m=c.attributes.normal.array,_=c.attributes.mu.array,v=n.U.uLo.value,d=n.U.uSz.value,g=new Float32Array(f*3);for(let P=0;P<f;P++){let G=0;for(let it=1;it<4;it++)p[P*4+it]>p[P*4+G]&&(G=it);let j=v.x+h.getX(P)*d.x,$=v.y+h.getY(P)*d.y,q=v.z+h.getZ(P)*d.z,tt=c.attributes.sway.array[P]>0,[J,K]=tt?[0,0]:Zn.where(j,$,q,m[P*3+2]/127,m[P*3+1]/127,Pi[u[P*4+G]]);g[P*3]=P%3,g[P*3+1]=J+(j<0?Zn.N:0),g[P*3+2]=K,J===8&&K>0&&(_[P*4]=(j>0?0:4)+3,_[P*4+1]=Math.round(K*127))}c.setAttribute("cm",new tn(g,3)),c.deleteAttribute("line");let T=n.body.material,w=Wp(t)?qp(t,T,a,Zn.N*2,Hr[t]||.9):null,A=w?w.mat:new Xe({uniforms:Object.assign({},T.uniforms,Ie,a),side:Ce,fragmentShader:V_,vertexShader:`attribute vec3 cm;uniform float uAct[${Zn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+T.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Hr[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Hr[t]?".036":".055")+",q.z)*step("+(Hr[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),y=new Be(c,A);y.frustumCulled=!1,r.add(y),w&&r.add(Qp(n.line,{},Hr[t]||.9));let x=w?Vp(t,t.charCodeAt(0)+t.length):null,E={color:new he(1,1,1)},L=new zr(Bp);r.add(L.mesh),L.mesh.visible=!1;let U=new he,W=Ku.create({},s),R=Vr.create(z_[t]||{},s),D=Fl.create(k_[t],Ys.get(t,"wear")),O=Zn.create(),b=pi.create(F_[t],s),I=qo.create(U_[t],s),z=R.st.len||1;Vr.stand(R,0),Vr.go(R);let V=0,X=2,N="",H=0,k={k:0},F=new rt,M=P=>n.bone(P,F).toArray(),S=(P,G,j)=>Kp.joints({q:P,yaw:G,lo:P.lo,bank:-(j||0)},[0,0,0]),B=Dl[t]?3:2;function C(P,G,j,$){let q=$u(G,P.hiL.map((K,it)=>(K+P.hiR[it])/2*s)),tt={dt:0,bb:j.bb,wind:j.wind,lid:j.lid,blink:j.blink,smile:j.smile},J=G;for(let K=0,it=$?B:1;K<it;K++){n.set(P,J,tt);let at=M("leftUpperLeg"),ot=M("rightUpperLeg");if(J=J.map((dt,ut)=>dt+q[ut]-(at[ut]+ot[ut])/2),$)for(let[dt,ut]of jp){let yt=M(ut+"UpperArm"),It=M(ut+"LowerArm"),Lt=M(ut+"Hand"),et=q.map((fe,Yt)=>fe-(at[Yt]+ot[Yt])/2),bt=$u(yt,et),Tt=Qo(P["el"+dt],P["sh"+dt]),[Gt,vt]=O_(bt,$[dt],Ul(Qo(It,yt)),Ul(Qo(Lt,It)),Tt);P["el"+dt]=$u(P["sh"+dt],Gt,.25),P["fd"+dt]=vt}}return n.set(P,J,j),J}{let P=[0,1].map(G=>{let j=pi.create({},s);for(let it=0;it<90;it++)pi.step(j,{v:9,lean:G},.05);let $=pi.body(j,pi.pose(j),{unit:1,at:[0,0,0]});C($,[0,0,0],{dt:0});let q=M("leftUpperArm"),tt=M("rightUpperArm"),J=M("leftLowerArm"),K=M("leftHand");return{sh:[(q[0]-tt[0])/2/s,((q[1]+tt[1])/2-pi.GEOM.bb)/s,(q[2]+tt[2])/2/s],ua:Ul(Qo(J,q))/s,fa:Ul(Qo(K,J))/s}});pi.tune(b,P[0].sh,P[1].sh,P[0].ua,P[0].fa)}return{id:t,root:r,look:a,bikeMat:E,dressy:!!w,makeup:P=>w&&ju(w.U,t,P),skin:P=>w&&Ju(w.U,t,P),body:e,act:O.act,bike:b,run:R,get hit(){return N},get stroke(){return I.ph},head:()=>n.bone("head"),bone:P=>n.bone(P),set(P,G,j){N="";let $=P.yaw,q=Math.sin($),tt=Math.cos($),J=[P.x,P.y,P.z];V+=((P.air?1:0)-V)*(1-Math.exp(-j/.07)),(X-=j)<-.14&&(X=2+Math.random()*3);let K={dt:j,wind:[0,0,0],blink:X<0?1:0,lid:X<0?1:0,smile:P.joy?.7:.15,mouth:0,ef:0};if(L.mesh.visible=P.mode==="bike",x){let it=null;if(P.look){let It=n.bone("head",F),Lt=P.look[0]-It.x,et=P.look[1]-It.y-.06,bt=P.look[2]-It.z,Tt=Math.atan2(Lt*Math.cos($)-bt*Math.sin($),Lt*Math.sin($)+bt*Math.cos($));it=[mi(Tt,-.95,.95),mi(Math.atan2(et,Math.hypot(Lt,bt)),-.4,.4)]}let at=x.step(j,P.feel,it,P.v>.5?1:0),ot=at.f,dt=w.U;K.blink=K.lid=Math.max(at.blink,.42*ot.squint),K.smile=Math.max(at.smile,P.joy?.85:0),K.bb=at.breath*1.1;let ut=mi((at.x-at.hx)*1.5,-1,1),yt=mi((at.y-at.hy)*2.4,-1,1);dt.uGaze.value.set(.0046*ut,.003*yt,-.007*mi(K.blink*2-1,0,1)),dt.uFace.value.set(ot.brow-.35*ot.squint+.06*at.breath,ot.knit+.3*ot.squint,ot.squint+.5*K.smile,ot.sad)}if(P.ride&&P.ride.kind==="scooter")K.wind=[-q*P.v*.035,.012*P.v,-tt*P.v*.035],C(Op(Zp,s,P),J,K,P.ride.hands),Zn.rest(O,j);else if(P.mode==="bike"){let it=Math.tan(mi(P.tilt||0,-1,1)),at=!P.coast&&!P.air&&!P.dash&&it>(k.k>.5?.04:.08)&&P.v<9&&P.v>.8?1:0;k.k=at,pi.step(b,{v:P.v,lean:P.dash?1:0,stand:at,coast:P.coast,air:P.air},j);let ot=pi.pose(b),dt={yaw:$,bank:P.bank||0,slope:it},ut=pi.body(b,ot,{unit:1,at:[0,0,0],...dt}),yt=pi.parts(b,{at:J,...dt});K.wind=[-q*P.v*.035,.012*P.v,-tt*P.v*.035],C(ut,J,K,{L:yt.wristL,R:yt.wristR}),Zn.rest(O,j);let It=E.color.getRGB(U,on).toArray(),Lt=a.uInk.value.toArray();L.begin(),Np(L,yt,0,It,Lt.map((et,bt)=>kl(et,It[bt],.45)),!Ge),L.end()}else if(P.mode==="swim"){let it=Math.sin(G*1.7)*.05;P.dash&&!I.one&&I.push<.6&&qo.pull(I),qo.step(I,{v:P.v,under:P.surf?0:1,push:P.dash?1:mi(P.v/3.4,0,.85)},j);let at=Zu(I.sp),ot=qo.body(I,qo.pose(I,{}),{unit:1,at:[0,0,0],yaw:$,pitch:P.pitch||0,bank:P.bank||0});I.hit&&P.surf&&(N=I.hit),K.wind=[-q*P.v*.05+tt*it,.07*(1-at)-(P.vy||0)*.05,-tt*P.v*.05-q*it],C(ot,J,K),Zn.rest(O,j)}else{let it=P.v,at=Zu((it-1.9)/.9),ot=j?(it-H)/j:0;H=it,Ku.step(W,Math.min(it,2.4),j,P.slope||0),R.st.len=z*X_(Math.max(it,2.2)),Vr.step(R,{v:Math.max(it,2.2),a:mi(P.acc==null?ot:P.acc,-5,5),slope:P.slope||0},j),!P.air&&it>.4&&(N=it>2.2?R.hit:W.hit);let dt=at<1?S(Ku.pose(W,Math.sin(G*1.7)*.4),$):null;if(at>0){let It=Vr.pose(R,{dig:mi((it-4.5)/3.5,0,.55)});P.air&&(R.load=0),Fl.body(D,R,It,j);let Lt=S(It,$,P.bank);dt=dt?tf(dt,Lt,at):Lt}let ut=mi(1-it/.5,0,1);ut>0&&(dt=tf(dt,H_(t,$,Math.sin(G*1.7),G,x),ut)),V>.01&&(dt=tf(dt,S(zp(P.vy||0,G),$),Zu(V))),P.air||at<=0?Zn.rest(O,j):Zn.step(O,R,j,{acc:P.acc||0,slope:P.slope||0});let yt=R.v;R.v=it/s,Fl.soft(D,R,dt,$,j),R.v=yt,jp.forEach(([It],Lt)=>{let et=O.act[It],bt=D.mu,Tt=Fl.P.bulge;bt[Lt*4][0]=Tt[0]*et[1]*l.muL,bt[Lt*4+1][0]=Tt[1]*et[2]*l.muL,bt[Lt*4+2][0]=Tt[2]*et[3]*l.muL,bt[Lt*4+3][0]=.006*et[8]*l.muU}),K.weight=D,n.set(dt,J,K)}this.lid=K.lid,o.set(O.act.L,0),o.set(O.act.R,Zn.N)}}}var ws=(i,t,e)=>Math.max(t,Math.min(e,i));function Xr(i,t,e,n,s,r){let o=Math.round((e-i)/s)+1,a=Math.round((n-t)/s)+1,l=new Float32Array(o*a);for(let f=0;f<a;f++)for(let u=0;u<o;u++)l[f*o+u]=r(i+u*s,t+f*s);let c=(f,u)=>{let p=ws((f-i)/s,0,o-1.001),m=ws((u-t)/s,0,a-1.001),_=p|0,v=m|0,d=p-_,g=m-v,T=v*o+_,w=l[T],A=l[T+1],y=l[T+o],x=l[T+o+1];return d+g<1?w+(A-w)*d+(y-w)*g:x+(y-x)*(1-d)+(A-x)*(1-g)},h={x0:i,z0:t,step:s,nx:o,nz:a,h:l,at:c};return c.field=h,h}function Wr(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,a,l,c)=>{let h=t.seen=(t.seen||0)+1;for(let f=Math.floor((o-l)/8);f<=Math.floor((o+l)/8);f++)for(let u=Math.floor((a-l)/8);u<=Math.floor((a+l)/8);u++)for(let p of t.grid.get(f+","+u)||[])p.seen!==h&&(p.seen=h,c(p))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let l=Math.floor((o.x-a)/8);l<=Math.floor((o.x+a)/8);l++)for(let c=Math.floor((o.z-a)/8);c<=Math.floor((o.z+a)/8);c++){let h=l+","+c;t.grid.has(h)||t.grid.set(h,[]),t.grid.get(h).push(o)}return t.solids.push(o),o};let n=(o,a,l)=>{let c=a-o.x,h=l-o.z;return[c*o.c-h*o.s,c*o.s+h*o.c]},s=(o,a,l)=>[o.x+a*o.c+l*o.s,o.z-a*o.s+l*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*ws((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,l,c)=>{let h=t.at(o,a),f=null;return e(o,a,.1,u=>{let p;if(u.r){if(Math.hypot(o-u.x,a-u.z)>u.r)return;p=u.y1}else{let[m,_]=n(u,o,a);if(Math.abs(m)>u.hx||Math.abs(_)>u.hz)return;p=r(u,_)}p>h&&p<=l+(c??.42)&&(h=p,f=u)}),t.on=f,h},t.push=(o,a,l,c)=>{let h=null,f=o.y+(c??.42),u=o.y+l;for(let p=0;p<2;p++)e(o.x,o.z,a+.1,m=>{if(m.r){if(m.y1<=f||m.y0>=u)return;let E=o.x-m.x,L=o.z-m.z,U=Math.hypot(E,L)||1e-4,W=m.r+a-U;W>0&&(o.x+=E/U*W,o.z+=L/U*W,h=[E/U,L/U]);return}let[_,v]=n(m,o.x,o.z);if(r(m,v)<=f||m.y0>=u)return;let d=ws(_,-m.hx,m.hx),g=ws(v,-m.hz,m.hz),T=_-d,w=v-g,A=Math.hypot(T,w);if(A>=a)return;if(A<1e-5){let E=m.hx-Math.abs(_),L=m.hz-Math.abs(v);E<L?(T=Math.sign(_)||1,w=0,A=-E):(T=0,w=Math.sign(v)||1,A=-L)}else T/=A,w/=A;let[y,x]=s(m,_+T*(a-A),v+w*(a-A));o.x=y,o.z=x,h=[T*m.c+w*m.s,-T*m.s+w*m.c]});return h},t.clear=(o,a)=>{for(let c=2;c<=18;c++){let h=c/18,f=o[0]+(a[0]-o[0])*h,u=o[1]+(a[1]-o[1])*h,p=o[2]+(a[2]-o[2])*h,m=u<t.at(f,p)+.2;if(m||e(f,p,.25,_=>{if(!(_.thin||m)&&!(u<_.y0||u>_.y1+Math.max(0,_.slope||0)))if(_.r)Math.hypot(f-_.x,p-_.z)<_.r+.2&&(m=!0);else{let[v,d]=n(_,f,p);Math.abs(v)<_.hx+.2&&Math.abs(d)<_.hz+.2&&(m=!0)}}),m)return Math.max(.12,(c-1.4)/18)}return 1},t.box=(o,a,l,c,h,f,u,p)=>{let m=(u||0)/2,_=Object.assign({hx:c,hy:h,hz:f,c:[o,a+h,l],rot:[0,Math.sin(m),0,Math.cos(m)],fric:.5,bounce:.1,R:Math.hypot(c,h,f)},p);return _.mass==null&&(_.mass=_.cone?3.2*c*c*h/.0144:c*h*f*8*24),_.home={c:_.c.slice(),rot:_.rot.slice()},t.props.push(_),_},t.ball=(o,a,l,c,h)=>{let f=Object.assign({r:c,c:[o,a+c,l],rot:[0,0,0,1],fric:.7,bounce:.6,R:c},h);return f.mass==null&&(f.mass=4*Math.PI*c*c*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,l,c,h]=o.rot;return[[1-2*(l*l+c*c),2*(a*l+c*h),2*(a*c-l*h)],[2*(a*l-c*h),1-2*(a*a+c*c),2*(l*c+a*h)],[2*(a*c+l*h),2*(l*c-a*h),1-2*(a*a+l*l)],o.c]},t}function tm(i,t){let e=i.length,n=i[0].length,s=[],r=(h,f,u,p,m)=>.5*(2*f+(u-h)*m+(2*h-5*f+4*u-p)*m*m+(3*f-h-3*u+p)*m*m*m),o=h=>t?i[(h+e)%e]:i[ws(h,0,e-1)],a=0;for(let h=0;h<(t?e:e-1);h++)for(let f=0;f<16;f++){let u=[];for(let p=0;p<n;p++)u.push(r(o(h-1)[p],o(h)[p],o(h+1)[p],o(h+2)[p],f/16));s.push(u)}return s.push(o(t?0:e-1).slice()),s.forEach((h,f)=>{f&&(a+=Math.hypot(h[0]-s[f-1][0],h[1]-s[f-1][1])),h.s=a}),{S:s,L:a,at:h=>{h=ws(h,0,a);let f=0,u=s.length-1;for(;u-f>1;){let _=f+u>>1;s[_].s<=h?f=_:u=_}let p=(h-s[f].s)/(s[u].s-s[f].s||1),m=s[f].map((_,v)=>_+(s[u][v]-_)*p);return m.yaw=Math.atan2(s[u][0]-s[f][0],s[u][1]-s[f][1]),m},near:(h,f)=>{let u=1e9,p=0,m=null;for(let _=1;_<s.length;_++){let v=s[_-1],d=s[_],g=d[0]-v[0],T=d[1]-v[1],w=g*g+T*T||1,A=ws(((h-v[0])*g+(f-v[1])*T)/w,0,1),y=(h-v[0]-g*A)**2+(f-v[1]-T*A)**2;y<u&&(u=y,p=v.s+(d.s-v.s)*A,m=v.map((x,E)=>x+(d[E]-x)*A))}return{d:Math.sqrt(u),s:p,p:m}}}}var nf=8,Jo=26,En=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Hl(i,t,e){e=e||[];let n=new Map;i.forEach((u,p)=>{u.P=tm(u.pts),u.P.S.forEach(m=>{m[2]=u.h?u.h(m[0],m[1]):t(m[0],m[1])});for(let m=1;m<u.P.S.length;m++){let _=u.P.S[m-1],v=u.P.S[m],d=g=>Math.floor(g/nf);for(let g=d(Math.min(_[0],v[0])-Jo);g<=d(Math.max(_[0],v[0])+Jo);g++)for(let T=d(Math.min(_[1],v[1])-Jo);T<=d(Math.max(_[1],v[1])+Jo);T++){let w=g*4096+T;n.has(w)||n.set(w,[]),n.get(w).push(p,m)}}});for(let u of e)u.h==null&&(u.h=t(u.x,u.z));let s=(u,p,m)=>u.r?Math.max(0,Math.hypot(p-u.x,m-u.z)-u.r):Math.hypot(Math.max(0,Math.abs(p-u.x)-u.hx),Math.max(0,Math.abs(m-u.z)-u.hz));function r(u,p){let m=n.get(Math.floor(u/nf)*4096+Math.floor(p/nf)),_=new Map;if(!m)return[];for(let v=0;v<m.length;v+=2){let d=i[m[v]].P.S,g=d[m[v+1]-1],T=d[m[v+1]],w=T[0]-g[0],A=T[1]-g[1],y=w*w+A*A||1,x=Math.max(0,Math.min(1,((u-g[0])*w+(p-g[1])*A)/y)),E=Math.hypot(u-g[0]-w*x,p-g[1]-A*x),L=_.get(m[v]);(!L||E<L.d)&&_.set(m[v],{r:i[m[v]],d:E,s:g.s+(T.s-g.s)*x,h:g[2]+(T[2]-g[2])*x})}return[..._.values()]}function o(u,p){let m={d:99,r:null};for(let _ of r(u,p))_.d-_.r.w<m.d&&(m={d:_.d-_.r.w,r:_.r,s:_.s,h:_.h});return m}function a(u,p,m,_,v){let d=0,g=0,T=99,w=(A,y)=>{let x=1/(A+.5)**3;d+=x,g+=x*y,T=Math.min(T,A)};for(let A of r(u,p))w(Math.max(0,A.d-A.r.w),A.h);for(let A of e){let y=s(A,u,p);y<Jo&&w(y,A.h)}return d?g/d+(m-g/d)*En((T-_)/v):m}let l=(u,p)=>e.reduce((m,_)=>Math.min(m,s(_,u,p)),99),c=null;function h(){c=[],i.forEach((u,p)=>{if(u.rail)return;let m=Math.max(1,Math.round(u.P.L/7)),_=null;for(let v=0;v<=m;v++){let d=u.P.at(u.P.L*v/m),g={x:d[0],y:d[2],z:d[1],n:p,e:[]};_&&(g.e.push(_),_.e.push(g)),c.push(g),_=g}});for(let u=0;u<c.length;u++)for(let p=u+1;p<c.length;p++)c[u].n!==c[p].n&&Math.hypot(c[u].x-c[p].x,c[u].z-c[p].z)<5&&(c[u].e.push(c[p]),c[p].e.push(c[u]))}function f(u,p){c||h();let m=A=>c.reduce((y,x)=>Math.hypot(x.x-A[0],x.z-A[1])<Math.hypot(y.x-A[0],y.z-A[1])?x:y),_=m(u),v=m(p),d=new Map([[_,0]]),g=new Map,T=new Set([_]);for(;T.size;){let A=null;for(let y of T)(!A||d.get(y)<d.get(A))&&(A=y);if(T.delete(A),A===v)break;for(let y of A.e){let x=d.get(A)+Math.hypot(y.x-A.x,y.z-A.z);(!d.has(y)||x<d.get(y)-1e-6)&&(d.set(y,x),g.set(y,A),T.add(y))}}let w=[];for(let A=v;A;A=g.get(A))w.unshift([A.x,A.y,A.z]);return d.has(v)?w:null}return{roads:i,pads:e,around:r,near:o,ground:a,pad:l,way:f,by:u=>i.find(p=>p.id===u).P}}var Ko=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function Yr(){let i=[],t=(n,s)=>{let r=[],o=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let l of[-1,-.33,.33,1])for(let c of[-1,-.33,.33,1]){let h=l*(n.hx+s),f=c*(n.hz+s);r.push([n.x+h*o+f*a,n.z-h*a+f*o])}return r},e=(n,[s,r],o)=>{let a=s-n.x,l=r-n.z,c=Math.cos(n.yaw),h=Math.sin(n.yaw);return Math.abs(a*c-l*h)<n.hx+o&&Math.abs(a*h+l*c)<n.hz+o};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),o=t(n,0);return!i.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(l=>e(a,l,s))||t(a,0).some(l=>e(n,l,s))))},at:(n,s,r)=>i.some(o=>e(o,[n,s],r||0))}}function Zo(i,t,e,n,s,r,o){let a=i.wire;i.wire=!0,o=o||{};let[l,c,h,f]=e,u=t.at,p=o.up==null?.03:o.up,m=(_,v)=>{let d=0;for(;d<_;){let g=o.max||3;for(;g>1;g--){if(d+g>_)continue;let x=v(d),E=v(d+g),L=!0;for(let U=1;U<g*2&&L;U++){let W=U/(g*2),R=x[0]+(E[0]-x[0])*W,D=x[1]+(E[1]-x[1])*W;(Math.abs(u(R,D)-(u(...x)+(u(...E)-u(...x))*W))>.05||!r(R,D,u(R,D)))&&(L=!1)}if(L)break}let T=v(d),w=v(d+g),A=[(T[0]+w[0])/2,(T[1]+w[1])/2],y=r(A[0],A[1],u(A[0],A[1]));y&&(g>1||r(...T,u(...T))&&r(...w,u(...w)))&&i.line([T[0],u(...T)+p,T[1]],[w[0],u(...w)+p,w[1]],y,o.g,o.w),d+=g}};if(!o.only||o.only==="x")for(let _=c;_<=f+.01;_+=n)m(Math.round((h-l)/s),v=>[l+v*s,_]);if(!o.only||o.only==="z")for(let _=l;_<=h+.01;_+=o.gapZ||n)m(Math.round((f-c)/s),v=>[_,c+v*s]);i.wire=a}function qr(i,t,e,n){let s=i.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(n&&(i.fc=n(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),i.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));i.fc=s}function Gl(i,t,e,n,s){let r=t.P.L,o=Math.ceil(r/n),a=4,l=(h,f)=>{let u=Ko(t.P,r*h/o,t.w*(f/a*2-1));return[u.x,e(u.x,u.z)+s,u.z]},c=Array.from({length:a+1},(h,f)=>l(0,f));for(let h=1;h<=o;h++){let f=Array.from({length:a+1},(u,p)=>l(h,p));for(let u=0;u<a;u++)i.quad(c[u],f[u],f[u+1],c[u+1]);c=f}for(let h of t.P.close?[]:[0,r]){let f=t.P.at(h),u=Math.max(2,Math.ceil(t.w/n)),p=(m,_)=>{let v=t.w*m/u,d=_*Math.PI/8,g=f[0]+Math.cos(d)*v,T=f[1]+Math.sin(d)*v;return[g,e(g,T)+s,T]};for(let m=0;m<u;m++)for(let _=0;_<16;_++)i.quad(p(m,_),p(m,_+1),p(m+1,_+1),p(m+1,_))}}var qs=(i,t)=>i.map(e=>Math.max(0,Math.min(1,e*(1+t))));function em(i,t,e,n,s){let{nx:r,nz:o,h:a}=t,l=i.wire;i.wire=!0;for(let c=0;c<o-1;c++)for(let h=0;h<r-1;h++){let f=t.x0+h*t.step,u=t.z0+c*t.step,p=a[c*r+h],m=a[c*r+h+1],_=a[(c+1)*r+h],v=a[(c+1)*r+h+1],d=[[[f,p,u],[f,_,u+t.step],[f+t.step,m,u]],[[f+t.step,m,u],[f,_,u+t.step],[f+t.step,v,u+t.step]]];for(let g of d){let T=Math.min(g[0][1],g[1][1],g[2][1]),w=Math.max(g[0][1],g[1][1],g[2][1]);for(let A=Math.ceil(T/e);A*e<w;A++){let y=A*e+1e-4,x=[];for(let E=0;E<3;E++){let L=g[E],U=g[(E+1)%3];if(L[1]<y!=U[1]<y){let W=(y-L[1])/(U[1]-L[1]);x.push([L[0]+(U[0]-L[0])*W,y+.05,L[2]+(U[2]-L[2])*W])}}if(x.length===2){let E=n(x[0][0],x[0][2],y,A);E&&i.line(x[0],x[1],E,0,A%5===0?s||1.3:.8)}}}}i.wire=l}var Y_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},nm=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Array.isArray(e)?e.map(ke):ke(e)])),q_={night:nm({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:nm({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},bs=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],im=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Q_=i=>{if(i<=bs[0][0])return bs[0][1];for(let t=1;t<bs.length;t++)if(i<bs[t][0]){let[e,n]=bs[t-1],[s,r]=bs[t];return n+(r-n)*(i-e)/(s-e)}return bs[bs.length-1][1]},sm=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=Q_(t+n*7)/5;return e+im(i,t,-150,18,15,44)+im(i,t,246,268,6,24)},Gn=[-176,-76,276],$o=i=>240+52*Math.exp(-(((i-246)/32)**2)),mn=222,Je=2.2,j_=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function sf(i){let t=Object.fromEntries(Object.entries(Y_[i?"dawn":"night"]).map(([M,S])=>[M,typeof S=="string"?ke(S):S])),e=Ur(11),n=new Oe,s=new Oe,r=!!i,o=t.S=q_[i?"dawn":"night"],a=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[n,s])M.sur=new Map([[t.ink,o.metal],[t.dim,o.wood],[t.road,o.stone],[t.leaf,o.tree],[t.sea,o.hull],[t.sand,o.sand]]),M.trunk=o.trunk;let l=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],c=Hl([...j_.map(([M,S,B])=>({id:M,w:S,pts:B})),{id:"rail",rail:1,w:2.4,pts:[[-184,mn],[50,mn],[284,mn]],h:()=>Je}],sm,l),h=c.by("main"),f=M=>l.find(S=>S.id===M),u=(M,S)=>Math.sin(M*.07+1.3)*Math.cos(S*.055)*1.1+Math.sin(M*.023-S*.031)*1.6,p=(M,S)=>15*En((Math.max(-150-M,M-252,-48-S)-4)/44),m=Xr(-200,-100,300,305,2.5,(M,S)=>{let B=$o(M),C=En((S-B+12)/18),P=c.ground(M,S,sm(M,S)+u(M,S)*(1-C)+p(M,S),2.6,15);return P+(-1.4-P)*(S>B-12?C:0)}),_=m.at,v=Wr({g:9.8,drag:.02,at:_}),d=Yr(),g=(M,S,B,C)=>v.solid(Object.assign({yaw:0,y0:S,y1:B},M,C?{thin:1}:{})),T=(M,S)=>S>196?3:M>70?2:1,w=(M,S,B)=>[M,S??_(M,B),B],A=(M,S,B,C)=>ee(M,_(M,S)+(C||0),S,B),y=(M,S,B)=>{let C=Ko(M,S,B);return C.y=_(C.x,C.z),C};qr(n,m,(M,S)=>_(M,S)>-1.3||S<$o(M)+14,(M,S,B)=>{let C=c.near(M,S);return C.d<.6&&C.r.rail?o.bed:C.d<-1.6?o.road:B<1.5?o.sand:c.pad(M,S)<1?o.yard:qs(o.grass,.06*Math.sin(M*.11)*Math.cos(S*.13)+.05*Math.sin(B*1.3))}),Zo(n,m,[-200,-100,300,300],10,5,(M,S,B)=>B<-.6||c.near(M,S).d<1.6||c.pad(M,S)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let S=0;S<14;S++){let B=-260+M*16,C=236+S*16;C<$o(B)-26||(ve(n,[[B,0,C],[B,0,C+16],[B+16,0,C+16],[B+16,0,C]],o.sea,7),!(C<$o(B)-4)&&(n.wire=!0,n.line([B,0,C],[B+16,0,C],t.sea,7,.8),S<13&&n.line([B,0,C],[B,0,C+16],t.sea,7,.6),n.wire=!1))}let x=(M,S,B)=>c.around(M,S).every(C=>C.r===B||C.d>C.r.w-.1);n.fc=o.road;for(let M of c.roads)M.rail||Gl(n,M,_,2,.03);n.fc=null;for(let M of c.roads){if(M.rail)continue;let S=M.P.L,B=3;for(let C of[1,-1])for(let P=0;P<S-.1;P+=B){let G=y(M.P,P,M.w*C),j=y(M.P,Math.min(S,P+B),M.w*C);if(x((G.x+j.x)/2,(G.z+j.z)/2,M)){Re(n,()=>n.line([G.x,G.y+.05,G.z],[j.x,j.y+.05,j.z],t.road,0,1.2));for(let[$,q]of[[0,.5],[.5,1]]){let tt=J=>{let K=y(M.P,Math.min(S,P+B*J),(M.w-.22)*C);return[K.x,K.y+.07,K.z]};pn(n,tt($),tt(q),.13,o.line)}}}if(M.w>=2.6)for(let C=1;C<S-2;C+=5){let P=y(M.P,C,0),G=y(M.P,C+2.4,0);x(P.x,P.z,M)&&x(G.x,G.z,M)&&(Re(n,()=>n.line([P.x,P.y+.05,P.z],[G.x,G.y+.05,G.z],t.road,0,1)),pn(n,[P.x,P.y+.07,P.z],[G.x,G.y+.07,G.z],.14,o.line))}}let E=(M,S)=>{for(let B=0;B<6;B++){let C=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([P,G])=>{let j=y(c.by(M),S+P,-2.7+B*.98+G);return[j.x,j.y+.08,j.z]});ve(n,C,o.line),n.poly(C,t.road,!0,0,.9)}};for(let[M,S]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])E(M,S);for(let M of[mn-.55,mn+.55])for(let S=-184;S<284;S+=9)n.line([S,Je+.12,M],[S+9,Je+.12,M],t.ink,0,1.3),Ee(n,[S,Je+.08,M],[S+9,Je+.08,M],.06,o.metal);for(let M=-183;M<284;M+=1.5)Re(s,()=>s.line([M,Je+.05,mn-1],[M,Je+.05,mn+1],t.dim,0,1.1)),pn(s,[M,Je+.06,mn-1],[M,Je+.06,mn+1],.24,o.wood);for(let[M,S]of[[-184,1],[284,-1]]){let B=ee(M,Je,mn,0);_e(n,B,-S*5,0,0,9,7.4,9,t.ink);let C=[];for(let P=0;P<=12;P++){let G=Math.PI*P/12;C.push(B(-S*.45,2.6+Math.sin(G)*2.6,-Math.cos(G)*2.6))}ve(n,[B(-S*.45,0,-2.6),...C,B(-S*.45,0,2.6)],o.space),n.poly([B(-S*.45,0,-2.6),...C,B(-S*.45,0,2.6)],t.lamp,!1,0,1.4),g({x:M-S*5,z:mn,hx:4.5,hz:4.5},0,Je+7.4)}let L=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,S]of L)for(let B of[1,-1]){let C=M+B*(S+.7),P=mn-B*3.6,G=ee(C,_(C,P),P,0);pe(n,G,0,0,0,.09,.09,3.2,5,t.ink);for(let j of[1,-1]){let $=G(-.55,2.6-j*.35,-B*.14),q=G(.55,2.6+j*.35,-B*.14);n.line($,q,t.lamp,0,1.8),Ee(n,$,q,.07,t.lamp)}g({x:C,z:P,r:.14},_(C,P)-1,_(C,P)+3.2,1)}let U=52,W=M=>{let S=Math.floor(M/U),B=M-S*U,C=S%2?-1:1,P=K=>1-(1-K)**2,G=146,j=C>0?-206:306,$=C>0?306:-206,q=Math.abs(G-j)/13.5,tt=Math.abs($-G)/13.5,J;if(B<q)J=j+(G-j)*(B/q<.8?B/q*.8/.72:.8/.9+(1-.8/.9)*P((B/q-.8)/.2));else if(B<q+8)J=G;else if(B<q+8+tt){let K=(B-q-8)/tt;J=G+($-G)*(K<.2?K*K/.36:(.04+.4*(K-.2))/.36)}else return null;return{x:J,dir:C}};v.mover&&v.mover(M=>{let S=W(M);return S&&{x:S.x,y:Je,z:mn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,S=ee(146,M,214.6,Math.PI),B={x:146,z:226.6,hx:26,hz:1.7};Yi(n,s,S,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),g({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),Vi(n,(P,G)=>S(P,4.1+G,2.68),.55,16,o.light,0,1),Wi(n,(P,G)=>S(P,4.1+G,2.7),.55,16,t.lamp,0,1.5),Ee(n,S(0,4.1,2.72),S(0,4.5,2.72),.025,o.space),Ee(n,S(0,4.1,2.72),S(.28,4.1,2.72),.03,o.space),n.line(S(0,4.1,2.7),S(0,4.5,2.7),t.lamp).line(S(0,4.1,2.7),S(.28,4.1,2.7),t.lamp);let C=ee(B.x,Je-1,B.z,0);_e(n,C,0,0,0,52,1.35,3.4,t.road),Re(n,()=>n.line(C(-26,1.37,-1.2),C(26,1.37,-1.2),t.lamp,0,1.4)),pn(n,C(-26,1.38,-1.2),C(26,1.38,-1.2),.3,t.lamp),pn(n,C(-26,1.38,-1.66),C(26,1.38,-1.66),.08,o.line),g(B,Je-1.5,Je+.35);for(let P of[-20,-7,7,20])pe(n,C,P,1.35,1.1,.1,.1,3,5,t.ink),g({x:146+P,z:B.z+1.1,r:.14},Je,Je+3.4,1);_e(n,C,0,4.35,.3,44,.2,3.4,t.ink);for(let P of[-13,0,13])Iu(n,Xi(C,P,1.35,1,Math.PI),t.ink),g({x:146+P,z:B.z+1,hx:.85,hz:.3},Je+.3,Je+.8)}{let M=f("school"),S=M.h,B=ee(M.x-8,S,M.z,Math.PI/2);Yi(n,s,B,{w:42,d:8,fl:3,kind:3,g:1},t,e),g({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},S-1,S+9.2),_e(n,B,0,9.2,0,5,3.4,5,t.ink),Vi(n,(C,P)=>B(C,11+P,2.54),1.1,20,o.light,0,1),Wi(n,(C,P)=>B(C,11+P,2.55),1.1,20,t.lamp,0,1.5),Ee(n,B(0,11,2.58),B(0,11.8,2.58),.05,o.space),Ee(n,B(0,11,2.58),B(-.5,10.8,2.58),.06,o.space),n.line(B(0,11,2.55),B(0,11.8,2.55),t.lamp,0,1.5).line(B(0,11,2.55),B(-.5,10.8,2.55),t.lamp,0,1.5);for(let C of[0,1]){let P=[];for(let G=0;G<40;G++){let j=G/40*6.2832,$=Math.cos(j),q=Math.sin(j);P.push([M.x+6.5+$*(5+C),S+.06,M.z+q*(5+C)+Math.sign(q)*12])}Re(n,()=>n.poly(P,t.road,!0)),P.forEach((G,j)=>pn(n,G,P[(j+1)%40],.12,o.line))}for(let C of[1,-1]){let P=ee(M.x+6.5,S,M.z+C*10,0);for(let G of[-1.6,1.6])Ee(n,P(G,0,0),P(G,2,0),.05,o.white,0,5),n.line(P(G,0,0),P(G,2,0),t.ink,0,1.4).line(P(G,2,0),P(G,0,C),t.dim),g({x:M.x+6.5+G,z:M.z+C*10,r:.08},S,S+2,1);Ee(n,P(-1.6,2,0),P(1.6,2,0),.05,o.white,0,5),n.line(P(-1.6,2,0),P(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),S=ee(M.x,M.h,M.z,.5),B=(C,P,G,j,$,q)=>{let tt=S(C,0,P);g({x:tt[0],z:tt[2],hx:G,hz:j,yaw:.5+(q||0)},M.h-.5,M.h+$)};Nd(n,Xi(S,-4.5,0,-2,.2),3,.8,t.warm),B(-4.5,-2,1.2,1.2,2.4,.2),zd(n,Xi(S,3.5,0,-5,0),t.ink,t.dim);for(let C of[1.3,5.7])for(let P of[-6,-4]){let G=S(C,0,P);g({x:G[0],z:G[2],r:.08},M.h,M.h+2,1)}Fd(n,Xi(S,4,0,2,0),t.lamp),B(4,1.7,.4,.4,2.1);{let C=S(4,0,3.5);v.solid({x:C[0],z:C[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}Vi(n,(C,P)=>S(-3+C,.09,4.5+P),2,18,o.sand),hi(n,(C,P,G)=>S(-3+C,.08+G,4.5+P),1.95,2.15,.16,18,o.stone),Wi(n,(C,P)=>S(-3+C,.12,4.5+P),2,18,t.dim);for(let[C,P,G]of[[-8,3,1.9],[0,8,3.1]])Iu(n,Xi(S,C,0,P,G),t.ink),B(C,P,.85,.3,.46,G);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let R=f("shrine"),D=(()=>{let M=[-119,56],S=[R.x+6,R.z+9],B=[];for(let C=0;C<=10;C++){let P=C/10;B.push([M[0]+(S[0]-M[0])*P,M[1]+(S[1]-M[1])*P])}return B})();{let[M,S]=[D[0],D[10]],B=Math.atan2(S[0]-M[0],S[1]-M[1]),C=Math.hypot(S[0]-M[0],S[1]-M[1]),P=Math.cos(B),G=Math.sin(B),j=(q,tt)=>{let J=M[0]+G*q+P*tt,K=M[1]+P*q-G*tt;return[J,_(J,K)+.06,K]};for(let q=3;q<C;q+=1.1){let tt=Math.min(C,q+1.1),J=(it,at)=>[it[0],it[1]+at,it[2]];for(let[it,at]of[[-1.6,0],[0,1.6]])ve(n,[j(q,it),j(q,at),j(tt,at),j(tt,it)],o.path),ve(n,[J(j(q,it),.03),J(j(q,at),.03),J(j(q+.3,at),.03),J(j(q+.3,it),.03)],o.stone);let K=Math.round(q/1.1)%2?s:n;Re(K,()=>K.line(j(q,-1.6),j(q,1.6),t.road,0,.9))}for(let q of[-1.6,1.6])for(let tt=3;tt<C;tt+=2.5){let J=j(tt,q),K=j(Math.min(C,tt+2.5),q);Re(n,()=>n.line(J,K,t.road)),Ee(n,J,K,.12,o.stone)}for(let q=0;q<5;q++){let tt=j(5+q*(C-7)/4,0),J=ee(tt[0],tt[1]-.2,tt[2],B);rn(n,o.torii,()=>ll(n,J,1.25,t.warm,1));for(let K of[-2.12,2.12]){let it=J(K,0,0);g({x:it[0],z:it[2],r:.22},it[1]-1,it[1]+4,1)}}d.take({x:(M[0]+S[0])/2,z:(M[1]+S[1])/2,hx:3.4,hz:C/2,yaw:B});let $=ee(R.x-2,R.h,R.z-4,B+Math.PI);_e(n,$,0,0,0,7,.35,5.4,t.ink),g({x:R.x-2,z:R.z-4,hx:3.5,hz:2.7,yaw:B+Math.PI},R.h-1,R.h+.35),Yi(n,s,Xi($,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let q=$(0,0,-.6);g({x:q[0],z:q[2],hx:2.5,hz:1.5,yaw:B+Math.PI},R.h,R.h+3.5)}d.take({x:R.x,z:R.z,hx:9,hz:9})}{let M=f("cape"),S=249,B=270,C=_(S,B),P=ee(S,C-.3,B,0);for(let G=0;G<5;G++)pe(n,P,0,G*2.6,0,2.4-.18*G,2.22-.18*G,2.6,12,0,{fc:G%2?o.torii:o.white});pe(n,P,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let G=1;G<5;G++)Wi(n,(j,$)=>P(j,G*2.6,$),2.4-.9*G/5,12,t.dim);pe(n,P,0,13,0,2.2,2.2,.3,12,t.ink),rn(n,o.light,()=>pe(n,P,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),pe(n,P,0,15.5,0,1.5,.05,1.3,8,t.ink),g({x:S,z:B,r:2.4},C-2,C+17),d.take({x:S,z:B,hx:5,hz:5})}let O=f("fair"),b={x:O.x,y:O.h+17,z:O.z,r:14.5};{let M=ee(O.x,O.h,O.z,0);for(let S of[-2.4,2.4])for(let B of[1,-1])Ee(n,M(B*6,0,S),M(0,17,S),.28,o.metal,0,6,.18),n.line(M(B*6,0,S),M(0,17,S),t.ink,0,1.6),g({x:O.x+B*6,z:O.z+S,r:.3},O.h-1,O.h+3,1);Ee(n,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),n.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),_e(n,M,0,0,0,5,.35,4,t.road),g({x:O.x,z:O.z,hx:2.5,hz:2},O.h-1,O.h+.35),d.take({x:O.x,z:O.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},S=ee(M.x,0,243,0);_e(n,S,0,-2.5,-3.5,84,4.2,21,t.road),g(M,-3,1.7);for(let C=-36;C<=36;C+=12)pe(n,S,C,1.7,6.2,.22,.3,.5,6,t.ink),g({x:M.x+C,z:249.2,r:.3},1.6,2.2,1);for(let[C,P]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])ul(n,ee(M.x+C,0,254.4+P,Math.PI/2),P,t,7);let B=ee(-134,0,262,0);_e(n,B,0,-2.5,0,4.4,4.2,38,t.ink),g({x:-134,z:262,hx:2.2,hz:19},-3,1.7),pe(n,B,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),g({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let I=312;{let S=I-229,B=ee(60,0,229+S/2,0);_e(n,B,0,1.1,0,6.4,.3,S,t.road),g({x:60,z:229+S/2,hx:3.2,hz:S/2},.9,1.4);for(let P=231;P<I;P+=2)Re(s,()=>s.line([56.8,1.42,P],[63.2,1.42,P],t.dim)),pn(s,[56.8,1.415,P],[63.2,1.415,P],.07,o.wood);for(let P=237;P<I;P+=8)for(let G of[57.2,62.8])pe(n,ee(G,-3,P,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let C=(P,G,j)=>{n.line([P,2.3,G],[P,2.3,j],t.ink).line([P,1.85,G],[P,1.85,j],t.dim);for(let $=G;$<=j;$+=4)n.line([P,1.4,$],[P,2.3,$],t.ink);g({x:P,z:(G+j)/2,hx:.06,hz:(j-G)/2},1.3,2.3,1)};C(56.9,256,I),C(63.1,256,276),C(63.1,282,I),n.line([56.9,2.3,I],[63.1,2.3,I],t.ink).line([56.9,1.85,I],[63.1,1.85,I],t.dim),g({x:60,z:I,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([P,G],j)=>{let $=1.15+j%2*.25,q=j===3?2.1:1.15;pe(n,ee(P,-1.6,G,0),0,0,0,q*1.05,q,1.6+$,8,t.ink),g({x:P,z:G,r:q},-2,$)})}let z=[];{let M=R.h,S=R.x+2,B=R.z+3;z.push({x:S,y:M,z:B,from:[...c.way([0,42],D[0]),...D.map(([C,P])=>[C,_(C,P),P])]})}{let M=c.by("mise"),S=M.near(166,161).s,B=y(M,S,15),C=B.yaw-Math.PI/2,P=B.y,G=ee(B.x,P,B.z,C);for(let tt of[-3.4,3.4]){_e(n,G,tt,-1.5,1.5,.4,4.2,10,t.ink);let J=G(tt,0,1.5);g({x:J[0],z:J[2],hx:.2,hz:5,yaw:C},P-1.5,P+2.7)}{_e(n,G,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let tt=G(0,0,-3.6);g({x:tt[0],z:tt[2],hx:3.6,hz:.2,yaw:C},P-1.5,P+2.7)}let j=G(0,0,-1.2),$=G(0,0,11),q=G(0,0,14.5);z.push({x:j[0],y:_(j[0],j[2]),z:j[2],from:[...c.way([100,172],[q[0],q[2]]),[q[0],_(q[0],q[2]),q[2]],[$[0],_($[0],$[2]),$[2]],G(0,0,5)]});for(let tt=0;tt<3;tt++)for(let J=0;J<6;J++){let K=G(-2.65+J*1.06+tt%2*.1,0,4.4);v.box(K[0],_(K[0],K[2])+tt*.92,K[2],.46,.45,.46,C,{col:t.warm})}d.take({x:B.x,z:B.z,hx:5,hz:8,yaw:C})}z.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(B,C,P)=>{let G=h.near(C,P).p;return{name:B,x:C,y:_(C,P),z:P,from:[...c.way([G[0],G[1]],[C,P]),[C,_(C,P),P]]}},S=Object.assign(z[0],{name:"\u795E\u793E"});z.splice(0,3,M("\u99C5",152,206),S,M("\u5B66\u6821",-37,137))}let V=(M,S,B,C)=>{let P=C===3?12+e()*4:C===2?11:7+e()*2.4,G=C===3?10:C===2?8:6.6+e()*1.6,j=S+P/2,$=y(M.P,j,B*(M.w+1.9+G/2+e()*(C===1?.2:1.6))),q=$.yaw-B*Math.PI/2,tt={x:$.x,z:$.z,hx:P/2,hz:G/2,yaw:q};if(j+P/2>M.P.L+2||$.z>$o($.x)-26||$.z>214&&$.z<230)return 0;let J=d.pts(tt,.4);if(J.some(([ut,yt])=>c.near(ut,yt).d<1.3)||c.pad($.x,$.z)<1||!d.free(tt,1))return 0;let K=J.map(([ut,yt])=>_(ut,yt)),it=Math.min(...K)-.3,at=Math.max(...K)-it;if(at>4)return 0;let ot=C===3?4+(e()*4|0):C===2?3+(e()*2|0):e()<.15?1:2,dt=Yi(n,s,ee($.x,it,$.z,q),{w:P,d:G,fl:ot,kind:C,lift:at,g:T($.x,$.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:T($.x,$.z)},t,e);return g({x:$.x,z:$.z,hx:P/2,hz:G/2,yaw:q},it-1,it+dt+(C<2?.8:.6)),C===1&&g({x:$.x+Math.sin(q)*(G/2+.65),z:$.z+Math.cos(q)*(G/2+.65),hx:P/2,hz:.65,yaw:q,slope:-.5},it+at+2.05,it+at+2.65),d.take(tt),P};for(let M of c.roads){if(M.rail)continue;let S=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,B=M.id==="eki"||M.id==="ekimae"?.4:0;for(let C of[1,-1]){let P=5;for(;P<M.P.L-6;){let G=e(),j=G<S?1:G<S+B?3:G<S+B+.12?2:0,$=V(M,P,C,j);P+=$?$+1.4+e()*3.2:2.5}}}let X=(M,S,B)=>!d.at(M,S,B)&&c.near(M,S).d>.35&&c.pad(M,S)>0;for(let M of c.roads)if(!M.rail)for(let S=9;S<M.P.L-4;S+=25){let B=M.id==="main"||Math.round(S/25)%2?1:-1,C=y(M.P,S,B*(M.w+.8));if(!X(C.x,C.z,.3)||C.y<1)continue;let P=ee(C.x,C.y,C.z,B>0?C.yaw:C.yaw+Math.PI);a.push(hl(n,s,P,t,e()<.35?0:T(C.x,C.z),G=>[G[0],_(G[0],G[2])+.06,G[2]])),g({x:C.x,z:C.z,r:.1},C.y-1,C.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let S=c.roads.find(C=>C.id===M),B=null;for(let C=14;C<S.P.L-6;C+=28){let P=y(S.P,C,-(S.w+1));if(!X(P.x,P.z,.3)||P.y<1.2){B=null;continue}let G=ee(P.x,P.y,P.z,P.yaw);pe(n,G,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(G(-.9,7.4,0),G(.9,7.4,0),t.ink).line(G(-.7,6.8,0),G(.7,6.8,0),t.ink),g({x:P.x,z:P.z,r:.16},P.y-1,P.y+8,1);let j=[-.8,0,.8].map($=>G($,7.45,0));B&&j.forEach(($,q)=>Gs(n,B[q],$,.8,6,t.dim,0,.8)),B=j}}let N=0;for(let M=0;M<260&&N<16;M++){let S=c.roads[e()*(c.roads.length-1)|0],B=e()<.5?1:-1,C=y(S.P,e()*S.P.L,B*(S.w+1.25)),P={x:C.x,z:C.z,hx:.95,hz:2.2,yaw:C.yaw};S.rail||C.z>214||d.pts(P,.2).some(([G,j])=>c.near(G,j).d<.15)||!d.free(P,.5)||Math.abs(_(C.x+Math.sin(C.yaw)*2,C.z+Math.cos(C.yaw)*2)-_(C.x-Math.sin(C.yaw)*2,C.z-Math.cos(C.yaw)*2))>.5||(Ld(n,s,ee(C.x,C.y,C.z,C.yaw),[t.ink,t.warm,t.sea][N%3],t),g(P,C.y-.5,C.y+1.45),d.take(P),N++)}let H=0;for(let M=0;M<200&&H<9;M++){let S=c.roads[e()*(c.roads.length-1)|0],B=e()<.5?1:-1,C=y(S.P,e()*S.P.L,B*(S.w+.9)),P={x:C.x,z:C.z,hx:.5,hz:.35,yaw:C.yaw-B*Math.PI/2};S.rail||C.z>214||d.pts(P,.1).some(([G,j])=>c.near(G,j).d<.3)||!d.free(P,.4)||(Dd(n,s,ee(C.x,C.y,C.z,P.yaw),t),g(P,C.y-.5,C.y+1.85),d.take(P),H++)}{let M=null;for(let[S,B]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let C=_(S,B),P=Bd(n,ee(S,C-.3,B,Math.atan2(1,.2)),27,t.ink);g({x:S,z:B,r:2.6},C-2,C+24),d.take({x:S,z:B,hx:3.5,hz:3.5}),M&&P.forEach((G,j)=>Gs(n,M[j],G,5,10,t.dim,5,.8)),M=P}}for(let M=0,S=0;M<1500&&S<330;M++){let B=-190+e()*480,C=-92+e()*320,P=c.near(B,C).d,G=_(B,C),j=Math.max(-154-B,B-256,-40-C)>0;if(P<3||G<1.6||d.at(B,C,1.6)||c.pad(B,C)<1.5||C>212&&C<232||!j&&e()<.35)continue;let $=4+e()*3.4;Id(n,ee(B,G-.15,C,e()*6),$,t.leaf),g({x:B,z:C,r:.24},G-1,G+$*.9,1),d.take({x:B,z:C,hx:.5,hz:.5}),S++}{let M=(S,B)=>{let C=Math.hypot(B[0]-S[0],B[1]-S[1]),P=Math.round(C/6),G=Math.atan2(B[0]-S[0],B[1]-S[1]),j=null;for(let $=0;$<=P;$++){let q=S[0]+(B[0]-S[0])*$/P,tt=S[1]+(B[1]-S[1])*$/P,J=_(q,tt);if(J<.6||Math.abs(tt-mn)<5){j=null;continue}if(n.line([q,J,tt],[q,J+1.15,tt],t.ink,0,1.3),Ee(n,[q,J-.2,tt],[q,J+1.15,tt],.09,o.wood),j){for(let K of[.5,1])n.line([j[0],j[1]+K,j[2]],[q,J+K,tt],t.ink),Ee(n,[j[0],j[1]+K,j[2]],[q,J+K,tt],.055,o.wood);g({x:(j[0]+q)/2,z:(j[2]+tt)/2,hx:.08,hz:C/P/2+.05,yaw:G},Math.min(j[1],J)-1,Math.max(j[1],J)+1.15,1)}j=[q,J,tt]}};M([Gn[0],236],[Gn[0],Gn[1]]),M([Gn[0],Gn[1]],[Gn[2],Gn[1]]),M([Gn[2],Gn[1]],[Gn[2],286])}for(let[M,S]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let B=y(h,M,S);v.box(B.x,B.y,B.z,.2,.36,.2,B.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,S,B]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])v.ball(M,_(M,S),S,B,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,S,B]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let C=0;C<B;C++){let P=M+C%3*1,G=S+C%3*.1,j=v.floor(P,G,9e3,0);v.box(P,j+(C/3|0)*.72,G,.38,.35,.38,.1*(C%3),{col:o.wood})}if(r){let M=(S,B)=>[60+S,40+B,520];Vi(n,M,32,40,o.sign,5,1),n.ring(M,32,48,t.warm,5,2.4),n.ring(M,26,48,t.lamp,5,1.4);for(let S=0;S<24;S++){let B=S/24*6.283,C=S%2?43:51;ve(n,[M(Math.cos(B-.03)*37,Math.sin(B-.03)*37),M(Math.cos(B)*C,Math.sin(B)*C),M(Math.cos(B+.03)*37,Math.sin(B+.03)*37)],o.sign,5,1),n.line(M(Math.cos(B)*37,Math.sin(B)*37),M(Math.cos(B)*C,Math.sin(B)*C),t.lamp,5,1.6)}}else{for(let B=0;B<300;B++){let C=e()*6.283,P=.1+e()*1.3,G=420,j=Math.sin(C)*Math.cos(P)*G+50,$=Math.sin(P)*G,q=Math.cos(C)*Math.cos(P)*G+100,tt=.5+e()*1.1;ve(n,[[j-tt,$,q],[j,$-tt,q],[j+tt,$,q],[j,$+tt,q]],o.white,5,1),n.line([j-tt,$,q],[j+tt,$,q],t.road,5,1).line([j,$-tt,q],[j,$+tt,q],t.road,5,1)}let M=(B,C)=>[-90+B,150+C,480],S=[];for(let B=0;B<=20;B++){let C=-1.57+B/20*Math.PI;S.push(M(Math.cos(C)*20,Math.sin(C)*20))}for(let B=20;B>=0;B--){let C=-1.57+B/20*Math.PI;S.push(M(Math.cos(C)*11,Math.sin(C)*20))}for(let B=0;B<20;B++)ve(n,[S[B],S[B+1],S[40-B],S[41-B]],t.lamp,5,1);n.poly(S,t.lamp,!0,5,1.6)}let k=y(h,h.near(100,172).s,0),F=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:_(0,3),z:3,yaw:0};return{mode:"run",P:v,pal:t,W:h,frame:n,fine:s,land:m,net:c,lights:i?[]:z,lamps:r?[]:a,props:v.props,start:F,gate:i?{x:k.x,y:k.y,z:k.z,yaw:k.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:M=>{let S=Math.max(Gn[0]+.4,Math.min(Gn[2]-.4,M.x)),B=Math.max(Gn[1]+.4,Math.min(I-.4,M.z));S===M.x&&B===M.z||(M.x=S,M.z=B,M.y=Math.max(M.y,_(S,B)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,S,B,C,P])=>({name:M,x:S,z:B,at:[C,P],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,S,B,C){let P=(at,ot,dt,ut)=>M.line(at,ot,dt,ut),G=W(S),j=1e9;if(G){for(let at of[-8.7,8.7]){let ot=G.x+at;if(ot>-190&&ot<290){let dt=ee(ot,Je,mn,0);dl(C.fill,dt,t),C.dev&&fl(P,dt,t.ink,t.lamp)}}j=G.x}for(let[at,ot]of L){let dt=G?(j-at)*G.dir:99,ut=dt>-75&&dt<22,yt=ut?.02:1.25;for(let It of[1,-1]){let Lt=at+It*(ot+.7),et=mn-It*3.6,bt=_(Lt,et)+.9,Tt=6,Gt=vt=>[Lt-It*Math.cos(yt)*(ot*2+.4)*vt/Tt,bt+Math.sin(yt)*(ot*2+.4)*vt/Tt,et];for(let vt=0;vt<Tt;vt++)Ee(C.fill,Gt(vt),Gt(vt+1),.05,vt%2?o.space:t.lamp);if(C.dev&&P(Gt(0),Gt(Tt),t.warm,1.8),ut){for(let vt of[0,1])if(Math.floor(S*2.4)%2===vt){let fe=(Yt,Ht)=>[Lt+(vt?.4:-.4)+Yt,bt+1.1+Ht,et-It*.15];Vi(C.shine,fe,.16,10,t.warm),C.dev&&C.ring(fe,.16,8,t.warm,2.4)}}}}let{x:$,y:q,z:tt,r:J}=b,K=S*.06,it=12;for(let at of[-1.4,1.4]){let ot=(dt,ut,yt)=>[$+dt,q+ut,tt+at+(yt||0)];hi(C.fill,ot,J-.18,J+.18,.24,36,t.lamp),hi(C.fill,ot,J*.62-.08,J*.62+.08,.12,24,o.metal),C.dev&&(C.ring(ot,J,36,t.lamp,1.4),C.ring(ot,J*.62,24,t.ink,.9))}for(let at=0;at<it;at++){let ot=K+at/it*6.2832,dt=Math.cos(ot),ut=Math.sin(ot),yt=Tt=>[$+dt*J,q+ut*J,tt+Tt];Ee(C.fill,yt(-1.4),yt(1.4),.09,t.lamp);for(let Tt of[-1.4,1.4])Ee(C.fill,[$,q,tt+Tt],yt(Tt),.07,o.metal),C.dev&&P([$,q,tt+Tt],yt(Tt),t.ink,.9);let It=$+dt*J,Lt=q+ut*J-.4,et=[o.torii,t.lamp,o.awns[1]][at%3],bt=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Tt,Gt,vt])=>[It+Tt,Lt+Gt,tt+vt]);rn(C.fill,et,()=>{for(let[Tt,Gt,vt,fe]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])C.fill.quad(bt[Tt],bt[Gt],bt[vt],bt[fe])});for(let Tt of[-.83,.83])ve(C.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([Gt,vt])=>[It+Gt,Lt+vt,tt+Tt]),o.light);if(C.dev)for(let Tt of[-.8,.8])M.poly([[It-.8,Lt,tt+Tt],[It+.8,Lt,tt+Tt],[It+1,Lt-1.7,tt+Tt],[It-1,Lt-1.7,tt+Tt]],at%2?t.warm:t.road,1,1);if(C.dev)for(let[Tt,Gt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])P([It+Tt,Lt+Gt,tt-.8],[It+Tt,Lt+Gt,tt+.8],at%2?t.warm:t.road,1)}if(!r&&C.dev){let at=S*.5,ot=249,dt=270,ut=_(249,270)+14.2;for(let yt of[0,Math.PI])for(let It of[-.05,0,.05])P([ot,ut,dt],[ot+Math.sin(at+yt+It)*90,ut+1+It*40,dt+Math.cos(at+yt+It)*90],C.mix(t.bg,t.lamp,.4),1)}},route:(M,S)=>{let B=[],C=Math.sign(S-M)||1;for(let P=M+4*C;(S-P)*C>0;P+=5*C){let G=h.at(P);B.push([G[0],G[2],G[1]])}return B}}}var St=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([i,t])=>[i,ke(t)]));Object.assign(St,{fog:.0034,day:1});var ta=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),rf=224,re=St.S=Object.fromEntries(Object.entries({walls:["#c8553d","#b84a36"],roofs:["#5d4a4a"],grass:"#7dbb68",red:"#d08f69",green:"#5fa25b",blue:"#8fb5dc",sand:"#e6cb86",road:"#dcc291",line:"#fff8e6",sea:"#4fb0df",rock:"#a59bb0",tower:"#f4eee0",gate:"#8a7fc4",blade:"#fdfaf0",trunk:"#8a6748",leafRed:"#d8573a",leafGreen:"#3f9457",leafBlue:"#4f8be0",deck:"#c79a62",bridge:"#ee6b2f",soil:"#9b7350",glass:"#6c8596",light:"#ffe9b0",door:"#6d4738",white:"#ffffff",wood:"#b98a55",metal:"#7d8a86",isle:"#8f7f76"}).map(([i,t])=>[i,Array.isArray(t)?t.map(ke):ke(t)]));St.light={sun:[.5,.72,.42],c:[.52,.47,.38],sky:[.62,.66,.74],gnd:[.5,.52,.48]};var rm=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},om=(i,t)=>{let e=Math.hypot(i,t);return En(1-(e-182)/56)*(6.5+ta(i,t,0,8,24,56)+ta(i,t,-104,-72,17,46)+ta(i,t,70,-122,11,48)+ta(i,t,142,62,8,36)+ta(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},Ne=9,J_=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function am(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:Ne},{id:"hn",x:-186,z:-47,r:3.5,h:Ne}],t=(R,D)=>{let O=0;for(let[z,V]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])O+=om(R+z,D+V)/5;let b=Math.max(1.6,O),I=En(1-(Math.min(Math.hypot(R+186,D-34),Math.hypot(R+186,D+50))-4)/40);return b+(Ne-b)*I},e=Hl(J_.map(([R,D,O])=>({id:R,w:D,pts:O})),t,i),n=e.by("loop"),s=n.L,r=Ur(5),o=new Oe,a=new Oe,l=R=>i.find(D=>D.id===R),c=Yr(),h=Xr(-268,-268,268,268,4,(R,D)=>{let O=Math.max(-2.6,e.ground(R,D,om(R,D),1.6,17)),b=rm(R,D),I=En((b-13)/12);return R>-132?O:-3+(O+3)*I}),f=h.at,u=Wr({g:5.2,drag:.01,at:f}),p=(R,D,O)=>{let b=Ko(R,D,O);return b.y=f(b.x,b.z),b},m=(R,D,O,b)=>u.solid(Object.assign({yaw:0,y0:D,y1:O},R,b?{thin:1}:{})),_=(R,D,O,b)=>ee(R,f(R,D)+(b||0),D,O||0),v=(R,D)=>{let O=Math.hypot(R+104,D+72),b=Math.hypot(R-46,D+128),I=Math.hypot(R-152,D-40),z=Math.min(O,b,I);return z>78?null:z===O?St.red:z===b?St.green:St.blue},d=(R,D,O)=>R.map((b,I)=>b+(D[I]-b)*O);for(let R of[o,a])R.sur=new Map([[St.ink,re.metal],[St.dim,re.metal],[St.road,re.deck],[St.lamp,re.bridge],[St.green,re.leafGreen],[St.red,re.leafRed],[St.blue,re.leafBlue],[St.rock,re.rock]]),R.trunk=re.trunk;let g=(R,D)=>{let O=v(R,D);return O===St.red?re.red:O===St.green?re.green:O===St.blue?re.blue:re.grass};qr(o,h,(R,D)=>f(R,D)>-2.55||Math.hypot(R,D)<240,(R,D,O)=>e.near(R,D).d<-2.2?re.road:O<1.1?re.sand:e.pad(R,D)<.5&&Math.hypot(R-72,D-84)<20?re.soil:qs(g(R,D),.05*Math.sin(R*.09)*Math.cos(D*.1)+.06*Math.sin(O*.9)));{let R=(D,O,b)=>{if(b<-.3||e.near(D,O).d<.4)return null;let I=v(D,O);return I?d(St.dim,I,.34):St.dim};Zo(o,h,[-240,-240,240,240],6,6,R,{only:"x",max:3,up:.05}),Zo(o,h,[-240,-240,240,240],24,6,R,{only:"z",max:3,up:.05})}for(let D=-16;D<16;D++)for(let O=-16;O<16;O++){let b=D*28,I=O*28;if(f(b,I)>.5&&f(b+28,I)>.5&&f(b,I+28)>.5&&f(b+28,I+28)>.5)continue;let z=28/2;for(let[V,X]of[[0,0],[z,0],[0,z],[z,z]])ve(o,[[b+V,0,I+X],[b+V,0,I+X+z],[b+V+z,0,I+X+z],[b+V+z,0,I+X]],re.sea,7);o.wire=!0,o.line([b,0,I],[b+28,0,I],St.sea,7,.8).line([b,0,I],[b,0,I+28],St.sea,7,.6),o.wire=!1}let T=(R,D,O)=>e.around(R,D).every(b=>b.r===O||b.d>b.r.w-.1);o.fc=re.road;for(let R of e.roads)Gl(o,R,f,1.6,.09);o.fc=null;for(let R of e.roads){let D=R.P.L,O=R.id==="loop";for(let b of[1,-1])for(let I=0;I<D-.1;I+=4){let z=p(R.P,I,R.w*b),V=p(R.P,Math.min(D,I+4),R.w*b);if(T((z.x+V.x)/2,(z.z+V.z)/2,R)){Re(o,()=>o.line([z.x,z.y+.12,z.z],[V.x,V.y+.12,V.z],St.road,0,O?1.6:1.2));for(let[X,N]of[[0,.5],[.5,1]]){let H=k=>{let F=p(R.P,Math.min(D,I+4*k),(R.w-.12)*b);return[F.x,F.y+.13,F.z]};pn(o,H(X),H(N),.2,re.deck)}}}for(let b=2;b<D-3;b+=O?8:12){let I=p(R.P,b,0),z=p(R.P,b+2.4,0);T(I.x,I.z,R)&&(Re(o,()=>o.line([I.x,I.y+.12,I.z],[z.x,z.y+.12,z.z],St.road,0,1)),pn(o,[I.x,I.y+.14,I.z],[z.x,z.y+.14,z.z],.16,re.line))}}{let I=ee(-186,0,-8,0),z=2.6;_e(o,I,0,Ne-.4,0,z*2,.4,81,St.road),m({x:-186,z:-8,hx:z,hz:78/2+1.5},Ne-.5,Ne);for(let V=-78/2;V<78/2;V+=2)Re(a,()=>a.line(I(-z,Ne+.02,V),I(z,Ne+.02,V),St.road,0,.7)),pn(a,I(-z,Ne+.03,V),I(z,Ne+.03,V),.08,re.trunk);for(let V of[1,-1]){m({x:-186+V*(z+.05),z:-8,hx:.08,hz:78/2+1},Ne-.5,Ne+1.1,1),o.line(I(V*z,Ne+1.1,-78/2-1),I(V*z,Ne+1.1,78/2+1),St.lamp,0,1.3),Ee(o,I(V*z,Ne+1.1,-78/2-1),I(V*z,Ne+1.1,78/2+1),.07,re.bridge);let X=[-78/2+13,78/2-13];for(let k of X)_e(o,I,V*(z+.45),-4,k,.7,Ne+15,.9,St.lamp,0,1.3),m({x:-186+V*(z+.45),z:-8+k,hx:.35,hz:.45},-5,Ne+11,1);let N=k=>I(V*(z+.1),Ne+10.6,k),H=k=>I(V*(z+.1),Ne+.6,k);Gs(o,N(X[0]),N(X[1]),8.6,16,St.lamp,0,1.6),Gs(o,H(-78/2-4),N(X[0]),.6,4,St.lamp,0,1.6),Gs(o,N(X[1]),H(78/2+4),.6,4,St.lamp,0,1.6);for(let k=1;k<16;k++){let F=k/16,M=X[0]+(X[1]-X[0])*F,S=Ne+10.6-8.6*4*F*(1-F);o.line(I(V*(z+.1),S,M),I(V*z,Ne,M),St.ink,0,.8)}}for(let V of[-78/2+13,78/2-13])for(let X of[Ne+5.2,Ne+10.4])_e(o,I,0,X,V,z*2+1.4,.4,.5,St.lamp)}let w=[],A=(R,D)=>{let O=p(R,D,0);w.push({x:O.x,y:O.y+1.5,z:O.z,yaw:O.yaw,r:2.5})};for(let[R,D]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let O=e.by(R),b=p(O,D,0),I=ee(b.x,0,b.z,b.yaw),z=I(0,0,-3.6),V=I(0,0,3.6),X=f(z[0],z[2])+.03,N=f(V[0],V[2])+.03,H=Math.max(X,N,b.y)+1.45,k=2.1;for(let[F,M]of[[-1,X],[1,N]]){let S=[[-k,M,F*3.6],[k,M,F*3.6],[k,H,0],[-k,H,0]].map(P=>I(...P)),B=[[-k,M-1,0],[k,M-1,0],[-k,M-1,F*3.6],[k,M-1,F*3.6]].map(P=>I(...P));o.fc=re.bridge,o.quad(S[0],S[1],S[2],S[3]).quad(S[0],S[3],B[0],B[2]).quad(S[1],S[2],B[1],B[3]),o.fc=null,o.poly(S,St.lamp,!0,0,1.6);let C=I(0,0,F*1.8);u.solid({x:C[0],z:C[2],hx:k,hz:1.8,yaw:b.yaw+(F>0?Math.PI:0),y0:M-1.5,y1:M,slope:H-M});for(let P=1;P<3;P++){let G=$=>M+(H-M)*(1-$/3.6)+.05,j=P*1.2;Re(o,()=>o.poly([I(-1.1,G(j+.7),F*(j+.7)),I(0,G(j),F*j),I(1.1,G(j+.7),F*(j+.7))],St.lamp,!1,0,1.6));for(let $ of[-1,1])ve(o,[I(0,G(j),F*j),I($*1.3,G(j+.8),F*(j+.8)),I($*1.3,G(j+.45),F*(j+.45)),I(0,G(j-.35),F*(j-.35))],re.white)}}A(O,D-24),c.take({x:b.x,z:b.z,hx:2.5,hz:4,yaw:b.yaw})}for(let[R,D]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])A(e.by(R),D);let y=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([R,D,O])=>{let b=f(R,D),I=15*O,z=ee(R,b-.3,D,0);pe(o,z,0,0,0,1.6*O,.8*O,I,8,St.ink,{fc:re.tower}),pe(o,z,0,I,0,1*O,.1,1.5*O,8,St.ink,{fc:re.leafRed}),ve(o,[z(-.5,.3,1.62*O),z(-.5,2.4,1.5*O),z(.5,2.4,1.5*O),z(.5,.3,1.62*O)],re.door),o.poly([z(-.5,.3,1.6*O),z(-.5,2.4,1.5*O),z(.5,2.4,1.5*O),z(.5,.3,1.6*O)],St.lamp),m({x:R,z:D,r:1.65*O},b-2,b+I+1),c.take({x:R,z:D,hx:2.5*O,hz:2.5*O});let V=new Oe;for(let X=0;X<4;X++){let N=X*Math.PI/2,H=Math.cos(N),k=Math.sin(N),F=(M,S)=>[(M*H-S*k)*O,(M*k+S*H)*O,0];ve(V,[F(.12,1.5),F(1.7,1.5),F(1.7,8),F(.12,8)],re.blade),Ee(V,F(0,0),F(0,8.1),.1*O,re.trunk),V.line(F(0,0),F(0,8),St.lamp,0,1.4).poly([F(0,1.5),F(1.7,1.5),F(1.7,8),F(0,8)],St.lamp);for(let M=1;M<6;M++)V.line(F(0,1.5+M*1.08),F(1.7,1.5+M*1.08),St.lamp,0,.7)}return{frame:V,x:R,y:b+I-.4,z:D+1.6*O,yaw:0,v:.35+.05*O*(R%5)}});{let R=l("big"),D=ee(R.x,R.h,R.z,0);pe(o,D,0,-.5,0,2,1.1,9,9,St.rock,{fc:re.trunk});for(let O=0;O<6;O++){let b=O/6*6.283;Ee(o,D(Math.cos(b)*1.6,.5,Math.sin(b)*1.6),D(Math.cos(b)*4,-.1,Math.sin(b)*4),.4,re.trunk,0,5,.12),o.line(D(Math.cos(b)*1.8,.2,Math.sin(b)*1.8),D(Math.cos(b)*4,0,Math.sin(b)*4),St.rock,0,1.5)}for(let[O,b,I,z]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])pe(o,D,0,O,0,b,I,z,12,St.green,{nobase:O>7});m({x:R.x,z:R.z,r:1.9},R.h-1,R.h+9),c.take({x:R.x,z:R.z,hx:9,hz:9})}{let R=l("camp");for(let[D,O,b]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let I=ee(R.x+D,R.h,R.z+O,b),z=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(V=>I(...V));o.fc=[re.bridge,re.leafBlue,re.sand][(D+6)/6|0],o.quad(z[0],z[2],z[5],z[3]).quad(z[1],z[4],z[5],z[2]).tri(z[3],z[5],z[4]).tri(z[0],z[1],z[2]),o.fc=null,o.poly([z[0],z[1],z[2]],St.lamp,!0).poly([z[3],z[4],z[5]],St.lamp,!0).line(z[0],z[3],St.lamp).line(z[1],z[4],St.lamp).line(z[2],z[5],St.lamp,0,1.4).line(z[2],I(0,0,2),St.lamp),m({x:R.x+D,z:R.z+O,hx:1.3,hz:2,yaw:b},R.h-1,R.h+1.8)}for(let D=0;D<8;D++){let O=D/8*6.283;_e(o,ee(R.x+Math.cos(O)*1.1,R.h,R.z+Math.sin(O)*1.1,O),0,-.1,0,.35,.35,.35,St.rock)}m({x:R.x,z:R.z,r:1.2},R.h-1,R.h+.25);for(let D=0;D<5;D++){let O=D/5*6.283;Ee(o,[R.x+Math.cos(O)*.7,R.h,R.z+Math.sin(O)*.7],[R.x,R.h+.7,R.z],.09,re.trunk),o.line([R.x+Math.cos(O)*.7,R.h,R.z+Math.sin(O)*.7],[R.x,R.h+1.3,R.z],St.lamp,0,1.6)}rn(o,St.lamp,()=>pe(o,ee(R.x,R.h,R.z,0),0,.1,0,.42,.02,1.25,5,0),1),c.take({x:R.x,z:R.z,hx:12,hz:12})}{let R=l("farm"),D=ee(R.x,R.h,R.z,0),O=Yi(o,a,Xi(D,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},St,{ink:St.red}),r);m({x:R.x-9,z:R.z,hx:4.5,hz:3.5,yaw:Math.PI/2},R.h-1,R.h+O+1);for(let b=0;b<9;b++){let I=-2+b*1.8;Re(o,()=>o.poly([D(I,.08,-10),D(I,.08,10)],St.ink)),rn(o,re.trunk,()=>o.quad(D(I-.4,0,-10),D(I,.2,-10),D(I,.2,10),D(I-.4,0,10)).quad(D(I+.4,0,-10),D(I,.2,-10),D(I,.2,10),D(I+.4,0,10)));for(let z=-9;z<=9;z+=2){let V=.5+r()*.3;pe(a,D,I,.1,z,.08,.34,V*.7,5,0,{fc:re.leafGreen}),a.line(D(I,0,z),D(I-.25,V,z+.1),St.green).line(D(I,0,z),D(I+.25,V,z-.1),St.green)}}c.take({x:R.x,z:R.z,hx:16,hz:13})}for(let[R,D,O,b]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let I=Math.max(-.5,f(R,D)),z=ee(R,I-1,D,O),V=[];for(let X=0;X<=10;X++){let N=X/10*Math.PI,H=6*b,k=2.1*b*(1+.25*Math.sin(X*2.7));V.push([[Math.cos(N)*(H-k*.5),Math.sin(N)*(H-k*.5)*1.15,-1.3*b],[Math.cos(N)*(H+k*.5),Math.sin(N)*(H+k*.5)*1.15,-1.3*b],[Math.cos(N)*(H+k*.5),Math.sin(N)*(H+k*.5)*1.15,1.3*b],[Math.cos(N)*(H-k*.5),Math.sin(N)*(H-k*.5)*1.15,1.3*b]].map(F=>z(...F)))}o.fc=re.rock;for(let X=0;X<10;X++)for(let N=0;N<4;N++){let H=(N+1)%4;o.quad(V[X][N],V[X][H],V[X+1][H],V[X+1][N]),o.line(V[X][N],V[X+1][N],St.rock)}o.fc=null;for(let X of V)o.poly(X,St.rock,!0);for(let X of[1,-1]){let N=z(X*6*b,0,0);m({x:N[0],z:N[2],hx:1.4*b,hz:1.3*b,yaw:O},I-4,I+5*b,1)}}for(let R=0;R<9;R++){let D=-40+R*9.5+r()*3,O=197+r()*5-Math.abs(R-4)*1.3,b=f(D,O);if(b<.4||e.near(D,O).d<3)continue;let I=ee(D,b,O,r()*6);pe(o,I,0,1.7,0,1.6,.05,.6,8,[St.red,St.blue,St.lamp][R%3]),Ee(o,I(0,0,0),I(0,1.8,0),.04,re.white),o.line(I(0,0,0),I(0,1.8,0),St.ink,0,1.4),m({x:D,z:O,r:.08},b-1,b+1.7,1)}let x=[["blue",St.blue],["big",St.green],["red",St.red]].map(([R,D],O)=>{let b=l(R),I=R==="big"?5:0,z=b.x,V=b.z+I,X=f(z,V),N=n.near(z,V),H=e.way([N.p[0],N.p[1]],[z,V]),k=[...H],F=(S,B,C,P)=>{for(let G=0;G<6;G++){let j=$=>{let q=S+(C-S)*$,tt=B+(P-B)*$;return[q,f(q,tt)+.15,tt]};pn(o,j(G/6),j((G+1)/6),.3,D),Re(o,()=>o.line(j(G/6),j((G+1)/6),D,0,2))}};for(let S=0;S<8;S++){let B=S/8*6.283,C=z+Math.cos(B)*6.4,P=V+Math.sin(B)*6.4;if(e.near(C,P).d<1.4||Math.hypot(C-b.x,P-b.z)<3||c.at(C,P,0)&&R!=="big")continue;let G=f(C,P),j=2.4+S%2*.9;_e(o,ee(C,G-.5,P,-B),0,0,0,.8,j,.6,St.rock,O+1),m({x:C,z:P,hx:.4,hz:.3,yaw:-B},G-1,G+j-.5,1)}R!=="big"&&c.take({x:z,z:V,hx:8,hz:8});for(let S=0;S<H.length-1;S++)S>H.length-4&&F(H[S][0],H[S][2],H[S+1][0],H[S+1][2]);let M=H[H.length-1];return F(M[0],M[2],z+(M[0]-z)*.4,V+(M[2]-V)*.4),{x:z,y:X,z:V,s:N.s,col:D,from:k}}),E=(R,D,O)=>{pe(o,R,0,0,0,.24,.14,D*.42,4,St.rock,{nobase:1,fc:re.trunk}),pe(o,R,0,D*.34,0,D*.16,D*.33,D*.2,7,O),pe(o,R,0,D*.54,0,D*.33,D*.27,D*.22,7,O,{nobase:1}),pe(o,R,0,D*.76,0,D*.27,.05,D*.2,7,O,{nobase:1})},L=(R,D,O,b)=>{let I=.5+r()*.4,z=r()*3;a.line([R,D,O],[R,D+I,O],St.ink,0,.8);for(let V=0;V<3;V++){let X=Math.cos(z+V*1.05)*.2,N=Math.sin(z+V*1.05)*.2;Re(a,()=>a.line([R-X,D+I+.05,O-N],[R+X,D+I+.05,O+N],b,0,1.2)),ve(a,[[R-X,D+I+.08,O-N],[R-N*.35,D+I,O+X*.35],[R+X,D+I+.08,O+N],[R+N*.35,D+I,O-X*.35]],a.sur.get(b)||b)}};for(let R=0;R<1e3;R++){let D=r()*6.283,O=Math.sqrt(r())*208,b=Math.cos(D)*O,I=Math.sin(D)*O,z=e.near(b,I).d,V=f(b,I);if(z<3||V<1.2||c.at(b,I,2)||rm(b,I)<20&&b<-120)continue;let X=v(b,I),N=5+r()*5;if(X===St.blue||!X&&r()<.7){for(let k=0;k<5;k++){let F=b+r()*6-3,M=I+r()*6-3;e.near(F,M).d>.6&&L(F,f(F,M),M,X||[St.lamp,St.red,St.blue][r()*3|0])}if(r()<.93)continue}let H=ee(b,V-.15,I,r()*6);X===St.red||X===St.blue?E(H,N,X):Pu(o,H,N*1.2,St.green),m({x:b,z:I,r:.34},V-1,V+N,1),c.take({x:b,z:I,hx:.5,hz:.5})}for(let R of e.roads)for(let D=0;D<R.P.L*.9;D++){let O=p(R.P,r()*R.P.L,(R.w+.4+r()*5)*(r()<.5?1:-1));O.y<.8||e.near(O.x,O.z).d<.2||a.line([O.x,O.y,O.z],[O.x+r()*.3-.15,O.y+.25+r()*.35,O.z+r()*.3-.15],St.ink,0,.8)}for(let R=0,D=0;R<300&&D<34;R++){let O=r()*6.283,b=60+r()*150,I=Math.cos(O)*b,z=Math.sin(O)*b,V=f(I,z),X=.7+r()*1.3;e.near(I,z).d<3+X||V<.8||c.at(I,z,X+1)||(pe(o,ee(I,V-.6,z,r()*6),0,0,0,X,X*.55,.6+X*.8,6,St.rock),m({x:I,z,r:X*.85},V-1,V+X*.8),c.take({x:I,z,hx:X,hz:X}),D++)}for(let[R,D,O,b]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let I=[];for(let X=0;X<12;X++){let N=X/12*6.283,H=b*(.8+r()*.35);I.push([R+Math.cos(N)*H,D+r()*1.5,O+Math.sin(N)*H])}let z=[R+2,D-b*1.1,O],V=I.map(X=>[R+(X[0]-R)*.62,D-b*.42-r()*2,O+(X[2]-O)*.62]);I.forEach((X,N)=>{let H=I[(N+1)%12],k=V[N],F=V[(N+1)%12];o.fc=re.grass,o.tri([R,D+1,O],X,H,5),o.fc=re.isle,o.quad(X,H,F,k,5).tri(k,F,z,5),o.line(X,H,St.ink,5,1.3).line(k,F,St.rock,5).line(X,k,St.rock,5).line(k,z,St.rock,5)}),o.fc=null;for(let X=0;X<4;X++)Pu(o,ee(R+r()*b-b/2,D+.6,O+r()*b-b/2,0),6,St.green)}for(let R=0;R<22;R++){let D=r()*6.283,O=150+r()*190,b=Math.cos(D)*O,I=Math.sin(D)*O,z=70+r()*50,V=16+r()*18,X=[Math.cos(D+1.57),Math.sin(D+1.57)],N=[];for(let H=0;H<=24;H++){let k=H/24*Math.PI,F=.32+.2*Math.abs(Math.sin(k*3.5+R));N.push([b+X[0]*Math.cos(k)*V,z+Math.sin(k)*V*F,I+X[1]*Math.cos(k)*V])}for(let H=0;H<24;H++)ve(o,[[b,z-.5,I],N[H],N[H+1]],re.white,5,1);o.poly(N,St.cloud,!0,5,1.3)}for(let R=0;R<26;R++){let D=e.roads[R%3===0?0:1+R%(e.roads.length-1)],O=p(D.P,20+r()*(D.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));c.at(O.x,O.z,1)||Math.abs(O.z+8)<48&&O.x<-170||u.ball(O.x,O.y,O.z,.45+r()*.25,{col:[St.red,St.green,St.blue][R%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let R=l("farm");for(let D=0;D<7;D++)u.box(R.x-3+D%4*.98,R.h+(D>>2)*.86,R.z+9,.46,.42,.46,0,{col:re.wood})}let U=p(n,s-1,0),W=n.at(2);return{mode:"bike",P:u,pal:St,W:n,frame:o,fine:a,land:h,net:e,lights:x,props:u.props,rings:w,mills:y,start:{x:0,y:f(0,184),z:184,yaw:W.yaw},gate:{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:R=>{let D=Math.hypot(R.x,R.z);D>rf&&(R.x*=rf/D,R.z*=rf/D)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([R,D,O,b,I])=>({name:R,x:D,z:O,at:[b,I],y:R==="\u3064\u308A\u6A4B"?Ne:void 0,r:R==="\u3064\u308A\u6A4B"?40:22,h:R==="\u5927\u304D\u306A\u6728"?24:R==="\u3064\u308A\u6A4B"?22:R==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(R,D,O,b){for(let[I,z,V,X,N]of[[40,118,40,St.red,0],[-120,-150,46,St.blue,2],[120,-30,52,St.lamp,4]]){let H=V+Math.sin(D*.25+N)*4,k=I+Math.sin(D*.07+N)*10,F=6,M=(S,B)=>[k+Math.cos(S)*Math.sin(B)*F,H-Math.cos(B)*F*1.15,z+Math.sin(S)*Math.sin(B)*F];for(let S=0;S<12;S++){let B=S/12*6.2832,C=[];for(let P=0;P<=8;P++)C.push(M(B,.42+P/8*2.72));b.fill.fc=S%2?re.white:a.sur.get(X)||X;for(let P=0;P<8;P++)b.fill.quad(C[P],C[P+1],M(B+.5236,.42+(P+1)/8*2.72),M(B+.5236,.42+P/8*2.72));b.dev&&R.poly(C,X,0,1.2),S%3===0&&R.line(C[0],[k+Math.cos(B)*.9,H-9.6,z+Math.sin(B)*.9],St.ink,.9)}if(_e(b.fill,ee(k,H-10.8,z,0),0,0,0,1.6,1.2,1.6,re.wood),!!b.dev){for(let S of[.42,1,1.57,2.2]){let B=Math.sin(S)*F;b.ring((C,P)=>[k+C,H-Math.cos(S)*F*1.15,z+P],B,16,X,1)}for(let S of[-9.6,-10.8])R.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([B,C])=>[k+B,H+S,z+C]),St.road,1,1.2);for(let[S,B]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])R.line([k+S,H-9.6,z+B],[k+S,H-10.8,z+B],St.road,1.2)}}},route:(R,D)=>{let O=[],b=Math.sign(D-R)||1;for(let I=R+8*b;(D-I)*b>0;I+=8*b){let z=n.at(I);O.push([z[0],z[2],z[1]])}return O}}}var ne=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,ke(t)]));Object.assign(ne,{fog:.0125,day:0});var Ke=ne.S=Object.fromEntries(Object.entries({walls:["#8fc0cc","#a3b9c4","#8ec2bd","#a5bcd0"],blocks:["#86b4cc","#97bfc8"],roofs:["#4478a0","#5a6d9c","#3f8a94"],awns:["#b07a5e","#4f9aa0"],floor:"#4a8a96",deep:"#2a6284",rim:"#4a8c9c",street:"#5b8c9f",line:"#c8f0f5",rock:"#5590a8",stone:"#7fb0c0",glass:"#17456a",light:"#ffe6a0",sign:"#ffcf87",door:"#2a4f6c",metal:"#8ab6c8",wood:"#6f8a8c",torii:"#d9684e",hull:"#7c7f86",tower:"#a7cbd0",blade:"#ffd98f",train:"#8fb9c6",trainTop:"#4d7f97",tire:"#123a58",whale:"#4b86ad",belly:"#b7dbe6",weed:"#2f9c7c",weed2:"#56bd84",top:"#6fd0e4"}).map(([i,t])=>[i,Array.isArray(t)?t.map(ke):ke(t)]));ne.light={sun:[.15,.95,.2],c:[.42,.55,.52],sky:[.62,.74,.78],gnd:[.5,.58,.68]};var of=132,K_=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*En((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*En((e-60)/50)-21*En(1-s/15)*En((112-e)/26)};function cm(){let i=Ur(23),t=new Oe,e=new Oe,n=new Oe,s=Yr(),r=(g,T)=>{let w=g+66,A=T+6;return Math.hypot(Math.max(0,Math.abs(w)-30),Math.max(0,Math.abs(A)-34))},o=-43,a=Xr(-172,-172,172,172,4,(g,T)=>{let w=K_(g,T),A=En(r(g,T)/18);return o+(w-o)*A}),l=a.at,c=Wr({g:-.25,drag:1.6,at:l}),h=(g,T,w,A)=>c.solid(Object.assign({yaw:0,y0:T,y1:w},g,A?{thin:1}:{}));for(let g of[t,e,n])g.sur=new Map([[ne.ink,Ke.metal],[ne.dim,Ke.stone],[ne.road,Ke.stone],[ne.rock,Ke.rock],[ne.warm,Ke.torii]]);qr(t,a,null,(g,T,w)=>w<-50?Ke.deep:r(g,T)<1?Ke.street:w>-34?qs(Ke.rim,.1*Math.sin(w*.8)):qs(Ke.floor,.1*Math.sin(w*1.1)+.05*Math.sin(g*.13)*Math.cos(T*.12))),em(t,a,2,(g,T,w,A)=>A%5===0?ne.rock:ne.dim,1.2);{for(let T=-15;T<15;T++)for(let w=-15;w<15;w++){let A=T*12,y=w*12,x=Math.sin(T*3.1+w*1.7)*4;Math.hypot(A,y)>176||(ve(t,[[A,0,y],[A+12,0,y],[A+12,0,y+12],[A,0,y+12]],ne.bg.map((E,L)=>E+(Ke.top[L]-E)*(.68+.12*Math.sin(A*.035)*Math.cos(y*.03)+.05*Math.sin((A+y)*.09))),7,1),t.wire=!0,t.line([A+x,0,y],[A+12,0,y+x],ne.road,7,.9).line([A+x,0,y],[A,0,y+12],ne.ink,7,.7))}t.wire=!0;for(let T=0;T<70;T++){let w=i()*6.283,A=i()*110,y=Math.cos(w)*A,x=Math.sin(w)*A,E=10+i()*16,L=4;for(let U=0;U<L;U++){let W=ne.road.map((R,D)=>ne.bg[D]+(R-ne.bg[D])*(.42-U*.1));t.line([y+U*E*.05,-U*E/L,x],[y+(U+1)*E*.05,-(U+1)*E/L,x],W,0,.8)}}t.wire=!1}let f=(g,T,w,A,y)=>{let x=l(g,T)-(y.sink||1),E=vs(g,x,T,w,A,y.b),L=Yi(t,e,E,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},y),ne,i),U=Math.sin(Math.abs(A))*L*.5;h({x:g-Math.cos(w)*Math.sin(A)*L*.4,z:T+Math.sin(w)*Math.sin(A)*L*.4,hx:y.w/2+U*.5,hz:y.d/2,yaw:w},x-2,x+L*Math.cos(A)*.98),s.take({x:g,z:T,hx:y.w/2+1,hz:y.d/2+1,yaw:w})},u=-66;for(let g of[1,-1]){let T=-40;for(;T<26;){let w=i()<.3,A=w?11:7+i()*2,y=w?9:7,x=u+g*(5+y/2+i());g>0&&T>-14&&T<2||f(x,T+A/2,-g*Math.PI/2,(i()-.5)*.24,{w:A,d:y,fl:w?4:2,kind:w?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),T+=A+1.6+i()*2}}for(let g of[1,-1])for(let T=-40;T<30;T+=3)Re(t,()=>t.line([u+g*3,o+.08,T],[u+g*3,o+.08,T+3],ne.road,0,1.2)),pn(t,[u+g*3,o+.1,T],[u+g*3,o+.1,T+3],.16,Ke.line);for(let g=-40;g<30;g+=5)Re(t,()=>t.line([u,o+.08,g],[u,o+.08,g+2.4],ne.road)),pn(t,[u,o+.1,g],[u,o+.1,g+2.4],.18,Ke.line);for(let[g,T,w,A,y]of[[u-3.8,-30,0,.16,1],[u+3.8,-8,3.1,-.2,0],[u-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let x=l(g,T)-.4,E=vs(g,x,T,w,A);hl(t,e,E,ne,y);let L=E(0,2.4,0);h({x:L[0],z:L[2],r:.3},x-1,x+5,1)}{let g=u+1,T=44,w=l(g,T)-.3,A=vs(g,w,T,1.2,.1,.12),y=vs(g+16.5,l(g+15,T-7)-.2,T-8.5,1,-.06,.05);for(let[x,E,L,U]of[[A,g,T,1.2],[y,g+16.5,T-8.5,1]])dl(t,x,ne,1),Re(t,()=>_e(t,x,0,.62,0,16.7,2.4,2.6,ne.ink)),t.wire=!0,fl((W,R,D,O,b)=>t.line(W,R,D,b,O),x,ne.ink,ne.lamp,1),t.wire=!1,h({x:E,z:L,hx:8.4,hz:1.5,yaw:U},w-2,w+3.6),s.take({x:E,z:L,hx:9,hz:2.5,yaw:U})}for(let g=0;g<4;g++){let T=-34+g*7,w=-58-g*3,A=l(T,w)-.5,y=vs(T,A,w,1.95,g%2?.09:-.07,0);ll(t,y,1.9,ne.warm,1);for(let x of[-3.2,3.2]){let E=y(x,2,0);h({x:E[0],z:E[2],r:.36},A-1,A+6,1)}}{let w=l(6,-84)-1,A=vs(6,w,-84,.5,.22,.1);pe(t,A,0,0,0,1.9,.95,17,9,ne.ink,{fc:Ke.tower}),pe(t,A,0,17,0,1.2,.1,1.8,9,ne.ink,{fc:Ke.torii});for(let y=0;y<4;y++){let x=y*Math.PI/2+.3,E=Math.cos(x),L=Math.sin(x),U=(W,R)=>A(W*E-R*L,16.6+W*L+R*E,1.9);ve(t,[U(.15,1.6),U(1.9,1.6),U(1.9,9),U(.15,9)],Ke.blade,2),Ee(t,U(0,0),U(0,9.1),.13,Ke.wood,2),t.line(U(0,0),U(0,9),ne.lamp,2,1.4).poly([U(0,1.6),U(1.9,1.6),U(1.9,9),U(0,9)],ne.lamp,!1,2);for(let W=1;W<6;W++)t.line(U(0,1.6+W*1.2),U(1.9,1.6+W*1.2),ne.lamp,2,.7)}for(let y=0;y<4;y++){let x=A(0,2+y*4.2,0);h({x:x[0],z:x[2],r:1.8-y*.2},x[1]-2.4,x[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let w=l(40,78)-.8,A=vs(40,w,78,2.2,.32,.05);ul(t,A,4.2,ne),h({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},w-2,w+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let p=[{x:-27,y:o+6,z:8},{x:46,y:l(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let g=p[0];for(let T=0;T<4;T++){let w=5+T*.3,A=g.x+4+T*5;for(let y of[0,.8])Wi(t,(x,E)=>[A+y,g.y+E,g.z+x],w,14,ne.ink,T<2?1:0,1.3);for(let[y,x]of[[w,ne.ink],[w+.9,ne.dim]])for(let E=0;E<14;E++){let L=E/14*6.283,U=Math.cos(L)*y,W=Math.sin(L)*y;t.line([A,g.y+W,g.z+U],[A+.8,g.y+W,g.z+U],x)}Wi(t,(y,x)=>[A+.4,g.y+x,g.z+y],w+.9,14,ne.dim),hi(t,(y,x,E)=>[A+.4+E,g.y+x,g.z+y],w,w+.9,.8,14,Ke.stone,T<2?1:0),t.fc=Ke.stone;for(let y=0;y<0;y++){let x=(U,W)=>[A+.4,g.y+Math.sin(U)*W,g.z+Math.cos(U)*W],E=y/14*6.283,L=(y+1)/14*6.283;t.quad(x(E,w),x(L,w),x(L,w+.9),x(E,w+.9))}t.fc=null;for(let y of[1,-1])h({x:A+.4,z:g.z+y*(w+.45),hx:.45,hz:.5},g.y-3.2,g.y+3.2,1);h({x:A+.4,z:g.z,hx:.45,hz:3.6},g.y+w,g.y+w+.9,1),s.take({x:A,z:g.z,hx:2,hz:7})}}for(let g=0;g<90;g++){let T=i()*6.283,w=16+i()*118,A=Math.cos(T)*w,y=Math.sin(T)*w,x=2+i()*8,E=1.4+i()*3.4;if(r(A,y)<3||s.at(A,y,E+1.5)||p.some(W=>Math.hypot(W.x-A,W.z-y)<8+E))continue;let L=l(A,y)-1.5,U=ee(A,L,y,i()*6);pe(t,U,0,0,0,E,E*.62,x,6,ne.rock,{nobase:1}),pe(t,U,0,x,0,E*.62,.1,x*.25,6,ne.rock,{nobase:1}),h({x:A,z:y,r:E*.86},L-6,L+x*1.08),s.take({x:A,z:y,hx:E,hz:E})}let m=(g,T,w,A)=>{let y=l(g,T),x=(E,L,U,W,R)=>{let D=[E[0]+Math.cos(L)*Math.cos(U)*W,E[1]+Math.sin(U)*W,E[2]+Math.sin(L)*Math.cos(U)*W];if(Ee(R>1?t:e,E,D,(.03+R*.028)*w,A,0,R>1?5:3,(.012+R*.028)*w),Re(R>1?t:e,()=>(R>1?t:e).line(E,D,A,0,.8+R*.35)),R)for(let O of[-.6,.55])x(D,L+O*(1+i()),U+(i()-.4)*.5,W*.72,R-1)};for(let E=0;E<3;E++)x([g,y,T],i()*6.283,1+i()*.4,w,3)},_=(g,T,w,A)=>{let y=l(g,T),x=i()*3.14,E=(L,U)=>[g+Math.cos(x)*L*w,y+U*w,T+Math.sin(x)*L*w];for(let L=0;L<=8;L++){let U=Math.PI*(.12+.76*L/8);t.line(E(0,0),E(Math.cos(U),.25+Math.sin(U)),A,0,.9)}for(let L=0;L<8;L++){let U=(W,R)=>{let D=Math.PI*(.12+.76*W/8);return E(Math.cos(D)*R,(.25+Math.sin(D))*R)};ve(t,[E(0,0),U(L,.5),U(L+1,.5)],A),ve(t,[U(L,.5),U(L,1),U(L+1,1-.06*(L%2)),U(L+1,.5)],A.map(W=>W*.86))}for(let L of[.5,.75,1])t.poly(Array.from({length:9},(U,W)=>{let R=Math.PI*(.12+.76*W/8);return E(Math.cos(R)*L,(.25+Math.sin(R))*L)}),A,!1,0,L===1?1.2:.7)};for(let g=0;g<90;g++){let T=i()*6.283,w=i()*26,A=4+Math.cos(T)*w*1.3,y=34+Math.sin(T)*w;if(s.at(A,y,1))continue;let x=[ne.coral,ne.warm,ne.jelly][i()*3|0];i()<.6?m(A,y,.8+i()*.9,x):_(A,y,1+i()*1.6,x)}let v=(g,T,w)=>{let A=l(g,T),y=[g,A,T],x=Math.ceil(w/1.7);for(let E=1;E<=x;E++){let L=[g+Math.sin(E*.9+g)*.25,A+E*w/x,T+Math.cos(E*.7+T)*.25];if(n.line(y,L,ne.weed,6,2.6),E<x){let U=E%2?1:-1,W=[L[0]+.75*U,L[1]+.65,L[2]+.3*U];ve(n,[L,[L[0]+.42*U,L[1]+.12,L[2]+.17*U],W,[L[0]+.1,L[1]+.9,L[2]]],E%3?Ke.weed:Ke.weed2,6),n.line(L,W,ne.weed,6,1).line(W,[L[0]+.1,L[1]+.9,L[2]],ne.weed,6,.8)}y=L}};for(let g=0;g<330;g++){let T=g<220,w=i()*6.283,A=T?5+Math.sqrt(i())*34:10+i()*105,y=(T?p[1].x:0)+Math.cos(w)*A,x=(T?p[1].z:0)+Math.sin(w)*A;Math.hypot(y,x)>124||r(y,x)<1||s.at(y,x,.6)||v(y,x,T?9+i()*13:4+i()*9)}for(let g=0;g<40;g++){let T=i()*6.283,w=8+i()*90,A=Math.cos(T)*w,y=Math.sin(T)*w,x=Math.max(l(A,y)+4,-36+i()*30),E=.25+i()*.3;s.at(A,y,1.5)||r(A,y)<1||c.box(A,x,y,E,E*1.2,E,i()*3,{col:g%3?ne.lamp:ne.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let d=p.map((g,T)=>Object.assign({col:[ne.road,ne.weed,ne.jelly][T],float:1,from:T?[[g.x*.55,Math.max(g.y+10,-26),g.z*.55]]:[[2,-28,4],[-6,g.y,8]],back:T===0?[[-6,g.y,8],[2,-28,4]]:[[g.x*.7,g.y+12,g.z*.7]]},g));return{mode:"swim",P:c,pal:ne,frame:t,fine:e,weed:n,land:a,lights:d,props:c.props,jelly:Array.from({length:30},(g,T)=>{let w=T<20,A=i()*6.283,y=w?4+i()*17:24+i()*70,x=(w?p[2].x:0)+Math.cos(A)*y,E=(w?p[2].z:0)+Math.sin(A)*y;return{x,y:Math.max(l(x,E)+5,(w?p[2].y:-20)-7+i()*14),z:E,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(g,T)=>({n:22,r:13+T*9,y:-12-T*2.4,a:T*1.4,v:(T%2?-1:1)*(.1+.016*(8-T))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([g,T,w,A,y,x,E])=>({name:g,x:T,z:w,at:[A,y],y:Math.max(x,l(A,y)+1.5),yaw:E,r:g==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:g=>{let T=Math.hypot(g.x,g.z);T>of&&(g.x*=of/T,g.z*=of/T),g.y=Math.min(-.9,Math.max(l(g.x,g.z)+.9,g.y))}}}var lm=["real","tria","athlon","home"],hm={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},Z_=()=>({i:0,lit:[],times:{},t:0,done:!1}),um=i=>lm[i.i],Vl=i=>Math.min(1,hm[um(i)].lights),Xl=i=>!!i.free||i.lit.length>=Vl(i);function fm(i,t){return i.done||i.lit.includes(t)||t<0||t>=hm[um(i)].lights?!1:(i.lit.push(t),!0)}var dm=i=>Object.assign(Z_(),{i:Math.max(0,lm.indexOf(i))});var Wl=(i,t,e)=>Math.max(t,Math.min(e,i));var pm=.008333333333333333,mm={x:0,y:0,z:0,w:1},Qr=(i,t)=>i<<16|t,gm=Qr(1,15),xm=Qr(2,15),$_=Qr(4,1),t2=Qr(8,2),e2=Qr(4,3),vm={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function ym(i,t,e,n,s){let r={...vm[e]},o=new i.World({x:0,y:-t.g,z:0}),a=i.CoefficientCombineRule.Min,l=new Map,c=e==="swim";o.timestep=pm;let h=(N,H,k)=>N.setFriction(H).setRestitution(k).setFrictionCombineRule(a).setRestitutionCombineRule(a),f=N=>o.createCollider(h(N,1,1).setCollisionGroups(gm)),u=N=>({x:0,y:Math.sin(N/2),z:0,w:Math.cos(N/2)}),p=t.at.field;if(p){let N=new Float32Array(p.nx*p.nz);for(let F=0;F<p.nz;F++)for(let M=0;M<p.nx;M++)N[M*p.nz+F]=p.h[F*p.nx+M];let H=(p.nx-1)*p.step,k=(p.nz-1)*p.step;f(i.ColliderDesc.heightfield(p.nz-1,p.nx-1,N,{x:H,y:1,z:k}).setTranslation(p.x0+H/2,0,p.z0+k/2))}for(let N of t.solids){let H=(N.y1-N.y0)/2;if(!(H<=0))if(N.r)f(i.ColliderDesc.cylinder(H,N.r).setTranslation(N.x,N.y0+H,N.z));else if(N.slope){let k=[];for(let M of[-N.hx,N.hx])for(let S of[-N.hz,N.hz])k.push(M,N.y0,S,M,N.y1+(S>0?N.slope:0),S);let F=i.ColliderDesc.convexHull(new Float32Array(k));F&&f(F.setTranslation(N.x,0,N.z).setRotation(u(N.yaw||0)))}else f(i.ColliderDesc.cuboid(N.hx,H,N.hz).setTranslation(N.x,N.y0+H,N.z).setRotation(u(N.yaw||0)))}c&&s!==null&&f(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let m=t.g>0?t.g:1;for(let N of t.props){N.c=N.home.c.slice(),N.rot=N.home.rot.slice();let[H,k,F]=N.c,M=N.rot,S=i.RigidBodyDesc.dynamic().setTranslation(H,k,F).setRotation({x:M[0],y:M[1],z:M[2],w:M[3]}).setLinearDamping((t.drag||0)+(N.drag||0)).setAngularDamping((t.drag||0)+(N.drag||0)+.15).setCcdEnabled(!!N.r).setGravityScale(N.g==null||!t.g?1:N.g/t.g),B=N.body=o.createRigidBody(S),C=P=>o.createCollider(h(P,N.fric,N.bounce).setCollisionGroups(xm),B);if(N.r){let P=.6666666666666666*N.mass*N.r*N.r;C(i.ColliderDesc.ball(N.r).setMassProperties(N.mass,{x:0,y:0,z:0},{x:P,y:P,z:P},mm))}else N.cone?(C(i.ColliderDesc.cuboid(N.hx,.02,N.hz).setTranslation(0,.02-N.hy,0).setMass(N.mass*.65)),C(i.ColliderDesc.cone(N.hy-.02,N.hx*.72).setTranslation(0,.02,0).setMass(N.mass*.35))):C(i.ColliderDesc.cuboid(N.hx,N.hy,N.hz).setMass(N.mass));l.set(B.handle,N),N.vol=N.r?4.19*N.r**3:N.cone?N.hx*N.hz*N.hy*2:N.hx*N.hy*N.hz*8,N.half=N.r||N.hy,N.was={x:0,y:0,z:0},B.sleep()}let _=N=>{let H=o.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(N.x,N.y+N.hy,N.z).setRotation(u(N.yaw||0)));return o.createCollider(h(i.ColliderDesc.cuboid(N.hx,N.hy,N.hz),1,.2).setCollisionGroups(gm),H),H},v=t.movers.map(N=>{let H=N(0);return[N,H&&_(H)]}),d=c?0:(r.tall-r.low-2*r.r)/2,g=c?0:r.low+r.r+d,T=o.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+g,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),w=o.createCollider(h(c?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(d,r.r),0,0).setMass(r.mass).setCollisionGroups(c?e2:$_),T),A=c?w:o.createCollider(h(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-g,0).setCollisionGroups(t2),T),y=c?null:new i.Ball(r.foot),x=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),E={x:0,y:-1,z:0},L={R:i,W:o,me:T,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},U=N=>{let H=N.parent()&&l.get(N.parent().handle);return!H||!O.has(H)};function W(N,H){let k=o.castShape(N,mm,E,y,0,g-r.foot+H,!0,void 0,void 0,void 0,T,U);if(!k)return null;let F=N.y-k.time_of_impact-r.foot,M=k.normal1;x.origin=N;let S=o.castRayAndGetNormal(x,g+H+.3,!0,void 0,void 0,void 0,T,U);if(S){let C=N.y-S.timeOfImpact;Math.abs(C-F)<.14&&(F=C,M=S.normal)}let B=(S&&Math.abs(N.y-S.timeOfImpact-F)<1e-6?S:k).collider.parent();return{y:F,n:M,b:B&&l.get(B.handle)||null,o:B}}let R=()=>{let N=!1;return o.contactPairsWith(w,()=>{N=!0}),N};function D(N,H){let k=null;return o.contactPairsWith(A,F=>{let M=F.parent(),S=M&&l.get(M.handle);if(!S||k)return;let B=!1;if(o.contactPair(A,F,G=>{G.numContacts()>0&&(B=!0)}),!B)return;let C=T.translation(),P=M.translation();(P.x-C.x)*N+(P.z-C.z)*H>0&&(k=S)}),k}let O=new Set,b=(N,H)=>{for(let k=0;k<N.body.numColliders();k++)N.body.collider(k).setCollisionGroups(H)};function I(N,H,k,F,M){if(N.mass>6||N.half>.45)return;let S=(H.x*k.x+H.z*k.z)/F;L.time-N.seen<.05||(N.v0=S,N.jam=0),N.seen=L.time,!((N.jam+=M)<.1)&&(S<F*.8&&S-N.v0<.1&&(N.over=.7,O.add(N),b(N,Qr(2,7))),N.v0=S,N.jam=0)}let z=N=>{let H=N.parent()&&l.get(N.parent().handle);return!!H&&H!==L.seat&&H.half>.38};L.sight=(N,H)=>{let k={x:H[0]-N[0],y:H[1]-N[1],z:H[2]-N[2]},F=o.castRay(new i.Ray({x:N[0],y:N[1],z:N[2]},k),1,!0,void 0,void 0,void 0,T,z);return F?Math.max(.12,F.timeOfImpact-.08):1};function V(N,H){let k=N.body,F=k.translation(),[M,S,B]=t.basis({rot:Object.values(k.rotation())}),C=(N.r||N.hx)/2,P=(N.r||N.hy)/2,G=(N.r||N.hz)/2,j=Math.abs(M[1])*C+Math.abs(S[1])*P+Math.abs(B[1])*G;for(let $=0;$<8;$++){let q=$&1?C:-C,tt=$&2?P:-P,J=$&4?G:-G,K={x:F.x+M[0]*q+S[0]*tt+B[0]*J,y:F.y+M[1]*q+S[1]*tt+B[1]*J,z:F.z+M[2]*q+S[2]*tt+B[2]*J},it=Wl((s-K.y+j)/(2*j),0,1);if(!it)continue;let at=k.velocityAtPoint(K),ot=N.mass/8,dt=it*N.vol/8*1e3*t.g,ut=Math.min(.12,9*H*Math.sqrt(it));k.applyImpulseAtPoint({x:-at.x*ot*ut*.2,y:Math.min(dt,ot*t.g*8)*H-at.y*ot*ut,z:-at.z*ot*ut*.2},K,!0)}}L.go=(N,H,k)=>{let F=Math.max(1,Math.round(k/pm)),M=k/F,S={land:0,hit:0};o.timestep=M,L.push=0;for(let B=0;B<F;B++){let C=T.translation(),P=T.linvel(),G=P.x,j=P.y,$=P.z,q=L.drive?0:Math.hypot(H.x,H.z),tt=q>.1?D(H.x/q,H.z/q):null;L.touch=tt,tt&&!c&&I(tt,P,H,q,M);for(let K of O)(K.over-=M)<=0&&(O.delete(K),b(K,xm));let J=r.push/r.mass*M;if(L.drive)L.drive(M);else if(c){H.kick&&!B&&(G+=H.kick[0],j+=H.kick[1],$+=H.kick[2]);let K=1-Math.exp(-M*H.soft),it=(H.x-G)*K,at=(H.y-j)*K,ot=(H.z-$)*K;if(tt){let dt=Math.hypot(it,at,ot),ut=dt>J?J/dt:1;it*=ut,at*=ut,ot*=ut,L.push=Math.min(dt,J)/M*r.mass}G+=it,j+=at,$+=ot}else{L.off-=M,H.up&&!B&&(L.on&&L.on.body.applyImpulseAtPoint({x:0,y:-r.mass*H.up,z:0},{x:C.x,y:C.y-g,z:C.z},!0),j=H.up+Math.max(0,j*.6),L.ground=!1,L.on=null,L.off=.12);let K=C.y-g,it=W(C,L.ground?r.stick:.03);L.off>0&&it&&it.y<K+.08&&(it=null);let at=0,ot=0;if(it&&(L.ground||j<=.5+Math.max(0,-(it.n.x*G+it.n.z*$)/it.n.y))&&it.n.y>.35){L.ground||(S.land=Math.max(S.land,-j),it.b&&it.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,j),z:0},{x:C.x,y:it.y,z:C.z},!0),L.ground=!0,j=0),L.n=it.n,L.on=it.b;let et=0;if(it.o&&!it.o.isFixed()){let Gt=it.o.velocityAtPoint({x:C.x,y:it.y,z:C.z});at=Gt.x,et=Gt.y,ot=Gt.z}let bt=Wl(-(it.n.x*(G-at)+it.n.z*($-ot))/it.n.y,-12,12),Tt=Wl((it.y-K)*900+(bt+et-j)*60,e==="bike"?-t.g:-90,160);j+=Tt*M,it.b&&it.o.applyImpulseAtPoint({x:0,y:-r.mass*Wl(Tt+t.g,0,30)*M,z:0},{x:C.x,y:it.y,z:C.z},!0)}else L.ground=!1,L.on=null,L.n={x:0,y:1,z:0},j-=t.g*M,H.cut&&j>1.6&&(j-=14*M);let dt=H.x+at-G,ut=H.z+ot-$,yt=Math.hypot(dt,ut),It=tt?Math.min(J,H.acc*M):(L.ground?H.acc:H.air)*M,Lt=yt>It?It/yt:1;tt&&(L.push=Math.min(yt,It)/M*r.mass),G+=dt*Lt,$+=ut*Lt}L.drive||T.setLinvel({x:G,y:j,z:$},!0),L.on&&L.on.body&&L.on.body.wakeUp();for(let K of v){let it=K[0](L.time+M),at=K[1];if(!it||!at){at&&o.removeRigidBody(at),K[1]=it?_(it):null;continue}at.setNextKinematicTranslation({x:it.x,y:it.y+it.hy,z:it.z}),at.setNextKinematicRotation(u(it.yaw||0))}for(let K of t.props){let it=K.body;it.isSleeping()||(!c&&s!=null&&it.translation().y-K.R<s&&V(K,M),K.was=it.linvel())}if(o.step(),L.time+=M,tt&&!c&&tt.mass<=6){let K=T.linvel(),it=H.x/q,at=H.z/q,ot=G*it+$*at,dt=ot*r.mass/(r.mass+tt.mass)-J,ut=K.x*it+K.z*at;ot>0&&ut<dt&&!R()&&T.setLinvel({x:K.x+it*(dt-ut),y:Math.min(K.y,Math.max(j,0)),z:K.z+at*(dt-ut)},!0)}for(let K of t.props){let it=K.body;if(it.isSleeping())continue;let at=it.translation(),ot=it.rotation(),dt=it.linvel();K.c[0]=at.x,K.c[1]=at.y,K.c[2]=at.z,K.rot=[ot.x,ot.y,ot.z,ot.w];let ut=Math.hypot(dt.x-K.was.x,dt.y-K.was.y+t.g*M,dt.z-K.was.z);ut>.5&&Math.hypot(at.x-N.x,at.z-N.z)<14&&(S.hit=Math.max(S.hit,ut)),(at.y<-90||!Number.isFinite(at.y))&&L.back(K)}}return X(N),S};let X=N=>{let H=T.translation(),k=T.linvel();N.x=H.x,N.y=H.y-g,N.z=H.z,N.vx=k.x,N.vy=k.y,N.vz=k.z,N.air=!c&&!L.ground};return L.move=(N,H)=>{T.setTranslation({x:N.x,y:N.y+g,z:N.z},!0),H&&(T.setLinvel({x:0,y:0,z:0},!0),L.ground=!1,L.off=0,L.on=null)},L.back=N=>{let{c:H,rot:k}=N.home;N.c=H.slice(),N.rot=k.slice(),N.body.setTranslation({x:H[0],y:H[1],z:H[2]},!0),N.body.setRotation({x:k[0],y:k[1],z:k[2],w:k[3]},!0),N.body.setLinvel({x:0,y:0,z:0},!0),N.body.setAngvel({x:0,y:0,z:0},!0)},L.body=N=>{r.mass=N.mass+(e==="bike"?10:0),r.push=vm[e].push*N.mass*N.power/55,w.setMass(r.mass)},L.mass=()=>r.mass,L.free=()=>{for(let N of t.props)N.body=null;o.free()},L}var $i=(i,t,e)=>Math.max(t,Math.min(e,i)),ea=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},n2={real:()=>sf(!1),tria:am,athlon:cm,home:()=>sf(!0)},i2={run:1.9,bike:3.4,swim:3};function Mm(i,t){let e=n2[i]();Yd(e,i==="home");let n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:ym(t,e.P,e.mode,n,e.water)}}function af(i,t){i.space.body(t);let e=$i(t.power,.7,1.4);i.man={acc:e,top:e**.3,jump:e**.2}}var Vn=(i,t,e)=>i.ev.push({type:t,v:e});function cf(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function lf(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,o=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Vn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&i.space.move(e)}var hf=(i,t)=>{t.land>.8&&Vn(i,"land",t.land),t.hit>0&&Vn(i,"bump",t.hit)};function s2(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));cf(n,t,e),n.warm=$i(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let o=(5.4+1.3*n.warm)*i.man.top;n.coy=n.air?n.coy-e:.12;let a=0;n.buf>0&&n.coy>0&&(a=4.8*i.man.jump,n.buf=n.coy=0,Vn(i,"jump")),hf(i,i.space.go(n,{x:t.x*o,z:t.z*o,acc:22*i.man.acc,air:7,up:a,cut:!t.hold},e));let l=Math.hypot(n.vx,n.vz),c=n.yaw;n.acc+=((l-n.v)/e-n.acc)*Math.min(1,e*8),n.v=l;let h=r>.1&&l<1?Math.atan2(t.x,t.z):l>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=ea(n.yaw,h)*Math.min(1,e*12),n.bank+=($i(ea(c,n.yaw)/e*l*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let f=Math.sin(n.yaw),u=Math.cos(n.yaw);n.slope+=((s.at(n.x+f,n.z+u)-s.at(n.x-f,n.z-u))/2-n.slope)*Math.min(1,e*6),lf(i,e)}function r2(i,t,e){let n=i.b,s=i.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));cf(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let a=0,l=0;if(o>.1){a=ea(n.yaw,Math.atan2(t.x,t.z));let g=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),T=$i(a*5,-g,g)*e;n.yaw+=T,l=T/e*n.v*.055}n.bank+=($i(l,-.55,.55)-n.bank)*Math.min(1,e*7);let c=(n.boost>0?15:10.5)*i.man.top,h=o*c*(Math.abs(a)>1.2?.35:1);n.coast=o<.1,n.air||(n.v+=$i(h-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5*i.man.acc)*e)-n.slope*r.g*.32*e,n.v=$i(n.v,0,18));let f=0;n.buf>0&&!n.air&&(f=3.6*i.man.jump,n.buf=0,Vn(i,"jump"));let u=Math.sin(n.yaw),p=Math.cos(n.yaw),m=n.v;hf(i,i.space.go(n,{x:u*n.v,z:p*n.v,acc:45,air:3,up:f},e));let _=n.vx*u+n.vz*p;_<n.v*.6&&(m>5&&Vn(i,"bump",m),n.v=Math.max(o>.1?1.2:0,_));let v=(r.floor(n.x+u*.6,n.z+p*.6,n.y)-r.floor(n.x-u*.6,n.z-p*.6,n.y))/1.2;n.slope+=((n.air?0:$i(v,-1,1))-n.slope)*Math.min(1,e*9);let d=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(d-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(g=>{n.boost<1&&Math.hypot(g.x-n.x,g.z-n.z)<g.r+.6&&Math.abs(n.y+.8-g.y)<g.r&&(n.boost=1.6,g.hit=i.t,Vn(i,"ring",g))}),lf(i,e)}function o2(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));cf(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let l=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*l,Math.sin(n.pitch),Math.cos(n.yaw)*l]).map(h=>h*4.2),Vn(i,"swish")}let o=3.7*i.man.top;hf(i,i.space.go(n,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),lf(i,e);let a=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(a,n.vy),a>.25){let l=n.yaw;n.yaw+=ea(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=($i(ea(l,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,a)):0)-n.pitch)*Math.min(1,e*4)}var a2={run:s2,bike:r2,swim:o2};function uf(i,t,e,n){let s=i.b,r=i.w;if(i.t+=n,i.ride?Qd(i,e,n):(a2[s.mode](i,e,n),i.echo&&Gd(i,e,n)),s.joy=Math.max(0,s.joy-n),i.over)return;if(i.ride){let l=r.lights.findIndex((c,h)=>!t.lit.includes(h)&&c.awake!==!1&&Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z)<7);l>=0&&i.told!==l&&(i.told=l,Vn(i,"walk",l)),l<0&&(i.told=null);return}r.lights.forEach((l,c)=>{if(t.lit.includes(c)||l.awake===!1)return;(l.float?Math.hypot(l.x-s.x,l.y-s.y,l.z-s.z):Math.abs(l.y-s.y)<2.5?Math.hypot(l.x-s.x,l.z-s.z):99)<i2[s.mode]&&fm(t,c)&&(s.joy=2.5,Vn(i,"light",c),t.lit.length===Vl(t)&&Vn(i,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?Xl(t)?(i.over=!0,Vn(i,"gate")):i.near||(i.near=!0,Vn(i,"shut",Vl(t)-t.lit.length)):a>o.r+3&&(i.near=!1)}function _m(i,t){let e=null,n=1e9;return i.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-i.b.x,s.z-i.b.z);o<n&&(n=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||ff(i)}function ff(i){let t=i.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var df=["real","tria","home"];var pf=i=>({v:1,who:i,night:1,t:0,limit:!0,at:"real",open:["tria"],lit:{tria:[]},seen:!1,met:!1,end:!1}),wm=i=>df[df.indexOf(i)+1]||null,Qs=i=>df.reduce((t,e)=>t+(i.lit[e]||[]).length,0);function mf(i){return i.open.includes("home")||Qs(i)<1?!1:(i.open.push("home"),!0)}function gf(i,t){return i.end||!i.open.includes(t)?!1:(i.at=t,!0)}function bm(i,t){return i.end||i.at!=="tria"?!1:(i.t+=t,i.limit&&i.t>=900)}function Yl(i){i.night++,i.t=0,i.at="tria",i.end=!1}function Am(i){i.end=!0,i.met=!0}var Sm=i=>i.at==="home"?1:i.limit?Math.min(1,i.t/900):0;function Tm(i,t){let e=pf(t);if(!i||i.v!==1)return e;let n=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=n(i.lit&&i.lit[s]);mf(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return i.night>0&&(e.night=Math.floor(i.night)),i.t>0&&i.t<900&&(e.t=i.t),e.limit=i.limit!==!1,e.open.includes(i.at)&&(e.at=i.at),e.met=!!i.met,e.seen=!!i.seen,e.end=!!i.end&&e.open.includes("home"),e.at==="real"&&(Qs(e)||e.night>1)&&(e.at="tria"),e}var Em={partner:"ren",start:[{who:"ren",text:"\u898B\u3066\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u3002\u4EBA\u751F\u521D"},{who:"nagi",text:"\u304A\u3081\u3067\u3068\u3046"},{who:"ren",text:"\u3046\u3059\u3044\uFF01\u3000\u3082\u3063\u3068\u3073\u3063\u304F\u308A\u3057\u3066\u3088"},{who:"nagi",text:"\u3057\u3066\u308B\u3002\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u3042\u3001\u305D\u3046\u3060\u3002\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u65E9\u3063\u3002\u2026\u2026\u3058\u3083\u3001\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u3048\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u306E\uFF1F\u3000\u3059\u3054\u3044"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{gate:"\u2026\u2026\u306D\u3080\u3044\u3002\u8FD4\u4E8B\u3001\u307E\u3060\u6B8B\u3063\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{enter:"\u540C\u3058\u753A\u3060\u3002\u76F4\u3057\u305F\u3042\u3068\u304C\u3001\u5149\u3063\u3066\u308B",wake:["\u3053\u306E\u30D9\u30F3\u30C1\u3001\u5EA7\u308B\u3068\u5149\u308B\u3093\u3060","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u8DB3\u3042\u3068\u304C\u5149\u3063\u3066\u308B\u3002\u4E8C\u4EBA\u5206\u3042\u308B"],recall:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u304B\u306A","\u72AC\u3092\u8FFD\u3044\u304B\u3051\u3066\u3001\u8FFD\u3044\u304B\u3051\u3089\u308C\u305F\u8A71\u3060","\u30EC\u30F3\u3001\u8D70\u308A\u306A\u304C\u3089\u6B4C\u3046\u3093\u3060\u3088\u306D"],lit:["\u3044\u3064\u884C\u304F\u306E\u304B\u3001\u805E\u3051\u3070\u3088\u304B\u3063\u305F","\u3042\u306E\u8A71\u3001\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3063\u305F","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u306A\u3001\u79C1"],chat:[[{who:"town",text:"\u305D\u306E\u30D9\u30F3\u30C1\u3001\u4E09\u56DE\u76F4\u3057\u305F\u3002\u56DB\u56DE\u76EE\u3082\u76F4\u3059\u3088"},{who:"nagi",text:"\u5EA7\u308A\u3054\u3053\u3061\u3001\u3044\u3044\u3067\u3059"}],[{who:"town",text:"\u3044\u307E\u3001\u3060\u308C\u304B\u7B11\u3063\u305F\uFF1F"},{who:"nagi",text:"\u79C1\u3067\u3059\u3002\u3053\u306E\u524D\u306E\u5206\u304C\u3001\u3044\u307E\u5C4A\u3044\u3066"}],[{who:"town",text:"\u8DB3\u3042\u3068\u304C\u5149\u308B\u306E\u306F\u3044\u3044\u3051\u3069\u3001\u305D\u3046\u3058\u304C\u5927\u5909\u3067\u306D"},{who:"nagi",text:"\u3059\u307F\u307E\u305B\u3093\u3002\u624B\u4F1D\u3044\u307E\u3059"}]],open:"\u79C1\u3001\u3044\u3064\u3082\u4E09\u65E5\u304A\u304F\u308C\u308B\u3093\u3060\u3088\u306D"},mayoi:["\u8FF7\u3063\u305F\u306E\uFF1F\u3000\u3044\u3063\u3057\u3087\u306B\u884C\u3053\u3046","\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u3088\u3002\u79C1\u3082\u304A\u305D\u3044\u304B\u3089","\u7740\u3044\u305F\u306D\u3002\u3053\u3053\u3001\u3044\u3044\u6240\u3060\u306D"],home:{wake:["\u2026\u2026\u5922\u304B\u3002\u3042\u308C\u3001\u79C1\u3001\u3055\u307F\u3057\u3044\u306E\u304B","\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u305F\u3064\u524D\u306B\u8A00\u304A\u3046"],enter:"\u4F55\u306E\u5922\u3060\u3063\u3051\u3002\u2026\u2026\u3067\u3082\u3001\u8A00\u3044\u305F\u3044\u3053\u3068\u306F\u3001\u3042\u308B"},meet:[{who:"ren",text:"\u3048\u3001\u30CA\u30AE\uFF1F\u3000\u65E9\u3063\u3002\u307E\u3060\u59CB\u767A\u306E\u524D\u3060\u3088"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u7D9A\u304D\u304C\u3042\u3063\u3066"}],words:{first:"\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u3002\u8A00\u3044\u76F4\u3057\u3066\u3044\u3044\uFF1F",tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u805E\u304F\u306E\u5FD8\u308C\u3066\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F\u3002\u307E\u305F\u805E\u304D\u305F\u3044","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"],last:"\u5F15\u3063\u8D8A\u3057\u305F\u3089\u3001\u3061\u3087\u3063\u3068\u3055\u307F\u3057\u3044"},reply:{few:[{who:"ren",text:"\u305D\u308C\u3001\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3044\u307E\u3001\u5C4A\u3044\u305F\u304B\u3089"},{who:"ren",text:"\u5B85\u914D\u4FBF\u307F\u305F\u3044\u306B\u8A00\u3046\u306D"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3088\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u5F85\u3063\u3066\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u5165\u3063\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u51FA\u3057\u3066\u3088\u3002\u5E73\u6C17\u306A\u306E\u304B\u3068\u601D\u3046\u3058\u3083\u3093"},{who:"nagi",text:"\u304A\u305D\u304F\u3066\u3082\u3044\u3044\uFF1F"},{who:"ren",text:"\u3044\u3044\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u307E\u3060\u3042\u308B\u3093\u3060\u3002\u5E30\u308A\u306B\u534A\u5206\u3053\u3057\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u3059\u3054\u304F\u3046\u308C\u3057\u3044\u9854\u3057\u3066\u308B"},{who:"ren",text:"\u3057\u3066\u306A\u3044\u3088\u3002\u2026\u2026\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u8D70\u3063\u3066\u304F\u308B\u30CA\u30AE\u304C\u3001\u7A93\u304B\u3089\u898B\u3048\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u3082\u3063\u305F\u3044\u306A\u304F\u3066\u3001\u307E\u3060\u6301\u3063\u3066\u308B"},{who:"ren",text:"\u6821\u5EAD\u3067\u4E00\u4EBA\u3067\u6B4C\u3063\u3066\u305F\u3089\u3001\u732B\u304C\u5E30\u3063\u3066\u3044\u3063\u305F"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u5E30\u308A\u9053\u3001\u30CA\u30AE\u306F\u72AC\u306E\u8A71\u3067\u7B11\u3063\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u305D\u306E\u65E5\u306E\u3046\u3061\u306B\u3002"};var Cn={nagi:Em},ql=["nagi","ren","kaya"];function Cm(i){let t=Cn[i.who],e=s=>({who:i.who,text:s}),n=i.lit.tria.slice().sort();return[...t.meet,e(t.words.first),...n.map(s=>e(t.words.tria[s])),e(t.words.last),...t.reply[["few","few","many","all"][n.length]]]}var Rm=i=>{let t=Cn[i.who].late;return t[Math.min(i.night,t.length)-1]};var Ql={run:13,bike:20,swim:13},Pm={run:7,bike:10,swim:7},l2={run:3.5,bike:6,swim:3.5},js=(i,t)=>i.float?Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z):Math.hypot(i.x-t.x,i.z-t.z,Math.max(0,Math.abs(i.y-t.y)-2)),h2={nagi:(i,t,e)=>{let n=t.mode;return e<Ql[n]?i.min=Math.min(i.min,e):i.min>=Pm[n]&&(i.min=1e9),i.min<Pm[n]&&e>i.min+l2[n]}};function u2(i,t){i.lights.forEach((e,n)=>{e.awake=t.includes(n),e.wake=e.awake?1:0,e.min=1e9,e.far=0,e.back=!1})}function Im(i,t,e,n){let s=i.w;if(e.lit[n])t.lit=e.lit[n];else{let r=s.meet||{x:146,z:206,yaw:Math.PI};s.lights=[],t.free=!0,s.gate={x:r.x,y:r.y==null?s.P.at(r.x,r.z):r.y,z:r.z,yaw:r.yaw,r:2.4,hide:!0}}u2(s,t.lit)}function Lm(i,t,e,n){let s={wake:-1,recall:-1};return t.w.lights.forEach((r,o)=>{if(!r.awake&&(e.lit.includes(o)||h2[i](r,t.b,js(r,t.b))))r.awake=!0,e.lit.includes(o)||(s.wake=o);else if(r.awake&&!r.back&&!e.lit.includes(o)){let a=js(r,t.b);r.far=Math.max(r.far,a),a<r.far-2&&(r.back=!0,s.recall=o)}r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,n*2.2)}),s}var Dm=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),xf=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),f2={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function Bm(i,t,e){let n=f2[i],s=t.bg.slice(),r=t.top.slice();return o=>{if(!n)return e;let a=Math.pow(o,1.7),l={};t.bg=xf(s,Dm(n.bg),a),t.top=xf(r,Dm(n.top),a);for(let c in n.light)l[c]=xf(e[c],n.light[c],a);return l}}var Nm={nagi:{line:"B",job:"\u30E1\u30FC\u30B8",power:"echo"},ren:{line:"G",job:"\u30B9\u30AB\u30A6\u30C8",power:"hold"},kaya:{line:"R",job:"\u30CA\u30A4\u30C8",power:"tie"}},zm=["yuna","mata","kagami"];var vf=127.27272727272727,Um="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",fT=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),Fm=.1;function Om(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,o=null,a=0,l=null,c=0,h=()=>r||(r=fetch(n).then(u=>{if(!u.ok)throw new Error(n+" "+u.status);return u.arrayBuffer()}).then(u=>new Promise((p,m)=>i.decodeAudioData(u,p,m))).then(u=>{let p=u.getChannelData(0),m=0,_=0;for(let v=0;v<u.sampleRate*.25;v++){let d=Math.abs(p[v]);d>_&&(_=d,m=v)}a=m/u.sampleRate+.45-5e-4,o=u}).catch(u=>{throw r=null,u})),f=(u,p)=>{let m=i.currentTime;u.g.gain.cancelScheduledValues(m),u.g.gain.setTargetAtTime(0,m,p/3),u.s.stop(m+p*2)};return{load:h,async play(u=0,p=.05){let m=++c;if(await h(),m!==c)return;l&&f(l,.15);let _=i.createBufferSource(),v=i.createGain(),d=i.currentTime+.02;u=Math.max(0,u)%vf,_.buffer=o,_.loop=!0,_.loopStart=a+Fm,_.loopEnd=a+Fm+vf,_.connect(v),v.connect(s),v.gain.setValueAtTime(0,d),v.gain.linearRampToValueAtTime(1,d+p),_.start(d,a+u),l={s:_,g:v,t:d,at:u}},stop(u=.8){c++,l&&(f(l,u),l=null)},volume(u,p=.3){s.gain.setTargetAtTime(u,i.currentTime,p/3)},get now(){return l?(l.at+Math.max(0,i.currentTime-l.t))%vf:null}}}var d2={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},yf={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function km(){let i=null,t,e,n=null,s=!0,r="",o=null,a=!1,l=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let _=i.createDynamicsCompressor();t.connect(_),_.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let v=e.getChannelData(0),d=0;for(let g=0;g<v.length;g++)d=d*.6+(Math.random()*2-1)*.4,v[g]=d}i.resume()}catch{i=null}},c=()=>{o||(o=Om(i,t,{dir:"music/"})),a=!0,o.play(0,1.2).then(()=>{a?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):o.stop(.1)}).catch(()=>{})},h=()=>{if(a=!1,o&&o.stop(),n){let _=n;n=null,_.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>_.all.forEach(v=>{try{v.stop()}catch{}}),2500)}},f=_=>{if(r=_,!i||!s)return;h();let v=i.createGain(),d=i.currentTime,g=[];v.gain.value=0,v.gain.setTargetAtTime(1,d,1.6),v.connect(t);let T=i.createBiquadFilter();T.type="lowpass",T.frequency.value=_==="athlon"?520:1300;let w=i.createGain();T.connect(w),w.connect(v),d2[_].forEach((E,L)=>{for(let U of[-3,4]){let W=i.createOscillator(),R=i.createGain(),D=i.createOscillator(),O=i.createGain();W.type=L?"triangle":"sine",W.frequency.value=E/(L?1:2),W.detune.value=U,R.gain.value=.017,D.frequency.value=.05+L*.023+(U>0?.011:0),O.gain.value=.013,D.connect(O),O.connect(R.gain),W.connect(R),R.connect(T),W.start(),D.start(),g.push(W,D)}});let A=i.createBufferSource(),y=i.createBiquadFilter(),x=i.createGain();A.buffer=e,A.loop=!0,y.type="lowpass",y.frequency.value=yf[_][0],x.gain.value=yf[_][1],A.connect(y),y.connect(x),x.connect(v),A.start(),g.push(A),n={g:v,all:g,n:x,f:y,k:_,ch:w},c()},u=(_,v,d,g,T)=>{let w=i.currentTime+v,A=i.createOscillator(),y=i.createGain();A.type=T||"sine",A.frequency.value=_,y.gain.setValueAtTime(0,w),y.gain.linearRampToValueAtTime(g,w+.012),y.gain.exponentialRampToValueAtTime(1e-4,w+d),A.connect(y),y.connect(t),A.start(w),A.stop(w+d+.05)},p=(_,v,d,g)=>{let T=i.currentTime,w=i.createBufferSource(),A=i.createBiquadFilter(),y=i.createGain();w.buffer=e,w.playbackRate.value=.8+Math.random()*.4,A.type="bandpass",A.frequency.value=_,A.Q.value=g||.8,y.gain.setValueAtTime(d,T),y.gain.exponentialRampToValueAtTime(1e-4,T+v),w.connect(A),A.connect(y),y.connect(t),w.start(T,Math.random()),w.stop(T+v)},m=()=>i&&s&&i.state==="running";return{start:l,world:f,stop:h,get tune(){return o&&o.now},get on(){return s},set(_){s=_,_?(l(),r&&f(r)):i&&(h(),i.suspend())},hide(_){i&&(_?i.suspend():s&&i.resume())},speed(_){m()&&n&&n.n.gain.setTargetAtTime(yf[n.k][1]*(1+_*.32),i.currentTime,.2)},step(_){m()&&p(170+Math.random()*60,.09,.1+_*.025,1.1)},jump(){m()&&p(520,.22,.1)},land(_){m()&&p(110,.2,Math.min(.5,.12+_*.04),.9)},bump(_){m()&&p(260+Math.random()*200,.12,Math.min(.4,.1+_*.04),2)},swish(){m()&&p(380,.7,.22,.5)},ring(){m()&&(p(1400,.7,.2,.6),u(587,0,.6,.06),u(880,.07,.7,.06))},lamp(_){if(!m())return;let v=[523.3,659.3,784,1046.5,1318.5];for(let d=0;d<=_+1;d++)u(v[d],d*.11,1.5,.12),u(v[d]*2,d*.11,.7,.03)},gate(){m()&&[261.6,392,523.3,659.3,784,1046.5].forEach((_,v)=>u(_,v*.09,2.2,.08,"triangle"))}}}var g2="vendor/rapier.js",bf=null,Vt=i=>document.getElementById(i),qm="triathlon-worlds-v1",Mf=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,x2=i=>Math.atan2(Math.sin(i),Math.cos(i)),Df={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050"]},Zs={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4",town:"\u753A\u306E\u4EBA"},Qm={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},sa=new URLSearchParams(location.search),Qe=ep(),ze=km(),me={tab:"night",world:"real",who:"rina",sound:!0,nights:{}};try{Object.assign(me,JSON.parse(localStorage.getItem(qm))||{})}catch{}var v2=sa.has("dev")||sa.get("world")==="athlon";v2||delete Df.athlon;sa.get("world")&&(me.world=sa.get("world"),me.tab="free");me.tab!=="free"&&(me.tab="night");(!me.nights||typeof me.nights!="object")&&(me.nights={});Df[me.world]||(me.world="real");(!Zs[me.who]||me.who==="town")&&(me.who="rina");var Zl=()=>{try{localStorage.setItem(qm,JSON.stringify(me))}catch{}},$n=null,jm=null,Wt=null,xn=null,Js=null,Ve="load",na=0,Af=0,Ks=0,Hm={},Et=null,Jm=null,ia=null,Sf="",Tf=0,_f=0,gn=null,ra=[],$l=(i,t)=>{Vt("say").textContent=i,Vt("say").style.opacity=1,Ks=t||3},ts=(i,t)=>{ra=[],$l(i,t)},gi=(i,t)=>{Ks>0?ra.push([i,t]):$l(i,t)},jl=(i,t)=>{for(let e of Vt(i).children)e.setAttribute("aria-pressed",e.dataset.v===t)},Bf={night:"\u7720\u308B\u3068\u3001\u3082\u30461\u3064\u306E\u753A\u306B\u3044\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function es(){jl("worlds",me.world),jl("who",me.who),jl("tabs",me.tab),Vt("snd").textContent=me.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",Vt("pnight").hidden=!Et,Vt("pfree").hidden=!!Et,Vt("back").textContent=Et?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",Ve!=="load"&&(Vt("go").textContent=y2()),Et&&(jl("cast",Et.who),Vt("limit").textContent=Et.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",Vt("limit").setAttribute("aria-pressed",!Et.limit),Vt("again").hidden=!Qs(Et)&&Et.night===1,Vt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var y2=()=>Et?Et.end?"\u6B21\u306E\u591C\u3078":Qs(Et)||Et.night>1||Et.t>5?`${Et.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function M2(i){let t=document.documentElement;t.style.setProperty("--bg",Mf(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Mf(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Mf(i.bg)}var Km=i=>Hm[i]||(Hm[i]=jm.make(i)),jr=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z);function As(){Wt&&Wt.space.free();let i=Et?Et.at:me.world;xn=dm(i),Wt=Mm(i,bf),Js&&af(Wt,Js.body),gn=null;let t=Et?Et.who:me.who;i==="tria"&&(Nm[t]||{}).power==="echo"&&(Wt.echo=Hd()),Et&&(Im(Wt,xn,Et,i),ia=null,Sf=""),$n.world(Wt),M2(Wt.w.pal),Et&&(Jm=Bm(i,Wt.w.pal,$n.base(Wt.w)),Tf=0,i==="home"&&Nf(Wt.w.gate,Wt.w.gate.yaw)),Qe.reset(Wt.b),Vt("dots").innerHTML=Wt.w.lights.map(()=>"<i></i>").join(""),Zm()}function Nf(i,t,e){gn={id:e||Cn[Et.who].partner,h:Km(e||Cn[Et.who].partner),s:{mode:"run",x:i.x,y:i.y,z:i.z,yaw:t,v:0}},$n.meet(gn.h)}var zf=()=>{gn=null,Qe.mid=null,$n.meet(null)};function Ef(){Js=Km(Et?Et.who:me.who),$n.setHero(Js),Wt&&af(Wt,Js.body)}var Zm=()=>{[...Vt("dots").children].forEach((i,t)=>{i.className=(Et?xn.lit.includes(t):t<xn.lit.length)?"on":""}),Vt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${xn.lit.length} / ${Wt.w.lights.length}`)},ns=()=>{Et&&(me.nights[Et.who]=Et),Zl()};function $m(i){me.tab=i,Et=i==="night"?Tm(me.nights[ql[0]],ql[0]):null}var Cf=[],Rf=null,Kl=0,tg=0;function Jr(i,t,e){Ve="talk",Zr.calm(),Cf=i,Kl=-1,Rf=t,Jr.each=e;for(let n of["bar","chips","act"])Vt(n).hidden=!0;Vt("ride").hidden=!0,Vt("say").style.opacity=0,ra=[],Ks=0,Vt("talk").hidden=!1,eg()}function eg(){if(++Kl>=Cf.length){Vt("talk").hidden=!0;let t=Rf;Rf=null,t();return}let i=Cf[Kl];Vt("talk").children[0].textContent=Zs[i.who],Vt("talk").children[1].textContent=i.text,tg=performance.now(),Jr.each&&Jr.each(Kl,i),Vt("talk").focus({preventScroll:!0})}Vt("talk").addEventListener("click",()=>{performance.now()-tg>200&&eg()});function _2(i){Ve="cut",Zr.calm(),Vt("fade").className="on",setTimeout(()=>{i(),Vt("fade").className=""},480)}function Ff(i,t,e){Ve="card",Zr.calm();let n=Vt("card").firstElementChild;n.innerHTML=`<h2 id="ct">${i}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...n.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{Vt("card").hidden=!0,e[r][2]()})),Vt("card").hidden=!1,n.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var th=i=>{gf(Et,i),ns(),_2(()=>{As(),Kr()})},Gm={tria:"\u5922\u306E\u753A",home:"\u671D\u306E\u99C5"};function ng(){Ff("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",Kr],...Object.keys(Gm).filter(i=>i!==Et.at&&Et.at!=="home").map(i=>{let t=Et.open.includes(i);return[Gm[i],t?`\u76EE\u3092\u3055\u307E\u3057\u3066\u3001${Zs[Cn[Et.who].partner]}\u306B\u4F1A\u3046`:"\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",()=>th(i),t]}),["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>Ss()]])}function w2(){if(Et.end&&Yl(Et),ns(),Et.at!=="real"){As(),Kr(),Et.at==="tria"&&Et.night>1&&ts(`${Et.night}\u3064\u3081\u306E\u591C`,3),gi(Qm[Wt.b.mode][Uf()],6);return}let i=Cn[Et.who],t=Wt.b,e=Wt.w.gate,n=i.start.map(r=>r.who).lastIndexOf(i.partner);t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw-1.9,Wt.space.move(t,!0),sg();let s={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};s.y=Wt.w.P.floor(s.x,s.z,t.y+1),ig(s,t.yaw+Math.PI),Jr([...i.start,{who:Et.who,text:i.real.gate}],()=>{gf(Et,"tria"),ns(),As(),Kr(),Vt("fade").className=""},r=>{r===n+2&&(Ve="dark",Vt("fade").className="on",setTimeout(zf,480))})}function ig(i,t){Nf(i,t);let e=Wt.b;e.yaw=jr(e,i),Qe.reset(e),Qe.yaw=e.yaw+1.25,Qe.pitch=.04,Qe.mid={x:(e.x+i.x)/2,y:i.y,z:(e.z+i.z)/2},Vt("top").hidden=!0,document.body.className="play"}var sg=()=>{me.sound&&(ze.start(),ze.world(Wt.w.sound))};function b2(){let i=Cn[Et.who],t=Wt.w.gate;ig(t,jr(t,Wt.b)),Jr(Cm(Et),()=>{Am(Et),ns();let e=Qs(Et),n=e>=3;Ff("\u671D\u306B\u306A\u3063\u305F",`<p>${i.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e}\u3064</p>`,[n?["\u984C\u306E\u753B\u9762\u3078","",()=>Ss()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{Yl(Et),th("tria")}],...n?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>Ss()]]])})}function A2(){let i=Rm(Et),t=Qs(Et);Yl(Et),ns(),eh(!1),Ff("\u671D\u306B\u306A\u3063\u305F",`<p>\u5BDD\u574A\u3057\u305F\u3002\u59CB\u767A\u306F\u3001\u3082\u3046\u51FA\u305F\u3042\u3068\u3002</p><p class="mail"><b>${Zs[i.who]}\u304B\u3089</b>${i.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002`:"\u307E\u305F\u3001\u5922\u306E\u7D9A\u304D\u3078\u3002"}</p>`,[[`${Et.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>th("tria")],["\u984C\u306E\u753B\u9762\u3078","",()=>Ss()]])}var Zr=ip({canvas:Vt("cv"),stick:Vt("stick"),button:Vt("act"),on:()=>Ve==="play",look:(i,t)=>Qe.look(i,t)}),Uf=()=>matchMedia("(pointer:coarse)").matches?1:0,eh=i=>{for(let t of["bar","chips","act"])Vt(t).hidden=!i;Vt("ride").hidden=!0};function Kr(){sg();let i=Ve==="card";if(Ve="play",document.body.className="play",Vt("top").hidden=!0,eh(!0),Vt("act").textContent=rg(),document.activeElement.blur(),!i&&(Qe.reset(Wt.b),ts(Et&&Et.at==="home"?`\u99C5\u3067\u3001${Zs[Cn[Et.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:Qm[Wt.b.mode][Uf()],7),Et&&Et.at!=="real"&&!xn.lit.length)){let t=Cn[Et.who][Et.at];if(Et.at==="home")for(let e of t.wake)gi(e,4);gi(t.enter,5),Wt.echo&&!Et.seen&&(Et.seen=!0,gi("\u7269\u306B\u8FD1\u3065\u304F\u3068\u62BC\u305B\u308B\u3002\u62BC\u3057\u305F\u529B\u306F\u3001\u5C11\u3057\u304A\u304F\u308C\u3066\u3001\u3082\u3046\u4E00\u5EA6\u3068\u3069\u304F",6))}}function Ss(i){Ve="top",Zr.calm(),zf(),document.body.className="",Vt("top").hidden=!1,eh(!1),Vt("say").style.opacity=0,ra=[],Vt("lead").textContent=i||Bf[me.tab],ze.stop&&ze.on&&S2(),As(),es(),Vt("go").focus({preventScroll:!0})}var S2=()=>{try{ze.stop()}catch{}},rg=()=>Wt.ride?Wt.ride.K.act:Wt.b.mode==="swim"?"\u5F37\u304F\u304B\u304F":"\u3068\u3076",og=()=>{Ve==="play"&&jd(Wt)},Vm=null;Vt("ride").addEventListener("click",()=>{og(),Vt("ride").blur()});addEventListener("keydown",i=>{i.code==="KeyF"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&og()});function T2(){let i=Bu(Wt),t=Wt.ride,e=t?t.off?"\u6B62\u307E\u308B\u2026":"\u304A\u308A\u308B":i?"\u306E\u308B":"",n=rg();Vt("ride").hidden=!e,e&&Vt("ride").firstChild.data!==e&&(Vt("ride").firstChild.data=e),Vt("act").textContent!==n&&(Vt("act").textContent=n),i&&i!==Vm&&Ks<=0&&$l(`${i.K.name}\u304C\u3042\u308B\u3002${Uf()?"\u300C\u306E\u308B\u300D":"F "}\u3067\u4E57\u308B`,3),Vm=i}var Xm={ride:i=>{ze.jump(),gi(i.ride==="scooter"?"\u5F15\u3044\u305F\u65B9\u3078\u9032\u3080\u3002\u968E\u6BB5\u306F\u306E\u307C\u308C\u306A\u3044":"\u81EA\u8EE2\u8ECA\u3054\u3068\u4E57\u3063\u305F\u3002\u6C34\u306E\u4E0A\u3082\u6E21\u308C\u308B",4)},noexit:()=>ts("\u3053\u3053\u3067\u306F\u3001\u304A\u308A\u308B\u6240\u304C\u306A\u3044",3),walk:()=>gi("\u706F\u306F\u3001\u304A\u308A\u3066\u81EA\u5206\u306E\u8DB3\u3067\u3068\u3082\u3059",4),light:i=>{if(Zm(),ze.lamp(xn.lit.length),!Et){ts(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${Wt.w.lights.length-xn.lit.length}\u3064`);return}gi(Cn[Et.who].tria.lit[i],4),ia={n:i,open:mf(Et)},ns()},open:()=>{Et||ts("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>ts("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{ze.swish(),ts("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},push:i=>{ze.bump(i.no?9:4),i.no&&Sf!=="heavy"&&(Sf="heavy",gi("\u91CD\u3044\u3002\u304A\u304F\u308C\u3066\u5C4A\u304F\u529B\u3068\u3001\u3044\u3063\u3057\u3087\u306B\u62BC\u305B\u308C\u3070",4))},echo:i=>i.both?ze.gate():ze.ring(),jump:()=>ze.jump(),land:i=>ze.land(i),bump:i=>ze.bump(i),swish:()=>ze.swish(),ring:()=>ze.ring(),gate:()=>{if(ze.gate(),Et){if(Et.at==="home")b2();else{let i=wm(Et.at);th(i)}return}Ve="end",setTimeout(()=>Ss("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Wm={x:0,y:0,z:0,hold:!1};function Pf(i){na+=i;let t=Wt.b;if(Ve==="play"){let e=Zr.read();t.mode!=="swim"&&e.qe&&Qe.look(-e.qe*1.9*i,0),uf(Wt,xn,Qe.steer(e,t.mode),i),Qe.step(t,e,i),Et&&E2(i);for(let n of Wt.ev.splice(0))Xm[n.type]&&Xm[n.type](n.v);ze.speed(t.v),Ve==="play"&&T2()}else if(Ve==="talk"){let e=t.yaw;uf(Wt,xn,Wm,i),t.yaw=e,Qe.step(t,Wm,i),Wt.ev.length=0}if(Js.set({...t,joy:t.joy>0},na,i),gn&&gn.h.set(gn.s,na,i),Ve==="play"&&Js.hit&&t.mode==="run"&&!t.air&&ze.step(t.v),Ks>0&&(Ks-=i)<=0){let e=ra.shift();e?$l(...e):Vt("say").style.opacity=0}}function E2(i){let t=Cn[Et.who],e=Wt.b,n=Wt.w.gate,s=Wt.ride?{wake:-1,recall:-1}:Lm(Et.who,Wt,xn,i);if(s.wake>=0&&(ze.ring(),ts(t.tria.wake[s.wake],4)),s.recall>=0&&ts(t.tria.recall[s.recall],4),ia&&Ks<=0){let{n:r,open:o}=ia,a=()=>{o&&(gi(t.tria.open,4),gi("\u671D\u3078\u3082\u3069\u308B\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",5))};if(ia=null,gn&&!Wt.ride&&js(Wt.w.lights[r],e)<9){P2(t.tria.chat[r],a);return}a()}(Tf-=i)<0&&(Tf=.5,$n.light(Jm(Sm(Et))),Math.floor(Et.t/5)!==Math.floor((Et.t-.5)/5)&&ns(),Et.at==="tria"&&C2(),_f=Et.at!=="tria"||xn.lit.length||!Wt.w.lights.some(r=>!r.awake&&js(r,e)<Ql[e.mode])?0:_f+.5,_f===7&&gi(t.hint,5)),bm(Et,i)&&A2()}function C2(){let i=-1,t=75;if(Wt.w.lights.forEach((n,s)=>{let r=js(n,Wt.b);r<t&&(t=r,i=s)}),i<0){gn&&zf();return}let e=Wt.w.lights[i];if(!gn||gn.n!==i){let n=R2(e);Nf(n,jr(n,e),zm[i]),gn.n=i}t<14&&(gn.s.yaw=jr(gn.s,Wt.b))}var R2=i=>{let t=i.from[0],e=Math.atan2(t[0]-i.x,t[2]-i.z)+1.9,n=Wt.w.P,s={x:i.x+Math.sin(e)*2.6,z:i.z+Math.cos(e)*2.6};return s.y=n.floor(s.x,s.z,i.y+1),s};function P2(i,t){let e=Wt.b,n=gn.s;n.yaw=jr(n,e),Qe.mid={x:(e.x+n.x)/2,y:(e.y+n.y)/2,z:(e.z+n.z)/2},Qe.yaw=jr(e,n)+1.25,Qe.pitch=.04,Qe.k=1,Jr(i,()=>{Qe.mid=null,Qe.reset(e),Ve="play",eh(!0),document.activeElement.blur(),t()})}function Ym(i,t,e){let n=Vt(i);if(n.hidden=!t,!t)return;let s=Wt.b;n.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),n.querySelector("path").setAttribute("transform",`rotate(${(-x2(Math.atan2(t.x-s.x,t.z-s.z)-Qe.yaw)*57.2958).toFixed(1)})`)}function If(i){if(Qe.place($n.cam,Wt,i,Ve==="top",na),$n.draw(Wt,xn,na,i),Ve!=="play")return;let t=_m(Wt,xn),e=t.n>=0?Wt.w.lights[t.n]:null,n=e&&e.awake===!1,s=n&&js(e,Wt.b)<Ql[Wt.b.mode];Ym("near",e&&t,r=>s?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":n?`${e.name||"\u706F"}\u306E\u307B\u3046\u3078 ${r}m`:`\u706F\u307E\u3067 ${r}m`),Vt("near").firstElementChild.style.display=s?"none":"",Ym("door",Xl(xn)&&ff(Wt),r=>`${Et&&Et.at!=="tria"?"\u99C5":"\u9580"}\u307E\u3067 ${r}m`)}var Lf=2,Jl=0,wf=0,Of=()=>$n.size(innerWidth,innerHeight,Lf);function ag(i){requestAnimationFrame(ag);let t=i-Af,e=Math.min(.05,t/1e3);Af=i,!(document.hidden||!Wt)&&(++wf>40&&t<300&&(Jl+=(t-Jl)*.04,Jl>30&&Lf>.8&&wf>100&&(Lf-=.4,wf=0,Jl=0,Of())),Pf(e),If(e))}Vt("cast").innerHTML=ql.map(i=>`<button data-v="${i}" ${Cn[i]?"":"disabled"}><b>${Zs[i]}</b><span>${Cn[i]?"\u3053\u306E\u4EBA\u306E\u591C\u3092\u6B69\u304F":"\u6E96\u5099\u4E2D"}</span></button>`).join("");Vt("worlds").innerHTML=Object.entries(Df).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");Vt("who").innerHTML=Object.entries(Zs).filter(([i])=>i!=="town").map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");Vt("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||Ve!=="top"||t.parentNode.id==="cast")return;if(t.parentNode.id==="tabs"){if(me.tab===t.dataset.v)return;$m(t.dataset.v),Zl(),Vt("lead").textContent=Bf[me.tab],As(),Ef(),es();return}let e=t.parentNode.id==="who"?"who":"world";me[e]!==t.dataset.v&&(me[e]=t.dataset.v,Zl(),es(),e==="who"?Ef():As())});Vt("go").addEventListener("click",()=>{Ve==="top"&&(Et?w2():Kr())});Vt("back").addEventListener("click",()=>Et?ng():Ss());Vt("limit").addEventListener("click",()=>{Et.limit=!Et.limit,ns(),es()});Vt("again").addEventListener("click",i=>{if(i.target.dataset.sure){delete i.target.dataset.sure;let t=Et.limit;Et=pf(Et.who),Et.limit=t,ns(),As(),es()}else es(),i.target.dataset.sure=1,i.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});Vt("snd").addEventListener("click",()=>{me.sound=!me.sound,Zl(),es(),ze.set(me.sound),me.sound&&ze.world(Wt.w.sound),Vt("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&Ve==="play"&&(Et?ng():Ss())});addEventListener("resize",()=>$n&&Of());document.addEventListener("visibilitychange",()=>ze.hide(document.hidden));Vt("piano").textContent=Um;(async()=>{$m(me.tab),Vt("lead").textContent=Bf[me.tab],es();try{$n=tp(Vt("cv"))}catch{Vt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([$p("frame.bin?v=4"),import(new URL(g2,location.href).href)]);jm=i,bf=t.default,await bf.init()}catch(i){Vt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}me.sound||ze.set(!1),Of(),As(),Ef(),Ve="top",Vt("go").disabled=!1,es(),window.__tri={V:$n,C:Qe,inp:Zr,tick:Pf,draw:If,play:Kr,title:Ss,snd:ze,get G(){return Wt},get S(){return xn},get mode(){return Ve},get N(){return Et},get friend(){return gn}},sa.has("still")?(Pf(1/60),If(1/60)):requestAnimationFrame(i=>{Af=i,ag(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
