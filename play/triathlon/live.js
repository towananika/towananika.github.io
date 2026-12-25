(()=>{var Vp=Object.create;var qu=Object.defineProperty;var Xp=Object.getOwnPropertyDescriptor;var Wp=Object.getOwnPropertyNames;var Yp=Object.getPrototypeOf,qp=Object.prototype.hasOwnProperty;var Qu=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Fn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Qp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wp(t))!qp.call(i,s)&&s!==e&&qu(i,s,{get:()=>t[s],enumerable:!(n=Xp(t,s))||n.enumerable});return i};var Un=(i,t,e)=>(e=i!=null?Vp(Yp(i)):{},Qp(t||!i||!i.__esModule?qu(e,"default",{value:i,enumerable:!0}):e,i));var kl=Fn((Ob,zl)=>{(function(i){"use strict";let t=(h,m,g)=>h.map((M,x)=>M+m[x]*(g??1)),e=(h,m)=>h.map((g,M)=>g-m[M]),n=(h,m)=>h[0]*m[0]+h[1]*m[1]+h[2]*m[2],s=h=>{let m=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/m,h[1]/m,h[2]/m]},r=(h,m)=>[h[1]*m[2]-h[2]*m[1],h[2]*m[0]-h[0]*m[2],h[0]*m[1]-h[1]*m[0]],a=(h,m,g)=>h.map((M,x)=>M+(m[x]-M)*g),l=(h,m,g)=>h+(m-h)*g,c=(h,m,g)=>Math.max(m,Math.min(g,h)),o={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function u(h,m,g){let M=s(a(m,s(t(h,m,.42)),g)),x=n(M,h),p=c(x,-.342,.588),w=s(r(h,[1,0,0])),D=e(M,h.map(C=>C*x)),T=n(D,w)>.02?s(D):w;return s(t(T.map(C=>C*Math.sqrt(1-p*p)),h,p))}function d(h,m){let g=h.q,M=s(g.sp),x=(U,F,y)=>{let b=[Math.cos(F),y||0,-Math.sin(F)],L=n(U,b);return s(e(b,[U[0]*L,U[1]*L,U[2]*L]))},p=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),w=x(M,g.pt||0,(g.pdrop||0)*.6),D={};D.pel=[0,0,0],D.wai=t(D.pel,M,o.lo);let T=s(g.ch),C=x(T,g.tw||0,-(g.pdrop||0)*.5),A=r(C,T),v=s(g.hd);D.che=t(D.wai,T,o.up),D.nec=t(t(D.che,s(a(T,v,.4)),o.neck),A,.008),D.hea=t(t(D.nec,v,o.head*.92),[0,0,1],.012);for(let[U,F]of[["L",1],["R",-1]]){let y=g["g"+U]||0,b=s(g["a"+U]),L=Math.max(0,b[1]+.25);D["sh"+U]=t(t(t(D.che,C,(o.sh-L*.022)*F),T,-.034+L*.05+(g.br||0)*.02),A,y),D["el"+U]=t(D["sh"+U],b,o.ua);let R=s(g["f"+U]);D["wr"+U]=t(D["el"+U],R,o.fa),D["fd"+U]=R,D["ha"+U]=t(D["wr"+U],R,.075),D["hi"+U]=t(t(D.pel,p,o.hip*F),M,-.03);let I=s(g["t"+U]),N=s(g["s"+U]);D["kn"+U]=t(D["hi"+U],I,o.thigh),D["an"+U]=t(D["kn"+U],N,o.shin);let q=g["p"+U],K=g["y"+U]||0,V=[Math.sin(K),0,Math.cos(K)],tt=s(e(V,[N[0]*n(V,N)*.3,N[1]*n(V,N)*.3,N[2]*n(V,N)*.3])),J=g["d"+U]?s(g["d"+U]):u(N,V,c(q,0,1)),et=s(r([1,0,0],J));!g["d"+U]&&et[1]>0&&Math.abs(et[1])>.02&&q<.2&&et.forEach((ut,at)=>et[at]=-ut);let rt=n(et,N)<0?et.map(ut=>-ut):et;D["fw"+U]=J,D["so"+U]=rt,D["tw"+U]=g["e"+U]?s(g["e"+U]):s(t(J,rt,-.62*c(q,0,1)*(N[2]<-.1&&N[1]<-.5?1:.25))),D["he"+U]=t(t(D["an"+U],J,-.052),rt,o.ank),D["ba"+U]=t(t(D["an"+U],J,.098),rt,o.ank),D["to"+U]=t(D["ba"+U],D["tw"+U],.062),D["b0"+U]=D["he"+U],D["b1"+U]=t(D["ba"+U],rt,.004),D["b2"+U]=D["to"+U]}let P=9;for(let U of["b0L","b1L","b2L","b0R","b1R","b2R"])P=Math.min(P,D[U][1]);h.lo!=null&&(P=h.lo);let k=g.w>=0?l(D.anL[2],D.anR[2],g.w):0,O=Math.cos(h.yaw),W=Math.sin(h.yaw),Y=Math.cos(h.bank||0),Q=Math.sin(h.bank||0),Z=U=>{let F=U[1]-P,y=U[0]*Y-F*Q,b=U[0]*Q+F*Y,L=U[2]-k;return[y*O+L*W+m[0],b,-y*W+L*O+m[2]]},f=Z([0,0,0]),_=U=>e(Z(U),f),S={},E=/^(so|fw|tw|fd)[LR]$/;for(let U in D)S[U]=E.test(U)?_(D[U]):Z(D[U]);S.low=P,S.up=_(M),S.left=_(w),S.cu=_(T),S.cl=_(C),S.cf=_(A),S.pf=_(r(w,M)),S.hu=_(v);let B=g.hy||0,z=[Math.sin(B),0,Math.cos(B)],H=n(v,z);return S.hf=_(s(e(z,v.map(U=>U*H)))),S.bodyL=_([1,0,0]),S.ground=[m[0],0,m[2]],S}i.LightJoints={L:o,joints:d},typeof zl<"u"&&zl.exports&&(zl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var l0=Fn((zb,Hl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Qu<"u"&&kl();function s(r,a,l,c){let o=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,u=l||0,d=Object.assign({},o,{ch:[o.ch[0],o.ch[1],o.ch[2]-.012*u],br:.25*u});return n.joints({q:d,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Hl<"u"&&Hl.exports&&(Hl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var c0=Fn((Hb,Gl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,l=.098,c=9.8,o=.052,u=.062,d=(F,y,b)=>Math.max(y,Math.min(b,F)),h=(F,y,b)=>F+(y-F)*b,m=F=>(F=d(F,0,1),F*F*(3-2*F)),g=F=>(F%1+1)%1,M=F=>{let y=Math.hypot(...F)||1;return F.map(b=>b/y)},x=(F,y,b)=>M(F.map((L,R)=>h(L,y[R],b)));function p(F,y){let b=0;for(;b<F.length-2&&F[b+1][0]<=y;)b++;let L=F[b],R=F[b+1],I=F[b-1]||[2*L[0]-R[0],L[1]],N=F[b+2]||[2*R[0]-L[0],R[1]],q=R[0]-L[0],K=d((y-L[0])/q,0,1),V=(R[1]-I[1])/(R[0]-I[0])*q,tt=(N[1]-L[1])/(N[0]-L[0])*q,J=K*K,et=J*K;return(2*et-3*J+1)*L[1]+(et-2*J+K)*V+(-2*et+3*J)*R[1]+(et-J)*tt}let w={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},D=F=>Math.min(.62+.205*F,1.6+.051*F),T=F=>Math.min(.95,.59+.055*F),C=5.4,A=(n+s)*.997,v=64,P=.17,k=-.27,O=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function W(F,y){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},w,F),size:y||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:P,b:2,g:!0},R:{z:k,b:22,g:!0}}}}function Y(F,y){let b=O[0],L=O[1],R=m(y),I=h(b.px,L.px,R);F.on=!1,F.set=R,F.f.L.z=P-I,F.f.R.z=k-I,F.slope=0,F.load=1,F.f.L.b=h(b.bL,L.bL,R),F.f.R.b=h(b.bR,L.bR,R),F.px=I*F.size}function Q(F){F.on=!0,F.t=0,F.ph=.5,F.acc=.9,F.f.L.g=!0,F.f.R.g=!1,F.f.L.len=F.f.L.z+.5,F.f.L.z0=F.f.L.z,F.f.R.u0=.5,F.f.L.b0=null}let Z=(F,y,b,L)=>4+1.55*Math.max(0,F-5.5)+Math.atan(y/c)/t+Math.atan(.0049*b*Math.abs(b)/c)/t+L*(L>0?26:17),f=F=>-.05-.27*Math.max(0,F.acc)+.16*Math.max(0,-F.acc)+(F.CL||T(F.v))*.47,_=F=>m(Math.max(0,F.acc)/.5),S=3.9;function E(F,y,b){let L=Math.max(0,y.v)/F.size;F.t+=b,F.v=L,F.acc+=(d((y.a||0)/C,-.6,1)-F.acc)*(1-Math.exp(-b/.1)),F.slope+=((y.slope||0)-F.slope)*(1-Math.exp(-b/.15)),F.tired=y.tired||0;let R=F.slope;F.SL=h(D(L),Math.min(D(L),Math.max(.6,L/S)),F.on?_(F):0)*F.st.len*(1-.6*R)*(1-.22*d((Math.abs(y.bend||0)-.35)/.65,0,1)),F.CL=T(L)*(1+1.2*R)*(1+.1*F.tired),F.sd=d(F.CL/(2*F.SL),.12,.42);let I=L*b,N=F.ph;F.hit="";let q=y.hop;if(F.pre=0,F.leap){let K=F.leap;F.sd=K.c2/2,F.ph+=b*(1-K.c2)/2/K.tf,Math.floor(F.ph*2)>K.n&&(F.leap=null,F.abs=1,F.absT=K.tf)}else{let K=d(F.sd*2,.05,.98),V=g(F.ph*2);if(F.abs&&V>K&&(F.abs=0),q&&q.id!==F.did&&F.on){let J=q.d/F.size,et=g(K-V),rt=Math.max(0,Math.round(J/F.SL-et)),ut=(et+rt)*F.SL;ut>.12&&(F.SL*=d(J/ut,.84,1.18)),rt===0&&V<K&&(F.pre=1,F.preT=q.tf)}F.ph+=I/(2*F.SL);let tt=g(F.ph*2);F.pre&&tt>=K&&(F.leap={tf:q.tf,c2:K,n:Math.floor(F.ph*2)},F.did=q.id,F.pre=0)}for(let K of["R","L"]){let V=K==="R"?0:.5,tt=g(F.ph+V),J=g(N+V),et=F.f[K];tt<J&&(et.g=!0,et.out=!1,et.z=f(F),et.z0=et.z,et.len=F.CL,F.hit=K==="R"?"right":"left",F.n++),et.g&&(et.z-=I,et.s=d((et.z0-et.z)/et.len,0,1),(et.out||et.z<=et.z0-et.len||tt>=Math.max(F.sd,.44))&&(et.g=!1,et.u0=Math.min(tt,.6)))}}let B=(F,y)=>(y*15+4*(1-m(F/.25)))*(1-m((F-.3)/.2))+(58+8*y)*Math.pow(m((F-.34)/.86),1.05);function z(F,y,b,L,R){let I=Math.atan(R||0);L-=F*(R||0);let N,q,K,V;do N=y*t-I,q=F-l*Math.cos(N)+a*Math.sin(N)-b,K=L-(l*Math.sin(N)+a*Math.cos(N)+.004),V=Math.hypot(q,K),y+=.4;while(V>A&&q<0&&y<v);let tt=V>A;return V=d(V,.3,A),{th:(Math.atan2(q,K)+Math.acos(d((n*n+V*V-s*s)/(2*n*V),-1,1)))/t,out:tt,kn:180-Math.acos(d((n*n+s*s-V*V)/(2*n*s),-1,1))/t,b:N}}function H(F,y){y=y||{};let b=F.st,L=F.v,R=Math.max(0,F.acc),I=Math.max(0,-F.acc),N=y.tired||0,q=F.on&&y.dig||0,K=q*(1-N*.28),V=_(F),tt=F.on?m((q-.62)/.34)*(1-N*.25)*(1-.6*V):0,J=y.br||0,et=F.slope,rt=F.sd,ut=d(L/6.5,0,1.1),at=g(F.ph),mt=O[0],ft=O[1],_t=b.rd||{},Ct=Vt=>h(mt[Vt],ft[Vt]+(_t[Vt]||0),F.set),Dt=F.on?m(F.t/.42):0,$=Math.cos(e*2*at),bt=F.on?d(.35+L/4,0,1):0,Et=Z(L*F.size,F.acc*C*F.size,y.wind==null?L*F.size:y.wind,et)+b.lean+15*V+2.2*$*ut,kt=Et*.93-3*$*ut+N*4+K*1.5-J*2.2,vt=Math.min(Et*.42,22)-4+N*2.5*(1+Math.sin(e*2*at)*.8)-J*1.5*(q+N)+b.head,re=.17*bt*b.twist*Math.cos(e*(at-.8))*(1+R*.5+K*.2),Gt=-re*(1.75+.95*K+.45*tt+.4*N),zt=F.SL/Math.max(1.2,L),j=g(at*2),G=d(rt*2,.05,.98),ot=zt*G,wt=F.leap?F.leap.tf:zt-ot,xt=F.leap?Math.sin(Math.PI*d((j-G)/(1-G),0,1)):0,Rt=c*wt/2,Tt=.835-.085*R-.012*N,dt=(j-G)/(1-G)*wt,gt=Vt=>Math.min(.1,c*Vt/2*ot/Math.PI*1.1),St=Math.min(.05,Rt*ot/Math.PI*1.25+.006)*b.bounce*(1+N*.3),Ot=m(j/G),nt=F.pre?h(St,Math.max(St,gt(F.preT)),Ot):F.abs?h(Math.max(St,gt(F.absT)),St,Ot):St,pt=Math.sin(Math.PI*d(j/G,0,1));F.load=F.on?j<G?1+nt*Math.pow(Math.PI/ot,2)/c*pt:0:1;let Mt=j<G?Tt-nt*pt:Tt+(Rt*dt-c*dt*dt/2)*(F.leap?1:b.bounce);Et+=3*xt,kt-=2*xt,Dt<1&&(Et=h(Ct("sp"),Et,Dt),kt=h(Ct("ch"),kt,Dt),vt=h(Ct("hd"),vt,Dt),re=h(Ct("pt"),re,Dt),Gt=h(Ct("tw"),Gt,Dt),Mt=h(Ct("Y"),Mt,Dt));let At=j<G?Math.sin(Math.PI*j/G):0,Lt=at<.5?-1:1,Bt=Lt*(.022*At*ut+.03*N*Math.sin(Math.PI*j))*Dt,jt=Lt*.07*At*ut*Dt,yt={w:-1,hy:0,ph:at,amp:1,roll:0,pt:re,tw:Gt,pdrop:jt,px:F.on?0:F.px||0},te=(Vt,ce)=>[Vt,-Math.cos(ce),Math.sin(ce)],Yt=(25+5.6*Math.min(L,7.6))*b.knee*(1-N*.13)+R*6+K*(19-15*V)+tt*9+et*90,Nt=(52+10*Math.min(L,7.4))*b.kick*(1-N*.07)-R*24+K*8+tt*6;for(let[Vt,ce,pn]of[["R",-1,0],["L",1,.5]]){let fe=F.f[Vt],os=g(at+pn),Bs=[Math.sin(ce*.05),0,Math.cos(.05)],Ns=-.03*Math.sin(Et*t)-Math.sin(re)*r*ce,Fs=Mt-.03*Math.cos(Et*t),Oe,wn,bn;yt["y"+Vt]=ce*.05;let Us=De=>[Bs[0]*Math.cos(De),-Math.sin(De),Math.cos(De)];if(fe.g){F.on&&(fe.b=F.n<1&&Vt==="L"?h(fe.b0=fe.b0==null?fe.b:fe.b0,62,m((fe.s||0)/.95)):B(fe.s||0,R)+60*et*(1-m((fe.s||0)/.3)));let De=z(fe.z,fe.b,Ns,Fs,et);Oe=De.th,wn=De.kn,bn=Us(De.b),fe.th=Oe,fe.kn=wn,fe.ba=De.b,fe.out=De.out&&F.on&&fe.z<0,yt["e"+Vt]=[Bs[0],et-.02,1],yt["p"+Vt]=d(De.b/1.1,0,1)}else{let De=fe.u=d((os-(fe.u0||0))/(1-(fe.u0||0)),0,1),X=.17*bt*b.twist*Math.cos(e*(pn-.8+(ce<0,0)))*(1+R*.5),it=z(f(F),B(0,R)+60*et,-.03*Math.sin(Et*t)-Math.sin(X)*r*ce,Tt-.03,et),ht={th:fe.th,kn:fe.kn};if(ht.th==null){let ee=z(fe.z,fe.b,Ns,Fs,et);ht.th=fe.th=ee.th,ht.kn=fe.kn=ee.kn}let lt=Math.max(Yt,it.th+8),ct=Math.max(Nt,ht.kn+10);Oe=p([[-.1,ht.th+7],[0,ht.th],[.1,ht.th+1-6*tt],[.3,h(ht.th,lt,.36-.05*tt)],[.55,lt*.94],[.68,lt],[.84,h(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],De),wn=p([[-.1,ht.kn-4],[0,ht.kn],[.14,h(ht.kn,ct,.6-.12*tt)],[.36,ct],[.56,ct*.9],[.76,h(ct,it.kn,.55)],[.92,Math.max(9,h(ct,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],De),xt&&(os>.5?(Oe+=20*xt,wn=Math.max(8,wn-6*xt)):(Oe-=9*xt,wn+=16*xt));let Pt=fe.ba==null?fe.b*t:fe.ba,Ht=it.b,It=.045*Math.sin(Math.PI*d(De,0,1)),Ft=0,qt,Qt;do{let ee=(Oe-wn)*t,Xt=ee+(88-36*Math.exp(-De*9))*t;bn=x(x([Bs[0]*.8,-Math.cos(Xt),Math.sin(Xt)],Us(Pt),1-m(De/.22)),Us(Ht),m((De-.66)/.34)),Qt=x([Bs[0],et-.02,1],bn,m(De/.16));let ne=Fs-n*Math.cos(Oe*t)-s*Math.cos(ee),Ae=Math.hypot(bn[0],bn[2]),me=-a*Ae*(bn[2]<0?-1:1);qt=Math.min(ne+me-o*bn[1],ne+me+l*bn[1],ne+me+l*bn[1]+u*Qt[1])-It-et*(Ns+n*Math.sin(Oe*t)+s*Math.sin(ee)),qt<0&&(Oe+=Math.min(3,-qt*90),wn+=Math.min(6,-qt*180))}while(qt<-.001&&++Ft<14);yt["p"+Vt]=.2,yt["e"+Vt]=Qt}yt["d"+Vt]=bn,yt["t"+Vt]=te(-ce*.05+ce*.03*N,Oe*t),yt["s"+Vt]=te(-ce*.015,(Oe-wn)*t);let Oi=Math.cos(e*(os-.29)),Nn=Oi*(1+.3*K*(1-Oi*Oi)),ls=-ce*(y.bend||0),cs=(14+26*ut+R*15+K*25+tt*12)*b.arm*(1-N*.16)*(ls>0?1+.22*ls:1+.32*ls),Pr=U(F,Vt),wi=-13-27*V+cs*(1-.24*V)*Nn+(Nn>0?3:0)-4*K,Os=93+b.elbow+(11+24*K)*Math.max(0,Nn)+11*Math.min(0,Nn)-14*Math.exp(-Math.pow((Nn+.1)/.35,2))-N*6-K*10*Math.max(0,-Nn),Ir=.16+.12*Math.max(0,-Nn)+N*.16+b.out+.12*Math.max(0,ls)+.2*xt,zs=F.on?m(F.t/.3):0;wi=h(Pr[0],wi,zs),Ir=h(Pr[1],Ir,zs),Os=h(Pr[2],Os,zs);let Ba=(wi+Os)*t;wi*=t,yt["a"+Vt]=[ce*Ir,-Math.cos(wi),Math.sin(wi)],yt["f"+Vt]=[-ce*h(.05,.42,d(.5+Nn*.5,0,1))*h(.3,1,zs),-Math.cos(Ba),Math.sin(Ba)],yt["g"+Vt]=Nn*.03*ut}return yt.br=J*.9+N*.7+q*.25,yt.lo=-Mt,yt.sp=[Bt,Math.cos(Et*t),Math.sin(Et*t)],yt.ch=[-Bt*.7+(y.turn||0),Math.cos(kt*t),Math.sin(kt*t)],yt.hd=[Bt*.3+Math.sin(e*at)*(.03*N+.05*N*q),Math.cos(vt*t),Math.sin(vt*t)],yt}let U=(F,y)=>O[0].arm["a"+y].map((b,L)=>h(b,O[1].arm["a"+y][L]+(F.st.rd&&L!==1?L?F.st.rd.el||0:(y==="L"?-1:1)*(F.st.rd.arm||0):0),F.set));i.LightStride={create:W,stand:Y,go:Q,step:E,pose:H,STYLE:w,AMAX:C,stepLen:D,contact:T,lean:Z},typeof Gl<"u"&&Gl.exports&&(Gl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var h0=Fn((Gb,Vl)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),o=>o.charCodeAt(0)));function l(c,o){let u=a(c),d=t[c][0],h=Math.max(0,Math.min(d-1.001,o*t[c][2])),m=Math.floor(h),g=h-m,M=p=>(u[m*s+p]+(u[(m+1)*s+p]-u[m*s+p])*g)/126,x={pL:0,pR:0};return e.forEach((p,w)=>{x[p]=[M(w*3),M(w*3+1),M(w*3+2)]}),n.forEach((p,w)=>{x[p]=M(e.length*3+w)*2}),x}i.LightActs={at:l,secs:c=>t[c][0]/t[c][2]},typeof Vl<"u"&&Vl.exports&&(Vl.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var u0=Fn((Vb,Xl)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(p,w)=>Object.assign({},w==="body"?t:w==="wear"?n:e,(s[p]||{})[w]);function a(p,w){let D=Math.pow(p.H/159,.35),T=w.leftUpperLeg[1],C=w.leftFoot[1],A=w.leftLowerLeg[1],v=w.neck[1],P=w.head[1],k=(p.H/100-D*(1.59-P)-C*D)/((A-C)*p.leg*p.shin+(T-A)*p.leg+(v-T)*p.tor+(P-v)*p.nk),O=(D+k)/2,W={hips:[k*p.hi*1.045,k*p.tor,k*(1+(p.hi-1)*.8)],spine:[k*p.wa*1.03,k*p.tor,k*(1+(p.wa-1)*.9)],chest:[k*(p.wa+p.ch)/2*1.05,k*p.tor,k*p.ch*1.05],upperChest:[k*p.ch*1.05,k*p.tor,k*p.ch*1.05],neck:[k*(1+(p.ch-1)*.4),k*p.nk,k],head:[D,D,D]};for(let Y of["left","right"])W[Y+"Shoulder"]=[k*(1+(p.sh-p.ch)*2.2+(p.ch-1)),k,k],W[Y+"UpperArm"]=[k*p.arm,k*p.gA,k*p.gA],W[Y+"LowerArm"]=[k*p.arm,k*p.gF,k*p.gF],W[Y+"Hand"]=[O,O,O],W[Y+"UpperLeg"]=[k*p.gT,k*p.leg,k*p.gT],W[Y+"LowerLeg"]=[k*p.gC,k*p.leg*p.shin,k*p.gC],W[Y+"Foot"]=W[Y+"Toes"]=[D,D,D];return W}let l=(p,w,D)=>{let T=a(r(p,"body"),w),C=w.leftUpperLeg[1],A=w.leftLowerLeg[1],v=w.leftFoot[1];return((C-A)*T.leftUpperLeg[1]+(A-v)*T.leftLowerLeg[1]+v*T.leftFoot[1])/C/D};function c(p,w,D,T,C){let A=a(r(p,"body"),T),v=l(p,T,C),P=w.length,k={},O=[],W=[];w.forEach((H,U)=>{k[H]=U,O[U]=D[H]==null?-1:k[D[H]],W[U]=A[H].map(F=>F/C)});let Y=w.map(H=>T[H]),Q=w.map(()=>[0,0,0]),Z=["left","right"].map(H=>({u:k[H+"UpperLeg"],l:k[H+"LowerLeg"],f:k[H+"Foot"],t:k[H+"Toes"],b:[T[H+"Toes"][0],0,T[H+"Toes"][2]]})),f=(H,U,F)=>{let y=U*12,b=[0,0,0];for(let L=0;L<3;L++)b[L]=H[y+L*4]*F[0]+H[y+L*4+1]*F[1]+H[y+L*4+2]*F[2]+H[y+L*4+3];return b},_=(H,U,F)=>{let y=U*12,b=Y[U];for(let L=0;L<3;L++)H[y+L*4+3]=F[L]-(H[y+L*4]*b[0]+H[y+L*4+1]*b[1]+H[y+L*4+2]*b[2])},S=(H,U,F,y)=>{let b=U*12,L=F[1]*y[2]-F[2]*y[1],R=F[2]*y[0]-F[0]*y[2],I=F[0]*y[1]-F[1]*y[0],N=F[0]*y[0]+F[1]*y[1]+F[2]*y[2],q=1/(1+N),K=[N+L*L*q,L*R*q-I,L*I*q+R,L*R*q+I,N+R*R*q,R*I*q-L,L*I*q-R,R*I*q+L,N+I*I*q];for(let V=0;V<3;V++){let tt=H[b+V],J=H[b+4+V],et=H[b+8+V];for(let rt=0;rt<3;rt++)H[b+rt*4+V]=K[rt*3]*tt+K[rt*3+1]*J+K[rt*3+2]*et}},E=(H,U)=>[H[0]-U[0],H[1]-U[1],H[2]-U[2]],B=H=>Math.hypot(H[0],H[1],H[2]),z=H=>{let U=B(H)||1;return[H[0]/U,H[1]/U,H[2]/U]};return H=>{let U=Z.map(b=>f(H,b.u,Y[b.u])),F=Z.map(b=>f(H,b.f,b.b));for(let b=0;b<P;b++){let L=b*12,R=O[b],I=Y[b],N=Q[b];if(R<0){let q=f(H,b,I);N[0]=q[0],N[1]=q[1],N[2]=q[2]}else{let q=R*12,K=Y[R];for(let V=0;V<3;V++)N[V]=Q[R][V]+H[q+V*4]*(I[0]-K[0])+H[q+V*4+1]*(I[1]-K[1])+H[q+V*4+2]*(I[2]-K[2])}for(let q=0;q<3;q++)for(let K=0;K<3;K++)H[L+q*4+K]*=W[b][K];_(H,b,N)}let y=[0,1,2].map(b=>(v*(U[0][b]+U[1][b])-Q[Z[0].u][b]-Q[Z[1].u][b])/2);for(let b=0;b<P;b++)for(let L=0;L<3;L++)Q[b][L]+=y[L],H[b*12+L*4+3]+=y[L];return Z.forEach((b,L)=>{let R=Q[b.u],I=Q[b.l],N=Q[b.f],q=f(H,b.f,b.b),K=B(E(I,R)),V=B(E(N,I)),tt=[0,1,2].map($=>v*F[L][$]+N[$]-q[$]),J=E(tt,R),et=Math.min(B(J),(K+V)*.9998),rt=z(J),ut=E(I,R),at=ut[0]*rt[0]+ut[1]*rt[1]+ut[2]*rt[2],mt=z(ut.map(($,bt)=>$-rt[bt]*at)),ft=(K*K+et*et-V*V)/(2*et),_t=Math.sqrt(Math.max(0,K*K-ft*ft)),Ct=R.map(($,bt)=>$+rt[bt]*ft+mt[bt]*_t),Dt=R.map(($,bt)=>$+rt[bt]*et);S(H,b.u,z(E(I,R)),z(E(Ct,R))),S(H,b.l,z(E(N,I)),z(E(Dt,Ct))),_(H,b.u,R),_(H,b.l,Ct);for(let $ of[b.f,b.t])for(let bt=0;bt<3;bt++)H[$*12+bt*4+3]+=Dt[bt]-N[bt]}),H}}let o=p=>{let w=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/w,p[1]/w,p[2]/w]},u=(p,w,D)=>o(p.map((T,C)=>T+(w[C]-T)*D));function d(p,w){let D=r(w,"move"),T=Object.assign({},p),C=Math.PI/180;for(let[P,k]of[["L",1],["R",-1]])T["a"+P]=u([k*.2,-.97,.05],p["a"+P],D.arm),T["f"+P]=u([k*.05,-.96,.27],p["f"+P],D.arm);T.sp=u([0,1,0],p.sp,D.body),T.ch=u([0,1,0],p.ch,D.body),T.hy=(p.tw||0)+((p.hy||0)-(p.tw||0))*D.turn;let A=D.head*C,v=T.hy;T.hd=o(p.hd.map((P,k)=>P+[Math.sin(v),0,Math.cos(v)][k]*Math.tan(A)));{let P=Math.hypot(T.hd[0],T.hd[2]),k=Math.atan2(P,T.hd[1]),O=26*C,W=O*Math.tanh(k/O),Y=P>1e-4?Math.sin(W)/P:0;T.hd=[T.hd[0]*Y,Math.cos(W),T.hd[2]*Y]}return T}let h=p=>Math.atan2(Math.sin(p),Math.cos(p)),m=(p,w,D)=>{let T=Object.assign({},p);for(let C in w){let A=w[C],v=p[C];T[C]=Array.isArray(A)?Array.isArray(v)?o(v.map((P,k)=>P+(A[k]-P)*D)):A:typeof v=="number"||v==null?(v||0)+(C==="hy"||C==="pt"||C==="tw"?h(A-(v||0)):A-(v||0))*D:A}return T},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},M=null;function x(p,w,D){let T=i.LightActs,C=r(w,"move"),A=T.secs("wait"),v=1.6,P=(D*C.tempo+40-C.late)%(A+v),k=Math.min(1,P/1.2,Math.max(0,A-P)/1.2);if(k<=0)return p;let O=k*k*(3-2*k),W=T.at("wait",P),Y=Object.assign({},p);M=M||T.at("wait",0);for(let Q in g){let Z=O*g[Q]*(Q==="sp"||Q==="ch"?C.body:Q==="hd"?1:C.arm);Y[Q]=o(p[Q].map((f,_)=>f+(W[Q][_]-M[Q][_])*Z))}return Y.hy=(p.hy||0)+.5*Math.tanh(h(W.hy-M.hy)*C.turn/.5)*O,Y.tw=(p.tw||0)+h(W.tw-M.tw)*O*C.body*.6,Y}i.LightPeople={TABLE:s,get:r,scales:a,legs:l,shaper:c,move:d,blend:m,sway:x},typeof Xl<"u"&&Xl.exports&&(Xl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var f0=Fn((Xb,Wl)=>{(function(i){"use strict";let e=Math.PI*2,n=(p,w,D)=>Math.max(w,Math.min(D,p)),s=p=>(p=n(p,0,1),p*p*(3-2*p)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},l=p=>({o:p,x:[[0,-p.l,0],[0,-2*p.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(p,w)=>({wear:w||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:l(Object.assign({},a.hair,{l:a.hair.l*(p||1)})),cloth:l(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),o=(p,w)=>{let D=Math.cos(w),T=Math.sin(w),C=p[1]*D-p[2]*T;p[2]=p[1]*T+p[2]*D,p[1]=C};function u(p,w,D,T){let C=Math.max(1,Math.ceil(T/.006)),A=T/C,v=e*a.f,P=w.on&&w.v>.8?n(w.load,0,4)-1:0,k=w.tired||0;for(let Z=0;Z<C;Z++)p.sv+=(P*9.8-v*v*p.s-2*a.z*(1-k*.3)*v*p.sv)*A,p.s+=p.sv*A,p.h+=(p.s-p.h)*(1-Math.exp(-A/.045));let O=Math.PI/180,W=n(p.s,-.035,.045),Y=n(p.h,-.035,.045),Q=1+k*.4;o(D.ch,W*a.chest*Q*O),o(D.hd,Y*a.nod*Q*O);for(let Z of r)D["f"+Z][1]-=W*a.arm;return p.br=-W*a.sh,D}function d(p,w,D,T,C){let A=p.o,v=A.l;p.a||(p.a=w.slice());let P=Math.max(1,Math.ceil(C/.008)),k=C/P,O=p.a,W=0;for(let Y=0;Y<3;Y++)W=Math.max(W,Math.abs(w[Y]-O[Y]));if(W>.5){p.a=w.slice();return}p.w||(p.w=p.x.map(Y=>Y.map((Q,Z)=>Q+O[Z])));for(let Y=1;Y<=P;Y++){let Q=w.map((f,_)=>O[_]+(f-O[_])*Y/P),Z=Q;for(let f=0;f<2;f++){let _=p.w[f],S=p.v[f],E=_.slice();for(let z=0;z<3;z++){let H=Q[z]-(z===1?v*(f+1):0),U=(z===1?-9.8:0)+D[z]*A.drag*(1+f*.35)-T[z]-A.c*S[z]-A.k*(_[z]-H);S[z]+=U*k,_[z]+=S[z]*k}let B=Math.hypot(_[0]-Z[0],_[1]-Z[1],_[2]-Z[2])||1;if(B>v)for(let z=0;z<3;z++)_[z]=Z[z]+(_[z]-Z[z])*v/B;for(let z=0;z<3;z++)S[z]=n((_[z]-E[z])/k,-9,9);Z=_}}p.a=w.slice();for(let Y=0;Y<2;Y++)for(let Q=0;Q<3;Q++)p.out[Y][Q]=p.w[Y][Q]-w[Q]+(Q===1?v*(Y+1):0)}let h=(p,w)=>p>0?w*Math.tanh(p/w):p;function m(p,w,D){p.out.forEach((T,C)=>{let A=p.o.l/.17*(C+1),v=T[0]*w+T[2]*D,P=T[0]*D-T[2]*w,k=h(v,.022*A),O=Math.sign(P)*h(Math.abs(P),.055*A);T[0]=k*w+O*D,T[2]=k*D-O*w,T[1]=h(T[1],.03*A+.6*Math.max(0,-k))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function M(p,w,D,T){let C=Math.max(D,g.idle),A=Math.hypot(w[0],w[2]),v=Math.min(1,T*6),P=p.flow;if(A>.05){P[0]+=(w[0]/A-P[0])*v,P[1]+=(w[2]/A-P[1])*v;let O=Math.hypot(P[0],P[1])||1;P[0]/=O,P[1]/=O}P[2]=(P[2]+T*(g.wave[0]+g.wave[1]*C)/Math.sqrt(p.wear.topW))%(e*100);let k=O=>g.max*C*C/(C*C+g.half*O);p.flap[0]+=(k(p.wear.topW)-p.flap[0])*v,p.flap[1]+=(k(p.wear.legW)*.8-p.flap[1])*v,p.flap[2]=n(p.cloth.out[1][1]*.4,-.02,.025)/p.wear.topW}function x(p,w,D,T,C,A){if(!C)return p;let v=w.v*(w.size||1),P=Math.sin(T),k=Math.cos(T),O=w.wf==null?v:w.wf,W=w.ws||0,Y=Math.hypot(O,W),Q=Y*O,Z=Y*W,f=[-P*Q+k*Z,.1*Q,-k*Q-P*Z],_=(w.acc||0)*5.4,S=w.al||0,E=[P*_+k*S,0,k*_-P*S],B=p.tm=(p.tm||Math.random()*9)+C,z=Y*Y*.055*(Math.sin(B*31)+.6*Math.sin(B*47+1));if(f[1]+=z,f[0]+=k*z*.6,f[2]-=P*z*.6,d(p.hair,D.hea,f,E,C),m(p.hair,P,k),d(p.cloth,D.pel,f,E,C),M(p,f,Y,C),A===0)return p;let H=w.tired||0,U=w.slope||0,F=n(w.load||0,0,4)/3.4,y=w.on&&v>.5?1:0;return r.forEach((b,L)=>{let R=w.f[b],I=R.g&&y,N=R.s||0,q=R.u||0,K=p.act[b],V=p.sh[b],tt=(mt,ft,_t)=>s((_t-mt)/(ft-mt)),J=1+.3*Math.max(0,w.acc),et=y?I?[F*(1.05-tt(.4,.95,N))*J+Math.max(0,-U)*2.5,.6*(1-tt(.1,.6,N)),F*(.35+.75*tt(.15,.55,N))*J+Math.max(0,U)*2.5]:[.3*tt(.6,.85,q)+.2*(1-tt(.1,.4,q)),.85*tt(.6,.85,q),.35*tt(.8,1,q)]:[w.set*.6,w.set*.3,w.set*.6];for(let mt=0;mt<3;mt++){let ft=n(et[mt],0,1.15);K[mt]+=(ft-K[mt])*(1-Math.exp(-C/(ft>K[mt]?.022:.05)))}if(I&&!p.was[b]){let mt=a.shake[2]*n(v/6.5,0,1.2)*(1+H*.25-U*2);V[1]-=mt,V[3]-=mt*.8}p.was[b]=I;let rt=Math.max(1,Math.ceil(C/.004)),ut=C/rt;for(let mt=0;mt<rt;mt++)for(let ft of[0,2]){let _t=ft?K[2]:Math.max(K[0],K[1]),Ct=e*(a.shake[0]+4*_t);V[ft+1]+=(-Ct*Ct*V[ft]-2*(a.shake[1]+.2*_t)*Ct*V[ft+1])*ut,V[ft]+=V[ft+1]*ut}let at=A??1;for(let mt=0;mt<3;mt++){let ft=p.mu[L*4+mt],_t=V[mt===2?2:0]*at;ft[0]=a.bulge[mt]*K[mt]*at,ft[1]=P*_t*-.35,ft[2]=_t,ft[3]=k*_t*-.35}}),p}i.LightWeight={create:c,body:u,soft:x,P:a,F:g},typeof Wl<"u"&&Wl.exports&&(Wl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var d0=Fn((Wb,Yl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,l=.098,c=.052,o=(n+s)*.999,u=.62,d=(P,k,O)=>Math.max(k,Math.min(O,P)),h=(P,k,O)=>P+(k-P)*O,m=P=>(P=d(P,0,1),P*P*(3-2*P)),g=P=>(P%1+1)%1;function M(P,k){let O=0;for(;O<P.length-2&&P[O+1][0]<=k;)O++;let W=P[O],Y=P[O+1],Q=P[O-1]||[2*W[0]-Y[0],W[1]],Z=P[O+2]||[2*Y[0]-W[0],Y[1]],f=Y[0]-W[0],_=d((k-W[0])/f,0,1),S=(Y[1]-Q[1])/(Y[0]-Q[0])*f,E=(Z[1]-W[1])/(Z[0]-W[0])*f,B=_*_,z=B*_;return(2*z-3*B+1)*W[1]+(z-2*B+_)*S+(-2*z+3*B)*Y[1]+(z-B)*E}let x={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},p=P=>.36+.24*P,w=(P,k)=>({ph:.1,k:0,v:0,SL:.6,size:k||1,st:Object.assign({},x,P),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function D(P,k,O,W){k=Math.max(0,k)/P.size,P.v=k,P.k+=((k>.12?1:0)-P.k)*(1-Math.exp(-O/.22)),P.slope+=((W||0)-P.slope)*(1-Math.exp(-O/.3)),P.SL=p(k)*P.st.len*(1-.5*Math.abs(P.slope));let Y=P.ph;P.ph+=k*O/(2*P.SL),P.hit="";for(let[Q,Z]of[["right",0],["left",.5]])g(P.ph+Z)<g(Y+Z)&&(P.hit=Q)}let T=P=>P<.09?-17*(1-m(P/.09)):P<.36?0:52*Math.pow(m((P-.36)/.36),1.15);function C(P,k){let O=k*t;return O<0?[P-c+c*Math.cos(O)+a*Math.sin(O),a*Math.cos(O)-c*Math.sin(O)]:[P+l-l*Math.cos(O)+a*Math.sin(O),l*Math.sin(O)+a*Math.cos(O)]}function A(P,k,O,W){let Y=P-O,Q=W-k,Z=Math.hypot(Y,Q);return Z=d(Z,.3,o),{th:(Math.atan2(Y,Q)+Math.acos(d((n*n+Z*Z-s*s)/(2*n*Z),-1,1)))/t,kn:180-Math.acos(d((n*n+s*s-Z*Z)/(2*n*s),-1,1))/t}}function v(P,k){let O=P.st,W=P.k,Y=g(P.ph),Q=2*P.SL,Z=P.slope,f=Math.cos(e*Y),_=k||0,S=h(.862,.853+.021*O.bounce*Math.cos(e*2*(Y-.31))-Math.max(0,Z)*.05,W),E=.085*O.twist*W*Math.cos(e*(Y-.98)),B=-E*.9,z=O.sp+2.2*W+Z*40,H=z*.6-1.2*_,U=-.017*W*Math.sin(e*(Y+0)),F=.05*W*Math.sin(e*(Y-.04)),y={w:-1,hy:0,ph:Y,amp:1,roll:0,pt:E,tw:B,pdrop:-F,px:0},b=(N,q)=>[N,-Math.cos(q),Math.sin(q)],L=S-.03,R=.5*u*Q*.98;P.load=1;for(let[N,q,K]of[["R",-1,0],["L",1,.5]]){let V=g(Y+K),tt=-Math.sin(E)*r*q-.03*Math.sin(z*t),J=P.f[N],et,rt,ut,at=$=>{let bt=T($),Et=C(R-$*Q-.035,bt),kt=Z*Et[0];return Object.assign(A(Et[0],Et[1]+kt,tt,L),{b:bt})};if(J.g=V<u,V<u){let $=at(V);et=$.th,rt=$.kn,ut=$.b,J.s=V/u}else{let $=(V-u)/(1-u),bt=at(u),Et=at(u-.03),kt=at(0),vt=C(R-.035,-17),re=(bt.kn-Et.kn)/.03*(1-u),Gt=(bt.th-Et.th)/.03*(1-u),zt=Math.max(60,bt.kn+14)+Math.max(0,Z)*90;rt=M([[-.12,bt.kn-re*.12],[0,bt.kn],[.32,zt],[.55,zt*.78],[.8,h(zt,kt.kn,.72)],[1,kt.kn],[1.1,kt.kn+2]],$),et=M([[-.12,bt.th-Gt*.12],[0,bt.th],[.32,h(bt.th,kt.th+6,.62)],[.62,kt.th+6+Math.max(0,Z)*60],[.85,kt.th+3],[1,kt.th],[1.1,kt.th-2]],$),ut=h(h(bt.b,4,m($/.5)),-17,m(($-.45)/.5)),J.s=1,J.u=$}let mt=A(-.02+q*.012,a,tt,L);et=h(mt.th,et,W),rt=h(mt.kn,rt,W),ut=h(0,ut,W);let ft=ut*t-Math.atan(Z)*(V<u?1:.5);y["t"+N]=b(q*h(.03,-.045,W)-U*.4,et*t),y["s"+N]=b(q*-.012*W-U*.4,(et-rt)*t),y["d"+N]=[Math.sin(q*.09)*Math.cos(ft),-Math.sin(ft),Math.cos(ft)];{let $=V<u?1-m((ut-2)/-6):1-m((V-u)/.12),bt=y["d"+N];y["e"+N]=[h(bt[0],q*.09,$),h(bt[1],Z,$),h(bt[2],1,$)]}y["p"+N]=0,y["y"+N]=q*.09;let _t=Math.cos(e*(V-.52)),Ct=(_t>0?17:21)*_t*O.arm*W-3,Dt=14+O.elbow+(_t>0?17:5)*_t*W*O.arm+3;y["a"+N]=[q*(.15+O.out),-Math.cos(Ct*t),Math.sin(Ct*t)],y["f"+N]=[q*-.02,-Math.cos((Ct+Dt)*t),Math.sin((Ct+Dt)*t)],y["g"+N]=.01*_t*W}y.br=_*.35,y.lo=-S,y.sp=[U,Math.cos(z*t),Math.sin(z*t)],y.ch=[-U*.9,Math.cos(H*t),Math.sin(H*t)];let I=O.hd+1.2*W*Math.cos(e*2*(Y-.1));return y.hd=[U*.3,Math.cos(I*t),Math.sin(I*t)],y}i.LightGait={create:w,step:D,pose:v,stepLen:p,SD:u},typeof Yl<"u"&&Yl.exports&&(Yl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var wa=Fn(($b,Kl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof Kl<"u"&&Kl.exports,s=n?kl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(f,_){let S=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(f,_)}finally{Object.assign(s.L,S)}}let l=(f,_,S)=>Math.max(_,Math.min(S,f)),c=(f,_,S)=>f+(_-f)*S,o=f=>(f=l(f,0,1),f*f*(3-2*f)),u=f=>(f%1+1)%1,d=(f,_)=>1-Math.exp(-f/_);function h(f,_,S,E,B){let z=2/E,H=z*B,U=1/(1+H+.48*H*H+.235*H*H*H),F="~"+_,y=f[_]-S,b=((f[F]||0)+z*y)*B;f[F]=((f[F]||0)-z*b)*U,f[_]=S+(y+b)*U}let m=(f,_,S)=>f.map((E,B)=>E+_[B]*(S??1)),g=(f,_)=>f.map((S,E)=>S-_[E]),M=(f,_)=>f[0]*_[0]+f[1]*_[1]+f[2]*_[2],x=f=>Math.hypot(f[0],f[1],f[2]),p=f=>{let _=x(f)||1;return f.map(S=>S/_)},w=(f,_)=>[f[1]*_[2]-f[2]*_[1],f[2]*_[0]-f[0]*_[2],f[0]*_[1]-f[1]*_[0]],D=(f,_,S)=>f.map((E,B)=>E+(_[B]-E)*S);function T(f,_){_=u(_);let S=f.length,E=S-1;for(let J=0;J<S;J++)f[J][0]<=_&&(E=J);_<f[0][0]&&(E=S-1);let B=J=>{let et=Math.floor(J/S),rt=f[(J%S+S)%S];return[rt,rt[0]+et]},[z,H]=B(E),[U,F]=B(E+1),[y,b]=B(E-1),[L,R]=B(E+2),I=_<H?_+1:_,N=F-H,q=(I-H)/N,K=q*q,V=K*q,tt=[];for(let J=1;J<z.length;J++){let et=(z[J]-y[J])/(H-b),rt=(U[J]-z[J])/N,ut=(L[J]-U[J])/(R-F),at=(_t,Ct,Dt,$)=>_t*Ct<=0?0:(Dt+$)*3/((2*$+Dt)/_t+($+2*Dt)/Ct),mt=at(et,rt,H-b,N)*N,ft=at(rt,ut,N,R-F)*N;tt.push((2*V-3*K+1)*z[J]+(V-2*K+q)*mt+(-2*V+3*K)*U[J]+(V-K)*ft)}return tt}function C(f,_,S,E,B){let z=g(_,f),H=p(z),U=l(x(z),Math.abs(S-E)+.02,(S+E)*.9995),F=(S*S+U*U-E*E)/(2*S*U),y=Math.sqrt(Math.max(0,1-F*F)),b=p(g(B,H.map(N=>N*M(B,H)))),L=m(H.map(N=>N*F),b,y),R=L.map(N=>N*S),I=H.map(N=>N*U);return[L,p(g(I,R))]}let A=(f,_,S)=>{let E=[Math.cos(_),S||0,-Math.sin(_)];return p(g(E,f.map(B=>B*M(f,E))))};function v(f,_,S){let E=p(f.sp),B=p(f.ch),z=A(B,f.tw||0,-(f.pdrop||0)*.5),H=w(z,B),U=Math.max(0,S[1]+.25);return m(m(m(m(E.map(F=>F*r.lo),B,r.up),z,(r.sh-U*.022)*_),B,-.034+U*.05+(f.br||0)*.02),H,f[_>0?"gL":"gR"]||0)}function P(f,_){let S=p([Math.cos(f.pt||0),f.pdrop||0,-Math.sin(f.pt||0)]);return m(S.map(E=>E*r.hip*_),p(f.sp),-.03)}function k(f,_,S,E){let B=p(g(S,[_*.15,.35,0])),z=B;for(let H=0;H<4;H++)[B,z]=C(v(f,_,B),S,r.ua,r.fa,E);return[B,z]}function O(f,_,S){if(S<=0)return f;if(S>=1)return _;let E=Object.assign({},f);for(let B in _){let z=f[B],H=_[B];E[B]=Array.isArray(H)?Array.isArray(z)?p(D(z,H,S)):H:typeof H=="number"?c(typeof z=="number"?z:H,H,S):H}return E}let W=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,Y=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function Q(f){let _=f.size||1,S=f.off||[0,0,0],E=f.tip||0,B=f.bank||0,z=Math.atan(f.slope||0),H=f.yaw||0,U=f.at||[0,0,0],F=Math.cos(E),y=Math.sin(E),b=Math.cos(B),L=Math.sin(B),R=Math.cos(z),I=Math.sin(z),N=Math.cos(H),q=Math.sin(H),K=V=>{let[tt,J,et]=V;return[J,et]=[J*F-et*y,J*y+et*F],[tt,J]=[tt*b+J*L,J*b-tt*L],[J,et]=[J*R+et*I,et*R-J*I],[tt*N+et*q,J,et*N-tt*q]};return{dir:K,pt:V=>m(K([(V[0]+S[0])*_,(V[1]+S[1])*_,(V[2]+S[2])*_]),U)}}function Z(f,_){let S=a({q:f,yaw:0,lo:0,bank:0},[0,0,0]),E={};for(let B in S)E[B]=Y.test(B)?_.pt(S[B]):W.test(B)?_.dir(S[B]):S[B];return E}i.TriCore={D:t,TAU:e,L:r,clamp:l,mix:c,ss:o,cyc:u,ease:d,soft:h,add:m,sub:g,dot:M,len:x,norm:p,cross:w,lerp:D,loop:T,reach:C,arm:k,hip:P,shoulder:v,blend:O,frame:Q,place:Z,joints:a},n&&(Kl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var M0=Fn((tA,Zl)=>{(function(i){"use strict";let t=typeof Zl<"u"&&Zl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},l=51.5,c=159,o=(C,A)=>{let v=n[A],P=C.frame*C.frame,k=r[A]?C.muU:C.muL,O=Math.max(.25,C.fat*(1+C.low*s[A]));return[v[0]*P,v[1]*k,v[2]*O,v[3]*(.75+.25*P)]},u=C=>C.reduce((A,v)=>A+v,0),d=C=>C[0]*e.bone+C[1]*e.mus+C[2]*e.fat+C[3]*e.org,h=C=>{C=Object.assign({},a,C);let A={};for(let v in n)A[v]=Math.sqrt(u(o(C,v))/u(n[v]))*(v==="hi"&&C.pel||1);return A},m={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},g={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},M={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},x=[.4151,.5754,.4559,.3612,.4416];function p(C){C=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,C);let A=C.H/c,v={nk:1,tor:C.tor,arm:C.arm,leg:C.leg,shin:C.leg*C.shin},P={},k=[0,0,0,0],O=0,W=0,Y=g[C.sex],Q=M[C.sex]||x;for(let y in m){let[b,L,R]=m[y],I=Y?Y[y]:b,N=L?L.split(" "):null,q=N?N.map(et=>o(C,et)):[[.15,.25,.12,.48]],K=N?N.map(et=>n[et]):q,V=u(K.map(d)),tt=(y==="head"?Math.pow(A,1.05):A*A*A)*v[R]*(y==="trunk"?.6+.4*C.sh:1),J=l*I/100*tt*u(q.map(d))/V;P[y]=J,O+=J,[e.bone,e.mus,e.fat,e.org].forEach((et,rt)=>{let ut=l*I/100*tt*u(q.map(at=>at[rt]))*et/V;k[rt]+=ut,rt===1&&(y==="thigh"||y==="shank")&&(W+=ut)})}let Z=.353*C.leg,f=.415*C.leg*C.shin,_=.101,S=.47*C.tor,E=C.H/100/(1.59+(Z+f-.768)+(S-.47)),B=(_+f+Z)*E,z=B+S*E,H={head:z+.17*E,trunk:z-Q[0]*(S+.03)*E,upperArm:z-(.05+Q[1]*.22*C.arm)*E,foreArm:z-(.05+.22*C.arm+Q[2]*.215*C.arm)*E,hand:z-(.05+.435*C.arm+.05)*E,thigh:B-Q[3]*Z*E,shank:(_+f*(1-Q[4]))*E,foot:.04},U=0;for(let y in P)U+=P[y]*H[y];let F=W/(.55*A);return{mass:O,height:C.H/100,bmi:O/Math.pow(C.H/100,2),com:U/O,leg:B,radius:.19*A*C.sh,fat:k[2]/O,muscle:k[1]/O,power:F/O,parts:P,tissue:{bone:k[0],muscle:k[1],fat:k[2],other:k[3]}}}let w=p({}).power,D=C=>{let A=p(C);return A.power/=w,A},T={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:h,body:D,MADE:T,DEN:e},t&&(Zl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var w0=Fn((eA,$l)=>{(function(i){"use strict";let t=typeof $l<"u"&&$l.exports,e=t?wa():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,l=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=l.length,o=.37,u={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},d=3.2,h=(D,T)=>D<T?D/T*o:o+(D-T)/(1-T)*(1-o),m=(D,T,C)=>r(u[D],h(s(T),C))[0]/d,g=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function M(D,T,C,A){A=A||{};let v=T.v*(T.size||1),P=T.on&&v>.5?a((v-.5)/1.8):0,k=n(.62+.13*v,.6,1.5)*.92,O=n((A.acc||0)/4,-1,1),W=A.slope||0;for(let[Y,Q]of[["R",0],["L",.5]]){let Z=s(T.ph+Q),f=T.sd||.3,_=Z>.8||Z<.2?k:.55+.45*k,S=D.act[Y],E=F=>m(F,Z,f)*_,B=Math.cos(e.TAU*(Z-.29)),z=-Math.sin(e.TAU*(Z-.29)),H=Z<f?Math.sin(Math.PI*Z/f):0,U=[E("glut")*(1+.4*Math.max(0,O)+2.5*Math.max(0,W)),E("quad")*(1+.35*Math.max(0,-O)+1.5*Math.abs(W)),E("ham")*(1+.3*Math.max(0,O)),E("calf")*(1+.35*Math.max(0,O)+1.8*Math.max(0,W)),E("shin"),E("psoas")*(1+.3*Math.max(0,O)),.12+.38*k*Math.max(0,z-.3*B),.12+.45*k*Math.max(0,-z+.3*B),.28+.18*k*Math.max(0,B),.1+.25*k*Math.max(0,-z),.18+.4*k*H,.15+.35*k*Math.max(0,Math.sin(e.TAU*Z))];for(let F=0;F<c;F++){let y=n(U[F],0,1)*P+.04*(1-P);S[F]+=(y-S[F])*(1-Math.exp(-C/(y>S[F]?.02:.045)))}}return D}let x=(D,T)=>{for(let C of["L","R"])for(let A=0;A<c;A++)D.act[C][A]+=(.04-D.act[C][A])*(1-Math.exp(-T/.15))},p=(D,T,C)=>{let A=n(1-Math.abs(D-T)/C,0,1);return A*A*(3-2*A)};function w(D,T,C,A,v,P){let k=Math.abs(D),O=a(A*1.1+.4),W=a(-A*1.1+.4);if(/UpperLeg$/.test(P)&&T<.8){let Y=(.868-T)/.353,Q=p(Y,.55,.52);return O>W?[1,Q*O]:[2,Q*W]}if(/LowerLeg$/.test(P)){let Y=(.515-T)/.415;return W>O*.9?[3,p(Y,.3,.42)*W]:[4,p(Y,.36,.4)*O]}if(/^hips$|UpperLeg$/.test(P))return A<0?[0,p(T,.865,.11)*W]:[5,p(T,.86,.09)*O*(k>.03?1:.3)];if(/UpperArm$/.test(P)){let Y=(k-.109)/.22;return Y<.32?[A>0?6:7,p(Y,.1,.34)]:v>-.1&&A>-.3?[8,p(Y,.62,.38)]:[9,p(Y,.58,.42)]}return/Shoulder$/.test(P)?[A>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(P)?A<-.25?[10,p(T,1.12,.2)*W*(k<.11?1:.5)]:k>.055?[11,p(T,1.05,.12)]:[11,.35*p(T,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:l,N:c,EMG:u,at:m,create:g,step:M,rest:x,where:w},t&&($l.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var b0=Fn((nA,tc)=>{(function(i){"use strict";let t=typeof tc<"u"&&tc.exports,e=t?wa():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:l,ss:c,cyc:o,ease:u,soft:d,add:h,sub:m,norm:g,lerp:M,reach:x,arm:p}=e,w={cad:1,sway:1,heel:0,knee:0,head:0},D=.145,T=78*n,C=.012,A=.105,v=.336,P=.268,k=.405,O=.575,W=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([V,tt])=>V/tt),Y=V=>V,Q=(V,tt)=>15+18*Math.cos(s*(V-.75))+(tt?tt.heel:0),Z=(V,tt)=>[0,D*Math.cos(s*V),D*Math.sin(s*V)].map((J,et)=>J+tt[et]),f=(V,tt,J)=>{let et=tt*n,rt=[Math.sin(J)*Math.cos(et),-Math.sin(et),Math.cos(J)*Math.cos(et)],ut=[0,-Math.cos(et),-Math.sin(et)];return[h(h(V,rt,-.098),ut,-(r.ank+C)),rt]},_=(V,tt)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(V[1]-tt[1],V[2]-tt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,S={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},E=(V,tt)=>{let J=et=>[0,Math.cos(et*n),Math.sin(et*n)];V.sp=J(tt[0]),V.ch=J(tt[1]),V.hd=J(tt[2])},B=(()=>{let V={pt:0,tw:0,pdrop:0};E(V,S.lo);let tt=e.hip(V,1),J=.5,et=1,rt=mt=>{let ft=180;for(let _t=0;_t<60;_t++)ft=Math.min(ft,_([0,mt*Math.sin(T)+tt[1],-mt*Math.cos(T)+tt[2]],f(Z(_t/60,[0,0,0]),Q(_t/60),0)[0]));return ft};for(let mt=0;mt<40;mt++){let ft=(J+et)/2;rt(ft)>37?J=ft:et=ft}let ut=[0,J*Math.sin(T),-J*Math.cos(T)],at=Object.assign({},V);return E(at,S.aero),{pel:ut,lo:h(ut,e.shoulder(V,1,[0,-.6,.8])),aero:h(ut,e.shoulder(at,1,[0,-.9,.3]))}})();function z(V,tt,J,et){let rt=(J+et)/(r.ua+r.fa),ut=.422*rt,at=-.3*rt,mt=[.17,V[1]+at,V[2]+Math.sqrt(ut*ut-at*at-.03*.03)],ft=h(tt,[-.03,-J*Math.cos(20*n),J*Math.sin(20*n)]);return{hood:mt,pad:ft,bar:h(ft,[-.03,.035,et*.98])}}let H=Object.assign({crank:D,seat:h(B.pel,[0,-.098,-.015]),foot:A,wheel:v,bb:P},z(B.lo,B.aero,r.ua,r.fa)),U=(V,tt,J,et,rt)=>{V.G=Object.assign({},H,z(tt,J,et,rt))},F=(V,tt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},w,V),up:0,hover:0,stop:1,on:0,G:H,size:tt||1});function y(V,tt,J){let et=Math.max(0,tt.v||0),rt=(Dt,$,bt)=>d(V,Dt,$,bt*1.6,J);V.v=et,V.w+=et*J/v,V.gt-=J;let ut=Dt=>et/(s*v*W[Dt])*60,at=78*V.st.cad*(tt.stand>.5?.82:1),mt=96*V.st.cad;V.gt<=0&&(ut(V.g)>mt&&V.g<W.length-1?(V.g++,V.gt=.45):ut(V.g)<at&&V.g>0&&(V.g--,V.gt=.45));let ft=et<.35;rt("stop",ft?1:0,.22);let _t=tt.coast||tt.air||ft,Ct=_t?0:ut(V.g)/60;if(_t){let Dt=ft?0:.25,$=ft?1:.5,bt=o((Dt-V.ph)/$)*$;V.cad=Math.min(V.cad+J*2,bt<.004?0:Math.max(.12,Math.min(1.6,bt*5))),V.ph+=Math.min(bt,V.cad*J),bt<.004&&(V.cad=0)}else rt("cad",Ct,.12),V.ph+=V.cad*J;rt("lean",a(tt.lean||0,0,1),.3),rt("hover",tt.air?1:0,.1),rt("up",a(Math.max(tt.stand||0,tt.air?.55:0),0,1),.22),rt("on",_t?0:1,.2)}let b=V=>.07*V.st.sway*c(V.up)*V.on*Math.sin(s*V.ph)+.07*c(V.stop),L=V=>P/V.size;function R(V){let tt=b(V),J=Math.cos(tt),et=Math.sin(tt),rt=L(V);return ut=>{let at=ut[0],mt=ut[1]+rt;return[at*J+mt*et,mt*J-at*et,ut[2]]}}function I(V){let tt=V.G,J=c(V.up),et=c(V.lean)*(1-J),rt=c(V.stop),ut=c(V.hover),at={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(V.w*.05),pt:0,tw:0,gL:0,gR:0},mt=V.ph,ft=Math.sin(s*mt),_t=V.on,Ct=V.st,Dt=zt=>l(l(l(S.lo[zt],S.aero[zt],et),S.up[zt],J),[16,24,4][zt],rt)+(zt===2?Ct.head:0)+(zt<2?6*ut:0);E(at,[Dt(0)+J*_t*2*Math.cos(s*2*mt),Dt(1),Dt(2)]),at.pt=.035*_t*(1+J)*Math.cos(s*mt),at.tw=-.03*_t*(1+1.6*J)*Math.cos(s*mt),at.pdrop=.03*_t*ft*(1+J);let $=L(V),bt=h(B.pel,[0,$,0]),Et=[0,$+B.pel[1]+.02+.022*Math.cos(s*2*(mt-.14))*_t-.05*ut,l(-.06,-.12,ut)],kt=[.03,.845,.03],vt=M(M(bt,Et,J),kt,rt);vt[0]+=-.028*J*_t*ft,V.pel=vt;let re=R(V),Gt=zt=>m(re(zt),vt);for(let[zt,j,G]of[["R",-1,0],["L",1,.5]]){let ot=o(mt+G),wt=j*.06,xt=l(Q(ot,Ct),14,1-_t)+7*J*_t+ut*4,Rt=Gt(h(Z(ot,[0,0,0]),[j*A,0,0])),[Tt,dt]=f(Rt,xt,wt);if(j>0&&rt>0){let[Mt,At]=f([.2-vt[0],C*0-vt[1],.1-vt[2]],2,.16);Tt=M(Tt,Mt,rt),Tt[1]+=.1*Math.sin(Math.PI*rt),dt=g(M(dt,At,rt))}let[gt,St]=x(e.hip(at,j),Tt,r.thigh,r.shin,[j*(.05+Ct.knee)+j*.03*J,.35,1]);at["t"+zt]=gt,at["s"+zt]=St,at["d"+zt]=dt,at["e"+zt]=dt,at["p"+zt]=0,at["y"+zt]=wt;let Ot=M(tt.hood,tt.bar,et);Ot[1]+=.05*Math.sin(Math.PI*et),V.hand=Ot;let nt=Gt([j*Ot[0],Ot[1],Ot[2]]),pt=M([j*.75,-1,-.3],[j*.35,-1,.1],et);[at["a"+zt],at["f"+zt]]=p(at,j,nt,pt)}return at.lo=-vt[1],at}let N=(V,tt,J)=>e.frame({size:tt.unit?1:V.size,off:J,bank:tt.bank,slope:tt.slope,yaw:tt.yaw,at:tt.at}),q=(V,tt,J)=>e.place(tt,N(V,J,V.pel||h(B.pel,[0,L(V),0])));function K(V,tt){let J=V.G,et=R(V),rt=N(V,tt),ut=V.size,at=($,bt,Et)=>rt.pt(et([$,bt,Et])),mt=v/ut,ft=mt-P/ut,_t={size:ut,radius:v,spin:V.w},Ct=J.hood[2]-.115,Dt=J.hood[1]-.045;_t.bb=at(0,0,0),_t.rear=at(0,ft,-k),_t.front=at(0,ft,Math.max(O,(v+.27)/ut)),_t.seat=at(0,J.seat[1],J.seat[2]),_t.nose=at(0,J.seat[1]-.005,J.seat[2]+.16),_t.tail=at(0,J.seat[1]+.012,J.seat[2]-.1),_t.tailL=at(.068,J.seat[1]+.01,J.seat[2]-.085),_t.tailR=at(-.068,J.seat[1]+.01,J.seat[2]-.085),_t.seatTop=at(0,J.seat[1]*.8,J.seat[2]*.8),_t.headTop=at(0,Dt-.05,Ct-.075),_t.headLow=at(0,Dt-.17,Ct-.035),_t.stem=at(0,Dt,Ct);for(let[$,bt]of[["L",1],["R",-1]]){let Et=V.hand||J.hood;_t["wrist"+$]=at(bt*Et[0],Et[1],Et[2]),_t["bar"+$]=at(bt*J.hood[0],Dt,Ct),_t["hood"+$]=at(bt*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),_t["lever"+$]=at(bt*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),_t["drop1"+$]=at(bt*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),_t["drop2"+$]=at(bt*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),_t["pad"+$]=at(bt*J.pad[0],J.pad[1]-.035,J.pad[2]),_t["aero"+$]=at(bt*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),_t["tip"+$]=at(bt*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let kt=V.ph+(bt>0?.5:0),vt=Z(kt,[0,0,0]);_t["arm"+$]=at(bt*.055,vt[1],vt[2]),_t["ped"+$]=at(bt*A,vt[1],vt[2]),_t["pedal"+$]=at(bt*(A+.045),vt[1],vt[2]),_t["bb"+$]=at(bt*.055,0,0)}return _t.dir=$=>rt.dir(((bt,Et,kt)=>[$[0]*Et+$[1]*kt,$[1]*Et-$[0]*kt,$[2]])(0,Math.cos(b(V)),Math.sin(b(V)))),_t}i.TriBike={create:F,step:y,pose:I,body:q,parts:K,GEOM:H,tune:U,TRUNK:S,STYLE:w,GEAR:W,pitch:Q,bend:_,tilt:b},t&&(tc.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var A0=Fn((iA,ec)=>{(function(i){"use strict";let t=typeof ec<"u"&&ec.exports,e=t?wa():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:l,ss:c,cyc:o,ease:u,soft:d,add:h,norm:m,loop:g,arm:M,blend:x}=e,p={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},w=.13,D=U=>U<1.3?l(.4,.61,a((U-.7)/.6,0,1)):.61+(U-1.3)*.596,T=(U,F)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:F||1,st:Object.assign({},p,U)}),C=U=>{U.one||(U.one=1)};function A(U,F,y){let b=Math.max(0,F.v||0)/U.size,L=U.ph;d(U,"v",b,.6,y),d(U,"un",a(F.under||0,0,1),.6,y),d(U,"sp",U.v>.25||F.push>.05||U.one?1:0,.75,y),U.hit="",d(U,"push",F.push==null?a(U.v/1.3,0,1):a(F.push,0,1),.45,y),U.ph+=D(U.v)*U.st.rate*y,U.fp+=y*.55,Math.floor(U.ph)!==Math.floor(L)&&(U.hit="left",U.n++),Math.floor(U.ph+.5)!==Math.floor(L+.5)&&(U.hit="right",U.n++);let R=U.push>.08||U.one,I=U.up;if((R||o(U.up)>.22)&&(U.up+=y*l(.42,.72,U.push)),Math.floor(U.up)!==Math.floor(I)&&(U.one=0,R||(U.up=Math.floor(U.up))),U.kp+=U.un<.5?(U.ph-L)*3:y*l(1.1,2.1,U.push),U.un<.5){let N=U.ph*3-U.kp;U.kp+=(N-Math.round(N))*u(y,.4)}}let v=(r.ua+r.fa)/.475,P=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],k=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],O=[.785,1],W=.875,Y=(U,F)=>U<F?U/F*.43:.43+(U-F)/(1-F)*.57,Q=(U,F)=>U<.43?U/.43*F:F+(U-.43)/.57*(1-F),Z=U=>a(.43-a((U.v-1.3)/.52,0,1)*.13+U.st.glide,.25,.55);function f(U,F,y,b,L,R){for(let[I,N,q]of[["L",1,0],["R",-1,.5]]){let K=s*(F+q),V=(R||0)+y*Math.sin(K),tt=Math.pow(.5+.5*Math.cos(K+.35),1.4),J=4+b*tt,et=V-J,rt=24+11*Math.cos(K),ut=L*.6,at=(mt,ft)=>[N*mt+Math.sin(ut)*Math.sin(ft*n),-Math.cos(ft*n),Math.cos(ut)*Math.sin(ft*n)];U["t"+I]=m(at(-.045,V)),U["s"+I]=m(at(-.03,et)),U["d"+I]=m(at(-.1,et+rt)),U["e"+I]=m(at(-.1,et+rt-6)),U["p"+I]=0,U["y"+I]=0}}let _=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function S(U,F){let y=U.st,b=_(),L=Z(U),R=Q(W,L),I=a((U.v-.7)/1.1,0,1),N=o(U.ph),q=0,K=Math.floor(U.ph);if(y.breath)for(let[ut,at]of[[1,0],[-1,.5]]){let mt=U.ph+at,ft=Math.floor(mt-R+.5),_t=ft*2+(ut<0?-1:0),Ct=y.breath===2?ut===y.side:(_t%y.breath+y.breath)%y.breath===0,Dt=mt-ft-R+.085;Ct&&(q+=ut*(1-c((Math.abs(Dt)-.055)/.135)))}U.br=Math.abs(q);let V=(52+9*Math.abs(q))*y.roll,tt=Math.cos(s*(N-R));b.tw=V*n*tt,b.pt=25*n*y.roll*Math.cos(s*(N-R-.03)),b.hy=q*88*n,b.br=U.br*.6;let J=F.sight||0,et=-12-y.head-48*J,rt=-4-10*J;b.sp=[0,1,0],b.ch=[0,Math.cos(rt*n),Math.sin(rt*n)],b.hd=m([q*.03,Math.cos(et*n*(1-.6*U.br)),Math.sin(et*n*(1-.6*U.br))]);for(let[ut,at,mt]of[["L",1,0],["R",-1,.5]]){let ft=Y(o(N+mt),L),[_t,Ct,Dt,$,bt,Et]=g(P,ft),kt=e.shoulder(b,at,[0,l(-.9,.7,c((Ct+.45)/.9)),0]),vt=ft>.4&&ft<.7?1-Math.abs(ft-.55)/.15:0;b["g"+ut]=0,[b["a"+ut],b["f"+ut]]=M(b,at,h(kt,[at*_t,Ct,Dt].map(re=>re*v)),[at*$*l(1,y.elbow,vt),bt,Et])}return f(b,U.kp+.12,l(6,10,I)*y.kick,l(17,30,I)*y.kick,b.pt,11),b}function E(U){let F=_(),y=o(U.up),b=Math.sin(s*(y-.42))*l(2,5,U.push),L=-6-16*c((y-.45)/.2)*(1-c((y-.8)/.18));F.sp=[0,Math.cos(b*.6*n),Math.sin(b*.6*n)],F.ch=[0,Math.cos(-b*n),Math.sin(-b*n)],F.hd=[0,Math.cos(L*n),Math.sin(L*n)],F.pt=.05*Math.sin(s*U.kp);for(let[R,I]of[["L",1],["R",-1]]){let[N,q,K,V,tt,J]=g(k,y),et=e.shoulder(F,I,[0,l(-.9,.9,c((q+.45)/.9)),0]);F["g"+R]=0,[F["a"+R],F["f"+R]]=M(F,I,h(et,[I*N,q,K].map(rt=>rt*v)),[I*V,tt,J])}return f(F,U.kp,l(7,14,U.push)*U.st.kick,l(22,46,U.push)*U.st.kick,0,1),F}function B(U){let F=_(),y=U.fp,b=Math.sin(s*y*.4);F.sp=[0,Math.cos(5*n),Math.sin(5*n)],F.ch=[.02*b,Math.cos(3*n),Math.sin(3*n)],F.hd=[0,1,-.03],F.br=.3*b,F.tw=.05*b;for(let[L,R,I]of[["L",1,0],["R",-1,.08]]){let N=s*(y+I),q=e.shoulder(F,R,[0,-.5,0]);F["g"+L]=0,[F["a"+L],F["f"+L]]=M(F,R,h(q,[R*(.19+.11*Math.sin(N)),-.2+.035*Math.cos(N),.27-.06*Math.sin(N)]),[R*.8,-.6,-.4])}for(let[L,R,I]of[["L",1,0],["R",-1,.5]]){let N=s*(y*.9+I),q=34+17*Math.sin(N),K=50+24*Math.cos(N-.3),V=(tt,J)=>m([R*tt,-Math.cos(J*n),Math.sin(J*n)]);F["t"+L]=V(.14,q),F["s"+L]=V(.02,q-K),F["d"+L]=V(.05,q-K+42+10*Math.sin(N)),F["e"+L]=F["d"+L],F["p"+L]=0,F["y"+L]=0}return F}function z(U,F){F=F||{};let y=c(U.sp),b=c(U.un),L=null;if(y>0&&b<1&&(L=S(U,F)),y>0&&b>0){let R=E(U);L=L?x(L,R,b):R}if(y<1){let R=B(U);L=L?x(R,L,y):R}return L.lay=y,L}function H(U,F,y){let b=F.lay==null?1:F.lay,L=c(U.un),R=l(82*n,l(6.5*n,0,L)+(y.pitch||0),b),I=y.at||[0,0,0],N=y.unit?1:U.size,q=.008*Math.sin(s*2*U.ph)*b*(1-L),K=(l(-.62,-w,b)+q)*N*(1-L)+.015*Math.sin(s*U.fp*.4)*(1-b);return e.place(F,e.frame({size:N,tip:Math.PI/2-R,yaw:y.yaw,bank:y.bank,at:[I[0],I[1]+K,I[2]]}))}i.TriSwim={create:T,step:A,pose:z,body:H,pull:C,rate:D,glide:Z,crawl:S,STYLE:p,DEEP:w,REC:O,warp:Y,unwarp:Q},t&&(ec.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var _f=0,Kc=1,Mf=2;var ta=1,wf=2,ur=3,Ji=0,Le=1,xe=2,ys=0,fr=1,Zc=2,$c=3,th=4,ko=5;var _s=100,bf=101,Af=102,Sf=103,Tf=104,Ho=200,Go=201,Ef=202,Rf=203,eh=204,nh=205,Vo=206,Xo=207,Cf=208,Pf=209,If=210,Lf=211,Df=212,Bf=213,Nf=214,co=0,ho=1,uo=2,tr=3,fo=4,po=5,er=6,mo=7,ih=0,Ff=1,Uf=2,di=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,hh=7;var uh=300,Pi=301,Ki=302,ea=303,na=304,go=1e3,li=1001,xo=1002,Te=1003,Wo=1004;var fh=1005;var cn=1006,Of=1007;var Ii=1008;var Rn=1009,dh=1010,ph=1011,dr=1012,Yo=1013,Cn=1014,kn=1015,$n=1016,qo=1017,Qo=1018,Ms=1020,mh=35902,gh=35899,xh=1021,vh=1022,ti=1023,hi=1026,pi=1027,yh=1028,jo=1029,Zi=1030,Jo=1031;var Ko=1033,ia=33776,sa=33777,ra=33778,aa=33779,Zo=35840,$o=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,oa=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,yl=37819,_l=37820,Ml=37821,wl=36492,bl=36494,Al=36495,Sl=36283,Tl=36284,la=36285,El=36286;var Fr=2300,vo=2301,oo=2302,Wc=2303,Yc=2400,qc=2401,Qc=2402;var zf=3200;var _h=0,kf=1,ei="",ke="srgb",Xi="srgb-linear",Ur="linear",ge="srgb";var lo=7680;var Hf=519,Gf=512,Vf=513,Xf=514,Mh=515,Wf=516,Yf=517,wh=518,bh=519,qf=35044,ca=35048;var Ah="300 es",zn=2e3,Or=2001;function jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jp.Float16Array=Float16Array);function Kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=zr("canvas");return i.style.display="block",i}var ju={},nr=null;function Sh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=jf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=jf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in ju||(ju[t]=!0,Kt(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kf={[co]:co,[uo]:er,[fo]:fo,[tr]:po,[ho]:ho,[er]:uo,[mo]:mo,[po]:tr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,yo=180/Math.PI;function ha(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Zp(i,t){return(i%t+t)%t}function bc(i,t,e){return(1-e)*i+e*t}function Rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ih=class Ih{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var ae=Ih,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||c!==h||o!==m||u!==g){let x=c*h+o*m+u*g+d*M;x<0&&(h=-h,m=-m,g=-g,M=-M,x=-x);let p=1-l;if(x<.9995){let w=Math.acos(x),D=Math.sin(w);p=Math.sin(p*w)/D,l=Math.sin(l*w)/D,c=c*p+h*l,o=o*p+m*l,u=u*p+g*l,d=d*p+M*l}else{c=c*p+h*l,o=o*p+m*l,u=u*p+g*l,d=d*p+M*l;let w=1/Math.sqrt(c*c+o*o+u*u+d*d);c*=w,o*=w,u*=w,d*=w}}t[e]=c,t[e+1]=o,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],g=r[a+3];return t[e]=l*g+u*d+c*m-o*h,t[e+1]=c*g+u*h+o*d-l*m,t[e+2]=o*g+u*m+l*h-c*d,t[e+3]=u*g-l*d-c*h-o*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),u=l(s/2),d=l(r/2),h=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+o*m*g,this._y=o*m*d-h*u*g,this._z=o*u*g+h*m*d,this._w=o*u*d-h*m*g;break;case"YXZ":this._x=h*u*d+o*m*g,this._y=o*m*d-h*u*g,this._z=o*u*g-h*m*d,this._w=o*u*d+h*m*g;break;case"ZXY":this._x=h*u*d-o*m*g,this._y=o*m*d+h*u*g,this._z=o*u*g+h*m*d,this._w=o*u*d-h*m*g;break;case"ZYX":this._x=h*u*d-o*m*g,this._y=o*m*d+h*u*g,this._z=o*u*g-h*m*d,this._w=o*u*d+h*m*g;break;case"YZX":this._x=h*u*d+o*m*g,this._y=o*m*d+h*u*g,this._z=o*u*g-h*m*d,this._w=o*u*d-h*m*g;break;case"XZY":this._x=h*u*d-o*m*g,this._y=o*m*d-h*u*g,this._z=o*u*g+h*m*d,this._w=o*u*d+h*m*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],u=e[6],d=e[10],h=n+l+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(n>l&&n>d){let m=2*Math.sqrt(1+n-l-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>d){let m=2*Math.sqrt(1+l-n-d);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,u=e._w;return this._x=n*u+a*l+s*o-r*c,this._y=s*u+a*c+r*l-n*o,this._z=r*u+a*o+n*c-s*l,this._w=a*u-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),u=Math.sin(o);c=Math.sin(c*o)/u,e=Math.sin(e*o)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),u=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+c*o+a*d-l*u,this.y=n+c*u+l*o-r*d,this.z=s+c*d+r*u-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var st=Lh,Ac=new st,Ju=new mn,Dh=class Dh{constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],u=n[4],d=n[7],h=n[2],m=n[5],g=n[8],M=s[0],x=s[3],p=s[6],w=s[1],D=s[4],T=s[7],C=s[2],A=s[5],v=s[8];return r[0]=a*M+l*w+c*C,r[3]=a*x+l*D+c*A,r[6]=a*p+l*T+c*v,r[1]=o*M+u*w+d*C,r[4]=o*x+u*D+d*A,r[7]=o*p+u*T+d*v,r[2]=h*M+m*w+g*C,r[5]=h*x+m*D+g*A,r[8]=h*p+m*T+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8];return e*a*u-e*l*o-n*r*u+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],d=u*a-l*o,h=l*c-u*r,m=o*r-a*c,g=e*d+n*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=d*M,t[1]=(s*o-u*n)*M,t[2]=(l*n-s*a)*M,t[3]=h*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-l*e)*M,t[6]=m*M,t[7]=(n*c-o*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var Zt=Dh,Sc=new Zt,Ku=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var oe=em();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=zr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var im=0,Ec=new st,$e=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=cn,a=Ii,l=ti,c=Rn,o=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ha(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case go:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case go:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=uh;$e.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],u=c[4],d=c[8],h=c[1],m=c[5],g=c[9],M=c[2],x=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(g+x)<.1&&Math.abs(o+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(o+1)/2,T=(m+1)/2,C=(p+1)/2,A=(u+h)/4,v=(d+M)/4,P=(g+x)/4;return D>T&&D>C?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=A/n,r=v/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=P/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-g)*(x-g)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(d-M)/w,this.z=(h-u)/w,this.w=Math.acos((o+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var $t=Bh,Mo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zo=class zo{constructor(t,e,n,s,r,a,l,c,o,u,d,h,m,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,u,d,h,m,g,M,x)}set(t,e,n,s,r,a,l,c,o,u,d,h,m,g,M,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=o,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=g,p[11]=M,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*d,g=l*u,M=l*d;e[0]=c*u,e[4]=-c*d,e[8]=o,e[1]=m+g*o,e[5]=h-M*o,e[9]=-l*c,e[2]=M-h*o,e[6]=g+m*o,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,m=c*d,g=o*u,M=o*d;e[0]=h+M*l,e[4]=g*l-m,e[8]=a*o,e[1]=a*d,e[5]=a*u,e[9]=-l,e[2]=m*l-g,e[6]=M+h*l,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,m=c*d,g=o*u,M=o*d;e[0]=h-M*l,e[4]=-a*d,e[8]=g+m*l,e[1]=m+g*l,e[5]=a*u,e[9]=M-h*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,m=a*d,g=l*u,M=l*d;e[0]=c*u,e[4]=g*o-m,e[8]=h*o+M,e[1]=c*d,e[5]=M*o+h,e[9]=m*o-g,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,m=a*o,g=l*c,M=l*o;e[0]=c*u,e[4]=M-h*d,e[8]=g*d+m,e[1]=d,e[5]=a*u,e[9]=-l*u,e[2]=-o*u,e[6]=m*d+g,e[10]=h-M*d}else if(t.order==="XZY"){let h=a*c,m=a*o,g=l*c,M=l*o;e[0]=c*u,e[4]=-d,e[8]=o*u,e[1]=h*d+M,e[5]=a*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=l*u,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),ki.crossVectors(n,An),ki.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ki.crossVectors(n,An)),ki.normalize(),Fa.crossVectors(An,ki),s[0]=ki.x,s[4]=Fa.x,s[8]=An.x,s[1]=ki.y,s[5]=Fa.y,s[9]=An.y,s[2]=ki.z,s[6]=Fa.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],u=n[1],d=n[5],h=n[9],m=n[13],g=n[2],M=n[6],x=n[10],p=n[14],w=n[3],D=n[7],T=n[11],C=n[15],A=s[0],v=s[4],P=s[8],k=s[12],O=s[1],W=s[5],Y=s[9],Q=s[13],Z=s[2],f=s[6],_=s[10],S=s[14],E=s[3],B=s[7],z=s[11],H=s[15];return r[0]=a*A+l*O+c*Z+o*E,r[4]=a*v+l*W+c*f+o*B,r[8]=a*P+l*Y+c*_+o*z,r[12]=a*k+l*Q+c*S+o*H,r[1]=u*A+d*O+h*Z+m*E,r[5]=u*v+d*W+h*f+m*B,r[9]=u*P+d*Y+h*_+m*z,r[13]=u*k+d*Q+h*S+m*H,r[2]=g*A+M*O+x*Z+p*E,r[6]=g*v+M*W+x*f+p*B,r[10]=g*P+M*Y+x*_+p*z,r[14]=g*k+M*Q+x*S+p*H,r[3]=w*A+D*O+T*Z+C*E,r[7]=w*v+D*W+T*f+C*B,r[11]=w*P+D*Y+T*_+C*z,r[15]=w*k+D*Q+T*S+C*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],u=t[2],d=t[6],h=t[10],m=t[14],g=t[3],M=t[7],x=t[11],p=t[15],w=c*m-o*h,D=l*m-o*d,T=l*h-c*d,C=a*m-o*u,A=a*h-c*u,v=a*d-l*u;return e*(M*w-x*D+p*T)-n*(g*w-x*C+p*A)+s*(g*D-M*C+p*v)-r*(g*T-M*A+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],u=t[10];return e*(a*u-l*o)-n*(r*u-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],d=t[9],h=t[10],m=t[11],g=t[12],M=t[13],x=t[14],p=t[15],w=e*l-n*a,D=e*c-s*a,T=e*o-r*a,C=n*c-s*l,A=n*o-r*l,v=s*o-r*c,P=u*M-d*g,k=u*x-h*g,O=u*p-m*g,W=d*x-h*M,Y=d*p-m*M,Q=h*p-m*x,Z=w*Q-D*Y+T*W+C*O-A*k+v*P;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/Z;return t[0]=(l*Q-c*Y+o*W)*f,t[1]=(s*Y-n*Q-r*W)*f,t[2]=(M*v-x*A+p*C)*f,t[3]=(h*A-d*v-m*C)*f,t[4]=(c*O-a*Q-o*k)*f,t[5]=(e*Q-s*O+r*k)*f,t[6]=(x*T-g*v-p*D)*f,t[7]=(u*v-h*T+m*D)*f,t[8]=(a*Y-l*O+o*P)*f,t[9]=(n*O-e*Y-r*P)*f,t[10]=(g*A-M*T+p*w)*f,t[11]=(d*T-u*A-m*w)*f,t[12]=(l*k-a*W-c*P)*f,t[13]=(e*W-n*k+s*P)*f,t[14]=(M*D-g*C-x*w)*f,t[15]=(u*C-d*D+h*w)*f,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,u=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,u*l+n,u*c-s*a,0,o*c-s*l,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,u=a+a,d=l+l,h=r*o,m=r*u,g=r*d,M=a*u,x=a*d,p=l*d,w=c*o,D=c*u,T=c*d,C=n.x,A=n.y,v=n.z;return s[0]=(1-(M+p))*C,s[1]=(m+T)*C,s[2]=(g-D)*C,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(h+p))*A,s[6]=(x+w)*A,s[7]=0,s[8]=(g+D)*v,s[9]=(x-w)*v,s[10]=(1-(h+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),l=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let o=1/a,u=1/l,d=1/c;return qn.elements[0]*=o,qn.elements[1]*=o,qn.elements[2]*=o,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=zn,c=!1){let o=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(l===zn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===Or)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=d,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=M,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=zn,c=!1){let o=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(l===zn)g=-2/(a-r),M=-(a+r)/(a-r);else if(l===Or)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=0,o[12]=h,o[1]=0,o[5]=d,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=g,o[14]=M,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zo.prototype.isMatrix4=!0;var pe=zo,Hs=new st,qn=new pe,sm=new st(0,0,0),rm=new st(1,1,1),ki=new st,Fa=new st,An=new st,$u=new pe,tf=new mn,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,o),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,ef=new st,Gs=new mn,bi=new pe,Ua=new st,Lr=new st,om=new st,lm=new mn,nf=new st(1,0,0),sf=new st(0,1,0),rf=new st(0,0,1),af={type:"added"},cm={type:"removed"},Vs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Cc=!0,Pc=!0,Tn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new Wi,n=new mn,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Zt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Cc,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Lr,Ua,this.up):bi.lookAt(Ua,Lr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,u=c.length;o<u;o++){let d=c[o];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),m=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let c=[];for(let o in l){let u=l[o];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};Tn.DEFAULT_UP=new st(0,1,0);var Be=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),p=this._getHandJoint(o,M);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,g=.005;o.inputState.pinching&&h>m+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&h<=m-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Zp(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return oe.workingToColorSpace(Ze.copy(this),t),Math.round(le(Ze.r*255,0,255))*65536+Math.round(le(Ze.g*255,0,255))*256+Math.round(le(Ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,u=(l+a)/2;if(l===a)c=0,o=0;else{let d=a-l;switch(o=u<=.5?d/(a+l):d/(2-a-l),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=o,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ke){oe.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(fs),Qn.s===0&&(Qn.h=fs.h),fs.s===0&&(fs.h=Qn.h);let n=bc(Qn.h,fs.h,e),s=bc(Qn.s,fs.s,e),r=bc(Qn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ie;ie.NAMES=Zf;var Gr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new st,Ai=new st,Lc=new st,Si=new st,Xs=new st,Ws=new st,of=new st,Dc=new st,Bc=new st,Nc=new st,Fc=new $t,Uc=new $t,Oc=new $t,Vr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ai.subVectors(n,e),Lc.subVectors(t,e);let a=jn.dot(jn),l=jn.dot(Ai),c=jn.dot(Lc),o=Ai.dot(Ai),u=Ai.dot(Lc),d=a*o-l*l;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(o*c-l*u)*h,g=(a*u-l*c)*h;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(l,Si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Fc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ai.subVectors(t,e),jn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Xs.subVectors(s,n),Ws.subVectors(r,n),Dc.subVectors(t,n);let c=Xs.dot(Dc),o=Ws.dot(Dc);if(c<=0&&o<=0)return e.copy(n);Bc.subVectors(t,s);let u=Xs.dot(Bc),d=Ws.dot(Bc);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*o;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Xs,a);Nc.subVectors(t,r);let m=Xs.dot(Nc),g=Ws.dot(Nc);if(g>=0&&m<=g)return e.copy(r);let M=m*o-c*g;if(M<=0&&o>=0&&g<=0)return l=o/(o-g),e.copy(n).addScaledVector(Ws,l);let x=u*g-m*d;if(x<=0&&d-u>=0&&m-g>=0)return of.subVectors(r,s),l=(d-u)/(d-u+(m-g)),e.copy(s).addScaledVector(of,l);let p=1/(x+M+h);return a=M*p,l=h*p,e.copy(n).addScaledVector(Xs,a).addScaledVector(Ws,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),za.subVectors(this.max,Dr),Ys.subVectors(t.a,Dr),qs.subVectors(t.b,Dr),Qs.subVectors(t.c,Dr),!zc(um,Ys,qs,Qs,za)))return!1;Hi.subVectors(qs,Ys),Gi.subVectors(Qs,qs),ds.subVectors(Ys,Qs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return zc(e,Ys,qs,Qs,za)?(ka.crossVectors(Hi,Gi),e=[ka.x,ka.y,ka.z],zc(e,Ys,qs,Qs,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new st,new st,new st,new st,new st,new st,new st,new st],Jn=new st,Oa=new fi,Ys=new st,qs=new st,Qs=new st,Hi=new st,Gi=new st,ds=new st,Dr=new st,za=new st,ka=new st,ps=new st,um=[1,0,0,0,1,0,0,0,1];function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let l=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),o=e.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(c,o,u),Math.min(c,o,u))>l)return!1}return!0}var Fe=new st,Ha=new ae,fm=0,He=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.array)}};var Xr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new fi,Br=new st,kc=new st,Yi=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(kc)),this.expandByPoint(Br.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,On=new pe,Hc=new Tn,js=new st,Sn=new fi,Nr=new fi,ai=new st,Ga=new st,Va=new st,tn=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?Wr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Sn.min),Va.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Nr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ga.addVectors(Sn.min,Nr.min),Va.addVectors(Sn.max,Nr.max),Sn.expandByPoint(Ga),Sn.expandByPoint(Va)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,u=l.count;o<u;o++)ai.fromBufferAttribute(l,o),c&&(js.fromBufferAttribute(t,o),ai.add(js)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let k=0;k<n.count;k++)l[k]=new st,c[k]=new st;let u=new st,d=new st,h=new st,m=new ae,g=new ae,M=new ae,x=new st,p=new st;function w(k,O,W){o[k]=o[O]=o[W]=1,u.fromBufferAttribute(n,k),d.fromBufferAttribute(n,O),h.fromBufferAttribute(n,W),m.fromBufferAttribute(r,k),g.fromBufferAttribute(r,O),M.fromBufferAttribute(r,W),d.sub(u),h.sub(u),g.sub(m),M.sub(m);let Y=1/(g.x*M.y-M.x*g.y);isFinite(Y)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(Y),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(Y),l[k].add(x),l[O].add(x),l[W].add(x),c[k].add(p),c[O].add(p),c[W].add(p))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let k=0,O=D.length;k<O;++k){let W=D[k],Y=W.start,Q=W.count;for(let Z=Y,f=Math.min(t.count,Y+Q);Z<f;Z+=3)w(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new st,C=new st,A=new st,v=new st;function P(k){A.fromBufferAttribute(s,k),v.copy(A);let O=l[k];T.copy(O),T.sub(A.multiplyScalar(A.dot(O))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),C.crossVectors(v,O);let Y=C.dot(c[k])<0?-1:1;a.setXYZW(k,T.x,T.y,T.z,Y)}for(let k=0,O=n.count;k<O;++k)o[k]&&P(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new st,r=new st,a=new st,l=new st,c=new st,o=new st,u=new st,d=new st;if(t)for(let h=0,m=t.count;h<m;h+=3){let g=t.getX(h+0),M=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),o.fromBufferAttribute(n,x),l.add(u),c.add(u),o.add(u),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(l,c){let o=l.array,u=l.itemSize,d=l.normalized,h=new o.constructor(c.length*u),m=0,g=0;for(let M=0,x=c.length;M<x;M++){l.isInterleavedBufferAttribute?m=c[M]*l.data.stride+l.offset:m=c[M]*u;for(let p=0;p<u;p++)h[g++]=o[m++]}return new He(h,u,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let u=0,d=o.length;u<d;u++){let h=o[u],m=t(h,n);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],u=[];for(let d=0,h=o.length;d<h;d++){let m=o[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let u=s[o];this.setAttribute(o,u.clone(e))}let r=t.morphAttributes;for(let o in r){let u=[],d=r[o];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[o]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,u=a.length;o<u;o++){let d=a[o];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new st,mm=new st,gm=new Zt,Kn=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gc.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,xs=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=fr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new st,Vc=new st,Xa=new st,Wa=new st,bo=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),l=Wa.dot(this.direction),c=-Wa.dot(Xa),o=Wa.lengthSq(),u=Math.abs(1-a*a),d,h,m,g;if(u>0)if(d=a*c-l,h=a*l-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let M=1/u;d*=M,h*=M,m=d*(d+a*h+2*l)+h*(a*d+h+2*c)+o}else h=r,d=Math.max(0,-(a*h+l)),m=-d*d+h*(h+2*c)+o;else h=-r,d=Math.max(0,-(a*h+l)),m=-d*d+h*(h+2*c)+o;else h<=-g?(d=Math.max(0,-(-a*r+l)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+o):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+o):(d=Math.max(0,-(a*r+l)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+o);else h=a>0?-r:r,d=Math.max(0,-(a*h+l)),m=-d*d+h*(h+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vc).addScaledVector(Xa,h),m}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return o>=0?(n=(t.min.x-h.x)*o,s=(t.max.x-h.x)*o):(n=(t.max.x-h.x)*o,s=(t.min.x-h.x)*o),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(l=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,u=l.z,d=t.x-a.x,h=t.y-a.y,m=t.z-a.z,g=e.x-a.x,M=e.y-a.y,x=e.z-a.z,p=n.x-a.x,w=n.y-a.y,D=n.z-a.z,T=Math.abs(c),C=Math.abs(o),A=Math.abs(u),v,P,k,O,W,Y,Q,Z,f,_,S,E;if(T>=C&&T>=A?(k=c,Y=d,f=g,E=p,c>=0?(v=o,P=u,O=h,W=m,Q=M,Z=x,_=w,S=D):(v=u,P=o,O=m,W=h,Q=x,Z=M,_=D,S=w)):C>=A?(k=o,Y=h,f=M,E=w,o>=0?(v=u,P=c,O=m,W=d,Q=x,Z=g,_=D,S=p):(v=c,P=u,O=d,W=m,Q=g,Z=x,_=p,S=D)):(k=u,Y=m,f=x,E=D,u>=0?(v=c,P=o,O=d,W=h,Q=g,Z=M,_=p,S=w):(v=o,P=c,O=h,W=d,Q=M,Z=g,_=w,S=p)),k===0)return null;let B=v/k,z=P/k,H=1/k,U=O-B*Y,F=W-z*Y,y=Q-B*f,b=Z-z*f,L=_-B*E,R=S-z*E,I=L*b-R*y,N=U*R-F*L,q=y*F-b*U;if(s){if(I<0||N<0||q<0)return null}else if((I<0||N<0||q<0)&&(I>0||N>0||q>0))return null;let K=I+N+q;if(K===0)return null;let V=H*(I*Y+N*f+q*E);return(K>0?V<0:V>0)?null:this.at(V/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rr=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lf=new pe,ms=new bo,Ya=new Yi,cf=new st,qa=new st,Qa=new st,ja=new st,hf=new st,uf=new st,ff=new st,Ja=new ae,Ka=new ae,Za=new ae,Xc=new $t,$a=new $t,df=new st,to=new st,be=class extends Tn{constructor(t=new tn,e=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){$a.setScalar(0);for(let o=0,u=a.length;o<u;o++){let d=c[o];d!==0&&(Xc.fromBufferAttribute(a[o],e),l?$a.addScaledVector(Xc,d):$a.addScaledVector(Xc.sub(n),d))}n.add($a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Ya.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ya,cf)===null||ms.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let x=h[g],p=a[x.materialIndex],w=Math.max(x.start,m.start),D=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let T=w,C=D;T<C;T+=3){let A=l.getX(T),v=l.getX(T+1),P=l.getX(T+2);s=eo(this,p,t,n,o,u,d,A,v,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=g,p=M;x<p;x+=3){let w=l.getX(x),D=l.getX(x+1),T=l.getX(x+2);s=eo(this,a,t,n,o,u,d,w,D,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let x=h[g],p=a[x.materialIndex],w=Math.max(x.start,m.start),D=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let T=w,C=D;T<C;T+=3){let A=T,v=T+1,P=T+2;s=eo(this,p,t,n,o,u,d,A,v,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=g,p=M;x<p;x+=3){let w=x,D=x+1,T=x+2;s=eo(this,a,t,n,o,u,d,w,D,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function vm(i,t,e,n,s,r,a,l){let c;if(t.side===Le?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Ji,l),c===null)return null;to.copy(l),to.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(to);return o<e.near||o>e.far?null:{distance:o,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,qa),i.getVertexAttribute("position",c,Qa),i.getVertexAttribute("position",o,ja);let u=vm(i,t,e,n,qa,Qa,ja,df);if(u){let d=new st;Vr.getBarycoord(df,qa,Qa,ja,d),s&&(i.getVertexAttribute("uv",l,Ja),i.getVertexAttribute("uv",c,Ka),i.getVertexAttribute("uv",o,Za),u.uv=new ae().addScaledVector(Ja,d.x).addScaledVector(Ka,d.y).addScaledVector(Za,d.z)),r&&(i.getVertexAttribute("uv1",l,Ja),i.getVertexAttribute("uv1",c,Ka),i.getVertexAttribute("uv1",o,Za),u.uv1=new ae().addScaledVector(Ja,d.x).addScaledVector(Ka,d.y).addScaledVector(Za,d.z)),a&&(i.getVertexAttribute("normal",l,hf),i.getVertexAttribute("normal",c,uf),i.getVertexAttribute("normal",o,ff),u.normal=new st().addScaledVector(hf,d.x).addScaledVector(uf,d.y).addScaledVector(ff,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:c,c:o,normal:new st,materialIndex:0};Vr.getNormal(qa,Qa,ja,h.normal),u.face=h,u.barycoord=d}return u}var ar=class extends $e{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Te,u=Te,d,h){super(null,a,l,c,o,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var gs=new Yi,ym=new ae(.5,.5),no=new st,vs=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],u=r[4],d=r[5],h=r[6],m=r[7],g=r[8],M=r[9],x=r[10],p=r[11],w=r[12],D=r[13],T=r[14],C=r[15];if(s[0].setComponents(o-a,m-u,p-g,C-w).normalize(),s[1].setComponents(o+a,m+u,p+g,C+w).normalize(),s[2].setComponents(o+l,m+d,p+M,C+D).normalize(),s[3].setComponents(o-l,m-d,p-M,C-D).normalize(),n)s[4].setComponents(c,h,x,T).normalize(),s[5].setComponents(o-c,m-h,p-x,C-T).normalize();else if(s[4].setComponents(o-c,m-h,p-x,C-T).normalize(),e===zn)s[5].setComponents(o+c,m+h,p+x,C+T).normalize();else if(e===Or)s[5].setComponents(c,h,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=ym.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new pe,Ao=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends $e{constructor(t=[],e=Pi,n,s,r,a,l,c,o,u){super(t,e,n,s,r,a,l,c,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Zn=class extends $e{constructor(t,e,n=Cn,s,r,a,l=Te,c=Te,o,u=hi,d=1){if(u!==hi&&u!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,l,c,u,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Zn{constructor(t,e=Cn,n=Pi,s,r,a=Te,l=Te,c,o=hi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,l,c,o),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},or=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],u=[],d=[],h=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function g(M,x,p,w,D,T,C,A,v,P,k){let O=T/v,W=C/P,Y=T/2,Q=C/2,Z=A/2,f=v+1,_=P+1,S=0,E=0,B=new st;for(let z=0;z<_;z++){let H=z*W-Q;for(let U=0;U<f;U++){let F=U*O-Y;B[M]=F*w,B[x]=H*D,B[p]=Z,o.push(B.x,B.y,B.z),B[M]=0,B[x]=0,B[p]=A>0?1:-1,u.push(B.x,B.y,B.z),d.push(U/v),d.push(1-z/P),S+=1}}for(let z=0;z<P;z++)for(let H=0;H<v;H++){let U=h+H+f*z,F=h+H+f*(z+1),y=h+(H+1)+f*(z+1),b=h+(H+1)+f*z;c.push(U,F,b),c.push(F,y,b),E+=6}l.addGroup(m,E,k),m+=E,h+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jr=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,u=c+1,d=t/l,h=e/c,m=[],g=[],M=[],x=[];for(let p=0;p<u;p++){let w=p*h-a;for(let D=0;D<o;D++){let T=D*d-r;g.push(T,-w,0),M.push(0,0,1),x.push(D/l),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<l;w++){let D=w+o*p,T=w+o*(p+1),C=w+1+o*(p+1),A=w+1+o*p;m.push(D,T,A),m.push(T,C,A)}this.setIndex(m),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jr=class i extends tn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],o=[],u=[],d=t,h=(e-t)/s,m=new st,g=new ae;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let p=r+x/n*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),o.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}d+=h}for(let M=0;M<s;M++){let x=M*(n+1);for(let p=0;p<n;p++){let w=p+x,D=w,T=w+n+1,C=w+n+2,A=w+1;l.push(D,T,A),l.push(T,C,A)}}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kr=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,u=[],d=new st,h=new st,m=[],g=[],M=[],x=[];for(let p=0;p<=n;p++){let w=[],D=p/n,T=a+D*l,C=t*Math.cos(T),A=Math.sqrt(t*t-C*C),v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let k=P/e,O=s+k*r;d.x=-A*Math.cos(O),d.y=C,d.z=A*Math.sin(O),g.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),x.push(k+v,1-D),w.push(o++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let D=u[p][w+1],T=u[p][w],C=u[p+1][w],A=u[p+1][w+1];(p!==0||a>0)&&m.push(D,T,A),(p!==n-1||c<Math.PI)&&m.push(T,C,A)}this.setIndex(m),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mf(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var $f={clone:ws,merge:en},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},So=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var To=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case qc:r=t,l=2*e-n;break;case Qc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,c=2*n-e;break;case Qc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,u=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),M=g*g,x=M*g,p=-h*x+2*h*M-h*g,w=(1+h)*x+(-1.5-2*h)*M+(-.5+h)*g+1,D=(-1-m)*x+(1.5+m)*M+.5*g,T=m*x-m*M;for(let C=0;C!==l;++C)r[C]=p*a[u+C]+w*a[o+C]+D*a[c+C]+T*a[d+C];return r}},Co=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==l;++h)r[h]=a[o+h]*d+a[c+h]*u;return r}},Po=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-e)/(s-e),M=1-g;for(let x=0;x!==l;++x)r[x]=a[o+x]*M+a[c+x]*g;return r}let h=l*2,m=t-1;for(let g=0;g!==l;++g){let M=a[o+g],x=a[c+g],p=m*h+g*2,w=d[p],D=d[p+1],T=t*h+g*2,C=u[T],A=u[T+1],v=Am(n,e,w,C,s);r[g]=td(v,M,D,A,x)}return r}};function td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Am(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=td(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=bm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Kp(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){Jt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],u=t[l+1];if(o!==u&&(l!==1||o!==t[0]))if(s)c=!0;else{let d=l*n,h=d-n,m=d+n;for(let g=0;g!==n;++g){let M=e[d+g];if(M!==e[h+g]||M!==e[m+g]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let d=l*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=vo;var Qi=class extends En{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Fr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="number";var Bo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let u=o+l;o!==u;o+=4)mn.slerpFlat(r,0,a,o-l,a,o,c);return r}},Zr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends En{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return o.push(u,d),this},this.removeHandler=function(u){let d=o.indexOf(u);return d!==-1&&o.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=o.length;d<h;d+=2){let m=o[d],g=o[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new Fo,Uo=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=new st,ro=new mn,oi=new st,$r=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new st,vf=new ae,yf=new ae,ln=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,vf,yf),e.subVectors(yf,vf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var cr=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,Zs=1,hr=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ks,Zs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ks,Zs,t,e);r.layers=this.layers,this.add(r);let a=new ln(Ks,Zs,t,e);a.layers=this.layers,this.add(a);let l=new ln(Ks,Zs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Ks,Zs,t,e);c.layers=this.layers,this.add(c);let o=new ln(Ks,Zs,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",Sm=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",Tm="[^"+Rh.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Im=new RegExp("^"+Em+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],jc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(s)||ao.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===o){o=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=jc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var Jc=Nh;function Ph(i,t,e,n){let s=Dm(n);switch(e){case xh:return i*t;case yh:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:case el:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case oa:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case bl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case Rn:case dh:return{byteLength:1,components:1};case dr:case ph:case $n:return{byteLength:2,components:1};case qo:case Qo:return{byteLength:2,components:4};case Cn:case Yo:case kn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(c,o){let u=c.array,d=c.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(o,m),i.bufferData(o,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,o,u){let d=o.array,h=o.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let g=1;g<h.length;g++){let M=h[m],x=h[g];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++m,h[m]=x)}h.length=m+1;for(let g=0,M=h.length;g<M;g++){let x=h[g];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,o));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,o),u.version=c.version}}return{get:r,remove:a,update:l}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ANISOTROPY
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Fm,alphahash_pars_fragment:Um,alphamap_fragment:Om,alphamap_pars_fragment:zm,alphatest_fragment:km,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Xm,batching_vertex:Wm,begin_vertex:Ym,beginnormal_vertex:qm,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Eg,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:_g,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:bg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Sg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Bg,lights_fragment_maps:Ng,lights_fragment_end:Fg,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Xg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Qg,morphcolor_vertex:jg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Zg,normal_fragment_begin:$g,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:v1,shadowmap_vertex:y1,shadowmask_pars_fragment:_1,skinbase_vertex:M1,skinning_pars_vertex:w1,skinning_vertex:b1,skinnormal_vertex:A1,specularmap_fragment:S1,specularmap_pars_fragment:T1,tonemapping_fragment:E1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:B1,background_vert:N1,background_frag:F1,backgroundCube_vert:U1,backgroundCube_frag:O1,cube_vert:z1,cube_frag:k1,depth_vert:H1,depth_frag:G1,distance_vert:V1,distance_frag:X1,equirect_vert:W1,equirect_frag:Y1,linedashed_vert:q1,linedashed_frag:Q1,meshbasic_vert:j1,meshbasic_frag:J1,meshlambert_vert:K1,meshlambert_frag:Z1,meshmatcap_vert:$1,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ax,meshtoon_vert:ox,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:ux,shadow_frag:fx,sprite_vert:dx,sprite_frag:px},da=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:ys});r.uniforms.tEquirect.value=e;let a=new be(s,r),l=e.minFilter;return e.minFilter===Ii&&(e.minFilter=cn),new hr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new be(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new da(i,{minFilter:Ii,generateMipmaps:t,type:$n,colorSpace:Xi,depthBuffer:e})}function mr(i,t,e){return new Ie({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Le,blending:ys,depthTest:!1,depthWrite:!1})}function nd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mx=256,sd=256,gx=512,Oh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rl(6/r),16),mx),l=Math.min(2*a,sd),c=2/l,o=2/a,u=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ll(a,!1,!1),n.texture.minFilter=cn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xx());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rl(s),sd),gx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xx(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},gi={basic:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:en([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:en([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:en([Ut.points,Ut.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:en([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:en([Ut.common,Ut.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:en([Ut.sprite,Ut.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:en([Ut.common,Ut.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:en([Ut.lights,Ut.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};gi.physical={uniforms:en([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Cl={r:0,b:0,g:0},vx=new pe,Ad=new Zt;Ad.set(-1,0,0,0,1,0,0,0,1);function yx(i,t,e,n,s,r){let a=new ie(0),l=s===!0?0:1,c,o,u=null,d=0,h=null,m=new WeakMap,g=null;function M(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let v=A.mapping;(v===Pi||v===Ki||v===ea||v===na)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(C):A=t.get(A)}return A}function x(C){let A=C.background,v=m.get(C);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(C,v));let P=C.backgroundBlurriness;if(v.texture!==A||v.version!==A.pmremVersion||v.blurriness!==P){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;g===null&&(g=new Oh(i)),v.renderTarget=g.fromTexture(A,P,v.renderTarget),v.texture!==A&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),A.addEventListener("dispose",v.onTextureDispose),v.texture=A),v.version=A.pmremVersion,v.blurriness=P}return v.renderTarget.texture}function p(C){let A=!1,v=M(C);v===null?D(a,l):v&&v.isColor&&(D(v,1),A=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(C,A){let v=M(A);v&&v.isCubeTexture?(o===void 0&&(o=new be(new or(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:ws(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(P,k,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Ad),o.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,(u!==v||d!==v.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new be(new jr(2,2),new Ie({name:"BackgroundMaterial",uniforms:ws(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function D(C,A){C.getRGB(Cl,Eh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,A,r)}function T(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),l=A,D(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,D(a,l)},render:p,addToRenderList:w,dispose:T}}function _x(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(W,Y,Q,Z,f){let _=!1,S=d(W,Z,Q,Y);r!==S&&(r=S,o(r.object)),_=m(W,Z,Q,f),_&&g(W,Z,Q,f),f!==null&&t.update(f,i.ELEMENT_ARRAY_BUFFER),(_||a)&&(a=!1,T(W,Y,Q,Z),f!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(f).buffer))}function c(){return i.createVertexArray()}function o(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function d(W,Y,Q,Z){let f=Z.wireframe===!0,_=n[Y.id];_===void 0&&(_={},n[Y.id]=_);let S=W.isInstancedMesh===!0?W.id:0,E=_[S];E===void 0&&(E={},_[S]=E);let B=E[Q.id];B===void 0&&(B={},E[Q.id]=B);let z=B[f];return z===void 0&&(z=h(c()),B[f]=z),z}function h(W){let Y=[],Q=[],Z=[];for(let f=0;f<e;f++)Y[f]=0,Q[f]=0,Z[f]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Q,attributeDivisors:Z,object:W,attributes:{},index:null}}function m(W,Y,Q,Z){let f=r.attributes,_=Y.attributes,S=0,E=Q.getAttributes();for(let B in E)if(E[B].location>=0){let H=f[B],U=_[B];if(U===void 0&&(B==="instanceMatrix"&&W.instanceMatrix&&(U=W.instanceMatrix),B==="instanceColor"&&W.instanceColor&&(U=W.instanceColor)),H===void 0||H.attribute!==U||U&&H.data!==U.data)return!0;S++}return r.attributesNum!==S||r.index!==Z}function g(W,Y,Q,Z){let f={},_=Y.attributes,S=0,E=Q.getAttributes();for(let B in E)if(E[B].location>=0){let H=_[B];H===void 0&&(B==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),B==="instanceColor"&&W.instanceColor&&(H=W.instanceColor));let U={};U.attribute=H,H&&H.data&&(U.data=H.data),f[B]=U,S++}r.attributes=f,r.attributesNum=S,r.index=Z}function M(){let W=r.newAttributes;for(let Y=0,Q=W.length;Y<Q;Y++)W[Y]=0}function x(W){p(W,0)}function p(W,Y){let Q=r.newAttributes,Z=r.enabledAttributes,f=r.attributeDivisors;Q[W]=1,Z[W]===0&&(i.enableVertexAttribArray(W),Z[W]=1),f[W]!==Y&&(i.vertexAttribDivisor(W,Y),f[W]=Y)}function w(){let W=r.newAttributes,Y=r.enabledAttributes;for(let Q=0,Z=Y.length;Q<Z;Q++)Y[Q]!==W[Q]&&(i.disableVertexAttribArray(Q),Y[Q]=0)}function D(W,Y,Q,Z,f,_,S){S===!0?i.vertexAttribIPointer(W,Y,Q,f,_):i.vertexAttribPointer(W,Y,Q,Z,f,_)}function T(W,Y,Q,Z){M();let f=Z.attributes,_=Q.getAttributes(),S=Y.defaultAttributeValues;for(let E in _){let B=_[E];if(B.location>=0){let z=f[E];if(z===void 0&&(E==="instanceMatrix"&&W.instanceMatrix&&(z=W.instanceMatrix),E==="instanceColor"&&W.instanceColor&&(z=W.instanceColor)),z!==void 0){let H=z.normalized,U=z.itemSize,F=t.get(z);if(F===void 0)continue;let y=F.buffer,b=F.type,L=F.bytesPerElement,R=b===i.INT||b===i.UNSIGNED_INT||z.gpuType===Yo;if(z.isInterleavedBufferAttribute){let I=z.data,N=I.isInterleavedBuffer===!0?I.stride:I.itemSize,q=z.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,I.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let K=0;K<B.locationSize;K++)x(B.location+K);i.bindBuffer(i.ARRAY_BUFFER,y);for(let K=0;K<B.locationSize;K++)D(B.location+K,U/B.locationSize,b,H,N*L,(q+U/B.locationSize*K)*L,R)}else{if(z.isInstancedBufferAttribute){for(let I=0;I<B.locationSize;I++)p(B.location+I,z.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let I=0;I<B.locationSize;I++)x(B.location+I);i.bindBuffer(i.ARRAY_BUFFER,y);for(let I=0;I<B.locationSize;I++)D(B.location+I,U/B.locationSize,b,H,U*L,U/B.locationSize*I*L,R)}}else if(S!==void 0){let H=S[E];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}w()}function C(){k();for(let W in n){let Y=n[W];for(let Q in Y){let Z=Y[Q];for(let f in Z){let _=Z[f];for(let S in _)u(_[S].object),delete _[S];delete Z[f]}}delete n[W]}}function A(W){if(n[W.id]===void 0)return;let Y=n[W.id];for(let Q in Y){let Z=Y[Q];for(let f in Z){let _=Z[f];for(let S in _)u(_[S].object),delete _[S];delete Z[f]}}delete n[W.id]}function v(W){for(let Y in n){let Q=n[Y];for(let Z in Q){let f=Q[Z];if(f[W.id]===void 0)continue;let _=f[W.id];for(let S in _)u(_[S].object),delete _[S];delete f[W.id]}}}function P(W){for(let Y in n){let Q=n[Y],Z=W.isInstancedMesh===!0?W.id:0,f=Q[Z];if(f!==void 0){for(let _ in f){let S=f[_];for(let E in S)u(S[E].object),delete S[E];delete f[_]}delete Q[Z],Object.keys(Q).length===0&&delete n[Y]}}}function k(){O(),a=!0,r!==s&&(r=s,o(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:k,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:P,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:x,disableUnusedAttributes:w}}function Mx(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,u){u!==0&&(i.drawArraysInstanced(n,c,o,u),e.update(o,n,u))}function l(c,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,u);let h=0;for(let m=0;m<u;m++)h+=o[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let P=v===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==kn&&!P&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",u=c(o);u!==o&&(Kt("WebGLRenderer:",o,"not supported, using",u,"instead."),o=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:T,maxSamples:C,samples:A}}function bx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,l=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let g=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?u(null):o();else{let w=r?0:n,D=w*4,T=p.clippingState||null;c.value=T,T=u(g,h,D,m);for(let C=0;C!==D;++C)T[C]=e[C];p.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,m,g){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=c.value,g!==!0||x===null){let p=m+M*4,w=h.matrixWorldInverse;l.getNormalMatrix(w),(x===null||x.length<p)&&(x=new Float32Array(p));for(let D=0,T=m;D!==M;++D,T+=4)a.copy(d[D]).applyMatrix4(w,l),a.normal.toArray(x,T),x[T+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var rd=256,Ax=3,Sx=20,Sd=256,Td=16,Tx=3,Ex=new st,Rx=new ie,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Ex}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Rx));let x=new hr(n,s,u);return x.position.copy(l),x.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=g,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Rl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Ki?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-Ax;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Px());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Td);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Tx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Sd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Cx(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function Px(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function Ix(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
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
	`)}function Lx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===ea||m===na)if(t.has(h)){let g=t.get(h).texture;return l(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let M=new da(g.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",o),l(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,g=m===ea||m===na,M=m===Pi||m===Ki;if(g||M){let x=e.get(h),p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Dl(i)),x=g?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let w=h.image;return g&&w&&w.height>0||M&&w&&c(w)?(n===null&&(n=new Dl(i)),x=g?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function l(h,m){return m===ea?h.mapping=Pi:m===na&&(h.mapping=Ki),h}function c(h){let m=0,g=6;for(let M=0;M<g;M++)h[M]!==void 0&&m++;return m===g}function o(h){let m=h.target;m.removeEventListener("dispose",o);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(g){let M=g.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function d(g){let M=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let w=M!==null?M.count:x.count-1,D=x.count>=65535?Wr:Xr,T=new D(Math.ceil(w/3)*6,1),C=T.array;if(M!==null){let v=M.array;p=M.version;for(let P=0,k=0;P<w;P+=3){let O=v[P+0],W=v[P+1],Y=v[P+2];C[k++]=O,C[k++]=W,C[k++]=W,C[k++]=Y,C[k++]=Y,C[k++]=O}}else{p=x.version;for(let v=0,P=0;v<w;v+=3){let k=v+0,O=v+1,W=v+2;C[P++]=k,C[P++]=O,C[P++]=O,C[P++]=W,C[P++]=W,C[P++]=k}}T.version=p;let A=r.get(g);A&&t.remove(A),r.set(g,T)}function h(g){let M=r.get(g);if(M){let x=g.index;x!==null&&M.version<x.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:o,update:u,getWireframeAttribute:h,dispose:m}}function Nx(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function o(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),e.update(h,n,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let M=0;for(let x=0;x<m;x++)M+=h[x];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=u}function Fx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){let n=new WeakMap,s=new $t;function r(a,l,c){let o=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==d){let k=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],D=0;m===!0&&(D=1),g===!0&&(D=2),M===!0&&(D=3);let T=l.attributes.position.count*D,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let A=new Float32Array(T*C*4*d),v=new kr(A,T,C,d);v.type=kn,v.needsUpdate=!0;let P=D*4;for(let O=0;O<d;O++){let W=x[O],Y=p[O],Q=w[O],Z=T*C*4*O;for(let f=0;f<W.count;f++){let _=f*P;m===!0&&(s.fromBufferAttribute(W,f),A[Z+_+0]=s.x,A[Z+_+1]=s.y,A[Z+_+2]=s.z,A[Z+_+3]=0),g===!0&&(s.fromBufferAttribute(Y,f),A[Z+_+4]=s.x,A[Z+_+5]=s.y,A[Z+_+6]=s.z,A[Z+_+7]=0),M===!0&&(s.fromBufferAttribute(Q,f),A[Z+_+8]=s.x,A[Z+_+9]=s.y,A[Z+_+10]=s.z,A[Z+_+11]=Q.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new ae(T,C)},n.set(l,h),l.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<o.length;M++)m+=o[M];let g=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ox(i,t,e,n,s){let r=new WeakMap;function a(o){let u=s.render.frame,d=o.geometry,h=t.get(o,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==u&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,u))),o.isSkinnedMesh){let m=o.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function l(){r=new WeakMap}function c(o){let u=o.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var zx={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function kx(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,u=new tn;u.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Se([0,2,0,0,2,0],2));let d=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new be(u,d),m=new lr(-1,1,1,-1,0,1),g=null,M=null,x=!1,p,w=null,D=[],T=!1,C=performance.now();this.setSize=function(A,v){a.setSize(A,v),l!==null&&l.setSize(A,v),c!==null&&c.setSize(A,v);for(let P=0;P<D.length;P++){let k=D[P];k.setSize&&k.setSize(A,v)}},this.setEffects=function(A){D=A,T=D.length>0&&D[0].isRenderPass===!0;let v=a.width,P=a.height;D.length>0&&l===null&&(l=new hn(v,P,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new hn(v,P,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&D.some(O=>O.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&o===null&&(o=new Zn(v,P),r===!0&&(o.format=pi,o.type=Ms)),a.dispose(),a.depthTexture=k?o:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let O=0;O<D.length;O++){let W=D[O];W.setSize&&W.setSize(v,P),k&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(o)}},this.begin=function(A,v){if(x||A.toneMapping===di&&D.length===0)return!1;if(w=v,v!==null){let P=v.width,k=v.height;(a.width!==P||a.height!==k)&&this.setSize(P,k)}return T===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=p,x=!0;let v=performance.now(),P=(v-C)/1e3;C=v;let k=a,O=l;for(let W=0;W<D.length;W++){let Y=D[W];Y.enabled!==!1&&(Y.render(A,O,k,P),Y.needsSwap!==!1&&(k=O,O=O===l?c:l))}if(g!==A.outputColorSpace||M!==A.toneMapping){g=A.outputColorSpace,M=A.toneMapping,d.defines={},oe.getTransfer(g)===ge&&(d.defines.SRGB_TRANSFER="");let W=zx[M];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(w),A.render(h,m),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),u.dispose(),d.dispose()}}var Ed=new $e,Rd=new Zn(1,1),Cd=new qr(1),Pd=new kr,Id=new wo,Ld=new Yr,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ve(e,n)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),Ve(e,n)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Ve(e,n)}}function Qx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Rd):r=Ed,e.setTexture2D(t||r,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(Cd):r=Ld,e.setTextureCube(t||r,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pd,s)}function av(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Xx;case 35674:return Wx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return Qx;case 35667:case 35671:return jx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Zx;case 36294:return $x;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(i,t){i.uniform1fv(this.addr,t)}function lv(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function cv(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function hv(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function uv(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fv(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dv(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pv(i,t){i.uniform1iv(this.addr,t)}function mv(i,t){i.uniform2iv(this.addr,t)}function gv(i,t){i.uniform3iv(this.addr,t)}function xv(i,t){i.uniform4iv(this.addr,t)}function vv(i,t){i.uniform1uiv(this.addr,t)}function yv(i,t){i.uniform2uiv(this.addr,t)}function _v(i,t){i.uniform3uiv(this.addr,t)}function Mv(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(Rd):a=Ed;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function bv(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(Cd):a=Ld;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Sv(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function Tv(i){switch(i){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return _v;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Sv}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=av(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tv(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function Ev(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){ud(e,o===void 0?new zh(l,i,t):new kh(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Hh(l),ud(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);Ev(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rv=37297,Cv=0;function Pv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var dd=new Zt;function Iv(i){oe._getMatrix(dd,oe.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pv(i.getShaderSource(t),l)}else return r}function Lv(i,t){let e=Iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dv={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[oh]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};function Bv(i,t){let e=Dv[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new st;function Nv(){oe.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Uv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function fa(i){return i!==""}function md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(zv,kv)}function kv(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Hv,Gv)}function Gv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vv={[ta]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Xv(i){return Vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[Ki]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function Qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qv[i.combine]||"ENVMAP_BLENDING_NONE"}function jv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Xv(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Yv(e),d=Qv(e),h=Fv(e),m=Uv(r),g=s.createProgram(),M,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),x.length>0&&(x+=`
`)):(M=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),x=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?se.tonemapping_pars_fragment:"",e.toneMapping!==di?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Lv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Gh(a),a=md(a,e),a=gd(a,e),l=Gh(l),l=md(l,e),l=gd(l,e),a=xd(a),l=xd(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=p+M+a,D=p+x+l,T=fd(s,s.VERTEX_SHADER,w),C=fd(s,s.FRAGMENT_SHADER,D);s.attachShader(g,T),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(O){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(T)||"",Q=s.getShaderInfoLog(C)||"",Z=W.trim(),f=Y.trim(),_=Q.trim(),S=!0,E=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(S=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,C);else{let B=pd(s,T,"vertex"),z=pd(s,C,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+B+`
`+z)}else Z!==""?Kt("WebGLProgram: Program Info Log:",Z):(f===""||_==="")&&(E=!1);E&&(O.diagnostics={runnable:S,programLog:Z,vertexShader:{log:f,prefix:M},fragmentShader:{log:_,prefix:x}})}s.deleteShader(T),s.deleteShader(C),v=new pr(s,g),P=Ov(s,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let P;this.getAttributes=function(){return P===void 0&&A(this),P};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,Rv)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=C,this}var Jv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=Jv++,this.code=t,this.usedTimes=0}};function Kv(i){return i===Zi||i===oa||i===la}function Zv(i,t,e,n,s,r){let a=new Hr,l=new Vh,c=new Set,o=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,P,k,O,W,Y){let Q=O.fog,Z=W.geometry,f=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,_=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,S=t.get(v.envMap||f,_),E=h[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let z=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,H=z!==void 0?z.length:0,U=0;Z.morphAttributes.position!==void 0&&(U=1),Z.morphAttributes.normal!==void 0&&(U=2),Z.morphAttributes.color!==void 0&&(U=3);let F,y,b,L;if(E){let Nt=gi[E];F=Nt.vertexShader,y=Nt.fragmentShader}else{F=v.vertexShader,y=v.fragmentShader;let Nt=l.getVertexShaderStage(v),Vt=l.getFragmentShaderStage(v);l.update(v,Nt,Vt),b=Nt.id,L=Vt.id}let R=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),N=W.isInstancedMesh===!0,q=W.isBatchedMesh===!0,K=!!v.map,V=!!v.matcap,tt=!!S,J=tt&&S.isPMREMTexture===!0,et=!!v.aoMap,rt=!!v.lightMap,ut=!!v.bumpMap&&v.wireframe===!1,at=!!v.normalMap,mt=!!v.displacementMap,ft=!!v.emissiveMap,_t=!!v.metalnessMap,Ct=!!v.roughnessMap,Dt=v.anisotropy>0,$=v.clearcoat>0,bt=v.diffuseRoughness>0,Et=v.dispersion>0,kt=v.retroreflectivity>0,vt=v.iridescence>0,re=v.sheen>0,Gt=v.transmission>0,zt=Dt&&!!v.anisotropyMap,j=$&&!!v.clearcoatMap,G=$&&!!v.clearcoatNormalMap,ot=$&&!!v.clearcoatRoughnessMap,wt=bt&&!!v.diffuseRoughnessMap,xt=vt&&!!v.iridescenceMap,Rt=vt&&!!v.iridescenceThicknessMap,Tt=re&&!!v.sheenColorMap,dt=re&&!!v.sheenRoughnessMap,gt=!!v.specularMap,St=!!v.specularColorMap,Ot=!!v.specularIntensityMap,nt=Gt&&!!v.transmissionMap,pt=Gt&&!!v.thicknessMap,Mt=!!v.gradientMap,At=!!v.alphaMap,Lt=v.alphaTest>0,Bt=!!v.alphaHash,jt=!!v.extensions,yt=di;v.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=i.toneMapping);let te=J?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Yt={shaderID:E,shaderType:v.type,shaderName:v.name,vertexShader:F,fragmentShader:y,defines:v.defines,customVertexShaderID:b,customFragmentShaderID:L,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:q,batchingColor:q&&W._colorsTexture!==null,instancing:N,instancingColor:N&&W.instanceColor!==null,instancingMorph:N&&W.morphTexture!==null,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:K,matcap:V,envMap:tt,envMapMode:tt&&S.mapping,envMapPMREM:J,envMapMaxLod:J?te.length-1:null,envMapSize:J?te[0].width:null,aoMap:et,lightMap:rt,bumpMap:ut,normalMap:at,displacementMap:mt,emissiveMap:ft,normalMapObjectSpace:at&&v.normalMapType===kf,normalMapTangentSpace:at&&v.normalMapType===_h,packedNormalMap:at&&v.normalMapType===_h&&Kv(v.normalMap.format),metalnessMap:_t,roughnessMap:Ct,anisotropy:Dt,anisotropyMap:zt,clearcoat:$,clearcoatMap:j,clearcoatNormalMap:G,clearcoatRoughnessMap:ot,diffuseRoughness:bt,diffuseRoughnessMap:wt,dispersion:Et,retroreflection:kt,iridescence:vt,iridescenceMap:xt,iridescenceThicknessMap:Rt,sheen:re,sheenColorMap:Tt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:St,specularIntensityMap:Ot,transmission:Gt,transmissionMap:nt,thicknessMap:pt,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:Lt,alphaHash:Bt,combine:v.combine,mapUv:K&&m(v.map.channel),aoMapUv:et&&m(v.aoMap.channel),lightMapUv:rt&&m(v.lightMap.channel),bumpMapUv:ut&&m(v.bumpMap.channel),normalMapUv:at&&m(v.normalMap.channel),displacementMapUv:mt&&m(v.displacementMap.channel),emissiveMapUv:ft&&m(v.emissiveMap.channel),metalnessMapUv:_t&&m(v.metalnessMap.channel),roughnessMapUv:Ct&&m(v.roughnessMap.channel),anisotropyMapUv:zt&&m(v.anisotropyMap.channel),clearcoatMapUv:j&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&m(v.sheenRoughnessMap.channel),specularMapUv:gt&&m(v.specularMap.channel),specularColorMapUv:St&&m(v.specularColorMap.channel),specularIntensityMapUv:Ot&&m(v.specularIntensityMap.channel),transmissionMapUv:nt&&m(v.transmissionMap.channel),thicknessMapUv:pt&&m(v.thicknessMap.channel),alphaMapUv:At&&m(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||Dt),vertexNormals:!!Z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(K||At),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||Z.attributes.normal===void 0&&at===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:I,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:U,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:K&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===Le,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function M(v){let P=[];if(v.shaderID?P.push(v.shaderID):(P.push(v.customVertexShaderID),P.push(v.customFragmentShaderID)),v.defines!==void 0)for(let k in v.defines)P.push(k),P.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(x(P,v),p(P,v)),P.push(v.customProgramCacheKey),P.join()}function x(v,P){v.push(P.precision),v.push(P.outputColorSpace),v.push(P.envMapMode),v.push(P.envMapPMREM),v.push(P.envMapMaxLod),v.push(P.envMapSize),v.push(P.mapUv),v.push(P.alphaMapUv),v.push(P.lightMapUv),v.push(P.aoMapUv),v.push(P.bumpMapUv),v.push(P.normalMapUv),v.push(P.displacementMapUv),v.push(P.emissiveMapUv),v.push(P.metalnessMapUv),v.push(P.roughnessMapUv),v.push(P.anisotropyMapUv),v.push(P.clearcoatMapUv),v.push(P.clearcoatNormalMapUv),v.push(P.clearcoatRoughnessMapUv),v.push(P.diffuseRoughnessMapUv),v.push(P.iridescenceMapUv),v.push(P.iridescenceThicknessMapUv),v.push(P.sheenColorMapUv),v.push(P.sheenRoughnessMapUv),v.push(P.specularMapUv),v.push(P.specularColorMapUv),v.push(P.specularIntensityMapUv),v.push(P.transmissionMapUv),v.push(P.thicknessMapUv),v.push(P.combine),v.push(P.fogExp2),v.push(P.sizeAttenuation),v.push(P.morphTargetsCount),v.push(P.numSunLights),v.push(P.numDirLights),v.push(P.numPointLights),v.push(P.numSpotLights),v.push(P.numSpotLightMaps),v.push(P.numHemiLights),v.push(P.numRectAreaLights),v.push(P.numSunLightShadows),v.push(P.numDirLightShadows),v.push(P.numPointLightShadows),v.push(P.numSpotLightShadows),v.push(P.numSpotLightShadowsWithMaps),v.push(P.numLightProbeGrids),v.push(P.shadowMapType),v.push(P.toneMapping),v.push(P.numClippingPlanes),v.push(P.numClipIntersection),v.push(P.depthPacking)}function p(v,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.diffuseRoughness&&a.enable(25),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let P=h[v.type],k;if(P){let O=gi[P];k=$f.clone(O.uniforms)}else k=v.uniforms;return k}function D(v,P){let k=u.get(P);return k!==void 0?++k.usedTimes:(k=new jv(i,P,v,s),o.push(k),u.set(P,k)),k}function T(v){if(--v.usedTimes===0){let P=o.indexOf(v);o[P]=o[o.length-1],o.pop(),u.delete(v.cacheKey),v.destroy()}}function C(v){l.remove(v)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:w,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:o,dispose:A}}function $v(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function l(h,m,g,M,x,p){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:m,material:g,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:x,group:p},i[t]=w):(w.id=h.id,w.object=h,w.geometry=m,w.material=g,w.materialVariant=a(h),w.groupOrder=M,w.renderOrder=h.renderOrder,w.z=x,w.group=p),t++,w}function c(h,m,g,M,x,p,w){w.reversedDepth===!0&&(x=-x);let D=l(h,m,g,M,x,p);g.transmission>0?n.push(D):g.transparent===!0?s.push(D):e.push(D)}function o(h,m,g,M,x,p){let w=l(h,m,g,M,x,p);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,m){e.length>1&&e.sort(h||ty),n.length>1&&n.sort(m||yd),s.length>1&&s.sort(m||yd)}function d(){for(let h=t,m=i.length;h<m;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:d,sort:u}}function ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _d,i.set(n,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ie};break;case"SpotLight":e={position:new st,direction:new st,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sy=0;function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ay(i){let t=new ny,e=iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new pe,a=new pe;function l(o){let u=0,d=0,h=0,m=0,g=0,M=0,x=0,p=0,w=0,D=0,T=0,C=0,A=0,v=0,P=0,k=0;o.sort(ry);for(let W=0,Y=o.length;W<Y;W++){let Q=o[W],Z=Q.color,f=Q.intensity,_=Q.distance,S=null;if(Q.shadow&&Q.shadow.map&&(Q.shadow.map.texture.format===Zi?S=Q.shadow.map.texture:S=Q.shadow.map.depthTexture||Q.shadow.map.texture),Q.isAmbientLight)u+=Z.r*f,d+=Z.g*f,h+=Z.b*f;else if(Q.isSunLight){let E=t.get(Q);if(E.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let B=Q.shadow,z=e.get(Q);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=S;let H=B.getViewportCount();for(let U=0;U<H;U++)n.sunShadowMatrix[M+U]=B.getMatrix(U),n.sunShadowCascade[M+U]=B._cascadeData[U];M+=H,g++}n.sun[m]=E,m++}else if(Q.isDirectionalLight){let E=t.get(Q);if(E.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let B=Q.shadow,z=e.get(Q);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[x]=z,n.directionalShadowMap[x]=S,n.directionalShadowMatrix[x]=Q.shadow.matrix,C++}n.directional[x]=E,x++}else if(Q.isSpotLight){let E=t.get(Q);E.position.setFromMatrixPosition(Q.matrixWorld),E.color.copy(Z).multiplyScalar(f),E.distance=_,E.coneCos=Math.cos(Q.angle),E.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),E.decay=Q.decay,n.spot[w]=E;let B=Q.shadow;if(Q.map&&(n.spotLightMap[P]=Q.map,P++,B.updateMatrices(Q),Q.castShadow&&k++),n.spotLightMatrix[w]=B.matrix,Q.castShadow){let z=e.get(Q);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[w]=z,n.spotShadowMap[w]=S,v++}w++}else if(Q.isRectAreaLight){let E=t.get(Q);E.color.copy(Z).multiplyScalar(f),E.halfWidth.set(Q.width*.5,0,0),E.halfHeight.set(0,Q.height*.5,0),n.rectArea[D]=E,D++}else if(Q.isPointLight){let E=t.get(Q);if(E.color.copy(Q.color).multiplyScalar(Q.intensity),E.distance=Q.distance,E.decay=Q.decay,Q.castShadow){let B=Q.shadow,z=e.get(Q);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=S,n.pointShadowMatrix[p]=Q.shadow.matrix,A++}n.point[p]=E,p++}else if(Q.isHemisphereLight){let E=t.get(Q);E.skyColor.copy(Q.color).multiplyScalar(f),E.groundColor.copy(Q.groundColor).multiplyScalar(f),n.hemi[T]=E,T++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let O=n.hash;(O.sunLength!==m||O.directionalLength!==x||O.pointLength!==p||O.spotLength!==w||O.rectAreaLength!==D||O.hemiLength!==T||O.numSunShadows!==g||O.numDirectionalShadows!==C||O.numPointShadows!==A||O.numSpotShadows!==v||O.numSpotMaps!==P)&&(n.sun.length=m,n.directional.length=x,n.spot.length=w,n.rectArea.length=D,n.point.length=p,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+P-k,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=k,O.sunLength=m,O.directionalLength=x,O.pointLength=p,O.spotLength=w,O.rectAreaLength=D,O.hemiLength=T,O.numSunShadows=g,O.numDirectionalShadows=C,O.numPointShadows=A,O.numSpotShadows=v,O.numSpotMaps=P,n.version=sy++)}function c(o,u){let d=0,h=0,m=0,g=0,M=0,x=0,p=u.matrixWorldInverse;for(let w=0,D=o.length;w<D;w++){let T=o[w];if(T.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),h++}else if(T.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),m++}else if(T.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),x++}}}return{setup:l,setupView:c,state:n}}function Md(i){let t=new ay(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function c(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function o(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function oy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Md(i),t.set(s,[l])):r>=a.length?(l=new Md(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,hy=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],uy=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],wd=new pe,ua=new st,Uh=new st;function fy(i,t,e){let n=new vs,s=new ae,r=new ae,a=new $t,l=new To,c=new Eo,o={},u=e.maxTextureSize,d={[Ji]:Le,[Le]:Ji,[xe]:xe},h=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new be(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let p=this.type;this.render=function(A,v,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===wf&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let k=i.getRenderTarget(),O=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ys),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Q=p!==this.type;Q&&v.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(f=>f.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,f=A.length;Z<f;Z++){let _=A[Z],S=_.shadow;if(S===void 0){Kt("WebGLShadowMap:",_,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);let E=S.getFrameExtents();s.multiply(E),r.copy(S.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/E.x),s.x=r.x*E.x,S.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/E.y),s.y=r.y*E.y,S.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(S.camera._reversedDepth=B,S.map===null||Q===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===ur){if(_.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new hn(s.x,s.y,{format:Zi,type:$n,minFilter:cn,magFilter:cn,generateMipmaps:!1}),S.map.texture.name=_.name+".shadowMap",S.map.depthTexture=new Zn(s.x,s.y,kn),S.map.depthTexture.name=_.name+".shadowMapDepth",S.map.depthTexture.format=hi,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Te,S.map.depthTexture.magFilter=Te}else _.isPointLight?(S.map=new da(s.x),S.map.depthTexture=new qr(s.x,Cn)):(S.map=new hn(s.x,s.y),S.map.depthTexture=new Zn(s.x,s.y,Cn)),S.map.depthTexture.name=_.name+".shadowMap",S.map.depthTexture.format=hi,this.type===ta?(S.map.depthTexture.compareFunction=B?wh:Mh,S.map.depthTexture.minFilter=cn,S.map.depthTexture.magFilter=cn):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Te,S.map.depthTexture.magFilter=Te);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==s.x||S.map.height!==s.y)&&S.map.setSize(s.x,s.y);let z=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();_.isPointLight!==!0&&S.updateMatrices(_,P);let H=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:P.layers;for(let U=0;U<z;U++){let F=S.getCamera(U);if(_.isPointLight){let y=S.camera,b=S.matrix,L=_.distance||y.far;L!==y.far&&(y.far=L,y.updateProjectionMatrix()),ua.setFromMatrixPosition(_.matrixWorld),y.position.copy(ua),Uh.copy(y.position),Uh.add(hy[U]),y.up.copy(uy[U]),y.lookAt(Uh),y.updateMatrixWorld(),b.makeTranslation(-ua.x,-ua.y,-ua.z),wd.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),S._frustum.setFromProjectionMatrix(wd,y.coordinateSystem,y.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)i.setRenderTarget(S.map,U),i.clear();else{U===0&&(i.setRenderTarget(S.map),i.clear());let y=S.getViewport(U);a.set(r.x*y.x,r.y*y.y,r.x*y.z,r.y*y.w),Y.viewport(a)}n=S.getFrustum(U),T(v,P,F,_,H,this.type)}S.isPointLightShadow!==!0&&this.type===ur&&w(S,P),S.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(k,O,W)};function w(A,v){let P=t.update(M);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Zi,type:$n}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,P,h,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,P,m,M,null)}function D(A,v,P,k){let O=null,W=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)O=W;else if(O=P.isPointLight===!0?c:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Y=O.uuid,Q=v.uuid,Z=o[Y];Z===void 0&&(Z={},o[Y]=Z);let f=Z[Q];f===void 0&&(f=O.clone(),Z[Q]=f,v.addEventListener("dispose",C)),O=f}if(O.visible=v.visible,O.wireframe=v.wireframe,k===ur?O.side=v.shadowSide!==null?v.shadowSide:v.side:O.side=v.shadowSide!==null?v.shadowSide:d[v.side],O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,P.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let Y=i.properties.get(O);Y.light=P}return O}function T(A,v,P,k,O,W){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===ur)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let Z=t.update(A),f=A.material;if(Array.isArray(f)){let _=Z.groups;for(let S=0,E=_.length;S<E;S++){let B=_[S],z=f[B.materialIndex];if(z&&z.visible){let H=D(A,z,k,W);A.onBeforeShadow(i,A,v,P,Z,H,B),i.renderBufferDirect(P,null,Z,H,A,B),A.onAfterShadow(i,A,v,P,Z,H,B)}}}else if(f.visible){let _=D(A,f,k,W);A.onBeforeShadow(i,A,v,P,Z,_,null),i.renderBufferDirect(P,null,Z,_,A,null),A.onAfterShadow(i,A,v,P,Z,_,null)}}let Q=A.children;for(let Z=0,f=Q.length;Z<f;Z++)T(Q[Z],v,P,k,O,W)}function C(A){A.target.removeEventListener("dispose",C);for(let P in o){let k=o[P],O=A.target.uuid;O in k&&(k[O].dispose(),delete k[O])}}}function dy(i,t){function e(){let nt=!1,pt=new $t,Mt=null,At=new $t(0,0,0,0);return{setMask:function(Lt){Mt!==Lt&&!nt&&(i.colorMask(Lt,Lt,Lt,Lt),Mt=Lt)},setLocked:function(Lt){nt=Lt},setClear:function(Lt,Bt,jt,yt,te){te===!0&&(Lt*=yt,Bt*=yt,jt*=yt),pt.set(Lt,Bt,jt,yt),At.equals(pt)===!1&&(i.clearColor(Lt,Bt,jt,yt),At.copy(pt))},reset:function(){nt=!1,Mt=null,At.set(-1,0,0,0)}}}function n(){let nt=!1,pt=!1,Mt=null,At=null,Lt=null;return{setReversed:function(Bt){if(pt!==Bt){let jt=t.get("EXT_clip_control");Bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),pt=Bt;let yt=Lt;Lt=null,this.setClear(yt)}},getReversed:function(){return pt},setTest:function(Bt){Bt?I(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(Bt){Mt!==Bt&&!nt&&(i.depthMask(Bt),Mt=Bt)},setFunc:function(Bt){if(pt&&(Bt=Kf[Bt]),At!==Bt){switch(Bt){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case er:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Bt}},setLocked:function(Bt){nt=Bt},setClear:function(Bt){Lt!==Bt&&(Lt=Bt,pt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){nt=!1,Mt=null,At=null,Lt=null,pt=!1}}}function s(){let nt=!1,pt=null,Mt=null,At=null,Lt=null,Bt=null,jt=null,yt=null,te=null;return{setTest:function(Yt){nt||(Yt?I(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Yt){pt!==Yt&&!nt&&(i.stencilMask(Yt),pt=Yt)},setFunc:function(Yt,Nt,Vt){(Mt!==Yt||At!==Nt||Lt!==Vt)&&(i.stencilFunc(Yt,Nt,Vt),Mt=Yt,At=Nt,Lt=Vt)},setOp:function(Yt,Nt,Vt){(Bt!==Yt||jt!==Nt||yt!==Vt)&&(i.stencilOp(Yt,Nt,Vt),Bt=Yt,jt=Nt,yt=Vt)},setLocked:function(Yt){nt=Yt},setClear:function(Yt){te!==Yt&&(i.clearStencil(Yt),te=Yt)},reset:function(){nt=!1,pt=null,Mt=null,At=null,Lt=null,Bt=null,jt=null,yt=null,te=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],M=null,x=!1,p=null,w=null,D=null,T=null,C=null,A=null,v=null,P=new ie(0,0,0),k=0,O=!1,W=null,Y=null,Q=null,Z=null,f=null,_=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,E=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(B)[1]),S=E>=1):B.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),S=E>=2);let z=null,H={},U=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),y=new $t().fromArray(U),b=new $t().fromArray(F);function L(nt,pt,Mt,At){let Lt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(nt,Bt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Mt;jt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(pt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Bt}let R={};R[i.TEXTURE_2D]=L(i.TEXTURE_2D,i.TEXTURE_2D,1),R[i.TEXTURE_CUBE_MAP]=L(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[i.TEXTURE_2D_ARRAY]=L(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),R[i.TEXTURE_3D]=L(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),I(i.DEPTH_TEST),a.setFunc(tr),at(!1),mt(Kc),I(i.CULL_FACE),rt(ys);function I(nt){u[nt]!==!0&&(i.enable(nt),u[nt]=!0)}function N(nt){u[nt]!==!1&&(i.disable(nt),u[nt]=!1)}function q(nt,pt){return nt===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===pt&&h[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),h[i.DRAW_FRAMEBUFFER]=pt,h[i.READ_FRAMEBUFFER]=pt,!0):h[nt]===pt?!1:(i.bindFramebuffer(nt,pt),h[nt]=pt,!0)}function K(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),h[nt]||null}function V(nt,pt){let Mt=g,At=!1;if(nt){Mt=m.get(pt),Mt===void 0&&(Mt=[],m.set(pt,Mt));let Lt=nt.textures;if(Mt.length!==Lt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,jt=Lt.length;Bt<jt;Bt++)Mt[Bt]=i.COLOR_ATTACHMENT0+Bt;Mt.length=Lt.length,At=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,At=!0);At&&i.drawBuffers(Mt)}function tt(nt){return M!==nt?(i.useProgram(nt),M=nt,!0):!1}let J={[_s]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};J[Sf]=i.MIN,J[Tf]=i.MAX;let et={[Ho]:i.ZERO,[Go]:i.ONE,[Ef]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Vo]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Xo]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(nt,pt,Mt,At,Lt,Bt,jt,yt,te,Yt){if(nt===ys){x===!0&&(N(i.BLEND),x=!1);return}if(x===!1&&(I(i.BLEND),x=!0),nt!==ko){if(nt!==p||Yt!==O){if((w!==_s||C!==_s)&&(i.blendEquation(i.FUNC_ADD),w=_s,C=_s),Yt)switch(nt){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",nt);break}else switch(nt){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",nt);break}D=null,T=null,A=null,v=null,P.set(0,0,0),k=0,p=nt,O=Yt}return}Lt=Lt||pt,Bt=Bt||Mt,jt=jt||At,(pt!==w||Lt!==C)&&(i.blendEquationSeparate(J[pt],J[Lt]),w=pt,C=Lt),(Mt!==D||At!==T||Bt!==A||jt!==v)&&(i.blendFuncSeparate(et[Mt],et[At],et[Bt],et[jt]),D=Mt,T=At,A=Bt,v=jt),(yt.equals(P)===!1||te!==k)&&(i.blendColor(yt.r,yt.g,yt.b,te),P.copy(yt),k=te),p=nt,O=!1}function ut(nt,pt){nt.side===xe?N(i.CULL_FACE):I(i.CULL_FACE);let Mt=nt.side===Le;pt&&(Mt=!Mt),at(Mt),nt.blending===fr&&nt.transparent===!1?rt(ys):rt(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),a.setFunc(nt.depthFunc),a.setTest(nt.depthTest),a.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let At=nt.stencilWrite;l.setTest(At),At&&(l.setMask(nt.stencilWriteMask),l.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),l.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),_t(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(nt){W!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),W=nt)}function mt(nt){nt!==_f?(I(i.CULL_FACE),nt!==Y&&(nt===Kc?i.cullFace(i.BACK):nt===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),Y=nt}function ft(nt){nt!==Q&&(S&&i.lineWidth(nt),Q=nt)}function _t(nt,pt,Mt){nt?(I(i.POLYGON_OFFSET_FILL),(Z!==pt||f!==Mt)&&(Z=pt,f=Mt,a.getReversed()&&(pt=-pt,Mt=-Mt),i.polygonOffset(pt,Mt))):N(i.POLYGON_OFFSET_FILL)}function Ct(nt){nt?I(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function Dt(nt){nt===void 0&&(nt=i.TEXTURE0+_-1),z!==nt&&(i.activeTexture(nt),z=nt)}function $(nt,pt,Mt){Mt===void 0&&(z===null?Mt=i.TEXTURE0+_-1:Mt=z);let At=H[Mt];At===void 0&&(At={type:void 0,texture:void 0},H[Mt]=At),(At.type!==nt||At.texture!==pt)&&(z!==Mt&&(i.activeTexture(Mt),z=Mt),i.bindTexture(nt,pt||R[nt]),At.type=nt,At.texture=pt)}function bt(){let nt=H[z];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function vt(){try{i.texSubImage2D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function re(){try{i.texSubImage3D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function j(){try{i.texStorage2D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function G(){try{i.texStorage3D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function ot(){try{i.texImage2D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function wt(){try{i.texImage3D(...arguments)}catch(nt){Jt("WebGLState:",nt)}}function xt(nt){return d[nt]!==void 0?d[nt]:i.getParameter(nt)}function Rt(nt,pt){d[nt]!==pt&&(i.pixelStorei(nt,pt),d[nt]=pt)}function Tt(nt){y.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),y.copy(nt))}function dt(nt){b.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),b.copy(nt))}function gt(nt,pt){let Mt=o.get(pt);Mt===void 0&&(Mt=new WeakMap,o.set(pt,Mt));let At=Mt.get(nt);At===void 0&&(At=i.getUniformBlockIndex(pt,nt.name),i.uniformBlockBinding(pt,At,At),Mt.set(nt,At))}function St(nt,pt,Mt){let Lt=o.get(pt).get(nt);c[Lt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,Mt),c[Lt]=Mt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},z=null,H={},h={},c={},m=new WeakMap,g=[],M=null,x=!1,p=null,w=null,D=null,T=null,C=null,A=null,v=null,P=new ie(0,0,0),k=0,O=!1,W=null,Y=null,Q=null,Z=null,f=null,y.set(0,0,i.canvas.width,i.canvas.height),b.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:I,disable:N,bindFramebuffer:q,getBoundFramebuffer:K,drawBuffers:V,useProgram:tt,setBlending:rt,setMaterial:ut,setFlipSided:at,setCullFace:mt,setLineWidth:ft,setPolygonOffset:_t,setScissorTest:Ct,activeTexture:Dt,bindTexture:$,unbindTexture:bt,compressedTexImage2D:Et,compressedTexImage3D:kt,texImage2D:ot,texImage3D:wt,pixelStorei:Rt,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:St,texStorage2D:j,texStorage3D:G,texSubImage2D:vt,texSubImage3D:re,compressedTexSubImage2D:Gt,compressedTexSubImage3D:zt,scissor:Tt,viewport:dt,reset:Ot}}function py(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ae,u=new WeakMap,d=new Set,h,m=new WeakMap,g=new Set,M=new FinalizationRegistry(j=>g.delete(j)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(j,G){return x?new OffscreenCanvas(j,G):zr("canvas")}function w(j,G,ot){let wt=1,xt=zt(j);if((xt.width>ot||xt.height>ot)&&(wt=ot/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&j instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&j instanceof ImageBitmap||typeof VideoFrame<"u"&&j instanceof VideoFrame){let Rt=Math.floor(wt*xt.width),Tt=Math.floor(wt*xt.height);h===void 0&&(h=p(Rt,Tt));let dt=G?p(Rt,Tt):h;return dt.width=Rt,dt.height=Tt,dt.getContext("2d").drawImage(j,0,0,Rt,Tt),Kt("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Rt+"x"+Tt+")."),dt}else return"data"in j&&Kt("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),j;return j}function D(j){return j.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:j.generateMipmaps}function T(j){i.generateMipmap(j)}function C(j){return j.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:j.isWebGL3DRenderTarget?i.TEXTURE_3D:j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(j,G,ot,wt,xt,Rt=!1){if(j!==null){if(i[j]!==void 0)return i[j];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let Tt;wt&&(Tt=t.get("EXT_texture_norm16"),Tt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=G;if(G===i.RED&&(ot===i.FLOAT&&(dt=i.R32F),ot===i.HALF_FLOAT&&(dt=i.R16F),ot===i.UNSIGNED_BYTE&&(dt=i.R8),ot===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.R16_EXT),ot===i.SHORT&&Tt&&(dt=Tt.R16_SNORM_EXT)),G===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.R8UI),ot===i.UNSIGNED_SHORT&&(dt=i.R16UI),ot===i.UNSIGNED_INT&&(dt=i.R32UI),ot===i.BYTE&&(dt=i.R8I),ot===i.SHORT&&(dt=i.R16I),ot===i.INT&&(dt=i.R32I)),G===i.RG&&(ot===i.FLOAT&&(dt=i.RG32F),ot===i.HALF_FLOAT&&(dt=i.RG16F),ot===i.UNSIGNED_BYTE&&(dt=i.RG8),ot===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RG16_EXT),ot===i.SHORT&&Tt&&(dt=Tt.RG16_SNORM_EXT)),G===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RG16UI),ot===i.UNSIGNED_INT&&(dt=i.RG32UI),ot===i.BYTE&&(dt=i.RG8I),ot===i.SHORT&&(dt=i.RG16I),ot===i.INT&&(dt=i.RG32I)),G===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),ot===i.UNSIGNED_INT&&(dt=i.RGB32UI),ot===i.BYTE&&(dt=i.RGB8I),ot===i.SHORT&&(dt=i.RGB16I),ot===i.INT&&(dt=i.RGB32I)),G===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(dt=i.RGBA32UI),ot===i.BYTE&&(dt=i.RGBA8I),ot===i.SHORT&&(dt=i.RGBA16I),ot===i.INT&&(dt=i.RGBA32I)),G===i.RGB&&(ot===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RGB16_EXT),ot===i.SHORT&&Tt&&(dt=Tt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),G===i.RGBA){let gt=Rt?Ur:oe.getTransfer(xt);ot===i.FLOAT&&(dt=i.RGBA32F),ot===i.HALF_FLOAT&&(dt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(dt=gt===ge?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Tt&&(dt=Tt.RGBA16_EXT),ot===i.SHORT&&Tt&&(dt=Tt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(j,G){let ot;return j?G===null||G===Cn||G===Ms?ot=i.DEPTH24_STENCIL8:G===kn?ot=i.DEPTH32F_STENCIL8:G===dr&&(ot=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Cn||G===Ms?ot=i.DEPTH_COMPONENT24:G===kn?ot=i.DEPTH_COMPONENT32F:G===dr&&(ot=i.DEPTH_COMPONENT16),ot}function P(j,G){return D(j)===!0||j.isFramebufferTexture&&j.minFilter!==Te&&j.minFilter!==cn?Math.log2(Math.max(G.width,G.height))+1:j.mipmaps.length>0?j.mipmaps.length:j.isCompressedTexture&&Array.isArray(j.image)?G.mipmaps.length:1}function k(j){let G=new WeakRef(j);n.get(j).__ref=G,g.add(G),M.register(j,G,G)}function O(j){let G=n.get(j).__ref;G!==void 0&&(g.delete(G),M.unregister(G))}function W(j){Q(j.target)}function Y(j){Z(j.target)}function Q(j){j.removeEventListener("dispose",W),O(j),_(j),j.isVideoTexture&&u.delete(j),j.isHTMLTexture&&d.delete(j)}function Z(j){j.removeEventListener("dispose",Y),O(j),E(j)}function f(){for(let j of g){let G=j.deref();G!==void 0&&(G.isRenderTarget===!0?Z(G):Q(G))}g.clear(),d.clear()}function _(j){let G=n.get(j);if(G.__webglInit===void 0)return;let ot=j.source,wt=m.get(ot);if(wt){let xt=wt[G.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&S(j),Object.keys(wt).length===0&&m.delete(ot)}n.remove(j)}function S(j){let G=n.get(j);i.deleteTexture(G.__webglTexture);let ot=j.source,wt=m.get(ot);delete wt[G.__cacheKey],a.memory.textures--}function E(j){let G=n.get(j);G.__depthDisposeCallback&&G.__depthDisposeCallback();let ot=j.depthTexture;if(ot&&ot.renderTarget===j&&Q(ot),j.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(G.__webglFramebuffer[xt]))for(let Rt=0;Rt<G.__webglFramebuffer[xt].length;Rt++)i.deleteFramebuffer(G.__webglFramebuffer[xt][Rt]);else i.deleteFramebuffer(G.__webglFramebuffer[xt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[xt])}else{if(Array.isArray(G.__webglFramebuffer))for(let xt=0;xt<G.__webglFramebuffer.length;xt++)i.deleteFramebuffer(G.__webglFramebuffer[xt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let xt=0;xt<G.__webglColorRenderbuffer.length;xt++)G.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[xt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let wt=j.textures;for(let xt=0,Rt=wt.length;xt<Rt;xt++){let Tt=n.get(wt[xt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(wt[xt])}n.remove(j)}let B=0;function z(){B=0}function H(){return B}function U(j){B=j}function F(){let j=B;return j>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(j+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,j}function y(j){let G=[];return G.push(j.wrapS),G.push(j.wrapT),G.push(j.wrapR||0),G.push(j.magFilter),G.push(j.minFilter),G.push(j.anisotropy),G.push(j.internalFormat),G.push(j.format),G.push(j.type),G.push(j.generateMipmaps),G.push(j.mipmapsAutoUpdate),G.push(j.premultiplyAlpha),G.push(j.flipY),G.push(j.unpackAlignment),G.push(j.colorSpace),G.join()}function b(j,G){let ot=n.get(j);if(j.isVideoTexture&&re(j),j.isRenderTargetTexture===!1&&j.isExternalTexture!==!0&&j.version>0&&ot.__version!==j.version){let wt=j.image;if(wt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(ot,j,G);return}}else j.isExternalTexture&&(ot.__webglTexture=j.sourceTexture?j.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+G)}function L(j,G){let ot=n.get(j);if(j.isRenderTargetTexture===!1&&j.version>0&&ot.__version!==j.version){rt(ot,j,G);return}else j.isExternalTexture&&(ot.__webglTexture=j.sourceTexture?j.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+G)}function R(j,G){let ot=n.get(j);if(j.isRenderTargetTexture===!1&&j.version>0&&ot.__version!==j.version){rt(ot,j,G);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+G)}function I(j,G){let ot=n.get(j);if(j.version>0&&ot.__version!==j.version){ut(ot,j,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+G)}let N={[go]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},q={[Te]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Of]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},K={[Gf]:i.NEVER,[bh]:i.ALWAYS,[Vf]:i.LESS,[Mh]:i.LEQUAL,[Xf]:i.EQUAL,[wh]:i.GEQUAL,[Wf]:i.GREATER,[Yf]:i.NOTEQUAL};function V(j,G){let ot=G.magFilter,wt=G.minFilter;if(G.type===kn&&G.format!==hi&&G.format!==pi&&t.has("OES_texture_float_linear")===!1&&((ot!==Te||wt!==Te&&wt!==Wo)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=Te,wt=wt!==Te&&wt!==cn&&G.mipmaps.length>0?Wo:Te),i.texParameteri(j,i.TEXTURE_WRAP_S,N[G.wrapS]),i.texParameteri(j,i.TEXTURE_WRAP_T,N[G.wrapT]),(j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY)&&i.texParameteri(j,i.TEXTURE_WRAP_R,N[G.wrapR]),i.texParameteri(j,i.TEXTURE_MAG_FILTER,q[ot]),i.texParameteri(j,i.TEXTURE_MIN_FILTER,q[wt]),G.compareFunction&&(i.texParameteri(j,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(j,i.TEXTURE_COMPARE_FUNC,K[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Te||G.minFilter!==fh&&G.minFilter!==Ii||G.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(j,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function tt(j,G){let ot=!1;j.__webglInit===void 0&&(j.__webglInit=!0,G.addEventListener("dispose",W),k(G));let wt=G.source,xt=m.get(wt);xt===void 0&&(xt={},m.set(wt,xt));let Rt=y(G);if(Rt!==j.__cacheKey){xt[Rt]===void 0&&(xt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),xt[Rt].usedTimes++;let Tt=xt[j.__cacheKey];Tt!==void 0&&(xt[j.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(G)),j.__cacheKey=Rt,j.__webglTexture=xt[Rt].texture}return ot}function J(j,G,ot){return Math.floor(Math.floor(j/ot)/G)}function et(j,G,ot,wt){let Rt=j.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,ot,wt,G.data);else{Rt.sort((Ot,nt)=>Ot.start-nt.start);let Tt=0;for(let Ot=1;Ot<Rt.length;Ot++){let nt=Rt[Tt],pt=Rt[Ot],Mt=nt.start+nt.count,At=J(pt.start,G.width,4),Lt=J(nt.start,G.width,4);pt.start<=Mt+1&&At===Lt&&J(pt.start+pt.count-1,G.width,4)===At?nt.count=Math.max(nt.count,pt.start+pt.count-nt.start):(++Tt,Rt[Tt]=pt)}Rt.length=Tt+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,G.width);for(let Ot=0,nt=Rt.length;Ot<nt;Ot++){let pt=Rt[Ot],Mt=Math.floor(pt.start/4),At=Math.ceil(pt.count/4),Lt=Mt%G.width,Bt=Math.floor(Mt/G.width),jt=At,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Bt,jt,yt,ot,wt,G.data)}j.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function rt(j,G,ot){let wt=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=tt(j,G),Rt=G.source;e.bindTexture(wt,j.__webglTexture,i.TEXTURE0+ot);let Tt=n.get(Rt);if(Rt.version!==Tt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let yt=oe.getPrimaries(oe.workingColorSpace),te=G.colorSpace===ei?null:oe.getPrimaries(G.colorSpace),Yt=G.colorSpace===ei||yt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment);let gt=w(G.image,!1,s.maxTextureSize);gt=Gt(G,gt);let St=r.convert(G.format,G.colorSpace),Ot=r.convert(G.type),nt=A(G.internalFormat,St,Ot,G.normalized,G.colorSpace,G.isVideoTexture);V(wt,G);let pt,Mt=G.mipmaps,At=G.isVideoTexture!==!0,Lt=Tt.__version===void 0||xt===!0,Bt=Rt.dataReady,jt=P(G,gt);if(G.isDepthTexture)nt=v(G.format===pi,G.type),Lt&&(At?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,St,Ot,null));else if(G.isDataTexture)if(Mt.length>0){At&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,nt,Mt[0].width,Mt[0].height);for(let yt=0,te=Mt.length;yt<te;yt++)pt=Mt[yt],At?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,St,Ot,pt.data):e.texImage2D(i.TEXTURE_2D,yt,nt,pt.width,pt.height,0,St,Ot,pt.data);G.generateMipmaps=!1}else At?(Lt&&e.texStorage2D(i.TEXTURE_2D,jt,nt,gt.width,gt.height),Bt&&et(G,gt,St,Ot)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,St,Ot,gt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){At&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,nt,Mt[0].width,Mt[0].height,gt.depth);for(let yt=0,te=Mt.length;yt<te;yt++)if(pt=Mt[yt],G.format!==ti)if(St!==null)if(At){if(Bt)if(G.layerUpdates.size>0){let Yt=Ph(pt.width,pt.height,G.format,G.type);for(let Nt of G.layerUpdates){let Vt=pt.data.subarray(Nt*Yt/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Nt,pt.width,pt.height,1,St,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,gt.depth,St,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,nt,pt.width,pt.height,gt.depth,0,pt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,gt.depth,St,Ot,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,nt,pt.width,pt.height,gt.depth,0,St,Ot,pt.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{At&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,nt,Mt[0].width,Mt[0].height);for(let yt=0,te=Mt.length;yt<te;yt++)pt=Mt[yt],G.format!==ti?St!==null?At?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,St,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,nt,pt.width,pt.height,0,pt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,St,Ot,pt.data):e.texImage2D(i.TEXTURE_2D,yt,nt,pt.width,pt.height,0,St,Ot,pt.data)}else if(G.isDataArrayTexture)if(At){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,nt,gt.width,gt.height,gt.depth),Bt)if(G.layerUpdates.size>0){let yt=Ph(gt.width,gt.height,G.format,G.type);for(let te of G.layerUpdates){let Yt=gt.data.subarray(te*yt/gt.data.BYTES_PER_ELEMENT,(te+1)*yt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,gt.width,gt.height,1,St,Ot,Yt)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,St,Ot,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,St,Ot,gt.data);else if(G.isData3DTexture)At?(Lt&&e.texStorage3D(i.TEXTURE_3D,jt,nt,gt.width,gt.height,gt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,St,Ot,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,St,Ot,gt.data);else if(G.isFramebufferTexture){if(Lt)if(At)e.texStorage2D(i.TEXTURE_2D,jt,nt,gt.width,gt.height);else{let yt=gt.width,te=gt.height;for(let Yt=0;Yt<jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,nt,yt,te,0,St,Ot,null),yt>>=1,te>>=1}}else if(G.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==yt){yt.appendChild(gt),d.add(G),yt.onpaint=Vt=>{let ce=Vt.changedElements;for(let pn of d)ce.includes(pn.image)&&(pn.needsUpdate=!0)},yt.requestPaint();return}let te;try{te=yt.getElementImageDefaultSize(gt)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;yt.requestPaint();return}let Yt=Math.ceil(te.width),Nt=Math.ceil(te.height);if(Yt===0||Nt===0)return;(Lt||j.__width!==Yt||j.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),j.__width=Yt,j.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Yt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(At&&Lt){let yt=zt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,jt,nt,yt.width,yt.height)}for(let yt=0,te=Mt.length;yt<te;yt++)pt=Mt[yt],At?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,Ot,pt):e.texImage2D(i.TEXTURE_2D,yt,nt,St,Ot,pt);G.generateMipmaps=!1}else if(At){if(Lt){let yt=zt(gt);e.texStorage2D(i.TEXTURE_2D,jt,nt,yt.width,yt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ot,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,St,Ot,gt);D(G)&&G.mipmapsAutoUpdate===!0&&T(wt),Tt.__version=Rt.version,G.onUpdate&&G.onUpdate(G)}j.__version=G.version}function ut(j,G,ot){if(G.image.length!==6)return;let wt=tt(j,G),xt=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+ot);let Rt=n.get(xt);if(xt.version!==Rt.__version||wt===!0){e.activeTexture(i.TEXTURE0+ot);let Tt=oe.getPrimaries(oe.workingColorSpace),dt=G.colorSpace===ei?null:oe.getPrimaries(G.colorSpace),gt=G.colorSpace===ei||Tt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let St=G.isCompressedTexture||G.image[0].isCompressedTexture,Ot=G.image[0]&&G.image[0].isDataTexture,nt=[];for(let Nt=0;Nt<6;Nt++)!St&&!Ot?nt[Nt]=w(G.image[Nt],!0,s.maxCubemapSize):nt[Nt]=Ot?G.image[Nt].image:G.image[Nt],nt[Nt]=Gt(G,nt[Nt]);let pt=nt[0],Mt=r.convert(G.format,G.colorSpace),At=r.convert(G.type),Lt=A(G.internalFormat,Mt,At,G.normalized,G.colorSpace),Bt=G.isVideoTexture!==!0,jt=Rt.__version===void 0||wt===!0,yt=xt.dataReady,te=P(G,pt);V(i.TEXTURE_CUBE_MAP,G);let Yt;if(G.isDepthTexture){if(Lt=v(G.format===pi,G.type),jt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,pt.width,pt.height,0,Mt,At,null)}else if(St){Bt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Lt,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Yt=nt[Nt].mipmaps;for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];G.format!==ti?Mt!==null?Bt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,Mt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,Lt,ce.width,ce.height,0,ce.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,Mt,At,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,Lt,ce.width,ce.height,0,Mt,At,ce.data)}}}else{if(Yt=G.mipmaps,Bt&&jt){Yt.length>0&&te++;let Nt=zt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Lt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ot){Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,nt[Nt].width,nt[Nt].height,Mt,At,nt[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,nt[Nt].width,nt[Nt].height,0,Mt,At,nt[Nt].data);for(let Vt=0;Vt<Yt.length;Vt++){let pn=Yt[Vt].image[Nt].image;Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,pn.width,pn.height,Mt,At,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,Lt,pn.width,pn.height,0,Mt,At,pn.data)}}else{Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Mt,At,nt[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,Mt,At,nt[Nt]);for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,Mt,At,ce.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,Lt,Mt,At,ce.image[Nt])}}}D(G)&&G.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Rt.__version=xt.version,G.onUpdate&&G.onUpdate(G)}j.__version=G.version}function at(j,G,ot,wt,xt,Rt){let Tt=r.convert(ot.format,ot.colorSpace),dt=r.convert(ot.type),gt=A(ot.internalFormat,Tt,dt,ot.normalized,ot.colorSpace),St=n.get(G),Ot=n.get(ot);if(Ot.__renderTarget=G,!St.__hasExternalTextures){let nt=Math.max(1,G.width>>Rt),pt=Math.max(1,G.height>>Rt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Rt,gt,nt,pt,G.depth,0,Tt,dt,null):e.texImage2D(xt,Rt,gt,nt,pt,0,Tt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,j),vt(G)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,Ot.__webglTexture,0,kt(G)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,Ot.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(j,G,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,j),G.depthBuffer){let wt=G.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Rt=v(G.stencilBuffer,xt),Tt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(G)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(G),Rt,G.width,G.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(G),Rt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,j)}else{let wt=G.textures;for(let xt=0;xt<wt.length;xt++){let Rt=wt[xt],Tt=r.convert(Rt.format,Rt.colorSpace),dt=r.convert(Rt.type),gt=A(Rt.internalFormat,Tt,dt,Rt.normalized,Rt.colorSpace);vt(G)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(G),gt,G.width,G.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(G),gt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,gt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(j,G,ot){let wt=G.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,j),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(G.depthTexture);xt.__renderTarget=G;let Rt=wt?G.depthTexture.image[0]:G.depthTexture.image;(!xt.__webglTexture||Rt.width!==G.width||Rt.height!==G.height)&&(Rt.width=G.width,Rt.height=G.height,G.depthTexture.needsUpdate=!0),wt?I(G.depthTexture,0):b(G.depthTexture,0);let Tt=xt.__webglTexture,dt=kt(G),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,St=G.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(G.depthTexture.format===hi)vt(G)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,Tt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,Tt,0);else if(G.depthTexture.format===pi)vt(G)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,Tt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(j){let G=n.get(j),ot=j.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==j.depthTexture){let wt=j.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),wt){let xt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),G.__depthDisposeCallback=xt}G.__boundDepthTexture=wt}if(j.depthTexture&&!G.__autoAllocateDepthBuffer)if(ot)for(let wt=0;wt<6;wt++)ft(G.__webglFramebuffer[wt],j,wt);else j.texture.mipmaps.length>0?ft(G.__webglFramebuffer[0],j,0):ft(G.__webglFramebuffer,j,0);else if(ot){G.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[wt]),G.__webglDepthbuffer[wt]===void 0)G.__webglDepthbuffer[wt]=i.createRenderbuffer(),mt(G.__webglDepthbuffer[wt],j,!1);else{let xt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=G.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Rt)}}else if(j.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),mt(G.__webglDepthbuffer,j,!1);else{let xt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(j,G,ot){let wt=n.get(j);G!==void 0&&at(wt.__webglFramebuffer,j,j.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&_t(j)}function Dt(j){let G=j.texture,ot=n.get(j),wt=n.get(G);j.addEventListener("dispose",Y),k(j);let xt=j.textures,Rt=j.isWebGLCubeRenderTarget===!0,Tt=xt.length>1;if(Tt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=G.version,a.memory.textures++),Rt){ot.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(G.mipmaps.length>0){ot.__webglFramebuffer[dt]=[];for(let gt=0;gt<G.mipmaps.length;gt++)ot.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else ot.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(G.mipmaps.length>0){ot.__webglFramebuffer=[];for(let dt=0;dt<G.mipmaps.length;dt++)ot.__webglFramebuffer[dt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let dt=0,gt=xt.length;dt<gt;dt++){let St=n.get(xt[dt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(j.samples>0&&vt(j)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let gt=xt[dt];ot.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt]);let St=r.convert(gt.format,gt.colorSpace),Ot=r.convert(gt.type),nt=A(gt.internalFormat,St,Ot,gt.normalized,gt.colorSpace,j.isXRRenderTarget===!0),pt=kt(j);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),j.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(ot.__webglDepthRenderbuffer,j,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),V(i.TEXTURE_CUBE_MAP,G);for(let dt=0;dt<6;dt++)if(G.mipmaps.length>0)for(let gt=0;gt<G.mipmaps.length;gt++)at(ot.__webglFramebuffer[dt][gt],j,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else at(ot.__webglFramebuffer[dt],j,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);D(G)?T(i.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let dt=0,gt=xt.length;dt<gt;dt++){let St=xt[dt],Ot=n.get(St),nt=i.TEXTURE_2D;(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(nt=j.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Ot.__webglTexture),V(nt,St),at(ot.__webglFramebuffer,j,St,i.COLOR_ATTACHMENT0+dt,nt,0),D(St)&&T(nt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(dt=j.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),V(dt,G),G.mipmaps.length>0)for(let gt=0;gt<G.mipmaps.length;gt++)at(ot.__webglFramebuffer[gt],j,G,i.COLOR_ATTACHMENT0,dt,gt);else at(ot.__webglFramebuffer,j,G,i.COLOR_ATTACHMENT0,dt,0);D(G)?T(dt):G.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}j.depthBuffer&&_t(j)}function $(j){let G=j.textures;for(let ot=0,wt=G.length;ot<wt;ot++){let xt=G[ot];if(D(xt)&&xt.mipmapsAutoUpdate===!0){let Rt=C(j),Tt=n.get(xt).__webglTexture;e.bindTexture(Rt,Tt),T(Rt),e.unbindTexture()}}}let bt=[];function Et(j){if(j.samples>0){if(vt(j)===!1){let G=j.textures,ot=j.width,wt=j.height,xt=i.COLOR_BUFFER_BIT,Rt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(j),dt=G.length>1;if(dt)for(let St=0;St<G.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),j.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<G.length;St++){if(j.resolveDepthBuffer&&(j.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),j.stencilBuffer&&j.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Ot=n.get(G[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,ot,wt,0,0,ot,wt,xt,i.NEAREST),c===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+St),j.depthBuffer&&j.storeMultisampledDepthBuffer===!1&&bt.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<G.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Ot=n.get(G[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.storeMultisampledDepthBuffer===!1&&c){let G=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function kt(j){return Math.min(s.maxSamples,j.samples)}function vt(j){let G=n.get(j);return j.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function re(j){let G=a.render.frame;u.get(j)!==G&&(u.set(j,G),j.update())}function Gt(j,G){let ot=j.colorSpace,wt=j.format,xt=j.type;return j.isCompressedTexture===!0||j.isVideoTexture===!0||ot!==Xi&&ot!==ei&&(oe.getTransfer(ot)===ge?(wt!==ti||xt!==Rn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",ot)),G}function zt(j){return typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement?(o.width=j.naturalWidth||j.width,o.height=j.naturalHeight||j.height):typeof VideoFrame<"u"&&j instanceof VideoFrame?(o.width=j.displayWidth,o.height=j.displayHeight):(o.width=j.width,o.height=j.height),o}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.getTextureUnits=H,this.setTextureUnits=U,this.setTexture2D=b,this.setTexture2DArray=L,this.setTexture3D=R,this.setTextureCube=I,this.rebindTextures=Ct,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=at,this.useMultisampledRTT=vt,this.dispose=f}function my(i,t){function e(n,s=ei){let r,a=oe.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===ti)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===$o||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===oa||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===bl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===Tl||n===la||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,u=null,d=null,h=null,m=null,g=null,M=typeof XRWebGLBinding<"u",x=new Wh,p={},w=e.getContextAttributes(),D=null,T=null,C=[],A=[],v=new ae,P=null,k=null,O=new ln;O.viewport=new $t;let W=new ln;W.viewport=new $t;let Y=[O,W],Q=new Oo,Z=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let b=C[y];return b===void 0&&(b=new sr,C[y]=b),b.getTargetRaySpace()},this.getControllerGrip=function(y){let b=C[y];return b===void 0&&(b=new sr,C[y]=b),b.getGripSpace()},this.getHand=function(y){let b=C[y];return b===void 0&&(b=new sr,C[y]=b),b.getHandSpace()};function _(y){let b=A.indexOf(y.inputSource);if(b===-1)return;let L=C[b];L!==void 0&&(L.update(y.inputSource,y.frame,o||a),L.dispatchEvent({type:y.type,data:y.inputSource}))}function S(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",E);for(let y=0;y<C.length;y++){let b=A[y];b!==null&&(A[y]=null,C[y].disconnect(b))}Z=null,f=null,x.reset();for(let y in p)delete p[y];if(t.setRenderTarget(D),m=null,h=null,d=null,s=null,T=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(v.width,v.height,!1),k!==null){let y=k.camera;y.fov=k.fov,y.zoom=k.zoom,y.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){r=y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){l=y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(y){o=y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(y){if(s=y,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",S),s.addEventListener("inputsourceschange",E),w.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let L=null,R=null,I=null;w.depth&&(I=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,L=w.stencil?pi:hi,R=w.stencil?Ms:Cn);let N={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(N),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new hn(h.textureWidth,h.textureHeight,{format:ti,type:Rn,depthTexture:new Zn(h.textureWidth,h.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let L={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,L),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new hn(m.framebufferWidth,m.framebufferHeight,{format:ti,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function E(y){for(let b=0;b<y.removed.length;b++){let L=y.removed[b],R=A.indexOf(L);R>=0&&(A[R]=null,C[R].disconnect(L))}for(let b=0;b<y.added.length;b++){let L=y.added[b],R=A.indexOf(L);if(R===-1){for(let N=0;N<C.length;N++)if(N>=A.length){A.push(L),R=N;break}else if(A[N]===null){A[N]=L,R=N;break}if(R===-1)break}let I=C[R];I&&I.connect(L)}}function B(y,b){b===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(b.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(s===null)return;let b=y.near,L=y.far;x.texture!==null&&(x.depthNear>0&&(b=x.depthNear),x.depthFar>0&&(L=x.depthFar)),Q.near=W.near=O.near=b,Q.far=W.far=O.far=L,(Z!==Q.near||f!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),Z=Q.near,f=Q.far),Q.layers.mask=y.layers.mask|6,O.layers.mask=Q.layers.mask&-5,W.layers.mask=Q.layers.mask&-3;let R=y.parent,I=Q.cameras;B(Q,R);for(let N=0;N<I.length;N++)B(I[N],R);Q.projectionMatrix.copy(O.projectionMatrix),Q.projectionMatrixInverse.copy(O.projectionMatrixInverse),k===null&&y.isPerspectiveCamera&&(k={camera:y,fov:y.fov,zoom:y.zoom}),z(y,Q,R)};function z(y,b,L){L===null?y.matrix.copy(b.matrixWorld):(y.matrix.copy(L.matrixWorld),y.matrix.invert(),y.matrix.multiply(b.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(b.projectionMatrix),y.projectionMatrixInverse.copy(b.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=yo*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(y){c=y,h!==null&&(h.fixedFoveation=y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(y){return p[y]};let H=null;function U(y,b){if(u=b.getViewerPose(o||a),g=b,u!==null){let L=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let R=!1;L.length!==Q.cameras.length&&(Q.cameras.length=0,R=!0);for(let K=0;K<L.length;K++){let V=L[K],tt=null;if(m!==null)tt=m.getViewport(V);else{let et=d.getViewSubImage(h,V);tt=et.viewport,K===0&&(t.setRenderTargetTextures(T,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(T))}let J=Y[K];J===void 0&&(J=new ln,J.layers.enable(K),J.viewport=new $t,Y[K]=J),J.matrix.fromArray(V.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(V.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),K===0&&(Q.matrix.copy(J.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),R===!0&&Q.cameras.push(J)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let K=d.getDepthInformation(L[0]);K&&K.isValid&&K.texture&&x.init(K,s.renderState)}if(I&&I.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let K=0;K<L.length;K++){let V=L[K].camera;if(V){let tt=p[V];tt||(tt=new Qr,p[V]=tt);let J=d.getCameraImage(V);tt.sourceTexture=J}}}}for(let L=0;L<C.length;L++){let R=A[L],I=C[L];R!==null&&I!==void 0&&I.update(R,b,o||a)}H&&H(y,b),b.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:b}),g=null}let F=new bd;F.setAnimationLoop(U),this.setAnimationLoop=function(y){H=y},this.dispose=function(){}}},vy=new pe,Dd=new Zt;Dd.set(-1,0,0,0,1,0,0,0,1);function yy(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Eh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,w,D,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),h(x,p),p.isMeshPhysicalMaterial&&m(x,p,T)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),M(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&l(x,p)):p.isPointsMaterial?c(x,p,w,D):p.isSpriteMaterial?o(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Le&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Le&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let w=t.get(p),D=w.envMap,T=w.envMapRotation;D&&(x.envMap.value=D,x.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(T)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Dd),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function l(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,w,D){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*w,x.scale.value=D*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,w){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function M(x,p){let w=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _y(i,t,e,n){let s={},r={};function a(w,D){let T=D.program;n.uniformBlockBinding(w,T,s[w.id])}function l(w,D){let T=s[w.id];T===void 0&&(g(w),T=c(w),s[w.id]=T,w.addEventListener("dispose",x));let C=D.program;n.updateUBOMapping(w,C);let A=t.render.frame;r[w.id]!==A&&(o(w),r[w.id]=A)}function c(w){let D=i.createBuffer(),T=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function o(w){let D=s[w.id],T=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let A=0,v=T.length;A<v;A++){let P=T[A];if(Array.isArray(P))for(let k=0,O=P.length;k<O;k++)u(P[k],A,k,C);else u(P,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,D,T,C){if(h(w,D,T,C)===!0){let A=w.__offset,v=w.value;if(Array.isArray(v)){let P=0;for(let k=0;k<v.length;k++){let O=v[k],W=M(O,!0);d(O,w.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,w.__data)}}function d(w,D,T){typeof w=="number"||typeof w=="boolean"?D[T]=w:w.isMatrix3?(D[T]=w.elements[0],D[T+1]=w.elements[1],D[T+2]=w.elements[2],D[T+3]=0,D[T+4]=w.elements[3],D[T+5]=w.elements[4],D[T+6]=w.elements[5],D[T+7]=0,D[T+8]=w.elements[6],D[T+9]=w.elements[7],D[T+10]=w.elements[8],D[T+11]=0):ArrayBuffer.isView(w)?D.set(w.subarray(0,D.length-T),T):w.toArray(D,T)}function h(w,D,T,C){let A=w.value,v=D+"_"+T;if(Array.isArray(A)){C[v]===void 0&&(C[v]=[]);let P=C[v],k=!1;for(let O=0;O<A.length;O++)m(A[O],P,O)===!0&&(k=!0);return k}return m(A,C,v)}function m(w,D,T){if(D[T]===void 0)return typeof w=="number"||typeof w=="boolean"?D[T]=w:ArrayBuffer.isView(w)?D[T]=w.slice():D[T]=w.clone(),!0;{let C=D[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return D[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function g(w){let D=w.uniforms,T=0,C=16;for(let v=0,P=D.length;v<P;v++){let k=Array.isArray(D[v])?D[v]:[D[v]];for(let O=0,W=k.length;O<W;O++){let Y=k[O],Q=Array.isArray(Y.value)?Y.value:[Y.value],Z=Array.isArray(D[v])||Array.isArray(Y.value),f=T;for(let S=0,E=Q.length;S<E;S++){let B=Q[S],z=M(B,Z),H=T%C,U=H%z.boundary,F=H+U;T+=U,F!==0&&C-F<z.storage&&(T+=C-F),S===0&&(f=T),T+=z.storage}let _=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new _((T-f)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=f}}let A=T%C;return A>0&&(T+=C-A),w.__size=T,w.__cache={},this}function M(w,D){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=16,T.storage=48):w.isMatrix4?(T.boundary=16,T.storage=64):w.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",w),D===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(w){let D=w.target;D.removeEventListener("dispose",x),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:p}}var My=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function wy(){return mi===null&&(mi=new ar(My,16,16,Zi,$n),mi.name="DFG_LUT",mi.minFilter=cn,mi.magFilter=cn,mi.wrapS=li,mi.wrapT=li,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Bl=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Rn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=m,x=new Set([Ko,Jo,jo]),p=new Set([Rn,Cn,dr,Ms,qo,Qo]),w=new Uint32Array(4),D=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,v=[],P=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,W=!1,Y=null,Q=null,Z=null,f=null;this._outputColorSpace=ke;let _=0,S=0,E=null,B=-1,z=null,H=new $t,U=new $t,F=null,y=new ie(0),b=0,L=e.width,R=e.height,I=1,N=null,q=null,K=new $t(0,0,L,R),V=new $t(0,0,L,R),tt=!1,J=new vs,et=new Ao,rt=!1,ut=!1,at=new pe,mt=new st,ft=new $t,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Dt(){return E===null?I:1}let $=n;function bt(X,it){return e.getContext(X,it)}let Et,kt,vt,re,Gt,zt,j,G,ot,wt,xt,Rt,Tt,dt,gt,St,Ot,nt,pt,Mt,At,Lt,Bt;try{let X={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),$===null){let it="webgl2";if($=bt(it,X),$===null)throw bt(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(X){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Jt("WebGLRenderer: "+X.message),X}function jt(){Et=new Dx($),Et.init(),At=new my($,Et),kt=new wx($,Et,t,At),vt=new dy($,Et),kt.reversedDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),Q=$.createFramebuffer(),Z=$.createFramebuffer(),f=$.createFramebuffer(),re=new Fx($),Gt=new $v,zt=new py($,Et,vt,Gt,kt,At,re),j=new Lx(O),G=new Nm($),Lt=new _x($,G),ot=new Bx($,G,re,Lt),wt=new Ox($,ot,G,Lt,re),nt=new Ux($,kt,zt),gt=new bx(Gt),xt=new Zv(O,j,Et,kt,Lt,gt),Rt=new yy(O,Gt),Tt=new ey,dt=new oy(Et),Ot=new yx(O,j,vt,wt,g,c),St=new fy(O,wt,kt),Bt=new _y($,re,kt,vt),pt=new Mx($,Et,re),Mt=new Nx($,Et,re),re.programs=xt.programs,O.capabilities=kt,O.extensions=Et,O.properties=Gt,O.renderLists=Tt,O.shadowMap=St,O.state=vt,O.info=re}M!==Rn&&(k=new kx(M,e.width,e.height,l,s,r));let yt=new Yh(O,$);this.xr=yt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let X=Et.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=Et.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(X){X===void 0||X===I||(I=X,this.setSize(L,R,!1))},this.getSize=function(X){return X.set(L,R)},this.setSize=function(X,it,ht=!0){if(yt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}L=X,R=it,e.width=Math.floor(X*I),e.height=Math.floor(it*I),ht===!0&&(e.style.width=X+"px",e.style.height=it+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.getDrawingBufferSize=function(X){return X.set(L*I,R*I).floor()},this.setDrawingBufferSize=function(X,it,ht){L=X,R=it,I=ht,e.width=Math.floor(X*ht),e.height=Math.floor(it*ht),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.setEffects=function(X){if(M===Rn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(X){for(let it=0;it<X.length;it++)if(X[it].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(X||[])},this.getCurrentViewport=function(X){return X.copy(H)},this.getViewport=function(X){return X.copy(K)},this.setViewport=function(X,it,ht,lt){X.isVector4?K.set(X.x,X.y,X.z,X.w):K.set(X,it,ht,lt),vt.viewport(H.copy(K).multiplyScalar(Dt()).round())},this.getScissor=function(X){return X.copy(V)},this.setScissor=function(X,it,ht,lt){X.isVector4?V.set(X.x,X.y,X.z,X.w):V.set(X,it,ht,lt),vt.scissor(U.copy(V).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(X){vt.setScissorTest(tt=X)},this.setOpaqueSort=function(X){N=X},this.setTransparentSort=function(X){q=X},this.getClearColor=function(X){return X.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(X=!0,it=!0,ht=!0){let lt=0;if(X){let ct=!1;if(E!==null){let Pt=E.texture.format;ct=x.has(Pt)}if(ct){let Pt=E.texture.type,Ht=p.has(Pt),It=Ot.getClearColor(),Ft=Ot.getClearAlpha(),qt=It.r,Qt=It.g,ee=It.b;Ht?(w[0]=qt,w[1]=Qt,w[2]=ee,w[3]=Ft,$.clearBufferuiv($.COLOR,0,w)):(D[0]=qt,D[1]=Qt,D[2]=ee,D[3]=Ft,$.clearBufferiv($.COLOR,0,D))}else lt|=$.COLOR_BUFFER_BIT}it&&(lt|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(lt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&$.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(X){X.setRenderer(this),Y=X},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),k!==null&&k.dispose(),Ot.dispose(),Tt.dispose(),dt.dispose(),zt.dispose(),Gt.dispose(),j.dispose(),wt.dispose(),ot.dispose(),Lt.dispose(),Bt.dispose(),xt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Ns),yt.removeEventListener("sessionend",Fs),Oe.stop()};function te(X){X.preventDefault(),Sh("WebGLRenderer: Context Lost."),W=!0}function Yt(){Sh("WebGLRenderer: Context Restored."),W=!1;let X=re.autoReset,it=St.enabled,ht=St.autoUpdate,lt=St.needsUpdate,ct=St.type;jt(),re.autoReset=X,St.enabled=it,St.autoUpdate=ht,St.needsUpdate=lt,St.type=ct}function Nt(X){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function Vt(X){let it=X.target;it.removeEventListener("dispose",Vt),ce(it)}function ce(X){pn(X),Gt.remove(X)}function pn(X){let it=Gt.get(X).programs;it!==void 0&&(it.forEach(function(ht){xt.releaseProgram(ht)}),(X.isShaderMaterial||X.isNodeMaterial)&&xt.releaseShaderCache(X))}this.renderBufferDirect=function(X,it,ht,lt,ct,Pt){it===null&&(it=_t);let Ht=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,It=Ir(X,it,ht,lt,ct);vt.setMaterial(lt,Ht);let Ft=ht.index,qt=1;if(lt.wireframe===!0){if(Ft=ot.getWireframeAttribute(ht),Ft===void 0)return;qt=2}let Qt=ht.drawRange,ee=ht.attributes.position,Xt=Qt.start*qt,ne=(Qt.start+Qt.count)*qt;Pt!==null&&(Xt=Math.max(Xt,Pt.start*qt),ne=Math.min(ne,(Pt.start+Pt.count)*qt)),Ft!==null?(Xt=Math.max(Xt,0),ne=Math.min(ne,Ft.count)):ee!=null&&(Xt=Math.max(Xt,0),ne=Math.min(ne,ee.count));let Ae=ne-Xt;if(Ae<0||Ae===1/0)return;Lt.setup(ct,lt,It,ht,Ft);let me,ye=pt;if(Ft!==null&&(me=G.get(Ft),ye=Mt,ye.setIndex(me)),ct.isMesh)lt.wireframe===!0?(vt.setLineWidth(lt.wireframeLinewidth*Dt()),ye.setMode($.LINES)):ye.setMode($.TRIANGLES);else if(ct.isLine){let je=lt.linewidth;je===void 0&&(je=1),vt.setLineWidth(je*Dt()),ct.isLineSegments?ye.setMode($.LINES):ct.isLineLoop?ye.setMode($.LINE_LOOP):ye.setMode($.LINE_STRIP)}else ct.isPoints?ye.setMode($.POINTS):ct.isSprite&&ye.setMode($.TRIANGLES);if(ct.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))ye.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let je=ct._multiDrawStarts,Wt=ct._multiDrawCounts,on=ct._multiDrawCount,de=Ft?G.get(Ft).bytesPerElement:1,hs=Gt.get(lt).currentProgram.getUniforms();for(let Je=0;Je<on;Je++)hs.setValue($,"_gl_DrawID",Je),ye.render(je[Je]/de,Wt[Je])}else if(ct.isInstancedMesh)ye.renderInstances(Xt,Ae,ct.count);else if(ht.isInstancedBufferGeometry){let je=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Wt=Math.min(ht.instanceCount,je);ye.renderInstances(Xt,Ae,Wt)}else ye.render(Xt,Ae)};function fe(X,it,ht,lt){Y!==null&&X.isNodeMaterial&&Y.setObject(lt,X),rt===!0&&gt.setState(X,ht,!1),X.transparent===!0&&X.side===xe&&X.forceSinglePass===!1?(X.side=Le,X.needsUpdate=!0,cs(X,it,lt),X.side=Ji,X.needsUpdate=!0,cs(X,it,lt),X.side=xe):cs(X,it,lt)}this.compile=function(X,it,ht=null){ht===null&&(ht=X),Y!==null&&Y.renderStart(X,it,ht),A=dt.get(ht),A.init(it),P.push(A),ht.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(A.pushLight(ct),ct.castShadow&&A.pushShadow(ct))}),X!==ht&&X.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(A.pushLight(ct),ct.castShadow&&A.pushShadow(ct))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),ut=this.localClippingEnabled,rt=gt.init(this.clippingPlanes,ut),rt===!0&&gt.setGlobalState(this.clippingPlanes,it),Y!==null&&St.render(A.state.shadowsArray,ht,it);let lt=new Set;return X.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Pt=ct.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let It=Pt[Ht];fe(It,ht,it,ct),lt.add(It)}else fe(Pt,ht,it,ct),lt.add(Pt)}),A=P.pop(),Y!==null&&Y.renderEnd(),lt},this.compileAsync=function(X,it,ht=null){let lt=this.compile(X,it,ht);return new Promise(ct=>{function Pt(){if(lt.forEach(function(Ht){let Ft=Gt.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(Ht)}),lt.size===0){ct(X);return}setTimeout(Pt,10)}Et.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let os=null;function Bs(X){os&&os(X)}function Ns(){Oe.stop()}function Fs(){Oe.start()}let Oe=new bd;Oe.setAnimationLoop(Bs),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(X){os=X,yt.setAnimationLoop(X),X===null?Oe.stop():Oe.start()},yt.addEventListener("sessionstart",Ns),yt.addEventListener("sessionend",Fs),this.render=function(X,it){if(it!==void 0&&it.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(X,it);let ht=yt.enabled===!0&&yt.isPresenting===!0,lt=k!==null&&(E===null||ht)&&k.begin(O,E);if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(it),it=yt.getCamera()),X.isScene===!0&&X.onBeforeRender(O,X,it,E),A=dt.get(X,P.length),A.init(it),A.state.textureUnits=zt.getTextureUnits(),P.push(A),at.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?et.setFromArrayCamera(it):J.setFromProjectionMatrix(at,zn,it.reversedDepth),ut=this.localClippingEnabled,rt=gt.init(this.clippingPlanes,ut),C=Tt.get(X,v.length),C.init(),v.push(C),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ht=O.xr.getDepthSensingMesh();Ht!==null&&wn(Ht,it,-1/0,O.sortObjects)}wn(X,it,0,O.sortObjects),C.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),O.sortObjects===!0&&C.sort(N,q),Ct=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ct&&Ot.addToRenderList(C,X),this.info.autoReset===!0&&this.info.reset(),rt===!0&&gt.beginShadows();let ct=A.state.shadowsArray;if(St.render(ct,X,it),rt===!0&&gt.endShadows(),(lt&&k.hasRenderPass())===!1){let Ht=C.opaque,It=C.transmissive;if(A.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(It.length>0)for(let qt=0,Qt=Ft.length;qt<Qt;qt++){let ee=Ft[qt];Us(Ht,It,X,ee)}Ct&&Ot.render(X);for(let qt=0,Qt=Ft.length;qt<Qt;qt++){let ee=Ft[qt];bn(C,X,ee,ee.viewport)}}else It.length>0&&Us(Ht,It,X,it),Ct&&Ot.render(X),bn(C,X,it)}E!==null&&S===0&&(zt.updateMultisampleRenderTarget(E),zt.updateRenderTargetMipmap(E)),lt&&k.end(O),X.isScene===!0&&X.onAfterRender(O,X,it),Lt.resetDefaultState(),B=-1,z=null,P.pop(),P.length>0?(A=P[P.length-1],zt.setTextureUnits(A.state.textureUnits),rt===!0&&gt.setGlobalState(O.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,Y!==null&&Y.renderEnd()};function wn(X,it,ht,lt){if(X.visible===!1)return;if(X.layers.test(it.layers)){if(X.isGroup)ht=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(it);else if(X.isLight)A.pushLight(X),X.castShadow&&A.pushShadow(X);else if(X.isSprite){let Ht=it.isArrayCamera?et:J;if(!X.frustumCulled||X.intersectsFrustum(Ht)){lt&&ft.setFromMatrixPosition(X.matrixWorld).applyMatrix4(at);let It=wt.update(X),Ft=X.material;Ft.visible&&C.push(X,It,Ft,ht,ft.z,null,it)}}else if(X.isMesh||X.isLine||X.isPoints){let Ht=it.isArrayCamera?et:J;if(!X.frustumCulled||X.intersectsFrustum(Ht)){let It=wt.update(X),Ft=X.material;if(lt&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),ft.copy(X.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ft.copy(It.boundingSphere.center)),ft.applyMatrix4(X.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){let qt=It.groups;for(let Qt=0,ee=qt.length;Qt<ee;Qt++){let Xt=qt[Qt],ne=Ft[Xt.materialIndex];ne&&ne.visible&&C.push(X,It,ne,ht,ft.z,Xt,it)}}else Ft.visible&&C.push(X,It,Ft,ht,ft.z,null,it)}}}let Pt=X.children;for(let Ht=0,It=Pt.length;Ht<It;Ht++)wn(Pt[Ht],it,ht,lt)}function bn(X,it,ht,lt){let{opaque:ct,transmissive:Pt,transparent:Ht}=X;A.setupLightsView(ht),rt===!0&&gt.setGlobalState(O.clippingPlanes,ht),lt&&vt.viewport(H.copy(lt)),ct.length>0&&Oi(ct,it,ht),Pt.length>0&&Oi(Pt,it,ht),Ht.length>0&&Oi(Ht,it,ht),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Us(X,it,ht,lt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[lt.id]===void 0){let Xt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[lt.id]=new hn(1,1,{generateMipmaps:!0,type:Xt?$n:Rn,minFilter:Ii,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Pt=A.state.transmissionRenderTarget[lt.id],Ht=lt.viewport||H;Pt.setSize(Ht.z*O.transmissionResolutionScale,Ht.w*O.transmissionResolutionScale);let It=O.getRenderTarget(),Ft=O.getActiveCubeFace(),qt=O.getActiveMipmapLevel();O.setRenderTarget(Pt),O.getClearColor(y),b=O.getClearAlpha(),b<1&&O.setClearColor(16777215,.5),O.clear(),Ct&&Ot.render(ht);let Qt=O.toneMapping;O.toneMapping=di;let ee=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),A.setupLightsView(lt),rt===!0&&gt.setGlobalState(O.clippingPlanes,lt),Oi(X,ht,lt),zt.updateMultisampleRenderTarget(Pt),zt.updateRenderTargetMipmap(Pt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ne=0,Ae=it.length;ne<Ae;ne++){let me=it[ne],{object:ye,geometry:je,material:Wt,group:on}=me;if(Wt.side===xe&&ye.layers.test(lt.layers)){let de=Wt.side;Wt.side=Le,Wt.needsUpdate=!0,Nn(ye,ht,lt,je,Wt,on),Wt.side=de,Wt.needsUpdate=!0,Xt=!0}}Xt===!0&&(zt.updateMultisampleRenderTarget(Pt),zt.updateRenderTargetMipmap(Pt))}O.setRenderTarget(It,Ft,qt),O.setClearColor(y,b),ee!==void 0&&(lt.viewport=ee),O.toneMapping=Qt}function Oi(X,it,ht){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ct=0,Pt=X.length;ct<Pt;ct++){let Ht=X[ct],{object:It,geometry:Ft,group:qt}=Ht,Qt=Ht.material;Qt.allowOverride===!0&&lt!==null&&(Qt=lt),It.layers.test(ht.layers)&&Nn(It,it,ht,Ft,Qt,qt)}}function Nn(X,it,ht,lt,ct,Pt){Y!==null&&ct.isNodeMaterial&&Y.setObject(X,ct),X.onBeforeRender(O,it,ht,lt,ct,Pt),X.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),ct.onBeforeRender(O,it,ht,lt,X,Pt),ct.transparent===!0&&ct.side===xe&&ct.forceSinglePass===!1?(ct.side=Le,ct.needsUpdate=!0,O.renderBufferDirect(ht,it,lt,ct,X,Pt),ct.side=Ji,ct.needsUpdate=!0,O.renderBufferDirect(ht,it,lt,ct,X,Pt),ct.side=xe):O.renderBufferDirect(ht,it,lt,ct,X,Pt),X.onAfterRender(O,it,ht,lt,ct,Pt)}function ls(X){let it=0;for(let ht of X)ht.texture!==null&&it++;return it}function cs(X,it,ht){it.isScene!==!0&&(it=_t);let lt=Gt.get(X),ct=A.state.lights,Pt=A.state.shadowsArray,Ht=ct.state.version,It=xt.getParameters(X,ct.state,Pt,it,ht,A.state.lightProbeGridArray),Ft=xt.getProgramCacheKey(It),qt=lt.programs;lt.environment=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let Qt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap;lt.envMap=j.get(X.envMap||lt.environment,Qt),lt.envMapRotation=lt.environment!==null&&X.envMap===null?it.environmentRotation:X.envMapRotation,qt===void 0&&(X.addEventListener("dispose",Vt),qt=new Map,lt.programs=qt,lt.programVariants=new Map);let ee=qt.get(Ft);if(ee!==void 0){if(lt.currentProgram===ee&&lt.lightsStateVersion===Ht)return Os(X,It),ee}else It.uniforms=xt.getUniforms(X),Y!==null&&X.isNodeMaterial&&Y.build(X,ht,It),X.onBeforeCompile(It,O),ee=xt.acquireProgram(It,Ft),qt.set(Ft,ee),lt.uniforms=It.uniforms;let Xt=lt.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(Xt.clippingPlanes=gt.uniform),Os(X,It),lt.needsLights=Ba(X),lt.lightsStateVersion=Ht,lt.needsLights&&(Xt.ambientLightColor.value=ct.state.ambient,Xt.sunLights.value=ct.state.sun,Xt.sunLightShadows.value=ct.state.sunShadow,Xt.directionalLights.value=ct.state.directional,Xt.directionalLightShadows.value=ct.state.directionalShadow,Xt.spotLights.value=ct.state.spot,Xt.spotLightShadows.value=ct.state.spotShadow,Xt.rectAreaLights.value=ct.state.rectArea,Xt.ltc_1.value=ct.state.rectAreaLTC1,Xt.ltc_2.value=ct.state.rectAreaLTC2,Xt.pointLights.value=ct.state.point,Xt.pointLightShadows.value=ct.state.pointShadow,Xt.hemisphereLights.value=ct.state.hemi,Xt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Xt.sunShadowCascade.value=ct.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ct.state.spotLightMatrix,Xt.spotLightMap.value=ct.state.spotLightMap,Xt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=ls(A.state.lightProbeGridArray),lt.currentProgram=ee,lt.uniformsList=null,ee}function Pr(X,it,ht,lt,ct){let Pt=Gt.get(X),Ht=Pt.currentProgram.id+","+lt+","+ct,It=Pt.programVariants.get(Ht);return It===void 0?(It=cs(X,it,ht),Pt.programVariants.set(Ht,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=lt,Pt.toneMapping=ct),It}function wi(X){if(X.uniformsList===null){let it=X.currentProgram.getUniforms();X.uniformsList=pr.seqWithValue(it.seq,X.uniforms)}return X.uniformsList}function Os(X,it){let ht=Gt.get(X);ht.outputColorSpace=it.outputColorSpace,ht.batching=it.batching,ht.batchingColor=it.batchingColor,ht.instancing=it.instancing,ht.instancingColor=it.instancingColor,ht.instancingMorph=it.instancingMorph,ht.skinning=it.skinning,ht.morphTargets=it.morphTargets,ht.morphNormals=it.morphNormals,ht.morphColors=it.morphColors,ht.morphTargetsCount=it.morphTargetsCount,ht.numClippingPlanes=it.numClippingPlanes,ht.numIntersection=it.numClipIntersection,ht.vertexAlphas=it.vertexAlphas,ht.vertexTangents=it.vertexTangents,ht.toneMapping=it.toneMapping}function Ir(X,it,ht,lt,ct){it.isScene!==!0&&(it=_t),zt.resetTextureUnits();let Pt=it.fog,Ht=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,It=E===null?O.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:oe.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,qt=j.get(lt.envMap||Ht,Ft),Qt=lt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,ee=!!ht.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Xt=!!ht.morphAttributes.position,ne=!!ht.morphAttributes.normal,Ae=!!ht.morphAttributes.color,me=di;lt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(me=O.toneMapping);let ye=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,je=ye!==void 0?ye.length:0,Wt=Gt.get(lt),on=A.state.lights;if(rt===!0&&(ut===!0||X!==z)){let Me=X===z&&lt.id===B;gt.setState(lt,X,Me)}let de=!1,hs=!1;lt.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==on.state.version||ct.isBatchedMesh&&Wt.batching===!1||!ct.isBatchedMesh&&Wt.batching===!0||ct.isBatchedMesh&&Wt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Wt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Wt.instancing===!1||!ct.isInstancedMesh&&Wt.instancing===!0||ct.isSkinnedMesh&&Wt.skinning===!1||!ct.isSkinnedMesh&&Wt.skinning===!0||ct.isInstancedMesh&&Wt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Wt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Wt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Wt.instancingMorph===!1&&ct.morphTexture!==null||Wt.envMap!==qt||lt.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==gt.numPlanes||Wt.numIntersection!==gt.numIntersection)||Wt.vertexAlphas!==Qt||Wt.vertexTangents!==ee||Wt.morphTargets!==Xt||Wt.morphNormals!==ne||Wt.morphColors!==Ae||Wt.morphTargetsCount!==je||Wt.numLightProbeGrids!==ls(A.state.lightProbeGridArray)?de=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==me)&&(hs=!0):(de=!0,Wt.__version=lt.version);let Je=Wt.currentProgram;(de===!0||hs===!0)&&(Je=hs===!0?Pr(lt,it,ct,It,me):cs(lt,it,ct),Y&&lt.isNodeMaterial&&Y.onUpdateProgram(lt,Je,Wt));let Na=!1,zi=!1,us=!1,he=Je.getUniforms(),We=Wt.uniforms;if(vt.useProgram(Je.program)&&(Na=!0,zi=!0,us=!0),lt.id!==B&&(B=lt.id,zi=!0),Na||z!==X){vt.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),he.setValue($,"projectionMatrix",X.projectionMatrix),he.setValue($,"viewMatrix",X.matrixWorldInverse);let ze=he.map.cameraPosition;ze!==void 0&&ze.setValue($,mt.setFromMatrixPosition(X.matrixWorld)),kt.logarithmicDepthBuffer&&he.setValue($,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&he.setValue($,"isOrthographic",X.isOrthographicCamera===!0),z!==X&&(z=X,zi=!0,us=!0)}if(Wt.needsLights&&(on.state.sunShadowMap.length>0&&he.setValue($,"sunShadowMap",on.state.sunShadowMap,zt),on.state.directionalShadowMap.length>0&&he.setValue($,"directionalShadowMap",on.state.directionalShadowMap,zt),on.state.spotShadowMap.length>0&&he.setValue($,"spotShadowMap",on.state.spotShadowMap,zt),on.state.pointShadowMap.length>0&&he.setValue($,"pointShadowMap",on.state.pointShadowMap,zt)),ct.isSkinnedMesh){he.setOptional($,ct,"bindMatrix"),he.setOptional($,ct,"bindMatrixInverse");let Me=ct.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),he.setValue($,"boneTexture",Me.boneTexture,zt))}ct.isBatchedMesh&&(he.setOptional($,ct,"batchingTexture"),he.setValue($,"batchingTexture",ct._matricesTexture,zt),he.setOptional($,ct,"batchingIdTexture"),he.setValue($,"batchingIdTexture",ct._indirectTexture,zt),he.setOptional($,ct,"batchingColorTexture"),ct._colorsTexture!==null&&he.setValue($,"batchingColorTexture",ct._colorsTexture,zt));let Yn=ht.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&nt.update(ct,ht,Je),(zi||Wt.receiveShadow!==ct.receiveShadow)&&(Wt.receiveShadow=ct.receiveShadow,he.setValue($,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(We.envMapIntensity.value=it.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=wy()),zi){if(he.setValue($,"toneMappingExposure",O.toneMappingExposure),Wt.needsLights&&zs(We,us),Pt&&lt.fog===!0&&Rt.refreshFogUniforms(We,Pt),Rt.refreshMaterialUniforms(We,lt,I,R,A.state.transmissionRenderTarget[X.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Me=T,ze=0;for(let ri of A.state.lightProbeGridArray)ri.texture!==null&&(Me.textures[ze]=ri.texture,Me.min[ze]=ri.boundingBox.min,Me.max[ze]=ri.boundingBox.max,Me.resolution[ze]=ri.resolution,Me.intensity[ze]=ri.intensity,ze++);for(let ri in Me)Me[ri].length=ze;We.probesSH.value=Me.textures,We.probesMin.value=Me.min,We.probesMax.value=Me.max,We.probesResolution.value=Me.resolution,We.probesIntensity.value=Me.intensity}pr.upload($,wi(Wt),We,zt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(pr.upload($,wi(Wt),We,zt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&he.setValue($,"center",ct.center),he.setValue($,"modelViewMatrix",ct.modelViewMatrix),he.setValue($,"normalMatrix",ct.normalMatrix),he.setValue($,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let Me=lt.uniformsGroups;for(let ze=0,ri=Me.length;ze<ri;ze++){let Yu=Me[ze];Bt.update(Yu,Je),Bt.bind(Yu,Je)}}return Je}function zs(X,it){X.ambientLightColor.needsUpdate=it,X.sunLights.needsUpdate=it,X.sunLightShadows.needsUpdate=it,X.directionalLights.needsUpdate=it,X.directionalLightShadows.needsUpdate=it,X.pointLights.needsUpdate=it,X.pointLightShadows.needsUpdate=it,X.spotLights.needsUpdate=it,X.spotLightShadows.needsUpdate=it,X.rectAreaLights.needsUpdate=it,X.hemisphereLights.needsUpdate=it}function Ba(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(X,it,ht){let lt=Gt.get(X);lt.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Gt.get(X.texture).__webglTexture=it,Gt.get(X.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ht,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,it){let ht=Gt.get(X);ht.__webglFramebuffer=it,ht.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(X,it=0,ht=0){E=X,_=it,S=ht;let lt=null,ct=!1,Pt=!1;if(X){let It=Gt.get(X);if(It.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer($.FRAMEBUFFER,It.__webglFramebuffer),H.copy(X.viewport),U.copy(X.scissor),F=X.scissorTest,vt.viewport(H),vt.scissor(U),vt.setScissorTest(F),B=-1;return}else if(It.__webglFramebuffer===void 0)zt.setupRenderTarget(X);else if(It.__hasExternalTextures)zt.rebindTextures(X,Gt.get(X.texture).__webglTexture,Gt.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let Qt=X.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&Gt.has(Qt)&&(X.width!==Qt.image.width||X.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(X)}}let Ft=X.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let qt=Gt.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?lt=qt[it][ht]:lt=qt[it],ct=!0):X.samples>0&&zt.useMultisampledRTT(X)===!1?lt=Gt.get(X).__webglMultisampledFramebuffer:Array.isArray(qt)?lt=qt[ht]:lt=qt,H.copy(X.viewport),U.copy(X.scissor),F=X.scissorTest}else H.copy(K).multiplyScalar(I).round(),U.copy(V).multiplyScalar(I).round(),F=tt;if(ht!==0&&(lt=Q),vt.bindFramebuffer($.FRAMEBUFFER,lt)&&vt.drawBuffers(X,lt),vt.viewport(H),vt.scissor(U),vt.setScissorTest(F),ct){let It=Gt.get(X.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+it,It.__webglTexture,ht)}else if(Pt){let It=it;for(let Ft=0;Ft<X.textures.length;Ft++){let qt=Gt.get(X.textures[Ft]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,ht,It)}}else if(X!==null&&ht!==0){let It=Gt.get(X.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,It.__webglTexture,ht)}B=-1};function De(X){let it=Gt.get(X);return(it.__readFormat!==X.format||it.__readType!==X.type)&&(it.__readFormat=X.format,it.__readType=X.type,it.__formatReadable=kt.textureFormatReadable(X.format),it.__typeReadable=kt.textureTypeReadable(X.type)),it}this.readRenderTargetPixels=function(X,it,ht,lt,ct,Pt,Ht,It=0){if(!(X&&X.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Gt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let qt=vt.getBoundFramebuffer($.READ_FRAMEBUFFER);vt.bindFramebuffer($.READ_FRAMEBUFFER,Ft);try{let Qt=X.textures[It],ee=Qt.format,Xt=Qt.type;X.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+It);let ne=De(Qt);if(ne.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=X.width-lt&&ht>=0&&ht<=X.height-ct&&$.readPixels(it,ht,lt,ct,At.convert(ee),At.convert(Xt),Pt)}finally{vt.bindFramebuffer($.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(X,it,ht,lt,ct,Pt,Ht,It=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Gt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=X.width-lt&&ht>=0&&ht<=X.height-ct){let qt=vt.getBoundFramebuffer($.READ_FRAMEBUFFER);vt.bindFramebuffer($.READ_FRAMEBUFFER,Ft);let Qt=X.textures[It],ee=Qt.format,Xt=Qt.type;X.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+It);let ne=De(Qt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ae),$.bufferData($.PIXEL_PACK_BUFFER,Pt.byteLength,$.STREAM_READ),$.readPixels(it,ht,lt,ct,At.convert(ee),At.convert(Xt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer($.READ_FRAMEBUFFER,qt);let me=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Jf($,me,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ae),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Pt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ae),$.deleteSync(me),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,it=null,ht=0){let lt=Math.pow(2,-ht),ct=Math.floor(X.image.width*lt),Pt=Math.floor(X.image.height*lt),Ht=it!==null?it.x:0,It=it!==null?it.y:0;zt.setTexture2D(X,0),vt.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,ht,0,0,Ht,It,ct,Pt),vt.unbindTexture()},this.copyTextureToTexture=function(X,it,ht=null,lt=null,ct=0,Pt=0){let Ht,It,Ft,qt,Qt,ee,Xt,ne,Ae,me=X.isCompressedTexture?X.mipmaps[Pt]:X.image;if(ht!==null)Ht=ht.max.x-ht.min.x,It=ht.max.y-ht.min.y,Ft=ht.isBox3?ht.max.z-ht.min.z:1,qt=ht.min.x,Qt=ht.min.y,ee=ht.isBox3?ht.min.z:0;else{let he=Math.pow(2,-ct);Ht=Math.floor(X.width*he),It=Math.floor(X.height*he),X.isDataArrayTexture?Ft=me.depth:X.isData3DTexture?Ft=Math.floor(me.depth*he):Ft=1,qt=0,Qt=0,ee=0}lt!==null?(Xt=lt.x,ne=lt.y,Ae=lt.z):(Xt=0,ne=0,Ae=0);let ye=At.convert(it.format),je=At.convert(it.type),Wt;it.isData3DTexture?(zt.setTexture3D(it,0),Wt=$.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(zt.setTexture2DArray(it,0),Wt=$.TEXTURE_2D_ARRAY):(zt.setTexture2D(it,0),Wt=$.TEXTURE_2D),vt.activeTexture($.TEXTURE0),vt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),vt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),vt.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);let on=vt.getParameter($.UNPACK_ROW_LENGTH),de=vt.getParameter($.UNPACK_IMAGE_HEIGHT),hs=vt.getParameter($.UNPACK_SKIP_PIXELS),Je=vt.getParameter($.UNPACK_SKIP_ROWS),Na=vt.getParameter($.UNPACK_SKIP_IMAGES);vt.pixelStorei($.UNPACK_ROW_LENGTH,me.width),vt.pixelStorei($.UNPACK_IMAGE_HEIGHT,me.height),vt.pixelStorei($.UNPACK_SKIP_PIXELS,qt),vt.pixelStorei($.UNPACK_SKIP_ROWS,Qt),vt.pixelStorei($.UNPACK_SKIP_IMAGES,ee);let zi=X.isDataArrayTexture||X.isData3DTexture,us=it.isDataArrayTexture||it.isData3DTexture;if(X.isDepthTexture){let he=Gt.get(X),We=Gt.get(it),Yn=Gt.get(he.__renderTarget),Me=Gt.get(We.__renderTarget);vt.bindFramebuffer($.READ_FRAMEBUFFER,Yn.__webglFramebuffer),vt.bindFramebuffer($.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ze=0;ze<Ft;ze++)zi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Gt.get(X).__webglTexture,ct,ee+ze),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Gt.get(it).__webglTexture,Pt,Ae+ze)),$.blitFramebuffer(qt,Qt,qt+Ht,Qt+It,Xt,ne,Xt+Ht,ne+It,$.DEPTH_BUFFER_BIT,$.NEAREST);vt.bindFramebuffer($.READ_FRAMEBUFFER,null),vt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ct!==0||X.isRenderTargetTexture||Gt.has(X)){let he=Gt.get(X),We=Gt.get(it);vt.bindFramebuffer($.READ_FRAMEBUFFER,Z),vt.bindFramebuffer($.DRAW_FRAMEBUFFER,f);for(let Yn=0;Yn<Ft;Yn++)zi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,he.__webglTexture,ct,ee+Yn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,he.__webglTexture,ct),us?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,We.__webglTexture,Pt,Ae+Yn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,We.__webglTexture,Pt),ct!==0?$.blitFramebuffer(qt,Qt,qt+Ht,Qt+It,Xt,ne,Xt+Ht,ne+It,$.COLOR_BUFFER_BIT,$.NEAREST):us?$.copyTexSubImage3D(Wt,Pt,Xt,ne,Ae+Yn,qt,Qt,Ht,It):$.copyTexSubImage2D(Wt,Pt,Xt,ne,qt,Qt,Ht,It);vt.bindFramebuffer($.READ_FRAMEBUFFER,null),vt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else us?X.isDataTexture||X.isData3DTexture?$.texSubImage3D(Wt,Pt,Xt,ne,Ae,Ht,It,Ft,ye,je,me.data):it.isCompressedArrayTexture?$.compressedTexSubImage3D(Wt,Pt,Xt,ne,Ae,me.width,me.height,Ft,ye,me.data):$.texSubImage3D(Wt,Pt,Xt,ne,Ae,Ht,It,Ft,ye,je,me):X.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Pt,Xt,ne,Ht,It,ye,je,me.data):X.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Pt,Xt,ne,me.width,me.height,ye,me.data):$.texSubImage2D($.TEXTURE_2D,Pt,Xt,ne,Ht,It,ye,je,me);vt.pixelStorei($.UNPACK_ROW_LENGTH,on),vt.pixelStorei($.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei($.UNPACK_SKIP_PIXELS,hs),vt.pixelStorei($.UNPACK_SKIP_ROWS,Je),vt.pixelStorei($.UNPACK_SKIP_IMAGES,Na),Pt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&$.generateMipmap(Wt),vt.unbindTexture()},this.initRenderTarget=function(X){Gt.get(X).__webglFramebuffer===void 0&&zt.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?zt.setTextureCube(X,0):X.isData3DTexture?zt.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?zt.setTexture2DArray(X,0):zt.setTexture2D(X,0),vt.unbindTexture()},this.resetState=function(){_=0,S=0,E=null,vt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ee=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),pa=(i,t,e)=>({value:new st(i,t,e)}),qh=new ar(new Uint8Array([255,255,255,255]),1,1);qh.needsUpdate=!0;var Ul={uT:{value:0},uRes:{value:new ae(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ie},uTop:{value:new ie},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:pa(.4,.8,.45),uSunC:pa(.6,.6,.6),uSkyC:pa(.5,.5,.5),uGndC:pa(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new $t(0,-999,0,0))},uLampC:pa(1,.72,.4),uSh:{value:qh},uShM:{value:new pe},uShOn:{value:0}},vr=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Bd=qh,_e=Ul,sn=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Nd="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",by=Ee?.3:.8,Fd=()=>new Ie({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Ul),side:xe,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Nd}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ee?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),Ay=()=>new Ie({uniforms:Object.assign({uSway:{value:0}},Ul),side:xe,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Nd}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${vr}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${by});
    ${Ee?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),nn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(l,c)=>Math.round(l[c]*50)+","+Math.round(l[c+1]*50)+","+Math.round(l[c+2]*50),e=new Set,{p:n,a:s,b:r,g:a}=this;for(let l=0;l<n.length;l+=9){let c=[t(n,l),t(n,l+3),t(n,l+6)];for(let o=0;o<3;o++){let u=c[o],d=c[(o+1)%3];e.add(u<d?u+d:d+u)}}for(let l=0;l<s.length;l+=3){let c=t(s,l),o=t(r,l),u=l/3*2+1;a[u]>0&&e.has(c<o?c+o:o+c)&&(a[u]=-a[u])}return this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(l=>l+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let a=s??this.grp;return this.pg.push(a,a,a),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(l,c,o)=>[t+l*r+o*a,e+c,n-l*a+o*r]}box(t,e,n,s,r,a,l,c,o){o=o||{};let u=this.put(t,e,n,l),d=s/2,h=a/2,m=o.slope||0,g=this.fc,M=[u(-d,0,-h),u(d,0,-h),u(d,0,h),u(-d,0,h),u(-d,r,-h),u(d,r,-h),u(d,r+m,h),u(-d,r+m,h)];c&&(this.fc=c);for(let x of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...x.map(p=>M[p]),o.g);if(this.fc=g,c)for(let[x,p]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!o.flat||x>3||p>3)&&this.line(M[x],M[p],c,o.g,o.w);return u}tube(t,e,n,s,r,a,l,c,o){o=o||{};let u=this.fc;c&&(this.fc=c);let d=(h,m,g)=>{let M=(g/l+(o.turn||0))*Math.PI*2;return[t+Math.sin(M)*h,e+m,n+Math.cos(M)*h]};for(let h=0;h<l;h++){let m=d(s,0,h),g=d(s,0,h+1),M=d(r,a,h+1),x=d(r,a,h);o.open||this.quad(m,g,M,x,o.g),c&&(s&&this.line(m,g,c,o.g,o.w),r&&this.line(x,M,c,o.g,o.w),o.skip&&h%o.skip||this.line(m,x,c,o.g,o.w))}return this.fc=u,this}ring(t,e,n,s,r,a){let l=Array.from({length:n},(c,o)=>{let u=o/n*Math.PI*2;return t(Math.cos(u)*e,Math.sin(u)*e)});return this.poly(l,s,!0,r,a)}land(t,e,n,s){let r=(l,c)=>[t.x0+l*t.step,t.h[c*t.nx+l],t.z0+c*t.step],a=this.fc;for(let l=0;l<t.nz-1;l++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(l+.5)*t.step,t.h[l*t.nx+c])||a,this.tri(r(c,l),r(c,l+1),r(c+1,l),s).tri(r(c+1,l),r(c,l+1),r(c+1,l+1),s);this.fc=a;for(let l=0;l<t.nz;l++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&l%e===0){let o=n(t.x0+(c+.5)*t.step,t.z0+l*t.step,t.h[l*t.nx+c]);o&&this.line(r(c,l),r(c+1,l),o,s)}if(l<t.nz-1&&c%e===0){let o=n(t.x0+c*t.step,t.z0+(l+.5)*t.step,t.h[l*t.nx+c]);o&&this.line(r(c,l),r(c,l+1),o,s)}}return this}mesh(t){t=t||{};let e=new Be;if(this.p.length){let o=new tn;o.setAttribute("position",new Se(this.p,3)),o.setAttribute("fc",new Se(this.pc,3)),o.setAttribute("g",new Se(this.pg,1));let u=new be(o,Ay());u.material.uniforms.uSway.value=t.sway||0,u.frustumCulled=!!t.cull,u.matrixAutoUpdate=!t.still,e.add(u)}let{a:n,b:s,c:r,g:a}=this;if(Ee)a=a.map((o,u)=>u%2?Math.abs(o):o);else{let o=[];for(let d=0;d<n.length/3;d++)a[d*2+1]>0&&o.push(d);let u=(d,h)=>{let m=new Float32Array(o.length*h);return o.forEach((g,M)=>{for(let x=0;x<h;x++)m[M*h+x]=d[g*h+x]}),m};[n,s,r,a]=[u(n,3),u(s,3),u(r,3),u(a,2)]}let l=new cr;l.setAttribute("position",new Se([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iA",new Ci(new Float32Array(n),3)),l.setAttribute("iB",new Ci(new Float32Array(s),3)),l.setAttribute("iC",new Ci(new Float32Array(r),3)),l.setAttribute("iG",new Ci(new Float32Array(a),2)),l.instanceCount=n.length/3;let c=new be(l,Fd());return c.material.uniforms.uSway.value=t.sway||0,c.frustumCulled=!1,c.renderOrder=1,c.layers.set(1),e.add(c),e.lines=c,e.count=l.instanceCount,e}},xr=class{constructor(t){this.max=t;let e=this.geo=new cr;e.setAttribute("position",new Se([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Ci(new Float32Array(t*s),s);r.setUsage(ca),e.setAttribute(n,r)}this.mesh=new be(e,Fd()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function Ud(){let i=new be(new Kr(1,24,16),new Ie({uniforms:Ul,side:Le,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var Od=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Pn=Math.PI*2,ve=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(a,l,c)=>[i+a*s+c*r,t+l,e-a*r+c*s]};var yr=(i,t)=>i.sur&&i.sur.get(t)||t,fn=(i,t,e,n)=>{let s=i.fc,r=i.glow;i.fc=t,i.glow=n?1:0,e(),i.fc=s,i.glow=r},un=(i,t)=>{let e=i.wire;i.wire=!0,t(),i.wire=e},Re=(i,t,e,n,s)=>fn(i,e,()=>{for(let r=1;r<t.length-1;r++)i.tri(t[0],t[r],t[r+1],n)},s),$i=(i,t,e,n,s,r,a)=>{let l=Math.hypot(e[0]-t[0],e[2]-t[2])||1,c=(e[2]-t[2])/l*n/2,o=-(e[0]-t[0])/l*n/2;Re(i,[[t[0]-c,t[1],t[2]-o],[e[0]-c,e[1],e[2]-o],[e[0]+c,e[1],e[2]+o],[t[0]+c,t[1],t[2]+o]],s,r,a)},Ne=(i,t,e,n,s,r,a,l)=>{let c=e.map((D,T)=>D-t[T]),o=Math.hypot(...c)||1,[u,d,h]=c.map(D=>D/o),m=Math.hypot(u,h),g=m>.01?[h/m,0,-u/m]:[1,0,0],M=[d*g[2]-h*g[1],h*g[0]-u*g[2],u*g[1]-d*g[0]],x=a||4,p=(D,T,C)=>{let A=(T+.5)/x*Pn,v=Math.cos(A)*C,P=Math.sin(A)*C;return[D[0]+g[0]*v+M[0]*P,D[1]+g[1]*v+M[1]*P,D[2]+g[2]*v+M[2]*P]},w=l??n;fn(i,s,()=>{for(let D=0;D<x;D++)i.quad(p(t,D,n),p(t,D+1,n),p(e,D+1,w),p(e,D,w),r)})},Di=(i,t,e,n,s,r,a,l,c)=>fn(i,a,()=>{let o=(d,h,m)=>{let g=h/r*Pn;return t(Math.cos(g)*d,Math.sin(g)*d,m)},u=s/2;for(let d=0;d<r;d++){let h=d+1;i.quad(o(e,d,u),o(n,d,u),o(n,h,u),o(e,h,u),l),s&&i.quad(o(e,d,-u),o(n,d,-u),o(n,h,-u),o(e,h,-u),l).quad(o(n,d,-u),o(n,d,u),o(n,h,u),o(n,h,-u),l).quad(o(e,d,-u),o(e,d,u),o(e,h,u),o(e,h,-u),l)}},c),Li=(i,t,e,n,s,r,a)=>Re(i,Array.from({length:n},(l,c)=>t(Math.cos(c/n*Pn)*e,Math.sin(c/n*Pn)*e)),s,r,a),Qh=(i,t)=>{let[e,,n]=i(0,0,0),s=Math.sin(e*12.99+n*78.23+t*37.7)*43758.5;return s-Math.floor(s)},jh=(i,t)=>i&&i[t*i.length|0],bs=(i,t,e,n,s)=>{let r=ve(t,e,n,s);return(a,l,c)=>i(...r(a,l,c))};function Ce(i,t,e,n,s,r,a,l,c,o,u){let d=r/2,h=l/2,m=[[-d,0,-h],[d,0,-h],[d,0,h],[-d,0,h],[-d,a,-h],[d,a,-h],[d,a,h],[-d,a,h]].map(([M,x,p])=>t(e+M,n+x,s+p)),g=i.fc;c&&!g&&(i.fc=yr(i,c));for(let M of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(m[M[0]],m[M[1]],m[M[2]],m[M[3]],o);if(i.fc=g,c)for(let[M,x]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(m[M],m[x],c,o,u);return m}function Ye(i,t,e,n,s,r,a,l,c,o,u){u=u||{};let d=(m,g,M)=>{let x=(M/c+(u.turn||0))*Pn;return t(e+Math.sin(x)*m,n+g,s+Math.cos(x)*m)},h=i.fc;u.fc?i.fc=u.fc:o&&!h&&(i.fc=yr(i,o));for(let m=0;m<c;m++){let g=d(r,0,m),M=d(r,0,m+1),x=d(a,l,m+1),p=d(a,l,m);u.open||i.quad(g,M,x,p,u.g),o&&(r>.05&&!u.nobase&&i.line(g,M,o,u.g,u.w),a>.05&&i.line(p,x,o,u.g,u.w),m%(u.skip||1)||i.line(g,p,o,u.g,u.w))}i.fc=h}var _r=(i,t,e,n,s,r,a)=>i.poly(Array.from({length:n},(l,c)=>t(Math.cos(c/n*Pn)*e,Math.sin(c/n*Pn)*e)),s,!0,r,a),ma=(i,t,e,n,s)=>(r,a)=>i.poly(r.map(l=>t(...l)),e,a,n,s);function ga(i,t,e,n,s,r){let{w:a,d:l,fl:c,kind:o,g:u}=n,d=n.lift||0,h=c*2.7+.5+d,m=ma(i,e,s.ink),g=n.pane||(()=>r()<.3?0:u),M=s.S||{},x=n.wall||jh(o>1?M.blocks:M.walls,Qh(e,1))||s.ink,p=n.roof||jh(M.roofs,Qh(e,2))||s.dim,w=jh(M.awns,Qh(e,3))||s.warm;fn(i,x,()=>Ce(i,e,0,0,0,a,h,l,s.ink));let D=(T,C,A)=>{let v=Math.max(1,Math.round(C/(o===3?2.3:2.7)));for(let P=0;P<c;P++)if(!(A&&o===1&&!P))for(let k=0;k<v;k++){if(r()<(o>1?.06:.22))continue;let O=-C/2+(k+.5)*C/v,W=d+1.05+P*2.7,Y=o===3?.8:.5,Q=o===3?1.25:1.05,Z=g(),f=Z==="off"?s.dim:s.lamp,_=Z==="off"?0:Z;Re(i,[T(O-Y,W),T(O+Y,W),T(O+Y,W+Q),T(O-Y,W+Q)],Z==="off"?M.glass||f:M.light||f,_,Z!=="off"),i.poly([T(O-Y,W),T(O+Y,W),T(O+Y,W+Q),T(O-Y,W+Q)],f,!0,_,1.05),t.line(T(O,W),T(O,W+Q),f,_,.8),o!==3&&t.line(T(O-Y,W+Q*.5),T(O+Y,W+Q*.5),f,_,.6)}};if(D((T,C)=>e(T,C,l/2+.05),a,1),D((T,C)=>e(T,C,-l/2-.05),a),D((T,C)=>e(a/2+.05,C,T),l),D((T,C)=>e(-a/2-.05,C,T),l),o<2){let C=h+1.4+(n.rise==null?r():n.rise),A=[[-a/2-.5,h,-l/2-.5],[a/2+.5,h,-l/2-.5],[a/2+.5,h,l/2+.5],[-a/2-.5,h,l/2+.5],[-a/2-.5,C,0],[a/2+.5,C,0]].map(P=>e(...P));i.fc=p,i.quad(A[0],A[1],A[5],A[4]).quad(A[3],A[2],A[5],A[4]),i.fc=x,i.tri(A[0],A[3],A[4]).tri(A[1],A[2],A[5]),i.fc=null,i.poly([A[0],A[1],A[2],A[3]],s.ink,!0).line(A[4],A[5],s.ink,0,1.3);for(let[P,k]of[[0,4],[3,4],[1,5],[2,5]])i.line(A[P],A[k],s.ink);let v=Math.round(a/1.1);un(t,()=>{for(let[P,k]of[[3,2],[0,1]])for(let O=1;O<v;O++)t.line(A[P].map((W,Y)=>W+(A[k][Y]-W)*O/v),A[4].map((W,Y)=>W+(A[5][Y]-W)*O/v),s.dim,0,.8)})}else if(Ce(i,e,0,h,0,a+.3,.6,l+.3,s.ink),o===2){Ye(i,e,a*.2,h+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let T=1;T<c;T++){let C=d+T*2.7+.35,A=l/2,v=l/2+.9;i.fc=p,i.quad(e(-a/2,C,A),e(a/2,C,A),e(a/2,C,v),e(-a/2,C,v)),i.quad(e(-a/2,C,v),e(a/2,C,v),e(a/2,C+.95,v),e(-a/2,C+.95,v));for(let k of[-a/2,a/2])i.quad(e(k,C,A),e(k,C,v),e(k,C+.95,v),e(k,C+.95,A));i.fc=null,un(i,()=>{m([[-a/2,C,A],[-a/2,C,v],[a/2,C,v],[a/2,C,A]]),m([[-a/2,C,v],[-a/2,C+.95,v],[a/2,C+.95,v],[a/2,C,v]])});let P=Math.round(a/.5);un(t,()=>{for(let k=1;k<P;k++)t.line(e(-a/2+k*a/P,C,v),e(-a/2+k*a/P,C+.95,v),s.dim,0,.7)})}}else Ce(i,e,-a*.2,h+.6,0,a*.3,2.2,l*.4,s.dim),m([[a*.3,h+.6,0],[a*.3,h+6,0]]);if(o===1){let T=d+2.6,C=[-a/2,T,l/2],A=[a/2,T,l/2],v=[a/2,T-.5,l/2+1.3],P=[-a/2,T-.5,l/2+1.3];i.fc=w,i.quad(e(...C),e(...A),e(...v),e(...P)),i.fc=null,Re(i,[[-a*.34,T+.2,l/2+.1],[a*.34,T+.2,l/2+.1],[a*.34,T+.95,l/2+.1],[-a*.34,T+.95,l/2+.1]].map(k=>e(...k)),M.sign||s.lamp,u,1),Re(i,[[-a*.42,d+.5,l/2+.06],[a*.18,d+.5,l/2+.06],[a*.18,d+2,l/2+.06],[-a*.42,d+2,l/2+.06]].map(k=>e(...k)),M.light||s.lamp,u,1),ma(i,e,s.warm,u,1.2)([C,A,v,P],!0),un(t,()=>{for(let k=1;k<9;k++)t.line(e(-a/2+a*k/9,T,l/2),e(-a/2+a*k/9,T-.5,l/2+1.3),s.warm,u)}),ma(i,e,s.lamp,u,1.3)([[-a*.34,T+.2,l/2+.1],[a*.34,T+.2,l/2+.1],[a*.34,T+.95,l/2+.1],[-a*.34,T+.95,l/2+.1]],!0),ma(i,e,s.lamp,u)([[-a*.42,d+.5,l/2+.04],[a*.18,d+.5,l/2+.04],[a*.18,d+2,l/2+.04],[-a*.42,d+2,l/2+.04]],!0)}return Re(i,[[a*.3-.45,d,l/2+.06],[a*.3-.45,d+2,l/2+.06],[a*.3+.45,d+2,l/2+.06],[a*.3+.45,d,l/2+.06]].map(T=>e(...T)),M.door||s.dim),un(i,()=>m([[a*.3-.45,d,l/2+.04],[a*.3-.45,d+2,l/2+.04],[a*.3+.45,d+2,l/2+.04],[a*.3+.45,d,l/2+.04]])),h}function zd(i,t,e,n,s){for(let r of[-1.7,1.7])Ye(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});Ce(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),Ce(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function kd(i,t,e,n,s,r){let a=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(c=>e(...c)),l=yr(i,n.ink);for(let c=0;c<3;c++)Ne(i,a[c],a[c+1],c?.05:.075,l,0,5);un(i,()=>i.poly(a,n.ink)),fn(i,n.lamp,()=>Ce(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5),1),i.wire=t.wire=!0;for(let c of[-.35,.35])i.line(e(-1.6+c,4.7,0),e(-1.6+c*5.4,.1,0),n.lamp,s,.6);if(r)for(let[c,o]of[[2.1,i],[1.1,t]])o.poly(Array.from({length:14},(u,d)=>r(e(-1.6+Math.cos(d/14*Pn)*c,0,Math.sin(d/14*Pn)*c))),n.lamp,!0,s,.9);return i.wire=t.wire=!1,e(-1.6,4.6,0)}function Hd(i,t,e,n,s){Ye(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1,fc:i.trunk}),Ye(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),Ye(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function Gd(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],a=u=>r.map(([d,h])=>e(u*(h>1.2?.7:.85),h,d)),l=a(1),c=a(-1),o=(s.S||{}).glass||s.dim;i.fc=yr(i,n);for(let u=0;u<r.length;u++){let d=(u+1)%r.length;i.quad(l[u],l[d],c[d],c[u]),i.line(l[u],c[u],n)}for(let u of[l,c]){i.poly(u,n,!0);for(let d=1;d<7;d++)i.tri(u[0],u[d],u[d+1])}i.fc=null;for(let u of[1,-1]){Re(i,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([d,h])=>e(u*(h>1.2?.735:.86),h,d)),o);for(let d of[-1.3,1.3])Li(i,(h,m)=>e(u*.88,.34+m,d+h),.34,10,(s.S||{}).tire||s.bg),_r(t,(h,m)=>e(u*.89,.34+m,d+h),.34,10,s.ink)}for(let[u,d,h,m]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let g=u>0?.03:-.03;Re(i,[e(-.72,d,u+g),e(.72,d,u+g),e(.6,m,h+g),e(-.6,m,h+g)],o)}}function Jh(i,t,e){Ce(i,t,0,.4,0,1.7,.06,.45,e),Ce(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function Vd(i,t,e,n){fn(i,n.warm,()=>Ce(i,e,0,0,0,1,1.85,.7,n.ink)),Re(i,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(n.S||{}).light||n.lamp,0,1),ma(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function Xd(i,t,e,n){let s=o=>2.6*(1-o/e)**.8+.35,a=o=>e*.86*(1-(1-o/7)**1.25),l=(o,u)=>{let d=s(a(o));return t([-d,d,d,-d][u],a(o),[-d,-d,d,d][u])};for(let o=0;o<7;o++)for(let u=0;u<4;u++){let d=l(o,u),h=l(o+1,u),m=l(o,(u+1)%4),g=l(o+1,(u+1)%4);Ne(i,d,h,.11,yr(i,n)),i.line(d,h,n,0,1.2).line(h,g,n).line(d,g,n,0,.7).line(m,h,n,0,.7)}for(let o=0;o<4;o++)i.line(l(7,o),t(0,e,0),n);let c=[];for(let[o,u]of[[.7,4.2],[.82,3.4]])for(let d of[1,-1]){let h=t(d*u,e*o,0);i.line(t(d*.4,e*o+.7,0),h,n).line(t(d*.6,e*o-.1,0),h,n),c.push(t(d*u,e*o-.6,0)),i.line(h,c[c.length-1],n)}return c}function Kh(i,t,e,n,s,r,a,l){let c=t;for(let o=1;o<=s;o++){let u=o/s,d=[t[0]+(e[0]-t[0])*u,t[1]+(e[1]-t[1])*u-n*4*u*(1-u),t[2]+(e[2]-t[2])*u];i.line(c,d,r,a,l),c=d}}function Wd(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],a=u=>r.map(([d,h,m])=>t(u*h*e,m*e,d*e)),l=a(1),c=a(-1),o=r.map(([u,d])=>t(0,(.05+(u>2.5?.5:0))*e,u*e*.92));i.fc=(n.S||{}).hull||n.ink;for(let u=0;u<4;u++)i.quad(l[u],l[u+1],o[u+1],o[u],s).quad(c[u],c[u+1],o[u+1],o[u],s).quad(l[u],l[u+1],c[u+1],c[u],s);i.fc=null;for(let u of[l,c,o])i.poly(u,n.ink,!1,s,1.1);for(let u=0;u<4;u++)i.line(l[u],o[u],n.ink,s).line(c[u],o[u],n.ink,s);i.line(l[0],c[0],n.ink,s),Ce(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),o[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function Yd(i,t,e,n,s){for(let r=0;r<=e;r++)for(let a=0;a<=e;a++)i.line(t((r-e/2)*n,0,(a-e/2)*n),t((r-e/2)*n,e*n,(a-e/2)*n),s,0,1.2),a&&(i.line(t(-e/2*n,a*n,(r-e/2)*n),t(e/2*n,a*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,a*n,-e/2*n),t((r-e/2)*n,a*n,e/2*n),s,0,1.2))}function qd(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);Ce(i,t,s,.46,0,.5,.05,.2,e)}}function Qd(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=yr(i,e),i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function jd(i,t,e,n,s){let c=(o,u)=>[[-8.4,o,u],[8.4,o,u]];for(let o of[-1.35,1.35]){for(let u of[.6,1.5,2.5,3.1])i(t(...c(u,o)[0]),t(...c(u,o)[1]),e,u===3.1||u===.6?1.5:.9,0);for(let u=0;u<=8;u++){let d=-8.4+u*8.4/4;i(t(d,u%8?1.5:.6,o),t(d,u%8?2.5:3.1,o),u%8?n:e,1.2,u%8?s:0)}for(let u of[-4.2,4.2])i(t(u-.6,.6,o),t(u-.6,2.6,o),e,1,0),i(t(u+.6,.6,o),t(u+.6,2.6,o),e,1,0);for(let u of[-6,6])for(let d=0;d<10;d++)i(t(u+Math.cos(d/10*Pn)*.42,.42+Math.sin(d/10*Pn)*.42,o),t(u+Math.cos((d+1)/10*Pn)*.42,.42+Math.sin((d+1)/10*Pn)*.42,o),e,.9,0)}for(let o of[-8.4,8.4])for(let u of[.6,1.4,2.6,3.1])i(t(o,u,-1.35),t(o,u,1.35),e,1.2,0)}function Jd(i,t,e,n){let s=e.S||{},r=1.35,a=8.4,l=s.train||e.ink,c=(o,u,d,h,m,g,M)=>Re(i,[t(u,h,o),t(d,h,o),t(d,m,o),t(u,m,o)],g,n,M);fn(i,l,()=>{for(let[o,u,d,h]of[[[-a,.6,r],[a,.6,r],[a,3.1,r],[-a,3.1,r]],[[-a,.6,-r],[a,.6,-r],[a,3.1,-r],[-a,3.1,-r]],[[-a,.6,-r],[-a,.6,r],[-a,3.1,r],[-a,3.1,-r]],[[a,.6,-r],[a,.6,r],[a,3.1,r],[a,3.1,-r]],[[-a,.6,-r],[a,.6,-r],[a,.6,r],[-a,.6,r]]])i.quad(t(...o),t(...u),t(...d),t(...h))}),fn(i,s.trainTop||e.dim,()=>i.quad(t(-a,3.12,-r),t(a,3.12,-r),t(a,3.12,r),t(-a,3.12,r)));for(let o of[1,-1]){let u=o*(r+.03);c(u,-a,a,.95,1.2,e.warm);for(let d=0;d<8;d++){let h=-a+d*a/4;c(u,h+.25,h+a/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let d of[-4.2,4.2])c(u+o*.01,d-.6,d+.6,.65,2.6,s.door||e.dim);for(let d of[-6,6])Li(i,(h,m)=>t(d+h,.42+m,u),.42,10,s.tire||e.bg);Re(i,[t(o*(a+.03),1.5,-1.1),t(o*(a+.03),1.5,1.1),t(o*(a+.03),2.6,1.1),t(o*(a+.03),2.6,-1.1)],s.glass||e.dim);for(let d of[-.85,.85])Li(i,(h,m)=>t(o*(a+.04),1.05+m,d+h),.16,8,s.light||e.lamp,n,1)}}var vi=Math.PI*2,Zd=56,Bi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Sy(i){let t=new Map,e=(d,h,m)=>{let g=d===5||d===7?"all"+d:Math.floor(h/Zd)+","+Math.floor(m/Zd),M=t.get(g);return M||(M=new nn,M.box3=new fi,M.all=g[0]==="a",M.sky=d===5,t.set(g,M)),M},n=new st,{p:s,pg:r,a,b:l,c,g:o}=i,u=Object.keys(i).filter(d=>d!=="p"&&!["a","b","c"].includes(d)&&Array.isArray(i[d])&&s.length&&i[d].length===s.length);for(let d=0;d<r.length;d+=3){let h=d*3,m=e(r[d],(s[h]+s[h+3]+s[h+6])/3,(s[h+2]+s[h+5]+s[h+8])/3);for(let g=0;g<9;g++)m.p.push(s[h+g]);for(let g of u)for(let M=0;M<9;M++)m[g].push(i[g][h+M]);m.pg.push(r[d],r[d],r[d]);for(let g=0;g<9;g+=3)m.box3.expandByPoint(n.set(s[h+g],s[h+g+1],s[h+g+2]))}for(let d=0;d<a.length;d+=3){let h=d/3*2,m=e(o[h],(a[d]+l[d])/2,(a[d+2]+l[d+2])/2);m.a.push(a[d],a[d+1],a[d+2]),m.b.push(l[d],l[d+1],l[d+2]),m.c.push(c[d],c[d+1],c[d+2]),m.g.push(o[h],o[h+1]),m.box3.expandByPoint(n.set(a[d],a[d+1],a[d+2])).expandByPoint(n.set(l[d],l[d+1],l[d+2]))}return[...t.values()]}var Zh=class{constructor(t){let e=new nn,n=[0,-999,0];for(let r=0;r<t;r++)e.tri(n,n,n);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(ca);this.mesh.frustumCulled=!1,this.mesh.material.side=xe,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,n){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,a=this.c.array,l=this.fc,c=this.glow?2:0;for(let o=0;o<3;o++)r[s+o]=t[o],r[s+3+o]=e[o],r[s+6+o]=n[o],a[s+o]=a[s+3+o]=a[s+6+o]=l[o]+c;return this}quad(t,e,n,s){return this.tri(t,e,n).tri(t,n,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function $d(i,t={}){let e=i.pal,n=new Be,s=[],r=[],a=new xr(14e3),l=new Zh(9e3),c=[0,0,0,0,0,Ee?7:1,1,1],o=()=>{_e.uBg.value.setRGB(...e.bg,Xi),_e.uTop.value.setRGB(...e.top,Xi),_e.uFog.value=e.fog,_e.uDay.value=e.day};o(),n.add(Ud());let u=(f,_,S)=>{for(let E of Sy(f.sort())){let B=E.mesh(Object.assign({still:1},S)),z=E.box3.getBoundingSphere(new Yi);z.radius+=3;for(let H of B.children)H.material.side=xe,E.sky&&(H.material.uniforms.uFog={value:4e-4}),!E.all&&(H.geometry.boundingSphere=z,H.frustumCulled=!0);n.add(B),E.all?i.water==null&&r.push(B):s.push({G:B,s:z,far:_})}},d=e.reach||3.6/e.fog;u(i.frame,d),i.fine&&u(i.fine,e.fine||90),i.weed&&u(i.weed,d,{sway:i.weedBase});let h=(i.mills||[]).map(f=>{let _=f.frame.sort().mesh();return _.lines.material.side=xe,_.position.set(f.x,f.y,f.z),_.rotation.order="YXZ",_.rotation.y=f.yaw||0,n.add(_),{G:_,m:f}});a.mesh.material.side=xe,n.add(a.mesh,l.root);let m=f=>{l.glow=1,f(),l.glow=0},g={tri:(...f)=>(m(()=>l.tri(...f)),g),quad:(...f)=>(m(()=>l.quad(...f)),g),get fc(){return l.fc},set fc(f){l.fc=f},line(){return g},poly(){return g}},M=(f,_,S,E)=>a.line(f,_,S,E),x=(f,_,S,E,B)=>{let z=f(_,0);for(let H=1;H<=S;H++){let U=H/S*vi,F=f(Math.cos(U)*_,Math.sin(U)*_);M(z,F,E,B),z=F}},p=(f,_,S)=>(E,B,z)=>[f+E,_+(z||0),S+B],w=(f,_,S,E)=>{let B=Math.cos(E),z=Math.sin(E);return(H,U,F)=>[f+H*B+(F||0)*z,_+U,S-H*z+(F||0)*B]};function D(f,_,S,E){let B=f.wake==null?1:f.wake,z=Bi(e.bg,f.col||e.lamp,.25+.75*B),H=f.y+(f.float?0:1.2)+2.6*S,U=.42+.06*Math.sin(E*2+_),F=b=>(L,R)=>[f.x+L*Math.cos(b),H+R,f.z+L*Math.sin(b)],y=.9+4*B+S*34;fn(g,z,()=>{let b=U*.86,L=R=>[f.x+Math.cos(E*.5+R*vi/6)*b,H,f.z+Math.sin(E*.5+R*vi/6)*b];for(let R=0;R<6;R++)g.tri(L(R),L(R+1),[f.x,H+U*1.25,f.z]).tri(L(R),L(R+1),[f.x,H-U*1.25,f.z])});{let b=1.3+.5*(E*.5%1);Di(g,p(f.x,f.y+(f.float?-1:.1),f.z),b-.07,b+.07,0,24,z)}if(Ne(g,[f.x,H+U*1.25,f.z],[f.x,H+y,f.z],.05+.13*S,Bi(e.bg,z,.35+.65*S),0,6),!!Ee){for(let b=0;b<3;b++)x(F(E*.5+b*vi/6),U,14,z,1.8);x(p(f.x,f.y+(f.float?-1:.1),f.z),1.3+.5*(E*.5%1),20,z,1);for(let[b,L]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])M([f.x+b,H+.6,f.z+L],[f.x+b,H+y,f.z+L],Bi(e.bg,z,.35+.65*S),1+S)}}function T(f,_,S){let E=Bi(e.S&&e.S.gate||e.ink,e.lamp,_),B=f.up?p(f.x,f.y,f.z):w(f.x,f.y+f.r*.96,f.z,f.yaw),z=_>.5?g:l;Di(z,B,f.r*.93,f.r*1.03,.5,40,E);for(let H=0;H<12;H++){let U=H/12*vi+S*(.1+_*.5),F=(y,b)=>B(Math.cos(U+b)*y,Math.sin(U+b)*y);Re(z,[F(f.r*1.06,-.05),F(f.r*1.16,0),F(f.r*1.06,.05)],E)}if(_>.05)for(let H=0;H<5;H++){let U=f.r*.92*((H/5+S*.12)%1);Di(g,B,Math.max(0,U-.05),U,0,30,Bi(e.bg,E,_))}if(Ee){for(let H=0;H<3;H++)x(B,f.r*(1-H*.07),40,E,1.6-H*.3);for(let H=0;H<12;H++){let U=H/12*vi+S*(.1+_*.5),F=Math.cos(U),y=Math.sin(U);M(B(F*f.r,y*f.r),B(F*f.r*1.12,y*f.r*1.12),E,1.6)}if(_>.05)for(let H=0;H<5;H++)x(B,f.r*((H/5+S*.12)%1),30,Bi(e.bg,E,_),.9)}}let C=t.props===!1?[]:i.props.map(f=>{let _=new nn,S=f.col||e.lamp;if(f.r){let B=(z,H)=>{let U=Math.PI*z/6,F=vi*H/10;return[Math.sin(U)*Math.cos(F)*f.r,Math.cos(U)*f.r,Math.sin(U)*Math.sin(F)*f.r]};_.fc=S;for(let z=0;z<6;z++)for(let H=0;H<10;H++)_.quad(B(z,H),B(z,H+1),B(z+1,H+1),B(z+1,H));for(let z of[(H,U)=>[H,U,0],(H,U)=>[0,H,U],(H,U)=>[H,0,U]])_.ring(z,f.r*1.005,16,S,0,1.2)}else if(f.cone)_.tube(0,-f.hy,0,f.hx*1.2,.03,f.hy*2,8,S,{w:1.1}).ring((B,z)=>[B,-f.hy*.1,z],f.hx*.7,8,S,0,1.4);else if(_.fc=S,_.box(0,-f.hy,0,f.hx*2,f.hy*2,f.hz*2,0,S,{w:1.2}),f.hx>.3)for(let B of[f.hz,-f.hz])_.line([-f.hx,-f.hy,B],[f.hx,f.hy,B],S);let E=_.sort().mesh();return E.lines.material.side=xe,E.matrixAutoUpdate=!1,n.add(E),E}),A=new mn,v=new st,P=new st(1,1,1);function k(f,_){if(f.r)_.matrix.compose(v.set(...f.c),A.set(...f.rot),P);else{let[S,E,B,z]=i.P.basis(f);_.matrix.set(S[0],E[0],B[0],z[0],S[1],E[1],B[1],z[1],S[2],E[2],B[2],z[2],0,0,0,1)}_.matrixWorldNeedsUpdate=!0}let O=(f,_,S)=>Math.abs(f-W.x)+Math.abs(_-W.z)<S,W=new st;function Y(f,_){let S=_*(f.v||.06),E=(f.x||0)+Math.cos(S)*f.r,B=(f.z||0)+Math.sin(S)*f.r,z=f.y+Math.sin(_*.2)*3,H=f.k||1,U=Math.cos(-S),F=Math.sin(-S),y=(et,rt,ut)=>[E+et*U+ut*F,z+rt,B-et*F+ut*U],b=16,L=et=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+et*.94)),.75)*(1-et*.45),R=et=>H*Math.sin(_*.9-et*3)*1.2*et*et,I=19*H,N=e.S&&e.S.whale||e.whale,q=e.S&&e.S.belly||e.whale,K=null;for(let et=0;et<=b;et++){let rt=et/b,ut=I*(.45-rt),at=Math.max(.12,L(rt)),mt=[];for(let ft=0;ft<12;ft++){let _t=ft/12*vi;mt.push(y(Math.cos(_t)*at,Math.sin(_t)*at*.86+R(rt),ut))}if(K)for(let ft=0;ft<12;ft++){l.fc=ft>6&&ft<11?q:N;let _t=(ft+1)%12;l.quad(K[ft],K[_t],mt[_t],mt[ft])}if(Ee)for(let ft=0;ft<12;ft++)M(mt[ft],mt[(ft+1)%12],e.whale,.8),K&&ft%2===0&&M(K[ft],mt[ft],e.whale,1);K=mt}let V=R(1),tt=V+Math.sin(_*.9-3.4)*1.3*H,J=-I*.55;l.fc=N;for(let et of[1,-1]){let rt=Math.sin(_*.7)*.8;if(l.quad(y(0,V,J),y(et*3.4*H,tt,J-2.6*H),y(et*2.6*H,tt,J-1.6*H),y(0,tt*.6+V*.4,J-1.2*H)).quad(y(et*2.2*H,-1*H,I*.2),y(et*5.6*H,(-2+rt)*H,I*.05),y(et*4.6*H,(-2+rt)*H,-I*.03),y(et*2.2*H,-1*H,I*.1)),!Ee)continue;a.poly([y(0,V,J),y(et*3.4*H,tt,J-2.6*H),y(et*2.6*H,tt,J-1.6*H),y(0,tt*.6+V*.4,J-1.2*H)],e.whale,0,1.2);let ut=Math.sin(_*.7)*.8;a.poly([y(et*2.2*H,-1*H,I*.2),y(et*5.6*H,(-2+ut)*H,I*.05),y(et*4.6*H,(-2+ut)*H,-I*.03),y(et*2.2*H,-1*H,I*.1)],e.whale,0,1.2)}}function Q(f,_){let S=.5+.5*Math.sin(_*1.3+f.p),E=f.y+Math.sin(_*.4+f.p)*1.2,B=f.r*(.86+.2*S),z=f.r*(.95-.25*S),H=e.jelly,U=[[1,0],[.82,.5],[.45,.85],[0,1]],F=(y,b)=>{let L=b/14*vi;return[f.x+Math.cos(L)*B*U[y][0],E+z*U[y][1],f.z+Math.sin(L)*B*U[y][0]]};if(fn(g,H,()=>{for(let y=0;y<3;y++){l.fc=Bi(e.bg,H,.5+y*.18);for(let b=0;b<14;b++)g.quad(F(y,b),F(y,b+1),F(y+1,b+1),F(y+1,b))}}),Ee)for(let[y,b]of[[1,0],[.82,.5],[.45,.85]])x(p(f.x,E+z*b,f.z),B*y,14,H,1);for(let y=0;y<7;y++){let b=y/7*vi,L=Math.cos(b),R=Math.sin(b);Ee&&a.poly([[f.x,E+z,f.z],[f.x+L*B*.45,E+z*.85,f.z+R*B*.45],[f.x+L*B*.82,E+z*.5,f.z+R*B*.82],[f.x+L*B,E,f.z+R*B]],H,0,.8);let I=[];for(let N=0;N<=5;N++)I.push([f.x+L*B*(1-N*.1)+Math.sin(_*1.1+N+y)*.12*N,E-N*f.r*.5,f.z+R*B*(1-N*.1)+Math.cos(_*.9+N+y)*.12*N]);a.poly(I,Bi(e.bg,H,.7),0,Ee?.6:1.6)}}function Z(f,_){for(let S=0;S<f.n;S++){let E=f.a+_*f.v+S*.09+Math.sin(S*7)*.05,B=f.r+Math.sin(S*3.7)*1.8,z=(f.x||0)+Math.cos(E)*B,H=(f.z||0)+Math.sin(E)*B,U=f.y+Math.sin(S*5.1)*1.4+Math.sin(_+S)*.2,F=-Math.sin(E),y=Math.cos(E),b=.38,L=Math.sin(_*9+S)*.12,R=(I,N,q)=>[z+F*I+Math.cos(E)*q,U+N,H+y*I+Math.sin(E)*q];if(!Ee){let I=R(b,0,0),N=R(0,.17,0),q=R(0,-.17,0),K=R(-b*.7,0,L);l.fc=S%5?e.fish:e.warm;for(let V of[.07,-.07]){let tt=R(.05,0,V);l.tri(I,N,tt).tri(N,K,tt).tri(K,q,tt).tri(q,I,tt)}l.tri(K,R(-b*1.2,.15,L*2),R(-b*1.2,-.15,L*2));continue}a.poly([R(b,0,0),R(0,.16,0),R(-b*.7,0,L),R(-b*1.2,.15,L*2),R(-b*1.2,-.15,L*2),R(-b*.7,0,L),R(0,-.16,0),R(b,0,0)],e.fish,0,1)}}return{root:n,live:a,parts:s,lit:c,tick(f,_,S,E,B,z=f){o(),_e.uT.value=f,W.copy(S.position);let H=Math.min(1,_*1.6);for(let F=0;F<3;F++)c[F+1]+=((E.includes(F)?1:0)-c[F+1])*H;let U=E.length>0;c[4]+=((U||!i.lights.length?1:0)-c[4])*H,_e.uLit.value=c;for(let F of s)F.G.visible=B?F.far>95:W.distanceTo(F.s.center)-F.s.radius<F.far;for(let F of r)F.visible=!B;for(let{G:F,m:y}of h)F.rotation.z=f*(y.v||.5);i.tick&&i.tick(f,_),a.begin(),l.begin(),i.lights.forEach((F,y)=>D(F,y,c[y+1],f)),i.gate&&!i.gate.hide&&T(i.gate,c[4],f);for(let F of i.rings||[])if(O(F.x,F.z,160)){let y=w(F.x,F.y,F.z,F.yaw);for(let b=0;b<3;b++){let L=F.r*(1-.12*((f*.8+b/3)%1));Di(g,y,L-.06,L,b?0:.16,28,e.lamp)}if(Ee)for(let b=0;b<3;b++)x(y,F.r*(1-.12*((f*.8+b/3)%1)),26,e.lamp,1.4)}if(C.forEach((F,y)=>{let b=i.props[y];F.visible=O(b.c[0],b.c[2],110),F.visible&&k(b,F)}),i.whale)for(let F of[].concat(i.whale))Y(F,f);for(let F of i.jelly||[])O(F.x,F.z,110)&&Q(F,f);for(let F of i.fish||[])Z(F,f);i.draw&&i.draw(a,z,e,{ring:x,flat:p,face:w,near:O,mix:Bi,fill:l,shine:g,dev:Ee}),a.end(),l.end()},dispose(){n.traverse(f=>{f.geometry&&f.geometry.dispose(),f.material&&f.material.dispose()}),n.removeFromParent()}}}var t0={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6};function e0(i){let t=new Be,e=new Jr(.86,1,40),n=[],s=new st;t.visible=!!i.echo;let r=a=>n[a]||(n[a]=(()=>{let l=new be(e,new rr({transparent:!0,depthWrite:!1,side:xe}));return l.layers.set(1),l.renderOrder=3,t.add(l),l})());return{root:t,tick(a){if(!i.echo)return;let l=0,c=(o,u,d,h)=>{let m=r(l++),g=o.r||Math.max(o.hx,o.hy,o.hz);m.visible=!0,m.position.set(...o.c),m.quaternion.copy(a.quaternion),m.scale.setScalar(g*u),m.material.opacity=d,m.material.color.set(h)};for(let o of i.echo.list){let u=1-(o.t-i.t)/t0.DELAY;c(o.o,3-1.7*u,.25+.55*u,"#3f7bff")}for(let o of i.echo.fx){let u=(i.t-o.t)/.9;c(o.o,1.2+(o.both?6:o.no?.6:2.6)*u,.9*(1-u),o.both?"#ffffff":o.no?"#8a93a8":"#7fb0ff")}for(;l<n.length;l++)n[l].visible=!1},dispose(){e.dispose();for(let a of n)a.material.dispose();t.removeFromParent()}}}var xa={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",on:"run",half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",on:"bike",half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var va={scooter:.42};var Mr=Math.PI*2,ya=sn("#23262d"),ts=sn("#8b929c"),n0=sn("#d9dee4"),Ty=sn("#ff4a3a"),Ey=sn("#fff0c4"),i0={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(sn),ferry:["#b98f5e","#8d9a76","#a5838c"].map(sn)},s0=(i,t)=>i.map(e=>e*t);function In(i,t,e,n=10,s=.6,r){i.fc=e,i.glow=!!r;let a=t.map(l=>Array.from({length:n},(c,o)=>{let u=(o+.5)/n*Mr,d=Math.cos(u),h=Math.sin(u),m=Math.sign(d)*Math.abs(d)**s*l.a,g=Math.sign(h)*Math.abs(h)**s*l.b,M=l.u||[1,0,0],x=l.v||[0,1,0];return l.at.map((p,w)=>p+M[w]*m+x[w]*g)}));for(let l=0;l<a.length-1;l++)for(let c=0;c<n;c++)i.quad(a[l][c],a[l][(c+1)%n],a[l+1][(c+1)%n],a[l+1][c]);for(let[l,c]of[[a[0],t[0]],[a[a.length-1],t[t.length-1]]])for(let o=0;o<n;o++)i.tri(c.at,l[o],l[(o+1)%n]);return i.glow=!1,i}function Hn(i,t,e,n,s,r=6,a){let l=e.map((M,x)=>M-t[x]),c=Math.hypot(...l)||1,o=l.map(M=>M/c),u=Math.abs(o[1])>.9?[1,0,0]:[0,1,0],d=[u[1]*o[2]-u[2]*o[1],u[2]*o[0]-u[0]*o[2],u[0]*o[1]-u[1]*o[0]],h=Math.hypot(...d),m=d.map(M=>M/h),g=[o[1]*m[2]-o[2]*m[1],o[2]*m[0]-o[0]*m[2],o[0]*m[1]-o[1]*m[0]];return In(i,[{at:t,a:n,b:n,u:m,v:g},{at:e,a:n,b:n,u:m,v:g}],s,r,1,a)}function $h(i,t,e,n,s,r=18,a){i.fc=s,i.glow=!!a;let l=(o,u,d)=>{let h=o/r*Mr;return[d,Math.cos(h)*u,Math.sin(h)*u]},c=[[t,-e*.3],[t,e*.3],[t-n*.35,e*.5],[t-n,e*.42],[t-n,-e*.42],[t-n*.35,-e*.5]];for(let o=0;o<r;o++)for(let u=0;u<6;u++){let[d,h]=c[u],[m,g]=c[(u+1)%6];i.quad(l(o,d,h),l(o,m,g),l(o+1,m,g),l(o+1,d,h))}return i.glow=!1,i}var Ry={scooter(i){let t=new nn,e=new nn,n=new nn,s=xa.scooter.half[1],r=u=>u-s,a=s0(i,.62);In(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],ya,10,.5);let l=[0,.3,.95];In(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:l},{at:[0,r(.45),.37],a:.2,b:.05,v:l},{at:[0,r(.7),.31],a:.19,b:.055,v:l},{at:[0,r(.86),.26],a:.1,b:.045,v:l}],i,12,.55),In(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],i,12,.6),In(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],sn("#4a3a33"),12,.6);for(let u of[1,-1])Hn(t,[u*.075,r(.3),-.3],[u*.075,r(.22),-.6],.028,ts);In(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],Ty,8,.6,!0);for(let u of[1,-1])Hn(t,[u*.09,r(.72),-.6],[u*.09,r(.74),-.88],.012,ts,5);Hn(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,ts,5),Hn(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,ts,5);let c=u=>u-va.scooter;Hn(e,[0,r(.86),c(.25)],[0,r(.99),c(.21)],.045,a,8);for(let u of[1,-1])Hn(e,[0,r(.985),c(.21)],[u*.18,r(.985),c(.19)],.017,ts),Hn(e,[u*.18,r(.985),c(.19)],[u*.31,r(.965),c(.155)],.02,ya),Hn(e,[u*.2,r(.99),c(.2)],[u*.25,r(1.13),c(.23)],.007,ts,5),In(e,[{at:[u*.26,r(1.17),c(.24)],a:.055,b:.036},{at:[u*.26,r(1.17),c(.215)],a:.055,b:.036}],ya,8,.8),Hn(e,[u*.075,r(.22),.64-va.scooter],[u*.07,r(.5),c(.48)],.022,ts);In(e,[{at:[0,r(.93),c(.2)],a:.1,b:.06},{at:[0,r(.95),c(.3)],a:.1,b:.065},{at:[0,r(.94),c(.345)],a:.075,b:.05}],i,10,.75),In(e,[{at:[0,r(.94),c(.34)],a:.062,b:.042},{at:[0,r(.94),c(.362)],a:.05,b:.034}],Ey,10,.9,!0),e.fc=i;let o=(u,d,h)=>[h,r(.22)+Math.cos(u)*d,c(.64)+Math.sin(u)*d];for(let u=0;u<7;u++){let d=-1.35+u*.3,h=d+.3;e.quad(o(d,.255,-.07),o(d,.255,.07),o(h,.255,.07),o(h,.255,-.07));for(let m of[1,-1])e.quad(o(d,.255,m*.07),o(d,.2,m*.075),o(h,.2,m*.075),o(h,.255,m*.07))}$h(n,.22,.1,.07,ya),$h(n,.15,.06,.02,n0,14);for(let u=0;u<5;u++){let d=u/5*Mr;Hn(n,[0,0,0],[0,Math.cos(d)*.14,Math.sin(d)*.14],.016,n0,5)}return Hn(n,[-.075,0,0],[.075,0,0],.03,ts,8),{body:t,front:e,hub:[0,0,va.scooter],turn:n,wheels:[[0,.22-s,.64-va.scooter,1],[0,.22-s,-.6,0]]}},ferry(i){let t=new nn,e=new nn,[n,s,r]=xa.ferry.half,a=sn("#7fe6c8"),l=sn("#a9b0ad"),c=[0,0,1];In(t,[{at:[0,-s,0],a:n*.72,b:r*.78,v:c},{at:[0,-s*.2,0],a:n,b:r,v:c},{at:[0,s*.7,0],a:n,b:r,v:c}],l,20,.4);for(let o=0;o<9;o++){let u=(o-4)*.232,d=s0(i,o%3===0?.86:o%3===1?1:.94),h=r*(Math.abs(o-4)===4?.8:.93);t.fc=d,t.box(u,s*.7,0,.222,s*.3+.004,h*2,0)}for(let o of[1,-1]){for(let u of[1,-1]){let d=[o*(n-.1),s,u*(r-.32)];In(t,[{at:d,a:.07,b:.07,v:c},{at:[d[0],s+.34,d[2]],a:.05,b:.05,v:c}],l,6,1),In(t,[{at:[d[0],s+.36,d[2]],a:.015,b:.015,v:c},{at:[d[0],s+.45,d[2]],a:.055,b:.055,v:c},{at:[d[0],s+.58,d[2]],a:.008,b:.008,v:c}],a,6,1,!0)}Hn(t,[o*(n-.1),s+.27,r-.32],[o*(n-.1),s+.27,-r+.32],.018,sn("#8a6f52"))}$h(e,.62,.05,.09,a,24,!0);for(let o=0;o<6;o++){let u=o/6*Mr;In(e,[{at:[0,Math.cos(u)*.42,Math.sin(u)*.42],a:.02,b:.05},{at:[0,Math.cos(u)*.52,Math.sin(u)*.52],a:.02,b:.05}],a,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function Cy(i){let t=new nn,e=14,n=6,s=(r,a,l)=>{let c=r/e*Mr,o=a/n*1.95;return[Math.sin(c)*Math.sin(o)*.15*l,Math.cos(o)*.148*l,Math.cos(c)*Math.sin(o)*(Math.cos(c)<0?.178:.162)*l]};for(let r=0;r<e;r++)for(let a=0;a<n;a++){let l=(r+.5)/e*Mr,c=Math.cos(l)>.35;c&&a>=4||(t.fc=a===3&&c?ya:i,t.quad(s(r,a,1),s(r+1,a,1),s(r+1,a+1,1),s(r,a+1,1)))}return t}function r0(i){let t=new Be,e=i.w.vehicles||[],n=new pe,s=new Map,r=new st,a=new st,l=new st,c=u=>{let d=u.mesh({cull:!0});return d.lines.visible=u.a.length>0,d.children[0].geometry.computeBoundingSphere(),d.children[0].geometry.boundingSphere.radius*=1.3,d},o=e.map(u=>{let d=i0[u.ride][u.paint%i0[u.ride].length],h=Ry[u.ride](d),m=new Be,g=new Be,M=[];m.matrixAutoUpdate=!1,m.add(c(h.body)),h.front&&(g.add(c(h.front)),g.position.set(...h.hub),m.add(g));let x=c(h.turn);return h.wheels.forEach(([p,w,D,T],C)=>{let A=C?x.clone():x;A.position.set(p,w,D),A.rotation.order="YZX",h.flat&&(A.rotation.z=Math.PI/2),(T?g:m).add(A),M.push(A)}),t.add(m),{o:u,m:h,g:m,front:g,spins:M,col:d,turn:0}});return{root:t,items:o,tick(u,d,h,m){for(let T of o){let{o:C,g:A,m:v}=T,P=i.ride&&i.ride.o===C;if(A.visible=Math.abs(C.c[0]-m.position.x)+Math.abs(C.c[2]-m.position.z)<170,!A.visible)continue;let[k,O,W,Y]=i.w.P.basis(C);A.matrix.set(k[0],O[0],W[0],Y[0],k[1],O[1],W[1],Y[1],k[2],O[2],W[2],Y[2],0,0,0,1),A.matrixWorldNeedsUpdate=!0,T.front.rotation.y=C.steer,T.turn+=d*(v.flat?P?1.6:.25:0);for(let Q of T.spins)Q.rotation.x=v.flat?T.turn:C.spin}let g=i.ride&&i.ride.o.ride==="scooter"&&h;for(let T of s.values())T.visible=!1;if(!g)return;let M=i.ride.o.paint;if(!s.has(M)){let T=c(Cy(o.find(C=>C.o===i.ride.o).col));T.matrixAutoUpdate=!1,s.set(M,T),t.add(T)}let x=s.get(M);a.copy(h.bone("head")),l.copy(h.bone("neck")),r.copy(a).sub(l).normalize();let p=i.b.yaw,w=new st(Math.sin(p),0,Math.cos(p));w.addScaledVector(r,-w.dot(r)).normalize();let D=new st().crossVectors(r,w);x.matrix.makeBasis(D,r,w).setPosition(a.x+r.x*.1-w.x*.004,a.y+r.y*.1,a.z+r.z*.1-w.z*.004),x.matrixWorldNeedsUpdate=!0,x.visible=i.ride.t>.25},dispose(){t.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose()}),t.removeFromParent()}}}function a0(i){let t=new Bl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Gr,n=new ln(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,a=new hn(r,r,{depthTexture:new Zn(r,r,Cn)}),l=new lr(-s,s,s,-s,1,260),c=new st,o=new st,u=new st,d=new st(0,1,0),h=_e.uLamp.value,m={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},g=f=>Object.assign({},m[f.mode==="swim"?"sea":f.pal.day?"day":"night"],f.pal.light);function M(f){_e.uSun.value.set(...f.sun).normalize(),_e.uSunC.value.set(...f.c),_e.uSkyC.value.set(...f.sky),_e.uGndC.value.set(...f.gnd)}function x(f){let _=_e.uSun.value,S=s*2/r;o.crossVectors(d,_).normalize(),u.crossVectors(_,o),c.set(f.x,f.y,f.z);let E=Math.round(c.dot(o)/S)*S,B=Math.round(c.dot(u)/S)*S,z=c.dot(_);c.set(0,0,0).addScaledVector(o,E).addScaledVector(u,B).addScaledVector(_,z),l.position.copy(c).addScaledVector(_,130),l.up.set(0,1,0),l.lookAt(c),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),_e.uShOn.value=0,_e.uSh.value=Bd,t.setRenderTarget(a),t.clear(),t.render(e,l),t.setRenderTarget(null),_e.uShM.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),_e.uSh.value=a.depthTexture,_e.uShOn.value=1}function p(f,_){let S=(f.lamps||[]).map(E=>[Math.hypot(E[0]-_.x,E[2]-_.z),E]).sort((E,B)=>E[0]-B[0]);for(let E=0;E<6;E++){let B=S[E];B?h[E].set(...B[1],1.1*Math.min(1,Math.max(0,(70-B[0])/15))):h[E].set(0,-999,0,0)}}let w=null,D=null,T=null,C=null,A=null,v=null,P=1.5;function k(f){T&&T.dispose(),T=$d(f.w),e.add(T.root),w&&w.dispose(),w=r0(f),e.add(w.root),D&&D.dispose(),D=e0(f),e.add(D.root),C=f.w.pal,M(g(f.w)),v&&Y(null),A&&O(A,C)}let O=(f,_)=>{f.look.uInk.value.setRGB(..._.hero),f.look.uBg.value.setRGB(..._.bg),f.look.uFace?f.look.uFace.value=.32:f.look.uTint.value=_.day?.25:1,f.bikeMat.color.setRGB(..._.lamp,ke)};function W(f){A&&e.remove(A.root),A=f,e.add(f.root),C&&O(f,C)}function Y(f){v&&e.remove(v.root),v=f,f&&(e.add(f.root),O(f,C))}function Q(f,_,S,E){T.tick(S,E,n,_.lit,!1,f.space.time),w.tick(S,E,A,n),D.tick(n),Ee||(p(f.w,f.b),x(f.b)),t.render(e,n)}return{gl:t,cam:n,world:k,base:g,light:M,meet:Y,setHero:W,draw:Q,size:(f,_,S)=>{P=Math.min(S,window.devicePixelRatio||1),t.setPixelRatio(P),t.setSize(f,_,!1),n.aspect=f/_,_e.uRes.value.set(f/2,_/2),_e.uPx.value=.62}}}var tu=(i,t,e)=>Math.max(t,Math.min(e,i)),eu=i=>Math.atan2(Math.sin(i),Math.cos(i)),_a=(i,t)=>1-Math.exp(-i/t),nu=(i,t,e)=>i+(t-i)*e,Py={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Ol=.17;function o0(){let i={mid:null,yaw:0,pitch:Ol,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=Ol,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=eu(i.yaw+t),i.pitch=tu(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-Ol,a=Math.cos(r),l=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],c=Math.hypot(...l);return c>1&&(l=l.map(o=>o/c)),{x:l[0],y:l[1],z:l[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=eu(i.yaw+tu(eu(t.yaw-i.yaw),-1.4,1.4)*_a(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(Ol-i.pitch)*_a(n,1.6))),i.y=t.air||t.mode==="swim"?nu(i.y,t.y,_a(n,.08)):nu(i.y,t.y,_a(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,l=t.aspect<1,c=a.ride&&e.ride?e.ride.K.far:Py[a.mode],o=tu((a.v-6)/10,0,1),u=i.yaw,d=i.pitch,h=(l?c[1]:c[0])+o*1.2;s&&(u=a.yaw+2.5+Math.sin(r*.13)*.35,d=.06,h=l?5.6:5),i.mid&&!s&&(h=l?4.5:3.1);let m=i.mid&&!s?[i.mid.x,i.mid.y+(l?1:1.12),i.mid.z]:[a.x,i.y+c[2],a.z],g=Math.cos(d),M=[m[0]-Math.sin(u)*g*h,m[1]+.3+Math.sin(d)*h,m[2]-Math.cos(u)*g*h],x=Math.min(e.w.P.clear(m,M),e.space.sight(m,M));i.k=Math.min(x,i.k+(x-i.k)*_a(n,.35));let p=m.map((D,T)=>nu(D,M[T],i.k));p[1]=Math.max(p[1],e.w.P.at(p[0],p[2])+.3),e.w.water!=null&&(p[1]=Math.max(p[1],e.w.water+.35)),t.position.set(...p);let w=[m[0]+Math.sin(u)*1.6,m[1]+.1,m[2]+Math.cos(u)*1.6];s&&(w=l?[m[0],m[1]-1.35,m[2]]:[m[0]+Math.cos(u)*1.55,m[1]-.1,m[2]-Math.sin(u)*1.55]),t.lookAt(...w),t.fov=(l?62:i.mid&&!s?46:52)+o*8,t.updateProjectionMatrix()},i}var gA=Un(kl()),xA=Un(l0()),vA=Un(c0()),yA=Un(h0()),_A=Un(u0()),MA=Un(f0()),wA=Un(d0());var ql=i=>new st(i[0],i[1],i[2]),Ln=(i,t,e,n)=>{let s=(r,a)=>{let l=r.clone().normalize(),c=a.clone().addScaledVector(l,-a.dot(l)).normalize();return new pe().makeBasis(l,c,new st().crossVectors(l,c))};return new mn().setFromRotationMatrix(s(ql(e),ql(n)).multiply(s(ql(i),ql(t)).transpose()))};function p0(i){let t=i.humanoid,e=w=>t.getNormalizedBoneNode(w),n=w=>t.getRawBoneNode(w),s=w=>w.getWorldPosition(new st);i.scene.updateMatrixWorld(!0);let r={};for(let w of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[w]=s(n(w));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,l=e("hips").position.clone(),c={},o=(w,D,T)=>{c[w]=D;let C=e(w);C&&C.quaternion.copy(T?c[T].clone().invert().multiply(D):D)},u=[1,0,0],d=[0,1,0],h=[0,0,1],m=w=>w.map(D=>-D),g=(w,D,T)=>w.map((C,A)=>C+(D[A]-C)*T),M=(w,D)=>w.map((T,C)=>T-D[C]),x=(w,D)=>[w[1]*D[2]-w[2]*D[1],w[2]*D[0]-w[0]*D[2],w[0]*D[1]-w[1]*D[0]];function p(w,D){o("hips",Ln(d,u,w.up,w.left)),o("spine",Ln(d,u,g(w.up,w.cu,.4),g(w.left,w.cl,.35)),"hips"),o("chest",Ln(d,u,g(w.up,w.cu,.8),g(w.left,w.cl,.7)),"spine"),o("upperChest",Ln(d,u,w.cu,w.cl),"chest");let T=x(w.hu,w.hf);o("neck",Ln(d,u,g(w.cu,w.hu,.5),g(w.cl,T,.5)),"upperChest"),o("head",Ln(d,u,w.hu,T),"neck");for(let[A,v,P]of[["left","L",1],["right","R",-1]]){let k=M(w["kn"+v],w["hi"+v]),O=M(w["an"+v],w["kn"+v]),W=w.left,Y=m(d);o(A+"UpperLeg",Ln(Y,u,k,W),"hips"),o(A+"LowerLeg",Ln(Y,u,O,W),A+"UpperLeg"),o(A+"Foot",Ln(h,d,w["fw"+v],m(w["so"+v])),A+"LowerLeg"),o(A+"Toes",Ln(h,d,w["tw"+v],g(m(w["so"+v]),d,.2)),A+"Foot");let Q=M(w["el"+v],w["sh"+v]),Z=w["fd"+v],f=[P,0,0],_=[0,-P,0],S=x(Q,Z);Math.hypot(...S)<.04&&(S=x(Q,w.cf));let E=Math.max(0,Q[1]/.25+.2)*.45,B=M(w["sh"+v],w.che),z=B[0]*w.cf[0]+B[1]*w.cf[1]+B[2]*w.cf[2],H=g(g(w.cl.map(L=>L*P),w.cu,E-.06+(D.br||0)*.1),w.cf,z*3.2);o(A+"Shoulder",Ln(f,h,H,w.cf),"upperChest"),o(A+"UpperArm",Ln(f,_,Q,S),A+"Shoulder"),o(A+"LowerArm",Ln(f,_,Z,S),A+"UpperArm"),o(A+"Hand",c[A+"LowerArm"].clone(),A+"LowerArm");let U=D.open?.12:1;for(let L of["Index","Middle","Ring","Little"])for(let[R,I]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let N=e(A+L+R);N&&N.rotation.set(0,0,-P*I*U)}let F=e(A+"ThumbMetacarpal"),y=e(A+"ThumbProximal"),b=e(A+"ThumbDistal");F&&F.rotation.set(0,P*.35*U,-P*.25*U),y&&y.rotation.set(0,P*.55*U,0),b&&b.rotation.set(0,P*.6*U,0)}let C=((w.hiL[1]+w.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(l.x+w.pel[0]*a,l.y+C-r.leftUpperLeg.y,l.z+w.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:p}}var m0=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var Iy=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Ly=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Dy=(i,t)=>{let e=0;for(let[n,s,r,a,l,c]of Iy){let o=Math.abs(t-n);o>180&&(o=360-o),e+=c*Math.exp(-Math.pow(o/s,2)-Math.pow((i-r)/(i>r?a:l),2))}return e};var g0=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Dy(t,Math.atan2(Math.abs(i)-.077,e-Ly(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*m0(.16,.26,t)*(1-m0(.56,.63,t))};var iu=Math.PI/2,ni=(i,t,e)=>Math.max(t,Math.min(e,i)),As=(i,t,e)=>(e=ni((e-i)/(t-i),0,1),e*e*(3-2*e)),jl=(i,t)=>Math.exp(-i*i/(2*t*t)),Ni=(i,t,e,n,s=1.4,r=0)=>(a,l)=>{let c=a-i[0],o=l-i[1],u=Math.hypot(c,o)||1e-9,d=t[0]-i[0],h=t[1]-i[1],m=Math.hypot(d,h),g=Math.acos(ni((c*d+o*h)/(u*m),-1,1))*57.3;if(g>=n||u>=m*s)return[0,0,0];let M=Math.cos(g/n*iu)**2,x=M*(u<m?Math.sin(u/m*iu)**1.5:Math.cos((u-m)/(m*(s-1))*iu)**1.2)*e*.001;return[-c/u*x,-o/u*x,u<m?r*.001*M*Math.sin(u/m*Math.PI):0]},gn=(i,t,e,n)=>(s,r)=>{let a=jl(s-i[0],t)*jl(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},es=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},By={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Ui=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ql=Ui.length,Fi=Object.fromEntries(Ui.map((i,t)=>[i,t])),su=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Ny=([i,t,e,n,s,r,a,l,c,o])=>{let u=Math.min(12.5,s*1e3),d=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),h=[.06,t-.016],m=[.058,r+.002];return{frontM:Ni([a*.8,l+.062],[a+.002,l],5.5,30,1.35),frontL:Ni([c-.004,o+.06],[c-.012,o+.002],5,34,1.35),corr:es(Ni([.002,l-.02],[a+.01,l],5.2,42,1.55),gn([a*.5,l-.004],.008,.01,[0,-1.2,1])),proc:es(Ni([.002,t-.012],[a*.55,l-.006],3.2,34,1.5),gn([.004,t+.006],.006,.006,[0,0,.8])),palp:es(gn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),gn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:es(gn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),gn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),gn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),gn([c,o],.014,.008,[-.4,-1,0])),lev:gn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:es(Ni(h,[s,r],u*.62,40,d(h),1.2),gn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:es(Ni([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),gn([.01,1.409],.006,.007,[1,1.6,.3])),ris:Ni(m,[s,r],u*.42,30,d([.058,r])),dep:Ni([s+.012,r-.034],[s,r],u*.36,24,1.25),depL:Ni([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:es(gn([0,r-.02],.012,.008,[0,3.4,1]),gn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,M)=>{let x=1-As(.012,.03,Math.hypot(g,(M-r)*1.6));return[-g*.3*x,-(M-r)*.18*x,1.6*.001*x*jl(g,.012)]},mass:es(gn([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,M)=>{let x=(1-As(.01,.022,Math.abs(g)))*jl(M-r,.007);return[0,-(M-r)*.38*x,-.4*.001*x]}),jaw:(g,M)=>{let x=As(r-.002,r-.03,M)*(1-As(.045,.07,Math.abs(g)));return[0,-6*.001*x,-1.2*.001*x]}}},Fy={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Uy(i,t){let e=1-ni(i.mouth*1.6,0,1),n=Math.max(As(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,l)=>{t[Fi[a]]=l};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",ni(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Ma=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function x0(i,t,e){let n=By[i.id],s=Fy[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,l=t.attributes.normal.array,c=t.attributes.shade.array,o=t.attributes.si.array,u=t.attributes.mb.array,d=t.attributes.ma.array,h=t.attributes.sway.array,m=[],g=[];for(let R=0;R<r;R++){if(o[R*4]!==5||h[R])continue;let I=Ma(c,R,255,210,200)?0:Ma(c,R,220,211,220)?1:Ma(c,R,255,255,255)?2:Ma(c,R,200,154,154)?3:Ma(c,R,240,232,232)?4:-1;I>=0&&(m.push(R),g.push(I))}let M=m.length;if(!M)return null;let x=(R,I)=>i.lo[I]+a[R*3+I]/65535*(i.hi[I]-i.lo[I]),p=m.map(R=>x(R,0)),w=m.map(R=>x(R,1)),D=m.map(R=>x(R,2)),T=[];for(let R=0;R<M;R++)!g[R]&&D[R]>-.02&&l[m[R]*3+2]>20&&T.push(R);let C=(R,I)=>{let N=0,q=0;for(let K of T){let V=(p[K]-R)**2+(w[K]-I)**2+4e-6,tt=1/(V*V);N+=tt*D[K],q+=tt}return N/q},A=.004,v=Ny(n),P=Ui.map(()=>[]);for(let R=0;R<M;R++){let I=p[R],N=w[R],q=D[R];if(q<-.045||g[R]===4)continue;let K=As(-.045,-.01,q),V=null,tt=0;Ui.forEach((J,et)=>{if(!(g[R]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let rt of[1,-1]){let ut=As(-.004,.004,rt*I)*K;if(!ut)continue;let at=v[J](rt*I,N),mt=at[0]*rt*ut*su[et],ft=at[1]*ut*su[et];Math.abs(mt)+Math.abs(ft)+Math.abs(at[2])<2e-5||(V===null&&(V=q>0?(C(I+A,N)-C(I-A,N))/(2*A):0,tt=q>0?(C(I,N+A)-C(I,N-A))/(2*A):0),P[et].push(R,rt>0?0:1,mt,ft,at[2]*ut*su[et]+ni(V,-1.5,1.5)*mt+ni(tt,-1.5,1.5)*ft))}})}let k=P.map(R=>Float32Array.from(R)),O=new Float32Array(M*3),W=new Float32Array(M*3);m.forEach((R,I)=>{for(let N=0;N<3;N++)O[I*3+N]=u[R*3+N]/127*i.mo,W[I*3+N]=d[R*3+N]/127*i.mo});let Y=new e(new Float32Array(r*3),3);Y.setUsage(35048),t.setAttribute("mb",Y);let Q=[];{let R=m[0],I=R;for(let N of m)N>I+40&&(Q.push([R*3,(I-R+1)*3]),R=N),I=N;Q.push([R*3,(I-R+1)*3])}let Z=new Float32Array(Ql),f=new Float32Array(Ql),_=new Float32Array(M*3),S={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},E=Math.min(1,(n[3]/.014)**1.5),B=Ui.map(R=>(s.g[R]||1)*(R==="palp"?E:1)),z=Ui.map(R=>s.r[R]||0),H=Ui.map(R=>s.lr&&s.lr[R]||[1,1]),U=s.r.close||0,F=Ui.map(R=>s.e&&s.e[R]||0),y=r*7%10,b=0,L=(R,I)=>{_.fill(0);let N=[0,0],q=1-b;for(let tt=0;tt<2;tt++)N[tt]=ni(U*q+R[Fi.orb]*.42+R[Fi.palp]*.22-R[Fi.lev]*.15,-.12,1)*(1-I)+I;let K=R[Fi.jaw]*.84;for(let tt=0;tt<M;tt++){let J=p[tt]>0?N[0]:N[1];for(let et=0;et<3;et++)_[tt*3+et]=O[tt*3+et]*J+W[tt*3+et]*K;g[tt]===4&&(_[tt*3+2]=-.0024-.0016*Math.max(0,J))}for(let tt=0;tt<Ql;tt++){let J=R[tt];if(J<.004)continue;let et=k[tt],rt=Math.min(1.5,J*H[tt][0]),ut=Math.min(1.5,J*H[tt][1]);for(let at=0;at<et.length;at+=5){let mt=et[at]*3,ft=et[at+1]?ut:rt;_[mt]+=et[at+2]*ft,_[mt+1]+=et[at+3]*ft,_[mt+2]+=et[at+4]*ft}}let V=Y.array;for(let tt=0;tt<M;tt++){let J=m[tt]*3;V[J]=_[tt*3],V[J+1]=_[tt*3+1],V[J+2]=_[tt*3+2]}Y.clearUpdateRanges();for(let[tt,J]of Q)Y.addUpdateRange(tt,J);Y.needsUpdate=!0};return{now:f,count:M,names:Ui,write:L,drive(R,I){for(let q in S)S[q]=ni(R[q]||0,0,1);Uy(S,Z),y+=I,b+=(ni(S.ef*1.3+S.joy+S.grit+S.wow,0,1)-b)*(I>0?Math.min(1,I*4):1);let N=1+.07*Math.sin(y*31)*S.ef;for(let q=0;q<Ql;q++){let K=ni((Z[q]*B[q]+F[q]*S.ef)*1.2*(q===Fi.mass||q===Fi.palp?N:1)+z[q]*(1-.6*b)*(q===Fi.zyg?1-S.ef:1),0,1.4),V=K>f[q];f[q]+=(K-f[q])*(I>0?Math.min(1,I*(q===Fi.jaw?22:V?12:4)):1)}L(f,ni(R.blink||0,0,1))}}}var yi=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])yi.push(i+t);var Jl=yi.length,ns={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){ns[i+"Shoulder"]="upperChest",ns[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])ns[i+t]=i+e}function Oy(i){let t={},e=new Tn;for(let s of yi){let r=t[s]=new Tn,a=i[s],l=ns[s]?i[ns[s]]:[0,0,0];r.position.set(a[0]-l[0],a[1]-l[1],a[2]-l[2]),(ns[s]?t[ns[s]]:e).add(r)}let n=p0({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),yi.forEach((l,c)=>{let o=t[l].matrixWorld.elements,u=i[l],d=c*12;for(let h=0;h<3;h++){let m=o[h],g=o[4+h],M=o[8+h];a[d+h*4]=m,a[d+h*4+1]=g,a[d+h*4+2]=M,a[d+h*4+3]=o[12+h]-(m*u[0]+g*u[1]+M*u[2])}})}}var au=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Jl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,v0=au+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,zy=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,y0=zy+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,ky=au+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Hy="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Gy={uKey:{value:new st(-.38,.66,.65)},uKeyC:{value:new st(.86,.8,.8)},uAmb:{value:new st(.2,.2,.27)},uRim:{value:new st(.1,.12,.3)},uFog:{value:0},uFogC:{value:new st},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new pe},uSd:{value:null},uSdM:{value:new pe}},Vy=["haru","mio","tou"];function Xy(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,l=i.attributes.sw.array,c=i.attributes.sway.array,o=i.attributes.glow.array,u=m=>(m=Math.max(0,Math.min(1,m)),m*m*(3-2*m)),d=(m,g,M,x)=>u(1-Math.abs(m-g)/(m<g?M:x)),h=t.joints;for(let m=0;m<e;m++){if(c[m]||o[m]>50)continue;let g=t.lo[1]+s[m*3+1]/65535*(t.hi[1]-t.lo[1]),M=r[m*3+2]/127;["left","right"].forEach((x,p)=>{let w=yi.indexOf(x+"UpperLeg"),D=w+1,T=0;for(let W=0;W<4;W++)(a[m*4+W]===w||a[m*4+W]===D)&&(T+=l[m*4+W]/255);if(T<.3)return;let C=t.lo[0]+s[m*3]/65535*(t.hi[0]-t.lo[0]),A=t.lo[2]+s[m*3+2]/65535*(t.hi[2]-t.lo[2]);n[m*4+3]=Math.round(Vy.includes(t.id)?0:g0(C,g,A)*127);let v=h[x+"UpperLeg"][1],P=h[x+"LowerLeg"][1],k=h[x+"Foot"][1];[W=>d((v-W)/(v-P),.52,.42,.4)*u(M*.9+.45),W=>d((v-W)/(v-P),.6,.28,.34)*u(-M*.9+.35),W=>d((P-W)/(P-k),.27,.22,.42)*u(-M*.8+.5)].forEach((W,Y)=>{let Q=W(g)*T;Q>n[m*4+1]/127&&(n[m*4]=p*4+Y,n[m*4+1]=Math.round(Math.min(1,Q)*127),n[m*4+2]=Math.round(Math.max(-1,Math.min(1,(W(g+.01)-W(g-.01))/.02*T/20))*127))})})}return n}function Wy(i,t){let e=t.n,n=new Int8Array(e*2),s=A=>i.attributes[A].array,r=s("position"),a=s("normal"),l=s("si"),c=s("sw"),o=s("shade"),u=s("sway"),d=s("glow"),h=A=>(A=Math.max(0,Math.min(1,A)),A*A*(3-2*A)),m=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!m)return n;let g=(A,v)=>t.lo[v]+r[A*3+v]/65535*(t.hi[v]-t.lo[v]),M=A=>o[A*3]<<16|o[A*3+1]<<8|o[A*3+2],x=new Uint8Array(e),p=new Map;for(let A=0;A<e;A++){let v=0;for(let Y=1;Y<4;Y++)c[A*4+Y]>c[A*4+v]&&(v=Y);let P=x[A]=l[A*4+v],k=g(A,1);if(u[A]||d[A]||o[A*3]>250&&o[A*3+1]<216)continue;let O=M(A),W=p.get(O)||{chest:0,y1:0,y0:9,shin:0,x1:0};p.set(O,W),P===3&&W.chest++,W.y1=Math.max(W.y1,k),k>.3&&k<.5&&W.shin++,k>.3&&(W.y0=Math.min(W.y0,k)),P>5&&P<9&&(W.x1=Math.max(W.x1,Math.abs(g(A,0))))}let w=[...p.entries()].sort((A,v)=>v[1].chest-A[1].chest)[0];if(!w)return n;let D=w[1],T=A=>A>5&&A<9||A>13&&A<17,C=A=>A===10||A===11||A===18||A===19;for(let A=0;A<e;A++){let v=p.get(M(A)),P=x[A];if(!v||u[A]||d[A])continue;let k=g(A,0),O=g(A,1),W=a[A*3+2]/127,Y=M(A)===w[0],Q=0,Z=0;if(T(P)){let f=Math.max(0,Math.min(1,(Math.abs(k)-.17)/(D.x1-.17)));Q=(D.x1>.42?Math.sin(Math.PI*f):f)*m.top,Z=k>0?1:-1}else if(Y&&P<4)Q=(.3+.7*h((1.15-O)/.32))*h((1.34-O)/.1)*(1-h(W*2)*h((O-.95)/.08))*m.top;else if(v.y1>.8&&(!Y||D.shin>9)&&(C(P)||P===0)&&O>.03){let f=v.shin>9?.1:v.y0;Q=(v.shin>9?.55:.25+.75*h((.8-O)/Math.max(.05,.8-f)))*h((.74-O)/.14)*h((O-.08)/.1)*m.leg,Z=.5}n[A*2]=Math.round(Math.min(1,Q)*127),n[A*2+1]=Math.round(Z*127)}return n}var ru={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function _0(i,t){let e={},n=null;async function s(c,o,u){let d=await fetch(c);if(!d.ok)throw new Error("lite.bin "+d.status);let h=new Uint8Array(await d.arrayBuffer());h[0]===31&&h[1]===139&&(h=new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let m=new DataView(h.buffer),g=m.getUint32(0,!0),M=JSON.parse(new TextDecoder().decode(h.subarray(4,4+g))),x=4+g;for(let p of M){let w=h.slice(x+p.at,x+p.at+p.bin).buffer,D=0,T=(Q,Z)=>{let f=new Q(w,D,Z);return D+=f.byteLength,f},C=new tn,A=p.n,v=(Q,Z,f,_)=>C.setAttribute(Q,new He(Z,f,_)),P=T(Uint16Array,p.ni);C.setIndex(new He(P,1)),v("position",T(Uint16Array,A*3),3,!0),v("uv",T(Uint16Array,A*2),2,!0),v("normal",T(Int8Array,A*3),3,!0);let k=T(Int8Array,A*12);["mb","ma","mh","ms"].forEach((Q,Z)=>{let f=new Int8Array(A*3);for(let _=0;_<A;_++)for(let S=0;S<3;S++)f[_*3+S]=k[_*12+Z*3+S];v(Q,f,3,!0)}),v("sway",T(Uint8Array,A),1,!0),v("shade",T(Uint8Array,A*3),3,!0),v("line",T(Uint8Array,A*3),3,!0),v("glow",T(Uint8Array,A),1,!0),v("si",T(Uint8Array,A*4),4,!1),v("sw",T(Uint8Array,A*4),4,!0),C.setAttribute("mu",new He(Xy(C,p),4,!0)),C.setAttribute("fl",new He(Wy(C,p),2,!0));let O=x0(p,C,He),W=await createImageBitmap(new Blob([h.slice(x+p.at+p.bin,x+p.at+p.bin+p.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),Y=new $e(W);Y.flipY=!1,Y.colorSpace=ei,Y.anisotropy=4,Y.generateMipmaps=!0,Y.minFilter=Ii,Y.needsUpdate=!0,e[o||p.id]={h:p,g:C,t:Y,face:O},n=n||Oy(p.joints),u&&u(Object.keys(e).length/M.length)}return M}let r=await s(i,"",t),a=au+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,l="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,o,u){let d=Object.assign({},c.U,{uK:{value:o},uLn:{value:u}});return new Ie({uniforms:d,vertexShader:a,fragmentShader:l,side:u?Le:xe})},has:c=>!!e[c],add:(c,o)=>s(c,o),drop(c){let o=e[c];o&&(o.g.dispose(),o.t.dispose(),delete e[c])},make(c){let{h:o,g:u,t:d,face:h}=e[c],m=o.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(m,yi,ns,o.joints,o.h):null,M=Array.from({length:Jl*3},()=>new $t),x=new Float32Array(Jl*12),p=Array.from({length:4},()=>new $t(0,0,0,.112)),w=[new $t,new $t],D=(_,S)=>{let E=yi.indexOf(_)*12,B=o.joints[_],z=x,H=U=>z[E+U*4]*B[0]+z[E+U*4+1]*B[1]+z[E+U*4+2]*B[2]+z[E+U*4+3];S.x=H(0),S.y=H(1),S.z=H(2)},T=Object.assign({map:{value:d},uB:{value:M},uLo:{value:new st(...o.lo)},uSz:{value:new st(...o.hi.map((_,S)=>_-o.lo[S]))},uSw:{value:new st},uAt:{value:new st},uGr:{value:0},uWf:{value:0},uLm:{value:new st},uMo:{value:new $t},uSm:{value:new st},uCm:{value:new st},uCt:{value:new st},uMu:{value:Array.from({length:8},()=>new $t(0,0,0,0))},uTeam:{value:new st(1,1,1)},uFlu:{value:new $t(...ru[m]||ru.rina)},uFlk:{value:0},uH:{value:o.h},uBr:{value:new $t},uSoft:{value:o.soft||0},uMir:{value:new st},uLg:{value:p},uFw:{value:new $t(0,1,0,0)},uFa:{value:new st},uTo:{value:w}},Gy),C=_=>new Ie(Object.assign({uniforms:T},_)),A=new Be,v=new tn;for(let _ in u.attributes)v.setAttribute(_,u.attributes[_]);v.setIndex(u.index),v.setDrawRange(0,o.nl);let P=new be(u,C({vertexShader:v0,fragmentShader:y0,side:xe})),k=new be(v,C({vertexShader:ky,fragmentShader:Hy,side:Le}));for(let _ of[P,k])_.frustumCulled=!1,A.add(_);P.renderOrder=1,k.renderOrder=2;let O=new be(u,C({vertexShader:v0,fragmentShader:y0,side:xe,defines:{MIR:1},depthWrite:!1,depthFunc:er,blending:ko,blendSrc:Xo,blendDst:Vo,blendSrcAlpha:Ho,blendDstAlpha:Go}));O.frustumCulled=!1,O.renderOrder=.5,O.visible=!1,A.add(O);let W=new st,Y=new st,Q=new st,Z=null,f=0;return{id:m,G:A,body:P,mir:O,face:h,h:o.h*(g?globalThis.LightPeople.legs(m,o.joints,o.h):1),bare:o.bare||0,tris:(o.ni+o.nl)/3,line:k,U:T,bone:(_,S)=>{let E=yi.indexOf(_)*12,B=o.joints[_],z=x,H=U=>(z[E+U*4]*B[0]+z[E+U*4+1]*B[1]+z[E+U*4+2]*B[2]+z[E+U*4+3])*o.h;return(S||new st).set(H(0),H(1),H(2)).add(T.uAt.value)},set(_,S,E){let B=E.weight;{let b=ru[m];if(b){let L=Math.min(1,.45*(E.ef||0)+.7*(E.tire||0))*b[4];T.uFlk.value+=(L-T.uFlk.value)*Math.min(1,(E.dt||0)/b[5])}}n(_,{open:!1,br:(E.br||0)-.3+(B&&B.br||0)},x),g&&g(x);for(let b=0;b<Jl*3;b++)M[b].fromArray(x,b*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((b,L)=>D(b,p[L])),D("spine",w[0]),D("upperChest",w[1]),T.uAt.value.set(S[0],S[1],S[2]);{let b=E.bb||0,L=E.ex||0;T.uBr.value.set(.009*b,.02*b,.0042*b-.003*L,.0035*b)}if(h?(T.uMo.value.set(1,0,0,0),E.near===!1?h.skip=1:(h.drive({ef:E.ef||0,tire:E.tire||0,mouth:E.mouth,joy:E.smile,grit:E.grit||0,wow:E.wow||0,blink:E.lid===void 0?E.blink:E.lid},h.skip?0:Math.min(.05,E.dt||0)),h.skip=0)):T.uMo.value.set((E.blink||0)*o.mo,(E.mouth||0)*o.mo,(E.smile||0)*o.mo,(E.fight||0)*o.mo),B){T.uSm.value.fromArray(B.hair.out[0]),T.uSw.value.fromArray(B.hair.out[1]),T.uCm.value.fromArray(B.cloth.out[0]),T.uCt.value.fromArray(B.cloth.out[1]),B.mu.forEach((b,L)=>T.uMu.value[L].fromArray(b)),T.uFw.value.fromArray(B.flow),T.uFa.value.fromArray(B.flap);return}let z=Math.min(.05,E.dt||0),H=_.pel[1];if(Z!=null&&z){let b=(H-Z)/z;Q.set(0,-(b-f)*.012,0),f+=(b-f)*Math.min(1,z*20)}else Q.set(0,0,0);Z=H,Q.y=Math.max(-.12,Math.min(.12,Q.y-f*.05));let U=E.wind||[0,0,0];Q.x+=U[0],Q.y+=U[1],Q.z+=U[2],Y.addScaledVector(Q.sub(W).multiplyScalar(130).addScaledVector(Y,-12),z),W.addScaledVector(Y,z),W.length()>.6&&W.setLength(.6),T.uSw.value.copy(W),T.uSm.value.copy(W).multiplyScalar(.39),T.uSm.value.y-=.03*Math.hypot(W.x,W.z),T.uSw.value.y-=.12*Math.hypot(W.x,W.z),T.uCm.value.copy(T.uSm.value),T.uCt.value.copy(T.uSw.value)}}}}}var AA=Un(wa()),SA=Un(M0()),TA=Un(w0()),EA=Un(b0()),RA=Un(A0());var S0={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},T0={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},E0={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var R0={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},C0=(i,t)=>{let e={H:t.H};for(let n in R0[i])e[n]=+(R0[i][n]*(t[n]||1)).toFixed(4);return e};var Yy=["taku","sou","kai"],qy=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],Qy=i=>Yy.includes(i)?"m":qy.includes(i)?"f":"";var P0={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:1,tor:1,arm:1.03,sh:1.08},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},nc=Object.fromEntries(Object.keys(P0).map(i=>[i,C0(Qy(i),P0[i])])),I0={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},L0={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},D0={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},B0={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},N0={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},F0={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},xn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},_i=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),ou={taku:{...xn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],..._i(.13,.1,.26)},sou:{...xn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],..._i(.09,.06,.2)},kai:{...xn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],..._i(.13,.1,.24)},nagi:{...xn,sp:[-.035,.999,.03],ch:[.03,.999,-.03],hd:[.045,.997,0],pdrop:.055,tw:.05,hy:.08,aL:[.24,-.965,-.05],fL:[.03,-.965,.26],aR:[-.25,-.965,-.08],fR:[-.02,-.97,.24],tL:[.095,-.985,.07],sL:[.035,-.99,-.13],dL:[.36,0,.93],eL:[.36,0,.93],tR:[.012,-1,0],sR:[.012,-.998,-.05],dR:[-.14,0,.99],eR:[-.14,0,.99]},ren:{...xn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...xn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...xn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...xn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],..._i(.09,.06,.2)},mio:{...xn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],..._i(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...xn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],..._i(.1,.07,.2)},tomo:{...xn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],..._i(.08,.05,.22)},shino:{...xn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],..._i(.05,.03,.16)},ritsu:{...xn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],..._i(.08,.05,.16)},maki:{...xn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],..._i(.14,.11,.26)}},wr={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var br=Math.PI*2;var U0=(i,t)=>i.map((e,n)=>e-t[n]),jy=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],lu=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},O0=240,ic=44,Jy=[.13,.14,.17],Ky=[.62,.65,.7];function z0(i,t,e,n,s,r){r&&(s=n,n=Jy);let a=r?.64:1,l=r?Ky:n,c=r?.16:.55,o=(h,m,g,M)=>i.line(h,m,M||n,(g||1)*a),u=t.dir([1,0,0]),d=(h,m)=>h.map((g,M)=>g+u[M]*m);for(let h of[t.rear,t.front]){let m=t.dir([0,1,0]),g=t.dir([0,0,1]),M=(x,p,w)=>h.map((D,T)=>D+(m[T]*Math.cos(x)+g[T]*Math.sin(x))*p+u[T]*w);for(let x=0;x<ic;x++){let p=x/ic*br,w=(x+1)/ic*br;o(M(p,t.radius,0),M(w,t.radius,0),1.7),x%2===0&&o(M(p,t.radius-.045,0),M(w+br/ic,t.radius-.045,0),.7,l)}for(let x=0;x<10;x++){let p=t.spin+x/10*br,w=x%2?.03:-.03;o(M(p,.02,w),M(p,t.radius-.045,0),c,l)}}for(let[h,m]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])o(h,m,2.4,s);o(t.seatTop,t.tail.map((h,m)=>(h+t.nose[m])/2),1.6);for(let h of[.045,-.045])o(d(t.bb,h*.7),d(t.rear,h),1.2,s),o(d(t.seatTop,h*.4),d(t.rear,h),1.2,s),o(d(t.headLow,h*.8),d(t.front,h),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),o(t.headTop,t.stem,1.8),o(t.barL,t.barR,1.7);for(let h of["L","R"])o(t["bar"+h],t["hood"+h],1.9),o(t["hood"+h],t["lever"+h],1.9),o(t["lever"+h],t["drop1"+h],1.2),o(t["drop1"+h],t["drop2"+h],1.7),o(t.stem,t["pad"+h],.9),o(t["pad"+h],t["aero"+h],1.3),o(t["aero"+h],t["tip"+h],1.3);{let h=lu(U0(t.armL,t.armR)),m=lu(jy(u,h)),g=.082,M=d(t.bb,-.05);for(let x=0;x<16;x++){let p=w=>M.map((D,T)=>{let C=lu(U0(h,u.map(A=>A*h.reduce((v,P,k)=>v+P*u[k],0))));return D+(C[T]*Math.cos(w)+m[T]*Math.sin(w))*g});o(p(x/16*br),p((x+1)/16*br),1)}o(M,d(t.rear,-.05),.6)}for(let h of["L","R"])o(t["bb"+h],t["arm"+h],2),o(t["arm"+h],t["pedal"+h],2.2);o(t.bbL,t.bbR,1.6)}var sc=Math.PI/180,Zy=(i,t,e)=>Math.max(t,Math.min(e,i)),vn=(i,t,e)=>i+(t-i)*e,$y=i=>(i=Zy(i,0,1),i*i*(3-2*i)),ba=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},cu=i=>[0,Math.cos(i*sc),Math.sin(i*sc)];function k0(i,t){let e=$y((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:cu(vn(3,9,e)),ch:cu(vn(1,7,e)),hd:cu(vn(10,-3,e)),br:.2,lo:-.9},s=(a,l)=>[.05*a,-Math.cos(l*sc),Math.sin(l*sc)],r={L:[vn(24,74,e),vn(30,86,e)],R:[vn(6,-24,e),vn(26,40,e)]};for(let[a,l]of[["L",1],["R",-1]]){let[c,o]=r[a],u=s(l,c-o+72-20*e);n["t"+a]=ba(s(l,c)),n["s"+a]=ba(s(l,c-o)),n["d"+a]=n["e"+a]=ba(u),n["p"+a]=0,n["y"+a]=0;let d=Math.sin(t*9+l)*.06*(1-e);n["a"+a]=ba([l*vn(.85,.42,e),vn(.12,-.75,e)+d,l>0?vn(0,-.5,e):vn(.1,.6,e)]),n["f"+a]=ba([l*vn(.7,.05,e),vn(.3,-.05,e),vn(.35,.9,e)]),n["g"+a]=0}return n}var Ss=xa.scooter,H0=Ss.half[1],G0=Math.PI/180,hu=i=>[0,Math.cos(i*G0),Math.sin(i*G0)];function V0(i,t,e){let{L:n}=i,s=1/t,r=[Ss.seat[0]*s,(Ss.seat[1]+H0)*s,Ss.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),l={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:hu(9+4*a),ch:hu(16+5*a),hd:hu(3+2*a)};for(let[c,o]of[["L",1],["R",-1]]){let u=[o*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[d,h]=i.reach(i.hip(l,o),u,n.thigh,n.shin,[o*.1,1,.9]),m=i.norm([o*.12,.02,1]);l["t"+c]=d,l["s"+c]=h,l["d"+c]=l["e"+c]=m,l["p"+c]=0,l["y"+c]=o*.12;let g=[o*Ss.hands[0]*s-r[0],(Ss.hands[1]+H0)*s-r[1],Ss.hands[2]*s-r[2]];[l["a"+c],l["f"+c]]=i.arm(l,o,g,[o*.7,-1,-.2])}return l.lo=-r[1],i.place(l,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var fA=Math.PI*2,X0=(i,t,e)=>i+(t-i)*e,Y0=(i,t,e)=>Math.max(t,Math.min(e,i)),rc=i=>(i=Y0(i,0,1),i*i*(3-2*i)),t_={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9}},e_={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},W0=["squint","knit","brow","sad","smile","shrug","tire"];function q0(i,t){let e={...e_,...t_[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(W0.map(x=>[x,0]))},a=0,l=0,c=1,o=1.5,u=-1,d=0,h=0,m=0,g=0,M=4;return r.step=(x,p,w,D=0)=>{if(p=p||{},(c-=x)<0){let k=s()<.45,O=e.wide*(1-.8*D);a=k?0:(s()-.5)*1*O,l=k?0:(s()-.55)*.35*O,c=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&u<0&&(u=0)}let T=w?w[0]:a,C=w?w[1]:l,A=1-Math.exp(-x/.035),v=1-Math.exp(-x/.32);r.x+=(T-r.x)*A,r.y+=(C-r.y)*A,r.hx+=(T*.55-r.hx)*v,r.hy+=(C*.5-r.hy)*v,u<0&&(o-=x)<0&&(u=0,d=s()<.18?1:0,o=e.blink*(.4+1.2*s())),u>=0&&(u+=x,r.blink=u<.07?rc(u/.07):u<.1?1:1-rc((u-.1)/.15),u>.27&&(r.blink=0,u=d?-0:-1,d&&(d=0,u=0))),(M-=x)<0&&(g=s()<.5?0:.35+.5*s(),M=3+4*s()),m+=(g-m)*(1-Math.exp(-x/.7));for(let k of W0){let O=k==="squint"||k==="shrug"?.12:k==="smile"||k==="sad"?e.late:.3;r.f[k]+=((p[k]||0)-r.f[k])*(1-Math.exp(-x/O))}h=(h+x*X0(e.breath,38,r.f.tire)/60)%1;let P=h<.4?rc(h/.4):1-rc((h-.4)/.5);return r.breath=(P-.45)*X0(1,1.8,r.f.tire),r.wake+=x,r.smile=Y0(e.smile+.35*m+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Q0={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#a8714a",shine:"#cda98c"}},n_={bare:{lip:["#dd9284",.24],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},i_={},j0=i=>!!Q0[i]&&!Ee,Aa=i=>new st(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),uu=([i,t])=>{let e=Aa(i);return new $t(e.x,e.y,e.z,t)};function du(i,t,e){let n={...n_[e],...(i_[t]||{})[e]||{}};i.uLipC.value.copy(uu(n.lip)),i.uChk.value.copy(uu(n.cheek)),i.uLid.value.copy(uu(n.lid))}var fu={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},s_={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]}};function pu(i,t,e){let n=fu[e]||s_[t]||fu.base,s=Aa(n.tone),r=Aa(fu.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,0)}var J0=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,r_=`${vr}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead;uniform vec3 uSkin;uniform vec4 uMark, uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB;varying float vAct,vGw;${J0}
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
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function K0(i,t,e,n,s){let r=Q0[i],a={uTuft:{value:r.tuft||60},uHead:{value:s},uSkin:{value:new st(1,1,1)},uMark:{value:new $t},uTip:{value:Aa(r.tip)},uShine:{value:Aa(r.shine)},uGaze:{value:new st},uFace:{value:new $t},uLipC:{value:new $t},uChk:{value:new $t},uLid:{value:new $t},uAtF:{value:new $t(r.lipY,r.mouthW,r.eyeX,r.cheekY)}};du(a,i,"bare"),pu(a,i);let l=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,c=u=>u.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",l+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new Ie({uniforms:Object.assign({},t.uniforms,_e,e,a),side:xe,fragmentShader:r_,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];varying vec3 vH,vB;varying float vAct,vGw;`+c(t.vertexShader).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:a}}function Z0(i,t,e){let n=i.material,s=new be(i.geometry,new Ie({side:Le,uniforms:Object.assign({},n.uniforms,_e,t,{uPx:{value:6e-4},uTuft:{value:60}}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+n.vertexShader.replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute"),fragmentShader:`${vr}${J0}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;gl_FragColor=vec4(fogged(vL*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return s.frustumCulled=!1,s}var ep=window.LightJoints,mu=window.LightGait,Ar=window.LightStride,a_=window.LightStand,ac=window.LightWeight,Ts=window.LightPeople,np=window.TriCore,ii=window.TriBike,Sa=window.TriSwim,Ea=window.TriBody,Gn=window.TriMuscle,o_={...S0,...B0},l_={...T0,...N0},c_={...E0,...F0},{clamp:si,mix:cc,ss:gu,soft:UA,sub:Ta,add:xu,len:oc,reach:h_}=np,u_={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...D0},$0=[["L","left",1],["R","right",-1]],vu=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?cc(r,a,e):a.map((l,c)=>cc(r[c],l,e))}return n};Ts.TABLE.asa=Ts.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in nc)Ts.TABLE[i]={body:{...nc[i]},...L0[i]},Ea.MADE[i]=I0[i];var yu=i=>Object.assign({},Ts.get(i,"body"),Ea.BASE,Ea.MADE[i]);function tp(i,t){let e=Object.assign(yu(i),t||{});return Object.assign(Ts.TABLE[i].body,e,Ea.girths(e)),Ea.body(e)}async function ip(i){let t=await _0(i),e={};for(let n of t.ids)e[n]=tp(n);return{ids:t.ids,body:n=>e[n],flesh:yu,shape:(n,s)=>e[n]=tp(n,s),make:n=>g_(t,n,e[n])}}var f_=(i,t,e,n,s)=>{if(!ou[i])return a_.joints(i==="asa"?"rina":i,t,e,n);let r=Ts.sway(ou[i],i,n),a=Object.assign({},r,{ch:[r.ch[0],r.ch[1],r.ch[2]-.012*e],br:.25*e});if(s){let l=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,c=s.f.shrug;a.ch=[r.ch[0]-.012*l,r.ch[1],r.ch[2]-.016*s.breath+.05*c],a.sp=[r.sp[0]+.01*l,r.sp[1],r.sp[2]],a.pdrop=r.pdrop*(1+.25*l),a.hy=r.hy+s.hx,a.hd=[r.hd[0]+.012*l+.03*s.hx,r.hd[1],r.hd[2]-s.hy*.8+.06*c],a.br=.35*s.breath+.9*c;for(let o of["aL","aR","fL","fR"])a[o]=[r[o][0]*(1+.05*s.breath-.35*c),r[o][1],r[o][2]+.012*l+(o[0]==="f"?.12:.05)*c]}return ep.joints({q:a,yaw:t,bank:0},[0,0,0])},d_=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,p_=`${vr}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ee?"":`{${d_}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,lc=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],m_=i=>{i=si(i,2,6.5);let t=0;for(;t<lc.length-2&&i>lc[t+1][0];)t++;let[e,n]=lc[t],[s,r]=lc[t+1];return Math.min(1,cc(n,r,(i-e)/(s-e))/Ar.stepLen(i))};function g_(i,t,e){let n=i.make(t),s=n.h,r=new Be,a=new Float32Array(Gn.N*2),l={uInk:{value:new ie(1,1,1)},uBg:_e.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ie(1,.36,.12)},uAct:{value:a}},c=yu(t),o=n.body.geometry.toNonIndexed(),u=o.attributes.position,d=u.count,h=o.attributes.si.array,m=o.attributes.sw.array,g=o.attributes.normal.array,M=o.attributes.mu.array,x=n.U.uLo.value,p=n.U.uSz.value,w=new Float32Array(d*3);for(let I=0;I<d;I++){let N=0;for(let rt=1;rt<4;rt++)m[I*4+rt]>m[I*4+N]&&(N=rt);let q=x.x+u.getX(I)*p.x,K=x.y+u.getY(I)*p.y,V=x.z+u.getZ(I)*p.z,tt=o.attributes.sway.array[I]>0,[J,et]=tt?[0,0]:Gn.where(q,K,V,g[I*3+2]/127,g[I*3+1]/127,yi[h[I*4+N]]);w[I*3]=I%3,w[I*3+1]=J+(q<0?Gn.N:0),w[I*3+2]=et,J===8&&et>0&&(M[I*4]=(q>0?0:4)+3,M[I*4+1]=Math.round(et*127))}o.setAttribute("cm",new He(w,3)),o.deleteAttribute("line");let D=n.body.material,T=j0(t)?K0(t,D,l,Gn.N*2,wr[t]||.9):null,C=T?T.mat:new Ie({uniforms:Object.assign({},D.uniforms,_e,l),side:xe,fragmentShader:p_,vertexShader:`attribute vec3 cm;uniform float uAct[${Gn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+D.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(wr[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(wr[t]?".036":".055")+",q.z)*step("+(wr[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),A=new be(o,C);A.frustumCulled=!1,r.add(A),T&&r.add(Z0(n.line,{},wr[t]||.9));let v=T?q0(t,t.charCodeAt(0)+t.length):null,P={color:new ie(1,1,1)},k=new xr(O0);r.add(k.mesh),k.mesh.visible=!1;let O=new ie,W=mu.create({},s),Y=Ar.create(o_[t]||{},s),Q=ac.create(u_[t],Ts.get(t,"wear")),Z=Gn.create(),f=ii.create(l_[t],s),_=Sa.create(c_[t],s),S=Y.st.len||1;Ar.stand(Y,0),Ar.go(Y);let E=0,B=2,z="",H=0,U={k:0},F=new st,y=I=>n.bone(I,F).toArray(),b=(I,N,q)=>ep.joints({q:I,yaw:N,lo:I.lo,bank:-(q||0)},[0,0,0]),L=nc[t]?3:2;function R(I,N,q,K){let V=xu(N,I.hiL.map((et,rt)=>(et+I.hiR[rt])/2*s)),tt={dt:0,bb:q.bb,wind:q.wind,lid:q.lid,blink:q.blink,smile:q.smile},J=N;for(let et=0,rt=K?L:1;et<rt;et++){n.set(I,J,tt);let ut=y("leftUpperLeg"),at=y("rightUpperLeg");if(J=J.map((mt,ft)=>mt+V[ft]-(ut[ft]+at[ft])/2),K)for(let[mt,ft]of $0){let _t=y(ft+"UpperArm"),Ct=y(ft+"LowerArm"),Dt=y(ft+"Hand"),$=V.map((re,Gt)=>re-(ut[Gt]+at[Gt])/2),bt=xu(_t,$),Et=Ta(I["el"+mt],I["sh"+mt]),[kt,vt]=h_(bt,K[mt],oc(Ta(Ct,_t)),oc(Ta(Dt,Ct)),Et);I["el"+mt]=xu(I["sh"+mt],kt,.25),I["fd"+mt]=vt}}return n.set(I,J,q),J}{let I=[0,1].map(N=>{let q=ii.create({},s);for(let rt=0;rt<90;rt++)ii.step(q,{v:9,lean:N},.05);let K=ii.body(q,ii.pose(q),{unit:1,at:[0,0,0]});R(K,[0,0,0],{dt:0});let V=y("leftUpperArm"),tt=y("rightUpperArm"),J=y("leftLowerArm"),et=y("leftHand");return{sh:[(V[0]-tt[0])/2/s,((V[1]+tt[1])/2-ii.GEOM.bb)/s,(V[2]+tt[2])/2/s],ua:oc(Ta(J,V))/s,fa:oc(Ta(et,J))/s}});ii.tune(f,I[0].sh,I[1].sh,I[0].ua,I[0].fa)}return{id:t,root:r,look:l,bikeMat:P,dressy:!!T,makeup:I=>T&&du(T.U,t,I),skin:I=>T&&pu(T.U,t,I),body:e,act:Z.act,bike:f,run:Y,get hit(){return z},get stroke(){return _.ph},head:()=>n.bone("head"),bone:I=>n.bone(I),set(I,N,q){z="";let K=I.yaw,V=Math.sin(K),tt=Math.cos(K),J=[I.x,I.y,I.z];E+=((I.air?1:0)-E)*(1-Math.exp(-q/.07)),(B-=q)<-.14&&(B=2+Math.random()*3);let et={dt:q,wind:[0,0,0],blink:B<0?1:0,lid:B<0?1:0,smile:I.joy?.7:.15,mouth:0,ef:0};if(k.mesh.visible=I.mode==="bike",v){let rt=null;if(I.look){let Ct=n.bone("head",F),Dt=I.look[0]-Ct.x,$=I.look[1]-Ct.y-.06,bt=I.look[2]-Ct.z,Et=Math.atan2(Dt*Math.cos(K)-bt*Math.sin(K),Dt*Math.sin(K)+bt*Math.cos(K));rt=[si(Et,-.95,.95),si(Math.atan2($,Math.hypot(Dt,bt)),-.4,.4)]}let ut=v.step(q,I.feel,rt,I.v>.5?1:0),at=ut.f,mt=T.U;et.blink=et.lid=Math.max(ut.blink,.42*at.squint),et.smile=Math.max(ut.smile,I.joy?.85:0),et.bb=ut.breath*1.1;let ft=si((ut.x-ut.hx)*1.5,-1,1),_t=si((ut.y-ut.hy)*2.4,-1,1);mt.uGaze.value.set(.0046*ft,.003*_t,-.007*si(et.blink*2-1,0,1)),mt.uFace.value.set(at.brow-.35*at.squint+.06*ut.breath,at.knit+.3*at.squint,at.squint+.5*et.smile,at.sad)}if(I.ride&&I.ride.kind==="scooter")et.wind=[-V*I.v*.035,.012*I.v,-tt*I.v*.035],R(V0(np,s,I),J,et,I.ride.hands),Gn.rest(Z,q);else if(I.mode==="bike"){let rt=Math.tan(si(I.tilt||0,-1,1)),ut=!I.coast&&!I.air&&!I.dash&&rt>(U.k>.5?.04:.08)&&I.v<9&&I.v>.8?1:0;U.k=ut,ii.step(f,{v:I.v,lean:I.dash?1:0,stand:ut,coast:I.coast,air:I.air},q);let at=ii.pose(f),mt={yaw:K,bank:I.bank||0,slope:rt},ft=ii.body(f,at,{unit:1,at:[0,0,0],...mt}),_t=ii.parts(f,{at:J,...mt});et.wind=[-V*I.v*.035,.012*I.v,-tt*I.v*.035],R(ft,J,et,{L:_t.wristL,R:_t.wristR}),Gn.rest(Z,q);let Ct=P.color.getRGB(O,ke).toArray(),Dt=l.uInk.value.toArray();k.begin(),z0(k,_t,0,Ct,Dt.map(($,bt)=>cc($,Ct[bt],.45)),!Ee),k.end()}else if(I.mode==="swim"){let rt=Math.sin(N*1.7)*.05;I.dash&&!_.one&&_.push<.6&&Sa.pull(_),Sa.step(_,{v:I.v,under:I.surf?0:1,push:I.dash?1:si(I.v/3.4,0,.85)},q);let ut=gu(_.sp),at=Sa.body(_,Sa.pose(_,{}),{unit:1,at:[0,0,0],yaw:K,pitch:I.pitch||0,bank:I.bank||0});_.hit&&I.surf&&(z=_.hit),et.wind=[-V*I.v*.05+tt*rt,.07*(1-ut)-(I.vy||0)*.05,-tt*I.v*.05-V*rt],R(at,J,et),Gn.rest(Z,q)}else{let rt=I.v,ut=gu((rt-1.9)/.9),at=q?(rt-H)/q:0;H=rt,mu.step(W,Math.min(rt,2.4),q,I.slope||0),Y.st.len=S*m_(Math.max(rt,2.2)),Ar.step(Y,{v:Math.max(rt,2.2),a:si(I.acc==null?at:I.acc,-5,5),slope:I.slope||0},q),!I.air&&rt>.4&&(z=rt>2.2?Y.hit:W.hit);let mt=ut<1?b(mu.pose(W,Math.sin(N*1.7)*.4),K):null;if(ut>0){let Ct=Ar.pose(Y,{dig:si((rt-4.5)/3.5,0,.55)});I.air&&(Y.load=0),ac.body(Q,Y,Ct,q);let Dt=b(Ct,K,I.bank);mt=mt?vu(mt,Dt,ut):Dt}let ft=si(1-rt/.5,0,1);ft>0&&(mt=vu(mt,f_(t,K,Math.sin(N*1.7),N,v),ft)),E>.01&&(mt=vu(mt,b(k0(I.vy||0,N),K),gu(E))),I.air||ut<=0?Gn.rest(Z,q):Gn.step(Z,Y,q,{acc:I.acc||0,slope:I.slope||0});let _t=Y.v;Y.v=rt/s,ac.soft(Q,Y,mt,K,q),Y.v=_t,$0.forEach(([Ct],Dt)=>{let $=Z.act[Ct],bt=Q.mu,Et=ac.P.bulge;bt[Dt*4][0]=Et[0]*$[1]*c.muL,bt[Dt*4+1][0]=Et[1]*$[2]*c.muL,bt[Dt*4+2][0]=Et[2]*$[3]*c.muL,bt[Dt*4+3][0]=.006*$[8]*c.muU}),et.weight=Q,n.set(mt,J,et)}this.lid=et.lid,a.set(Z.act.L,0),a.set(Z.act.R,Gn.N)}}}var is=(i,t,e)=>Math.max(t,Math.min(e,i));function sp(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,l=Math.round((n-t)/s)+1,c=new Float32Array(a*l);for(let d=0;d<l;d++)for(let h=0;h<a;h++)c[d*a+h]=r(i+h*s,t+d*s);let o=(d,h)=>{let m=is((d-i)/s,0,a-1.001),g=is((h-t)/s,0,l-1.001),M=m|0,x=g|0,p=m-M,w=g-x,D=x*a+M,T=c[D],C=c[D+1],A=c[D+a],v=c[D+a+1];return p+w<1?T+(C-T)*p+(A-T)*w:v+(A-v)*(1-p)+(C-v)*(1-w)},u={x0:i,z0:t,step:s,nx:a,nz:l,h:c,at:o};return o.field=u,u}function rp(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(a,l,c,o)=>{let u=t.seen=(t.seen||0)+1;for(let d=Math.floor((a-c)/8);d<=Math.floor((a+c)/8);d++)for(let h=Math.floor((l-c)/8);h<=Math.floor((l+c)/8);h++)for(let m of t.grid.get(d+","+h)||[])m.seen!==u&&(m.seen=u,o(m))};t.solid=a=>{a.c=Math.cos(a.yaw||0),a.s=Math.sin(a.yaw||0);let l=a.r||Math.hypot(a.hx,a.hz);for(let c=Math.floor((a.x-l)/8);c<=Math.floor((a.x+l)/8);c++)for(let o=Math.floor((a.z-l)/8);o<=Math.floor((a.z+l)/8);o++){let u=c+","+o;t.grid.has(u)||t.grid.set(u,[]),t.grid.get(u).push(a)}return t.solids.push(a),a};let n=(a,l,c)=>{let o=l-a.x,u=c-a.z;return[o*a.c-u*a.s,o*a.s+u*a.c]},s=(a,l,c)=>[a.x+l*a.c+c*a.s,a.z-l*a.s+c*a.c],r=(a,l)=>a.y1+(a.slope?a.slope*is((l+a.hz)/(2*a.hz),0,1):0);return t.floor=(a,l,c,o)=>{let u=t.at(a,l),d=null;return e(a,l,.1,h=>{let m;if(h.r){if(Math.hypot(a-h.x,l-h.z)>h.r)return;m=h.y1}else{let[g,M]=n(h,a,l);if(Math.abs(g)>h.hx||Math.abs(M)>h.hz)return;m=r(h,M)}m>u&&m<=c+(o??.42)&&(u=m,d=h)}),t.on=d,u},t.push=(a,l,c,o)=>{let u=null,d=a.y+(o??.42),h=a.y+c;for(let m=0;m<2;m++)e(a.x,a.z,l+.1,g=>{if(g.r){if(g.y1<=d||g.y0>=h)return;let P=a.x-g.x,k=a.z-g.z,O=Math.hypot(P,k)||1e-4,W=g.r+l-O;W>0&&(a.x+=P/O*W,a.z+=k/O*W,u=[P/O,k/O]);return}let[M,x]=n(g,a.x,a.z);if(r(g,x)<=d||g.y0>=h)return;let p=is(M,-g.hx,g.hx),w=is(x,-g.hz,g.hz),D=M-p,T=x-w,C=Math.hypot(D,T);if(C>=l)return;if(C<1e-5){let P=g.hx-Math.abs(M),k=g.hz-Math.abs(x);P<k?(D=Math.sign(M)||1,T=0,C=-P):(D=0,T=Math.sign(x)||1,C=-k)}else D/=C,T/=C;let[A,v]=s(g,M+D*(l-C),x+T*(l-C));a.x=A,a.z=v,u=[D*g.c+T*g.s,-D*g.s+T*g.c]});return u},t.clear=(a,l)=>{for(let o=2;o<=18;o++){let u=o/18,d=a[0]+(l[0]-a[0])*u,h=a[1]+(l[1]-a[1])*u,m=a[2]+(l[2]-a[2])*u,g=h<t.at(d,m)+.2;if(g||e(d,m,.25,M=>{if(!(M.thin||g)&&!(h<M.y0||h>M.y1+Math.max(0,M.slope||0)))if(M.r)Math.hypot(d-M.x,m-M.z)<M.r+.2&&(g=!0);else{let[x,p]=n(M,d,m);Math.abs(x)<M.hx+.2&&Math.abs(p)<M.hz+.2&&(g=!0)}}),g)return Math.max(.12,(o-1.4)/18)}return 1},t.box=(a,l,c,o,u,d,h,m)=>{let g=(h||0)/2,M=Object.assign({hx:o,hy:u,hz:d,c:[a,l+u,c],rot:[0,Math.sin(g),0,Math.cos(g)],fric:.5,bounce:.1,R:Math.hypot(o,u,d)},m);return M.mass==null&&(M.mass=M.cone?3.2*o*o*u/.0144:o*u*d*8*24),M.home={c:M.c.slice(),rot:M.rot.slice()},t.props.push(M),M},t.ball=(a,l,c,o,u)=>{let d=Object.assign({r:o,c:[a,l+o,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:o},u);return d.mass==null&&(d.mass=4*Math.PI*o*o*1.2),d.home={c:d.c.slice(),rot:d.rot.slice()},t.props.push(d),d},t.movers=[],t.mover=a=>(t.movers.push(a),a),t.basis=a=>{let[l,c,o,u]=a.rot;return[[1-2*(c*c+o*o),2*(l*c+o*u),2*(l*o-c*u)],[2*(l*c-o*u),1-2*(l*l+o*o),2*(c*o+l*u)],[2*(l*o+c*u),2*(c*o-l*u),1-2*(l*l+c*c)],a.c]},t}function ap(i,t){let e=i.length,n=i[0].length,s=[],r=(u,d,h,m,g)=>.5*(2*d+(h-u)*g+(2*u-5*d+4*h-m)*g*g+(3*d-u-3*h+m)*g*g*g),a=u=>t?i[(u+e)%e]:i[is(u,0,e-1)],l=0;for(let u=0;u<(t?e:e-1);u++)for(let d=0;d<16;d++){let h=[];for(let m=0;m<n;m++)h.push(r(a(u-1)[m],a(u)[m],a(u+1)[m],a(u+2)[m],d/16));s.push(h)}return s.push(a(t?0:e-1).slice()),s.forEach((u,d)=>{d&&(l+=Math.hypot(u[0]-s[d-1][0],u[1]-s[d-1][1])),u.s=l}),{S:s,L:l,at:u=>{u=is(u,0,l);let d=0,h=s.length-1;for(;h-d>1;){let M=d+h>>1;s[M].s<=u?d=M:h=M}let m=(u-s[d].s)/(s[h].s-s[d].s||1),g=s[d].map((M,x)=>M+(s[h][x]-M)*m);return g.yaw=Math.atan2(s[h][0]-s[d][0],s[h][1]-s[d][1]),g},near:(u,d)=>{let h=1e9,m=0,g=null;for(let M=1;M<s.length;M++){let x=s[M-1],p=s[M],w=p[0]-x[0],D=p[1]-x[1],T=w*w+D*D||1,C=is(((u-x[0])*w+(d-x[1])*D)/T,0,1),A=(u-x[0]-w*C)**2+(d-x[1]-D*C)**2;A<h&&(h=A,m=x.s+(p.s-x.s)*C,g=x.map((v,P)=>v+(p[P]-v)*C))}return{d:Math.sqrt(h),s:m,p:g}}}}var _u=8,Ra=26,hc=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function op(i,t,e){e=e||[];let n=new Map;i.forEach((h,m)=>{h.P=ap(h.pts),h.P.S.forEach(g=>{g[2]=h.h?h.h(g[0],g[1]):t(g[0],g[1])});for(let g=1;g<h.P.S.length;g++){let M=h.P.S[g-1],x=h.P.S[g],p=w=>Math.floor(w/_u);for(let w=p(Math.min(M[0],x[0])-Ra);w<=p(Math.max(M[0],x[0])+Ra);w++)for(let D=p(Math.min(M[1],x[1])-Ra);D<=p(Math.max(M[1],x[1])+Ra);D++){let T=w*4096+D;n.has(T)||n.set(T,[]),n.get(T).push(m,g)}}});for(let h of e)h.h==null&&(h.h=t(h.x,h.z));let s=(h,m,g)=>h.r?Math.max(0,Math.hypot(m-h.x,g-h.z)-h.r):Math.hypot(Math.max(0,Math.abs(m-h.x)-h.hx),Math.max(0,Math.abs(g-h.z)-h.hz));function r(h,m){let g=n.get(Math.floor(h/_u)*4096+Math.floor(m/_u)),M=new Map;if(!g)return[];for(let x=0;x<g.length;x+=2){let p=i[g[x]].P.S,w=p[g[x+1]-1],D=p[g[x+1]],T=D[0]-w[0],C=D[1]-w[1],A=T*T+C*C||1,v=Math.max(0,Math.min(1,((h-w[0])*T+(m-w[1])*C)/A)),P=Math.hypot(h-w[0]-T*v,m-w[1]-C*v),k=M.get(g[x]);(!k||P<k.d)&&M.set(g[x],{r:i[g[x]],d:P,s:w.s+(D.s-w.s)*v,h:w[2]+(D[2]-w[2])*v})}return[...M.values()]}function a(h,m){let g={d:99,r:null};for(let M of r(h,m))M.d-M.r.w<g.d&&(g={d:M.d-M.r.w,r:M.r,s:M.s,h:M.h});return g}function l(h,m,g,M,x){let p=0,w=0,D=99,T=(C,A)=>{let v=1/(C+.5)**3;p+=v,w+=v*A,D=Math.min(D,C)};for(let C of r(h,m))T(Math.max(0,C.d-C.r.w),C.h);for(let C of e){let A=s(C,h,m);A<Ra&&T(A,C.h)}return p?w/p+(g-w/p)*hc((D-M)/x):g}let c=(h,m)=>e.reduce((g,M)=>Math.min(g,s(M,h,m)),99),o=null;function u(){o=[],i.forEach((h,m)=>{if(h.rail)return;let g=Math.max(1,Math.round(h.P.L/7)),M=null;for(let x=0;x<=g;x++){let p=h.P.at(h.P.L*x/g),w={x:p[0],y:p[2],z:p[1],n:m,e:[]};M&&(w.e.push(M),M.e.push(w)),o.push(w),M=w}});for(let h=0;h<o.length;h++)for(let m=h+1;m<o.length;m++)o[h].n!==o[m].n&&Math.hypot(o[h].x-o[m].x,o[h].z-o[m].z)<5&&(o[h].e.push(o[m]),o[m].e.push(o[h]))}function d(h,m){o||u();let g=C=>o.reduce((A,v)=>Math.hypot(v.x-C[0],v.z-C[1])<Math.hypot(A.x-C[0],A.z-C[1])?v:A),M=g(h),x=g(m),p=new Map([[M,0]]),w=new Map,D=new Set([M]);for(;D.size;){let C=null;for(let A of D)(!C||p.get(A)<p.get(C))&&(C=A);if(D.delete(C),C===x)break;for(let A of C.e){let v=p.get(C)+Math.hypot(A.x-C.x,A.z-C.z);(!p.has(A)||v<p.get(A)-1e-6)&&(p.set(A,v),w.set(A,C),D.add(A))}}let T=[];for(let C=x;C;C=w.get(C))T.unshift([C.x,C.y,C.z]);return p.has(x)?T:null}return{roads:i,pads:e,around:r,near:a,ground:l,pad:c,way:d,by:h=>i.find(m=>m.id===h).P}}var Mu=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function lp(){let i=[],t=(n,s)=>{let r=[],a=Math.cos(n.yaw),l=Math.sin(n.yaw);for(let c of[-1,-.33,.33,1])for(let o of[-1,-.33,.33,1]){let u=c*(n.hx+s),d=o*(n.hz+s);r.push([n.x+u*a+d*l,n.z-u*l+d*a])}return r},e=(n,[s,r],a)=>{let l=s-n.x,c=r-n.z,o=Math.cos(n.yaw),u=Math.sin(n.yaw);return Math.abs(l*o-c*u)<n.hx+a&&Math.abs(l*u+c*o)<n.hz+a};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),a=t(n,0);return!i.some(l=>Math.hypot(l.x-n.x,l.z-n.z)<r+Math.hypot(l.hx,l.hz)+s&&(a.some(c=>e(l,c,s))||t(l,0).some(c=>e(n,c,s))))},at:(n,s,r)=>i.some(a=>e(a,[n,s],r||0))}}function cp(i,t,e,n,s,r,a){let l=i.wire;i.wire=!0,a=a||{};let[c,o,u,d]=e,h=t.at,m=a.up==null?.03:a.up,g=(M,x)=>{let p=0;for(;p<M;){let w=a.max||3;for(;w>1;w--){if(p+w>M)continue;let v=x(p),P=x(p+w),k=!0;for(let O=1;O<w*2&&k;O++){let W=O/(w*2),Y=v[0]+(P[0]-v[0])*W,Q=v[1]+(P[1]-v[1])*W;(Math.abs(h(Y,Q)-(h(...v)+(h(...P)-h(...v))*W))>.05||!r(Y,Q,h(Y,Q)))&&(k=!1)}if(k)break}let D=x(p),T=x(p+w),C=[(D[0]+T[0])/2,(D[1]+T[1])/2],A=r(C[0],C[1],h(C[0],C[1]));A&&(w>1||r(...D,h(...D))&&r(...T,h(...T)))&&i.line([D[0],h(...D)+m,D[1]],[T[0],h(...T)+m,T[1]],A,a.g,a.w),p+=w}};if(!a.only||a.only==="x")for(let M=o;M<=d+.01;M+=n)g(Math.round((u-c)/s),x=>[c+x*s,M]);if(!a.only||a.only==="z")for(let M=c;M<=u+.01;M+=a.gapZ||n)g(Math.round((d-o)/s),x=>[M,o+x*s]);i.wire=l}function hp(i,t,e,n){let s=i.fc,r=(a,l)=>[t.x0+a*t.step,t.h[l*t.nx+a],t.z0+l*t.step];for(let a=0;a<t.nz-1;a++)for(let l=0;l<t.nx-1;l++)e&&!e(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step)||(n&&(i.fc=n(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l])),i.tri(r(l,a),r(l,a+1),r(l+1,a)).tri(r(l+1,a),r(l,a+1),r(l+1,a+1)));i.fc=s}function up(i,t,e,n,s){let r=t.P.L,a=Math.ceil(r/n),l=4,c=(u,d)=>{let h=Mu(t.P,r*u/a,t.w*(d/l*2-1));return[h.x,e(h.x,h.z)+s,h.z]},o=Array.from({length:l+1},(u,d)=>c(0,d));for(let u=1;u<=a;u++){let d=Array.from({length:l+1},(h,m)=>c(u,m));for(let h=0;h<l;h++)i.quad(o[h],d[h],d[h+1],o[h+1]);o=d}for(let u of t.P.close?[]:[0,r]){let d=t.P.at(u),h=Math.max(2,Math.ceil(t.w/n)),m=(g,M)=>{let x=t.w*g/h,p=M*Math.PI/8,w=d[0]+Math.cos(p)*x,D=d[1]+Math.sin(p)*x;return[w,e(w,D)+s,D]};for(let g=0;g<h;g++)for(let M=0;M<16;M++)i.quad(m(g,M),m(g,M+1),m(g+1,M+1),m(g+1,M))}}var fp=(i,t)=>i.map(e=>Math.max(0,Math.min(1,e*(1+t))));var x_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},dp=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Array.isArray(e)?e.map(sn):sn(e)])),v_={night:dp({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:dp({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},ss=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],pp=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),y_=i=>{if(i<=ss[0][0])return ss[0][1];for(let t=1;t<ss.length;t++)if(i<ss[t][0]){let[e,n]=ss[t-1],[s,r]=ss[t];return n+(r-n)*(i-e)/(s-e)}return ss[ss.length-1][1]},mp=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=y_(t+n*7)/5;return e+pp(i,t,-150,18,15,44)+pp(i,t,246,268,6,24)},Dn=[-176,-76,276],Ca=i=>240+52*Math.exp(-(((i-246)/32)**2)),rn=222,Ue=2.2,__=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function wu(i){let t=Object.fromEntries(Object.entries(x_[i?"dawn":"night"]).map(([y,b])=>[y,typeof b=="string"?sn(b):b])),e=Od(11),n=new nn,s=new nn,r=!!i,a=t.S=v_[i?"dawn":"night"],l=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let y of[n,s])y.sur=new Map([[t.ink,a.metal],[t.dim,a.wood],[t.road,a.stone],[t.leaf,a.tree],[t.sea,a.hull],[t.sand,a.sand]]),y.trunk=a.trunk;let c=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],o=op([...__.map(([y,b,L])=>({id:y,w:b,pts:L})),{id:"rail",rail:1,w:2.4,pts:[[-184,rn],[50,rn],[284,rn]],h:()=>Ue}],mp,c),u=o.by("main"),d=y=>c.find(b=>b.id===y),h=(y,b)=>Math.sin(y*.07+1.3)*Math.cos(b*.055)*1.1+Math.sin(y*.023-b*.031)*1.6,m=(y,b)=>15*hc((Math.max(-150-y,y-252,-48-b)-4)/44),g=sp(-200,-100,300,305,2.5,(y,b)=>{let L=Ca(y),R=hc((b-L+12)/18),I=o.ground(y,b,mp(y,b)+h(y,b)*(1-R)+m(y,b),2.6,15);return I+(-1.4-I)*(b>L-12?R:0)}),M=g.at,x=rp({g:9.8,drag:.02,at:M}),p=lp(),w=(y,b,L,R)=>x.solid(Object.assign({yaw:0,y0:b,y1:L},y,R?{thin:1}:{})),D=(y,b)=>b>196?3:y>70?2:1,T=(y,b,L)=>[y,b??M(y,L),L],C=(y,b,L,R)=>ve(y,M(y,b)+(R||0),b,L),A=(y,b,L)=>{let R=Mu(y,b,L);return R.y=M(R.x,R.z),R};hp(n,g,(y,b)=>M(y,b)>-1.3||b<Ca(y)+14,(y,b,L)=>{let R=o.near(y,b);return R.d<.6&&R.r.rail?a.bed:R.d<-1.6?a.road:L<1.5?a.sand:o.pad(y,b)<1?a.yard:fp(a.grass,.06*Math.sin(y*.11)*Math.cos(b*.13)+.05*Math.sin(L*1.3))}),cp(n,g,[-200,-100,300,300],10,5,(y,b,L)=>L<-.6||o.near(y,b).d<1.6||o.pad(y,b)<.5?null:t.dim,{max:2});for(let y=0;y<40;y++)for(let b=0;b<14;b++){let L=-260+y*16,R=236+b*16;R<Ca(L)-26||(Re(n,[[L,0,R],[L,0,R+16],[L+16,0,R+16],[L+16,0,R]],a.sea,7),!(R<Ca(L)-4)&&(n.wire=!0,n.line([L,0,R],[L+16,0,R],t.sea,7,.8),b<13&&n.line([L,0,R],[L,0,R+16],t.sea,7,.6),n.wire=!1))}let v=(y,b,L)=>o.around(y,b).every(R=>R.r===L||R.d>R.r.w-.1);n.fc=a.road;for(let y of o.roads)y.rail||up(n,y,M,2,.03);n.fc=null;for(let y of o.roads){if(y.rail)continue;let b=y.P.L,L=3;for(let R of[1,-1])for(let I=0;I<b-.1;I+=L){let N=A(y.P,I,y.w*R),q=A(y.P,Math.min(b,I+L),y.w*R);if(v((N.x+q.x)/2,(N.z+q.z)/2,y)){un(n,()=>n.line([N.x,N.y+.05,N.z],[q.x,q.y+.05,q.z],t.road,0,1.2));for(let[K,V]of[[0,.5],[.5,1]]){let tt=J=>{let et=A(y.P,Math.min(b,I+L*J),(y.w-.22)*R);return[et.x,et.y+.07,et.z]};$i(n,tt(K),tt(V),.13,a.line)}}}if(y.w>=2.6)for(let R=1;R<b-2;R+=5){let I=A(y.P,R,0),N=A(y.P,R+2.4,0);v(I.x,I.z,y)&&v(N.x,N.z,y)&&(un(n,()=>n.line([I.x,I.y+.05,I.z],[N.x,N.y+.05,N.z],t.road,0,1)),$i(n,[I.x,I.y+.07,I.z],[N.x,N.y+.07,N.z],.14,a.line))}}let P=(y,b)=>{for(let L=0;L<6;L++){let R=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([I,N])=>{let q=A(o.by(y),b+I,-2.7+L*.98+N);return[q.x,q.y+.08,q.z]});Re(n,R,a.line),n.poly(R,t.road,!0,0,.9)}};for(let[y,b]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])P(y,b);for(let y of[rn-.55,rn+.55])for(let b=-184;b<284;b+=9)n.line([b,Ue+.12,y],[b+9,Ue+.12,y],t.ink,0,1.3),Ne(n,[b,Ue+.08,y],[b+9,Ue+.08,y],.06,a.metal);for(let y=-183;y<284;y+=1.5)un(s,()=>s.line([y,Ue+.05,rn-1],[y,Ue+.05,rn+1],t.dim,0,1.1)),$i(s,[y,Ue+.06,rn-1],[y,Ue+.06,rn+1],.24,a.wood);for(let[y,b]of[[-184,1],[284,-1]]){let L=ve(y,Ue,rn,0);Ce(n,L,-b*5,0,0,9,7.4,9,t.ink);let R=[];for(let I=0;I<=12;I++){let N=Math.PI*I/12;R.push(L(-b*.45,2.6+Math.sin(N)*2.6,-Math.cos(N)*2.6))}Re(n,[L(-b*.45,0,-2.6),...R,L(-b*.45,0,2.6)],a.space),n.poly([L(-b*.45,0,-2.6),...R,L(-b*.45,0,2.6)],t.lamp,!1,0,1.4),w({x:y-b*5,z:rn,hx:4.5,hz:4.5},0,Ue+7.4)}let k=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[y,b]of k)for(let L of[1,-1]){let R=y+L*(b+.7),I=rn-L*3.6,N=ve(R,M(R,I),I,0);Ye(n,N,0,0,0,.09,.09,3.2,5,t.ink);for(let q of[1,-1]){let K=N(-.55,2.6-q*.35,-L*.14),V=N(.55,2.6+q*.35,-L*.14);n.line(K,V,t.lamp,0,1.8),Ne(n,K,V,.07,t.lamp)}w({x:R,z:I,r:.14},M(R,I)-1,M(R,I)+3.2,1)}let O=52,W=y=>{let b=Math.floor(y/O),L=y-b*O,R=b%2?-1:1,I=et=>1-(1-et)**2,N=146,q=R>0?-206:306,K=R>0?306:-206,V=Math.abs(N-q)/13.5,tt=Math.abs(K-N)/13.5,J;if(L<V)J=q+(N-q)*(L/V<.8?L/V*.8/.72:.8/.9+(1-.8/.9)*I((L/V-.8)/.2));else if(L<V+8)J=N;else if(L<V+8+tt){let et=(L-V-8)/tt;J=N+(K-N)*(et<.2?et*et/.36:(.04+.4*(et-.2))/.36)}else return null;return{x:J,dir:R}};x.mover&&x.mover(y=>{let b=W(y);return b&&{x:b.x,y:Ue,z:rn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let y=d("station").h,b=ve(146,y,214.6,Math.PI),L={x:146,z:226.6,hx:26,hz:1.7};ga(n,s,b,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),w({x:146,z:214.6,hx:7.5,hz:2.5},y-1,y+3.2),p.take({x:146,z:213.5,hx:9,hz:4.5}),Li(n,(I,N)=>b(I,4.1+N,2.68),.55,16,a.light,0,1),_r(n,(I,N)=>b(I,4.1+N,2.7),.55,16,t.lamp,0,1.5),Ne(n,b(0,4.1,2.72),b(0,4.5,2.72),.025,a.space),Ne(n,b(0,4.1,2.72),b(.28,4.1,2.72),.03,a.space),n.line(b(0,4.1,2.7),b(0,4.5,2.7),t.lamp).line(b(0,4.1,2.7),b(.28,4.1,2.7),t.lamp);let R=ve(L.x,Ue-1,L.z,0);Ce(n,R,0,0,0,52,1.35,3.4,t.road),un(n,()=>n.line(R(-26,1.37,-1.2),R(26,1.37,-1.2),t.lamp,0,1.4)),$i(n,R(-26,1.38,-1.2),R(26,1.38,-1.2),.3,t.lamp),$i(n,R(-26,1.38,-1.66),R(26,1.38,-1.66),.08,a.line),w(L,Ue-1.5,Ue+.35);for(let I of[-20,-7,7,20])Ye(n,R,I,1.35,1.1,.1,.1,3,5,t.ink),w({x:146+I,z:L.z+1.1,r:.14},Ue,Ue+3.4,1);Ce(n,R,0,4.35,.3,44,.2,3.4,t.ink);for(let I of[-13,0,13])Jh(n,bs(R,I,1.35,1,Math.PI),t.ink),w({x:146+I,z:L.z+1,hx:.85,hz:.3},Ue+.3,Ue+.8)}{let y=d("school"),b=y.h,L=ve(y.x-8,b,y.z,Math.PI/2);ga(n,s,L,{w:42,d:8,fl:3,kind:3,g:1},t,e),w({x:y.x-8,z:y.z,hx:21,hz:4,yaw:Math.PI/2},b-1,b+9.2),Ce(n,L,0,9.2,0,5,3.4,5,t.ink),Li(n,(R,I)=>L(R,11+I,2.54),1.1,20,a.light,0,1),_r(n,(R,I)=>L(R,11+I,2.55),1.1,20,t.lamp,0,1.5),Ne(n,L(0,11,2.58),L(0,11.8,2.58),.05,a.space),Ne(n,L(0,11,2.58),L(-.5,10.8,2.58),.06,a.space),n.line(L(0,11,2.55),L(0,11.8,2.55),t.lamp,0,1.5).line(L(0,11,2.55),L(-.5,10.8,2.55),t.lamp,0,1.5);for(let R of[0,1]){let I=[];for(let N=0;N<40;N++){let q=N/40*6.2832,K=Math.cos(q),V=Math.sin(q);I.push([y.x+6.5+K*(5+R),b+.06,y.z+V*(5+R)+Math.sign(V)*12])}un(n,()=>n.poly(I,t.road,!0)),I.forEach((N,q)=>$i(n,N,I[(q+1)%40],.12,a.line))}for(let R of[1,-1]){let I=ve(y.x+6.5,b,y.z+R*10,0);for(let N of[-1.6,1.6])Ne(n,I(N,0,0),I(N,2,0),.05,a.white,0,5),n.line(I(N,0,0),I(N,2,0),t.ink,0,1.4).line(I(N,2,0),I(N,0,R),t.dim),w({x:y.x+6.5+N,z:y.z+R*10,r:.08},b,b+2,1);Ne(n,I(-1.6,2,0),I(1.6,2,0),.05,a.white,0,5),n.line(I(-1.6,2,0),I(1.6,2,0),t.ink,0,1.4)}p.take({x:y.x,z:y.z,hx:16,hz:28})}{let y=d("park"),b=ve(y.x,y.h,y.z,.5),L=(R,I,N,q,K,V)=>{let tt=b(R,0,I);w({x:tt[0],z:tt[2],hx:N,hz:q,yaw:.5+(V||0)},y.h-.5,y.h+K)};Yd(n,bs(b,-4.5,0,-2,.2),3,.8,t.warm),L(-4.5,-2,1.2,1.2,2.4,.2),qd(n,bs(b,3.5,0,-5,0),t.ink,t.dim);for(let R of[1.3,5.7])for(let I of[-6,-4]){let N=b(R,0,I);w({x:N[0],z:N[2],r:.08},y.h,y.h+2,1)}Qd(n,bs(b,4,0,2,0),t.lamp),L(4,1.7,.4,.4,2.1);{let R=b(4,0,3.5);x.solid({x:R[0],z:R[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:y.h-.5,y1:y.h+.3,slope:1.7})}Li(n,(R,I)=>b(-3+R,.09,4.5+I),2,18,a.sand),Di(n,(R,I,N)=>b(-3+R,.08+N,4.5+I),1.95,2.15,.16,18,a.stone),_r(n,(R,I)=>b(-3+R,.12,4.5+I),2,18,t.dim);for(let[R,I,N]of[[-8,3,1.9],[0,8,3.1]])Jh(n,bs(b,R,0,I,N),t.ink),L(R,I,.85,.3,.46,N);p.take({x:y.x,z:y.z,hx:9.5,hz:9.5})}let Y=d("shrine"),Q=(()=>{let y=[-119,56],b=[Y.x+6,Y.z+9],L=[];for(let R=0;R<=10;R++){let I=R/10;L.push([y[0]+(b[0]-y[0])*I,y[1]+(b[1]-y[1])*I])}return L})();{let[y,b]=[Q[0],Q[10]],L=Math.atan2(b[0]-y[0],b[1]-y[1]),R=Math.hypot(b[0]-y[0],b[1]-y[1]),I=Math.cos(L),N=Math.sin(L),q=(V,tt)=>{let J=y[0]+N*V+I*tt,et=y[1]+I*V-N*tt;return[J,M(J,et)+.06,et]};for(let V=3;V<R;V+=1.1){let tt=Math.min(R,V+1.1),J=(rt,ut)=>[rt[0],rt[1]+ut,rt[2]];for(let[rt,ut]of[[-1.6,0],[0,1.6]])Re(n,[q(V,rt),q(V,ut),q(tt,ut),q(tt,rt)],a.path),Re(n,[J(q(V,rt),.03),J(q(V,ut),.03),J(q(V+.3,ut),.03),J(q(V+.3,rt),.03)],a.stone);let et=Math.round(V/1.1)%2?s:n;un(et,()=>et.line(q(V,-1.6),q(V,1.6),t.road,0,.9))}for(let V of[-1.6,1.6])for(let tt=3;tt<R;tt+=2.5){let J=q(tt,V),et=q(Math.min(R,tt+2.5),V);un(n,()=>n.line(J,et,t.road)),Ne(n,J,et,.12,a.stone)}for(let V=0;V<5;V++){let tt=q(5+V*(R-7)/4,0),J=ve(tt[0],tt[1]-.2,tt[2],L);fn(n,a.torii,()=>zd(n,J,1.25,t.warm,1));for(let et of[-2.12,2.12]){let rt=J(et,0,0);w({x:rt[0],z:rt[2],r:.22},rt[1]-1,rt[1]+4,1)}}p.take({x:(y[0]+b[0])/2,z:(y[1]+b[1])/2,hx:3.4,hz:R/2,yaw:L});let K=ve(Y.x-2,Y.h,Y.z-4,L+Math.PI);Ce(n,K,0,0,0,7,.35,5.4,t.ink),w({x:Y.x-2,z:Y.z-4,hx:3.5,hz:2.7,yaw:L+Math.PI},Y.h-1,Y.h+.35),ga(n,s,bs(K,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let V=K(0,0,-.6);w({x:V[0],z:V[2],hx:2.5,hz:1.5,yaw:L+Math.PI},Y.h,Y.h+3.5)}p.take({x:Y.x,z:Y.z,hx:9,hz:9})}{let y=d("cape"),b=249,L=270,R=M(b,L),I=ve(b,R-.3,L,0);for(let N=0;N<5;N++)Ye(n,I,0,N*2.6,0,2.4-.18*N,2.22-.18*N,2.6,12,0,{fc:N%2?a.torii:a.white});Ye(n,I,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let N=1;N<5;N++)_r(n,(q,K)=>I(q,N*2.6,K),2.4-.9*N/5,12,t.dim);Ye(n,I,0,13,0,2.2,2.2,.3,12,t.ink),fn(n,a.light,()=>Ye(n,I,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),Ye(n,I,0,15.5,0,1.5,.05,1.3,8,t.ink),w({x:b,z:L,r:2.4},R-2,R+17),p.take({x:b,z:L,hx:5,hz:5})}let Z=d("fair"),f={x:Z.x,y:Z.h+17,z:Z.z,r:14.5};{let y=ve(Z.x,Z.h,Z.z,0);for(let b of[-2.4,2.4])for(let L of[1,-1])Ne(n,y(L*6,0,b),y(0,17,b),.28,a.metal,0,6,.18),n.line(y(L*6,0,b),y(0,17,b),t.ink,0,1.6),w({x:Z.x+L*6,z:Z.z+b,r:.3},Z.h-1,Z.h+3,1);Ne(n,y(0,17,-2.6),y(0,17,2.6),.5,t.lamp,0,8),n.line(y(0,17,-2.4),y(0,17,2.4),t.lamp,0,2),Ce(n,y,0,0,0,5,.35,4,t.road),w({x:Z.x,z:Z.z,hx:2.5,hz:2},Z.h-1,Z.h+.35),p.take({x:Z.x,z:Z.z,hx:15,hz:12})}{let y={x:-92,z:239.5,hx:42,hz:10.5},b=ve(y.x,0,243,0);Ce(n,b,0,-2.5,-3.5,84,4.2,21,t.road),w(y,-3,1.7);for(let R=-36;R<=36;R+=12)Ye(n,b,R,1.7,6.2,.22,.3,.5,6,t.ink),w({x:y.x+R,z:249.2,r:.3},1.6,2.2,1);for(let[R,I]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])Wd(n,ve(y.x+R,0,254.4+I,Math.PI/2),I,t,7);let L=ve(-134,0,262,0);Ce(n,L,0,-2.5,0,4.4,4.2,38,t.ink),w({x:-134,z:262,hx:2.2,hz:19},-3,1.7),Ye(n,L,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),w({x:-134,z:278.5,r:.7},1,5.1),p.take({x:-92,z:240,hx:46,hz:12})}let _=312;{let b=_-229,L=ve(60,0,229+b/2,0);Ce(n,L,0,1.1,0,6.4,.3,b,t.road),w({x:60,z:229+b/2,hx:3.2,hz:b/2},.9,1.4);for(let I=231;I<_;I+=2)un(s,()=>s.line([56.8,1.42,I],[63.2,1.42,I],t.dim)),$i(s,[56.8,1.415,I],[63.2,1.415,I],.07,a.wood);for(let I=237;I<_;I+=8)for(let N of[57.2,62.8])Ye(n,ve(N,-3,I,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let R=(I,N,q)=>{n.line([I,2.3,N],[I,2.3,q],t.ink).line([I,1.85,N],[I,1.85,q],t.dim);for(let K=N;K<=q;K+=4)n.line([I,1.4,K],[I,2.3,K],t.ink);w({x:I,z:(N+q)/2,hx:.06,hz:(q-N)/2},1.3,2.3,1)};R(56.9,256,_),R(63.1,256,276),R(63.1,282,_),n.line([56.9,2.3,_],[63.1,2.3,_],t.ink).line([56.9,1.85,_],[63.1,1.85,_],t.dim),w({x:60,z:_,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([I,N],q)=>{let K=1.15+q%2*.25,V=q===3?2.1:1.15;Ye(n,ve(I,-1.6,N,0),0,0,0,V*1.05,V,1.6+K,8,t.ink),w({x:I,z:N,r:V},-2,K)})}let S=[];{let y=Y.h,b=Y.x+2,L=Y.z+3;S.push({x:b,y,z:L,from:[...o.way([0,42],Q[0]),...Q.map(([R,I])=>[R,M(R,I),I])]})}{let y=o.by("mise"),b=y.near(166,161).s,L=A(y,b,15),R=L.yaw-Math.PI/2,I=L.y,N=ve(L.x,I,L.z,R);for(let tt of[-3.4,3.4]){Ce(n,N,tt,-1.5,1.5,.4,4.2,10,t.ink);let J=N(tt,0,1.5);w({x:J[0],z:J[2],hx:.2,hz:5,yaw:R},I-1.5,I+2.7)}{Ce(n,N,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let tt=N(0,0,-3.6);w({x:tt[0],z:tt[2],hx:3.6,hz:.2,yaw:R},I-1.5,I+2.7)}let q=N(0,0,-1.2),K=N(0,0,11),V=N(0,0,14.5);S.push({x:q[0],y:M(q[0],q[2]),z:q[2],from:[...o.way([100,172],[V[0],V[2]]),[V[0],M(V[0],V[2]),V[2]],[K[0],M(K[0],K[2]),K[2]],N(0,0,5)]});for(let tt=0;tt<3;tt++)for(let J=0;J<6;J++){let et=N(-2.65+J*1.06+tt%2*.1,0,4.4);x.box(et[0],M(et[0],et[2])+tt*.92,et[2],.46,.45,.46,R,{col:t.warm})}p.take({x:L.x,z:L.z,hx:5,hz:8,yaw:R})}S.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let y=(L,R,I)=>{let N=u.near(R,I).p;return{name:L,x:R,y:M(R,I),z:I,from:[...o.way([N[0],N[1]],[R,I]),[R,M(R,I),I]]}},b=Object.assign(S[0],{name:"\u795E\u793E"});S.splice(0,3,y("\u99C5",152,206),b,y("\u5B66\u6821",-37,137))}let E=(y,b,L,R)=>{let I=R===3?12+e()*4:R===2?11:7+e()*2.4,N=R===3?10:R===2?8:6.6+e()*1.6,q=b+I/2,K=A(y.P,q,L*(y.w+1.9+N/2+e()*(R===1?.2:1.6))),V=K.yaw-L*Math.PI/2,tt={x:K.x,z:K.z,hx:I/2,hz:N/2,yaw:V};if(q+I/2>y.P.L+2||K.z>Ca(K.x)-26||K.z>214&&K.z<230)return 0;let J=p.pts(tt,.4);if(J.some(([ft,_t])=>o.near(ft,_t).d<1.3)||o.pad(K.x,K.z)<1||!p.free(tt,1))return 0;let et=J.map(([ft,_t])=>M(ft,_t)),rt=Math.min(...et)-.3,ut=Math.max(...et)-rt;if(ut>4)return 0;let at=R===3?4+(e()*4|0):R===2?3+(e()*2|0):e()<.15?1:2,mt=ga(n,s,ve(K.x,rt,K.z,V),{w:I,d:N,fl:at,kind:R,lift:ut,g:D(K.x,K.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:D(K.x,K.z)},t,e);return w({x:K.x,z:K.z,hx:I/2,hz:N/2,yaw:V},rt-1,rt+mt+(R<2?.8:.6)),R===1&&w({x:K.x+Math.sin(V)*(N/2+.65),z:K.z+Math.cos(V)*(N/2+.65),hx:I/2,hz:.65,yaw:V,slope:-.5},rt+ut+2.05,rt+ut+2.65),p.take(tt),I};for(let y of o.roads){if(y.rail)continue;let b=y.id==="mise"?.85:y.id==="ekimae"||y.id==="main"?.3:.08,L=y.id==="eki"||y.id==="ekimae"?.4:0;for(let R of[1,-1]){let I=5;for(;I<y.P.L-6;){let N=e(),q=N<b?1:N<b+L?3:N<b+L+.12?2:0,K=E(y,I,R,q);I+=K?K+1.4+e()*3.2:2.5}}}let B=(y,b,L)=>!p.at(y,b,L)&&o.near(y,b).d>.35&&o.pad(y,b)>0;for(let y of o.roads)if(!y.rail)for(let b=9;b<y.P.L-4;b+=25){let L=y.id==="main"||Math.round(b/25)%2?1:-1,R=A(y.P,b,L*(y.w+.8));if(!B(R.x,R.z,.3)||R.y<1)continue;let I=ve(R.x,R.y,R.z,L>0?R.yaw:R.yaw+Math.PI);l.push(kd(n,s,I,t,e()<.35?0:D(R.x,R.z),N=>[N[0],M(N[0],N[2])+.06,N[2]])),w({x:R.x,z:R.z,r:.1},R.y-1,R.y+5,1)}for(let y of["main","eki","umi","ue","kita"]){let b=o.roads.find(R=>R.id===y),L=null;for(let R=14;R<b.P.L-6;R+=28){let I=A(b.P,R,-(b.w+1));if(!B(I.x,I.z,.3)||I.y<1.2){L=null;continue}let N=ve(I.x,I.y,I.z,I.yaw);Ye(n,N,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(N(-.9,7.4,0),N(.9,7.4,0),t.ink).line(N(-.7,6.8,0),N(.7,6.8,0),t.ink),w({x:I.x,z:I.z,r:.16},I.y-1,I.y+8,1);let q=[-.8,0,.8].map(K=>N(K,7.45,0));L&&q.forEach((K,V)=>Kh(n,L[V],K,.8,6,t.dim,0,.8)),L=q}}let z=0;for(let y=0;y<260&&z<16;y++){let b=o.roads[e()*(o.roads.length-1)|0],L=e()<.5?1:-1,R=A(b.P,e()*b.P.L,L*(b.w+1.25)),I={x:R.x,z:R.z,hx:.95,hz:2.2,yaw:R.yaw};b.rail||R.z>214||p.pts(I,.2).some(([N,q])=>o.near(N,q).d<.15)||!p.free(I,.5)||Math.abs(M(R.x+Math.sin(R.yaw)*2,R.z+Math.cos(R.yaw)*2)-M(R.x-Math.sin(R.yaw)*2,R.z-Math.cos(R.yaw)*2))>.5||(Gd(n,s,ve(R.x,R.y,R.z,R.yaw),[t.ink,t.warm,t.sea][z%3],t),w(I,R.y-.5,R.y+1.45),p.take(I),z++)}let H=0;for(let y=0;y<200&&H<9;y++){let b=o.roads[e()*(o.roads.length-1)|0],L=e()<.5?1:-1,R=A(b.P,e()*b.P.L,L*(b.w+.9)),I={x:R.x,z:R.z,hx:.5,hz:.35,yaw:R.yaw-L*Math.PI/2};b.rail||R.z>214||p.pts(I,.1).some(([N,q])=>o.near(N,q).d<.3)||!p.free(I,.4)||(Vd(n,s,ve(R.x,R.y,R.z,I.yaw),t),w(I,R.y-.5,R.y+1.85),p.take(I),H++)}{let y=null;for(let[b,L]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let R=M(b,L),I=Xd(n,ve(b,R-.3,L,Math.atan2(1,.2)),27,t.ink);w({x:b,z:L,r:2.6},R-2,R+24),p.take({x:b,z:L,hx:3.5,hz:3.5}),y&&I.forEach((N,q)=>Kh(n,y[q],N,5,10,t.dim,5,.8)),y=I}}for(let y=0,b=0;y<1500&&b<330;y++){let L=-190+e()*480,R=-92+e()*320,I=o.near(L,R).d,N=M(L,R),q=Math.max(-154-L,L-256,-40-R)>0;if(I<3||N<1.6||p.at(L,R,1.6)||o.pad(L,R)<1.5||R>212&&R<232||!q&&e()<.35)continue;let K=4+e()*3.4;Hd(n,ve(L,N-.15,R,e()*6),K,t.leaf),w({x:L,z:R,r:.24},N-1,N+K*.9,1),p.take({x:L,z:R,hx:.5,hz:.5}),b++}{let y=(b,L)=>{let R=Math.hypot(L[0]-b[0],L[1]-b[1]),I=Math.round(R/6),N=Math.atan2(L[0]-b[0],L[1]-b[1]),q=null;for(let K=0;K<=I;K++){let V=b[0]+(L[0]-b[0])*K/I,tt=b[1]+(L[1]-b[1])*K/I,J=M(V,tt);if(J<.6||Math.abs(tt-rn)<5){q=null;continue}if(n.line([V,J,tt],[V,J+1.15,tt],t.ink,0,1.3),Ne(n,[V,J-.2,tt],[V,J+1.15,tt],.09,a.wood),q){for(let et of[.5,1])n.line([q[0],q[1]+et,q[2]],[V,J+et,tt],t.ink),Ne(n,[q[0],q[1]+et,q[2]],[V,J+et,tt],.055,a.wood);w({x:(q[0]+V)/2,z:(q[2]+tt)/2,hx:.08,hz:R/I/2+.05,yaw:N},Math.min(q[1],J)-1,Math.max(q[1],J)+1.15,1)}q=[V,J,tt]}};y([Dn[0],236],[Dn[0],Dn[1]]),y([Dn[0],Dn[1]],[Dn[2],Dn[1]]),y([Dn[2],Dn[1]],[Dn[2],286])}for(let[y,b]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let L=A(u,y,b);x.box(L.x,L.y,L.z,.2,.36,.2,L.yaw,{cone:1,col:t.warm,kick:.9})}for(let[y,b,L]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])x.ball(y,M(y,b),b,L,{col:t.lamp,bounce:.62,kick:1.1});for(let[y,b,L]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let R=0;R<L;R++){let I=y+R%3*1,N=b+R%3*.1,q=x.floor(I,N,9e3,0);x.box(I,q+(R/3|0)*.72,N,.38,.35,.38,.1*(R%3),{col:a.wood})}if(r){let y=(b,L)=>[60+b,40+L,520];Li(n,y,32,40,a.sign,5,1),n.ring(y,32,48,t.warm,5,2.4),n.ring(y,26,48,t.lamp,5,1.4);for(let b=0;b<24;b++){let L=b/24*6.283,R=b%2?43:51;Re(n,[y(Math.cos(L-.03)*37,Math.sin(L-.03)*37),y(Math.cos(L)*R,Math.sin(L)*R),y(Math.cos(L+.03)*37,Math.sin(L+.03)*37)],a.sign,5,1),n.line(y(Math.cos(L)*37,Math.sin(L)*37),y(Math.cos(L)*R,Math.sin(L)*R),t.lamp,5,1.6)}}else{for(let L=0;L<300;L++){let R=e()*6.283,I=.1+e()*1.3,N=420,q=Math.sin(R)*Math.cos(I)*N+50,K=Math.sin(I)*N,V=Math.cos(R)*Math.cos(I)*N+100,tt=.5+e()*1.1;Re(n,[[q-tt,K,V],[q,K-tt,V],[q+tt,K,V],[q,K+tt,V]],a.white,5,1),n.line([q-tt,K,V],[q+tt,K,V],t.road,5,1).line([q,K-tt,V],[q,K+tt,V],t.road,5,1)}let y=(L,R)=>[-90+L,150+R,480],b=[];for(let L=0;L<=20;L++){let R=-1.57+L/20*Math.PI;b.push(y(Math.cos(R)*20,Math.sin(R)*20))}for(let L=20;L>=0;L--){let R=-1.57+L/20*Math.PI;b.push(y(Math.cos(R)*11,Math.sin(R)*20))}for(let L=0;L<20;L++)Re(n,[b[L],b[L+1],b[40-L],b[41-L]],t.lamp,5,1);n.poly(b,t.lamp,!0,5,1.6)}let U=A(u,u.near(100,172).s,0),F=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:M(0,3),z:3,yaw:0};return{mode:"run",P:x,pal:t,W:u,frame:n,fine:s,land:g,net:o,lights:i?[]:S,lamps:r?[]:l,props:x.props,start:F,gate:i?{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:y=>{let b=Math.max(Dn[0]+.4,Math.min(Dn[2]-.4,y.x)),L=Math.max(Dn[1]+.4,Math.min(_-.4,y.z));b===y.x&&L===y.z||(y.x=b,y.z=L,y.y=Math.max(y.y,M(b,L)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([y,b,L,R,I])=>({name:y,x:b,z:L,at:[R,I],r:y==="\u685F\u6A4B"?26:y==="\u6E2F"?32:20,h:y==="\u89B3\u89A7\u8ECA"?34:y==="\u706F\u53F0"?20:y==="\u9244\u5854"?28:12})),draw(y,b,L,R){let I=(ut,at,mt,ft)=>y.line(ut,at,mt,ft),N=W(b),q=1e9;if(N){for(let ut of[-8.7,8.7]){let at=N.x+ut;if(at>-190&&at<290){let mt=ve(at,Ue,rn,0);Jd(R.fill,mt,t),R.dev&&jd(I,mt,t.ink,t.lamp)}}q=N.x}for(let[ut,at]of k){let mt=N?(q-ut)*N.dir:99,ft=mt>-75&&mt<22,_t=ft?.02:1.25;for(let Ct of[1,-1]){let Dt=ut+Ct*(at+.7),$=rn-Ct*3.6,bt=M(Dt,$)+.9,Et=6,kt=vt=>[Dt-Ct*Math.cos(_t)*(at*2+.4)*vt/Et,bt+Math.sin(_t)*(at*2+.4)*vt/Et,$];for(let vt=0;vt<Et;vt++)Ne(R.fill,kt(vt),kt(vt+1),.05,vt%2?a.space:t.lamp);if(R.dev&&I(kt(0),kt(Et),t.warm,1.8),ft){for(let vt of[0,1])if(Math.floor(b*2.4)%2===vt){let re=(Gt,zt)=>[Dt+(vt?.4:-.4)+Gt,bt+1.1+zt,$-Ct*.15];Li(R.shine,re,.16,10,t.warm),R.dev&&R.ring(re,.16,8,t.warm,2.4)}}}}let{x:K,y:V,z:tt,r:J}=f,et=b*.06,rt=12;for(let ut of[-1.4,1.4]){let at=(mt,ft,_t)=>[K+mt,V+ft,tt+ut+(_t||0)];Di(R.fill,at,J-.18,J+.18,.24,36,t.lamp),Di(R.fill,at,J*.62-.08,J*.62+.08,.12,24,a.metal),R.dev&&(R.ring(at,J,36,t.lamp,1.4),R.ring(at,J*.62,24,t.ink,.9))}for(let ut=0;ut<rt;ut++){let at=et+ut/rt*6.2832,mt=Math.cos(at),ft=Math.sin(at),_t=Et=>[K+mt*J,V+ft*J,tt+Et];Ne(R.fill,_t(-1.4),_t(1.4),.09,t.lamp);for(let Et of[-1.4,1.4])Ne(R.fill,[K,V,tt+Et],_t(Et),.07,a.metal),R.dev&&I([K,V,tt+Et],_t(Et),t.ink,.9);let Ct=K+mt*J,Dt=V+ft*J-.4,$=[a.torii,t.lamp,a.awns[1]][ut%3],bt=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Et,kt,vt])=>[Ct+Et,Dt+kt,tt+vt]);fn(R.fill,$,()=>{for(let[Et,kt,vt,re]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])R.fill.quad(bt[Et],bt[kt],bt[vt],bt[re])});for(let Et of[-.83,.83])Re(R.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([kt,vt])=>[Ct+kt,Dt+vt,tt+Et]),a.light);if(R.dev)for(let Et of[-.8,.8])y.poly([[Ct-.8,Dt,tt+Et],[Ct+.8,Dt,tt+Et],[Ct+1,Dt-1.7,tt+Et],[Ct-1,Dt-1.7,tt+Et]],ut%2?t.warm:t.road,1,1);if(R.dev)for(let[Et,kt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])I([Ct+Et,Dt+kt,tt-.8],[Ct+Et,Dt+kt,tt+.8],ut%2?t.warm:t.road,1)}if(!r&&R.dev){let ut=b*.5,at=249,mt=270,ft=M(249,270)+14.2;for(let _t of[0,Math.PI])for(let Ct of[-.05,0,.05])I([at,ft,mt],[at+Math.sin(ut+_t+Ct)*90,ft+1+Ct*40,mt+Math.cos(ut+_t+Ct)*90],R.mix(t.bg,t.lamp,.4),1)}},route:(y,b)=>{let L=[],R=Math.sign(b-y)||1;for(let I=y+4*R;(b-I)*R>0;I+=5*R){let N=u.at(I);L.push([N[0],N[2],N[1]])}return L}}}var yn=(i,t)=>i*60+(t||0),bu={nagi:{name:"\u30CA\u30AE",home:"nagi",wake:yn(5,10),bed:yn(22,30),think:2.6,early:6,walk:1.35,run:3.4,ride:!1,needs:{energy:1,food:1,water:1,people:.8,play:.9,quiet:1.2},taste:{swim:.5,sea:.35,run:.12,sit:.2,plant:.15,read:0,ball:-.1,explore:0,shrine:.1},work:{act:"keep",days:[0,1,3,4,5],from:yn(9),to:yn(14),pay:3},want:["seed","mugicha","tenugui"],habit:{act:"run",from:yn(5),to:yn(6)}},ren:{name:"\u30EC\u30F3",home:"ren",wake:yn(4,40),bed:yn(21,50),think:.9,early:2,walk:1.6,run:4.2,ride:!0,needs:{energy:1,food:1.1,water:1.1,people:1.35,play:1.2,quiet:.8},taste:{swim:-.35,sea:.05,run:.05,sit:-.05,plant:-.05,read:.25,ball:.2,explore:.45,shrine:0},work:{act:"train",days:[0,1,2,3,4],from:yn(5,30),to:yn(14,30),pay:3,away:!0},want:["bell","mugicha","lace"]},kaya:{name:"\u30AB\u30E4",home:"kaya",wake:yn(5,20),bed:yn(22),think:1.4,early:22,walk:1.5,run:4.6,ride:!1,needs:{energy:.95,food:1.1,water:1.15,people:1,play:1.1,quiet:.9},taste:{swim:.05,sea:.1,run:.5,sit:.05,plant:.1,read:.1,ball:.1,explore:.05,shrine:.25},work:{act:"carry",days:[0,1,2,4,5],from:yn(10),to:yn(15),pay:3},want:["lace","mugicha","tenugui"]}};var gp=[{id:"mugicha",name:"\u3080\u304E\u8336",yen:100,use:"drink"},{id:"lace",name:"\u304F\u3064\u3072\u3082",yen:200,use:"color"},{id:"seed",name:"\u82B1\u306E\u7A2E",yen:200,use:"plant"},{id:"tenugui",name:"\u624B\u306C\u3050\u3044",yen:400,use:"wear"},{id:"bell",name:"\u81EA\u8EE2\u8ECA\u306E\u30D9\u30EB",yen:600,use:"sound"}],xp=300,vp=300;var M_=[{id:"nagi",name:"\u30CA\u30AE\u306E\u5BB6",tags:["home"],road:["naka",62,1]},{id:"ren",name:"\u30EC\u30F3\u306E\u5BB6",tags:["home"],road:["eki",62,1]},{id:"kaya",name:"\u30AB\u30E4\u306E\u5BB6",tags:["home"],road:["ue",52,1]},{id:"shop",name:"\u99C5\u524D\u306E\u68DA",tags:["shop"],road:["ekimae",22,1],cap:4},{id:"station",name:"\u99C5",tags:["station","read","meet"],at:[146,207],look:[146,214],cap:4},{id:"bench",name:"\u99C5\u524D\u306E\u30D9\u30F3\u30C1",tags:["sit","meet"],at:[156,206.5],look:[156,200],seat:!0,cap:3},{id:"park",name:"\u516C\u5712",tags:["sit","plant","ball","meet"],at:[27,68],look:[27,60],seat:!0,cap:4},{id:"school",name:"\u6821\u5EAD",tags:["ball","run","meet"],at:[-37,137],look:[-48,137],cap:4},{id:"shrine",name:"\u795E\u793E",tags:["shrine","sit","read"],at:[-140,32],look:[-150,16],seat:!0,cap:4},{id:"pier",name:"\u685F\u6A4B",tags:["sea","sit","meet"],at:[59,262],look:[40,300],seat:!0,cap:4},{id:"cape",name:"\u706F\u53F0",tags:["sea","far"],at:[244,258],look:[262,290],cap:3},{id:"port",name:"\u6E2F",tags:["sea","read","far"],at:[-60,244],look:[-70,262],cap:3},{id:"fair",name:"\u89B3\u89A7\u8ECA",tags:["far","read"],at:[188,200],look:[188,184],cap:3},{id:"hill",name:"\u5742\u306E\u4E0A",tags:["sit","far"],at:[0,4],look:[30,120],seat:!0,cap:3},{id:"cove",name:"\u6D77",tags:["swim"],at:[46,240],via:[[60.6,226.5],[53.5,227.5]],look:[38,270],cap:3,loop:[[46,258],[30,262],[22,272],[34,281],[48,272]]}];function yp(i){let t=i.lives||M_,e={};for(let n of t){let s={cap:2,tags:[],...n};if(s.road){let[r,a,l]=s.road,c=i.net.by(r),o=i.net.roads.find(g=>g.id===r),u=c.at(a),d=l*(o.w+.5),h=Math.cos(u.yaw),m=Math.sin(u.yaw);s.at=[u[0]+h*d,u[1]-m*d],s.look=s.look||[u[0]-h*d,u[1]+m*d]}e[s.id]=s}return e}var Su=["energy","food","water","people","play","quiet"],fc=(i,t,e)=>Math.max(t,Math.min(e,i)),uc=i=>1-(1-fc(i,0,1))**2.4,w_={energy:1.2,food:1.3,water:.9,people:1,play:.9,quiet:.8},Mi=i=>(i%1440+1440)%1440,Au=i=>Math.floor(i/1440)%7,dn={eat:{name:"\u3054\u306F\u3093\u3092\u98DF\u3079\u308B",home:1,dur:[25,40],gain:{food:.75,water:.4},again:1},water:{name:"\u6C34\u3092\u98F2\u3080",home:1,dur:[4,6],gain:{water:.7},again:1},rest:{name:"\u5BB6\u3067\u4F11\u3080",home:1,dur:[30,60],gain:{energy:.12,quiet:.5}},bath:{name:"\u304A\u3075\u308D\u306B\u5165\u308B",home:1,dur:[20,35],hours:[1110,1350],gain:{quiet:.35,energy:.08},once:1},radio:{name:"\u30E9\u30B8\u30AA\u3092\u805E\u304F",home:1,dur:[20,45],hours:[1080,1380],gain:{quiet:.2,play:.15}},picnic:{name:"\u5916\u3067\u304A\u306B\u304E\u308A\u3092\u98DF\u3079\u308B",tag:"sit",like:"sit",dur:[25,35],hours:[600,1110],gain:{food:.55,quiet:.2},again:1},tea:{name:"\u3080\u304E\u8336\u3092\u98F2\u3080",here:1,bag:"mugicha",dur:[4,6],gain:{water:.6},again:1},buy:{name:"\u8CB7\u3044\u7269\u3092\u3059\u308B",tag:"shop",dur:[6,11],hours:[420,1200],gain:{}},swim:{name:"\u6CF3\u3050",tag:"swim",like:"swim",dur:[30,50],hours:[330,1110],gain:{play:.65,quiet:.35,energy:-.12},sport:1},run:{name:"\u8D70\u308B",loop:1,like:"run",dur:[25,45],hours:[300,1200],gain:{play:.6,energy:-.12},sport:1},ride:{name:"\u81EA\u8EE2\u8ECA\u3067\u77E5\u3089\u306A\u3044\u9053\u3078\u884C\u304F",loop:1,like:"explore",dur:[35,60],hours:[330,1200],gain:{play:.6,energy:-.1},sport:1},sea:{name:"\u6D77\u3092\u898B\u308B",tag:"sea",like:"sea",dur:[20,40],hours:[300,1230],gain:{quiet:.45,play:.12}},sit:{name:"\u30D9\u30F3\u30C1\u3067\u4F11\u3080",tag:"sit",like:"sit",dur:[15,30],hours:[360,1260],gain:{quiet:.32,energy:.06}},read:{name:"\u306F\u308A\u7D19\u3092\u8AAD\u3080",tag:"read",like:"read",dur:[8,15],hours:[360,1200],gain:{play:.18}},ball:{name:"\u30DC\u30FC\u30EB\u3067\u904A\u3076",tag:"ball",like:"ball",dur:[18,35],hours:[420,1110],gain:{play:.45,energy:-.06},sport:1},shrine:{name:"\u795E\u793E\u3078\u884C\u304F",tag:"shrine",like:"shrine",dur:[10,18],hours:[330,1140],gain:{quiet:.28}},view:{name:"\u9AD8\u3044\u6240\u304B\u3089\u753A\u3092\u898B\u308B",tag:"far",like:"explore",dur:[12,25],hours:[330,1230],gain:{quiet:.25,play:.15}},plant:{name:"\u82B1\u306E\u7A2E\u3092\u307E\u304F",tag:"plant",like:"plant",bag:"seed",dur:[12,18],hours:[360,1140],gain:{play:.25}},tend:{name:"\u82B1\u306B\u6C34\u3092\u3084\u308B",tag:"plant",like:"plant",dur:[6,10],hours:[330,1140],gain:{play:.15}},visit:{name:"\u4F1A\u3044\u306B\u884C\u304F",friend:1,dur:[6,12],hours:[420,1230],gain:{people:.45},again:1},sleep:{name:"\u7720\u308B",home:1,dur:[60,600],gain:{},again:1},keep:{name:"\u68DA\u306E\u5E97\u756A\u3092\u3059\u308B",tag:"shop",job:1},train:{name:"\u96FB\u8ECA\u3067\u4ED5\u4E8B\u3078\u884C\u304F",tag:"station",job:1},carry:{name:"\u8377\u7269\u3092\u304F\u3070\u308B",tag:"shop",job:1},meet:{name:"\u7D04\u675F\u306E\u5834\u6240\u3078\u884C\u304F",job:1},asked:{name:"\u6C17\u306B\u306A\u3063\u305F\u6240\u3078\u884C\u304F"},wait:{name:"\u7ACB\u3061\u6B62\u307E\u308B"},talk:{name:"\u8A71\u3059"}},Es={run:{name:"\u3044\u3063\u3057\u3087\u306B\u8D70\u308B",like:"run"},sea:{name:"\u3044\u3063\u3057\u3087\u306B\u6D77\u3092\u898B\u308B",like:"sea",dur:35},ball:{name:"\u3044\u3063\u3057\u3087\u306B\u30DC\u30FC\u30EB\u3067\u904A\u3076",like:"ball",dur:30},swim:{name:"\u3044\u3063\u3057\u3087\u306B\u6CF3\u3050",like:"swim",dur:35},tea:{name:"\u3044\u3063\u3057\u3087\u306B\u3080\u304E\u8336\u3092\u98F2\u3080",like:"sit",dur:25}},Pa=(i,t)=>{let e=i.D.work,n=Math.floor(t/1440);return e&&e.days.includes(Au(t))?{kind:"work",act:e.act,at:n*1440+e.from,to:n*1440+e.to,id:"w"+n}:null};function rs(i,t){let e=i.dates.filter(n=>n.who.includes(t.id)&&!n.end&&i.min<n.at+60).map(n=>({kind:"date",act:"meet",at:n.at,to:n.at+n.dur,id:n.id,date:n}));for(let n of[i.min,i.min+1440]){let s=Pa(t,n);s&&i.min<s.to-30&&!t.done.includes(s.id)&&e.push(s)}return e.sort((n,s)=>n.at-s.at)}var Tu=(i,t,e)=>e.kind==="date"?e.date.spot:i.byTag(dn[e.act].tag)[0].id,Rs=(i,t,e)=>e.at-i.travel(t,Tu(i,t,e),!0)-(e.kind==="date"?t.D.early:Math.min(12,t.D.early));function Eu(i,t,e){let n=t.seen[e.id];if(n&&i.min-n.at<45&&!n.gone)return{spot:n.spot,sure:.75};let s=e.D.work,r=Mi(i.min);return s&&!s.away&&s.act==="keep"&&s.days.includes(Au(i.min))&&r>s.from+10&&r<s.to-20?{spot:i.byTag("shop")[0].id,sure:.85}:n&&n.gone&&i.min-n.gone<240?null:r>420&&r<1230&&!(s&&s.away&&s.days.includes(Au(i.min))&&r<s.to+30)?{spot:e.D.home,sure:.4}:null}function Ru(i,t){let e=Mi(i.min),n=[],s=t.D,r=t.need,a=rs(i,t)[0],l=a?Rs(i,t,a):1e12,c=e>s.bed||e<s.wake-20,o=(h,m,g)=>{let M=dn[h],x=m&&i.S[m],p=[],w=(O,W)=>{W&&p.push({why:O,v:W})};if(g=g||{},M.hours&&(e<M.hours[0]||e>M.hours[1])||M.bag&&!t.bag[M.bag]||x&&x.id!==s.home&&i.crowd(x.id,t.id)>=x.cap)return;let D=m?i.travel(t,m):0,T=M.dur[0]+i.rand()*(M.dur[1]-M.dur[0]),C=l-i.min-D;if(h!=="sleep"&&C<T){if(C<M.dur[0]*.7)return;T=C}if(M.sport&&(r.energy<.3||r.food<.2)||M.gain&&M.gain.food&&r.food>.6||M.once&&t.last[h]!=null&&i.min-t.last[h]<720||c&&!M.home&&!M.here)return;for(let O in M.gain){let W=M.gain[O],Y=(uc(r[O]+W)-uc(r[O]))*w_[O]*(g.sure||1);w(O,Y)}if(M.like&&w("like",(s.taste[M.like]||0)*(s.taste[M.like]<0?1:.55)),g.parts)for(let O of g.parts)w(...O);if(!M.home&&!M.here&&!M.friend){let O=x?t.went[x.id]:t.last[h];w("new",.2*(O==null?1:fc((i.min-O)/(3*1440),0,1)))}(h==="sea"||h==="view")&&e>1e3&&e<1130&&w("evening",.2),(h==="run"||h==="swim")&&e<450&&w("morning",.16),s.habit&&s.habit.act===h&&e>s.habit.from&&e<s.habit.to&&w("habit",.35),i.hot()>.6&&(h==="swim"||h==="tea"||h==="water")&&w("hot",.12*i.hot()),i.hot()>.7&&(h==="run"||h==="ball")&&w("hot",-.2),w("far",-.0055*Math.min(60,D));let A=t.last[h]==null?1e9:i.min-t.last[h],v=A<(M.friend?60:45)&&!(M.friend&&t.act&&t.act.with!==g.with),P=v?0:M.again?1:A<240?.25:A<720?.6:1,k=p.reduce((O,W)=>O+W.v,0)*P*(g.mul||1);k>.015&&n.push({id:h,spot:m,dur:T,parts:p,mul:P,v:k,rank:g.rank||0,...g.with?{with:g.with}:{},...g.item?{item:g.item}:{}})};for(let h in dn){let m=dn[h];if(!(m.job||!m.dur||h==="sleep"))if(m.here)o(h,null);else if(m.friend){for(let g of i.all)if(g!==t){let M=t.rel[g.id],x=Eu(i,t,g);if(!x||i.min-M.last<100)continue;let p=t.later.find(D=>D.to===g.id&&D.at<=i.min),w=[["friend",.22*M.near]];p&&w.push(["later",.35*(.4+M.near)*fc((i.min-p.at)/600+.5,.5,1.4)]),o(h,x.spot,{with:g.id,sure:x.sure,parts:w,mul:x.sure})}}else if(h==="buy"){let g=b_(i,t);g&&o(h,i.byTag("shop")[0].id,{item:g.id,parts:[["want",g.v]]})}else{if(h==="ride"&&!s.ride)continue;if(h==="tend")for(let g of i.plants)g.by===t.id&&i.min-g.wet>900&&o(h,g.spot,{parts:[["flower",.3]]});else if(m.loop)o(h,null);else if(m.home)o(h,s.home,h==="eat"&&r.food<.12?{rank:2}:{});else for(let g of i.byTag(m.tag))o(h,g.id)}}let u=fc((e>720?e-s.bed:e+1440-s.bed)/90,-9,1);return(e>1140||e<s.wake-40)&&(u>-.8||r.energy<.25)?n.push({id:"sleep",spot:s.home,dur:600,mul:1,v:.5+u,rank:u>.3||r.energy<.15?3:0,parts:[{why:"energy",v:uc(1)-uc(r.energy)},{why:"night",v:.5+Math.max(0,u)}]}):r.energy<.12&&n.push({id:"rest",spot:s.home,dur:90,mul:1,v:1,rank:3,parts:[{why:"energy",v:1}]}),a&&i.min>=l-1&&n.push({id:a.act,spot:Tu(i,t,a),dur:a.to-a.at,mul:1,v:1,rank:5,duty:a,parts:[{why:a.kind==="date"?"date":"work",v:1}]}),n}function b_(i,t){let e=null;for(let n of i.goods){if(n.yen>t.yen)continue;let s=t.D.want.indexOf(n.id),r=t.bag[n.id]||0,a=n.id==="mugicha"?r?0:.08+.4*(1-t.need.water):s<0||t.own.includes(n.id)||r?0:.34-.06*s;n.id==="seed"&&i.plants.some(l=>l.by===t.id)&&(a=0),a>0&&(!e||a>e.v)&&(e={id:n.id,v:a})}return e}function Cu(i){if(!i.length)return[];let t=Math.max(...i.map(a=>a.rank)),e=i.filter(a=>a.rank===t),n=Math.max(...e.map(a=>a.v)),s=e.filter(a=>a.v>=n*.55),r=s.reduce((a,l)=>a+l.v**3,0);return s.map(a=>({o:a,p:a.v**3/r})).sort((a,l)=>l.p-a.p)}var _p=i=>{let t=i.parts.filter(e=>e.v>0).sort((e,n)=>n.v-e.v);return t.filter((e,n)=>n<2&&e.v>t[0].v*.45).map(e=>e.why)};function Mp(i,t){let e=Cu(Ru(i,t));if(!e.length){let a=rs(i,t)[0],l=a?Rs(i,t,a)-i.min:1e9;return l<14?{id:a.act,spot:Tu(i,t,a),dur:a.to-a.at,duty:a,parts:[],v:1,rank:5,why:[a.kind==="date"?"date":"work"],also:[]}:{id:"rest",spot:t.D.home,dur:Math.min(40,Math.max(8,l-i.travel(t,t.D.home)*2)),parts:[],v:.1,rank:0,why:["quiet"],also:[]}}let n=i.rand(),s=0;for(;s<e.length-1&&(n-=e[s].p)>0;)s++;let r=e[s].o;return{...r,why:_p(r),p:e[s].p,also:e.filter(a=>a.o.id!==r.id).slice(0,2).map(a=>({id:a.o.id,spot:a.o.spot,p:a.p,why:_p(a.o)}))}}var Pu={nagi:{food:["\u2026\u2026\u304A\u306A\u304B\u3001\u3059\u3044\u3066\u305F\u3093\u3060","\u3055\u3063\u304D\u304B\u3089\u3001\u304A\u306A\u304B\u304C\u9CF4\u3063\u3066\u308B"],water:["\u306E\u3069\u3001\u304B\u308F\u3044\u3066\u305F","\u6C34\u3001\u98F2\u3082\u3046"],energy:["\u2026\u2026\u3064\u304B\u308C\u3066\u305F\u307F\u305F\u3044","\u3061\u3087\u3063\u3068\u3001\u6A2A\u306B\u306A\u308D\u3046"],people:["\u3060\u308C\u304B\u306E\u58F0\u3001\u805E\u304D\u305F\u3044\u306A","\u2026\u2026\u3055\u307F\u3057\u3044\u306E\u304B\u3082"],play:["\u4F53\u3001\u52D5\u304B\u3057\u305F\u3044","\u3058\u3063\u3068\u3057\u3059\u304E\u305F"],quiet:["\u3057\u305A\u304B\u306A\u6240\u304C\u3044\u3044\u306A","\u5C11\u3057\u3001\u3072\u3068\u308A\u3067"],like:["\u3053\u3053\u3001\u597D\u304D\u306A\u3093\u3060\u3088\u306D","\u2026\u2026\u3046\u3093\u3001\u3053\u308C\u306B\u3057\u3088\u3046"],new:["\u3057\u3070\u3089\u304F\u884C\u3063\u3066\u306A\u3044\u306A","\u305F\u307E\u306B\u306F\u3001\u3042\u3063\u3061"],evening:["\u7A7A\u306E\u8272\u3001\u5909\u308F\u3063\u3066\u304D\u305F"],morning:["\u671D\u306E\u7A7A\u6C17\u3001\u3044\u3044\u306A"],habit:["\u671D\u306F\u3001\u8D70\u308B","\u2026\u2026\u8D77\u304D\u305F\u3002\u8D70\u308D\u3046"],hot:["\u6691\u3044\u306A\u3002\u2026\u2026\u4ECA\u3054\u308D\u6C17\u3065\u3044\u305F"],want:["\u3042\u308C\u3001\u307B\u3057\u304B\u3063\u305F\u3093\u3060"],friend:["\u3069\u3046\u3057\u3066\u308B\u304B\u306A","\u9854\u3001\u898B\u306B\u884C\u3053\u3046\u304B\u306A"],later:["\u3042\u306E\u8FD4\u4E8B\u3001\u3044\u307E\u601D\u3044\u3064\u3044\u305F","\u2026\u2026\u8A00\u3044\u306B\u884C\u3053\u3046"],flower:["\u82B1\u3001\u306E\u3069\u304B\u308F\u3044\u3066\u308B\u304B\u3082"],date:["\u7D04\u675F\u306E\u6642\u9593\u3060","\u305D\u308D\u305D\u308D\u3001\u884C\u3053\u3046"],work:["\u5E97\u756A\u3001\u884C\u304B\u306A\u304D\u3083"],night:["\u2026\u2026\u306D\u3080\u3044","\u3082\u3046\u3001\u5BDD\u3088\u3046"]},ren:{food:["\u304A\u306A\u304B\u3059\u3044\u305F\uFF01","\u306A\u306B\u98DF\u3079\u3088\u3063\u304B\u306A"],water:["\u306E\u3069\u304B\u308F\u3044\u305F\uFF01"],energy:["\u3061\u3087\u3063\u3068\u4F11\u3082","\u8DB3\u304C\u91CD\u3044\u3084"],people:["\u3060\u308C\u304B\u3044\u306A\u3044\u304B\u306A","\u3057\u3083\u3079\u308A\u305F\u3044\uFF01"],play:["\u52D5\u304D\u305F\u3044\uFF01","\u3058\u3063\u3068\u3057\u3066\u308B\u306E\u3001\u3080\u308A"],quiet:["\u305F\u307E\u306B\u306F\u3001\u3072\u3068\u308A\u3067","\u3061\u3087\u3063\u3068\u3001\u307C\u30FC\u3063\u3068\u3057\u3088"],like:["\u3088\u3057\u3001\u3053\u308C\u3060","\u3053\u308C\u3001\u697D\u3057\u3044\u3093\u3060\u3088\u306D"],new:["\u3042\u3063\u3061\u3001\u307E\u3060\u884C\u3063\u3066\u306A\u3044","\u77E5\u3089\u306A\u3044\u9053\u3001\u767A\u898B"],evening:["\u7A7A\u3001\u3059\u3054\u3044\u8272"],morning:["\u671D\u30A4\u30C1\u3001\u6C17\u6301\u3061\u3044\u3044"],hot:["\u3042\u3063\u3064\uFF01"],want:["\u3042\u308C\u3001\u898B\u306B\u884C\u3053"],friend:["\u9854\u3001\u51FA\u3057\u306B\u884C\u3053","\u5143\u6C17\u3057\u3066\u308B\u304B\u306A"],later:["\u7D9A\u304D\u3001\u8A00\u3063\u3066\u306A\u304B\u3063\u305F"],flower:["\u82B1\u3001\u898B\u3066\u3053\u3088"],date:["\u7D04\u675F\u3001\u7D04\u675F\uFF01","\u3088\u3057\u3001\u884C\u3053"],work:["\u59CB\u767A\u3001\u4E57\u3089\u306A\u304D\u3083","\u4ED5\u4E8B\u3001\u884C\u3063\u3066\u304D\u307E\u3059"],night:["\u306D\u3080\u2026\u2026","\u3042\u3057\u305F\u65E9\u3044\u3093\u3060\u3063\u305F"]},kaya:{food:["\u4F55\u304B\u3001\u98DF\u3079\u3088\u3046\u304B\u306A","\u304A\u306A\u304B\u3001\u3059\u3044\u305F\u304B\u3082"],water:["\u304A\u8336\u3001\u98F2\u3082\u3046\u304B\u306A"],energy:["\u5C11\u3057\u3001\u4F11\u3082\u3046\u304B\u306A","\u8DB3\u3001\u4F11\u307E\u305B\u3088\u3046"],people:["\u3060\u308C\u304B\u3001\u3044\u308B\u304B\u306A","\u8A71\u3057\u305F\u3044\u3001\u304B\u3082"],play:["\u5C11\u3057\u3001\u8D70\u308D\u3046\u304B\u306A","\u4F53\u3092\u52D5\u304B\u3057\u305F\u3044\u306A"],quiet:["\u9759\u304B\u306A\u6240\u306B\u884C\u3053\u3046\u304B\u306A","\u3061\u3087\u3063\u3068\u3001\u3072\u3068\u606F"],like:["\u3084\u3063\u3071\u308A\u3001\u3053\u308C\u304B\u306A","\u3046\u3093\u3001\u597D\u304D\u3060\u306A"],new:["\u4E45\u3057\u3076\u308A\u306B\u3001\u884C\u3063\u3066\u307F\u3088\u3046","\u3042\u3063\u3061\u3082\u3001\u3044\u3044\u304B\u3082"],evening:["\u5915\u713C\u3051\u3001\u898B\u3048\u308B\u304B\u306A"],morning:["\u671D\u306E\u9053\u3001\u597D\u304D\u3060\u306A"],hot:["\u65E5\u304B\u3052\u3001\u3042\u308B\u304B\u306A"],want:["\u3042\u308C\u3001\u307E\u3060\u3042\u308B\u304B\u306A"],friend:["\u3044\u308B\u304B\u306A\u3002\u3044\u305F\u3089\u3001\u3044\u3044\u306A","\u5BC4\u3063\u3066\u307F\u3088\u3046\u304B\u306A"],later:["\u8A00\u3048\u305F\u3089\u3001\u8A00\u304A\u3046"],flower:["\u82B1\u3001\u898B\u306B\u884C\u3053\u3046\u304B\u306A"],date:["\u65E9\u3081\u306B\u51FA\u3088\u3046","\u5F85\u305F\u305B\u305F\u304F\u306A\u3044\u304B\u3089"],work:["\u8377\u7269\u3001\u304F\u3070\u308A\u306B\u884C\u3053\u3046"],night:["\u305D\u308D\u305D\u308D\u3001\u5BDD\u3088\u3046\u304B\u306A"]}},Iu={swim:"\u6CF3\u3044\u3067\u304D\u305F",run:"\u8D70\u3063\u3066\u304D\u305F",ride:"\u77E5\u3089\u306A\u3044\u9053\u3092\u898B\u3064\u3051\u305F",sea:"\u6D77\u3001\u898B\u3066\u304D\u305F",ball:"\u30DC\u30FC\u30EB\u3067\u904A\u3093\u3067\u305F",shrine:"\u795E\u793E\u306B\u884C\u3063\u3066\u304D\u305F",view:"\u9AD8\u3044\u6240\u304B\u3089\u753A\u3092\u898B\u3066\u305F",plant:"\u82B1\u306E\u7A2E\u3001\u307E\u3044\u305F\u3093\u3060",tend:"\u82B1\u306B\u6C34\u3092\u3084\u3063\u3066\u304D\u305F",buy:"\u68DA\u3067\u8CB7\u3044\u7269\u3057\u3066\u304D\u305F",read:"\u306F\u308A\u7D19\u3001\u8AAD\u3093\u3067\u304D\u305F",picnic:"\u5916\u3067\u304A\u306B\u304E\u308A\u98DF\u3079\u305F",radio:"\u30E9\u30B8\u30AA\u3001\u304A\u3082\u3057\u308D\u304B\u3063\u305F",keep:"\u4ECA\u65E5\u306F\u5E97\u756A\u3060\u3063\u305F",train:"\u96FB\u8ECA\u3001\u6DF7\u3093\u3067\u305F",carry:"\u8377\u7269\u3001\u304F\u3070\u3063\u3066\u304D\u305F",sit:"\u30D9\u30F3\u30C1\u3067\u98A8\u306B\u5F53\u305F\u3063\u3066\u305F",rest:"\u4ECA\u65E5\u306F\u3086\u3063\u304F\u308A\u3057\u3066\u305F"},dc={hi:{nagi:["\u2026\u2026\u3042\u3001{to}","{to}\u3002\u2026\u2026\u3084\u3042","{to}\u3060"],ren:["{to}\uFF01","\u304A\u3001{to}\u3060\uFF01"],kaya:["{to}\u3001\u3044\u305F","{to}\u3002\u3088\u304B\u3063\u305F\u3001\u4F1A\u3048\u305F","\u3042\u3001{to}"]},hear:{nagi:["\u3046\u3093","\u3044\u3044\u306D","\u305D\u3046\u306A\u3093\u3060"],ren:["\u3044\u3044\u306D\uFF01\u3000\u305D\u308C\u3067\uFF1F","\u3048\u3001\u3044\u3044\u306A\u3042","\u3069\u3046\u3060\u3063\u305F\uFF1F"],kaya:["\u3044\u3044\u306A","\u3078\u3048\u3001\u3088\u304B\u3063\u305F\u306D","\u697D\u3057\u305D\u3046"]},ask:{nagi:["{to}\u306F\u3001\u4F55\u3057\u3066\u305F\u306E"],ren:["{to}\u306F\uFF1F\u3000\u4ECA\u65E5\u306A\u306B\u3057\u3066\u305F\uFF1F"],kaya:["{to}\u306F\u3001\u3069\u3046\u3057\u3066\u305F\uFF1F"]},end:{nagi:["\u3058\u3083\u3042\u3001\u307E\u305F","\u2026\u2026\u307E\u305F\u306D"],ren:["\u3058\u3083\u3001\u307E\u305F\u306D\uFF01","\u3042\u3001\u3082\u3046\u884C\u304F\u306D\uFF01\u3000\u307E\u305F\u306D"],kaya:["\u3058\u3083\u3042\u3001\u307E\u305F\u3002\u4F1A\u3048\u305F\u3089","\u307E\u305F\u306D\u3002\u305F\u3076\u3093\u3001\u3059\u3050"]},again:{ren:["\u3042\u3001\u3053\u306E\u8A71\u3001\u524D\u3082\u3057\u305F\u3063\u3051"]},heard:{nagi:["\u3046\u3093\u3002\u540C\u3058\u306E\u304C\u3044\u3044"],kaya:["\u305D\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044"]},later:{nagi:["\u3053\u306E\u524D\u306E\u8A71\u3001\u3046\u308C\u3057\u304B\u3063\u305F","\u3053\u306E\u524D\u3001\u7B11\u3044\u305F\u304B\u3063\u305F\u3093\u3060","\u3053\u306E\u524D\u306E\u8FD4\u4E8B\u3001\u3044\u307E\u8A00\u3063\u3066\u3044\u3044\uFF1F"]},got:{ren:["\u3044\u307E\u5C4A\u3044\u305F\u306E\uFF1F\u3000\u3046\u308C\u3057\u3044\uFF01","\u3042\u306F\u306F\u3001\u304A\u305D\u3063\u3002\u3042\u308A\u304C\u3068"],kaya:["\u3046\u3093\u3002\u5F85\u3063\u3066\u305F\u3001\u304B\u3082","\u3088\u304B\u3063\u305F\u3002\u805E\u3051\u3066"]},invite:{nagi:["{when}\u3001{what}"],ren:["{when}\u3055\u3001{what}\uFF01"],kaya:["{when}\u3001{what}\u3002\u308F\u305F\u3057\u3082\u3001\u884C\u304F"]},yes:{nagi:["\u3046\u3093\u3001\u884C\u304F"],ren:["\u884C\u304F\u884C\u304F\uFF01"],kaya:["\u884C\u3051\u305F\u3089\u3001\u884C\u304F\u306D"]},sure:{kaya:["\u884C\u304F\u3002\u305C\u3063\u305F\u3044"]},no:{nagi:["\u305D\u306E\u65E5\u306F\u3001\u3061\u3087\u3063\u3068"],ren:["\u3054\u3081\u3093\u3001\u305D\u306E\u65E5\u306F\u3060\u3081\uFF01"],kaya:["\u305D\u306E\u65E5\u306F\u3001\u3080\u305A\u304B\u3057\u3044\u304B\u3082"]},gift:{nagi:["\u3053\u308C\u3001\u3042\u3052\u308B"],ren:["\u3053\u308C\u3001\u3069\u3046\u305E\uFF01"],kaya:["\u3088\u304B\u3063\u305F\u3089\u3001\u3053\u308C"]},thank:{nagi:["\u2026\u2026\u3042\u308A\u304C\u3068\u3046"],ren:["\u3048\u3063\u3001\u3044\u3044\u306E\uFF01\u3000\u3042\u308A\u304C\u3068\u3046"],kaya:["\u308F\u3001\u3046\u308C\u3057\u3044"]},wave:{nagi:["\u2026\u2026\u3042"],ren:["\u304A\u30FC\u3044\uFF01"],kaya:["\uFF08\u624B\u3092\u3075\u308B\uFF09"]},gone:{nagi:["\u3044\u306A\u3044\u3002\u2026\u2026\u307E\u305F\u306B\u3057\u3088\u3046"],ren:["\u3042\u308C\u3001\u3044\u306A\u3044\u3084"],kaya:["\u3044\u306A\u304B\u3063\u305F\u3002\u307E\u305F\u6765\u3088\u3046"]},wait:{nagi:["\u307E\u3060\u304B\u306A\u3002\u2026\u2026\u79C1\u304C\u65E9\u3044\u306E\u304B"],ren:["\u7740\u3044\u305F\uFF01\u3000\u307E\u3060\u304B\u306A"],kaya:["\u65E9\u304F\u7740\u3044\u3061\u3083\u3063\u305F"]},miss:{nagi:["\u6765\u306A\u304B\u3063\u305F\u306A\u3002\u4F55\u304B\u3042\u3063\u305F\u304B\u306A"],ren:["\u3042\u308C\u3001\u65E5\u306B\u3061\u307E\u3061\u304C\u3048\u305F\uFF1F"],kaya:["\u6765\u3089\u308C\u306A\u304B\u3063\u305F\u306E\u304B\u306A"]},front:{kaya:["\u3042\u3001\u307E\u305F\u5148\u306B\u6765\u3061\u3083\u3063\u305F"]}},wp={run:"\u3044\u3063\u3057\u3087\u306B\u8D70\u308D\u3046",sea:"\u6D77\u3001\u898B\u306B\u884C\u3053\u3046",ball:"\u6821\u5EAD\u3067\u904A\u307C\u3046",swim:"\u6CF3\u304E\u306B\u884C\u3053\u3046",tea:"\u3080\u304E\u8336\u3001\u98F2\u3082\u3046"};var Lu=(i,t,e)=>Math.max(t,Math.min(e,i)),pc=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e};var Tr={bike:5.6,swim:1.05,near:24},A_=.9;function mc(i,t,e){return{x:i,y:0,z:t,yaw:e||0,v:0,mode:"run",path:null,s:0,end:null,side:0,px:0,pz:0,bank:0}}function Du(i,t){let e=i.filter((r,a)=>!a||Math.hypot(r[0]-i[a-1][0],r[1]-i[a-1][1])>.3),n=[],s=0;return e.forEach((r,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],o=Math.hypot(c[0]-l[0],c[1]-l[1])||1,u=a<2||a>e.length-3?0:t,d=r[0]+(c[1]-l[1])/o*u,h=r[1]-(c[0]-l[0])/o*u;n.length&&(s+=Math.hypot(d-n[n.length-1][0],h-n[n.length-1][1])),n.push([d,h,s])}),n.L=s,n}function S_(i,t,e){if(Math.hypot(t[0]-e[0],t[1]-e[1])<9||!i.net||!i.net.way)return[t,e];let s=i.net.way(t,e);if(!s)return[t,e];let r=s.map(l=>[l[0],l[2]]),a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]);for(;r.length>1&&a(t,r[1])<a(r[0],r[1]);)r.shift();for(;r.length>1&&a(e,r[r.length-2])<a(r[r.length-1],r[r.length-2]);)r.pop();return[t,...r,e]}var Bu=(i,t,e,n,s,r)=>{let a=s?s.slice().reverse():[],l=r||[],c=a.length?a[a.length-1]:[t.x,t.z],o=l[0]||e;t.path=Du([...a.length?[[t.x,t.z],...a.slice(0,-1)]:[],...S_(i,c,o),...l.slice(1),...l.length?[e]:[]],n??A_),t.s=0},Ap=(i,t)=>{i.path=Du([[i.x,i.z],...t],0),i.s=0},bp=(i,t)=>{let e=1;for(;e<i.length-1&&i[e][2]<t;)e++;let n=i[e-1],s=i[e],r=Lu((t-n[2])/(s[2]-n[2]||1),0,1);return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r]};function Er(i,t,e,n,s){if(!t.path)return t.v=0,!0;let r=t.path,a=r.L-t.s,l=t.mode==="bike"?2.4:5,c=Math.min(e,Math.sqrt(2*l*.5*Math.max(0,a))+.25);if(n>.2?t.v=e:t.v+=Lu(c-t.v,-l*1.6*n,l*n),t.s+=t.v*n,t.s>=r.L-.02){let g=r[r.length-1];return t.x=g[0],t.z=g[1],t.path=null,t.v=0,t.side=0,Sr(i,t,n),!0}let o=bp(r,t.s),u=bp(r,Math.min(r.L,t.s+.5+t.v*.25)),d=Math.hypot(u[0]-o[0],u[1]-o[1])>.02?Math.atan2(u[0]-o[0],u[1]-o[1]):t.yaw,h=0;if(n<=.2&&s)for(let g of s){let M=g.x-o[0],x=g.z-o[1],p=M*Math.sin(d)+x*Math.cos(d),w=M*Math.cos(d)-x*Math.sin(d);p>-.3&&p<3&&Math.abs(w)<.8&&(h=w>0?w-.85:w+.85)}a<3&&(h=0),t.side+=(h-t.side)*Math.min(1,n*3),n>.2&&(t.side=0),t.x=o[0]+Math.cos(d)*t.side,t.z=o[1]-Math.sin(d)*t.side;let m=t.yaw;return t.yaw+=n>.2?pc(t.yaw,d):pc(t.yaw,d)*Math.min(1,n*(t.mode==="swim"?2.5:7)),t.bank+=(Lu(pc(m,t.yaw)/Math.max(n,.001)*t.v*.035,-.35,.35)-t.bank)*Math.min(1,n*6),Sr(i,t,n),!1}function Sr(i,t,e){if(t.mode==="swim"){t.px=t.pz=0,t.y=(i.water||0)+.24;return}let n={x:t.x,y:i.P.floor(t.x,t.z,1e4,0),z:t.z};n.y>i.P.at(t.x,t.z)+.6&&(n.y=i.P.floor(t.x,t.z,t.y+.3)),i.P.push(n,.28,1.6);let s=e&&e<=.2?Math.min(1,e*9):1;t.px+=(n.x-t.x-t.px)*s,t.pz+=(n.z-t.z-t.pz)*s,t.x+=t.px,t.z+=t.pz,t.y=n.y}var as=(i,t,e,n)=>{Math.hypot(t-i.x,e-i.z)>.2&&(i.yaw+=pc(i.yaw,Math.atan2(t-i.x,e-i.z))*Math.min(1,n*3.5))};function Sp(i,t,e,n,s,r){let a=e.x-t.x,l=e.z-t.z,c=Math.hypot(a,l),o=c-s;if(o<.05)return t.v=0,!0;let u=Math.min(n,o*2+.3),d=Math.min(o,u*r);return t.v=r>.2?0:u,t.x+=a/c*d,t.z+=l/c*d,as(t,e.x,e.z,r),Sr(i,t,r),!1}function Nu(i){let t=i.path;if(!t)return;let e=t.filter(s=>s[2]>i.s+2.5).map(s=>[s[0],s[1]]),n=t[t.length-1];i.path=Du([[i.x,i.z],...e.length?e:[[n[0],n[1]]]],0),i.s=0,i.side=0}var Bn=(i,t,e)=>Math.max(t,Math.min(e,i)),Cs=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),E_={energy:.046,food:.12,water:.115,people:.06,play:.075,quiet:.02},Ia={rate:12,ask:.5,refuse:3,meet:6,see:22},gc=i=>{let t=Mi(i);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`},Tp="\u6708\u706B\u6C34\u6728\u91D1\u571F\u65E5",R_=i=>i<600?"\u671D\u306E":i<960?"\u663C\u306E":"\u5915\u65B9\u306E";function Ep(i){let t=i.w,e={min:i.min==null?300:i.min,sec:0,rate:i.rate||Ia.rate,S:yp(t),goods:i.goods||gp,dates:[],plants:[],talks:[],log:[],all:[],by:{},n:1,seed:(i.seed||1)>>>0};e.rand=()=>{let f=e.seed=e.seed+1831565813>>>0;return f=Math.imul(f^f>>>15,f|1),f^=f+Math.imul(f^f>>>7,f|61),((f^f>>>14)>>>0)/4294967296};let n=f=>f[Math.floor(e.rand()*f.length)],s=Object.values(e.S),r={};e.byTag=f=>s.filter(_=>_.tags.includes(f)),e.hot=()=>Bn(1-Math.abs(Mi(e.min)-800)/330,0,1),e.crowd=(f,_)=>e.all.filter(S=>S.id!==_&&S.act&&S.act.spot===f&&S.act.phase!=="think").length,e.near=(f,_)=>e.byTag(_).reduce((S,E)=>!S||Math.hypot(E.at[0]-f.b.x,E.at[1]-f.b.z)<Math.hypot(S.at[0]-f.b.x,S.at[1]-f.b.z)?E:S,null).id;let a=(f,_)=>{let S=f+">"+_;if(r[S]==null){let E=mc(...e.S[f].at);Bu(t,E,e.S[_].at,0,e.S[f].via,e.S[_].via),r[S]=r[_+">"+f]=E.path.L}return r[S]},l=(f,_,S)=>f.D.ride&&_>90?Tr.bike:S&&_>Tr.near||_>170?f.D.run:f.D.walk;e.travel=(f,_,S)=>{let E=e.S[_],B=f.at&&f.at!==_&&e.S[f.at]?a(f.at,_):f.at===_?0:Math.hypot(E.at[0]-f.b.x,E.at[1]-f.b.z)*1.35;return B/l(f,B,S)*e.rate/60};for(let f of i.who||Object.keys(bu)){let _=bu[f],S=e.S[_.home].at,E={id:f,D:_,b:mc(S[0],S[1],0),need:{energy:.95,food:.5,water:.55,people:.45+e.rand()*.2,play:.4+e.rand()*.2,quiet:.7},yen:vp,bag:{},own:[],act:null,at:_.home,in:!0,gone:!1,held:!1,talk:null,say:null,mem:[],last:{},went:{},seen:{},rel:{},later:[],done:[],ask:{n:0,day:-1,last:null,t:-9},sign:null,joy:0};Sr(t,E.b),e.all.push(E),e.by[f]=E}for(let f of e.all)for(let _ of e.all)f!==_&&(f.rel[_.id]={near:.3+e.rand()*.1,last:-9999,met:-9999,told:[]});let c=(f,_,S)=>{_&&(f.say={text:_,t:S||1.6+_.length*.13})},o=(f,_,S)=>{let E=dc[f][_];return E?n(E).replace(/\{(\w+)\}/g,(B,z)=>S[z]):""},u=(f,_,S,E)=>{f.last[_]=e.min,S&&(f.went[S]=e.min),f.mem.push({n:e.n++,act:_,spot:S,min:Math.round(e.min),...E}),f.mem.length>24&&f.mem.shift()},d=(f,_)=>{f.in=_};function h(f,_){let S=_||Mp(e,f);if(f.act={id:S.id,spot:S.spot,dur:S.dur,why:S.why||S.parts.map(E=>E.why),also:S.also||[],rank:S.rank||0,phase:"think",t:0,hurry:!!S.duty,with:S.with,item:S.item,duty:S.duty?{id:S.duty.id,at:S.duty.at,to:S.duty.to,kind:S.duty.kind,date:S.duty.date?S.duty.date.id:null}:null,gain:S.duty?{}:dn[S.id].gain||{},p:S.p==null?1:S.p},!_||S.why){let E=Pu[f.id]&&Pu[f.id][f.act.why[0]];if(E&&!(f.in&&!S.spot)){let B=n(E);(B!==f.lastSay||E.length===1)&&c(f,B),f.lastSay=B}}return e.log.push({min:Math.round(e.min),who:f.id,act:f.act.id,spot:f.act.spot||null,why:f.act.why,p:+f.act.p.toFixed(2),also:f.act.also,with:f.act.with}),e.log.length>(i.keep||300)&&e.log.shift(),f.act}e.decide=h;let m=(f,_)=>{let S=e.S[_.spot];if(!S)return[f.b.x,f.b.z];if(S.id===f.D.home)return S.at;let E=[0,1,-1,2,-2][e.all.filter(U=>U!==f&&U.act&&U.act.spot===_.spot&&U.act.phase!=="think"&&!U.in&&U.act.slot!=null).map(U=>U.act.slot).reduce((U,F,y,b)=>b.includes(U)?U+1:U,0)%5];_.slot=[0,1,-1,2,-2].indexOf(E);let[B,z]=S.look||[S.at[0],S.at[1]+1],H=Math.hypot(B-S.at[0],z-S.at[1])||1;return[S.at[0]+(z-S.at[1])/H*E*.95,S.at[1]-(B-S.at[0])/H*E*.95]},g=(f,_,S,E)=>{let B=f.at&&e.S[f.at],z=S&&e.S[S];Bu(t,f.b,_,E,B&&B!==z&&B.via,z&&B!==z&&z.via),f.at=null};function M(f){let _=f.act,S=f.in,E=_.spot;d(f,!1),f.b.mode="run";let B=m(f,_),z=B;if(_.id==="meet"&&f.id==="kaya"&&!e.dates.find(U=>U.id===_.duty.date).in.length){let U=e.S[_.spot],F=f.b.x-B[0],y=f.b.z-B[1],b=Math.hypot(F,y)||1;b>8&&U&&(z=[B[0]+F/b*3.2,B[1]+y/b*3.2])}if(Math.hypot(f.b.x-z[0],f.b.z-z[1])<.4){f.b.path=null,S&&_.spot===f.D.home&&d(f,!0);return}g(f,z,E),_.fast=l(f,f.b.path.L,_.hurry),f.b.mode=_.fast===Tr.bike?"bike":"run"}function x(f){let _=s.filter(z=>!z.tags.includes("home")&&z.id!=="cove"&&Math.hypot(z.at[0]-f.b.x,z.at[1]-f.b.z)>25),S=_.map(z=>{let H=f.went[z.id],U=Math.hypot(z.at[0]-f.b.x,z.at[1]-f.b.z);return(.25+(H==null?1:Bn((e.min-H)/1440,0,1)))*(f.D.ride?1:60/(60+U))}),E=e.rand()*S.reduce((z,H)=>z+H,0),B=0;for(;B<_.length-1&&(E-=S[B])>0;)B++;return _[B]}function p(f){let _=f.act,S=_.spot&&e.S[_.spot],E=_.duty&&_.duty.date&&e.dates.find(B=>B.id===_.duty.date);if(_.phase="do",_.t=0,S&&(f.at=S.id,S.id===f.D.home&&_.id!=="visit"&&d(f,!0)),f.b.mode="run",_.until=_.duty?_.duty.to:e.min+_.dur,_.from=e.min,_.id==="swim"&&(f.b.mode="swim",w(f)),_.id==="train"&&(_.phase="do",f.gone=!0,f.talk=null),_.id==="sleep"){let B=rs(e,f)[0],z=Math.floor(e.min/1440)*1440+f.D.wake+(Mi(e.min)>720?1440:0),H=!Pa(f,z);_.until=Math.min(z+(H?20+e.rand()*60:e.rand()*15),B?Rs(e,f,B)-30:1e12),_.until<e.min+5&&(_.until=e.min+60)}if(E&&(E.in.includes(f.id)||E.in.push(f.id),E.in.length<2?c(f,o("wait",f.id,{})):T(E)),_.id==="visit"){let B=e.by[_.with];B.in&&B.at===_.spot&&B.act&&B.act.id!=="sleep"&&!B.talk?(d(B,!1),P(f,B)):(!A(B)||Cs(f.b,B.b)>14||!P(f,B))&&(f.seen[B.id]={...f.seen[B.id]||{at:-9999},gone:e.min},c(f,o("gone",f.id,{})),_.until=e.min+1,_.miss=!0)}}let w=f=>{let _=e.S[f.act.spot].loop||[],S=f.id.charCodeAt(0)%2?1:1.12,E=_.reduce((B,z)=>[B[0]+z[0]/_.length,B[1]+z[1]/_.length],[0,0]);_.length&&Ap(f.b,_.map(B=>[E[0]+(B[0]-E[0])*S,E[1]+(B[1]-E[1])*S]))};function D(f){let _=f.act;if(_){if(_.phase==="do"&&!_.miss){if(_.id==="buy"){let S=e.goods.find(E=>E.id===_.item);S&&f.yen>=S.yen&&(f.yen-=S.yen,f.bag[S.id]=(f.bag[S.id]||0)+1,S.use!=="drink"&&S.use!=="plant"&&f.own.push(S.id))}if(_.id==="tea"&&f.bag.mugicha&&f.bag.mugicha--,_.id==="plant"&&f.bag.seed&&(f.bag.seed--,e.plants.push({id:e.n++,by:f.id,spot:_.spot,x:f.b.x+Math.sin(f.b.yaw),z:f.b.z+Math.cos(f.b.yaw),born:e.min,wet:e.min,water:1})),_.id==="tend")for(let S of e.plants)S.by===f.id&&S.spot===_.spot&&(S.wet=e.min,S.water++);_.duty&&_.duty.kind==="work"&&(f.yen+=xp*f.D.work.pay,f.done.push(_.duty.id),f.done.length>9&&f.done.shift()),u(f,_.id,_.spot,_.with?{with:_.with}:{})}if(_.id==="visit"&&(f.last.visit=e.min),f.gone){f.gone=!1;for(let S of e.all)S.seen[f.id]={...S.seen[f.id]||{spot:"station",at:-9999},gone:0}}f.b.mode="run",f.act=null}}function T(f){f.on=e.min,f.to=e.min+(Es[f.act].dur||30);for(let _ of f.who){let S=e.by[_],E=S.act;E.joint=f.id,E.until=f.to-(_==="ren"&&S.rel[f.who.find(B=>B!==_)].near<.6?f.dur*.25:0),E.gain={...dn[f.act].gain||{},people:.45},E.dur=Math.max(5,E.until-e.min),E.lap=0,E.wait=!0,f.act==="swim"&&(S.b.mode="swim")}if(f.act==="run"){f.way=[];let _={b:{x:e.S[f.spot].at[0],z:e.S[f.spot].at[1]},went:{},D:{ride:!1}};for(let S=0;S<3;S++){let E=x(_);f.way.push(E.id),_={..._,b:{x:E.at[0],z:E.at[1]}}}}P(e.by[f.who[0]],e.by[f.who[1]],!0)}function C(f,_){let S=f.act,E=dn[S.id],B=S.joint&&e.dates.find(H=>H.id===S.joint),z=e.all.filter(H=>H!==f&&!H.in&&!H.gone).map(H=>H.b);if(S.t+=_,!f.talk){if(B&&B.act==="run"){let H=e.by[B.who.find(U=>U!==f.id)];if(S.wait){let U=H.act&&H.act.joint===B.id&&H.act.lap>=S.lap&&Cs(f.b,H.b)<12;as(f.b,H.b.x,H.b.z,_),U||_>.2?(S.wait=!1,e.min<S.until-2&&S.lap<B.way.length?(f.b.mode="run",g(f,e.S[B.way[S.lap]].at,B.way[S.lap],.5+.6*B.who.indexOf(f.id))):S.until=e.min):f.id==="kaya"&&!S.front&&Cs(f.b,H.b)>14&&(S.front=!0,c(f,o("front","kaya",{})))}else Er(t,f.b,f.D.run,_,z)&&(S.lap++,S.wait=!0,f.at=null)}else if(f.b.mode==="swim")Er(t,f.b,Tr.swim,_)&&w(f);else if(E.loop||S.id==="carry"&&!S.joint){if(!f.b.path&&!(S.rest>0)){if(S.id==="carry"&&S.out)S.out=!1,g(f,e.S[S.spot].at,S.spot);else{let H=x(f);if(S.out=!0,S.to=H.id,E.loop&&e.min>S.until-4){S.until=e.min;return}g(f,H.at,H.id)}f.b.mode=S.id==="ride"?"bike":"run",f.at=null}if(S.rest>0)S.rest-=_;else if(Er(t,f.b,S.id==="ride"?Tr.bike*.85:S.id==="run"?f.D.run:f.D.walk*1.15,_,z)){S.rest=S.id==="carry"?12:3;let H=S.id==="carry"&&!S.out?S.spot:S.to;f.at=H,f.went[H]=e.min}}else if(f.b.path)Er(t,f.b,f.D.walk,_);else if(S.spot&&e.S[S.spot].look&&!f.in){let H=B&&B.in.length>1?null:B;if(H&&f.id!=="nagi"){let U=e.by[H.who.find(F=>F!==f.id)];if(!U.gone&&Cs(f.b,U.b)<30){as(f.b,U.b.x,U.b.z,_);return}}as(f.b,...e.S[S.spot].look,_)}}}let A=f=>f&&!f.talk&&!f.gone&&!f.in&&!f.held&&f.act&&f.act.id!=="sleep"&&f.b.mode==="run"&&!f.act.joint,v=f=>{let _=rs(e,f)[0];return!_||f.act&&f.act.duty&&f.act.duty.id===_.id&&f.act.phase==="do"?60:Rs(e,f,_)-e.min};function P(f,_,S){if(!S&&(v(f)<3||v(_)<3))return!1;let E=[],B={[f.id]:{to:_.D.name},[_.id]:{to:f.D.name}},z=(N,q,K)=>{let V=o(q,N.id,B[N.id]);V&&E.push({who:N.id,text:V,ev:K})},H=N=>{let q=N===f?_:f,K=N.rel[q.id],V=N.mem.filter(rt=>Iu[rt.act]&&e.min-rt.min<1500&&rt.with!==q.id),tt=V.filter(rt=>!K.told.includes(rt.n)),J=V.filter(rt=>K.told.includes(rt.n)),et=K.near>.5&&J.length&&dc.heard[q.id]&&(!tt.length||e.rand()<.25)?J[0]:null;return{r:K,y:q,e:et||tt[tt.length-1]||null,old:!!et}},U=N=>{let{r:q,y:K,e:V,old:tt}=H(N);return V?(tt&&N.id==="ren"&&z(N,"again"),E.push({who:N.id,text:Iu[V.act]+(N.id==="ren"?"\uFF01":""),ev:{told:V.n,to:K.id,old:tt}}),tt&&dc.heard[K.id]?E.push({who:K.id,text:o("heard",K.id,{}),ev:{warm:N.id}}):z(K,"hear",{hear:N.id,about:V.act}),q.told.push(V.n),q.told.length>40&&q.told.shift(),!0):!1},F=(N,q)=>v(N)<12||N.id==="ren"&&N.rel[q.id].near<.55?1:1+(N.need.people<.6?1:0)+(e.rand()<N.rel[q.id].near?1:0),y=F(f,_),b=F(_,f),L=Math.min(y,b);S||(z(f,"hi"),z(_,"hi"));for(let[N,q]of[[f,_],[_,f]]){let K=N.later.find(V=>V.to===q.id&&V.at<=e.min);K&&(z(N,"later",{said:K.n}),z(q,"got",{warm:N.id}))}let R=U(f);(L>1||!R)&&(z(f,"ask"),R=U(_)||R),L>2&&U(f);for(let[N,q]of[[f,_],[_,f]]){let K=["mugicha","seed"].find(V=>N.bag[V]>(V==="seed"?0:1)||V==="mugicha"&&N.bag[V]&&q.need.water<.35);if(K&&e.rand()<.3+N.rel[q.id].near*.5){z(N,"gift",{gift:K,to:q.id}),z(q,"thank",{warm:N.id});break}}if(!S&&!e.dates.some(N=>!N.end&&N.who.includes(f.id)&&N.who.includes(_.id))){let N=f.id==="kaya"?_:f,q=N===f?_:f;(V=>V.id!=="kaya"||V.rel[(V===f?_:f).id].near>.6)(N)&&e.rand()<.3+N.rel[q.id].near*.6&&k(N,q,E)}if(!S){let N=y<=b?f:_;z(N,"end",{bye:1}),z(N===f?_:f,"end")}if(E.length<1)return!1;let I={a:f.id,b:_.id,i:-1,t:0,R:E,topics:L,joint:!!S};e.talks.push(I),f.talk=_.talk=I;for(let N of[f,_]){let q=N===f?_:f;N.rel[q.id].last=e.min,N.rel[q.id].met=e.min,N.say=null}return!0}function k(f,_,S){let E=Object.keys(Es).filter(N=>(f.D.taste[Es[N].like]||0)>=0);if(!E.length)return;let B=n(E),z=B==="tea"||B==="sea"?[960,1020]:B==="swim"?[540,960]:[480,960,1020],H=Math.floor(e.min/1440),U=null;for(let N=H;N<H+4&&U==null;N++)for(let q of z){let K=N*1440+q;if(K<e.min+120)continue;let V=tt=>{let J=Pa(tt,K),et=Pa(tt,K);return J&&K>J.at-70&&K<et.to+45||e.dates.some(rt=>!rt.end&&rt.who.includes(tt.id)&&Math.abs(rt.at-K)<150)};if(!V(f)&&!V(_)){U=K;break}}if(U==null)return;let F=Math.floor(U/1440)-H,y=Mi(U),b=(F===0?"\u4ECA\u65E5\u306E":F===1?"\u3042\u3057\u305F\u306E":Tp[Math.floor(U/1440)%7]+"\u66DC\u306E")+R_(y).replace("\u306E","")+(y/60>12?y/60-12:y/60)+"\u6642",L=_.rel[f.id].near;if(S.push({who:f.id,text:o("invite",f.id,{when:b,what:wp[B]})}),!((_.D.taste[Es[B].like]||0)>-.2&&e.rand()<.75+L*.3)){S.push({who:_.id,text:o("no",_.id,{})});return}let I=B==="run"?e.byTag("meet"):B==="swim"?[e.S.pier||e.byTag("meet")[0]]:B==="tea"?e.byTag("sit").filter(N=>N.tags.includes("meet")):e.byTag(B).filter(N=>N.tags.includes("meet"));I.length&&S.push({who:_.id,text:_.id==="kaya"&&L>.6?o("sure",_.id,{}):o("yes",_.id,{}),ev:{date:{act:B,at:U,spot:n(I).id,who:[f.id,_.id],dur:Es[B].dur||40}}})}function O(f,_){let S=e.by[f.a],E=e.by[f.b];for(let[B,z]of[[S,E],[E,S]])B.b.mode!=="swim"&&!B.held&&(B.act&&B.act.phase==="do"&&["keep","meet"].includes(B.act.id)||f.joint?as(B.b,z.b.x,z.b.z,_):Sp(t,B.b,z.b,B.D.walk,1.25,_)?as(B.b,z.b.x,z.b.z,_):B.off=!0);if(!(f.i<0&&!f.joint&&(f.far=(f.far||0)+_)<6&&Cs(S.b,E.b)>2.2))for(f.t-=_;f.t<=0;){f.i++;let B=f.R[f.i];if(!B){f.over=!0,S.talk=E.talk=null;for(let b of[S,E]){let L=b.act;b.off&&(b.off=!1,Nu(b.b)),L&&L.id==="visit"&&L.phase==="do"&&(L.until=Math.min(L.until,e.min+.5)),b.at===b.D.home&&L&&L.spot===b.at&&L.phase==="do"&&L.id!=="visit"&&d(b,!0)}return}let z=e.by[B.who],H=z===S?E:S,U=B.ev||{},F=1.3+B.text.length*.12;f.t+=F+(f.R[f.i+1]&&f.R[f.i+1].who==="nagi"?.9:.25),z.say={text:B.text,t:F,to:H.id};let y=(b,L,R)=>{let I=b.rel[L.id];I.near=Bn(I.near+1.6*R*(1-I.near)**2,0,1)};z.need.people=Bn(z.need.people+.05,0,1),H.need.people=Bn(H.need.people+.05,0,1),U.told&&(y(z,H,.006),y(H,z,.006),H.id==="nagi"&&H.later.length<3&&e.rand()<.55&&H.later.push({n:e.n++,to:z.id,at:e.min+240+e.rand()*3*1440*(1-H.rel[z.id].near*.6)})),U.old&&y(z,H,.04),U.warm&&(y(z,H,.015),y(H,z,.015),H.joy=1.5,z.joy=1.5),U.said&&(z.later=z.later.filter(b=>b.n!==U.said)),U.gift&&z.bag[U.gift]&&(z.bag[U.gift]--,H.bag[U.gift]=(H.bag[U.gift]||0)+1),U.date&&e.dates.push({id:"d"+e.n++,in:[],...U.date})}}function W(){for(let f=0;f<e.all.length;f++)for(let _=f+1;_<e.all.length;_++){let S=e.all[f],E=e.all[_];if(S.gone||E.gone||S.in||E.in)continue;let B=Cs(S.b,E.b);if(B>Ia.see||(S.seen[E.id]={spot:E.at||e.near(E,"meet"),at:e.min},E.seen[S.id]={spot:S.at||e.near(S,"meet"),at:e.min},B>Ia.meet))continue;let z=y=>y.act&&y.act.phase==="go"&&(y.act.with===E.id||y.act.with===S.id);if(z(S)||z(E)){let y=z(S)?S:E,b=y===S?E:S;y.act.with===b.id&&A(y)&&A(b)&&P(y,b)&&(y.act.phase="do",y.act.until=e.min+60,y.act.from=e.min,y.b.path=null);continue}let H=S.rel[E.id];if(e.min-H.met<40)continue;H.met=E.rel[S.id].met=e.min;let U=A(S)&&A(E)&&e.min-H.last>110&&Math.min(v(S),v(E))>8,F=.15+(2-S.need.people-E.need.people)*.55+H.near*.25;if(!(U&&e.rand()<F&&P(S,E)))for(let[y,b]of[[S,E],[E,S]])!y.held&&!y.talk&&y.b.mode!=="swim"&&!(y.act&&y.act.joint)&&(y.sign={id:"wave",to:b.id,t:1.4},e.rand()<.6&&c(y,o("wave",y.id,{})))}}function Y(f,_){let S=_/60,E=f.act,B=f.D,z=f.need,H=E&&E.id==="sleep"&&E.phase==="do",U=E&&E.phase==="do"&&(dn[E.id].sport||E.joint)?1.4:1,F=e.all.some(y=>y!==f&&!y.in&&!y.gone&&!f.gone&&!f.in&&Cs(f.b,y.b)<7);for(let y of Su){let b=-E_[y]*(B.needs[y]||1);H?b=y==="energy"?.125:y==="food"||y==="water"?b*.3:y==="quiet"?.05:0:(y==="food"||y==="water"||y==="energy")&&(b*=U),y==="water"&&!H&&(b*=1+.5*e.hot()),y==="people"&&(F||f.gone)&&(b=.02),y==="quiet"&&(F||f.gone)&&(b=-.09*B.needs.quiet),z[y]=Bn(z[y]+b*S,0,1)}if(E&&E.phase==="do"&&!E.miss){if(E.duty&&E.duty.kind==="work"){z.water=Bn(z.water+.12*S,0,1);let y=E.duty.to-E.duty.at,b=y>420?[.12,.62]:[.4],L=E.ate||0;L<b.length&&e.min>E.duty.at+y*b[L]&&(E.ate=L+1,z.food=Bn(z.food+.6,0,1)),E.id!=="carry"?z.people=Bn(z.people+.03*S,0,1):z.play=Bn(z.play+.12*S,0,1)}else if(!E.duty||E.joint){let y=Math.min(1,_/Math.max(1,E.dur));for(let b in E.gain)z[b]=Bn(z[b]+E.gain[b]*y,0,1)}}}function Q(f,_){let S=f.b;if(f.say&&(f.say.t-=_)<=0&&(f.say=null),f.sign&&(f.sign.t-=_)<=0&&(f.sign=null),f.joy=Math.max(0,f.joy-_),f.held)return;f.act||(h(f),(f.act.id==="sleep"||f.in)&&(f.act.t=9));let E=f.act;if(f.tick=(f.tick||0)-_*e.rate/60,f.tick<=0&&!f.talk){f.tick=1;let B=rs(e,f)[0];if(B&&!(E.duty&&E.duty.id===B.id)&&!E.joint&&e.min>=Rs(e,f,B)){D(f),h(f);return}if(!["sleep","rest","bath"].includes(E.id)&&!E.duty&&f.need.energy<.06){D(f),h(f);return}}if(E.phase==="think"){E.t+=_;let B=f.in?.4:E.hurry?.5:f.D.think;if(f.talk)return;E.spot&&!f.in&&e.S[E.spot]&&as(S,...e.S[E.spot].at,_),E.t>=B&&(dn[E.id].here?(E.phase="do",E.until=e.min+E.dur,E.from=e.min):E.spot?(M(f),E.phase="go",E.t=0):(d(f,!1),p(f)))}else if(E.phase==="go"){if(E.t+=_,f.talk)return;let B=E.id==="meet"&&f.id==="ren"?E.fast*1.05:E.fast||f.D.walk;Er(t,S,B,_,e.all.filter(z=>z!==f&&!z.in&&!z.gone).map(z=>z.b).concat(e.guest||[]))&&p(f)}else{if(C(f,_),f.talk)return;let B=E.duty&&E.duty.date&&e.dates.find(z=>z.id===E.duty.date);if(B&&!E.joint){(e.min>B.at+35||B.end)&&(B.end=B.end||"miss",c(f,o("miss",f.id,{})),u(f,"miss",E.spot),E.miss=!0,D(f));return}if(e.min>=E.until){if(E.id==="visit"&&f.talk)return;if(B){B.end="ok";let z=e.by[B.who.find(U=>U!==f.id)],H=f.rel[z.id];H.near=Bn(H.near+.05*(1-H.near)**2,0,1),H.last=e.min,u(f,B.act,E.spot,{with:z.id}),z.act&&z.act.joint===B.id&&c(f,o("end",f.id,{})),E.miss=!0}D(f)}}}e.step=f=>{let _=f,S=i.cut||Math.max(.5,60/e.rate);for(;_>1e-9;){let E=Math.min(S,_);_-=E,e.sec+=E;let B=E*e.rate/60;e.min+=B;for(let z of e.all)Y(z,B);for(let z of e.talks)O(z,E);e.talks.some(z=>z.over)&&(e.talks=e.talks.filter(z=>!z.over));for(let z of e.all)Q(z,E);e.eye=(e.eye||0)-E,e.eye<=0&&(e.eye=.5,W())}e.dates.length>12&&(e.dates=e.dates.filter(E=>!E.end||e.min-E.at<1440))},e.skip=f=>e.step(f*60/e.rate),e.hold=f=>{let _=e.by[f];if(_.talk){_.talk.over=!0;let S=e.by[_.talk.a===f?_.talk.b:_.talk.a];_.talk=S.talk=null,S.off&&(S.off=!1,Nu(S.b)),e.talks=e.talks.filter(E=>!E.over)}_.act&&(_.act.miss=!0,D(_)),_.b.path=null,_.b.mode="run",d(_,!1),_.gone=!1,_.held=!0,_.at=null},e.put=(f,_)=>{let S=e.by[f].b;S.x=_.x,S.y=_.y,S.z=_.z,S.yaw=_.yaw,S.v=_.v||0,S.mode=_.mode||"run"},e.free=f=>{let _=e.by[f];_.held=!1,_.act=null},e.ask=(f,_,S)=>{let E=e.by[f],B=E.ask,z=Math.floor(e.min/1440);if(e.sec-B.t<Ia.ask)return{ok:!1,how:"soon"};B.t=e.sec,B.day!==z&&(B.day=z,B.n=0),E.held&&e.free(f);let H=B.last&&(_.wait?B.last.wait:B.last.go&&_.go&&Math.hypot(B.last.go[0]-_.go[0],B.last.go[1]-_.go[1])<6)&&e.sec-B.last.t<60,U=()=>{if(E.act&&(E.act.miss=!0,D(E)),(E.gone||E.in)&&(E.gone=!1,d(E,!1)),B.last=null,_.wait)return E.b.path=null,E.act={id:"wait",spot:null,phase:"do",t:0,dur:4,from:e.min,until:e.min+20*e.rate/60,why:["whim"],also:[],gain:{},p:1},{ok:!0,how:"wait"};E.b.mode="run",g(E,_.go);let L=E.b.path.L;return E.act={id:"asked",spot:null,phase:"go",t:0,dur:3,fast:L>25?E.D.run:E.D.walk,why:["whim"],also:[],gain:{},p:1},{ok:!0,how:"go"}};if(S||H||B.n>=Ia.refuse||_.wait)return U();let F=rs(e,E)[0],y=E.need.energy<.15,b=F&&Rs(e,E,F)-e.min<8;return!y&&!b?U():(B.n++,B.last={..._,t:e.sec},E.act&&E.act.phase==="do"&&E.act.duty?{ok:!1,how:"other",act:E.act.id,why:E.act.why}:(E.act&&D(E),h(E,b?null:{id:"sit",spot:e.near(E,"sit"),dur:12,why:["energy"],parts:[],v:1,rank:1}),{ok:!1,how:"other",act:E.act.id,why:E.act.why}))};let Z={squint:0,knit:0,brow:0,sad:0,smile:0,shrug:0,tire:0};return e.pose=f=>{let _=e.by[f],S=_.b,E=_.act,B=_.talk?e.by[_.talk.a===f?_.talk.b:_.talk.a]:_.sign?e.by[_.sign.to]:null,z=E&&E.spot&&e.S[E.spot],H=null;return B?H=[B.b.x,B.b.y+1.45,B.b.z]:E&&E.phase==="think"&&z?H=[z.at[0],S.y+1.4,z.at[1]]:E&&E.phase==="do"&&z&&z.look&&!S.path&&(H=[z.look[0],S.y+1.2,z.look[1]]),{mode:S.mode,x:S.x,y:S.y,z:S.z,yaw:S.yaw,v:S.v,vy:0,air:!1,slope:0,bank:S.mode==="bike"?S.bank:0,pitch:0,tilt:0,dash:!1,coast:S.v<.3,joy:_.joy>0,surf:S.mode==="swim"?1:0,look:H,feel:{...Z,tire:Bn((.45-_.need.energy)/.45,0,1),smile:_.joy>0?.8:_.talk?.35:0,squint:.4*e.hot()},act:E&&E.phase==="do"&&!S.path&&!_.talk&&S.mode==="run"?z&&z.seat&&["sit","picnic","sea","tea"].includes(E.joint?e.dates.find(U=>U.id===E.joint)?.act:E.id)?"sit":E.id:_.sign?_.sign.id:null,hide:_.in||_.gone}},e.clock=()=>gc(e.min),e.day=()=>Tp[Math.floor(e.min/1440)%7],e.name=f=>(f.joint?Es[e.dates.find(_=>_.id===f.joint)?.act]?.name:null)||dn[f.id].name,e.plan=f=>rs(e,e.by[f]),e.think=f=>Cu(Ru(e,e.by[f])),e.guess=(f,_)=>Eu(e,e.by[f],e.by[_]),e.save=()=>JSON.parse(JSON.stringify({v:1,min:e.min,seed:e.seed,n:e.n,dates:e.dates,plants:e.plants,who:Object.fromEntries(e.all.map(f=>{let{id:_,D:S,b:E,talk:B,say:z,sign:H,held:U,...F}=f;return[_,{...F,b:{x:E.x,y:E.y,z:E.z,yaw:E.yaw,mode:E.mode}}]}))})),e.load=f=>{try{if(!f||f.v!==1||!(f.min>0))return!1;for(let _ of e.all){let S=f.who[_.id];if(!S||!Su.every(E=>Number.isFinite(S.need[E]))||!Number.isFinite(S.b.x+S.b.z))return!1}f=JSON.parse(JSON.stringify(f)),e.min=f.min,e.seed=f.seed>>>0,e.n=f.n,e.dates=f.dates,e.plants=f.plants,e.talks=[];for(let _ of e.all){let S=f.who[_.id],E=S.b,B=S.act;Object.assign(_,S,{b:Object.assign(mc(E.x,E.z,E.yaw),{mode:E.mode}),talk:null,say:null,sign:null,held:!1}),B&&B.phase==="go"&&(B.phase="think",B.t=9,B.spot||(_.act=null)),B&&B.phase==="do"&&E.mode==="swim"&&w(_),Sr(t,_.b)}return!0}catch{return!1}},e}var Pe=i=>document.getElementById(i),Vn=new URLSearchParams(location.search),Fp="triathlon-live-v1",C_=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,Is=(i,t,e)=>Math.max(t,Math.min(e,i)),xc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),yc=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Rp={food:"\u304A\u306A\u304B\u304C\u3059\u3044\u305F",water:"\u306E\u3069\u304C\u304B\u308F\u3044\u305F",energy:"\u3064\u304B\u308C\u305F",people:"\u3060\u308C\u304B\u3068\u8A71\u3057\u305F\u3044",play:"\u4F53\u3092\u52D5\u304B\u3057\u305F\u3044",quiet:"\u3072\u3068\u308A\u3067\u9759\u304B\u306B\u3057\u305F\u3044",like:"\u597D\u304D\u3060\u304B\u3089",new:"\u3057\u3070\u3089\u304F\u884C\u3063\u3066\u3044\u306A\u3044",evening:"\u5915\u65B9\u306E\u7A7A\u304C\u898B\u305F\u3044",morning:"\u671D\u306E\u7A7A\u6C17\u304C\u597D\u304D",habit:"\u6BCE\u671D\u306E\u7FD2\u6163",hot:"\u6691\u3044",want:"\u307B\u3057\u3044\u7269\u304C\u3042\u308B",friend:"\u4EF2\u304C\u3044\u3044\u304B\u3089",later:"\u3042\u3068\u304B\u3089\u6C17\u6301\u3061\u304C\u5C4A\u3044\u305F",flower:"\u82B1\u304C\u6C17\u306B\u306A\u308B",date:"\u7D04\u675F\u3057\u305F",work:"\u4ED5\u4E8B\u306E\u6642\u9593",night:"\u306D\u3080\u3044",whim:"\u3075\u3068\u3001\u305D\u3046\u3057\u305F\u304F\u306A\u3063\u305F"},P_={food:"\u304A\u306A\u304B",water:"\u306E\u3069",energy:"\u5143\u6C17",people:"\u4EBA\u3068\u8A71\u3059",play:"\u904A\u3073",quiet:"\u9759\u3051\u3055"},an=a0(Pe("cv")),_n=o0(),Xe={who:"nagi",speed:1};try{Object.assign(Xe,JSON.parse(localStorage.getItem(Fp))||{})}catch{}Vn.get("who")&&(Xe.who=Vn.get("who"));Vn.get("speed")&&(Xe.speed=+Vn.get("speed"));var ue=null,Cp=null,Qe={},_c=null,La=0,zu=0,Wn=!1,Pp=0,Ds=[1,1],Ls=[0,0],Ps=1,Ip=0,Xn={},Mn={w:null,b:null,space:{time:0,sight:()=>1}},Fu={},Up=i=>i<295||i>1125,Op=()=>ue.by[Xe.who],Uu={bg:"#dcecf2",top:"#6fb2e6",L:{sun:[.3,.86,.42],c:[.52,.5,.44],sky:[.68,.73,.8],gnd:[.5,.49,.47]}},Lp={bg:"#f3b98f",top:"#7d86bd",L:{sun:[-.72,.3,.5],c:[.62,.42,.27],sky:[.6,.57,.66],gnd:[.44,.39,.42]}};function I_(i){if(_c)return;let t=Mn.w.pal,e=Qe.base,n=Qe.L,s=Is((i-400)/130,0,1),r=Is((i-960)/130,0,1),a=c=>xc(xc(e[c],yc(Uu[c]),s),yc(Lp[c]),r),l={};t.bg=a("bg"),t.top=a("top");for(let c in Uu.L)l[c]=xc(xc(n[c],Uu.L[c],s),Lp.L[c],r);an.light(l)}function Hu(i){_c=i;let t=i?Qe.night:Qe.day;Mn.w=t,i||(t.pal.bg=Qe.base.bg.slice(),t.pal.top=Qe.base.top.slice()),an.world(Mn),document.documentElement.classList.toggle("dark",i),zp()}var zp=()=>{let i=Mn.w.pal;document.querySelector("meta[name=theme-color]").content=C_(L_());for(let t in Xn){let e=Xn[t],n=e.look;n.uInk&&n.uInk.value.setRGB(...i.hero),n.uTint&&(n.uTint.value=i.day?.25:1),e.bikeMat.color.setRGB(...i.lamp,ke)}},L_=()=>yc(_c?"#111a38":"#fdeedb");function ku(){let i=innerWidth,t=innerHeight,e=i>820,n=Pe("panel").getBoundingClientRect(),s=Math.max(80,e?i-n.width:i),r=Math.max(80,e?t:t-n.height);Ds[0]===s&&Ds[1]===r||(Ds=[s,r],an.size(s,r,2),Pe("cv").style.width=s+"px",Pe("cv").style.height=r+"px")}function Mc(){let i=ue.by[Xe.who].b;return{mode:i.path&&i.mode==="bike"?"bike":"run",x:i.x,y:i.y,z:i.z,yaw:i.yaw,v:Math.min(i.v,8),air:!1}}var D_={x:0,y:0},Rr=new st;function Gu(i){let t=Mc(),e=Op();Mn.b=t;for(let s in Xn){let r=ue.pose(s),a=Xn[s];a.root.visible=!r.hide,r.hide||a.set({...r,v:Math.min(r.v,7)},La,Math.max(i,.001))}if(e.talk&&!Wn){let s=ue.by[e.talk.a].b,r=ue.by[e.talk.b].b;_n.mid={x:(s.x+r.x)/2,y:Math.max(s.y,r.y),z:(s.z+r.z)/2},_n.on!==e.talk&&(_n.on=e.talk,_n.yaw=Math.atan2(r.x-s.x,r.z-s.z)+1.25,_n.pitch=.05)}else _n.mid=null,_n.on=null;if(_n.step(t,t.v>.3?{x:0,y:1}:D_,i),_n.place(an.cam,Mn,i,!1,La),Wn){let s=330*Ps*Math.max(1,1.15/an.cam.aspect),r=46+Ls[0],a=104+Ls[1];an.cam.fov=50,an.cam.position.set(r,8+s,a+s*.62),an.cam.lookAt(r,0,a),an.cam.updateProjectionMatrix()}let n=Mn.w.pal.fog;Wn&&(Mn.w.pal.fog=6e-4),an.draw(Mn,{lit:[]},La,i),Mn.w.pal.fog=n,B_()}var Dp=(i,t,e)=>(Rr.set(i,t,e).project(an.cam),Rr.z<1&&Math.abs(Rr.x)<1.1&&Math.abs(Rr.y)<1.1?[(Rr.x+1)/2*Ds[0],(1-Rr.y)/2*Ds[1]]:null);function Bp(i,t){if(Fu[i])return Fu[i];let e=document.createElement("div");return e.className="tag "+(t||""),e.innerHTML="<q hidden></q><b></b>",Pe("tags").append(e),Fu[i]=e}function B_(){let i=(t,e)=>{if(t.hidden=!e,!e)return;let n=t.offsetWidth/2,s=Is(e[0],n+4,Ds[0]-n-4);t.style.transform=`translate(${s-n}px,${Math.max(60,e[1]-t.offsetHeight)}px)`};for(let t of ue.all){let e=Bp(t.id),n=t.b,s=Wn||Math.hypot(n.x-an.cam.position.x,n.z-an.cam.position.z)<45,r=s&&(!t.in||Wn||t.id===Xe.who)&&!t.gone?Dp(n.x,n.y+(t.in?2.6:1.95),n.z):null,a=e.firstChild;a.hidden=!t.say,t.say&&a.textContent!==t.say.text&&(a.textContent=t.say.text),e.lastChild.textContent=t.D.name+(t.in?"\uFF08\u5BB6\u306E\u4E2D\uFF09":""),i(e,r)}for(let t of Object.values(ue.S)){let e=Bp("s-"+t.id,"spot");e.lastChild.textContent=t.name,i(e,Wn&&!t.tags.includes("home")?Dp(t.at[0],Mn.w.P.at(...t.at)+4,t.at[1]):null)}}var Np=i=>{let t=i.act;if(i.talk)return`${ue.by[i.talk.a===i.id?i.talk.b:i.talk.a].D.name}\u3068\u8A71\u3057\u3066\u3044\u308B`;if(!t)return"\u8003\u3048\u3066\u3044\u308B";if(i.gone)return"\u96FB\u8ECA\u3067\u4ED5\u4E8B\u3078\u884C\u3063\u3066\u3044\u308B";let e=t.spot&&ue.S[t.spot],n=ue.name(t),s=e?e.name:"";return t.phase==="think"?`\u6B21\uFF1A${n}`:t.phase==="go"?t.with?`${ue.by[t.with].D.name}\u3092\u3055\u304C\u3057\u3066\u3001${s}\u3078\u884C\u304F`:`${s}\u3078\u884C\u304F\uFF08${n}\uFF09`:n},N_=i=>{let t=Math.floor(i.at/1440)-Math.floor(ue.min/1440);return`${t===0?"\u4ECA\u65E5":t===1?"\u3042\u3057\u305F":"\u6708\u706B\u6C34\u6728\u91D1\u571F\u65E5"[Math.floor(i.at/1440)%7]+"\u66DC"} ${gc(i.at)}`},vc=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Cr=(i,t)=>{Pe(i).dataset.h!==t&&(Pe(i).dataset.h=t,Pe(i).innerHTML=t)};function Da(){let i=Op(),t=i.act;Pe("clock").textContent=`${ue.day()}\u66DC ${ue.clock()}`;for(let n of Pe("people").children){let s=ue.by[n.dataset.v];n.setAttribute("aria-pressed",s===i);let r=Np(s);n.lastChild.textContent!==r&&(n.lastChild.textContent=r)}Cr("now",`${i.D.name}\uFF1A${vc(Np(i))}`),Cr("why",t&&!i.talk&&t.why.length?`\u7406\u7531\uFF1A${t.why.map(n=>Rp[n]).join("\u3001")}`:""),Cr("also",t&&!i.talk&&t.phase!=="do"&&t.also.length?`\u8FF7\u3063\u305F\u3053\u3068\uFF1A${t.also.map(n=>dn[n.id].name).filter((n,s,r)=>r.indexOf(n)===s).join("\u3001")}`:""),Cr("feel",Object.entries(P_).map(([n,s])=>{let r=i.need[n];return`<div class="${r<.3?"low":""}"><dt>${s}</dt><dd>${r>.7?"\u5341\u5206":r>.3?"\u3075\u3064\u3046":"\u8DB3\u308A\u306A\u3044"}</dd></div>`}).join("")),Cr("plan",ue.plan(i.id).slice(0,3).map(n=>vc(`${N_(n)} ${n.kind==="date"?`${ue.by[n.date.who.find(s=>s!==i.id)].D.name}\u3068\u7D04\u675F\uFF08${ue.S[n.date.spot].name}\uFF09`:dn[n.act].name}`)).join("<br>")||"\u3044\u307E\u306E\u3068\u3053\u308D\u3001\u306A\u3057");let e=Math.floor((ue.min-240)/1440);Cr("log",ue.log.filter(n=>n.who===i.id&&Math.floor((n.min-240)/1440)===e).slice(-14).reverse().map(n=>`<li><time>${gc(n.min)}</time><span>${vc(dn[n.act].name)}${n.with?`\uFF08${ue.by[n.with].D.name}\uFF09`:""}\u3002${vc(n.why.map(s=>Rp[s]).join("\u3001"))}</span></li>`).join(""))}var Vu=()=>{for(let i of Pe("speed").children)i.setAttribute("aria-pressed",+i.dataset.v===Xe.speed);Pe("over").setAttribute("aria-pressed",Wn)},Xu=()=>{try{localStorage.setItem(Fp,JSON.stringify({...Xe,town:ue.save()}))}catch{}};function kp(i){ue=Ep({w:Qe.day,seed:Vn.has("seed")?+Vn.get("seed"):Math.random()*1e9|0,min:Vn.has("min")?+Vn.get("min"):300}),i&&ue.load(i),window.__live={L:ue,get V(){return an},C:_n,run:Wu,draw:Gu,panel:Da,turn:Hu,G:Mn}}function Wu(i){La+=i;let t=i*Xe.speed;t&&ue.step(t),Mn.space.time=La;let e=Mi(ue.min),n=Up(e);n!==_c&&Hu(n),I_(e),(Pp-=i)<=0&&(Pp=.25,Da()),(Ip+=i)>5&&(Ip=0,Vn.has("seed")||Xu())}function Hp(i){requestAnimationFrame(Hp);let t=Math.min(.05,(i-zu)/1e3);zu=i,!document.hidden&&(Wu(t),Gu(t))}Pe("people").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;Xe.who=t.dataset.v;let e=Mc();_n.reset(e),Xn[Xe.who]&&an.setHero(Xn[Xe.who]),Gp(),Da()});Pe("speed").addEventListener("click",i=>{let t=i.target.closest("button");t&&(Xe.speed=+t.dataset.v,Vu())});Pe("over").addEventListener("click",()=>{Wn=!Wn,Ls=[0,0],Ps=1,Vu()});Pe("again").addEventListener("click",()=>{kp();for(let i of ue.all)ue.pose(i.id);_n.reset(Mc()),Xu(),Da()});{let i=new Map,t=Pe("cv"),e=0;t.addEventListener("pointerdown",n=>{t.setPointerCapture(n.pointerId),i.set(n.pointerId,[n.clientX,n.clientY]),e=0}),t.addEventListener("pointermove",n=>{let s=i.get(n.pointerId);if(!s)return;let r=n.clientX-s[0],a=n.clientY-s[1];if(s[0]=n.clientX,s[1]=n.clientY,i.size===2){let[l,c]=[...i.values()],o=Math.hypot(l[0]-c[0],l[1]-c[1]);e&&Wn&&(Ps=Is(Ps*e/o,.2,1.3)),e=o;return}if(Wn){let l=330*Ps/Ds[1]*1.1;Ls[0]=Is(Ls[0]-r*l,-260,260),Ls[1]=Is(Ls[1]-a*l*1.15,-220,220)}else _n.look(-r*.006,a*.004)});for(let n of["pointerup","pointercancel"])t.addEventListener(n,s=>{i.delete(s.pointerId),e=0});t.addEventListener("wheel",n=>{n.preventDefault(),Wn&&(Ps=Is(Ps*Math.exp(n.deltaY*.001),.2,1.3))},{passive:!1})}addEventListener("resize",ku);addEventListener("pagehide",()=>{ue&&!Vn.has("seed")&&Xu()});var Ou=null,Gp=()=>{Ou=Xn[Xe.who].root.parent;for(let i in Xn)Xn[i].root.parent!==Ou&&Ou.add(Xn[i].root);zp()};(async()=>{Qe.day=wu(!0),Qe.night=wu(!1);for(let t of[Qe.day,Qe.night])t.lights=[],t.gate={...t.gate,hide:!0};Qe.base={bg:Qe.day.pal.bg.slice(),top:Qe.day.pal.top.slice()},Qe.L=Qe.day.pal.light,["nagi","ren","kaya"].includes(Xe.who)||(Xe.who="nagi");let i=Xe.town;delete Xe.town,kp(Vn.has("seed")?null:i),Pe("people").innerHTML=ue.all.map(t=>`<button data-v="${t.id}"><b>${t.D.name}</b><span></span></button>`).join("");try{Cp=await ip("frame.bin?v=4")}catch(t){Pe("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(t);return}for(let t of ue.all)Xn[t.id]=Cp.make(t.id);Mn.w=Qe.day,Hu(Up(Mi(ue.min))),an.setHero(Xn[Xe.who]),Gp(),Pe("msg").hidden=!0,Pe("head").hidden=Pe("panel").hidden=!1,Vu(),Da(),ku(),new ResizeObserver(ku).observe(Pe("panel")),_n.reset(Mc()),window.__ready=!0,Vn.has("still")?(Wu(0),Gu(1/60)):requestAnimationFrame(t=>{zu=t,Hp(t)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
