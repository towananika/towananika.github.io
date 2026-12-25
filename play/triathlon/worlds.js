(()=>{var pg=Object.create;var Wf=Object.defineProperty;var mg=Object.getOwnPropertyDescriptor;var gg=Object.getOwnPropertyNames;var xg=Object.getPrototypeOf,vg=Object.prototype.hasOwnProperty;var Yf=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Yn=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var yg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of gg(t))!vg.call(n,s)&&s!==e&&Wf(n,s,{get:()=>t[s],enumerable:!(i=mg(t,s))||i.enumerable});return n};var qn=(n,t,e)=>(e=n!=null?pg(xg(n)):{},yg(t||!n||!n.__esModule?Wf(e,"default",{value:n,enumerable:!0}):e,n));var yl=Yn((HS,vl)=>{(function(n){"use strict";let t=(u,p,g)=>u.map((b,y)=>b+p[y]*(g??1)),e=(u,p)=>u.map((g,b)=>g-p[b]),i=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],o=(u,p,g)=>u.map((b,y)=>b+(p[y]-b)*g),a=(u,p,g)=>u+(p-u)*g,l=(u,p,g)=>Math.max(p,Math.min(g,u)),c={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function h(u,p,g){let b=s(o(p,s(t(u,p,.42)),g)),y=i(b,u),d=l(y,-.342,.588),x=s(r(u,[1,0,0])),E=e(b,u.map(A=>A*y)),w=i(E,x)>.02?s(E):x;return s(t(w.map(A=>A*Math.sqrt(1-d*d)),u,d))}function f(u,p){let g=u.q,b=s(g.sp),y=(k,F,M)=>{let S=[Math.cos(F),M||0,-Math.sin(F)],B=i(k,S);return s(e(S,[k[0]*B,k[1]*B,k[2]*B]))},d=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),x=y(b,g.pt||0,(g.pdrop||0)*.6),E={};E.pel=[0,0,0],E.wai=t(E.pel,b,c.lo);let w=s(g.ch),A=y(w,g.tw||0,-(g.pdrop||0)*.5),v=r(A,w),m=s(g.hd);E.che=t(E.wai,w,c.up),E.nec=t(t(E.che,s(o(w,m,.4)),c.neck),v,.008),E.hea=t(t(E.nec,m,c.head*.92),[0,0,1],.012);for(let[k,F]of[["L",1],["R",-1]]){let M=g["g"+k]||0,S=s(g["a"+k]),B=Math.max(0,S[1]+.25);E["sh"+k]=t(t(t(E.che,A,(c.sh-B*.022)*F),w,-.034+B*.05+(g.br||0)*.02),v,M),E["el"+k]=t(E["sh"+k],S,c.ua);let C=s(g["f"+k]);E["wr"+k]=t(E["el"+k],C,c.fa),E["fd"+k]=C,E["ha"+k]=t(E["wr"+k],C,.075),E["hi"+k]=t(t(E.pel,d,c.hip*F),b,-.03);let P=s(g["t"+k]),G=s(g["s"+k]);E["kn"+k]=t(E["hi"+k],P,c.thigh),E["an"+k]=t(E["kn"+k],G,c.shin);let j=g["p"+k],$=g["y"+k]||0,q=[Math.sin($),0,Math.cos($)],tt=s(e(q,[G[0]*i(q,G)*.3,G[1]*i(q,G)*.3,G[2]*i(q,G)*.3])),J=g["d"+k]?s(g["d"+k]):h(G,q,l(j,0,1)),K=s(r([1,0,0],J));!g["d"+k]&&K[1]>0&&Math.abs(K[1])>.02&&j<.2&&K.forEach((at,ot)=>K[ot]=-at);let it=i(K,G)<0?K.map(at=>-at):K;E["fw"+k]=J,E["so"+k]=it,E["tw"+k]=g["e"+k]?s(g["e"+k]):s(t(J,it,-.62*l(j,0,1)*(G[2]<-.1&&G[1]<-.5?1:.25))),E["he"+k]=t(t(E["an"+k],J,-.052),it,c.ank),E["ba"+k]=t(t(E["an"+k],J,.098),it,c.ank),E["to"+k]=t(E["ba"+k],E["tw"+k],.062),E["b0"+k]=E["he"+k],E["b1"+k]=t(E["ba"+k],it,.004),E["b2"+k]=E["to"+k]}let T=9;for(let k of["b0L","b1L","b2L","b0R","b1R","b2R"])T=Math.min(T,E[k][1]);u.lo!=null&&(T=u.lo);let I=g.w>=0?a(E.anL[2],E.anR[2],g.w):0,U=Math.cos(u.yaw),X=Math.sin(u.yaw),R=Math.cos(u.bank||0),L=Math.sin(u.bank||0),O=k=>{let F=k[1]-T,M=k[0]*R-F*L,S=k[0]*L+F*R,B=k[2]-I;return[M*U+B*X+p[0],S,-M*X+B*U+p[2]]},_=O([0,0,0]),D=k=>e(O(k),_),z={},V=/^(so|fw|tw|fd)[LR]$/;for(let k in E)z[k]=V.test(k)?D(E[k]):O(E[k]);z.low=T,z.up=D(b),z.left=D(x),z.cu=D(w),z.cl=D(A),z.cf=D(v),z.pf=D(r(x,b)),z.hu=D(m);let W=g.hy||0,N=[Math.sin(W),0,Math.cos(W)],H=i(m,N);return z.hf=D(s(e(N,m.map(k=>k*H)))),z.bodyL=D([1,0,0]),z.ground=[p[0],0,p[2]],z}n.LightJoints={L:c,joints:f},typeof vl<"u"&&vl.exports&&(vl.exports=n.LightJoints)})(typeof window<"u"?window:globalThis)});var cp=Yn((GS,Ml)=>{(function(n){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},i=n.LightJoints||typeof Yf<"u"&&yl();function s(r,o,a,l){let c=l!=null&&n.LightActs&&n.LightPeople?n.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,h=a||0,f=Object.assign({},c,{ch:[c.ch[0],c.ch[1],c.ch[2]-.012*h],br:.25*h});return i.joints({q:f,yaw:o||0,bank:0},[0,0,0])}n.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Ml<"u"&&Ml.exports&&(Ml.exports=n.LightStand)})(typeof window<"u"?window:globalThis)});var lp=Yn((XS,_l)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=.39,s=.395,r=.078,o=.07,a=.098,l=9.8,c=.052,h=.062,f=(F,M,S)=>Math.max(M,Math.min(S,F)),u=(F,M,S)=>F+(M-F)*S,p=F=>(F=f(F,0,1),F*F*(3-2*F)),g=F=>(F%1+1)%1,b=F=>{let M=Math.hypot(...F)||1;return F.map(S=>S/M)},y=(F,M,S)=>b(F.map((B,C)=>u(B,M[C],S)));function d(F,M){let S=0;for(;S<F.length-2&&F[S+1][0]<=M;)S++;let B=F[S],C=F[S+1],P=F[S-1]||[2*B[0]-C[0],B[1]],G=F[S+2]||[2*C[0]-B[0],C[1]],j=C[0]-B[0],$=f((M-B[0])/j,0,1),q=(C[1]-P[1])/(C[0]-P[0])*j,tt=(G[1]-B[1])/(G[0]-B[0])*j,J=$*$,K=J*$;return(2*K-3*J+1)*B[1]+(K-2*J+$)*q+(-2*K+3*J)*C[1]+(K-J)*tt}let x={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},E=F=>Math.min(.62+.205*F,1.6+.051*F),w=F=>Math.min(.95,.59+.055*F),A=5.4,v=(i+s)*.997,m=64,T=.17,I=-.27,U=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function X(F,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},x,F),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:T,b:2,g:!0},R:{z:I,b:22,g:!0}}}}function R(F,M){let S=U[0],B=U[1],C=p(M),P=u(S.px,B.px,C);F.on=!1,F.set=C,F.f.L.z=T-P,F.f.R.z=I-P,F.slope=0,F.load=1,F.f.L.b=u(S.bL,B.bL,C),F.f.R.b=u(S.bR,B.bR,C),F.px=P*F.size}function L(F){F.on=!0,F.t=0,F.ph=.5,F.acc=.9,F.f.L.g=!0,F.f.R.g=!1,F.f.L.len=F.f.L.z+.5,F.f.L.z0=F.f.L.z,F.f.R.u0=.5,F.f.L.b0=null}let O=(F,M,S,B)=>4+1.55*Math.max(0,F-5.5)+Math.atan(M/l)/t+Math.atan(.0049*S*Math.abs(S)/l)/t+B*(B>0?26:17),_=F=>-.05-.27*Math.max(0,F.acc)+.16*Math.max(0,-F.acc)+(F.CL||w(F.v))*.47,D=F=>p(Math.max(0,F.acc)/.5),z=3.9;function V(F,M,S){let B=Math.max(0,M.v)/F.size;F.t+=S,F.v=B,F.acc+=(f((M.a||0)/A,-.6,1)-F.acc)*(1-Math.exp(-S/.1)),F.slope+=((M.slope||0)-F.slope)*(1-Math.exp(-S/.15)),F.tired=M.tired||0;let C=F.slope;F.SL=u(E(B),Math.min(E(B),Math.max(.6,B/z)),F.on?D(F):0)*F.st.len*(1-.6*C)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),F.CL=w(B)*(1+1.2*C)*(1+.1*F.tired),F.sd=f(F.CL/(2*F.SL),.12,.42);let P=B*S,G=F.ph;F.hit="";let j=M.hop;if(F.pre=0,F.leap){let $=F.leap;F.sd=$.c2/2,F.ph+=S*(1-$.c2)/2/$.tf,Math.floor(F.ph*2)>$.n&&(F.leap=null,F.abs=1,F.absT=$.tf)}else{let $=f(F.sd*2,.05,.98),q=g(F.ph*2);if(F.abs&&q>$&&(F.abs=0),j&&j.id!==F.did&&F.on){let J=j.d/F.size,K=g($-q),it=Math.max(0,Math.round(J/F.SL-K)),at=(K+it)*F.SL;at>.12&&(F.SL*=f(J/at,.84,1.18)),it===0&&q<$&&(F.pre=1,F.preT=j.tf)}F.ph+=P/(2*F.SL);let tt=g(F.ph*2);F.pre&&tt>=$&&(F.leap={tf:j.tf,c2:$,n:Math.floor(F.ph*2)},F.did=j.id,F.pre=0)}for(let $ of["R","L"]){let q=$==="R"?0:.5,tt=g(F.ph+q),J=g(G+q),K=F.f[$];tt<J&&(K.g=!0,K.out=!1,K.z=_(F),K.z0=K.z,K.len=F.CL,F.hit=$==="R"?"right":"left",F.n++),K.g&&(K.z-=P,K.s=f((K.z0-K.z)/K.len,0,1),(K.out||K.z<=K.z0-K.len||tt>=Math.max(F.sd,.44))&&(K.g=!1,K.u0=Math.min(tt,.6)))}}let W=(F,M)=>(M*15+4*(1-p(F/.25)))*(1-p((F-.3)/.2))+(58+8*M)*Math.pow(p((F-.34)/.86),1.05);function N(F,M,S,B,C){let P=Math.atan(C||0);B-=F*(C||0);let G,j,$,q;do G=M*t-P,j=F-a*Math.cos(G)+o*Math.sin(G)-S,$=B-(a*Math.sin(G)+o*Math.cos(G)+.004),q=Math.hypot(j,$),M+=.4;while(q>v&&j<0&&M<m);let tt=q>v;return q=f(q,.3,v),{th:(Math.atan2(j,$)+Math.acos(f((i*i+q*q-s*s)/(2*i*q),-1,1)))/t,out:tt,kn:180-Math.acos(f((i*i+s*s-q*q)/(2*i*s),-1,1))/t,b:G}}function H(F,M){M=M||{};let S=F.st,B=F.v,C=Math.max(0,F.acc),P=Math.max(0,-F.acc),G=M.tired||0,j=F.on&&M.dig||0,$=j*(1-G*.28),q=D(F),tt=F.on?p((j-.62)/.34)*(1-G*.25)*(1-.6*q):0,J=M.br||0,K=F.slope,it=F.sd,at=f(B/6.5,0,1.1),ot=g(F.ph),dt=U[0],ut=U[1],yt=S.rd||{},It=qt=>u(dt[qt],ut[qt]+(yt[qt]||0),F.set),Lt=F.on?p(F.t/.42):0,et=Math.cos(e*2*ot),At=F.on?f(.35+B/4,0,1):0,Et=O(B*F.size,F.acc*A*F.size,M.wind==null?B*F.size:M.wind,K)+S.lean+15*q+2.2*et*at,Vt=Et*.93-3*et*at+G*4+$*1.5-J*2.2,vt=Math.min(Et*.42,22)-4+G*2.5*(1+Math.sin(e*2*ot)*.8)-J*1.5*(j+G)+S.head,de=.17*At*S.twist*Math.cos(e*(ot-.8))*(1+C*.5+$*.2),Yt=-de*(1.75+.95*$+.45*tt+.4*G),Gt=F.SL/Math.max(1.2,B),Z=g(ot*2),Y=f(it*2,.05,.98),ct=Gt*Y,wt=F.leap?F.leap.tf:Gt-ct,xt=F.leap?Math.sin(Math.PI*f((Z-Y)/(1-Y),0,1)):0,Pt=l*wt/2,Rt=.835-.085*C-.012*G,pt=(Z-Y)/(1-Y)*wt,gt=qt=>Math.min(.1,l*qt/2*ct/Math.PI*1.1),Ct=Math.min(.05,Pt*ct/Math.PI*1.25+.006)*S.bounce*(1+G*.3),Ht=p(Z/Y),nt=F.pre?u(Ct,Math.max(Ct,gt(F.preT)),Ht):F.abs?u(Math.max(Ct,gt(F.absT)),Ct,Ht):Ct,mt=Math.sin(Math.PI*f(Z/Y,0,1));F.load=F.on?Z<Y?1+nt*Math.pow(Math.PI/ct,2)/l*mt:0:1;let _t=Z<Y?Rt-nt*mt:Rt+(Pt*pt-l*pt*pt/2)*(F.leap?1:S.bounce);Et+=3*xt,Vt-=2*xt,Lt<1&&(Et=u(It("sp"),Et,Lt),Vt=u(It("ch"),Vt,Lt),vt=u(It("hd"),vt,Lt),de=u(It("pt"),de,Lt),Yt=u(It("tw"),Yt,Lt),_t=u(It("Y"),_t,Lt));let St=Z<Y?Math.sin(Math.PI*Z/Y):0,Nt=ot<.5?-1:1,zt=Nt*(.022*St*at+.03*G*Math.sin(Math.PI*Z))*Lt,$t=Nt*.07*St*at*Lt,Mt={w:-1,hy:0,ph:ot,amp:1,roll:0,pt:de,tw:Yt,pdrop:$t,px:F.on?0:F.px||0},ce=(qt,ye)=>[qt,-Math.cos(ye),Math.sin(ye)],Jt=(25+5.6*Math.min(B,7.6))*S.knee*(1-G*.13)+C*6+$*(19-15*q)+tt*9+K*90,Ft=(52+10*Math.min(B,7.4))*S.kick*(1-G*.07)-C*24+$*8+tt*6;for(let[qt,ye,An]of[["R",-1,0],["L",1,.5]]){let we=F.f[qt],Es=g(ot+An),tr=[Math.sin(ye*.05),0,Math.cos(.05)],er=-.03*Math.sin(Et*t)-Math.sin(de)*r*ye,nr=_t-.03*Math.cos(Et*t),Ze,Pn,In;Mt["y"+qt]=ye*.05;let ir=Ye=>[tr[0]*Math.cos(Ye),-Math.sin(Ye),Math.cos(Ye)];if(we.g){F.on&&(we.b=F.n<1&&qt==="L"?u(we.b0=we.b0==null?we.b:we.b0,62,p((we.s||0)/.95)):W(we.s||0,C)+60*K*(1-p((we.s||0)/.3)));let Ye=N(we.z,we.b,er,nr,K);Ze=Ye.th,Pn=Ye.kn,In=ir(Ye.b),we.th=Ze,we.kn=Pn,we.ba=Ye.b,we.out=Ye.out&&F.on&&we.z<0,Mt["e"+qt]=[tr[0],K-.02,1],Mt["p"+qt]=f(Ye.b/1.1,0,1)}else{let Ye=we.u=f((Es-(we.u0||0))/(1-(we.u0||0)),0,1),Q=.17*At*S.twist*Math.cos(e*(An-.8+(ye<0,0)))*(1+C*.5),st=N(_(F),W(0,C)+60*K,-.03*Math.sin(Et*t)-Math.sin(Q)*r*ye,Rt-.03,K),ft={th:we.th,kn:we.kn};if(ft.th==null){let le=N(we.z,we.b,er,nr,K);ft.th=we.th=le.th,ft.kn=we.kn=le.kn}let lt=Math.max(Jt,st.th+8),ht=Math.max(Ft,ft.kn+10);Ze=d([[-.1,ft.th+7],[0,ft.th],[.1,ft.th+1-6*tt],[.3,u(ft.th,lt,.36-.05*tt)],[.55,lt*.94],[.68,lt],[.84,u(lt,st.th,.45)],[1,st.th],[1.1,st.th-9]],Ye),Pn=d([[-.1,ft.kn-4],[0,ft.kn],[.14,u(ft.kn,ht,.6-.12*tt)],[.36,ht],[.56,ht*.9],[.76,u(ht,st.kn,.55)],[.92,Math.max(9,u(ht,st.kn,.97))],[1,st.kn],[1.1,st.kn+6]],Ye),xt&&(Es>.5?(Ze+=20*xt,Pn=Math.max(8,Pn-6*xt)):(Ze-=9*xt,Pn+=16*xt));let Dt=we.ba==null?we.b*t:we.ba,Wt=st.b,Bt=.045*Math.sin(Math.PI*f(Ye,0,1)),Ut=0,Kt,Zt;do{let le=(Ze-Pn)*t,Qt=le+(88-36*Math.exp(-Ye*9))*t;In=y(y([tr[0]*.8,-Math.cos(Qt),Math.sin(Qt)],ir(Dt),1-p(Ye/.22)),ir(Wt),p((Ye-.66)/.34)),Zt=y([tr[0],K-.02,1],In,p(Ye/.16));let he=nr-i*Math.cos(Ze*t)-s*Math.cos(le),Fe=Math.hypot(In[0],In[2]),Se=-o*Fe*(In[2]<0?-1:1);Kt=Math.min(he+Se-c*In[1],he+Se+a*In[1],he+Se+a*In[1]+h*Zt[1])-Bt-K*(er+i*Math.sin(Ze*t)+s*Math.sin(le)),Kt<0&&(Ze+=Math.min(3,-Kt*90),Pn+=Math.min(6,-Kt*180))}while(Kt<-.001&&++Ut<14);Mt["p"+qt]=.2,Mt["e"+qt]=Zt}Mt["d"+qt]=In,Mt["t"+qt]=ce(-ye*.05+ye*.03*G,Ze*t),Mt["s"+qt]=ce(-ye*.015,(Ze-Pn)*t);let ss=Math.cos(e*(Es-.29)),Wn=ss*(1+.3*$*(1-ss*ss)),Cs=-ye*(M.bend||0),Rs=(14+26*at+C*15+$*25+tt*12)*S.arm*(1-G*.16)*(Cs>0?1+.22*Cs:1+.32*Cs),to=k(F,qt),Bi=-13-27*q+Rs*(1-.24*q)*Wn+(Wn>0?3:0)-4*$,sr=93+S.elbow+(11+24*$)*Math.max(0,Wn)+11*Math.min(0,Wn)-14*Math.exp(-Math.pow((Wn+.1)/.35,2))-G*6-$*10*Math.max(0,-Wn),eo=.16+.12*Math.max(0,-Wn)+G*.16+S.out+.12*Math.max(0,Cs)+.2*xt,rr=F.on?p(F.t/.3):0;Bi=u(to[0],Bi,rr),eo=u(to[1],eo,rr),sr=u(to[2],sr,rr);let ca=(Bi+sr)*t;Bi*=t,Mt["a"+qt]=[ye*eo,-Math.cos(Bi),Math.sin(Bi)],Mt["f"+qt]=[-ye*u(.05,.42,f(.5+Wn*.5,0,1))*u(.3,1,rr),-Math.cos(ca),Math.sin(ca)],Mt["g"+qt]=Wn*.03*at}return Mt.br=J*.9+G*.7+j*.25,Mt.lo=-_t,Mt.sp=[zt,Math.cos(Et*t),Math.sin(Et*t)],Mt.ch=[-zt*.7+(M.turn||0),Math.cos(Vt*t),Math.sin(Vt*t)],Mt.hd=[zt*.3+Math.sin(e*ot)*(.03*G+.05*G*j),Math.cos(vt*t),Math.sin(vt*t)],Mt}let k=(F,M)=>U[0].arm["a"+M].map((S,B)=>u(S,U[1].arm["a"+M][B]+(F.st.rd&&B!==1?B?F.st.rd.el||0:(M==="L"?-1:1)*(F.st.rd.arm||0):0),F.set));n.LightStride={create:X,stand:R,go:L,step:V,pose:H,STYLE:x,AMAX:A,stepLen:E,contact:w,lean:O},typeof _l<"u"&&_l.exports&&(_l.exports=n.LightStride)})(typeof window<"u"?window:globalThis)});var hp=Yn((WS,wl)=>{(function(n){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],i=["pt","tw","pdrop","hy"],s=e.length*3+i.length,r={},o=l=>r[l]||(r[l]=Int8Array.from(typeof atob=="function"?atob(t[l][1]):Buffer.from(t[l][1],"base64").toString("binary"),c=>c.charCodeAt(0)));function a(l,c){let h=o(l),f=t[l][0],u=Math.max(0,Math.min(f-1.001,c*t[l][2])),p=Math.floor(u),g=u-p,b=d=>(h[p*s+d]+(h[(p+1)*s+d]-h[p*s+d])*g)/126,y={pL:0,pR:0};return e.forEach((d,x)=>{y[d]=[b(x*3),b(x*3+1),b(x*3+2)]}),i.forEach((d,x)=>{y[d]=b(e.length*3+x)*2}),y}n.LightActs={at:a,secs:l=>t[l][0]/t[l][2]},typeof wl<"u"&&wl.exports&&(wl.exports=n.LightActs)})(typeof window<"u"?window:globalThis)});var up=Yn((YS,bl)=>{(function(n){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},i={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,x)=>Object.assign({},x==="body"?t:x==="wear"?i:e,(s[d]||{})[x]);function o(d,x){let E=Math.pow(d.H/159,.35),w=x.leftUpperLeg[1],A=x.leftFoot[1],v=x.leftLowerLeg[1],m=x.neck[1],T=x.head[1],I=(d.H/100-E*(1.59-T)-A*E)/((v-A)*d.leg*d.shin+(w-v)*d.leg+(m-w)*d.tor+(T-m)*d.nk),U=(E+I)/2,X={hips:[I*d.hi*1.045,I*d.tor,I*(1+(d.hi-1)*.8)],spine:[I*d.wa*1.03,I*d.tor,I*(1+(d.wa-1)*.9)],chest:[I*(d.wa+d.ch)/2*1.05,I*d.tor,I*d.ch*1.05],upperChest:[I*d.ch*1.05,I*d.tor,I*d.ch*1.05],neck:[I*(1+(d.ch-1)*.4),I*d.nk,I],head:[E,E,E]};for(let R of["left","right"])X[R+"Shoulder"]=[I*(1+(d.sh-d.ch)*2.2+(d.ch-1)),I,I],X[R+"UpperArm"]=[I*d.arm,I*d.gA,I*d.gA],X[R+"LowerArm"]=[I*d.arm,I*d.gF,I*d.gF],X[R+"Hand"]=[U,U,U],X[R+"UpperLeg"]=[I*d.gT,I*d.leg,I*d.gT],X[R+"LowerLeg"]=[I*d.gC,I*d.leg*d.shin,I*d.gC],X[R+"Foot"]=X[R+"Toes"]=[E,E,E];return X}let a=(d,x,E)=>{let w=o(r(d,"body"),x),A=x.leftUpperLeg[1],v=x.leftLowerLeg[1],m=x.leftFoot[1];return((A-v)*w.leftUpperLeg[1]+(v-m)*w.leftLowerLeg[1]+m*w.leftFoot[1])/A/E};function l(d,x,E,w,A){let v=o(r(d,"body"),w),m=a(d,w,A),T=x.length,I={},U=[],X=[];x.forEach((H,k)=>{I[H]=k,U[k]=E[H]==null?-1:I[E[H]],X[k]=v[H].map(F=>F/A)});let R=x.map(H=>w[H]),L=x.map(()=>[0,0,0]),O=["left","right"].map(H=>({u:I[H+"UpperLeg"],l:I[H+"LowerLeg"],f:I[H+"Foot"],t:I[H+"Toes"],b:[w[H+"Toes"][0],0,w[H+"Toes"][2]]})),_=(H,k,F)=>{let M=k*12,S=[0,0,0];for(let B=0;B<3;B++)S[B]=H[M+B*4]*F[0]+H[M+B*4+1]*F[1]+H[M+B*4+2]*F[2]+H[M+B*4+3];return S},D=(H,k,F)=>{let M=k*12,S=R[k];for(let B=0;B<3;B++)H[M+B*4+3]=F[B]-(H[M+B*4]*S[0]+H[M+B*4+1]*S[1]+H[M+B*4+2]*S[2])},z=(H,k,F,M)=>{let S=k*12,B=F[1]*M[2]-F[2]*M[1],C=F[2]*M[0]-F[0]*M[2],P=F[0]*M[1]-F[1]*M[0],G=F[0]*M[0]+F[1]*M[1]+F[2]*M[2],j=1/(1+G),$=[G+B*B*j,B*C*j-P,B*P*j+C,B*C*j+P,G+C*C*j,C*P*j-B,B*P*j-C,C*P*j+B,G+P*P*j];for(let q=0;q<3;q++){let tt=H[S+q],J=H[S+4+q],K=H[S+8+q];for(let it=0;it<3;it++)H[S+it*4+q]=$[it*3]*tt+$[it*3+1]*J+$[it*3+2]*K}},V=(H,k)=>[H[0]-k[0],H[1]-k[1],H[2]-k[2]],W=H=>Math.hypot(H[0],H[1],H[2]),N=H=>{let k=W(H)||1;return[H[0]/k,H[1]/k,H[2]/k]};return H=>{let k=O.map(S=>_(H,S.u,R[S.u])),F=O.map(S=>_(H,S.f,S.b));for(let S=0;S<T;S++){let B=S*12,C=U[S],P=R[S],G=L[S];if(C<0){let j=_(H,S,P);G[0]=j[0],G[1]=j[1],G[2]=j[2]}else{let j=C*12,$=R[C];for(let q=0;q<3;q++)G[q]=L[C][q]+H[j+q*4]*(P[0]-$[0])+H[j+q*4+1]*(P[1]-$[1])+H[j+q*4+2]*(P[2]-$[2])}for(let j=0;j<3;j++)for(let $=0;$<3;$++)H[B+j*4+$]*=X[S][$];D(H,S,G)}let M=[0,1,2].map(S=>(m*(k[0][S]+k[1][S])-L[O[0].u][S]-L[O[1].u][S])/2);for(let S=0;S<T;S++)for(let B=0;B<3;B++)L[S][B]+=M[B],H[S*12+B*4+3]+=M[B];return O.forEach((S,B)=>{let C=L[S.u],P=L[S.l],G=L[S.f],j=_(H,S.f,S.b),$=W(V(P,C)),q=W(V(G,P)),tt=[0,1,2].map(et=>m*F[B][et]+G[et]-j[et]),J=V(tt,C),K=Math.min(W(J),($+q)*.9998),it=N(J),at=V(P,C),ot=at[0]*it[0]+at[1]*it[1]+at[2]*it[2],dt=N(at.map((et,At)=>et-it[At]*ot)),ut=($*$+K*K-q*q)/(2*K),yt=Math.sqrt(Math.max(0,$*$-ut*ut)),It=C.map((et,At)=>et+it[At]*ut+dt[At]*yt),Lt=C.map((et,At)=>et+it[At]*K);z(H,S.u,N(V(P,C)),N(V(It,C))),z(H,S.l,N(V(G,P)),N(V(Lt,It))),D(H,S.u,C),D(H,S.l,It);for(let et of[S.f,S.t])for(let At=0;At<3;At++)H[et*12+At*4+3]+=Lt[At]-G[At]}),H}}let c=d=>{let x=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/x,d[1]/x,d[2]/x]},h=(d,x,E)=>c(d.map((w,A)=>w+(x[A]-w)*E));function f(d,x){let E=r(x,"move"),w=Object.assign({},d),A=Math.PI/180;for(let[T,I]of[["L",1],["R",-1]])w["a"+T]=h([I*.2,-.97,.05],d["a"+T],E.arm),w["f"+T]=h([I*.05,-.96,.27],d["f"+T],E.arm);w.sp=h([0,1,0],d.sp,E.body),w.ch=h([0,1,0],d.ch,E.body),w.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*E.turn;let v=E.head*A,m=w.hy;w.hd=c(d.hd.map((T,I)=>T+[Math.sin(m),0,Math.cos(m)][I]*Math.tan(v)));{let T=Math.hypot(w.hd[0],w.hd[2]),I=Math.atan2(T,w.hd[1]),U=26*A,X=U*Math.tanh(I/U),R=T>1e-4?Math.sin(X)/T:0;w.hd=[w.hd[0]*R,Math.cos(X),w.hd[2]*R]}return w}let u=d=>Math.atan2(Math.sin(d),Math.cos(d)),p=(d,x,E)=>{let w=Object.assign({},d);for(let A in x){let v=x[A],m=d[A];w[A]=Array.isArray(v)?Array.isArray(m)?c(m.map((T,I)=>T+(v[I]-T)*E)):v:typeof m=="number"||m==null?(m||0)+(A==="hy"||A==="pt"||A==="tw"?u(v-(m||0)):v-(m||0))*E:v}return w},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},b=null;function y(d,x,E){let w=n.LightActs,A=r(x,"move"),v=w.secs("wait"),m=1.6,T=(E*A.tempo+40-A.late)%(v+m),I=Math.min(1,T/1.2,Math.max(0,v-T)/1.2);if(I<=0)return d;let U=I*I*(3-2*I),X=w.at("wait",T),R=Object.assign({},d);b=b||w.at("wait",0);for(let L in g){let O=U*g[L]*(L==="sp"||L==="ch"?A.body:L==="hd"?1:A.arm);R[L]=c(d[L].map((_,D)=>_+(X[L][D]-b[L][D])*O))}return R.hy=(d.hy||0)+.5*Math.tanh(u(X.hy-b.hy)*A.turn/.5)*U,R.tw=(d.tw||0)+u(X.tw-b.tw)*U*A.body*.6,R}n.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:l,move:f,blend:p,sway:y},typeof bl<"u"&&bl.exports&&(bl.exports=n.LightPeople)})(typeof window<"u"?window:globalThis)});var fp=Yn((qS,Al)=>{(function(n){"use strict";let e=Math.PI*2,i=(d,x,E)=>Math.max(x,Math.min(E,d)),s=d=>(d=i(d,0,1),d*d*(3-2*d)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),l=(d,x)=>({wear:x||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(d||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),c=(d,x)=>{let E=Math.cos(x),w=Math.sin(x),A=d[1]*E-d[2]*w;d[2]=d[1]*w+d[2]*E,d[1]=A};function h(d,x,E,w){let A=Math.max(1,Math.ceil(w/.006)),v=w/A,m=e*o.f,T=x.on&&x.v>.8?i(x.load,0,4)-1:0,I=x.tired||0;for(let O=0;O<A;O++)d.sv+=(T*9.8-m*m*d.s-2*o.z*(1-I*.3)*m*d.sv)*v,d.s+=d.sv*v,d.h+=(d.s-d.h)*(1-Math.exp(-v/.045));let U=Math.PI/180,X=i(d.s,-.035,.045),R=i(d.h,-.035,.045),L=1+I*.4;c(E.ch,X*o.chest*L*U),c(E.hd,R*o.nod*L*U);for(let O of r)E["f"+O][1]-=X*o.arm;return d.br=-X*o.sh,E}function f(d,x,E,w,A){let v=d.o,m=v.l;d.a||(d.a=x.slice());let T=Math.max(1,Math.ceil(A/.008)),I=A/T,U=d.a,X=0;for(let R=0;R<3;R++)X=Math.max(X,Math.abs(x[R]-U[R]));if(X>.5){d.a=x.slice();return}d.w||(d.w=d.x.map(R=>R.map((L,O)=>L+U[O])));for(let R=1;R<=T;R++){let L=x.map((_,D)=>U[D]+(_-U[D])*R/T),O=L;for(let _=0;_<2;_++){let D=d.w[_],z=d.v[_],V=D.slice();for(let N=0;N<3;N++){let H=L[N]-(N===1?m*(_+1):0),k=(N===1?-9.8:0)+E[N]*v.drag*(1+_*.35)-w[N]-v.c*z[N]-v.k*(D[N]-H);z[N]+=k*I,D[N]+=z[N]*I}let W=Math.hypot(D[0]-O[0],D[1]-O[1],D[2]-O[2])||1;if(W>m)for(let N=0;N<3;N++)D[N]=O[N]+(D[N]-O[N])*m/W;for(let N=0;N<3;N++)z[N]=i((D[N]-V[N])/I,-9,9);O=D}}d.a=x.slice();for(let R=0;R<2;R++)for(let L=0;L<3;L++)d.out[R][L]=d.w[R][L]-x[L]+(L===1?m*(R+1):0)}let u=(d,x)=>d>0?x*Math.tanh(d/x):d;function p(d,x,E){d.out.forEach((w,A)=>{let v=d.o.l/.17*(A+1),m=w[0]*x+w[2]*E,T=w[0]*E-w[2]*x,I=u(m,.022*v),U=Math.sign(T)*u(Math.abs(T),.055*v);w[0]=I*x+U*E,w[2]=I*E-U*x,w[1]=u(w[1],.03*v+.6*Math.max(0,-I))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function b(d,x,E,w){let A=Math.max(E,g.idle),v=Math.hypot(x[0],x[2]),m=Math.min(1,w*6),T=d.flow;if(v>.05){T[0]+=(x[0]/v-T[0])*m,T[1]+=(x[2]/v-T[1])*m;let U=Math.hypot(T[0],T[1])||1;T[0]/=U,T[1]/=U}T[2]=(T[2]+w*(g.wave[0]+g.wave[1]*A)/Math.sqrt(d.wear.topW))%(e*100);let I=U=>g.max*A*A/(A*A+g.half*U);d.flap[0]+=(I(d.wear.topW)-d.flap[0])*m,d.flap[1]+=(I(d.wear.legW)*.8-d.flap[1])*m,d.flap[2]=i(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function y(d,x,E,w,A,v){if(!A)return d;let m=x.v*(x.size||1),T=Math.sin(w),I=Math.cos(w),U=x.wf==null?m:x.wf,X=x.ws||0,R=Math.hypot(U,X),L=R*U,O=R*X,_=[-T*L+I*O,.1*L,-I*L-T*O],D=(x.acc||0)*5.4,z=x.al||0,V=[T*D+I*z,0,I*D-T*z],W=d.tm=(d.tm||Math.random()*9)+A,N=R*R*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(_[1]+=N,_[0]+=I*N*.6,_[2]-=T*N*.6,f(d.hair,E.hea,_,V,A),p(d.hair,T,I),f(d.cloth,E.pel,_,V,A),b(d,_,R,A),v===0)return d;let H=x.tired||0,k=x.slope||0,F=i(x.load||0,0,4)/3.4,M=x.on&&m>.5?1:0;return r.forEach((S,B)=>{let C=x.f[S],P=C.g&&M,G=C.s||0,j=C.u||0,$=d.act[S],q=d.sh[S],tt=(dt,ut,yt)=>s((yt-dt)/(ut-dt)),J=1+.3*Math.max(0,x.acc),K=M?P?[F*(1.05-tt(.4,.95,G))*J+Math.max(0,-k)*2.5,.6*(1-tt(.1,.6,G)),F*(.35+.75*tt(.15,.55,G))*J+Math.max(0,k)*2.5]:[.3*tt(.6,.85,j)+.2*(1-tt(.1,.4,j)),.85*tt(.6,.85,j),.35*tt(.8,1,j)]:[x.set*.6,x.set*.3,x.set*.6];for(let dt=0;dt<3;dt++){let ut=i(K[dt],0,1.15);$[dt]+=(ut-$[dt])*(1-Math.exp(-A/(ut>$[dt]?.022:.05)))}if(P&&!d.was[S]){let dt=o.shake[2]*i(m/6.5,0,1.2)*(1+H*.25-k*2);q[1]-=dt,q[3]-=dt*.8}d.was[S]=P;let it=Math.max(1,Math.ceil(A/.004)),at=A/it;for(let dt=0;dt<it;dt++)for(let ut of[0,2]){let yt=ut?$[2]:Math.max($[0],$[1]),It=e*(o.shake[0]+4*yt);q[ut+1]+=(-It*It*q[ut]-2*(o.shake[1]+.2*yt)*It*q[ut+1])*at,q[ut]+=q[ut+1]*at}let ot=v??1;for(let dt=0;dt<3;dt++){let ut=d.mu[B*4+dt],yt=q[dt===2?2:0]*ot;ut[0]=o.bulge[dt]*$[dt]*ot,ut[1]=T*yt*-.35,ut[2]=yt,ut[3]=I*yt*-.35}}),d}n.LightWeight={create:l,body:h,soft:y,P:o,F:g},typeof Al<"u"&&Al.exports&&(Al.exports=n.LightWeight)})(typeof window<"u"?window:globalThis)});var dp=Yn((QS,Sl)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=.39,s=.395,r=.078,o=.07,a=.098,l=.052,c=(i+s)*.999,h=.62,f=(T,I,U)=>Math.max(I,Math.min(U,T)),u=(T,I,U)=>T+(I-T)*U,p=T=>(T=f(T,0,1),T*T*(3-2*T)),g=T=>(T%1+1)%1;function b(T,I){let U=0;for(;U<T.length-2&&T[U+1][0]<=I;)U++;let X=T[U],R=T[U+1],L=T[U-1]||[2*X[0]-R[0],X[1]],O=T[U+2]||[2*R[0]-X[0],R[1]],_=R[0]-X[0],D=f((I-X[0])/_,0,1),z=(R[1]-L[1])/(R[0]-L[0])*_,V=(O[1]-X[1])/(O[0]-X[0])*_,W=D*D,N=W*D;return(2*N-3*W+1)*X[1]+(N-2*W+D)*z+(-2*N+3*W)*R[1]+(N-W)*V}let y={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=T=>.36+.24*T,x=(T,I)=>({ph:.1,k:0,v:0,SL:.6,size:I||1,st:Object.assign({},y,T),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function E(T,I,U,X){I=Math.max(0,I)/T.size,T.v=I,T.k+=((I>.12?1:0)-T.k)*(1-Math.exp(-U/.22)),T.slope+=((X||0)-T.slope)*(1-Math.exp(-U/.3)),T.SL=d(I)*T.st.len*(1-.5*Math.abs(T.slope));let R=T.ph;T.ph+=I*U/(2*T.SL),T.hit="";for(let[L,O]of[["right",0],["left",.5]])g(T.ph+O)<g(R+O)&&(T.hit=L)}let w=T=>T<.09?-17*(1-p(T/.09)):T<.36?0:52*Math.pow(p((T-.36)/.36),1.15);function A(T,I){let U=I*t;return U<0?[T-l+l*Math.cos(U)+o*Math.sin(U),o*Math.cos(U)-l*Math.sin(U)]:[T+a-a*Math.cos(U)+o*Math.sin(U),a*Math.sin(U)+o*Math.cos(U)]}function v(T,I,U,X){let R=T-U,L=X-I,O=Math.hypot(R,L);return O=f(O,.3,c),{th:(Math.atan2(R,L)+Math.acos(f((i*i+O*O-s*s)/(2*i*O),-1,1)))/t,kn:180-Math.acos(f((i*i+s*s-O*O)/(2*i*s),-1,1))/t}}function m(T,I){let U=T.st,X=T.k,R=g(T.ph),L=2*T.SL,O=T.slope,_=Math.cos(e*R),D=I||0,z=u(.862,.853+.021*U.bounce*Math.cos(e*2*(R-.31))-Math.max(0,O)*.05,X),V=.085*U.twist*X*Math.cos(e*(R-.98)),W=-V*.9,N=U.sp+2.2*X+O*40,H=N*.6-1.2*D,k=-.017*X*Math.sin(e*(R+0)),F=.05*X*Math.sin(e*(R-.04)),M={w:-1,hy:0,ph:R,amp:1,roll:0,pt:V,tw:W,pdrop:-F,px:0},S=(G,j)=>[G,-Math.cos(j),Math.sin(j)],B=z-.03,C=.5*h*L*.98;T.load=1;for(let[G,j,$]of[["R",-1,0],["L",1,.5]]){let q=g(R+$),tt=-Math.sin(V)*r*j-.03*Math.sin(N*t),J=T.f[G],K,it,at,ot=et=>{let At=w(et),Et=A(C-et*L-.035,At),Vt=O*Et[0];return Object.assign(v(Et[0],Et[1]+Vt,tt,B),{b:At})};if(J.g=q<h,q<h){let et=ot(q);K=et.th,it=et.kn,at=et.b,J.s=q/h}else{let et=(q-h)/(1-h),At=ot(h),Et=ot(h-.03),Vt=ot(0),vt=A(C-.035,-17),de=(At.kn-Et.kn)/.03*(1-h),Yt=(At.th-Et.th)/.03*(1-h),Gt=Math.max(60,At.kn+14)+Math.max(0,O)*90;it=b([[-.12,At.kn-de*.12],[0,At.kn],[.32,Gt],[.55,Gt*.78],[.8,u(Gt,Vt.kn,.72)],[1,Vt.kn],[1.1,Vt.kn+2]],et),K=b([[-.12,At.th-Yt*.12],[0,At.th],[.32,u(At.th,Vt.th+6,.62)],[.62,Vt.th+6+Math.max(0,O)*60],[.85,Vt.th+3],[1,Vt.th],[1.1,Vt.th-2]],et),at=u(u(At.b,4,p(et/.5)),-17,p((et-.45)/.5)),J.s=1,J.u=et}let dt=v(-.02+j*.012,o,tt,B);K=u(dt.th,K,X),it=u(dt.kn,it,X),at=u(0,at,X);let ut=at*t-Math.atan(O)*(q<h?1:.5);M["t"+G]=S(j*u(.03,-.045,X)-k*.4,K*t),M["s"+G]=S(j*-.012*X-k*.4,(K-it)*t),M["d"+G]=[Math.sin(j*.09)*Math.cos(ut),-Math.sin(ut),Math.cos(ut)];{let et=q<h?1-p((at-2)/-6):1-p((q-h)/.12),At=M["d"+G];M["e"+G]=[u(At[0],j*.09,et),u(At[1],O,et),u(At[2],1,et)]}M["p"+G]=0,M["y"+G]=j*.09;let yt=Math.cos(e*(q-.52)),It=(yt>0?17:21)*yt*U.arm*X-3,Lt=14+U.elbow+(yt>0?17:5)*yt*X*U.arm+3;M["a"+G]=[j*(.15+U.out),-Math.cos(It*t),Math.sin(It*t)],M["f"+G]=[j*-.02,-Math.cos((It+Lt)*t),Math.sin((It+Lt)*t)],M["g"+G]=.01*yt*X}M.br=D*.35,M.lo=-z,M.sp=[k,Math.cos(N*t),Math.sin(N*t)],M.ch=[-k*.9,Math.cos(H*t),Math.sin(H*t)];let P=U.hd+1.2*X*Math.cos(e*2*(R-.1));return M.hd=[k*.3,Math.cos(P*t),Math.sin(P*t)],M}n.LightGait={create:x,step:E,pose:m,stepLen:d,SD:h},typeof Sl<"u"&&Sl.exports&&(Sl.exports=n.LightGait)})(typeof window<"u"?window:globalThis)});var Wo=Yn((n3,Pl)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=typeof Pl<"u"&&Pl.exports,s=i?yl():n.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(_,D){let z=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(_,D)}finally{Object.assign(s.L,z)}}let a=(_,D,z)=>Math.max(D,Math.min(z,_)),l=(_,D,z)=>_+(D-_)*z,c=_=>(_=a(_,0,1),_*_*(3-2*_)),h=_=>(_%1+1)%1,f=(_,D)=>1-Math.exp(-_/D);function u(_,D,z,V,W){let N=2/V,H=N*W,k=1/(1+H+.48*H*H+.235*H*H*H),F="~"+D,M=_[D]-z,S=((_[F]||0)+N*M)*W;_[F]=((_[F]||0)-N*S)*k,_[D]=z+(M+S)*k}let p=(_,D,z)=>_.map((V,W)=>V+D[W]*(z??1)),g=(_,D)=>_.map((z,V)=>z-D[V]),b=(_,D)=>_[0]*D[0]+_[1]*D[1]+_[2]*D[2],y=_=>Math.hypot(_[0],_[1],_[2]),d=_=>{let D=y(_)||1;return _.map(z=>z/D)},x=(_,D)=>[_[1]*D[2]-_[2]*D[1],_[2]*D[0]-_[0]*D[2],_[0]*D[1]-_[1]*D[0]],E=(_,D,z)=>_.map((V,W)=>V+(D[W]-V)*z);function w(_,D){D=h(D);let z=_.length,V=z-1;for(let J=0;J<z;J++)_[J][0]<=D&&(V=J);D<_[0][0]&&(V=z-1);let W=J=>{let K=Math.floor(J/z),it=_[(J%z+z)%z];return[it,it[0]+K]},[N,H]=W(V),[k,F]=W(V+1),[M,S]=W(V-1),[B,C]=W(V+2),P=D<H?D+1:D,G=F-H,j=(P-H)/G,$=j*j,q=$*j,tt=[];for(let J=1;J<N.length;J++){let K=(N[J]-M[J])/(H-S),it=(k[J]-N[J])/G,at=(B[J]-k[J])/(C-F),ot=(yt,It,Lt,et)=>yt*It<=0?0:(Lt+et)*3/((2*et+Lt)/yt+(et+2*Lt)/It),dt=ot(K,it,H-S,G)*G,ut=ot(it,at,G,C-F)*G;tt.push((2*q-3*$+1)*N[J]+(q-2*$+j)*dt+(-2*q+3*$)*k[J]+(q-$)*ut)}return tt}function A(_,D,z,V,W){let N=g(D,_),H=d(N),k=a(y(N),Math.abs(z-V)+.02,(z+V)*.9995),F=(z*z+k*k-V*V)/(2*z*k),M=Math.sqrt(Math.max(0,1-F*F)),S=d(g(W,H.map(G=>G*b(W,H)))),B=p(H.map(G=>G*F),S,M),C=B.map(G=>G*z),P=H.map(G=>G*k);return[B,d(g(P,C))]}let v=(_,D,z)=>{let V=[Math.cos(D),z||0,-Math.sin(D)];return d(g(V,_.map(W=>W*b(_,V))))};function m(_,D,z){let V=d(_.sp),W=d(_.ch),N=v(W,_.tw||0,-(_.pdrop||0)*.5),H=x(N,W),k=Math.max(0,z[1]+.25);return p(p(p(p(V.map(F=>F*r.lo),W,r.up),N,(r.sh-k*.022)*D),W,-.034+k*.05+(_.br||0)*.02),H,_[D>0?"gL":"gR"]||0)}function T(_,D){let z=d([Math.cos(_.pt||0),_.pdrop||0,-Math.sin(_.pt||0)]);return p(z.map(V=>V*r.hip*D),d(_.sp),-.03)}function I(_,D,z,V){let W=d(g(z,[D*.15,.35,0])),N=W;for(let H=0;H<4;H++)[W,N]=A(m(_,D,W),z,r.ua,r.fa,V);return[W,N]}function U(_,D,z){if(z<=0)return _;if(z>=1)return D;let V=Object.assign({},_);for(let W in D){let N=_[W],H=D[W];V[W]=Array.isArray(H)?Array.isArray(N)?d(E(N,H,z)):H:typeof H=="number"?l(typeof N=="number"?N:H,H,z):H}return V}let X=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,R=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function L(_){let D=_.size||1,z=_.off||[0,0,0],V=_.tip||0,W=_.bank||0,N=Math.atan(_.slope||0),H=_.yaw||0,k=_.at||[0,0,0],F=Math.cos(V),M=Math.sin(V),S=Math.cos(W),B=Math.sin(W),C=Math.cos(N),P=Math.sin(N),G=Math.cos(H),j=Math.sin(H),$=q=>{let[tt,J,K]=q;return[J,K]=[J*F-K*M,J*M+K*F],[tt,J]=[tt*S+J*B,J*S-tt*B],[J,K]=[J*C+K*P,K*C-J*P],[tt*G+K*j,J,K*G-tt*j]};return{dir:$,pt:q=>p($([(q[0]+z[0])*D,(q[1]+z[1])*D,(q[2]+z[2])*D]),k)}}function O(_,D){let z=o({q:_,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let W in z)V[W]=R.test(W)?D.pt(z[W]):X.test(W)?D.dir(z[W]):z[W];return V}n.TriCore={D:t,TAU:e,L:r,clamp:a,mix:l,ss:c,cyc:h,ease:f,soft:u,add:p,sub:g,dot:b,len:y,norm:d,cross:x,lerp:E,loop:w,reach:A,arm:I,hip:T,shoulder:m,blend:U,frame:L,place:O,joints:o},i&&(Pl.exports=n.TriCore)})(typeof window<"u"?window:globalThis)});var _p=Yn((i3,Il)=>{(function(n){"use strict";let t=typeof Il<"u"&&Il.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},i={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,l=159,c=(A,v)=>{let m=i[v],T=A.frame*A.frame,I=r[v]?A.muU:A.muL,U=Math.max(.25,A.fat*(1+A.low*s[v]));return[m[0]*T,m[1]*I,m[2]*U,m[3]*(.75+.25*T)]},h=A=>A.reduce((v,m)=>v+m,0),f=A=>A[0]*e.bone+A[1]*e.mus+A[2]*e.fat+A[3]*e.org,u=A=>{A=Object.assign({},o,A);let v={};for(let m in i)v[m]=Math.sqrt(h(c(A,m))/h(i[m]))*(m==="hi"&&A.pel||1);return v},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},g={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},b={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},y=[.4151,.5754,.4559,.3612,.4416];function d(A){A=Object.assign({H:l,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,A);let v=A.H/l,m={nk:1,tor:A.tor,arm:A.arm,leg:A.leg,shin:A.leg*A.shin},T={},I=[0,0,0,0],U=0,X=0,R=g[A.sex],L=b[A.sex]||y;for(let M in p){let[S,B,C]=p[M],P=R?R[M]:S,G=B?B.split(" "):null,j=G?G.map(K=>c(A,K)):[[.15,.25,.12,.48]],$=G?G.map(K=>i[K]):j,q=h($.map(f)),tt=(M==="head"?Math.pow(v,1.05):v*v*v)*m[C]*(M==="trunk"?.6+.4*A.sh:1),J=a*P/100*tt*h(j.map(f))/q;T[M]=J,U+=J,[e.bone,e.mus,e.fat,e.org].forEach((K,it)=>{let at=a*P/100*tt*h(j.map(ot=>ot[it]))*K/q;I[it]+=at,it===1&&(M==="thigh"||M==="shank")&&(X+=at)})}let O=.353*A.leg,_=.415*A.leg*A.shin,D=.101,z=.47*A.tor,V=A.H/100/(1.59+(O+_-.768)+(z-.47)),W=(D+_+O)*V,N=W+z*V,H={head:N+.17*V,trunk:N-L[0]*(z+.03)*V,upperArm:N-(.05+L[1]*.22*A.arm)*V,foreArm:N-(.05+.22*A.arm+L[2]*.215*A.arm)*V,hand:N-(.05+.435*A.arm+.05)*V,thigh:W-L[3]*O*V,shank:(D+_*(1-L[4]))*V,foot:.04},k=0;for(let M in T)k+=T[M]*H[M];let F=X/(.55*v);return{mass:U,height:A.H/100,bmi:U/Math.pow(A.H/100,2),com:k/U,leg:W,radius:.19*v*A.sh,fat:I[2]/U,muscle:I[1]/U,power:F/U,parts:T,tissue:{bone:I[0],muscle:I[1],fat:I[2],other:I[3]}}}let x=d({}).power,E=A=>{let v=d(A);return v.power/=x,v},w={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};n.TriBody={CUT:i,BASE:o,girths:u,body:E,MADE:w,DEN:e},t&&(Il.exports=n.TriBody)})(typeof window<"u"?window:globalThis)});var wp=Yn((s3,Ll)=>{(function(n){"use strict";let t=typeof Ll<"u"&&Ll.exports,e=t?Wo():n.TriCore,{clamp:i,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],l=a.length,c=.37,h={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,u=(E,w)=>E<w?E/w*c:c+(E-w)/(1-w)*(1-c),p=(E,w,A)=>r(h[E],u(s(w),A))[0]/f,g=()=>({act:{L:new Float32Array(l),R:new Float32Array(l)},a0:{L:0,R:0}});function b(E,w,A,v){v=v||{};let m=w.v*(w.size||1),T=w.on&&m>.5?o((m-.5)/1.8):0,I=i(.62+.13*m,.6,1.5)*.92,U=i((v.acc||0)/4,-1,1),X=v.slope||0;for(let[R,L]of[["R",0],["L",.5]]){let O=s(w.ph+L),_=w.sd||.3,D=O>.8||O<.2?I:.55+.45*I,z=E.act[R],V=F=>p(F,O,_)*D,W=Math.cos(e.TAU*(O-.29)),N=-Math.sin(e.TAU*(O-.29)),H=O<_?Math.sin(Math.PI*O/_):0,k=[V("glut")*(1+.4*Math.max(0,U)+2.5*Math.max(0,X)),V("quad")*(1+.35*Math.max(0,-U)+1.5*Math.abs(X)),V("ham")*(1+.3*Math.max(0,U)),V("calf")*(1+.35*Math.max(0,U)+1.8*Math.max(0,X)),V("shin"),V("psoas")*(1+.3*Math.max(0,U)),.12+.38*I*Math.max(0,N-.3*W),.12+.45*I*Math.max(0,-N+.3*W),.28+.18*I*Math.max(0,W),.1+.25*I*Math.max(0,-N),.18+.4*I*H,.15+.35*I*Math.max(0,Math.sin(e.TAU*O))];for(let F=0;F<l;F++){let M=i(k[F],0,1)*T+.04*(1-T);z[F]+=(M-z[F])*(1-Math.exp(-A/(M>z[F]?.02:.045)))}}return E}let y=(E,w)=>{for(let A of["L","R"])for(let v=0;v<l;v++)E.act[A][v]+=(.04-E.act[A][v])*(1-Math.exp(-w/.15))},d=(E,w,A)=>{let v=i(1-Math.abs(E-w)/A,0,1);return v*v*(3-2*v)};function x(E,w,A,v,m,T){let I=Math.abs(E),U=o(v*1.1+.4),X=o(-v*1.1+.4);if(/UpperLeg$/.test(T)&&w<.8){let R=(.868-w)/.353,L=d(R,.55,.52);return U>X?[1,L*U]:[2,L*X]}if(/LowerLeg$/.test(T)){let R=(.515-w)/.415;return X>U*.9?[3,d(R,.3,.42)*X]:[4,d(R,.36,.4)*U]}if(/^hips$|UpperLeg$/.test(T))return v<0?[0,d(w,.865,.11)*X]:[5,d(w,.86,.09)*U*(I>.03?1:.3)];if(/UpperArm$/.test(T)){let R=(I-.109)/.22;return R<.32?[v>0?6:7,d(R,.1,.34)]:m>-.1&&v>-.3?[8,d(R,.62,.38)]:[9,d(R,.58,.42)]}return/Shoulder$/.test(T)?[v>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(T)?v<-.25?[10,d(w,1.12,.2)*X*(I<.11?1:.5)]:I>.055?[11,d(w,1.05,.12)]:[11,.35*d(w,1.03,.1)]:[0,0]}n.TriMuscle={NAMES:a,N:l,EMG:h,at:p,create:g,step:b,rest:y,where:x},t&&(Ll.exports=n.TriMuscle)})(typeof window<"u"?window:globalThis)});var bp=Yn((r3,Dl)=>{(function(n){"use strict";let t=typeof Dl<"u"&&Dl.exports,e=t?Wo():n.TriCore,{D:i,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,sub:p,norm:g,lerp:b,reach:y,arm:d}=e,x={cad:1,sway:1,heel:0,knee:0,head:0},E=.145,w=78*i,A=.012,v=.105,m=.336,T=.268,I=.405,U=.575,X=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([q,tt])=>q/tt),R=q=>q,L=(q,tt)=>15+18*Math.cos(s*(q-.75))+(tt?tt.heel:0),O=(q,tt)=>[0,E*Math.cos(s*q),E*Math.sin(s*q)].map((J,K)=>J+tt[K]),_=(q,tt,J)=>{let K=tt*i,it=[Math.sin(J)*Math.cos(K),-Math.sin(K),Math.cos(J)*Math.cos(K)],at=[0,-Math.cos(K),-Math.sin(K)];return[u(u(q,it,-.098),at,-(r.ank+A)),it]},D=(q,tt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(q[1]-tt[1],q[2]-tt[2]),2))/(2*r.thigh*r.shin),-1,1))/i,z={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(q,tt)=>{let J=K=>[0,Math.cos(K*i),Math.sin(K*i)];q.sp=J(tt[0]),q.ch=J(tt[1]),q.hd=J(tt[2])},W=(()=>{let q={pt:0,tw:0,pdrop:0};V(q,z.lo);let tt=e.hip(q,1),J=.5,K=1,it=dt=>{let ut=180;for(let yt=0;yt<60;yt++)ut=Math.min(ut,D([0,dt*Math.sin(w)+tt[1],-dt*Math.cos(w)+tt[2]],_(O(yt/60,[0,0,0]),L(yt/60),0)[0]));return ut};for(let dt=0;dt<40;dt++){let ut=(J+K)/2;it(ut)>37?J=ut:K=ut}let at=[0,J*Math.sin(w),-J*Math.cos(w)],ot=Object.assign({},q);return V(ot,z.aero),{pel:at,lo:u(at,e.shoulder(q,1,[0,-.6,.8])),aero:u(at,e.shoulder(ot,1,[0,-.9,.3]))}})();function N(q,tt,J,K){let it=(J+K)/(r.ua+r.fa),at=.422*it,ot=-.3*it,dt=[.17,q[1]+ot,q[2]+Math.sqrt(at*at-ot*ot-.03*.03)],ut=u(tt,[-.03,-J*Math.cos(20*i),J*Math.sin(20*i)]);return{hood:dt,pad:ut,bar:u(ut,[-.03,.035,K*.98])}}let H=Object.assign({crank:E,seat:u(W.pel,[0,-.098,-.015]),foot:v,wheel:m,bb:T},N(W.lo,W.aero,r.ua,r.fa)),k=(q,tt,J,K,it)=>{q.G=Object.assign({},H,N(tt,J,K,it))},F=(q,tt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},x,q),up:0,hover:0,stop:1,on:0,G:H,size:tt||1});function M(q,tt,J){let K=Math.max(0,tt.v||0),it=(Lt,et,At)=>f(q,Lt,et,At*1.6,J);q.v=K,q.w+=K*J/m,q.gt-=J;let at=Lt=>K/(s*m*X[Lt])*60,ot=78*q.st.cad*(tt.stand>.5?.82:1),dt=96*q.st.cad;q.gt<=0&&(at(q.g)>dt&&q.g<X.length-1?(q.g++,q.gt=.45):at(q.g)<ot&&q.g>0&&(q.g--,q.gt=.45));let ut=K<.35;it("stop",ut?1:0,.22);let yt=tt.coast||tt.air||ut,It=yt?0:at(q.g)/60;if(yt){let Lt=ut?0:.25,et=ut?1:.5,At=c((Lt-q.ph)/et)*et;q.cad=Math.min(q.cad+J*2,At<.004?0:Math.max(.12,Math.min(1.6,At*5))),q.ph+=Math.min(At,q.cad*J),At<.004&&(q.cad=0)}else it("cad",It,.12),q.ph+=q.cad*J;it("lean",o(tt.lean||0,0,1),.3),it("hover",tt.air?1:0,.1),it("up",o(Math.max(tt.stand||0,tt.air?.55:0),0,1),.22),it("on",yt?0:1,.2)}let S=q=>.07*q.st.sway*l(q.up)*q.on*Math.sin(s*q.ph)+.07*l(q.stop),B=q=>T/q.size;function C(q){let tt=S(q),J=Math.cos(tt),K=Math.sin(tt),it=B(q);return at=>{let ot=at[0],dt=at[1]+it;return[ot*J+dt*K,dt*J-ot*K,at[2]]}}function P(q){let tt=q.G,J=l(q.up),K=l(q.lean)*(1-J),it=l(q.stop),at=l(q.hover),ot={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(q.w*.05),pt:0,tw:0,gL:0,gR:0},dt=q.ph,ut=Math.sin(s*dt),yt=q.on,It=q.st,Lt=Gt=>a(a(a(z.lo[Gt],z.aero[Gt],K),z.up[Gt],J),[16,24,4][Gt],it)+(Gt===2?It.head:0)+(Gt<2?6*at:0);V(ot,[Lt(0)+J*yt*2*Math.cos(s*2*dt),Lt(1),Lt(2)]),ot.pt=.035*yt*(1+J)*Math.cos(s*dt),ot.tw=-.03*yt*(1+1.6*J)*Math.cos(s*dt),ot.pdrop=.03*yt*ut*(1+J);let et=B(q),At=u(W.pel,[0,et,0]),Et=[0,et+W.pel[1]+.02+.022*Math.cos(s*2*(dt-.14))*yt-.05*at,a(-.06,-.12,at)],Vt=[.03,.845,.03],vt=b(b(At,Et,J),Vt,it);vt[0]+=-.028*J*yt*ut,q.pel=vt;let de=C(q),Yt=Gt=>p(de(Gt),vt);for(let[Gt,Z,Y]of[["R",-1,0],["L",1,.5]]){let ct=c(dt+Y),wt=Z*.06,xt=a(L(ct,It),14,1-yt)+7*J*yt+at*4,Pt=Yt(u(O(ct,[0,0,0]),[Z*v,0,0])),[Rt,pt]=_(Pt,xt,wt);if(Z>0&&it>0){let[_t,St]=_([.2-vt[0],A*0-vt[1],.1-vt[2]],2,.16);Rt=b(Rt,_t,it),Rt[1]+=.1*Math.sin(Math.PI*it),pt=g(b(pt,St,it))}let[gt,Ct]=y(e.hip(ot,Z),Rt,r.thigh,r.shin,[Z*(.05+It.knee)+Z*.03*J,.35,1]);ot["t"+Gt]=gt,ot["s"+Gt]=Ct,ot["d"+Gt]=pt,ot["e"+Gt]=pt,ot["p"+Gt]=0,ot["y"+Gt]=wt;let Ht=b(tt.hood,tt.bar,K);Ht[1]+=.05*Math.sin(Math.PI*K),q.hand=Ht;let nt=Yt([Z*Ht[0],Ht[1],Ht[2]]),mt=b([Z*.75,-1,-.3],[Z*.35,-1,.1],K);[ot["a"+Gt],ot["f"+Gt]]=d(ot,Z,nt,mt)}return ot.lo=-vt[1],ot}let G=(q,tt,J)=>e.frame({size:tt.unit?1:q.size,off:J,bank:tt.bank,slope:tt.slope,yaw:tt.yaw,at:tt.at}),j=(q,tt,J)=>e.place(tt,G(q,J,q.pel||u(W.pel,[0,B(q),0])));function $(q,tt){let J=q.G,K=C(q),it=G(q,tt),at=q.size,ot=(et,At,Et)=>it.pt(K([et,At,Et])),dt=m/at,ut=dt-T/at,yt={size:at,radius:m,spin:q.w},It=J.hood[2]-.115,Lt=J.hood[1]-.045;yt.bb=ot(0,0,0),yt.rear=ot(0,ut,-I),yt.front=ot(0,ut,Math.max(U,(m+.27)/at)),yt.seat=ot(0,J.seat[1],J.seat[2]),yt.nose=ot(0,J.seat[1]-.005,J.seat[2]+.16),yt.tail=ot(0,J.seat[1]+.012,J.seat[2]-.1),yt.tailL=ot(.068,J.seat[1]+.01,J.seat[2]-.085),yt.tailR=ot(-.068,J.seat[1]+.01,J.seat[2]-.085),yt.seatTop=ot(0,J.seat[1]*.8,J.seat[2]*.8),yt.headTop=ot(0,Lt-.05,It-.075),yt.headLow=ot(0,Lt-.17,It-.035),yt.stem=ot(0,Lt,It);for(let[et,At]of[["L",1],["R",-1]]){let Et=q.hand||J.hood;yt["wrist"+et]=ot(At*Et[0],Et[1],Et[2]),yt["bar"+et]=ot(At*J.hood[0],Lt,It),yt["hood"+et]=ot(At*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),yt["lever"+et]=ot(At*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),yt["drop1"+et]=ot(At*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),yt["drop2"+et]=ot(At*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),yt["pad"+et]=ot(At*J.pad[0],J.pad[1]-.035,J.pad[2]),yt["aero"+et]=ot(At*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),yt["tip"+et]=ot(At*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Vt=q.ph+(At>0?.5:0),vt=O(Vt,[0,0,0]);yt["arm"+et]=ot(At*.055,vt[1],vt[2]),yt["ped"+et]=ot(At*v,vt[1],vt[2]),yt["pedal"+et]=ot(At*(v+.045),vt[1],vt[2]),yt["bb"+et]=ot(At*.055,0,0)}return yt.dir=et=>it.dir(((At,Et,Vt)=>[et[0]*Et+et[1]*Vt,et[1]*Et-et[0]*Vt,et[2]])(0,Math.cos(S(q)),Math.sin(S(q)))),yt}n.TriBike={create:F,step:M,pose:P,body:j,parts:$,GEOM:H,tune:k,TRUNK:z,STYLE:x,GEAR:X,pitch:L,bend:D,tilt:S},t&&(Dl.exports=n.TriBike)})(typeof window<"u"?window:globalThis)});var Ap=Yn((o3,Bl)=>{(function(n){"use strict";let t=typeof Bl<"u"&&Bl.exports,e=t?Wo():n.TriCore,{D:i,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,norm:p,loop:g,arm:b,blend:y}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},x=.13,E=k=>k<1.3?a(.4,.61,o((k-.7)/.6,0,1)):.61+(k-1.3)*.596,w=(k,F)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:F||1,st:Object.assign({},d,k)}),A=k=>{k.one||(k.one=1)};function v(k,F,M){let S=Math.max(0,F.v||0)/k.size,B=k.ph;f(k,"v",S,.6,M),f(k,"un",o(F.under||0,0,1),.6,M),f(k,"sp",k.v>.25||F.push>.05||k.one?1:0,.75,M),k.hit="",f(k,"push",F.push==null?o(k.v/1.3,0,1):o(F.push,0,1),.45,M),k.ph+=E(k.v)*k.st.rate*M,k.fp+=M*.55,Math.floor(k.ph)!==Math.floor(B)&&(k.hit="left",k.n++),Math.floor(k.ph+.5)!==Math.floor(B+.5)&&(k.hit="right",k.n++);let C=k.push>.08||k.one,P=k.up;if((C||c(k.up)>.22)&&(k.up+=M*a(.42,.72,k.push)),Math.floor(k.up)!==Math.floor(P)&&(k.one=0,C||(k.up=Math.floor(k.up))),k.kp+=k.un<.5?(k.ph-B)*3:M*a(1.1,2.1,k.push),k.un<.5){let G=k.ph*3-k.kp;k.kp+=(G-Math.round(G))*h(M,.4)}}let m=(r.ua+r.fa)/.475,T=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],I=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],U=[.785,1],X=.875,R=(k,F)=>k<F?k/F*.43:.43+(k-F)/(1-F)*.57,L=(k,F)=>k<.43?k/.43*F:F+(k-.43)/.57*(1-F),O=k=>o(.43-o((k.v-1.3)/.52,0,1)*.13+k.st.glide,.25,.55);function _(k,F,M,S,B,C){for(let[P,G,j]of[["L",1,0],["R",-1,.5]]){let $=s*(F+j),q=(C||0)+M*Math.sin($),tt=Math.pow(.5+.5*Math.cos($+.35),1.4),J=4+S*tt,K=q-J,it=24+11*Math.cos($),at=B*.6,ot=(dt,ut)=>[G*dt+Math.sin(at)*Math.sin(ut*i),-Math.cos(ut*i),Math.cos(at)*Math.sin(ut*i)];k["t"+P]=p(ot(-.045,q)),k["s"+P]=p(ot(-.03,K)),k["d"+P]=p(ot(-.1,K+it)),k["e"+P]=p(ot(-.1,K+it-6)),k["p"+P]=0,k["y"+P]=0}}let D=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function z(k,F){let M=k.st,S=D(),B=O(k),C=L(X,B),P=o((k.v-.7)/1.1,0,1),G=c(k.ph),j=0,$=Math.floor(k.ph);if(M.breath)for(let[at,ot]of[[1,0],[-1,.5]]){let dt=k.ph+ot,ut=Math.floor(dt-C+.5),yt=ut*2+(at<0?-1:0),It=M.breath===2?at===M.side:(yt%M.breath+M.breath)%M.breath===0,Lt=dt-ut-C+.085;It&&(j+=at*(1-l((Math.abs(Lt)-.055)/.135)))}k.br=Math.abs(j);let q=(52+9*Math.abs(j))*M.roll,tt=Math.cos(s*(G-C));S.tw=q*i*tt,S.pt=25*i*M.roll*Math.cos(s*(G-C-.03)),S.hy=j*88*i,S.br=k.br*.6;let J=F.sight||0,K=-12-M.head-48*J,it=-4-10*J;S.sp=[0,1,0],S.ch=[0,Math.cos(it*i),Math.sin(it*i)],S.hd=p([j*.03,Math.cos(K*i*(1-.6*k.br)),Math.sin(K*i*(1-.6*k.br))]);for(let[at,ot,dt]of[["L",1,0],["R",-1,.5]]){let ut=R(c(G+dt),B),[yt,It,Lt,et,At,Et]=g(T,ut),Vt=e.shoulder(S,ot,[0,a(-.9,.7,l((It+.45)/.9)),0]),vt=ut>.4&&ut<.7?1-Math.abs(ut-.55)/.15:0;S["g"+at]=0,[S["a"+at],S["f"+at]]=b(S,ot,u(Vt,[ot*yt,It,Lt].map(de=>de*m)),[ot*et*a(1,M.elbow,vt),At,Et])}return _(S,k.kp+.12,a(6,10,P)*M.kick,a(17,30,P)*M.kick,S.pt,11),S}function V(k){let F=D(),M=c(k.up),S=Math.sin(s*(M-.42))*a(2,5,k.push),B=-6-16*l((M-.45)/.2)*(1-l((M-.8)/.18));F.sp=[0,Math.cos(S*.6*i),Math.sin(S*.6*i)],F.ch=[0,Math.cos(-S*i),Math.sin(-S*i)],F.hd=[0,Math.cos(B*i),Math.sin(B*i)],F.pt=.05*Math.sin(s*k.kp);for(let[C,P]of[["L",1],["R",-1]]){let[G,j,$,q,tt,J]=g(I,M),K=e.shoulder(F,P,[0,a(-.9,.9,l((j+.45)/.9)),0]);F["g"+C]=0,[F["a"+C],F["f"+C]]=b(F,P,u(K,[P*G,j,$].map(it=>it*m)),[P*q,tt,J])}return _(F,k.kp,a(7,14,k.push)*k.st.kick,a(22,46,k.push)*k.st.kick,0,1),F}function W(k){let F=D(),M=k.fp,S=Math.sin(s*M*.4);F.sp=[0,Math.cos(5*i),Math.sin(5*i)],F.ch=[.02*S,Math.cos(3*i),Math.sin(3*i)],F.hd=[0,1,-.03],F.br=.3*S,F.tw=.05*S;for(let[B,C,P]of[["L",1,0],["R",-1,.08]]){let G=s*(M+P),j=e.shoulder(F,C,[0,-.5,0]);F["g"+B]=0,[F["a"+B],F["f"+B]]=b(F,C,u(j,[C*(.19+.11*Math.sin(G)),-.2+.035*Math.cos(G),.27-.06*Math.sin(G)]),[C*.8,-.6,-.4])}for(let[B,C,P]of[["L",1,0],["R",-1,.5]]){let G=s*(M*.9+P),j=34+17*Math.sin(G),$=50+24*Math.cos(G-.3),q=(tt,J)=>p([C*tt,-Math.cos(J*i),Math.sin(J*i)]);F["t"+B]=q(.14,j),F["s"+B]=q(.02,j-$),F["d"+B]=q(.05,j-$+42+10*Math.sin(G)),F["e"+B]=F["d"+B],F["p"+B]=0,F["y"+B]=0}return F}function N(k,F){F=F||{};let M=l(k.sp),S=l(k.un),B=null;if(M>0&&S<1&&(B=z(k,F)),M>0&&S>0){let C=V(k);B=B?y(B,C,S):C}if(M<1){let C=W(k);B=B?y(C,B,M):C}return B.lay=M,B}function H(k,F,M){let S=F.lay==null?1:F.lay,B=l(k.un),C=a(82*i,a(6.5*i,0,B)+(M.pitch||0),S),P=M.at||[0,0,0],G=M.unit?1:k.size,j=.008*Math.sin(s*2*k.ph)*S*(1-B),$=(a(-.62,-x,S)+j)*G*(1-B)+.015*Math.sin(s*k.fp*.4)*(1-S);return e.place(F,e.frame({size:G,tip:Math.PI/2-C,yaw:M.yaw,bank:M.bank,at:[P[0],P[1]+$,P[2]]}))}n.TriSwim={create:w,step:v,pose:N,body:H,pull:A,rate:E,glide:O,crawl:z,STYLE:d,DEEP:x,REC:U,warp:R,unwarp:L},t&&(Bl.exports=n.TriSwim)})(typeof window<"u"?window:globalThis)});var x0=0,Dh=1,v0=2;var So=1,y0=2,Ir=3,gs=0,We=1,Ce=2,Os=0,Lr=1,Bh=2,Nh=3,zh=4,dc=5;var ks=100,M0=101,_0=102,w0=103,b0=104,pc=200,mc=201,A0=202,S0=203,Fh=204,Uh=205,gc=206,xc=207,T0=208,E0=209,C0=210,R0=211,P0=212,I0=213,L0=214,Fa=0,Ua=1,Oa=2,Mr=3,ka=4,Ha=5,_r=6,Ga=7,Oh=0,D0=1,B0=2,Ti=0,kh=1,Hh=2,Gh=3,Vh=4,Xh=5,Wh=6,Yh=7;var qh=300,Gi=301,xs=302,To=303,Eo=304,Va=1e3,_i=1001,Xa=1002,He=1003,vc=1004;var Qh=1005;var Mn=1006,N0=1007;var Vi=1008;var zn=1009,jh=1010,Jh=1011,Dr=1012,yc=1013,Fn=1014,Jn=1015,ci=1016,Mc=1017,_c=1018,Hs=1020,Kh=35902,Zh=35899,$h=1021,tu=1022,li=1023,bi=1026,Ei=1027,eu=1028,wc=1029,vs=1030,bc=1031;var Ac=1033,Co=33776,Ro=33777,Po=33778,Io=33779,Sc=35840,Tc=35841,Ec=35842,Cc=35843,Rc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,Lo=37490,Bc=37491,Nc=37808,zc=37809,Fc=37810,Uc=37811,Oc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Xc=37817,Wc=37818,Yc=37819,qc=37820,Qc=37821,jc=36492,Jc=36494,Kc=36495,Zc=36283,$c=36284,Do=36285,tl=36286;var oo=2300,Wa=2301,Na=2302,Eh=2303,Ch=2400,Rh=2401,Ph=2402;var z0=3200;var nu=0,F0=1,hi="",on="srgb",hs="srgb-linear",ao="linear",Te="srgb";var za=7680;var U0=519,O0=512,k0=513,H0=514,iu=515,G0=516,V0=517,su=518,ru=519,X0=35044,Bo=35048;var ou="300 es",jn=2e3,co=2001;function Mg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var _g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_g.Float16Array=Float16Array);function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function W0(){let n=lo("canvas");return n.style.display="block",n}var qf={},wr=null;function au(...n){let t="THREE."+n.shift();wr?wr("log",t,...n):console.log(t,...n)}function Y0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=Y0(n);let t="THREE."+n.shift();if(wr)wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Y0(n);let t="THREE."+n.shift();if(wr)wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function wi(...n){let t=n.join(" ");t in qf||(qf[t]=!0,ie(...n))}function q0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Q0={[Fa]:Fa,[Oa]:_r,[ka]:ka,[Mr]:Ha,[Ua]:Ua,[_r]:Oa,[Ga]:Ga,[Ha]:Mr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,Ya=180/Math.PI;function No(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function bg(n,t){return(n%t+t)%t}function rh(n,t,e){return(1-e)*n+e*t}function el(n){return Math.pow(2,Math.floor(Math.log2(n)))}function cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ag(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var du=class du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var pe=du,Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==p||h!==g){let y=l*u+c*p+h*g+f*b;y<0&&(u=-u,p=-p,g=-g,b=-b,y=-y);let d=1-a;if(y<.9995){let x=Math.acos(y),E=Math.sin(x);d=Math.sin(d*x)/E,a=Math.sin(a*x)/E,l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+b*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+b*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var rt=pu,oh=new rt,Qf=new Sn,mu=class mu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],b=s[0],y=s[3],d=s[6],x=s[1],E=s[4],w=s[7],A=s[2],v=s[5],m=s[8];return r[0]=o*b+a*x+l*A,r[3]=o*y+a*E+l*v,r[6]=o*d+a*w+l*m,r[1]=c*b+h*x+f*A,r[4]=c*y+h*E+f*v,r[7]=c*d+h*w+f*m,r[2]=u*b+p*x+g*A,r[5]=u*y+p*E+g*v,r[8]=u*d+p*w+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*c-h*i)*b,t[2]=(a*i-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var se=mu,ah=new se,jf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:jf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:jf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var ge=Tg();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var or,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=lo("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eg=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=No(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Cg=0,lh=new rt,un=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=Mn,o=Vi,a=li,l=zn,c=n.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=No(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=qh;un.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],b=l[2],y=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+y)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(p+1)/2,A=(d+1)/2,v=(h+u)/4,m=(f+b)/4,T=(g+y)/4;return E>w&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=v/i,r=m/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=v/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=m/r,s=T/r),this.set(i,s,r,e),this}let x=Math.sqrt((y-g)*(y-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(y-g)/x,this.y=(f-b)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var ae=gu,Qa=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ho=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fc=class fc{constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,g,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,g,b,y)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,g,b,y){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=b,d[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,b=c*f;e[0]=u+b*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Pg)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),os.crossVectors(i,Ln),os.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),os.crossVectors(i,Ln)),os.normalize(),ha.crossVectors(Ln,os),s[0]=os.x,s[4]=ha.x,s[8]=Ln.x,s[1]=os.y,s[5]=ha.y,s[9]=Ln.y,s[2]=os.z,s[6]=ha.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],b=i[6],y=i[10],d=i[14],x=i[3],E=i[7],w=i[11],A=i[15],v=s[0],m=s[4],T=s[8],I=s[12],U=s[1],X=s[5],R=s[9],L=s[13],O=s[2],_=s[6],D=s[10],z=s[14],V=s[3],W=s[7],N=s[11],H=s[15];return r[0]=o*v+a*U+l*O+c*V,r[4]=o*m+a*X+l*_+c*W,r[8]=o*T+a*R+l*D+c*N,r[12]=o*I+a*L+l*z+c*H,r[1]=h*v+f*U+u*O+p*V,r[5]=h*m+f*X+u*_+p*W,r[9]=h*T+f*R+u*D+p*N,r[13]=h*I+f*L+u*z+p*H,r[2]=g*v+b*U+y*O+d*V,r[6]=g*m+b*X+y*_+d*W,r[10]=g*T+b*R+y*D+d*N,r[14]=g*I+b*L+y*z+d*H,r[3]=x*v+E*U+w*O+A*V,r[7]=x*m+E*X+w*_+A*W,r[11]=x*T+E*R+w*D+A*N,r[15]=x*I+E*L+w*z+A*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],b=t[7],y=t[11],d=t[15],x=l*p-c*u,E=a*p-c*f,w=a*u-l*f,A=o*p-c*h,v=o*u-l*h,m=o*f-a*h;return e*(b*x-y*E+d*w)-i*(g*x-y*A+d*v)+s*(g*E-b*A+d*m)-r*(g*w-b*v+y*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],b=t[13],y=t[14],d=t[15],x=e*a-i*o,E=e*l-s*o,w=e*c-r*o,A=i*l-s*a,v=i*c-r*a,m=s*c-r*l,T=h*b-f*g,I=h*y-u*g,U=h*d-p*g,X=f*y-u*b,R=f*d-p*b,L=u*d-p*y,O=x*L-E*R+w*X+A*U-v*I+m*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/O;return t[0]=(a*L-l*R+c*X)*_,t[1]=(s*R-i*L-r*X)*_,t[2]=(b*m-y*v+d*A)*_,t[3]=(u*v-f*m-p*A)*_,t[4]=(l*U-o*L-c*I)*_,t[5]=(e*L-s*U+r*I)*_,t[6]=(y*w-g*m-d*E)*_,t[7]=(h*m-u*w+p*E)*_,t[8]=(o*R-a*U+c*T)*_,t[9]=(i*U-e*R-r*T)*_,t[10]=(g*v-b*w+d*x)*_,t[11]=(f*w-h*v-p*x)*_,t[12]=(a*I-o*X-l*T)*_,t[13]=(e*X-i*I+s*T)*_,t[14]=(b*E-g*A-y*x)*_,t[15]=(h*A-f*E+u*x)*_,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,b=o*h,y=o*f,d=a*f,x=l*c,E=l*h,w=l*f,A=i.x,v=i.y,m=i.z;return s[0]=(1-(b+d))*A,s[1]=(p+w)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(p-w)*v,s[5]=(1-(u+d))*v,s[6]=(y+x)*v,s[7]=0,s[8]=(g+E)*m,s[9]=(y-x)*m,s[10]=(1-(u+b))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,e.setFromRotationMatrix(ni),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===jn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fc.prototype.isMatrix4=!0;var Ae=fc,ar=new rt,ni=new Ae,Rg=new rt(0,0,0),Pg=new rt(1,1,1),os=new rt,ha=new rt,Ln=new rt,Kf=new Ae,Zf=new Sn,us=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,$f=new rt,cr=new Sn,Ni=new Ae,ua=new rt,no=new rt,Lg=new rt,Dg=new Sn,t0=new rt(1,0,0),e0=new rt(0,1,0),n0=new rt(0,0,1),i0={type:"added"},Bg={type:"removed"},lr={type:"childadded",child:null},hh={type:"childremoved",child:null},uh=!0,fh=!0,Bn=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new rt,e=new us,i=new Sn,s=new rt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new se}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=fh,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(no,ua,this.up):Ni.lookAt(ua,no,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ni),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),lr.child=t,this.dispatchEvent(lr),lr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bg),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,Lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh=t}};Bn.DEFAULT_UP=new rt(0,1,0);var qe=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),d=this._getHandJoint(c,b);y!==null&&(d.matrix.fromArray(y.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=y.radius),d.visible=y!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=bg(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=j0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ge.workingToColorSpace(hn.copy(this),t),Math.round(xe(hn.r*255,0,255))*65536+Math.round(xe(hn.g*255,0,255))*256+Math.round(xe(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){ge.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ls),ii.s===0&&(ii.h=Ls.h),Ls.s===0&&(Ls.h=ii.h);let i=rh(ii.h,Ls.h,e),s=rh(ii.s,Ls.s,e),r=rh(ii.l,Ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ue;ue.NAMES=j0;var fo=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new rt,zi=new rt,ph=new rt,Fi=new rt,hr=new rt,ur=new rt,s0=new rt,mh=new rt,gh=new rt,xh=new rt,vh=new ae,yh=new ae,Mh=new ae,po=class n{constructor(t=new rt,e=new rt,i=new rt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),zi.subVectors(i,e),ph.subVectors(t,e);let o=si.dot(si),a=si.dot(zi),l=si.dot(ph),c=zi.dot(zi),h=zi.dot(ph),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return vh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(Mh,r.z),o}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),zi.subVectors(t,e),si.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),si.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,i),ur.subVectors(r,i),mh.subVectors(t,i);let l=hr.dot(mh),c=ur.dot(mh);if(l<=0&&c<=0)return e.copy(i);gh.subVectors(t,s);let h=hr.dot(gh),f=ur.dot(gh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(hr,o);xh.subVectors(t,r);let p=hr.dot(xh),g=ur.dot(xh);if(g>=0&&p<=g)return e.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ur,a);let y=h*g-p*f;if(y<=0&&f-h>=0&&p-g>=0)return s0.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(s0,a);let d=1/(y+b+u);return o=b*d,a=u*d,e.copy(i).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(io),da.subVectors(this.max,io),fr.subVectors(t.a,io),dr.subVectors(t.b,io),pr.subVectors(t.c,io),!_h(zg,fr,dr,pr,da)))return!1;as.subVectors(dr,fr),cs.subVectors(pr,dr),Ds.subVectors(fr,pr);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,as.z,0,-as.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return _h(e,fr,dr,pr,da)?(pa.crossVectors(as,cs),e=[pa.x,pa.y,pa.z],_h(e,fr,dr,pr,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ri=new rt,fa=new Si,fr=new rt,dr=new rt,pr=new rt,as=new rt,cs=new rt,Ds=new rt,io=new rt,da=new rt,pa=new rt,Bs=new rt,zg=[1,0,0,0,1,0,0,0,1];function _h(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new rt,ma=new pe,Fg=0,tn=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=X0,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ag(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sg(t,this.array)}};var mo=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var go=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ue=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ug=new Si,so=new rt,wh=new rt,fs=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ug.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(wh)),this.expandByPoint(so.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Og=0,Qn=new Ae,bh=new Bn,mr=new rt,Dn=new Si,ro=new Si,yi=new rt,ga=new rt,xa=new rt,fn=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?go:mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,Dn.min),xa.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(ga.addVectors(Dn.min,ro.min),xa.addVectors(Dn.max,ro.max),Dn.expandByPoint(ga),Dn.expandByPoint(xa)):(Dn.expandByPoint(ro.min),Dn.expandByPoint(ro.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)yi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yi.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),yi.add(mr)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new rt,l[I]=new rt;let h=new rt,f=new rt,u=new rt,p=new pe,g=new pe,b=new pe,y=new rt,d=new rt;function x(I,U,X){c[I]=c[U]=c[X]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,U),u.fromBufferAttribute(i,X),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,U),b.fromBufferAttribute(r,X),f.sub(h),u.sub(h),g.sub(p),b.sub(p);let R=1/(g.x*b.y-b.x*g.y);isFinite(R)&&(y.copy(f).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(R),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(R),a[I].add(y),a[U].add(y),a[X].add(y),l[I].add(d),l[U].add(d),l[X].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,U=E.length;I<U;++I){let X=E[I],R=X.start,L=X.count;for(let O=R,_=Math.min(t.count,R+L);O<_;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new rt,A=new rt,v=new rt,m=new rt;function T(I){v.fromBufferAttribute(s,I),m.copy(v);let U=a[I];w.copy(U),w.sub(v.multiplyScalar(v.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),A.crossVectors(m,U);let R=A.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,R)}for(let I=0,U=i.count;I<U;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),b=t.getX(u+1),y=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,y),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,y),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let b=0,y=l.length;b<y;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new tn(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ah=new rt,kg=new rt,Hg=new se,oi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ah.subVectors(i,e).cross(kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hg.getNormalMatrix(t),s=this.coplanarPoint(Ah).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gg=0,Fs=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=No(),this.name="",this.type="Material",this.blending=Lr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Uh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new rt,Sh=new rt,va=new rt,ya=new rt,Ja=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sh).addScaledVector(va,u),p}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,b=e.y-o.y,y=e.z-o.z,d=i.x-o.x,x=i.y-o.y,E=i.z-o.z,w=Math.abs(l),A=Math.abs(c),v=Math.abs(h),m,T,I,U,X,R,L,O,_,D,z,V;if(w>=A&&w>=v?(I=l,R=f,_=g,V=d,l>=0?(m=c,T=h,U=u,X=p,L=b,O=y,D=x,z=E):(m=h,T=c,U=p,X=u,L=y,O=b,D=E,z=x)):A>=v?(I=c,R=u,_=b,V=x,c>=0?(m=h,T=l,U=p,X=f,L=y,O=g,D=E,z=d):(m=l,T=h,U=f,X=p,L=g,O=y,D=d,z=E)):(I=h,R=p,_=y,V=E,h>=0?(m=l,T=c,U=f,X=u,L=g,O=b,D=d,z=x):(m=c,T=l,U=u,X=f,L=b,O=g,D=x,z=d)),I===0)return null;let W=m/I,N=T/I,H=1/I,k=U-W*R,F=X-N*R,M=L-W*_,S=O-N*_,B=D-W*V,C=z-N*V,P=B*S-C*M,G=k*C-F*B,j=M*F-S*k;if(s){if(P<0||G<0||j<0)return null}else if((P<0||G<0||j<0)&&(P>0||G>0||j>0))return null;let $=P+G+j;if($===0)return null;let q=H*(P*R+G*_+j*V);return($>0?q<0:q>0)?null:this.at(q/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sr=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},r0=new Ae,Ns=new Ja,Ma=new fs,o0=new rt,_a=new rt,wa=new rt,ba=new rt,a0=new rt,c0=new rt,l0=new rt,Aa=new pe,Sa=new pe,Ta=new pe,Th=new ae,Ea=new ae,h0=new rt,Ca=new rt,Ne=class extends Bn{constructor(t=new fn,e=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ea.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Th.fromBufferAttribute(o[c],e),a?Ea.addScaledVector(Th,f):Ea.addScaledVector(Th.sub(i),f))}i.add(Ea)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(Ma.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ma,o0)===null||Ns.origin.distanceToSquared(o0)>(t.far-t.near)**2))&&(r0.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(r0),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let y=u[g],d=o[y.materialIndex],x=Math.max(y.start,p.start),E=Math.min(a.count,Math.min(y.start+y.count,p.start+p.count));for(let w=x,A=E;w<A;w+=3){let v=a.getX(w),m=a.getX(w+1),T=a.getX(w+2);s=Ra(this,d,t,i,c,h,f,v,m,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let y=g,d=b;y<d;y+=3){let x=a.getX(y),E=a.getX(y+1),w=a.getX(y+2);s=Ra(this,o,t,i,c,h,f,x,E,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let y=u[g],d=o[y.materialIndex],x=Math.max(y.start,p.start),E=Math.min(l.count,Math.min(y.start+y.count,p.start+p.count));for(let w=x,A=E;w<A;w+=3){let v=w,m=w+1,T=w+2;s=Ra(this,d,t,i,c,h,f,v,m,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let y=g,d=b;y<d;y+=3){let x=y,E=y+1,w=y+2;s=Ra(this,o,t,i,c,h,f,x,E,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Vg(n,t,e,i,s,r,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gs,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:n}}function Ra(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,_a),n.getVertexAttribute("position",l,wa),n.getVertexAttribute("position",c,ba);let h=Vg(n,t,e,i,_a,wa,ba,h0);if(h){let f=new rt;po.getBarycoord(h0,_a,wa,ba,f),s&&(n.getVertexAttribute("uv",a,Aa),n.getVertexAttribute("uv",l,Sa),n.getVertexAttribute("uv",c,Ta),h.uv=new pe().addScaledVector(Aa,f.x).addScaledVector(Sa,f.y).addScaledVector(Ta,f.z)),r&&(n.getVertexAttribute("uv1",a,Aa),n.getVertexAttribute("uv1",l,Sa),n.getVertexAttribute("uv1",c,Ta),h.uv1=new pe().addScaledVector(Aa,f.x).addScaledVector(Sa,f.y).addScaledVector(Ta,f.z)),o&&(n.getVertexAttribute("normal",a,a0),n.getVertexAttribute("normal",l,c0),n.getVertexAttribute("normal",c,l0),h.normal=new rt().addScaledVector(a0,f.x).addScaledVector(c0,f.y).addScaledVector(l0,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};po.getNormal(_a,wa,ba,u.normal),h.face=u,h.barycoord=f}return h}var Tr=class extends un{constructor(t=null,e=1,i=1,s,r,o,a,l,c=He,h=He,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var zs=new fs,Xg=new pe(.5,.5),Pa=new rt,Us=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],b=r[9],y=r[10],d=r[11],x=r[12],E=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,d-g,A-x).normalize(),s[1].setComponents(c+o,p+h,d+g,A+x).normalize(),s[2].setComponents(c+a,p+f,d+b,A+E).normalize(),s[3].setComponents(c-a,p-f,d-b,A-E).normalize(),i)s[4].setComponents(l,u,y,w).normalize(),s[5].setComponents(c-l,p-u,d-y,A-w).normalize();else if(s[4].setComponents(c-l,p-u,d-y,A-w).normalize(),e===jn)s[5].setComponents(c+l,p+u,d+y,A+w).normalize();else if(e===co)s[5].setComponents(l,u,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Xg.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},u0=new Ae,Ka=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];u0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(u0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xo=class extends un{constructor(t=[],e=Gi,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ai=class extends un{constructor(t,e,i=Fn,s,r,o,a=He,l=He,c,h=bi,f=1){if(h!==bi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vo=class extends ai{constructor(t,e=Fn,i=Gi,s,r,o=He,a=He,l,c=bi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yo=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Er=class n extends fn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function g(b,y,d,x,E,w,A,v,m,T,I){let U=w/m,X=A/T,R=w/2,L=A/2,O=v/2,_=m+1,D=T+1,z=0,V=0,W=new rt;for(let N=0;N<D;N++){let H=N*X-L;for(let k=0;k<_;k++){let F=k*U-R;W[b]=F*x,W[y]=H*E,W[d]=O,c.push(W.x,W.y,W.z),W[b]=0,W[y]=0,W[d]=v>0?1:-1,h.push(W.x,W.y,W.z),f.push(k/m),f.push(1-N/T),z+=1}}for(let N=0;N<T;N++)for(let H=0;H<m;H++){let k=u+H+_*N,F=u+H+_*(N+1),M=u+(H+1)+_*(N+1),S=u+(H+1)+_*N;l.push(k,F,S),l.push(F,M,S),V+=6}a.addGroup(p,V,I),p+=V,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mo=class n extends fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],b=[],y=[];for(let d=0;d<h;d++){let x=d*u-o;for(let E=0;E<c;E++){let w=E*f-r;g.push(w,-x,0),b.push(0,0,1),y.push(E/a),y.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let E=x+c*d,w=x+c*(d+1),A=x+1+c*(d+1),v=x+1+c*d;p.push(E,w,v),p.push(w,A,v)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class n extends fn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new rt,g=new pe;for(let b=0;b<=s;b++){for(let y=0;y<=i;y++){let d=r+y/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let b=0;b<s;b++){let y=b*(i+1);for(let d=0;d<i;d++){let x=d+y,E=x,w=x+i+1,A=x+i+2,v=x+1;a.push(E,w,v),a.push(w,A,v)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wo=class n extends fn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,p=[],g=[],b=[],y=[];for(let d=0;d<=i;d++){let x=[],E=d/i,w=o+E*a,A=t*Math.cos(w),v=Math.sqrt(t*t-A*A),m=0;d===0&&o===0?m=.5/e:d===i&&l===Math.PI&&(m=-.5/e);for(let T=0;T<=e;T++){let I=T/e,U=s+I*r;f.x=-v*Math.cos(U),f.y=A,f.z=v*Math.sin(U),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),y.push(I+m,1-E),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let E=h[d][x+1],w=h[d][x],A=h[d+1][x],v=h[d+1][x+1];(d!==0||o>0)&&p.push(E,w,v),(d!==i-1||l<Math.PI)&&p.push(w,A,v)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(f0(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(f0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function f0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var J0={clone:Gs,merge:dn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $a=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ia(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ph:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),b=g*g,y=b*g,d=-u*y+2*u*b-u*g,x=(1+u)*y+(-1.5-2*u)*b+(-.5+u)*g+1,E=(-1-p)*y+(1.5+p)*b+.5*g,w=p*y-p*b;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+x*o[c+A]+E*o[l+A]+w*o[f+A];return r}},nc=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ic=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends ds{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),b=1-g;for(let y=0;y!==a;++y)r[y]=o[c+y]*b+o[l+y]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let b=o[c+g],y=o[l+g],d=p*u+g*2,x=f[d],E=f[d+1],w=t*u+g*2,A=h[w],v=h[w+1],m=jg(i,e,x,A,s);r[g]=K0(m,b,E,v,y)}return r}};function K0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Qg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=K0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Qg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ia(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ia(this.settings)&&(d0(this.settings.inTangents,t),d0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ia(this.settings)&&(p0(this.settings.inTangents,t),p0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let b=e[f+g];if(b!==e[u+g]||b!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function d0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function p0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Wa;var ps=class extends Nn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=oo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="color";var oc=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="number";var ac=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},bo=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Nn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=oo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new lc,hc=class{constructor(t){this.manager=t!==void 0?t:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=new rt,Da=new Sn,Mi=new rt,Ao=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Da,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(La,Da,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new rt,m0=new pe,g0=new pe,yn=class extends Ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,m0,g0),e.subVectors(g0,m0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cr=class extends Ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Rr=class extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xr=-90,vr=1,Pr=class extends Bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(xr,vr,t,e);s.layers=this.layers,this.add(s);let r=new yn(xr,vr,t,e);r.layers=this.layers,this.add(r);let o=new yn(xr,vr,t,e);o.layers=this.layers,this.add(o);let a=new yn(xr,vr,t,e);a.layers=this.layers,this.add(a);let l=new yn(xr,vr,t,e);l.layers=this.layers,this.add(l);let c=new yn(xr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},uc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",Jg=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Kg="[^"+hu.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",uu),$g=/(WCOD+)?/.source.replace("WCOD",Kg),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),e1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),n1=new RegExp("^"+Zg+$g+t1+e1+"$"),i1=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Ih=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=n1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(i)||Ba.includes(e.objectIndex)||Ba.includes(s)||Ba.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ih;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O2=new Float32Array(1);var xu=class xu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Lh=xu;function fu(n,t,e,i){let s=s1(i);switch(e){case $h:return n*t;case eu:return n*t/s.components*s.byteLength;case wc:return n*t/s.components*s.byteLength;case vs:return n*t*2/s.components*s.byteLength;case bc:return n*t*2/s.components*s.byteLength;case tu:return n*t*3/s.components*s.byteLength;case li:return n*t*4/s.components*s.byteLength;case Ac:return n*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Sc:case Ec:return Math.max(n,8)*Math.max(t,8)/2;case Rc:case Pc:case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Lo:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jc:case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Do:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s1(n){switch(n){case zn:case jh:return{byteLength:1,components:1};case Dr:case Jh:case ci:return{byteLength:2,components:1};case Mc:case _c:return{byteLength:2,components:4};case Fn:case yc:case Jn:return{byteLength:4,components:1};case Kh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function o1(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let b=u[p],y=u[g];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++p,u[p]=y)}u.length=p+1;for(let g=0,b=u.length;g<b;g++){let y=u[g];n.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z1=`#ifdef USE_ANISOTROPY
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
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Ev=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:a1,alphahash_pars_fragment:c1,alphamap_fragment:l1,alphamap_pars_fragment:h1,alphatest_fragment:u1,alphatest_pars_fragment:f1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:v1,bsdfs:y1,iridescence_fragment:M1,bumpmap_pars_fragment:_1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:A1,clipping_planes_vertex:S1,color_fragment:T1,color_pars_fragment:E1,color_pars_vertex:C1,color_vertex:R1,common:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:L1,displacementmap_vertex:D1,emissivemap_fragment:B1,emissivemap_pars_fragment:N1,colorspace_fragment:z1,colorspace_pars_fragment:F1,envmap_fragment:U1,envmap_common_pars_fragment:O1,envmap_pars_fragment:k1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:Z1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:X1,fog_fragment:W1,fog_pars_fragment:Y1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Q1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:J1,lights_pars_begin:K1,lights_toon_fragment:$1,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,lightprobes_pars_fragment:cx,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:fx,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:vx,morphinstance_vertex:yx,morphcolor_vertex:Mx,morphnormal_vertex:_x,morphtarget_pars_vertex:wx,morphtarget_vertex:bx,normal_fragment_begin:Ax,normal_fragment_maps:Sx,normal_pars_fragment:Tx,normal_pars_vertex:Ex,normal_vertex:Cx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Bx,packing:Nx,premultiplied_alpha_fragment:zx,project_vertex:Fx,dithering_fragment:Ux,dithering_pars_fragment:Ox,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Xx,shadowmask_pars_fragment:Wx,skinbase_vertex:Yx,skinning_pars_vertex:qx,skinning_vertex:Qx,skinnormal_vertex:jx,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:Zx,tonemapping_pars_fragment:$x,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:rv,background_vert:ov,background_frag:av,backgroundCube_vert:cv,backgroundCube_frag:lv,cube_vert:hv,cube_frag:uv,depth_vert:fv,depth_frag:dv,distance_vert:pv,distance_frag:mv,equirect_vert:gv,equirect_frag:xv,linedashed_vert:vv,linedashed_frag:yv,meshbasic_vert:Mv,meshbasic_frag:_v,meshlambert_vert:wv,meshlambert_frag:bv,meshmatcap_vert:Av,meshmatcap_frag:Sv,meshnormal_vert:Tv,meshnormal_frag:Ev,meshphong_vert:Cv,meshphong_frag:Rv,meshphysical_vert:Pv,meshphysical_frag:Iv,meshtoon_vert:Lv,meshtoon_frag:Dv,points_vert:Bv,points_frag:Nv,shadow_vert:zv,shadow_frag:Fv,sprite_vert:Uv,sprite_frag:Ov},Uo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Os});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Mn),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Ne(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gi||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(n,t,e){return new Uo(n,{minFilter:Vi,generateMipmaps:t,type:ci,colorSpace:hs,depthBuffer:e})}function Nr(n,t,e){return new Xe({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:We,blending:Os,depthTest:!1,depthWrite:!1})}function $0(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kv=256,ed=256,Hv=512,Mu=class{constructor(t){this._cubeMapGenerator=new sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(el(6/r),16),kv),a=Math.min(2*o,ed),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=rl(o,!1,!1),i.texture.minFilter=Mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(el(s),ed),Hv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gv(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ri={basic:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:dn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:dn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:dn([Ot.points,Ot.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:dn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:dn([Ot.common,Ot.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:dn([Ot.sprite,Ot.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:dn([Ot.common,Ot.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:dn([Ot.lights,Ot.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ri.physical={uniforms:dn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var nl={r:0,b:0,g:0},Vv=new Ae,_d=new se;_d.set(-1,0,0,0,1,0,0,0,1);function Xv(n,t,e,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function b(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Gi||m===xs||m===To||m===Eo)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=y(A):v=t.get(v)}return v}function y(A){let v=A.background,m=p.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(A,m));let T=A.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==T){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Mu(n)),m.renderTarget=g.fromTexture(v,T,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function d(A){let v=!1,m=b(A);m===null?E(o,a):m&&m.isColor&&(E(m,1),v=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,v){let m=b(v);m&&m.isCubeTexture?(c===void 0&&(c=new Ne(new Er(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Gs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=ge.getTransfer(m.colorSpace)!==Te,(h!==m||f!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ne(new Mo(2,2),new Xe({name:"BackgroundMaterial",uniforms:Gs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(m.colorSpace)!==Te,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,v){A.getRGB(nl,lu(n)),e.buffers.color.setClear(nl.r,nl.g,nl.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,v=1){o.set(A),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:d,addToRenderList:x,dispose:w}}function Wv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(X,R,L,O,_){let D=!1,z=f(X,O,L,R);r!==z&&(r=z,c(r.object)),D=p(X,O,L,_),D&&g(X,O,L,_),_!==null&&t.update(_,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,w(X,R,L,O),_!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(_).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function f(X,R,L,O){let _=O.wireframe===!0,D=i[R.id];D===void 0&&(D={},i[R.id]=D);let z=X.isInstancedMesh===!0?X.id:0,V=D[z];V===void 0&&(V={},D[z]=V);let W=V[L.id];W===void 0&&(W={},V[L.id]=W);let N=W[_];return N===void 0&&(N=u(l()),W[_]=N),N}function u(X){let R=[],L=[],O=[];for(let _=0;_<e;_++)R[_]=0,L[_]=0,O[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:O,object:X,attributes:{},index:null}}function p(X,R,L,O){let _=r.attributes,D=R.attributes,z=0,V=L.getAttributes();for(let W in V)if(V[W].location>=0){let H=_[W],k=D[W];if(k===void 0&&(W==="instanceMatrix"&&X.instanceMatrix&&(k=X.instanceMatrix),W==="instanceColor"&&X.instanceColor&&(k=X.instanceColor)),H===void 0||H.attribute!==k||k&&H.data!==k.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(X,R,L,O){let _={},D=R.attributes,z=0,V=L.getAttributes();for(let W in V)if(V[W].location>=0){let H=D[W];H===void 0&&(W==="instanceMatrix"&&X.instanceMatrix&&(H=X.instanceMatrix),W==="instanceColor"&&X.instanceColor&&(H=X.instanceColor));let k={};k.attribute=H,H&&H.data&&(k.data=H.data),_[W]=k,z++}r.attributes=_,r.attributesNum=z,r.index=O}function b(){let X=r.newAttributes;for(let R=0,L=X.length;R<L;R++)X[R]=0}function y(X){d(X,0)}function d(X,R){let L=r.newAttributes,O=r.enabledAttributes,_=r.attributeDivisors;L[X]=1,O[X]===0&&(n.enableVertexAttribArray(X),O[X]=1),_[X]!==R&&(n.vertexAttribDivisor(X,R),_[X]=R)}function x(){let X=r.newAttributes,R=r.enabledAttributes;for(let L=0,O=R.length;L<O;L++)R[L]!==X[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function E(X,R,L,O,_,D,z){z===!0?n.vertexAttribIPointer(X,R,L,_,D):n.vertexAttribPointer(X,R,L,O,_,D)}function w(X,R,L,O){b();let _=O.attributes,D=L.getAttributes(),z=R.defaultAttributeValues;for(let V in D){let W=D[V];if(W.location>=0){let N=_[V];if(N===void 0&&(V==="instanceMatrix"&&X.instanceMatrix&&(N=X.instanceMatrix),V==="instanceColor"&&X.instanceColor&&(N=X.instanceColor)),N!==void 0){let H=N.normalized,k=N.itemSize,F=t.get(N);if(F===void 0)continue;let M=F.buffer,S=F.type,B=F.bytesPerElement,C=S===n.INT||S===n.UNSIGNED_INT||N.gpuType===yc;if(N.isInterleavedBufferAttribute){let P=N.data,G=P.isInterleavedBuffer===!0?P.stride:P.itemSize,j=N.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)d(W.location+$,P.meshPerAttribute);X.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let $=0;$<W.locationSize;$++)y(W.location+$);n.bindBuffer(n.ARRAY_BUFFER,M);for(let $=0;$<W.locationSize;$++)E(W.location+$,k/W.locationSize,S,H,G*B,(j+k/W.locationSize*$)*B,C)}else{if(N.isInstancedBufferAttribute){for(let P=0;P<W.locationSize;P++)d(W.location+P,N.meshPerAttribute);X.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let P=0;P<W.locationSize;P++)y(W.location+P);n.bindBuffer(n.ARRAY_BUFFER,M);for(let P=0;P<W.locationSize;P++)E(W.location+P,k/W.locationSize,S,H,k*B,k/W.locationSize*P*B,C)}}else if(z!==void 0){let H=z[V];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(W.location,H);break;case 3:n.vertexAttrib3fv(W.location,H);break;case 4:n.vertexAttrib4fv(W.location,H);break;default:n.vertexAttrib1fv(W.location,H)}}}}x()}function A(){I();for(let X in i){let R=i[X];for(let L in R){let O=R[L];for(let _ in O){let D=O[_];for(let z in D)h(D[z].object),delete D[z];delete O[_]}}delete i[X]}}function v(X){if(i[X.id]===void 0)return;let R=i[X.id];for(let L in R){let O=R[L];for(let _ in O){let D=O[_];for(let z in D)h(D[z].object),delete D[z];delete O[_]}}delete i[X.id]}function m(X){for(let R in i){let L=i[R];for(let O in L){let _=L[O];if(_[X.id]===void 0)continue;let D=_[X.id];for(let z in D)h(D[z].object),delete D[z];delete _[X.id]}}}function T(X){for(let R in i){let L=i[R],O=X.isInstancedMesh===!0?X.id:0,_=L[O];if(_!==void 0){for(let D in _){let z=_[D];for(let V in z)h(z[V].object),delete z[V];delete _[D]}delete L[O],Object.keys(L).length===0&&delete i[R]}}}function I(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:y,disableUnusedAttributes:x}}function Yv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==li&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let T=m===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==zn&&m!==Jn&&!T&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:y,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:v}}function Qv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new oi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,b=f.clipIntersection,y=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!y)r?h(null):c();else{let x=r?0:i,E=x*4,w=d.clippingState||null;l.value=w,w=h(g,u,E,p);for(let A=0;A!==E;++A)w[A]=e[A];d.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,g){let b=f!==null?f.length:0,y=null;if(b!==0){if(y=l.value,g!==!0||y===null){let d=p+b*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(y===null||y.length<d)&&(y=new Float32Array(d));for(let E=0,w=p;E!==b;++E,w+=4)o.copy(f[E]).applyMatrix4(x,a),o.normal.toArray(y,w),y[w+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}var nd=256,jv=3,Jv=20,wd=256,bd=16,Kv=3,Zv=new rt,$v=new ue,ol=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor($v));let y=new Pr(i,s,h);return y.position.copy(a),y.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,el(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===xs?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rl(t,!1,!1),i=Math.log2(t)-jv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ty(),this._integrationMaterial=ey());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Kv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ny());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ty(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function ey(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function ny(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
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
	`)}function iy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===To||p===Eo)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new Uo(g.height);return b.fromEquirectangularTexture(n,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===To||p===Eo,b=p===Gi||p===xs;if(g||b){let y=e.get(u),d=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new ol(n)),y=g?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,e.set(u,y),y.texture;if(y!==void 0)return y.texture;{let x=u.image;return g&&x&&x.height>0||b&&x&&l(x)?(i===null&&(i=new ol(n)),y=g?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,e.set(u,y),u.addEventListener("dispose",h),y.texture):null}}}return u}function a(u,p){return p===To?u.mapping=Gi:p===Eo&&(u.mapping=xs),u}function l(u){let p=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function sy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wi("WebGLRenderer: "+i+" extension not supported."),s}}}function ry(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let y in g.attributes)t.remove(g.attributes[y]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let y in b)t.update(b[y],n.ARRAY_BUFFER)}function f(g){let b=g.index,y=g.attributes.position,d=0;if(y===void 0)return;let x=b!==null?b.count:y.count-1,E=y.count>=65535?go:mo,w=new E(Math.ceil(x/3)*6,1),A=w.array;if(b!==null){let m=b.array;d=b.version;for(let T=0,I=0;T<x;T+=3){let U=m[T+0],X=m[T+1],R=m[T+2];A[I++]=U,A[I++]=X,A[I++]=X,A[I++]=R,A[I++]=R,A[I++]=U}}else{d=y.version;for(let m=0,T=0;m<x;m+=3){let I=m+0,U=m+1,X=m+2;A[T++]=I,A[T++]=U,A[T++]=U,A[T++]=X,A[T++]=X,A[T++]=I}}w.version=d;let v=r.get(g);v&&t.remove(v),r.set(g,w)}function u(g){let b=r.get(g);if(b){let y=g.index;y!==null&&b.version<y.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function oy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*o,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let b=0;for(let y=0;y<p;y++)b+=u[y];e.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ay(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cy(n,t,e){let i=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let I=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),b===!0&&(E=3);let w=a.attributes.position.count*E,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*A*4*f),m=new ho(v,w,A,f);m.type=Jn,m.needsUpdate=!0;let T=E*4;for(let U=0;U<f;U++){let X=y[U],R=d[U],L=x[U],O=w*A*4*U;for(let _=0;_<X.count;_++){let D=_*T;p===!0&&(s.fromBufferAttribute(X,_),v[O+D+0]=s.x,v[O+D+1]=s.y,v[O+D+2]=s.z,v[O+D+3]=0),g===!0&&(s.fromBufferAttribute(R,_),v[O+D+4]=s.x,v[O+D+5]=s.y,v[O+D+6]=s.z,v[O+D+7]=0),b===!0&&(s.fromBufferAttribute(L,_),v[O+D+8]=s.x,v[O+D+9]=s.y,v[O+D+10]=s.z,v[O+D+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new pe(w,A)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ly(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var hy={[kh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function uy(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fn;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,f),p=new Cr(-1,1,1,-1,0,1),g=null,b=null,y=!1,d,x=null,E=[],w=!1,A=performance.now();this.setSize=function(v,m){o.setSize(v,m),a!==null&&a.setSize(v,m),l!==null&&l.setSize(v,m);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(v,m)}},this.setEffects=function(v){E=v,w=E.length>0&&E[0].isRenderPass===!0;let m=o.width,T=o.height;E.length>0&&a===null&&(a=new _n(m,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new _n(m,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(U=>U.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new ai(m,T),r===!0&&(c.format=Ei,c.type=Hs)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let U=0;U<E.length;U++){let X=E[U];X.setSize&&X.setSize(m,T),I&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(v,m){if(y||v.toneMapping===Ti&&E.length===0)return!1;if(x=m,m!==null){let T=m.width,I=m.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return w===!1&&v.setRenderTarget(o),d=v.toneMapping,v.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=d,y=!0;let m=performance.now(),T=(m-A)/1e3;A=m;let I=o,U=a;for(let X=0;X<E.length;X++){let R=E[X];R.enabled!==!1&&(R.render(v,U,I,T),R.needsSwap!==!1&&(I=U,U=U===a?l:a))}if(g!==v.outputColorSpace||b!==v.toneMapping){g=v.outputColorSpace,b=v.toneMapping,f.defines={},ge.getTransfer(g)===Te&&(f.defines.SRGB_TRANSFER="");let X=hy[b];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(x),v.render(u,p),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ad=new un,Sd=new ai(1,1),Td=new vo(1),Ed=new ho,Cd=new ja,Rd=new xo,id=[],sd=[],rd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),nn(e,i)}}function xy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),nn(e,i)}}function vy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;rd.set(i),n.uniformMatrix4fv(this.addr,!1,rd),nn(e,i)}}function yy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function by(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function ll(n){return n.version===0&&(n.compareFunction=ru,n.needsUpdate=!0),n}function Ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ll(Sd):r=Ad,e.setTexture2D(t||r,s)}function Cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cd,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ll(Td):r=Rd,e.setTextureCube(t||r,s)}function Py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ed,s)}function Iy(n){switch(n){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return _y;case 35669:case 35673:return wy;case 5125:return by;case 36294:return Ay;case 36295:return Sy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(n,t){n.uniform1fv(this.addr,t)}function Dy(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function By(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ny(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function zy(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fy(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Uy(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Oy(n,t){n.uniform1iv(this.addr,t)}function ky(n,t){n.uniform2iv(this.addr,t)}function Hy(n,t){n.uniform3iv(this.addr,t)}function Gy(n,t){n.uniform4iv(this.addr,t)}function Vy(n,t){n.uniform1uiv(this.addr,t)}function Xy(n,t){n.uniform2uiv(this.addr,t)}function Wy(n,t){n.uniform3uiv(this.addr,t)}function Yy(n,t){n.uniform4uiv(this.addr,t)}function qy(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ll(Sd):o=Ad;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qy(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cd,r[o])}function jy(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ll(Td):o=Rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Jy(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function Ky(n){switch(n){case 5126:return Ly;case 35664:return Dy;case 35665:return By;case 35666:return Ny;case 35674:return zy;case 35675:return Fy;case 35676:return Uy;case 5124:case 35670:return Oy;case 35667:case 35671:return ky;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Xy;case 36295:return Wy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Jy}}var _u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ky(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;function cd(n,t){n.seq.push(t),n.map[t.id]=t}function Zy(n,t,e){let i=n.name,s=i.length;for(vu.lastIndex=0;;){let r=vu.exec(i),o=vu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cd(e,c===void 0?new _u(a,n,t):new wu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new bu(a),cd(e,f)),e=f}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ld(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $y=37297,tM=0;function eM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hd=new se;function nM(n){ge._getMatrix(hd,ge.workingColorSpace,n);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ud(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+eM(n.getShaderSource(t),a)}else return r}function iM(n,t){let e=nM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[kh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Vh]:"ACESFilmic",[Wh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};function rM(n,t){let e=sM[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new rt;function oM(){ge.getLuminanceCoefficients(il);let n=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function cM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Fo(n){return n!==""}function fd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(hM,uM)}function uM(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(n){return n.replace(fM,dM)}function dM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pM={[So]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function mM(n){return pM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[xs]:"ENVMAP_MODE_REFRACTION"};function xM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function yM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vM[n.combine]||"ENVMAP_BLENDING_NONE"}function MM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xM(e),f=yM(e),u=aM(e),p=cM(r),g=s.createProgram(),b,y,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fo).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fo).join(`
`),y.length>0&&(y+=`
`)):(b=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),y=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ti?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,iM("linearToOutputTexel",e.outputColorSpace),oM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Au(o),o=fd(o,e),o=dd(o,e),a=Au(a),a=fd(a,e),a=dd(a,e),o=pd(o),a=pd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=d+b+o,E=d+y+a,w=ld(s,s.VERTEX_SHADER,x),A=ld(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(U){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",O=X.trim(),_=R.trim(),D=L.trim(),z=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,A);else{let W=ud(s,w,"vertex"),N=ud(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+W+`
`+N)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(_===""||D==="")&&(V=!1);V&&(U.diagnostics={runnable:z,programLog:O,vertexShader:{log:_,prefix:b},fragmentShader:{log:D,prefix:y}})}s.deleteShader(w),s.deleteShader(A),m=new Br(s,g),T=lM(s,g)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,$y)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var _M=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tu(t),e.set(t,i)),i}},Tu=class{constructor(t){this.id=_M++,this.code=t,this.usedTimes=0}};function wM(n){return n===vs||n===Lo||n===Do}function bM(n,t,e,i,s,r){let o=new uo,a=new Su,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,T,I,U,X,R){let L=U.fog,O=X.geometry,_=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?U.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||_,D),V=u[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&ie("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let N=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,H=N!==void 0?N.length:0,k=0;O.morphAttributes.position!==void 0&&(k=1),O.morphAttributes.normal!==void 0&&(k=2),O.morphAttributes.color!==void 0&&(k=3);let F,M,S,B;if(V){let Ft=Ri[V];F=Ft.vertexShader,M=Ft.fragmentShader}else{F=m.vertexShader,M=m.fragmentShader;let Ft=a.getVertexShaderStage(m),qt=a.getFragmentShaderStage(m);a.update(m,Ft,qt),S=Ft.id,B=qt.id}let C=n.getRenderTarget(),P=n.state.buffers.depth.getReversed(),G=X.isInstancedMesh===!0,j=X.isBatchedMesh===!0,$=!!m.map,q=!!m.matcap,tt=!!z,J=tt&&z.isPMREMTexture===!0,K=!!m.aoMap,it=!!m.lightMap,at=!!m.bumpMap&&m.wireframe===!1,ot=!!m.normalMap,dt=!!m.displacementMap,ut=!!m.emissiveMap,yt=!!m.metalnessMap,It=!!m.roughnessMap,Lt=m.anisotropy>0,et=m.clearcoat>0,At=m.diffuseRoughness>0,Et=m.dispersion>0,Vt=m.retroreflectivity>0,vt=m.iridescence>0,de=m.sheen>0,Yt=m.transmission>0,Gt=Lt&&!!m.anisotropyMap,Z=et&&!!m.clearcoatMap,Y=et&&!!m.clearcoatNormalMap,ct=et&&!!m.clearcoatRoughnessMap,wt=At&&!!m.diffuseRoughnessMap,xt=vt&&!!m.iridescenceMap,Pt=vt&&!!m.iridescenceThicknessMap,Rt=de&&!!m.sheenColorMap,pt=de&&!!m.sheenRoughnessMap,gt=!!m.specularMap,Ct=!!m.specularColorMap,Ht=!!m.specularIntensityMap,nt=Yt&&!!m.transmissionMap,mt=Yt&&!!m.thicknessMap,_t=!!m.gradientMap,St=!!m.alphaMap,Nt=m.alphaTest>0,zt=!!m.alphaHash,$t=!!m.extensions,Mt=Ti;m.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let ce=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Jt={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:F,fragmentShader:M,defines:m.defines,customVertexShaderID:S,customFragmentShaderID:B,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:j,batchingColor:j&&X._colorsTexture!==null,instancing:G,instancingColor:G&&X.instanceColor!==null,instancingMorph:G&&X.morphTexture!==null,outputColorSpace:C===null?n.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:q,envMap:tt,envMapMode:tt&&z.mapping,envMapPMREM:J,envMapMaxLod:J?ce.length-1:null,envMapSize:J?ce[0].width:null,aoMap:K,lightMap:it,bumpMap:at,normalMap:ot,displacementMap:dt,emissiveMap:ut,normalMapObjectSpace:ot&&m.normalMapType===F0,normalMapTangentSpace:ot&&m.normalMapType===nu,packedNormalMap:ot&&m.normalMapType===nu&&wM(m.normalMap.format),metalnessMap:yt,roughnessMap:It,anisotropy:Lt,anisotropyMap:Gt,clearcoat:et,clearcoatMap:Z,clearcoatNormalMap:Y,clearcoatRoughnessMap:ct,diffuseRoughness:At,diffuseRoughnessMap:wt,dispersion:Et,retroreflection:Vt,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:de,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:Ht,transmission:Yt,transmissionMap:nt,thicknessMap:mt,gradientMap:_t,opaque:m.transparent===!1&&m.blending===Lr&&m.alphaToCoverage===!1,alphaMap:St,alphaTest:Nt,alphaHash:zt,combine:m.combine,mapUv:$&&p(m.map.channel),aoMapUv:K&&p(m.aoMap.channel),lightMapUv:it&&p(m.lightMap.channel),bumpMapUv:at&&p(m.bumpMap.channel),normalMapUv:ot&&p(m.normalMap.channel),displacementMapUv:dt&&p(m.displacementMap.channel),emissiveMapUv:ut&&p(m.emissiveMap.channel),metalnessMapUv:yt&&p(m.metalnessMap.channel),roughnessMapUv:It&&p(m.roughnessMap.channel),anisotropyMapUv:Gt&&p(m.anisotropyMap.channel),clearcoatMapUv:Z&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(m.sheenRoughnessMap.channel),specularMapUv:gt&&p(m.specularMap.channel),specularColorMapUv:Ct&&p(m.specularColorMap.channel),specularIntensityMapUv:Ht&&p(m.specularIntensityMap.channel),transmissionMapUv:nt&&p(m.transmissionMap.channel),thicknessMapUv:mt&&p(m.thicknessMap.channel),alphaMapUv:St&&p(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||Lt),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!O.attributes.uv&&($||St),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:P,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:k,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&ge.getTransfer(m.map.colorSpace)===Te,decodeVideoTextureEmissive:ut&&m.emissiveMap.isVideoTexture===!0&&ge.getTransfer(m.emissiveMap.colorSpace)===Te,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ce,flipSided:m.side===We,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:$t&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&m.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function b(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)T.push(I),T.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(y(T,m),d(T,m)),T.push(m.customProgramCacheKey),T.join()}function y(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function d(m,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let T=u[m.type],I;if(T){let U=Ri[T];I=J0.clone(U.uniforms)}else I=m.uniforms;return I}function E(m,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new MM(n,T,m,s),c.push(I),h.set(T,I)),I}function w(m){if(--m.usedTimes===0){let T=c.indexOf(m);c[T]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:v}}function AM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function SM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,b,y,d){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:y,group:d},n[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=o(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=y,x.group=d),t++,x}function l(u,p,g,b,y,d,x){x.reversedDepth===!0&&(y=-y);let E=a(u,p,g,b,y,d);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,p,g,b,y,d){let x=a(u,p,g,b,y,d);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||SM),i.length>1&&i.sort(p||gd),s.length>1&&s.sort(p||gd)}function f(){for(let u=t,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function TM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new xd,n.set(i,[o])):s>=r.length?(o=new xd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function EM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ue};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return n[t.id]=e,e}}}function CM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RM=0;function PM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function IM(n){let t=new EM,e=CM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Ae,o=new Ae;function a(c){let h=0,f=0,u=0,p=0,g=0,b=0,y=0,d=0,x=0,E=0,w=0,A=0,v=0,m=0,T=0,I=0;c.sort(PM);for(let X=0,R=c.length;X<R;X++){let L=c[X],O=L.color,_=L.intensity,D=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===vs?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*_,f+=O.g*_,u+=O.b*_;else if(L.isSunLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,N=e.get(L);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=N,i.sunShadowMap[g]=z;let H=W.getViewportCount();for(let k=0;k<H;k++)i.sunShadowMatrix[b+k]=W.getMatrix(k),i.sunShadowCascade[b+k]=W._cascadeData[k];b+=H,g++}i.sun[p]=V,p++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,N=e.get(L);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.directionalShadow[y]=N,i.directionalShadowMap[y]=z,i.directionalShadowMatrix[y]=L.shadow.matrix,A++}i.directional[y]=V,y++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(O).multiplyScalar(_),V.distance=D,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;let W=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[x]=W.matrix,L.castShadow){let N=e.get(L);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=z,m++}x++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(O).multiplyScalar(_),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=V,E++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let W=L.shadow,N=e.get(L);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,i.pointShadow[d]=N,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=L.shadow.matrix,v++}i.point[d]=V,d++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(_),V.groundColor.copy(L.groundColor).multiplyScalar(_),i.hemi[w]=V,w++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let U=i.hash;(U.sunLength!==p||U.directionalLength!==y||U.pointLength!==d||U.spotLength!==x||U.rectAreaLength!==E||U.hemiLength!==w||U.numSunShadows!==g||U.numDirectionalShadows!==A||U.numPointShadows!==v||U.numSpotShadows!==m||U.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=y,i.spot.length=x,i.rectArea.length=E,i.point.length=d,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,U.sunLength=p,U.directionalLength=y,U.pointLength=d,U.spotLength=x,U.rectAreaLength=E,U.hemiLength=w,U.numSunShadows=g,U.numDirectionalShadows=A,U.numPointShadows=v,U.numSpotShadows=m,U.numSpotMaps=T,i.version=RM++)}function l(c,h){let f=0,u=0,p=0,g=0,b=0,y=0,d=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let w=c[x];if(w.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),f++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(w.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(w.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let A=i.hemi[y];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),y++}}}return{setup:a,setupView:l,state:i}}function vd(n){let t=new IM(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function LM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vd(n),t.set(s,[a])):r>=o.length?(a=new vd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`,NM=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],zM=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],yd=new Ae,zo=new rt,yu=new rt;function FM(n,t,e){let i=new Us,s=new pe,r=new pe,o=new ae,a=new $a,l=new tc,c={},h=e.maxTextureSize,f={[gs]:We,[We]:gs,[Ce]:Ce},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:DM,fragmentShader:BM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new fn;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ne(g,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let d=this.type;this.render=function(v,m,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||v.length===0)return;this.type===y0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let I=n.getRenderTarget(),U=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Os),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=d!==this.type;L&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(_=>_.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,_=v.length;O<_;O++){let D=v[O],z=D.shadow;if(z===void 0){ie("WebGLShadowMap:",D,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ir){if(D.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:vs,type:ci,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),z.map.texture.name=D.name+".shadowMap",z.map.depthTexture=new ai(s.x,s.y,Jn),z.map.depthTexture.name=D.name+".shadowMapDepth",z.map.depthTexture.format=bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He}else D.isPointLight?(z.map=new Uo(s.x),z.map.depthTexture=new vo(s.x,Fn)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new ai(s.x,s.y,Fn)),z.map.depthTexture.name=D.name+".shadowMap",z.map.depthTexture.format=bi,this.type===So?(z.map.depthTexture.compareFunction=W?su:iu,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let N=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();D.isPointLight!==!0&&z.updateMatrices(D,T);let H=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let k=0;k<N;k++){let F=z.getCamera(k);if(D.isPointLight){let M=z.camera,S=z.matrix,B=D.distance||M.far;B!==M.far&&(M.far=B,M.updateProjectionMatrix()),zo.setFromMatrixPosition(D.matrixWorld),M.position.copy(zo),yu.copy(M.position),yu.add(NM[k]),M.up.copy(zM[k]),M.lookAt(yu),M.updateMatrixWorld(),S.makeTranslation(-zo.x,-zo.y,-zo.z),yd.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yd,M.coordinateSystem,M.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,k),n.clear();else{k===0&&(n.setRenderTarget(z.map),n.clear());let M=z.getViewport(k);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),R.viewport(o)}i=z.getFrustum(k),w(m,T,F,D,H,this.type)}z.isPointLightShadow!==!0&&this.type===Ir&&x(z,T),z.needsUpdate=!1}d=this.type,y.needsUpdate=!1,n.setRenderTarget(I,U,X)};function x(v,m){let T=t.update(b);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new _n(s.x,s.y,{format:vs,type:ci}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,T,u,b,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,T,p,b,null)}function E(v,m,T,I){let U=null,X=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(X!==void 0)U=X;else if(U=T.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=U.uuid,L=m.uuid,O=c[R];O===void 0&&(O={},c[R]=O);let _=O[L];_===void 0&&(_=U.clone(),O[L]=_,m.addEventListener("dispose",A)),U=_}if(U.visible=m.visible,U.wireframe=m.wireframe,I===Ir?U.side=m.shadowSide!==null?m.shadowSide:m.side:U.side=m.shadowSide!==null?m.shadowSide:f[m.side],U.alphaMap=m.alphaMap,U.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,U.map=m.map,U.clipShadows=m.clipShadows,U.clippingPlanes=m.clippingPlanes,U.clipIntersection=m.clipIntersection,U.displacementMap=m.displacementMap,U.displacementScale=m.displacementScale,U.displacementBias=m.displacementBias,U.wireframeLinewidth=m.wireframeLinewidth,U.linewidth=m.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let R=n.properties.get(U);R.light=T}return U}function w(v,m,T,I,U,X){if(v.visible===!1)return;if(v.layers.test(U)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&X===Ir)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let O=t.update(v),_=v.material;if(Array.isArray(_)){let D=O.groups;for(let z=0,V=D.length;z<V;z++){let W=D[z],N=_[W.materialIndex];if(N&&N.visible){let H=E(v,N,I,X);v.onBeforeShadow(n,v,m,T,O,H,W),n.renderBufferDirect(T,null,O,H,v,W),v.onAfterShadow(n,v,m,T,O,H,W)}}}else if(_.visible){let D=E(v,_,I,X);v.onBeforeShadow(n,v,m,T,O,D,null),n.renderBufferDirect(T,null,O,D,v,null),v.onAfterShadow(n,v,m,T,O,D,null)}}let L=v.children;for(let O=0,_=L.length;O<_;O++)w(L[O],m,T,I,U,X)}function A(v){v.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],U=v.target.uuid;U in I&&(I[U].dispose(),delete I[U])}}}function UM(n,t){function e(){let nt=!1,mt=new ae,_t=null,St=new ae(0,0,0,0);return{setMask:function(Nt){_t!==Nt&&!nt&&(n.colorMask(Nt,Nt,Nt,Nt),_t=Nt)},setLocked:function(Nt){nt=Nt},setClear:function(Nt,zt,$t,Mt,ce){ce===!0&&(Nt*=Mt,zt*=Mt,$t*=Mt),mt.set(Nt,zt,$t,Mt),St.equals(mt)===!1&&(n.clearColor(Nt,zt,$t,Mt),St.copy(mt))},reset:function(){nt=!1,_t=null,St.set(-1,0,0,0)}}}function i(){let nt=!1,mt=!1,_t=null,St=null,Nt=null;return{setReversed:function(zt){if(mt!==zt){let $t=t.get("EXT_clip_control");zt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),mt=zt;let Mt=Nt;Nt=null,this.setClear(Mt)}},getReversed:function(){return mt},setTest:function(zt){zt?P(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(zt){_t!==zt&&!nt&&(n.depthMask(zt),_t=zt)},setFunc:function(zt){if(mt&&(zt=Q0[zt]),St!==zt){switch(zt){case Fa:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case _r:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=zt}},setLocked:function(zt){nt=zt},setClear:function(zt){Nt!==zt&&(Nt=zt,mt&&(zt=1-zt),n.clearDepth(zt))},reset:function(){nt=!1,_t=null,St=null,Nt=null,mt=!1}}}function s(){let nt=!1,mt=null,_t=null,St=null,Nt=null,zt=null,$t=null,Mt=null,ce=null;return{setTest:function(Jt){nt||(Jt?P(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(Jt){mt!==Jt&&!nt&&(n.stencilMask(Jt),mt=Jt)},setFunc:function(Jt,Ft,qt){(_t!==Jt||St!==Ft||Nt!==qt)&&(n.stencilFunc(Jt,Ft,qt),_t=Jt,St=Ft,Nt=qt)},setOp:function(Jt,Ft,qt){(zt!==Jt||$t!==Ft||Mt!==qt)&&(n.stencilOp(Jt,Ft,qt),zt=Jt,$t=Ft,Mt=qt)},setLocked:function(Jt){nt=Jt},setClear:function(Jt){ce!==Jt&&(n.clearStencil(Jt),ce=Jt)},reset:function(){nt=!1,mt=null,_t=null,St=null,Nt=null,zt=null,$t=null,Mt=null,ce=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],b=null,y=!1,d=null,x=null,E=null,w=null,A=null,v=null,m=null,T=new ue(0,0,0),I=0,U=!1,X=null,R=null,L=null,O=null,_=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=V>=2);let N=null,H={},k=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),M=new ae().fromArray(k),S=new ae().fromArray(F);function B(nt,mt,_t,St){let Nt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(nt,zt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<_t;$t++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(mt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return zt}let C={};C[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),C[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),C[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(n.DEPTH_TEST),o.setFunc(Mr),ot(!1),dt(Dh),P(n.CULL_FACE),it(Os);function P(nt){h[nt]!==!0&&(n.enable(nt),h[nt]=!0)}function G(nt){h[nt]!==!1&&(n.disable(nt),h[nt]=!1)}function j(nt,mt){return nt===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===mt&&u[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),u[n.DRAW_FRAMEBUFFER]=mt,u[n.READ_FRAMEBUFFER]=mt,!0):u[nt]===mt?!1:(n.bindFramebuffer(nt,mt),u[nt]=mt,!0)}function $(nt){return nt===n.FRAMEBUFFER&&(nt=n.DRAW_FRAMEBUFFER),u[nt]||null}function q(nt,mt){let _t=g,St=!1;if(nt){_t=p.get(mt),_t===void 0&&(_t=[],p.set(mt,_t));let Nt=nt.textures;if(_t.length!==Nt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,$t=Nt.length;zt<$t;zt++)_t[zt]=n.COLOR_ATTACHMENT0+zt;_t.length=Nt.length,St=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,St=!0);St&&n.drawBuffers(_t)}function tt(nt){return b!==nt?(n.useProgram(nt),b=nt,!0):!1}let J={[ks]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[_0]:n.FUNC_REVERSE_SUBTRACT};J[w0]=n.MIN,J[b0]=n.MAX;let K={[pc]:n.ZERO,[mc]:n.ONE,[A0]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[C0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[gc]:n.DST_ALPHA,[S0]:n.ONE_MINUS_SRC_COLOR,[Uh]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[xc]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[L0]:n.ONE_MINUS_CONSTANT_ALPHA};function it(nt,mt,_t,St,Nt,zt,$t,Mt,ce,Jt){if(nt===Os){y===!0&&(G(n.BLEND),y=!1);return}if(y===!1&&(P(n.BLEND),y=!0),nt!==dc){if(nt!==d||Jt!==U){if((x!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),x=ks,A=ks),Jt)switch(nt){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",nt);break}E=null,w=null,v=null,m=null,T.set(0,0,0),I=0,d=nt,U=Jt}return}Nt=Nt||mt,zt=zt||_t,$t=$t||St,(mt!==x||Nt!==A)&&(n.blendEquationSeparate(J[mt],J[Nt]),x=mt,A=Nt),(_t!==E||St!==w||zt!==v||$t!==m)&&(n.blendFuncSeparate(K[_t],K[St],K[zt],K[$t]),E=_t,w=St,v=zt,m=$t),(Mt.equals(T)===!1||ce!==I)&&(n.blendColor(Mt.r,Mt.g,Mt.b,ce),T.copy(Mt),I=ce),d=nt,U=!1}function at(nt,mt){nt.side===Ce?G(n.CULL_FACE):P(n.CULL_FACE);let _t=nt.side===We;mt&&(_t=!_t),ot(_t),nt.blending===Lr&&nt.transparent===!1?it(Os):it(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let St=nt.stencilWrite;a.setTest(St),St&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),yt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(nt){X!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),X=nt)}function dt(nt){nt!==x0?(P(n.CULL_FACE),nt!==R&&(nt===Dh?n.cullFace(n.BACK):nt===v0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),R=nt}function ut(nt){nt!==L&&(z&&n.lineWidth(nt),L=nt)}function yt(nt,mt,_t){nt?(P(n.POLYGON_OFFSET_FILL),(O!==mt||_!==_t)&&(O=mt,_=_t,o.getReversed()&&(mt=-mt,_t=-_t),n.polygonOffset(mt,_t))):G(n.POLYGON_OFFSET_FILL)}function It(nt){nt?P(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function Lt(nt){nt===void 0&&(nt=n.TEXTURE0+D-1),N!==nt&&(n.activeTexture(nt),N=nt)}function et(nt,mt,_t){_t===void 0&&(N===null?_t=n.TEXTURE0+D-1:_t=N);let St=H[_t];St===void 0&&(St={type:void 0,texture:void 0},H[_t]=St),(St.type!==nt||St.texture!==mt)&&(N!==_t&&(n.activeTexture(_t),N=_t),n.bindTexture(nt,mt||C[nt]),St.type=nt,St.texture=mt)}function At(){let nt=H[N];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Vt(){try{n.compressedTexImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function vt(){try{n.texSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function de(){try{n.texSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Z(){try{n.texStorage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Y(){try{n.texStorage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function ct(){try{n.texImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function wt(){try{n.texImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function xt(nt){return f[nt]!==void 0?f[nt]:n.getParameter(nt)}function Pt(nt,mt){f[nt]!==mt&&(n.pixelStorei(nt,mt),f[nt]=mt)}function Rt(nt){M.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function pt(nt){S.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),S.copy(nt))}function gt(nt,mt){let _t=c.get(mt);_t===void 0&&(_t=new WeakMap,c.set(mt,_t));let St=_t.get(nt);St===void 0&&(St=n.getUniformBlockIndex(mt,nt.name),n.uniformBlockBinding(mt,St,St),_t.set(nt,St))}function Ct(nt,mt,_t){let Nt=c.get(mt).get(nt);l[Nt]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,_t),l[Nt]=_t)}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,H={},u={},l={},p=new WeakMap,g=[],b=null,y=!1,d=null,x=null,E=null,w=null,A=null,v=null,m=null,T=new ue(0,0,0),I=0,U=!1,X=null,R=null,L=null,O=null,_=null,M.set(0,0,n.canvas.width,n.canvas.height),S.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:G,bindFramebuffer:j,getBoundFramebuffer:$,drawBuffers:q,useProgram:tt,setBlending:it,setMaterial:at,setFlipSided:ot,setCullFace:dt,setLineWidth:ut,setPolygonOffset:yt,setScissorTest:It,activeTexture:Lt,bindTexture:et,unbindTexture:At,compressedTexImage2D:Et,compressedTexImage3D:Vt,texImage2D:ct,texImage3D:wt,pixelStorei:Pt,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:Z,texStorage3D:Y,texSubImage2D:vt,texSubImage3D:de,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Gt,scissor:Rt,viewport:pt,reset:Ht}}function OM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,b=new FinalizationRegistry(Z=>g.delete(Z)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(Z,Y){return y?new OffscreenCanvas(Z,Y):lo("canvas")}function x(Z,Y,ct){let wt=1,xt=Gt(Z);if((xt.width>ct||xt.height>ct)&&(wt=ct/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Pt=Math.floor(wt*xt.width),Rt=Math.floor(wt*xt.height);u===void 0&&(u=d(Pt,Rt));let pt=Y?d(Pt,Rt):u;return pt.width=Pt,pt.height=Rt,pt.getContext("2d").drawImage(Z,0,0,Pt,Rt),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Pt+"x"+Rt+")."),pt}else return"data"in Z&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),Z;return Z}function E(Z){return Z.type===Jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function w(Z){n.generateMipmap(Z)}function A(Z){return Z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?n.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(Z,Y,ct,wt,xt,Pt=!1){if(Z!==null){if(n[Z]!==void 0)return n[Z];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Rt;wt&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=Y;if(Y===n.RED&&(ct===n.FLOAT&&(pt=n.R32F),ct===n.HALF_FLOAT&&(pt=n.R16F),ct===n.UNSIGNED_BYTE&&(pt=n.R8),ct===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.R16_EXT),ct===n.SHORT&&Rt&&(pt=Rt.R16_SNORM_EXT)),Y===n.RED_INTEGER&&(ct===n.UNSIGNED_BYTE&&(pt=n.R8UI),ct===n.UNSIGNED_SHORT&&(pt=n.R16UI),ct===n.UNSIGNED_INT&&(pt=n.R32UI),ct===n.BYTE&&(pt=n.R8I),ct===n.SHORT&&(pt=n.R16I),ct===n.INT&&(pt=n.R32I)),Y===n.RG&&(ct===n.FLOAT&&(pt=n.RG32F),ct===n.HALF_FLOAT&&(pt=n.RG16F),ct===n.UNSIGNED_BYTE&&(pt=n.RG8),ct===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RG16_EXT),ct===n.SHORT&&Rt&&(pt=Rt.RG16_SNORM_EXT)),Y===n.RG_INTEGER&&(ct===n.UNSIGNED_BYTE&&(pt=n.RG8UI),ct===n.UNSIGNED_SHORT&&(pt=n.RG16UI),ct===n.UNSIGNED_INT&&(pt=n.RG32UI),ct===n.BYTE&&(pt=n.RG8I),ct===n.SHORT&&(pt=n.RG16I),ct===n.INT&&(pt=n.RG32I)),Y===n.RGB_INTEGER&&(ct===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),ct===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),ct===n.UNSIGNED_INT&&(pt=n.RGB32UI),ct===n.BYTE&&(pt=n.RGB8I),ct===n.SHORT&&(pt=n.RGB16I),ct===n.INT&&(pt=n.RGB32I)),Y===n.RGBA_INTEGER&&(ct===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),ct===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),ct===n.UNSIGNED_INT&&(pt=n.RGBA32UI),ct===n.BYTE&&(pt=n.RGBA8I),ct===n.SHORT&&(pt=n.RGBA16I),ct===n.INT&&(pt=n.RGBA32I)),Y===n.RGB&&(ct===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGB16_EXT),ct===n.SHORT&&Rt&&(pt=Rt.RGB16_SNORM_EXT),ct===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),ct===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),Y===n.RGBA){let gt=Pt?ao:ge.getTransfer(xt);ct===n.FLOAT&&(pt=n.RGBA32F),ct===n.HALF_FLOAT&&(pt=n.RGBA16F),ct===n.UNSIGNED_BYTE&&(pt=gt===Te?n.SRGB8_ALPHA8:n.RGBA8),ct===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGBA16_EXT),ct===n.SHORT&&Rt&&(pt=Rt.RGBA16_SNORM_EXT),ct===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),ct===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(Z,Y){let ct;return Z?Y===null||Y===Fn||Y===Hs?ct=n.DEPTH24_STENCIL8:Y===Jn?ct=n.DEPTH32F_STENCIL8:Y===Dr&&(ct=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Y===null||Y===Fn||Y===Hs?ct=n.DEPTH_COMPONENT24:Y===Jn?ct=n.DEPTH_COMPONENT32F:Y===Dr&&(ct=n.DEPTH_COMPONENT16),ct}function T(Z,Y){return E(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==He&&Z.minFilter!==Mn?Math.log2(Math.max(Y.width,Y.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?Y.mipmaps.length:1}function I(Z){let Y=new WeakRef(Z);i.get(Z).__ref=Y,g.add(Y),b.register(Z,Y,Y)}function U(Z){let Y=i.get(Z).__ref;Y!==void 0&&(g.delete(Y),b.unregister(Y))}function X(Z){L(Z.target)}function R(Z){O(Z.target)}function L(Z){Z.removeEventListener("dispose",X),U(Z),D(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&f.delete(Z)}function O(Z){Z.removeEventListener("dispose",R),U(Z),V(Z)}function _(){for(let Z of g){let Y=Z.deref();Y!==void 0&&(Y.isRenderTarget===!0?O(Y):L(Y))}g.clear(),f.clear()}function D(Z){let Y=i.get(Z);if(Y.__webglInit===void 0)return;let ct=Z.source,wt=p.get(ct);if(wt){let xt=wt[Y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&z(Z),Object.keys(wt).length===0&&p.delete(ct)}i.remove(Z)}function z(Z){let Y=i.get(Z);n.deleteTexture(Y.__webglTexture);let ct=Z.source,wt=p.get(ct);delete wt[Y.__cacheKey],o.memory.textures--}function V(Z){let Y=i.get(Z);Y.__depthDisposeCallback&&Y.__depthDisposeCallback();let ct=Z.depthTexture;if(ct&&ct.renderTarget===Z&&L(ct),Z.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(Y.__webglFramebuffer[xt]))for(let Pt=0;Pt<Y.__webglFramebuffer[xt].length;Pt++)n.deleteFramebuffer(Y.__webglFramebuffer[xt][Pt]);else n.deleteFramebuffer(Y.__webglFramebuffer[xt]);Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer[xt])}else{if(Array.isArray(Y.__webglFramebuffer))for(let xt=0;xt<Y.__webglFramebuffer.length;xt++)n.deleteFramebuffer(Y.__webglFramebuffer[xt]);else n.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let xt=0;xt<Y.__webglColorRenderbuffer.length;xt++)Y.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(Y.__webglColorRenderbuffer[xt]);Y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let wt=Z.textures;for(let xt=0,Pt=wt.length;xt<Pt;xt++){let Rt=i.get(wt[xt]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(wt[xt])}i.remove(Z)}let W=0;function N(){W=0}function H(){return W}function k(Z){W=Z}function F(){let Z=W;return Z>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,Z}function M(Z){let Y=[];return Y.push(Z.wrapS),Y.push(Z.wrapT),Y.push(Z.wrapR||0),Y.push(Z.magFilter),Y.push(Z.minFilter),Y.push(Z.anisotropy),Y.push(Z.internalFormat),Y.push(Z.format),Y.push(Z.type),Y.push(Z.generateMipmaps),Y.push(Z.mipmapsAutoUpdate),Y.push(Z.premultiplyAlpha),Y.push(Z.flipY),Y.push(Z.unpackAlignment),Y.push(Z.colorSpace),Y.join()}function S(Z,Y){let ct=i.get(Z);if(Z.isVideoTexture&&de(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&ct.__version!==Z.version){let wt=Z.image;if(wt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(ct,Z,Y);return}}else Z.isExternalTexture&&(ct.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture,n.TEXTURE0+Y)}function B(Z,Y){let ct=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ct.__version!==Z.version){it(ct,Z,Y);return}else Z.isExternalTexture&&(ct.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ct.__webglTexture,n.TEXTURE0+Y)}function C(Z,Y){let ct=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ct.__version!==Z.version){it(ct,Z,Y);return}e.bindTexture(n.TEXTURE_3D,ct.__webglTexture,n.TEXTURE0+Y)}function P(Z,Y){let ct=i.get(Z);if(Z.version>0&&ct.__version!==Z.version){at(ct,Z,Y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture,n.TEXTURE0+Y)}let G={[Va]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},j={[He]:n.NEAREST,[vc]:n.NEAREST_MIPMAP_NEAREST,[Qh]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[N0]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},$={[O0]:n.NEVER,[ru]:n.ALWAYS,[k0]:n.LESS,[iu]:n.LEQUAL,[H0]:n.EQUAL,[su]:n.GEQUAL,[G0]:n.GREATER,[V0]:n.NOTEQUAL};function q(Z,Y){let ct=Y.magFilter,wt=Y.minFilter;if(Y.type===Jn&&Y.format!==bi&&Y.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((ct!==He||wt!==He&&wt!==vc)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ct=He,wt=wt!==He&&wt!==Mn&&Y.mipmaps.length>0?vc:He),n.texParameteri(Z,n.TEXTURE_WRAP_S,G[Y.wrapS]),n.texParameteri(Z,n.TEXTURE_WRAP_T,G[Y.wrapT]),(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Z,n.TEXTURE_WRAP_R,G[Y.wrapR]),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,j[ct]),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,j[wt]),Y.compareFunction&&(n.texParameteri(Z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Z,n.TEXTURE_COMPARE_FUNC,$[Y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Y.magFilter===He||Y.minFilter!==Qh&&Y.minFilter!==Vi||Y.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(Y.anisotropy>1||i.get(Y).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Z,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Y.anisotropy,s.getMaxAnisotropy())),i.get(Y).__currentAnisotropy=Y.anisotropy}}}function tt(Z,Y){let ct=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,Y.addEventListener("dispose",X),I(Y));let wt=Y.source,xt=p.get(wt);xt===void 0&&(xt={},p.set(wt,xt));let Pt=M(Y);if(Pt!==Z.__cacheKey){xt[Pt]===void 0&&(xt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),xt[Pt].usedTimes++;let Rt=xt[Z.__cacheKey];Rt!==void 0&&(xt[Z.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(Y)),Z.__cacheKey=Pt,Z.__webglTexture=xt[Pt].texture}return ct}function J(Z,Y,ct){return Math.floor(Math.floor(Z/ct)/Y)}function K(Z,Y,ct,wt){let Pt=Z.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,ct,wt,Y.data);else{Pt.sort((Ht,nt)=>Ht.start-nt.start);let Rt=0;for(let Ht=1;Ht<Pt.length;Ht++){let nt=Pt[Rt],mt=Pt[Ht],_t=nt.start+nt.count,St=J(mt.start,Y.width,4),Nt=J(nt.start,Y.width,4);mt.start<=_t+1&&St===Nt&&J(mt.start+mt.count-1,Y.width,4)===St?nt.count=Math.max(nt.count,mt.start+mt.count-nt.start):(++Rt,Pt[Rt]=mt)}Pt.length=Rt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,Y.width);for(let Ht=0,nt=Pt.length;Ht<nt;Ht++){let mt=Pt[Ht],_t=Math.floor(mt.start/4),St=Math.ceil(mt.count/4),Nt=_t%Y.width,zt=Math.floor(_t/Y.width),$t=St,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(n.TEXTURE_2D,0,Nt,zt,$t,Mt,ct,wt,Y.data)}Z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function it(Z,Y,ct){let wt=n.TEXTURE_2D;(Y.isDataArrayTexture||Y.isCompressedArrayTexture)&&(wt=n.TEXTURE_2D_ARRAY),Y.isData3DTexture&&(wt=n.TEXTURE_3D);let xt=tt(Z,Y),Pt=Y.source;e.bindTexture(wt,Z.__webglTexture,n.TEXTURE0+ct);let Rt=i.get(Pt);if(Pt.version!==Rt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+ct),(typeof ImageBitmap<"u"&&Y.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),ce=Y.colorSpace===hi?null:ge.getPrimaries(Y.colorSpace),Jt=Y.colorSpace===hi||Mt===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,Y.unpackAlignment);let gt=x(Y.image,!1,s.maxTextureSize);gt=Yt(Y,gt);let Ct=r.convert(Y.format,Y.colorSpace),Ht=r.convert(Y.type),nt=v(Y.internalFormat,Ct,Ht,Y.normalized,Y.colorSpace,Y.isVideoTexture);q(wt,Y);let mt,_t=Y.mipmaps,St=Y.isVideoTexture!==!0,Nt=Rt.__version===void 0||xt===!0,zt=Pt.dataReady,$t=T(Y,gt);if(Y.isDepthTexture)nt=m(Y.format===Ei,Y.type),Nt&&(St?e.texStorage2D(n.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,Ht,null));else if(Y.isDataTexture)if(_t.length>0){St&&Nt&&e.texStorage2D(n.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,ce=_t.length;Mt<ce;Mt++)mt=_t[Mt],St?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,Ht,mt.data):e.texImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,Ht,mt.data);Y.generateMipmaps=!1}else St?(Nt&&e.texStorage2D(n.TEXTURE_2D,$t,nt,gt.width,gt.height),zt&&K(Y,gt,Ct,Ht)):e.texImage2D(n.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,Ht,gt.data);else if(Y.isCompressedTexture)if(Y.isCompressedArrayTexture){St&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,nt,_t[0].width,_t[0].height,gt.depth);for(let Mt=0,ce=_t.length;Mt<ce;Mt++)if(mt=_t[Mt],Y.format!==li)if(Ct!==null)if(St){if(zt)if(Y.layerUpdates.size>0){let Jt=fu(mt.width,mt.height,Y.format,Y.type);for(let Ft of Y.layerUpdates){let qt=mt.data.subarray(Ft*Jt/mt.data.BYTES_PER_ELEMENT,(Ft+1)*Jt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ft,mt.width,mt.height,1,Ct,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,mt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,Ht,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,Ct,Ht,mt.data);Y.layerUpdates.size>0&&Y.clearLayerUpdates()}else{St&&Nt&&e.texStorage2D(n.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,ce=_t.length;Mt<ce;Mt++)mt=_t[Mt],Y.format!==li?Ct!==null?St?zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,mt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,Ht,mt.data):e.texImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,Ht,mt.data)}else if(Y.isDataArrayTexture)if(St){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,nt,gt.width,gt.height,gt.depth),zt)if(Y.layerUpdates.size>0){let Mt=fu(gt.width,gt.height,Y.format,Y.type);for(let ce of Y.layerUpdates){let Jt=gt.data.subarray(ce*Mt/gt.data.BYTES_PER_ELEMENT,(ce+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,gt.width,gt.height,1,Ct,Ht,Jt)}Y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(Y.isData3DTexture)St?(Nt&&e.texStorage3D(n.TEXTURE_3D,$t,nt,gt.width,gt.height,gt.depth),zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)):e.texImage3D(n.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(Y.isFramebufferTexture){if(Nt)if(St)e.texStorage2D(n.TEXTURE_2D,$t,nt,gt.width,gt.height);else{let Mt=gt.width,ce=gt.height;for(let Jt=0;Jt<$t;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,nt,Mt,ce,0,Ct,Ht,null),Mt>>=1,ce>>=1}}else if(Y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Mt=n.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(Y),Mt.onpaint=qt=>{let ye=qt.changedElements;for(let An of f)ye.includes(An.image)&&(An.needsUpdate=!0)},Mt.requestPaint();return}let ce;try{ce=Mt.getElementImageDefaultSize(gt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;Mt.requestPaint();return}let Jt=Math.ceil(ce.width),Ft=Math.ceil(ce.height);if(Jt===0||Ft===0)return;(Nt||Z.__width!==Jt||Z.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Jt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),Z.__width=Jt,Z.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:Jt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(St&&Nt){let Mt=Gt(_t[0]);e.texStorage2D(n.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}for(let Mt=0,ce=_t.length;Mt<ce;Mt++)mt=_t[Mt],St?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ct,Ht,mt):e.texImage2D(n.TEXTURE_2D,Mt,nt,Ct,Ht,mt);Y.generateMipmaps=!1}else if(St){if(Nt){let Mt=Gt(gt);e.texStorage2D(n.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Ht,gt)}else e.texImage2D(n.TEXTURE_2D,0,nt,Ct,Ht,gt);E(Y)&&Y.mipmapsAutoUpdate===!0&&w(wt),Rt.__version=Pt.version,Y.onUpdate&&Y.onUpdate(Y)}Z.__version=Y.version}function at(Z,Y,ct){if(Y.image.length!==6)return;let wt=tt(Z,Y),xt=Y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+ct);let Pt=i.get(xt);if(xt.version!==Pt.__version||wt===!0){e.activeTexture(n.TEXTURE0+ct);let Rt=ge.getPrimaries(ge.workingColorSpace),pt=Y.colorSpace===hi?null:ge.getPrimaries(Y.colorSpace),gt=Y.colorSpace===hi||Rt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,Y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=Y.isCompressedTexture||Y.image[0].isCompressedTexture,Ht=Y.image[0]&&Y.image[0].isDataTexture,nt=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!Ht?nt[Ft]=x(Y.image[Ft],!0,s.maxCubemapSize):nt[Ft]=Ht?Y.image[Ft].image:Y.image[Ft],nt[Ft]=Yt(Y,nt[Ft]);let mt=nt[0],_t=r.convert(Y.format,Y.colorSpace),St=r.convert(Y.type),Nt=v(Y.internalFormat,_t,St,Y.normalized,Y.colorSpace),zt=Y.isVideoTexture!==!0,$t=Pt.__version===void 0||wt===!0,Mt=xt.dataReady,ce=T(Y,mt);q(n.TEXTURE_CUBE_MAP,Y);let Jt;if(Y.isDepthTexture){if(Nt=m(Y.format===Ei,Y.type),$t)if(zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,mt.width,mt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,mt.width,mt.height,0,_t,St,null)}else if(Ct){zt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Nt,mt.width,mt.height);for(let Ft=0;Ft<6;Ft++){Jt=nt[Ft].mipmaps;for(let qt=0;qt<Jt.length;qt++){let ye=Jt[qt];Y.format!==li?_t!==null?zt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,0,0,ye.width,ye.height,_t,ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,Nt,ye.width,ye.height,0,ye.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,0,0,ye.width,ye.height,_t,St,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt,Nt,ye.width,ye.height,0,_t,St,ye.data)}}}else{if(Jt=Y.mipmaps,zt&&$t){Jt.length>0&&ce++;let Ft=Gt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Nt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ht){zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,nt[Ft].width,nt[Ft].height,_t,St,nt[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,nt[Ft].width,nt[Ft].height,0,_t,St,nt[Ft].data);for(let qt=0;qt<Jt.length;qt++){let An=Jt[qt].image[Ft].image;zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,0,0,An.width,An.height,_t,St,An.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,Nt,An.width,An.height,0,_t,St,An.data)}}else{zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,_t,St,nt[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,_t,St,nt[Ft]);for(let qt=0;qt<Jt.length;qt++){let ye=Jt[qt];zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,0,0,_t,St,ye.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,qt+1,Nt,_t,St,ye.image[Ft])}}}E(Y)&&Y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Pt.__version=xt.version,Y.onUpdate&&Y.onUpdate(Y)}Z.__version=Y.version}function ot(Z,Y,ct,wt,xt,Pt){let Rt=r.convert(ct.format,ct.colorSpace),pt=r.convert(ct.type),gt=v(ct.internalFormat,Rt,pt,ct.normalized,ct.colorSpace),Ct=i.get(Y),Ht=i.get(ct);if(Ht.__renderTarget=Y,!Ct.__hasExternalTextures){let nt=Math.max(1,Y.width>>Pt),mt=Math.max(1,Y.height>>Pt);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Pt,gt,nt,mt,Y.depth,0,Rt,pt,null):e.texImage2D(xt,Pt,gt,nt,mt,0,Rt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,Z),vt(Y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,xt,Ht.__webglTexture,0,Vt(Y)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,wt,xt,Ht.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(Z,Y,ct){if(n.bindRenderbuffer(n.RENDERBUFFER,Z),Y.depthBuffer){let wt=Y.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Pt=m(Y.stencilBuffer,xt),Rt=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(Y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(Y),Pt,Y.width,Y.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(Y),Pt,Y.width,Y.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,Y.width,Y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,Z)}else{let wt=Y.textures;for(let xt=0;xt<wt.length;xt++){let Pt=wt[xt],Rt=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),gt=v(Pt.internalFormat,Rt,pt,Pt.normalized,Pt.colorSpace);vt(Y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(Y),gt,Y.width,Y.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(Y),gt,Y.width,Y.height):n.renderbufferStorage(n.RENDERBUFFER,gt,Y.width,Y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(Z,Y,ct){let wt=Y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,Z),!(Y.depthTexture&&Y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(Y.depthTexture);xt.__renderTarget=Y;let Pt=wt?Y.depthTexture.image[0]:Y.depthTexture.image;(!xt.__webglTexture||Pt.width!==Y.width||Pt.height!==Y.height)&&(Pt.width=Y.width,Pt.height=Y.height,Y.depthTexture.needsUpdate=!0),wt?P(Y.depthTexture,0):S(Y.depthTexture,0);let Rt=xt.__webglTexture,pt=Vt(Y),gt=wt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ct:n.TEXTURE_2D,Ct=Y.depthTexture.format===Ei?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(Y.depthTexture.format===bi)vt(Y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,gt,Rt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,gt,Rt,0);else if(Y.depthTexture.format===Ei)vt(Y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,gt,Rt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(Z){let Y=i.get(Z),ct=Z.isWebGLCubeRenderTarget===!0;if(Y.__boundDepthTexture!==Z.depthTexture){let wt=Z.depthTexture;if(Y.__depthDisposeCallback&&Y.__depthDisposeCallback(),wt){let xt=()=>{delete Y.__boundDepthTexture,delete Y.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),Y.__depthDisposeCallback=xt}Y.__boundDepthTexture=wt}if(Z.depthTexture&&!Y.__autoAllocateDepthBuffer)if(ct)for(let wt=0;wt<6;wt++)ut(Y.__webglFramebuffer[wt],Z,wt);else Z.texture.mipmaps.length>0?ut(Y.__webglFramebuffer[0],Z,0):ut(Y.__webglFramebuffer,Z,0);else if(ct){Y.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer[wt]),Y.__webglDepthbuffer[wt]===void 0)Y.__webglDepthbuffer[wt]=n.createRenderbuffer(),dt(Y.__webglDepthbuffer[wt],Z,!1);else{let xt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=Y.__webglDepthbuffer[wt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Pt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),Y.__webglDepthbuffer===void 0)Y.__webglDepthbuffer=n.createRenderbuffer(),dt(Y.__webglDepthbuffer,Z,!1);else{let xt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=Y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(Z,Y,ct){let wt=i.get(Z);Y!==void 0&&ot(wt.__webglFramebuffer,Z,Z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ct!==void 0&&yt(Z)}function Lt(Z){let Y=Z.texture,ct=i.get(Z),wt=i.get(Y);Z.addEventListener("dispose",R),I(Z);let xt=Z.textures,Pt=Z.isWebGLCubeRenderTarget===!0,Rt=xt.length>1;if(Rt||(wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture()),wt.__version=Y.version,o.memory.textures++),Pt){ct.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(Y.mipmaps.length>0){ct.__webglFramebuffer[pt]=[];for(let gt=0;gt<Y.mipmaps.length;gt++)ct.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else ct.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(Y.mipmaps.length>0){ct.__webglFramebuffer=[];for(let pt=0;pt<Y.mipmaps.length;pt++)ct.__webglFramebuffer[pt]=n.createFramebuffer()}else ct.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=i.get(xt[pt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(Z.samples>0&&vt(Z)===!1){ct.__webglMultisampledFramebuffer=n.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let gt=xt[pt];ct.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Ct=r.convert(gt.format,gt.colorSpace),Ht=r.convert(gt.type),nt=v(gt.internalFormat,Ct,Ht,gt.normalized,gt.colorSpace,Z.isXRRenderTarget===!0),mt=Vt(Z);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,nt,Z.width,Z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),Z.depthBuffer&&(ct.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(ct.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,wt.__webglTexture),q(n.TEXTURE_CUBE_MAP,Y);for(let pt=0;pt<6;pt++)if(Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[pt][gt],Z,Y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else ot(ct.__webglFramebuffer[pt],Z,Y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);E(Y)?w(n.TEXTURE_CUBE_MAP):Y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=xt[pt],Ht=i.get(Ct),nt=n.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(nt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,Ht.__webglTexture),q(nt,Ct),ot(ct.__webglFramebuffer,Z,Ct,n.COLOR_ATTACHMENT0+pt,nt,0),E(Ct)&&w(nt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(pt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,wt.__webglTexture),q(pt,Y),Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[gt],Z,Y,n.COLOR_ATTACHMENT0,pt,gt);else ot(ct.__webglFramebuffer,Z,Y,n.COLOR_ATTACHMENT0,pt,0);E(Y)?w(pt):Y.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&yt(Z)}function et(Z){let Y=Z.textures;for(let ct=0,wt=Y.length;ct<wt;ct++){let xt=Y[ct];if(E(xt)&&xt.mipmapsAutoUpdate===!0){let Pt=A(Z),Rt=i.get(xt).__webglTexture;e.bindTexture(Pt,Rt),w(Pt),e.unbindTexture()}}}let At=[];function Et(Z){if(Z.samples>0){if(vt(Z)===!1){let Y=Z.textures,ct=Z.width,wt=Z.height,xt=n.COLOR_BUFFER_BIT,Pt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(Z),pt=Y.length>1;if(pt)for(let Ct=0;Ct<Y.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<Y.length;Ct++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Ht=i.get(Y[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,ct,wt,0,0,ct,wt,xt,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+Ct),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&At.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ct=0;Ct<Y.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Ht=i.get(Y[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let Y=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Y])}}}function Vt(Z){return Math.min(s.maxSamples,Z.samples)}function vt(Z){let Y=i.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Y.__useRenderToTexture!==!1}function de(Z){let Y=o.render.frame;h.get(Z)!==Y&&(h.set(Z,Y),Z.update())}function Yt(Z,Y){let ct=Z.colorSpace,wt=Z.format,xt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||ct!==hs&&ct!==hi&&(ge.getTransfer(ct)===Te?(wt!==li||xt!==zn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",ct)),Y}function Gt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=H,this.setTextureUnits=k,this.setTexture2D=S,this.setTexture2DArray=B,this.setTexture3D=C,this.setTextureCube=P,this.rebindTextures=It,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=vt,this.dispose=_}function kM(n,t){function e(i,s=hi){let r,o=ge.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===Fn)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===tu)return n.RGB;if(i===li)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ei)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===bc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Co||i===Ro||i===Po||i===Io)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===Tc||i===Ec||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Lo||i===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Pc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return r.COMPRESSED_R11_EAC;if(i===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lo)return r.COMPRESSED_RG11_EAC;if(i===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nc||i===zc||i===Fc||i===Uc||i===Oc||i===kc||i===Hc||i===Gc||i===Vc||i===Xc||i===Wc||i===Yc||i===qc||i===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===Jc||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===$c||i===Do||i===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xe({vertexShader:HM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",y=new Eu,d={},x=e.getContextAttributes(),E=null,w=null,A=[],v=[],m=new pe,T=null,I=null,U=new yn;U.viewport=new ae;let X=new yn;X.viewport=new ae;let R=[U,X],L=new uc,O=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let S=A[M];return S===void 0&&(S=new Ar,A[M]=S),S.getTargetRaySpace()},this.getControllerGrip=function(M){let S=A[M];return S===void 0&&(S=new Ar,A[M]=S),S.getGripSpace()},this.getHand=function(M){let S=A[M];return S===void 0&&(S=new Ar,A[M]=S),S.getHandSpace()};function D(M){let S=v.indexOf(M.inputSource);if(S===-1)return;let B=A[S];B!==void 0&&(B.update(M.inputSource,M.frame,c||o),B.dispatchEvent({type:M.type,data:M.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let M=0;M<A.length;M++){let S=v[M];S!==null&&(v[M]=null,A[M].disconnect(S))}O=null,_=null,y.reset();for(let M in d)delete d[M];if(t.setRenderTarget(E),p=null,u=null,f=null,s=null,w=null,F.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),I!==null){let M=I.camera;M.fov=I.fov,M.zoom=I.zoom,M.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,C=null,P=null;x.depth&&(P=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=x.stencil?Ei:bi,C=x.stencil?Hs:Fn);let G={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(G),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new _n(u.textureWidth,u.textureHeight,{format:li,type:zn,depthTexture:new ai(u.textureWidth,u.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let B={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new _n(p.framebufferWidth,p.framebufferHeight,{format:li,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(M){for(let S=0;S<M.removed.length;S++){let B=M.removed[S],C=v.indexOf(B);C>=0&&(v[C]=null,A[C].disconnect(B))}for(let S=0;S<M.added.length;S++){let B=M.added[S],C=v.indexOf(B);if(C===-1){for(let G=0;G<A.length;G++)if(G>=v.length){v.push(B),C=G;break}else if(v[G]===null){v[G]=B,C=G;break}if(C===-1)break}let P=A[C];P&&P.connect(B)}}function W(M,S){S===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(S.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let S=M.near,B=M.far;y.texture!==null&&(y.depthNear>0&&(S=y.depthNear),y.depthFar>0&&(B=y.depthFar)),L.near=X.near=U.near=S,L.far=X.far=U.far=B,(O!==L.near||_!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,_=L.far),L.layers.mask=M.layers.mask|6,U.layers.mask=L.layers.mask&-5,X.layers.mask=L.layers.mask&-3;let C=M.parent,P=L.cameras;W(L,C);for(let G=0;G<P.length;G++)W(P[G],C);L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),I===null&&M.isPerspectiveCamera&&(I={camera:M,fov:M.fov,zoom:M.zoom}),N(M,L,C)};function N(M,S,B){B===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(B.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Ya*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(M){l=M,u!==null&&(u.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(L)},this.getCameraTexture=function(M){return d[M]};let H=null;function k(M,S){if(h=S.getViewerPose(c||o),g=S,h!==null){let B=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let C=!1;B.length!==L.cameras.length&&(L.cameras.length=0,C=!0);for(let $=0;$<B.length;$++){let q=B[$],tt=null;if(p!==null)tt=p.getViewport(q);else{let K=f.getViewSubImage(u,q);tt=K.viewport,$===0&&(t.setRenderTargetTextures(w,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(w))}let J=R[$];J===void 0&&(J=new yn,J.layers.enable($),J.viewport=new ae,R[$]=J),J.matrix.fromArray(q.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(q.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),$===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),C===!0&&L.cameras.push(J)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let $=f.getDepthInformation(B[0]);$&&$.isValid&&$.texture&&y.init($,s.renderState)}if(P&&P.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let $=0;$<B.length;$++){let q=B[$].camera;if(q){let tt=d[q];tt||(tt=new yo,d[q]=tt);let J=f.getCameraImage(q);tt.sourceTexture=J}}}}for(let B=0;B<A.length;B++){let C=v[B],P=A[B];C!==null&&P!==void 0&&P.update(C,S,c||o)}H&&H(M,S),S.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:S}),g=null}let F=new Md;F.setAnimationLoop(k),this.setAnimationLoop=function(M){H=M},this.dispose=function(){}}},VM=new Ae,Pd=new se;Pd.set(-1,0,0,0,1,0,0,0,1);function XM(n,t){function e(y,d){y.matrixAutoUpdate===!0&&y.updateMatrix(),d.value.copy(y.matrix)}function i(y,d){d.color.getRGB(y.fogColor.value,lu(n)),d.isFog?(y.fogNear.value=d.near,y.fogFar.value=d.far):d.isFogExp2&&(y.fogDensity.value=d.density)}function s(y,d,x,E,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(y,d):d.isMeshLambertMaterial?(r(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(y,d),f(y,d)):d.isMeshPhongMaterial?(r(y,d),h(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(y,d),u(y,d),d.isMeshPhysicalMaterial&&p(y,d,w)):d.isMeshMatcapMaterial?(r(y,d),g(y,d)):d.isMeshDepthMaterial?r(y,d):d.isMeshDistanceMaterial?(r(y,d),b(y,d)):d.isMeshNormalMaterial?r(y,d):d.isLineBasicMaterial?(o(y,d),d.isLineDashedMaterial&&a(y,d)):d.isPointsMaterial?l(y,d,x,E):d.isSpriteMaterial?c(y,d):d.isShadowMaterial?(y.color.value.copy(d.color),y.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(y,d){y.opacity.value=d.opacity,d.color&&y.diffuse.value.copy(d.color),d.emissive&&y.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.bumpMap&&(y.bumpMap.value=d.bumpMap,e(d.bumpMap,y.bumpMapTransform),y.bumpScale.value=d.bumpScale,d.side===We&&(y.bumpScale.value*=-1)),d.normalMap&&(y.normalMap.value=d.normalMap,e(d.normalMap,y.normalMapTransform),y.normalScale.value.copy(d.normalScale),d.side===We&&y.normalScale.value.negate()),d.displacementMap&&(y.displacementMap.value=d.displacementMap,e(d.displacementMap,y.displacementMapTransform),y.displacementScale.value=d.displacementScale,y.displacementBias.value=d.displacementBias),d.emissiveMap&&(y.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,y.emissiveMapTransform)),d.specularMap&&(y.specularMap.value=d.specularMap,e(d.specularMap,y.specularMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest);let x=t.get(d),E=x.envMap,w=x.envMapRotation;E&&(y.envMap.value=E,y.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Pd),y.reflectivity.value=d.reflectivity,y.ior.value=d.ior,y.refractionRatio.value=d.refractionRatio),d.lightMap&&(y.lightMap.value=d.lightMap,y.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,y.lightMapTransform)),d.aoMap&&(y.aoMap.value=d.aoMap,y.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,y.aoMapTransform))}function o(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform))}function a(y,d){y.dashSize.value=d.dashSize,y.totalSize.value=d.dashSize+d.gapSize,y.scale.value=d.scale}function l(y,d,x,E){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.size.value=d.size*x,y.scale.value=E*.5,d.map&&(y.map.value=d.map,e(d.map,y.uvTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function c(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.rotation.value=d.rotation,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function h(y,d){y.specular.value.copy(d.specular),y.shininess.value=Math.max(d.shininess,1e-4)}function f(y,d){d.gradientMap&&(y.gradientMap.value=d.gradientMap)}function u(y,d){y.metalness.value=d.metalness,d.metalnessMap&&(y.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,y.metalnessMapTransform)),y.roughness.value=d.roughness,d.roughnessMap&&(y.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,y.roughnessMapTransform)),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)}function p(y,d,x){y.ior.value=d.ior,d.diffuseRoughness>0&&(y.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),d.sheen>0&&(y.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),y.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(y.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,y.sheenColorMapTransform)),d.sheenRoughnessMap&&(y.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,y.sheenRoughnessMapTransform))),d.clearcoat>0&&(y.clearcoat.value=d.clearcoat,y.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(y.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,y.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(y.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&y.clearcoatNormalScale.value.negate())),d.dispersion>0&&(y.dispersion.value=d.dispersion),d.retroreflectivity>0&&(y.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(y.iridescence.value=d.iridescence,y.iridescenceIOR.value=d.iridescenceIOR,y.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(y.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,y.iridescenceMapTransform)),d.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),d.transmission>0&&(y.transmission.value=d.transmission,y.transmissionSamplerMap.value=x.texture,y.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(y.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,y.transmissionMapTransform)),y.thickness.value=d.thickness,d.thicknessMap&&(y.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=d.attenuationDistance,y.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(y.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(y.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=d.specularIntensity,y.specularColor.value.copy(d.specularColor),d.specularColorMap&&(y.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,y.specularColorMapTransform)),d.specularIntensityMap&&(y.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,d){d.matcap&&(y.matcap.value=d.matcap)}function b(y,d){let x=t.get(d).light;y.referencePosition.value.setFromMatrixPosition(x.matrixWorld),y.nearDistance.value=x.shadow.camera.near,y.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WM(n,t,e,i){let s={},r={};function o(x,E){let w=E.program;i.uniformBlockBinding(x,w,s[x.id])}function a(x,E){let w=s[x.id];w===void 0&&(g(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",y));let A=E.program;i.updateUBOMapping(x,A);let v=t.render.frame;r[x.id]!==v&&(c(x),r[x.id]=v)}function l(x){let E=n.createBuffer(),w=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],w=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let v=0,m=w.length;v<m;v++){let T=w[v];if(Array.isArray(T))for(let I=0,U=T.length;I<U;I++)h(T[I],v,I,A);else h(T,v,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,E,w,A){if(u(x,E,w,A)===!0){let v=x.__offset,m=x.value;if(Array.isArray(m)){let T=0;for(let I=0;I<m.length;I++){let U=m[I],X=b(U,!0);f(U,x.__data,T),T+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,x.__data)}}function f(x,E,w){typeof x=="number"||typeof x=="boolean"?E[w]=x:x.isMatrix3?(E[w]=x.elements[0],E[w+1]=x.elements[1],E[w+2]=x.elements[2],E[w+3]=0,E[w+4]=x.elements[3],E[w+5]=x.elements[4],E[w+6]=x.elements[5],E[w+7]=0,E[w+8]=x.elements[6],E[w+9]=x.elements[7],E[w+10]=x.elements[8],E[w+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-w),w):x.toArray(E,w)}function u(x,E,w,A){let v=x.value,m=E+"_"+w;if(Array.isArray(v)){A[m]===void 0&&(A[m]=[]);let T=A[m],I=!1;for(let U=0;U<v.length;U++)p(v[U],T,U)===!0&&(I=!0);return I}return p(v,A,m)}function p(x,E,w){if(E[w]===void 0)return typeof x=="number"||typeof x=="boolean"?E[w]=x:ArrayBuffer.isView(x)?E[w]=x.slice():E[w]=x.clone(),!0;{let A=E[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let E=x.uniforms,w=0,A=16;for(let m=0,T=E.length;m<T;m++){let I=Array.isArray(E[m])?E[m]:[E[m]];for(let U=0,X=I.length;U<X;U++){let R=I[U],L=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(E[m])||Array.isArray(R.value),_=w;for(let z=0,V=L.length;z<V;z++){let W=L[z],N=b(W,O),H=w%A,k=H%N.boundary,F=H+k;w+=k,F!==0&&A-F<N.storage&&(w+=A-F),z===0&&(_=w),w+=N.storage}let D=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new D((w-_)/Float32Array.BYTES_PER_ELEMENT),R.__offset=_}}let v=w%A;return v>0&&(w+=A-v),x.__size=w,x.__cache={},this}function b(x,E){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function y(x){let E=x.target;E.removeEventListener("dispose",y),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function qM(){return Ci===null&&(Ci=new Tr(YM,16,16,vs,ci),Ci.name="DFG_LUT",Ci.minFilter=Mn,Ci.magFilter=Mn,Ci.wrapS=_i,Ci.wrapT=_i,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var al=class{constructor(t={}){let{canvas:e=W0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let b=p,y=new Set([Ac,bc,wc]),d=new Set([zn,Fn,Dr,Hs,Mc,_c]),x=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,m=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,R=null,L=null,O=null,_=null;this._outputColorSpace=on;let D=0,z=0,V=null,W=-1,N=null,H=new ae,k=new ae,F=null,M=new ue(0),S=0,B=e.width,C=e.height,P=1,G=null,j=null,$=new ae(0,0,B,C),q=new ae(0,0,B,C),tt=!1,J=new Us,K=new Ka,it=!1,at=!1,ot=new Ae,dt=new rt,ut=new ae,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Lt(){return V===null?P:1}let et=i;function At(Q,st){return e.getContext(Q,st)}let Et,Vt,vt,de,Yt,Gt,Z,Y,ct,wt,xt,Pt,Rt,pt,gt,Ct,Ht,nt,mt,_t,St,Nt,zt;try{let Q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),et===null){let st="webgl2";if(et=At(st,Q),et===null)throw At(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(Q){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),te("WebGLRenderer: "+Q.message),Q}function $t(){Et=new sy(et),Et.init(),St=new kM(et,Et),Vt=new qv(et,Et,t,St),vt=new UM(et,Et),Vt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),L=et.createFramebuffer(),O=et.createFramebuffer(),_=et.createFramebuffer(),de=new ay(et),Yt=new AM,Gt=new OM(et,Et,vt,Yt,Vt,St,de),Z=new iy(U),Y=new o1(et),Nt=new Wv(et,Y),ct=new ry(et,Y,de,Nt),wt=new ly(et,ct,Y,Nt,de),nt=new cy(et,Vt,Gt),gt=new Qv(Yt),xt=new bM(U,Z,Et,Vt,Nt,gt),Pt=new XM(U,Yt),Rt=new TM,pt=new LM(Et),Ht=new Xv(U,Z,vt,wt,g,l),Ct=new FM(U,wt,Vt),zt=new WM(et,de,Vt,vt),mt=new Yv(et,Et,de),_t=new oy(et,Et,de),de.programs=xt.programs,U.capabilities=Vt,U.extensions=Et,U.properties=Yt,U.renderLists=Rt,U.shadowMap=Ct,U.state=vt,U.info=de}b!==zn&&(I=new uy(b,e.width,e.height,a,s,r));let Mt=new Cu(U,et);this.xr=Mt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let Q=Et.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Et.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(Q){Q===void 0||Q===P||(P=Q,this.setSize(B,C,!1))},this.getSize=function(Q){return Q.set(B,C)},this.setSize=function(Q,st,ft=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}B=Q,C=st,e.width=Math.floor(Q*P),e.height=Math.floor(st*P),ft===!0&&(e.style.width=Q+"px",e.style.height=st+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,Q,st)},this.getDrawingBufferSize=function(Q){return Q.set(B*P,C*P).floor()},this.setDrawingBufferSize=function(Q,st,ft){B=Q,C=st,P=ft,e.width=Math.floor(Q*ft),e.height=Math.floor(st*ft),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,Q,st)},this.setEffects=function(Q){if(b===zn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let st=0;st<Q.length;st++)if(Q[st].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy(H)},this.getViewport=function(Q){return Q.copy($)},this.setViewport=function(Q,st,ft,lt){Q.isVector4?$.set(Q.x,Q.y,Q.z,Q.w):$.set(Q,st,ft,lt),vt.viewport(H.copy($).multiplyScalar(Lt()).round())},this.getScissor=function(Q){return Q.copy(q)},this.setScissor=function(Q,st,ft,lt){Q.isVector4?q.set(Q.x,Q.y,Q.z,Q.w):q.set(Q,st,ft,lt),vt.scissor(k.copy(q).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(Q){vt.setScissorTest(tt=Q)},this.setOpaqueSort=function(Q){G=Q},this.setTransparentSort=function(Q){j=Q},this.getClearColor=function(Q){return Q.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(Q=!0,st=!0,ft=!0){let lt=0;if(Q){let ht=!1;if(V!==null){let Dt=V.texture.format;ht=y.has(Dt)}if(ht){let Dt=V.texture.type,Wt=d.has(Dt),Bt=Ht.getClearColor(),Ut=Ht.getClearAlpha(),Kt=Bt.r,Zt=Bt.g,le=Bt.b;Wt?(x[0]=Kt,x[1]=Zt,x[2]=le,x[3]=Ut,et.clearBufferuiv(et.COLOR,0,x)):(E[0]=Kt,E[1]=Zt,E[2]=le,E[3]=Ut,et.clearBufferiv(et.COLOR,0,E))}else lt|=et.COLOR_BUFFER_BIT}st&&(lt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(lt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&et.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),R=Q},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),I!==null&&I.dispose(),Ht.dispose(),Rt.dispose(),pt.dispose(),Gt.dispose(),Yt.dispose(),Z.dispose(),wt.dispose(),ct.dispose(),Nt.dispose(),zt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",er),Mt.removeEventListener("sessionend",nr),Ze.stop()};function ce(Q){Q.preventDefault(),au("WebGLRenderer: Context Lost."),X=!0}function Jt(){au("WebGLRenderer: Context Restored."),X=!1;let Q=de.autoReset,st=Ct.enabled,ft=Ct.autoUpdate,lt=Ct.needsUpdate,ht=Ct.type;$t(),de.autoReset=Q,Ct.enabled=st,Ct.autoUpdate=ft,Ct.needsUpdate=lt,Ct.type=ht}function Ft(Q){te("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function qt(Q){let st=Q.target;st.removeEventListener("dispose",qt),ye(st)}function ye(Q){An(Q),Yt.remove(Q)}function An(Q){let st=Yt.get(Q).programs;st!==void 0&&(st.forEach(function(ft){xt.releaseProgram(ft)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&xt.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,st,ft,lt,ht,Dt){st===null&&(st=yt);let Wt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Bt=eo(Q,st,ft,lt,ht);vt.setMaterial(lt,Wt);let Ut=ft.index,Kt=1;if(lt.wireframe===!0){if(Ut=ct.getWireframeAttribute(ft),Ut===void 0)return;Kt=2}let Zt=ft.drawRange,le=ft.attributes.position,Qt=Zt.start*Kt,he=(Zt.start+Zt.count)*Kt;Dt!==null&&(Qt=Math.max(Qt,Dt.start*Kt),he=Math.min(he,(Dt.start+Dt.count)*Kt)),Ut!==null?(Qt=Math.max(Qt,0),he=Math.min(he,Ut.count)):le!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,le.count));let Fe=he-Qt;if(Fe<0||Fe===1/0)return;Nt.setup(ht,lt,Bt,ft,Ut);let Se,Ie=mt;if(Ut!==null&&(Se=Y.get(Ut),Ie=_t,Ie.setIndex(Se)),ht.isMesh)lt.wireframe===!0?(vt.setLineWidth(lt.wireframeLinewidth*Lt()),Ie.setMode(et.LINES)):Ie.setMode(et.TRIANGLES);else if(ht.isLine){let an=lt.linewidth;an===void 0&&(an=1),vt.setLineWidth(an*Lt()),ht.isLineSegments?Ie.setMode(et.LINES):ht.isLineLoop?Ie.setMode(et.LINE_LOOP):Ie.setMode(et.LINE_STRIP)}else ht.isPoints?Ie.setMode(et.POINTS):ht.isSprite&&Ie.setMode(et.TRIANGLES);if(ht.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Ie.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let an=ht._multiDrawStarts,jt=ht._multiDrawCounts,vn=ht._multiDrawCount,be=Ut?Y.get(Ut).bytesPerElement:1,Ps=Yt.get(lt).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)Ps.setValue(et,"_gl_DrawID",cn),Ie.render(an[cn]/be,jt[cn])}else if(ht.isInstancedMesh)Ie.renderInstances(Qt,Fe,ht.count);else if(ft.isInstancedBufferGeometry){let an=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,jt=Math.min(ft.instanceCount,an);Ie.renderInstances(Qt,Fe,jt)}else Ie.render(Qt,Fe)};function we(Q,st,ft,lt){R!==null&&Q.isNodeMaterial&&R.setObject(lt,Q),it===!0&&gt.setState(Q,ft,!1),Q.transparent===!0&&Q.side===Ce&&Q.forceSinglePass===!1?(Q.side=We,Q.needsUpdate=!0,Rs(Q,st,lt),Q.side=gs,Q.needsUpdate=!0,Rs(Q,st,lt),Q.side=Ce):Rs(Q,st,lt)}this.compile=function(Q,st,ft=null){ft===null&&(ft=Q),R!==null&&R.renderStart(Q,st,ft),v=pt.get(ft),v.init(st),T.push(v),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(st.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),Q!==ft&&Q.traverseVisible(function(ht){ht.isLight&&ht.layers.test(st.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),at=this.localClippingEnabled,it=gt.init(this.clippingPlanes,at),it===!0&&gt.setGlobalState(this.clippingPlanes,st),R!==null&&Ct.render(v.state.shadowsArray,ft,st);let lt=new Set;return Q.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Dt=ht.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){let Bt=Dt[Wt];we(Bt,ft,st,ht),lt.add(Bt)}else we(Dt,ft,st,ht),lt.add(Dt)}),v=T.pop(),R!==null&&R.renderEnd(),lt},this.compileAsync=function(Q,st,ft=null){let lt=this.compile(Q,st,ft);return new Promise(ht=>{function Dt(){if(lt.forEach(function(Wt){let Ut=Yt.get(Wt).currentProgram;(Ut===void 0||Ut.isReady())&&lt.delete(Wt)}),lt.size===0){ht(Q);return}setTimeout(Dt,10)}Et.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Es=null;function tr(Q){Es&&Es(Q)}function er(){Ze.stop()}function nr(){Ze.start()}let Ze=new Md;Ze.setAnimationLoop(tr),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(Q){Es=Q,Mt.setAnimationLoop(Q),Q===null?Ze.stop():Ze.start()},Mt.addEventListener("sessionstart",er),Mt.addEventListener("sessionend",nr),this.render=function(Q,st){if(st!==void 0&&st.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;R!==null&&R.renderStart(Q,st);let ft=Mt.enabled===!0&&Mt.isPresenting===!0,lt=I!==null&&(V===null||ft)&&I.begin(U,V);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(st),st=Mt.getCamera()),Q.isScene===!0&&Q.onBeforeRender(U,Q,st,V),v=pt.get(Q,T.length),v.init(st),v.state.textureUnits=Gt.getTextureUnits(),T.push(v),ot.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?K.setFromArrayCamera(st):J.setFromProjectionMatrix(ot,jn,st.reversedDepth),at=this.localClippingEnabled,it=gt.init(this.clippingPlanes,at),A=Rt.get(Q,m.length),A.init(),m.push(A),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=U.xr.getDepthSensingMesh();Wt!==null&&Pn(Wt,st,-1/0,U.sortObjects)}Pn(Q,st,0,U.sortObjects),A.finish(),R!==null&&R.updateLights(v.state.lightsArray),U.sortObjects===!0&&A.sort(G,j),It=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,It&&Ht.addToRenderList(A,Q),this.info.autoReset===!0&&this.info.reset(),it===!0&&gt.beginShadows();let ht=v.state.shadowsArray;if(Ct.render(ht,Q,st),it===!0&&gt.endShadows(),(lt&&I.hasRenderPass())===!1){let Wt=A.opaque,Bt=A.transmissive;if(v.setupLights(),st.isArrayCamera){let Ut=st.cameras;if(Bt.length>0)for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let le=Ut[Kt];ir(Wt,Bt,Q,le)}It&&Ht.render(Q);for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let le=Ut[Kt];In(A,Q,le,le.viewport)}}else Bt.length>0&&ir(Wt,Bt,Q,st),It&&Ht.render(Q),In(A,Q,st)}V!==null&&z===0&&(Gt.updateMultisampleRenderTarget(V),Gt.updateRenderTargetMipmap(V)),lt&&I.end(U),Q.isScene===!0&&Q.onAfterRender(U,Q,st),Nt.resetDefaultState(),W=-1,N=null,T.pop(),T.length>0?(v=T[T.length-1],Gt.setTextureUnits(v.state.textureUnits),it===!0&&gt.setGlobalState(U.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,R!==null&&R.renderEnd()};function Pn(Q,st,ft,lt){if(Q.visible===!1)return;if(Q.layers.test(st.layers)){if(Q.isGroup)ft=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(st);else if(Q.isLight)v.pushLight(Q),Q.castShadow&&v.pushShadow(Q);else if(Q.isSprite){let Wt=st.isArrayCamera?K:J;if(!Q.frustumCulled||Q.intersectsFrustum(Wt)){lt&&ut.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(ot);let Bt=wt.update(Q),Ut=Q.material;Ut.visible&&A.push(Q,Bt,Ut,ft,ut.z,null,st)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let Wt=st.isArrayCamera?K:J;if(!Q.frustumCulled||Q.intersectsFrustum(Wt)){let Bt=wt.update(Q),Ut=Q.material;if(lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),ut.copy(Q.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ut.copy(Bt.boundingSphere.center)),ut.applyMatrix4(Q.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){let Kt=Bt.groups;for(let Zt=0,le=Kt.length;Zt<le;Zt++){let Qt=Kt[Zt],he=Ut[Qt.materialIndex];he&&he.visible&&A.push(Q,Bt,he,ft,ut.z,Qt,st)}}else Ut.visible&&A.push(Q,Bt,Ut,ft,ut.z,null,st)}}}let Dt=Q.children;for(let Wt=0,Bt=Dt.length;Wt<Bt;Wt++)Pn(Dt[Wt],st,ft,lt)}function In(Q,st,ft,lt){let{opaque:ht,transmissive:Dt,transparent:Wt}=Q;v.setupLightsView(ft),it===!0&&gt.setGlobalState(U.clippingPlanes,ft),lt&&vt.viewport(H.copy(lt)),ht.length>0&&ss(ht,st,ft),Dt.length>0&&ss(Dt,st,ft),Wt.length>0&&ss(Wt,st,ft),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ir(Q,st,ft,lt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[lt.id]===void 0){let Qt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[lt.id]=new _n(1,1,{generateMipmaps:!0,type:Qt?ci:zn,minFilter:Vi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Dt=v.state.transmissionRenderTarget[lt.id],Wt=lt.viewport||H;Dt.setSize(Wt.z*U.transmissionResolutionScale,Wt.w*U.transmissionResolutionScale);let Bt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),Kt=U.getActiveMipmapLevel();U.setRenderTarget(Dt),U.getClearColor(M),S=U.getClearAlpha(),S<1&&U.setClearColor(16777215,.5),U.clear(),It&&Ht.render(ft);let Zt=U.toneMapping;U.toneMapping=Ti;let le=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),v.setupLightsView(lt),it===!0&&gt.setGlobalState(U.clippingPlanes,lt),ss(Q,ft,lt),Gt.updateMultisampleRenderTarget(Dt),Gt.updateRenderTargetMipmap(Dt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let he=0,Fe=st.length;he<Fe;he++){let Se=st[he],{object:Ie,geometry:an,material:jt,group:vn}=Se;if(jt.side===Ce&&Ie.layers.test(lt.layers)){let be=jt.side;jt.side=We,jt.needsUpdate=!0,Wn(Ie,ft,lt,an,jt,vn),jt.side=be,jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(Gt.updateMultisampleRenderTarget(Dt),Gt.updateRenderTargetMipmap(Dt))}U.setRenderTarget(Bt,Ut,Kt),U.setClearColor(M,S),le!==void 0&&(lt.viewport=le),U.toneMapping=Zt}function ss(Q,st,ft){let lt=st.isScene===!0?st.overrideMaterial:null;for(let ht=0,Dt=Q.length;ht<Dt;ht++){let Wt=Q[ht],{object:Bt,geometry:Ut,group:Kt}=Wt,Zt=Wt.material;Zt.allowOverride===!0&&lt!==null&&(Zt=lt),Bt.layers.test(ft.layers)&&Wn(Bt,st,ft,Ut,Zt,Kt)}}function Wn(Q,st,ft,lt,ht,Dt){R!==null&&ht.isNodeMaterial&&R.setObject(Q,ht),Q.onBeforeRender(U,st,ft,lt,ht,Dt),Q.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),ht.onBeforeRender(U,st,ft,lt,Q,Dt),ht.transparent===!0&&ht.side===Ce&&ht.forceSinglePass===!1?(ht.side=We,ht.needsUpdate=!0,U.renderBufferDirect(ft,st,lt,ht,Q,Dt),ht.side=gs,ht.needsUpdate=!0,U.renderBufferDirect(ft,st,lt,ht,Q,Dt),ht.side=Ce):U.renderBufferDirect(ft,st,lt,ht,Q,Dt),Q.onAfterRender(U,st,ft,lt,ht,Dt)}function Cs(Q){let st=0;for(let ft of Q)ft.texture!==null&&st++;return st}function Rs(Q,st,ft){st.isScene!==!0&&(st=yt);let lt=Yt.get(Q),ht=v.state.lights,Dt=v.state.shadowsArray,Wt=ht.state.version,Bt=xt.getParameters(Q,ht.state,Dt,st,ft,v.state.lightProbeGridArray),Ut=xt.getProgramCacheKey(Bt),Kt=lt.programs;lt.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?st.environment:null,lt.fog=st.fog;let Zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;lt.envMap=Z.get(Q.envMap||lt.environment,Zt),lt.envMapRotation=lt.environment!==null&&Q.envMap===null?st.environmentRotation:Q.envMapRotation,Kt===void 0&&(Q.addEventListener("dispose",qt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let le=Kt.get(Ut);if(le!==void 0){if(lt.currentProgram===le&&lt.lightsStateVersion===Wt)return sr(Q,Bt),le}else Bt.uniforms=xt.getUniforms(Q),R!==null&&Q.isNodeMaterial&&R.build(Q,ft,Bt),Q.onBeforeCompile(Bt,U),le=xt.acquireProgram(Bt,Ut),Kt.set(Ut,le),lt.uniforms=Bt.uniforms;let Qt=lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),sr(Q,Bt),lt.needsLights=ca(Q),lt.lightsStateVersion=Wt,lt.needsLights&&(Qt.ambientLightColor.value=ht.state.ambient,Qt.sunLights.value=ht.state.sun,Qt.sunLightShadows.value=ht.state.sunShadow,Qt.directionalLights.value=ht.state.directional,Qt.directionalLightShadows.value=ht.state.directionalShadow,Qt.spotLights.value=ht.state.spot,Qt.spotLightShadows.value=ht.state.spotShadow,Qt.rectAreaLights.value=ht.state.rectArea,Qt.ltc_1.value=ht.state.rectAreaLTC1,Qt.ltc_2.value=ht.state.rectAreaLTC2,Qt.pointLights.value=ht.state.point,Qt.pointLightShadows.value=ht.state.pointShadow,Qt.hemisphereLights.value=ht.state.hemi,Qt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Qt.sunShadowCascade.value=ht.state.sunShadowCascade,Qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Qt.spotLightMatrix.value=ht.state.spotLightMatrix,Qt.spotLightMap.value=ht.state.spotLightMap,Qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=Cs(v.state.lightProbeGridArray),lt.currentProgram=le,lt.uniformsList=null,le}function to(Q,st,ft,lt,ht){let Dt=Yt.get(Q),Wt=Dt.currentProgram.id+","+lt+","+ht,Bt=Dt.programVariants.get(Wt);return Bt===void 0?(Bt=Rs(Q,st,ft),Dt.programVariants.set(Wt,Bt)):(Dt.currentProgram=Bt,Dt.uniformsList=null,Dt.outputColorSpace=lt,Dt.toneMapping=ht),Bt}function Bi(Q){if(Q.uniformsList===null){let st=Q.currentProgram.getUniforms();Q.uniformsList=Br.seqWithValue(st.seq,Q.uniforms)}return Q.uniformsList}function sr(Q,st){let ft=Yt.get(Q);ft.outputColorSpace=st.outputColorSpace,ft.batching=st.batching,ft.batchingColor=st.batchingColor,ft.instancing=st.instancing,ft.instancingColor=st.instancingColor,ft.instancingMorph=st.instancingMorph,ft.skinning=st.skinning,ft.morphTargets=st.morphTargets,ft.morphNormals=st.morphNormals,ft.morphColors=st.morphColors,ft.morphTargetsCount=st.morphTargetsCount,ft.numClippingPlanes=st.numClippingPlanes,ft.numIntersection=st.numClipIntersection,ft.vertexAlphas=st.vertexAlphas,ft.vertexTangents=st.vertexTangents,ft.toneMapping=st.toneMapping}function eo(Q,st,ft,lt,ht){st.isScene!==!0&&(st=yt),Gt.resetTextureUnits();let Dt=st.fog,Wt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?st.environment:null,Bt=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,Ut=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=Z.get(lt.envMap||Wt,Ut),Zt=lt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,le=!!ft.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!ft.morphAttributes.position,he=!!ft.morphAttributes.normal,Fe=!!ft.morphAttributes.color,Se=Ti;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Se=U.toneMapping);let Ie=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,an=Ie!==void 0?Ie.length:0,jt=Yt.get(lt),vn=v.state.lights;if(it===!0&&(at===!0||Q!==N)){let De=Q===N&&lt.id===W;gt.setState(lt,Q,De)}let be=!1,Ps=!1;lt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==vn.state.version||ht.isBatchedMesh&&jt.batching===!1||!ht.isBatchedMesh&&jt.batching===!0||ht.isBatchedMesh&&jt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&jt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&jt.instancing===!1||!ht.isInstancedMesh&&jt.instancing===!0||ht.isSkinnedMesh&&jt.skinning===!1||!ht.isSkinnedMesh&&jt.skinning===!0||ht.isInstancedMesh&&jt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&jt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&jt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&jt.instancingMorph===!1&&ht.morphTexture!==null||jt.envMap!==Kt||lt.fog===!0&&jt.fog!==Dt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==Zt||jt.vertexTangents!==le||jt.morphTargets!==Qt||jt.morphNormals!==he||jt.morphColors!==Fe||jt.morphTargetsCount!==an||jt.numLightProbeGrids!==Cs(v.state.lightProbeGridArray)?be=!0:(jt.outputColorSpace!==Bt||jt.toneMapping!==Se)&&(Ps=!0):(be=!0,jt.__version=lt.version);let cn=jt.currentProgram;(be===!0||Ps===!0)&&(cn=Ps===!0?to(lt,st,ht,Bt,Se):Rs(lt,st,ht),R&&lt.isNodeMaterial&&R.onUpdateProgram(lt,cn,jt));let la=!1,rs=!1,Is=!1,Me=cn.getUniforms(),sn=jt.uniforms;if(vt.useProgram(cn.program)&&(la=!0,rs=!0,Is=!0),lt.id!==W&&(W=lt.id,rs=!0),la||N!==Q){vt.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),Me.setValue(et,"projectionMatrix",Q.projectionMatrix),Me.setValue(et,"viewMatrix",Q.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(et,dt.setFromMatrixPosition(Q.matrixWorld)),Vt.logarithmicDepthBuffer&&Me.setValue(et,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Me.setValue(et,"isOrthographic",Q.isOrthographicCamera===!0),N!==Q&&(N=Q,rs=!0,Is=!0)}if(jt.needsLights&&(vn.state.sunShadowMap.length>0&&Me.setValue(et,"sunShadowMap",vn.state.sunShadowMap,Gt),vn.state.directionalShadowMap.length>0&&Me.setValue(et,"directionalShadowMap",vn.state.directionalShadowMap,Gt),vn.state.spotShadowMap.length>0&&Me.setValue(et,"spotShadowMap",vn.state.spotShadowMap,Gt),vn.state.pointShadowMap.length>0&&Me.setValue(et,"pointShadowMap",vn.state.pointShadowMap,Gt)),ht.isSkinnedMesh){Me.setOptional(et,ht,"bindMatrix"),Me.setOptional(et,ht,"bindMatrixInverse");let De=ht.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Me.setValue(et,"boneTexture",De.boneTexture,Gt))}ht.isBatchedMesh&&(Me.setOptional(et,ht,"batchingTexture"),Me.setValue(et,"batchingTexture",ht._matricesTexture,Gt),Me.setOptional(et,ht,"batchingIdTexture"),Me.setValue(et,"batchingIdTexture",ht._indirectTexture,Gt),Me.setOptional(et,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Me.setValue(et,"batchingColorTexture",ht._colorsTexture,Gt));let ei=ft.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&nt.update(ht,ft,cn),(rs||jt.receiveShadow!==ht.receiveShadow)&&(jt.receiveShadow=ht.receiveShadow,Me.setValue(et,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&st.environment!==null&&(sn.envMapIntensity.value=st.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=qM()),rs){if(Me.setValue(et,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&rr(sn,Is),Dt&&lt.fog===!0&&Pt.refreshFogUniforms(sn,Dt),Pt.refreshMaterialUniforms(sn,lt,P,C,v.state.transmissionRenderTarget[Q.id]),jt.needsLights&&jt.numLightProbeGrids>0){let De=w,$e=0;for(let vi of v.state.lightProbeGridArray)vi.texture!==null&&(De.textures[$e]=vi.texture,De.min[$e]=vi.boundingBox.min,De.max[$e]=vi.boundingBox.max,De.resolution[$e]=vi.resolution,De.intensity[$e]=vi.intensity,$e++);for(let vi in De)De[vi].length=$e;sn.probesSH.value=De.textures,sn.probesMin.value=De.min,sn.probesMax.value=De.max,sn.probesResolution.value=De.resolution,sn.probesIntensity.value=De.intensity}Br.upload(et,Bi(jt),sn,Gt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Br.upload(et,Bi(jt),sn,Gt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Me.setValue(et,"center",ht.center),Me.setValue(et,"modelViewMatrix",ht.modelViewMatrix),Me.setValue(et,"normalMatrix",ht.normalMatrix),Me.setValue(et,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let De=lt.uniformsGroups;for(let $e=0,vi=De.length;$e<vi;$e++){let Xf=De[$e];zt.update(Xf,cn),zt.bind(Xf,cn)}}return cn}function rr(Q,st){Q.ambientLightColor.needsUpdate=st,Q.sunLights.needsUpdate=st,Q.sunLightShadows.needsUpdate=st,Q.directionalLights.needsUpdate=st,Q.directionalLightShadows.needsUpdate=st,Q.pointLights.needsUpdate=st,Q.pointLightShadows.needsUpdate=st,Q.spotLights.needsUpdate=st,Q.spotLightShadows.needsUpdate=st,Q.rectAreaLights.needsUpdate=st,Q.hemisphereLights.needsUpdate=st}function ca(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(Q,st,ft){let lt=Yt.get(Q);lt.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Yt.get(Q.texture).__webglTexture=st,Yt.get(Q.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ft,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,st){let ft=Yt.get(Q);ft.__webglFramebuffer=st,ft.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(Q,st=0,ft=0){V=Q,D=st,z=ft;let lt=null,ht=!1,Dt=!1;if(Q){let Bt=Yt.get(Q);if(Bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(et.FRAMEBUFFER,Bt.__webglFramebuffer),H.copy(Q.viewport),k.copy(Q.scissor),F=Q.scissorTest,vt.viewport(H),vt.scissor(k),vt.setScissorTest(F),W=-1;return}else if(Bt.__webglFramebuffer===void 0)Gt.setupRenderTarget(Q);else if(Bt.__hasExternalTextures)Gt.rebindTextures(Q,Yt.get(Q.texture).__webglTexture,Yt.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let Zt=Q.depthTexture;if(Bt.__boundDepthTexture!==Zt){if(Zt!==null&&Yt.has(Zt)&&(Q.width!==Zt.image.width||Q.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(Q)}}let Ut=Q.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Dt=!0);let Kt=Yt.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Kt[st])?lt=Kt[st][ft]:lt=Kt[st],ht=!0):Q.samples>0&&Gt.useMultisampledRTT(Q)===!1?lt=Yt.get(Q).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[ft]:lt=Kt,H.copy(Q.viewport),k.copy(Q.scissor),F=Q.scissorTest}else H.copy($).multiplyScalar(P).round(),k.copy(q).multiplyScalar(P).round(),F=tt;if(ft!==0&&(lt=L),vt.bindFramebuffer(et.FRAMEBUFFER,lt)&&vt.drawBuffers(Q,lt),vt.viewport(H),vt.scissor(k),vt.setScissorTest(F),ht){let Bt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt.__webglTexture,ft)}else if(Dt){let Bt=st;for(let Ut=0;Ut<Q.textures.length;Ut++){let Kt=Yt.get(Q.textures[Ut]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,ft,Bt)}}else if(Q!==null&&ft!==0){let Bt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Bt.__webglTexture,ft)}W=-1};function Ye(Q){let st=Yt.get(Q);return(st.__readFormat!==Q.format||st.__readType!==Q.type)&&(st.__readFormat=Q.format,st.__readType=Q.type,st.__formatReadable=Vt.textureFormatReadable(Q.format),st.__typeReadable=Vt.textureTypeReadable(Q.type)),st}this.readRenderTargetPixels=function(Q,st,ft,lt,ht,Dt,Wt,Bt=0){if(!(Q&&Q.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);try{let Zt=Q.textures[Bt],le=Zt.format,Qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Bt);let he=Ye(Zt);if(he.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=Q.width-lt&&ft>=0&&ft<=Q.height-ht&&et.readPixels(st,ft,lt,ht,St.convert(le),St.convert(Qt),Dt)}finally{vt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(Q,st,ft,lt,ht,Dt,Wt,Bt=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(st>=0&&st<=Q.width-lt&&ft>=0&&ft<=Q.height-ht){let Kt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);let Zt=Q.textures[Bt],le=Zt.format,Qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Bt);let he=Ye(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Fe),et.bufferData(et.PIXEL_PACK_BUFFER,Dt.byteLength,et.STREAM_READ),et.readPixels(st,ft,lt,ht,St.convert(le),St.convert(Qt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt);let Se=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await q0(et,Se,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Fe),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Dt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Fe),et.deleteSync(Se),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,st=null,ft=0){let lt=Math.pow(2,-ft),ht=Math.floor(Q.image.width*lt),Dt=Math.floor(Q.image.height*lt),Wt=st!==null?st.x:0,Bt=st!==null?st.y:0;Gt.setTexture2D(Q,0),vt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ft,0,0,Wt,Bt,ht,Dt),vt.unbindTexture()},this.copyTextureToTexture=function(Q,st,ft=null,lt=null,ht=0,Dt=0){let Wt,Bt,Ut,Kt,Zt,le,Qt,he,Fe,Se=Q.isCompressedTexture?Q.mipmaps[Dt]:Q.image;if(ft!==null)Wt=ft.max.x-ft.min.x,Bt=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,Kt=ft.min.x,Zt=ft.min.y,le=ft.isBox3?ft.min.z:0;else{let Me=Math.pow(2,-ht);Wt=Math.floor(Q.width*Me),Bt=Math.floor(Q.height*Me),Q.isDataArrayTexture?Ut=Se.depth:Q.isData3DTexture?Ut=Math.floor(Se.depth*Me):Ut=1,Kt=0,Zt=0,le=0}lt!==null?(Qt=lt.x,he=lt.y,Fe=lt.z):(Qt=0,he=0,Fe=0);let Ie=St.convert(st.format),an=St.convert(st.type),jt;st.isData3DTexture?(Gt.setTexture3D(st,0),jt=et.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(Gt.setTexture2DArray(st,0),jt=et.TEXTURE_2D_ARRAY):(Gt.setTexture2D(st,0),jt=et.TEXTURE_2D),vt.activeTexture(et.TEXTURE0),vt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,st.flipY),vt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),vt.pixelStorei(et.UNPACK_ALIGNMENT,st.unpackAlignment);let vn=vt.getParameter(et.UNPACK_ROW_LENGTH),be=vt.getParameter(et.UNPACK_IMAGE_HEIGHT),Ps=vt.getParameter(et.UNPACK_SKIP_PIXELS),cn=vt.getParameter(et.UNPACK_SKIP_ROWS),la=vt.getParameter(et.UNPACK_SKIP_IMAGES);vt.pixelStorei(et.UNPACK_ROW_LENGTH,Se.width),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Se.height),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,Kt),vt.pixelStorei(et.UNPACK_SKIP_ROWS,Zt),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,le);let rs=Q.isDataArrayTexture||Q.isData3DTexture,Is=st.isDataArrayTexture||st.isData3DTexture;if(Q.isDepthTexture){let Me=Yt.get(Q),sn=Yt.get(st),ei=Yt.get(Me.__renderTarget),De=Yt.get(sn.__renderTarget);vt.bindFramebuffer(et.READ_FRAMEBUFFER,ei.__webglFramebuffer),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let $e=0;$e<Ut;$e++)rs&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,ht,le+$e),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(st).__webglTexture,Dt,Fe+$e)),et.blitFramebuffer(Kt,Zt,Kt+Wt,Zt+Bt,Qt,he,Qt+Wt,he+Bt,et.DEPTH_BUFFER_BIT,et.NEAREST);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ht!==0||Q.isRenderTargetTexture||Yt.has(Q)){let Me=Yt.get(Q),sn=Yt.get(st);vt.bindFramebuffer(et.READ_FRAMEBUFFER,O),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,_);for(let ei=0;ei<Ut;ei++)rs?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Me.__webglTexture,ht,le+ei):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Me.__webglTexture,ht),Is?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,sn.__webglTexture,Dt,Fe+ei):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,sn.__webglTexture,Dt),ht!==0?et.blitFramebuffer(Kt,Zt,Kt+Wt,Zt+Bt,Qt,he,Qt+Wt,he+Bt,et.COLOR_BUFFER_BIT,et.NEAREST):Is?et.copyTexSubImage3D(jt,Dt,Qt,he,Fe+ei,Kt,Zt,Wt,Bt):et.copyTexSubImage2D(jt,Dt,Qt,he,Kt,Zt,Wt,Bt);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Is?Q.isDataTexture||Q.isData3DTexture?et.texSubImage3D(jt,Dt,Qt,he,Fe,Wt,Bt,Ut,Ie,an,Se.data):st.isCompressedArrayTexture?et.compressedTexSubImage3D(jt,Dt,Qt,he,Fe,Se.width,Se.height,Ut,Ie,Se.data):et.texSubImage3D(jt,Dt,Qt,he,Fe,Wt,Bt,Ut,Ie,an,Se):Q.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Dt,Qt,he,Wt,Bt,Ie,an,Se.data):Q.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Dt,Qt,he,Se.width,Se.height,Ie,Se.data):et.texSubImage2D(et.TEXTURE_2D,Dt,Qt,he,Wt,Bt,Ie,an,Se);vt.pixelStorei(et.UNPACK_ROW_LENGTH,vn),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,Ps),vt.pixelStorei(et.UNPACK_SKIP_ROWS,cn),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,la),Dt===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&et.generateMipmap(jt),vt.unbindTexture()},this.initRenderTarget=function(Q){Yt.get(Q).__webglFramebuffer===void 0&&Gt.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Gt.setTextureCube(Q,0):Q.isData3DTexture?Gt.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Gt.setTexture2DArray(Q,0):Gt.setTexture2D(Q,0),vt.unbindTexture()},this.resetState=function(){D=0,z=0,V=null,vt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Ge=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Oo=(n,t,e)=>({value:new rt(n,t,e)}),Ru=new Tr(new Uint8Array([255,255,255,255]),1,1);Ru.needsUpdate=!0;var hl={uT:{value:0},uRes:{value:new pe(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ue},uTop:{value:new ue},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Oo(.4,.8,.45),uSunC:Oo(.6,.6,.6),uSkyC:Oo(.5,.5,.5),uGndC:Oo(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new ae(0,-999,0,0))},uLampC:Oo(1,.72,.4),uSh:{value:Ru},uShM:{value:new Ae},uShOn:{value:0}},Ur=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Id=Ru,Le=hl,ke=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Ld="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",QM=Ge?.3:.8,Dd=()=>new Xe({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},hl),side:Ce,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Ld}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ge?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),jM=()=>new Xe({uniforms:Object.assign({uSway:{value:0}},hl),side:Ce,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Ld}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Ur}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${QM});
    ${Ge?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),Oe=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,i,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...i),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,l)=>Math.round(a[l]*50)+","+Math.round(a[l+1]*50)+","+Math.round(a[l+2]*50),e=new Set,{p:i,a:s,b:r,g:o}=this;for(let a=0;a<i.length;a+=9){let l=[t(i,a),t(i,a+3),t(i,a+6)];for(let c=0;c<3;c++){let h=l[c],f=l[(c+1)%3];e.add(h<f?h+f:f+h)}}for(let a=0;a<s.length;a+=3){let l=t(s,a),c=t(r,a),h=a/3*2+1;o[h]>0&&e.has(l<c?l+c:c+l)&&(o[h]=-o[h])}return this}poly(t,e,i,s,r){for(let o=0;o<t.length-(i?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,i,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...i);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,i,s,r){return this.tri(t,e,i,r).tri(t,i,s,r)}put(t,e,i,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,l,c)=>[t+a*r+c*o,e+l,i-a*o+c*r]}box(t,e,i,s,r,o,a,l,c){c=c||{};let h=this.put(t,e,i,a),f=s/2,u=o/2,p=c.slope||0,g=this.fc,b=[h(-f,0,-u),h(f,0,-u),h(f,0,u),h(-f,0,u),h(-f,r,-u),h(f,r,-u),h(f,r+p,u),h(-f,r+p,u)];l&&(this.fc=l);for(let y of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...y.map(d=>b[d]),c.g);if(this.fc=g,l)for(let[y,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!c.flat||y>3||d>3)&&this.line(b[y],b[d],l,c.g,c.w);return h}tube(t,e,i,s,r,o,a,l,c){c=c||{};let h=this.fc;l&&(this.fc=l);let f=(u,p,g)=>{let b=(g/a+(c.turn||0))*Math.PI*2;return[t+Math.sin(b)*u,e+p,i+Math.cos(b)*u]};for(let u=0;u<a;u++){let p=f(s,0,u),g=f(s,0,u+1),b=f(r,o,u+1),y=f(r,o,u);c.open||this.quad(p,g,b,y,c.g),l&&(s&&this.line(p,g,l,c.g,c.w),r&&this.line(y,b,l,c.g,c.w),c.skip&&u%c.skip||this.line(p,y,l,c.g,c.w))}return this.fc=h,this}ring(t,e,i,s,r,o){let a=Array.from({length:i},(l,c)=>{let h=c/i*Math.PI*2;return t(Math.cos(h)*e,Math.sin(h)*e)});return this.poly(a,s,!0,r,o)}land(t,e,i,s){let r=(a,l)=>[t.x0+a*t.step,t.h[l*t.nx+a],t.z0+l*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let l=0;l<t.nx-1;l++)this.fc=i(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l])||o,this.tri(r(l,a),r(l,a+1),r(l+1,a),s).tri(r(l+1,a),r(l,a+1),r(l+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let l=0;l<t.nx;l++){if(l<t.nx-1&&a%e===0){let c=i(t.x0+(l+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l+1,a),c,s)}if(a<t.nz-1&&l%e===0){let c=i(t.x0+l*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l,a+1),c,s)}}return this}mesh(t){t=t||{};let e=new qe;if(this.p.length){let c=new fn;c.setAttribute("position",new Ue(this.p,3)),c.setAttribute("fc",new Ue(this.pc,3)),c.setAttribute("g",new Ue(this.pg,1));let h=new Ne(c,jM());h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!!t.cull,h.matrixAutoUpdate=!t.still,e.add(h)}let{a:i,b:s,c:r,g:o}=this;if(Ge)o=o.map((c,h)=>h%2?Math.abs(c):c);else{let c=[];for(let f=0;f<i.length/3;f++)o[f*2+1]>0&&c.push(f);let h=(f,u)=>{let p=new Float32Array(c.length*u);return c.forEach((g,b)=>{for(let y=0;y<u;y++)p[b*u+y]=f[g*u+y]}),p};[i,s,r,o]=[h(i,3),h(s,3),h(r,3),h(o,2)]}let a=new Rr;a.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new Hi(new Float32Array(i),3)),a.setAttribute("iB",new Hi(new Float32Array(s),3)),a.setAttribute("iC",new Hi(new Float32Array(r),3)),a.setAttribute("iG",new Hi(new Float32Array(o),2)),a.instanceCount=i.length/3;let l=new Ne(a,Dd());return l.material.uniforms.uSway.value=t.sway||0,l.frustumCulled=!1,l.renderOrder=1,l.layers.set(1),e.add(l),e.lines=l,e.count=a.instanceCount,e}},Fr=class{constructor(t){this.max=t;let e=this.geo=new Rr;e.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[i,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Hi(new Float32Array(t*s),s);r.setUsage(Bo),e.setAttribute(i,r)}this.mesh=new Ne(e,Dd()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,i,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(i,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,i,s){for(let r=0;r<t.length-(i?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function Bd(){let n=new Ne(new wo(1,24,16),new Xe({uniforms:hl,side:We,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return n.frustumCulled=!1,n.renderOrder=-10,n.layers.set(1),n}var Or=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Un=Math.PI*2,ee=(n,t,e,i)=>{let s=Math.cos(i||0),r=Math.sin(i||0);return(o,a,l)=>[n+o*s+l*r,t+a,e-o*r+l*s]},ys=(n,t,e,i,s,r)=>{let o=ee(n,t,e,i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r||0),h=Math.sin(r||0);return(f,u,p)=>{let g=f*a-u*l,b=f*l+u*a;return o(g,b*c-p*h,b*h+p*c)}},kr=(n,t)=>n.sur&&n.sur.get(t)||t,rn=(n,t,e,i)=>{let s=n.fc,r=n.glow;n.fc=t,n.glow=i?1:0,e(),n.fc=s,n.glow=r},Pe=(n,t)=>{let e=n.wire;n.wire=!0,t(),n.wire=e},ve=(n,t,e,i,s)=>rn(n,e,()=>{for(let r=1;r<t.length-1;r++)n.tri(t[0],t[r],t[r+1],i)},s),pn=(n,t,e,i,s,r,o)=>{let a=Math.hypot(e[0]-t[0],e[2]-t[2])||1,l=(e[2]-t[2])/a*i/2,c=-(e[0]-t[0])/a*i/2;ve(n,[[t[0]-l,t[1],t[2]-c],[e[0]-l,e[1],e[2]-c],[e[0]+l,e[1],e[2]+c],[t[0]+l,t[1],t[2]+c]],s,r,o)},Ee=(n,t,e,i,s,r,o,a)=>{let l=e.map((E,w)=>E-t[w]),c=Math.hypot(...l)||1,[h,f,u]=l.map(E=>E/c),p=Math.hypot(h,u),g=p>.01?[u/p,0,-h/p]:[1,0,0],b=[f*g[2]-u*g[1],u*g[0]-h*g[2],h*g[1]-f*g[0]],y=o||4,d=(E,w,A)=>{let v=(w+.5)/y*Un,m=Math.cos(v)*A,T=Math.sin(v)*A;return[E[0]+g[0]*m+b[0]*T,E[1]+g[1]*m+b[1]*T,E[2]+g[2]*m+b[2]*T]},x=a??i;rn(n,s,()=>{for(let E=0;E<y;E++)n.quad(d(t,E,i),d(t,E+1,i),d(e,E+1,x),d(e,E,x),r)})},ui=(n,t,e,i,s,r,o,a,l)=>rn(n,o,()=>{let c=(f,u,p)=>{let g=u/r*Un;return t(Math.cos(g)*f,Math.sin(g)*f,p)},h=s/2;for(let f=0;f<r;f++){let u=f+1;n.quad(c(e,f,h),c(i,f,h),c(i,u,h),c(e,u,h),a),s&&n.quad(c(e,f,-h),c(i,f,-h),c(i,u,-h),c(e,u,-h),a).quad(c(i,f,-h),c(i,f,h),c(i,u,h),c(i,u,-h),a).quad(c(e,f,-h),c(e,f,h),c(e,u,h),c(e,u,-h),a)}},l),Wi=(n,t,e,i,s,r,o)=>ve(n,Array.from({length:i},(a,l)=>t(Math.cos(l/i*Un)*e,Math.sin(l/i*Un)*e)),s,r,o),Pu=(n,t)=>{let[e,,i]=n(0,0,0),s=Math.sin(e*12.99+i*78.23+t*37.7)*43758.5;return s-Math.floor(s)},Iu=(n,t)=>n&&n[t*n.length|0],Yi=(n,t,e,i,s)=>{let r=ee(t,e,i,s);return(o,a,l)=>n(...r(o,a,l))};function _e(n,t,e,i,s,r,o,a,l,c,h){let f=r/2,u=a/2,p=[[-f,0,-u],[f,0,-u],[f,0,u],[-f,0,u],[-f,o,-u],[f,o,-u],[f,o,u],[-f,o,u]].map(([b,y,d])=>t(e+b,i+y,s+d)),g=n.fc;l&&!g&&(n.fc=kr(n,l));for(let b of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])n.quad(p[b[0]],p[b[1]],p[b[2]],p[b[3]],c);if(n.fc=g,l)for(let[b,y]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])n.line(p[b],p[y],l,c,h);return p}function me(n,t,e,i,s,r,o,a,l,c,h){h=h||{};let f=(p,g,b)=>{let y=(b/l+(h.turn||0))*Un;return t(e+Math.sin(y)*p,i+g,s+Math.cos(y)*p)},u=n.fc;h.fc?n.fc=h.fc:c&&!u&&(n.fc=kr(n,c));for(let p=0;p<l;p++){let g=f(r,0,p),b=f(r,0,p+1),y=f(o,a,p+1),d=f(o,a,p);h.open||n.quad(g,b,y,d,h.g),c&&(r>.05&&!h.nobase&&n.line(g,b,c,h.g,h.w),o>.05&&n.line(d,y,c,h.g,h.w),p%(h.skip||1)||n.line(g,d,c,h.g,h.w))}n.fc=u}var qi=(n,t,e,i,s,r,o)=>n.poly(Array.from({length:i},(a,l)=>t(Math.cos(l/i*Un)*e,Math.sin(l/i*Un)*e)),s,!0,r,o),ko=(n,t,e,i,s)=>(r,o)=>n.poly(r.map(a=>t(...a)),e,o,i,s);function Qi(n,t,e,i,s,r){let{w:o,d:a,fl:l,kind:c,g:h}=i,f=i.lift||0,u=l*2.7+.5+f,p=ko(n,e,s.ink),g=i.pane||(()=>r()<.3?0:h),b=s.S||{},y=i.wall||Iu(c>1?b.blocks:b.walls,Pu(e,1))||s.ink,d=i.roof||Iu(b.roofs,Pu(e,2))||s.dim,x=Iu(b.awns,Pu(e,3))||s.warm;rn(n,y,()=>_e(n,e,0,0,0,o,u,a,s.ink));let E=(w,A,v)=>{let m=Math.max(1,Math.round(A/(c===3?2.3:2.7)));for(let T=0;T<l;T++)if(!(v&&c===1&&!T))for(let I=0;I<m;I++){if(r()<(c>1?.06:.22))continue;let U=-A/2+(I+.5)*A/m,X=f+1.05+T*2.7,R=c===3?.8:.5,L=c===3?1.25:1.05,O=g(),_=O==="off"?s.dim:s.lamp,D=O==="off"?0:O;ve(n,[w(U-R,X),w(U+R,X),w(U+R,X+L),w(U-R,X+L)],O==="off"?b.glass||_:b.light||_,D,O!=="off"),n.poly([w(U-R,X),w(U+R,X),w(U+R,X+L),w(U-R,X+L)],_,!0,D,1.05),t.line(w(U,X),w(U,X+L),_,D,.8),c!==3&&t.line(w(U-R,X+L*.5),w(U+R,X+L*.5),_,D,.6)}};if(E((w,A)=>e(w,A,a/2+.05),o,1),E((w,A)=>e(w,A,-a/2-.05),o),E((w,A)=>e(o/2+.05,A,w),a),E((w,A)=>e(-o/2-.05,A,w),a),c<2){let A=u+1.4+(i.rise==null?r():i.rise),v=[[-o/2-.5,u,-a/2-.5],[o/2+.5,u,-a/2-.5],[o/2+.5,u,a/2+.5],[-o/2-.5,u,a/2+.5],[-o/2-.5,A,0],[o/2+.5,A,0]].map(T=>e(...T));n.fc=d,n.quad(v[0],v[1],v[5],v[4]).quad(v[3],v[2],v[5],v[4]),n.fc=y,n.tri(v[0],v[3],v[4]).tri(v[1],v[2],v[5]),n.fc=null,n.poly([v[0],v[1],v[2],v[3]],s.ink,!0).line(v[4],v[5],s.ink,0,1.3);for(let[T,I]of[[0,4],[3,4],[1,5],[2,5]])n.line(v[T],v[I],s.ink);let m=Math.round(o/1.1);Pe(t,()=>{for(let[T,I]of[[3,2],[0,1]])for(let U=1;U<m;U++)t.line(v[T].map((X,R)=>X+(v[I][R]-X)*U/m),v[4].map((X,R)=>X+(v[5][R]-X)*U/m),s.dim,0,.8)})}else if(_e(n,e,0,u,0,o+.3,.6,a+.3,s.ink),c===2){me(n,e,o*.2,u+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let w=1;w<l;w++){let A=f+w*2.7+.35,v=a/2,m=a/2+.9;n.fc=d,n.quad(e(-o/2,A,v),e(o/2,A,v),e(o/2,A,m),e(-o/2,A,m)),n.quad(e(-o/2,A,m),e(o/2,A,m),e(o/2,A+.95,m),e(-o/2,A+.95,m));for(let I of[-o/2,o/2])n.quad(e(I,A,v),e(I,A,m),e(I,A+.95,m),e(I,A+.95,v));n.fc=null,Pe(n,()=>{p([[-o/2,A,v],[-o/2,A,m],[o/2,A,m],[o/2,A,v]]),p([[-o/2,A,m],[-o/2,A+.95,m],[o/2,A+.95,m],[o/2,A,m]])});let T=Math.round(o/.5);Pe(t,()=>{for(let I=1;I<T;I++)t.line(e(-o/2+I*o/T,A,m),e(-o/2+I*o/T,A+.95,m),s.dim,0,.7)})}}else _e(n,e,-o*.2,u+.6,0,o*.3,2.2,a*.4,s.dim),p([[o*.3,u+.6,0],[o*.3,u+6,0]]);if(c===1){let w=f+2.6,A=[-o/2,w,a/2],v=[o/2,w,a/2],m=[o/2,w-.5,a/2+1.3],T=[-o/2,w-.5,a/2+1.3];n.fc=x,n.quad(e(...A),e(...v),e(...m),e(...T)),n.fc=null,ve(n,[[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]].map(I=>e(...I)),b.sign||s.lamp,h,1),ve(n,[[-o*.42,f+.5,a/2+.06],[o*.18,f+.5,a/2+.06],[o*.18,f+2,a/2+.06],[-o*.42,f+2,a/2+.06]].map(I=>e(...I)),b.light||s.lamp,h,1),ko(n,e,s.warm,h,1.2)([A,v,m,T],!0),Pe(t,()=>{for(let I=1;I<9;I++)t.line(e(-o/2+o*I/9,w,a/2),e(-o/2+o*I/9,w-.5,a/2+1.3),s.warm,h)}),ko(n,e,s.lamp,h,1.3)([[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]],!0),ko(n,e,s.lamp,h)([[-o*.42,f+.5,a/2+.04],[o*.18,f+.5,a/2+.04],[o*.18,f+2,a/2+.04],[-o*.42,f+2,a/2+.04]],!0)}return ve(n,[[o*.3-.45,f,a/2+.06],[o*.3-.45,f+2,a/2+.06],[o*.3+.45,f+2,a/2+.06],[o*.3+.45,f,a/2+.06]].map(w=>e(...w)),b.door||s.dim),Pe(n,()=>p([[o*.3-.45,f,a/2+.04],[o*.3-.45,f+2,a/2+.04],[o*.3+.45,f+2,a/2+.04],[o*.3+.45,f,a/2+.04]])),u}function ul(n,t,e,i,s){for(let r of[-1.7,1.7])me(n,t,r*e,0,0,.17*e,.14*e,3.2*e,6,i,{g:s});_e(n,t,0,3.2*e,0,4.7*e,.28*e,.36*e,i,s,1.3),_e(n,t,0,2.55*e,0,3.7*e,.18*e,.24*e,i,s),n.line(t(0,2.73*e,0),t(0,3.2*e,0),i,s,1.6)}function fl(n,t,e,i,s,r){let o=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(l=>e(...l)),a=kr(n,i.ink);for(let l=0;l<3;l++)Ee(n,o[l],o[l+1],l?.05:.075,a,0,5);Pe(n,()=>n.poly(o,i.ink)),rn(n,i.lamp,()=>_e(n,e,-1.6,4.72,0,.7,.16,.3,i.lamp,s,1.5),1),n.wire=t.wire=!0;for(let l of[-.35,.35])n.line(e(-1.6+l,4.7,0),e(-1.6+l*5.4,.1,0),i.lamp,s,.6);if(r)for(let[l,c]of[[2.1,n],[1.1,t]])c.poly(Array.from({length:14},(h,f)=>r(e(-1.6+Math.cos(f/14*Un)*l,0,Math.sin(f/14*Un)*l))),i.lamp,!0,s,.9);return n.wire=t.wire=!1,e(-1.6,4.6,0)}function Nd(n,t,e,i,s){me(n,t,0,0,0,.18,.1,e*.4,4,s||i,{nobase:1,fc:n.trunk}),me(n,t,0,e*.32,0,e*.24,e*.34,e*.24,6,i),me(n,t,0,e*.56,0,e*.34,e*.08,e*.36,6,i,{nobase:1})}function Lu(n,t,e,i){me(n,t,0,0,0,.22,.16,e*.25,4,i,{nobase:1,fc:n.trunk});for(let s=0;s<3;s++)me(n,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,i,{turn:s*.08})}function zd(n,t,e,i,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=h=>r.map(([f,u])=>e(h*(u>1.2?.7:.85),u,f)),a=o(1),l=o(-1),c=(s.S||{}).glass||s.dim;n.fc=kr(n,i);for(let h=0;h<r.length;h++){let f=(h+1)%r.length;n.quad(a[h],a[f],l[f],l[h]),n.line(a[h],l[h],i)}for(let h of[a,l]){n.poly(h,i,!0);for(let f=1;f<7;f++)n.tri(h[0],h[f],h[f+1])}n.fc=null;for(let h of[1,-1]){ve(n,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,u])=>e(h*(u>1.2?.735:.86),u,f)),c);for(let f of[-1.3,1.3])Wi(n,(u,p)=>e(h*.88,.34+p,f+u),.34,10,(s.S||{}).tire||s.bg),qi(t,(u,p)=>e(h*.89,.34+p,f+u),.34,10,s.ink)}for(let[h,f,u,p]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let g=h>0?.03:-.03;ve(n,[e(-.72,f,h+g),e(.72,f,h+g),e(.6,p,u+g),e(-.6,p,u+g)],c)}}function Du(n,t,e){_e(n,t,0,.4,0,1.7,.06,.45,e),_e(n,t,0,.55,-.24,1.7,.4,.05,e);for(let i of[-.7,.7])n.line(t(i,0,.15),t(i,.4,.15),e).line(t(i,0,-.2),t(i,.6,-.24),e)}function Fd(n,t,e,i){rn(n,i.warm,()=>_e(n,e,0,0,0,1,1.85,.7,i.ink)),ve(n,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(i.S||{}).light||i.lamp,0,1),ko(n,e,i.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),i.lamp,0,1.6)}function Ud(n,t,e,i){let s=c=>2.6*(1-c/e)**.8+.35,o=c=>e*.86*(1-(1-c/7)**1.25),a=(c,h)=>{let f=s(o(c));return t([-f,f,f,-f][h],o(c),[-f,-f,f,f][h])};for(let c=0;c<7;c++)for(let h=0;h<4;h++){let f=a(c,h),u=a(c+1,h),p=a(c,(h+1)%4),g=a(c+1,(h+1)%4);Ee(n,f,u,.11,kr(n,i)),n.line(f,u,i,0,1.2).line(u,g,i).line(f,g,i,0,.7).line(p,u,i,0,.7)}for(let c=0;c<4;c++)n.line(a(7,c),t(0,e,0),i);let l=[];for(let[c,h]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let u=t(f*h,e*c,0);n.line(t(f*.4,e*c+.7,0),u,i).line(t(f*.6,e*c-.1,0),u,i),l.push(t(f*h,e*c-.6,0)),n.line(u,l[l.length-1],i)}return l}function Vs(n,t,e,i,s,r,o,a){let l=t;for(let c=1;c<=s;c++){let h=c/s,f=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h-i*4*h*(1-h),t[2]+(e[2]-t[2])*h];n.line(l,f,r,o,a),l=f}}function dl(n,t,e,i,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=h=>r.map(([f,u,p])=>t(h*u*e,p*e,f*e)),a=o(1),l=o(-1),c=r.map(([h,f])=>t(0,(.05+(h>2.5?.5:0))*e,h*e*.92));n.fc=(i.S||{}).hull||i.ink;for(let h=0;h<4;h++)n.quad(a[h],a[h+1],c[h+1],c[h],s).quad(l[h],l[h+1],c[h+1],c[h],s).quad(a[h],a[h+1],l[h+1],l[h],s);n.fc=null;for(let h of[a,l,c])n.poly(h,i.ink,!1,s,1.1);for(let h=0;h<4;h++)n.line(a[h],c[h],i.ink,s).line(l[h],c[h],i.ink,s);n.line(a[0],l[0],i.ink,s),_e(n,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,i.ink,s),n.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),i.ink,s).line(t(0,4.6*e,.9*e),c[4],i.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),i.dim,s)}function Od(n,t,e,i,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)n.line(t((r-e/2)*i,0,(o-e/2)*i),t((r-e/2)*i,e*i,(o-e/2)*i),s,0,1.2),o&&(n.line(t(-e/2*i,o*i,(r-e/2)*i),t(e/2*i,o*i,(r-e/2)*i),s,0,1.2),n.line(t((r-e/2)*i,o*i,-e/2*i),t((r-e/2)*i,o*i,e/2*i),s,0,1.2))}function kd(n,t,e,i){for(let s of[-2.2,2.2])for(let r of[-1,1])n.line(t(s,0,r),t(s,2.6,0),e,0,1.3);n.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])n.line(t(s+r,2.6,0),t(s+r,.5,0),i);_e(n,t,s,.46,0,.5,.05,.2,e)}}function Hd(n,t,e){for(let i of[-.35,.35])n.line(t(i,0,-1.4),t(i,2.1,-.6),e).line(t(i,2.1,-.6),t(i,2.1,0),e).line(t(i,2.1,0),t(i,.3,3),e,0,1.3).line(t(i,.3,3),t(i,.25,3.6),e,0,1.3).line(t(i,0,0),t(i,2.1,0),e).line(t(i,2.8,-.6),t(i,2.8,0),e).line(t(i,2.1,-.6),t(i,2.8,-.6),e).line(t(i,2.8,0),t(i,2.1,0),e);for(let i=1;i<7;i++)n.line(t(-.35,i*.3,-1.4+i*.114),t(.35,i*.3,-1.4+i*.114),e);n.fc=kr(n,e),n.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),n.fc=null}function pl(n,t,e,i,s){let l=(c,h)=>[[-8.4,c,h],[8.4,c,h]];for(let c of[-1.35,1.35]){for(let h of[.6,1.5,2.5,3.1])n(t(...l(h,c)[0]),t(...l(h,c)[1]),e,h===3.1||h===.6?1.5:.9,0);for(let h=0;h<=8;h++){let f=-8.4+h*8.4/4;n(t(f,h%8?1.5:.6,c),t(f,h%8?2.5:3.1,c),h%8?i:e,1.2,h%8?s:0)}for(let h of[-4.2,4.2])n(t(h-.6,.6,c),t(h-.6,2.6,c),e,1,0),n(t(h+.6,.6,c),t(h+.6,2.6,c),e,1,0);for(let h of[-6,6])for(let f=0;f<10;f++)n(t(h+Math.cos(f/10*Un)*.42,.42+Math.sin(f/10*Un)*.42,c),t(h+Math.cos((f+1)/10*Un)*.42,.42+Math.sin((f+1)/10*Un)*.42,c),e,.9,0)}for(let c of[-8.4,8.4])for(let h of[.6,1.4,2.6,3.1])n(t(c,h,-1.35),t(c,h,1.35),e,1.2,0)}function ml(n,t,e,i){let s=e.S||{},r=1.35,o=8.4,a=s.train||e.ink,l=(c,h,f,u,p,g,b)=>ve(n,[t(h,u,c),t(f,u,c),t(f,p,c),t(h,p,c)],g,i,b);rn(n,a,()=>{for(let[c,h,f,u]of[[[-o,.6,r],[o,.6,r],[o,3.1,r],[-o,3.1,r]],[[-o,.6,-r],[o,.6,-r],[o,3.1,-r],[-o,3.1,-r]],[[-o,.6,-r],[-o,.6,r],[-o,3.1,r],[-o,3.1,-r]],[[o,.6,-r],[o,.6,r],[o,3.1,r],[o,3.1,-r]],[[-o,.6,-r],[o,.6,-r],[o,.6,r],[-o,.6,r]]])n.quad(t(...c),t(...h),t(...f),t(...u))}),rn(n,s.trainTop||e.dim,()=>n.quad(t(-o,3.12,-r),t(o,3.12,-r),t(o,3.12,r),t(-o,3.12,r)));for(let c of[1,-1]){let h=c*(r+.03);l(h,-o,o,.95,1.2,e.warm);for(let f=0;f<8;f++){let u=-o+f*o/4;l(h,u+.25,u+o/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])l(h+c*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])Wi(n,(u,p)=>t(f+u,.42+p,h),.42,10,s.tire||e.bg);ve(n,[t(c*(o+.03),1.5,-1.1),t(c*(o+.03),1.5,1.1),t(c*(o+.03),2.6,1.1),t(c*(o+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])Wi(n,(u,p)=>t(c*(o+.04),1.05+p,f+u),.16,8,s.light||e.lamp,i,1)}}var Pi=Math.PI*2,Gd=56,ji=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);function JM(n){let t=new Map,e=(f,u,p)=>{let g=f===5||f===7?"all"+f:Math.floor(u/Gd)+","+Math.floor(p/Gd),b=t.get(g);return b||(b=new Oe,b.box3=new Si,b.all=g[0]==="a",b.sky=f===5,t.set(g,b)),b},i=new rt,{p:s,pg:r,a:o,b:a,c:l,g:c}=n,h=Object.keys(n).filter(f=>f!=="p"&&!["a","b","c"].includes(f)&&Array.isArray(n[f])&&s.length&&n[f].length===s.length);for(let f=0;f<r.length;f+=3){let u=f*3,p=e(r[f],(s[u]+s[u+3]+s[u+6])/3,(s[u+2]+s[u+5]+s[u+8])/3);for(let g=0;g<9;g++)p.p.push(s[u+g]);for(let g of h)for(let b=0;b<9;b++)p[g].push(n[g][u+b]);p.pg.push(r[f],r[f],r[f]);for(let g=0;g<9;g+=3)p.box3.expandByPoint(i.set(s[u+g],s[u+g+1],s[u+g+2]))}for(let f=0;f<o.length;f+=3){let u=f/3*2,p=e(c[u],(o[f]+a[f])/2,(o[f+2]+a[f+2])/2);p.a.push(o[f],o[f+1],o[f+2]),p.b.push(a[f],a[f+1],a[f+2]),p.c.push(l[f],l[f+1],l[f+2]),p.g.push(c[u],c[u+1]),p.box3.expandByPoint(i.set(o[f],o[f+1],o[f+2])).expandByPoint(i.set(a[f],a[f+1],a[f+2]))}return[...t.values()]}var Bu=class{constructor(t){let e=new Oe,i=[0,-999,0];for(let r=0;r<t;r++)e.tri(i,i,i);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(Bo);this.mesh.frustumCulled=!1,this.mesh.material.side=Ce,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,i){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,o=this.c.array,a=this.fc,l=this.glow?2:0;for(let c=0;c<3;c++)r[s+c]=t[c],r[s+3+c]=e[c],r[s+6+c]=i[c],o[s+c]=o[s+3+c]=o[s+6+c]=a[c]+l;return this}quad(t,e,i,s){return this.tri(t,e,i).tri(t,i,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function Vd(n,t={}){let e=n.pal,i=new qe,s=[],r=[],o=new Fr(14e3),a=new Bu(9e3),l=[0,0,0,0,0,Ge?7:1,1,1],c=()=>{Le.uBg.value.setRGB(...e.bg,hs),Le.uTop.value.setRGB(...e.top,hs),Le.uFog.value=e.fog,Le.uDay.value=e.day};c(),i.add(Bd());let h=(_,D,z)=>{for(let V of JM(_.sort())){let W=V.mesh(Object.assign({still:1},z)),N=V.box3.getBoundingSphere(new fs);N.radius+=3;for(let H of W.children)H.material.side=Ce,V.sky&&(H.material.uniforms.uFog={value:4e-4}),!V.all&&(H.geometry.boundingSphere=N,H.frustumCulled=!0);i.add(W),V.all?n.water==null&&r.push(W):s.push({G:W,s:N,far:D})}},f=e.reach||3.6/e.fog;h(n.frame,f),n.fine&&h(n.fine,e.fine||90),n.weed&&h(n.weed,f,{sway:n.weedBase});let u=(n.mills||[]).map(_=>{let D=_.frame.sort().mesh();return D.lines.material.side=Ce,D.position.set(_.x,_.y,_.z),D.rotation.order="YXZ",D.rotation.y=_.yaw||0,i.add(D),{G:D,m:_}});o.mesh.material.side=Ce,i.add(o.mesh,a.root);let p=_=>{a.glow=1,_(),a.glow=0},g={tri:(..._)=>(p(()=>a.tri(..._)),g),quad:(..._)=>(p(()=>a.quad(..._)),g),get fc(){return a.fc},set fc(_){a.fc=_},line(){return g},poly(){return g}},b=(_,D,z,V)=>o.line(_,D,z,V),y=(_,D,z,V,W)=>{let N=_(D,0);for(let H=1;H<=z;H++){let k=H/z*Pi,F=_(Math.cos(k)*D,Math.sin(k)*D);b(N,F,V,W),N=F}},d=(_,D,z)=>(V,W,N)=>[_+V,D+(N||0),z+W],x=(_,D,z,V)=>{let W=Math.cos(V),N=Math.sin(V);return(H,k,F)=>[_+H*W+(F||0)*N,D+k,z-H*N+(F||0)*W]};function E(_,D,z,V){let W=_.wake==null?1:_.wake,N=ji(e.bg,_.col||e.lamp,.25+.75*W),H=_.y+(_.float?0:1.2)+2.6*z,k=.42+.06*Math.sin(V*2+D),F=S=>(B,C)=>[_.x+B*Math.cos(S),H+C,_.z+B*Math.sin(S)],M=.9+4*W+z*34;rn(g,N,()=>{let S=k*.86,B=C=>[_.x+Math.cos(V*.5+C*Pi/6)*S,H,_.z+Math.sin(V*.5+C*Pi/6)*S];for(let C=0;C<6;C++)g.tri(B(C),B(C+1),[_.x,H+k*1.25,_.z]).tri(B(C),B(C+1),[_.x,H-k*1.25,_.z])});{let S=1.3+.5*(V*.5%1);ui(g,d(_.x,_.y+(_.float?-1:.1),_.z),S-.07,S+.07,0,24,N)}if(Ee(g,[_.x,H+k*1.25,_.z],[_.x,H+M,_.z],.05+.13*z,ji(e.bg,N,.35+.65*z),0,6),!!Ge){for(let S=0;S<3;S++)y(F(V*.5+S*Pi/6),k,14,N,1.8);y(d(_.x,_.y+(_.float?-1:.1),_.z),1.3+.5*(V*.5%1),20,N,1);for(let[S,B]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])b([_.x+S,H+.6,_.z+B],[_.x+S,H+M,_.z+B],ji(e.bg,N,.35+.65*z),1+z)}}function w(_,D,z){let V=ji(e.S&&e.S.gate||e.ink,e.lamp,D),W=_.up?d(_.x,_.y,_.z):x(_.x,_.y+_.r*.96,_.z,_.yaw),N=D>.5?g:a;ui(N,W,_.r*.93,_.r*1.03,.5,40,V);for(let H=0;H<12;H++){let k=H/12*Pi+z*(.1+D*.5),F=(M,S)=>W(Math.cos(k+S)*M,Math.sin(k+S)*M);ve(N,[F(_.r*1.06,-.05),F(_.r*1.16,0),F(_.r*1.06,.05)],V)}if(D>.05)for(let H=0;H<5;H++){let k=_.r*.92*((H/5+z*.12)%1);ui(g,W,Math.max(0,k-.05),k,0,30,ji(e.bg,V,D))}if(Ge){for(let H=0;H<3;H++)y(W,_.r*(1-H*.07),40,V,1.6-H*.3);for(let H=0;H<12;H++){let k=H/12*Pi+z*(.1+D*.5),F=Math.cos(k),M=Math.sin(k);b(W(F*_.r,M*_.r),W(F*_.r*1.12,M*_.r*1.12),V,1.6)}if(D>.05)for(let H=0;H<5;H++)y(W,_.r*((H/5+z*.12)%1),30,ji(e.bg,V,D),.9)}}let A=t.props===!1?[]:n.props.map(_=>{let D=new Oe,z=_.col||e.lamp;if(_.r){let W=(N,H)=>{let k=Math.PI*N/6,F=Pi*H/10;return[Math.sin(k)*Math.cos(F)*_.r,Math.cos(k)*_.r,Math.sin(k)*Math.sin(F)*_.r]};D.fc=z;for(let N=0;N<6;N++)for(let H=0;H<10;H++)D.quad(W(N,H),W(N,H+1),W(N+1,H+1),W(N+1,H));for(let N of[(H,k)=>[H,k,0],(H,k)=>[0,H,k],(H,k)=>[H,0,k]])D.ring(N,_.r*1.005,16,z,0,1.2)}else if(_.cone)D.tube(0,-_.hy,0,_.hx*1.2,.03,_.hy*2,8,z,{w:1.1}).ring((W,N)=>[W,-_.hy*.1,N],_.hx*.7,8,z,0,1.4);else if(D.fc=z,D.box(0,-_.hy,0,_.hx*2,_.hy*2,_.hz*2,0,z,{w:1.2}),_.hx>.3)for(let W of[_.hz,-_.hz])D.line([-_.hx,-_.hy,W],[_.hx,_.hy,W],z);let V=D.sort().mesh();return V.lines.material.side=Ce,V.matrixAutoUpdate=!1,i.add(V),V}),v=new Sn,m=new rt,T=new rt(1,1,1);function I(_,D){if(_.r)D.matrix.compose(m.set(..._.c),v.set(..._.rot),T);else{let[z,V,W,N]=n.P.basis(_);D.matrix.set(z[0],V[0],W[0],N[0],z[1],V[1],W[1],N[1],z[2],V[2],W[2],N[2],0,0,0,1)}D.matrixWorldNeedsUpdate=!0}let U=(_,D,z)=>Math.abs(_-X.x)+Math.abs(D-X.z)<z,X=new rt;function R(_,D){let z=D*(_.v||.06),V=(_.x||0)+Math.cos(z)*_.r,W=(_.z||0)+Math.sin(z)*_.r,N=_.y+Math.sin(D*.2)*3,H=_.k||1,k=Math.cos(-z),F=Math.sin(-z),M=(K,it,at)=>[V+K*k+at*F,N+it,W-K*F+at*k],S=16,B=K=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+K*.94)),.75)*(1-K*.45),C=K=>H*Math.sin(D*.9-K*3)*1.2*K*K,P=19*H,G=e.S&&e.S.whale||e.whale,j=e.S&&e.S.belly||e.whale,$=null;for(let K=0;K<=S;K++){let it=K/S,at=P*(.45-it),ot=Math.max(.12,B(it)),dt=[];for(let ut=0;ut<12;ut++){let yt=ut/12*Pi;dt.push(M(Math.cos(yt)*ot,Math.sin(yt)*ot*.86+C(it),at))}if($)for(let ut=0;ut<12;ut++){a.fc=ut>6&&ut<11?j:G;let yt=(ut+1)%12;a.quad($[ut],$[yt],dt[yt],dt[ut])}if(Ge)for(let ut=0;ut<12;ut++)b(dt[ut],dt[(ut+1)%12],e.whale,.8),$&&ut%2===0&&b($[ut],dt[ut],e.whale,1);$=dt}let q=C(1),tt=q+Math.sin(D*.9-3.4)*1.3*H,J=-P*.55;a.fc=G;for(let K of[1,-1]){let it=Math.sin(D*.7)*.8;if(a.quad(M(0,q,J),M(K*3.4*H,tt,J-2.6*H),M(K*2.6*H,tt,J-1.6*H),M(0,tt*.6+q*.4,J-1.2*H)).quad(M(K*2.2*H,-1*H,P*.2),M(K*5.6*H,(-2+it)*H,P*.05),M(K*4.6*H,(-2+it)*H,-P*.03),M(K*2.2*H,-1*H,P*.1)),!Ge)continue;o.poly([M(0,q,J),M(K*3.4*H,tt,J-2.6*H),M(K*2.6*H,tt,J-1.6*H),M(0,tt*.6+q*.4,J-1.2*H)],e.whale,0,1.2);let at=Math.sin(D*.7)*.8;o.poly([M(K*2.2*H,-1*H,P*.2),M(K*5.6*H,(-2+at)*H,P*.05),M(K*4.6*H,(-2+at)*H,-P*.03),M(K*2.2*H,-1*H,P*.1)],e.whale,0,1.2)}}function L(_,D){let z=.5+.5*Math.sin(D*1.3+_.p),V=_.y+Math.sin(D*.4+_.p)*1.2,W=_.r*(.86+.2*z),N=_.r*(.95-.25*z),H=e.jelly,k=[[1,0],[.82,.5],[.45,.85],[0,1]],F=(M,S)=>{let B=S/14*Pi;return[_.x+Math.cos(B)*W*k[M][0],V+N*k[M][1],_.z+Math.sin(B)*W*k[M][0]]};if(rn(g,H,()=>{for(let M=0;M<3;M++){a.fc=ji(e.bg,H,.5+M*.18);for(let S=0;S<14;S++)g.quad(F(M,S),F(M,S+1),F(M+1,S+1),F(M+1,S))}}),Ge)for(let[M,S]of[[1,0],[.82,.5],[.45,.85]])y(d(_.x,V+N*S,_.z),W*M,14,H,1);for(let M=0;M<7;M++){let S=M/7*Pi,B=Math.cos(S),C=Math.sin(S);Ge&&o.poly([[_.x,V+N,_.z],[_.x+B*W*.45,V+N*.85,_.z+C*W*.45],[_.x+B*W*.82,V+N*.5,_.z+C*W*.82],[_.x+B*W,V,_.z+C*W]],H,0,.8);let P=[];for(let G=0;G<=5;G++)P.push([_.x+B*W*(1-G*.1)+Math.sin(D*1.1+G+M)*.12*G,V-G*_.r*.5,_.z+C*W*(1-G*.1)+Math.cos(D*.9+G+M)*.12*G]);o.poly(P,ji(e.bg,H,.7),0,Ge?.6:1.6)}}function O(_,D){for(let z=0;z<_.n;z++){let V=_.a+D*_.v+z*.09+Math.sin(z*7)*.05,W=_.r+Math.sin(z*3.7)*1.8,N=(_.x||0)+Math.cos(V)*W,H=(_.z||0)+Math.sin(V)*W,k=_.y+Math.sin(z*5.1)*1.4+Math.sin(D+z)*.2,F=-Math.sin(V),M=Math.cos(V),S=.38,B=Math.sin(D*9+z)*.12,C=(P,G,j)=>[N+F*P+Math.cos(V)*j,k+G,H+M*P+Math.sin(V)*j];if(!Ge){let P=C(S,0,0),G=C(0,.17,0),j=C(0,-.17,0),$=C(-S*.7,0,B);a.fc=z%5?e.fish:e.warm;for(let q of[.07,-.07]){let tt=C(.05,0,q);a.tri(P,G,tt).tri(G,$,tt).tri($,j,tt).tri(j,P,tt)}a.tri($,C(-S*1.2,.15,B*2),C(-S*1.2,-.15,B*2));continue}o.poly([C(S,0,0),C(0,.16,0),C(-S*.7,0,B),C(-S*1.2,.15,B*2),C(-S*1.2,-.15,B*2),C(-S*.7,0,B),C(0,-.16,0),C(S,0,0)],e.fish,0,1)}}return{root:i,live:o,parts:s,lit:l,tick(_,D,z,V,W,N=_){c(),Le.uT.value=_,X.copy(z.position);let H=Math.min(1,D*1.6);for(let F=0;F<3;F++)l[F+1]+=((V.includes(F)?1:0)-l[F+1])*H;let k=V.length>0;l[4]+=((k||!n.lights.length?1:0)-l[4])*H,Le.uLit.value=l;for(let F of s)F.G.visible=W?F.far>95:X.distanceTo(F.s.center)-F.s.radius<F.far;for(let F of r)F.visible=!W;for(let{G:F,m:M}of u)F.rotation.z=_*(M.v||.5);n.tick&&n.tick(_,D),o.begin(),a.begin(),n.lights.forEach((F,M)=>E(F,M,l[M+1],_)),n.gate&&!n.gate.hide&&w(n.gate,l[4],_);for(let F of n.rings||[])if(U(F.x,F.z,160)){let M=x(F.x,F.y,F.z,F.yaw);for(let S=0;S<3;S++){let B=F.r*(1-.12*((_*.8+S/3)%1));ui(g,M,B-.06,B,S?0:.16,28,e.lamp)}if(Ge)for(let S=0;S<3;S++)y(M,F.r*(1-.12*((_*.8+S/3)%1)),26,e.lamp,1.4)}if(A.forEach((F,M)=>{let S=n.props[M];F.visible=U(S.c[0],S.c[2],110),F.visible&&I(S,F)}),n.whale)for(let F of[].concat(n.whale))R(F,_);for(let F of n.jelly||[])U(F.x,F.z,110)&&L(F,_);for(let F of n.fish||[])O(F,_);n.draw&&n.draw(o,N,e,{ring:y,flat:d,face:x,near:U,mix:ji,fill:a,shine:g,dev:Ge}),o.end(),a.end()},dispose(){i.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&_.material.dispose()}),i.removeFromParent()}}}var Kn={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6},Wd=()=>({list:[],fx:[],last:new Map}),Xd=(n,t,e,i)=>{let s=n.echo,r=t.pushT,o=n.t,a=r!=null&&o-r<Kn.TOGETHER;t.pushT=o;let l=Math.min(Kn.PUSH,Kn.MAX/t.mass),c=Kn.LIFT*l/Kn.PUSH;t.heavy&&(a?(l=Kn.HEAVY,c=0,t.pushT=null):(l=.05,c=0)),t.body.applyImpulse({x:e[0]*l*t.mass,y:c*t.mass,z:e[1]*l*t.mass},!0),s.fx.push({o:t,t:o,late:i,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}),n.ev.push({type:i?"echo":"push",v:{o:t,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}})};function Yd(n,t,e){let i=n.echo,s=n.b,r=n.t,o=Math.hypot(t.x,t.z);i.fx=i.fx.filter(f=>r-f.t<.9);for(let f of i.list.filter(u=>r>=u.t))Xd(n,f.o,f.d,!0);if(i.list=i.list.filter(f=>r<f.t),o<.3||s.v<Kn.SPEED)return;let a=t.x/o,l=t.z/o,c=null,h=1e9;for(let f of n.w.P.props){if(f.ride)continue;let u=f.c[0]-s.x,p=f.c[2]-s.z,g=f.c[1]-s.y,b=f.r||Math.max(f.hx,f.hz),y=u*a+p*l,d=Math.abs(u*l-p*a);g<-1||g>2.6||y<=0||y-b>Kn.REACH||d>b+.5||r-(i.last.has(f)?i.last.get(f):-9)<Kn.REST||y<h&&(h=y,c=f)}if(c){i.last.set(c,r);let f=[a,l];Xd(n,c,f,!1),i.list.push({o:c,d:f,t:r+Kn.DELAY})}}function qd(n){let t=new qe,e=new _o(.86,1,40),i=[],s=new rt;t.visible=!!n.echo;let r=o=>i[o]||(i[o]=(()=>{let a=new Ne(e,new Sr({transparent:!0,depthWrite:!1,side:Ce}));return a.layers.set(1),a.renderOrder=3,t.add(a),a})());return{root:t,tick(o){if(!n.echo)return;let a=0,l=(c,h,f,u)=>{let p=r(a++),g=c.r||Math.max(c.hx,c.hy,c.hz);p.visible=!0,p.position.set(...c.c),p.quaternion.copy(o.quaternion),p.scale.setScalar(g*h),p.material.opacity=f,p.material.color.set(u)};for(let c of n.echo.list){let h=1-(c.t-n.t)/Kn.DELAY;l(c.o,3-1.7*h,.25+.55*h,"#3f7bff")}for(let c of n.echo.fx){let h=(n.t-c.t)/.9;l(c.o,1.2+(c.both?6:c.no?.6:2.6)*h,.9*(1-h),c.both?"#ffffff":c.no?"#8a93a8":"#7fb0ff")}for(;a<i.length;a++)i[a].visible=!1},dispose(){e.dispose();for(let o of i)o.material.dispose();t.removeFromParent()}}}var kn=(n,t,e)=>Math.max(t,Math.min(e,n)),KM=n=>Math.atan2(Math.sin(n),Math.cos(n)),jd=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],fi=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ho=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ji=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},On=n=>({x:n[0],y:n[1],z:n[2]}),di=n=>[n.x,n.y,n.z],Ki={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",on:"run",half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",on:"bike",half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}},ZM={run:55,bike:65};function $M(n,t){if(n.rides)return n.rides;let e=Object.keys(Ki).find(p=>Ki[p].on===n.mode);if(t||!e)return[];let i=Ki[e],s=n.P,r=n.start,o=[],a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=Math.hypot(i.half[0],i.half[2])+.25,h=n.mode==="bike"?4.6:2.3,f=n.W?n.W.L:0,u=n.W?n.W.near(r.x,r.z).s:0;for(let p of[6,.32*f,.64*f]){let g=null;for(let b=0;b<160&&!g;b++){let y=u+p+(b>>3)*2,d=n.W?n.W.at(y%f):[r.x+a*p,r.z+l*p],x=n.W?d.yaw:r.yaw,E=(b&1?-1:1)*(h+(b>>1&3)*.8),w=d[0]+Math.cos(x)*E,A=d[1]-Math.sin(x)*E;e_(s,w,A,c,n.water)&&!o.some(v=>Math.hypot(v.x-w,v.z-A)<25)&&(g={kind:e,x:w,z:A,yaw:x})}if(g&&o.push(g),!n.W)break}return o}var t_=(n,t,e,i,s,r)=>{let o={x:t,y:e,z:i};return!n.push(o,s,r,.05)&&!n.props.some(a=>Math.hypot(a.c[0]-t,a.c[2]-i)<s+a.R&&Math.abs(a.c[1]-e)<r+a.R)};function e_(n,t,e,i,s){let r=n.at(t,e);if(s!=null&&r<s+.4||Math.abs(n.floor(t,e,9e3,0)-r)>.05)return!1;for(let o=0;o<8;o++){let a=o/8*6.283;if(Math.abs(n.at(t+Math.cos(a)*i,e+Math.sin(a)*i)-r)>i*.1)return!1}return t_(n,t,r,e,i,2)}function Jd(n,t){let e=$M(n,t).map((i,s)=>{let r=Ki[i.kind],[o,a,l]=r.half,c=n.P.at(i.x,i.z);return Object.assign(n.P.box(i.x,c,i.z,o,a,l,i.yaw,{mass:r.mass,fric:.7,bounce:.05}),{ride:i.kind,K:r,paint:s,spin:0,steer:0})});if(e.length){n.props=n.P.props.filter(i=>!i.ride),n.lamps=[...n.lamps||[]];for(let i of e)n.lamps.push(i.lamp=[9e4,0,9e4])}return n.vehicles=e,e}function zu(n){let t=n.b;if(n.ride)return null;let e=null,i=9;for(let s of n.w.vehicles||[]){let r=Math.hypot(s.c[0]-t.x,s.c[2]-t.z),o=s.c[1]-t.y-s.K.half[1];r<s.K.reach&&Math.abs(o)<1&&r<i&&n.w.P.basis(s)[1][1]>.5&&(i=r,e=s)}return e}var Kd=(n,t,e)=>{let[i,s,r]=t.K.half,o=t.K.clear||0,a=t.body.collider(0);a.setShape(new n.R.Cuboid(i,s-(e?o/2:0),r)),a.setTranslationWrtParent({x:0,y:e?o/2:0,z:0})};function n_(n,t){let e=n.space,i=n.b,s=t.K,r=e.R;if(n.ride||i.air)return!1;let o=e.mass?e.mass():ZM[i.mode],a=n.ride={o:t,K:s,man:o,t:0,from:[i.x,i.y,i.z],stuck:0,back:0,off:!1,wet:0,ground:0,safe:null,safeT:0};e.me.setEnabled(!1),Kd(e,t,!0),t.body.enableCcd(!0),t.body.setAdditionalSolverIterations(4);let l=s.deck!=null?s.deck+.25:s.seat[1]+.05,c=s.deck!=null?1.5:.85,h=.24;return a.rider=e.W.createCollider(r.ColliderDesc.capsule(c/2-h,h).setTranslation(0,l+c/2,s.deck!=null?0:s.seat[2]).setMass(0).setFriction(.1).setRestitution(0).setCollisionGroups(2<<16|3),t.body),t.body.setAdditionalMassProperties(o,{x:0,y:s.deck!=null?.35:.1,z:0},{x:o*.2,y:o*.08,z:o*.2},{x:0,y:0,z:0,w:1},!0),t.body.setLinvel({x:i.vx,y:0,z:i.vz},!0),e.seat=t,e.on=null,e.drive=f=>o_(n,a,f),i.ride=null,!0}function i_(n,t,e){let i=n.space,s=n.w,[r,,o,a]=s.P.basis(t),l=Ji([o[0],0,o[2]]),c=[l[2],0,-l[0]],[h,f,u]=e.half,p=a[1]-f-(n.ride.wet||e.hover?.5:0),g=e.on==="bike"?.5:.36,b=new i.R.Capsule(.35,g-.02),y={x:0,y:0,z:0,w:1};for(let[d,x]of[[c,h+g+.12],[c,-h-g-.12],[l,-u-g-.12],[l,u+g+.12]])for(let E of[0,.7,-.7]){let w=d===c?l:c,A=a[0]+d[0]*x+w[0]*E,v=a[2]+d[2]*x+w[2]*E,m=s.P.floor(A,v,p+.3,.42);if(Math.abs(m-p)>.75||s.water!=null&&m<s.water+.05)continue;let T={x:A,y:m+.45+.35+g,z:v},I=R=>R.parent()!==t.body;if(i.W.intersectionWithShape(T,y,b,void 0,void 0,void 0,i.me,I))continue;let U={x:a[0],y:a[1]+.6,z:a[2]},X={x:T.x-U.x,y:T.y-U.y,z:T.z-U.z};if(!i.W.castRay(new i.R.Ray(U,X),1,!0,void 0,void 0,void 0,i.me,I))return[A,m,v]}return null}function s_(n,t){let e=n.ride,i=n.space,s=n.b;if(!e)return!1;let{o:r,K:o}=e,a=i_(n,r,o);if(!a){if(!t)return!1;a=[r.c[0],r.c[1]+o.half[1]+.05,r.c[2]]}return i.W.removeCollider(e.rider,!0),r.body.setAdditionalMass(0,!0),Kd(i,r,!1),r.lamp&&(r.lamp[0]=r.lamp[2]=9e4),r.steer=0,i.drive=null,i.seat=null,n.ride=null,s.ride=null,s.bank=s.tilt=s.slope=0,i.me.setEnabled(!0),[s.x,s.y,s.z]=a,i.move(s,!0),s.vx=s.vy=s.vz=s.v=0,s.yaw=Nu(n,r),s.air=!1,s.safe=[...a],s.next=null,!0}var Nu=(n,t)=>{let e=n.w.P.basis(t)[2];return Math.atan2(e[0],e[2])},r_={x:0,y:-1,z:0};function o_(n,t,e){let{o:i,K:s}=t,r=n.space,o=n.w,a=i.body,l=di(a.translation()),c=Object.values(a.rotation()),[h,f,u]=o.P.basis({rot:c,c:l}),p=di(a.linvel()),g=di(a.angvel()),b=a.mass(),y=o.P.g;a.wakeUp();let d=s.wheels.length,x=s.half[1],E=-x+(s.clear||0),w=s.clear+s.rest,A=y/s.sag/d,v=2*.55*Math.sqrt(y/s.sag)/d,m=s.grip,T=i.steer,I=0,U=0,X=[0,0,0],R=[];for(let[S,B]of s.wheels){let C=[0,1,2].map(K=>l[K]+h[K]*S+f[K]*E+u[K]*B),P=.3,G=r.W.castRayAndGetNormal(new r.R.Ray({x:C[0],y:C[1]+P,z:C[2]},r_),P+w+.5,!0,void 0,void 0,void 0,r.me,K=>K.parent()!==a),j=G?C[1]+P-G.timeOfImpact:-1e3,$=G?di(G.normal):[0,1,0];$[1]<.4&&($=[0,1,0]),s.hover&&o.water!=null&&j<o.water&&(j=o.water,$=[0,1,0],U++);let q=w-(C[1]-j);if(q<=0)continue;let tt=di(a.velocityAtPoint(On(C))),J=kn(A*Math.min(q,w+.1)-v*fi(tt,$),0,3.5*y/d)*b;a.applyImpulseAtPoint(On($.map(K=>K*J*e)),On(C),!0),I+=J;for(let K=0;K<3;K++)X[K]+=$[K]*J;R.push([B,J,$,tt,C])}t.ground=R.length/d,t.wet=U;let L=I>0?Ji(X):[0,1,0],O=Ji(jd(u,L,-fi(u,L))),_=fi(p,O);if(I>0){let S=kn((t.want-_)*4+y*O[1],-(t.stop?s.brake:t.want<.1?1.6:s.brake),t.want<0?s.brake:s.acc),B=kn(S*b,-I*.9,I*.9),C=O.map(P=>P*B*e);a.applyImpulse(On(C),!0),t.push=B}if(s.hover){let S=Ji(Ho(L,O)),B=fi(p,S),C=m*y*e*t.ground;a.applyImpulse(On(S.map(G=>G*kn(-B*e*3,-C,C)*b)),!0);let P=1-Math.exp(-e*4);a.setAngvel(On([0,1,2].map(G=>g[G]*(1-e*1.5)+f[G]*(t.turn-fi(g,f))*P)),!0),a.setAngvel(On(di(a.angvel()).map(G=>kn(G,-4,4))),!0);return}for(let[S,B,C,,P]of R){let G=S>0?T:0,j=Ji([0,1,2].map(at=>u[at]*Math.cos(G)+h[at]*Math.sin(G))),$=Ji(Ho(C,j)),q=[P[0],l[1]-.12,P[2]],tt=di(a.velocityAtPoint(On(q))),J=fi(tt,$),K=B*m*e,it=kn(-J*b/d*.35,-K,K);a.applyImpulseAtPoint(On($.map(at=>at*it)),On(q),!0)}let D=di(a.angvel()),z=I>0?kn(Math.atan(_*fi(D,L)/y),-.6,.6):0,V=Ji(Ho([0,1,0],u)),W=Ji(Ho(u,V)),N=[0,1,2].map(S=>W[S]*Math.cos(z)+V[S]*Math.sin(z)),H=fi(Ho(f,N),u),k=fi(D,u),F=(H*90-k*17)*e,M=I>0?0:(-fi(D,h)*3+u[1]*6)*e;a.setAngvel(On([0,1,2].map(S=>D[S]+u[S]*F+h[S]*M)),!0),i.spin+=_*e/.22}function Zd(n,t,e){let i=n.ride,{o:s,K:r}=i,o=n.b,a=n.space,l=n.w,c=(L,O)=>n.ev.push({type:L,v:O});i.t+=e;let h=Math.min(1,Math.hypot(t.x,t.z)),f=Nu(n,s),u=di(s.body.linvel()),p=Math.hypot(u[0],u[2]);if(i.off&&(i.offT+=e,p<1.2||i.offT>6)){let L=s_(n);if(c(L?"off":"noexit",s),L)return;i.off=!1}let g=i.off?0:h;i.stop=i.off||t.hold;{let L=u[0]*Math.sin(f)+u[2]*Math.cos(f),O=g>.1?KM(Math.atan2(t.x,t.z)-f):0;i.want=0,i.turn=0;let _=0;if(g>.1&&!i.stop){i.stuck=i.back<=0&&Math.abs(L)<.35?i.stuck+e:0,i.stuck>.7&&(i.back=1.1,i.stuck=0),i.back-=e;let D=!r.hover&&(i.back>0||Math.abs(O)>2.3&&L<1.5),z=Math.min(.62,Math.atan(r.base*l.P.g*.55/Math.max(1,L*L)));_=kn(O*1.1,-z,z)*(D?-1:1),i.turn=kn(O*2.2,-1.3,1.3),i.want=D?-1.6:g*r.top*(Math.abs(O)>.9?.45:1),r.hover&&Math.abs(O)>1.6&&(i.want=0)}else i.back=i.stuck=0;s.steer+=kn(_-s.steer,-3.2*e,3.2*e)}let b={x:o.x,y:o.y,z:o.z},y=a.go(o,{x:0,y:0,z:0,acc:0,air:0,soft:1},e);y.hit>1.2&&c("bump",y.hit);let d={x:s.c[0],y:s.c[1],z:s.c[2]};if(l.bound(d),Math.hypot(d.x-s.c[0],d.y-s.c[1],d.z-s.c[2])>1e-4){let L=Ji([d.x-s.c[0],d.y-s.c[1],d.z-s.c[2]]),O=di(s.body.linvel()),_=Math.min(0,fi(O,L));s.body.setTranslation(d,!0),s.body.setLinvel(On(jd(O,L,-_)),!0),s.c=[d.x,d.y,d.z]}let[x,E,w,A]=l.P.basis(s);if(i.ground===1&&E[1]>.8&&!i.wet&&(i.safeT+=e)>.5&&(i.safeT=0,i.safe=i.next||i.safe,i.next=[...A,f]),i.tip=E[1]<.35?(i.tip||0)+e:0,!r.hover&&l.water!=null&&A[1]-r.half[1]<l.water-.35||A[1]<-60||i.tip>1.2){let L=i.safe||i.next||[s.home.c[0],s.home.c[1],s.home.c[2],f];c("splash",{x:A[0],y:l.water,z:A[2]}),s.body.setTranslation({x:L[0],y:L[1]+.1,z:L[2]},!0),s.body.setRotation({x:0,y:Math.sin(L[3]/2),z:0,w:Math.cos(L[3]/2)},!0),s.body.setLinvel({x:0,y:0,z:0},!0),s.body.setAngvel({x:0,y:0,z:0},!0),i.next=null,i.tip=0}let v=L=>[0,1,2].map(O=>A[O]+x[O]*L[0]+E[O]*L[1]+w[O]*L[2]),m=r.half[1],T=kn(i.t/.35,0,1),I=T*T*(3-2*T),U=v([0,r.deck!=null?r.deck:-m,0]),X=U.map((L,O)=>i.from[O]+(L-i.from[O])*I),R=di(s.body.linvel());if([o.x,o.y,o.z]=X,[o.vx,o.vy,o.vz]=r.deck!=null?[0,0,0]:R,o.yaw=Nu(n,s),o.go=Math.hypot(...R),o.v=r.deck!=null?0:Math.hypot(R[0],R[2]),o.air=!1,o.coast=!0,o.dash=!1,o.acc=0,o.slope=w[1],o.pitch=Math.asin(kn(w[1],-1,1)),o.tilt=o.pitch,o.bank=Math.asin(kn(-x[1],-1,1)),a.me.setTranslation(On(X),!1),o.ride={kind:s.ride,k:I,up:E,x,z:w,seat:r.seat?v(r.seat):null,hands:r.hands?{L:v(Qd(r,r.hands,s.steer,1)),R:v(Qd(r,r.hands,s.steer,-1))}:null},s.lamp&&!l.pal.day){let L=v([0,.2,2.6]);s.lamp[0]=L[0],s.lamp[1]=L[1],s.lamp[2]=L[2]}}var Xs={scooter:.42},Qd=(n,t,e,i)=>{let s=Math.cos(e),r=Math.sin(e),o=t[2]-Xs.scooter;return[t[0]*i*s+o*r,t[1],Xs.scooter-t[0]*i*r+o*s]};function $d(n){if(n.ride)return n.ride.off=!n.ride.off,n.ride.offT=0,n.ride.off?"stopping":"stay";let t=zu(n);return!t||!n_(n,t)?null:(n.ev.push({type:"ride",v:t}),"on")}var Hr=Math.PI*2,Go=ke("#23262d"),Ms=ke("#8b929c"),tp=ke("#d9dee4"),a_=ke("#ff4a3a"),c_=ke("#fff0c4"),ep={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(ke),ferry:["#b98f5e","#8d9a76","#a5838c"].map(ke)},np=(n,t)=>n.map(e=>e*t);function Hn(n,t,e,i=10,s=.6,r){n.fc=e,n.glow=!!r;let o=t.map(a=>Array.from({length:i},(l,c)=>{let h=(c+.5)/i*Hr,f=Math.cos(h),u=Math.sin(h),p=Math.sign(f)*Math.abs(f)**s*a.a,g=Math.sign(u)*Math.abs(u)**s*a.b,b=a.u||[1,0,0],y=a.v||[0,1,0];return a.at.map((d,x)=>d+b[x]*p+y[x]*g)}));for(let a=0;a<o.length-1;a++)for(let l=0;l<i;l++)n.quad(o[a][l],o[a][(l+1)%i],o[a+1][(l+1)%i],o[a+1][l]);for(let[a,l]of[[o[0],t[0]],[o[o.length-1],t[t.length-1]]])for(let c=0;c<i;c++)n.tri(l.at,a[c],a[(c+1)%i]);return n.glow=!1,n}function Zn(n,t,e,i,s,r=6,o){let a=e.map((b,y)=>b-t[y]),l=Math.hypot(...a)||1,c=a.map(b=>b/l),h=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]],u=Math.hypot(...f),p=f.map(b=>b/u),g=[c[1]*p[2]-c[2]*p[1],c[2]*p[0]-c[0]*p[2],c[0]*p[1]-c[1]*p[0]];return Hn(n,[{at:t,a:i,b:i,u:p,v:g},{at:e,a:i,b:i,u:p,v:g}],s,r,1,o)}function Fu(n,t,e,i,s,r=18,o){n.fc=s,n.glow=!!o;let a=(c,h,f)=>{let u=c/r*Hr;return[f,Math.cos(u)*h,Math.sin(u)*h]},l=[[t,-e*.3],[t,e*.3],[t-i*.35,e*.5],[t-i,e*.42],[t-i,-e*.42],[t-i*.35,-e*.5]];for(let c=0;c<r;c++)for(let h=0;h<6;h++){let[f,u]=l[h],[p,g]=l[(h+1)%6];n.quad(a(c,f,u),a(c,p,g),a(c+1,p,g),a(c+1,f,u))}return n.glow=!1,n}var l_={scooter(n){let t=new Oe,e=new Oe,i=new Oe,s=Ki.scooter.half[1],r=h=>h-s,o=np(n,.62);Hn(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],Go,10,.5);let a=[0,.3,.95];Hn(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:a},{at:[0,r(.45),.37],a:.2,b:.05,v:a},{at:[0,r(.7),.31],a:.19,b:.055,v:a},{at:[0,r(.86),.26],a:.1,b:.045,v:a}],n,12,.55),Hn(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],n,12,.6),Hn(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],ke("#4a3a33"),12,.6);for(let h of[1,-1])Zn(t,[h*.075,r(.3),-.3],[h*.075,r(.22),-.6],.028,Ms);Hn(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],a_,8,.6,!0);for(let h of[1,-1])Zn(t,[h*.09,r(.72),-.6],[h*.09,r(.74),-.88],.012,Ms,5);Zn(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,Ms,5),Zn(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,Ms,5);let l=h=>h-Xs.scooter;Zn(e,[0,r(.86),l(.25)],[0,r(.99),l(.21)],.045,o,8);for(let h of[1,-1])Zn(e,[0,r(.985),l(.21)],[h*.18,r(.985),l(.19)],.017,Ms),Zn(e,[h*.18,r(.985),l(.19)],[h*.31,r(.965),l(.155)],.02,Go),Zn(e,[h*.2,r(.99),l(.2)],[h*.25,r(1.13),l(.23)],.007,Ms,5),Hn(e,[{at:[h*.26,r(1.17),l(.24)],a:.055,b:.036},{at:[h*.26,r(1.17),l(.215)],a:.055,b:.036}],Go,8,.8),Zn(e,[h*.075,r(.22),.64-Xs.scooter],[h*.07,r(.5),l(.48)],.022,Ms);Hn(e,[{at:[0,r(.93),l(.2)],a:.1,b:.06},{at:[0,r(.95),l(.3)],a:.1,b:.065},{at:[0,r(.94),l(.345)],a:.075,b:.05}],n,10,.75),Hn(e,[{at:[0,r(.94),l(.34)],a:.062,b:.042},{at:[0,r(.94),l(.362)],a:.05,b:.034}],c_,10,.9,!0),e.fc=n;let c=(h,f,u)=>[u,r(.22)+Math.cos(h)*f,l(.64)+Math.sin(h)*f];for(let h=0;h<7;h++){let f=-1.35+h*.3,u=f+.3;e.quad(c(f,.255,-.07),c(f,.255,.07),c(u,.255,.07),c(u,.255,-.07));for(let p of[1,-1])e.quad(c(f,.255,p*.07),c(f,.2,p*.075),c(u,.2,p*.075),c(u,.255,p*.07))}Fu(i,.22,.1,.07,Go),Fu(i,.15,.06,.02,tp,14);for(let h=0;h<5;h++){let f=h/5*Hr;Zn(i,[0,0,0],[0,Math.cos(f)*.14,Math.sin(f)*.14],.016,tp,5)}return Zn(i,[-.075,0,0],[.075,0,0],.03,Ms,8),{body:t,front:e,hub:[0,0,Xs.scooter],turn:i,wheels:[[0,.22-s,.64-Xs.scooter,1],[0,.22-s,-.6,0]]}},ferry(n){let t=new Oe,e=new Oe,[i,s,r]=Ki.ferry.half,o=ke("#7fe6c8"),a=ke("#a9b0ad"),l=[0,0,1];Hn(t,[{at:[0,-s,0],a:i*.72,b:r*.78,v:l},{at:[0,-s*.2,0],a:i,b:r,v:l},{at:[0,s*.7,0],a:i,b:r,v:l}],a,20,.4);for(let c=0;c<9;c++){let h=(c-4)*.232,f=np(n,c%3===0?.86:c%3===1?1:.94),u=r*(Math.abs(c-4)===4?.8:.93);t.fc=f,t.box(h,s*.7,0,.222,s*.3+.004,u*2,0)}for(let c of[1,-1]){for(let h of[1,-1]){let f=[c*(i-.1),s,h*(r-.32)];Hn(t,[{at:f,a:.07,b:.07,v:l},{at:[f[0],s+.34,f[2]],a:.05,b:.05,v:l}],a,6,1),Hn(t,[{at:[f[0],s+.36,f[2]],a:.015,b:.015,v:l},{at:[f[0],s+.45,f[2]],a:.055,b:.055,v:l},{at:[f[0],s+.58,f[2]],a:.008,b:.008,v:l}],o,6,1,!0)}Zn(t,[c*(i-.1),s+.27,r-.32],[c*(i-.1),s+.27,-r+.32],.018,ke("#8a6f52"))}Fu(e,.62,.05,.09,o,24,!0);for(let c=0;c<6;c++){let h=c/6*Hr;Hn(e,[{at:[0,Math.cos(h)*.42,Math.sin(h)*.42],a:.02,b:.05},{at:[0,Math.cos(h)*.52,Math.sin(h)*.52],a:.02,b:.05}],o,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function h_(n){let t=new Oe,e=14,i=6,s=(r,o,a)=>{let l=r/e*Hr,c=o/i*1.95;return[Math.sin(l)*Math.sin(c)*.15*a,Math.cos(c)*.148*a,Math.cos(l)*Math.sin(c)*(Math.cos(l)<0?.178:.162)*a]};for(let r=0;r<e;r++)for(let o=0;o<i;o++){let a=(r+.5)/e*Hr,l=Math.cos(a)>.35;l&&o>=4||(t.fc=o===3&&l?Go:n,t.quad(s(r,o,1),s(r+1,o,1),s(r+1,o+1,1),s(r,o+1,1)))}return t}function ip(n){let t=new qe,e=n.w.vehicles||[],i=new Ae,s=new Map,r=new rt,o=new rt,a=new rt,l=h=>{let f=h.mesh({cull:!0});return f.lines.visible=h.a.length>0,f.children[0].geometry.computeBoundingSphere(),f.children[0].geometry.boundingSphere.radius*=1.3,f},c=e.map(h=>{let f=ep[h.ride][h.paint%ep[h.ride].length],u=l_[h.ride](f),p=new qe,g=new qe,b=[];p.matrixAutoUpdate=!1,p.add(l(u.body)),u.front&&(g.add(l(u.front)),g.position.set(...u.hub),p.add(g));let y=l(u.turn);return u.wheels.forEach(([d,x,E,w],A)=>{let v=A?y.clone():y;v.position.set(d,x,E),v.rotation.order="YZX",u.flat&&(v.rotation.z=Math.PI/2),(w?g:p).add(v),b.push(v)}),t.add(p),{o:h,m:u,g:p,front:g,spins:b,col:f,turn:0}});return{root:t,items:c,tick(h,f,u,p){for(let w of c){let{o:A,g:v,m}=w,T=n.ride&&n.ride.o===A;if(v.visible=Math.abs(A.c[0]-p.position.x)+Math.abs(A.c[2]-p.position.z)<170,!v.visible)continue;let[I,U,X,R]=n.w.P.basis(A);v.matrix.set(I[0],U[0],X[0],R[0],I[1],U[1],X[1],R[1],I[2],U[2],X[2],R[2],0,0,0,1),v.matrixWorldNeedsUpdate=!0,w.front.rotation.y=A.steer,w.turn+=f*(m.flat?T?1.6:.25:0);for(let L of w.spins)L.rotation.x=m.flat?w.turn:A.spin}let g=n.ride&&n.ride.o.ride==="scooter"&&u;for(let w of s.values())w.visible=!1;if(!g)return;let b=n.ride.o.paint;if(!s.has(b)){let w=l(h_(c.find(A=>A.o===n.ride.o).col));w.matrixAutoUpdate=!1,s.set(b,w),t.add(w)}let y=s.get(b);o.copy(u.bone("head")),a.copy(u.bone("neck")),r.copy(o).sub(a).normalize();let d=n.b.yaw,x=new rt(Math.sin(d),0,Math.cos(d));x.addScaledVector(r,-x.dot(r)).normalize();let E=new rt().crossVectors(r,x);y.matrix.makeBasis(E,r,x).setPosition(o.x+r.x*.1-x.x*.004,o.y+r.y*.1,o.z+r.z*.1-x.z*.004),y.matrixWorldNeedsUpdate=!0,y.visible=n.ride.t>.25},dispose(){t.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),t.removeFromParent()}}}function sp(n){let t=new al({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new fo,i=new yn(55,1,.08,900);t.autoClear=!0,i.layers.enable(1);let s=42,r=2048,o=new _n(r,r,{depthTexture:new ai(r,r,Fn)}),a=new Cr(-s,s,s,-s,1,260),l=new rt,c=new rt,h=new rt,f=new rt(0,1,0),u=Le.uLamp.value,p={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},g=_=>Object.assign({},p[_.mode==="swim"?"sea":_.pal.day?"day":"night"],_.pal.light);function b(_){Le.uSun.value.set(..._.sun).normalize(),Le.uSunC.value.set(..._.c),Le.uSkyC.value.set(..._.sky),Le.uGndC.value.set(..._.gnd)}function y(_){let D=Le.uSun.value,z=s*2/r;c.crossVectors(f,D).normalize(),h.crossVectors(D,c),l.set(_.x,_.y,_.z);let V=Math.round(l.dot(c)/z)*z,W=Math.round(l.dot(h)/z)*z,N=l.dot(D);l.set(0,0,0).addScaledVector(c,V).addScaledVector(h,W).addScaledVector(D,N),a.position.copy(l).addScaledVector(D,130),a.up.set(0,1,0),a.lookAt(l),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Le.uShOn.value=0,Le.uSh.value=Id,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Le.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Le.uSh.value=o.depthTexture,Le.uShOn.value=1}function d(_,D){let z=(_.lamps||[]).map(V=>[Math.hypot(V[0]-D.x,V[2]-D.z),V]).sort((V,W)=>V[0]-W[0]);for(let V=0;V<6;V++){let W=z[V];W?u[V].set(...W[1],1.1*Math.min(1,Math.max(0,(70-W[0])/15))):u[V].set(0,-999,0,0)}}let x=null,E=null,w=null,A=null,v=null,m=null,T=1.5;function I(_){w&&w.dispose(),w=Vd(_.w),e.add(w.root),x&&x.dispose(),x=ip(_),e.add(x.root),E&&E.dispose(),E=qd(_),e.add(E.root),A=_.w.pal,b(g(_.w)),m&&R(null),v&&U(v,A)}let U=(_,D)=>{_.look.uInk.value.setRGB(...D.hero),_.look.uBg.value.setRGB(...D.bg),_.look.uFace?_.look.uFace.value=.32:_.look.uTint.value=D.day?.25:1,_.bikeMat.color.setRGB(...D.lamp,on)};function X(_){v&&e.remove(v.root),v=_,e.add(_.root),A&&U(_,A)}function R(_){m&&e.remove(m.root),m=_,_&&(e.add(_.root),U(_,A))}function L(_,D,z,V){w.tick(z,V,i,D.lit,!1,_.space.time),x.tick(z,V,v,i),E.tick(i),Ge||(d(_.w,_.b),y(_.b)),t.render(e,i)}return{gl:t,cam:i,world:I,base:g,light:b,meet:R,setHero:X,draw:L,size:(_,D,z)=>{T=Math.min(z,window.devicePixelRatio||1),t.setPixelRatio(T),t.setSize(_,D,!1),i.aspect=_/D,Le.uRes.value.set(_/2,D/2),Le.uPx.value=.62}}}var Uu=(n,t,e)=>Math.max(t,Math.min(e,n)),Ou=n=>Math.atan2(Math.sin(n),Math.cos(n)),Vo=(n,t)=>1-Math.exp(-n/t),ku=(n,t,e)=>n+(t-n)*e,u_={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},xl=.17;function rp(){let n={mid:null,yaw:0,pitch:xl,free:0,k:1,y:0,far:4};return n.reset=t=>{n.yaw=t.yaw,n.pitch=xl,n.free=0,n.k=1,n.y=t.y},n.look=(t,e)=>{n.yaw=Ou(n.yaw+t),n.pitch=Uu(n.pitch+e,-1,1.15),n.free=2.2},n.steer=(t,e)=>{let i=Math.sin(n.yaw),s=Math.cos(n.yaw);if(e!=="swim")return{x:i*t.y-s*t.x,y:0,z:s*t.y+i*t.x,hold:t.hold};let r=n.pitch-xl,o=Math.cos(r),a=[i*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+i*t.x],l=Math.hypot(...a);return l>1&&(a=a.map(c=>c/l)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},n.step=(t,e,i)=>{n.free-=i,Math.hypot(e.x,e.y)>.1&&n.free<=0&&(n.yaw=Ou(n.yaw+Uu(Ou(t.yaw-n.yaw),-1.4,1.4)*Vo(i,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(n.pitch+=(xl-n.pitch)*Vo(i,1.6))),n.y=t.air||t.mode==="swim"?ku(n.y,t.y,Vo(i,.08)):ku(n.y,t.y,Vo(i,.12))},n.place=(t,e,i,s,r)=>{let o=e.b,a=t.aspect<1,l=o.ride&&e.ride?e.ride.K.far:u_[o.mode],c=Uu((o.v-6)/10,0,1),h=n.yaw,f=n.pitch,u=(a?l[1]:l[0])+c*1.2;s&&(h=o.yaw+2.5+Math.sin(r*.13)*.35,f=.06,u=a?5.6:5),n.mid&&!s&&(u=a?4.5:3.1);let p=n.mid&&!s?[n.mid.x,n.mid.y+(a?1:1.12),n.mid.z]:[o.x,n.y+l[2],o.z],g=Math.cos(f),b=[p[0]-Math.sin(h)*g*u,p[1]+.3+Math.sin(f)*u,p[2]-Math.cos(h)*g*u],y=Math.min(e.w.P.clear(p,b),e.space.sight(p,b));n.k=Math.min(y,n.k+(y-n.k)*Vo(i,.35));let d=p.map((E,w)=>ku(E,b[w],n.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let x=[p[0]+Math.sin(h)*1.6,p[1]+.1,p[2]+Math.cos(h)*1.6];s&&(x=a?[p[0],p[1]-1.35,p[2]]:[p[0]+Math.cos(h)*1.55,p[1]-.1,p[2]-Math.sin(h)*1.55]),t.lookAt(...x),t.fov=(a?62:n.mid&&!s?46:52)+c*8,t.updateProjectionMatrix()},n}var op={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function ap(n){let t={},e={x:0,y:0},i=new Map,s=null,r=0,o=h=>{i.delete(h.pointerId),s===h.pointerId&&(s=null,e.x=e.y=0,n.stick.hidden=!0)},a=n.canvas,l=n.stick.firstElementChild;a.addEventListener("pointerdown",h=>{if(n.on()){try{a.setPointerCapture(h.pointerId)}catch{}i.set(h.pointerId,[h.clientX,h.clientY]),h.pointerType!=="mouse"&&s===null&&h.clientX<innerWidth/2&&(s=h.pointerId,e.o=[h.clientX,h.clientY],n.stick.style.left=h.clientX+"px",n.stick.style.top=h.clientY+"px",l.style.transform="",n.stick.hidden=!1)}}),a.addEventListener("pointermove",h=>{let f=i.get(h.pointerId);if(f){if(h.pointerId===s){let u=(h.clientX-e.o[0])/52,p=(h.clientY-e.o[1])/52,g=Math.hypot(u,p);g>1&&(u/=g,p/=g),e.x=u,e.y=-p,l.style.transform=`translate(${u*40}px,${p*40}px)`}else{let u=3.4/Math.min(innerWidth,800);n.look(-(h.clientX-f[0])*u,(h.clientY-f[1])*u*.7)}i.set(h.pointerId,[h.clientX,h.clientY])}});for(let h of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(h,o);for(let[h,f]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])n.button.addEventListener(h,u=>{r=f,u.preventDefault()});n.button.addEventListener("contextmenu",h=>h.preventDefault());for(let h of["touchstart","touchmove"])a.addEventListener(h,f=>{n.on()&&f.preventDefault()},{passive:!1});addEventListener("keydown",h=>{if(!n.on()||h.ctrlKey||h.metaKey||h.altKey)return;let f=op[h.code];!f||f==="act"&&h.target.closest&&h.target.closest("button")||(t[f]=1,h.preventDefault())}),addEventListener("keyup",h=>{let f=op[h.code];f&&(t[f]=0)});let c=()=>{for(let h in t)t[h]=0;r=0;for(let h of[...i.keys()])o({pointerId:h})};return addEventListener("blur",c),document.addEventListener("visibilitychange",c),{calm:c,key:t,st:e,read(){let h=e.x+(t.d?1:0)-(t.a?1:0),f=e.y+(t.w?1:0)-(t.s?1:0),u=Math.hypot(h,f);u>1&&(h/=u,f/=u,u=1),u<.12&&(h=f=0);let p=t.slow?.3:1;return{x:h*p,y:f*p,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var y3=qn(yl()),M3=qn(cp()),_3=qn(lp()),w3=qn(hp()),b3=qn(up()),A3=qn(fp()),S3=qn(dp());var Tl=n=>new rt(n[0],n[1],n[2]),Gn=(n,t,e,i)=>{let s=(r,o)=>{let a=r.clone().normalize(),l=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Ae().makeBasis(a,l,new rt().crossVectors(a,l))};return new Sn().setFromRotationMatrix(s(Tl(e),Tl(i)).multiply(s(Tl(n),Tl(t)).transpose()))};function pp(n){let t=n.humanoid,e=x=>t.getNormalizedBoneNode(x),i=x=>t.getRawBoneNode(x),s=x=>x.getWorldPosition(new rt);n.scene.updateMatrixWorld(!0);let r={};for(let x of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[x]=s(i(x));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),l={},c=(x,E,w)=>{l[x]=E;let A=e(x);A&&A.quaternion.copy(w?l[w].clone().invert().multiply(E):E)},h=[1,0,0],f=[0,1,0],u=[0,0,1],p=x=>x.map(E=>-E),g=(x,E,w)=>x.map((A,v)=>A+(E[v]-A)*w),b=(x,E)=>x.map((w,A)=>w-E[A]),y=(x,E)=>[x[1]*E[2]-x[2]*E[1],x[2]*E[0]-x[0]*E[2],x[0]*E[1]-x[1]*E[0]];function d(x,E){c("hips",Gn(f,h,x.up,x.left)),c("spine",Gn(f,h,g(x.up,x.cu,.4),g(x.left,x.cl,.35)),"hips"),c("chest",Gn(f,h,g(x.up,x.cu,.8),g(x.left,x.cl,.7)),"spine"),c("upperChest",Gn(f,h,x.cu,x.cl),"chest");let w=y(x.hu,x.hf);c("neck",Gn(f,h,g(x.cu,x.hu,.5),g(x.cl,w,.5)),"upperChest"),c("head",Gn(f,h,x.hu,w),"neck");for(let[v,m,T]of[["left","L",1],["right","R",-1]]){let I=b(x["kn"+m],x["hi"+m]),U=b(x["an"+m],x["kn"+m]),X=x.left,R=p(f);c(v+"UpperLeg",Gn(R,h,I,X),"hips"),c(v+"LowerLeg",Gn(R,h,U,X),v+"UpperLeg"),c(v+"Foot",Gn(u,f,x["fw"+m],p(x["so"+m])),v+"LowerLeg"),c(v+"Toes",Gn(u,f,x["tw"+m],g(p(x["so"+m]),f,.2)),v+"Foot");let L=b(x["el"+m],x["sh"+m]),O=x["fd"+m],_=[T,0,0],D=[0,-T,0],z=y(L,O);Math.hypot(...z)<.04&&(z=y(L,x.cf));let V=Math.max(0,L[1]/.25+.2)*.45,W=b(x["sh"+m],x.che),N=W[0]*x.cf[0]+W[1]*x.cf[1]+W[2]*x.cf[2],H=g(g(x.cl.map(B=>B*T),x.cu,V-.06+(E.br||0)*.1),x.cf,N*3.2);c(v+"Shoulder",Gn(_,u,H,x.cf),"upperChest"),c(v+"UpperArm",Gn(_,D,L,z),v+"Shoulder"),c(v+"LowerArm",Gn(_,D,O,z),v+"UpperArm"),c(v+"Hand",l[v+"LowerArm"].clone(),v+"LowerArm");let k=E.open?.12:1;for(let B of["Index","Middle","Ring","Little"])for(let[C,P]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let G=e(v+B+C);G&&G.rotation.set(0,0,-T*P*k)}let F=e(v+"ThumbMetacarpal"),M=e(v+"ThumbProximal"),S=e(v+"ThumbDistal");F&&F.rotation.set(0,T*.35*k,-T*.25*k),M&&M.rotation.set(0,T*.55*k,0),S&&S.rotation.set(0,T*.6*k,0)}let A=((x.hiL[1]+x.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+x.pel[0]*o,a.y+A-r.leftUpperLeg.y,a.z+x.pel[2]*o)}return{N:e,RAW:i,wp:s,rest:r,legS:o,pose:d}}var mp=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};var f_=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],d_=n=>n<.515?-.032+.025*(n-.101)/.414:-.007+.007*(n-.515)/.353,p_=(n,t)=>{let e=0;for(let[i,s,r,o,a,l]of f_){let c=Math.abs(t-i);c>180&&(c=360-c),e+=l*Math.exp(-Math.pow(c/s,2)-Math.pow((n-r)/(n>r?o:a),2))}return e};var gp=(n,t,e)=>{if(t<.1||t>.63)return 0;let i=p_(t,Math.atan2(Math.abs(n)-.077,e-d_(t))*180/Math.PI);return Math.max(-1,Math.min(1,(i-3)/(i>3?9:11)))*mp(.16,.26,t)*(1-mp(.56,.63,t))};var Hu=Math.PI/2,pi=(n,t,e)=>Math.max(t,Math.min(e,n)),Ws=(n,t,e)=>(e=pi((e-n)/(t-n),0,1),e*e*(3-2*e)),Cl=(n,t)=>Math.exp(-n*n/(2*t*t)),Zi=(n,t,e,i,s=1.4,r=0)=>(o,a)=>{let l=o-n[0],c=a-n[1],h=Math.hypot(l,c)||1e-9,f=t[0]-n[0],u=t[1]-n[1],p=Math.hypot(f,u),g=Math.acos(pi((l*f+c*u)/(h*p),-1,1))*57.3;if(g>=i||h>=p*s)return[0,0,0];let b=Math.cos(g/i*Hu)**2,y=b*(h<p?Math.sin(h/p*Hu)**1.5:Math.cos((h-p)/(p*(s-1))*Hu)**1.2)*e*.001;return[-l/h*y,-c/h*y,h<p?r*.001*b*Math.sin(h/p*Math.PI):0]},Tn=(n,t,e,i)=>(s,r)=>{let o=Cl(s-n[0],t)*Cl(r-n[1],e)*.001;return[i[0]*o,i[1]*o,(i[2]||0)*o]},_s=(...n)=>(t,e)=>{let i=[0,0,0];for(let s of n){let r=s(t,e);i[0]+=r[0],i[1]+=r[1],i[2]+=r[2]}return i},m_={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ts=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],El=ts.length,$i=Object.fromEntries(ts.map((n,t)=>[n,t])),Gu=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],g_=([n,t,e,i,s,r,o,a,l,c])=>{let h=Math.min(12.5,s*1e3),f=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),u=[.06,t-.016],p=[.058,r+.002];return{frontM:Zi([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:Zi([l-.004,c+.06],[l-.012,c+.002],5,34,1.35),corr:_s(Zi([.002,a-.02],[o+.01,a],5.2,42,1.55),Tn([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:_s(Zi([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),Tn([.004,t+.006],.006,.006,[0,0,.8])),palp:_s(Tn([n,t-i*.95],e*.75,i*.62,[0,2.2,0]),Tn([n,t+i*1.05],e*.8,i*.55,[0,-1.5,0])),orb:_s(Tn([n+.004,t-i-.014],.02,.0105,[-.3,3.6,1.6]),Tn([n,t-i*.95],e*.8,i*.6,[0,1.8,0]),Tn([n+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),Tn([l,c],.014,.008,[-.4,-1,0])),lev:Tn([n,t+i],e*.85,i*.55,[0,2.8,0]),zyg:_s(Zi(u,[s,r],h*.62,40,f(u),1.2),Tn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:_s(Zi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),Tn([.01,1.409],.006,.007,[1,1.6,.3])),ris:Zi(p,[s,r],h*.42,30,f([.058,r])),dep:Zi([s+.012,r-.034],[s,r],h*.36,24,1.25),depL:Zi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:_s(Tn([0,r-.02],.012,.008,[0,3.4,1]),Tn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,b)=>{let y=1-Ws(.012,.03,Math.hypot(g,(b-r)*1.6));return[-g*.3*y,-(b-r)*.18*y,1.6*.001*y*Cl(g,.012)]},mass:_s(Tn([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,b)=>{let y=(1-Ws(.01,.022,Math.abs(g)))*Cl(b-r,.007);return[0,-(b-r)*.38*y,-.4*.001*y]}),jaw:(g,b)=>{let y=Ws(r-.002,r-.03,b)*(1-Ws(.045,.07,Math.abs(g)));return[0,-6*.001*y,-1.2*.001*y]}}},x_={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function v_(n,t){let e=1-pi(n.mouth*1.6,0,1),i=Math.max(Ws(.45,.95,n.ef),n.grit*.9),s=n.tire*(1-.6*i);t.fill(0);let r=(o,a)=>{t[$i[o]]=a};return r("mass",(.15*n.ef+.85*i)*(.35+.65*e)),r("corr",i*1.15+.25*n.tire*n.ef),r("proc",i*.7),r("palp",.12*n.ef+.26*i),r("orb",Math.max(.12*i,n.joy*.95)),r("ment",.45*i*e),r("oris",.3*i*e),r("jaw",pi(n.mouth*(1.45+.35*n.tire)+n.joy*.42+n.wow*.45,0,1.2)),r("frontM",.55*s+.35*n.mouth*(1-i)+.8*n.wow),r("frontL",.35*n.joy+.9*n.wow),r("levL",.9*n.mouth*i),r("zyg",n.joy*1.1),r("lev",.6*n.wow),t}var Xo=(n,t,e,i,s)=>Math.abs(n[t*3]-e)+Math.abs(n[t*3+1]-i)+Math.abs(n[t*3+2]-s)<9;function xp(n,t,e){let i=m_[n.id],s=x_[n.id];if(!i)return null;let r=n.n,o=t.attributes.position.array,a=t.attributes.normal.array,l=t.attributes.shade.array,c=t.attributes.si.array,h=t.attributes.mb.array,f=t.attributes.ma.array,u=t.attributes.sway.array,p=[],g=[];for(let C=0;C<r;C++){if(c[C*4]!==5||u[C])continue;let P=Xo(l,C,255,210,200)?0:Xo(l,C,220,211,220)?1:Xo(l,C,255,255,255)?2:Xo(l,C,200,154,154)?3:Xo(l,C,240,232,232)?4:-1;P>=0&&(p.push(C),g.push(P))}let b=p.length;if(!b)return null;let y=(C,P)=>n.lo[P]+o[C*3+P]/65535*(n.hi[P]-n.lo[P]),d=p.map(C=>y(C,0)),x=p.map(C=>y(C,1)),E=p.map(C=>y(C,2)),w=[];for(let C=0;C<b;C++)!g[C]&&E[C]>-.02&&a[p[C]*3+2]>20&&w.push(C);let A=(C,P)=>{let G=0,j=0;for(let $ of w){let q=(d[$]-C)**2+(x[$]-P)**2+4e-6,tt=1/(q*q);G+=tt*E[$],j+=tt}return G/j},v=.004,m=g_(i),T=ts.map(()=>[]);for(let C=0;C<b;C++){let P=d[C],G=x[C],j=E[C];if(j<-.045||g[C]===4)continue;let $=Ws(-.045,-.01,j),q=null,tt=0;ts.forEach((J,K)=>{if(!(g[C]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let it of[1,-1]){let at=Ws(-.004,.004,it*P)*$;if(!at)continue;let ot=m[J](it*P,G),dt=ot[0]*it*at*Gu[K],ut=ot[1]*at*Gu[K];Math.abs(dt)+Math.abs(ut)+Math.abs(ot[2])<2e-5||(q===null&&(q=j>0?(A(P+v,G)-A(P-v,G))/(2*v):0,tt=j>0?(A(P,G+v)-A(P,G-v))/(2*v):0),T[K].push(C,it>0?0:1,dt,ut,ot[2]*at*Gu[K]+pi(q,-1.5,1.5)*dt+pi(tt,-1.5,1.5)*ut))}})}let I=T.map(C=>Float32Array.from(C)),U=new Float32Array(b*3),X=new Float32Array(b*3);p.forEach((C,P)=>{for(let G=0;G<3;G++)U[P*3+G]=h[C*3+G]/127*n.mo,X[P*3+G]=f[C*3+G]/127*n.mo});let R=new e(new Float32Array(r*3),3);R.setUsage(35048),t.setAttribute("mb",R);let L=[];{let C=p[0],P=C;for(let G of p)G>P+40&&(L.push([C*3,(P-C+1)*3]),C=G),P=G;L.push([C*3,(P-C+1)*3])}let O=new Float32Array(El),_=new Float32Array(El),D=new Float32Array(b*3),z={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(i[3]/.014)**1.5),W=ts.map(C=>(s.g[C]||1)*(C==="palp"?V:1)),N=ts.map(C=>s.r[C]||0),H=ts.map(C=>s.lr&&s.lr[C]||[1,1]),k=s.r.close||0,F=ts.map(C=>s.e&&s.e[C]||0),M=r*7%10,S=0,B=(C,P)=>{D.fill(0);let G=[0,0],j=1-S;for(let tt=0;tt<2;tt++)G[tt]=pi(k*j+C[$i.orb]*.42+C[$i.palp]*.22-C[$i.lev]*.15,-.12,1)*(1-P)+P;let $=C[$i.jaw]*.84;for(let tt=0;tt<b;tt++){let J=d[tt]>0?G[0]:G[1];for(let K=0;K<3;K++)D[tt*3+K]=U[tt*3+K]*J+X[tt*3+K]*$;g[tt]===4&&(D[tt*3+2]=-.0024-.0016*Math.max(0,J))}for(let tt=0;tt<El;tt++){let J=C[tt];if(J<.004)continue;let K=I[tt],it=Math.min(1.5,J*H[tt][0]),at=Math.min(1.5,J*H[tt][1]);for(let ot=0;ot<K.length;ot+=5){let dt=K[ot]*3,ut=K[ot+1]?at:it;D[dt]+=K[ot+2]*ut,D[dt+1]+=K[ot+3]*ut,D[dt+2]+=K[ot+4]*ut}}let q=R.array;for(let tt=0;tt<b;tt++){let J=p[tt]*3;q[J]=D[tt*3],q[J+1]=D[tt*3+1],q[J+2]=D[tt*3+2]}R.clearUpdateRanges();for(let[tt,J]of L)R.addUpdateRange(tt,J);R.needsUpdate=!0};return{now:_,count:b,names:ts,write:B,drive(C,P){for(let j in z)z[j]=pi(C[j]||0,0,1);v_(z,O),M+=P,S+=(pi(z.ef*1.3+z.joy+z.grit+z.wow,0,1)-S)*(P>0?Math.min(1,P*4):1);let G=1+.07*Math.sin(M*31)*z.ef;for(let j=0;j<El;j++){let $=pi((O[j]*W[j]+F[j]*z.ef)*1.2*(j===$i.mass||j===$i.palp?G:1)+N[j]*(1-.6*S)*(j===$i.zyg?1-z.ef:1),0,1.4),q=$>_[j];_[j]+=($-_[j])*(P>0?Math.min(1,P*(j===$i.jaw?22:q?12:4)):1)}B(_,pi(C.blink||0,0,1))}}}var Ii=["hips","spine","chest","upperChest","neck","head"];for(let n of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Ii.push(n+t);var Rl=Ii.length,ws={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let n of["left","right"]){ws[n+"Shoulder"]="upperChest",ws[n+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])ws[n+t]=n+e}function y_(n){let t={},e=new Bn;for(let s of Ii){let r=t[s]=new Bn,o=n[s],a=ws[s]?n[ws[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(ws[s]?t[ws[s]]:e).add(r)}let i=pp({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{i.pose(s,r),e.updateMatrixWorld(!0),Ii.forEach((a,l)=>{let c=t[a].matrixWorld.elements,h=n[a],f=l*12;for(let u=0;u<3;u++){let p=c[u],g=c[4+u],b=c[8+u];o[f+u*4]=p,o[f+u*4+1]=g,o[f+u*4+2]=b,o[f+u*4+3]=c[12+u]-(p*h[0]+g*h[1]+b*h[2])}})}}var Xu=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Rl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,vp=Xu+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,M_=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,yp=M_+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,__=Xu+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",w_="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",b_={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Ae},uSd:{value:null},uSdM:{value:new Ae}},A_=["haru","mio","tou"];function S_(n,t){let e=t.n,i=new Int8Array(e*4),s=n.attributes.position.array,r=n.attributes.normal.array,o=n.attributes.si.array,a=n.attributes.sw.array,l=n.attributes.sway.array,c=n.attributes.glow.array,h=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),f=(p,g,b,y)=>h(1-Math.abs(p-g)/(p<g?b:y)),u=t.joints;for(let p=0;p<e;p++){if(l[p]||c[p]>50)continue;let g=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),b=r[p*3+2]/127;["left","right"].forEach((y,d)=>{let x=Ii.indexOf(y+"UpperLeg"),E=x+1,w=0;for(let X=0;X<4;X++)(o[p*4+X]===x||o[p*4+X]===E)&&(w+=a[p*4+X]/255);if(w<.3)return;let A=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),v=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);i[p*4+3]=Math.round(A_.includes(t.id)?0:gp(A,g,v)*127);let m=u[y+"UpperLeg"][1],T=u[y+"LowerLeg"][1],I=u[y+"Foot"][1];[X=>f((m-X)/(m-T),.52,.42,.4)*h(b*.9+.45),X=>f((m-X)/(m-T),.6,.28,.34)*h(-b*.9+.35),X=>f((T-X)/(T-I),.27,.22,.42)*h(-b*.8+.5)].forEach((X,R)=>{let L=X(g)*w;L>i[p*4+1]/127&&(i[p*4]=d*4+R,i[p*4+1]=Math.round(Math.min(1,L)*127),i[p*4+2]=Math.round(Math.max(-1,Math.min(1,(X(g+.01)-X(g-.01))/.02*w/20))*127))})})}return i}function T_(n,t){let e=t.n,i=new Int8Array(e*2),s=v=>n.attributes[v].array,r=s("position"),o=s("normal"),a=s("si"),l=s("sw"),c=s("shade"),h=s("sway"),f=s("glow"),u=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return i;let g=(v,m)=>t.lo[m]+r[v*3+m]/65535*(t.hi[m]-t.lo[m]),b=v=>c[v*3]<<16|c[v*3+1]<<8|c[v*3+2],y=new Uint8Array(e),d=new Map;for(let v=0;v<e;v++){let m=0;for(let R=1;R<4;R++)l[v*4+R]>l[v*4+m]&&(m=R);let T=y[v]=a[v*4+m],I=g(v,1);if(h[v]||f[v]||c[v*3]>250&&c[v*3+1]<216)continue;let U=b(v),X=d.get(U)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(U,X),T===3&&X.chest++,X.y1=Math.max(X.y1,I),I>.3&&I<.5&&X.shin++,I>.3&&(X.y0=Math.min(X.y0,I)),T>5&&T<9&&(X.x1=Math.max(X.x1,Math.abs(g(v,0))))}let x=[...d.entries()].sort((v,m)=>m[1].chest-v[1].chest)[0];if(!x)return i;let E=x[1],w=v=>v>5&&v<9||v>13&&v<17,A=v=>v===10||v===11||v===18||v===19;for(let v=0;v<e;v++){let m=d.get(b(v)),T=y[v];if(!m||h[v]||f[v])continue;let I=g(v,0),U=g(v,1),X=o[v*3+2]/127,R=b(v)===x[0],L=0,O=0;if(w(T)){let _=Math.max(0,Math.min(1,(Math.abs(I)-.17)/(E.x1-.17)));L=(E.x1>.42?Math.sin(Math.PI*_):_)*p.top,O=I>0?1:-1}else if(R&&T<4)L=(.3+.7*u((1.15-U)/.32))*u((1.34-U)/.1)*(1-u(X*2)*u((U-.95)/.08))*p.top;else if(m.y1>.8&&(!R||E.shin>9)&&(A(T)||T===0)&&U>.03){let _=m.shin>9?.1:m.y0;L=(m.shin>9?.55:.25+.75*u((.8-U)/Math.max(.05,.8-_)))*u((.74-U)/.14)*u((U-.08)/.1)*p.leg,O=.5}i[v*2]=Math.round(Math.min(1,L)*127),i[v*2+1]=Math.round(O*127)}return i}var Vu={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Mp(n,t){let e={},i=null;async function s(l,c,h){let f=await fetch(l);if(!f.ok)throw new Error("lite.bin "+f.status);let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),g=p.getUint32(0,!0),b=JSON.parse(new TextDecoder().decode(u.subarray(4,4+g))),y=4+g;for(let d of b){let x=u.slice(y+d.at,y+d.at+d.bin).buffer,E=0,w=(L,O)=>{let _=new L(x,E,O);return E+=_.byteLength,_},A=new fn,v=d.n,m=(L,O,_,D)=>A.setAttribute(L,new tn(O,_,D)),T=w(Uint16Array,d.ni);A.setIndex(new tn(T,1)),m("position",w(Uint16Array,v*3),3,!0),m("uv",w(Uint16Array,v*2),2,!0),m("normal",w(Int8Array,v*3),3,!0);let I=w(Int8Array,v*12);["mb","ma","mh","ms"].forEach((L,O)=>{let _=new Int8Array(v*3);for(let D=0;D<v;D++)for(let z=0;z<3;z++)_[D*3+z]=I[D*12+O*3+z];m(L,_,3,!0)}),m("sway",w(Uint8Array,v),1,!0),m("shade",w(Uint8Array,v*3),3,!0),m("line",w(Uint8Array,v*3),3,!0),m("glow",w(Uint8Array,v),1,!0),m("si",w(Uint8Array,v*4),4,!1),m("sw",w(Uint8Array,v*4),4,!0),A.setAttribute("mu",new tn(S_(A,d),4,!0)),A.setAttribute("fl",new tn(T_(A,d),2,!0));let U=xp(d,A,tn),X=await createImageBitmap(new Blob([u.slice(y+d.at+d.bin,y+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),R=new un(X);R.flipY=!1,R.colorSpace=hi,R.anisotropy=4,R.generateMipmaps=!0,R.minFilter=Vi,R.needsUpdate=!0,e[c||d.id]={h:d,g:A,t:R,face:U},i=i||y_(d.joints),h&&h(Object.keys(e).length/b.length)}return b}let r=await s(n,"",t),o=Xu+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,c,h){let f=Object.assign({},l.U,{uK:{value:c},uLn:{value:h}});return new Xe({uniforms:f,vertexShader:o,fragmentShader:a,side:h?We:Ce})},has:l=>!!e[l],add:(l,c)=>s(l,c),drop(l){let c=e[l];c&&(c.g.dispose(),c.t.dispose(),delete e[l])},make(l){let{h:c,g:h,t:f,face:u}=e[l],p=c.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(p,Ii,ws,c.joints,c.h):null,b=Array.from({length:Rl*3},()=>new ae),y=new Float32Array(Rl*12),d=Array.from({length:4},()=>new ae(0,0,0,.112)),x=[new ae,new ae],E=(D,z)=>{let V=Ii.indexOf(D)*12,W=c.joints[D],N=y,H=k=>N[V+k*4]*W[0]+N[V+k*4+1]*W[1]+N[V+k*4+2]*W[2]+N[V+k*4+3];z.x=H(0),z.y=H(1),z.z=H(2)},w=Object.assign({map:{value:f},uB:{value:b},uLo:{value:new rt(...c.lo)},uSz:{value:new rt(...c.hi.map((D,z)=>D-c.lo[z]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new ae},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new ae(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new ae(...Vu[p]||Vu.rina)},uFlk:{value:0},uH:{value:c.h},uBr:{value:new ae},uSoft:{value:c.soft||0},uMir:{value:new rt},uLg:{value:d},uFw:{value:new ae(0,1,0,0)},uFa:{value:new rt},uTo:{value:x}},b_),A=D=>new Xe(Object.assign({uniforms:w},D)),v=new qe,m=new fn;for(let D in h.attributes)m.setAttribute(D,h.attributes[D]);m.setIndex(h.index),m.setDrawRange(0,c.nl);let T=new Ne(h,A({vertexShader:vp,fragmentShader:yp,side:Ce})),I=new Ne(m,A({vertexShader:__,fragmentShader:w_,side:We}));for(let D of[T,I])D.frustumCulled=!1,v.add(D);T.renderOrder=1,I.renderOrder=2;let U=new Ne(h,A({vertexShader:vp,fragmentShader:yp,side:Ce,defines:{MIR:1},depthWrite:!1,depthFunc:_r,blending:dc,blendSrc:xc,blendDst:gc,blendSrcAlpha:pc,blendDstAlpha:mc}));U.frustumCulled=!1,U.renderOrder=.5,U.visible=!1,v.add(U);let X=new rt,R=new rt,L=new rt,O=null,_=0;return{id:p,G:v,body:T,mir:U,face:u,h:c.h*(g?globalThis.LightPeople.legs(p,c.joints,c.h):1),bare:c.bare||0,tris:(c.ni+c.nl)/3,line:I,U:w,bone:(D,z)=>{let V=Ii.indexOf(D)*12,W=c.joints[D],N=y,H=k=>(N[V+k*4]*W[0]+N[V+k*4+1]*W[1]+N[V+k*4+2]*W[2]+N[V+k*4+3])*c.h;return(z||new rt).set(H(0),H(1),H(2)).add(w.uAt.value)},set(D,z,V){let W=V.weight;{let S=Vu[p];if(S){let B=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*S[4];w.uFlk.value+=(B-w.uFlk.value)*Math.min(1,(V.dt||0)/S[5])}}i(D,{open:!1,br:(V.br||0)-.3+(W&&W.br||0)},y),g&&g(y);for(let S=0;S<Rl*3;S++)b[S].fromArray(y,S*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((S,B)=>E(S,d[B])),E("spine",x[0]),E("upperChest",x[1]),w.uAt.value.set(z[0],z[1],z[2]);{let S=V.bb||0,B=V.ex||0;w.uBr.value.set(.009*S,.02*S,.0042*S-.003*B,.0035*S)}if(u?(w.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):w.uMo.value.set((V.blink||0)*c.mo,(V.mouth||0)*c.mo,(V.smile||0)*c.mo,(V.fight||0)*c.mo),W){w.uSm.value.fromArray(W.hair.out[0]),w.uSw.value.fromArray(W.hair.out[1]),w.uCm.value.fromArray(W.cloth.out[0]),w.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((S,B)=>w.uMu.value[B].fromArray(S)),w.uFw.value.fromArray(W.flow),w.uFa.value.fromArray(W.flap);return}let N=Math.min(.05,V.dt||0),H=D.pel[1];if(O!=null&&N){let S=(H-O)/N;L.set(0,-(S-_)*.012,0),_+=(S-_)*Math.min(1,N*20)}else L.set(0,0,0);O=H,L.y=Math.max(-.12,Math.min(.12,L.y-_*.05));let k=V.wind||[0,0,0];L.x+=k[0],L.y+=k[1],L.z+=k[2],R.addScaledVector(L.sub(X).multiplyScalar(130).addScaledVector(R,-12),N),X.addScaledVector(R,N),X.length()>.6&&X.setLength(.6),w.uSw.value.copy(X),w.uSm.value.copy(X).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(X.x,X.z),w.uSw.value.y-=.12*Math.hypot(X.x,X.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var E3=qn(Wo()),C3=qn(_p()),R3=qn(wp()),P3=qn(bp()),I3=qn(Ap());var Sp={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Tp={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Ep={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Cp={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Rp=(n,t)=>{let e={H:t.H};for(let i in Cp[n])e[i]=+(Cp[n][i]*(t[i]||1)).toFixed(4);return e};var E_=["taku","sou","kai"],C_=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],R_=n=>E_.includes(n)?"m":C_.includes(n)?"f":"";var Pp={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:1,tor:1,arm:1.03,sh:1.08},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},Nl=Object.fromEntries(Object.keys(Pp).map(n=>[n,Rp(R_(n),Pp[n])])),Ip={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},Lp={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Dp={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Bp={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Np={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},zp={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},En={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Li=(n,t,e)=>({tL:[n,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-n,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Wu={taku:{...En,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Li(.13,.1,.26)},sou:{...En,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Li(.09,.06,.2)},kai:{...En,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Li(.13,.1,.24)},nagi:{...En,sp:[-.035,.999,.03],ch:[.03,.999,-.03],hd:[.045,.997,0],pdrop:.055,tw:.05,hy:.08,aL:[.24,-.965,-.05],fL:[.03,-.965,.26],aR:[-.25,-.965,-.08],fR:[-.02,-.97,.24],tL:[.095,-.985,.07],sL:[.035,-.99,-.13],dL:[.36,0,.93],eL:[.36,0,.93],tR:[.012,-1,0],sR:[.012,-.998,-.05],dR:[-.14,0,.99],eR:[-.14,0,.99]},ren:{...En,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...En,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...En,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...En,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Li(.09,.06,.2)},mio:{...En,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Li(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...En,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Li(.1,.07,.2)},tomo:{...En,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Li(.08,.05,.22)},shino:{...En,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Li(.05,.03,.16)},ritsu:{...En,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Li(.08,.05,.16)},maki:{...En,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Li(.14,.11,.26)}},Gr={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Vr=Math.PI*2;var Fp=(n,t)=>n.map((e,i)=>e-t[i]),P_=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Yu=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Up=240,zl=44,I_=[.13,.14,.17],L_=[.62,.65,.7];function Op(n,t,e,i,s,r){r&&(s=i,i=I_);let o=r?.64:1,a=r?L_:i,l=r?.16:.55,c=(u,p,g,b)=>n.line(u,p,b||i,(g||1)*o),h=t.dir([1,0,0]),f=(u,p)=>u.map((g,b)=>g+h[b]*p);for(let u of[t.rear,t.front]){let p=t.dir([0,1,0]),g=t.dir([0,0,1]),b=(y,d,x)=>u.map((E,w)=>E+(p[w]*Math.cos(y)+g[w]*Math.sin(y))*d+h[w]*x);for(let y=0;y<zl;y++){let d=y/zl*Vr,x=(y+1)/zl*Vr;c(b(d,t.radius,0),b(x,t.radius,0),1.7),y%2===0&&c(b(d,t.radius-.045,0),b(x+Vr/zl,t.radius-.045,0),.7,a)}for(let y=0;y<10;y++){let d=t.spin+y/10*Vr,x=y%2?.03:-.03;c(b(d,.02,x),b(d,t.radius-.045,0),l,a)}}for(let[u,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])c(u,p,2.4,s);c(t.seatTop,t.tail.map((u,p)=>(u+t.nose[p])/2),1.6);for(let u of[.045,-.045])c(f(t.bb,u*.7),f(t.rear,u),1.2,s),c(f(t.seatTop,u*.4),f(t.rear,u),1.2,s),c(f(t.headLow,u*.8),f(t.front,u),1.4,s);n.poly([t.nose,t.tailL,t.tail,t.tailR],i,!0,r?2:1.5),c(t.headTop,t.stem,1.8),c(t.barL,t.barR,1.7);for(let u of["L","R"])c(t["bar"+u],t["hood"+u],1.9),c(t["hood"+u],t["lever"+u],1.9),c(t["lever"+u],t["drop1"+u],1.2),c(t["drop1"+u],t["drop2"+u],1.7),c(t.stem,t["pad"+u],.9),c(t["pad"+u],t["aero"+u],1.3),c(t["aero"+u],t["tip"+u],1.3);{let u=Yu(Fp(t.armL,t.armR)),p=Yu(P_(h,u)),g=.082,b=f(t.bb,-.05);for(let y=0;y<16;y++){let d=x=>b.map((E,w)=>{let A=Yu(Fp(u,h.map(v=>v*u.reduce((m,T,I)=>m+T*h[I],0))));return E+(A[w]*Math.cos(x)+p[w]*Math.sin(x))*g});c(d(y/16*Vr),d((y+1)/16*Vr),1)}c(b,f(t.rear,-.05),.6)}for(let u of["L","R"])c(t["bb"+u],t["arm"+u],2),c(t["arm"+u],t["pedal"+u],2.2);c(t.bbL,t.bbR,1.6)}var Fl=Math.PI/180,D_=(n,t,e)=>Math.max(t,Math.min(e,n)),Cn=(n,t,e)=>n+(t-n)*e,B_=n=>(n=D_(n,0,1),n*n*(3-2*n)),Yo=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},qu=n=>[0,Math.cos(n*Fl),Math.sin(n*Fl)];function kp(n,t){let e=B_((n+1.5)/4),i={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:qu(Cn(3,9,e)),ch:qu(Cn(1,7,e)),hd:qu(Cn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Fl),Math.sin(a*Fl)],r={L:[Cn(24,74,e),Cn(30,86,e)],R:[Cn(6,-24,e),Cn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[l,c]=r[o],h=s(a,l-c+72-20*e);i["t"+o]=Yo(s(a,l)),i["s"+o]=Yo(s(a,l-c)),i["d"+o]=i["e"+o]=Yo(h),i["p"+o]=0,i["y"+o]=0;let f=Math.sin(t*9+a)*.06*(1-e);i["a"+o]=Yo([a*Cn(.85,.42,e),Cn(.12,-.75,e)+f,a>0?Cn(0,-.5,e):Cn(.1,.6,e)]),i["f"+o]=Yo([a*Cn(.7,.05,e),Cn(.3,-.05,e),Cn(.35,.9,e)]),i["g"+o]=0}return i}var Ys=Ki.scooter,Hp=Ys.half[1],Gp=Math.PI/180,Qu=n=>[0,Math.cos(n*Gp),Math.sin(n*Gp)];function Vp(n,t,e){let{L:i}=n,s=1/t,r=[Ys.seat[0]*s,(Ys.seat[1]+Hp)*s,Ys.seat[2]*s],o=n.clamp((e.v||0)/8,0,1),a={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Qu(9+4*o),ch:Qu(16+5*o),hd:Qu(3+2*o)};for(let[l,c]of[["L",1],["R",-1]]){let h=[c*.115*s-r[0],.305*s+i.ank-r[1],.12*s-r[2]],[f,u]=n.reach(n.hip(a,c),h,i.thigh,i.shin,[c*.1,1,.9]),p=n.norm([c*.12,.02,1]);a["t"+l]=f,a["s"+l]=u,a["d"+l]=a["e"+l]=p,a["p"+l]=0,a["y"+l]=c*.12;let g=[c*Ys.hands[0]*s-r[0],(Ys.hands[1]+Hp)*s-r[1],Ys.hands[2]*s-r[2]];[a["a"+l],a["f"+l]]=n.arm(a,c,g,[c*.7,-1,-.2])}return a.lo=-r[1],n.place(a,n.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(n.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var m3=Math.PI*2,Xp=(n,t,e)=>n+(t-n)*e,Yp=(n,t,e)=>Math.max(t,Math.min(e,n)),Ul=n=>(n=Yp(n,0,1),n*n*(3-2*n)),N_={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9}},z_={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Wp=["squint","knit","brow","sad","smile","shrug","tire"];function qp(n,t){let e={...z_,...N_[n]},i=(t||7)*7919%2147483647,s=()=>(i=i*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Wp.map(y=>[y,0]))},o=0,a=0,l=1,c=1.5,h=-1,f=0,u=0,p=0,g=0,b=4;return r.step=(y,d,x,E=0)=>{if(d=d||{},(l-=y)<0){let I=s()<.45,U=e.wide*(1-.8*E);o=I?0:(s()-.5)*1*U,a=I?0:(s()-.55)*.35*U,l=e.look*(.35+1.3*s()),Math.abs(o-r.x)>.3&&s()<.6&&h<0&&(h=0)}let w=x?x[0]:o,A=x?x[1]:a,v=1-Math.exp(-y/.035),m=1-Math.exp(-y/.32);r.x+=(w-r.x)*v,r.y+=(A-r.y)*v,r.hx+=(w*.55-r.hx)*m,r.hy+=(A*.5-r.hy)*m,h<0&&(c-=y)<0&&(h=0,f=s()<.18?1:0,c=e.blink*(.4+1.2*s())),h>=0&&(h+=y,r.blink=h<.07?Ul(h/.07):h<.1?1:1-Ul((h-.1)/.15),h>.27&&(r.blink=0,h=f?-0:-1,f&&(f=0,h=0))),(b-=y)<0&&(g=s()<.5?0:.35+.5*s(),b=3+4*s()),p+=(g-p)*(1-Math.exp(-y/.7));for(let I of Wp){let U=I==="squint"||I==="shrug"?.12:I==="smile"||I==="sad"?e.late:.3;r.f[I]+=((d[I]||0)-r.f[I])*(1-Math.exp(-y/U))}u=(u+y*Xp(e.breath,38,r.f.tire)/60)%1;let T=u<.4?Ul(u/.4):1-Ul((u-.4)/.5);return r.breath=(T-.45)*Xp(1,1.8,r.f.tire),r.wake+=y,r.smile=Yp(e.smile+.35*p+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Qp={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#a8714a",shine:"#cda98c"}},F_={bare:{lip:["#dd9284",.24],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},U_={},jp=n=>!!Qp[n]&&!Ge,qo=n=>new rt(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),ju=([n,t])=>{let e=qo(n);return new ae(e.x,e.y,e.z,t)};function Ku(n,t,e){let i={...F_[e],...(U_[t]||{})[e]||{}};n.uLipC.value.copy(ju(i.lip)),n.uChk.value.copy(ju(i.cheek)),n.uLid.value.copy(ju(i.lid))}var Ju={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},O_={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]}};function Zu(n,t,e){let i=Ju[e]||O_[t]||Ju.base,s=qo(i.tone),r=qo(Ju.base.tone);n.uSkin.value.copy(s).divide(r),n.uMark.value.set(...i.mark,0)}var Jp=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,k_=`${Ur}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead;uniform vec3 uSkin;uniform vec4 uMark, uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB;varying float vAct,vGw;${Jp}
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
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function Kp(n,t,e,i,s){let r=Qp[n],o={uTuft:{value:r.tuft||60},uHead:{value:s},uSkin:{value:new rt(1,1,1)},uMark:{value:new ae},uTip:{value:qo(r.tip)},uShine:{value:qo(r.shine)},uGaze:{value:new rt},uFace:{value:new ae},uLipC:{value:new ae},uChk:{value:new ae},uLid:{value:new ae},uAtF:{value:new ae(r.lipY,r.mouthW,r.eyeX,r.cheekY)}};Ku(o,n,"bare"),Zu(o,n);let a=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=h=>h.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",a+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new Xe({uniforms:Object.assign({},t.uniforms,Le,e,o),side:Ce,fragmentShader:k_,vertexShader:`attribute vec3 cm;uniform float uAct[${i}];varying vec3 vH,vB;varying float vAct,vGw;`+l(t.vertexShader).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}function Zp(n,t,e){let i=n.material,s=new Ne(n.geometry,new Xe({side:We,uniforms:Object.assign({},i.uniforms,Le,t,{uPx:{value:6e-4},uTuft:{value:60}}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+i.vertexShader.replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute"),fragmentShader:`${Ur}${Jp}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;gl_FragColor=vec4(fogged(vL*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return s.frustumCulled=!1,s}var em=window.LightJoints,$u=window.LightGait,Xr=window.LightStride,H_=window.LightStand,Ol=window.LightWeight,qs=window.LightPeople,nm=window.TriCore,mi=window.TriBike,Qo=window.TriSwim,Jo=window.TriBody,$n=window.TriMuscle,G_={...Sp,...Bp},V_={...Tp,...Np},X_={...Ep,...zp},{clamp:gi,mix:Gl,ss:tf,soft:k3,sub:jo,add:ef,len:kl,reach:W_}=nm,Y_={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Dp},$p=[["L","left",1],["R","right",-1]],nf=(n,t,e)=>{if(e<=0)return n;if(e>=1)return t;let i={};for(let s in t){let r=n[s],o=t[s];i[s]=r==null?o:typeof o=="number"?Gl(r,o,e):o.map((a,l)=>Gl(r[l],a,e))}return i};qs.TABLE.asa=qs.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let n in Nl)qs.TABLE[n]={body:{...Nl[n]},...Lp[n]},Jo.MADE[n]=Ip[n];var sf=n=>Object.assign({},qs.get(n,"body"),Jo.BASE,Jo.MADE[n]);function tm(n,t){let e=Object.assign(sf(n),t||{});return Object.assign(qs.TABLE[n].body,e,Jo.girths(e)),Jo.body(e)}async function im(n){let t=await Mp(n),e={};for(let i of t.ids)e[i]=tm(i);return{ids:t.ids,body:i=>e[i],flesh:sf,shape:(i,s)=>e[i]=tm(i,s),make:i=>K_(t,i,e[i])}}var q_=(n,t,e,i,s)=>{if(!Wu[n])return H_.joints(n==="asa"?"rina":n,t,e,i);let r=qs.sway(Wu[n],n,i),o=Object.assign({},r,{ch:[r.ch[0],r.ch[1],r.ch[2]-.012*e],br:.25*e});if(s){let a=Math.sin(i*.37)*.6+Math.sin(i*.83+1)*.4,l=s.f.shrug;o.ch=[r.ch[0]-.012*a,r.ch[1],r.ch[2]-.016*s.breath+.05*l],o.sp=[r.sp[0]+.01*a,r.sp[1],r.sp[2]],o.pdrop=r.pdrop*(1+.25*a),o.hy=r.hy+s.hx,o.hd=[r.hd[0]+.012*a+.03*s.hx,r.hd[1],r.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let c of["aL","aR","fL","fR"])o[c]=[r[c][0]*(1+.05*s.breath-.35*l),r[c][1],r[c][2]+.012*a+(c[0]==="f"?.12:.05)*l]}return em.joints({q:o,yaw:t,bank:0},[0,0,0])},Q_=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,j_=`${Ur}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ge?"":`{${Q_}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Hl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],J_=n=>{n=gi(n,2,6.5);let t=0;for(;t<Hl.length-2&&n>Hl[t+1][0];)t++;let[e,i]=Hl[t],[s,r]=Hl[t+1];return Math.min(1,Gl(i,r,(n-e)/(s-e))/Xr.stepLen(n))};function K_(n,t,e){let i=n.make(t),s=i.h,r=new qe,o=new Float32Array($n.N*2),a={uInk:{value:new ue(1,1,1)},uBg:Le.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ue(1,.36,.12)},uAct:{value:o}},l=sf(t),c=i.body.geometry.toNonIndexed(),h=c.attributes.position,f=h.count,u=c.attributes.si.array,p=c.attributes.sw.array,g=c.attributes.normal.array,b=c.attributes.mu.array,y=i.U.uLo.value,d=i.U.uSz.value,x=new Float32Array(f*3);for(let P=0;P<f;P++){let G=0;for(let it=1;it<4;it++)p[P*4+it]>p[P*4+G]&&(G=it);let j=y.x+h.getX(P)*d.x,$=y.y+h.getY(P)*d.y,q=y.z+h.getZ(P)*d.z,tt=c.attributes.sway.array[P]>0,[J,K]=tt?[0,0]:$n.where(j,$,q,g[P*3+2]/127,g[P*3+1]/127,Ii[u[P*4+G]]);x[P*3]=P%3,x[P*3+1]=J+(j<0?$n.N:0),x[P*3+2]=K,J===8&&K>0&&(b[P*4]=(j>0?0:4)+3,b[P*4+1]=Math.round(K*127))}c.setAttribute("cm",new tn(x,3)),c.deleteAttribute("line");let E=i.body.material,w=jp(t)?Kp(t,E,a,$n.N*2,Gr[t]||.9):null,A=w?w.mat:new Xe({uniforms:Object.assign({},E.uniforms,Le,a),side:Ce,fragmentShader:j_,vertexShader:`attribute vec3 cm;uniform float uAct[${$n.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+E.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Gr[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Gr[t]?".036":".055")+",q.z)*step("+(Gr[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),v=new Ne(c,A);v.frustumCulled=!1,r.add(v),w&&r.add(Zp(i.line,{},Gr[t]||.9));let m=w?qp(t,t.charCodeAt(0)+t.length):null,T={color:new ue(1,1,1)},I=new Fr(Up);r.add(I.mesh),I.mesh.visible=!1;let U=new ue,X=$u.create({},s),R=Xr.create(G_[t]||{},s),L=Ol.create(Y_[t],qs.get(t,"wear")),O=$n.create(),_=mi.create(V_[t],s),D=Qo.create(X_[t],s),z=R.st.len||1;Xr.stand(R,0),Xr.go(R);let V=0,W=2,N="",H=0,k={k:0},F=new rt,M=P=>i.bone(P,F).toArray(),S=(P,G,j)=>em.joints({q:P,yaw:G,lo:P.lo,bank:-(j||0)},[0,0,0]),B=Nl[t]?3:2;function C(P,G,j,$){let q=ef(G,P.hiL.map((K,it)=>(K+P.hiR[it])/2*s)),tt={dt:0,bb:j.bb,wind:j.wind,lid:j.lid,blink:j.blink,smile:j.smile},J=G;for(let K=0,it=$?B:1;K<it;K++){i.set(P,J,tt);let at=M("leftUpperLeg"),ot=M("rightUpperLeg");if(J=J.map((dt,ut)=>dt+q[ut]-(at[ut]+ot[ut])/2),$)for(let[dt,ut]of $p){let yt=M(ut+"UpperArm"),It=M(ut+"LowerArm"),Lt=M(ut+"Hand"),et=q.map((de,Yt)=>de-(at[Yt]+ot[Yt])/2),At=ef(yt,et),Et=jo(P["el"+dt],P["sh"+dt]),[Vt,vt]=W_(At,$[dt],kl(jo(It,yt)),kl(jo(Lt,It)),Et);P["el"+dt]=ef(P["sh"+dt],Vt,.25),P["fd"+dt]=vt}}return i.set(P,J,j),J}{let P=[0,1].map(G=>{let j=mi.create({},s);for(let it=0;it<90;it++)mi.step(j,{v:9,lean:G},.05);let $=mi.body(j,mi.pose(j),{unit:1,at:[0,0,0]});C($,[0,0,0],{dt:0});let q=M("leftUpperArm"),tt=M("rightUpperArm"),J=M("leftLowerArm"),K=M("leftHand");return{sh:[(q[0]-tt[0])/2/s,((q[1]+tt[1])/2-mi.GEOM.bb)/s,(q[2]+tt[2])/2/s],ua:kl(jo(J,q))/s,fa:kl(jo(K,J))/s}});mi.tune(_,P[0].sh,P[1].sh,P[0].ua,P[0].fa)}return{id:t,root:r,look:a,bikeMat:T,dressy:!!w,makeup:P=>w&&Ku(w.U,t,P),skin:P=>w&&Zu(w.U,t,P),body:e,act:O.act,bike:_,run:R,get hit(){return N},get stroke(){return D.ph},head:()=>i.bone("head"),bone:P=>i.bone(P),set(P,G,j){N="";let $=P.yaw,q=Math.sin($),tt=Math.cos($),J=[P.x,P.y,P.z];V+=((P.air?1:0)-V)*(1-Math.exp(-j/.07)),(W-=j)<-.14&&(W=2+Math.random()*3);let K={dt:j,wind:[0,0,0],blink:W<0?1:0,lid:W<0?1:0,smile:P.joy?.7:.15,mouth:0,ef:0};if(I.mesh.visible=P.mode==="bike",m){let it=null;if(P.look){let It=i.bone("head",F),Lt=P.look[0]-It.x,et=P.look[1]-It.y-.06,At=P.look[2]-It.z,Et=Math.atan2(Lt*Math.cos($)-At*Math.sin($),Lt*Math.sin($)+At*Math.cos($));it=[gi(Et,-.95,.95),gi(Math.atan2(et,Math.hypot(Lt,At)),-.4,.4)]}let at=m.step(j,P.feel,it,P.v>.5?1:0),ot=at.f,dt=w.U;K.blink=K.lid=Math.max(at.blink,.42*ot.squint),K.smile=Math.max(at.smile,P.joy?.85:0),K.bb=at.breath*1.1;let ut=gi((at.x-at.hx)*1.5,-1,1),yt=gi((at.y-at.hy)*2.4,-1,1);dt.uGaze.value.set(.0046*ut,.003*yt,-.007*gi(K.blink*2-1,0,1)),dt.uFace.value.set(ot.brow-.35*ot.squint+.06*at.breath,ot.knit+.3*ot.squint,ot.squint+.5*K.smile,ot.sad)}if(P.ride&&P.ride.kind==="scooter")K.wind=[-q*P.v*.035,.012*P.v,-tt*P.v*.035],C(Vp(nm,s,P),J,K,P.ride.hands),$n.rest(O,j);else if(P.mode==="bike"){let it=Math.tan(gi(P.tilt||0,-1,1)),at=!P.coast&&!P.air&&!P.dash&&it>(k.k>.5?.04:.08)&&P.v<9&&P.v>.8?1:0;k.k=at,mi.step(_,{v:P.v,lean:P.dash?1:0,stand:at,coast:P.coast,air:P.air},j);let ot=mi.pose(_),dt={yaw:$,bank:P.bank||0,slope:it},ut=mi.body(_,ot,{unit:1,at:[0,0,0],...dt}),yt=mi.parts(_,{at:J,...dt});K.wind=[-q*P.v*.035,.012*P.v,-tt*P.v*.035],C(ut,J,K,{L:yt.wristL,R:yt.wristR}),$n.rest(O,j);let It=T.color.getRGB(U,on).toArray(),Lt=a.uInk.value.toArray();I.begin(),Op(I,yt,0,It,Lt.map((et,At)=>Gl(et,It[At],.45)),!Ge),I.end()}else if(P.mode==="swim"){let it=Math.sin(G*1.7)*.05;P.dash&&!D.one&&D.push<.6&&Qo.pull(D),Qo.step(D,{v:P.v,under:P.surf?0:1,push:P.dash?1:gi(P.v/3.4,0,.85)},j);let at=tf(D.sp),ot=Qo.body(D,Qo.pose(D,{}),{unit:1,at:[0,0,0],yaw:$,pitch:P.pitch||0,bank:P.bank||0});D.hit&&P.surf&&(N=D.hit),K.wind=[-q*P.v*.05+tt*it,.07*(1-at)-(P.vy||0)*.05,-tt*P.v*.05-q*it],C(ot,J,K),$n.rest(O,j)}else{let it=P.v,at=tf((it-1.9)/.9),ot=j?(it-H)/j:0;H=it,$u.step(X,Math.min(it,2.4),j,P.slope||0),R.st.len=z*J_(Math.max(it,2.2)),Xr.step(R,{v:Math.max(it,2.2),a:gi(P.acc==null?ot:P.acc,-5,5),slope:P.slope||0},j),!P.air&&it>.4&&(N=it>2.2?R.hit:X.hit);let dt=at<1?S($u.pose(X,Math.sin(G*1.7)*.4),$):null;if(at>0){let It=Xr.pose(R,{dig:gi((it-4.5)/3.5,0,.55)});P.air&&(R.load=0),Ol.body(L,R,It,j);let Lt=S(It,$,P.bank);dt=dt?nf(dt,Lt,at):Lt}let ut=gi(1-it/.5,0,1);ut>0&&(dt=nf(dt,q_(t,$,Math.sin(G*1.7),G,m),ut)),V>.01&&(dt=nf(dt,S(kp(P.vy||0,G),$),tf(V))),P.air||at<=0?$n.rest(O,j):$n.step(O,R,j,{acc:P.acc||0,slope:P.slope||0});let yt=R.v;R.v=it/s,Ol.soft(L,R,dt,$,j),R.v=yt,$p.forEach(([It],Lt)=>{let et=O.act[It],At=L.mu,Et=Ol.P.bulge;At[Lt*4][0]=Et[0]*et[1]*l.muL,At[Lt*4+1][0]=Et[1]*et[2]*l.muL,At[Lt*4+2][0]=Et[2]*et[3]*l.muL,At[Lt*4+3][0]=.006*et[8]*l.muU}),K.weight=L,i.set(dt,J,K)}this.lid=K.lid,o.set(O.act.L,0),o.set(O.act.R,$n.N)}}}var bs=(n,t,e)=>Math.max(t,Math.min(e,n));function Wr(n,t,e,i,s,r){let o=Math.round((e-n)/s)+1,a=Math.round((i-t)/s)+1,l=new Float32Array(o*a);for(let f=0;f<a;f++)for(let u=0;u<o;u++)l[f*o+u]=r(n+u*s,t+f*s);let c=(f,u)=>{let p=bs((f-n)/s,0,o-1.001),g=bs((u-t)/s,0,a-1.001),b=p|0,y=g|0,d=p-b,x=g-y,E=y*o+b,w=l[E],A=l[E+1],v=l[E+o],m=l[E+o+1];return d+x<1?w+(A-w)*d+(v-w)*x:m+(v-m)*(1-d)+(A-m)*(1-x)},h={x0:n,z0:t,step:s,nx:o,nz:a,h:l,at:c};return c.field=h,h}function Yr(n){let t={g:n.g,drag:n.drag||0,at:n.at,solids:[],props:[],grid:new Map},e=(o,a,l,c)=>{let h=t.seen=(t.seen||0)+1;for(let f=Math.floor((o-l)/8);f<=Math.floor((o+l)/8);f++)for(let u=Math.floor((a-l)/8);u<=Math.floor((a+l)/8);u++)for(let p of t.grid.get(f+","+u)||[])p.seen!==h&&(p.seen=h,c(p))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let l=Math.floor((o.x-a)/8);l<=Math.floor((o.x+a)/8);l++)for(let c=Math.floor((o.z-a)/8);c<=Math.floor((o.z+a)/8);c++){let h=l+","+c;t.grid.has(h)||t.grid.set(h,[]),t.grid.get(h).push(o)}return t.solids.push(o),o};let i=(o,a,l)=>{let c=a-o.x,h=l-o.z;return[c*o.c-h*o.s,c*o.s+h*o.c]},s=(o,a,l)=>[o.x+a*o.c+l*o.s,o.z-a*o.s+l*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*bs((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,l,c)=>{let h=t.at(o,a),f=null;return e(o,a,.1,u=>{let p;if(u.r){if(Math.hypot(o-u.x,a-u.z)>u.r)return;p=u.y1}else{let[g,b]=i(u,o,a);if(Math.abs(g)>u.hx||Math.abs(b)>u.hz)return;p=r(u,b)}p>h&&p<=l+(c??.42)&&(h=p,f=u)}),t.on=f,h},t.push=(o,a,l,c)=>{let h=null,f=o.y+(c??.42),u=o.y+l;for(let p=0;p<2;p++)e(o.x,o.z,a+.1,g=>{if(g.r){if(g.y1<=f||g.y0>=u)return;let T=o.x-g.x,I=o.z-g.z,U=Math.hypot(T,I)||1e-4,X=g.r+a-U;X>0&&(o.x+=T/U*X,o.z+=I/U*X,h=[T/U,I/U]);return}let[b,y]=i(g,o.x,o.z);if(r(g,y)<=f||g.y0>=u)return;let d=bs(b,-g.hx,g.hx),x=bs(y,-g.hz,g.hz),E=b-d,w=y-x,A=Math.hypot(E,w);if(A>=a)return;if(A<1e-5){let T=g.hx-Math.abs(b),I=g.hz-Math.abs(y);T<I?(E=Math.sign(b)||1,w=0,A=-T):(E=0,w=Math.sign(y)||1,A=-I)}else E/=A,w/=A;let[v,m]=s(g,b+E*(a-A),y+w*(a-A));o.x=v,o.z=m,h=[E*g.c+w*g.s,-E*g.s+w*g.c]});return h},t.clear=(o,a)=>{for(let c=2;c<=18;c++){let h=c/18,f=o[0]+(a[0]-o[0])*h,u=o[1]+(a[1]-o[1])*h,p=o[2]+(a[2]-o[2])*h,g=u<t.at(f,p)+.2;if(g||e(f,p,.25,b=>{if(!(b.thin||g)&&!(u<b.y0||u>b.y1+Math.max(0,b.slope||0)))if(b.r)Math.hypot(f-b.x,p-b.z)<b.r+.2&&(g=!0);else{let[y,d]=i(b,f,p);Math.abs(y)<b.hx+.2&&Math.abs(d)<b.hz+.2&&(g=!0)}}),g)return Math.max(.12,(c-1.4)/18)}return 1},t.box=(o,a,l,c,h,f,u,p)=>{let g=(u||0)/2,b=Object.assign({hx:c,hy:h,hz:f,c:[o,a+h,l],rot:[0,Math.sin(g),0,Math.cos(g)],fric:.5,bounce:.1,R:Math.hypot(c,h,f)},p);return b.mass==null&&(b.mass=b.cone?3.2*c*c*h/.0144:c*h*f*8*24),b.home={c:b.c.slice(),rot:b.rot.slice()},t.props.push(b),b},t.ball=(o,a,l,c,h)=>{let f=Object.assign({r:c,c:[o,a+c,l],rot:[0,0,0,1],fric:.7,bounce:.6,R:c},h);return f.mass==null&&(f.mass=4*Math.PI*c*c*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,l,c,h]=o.rot;return[[1-2*(l*l+c*c),2*(a*l+c*h),2*(a*c-l*h)],[2*(a*l-c*h),1-2*(a*a+c*c),2*(l*c+a*h)],[2*(a*c+l*h),2*(l*c-a*h),1-2*(a*a+l*l)],o.c]},t}function sm(n,t){let e=n.length,i=n[0].length,s=[],r=(h,f,u,p,g)=>.5*(2*f+(u-h)*g+(2*h-5*f+4*u-p)*g*g+(3*f-h-3*u+p)*g*g*g),o=h=>t?n[(h+e)%e]:n[bs(h,0,e-1)],a=0;for(let h=0;h<(t?e:e-1);h++)for(let f=0;f<16;f++){let u=[];for(let p=0;p<i;p++)u.push(r(o(h-1)[p],o(h)[p],o(h+1)[p],o(h+2)[p],f/16));s.push(u)}return s.push(o(t?0:e-1).slice()),s.forEach((h,f)=>{f&&(a+=Math.hypot(h[0]-s[f-1][0],h[1]-s[f-1][1])),h.s=a}),{S:s,L:a,at:h=>{h=bs(h,0,a);let f=0,u=s.length-1;for(;u-f>1;){let b=f+u>>1;s[b].s<=h?f=b:u=b}let p=(h-s[f].s)/(s[u].s-s[f].s||1),g=s[f].map((b,y)=>b+(s[u][y]-b)*p);return g.yaw=Math.atan2(s[u][0]-s[f][0],s[u][1]-s[f][1]),g},near:(h,f)=>{let u=1e9,p=0,g=null;for(let b=1;b<s.length;b++){let y=s[b-1],d=s[b],x=d[0]-y[0],E=d[1]-y[1],w=x*x+E*E||1,A=bs(((h-y[0])*x+(f-y[1])*E)/w,0,1),v=(h-y[0]-x*A)**2+(f-y[1]-E*A)**2;v<u&&(u=v,p=y.s+(d.s-y.s)*A,g=y.map((m,T)=>m+(d[T]-m)*A))}return{d:Math.sqrt(u),s:p,p:g}}}}var rf=8,Ko=26,Rn=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Vl(n,t,e){e=e||[];let i=new Map;n.forEach((u,p)=>{u.P=sm(u.pts),u.P.S.forEach(g=>{g[2]=u.h?u.h(g[0],g[1]):t(g[0],g[1])});for(let g=1;g<u.P.S.length;g++){let b=u.P.S[g-1],y=u.P.S[g],d=x=>Math.floor(x/rf);for(let x=d(Math.min(b[0],y[0])-Ko);x<=d(Math.max(b[0],y[0])+Ko);x++)for(let E=d(Math.min(b[1],y[1])-Ko);E<=d(Math.max(b[1],y[1])+Ko);E++){let w=x*4096+E;i.has(w)||i.set(w,[]),i.get(w).push(p,g)}}});for(let u of e)u.h==null&&(u.h=t(u.x,u.z));let s=(u,p,g)=>u.r?Math.max(0,Math.hypot(p-u.x,g-u.z)-u.r):Math.hypot(Math.max(0,Math.abs(p-u.x)-u.hx),Math.max(0,Math.abs(g-u.z)-u.hz));function r(u,p){let g=i.get(Math.floor(u/rf)*4096+Math.floor(p/rf)),b=new Map;if(!g)return[];for(let y=0;y<g.length;y+=2){let d=n[g[y]].P.S,x=d[g[y+1]-1],E=d[g[y+1]],w=E[0]-x[0],A=E[1]-x[1],v=w*w+A*A||1,m=Math.max(0,Math.min(1,((u-x[0])*w+(p-x[1])*A)/v)),T=Math.hypot(u-x[0]-w*m,p-x[1]-A*m),I=b.get(g[y]);(!I||T<I.d)&&b.set(g[y],{r:n[g[y]],d:T,s:x.s+(E.s-x.s)*m,h:x[2]+(E[2]-x[2])*m})}return[...b.values()]}function o(u,p){let g={d:99,r:null};for(let b of r(u,p))b.d-b.r.w<g.d&&(g={d:b.d-b.r.w,r:b.r,s:b.s,h:b.h});return g}function a(u,p,g,b,y){let d=0,x=0,E=99,w=(A,v)=>{let m=1/(A+.5)**3;d+=m,x+=m*v,E=Math.min(E,A)};for(let A of r(u,p))w(Math.max(0,A.d-A.r.w),A.h);for(let A of e){let v=s(A,u,p);v<Ko&&w(v,A.h)}return d?x/d+(g-x/d)*Rn((E-b)/y):g}let l=(u,p)=>e.reduce((g,b)=>Math.min(g,s(b,u,p)),99),c=null;function h(){c=[],n.forEach((u,p)=>{if(u.rail)return;let g=Math.max(1,Math.round(u.P.L/7)),b=null;for(let y=0;y<=g;y++){let d=u.P.at(u.P.L*y/g),x={x:d[0],y:d[2],z:d[1],n:p,e:[]};b&&(x.e.push(b),b.e.push(x)),c.push(x),b=x}});for(let u=0;u<c.length;u++)for(let p=u+1;p<c.length;p++)c[u].n!==c[p].n&&Math.hypot(c[u].x-c[p].x,c[u].z-c[p].z)<5&&(c[u].e.push(c[p]),c[p].e.push(c[u]))}function f(u,p){c||h();let g=A=>c.reduce((v,m)=>Math.hypot(m.x-A[0],m.z-A[1])<Math.hypot(v.x-A[0],v.z-A[1])?m:v),b=g(u),y=g(p),d=new Map([[b,0]]),x=new Map,E=new Set([b]);for(;E.size;){let A=null;for(let v of E)(!A||d.get(v)<d.get(A))&&(A=v);if(E.delete(A),A===y)break;for(let v of A.e){let m=d.get(A)+Math.hypot(v.x-A.x,v.z-A.z);(!d.has(v)||m<d.get(v)-1e-6)&&(d.set(v,m),x.set(v,A),E.add(v))}}let w=[];for(let A=y;A;A=x.get(A))w.unshift([A.x,A.y,A.z]);return d.has(y)?w:null}return{roads:n,pads:e,around:r,near:o,ground:a,pad:l,way:f,by:u=>n.find(p=>p.id===u).P}}var Zo=(n,t,e)=>{let i=n.at(t);return{x:i[0]+Math.cos(i.yaw)*e,z:i[1]-Math.sin(i.yaw)*e,y:i[2],yaw:i.yaw}};function qr(){let n=[],t=(i,s)=>{let r=[],o=Math.cos(i.yaw),a=Math.sin(i.yaw);for(let l of[-1,-.33,.33,1])for(let c of[-1,-.33,.33,1]){let h=l*(i.hx+s),f=c*(i.hz+s);r.push([i.x+h*o+f*a,i.z-h*a+f*o])}return r},e=(i,[s,r],o)=>{let a=s-i.x,l=r-i.z,c=Math.cos(i.yaw),h=Math.sin(i.yaw);return Math.abs(a*c-l*h)<i.hx+o&&Math.abs(a*h+l*c)<i.hz+o};return{L:n,pts:t,take:i=>(i.yaw=i.yaw||0,n.push(i),i),free:(i,s)=>{i.yaw=i.yaw||0;let r=Math.hypot(i.hx,i.hz),o=t(i,0);return!n.some(a=>Math.hypot(a.x-i.x,a.z-i.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(l=>e(a,l,s))||t(a,0).some(l=>e(i,l,s))))},at:(i,s,r)=>n.some(o=>e(o,[i,s],r||0))}}function $o(n,t,e,i,s,r,o){let a=n.wire;n.wire=!0,o=o||{};let[l,c,h,f]=e,u=t.at,p=o.up==null?.03:o.up,g=(b,y)=>{let d=0;for(;d<b;){let x=o.max||3;for(;x>1;x--){if(d+x>b)continue;let m=y(d),T=y(d+x),I=!0;for(let U=1;U<x*2&&I;U++){let X=U/(x*2),R=m[0]+(T[0]-m[0])*X,L=m[1]+(T[1]-m[1])*X;(Math.abs(u(R,L)-(u(...m)+(u(...T)-u(...m))*X))>.05||!r(R,L,u(R,L)))&&(I=!1)}if(I)break}let E=y(d),w=y(d+x),A=[(E[0]+w[0])/2,(E[1]+w[1])/2],v=r(A[0],A[1],u(A[0],A[1]));v&&(x>1||r(...E,u(...E))&&r(...w,u(...w)))&&n.line([E[0],u(...E)+p,E[1]],[w[0],u(...w)+p,w[1]],v,o.g,o.w),d+=x}};if(!o.only||o.only==="x")for(let b=c;b<=f+.01;b+=i)g(Math.round((h-l)/s),y=>[l+y*s,b]);if(!o.only||o.only==="z")for(let b=l;b<=h+.01;b+=o.gapZ||i)g(Math.round((f-c)/s),y=>[b,c+y*s]);n.wire=a}function Qr(n,t,e,i){let s=n.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(i&&(n.fc=i(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),n.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));n.fc=s}function Xl(n,t,e,i,s){let r=t.P.L,o=Math.ceil(r/i),a=4,l=(h,f)=>{let u=Zo(t.P,r*h/o,t.w*(f/a*2-1));return[u.x,e(u.x,u.z)+s,u.z]},c=Array.from({length:a+1},(h,f)=>l(0,f));for(let h=1;h<=o;h++){let f=Array.from({length:a+1},(u,p)=>l(h,p));for(let u=0;u<a;u++)n.quad(c[u],f[u],f[u+1],c[u+1]);c=f}for(let h of t.P.close?[]:[0,r]){let f=t.P.at(h),u=Math.max(2,Math.ceil(t.w/i)),p=(g,b)=>{let y=t.w*g/u,d=b*Math.PI/8,x=f[0]+Math.cos(d)*y,E=f[1]+Math.sin(d)*y;return[x,e(x,E)+s,E]};for(let g=0;g<u;g++)for(let b=0;b<16;b++)n.quad(p(g,b),p(g,b+1),p(g+1,b+1),p(g+1,b))}}var Qs=(n,t)=>n.map(e=>Math.max(0,Math.min(1,e*(1+t))));function rm(n,t,e,i,s){let{nx:r,nz:o,h:a}=t,l=n.wire;n.wire=!0;for(let c=0;c<o-1;c++)for(let h=0;h<r-1;h++){let f=t.x0+h*t.step,u=t.z0+c*t.step,p=a[c*r+h],g=a[c*r+h+1],b=a[(c+1)*r+h],y=a[(c+1)*r+h+1],d=[[[f,p,u],[f,b,u+t.step],[f+t.step,g,u]],[[f+t.step,g,u],[f,b,u+t.step],[f+t.step,y,u+t.step]]];for(let x of d){let E=Math.min(x[0][1],x[1][1],x[2][1]),w=Math.max(x[0][1],x[1][1],x[2][1]);for(let A=Math.ceil(E/e);A*e<w;A++){let v=A*e+1e-4,m=[];for(let T=0;T<3;T++){let I=x[T],U=x[(T+1)%3];if(I[1]<v!=U[1]<v){let X=(v-I[1])/(U[1]-I[1]);m.push([I[0]+(U[0]-I[0])*X,v+.05,I[2]+(U[2]-I[2])*X])}}if(m.length===2){let T=i(m[0][0],m[0][2],v,A);T&&n.line(m[0],m[1],T,0,A%5===0?s||1.3:.8)}}}}n.wire=l}var Z_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},om=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Array.isArray(e)?e.map(ke):ke(e)])),$_={night:om({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:om({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},As=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],am=(n,t,e,i,s,r)=>s*Math.exp(-((n-e)**2+(t-i)**2)/(r*r)),t2=n=>{if(n<=As[0][0])return As[0][1];for(let t=1;t<As.length;t++)if(n<As[t][0]){let[e,i]=As[t-1],[s,r]=As[t];return i+(r-i)*(n-e)/(s-e)}return As[As.length-1][1]},cm=(n,t)=>{let e=0;for(let i=-2;i<=2;i++)e+=t2(t+i*7)/5;return e+am(n,t,-150,18,15,44)+am(n,t,246,268,6,24)},Vn=[-176,-76,276],ta=n=>240+52*Math.exp(-(((n-246)/32)**2)),mn=222,Je=2.2,e2=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function of(n){let t=Object.fromEntries(Object.entries(Z_[n?"dawn":"night"]).map(([M,S])=>[M,typeof S=="string"?ke(S):S])),e=Or(11),i=new Oe,s=new Oe,r=!!n,o=t.S=$_[n?"dawn":"night"],a=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[i,s])M.sur=new Map([[t.ink,o.metal],[t.dim,o.wood],[t.road,o.stone],[t.leaf,o.tree],[t.sea,o.hull],[t.sand,o.sand]]),M.trunk=o.trunk;let l=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],c=Vl([...e2.map(([M,S,B])=>({id:M,w:S,pts:B})),{id:"rail",rail:1,w:2.4,pts:[[-184,mn],[50,mn],[284,mn]],h:()=>Je}],cm,l),h=c.by("main"),f=M=>l.find(S=>S.id===M),u=(M,S)=>Math.sin(M*.07+1.3)*Math.cos(S*.055)*1.1+Math.sin(M*.023-S*.031)*1.6,p=(M,S)=>15*Rn((Math.max(-150-M,M-252,-48-S)-4)/44),g=Wr(-200,-100,300,305,2.5,(M,S)=>{let B=ta(M),C=Rn((S-B+12)/18),P=c.ground(M,S,cm(M,S)+u(M,S)*(1-C)+p(M,S),2.6,15);return P+(-1.4-P)*(S>B-12?C:0)}),b=g.at,y=Yr({g:9.8,drag:.02,at:b}),d=qr(),x=(M,S,B,C)=>y.solid(Object.assign({yaw:0,y0:S,y1:B},M,C?{thin:1}:{})),E=(M,S)=>S>196?3:M>70?2:1,w=(M,S,B)=>[M,S??b(M,B),B],A=(M,S,B,C)=>ee(M,b(M,S)+(C||0),S,B),v=(M,S,B)=>{let C=Zo(M,S,B);return C.y=b(C.x,C.z),C};Qr(i,g,(M,S)=>b(M,S)>-1.3||S<ta(M)+14,(M,S,B)=>{let C=c.near(M,S);return C.d<.6&&C.r.rail?o.bed:C.d<-1.6?o.road:B<1.5?o.sand:c.pad(M,S)<1?o.yard:Qs(o.grass,.06*Math.sin(M*.11)*Math.cos(S*.13)+.05*Math.sin(B*1.3))}),$o(i,g,[-200,-100,300,300],10,5,(M,S,B)=>B<-.6||c.near(M,S).d<1.6||c.pad(M,S)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let S=0;S<14;S++){let B=-260+M*16,C=236+S*16;C<ta(B)-26||(ve(i,[[B,0,C],[B,0,C+16],[B+16,0,C+16],[B+16,0,C]],o.sea,7),!(C<ta(B)-4)&&(i.wire=!0,i.line([B,0,C],[B+16,0,C],t.sea,7,.8),S<13&&i.line([B,0,C],[B,0,C+16],t.sea,7,.6),i.wire=!1))}let m=(M,S,B)=>c.around(M,S).every(C=>C.r===B||C.d>C.r.w-.1);i.fc=o.road;for(let M of c.roads)M.rail||Xl(i,M,b,2,.03);i.fc=null;for(let M of c.roads){if(M.rail)continue;let S=M.P.L,B=3;for(let C of[1,-1])for(let P=0;P<S-.1;P+=B){let G=v(M.P,P,M.w*C),j=v(M.P,Math.min(S,P+B),M.w*C);if(m((G.x+j.x)/2,(G.z+j.z)/2,M)){Pe(i,()=>i.line([G.x,G.y+.05,G.z],[j.x,j.y+.05,j.z],t.road,0,1.2));for(let[$,q]of[[0,.5],[.5,1]]){let tt=J=>{let K=v(M.P,Math.min(S,P+B*J),(M.w-.22)*C);return[K.x,K.y+.07,K.z]};pn(i,tt($),tt(q),.13,o.line)}}}if(M.w>=2.6)for(let C=1;C<S-2;C+=5){let P=v(M.P,C,0),G=v(M.P,C+2.4,0);m(P.x,P.z,M)&&m(G.x,G.z,M)&&(Pe(i,()=>i.line([P.x,P.y+.05,P.z],[G.x,G.y+.05,G.z],t.road,0,1)),pn(i,[P.x,P.y+.07,P.z],[G.x,G.y+.07,G.z],.14,o.line))}}let T=(M,S)=>{for(let B=0;B<6;B++){let C=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([P,G])=>{let j=v(c.by(M),S+P,-2.7+B*.98+G);return[j.x,j.y+.08,j.z]});ve(i,C,o.line),i.poly(C,t.road,!0,0,.9)}};for(let[M,S]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])T(M,S);for(let M of[mn-.55,mn+.55])for(let S=-184;S<284;S+=9)i.line([S,Je+.12,M],[S+9,Je+.12,M],t.ink,0,1.3),Ee(i,[S,Je+.08,M],[S+9,Je+.08,M],.06,o.metal);for(let M=-183;M<284;M+=1.5)Pe(s,()=>s.line([M,Je+.05,mn-1],[M,Je+.05,mn+1],t.dim,0,1.1)),pn(s,[M,Je+.06,mn-1],[M,Je+.06,mn+1],.24,o.wood);for(let[M,S]of[[-184,1],[284,-1]]){let B=ee(M,Je,mn,0);_e(i,B,-S*5,0,0,9,7.4,9,t.ink);let C=[];for(let P=0;P<=12;P++){let G=Math.PI*P/12;C.push(B(-S*.45,2.6+Math.sin(G)*2.6,-Math.cos(G)*2.6))}ve(i,[B(-S*.45,0,-2.6),...C,B(-S*.45,0,2.6)],o.space),i.poly([B(-S*.45,0,-2.6),...C,B(-S*.45,0,2.6)],t.lamp,!1,0,1.4),x({x:M-S*5,z:mn,hx:4.5,hz:4.5},0,Je+7.4)}let I=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,S]of I)for(let B of[1,-1]){let C=M+B*(S+.7),P=mn-B*3.6,G=ee(C,b(C,P),P,0);me(i,G,0,0,0,.09,.09,3.2,5,t.ink);for(let j of[1,-1]){let $=G(-.55,2.6-j*.35,-B*.14),q=G(.55,2.6+j*.35,-B*.14);i.line($,q,t.lamp,0,1.8),Ee(i,$,q,.07,t.lamp)}x({x:C,z:P,r:.14},b(C,P)-1,b(C,P)+3.2,1)}let U=52,X=M=>{let S=Math.floor(M/U),B=M-S*U,C=S%2?-1:1,P=K=>1-(1-K)**2,G=146,j=C>0?-206:306,$=C>0?306:-206,q=Math.abs(G-j)/13.5,tt=Math.abs($-G)/13.5,J;if(B<q)J=j+(G-j)*(B/q<.8?B/q*.8/.72:.8/.9+(1-.8/.9)*P((B/q-.8)/.2));else if(B<q+8)J=G;else if(B<q+8+tt){let K=(B-q-8)/tt;J=G+($-G)*(K<.2?K*K/.36:(.04+.4*(K-.2))/.36)}else return null;return{x:J,dir:C}};y.mover&&y.mover(M=>{let S=X(M);return S&&{x:S.x,y:Je,z:mn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,S=ee(146,M,214.6,Math.PI),B={x:146,z:226.6,hx:26,hz:1.7};Qi(i,s,S,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),x({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),Wi(i,(P,G)=>S(P,4.1+G,2.68),.55,16,o.light,0,1),qi(i,(P,G)=>S(P,4.1+G,2.7),.55,16,t.lamp,0,1.5),Ee(i,S(0,4.1,2.72),S(0,4.5,2.72),.025,o.space),Ee(i,S(0,4.1,2.72),S(.28,4.1,2.72),.03,o.space),i.line(S(0,4.1,2.7),S(0,4.5,2.7),t.lamp).line(S(0,4.1,2.7),S(.28,4.1,2.7),t.lamp);let C=ee(B.x,Je-1,B.z,0);_e(i,C,0,0,0,52,1.35,3.4,t.road),Pe(i,()=>i.line(C(-26,1.37,-1.2),C(26,1.37,-1.2),t.lamp,0,1.4)),pn(i,C(-26,1.38,-1.2),C(26,1.38,-1.2),.3,t.lamp),pn(i,C(-26,1.38,-1.66),C(26,1.38,-1.66),.08,o.line),x(B,Je-1.5,Je+.35);for(let P of[-20,-7,7,20])me(i,C,P,1.35,1.1,.1,.1,3,5,t.ink),x({x:146+P,z:B.z+1.1,r:.14},Je,Je+3.4,1);_e(i,C,0,4.35,.3,44,.2,3.4,t.ink);for(let P of[-13,0,13])Du(i,Yi(C,P,1.35,1,Math.PI),t.ink),x({x:146+P,z:B.z+1,hx:.85,hz:.3},Je+.3,Je+.8)}{let M=f("school"),S=M.h,B=ee(M.x-8,S,M.z,Math.PI/2);Qi(i,s,B,{w:42,d:8,fl:3,kind:3,g:1},t,e),x({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},S-1,S+9.2),_e(i,B,0,9.2,0,5,3.4,5,t.ink),Wi(i,(C,P)=>B(C,11+P,2.54),1.1,20,o.light,0,1),qi(i,(C,P)=>B(C,11+P,2.55),1.1,20,t.lamp,0,1.5),Ee(i,B(0,11,2.58),B(0,11.8,2.58),.05,o.space),Ee(i,B(0,11,2.58),B(-.5,10.8,2.58),.06,o.space),i.line(B(0,11,2.55),B(0,11.8,2.55),t.lamp,0,1.5).line(B(0,11,2.55),B(-.5,10.8,2.55),t.lamp,0,1.5);for(let C of[0,1]){let P=[];for(let G=0;G<40;G++){let j=G/40*6.2832,$=Math.cos(j),q=Math.sin(j);P.push([M.x+6.5+$*(5+C),S+.06,M.z+q*(5+C)+Math.sign(q)*12])}Pe(i,()=>i.poly(P,t.road,!0)),P.forEach((G,j)=>pn(i,G,P[(j+1)%40],.12,o.line))}for(let C of[1,-1]){let P=ee(M.x+6.5,S,M.z+C*10,0);for(let G of[-1.6,1.6])Ee(i,P(G,0,0),P(G,2,0),.05,o.white,0,5),i.line(P(G,0,0),P(G,2,0),t.ink,0,1.4).line(P(G,2,0),P(G,0,C),t.dim),x({x:M.x+6.5+G,z:M.z+C*10,r:.08},S,S+2,1);Ee(i,P(-1.6,2,0),P(1.6,2,0),.05,o.white,0,5),i.line(P(-1.6,2,0),P(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),S=ee(M.x,M.h,M.z,.5),B=(C,P,G,j,$,q)=>{let tt=S(C,0,P);x({x:tt[0],z:tt[2],hx:G,hz:j,yaw:.5+(q||0)},M.h-.5,M.h+$)};Od(i,Yi(S,-4.5,0,-2,.2),3,.8,t.warm),B(-4.5,-2,1.2,1.2,2.4,.2),kd(i,Yi(S,3.5,0,-5,0),t.ink,t.dim);for(let C of[1.3,5.7])for(let P of[-6,-4]){let G=S(C,0,P);x({x:G[0],z:G[2],r:.08},M.h,M.h+2,1)}Hd(i,Yi(S,4,0,2,0),t.lamp),B(4,1.7,.4,.4,2.1);{let C=S(4,0,3.5);y.solid({x:C[0],z:C[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}Wi(i,(C,P)=>S(-3+C,.09,4.5+P),2,18,o.sand),ui(i,(C,P,G)=>S(-3+C,.08+G,4.5+P),1.95,2.15,.16,18,o.stone),qi(i,(C,P)=>S(-3+C,.12,4.5+P),2,18,t.dim);for(let[C,P,G]of[[-8,3,1.9],[0,8,3.1]])Du(i,Yi(S,C,0,P,G),t.ink),B(C,P,.85,.3,.46,G);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let R=f("shrine"),L=(()=>{let M=[-119,56],S=[R.x+6,R.z+9],B=[];for(let C=0;C<=10;C++){let P=C/10;B.push([M[0]+(S[0]-M[0])*P,M[1]+(S[1]-M[1])*P])}return B})();{let[M,S]=[L[0],L[10]],B=Math.atan2(S[0]-M[0],S[1]-M[1]),C=Math.hypot(S[0]-M[0],S[1]-M[1]),P=Math.cos(B),G=Math.sin(B),j=(q,tt)=>{let J=M[0]+G*q+P*tt,K=M[1]+P*q-G*tt;return[J,b(J,K)+.06,K]};for(let q=3;q<C;q+=1.1){let tt=Math.min(C,q+1.1),J=(it,at)=>[it[0],it[1]+at,it[2]];for(let[it,at]of[[-1.6,0],[0,1.6]])ve(i,[j(q,it),j(q,at),j(tt,at),j(tt,it)],o.path),ve(i,[J(j(q,it),.03),J(j(q,at),.03),J(j(q+.3,at),.03),J(j(q+.3,it),.03)],o.stone);let K=Math.round(q/1.1)%2?s:i;Pe(K,()=>K.line(j(q,-1.6),j(q,1.6),t.road,0,.9))}for(let q of[-1.6,1.6])for(let tt=3;tt<C;tt+=2.5){let J=j(tt,q),K=j(Math.min(C,tt+2.5),q);Pe(i,()=>i.line(J,K,t.road)),Ee(i,J,K,.12,o.stone)}for(let q=0;q<5;q++){let tt=j(5+q*(C-7)/4,0),J=ee(tt[0],tt[1]-.2,tt[2],B);rn(i,o.torii,()=>ul(i,J,1.25,t.warm,1));for(let K of[-2.12,2.12]){let it=J(K,0,0);x({x:it[0],z:it[2],r:.22},it[1]-1,it[1]+4,1)}}d.take({x:(M[0]+S[0])/2,z:(M[1]+S[1])/2,hx:3.4,hz:C/2,yaw:B});let $=ee(R.x-2,R.h,R.z-4,B+Math.PI);_e(i,$,0,0,0,7,.35,5.4,t.ink),x({x:R.x-2,z:R.z-4,hx:3.5,hz:2.7,yaw:B+Math.PI},R.h-1,R.h+.35),Qi(i,s,Yi($,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let q=$(0,0,-.6);x({x:q[0],z:q[2],hx:2.5,hz:1.5,yaw:B+Math.PI},R.h,R.h+3.5)}d.take({x:R.x,z:R.z,hx:9,hz:9})}{let M=f("cape"),S=249,B=270,C=b(S,B),P=ee(S,C-.3,B,0);for(let G=0;G<5;G++)me(i,P,0,G*2.6,0,2.4-.18*G,2.22-.18*G,2.6,12,0,{fc:G%2?o.torii:o.white});me(i,P,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let G=1;G<5;G++)qi(i,(j,$)=>P(j,G*2.6,$),2.4-.9*G/5,12,t.dim);me(i,P,0,13,0,2.2,2.2,.3,12,t.ink),rn(i,o.light,()=>me(i,P,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),me(i,P,0,15.5,0,1.5,.05,1.3,8,t.ink),x({x:S,z:B,r:2.4},C-2,C+17),d.take({x:S,z:B,hx:5,hz:5})}let O=f("fair"),_={x:O.x,y:O.h+17,z:O.z,r:14.5};{let M=ee(O.x,O.h,O.z,0);for(let S of[-2.4,2.4])for(let B of[1,-1])Ee(i,M(B*6,0,S),M(0,17,S),.28,o.metal,0,6,.18),i.line(M(B*6,0,S),M(0,17,S),t.ink,0,1.6),x({x:O.x+B*6,z:O.z+S,r:.3},O.h-1,O.h+3,1);Ee(i,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),i.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),_e(i,M,0,0,0,5,.35,4,t.road),x({x:O.x,z:O.z,hx:2.5,hz:2},O.h-1,O.h+.35),d.take({x:O.x,z:O.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},S=ee(M.x,0,243,0);_e(i,S,0,-2.5,-3.5,84,4.2,21,t.road),x(M,-3,1.7);for(let C=-36;C<=36;C+=12)me(i,S,C,1.7,6.2,.22,.3,.5,6,t.ink),x({x:M.x+C,z:249.2,r:.3},1.6,2.2,1);for(let[C,P]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])dl(i,ee(M.x+C,0,254.4+P,Math.PI/2),P,t,7);let B=ee(-134,0,262,0);_e(i,B,0,-2.5,0,4.4,4.2,38,t.ink),x({x:-134,z:262,hx:2.2,hz:19},-3,1.7),me(i,B,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),x({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let D=312;{let S=D-229,B=ee(60,0,229+S/2,0);_e(i,B,0,1.1,0,6.4,.3,S,t.road),x({x:60,z:229+S/2,hx:3.2,hz:S/2},.9,1.4);for(let P=231;P<D;P+=2)Pe(s,()=>s.line([56.8,1.42,P],[63.2,1.42,P],t.dim)),pn(s,[56.8,1.415,P],[63.2,1.415,P],.07,o.wood);for(let P=237;P<D;P+=8)for(let G of[57.2,62.8])me(i,ee(G,-3,P,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let C=(P,G,j)=>{i.line([P,2.3,G],[P,2.3,j],t.ink).line([P,1.85,G],[P,1.85,j],t.dim);for(let $=G;$<=j;$+=4)i.line([P,1.4,$],[P,2.3,$],t.ink);x({x:P,z:(G+j)/2,hx:.06,hz:(j-G)/2},1.3,2.3,1)};C(56.9,256,D),C(63.1,256,276),C(63.1,282,D),i.line([56.9,2.3,D],[63.1,2.3,D],t.ink).line([56.9,1.85,D],[63.1,1.85,D],t.dim),x({x:60,z:D,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([P,G],j)=>{let $=1.15+j%2*.25,q=j===3?2.1:1.15;me(i,ee(P,-1.6,G,0),0,0,0,q*1.05,q,1.6+$,8,t.ink),x({x:P,z:G,r:q},-2,$)})}let z=[];{let M=R.h,S=R.x+2,B=R.z+3;z.push({x:S,y:M,z:B,from:[...c.way([0,42],L[0]),...L.map(([C,P])=>[C,b(C,P),P])]})}{let M=c.by("mise"),S=M.near(166,161).s,B=v(M,S,15),C=B.yaw-Math.PI/2,P=B.y,G=ee(B.x,P,B.z,C);for(let tt of[-3.4,3.4]){_e(i,G,tt,-1.5,1.5,.4,4.2,10,t.ink);let J=G(tt,0,1.5);x({x:J[0],z:J[2],hx:.2,hz:5,yaw:C},P-1.5,P+2.7)}{_e(i,G,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let tt=G(0,0,-3.6);x({x:tt[0],z:tt[2],hx:3.6,hz:.2,yaw:C},P-1.5,P+2.7)}let j=G(0,0,-1.2),$=G(0,0,11),q=G(0,0,14.5);z.push({x:j[0],y:b(j[0],j[2]),z:j[2],from:[...c.way([100,172],[q[0],q[2]]),[q[0],b(q[0],q[2]),q[2]],[$[0],b($[0],$[2]),$[2]],G(0,0,5)]});for(let tt=0;tt<3;tt++)for(let J=0;J<6;J++){let K=G(-2.65+J*1.06+tt%2*.1,0,4.4);y.box(K[0],b(K[0],K[2])+tt*.92,K[2],.46,.45,.46,C,{col:t.warm})}d.take({x:B.x,z:B.z,hx:5,hz:8,yaw:C})}z.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(B,C,P)=>{let G=h.near(C,P).p;return{name:B,x:C,y:b(C,P),z:P,from:[...c.way([G[0],G[1]],[C,P]),[C,b(C,P),P]]}},S=Object.assign(z[0],{name:"\u795E\u793E"});z.splice(0,3,M("\u99C5",152,206),S,M("\u5B66\u6821",-37,137))}let V=(M,S,B,C)=>{let P=C===3?12+e()*4:C===2?11:7+e()*2.4,G=C===3?10:C===2?8:6.6+e()*1.6,j=S+P/2,$=v(M.P,j,B*(M.w+1.9+G/2+e()*(C===1?.2:1.6))),q=$.yaw-B*Math.PI/2,tt={x:$.x,z:$.z,hx:P/2,hz:G/2,yaw:q};if(j+P/2>M.P.L+2||$.z>ta($.x)-26||$.z>214&&$.z<230)return 0;let J=d.pts(tt,.4);if(J.some(([ut,yt])=>c.near(ut,yt).d<1.3)||c.pad($.x,$.z)<1||!d.free(tt,1))return 0;let K=J.map(([ut,yt])=>b(ut,yt)),it=Math.min(...K)-.3,at=Math.max(...K)-it;if(at>4)return 0;let ot=C===3?4+(e()*4|0):C===2?3+(e()*2|0):e()<.15?1:2,dt=Qi(i,s,ee($.x,it,$.z,q),{w:P,d:G,fl:ot,kind:C,lift:at,g:E($.x,$.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:E($.x,$.z)},t,e);return x({x:$.x,z:$.z,hx:P/2,hz:G/2,yaw:q},it-1,it+dt+(C<2?.8:.6)),C===1&&x({x:$.x+Math.sin(q)*(G/2+.65),z:$.z+Math.cos(q)*(G/2+.65),hx:P/2,hz:.65,yaw:q,slope:-.5},it+at+2.05,it+at+2.65),d.take(tt),P};for(let M of c.roads){if(M.rail)continue;let S=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,B=M.id==="eki"||M.id==="ekimae"?.4:0;for(let C of[1,-1]){let P=5;for(;P<M.P.L-6;){let G=e(),j=G<S?1:G<S+B?3:G<S+B+.12?2:0,$=V(M,P,C,j);P+=$?$+1.4+e()*3.2:2.5}}}let W=(M,S,B)=>!d.at(M,S,B)&&c.near(M,S).d>.35&&c.pad(M,S)>0;for(let M of c.roads)if(!M.rail)for(let S=9;S<M.P.L-4;S+=25){let B=M.id==="main"||Math.round(S/25)%2?1:-1,C=v(M.P,S,B*(M.w+.8));if(!W(C.x,C.z,.3)||C.y<1)continue;let P=ee(C.x,C.y,C.z,B>0?C.yaw:C.yaw+Math.PI);a.push(fl(i,s,P,t,e()<.35?0:E(C.x,C.z),G=>[G[0],b(G[0],G[2])+.06,G[2]])),x({x:C.x,z:C.z,r:.1},C.y-1,C.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let S=c.roads.find(C=>C.id===M),B=null;for(let C=14;C<S.P.L-6;C+=28){let P=v(S.P,C,-(S.w+1));if(!W(P.x,P.z,.3)||P.y<1.2){B=null;continue}let G=ee(P.x,P.y,P.z,P.yaw);me(i,G,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),i.line(G(-.9,7.4,0),G(.9,7.4,0),t.ink).line(G(-.7,6.8,0),G(.7,6.8,0),t.ink),x({x:P.x,z:P.z,r:.16},P.y-1,P.y+8,1);let j=[-.8,0,.8].map($=>G($,7.45,0));B&&j.forEach(($,q)=>Vs(i,B[q],$,.8,6,t.dim,0,.8)),B=j}}let N=0;for(let M=0;M<260&&N<16;M++){let S=c.roads[e()*(c.roads.length-1)|0],B=e()<.5?1:-1,C=v(S.P,e()*S.P.L,B*(S.w+1.25)),P={x:C.x,z:C.z,hx:.95,hz:2.2,yaw:C.yaw};S.rail||C.z>214||d.pts(P,.2).some(([G,j])=>c.near(G,j).d<.15)||!d.free(P,.5)||Math.abs(b(C.x+Math.sin(C.yaw)*2,C.z+Math.cos(C.yaw)*2)-b(C.x-Math.sin(C.yaw)*2,C.z-Math.cos(C.yaw)*2))>.5||(zd(i,s,ee(C.x,C.y,C.z,C.yaw),[t.ink,t.warm,t.sea][N%3],t),x(P,C.y-.5,C.y+1.45),d.take(P),N++)}let H=0;for(let M=0;M<200&&H<9;M++){let S=c.roads[e()*(c.roads.length-1)|0],B=e()<.5?1:-1,C=v(S.P,e()*S.P.L,B*(S.w+.9)),P={x:C.x,z:C.z,hx:.5,hz:.35,yaw:C.yaw-B*Math.PI/2};S.rail||C.z>214||d.pts(P,.1).some(([G,j])=>c.near(G,j).d<.3)||!d.free(P,.4)||(Fd(i,s,ee(C.x,C.y,C.z,P.yaw),t),x(P,C.y-.5,C.y+1.85),d.take(P),H++)}{let M=null;for(let[S,B]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let C=b(S,B),P=Ud(i,ee(S,C-.3,B,Math.atan2(1,.2)),27,t.ink);x({x:S,z:B,r:2.6},C-2,C+24),d.take({x:S,z:B,hx:3.5,hz:3.5}),M&&P.forEach((G,j)=>Vs(i,M[j],G,5,10,t.dim,5,.8)),M=P}}for(let M=0,S=0;M<1500&&S<330;M++){let B=-190+e()*480,C=-92+e()*320,P=c.near(B,C).d,G=b(B,C),j=Math.max(-154-B,B-256,-40-C)>0;if(P<3||G<1.6||d.at(B,C,1.6)||c.pad(B,C)<1.5||C>212&&C<232||!j&&e()<.35)continue;let $=4+e()*3.4;Nd(i,ee(B,G-.15,C,e()*6),$,t.leaf),x({x:B,z:C,r:.24},G-1,G+$*.9,1),d.take({x:B,z:C,hx:.5,hz:.5}),S++}{let M=(S,B)=>{let C=Math.hypot(B[0]-S[0],B[1]-S[1]),P=Math.round(C/6),G=Math.atan2(B[0]-S[0],B[1]-S[1]),j=null;for(let $=0;$<=P;$++){let q=S[0]+(B[0]-S[0])*$/P,tt=S[1]+(B[1]-S[1])*$/P,J=b(q,tt);if(J<.6||Math.abs(tt-mn)<5){j=null;continue}if(i.line([q,J,tt],[q,J+1.15,tt],t.ink,0,1.3),Ee(i,[q,J-.2,tt],[q,J+1.15,tt],.09,o.wood),j){for(let K of[.5,1])i.line([j[0],j[1]+K,j[2]],[q,J+K,tt],t.ink),Ee(i,[j[0],j[1]+K,j[2]],[q,J+K,tt],.055,o.wood);x({x:(j[0]+q)/2,z:(j[2]+tt)/2,hx:.08,hz:C/P/2+.05,yaw:G},Math.min(j[1],J)-1,Math.max(j[1],J)+1.15,1)}j=[q,J,tt]}};M([Vn[0],236],[Vn[0],Vn[1]]),M([Vn[0],Vn[1]],[Vn[2],Vn[1]]),M([Vn[2],Vn[1]],[Vn[2],286])}for(let[M,S]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let B=v(h,M,S);y.box(B.x,B.y,B.z,.2,.36,.2,B.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,S,B]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])y.ball(M,b(M,S),S,B,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,S,B]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let C=0;C<B;C++){let P=M+C%3*1,G=S+C%3*.1,j=y.floor(P,G,9e3,0);y.box(P,j+(C/3|0)*.72,G,.38,.35,.38,.1*(C%3),{col:o.wood})}if(r){let M=(S,B)=>[60+S,40+B,520];Wi(i,M,32,40,o.sign,5,1),i.ring(M,32,48,t.warm,5,2.4),i.ring(M,26,48,t.lamp,5,1.4);for(let S=0;S<24;S++){let B=S/24*6.283,C=S%2?43:51;ve(i,[M(Math.cos(B-.03)*37,Math.sin(B-.03)*37),M(Math.cos(B)*C,Math.sin(B)*C),M(Math.cos(B+.03)*37,Math.sin(B+.03)*37)],o.sign,5,1),i.line(M(Math.cos(B)*37,Math.sin(B)*37),M(Math.cos(B)*C,Math.sin(B)*C),t.lamp,5,1.6)}}else{for(let B=0;B<300;B++){let C=e()*6.283,P=.1+e()*1.3,G=420,j=Math.sin(C)*Math.cos(P)*G+50,$=Math.sin(P)*G,q=Math.cos(C)*Math.cos(P)*G+100,tt=.5+e()*1.1;ve(i,[[j-tt,$,q],[j,$-tt,q],[j+tt,$,q],[j,$+tt,q]],o.white,5,1),i.line([j-tt,$,q],[j+tt,$,q],t.road,5,1).line([j,$-tt,q],[j,$+tt,q],t.road,5,1)}let M=(B,C)=>[-90+B,150+C,480],S=[];for(let B=0;B<=20;B++){let C=-1.57+B/20*Math.PI;S.push(M(Math.cos(C)*20,Math.sin(C)*20))}for(let B=20;B>=0;B--){let C=-1.57+B/20*Math.PI;S.push(M(Math.cos(C)*11,Math.sin(C)*20))}for(let B=0;B<20;B++)ve(i,[S[B],S[B+1],S[40-B],S[41-B]],t.lamp,5,1);i.poly(S,t.lamp,!0,5,1.6)}let k=v(h,h.near(100,172).s,0),F=n?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:b(0,3),z:3,yaw:0};return{mode:"run",P:y,pal:t,W:h,frame:i,fine:s,land:g,net:c,lights:n?[]:z,lamps:r?[]:a,props:y.props,start:F,gate:n?{x:k.x,y:k.y,z:k.z,yaw:k.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:n?"home":"real",center:[46,6,104],span:165,bound:M=>{let S=Math.max(Vn[0]+.4,Math.min(Vn[2]-.4,M.x)),B=Math.max(Vn[1]+.4,Math.min(D-.4,M.z));S===M.x&&B===M.z||(M.x=S,M.z=B,M.y=Math.max(M.y,b(S,B)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,S,B,C,P])=>({name:M,x:S,z:B,at:[C,P],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,S,B,C){let P=(at,ot,dt,ut)=>M.line(at,ot,dt,ut),G=X(S),j=1e9;if(G){for(let at of[-8.7,8.7]){let ot=G.x+at;if(ot>-190&&ot<290){let dt=ee(ot,Je,mn,0);ml(C.fill,dt,t),C.dev&&pl(P,dt,t.ink,t.lamp)}}j=G.x}for(let[at,ot]of I){let dt=G?(j-at)*G.dir:99,ut=dt>-75&&dt<22,yt=ut?.02:1.25;for(let It of[1,-1]){let Lt=at+It*(ot+.7),et=mn-It*3.6,At=b(Lt,et)+.9,Et=6,Vt=vt=>[Lt-It*Math.cos(yt)*(ot*2+.4)*vt/Et,At+Math.sin(yt)*(ot*2+.4)*vt/Et,et];for(let vt=0;vt<Et;vt++)Ee(C.fill,Vt(vt),Vt(vt+1),.05,vt%2?o.space:t.lamp);if(C.dev&&P(Vt(0),Vt(Et),t.warm,1.8),ut){for(let vt of[0,1])if(Math.floor(S*2.4)%2===vt){let de=(Yt,Gt)=>[Lt+(vt?.4:-.4)+Yt,At+1.1+Gt,et-It*.15];Wi(C.shine,de,.16,10,t.warm),C.dev&&C.ring(de,.16,8,t.warm,2.4)}}}}let{x:$,y:q,z:tt,r:J}=_,K=S*.06,it=12;for(let at of[-1.4,1.4]){let ot=(dt,ut,yt)=>[$+dt,q+ut,tt+at+(yt||0)];ui(C.fill,ot,J-.18,J+.18,.24,36,t.lamp),ui(C.fill,ot,J*.62-.08,J*.62+.08,.12,24,o.metal),C.dev&&(C.ring(ot,J,36,t.lamp,1.4),C.ring(ot,J*.62,24,t.ink,.9))}for(let at=0;at<it;at++){let ot=K+at/it*6.2832,dt=Math.cos(ot),ut=Math.sin(ot),yt=Et=>[$+dt*J,q+ut*J,tt+Et];Ee(C.fill,yt(-1.4),yt(1.4),.09,t.lamp);for(let Et of[-1.4,1.4])Ee(C.fill,[$,q,tt+Et],yt(Et),.07,o.metal),C.dev&&P([$,q,tt+Et],yt(Et),t.ink,.9);let It=$+dt*J,Lt=q+ut*J-.4,et=[o.torii,t.lamp,o.awns[1]][at%3],At=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Et,Vt,vt])=>[It+Et,Lt+Vt,tt+vt]);rn(C.fill,et,()=>{for(let[Et,Vt,vt,de]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])C.fill.quad(At[Et],At[Vt],At[vt],At[de])});for(let Et of[-.83,.83])ve(C.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([Vt,vt])=>[It+Vt,Lt+vt,tt+Et]),o.light);if(C.dev)for(let Et of[-.8,.8])M.poly([[It-.8,Lt,tt+Et],[It+.8,Lt,tt+Et],[It+1,Lt-1.7,tt+Et],[It-1,Lt-1.7,tt+Et]],at%2?t.warm:t.road,1,1);if(C.dev)for(let[Et,Vt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])P([It+Et,Lt+Vt,tt-.8],[It+Et,Lt+Vt,tt+.8],at%2?t.warm:t.road,1)}if(!r&&C.dev){let at=S*.5,ot=249,dt=270,ut=b(249,270)+14.2;for(let yt of[0,Math.PI])for(let It of[-.05,0,.05])P([ot,ut,dt],[ot+Math.sin(at+yt+It)*90,ut+1+It*40,dt+Math.cos(at+yt+It)*90],C.mix(t.bg,t.lamp,.4),1)}},route:(M,S)=>{let B=[],C=Math.sign(S-M)||1;for(let P=M+4*C;(S-P)*C>0;P+=5*C){let G=h.at(P);B.push([G[0],G[2],G[1]])}return B}}}var Tt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([n,t])=>[n,ke(t)]));Object.assign(Tt,{fog:.0034,day:1});var ea=(n,t,e,i,s,r)=>s*Math.exp(-((n-e)**2+(t-i)**2)/(r*r)),af=224,re=Tt.S=Object.fromEntries(Object.entries({walls:["#c8553d","#b84a36"],roofs:["#5d4a4a"],grass:"#7dbb68",red:"#d08f69",green:"#5fa25b",blue:"#8fb5dc",sand:"#e6cb86",road:"#dcc291",line:"#fff8e6",sea:"#4fb0df",rock:"#a59bb0",tower:"#f4eee0",gate:"#8a7fc4",blade:"#fdfaf0",trunk:"#8a6748",leafRed:"#d8573a",leafGreen:"#3f9457",leafBlue:"#4f8be0",deck:"#c79a62",bridge:"#ee6b2f",soil:"#9b7350",glass:"#6c8596",light:"#ffe9b0",door:"#6d4738",white:"#ffffff",wood:"#b98a55",metal:"#7d8a86",isle:"#8f7f76"}).map(([n,t])=>[n,Array.isArray(t)?t.map(ke):ke(t)]));Tt.light={sun:[.5,.72,.42],c:[.52,.47,.38],sky:[.62,.66,.74],gnd:[.5,.52,.48]};var lm=(n,t)=>{let e=Math.max(0,Math.min(1,(n+300)/158)),i=-8+Math.sin(e*3)*6,s=Math.max(0,n+142);return Math.hypot(s,Math.abs(t-i))},hm=(n,t)=>{let e=Math.hypot(n,t);return Rn(1-(e-182)/56)*(6.5+ea(n,t,0,8,24,56)+ea(n,t,-104,-72,17,46)+ea(n,t,70,-122,11,48)+ea(n,t,142,62,8,36)+ea(n,t,-120,84,8,34)+Math.sin(n*.045)*Math.cos(t*.05+1)*2+Math.sin(n*.02+t*.027)*1.8)-2.6},ze=9,n2=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function um(){let n=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:ze},{id:"hn",x:-186,z:-47,r:3.5,h:ze}],t=(R,L)=>{let O=0;for(let[z,V]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])O+=hm(R+z,L+V)/5;let _=Math.max(1.6,O),D=Rn(1-(Math.min(Math.hypot(R+186,L-34),Math.hypot(R+186,L+50))-4)/40);return _+(ze-_)*D},e=Vl(n2.map(([R,L,O])=>({id:R,w:L,pts:O})),t,n),i=e.by("loop"),s=i.L,r=Or(5),o=new Oe,a=new Oe,l=R=>n.find(L=>L.id===R),c=qr(),h=Wr(-268,-268,268,268,4,(R,L)=>{let O=Math.max(-2.6,e.ground(R,L,hm(R,L),1.6,17)),_=lm(R,L),D=Rn((_-13)/12);return R>-132?O:-3+(O+3)*D}),f=h.at,u=Yr({g:5.2,drag:.01,at:f}),p=(R,L,O)=>{let _=Zo(R,L,O);return _.y=f(_.x,_.z),_},g=(R,L,O,_)=>u.solid(Object.assign({yaw:0,y0:L,y1:O},R,_?{thin:1}:{})),b=(R,L,O,_)=>ee(R,f(R,L)+(_||0),L,O||0),y=(R,L)=>{let O=Math.hypot(R+104,L+72),_=Math.hypot(R-46,L+128),D=Math.hypot(R-152,L-40),z=Math.min(O,_,D);return z>78?null:z===O?Tt.red:z===_?Tt.green:Tt.blue},d=(R,L,O)=>R.map((_,D)=>_+(L[D]-_)*O);for(let R of[o,a])R.sur=new Map([[Tt.ink,re.metal],[Tt.dim,re.metal],[Tt.road,re.deck],[Tt.lamp,re.bridge],[Tt.green,re.leafGreen],[Tt.red,re.leafRed],[Tt.blue,re.leafBlue],[Tt.rock,re.rock]]),R.trunk=re.trunk;let x=(R,L)=>{let O=y(R,L);return O===Tt.red?re.red:O===Tt.green?re.green:O===Tt.blue?re.blue:re.grass};Qr(o,h,(R,L)=>f(R,L)>-2.55||Math.hypot(R,L)<240,(R,L,O)=>e.near(R,L).d<-2.2?re.road:O<1.1?re.sand:e.pad(R,L)<.5&&Math.hypot(R-72,L-84)<20?re.soil:Qs(x(R,L),.05*Math.sin(R*.09)*Math.cos(L*.1)+.06*Math.sin(O*.9)));{let R=(L,O,_)=>{if(_<-.3||e.near(L,O).d<.4)return null;let D=y(L,O);return D?d(Tt.dim,D,.34):Tt.dim};$o(o,h,[-240,-240,240,240],6,6,R,{only:"x",max:3,up:.05}),$o(o,h,[-240,-240,240,240],24,6,R,{only:"z",max:3,up:.05})}for(let L=-16;L<16;L++)for(let O=-16;O<16;O++){let _=L*28,D=O*28;if(f(_,D)>.5&&f(_+28,D)>.5&&f(_,D+28)>.5&&f(_+28,D+28)>.5)continue;let z=28/2;for(let[V,W]of[[0,0],[z,0],[0,z],[z,z]])ve(o,[[_+V,0,D+W],[_+V,0,D+W+z],[_+V+z,0,D+W+z],[_+V+z,0,D+W]],re.sea,7);o.wire=!0,o.line([_,0,D],[_+28,0,D],Tt.sea,7,.8).line([_,0,D],[_,0,D+28],Tt.sea,7,.6),o.wire=!1}let E=(R,L,O)=>e.around(R,L).every(_=>_.r===O||_.d>_.r.w-.1);o.fc=re.road;for(let R of e.roads)Xl(o,R,f,1.6,.09);o.fc=null;for(let R of e.roads){let L=R.P.L,O=R.id==="loop";for(let _ of[1,-1])for(let D=0;D<L-.1;D+=4){let z=p(R.P,D,R.w*_),V=p(R.P,Math.min(L,D+4),R.w*_);if(E((z.x+V.x)/2,(z.z+V.z)/2,R)){Pe(o,()=>o.line([z.x,z.y+.12,z.z],[V.x,V.y+.12,V.z],Tt.road,0,O?1.6:1.2));for(let[W,N]of[[0,.5],[.5,1]]){let H=k=>{let F=p(R.P,Math.min(L,D+4*k),(R.w-.12)*_);return[F.x,F.y+.13,F.z]};pn(o,H(W),H(N),.2,re.deck)}}}for(let _=2;_<L-3;_+=O?8:12){let D=p(R.P,_,0),z=p(R.P,_+2.4,0);E(D.x,D.z,R)&&(Pe(o,()=>o.line([D.x,D.y+.12,D.z],[z.x,z.y+.12,z.z],Tt.road,0,1)),pn(o,[D.x,D.y+.14,D.z],[z.x,z.y+.14,z.z],.16,re.line))}}{let D=ee(-186,0,-8,0),z=2.6;_e(o,D,0,ze-.4,0,z*2,.4,81,Tt.road),g({x:-186,z:-8,hx:z,hz:78/2+1.5},ze-.5,ze);for(let V=-78/2;V<78/2;V+=2)Pe(a,()=>a.line(D(-z,ze+.02,V),D(z,ze+.02,V),Tt.road,0,.7)),pn(a,D(-z,ze+.03,V),D(z,ze+.03,V),.08,re.trunk);for(let V of[1,-1]){g({x:-186+V*(z+.05),z:-8,hx:.08,hz:78/2+1},ze-.5,ze+1.1,1),o.line(D(V*z,ze+1.1,-78/2-1),D(V*z,ze+1.1,78/2+1),Tt.lamp,0,1.3),Ee(o,D(V*z,ze+1.1,-78/2-1),D(V*z,ze+1.1,78/2+1),.07,re.bridge);let W=[-78/2+13,78/2-13];for(let k of W)_e(o,D,V*(z+.45),-4,k,.7,ze+15,.9,Tt.lamp,0,1.3),g({x:-186+V*(z+.45),z:-8+k,hx:.35,hz:.45},-5,ze+11,1);let N=k=>D(V*(z+.1),ze+10.6,k),H=k=>D(V*(z+.1),ze+.6,k);Vs(o,N(W[0]),N(W[1]),8.6,16,Tt.lamp,0,1.6),Vs(o,H(-78/2-4),N(W[0]),.6,4,Tt.lamp,0,1.6),Vs(o,N(W[1]),H(78/2+4),.6,4,Tt.lamp,0,1.6);for(let k=1;k<16;k++){let F=k/16,M=W[0]+(W[1]-W[0])*F,S=ze+10.6-8.6*4*F*(1-F);o.line(D(V*(z+.1),S,M),D(V*z,ze,M),Tt.ink,0,.8)}}for(let V of[-78/2+13,78/2-13])for(let W of[ze+5.2,ze+10.4])_e(o,D,0,W,V,z*2+1.4,.4,.5,Tt.lamp)}let w=[],A=(R,L)=>{let O=p(R,L,0);w.push({x:O.x,y:O.y+1.5,z:O.z,yaw:O.yaw,r:2.5})};for(let[R,L]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let O=e.by(R),_=p(O,L,0),D=ee(_.x,0,_.z,_.yaw),z=D(0,0,-3.6),V=D(0,0,3.6),W=f(z[0],z[2])+.03,N=f(V[0],V[2])+.03,H=Math.max(W,N,_.y)+1.45,k=2.1;for(let[F,M]of[[-1,W],[1,N]]){let S=[[-k,M,F*3.6],[k,M,F*3.6],[k,H,0],[-k,H,0]].map(P=>D(...P)),B=[[-k,M-1,0],[k,M-1,0],[-k,M-1,F*3.6],[k,M-1,F*3.6]].map(P=>D(...P));o.fc=re.bridge,o.quad(S[0],S[1],S[2],S[3]).quad(S[0],S[3],B[0],B[2]).quad(S[1],S[2],B[1],B[3]),o.fc=null,o.poly(S,Tt.lamp,!0,0,1.6);let C=D(0,0,F*1.8);u.solid({x:C[0],z:C[2],hx:k,hz:1.8,yaw:_.yaw+(F>0?Math.PI:0),y0:M-1.5,y1:M,slope:H-M});for(let P=1;P<3;P++){let G=$=>M+(H-M)*(1-$/3.6)+.05,j=P*1.2;Pe(o,()=>o.poly([D(-1.1,G(j+.7),F*(j+.7)),D(0,G(j),F*j),D(1.1,G(j+.7),F*(j+.7))],Tt.lamp,!1,0,1.6));for(let $ of[-1,1])ve(o,[D(0,G(j),F*j),D($*1.3,G(j+.8),F*(j+.8)),D($*1.3,G(j+.45),F*(j+.45)),D(0,G(j-.35),F*(j-.35))],re.white)}}A(O,L-24),c.take({x:_.x,z:_.z,hx:2.5,hz:4,yaw:_.yaw})}for(let[R,L]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])A(e.by(R),L);let v=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([R,L,O])=>{let _=f(R,L),D=15*O,z=ee(R,_-.3,L,0);me(o,z,0,0,0,1.6*O,.8*O,D,8,Tt.ink,{fc:re.tower}),me(o,z,0,D,0,1*O,.1,1.5*O,8,Tt.ink,{fc:re.leafRed}),ve(o,[z(-.5,.3,1.62*O),z(-.5,2.4,1.5*O),z(.5,2.4,1.5*O),z(.5,.3,1.62*O)],re.door),o.poly([z(-.5,.3,1.6*O),z(-.5,2.4,1.5*O),z(.5,2.4,1.5*O),z(.5,.3,1.6*O)],Tt.lamp),g({x:R,z:L,r:1.65*O},_-2,_+D+1),c.take({x:R,z:L,hx:2.5*O,hz:2.5*O});let V=new Oe;for(let W=0;W<4;W++){let N=W*Math.PI/2,H=Math.cos(N),k=Math.sin(N),F=(M,S)=>[(M*H-S*k)*O,(M*k+S*H)*O,0];ve(V,[F(.12,1.5),F(1.7,1.5),F(1.7,8),F(.12,8)],re.blade),Ee(V,F(0,0),F(0,8.1),.1*O,re.trunk),V.line(F(0,0),F(0,8),Tt.lamp,0,1.4).poly([F(0,1.5),F(1.7,1.5),F(1.7,8),F(0,8)],Tt.lamp);for(let M=1;M<6;M++)V.line(F(0,1.5+M*1.08),F(1.7,1.5+M*1.08),Tt.lamp,0,.7)}return{frame:V,x:R,y:_+D-.4,z:L+1.6*O,yaw:0,v:.35+.05*O*(R%5)}});{let R=l("big"),L=ee(R.x,R.h,R.z,0);me(o,L,0,-.5,0,2,1.1,9,9,Tt.rock,{fc:re.trunk});for(let O=0;O<6;O++){let _=O/6*6.283;Ee(o,L(Math.cos(_)*1.6,.5,Math.sin(_)*1.6),L(Math.cos(_)*4,-.1,Math.sin(_)*4),.4,re.trunk,0,5,.12),o.line(L(Math.cos(_)*1.8,.2,Math.sin(_)*1.8),L(Math.cos(_)*4,0,Math.sin(_)*4),Tt.rock,0,1.5)}for(let[O,_,D,z]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])me(o,L,0,O,0,_,D,z,12,Tt.green,{nobase:O>7});g({x:R.x,z:R.z,r:1.9},R.h-1,R.h+9),c.take({x:R.x,z:R.z,hx:9,hz:9})}{let R=l("camp");for(let[L,O,_]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let D=ee(R.x+L,R.h,R.z+O,_),z=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(V=>D(...V));o.fc=[re.bridge,re.leafBlue,re.sand][(L+6)/6|0],o.quad(z[0],z[2],z[5],z[3]).quad(z[1],z[4],z[5],z[2]).tri(z[3],z[5],z[4]).tri(z[0],z[1],z[2]),o.fc=null,o.poly([z[0],z[1],z[2]],Tt.lamp,!0).poly([z[3],z[4],z[5]],Tt.lamp,!0).line(z[0],z[3],Tt.lamp).line(z[1],z[4],Tt.lamp).line(z[2],z[5],Tt.lamp,0,1.4).line(z[2],D(0,0,2),Tt.lamp),g({x:R.x+L,z:R.z+O,hx:1.3,hz:2,yaw:_},R.h-1,R.h+1.8)}for(let L=0;L<8;L++){let O=L/8*6.283;_e(o,ee(R.x+Math.cos(O)*1.1,R.h,R.z+Math.sin(O)*1.1,O),0,-.1,0,.35,.35,.35,Tt.rock)}g({x:R.x,z:R.z,r:1.2},R.h-1,R.h+.25);for(let L=0;L<5;L++){let O=L/5*6.283;Ee(o,[R.x+Math.cos(O)*.7,R.h,R.z+Math.sin(O)*.7],[R.x,R.h+.7,R.z],.09,re.trunk),o.line([R.x+Math.cos(O)*.7,R.h,R.z+Math.sin(O)*.7],[R.x,R.h+1.3,R.z],Tt.lamp,0,1.6)}rn(o,Tt.lamp,()=>me(o,ee(R.x,R.h,R.z,0),0,.1,0,.42,.02,1.25,5,0),1),c.take({x:R.x,z:R.z,hx:12,hz:12})}{let R=l("farm"),L=ee(R.x,R.h,R.z,0),O=Qi(o,a,Yi(L,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},Tt,{ink:Tt.red}),r);g({x:R.x-9,z:R.z,hx:4.5,hz:3.5,yaw:Math.PI/2},R.h-1,R.h+O+1);for(let _=0;_<9;_++){let D=-2+_*1.8;Pe(o,()=>o.poly([L(D,.08,-10),L(D,.08,10)],Tt.ink)),rn(o,re.trunk,()=>o.quad(L(D-.4,0,-10),L(D,.2,-10),L(D,.2,10),L(D-.4,0,10)).quad(L(D+.4,0,-10),L(D,.2,-10),L(D,.2,10),L(D+.4,0,10)));for(let z=-9;z<=9;z+=2){let V=.5+r()*.3;me(a,L,D,.1,z,.08,.34,V*.7,5,0,{fc:re.leafGreen}),a.line(L(D,0,z),L(D-.25,V,z+.1),Tt.green).line(L(D,0,z),L(D+.25,V,z-.1),Tt.green)}}c.take({x:R.x,z:R.z,hx:16,hz:13})}for(let[R,L,O,_]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let D=Math.max(-.5,f(R,L)),z=ee(R,D-1,L,O),V=[];for(let W=0;W<=10;W++){let N=W/10*Math.PI,H=6*_,k=2.1*_*(1+.25*Math.sin(W*2.7));V.push([[Math.cos(N)*(H-k*.5),Math.sin(N)*(H-k*.5)*1.15,-1.3*_],[Math.cos(N)*(H+k*.5),Math.sin(N)*(H+k*.5)*1.15,-1.3*_],[Math.cos(N)*(H+k*.5),Math.sin(N)*(H+k*.5)*1.15,1.3*_],[Math.cos(N)*(H-k*.5),Math.sin(N)*(H-k*.5)*1.15,1.3*_]].map(F=>z(...F)))}o.fc=re.rock;for(let W=0;W<10;W++)for(let N=0;N<4;N++){let H=(N+1)%4;o.quad(V[W][N],V[W][H],V[W+1][H],V[W+1][N]),o.line(V[W][N],V[W+1][N],Tt.rock)}o.fc=null;for(let W of V)o.poly(W,Tt.rock,!0);for(let W of[1,-1]){let N=z(W*6*_,0,0);g({x:N[0],z:N[2],hx:1.4*_,hz:1.3*_,yaw:O},D-4,D+5*_,1)}}for(let R=0;R<9;R++){let L=-40+R*9.5+r()*3,O=197+r()*5-Math.abs(R-4)*1.3,_=f(L,O);if(_<.4||e.near(L,O).d<3)continue;let D=ee(L,_,O,r()*6);me(o,D,0,1.7,0,1.6,.05,.6,8,[Tt.red,Tt.blue,Tt.lamp][R%3]),Ee(o,D(0,0,0),D(0,1.8,0),.04,re.white),o.line(D(0,0,0),D(0,1.8,0),Tt.ink,0,1.4),g({x:L,z:O,r:.08},_-1,_+1.7,1)}let m=[["blue",Tt.blue],["big",Tt.green],["red",Tt.red]].map(([R,L],O)=>{let _=l(R),D=R==="big"?5:0,z=_.x,V=_.z+D,W=f(z,V),N=i.near(z,V),H=e.way([N.p[0],N.p[1]],[z,V]),k=[...H],F=(S,B,C,P)=>{for(let G=0;G<6;G++){let j=$=>{let q=S+(C-S)*$,tt=B+(P-B)*$;return[q,f(q,tt)+.15,tt]};pn(o,j(G/6),j((G+1)/6),.3,L),Pe(o,()=>o.line(j(G/6),j((G+1)/6),L,0,2))}};for(let S=0;S<8;S++){let B=S/8*6.283,C=z+Math.cos(B)*6.4,P=V+Math.sin(B)*6.4;if(e.near(C,P).d<1.4||Math.hypot(C-_.x,P-_.z)<3||c.at(C,P,0)&&R!=="big")continue;let G=f(C,P),j=2.4+S%2*.9;_e(o,ee(C,G-.5,P,-B),0,0,0,.8,j,.6,Tt.rock,O+1),g({x:C,z:P,hx:.4,hz:.3,yaw:-B},G-1,G+j-.5,1)}R!=="big"&&c.take({x:z,z:V,hx:8,hz:8});for(let S=0;S<H.length-1;S++)S>H.length-4&&F(H[S][0],H[S][2],H[S+1][0],H[S+1][2]);let M=H[H.length-1];return F(M[0],M[2],z+(M[0]-z)*.4,V+(M[2]-V)*.4),{x:z,y:W,z:V,s:N.s,col:L,from:k}}),T=(R,L,O)=>{me(o,R,0,0,0,.24,.14,L*.42,4,Tt.rock,{nobase:1,fc:re.trunk}),me(o,R,0,L*.34,0,L*.16,L*.33,L*.2,7,O),me(o,R,0,L*.54,0,L*.33,L*.27,L*.22,7,O,{nobase:1}),me(o,R,0,L*.76,0,L*.27,.05,L*.2,7,O,{nobase:1})},I=(R,L,O,_)=>{let D=.5+r()*.4,z=r()*3;a.line([R,L,O],[R,L+D,O],Tt.ink,0,.8);for(let V=0;V<3;V++){let W=Math.cos(z+V*1.05)*.2,N=Math.sin(z+V*1.05)*.2;Pe(a,()=>a.line([R-W,L+D+.05,O-N],[R+W,L+D+.05,O+N],_,0,1.2)),ve(a,[[R-W,L+D+.08,O-N],[R-N*.35,L+D,O+W*.35],[R+W,L+D+.08,O+N],[R+N*.35,L+D,O-W*.35]],a.sur.get(_)||_)}};for(let R=0;R<1e3;R++){let L=r()*6.283,O=Math.sqrt(r())*208,_=Math.cos(L)*O,D=Math.sin(L)*O,z=e.near(_,D).d,V=f(_,D);if(z<3||V<1.2||c.at(_,D,2)||lm(_,D)<20&&_<-120)continue;let W=y(_,D),N=5+r()*5;if(W===Tt.blue||!W&&r()<.7){for(let k=0;k<5;k++){let F=_+r()*6-3,M=D+r()*6-3;e.near(F,M).d>.6&&I(F,f(F,M),M,W||[Tt.lamp,Tt.red,Tt.blue][r()*3|0])}if(r()<.93)continue}let H=ee(_,V-.15,D,r()*6);W===Tt.red||W===Tt.blue?T(H,N,W):Lu(o,H,N*1.2,Tt.green),g({x:_,z:D,r:.34},V-1,V+N,1),c.take({x:_,z:D,hx:.5,hz:.5})}for(let R of e.roads)for(let L=0;L<R.P.L*.9;L++){let O=p(R.P,r()*R.P.L,(R.w+.4+r()*5)*(r()<.5?1:-1));O.y<.8||e.near(O.x,O.z).d<.2||a.line([O.x,O.y,O.z],[O.x+r()*.3-.15,O.y+.25+r()*.35,O.z+r()*.3-.15],Tt.ink,0,.8)}for(let R=0,L=0;R<300&&L<34;R++){let O=r()*6.283,_=60+r()*150,D=Math.cos(O)*_,z=Math.sin(O)*_,V=f(D,z),W=.7+r()*1.3;e.near(D,z).d<3+W||V<.8||c.at(D,z,W+1)||(me(o,ee(D,V-.6,z,r()*6),0,0,0,W,W*.55,.6+W*.8,6,Tt.rock),g({x:D,z,r:W*.85},V-1,V+W*.8),c.take({x:D,z,hx:W,hz:W}),L++)}for(let[R,L,O,_]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let D=[];for(let W=0;W<12;W++){let N=W/12*6.283,H=_*(.8+r()*.35);D.push([R+Math.cos(N)*H,L+r()*1.5,O+Math.sin(N)*H])}let z=[R+2,L-_*1.1,O],V=D.map(W=>[R+(W[0]-R)*.62,L-_*.42-r()*2,O+(W[2]-O)*.62]);D.forEach((W,N)=>{let H=D[(N+1)%12],k=V[N],F=V[(N+1)%12];o.fc=re.grass,o.tri([R,L+1,O],W,H,5),o.fc=re.isle,o.quad(W,H,F,k,5).tri(k,F,z,5),o.line(W,H,Tt.ink,5,1.3).line(k,F,Tt.rock,5).line(W,k,Tt.rock,5).line(k,z,Tt.rock,5)}),o.fc=null;for(let W=0;W<4;W++)Lu(o,ee(R+r()*_-_/2,L+.6,O+r()*_-_/2,0),6,Tt.green)}for(let R=0;R<22;R++){let L=r()*6.283,O=150+r()*190,_=Math.cos(L)*O,D=Math.sin(L)*O,z=70+r()*50,V=16+r()*18,W=[Math.cos(L+1.57),Math.sin(L+1.57)],N=[];for(let H=0;H<=24;H++){let k=H/24*Math.PI,F=.32+.2*Math.abs(Math.sin(k*3.5+R));N.push([_+W[0]*Math.cos(k)*V,z+Math.sin(k)*V*F,D+W[1]*Math.cos(k)*V])}for(let H=0;H<24;H++)ve(o,[[_,z-.5,D],N[H],N[H+1]],re.white,5,1);o.poly(N,Tt.cloud,!0,5,1.3)}for(let R=0;R<26;R++){let L=e.roads[R%3===0?0:1+R%(e.roads.length-1)],O=p(L.P,20+r()*(L.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));c.at(O.x,O.z,1)||Math.abs(O.z+8)<48&&O.x<-170||u.ball(O.x,O.y,O.z,.45+r()*.25,{col:[Tt.red,Tt.green,Tt.blue][R%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let R=l("farm");for(let L=0;L<7;L++)u.box(R.x-3+L%4*.98,R.h+(L>>2)*.86,R.z+9,.46,.42,.46,0,{col:re.wood})}let U=p(i,s-1,0),X=i.at(2);return{mode:"bike",P:u,pal:Tt,W:i,frame:o,fine:a,land:h,net:e,lights:m,props:u.props,rings:w,mills:v,start:{x:0,y:f(0,184),z:184,yaw:X.yaw},gate:{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:R=>{let L=Math.hypot(R.x,R.z);L>af&&(R.x*=af/L,R.z*=af/L)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([R,L,O,_,D])=>({name:R,x:L,z:O,at:[_,D],y:R==="\u3064\u308A\u6A4B"?ze:void 0,r:R==="\u3064\u308A\u6A4B"?40:22,h:R==="\u5927\u304D\u306A\u6728"?24:R==="\u3064\u308A\u6A4B"?22:R==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(R,L,O,_){for(let[D,z,V,W,N]of[[40,118,40,Tt.red,0],[-120,-150,46,Tt.blue,2],[120,-30,52,Tt.lamp,4]]){let H=V+Math.sin(L*.25+N)*4,k=D+Math.sin(L*.07+N)*10,F=6,M=(S,B)=>[k+Math.cos(S)*Math.sin(B)*F,H-Math.cos(B)*F*1.15,z+Math.sin(S)*Math.sin(B)*F];for(let S=0;S<12;S++){let B=S/12*6.2832,C=[];for(let P=0;P<=8;P++)C.push(M(B,.42+P/8*2.72));_.fill.fc=S%2?re.white:a.sur.get(W)||W;for(let P=0;P<8;P++)_.fill.quad(C[P],C[P+1],M(B+.5236,.42+(P+1)/8*2.72),M(B+.5236,.42+P/8*2.72));_.dev&&R.poly(C,W,0,1.2),S%3===0&&R.line(C[0],[k+Math.cos(B)*.9,H-9.6,z+Math.sin(B)*.9],Tt.ink,.9)}if(_e(_.fill,ee(k,H-10.8,z,0),0,0,0,1.6,1.2,1.6,re.wood),!!_.dev){for(let S of[.42,1,1.57,2.2]){let B=Math.sin(S)*F;_.ring((C,P)=>[k+C,H-Math.cos(S)*F*1.15,z+P],B,16,W,1)}for(let S of[-9.6,-10.8])R.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([B,C])=>[k+B,H+S,z+C]),Tt.road,1,1.2);for(let[S,B]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])R.line([k+S,H-9.6,z+B],[k+S,H-10.8,z+B],Tt.road,1.2)}}},route:(R,L)=>{let O=[],_=Math.sign(L-R)||1;for(let D=R+8*_;(L-D)*_>0;D+=8*_){let z=i.at(D);O.push([z[0],z[2],z[1]])}return O}}}var ne=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([n,t])=>[n,ke(t)]));Object.assign(ne,{fog:.0125,day:0});var Ke=ne.S=Object.fromEntries(Object.entries({walls:["#8fc0cc","#a3b9c4","#8ec2bd","#a5bcd0"],blocks:["#86b4cc","#97bfc8"],roofs:["#4478a0","#5a6d9c","#3f8a94"],awns:["#b07a5e","#4f9aa0"],floor:"#4a8a96",deep:"#2a6284",rim:"#4a8c9c",street:"#5b8c9f",line:"#c8f0f5",rock:"#5590a8",stone:"#7fb0c0",glass:"#17456a",light:"#ffe6a0",sign:"#ffcf87",door:"#2a4f6c",metal:"#8ab6c8",wood:"#6f8a8c",torii:"#d9684e",hull:"#7c7f86",tower:"#a7cbd0",blade:"#ffd98f",train:"#8fb9c6",trainTop:"#4d7f97",tire:"#123a58",whale:"#4b86ad",belly:"#b7dbe6",weed:"#2f9c7c",weed2:"#56bd84",top:"#6fd0e4"}).map(([n,t])=>[n,Array.isArray(t)?t.map(ke):ke(t)]));ne.light={sun:[.15,.95,.2],c:[.42,.55,.52],sky:[.62,.74,.78],gnd:[.5,.58,.68]};var cf=132,i2=(n,t)=>{let e=Math.hypot(n,t),i=Math.atan2(n,t),s=Math.abs(n*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*Rn((e-100)/52)+Math.sin(n*.055)*Math.cos(t*.05)*3.4+Math.sin(n*.027+t*.036)*4+Math.sin(i*5)*2.5*Rn((e-60)/50)-21*Rn(1-s/15)*Rn((112-e)/26)};function fm(){let n=Or(23),t=new Oe,e=new Oe,i=new Oe,s=qr(),r=(x,E)=>{let w=x+66,A=E+6;return Math.hypot(Math.max(0,Math.abs(w)-30),Math.max(0,Math.abs(A)-34))},o=-43,a=Wr(-172,-172,172,172,4,(x,E)=>{let w=i2(x,E),A=Rn(r(x,E)/18);return o+(w-o)*A}),l=a.at,c=Yr({g:-.25,drag:1.6,at:l}),h=(x,E,w,A)=>c.solid(Object.assign({yaw:0,y0:E,y1:w},x,A?{thin:1}:{}));for(let x of[t,e,i])x.sur=new Map([[ne.ink,Ke.metal],[ne.dim,Ke.stone],[ne.road,Ke.stone],[ne.rock,Ke.rock],[ne.warm,Ke.torii]]);Qr(t,a,null,(x,E,w)=>w<-50?Ke.deep:r(x,E)<1?Ke.street:w>-34?Qs(Ke.rim,.1*Math.sin(w*.8)):Qs(Ke.floor,.1*Math.sin(w*1.1)+.05*Math.sin(x*.13)*Math.cos(E*.12))),rm(t,a,2,(x,E,w,A)=>A%5===0?ne.rock:ne.dim,1.2);{for(let E=-15;E<15;E++)for(let w=-15;w<15;w++){let A=E*12,v=w*12,m=Math.sin(E*3.1+w*1.7)*4;Math.hypot(A,v)>176||(ve(t,[[A,0,v],[A+12,0,v],[A+12,0,v+12],[A,0,v+12]],ne.bg.map((T,I)=>T+(Ke.top[I]-T)*(.68+.12*Math.sin(A*.035)*Math.cos(v*.03)+.05*Math.sin((A+v)*.09))),7,1),t.wire=!0,t.line([A+m,0,v],[A+12,0,v+m],ne.road,7,.9).line([A+m,0,v],[A,0,v+12],ne.ink,7,.7))}t.wire=!0;for(let E=0;E<70;E++){let w=n()*6.283,A=n()*110,v=Math.cos(w)*A,m=Math.sin(w)*A,T=10+n()*16,I=4;for(let U=0;U<I;U++){let X=ne.road.map((R,L)=>ne.bg[L]+(R-ne.bg[L])*(.42-U*.1));t.line([v+U*T*.05,-U*T/I,m],[v+(U+1)*T*.05,-(U+1)*T/I,m],X,0,.8)}}t.wire=!1}let f=(x,E,w,A,v)=>{let m=l(x,E)-(v.sink||1),T=ys(x,m,E,w,A,v.b),I=Qi(t,e,T,Object.assign({g:1,kind:0,fl:2,pane:()=>n()<.55?"off":n()<.5?1:0},v),ne,n),U=Math.sin(Math.abs(A))*I*.5;h({x:x-Math.cos(w)*Math.sin(A)*I*.4,z:E+Math.sin(w)*Math.sin(A)*I*.4,hx:v.w/2+U*.5,hz:v.d/2,yaw:w},m-2,m+I*Math.cos(A)*.98),s.take({x,z:E,hx:v.w/2+1,hz:v.d/2+1,yaw:w})},u=-66;for(let x of[1,-1]){let E=-40;for(;E<26;){let w=n()<.3,A=w?11:7+n()*2,v=w?9:7,m=u+x*(5+v/2+n());x>0&&E>-14&&E<2||f(m,E+A/2,-x*Math.PI/2,(n()-.5)*.24,{w:A,d:v,fl:w?4:2,kind:w?3:n()<.4?1:0,b:(n()-.5)*.12,sink:.6+n()*1.2}),E+=A+1.6+n()*2}}for(let x of[1,-1])for(let E=-40;E<30;E+=3)Pe(t,()=>t.line([u+x*3,o+.08,E],[u+x*3,o+.08,E+3],ne.road,0,1.2)),pn(t,[u+x*3,o+.1,E],[u+x*3,o+.1,E+3],.16,Ke.line);for(let x=-40;x<30;x+=5)Pe(t,()=>t.line([u,o+.08,x],[u,o+.08,x+2.4],ne.road)),pn(t,[u,o+.1,x],[u,o+.1,x+2.4],.18,Ke.line);for(let[x,E,w,A,v]of[[u-3.8,-30,0,.16,1],[u+3.8,-8,3.1,-.2,0],[u-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let m=l(x,E)-.4,T=ys(x,m,E,w,A);fl(t,e,T,ne,v);let I=T(0,2.4,0);h({x:I[0],z:I[2],r:.3},m-1,m+5,1)}{let x=u+1,E=44,w=l(x,E)-.3,A=ys(x,w,E,1.2,.1,.12),v=ys(x+16.5,l(x+15,E-7)-.2,E-8.5,1,-.06,.05);for(let[m,T,I,U]of[[A,x,E,1.2],[v,x+16.5,E-8.5,1]])ml(t,m,ne,1),Pe(t,()=>_e(t,m,0,.62,0,16.7,2.4,2.6,ne.ink)),t.wire=!0,pl((X,R,L,O,_)=>t.line(X,R,L,_,O),m,ne.ink,ne.lamp,1),t.wire=!1,h({x:T,z:I,hx:8.4,hz:1.5,yaw:U},w-2,w+3.6),s.take({x:T,z:I,hx:9,hz:2.5,yaw:U})}for(let x=0;x<4;x++){let E=-34+x*7,w=-58-x*3,A=l(E,w)-.5,v=ys(E,A,w,1.95,x%2?.09:-.07,0);ul(t,v,1.9,ne.warm,1);for(let m of[-3.2,3.2]){let T=v(m,2,0);h({x:T[0],z:T[2],r:.36},A-1,A+6,1)}}{let w=l(6,-84)-1,A=ys(6,w,-84,.5,.22,.1);me(t,A,0,0,0,1.9,.95,17,9,ne.ink,{fc:Ke.tower}),me(t,A,0,17,0,1.2,.1,1.8,9,ne.ink,{fc:Ke.torii});for(let v=0;v<4;v++){let m=v*Math.PI/2+.3,T=Math.cos(m),I=Math.sin(m),U=(X,R)=>A(X*T-R*I,16.6+X*I+R*T,1.9);ve(t,[U(.15,1.6),U(1.9,1.6),U(1.9,9),U(.15,9)],Ke.blade,2),Ee(t,U(0,0),U(0,9.1),.13,Ke.wood,2),t.line(U(0,0),U(0,9),ne.lamp,2,1.4).poly([U(0,1.6),U(1.9,1.6),U(1.9,9),U(0,9)],ne.lamp,!1,2);for(let X=1;X<6;X++)t.line(U(0,1.6+X*1.2),U(1.9,1.6+X*1.2),ne.lamp,2,.7)}for(let v=0;v<4;v++){let m=A(0,2+v*4.2,0);h({x:m[0],z:m[2],r:1.8-v*.2},m[1]-2.4,m[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let w=l(40,78)-.8,A=ys(40,w,78,2.2,.32,.05);dl(t,A,4.2,ne),h({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},w-2,w+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let p=[{x:-27,y:o+6,z:8},{x:46,y:l(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let x=p[0];for(let E=0;E<4;E++){let w=5+E*.3,A=x.x+4+E*5;for(let v of[0,.8])qi(t,(m,T)=>[A+v,x.y+T,x.z+m],w,14,ne.ink,E<2?1:0,1.3);for(let[v,m]of[[w,ne.ink],[w+.9,ne.dim]])for(let T=0;T<14;T++){let I=T/14*6.283,U=Math.cos(I)*v,X=Math.sin(I)*v;t.line([A,x.y+X,x.z+U],[A+.8,x.y+X,x.z+U],m)}qi(t,(v,m)=>[A+.4,x.y+m,x.z+v],w+.9,14,ne.dim),ui(t,(v,m,T)=>[A+.4+T,x.y+m,x.z+v],w,w+.9,.8,14,Ke.stone,E<2?1:0),t.fc=Ke.stone;for(let v=0;v<0;v++){let m=(U,X)=>[A+.4,x.y+Math.sin(U)*X,x.z+Math.cos(U)*X],T=v/14*6.283,I=(v+1)/14*6.283;t.quad(m(T,w),m(I,w),m(I,w+.9),m(T,w+.9))}t.fc=null;for(let v of[1,-1])h({x:A+.4,z:x.z+v*(w+.45),hx:.45,hz:.5},x.y-3.2,x.y+3.2,1);h({x:A+.4,z:x.z,hx:.45,hz:3.6},x.y+w,x.y+w+.9,1),s.take({x:A,z:x.z,hx:2,hz:7})}}for(let x=0;x<90;x++){let E=n()*6.283,w=16+n()*118,A=Math.cos(E)*w,v=Math.sin(E)*w,m=2+n()*8,T=1.4+n()*3.4;if(r(A,v)<3||s.at(A,v,T+1.5)||p.some(X=>Math.hypot(X.x-A,X.z-v)<8+T))continue;let I=l(A,v)-1.5,U=ee(A,I,v,n()*6);me(t,U,0,0,0,T,T*.62,m,6,ne.rock,{nobase:1}),me(t,U,0,m,0,T*.62,.1,m*.25,6,ne.rock,{nobase:1}),h({x:A,z:v,r:T*.86},I-6,I+m*1.08),s.take({x:A,z:v,hx:T,hz:T})}let g=(x,E,w,A)=>{let v=l(x,E),m=(T,I,U,X,R)=>{let L=[T[0]+Math.cos(I)*Math.cos(U)*X,T[1]+Math.sin(U)*X,T[2]+Math.sin(I)*Math.cos(U)*X];if(Ee(R>1?t:e,T,L,(.03+R*.028)*w,A,0,R>1?5:3,(.012+R*.028)*w),Pe(R>1?t:e,()=>(R>1?t:e).line(T,L,A,0,.8+R*.35)),R)for(let O of[-.6,.55])m(L,I+O*(1+n()),U+(n()-.4)*.5,X*.72,R-1)};for(let T=0;T<3;T++)m([x,v,E],n()*6.283,1+n()*.4,w,3)},b=(x,E,w,A)=>{let v=l(x,E),m=n()*3.14,T=(I,U)=>[x+Math.cos(m)*I*w,v+U*w,E+Math.sin(m)*I*w];for(let I=0;I<=8;I++){let U=Math.PI*(.12+.76*I/8);t.line(T(0,0),T(Math.cos(U),.25+Math.sin(U)),A,0,.9)}for(let I=0;I<8;I++){let U=(X,R)=>{let L=Math.PI*(.12+.76*X/8);return T(Math.cos(L)*R,(.25+Math.sin(L))*R)};ve(t,[T(0,0),U(I,.5),U(I+1,.5)],A),ve(t,[U(I,.5),U(I,1),U(I+1,1-.06*(I%2)),U(I+1,.5)],A.map(X=>X*.86))}for(let I of[.5,.75,1])t.poly(Array.from({length:9},(U,X)=>{let R=Math.PI*(.12+.76*X/8);return T(Math.cos(R)*I,(.25+Math.sin(R))*I)}),A,!1,0,I===1?1.2:.7)};for(let x=0;x<90;x++){let E=n()*6.283,w=n()*26,A=4+Math.cos(E)*w*1.3,v=34+Math.sin(E)*w;if(s.at(A,v,1))continue;let m=[ne.coral,ne.warm,ne.jelly][n()*3|0];n()<.6?g(A,v,.8+n()*.9,m):b(A,v,1+n()*1.6,m)}let y=(x,E,w)=>{let A=l(x,E),v=[x,A,E],m=Math.ceil(w/1.7);for(let T=1;T<=m;T++){let I=[x+Math.sin(T*.9+x)*.25,A+T*w/m,E+Math.cos(T*.7+E)*.25];if(i.line(v,I,ne.weed,6,2.6),T<m){let U=T%2?1:-1,X=[I[0]+.75*U,I[1]+.65,I[2]+.3*U];ve(i,[I,[I[0]+.42*U,I[1]+.12,I[2]+.17*U],X,[I[0]+.1,I[1]+.9,I[2]]],T%3?Ke.weed:Ke.weed2,6),i.line(I,X,ne.weed,6,1).line(X,[I[0]+.1,I[1]+.9,I[2]],ne.weed,6,.8)}v=I}};for(let x=0;x<330;x++){let E=x<220,w=n()*6.283,A=E?5+Math.sqrt(n())*34:10+n()*105,v=(E?p[1].x:0)+Math.cos(w)*A,m=(E?p[1].z:0)+Math.sin(w)*A;Math.hypot(v,m)>124||r(v,m)<1||s.at(v,m,.6)||y(v,m,E?9+n()*13:4+n()*9)}for(let x=0;x<40;x++){let E=n()*6.283,w=8+n()*90,A=Math.cos(E)*w,v=Math.sin(E)*w,m=Math.max(l(A,v)+4,-36+n()*30),T=.25+n()*.3;s.at(A,v,1.5)||r(A,v)<1||c.box(A,m,v,T,T*1.2,T,n()*3,{col:x%3?ne.lamp:ne.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let d=p.map((x,E)=>Object.assign({col:[ne.road,ne.weed,ne.jelly][E],float:1,from:E?[[x.x*.55,Math.max(x.y+10,-26),x.z*.55]]:[[2,-28,4],[-6,x.y,8]],back:E===0?[[-6,x.y,8],[2,-28,4]]:[[x.x*.7,x.y+12,x.z*.7]]},x));return{mode:"swim",P:c,pal:ne,frame:t,fine:e,weed:i,land:a,lights:d,props:c.props,jelly:Array.from({length:30},(x,E)=>{let w=E<20,A=n()*6.283,v=w?4+n()*17:24+n()*70,m=(w?p[2].x:0)+Math.cos(A)*v,T=(w?p[2].z:0)+Math.sin(A)*v;return{x:m,y:Math.max(l(m,T)+5,(w?p[2].y:-20)-7+n()*14),z:T,r:.7+n()*1.4,p:n()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(x,E)=>({n:22,r:13+E*9,y:-12-E*2.4,a:E*1.4,v:(E%2?-1:1)*(.1+.016*(8-E))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([x,E,w,A,v,m,T])=>({name:x,x:E,z:w,at:[A,v],y:Math.max(m,l(A,v)+1.5),yaw:T,r:x==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:x=>{let E=Math.hypot(x.x,x.z);E>cf&&(x.x*=cf/E,x.z*=cf/E),x.y=Math.min(-.9,Math.max(l(x.x,x.z)+.9,x.y))}}}var dm=["real","tria","athlon","home"],pm={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},s2=()=>({i:0,lit:[],times:{},t:0,done:!1}),mm=n=>dm[n.i],Wl=n=>Math.min(1,pm[mm(n)].lights),Yl=n=>!!n.free||n.lit.length>=Wl(n);function gm(n,t){return n.done||n.lit.includes(t)||t<0||t>=pm[mm(n)].lights?!1:(n.lit.push(t),!0)}var xm=n=>Object.assign(s2(),{i:Math.max(0,dm.indexOf(n))});var ql=(n,t,e)=>Math.max(t,Math.min(e,n));var vm=.008333333333333333,ym={x:0,y:0,z:0,w:1},jr=(n,t)=>n<<16|t,Mm=jr(1,15),_m=jr(2,15),r2=jr(4,1),o2=jr(8,2),a2=jr(4,3),wm={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function bm(n,t,e,i,s){let r={...wm[e]},o=new n.World({x:0,y:-t.g,z:0}),a=n.CoefficientCombineRule.Min,l=new Map,c=e==="swim";o.timestep=vm;let h=(N,H,k)=>N.setFriction(H).setRestitution(k).setFrictionCombineRule(a).setRestitutionCombineRule(a),f=N=>o.createCollider(h(N,1,1).setCollisionGroups(Mm)),u=N=>({x:0,y:Math.sin(N/2),z:0,w:Math.cos(N/2)}),p=t.at.field;if(p){let N=new Float32Array(p.nx*p.nz);for(let F=0;F<p.nz;F++)for(let M=0;M<p.nx;M++)N[M*p.nz+F]=p.h[F*p.nx+M];let H=(p.nx-1)*p.step,k=(p.nz-1)*p.step;f(n.ColliderDesc.heightfield(p.nz-1,p.nx-1,N,{x:H,y:1,z:k}).setTranslation(p.x0+H/2,0,p.z0+k/2))}for(let N of t.solids){let H=(N.y1-N.y0)/2;if(!(H<=0))if(N.r)f(n.ColliderDesc.cylinder(H,N.r).setTranslation(N.x,N.y0+H,N.z));else if(N.slope){let k=[];for(let M of[-N.hx,N.hx])for(let S of[-N.hz,N.hz])k.push(M,N.y0,S,M,N.y1+(S>0?N.slope:0),S);let F=n.ColliderDesc.convexHull(new Float32Array(k));F&&f(F.setTranslation(N.x,0,N.z).setRotation(u(N.yaw||0)))}else f(n.ColliderDesc.cuboid(N.hx,H,N.hz).setTranslation(N.x,N.y0+H,N.z).setRotation(u(N.yaw||0)))}c&&s!==null&&f(n.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let g=t.g>0?t.g:1;for(let N of t.props){N.c=N.home.c.slice(),N.rot=N.home.rot.slice();let[H,k,F]=N.c,M=N.rot,S=n.RigidBodyDesc.dynamic().setTranslation(H,k,F).setRotation({x:M[0],y:M[1],z:M[2],w:M[3]}).setLinearDamping((t.drag||0)+(N.drag||0)).setAngularDamping((t.drag||0)+(N.drag||0)+.15).setCcdEnabled(!!N.r).setGravityScale(N.g==null||!t.g?1:N.g/t.g),B=N.body=o.createRigidBody(S),C=P=>o.createCollider(h(P,N.fric,N.bounce).setCollisionGroups(_m),B);if(N.r){let P=.6666666666666666*N.mass*N.r*N.r;C(n.ColliderDesc.ball(N.r).setMassProperties(N.mass,{x:0,y:0,z:0},{x:P,y:P,z:P},ym))}else N.cone?(C(n.ColliderDesc.cuboid(N.hx,.02,N.hz).setTranslation(0,.02-N.hy,0).setMass(N.mass*.65)),C(n.ColliderDesc.cone(N.hy-.02,N.hx*.72).setTranslation(0,.02,0).setMass(N.mass*.35))):C(n.ColliderDesc.cuboid(N.hx,N.hy,N.hz).setMass(N.mass));l.set(B.handle,N),N.vol=N.r?4.19*N.r**3:N.cone?N.hx*N.hz*N.hy*2:N.hx*N.hy*N.hz*8,N.half=N.r||N.hy,N.was={x:0,y:0,z:0},B.sleep()}let b=N=>{let H=o.createRigidBody(n.RigidBodyDesc.kinematicPositionBased().setTranslation(N.x,N.y+N.hy,N.z).setRotation(u(N.yaw||0)));return o.createCollider(h(n.ColliderDesc.cuboid(N.hx,N.hy,N.hz),1,.2).setCollisionGroups(Mm),H),H},y=t.movers.map(N=>{let H=N(0);return[N,H&&b(H)]}),d=c?0:(r.tall-r.low-2*r.r)/2,x=c?0:r.low+r.r+d,E=o.createRigidBody(n.RigidBodyDesc.dynamic().setTranslation(i.x,i.y+x,i.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),w=o.createCollider(h(c?n.ColliderDesc.ball(r.r):n.ColliderDesc.capsule(d,r.r),0,0).setMass(r.mass).setCollisionGroups(c?a2:r2),E),A=c?w:o.createCollider(h(n.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-x,0).setCollisionGroups(o2),E),v=c?null:new n.Ball(r.foot),m=new n.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),T={x:0,y:-1,z:0},I={R:n,W:o,me:E,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},U=N=>{let H=N.parent()&&l.get(N.parent().handle);return!H||!O.has(H)};function X(N,H){let k=o.castShape(N,ym,T,v,0,x-r.foot+H,!0,void 0,void 0,void 0,E,U);if(!k)return null;let F=N.y-k.time_of_impact-r.foot,M=k.normal1;m.origin=N;let S=o.castRayAndGetNormal(m,x+H+.3,!0,void 0,void 0,void 0,E,U);if(S){let C=N.y-S.timeOfImpact;Math.abs(C-F)<.14&&(F=C,M=S.normal)}let B=(S&&Math.abs(N.y-S.timeOfImpact-F)<1e-6?S:k).collider.parent();return{y:F,n:M,b:B&&l.get(B.handle)||null,o:B}}let R=()=>{let N=!1;return o.contactPairsWith(w,()=>{N=!0}),N};function L(N,H){let k=null;return o.contactPairsWith(A,F=>{let M=F.parent(),S=M&&l.get(M.handle);if(!S||k)return;let B=!1;if(o.contactPair(A,F,G=>{G.numContacts()>0&&(B=!0)}),!B)return;let C=E.translation(),P=M.translation();(P.x-C.x)*N+(P.z-C.z)*H>0&&(k=S)}),k}let O=new Set,_=(N,H)=>{for(let k=0;k<N.body.numColliders();k++)N.body.collider(k).setCollisionGroups(H)};function D(N,H,k,F,M){if(N.mass>6||N.half>.45)return;let S=(H.x*k.x+H.z*k.z)/F;I.time-N.seen<.05||(N.v0=S,N.jam=0),N.seen=I.time,!((N.jam+=M)<.1)&&(S<F*.8&&S-N.v0<.1&&(N.over=.7,O.add(N),_(N,jr(2,7))),N.v0=S,N.jam=0)}let z=N=>{let H=N.parent()&&l.get(N.parent().handle);return!!H&&H!==I.seat&&H.half>.38};I.sight=(N,H)=>{let k={x:H[0]-N[0],y:H[1]-N[1],z:H[2]-N[2]},F=o.castRay(new n.Ray({x:N[0],y:N[1],z:N[2]},k),1,!0,void 0,void 0,void 0,E,z);return F?Math.max(.12,F.timeOfImpact-.08):1};function V(N,H){let k=N.body,F=k.translation(),[M,S,B]=t.basis({rot:Object.values(k.rotation())}),C=(N.r||N.hx)/2,P=(N.r||N.hy)/2,G=(N.r||N.hz)/2,j=Math.abs(M[1])*C+Math.abs(S[1])*P+Math.abs(B[1])*G;for(let $=0;$<8;$++){let q=$&1?C:-C,tt=$&2?P:-P,J=$&4?G:-G,K={x:F.x+M[0]*q+S[0]*tt+B[0]*J,y:F.y+M[1]*q+S[1]*tt+B[1]*J,z:F.z+M[2]*q+S[2]*tt+B[2]*J},it=ql((s-K.y+j)/(2*j),0,1);if(!it)continue;let at=k.velocityAtPoint(K),ot=N.mass/8,dt=it*N.vol/8*1e3*t.g,ut=Math.min(.12,9*H*Math.sqrt(it));k.applyImpulseAtPoint({x:-at.x*ot*ut*.2,y:Math.min(dt,ot*t.g*8)*H-at.y*ot*ut,z:-at.z*ot*ut*.2},K,!0)}}I.go=(N,H,k)=>{let F=Math.max(1,Math.round(k/vm)),M=k/F,S={land:0,hit:0};o.timestep=M,I.push=0;for(let B=0;B<F;B++){let C=E.translation(),P=E.linvel(),G=P.x,j=P.y,$=P.z,q=I.drive?0:Math.hypot(H.x,H.z),tt=q>.1?L(H.x/q,H.z/q):null;I.touch=tt,tt&&!c&&D(tt,P,H,q,M);for(let K of O)(K.over-=M)<=0&&(O.delete(K),_(K,_m));let J=r.push/r.mass*M;if(I.drive)I.drive(M);else if(c){H.kick&&!B&&(G+=H.kick[0],j+=H.kick[1],$+=H.kick[2]);let K=1-Math.exp(-M*H.soft),it=(H.x-G)*K,at=(H.y-j)*K,ot=(H.z-$)*K;if(tt){let dt=Math.hypot(it,at,ot),ut=dt>J?J/dt:1;it*=ut,at*=ut,ot*=ut,I.push=Math.min(dt,J)/M*r.mass}G+=it,j+=at,$+=ot}else{I.off-=M,H.up&&!B&&(I.on&&I.on.body.applyImpulseAtPoint({x:0,y:-r.mass*H.up,z:0},{x:C.x,y:C.y-x,z:C.z},!0),j=H.up+Math.max(0,j*.6),I.ground=!1,I.on=null,I.off=.12);let K=C.y-x,it=X(C,I.ground?r.stick:.03);I.off>0&&it&&it.y<K+.08&&(it=null);let at=0,ot=0;if(it&&(I.ground||j<=.5+Math.max(0,-(it.n.x*G+it.n.z*$)/it.n.y))&&it.n.y>.35){I.ground||(S.land=Math.max(S.land,-j),it.b&&it.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,j),z:0},{x:C.x,y:it.y,z:C.z},!0),I.ground=!0,j=0),I.n=it.n,I.on=it.b;let et=0;if(it.o&&!it.o.isFixed()){let Vt=it.o.velocityAtPoint({x:C.x,y:it.y,z:C.z});at=Vt.x,et=Vt.y,ot=Vt.z}let At=ql(-(it.n.x*(G-at)+it.n.z*($-ot))/it.n.y,-12,12),Et=ql((it.y-K)*900+(At+et-j)*60,e==="bike"?-t.g:-90,160);j+=Et*M,it.b&&it.o.applyImpulseAtPoint({x:0,y:-r.mass*ql(Et+t.g,0,30)*M,z:0},{x:C.x,y:it.y,z:C.z},!0)}else I.ground=!1,I.on=null,I.n={x:0,y:1,z:0},j-=t.g*M,H.cut&&j>1.6&&(j-=14*M);let dt=H.x+at-G,ut=H.z+ot-$,yt=Math.hypot(dt,ut),It=tt?Math.min(J,H.acc*M):(I.ground?H.acc:H.air)*M,Lt=yt>It?It/yt:1;tt&&(I.push=Math.min(yt,It)/M*r.mass),G+=dt*Lt,$+=ut*Lt}I.drive||E.setLinvel({x:G,y:j,z:$},!0),I.on&&I.on.body&&I.on.body.wakeUp();for(let K of y){let it=K[0](I.time+M),at=K[1];if(!it||!at){at&&o.removeRigidBody(at),K[1]=it?b(it):null;continue}at.setNextKinematicTranslation({x:it.x,y:it.y+it.hy,z:it.z}),at.setNextKinematicRotation(u(it.yaw||0))}for(let K of t.props){let it=K.body;it.isSleeping()||(!c&&s!=null&&it.translation().y-K.R<s&&V(K,M),K.was=it.linvel())}if(o.step(),I.time+=M,tt&&!c&&tt.mass<=6){let K=E.linvel(),it=H.x/q,at=H.z/q,ot=G*it+$*at,dt=ot*r.mass/(r.mass+tt.mass)-J,ut=K.x*it+K.z*at;ot>0&&ut<dt&&!R()&&E.setLinvel({x:K.x+it*(dt-ut),y:Math.min(K.y,Math.max(j,0)),z:K.z+at*(dt-ut)},!0)}for(let K of t.props){let it=K.body;if(it.isSleeping())continue;let at=it.translation(),ot=it.rotation(),dt=it.linvel();K.c[0]=at.x,K.c[1]=at.y,K.c[2]=at.z,K.rot=[ot.x,ot.y,ot.z,ot.w];let ut=Math.hypot(dt.x-K.was.x,dt.y-K.was.y+t.g*M,dt.z-K.was.z);ut>.5&&Math.hypot(at.x-N.x,at.z-N.z)<14&&(S.hit=Math.max(S.hit,ut)),(at.y<-90||!Number.isFinite(at.y))&&I.back(K)}}return W(N),S};let W=N=>{let H=E.translation(),k=E.linvel();N.x=H.x,N.y=H.y-x,N.z=H.z,N.vx=k.x,N.vy=k.y,N.vz=k.z,N.air=!c&&!I.ground};return I.move=(N,H)=>{E.setTranslation({x:N.x,y:N.y+x,z:N.z},!0),H&&(E.setLinvel({x:0,y:0,z:0},!0),I.ground=!1,I.off=0,I.on=null)},I.back=N=>{let{c:H,rot:k}=N.home;N.c=H.slice(),N.rot=k.slice(),N.body.setTranslation({x:H[0],y:H[1],z:H[2]},!0),N.body.setRotation({x:k[0],y:k[1],z:k[2],w:k[3]},!0),N.body.setLinvel({x:0,y:0,z:0},!0),N.body.setAngvel({x:0,y:0,z:0},!0)},I.body=N=>{r.mass=N.mass+(e==="bike"?10:0),r.push=wm[e].push*N.mass*N.power/55,w.setMass(r.mass)},I.mass=()=>r.mass,I.free=()=>{for(let N of t.props)N.body=null;o.free()},I}var es=(n,t,e)=>Math.max(t,Math.min(e,n)),na=(n,t)=>{let e=(t-n)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},c2={real:()=>of(!1),tria:um,athlon:fm,home:()=>of(!0)},l2={run:1.9,bike:3.4,swim:3};function Am(n,t){let e=c2[n]();Jd(e,n==="home");let i=e.start,s={mode:e.mode,x:i.x,y:i.y,z:i.z,yaw:i.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[i.x,i.y,i.z],safeT:0};return{k:n,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:bm(t,e.P,e.mode,i,e.water)}}function lf(n,t){n.space.body(t);let e=es(t.power,.7,1.4);n.man={acc:e,top:e**.3,jump:e**.2}}var Xn=(n,t,e)=>n.ev.push({type:t,v:e});function hf(n,t,e){n.buf=t.hold&&!n.was?.14:n.buf-e,n.was=!!t.hold}function uf(n,t){let e=n.b,i=n.w,s=e.x,r=e.y,o=e.z;if(i.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),i.water!=null&&e.y<i.water-.3||e.y<-60)){Xn(n,"splash",{x:e.x,y:i.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,n.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&n.space.move(e)}var ff=(n,t)=>{t.land>.8&&Xn(n,"land",t.land),t.hit>0&&Xn(n,"bump",t.hit)};function h2(n,t,e){let i=n.b,s=n.w.P,r=Math.min(1,Math.hypot(t.x,t.z));hf(i,t,e),i.warm=es(i.warm+(r>.8&&i.v>4?e/2.5:-e/.6),0,1),i.dash=i.warm>.9;let o=(5.4+1.3*i.warm)*n.man.top;i.coy=i.air?i.coy-e:.12;let a=0;i.buf>0&&i.coy>0&&(a=4.8*n.man.jump,i.buf=i.coy=0,Xn(n,"jump")),ff(n,n.space.go(i,{x:t.x*o,z:t.z*o,acc:22*n.man.acc,air:7,up:a,cut:!t.hold},e));let l=Math.hypot(i.vx,i.vz),c=i.yaw;i.acc+=((l-i.v)/e-i.acc)*Math.min(1,e*8),i.v=l;let h=r>.1&&l<1?Math.atan2(t.x,t.z):l>.3?Math.atan2(i.vx,i.vz):i.yaw;i.yaw+=na(i.yaw,h)*Math.min(1,e*12),i.bank+=(es(na(c,i.yaw)/e*l*.012,-.22,.22)-i.bank)*Math.min(1,e*8);let f=Math.sin(i.yaw),u=Math.cos(i.yaw);i.slope+=((s.at(i.x+f,i.z+u)-s.at(i.x-f,i.z-u))/2-i.slope)*Math.min(1,e*6),uf(n,e)}function u2(n,t,e){let i=n.b,s=n.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));hf(i,t,e),i.boost=Math.max(0,i.boost-e),i.dash=i.boost>0;let a=0,l=0;if(o>.1){a=na(i.yaw,Math.atan2(t.x,t.z));let x=(i.air?.8:1)*(3.4-Math.min(1.4,i.v*.12)),E=es(a*5,-x,x)*e;i.yaw+=E,l=E/e*i.v*.055}i.bank+=(es(l,-.55,.55)-i.bank)*Math.min(1,e*7);let c=(i.boost>0?15:10.5)*n.man.top,h=o*c*(Math.abs(a)>1.2?.35:1);i.coast=o<.1,i.air||(i.v+=es(h-i.v,(i.coast?-2.5:-9)*e,(i.boost>0?14:5.5*n.man.acc)*e)-i.slope*r.g*.32*e,i.v=es(i.v,0,18));let f=0;i.buf>0&&!i.air&&(f=3.6*n.man.jump,i.buf=0,Xn(n,"jump"));let u=Math.sin(i.yaw),p=Math.cos(i.yaw),g=i.v;ff(n,n.space.go(i,{x:u*i.v,z:p*i.v,acc:45,air:3,up:f},e));let b=i.vx*u+i.vz*p;b<i.v*.6&&(g>5&&Xn(n,"bump",g),i.v=Math.max(o>.1?1.2:0,b));let y=(r.floor(i.x+u*.6,i.z+p*.6,i.y)-r.floor(i.x-u*.6,i.z-p*.6,i.y))/1.2;i.slope+=((i.air?0:es(y,-1,1))-i.slope)*Math.min(1,e*9);let d=i.air?Math.atan2(i.vy,Math.max(4,i.v))*.5:Math.atan(i.slope);i.tilt+=(d-i.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(x=>{i.boost<1&&Math.hypot(x.x-i.x,x.z-i.z)<x.r+.6&&Math.abs(i.y+.8-x.y)<x.r&&(i.boost=1.6,x.hit=n.t,Xn(n,"ring",x))}),uf(n,e)}function f2(n,t,e){let i=n.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));hf(i,t,e),i.cool-=e,i.boost=Math.max(0,i.boost-e),i.dash=i.boost>0;let r=null;if(i.buf>0&&i.cool<=0){i.cool=.75,i.boost=.45,i.buf=0;let l=Math.cos(i.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(i.yaw)*l,Math.sin(i.pitch),Math.cos(i.yaw)*l]).map(h=>h*4.2),Xn(n,"swish")}let o=3.7*n.man.top;ff(n,n.space.go(i,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),uf(n,e);let a=Math.hypot(i.vx,i.vz);if(i.v=Math.hypot(a,i.vy),a>.25){let l=i.yaw;i.yaw+=na(i.yaw,Math.atan2(i.vx,i.vz))*Math.min(1,e*5),i.bank+=(es(na(l,i.yaw)/e*.25,-.5,.5)-i.bank)*Math.min(1,e*4)}i.pitch+=((i.v>.4?Math.atan2(i.vy,Math.max(.3,a)):0)-i.pitch)*Math.min(1,e*4)}var d2={run:h2,bike:u2,swim:f2};function df(n,t,e,i){let s=n.b,r=n.w;if(n.t+=i,n.ride?Zd(n,e,i):(d2[s.mode](n,e,i),n.echo&&Yd(n,e,i)),s.joy=Math.max(0,s.joy-i),n.over)return;if(n.ride){let l=r.lights.findIndex((c,h)=>!t.lit.includes(h)&&c.awake!==!1&&Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z)<7);l>=0&&n.told!==l&&(n.told=l,Xn(n,"walk",l)),l<0&&(n.told=null);return}r.lights.forEach((l,c)=>{if(t.lit.includes(c)||l.awake===!1)return;(l.float?Math.hypot(l.x-s.x,l.y-s.y,l.z-s.z):Math.abs(l.y-s.y)<2.5?Math.hypot(l.x-s.x,l.z-s.z):99)<l2[s.mode]&&gm(t,c)&&(s.joy=2.5,Xn(n,"light",c),t.lit.length===Wl(t)&&Xn(n,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?Yl(t)?(n.over=!0,Xn(n,"gate")):n.near||(n.near=!0,Xn(n,"shut",Wl(t)-t.lit.length)):a>o.r+3&&(n.near=!1)}function Sm(n,t){let e=null,i=1e9;return n.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-n.b.x,s.z-n.b.z);o<i&&(i=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||pf(n)}function pf(n){let t=n.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var mf=["real","tria","home"];var gf=n=>({v:1,who:n,night:1,t:0,limit:!0,at:"real",open:["tria"],lit:{tria:[]},seen:!1,met:!1,end:!1}),Tm=n=>mf[mf.indexOf(n)+1]||null,js=n=>mf.reduce((t,e)=>t+(n.lit[e]||[]).length,0);function xf(n){return n.open.includes("home")||js(n)<1?!1:(n.open.push("home"),!0)}function vf(n,t){return n.end||!n.open.includes(t)?!1:(n.at=t,!0)}function Em(n,t){return n.end||n.at!=="tria"?!1:(n.t+=t,n.limit&&n.t>=900)}function Ql(n){n.night++,n.t=0,n.at="tria",n.end=!1}function Cm(n){n.end=!0,n.met=!0}var Rm=n=>n.at==="home"?1:n.limit?Math.min(1,n.t/900):0;function Pm(n,t){let e=gf(t);if(!n||n.v!==1)return e;let i=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=i(n.lit&&n.lit[s]);xf(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return n.night>0&&(e.night=Math.floor(n.night)),n.t>0&&n.t<900&&(e.t=n.t),e.limit=n.limit!==!1,e.open.includes(n.at)&&(e.at=n.at),e.met=!!n.met,e.seen=!!n.seen,e.end=!!n.end&&e.open.includes("home"),e.at==="real"&&(js(e)||e.night>1)&&(e.at="tria"),e}var Im={partner:"ren",start:[{who:"ren",text:"\u898B\u3066\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u3002\u4EBA\u751F\u521D"},{who:"nagi",text:"\u304A\u3081\u3067\u3068\u3046"},{who:"ren",text:"\u3046\u3059\u3044\uFF01\u3000\u3082\u3063\u3068\u3073\u3063\u304F\u308A\u3057\u3066\u3088"},{who:"nagi",text:"\u3057\u3066\u308B\u3002\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u3042\u3001\u305D\u3046\u3060\u3002\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u65E9\u3063\u3002\u2026\u2026\u3058\u3083\u3001\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u3048\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u306E\uFF1F\u3000\u3059\u3054\u3044"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{gate:"\u2026\u2026\u306D\u3080\u3044\u3002\u8FD4\u4E8B\u3001\u307E\u3060\u6B8B\u3063\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{enter:"\u540C\u3058\u753A\u3060\u3002\u76F4\u3057\u305F\u3042\u3068\u304C\u3001\u5149\u3063\u3066\u308B",wake:["\u3053\u306E\u30D9\u30F3\u30C1\u3001\u5EA7\u308B\u3068\u5149\u308B\u3093\u3060","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u8DB3\u3042\u3068\u304C\u5149\u3063\u3066\u308B\u3002\u4E8C\u4EBA\u5206\u3042\u308B"],recall:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u304B\u306A","\u72AC\u3092\u8FFD\u3044\u304B\u3051\u3066\u3001\u8FFD\u3044\u304B\u3051\u3089\u308C\u305F\u8A71\u3060","\u30EC\u30F3\u3001\u8D70\u308A\u306A\u304C\u3089\u6B4C\u3046\u3093\u3060\u3088\u306D"],lit:["\u3044\u3064\u884C\u304F\u306E\u304B\u3001\u805E\u3051\u3070\u3088\u304B\u3063\u305F","\u3042\u306E\u8A71\u3001\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3063\u305F","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u306A\u3001\u79C1"],chat:[[{who:"town",text:"\u305D\u306E\u30D9\u30F3\u30C1\u3001\u4E09\u56DE\u76F4\u3057\u305F\u3002\u56DB\u56DE\u76EE\u3082\u76F4\u3059\u3088"},{who:"nagi",text:"\u5EA7\u308A\u3054\u3053\u3061\u3001\u3044\u3044\u3067\u3059"}],[{who:"town",text:"\u3044\u307E\u3001\u3060\u308C\u304B\u7B11\u3063\u305F\uFF1F"},{who:"nagi",text:"\u79C1\u3067\u3059\u3002\u3053\u306E\u524D\u306E\u5206\u304C\u3001\u3044\u307E\u5C4A\u3044\u3066"}],[{who:"town",text:"\u8DB3\u3042\u3068\u304C\u5149\u308B\u306E\u306F\u3044\u3044\u3051\u3069\u3001\u305D\u3046\u3058\u304C\u5927\u5909\u3067\u306D"},{who:"nagi",text:"\u3059\u307F\u307E\u305B\u3093\u3002\u624B\u4F1D\u3044\u307E\u3059"}]],open:"\u79C1\u3001\u3044\u3064\u3082\u4E09\u65E5\u304A\u304F\u308C\u308B\u3093\u3060\u3088\u306D"},mayoi:["\u8FF7\u3063\u305F\u306E\uFF1F\u3000\u3044\u3063\u3057\u3087\u306B\u884C\u3053\u3046","\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u3088\u3002\u79C1\u3082\u304A\u305D\u3044\u304B\u3089","\u7740\u3044\u305F\u306D\u3002\u3053\u3053\u3001\u3044\u3044\u6240\u3060\u306D"],home:{wake:["\u2026\u2026\u5922\u304B\u3002\u3042\u308C\u3001\u79C1\u3001\u3055\u307F\u3057\u3044\u306E\u304B","\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u305F\u3064\u524D\u306B\u8A00\u304A\u3046"],enter:"\u4F55\u306E\u5922\u3060\u3063\u3051\u3002\u2026\u2026\u3067\u3082\u3001\u8A00\u3044\u305F\u3044\u3053\u3068\u306F\u3001\u3042\u308B"},meet:[{who:"ren",text:"\u3048\u3001\u30CA\u30AE\uFF1F\u3000\u65E9\u3063\u3002\u307E\u3060\u59CB\u767A\u306E\u524D\u3060\u3088"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u7D9A\u304D\u304C\u3042\u3063\u3066"}],words:{first:"\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u3002\u8A00\u3044\u76F4\u3057\u3066\u3044\u3044\uFF1F",tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u805E\u304F\u306E\u5FD8\u308C\u3066\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F\u3002\u307E\u305F\u805E\u304D\u305F\u3044","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"],last:"\u5F15\u3063\u8D8A\u3057\u305F\u3089\u3001\u3061\u3087\u3063\u3068\u3055\u307F\u3057\u3044"},reply:{few:[{who:"ren",text:"\u305D\u308C\u3001\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3044\u307E\u3001\u5C4A\u3044\u305F\u304B\u3089"},{who:"ren",text:"\u5B85\u914D\u4FBF\u307F\u305F\u3044\u306B\u8A00\u3046\u306D"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3088\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u5F85\u3063\u3066\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u5165\u3063\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u51FA\u3057\u3066\u3088\u3002\u5E73\u6C17\u306A\u306E\u304B\u3068\u601D\u3046\u3058\u3083\u3093"},{who:"nagi",text:"\u304A\u305D\u304F\u3066\u3082\u3044\u3044\uFF1F"},{who:"ren",text:"\u3044\u3044\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u307E\u3060\u3042\u308B\u3093\u3060\u3002\u5E30\u308A\u306B\u534A\u5206\u3053\u3057\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u3059\u3054\u304F\u3046\u308C\u3057\u3044\u9854\u3057\u3066\u308B"},{who:"ren",text:"\u3057\u3066\u306A\u3044\u3088\u3002\u2026\u2026\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u8D70\u3063\u3066\u304F\u308B\u30CA\u30AE\u304C\u3001\u7A93\u304B\u3089\u898B\u3048\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u3082\u3063\u305F\u3044\u306A\u304F\u3066\u3001\u307E\u3060\u6301\u3063\u3066\u308B"},{who:"ren",text:"\u6821\u5EAD\u3067\u4E00\u4EBA\u3067\u6B4C\u3063\u3066\u305F\u3089\u3001\u732B\u304C\u5E30\u3063\u3066\u3044\u3063\u305F"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u5E30\u308A\u9053\u3001\u30CA\u30AE\u306F\u72AC\u306E\u8A71\u3067\u7B11\u3063\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u305D\u306E\u65E5\u306E\u3046\u3061\u306B\u3002"};var wn={nagi:Im},jl=["nagi","ren","kaya"];function Lm(n){let t=wn[n.who],e=s=>({who:n.who,text:s}),i=n.lit.tria.slice().sort();return[...t.meet,e(t.words.first),...i.map(s=>e(t.words.tria[s])),e(t.words.last),...t.reply[["few","few","many","all"][i.length]]]}var Dm=n=>{let t=wn[n.who].late;return t[Math.min(n.night,t.length)-1]};var Jl={run:13,bike:20,swim:13},Bm={run:7,bike:10,swim:7},m2={run:3.5,bike:6,swim:3.5},Js=(n,t)=>n.float?Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z):Math.hypot(n.x-t.x,n.z-t.z,Math.max(0,Math.abs(n.y-t.y)-2)),g2={nagi:(n,t,e)=>{let i=t.mode;return e<Jl[i]?n.min=Math.min(n.min,e):n.min>=Bm[i]&&(n.min=1e9),n.min<Bm[i]&&e>n.min+m2[i]}};function x2(n,t){n.lights.forEach((e,i)=>{e.awake=t.includes(i),e.wake=e.awake?1:0,e.min=1e9,e.far=0,e.back=!1})}function Nm(n,t,e,i){let s=n.w;if(e.lit[i])t.lit=e.lit[i];else{let r=s.meet||{x:146,z:206,yaw:Math.PI};s.lights=[],t.free=!0,s.gate={x:r.x,y:r.y==null?s.P.at(r.x,r.z):r.y,z:r.z,yaw:r.yaw,r:2.4,hide:!0}}x2(s,t.lit)}function zm(n,t,e,i){let s={wake:-1,recall:-1};return t.w.lights.forEach((r,o)=>{if(!r.awake&&(e.lit.includes(o)||g2[n](r,t.b,Js(r,t.b))))r.awake=!0,e.lit.includes(o)||(s.wake=o);else if(r.awake&&!r.back&&!e.lit.includes(o)){let a=Js(r,t.b);r.far=Math.max(r.far,a),a<r.far-2&&(r.back=!0,s.recall=o)}r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,i*2.2)}),s}var Fm=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),yf=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),v2={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function Um(n,t,e){let i=v2[n],s=t.bg.slice(),r=t.top.slice();return o=>{if(!i)return e;let a=Math.pow(o,1.7),l={};t.bg=yf(s,Fm(i.bg),a),t.top=yf(r,Fm(i.top),a);for(let c in i.light)l[c]=yf(e[c],i.light[c],a);return l}}var Om={nagi:{line:"B",job:"\u30E1\u30FC\u30B8",power:"echo"},ren:{line:"G",job:"\u30B9\u30AB\u30A6\u30C8",power:"hold"},kaya:{line:"R",job:"\u30CA\u30A4\u30C8",power:"tie"}},km=["yuna","mata","kagami"];var Mf=127.27272727272727,Gm="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",yT=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([n,t])=>({name:n,bar:t,at:t*4*60/132})),Hm=.1;function Vm(n,t,e={}){let i=(e.dir||"")+(e.file||"main.mp3"),s=n.createGain();s.gain.value=.5,s.connect(t||n.destination);let r=null,o=null,a=0,l=null,c=0,h=()=>r||(r=fetch(i).then(u=>{if(!u.ok)throw new Error(i+" "+u.status);return u.arrayBuffer()}).then(u=>new Promise((p,g)=>n.decodeAudioData(u,p,g))).then(u=>{let p=u.getChannelData(0),g=0,b=0;for(let y=0;y<u.sampleRate*.25;y++){let d=Math.abs(p[y]);d>b&&(b=d,g=y)}a=g/u.sampleRate+.45-5e-4,o=u}).catch(u=>{throw r=null,u})),f=(u,p)=>{let g=n.currentTime;u.g.gain.cancelScheduledValues(g),u.g.gain.setTargetAtTime(0,g,p/3),u.s.stop(g+p*2)};return{load:h,async play(u=0,p=.05){let g=++c;if(await h(),g!==c)return;l&&f(l,.15);let b=n.createBufferSource(),y=n.createGain(),d=n.currentTime+.02;u=Math.max(0,u)%Mf,b.buffer=o,b.loop=!0,b.loopStart=a+Hm,b.loopEnd=a+Hm+Mf,b.connect(y),y.connect(s),y.gain.setValueAtTime(0,d),y.gain.linearRampToValueAtTime(1,d+p),b.start(d,a+u),l={s:b,g:y,t:d,at:u}},stop(u=.8){c++,l&&(f(l,u),l=null)},volume(u,p=.3){s.gain.setTargetAtTime(u,n.currentTime,p/3)},get now(){return l?(l.at+Math.max(0,n.currentTime-l.t))%Mf:null}}}var y2={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},_f={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Xm(){let n=null,t,e,i,s=null,r=!0,o="",a=null,l=!1,c=()=>{if(r)try{if(!n){n=new(window.AudioContext||window.webkitAudioContext),t=n.createGain(),t.gain.value=.7;let y=n.createDynamicsCompressor();t.connect(y),y.connect(n.destination),e=n.createGain(),e.connect(t),i=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let d=i.getChannelData(0),x=0;for(let E=0;E<d.length;E++)x=x*.6+(Math.random()*2-1)*.4,d[E]=x}n.resume()}catch{n=null}},h=()=>{a||(a=Vm(n,e,{dir:"music/"})),l=!0,a.play(0,1.2).then(()=>{l?s&&s.ch.gain.setTargetAtTime(0,n.currentTime,.6):a.stop(.1)}).catch(()=>{})},f=()=>{if(l=!1,a&&a.stop(),s){let y=s;s=null,y.g.gain.setTargetAtTime(0,n.currentTime,.5),setTimeout(()=>y.all.forEach(d=>{try{d.stop()}catch{}}),2500)}},u=y=>{if(o=y,!n||!r)return;f();let d=n.createGain(),x=n.currentTime,E=[];d.gain.value=0,d.gain.setTargetAtTime(1,x,1.6),d.connect(t);let w=n.createBiquadFilter();w.type="lowpass",w.frequency.value=y==="athlon"?520:1300;let A=n.createGain();w.connect(A),A.connect(d),y2[y].forEach((I,U)=>{for(let X of[-3,4]){let R=n.createOscillator(),L=n.createGain(),O=n.createOscillator(),_=n.createGain();R.type=U?"triangle":"sine",R.frequency.value=I/(U?1:2),R.detune.value=X,L.gain.value=.017,O.frequency.value=.05+U*.023+(X>0?.011:0),_.gain.value=.013,O.connect(_),_.connect(L.gain),R.connect(L),L.connect(w),R.start(),O.start(),E.push(R,O)}});let v=n.createBufferSource(),m=n.createBiquadFilter(),T=n.createGain();v.buffer=i,v.loop=!0,m.type="lowpass",m.frequency.value=_f[y][0],T.gain.value=_f[y][1],v.connect(m),m.connect(T),T.connect(d),v.start(),E.push(v),s={g:d,all:E,n:T,f:m,k:y,ch:A},h()},p=(y,d,x,E,w)=>{let A=n.currentTime+d,v=n.createOscillator(),m=n.createGain();v.type=w||"sine",v.frequency.value=y,m.gain.setValueAtTime(0,A),m.gain.linearRampToValueAtTime(E,A+.012),m.gain.exponentialRampToValueAtTime(1e-4,A+x),v.connect(m),m.connect(t),v.start(A),v.stop(A+x+.05)},g=(y,d,x,E)=>{let w=n.currentTime,A=n.createBufferSource(),v=n.createBiquadFilter(),m=n.createGain();A.buffer=i,A.playbackRate.value=.8+Math.random()*.4,v.type="bandpass",v.frequency.value=y,v.Q.value=E||.8,m.gain.setValueAtTime(x,w),m.gain.exponentialRampToValueAtTime(1e-4,w+d),A.connect(v),v.connect(m),m.connect(t),A.start(w,Math.random()),A.stop(w+d)},b=()=>n&&r&&n.state==="running";return{start:c,world:u,stop:f,get ac(){return n},get out(){return t},duck(y){n&&e.gain.setTargetAtTime(y?.5:1,n.currentTime,y?.12:.5)},get tune(){return a&&a.now},get on(){return r},set(y){r=y,y?(c(),o&&u(o)):n&&(f(),n.suspend())},hide(y){n&&(y?n.suspend():r&&n.resume())},speed(y){b()&&s&&s.n.gain.setTargetAtTime(_f[s.k][1]*(1+y*.32),n.currentTime,.2)},step(y){b()&&g(170+Math.random()*60,.09,.1+y*.025,1.1)},jump(){b()&&g(520,.22,.1)},land(y){b()&&g(110,.2,Math.min(.5,.12+y*.04),.9)},bump(y){b()&&g(260+Math.random()*200,.12,Math.min(.4,.1+y*.04),2)},swish(){b()&&g(380,.7,.22,.5)},ring(){b()&&(g(1400,.7,.2,.6),p(587,0,.6,.06),p(880,.07,.7,.06))},lamp(y){if(!b())return;let d=[523.3,659.3,784,1046.5,1318.5];for(let x=0;x<=y+1;x++)p(d[x],x*.11,1.5,.12),p(d[x]*2,x*.11,.7,.03)},gate(){b()&&[261.6,392,523.3,659.3,784,1046.5].forEach((y,d)=>p(y,d*.09,2.2,.08,"triangle"))}}}var Wm={run:1,bike:.9};function Ym(n,t,e){let i={dir:"voice/",ver:1,duck:null,...e||{}},s=n.createGain(),r=n.createGain();s.connect(t||n.destination),r.connect(s);let o=new Map,a=null,l=null,c=!0,h=null,f=0,u=0,p=0,g=!0,b=0,y=(v,m)=>fetch(`${i.dir}${v}?v=${i.ver}`).then(T=>{if(!T.ok)throw new Error(`voice ${T.status} ${v}`);return T[m]()}),d=()=>a||(a=y("lines.json","json").then(v=>l=v).catch(v=>{throw a=null,v})),x=v=>(o.has(v)||o.set(v,y(v,"arrayBuffer").then(m=>new Promise((T,I)=>{n.decodeAudioData(m,T,I)})).then(m=>(o.get(v).now=m,m)).catch(m=>{throw o.delete(v),m})),o.get(v)),E=(v,m)=>l&&l[v]&&l[v].say&&l[v].say[m]||null,w=v=>{if(!h)return;let m=h,T=n.currentTime;h=null,m.g.gain.cancelScheduledValues(T),m.g.gain.setTargetAtTime(0,T,v||.03);try{m.s.stop(T+.2)}catch{}i.duck&&i.duck(!1)},A=(v,m,T,I)=>{let U=n.createBufferSource(),X=n.createGain();U.buffer=v,U.playbackRate.value=I,X.gain.value=T,U.connect(X),X.connect(r),U.start(n.currentTime,m[0],m[1]),U.onended=()=>X.disconnect()};return{lines:d,get on(){return c},get talking(){return!!h},has:(v,m)=>!!E(v,m),set(v){c=!!v,c||(f++,w())},ahead(v,m){return c?d().then(()=>Promise.all([l[v]&&l[v].air?x(l[v].air.file):0,...(m||[]).map(T=>E(v,T)).filter(Boolean).map(T=>x(T[0]))])).then(()=>{},()=>{}):Promise.resolve()},say(v,m){let T=++f;if(w(),!c)return 0;if(!l)return d().then(()=>{T===f&&this.say(v,m)},()=>{}),0;let I=E(v,m);if(!I)return 0;let U=R=>{if(T!==f||!c)return;let L=n.createBufferSource(),O=n.createGain(),_={s:L,g:O};L.buffer=R,L.connect(O),O.connect(s),L.start(),h=_,i.duck&&i.duck(!0),L.onended=()=>{O.disconnect(),h===_&&(h=null,i.duck&&i.duck(!1))}},X=x(I[0]);return X.now?U(X.now):X.then(U,()=>{}),I[1]},hush(){f++,w()},move(v,m,T){let I=(Wm[m.mode]||0)*Math.min(1,Math.abs(m.v||0)/(m.mode==="bike"?11:6));if(u+=(I-u)*Math.min(1,T/(I>u?14:9)),(p-=T)>0)return;let U=l&&l[v]&&l[v].air,X=U&&o.get(U.file);if(!c||!Wm[m.mode]||h||u<.18||!X||!X.now){p=.3,g=!0;return}let R=g?U.in:U.ex,L=U.pace*(1.75-.75*u)*(.95+Math.random()*.1);b=(b+1+(Math.random()<.4?1:0))%R.length,A(X.now,R[b],.12+.5*u*u,.95+.1*u),p=L*(g?.44:.56),g=!g}}}var w2="vendor/rapier.js",Tf=null,kt=n=>document.getElementById(n),Zm="triathlon-worlds-v1",wf=n=>`rgb(${n.map(t=>Math.round(t*255)).join(" ")})`,b2=n=>Math.atan2(Math.sin(n),Math.cos(n)),zf={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050"]},$s={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4",town:"\u753A\u306E\u4EBA"},$m={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},ra=new URLSearchParams(location.search),Qe=rp(),Re=Xm(),oe={tab:"night",world:"real",who:"rina",sound:!0,voice:!0,nights:{}};try{Object.assign(oe,JSON.parse(localStorage.getItem(Zm))||{})}catch{}var A2=ra.has("dev")||ra.get("world")==="athlon";A2||delete zf.athlon;ra.get("world")&&(oe.world=ra.get("world"),oe.tab="free");oe.tab!=="free"&&(oe.tab="night");(!oe.nights||typeof oe.nights!="object")&&(oe.nights={});zf[oe.world]||(oe.world="real");(!$s[oe.who]||oe.who==="town")&&(oe.who="rina");var oa=()=>{try{localStorage.setItem(Zm,JSON.stringify(oe))}catch{}},ti=null,tg=null,Xt=null,xn=null,Ks=null,Ve="load",ia=0,Ef=0,Zs=0,qm={},bt=null,eg=null,sa=null,Cf="",Rf=0,bf=0,gn=null,aa=[],eh=(n,t)=>{kt("say").textContent=n,kt("say").style.opacity=1,Zs=Math.max(t||3,(bt&&bn?bn.say(bt.who,n):0)+.6)},ns=(n,t)=>{aa=[],eh(n,t)},xi=(n,t)=>{Zs>0?aa.push([n,t]):eh(n,t)},bn=null,ng=n=>typeof n=="string"?[n]:n&&typeof n=="object"?Object.values(n).flatMap(ng):[],S2={real:["start","real"],tria:["tria","hint","home"],home:["home","meet","words","reply"]};function ig(){Re.ac&&(bn||(bn=Ym(Re.ac,Re.out,{dir:"voice/",duck:n=>Re.duck(n)})),bn.set(oe.sound&&oe.voice),bt&&bn.ahead(bt.who,S2[bt.at].flatMap(n=>ng(wn[bt.who][n]))))}var th=()=>{bn&&bn.hush()},Kl=(n,t)=>{for(let e of kt(n).children)e.setAttribute("aria-pressed",e.dataset.v===t)},Ff={night:"\u7720\u308B\u3068\u3001\u3082\u30461\u3064\u306E\u753A\u306B\u3044\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function Di(){Kl("worlds",oe.world),Kl("who",oe.who),Kl("tabs",oe.tab),kt("snd").textContent=oe.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",kt("vo").textContent=oe.voice?"\u58F0\u3042\u308A":"\u58F0\u306A\u3057",kt("vo").setAttribute("aria-pressed",oe.voice),kt("pnight").hidden=!bt,kt("pfree").hidden=!!bt,kt("back").textContent=bt?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",Ve!=="load"&&(kt("go").textContent=T2()),bt&&(Kl("cast",bt.who),kt("limit").textContent=bt.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",kt("limit").setAttribute("aria-pressed",!bt.limit),kt("again").hidden=!js(bt)&&bt.night===1,kt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var T2=()=>bt?bt.end?"\u6B21\u306E\u591C\u3078":js(bt)||bt.night>1||bt.t>5?`${bt.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function E2(n){let t=document.documentElement;t.style.setProperty("--bg",wf(n.bg)),t.style.setProperty("--ink",n.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",wf(n.lamp)),t.style.setProperty("--glass",n.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",n.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=wf(n.bg)}var sg=n=>qm[n]||(qm[n]=tg.make(n)),Jr=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z);function Ss(){Xt&&Xt.space.free();let n=bt?bt.at:oe.world;xn=xm(n),Xt=Am(n,Tf),Ks&&lf(Xt,Ks.body),gn=null;let t=bt?bt.who:oe.who;n==="tria"&&(Om[t]||{}).power==="echo"&&(Xt.echo=Wd()),bt&&(Nm(Xt,xn,bt,n),sa=null,Cf=""),ti.world(Xt),E2(Xt.w.pal),bt&&(eg=Um(n,Xt.w.pal,ti.base(Xt.w)),Rf=0,n==="home"&&Uf(Xt.w.gate,Xt.w.gate.yaw)),Qe.reset(Xt.b),kt("dots").innerHTML=Xt.w.lights.map(()=>"<i></i>").join(""),rg()}function Uf(n,t,e){gn={id:e||wn[bt.who].partner,h:sg(e||wn[bt.who].partner),s:{mode:"run",x:n.x,y:n.y,z:n.z,yaw:t,v:0}},ti.meet(gn.h)}var Of=()=>{gn=null,Qe.mid=null,ti.meet(null)};function Pf(){Ks=sg(bt?bt.who:oe.who),ti.setHero(Ks),Xt&&lf(Xt,Ks.body)}var rg=()=>{[...kt("dots").children].forEach((n,t)=>{n.className=(bt?xn.lit.includes(t):t<xn.lit.length)?"on":""}),kt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${xn.lit.length} / ${Xt.w.lights.length}`)},is=()=>{bt&&(oe.nights[bt.who]=bt),oa()};function og(n){oe.tab=n,bt=n==="night"?Pm(oe.nights[jl[0]],jl[0]):null}var If=[],Lf=null,$l=0,ag=0;function Kr(n,t,e){Ve="talk",$r.calm(),If=n,$l=-1,Lf=t,Kr.each=e;for(let i of["bar","chips","act"])kt(i).hidden=!0;kt("ride").hidden=!0,kt("say").style.opacity=0,aa=[],Zs=0,kt("talk").hidden=!1,cg()}function cg(){if(++$l>=If.length){kt("talk").hidden=!0,th();let t=Lf;Lf=null,t();return}let n=If[$l];kt("talk").children[0].textContent=$s[n.who],kt("talk").children[1].textContent=n.text,th(),bn&&bn.say(n.who,n.text),ag=performance.now(),Kr.each&&Kr.each($l,n),kt("talk").focus({preventScroll:!0})}kt("talk").addEventListener("click",()=>{performance.now()-ag>200&&cg()});function C2(n){Ve="cut",$r.calm(),th(),kt("fade").className="on",setTimeout(()=>{n(),kt("fade").className=""},480)}function kf(n,t,e){Ve="card",$r.calm();let i=kt("card").firstElementChild;i.innerHTML=`<h2 id="ct">${n}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...i.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{kt("card").hidden=!0,e[r][2]()})),kt("card").hidden=!1,i.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var nh=n=>{vf(bt,n),is(),C2(()=>{Ss(),Zr()})},Qm={tria:"\u5922\u306E\u753A",home:"\u671D\u306E\u99C5"};function Hf(){kf("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",Zr],...Object.keys(Qm).filter(n=>n!==bt.at&&bt.at!=="home").map(n=>{let t=bt.open.includes(n);return[Qm[n],t?`\u76EE\u3092\u3055\u307E\u3057\u3066\u3001${$s[wn[bt.who].partner]}\u306B\u4F1A\u3046`:"\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",()=>nh(n),t]}),[oe.voice?"\u58F0\u3092\u6D88\u3059":"\u58F0\u3092\u51FA\u3059","",()=>{kt("vo").click(),Hf()}],["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>Ts()]])}function R2(){if(bt.end&&Ql(bt),is(),bt.at!=="real"){Ss(),Zr(),bt.at==="tria"&&bt.night>1&&ns(`${bt.night}\u3064\u3081\u306E\u591C`,3),xi($m[Xt.b.mode][Gf()],6);return}let n=wn[bt.who],t=Xt.b,e=Xt.w.gate,i=n.start.map(r=>r.who).lastIndexOf(n.partner);t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw-1.9,Xt.space.move(t,!0),hg();let s={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};s.y=Xt.w.P.floor(s.x,s.z,t.y+1),lg(s,t.yaw+Math.PI),Kr([...n.start,{who:bt.who,text:n.real.gate}],()=>{vf(bt,"tria"),is(),Ss(),Zr(),kt("fade").className=""},r=>{r===i+2&&(Ve="dark",kt("fade").className="on",setTimeout(Of,480))})}function lg(n,t){Uf(n,t);let e=Xt.b;e.yaw=Jr(e,n),Qe.reset(e),Qe.yaw=e.yaw+1.25,Qe.pitch=.04,Qe.mid={x:(e.x+n.x)/2,y:n.y,z:(e.z+n.z)/2},kt("top").hidden=!0,document.body.className="play"}var hg=()=>{oe.sound&&(Re.start(),Re.world(Xt.w.sound)),ig()};function P2(){let n=wn[bt.who],t=Xt.w.gate;lg(t,Jr(t,Xt.b)),Kr(Lm(bt),()=>{Cm(bt),is();let e=js(bt),i=e>=3;kf("\u671D\u306B\u306A\u3063\u305F",`<p>${n.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e}\u3064</p>`,[i?["\u984C\u306E\u753B\u9762\u3078","",()=>Ts()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{Ql(bt),nh("tria")}],...i?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>Ts()]]])})}function I2(){let n=Dm(bt),t=js(bt);Ql(bt),is(),ih(!1),kf("\u671D\u306B\u306A\u3063\u305F",`<p>\u5BDD\u574A\u3057\u305F\u3002\u59CB\u767A\u306F\u3001\u3082\u3046\u51FA\u305F\u3042\u3068\u3002</p><p class="mail"><b>${$s[n.who]}\u304B\u3089</b>${n.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002`:"\u307E\u305F\u3001\u5922\u306E\u7D9A\u304D\u3078\u3002"}</p>`,[[`${bt.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>nh("tria")],["\u984C\u306E\u753B\u9762\u3078","",()=>Ts()]])}var $r=ap({canvas:kt("cv"),stick:kt("stick"),button:kt("act"),on:()=>Ve==="play",look:(n,t)=>Qe.look(n,t)}),Gf=()=>matchMedia("(pointer:coarse)").matches?1:0,ih=n=>{for(let t of["bar","chips","act"])kt(t).hidden=!n;kt("ride").hidden=!0};function Zr(){hg();let n=Ve==="card";if(Ve="play",document.body.className="play",kt("top").hidden=!0,ih(!0),kt("act").textContent=ug(),document.activeElement.blur(),!n&&(Qe.reset(Xt.b),ns(bt&&bt.at==="home"?`\u99C5\u3067\u3001${$s[wn[bt.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:$m[Xt.b.mode][Gf()],7),bt&&bt.at!=="real"&&!xn.lit.length)){let t=wn[bt.who][bt.at];if(bt.at==="home")for(let e of t.wake)xi(e,4);xi(t.enter,5),Xt.echo&&!bt.seen&&(bt.seen=!0,xi("\u7269\u306B\u8FD1\u3065\u304F\u3068\u62BC\u305B\u308B\u3002\u62BC\u3057\u305F\u529B\u306F\u3001\u5C11\u3057\u304A\u304F\u308C\u3066\u3001\u3082\u3046\u4E00\u5EA6\u3068\u3069\u304F",6))}}function Ts(n){Ve="top",$r.calm(),th(),Of(),document.body.className="",kt("top").hidden=!1,ih(!1),kt("say").style.opacity=0,aa=[],kt("lead").textContent=n||Ff[oe.tab],Re.stop&&Re.on&&L2(),Ss(),Di(),kt("go").focus({preventScroll:!0})}var L2=()=>{try{Re.stop()}catch{}},ug=()=>Xt.ride?Xt.ride.K.act:Xt.b.mode==="swim"?"\u5F37\u304F\u304B\u304F":"\u3068\u3076",fg=()=>{Ve==="play"&&$d(Xt)},jm=null;kt("ride").addEventListener("click",()=>{fg(),kt("ride").blur()});addEventListener("keydown",n=>{n.code==="KeyF"&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&fg()});function D2(){let n=zu(Xt),t=Xt.ride,e=t?t.off?"\u6B62\u307E\u308B\u2026":"\u304A\u308A\u308B":n?"\u306E\u308B":"",i=ug();kt("ride").hidden=!e,e&&kt("ride").firstChild.data!==e&&(kt("ride").firstChild.data=e),kt("act").textContent!==i&&(kt("act").textContent=i),n&&n!==jm&&Zs<=0&&eh(`${n.K.name}\u304C\u3042\u308B\u3002${Gf()?"\u300C\u306E\u308B\u300D":"F "}\u3067\u4E57\u308B`,3),jm=n}var Jm={ride:n=>{Re.jump(),xi(n.ride==="scooter"?"\u5F15\u3044\u305F\u65B9\u3078\u9032\u3080\u3002\u968E\u6BB5\u306F\u306E\u307C\u308C\u306A\u3044":"\u81EA\u8EE2\u8ECA\u3054\u3068\u4E57\u3063\u305F\u3002\u6C34\u306E\u4E0A\u3082\u6E21\u308C\u308B",4)},noexit:()=>ns("\u3053\u3053\u3067\u306F\u3001\u304A\u308A\u308B\u6240\u304C\u306A\u3044",3),walk:()=>xi("\u706F\u306F\u3001\u304A\u308A\u3066\u81EA\u5206\u306E\u8DB3\u3067\u3068\u3082\u3059",4),light:n=>{if(rg(),Re.lamp(xn.lit.length),!bt){ns(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${Xt.w.lights.length-xn.lit.length}\u3064`);return}xi(wn[bt.who].tria.lit[n],4),sa={n,open:xf(bt)},is()},open:()=>{bt||ns("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>ns("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{Re.swish(),ns("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},push:n=>{Re.bump(n.no?9:4),n.no&&Cf!=="heavy"&&(Cf="heavy",xi("\u91CD\u3044\u3002\u304A\u304F\u308C\u3066\u5C4A\u304F\u529B\u3068\u3001\u3044\u3063\u3057\u3087\u306B\u62BC\u305B\u308C\u3070",4))},echo:n=>n.both?Re.gate():Re.ring(),jump:()=>Re.jump(),land:n=>Re.land(n),bump:n=>Re.bump(n),swish:()=>Re.swish(),ring:()=>Re.ring(),gate:()=>{if(Re.gate(),bt){if(bt.at==="home")P2();else{let n=Tm(bt.at);nh(n)}return}Ve="end",setTimeout(()=>Ts("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Af={x:0,y:0,z:0,hold:!1};function Df(n){ia+=n;let t=Xt.b;if(Ve==="play"){let e=$r.read();t.mode!=="swim"&&e.qe&&Qe.look(-e.qe*1.9*n,0),df(Xt,xn,Qe.steer(e,t.mode),n),Qe.step(t,e,n),bt&&B2(n);for(let i of Xt.ev.splice(0))Jm[i.type]&&Jm[i.type](i.v);Re.speed(t.v),bn&&bt&&bn.move(bt.who,Xt.ride||t.air?Af:t,n),Ve==="play"&&D2()}else if(Ve==="talk"){let e=t.yaw;df(Xt,xn,Af,n),t.yaw=e,Qe.step(t,Af,n),Xt.ev.length=0}if(Ks.set({...t,joy:t.joy>0},ia,n),gn&&gn.h.set(gn.s,ia,n),Ve==="play"&&Ks.hit&&t.mode==="run"&&!t.air&&Re.step(t.v),Zs>0&&(Zs-=n)<=0){let e=aa.shift();e?eh(...e):kt("say").style.opacity=0}}function B2(n){let t=wn[bt.who],e=Xt.b,i=Xt.w.gate,s=Xt.ride?{wake:-1,recall:-1}:zm(bt.who,Xt,xn,n);if(s.wake>=0&&(Re.ring(),ns(t.tria.wake[s.wake],4)),s.recall>=0&&ns(t.tria.recall[s.recall],4),sa&&Zs<=0){let{n:r,open:o}=sa,a=()=>{o&&(xi(t.tria.open,4),xi("\u671D\u3078\u3082\u3069\u308B\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",5))};if(sa=null,gn&&!Xt.ride&&Js(Xt.w.lights[r],e)<9){F2(t.tria.chat[r],a);return}a()}(Rf-=n)<0&&(Rf=.5,ti.light(eg(Rm(bt))),Math.floor(bt.t/5)!==Math.floor((bt.t-.5)/5)&&is(),bt.at==="tria"&&N2(),bf=bt.at!=="tria"||xn.lit.length||!Xt.w.lights.some(r=>!r.awake&&Js(r,e)<Jl[e.mode])?0:bf+.5,bf===7&&xi(t.hint,5)),Em(bt,n)&&I2()}function N2(){let n=-1,t=75;if(Xt.w.lights.forEach((i,s)=>{let r=Js(i,Xt.b);r<t&&(t=r,n=s)}),n<0){gn&&Of();return}let e=Xt.w.lights[n];if(!gn||gn.n!==n){let i=z2(e);Uf(i,Jr(i,e),km[n]),gn.n=n}t<14&&(gn.s.yaw=Jr(gn.s,Xt.b))}var z2=n=>{let t=n.from[0],e=Math.atan2(t[0]-n.x,t[2]-n.z)+1.9,i=Xt.w.P,s={x:n.x+Math.sin(e)*2.6,z:n.z+Math.cos(e)*2.6};return s.y=i.floor(s.x,s.z,n.y+1),s};function F2(n,t){let e=Xt.b,i=gn.s;i.yaw=Jr(i,e),Qe.mid={x:(e.x+i.x)/2,y:(e.y+i.y)/2,z:(e.z+i.z)/2},Qe.yaw=Jr(e,i)+1.25,Qe.pitch=.04,Qe.k=1,Kr(n,()=>{Qe.mid=null,Qe.reset(e),Ve="play",ih(!0),document.activeElement.blur(),t()})}function Km(n,t,e){let i=kt(n);if(i.hidden=!t,!t)return;let s=Xt.b;i.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),i.querySelector("path").setAttribute("transform",`rotate(${(-b2(Math.atan2(t.x-s.x,t.z-s.z)-Qe.yaw)*57.2958).toFixed(1)})`)}function Bf(n){if(Qe.place(ti.cam,Xt,n,Ve==="top",ia),ti.draw(Xt,xn,ia,n),Ve!=="play")return;let t=Sm(Xt,xn),e=t.n>=0?Xt.w.lights[t.n]:null,i=e&&e.awake===!1,s=i&&Js(e,Xt.b)<Jl[Xt.b.mode];Km("near",e&&t,r=>s?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":i?`${e.name||"\u706F"}\u306E\u307B\u3046\u3078 ${r}m`:`\u706F\u307E\u3067 ${r}m`),kt("near").firstElementChild.style.display=s?"none":"",Km("door",Yl(xn)&&pf(Xt),r=>`${bt&&bt.at!=="tria"?"\u99C5":"\u9580"}\u307E\u3067 ${r}m`)}var Nf=2,Zl=0,Sf=0,Vf=()=>ti.size(innerWidth,innerHeight,Nf);function dg(n){requestAnimationFrame(dg);let t=n-Ef,e=Math.min(.05,t/1e3);Ef=n,!(document.hidden||!Xt)&&(++Sf>40&&t<300&&(Zl+=(t-Zl)*.04,Zl>30&&Nf>.8&&Sf>100&&(Nf-=.4,Sf=0,Zl=0,Vf())),Df(e),Bf(e))}kt("cast").innerHTML=jl.map(n=>`<button data-v="${n}" ${wn[n]?"":"disabled"}><b>${$s[n]}</b><span>${wn[n]?"\u3053\u306E\u4EBA\u306E\u591C\u3092\u6B69\u304F":"\u6E96\u5099\u4E2D"}</span></button>`).join("");kt("worlds").innerHTML=Object.entries(zf).map(([n,t])=>`<button data-v="${n}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");kt("who").innerHTML=Object.entries($s).filter(([n])=>n!=="town").map(([n,t])=>`<button data-v="${n}">${t}</button>`).join("");kt("top").addEventListener("click",n=>{let t=n.target.closest("button[data-v]");if(!t||Ve!=="top"||t.parentNode.id==="cast")return;if(t.parentNode.id==="tabs"){if(oe.tab===t.dataset.v)return;og(t.dataset.v),oa(),kt("lead").textContent=Ff[oe.tab],Ss(),Pf(),Di();return}let e=t.parentNode.id==="who"?"who":"world";oe[e]!==t.dataset.v&&(oe[e]=t.dataset.v,oa(),Di(),e==="who"?Pf():Ss())});kt("go").addEventListener("click",()=>{Ve==="top"&&(bt?R2():Zr())});kt("back").addEventListener("click",()=>bt?Hf():Ts());kt("vo").addEventListener("click",()=>{oe.voice=!oe.voice,oa(),Di(),bn&&bn.set(oe.sound&&oe.voice)});kt("limit").addEventListener("click",()=>{bt.limit=!bt.limit,is(),Di()});kt("again").addEventListener("click",n=>{if(n.target.dataset.sure){delete n.target.dataset.sure;let t=bt.limit;bt=gf(bt.who),bt.limit=t,is(),Ss(),Di()}else Di(),n.target.dataset.sure=1,n.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});kt("snd").addEventListener("click",()=>{oe.sound=!oe.sound,oa(),Di(),Re.set(oe.sound),oe.sound&&Re.world(Xt.w.sound),ig(),kt("snd").blur()});addEventListener("keydown",n=>{n.code==="Escape"&&Ve==="play"&&(bt?Hf():Ts())});addEventListener("resize",()=>ti&&Vf());document.addEventListener("visibilitychange",()=>Re.hide(document.hidden));kt("piano").textContent=Gm;(async()=>{og(oe.tab),kt("lead").textContent=Ff[oe.tab],Di();try{ti=sp(kt("cv"))}catch{kt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[n,t]=await Promise.all([im("frame.bin?v=4"),import(new URL(w2,location.href).href)]);tg=n,Tf=t.default,await Tf.init()}catch(n){kt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(n);return}oe.sound||Re.set(!1),Vf(),Ss(),Pf(),Ve="top",kt("go").disabled=!1,Di(),window.__tri={V:ti,C:Qe,inp:$r,tick:Df,draw:Bf,play:Zr,title:Ts,snd:Re,get G(){return Xt},get S(){return xn},get mode(){return Ve},get N(){return bt},get friend(){return gn},get vo(){return bn}},ra.has("still")?(Df(1/60),Bf(1/60)):requestAnimationFrame(n=>{Ef=n,dg(n)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
