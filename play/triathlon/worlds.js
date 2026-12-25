(()=>{var im=Object.create;var uf=Object.defineProperty;var sm=Object.getOwnPropertyDescriptor;var rm=Object.getOwnPropertyNames;var om=Object.getPrototypeOf,am=Object.prototype.hasOwnProperty;var ff=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var On=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var lm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rm(t))!am.call(i,s)&&s!==e&&uf(i,s,{get:()=>t[s],enumerable:!(n=sm(t,s))||n.enumerable});return i};var kn=(i,t,e)=>(e=i!=null?im(om(i)):{},lm(t||!i||!i.__esModule?uf(e,"default",{value:i,enumerable:!0}):e,i));var jl=On((JA,Ql)=>{(function(i){"use strict";let t=(c,p,x)=>c.map((_,y)=>_+p[y]*(x??1)),e=(c,p)=>c.map((x,_)=>x-p[_]),n=(c,p)=>c[0]*p[0]+c[1]*p[1]+c[2]*p[2],s=c=>{let p=Math.hypot(c[0],c[1],c[2])||1;return[c[0]/p,c[1]/p,c[2]/p]},r=(c,p)=>[c[1]*p[2]-c[2]*p[1],c[2]*p[0]-c[0]*p[2],c[0]*p[1]-c[1]*p[0]],o=(c,p,x)=>c.map((_,y)=>_+(p[y]-_)*x),a=(c,p,x)=>c+(p-c)*x,h=(c,p,x)=>Math.max(p,Math.min(x,c)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function u(c,p,x){let _=s(o(p,s(t(c,p,.42)),x)),y=n(_,c),d=h(y,-.342,.588),g=s(r(c,[1,0,0])),T=e(_,c.map(b=>b*y)),A=n(T,g)>.02?s(T):g;return s(t(A.map(b=>b*Math.sqrt(1-d*d)),c,d))}function f(c,p){let x=c.q,_=s(x.sp),y=(O,N,M)=>{let w=[Math.cos(N),M||0,-Math.sin(N)],E=n(O,w);return s(e(w,[O[0]*E,O[1]*E,O[2]*E]))},d=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),g=y(_,x.pt||0,(x.pdrop||0)*.6),T={};T.pel=[0,0,0],T.wai=t(T.pel,_,l.lo);let A=s(x.ch),b=y(A,x.tw||0,-(x.pdrop||0)*.5),v=r(b,A),m=s(x.hd);T.che=t(T.wai,A,l.up),T.nec=t(t(T.che,s(o(A,m,.4)),l.neck),v,.008),T.hea=t(t(T.nec,m,l.head*.92),[0,0,1],.012);for(let[O,N]of[["L",1],["R",-1]]){let M=x["g"+O]||0,w=s(x["a"+O]),E=Math.max(0,w[1]+.25);T["sh"+O]=t(t(t(T.che,b,(l.sh-E*.022)*N),A,-.034+E*.05+(x.br||0)*.02),v,M),T["el"+O]=t(T["sh"+O],w,l.ua);let C=s(x["f"+O]);T["wr"+O]=t(T["el"+O],C,l.fa),T["fd"+O]=C,T["ha"+O]=t(T["wr"+O],C,.075),T["hi"+O]=t(t(T.pel,d,l.hip*N),_,-.03);let z=s(x["t"+O]),G=s(x["s"+O]);T["kn"+O]=t(T["hi"+O],z,l.thigh),T["an"+O]=t(T["kn"+O],G,l.shin);let J=x["p"+O],$=x["y"+O]||0,Q=[Math.sin($),0,Math.cos($)],Z=s(e(Q,[G[0]*n(Q,G)*.3,G[1]*n(Q,G)*.3,G[2]*n(Q,G)*.3])),j=x["d"+O]?s(x["d"+O]):u(G,Q,h(J,0,1)),tt=s(r([1,0,0],j));!x["d"+O]&&tt[1]>0&&Math.abs(tt[1])>.02&&J<.2&&tt.forEach((at,rt)=>tt[rt]=-at);let st=n(tt,G)<0?tt.map(at=>-at):tt;T["fw"+O]=j,T["so"+O]=st,T["tw"+O]=x["e"+O]?s(x["e"+O]):s(t(j,st,-.62*h(J,0,1)*(G[2]<-.1&&G[1]<-.5?1:.25))),T["he"+O]=t(t(T["an"+O],j,-.052),st,l.ank),T["ba"+O]=t(t(T["an"+O],j,.098),st,l.ank),T["to"+O]=t(T["ba"+O],T["tw"+O],.062),T["b0"+O]=T["he"+O],T["b1"+O]=t(T["ba"+O],st,.004),T["b2"+O]=T["to"+O]}let R=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])R=Math.min(R,T[O][1]);c.lo!=null&&(R=c.lo);let B=x.w>=0?a(T.anL[2],T.anR[2],x.w):0,U=Math.cos(c.yaw),W=Math.sin(c.yaw),I=Math.cos(c.bank||0),P=Math.sin(c.bank||0),k=O=>{let N=O[1]-R,M=O[0]*I-N*P,w=O[0]*P+N*I,E=O[2]-B;return[M*U+E*W+p[0],w,-M*W+E*U+p[2]]},S=k([0,0,0]),L=O=>e(k(O),S),F={},X=/^(so|fw|tw|fd)[LR]$/;for(let O in T)F[O]=X.test(O)?L(T[O]):k(T[O]);F.low=R,F.up=L(_),F.left=L(g),F.cu=L(A),F.cl=L(b),F.cf=L(v),F.pf=L(r(g,_)),F.hu=L(m);let V=x.hy||0,D=[Math.sin(V),0,Math.cos(V)],H=n(m,D);return F.hf=L(s(e(D,m.map(O=>O*H)))),F.bodyL=L([1,0,0]),F.ground=[p[0],0,p[2]],F}i.LightJoints={L:l,joints:f},typeof Ql<"u"&&Ql.exports&&(Ql.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var p0=On((KA,Jl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof ff<"u"&&jl();function s(r,o,a,h){let l=h!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,h):t[r]||t.rina,u=a||0,f=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*u],br:.25*u});return n.joints({q:f,yaw:o||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Jl<"u"&&Jl.exports&&(Jl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var m0=On(($A,Kl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,h=9.8,l=.052,u=.062,f=(N,M,w)=>Math.max(M,Math.min(w,N)),c=(N,M,w)=>N+(M-N)*w,p=N=>(N=f(N,0,1),N*N*(3-2*N)),x=N=>(N%1+1)%1,_=N=>{let M=Math.hypot(...N)||1;return N.map(w=>w/M)},y=(N,M,w)=>_(N.map((E,C)=>c(E,M[C],w)));function d(N,M){let w=0;for(;w<N.length-2&&N[w+1][0]<=M;)w++;let E=N[w],C=N[w+1],z=N[w-1]||[2*E[0]-C[0],E[1]],G=N[w+2]||[2*C[0]-E[0],C[1]],J=C[0]-E[0],$=f((M-E[0])/J,0,1),Q=(C[1]-z[1])/(C[0]-z[0])*J,Z=(G[1]-E[1])/(G[0]-E[0])*J,j=$*$,tt=j*$;return(2*tt-3*j+1)*E[1]+(tt-2*j+$)*Q+(-2*tt+3*j)*C[1]+(tt-j)*Z}let g={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},T=N=>Math.min(.62+.205*N,1.6+.051*N),A=N=>Math.min(.95,.59+.055*N),b=5.4,v=(n+s)*.997,m=64,R=.17,B=-.27,U=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function W(N,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},g,N),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:R,b:2,g:!0},R:{z:B,b:22,g:!0}}}}function I(N,M){let w=U[0],E=U[1],C=p(M),z=c(w.px,E.px,C);N.on=!1,N.set=C,N.f.L.z=R-z,N.f.R.z=B-z,N.slope=0,N.load=1,N.f.L.b=c(w.bL,E.bL,C),N.f.R.b=c(w.bR,E.bR,C),N.px=z*N.size}function P(N){N.on=!0,N.t=0,N.ph=.5,N.acc=.9,N.f.L.g=!0,N.f.R.g=!1,N.f.L.len=N.f.L.z+.5,N.f.L.z0=N.f.L.z,N.f.R.u0=.5,N.f.L.b0=null}let k=(N,M,w,E)=>4+1.55*Math.max(0,N-5.5)+Math.atan(M/h)/t+Math.atan(.0049*w*Math.abs(w)/h)/t+E*(E>0?26:17),S=N=>-.05-.27*Math.max(0,N.acc)+.16*Math.max(0,-N.acc)+(N.CL||A(N.v))*.47,L=N=>p(Math.max(0,N.acc)/.5),F=3.9;function X(N,M,w){let E=Math.max(0,M.v)/N.size;N.t+=w,N.v=E,N.acc+=(f((M.a||0)/b,-.6,1)-N.acc)*(1-Math.exp(-w/.1)),N.slope+=((M.slope||0)-N.slope)*(1-Math.exp(-w/.15)),N.tired=M.tired||0;let C=N.slope;N.SL=c(T(E),Math.min(T(E),Math.max(.6,E/F)),N.on?L(N):0)*N.st.len*(1-.6*C)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),N.CL=A(E)*(1+1.2*C)*(1+.1*N.tired),N.sd=f(N.CL/(2*N.SL),.12,.42);let z=E*w,G=N.ph;N.hit="";let J=M.hop;if(N.pre=0,N.leap){let $=N.leap;N.sd=$.c2/2,N.ph+=w*(1-$.c2)/2/$.tf,Math.floor(N.ph*2)>$.n&&(N.leap=null,N.abs=1,N.absT=$.tf)}else{let $=f(N.sd*2,.05,.98),Q=x(N.ph*2);if(N.abs&&Q>$&&(N.abs=0),J&&J.id!==N.did&&N.on){let j=J.d/N.size,tt=x($-Q),st=Math.max(0,Math.round(j/N.SL-tt)),at=(tt+st)*N.SL;at>.12&&(N.SL*=f(j/at,.84,1.18)),st===0&&Q<$&&(N.pre=1,N.preT=J.tf)}N.ph+=z/(2*N.SL);let Z=x(N.ph*2);N.pre&&Z>=$&&(N.leap={tf:J.tf,c2:$,n:Math.floor(N.ph*2)},N.did=J.id,N.pre=0)}for(let $ of["R","L"]){let Q=$==="R"?0:.5,Z=x(N.ph+Q),j=x(G+Q),tt=N.f[$];Z<j&&(tt.g=!0,tt.out=!1,tt.z=S(N),tt.z0=tt.z,tt.len=N.CL,N.hit=$==="R"?"right":"left",N.n++),tt.g&&(tt.z-=z,tt.s=f((tt.z0-tt.z)/tt.len,0,1),(tt.out||tt.z<=tt.z0-tt.len||Z>=Math.max(N.sd,.44))&&(tt.g=!1,tt.u0=Math.min(Z,.6)))}}let V=(N,M)=>(M*15+4*(1-p(N/.25)))*(1-p((N-.3)/.2))+(58+8*M)*Math.pow(p((N-.34)/.86),1.05);function D(N,M,w,E,C){let z=Math.atan(C||0);E-=N*(C||0);let G,J,$,Q;do G=M*t-z,J=N-a*Math.cos(G)+o*Math.sin(G)-w,$=E-(a*Math.sin(G)+o*Math.cos(G)+.004),Q=Math.hypot(J,$),M+=.4;while(Q>v&&J<0&&M<m);let Z=Q>v;return Q=f(Q,.3,v),{th:(Math.atan2(J,$)+Math.acos(f((n*n+Q*Q-s*s)/(2*n*Q),-1,1)))/t,out:Z,kn:180-Math.acos(f((n*n+s*s-Q*Q)/(2*n*s),-1,1))/t,b:G}}function H(N,M){M=M||{};let w=N.st,E=N.v,C=Math.max(0,N.acc),z=Math.max(0,-N.acc),G=M.tired||0,J=N.on&&M.dig||0,$=J*(1-G*.28),Q=L(N),Z=N.on?p((J-.62)/.34)*(1-G*.25)*(1-.6*Q):0,j=M.br||0,tt=N.slope,st=N.sd,at=f(E/6.5,0,1.1),rt=x(N.ph),mt=U[0],ft=U[1],yt=w.rd||{},Dt=Xt=>c(mt[Xt],ft[Xt]+(yt[Xt]||0),N.set),zt=N.on?p(N.t/.42):0,et=Math.cos(e*2*rt),Rt=N.on?f(.35+E/4,0,1):0,It=k(E*N.size,N.acc*b*N.size,M.wind==null?E*N.size:M.wind,tt)+w.lean+15*Q+2.2*et*at,Gt=It*.93-3*et*at+G*4+$*1.5-j*2.2,vt=Math.min(It*.42,22)-4+G*2.5*(1+Math.sin(e*2*rt)*.8)-j*1.5*(J+G)+w.head,me=.17*Rt*w.twist*Math.cos(e*(rt-.8))*(1+C*.5+$*.2),Qt=-me*(1.75+.95*$+.45*Z+.4*G),Ht=N.SL/Math.max(1.2,E),K=x(rt*2),Y=f(st*2,.05,.98),lt=Ht*Y,wt=N.leap?N.leap.tf:Ht-lt,xt=N.leap?Math.sin(Math.PI*f((K-Y)/(1-Y),0,1)):0,Ct=h*wt/2,Tt=.835-.085*C-.012*G,dt=(K-Y)/(1-Y)*wt,gt=Xt=>Math.min(.1,h*Xt/2*lt/Math.PI*1.1),St=Math.min(.05,Ct*lt/Math.PI*1.25+.006)*w.bounce*(1+G*.3),kt=p(K/Y),nt=N.pre?c(St,Math.max(St,gt(N.preT)),kt):N.abs?c(Math.max(St,gt(N.absT)),St,kt):St,pt=Math.sin(Math.PI*f(K/Y,0,1));N.load=N.on?K<Y?1+nt*Math.pow(Math.PI/lt,2)/h*pt:0:1;let _t=K<Y?Tt-nt*pt:Tt+(Ct*dt-h*dt*dt/2)*(N.leap?1:w.bounce);It+=3*xt,Gt-=2*xt,zt<1&&(It=c(Dt("sp"),It,zt),Gt=c(Dt("ch"),Gt,zt),vt=c(Dt("hd"),vt,zt),me=c(Dt("pt"),me,zt),Qt=c(Dt("tw"),Qt,zt),_t=c(Dt("Y"),_t,zt));let At=K<Y?Math.sin(Math.PI*K/Y):0,Bt=rt<.5?-1:1,Nt=Bt*(.022*At*at+.03*G*Math.sin(Math.PI*K))*zt,Zt=Bt*.07*At*at*zt,Mt={w:-1,hy:0,ph:rt,amp:1,roll:0,pt:me,tw:Qt,pdrop:Zt,px:N.on?0:N.px||0},oe=(Xt,ye)=>[Xt,-Math.cos(ye),Math.sin(ye)],qt=(25+5.6*Math.min(E,7.6))*w.knee*(1-G*.13)+C*6+$*(19-15*Q)+Z*9+tt*90,Ft=(52+10*Math.min(E,7.4))*w.kick*(1-G*.07)-C*24+$*8+Z*6;for(let[Xt,ye,_n]of[["R",-1,0],["L",1,.5]]){let we=N.f[Xt],ps=x(rt+_n),zs=[Math.sin(ye*.05),0,Math.cos(.05)],Us=-.03*Math.sin(It*t)-Math.sin(me)*r*ye,Os=_t-.03*Math.cos(It*t),Ye,En,Cn;Mt["y"+Xt]=ye*.05;let ks=ze=>[zs[0]*Math.cos(ze),-Math.sin(ze),Math.cos(ze)];if(we.g){N.on&&(we.b=N.n<1&&Xt==="L"?c(we.b0=we.b0==null?we.b:we.b0,62,p((we.s||0)/.95)):V(we.s||0,C)+60*tt*(1-p((we.s||0)/.3)));let ze=D(we.z,we.b,Us,Os,tt);Ye=ze.th,En=ze.kn,Cn=ks(ze.b),we.th=Ye,we.kn=En,we.ba=ze.b,we.out=ze.out&&N.on&&we.z<0,Mt["e"+Xt]=[zs[0],tt-.02,1],Mt["p"+Xt]=f(ze.b/1.1,0,1)}else{let ze=we.u=f((ps-(we.u0||0))/(1-(we.u0||0)),0,1),q=.17*Rt*w.twist*Math.cos(e*(_n-.8+(ye<0,0)))*(1+C*.5),it=D(S(N),V(0,C)+60*tt,-.03*Math.sin(It*t)-Math.sin(q)*r*ye,Tt-.03,tt),ut={th:we.th,kn:we.kn};if(ut.th==null){let ae=D(we.z,we.b,Us,Os,tt);ut.th=we.th=ae.th,ut.kn=we.kn=ae.kn}let ct=Math.max(qt,it.th+8),ht=Math.max(Ft,ut.kn+10);Ye=d([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*Z],[.3,c(ut.th,ct,.36-.05*Z)],[.55,ct*.94],[.68,ct],[.84,c(ct,it.th,.45)],[1,it.th],[1.1,it.th-9]],ze),En=d([[-.1,ut.kn-4],[0,ut.kn],[.14,c(ut.kn,ht,.6-.12*Z)],[.36,ht],[.56,ht*.9],[.76,c(ht,it.kn,.55)],[.92,Math.max(9,c(ht,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],ze),xt&&(ps>.5?(Ye+=20*xt,En=Math.max(8,En-6*xt)):(Ye-=9*xt,En+=16*xt));let Pt=we.ba==null?we.b*t:we.ba,Vt=it.b,Lt=.045*Math.sin(Math.PI*f(ze,0,1)),Ut=0,jt,Kt;do{let ae=(Ye-En)*t,Wt=ae+(88-36*Math.exp(-ze*9))*t;Cn=y(y([zs[0]*.8,-Math.cos(Wt),Math.sin(Wt)],ks(Pt),1-p(ze/.22)),ks(Vt),p((ze-.66)/.34)),Kt=y([zs[0],tt-.02,1],Cn,p(ze/.16));let le=Os-n*Math.cos(Ye*t)-s*Math.cos(ae),Be=Math.hypot(Cn[0],Cn[2]),be=-o*Be*(Cn[2]<0?-1:1);jt=Math.min(le+be-l*Cn[1],le+be+a*Cn[1],le+be+a*Cn[1]+u*Kt[1])-Lt-tt*(Us+n*Math.sin(Ye*t)+s*Math.sin(ae)),jt<0&&(Ye+=Math.min(3,-jt*90),En+=Math.min(6,-jt*180))}while(jt<-.001&&++Ut<14);Mt["p"+Xt]=.2,Mt["e"+Xt]=Kt}Mt["d"+Xt]=Cn,Mt["t"+Xt]=oe(-ye*.05+ye*.03*G,Ye*t),Mt["s"+Xt]=oe(-ye*.015,(Ye-En)*t);let Vi=Math.cos(e*(ps-.29)),Un=Vi*(1+.3*$*(1-Vi*Vi)),ms=-ye*(M.bend||0),gs=(14+26*at+C*15+$*25+Z*12)*w.arm*(1-G*.16)*(ms>0?1+.22*ms:1+.32*ms),Br=O(N,Xt),wi=-13-27*Q+gs*(1-.24*Q)*Un+(Un>0?3:0)-4*$,Hs=93+w.elbow+(11+24*$)*Math.max(0,Un)+11*Math.min(0,Un)-14*Math.exp(-Math.pow((Un+.1)/.35,2))-G*6-$*10*Math.max(0,-Un),Nr=.16+.12*Math.max(0,-Un)+G*.16+w.out+.12*Math.max(0,ms)+.2*xt,Gs=N.on?p(N.t/.3):0;wi=c(Br[0],wi,Gs),Nr=c(Br[1],Nr,Gs),Hs=c(Br[2],Hs,Gs);let zo=(wi+Hs)*t;wi*=t,Mt["a"+Xt]=[ye*Nr,-Math.cos(wi),Math.sin(wi)],Mt["f"+Xt]=[-ye*c(.05,.42,f(.5+Un*.5,0,1))*c(.3,1,Gs),-Math.cos(zo),Math.sin(zo)],Mt["g"+Xt]=Un*.03*at}return Mt.br=j*.9+G*.7+J*.25,Mt.lo=-_t,Mt.sp=[Nt,Math.cos(It*t),Math.sin(It*t)],Mt.ch=[-Nt*.7+(M.turn||0),Math.cos(Gt*t),Math.sin(Gt*t)],Mt.hd=[Nt*.3+Math.sin(e*rt)*(.03*G+.05*G*J),Math.cos(vt*t),Math.sin(vt*t)],Mt}let O=(N,M)=>U[0].arm["a"+M].map((w,E)=>c(w,U[1].arm["a"+M][E]+(N.st.rd&&E!==1?E?N.st.rd.el||0:(M==="L"?-1:1)*(N.st.rd.arm||0):0),N.set));i.LightStride={create:W,stand:I,go:P,step:X,pose:H,STYLE:g,AMAX:b,stepLen:T,contact:A,lean:k},typeof Kl<"u"&&Kl.exports&&(Kl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var g0=On((tb,Zl)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},o=h=>r[h]||(r[h]=Int8Array.from(typeof atob=="function"?atob(t[h][1]):Buffer.from(t[h][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function a(h,l){let u=o(h),f=t[h][0],c=Math.max(0,Math.min(f-1.001,l*t[h][2])),p=Math.floor(c),x=c-p,_=d=>(u[p*s+d]+(u[(p+1)*s+d]-u[p*s+d])*x)/126,y={pL:0,pR:0};return e.forEach((d,g)=>{y[d]=[_(g*3),_(g*3+1),_(g*3+2)]}),n.forEach((d,g)=>{y[d]=_(e.length*3+g)*2}),y}i.LightActs={at:a,secs:h=>t[h][0]/t[h][2]},typeof Zl<"u"&&Zl.exports&&(Zl.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var x0=On((eb,$l)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,g)=>Object.assign({},g==="body"?t:g==="wear"?n:e,(s[d]||{})[g]);function o(d,g){let T=Math.pow(d.H/159,.35),A=g.leftUpperLeg[1],b=g.leftFoot[1],v=g.leftLowerLeg[1],m=g.neck[1],R=g.head[1],B=(d.H/100-T*(1.59-R)-b*T)/((v-b)*d.leg*d.shin+(A-v)*d.leg+(m-A)*d.tor+(R-m)*d.nk),U=(T+B)/2,W={hips:[B*d.hi*1.045,B*d.tor,B*(1+(d.hi-1)*.8)],spine:[B*d.wa*1.03,B*d.tor,B*(1+(d.wa-1)*.9)],chest:[B*(d.wa+d.ch)/2*1.05,B*d.tor,B*d.ch*1.05],upperChest:[B*d.ch*1.05,B*d.tor,B*d.ch*1.05],neck:[B*(1+(d.ch-1)*.4),B*d.nk,B],head:[T,T,T]};for(let I of["left","right"])W[I+"Shoulder"]=[B*(1+(d.sh-d.ch)*2.2+(d.ch-1)),B,B],W[I+"UpperArm"]=[B*d.arm,B*d.gA,B*d.gA],W[I+"LowerArm"]=[B*d.arm,B*d.gF,B*d.gF],W[I+"Hand"]=[U,U,U],W[I+"UpperLeg"]=[B*d.gT,B*d.leg,B*d.gT],W[I+"LowerLeg"]=[B*d.gC,B*d.leg*d.shin,B*d.gC],W[I+"Foot"]=W[I+"Toes"]=[T,T,T];return W}let a=(d,g,T)=>{let A=o(r(d,"body"),g),b=g.leftUpperLeg[1],v=g.leftLowerLeg[1],m=g.leftFoot[1];return((b-v)*A.leftUpperLeg[1]+(v-m)*A.leftLowerLeg[1]+m*A.leftFoot[1])/b/T};function h(d,g,T,A,b){let v=o(r(d,"body"),A),m=a(d,A,b),R=g.length,B={},U=[],W=[];g.forEach((H,O)=>{B[H]=O,U[O]=T[H]==null?-1:B[T[H]],W[O]=v[H].map(N=>N/b)});let I=g.map(H=>A[H]),P=g.map(()=>[0,0,0]),k=["left","right"].map(H=>({u:B[H+"UpperLeg"],l:B[H+"LowerLeg"],f:B[H+"Foot"],t:B[H+"Toes"],b:[A[H+"Toes"][0],0,A[H+"Toes"][2]]})),S=(H,O,N)=>{let M=O*12,w=[0,0,0];for(let E=0;E<3;E++)w[E]=H[M+E*4]*N[0]+H[M+E*4+1]*N[1]+H[M+E*4+2]*N[2]+H[M+E*4+3];return w},L=(H,O,N)=>{let M=O*12,w=I[O];for(let E=0;E<3;E++)H[M+E*4+3]=N[E]-(H[M+E*4]*w[0]+H[M+E*4+1]*w[1]+H[M+E*4+2]*w[2])},F=(H,O,N,M)=>{let w=O*12,E=N[1]*M[2]-N[2]*M[1],C=N[2]*M[0]-N[0]*M[2],z=N[0]*M[1]-N[1]*M[0],G=N[0]*M[0]+N[1]*M[1]+N[2]*M[2],J=1/(1+G),$=[G+E*E*J,E*C*J-z,E*z*J+C,E*C*J+z,G+C*C*J,C*z*J-E,E*z*J-C,C*z*J+E,G+z*z*J];for(let Q=0;Q<3;Q++){let Z=H[w+Q],j=H[w+4+Q],tt=H[w+8+Q];for(let st=0;st<3;st++)H[w+st*4+Q]=$[st*3]*Z+$[st*3+1]*j+$[st*3+2]*tt}},X=(H,O)=>[H[0]-O[0],H[1]-O[1],H[2]-O[2]],V=H=>Math.hypot(H[0],H[1],H[2]),D=H=>{let O=V(H)||1;return[H[0]/O,H[1]/O,H[2]/O]};return H=>{let O=k.map(w=>S(H,w.u,I[w.u])),N=k.map(w=>S(H,w.f,w.b));for(let w=0;w<R;w++){let E=w*12,C=U[w],z=I[w],G=P[w];if(C<0){let J=S(H,w,z);G[0]=J[0],G[1]=J[1],G[2]=J[2]}else{let J=C*12,$=I[C];for(let Q=0;Q<3;Q++)G[Q]=P[C][Q]+H[J+Q*4]*(z[0]-$[0])+H[J+Q*4+1]*(z[1]-$[1])+H[J+Q*4+2]*(z[2]-$[2])}for(let J=0;J<3;J++)for(let $=0;$<3;$++)H[E+J*4+$]*=W[w][$];L(H,w,G)}let M=[0,1,2].map(w=>(m*(O[0][w]+O[1][w])-P[k[0].u][w]-P[k[1].u][w])/2);for(let w=0;w<R;w++)for(let E=0;E<3;E++)P[w][E]+=M[E],H[w*12+E*4+3]+=M[E];return k.forEach((w,E)=>{let C=P[w.u],z=P[w.l],G=P[w.f],J=S(H,w.f,w.b),$=V(X(z,C)),Q=V(X(G,z)),Z=[0,1,2].map(et=>m*N[E][et]+G[et]-J[et]),j=X(Z,C),tt=Math.min(V(j),($+Q)*.9998),st=D(j),at=X(z,C),rt=at[0]*st[0]+at[1]*st[1]+at[2]*st[2],mt=D(at.map((et,Rt)=>et-st[Rt]*rt)),ft=($*$+tt*tt-Q*Q)/(2*tt),yt=Math.sqrt(Math.max(0,$*$-ft*ft)),Dt=C.map((et,Rt)=>et+st[Rt]*ft+mt[Rt]*yt),zt=C.map((et,Rt)=>et+st[Rt]*tt);F(H,w.u,D(X(z,C)),D(X(Dt,C))),F(H,w.l,D(X(G,z)),D(X(zt,Dt))),L(H,w.u,C),L(H,w.l,Dt);for(let et of[w.f,w.t])for(let Rt=0;Rt<3;Rt++)H[et*12+Rt*4+3]+=zt[Rt]-G[Rt]}),H}}let l=d=>{let g=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/g,d[1]/g,d[2]/g]},u=(d,g,T)=>l(d.map((A,b)=>A+(g[b]-A)*T));function f(d,g){let T=r(g,"move"),A=Object.assign({},d),b=Math.PI/180;for(let[R,B]of[["L",1],["R",-1]])A["a"+R]=u([B*.2,-.97,.05],d["a"+R],T.arm),A["f"+R]=u([B*.05,-.96,.27],d["f"+R],T.arm);A.sp=u([0,1,0],d.sp,T.body),A.ch=u([0,1,0],d.ch,T.body),A.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*T.turn;let v=T.head*b,m=A.hy;A.hd=l(d.hd.map((R,B)=>R+[Math.sin(m),0,Math.cos(m)][B]*Math.tan(v)));{let R=Math.hypot(A.hd[0],A.hd[2]),B=Math.atan2(R,A.hd[1]),U=26*b,W=U*Math.tanh(B/U),I=R>1e-4?Math.sin(W)/R:0;A.hd=[A.hd[0]*I,Math.cos(W),A.hd[2]*I]}return A}let c=d=>Math.atan2(Math.sin(d),Math.cos(d)),p=(d,g,T)=>{let A=Object.assign({},d);for(let b in g){let v=g[b],m=d[b];A[b]=Array.isArray(v)?Array.isArray(m)?l(m.map((R,B)=>R+(v[B]-R)*T)):v:typeof m=="number"||m==null?(m||0)+(b==="hy"||b==="pt"||b==="tw"?c(v-(m||0)):v-(m||0))*T:v}return A},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},_=null;function y(d,g,T){let A=i.LightActs,b=r(g,"move"),v=A.secs("wait"),m=1.6,R=(T*b.tempo+40-b.late)%(v+m),B=Math.min(1,R/1.2,Math.max(0,v-R)/1.2);if(B<=0)return d;let U=B*B*(3-2*B),W=A.at("wait",R),I=Object.assign({},d);_=_||A.at("wait",0);for(let P in x){let k=U*x[P]*(P==="sp"||P==="ch"?b.body:P==="hd"?1:b.arm);I[P]=l(d[P].map((S,L)=>S+(W[P][L]-_[P][L])*k))}return I.hy=(d.hy||0)+.5*Math.tanh(c(W.hy-_.hy)*b.turn/.5)*U,I.tw=(d.tw||0)+c(W.tw-_.tw)*U*b.body*.6,I}i.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:h,move:f,blend:p,sway:y},typeof $l<"u"&&$l.exports&&($l.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var v0=On((nb,tc)=>{(function(i){"use strict";let e=Math.PI*2,n=(d,g,T)=>Math.max(g,Math.min(T,d)),s=d=>(d=n(d,0,1),d*d*(3-2*d)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),h=(d,g)=>({wear:g||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(d||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(d,g)=>{let T=Math.cos(g),A=Math.sin(g),b=d[1]*T-d[2]*A;d[2]=d[1]*A+d[2]*T,d[1]=b};function u(d,g,T,A){let b=Math.max(1,Math.ceil(A/.006)),v=A/b,m=e*o.f,R=g.on&&g.v>.8?n(g.load,0,4)-1:0,B=g.tired||0;for(let k=0;k<b;k++)d.sv+=(R*9.8-m*m*d.s-2*o.z*(1-B*.3)*m*d.sv)*v,d.s+=d.sv*v,d.h+=(d.s-d.h)*(1-Math.exp(-v/.045));let U=Math.PI/180,W=n(d.s,-.035,.045),I=n(d.h,-.035,.045),P=1+B*.4;l(T.ch,W*o.chest*P*U),l(T.hd,I*o.nod*P*U);for(let k of r)T["f"+k][1]-=W*o.arm;return d.br=-W*o.sh,T}function f(d,g,T,A,b){let v=d.o,m=v.l;d.a||(d.a=g.slice());let R=Math.max(1,Math.ceil(b/.008)),B=b/R,U=d.a,W=0;for(let I=0;I<3;I++)W=Math.max(W,Math.abs(g[I]-U[I]));if(W>.5){d.a=g.slice();return}d.w||(d.w=d.x.map(I=>I.map((P,k)=>P+U[k])));for(let I=1;I<=R;I++){let P=g.map((S,L)=>U[L]+(S-U[L])*I/R),k=P;for(let S=0;S<2;S++){let L=d.w[S],F=d.v[S],X=L.slice();for(let D=0;D<3;D++){let H=P[D]-(D===1?m*(S+1):0),O=(D===1?-9.8:0)+T[D]*v.drag*(1+S*.35)-A[D]-v.c*F[D]-v.k*(L[D]-H);F[D]+=O*B,L[D]+=F[D]*B}let V=Math.hypot(L[0]-k[0],L[1]-k[1],L[2]-k[2])||1;if(V>m)for(let D=0;D<3;D++)L[D]=k[D]+(L[D]-k[D])*m/V;for(let D=0;D<3;D++)F[D]=n((L[D]-X[D])/B,-9,9);k=L}}d.a=g.slice();for(let I=0;I<2;I++)for(let P=0;P<3;P++)d.out[I][P]=d.w[I][P]-g[P]+(P===1?m*(I+1):0)}let c=(d,g)=>d>0?g*Math.tanh(d/g):d;function p(d,g,T){d.out.forEach((A,b)=>{let v=d.o.l/.17*(b+1),m=A[0]*g+A[2]*T,R=A[0]*T-A[2]*g,B=c(m,.022*v),U=Math.sign(R)*c(Math.abs(R),.055*v);A[0]=B*g+U*T,A[2]=B*T-U*g,A[1]=c(A[1],.03*v+.6*Math.max(0,-B))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function _(d,g,T,A){let b=Math.max(T,x.idle),v=Math.hypot(g[0],g[2]),m=Math.min(1,A*6),R=d.flow;if(v>.05){R[0]+=(g[0]/v-R[0])*m,R[1]+=(g[2]/v-R[1])*m;let U=Math.hypot(R[0],R[1])||1;R[0]/=U,R[1]/=U}R[2]=(R[2]+A*(x.wave[0]+x.wave[1]*b)/Math.sqrt(d.wear.topW))%(e*100);let B=U=>x.max*b*b/(b*b+x.half*U);d.flap[0]+=(B(d.wear.topW)-d.flap[0])*m,d.flap[1]+=(B(d.wear.legW)*.8-d.flap[1])*m,d.flap[2]=n(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function y(d,g,T,A,b,v){if(!b)return d;let m=g.v*(g.size||1),R=Math.sin(A),B=Math.cos(A),U=g.wf==null?m:g.wf,W=g.ws||0,I=Math.hypot(U,W),P=I*U,k=I*W,S=[-R*P+B*k,.1*P,-B*P-R*k],L=(g.acc||0)*5.4,F=g.al||0,X=[R*L+B*F,0,B*L-R*F],V=d.tm=(d.tm||Math.random()*9)+b,D=I*I*.055*(Math.sin(V*31)+.6*Math.sin(V*47+1));if(S[1]+=D,S[0]+=B*D*.6,S[2]-=R*D*.6,f(d.hair,T.hea,S,X,b),p(d.hair,R,B),f(d.cloth,T.pel,S,X,b),_(d,S,I,b),v===0)return d;let H=g.tired||0,O=g.slope||0,N=n(g.load||0,0,4)/3.4,M=g.on&&m>.5?1:0;return r.forEach((w,E)=>{let C=g.f[w],z=C.g&&M,G=C.s||0,J=C.u||0,$=d.act[w],Q=d.sh[w],Z=(mt,ft,yt)=>s((yt-mt)/(ft-mt)),j=1+.3*Math.max(0,g.acc),tt=M?z?[N*(1.05-Z(.4,.95,G))*j+Math.max(0,-O)*2.5,.6*(1-Z(.1,.6,G)),N*(.35+.75*Z(.15,.55,G))*j+Math.max(0,O)*2.5]:[.3*Z(.6,.85,J)+.2*(1-Z(.1,.4,J)),.85*Z(.6,.85,J),.35*Z(.8,1,J)]:[g.set*.6,g.set*.3,g.set*.6];for(let mt=0;mt<3;mt++){let ft=n(tt[mt],0,1.15);$[mt]+=(ft-$[mt])*(1-Math.exp(-b/(ft>$[mt]?.022:.05)))}if(z&&!d.was[w]){let mt=o.shake[2]*n(m/6.5,0,1.2)*(1+H*.25-O*2);Q[1]-=mt,Q[3]-=mt*.8}d.was[w]=z;let st=Math.max(1,Math.ceil(b/.004)),at=b/st;for(let mt=0;mt<st;mt++)for(let ft of[0,2]){let yt=ft?$[2]:Math.max($[0],$[1]),Dt=e*(o.shake[0]+4*yt);Q[ft+1]+=(-Dt*Dt*Q[ft]-2*(o.shake[1]+.2*yt)*Dt*Q[ft+1])*at,Q[ft]+=Q[ft+1]*at}let rt=v??1;for(let mt=0;mt<3;mt++){let ft=d.mu[E*4+mt],yt=Q[mt===2?2:0]*rt;ft[0]=o.bulge[mt]*$[mt]*rt,ft[1]=R*yt*-.35,ft[2]=yt,ft[3]=B*yt*-.35}}),d}i.LightWeight={create:h,body:u,soft:y,P:o,F:x},typeof tc<"u"&&tc.exports&&(tc.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var y0=On((ib,ec)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,h=.052,l=(n+s)*.999,u=.62,f=(R,B,U)=>Math.max(B,Math.min(U,R)),c=(R,B,U)=>R+(B-R)*U,p=R=>(R=f(R,0,1),R*R*(3-2*R)),x=R=>(R%1+1)%1;function _(R,B){let U=0;for(;U<R.length-2&&R[U+1][0]<=B;)U++;let W=R[U],I=R[U+1],P=R[U-1]||[2*W[0]-I[0],W[1]],k=R[U+2]||[2*I[0]-W[0],I[1]],S=I[0]-W[0],L=f((B-W[0])/S,0,1),F=(I[1]-P[1])/(I[0]-P[0])*S,X=(k[1]-W[1])/(k[0]-W[0])*S,V=L*L,D=V*L;return(2*D-3*V+1)*W[1]+(D-2*V+L)*F+(-2*D+3*V)*I[1]+(D-V)*X}let y={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=R=>.36+.24*R,g=(R,B)=>({ph:.1,k:0,v:0,SL:.6,size:B||1,st:Object.assign({},y,R),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function T(R,B,U,W){B=Math.max(0,B)/R.size,R.v=B,R.k+=((B>.12?1:0)-R.k)*(1-Math.exp(-U/.22)),R.slope+=((W||0)-R.slope)*(1-Math.exp(-U/.3)),R.SL=d(B)*R.st.len*(1-.5*Math.abs(R.slope));let I=R.ph;R.ph+=B*U/(2*R.SL),R.hit="";for(let[P,k]of[["right",0],["left",.5]])x(R.ph+k)<x(I+k)&&(R.hit=P)}let A=R=>R<.09?-17*(1-p(R/.09)):R<.36?0:52*Math.pow(p((R-.36)/.36),1.15);function b(R,B){let U=B*t;return U<0?[R-h+h*Math.cos(U)+o*Math.sin(U),o*Math.cos(U)-h*Math.sin(U)]:[R+a-a*Math.cos(U)+o*Math.sin(U),a*Math.sin(U)+o*Math.cos(U)]}function v(R,B,U,W){let I=R-U,P=W-B,k=Math.hypot(I,P);return k=f(k,.3,l),{th:(Math.atan2(I,P)+Math.acos(f((n*n+k*k-s*s)/(2*n*k),-1,1)))/t,kn:180-Math.acos(f((n*n+s*s-k*k)/(2*n*s),-1,1))/t}}function m(R,B){let U=R.st,W=R.k,I=x(R.ph),P=2*R.SL,k=R.slope,S=Math.cos(e*I),L=B||0,F=c(.862,.853+.021*U.bounce*Math.cos(e*2*(I-.31))-Math.max(0,k)*.05,W),X=.085*U.twist*W*Math.cos(e*(I-.98)),V=-X*.9,D=U.sp+2.2*W+k*40,H=D*.6-1.2*L,O=-.017*W*Math.sin(e*(I+0)),N=.05*W*Math.sin(e*(I-.04)),M={w:-1,hy:0,ph:I,amp:1,roll:0,pt:X,tw:V,pdrop:-N,px:0},w=(G,J)=>[G,-Math.cos(J),Math.sin(J)],E=F-.03,C=.5*u*P*.98;R.load=1;for(let[G,J,$]of[["R",-1,0],["L",1,.5]]){let Q=x(I+$),Z=-Math.sin(X)*r*J-.03*Math.sin(D*t),j=R.f[G],tt,st,at,rt=et=>{let Rt=A(et),It=b(C-et*P-.035,Rt),Gt=k*It[0];return Object.assign(v(It[0],It[1]+Gt,Z,E),{b:Rt})};if(j.g=Q<u,Q<u){let et=rt(Q);tt=et.th,st=et.kn,at=et.b,j.s=Q/u}else{let et=(Q-u)/(1-u),Rt=rt(u),It=rt(u-.03),Gt=rt(0),vt=b(C-.035,-17),me=(Rt.kn-It.kn)/.03*(1-u),Qt=(Rt.th-It.th)/.03*(1-u),Ht=Math.max(60,Rt.kn+14)+Math.max(0,k)*90;st=_([[-.12,Rt.kn-me*.12],[0,Rt.kn],[.32,Ht],[.55,Ht*.78],[.8,c(Ht,Gt.kn,.72)],[1,Gt.kn],[1.1,Gt.kn+2]],et),tt=_([[-.12,Rt.th-Qt*.12],[0,Rt.th],[.32,c(Rt.th,Gt.th+6,.62)],[.62,Gt.th+6+Math.max(0,k)*60],[.85,Gt.th+3],[1,Gt.th],[1.1,Gt.th-2]],et),at=c(c(Rt.b,4,p(et/.5)),-17,p((et-.45)/.5)),j.s=1,j.u=et}let mt=v(-.02+J*.012,o,Z,E);tt=c(mt.th,tt,W),st=c(mt.kn,st,W),at=c(0,at,W);let ft=at*t-Math.atan(k)*(Q<u?1:.5);M["t"+G]=w(J*c(.03,-.045,W)-O*.4,tt*t),M["s"+G]=w(J*-.012*W-O*.4,(tt-st)*t),M["d"+G]=[Math.sin(J*.09)*Math.cos(ft),-Math.sin(ft),Math.cos(ft)];{let et=Q<u?1-p((at-2)/-6):1-p((Q-u)/.12),Rt=M["d"+G];M["e"+G]=[c(Rt[0],J*.09,et),c(Rt[1],k,et),c(Rt[2],1,et)]}M["p"+G]=0,M["y"+G]=J*.09;let yt=Math.cos(e*(Q-.52)),Dt=(yt>0?17:21)*yt*U.arm*W-3,zt=14+U.elbow+(yt>0?17:5)*yt*W*U.arm+3;M["a"+G]=[J*(.15+U.out),-Math.cos(Dt*t),Math.sin(Dt*t)],M["f"+G]=[J*-.02,-Math.cos((Dt+zt)*t),Math.sin((Dt+zt)*t)],M["g"+G]=.01*yt*W}M.br=L*.35,M.lo=-F,M.sp=[O,Math.cos(D*t),Math.sin(D*t)],M.ch=[-O*.9,Math.cos(H*t),Math.sin(H*t)];let z=U.hd+1.2*W*Math.cos(e*2*(I-.1));return M.hd=[O*.3,Math.cos(z*t),Math.sin(z*t)],M}i.LightGait={create:g,step:T,pose:m,stepLen:d,SD:u},typeof ec<"u"&&ec.exports&&(ec.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var wo=On((ub,oc)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof oc<"u"&&oc.exports,s=n?jl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(S,L){let F=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(S,L)}finally{Object.assign(s.L,F)}}let a=(S,L,F)=>Math.max(L,Math.min(F,S)),h=(S,L,F)=>S+(L-S)*F,l=S=>(S=a(S,0,1),S*S*(3-2*S)),u=S=>(S%1+1)%1,f=(S,L)=>1-Math.exp(-S/L);function c(S,L,F,X,V){let D=2/X,H=D*V,O=1/(1+H+.48*H*H+.235*H*H*H),N="~"+L,M=S[L]-F,w=((S[N]||0)+D*M)*V;S[N]=((S[N]||0)-D*w)*O,S[L]=F+(M+w)*O}let p=(S,L,F)=>S.map((X,V)=>X+L[V]*(F??1)),x=(S,L)=>S.map((F,X)=>F-L[X]),_=(S,L)=>S[0]*L[0]+S[1]*L[1]+S[2]*L[2],y=S=>Math.hypot(S[0],S[1],S[2]),d=S=>{let L=y(S)||1;return S.map(F=>F/L)},g=(S,L)=>[S[1]*L[2]-S[2]*L[1],S[2]*L[0]-S[0]*L[2],S[0]*L[1]-S[1]*L[0]],T=(S,L,F)=>S.map((X,V)=>X+(L[V]-X)*F);function A(S,L){L=u(L);let F=S.length,X=F-1;for(let j=0;j<F;j++)S[j][0]<=L&&(X=j);L<S[0][0]&&(X=F-1);let V=j=>{let tt=Math.floor(j/F),st=S[(j%F+F)%F];return[st,st[0]+tt]},[D,H]=V(X),[O,N]=V(X+1),[M,w]=V(X-1),[E,C]=V(X+2),z=L<H?L+1:L,G=N-H,J=(z-H)/G,$=J*J,Q=$*J,Z=[];for(let j=1;j<D.length;j++){let tt=(D[j]-M[j])/(H-w),st=(O[j]-D[j])/G,at=(E[j]-O[j])/(C-N),rt=(yt,Dt,zt,et)=>yt*Dt<=0?0:(zt+et)*3/((2*et+zt)/yt+(et+2*zt)/Dt),mt=rt(tt,st,H-w,G)*G,ft=rt(st,at,G,C-N)*G;Z.push((2*Q-3*$+1)*D[j]+(Q-2*$+J)*mt+(-2*Q+3*$)*O[j]+(Q-$)*ft)}return Z}function b(S,L,F,X,V){let D=x(L,S),H=d(D),O=a(y(D),Math.abs(F-X)+.02,(F+X)*.9995),N=(F*F+O*O-X*X)/(2*F*O),M=Math.sqrt(Math.max(0,1-N*N)),w=d(x(V,H.map(G=>G*_(V,H)))),E=p(H.map(G=>G*N),w,M),C=E.map(G=>G*F),z=H.map(G=>G*O);return[E,d(x(z,C))]}let v=(S,L,F)=>{let X=[Math.cos(L),F||0,-Math.sin(L)];return d(x(X,S.map(V=>V*_(S,X))))};function m(S,L,F){let X=d(S.sp),V=d(S.ch),D=v(V,S.tw||0,-(S.pdrop||0)*.5),H=g(D,V),O=Math.max(0,F[1]+.25);return p(p(p(p(X.map(N=>N*r.lo),V,r.up),D,(r.sh-O*.022)*L),V,-.034+O*.05+(S.br||0)*.02),H,S[L>0?"gL":"gR"]||0)}function R(S,L){let F=d([Math.cos(S.pt||0),S.pdrop||0,-Math.sin(S.pt||0)]);return p(F.map(X=>X*r.hip*L),d(S.sp),-.03)}function B(S,L,F,X){let V=d(x(F,[L*.15,.35,0])),D=V;for(let H=0;H<4;H++)[V,D]=b(m(S,L,V),F,r.ua,r.fa,X);return[V,D]}function U(S,L,F){if(F<=0)return S;if(F>=1)return L;let X=Object.assign({},S);for(let V in L){let D=S[V],H=L[V];X[V]=Array.isArray(H)?Array.isArray(D)?d(T(D,H,F)):H:typeof H=="number"?h(typeof D=="number"?D:H,H,F):H}return X}let W=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,I=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function P(S){let L=S.size||1,F=S.off||[0,0,0],X=S.tip||0,V=S.bank||0,D=Math.atan(S.slope||0),H=S.yaw||0,O=S.at||[0,0,0],N=Math.cos(X),M=Math.sin(X),w=Math.cos(V),E=Math.sin(V),C=Math.cos(D),z=Math.sin(D),G=Math.cos(H),J=Math.sin(H),$=Q=>{let[Z,j,tt]=Q;return[j,tt]=[j*N-tt*M,j*M+tt*N],[Z,j]=[Z*w+j*E,j*w-Z*E],[j,tt]=[j*C+tt*z,tt*C-j*z],[Z*G+tt*J,j,tt*G-Z*J]};return{dir:$,pt:Q=>p($([(Q[0]+F[0])*L,(Q[1]+F[1])*L,(Q[2]+F[2])*L]),O)}}function k(S,L){let F=o({q:S,yaw:0,lo:0,bank:0},[0,0,0]),X={};for(let V in F)X[V]=I.test(V)?L.pt(F[V]):W.test(V)?L.dir(F[V]):F[V];return X}i.TriCore={D:t,TAU:e,L:r,clamp:a,mix:h,ss:l,cyc:u,ease:f,soft:c,add:p,sub:x,dot:_,len:y,norm:d,cross:g,lerp:T,loop:A,reach:b,arm:B,hip:R,shoulder:m,blend:U,frame:P,place:k,joints:o},n&&(oc.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var E0=On((fb,ac)=>{(function(i){"use strict";let t=typeof ac<"u"&&ac.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,h=159,l=(b,v)=>{let m=n[v],R=b.frame*b.frame,B=r[v]?b.muU:b.muL,U=Math.max(.25,b.fat*(1+b.low*s[v]));return[m[0]*R,m[1]*B,m[2]*U,m[3]*(.75+.25*R)]},u=b=>b.reduce((v,m)=>v+m,0),f=b=>b[0]*e.bone+b[1]*e.mus+b[2]*e.fat+b[3]*e.org,c=b=>{b=Object.assign({},o,b);let v={};for(let m in n)v[m]=Math.sqrt(u(l(b,m))/u(n[m]))*(m==="hi"&&b.pel||1);return v},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},_={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},y=[.4151,.5754,.4559,.3612,.4416];function d(b){b=Object.assign({H:h,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,b);let v=b.H/h,m={nk:1,tor:b.tor,arm:b.arm,leg:b.leg,shin:b.leg*b.shin},R={},B=[0,0,0,0],U=0,W=0,I=x[b.sex],P=_[b.sex]||y;for(let M in p){let[w,E,C]=p[M],z=I?I[M]:w,G=E?E.split(" "):null,J=G?G.map(tt=>l(b,tt)):[[.15,.25,.12,.48]],$=G?G.map(tt=>n[tt]):J,Q=u($.map(f)),Z=(M==="head"?Math.pow(v,1.05):v*v*v)*m[C]*(M==="trunk"?.6+.4*b.sh:1),j=a*z/100*Z*u(J.map(f))/Q;R[M]=j,U+=j,[e.bone,e.mus,e.fat,e.org].forEach((tt,st)=>{let at=a*z/100*Z*u(J.map(rt=>rt[st]))*tt/Q;B[st]+=at,st===1&&(M==="thigh"||M==="shank")&&(W+=at)})}let k=.353*b.leg,S=.415*b.leg*b.shin,L=.101,F=.47*b.tor,X=b.H/100/(1.59+(k+S-.768)+(F-.47)),V=(L+S+k)*X,D=V+F*X,H={head:D+.17*X,trunk:D-P[0]*(F+.03)*X,upperArm:D-(.05+P[1]*.22*b.arm)*X,foreArm:D-(.05+.22*b.arm+P[2]*.215*b.arm)*X,hand:D-(.05+.435*b.arm+.05)*X,thigh:V-P[3]*k*X,shank:(L+S*(1-P[4]))*X,foot:.04},O=0;for(let M in R)O+=R[M]*H[M];let N=W/(.55*v);return{mass:U,height:b.H/100,bmi:U/Math.pow(b.H/100,2),com:O/U,leg:V,radius:.19*v*b.sh,fat:B[2]/U,muscle:B[1]/U,power:N/U,parts:R,tissue:{bone:B[0],muscle:B[1],fat:B[2],other:B[3]}}}let g=d({}).power,T=b=>{let v=d(b);return v.power/=g,v},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:o,girths:c,body:T,MADE:A,DEN:e},t&&(ac.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var C0=On((db,lc)=>{(function(i){"use strict";let t=typeof lc<"u"&&lc.exports,e=t?wo():i.TriCore,{clamp:n,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],h=a.length,l=.37,u={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,c=(T,A)=>T<A?T/A*l:l+(T-A)/(1-A)*(1-l),p=(T,A,b)=>r(u[T],c(s(A),b))[0]/f,x=()=>({act:{L:new Float32Array(h),R:new Float32Array(h)},a0:{L:0,R:0}});function _(T,A,b,v){v=v||{};let m=A.v*(A.size||1),R=A.on&&m>.5?o((m-.5)/1.8):0,B=n(.62+.13*m,.6,1.5)*.92,U=n((v.acc||0)/4,-1,1),W=v.slope||0;for(let[I,P]of[["R",0],["L",.5]]){let k=s(A.ph+P),S=A.sd||.3,L=k>.8||k<.2?B:.55+.45*B,F=T.act[I],X=N=>p(N,k,S)*L,V=Math.cos(e.TAU*(k-.29)),D=-Math.sin(e.TAU*(k-.29)),H=k<S?Math.sin(Math.PI*k/S):0,O=[X("glut")*(1+.4*Math.max(0,U)+2.5*Math.max(0,W)),X("quad")*(1+.35*Math.max(0,-U)+1.5*Math.abs(W)),X("ham")*(1+.3*Math.max(0,U)),X("calf")*(1+.35*Math.max(0,U)+1.8*Math.max(0,W)),X("shin"),X("psoas")*(1+.3*Math.max(0,U)),.12+.38*B*Math.max(0,D-.3*V),.12+.45*B*Math.max(0,-D+.3*V),.28+.18*B*Math.max(0,V),.1+.25*B*Math.max(0,-D),.18+.4*B*H,.15+.35*B*Math.max(0,Math.sin(e.TAU*k))];for(let N=0;N<h;N++){let M=n(O[N],0,1)*R+.04*(1-R);F[N]+=(M-F[N])*(1-Math.exp(-b/(M>F[N]?.02:.045)))}}return T}let y=(T,A)=>{for(let b of["L","R"])for(let v=0;v<h;v++)T.act[b][v]+=(.04-T.act[b][v])*(1-Math.exp(-A/.15))},d=(T,A,b)=>{let v=n(1-Math.abs(T-A)/b,0,1);return v*v*(3-2*v)};function g(T,A,b,v,m,R){let B=Math.abs(T),U=o(v*1.1+.4),W=o(-v*1.1+.4);if(/UpperLeg$/.test(R)&&A<.8){let I=(.868-A)/.353,P=d(I,.55,.52);return U>W?[1,P*U]:[2,P*W]}if(/LowerLeg$/.test(R)){let I=(.515-A)/.415;return W>U*.9?[3,d(I,.3,.42)*W]:[4,d(I,.36,.4)*U]}if(/^hips$|UpperLeg$/.test(R))return v<0?[0,d(A,.865,.11)*W]:[5,d(A,.86,.09)*U*(B>.03?1:.3)];if(/UpperArm$/.test(R)){let I=(B-.109)/.22;return I<.32?[v>0?6:7,d(I,.1,.34)]:m>-.1&&v>-.3?[8,d(I,.62,.38)]:[9,d(I,.58,.42)]}return/Shoulder$/.test(R)?[v>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(R)?v<-.25?[10,d(A,1.12,.2)*W*(B<.11?1:.5)]:B>.055?[11,d(A,1.05,.12)]:[11,.35*d(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:a,N:h,EMG:u,at:p,create:x,step:_,rest:y,where:g},t&&(lc.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var R0=On((pb,cc)=>{(function(i){"use strict";let t=typeof cc<"u"&&cc.exports,e=t?wo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:h,cyc:l,ease:u,soft:f,add:c,sub:p,norm:x,lerp:_,reach:y,arm:d}=e,g={cad:1,sway:1,heel:0,knee:0,head:0},T=.145,A=78*n,b=.012,v=.105,m=.336,R=.268,B=.405,U=.575,W=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Q,Z])=>Q/Z),I=Q=>Q,P=(Q,Z)=>15+18*Math.cos(s*(Q-.75))+(Z?Z.heel:0),k=(Q,Z)=>[0,T*Math.cos(s*Q),T*Math.sin(s*Q)].map((j,tt)=>j+Z[tt]),S=(Q,Z,j)=>{let tt=Z*n,st=[Math.sin(j)*Math.cos(tt),-Math.sin(tt),Math.cos(j)*Math.cos(tt)],at=[0,-Math.cos(tt),-Math.sin(tt)];return[c(c(Q,st,-.098),at,-(r.ank+b)),st]},L=(Q,Z)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Q[1]-Z[1],Q[2]-Z[2]),2))/(2*r.thigh*r.shin),-1,1))/n,F={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},X=(Q,Z)=>{let j=tt=>[0,Math.cos(tt*n),Math.sin(tt*n)];Q.sp=j(Z[0]),Q.ch=j(Z[1]),Q.hd=j(Z[2])},V=(()=>{let Q={pt:0,tw:0,pdrop:0};X(Q,F.lo);let Z=e.hip(Q,1),j=.5,tt=1,st=mt=>{let ft=180;for(let yt=0;yt<60;yt++)ft=Math.min(ft,L([0,mt*Math.sin(A)+Z[1],-mt*Math.cos(A)+Z[2]],S(k(yt/60,[0,0,0]),P(yt/60),0)[0]));return ft};for(let mt=0;mt<40;mt++){let ft=(j+tt)/2;st(ft)>37?j=ft:tt=ft}let at=[0,j*Math.sin(A),-j*Math.cos(A)],rt=Object.assign({},Q);return X(rt,F.aero),{pel:at,lo:c(at,e.shoulder(Q,1,[0,-.6,.8])),aero:c(at,e.shoulder(rt,1,[0,-.9,.3]))}})();function D(Q,Z,j,tt){let st=(j+tt)/(r.ua+r.fa),at=.422*st,rt=-.3*st,mt=[.17,Q[1]+rt,Q[2]+Math.sqrt(at*at-rt*rt-.03*.03)],ft=c(Z,[-.03,-j*Math.cos(20*n),j*Math.sin(20*n)]);return{hood:mt,pad:ft,bar:c(ft,[-.03,.035,tt*.98])}}let H=Object.assign({crank:T,seat:c(V.pel,[0,-.098,-.015]),foot:v,wheel:m,bb:R},D(V.lo,V.aero,r.ua,r.fa)),O=(Q,Z,j,tt,st)=>{Q.G=Object.assign({},H,D(Z,j,tt,st))},N=(Q,Z)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},g,Q),up:0,hover:0,stop:1,on:0,G:H,size:Z||1});function M(Q,Z,j){let tt=Math.max(0,Z.v||0),st=(zt,et,Rt)=>f(Q,zt,et,Rt*1.6,j);Q.v=tt,Q.w+=tt*j/m,Q.gt-=j;let at=zt=>tt/(s*m*W[zt])*60,rt=78*Q.st.cad*(Z.stand>.5?.82:1),mt=96*Q.st.cad;Q.gt<=0&&(at(Q.g)>mt&&Q.g<W.length-1?(Q.g++,Q.gt=.45):at(Q.g)<rt&&Q.g>0&&(Q.g--,Q.gt=.45));let ft=tt<.35;st("stop",ft?1:0,.22);let yt=Z.coast||Z.air||ft,Dt=yt?0:at(Q.g)/60;if(yt){let zt=ft?0:.25,et=ft?1:.5,Rt=l((zt-Q.ph)/et)*et;Q.cad=Math.min(Q.cad+j*2,Rt<.004?0:Math.max(.12,Math.min(1.6,Rt*5))),Q.ph+=Math.min(Rt,Q.cad*j),Rt<.004&&(Q.cad=0)}else st("cad",Dt,.12),Q.ph+=Q.cad*j;st("lean",o(Z.lean||0,0,1),.3),st("hover",Z.air?1:0,.1),st("up",o(Math.max(Z.stand||0,Z.air?.55:0),0,1),.22),st("on",yt?0:1,.2)}let w=Q=>.07*Q.st.sway*h(Q.up)*Q.on*Math.sin(s*Q.ph)+.07*h(Q.stop),E=Q=>R/Q.size;function C(Q){let Z=w(Q),j=Math.cos(Z),tt=Math.sin(Z),st=E(Q);return at=>{let rt=at[0],mt=at[1]+st;return[rt*j+mt*tt,mt*j-rt*tt,at[2]]}}function z(Q){let Z=Q.G,j=h(Q.up),tt=h(Q.lean)*(1-j),st=h(Q.stop),at=h(Q.hover),rt={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Q.w*.05),pt:0,tw:0,gL:0,gR:0},mt=Q.ph,ft=Math.sin(s*mt),yt=Q.on,Dt=Q.st,zt=Ht=>a(a(a(F.lo[Ht],F.aero[Ht],tt),F.up[Ht],j),[16,24,4][Ht],st)+(Ht===2?Dt.head:0)+(Ht<2?6*at:0);X(rt,[zt(0)+j*yt*2*Math.cos(s*2*mt),zt(1),zt(2)]),rt.pt=.035*yt*(1+j)*Math.cos(s*mt),rt.tw=-.03*yt*(1+1.6*j)*Math.cos(s*mt),rt.pdrop=.03*yt*ft*(1+j);let et=E(Q),Rt=c(V.pel,[0,et,0]),It=[0,et+V.pel[1]+.02+.022*Math.cos(s*2*(mt-.14))*yt-.05*at,a(-.06,-.12,at)],Gt=[.03,.845,.03],vt=_(_(Rt,It,j),Gt,st);vt[0]+=-.028*j*yt*ft,Q.pel=vt;let me=C(Q),Qt=Ht=>p(me(Ht),vt);for(let[Ht,K,Y]of[["R",-1,0],["L",1,.5]]){let lt=l(mt+Y),wt=K*.06,xt=a(P(lt,Dt),14,1-yt)+7*j*yt+at*4,Ct=Qt(c(k(lt,[0,0,0]),[K*v,0,0])),[Tt,dt]=S(Ct,xt,wt);if(K>0&&st>0){let[_t,At]=S([.2-vt[0],b*0-vt[1],.1-vt[2]],2,.16);Tt=_(Tt,_t,st),Tt[1]+=.1*Math.sin(Math.PI*st),dt=x(_(dt,At,st))}let[gt,St]=y(e.hip(rt,K),Tt,r.thigh,r.shin,[K*(.05+Dt.knee)+K*.03*j,.35,1]);rt["t"+Ht]=gt,rt["s"+Ht]=St,rt["d"+Ht]=dt,rt["e"+Ht]=dt,rt["p"+Ht]=0,rt["y"+Ht]=wt;let kt=_(Z.hood,Z.bar,tt);kt[1]+=.05*Math.sin(Math.PI*tt),Q.hand=kt;let nt=Qt([K*kt[0],kt[1],kt[2]]),pt=_([K*.75,-1,-.3],[K*.35,-1,.1],tt);[rt["a"+Ht],rt["f"+Ht]]=d(rt,K,nt,pt)}return rt.lo=-vt[1],rt}let G=(Q,Z,j)=>e.frame({size:Z.unit?1:Q.size,off:j,bank:Z.bank,slope:Z.slope,yaw:Z.yaw,at:Z.at}),J=(Q,Z,j)=>e.place(Z,G(Q,j,Q.pel||c(V.pel,[0,E(Q),0])));function $(Q,Z){let j=Q.G,tt=C(Q),st=G(Q,Z),at=Q.size,rt=(et,Rt,It)=>st.pt(tt([et,Rt,It])),mt=m/at,ft=mt-R/at,yt={size:at,radius:m,spin:Q.w},Dt=j.hood[2]-.115,zt=j.hood[1]-.045;yt.bb=rt(0,0,0),yt.rear=rt(0,ft,-B),yt.front=rt(0,ft,Math.max(U,(m+.27)/at)),yt.seat=rt(0,j.seat[1],j.seat[2]),yt.nose=rt(0,j.seat[1]-.005,j.seat[2]+.16),yt.tail=rt(0,j.seat[1]+.012,j.seat[2]-.1),yt.tailL=rt(.068,j.seat[1]+.01,j.seat[2]-.085),yt.tailR=rt(-.068,j.seat[1]+.01,j.seat[2]-.085),yt.seatTop=rt(0,j.seat[1]*.8,j.seat[2]*.8),yt.headTop=rt(0,zt-.05,Dt-.075),yt.headLow=rt(0,zt-.17,Dt-.035),yt.stem=rt(0,zt,Dt);for(let[et,Rt]of[["L",1],["R",-1]]){let It=Q.hand||j.hood;yt["wrist"+et]=rt(Rt*It[0],It[1],It[2]),yt["bar"+et]=rt(Rt*j.hood[0],zt,Dt),yt["hood"+et]=rt(Rt*j.hood[0],j.hood[1]-.02,j.hood[2]+.02),yt["lever"+et]=rt(Rt*j.hood[0],j.hood[1]+.045,j.hood[2]+.075),yt["drop1"+et]=rt(Rt*j.hood[0],j.hood[1]-.12,j.hood[2]-.005),yt["drop2"+et]=rt(Rt*j.hood[0],j.hood[1]-.145,j.hood[2]-.12),yt["pad"+et]=rt(Rt*j.pad[0],j.pad[1]-.035,j.pad[2]),yt["aero"+et]=rt(Rt*j.bar[0],j.bar[1]-.03,j.bar[2]+.03),yt["tip"+et]=rt(Rt*j.bar[0],j.bar[1]+.03,j.bar[2]+.1);let Gt=Q.ph+(Rt>0?.5:0),vt=k(Gt,[0,0,0]);yt["arm"+et]=rt(Rt*.055,vt[1],vt[2]),yt["ped"+et]=rt(Rt*v,vt[1],vt[2]),yt["pedal"+et]=rt(Rt*(v+.045),vt[1],vt[2]),yt["bb"+et]=rt(Rt*.055,0,0)}return yt.dir=et=>st.dir(((Rt,It,Gt)=>[et[0]*It+et[1]*Gt,et[1]*It-et[0]*Gt,et[2]])(0,Math.cos(w(Q)),Math.sin(w(Q)))),yt}i.TriBike={create:N,step:M,pose:z,body:J,parts:$,GEOM:H,tune:O,TRUNK:F,STYLE:g,GEAR:W,pitch:P,bend:L,tilt:w},t&&(cc.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var I0=On((mb,hc)=>{(function(i){"use strict";let t=typeof hc<"u"&&hc.exports,e=t?wo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:h,cyc:l,ease:u,soft:f,add:c,norm:p,loop:x,arm:_,blend:y}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},g=.13,T=O=>O<1.3?a(.4,.61,o((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,N)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:N||1,st:Object.assign({},d,O)}),b=O=>{O.one||(O.one=1)};function v(O,N,M){let w=Math.max(0,N.v||0)/O.size,E=O.ph;f(O,"v",w,.6,M),f(O,"un",o(N.under||0,0,1),.6,M),f(O,"sp",O.v>.25||N.push>.05||O.one?1:0,.75,M),O.hit="",f(O,"push",N.push==null?o(O.v/1.3,0,1):o(N.push,0,1),.45,M),O.ph+=T(O.v)*O.st.rate*M,O.fp+=M*.55,Math.floor(O.ph)!==Math.floor(E)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(E+.5)&&(O.hit="right",O.n++);let C=O.push>.08||O.one,z=O.up;if((C||l(O.up)>.22)&&(O.up+=M*a(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(z)&&(O.one=0,C||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-E)*3:M*a(1.1,2.1,O.push),O.un<.5){let G=O.ph*3-O.kp;O.kp+=(G-Math.round(G))*u(M,.4)}}let m=(r.ua+r.fa)/.475,R=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],B=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],U=[.785,1],W=.875,I=(O,N)=>O<N?O/N*.43:.43+(O-N)/(1-N)*.57,P=(O,N)=>O<.43?O/.43*N:N+(O-.43)/.57*(1-N),k=O=>o(.43-o((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function S(O,N,M,w,E,C){for(let[z,G,J]of[["L",1,0],["R",-1,.5]]){let $=s*(N+J),Q=(C||0)+M*Math.sin($),Z=Math.pow(.5+.5*Math.cos($+.35),1.4),j=4+w*Z,tt=Q-j,st=24+11*Math.cos($),at=E*.6,rt=(mt,ft)=>[G*mt+Math.sin(at)*Math.sin(ft*n),-Math.cos(ft*n),Math.cos(at)*Math.sin(ft*n)];O["t"+z]=p(rt(-.045,Q)),O["s"+z]=p(rt(-.03,tt)),O["d"+z]=p(rt(-.1,tt+st)),O["e"+z]=p(rt(-.1,tt+st-6)),O["p"+z]=0,O["y"+z]=0}}let L=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function F(O,N){let M=O.st,w=L(),E=k(O),C=P(W,E),z=o((O.v-.7)/1.1,0,1),G=l(O.ph),J=0,$=Math.floor(O.ph);if(M.breath)for(let[at,rt]of[[1,0],[-1,.5]]){let mt=O.ph+rt,ft=Math.floor(mt-C+.5),yt=ft*2+(at<0?-1:0),Dt=M.breath===2?at===M.side:(yt%M.breath+M.breath)%M.breath===0,zt=mt-ft-C+.085;Dt&&(J+=at*(1-h((Math.abs(zt)-.055)/.135)))}O.br=Math.abs(J);let Q=(52+9*Math.abs(J))*M.roll,Z=Math.cos(s*(G-C));w.tw=Q*n*Z,w.pt=25*n*M.roll*Math.cos(s*(G-C-.03)),w.hy=J*88*n,w.br=O.br*.6;let j=N.sight||0,tt=-12-M.head-48*j,st=-4-10*j;w.sp=[0,1,0],w.ch=[0,Math.cos(st*n),Math.sin(st*n)],w.hd=p([J*.03,Math.cos(tt*n*(1-.6*O.br)),Math.sin(tt*n*(1-.6*O.br))]);for(let[at,rt,mt]of[["L",1,0],["R",-1,.5]]){let ft=I(l(G+mt),E),[yt,Dt,zt,et,Rt,It]=x(R,ft),Gt=e.shoulder(w,rt,[0,a(-.9,.7,h((Dt+.45)/.9)),0]),vt=ft>.4&&ft<.7?1-Math.abs(ft-.55)/.15:0;w["g"+at]=0,[w["a"+at],w["f"+at]]=_(w,rt,c(Gt,[rt*yt,Dt,zt].map(me=>me*m)),[rt*et*a(1,M.elbow,vt),Rt,It])}return S(w,O.kp+.12,a(6,10,z)*M.kick,a(17,30,z)*M.kick,w.pt,11),w}function X(O){let N=L(),M=l(O.up),w=Math.sin(s*(M-.42))*a(2,5,O.push),E=-6-16*h((M-.45)/.2)*(1-h((M-.8)/.18));N.sp=[0,Math.cos(w*.6*n),Math.sin(w*.6*n)],N.ch=[0,Math.cos(-w*n),Math.sin(-w*n)],N.hd=[0,Math.cos(E*n),Math.sin(E*n)],N.pt=.05*Math.sin(s*O.kp);for(let[C,z]of[["L",1],["R",-1]]){let[G,J,$,Q,Z,j]=x(B,M),tt=e.shoulder(N,z,[0,a(-.9,.9,h((J+.45)/.9)),0]);N["g"+C]=0,[N["a"+C],N["f"+C]]=_(N,z,c(tt,[z*G,J,$].map(st=>st*m)),[z*Q,Z,j])}return S(N,O.kp,a(7,14,O.push)*O.st.kick,a(22,46,O.push)*O.st.kick,0,1),N}function V(O){let N=L(),M=O.fp,w=Math.sin(s*M*.4);N.sp=[0,Math.cos(5*n),Math.sin(5*n)],N.ch=[.02*w,Math.cos(3*n),Math.sin(3*n)],N.hd=[0,1,-.03],N.br=.3*w,N.tw=.05*w;for(let[E,C,z]of[["L",1,0],["R",-1,.08]]){let G=s*(M+z),J=e.shoulder(N,C,[0,-.5,0]);N["g"+E]=0,[N["a"+E],N["f"+E]]=_(N,C,c(J,[C*(.19+.11*Math.sin(G)),-.2+.035*Math.cos(G),.27-.06*Math.sin(G)]),[C*.8,-.6,-.4])}for(let[E,C,z]of[["L",1,0],["R",-1,.5]]){let G=s*(M*.9+z),J=34+17*Math.sin(G),$=50+24*Math.cos(G-.3),Q=(Z,j)=>p([C*Z,-Math.cos(j*n),Math.sin(j*n)]);N["t"+E]=Q(.14,J),N["s"+E]=Q(.02,J-$),N["d"+E]=Q(.05,J-$+42+10*Math.sin(G)),N["e"+E]=N["d"+E],N["p"+E]=0,N["y"+E]=0}return N}function D(O,N){N=N||{};let M=h(O.sp),w=h(O.un),E=null;if(M>0&&w<1&&(E=F(O,N)),M>0&&w>0){let C=X(O);E=E?y(E,C,w):C}if(M<1){let C=V(O);E=E?y(C,E,M):C}return E.lay=M,E}function H(O,N,M){let w=N.lay==null?1:N.lay,E=h(O.un),C=a(82*n,a(6.5*n,0,E)+(M.pitch||0),w),z=M.at||[0,0,0],G=M.unit?1:O.size,J=.008*Math.sin(s*2*O.ph)*w*(1-E),$=(a(-.62,-g,w)+J)*G*(1-E)+.015*Math.sin(s*O.fp*.4)*(1-w);return e.place(N,e.frame({size:G,tip:Math.PI/2-C,yaw:M.yaw,bank:M.bank,at:[z[0],z[1]+$,z[2]]}))}i.TriSwim={create:A,step:v,pose:D,body:H,pull:b,rate:T,glide:k,crawl:F,STYLE:d,DEEP:g,REC:U,warp:I,unwarp:P},t&&(hc.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var zf=0,hh=1,Uf=2;var io=1,Of=2,dr=3,es=0,Ve=1,Le=2,Ts=0,pr=1,uh=2,fh=3,dh=4,Va=5;var Es=100,kf=101,Hf=102,Gf=103,Vf=104,Xa=200,Wa=201,Xf=202,Wf=203,ph=204,mh=205,Ya=206,qa=207,Yf=208,qf=209,Qf=210,jf=211,Jf=212,Kf=213,Zf=214,fa=0,da=1,pa=2,ir=3,ma=4,ga=5,sr=6,xa=7,gh=0,$f=1,td=2,pi=0,xh=1,vh=2,yh=3,Mh=4,_h=5,wh=6,Ah=7;var bh=300,Ii=301,ns=302,so=303,ro=304,va=1e3,ci=1001,ya=1002,Fe=1003,Qa=1004;var Sh=1005;var xn=1006,ed=1007;var Pi=1008;var Dn=1009,Th=1010,Eh=1011,mr=1012,ja=1013,Bn=1014,Vn=1015,ti=1016,Ja=1017,Ka=1018,Cs=1020,Ch=35902,Rh=35899,Ih=1021,Ph=1022,ei=1023,ui=1026,mi=1027,Lh=1028,Za=1029,is=1030,$a=1031;var tl=1033,oo=33776,ao=33777,lo=33778,co=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,ho=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,yl=37816,Ml=37817,_l=37818,wl=37819,Al=37820,bl=37821,Sl=36492,Tl=36494,El=36495,Cl=36283,Rl=36284,uo=36285,Il=36286;var kr=2300,Ma=2301,ha=2302,sh=2303,rh=2400,oh=2401,ah=2402;var nd=3200;var Dh=0,id=1,ni="",en="srgb",ji="srgb-linear",Hr="linear",Se="srgb";var ua=7680;var sd=519,rd=512,od=513,ad=514,Bh=515,ld=516,cd=517,Nh=518,Fh=519,hd=35044,fo=35048;var zh="300 es",Gn=2e3,Gr=2001;function cm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hm.Float16Array=Float16Array);function um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Vr("canvas");return i.style.display="block",i}var df={},rr=null;function Uh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=fd(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=fd(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in df||(df[t]=!0,ie(...i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pd={[fa]:fa,[pa]:sr,[ma]:ma,[ir]:ga,[da]:da,[sr]:pa,[xa]:xa,[ga]:ir},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,_a=180/Math.PI;function po(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function fm(i,t){return(i%t+t)%t}function Fc(i,t,e){return(1-e)*i+e*t}function Pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xh=class Xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var fe=Xh,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],c=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(f!==_||h!==c||l!==p||u!==x){let y=h*c+l*p+u*x+f*_;y<0&&(c=-c,p=-p,x=-x,_=-_,y=-y);let d=1-a;if(y<.9995){let g=Math.acos(y),T=Math.sin(g);d=Math.sin(d*g)/T,a=Math.sin(a*g)/T,h=h*d+c*a,l=l*d+p*a,u=u*d+x*a,f=f*d+_*a}else{h=h*d+c*a,l=l*d+p*a,u=u*d+x*a,f=f*d+_*a;let g=1/Math.sqrt(h*h+l*l+u*u+f*f);h*=g,l*=g,u*=g,f*=g}}t[e]=h,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o],c=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+h*p-l*c,t[e+1]=h*x+u*c+l*f-a*p,t[e+2]=l*x+u*p+a*c-h*f,t[e+3]=u*x-a*f-h*c-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),c=h(n/2),p=h(s/2),x=h(r/2);switch(o){case"XYZ":this._x=c*u*f+l*p*x,this._y=l*p*f-c*u*x,this._z=l*u*x+c*p*f,this._w=l*u*f-c*p*x;break;case"YXZ":this._x=c*u*f+l*p*x,this._y=l*p*f-c*u*x,this._z=l*u*x-c*p*f,this._w=l*u*f+c*p*x;break;case"ZXY":this._x=c*u*f-l*p*x,this._y=l*p*f+c*u*x,this._z=l*u*x+c*p*f,this._w=l*u*f-c*p*x;break;case"ZYX":this._x=c*u*f-l*p*x,this._y=l*p*f+c*u*x,this._z=l*u*x-c*p*f,this._w=l*u*f+c*p*x;break;case"YZX":this._x=c*u*f+l*p*x,this._y=l*p*f+c*u*x,this._z=l*u*x-c*p*f,this._w=l*u*f-c*p*x;break;case"XZY":this._x=c*u*f-l*p*x,this._y=l*p*f-c*u*x,this._z=l*u*x+c*p*f,this._w=l*u*f+c*p*x;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],u=e[6],f=e[10],c=n+a+f;if(c>0){let p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-h)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*h,this._y=s*u+o*h+r*a-n*l,this._z=r*u+o*l+n*h-s*a,this._w=o*u-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);h=Math.sin(h*l)/u,e=Math.sin(e*l)/u,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wh=class Wh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+h*l+o*f-a*u,this.y=n+h*u+a*l-r*f,this.z=s+h*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wh.prototype.isVector3=!0;var ot=Wh,zc=new ot,pf=new wn,Yh=class Yh{constructor(t,e,n,s,r,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],u=n[4],f=n[7],c=n[2],p=n[5],x=n[8],_=s[0],y=s[3],d=s[6],g=s[1],T=s[4],A=s[7],b=s[2],v=s[5],m=s[8];return r[0]=o*_+a*g+h*b,r[3]=o*y+a*T+h*v,r[6]=o*d+a*A+h*m,r[1]=l*_+u*g+f*b,r[4]=l*y+u*T+f*v,r[7]=l*d+u*A+f*m,r[2]=c*_+p*g+x*b,r[5]=c*y+p*T+x*v,r[8]=c*d+p*A+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*h+s*r*l-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],f=u*o-a*l,c=a*h-u*r,p=l*r-o*h,x=e*f+n*c+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=c*_,t[4]=(u*e-s*h)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*h-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var se=Yh,Uc=new se,mf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ge=mm();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=Vr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var xm=0,kc=new ot,cn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=xn,o=Pi,a=ei,h=Dn,l=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=po(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=bh;cn.DEFAULT_ANISOTROPY=1;var qh=class qh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],u=h[4],f=h[8],c=h[1],p=h[5],x=h[9],_=h[2],y=h[6],d=h[10];if(Math.abs(u-c)<.01&&Math.abs(f-_)<.01&&Math.abs(x-y)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+_)<.1&&Math.abs(x+y)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,A=(p+1)/2,b=(d+1)/2,v=(u+c)/4,m=(f+_)/4,R=(x+y)/4;return T>A&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=v/n,r=m/n):A>b?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=v/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=m/r,s=R/r),this.set(n,s,r,e),this}let g=Math.sqrt((y-x)*(y-x)+(f-_)*(f-_)+(c-u)*(c-u));return Math.abs(g)<.001&&(g=1),this.x=(y-x)/g,this.y=(f-_)/g,this.z=(c-u)/g,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qh.prototype.isVector4=!0;var de=qh,Aa=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],h=a.images?a.images[0]:a.image;h.width=t,h.height=e,h.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,o,a,h,l,u,f,c,p,x,_,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,u,f,c,p,x,_,y)}set(t,e,n,s,r,o,a,h,l,u,f,c,p,x,_,y){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=h,d[2]=l,d[6]=u,d[10]=f,d[14]=c,d[3]=p,d[7]=x,d[11]=_,d[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*u,p=o*f,x=a*u,_=a*f;e[0]=h*u,e[4]=-h*f,e[8]=l,e[1]=p+x*l,e[5]=c-_*l,e[9]=-a*h,e[2]=_-c*l,e[6]=x+p*l,e[10]=o*h}else if(t.order==="YXZ"){let c=h*u,p=h*f,x=l*u,_=l*f;e[0]=c+_*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=_+c*a,e[10]=o*h}else if(t.order==="ZXY"){let c=h*u,p=h*f,x=l*u,_=l*f;e[0]=c-_*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=_-c*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let c=o*u,p=o*f,x=a*u,_=a*f;e[0]=h*u,e[4]=x*l-p,e[8]=c*l+_,e[1]=h*f,e[5]=_*l+c,e[9]=p*l-x,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let c=o*h,p=o*l,x=a*h,_=a*l;e[0]=h*u,e[4]=_-c*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=c-_*f}else if(t.order==="XZY"){let c=o*h,p=o*l,x=a*h,_=a*l;e[0]=h*u,e[4]=-f,e[8]=l*u,e[1]=c*f+_,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=_*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,ym)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Wi.crossVectors(n,Rn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Wi.crossVectors(n,Rn)),Wi.normalize(),Oo.crossVectors(Rn,Wi),s[0]=Wi.x,s[4]=Oo.x,s[8]=Rn.x,s[1]=Wi.y,s[5]=Oo.y,s[9]=Rn.y,s[2]=Wi.z,s[6]=Oo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],u=n[1],f=n[5],c=n[9],p=n[13],x=n[2],_=n[6],y=n[10],d=n[14],g=n[3],T=n[7],A=n[11],b=n[15],v=s[0],m=s[4],R=s[8],B=s[12],U=s[1],W=s[5],I=s[9],P=s[13],k=s[2],S=s[6],L=s[10],F=s[14],X=s[3],V=s[7],D=s[11],H=s[15];return r[0]=o*v+a*U+h*k+l*X,r[4]=o*m+a*W+h*S+l*V,r[8]=o*R+a*I+h*L+l*D,r[12]=o*B+a*P+h*F+l*H,r[1]=u*v+f*U+c*k+p*X,r[5]=u*m+f*W+c*S+p*V,r[9]=u*R+f*I+c*L+p*D,r[13]=u*B+f*P+c*F+p*H,r[2]=x*v+_*U+y*k+d*X,r[6]=x*m+_*W+y*S+d*V,r[10]=x*R+_*I+y*L+d*D,r[14]=x*B+_*P+y*F+d*H,r[3]=g*v+T*U+A*k+b*X,r[7]=g*m+T*W+A*S+b*V,r[11]=g*R+T*I+A*L+b*D,r[15]=g*B+T*P+A*F+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],u=t[2],f=t[6],c=t[10],p=t[14],x=t[3],_=t[7],y=t[11],d=t[15],g=h*p-l*c,T=a*p-l*f,A=a*c-h*f,b=o*p-l*u,v=o*c-h*u,m=o*f-a*u;return e*(_*g-y*T+d*A)-n*(x*g-y*b+d*v)+s*(x*T-_*b+d*m)-r*(x*A-_*v+y*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*h)+s*(r*l-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],f=t[9],c=t[10],p=t[11],x=t[12],_=t[13],y=t[14],d=t[15],g=e*a-n*o,T=e*h-s*o,A=e*l-r*o,b=n*h-s*a,v=n*l-r*a,m=s*l-r*h,R=u*_-f*x,B=u*y-c*x,U=u*d-p*x,W=f*y-c*_,I=f*d-p*_,P=c*d-p*y,k=g*P-T*I+A*W+b*U-v*B+m*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/k;return t[0]=(a*P-h*I+l*W)*S,t[1]=(s*I-n*P-r*W)*S,t[2]=(_*m-y*v+d*b)*S,t[3]=(c*v-f*m-p*b)*S,t[4]=(h*U-o*P-l*B)*S,t[5]=(e*P-s*U+r*B)*S,t[6]=(y*A-x*m-d*T)*S,t[7]=(u*m-c*A+p*T)*S,t[8]=(o*I-a*U+l*R)*S,t[9]=(n*U-e*I-r*R)*S,t[10]=(x*v-_*A+d*g)*S,t[11]=(f*A-u*v-p*g)*S,t[12]=(a*B-o*W-h*R)*S,t[13]=(e*W-n*B+s*R)*S,t[14]=(_*T-x*b-y*g)*S,t[15]=(u*b-f*T+c*g)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,u*a+n,u*h-s*o,0,l*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,u=o+o,f=a+a,c=r*l,p=r*u,x=r*f,_=o*u,y=o*f,d=a*f,g=h*l,T=h*u,A=h*f,b=n.x,v=n.y,m=n.z;return s[0]=(1-(_+d))*b,s[1]=(p+A)*b,s[2]=(x-T)*b,s[3]=0,s[4]=(p-A)*v,s[5]=(1-(c+d))*v,s[6]=(y+g)*v,s[7]=0,s[8]=(x+T)*m,s[9]=(y-g)*m,s[10]=(1-(c+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),h=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let l=1/o,u=1/a,f=1/h;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=h,this}makePerspective(t,e,n,s,r,o,a=Gn,h=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(n-s),c=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(h)x=r/(o-r),_=o*r/(o-r);else if(a===Gn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Gr)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,h=!1){let l=this.elements,u=2/(e-t),f=2/(n-s),c=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(h)x=1/(o-r),_=o/(o-r);else if(a===Gn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Gr)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var Ee=Ga,Xs=new ot,Qn=new Ee,vm=new ot(0,0,0),ym=new ot(1,1,1),Wi=new ot,Oo=new ot,Rn=new ot,xf=new Ee,vf=new wn,Ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],u=s[9],f=s[2],c=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,yf=new ot,Ws=new wn,Ai=new Ee,ko=new ot,Fr=new ot,_m=new ot,wm=new wn,Mf=new ot(1,0,0),_f=new ot(0,1,0),wf=new ot(0,0,1),Af={type:"added"},Am={type:"removed"},Ys={type:"childadded",child:null},Hc={type:"childremoved",child:null},Gc=!0,Vc=!0,Pn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new Ji,n=new wn,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new se}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Mf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(wf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Fr,ko,this.up):Ai.lookAt(ko,Fr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let f=h[l];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),c=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let h=[];for(let l in a){let u=a[l];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=t}};Pn.DEFAULT_UP=new ot(0,1,0);var gn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let y=e.getJointPose(_,n),d=this._getHandJoint(l,_);y!==null&&(d.matrix.fromArray(y.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=y.radius),d.visible=y!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],c=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&c>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&c<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=fm(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xc(o,r,t+1/3),this.g=Xc(o,r,t),this.b=Xc(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ge.workingToColorSpace(ln.copy(this),t),Math.round(xe(ln.r*255,0,255))*65536+Math.round(xe(ln.g*255,0,255))*256+Math.round(xe(ln.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,u=(a+o)/2;if(a===o)h=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return t.h=h,t.s=l,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=en){ge.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ys),jn.s===0&&(jn.h=ys.h),ys.s===0&&(ys.h=jn.h);let n=Fc(jn.h,ys.h,e),s=Fc(jn.s,ys.s,e),r=Fc(jn.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ce;ce.NAMES=md;var Yr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new ot,bi=new ot,Wc=new ot,Si=new ot,qs=new ot,Qs=new ot,bf=new ot,Yc=new ot,qc=new ot,Qc=new ot,jc=new de,Jc=new de,Kc=new de,qr=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),bi.subVectors(n,e),Wc.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(bi),h=Jn.dot(Wc),l=bi.dot(bi),u=bi.dot(Wc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,p=(l*h-a*u)*c,x=(o*u-a*h)*c;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Si)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Si.x),h.addScaledVector(o,Si.y),h.addScaledVector(a,Si.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return jc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),bi.subVectors(t,e),Jn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Qs.subVectors(r,n),Yc.subVectors(t,n);let h=qs.dot(Yc),l=Qs.dot(Yc);if(h<=0&&l<=0)return e.copy(n);qc.subVectors(t,s);let u=qs.dot(qc),f=Qs.dot(qc);if(u>=0&&f<=u)return e.copy(s);let c=h*f-u*l;if(c<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),e.copy(n).addScaledVector(qs,o);Qc.subVectors(t,r);let p=qs.dot(Qc),x=Qs.dot(Qc);if(x>=0&&p<=x)return e.copy(r);let _=p*l-h*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Qs,a);let y=u*x-p*f;if(y<=0&&f-u>=0&&p-x>=0)return bf.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(bf,a);let d=1/(y+_+c);return o=_*d,a=c*d,e.copy(n).addScaledVector(qs,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),Go.subVectors(this.max,zr),js.subVectors(t.a,zr),Js.subVectors(t.b,zr),Ks.subVectors(t.c,zr),!Zc(Sm,js,Js,Ks,Go)))return!1;Yi.subVectors(Js,js),qi.subVectors(Ks,Js),Ms.subVectors(js,Ks);let e=[0,-Yi.z,Yi.y,0,-qi.z,qi.y,0,-Ms.z,Ms.y,Yi.z,0,-Yi.x,qi.z,0,-qi.x,Ms.z,0,-Ms.x,-Yi.y,Yi.x,0,-qi.y,qi.x,0,-Ms.y,Ms.x,0];return Zc(e,js,Js,Ks,Go)?(Vo.crossVectors(Yi,qi),e=[Vo.x,Vo.y,Vo.z],Zc(e,js,Js,Ks,Go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Kn=new ot,Ho=new di,js=new ot,Js=new ot,Ks=new ot,Yi=new ot,qi=new ot,Ms=new ot,zr=new ot,Go=new ot,Vo=new ot,_s=new ot,Sm=[1,0,0,0,1,0,0,0,1];function Zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),h=t.dot(_s),l=e.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}var Ge=new ot,Xo=new fe,Tm=0,Qe=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pm(t,this.array)}};var Qr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Em=new di,Ur=new ot,$c=new ot,Ki=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add($c)),this.expandByPoint(Ur.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cm=0,Hn=new Ee,th=new Pn,Zs=new ot,In=new di,Or=new di,ai=new ot,Wo=new ot,Yo=new ot,yn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?jr:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,In.min),Yo.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Wo.addVectors(In.min,Or.min),Yo.addVectors(In.max,Or.max),In.expandByPoint(Wo),In.expandByPoint(Yo)):(In.expandByPoint(Or.min),In.expandByPoint(Or.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ai.fromBufferAttribute(a,l),h&&(Zs.fromBufferAttribute(t,l),ai.add(Zs)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new ot,h[B]=new ot;let u=new ot,f=new ot,c=new ot,p=new fe,x=new fe,_=new fe,y=new ot,d=new ot;function g(B,U,W){l[B]=l[U]=l[W]=1,u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,U),c.fromBufferAttribute(n,W),p.fromBufferAttribute(r,B),x.fromBufferAttribute(r,U),_.fromBufferAttribute(r,W),f.sub(u),c.sub(u),x.sub(p),_.sub(p);let I=1/(x.x*_.y-_.x*x.y);isFinite(I)&&(y.copy(f).multiplyScalar(_.y).addScaledVector(c,-x.y).multiplyScalar(I),d.copy(c).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(I),a[B].add(y),a[U].add(y),a[W].add(y),h[B].add(d),h[U].add(d),h[W].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let B=0,U=T.length;B<U;++B){let W=T[B],I=W.start,P=W.count;for(let k=I,S=Math.min(t.count,I+P);k<S;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new ot,b=new ot,v=new ot,m=new ot;function R(B){v.fromBufferAttribute(s,B),m.copy(v);let U=a[B];A.copy(U),A.sub(v.multiplyScalar(v.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),b.crossVectors(m,U);let I=b.dot(h[B])<0?-1:1;o.setXYZW(B,A.x,A.y,A.z,I)}for(let B=0,U=n.count;B<U;++B)l[B]&&R(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,p=n.count;c<p;c++)n.setXYZ(c,0,0,0);let s=new ot,r=new ot,o=new ot,a=new ot,h=new ot,l=new ot,u=new ot,f=new ot;if(t)for(let c=0,p=t.count;c<p;c+=3){let x=t.getX(c+0),_=t.getX(c+1),y=t.getX(c+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,y),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),a.add(u),h.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let c=0,p=e.count;c<p;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(a,h){let l=a.array,u=a.itemSize,f=a.normalized,c=new l.constructor(h.length*u),p=0,x=0;for(let _=0,y=h.length;_<y;_++){a.isInterleavedBufferAttribute?p=h[_]*a.data.stride+a.offset:p=h[_]*u;for(let d=0;d<u;d++)c[x++]=l[p++]}return new Qe(c,u,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=t(h,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let c=l[u],p=t(c,n);h.push(p)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let f=0,c=l.length;f<c;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let c=0,p=f.length;c<p;c++)u.push(f[c].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new ot,Rm=new ot,Im=new se,Zn=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Im.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,bs=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=po(),this.name="",this.type="Material",this.blending=pr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new ot,nh=new ot,qo=new ot,Qo=new ot,Sa=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nh.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qo),a=Qo.dot(this.direction),h=-Qo.dot(qo),l=Qo.lengthSq(),u=Math.abs(1-o*o),f,c,p,x;if(u>0)if(f=o*h-a,c=o*a-h,x=r*u,f>=0)if(c>=-x)if(c<=x){let _=1/u;f*=_,c*=_,p=f*(f+o*c+2*a)+c*(o*f+c+2*h)+l}else c=r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*h)+l;else c=-r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*h)+l;else c<=-x?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-h),r),p=-f*f+c*(c+2*h)+l):c<=x?(f=0,c=Math.min(Math.max(-r,-h),r),p=c*(c+2*h)+l):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-h),r),p=-f*f+c*(c+2*h)+l);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nh).addScaledVector(qo,c),p}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return l>=0?(n=(t.min.x-c.x)*l,s=(t.max.x-c.x)*l):(n=(t.max.x-c.x)*l,s=(t.min.x-c.x)*l),u>=0?(r=(t.min.y-c.y)*u,o=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,o=(t.min.y-c.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,h=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,h=(t.min.z-c.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,h=a.x,l=a.y,u=a.z,f=t.x-o.x,c=t.y-o.y,p=t.z-o.z,x=e.x-o.x,_=e.y-o.y,y=e.z-o.z,d=n.x-o.x,g=n.y-o.y,T=n.z-o.z,A=Math.abs(h),b=Math.abs(l),v=Math.abs(u),m,R,B,U,W,I,P,k,S,L,F,X;if(A>=b&&A>=v?(B=h,I=f,S=x,X=d,h>=0?(m=l,R=u,U=c,W=p,P=_,k=y,L=g,F=T):(m=u,R=l,U=p,W=c,P=y,k=_,L=T,F=g)):b>=v?(B=l,I=c,S=_,X=g,l>=0?(m=u,R=h,U=p,W=f,P=y,k=x,L=T,F=d):(m=h,R=u,U=f,W=p,P=x,k=y,L=d,F=T)):(B=u,I=p,S=y,X=T,u>=0?(m=h,R=l,U=f,W=c,P=x,k=_,L=d,F=g):(m=l,R=h,U=c,W=f,P=_,k=x,L=g,F=d)),B===0)return null;let V=m/B,D=R/B,H=1/B,O=U-V*I,N=W-D*I,M=P-V*S,w=k-D*S,E=L-V*X,C=F-D*X,z=E*w-C*M,G=O*C-N*E,J=M*N-w*O;if(s){if(z<0||G<0||J<0)return null}else if((z<0||G<0||J<0)&&(z>0||G>0||J>0))return null;let $=z+G+J;if($===0)return null;let Q=H*(z*I+G*S+J*X);return($>0?Q<0:Q>0)?null:this.at(Q/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ta=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sf=new Ee,ws=new Sa,jo=new Ki,Tf=new ot,Jo=new ot,Ko=new ot,Zo=new ot,Ef=new ot,Cf=new ot,Rf=new ot,$o=new fe,ta=new fe,ea=new fe,ih=new de,na=new de,If=new ot,ia=new ot,Oe=class extends Pn{constructor(t=new yn,e=new Ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(o&&h){na.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=h[l];f!==0&&(ih.fromBufferAttribute(o[l],e),a?na.addScaledVector(ih,f):na.addScaledVector(ih.sub(n),f))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(jo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(jo,Tf)===null||ws.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=c.length;x<_;x++){let y=c[x],d=o[y.materialIndex],g=Math.max(y.start,p.start),T=Math.min(a.count,Math.min(y.start+y.count,p.start+p.count));for(let A=g,b=T;A<b;A+=3){let v=a.getX(A),m=a.getX(A+1),R=a.getX(A+2);s=sa(this,d,t,n,l,u,f,v,m,R),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let y=x,d=_;y<d;y+=3){let g=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=sa(this,o,t,n,l,u,f,g,T,A),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,_=c.length;x<_;x++){let y=c[x],d=o[y.materialIndex],g=Math.max(y.start,p.start),T=Math.min(h.count,Math.min(y.start+y.count,p.start+p.count));for(let A=g,b=T;A<b;A+=3){let v=A,m=A+1,R=A+2;s=sa(this,d,t,n,l,u,f,v,m,R),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(h.count,p.start+p.count);for(let y=x,d=_;y<d;y+=3){let g=y,T=y+1,A=y+2;s=sa(this,o,t,n,l,u,f,g,T,A),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Lm(i,t,e,n,s,r,o,a){let h;if(t.side===Ve?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===es,a),h===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,o,a,h,l){i.getVertexAttribute("position",a,Jo),i.getVertexAttribute("position",h,Ko),i.getVertexAttribute("position",l,Zo);let u=Lm(i,t,e,n,Jo,Ko,Zo,If);if(u){let f=new ot;qr.getBarycoord(If,Jo,Ko,Zo,f),s&&(i.getVertexAttribute("uv",a,$o),i.getVertexAttribute("uv",h,ta),i.getVertexAttribute("uv",l,ea),u.uv=new fe().addScaledVector($o,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),r&&(i.getVertexAttribute("uv1",a,$o),i.getVertexAttribute("uv1",h,ta),i.getVertexAttribute("uv1",l,ea),u.uv1=new fe().addScaledVector($o,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),o&&(i.getVertexAttribute("normal",a,Ef),i.getVertexAttribute("normal",h,Cf),i.getVertexAttribute("normal",l,Rf),u.normal=new ot().addScaledVector(Ef,f.x).addScaledVector(Cf,f.y).addScaledVector(Rf,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a,b:h,c:l,normal:new ot,materialIndex:0};qr.getNormal(Jo,Ko,Zo,c.normal),u.face=c,u.barycoord=f}return u}var lr=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,h,l=Fe,u=Fe,f,c){super(null,o,a,h,l,u,s,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var As=new Ki,Dm=new fe(.5,.5),ra=new ot,Ss=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],l=r[3],u=r[4],f=r[5],c=r[6],p=r[7],x=r[8],_=r[9],y=r[10],d=r[11],g=r[12],T=r[13],A=r[14],b=r[15];if(s[0].setComponents(l-o,p-u,d-x,b-g).normalize(),s[1].setComponents(l+o,p+u,d+x,b+g).normalize(),s[2].setComponents(l+a,p+f,d+_,b+T).normalize(),s[3].setComponents(l-a,p-f,d-_,b-T).normalize(),n)s[4].setComponents(h,c,y,A).normalize(),s[5].setComponents(l-h,p-c,d-y,b-A).normalize();else if(s[4].setComponents(l-h,p-c,d-y,b-A).normalize(),e===Gn)s[5].setComponents(l+h,p+c,d+y,b+A).normalize();else if(e===Gr)s[5].setComponents(h,c,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Dm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new Ee,Ea=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends cn{constructor(t=[],e=Ii,n,s,r,o,a,h,l,u){super(t,e,n,s,r,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var $n=class extends cn{constructor(t,e,n=Bn,s,r,o,a=Fe,h=Fe,l,u=ui,f=1){if(u!==ui&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,s,r,o,a,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends $n{constructor(t,e=Bn,n=Ii,s,r,o=Fe,a=Fe,h,l=ui){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,h,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cr=class i extends yn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],u=[],f=[],c=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function x(_,y,d,g,T,A,b,v,m,R,B){let U=A/m,W=b/R,I=A/2,P=b/2,k=v/2,S=m+1,L=R+1,F=0,X=0,V=new ot;for(let D=0;D<L;D++){let H=D*W-P;for(let O=0;O<S;O++){let N=O*U-I;V[_]=N*g,V[y]=H*T,V[d]=k,l.push(V.x,V.y,V.z),V[_]=0,V[y]=0,V[d]=v>0?1:-1,u.push(V.x,V.y,V.z),f.push(O/m),f.push(1-D/R),F+=1}}for(let D=0;D<R;D++)for(let H=0;H<m;H++){let O=c+H+S*D,N=c+H+S*(D+1),M=c+(H+1)+S*(D+1),w=c+(H+1)+S*D;h.push(O,N,w),h.push(N,M,w),X+=6}a.addGroup(p,X,B),p+=X,c+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $r=class i extends yn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,u=h+1,f=t/a,c=e/h,p=[],x=[],_=[],y=[];for(let d=0;d<u;d++){let g=d*c-o;for(let T=0;T<l;T++){let A=T*f-r;x.push(A,-g,0),_.push(0,0,1),y.push(T/a),y.push(1-d/h)}}for(let d=0;d<h;d++)for(let g=0;g<a;g++){let T=g+l*d,A=g+l*(d+1),b=g+1+l*(d+1),v=g+1+l*d;p.push(T,A,v),p.push(A,b,v)}this.setIndex(p),this.setAttribute("position",new Ue(x,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var to=class i extends yn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,u=[],f=new ot,c=new ot,p=[],x=[],_=[],y=[];for(let d=0;d<=n;d++){let g=[],T=d/n,A=o+T*a,b=t*Math.cos(A),v=Math.sqrt(t*t-b*b),m=0;d===0&&o===0?m=.5/e:d===n&&h===Math.PI&&(m=-.5/e);for(let R=0;R<=e;R++){let B=R/e,U=s+B*r;f.x=-v*Math.cos(U),f.y=b,f.z=v*Math.sin(U),x.push(f.x,f.y,f.z),c.copy(f).normalize(),_.push(c.x,c.y,c.z),y.push(B+m,1-T),g.push(l++)}u.push(g)}for(let d=0;d<n;d++)for(let g=0;g<e;g++){let T=u[d][g+1],A=u[d][g],b=u[d+1][g],v=u[d+1][g+1];(d!==0||o>0)&&p.push(T,A,v),(d!==n-1||h<Math.PI)&&p.push(A,b,v)}this.setIndex(p),this.setAttribute("position",new Ue(x,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lf(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var gd={clone:Rs,merge:hn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-n;break;case ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,h=2*n-e;break;case ah:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,y=_*x,d=-c*y+2*c*_-c*x,g=(1+c)*y+(-1.5-2*c)*_+(-.5+c)*x+1,T=(-1-p)*y+(1.5+p)*_+.5*x,A=p*y-p*_;for(let b=0;b!==a;++b)r[b]=d*o[u+b]+g*o[l+b]+T*o[h+b]+A*o[f+b];return r}},La=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=(n-e)/(s-e),f=1-u;for(let c=0;c!==a;++c)r[c]=o[l+c]*f+o[h+c]*u;return r}},Da=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ba=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-e)/(s-e),_=1-x;for(let y=0;y!==a;++y)r[y]=o[l+y]*_+o[h+y]*x;return r}let c=a*2,p=t-1;for(let x=0;x!==a;++x){let _=o[l+x],y=o[h+x],d=p*c+x*2,g=f[d],T=f[d+1],A=t*c+x*2,b=u[A],v=u[A+1],m=Um(n,e,g,b,s);r[x]=xd(m,_,T,v,y)}return r}};function xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Um(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let h=zm(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){$t("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){$t("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&um(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)h=!0;else{let f=a*n,c=f-n,p=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[c+x]||_!==e[p+x]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*n,c=o*n;for(let p=0;p!==n;++p)e[c+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)e[h+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ma;var $i=class extends Ln{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=kr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Fa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var za=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,h);return r}},eo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ln{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=kr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=l.length;f<c;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Oa,ka=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=new ot,la=new wn,li=new ot,no=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aa,la,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(aa,la,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new ot,Nf=new fe,Ff=new fe,mn=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Nf,Ff),e.subVectors(Ff,Nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hr=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ur=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tr=-90,er=1,fr=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new mn(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new mn(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new mn(tr,er,t,e);a.layers=this.layers,this.add(a);let h=new mn(tr,er,t,e);h.layers=this.layers,this.add(h);let l=new mn(tr,er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,u]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,c,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",Om=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",km="[^"+Hh.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Gm=/(WCOD+)?/.source.replace("WCOD",km),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Wm=new RegExp("^"+Hm+Gm+Vm+Xm+"$"),Ym=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],lh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(e.objectIndex)||ca.includes(s)||ca.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=lh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Qh=class Qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var ch=Qh;function Vh(i,t,e,n){let s=qm(n);switch(e){case Ih:return i*t;case Lh:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case ho:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case Tl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case Dn:case Th:return{byteLength:1,components:1};case mr:case Eh:case ti:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case Bn:case ja:case Vn:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(h,l){let u=h.array,f=h.usage,c=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),h.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:c}}function n(h,l,u){let f=l.array,c=l.updateRanges;if(i.bindBuffer(u,h),c.length===0)i.bufferSubData(u,0,f);else{c.sort(s);let p=0;for(let x=1;x<c.length;x++){let _=c[p],y=c[x];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,c[p]=y)}c.length=p+1;for(let x=0,_=c.length;x<_;x++){let y=c[x];i.bufferSubData(u,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(h,l){return h.start-l.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=t.get(h);l&&(i.deleteBuffer(l.buffer),t.delete(h))}function a(h,l){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let f=t.get(h);(!f||f.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let u=t.get(h);if(u===void 0)t.set(h,e(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,h,l),u.version=h.version}}return{get:r,remove:o,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ANISOTROPY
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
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
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform float backgroundBlurriness;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:Zm,alphamap_pars_fragment:$m,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:vg,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:_g,displacementmap_vertex:wg,emissivemap_fragment:Ag,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Rg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Hg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Bg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:zg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Og,lights_pars_begin:kg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Xg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Yg,lights_physical_pars_fragment:qg,lights_fragment_begin:Qg,lights_fragment_maps:jg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:e1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:w1,opaque_fragment:A1,packing:b1,premultiplied_alpha_fragment:S1,project_vertex:T1,dithering_fragment:E1,dithering_pars_fragment:C1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:B1,skinbase_vertex:N1,skinning_pars_vertex:F1,skinning_vertex:z1,skinnormal_vertex:U1,specularmap_fragment:O1,specularmap_pars_fragment:k1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:X1,uv_pars_fragment:W1,uv_pars_vertex:Y1,uv_vertex:q1,worldpos_vertex:Q1,background_vert:j1,background_frag:J1,backgroundCube_vert:K1,backgroundCube_frag:Z1,cube_vert:$1,cube_frag:tx,depth_vert:ex,depth_frag:nx,distance_vert:ix,distance_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:Mx,meshtoon_vert:_x,meshtoon_frag:wx,points_vert:Ax,points_frag:bx,shadow_vert:Sx,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Cx},xo=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cr(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Ts});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=xn),new fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Oe(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nl(i,t,e){return new xo(i,{minFilter:Pi,generateMipmaps:t,type:ti,colorSpace:ji,depthBuffer:e})}function xr(i,t,e){return new je({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Ve,blending:Ts,depthTest:!1,depthWrite:!1})}function yd(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rx=256,_d=256,Ix=512,Kh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Pl(6/r),16),Rx),a=Math.min(2*o,_d),h=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-h*h/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Nl(o,!1,!1),n.texture.minFilter=xn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Px());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(f.width/a),c.sourceSize.value=a,c.radius.value=o>16?Math.ceil(4*u/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pl(s),_d),Ix);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Px(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},xi={basic:{uniforms:hn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ce(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([Ot.points,Ot.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([Ot.common,Ot.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([Ot.sprite,Ot.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:hn([Ot.common,Ot.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:hn([Ot.lights,Ot.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};xi.physical={uniforms:hn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ll={r:0,b:0,g:0},Lx=new Ee,Hd=new se;Hd.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t,e,n,s,r){let o=new ce(0),a=s===!0?0:1,h,l,u=null,f=0,c=null,p=new WeakMap,x=null;function _(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Ii||m===ns||m===so||m===ro)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=y(b):v=t.get(v)}return v}function y(b){let v=b.background,m=p.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(b,m));let R=b.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==R){let B=v.image;if(!(B&&(v.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new Kh(i)),m.renderTarget=x.fromTexture(v,R,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=R}return m.renderTarget.texture}function d(b){let v=!1,m=_(b);m===null?T(o,a):m&&m.isColor&&(T(m,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,v){let m=_(v);m&&m.isCubeTexture?(l===void 0&&(l=new Oe(new cr(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Rs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hd),l.material.toneMapped=ge.getTransfer(m.colorSpace)!==Se,(u!==m||f!==m.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,c=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(h===void 0&&(h=new Oe(new $r(2,2),new je({name:"BackgroundMaterial",uniforms:Rs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=m,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ge.getTransfer(m.colorSpace)!==Se,m.matrixAutoUpdate===!0&&m.updateMatrix(),h.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=m,f=m.version,c=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function T(b,v){b.getRGB(Ll,kh(i)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,v,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,T(o,a)},render:d,addToRenderList:g,dispose:A}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(W,I,P,k,S){let L=!1,F=f(W,k,P,I);r!==F&&(r=F,l(r.object)),L=p(W,k,P,S),L&&x(W,k,P,S),S!==null&&t.update(S,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,A(W,I,P,k),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function h(){return i.createVertexArray()}function l(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function f(W,I,P,k){let S=k.wireframe===!0,L=n[I.id];L===void 0&&(L={},n[I.id]=L);let F=W.isInstancedMesh===!0?W.id:0,X=L[F];X===void 0&&(X={},L[F]=X);let V=X[P.id];V===void 0&&(V={},X[P.id]=V);let D=V[S];return D===void 0&&(D=c(h()),V[S]=D),D}function c(W){let I=[],P=[],k=[];for(let S=0;S<e;S++)I[S]=0,P[S]=0,k[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:k,object:W,attributes:{},index:null}}function p(W,I,P,k){let S=r.attributes,L=I.attributes,F=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let H=S[V],O=L[V];if(O===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(O=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(O=W.instanceColor)),H===void 0||H.attribute!==O||O&&H.data!==O.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function x(W,I,P,k){let S={},L=I.attributes,F=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let H=L[V];H===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(H=W.instanceColor));let O={};O.attribute=H,H&&H.data&&(O.data=H.data),S[V]=O,F++}r.attributes=S,r.attributesNum=F,r.index=k}function _(){let W=r.newAttributes;for(let I=0,P=W.length;I<P;I++)W[I]=0}function y(W){d(W,0)}function d(W,I){let P=r.newAttributes,k=r.enabledAttributes,S=r.attributeDivisors;P[W]=1,k[W]===0&&(i.enableVertexAttribArray(W),k[W]=1),S[W]!==I&&(i.vertexAttribDivisor(W,I),S[W]=I)}function g(){let W=r.newAttributes,I=r.enabledAttributes;for(let P=0,k=I.length;P<k;P++)I[P]!==W[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function T(W,I,P,k,S,L,F){F===!0?i.vertexAttribIPointer(W,I,P,S,L):i.vertexAttribPointer(W,I,P,k,S,L)}function A(W,I,P,k){_();let S=k.attributes,L=P.getAttributes(),F=I.defaultAttributeValues;for(let X in L){let V=L[X];if(V.location>=0){let D=S[X];if(D===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(D=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(D=W.instanceColor)),D!==void 0){let H=D.normalized,O=D.itemSize,N=t.get(D);if(N===void 0)continue;let M=N.buffer,w=N.type,E=N.bytesPerElement,C=w===i.INT||w===i.UNSIGNED_INT||D.gpuType===ja;if(D.isInterleavedBufferAttribute){let z=D.data,G=z.isInterleavedBuffer===!0?z.stride:z.itemSize,J=D.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)d(V.location+$,z.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<V.locationSize;$++)y(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,M);for(let $=0;$<V.locationSize;$++)T(V.location+$,O/V.locationSize,w,H,G*E,(J+O/V.locationSize*$)*E,C)}else{if(D.isInstancedBufferAttribute){for(let z=0;z<V.locationSize;z++)d(V.location+z,D.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let z=0;z<V.locationSize;z++)y(V.location+z);i.bindBuffer(i.ARRAY_BUFFER,M);for(let z=0;z<V.locationSize;z++)T(V.location+z,O/V.locationSize,w,H,O*E,O/V.locationSize*z*E,C)}}else if(F!==void 0){let H=F[X];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(V.location,H);break;case 3:i.vertexAttrib3fv(V.location,H);break;case 4:i.vertexAttrib4fv(V.location,H);break;default:i.vertexAttrib1fv(V.location,H)}}}}g()}function b(){B();for(let W in n){let I=n[W];for(let P in I){let k=I[P];for(let S in k){let L=k[S];for(let F in L)u(L[F].object),delete L[F];delete k[S]}}delete n[W]}}function v(W){if(n[W.id]===void 0)return;let I=n[W.id];for(let P in I){let k=I[P];for(let S in k){let L=k[S];for(let F in L)u(L[F].object),delete L[F];delete k[S]}}delete n[W.id]}function m(W){for(let I in n){let P=n[I];for(let k in P){let S=P[k];if(S[W.id]===void 0)continue;let L=S[W.id];for(let F in L)u(L[F].object),delete L[F];delete S[W.id]}}}function R(W){for(let I in n){let P=n[I],k=W.isInstancedMesh===!0?W.id:0,S=P[k];if(S!==void 0){for(let L in S){let F=S[L];for(let X in F)u(F[X].object),delete F[X];delete S[L]}delete P[k],Object.keys(P).length===0&&delete n[I]}}}function B(){U(),o=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:U,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:R,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:y,disableUnusedAttributes:g}}function Nx(i,t,e){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),e.update(l,n,u))}function a(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let c=0;for(let p=0;p<u;p++)c+=l[p];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ei&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let R=m===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Dn&&m!==Vn&&!R&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=h(l);u!==l&&(ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:y,maxAttributes:d,maxVertexUniforms:g,maxVaryings:T,maxFragmentUniforms:A,maxSamples:b,samples:v}}function zx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new se,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let p=f.length!==0||c||n!==0||s;return s=c,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=u(f,c,0)},this.setState=function(f,c,p){let x=f.clippingPlanes,_=f.clipIntersection,y=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!y)r?u(null):l();else{let g=r?0:n,T=g*4,A=d.clippingState||null;h.value=A,A=u(x,c,T,p);for(let b=0;b!==T;++b)A[b]=e[b];d.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,c,p,x){let _=f!==null?f.length:0,y=null;if(_!==0){if(y=h.value,x!==!0||y===null){let d=p+_*4,g=c.matrixWorldInverse;a.getNormalMatrix(g),(y===null||y.length<d)&&(y=new Float32Array(d));for(let T=0,A=p;T!==_;++T,A+=4)o.copy(f[T]).applyMatrix4(g,a),o.normal.toArray(y,A),y[A+3]=o.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,y}}var wd=256,Ux=3,Ox=20,Gd=256,Vd=16,kx=3,Hx=new ot,Gx=new ce,Fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Hx}=r,h=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,c=h.autoClearColor,p=h.autoClearDepth,x=h.autoClearStencil,_=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(t.background=h.getClearColor(Gx));let y=new fr(n,s,u);return y.position.copy(a),y.update(h,t),h.autoClear=f,h.autoClearColor=c,h.autoClearDepth=p,h.autoClearStencil=x,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,Pl(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===ns?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),n=Math.log2(t)-Ux;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=Xx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-kx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let h=a>0?Math.log2(e)+.5*Math.log2(6/(Gd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Vx(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function Xx(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vd}},`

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
	`)}function Wx(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Yx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,p=!1){return c==null?null:p?o(c):r(c)}function r(c){if(c&&c.isTexture){let p=c.mapping;if(p===so||p===ro)if(t.has(c)){let x=t.get(c).texture;return a(x,c.mapping)}else{let x=c.image;if(x&&x.height>0){let _=new xo(x.height);return _.fromEquirectangularTexture(i,c),t.set(c,_),c.addEventListener("dispose",l),a(_.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,x=p===so||p===ro,_=p===Ii||p===ns;if(x||_){let y=e.get(c),d=y!==void 0?y.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Fl(i)),y=x?n.fromEquirectangular(c,y):n.fromCubemap(c,y),y.texture.pmremVersion=c.pmremVersion,e.set(c,y),y.texture;if(y!==void 0)return y.texture;{let g=c.image;return x&&g&&g.height>0||_&&g&&h(g)?(n===null&&(n=new Fl(i)),y=x?n.fromEquirectangular(c):n.fromCubemap(c),y.texture.pmremVersion=c.pmremVersion,e.set(c,y),c.addEventListener("dispose",u),y.texture):null}}}return c}function a(c,p){return p===so?c.mapping=Ii:p===ro&&(c.mapping=ns),c}function h(c){let p=0,x=6;for(let _=0;_<x;_++)c[_]!==void 0&&p++;return p===x}function l(c){let p=c.target;p.removeEventListener("dispose",l);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(c){let p=c.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){h(x.target)}function h(x){x.index!==null&&t.remove(x.index);for(let y in x.attributes)t.remove(x.attributes[y]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(x){let _=x.attributes;for(let y in _)t.update(_[y],i.ARRAY_BUFFER)}function f(x){let _=x.index,y=x.attributes.position,d=0;if(y===void 0)return;let g=_!==null?_.count:y.count-1,T=y.count>=65535?jr:Qr,A=new T(Math.ceil(g/3)*6,1),b=A.array;if(_!==null){let m=_.array;d=_.version;for(let R=0,B=0;R<g;R+=3){let U=m[R+0],W=m[R+1],I=m[R+2];b[B++]=U,b[B++]=W,b[B++]=W,b[B++]=I,b[B++]=I,b[B++]=U}}else{d=y.version;for(let m=0,R=0;m<g;m+=3){let B=m+0,U=m+1,W=m+2;b[R++]=B,b[R++]=U,b[R++]=U,b[R++]=W,b[R++]=W,b[R++]=B}}A.version=d;let v=r.get(x);v&&t.remove(v),r.set(x,A)}function c(x){let _=r.get(x);if(_){let y=x.index;y!==null&&_.version<y.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&h(_)}}return{get:l,update:u,getWireframeAttribute:c,dispose:p}}function jx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,c){i.drawElements(n,c,r,f*o),e.update(c,n,1)}function l(f,c,p){p!==0&&(i.drawElementsInstanced(n,c,r,f*o,p),e.update(c,n,p))}function u(f,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,p);let _=0;for(let y=0;y<p;y++)_+=c[y];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u}function Jx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,t,e){let n=new WeakMap,s=new de;function r(o,a,h){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(a);if(c===void 0||c.count!==f){let B=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",B)};c!==void 0&&c.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let A=a.attributes.position.count*T,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let v=new Float32Array(A*b*4*f),m=new Xr(v,A,b,f);m.type=Vn,m.needsUpdate=!0;let R=T*4;for(let U=0;U<f;U++){let W=y[U],I=d[U],P=g[U],k=A*b*4*U;for(let S=0;S<W.count;S++){let L=S*R;p===!0&&(s.fromBufferAttribute(W,S),v[k+L+0]=s.x,v[k+L+1]=s.y,v[k+L+2]=s.z,v[k+L+3]=0),x===!0&&(s.fromBufferAttribute(I,S),v[k+L+4]=s.x,v[k+L+5]=s.y,v[k+L+6]=s.z,v[k+L+7]=0),_===!0&&(s.fromBufferAttribute(P,S),v[k+L+8]=s.x,v[k+L+9]=s.y,v[k+L+10]=s.z,v[k+L+11]=P.itemSize===4?s.w:1)}}c={count:f,texture:m,size:new fe(A,b)},n.set(a,c),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let x=a.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Zx(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,c=t.get(l,f);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return c}function a(){r=new WeakMap}function h(l){let u=l.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var $x={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function tv(i,t,e,n,s,r){let o=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,l=null,u=new yn;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Oe(u,f),p=new hr(-1,1,1,-1,0,1),x=null,_=null,y=!1,d,g=null,T=[],A=!1,b=performance.now();this.setSize=function(v,m){o.setSize(v,m),a!==null&&a.setSize(v,m),h!==null&&h.setSize(v,m);for(let R=0;R<T.length;R++){let B=T[R];B.setSize&&B.setSize(v,m)}},this.setEffects=function(v){T=v,A=T.length>0&&T[0].isRenderPass===!0;let m=o.width,R=o.height;T.length>0&&a===null&&(a=new vn(m,R,{type:ti,depthBuffer:!1,stencilBuffer:!1}),h=new vn(m,R,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&T.some(U=>U.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new $n(m,R),r===!0&&(l.format=mi,l.type=Cs)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let U=0;U<T.length;U++){let W=T[U];W.setSize&&W.setSize(m,R),B&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(l)}},this.begin=function(v,m){if(y||v.toneMapping===pi&&T.length===0)return!1;if(g=m,m!==null){let R=m.width,B=m.height;(o.width!==R||o.height!==B)&&this.setSize(R,B)}return A===!1&&v.setRenderTarget(o),d=v.toneMapping,v.toneMapping=pi,!0},this.hasRenderPass=function(){return A},this.end=function(v){v.toneMapping=d,y=!0;let m=performance.now(),R=(m-b)/1e3;b=m;let B=o,U=a;for(let W=0;W<T.length;W++){let I=T[W];I.enabled!==!1&&(I.render(v,U,B,R),I.needsSwap!==!1&&(B=U,U=U===a?h:a))}if(x!==v.outputColorSpace||_!==v.toneMapping){x=v.outputColorSpace,_=v.toneMapping,f.defines={},ge.getTransfer(x)===Se&&(f.defines.SRGB_TRANSFER="");let W=$x[_];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,v.setRenderTarget(g),v.render(c,p),g=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Xd=new cn,Wd=new $n(1,1),Yd=new Kr(1),qd=new Xr,Qd=new ba,jd=new Jr,Ad=[],bd=[],Sd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Ke(e,n)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Ke(e,n)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),Ke(e,n)}}function lv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Ol(i){return i.version===0&&(i.compareFunction=Fh,i.needsUpdate=!0),i}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(Wd):r=Xd,e.setTexture2D(t||r,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(Yd):r=jd,e.setTextureCube(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function Mv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function _v(i,t){i.uniform1fv(this.addr,t)}function wv(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Av(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tv(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ev(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cv(i,t){i.uniform1iv(this.addr,t)}function Rv(i,t){i.uniform2iv(this.addr,t)}function Iv(i,t){i.uniform3iv(this.addr,t)}function Pv(i,t){i.uniform4iv(this.addr,t)}function Lv(i,t){i.uniform1uiv(this.addr,t)}function Dv(i,t){i.uniform2uiv(this.addr,t)}function Bv(i,t){i.uniform3uiv(this.addr,t)}function Nv(i,t){i.uniform4uiv(this.addr,t)}function Fv(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ol(Wd):o=Xd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zv(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ol(Yd):o=jd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ov(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qd,r[o])}function kv(i){switch(i){case 5126:return _v;case 35664:return wv;case 35665:return Av;case 35666:return bv;case 35674:return Sv;case 35675:return Tv;case 35676:return Ev;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Bv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Ov}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function Hv(i,t,e){let n=i.name,s=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){Cd(e,l===void 0?new Zh(a,i,t):new $h(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new tu(a),Cd(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);Hv(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gv=37297,Vv=0;function Xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new se;function Wv(i){ge._getMatrix(Id,ge.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xv(i.getShaderSource(t),a)}else return r}function Yv(i,t){let e=Wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qv={[xh]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[Mh]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[_h]:"Custom"};function Qv(i,t){let e=qv[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new ot;function jv(){ge.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Kv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function go(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace($v,ty)}function ty(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eu(e)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(ey,ny)}function ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var iy={[io]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function sy(i){return iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ry={[ns]:"ENVMAP_MODE_REFRACTION"};function oy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ry[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ay={[gh]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function ly(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ay[i.combine]||"ENVMAP_BLENDING_NONE"}function cy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=sy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oy(e),f=ly(e),c=Jv(e),p=Kv(r),x=s.createProgram(),_,y,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(go).join(`
`),_.length>0&&(_+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(go).join(`
`),y.length>0&&(y+=`
`)):(_=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),y=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?he.tonemapping_pars_fragment:"",e.toneMapping!==pi?Qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Yv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=eu(o),o=Ld(o,e),o=Dd(o,e),a=eu(a),a=Ld(a,e),a=Dd(a,e),o=Bd(o),a=Bd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let g=d+_+o,T=d+y+a,A=Rd(s,s.VERTEX_SHADER,g),b=Rd(s,s.FRAGMENT_SHADER,T);s.attachShader(x,A),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(U){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(b)||"",k=W.trim(),S=I.trim(),L=P.trim(),F=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,b);else{let V=Pd(s,A,"vertex"),D=Pd(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+V+`
`+D)}else k!==""?ie("WebGLProgram: Program Info Log:",k):(S===""||L==="")&&(X=!1);X&&(U.diagnostics={runnable:F,programLog:k,vertexShader:{log:S,prefix:_},fragmentShader:{log:L,prefix:y}})}s.deleteShader(A),s.deleteShader(b),m=new gr(s,x),R=Zv(s,x)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let R;this.getAttributes=function(){return R===void 0&&v(this),R};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,Gv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var hy=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new iu(t),e.set(t,n)),n}},iu=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(i){return i===is||i===ho||i===uo}function fy(i,t,e,n,s,r){let o=new Wr,a=new nu,h=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return h.add(m),m===0?"uv":`uv${m}`}function x(m,R,B,U,W,I){let P=U.fog,k=W.geometry,S=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?U.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=t.get(m.envMap||S,L),X=c[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&ie("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let D=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=D!==void 0?D.length:0,O=0;k.morphAttributes.position!==void 0&&(O=1),k.morphAttributes.normal!==void 0&&(O=2),k.morphAttributes.color!==void 0&&(O=3);let N,M,w,E;if(X){let Ft=xi[X];N=Ft.vertexShader,M=Ft.fragmentShader}else{N=m.vertexShader,M=m.fragmentShader;let Ft=a.getVertexShaderStage(m),Xt=a.getFragmentShaderStage(m);a.update(m,Ft,Xt),w=Ft.id,E=Xt.id}let C=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),G=W.isInstancedMesh===!0,J=W.isBatchedMesh===!0,$=!!m.map,Q=!!m.matcap,Z=!!F,j=Z&&F.isPMREMTexture===!0,tt=!!m.aoMap,st=!!m.lightMap,at=!!m.bumpMap&&m.wireframe===!1,rt=!!m.normalMap,mt=!!m.displacementMap,ft=!!m.emissiveMap,yt=!!m.metalnessMap,Dt=!!m.roughnessMap,zt=m.anisotropy>0,et=m.clearcoat>0,Rt=m.diffuseRoughness>0,It=m.dispersion>0,Gt=m.retroreflectivity>0,vt=m.iridescence>0,me=m.sheen>0,Qt=m.transmission>0,Ht=zt&&!!m.anisotropyMap,K=et&&!!m.clearcoatMap,Y=et&&!!m.clearcoatNormalMap,lt=et&&!!m.clearcoatRoughnessMap,wt=Rt&&!!m.diffuseRoughnessMap,xt=vt&&!!m.iridescenceMap,Ct=vt&&!!m.iridescenceThicknessMap,Tt=me&&!!m.sheenColorMap,dt=me&&!!m.sheenRoughnessMap,gt=!!m.specularMap,St=!!m.specularColorMap,kt=!!m.specularIntensityMap,nt=Qt&&!!m.transmissionMap,pt=Qt&&!!m.thicknessMap,_t=!!m.gradientMap,At=!!m.alphaMap,Bt=m.alphaTest>0,Nt=!!m.alphaHash,Zt=!!m.extensions,Mt=pi;m.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let oe=j?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,qt={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:N,fragmentShader:M,defines:m.defines,customVertexShaderID:w,customFragmentShaderID:E,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:J,batchingColor:J&&W._colorsTexture!==null,instancing:G,instancingColor:G&&W.instanceColor!==null,instancingMorph:G&&W.morphTexture!==null,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:Q,envMap:Z,envMapMode:Z&&F.mapping,envMapPMREM:j,envMapMaxLod:j?oe.length-1:null,envMapSize:j?oe[0].width:null,aoMap:tt,lightMap:st,bumpMap:at,normalMap:rt,displacementMap:mt,emissiveMap:ft,normalMapObjectSpace:rt&&m.normalMapType===id,normalMapTangentSpace:rt&&m.normalMapType===Dh,packedNormalMap:rt&&m.normalMapType===Dh&&uy(m.normalMap.format),metalnessMap:yt,roughnessMap:Dt,anisotropy:zt,anisotropyMap:Ht,clearcoat:et,clearcoatMap:K,clearcoatNormalMap:Y,clearcoatRoughnessMap:lt,diffuseRoughness:Rt,diffuseRoughnessMap:wt,dispersion:It,retroreflection:Gt,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:Ct,sheen:me,sheenColorMap:Tt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:St,specularIntensityMap:kt,transmission:Qt,transmissionMap:nt,thicknessMap:pt,gradientMap:_t,opaque:m.transparent===!1&&m.blending===pr&&m.alphaToCoverage===!1,alphaMap:At,alphaTest:Bt,alphaHash:Nt,combine:m.combine,mapUv:$&&p(m.map.channel),aoMapUv:tt&&p(m.aoMap.channel),lightMapUv:st&&p(m.lightMap.channel),bumpMapUv:at&&p(m.bumpMap.channel),normalMapUv:rt&&p(m.normalMap.channel),displacementMapUv:mt&&p(m.displacementMap.channel),emissiveMapUv:ft&&p(m.emissiveMap.channel),metalnessMapUv:yt&&p(m.metalnessMap.channel),roughnessMapUv:Dt&&p(m.roughnessMap.channel),anisotropyMapUv:Ht&&p(m.anisotropyMap.channel),clearcoatMapUv:K&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(m.sheenRoughnessMap.channel),specularMapUv:gt&&p(m.specularMap.channel),specularColorMapUv:St&&p(m.specularColorMap.channel),specularIntensityMapUv:kt&&p(m.specularIntensityMap.channel),transmissionMapUv:nt&&p(m.transmissionMap.channel),thicknessMapUv:pt&&p(m.thicknessMap.channel),alphaMapUv:At&&p(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(rt||zt),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!k.attributes.uv&&($||At),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&rt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:O,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&ge.getTransfer(m.map.colorSpace)===Se,decodeVideoTextureEmissive:ft&&m.emissiveMap.isVideoTexture===!0&&ge.getTransfer(m.emissiveMap.colorSpace)===Se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Le,flipSided:m.side===Ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&m.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function _(m){let R=[];if(m.shaderID?R.push(m.shaderID):(R.push(m.customVertexShaderID),R.push(m.customFragmentShaderID)),m.defines!==void 0)for(let B in m.defines)R.push(B),R.push(m.defines[B]);return m.isRawShaderMaterial===!1&&(y(R,m),d(R,m)),R.push(m.customProgramCacheKey),R.join()}function y(m,R){m.push(R.precision),m.push(R.outputColorSpace),m.push(R.envMapMode),m.push(R.envMapPMREM),m.push(R.envMapMaxLod),m.push(R.envMapSize),m.push(R.mapUv),m.push(R.alphaMapUv),m.push(R.lightMapUv),m.push(R.aoMapUv),m.push(R.bumpMapUv),m.push(R.normalMapUv),m.push(R.displacementMapUv),m.push(R.emissiveMapUv),m.push(R.metalnessMapUv),m.push(R.roughnessMapUv),m.push(R.anisotropyMapUv),m.push(R.clearcoatMapUv),m.push(R.clearcoatNormalMapUv),m.push(R.clearcoatRoughnessMapUv),m.push(R.diffuseRoughnessMapUv),m.push(R.iridescenceMapUv),m.push(R.iridescenceThicknessMapUv),m.push(R.sheenColorMapUv),m.push(R.sheenRoughnessMapUv),m.push(R.specularMapUv),m.push(R.specularColorMapUv),m.push(R.specularIntensityMapUv),m.push(R.transmissionMapUv),m.push(R.thicknessMapUv),m.push(R.combine),m.push(R.fogExp2),m.push(R.sizeAttenuation),m.push(R.morphTargetsCount),m.push(R.numSunLights),m.push(R.numDirLights),m.push(R.numPointLights),m.push(R.numSpotLights),m.push(R.numSpotLightMaps),m.push(R.numHemiLights),m.push(R.numRectAreaLights),m.push(R.numSunLightShadows),m.push(R.numDirLightShadows),m.push(R.numPointLightShadows),m.push(R.numSpotLightShadows),m.push(R.numSpotLightShadowsWithMaps),m.push(R.numLightProbeGrids),m.push(R.shadowMapType),m.push(R.toneMapping),m.push(R.numClippingPlanes),m.push(R.numClipIntersection),m.push(R.depthPacking)}function d(m,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function g(m){let R=c[m.type],B;if(R){let U=xi[R];B=gd.clone(U.uniforms)}else B=m.uniforms;return B}function T(m,R){let B=u.get(R);return B!==void 0?++B.usedTimes:(B=new cy(i,R,m,s),l.push(B),u.set(R,B)),B}function A(m){if(--m.usedTimes===0){let R=l.indexOf(m);l[R]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function b(m){a.remove(m)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:g,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:l,dispose:v}}function dy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function a(c,p,x,_,y,d){let g=i[t];return g===void 0?(g={id:c.id,object:c,geometry:p,material:x,materialVariant:o(c),groupOrder:_,renderOrder:c.renderOrder,z:y,group:d},i[t]=g):(g.id=c.id,g.object=c,g.geometry=p,g.material=x,g.materialVariant=o(c),g.groupOrder=_,g.renderOrder=c.renderOrder,g.z=y,g.group=d),t++,g}function h(c,p,x,_,y,d,g){g.reversedDepth===!0&&(y=-y);let T=a(c,p,x,_,y,d);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(c,p,x,_,y,d){let g=a(c,p,x,_,y,d);x.transmission>0?n.unshift(g):x.transparent===!0?s.unshift(g):e.unshift(g)}function u(c,p){e.length>1&&e.sort(c||py),n.length>1&&n.sort(p||Fd),s.length>1&&s.sort(p||Fd)}function f(){for(let c=t,p=i.length;c<p;c++){let x=i[c];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:f,sort:u}}function my(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zd,i.set(n,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new ce};break;case"SpotLight":e={position:new ot,direction:new ot,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function xy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vy=0;function yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function My(i){let t=new gy,e=xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new Ee,o=new Ee;function a(l){let u=0,f=0,c=0,p=0,x=0,_=0,y=0,d=0,g=0,T=0,A=0,b=0,v=0,m=0,R=0,B=0;l.sort(yy);for(let W=0,I=l.length;W<I;W++){let P=l[W],k=P.color,S=P.intensity,L=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*S,f+=k.g*S,c+=k.b*S;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,D=e.get(P);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=D,n.sunShadowMap[x]=F;let H=V.getViewportCount();for(let O=0;O<H;O++)n.sunShadowMatrix[_+O]=V.getMatrix(O),n.sunShadowCascade[_+O]=V._cascadeData[O];_+=H,x++}n.sun[p]=X,p++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,D=e.get(P);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.directionalShadow[y]=D,n.directionalShadowMap[y]=F,n.directionalShadowMatrix[y]=P.shadow.matrix,b++}n.directional[y]=X,y++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(S),X.distance=L,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[g]=X;let V=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,V.updateMatrices(P),P.castShadow&&B++),n.spotLightMatrix[g]=V.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=F,m++}g++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(k).multiplyScalar(S),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=X,T++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let V=P.shadow,D=e.get(P);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,D.shadowCameraNear=V.camera.near,D.shadowCameraFar=V.camera.far,n.pointShadow[d]=D,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=P.shadow.matrix,v++}n.point[d]=X,d++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(S),X.groundColor.copy(P.groundColor).multiplyScalar(S),n.hemi[A]=X,A++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let U=n.hash;(U.sunLength!==p||U.directionalLength!==y||U.pointLength!==d||U.spotLength!==g||U.rectAreaLength!==T||U.hemiLength!==A||U.numSunShadows!==x||U.numDirectionalShadows!==b||U.numPointShadows!==v||U.numSpotShadows!==m||U.numSpotMaps!==R)&&(n.sun.length=p,n.directional.length=y,n.spot.length=g,n.rectArea.length=T,n.point.length=d,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+R-B,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=B,U.sunLength=p,U.directionalLength=y,U.pointLength=d,U.spotLength=g,U.rectAreaLength=T,U.hemiLength=A,U.numSunShadows=x,U.numDirectionalShadows=b,U.numPointShadows=v,U.numSpotShadows=m,U.numSpotMaps=R,n.version=vy++)}function h(l,u){let f=0,c=0,p=0,x=0,_=0,y=0,d=u.matrixWorldInverse;for(let g=0,T=l.length;g<T;g++){let A=l[g];if(A.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(d),f++}else if(A.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),c++}else if(A.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),x++}else if(A.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(A.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(A.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(d),y++}}}return{setup:a,setupView:h,state:n}}function Ud(i){let t=new My(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function h(){t.setup(e),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function l(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a}}function _y(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ud(i),t.set(s,[a])):r>=o.length?(a=new Ud(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`,by=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],Sy=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Od=new Ee,mo=new ot,Jh=new ot;function Ty(i,t,e){let n=new Ss,s=new fe,r=new fe,o=new de,a=new Ra,h=new Ia,l={},u=e.maxTextureSize,f={[es]:Ve,[Ve]:es,[Le]:Le},c=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:wy,fragmentShader:Ay}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let x=new yn;x.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Oe(x,c),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let d=this.type;this.render=function(v,m,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||v.length===0)return;this.type===Of&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let B=i.getRenderTarget(),U=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=d!==this.type;P&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(S=>S.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,S=v.length;k<S;k++){let L=v[k],F=L.shadow;if(F===void 0){ie("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===dr){if(L.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vn(s.x,s.y,{format:is,type:ti,minFilter:xn,magFilter:xn,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new $n(s.x,s.y,Vn),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=ui,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe}else L.isPointLight?(F.map=new xo(s.x),F.map.depthTexture=new Kr(s.x,Bn)):(F.map=new vn(s.x,s.y),F.map.depthTexture=new $n(s.x,s.y,Bn)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=ui,this.type===io?(F.map.depthTexture.compareFunction=V?Nh:Bh,F.map.depthTexture.minFilter=xn,F.map.depthTexture.magFilter=xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let D=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,R);let H=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:R.layers;for(let O=0;O<D;O++){let N=F.getCamera(O);if(L.isPointLight){let M=F.camera,w=F.matrix,E=L.distance||M.far;E!==M.far&&(M.far=E,M.updateProjectionMatrix()),mo.setFromMatrixPosition(L.matrixWorld),M.position.copy(mo),Jh.copy(M.position),Jh.add(by[O]),M.up.copy(Sy[O]),M.lookAt(Jh),M.updateMatrixWorld(),w.makeTranslation(-mo.x,-mo.y,-mo.z),Od.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Od,M.coordinateSystem,M.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,O),i.clear();else{O===0&&(i.setRenderTarget(F.map),i.clear());let M=F.getViewport(O);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),I.viewport(o)}n=F.getFrustum(O),A(m,R,N,L,H,this.type)}F.isPointLightShadow!==!0&&this.type===dr&&g(F,R),F.needsUpdate=!1}d=this.type,y.needsUpdate=!1,i.setRenderTarget(B,U,W)};function g(v,m){let R=t.update(_);c.defines.VSM_SAMPLES!==v.blurSamples&&(c.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new vn(s.x,s.y,{format:is,type:ti}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),c.uniforms.shadow_pass.value=v.map.depthTexture,c.uniforms.resolution.value.set(v.map.width,v.map.height),c.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,R,c,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,R,p,_,null)}function T(v,m,R,B){let U=null,W=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(W!==void 0)U=W;else if(U=R.isPointLight===!0?h:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=U.uuid,P=m.uuid,k=l[I];k===void 0&&(k={},l[I]=k);let S=k[P];S===void 0&&(S=U.clone(),k[P]=S,m.addEventListener("dispose",b)),U=S}if(U.visible=m.visible,U.wireframe=m.wireframe,B===dr?U.side=m.shadowSide!==null?m.shadowSide:m.side:U.side=m.shadowSide!==null?m.shadowSide:f[m.side],U.alphaMap=m.alphaMap,U.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,U.map=m.map,U.clipShadows=m.clipShadows,U.clippingPlanes=m.clippingPlanes,U.clipIntersection=m.clipIntersection,U.displacementMap=m.displacementMap,U.displacementScale=m.displacementScale,U.displacementBias=m.displacementBias,U.wireframeLinewidth=m.wireframeLinewidth,U.linewidth=m.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let I=i.properties.get(U);I.light=R}return U}function A(v,m,R,B,U,W){if(v.visible===!1)return;if(v.layers.test(U)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&W===dr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let k=t.update(v),S=v.material;if(Array.isArray(S)){let L=k.groups;for(let F=0,X=L.length;F<X;F++){let V=L[F],D=S[V.materialIndex];if(D&&D.visible){let H=T(v,D,B,W);v.onBeforeShadow(i,v,m,R,k,H,V),i.renderBufferDirect(R,null,k,H,v,V),v.onAfterShadow(i,v,m,R,k,H,V)}}}else if(S.visible){let L=T(v,S,B,W);v.onBeforeShadow(i,v,m,R,k,L,null),i.renderBufferDirect(R,null,k,L,v,null),v.onAfterShadow(i,v,m,R,k,L,null)}}let P=v.children;for(let k=0,S=P.length;k<S;k++)A(P[k],m,R,B,U,W)}function b(v){v.target.removeEventListener("dispose",b);for(let R in l){let B=l[R],U=v.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function Ey(i,t){function e(){let nt=!1,pt=new de,_t=null,At=new de(0,0,0,0);return{setMask:function(Bt){_t!==Bt&&!nt&&(i.colorMask(Bt,Bt,Bt,Bt),_t=Bt)},setLocked:function(Bt){nt=Bt},setClear:function(Bt,Nt,Zt,Mt,oe){oe===!0&&(Bt*=Mt,Nt*=Mt,Zt*=Mt),pt.set(Bt,Nt,Zt,Mt),At.equals(pt)===!1&&(i.clearColor(Bt,Nt,Zt,Mt),At.copy(pt))},reset:function(){nt=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let nt=!1,pt=!1,_t=null,At=null,Bt=null;return{setReversed:function(Nt){if(pt!==Nt){let Zt=t.get("EXT_clip_control");Nt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let Mt=Bt;Bt=null,this.setClear(Mt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?z(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Nt){_t!==Nt&&!nt&&(i.depthMask(Nt),_t=Nt)},setFunc:function(Nt){if(pt&&(Nt=pd[Nt]),At!==Nt){switch(Nt){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case sr:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Nt}},setLocked:function(Nt){nt=Nt},setClear:function(Nt){Bt!==Nt&&(Bt=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){nt=!1,_t=null,At=null,Bt=null,pt=!1}}}function s(){let nt=!1,pt=null,_t=null,At=null,Bt=null,Nt=null,Zt=null,Mt=null,oe=null;return{setTest:function(qt){nt||(qt?z(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(qt){pt!==qt&&!nt&&(i.stencilMask(qt),pt=qt)},setFunc:function(qt,Ft,Xt){(_t!==qt||At!==Ft||Bt!==Xt)&&(i.stencilFunc(qt,Ft,Xt),_t=qt,At=Ft,Bt=Xt)},setOp:function(qt,Ft,Xt){(Nt!==qt||Zt!==Ft||Mt!==Xt)&&(i.stencilOp(qt,Ft,Xt),Nt=qt,Zt=Ft,Mt=Xt)},setLocked:function(qt){nt=qt},setClear:function(qt){oe!==qt&&(i.clearStencil(qt),oe=qt)},reset:function(){nt=!1,pt=null,_t=null,At=null,Bt=null,Nt=null,Zt=null,Mt=null,oe=null}}}let r=new e,o=new n,a=new s,h={},l=new WeakMap,u={},f={},c={},p=new WeakMap,x=[],_=null,y=!1,d=null,g=null,T=null,A=null,b=null,v=null,m=null,R=new ce(0,0,0),B=0,U=!1,W=null,I=null,P=null,k=null,S=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=X>=2);let D=null,H={},O=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),M=new de().fromArray(O),w=new de().fromArray(N);function E(nt,pt,_t,At){let Bt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(nt,Nt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<_t;Zt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(pt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Nt}let C={};C[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),C[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),C[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(ir),rt(!1),mt(hh),z(i.CULL_FACE),st(Ts);function z(nt){u[nt]!==!0&&(i.enable(nt),u[nt]=!0)}function G(nt){u[nt]!==!1&&(i.disable(nt),u[nt]=!1)}function J(nt,pt){return nt===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===pt&&c[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),c[i.DRAW_FRAMEBUFFER]=pt,c[i.READ_FRAMEBUFFER]=pt,!0):c[nt]===pt?!1:(i.bindFramebuffer(nt,pt),c[nt]=pt,!0)}function $(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),c[nt]||null}function Q(nt,pt){let _t=x,At=!1;if(nt){_t=p.get(pt),_t===void 0&&(_t=[],p.set(pt,_t));let Bt=nt.textures;if(_t.length!==Bt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Zt=Bt.length;Nt<Zt;Nt++)_t[Nt]=i.COLOR_ATTACHMENT0+Nt;_t.length=Bt.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function Z(nt){return _!==nt?(i.useProgram(nt),_=nt,!0):!1}let j={[Es]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};j[Gf]=i.MIN,j[Vf]=i.MAX;let tt={[Xa]:i.ZERO,[Wa]:i.ONE,[Xf]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Ya]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[qa]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function st(nt,pt,_t,At,Bt,Nt,Zt,Mt,oe,qt){if(nt===Ts){y===!0&&(G(i.BLEND),y=!1);return}if(y===!1&&(z(i.BLEND),y=!0),nt!==Va){if(nt!==d||qt!==U){if((g!==Es||b!==Es)&&(i.blendEquation(i.FUNC_ADD),g=Es,b=Es),qt)switch(nt){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",nt);break}else switch(nt){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",nt);break}T=null,A=null,v=null,m=null,R.set(0,0,0),B=0,d=nt,U=qt}return}Bt=Bt||pt,Nt=Nt||_t,Zt=Zt||At,(pt!==g||Bt!==b)&&(i.blendEquationSeparate(j[pt],j[Bt]),g=pt,b=Bt),(_t!==T||At!==A||Nt!==v||Zt!==m)&&(i.blendFuncSeparate(tt[_t],tt[At],tt[Nt],tt[Zt]),T=_t,A=At,v=Nt,m=Zt),(Mt.equals(R)===!1||oe!==B)&&(i.blendColor(Mt.r,Mt.g,Mt.b,oe),R.copy(Mt),B=oe),d=nt,U=!1}function at(nt,pt){nt.side===Le?G(i.CULL_FACE):z(i.CULL_FACE);let _t=nt.side===Ve;pt&&(_t=!_t),rt(_t),nt.blending===pr&&nt.transparent===!1?st(Ts):st(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let At=nt.stencilWrite;a.setTest(At),At&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),yt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(nt){W!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),W=nt)}function mt(nt){nt!==zf?(z(i.CULL_FACE),nt!==I&&(nt===hh?i.cullFace(i.BACK):nt===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),I=nt}function ft(nt){nt!==P&&(F&&i.lineWidth(nt),P=nt)}function yt(nt,pt,_t){nt?(z(i.POLYGON_OFFSET_FILL),(k!==pt||S!==_t)&&(k=pt,S=_t,o.getReversed()&&(pt=-pt,_t=-_t),i.polygonOffset(pt,_t))):G(i.POLYGON_OFFSET_FILL)}function Dt(nt){nt?z(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function zt(nt){nt===void 0&&(nt=i.TEXTURE0+L-1),D!==nt&&(i.activeTexture(nt),D=nt)}function et(nt,pt,_t){_t===void 0&&(D===null?_t=i.TEXTURE0+L-1:_t=D);let At=H[_t];At===void 0&&(At={type:void 0,texture:void 0},H[_t]=At),(At.type!==nt||At.texture!==pt)&&(D!==_t&&(i.activeTexture(_t),D=_t),i.bindTexture(nt,pt||C[nt]),At.type=nt,At.texture=pt)}function Rt(){let nt=H[D];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function vt(){try{i.texSubImage2D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function me(){try{i.texSubImage3D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function K(){try{i.texStorage2D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function Y(){try{i.texStorage3D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function lt(){try{i.texImage2D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function wt(){try{i.texImage3D(...arguments)}catch(nt){$t("WebGLState:",nt)}}function xt(nt){return f[nt]!==void 0?f[nt]:i.getParameter(nt)}function Ct(nt,pt){f[nt]!==pt&&(i.pixelStorei(nt,pt),f[nt]=pt)}function Tt(nt){M.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function dt(nt){w.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),w.copy(nt))}function gt(nt,pt){let _t=l.get(pt);_t===void 0&&(_t=new WeakMap,l.set(pt,_t));let At=_t.get(nt);At===void 0&&(At=i.getUniformBlockIndex(pt,nt.name),i.uniformBlockBinding(pt,At,At),_t.set(nt,At))}function St(nt,pt,_t){let Bt=l.get(pt).get(nt);h[Bt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,_t),h[Bt]=_t)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},D=null,H={},c={},h={},p=new WeakMap,x=[],_=null,y=!1,d=null,g=null,T=null,A=null,b=null,v=null,m=null,R=new ce(0,0,0),B=0,U=!1,W=null,I=null,P=null,k=null,S=null,M.set(0,0,i.canvas.width,i.canvas.height),w.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:G,bindFramebuffer:J,getBoundFramebuffer:$,drawBuffers:Q,useProgram:Z,setBlending:st,setMaterial:at,setFlipSided:rt,setCullFace:mt,setLineWidth:ft,setPolygonOffset:yt,setScissorTest:Dt,activeTexture:zt,bindTexture:et,unbindTexture:Rt,compressedTexImage2D:It,compressedTexImage3D:Gt,texImage2D:lt,texImage3D:wt,pixelStorei:Ct,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:St,texStorage2D:K,texStorage3D:Y,texSubImage2D:vt,texSubImage3D:me,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Ht,scissor:Tt,viewport:dt,reset:kt}}function Cy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap,f=new Set,c,p=new WeakMap,x=new Set,_=new FinalizationRegistry(K=>x.delete(K)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(K,Y){return y?new OffscreenCanvas(K,Y):Vr("canvas")}function g(K,Y,lt){let wt=1,xt=Ht(K);if((xt.width>lt||xt.height>lt)&&(wt=lt/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&K instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&K instanceof ImageBitmap||typeof VideoFrame<"u"&&K instanceof VideoFrame){let Ct=Math.floor(wt*xt.width),Tt=Math.floor(wt*xt.height);c===void 0&&(c=d(Ct,Tt));let dt=Y?d(Ct,Tt):c;return dt.width=Ct,dt.height=Tt,dt.getContext("2d").drawImage(K,0,0,Ct,Tt),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Ct+"x"+Tt+")."),dt}else return"data"in K&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),K;return K}function T(K){return K.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:K.generateMipmaps}function A(K){i.generateMipmap(K)}function b(K){return K.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:K.isWebGL3DRenderTarget?i.TEXTURE_3D:K.isWebGLArrayRenderTarget||K.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(K,Y,lt,wt,xt,Ct=!1){if(K!==null){if(i[K]!==void 0)return i[K];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+K+"'")}let Tt;wt&&(Tt=t.get("EXT_texture_norm16"),Tt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=Y;if(Y===i.RED&&(lt===i.FLOAT&&(dt=i.R32F),lt===i.HALF_FLOAT&&(dt=i.R16F),lt===i.UNSIGNED_BYTE&&(dt=i.R8),lt===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.R16_EXT),lt===i.SHORT&&Tt&&(dt=Tt.R16_SNORM_EXT)),Y===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(dt=i.R8UI),lt===i.UNSIGNED_SHORT&&(dt=i.R16UI),lt===i.UNSIGNED_INT&&(dt=i.R32UI),lt===i.BYTE&&(dt=i.R8I),lt===i.SHORT&&(dt=i.R16I),lt===i.INT&&(dt=i.R32I)),Y===i.RG&&(lt===i.FLOAT&&(dt=i.RG32F),lt===i.HALF_FLOAT&&(dt=i.RG16F),lt===i.UNSIGNED_BYTE&&(dt=i.RG8),lt===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RG16_EXT),lt===i.SHORT&&Tt&&(dt=Tt.RG16_SNORM_EXT)),Y===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(dt=i.RG8UI),lt===i.UNSIGNED_SHORT&&(dt=i.RG16UI),lt===i.UNSIGNED_INT&&(dt=i.RG32UI),lt===i.BYTE&&(dt=i.RG8I),lt===i.SHORT&&(dt=i.RG16I),lt===i.INT&&(dt=i.RG32I)),Y===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),lt===i.UNSIGNED_INT&&(dt=i.RGB32UI),lt===i.BYTE&&(dt=i.RGB8I),lt===i.SHORT&&(dt=i.RGB16I),lt===i.INT&&(dt=i.RGB32I)),Y===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),lt===i.UNSIGNED_INT&&(dt=i.RGBA32UI),lt===i.BYTE&&(dt=i.RGBA8I),lt===i.SHORT&&(dt=i.RGBA16I),lt===i.INT&&(dt=i.RGBA32I)),Y===i.RGB&&(lt===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RGB16_EXT),lt===i.SHORT&&Tt&&(dt=Tt.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),Y===i.RGBA){let gt=Ct?Hr:ge.getTransfer(xt);lt===i.FLOAT&&(dt=i.RGBA32F),lt===i.HALF_FLOAT&&(dt=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(dt=gt===Se?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RGBA16_EXT),lt===i.SHORT&&Tt&&(dt=Tt.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function m(K,Y){let lt;return K?Y===null||Y===Bn||Y===Cs?lt=i.DEPTH24_STENCIL8:Y===Vn?lt=i.DEPTH32F_STENCIL8:Y===mr&&(lt=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Y===null||Y===Bn||Y===Cs?lt=i.DEPTH_COMPONENT24:Y===Vn?lt=i.DEPTH_COMPONENT32F:Y===mr&&(lt=i.DEPTH_COMPONENT16),lt}function R(K,Y){return T(K)===!0||K.isFramebufferTexture&&K.minFilter!==Fe&&K.minFilter!==xn?Math.log2(Math.max(Y.width,Y.height))+1:K.mipmaps.length>0?K.mipmaps.length:K.isCompressedTexture&&Array.isArray(K.image)?Y.mipmaps.length:1}function B(K){let Y=new WeakRef(K);n.get(K).__ref=Y,x.add(Y),_.register(K,Y,Y)}function U(K){let Y=n.get(K).__ref;Y!==void 0&&(x.delete(Y),_.unregister(Y))}function W(K){P(K.target)}function I(K){k(K.target)}function P(K){K.removeEventListener("dispose",W),U(K),L(K),K.isVideoTexture&&u.delete(K),K.isHTMLTexture&&f.delete(K)}function k(K){K.removeEventListener("dispose",I),U(K),X(K)}function S(){for(let K of x){let Y=K.deref();Y!==void 0&&(Y.isRenderTarget===!0?k(Y):P(Y))}x.clear(),f.clear()}function L(K){let Y=n.get(K);if(Y.__webglInit===void 0)return;let lt=K.source,wt=p.get(lt);if(wt){let xt=wt[Y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&F(K),Object.keys(wt).length===0&&p.delete(lt)}n.remove(K)}function F(K){let Y=n.get(K);i.deleteTexture(Y.__webglTexture);let lt=K.source,wt=p.get(lt);delete wt[Y.__cacheKey],o.memory.textures--}function X(K){let Y=n.get(K);Y.__depthDisposeCallback&&Y.__depthDisposeCallback();let lt=K.depthTexture;if(lt&&lt.renderTarget===K&&P(lt),K.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(Y.__webglFramebuffer[xt]))for(let Ct=0;Ct<Y.__webglFramebuffer[xt].length;Ct++)i.deleteFramebuffer(Y.__webglFramebuffer[xt][Ct]);else i.deleteFramebuffer(Y.__webglFramebuffer[xt]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[xt])}else{if(Array.isArray(Y.__webglFramebuffer))for(let xt=0;xt<Y.__webglFramebuffer.length;xt++)i.deleteFramebuffer(Y.__webglFramebuffer[xt]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let xt=0;xt<Y.__webglColorRenderbuffer.length;xt++)Y.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[xt]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let wt=K.textures;for(let xt=0,Ct=wt.length;xt<Ct;xt++){let Tt=n.get(wt[xt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(wt[xt])}n.remove(K)}let V=0;function D(){V=0}function H(){return V}function O(K){V=K}function N(){let K=V;return K>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(K+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,K}function M(K){let Y=[];return Y.push(K.wrapS),Y.push(K.wrapT),Y.push(K.wrapR||0),Y.push(K.magFilter),Y.push(K.minFilter),Y.push(K.anisotropy),Y.push(K.internalFormat),Y.push(K.format),Y.push(K.type),Y.push(K.generateMipmaps),Y.push(K.mipmapsAutoUpdate),Y.push(K.premultiplyAlpha),Y.push(K.flipY),Y.push(K.unpackAlignment),Y.push(K.colorSpace),Y.join()}function w(K,Y){let lt=n.get(K);if(K.isVideoTexture&&me(K),K.isRenderTargetTexture===!1&&K.isExternalTexture!==!0&&K.version>0&&lt.__version!==K.version){let wt=K.image;if(wt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{st(lt,K,Y);return}}else K.isExternalTexture&&(lt.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+Y)}function E(K,Y){let lt=n.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&lt.__version!==K.version){st(lt,K,Y);return}else K.isExternalTexture&&(lt.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+Y)}function C(K,Y){let lt=n.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&lt.__version!==K.version){st(lt,K,Y);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+Y)}function z(K,Y){let lt=n.get(K);if(K.version>0&&lt.__version!==K.version){at(lt,K,Y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+Y)}let G={[va]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},J={[Fe]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ed]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},$={[rd]:i.NEVER,[Fh]:i.ALWAYS,[od]:i.LESS,[Bh]:i.LEQUAL,[ad]:i.EQUAL,[Nh]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Q(K,Y){let lt=Y.magFilter,wt=Y.minFilter;if(Y.type===Vn&&Y.format!==ui&&Y.format!==mi&&t.has("OES_texture_float_linear")===!1&&((lt!==Fe||wt!==Fe&&wt!==Qa)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=Fe,wt=wt!==Fe&&wt!==xn&&Y.mipmaps.length>0?Qa:Fe),i.texParameteri(K,i.TEXTURE_WRAP_S,G[Y.wrapS]),i.texParameteri(K,i.TEXTURE_WRAP_T,G[Y.wrapT]),(K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY)&&i.texParameteri(K,i.TEXTURE_WRAP_R,G[Y.wrapR]),i.texParameteri(K,i.TEXTURE_MAG_FILTER,J[lt]),i.texParameteri(K,i.TEXTURE_MIN_FILTER,J[wt]),Y.compareFunction&&(i.texParameteri(K,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(K,i.TEXTURE_COMPARE_FUNC,$[Y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Y.magFilter===Fe||Y.minFilter!==Sh&&Y.minFilter!==Pi||Y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(Y.anisotropy>1||n.get(Y).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(K,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Y.anisotropy,s.getMaxAnisotropy())),n.get(Y).__currentAnisotropy=Y.anisotropy}}}function Z(K,Y){let lt=!1;K.__webglInit===void 0&&(K.__webglInit=!0,Y.addEventListener("dispose",W),B(Y));let wt=Y.source,xt=p.get(wt);xt===void 0&&(xt={},p.set(wt,xt));let Ct=M(Y);if(Ct!==K.__cacheKey){xt[Ct]===void 0&&(xt[Ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),xt[Ct].usedTimes++;let Tt=xt[K.__cacheKey];Tt!==void 0&&(xt[K.__cacheKey].usedTimes--,Tt.usedTimes===0&&F(Y)),K.__cacheKey=Ct,K.__webglTexture=xt[Ct].texture}return lt}function j(K,Y,lt){return Math.floor(Math.floor(K/lt)/Y)}function tt(K,Y,lt,wt){let Ct=K.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,lt,wt,Y.data);else{Ct.sort((kt,nt)=>kt.start-nt.start);let Tt=0;for(let kt=1;kt<Ct.length;kt++){let nt=Ct[Tt],pt=Ct[kt],_t=nt.start+nt.count,At=j(pt.start,Y.width,4),Bt=j(nt.start,Y.width,4);pt.start<=_t+1&&At===Bt&&j(pt.start+pt.count-1,Y.width,4)===At?nt.count=Math.max(nt.count,pt.start+pt.count-nt.start):(++Tt,Ct[Tt]=pt)}Ct.length=Tt+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,Y.width);for(let kt=0,nt=Ct.length;kt<nt;kt++){let pt=Ct[kt],_t=Math.floor(pt.start/4),At=Math.ceil(pt.count/4),Bt=_t%Y.width,Nt=Math.floor(_t/Y.width),Zt=At,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Nt,Zt,Mt,lt,wt,Y.data)}K.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function st(K,Y,lt){let wt=i.TEXTURE_2D;(Y.isDataArrayTexture||Y.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),Y.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=Z(K,Y),Ct=Y.source;e.bindTexture(wt,K.__webglTexture,i.TEXTURE0+lt);let Tt=n.get(Ct);if(Ct.version!==Tt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&Y.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),oe=Y.colorSpace===ni?null:ge.getPrimaries(Y.colorSpace),qt=Y.colorSpace===ni||Mt===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment);let gt=g(Y.image,!1,s.maxTextureSize);gt=Qt(Y,gt);let St=r.convert(Y.format,Y.colorSpace),kt=r.convert(Y.type),nt=v(Y.internalFormat,St,kt,Y.normalized,Y.colorSpace,Y.isVideoTexture);Q(wt,Y);let pt,_t=Y.mipmaps,At=Y.isVideoTexture!==!0,Bt=Tt.__version===void 0||xt===!0,Nt=Ct.dataReady,Zt=R(Y,gt);if(Y.isDepthTexture)nt=m(Y.format===mi,Y.type),Bt&&(At?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,St,kt,null));else if(Y.isDataTexture)if(_t.length>0){At&&Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,nt,_t[0].width,_t[0].height);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],At?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,St,kt,pt.data);Y.generateMipmaps=!1}else At?(Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,nt,gt.width,gt.height),Nt&&tt(Y,gt,St,kt)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,St,kt,gt.data);else if(Y.isCompressedTexture)if(Y.isCompressedArrayTexture){At&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,nt,_t[0].width,_t[0].height,gt.depth);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)if(pt=_t[Mt],Y.format!==ei)if(St!==null)if(At){if(Nt)if(Y.layerUpdates.size>0){let qt=Vh(pt.width,pt.height,Y.format,Y.type);for(let Ft of Y.layerUpdates){let Xt=pt.data.subarray(Ft*qt/pt.data.BYTES_PER_ELEMENT,(Ft+1)*qt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ft,pt.width,pt.height,1,St,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,gt.depth,St,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,gt.depth,0,pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,gt.depth,St,kt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,gt.depth,0,St,kt,pt.data);Y.layerUpdates.size>0&&Y.clearLayerUpdates()}else{At&&Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,nt,_t[0].width,_t[0].height);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],Y.format!==ei?St!==null?At?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,St,kt,pt.data)}else if(Y.isDataArrayTexture)if(At){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,nt,gt.width,gt.height,gt.depth),Nt)if(Y.layerUpdates.size>0){let Mt=Vh(gt.width,gt.height,Y.format,Y.type);for(let oe of Y.layerUpdates){let qt=gt.data.subarray(oe*Mt/gt.data.BYTES_PER_ELEMENT,(oe+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,gt.width,gt.height,1,St,kt,qt)}Y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,St,kt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,St,kt,gt.data);else if(Y.isData3DTexture)At?(Bt&&e.texStorage3D(i.TEXTURE_3D,Zt,nt,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,St,kt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,St,kt,gt.data);else if(Y.isFramebufferTexture){if(Bt)if(At)e.texStorage2D(i.TEXTURE_2D,Zt,nt,gt.width,gt.height);else{let Mt=gt.width,oe=gt.height;for(let qt=0;qt<Zt;qt++)e.texImage2D(i.TEXTURE_2D,qt,nt,Mt,oe,0,St,kt,null),Mt>>=1,oe>>=1}}else if(Y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(Y),Mt.onpaint=Xt=>{let ye=Xt.changedElements;for(let _n of f)ye.includes(_n.image)&&(_n.needsUpdate=!0)},Mt.requestPaint();return}let oe;try{oe=Mt.getElementImageDefaultSize(gt)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;Mt.requestPaint();return}let qt=Math.ceil(oe.width),Ft=Math.ceil(oe.height);if(qt===0||Ft===0)return;(Bt||K.__width!==qt||K.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),K.__width=qt,K.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:qt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Bt){let Mt=Ht(_t[0]);e.texStorage2D(i.TEXTURE_2D,Zt,nt,Mt.width,Mt.height)}for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],At?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,St,kt,pt):e.texImage2D(i.TEXTURE_2D,Mt,nt,St,kt,pt);Y.generateMipmaps=!1}else if(At){if(Bt){let Mt=Ht(gt);e.texStorage2D(i.TEXTURE_2D,Zt,nt,Mt.width,Mt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,kt,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,St,kt,gt);T(Y)&&Y.mipmapsAutoUpdate===!0&&A(wt),Tt.__version=Ct.version,Y.onUpdate&&Y.onUpdate(Y)}K.__version=Y.version}function at(K,Y,lt){if(Y.image.length!==6)return;let wt=Z(K,Y),xt=Y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+lt);let Ct=n.get(xt);if(xt.version!==Ct.__version||wt===!0){e.activeTexture(i.TEXTURE0+lt);let Tt=ge.getPrimaries(ge.workingColorSpace),dt=Y.colorSpace===ni?null:ge.getPrimaries(Y.colorSpace),gt=Y.colorSpace===ni||Tt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let St=Y.isCompressedTexture||Y.image[0].isCompressedTexture,kt=Y.image[0]&&Y.image[0].isDataTexture,nt=[];for(let Ft=0;Ft<6;Ft++)!St&&!kt?nt[Ft]=g(Y.image[Ft],!0,s.maxCubemapSize):nt[Ft]=kt?Y.image[Ft].image:Y.image[Ft],nt[Ft]=Qt(Y,nt[Ft]);let pt=nt[0],_t=r.convert(Y.format,Y.colorSpace),At=r.convert(Y.type),Bt=v(Y.internalFormat,_t,At,Y.normalized,Y.colorSpace),Nt=Y.isVideoTexture!==!0,Zt=Ct.__version===void 0||wt===!0,Mt=xt.dataReady,oe=R(Y,pt);Q(i.TEXTURE_CUBE_MAP,Y);let qt;if(Y.isDepthTexture){if(Bt=m(Y.format===mi,Y.type),Zt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,pt.width,pt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,pt.width,pt.height,0,_t,At,null)}else if(St){Nt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Bt,pt.width,pt.height);for(let Ft=0;Ft<6;Ft++){qt=nt[Ft].mipmaps;for(let Xt=0;Xt<qt.length;Xt++){let ye=qt[Xt];Y.format!==ei?_t!==null?Nt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt,0,0,ye.width,ye.height,_t,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt,Bt,ye.width,ye.height,0,ye.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt,0,0,ye.width,ye.height,_t,At,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt,Bt,ye.width,ye.height,0,_t,At,ye.data)}}}else{if(qt=Y.mipmaps,Nt&&Zt){qt.length>0&&oe++;let Ft=Ht(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Bt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(kt){Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,nt[Ft].width,nt[Ft].height,_t,At,nt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,nt[Ft].width,nt[Ft].height,0,_t,At,nt[Ft].data);for(let Xt=0;Xt<qt.length;Xt++){let _n=qt[Xt].image[Ft].image;Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt+1,0,0,_n.width,_n.height,_t,At,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt+1,Bt,_n.width,_n.height,0,_t,At,_n.data)}}else{Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,_t,At,nt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,_t,At,nt[Ft]);for(let Xt=0;Xt<qt.length;Xt++){let ye=qt[Xt];Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt+1,0,0,_t,At,ye.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt+1,Bt,_t,At,ye.image[Ft])}}}T(Y)&&Y.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ct.__version=xt.version,Y.onUpdate&&Y.onUpdate(Y)}K.__version=Y.version}function rt(K,Y,lt,wt,xt,Ct){let Tt=r.convert(lt.format,lt.colorSpace),dt=r.convert(lt.type),gt=v(lt.internalFormat,Tt,dt,lt.normalized,lt.colorSpace),St=n.get(Y),kt=n.get(lt);if(kt.__renderTarget=Y,!St.__hasExternalTextures){let nt=Math.max(1,Y.width>>Ct),pt=Math.max(1,Y.height>>Ct);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Ct,gt,nt,pt,Y.depth,0,Tt,dt,null):e.texImage2D(xt,Ct,gt,nt,pt,0,Tt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,K),vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,0,Gt(Y)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(K,Y,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,K),Y.depthBuffer){let wt=Y.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Ct=m(Y.stencilBuffer,xt),Tt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),Ct,Y.width,Y.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),Ct,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,K)}else{let wt=Y.textures;for(let xt=0;xt<wt.length;xt++){let Ct=wt[xt],Tt=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),gt=v(Ct.internalFormat,Tt,dt,Ct.normalized,Ct.colorSpace);vt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,Y.width,Y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(K,Y,lt){let wt=Y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,K),!(Y.depthTexture&&Y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(Y.depthTexture);xt.__renderTarget=Y;let Ct=wt?Y.depthTexture.image[0]:Y.depthTexture.image;(!xt.__webglTexture||Ct.width!==Y.width||Ct.height!==Y.height)&&(Ct.width=Y.width,Ct.height=Y.height,Y.depthTexture.needsUpdate=!0),wt?z(Y.depthTexture,0):w(Y.depthTexture,0);let Tt=xt.__webglTexture,dt=Gt(Y),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,St=Y.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(Y.depthTexture.format===ui)vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,Tt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,Tt,0);else if(Y.depthTexture.format===mi)vt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,Tt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(K){let Y=n.get(K),lt=K.isWebGLCubeRenderTarget===!0;if(Y.__boundDepthTexture!==K.depthTexture){let wt=K.depthTexture;if(Y.__depthDisposeCallback&&Y.__depthDisposeCallback(),wt){let xt=()=>{delete Y.__boundDepthTexture,delete Y.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),Y.__depthDisposeCallback=xt}Y.__boundDepthTexture=wt}if(K.depthTexture&&!Y.__autoAllocateDepthBuffer)if(lt)for(let wt=0;wt<6;wt++)ft(Y.__webglFramebuffer[wt],K,wt);else K.texture.mipmaps.length>0?ft(Y.__webglFramebuffer[0],K,0):ft(Y.__webglFramebuffer,K,0);else if(lt){Y.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[wt]),Y.__webglDepthbuffer[wt]===void 0)Y.__webglDepthbuffer[wt]=i.createRenderbuffer(),mt(Y.__webglDepthbuffer[wt],K,!1);else{let xt=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=Y.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Ct)}}else if(K.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),Y.__webglDepthbuffer===void 0)Y.__webglDepthbuffer=i.createRenderbuffer(),mt(Y.__webglDepthbuffer,K,!1);else{let xt=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=Y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(K,Y,lt){let wt=n.get(K);Y!==void 0&&rt(wt.__webglFramebuffer,K,K.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&yt(K)}function zt(K){let Y=K.texture,lt=n.get(K),wt=n.get(Y);K.addEventListener("dispose",I),B(K);let xt=K.textures,Ct=K.isWebGLCubeRenderTarget===!0,Tt=xt.length>1;if(Tt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=Y.version,o.memory.textures++),Ct){lt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(Y.mipmaps.length>0){lt.__webglFramebuffer[dt]=[];for(let gt=0;gt<Y.mipmaps.length;gt++)lt.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else lt.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(Y.mipmaps.length>0){lt.__webglFramebuffer=[];for(let dt=0;dt<Y.mipmaps.length;dt++)lt.__webglFramebuffer[dt]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let dt=0,gt=xt.length;dt<gt;dt++){let St=n.get(xt[dt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(K.samples>0&&vt(K)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let gt=xt[dt];lt.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let St=r.convert(gt.format,gt.colorSpace),kt=r.convert(gt.type),nt=v(gt.internalFormat,St,kt,gt.normalized,gt.colorSpace,K.isXRRenderTarget===!0),pt=Gt(K);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,K.width,K.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),K.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(lt.__webglDepthRenderbuffer,K,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,Y);for(let dt=0;dt<6;dt++)if(Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)rt(lt.__webglFramebuffer[dt][gt],K,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else rt(lt.__webglFramebuffer[dt],K,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(Y)?A(i.TEXTURE_CUBE_MAP):Y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let dt=0,gt=xt.length;dt<gt;dt++){let St=xt[dt],kt=n.get(St),nt=i.TEXTURE_2D;(K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(nt=K.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,kt.__webglTexture),Q(nt,St),rt(lt.__webglFramebuffer,K,St,i.COLOR_ATTACHMENT0+dt,nt,0),T(St)&&A(nt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(dt=K.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),Q(dt,Y),Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)rt(lt.__webglFramebuffer[gt],K,Y,i.COLOR_ATTACHMENT0,dt,gt);else rt(lt.__webglFramebuffer,K,Y,i.COLOR_ATTACHMENT0,dt,0);T(Y)?A(dt):Y.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}K.depthBuffer&&yt(K)}function et(K){let Y=K.textures;for(let lt=0,wt=Y.length;lt<wt;lt++){let xt=Y[lt];if(T(xt)&&xt.mipmapsAutoUpdate===!0){let Ct=b(K),Tt=n.get(xt).__webglTexture;e.bindTexture(Ct,Tt),A(Ct),e.unbindTexture()}}}let Rt=[];function It(K){if(K.samples>0){if(vt(K)===!1){let Y=K.textures,lt=K.width,wt=K.height,xt=i.COLOR_BUFFER_BIT,Ct=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(K),dt=Y.length>1;if(dt)for(let St=0;St<Y.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),K.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<Y.length;St++){if(K.resolveDepthBuffer&&(K.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),K.stencilBuffer&&K.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let kt=n.get(Y[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,lt,wt,0,0,lt,wt,xt,i.NEAREST),h===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+St),K.depthBuffer&&K.storeMultisampledDepthBuffer===!1&&Rt.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<Y.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let kt=n.get(Y[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(K.depthBuffer&&K.storeMultisampledDepthBuffer===!1&&h){let Y=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Y])}}}function Gt(K){return Math.min(s.maxSamples,K.samples)}function vt(K){let Y=n.get(K);return K.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Y.__useRenderToTexture!==!1}function me(K){let Y=o.render.frame;u.get(K)!==Y&&(u.set(K,Y),K.update())}function Qt(K,Y){let lt=K.colorSpace,wt=K.format,xt=K.type;return K.isCompressedTexture===!0||K.isVideoTexture===!0||lt!==ji&&lt!==ni&&(ge.getTransfer(lt)===Se?(wt!==ei||xt!==Dn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",lt)),Y}function Ht(K){return typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement?(l.width=K.naturalWidth||K.width,l.height=K.naturalHeight||K.height):typeof VideoFrame<"u"&&K instanceof VideoFrame?(l.width=K.displayWidth,l.height=K.displayHeight):(l.width=K.width,l.height=K.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.getTextureUnits=H,this.setTextureUnits=O,this.setTexture2D=w,this.setTexture2DArray=E,this.setTexture3D=C,this.setTextureCube=z,this.rebindTextures=Dt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=vt,this.dispose=S}function Ry(i,t){function e(n,s=ni){let r,o=ge.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Eh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===ei)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===is)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===ho||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===Ml||n===_l||n===wl||n===Al||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===Tl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===uo||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new $r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,u=null,f=null,c=null,p=null,x=null,_=typeof XRWebGLBinding<"u",y=new su,d={},g=e.getContextAttributes(),T=null,A=null,b=[],v=[],m=new fe,R=null,B=null,U=new mn;U.viewport=new de;let W=new mn;W.viewport=new de;let I=[U,W],P=new Ha,k=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let w=b[M];return w===void 0&&(w=new ar,b[M]=w),w.getTargetRaySpace()},this.getControllerGrip=function(M){let w=b[M];return w===void 0&&(w=new ar,b[M]=w),w.getGripSpace()},this.getHand=function(M){let w=b[M];return w===void 0&&(w=new ar,b[M]=w),w.getHandSpace()};function L(M){let w=v.indexOf(M.inputSource);if(w===-1)return;let E=b[w];E!==void 0&&(E.update(M.inputSource,M.frame,l||o),E.dispatchEvent({type:M.type,data:M.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let M=0;M<b.length;M++){let w=v[M];w!==null&&(v[M]=null,b[M].disconnect(w))}k=null,S=null,y.reset();for(let M in d)delete d[M];if(t.setRenderTarget(T),p=null,c=null,f=null,s=null,A=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(m.width,m.height,!1),B!==null){let M=B.camera;M.fov=B.fov,M.zoom=B.zoom,M.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(M){l=M},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let E=null,C=null,z=null;g.depth&&(z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,E=g.stencil?mi:ui,C=g.stencil?Cs:Bn);let G={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(G),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),A=new vn(c.textureWidth,c.textureHeight,{format:ei,type:Dn,depthTexture:new $n(c.textureWidth,c.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,E),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let E={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,E),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new vn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(M){for(let w=0;w<M.removed.length;w++){let E=M.removed[w],C=v.indexOf(E);C>=0&&(v[C]=null,b[C].disconnect(E))}for(let w=0;w<M.added.length;w++){let E=M.added[w],C=v.indexOf(E);if(C===-1){for(let G=0;G<b.length;G++)if(G>=v.length){v.push(E),C=G;break}else if(v[G]===null){v[G]=E,C=G;break}if(C===-1)break}let z=b[C];z&&z.connect(E)}}function V(M,w){w===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(w.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let w=M.near,E=M.far;y.texture!==null&&(y.depthNear>0&&(w=y.depthNear),y.depthFar>0&&(E=y.depthFar)),P.near=W.near=U.near=w,P.far=W.far=U.far=E,(k!==P.near||S!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,S=P.far),P.layers.mask=M.layers.mask|6,U.layers.mask=P.layers.mask&-5,W.layers.mask=P.layers.mask&-3;let C=M.parent,z=P.cameras;V(P,C);for(let G=0;G<z.length;G++)V(z[G],C);P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&M.isPerspectiveCamera&&(B={camera:M,fov:M.fov,zoom:M.zoom}),D(M,P,C)};function D(M,w,E){E===null?M.matrix.copy(w.matrixWorld):(M.matrix.copy(E.matrixWorld),M.matrix.invert(),M.matrix.multiply(w.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(w.projectionMatrix),M.projectionMatrixInverse.copy(w.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=_a*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&p===null))return h},this.setFoveation=function(M){h=M,c!==null&&(c.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(P)},this.getCameraTexture=function(M){return d[M]};let H=null;function O(M,w){if(u=w.getViewerPose(l||o),x=w,u!==null){let E=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let C=!1;E.length!==P.cameras.length&&(P.cameras.length=0,C=!0);for(let $=0;$<E.length;$++){let Q=E[$],Z=null;if(p!==null)Z=p.getViewport(Q);else{let tt=f.getViewSubImage(c,Q);Z=tt.viewport,$===0&&(t.setRenderTargetTextures(A,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(A))}let j=I[$];j===void 0&&(j=new mn,j.layers.enable($),j.viewport=new de,I[$]=j),j.matrix.fromArray(Q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Z.x,Z.y,Z.width,Z.height),$===0&&(P.matrix.copy(j.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),C===!0&&P.cameras.push(j)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let $=f.getDepthInformation(E[0]);$&&$.isValid&&$.texture&&y.init($,s.renderState)}if(z&&z.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let $=0;$<E.length;$++){let Q=E[$].camera;if(Q){let Z=d[Q];Z||(Z=new Zr,d[Q]=Z);let j=f.getCameraImage(Q);Z.sourceTexture=j}}}}for(let E=0;E<b.length;E++){let C=v[E],z=b[E];C!==null&&z!==void 0&&z.update(C,w,l||o)}H&&H(M,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),x=null}let N=new kd;N.setAnimationLoop(O),this.setAnimationLoop=function(M){H=M},this.dispose=function(){}}},Ly=new Ee,Jd=new se;Jd.set(-1,0,0,0,1,0,0,0,1);function Dy(i,t){function e(y,d){y.matrixAutoUpdate===!0&&y.updateMatrix(),d.value.copy(y.matrix)}function n(y,d){d.color.getRGB(y.fogColor.value,kh(i)),d.isFog?(y.fogNear.value=d.near,y.fogFar.value=d.far):d.isFogExp2&&(y.fogDensity.value=d.density)}function s(y,d,g,T,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(y,d):d.isMeshLambertMaterial?(r(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(y,d),f(y,d)):d.isMeshPhongMaterial?(r(y,d),u(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(y,d),c(y,d),d.isMeshPhysicalMaterial&&p(y,d,A)):d.isMeshMatcapMaterial?(r(y,d),x(y,d)):d.isMeshDepthMaterial?r(y,d):d.isMeshDistanceMaterial?(r(y,d),_(y,d)):d.isMeshNormalMaterial?r(y,d):d.isLineBasicMaterial?(o(y,d),d.isLineDashedMaterial&&a(y,d)):d.isPointsMaterial?h(y,d,g,T):d.isSpriteMaterial?l(y,d):d.isShadowMaterial?(y.color.value.copy(d.color),y.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(y,d){y.opacity.value=d.opacity,d.color&&y.diffuse.value.copy(d.color),d.emissive&&y.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.bumpMap&&(y.bumpMap.value=d.bumpMap,e(d.bumpMap,y.bumpMapTransform),y.bumpScale.value=d.bumpScale,d.side===Ve&&(y.bumpScale.value*=-1)),d.normalMap&&(y.normalMap.value=d.normalMap,e(d.normalMap,y.normalMapTransform),y.normalScale.value.copy(d.normalScale),d.side===Ve&&y.normalScale.value.negate()),d.displacementMap&&(y.displacementMap.value=d.displacementMap,e(d.displacementMap,y.displacementMapTransform),y.displacementScale.value=d.displacementScale,y.displacementBias.value=d.displacementBias),d.emissiveMap&&(y.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,y.emissiveMapTransform)),d.specularMap&&(y.specularMap.value=d.specularMap,e(d.specularMap,y.specularMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest);let g=t.get(d),T=g.envMap,A=g.envMapRotation;T&&(y.envMap.value=T,y.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(A)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Jd),y.reflectivity.value=d.reflectivity,y.ior.value=d.ior,y.refractionRatio.value=d.refractionRatio),d.lightMap&&(y.lightMap.value=d.lightMap,y.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,y.lightMapTransform)),d.aoMap&&(y.aoMap.value=d.aoMap,y.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,y.aoMapTransform))}function o(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform))}function a(y,d){y.dashSize.value=d.dashSize,y.totalSize.value=d.dashSize+d.gapSize,y.scale.value=d.scale}function h(y,d,g,T){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.size.value=d.size*g,y.scale.value=T*.5,d.map&&(y.map.value=d.map,e(d.map,y.uvTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function l(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.rotation.value=d.rotation,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function u(y,d){y.specular.value.copy(d.specular),y.shininess.value=Math.max(d.shininess,1e-4)}function f(y,d){d.gradientMap&&(y.gradientMap.value=d.gradientMap)}function c(y,d){y.metalness.value=d.metalness,d.metalnessMap&&(y.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,y.metalnessMapTransform)),y.roughness.value=d.roughness,d.roughnessMap&&(y.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,y.roughnessMapTransform)),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)}function p(y,d,g){y.ior.value=d.ior,d.diffuseRoughness>0&&(y.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),d.sheen>0&&(y.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),y.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(y.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,y.sheenColorMapTransform)),d.sheenRoughnessMap&&(y.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,y.sheenRoughnessMapTransform))),d.clearcoat>0&&(y.clearcoat.value=d.clearcoat,y.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(y.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,y.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(y.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&y.clearcoatNormalScale.value.negate())),d.dispersion>0&&(y.dispersion.value=d.dispersion),d.retroreflectivity>0&&(y.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(y.iridescence.value=d.iridescence,y.iridescenceIOR.value=d.iridescenceIOR,y.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(y.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,y.iridescenceMapTransform)),d.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),d.transmission>0&&(y.transmission.value=d.transmission,y.transmissionSamplerMap.value=g.texture,y.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(y.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,y.transmissionMapTransform)),y.thickness.value=d.thickness,d.thicknessMap&&(y.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=d.attenuationDistance,y.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(y.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(y.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=d.specularIntensity,y.specularColor.value.copy(d.specularColor),d.specularColorMap&&(y.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,y.specularColorMapTransform)),d.specularIntensityMap&&(y.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,d){d.matcap&&(y.matcap.value=d.matcap)}function _(y,d){let g=t.get(d).light;y.referencePosition.value.setFromMatrixPosition(g.matrixWorld),y.nearDistance.value=g.shadow.camera.near,y.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,t,e,n){let s={},r={};function o(g,T){let A=T.program;n.uniformBlockBinding(g,A,s[g.id])}function a(g,T){let A=s[g.id];A===void 0&&(x(g),A=h(g),s[g.id]=A,g.addEventListener("dispose",y));let b=T.program;n.updateUBOMapping(g,b);let v=t.render.frame;r[g.id]!==v&&(l(g),r[g.id]=v)}function h(g){let T=i.createBuffer(),A=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(g){let T=s[g.id],A=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,m=A.length;v<m;v++){let R=A[v];if(Array.isArray(R))for(let B=0,U=R.length;B<U;B++)u(R[B],v,B,b);else u(R,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,T,A,b){if(c(g,T,A,b)===!0){let v=g.__offset,m=g.value;if(Array.isArray(m)){let R=0;for(let B=0;B<m.length;B++){let U=m[B],W=_(U,!0);f(U,g.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,g.__data)}}function f(g,T,A){typeof g=="number"||typeof g=="boolean"?T[A]=g:g.isMatrix3?(T[A]=g.elements[0],T[A+1]=g.elements[1],T[A+2]=g.elements[2],T[A+3]=0,T[A+4]=g.elements[3],T[A+5]=g.elements[4],T[A+6]=g.elements[5],T[A+7]=0,T[A+8]=g.elements[6],T[A+9]=g.elements[7],T[A+10]=g.elements[8],T[A+11]=0):ArrayBuffer.isView(g)?T.set(g.subarray(0,T.length-A),A):g.toArray(T,A)}function c(g,T,A,b){let v=g.value,m=T+"_"+A;if(Array.isArray(v)){b[m]===void 0&&(b[m]=[]);let R=b[m],B=!1;for(let U=0;U<v.length;U++)p(v[U],R,U)===!0&&(B=!0);return B}return p(v,b,m)}function p(g,T,A){if(T[A]===void 0)return typeof g=="number"||typeof g=="boolean"?T[A]=g:ArrayBuffer.isView(g)?T[A]=g.slice():T[A]=g.clone(),!0;{let b=T[A];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return T[A]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(b.equals(g)===!1)return b.copy(g),!0}}return!1}function x(g){let T=g.uniforms,A=0,b=16;for(let m=0,R=T.length;m<R;m++){let B=Array.isArray(T[m])?T[m]:[T[m]];for(let U=0,W=B.length;U<W;U++){let I=B[U],P=Array.isArray(I.value)?I.value:[I.value],k=Array.isArray(T[m])||Array.isArray(I.value),S=A;for(let F=0,X=P.length;F<X;F++){let V=P[F],D=_(V,k),H=A%b,O=H%D.boundary,N=H+O;A+=O,N!==0&&b-N<D.storage&&(A+=b-N),F===0&&(S=A),A+=D.storage}let L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((A-S)/Float32Array.BYTES_PER_ELEMENT),I.__offset=S}}let v=A%b;return v>0&&(A+=b-v),g.__size=A,g.__cache={},this}function _(g,T){let A={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(A.boundary=4,A.storage=4):g.isVector2?(A.boundary=8,A.storage=8):g.isVector3||g.isColor?(A.boundary=16,A.storage=12):g.isVector4?(A.boundary=16,A.storage=16):g.isMatrix3?(A.boundary=16,A.storage=48):g.isMatrix4?(A.boundary=16,A.storage=64):g.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(A.boundary=16,A.storage=g.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",g),T===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function y(g){let T=g.target;T.removeEventListener("dispose",y),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:d}}var Ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Fy(){return gi===null&&(gi=new lr(Ny,16,16,is,ti),gi.name="DFG_LUT",gi.minFilter=xn,gi.magFilter=xn,gi.wrapS=ci,gi.wrapT=ci,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var zl=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Dn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=p,y=new Set([tl,$a,Za]),d=new Set([Dn,Bn,mr,Cs,Ja,Ka]),g=new Uint32Array(4),T=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,m=[],R=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,W=!1,I=null,P=null,k=null,S=null;this._outputColorSpace=en;let L=0,F=0,X=null,V=-1,D=null,H=new de,O=new de,N=null,M=new ce(0),w=0,E=e.width,C=e.height,z=1,G=null,J=null,$=new de(0,0,E,C),Q=new de(0,0,E,C),Z=!1,j=new Ss,tt=new Ea,st=!1,at=!1,rt=new Ee,mt=new ot,ft=new de,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function zt(){return X===null?z:1}let et=n;function Rt(q,it){return e.getContext(q,it)}let It,Gt,vt,me,Qt,Ht,K,Y,lt,wt,xt,Ct,Tt,dt,gt,St,kt,nt,pt,_t,At,Bt,Nt;try{let q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),et===null){let it="webgl2";if(et=Rt(it,q),et===null)throw Rt(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(q){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),$t("WebGLRenderer: "+q.message),q}function Zt(){It=new qx(et),It.init(),At=new Ry(et,It),Gt=new Fx(et,It,t,At),vt=new Ey(et,It),Gt.reversedDepthBuffer&&c&&vt.buffers.depth.setReversed(!0),P=et.createFramebuffer(),k=et.createFramebuffer(),S=et.createFramebuffer(),me=new Jx(et),Qt=new dy,Ht=new Cy(et,It,vt,Qt,Gt,At,me),K=new Yx(U),Y=new jm(et),Bt=new Bx(et,Y),lt=new Qx(et,Y,me,Bt),wt=new Zx(et,lt,Y,Bt,me),nt=new Kx(et,Gt,Ht),gt=new zx(Qt),xt=new fy(U,K,It,Gt,Bt,gt),Ct=new Dy(U,Qt),Tt=new my,dt=new _y(It),kt=new Dx(U,K,vt,wt,x,h),St=new Ty(U,wt,Gt),Nt=new By(et,me,Gt,vt),pt=new Nx(et,It,me),_t=new jx(et,It,me),me.programs=xt.programs,U.capabilities=Gt,U.extensions=It,U.properties=Qt,U.renderLists=Tt,U.shadowMap=St,U.state=vt,U.info=me}_!==Dn&&(B=new tv(_,e.width,e.height,a,s,r));let Mt=new ru(U,et);this.xr=Mt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let q=It.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=It.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(q){q===void 0||q===z||(z=q,this.setSize(E,C,!1))},this.getSize=function(q){return q.set(E,C)},this.setSize=function(q,it,ut=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}E=q,C=it,e.width=Math.floor(q*z),e.height=Math.floor(it*z),ut===!0&&(e.style.width=q+"px",e.style.height=it+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,q,it)},this.getDrawingBufferSize=function(q){return q.set(E*z,C*z).floor()},this.setDrawingBufferSize=function(q,it,ut){E=q,C=it,z=ut,e.width=Math.floor(q*ut),e.height=Math.floor(it*ut),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,q,it)},this.setEffects=function(q){if(_===Dn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(q){for(let it=0;it<q.length;it++)if(q[it].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(q||[])},this.getCurrentViewport=function(q){return q.copy(H)},this.getViewport=function(q){return q.copy($)},this.setViewport=function(q,it,ut,ct){q.isVector4?$.set(q.x,q.y,q.z,q.w):$.set(q,it,ut,ct),vt.viewport(H.copy($).multiplyScalar(zt()).round())},this.getScissor=function(q){return q.copy(Q)},this.setScissor=function(q,it,ut,ct){q.isVector4?Q.set(q.x,q.y,q.z,q.w):Q.set(q,it,ut,ct),vt.scissor(O.copy(Q).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(q){vt.setScissorTest(Z=q)},this.setOpaqueSort=function(q){G=q},this.setTransparentSort=function(q){J=q},this.getClearColor=function(q){return q.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(q=!0,it=!0,ut=!0){let ct=0;if(q){let ht=!1;if(X!==null){let Pt=X.texture.format;ht=y.has(Pt)}if(ht){let Pt=X.texture.type,Vt=d.has(Pt),Lt=kt.getClearColor(),Ut=kt.getClearAlpha(),jt=Lt.r,Kt=Lt.g,ae=Lt.b;Vt?(g[0]=jt,g[1]=Kt,g[2]=ae,g[3]=Ut,et.clearBufferuiv(et.COLOR,0,g)):(T[0]=jt,T[1]=Kt,T[2]=ae,T[3]=Ut,et.clearBufferiv(et.COLOR,0,T))}else ct|=et.COLOR_BUFFER_BIT}it&&(ct|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ct|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&et.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(q){q.setRenderer(this),I=q},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),B!==null&&B.dispose(),kt.dispose(),Tt.dispose(),dt.dispose(),Ht.dispose(),Qt.dispose(),K.dispose(),wt.dispose(),lt.dispose(),Bt.dispose(),Nt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Us),Mt.removeEventListener("sessionend",Os),Ye.stop()};function oe(q){q.preventDefault(),Uh("WebGLRenderer: Context Lost."),W=!0}function qt(){Uh("WebGLRenderer: Context Restored."),W=!1;let q=me.autoReset,it=St.enabled,ut=St.autoUpdate,ct=St.needsUpdate,ht=St.type;Zt(),me.autoReset=q,St.enabled=it,St.autoUpdate=ut,St.needsUpdate=ct,St.type=ht}function Ft(q){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function Xt(q){let it=q.target;it.removeEventListener("dispose",Xt),ye(it)}function ye(q){_n(q),Qt.remove(q)}function _n(q){let it=Qt.get(q).programs;it!==void 0&&(it.forEach(function(ut){xt.releaseProgram(ut)}),(q.isShaderMaterial||q.isNodeMaterial)&&xt.releaseShaderCache(q))}this.renderBufferDirect=function(q,it,ut,ct,ht,Pt){it===null&&(it=yt);let Vt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Lt=Nr(q,it,ut,ct,ht);vt.setMaterial(ct,Vt);let Ut=ut.index,jt=1;if(ct.wireframe===!0){if(Ut=lt.getWireframeAttribute(ut),Ut===void 0)return;jt=2}let Kt=ut.drawRange,ae=ut.attributes.position,Wt=Kt.start*jt,le=(Kt.start+Kt.count)*jt;Pt!==null&&(Wt=Math.max(Wt,Pt.start*jt),le=Math.min(le,(Pt.start+Pt.count)*jt)),Ut!==null?(Wt=Math.max(Wt,0),le=Math.min(le,Ut.count)):ae!=null&&(Wt=Math.max(Wt,0),le=Math.min(le,ae.count));let Be=le-Wt;if(Be<0||Be===1/0)return;Bt.setup(ht,ct,Lt,ut,Ut);let be,Re=pt;if(Ut!==null&&(be=Y.get(Ut),Re=_t,Re.setIndex(be)),ht.isMesh)ct.wireframe===!0?(vt.setLineWidth(ct.wireframeLinewidth*zt()),Re.setMode(et.LINES)):Re.setMode(et.TRIANGLES);else if(ht.isLine){let rn=ct.linewidth;rn===void 0&&(rn=1),vt.setLineWidth(rn*zt()),ht.isLineSegments?Re.setMode(et.LINES):ht.isLineLoop?Re.setMode(et.LINE_LOOP):Re.setMode(et.LINE_STRIP)}else ht.isPoints?Re.setMode(et.POINTS):ht.isSprite&&Re.setMode(et.TRIANGLES);if(ht.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Re.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let rn=ht._multiDrawStarts,Yt=ht._multiDrawCounts,pn=ht._multiDrawCount,Ae=Ut?Y.get(Ut).bytesPerElement:1,xs=Qt.get(ct).currentProgram.getUniforms();for(let on=0;on<pn;on++)xs.setValue(et,"_gl_DrawID",on),Re.render(rn[on]/Ae,Yt[on])}else if(ht.isInstancedMesh)Re.renderInstances(Wt,Be,ht.count);else if(ut.isInstancedBufferGeometry){let rn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Yt=Math.min(ut.instanceCount,rn);Re.renderInstances(Wt,Be,Yt)}else Re.render(Wt,Be)};function we(q,it,ut,ct){I!==null&&q.isNodeMaterial&&I.setObject(ct,q),st===!0&&gt.setState(q,ut,!1),q.transparent===!0&&q.side===Le&&q.forceSinglePass===!1?(q.side=Ve,q.needsUpdate=!0,gs(q,it,ct),q.side=es,q.needsUpdate=!0,gs(q,it,ct),q.side=Le):gs(q,it,ct)}this.compile=function(q,it,ut=null){ut===null&&(ut=q),I!==null&&I.renderStart(q,it,ut),v=dt.get(ut),v.init(it),R.push(v),ut.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),q!==ut&&q.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),at=this.localClippingEnabled,st=gt.init(this.clippingPlanes,at),st===!0&&gt.setGlobalState(this.clippingPlanes,it),I!==null&&St.render(v.state.shadowsArray,ut,it);let ct=new Set;return q.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Pt=ht.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let Lt=Pt[Vt];we(Lt,ut,it,ht),ct.add(Lt)}else we(Pt,ut,it,ht),ct.add(Pt)}),v=R.pop(),I!==null&&I.renderEnd(),ct},this.compileAsync=function(q,it,ut=null){let ct=this.compile(q,it,ut);return new Promise(ht=>{function Pt(){if(ct.forEach(function(Vt){let Ut=Qt.get(Vt).currentProgram;(Ut===void 0||Ut.isReady())&&ct.delete(Vt)}),ct.size===0){ht(q);return}setTimeout(Pt,10)}It.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let ps=null;function zs(q){ps&&ps(q)}function Us(){Ye.stop()}function Os(){Ye.start()}let Ye=new kd;Ye.setAnimationLoop(zs),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(q){ps=q,Mt.setAnimationLoop(q),q===null?Ye.stop():Ye.start()},Mt.addEventListener("sessionstart",Us),Mt.addEventListener("sessionend",Os),this.render=function(q,it){if(it!==void 0&&it.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;I!==null&&I.renderStart(q,it);let ut=Mt.enabled===!0&&Mt.isPresenting===!0,ct=B!==null&&(X===null||ut)&&B.begin(U,X);if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(it),it=Mt.getCamera()),q.isScene===!0&&q.onBeforeRender(U,q,it,X),v=dt.get(q,R.length),v.init(it),v.state.textureUnits=Ht.getTextureUnits(),R.push(v),rt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?tt.setFromArrayCamera(it):j.setFromProjectionMatrix(rt,Gn,it.reversedDepth),at=this.localClippingEnabled,st=gt.init(this.clippingPlanes,at),b=Tt.get(q,m.length),b.init(),m.push(b),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Vt=U.xr.getDepthSensingMesh();Vt!==null&&En(Vt,it,-1/0,U.sortObjects)}En(q,it,0,U.sortObjects),b.finish(),I!==null&&I.updateLights(v.state.lightsArray),U.sortObjects===!0&&b.sort(G,J),Dt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Dt&&kt.addToRenderList(b,q),this.info.autoReset===!0&&this.info.reset(),st===!0&&gt.beginShadows();let ht=v.state.shadowsArray;if(St.render(ht,q,it),st===!0&&gt.endShadows(),(ct&&B.hasRenderPass())===!1){let Vt=b.opaque,Lt=b.transmissive;if(v.setupLights(),it.isArrayCamera){let Ut=it.cameras;if(Lt.length>0)for(let jt=0,Kt=Ut.length;jt<Kt;jt++){let ae=Ut[jt];ks(Vt,Lt,q,ae)}Dt&&kt.render(q);for(let jt=0,Kt=Ut.length;jt<Kt;jt++){let ae=Ut[jt];Cn(b,q,ae,ae.viewport)}}else Lt.length>0&&ks(Vt,Lt,q,it),Dt&&kt.render(q),Cn(b,q,it)}X!==null&&F===0&&(Ht.updateMultisampleRenderTarget(X),Ht.updateRenderTargetMipmap(X)),ct&&B.end(U),q.isScene===!0&&q.onAfterRender(U,q,it),Bt.resetDefaultState(),V=-1,D=null,R.pop(),R.length>0?(v=R[R.length-1],Ht.setTextureUnits(v.state.textureUnits),st===!0&&gt.setGlobalState(U.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,I!==null&&I.renderEnd()};function En(q,it,ut,ct){if(q.visible===!1)return;if(q.layers.test(it.layers)){if(q.isGroup)ut=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(it);else if(q.isLight)v.pushLight(q),q.castShadow&&v.pushShadow(q);else if(q.isSprite){let Vt=it.isArrayCamera?tt:j;if(!q.frustumCulled||q.intersectsFrustum(Vt)){ct&&ft.setFromMatrixPosition(q.matrixWorld).applyMatrix4(rt);let Lt=wt.update(q),Ut=q.material;Ut.visible&&b.push(q,Lt,Ut,ut,ft.z,null,it)}}else if(q.isMesh||q.isLine||q.isPoints){let Vt=it.isArrayCamera?tt:j;if(!q.frustumCulled||q.intersectsFrustum(Vt)){let Lt=wt.update(q),Ut=q.material;if(ct&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),ft.copy(q.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ft.copy(Lt.boundingSphere.center)),ft.applyMatrix4(q.matrixWorld).applyMatrix4(rt)),Array.isArray(Ut)){let jt=Lt.groups;for(let Kt=0,ae=jt.length;Kt<ae;Kt++){let Wt=jt[Kt],le=Ut[Wt.materialIndex];le&&le.visible&&b.push(q,Lt,le,ut,ft.z,Wt,it)}}else Ut.visible&&b.push(q,Lt,Ut,ut,ft.z,null,it)}}}let Pt=q.children;for(let Vt=0,Lt=Pt.length;Vt<Lt;Vt++)En(Pt[Vt],it,ut,ct)}function Cn(q,it,ut,ct){let{opaque:ht,transmissive:Pt,transparent:Vt}=q;v.setupLightsView(ut),st===!0&&gt.setGlobalState(U.clippingPlanes,ut),ct&&vt.viewport(H.copy(ct)),ht.length>0&&Vi(ht,it,ut),Pt.length>0&&Vi(Pt,it,ut),Vt.length>0&&Vi(Vt,it,ut),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ks(q,it,ut,ct){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ct.id]===void 0){let Wt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ct.id]=new vn(1,1,{generateMipmaps:!0,type:Wt?ti:Dn,minFilter:Pi,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Pt=v.state.transmissionRenderTarget[ct.id],Vt=ct.viewport||H;Pt.setSize(Vt.z*U.transmissionResolutionScale,Vt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),jt=U.getActiveMipmapLevel();U.setRenderTarget(Pt),U.getClearColor(M),w=U.getClearAlpha(),w<1&&U.setClearColor(16777215,.5),U.clear(),Dt&&kt.render(ut);let Kt=U.toneMapping;U.toneMapping=pi;let ae=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),v.setupLightsView(ct),st===!0&&gt.setGlobalState(U.clippingPlanes,ct),Vi(q,ut,ct),Ht.updateMultisampleRenderTarget(Pt),Ht.updateRenderTargetMipmap(Pt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let le=0,Be=it.length;le<Be;le++){let be=it[le],{object:Re,geometry:rn,material:Yt,group:pn}=be;if(Yt.side===Le&&Re.layers.test(ct.layers)){let Ae=Yt.side;Yt.side=Ve,Yt.needsUpdate=!0,Un(Re,ut,ct,rn,Yt,pn),Yt.side=Ae,Yt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ht.updateMultisampleRenderTarget(Pt),Ht.updateRenderTargetMipmap(Pt))}U.setRenderTarget(Lt,Ut,jt),U.setClearColor(M,w),ae!==void 0&&(ct.viewport=ae),U.toneMapping=Kt}function Vi(q,it,ut){let ct=it.isScene===!0?it.overrideMaterial:null;for(let ht=0,Pt=q.length;ht<Pt;ht++){let Vt=q[ht],{object:Lt,geometry:Ut,group:jt}=Vt,Kt=Vt.material;Kt.allowOverride===!0&&ct!==null&&(Kt=ct),Lt.layers.test(ut.layers)&&Un(Lt,it,ut,Ut,Kt,jt)}}function Un(q,it,ut,ct,ht,Pt){I!==null&&ht.isNodeMaterial&&I.setObject(q,ht),q.onBeforeRender(U,it,ut,ct,ht,Pt),q.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),ht.onBeforeRender(U,it,ut,ct,q,Pt),ht.transparent===!0&&ht.side===Le&&ht.forceSinglePass===!1?(ht.side=Ve,ht.needsUpdate=!0,U.renderBufferDirect(ut,it,ct,ht,q,Pt),ht.side=es,ht.needsUpdate=!0,U.renderBufferDirect(ut,it,ct,ht,q,Pt),ht.side=Le):U.renderBufferDirect(ut,it,ct,ht,q,Pt),q.onAfterRender(U,it,ut,ct,ht,Pt)}function ms(q){let it=0;for(let ut of q)ut.texture!==null&&it++;return it}function gs(q,it,ut){it.isScene!==!0&&(it=yt);let ct=Qt.get(q),ht=v.state.lights,Pt=v.state.shadowsArray,Vt=ht.state.version,Lt=xt.getParameters(q,ht.state,Pt,it,ut,v.state.lightProbeGridArray),Ut=xt.getProgramCacheKey(Lt),jt=ct.programs;ct.environment=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?it.environment:null,ct.fog=it.fog;let Kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap;ct.envMap=K.get(q.envMap||ct.environment,Kt),ct.envMapRotation=ct.environment!==null&&q.envMap===null?it.environmentRotation:q.envMapRotation,jt===void 0&&(q.addEventListener("dispose",Xt),jt=new Map,ct.programs=jt,ct.programVariants=new Map);let ae=jt.get(Ut);if(ae!==void 0){if(ct.currentProgram===ae&&ct.lightsStateVersion===Vt)return Hs(q,Lt),ae}else Lt.uniforms=xt.getUniforms(q),I!==null&&q.isNodeMaterial&&I.build(q,ut,Lt),q.onBeforeCompile(Lt,U),ae=xt.acquireProgram(Lt,Ut),jt.set(Ut,ae),ct.uniforms=Lt.uniforms;let Wt=ct.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(Wt.clippingPlanes=gt.uniform),Hs(q,Lt),ct.needsLights=zo(q),ct.lightsStateVersion=Vt,ct.needsLights&&(Wt.ambientLightColor.value=ht.state.ambient,Wt.sunLights.value=ht.state.sun,Wt.sunLightShadows.value=ht.state.sunShadow,Wt.directionalLights.value=ht.state.directional,Wt.directionalLightShadows.value=ht.state.directionalShadow,Wt.spotLights.value=ht.state.spot,Wt.spotLightShadows.value=ht.state.spotShadow,Wt.rectAreaLights.value=ht.state.rectArea,Wt.ltc_1.value=ht.state.rectAreaLTC1,Wt.ltc_2.value=ht.state.rectAreaLTC2,Wt.pointLights.value=ht.state.point,Wt.pointLightShadows.value=ht.state.pointShadow,Wt.hemisphereLights.value=ht.state.hemi,Wt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Wt.sunShadowCascade.value=ht.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ht.state.spotLightMatrix,Wt.spotLightMap.value=ht.state.spotLightMap,Wt.pointShadowMatrix.value=ht.state.pointShadowMatrix),ct.numLightProbeGrids=ms(v.state.lightProbeGridArray),ct.currentProgram=ae,ct.uniformsList=null,ae}function Br(q,it,ut,ct,ht){let Pt=Qt.get(q),Vt=Pt.currentProgram.id+","+ct+","+ht,Lt=Pt.programVariants.get(Vt);return Lt===void 0?(Lt=gs(q,it,ut),Pt.programVariants.set(Vt,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=ct,Pt.toneMapping=ht),Lt}function wi(q){if(q.uniformsList===null){let it=q.currentProgram.getUniforms();q.uniformsList=gr.seqWithValue(it.seq,q.uniforms)}return q.uniformsList}function Hs(q,it){let ut=Qt.get(q);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function Nr(q,it,ut,ct,ht){it.isScene!==!0&&(it=yt),Ht.resetTextureUnits();let Pt=it.fog,Vt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?it.environment:null,Lt=X===null?U.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ge.workingColorSpace,Ut=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,jt=K.get(ct.envMap||Vt,Ut),Kt=ct.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ae=!!ut.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Wt=!!ut.morphAttributes.position,le=!!ut.morphAttributes.normal,Be=!!ut.morphAttributes.color,be=pi;ct.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(be=U.toneMapping);let Re=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,rn=Re!==void 0?Re.length:0,Yt=Qt.get(ct),pn=v.state.lights;if(st===!0&&(at===!0||q!==D)){let Ie=q===D&&ct.id===V;gt.setState(ct,q,Ie)}let Ae=!1,xs=!1;ct.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==pn.state.version||ht.isBatchedMesh&&Yt.batching===!1||!ht.isBatchedMesh&&Yt.batching===!0||ht.isBatchedMesh&&Yt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Yt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Yt.instancing===!1||!ht.isInstancedMesh&&Yt.instancing===!0||ht.isSkinnedMesh&&Yt.skinning===!1||!ht.isSkinnedMesh&&Yt.skinning===!0||ht.isInstancedMesh&&Yt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Yt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Yt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Yt.instancingMorph===!1&&ht.morphTexture!==null||Yt.envMap!==jt||ct.fog===!0&&Yt.fog!==Pt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==gt.numPlanes||Yt.numIntersection!==gt.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==ae||Yt.morphTargets!==Wt||Yt.morphNormals!==le||Yt.morphColors!==Be||Yt.morphTargetsCount!==rn||Yt.numLightProbeGrids!==ms(v.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Lt||Yt.toneMapping!==be)&&(xs=!0):(Ae=!0,Yt.__version=ct.version);let on=Yt.currentProgram;(Ae===!0||xs===!0)&&(on=xs===!0?Br(ct,it,ht,Lt,be):gs(ct,it,ht),I&&ct.isNodeMaterial&&I.onUpdateProgram(ct,on,Yt));let Uo=!1,Xi=!1,vs=!1,Me=on.getUniforms(),$e=Yt.uniforms;if(vt.useProgram(on.program)&&(Uo=!0,Xi=!0,vs=!0),ct.id!==V&&(V=ct.id,Xi=!0),Uo||D!==q){vt.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),Me.setValue(et,"projectionMatrix",q.projectionMatrix),Me.setValue(et,"viewMatrix",q.matrixWorldInverse);let qe=Me.map.cameraPosition;qe!==void 0&&qe.setValue(et,mt.setFromMatrixPosition(q.matrixWorld)),Gt.logarithmicDepthBuffer&&Me.setValue(et,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Me.setValue(et,"isOrthographic",q.isOrthographicCamera===!0),D!==q&&(D=q,Xi=!0,vs=!0)}if(Yt.needsLights&&(pn.state.sunShadowMap.length>0&&Me.setValue(et,"sunShadowMap",pn.state.sunShadowMap,Ht),pn.state.directionalShadowMap.length>0&&Me.setValue(et,"directionalShadowMap",pn.state.directionalShadowMap,Ht),pn.state.spotShadowMap.length>0&&Me.setValue(et,"spotShadowMap",pn.state.spotShadowMap,Ht),pn.state.pointShadowMap.length>0&&Me.setValue(et,"pointShadowMap",pn.state.pointShadowMap,Ht)),ht.isSkinnedMesh){Me.setOptional(et,ht,"bindMatrix"),Me.setOptional(et,ht,"bindMatrixInverse");let Ie=ht.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Me.setValue(et,"boneTexture",Ie.boneTexture,Ht))}ht.isBatchedMesh&&(Me.setOptional(et,ht,"batchingTexture"),Me.setValue(et,"batchingTexture",ht._matricesTexture,Ht),Me.setOptional(et,ht,"batchingIdTexture"),Me.setValue(et,"batchingIdTexture",ht._indirectTexture,Ht),Me.setOptional(et,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Me.setValue(et,"batchingColorTexture",ht._colorsTexture,Ht));let qn=ut.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&nt.update(ht,ut,on),(Xi||Yt.receiveShadow!==ht.receiveShadow)&&(Yt.receiveShadow=ht.receiveShadow,Me.setValue(et,"receiveShadow",ht.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&it.environment!==null&&($e.envMapIntensity.value=it.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Fy()),Xi){if(Me.setValue(et,"toneMappingExposure",U.toneMappingExposure),Yt.needsLights&&Gs($e,vs),Pt&&ct.fog===!0&&Ct.refreshFogUniforms($e,Pt),Ct.refreshMaterialUniforms($e,ct,z,C,v.state.transmissionRenderTarget[q.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ie=A,qe=0;for(let oi of v.state.lightProbeGridArray)oi.texture!==null&&(Ie.textures[qe]=oi.texture,Ie.min[qe]=oi.boundingBox.min,Ie.max[qe]=oi.boundingBox.max,Ie.resolution[qe]=oi.resolution,Ie.intensity[qe]=oi.intensity,qe++);for(let oi in Ie)Ie[oi].length=qe;$e.probesSH.value=Ie.textures,$e.probesMin.value=Ie.min,$e.probesMax.value=Ie.max,$e.probesResolution.value=Ie.resolution,$e.probesIntensity.value=Ie.intensity}gr.upload(et,wi(Yt),$e,Ht)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(gr.upload(et,wi(Yt),$e,Ht),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Me.setValue(et,"center",ht.center),Me.setValue(et,"modelViewMatrix",ht.modelViewMatrix),Me.setValue(et,"normalMatrix",ht.normalMatrix),Me.setValue(et,"modelMatrix",ht.matrixWorld),ct.uniformsGroups!==void 0){let Ie=ct.uniformsGroups;for(let qe=0,oi=Ie.length;qe<oi;qe++){let hf=Ie[qe];Nt.update(hf,on),Nt.bind(hf,on)}}return on}function Gs(q,it){q.ambientLightColor.needsUpdate=it,q.sunLights.needsUpdate=it,q.sunLightShadows.needsUpdate=it,q.directionalLights.needsUpdate=it,q.directionalLightShadows.needsUpdate=it,q.pointLights.needsUpdate=it,q.pointLightShadows.needsUpdate=it,q.spotLights.needsUpdate=it,q.spotLightShadows.needsUpdate=it,q.rectAreaLights.needsUpdate=it,q.hemisphereLights.needsUpdate=it}function zo(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(q,it,ut){let ct=Qt.get(q);ct.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Qt.get(q.texture).__webglTexture=it,Qt.get(q.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ut,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,it){let ut=Qt.get(q);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(q,it=0,ut=0){X=q,L=it,F=ut;let ct=null,ht=!1,Pt=!1;if(q){let Lt=Qt.get(q);if(Lt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(et.FRAMEBUFFER,Lt.__webglFramebuffer),H.copy(q.viewport),O.copy(q.scissor),N=q.scissorTest,vt.viewport(H),vt.scissor(O),vt.setScissorTest(N),V=-1;return}else if(Lt.__webglFramebuffer===void 0)Ht.setupRenderTarget(q);else if(Lt.__hasExternalTextures)Ht.rebindTextures(q,Qt.get(q.texture).__webglTexture,Qt.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let Kt=q.depthTexture;if(Lt.__boundDepthTexture!==Kt){if(Kt!==null&&Qt.has(Kt)&&(q.width!==Kt.image.width||q.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(q)}}let Ut=q.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let jt=Qt.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(jt[it])?ct=jt[it][ut]:ct=jt[it],ht=!0):q.samples>0&&Ht.useMultisampledRTT(q)===!1?ct=Qt.get(q).__webglMultisampledFramebuffer:Array.isArray(jt)?ct=jt[ut]:ct=jt,H.copy(q.viewport),O.copy(q.scissor),N=q.scissorTest}else H.copy($).multiplyScalar(z).round(),O.copy(Q).multiplyScalar(z).round(),N=Z;if(ut!==0&&(ct=P),vt.bindFramebuffer(et.FRAMEBUFFER,ct)&&vt.drawBuffers(q,ct),vt.viewport(H),vt.scissor(O),vt.setScissorTest(N),ht){let Lt=Qt.get(q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt.__webglTexture,ut)}else if(Pt){let Lt=it;for(let Ut=0;Ut<q.textures.length;Ut++){let jt=Qt.get(q.textures[Ut]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ut,jt.__webglTexture,ut,Lt)}}else if(q!==null&&ut!==0){let Lt=Qt.get(q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Lt.__webglTexture,ut)}V=-1};function ze(q){let it=Qt.get(q);return(it.__readFormat!==q.format||it.__readType!==q.type)&&(it.__readFormat=q.format,it.__readType=q.type,it.__formatReadable=Gt.textureFormatReadable(q.format),it.__typeReadable=Gt.textureTypeReadable(q.type)),it}this.readRenderTargetPixels=function(q,it,ut,ct,ht,Pt,Vt,Lt=0){if(!(q&&q.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Qt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let jt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);try{let Kt=q.textures[Lt],ae=Kt.format,Wt=Kt.type;q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Lt);let le=ze(Kt);if(le.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=q.width-ct&&ut>=0&&ut<=q.height-ht&&et.readPixels(it,ut,ct,ht,At.convert(ae),At.convert(Wt),Pt)}finally{vt.bindFramebuffer(et.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(q,it,ut,ct,ht,Pt,Vt,Lt=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Qt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(it>=0&&it<=q.width-ct&&ut>=0&&ut<=q.height-ht){let jt=vt.getBoundFramebuffer(et.READ_FRAMEBUFFER);vt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);let Kt=q.textures[Lt],ae=Kt.format,Wt=Kt.type;q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Lt);let le=ze(Kt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Be),et.bufferData(et.PIXEL_PACK_BUFFER,Pt.byteLength,et.STREAM_READ),et.readPixels(it,ut,ct,ht,At.convert(ae),At.convert(Wt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(et.READ_FRAMEBUFFER,jt);let be=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await dd(et,be,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Be),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Pt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Be),et.deleteSync(be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,it=null,ut=0){let ct=Math.pow(2,-ut),ht=Math.floor(q.image.width*ct),Pt=Math.floor(q.image.height*ct),Vt=it!==null?it.x:0,Lt=it!==null?it.y:0;Ht.setTexture2D(q,0),vt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ut,0,0,Vt,Lt,ht,Pt),vt.unbindTexture()},this.copyTextureToTexture=function(q,it,ut=null,ct=null,ht=0,Pt=0){let Vt,Lt,Ut,jt,Kt,ae,Wt,le,Be,be=q.isCompressedTexture?q.mipmaps[Pt]:q.image;if(ut!==null)Vt=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,jt=ut.min.x,Kt=ut.min.y,ae=ut.isBox3?ut.min.z:0;else{let Me=Math.pow(2,-ht);Vt=Math.floor(q.width*Me),Lt=Math.floor(q.height*Me),q.isDataArrayTexture?Ut=be.depth:q.isData3DTexture?Ut=Math.floor(be.depth*Me):Ut=1,jt=0,Kt=0,ae=0}ct!==null?(Wt=ct.x,le=ct.y,Be=ct.z):(Wt=0,le=0,Be=0);let Re=At.convert(it.format),rn=At.convert(it.type),Yt;it.isData3DTexture?(Ht.setTexture3D(it,0),Yt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Ht.setTexture2DArray(it,0),Yt=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(it,0),Yt=et.TEXTURE_2D),vt.activeTexture(et.TEXTURE0),vt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),vt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),vt.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let pn=vt.getParameter(et.UNPACK_ROW_LENGTH),Ae=vt.getParameter(et.UNPACK_IMAGE_HEIGHT),xs=vt.getParameter(et.UNPACK_SKIP_PIXELS),on=vt.getParameter(et.UNPACK_SKIP_ROWS),Uo=vt.getParameter(et.UNPACK_SKIP_IMAGES);vt.pixelStorei(et.UNPACK_ROW_LENGTH,be.width),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be.height),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,jt),vt.pixelStorei(et.UNPACK_SKIP_ROWS,Kt),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,ae);let Xi=q.isDataArrayTexture||q.isData3DTexture,vs=it.isDataArrayTexture||it.isData3DTexture;if(q.isDepthTexture){let Me=Qt.get(q),$e=Qt.get(it),qn=Qt.get(Me.__renderTarget),Ie=Qt.get($e.__renderTarget);vt.bindFramebuffer(et.READ_FRAMEBUFFER,qn.__webglFramebuffer),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<Ut;qe++)Xi&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Qt.get(q).__webglTexture,ht,ae+qe),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Qt.get(it).__webglTexture,Pt,Be+qe)),et.blitFramebuffer(jt,Kt,jt+Vt,Kt+Lt,Wt,le,Wt+Vt,le+Lt,et.DEPTH_BUFFER_BIT,et.NEAREST);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ht!==0||q.isRenderTargetTexture||Qt.has(q)){let Me=Qt.get(q),$e=Qt.get(it);vt.bindFramebuffer(et.READ_FRAMEBUFFER,k),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,S);for(let qn=0;qn<Ut;qn++)Xi?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Me.__webglTexture,ht,ae+qn):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Me.__webglTexture,ht),vs?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$e.__webglTexture,Pt,Be+qn):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,$e.__webglTexture,Pt),ht!==0?et.blitFramebuffer(jt,Kt,jt+Vt,Kt+Lt,Wt,le,Wt+Vt,le+Lt,et.COLOR_BUFFER_BIT,et.NEAREST):vs?et.copyTexSubImage3D(Yt,Pt,Wt,le,Be+qn,jt,Kt,Vt,Lt):et.copyTexSubImage2D(Yt,Pt,Wt,le,jt,Kt,Vt,Lt);vt.bindFramebuffer(et.READ_FRAMEBUFFER,null),vt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else vs?q.isDataTexture||q.isData3DTexture?et.texSubImage3D(Yt,Pt,Wt,le,Be,Vt,Lt,Ut,Re,rn,be.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(Yt,Pt,Wt,le,Be,be.width,be.height,Ut,Re,be.data):et.texSubImage3D(Yt,Pt,Wt,le,Be,Vt,Lt,Ut,Re,rn,be):q.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Pt,Wt,le,Vt,Lt,Re,rn,be.data):q.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Pt,Wt,le,be.width,be.height,Re,be.data):et.texSubImage2D(et.TEXTURE_2D,Pt,Wt,le,Vt,Lt,Re,rn,be);vt.pixelStorei(et.UNPACK_ROW_LENGTH,pn),vt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ae),vt.pixelStorei(et.UNPACK_SKIP_PIXELS,xs),vt.pixelStorei(et.UNPACK_SKIP_ROWS,on),vt.pixelStorei(et.UNPACK_SKIP_IMAGES,Uo),Pt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(Yt),vt.unbindTexture()},this.initRenderTarget=function(q){Qt.get(q).__webglFramebuffer===void 0&&Ht.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Ht.setTextureCube(q,0):q.isData3DTexture?Ht.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Ht.setTexture2DArray(q,0):Ht.setTexture2D(q,0),vt.unbindTexture()},this.resetState=function(){L=0,F=0,X=null,vt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var ke=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),vo=(i,t,e)=>({value:new ot(i,t,e)}),ou=new lr(new Uint8Array([255,255,255,255]),1,1);ou.needsUpdate=!0;var kl={uT:{value:0},uRes:{value:new fe(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ce},uTop:{value:new ce},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:vo(.4,.8,.45),uSunC:vo(.6,.6,.6),uSkyC:vo(.5,.5,.5),uGndC:vo(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new de(0,-999,0,0))},uLampC:vo(1,.72,.4),uSh:{value:ou},uShM:{value:new Ee},uShOn:{value:0}},au=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Kd=ou,Ne=kl,Xn=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Zd="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",zy=ke?.3:.8,$d=()=>new je({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},kl),side:Le,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Zd}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${ke?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),Uy=()=>new je({uniforms:Object.assign({uSway:{value:0}},kl),side:Le,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Zd}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${au}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${zy});
    ${ke?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),nn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,h)=>Math.round(a[h]*50)+","+Math.round(a[h+1]*50)+","+Math.round(a[h+2]*50),e=new Set,{p:n,a:s,b:r,g:o}=this;for(let a=0;a<n.length;a+=9){let h=[t(n,a),t(n,a+3),t(n,a+6)];for(let l=0;l<3;l++){let u=h[l],f=h[(l+1)%3];e.add(u<f?u+f:f+u)}}for(let a=0;a<s.length;a+=3){let h=t(s,a),l=t(r,a),u=a/3*2+1;o[u]>0&&e.has(h<l?h+l:l+h)&&(o[u]=-o[u])}return this}poly(t,e,n,s,r){for(let o=0;o<t.length-(n?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,h,l)=>[t+a*r+l*o,e+h,n-a*o+l*r]}box(t,e,n,s,r,o,a,h,l){l=l||{};let u=this.put(t,e,n,a),f=s/2,c=o/2,p=l.slope||0,x=this.fc,_=[u(-f,0,-c),u(f,0,-c),u(f,0,c),u(-f,0,c),u(-f,r,-c),u(f,r,-c),u(f,r+p,c),u(-f,r+p,c)];h&&(this.fc=h);for(let y of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...y.map(d=>_[d]),l.g);if(this.fc=x,h)for(let[y,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!l.flat||y>3||d>3)&&this.line(_[y],_[d],h,l.g,l.w);return u}tube(t,e,n,s,r,o,a,h,l){l=l||{};let u=this.fc;h&&(this.fc=h);let f=(c,p,x)=>{let _=(x/a+(l.turn||0))*Math.PI*2;return[t+Math.sin(_)*c,e+p,n+Math.cos(_)*c]};for(let c=0;c<a;c++){let p=f(s,0,c),x=f(s,0,c+1),_=f(r,o,c+1),y=f(r,o,c);l.open||this.quad(p,x,_,y,l.g),h&&(s&&this.line(p,x,h,l.g,l.w),r&&this.line(y,_,h,l.g,l.w),l.skip&&c%l.skip||this.line(p,y,h,l.g,l.w))}return this.fc=u,this}ring(t,e,n,s,r,o){let a=Array.from({length:n},(h,l)=>{let u=l/n*Math.PI*2;return t(Math.cos(u)*e,Math.sin(u)*e)});return this.poly(a,s,!0,r,o)}land(t,e,n,s){let r=(a,h)=>[t.x0+a*t.step,t.h[h*t.nx+a],t.z0+h*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let h=0;h<t.nx-1;h++)this.fc=n(t.x0+(h+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+h])||o,this.tri(r(h,a),r(h,a+1),r(h+1,a),s).tri(r(h+1,a),r(h,a+1),r(h+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let h=0;h<t.nx;h++){if(h<t.nx-1&&a%e===0){let l=n(t.x0+(h+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+h]);l&&this.line(r(h,a),r(h+1,a),l,s)}if(a<t.nz-1&&h%e===0){let l=n(t.x0+h*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+h]);l&&this.line(r(h,a),r(h,a+1),l,s)}}return this}mesh(t){t=t||{};let e=new gn;if(this.p.length){let l=new yn;l.setAttribute("position",new Ue(this.p,3)),l.setAttribute("fc",new Ue(this.pc,3)),l.setAttribute("g",new Ue(this.pg,1));let u=new Oe(l,Uy());u.material.uniforms.uSway.value=t.sway||0,u.frustumCulled=!!t.cull,u.matrixAutoUpdate=!t.still,e.add(u)}let{a:n,b:s,c:r,g:o}=this;if(ke)o=o.map((l,u)=>u%2?Math.abs(l):l);else{let l=[];for(let f=0;f<n.length/3;f++)o[f*2+1]>0&&l.push(f);let u=(f,c)=>{let p=new Float32Array(l.length*c);return l.forEach((x,_)=>{for(let y=0;y<c;y++)p[_*c+y]=f[x*c+y]}),p};[n,s,r,o]=[u(n,3),u(s,3),u(r,3),u(o,2)]}let a=new ur;a.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new Ri(new Float32Array(n),3)),a.setAttribute("iB",new Ri(new Float32Array(s),3)),a.setAttribute("iC",new Ri(new Float32Array(r),3)),a.setAttribute("iG",new Ri(new Float32Array(o),2)),a.instanceCount=n.length/3;let h=new Oe(a,$d());return h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!1,h.renderOrder=1,h.layers.set(1),e.add(h),e.lines=h,e.count=a.instanceCount,e}},Mr=class{constructor(t){this.max=t;let e=this.geo=new ur;e.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Ri(new Float32Array(t*s),s);r.setUsage(fo),e.setAttribute(n,r)}this.mesh=new Oe(e,$d()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(n,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function t0(){let i=new Oe(new to(1,24,16),new je({uniforms:kl,side:Ve,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var _r=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Nn=Math.PI*2,te=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(o,a,h)=>[i+o*s+h*r,t+a,e-o*r+h*s]},ss=(i,t,e,n,s,r)=>{let o=te(i,t,e,n),a=Math.cos(s),h=Math.sin(s),l=Math.cos(r||0),u=Math.sin(r||0);return(f,c,p)=>{let x=f*a-c*h,_=f*h+c*a;return o(x,_*l-p*u,_*u+p*l)}},wr=(i,t)=>i.sur&&i.sur.get(t)||t,tn=(i,t,e,n)=>{let s=i.fc,r=i.glow;i.fc=t,i.glow=n?1:0,e(),i.fc=s,i.glow=r},Ce=(i,t)=>{let e=i.wire;i.wire=!0,t(),i.wire=e},ve=(i,t,e,n,s)=>tn(i,e,()=>{for(let r=1;r<t.length-1;r++)i.tri(t[0],t[r],t[r+1],n)},s),un=(i,t,e,n,s,r,o)=>{let a=Math.hypot(e[0]-t[0],e[2]-t[2])||1,h=(e[2]-t[2])/a*n/2,l=-(e[0]-t[0])/a*n/2;ve(i,[[t[0]-h,t[1],t[2]-l],[e[0]-h,e[1],e[2]-l],[e[0]+h,e[1],e[2]+l],[t[0]+h,t[1],t[2]+l]],s,r,o)},Te=(i,t,e,n,s,r,o,a)=>{let h=e.map((T,A)=>T-t[A]),l=Math.hypot(...h)||1,[u,f,c]=h.map(T=>T/l),p=Math.hypot(u,c),x=p>.01?[c/p,0,-u/p]:[1,0,0],_=[f*x[2]-c*x[1],c*x[0]-u*x[2],u*x[1]-f*x[0]],y=o||4,d=(T,A,b)=>{let v=(A+.5)/y*Nn,m=Math.cos(v)*b,R=Math.sin(v)*b;return[T[0]+x[0]*m+_[0]*R,T[1]+x[1]*m+_[1]*R,T[2]+x[2]*m+_[2]*R]},g=a??n;tn(i,s,()=>{for(let T=0;T<y;T++)i.quad(d(t,T,n),d(t,T+1,n),d(e,T+1,g),d(e,T,g),r)})},ii=(i,t,e,n,s,r,o,a,h)=>tn(i,o,()=>{let l=(f,c,p)=>{let x=c/r*Nn;return t(Math.cos(x)*f,Math.sin(x)*f,p)},u=s/2;for(let f=0;f<r;f++){let c=f+1;i.quad(l(e,f,u),l(n,f,u),l(n,c,u),l(e,c,u),a),s&&i.quad(l(e,f,-u),l(n,f,-u),l(n,c,-u),l(e,c,-u),a).quad(l(n,f,-u),l(n,f,u),l(n,c,u),l(n,c,-u),a).quad(l(e,f,-u),l(e,f,u),l(e,c,u),l(e,c,-u),a)}},h),Li=(i,t,e,n,s,r,o)=>ve(i,Array.from({length:n},(a,h)=>t(Math.cos(h/n*Nn)*e,Math.sin(h/n*Nn)*e)),s,r,o),lu=(i,t)=>{let[e,,n]=i(0,0,0),s=Math.sin(e*12.99+n*78.23+t*37.7)*43758.5;return s-Math.floor(s)},cu=(i,t)=>i&&i[t*i.length|0],Di=(i,t,e,n,s)=>{let r=te(t,e,n,s);return(o,a,h)=>i(...r(o,a,h))};function _e(i,t,e,n,s,r,o,a,h,l,u){let f=r/2,c=a/2,p=[[-f,0,-c],[f,0,-c],[f,0,c],[-f,0,c],[-f,o,-c],[f,o,-c],[f,o,c],[-f,o,c]].map(([_,y,d])=>t(e+_,n+y,s+d)),x=i.fc;h&&!x&&(i.fc=wr(i,h));for(let _ of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(p[_[0]],p[_[1]],p[_[2]],p[_[3]],l);if(i.fc=x,h)for(let[_,y]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(p[_],p[y],h,l,u);return p}function ue(i,t,e,n,s,r,o,a,h,l,u){u=u||{};let f=(p,x,_)=>{let y=(_/h+(u.turn||0))*Nn;return t(e+Math.sin(y)*p,n+x,s+Math.cos(y)*p)},c=i.fc;u.fc?i.fc=u.fc:l&&!c&&(i.fc=wr(i,l));for(let p=0;p<h;p++){let x=f(r,0,p),_=f(r,0,p+1),y=f(o,a,p+1),d=f(o,a,p);u.open||i.quad(x,_,y,d,u.g),l&&(r>.05&&!u.nobase&&i.line(x,_,l,u.g,u.w),o>.05&&i.line(d,y,l,u.g,u.w),p%(u.skip||1)||i.line(x,d,l,u.g,u.w))}i.fc=c}var Bi=(i,t,e,n,s,r,o)=>i.poly(Array.from({length:n},(a,h)=>t(Math.cos(h/n*Nn)*e,Math.sin(h/n*Nn)*e)),s,!0,r,o),yo=(i,t,e,n,s)=>(r,o)=>i.poly(r.map(a=>t(...a)),e,o,n,s);function Ni(i,t,e,n,s,r){let{w:o,d:a,fl:h,kind:l,g:u}=n,f=n.lift||0,c=h*2.7+.5+f,p=yo(i,e,s.ink),x=n.pane||(()=>r()<.3?0:u),_=s.S||{},y=n.wall||cu(l>1?_.blocks:_.walls,lu(e,1))||s.ink,d=n.roof||cu(_.roofs,lu(e,2))||s.dim,g=cu(_.awns,lu(e,3))||s.warm;tn(i,y,()=>_e(i,e,0,0,0,o,c,a,s.ink));let T=(A,b,v)=>{let m=Math.max(1,Math.round(b/(l===3?2.3:2.7)));for(let R=0;R<h;R++)if(!(v&&l===1&&!R))for(let B=0;B<m;B++){if(r()<(l>1?.06:.22))continue;let U=-b/2+(B+.5)*b/m,W=f+1.05+R*2.7,I=l===3?.8:.5,P=l===3?1.25:1.05,k=x(),S=k==="off"?s.dim:s.lamp,L=k==="off"?0:k;ve(i,[A(U-I,W),A(U+I,W),A(U+I,W+P),A(U-I,W+P)],k==="off"?_.glass||S:_.light||S,L,k!=="off"),i.poly([A(U-I,W),A(U+I,W),A(U+I,W+P),A(U-I,W+P)],S,!0,L,1.05),t.line(A(U,W),A(U,W+P),S,L,.8),l!==3&&t.line(A(U-I,W+P*.5),A(U+I,W+P*.5),S,L,.6)}};if(T((A,b)=>e(A,b,a/2+.05),o,1),T((A,b)=>e(A,b,-a/2-.05),o),T((A,b)=>e(o/2+.05,b,A),a),T((A,b)=>e(-o/2-.05,b,A),a),l<2){let b=c+1.4+(n.rise==null?r():n.rise),v=[[-o/2-.5,c,-a/2-.5],[o/2+.5,c,-a/2-.5],[o/2+.5,c,a/2+.5],[-o/2-.5,c,a/2+.5],[-o/2-.5,b,0],[o/2+.5,b,0]].map(R=>e(...R));i.fc=d,i.quad(v[0],v[1],v[5],v[4]).quad(v[3],v[2],v[5],v[4]),i.fc=y,i.tri(v[0],v[3],v[4]).tri(v[1],v[2],v[5]),i.fc=null,i.poly([v[0],v[1],v[2],v[3]],s.ink,!0).line(v[4],v[5],s.ink,0,1.3);for(let[R,B]of[[0,4],[3,4],[1,5],[2,5]])i.line(v[R],v[B],s.ink);let m=Math.round(o/1.1);Ce(t,()=>{for(let[R,B]of[[3,2],[0,1]])for(let U=1;U<m;U++)t.line(v[R].map((W,I)=>W+(v[B][I]-W)*U/m),v[4].map((W,I)=>W+(v[5][I]-W)*U/m),s.dim,0,.8)})}else if(_e(i,e,0,c,0,o+.3,.6,a+.3,s.ink),l===2){ue(i,e,o*.2,c+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let A=1;A<h;A++){let b=f+A*2.7+.35,v=a/2,m=a/2+.9;i.fc=d,i.quad(e(-o/2,b,v),e(o/2,b,v),e(o/2,b,m),e(-o/2,b,m)),i.quad(e(-o/2,b,m),e(o/2,b,m),e(o/2,b+.95,m),e(-o/2,b+.95,m));for(let B of[-o/2,o/2])i.quad(e(B,b,v),e(B,b,m),e(B,b+.95,m),e(B,b+.95,v));i.fc=null,Ce(i,()=>{p([[-o/2,b,v],[-o/2,b,m],[o/2,b,m],[o/2,b,v]]),p([[-o/2,b,m],[-o/2,b+.95,m],[o/2,b+.95,m],[o/2,b,m]])});let R=Math.round(o/.5);Ce(t,()=>{for(let B=1;B<R;B++)t.line(e(-o/2+B*o/R,b,m),e(-o/2+B*o/R,b+.95,m),s.dim,0,.7)})}}else _e(i,e,-o*.2,c+.6,0,o*.3,2.2,a*.4,s.dim),p([[o*.3,c+.6,0],[o*.3,c+6,0]]);if(l===1){let A=f+2.6,b=[-o/2,A,a/2],v=[o/2,A,a/2],m=[o/2,A-.5,a/2+1.3],R=[-o/2,A-.5,a/2+1.3];i.fc=g,i.quad(e(...b),e(...v),e(...m),e(...R)),i.fc=null,ve(i,[[-o*.34,A+.2,a/2+.1],[o*.34,A+.2,a/2+.1],[o*.34,A+.95,a/2+.1],[-o*.34,A+.95,a/2+.1]].map(B=>e(...B)),_.sign||s.lamp,u,1),ve(i,[[-o*.42,f+.5,a/2+.06],[o*.18,f+.5,a/2+.06],[o*.18,f+2,a/2+.06],[-o*.42,f+2,a/2+.06]].map(B=>e(...B)),_.light||s.lamp,u,1),yo(i,e,s.warm,u,1.2)([b,v,m,R],!0),Ce(t,()=>{for(let B=1;B<9;B++)t.line(e(-o/2+o*B/9,A,a/2),e(-o/2+o*B/9,A-.5,a/2+1.3),s.warm,u)}),yo(i,e,s.lamp,u,1.3)([[-o*.34,A+.2,a/2+.1],[o*.34,A+.2,a/2+.1],[o*.34,A+.95,a/2+.1],[-o*.34,A+.95,a/2+.1]],!0),yo(i,e,s.lamp,u)([[-o*.42,f+.5,a/2+.04],[o*.18,f+.5,a/2+.04],[o*.18,f+2,a/2+.04],[-o*.42,f+2,a/2+.04]],!0)}return ve(i,[[o*.3-.45,f,a/2+.06],[o*.3-.45,f+2,a/2+.06],[o*.3+.45,f+2,a/2+.06],[o*.3+.45,f,a/2+.06]].map(A=>e(...A)),_.door||s.dim),Ce(i,()=>p([[o*.3-.45,f,a/2+.04],[o*.3-.45,f+2,a/2+.04],[o*.3+.45,f+2,a/2+.04],[o*.3+.45,f,a/2+.04]])),c}function Hl(i,t,e,n,s){for(let r of[-1.7,1.7])ue(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});_e(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),_e(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function Gl(i,t,e,n,s,r){let o=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(h=>e(...h)),a=wr(i,n.ink);for(let h=0;h<3;h++)Te(i,o[h],o[h+1],h?.05:.075,a,0,5);Ce(i,()=>i.poly(o,n.ink)),tn(i,n.lamp,()=>_e(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5),1),i.wire=t.wire=!0;for(let h of[-.35,.35])i.line(e(-1.6+h,4.7,0),e(-1.6+h*5.4,.1,0),n.lamp,s,.6);if(r)for(let[h,l]of[[2.1,i],[1.1,t]])l.poly(Array.from({length:14},(u,f)=>r(e(-1.6+Math.cos(f/14*Nn)*h,0,Math.sin(f/14*Nn)*h))),n.lamp,!0,s,.9);return i.wire=t.wire=!1,e(-1.6,4.6,0)}function e0(i,t,e,n,s){ue(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1,fc:i.trunk}),ue(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),ue(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function hu(i,t,e,n){ue(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1,fc:i.trunk});for(let s=0;s<3;s++)ue(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function n0(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=u=>r.map(([f,c])=>e(u*(c>1.2?.7:.85),c,f)),a=o(1),h=o(-1),l=(s.S||{}).glass||s.dim;i.fc=wr(i,n);for(let u=0;u<r.length;u++){let f=(u+1)%r.length;i.quad(a[u],a[f],h[f],h[u]),i.line(a[u],h[u],n)}for(let u of[a,h]){i.poly(u,n,!0);for(let f=1;f<7;f++)i.tri(u[0],u[f],u[f+1])}i.fc=null;for(let u of[1,-1]){ve(i,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,c])=>e(u*(c>1.2?.735:.86),c,f)),l);for(let f of[-1.3,1.3])Li(i,(c,p)=>e(u*.88,.34+p,f+c),.34,10,(s.S||{}).tire||s.bg),Bi(t,(c,p)=>e(u*.89,.34+p,f+c),.34,10,s.ink)}for(let[u,f,c,p]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let x=u>0?.03:-.03;ve(i,[e(-.72,f,u+x),e(.72,f,u+x),e(.6,p,c+x),e(-.6,p,c+x)],l)}}function uu(i,t,e){_e(i,t,0,.4,0,1.7,.06,.45,e),_e(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function i0(i,t,e,n){tn(i,n.warm,()=>_e(i,e,0,0,0,1,1.85,.7,n.ink)),ve(i,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(n.S||{}).light||n.lamp,0,1),yo(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function s0(i,t,e,n){let s=l=>2.6*(1-l/e)**.8+.35,o=l=>e*.86*(1-(1-l/7)**1.25),a=(l,u)=>{let f=s(o(l));return t([-f,f,f,-f][u],o(l),[-f,-f,f,f][u])};for(let l=0;l<7;l++)for(let u=0;u<4;u++){let f=a(l,u),c=a(l+1,u),p=a(l,(u+1)%4),x=a(l+1,(u+1)%4);Te(i,f,c,.11,wr(i,n)),i.line(f,c,n,0,1.2).line(c,x,n).line(f,x,n,0,.7).line(p,c,n,0,.7)}for(let l=0;l<4;l++)i.line(a(7,l),t(0,e,0),n);let h=[];for(let[l,u]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let c=t(f*u,e*l,0);i.line(t(f*.4,e*l+.7,0),c,n).line(t(f*.6,e*l-.1,0),c,n),h.push(t(f*u,e*l-.6,0)),i.line(c,h[h.length-1],n)}return h}function Is(i,t,e,n,s,r,o,a){let h=t;for(let l=1;l<=s;l++){let u=l/s,f=[t[0]+(e[0]-t[0])*u,t[1]+(e[1]-t[1])*u-n*4*u*(1-u),t[2]+(e[2]-t[2])*u];i.line(h,f,r,o,a),h=f}}function Vl(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=u=>r.map(([f,c,p])=>t(u*c*e,p*e,f*e)),a=o(1),h=o(-1),l=r.map(([u,f])=>t(0,(.05+(u>2.5?.5:0))*e,u*e*.92));i.fc=(n.S||{}).hull||n.ink;for(let u=0;u<4;u++)i.quad(a[u],a[u+1],l[u+1],l[u],s).quad(h[u],h[u+1],l[u+1],l[u],s).quad(a[u],a[u+1],h[u+1],h[u],s);i.fc=null;for(let u of[a,h,l])i.poly(u,n.ink,!1,s,1.1);for(let u=0;u<4;u++)i.line(a[u],l[u],n.ink,s).line(h[u],l[u],n.ink,s);i.line(a[0],h[0],n.ink,s),_e(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),l[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function r0(i,t,e,n,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)i.line(t((r-e/2)*n,0,(o-e/2)*n),t((r-e/2)*n,e*n,(o-e/2)*n),s,0,1.2),o&&(i.line(t(-e/2*n,o*n,(r-e/2)*n),t(e/2*n,o*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,o*n,-e/2*n),t((r-e/2)*n,o*n,e/2*n),s,0,1.2))}function o0(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);_e(i,t,s,.46,0,.5,.05,.2,e)}}function a0(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=wr(i,e),i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function Xl(i,t,e,n,s){let h=(l,u)=>[[-8.4,l,u],[8.4,l,u]];for(let l of[-1.35,1.35]){for(let u of[.6,1.5,2.5,3.1])i(t(...h(u,l)[0]),t(...h(u,l)[1]),e,u===3.1||u===.6?1.5:.9,0);for(let u=0;u<=8;u++){let f=-8.4+u*8.4/4;i(t(f,u%8?1.5:.6,l),t(f,u%8?2.5:3.1,l),u%8?n:e,1.2,u%8?s:0)}for(let u of[-4.2,4.2])i(t(u-.6,.6,l),t(u-.6,2.6,l),e,1,0),i(t(u+.6,.6,l),t(u+.6,2.6,l),e,1,0);for(let u of[-6,6])for(let f=0;f<10;f++)i(t(u+Math.cos(f/10*Nn)*.42,.42+Math.sin(f/10*Nn)*.42,l),t(u+Math.cos((f+1)/10*Nn)*.42,.42+Math.sin((f+1)/10*Nn)*.42,l),e,.9,0)}for(let l of[-8.4,8.4])for(let u of[.6,1.4,2.6,3.1])i(t(l,u,-1.35),t(l,u,1.35),e,1.2,0)}function Wl(i,t,e,n){let s=e.S||{},r=1.35,o=8.4,a=s.train||e.ink,h=(l,u,f,c,p,x,_)=>ve(i,[t(u,c,l),t(f,c,l),t(f,p,l),t(u,p,l)],x,n,_);tn(i,a,()=>{for(let[l,u,f,c]of[[[-o,.6,r],[o,.6,r],[o,3.1,r],[-o,3.1,r]],[[-o,.6,-r],[o,.6,-r],[o,3.1,-r],[-o,3.1,-r]],[[-o,.6,-r],[-o,.6,r],[-o,3.1,r],[-o,3.1,-r]],[[o,.6,-r],[o,.6,r],[o,3.1,r],[o,3.1,-r]],[[-o,.6,-r],[o,.6,-r],[o,.6,r],[-o,.6,r]]])i.quad(t(...l),t(...u),t(...f),t(...c))}),tn(i,s.trainTop||e.dim,()=>i.quad(t(-o,3.12,-r),t(o,3.12,-r),t(o,3.12,r),t(-o,3.12,r)));for(let l of[1,-1]){let u=l*(r+.03);h(u,-o,o,.95,1.2,e.warm);for(let f=0;f<8;f++){let c=-o+f*o/4;h(u,c+.25,c+o/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])h(u+l*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])Li(i,(c,p)=>t(f+c,.42+p,u),.42,10,s.tire||e.bg);ve(i,[t(l*(o+.03),1.5,-1.1),t(l*(o+.03),1.5,1.1),t(l*(o+.03),2.6,1.1),t(l*(o+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])Li(i,(c,p)=>t(l*(o+.04),1.05+p,f+c),.16,8,s.light||e.lamp,n,1)}}var vi=Math.PI*2,l0=56,Fi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Oy(i){let t=new Map,e=(f,c,p)=>{let x=f===5||f===7?"all"+f:Math.floor(c/l0)+","+Math.floor(p/l0),_=t.get(x);return _||(_=new nn,_.box3=new di,_.all=x[0]==="a",_.sky=f===5,t.set(x,_)),_},n=new ot,{p:s,pg:r,a:o,b:a,c:h,g:l}=i,u=Object.keys(i).filter(f=>f!=="p"&&!["a","b","c"].includes(f)&&Array.isArray(i[f])&&s.length&&i[f].length===s.length);for(let f=0;f<r.length;f+=3){let c=f*3,p=e(r[f],(s[c]+s[c+3]+s[c+6])/3,(s[c+2]+s[c+5]+s[c+8])/3);for(let x=0;x<9;x++)p.p.push(s[c+x]);for(let x of u)for(let _=0;_<9;_++)p[x].push(i[x][c+_]);p.pg.push(r[f],r[f],r[f]);for(let x=0;x<9;x+=3)p.box3.expandByPoint(n.set(s[c+x],s[c+x+1],s[c+x+2]))}for(let f=0;f<o.length;f+=3){let c=f/3*2,p=e(l[c],(o[f]+a[f])/2,(o[f+2]+a[f+2])/2);p.a.push(o[f],o[f+1],o[f+2]),p.b.push(a[f],a[f+1],a[f+2]),p.c.push(h[f],h[f+1],h[f+2]),p.g.push(l[c],l[c+1]),p.box3.expandByPoint(n.set(o[f],o[f+1],o[f+2])).expandByPoint(n.set(a[f],a[f+1],a[f+2]))}return[...t.values()]}var fu=class{constructor(t){let e=new nn,n=[0,-999,0];for(let r=0;r<t;r++)e.tri(n,n,n);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(fo);this.mesh.frustumCulled=!1,this.mesh.material.side=Le,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,n){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,o=this.c.array,a=this.fc,h=this.glow?2:0;for(let l=0;l<3;l++)r[s+l]=t[l],r[s+3+l]=e[l],r[s+6+l]=n[l],o[s+l]=o[s+3+l]=o[s+6+l]=a[l]+h;return this}quad(t,e,n,s){return this.tri(t,e,n).tri(t,n,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function c0(i,t={}){let e=i.pal,n=new gn,s=[],r=[],o=new Mr(14e3),a=new fu(9e3),h=[0,0,0,0,0,ke?7:1,1,1],l=()=>{Ne.uBg.value.setRGB(...e.bg,ji),Ne.uTop.value.setRGB(...e.top,ji),Ne.uFog.value=e.fog,Ne.uDay.value=e.day};l(),n.add(t0());let u=(S,L,F)=>{for(let X of Oy(S.sort())){let V=X.mesh(Object.assign({still:1},F)),D=X.box3.getBoundingSphere(new Ki);D.radius+=3;for(let H of V.children)H.material.side=Le,X.sky&&(H.material.uniforms.uFog={value:4e-4}),!X.all&&(H.geometry.boundingSphere=D,H.frustumCulled=!0);n.add(V),X.all?i.water==null&&r.push(V):s.push({G:V,s:D,far:L})}},f=e.reach||3.6/e.fog;u(i.frame,f),i.fine&&u(i.fine,e.fine||90),i.weed&&u(i.weed,f,{sway:i.weedBase});let c=(i.mills||[]).map(S=>{let L=S.frame.sort().mesh();return L.lines.material.side=Le,L.position.set(S.x,S.y,S.z),L.rotation.order="YXZ",L.rotation.y=S.yaw||0,n.add(L),{G:L,m:S}});o.mesh.material.side=Le,n.add(o.mesh,a.root);let p=S=>{a.glow=1,S(),a.glow=0},x={tri:(...S)=>(p(()=>a.tri(...S)),x),quad:(...S)=>(p(()=>a.quad(...S)),x),get fc(){return a.fc},set fc(S){a.fc=S},line(){return x},poly(){return x}},_=(S,L,F,X)=>o.line(S,L,F,X),y=(S,L,F,X,V)=>{let D=S(L,0);for(let H=1;H<=F;H++){let O=H/F*vi,N=S(Math.cos(O)*L,Math.sin(O)*L);_(D,N,X,V),D=N}},d=(S,L,F)=>(X,V,D)=>[S+X,L+(D||0),F+V],g=(S,L,F,X)=>{let V=Math.cos(X),D=Math.sin(X);return(H,O,N)=>[S+H*V+(N||0)*D,L+O,F-H*D+(N||0)*V]};function T(S,L,F,X){let V=S.wake==null?1:S.wake,D=Fi(e.bg,S.col||e.lamp,.25+.75*V),H=S.y+(S.float?0:1.2),O=.42+.06*Math.sin(X*2+L),N=w=>(E,C)=>[S.x+E*Math.cos(w),H+C,S.z+E*Math.sin(w)],M=.9+4*V+F*34;tn(x,D,()=>{let w=O*.86,E=C=>[S.x+Math.cos(X*.5+C*vi/6)*w,H,S.z+Math.sin(X*.5+C*vi/6)*w];for(let C=0;C<6;C++)x.tri(E(C),E(C+1),[S.x,H+O*1.25,S.z]).tri(E(C),E(C+1),[S.x,H-O*1.25,S.z])});{let w=1.3+.5*(X*.5%1);ii(x,d(S.x,S.y+(S.float?-1:.1),S.z),w-.07,w+.07,0,24,D)}if(Te(x,[S.x,H+O*1.25,S.z],[S.x,H+M,S.z],.05+.13*F,Fi(e.bg,D,.35+.65*F),0,6),!!ke){for(let w=0;w<3;w++)y(N(X*.5+w*vi/6),O,14,D,1.8);y(d(S.x,S.y+(S.float?-1:.1),S.z),1.3+.5*(X*.5%1),20,D,1);for(let[w,E]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])_([S.x+w,H+.6,S.z+E],[S.x+w,H+M,S.z+E],Fi(e.bg,D,.35+.65*F),1+F)}}function A(S,L,F){let X=Fi(e.S&&e.S.gate||e.ink,e.lamp,L),V=S.up?d(S.x,S.y,S.z):g(S.x,S.y+S.r*.96,S.z,S.yaw),D=L>.5?x:a;ii(D,V,S.r*.93,S.r*1.03,.5,40,X);for(let H=0;H<12;H++){let O=H/12*vi+F*(.1+L*.5),N=(M,w)=>V(Math.cos(O+w)*M,Math.sin(O+w)*M);ve(D,[N(S.r*1.06,-.05),N(S.r*1.16,0),N(S.r*1.06,.05)],X)}if(L>.05)for(let H=0;H<5;H++){let O=S.r*.92*((H/5+F*.12)%1);ii(x,V,Math.max(0,O-.05),O,0,30,Fi(e.bg,X,L))}if(ke){for(let H=0;H<3;H++)y(V,S.r*(1-H*.07),40,X,1.6-H*.3);for(let H=0;H<12;H++){let O=H/12*vi+F*(.1+L*.5),N=Math.cos(O),M=Math.sin(O);_(V(N*S.r,M*S.r),V(N*S.r*1.12,M*S.r*1.12),X,1.6)}if(L>.05)for(let H=0;H<5;H++)y(V,S.r*((H/5+F*.12)%1),30,Fi(e.bg,X,L),.9)}}let b=t.props===!1?[]:i.props.map(S=>{let L=new nn,F=S.col||e.lamp;if(S.r){let V=(D,H)=>{let O=Math.PI*D/6,N=vi*H/10;return[Math.sin(O)*Math.cos(N)*S.r,Math.cos(O)*S.r,Math.sin(O)*Math.sin(N)*S.r]};L.fc=F;for(let D=0;D<6;D++)for(let H=0;H<10;H++)L.quad(V(D,H),V(D,H+1),V(D+1,H+1),V(D+1,H));for(let D of[(H,O)=>[H,O,0],(H,O)=>[0,H,O],(H,O)=>[H,0,O]])L.ring(D,S.r*1.005,16,F,0,1.2)}else if(S.cone)L.tube(0,-S.hy,0,S.hx*1.2,.03,S.hy*2,8,F,{w:1.1}).ring((V,D)=>[V,-S.hy*.1,D],S.hx*.7,8,F,0,1.4);else if(L.fc=F,L.box(0,-S.hy,0,S.hx*2,S.hy*2,S.hz*2,0,F,{w:1.2}),S.hx>.3)for(let V of[S.hz,-S.hz])L.line([-S.hx,-S.hy,V],[S.hx,S.hy,V],F);let X=L.sort().mesh();return X.lines.material.side=Le,X.matrixAutoUpdate=!1,n.add(X),X}),v=new wn,m=new ot,R=new ot(1,1,1);function B(S,L){if(S.r)L.matrix.compose(m.set(...S.c),v.set(...S.rot),R);else{let[F,X,V,D]=i.P.basis(S);L.matrix.set(F[0],X[0],V[0],D[0],F[1],X[1],V[1],D[1],F[2],X[2],V[2],D[2],0,0,0,1)}L.matrixWorldNeedsUpdate=!0}let U=(S,L,F)=>Math.abs(S-W.x)+Math.abs(L-W.z)<F,W=new ot;function I(S,L){let F=L*(S.v||.06),X=(S.x||0)+Math.cos(F)*S.r,V=(S.z||0)+Math.sin(F)*S.r,D=S.y+Math.sin(L*.2)*3,H=S.k||1,O=Math.cos(-F),N=Math.sin(-F),M=(tt,st,at)=>[X+tt*O+at*N,D+st,V-tt*N+at*O],w=16,E=tt=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+tt*.94)),.75)*(1-tt*.45),C=tt=>H*Math.sin(L*.9-tt*3)*1.2*tt*tt,z=19*H,G=e.S&&e.S.whale||e.whale,J=e.S&&e.S.belly||e.whale,$=null;for(let tt=0;tt<=w;tt++){let st=tt/w,at=z*(.45-st),rt=Math.max(.12,E(st)),mt=[];for(let ft=0;ft<12;ft++){let yt=ft/12*vi;mt.push(M(Math.cos(yt)*rt,Math.sin(yt)*rt*.86+C(st),at))}if($)for(let ft=0;ft<12;ft++){a.fc=ft>6&&ft<11?J:G;let yt=(ft+1)%12;a.quad($[ft],$[yt],mt[yt],mt[ft])}if(ke)for(let ft=0;ft<12;ft++)_(mt[ft],mt[(ft+1)%12],e.whale,.8),$&&ft%2===0&&_($[ft],mt[ft],e.whale,1);$=mt}let Q=C(1),Z=Q+Math.sin(L*.9-3.4)*1.3*H,j=-z*.55;a.fc=G;for(let tt of[1,-1]){let st=Math.sin(L*.7)*.8;if(a.quad(M(0,Q,j),M(tt*3.4*H,Z,j-2.6*H),M(tt*2.6*H,Z,j-1.6*H),M(0,Z*.6+Q*.4,j-1.2*H)).quad(M(tt*2.2*H,-1*H,z*.2),M(tt*5.6*H,(-2+st)*H,z*.05),M(tt*4.6*H,(-2+st)*H,-z*.03),M(tt*2.2*H,-1*H,z*.1)),!ke)continue;o.poly([M(0,Q,j),M(tt*3.4*H,Z,j-2.6*H),M(tt*2.6*H,Z,j-1.6*H),M(0,Z*.6+Q*.4,j-1.2*H)],e.whale,0,1.2);let at=Math.sin(L*.7)*.8;o.poly([M(tt*2.2*H,-1*H,z*.2),M(tt*5.6*H,(-2+at)*H,z*.05),M(tt*4.6*H,(-2+at)*H,-z*.03),M(tt*2.2*H,-1*H,z*.1)],e.whale,0,1.2)}}function P(S,L){let F=.5+.5*Math.sin(L*1.3+S.p),X=S.y+Math.sin(L*.4+S.p)*1.2,V=S.r*(.86+.2*F),D=S.r*(.95-.25*F),H=e.jelly,O=[[1,0],[.82,.5],[.45,.85],[0,1]],N=(M,w)=>{let E=w/14*vi;return[S.x+Math.cos(E)*V*O[M][0],X+D*O[M][1],S.z+Math.sin(E)*V*O[M][0]]};if(tn(x,H,()=>{for(let M=0;M<3;M++){a.fc=Fi(e.bg,H,.5+M*.18);for(let w=0;w<14;w++)x.quad(N(M,w),N(M,w+1),N(M+1,w+1),N(M+1,w))}}),ke)for(let[M,w]of[[1,0],[.82,.5],[.45,.85]])y(d(S.x,X+D*w,S.z),V*M,14,H,1);for(let M=0;M<7;M++){let w=M/7*vi,E=Math.cos(w),C=Math.sin(w);ke&&o.poly([[S.x,X+D,S.z],[S.x+E*V*.45,X+D*.85,S.z+C*V*.45],[S.x+E*V*.82,X+D*.5,S.z+C*V*.82],[S.x+E*V,X,S.z+C*V]],H,0,.8);let z=[];for(let G=0;G<=5;G++)z.push([S.x+E*V*(1-G*.1)+Math.sin(L*1.1+G+M)*.12*G,X-G*S.r*.5,S.z+C*V*(1-G*.1)+Math.cos(L*.9+G+M)*.12*G]);o.poly(z,Fi(e.bg,H,.7),0,ke?.6:1.6)}}function k(S,L){for(let F=0;F<S.n;F++){let X=S.a+L*S.v+F*.09+Math.sin(F*7)*.05,V=S.r+Math.sin(F*3.7)*1.8,D=(S.x||0)+Math.cos(X)*V,H=(S.z||0)+Math.sin(X)*V,O=S.y+Math.sin(F*5.1)*1.4+Math.sin(L+F)*.2,N=-Math.sin(X),M=Math.cos(X),w=.38,E=Math.sin(L*9+F)*.12,C=(z,G,J)=>[D+N*z+Math.cos(X)*J,O+G,H+M*z+Math.sin(X)*J];if(!ke){let z=C(w,0,0),G=C(0,.17,0),J=C(0,-.17,0),$=C(-w*.7,0,E);a.fc=F%5?e.fish:e.warm;for(let Q of[.07,-.07]){let Z=C(.05,0,Q);a.tri(z,G,Z).tri(G,$,Z).tri($,J,Z).tri(J,z,Z)}a.tri($,C(-w*1.2,.15,E*2),C(-w*1.2,-.15,E*2));continue}o.poly([C(w,0,0),C(0,.16,0),C(-w*.7,0,E),C(-w*1.2,.15,E*2),C(-w*1.2,-.15,E*2),C(-w*.7,0,E),C(0,-.16,0),C(w,0,0)],e.fish,0,1)}}return{root:n,live:o,parts:s,lit:h,tick(S,L,F,X,V,D=S){l(),Ne.uT.value=S,W.copy(F.position);let H=Math.min(1,L*1.6);for(let N=0;N<3;N++)h[N+1]+=((X.includes(N)?1:0)-h[N+1])*H;let O=X.length>0;h[4]+=((O||!i.lights.length?1:0)-h[4])*H,Ne.uLit.value=h;for(let N of s)N.G.visible=V?N.far>95:W.distanceTo(N.s.center)-N.s.radius<N.far;for(let N of r)N.visible=!V;for(let{G:N,m:M}of c)N.rotation.z=S*(M.v||.5);i.tick&&i.tick(S,L),o.begin(),a.begin(),i.lights.forEach((N,M)=>T(N,M,h[M+1],S)),i.gate&&!i.gate.hide&&A(i.gate,h[4],S);for(let N of i.rings||[])if(U(N.x,N.z,160)){let M=g(N.x,N.y,N.z,N.yaw);for(let w=0;w<3;w++){let E=N.r*(1-.12*((S*.8+w/3)%1));ii(x,M,E-.06,E,w?0:.16,28,e.lamp)}if(ke)for(let w=0;w<3;w++)y(M,N.r*(1-.12*((S*.8+w/3)%1)),26,e.lamp,1.4)}if(b.forEach((N,M)=>{let w=i.props[M];N.visible=U(w.c[0],w.c[2],110),N.visible&&B(w,N)}),i.whale)for(let N of[].concat(i.whale))I(N,S);for(let N of i.jelly||[])U(N.x,N.z,110)&&P(N,S);for(let N of i.fish||[])k(N,S);i.draw&&i.draw(o,D,e,{ring:y,flat:d,face:g,near:U,mix:Fi,fill:a,shine:x,dev:ke}),o.end(),a.end()},dispose(){n.traverse(S=>{S.geometry&&S.geometry.dispose(),S.material&&S.material.dispose()}),n.removeFromParent()}}}function h0(i){let t=new zl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Yr,n=new mn(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,o=new vn(r,r,{depthTexture:new $n(r,r,Bn)}),a=new hr(-s,s,s,-s,1,260),h=new ot,l=new ot,u=new ot,f=new ot(0,1,0),c=Ne.uLamp.value,p={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},x=P=>Object.assign({},p[P.mode==="swim"?"sea":P.pal.day?"day":"night"],P.pal.light);function _(P){Ne.uSun.value.set(...P.sun).normalize(),Ne.uSunC.value.set(...P.c),Ne.uSkyC.value.set(...P.sky),Ne.uGndC.value.set(...P.gnd)}function y(P){let k=Ne.uSun.value,S=s*2/r;l.crossVectors(f,k).normalize(),u.crossVectors(k,l),h.set(P.x,P.y,P.z);let L=Math.round(h.dot(l)/S)*S,F=Math.round(h.dot(u)/S)*S,X=h.dot(k);h.set(0,0,0).addScaledVector(l,L).addScaledVector(u,F).addScaledVector(k,X),a.position.copy(h).addScaledVector(k,130),a.up.set(0,1,0),a.lookAt(h),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Ne.uShOn.value=0,Ne.uSh.value=Kd,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Ne.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Ne.uSh.value=o.depthTexture,Ne.uShOn.value=1}function d(P,k){let S=(P.lamps||[]).map(L=>[Math.hypot(L[0]-k.x,L[2]-k.z),L]).sort((L,F)=>L[0]-F[0]);for(let L=0;L<6;L++){let F=S[L];F?c[L].set(...F[1],1.1*Math.min(1,Math.max(0,(70-F[0])/15))):c[L].set(0,-999,0,0)}}let g=null,T=null,A=null,b=null,v=1.5;function m(P){g&&g.dispose(),g=c0(P.w),e.add(g.root),T=P.w.pal,_(x(P.w)),b&&U(null),A&&R(A,T)}let R=(P,k)=>{P.look.uInk.value.setRGB(...k.hero),P.look.uBg.value.setRGB(...k.bg),P.look.uFace?P.look.uFace.value=.32:P.look.uTint.value=k.day?.25:1,P.bikeMat.color.setRGB(...k.lamp,en)};function B(P){A&&e.remove(A.root),A=P,e.add(P.root),T&&R(P,T)}function U(P){b&&e.remove(b.root),b=P,P&&(e.add(P.root),R(P,T))}function W(P,k,S,L){g.tick(S,L,n,k.lit,!1,P.space.time),ke||(d(P.w,P.b),y(P.b)),t.render(e,n)}return{gl:t,cam:n,world:m,base:x,light:_,meet:U,setHero:B,draw:W,size:(P,k,S)=>{v=Math.min(S,window.devicePixelRatio||1),t.setPixelRatio(v),t.setSize(P,k,!1),n.aspect=P/k,Ne.uRes.value.set(P/2,k/2),Ne.uPx.value=.62}}}var du=(i,t,e)=>Math.max(t,Math.min(e,i)),pu=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mo=(i,t)=>1-Math.exp(-i/t),mu=(i,t,e)=>i+(t-i)*e,ky={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},ql=.17;function u0(){let i={mid:null,yaw:0,pitch:ql,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=ql,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=pu(i.yaw+t),i.pitch=du(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-ql,o=Math.cos(r),a=[n*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+n*t.x],h=Math.hypot(...a);return h>1&&(a=a.map(l=>l/h)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=pu(i.yaw+du(pu(t.yaw-i.yaw),-1.4,1.4)*Mo(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(ql-i.pitch)*Mo(n,1.6))),i.y=t.air||t.mode==="swim"?mu(i.y,t.y,Mo(n,.08)):mu(i.y,t.y,Mo(n,.12))},i.place=(t,e,n,s,r)=>{let o=e.b,a=t.aspect<1,h=ky[o.mode],l=du((o.v-6)/10,0,1),u=i.yaw,f=i.pitch,c=(a?h[1]:h[0])+l*1.2;s&&(u=o.yaw+2.5+Math.sin(r*.13)*.35,f=.06,c=a?5.6:5),i.mid&&!s&&(c=a?4.5:3.1);let p=i.mid&&!s?[i.mid.x,i.mid.y+(a?1:1.12),i.mid.z]:[o.x,i.y+h[2],o.z],x=Math.cos(f),_=[p[0]-Math.sin(u)*x*c,p[1]+.3+Math.sin(f)*c,p[2]-Math.cos(u)*x*c],y=Math.min(e.w.P.clear(p,_),e.space.sight(p,_));i.k=Math.min(y,i.k+(y-i.k)*Mo(n,.35));let d=p.map((T,A)=>mu(T,_[A],i.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let g=[p[0]+Math.sin(u)*1.6,p[1]+.1,p[2]+Math.cos(u)*1.6];s&&(g=a?[p[0],p[1]-1.35,p[2]]:[p[0]+Math.cos(u)*1.55,p[1]-.1,p[2]-Math.sin(u)*1.55]),t.lookAt(...g),t.fov=(a?62:i.mid&&!s?46:52)+l*8,t.updateProjectionMatrix()},i}var f0={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function d0(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,o=u=>{n.delete(u.pointerId),s===u.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},a=i.canvas,h=i.stick.firstElementChild;a.addEventListener("pointerdown",u=>{if(i.on()){try{a.setPointerCapture(u.pointerId)}catch{}n.set(u.pointerId,[u.clientX,u.clientY]),u.pointerType!=="mouse"&&s===null&&u.clientX<innerWidth/2&&(s=u.pointerId,e.o=[u.clientX,u.clientY],i.stick.style.left=u.clientX+"px",i.stick.style.top=u.clientY+"px",h.style.transform="",i.stick.hidden=!1)}}),a.addEventListener("pointermove",u=>{let f=n.get(u.pointerId);if(f){if(u.pointerId===s){let c=(u.clientX-e.o[0])/52,p=(u.clientY-e.o[1])/52,x=Math.hypot(c,p);x>1&&(c/=x,p/=x),e.x=c,e.y=-p,h.style.transform=`translate(${c*40}px,${p*40}px)`}else{let c=3.4/Math.min(innerWidth,800);i.look(-(u.clientX-f[0])*c,(u.clientY-f[1])*c*.7)}n.set(u.pointerId,[u.clientX,u.clientY])}});for(let u of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(u,o);for(let[u,f]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(u,c=>{r=f,c.preventDefault()});i.button.addEventListener("contextmenu",u=>u.preventDefault());for(let u of["touchstart","touchmove"])a.addEventListener(u,f=>{i.on()&&f.preventDefault()},{passive:!1});addEventListener("keydown",u=>{if(!i.on()||u.ctrlKey||u.metaKey||u.altKey)return;let f=f0[u.code];!f||f==="act"&&u.target.closest&&u.target.closest("button")||(t[f]=1,u.preventDefault())}),addEventListener("keyup",u=>{let f=f0[u.code];f&&(t[f]=0)});let l=()=>{for(let u in t)t[u]=0;r=0;for(let u of[...n.keys()])o({pointerId:u})};return addEventListener("blur",l),document.addEventListener("visibilitychange",l),{calm:l,key:t,st:e,read(){let u=e.x+(t.d?1:0)-(t.a?1:0),f=e.y+(t.w?1:0)-(t.s?1:0),c=Math.hypot(u,f);c>1&&(u/=c,f/=c,c=1),c<.12&&(u=f=0);let p=t.slow?.3:1;return{x:u*p,y:f*p,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var wb=kn(jl()),Ab=kn(p0()),bb=kn(m0()),Sb=kn(g0()),Tb=kn(x0()),Eb=kn(v0()),Cb=kn(y0());var nc=i=>new ot(i[0],i[1],i[2]),Fn=(i,t,e,n)=>{let s=(r,o)=>{let a=r.clone().normalize(),h=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Ee().makeBasis(a,h,new ot().crossVectors(a,h))};return new wn().setFromRotationMatrix(s(nc(e),nc(n)).multiply(s(nc(i),nc(t)).transpose()))};function M0(i){let t=i.humanoid,e=g=>t.getNormalizedBoneNode(g),n=g=>t.getRawBoneNode(g),s=g=>g.getWorldPosition(new ot);i.scene.updateMatrixWorld(!0);let r={};for(let g of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[g]=s(n(g));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),h={},l=(g,T,A)=>{h[g]=T;let b=e(g);b&&b.quaternion.copy(A?h[A].clone().invert().multiply(T):T)},u=[1,0,0],f=[0,1,0],c=[0,0,1],p=g=>g.map(T=>-T),x=(g,T,A)=>g.map((b,v)=>b+(T[v]-b)*A),_=(g,T)=>g.map((A,b)=>A-T[b]),y=(g,T)=>[g[1]*T[2]-g[2]*T[1],g[2]*T[0]-g[0]*T[2],g[0]*T[1]-g[1]*T[0]];function d(g,T){l("hips",Fn(f,u,g.up,g.left)),l("spine",Fn(f,u,x(g.up,g.cu,.4),x(g.left,g.cl,.35)),"hips"),l("chest",Fn(f,u,x(g.up,g.cu,.8),x(g.left,g.cl,.7)),"spine"),l("upperChest",Fn(f,u,g.cu,g.cl),"chest");let A=y(g.hu,g.hf);l("neck",Fn(f,u,x(g.cu,g.hu,.5),x(g.cl,A,.5)),"upperChest"),l("head",Fn(f,u,g.hu,A),"neck");for(let[v,m,R]of[["left","L",1],["right","R",-1]]){let B=_(g["kn"+m],g["hi"+m]),U=_(g["an"+m],g["kn"+m]),W=g.left,I=p(f);l(v+"UpperLeg",Fn(I,u,B,W),"hips"),l(v+"LowerLeg",Fn(I,u,U,W),v+"UpperLeg"),l(v+"Foot",Fn(c,f,g["fw"+m],p(g["so"+m])),v+"LowerLeg"),l(v+"Toes",Fn(c,f,g["tw"+m],x(p(g["so"+m]),f,.2)),v+"Foot");let P=_(g["el"+m],g["sh"+m]),k=g["fd"+m],S=[R,0,0],L=[0,-R,0],F=y(P,k);Math.hypot(...F)<.04&&(F=y(P,g.cf));let X=Math.max(0,P[1]/.25+.2)*.45,V=_(g["sh"+m],g.che),D=V[0]*g.cf[0]+V[1]*g.cf[1]+V[2]*g.cf[2],H=x(x(g.cl.map(E=>E*R),g.cu,X-.06+(T.br||0)*.1),g.cf,D*3.2);l(v+"Shoulder",Fn(S,c,H,g.cf),"upperChest"),l(v+"UpperArm",Fn(S,L,P,F),v+"Shoulder"),l(v+"LowerArm",Fn(S,L,k,F),v+"UpperArm"),l(v+"Hand",h[v+"LowerArm"].clone(),v+"LowerArm");let O=T.open?.12:1;for(let E of["Index","Middle","Ring","Little"])for(let[C,z]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let G=e(v+E+C);G&&G.rotation.set(0,0,-R*z*O)}let N=e(v+"ThumbMetacarpal"),M=e(v+"ThumbProximal"),w=e(v+"ThumbDistal");N&&N.rotation.set(0,R*.35*O,-R*.25*O),M&&M.rotation.set(0,R*.55*O,0),w&&w.rotation.set(0,R*.6*O,0)}let b=((g.hiL[1]+g.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+g.pel[0]*o,a.y+b-r.leftUpperLeg.y,a.z+g.pel[2]*o)}return{N:e,RAW:n,wp:s,rest:r,legS:o,pose:d}}var _0=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var Hy=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Gy=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Vy=(i,t)=>{let e=0;for(let[n,s,r,o,a,h]of Hy){let l=Math.abs(t-n);l>180&&(l=360-l),e+=h*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?o:a),2))}return e};var w0=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Vy(t,Math.atan2(Math.abs(i)-.077,e-Gy(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*_0(.16,.26,t)*(1-_0(.56,.63,t))};var gu=Math.PI/2,si=(i,t,e)=>Math.max(t,Math.min(e,i)),Ps=(i,t,e)=>(e=si((e-i)/(t-i),0,1),e*e*(3-2*e)),sc=(i,t)=>Math.exp(-i*i/(2*t*t)),zi=(i,t,e,n,s=1.4,r=0)=>(o,a)=>{let h=o-i[0],l=a-i[1],u=Math.hypot(h,l)||1e-9,f=t[0]-i[0],c=t[1]-i[1],p=Math.hypot(f,c),x=Math.acos(si((h*f+l*c)/(u*p),-1,1))*57.3;if(x>=n||u>=p*s)return[0,0,0];let _=Math.cos(x/n*gu)**2,y=_*(u<p?Math.sin(u/p*gu)**1.5:Math.cos((u-p)/(p*(s-1))*gu)**1.2)*e*.001;return[-h/u*y,-l/u*y,u<p?r*.001*_*Math.sin(u/p*Math.PI):0]},An=(i,t,e,n)=>(s,r)=>{let o=sc(s-i[0],t)*sc(r-i[1],e)*.001;return[n[0]*o,n[1]*o,(n[2]||0)*o]},rs=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Xy={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Oi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],ic=Oi.length,Ui=Object.fromEntries(Oi.map((i,t)=>[i,t])),xu=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Wy=([i,t,e,n,s,r,o,a,h,l])=>{let u=Math.min(12.5,s*1e3),f=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),c=[.06,t-.016],p=[.058,r+.002];return{frontM:zi([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:zi([h-.004,l+.06],[h-.012,l+.002],5,34,1.35),corr:rs(zi([.002,a-.02],[o+.01,a],5.2,42,1.55),An([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:rs(zi([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),An([.004,t+.006],.006,.006,[0,0,.8])),palp:rs(An([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),An([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:rs(An([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),An([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),An([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),An([h,l],.014,.008,[-.4,-1,0])),lev:An([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:rs(zi(c,[s,r],u*.62,40,f(c),1.2),An([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:rs(zi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),An([.01,1.409],.006,.007,[1,1.6,.3])),ris:zi(p,[s,r],u*.42,30,f([.058,r])),dep:zi([s+.012,r-.034],[s,r],u*.36,24,1.25),depL:zi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:rs(An([0,r-.02],.012,.008,[0,3.4,1]),An([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,_)=>{let y=1-Ps(.012,.03,Math.hypot(x,(_-r)*1.6));return[-x*.3*y,-(_-r)*.18*y,1.6*.001*y*sc(x,.012)]},mass:rs(An([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,_)=>{let y=(1-Ps(.01,.022,Math.abs(x)))*sc(_-r,.007);return[0,-(_-r)*.38*y,-.4*.001*y]}),jaw:(x,_)=>{let y=Ps(r-.002,r-.03,_)*(1-Ps(.045,.07,Math.abs(x)));return[0,-6*.001*y,-1.2*.001*y]}}},Yy={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function qy(i,t){let e=1-si(i.mouth*1.6,0,1),n=Math.max(Ps(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(o,a)=>{t[Ui[o]]=a};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",si(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var _o=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function A0(i,t,e){let n=Xy[i.id],s=Yy[i.id];if(!n)return null;let r=i.n,o=t.attributes.position.array,a=t.attributes.normal.array,h=t.attributes.shade.array,l=t.attributes.si.array,u=t.attributes.mb.array,f=t.attributes.ma.array,c=t.attributes.sway.array,p=[],x=[];for(let C=0;C<r;C++){if(l[C*4]!==5||c[C])continue;let z=_o(h,C,255,210,200)?0:_o(h,C,220,211,220)?1:_o(h,C,255,255,255)?2:_o(h,C,200,154,154)?3:_o(h,C,240,232,232)?4:-1;z>=0&&(p.push(C),x.push(z))}let _=p.length;if(!_)return null;let y=(C,z)=>i.lo[z]+o[C*3+z]/65535*(i.hi[z]-i.lo[z]),d=p.map(C=>y(C,0)),g=p.map(C=>y(C,1)),T=p.map(C=>y(C,2)),A=[];for(let C=0;C<_;C++)!x[C]&&T[C]>-.02&&a[p[C]*3+2]>20&&A.push(C);let b=(C,z)=>{let G=0,J=0;for(let $ of A){let Q=(d[$]-C)**2+(g[$]-z)**2+4e-6,Z=1/(Q*Q);G+=Z*T[$],J+=Z}return G/J},v=.004,m=Wy(n),R=Oi.map(()=>[]);for(let C=0;C<_;C++){let z=d[C],G=g[C],J=T[C];if(J<-.045||x[C]===4)continue;let $=Ps(-.045,-.01,J),Q=null,Z=0;Oi.forEach((j,tt)=>{if(!(x[C]===1&&j!=="palp"&&j!=="orb"&&j!=="lev"))for(let st of[1,-1]){let at=Ps(-.004,.004,st*z)*$;if(!at)continue;let rt=m[j](st*z,G),mt=rt[0]*st*at*xu[tt],ft=rt[1]*at*xu[tt];Math.abs(mt)+Math.abs(ft)+Math.abs(rt[2])<2e-5||(Q===null&&(Q=J>0?(b(z+v,G)-b(z-v,G))/(2*v):0,Z=J>0?(b(z,G+v)-b(z,G-v))/(2*v):0),R[tt].push(C,st>0?0:1,mt,ft,rt[2]*at*xu[tt]+si(Q,-1.5,1.5)*mt+si(Z,-1.5,1.5)*ft))}})}let B=R.map(C=>Float32Array.from(C)),U=new Float32Array(_*3),W=new Float32Array(_*3);p.forEach((C,z)=>{for(let G=0;G<3;G++)U[z*3+G]=u[C*3+G]/127*i.mo,W[z*3+G]=f[C*3+G]/127*i.mo});let I=new e(new Float32Array(r*3),3);I.setUsage(35048),t.setAttribute("mb",I);let P=[];{let C=p[0],z=C;for(let G of p)G>z+40&&(P.push([C*3,(z-C+1)*3]),C=G),z=G;P.push([C*3,(z-C+1)*3])}let k=new Float32Array(ic),S=new Float32Array(ic),L=new Float32Array(_*3),F={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},X=Math.min(1,(n[3]/.014)**1.5),V=Oi.map(C=>(s.g[C]||1)*(C==="palp"?X:1)),D=Oi.map(C=>s.r[C]||0),H=Oi.map(C=>s.lr&&s.lr[C]||[1,1]),O=s.r.close||0,N=Oi.map(C=>s.e&&s.e[C]||0),M=r*7%10,w=0,E=(C,z)=>{L.fill(0);let G=[0,0],J=1-w;for(let Z=0;Z<2;Z++)G[Z]=si(O*J+C[Ui.orb]*.42+C[Ui.palp]*.22-C[Ui.lev]*.15,-.12,1)*(1-z)+z;let $=C[Ui.jaw]*.84;for(let Z=0;Z<_;Z++){let j=d[Z]>0?G[0]:G[1];for(let tt=0;tt<3;tt++)L[Z*3+tt]=U[Z*3+tt]*j+W[Z*3+tt]*$;x[Z]===4&&(L[Z*3+2]=-.0024-.0016*Math.max(0,j))}for(let Z=0;Z<ic;Z++){let j=C[Z];if(j<.004)continue;let tt=B[Z],st=Math.min(1.5,j*H[Z][0]),at=Math.min(1.5,j*H[Z][1]);for(let rt=0;rt<tt.length;rt+=5){let mt=tt[rt]*3,ft=tt[rt+1]?at:st;L[mt]+=tt[rt+2]*ft,L[mt+1]+=tt[rt+3]*ft,L[mt+2]+=tt[rt+4]*ft}}let Q=I.array;for(let Z=0;Z<_;Z++){let j=p[Z]*3;Q[j]=L[Z*3],Q[j+1]=L[Z*3+1],Q[j+2]=L[Z*3+2]}I.clearUpdateRanges();for(let[Z,j]of P)I.addUpdateRange(Z,j);I.needsUpdate=!0};return{now:S,count:_,names:Oi,write:E,drive(C,z){for(let J in F)F[J]=si(C[J]||0,0,1);qy(F,k),M+=z,w+=(si(F.ef*1.3+F.joy+F.grit+F.wow,0,1)-w)*(z>0?Math.min(1,z*4):1);let G=1+.07*Math.sin(M*31)*F.ef;for(let J=0;J<ic;J++){let $=si((k[J]*V[J]+N[J]*F.ef)*1.2*(J===Ui.mass||J===Ui.palp?G:1)+D[J]*(1-.6*w)*(J===Ui.zyg?1-F.ef:1),0,1.4),Q=$>S[J];S[J]+=($-S[J])*(z>0?Math.min(1,z*(J===Ui.jaw?22:Q?12:4)):1)}E(S,si(C.blink||0,0,1))}}}var yi=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])yi.push(i+t);var rc=yi.length,os={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){os[i+"Shoulder"]="upperChest",os[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])os[i+t]=i+e}function Qy(i){let t={},e=new Pn;for(let s of yi){let r=t[s]=new Pn,o=i[s],a=os[s]?i[os[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(os[s]?t[os[s]]:e).add(r)}let n=M0({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{n.pose(s,r),e.updateMatrixWorld(!0),yi.forEach((a,h)=>{let l=t[a].matrixWorld.elements,u=i[a],f=h*12;for(let c=0;c<3;c++){let p=l[c],x=l[4+c],_=l[8+c];o[f+c*4]=p,o[f+c*4+1]=x,o[f+c*4+2]=_,o[f+c*4+3]=l[12+c]-(p*u[0]+x*u[1]+_*u[2])}})}}var yu=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${rc*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,b0=yu+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,jy=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,S0=jy+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Jy=yu+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Ky="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Zy={uKey:{value:new ot(-.38,.66,.65)},uKeyC:{value:new ot(.86,.8,.8)},uAmb:{value:new ot(.2,.2,.27)},uRim:{value:new ot(.1,.12,.3)},uFog:{value:0},uFogC:{value:new ot},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Ee},uSd:{value:null},uSdM:{value:new Ee}},$y=["haru","mio","tou"];function tM(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.si.array,a=i.attributes.sw.array,h=i.attributes.sway.array,l=i.attributes.glow.array,u=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),f=(p,x,_,y)=>u(1-Math.abs(p-x)/(p<x?_:y)),c=t.joints;for(let p=0;p<e;p++){if(h[p]||l[p]>50)continue;let x=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),_=r[p*3+2]/127;["left","right"].forEach((y,d)=>{let g=yi.indexOf(y+"UpperLeg"),T=g+1,A=0;for(let W=0;W<4;W++)(o[p*4+W]===g||o[p*4+W]===T)&&(A+=a[p*4+W]/255);if(A<.3)return;let b=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),v=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round($y.includes(t.id)?0:w0(b,x,v)*127);let m=c[y+"UpperLeg"][1],R=c[y+"LowerLeg"][1],B=c[y+"Foot"][1];[W=>f((m-W)/(m-R),.52,.42,.4)*u(_*.9+.45),W=>f((m-W)/(m-R),.6,.28,.34)*u(-_*.9+.35),W=>f((R-W)/(R-B),.27,.22,.42)*u(-_*.8+.5)].forEach((W,I)=>{let P=W(x)*A;P>n[p*4+1]/127&&(n[p*4]=d*4+I,n[p*4+1]=Math.round(Math.min(1,P)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(W(x+.01)-W(x-.01))/.02*A/20))*127))})})}return n}function eM(i,t){let e=t.n,n=new Int8Array(e*2),s=v=>i.attributes[v].array,r=s("position"),o=s("normal"),a=s("si"),h=s("sw"),l=s("shade"),u=s("sway"),f=s("glow"),c=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let x=(v,m)=>t.lo[m]+r[v*3+m]/65535*(t.hi[m]-t.lo[m]),_=v=>l[v*3]<<16|l[v*3+1]<<8|l[v*3+2],y=new Uint8Array(e),d=new Map;for(let v=0;v<e;v++){let m=0;for(let I=1;I<4;I++)h[v*4+I]>h[v*4+m]&&(m=I);let R=y[v]=a[v*4+m],B=x(v,1);if(u[v]||f[v]||l[v*3]>250&&l[v*3+1]<216)continue;let U=_(v),W=d.get(U)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(U,W),R===3&&W.chest++,W.y1=Math.max(W.y1,B),B>.3&&B<.5&&W.shin++,B>.3&&(W.y0=Math.min(W.y0,B)),R>5&&R<9&&(W.x1=Math.max(W.x1,Math.abs(x(v,0))))}let g=[...d.entries()].sort((v,m)=>m[1].chest-v[1].chest)[0];if(!g)return n;let T=g[1],A=v=>v>5&&v<9||v>13&&v<17,b=v=>v===10||v===11||v===18||v===19;for(let v=0;v<e;v++){let m=d.get(_(v)),R=y[v];if(!m||u[v]||f[v])continue;let B=x(v,0),U=x(v,1),W=o[v*3+2]/127,I=_(v)===g[0],P=0,k=0;if(A(R)){let S=Math.max(0,Math.min(1,(Math.abs(B)-.17)/(T.x1-.17)));P=(T.x1>.42?Math.sin(Math.PI*S):S)*p.top,k=B>0?1:-1}else if(I&&R<4)P=(.3+.7*c((1.15-U)/.32))*c((1.34-U)/.1)*(1-c(W*2)*c((U-.95)/.08))*p.top;else if(m.y1>.8&&(!I||T.shin>9)&&(b(R)||R===0)&&U>.03){let S=m.shin>9?.1:m.y0;P=(m.shin>9?.55:.25+.75*c((.8-U)/Math.max(.05,.8-S)))*c((.74-U)/.14)*c((U-.08)/.1)*p.leg,k=.5}n[v*2]=Math.round(Math.min(1,P)*127),n[v*2+1]=Math.round(k*127)}return n}var vu={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function T0(i,t){let e={},n=null;async function s(h,l,u){let f=await fetch(h);if(!f.ok)throw new Error("lite.bin "+f.status);let c=new Uint8Array(await f.arrayBuffer());c[0]===31&&c[1]===139&&(c=new Uint8Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(c.buffer),x=p.getUint32(0,!0),_=JSON.parse(new TextDecoder().decode(c.subarray(4,4+x))),y=4+x;for(let d of _){let g=c.slice(y+d.at,y+d.at+d.bin).buffer,T=0,A=(P,k)=>{let S=new P(g,T,k);return T+=S.byteLength,S},b=new yn,v=d.n,m=(P,k,S,L)=>b.setAttribute(P,new Qe(k,S,L)),R=A(Uint16Array,d.ni);b.setIndex(new Qe(R,1)),m("position",A(Uint16Array,v*3),3,!0),m("uv",A(Uint16Array,v*2),2,!0),m("normal",A(Int8Array,v*3),3,!0);let B=A(Int8Array,v*12);["mb","ma","mh","ms"].forEach((P,k)=>{let S=new Int8Array(v*3);for(let L=0;L<v;L++)for(let F=0;F<3;F++)S[L*3+F]=B[L*12+k*3+F];m(P,S,3,!0)}),m("sway",A(Uint8Array,v),1,!0),m("shade",A(Uint8Array,v*3),3,!0),m("line",A(Uint8Array,v*3),3,!0),m("glow",A(Uint8Array,v),1,!0),m("si",A(Uint8Array,v*4),4,!1),m("sw",A(Uint8Array,v*4),4,!0),b.setAttribute("mu",new Qe(tM(b,d),4,!0)),b.setAttribute("fl",new Qe(eM(b,d),2,!0));let U=A0(d,b,Qe),W=await createImageBitmap(new Blob([c.slice(y+d.at+d.bin,y+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),I=new cn(W);I.flipY=!1,I.colorSpace=ni,I.anisotropy=4,I.generateMipmaps=!0,I.minFilter=Pi,I.needsUpdate=!0,e[l||d.id]={h:d,g:b,t:I,face:U},n=n||Qy(d.joints),u&&u(Object.keys(e).length/_.length)}return _}let r=await s(i,"",t),o=yu+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(h=>h.id),skin(h,l,u){let f=Object.assign({},h.U,{uK:{value:l},uLn:{value:u}});return new je({uniforms:f,vertexShader:o,fragmentShader:a,side:u?Ve:Le})},has:h=>!!e[h],add:(h,l)=>s(h,l),drop(h){let l=e[h];l&&(l.g.dispose(),l.t.dispose(),delete e[h])},make(h){let{h:l,g:u,t:f,face:c}=e[h],p=l.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(p,yi,os,l.joints,l.h):null,_=Array.from({length:rc*3},()=>new de),y=new Float32Array(rc*12),d=Array.from({length:4},()=>new de(0,0,0,.112)),g=[new de,new de],T=(L,F)=>{let X=yi.indexOf(L)*12,V=l.joints[L],D=y,H=O=>D[X+O*4]*V[0]+D[X+O*4+1]*V[1]+D[X+O*4+2]*V[2]+D[X+O*4+3];F.x=H(0),F.y=H(1),F.z=H(2)},A=Object.assign({map:{value:f},uB:{value:_},uLo:{value:new ot(...l.lo)},uSz:{value:new ot(...l.hi.map((L,F)=>L-l.lo[F]))},uSw:{value:new ot},uAt:{value:new ot},uGr:{value:0},uWf:{value:0},uLm:{value:new ot},uMo:{value:new de},uSm:{value:new ot},uCm:{value:new ot},uCt:{value:new ot},uMu:{value:Array.from({length:8},()=>new de(0,0,0,0))},uTeam:{value:new ot(1,1,1)},uFlu:{value:new de(...vu[p]||vu.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new de},uSoft:{value:l.soft||0},uMir:{value:new ot},uLg:{value:d},uFw:{value:new de(0,1,0,0)},uFa:{value:new ot},uTo:{value:g}},Zy),b=L=>new je(Object.assign({uniforms:A},L)),v=new gn,m=new yn;for(let L in u.attributes)m.setAttribute(L,u.attributes[L]);m.setIndex(u.index),m.setDrawRange(0,l.nl);let R=new Oe(u,b({vertexShader:b0,fragmentShader:S0,side:Le})),B=new Oe(m,b({vertexShader:Jy,fragmentShader:Ky,side:Ve}));for(let L of[R,B])L.frustumCulled=!1,v.add(L);R.renderOrder=1,B.renderOrder=2;let U=new Oe(u,b({vertexShader:b0,fragmentShader:S0,side:Le,defines:{MIR:1},depthWrite:!1,depthFunc:sr,blending:Va,blendSrc:qa,blendDst:Ya,blendSrcAlpha:Xa,blendDstAlpha:Wa}));U.frustumCulled=!1,U.renderOrder=.5,U.visible=!1,v.add(U);let W=new ot,I=new ot,P=new ot,k=null,S=0;return{id:p,G:v,body:R,mir:U,face:c,h:l.h*(x?globalThis.LightPeople.legs(p,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:B,U:A,bone:(L,F)=>{let X=yi.indexOf(L)*12,V=l.joints[L],D=y,H=O=>(D[X+O*4]*V[0]+D[X+O*4+1]*V[1]+D[X+O*4+2]*V[2]+D[X+O*4+3])*l.h;return(F||new ot).set(H(0),H(1),H(2)).add(A.uAt.value)},set(L,F,X){let V=X.weight;{let w=vu[p];if(w){let E=Math.min(1,.45*(X.ef||0)+.7*(X.tire||0))*w[4];A.uFlk.value+=(E-A.uFlk.value)*Math.min(1,(X.dt||0)/w[5])}}n(L,{open:!1,br:(X.br||0)-.3+(V&&V.br||0)},y),x&&x(y);for(let w=0;w<rc*3;w++)_[w].fromArray(y,w*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((w,E)=>T(w,d[E])),T("spine",g[0]),T("upperChest",g[1]),A.uAt.value.set(F[0],F[1],F[2]);{let w=X.bb||0,E=X.ex||0;A.uBr.value.set(.009*w,.02*w,.0042*w-.003*E,.0035*w)}if(c?(A.uMo.value.set(1,0,0,0),X.near===!1?c.skip=1:(c.drive({ef:X.ef||0,tire:X.tire||0,mouth:X.mouth,joy:X.smile,grit:X.grit||0,wow:X.wow||0,blink:X.lid===void 0?X.blink:X.lid},c.skip?0:Math.min(.05,X.dt||0)),c.skip=0)):A.uMo.value.set((X.blink||0)*l.mo,(X.mouth||0)*l.mo,(X.smile||0)*l.mo,(X.fight||0)*l.mo),V){A.uSm.value.fromArray(V.hair.out[0]),A.uSw.value.fromArray(V.hair.out[1]),A.uCm.value.fromArray(V.cloth.out[0]),A.uCt.value.fromArray(V.cloth.out[1]),V.mu.forEach((w,E)=>A.uMu.value[E].fromArray(w)),A.uFw.value.fromArray(V.flow),A.uFa.value.fromArray(V.flap);return}let D=Math.min(.05,X.dt||0),H=L.pel[1];if(k!=null&&D){let w=(H-k)/D;P.set(0,-(w-S)*.012,0),S+=(w-S)*Math.min(1,D*20)}else P.set(0,0,0);k=H,P.y=Math.max(-.12,Math.min(.12,P.y-S*.05));let O=X.wind||[0,0,0];P.x+=O[0],P.y+=O[1],P.z+=O[2],I.addScaledVector(P.sub(W).multiplyScalar(130).addScaledVector(I,-12),D),W.addScaledVector(I,D),W.length()>.6&&W.setLength(.6),A.uSw.value.copy(W),A.uSm.value.copy(W).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(W.x,W.z),A.uSw.value.y-=.12*Math.hypot(W.x,W.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var Ib=kn(wo()),Pb=kn(E0()),Lb=kn(C0()),Db=kn(R0()),Bb=kn(I0());var P0={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},L0={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},D0={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var B0={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},N0=(i,t)=>{let e={H:t.H};for(let n in B0[i])e[n]=+(B0[i][n]*(t[n]||1)).toFixed(4);return e};var nM=["taku","sou","kai"],iM=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],sM=i=>nM.includes(i)?"m":iM.includes(i)?"f":"";var F0={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:.985,tor:1.02,arm:1.03,sh:1.13},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},uc=Object.fromEntries(Object.keys(F0).map(i=>[i,N0(sM(i),F0[i])])),z0={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},U0={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},O0={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},k0={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},H0={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},G0={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},bn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Mi=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Mu={taku:{...bn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Mi(.13,.1,.26)},sou:{...bn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Mi(.09,.06,.2)},kai:{...bn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Mi(.13,.1,.24)},nagi:{...bn,sp:[0,1,0],ch:[0,.999,-.045],hd:[.03,.998,.03],tw:.04,hy:.1,aL:[.34,-.93,-.1],fL:[.12,-.95,.28],aR:[-.34,-.93,-.1],fR:[-.12,-.95,.28],tL:[.13,-.99,.01],sL:[.1,-.99,-.06],dL:[.24,0,.97],eL:[.24,0,.97],tR:[-.13,-.99,.01],sR:[-.1,-.99,-.06],dR:[-.24,0,.97],eR:[-.24,0,.97]},ren:{...bn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...bn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...bn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...bn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Mi(.09,.06,.2)},mio:{...bn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Mi(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...bn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Mi(.1,.07,.2)},tomo:{...bn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Mi(.08,.05,.22)},shino:{...bn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Mi(.05,.03,.16)},ritsu:{...bn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Mi(.08,.05,.16)},maki:{...bn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Mi(.14,.11,.26)}},fc={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Ar=Math.PI*2;var V0=(i,t)=>i.map((e,n)=>e-t[n]),rM=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],_u=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},X0=240,dc=44,oM=[.13,.14,.17],aM=[.62,.65,.7];function W0(i,t,e,n,s,r){r&&(s=n,n=oM);let o=r?.64:1,a=r?aM:n,h=r?.16:.55,l=(c,p,x,_)=>i.line(c,p,_||n,(x||1)*o),u=t.dir([1,0,0]),f=(c,p)=>c.map((x,_)=>x+u[_]*p);for(let c of[t.rear,t.front]){let p=t.dir([0,1,0]),x=t.dir([0,0,1]),_=(y,d,g)=>c.map((T,A)=>T+(p[A]*Math.cos(y)+x[A]*Math.sin(y))*d+u[A]*g);for(let y=0;y<dc;y++){let d=y/dc*Ar,g=(y+1)/dc*Ar;l(_(d,t.radius,0),_(g,t.radius,0),1.7),y%2===0&&l(_(d,t.radius-.045,0),_(g+Ar/dc,t.radius-.045,0),.7,a)}for(let y=0;y<10;y++){let d=t.spin+y/10*Ar,g=y%2?.03:-.03;l(_(d,.02,g),_(d,t.radius-.045,0),h,a)}}for(let[c,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])l(c,p,2.4,s);l(t.seatTop,t.tail.map((c,p)=>(c+t.nose[p])/2),1.6);for(let c of[.045,-.045])l(f(t.bb,c*.7),f(t.rear,c),1.2,s),l(f(t.seatTop,c*.4),f(t.rear,c),1.2,s),l(f(t.headLow,c*.8),f(t.front,c),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),l(t.headTop,t.stem,1.8),l(t.barL,t.barR,1.7);for(let c of["L","R"])l(t["bar"+c],t["hood"+c],1.9),l(t["hood"+c],t["lever"+c],1.9),l(t["lever"+c],t["drop1"+c],1.2),l(t["drop1"+c],t["drop2"+c],1.7),l(t.stem,t["pad"+c],.9),l(t["pad"+c],t["aero"+c],1.3),l(t["aero"+c],t["tip"+c],1.3);{let c=_u(V0(t.armL,t.armR)),p=_u(rM(u,c)),x=.082,_=f(t.bb,-.05);for(let y=0;y<16;y++){let d=g=>_.map((T,A)=>{let b=_u(V0(c,u.map(v=>v*c.reduce((m,R,B)=>m+R*u[B],0))));return T+(b[A]*Math.cos(g)+p[A]*Math.sin(g))*x});l(d(y/16*Ar),d((y+1)/16*Ar),1)}l(_,f(t.rear,-.05),.6)}for(let c of["L","R"])l(t["bb"+c],t["arm"+c],2),l(t["arm"+c],t["pedal"+c],2.2);l(t.bbL,t.bbR,1.6)}var pc=Math.PI/180,lM=(i,t,e)=>Math.max(t,Math.min(e,i)),Sn=(i,t,e)=>i+(t-i)*e,cM=i=>(i=lM(i,0,1),i*i*(3-2*i)),Ao=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},wu=i=>[0,Math.cos(i*pc),Math.sin(i*pc)];function Y0(i,t){let e=cM((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:wu(Sn(3,9,e)),ch:wu(Sn(1,7,e)),hd:wu(Sn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*pc),Math.sin(a*pc)],r={L:[Sn(24,74,e),Sn(30,86,e)],R:[Sn(6,-24,e),Sn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[h,l]=r[o],u=s(a,h-l+72-20*e);n["t"+o]=Ao(s(a,h)),n["s"+o]=Ao(s(a,h-l)),n["d"+o]=n["e"+o]=Ao(u),n["p"+o]=0,n["y"+o]=0;let f=Math.sin(t*9+a)*.06*(1-e);n["a"+o]=Ao([a*Sn(.85,.42,e),Sn(.12,-.75,e)+f,a>0?Sn(0,-.5,e):Sn(.1,.6,e)]),n["f"+o]=Ao([a*Sn(.7,.05,e),Sn(.3,-.05,e),Sn(.35,.9,e)]),n["g"+o]=0}return n}var j0=window.LightJoints,Au=window.LightGait,br=window.LightStride,hM=window.LightStand,mc=window.LightWeight,Ls=window.LightPeople,uM=window.TriCore,ri=window.TriBike,bo=window.TriSwim,To=window.TriBody,_i=window.TriMuscle,fM={...P0,...k0},dM={...L0,...H0},pM={...D0,...G0},{clamp:Sr,mix:vc,ss:bu,soft:kb,sub:So,add:Su,len:gc,reach:mM}=uM,gM={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...O0},q0=[["L","left",1],["R","right",-1]],Tu=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],o=t[s];n[s]=r==null?o:typeof o=="number"?vc(r,o,e):o.map((a,h)=>vc(r[h],a,e))}return n};Ls.TABLE.asa=Ls.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in uc)Ls.TABLE[i]={body:{...uc[i]},...U0[i]},To.MADE[i]=z0[i];var Eu=i=>Object.assign({},Ls.get(i,"body"),To.BASE,To.MADE[i]);function Q0(i,t){let e=Object.assign(Eu(i),t||{});return Object.assign(Ls.TABLE[i].body,e,To.girths(e)),To.body(e)}async function J0(i){let t=await T0(i),e={};for(let n of t.ids)e[n]=Q0(n);return{ids:t.ids,body:n=>e[n],flesh:Eu,shape:(n,s)=>e[n]=Q0(n,s),make:n=>_M(t,n,e[n])}}var xM=(i,t,e,n)=>{if(!Mu[i])return hM.joints(i==="asa"?"rina":i,t,e,n);let s=Ls.sway(Mu[i],i,n),r=Object.assign({},s,{ch:[s.ch[0],s.ch[1],s.ch[2]-.012*e],br:.25*e});return j0.joints({q:r,yaw:t,bank:0},[0,0,0])},vM=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,yM=`${au}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${ke?"":`{${vM}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,xc=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],MM=i=>{i=Sr(i,2,6.5);let t=0;for(;t<xc.length-2&&i>xc[t+1][0];)t++;let[e,n]=xc[t],[s,r]=xc[t+1];return Math.min(1,vc(n,r,(i-e)/(s-e))/br.stepLen(i))};function _M(i,t,e){let n=i.make(t),s=n.h,r=new gn,o=new Float32Array(_i.N*2),a={uInk:{value:new ce(1,1,1)},uBg:Ne.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ce(1,.36,.12)},uAct:{value:o}},h=Eu(t),l=n.body.geometry.toNonIndexed(),u=l.attributes.position,f=u.count,c=l.attributes.si.array,p=l.attributes.sw.array,x=l.attributes.normal.array,_=l.attributes.mu.array,y=n.U.uLo.value,d=n.U.uSz.value,g=new Float32Array(f*3);for(let E=0;E<f;E++){let C=0;for(let j=1;j<4;j++)p[E*4+j]>p[E*4+C]&&(C=j);let z=y.x+u.getX(E)*d.x,G=y.y+u.getY(E)*d.y,J=y.z+u.getZ(E)*d.z,$=l.attributes.sway.array[E]>0,[Q,Z]=$?[0,0]:_i.where(z,G,J,x[E*3+2]/127,x[E*3+1]/127,yi[c[E*4+C]]);g[E*3]=E%3,g[E*3+1]=Q+(z<0?_i.N:0),g[E*3+2]=Z,Q===8&&Z>0&&(_[E*4]=(z>0?0:4)+3,_[E*4+1]=Math.round(Z*127))}l.setAttribute("cm",new Qe(g,3)),l.deleteAttribute("line");let T=n.body.material,A=new je({uniforms:Object.assign({},T.uniforms,Ne,a),side:Le,fragmentShader:yM,vertexShader:`attribute vec3 cm;uniform float uAct[${_i.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+T.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(fc[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(fc[t]?".036":".055")+",q.z)*step("+(fc[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),b=new Oe(l,A);b.frustumCulled=!1,r.add(b);let v={color:new ce(1,1,1)},m=new Mr(X0);r.add(m.mesh),m.mesh.visible=!1;let R=new ce,B=Au.create({},s),U=br.create(fM[t]||{},s),W=mc.create(gM[t],Ls.get(t,"wear")),I=_i.create(),P=ri.create(dM[t],s),k=bo.create(pM[t],s),S=U.st.len||1;br.stand(U,0),br.go(U);let L=0,F=2,X="",V=0,D={k:0},H=new ot,O=E=>n.bone(E,H).toArray(),N=(E,C,z)=>j0.joints({q:E,yaw:C,lo:E.lo,bank:-(z||0)},[0,0,0]),M=uc[t]?3:2;function w(E,C,z,G){let J=Su(C,E.hiL.map((Z,j)=>(Z+E.hiR[j])/2*s)),$={dt:0,wind:z.wind,lid:z.lid,blink:z.blink,smile:z.smile},Q=C;for(let Z=0,j=G?M:1;Z<j;Z++){n.set(E,Q,$);let tt=O("leftUpperLeg"),st=O("rightUpperLeg");if(Q=Q.map((at,rt)=>at+J[rt]-(tt[rt]+st[rt])/2),G)for(let[at,rt]of q0){let mt=O(rt+"UpperArm"),ft=O(rt+"LowerArm"),yt=O(rt+"Hand"),Dt=J.map((Gt,vt)=>Gt-(tt[vt]+st[vt])/2),zt=Su(mt,Dt),et=So(E["el"+at],E["sh"+at]),[Rt,It]=mM(zt,G[at],gc(So(ft,mt)),gc(So(yt,ft)),et);E["el"+at]=Su(E["sh"+at],Rt,.25),E["fd"+at]=It}}return n.set(E,Q,z),Q}{let E=[0,1].map(C=>{let z=ri.create({},s);for(let j=0;j<90;j++)ri.step(z,{v:9,lean:C},.05);let G=ri.body(z,ri.pose(z),{unit:1,at:[0,0,0]});w(G,[0,0,0],{dt:0});let J=O("leftUpperArm"),$=O("rightUpperArm"),Q=O("leftLowerArm"),Z=O("leftHand");return{sh:[(J[0]-$[0])/2/s,((J[1]+$[1])/2-ri.GEOM.bb)/s,(J[2]+$[2])/2/s],ua:gc(So(Q,J))/s,fa:gc(So(Z,Q))/s}});ri.tune(P,E[0].sh,E[1].sh,E[0].ua,E[0].fa)}return{id:t,root:r,look:a,bikeMat:v,body:e,act:I.act,bike:P,run:U,get hit(){return X},get stroke(){return k.ph},head:()=>n.bone("head"),bone:E=>n.bone(E),set(E,C,z){X="";let G=E.yaw,J=Math.sin(G),$=Math.cos(G),Q=[E.x,E.y,E.z];L+=((E.air?1:0)-L)*(1-Math.exp(-z/.07)),(F-=z)<-.14&&(F=2+Math.random()*3);let Z={dt:z,wind:[0,0,0],blink:F<0?1:0,lid:F<0?1:0,smile:E.joy?.7:.15,mouth:0,ef:0};if(m.mesh.visible=E.mode==="bike",E.mode==="bike"){let j=Math.tan(Sr(E.tilt||0,-1,1)),tt=!E.coast&&!E.air&&!E.dash&&j>(D.k>.5?.04:.08)&&E.v<9&&E.v>.8?1:0;D.k=tt,ri.step(P,{v:E.v,lean:E.dash?1:0,stand:tt,coast:E.coast,air:E.air},z);let st=ri.pose(P),at={yaw:G,bank:E.bank||0,slope:j},rt=ri.body(P,st,{unit:1,at:[0,0,0],...at}),mt=ri.parts(P,{at:Q,...at});Z.wind=[-J*E.v*.035,.012*E.v,-$*E.v*.035],w(rt,Q,Z,{L:mt.wristL,R:mt.wristR}),_i.rest(I,z);let ft=v.color.getRGB(R,en).toArray(),yt=a.uInk.value.toArray();m.begin(),W0(m,mt,0,ft,yt.map((Dt,zt)=>vc(Dt,ft[zt],.45)),!ke),m.end()}else if(E.mode==="swim"){let j=Math.sin(C*1.7)*.05;E.dash&&!k.one&&k.push<.6&&bo.pull(k),bo.step(k,{v:E.v,under:E.surf?0:1,push:E.dash?1:Sr(E.v/3.4,0,.85)},z);let tt=bu(k.sp),st=bo.body(k,bo.pose(k,{}),{unit:1,at:[0,0,0],yaw:G,pitch:E.pitch||0,bank:E.bank||0});k.hit&&E.surf&&(X=k.hit),Z.wind=[-J*E.v*.05+$*j,.07*(1-tt)-(E.vy||0)*.05,-$*E.v*.05-J*j],w(st,Q,Z),_i.rest(I,z)}else{let j=E.v,tt=bu((j-1.9)/.9),st=z?(j-V)/z:0;V=j,Au.step(B,Math.min(j,2.4),z,E.slope||0),U.st.len=S*MM(Math.max(j,2.2)),br.step(U,{v:Math.max(j,2.2),a:Sr(E.acc==null?st:E.acc,-5,5),slope:E.slope||0},z),!E.air&&j>.4&&(X=j>2.2?U.hit:B.hit);let at=tt<1?N(Au.pose(B,Math.sin(C*1.7)*.4),G):null;if(tt>0){let ft=br.pose(U,{dig:Sr((j-4.5)/3.5,0,.55)});E.air&&(U.load=0),mc.body(W,U,ft,z);let yt=N(ft,G,E.bank);at=at?Tu(at,yt,tt):yt}let rt=Sr(1-j/.5,0,1);rt>0&&(at=Tu(at,xM(t,G,Math.sin(C*1.7),C),rt)),L>.01&&(at=Tu(at,N(Y0(E.vy||0,C),G),bu(L))),E.air||tt<=0?_i.rest(I,z):_i.step(I,U,z,{acc:E.acc||0,slope:E.slope||0});let mt=U.v;U.v=j/s,mc.soft(W,U,at,G,z),U.v=mt,q0.forEach(([ft],yt)=>{let Dt=I.act[ft],zt=W.mu,et=mc.P.bulge;zt[yt*4][0]=et[0]*Dt[1]*h.muL,zt[yt*4+1][0]=et[1]*Dt[2]*h.muL,zt[yt*4+2][0]=et[2]*Dt[3]*h.muL,zt[yt*4+3][0]=.006*Dt[8]*h.muU}),Z.weight=W,n.set(at,Q,Z)}o.set(I.act.L,0),o.set(I.act.R,_i.N)}}}var as=(i,t,e)=>Math.max(t,Math.min(e,i));function Tr(i,t,e,n,s,r){let o=Math.round((e-i)/s)+1,a=Math.round((n-t)/s)+1,h=new Float32Array(o*a);for(let f=0;f<a;f++)for(let c=0;c<o;c++)h[f*o+c]=r(i+c*s,t+f*s);let l=(f,c)=>{let p=as((f-i)/s,0,o-1.001),x=as((c-t)/s,0,a-1.001),_=p|0,y=x|0,d=p-_,g=x-y,T=y*o+_,A=h[T],b=h[T+1],v=h[T+o],m=h[T+o+1];return d+g<1?A+(b-A)*d+(v-A)*g:m+(v-m)*(1-d)+(b-m)*(1-g)},u={x0:i,z0:t,step:s,nx:o,nz:a,h,at:l};return l.field=u,u}function Er(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,a,h,l)=>{let u=t.seen=(t.seen||0)+1;for(let f=Math.floor((o-h)/8);f<=Math.floor((o+h)/8);f++)for(let c=Math.floor((a-h)/8);c<=Math.floor((a+h)/8);c++)for(let p of t.grid.get(f+","+c)||[])p.seen!==u&&(p.seen=u,l(p))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let h=Math.floor((o.x-a)/8);h<=Math.floor((o.x+a)/8);h++)for(let l=Math.floor((o.z-a)/8);l<=Math.floor((o.z+a)/8);l++){let u=h+","+l;t.grid.has(u)||t.grid.set(u,[]),t.grid.get(u).push(o)}return t.solids.push(o),o};let n=(o,a,h)=>{let l=a-o.x,u=h-o.z;return[l*o.c-u*o.s,l*o.s+u*o.c]},s=(o,a,h)=>[o.x+a*o.c+h*o.s,o.z-a*o.s+h*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*as((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,h,l)=>{let u=t.at(o,a),f=null;return e(o,a,.1,c=>{let p;if(c.r){if(Math.hypot(o-c.x,a-c.z)>c.r)return;p=c.y1}else{let[x,_]=n(c,o,a);if(Math.abs(x)>c.hx||Math.abs(_)>c.hz)return;p=r(c,_)}p>u&&p<=h+(l??.42)&&(u=p,f=c)}),t.on=f,u},t.push=(o,a,h,l)=>{let u=null,f=o.y+(l??.42),c=o.y+h;for(let p=0;p<2;p++)e(o.x,o.z,a+.1,x=>{if(x.r){if(x.y1<=f||x.y0>=c)return;let R=o.x-x.x,B=o.z-x.z,U=Math.hypot(R,B)||1e-4,W=x.r+a-U;W>0&&(o.x+=R/U*W,o.z+=B/U*W,u=[R/U,B/U]);return}let[_,y]=n(x,o.x,o.z);if(r(x,y)<=f||x.y0>=c)return;let d=as(_,-x.hx,x.hx),g=as(y,-x.hz,x.hz),T=_-d,A=y-g,b=Math.hypot(T,A);if(b>=a)return;if(b<1e-5){let R=x.hx-Math.abs(_),B=x.hz-Math.abs(y);R<B?(T=Math.sign(_)||1,A=0,b=-R):(T=0,A=Math.sign(y)||1,b=-B)}else T/=b,A/=b;let[v,m]=s(x,_+T*(a-b),y+A*(a-b));o.x=v,o.z=m,u=[T*x.c+A*x.s,-T*x.s+A*x.c]});return u},t.clear=(o,a)=>{for(let l=2;l<=18;l++){let u=l/18,f=o[0]+(a[0]-o[0])*u,c=o[1]+(a[1]-o[1])*u,p=o[2]+(a[2]-o[2])*u,x=c<t.at(f,p)+.2;if(x||e(f,p,.25,_=>{if(!(_.thin||x)&&!(c<_.y0||c>_.y1+Math.max(0,_.slope||0)))if(_.r)Math.hypot(f-_.x,p-_.z)<_.r+.2&&(x=!0);else{let[y,d]=n(_,f,p);Math.abs(y)<_.hx+.2&&Math.abs(d)<_.hz+.2&&(x=!0)}}),x)return Math.max(.12,(l-1.4)/18)}return 1},t.box=(o,a,h,l,u,f,c,p)=>{let x=(c||0)/2,_=Object.assign({hx:l,hy:u,hz:f,c:[o,a+u,h],rot:[0,Math.sin(x),0,Math.cos(x)],fric:.5,bounce:.1,R:Math.hypot(l,u,f)},p);return _.mass==null&&(_.mass=_.cone?3.2*l*l*u/.0144:l*u*f*8*24),_.home={c:_.c.slice(),rot:_.rot.slice()},t.props.push(_),_},t.ball=(o,a,h,l,u)=>{let f=Object.assign({r:l,c:[o,a+l,h],rot:[0,0,0,1],fric:.7,bounce:.6,R:l},u);return f.mass==null&&(f.mass=4*Math.PI*l*l*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,h,l,u]=o.rot;return[[1-2*(h*h+l*l),2*(a*h+l*u),2*(a*l-h*u)],[2*(a*h-l*u),1-2*(a*a+l*l),2*(h*l+a*u)],[2*(a*l+h*u),2*(h*l-a*u),1-2*(a*a+h*h)],o.c]},t}function K0(i,t){let e=i.length,n=i[0].length,s=[],r=(u,f,c,p,x)=>.5*(2*f+(c-u)*x+(2*u-5*f+4*c-p)*x*x+(3*f-u-3*c+p)*x*x*x),o=u=>t?i[(u+e)%e]:i[as(u,0,e-1)],a=0;for(let u=0;u<(t?e:e-1);u++)for(let f=0;f<16;f++){let c=[];for(let p=0;p<n;p++)c.push(r(o(u-1)[p],o(u)[p],o(u+1)[p],o(u+2)[p],f/16));s.push(c)}return s.push(o(t?0:e-1).slice()),s.forEach((u,f)=>{f&&(a+=Math.hypot(u[0]-s[f-1][0],u[1]-s[f-1][1])),u.s=a}),{S:s,L:a,at:u=>{u=as(u,0,a);let f=0,c=s.length-1;for(;c-f>1;){let _=f+c>>1;s[_].s<=u?f=_:c=_}let p=(u-s[f].s)/(s[c].s-s[f].s||1),x=s[f].map((_,y)=>_+(s[c][y]-_)*p);return x.yaw=Math.atan2(s[c][0]-s[f][0],s[c][1]-s[f][1]),x},near:(u,f)=>{let c=1e9,p=0,x=null;for(let _=1;_<s.length;_++){let y=s[_-1],d=s[_],g=d[0]-y[0],T=d[1]-y[1],A=g*g+T*T||1,b=as(((u-y[0])*g+(f-y[1])*T)/A,0,1),v=(u-y[0]-g*b)**2+(f-y[1]-T*b)**2;v<c&&(c=v,p=y.s+(d.s-y.s)*b,x=y.map((m,R)=>m+(d[R]-m)*b))}return{d:Math.sqrt(c),s:p,p:x}}}}var Cu=8,Eo=26,Tn=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function yc(i,t,e){e=e||[];let n=new Map;i.forEach((c,p)=>{c.P=K0(c.pts),c.P.S.forEach(x=>{x[2]=c.h?c.h(x[0],x[1]):t(x[0],x[1])});for(let x=1;x<c.P.S.length;x++){let _=c.P.S[x-1],y=c.P.S[x],d=g=>Math.floor(g/Cu);for(let g=d(Math.min(_[0],y[0])-Eo);g<=d(Math.max(_[0],y[0])+Eo);g++)for(let T=d(Math.min(_[1],y[1])-Eo);T<=d(Math.max(_[1],y[1])+Eo);T++){let A=g*4096+T;n.has(A)||n.set(A,[]),n.get(A).push(p,x)}}});for(let c of e)c.h==null&&(c.h=t(c.x,c.z));let s=(c,p,x)=>c.r?Math.max(0,Math.hypot(p-c.x,x-c.z)-c.r):Math.hypot(Math.max(0,Math.abs(p-c.x)-c.hx),Math.max(0,Math.abs(x-c.z)-c.hz));function r(c,p){let x=n.get(Math.floor(c/Cu)*4096+Math.floor(p/Cu)),_=new Map;if(!x)return[];for(let y=0;y<x.length;y+=2){let d=i[x[y]].P.S,g=d[x[y+1]-1],T=d[x[y+1]],A=T[0]-g[0],b=T[1]-g[1],v=A*A+b*b||1,m=Math.max(0,Math.min(1,((c-g[0])*A+(p-g[1])*b)/v)),R=Math.hypot(c-g[0]-A*m,p-g[1]-b*m),B=_.get(x[y]);(!B||R<B.d)&&_.set(x[y],{r:i[x[y]],d:R,s:g.s+(T.s-g.s)*m,h:g[2]+(T[2]-g[2])*m})}return[..._.values()]}function o(c,p){let x={d:99,r:null};for(let _ of r(c,p))_.d-_.r.w<x.d&&(x={d:_.d-_.r.w,r:_.r,s:_.s,h:_.h});return x}function a(c,p,x,_,y){let d=0,g=0,T=99,A=(b,v)=>{let m=1/(b+.5)**3;d+=m,g+=m*v,T=Math.min(T,b)};for(let b of r(c,p))A(Math.max(0,b.d-b.r.w),b.h);for(let b of e){let v=s(b,c,p);v<Eo&&A(v,b.h)}return d?g/d+(x-g/d)*Tn((T-_)/y):x}let h=(c,p)=>e.reduce((x,_)=>Math.min(x,s(_,c,p)),99),l=null;function u(){l=[],i.forEach((c,p)=>{if(c.rail)return;let x=Math.max(1,Math.round(c.P.L/7)),_=null;for(let y=0;y<=x;y++){let d=c.P.at(c.P.L*y/x),g={x:d[0],y:d[2],z:d[1],n:p,e:[]};_&&(g.e.push(_),_.e.push(g)),l.push(g),_=g}});for(let c=0;c<l.length;c++)for(let p=c+1;p<l.length;p++)l[c].n!==l[p].n&&Math.hypot(l[c].x-l[p].x,l[c].z-l[p].z)<5&&(l[c].e.push(l[p]),l[p].e.push(l[c]))}function f(c,p){l||u();let x=b=>l.reduce((v,m)=>Math.hypot(m.x-b[0],m.z-b[1])<Math.hypot(v.x-b[0],v.z-b[1])?m:v),_=x(c),y=x(p),d=new Map([[_,0]]),g=new Map,T=new Set([_]);for(;T.size;){let b=null;for(let v of T)(!b||d.get(v)<d.get(b))&&(b=v);if(T.delete(b),b===y)break;for(let v of b.e){let m=d.get(b)+Math.hypot(v.x-b.x,v.z-b.z);(!d.has(v)||m<d.get(v)-1e-6)&&(d.set(v,m),g.set(v,b),T.add(v))}}let A=[];for(let b=y;b;b=g.get(b))A.unshift([b.x,b.y,b.z]);return d.has(y)?A:null}return{roads:i,pads:e,around:r,near:o,ground:a,pad:h,way:f,by:c=>i.find(p=>p.id===c).P}}var Co=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function Cr(){let i=[],t=(n,s)=>{let r=[],o=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let h of[-1,-.33,.33,1])for(let l of[-1,-.33,.33,1]){let u=h*(n.hx+s),f=l*(n.hz+s);r.push([n.x+u*o+f*a,n.z-u*a+f*o])}return r},e=(n,[s,r],o)=>{let a=s-n.x,h=r-n.z,l=Math.cos(n.yaw),u=Math.sin(n.yaw);return Math.abs(a*l-h*u)<n.hx+o&&Math.abs(a*u+h*l)<n.hz+o};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),o=t(n,0);return!i.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(h=>e(a,h,s))||t(a,0).some(h=>e(n,h,s))))},at:(n,s,r)=>i.some(o=>e(o,[n,s],r||0))}}function Ro(i,t,e,n,s,r,o){let a=i.wire;i.wire=!0,o=o||{};let[h,l,u,f]=e,c=t.at,p=o.up==null?.03:o.up,x=(_,y)=>{let d=0;for(;d<_;){let g=o.max||3;for(;g>1;g--){if(d+g>_)continue;let m=y(d),R=y(d+g),B=!0;for(let U=1;U<g*2&&B;U++){let W=U/(g*2),I=m[0]+(R[0]-m[0])*W,P=m[1]+(R[1]-m[1])*W;(Math.abs(c(I,P)-(c(...m)+(c(...R)-c(...m))*W))>.05||!r(I,P,c(I,P)))&&(B=!1)}if(B)break}let T=y(d),A=y(d+g),b=[(T[0]+A[0])/2,(T[1]+A[1])/2],v=r(b[0],b[1],c(b[0],b[1]));v&&(g>1||r(...T,c(...T))&&r(...A,c(...A)))&&i.line([T[0],c(...T)+p,T[1]],[A[0],c(...A)+p,A[1]],v,o.g,o.w),d+=g}};if(!o.only||o.only==="x")for(let _=l;_<=f+.01;_+=n)x(Math.round((u-h)/s),y=>[h+y*s,_]);if(!o.only||o.only==="z")for(let _=h;_<=u+.01;_+=o.gapZ||n)x(Math.round((f-l)/s),y=>[_,l+y*s]);i.wire=a}function Rr(i,t,e,n){let s=i.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(n&&(i.fc=n(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),i.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));i.fc=s}function Mc(i,t,e,n,s){let r=t.P.L,o=Math.ceil(r/n),a=4,h=(u,f)=>{let c=Co(t.P,r*u/o,t.w*(f/a*2-1));return[c.x,e(c.x,c.z)+s,c.z]},l=Array.from({length:a+1},(u,f)=>h(0,f));for(let u=1;u<=o;u++){let f=Array.from({length:a+1},(c,p)=>h(u,p));for(let c=0;c<a;c++)i.quad(l[c],f[c],f[c+1],l[c+1]);l=f}for(let u of t.P.close?[]:[0,r]){let f=t.P.at(u),c=Math.max(2,Math.ceil(t.w/n)),p=(x,_)=>{let y=t.w*x/c,d=_*Math.PI/8,g=f[0]+Math.cos(d)*y,T=f[1]+Math.sin(d)*y;return[g,e(g,T)+s,T]};for(let x=0;x<c;x++)for(let _=0;_<16;_++)i.quad(p(x,_),p(x,_+1),p(x+1,_+1),p(x+1,_))}}var Ds=(i,t)=>i.map(e=>Math.max(0,Math.min(1,e*(1+t))));function Z0(i,t,e,n,s){let{nx:r,nz:o,h:a}=t,h=i.wire;i.wire=!0;for(let l=0;l<o-1;l++)for(let u=0;u<r-1;u++){let f=t.x0+u*t.step,c=t.z0+l*t.step,p=a[l*r+u],x=a[l*r+u+1],_=a[(l+1)*r+u],y=a[(l+1)*r+u+1],d=[[[f,p,c],[f,_,c+t.step],[f+t.step,x,c]],[[f+t.step,x,c],[f,_,c+t.step],[f+t.step,y,c+t.step]]];for(let g of d){let T=Math.min(g[0][1],g[1][1],g[2][1]),A=Math.max(g[0][1],g[1][1],g[2][1]);for(let b=Math.ceil(T/e);b*e<A;b++){let v=b*e+1e-4,m=[];for(let R=0;R<3;R++){let B=g[R],U=g[(R+1)%3];if(B[1]<v!=U[1]<v){let W=(v-B[1])/(U[1]-B[1]);m.push([B[0]+(U[0]-B[0])*W,v+.05,B[2]+(U[2]-B[2])*W])}}if(m.length===2){let R=n(m[0][0],m[0][2],v,b);R&&i.line(m[0],m[1],R,0,b%5===0?s||1.3:.8)}}}}i.wire=h}var wM={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},$0=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Array.isArray(e)?e.map(Xn):Xn(e)])),AM={night:$0({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:$0({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},ls=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],tp=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),bM=i=>{if(i<=ls[0][0])return ls[0][1];for(let t=1;t<ls.length;t++)if(i<ls[t][0]){let[e,n]=ls[t-1],[s,r]=ls[t];return n+(r-n)*(i-e)/(s-e)}return ls[ls.length-1][1]},ep=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=bM(t+n*7)/5;return e+tp(i,t,-150,18,15,44)+tp(i,t,246,268,6,24)},zn=[-176,-76,276],Io=i=>240+52*Math.exp(-(((i-246)/32)**2)),fn=222,Xe=2.2,SM=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function Ru(i){let t=Object.fromEntries(Object.entries(wM[i?"dawn":"night"]).map(([M,w])=>[M,typeof w=="string"?Xn(w):w])),e=_r(11),n=new nn,s=new nn,r=!!i,o=t.S=AM[i?"dawn":"night"],a=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[n,s])M.sur=new Map([[t.ink,o.metal],[t.dim,o.wood],[t.road,o.stone],[t.leaf,o.tree],[t.sea,o.hull],[t.sand,o.sand]]),M.trunk=o.trunk;let h=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],l=yc([...SM.map(([M,w,E])=>({id:M,w,pts:E})),{id:"rail",rail:1,w:2.4,pts:[[-184,fn],[50,fn],[284,fn]],h:()=>Xe}],ep,h),u=l.by("main"),f=M=>h.find(w=>w.id===M),c=(M,w)=>Math.sin(M*.07+1.3)*Math.cos(w*.055)*1.1+Math.sin(M*.023-w*.031)*1.6,p=(M,w)=>15*Tn((Math.max(-150-M,M-252,-48-w)-4)/44),x=Tr(-200,-100,300,305,2.5,(M,w)=>{let E=Io(M),C=Tn((w-E+12)/18),z=l.ground(M,w,ep(M,w)+c(M,w)*(1-C)+p(M,w),2.6,15);return z+(-1.4-z)*(w>E-12?C:0)}),_=x.at,y=Er({g:9.8,drag:.02,at:_}),d=Cr(),g=(M,w,E,C)=>y.solid(Object.assign({yaw:0,y0:w,y1:E},M,C?{thin:1}:{})),T=(M,w)=>w>196?3:M>70?2:1,A=(M,w,E)=>[M,w??_(M,E),E],b=(M,w,E,C)=>te(M,_(M,w)+(C||0),w,E),v=(M,w,E)=>{let C=Co(M,w,E);return C.y=_(C.x,C.z),C};Rr(n,x,(M,w)=>_(M,w)>-1.3||w<Io(M)+14,(M,w,E)=>{let C=l.near(M,w);return C.d<.6&&C.r.rail?o.bed:C.d<-1.6?o.road:E<1.5?o.sand:l.pad(M,w)<1?o.yard:Ds(o.grass,.06*Math.sin(M*.11)*Math.cos(w*.13)+.05*Math.sin(E*1.3))}),Ro(n,x,[-200,-100,300,300],10,5,(M,w,E)=>E<-.6||l.near(M,w).d<1.6||l.pad(M,w)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let w=0;w<14;w++){let E=-260+M*16,C=236+w*16;C<Io(E)-26||(ve(n,[[E,0,C],[E,0,C+16],[E+16,0,C+16],[E+16,0,C]],o.sea,7),!(C<Io(E)-4)&&(n.wire=!0,n.line([E,0,C],[E+16,0,C],t.sea,7,.8),w<13&&n.line([E,0,C],[E,0,C+16],t.sea,7,.6),n.wire=!1))}let m=(M,w,E)=>l.around(M,w).every(C=>C.r===E||C.d>C.r.w-.1);n.fc=o.road;for(let M of l.roads)M.rail||Mc(n,M,_,2,.03);n.fc=null;for(let M of l.roads){if(M.rail)continue;let w=M.P.L,E=3;for(let C of[1,-1])for(let z=0;z<w-.1;z+=E){let G=v(M.P,z,M.w*C),J=v(M.P,Math.min(w,z+E),M.w*C);if(m((G.x+J.x)/2,(G.z+J.z)/2,M)){Ce(n,()=>n.line([G.x,G.y+.05,G.z],[J.x,J.y+.05,J.z],t.road,0,1.2));for(let[$,Q]of[[0,.5],[.5,1]]){let Z=j=>{let tt=v(M.P,Math.min(w,z+E*j),(M.w-.22)*C);return[tt.x,tt.y+.07,tt.z]};un(n,Z($),Z(Q),.13,o.line)}}}if(M.w>=2.6)for(let C=1;C<w-2;C+=5){let z=v(M.P,C,0),G=v(M.P,C+2.4,0);m(z.x,z.z,M)&&m(G.x,G.z,M)&&(Ce(n,()=>n.line([z.x,z.y+.05,z.z],[G.x,G.y+.05,G.z],t.road,0,1)),un(n,[z.x,z.y+.07,z.z],[G.x,G.y+.07,G.z],.14,o.line))}}let R=(M,w)=>{for(let E=0;E<6;E++){let C=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([z,G])=>{let J=v(l.by(M),w+z,-2.7+E*.98+G);return[J.x,J.y+.08,J.z]});ve(n,C,o.line),n.poly(C,t.road,!0,0,.9)}};for(let[M,w]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])R(M,w);for(let M of[fn-.55,fn+.55])for(let w=-184;w<284;w+=9)n.line([w,Xe+.12,M],[w+9,Xe+.12,M],t.ink,0,1.3),Te(n,[w,Xe+.08,M],[w+9,Xe+.08,M],.06,o.metal);for(let M=-183;M<284;M+=1.5)Ce(s,()=>s.line([M,Xe+.05,fn-1],[M,Xe+.05,fn+1],t.dim,0,1.1)),un(s,[M,Xe+.06,fn-1],[M,Xe+.06,fn+1],.24,o.wood);for(let[M,w]of[[-184,1],[284,-1]]){let E=te(M,Xe,fn,0);_e(n,E,-w*5,0,0,9,7.4,9,t.ink);let C=[];for(let z=0;z<=12;z++){let G=Math.PI*z/12;C.push(E(-w*.45,2.6+Math.sin(G)*2.6,-Math.cos(G)*2.6))}ve(n,[E(-w*.45,0,-2.6),...C,E(-w*.45,0,2.6)],o.space),n.poly([E(-w*.45,0,-2.6),...C,E(-w*.45,0,2.6)],t.lamp,!1,0,1.4),g({x:M-w*5,z:fn,hx:4.5,hz:4.5},0,Xe+7.4)}let B=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,w]of B)for(let E of[1,-1]){let C=M+E*(w+.7),z=fn-E*3.6,G=te(C,_(C,z),z,0);ue(n,G,0,0,0,.09,.09,3.2,5,t.ink);for(let J of[1,-1]){let $=G(-.55,2.6-J*.35,-E*.14),Q=G(.55,2.6+J*.35,-E*.14);n.line($,Q,t.lamp,0,1.8),Te(n,$,Q,.07,t.lamp)}g({x:C,z,r:.14},_(C,z)-1,_(C,z)+3.2,1)}let U=52,W=M=>{let w=Math.floor(M/U),E=M-w*U,C=w%2?-1:1,z=tt=>1-(1-tt)**2,G=146,J=C>0?-206:306,$=C>0?306:-206,Q=Math.abs(G-J)/13.5,Z=Math.abs($-G)/13.5,j;if(E<Q)j=J+(G-J)*(E/Q<.8?E/Q*.8/.72:.8/.9+(1-.8/.9)*z((E/Q-.8)/.2));else if(E<Q+8)j=G;else if(E<Q+8+Z){let tt=(E-Q-8)/Z;j=G+($-G)*(tt<.2?tt*tt/.36:(.04+.4*(tt-.2))/.36)}else return null;return{x:j,dir:C}};y.mover&&y.mover(M=>{let w=W(M);return w&&{x:w.x,y:Xe,z:fn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,w=te(146,M,214.6,Math.PI),E={x:146,z:226.6,hx:26,hz:1.7};Ni(n,s,w,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),g({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),Li(n,(z,G)=>w(z,4.1+G,2.68),.55,16,o.light,0,1),Bi(n,(z,G)=>w(z,4.1+G,2.7),.55,16,t.lamp,0,1.5),Te(n,w(0,4.1,2.72),w(0,4.5,2.72),.025,o.space),Te(n,w(0,4.1,2.72),w(.28,4.1,2.72),.03,o.space),n.line(w(0,4.1,2.7),w(0,4.5,2.7),t.lamp).line(w(0,4.1,2.7),w(.28,4.1,2.7),t.lamp);let C=te(E.x,Xe-1,E.z,0);_e(n,C,0,0,0,52,1.35,3.4,t.road),Ce(n,()=>n.line(C(-26,1.37,-1.2),C(26,1.37,-1.2),t.lamp,0,1.4)),un(n,C(-26,1.38,-1.2),C(26,1.38,-1.2),.3,t.lamp),un(n,C(-26,1.38,-1.66),C(26,1.38,-1.66),.08,o.line),g(E,Xe-1.5,Xe+.35);for(let z of[-20,-7,7,20])ue(n,C,z,1.35,1.1,.1,.1,3,5,t.ink),g({x:146+z,z:E.z+1.1,r:.14},Xe,Xe+3.4,1);_e(n,C,0,4.35,.3,44,.2,3.4,t.ink);for(let z of[-13,0,13])uu(n,Di(C,z,1.35,1,Math.PI),t.ink),g({x:146+z,z:E.z+1,hx:.85,hz:.3},Xe+.3,Xe+.8)}{let M=f("school"),w=M.h,E=te(M.x-8,w,M.z,Math.PI/2);Ni(n,s,E,{w:42,d:8,fl:3,kind:3,g:1},t,e),g({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},w-1,w+9.2),_e(n,E,0,9.2,0,5,3.4,5,t.ink),Li(n,(C,z)=>E(C,11+z,2.54),1.1,20,o.light,0,1),Bi(n,(C,z)=>E(C,11+z,2.55),1.1,20,t.lamp,0,1.5),Te(n,E(0,11,2.58),E(0,11.8,2.58),.05,o.space),Te(n,E(0,11,2.58),E(-.5,10.8,2.58),.06,o.space),n.line(E(0,11,2.55),E(0,11.8,2.55),t.lamp,0,1.5).line(E(0,11,2.55),E(-.5,10.8,2.55),t.lamp,0,1.5);for(let C of[0,1]){let z=[];for(let G=0;G<40;G++){let J=G/40*6.2832,$=Math.cos(J),Q=Math.sin(J);z.push([M.x+6.5+$*(5+C),w+.06,M.z+Q*(5+C)+Math.sign(Q)*12])}Ce(n,()=>n.poly(z,t.road,!0)),z.forEach((G,J)=>un(n,G,z[(J+1)%40],.12,o.line))}for(let C of[1,-1]){let z=te(M.x+6.5,w,M.z+C*10,0);for(let G of[-1.6,1.6])Te(n,z(G,0,0),z(G,2,0),.05,o.white,0,5),n.line(z(G,0,0),z(G,2,0),t.ink,0,1.4).line(z(G,2,0),z(G,0,C),t.dim),g({x:M.x+6.5+G,z:M.z+C*10,r:.08},w,w+2,1);Te(n,z(-1.6,2,0),z(1.6,2,0),.05,o.white,0,5),n.line(z(-1.6,2,0),z(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),w=te(M.x,M.h,M.z,.5),E=(C,z,G,J,$,Q)=>{let Z=w(C,0,z);g({x:Z[0],z:Z[2],hx:G,hz:J,yaw:.5+(Q||0)},M.h-.5,M.h+$)};r0(n,Di(w,-4.5,0,-2,.2),3,.8,t.warm),E(-4.5,-2,1.2,1.2,2.4,.2),o0(n,Di(w,3.5,0,-5,0),t.ink,t.dim);for(let C of[1.3,5.7])for(let z of[-6,-4]){let G=w(C,0,z);g({x:G[0],z:G[2],r:.08},M.h,M.h+2,1)}a0(n,Di(w,4,0,2,0),t.lamp),E(4,1.7,.4,.4,2.1);{let C=w(4,0,3.5);y.solid({x:C[0],z:C[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}Li(n,(C,z)=>w(-3+C,.09,4.5+z),2,18,o.sand),ii(n,(C,z,G)=>w(-3+C,.08+G,4.5+z),1.95,2.15,.16,18,o.stone),Bi(n,(C,z)=>w(-3+C,.12,4.5+z),2,18,t.dim);for(let[C,z,G]of[[-8,3,1.9],[0,8,3.1]])uu(n,Di(w,C,0,z,G),t.ink),E(C,z,.85,.3,.46,G);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let I=f("shrine"),P=(()=>{let M=[-119,56],w=[I.x+6,I.z+9],E=[];for(let C=0;C<=10;C++){let z=C/10;E.push([M[0]+(w[0]-M[0])*z,M[1]+(w[1]-M[1])*z])}return E})();{let[M,w]=[P[0],P[10]],E=Math.atan2(w[0]-M[0],w[1]-M[1]),C=Math.hypot(w[0]-M[0],w[1]-M[1]),z=Math.cos(E),G=Math.sin(E),J=(Q,Z)=>{let j=M[0]+G*Q+z*Z,tt=M[1]+z*Q-G*Z;return[j,_(j,tt)+.06,tt]};for(let Q=3;Q<C;Q+=1.1){let Z=Math.min(C,Q+1.1),j=(st,at)=>[st[0],st[1]+at,st[2]];for(let[st,at]of[[-1.6,0],[0,1.6]])ve(n,[J(Q,st),J(Q,at),J(Z,at),J(Z,st)],o.path),ve(n,[j(J(Q,st),.03),j(J(Q,at),.03),j(J(Q+.3,at),.03),j(J(Q+.3,st),.03)],o.stone);let tt=Math.round(Q/1.1)%2?s:n;Ce(tt,()=>tt.line(J(Q,-1.6),J(Q,1.6),t.road,0,.9))}for(let Q of[-1.6,1.6])for(let Z=3;Z<C;Z+=2.5){let j=J(Z,Q),tt=J(Math.min(C,Z+2.5),Q);Ce(n,()=>n.line(j,tt,t.road)),Te(n,j,tt,.12,o.stone)}for(let Q=0;Q<5;Q++){let Z=J(5+Q*(C-7)/4,0),j=te(Z[0],Z[1]-.2,Z[2],E);tn(n,o.torii,()=>Hl(n,j,1.25,t.warm,1));for(let tt of[-2.12,2.12]){let st=j(tt,0,0);g({x:st[0],z:st[2],r:.22},st[1]-1,st[1]+4,1)}}d.take({x:(M[0]+w[0])/2,z:(M[1]+w[1])/2,hx:3.4,hz:C/2,yaw:E});let $=te(I.x-2,I.h,I.z-4,E+Math.PI);_e(n,$,0,0,0,7,.35,5.4,t.ink),g({x:I.x-2,z:I.z-4,hx:3.5,hz:2.7,yaw:E+Math.PI},I.h-1,I.h+.35),Ni(n,s,Di($,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let Q=$(0,0,-.6);g({x:Q[0],z:Q[2],hx:2.5,hz:1.5,yaw:E+Math.PI},I.h,I.h+3.5)}d.take({x:I.x,z:I.z,hx:9,hz:9})}{let M=f("cape"),w=249,E=270,C=_(w,E),z=te(w,C-.3,E,0);for(let G=0;G<5;G++)ue(n,z,0,G*2.6,0,2.4-.18*G,2.22-.18*G,2.6,12,0,{fc:G%2?o.torii:o.white});ue(n,z,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let G=1;G<5;G++)Bi(n,(J,$)=>z(J,G*2.6,$),2.4-.9*G/5,12,t.dim);ue(n,z,0,13,0,2.2,2.2,.3,12,t.ink),tn(n,o.light,()=>ue(n,z,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),ue(n,z,0,15.5,0,1.5,.05,1.3,8,t.ink),g({x:w,z:E,r:2.4},C-2,C+17),d.take({x:w,z:E,hx:5,hz:5})}let k=f("fair"),S={x:k.x,y:k.h+17,z:k.z,r:14.5};{let M=te(k.x,k.h,k.z,0);for(let w of[-2.4,2.4])for(let E of[1,-1])Te(n,M(E*6,0,w),M(0,17,w),.28,o.metal,0,6,.18),n.line(M(E*6,0,w),M(0,17,w),t.ink,0,1.6),g({x:k.x+E*6,z:k.z+w,r:.3},k.h-1,k.h+3,1);Te(n,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),n.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),_e(n,M,0,0,0,5,.35,4,t.road),g({x:k.x,z:k.z,hx:2.5,hz:2},k.h-1,k.h+.35),d.take({x:k.x,z:k.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},w=te(M.x,0,243,0);_e(n,w,0,-2.5,-3.5,84,4.2,21,t.road),g(M,-3,1.7);for(let C=-36;C<=36;C+=12)ue(n,w,C,1.7,6.2,.22,.3,.5,6,t.ink),g({x:M.x+C,z:249.2,r:.3},1.6,2.2,1);for(let[C,z]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])Vl(n,te(M.x+C,0,254.4+z,Math.PI/2),z,t,7);let E=te(-134,0,262,0);_e(n,E,0,-2.5,0,4.4,4.2,38,t.ink),g({x:-134,z:262,hx:2.2,hz:19},-3,1.7),ue(n,E,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),g({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let L=312;{let w=L-229,E=te(60,0,229+w/2,0);_e(n,E,0,1.1,0,6.4,.3,w,t.road),g({x:60,z:229+w/2,hx:3.2,hz:w/2},.9,1.4);for(let z=231;z<L;z+=2)Ce(s,()=>s.line([56.8,1.42,z],[63.2,1.42,z],t.dim)),un(s,[56.8,1.415,z],[63.2,1.415,z],.07,o.wood);for(let z=237;z<L;z+=8)for(let G of[57.2,62.8])ue(n,te(G,-3,z,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let C=(z,G,J)=>{n.line([z,2.3,G],[z,2.3,J],t.ink).line([z,1.85,G],[z,1.85,J],t.dim);for(let $=G;$<=J;$+=4)n.line([z,1.4,$],[z,2.3,$],t.ink);g({x:z,z:(G+J)/2,hx:.06,hz:(J-G)/2},1.3,2.3,1)};C(56.9,256,L),C(63.1,256,276),C(63.1,282,L),n.line([56.9,2.3,L],[63.1,2.3,L],t.ink).line([56.9,1.85,L],[63.1,1.85,L],t.dim),g({x:60,z:L,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([z,G],J)=>{let $=1.15+J%2*.25,Q=J===3?2.1:1.15;ue(n,te(z,-1.6,G,0),0,0,0,Q*1.05,Q,1.6+$,8,t.ink),g({x:z,z:G,r:Q},-2,$)})}let F=[];{let M=I.h,w=I.x+2,E=I.z+3;F.push({x:w,y:M,z:E,from:[...l.way([0,42],P[0]),...P.map(([C,z])=>[C,_(C,z),z])]})}{let M=l.by("mise"),w=M.near(166,161).s,E=v(M,w,15),C=E.yaw-Math.PI/2,z=E.y,G=te(E.x,z,E.z,C);for(let Z of[-3.4,3.4]){_e(n,G,Z,-1.5,1.5,.4,4.2,10,t.ink);let j=G(Z,0,1.5);g({x:j[0],z:j[2],hx:.2,hz:5,yaw:C},z-1.5,z+2.7)}{_e(n,G,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let Z=G(0,0,-3.6);g({x:Z[0],z:Z[2],hx:3.6,hz:.2,yaw:C},z-1.5,z+2.7)}let J=G(0,0,-1.2),$=G(0,0,11),Q=G(0,0,14.5);F.push({x:J[0],y:_(J[0],J[2]),z:J[2],from:[...l.way([100,172],[Q[0],Q[2]]),[Q[0],_(Q[0],Q[2]),Q[2]],[$[0],_($[0],$[2]),$[2]],G(0,0,5)]});for(let Z=0;Z<3;Z++)for(let j=0;j<6;j++){let tt=G(-2.65+j*1.06+Z%2*.1,0,4.4);y.box(tt[0],_(tt[0],tt[2])+Z*.92,tt[2],.46,.45,.46,C,{col:t.warm})}d.take({x:E.x,z:E.z,hx:5,hz:8,yaw:C})}F.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(E,C,z)=>{let G=u.near(C,z).p;return{name:E,x:C,y:_(C,z),z,from:[...l.way([G[0],G[1]],[C,z]),[C,_(C,z),z]]}},w=Object.assign(F[0],{name:"\u795E\u793E"});F.splice(0,3,M("\u99C5",152,206),w,M("\u5B66\u6821",-37,137))}let X=(M,w,E,C)=>{let z=C===3?12+e()*4:C===2?11:7+e()*2.4,G=C===3?10:C===2?8:6.6+e()*1.6,J=w+z/2,$=v(M.P,J,E*(M.w+1.9+G/2+e()*(C===1?.2:1.6))),Q=$.yaw-E*Math.PI/2,Z={x:$.x,z:$.z,hx:z/2,hz:G/2,yaw:Q};if(J+z/2>M.P.L+2||$.z>Io($.x)-26||$.z>214&&$.z<230)return 0;let j=d.pts(Z,.4);if(j.some(([ft,yt])=>l.near(ft,yt).d<1.3)||l.pad($.x,$.z)<1||!d.free(Z,1))return 0;let tt=j.map(([ft,yt])=>_(ft,yt)),st=Math.min(...tt)-.3,at=Math.max(...tt)-st;if(at>4)return 0;let rt=C===3?4+(e()*4|0):C===2?3+(e()*2|0):e()<.15?1:2,mt=Ni(n,s,te($.x,st,$.z,Q),{w:z,d:G,fl:rt,kind:C,lift:at,g:T($.x,$.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:T($.x,$.z)},t,e);return g({x:$.x,z:$.z,hx:z/2,hz:G/2,yaw:Q},st-1,st+mt+(C<2?.8:.6)),C===1&&g({x:$.x+Math.sin(Q)*(G/2+.65),z:$.z+Math.cos(Q)*(G/2+.65),hx:z/2,hz:.65,yaw:Q,slope:-.5},st+at+2.05,st+at+2.65),d.take(Z),z};for(let M of l.roads){if(M.rail)continue;let w=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,E=M.id==="eki"||M.id==="ekimae"?.4:0;for(let C of[1,-1]){let z=5;for(;z<M.P.L-6;){let G=e(),J=G<w?1:G<w+E?3:G<w+E+.12?2:0,$=X(M,z,C,J);z+=$?$+1.4+e()*3.2:2.5}}}let V=(M,w,E)=>!d.at(M,w,E)&&l.near(M,w).d>.35&&l.pad(M,w)>0;for(let M of l.roads)if(!M.rail)for(let w=9;w<M.P.L-4;w+=25){let E=M.id==="main"||Math.round(w/25)%2?1:-1,C=v(M.P,w,E*(M.w+.8));if(!V(C.x,C.z,.3)||C.y<1)continue;let z=te(C.x,C.y,C.z,E>0?C.yaw:C.yaw+Math.PI);a.push(Gl(n,s,z,t,e()<.35?0:T(C.x,C.z),G=>[G[0],_(G[0],G[2])+.06,G[2]])),g({x:C.x,z:C.z,r:.1},C.y-1,C.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let w=l.roads.find(C=>C.id===M),E=null;for(let C=14;C<w.P.L-6;C+=28){let z=v(w.P,C,-(w.w+1));if(!V(z.x,z.z,.3)||z.y<1.2){E=null;continue}let G=te(z.x,z.y,z.z,z.yaw);ue(n,G,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(G(-.9,7.4,0),G(.9,7.4,0),t.ink).line(G(-.7,6.8,0),G(.7,6.8,0),t.ink),g({x:z.x,z:z.z,r:.16},z.y-1,z.y+8,1);let J=[-.8,0,.8].map($=>G($,7.45,0));E&&J.forEach(($,Q)=>Is(n,E[Q],$,.8,6,t.dim,0,.8)),E=J}}let D=0;for(let M=0;M<260&&D<16;M++){let w=l.roads[e()*(l.roads.length-1)|0],E=e()<.5?1:-1,C=v(w.P,e()*w.P.L,E*(w.w+1.25)),z={x:C.x,z:C.z,hx:.95,hz:2.2,yaw:C.yaw};w.rail||C.z>214||d.pts(z,.2).some(([G,J])=>l.near(G,J).d<.15)||!d.free(z,.5)||Math.abs(_(C.x+Math.sin(C.yaw)*2,C.z+Math.cos(C.yaw)*2)-_(C.x-Math.sin(C.yaw)*2,C.z-Math.cos(C.yaw)*2))>.5||(n0(n,s,te(C.x,C.y,C.z,C.yaw),[t.ink,t.warm,t.sea][D%3],t),g(z,C.y-.5,C.y+1.45),d.take(z),D++)}let H=0;for(let M=0;M<200&&H<9;M++){let w=l.roads[e()*(l.roads.length-1)|0],E=e()<.5?1:-1,C=v(w.P,e()*w.P.L,E*(w.w+.9)),z={x:C.x,z:C.z,hx:.5,hz:.35,yaw:C.yaw-E*Math.PI/2};w.rail||C.z>214||d.pts(z,.1).some(([G,J])=>l.near(G,J).d<.3)||!d.free(z,.4)||(i0(n,s,te(C.x,C.y,C.z,z.yaw),t),g(z,C.y-.5,C.y+1.85),d.take(z),H++)}{let M=null;for(let[w,E]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let C=_(w,E),z=s0(n,te(w,C-.3,E,Math.atan2(1,.2)),27,t.ink);g({x:w,z:E,r:2.6},C-2,C+24),d.take({x:w,z:E,hx:3.5,hz:3.5}),M&&z.forEach((G,J)=>Is(n,M[J],G,5,10,t.dim,5,.8)),M=z}}for(let M=0,w=0;M<1500&&w<330;M++){let E=-190+e()*480,C=-92+e()*320,z=l.near(E,C).d,G=_(E,C),J=Math.max(-154-E,E-256,-40-C)>0;if(z<3||G<1.6||d.at(E,C,1.6)||l.pad(E,C)<1.5||C>212&&C<232||!J&&e()<.35)continue;let $=4+e()*3.4;e0(n,te(E,G-.15,C,e()*6),$,t.leaf),g({x:E,z:C,r:.24},G-1,G+$*.9,1),d.take({x:E,z:C,hx:.5,hz:.5}),w++}{let M=(w,E)=>{let C=Math.hypot(E[0]-w[0],E[1]-w[1]),z=Math.round(C/6),G=Math.atan2(E[0]-w[0],E[1]-w[1]),J=null;for(let $=0;$<=z;$++){let Q=w[0]+(E[0]-w[0])*$/z,Z=w[1]+(E[1]-w[1])*$/z,j=_(Q,Z);if(j<.6||Math.abs(Z-fn)<5){J=null;continue}if(n.line([Q,j,Z],[Q,j+1.15,Z],t.ink,0,1.3),Te(n,[Q,j-.2,Z],[Q,j+1.15,Z],.09,o.wood),J){for(let tt of[.5,1])n.line([J[0],J[1]+tt,J[2]],[Q,j+tt,Z],t.ink),Te(n,[J[0],J[1]+tt,J[2]],[Q,j+tt,Z],.055,o.wood);g({x:(J[0]+Q)/2,z:(J[2]+Z)/2,hx:.08,hz:C/z/2+.05,yaw:G},Math.min(J[1],j)-1,Math.max(J[1],j)+1.15,1)}J=[Q,j,Z]}};M([zn[0],236],[zn[0],zn[1]]),M([zn[0],zn[1]],[zn[2],zn[1]]),M([zn[2],zn[1]],[zn[2],286])}for(let[M,w]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let E=v(u,M,w);y.box(E.x,E.y,E.z,.2,.36,.2,E.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,w,E]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])y.ball(M,_(M,w),w,E,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,w,E]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let C=0;C<E;C++){let z=M+C%3*1,G=w+C%3*.1,J=y.floor(z,G,9e3,0);y.box(z,J+(C/3|0)*.72,G,.38,.35,.38,.1*(C%3),{col:o.wood})}if(r){let M=(w,E)=>[60+w,40+E,520];Li(n,M,32,40,o.sign,5,1),n.ring(M,32,48,t.warm,5,2.4),n.ring(M,26,48,t.lamp,5,1.4);for(let w=0;w<24;w++){let E=w/24*6.283,C=w%2?43:51;ve(n,[M(Math.cos(E-.03)*37,Math.sin(E-.03)*37),M(Math.cos(E)*C,Math.sin(E)*C),M(Math.cos(E+.03)*37,Math.sin(E+.03)*37)],o.sign,5,1),n.line(M(Math.cos(E)*37,Math.sin(E)*37),M(Math.cos(E)*C,Math.sin(E)*C),t.lamp,5,1.6)}}else{for(let E=0;E<300;E++){let C=e()*6.283,z=.1+e()*1.3,G=420,J=Math.sin(C)*Math.cos(z)*G+50,$=Math.sin(z)*G,Q=Math.cos(C)*Math.cos(z)*G+100,Z=.5+e()*1.1;ve(n,[[J-Z,$,Q],[J,$-Z,Q],[J+Z,$,Q],[J,$+Z,Q]],o.white,5,1),n.line([J-Z,$,Q],[J+Z,$,Q],t.road,5,1).line([J,$-Z,Q],[J,$+Z,Q],t.road,5,1)}let M=(E,C)=>[-90+E,150+C,480],w=[];for(let E=0;E<=20;E++){let C=-1.57+E/20*Math.PI;w.push(M(Math.cos(C)*20,Math.sin(C)*20))}for(let E=20;E>=0;E--){let C=-1.57+E/20*Math.PI;w.push(M(Math.cos(C)*11,Math.sin(C)*20))}for(let E=0;E<20;E++)ve(n,[w[E],w[E+1],w[40-E],w[41-E]],t.lamp,5,1);n.poly(w,t.lamp,!0,5,1.6)}let O=v(u,u.near(100,172).s,0),N=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:_(0,3),z:3,yaw:0};return{mode:"run",P:y,pal:t,W:u,frame:n,fine:s,land:x,net:l,lights:i?[]:F,lamps:r?[]:a,props:y.props,start:N,gate:i?{x:O.x,y:O.y,z:O.z,yaw:O.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:M=>{let w=Math.max(zn[0]+.4,Math.min(zn[2]-.4,M.x)),E=Math.max(zn[1]+.4,Math.min(L-.4,M.z));w===M.x&&E===M.z||(M.x=w,M.z=E,M.y=Math.max(M.y,_(w,E)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,w,E,C,z])=>({name:M,x:w,z:E,at:[C,z],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,w,E,C){let z=(at,rt,mt,ft)=>M.line(at,rt,mt,ft),G=W(w),J=1e9;if(G){for(let at of[-8.7,8.7]){let rt=G.x+at;if(rt>-190&&rt<290){let mt=te(rt,Xe,fn,0);Wl(C.fill,mt,t),C.dev&&Xl(z,mt,t.ink,t.lamp)}}J=G.x}for(let[at,rt]of B){let mt=G?(J-at)*G.dir:99,ft=mt>-75&&mt<22,yt=ft?.02:1.25;for(let Dt of[1,-1]){let zt=at+Dt*(rt+.7),et=fn-Dt*3.6,Rt=_(zt,et)+.9,It=6,Gt=vt=>[zt-Dt*Math.cos(yt)*(rt*2+.4)*vt/It,Rt+Math.sin(yt)*(rt*2+.4)*vt/It,et];for(let vt=0;vt<It;vt++)Te(C.fill,Gt(vt),Gt(vt+1),.05,vt%2?o.space:t.lamp);if(C.dev&&z(Gt(0),Gt(It),t.warm,1.8),ft){for(let vt of[0,1])if(Math.floor(w*2.4)%2===vt){let me=(Qt,Ht)=>[zt+(vt?.4:-.4)+Qt,Rt+1.1+Ht,et-Dt*.15];Li(C.shine,me,.16,10,t.warm),C.dev&&C.ring(me,.16,8,t.warm,2.4)}}}}let{x:$,y:Q,z:Z,r:j}=S,tt=w*.06,st=12;for(let at of[-1.4,1.4]){let rt=(mt,ft,yt)=>[$+mt,Q+ft,Z+at+(yt||0)];ii(C.fill,rt,j-.18,j+.18,.24,36,t.lamp),ii(C.fill,rt,j*.62-.08,j*.62+.08,.12,24,o.metal),C.dev&&(C.ring(rt,j,36,t.lamp,1.4),C.ring(rt,j*.62,24,t.ink,.9))}for(let at=0;at<st;at++){let rt=tt+at/st*6.2832,mt=Math.cos(rt),ft=Math.sin(rt),yt=It=>[$+mt*j,Q+ft*j,Z+It];Te(C.fill,yt(-1.4),yt(1.4),.09,t.lamp);for(let It of[-1.4,1.4])Te(C.fill,[$,Q,Z+It],yt(It),.07,o.metal),C.dev&&z([$,Q,Z+It],yt(It),t.ink,.9);let Dt=$+mt*j,zt=Q+ft*j-.4,et=[o.torii,t.lamp,o.awns[1]][at%3],Rt=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([It,Gt,vt])=>[Dt+It,zt+Gt,Z+vt]);tn(C.fill,et,()=>{for(let[It,Gt,vt,me]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])C.fill.quad(Rt[It],Rt[Gt],Rt[vt],Rt[me])});for(let It of[-.83,.83])ve(C.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([Gt,vt])=>[Dt+Gt,zt+vt,Z+It]),o.light);if(C.dev)for(let It of[-.8,.8])M.poly([[Dt-.8,zt,Z+It],[Dt+.8,zt,Z+It],[Dt+1,zt-1.7,Z+It],[Dt-1,zt-1.7,Z+It]],at%2?t.warm:t.road,1,1);if(C.dev)for(let[It,Gt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])z([Dt+It,zt+Gt,Z-.8],[Dt+It,zt+Gt,Z+.8],at%2?t.warm:t.road,1)}if(!r&&C.dev){let at=w*.5,rt=249,mt=270,ft=_(249,270)+14.2;for(let yt of[0,Math.PI])for(let Dt of[-.05,0,.05])z([rt,ft,mt],[rt+Math.sin(at+yt+Dt)*90,ft+1+Dt*40,mt+Math.cos(at+yt+Dt)*90],C.mix(t.bg,t.lamp,.4),1)}},route:(M,w)=>{let E=[],C=Math.sign(w-M)||1;for(let z=M+4*C;(w-z)*C>0;z+=5*C){let G=u.at(z);E.push([G[0],G[2],G[1]])}return E}}}var bt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([i,t])=>[i,Xn(t)]));Object.assign(bt,{fog:.0034,day:1});var Po=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Iu=224,re=bt.S=Object.fromEntries(Object.entries({walls:["#c8553d","#b84a36"],roofs:["#5d4a4a"],grass:"#7dbb68",red:"#d08f69",green:"#5fa25b",blue:"#8fb5dc",sand:"#e6cb86",road:"#dcc291",line:"#fff8e6",sea:"#4fb0df",rock:"#a59bb0",tower:"#f4eee0",gate:"#8a7fc4",blade:"#fdfaf0",trunk:"#8a6748",leafRed:"#d8573a",leafGreen:"#3f9457",leafBlue:"#4f8be0",deck:"#c79a62",bridge:"#ee6b2f",soil:"#9b7350",glass:"#6c8596",light:"#ffe9b0",door:"#6d4738",white:"#ffffff",wood:"#b98a55",metal:"#7d8a86",isle:"#8f7f76"}).map(([i,t])=>[i,Array.isArray(t)?t.map(Xn):Xn(t)]));bt.light={sun:[.5,.72,.42],c:[.52,.47,.38],sky:[.62,.66,.74],gnd:[.5,.52,.48]};var np=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},ip=(i,t)=>{let e=Math.hypot(i,t);return Tn(1-(e-182)/56)*(6.5+Po(i,t,0,8,24,56)+Po(i,t,-104,-72,17,46)+Po(i,t,70,-122,11,48)+Po(i,t,142,62,8,36)+Po(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},De=9,TM=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function sp(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:De},{id:"hn",x:-186,z:-47,r:3.5,h:De}],t=(I,P)=>{let k=0;for(let[F,X]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])k+=ip(I+F,P+X)/5;let S=Math.max(1.6,k),L=Tn(1-(Math.min(Math.hypot(I+186,P-34),Math.hypot(I+186,P+50))-4)/40);return S+(De-S)*L},e=yc(TM.map(([I,P,k])=>({id:I,w:P,pts:k})),t,i),n=e.by("loop"),s=n.L,r=_r(5),o=new nn,a=new nn,h=I=>i.find(P=>P.id===I),l=Cr(),u=Tr(-268,-268,268,268,4,(I,P)=>{let k=Math.max(-2.6,e.ground(I,P,ip(I,P),1.6,17)),S=np(I,P),L=Tn((S-13)/12);return I>-132?k:-3+(k+3)*L}),f=u.at,c=Er({g:5.2,drag:.01,at:f}),p=(I,P,k)=>{let S=Co(I,P,k);return S.y=f(S.x,S.z),S},x=(I,P,k,S)=>c.solid(Object.assign({yaw:0,y0:P,y1:k},I,S?{thin:1}:{})),_=(I,P,k,S)=>te(I,f(I,P)+(S||0),P,k||0),y=(I,P)=>{let k=Math.hypot(I+104,P+72),S=Math.hypot(I-46,P+128),L=Math.hypot(I-152,P-40),F=Math.min(k,S,L);return F>78?null:F===k?bt.red:F===S?bt.green:bt.blue},d=(I,P,k)=>I.map((S,L)=>S+(P[L]-S)*k);for(let I of[o,a])I.sur=new Map([[bt.ink,re.metal],[bt.dim,re.metal],[bt.road,re.deck],[bt.lamp,re.bridge],[bt.green,re.leafGreen],[bt.red,re.leafRed],[bt.blue,re.leafBlue],[bt.rock,re.rock]]),I.trunk=re.trunk;let g=(I,P)=>{let k=y(I,P);return k===bt.red?re.red:k===bt.green?re.green:k===bt.blue?re.blue:re.grass};Rr(o,u,(I,P)=>f(I,P)>-2.55||Math.hypot(I,P)<240,(I,P,k)=>e.near(I,P).d<-2.2?re.road:k<1.1?re.sand:e.pad(I,P)<.5&&Math.hypot(I-72,P-84)<20?re.soil:Ds(g(I,P),.05*Math.sin(I*.09)*Math.cos(P*.1)+.06*Math.sin(k*.9)));{let I=(P,k,S)=>{if(S<-.3||e.near(P,k).d<.4)return null;let L=y(P,k);return L?d(bt.dim,L,.34):bt.dim};Ro(o,u,[-240,-240,240,240],6,6,I,{only:"x",max:3,up:.05}),Ro(o,u,[-240,-240,240,240],24,6,I,{only:"z",max:3,up:.05})}for(let P=-16;P<16;P++)for(let k=-16;k<16;k++){let S=P*28,L=k*28;if(f(S,L)>.5&&f(S+28,L)>.5&&f(S,L+28)>.5&&f(S+28,L+28)>.5)continue;let F=28/2;for(let[X,V]of[[0,0],[F,0],[0,F],[F,F]])ve(o,[[S+X,0,L+V],[S+X,0,L+V+F],[S+X+F,0,L+V+F],[S+X+F,0,L+V]],re.sea,7);o.wire=!0,o.line([S,0,L],[S+28,0,L],bt.sea,7,.8).line([S,0,L],[S,0,L+28],bt.sea,7,.6),o.wire=!1}let T=(I,P,k)=>e.around(I,P).every(S=>S.r===k||S.d>S.r.w-.1);o.fc=re.road;for(let I of e.roads)Mc(o,I,f,1.6,.09);o.fc=null;for(let I of e.roads){let P=I.P.L,k=I.id==="loop";for(let S of[1,-1])for(let L=0;L<P-.1;L+=4){let F=p(I.P,L,I.w*S),X=p(I.P,Math.min(P,L+4),I.w*S);if(T((F.x+X.x)/2,(F.z+X.z)/2,I)){Ce(o,()=>o.line([F.x,F.y+.12,F.z],[X.x,X.y+.12,X.z],bt.road,0,k?1.6:1.2));for(let[V,D]of[[0,.5],[.5,1]]){let H=O=>{let N=p(I.P,Math.min(P,L+4*O),(I.w-.12)*S);return[N.x,N.y+.13,N.z]};un(o,H(V),H(D),.2,re.deck)}}}for(let S=2;S<P-3;S+=k?8:12){let L=p(I.P,S,0),F=p(I.P,S+2.4,0);T(L.x,L.z,I)&&(Ce(o,()=>o.line([L.x,L.y+.12,L.z],[F.x,F.y+.12,F.z],bt.road,0,1)),un(o,[L.x,L.y+.14,L.z],[F.x,F.y+.14,F.z],.16,re.line))}}{let L=te(-186,0,-8,0),F=2.6;_e(o,L,0,De-.4,0,F*2,.4,81,bt.road),x({x:-186,z:-8,hx:F,hz:78/2+1.5},De-.5,De);for(let X=-78/2;X<78/2;X+=2)Ce(a,()=>a.line(L(-F,De+.02,X),L(F,De+.02,X),bt.road,0,.7)),un(a,L(-F,De+.03,X),L(F,De+.03,X),.08,re.trunk);for(let X of[1,-1]){x({x:-186+X*(F+.05),z:-8,hx:.08,hz:78/2+1},De-.5,De+1.1,1),o.line(L(X*F,De+1.1,-78/2-1),L(X*F,De+1.1,78/2+1),bt.lamp,0,1.3),Te(o,L(X*F,De+1.1,-78/2-1),L(X*F,De+1.1,78/2+1),.07,re.bridge);let V=[-78/2+13,78/2-13];for(let O of V)_e(o,L,X*(F+.45),-4,O,.7,De+15,.9,bt.lamp,0,1.3),x({x:-186+X*(F+.45),z:-8+O,hx:.35,hz:.45},-5,De+11,1);let D=O=>L(X*(F+.1),De+10.6,O),H=O=>L(X*(F+.1),De+.6,O);Is(o,D(V[0]),D(V[1]),8.6,16,bt.lamp,0,1.6),Is(o,H(-78/2-4),D(V[0]),.6,4,bt.lamp,0,1.6),Is(o,D(V[1]),H(78/2+4),.6,4,bt.lamp,0,1.6);for(let O=1;O<16;O++){let N=O/16,M=V[0]+(V[1]-V[0])*N,w=De+10.6-8.6*4*N*(1-N);o.line(L(X*(F+.1),w,M),L(X*F,De,M),bt.ink,0,.8)}}for(let X of[-78/2+13,78/2-13])for(let V of[De+5.2,De+10.4])_e(o,L,0,V,X,F*2+1.4,.4,.5,bt.lamp)}let A=[],b=(I,P)=>{let k=p(I,P,0);A.push({x:k.x,y:k.y+1.5,z:k.z,yaw:k.yaw,r:2.5})};for(let[I,P]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let k=e.by(I),S=p(k,P,0),L=te(S.x,0,S.z,S.yaw),F=L(0,0,-3.6),X=L(0,0,3.6),V=f(F[0],F[2])+.03,D=f(X[0],X[2])+.03,H=Math.max(V,D,S.y)+1.45,O=2.1;for(let[N,M]of[[-1,V],[1,D]]){let w=[[-O,M,N*3.6],[O,M,N*3.6],[O,H,0],[-O,H,0]].map(z=>L(...z)),E=[[-O,M-1,0],[O,M-1,0],[-O,M-1,N*3.6],[O,M-1,N*3.6]].map(z=>L(...z));o.fc=re.bridge,o.quad(w[0],w[1],w[2],w[3]).quad(w[0],w[3],E[0],E[2]).quad(w[1],w[2],E[1],E[3]),o.fc=null,o.poly(w,bt.lamp,!0,0,1.6);let C=L(0,0,N*1.8);c.solid({x:C[0],z:C[2],hx:O,hz:1.8,yaw:S.yaw+(N>0?Math.PI:0),y0:M-1.5,y1:M,slope:H-M});for(let z=1;z<3;z++){let G=$=>M+(H-M)*(1-$/3.6)+.05,J=z*1.2;Ce(o,()=>o.poly([L(-1.1,G(J+.7),N*(J+.7)),L(0,G(J),N*J),L(1.1,G(J+.7),N*(J+.7))],bt.lamp,!1,0,1.6));for(let $ of[-1,1])ve(o,[L(0,G(J),N*J),L($*1.3,G(J+.8),N*(J+.8)),L($*1.3,G(J+.45),N*(J+.45)),L(0,G(J-.35),N*(J-.35))],re.white)}}b(k,P-24),l.take({x:S.x,z:S.z,hx:2.5,hz:4,yaw:S.yaw})}for(let[I,P]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])b(e.by(I),P);let v=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([I,P,k])=>{let S=f(I,P),L=15*k,F=te(I,S-.3,P,0);ue(o,F,0,0,0,1.6*k,.8*k,L,8,bt.ink,{fc:re.tower}),ue(o,F,0,L,0,1*k,.1,1.5*k,8,bt.ink,{fc:re.leafRed}),ve(o,[F(-.5,.3,1.62*k),F(-.5,2.4,1.5*k),F(.5,2.4,1.5*k),F(.5,.3,1.62*k)],re.door),o.poly([F(-.5,.3,1.6*k),F(-.5,2.4,1.5*k),F(.5,2.4,1.5*k),F(.5,.3,1.6*k)],bt.lamp),x({x:I,z:P,r:1.65*k},S-2,S+L+1),l.take({x:I,z:P,hx:2.5*k,hz:2.5*k});let X=new nn;for(let V=0;V<4;V++){let D=V*Math.PI/2,H=Math.cos(D),O=Math.sin(D),N=(M,w)=>[(M*H-w*O)*k,(M*O+w*H)*k,0];ve(X,[N(.12,1.5),N(1.7,1.5),N(1.7,8),N(.12,8)],re.blade),Te(X,N(0,0),N(0,8.1),.1*k,re.trunk),X.line(N(0,0),N(0,8),bt.lamp,0,1.4).poly([N(0,1.5),N(1.7,1.5),N(1.7,8),N(0,8)],bt.lamp);for(let M=1;M<6;M++)X.line(N(0,1.5+M*1.08),N(1.7,1.5+M*1.08),bt.lamp,0,.7)}return{frame:X,x:I,y:S+L-.4,z:P+1.6*k,yaw:0,v:.35+.05*k*(I%5)}});{let I=h("big"),P=te(I.x,I.h,I.z,0);ue(o,P,0,-.5,0,2,1.1,9,9,bt.rock,{fc:re.trunk});for(let k=0;k<6;k++){let S=k/6*6.283;Te(o,P(Math.cos(S)*1.6,.5,Math.sin(S)*1.6),P(Math.cos(S)*4,-.1,Math.sin(S)*4),.4,re.trunk,0,5,.12),o.line(P(Math.cos(S)*1.8,.2,Math.sin(S)*1.8),P(Math.cos(S)*4,0,Math.sin(S)*4),bt.rock,0,1.5)}for(let[k,S,L,F]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])ue(o,P,0,k,0,S,L,F,12,bt.green,{nobase:k>7});x({x:I.x,z:I.z,r:1.9},I.h-1,I.h+9),l.take({x:I.x,z:I.z,hx:9,hz:9})}{let I=h("camp");for(let[P,k,S]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let L=te(I.x+P,I.h,I.z+k,S),F=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(X=>L(...X));o.fc=[re.bridge,re.leafBlue,re.sand][(P+6)/6|0],o.quad(F[0],F[2],F[5],F[3]).quad(F[1],F[4],F[5],F[2]).tri(F[3],F[5],F[4]).tri(F[0],F[1],F[2]),o.fc=null,o.poly([F[0],F[1],F[2]],bt.lamp,!0).poly([F[3],F[4],F[5]],bt.lamp,!0).line(F[0],F[3],bt.lamp).line(F[1],F[4],bt.lamp).line(F[2],F[5],bt.lamp,0,1.4).line(F[2],L(0,0,2),bt.lamp),x({x:I.x+P,z:I.z+k,hx:1.3,hz:2,yaw:S},I.h-1,I.h+1.8)}for(let P=0;P<8;P++){let k=P/8*6.283;_e(o,te(I.x+Math.cos(k)*1.1,I.h,I.z+Math.sin(k)*1.1,k),0,-.1,0,.35,.35,.35,bt.rock)}x({x:I.x,z:I.z,r:1.2},I.h-1,I.h+.25);for(let P=0;P<5;P++){let k=P/5*6.283;Te(o,[I.x+Math.cos(k)*.7,I.h,I.z+Math.sin(k)*.7],[I.x,I.h+.7,I.z],.09,re.trunk),o.line([I.x+Math.cos(k)*.7,I.h,I.z+Math.sin(k)*.7],[I.x,I.h+1.3,I.z],bt.lamp,0,1.6)}tn(o,bt.lamp,()=>ue(o,te(I.x,I.h,I.z,0),0,.1,0,.42,.02,1.25,5,0),1),l.take({x:I.x,z:I.z,hx:12,hz:12})}{let I=h("farm"),P=te(I.x,I.h,I.z,0),k=Ni(o,a,Di(P,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},bt,{ink:bt.red}),r);x({x:I.x-9,z:I.z,hx:4.5,hz:3.5,yaw:Math.PI/2},I.h-1,I.h+k+1);for(let S=0;S<9;S++){let L=-2+S*1.8;Ce(o,()=>o.poly([P(L,.08,-10),P(L,.08,10)],bt.ink)),tn(o,re.trunk,()=>o.quad(P(L-.4,0,-10),P(L,.2,-10),P(L,.2,10),P(L-.4,0,10)).quad(P(L+.4,0,-10),P(L,.2,-10),P(L,.2,10),P(L+.4,0,10)));for(let F=-9;F<=9;F+=2){let X=.5+r()*.3;ue(a,P,L,.1,F,.08,.34,X*.7,5,0,{fc:re.leafGreen}),a.line(P(L,0,F),P(L-.25,X,F+.1),bt.green).line(P(L,0,F),P(L+.25,X,F-.1),bt.green)}}l.take({x:I.x,z:I.z,hx:16,hz:13})}for(let[I,P,k,S]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let L=Math.max(-.5,f(I,P)),F=te(I,L-1,P,k),X=[];for(let V=0;V<=10;V++){let D=V/10*Math.PI,H=6*S,O=2.1*S*(1+.25*Math.sin(V*2.7));X.push([[Math.cos(D)*(H-O*.5),Math.sin(D)*(H-O*.5)*1.15,-1.3*S],[Math.cos(D)*(H+O*.5),Math.sin(D)*(H+O*.5)*1.15,-1.3*S],[Math.cos(D)*(H+O*.5),Math.sin(D)*(H+O*.5)*1.15,1.3*S],[Math.cos(D)*(H-O*.5),Math.sin(D)*(H-O*.5)*1.15,1.3*S]].map(N=>F(...N)))}o.fc=re.rock;for(let V=0;V<10;V++)for(let D=0;D<4;D++){let H=(D+1)%4;o.quad(X[V][D],X[V][H],X[V+1][H],X[V+1][D]),o.line(X[V][D],X[V+1][D],bt.rock)}o.fc=null;for(let V of X)o.poly(V,bt.rock,!0);for(let V of[1,-1]){let D=F(V*6*S,0,0);x({x:D[0],z:D[2],hx:1.4*S,hz:1.3*S,yaw:k},L-4,L+5*S,1)}}for(let I=0;I<9;I++){let P=-40+I*9.5+r()*3,k=197+r()*5-Math.abs(I-4)*1.3,S=f(P,k);if(S<.4||e.near(P,k).d<3)continue;let L=te(P,S,k,r()*6);ue(o,L,0,1.7,0,1.6,.05,.6,8,[bt.red,bt.blue,bt.lamp][I%3]),Te(o,L(0,0,0),L(0,1.8,0),.04,re.white),o.line(L(0,0,0),L(0,1.8,0),bt.ink,0,1.4),x({x:P,z:k,r:.08},S-1,S+1.7,1)}let m=[["blue",bt.blue],["big",bt.green],["red",bt.red]].map(([I,P],k)=>{let S=h(I),L=I==="big"?5:0,F=S.x,X=S.z+L,V=f(F,X),D=n.near(F,X),H=e.way([D.p[0],D.p[1]],[F,X]),O=[...H],N=(w,E,C,z)=>{for(let G=0;G<6;G++){let J=$=>{let Q=w+(C-w)*$,Z=E+(z-E)*$;return[Q,f(Q,Z)+.15,Z]};un(o,J(G/6),J((G+1)/6),.3,P),Ce(o,()=>o.line(J(G/6),J((G+1)/6),P,0,2))}};for(let w=0;w<8;w++){let E=w/8*6.283,C=F+Math.cos(E)*6.4,z=X+Math.sin(E)*6.4;if(e.near(C,z).d<1.4||Math.hypot(C-S.x,z-S.z)<3||l.at(C,z,0)&&I!=="big")continue;let G=f(C,z),J=2.4+w%2*.9;_e(o,te(C,G-.5,z,-E),0,0,0,.8,J,.6,bt.rock,k+1),x({x:C,z,hx:.4,hz:.3,yaw:-E},G-1,G+J-.5,1)}I!=="big"&&l.take({x:F,z:X,hx:8,hz:8});for(let w=0;w<H.length-1;w++)w>H.length-4&&N(H[w][0],H[w][2],H[w+1][0],H[w+1][2]);let M=H[H.length-1];return N(M[0],M[2],F+(M[0]-F)*.4,X+(M[2]-X)*.4),{x:F,y:V,z:X,s:D.s,col:P,from:O}}),R=(I,P,k)=>{ue(o,I,0,0,0,.24,.14,P*.42,4,bt.rock,{nobase:1,fc:re.trunk}),ue(o,I,0,P*.34,0,P*.16,P*.33,P*.2,7,k),ue(o,I,0,P*.54,0,P*.33,P*.27,P*.22,7,k,{nobase:1}),ue(o,I,0,P*.76,0,P*.27,.05,P*.2,7,k,{nobase:1})},B=(I,P,k,S)=>{let L=.5+r()*.4,F=r()*3;a.line([I,P,k],[I,P+L,k],bt.ink,0,.8);for(let X=0;X<3;X++){let V=Math.cos(F+X*1.05)*.2,D=Math.sin(F+X*1.05)*.2;Ce(a,()=>a.line([I-V,P+L+.05,k-D],[I+V,P+L+.05,k+D],S,0,1.2)),ve(a,[[I-V,P+L+.08,k-D],[I-D*.35,P+L,k+V*.35],[I+V,P+L+.08,k+D],[I+D*.35,P+L,k-V*.35]],a.sur.get(S)||S)}};for(let I=0;I<1e3;I++){let P=r()*6.283,k=Math.sqrt(r())*208,S=Math.cos(P)*k,L=Math.sin(P)*k,F=e.near(S,L).d,X=f(S,L);if(F<3||X<1.2||l.at(S,L,2)||np(S,L)<20&&S<-120)continue;let V=y(S,L),D=5+r()*5;if(V===bt.blue||!V&&r()<.7){for(let O=0;O<5;O++){let N=S+r()*6-3,M=L+r()*6-3;e.near(N,M).d>.6&&B(N,f(N,M),M,V||[bt.lamp,bt.red,bt.blue][r()*3|0])}if(r()<.93)continue}let H=te(S,X-.15,L,r()*6);V===bt.red||V===bt.blue?R(H,D,V):hu(o,H,D*1.2,bt.green),x({x:S,z:L,r:.34},X-1,X+D,1),l.take({x:S,z:L,hx:.5,hz:.5})}for(let I of e.roads)for(let P=0;P<I.P.L*.9;P++){let k=p(I.P,r()*I.P.L,(I.w+.4+r()*5)*(r()<.5?1:-1));k.y<.8||e.near(k.x,k.z).d<.2||a.line([k.x,k.y,k.z],[k.x+r()*.3-.15,k.y+.25+r()*.35,k.z+r()*.3-.15],bt.ink,0,.8)}for(let I=0,P=0;I<300&&P<34;I++){let k=r()*6.283,S=60+r()*150,L=Math.cos(k)*S,F=Math.sin(k)*S,X=f(L,F),V=.7+r()*1.3;e.near(L,F).d<3+V||X<.8||l.at(L,F,V+1)||(ue(o,te(L,X-.6,F,r()*6),0,0,0,V,V*.55,.6+V*.8,6,bt.rock),x({x:L,z:F,r:V*.85},X-1,X+V*.8),l.take({x:L,z:F,hx:V,hz:V}),P++)}for(let[I,P,k,S]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let L=[];for(let V=0;V<12;V++){let D=V/12*6.283,H=S*(.8+r()*.35);L.push([I+Math.cos(D)*H,P+r()*1.5,k+Math.sin(D)*H])}let F=[I+2,P-S*1.1,k],X=L.map(V=>[I+(V[0]-I)*.62,P-S*.42-r()*2,k+(V[2]-k)*.62]);L.forEach((V,D)=>{let H=L[(D+1)%12],O=X[D],N=X[(D+1)%12];o.fc=re.grass,o.tri([I,P+1,k],V,H,5),o.fc=re.isle,o.quad(V,H,N,O,5).tri(O,N,F,5),o.line(V,H,bt.ink,5,1.3).line(O,N,bt.rock,5).line(V,O,bt.rock,5).line(O,F,bt.rock,5)}),o.fc=null;for(let V=0;V<4;V++)hu(o,te(I+r()*S-S/2,P+.6,k+r()*S-S/2,0),6,bt.green)}for(let I=0;I<22;I++){let P=r()*6.283,k=150+r()*190,S=Math.cos(P)*k,L=Math.sin(P)*k,F=70+r()*50,X=16+r()*18,V=[Math.cos(P+1.57),Math.sin(P+1.57)],D=[];for(let H=0;H<=24;H++){let O=H/24*Math.PI,N=.32+.2*Math.abs(Math.sin(O*3.5+I));D.push([S+V[0]*Math.cos(O)*X,F+Math.sin(O)*X*N,L+V[1]*Math.cos(O)*X])}for(let H=0;H<24;H++)ve(o,[[S,F-.5,L],D[H],D[H+1]],re.white,5,1);o.poly(D,bt.cloud,!0,5,1.3)}for(let I=0;I<26;I++){let P=e.roads[I%3===0?0:1+I%(e.roads.length-1)],k=p(P.P,20+r()*(P.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));l.at(k.x,k.z,1)||Math.abs(k.z+8)<48&&k.x<-170||c.ball(k.x,k.y,k.z,.45+r()*.25,{col:[bt.red,bt.green,bt.blue][I%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let I=h("farm");for(let P=0;P<7;P++)c.box(I.x-3+P%4*.98,I.h+(P>>2)*.86,I.z+9,.46,.42,.46,0,{col:re.wood})}let U=p(n,s-1,0),W=n.at(2);return{mode:"bike",P:c,pal:bt,W:n,frame:o,fine:a,land:u,net:e,lights:m,props:c.props,rings:A,mills:v,start:{x:0,y:f(0,184),z:184,yaw:W.yaw},gate:{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:I=>{let P=Math.hypot(I.x,I.z);P>Iu&&(I.x*=Iu/P,I.z*=Iu/P)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([I,P,k,S,L])=>({name:I,x:P,z:k,at:[S,L],y:I==="\u3064\u308A\u6A4B"?De:void 0,r:I==="\u3064\u308A\u6A4B"?40:22,h:I==="\u5927\u304D\u306A\u6728"?24:I==="\u3064\u308A\u6A4B"?22:I==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(I,P,k,S){for(let[L,F,X,V,D]of[[40,118,40,bt.red,0],[-120,-150,46,bt.blue,2],[120,-30,52,bt.lamp,4]]){let H=X+Math.sin(P*.25+D)*4,O=L+Math.sin(P*.07+D)*10,N=6,M=(w,E)=>[O+Math.cos(w)*Math.sin(E)*N,H-Math.cos(E)*N*1.15,F+Math.sin(w)*Math.sin(E)*N];for(let w=0;w<12;w++){let E=w/12*6.2832,C=[];for(let z=0;z<=8;z++)C.push(M(E,.42+z/8*2.72));S.fill.fc=w%2?re.white:a.sur.get(V)||V;for(let z=0;z<8;z++)S.fill.quad(C[z],C[z+1],M(E+.5236,.42+(z+1)/8*2.72),M(E+.5236,.42+z/8*2.72));S.dev&&I.poly(C,V,0,1.2),w%3===0&&I.line(C[0],[O+Math.cos(E)*.9,H-9.6,F+Math.sin(E)*.9],bt.ink,.9)}if(_e(S.fill,te(O,H-10.8,F,0),0,0,0,1.6,1.2,1.6,re.wood),!!S.dev){for(let w of[.42,1,1.57,2.2]){let E=Math.sin(w)*N;S.ring((C,z)=>[O+C,H-Math.cos(w)*N*1.15,F+z],E,16,V,1)}for(let w of[-9.6,-10.8])I.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([E,C])=>[O+E,H+w,F+C]),bt.road,1,1.2);for(let[w,E]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])I.line([O+w,H-9.6,F+E],[O+w,H-10.8,F+E],bt.road,1.2)}}},route:(I,P)=>{let k=[],S=Math.sign(P-I)||1;for(let L=I+8*S;(P-L)*S>0;L+=8*S){let F=n.at(L);k.push([F[0],F[2],F[1]])}return k}}}var ee=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,Xn(t)]));Object.assign(ee,{fog:.0125,day:0});var We=ee.S=Object.fromEntries(Object.entries({walls:["#8fc0cc","#a3b9c4","#8ec2bd","#a5bcd0"],blocks:["#86b4cc","#97bfc8"],roofs:["#4478a0","#5a6d9c","#3f8a94"],awns:["#b07a5e","#4f9aa0"],floor:"#4a8a96",deep:"#2a6284",rim:"#4a8c9c",street:"#5b8c9f",line:"#c8f0f5",rock:"#5590a8",stone:"#7fb0c0",glass:"#17456a",light:"#ffe6a0",sign:"#ffcf87",door:"#2a4f6c",metal:"#8ab6c8",wood:"#6f8a8c",torii:"#d9684e",hull:"#7c7f86",tower:"#a7cbd0",blade:"#ffd98f",train:"#8fb9c6",trainTop:"#4d7f97",tire:"#123a58",whale:"#4b86ad",belly:"#b7dbe6",weed:"#2f9c7c",weed2:"#56bd84",top:"#6fd0e4"}).map(([i,t])=>[i,Array.isArray(t)?t.map(Xn):Xn(t)]));ee.light={sun:[.15,.95,.2],c:[.42,.55,.52],sky:[.62,.74,.78],gnd:[.5,.58,.68]};var Pu=132,EM=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*Tn((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*Tn((e-60)/50)-21*Tn(1-s/15)*Tn((112-e)/26)};function rp(){let i=_r(23),t=new nn,e=new nn,n=new nn,s=Cr(),r=(g,T)=>{let A=g+66,b=T+6;return Math.hypot(Math.max(0,Math.abs(A)-30),Math.max(0,Math.abs(b)-34))},o=-43,a=Tr(-172,-172,172,172,4,(g,T)=>{let A=EM(g,T),b=Tn(r(g,T)/18);return o+(A-o)*b}),h=a.at,l=Er({g:-.25,drag:1.6,at:h}),u=(g,T,A,b)=>l.solid(Object.assign({yaw:0,y0:T,y1:A},g,b?{thin:1}:{}));for(let g of[t,e,n])g.sur=new Map([[ee.ink,We.metal],[ee.dim,We.stone],[ee.road,We.stone],[ee.rock,We.rock],[ee.warm,We.torii]]);Rr(t,a,null,(g,T,A)=>A<-50?We.deep:r(g,T)<1?We.street:A>-34?Ds(We.rim,.1*Math.sin(A*.8)):Ds(We.floor,.1*Math.sin(A*1.1)+.05*Math.sin(g*.13)*Math.cos(T*.12))),Z0(t,a,2,(g,T,A,b)=>b%5===0?ee.rock:ee.dim,1.2);{for(let T=-15;T<15;T++)for(let A=-15;A<15;A++){let b=T*12,v=A*12,m=Math.sin(T*3.1+A*1.7)*4;Math.hypot(b,v)>176||(ve(t,[[b,0,v],[b+12,0,v],[b+12,0,v+12],[b,0,v+12]],ee.bg.map((R,B)=>R+(We.top[B]-R)*(.68+.12*Math.sin(b*.035)*Math.cos(v*.03)+.05*Math.sin((b+v)*.09))),7,1),t.wire=!0,t.line([b+m,0,v],[b+12,0,v+m],ee.road,7,.9).line([b+m,0,v],[b,0,v+12],ee.ink,7,.7))}t.wire=!0;for(let T=0;T<70;T++){let A=i()*6.283,b=i()*110,v=Math.cos(A)*b,m=Math.sin(A)*b,R=10+i()*16,B=4;for(let U=0;U<B;U++){let W=ee.road.map((I,P)=>ee.bg[P]+(I-ee.bg[P])*(.42-U*.1));t.line([v+U*R*.05,-U*R/B,m],[v+(U+1)*R*.05,-(U+1)*R/B,m],W,0,.8)}}t.wire=!1}let f=(g,T,A,b,v)=>{let m=h(g,T)-(v.sink||1),R=ss(g,m,T,A,b,v.b),B=Ni(t,e,R,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},v),ee,i),U=Math.sin(Math.abs(b))*B*.5;u({x:g-Math.cos(A)*Math.sin(b)*B*.4,z:T+Math.sin(A)*Math.sin(b)*B*.4,hx:v.w/2+U*.5,hz:v.d/2,yaw:A},m-2,m+B*Math.cos(b)*.98),s.take({x:g,z:T,hx:v.w/2+1,hz:v.d/2+1,yaw:A})},c=-66;for(let g of[1,-1]){let T=-40;for(;T<26;){let A=i()<.3,b=A?11:7+i()*2,v=A?9:7,m=c+g*(5+v/2+i());g>0&&T>-14&&T<2||f(m,T+b/2,-g*Math.PI/2,(i()-.5)*.24,{w:b,d:v,fl:A?4:2,kind:A?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),T+=b+1.6+i()*2}}for(let g of[1,-1])for(let T=-40;T<30;T+=3)Ce(t,()=>t.line([c+g*3,o+.08,T],[c+g*3,o+.08,T+3],ee.road,0,1.2)),un(t,[c+g*3,o+.1,T],[c+g*3,o+.1,T+3],.16,We.line);for(let g=-40;g<30;g+=5)Ce(t,()=>t.line([c,o+.08,g],[c,o+.08,g+2.4],ee.road)),un(t,[c,o+.1,g],[c,o+.1,g+2.4],.18,We.line);for(let[g,T,A,b,v]of[[c-3.8,-30,0,.16,1],[c+3.8,-8,3.1,-.2,0],[c-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let m=h(g,T)-.4,R=ss(g,m,T,A,b);Gl(t,e,R,ee,v);let B=R(0,2.4,0);u({x:B[0],z:B[2],r:.3},m-1,m+5,1)}{let g=c+1,T=44,A=h(g,T)-.3,b=ss(g,A,T,1.2,.1,.12),v=ss(g+16.5,h(g+15,T-7)-.2,T-8.5,1,-.06,.05);for(let[m,R,B,U]of[[b,g,T,1.2],[v,g+16.5,T-8.5,1]])Wl(t,m,ee,1),Ce(t,()=>_e(t,m,0,.62,0,16.7,2.4,2.6,ee.ink)),t.wire=!0,Xl((W,I,P,k,S)=>t.line(W,I,P,S,k),m,ee.ink,ee.lamp,1),t.wire=!1,u({x:R,z:B,hx:8.4,hz:1.5,yaw:U},A-2,A+3.6),s.take({x:R,z:B,hx:9,hz:2.5,yaw:U})}for(let g=0;g<4;g++){let T=-34+g*7,A=-58-g*3,b=h(T,A)-.5,v=ss(T,b,A,1.95,g%2?.09:-.07,0);Hl(t,v,1.9,ee.warm,1);for(let m of[-3.2,3.2]){let R=v(m,2,0);u({x:R[0],z:R[2],r:.36},b-1,b+6,1)}}{let A=h(6,-84)-1,b=ss(6,A,-84,.5,.22,.1);ue(t,b,0,0,0,1.9,.95,17,9,ee.ink,{fc:We.tower}),ue(t,b,0,17,0,1.2,.1,1.8,9,ee.ink,{fc:We.torii});for(let v=0;v<4;v++){let m=v*Math.PI/2+.3,R=Math.cos(m),B=Math.sin(m),U=(W,I)=>b(W*R-I*B,16.6+W*B+I*R,1.9);ve(t,[U(.15,1.6),U(1.9,1.6),U(1.9,9),U(.15,9)],We.blade,2),Te(t,U(0,0),U(0,9.1),.13,We.wood,2),t.line(U(0,0),U(0,9),ee.lamp,2,1.4).poly([U(0,1.6),U(1.9,1.6),U(1.9,9),U(0,9)],ee.lamp,!1,2);for(let W=1;W<6;W++)t.line(U(0,1.6+W*1.2),U(1.9,1.6+W*1.2),ee.lamp,2,.7)}for(let v=0;v<4;v++){let m=b(0,2+v*4.2,0);u({x:m[0],z:m[2],r:1.8-v*.2},m[1]-2.4,m[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let A=h(40,78)-.8,b=ss(40,A,78,2.2,.32,.05);Vl(t,b,4.2,ee),u({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},A-2,A+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let p=[{x:-27,y:o+6,z:8},{x:46,y:h(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let g=p[0];for(let T=0;T<4;T++){let A=5+T*.3,b=g.x+4+T*5;for(let v of[0,.8])Bi(t,(m,R)=>[b+v,g.y+R,g.z+m],A,14,ee.ink,T<2?1:0,1.3);for(let[v,m]of[[A,ee.ink],[A+.9,ee.dim]])for(let R=0;R<14;R++){let B=R/14*6.283,U=Math.cos(B)*v,W=Math.sin(B)*v;t.line([b,g.y+W,g.z+U],[b+.8,g.y+W,g.z+U],m)}Bi(t,(v,m)=>[b+.4,g.y+m,g.z+v],A+.9,14,ee.dim),ii(t,(v,m,R)=>[b+.4+R,g.y+m,g.z+v],A,A+.9,.8,14,We.stone,T<2?1:0),t.fc=We.stone;for(let v=0;v<0;v++){let m=(U,W)=>[b+.4,g.y+Math.sin(U)*W,g.z+Math.cos(U)*W],R=v/14*6.283,B=(v+1)/14*6.283;t.quad(m(R,A),m(B,A),m(B,A+.9),m(R,A+.9))}t.fc=null;for(let v of[1,-1])u({x:b+.4,z:g.z+v*(A+.45),hx:.45,hz:.5},g.y-3.2,g.y+3.2,1);u({x:b+.4,z:g.z,hx:.45,hz:3.6},g.y+A,g.y+A+.9,1),s.take({x:b,z:g.z,hx:2,hz:7})}}for(let g=0;g<90;g++){let T=i()*6.283,A=16+i()*118,b=Math.cos(T)*A,v=Math.sin(T)*A,m=2+i()*8,R=1.4+i()*3.4;if(r(b,v)<3||s.at(b,v,R+1.5)||p.some(W=>Math.hypot(W.x-b,W.z-v)<8+R))continue;let B=h(b,v)-1.5,U=te(b,B,v,i()*6);ue(t,U,0,0,0,R,R*.62,m,6,ee.rock,{nobase:1}),ue(t,U,0,m,0,R*.62,.1,m*.25,6,ee.rock,{nobase:1}),u({x:b,z:v,r:R*.86},B-6,B+m*1.08),s.take({x:b,z:v,hx:R,hz:R})}let x=(g,T,A,b)=>{let v=h(g,T),m=(R,B,U,W,I)=>{let P=[R[0]+Math.cos(B)*Math.cos(U)*W,R[1]+Math.sin(U)*W,R[2]+Math.sin(B)*Math.cos(U)*W];if(Te(I>1?t:e,R,P,(.03+I*.028)*A,b,0,I>1?5:3,(.012+I*.028)*A),Ce(I>1?t:e,()=>(I>1?t:e).line(R,P,b,0,.8+I*.35)),I)for(let k of[-.6,.55])m(P,B+k*(1+i()),U+(i()-.4)*.5,W*.72,I-1)};for(let R=0;R<3;R++)m([g,v,T],i()*6.283,1+i()*.4,A,3)},_=(g,T,A,b)=>{let v=h(g,T),m=i()*3.14,R=(B,U)=>[g+Math.cos(m)*B*A,v+U*A,T+Math.sin(m)*B*A];for(let B=0;B<=8;B++){let U=Math.PI*(.12+.76*B/8);t.line(R(0,0),R(Math.cos(U),.25+Math.sin(U)),b,0,.9)}for(let B=0;B<8;B++){let U=(W,I)=>{let P=Math.PI*(.12+.76*W/8);return R(Math.cos(P)*I,(.25+Math.sin(P))*I)};ve(t,[R(0,0),U(B,.5),U(B+1,.5)],b),ve(t,[U(B,.5),U(B,1),U(B+1,1-.06*(B%2)),U(B+1,.5)],b.map(W=>W*.86))}for(let B of[.5,.75,1])t.poly(Array.from({length:9},(U,W)=>{let I=Math.PI*(.12+.76*W/8);return R(Math.cos(I)*B,(.25+Math.sin(I))*B)}),b,!1,0,B===1?1.2:.7)};for(let g=0;g<90;g++){let T=i()*6.283,A=i()*26,b=4+Math.cos(T)*A*1.3,v=34+Math.sin(T)*A;if(s.at(b,v,1))continue;let m=[ee.coral,ee.warm,ee.jelly][i()*3|0];i()<.6?x(b,v,.8+i()*.9,m):_(b,v,1+i()*1.6,m)}let y=(g,T,A)=>{let b=h(g,T),v=[g,b,T],m=Math.ceil(A/1.7);for(let R=1;R<=m;R++){let B=[g+Math.sin(R*.9+g)*.25,b+R*A/m,T+Math.cos(R*.7+T)*.25];if(n.line(v,B,ee.weed,6,2.6),R<m){let U=R%2?1:-1,W=[B[0]+.75*U,B[1]+.65,B[2]+.3*U];ve(n,[B,[B[0]+.42*U,B[1]+.12,B[2]+.17*U],W,[B[0]+.1,B[1]+.9,B[2]]],R%3?We.weed:We.weed2,6),n.line(B,W,ee.weed,6,1).line(W,[B[0]+.1,B[1]+.9,B[2]],ee.weed,6,.8)}v=B}};for(let g=0;g<330;g++){let T=g<220,A=i()*6.283,b=T?5+Math.sqrt(i())*34:10+i()*105,v=(T?p[1].x:0)+Math.cos(A)*b,m=(T?p[1].z:0)+Math.sin(A)*b;Math.hypot(v,m)>124||r(v,m)<1||s.at(v,m,.6)||y(v,m,T?9+i()*13:4+i()*9)}for(let g=0;g<40;g++){let T=i()*6.283,A=8+i()*90,b=Math.cos(T)*A,v=Math.sin(T)*A,m=Math.max(h(b,v)+4,-36+i()*30),R=.25+i()*.3;s.at(b,v,1.5)||r(b,v)<1||l.box(b,m,v,R,R*1.2,R,i()*3,{col:g%3?ee.lamp:ee.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let d=p.map((g,T)=>Object.assign({col:[ee.road,ee.weed,ee.jelly][T],float:1,from:T?[[g.x*.55,Math.max(g.y+10,-26),g.z*.55]]:[[2,-28,4],[-6,g.y,8]],back:T===0?[[-6,g.y,8],[2,-28,4]]:[[g.x*.7,g.y+12,g.z*.7]]},g));return{mode:"swim",P:l,pal:ee,frame:t,fine:e,weed:n,land:a,lights:d,props:l.props,jelly:Array.from({length:30},(g,T)=>{let A=T<20,b=i()*6.283,v=A?4+i()*17:24+i()*70,m=(A?p[2].x:0)+Math.cos(b)*v,R=(A?p[2].z:0)+Math.sin(b)*v;return{x:m,y:Math.max(h(m,R)+5,(A?p[2].y:-20)-7+i()*14),z:R,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(g,T)=>({n:22,r:13+T*9,y:-12-T*2.4,a:T*1.4,v:(T%2?-1:1)*(.1+.016*(8-T))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([g,T,A,b,v,m,R])=>({name:g,x:T,z:A,at:[b,v],y:Math.max(m,h(b,v)+1.5),yaw:R,r:g==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:g=>{let T=Math.hypot(g.x,g.z);T>Pu&&(g.x*=Pu/T,g.z*=Pu/T),g.y=Math.min(-.9,Math.max(h(g.x,g.z)+.9,g.y))}}}var op=["real","tria","athlon","home"],ap={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},CM=()=>({i:0,lit:[],times:{},t:0,done:!1}),lp=i=>op[i.i],_c=i=>Math.min(1,ap[lp(i)].lights),wc=i=>i.lit.length>=_c(i);function cp(i,t){return i.done||i.lit.includes(t)||t<0||t>=ap[lp(i)].lights?!1:(i.lit.push(t),!0)}var hp=i=>Object.assign(CM(),{i:Math.max(0,op.indexOf(i))});var Ac=(i,t,e)=>Math.max(t,Math.min(e,i));var up=.008333333333333333,fp={x:0,y:0,z:0,w:1},Ir=(i,t)=>i<<16|t,dp=Ir(1,15),pp=Ir(2,15),RM=Ir(4,1),IM=Ir(8,2),PM=Ir(4,3),mp={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function gp(i,t,e,n,s){let r={...mp[e]},o=new i.World({x:0,y:-t.g,z:0}),a=i.CoefficientCombineRule.Min,h=new Map,l=e==="swim";o.timestep=up;let u=(D,H,O)=>D.setFriction(H).setRestitution(O).setFrictionCombineRule(a).setRestitutionCombineRule(a),f=D=>o.createCollider(u(D,1,1).setCollisionGroups(dp)),c=D=>({x:0,y:Math.sin(D/2),z:0,w:Math.cos(D/2)}),p=t.at.field;if(p){let D=new Float32Array(p.nx*p.nz);for(let N=0;N<p.nz;N++)for(let M=0;M<p.nx;M++)D[M*p.nz+N]=p.h[N*p.nx+M];let H=(p.nx-1)*p.step,O=(p.nz-1)*p.step;f(i.ColliderDesc.heightfield(p.nz-1,p.nx-1,D,{x:H,y:1,z:O}).setTranslation(p.x0+H/2,0,p.z0+O/2))}for(let D of t.solids){let H=(D.y1-D.y0)/2;if(!(H<=0))if(D.r)f(i.ColliderDesc.cylinder(H,D.r).setTranslation(D.x,D.y0+H,D.z));else if(D.slope){let O=[];for(let M of[-D.hx,D.hx])for(let w of[-D.hz,D.hz])O.push(M,D.y0,w,M,D.y1+(w>0?D.slope:0),w);let N=i.ColliderDesc.convexHull(new Float32Array(O));N&&f(N.setTranslation(D.x,0,D.z).setRotation(c(D.yaw||0)))}else f(i.ColliderDesc.cuboid(D.hx,H,D.hz).setTranslation(D.x,D.y0+H,D.z).setRotation(c(D.yaw||0)))}l&&s!==null&&f(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let x=t.g>0?t.g:1;for(let D of t.props){D.c=D.home.c.slice(),D.rot=D.home.rot.slice();let[H,O,N]=D.c,M=D.rot,w=i.RigidBodyDesc.dynamic().setTranslation(H,O,N).setRotation({x:M[0],y:M[1],z:M[2],w:M[3]}).setLinearDamping((t.drag||0)+(D.drag||0)).setAngularDamping((t.drag||0)+(D.drag||0)+.15).setCcdEnabled(!!D.r).setGravityScale(D.g==null||!t.g?1:D.g/t.g),E=D.body=o.createRigidBody(w),C=z=>o.createCollider(u(z,D.fric,D.bounce).setCollisionGroups(pp),E);if(D.r){let z=.6666666666666666*D.mass*D.r*D.r;C(i.ColliderDesc.ball(D.r).setMassProperties(D.mass,{x:0,y:0,z:0},{x:z,y:z,z},fp))}else D.cone?(C(i.ColliderDesc.cuboid(D.hx,.02,D.hz).setTranslation(0,.02-D.hy,0).setMass(D.mass*.65)),C(i.ColliderDesc.cone(D.hy-.02,D.hx*.72).setTranslation(0,.02,0).setMass(D.mass*.35))):C(i.ColliderDesc.cuboid(D.hx,D.hy,D.hz).setMass(D.mass));h.set(E.handle,D),D.vol=D.r?4.19*D.r**3:D.cone?D.hx*D.hz*D.hy*2:D.hx*D.hy*D.hz*8,D.half=D.r||D.hy,D.was={x:0,y:0,z:0},E.sleep()}let _=D=>{let H=o.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(D.x,D.y+D.hy,D.z).setRotation(c(D.yaw||0)));return o.createCollider(u(i.ColliderDesc.cuboid(D.hx,D.hy,D.hz),1,.2).setCollisionGroups(dp),H),H},y=t.movers.map(D=>{let H=D(0);return[D,H&&_(H)]}),d=l?0:(r.tall-r.low-2*r.r)/2,g=l?0:r.low+r.r+d,T=o.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+g,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),A=o.createCollider(u(l?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(d,r.r),0,0).setMass(r.mass).setCollisionGroups(l?PM:RM),T),b=l?A:o.createCollider(u(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-g,0).setCollisionGroups(IM),T),v=l?null:new i.Ball(r.foot),m=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),R={x:0,y:-1,z:0},B={R:i,W:o,me:T,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},U=D=>{let H=D.parent()&&h.get(D.parent().handle);return!H||!k.has(H)};function W(D,H){let O=o.castShape(D,fp,R,v,0,g-r.foot+H,!0,void 0,void 0,void 0,T,U);if(!O)return null;let N=D.y-O.time_of_impact-r.foot,M=O.normal1;m.origin=D;let w=o.castRayAndGetNormal(m,g+H+.3,!0,void 0,void 0,void 0,T,U);if(w){let C=D.y-w.timeOfImpact;Math.abs(C-N)<.14&&(N=C,M=w.normal)}let E=(w&&Math.abs(D.y-w.timeOfImpact-N)<1e-6?w:O).collider.parent();return{y:N,n:M,b:E&&h.get(E.handle)||null,o:E}}let I=()=>{let D=!1;return o.contactPairsWith(A,()=>{D=!0}),D};function P(D,H){let O=null;return o.contactPairsWith(b,N=>{let M=N.parent(),w=M&&h.get(M.handle);if(!w||O)return;let E=!1;if(o.contactPair(b,N,G=>{G.numContacts()>0&&(E=!0)}),!E)return;let C=T.translation(),z=M.translation();(z.x-C.x)*D+(z.z-C.z)*H>0&&(O=w)}),O}let k=new Set,S=(D,H)=>{for(let O=0;O<D.body.numColliders();O++)D.body.collider(O).setCollisionGroups(H)};function L(D,H,O,N,M){if(D.mass>6||D.half>.45)return;let w=(H.x*O.x+H.z*O.z)/N;B.time-D.seen<.05||(D.v0=w,D.jam=0),D.seen=B.time,!((D.jam+=M)<.1)&&(w<N*.8&&w-D.v0<.1&&(D.over=.7,k.add(D),S(D,Ir(2,7))),D.v0=w,D.jam=0)}let F=D=>{let H=D.parent()&&h.get(D.parent().handle);return!!H&&H.half>.38};B.sight=(D,H)=>{let O={x:H[0]-D[0],y:H[1]-D[1],z:H[2]-D[2]},N=o.castRay(new i.Ray({x:D[0],y:D[1],z:D[2]},O),1,!0,void 0,void 0,void 0,T,F);return N?Math.max(.12,N.timeOfImpact-.08):1};function X(D,H){let O=D.body,N=O.translation(),[M,w,E]=t.basis({rot:Object.values(O.rotation())}),C=(D.r||D.hx)/2,z=(D.r||D.hy)/2,G=(D.r||D.hz)/2,J=Math.abs(M[1])*C+Math.abs(w[1])*z+Math.abs(E[1])*G;for(let $=0;$<8;$++){let Q=$&1?C:-C,Z=$&2?z:-z,j=$&4?G:-G,tt={x:N.x+M[0]*Q+w[0]*Z+E[0]*j,y:N.y+M[1]*Q+w[1]*Z+E[1]*j,z:N.z+M[2]*Q+w[2]*Z+E[2]*j},st=Ac((s-tt.y+J)/(2*J),0,1);if(!st)continue;let at=O.velocityAtPoint(tt),rt=D.mass/8,mt=st*D.vol/8*1e3*t.g,ft=Math.min(.12,9*H*Math.sqrt(st));O.applyImpulseAtPoint({x:-at.x*rt*ft*.2,y:Math.min(mt,rt*t.g*8)*H-at.y*rt*ft,z:-at.z*rt*ft*.2},tt,!0)}}B.go=(D,H,O)=>{let N=Math.max(1,Math.round(O/up)),M=O/N,w={land:0,hit:0};o.timestep=M,B.push=0;for(let E=0;E<N;E++){let C=T.translation(),z=T.linvel(),G=z.x,J=z.y,$=z.z,Q=Math.hypot(H.x,H.z),Z=Q>.1?P(H.x/Q,H.z/Q):null;B.touch=Z,Z&&!l&&L(Z,z,H,Q,M);for(let tt of k)(tt.over-=M)<=0&&(k.delete(tt),S(tt,pp));let j=r.push/r.mass*M;if(l){H.kick&&!E&&(G+=H.kick[0],J+=H.kick[1],$+=H.kick[2]);let tt=1-Math.exp(-M*H.soft),st=(H.x-G)*tt,at=(H.y-J)*tt,rt=(H.z-$)*tt;if(Z){let mt=Math.hypot(st,at,rt),ft=mt>j?j/mt:1;st*=ft,at*=ft,rt*=ft,B.push=Math.min(mt,j)/M*r.mass}G+=st,J+=at,$+=rt}else{B.off-=M,H.up&&!E&&(B.on&&B.on.body.applyImpulseAtPoint({x:0,y:-r.mass*H.up,z:0},{x:C.x,y:C.y-g,z:C.z},!0),J=H.up+Math.max(0,J*.6),B.ground=!1,B.on=null,B.off=.12);let tt=C.y-g,st=W(C,B.ground?r.stick:.03);B.off>0&&st&&st.y<tt+.08&&(st=null);let at=0,rt=0;if(st&&(B.ground||J<=.5+Math.max(0,-(st.n.x*G+st.n.z*$)/st.n.y))&&st.n.y>.35){B.ground||(w.land=Math.max(w.land,-J),st.b&&st.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,J),z:0},{x:C.x,y:st.y,z:C.z},!0),B.ground=!0,J=0),B.n=st.n,B.on=st.b;let et=0;if(st.o&&!st.o.isFixed()){let Gt=st.o.velocityAtPoint({x:C.x,y:st.y,z:C.z});at=Gt.x,et=Gt.y,rt=Gt.z}let Rt=Ac(-(st.n.x*(G-at)+st.n.z*($-rt))/st.n.y,-12,12),It=Ac((st.y-tt)*900+(Rt+et-J)*60,e==="bike"?-t.g:-90,160);J+=It*M,st.b&&st.o.applyImpulseAtPoint({x:0,y:-r.mass*Ac(It+t.g,0,30)*M,z:0},{x:C.x,y:st.y,z:C.z},!0)}else B.ground=!1,B.on=null,B.n={x:0,y:1,z:0},J-=t.g*M,H.cut&&J>1.6&&(J-=14*M);let mt=H.x+at-G,ft=H.z+rt-$,yt=Math.hypot(mt,ft),Dt=Z?Math.min(j,H.acc*M):(B.ground?H.acc:H.air)*M,zt=yt>Dt?Dt/yt:1;Z&&(B.push=Math.min(yt,Dt)/M*r.mass),G+=mt*zt,$+=ft*zt}T.setLinvel({x:G,y:J,z:$},!0),B.on&&B.on.body&&B.on.body.wakeUp();for(let tt of y){let st=tt[0](B.time+M),at=tt[1];if(!st||!at){at&&o.removeRigidBody(at),tt[1]=st?_(st):null;continue}at.setNextKinematicTranslation({x:st.x,y:st.y+st.hy,z:st.z}),at.setNextKinematicRotation(c(st.yaw||0))}for(let tt of t.props){let st=tt.body;st.isSleeping()||(!l&&s!=null&&st.translation().y-tt.R<s&&X(tt,M),tt.was=st.linvel())}if(o.step(),B.time+=M,Z&&!l&&Z.mass<=6){let tt=T.linvel(),st=H.x/Q,at=H.z/Q,rt=G*st+$*at,mt=rt*r.mass/(r.mass+Z.mass)-j,ft=tt.x*st+tt.z*at;rt>0&&ft<mt&&!I()&&T.setLinvel({x:tt.x+st*(mt-ft),y:Math.min(tt.y,Math.max(J,0)),z:tt.z+at*(mt-ft)},!0)}for(let tt of t.props){let st=tt.body;if(st.isSleeping())continue;let at=st.translation(),rt=st.rotation(),mt=st.linvel();tt.c[0]=at.x,tt.c[1]=at.y,tt.c[2]=at.z,tt.rot=[rt.x,rt.y,rt.z,rt.w];let ft=Math.hypot(mt.x-tt.was.x,mt.y-tt.was.y+t.g*M,mt.z-tt.was.z);ft>.5&&Math.hypot(at.x-D.x,at.z-D.z)<14&&(w.hit=Math.max(w.hit,ft)),(at.y<-90||!Number.isFinite(at.y))&&B.back(tt)}}return V(D),w};let V=D=>{let H=T.translation(),O=T.linvel();D.x=H.x,D.y=H.y-g,D.z=H.z,D.vx=O.x,D.vy=O.y,D.vz=O.z,D.air=!l&&!B.ground};return B.move=(D,H)=>{T.setTranslation({x:D.x,y:D.y+g,z:D.z},!0),H&&(T.setLinvel({x:0,y:0,z:0},!0),B.ground=!1,B.off=0,B.on=null)},B.back=D=>{let{c:H,rot:O}=D.home;D.c=H.slice(),D.rot=O.slice(),D.body.setTranslation({x:H[0],y:H[1],z:H[2]},!0),D.body.setRotation({x:O[0],y:O[1],z:O[2],w:O[3]},!0),D.body.setLinvel({x:0,y:0,z:0},!0),D.body.setAngvel({x:0,y:0,z:0},!0)},B.body=D=>{r.mass=D.mass+(e==="bike"?10:0),r.push=mp[e].push*D.mass*D.power/55,A.setMass(r.mass)},B.free=()=>{for(let D of t.props)D.body=null;o.free()},B}var ki=(i,t,e)=>Math.max(t,Math.min(e,i)),Lo=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},LM={real:()=>Ru(!1),tria:sp,athlon:rp,home:()=>Ru(!0)},DM={run:1.9,bike:3.4,swim:3};function xp(i,t){let e=LM[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:gp(t,e.P,e.mode,n,e.water)}}function Lu(i,t){i.space.body(t);let e=ki(t.power,.7,1.4);i.man={acc:e,top:e**.3,jump:e**.2}}var Wn=(i,t,e)=>i.ev.push({type:t,v:e});function Du(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function Bu(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,o=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Wn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&i.space.move(e)}var Nu=(i,t)=>{t.land>.8&&Wn(i,"land",t.land),t.hit>0&&Wn(i,"bump",t.hit)};function BM(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Du(n,t,e),n.warm=ki(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let o=(5.4+1.3*n.warm)*i.man.top;n.coy=n.air?n.coy-e:.12;let a=0;n.buf>0&&n.coy>0&&(a=4.8*i.man.jump,n.buf=n.coy=0,Wn(i,"jump")),Nu(i,i.space.go(n,{x:t.x*o,z:t.z*o,acc:22*i.man.acc,air:7,up:a,cut:!t.hold},e));let h=Math.hypot(n.vx,n.vz),l=n.yaw;n.acc+=((h-n.v)/e-n.acc)*Math.min(1,e*8),n.v=h;let u=r>.1&&h<1?Math.atan2(t.x,t.z):h>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=Lo(n.yaw,u)*Math.min(1,e*12),n.bank+=(ki(Lo(l,n.yaw)/e*h*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let f=Math.sin(n.yaw),c=Math.cos(n.yaw);n.slope+=((s.at(n.x+f,n.z+c)-s.at(n.x-f,n.z-c))/2-n.slope)*Math.min(1,e*6),Bu(i,e)}function NM(i,t,e){let n=i.b,s=i.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));Du(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let a=0,h=0;if(o>.1){a=Lo(n.yaw,Math.atan2(t.x,t.z));let g=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),T=ki(a*5,-g,g)*e;n.yaw+=T,h=T/e*n.v*.055}n.bank+=(ki(h,-.55,.55)-n.bank)*Math.min(1,e*7);let l=(n.boost>0?15:10.5)*i.man.top,u=o*l*(Math.abs(a)>1.2?.35:1);n.coast=o<.1,n.air||(n.v+=ki(u-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5*i.man.acc)*e)-n.slope*r.g*.32*e,n.v=ki(n.v,0,18));let f=0;n.buf>0&&!n.air&&(f=3.6*i.man.jump,n.buf=0,Wn(i,"jump"));let c=Math.sin(n.yaw),p=Math.cos(n.yaw),x=n.v;Nu(i,i.space.go(n,{x:c*n.v,z:p*n.v,acc:45,air:3,up:f},e));let _=n.vx*c+n.vz*p;_<n.v*.6&&(x>5&&Wn(i,"bump",x),n.v=Math.max(o>.1?1.2:0,_));let y=(r.floor(n.x+c*.6,n.z+p*.6,n.y)-r.floor(n.x-c*.6,n.z-p*.6,n.y))/1.2;n.slope+=((n.air?0:ki(y,-1,1))-n.slope)*Math.min(1,e*9);let d=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(d-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(g=>{n.boost<1&&Math.hypot(g.x-n.x,g.z-n.z)<g.r+.6&&Math.abs(n.y+.8-g.y)<g.r&&(n.boost=1.6,g.hit=i.t,Wn(i,"ring",g))}),Bu(i,e)}function FM(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Du(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let h=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*h,Math.sin(n.pitch),Math.cos(n.yaw)*h]).map(u=>u*4.2),Wn(i,"swish")}let o=3.7*i.man.top;Nu(i,i.space.go(n,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),Bu(i,e);let a=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(a,n.vy),a>.25){let h=n.yaw;n.yaw+=Lo(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(ki(Lo(h,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,a)):0)-n.pitch)*Math.min(1,e*4)}var zM={run:BM,bike:NM,swim:FM};function Fu(i,t,e,n){let s=i.b,r=i.w;if(i.t+=n,zM[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),i.over)return;r.lights.forEach((h,l)=>{if(t.lit.includes(l)||h.awake===!1)return;(h.float?Math.hypot(h.x-s.x,h.y-s.y,h.z-s.z):Math.abs(h.y-s.y)<2.5?Math.hypot(h.x-s.x,h.z-s.z):99)<DM[s.mode]&&cp(t,l)&&(s.joy=2.5,Wn(i,"light",l),t.lit.length===_c(t)&&Wn(i,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?wc(t)?(i.over=!0,Wn(i,"gate")):i.near||(i.near=!0,Wn(i,"shut",_c(t)-t.lit.length)):a>o.r+3&&(i.near=!1)}function vp(i,t){let e=null,n=1e9;return i.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-i.b.x,s.z-i.b.z);o<n&&(n=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||zu(i)}function zu(i){let t=i.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var cs=["real","tria","athlon","home"];var Uu=i=>({v:1,who:i,night:1,t:0,limit:!0,at:"real",open:["real"],lit:{real:[],tria:[],athlon:[]},met:!1,end:!1}),Ou=i=>cs[cs.indexOf(i)+1]||null,hs=i=>cs.reduce((t,e)=>t+(i.lit[e]||[]).length,0);function ku(i){let t=null;for(let e of cs){let n=Ou(e);if(!i.open.includes(e)||!n)break;i.lit[e].length>=1&&!i.open.includes(n)&&(i.open.push(n),t=n)}return t}function yp(i,t){return i.end||!i.open.includes(t)?!1:(i.at=t,!0)}function Mp(i,t){return i.end||i.at==="home"?!1:(i.t+=t,i.limit&&i.t>=900)}function bc(i){i.night++,i.t=0,i.at="real",i.end=!1}function _p(i){i.end=!0,i.met=!0}var wp=i=>i.at==="home"?1:i.limit?Math.min(1,i.t/900):0;function Ap(i,t){let e=Uu(t);if(!i||i.v!==1)return e;let n=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=n(i.lit&&i.lit[s]);ku(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return i.night>0&&(e.night=Math.floor(i.night)),i.t>0&&i.t<900&&(e.t=i.t),e.limit=i.limit!==!1,e.open.includes(i.at)&&(e.at=i.at),e.met=!!i.met,e.end=!!i.end&&e.open.includes("home"),e}var bp={partner:"ren",start:[{who:"ren",text:"\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u2026\u2026\u3060\u3088\u306D\u3002\u901A\u3046\u306E\u3001\u9060\u3044\u3082\u3093\u306D"},{who:"ren",text:"\u3058\u3083\u3001\u5E30\u308B\u306D\u3002\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089"},{who:"nagi",text:"\u3046\u3093\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u7720\u308C\u306A\u3044\u306A\u3002\u3061\u3087\u3063\u3068\u8D70\u3063\u3066\u3053\u3088\u3046"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{wake:["\u30EC\u30F3\u3068\u8A71\u3057\u305F\u306E\u3001\u3053\u306E\u30D9\u30F3\u30C1\u3060","\u72AC\u306E\u8A71\u3092\u805E\u3044\u305F\u306E\u3001\u3053\u3053\u3060\u3063\u305F\u306A","\u3053\u306E\u6821\u5EAD\u3001\u30EC\u30F3\u3068\u8D70\u3063\u305F\u3063\u3051"],lit:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3057\u304B\u3001\u8A00\u3063\u3066\u306A\u3044","\u30EC\u30F3\u3001\u7B11\u3063\u3066\u307B\u3057\u304B\u3063\u305F\u306E\u304B\u306A","\u304A\u305D\u3044\u79C1\u306B\u3001\u5408\u308F\u305B\u3066\u304F\u308C\u3066\u305F"],open:"\u307E\u3060\u3001\u4F55\u304B\u5FD8\u308C\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{enter:"\u540C\u3058\u753A\u3060\u3002\u4E00\u5EA6\u3053\u308F\u308C\u3066\u3001\u76F4\u3057\u305F\u3093\u3060",wake:["\u3053\u306E\u30D9\u30F3\u30C1\u3001\u76F4\u3057\u3066\u4F7F\u3063\u3066\u308B","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u8DB3\u3042\u3068\u304C\u5149\u3063\u3066\u308B\u3002\u4E8C\u4EBA\u5206\u3042\u308B"],lit:["\u3044\u3064\u884C\u304F\u306E\u304B\u3001\u805E\u3051\u3070\u3088\u304B\u3063\u305F","\u3042\u306E\u591C\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F","\u3042\u308A\u304C\u3068\u3046\u3063\u3066\u3001\u8A00\u3063\u3066\u306A\u3044\u306A"],open:"\u5148\u8F29\u304C\u3084\u3081\u305F\u6642\u3082\u3001\u4E09\u65E5\u3042\u3068\u306B\u6CE3\u3044\u305F"},athlon:{wake:["\u96FB\u8ECA\u306E\u97F3\u304C\u3059\u308B","\u30EC\u30F3\u306E\u58F0\u3060\u3002\u72AC\u306E\u8A71\u3001\u3057\u3066\u308B","\u8DB3\u97F3\u304C\u3001\u3075\u305F\u3064\u805E\u3053\u3048\u308B"],lit:["\u305D\u3063\u304B\u3002\u79C1\u3001\u3055\u307F\u3057\u304B\u3063\u305F\u3093\u3060","\u3042\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044\u306A","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u3060\u3063\u305F\u306A"],open:"\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u3082\u5F85\u3061\u305F\u304F\u306A\u3044"},home:{enter:"\u3082\u3046\u5149\u306F\u5C4A\u304B\u306A\u3044\u3002\u81EA\u5206\u3067\u8A00\u308F\u306A\u304D\u3083"},meet:[{who:"ren",text:"\u3048\u3001\u30CA\u30AE\uFF1F\u3000\u3069\u3046\u3057\u305F\u306E\u3001\u3053\u3093\u306A\u65E9\u304F"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u307E\u3060\u3001\u8A00\u3063\u3066\u306A\u3044\u3053\u3068\u304C\u3042\u3063\u305F"}],words:{real:["\u3053\u306E\u524D\u306E\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u3088\u304F\u8003\u3048\u305A\u306B\u8A00\u3063\u305F","\u72AC\u306E\u8A71\u3001\u3042\u306E\u6642\u3061\u3083\u3093\u3068\u7B11\u3048\u306A\u304F\u3066\u3001\u3054\u3081\u3093","\u6821\u5EAD\u3067\u3001\u3044\u3064\u3082\u79C1\u306E\u901F\u3055\u306B\u5408\u308F\u305B\u3066\u304F\u308C\u3066\u305F\u3088\u306D"],tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u307B\u3093\u3068\u306F\u805E\u304D\u305F\u304B\u3063\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5BB6\u306B\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3088\u3002\u4E00\u4EBA\u3067","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u8A00\u3063\u3066\u306A\u304B\u3063\u305F"],athlon:["\u5F15\u3063\u8D8A\u3059\u3063\u3066\u805E\u3044\u3066\u3001\u3055\u307F\u3057\u304B\u3063\u305F","\u72AC\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"]},reply:{few:[{who:"ren",text:"\u2026\u2026\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u308F\u304B\u3063\u305F\u304B\u3089"},{who:"ren",text:"\u305D\u3063\u304B\u3002\u6765\u3066\u304F\u308C\u3066\u3001\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3093\u3060\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u3061\u3087\u3063\u3068\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u8003\u3048\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u305D\u306E\u6642\u306F\u3001\u51FA\u3066\u3053\u306A\u304B\u3063\u305F"},{who:"ren",text:"\u5E73\u6C17\u306A\u3093\u3060\u3068\u601D\u3063\u3066\u305F"},{who:"nagi",text:"\u3088\u304F\u8A00\u308F\u308C\u308B"},{who:"ren",text:"\u6B21\u306F\u5F85\u3064\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5E73\u6C17\u306A\u3093\u3060\u3068\u601D\u3063\u3066\u305F\u3088\u3002\u6B21\u306F\u3001\u5F85\u3064\u304B\u3089"},{who:"nagi",text:"\u3046\u3093"},{who:"ren",text:"\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u99C5\u306B\u3044\u305F\uFF1F\u3000\u4F3C\u305F\u4EBA\u304C\u898B\u3048\u305F\u6C17\u304C\u3057\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3001\u6C17\u306B\u3057\u306A\u3044\u3067\u3002\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3057"},{who:"ren",text:"\u6821\u5EAD\u3001\u3060\u308C\u3082\u3044\u306A\u304B\u3063\u305F\u3002\u4E00\u4EBA\u3060\u3068\u3001\u3059\u3050\u7D42\u308F\u308B\u306D"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u305D\u306E\u671D\u3001\u30CA\u30AE\u306F\u5C11\u3057\u6CE3\u3044\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u3082\u304B\u304B\u3089\u306A\u304B\u3063\u305F\u3002"};var Mn={nagi:bp},Tc=["nagi","ren","kaya"];function Sp(i){let t=Mn[i.who],e=hs(i),n=cs.flatMap(s=>(i.lit[s]||[]).slice().sort().map(r=>({who:i.who,text:t.words[s][r]})));return[...t.meet,...n,...t.reply[e>=9?"all":e>3?"many":"few"]]}var Tp=i=>{let t=Mn[i.who].late;return t[Math.min(i.night,t.length)-1]};var Ec={run:13,bike:20,swim:13},Ep={run:7,bike:10,swim:7},OM={run:3.5,bike:6,swim:3.5},Cc=(i,t)=>i.float?Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z):Math.hypot(i.x-t.x,i.z-t.z,Math.max(0,Math.abs(i.y-t.y)-2)),kM={nagi:(i,t,e)=>{let n=t.mode;return e<Ec[n]?i.min=Math.min(i.min,e):i.min>=Ep[n]&&(i.min=1e9),i.min<Ep[n]&&e>i.min+OM[n]}};function Cp(i,t){i.lights.forEach((e,n)=>{e.awake=t.includes(n),e.wake=e.awake?1:0,e.min=1e9})}function Rp(i,t,e,n){let s=-1;return t.w.lights.forEach((r,o)=>{!r.awake&&(e.lit.includes(o)||kM[i](r,t.b,Cc(r,t.b)))&&(r.awake=!0,e.lit.includes(o)||(s=o)),r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,n*2.2)}),s}var Ip=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Hu=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),HM={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function Pp(i,t,e){let n=HM[i],s=t.bg.slice(),r=t.top.slice();return o=>{if(!n)return e;let a=Math.pow(o,1.7),h={};t.bg=Hu(s,Ip(n.bg),a),t.top=Hu(r,Ip(n.top),a);for(let l in n.light)h[l]=Hu(e[l],n.light[l],a);return h}}var Gu=127.27272727272727,Dp="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",xS=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),Lp=.1;function Bp(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,o=null,a=0,h=null,l=0,u=()=>r||(r=fetch(n).then(c=>{if(!c.ok)throw new Error(n+" "+c.status);return c.arrayBuffer()}).then(c=>new Promise((p,x)=>i.decodeAudioData(c,p,x))).then(c=>{let p=c.getChannelData(0),x=0,_=0;for(let y=0;y<c.sampleRate*.25;y++){let d=Math.abs(p[y]);d>_&&(_=d,x=y)}a=x/c.sampleRate+.45-5e-4,o=c}).catch(c=>{throw r=null,c})),f=(c,p)=>{let x=i.currentTime;c.g.gain.cancelScheduledValues(x),c.g.gain.setTargetAtTime(0,x,p/3),c.s.stop(x+p*2)};return{load:u,async play(c=0,p=.05){let x=++l;if(await u(),x!==l)return;h&&f(h,.15);let _=i.createBufferSource(),y=i.createGain(),d=i.currentTime+.02;c=Math.max(0,c)%Gu,_.buffer=o,_.loop=!0,_.loopStart=a+Lp,_.loopEnd=a+Lp+Gu,_.connect(y),y.connect(s),y.gain.setValueAtTime(0,d),y.gain.linearRampToValueAtTime(1,d+p),_.start(d,a+c),h={s:_,g:y,t:d,at:c}},stop(c=.8){l++,h&&(f(h,c),h=null)},volume(c,p=.3){s.gain.setTargetAtTime(c,i.currentTime,p/3)},get now(){return h?(h.at+Math.max(0,i.currentTime-h.t))%Gu:null}}}var GM={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Vu={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Np(){let i=null,t,e,n=null,s=!0,r="",o=null,a=!1,h=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let _=i.createDynamicsCompressor();t.connect(_),_.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let y=e.getChannelData(0),d=0;for(let g=0;g<y.length;g++)d=d*.6+(Math.random()*2-1)*.4,y[g]=d}i.resume()}catch{i=null}},l=()=>{o||(o=Bp(i,t,{dir:"music/"})),a=!0,o.play(0,1.2).then(()=>{a?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):o.stop(.1)}).catch(()=>{})},u=()=>{if(a=!1,o&&o.stop(),n){let _=n;n=null,_.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>_.all.forEach(y=>{try{y.stop()}catch{}}),2500)}},f=_=>{if(r=_,!i||!s)return;u();let y=i.createGain(),d=i.currentTime,g=[];y.gain.value=0,y.gain.setTargetAtTime(1,d,1.6),y.connect(t);let T=i.createBiquadFilter();T.type="lowpass",T.frequency.value=_==="athlon"?520:1300;let A=i.createGain();T.connect(A),A.connect(y),GM[_].forEach((R,B)=>{for(let U of[-3,4]){let W=i.createOscillator(),I=i.createGain(),P=i.createOscillator(),k=i.createGain();W.type=B?"triangle":"sine",W.frequency.value=R/(B?1:2),W.detune.value=U,I.gain.value=.017,P.frequency.value=.05+B*.023+(U>0?.011:0),k.gain.value=.013,P.connect(k),k.connect(I.gain),W.connect(I),I.connect(T),W.start(),P.start(),g.push(W,P)}});let b=i.createBufferSource(),v=i.createBiquadFilter(),m=i.createGain();b.buffer=e,b.loop=!0,v.type="lowpass",v.frequency.value=Vu[_][0],m.gain.value=Vu[_][1],b.connect(v),v.connect(m),m.connect(y),b.start(),g.push(b),n={g:y,all:g,n:m,f:v,k:_,ch:A},l()},c=(_,y,d,g,T)=>{let A=i.currentTime+y,b=i.createOscillator(),v=i.createGain();b.type=T||"sine",b.frequency.value=_,v.gain.setValueAtTime(0,A),v.gain.linearRampToValueAtTime(g,A+.012),v.gain.exponentialRampToValueAtTime(1e-4,A+d),b.connect(v),v.connect(t),b.start(A),b.stop(A+d+.05)},p=(_,y,d,g)=>{let T=i.currentTime,A=i.createBufferSource(),b=i.createBiquadFilter(),v=i.createGain();A.buffer=e,A.playbackRate.value=.8+Math.random()*.4,b.type="bandpass",b.frequency.value=_,b.Q.value=g||.8,v.gain.setValueAtTime(d,T),v.gain.exponentialRampToValueAtTime(1e-4,T+y),A.connect(b),b.connect(v),v.connect(t),A.start(T,Math.random()),A.stop(T+y)},x=()=>i&&s&&i.state==="running";return{start:h,world:f,stop:u,get tune(){return o&&o.now},get on(){return s},set(_){s=_,_?(h(),r&&f(r)):i&&(u(),i.suspend())},hide(_){i&&(_?i.suspend():s&&i.resume())},speed(_){x()&&n&&n.n.gain.setTargetAtTime(Vu[n.k][1]*(1+_*.32),i.currentTime,.2)},step(_){x()&&p(170+Math.random()*60,.09,.1+_*.025,1.1)},jump(){x()&&p(520,.22,.1)},land(_){x()&&p(110,.2,Math.min(.5,.12+_*.04),.9)},bump(_){x()&&p(260+Math.random()*200,.12,Math.min(.4,.1+_*.04),2)},swish(){x()&&p(380,.7,.22,.5)},ring(){x()&&(p(1400,.7,.2,.6),c(587,0,.6,.06),c(880,.07,.7,.06))},lamp(_){if(!x())return;let y=[523.3,659.3,784,1046.5,1318.5];for(let d=0;d<=_+1;d++)c(y[d],d*.11,1.5,.12),c(y[d]*2,d*.11,.7,.03)},gate(){x()&&[261.6,392,523.3,659.3,784,1046.5].forEach((_,y)=>c(_,y*.09,2.2,.08,"triangle"))}}}var WM="vendor/rapier.js",qu=null,Jt=i=>document.getElementById(i),kp="triathlon-worlds-v1",Xu=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,YM=i=>Math.atan2(Math.sin(i),Math.cos(i)),Lc={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},Fs={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4"},Hp={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},Qu=new URLSearchParams(location.search),dn=u0(),He=Np(),pe={tab:"night",world:"real",who:"rina",sound:!0,nights:{}};try{Object.assign(pe,JSON.parse(localStorage.getItem(kp))||{})}catch{}Qu.get("world")&&(pe.world=Qu.get("world"),pe.tab="free");pe.tab!=="free"&&(pe.tab="night");(!pe.nights||typeof pe.nights!="object")&&(pe.nights={});Lc[pe.world]||(pe.world="real");Fs[pe.who]||(pe.who="rina");var Dc=()=>{try{localStorage.setItem(kp,JSON.stringify(pe))}catch{}},Yn=null,Gp=null,ne=null,sn=null,Bs=null,Ze="load",Do=0,ju=0,Bo=0,Fp={},Et=null,Vp=null,Ju=0,Wu=0,Hi=null,Fo=[],rf=(i,t)=>{Jt("say").textContent=i,Jt("say").style.opacity=1,Bo=t||3},us=(i,t)=>{Fo=[],rf(i,t)},Pr=(i,t)=>{Bo>0?Fo.push([i,t]):rf(i,t)},Rc=(i,t)=>{for(let e of Jt(i).children)e.setAttribute("aria-pressed",e.dataset.v===t)},of={night:"\u7720\u308C\u306A\u3044\u591C\u306B\u30013\u3064\u306E\u4E16\u754C\u3092\u307E\u308F\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B3\u3064\u306E\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function Gi(){Rc("worlds",pe.world),Rc("who",pe.who),Rc("tabs",pe.tab),Jt("snd").textContent=pe.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",Jt("pnight").hidden=!Et,Jt("pfree").hidden=!!Et,Jt("back").textContent=Et?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",Ze!=="load"&&(Jt("go").textContent=qM()),Et&&(Rc("cast",Et.who),Jt("limit").textContent=Et.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",Jt("limit").setAttribute("aria-pressed",!Et.limit),Jt("again").hidden=!hs(Et)&&Et.night===1,Jt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var qM=()=>Et?Et.end?"\u6B21\u306E\u591C\u3078":hs(Et)||Et.night>1||Et.t>5?`${Et.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function QM(i){let t=document.documentElement;t.style.setProperty("--bg",Xu(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Xu(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Xu(i.bg)}var Xp=i=>Fp[i]||(Fp[i]=Gp.make(i)),Wp=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z);function Ns(){ne&&ne.space.free();let i=Et?Et.at:pe.world;if(sn=hp(i),ne=xp(i,qu),Bs&&Lu(ne,Bs.body),Hi=null,Et&&(sn.lit=Et.lit[i]||[],Cp(ne.w,sn.lit),i==="home")){let t=ne.w.meet||{x:146,z:206,yaw:Math.PI},e=t.y==null?ne.w.P.at(t.x,t.z):t.y;ne.w.gate={x:t.x,y:e,z:t.z,yaw:t.yaw,r:2.8,hide:!0}}Yn.world(ne),QM(ne.w.pal),Et&&(Vp=Pp(i,ne.w.pal,Yn.base(ne.w)),Ju=0,i==="home"&&Yp(ne.w.gate,ne.w.gate.yaw)),dn.reset(ne.b),Jt("dots").innerHTML=ne.w.lights.map(()=>"<i></i>").join(""),qp()}function Yp(i,t){Hi={h:Xp(Mn[Et.who].partner),s:{mode:"run",x:i.x,y:i.y,z:i.z,yaw:t,v:0}},Yn.meet(Hi.h)}var Ku=()=>{Hi=null,dn.mid=null,Yn.meet(null)};function Zu(){Bs=Xp(Et?Et.who:pe.who),Yn.setHero(Bs),ne&&Lu(ne,Bs.body)}var qp=()=>{[...Jt("dots").children].forEach((i,t)=>{i.className=(Et?sn.lit.includes(t):t<sn.lit.length)?"on":""}),Jt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${sn.lit.length} / ${ne.w.lights.length}`)},ds=()=>{Et&&(pe.nights[Et.who]=Et),Dc()};function Qp(i){pe.tab=i,Et=i==="night"?Ap(pe.nights[Tc[0]],Tc[0]):null}var $u=[],tf=null,Pc=0,jp=0;function No(i,t,e){Ze="talk",Dr.calm(),$u=i,Pc=-1,tf=t,No.each=e;for(let n of["bar","chips","act"])Jt(n).hidden=!0;Jt("say").style.opacity=0,Fo=[],Bo=0,Jt("talk").hidden=!1,Jp()}function Jp(){if(++Pc>=$u.length){Jt("talk").hidden=!0;let t=tf;tf=null,t();return}let i=$u[Pc];Jt("talk").children[0].textContent=Fs[i.who],Jt("talk").children[1].textContent=i.text,jp=performance.now(),No.each&&No.each(Pc,i),Jt("talk").focus({preventScroll:!0})}Jt("talk").addEventListener("click",()=>{performance.now()-jp>200&&Jp()});function jM(i){Ze="cut",Dr.calm(),Jt("fade").className="on",setTimeout(()=>{i(),Jt("fade").className=""},480)}function af(i,t,e){Ze="card",Dr.calm();let n=Jt("card").firstElementChild;n.innerHTML=`<h2 id="ct">${i}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...n.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{Jt("card").hidden=!0,e[r][2]()})),Jt("card").hidden=!1,n.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var Bc=i=>{yp(Et,i),ds(),jM(()=>{Ns(),Lr()})},Kp={real:"\u73FE\u5B9F\u306E\u753A",tria:"\u30C8\u30E9\u30A4\u30A2\u306E\u5CF6",athlon:"\u30A2\u30B9\u30ED\u30F3\u306E\u6D77",home:"\u671D\u306E\u99C5"};function Zp(){af("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",Lr],...cs.filter(i=>i!==Et.at).map(i=>{let t=Et.open.includes(i),e=(Et.lit[i]||[]).length;return[Kp[i],t?i==="home"?`${Fs[Mn[Et.who].partner]}\u306B\u4F1A\u3063\u3066\u3001\u3053\u306E\u591C\u3092\u7D42\u3048\u308B`:`\u706F ${e} / ${3}`:"\u307E\u3060\u958B\u3044\u3066\u3044\u306A\u3044",()=>Bc(i),t]}),["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>fs()]])}function JM(){if(Et.end&&bc(Et),ds(),hs(Et)||Et.night>1||Et.t>5){Ns(),Lr(),Et.at!=="home"&&us(`${Et.night}\u3064\u3081\u306E\u591C`,3),Pr(Hp[ne.b.mode][em()],6);return}let i=Mn[Et.who],t=ne.b,e=i.start.map(s=>s.who).lastIndexOf(i.partner),n={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};n.y=ne.w.P.at(n.x,n.z),tm(),$p(n,t.yaw+Math.PI),No(i.start,()=>{Ku(),Lr(),Pr(i.hint,6)},s=>{if(Hi&&s===e+2){let r=Jt("fade");r.className="on",setTimeout(()=>{Ku(),dn.yaw=t.yaw+2.4,r.className=""},480)}})}function $p(i,t){Yp(i,t);let e=ne.b;e.yaw=Wp(e,i),dn.reset(e),dn.yaw=e.yaw+1.25,dn.pitch=.04,dn.mid={x:(e.x+i.x)/2,y:i.y,z:(e.z+i.z)/2},Jt("top").hidden=!0,document.body.className="play"}var tm=()=>{pe.sound&&(He.start(),He.world(ne.w.sound))};function KM(){let i=Mn[Et.who],t=ne.w.gate;$p(t,Wp(t,ne.b)),No(Sp(Et),()=>{_p(Et),ds();let e=hs(Et),n=e>=9;af("\u671D\u306B\u306A\u3063\u305F",`<p>${i.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e} / ${9}</p>`,[n?["\u984C\u306E\u753B\u9762\u3078","",()=>fs()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{bc(Et),Bc("real")}],...n?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>fs()]]])})}function ZM(){let i=Tp(Et),t=hs(Et);bc(Et),ds(),lf(!1),af("\u671D\u306B\u306A\u3063\u305F",`<p>\u99C5\u306B\u306F\u3001\u9593\u306B\u5408\u308F\u306A\u304B\u3063\u305F\u3002</p><p class="mail"><b>${Fs[i.who]}\u304B\u3089</b>${i.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u3068\u3001`:""}\u958B\u3044\u305F\u4E16\u754C\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002</p>`,[[`${Et.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>Bc("real")],["\u984C\u306E\u753B\u9762\u3078","",()=>fs()]])}var Dr=d0({canvas:Jt("cv"),stick:Jt("stick"),button:Jt("act"),on:()=>Ze==="play",look:(i,t)=>dn.look(i,t)}),em=()=>matchMedia("(pointer:coarse)").matches?1:0,lf=i=>{for(let t of["bar","chips","act"])Jt(t).hidden=!i};function Lr(){tm();let i=Ze==="card";if(Ze="play",document.body.className="play",Jt("top").hidden=!0,lf(!0),Jt("act").textContent=Lc[pe.world in Lc&&!Et?pe.world:Et.at==="home"?"real":Et.at][2],document.activeElement.blur(),i)return;dn.reset(ne.b),us(Et&&Et.at==="home"?`\u99C5\u3067\u3001${Fs[Mn[Et.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:Hp[ne.b.mode][em()],7);let t=Et&&Mn[Et.who][Et.at];t&&t.enter&&!sn.lit.length&&Pr(t.enter,5)}function fs(i){Ze="top",Dr.calm(),Ku(),document.body.className="",Jt("top").hidden=!1,lf(!1),Jt("say").style.opacity=0,Fo=[],Jt("lead").textContent=i||of[pe.tab],He.stop&&He.on&&$M(),Ns(),Gi(),Jt("go").focus({preventScroll:!0})}var $M=()=>{try{He.stop()}catch{}},zp={light:i=>{if(qp(),He.lamp(sn.lit.length),!Et){us(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${ne.w.lights.length-sn.lit.length}\u3064`);return}us(Mn[Et.who][Et.at].lit[i],4);let t=ku(Et);ds(),t&&(Pr(Mn[Et.who][Et.at].open,4),Pr(t==="home"?"\u671D\u306E\u99C5\u3078\u884C\u3051\u308B\u3088\u3046\u306B\u306A\u3063\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u884C\u3051\u308B":`${Kp[t]}\u3078\u306E\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u884C\u3051\u308B`,5))},open:()=>{Et||us("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>us("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{He.swish(),us("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>He.jump(),land:i=>He.land(i),bump:i=>He.bump(i),swish:()=>He.swish(),ring:()=>He.ring(),gate:()=>{if(He.gate(),Et){Et.at==="home"?KM():Bc(Ou(Et.at));return}Ze="end",setTimeout(()=>fs("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Up={x:0,y:0,z:0,hold:!1};function ef(i){Do+=i;let t=ne.b;if(Ze==="play"){let e=Dr.read();t.mode!=="swim"&&e.qe&&dn.look(-e.qe*1.9*i,0),Fu(ne,sn,dn.steer(e,t.mode),i),dn.step(t,e,i),Et&&t_(i);for(let n of ne.ev.splice(0))zp[n.type]&&zp[n.type](n.v);He.speed(t.v)}else if(Ze==="talk"){let e=t.yaw;Fu(ne,sn,Up,i),t.yaw=e,dn.step(t,Up,i),ne.ev.length=0}if(Bs.set({...t,joy:t.joy>0},Do,i),Hi&&Hi.h.set(Hi.s,Do,i),Ze==="play"&&Bs.hit&&t.mode==="run"&&!t.air&&He.step(t.v),Bo>0&&(Bo-=i)<=0){let e=Fo.shift();e?rf(...e):Jt("say").style.opacity=0}}function t_(i){let t=Rp(Et.who,ne,sn,i);t>=0&&(He.ring(),us(Mn[Et.who][Et.at].wake[t],4)),(Ju-=i)<0&&(Ju=.5,Yn.light(Vp(wp(Et))),Wu=sn.lit.length||!ne.w.lights.some(e=>!e.awake&&Cc(e,ne.b)<Ec[ne.b.mode])?0:Wu+.5,Wu===7&&Pr(Mn[Et.who].hint,5),Math.floor(Et.t/5)!==Math.floor((Et.t-.5)/5)&&ds()),Mp(Et,i)&&ZM()}function Op(i,t,e){let n=Jt(i);if(n.hidden=!t,!t)return;let s=ne.b;n.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),n.querySelector("path").setAttribute("transform",`rotate(${(-YM(Math.atan2(t.x-s.x,t.z-s.z)-dn.yaw)*57.2958).toFixed(1)})`)}function nf(i){if(dn.place(Yn.cam,ne,i,Ze==="top",Do),Yn.draw(ne,sn,Do,i),Ze!=="play")return;let t=vp(ne,sn),e=t.n>=0?ne.w.lights[t.n]:null,n=e&&e.awake===!1,s=n&&Cc(e,ne.b)<Ec[ne.b.mode];Op("near",e&&t,r=>s?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":n?`${e.name||"\u706F"}\u306E\u307B\u3046\u3078 ${r}m`:`\u706F\u307E\u3067 ${r}m`),Jt("near").firstElementChild.style.display=s?"none":"",Op("door",wc(sn)&&zu(ne),r=>`${Et&&Et.at==="home"?"\u99C5":"\u9580"}\u307E\u3067 ${r}m`)}var sf=2,Ic=0,Yu=0,cf=()=>Yn.size(innerWidth,innerHeight,sf);function nm(i){requestAnimationFrame(nm);let t=i-ju,e=Math.min(.05,t/1e3);ju=i,!(document.hidden||!ne)&&(++Yu>40&&t<300&&(Ic+=(t-Ic)*.04,Ic>30&&sf>.8&&Yu>100&&(sf-=.4,Yu=0,Ic=0,cf())),ef(e),nf(e))}Jt("cast").innerHTML=Tc.map(i=>`<button data-v="${i}" ${Mn[i]?"":"disabled"}><b>${Fs[i]}</b><span>${Mn[i]?"\u3053\u306E\u4EBA\u306E\u591C\u3092\u6B69\u304F":"\u6E96\u5099\u4E2D"}</span></button>`).join("");Jt("worlds").innerHTML=Object.entries(Lc).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");Jt("who").innerHTML=Object.entries(Fs).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");Jt("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||Ze!=="top"||t.parentNode.id==="cast")return;if(t.parentNode.id==="tabs"){if(pe.tab===t.dataset.v)return;Qp(t.dataset.v),Dc(),Jt("lead").textContent=of[pe.tab],Ns(),Zu(),Gi();return}let e=t.parentNode.id==="who"?"who":"world";pe[e]!==t.dataset.v&&(pe[e]=t.dataset.v,Dc(),Gi(),e==="who"?Zu():Ns())});Jt("go").addEventListener("click",()=>{Ze==="top"&&(Et?JM():Lr())});Jt("back").addEventListener("click",()=>Et?Zp():fs());Jt("limit").addEventListener("click",()=>{Et.limit=!Et.limit,ds(),Gi()});Jt("again").addEventListener("click",i=>{if(i.target.dataset.sure){delete i.target.dataset.sure;let t=Et.limit;Et=Uu(Et.who),Et.limit=t,ds(),Ns(),Gi()}else Gi(),i.target.dataset.sure=1,i.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});Jt("snd").addEventListener("click",()=>{pe.sound=!pe.sound,Dc(),Gi(),He.set(pe.sound),pe.sound&&He.world(ne.w.sound),Jt("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&Ze==="play"&&(Et?Zp():fs())});addEventListener("resize",()=>Yn&&cf());document.addEventListener("visibilitychange",()=>He.hide(document.hidden));Jt("piano").textContent=Dp;(async()=>{Qp(pe.tab),Jt("lead").textContent=of[pe.tab],Gi();try{Yn=h0(Jt("cv"))}catch{Jt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([J0("frame.bin?v=3"),import(new URL(WM,location.href).href)]);Gp=i,qu=t.default,await qu.init()}catch(i){Jt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}pe.sound||He.set(!1),cf(),Ns(),Zu(),Ze="top",Jt("go").disabled=!1,Gi(),window.__tri={V:Yn,C:dn,inp:Dr,tick:ef,draw:nf,play:Lr,title:fs,snd:He,get G(){return ne},get S(){return sn},get mode(){return Ze},get N(){return Et},get friend(){return Hi}},Qu.has("still")?(ef(1/60),nf(1/60)):requestAnimationFrame(i=>{ju=i,nm(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
