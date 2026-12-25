(()=>{var t1=Object.create;var f0=Object.defineProperty;var e1=Object.getOwnPropertyDescriptor;var n1=Object.getOwnPropertyNames;var i1=Object.getPrototypeOf,s1=Object.prototype.hasOwnProperty;var d0=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Qn=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var r1=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of n1(t))!s1.call(n,s)&&s!==e&&f0(n,s,{get:()=>t[s],enumerable:!(i=e1(t,s))||i.enumerable});return n};var jn=(n,t,e)=>(e=n!=null?t1(i1(n)):{},r1(t||!n||!n.__esModule?f0(e,"default",{value:n,enumerable:!0}):e,n));var Pl=Qn((IS,Cl)=>{(function(n){"use strict";let t=(u,m,x)=>u.map((T,y)=>T+m[y]*(x??1)),e=(u,m)=>u.map((x,T)=>x-m[T]),i=(u,m)=>u[0]*m[0]+u[1]*m[1]+u[2]*m[2],s=u=>{let m=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/m,u[1]/m,u[2]/m]},r=(u,m)=>[u[1]*m[2]-u[2]*m[1],u[2]*m[0]-u[0]*m[2],u[0]*m[1]-u[1]*m[0]],o=(u,m,x)=>u.map((T,y)=>T+(m[y]-T)*x),a=(u,m,x)=>u+(m-u)*x,l=(u,m,x)=>Math.max(m,Math.min(x,u)),c={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function h(u,m,x){let T=s(o(m,s(t(u,m,.42)),x)),y=i(T,u),d=l(y,-.342,.588),p=s(r(u,[1,0,0])),S=e(T,u.map(b=>b*y)),w=i(S,p)>.02?s(S):p;return s(t(w.map(b=>b*Math.sqrt(1-d*d)),u,d))}function f(u,m){let x=u.q,T=s(x.sp),y=(G,I,M)=>{let E=[Math.cos(I),M||0,-Math.sin(I)],z=i(G,E);return s(e(E,[G[0]*z,G[1]*z,G[2]*z]))},d=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),p=y(T,x.pt||0,(x.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,T,c.lo);let w=s(x.ch),b=y(w,x.tw||0,-(x.pdrop||0)*.5),v=r(b,w),g=s(x.hd);S.che=t(S.wai,w,c.up),S.nec=t(t(S.che,s(o(w,g,.4)),c.neck),v,.008),S.hea=t(t(S.nec,g,c.head*.92),[0,0,1],.012);for(let[G,I]of[["L",1],["R",-1]]){let M=x["g"+G]||0,E=s(x["a"+G]),z=Math.max(0,E[1]+.25);S["sh"+G]=t(t(t(S.che,b,(c.sh-z*.022)*I),w,-.034+z*.05+(x.br||0)*.02),v,M),S["el"+G]=t(S["sh"+G],E,c.ua);let L=s(x["f"+G]);S["wr"+G]=t(S["el"+G],L,c.fa),S["fd"+G]=L,S["ha"+G]=t(S["wr"+G],L,.075),S["hi"+G]=t(t(S.pel,d,c.hip*I),T,-.03);let D=s(x["t"+G]),k=s(x["s"+G]);S["kn"+G]=t(S["hi"+G],D,c.thigh),S["an"+G]=t(S["kn"+G],k,c.shin);let j=x["p"+G],K=x["y"+G]||0,Y=[Math.sin(K),0,Math.cos(K)],tt=s(e(Y,[k[0]*i(Y,k)*.3,k[1]*i(Y,k)*.3,k[2]*i(Y,k)*.3])),J=x["d"+G]?s(x["d"+G]):h(k,Y,l(j,0,1)),$=s(r([1,0,0],J));!x["d"+G]&&$[1]>0&&Math.abs($[1])>.02&&j<.2&&$.forEach((ct,ot)=>$[ot]=-ct);let st=i($,k)<0?$.map(ct=>-ct):$;S["fw"+G]=J,S["so"+G]=st,S["tw"+G]=x["e"+G]?s(x["e"+G]):s(t(J,st,-.62*l(j,0,1)*(k[2]<-.1&&k[1]<-.5?1:.25))),S["he"+G]=t(t(S["an"+G],J,-.052),st,c.ank),S["ba"+G]=t(t(S["an"+G],J,.098),st,c.ank),S["to"+G]=t(S["ba"+G],S["tw"+G],.062),S["b0"+G]=S["he"+G],S["b1"+G]=t(S["ba"+G],st,.004),S["b2"+G]=S["to"+G]}let R=9;for(let G of["b0L","b1L","b2L","b0R","b1R","b2R"])R=Math.min(R,S[G][1]);u.lo!=null&&(R=u.lo);let N=x.w>=0?a(S.anL[2],S.anR[2],x.w):0,_=Math.cos(u.yaw),C=Math.sin(u.yaw),P=Math.cos(u.bank||0),B=Math.sin(u.bank||0),F=G=>{let I=G[1]-R,M=G[0]*P-I*B,E=G[0]*B+I*P,z=G[2]-N;return[M*_+z*C+m[0],E,-M*C+z*_+m[2]]},A=F([0,0,0]),U=G=>e(F(G),A),O={},V=/^(so|fw|tw|fd)[LR]$/;for(let G in S)O[G]=V.test(G)?U(S[G]):F(S[G]);O.low=R,O.up=U(T),O.left=U(p),O.cu=U(w),O.cl=U(b),O.cf=U(v),O.pf=U(r(p,T)),O.hu=U(g);let X=x.hy||0,q=[Math.sin(X),0,Math.cos(X)],H=i(g,q);return O.hf=U(s(e(q,g.map(G=>G*H)))),O.bodyL=U([1,0,0]),O.ground=[m[0],0,m[2]],O}n.LightJoints={L:c,joints:f},typeof Cl<"u"&&Cl.exports&&(Cl.exports=n.LightJoints)})(typeof window<"u"?window:globalThis)});var Pp=Qn((LS,Il)=>{(function(n){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},i=n.LightJoints||typeof d0<"u"&&Pl();function s(r,o,a,l){let c=l!=null&&n.LightActs&&n.LightPeople?n.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,h=a||0,f=Object.assign({},c,{ch:[c.ch[0],c.ch[1],c.ch[2]-.012*h],br:.25*h});return i.joints({q:f,yaw:o||0,bank:0},[0,0,0])}n.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Il<"u"&&Il.exports&&(Il.exports=n.LightStand)})(typeof window<"u"?window:globalThis)});var Ip=Qn((BS,Ll)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=.39,s=.395,r=.078,o=.07,a=.098,l=9.8,c=.052,h=.062,f=(I,M,E)=>Math.max(M,Math.min(E,I)),u=(I,M,E)=>I+(M-I)*E,m=I=>(I=f(I,0,1),I*I*(3-2*I)),x=I=>(I%1+1)%1,T=I=>{let M=Math.hypot(...I)||1;return I.map(E=>E/M)},y=(I,M,E)=>T(I.map((z,L)=>u(z,M[L],E)));function d(I,M){let E=0;for(;E<I.length-2&&I[E+1][0]<=M;)E++;let z=I[E],L=I[E+1],D=I[E-1]||[2*z[0]-L[0],z[1]],k=I[E+2]||[2*L[0]-z[0],L[1]],j=L[0]-z[0],K=f((M-z[0])/j,0,1),Y=(L[1]-D[1])/(L[0]-D[0])*j,tt=(k[1]-z[1])/(k[0]-z[0])*j,J=K*K,$=J*K;return(2*$-3*J+1)*z[1]+($-2*J+K)*Y+(-2*$+3*J)*L[1]+($-J)*tt}let p={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=I=>Math.min(.62+.205*I,1.6+.051*I),w=I=>Math.min(.95,.59+.055*I),b=5.4,v=(i+s)*.997,g=64,R=.17,N=-.27,_=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function C(I,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},p,I),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:R,b:2,g:!0},R:{z:N,b:22,g:!0}}}}function P(I,M){let E=_[0],z=_[1],L=m(M),D=u(E.px,z.px,L);I.on=!1,I.set=L,I.f.L.z=R-D,I.f.R.z=N-D,I.slope=0,I.load=1,I.f.L.b=u(E.bL,z.bL,L),I.f.R.b=u(E.bR,z.bR,L),I.px=D*I.size}function B(I){I.on=!0,I.t=0,I.ph=.5,I.acc=.9,I.f.L.g=!0,I.f.R.g=!1,I.f.L.len=I.f.L.z+.5,I.f.L.z0=I.f.L.z,I.f.R.u0=.5,I.f.L.b0=null}let F=(I,M,E,z)=>4+1.55*Math.max(0,I-5.5)+Math.atan(M/l)/t+Math.atan(.0049*E*Math.abs(E)/l)/t+z*(z>0?26:17),A=I=>-.05-.27*Math.max(0,I.acc)+.16*Math.max(0,-I.acc)+(I.CL||w(I.v))*.47,U=I=>m(Math.max(0,I.acc)/.5),O=3.9;function V(I,M,E){let z=Math.max(0,M.v)/I.size;I.t+=E,I.v=z,I.acc+=(f((M.a||0)/b,-.6,1)-I.acc)*(1-Math.exp(-E/.1)),I.slope+=((M.slope||0)-I.slope)*(1-Math.exp(-E/.15)),I.tired=M.tired||0;let L=I.slope;I.SL=u(S(z),Math.min(S(z),Math.max(.6,z/O)),I.on?U(I):0)*I.st.len*(1-.6*L)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),I.CL=w(z)*(1+1.2*L)*(1+.1*I.tired),I.sd=f(I.CL/(2*I.SL),.12,.42);let D=z*E,k=I.ph;I.hit="";let j=M.hop;if(I.pre=0,I.leap){let K=I.leap;I.sd=K.c2/2,I.ph+=E*(1-K.c2)/2/K.tf,Math.floor(I.ph*2)>K.n&&(I.leap=null,I.abs=1,I.absT=K.tf)}else{let K=f(I.sd*2,.05,.98),Y=x(I.ph*2);if(I.abs&&Y>K&&(I.abs=0),j&&j.id!==I.did&&I.on){let J=j.d/I.size,$=x(K-Y),st=Math.max(0,Math.round(J/I.SL-$)),ct=($+st)*I.SL;ct>.12&&(I.SL*=f(J/ct,.84,1.18)),st===0&&Y<K&&(I.pre=1,I.preT=j.tf)}I.ph+=D/(2*I.SL);let tt=x(I.ph*2);I.pre&&tt>=K&&(I.leap={tf:j.tf,c2:K,n:Math.floor(I.ph*2)},I.did=j.id,I.pre=0)}for(let K of["R","L"]){let Y=K==="R"?0:.5,tt=x(I.ph+Y),J=x(k+Y),$=I.f[K];tt<J&&($.g=!0,$.out=!1,$.z=A(I),$.z0=$.z,$.len=I.CL,I.hit=K==="R"?"right":"left",I.n++),$.g&&($.z-=D,$.s=f(($.z0-$.z)/$.len,0,1),($.out||$.z<=$.z0-$.len||tt>=Math.max(I.sd,.44))&&($.g=!1,$.u0=Math.min(tt,.6)))}}let X=(I,M)=>(M*15+4*(1-m(I/.25)))*(1-m((I-.3)/.2))+(58+8*M)*Math.pow(m((I-.34)/.86),1.05);function q(I,M,E,z,L){let D=Math.atan(L||0);z-=I*(L||0);let k,j,K,Y;do k=M*t-D,j=I-a*Math.cos(k)+o*Math.sin(k)-E,K=z-(a*Math.sin(k)+o*Math.cos(k)+.004),Y=Math.hypot(j,K),M+=.4;while(Y>v&&j<0&&M<g);let tt=Y>v;return Y=f(Y,.3,v),{th:(Math.atan2(j,K)+Math.acos(f((i*i+Y*Y-s*s)/(2*i*Y),-1,1)))/t,out:tt,kn:180-Math.acos(f((i*i+s*s-Y*Y)/(2*i*s),-1,1))/t,b:k}}function H(I,M){M=M||{};let E=I.st,z=I.v,L=Math.max(0,I.acc),D=Math.max(0,-I.acc),k=M.tired||0,j=I.on&&M.dig||0,K=j*(1-k*.28),Y=U(I),tt=I.on?m((j-.62)/.34)*(1-k*.25)*(1-.6*Y):0,J=M.br||0,$=I.slope,st=I.sd,ct=f(z/6.5,0,1.1),ot=x(I.ph),dt=_[0],ft=_[1],vt=E.rd||{},Pt=qt=>u(dt[qt],ft[qt]+(vt[qt]||0),I.set),Dt=I.on?m(I.t/.42):0,et=Math.cos(e*2*ot),St=I.on?f(.35+z/4,0,1):0,Et=F(z*I.size,I.acc*b*I.size,M.wind==null?z*I.size:M.wind,$)+E.lean+15*Y+2.2*et*ct,Xt=Et*.93-3*et*ct+k*4+K*1.5-J*2.2,yt=Math.min(Et*.42,22)-4+k*2.5*(1+Math.sin(e*2*ot)*.8)-J*1.5*(j+k)+E.head,pe=.17*St*E.twist*Math.cos(e*(ot-.8))*(1+L*.5+K*.2),Yt=-pe*(1.75+.95*K+.45*tt+.4*k),Vt=I.SL/Math.max(1.2,z),Z=x(ot*2),W=f(st*2,.05,.98),at=Vt*W,wt=I.leap?I.leap.tf:Vt-at,xt=I.leap?Math.sin(Math.PI*f((Z-W)/(1-W),0,1)):0,Lt=l*wt/2,It=.835-.085*L-.012*k,pt=(Z-W)/(1-W)*wt,gt=qt=>Math.min(.1,l*qt/2*at/Math.PI*1.1),Ct=Math.min(.05,Lt*at/Math.PI*1.25+.006)*E.bounce*(1+k*.3),Gt=m(Z/W),nt=I.pre?u(Ct,Math.max(Ct,gt(I.preT)),Gt):I.abs?u(Math.max(Ct,gt(I.absT)),Ct,Gt):Ct,mt=Math.sin(Math.PI*f(Z/W,0,1));I.load=I.on?Z<W?1+nt*Math.pow(Math.PI/at,2)/l*mt:0:1;let _t=Z<W?It-nt*mt:It+(Lt*pt-l*pt*pt/2)*(I.leap?1:E.bounce);Et+=3*xt,Xt-=2*xt,Dt<1&&(Et=u(Pt("sp"),Et,Dt),Xt=u(Pt("ch"),Xt,Dt),yt=u(Pt("hd"),yt,Dt),pe=u(Pt("pt"),pe,Dt),Yt=u(Pt("tw"),Yt,Dt),_t=u(Pt("Y"),_t,Dt));let Tt=Z<W?Math.sin(Math.PI*Z/W):0,Ft=ot<.5?-1:1,Ut=Ft*(.022*Tt*ct+.03*k*Math.sin(Math.PI*Z))*Dt,te=Ft*.07*Tt*ct*Dt,Mt={w:-1,hy:0,ph:ot,amp:1,roll:0,pt:pe,tw:Yt,pdrop:te,px:I.on?0:I.px||0},ae=(qt,ve)=>[qt,-Math.cos(ve),Math.sin(ve)],Jt=(25+5.6*Math.min(z,7.6))*E.knee*(1-k*.13)+L*6+K*(19-15*Y)+tt*9+$*90,Ot=(52+10*Math.min(z,7.4))*E.kick*(1-k*.07)-L*24+K*8+tt*6;for(let[qt,ve,Tn]of[["R",-1,0],["L",1,.5]]){let be=I.f[qt],zs=x(ot+Tn),ar=[Math.sin(ve*.05),0,Math.cos(.05)],cr=-.03*Math.sin(Et*t)-Math.sin(pe)*r*ve,lr=_t-.03*Math.cos(Et*t),Ze,Dn,Bn;Mt["y"+qt]=ve*.05;let hr=qe=>[ar[0]*Math.cos(qe),-Math.sin(qe),Math.cos(qe)];if(be.g){I.on&&(be.b=I.n<1&&qt==="L"?u(be.b0=be.b0==null?be.b:be.b0,62,m((be.s||0)/.95)):X(be.s||0,L)+60*$*(1-m((be.s||0)/.3)));let qe=q(be.z,be.b,cr,lr,$);Ze=qe.th,Dn=qe.kn,Bn=hr(qe.b),be.th=Ze,be.kn=Dn,be.ba=qe.b,be.out=qe.out&&I.on&&be.z<0,Mt["e"+qt]=[ar[0],$-.02,1],Mt["p"+qt]=f(qe.b/1.1,0,1)}else{let qe=be.u=f((zs-(be.u0||0))/(1-(be.u0||0)),0,1),Q=.17*St*E.twist*Math.cos(e*(Tn-.8+(ve<0,0)))*(1+L*.5),it=q(A(I),X(0,L)+60*$,-.03*Math.sin(Et*t)-Math.sin(Q)*r*ve,It-.03,$),ut={th:be.th,kn:be.kn};if(ut.th==null){let le=q(be.z,be.b,cr,lr,$);ut.th=be.th=le.th,ut.kn=be.kn=le.kn}let lt=Math.max(Jt,it.th+8),ht=Math.max(Ot,ut.kn+10);Ze=d([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*tt],[.3,u(ut.th,lt,.36-.05*tt)],[.55,lt*.94],[.68,lt],[.84,u(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],qe),Dn=d([[-.1,ut.kn-4],[0,ut.kn],[.14,u(ut.kn,ht,.6-.12*tt)],[.36,ht],[.56,ht*.9],[.76,u(ht,it.kn,.55)],[.92,Math.max(9,u(ht,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],qe),xt&&(zs>.5?(Ze+=20*xt,Dn=Math.max(8,Dn-6*xt)):(Ze-=9*xt,Dn+=16*xt));let zt=be.ba==null?be.b*t:be.ba,Wt=it.b,Nt=.045*Math.sin(Math.PI*f(qe,0,1)),kt=0,Kt,$t;do{let le=(Ze-Dn)*t,Qt=le+(88-36*Math.exp(-qe*9))*t;Bn=y(y([ar[0]*.8,-Math.cos(Qt),Math.sin(Qt)],hr(zt),1-m(qe/.22)),hr(Wt),m((qe-.66)/.34)),$t=y([ar[0],$-.02,1],Bn,m(qe/.16));let ue=lr-i*Math.cos(Ze*t)-s*Math.cos(le),Oe=Math.hypot(Bn[0],Bn[2]),Te=-o*Oe*(Bn[2]<0?-1:1);Kt=Math.min(ue+Te-c*Bn[1],ue+Te+a*Bn[1],ue+Te+a*Bn[1]+h*$t[1])-Nt-$*(cr+i*Math.sin(Ze*t)+s*Math.sin(le)),Kt<0&&(Ze+=Math.min(3,-Kt*90),Dn+=Math.min(6,-Kt*180))}while(Kt<-.001&&++kt<14);Mt["p"+qt]=.2,Mt["e"+qt]=$t}Mt["d"+qt]=Bn,Mt["t"+qt]=ae(-ve*.05+ve*.03*k,Ze*t),Mt["s"+qt]=ae(-ve*.015,(Ze-Dn)*t);let ls=Math.cos(e*(zs-.29)),qn=ls*(1+.3*K*(1-ls*ls)),Ns=-ve*(M.bend||0),Fs=(14+26*ct+L*15+K*25+tt*12)*E.arm*(1-k*.16)*(Ns>0?1+.22*Ns:1+.32*Ns),lo=G(I,qt),Ui=-13-27*Y+Fs*(1-.24*Y)*qn+(qn>0?3:0)-4*K,ur=93+E.elbow+(11+24*K)*Math.max(0,qn)+11*Math.min(0,qn)-14*Math.exp(-Math.pow((qn+.1)/.35,2))-k*6-K*10*Math.max(0,-qn),ho=.16+.12*Math.max(0,-qn)+k*.16+E.out+.12*Math.max(0,Ns)+.2*xt,fr=I.on?m(I.t/.3):0;Ui=u(lo[0],Ui,fr),ho=u(lo[1],ho,fr),ur=u(lo[2],ur,fr);let va=(Ui+ur)*t;Ui*=t,Mt["a"+qt]=[ve*ho,-Math.cos(Ui),Math.sin(Ui)],Mt["f"+qt]=[-ve*u(.05,.42,f(.5+qn*.5,0,1))*u(.3,1,fr),-Math.cos(va),Math.sin(va)],Mt["g"+qt]=qn*.03*ct}return Mt.br=J*.9+k*.7+j*.25,Mt.lo=-_t,Mt.sp=[Ut,Math.cos(Et*t),Math.sin(Et*t)],Mt.ch=[-Ut*.7+(M.turn||0),Math.cos(Xt*t),Math.sin(Xt*t)],Mt.hd=[Ut*.3+Math.sin(e*ot)*(.03*k+.05*k*j),Math.cos(yt*t),Math.sin(yt*t)],Mt}let G=(I,M)=>_[0].arm["a"+M].map((E,z)=>u(E,_[1].arm["a"+M][z]+(I.st.rd&&z!==1?z?I.st.rd.el||0:(M==="L"?-1:1)*(I.st.rd.arm||0):0),I.set));n.LightStride={create:C,stand:P,go:B,step:V,pose:H,STYLE:p,AMAX:b,stepLen:S,contact:w,lean:F},typeof Ll<"u"&&Ll.exports&&(Ll.exports=n.LightStride)})(typeof window<"u"?window:globalThis)});var Lp=Qn((zS,Dl)=>{(function(n){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],i=["pt","tw","pdrop","hy"],s=e.length*3+i.length,r={},o=l=>r[l]||(r[l]=Int8Array.from(typeof atob=="function"?atob(t[l][1]):Buffer.from(t[l][1],"base64").toString("binary"),c=>c.charCodeAt(0)));function a(l,c){let h=o(l),f=t[l][0],u=Math.max(0,Math.min(f-1.001,c*t[l][2])),m=Math.floor(u),x=u-m,T=d=>(h[m*s+d]+(h[(m+1)*s+d]-h[m*s+d])*x)/126,y={pL:0,pR:0};return e.forEach((d,p)=>{y[d]=[T(p*3),T(p*3+1),T(p*3+2)]}),i.forEach((d,p)=>{y[d]=T(e.length*3+p)*2}),y}n.LightActs={at:a,secs:l=>t[l][0]/t[l][2]},typeof Dl<"u"&&Dl.exports&&(Dl.exports=n.LightActs)})(typeof window<"u"?window:globalThis)});var Dp=Qn((NS,Bl)=>{(function(n){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},i={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,p)=>Object.assign({},p==="body"?t:p==="wear"?i:e,(s[d]||{})[p]);function o(d,p){let S=Math.pow(d.H/159,.35),w=p.leftUpperLeg[1],b=p.leftFoot[1],v=p.leftLowerLeg[1],g=p.neck[1],R=p.head[1],N=(d.H/100-S*(1.59-R)-b*S)/((v-b)*d.leg*d.shin+(w-v)*d.leg+(g-w)*d.tor+(R-g)*d.nk),_=(S+N)/2,C={hips:[N*d.hi*1.045,N*d.tor,N*(1+(d.hi-1)*.8)],spine:[N*d.wa*1.03,N*d.tor,N*(1+(d.wa-1)*.9)],chest:[N*(d.wa+d.ch)/2*1.05,N*d.tor,N*d.ch*1.05],upperChest:[N*d.ch*1.05,N*d.tor,N*d.ch*1.05],neck:[N*(1+(d.ch-1)*.4),N*d.nk,N],head:[S,S,S]};for(let P of["left","right"])C[P+"Shoulder"]=[N*(1+(d.sh-d.ch)*2.2+(d.ch-1)),N,N],C[P+"UpperArm"]=[N*d.arm,N*d.gA,N*d.gA],C[P+"LowerArm"]=[N*d.arm,N*d.gF,N*d.gF],C[P+"Hand"]=[_,_,_],C[P+"UpperLeg"]=[N*d.gT,N*d.leg,N*d.gT],C[P+"LowerLeg"]=[N*d.gC,N*d.leg*d.shin,N*d.gC],C[P+"Foot"]=C[P+"Toes"]=[S,S,S];return C}let a=(d,p,S)=>{let w=o(r(d,"body"),p),b=p.leftUpperLeg[1],v=p.leftLowerLeg[1],g=p.leftFoot[1];return((b-v)*w.leftUpperLeg[1]+(v-g)*w.leftLowerLeg[1]+g*w.leftFoot[1])/b/S};function l(d,p,S,w,b){let v=o(r(d,"body"),w),g=a(d,w,b),R=p.length,N={},_=[],C=[];p.forEach((H,G)=>{N[H]=G,_[G]=S[H]==null?-1:N[S[H]],C[G]=v[H].map(I=>I/b)});let P=p.map(H=>w[H]),B=p.map(()=>[0,0,0]),F=["left","right"].map(H=>({u:N[H+"UpperLeg"],l:N[H+"LowerLeg"],f:N[H+"Foot"],t:N[H+"Toes"],b:[w[H+"Toes"][0],0,w[H+"Toes"][2]]})),A=(H,G,I)=>{let M=G*12,E=[0,0,0];for(let z=0;z<3;z++)E[z]=H[M+z*4]*I[0]+H[M+z*4+1]*I[1]+H[M+z*4+2]*I[2]+H[M+z*4+3];return E},U=(H,G,I)=>{let M=G*12,E=P[G];for(let z=0;z<3;z++)H[M+z*4+3]=I[z]-(H[M+z*4]*E[0]+H[M+z*4+1]*E[1]+H[M+z*4+2]*E[2])},O=(H,G,I,M)=>{let E=G*12,z=I[1]*M[2]-I[2]*M[1],L=I[2]*M[0]-I[0]*M[2],D=I[0]*M[1]-I[1]*M[0],k=I[0]*M[0]+I[1]*M[1]+I[2]*M[2],j=1/(1+k),K=[k+z*z*j,z*L*j-D,z*D*j+L,z*L*j+D,k+L*L*j,L*D*j-z,z*D*j-L,L*D*j+z,k+D*D*j];for(let Y=0;Y<3;Y++){let tt=H[E+Y],J=H[E+4+Y],$=H[E+8+Y];for(let st=0;st<3;st++)H[E+st*4+Y]=K[st*3]*tt+K[st*3+1]*J+K[st*3+2]*$}},V=(H,G)=>[H[0]-G[0],H[1]-G[1],H[2]-G[2]],X=H=>Math.hypot(H[0],H[1],H[2]),q=H=>{let G=X(H)||1;return[H[0]/G,H[1]/G,H[2]/G]};return H=>{let G=F.map(E=>A(H,E.u,P[E.u])),I=F.map(E=>A(H,E.f,E.b));for(let E=0;E<R;E++){let z=E*12,L=_[E],D=P[E],k=B[E];if(L<0){let j=A(H,E,D);k[0]=j[0],k[1]=j[1],k[2]=j[2]}else{let j=L*12,K=P[L];for(let Y=0;Y<3;Y++)k[Y]=B[L][Y]+H[j+Y*4]*(D[0]-K[0])+H[j+Y*4+1]*(D[1]-K[1])+H[j+Y*4+2]*(D[2]-K[2])}for(let j=0;j<3;j++)for(let K=0;K<3;K++)H[z+j*4+K]*=C[E][K];U(H,E,k)}let M=[0,1,2].map(E=>(g*(G[0][E]+G[1][E])-B[F[0].u][E]-B[F[1].u][E])/2);for(let E=0;E<R;E++)for(let z=0;z<3;z++)B[E][z]+=M[z],H[E*12+z*4+3]+=M[z];return F.forEach((E,z)=>{let L=B[E.u],D=B[E.l],k=B[E.f],j=A(H,E.f,E.b),K=X(V(D,L)),Y=X(V(k,D)),tt=[0,1,2].map(et=>g*I[z][et]+k[et]-j[et]),J=V(tt,L),$=Math.min(X(J),(K+Y)*.9998),st=q(J),ct=V(D,L),ot=ct[0]*st[0]+ct[1]*st[1]+ct[2]*st[2],dt=q(ct.map((et,St)=>et-st[St]*ot)),ft=(K*K+$*$-Y*Y)/(2*$),vt=Math.sqrt(Math.max(0,K*K-ft*ft)),Pt=L.map((et,St)=>et+st[St]*ft+dt[St]*vt),Dt=L.map((et,St)=>et+st[St]*$);O(H,E.u,q(V(D,L)),q(V(Pt,L))),O(H,E.l,q(V(k,D)),q(V(Dt,Pt))),U(H,E.u,L),U(H,E.l,Pt);for(let et of[E.f,E.t])for(let St=0;St<3;St++)H[et*12+St*4+3]+=Dt[St]-k[St]}),H}}let c=d=>{let p=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/p,d[1]/p,d[2]/p]},h=(d,p,S)=>c(d.map((w,b)=>w+(p[b]-w)*S));function f(d,p){let S=r(p,"move"),w=Object.assign({},d),b=Math.PI/180;for(let[R,N]of[["L",1],["R",-1]])w["a"+R]=h([N*.2,-.97,.05],d["a"+R],S.arm),w["f"+R]=h([N*.05,-.96,.27],d["f"+R],S.arm);w.sp=h([0,1,0],d.sp,S.body),w.ch=h([0,1,0],d.ch,S.body),w.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*S.turn;let v=S.head*b,g=w.hy;w.hd=c(d.hd.map((R,N)=>R+[Math.sin(g),0,Math.cos(g)][N]*Math.tan(v)));{let R=Math.hypot(w.hd[0],w.hd[2]),N=Math.atan2(R,w.hd[1]),_=26*b,C=_*Math.tanh(N/_),P=R>1e-4?Math.sin(C)/R:0;w.hd=[w.hd[0]*P,Math.cos(C),w.hd[2]*P]}return w}let u=d=>Math.atan2(Math.sin(d),Math.cos(d)),m=(d,p,S)=>{let w=Object.assign({},d);for(let b in p){let v=p[b],g=d[b];w[b]=Array.isArray(v)?Array.isArray(g)?c(g.map((R,N)=>R+(v[N]-R)*S)):v:typeof g=="number"||g==null?(g||0)+(b==="hy"||b==="pt"||b==="tw"?u(v-(g||0)):v-(g||0))*S:v}return w},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function y(d,p,S){let w=n.LightActs,b=r(p,"move"),v=w.secs("wait"),g=1.6,R=(S*b.tempo+40-b.late)%(v+g),N=Math.min(1,R/1.2,Math.max(0,v-R)/1.2);if(N<=0)return d;let _=N*N*(3-2*N),C=w.at("wait",R),P=Object.assign({},d);T=T||w.at("wait",0);for(let B in x){let F=_*x[B]*(B==="sp"||B==="ch"?b.body:B==="hd"?1:b.arm);P[B]=c(d[B].map((A,U)=>A+(C[B][U]-T[B][U])*F))}return P.hy=(d.hy||0)+.5*Math.tanh(u(C.hy-T.hy)*b.turn/.5)*_,P.tw=(d.tw||0)+u(C.tw-T.tw)*_*b.body*.6,P}n.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:l,move:f,blend:m,sway:y},typeof Bl<"u"&&Bl.exports&&(Bl.exports=n.LightPeople)})(typeof window<"u"?window:globalThis)});var Bp=Qn((FS,zl)=>{(function(n){"use strict";let e=Math.PI*2,i=(d,p,S)=>Math.max(p,Math.min(S,d)),s=d=>(d=i(d,0,1),d*d*(3-2*d)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),l=(d,p)=>({wear:p||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(d||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),c=(d,p)=>{let S=Math.cos(p),w=Math.sin(p),b=d[1]*S-d[2]*w;d[2]=d[1]*w+d[2]*S,d[1]=b};function h(d,p,S,w){let b=Math.max(1,Math.ceil(w/.006)),v=w/b,g=e*o.f,R=p.on&&p.v>.8?i(p.load,0,4)-1:0,N=p.tired||0;for(let F=0;F<b;F++)d.sv+=(R*9.8-g*g*d.s-2*o.z*(1-N*.3)*g*d.sv)*v,d.s+=d.sv*v,d.h+=(d.s-d.h)*(1-Math.exp(-v/.045));let _=Math.PI/180,C=i(d.s,-.035,.045),P=i(d.h,-.035,.045),B=1+N*.4;c(S.ch,C*o.chest*B*_),c(S.hd,P*o.nod*B*_);for(let F of r)S["f"+F][1]-=C*o.arm;return d.br=-C*o.sh,S}function f(d,p,S,w,b){let v=d.o,g=v.l;d.a||(d.a=p.slice());let R=Math.max(1,Math.ceil(b/.008)),N=b/R,_=d.a,C=0;for(let P=0;P<3;P++)C=Math.max(C,Math.abs(p[P]-_[P]));if(C>.5){d.a=p.slice();return}d.w||(d.w=d.x.map(P=>P.map((B,F)=>B+_[F])));for(let P=1;P<=R;P++){let B=p.map((A,U)=>_[U]+(A-_[U])*P/R),F=B;for(let A=0;A<2;A++){let U=d.w[A],O=d.v[A],V=U.slice();for(let q=0;q<3;q++){let H=B[q]-(q===1?g*(A+1):0),G=(q===1?-9.8:0)+S[q]*v.drag*(1+A*.35)-w[q]-v.c*O[q]-v.k*(U[q]-H);O[q]+=G*N,U[q]+=O[q]*N}let X=Math.hypot(U[0]-F[0],U[1]-F[1],U[2]-F[2])||1;if(X>g)for(let q=0;q<3;q++)U[q]=F[q]+(U[q]-F[q])*g/X;for(let q=0;q<3;q++)O[q]=i((U[q]-V[q])/N,-9,9);F=U}}d.a=p.slice();for(let P=0;P<2;P++)for(let B=0;B<3;B++)d.out[P][B]=d.w[P][B]-p[B]+(B===1?g*(P+1):0)}let u=(d,p)=>d>0?p*Math.tanh(d/p):d;function m(d,p,S){d.out.forEach((w,b)=>{let v=d.o.l/.17*(b+1),g=w[0]*p+w[2]*S,R=w[0]*S-w[2]*p,N=u(g,.022*v),_=Math.sign(R)*u(Math.abs(R),.055*v);w[0]=N*p+_*S,w[2]=N*S-_*p,w[1]=u(w[1],.03*v+.6*Math.max(0,-N))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(d,p,S,w){let b=Math.max(S,x.idle),v=Math.hypot(p[0],p[2]),g=Math.min(1,w*6),R=d.flow;if(v>.05){R[0]+=(p[0]/v-R[0])*g,R[1]+=(p[2]/v-R[1])*g;let _=Math.hypot(R[0],R[1])||1;R[0]/=_,R[1]/=_}R[2]=(R[2]+w*(x.wave[0]+x.wave[1]*b)/Math.sqrt(d.wear.topW))%(e*100);let N=_=>x.max*b*b/(b*b+x.half*_);d.flap[0]+=(N(d.wear.topW)-d.flap[0])*g,d.flap[1]+=(N(d.wear.legW)*.8-d.flap[1])*g,d.flap[2]=i(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function y(d,p,S,w,b,v){if(!b)return d;let g=p.v*(p.size||1),R=Math.sin(w),N=Math.cos(w),_=p.wf==null?g:p.wf,C=p.ws||0,P=Math.hypot(_,C),B=P*_,F=P*C,A=[-R*B+N*F,.1*B,-N*B-R*F],U=(p.acc||0)*5.4,O=p.al||0,V=[R*U+N*O,0,N*U-R*O],X=d.tm=(d.tm||Math.random()*9)+b,q=P*P*.055*(Math.sin(X*31)+.6*Math.sin(X*47+1));if(A[1]+=q,A[0]+=N*q*.6,A[2]-=R*q*.6,f(d.hair,S.hea,A,V,b),m(d.hair,R,N),f(d.cloth,S.pel,A,V,b),T(d,A,P,b),v===0)return d;let H=p.tired||0,G=p.slope||0,I=i(p.load||0,0,4)/3.4,M=p.on&&g>.5?1:0;return r.forEach((E,z)=>{let L=p.f[E],D=L.g&&M,k=L.s||0,j=L.u||0,K=d.act[E],Y=d.sh[E],tt=(dt,ft,vt)=>s((vt-dt)/(ft-dt)),J=1+.3*Math.max(0,p.acc),$=M?D?[I*(1.05-tt(.4,.95,k))*J+Math.max(0,-G)*2.5,.6*(1-tt(.1,.6,k)),I*(.35+.75*tt(.15,.55,k))*J+Math.max(0,G)*2.5]:[.3*tt(.6,.85,j)+.2*(1-tt(.1,.4,j)),.85*tt(.6,.85,j),.35*tt(.8,1,j)]:[p.set*.6,p.set*.3,p.set*.6];for(let dt=0;dt<3;dt++){let ft=i($[dt],0,1.15);K[dt]+=(ft-K[dt])*(1-Math.exp(-b/(ft>K[dt]?.022:.05)))}if(D&&!d.was[E]){let dt=o.shake[2]*i(g/6.5,0,1.2)*(1+H*.25-G*2);Y[1]-=dt,Y[3]-=dt*.8}d.was[E]=D;let st=Math.max(1,Math.ceil(b/.004)),ct=b/st;for(let dt=0;dt<st;dt++)for(let ft of[0,2]){let vt=ft?K[2]:Math.max(K[0],K[1]),Pt=e*(o.shake[0]+4*vt);Y[ft+1]+=(-Pt*Pt*Y[ft]-2*(o.shake[1]+.2*vt)*Pt*Y[ft+1])*ct,Y[ft]+=Y[ft+1]*ct}let ot=v??1;for(let dt=0;dt<3;dt++){let ft=d.mu[z*4+dt],vt=Y[dt===2?2:0]*ot;ft[0]=o.bulge[dt]*K[dt]*ot,ft[1]=R*vt*-.35,ft[2]=vt,ft[3]=N*vt*-.35}}),d}n.LightWeight={create:l,body:h,soft:y,P:o,F:x},typeof zl<"u"&&zl.exports&&(zl.exports=n.LightWeight)})(typeof window<"u"?window:globalThis)});var zp=Qn((US,Nl)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=.39,s=.395,r=.078,o=.07,a=.098,l=.052,c=(i+s)*.999,h=.62,f=(R,N,_)=>Math.max(N,Math.min(_,R)),u=(R,N,_)=>R+(N-R)*_,m=R=>(R=f(R,0,1),R*R*(3-2*R)),x=R=>(R%1+1)%1;function T(R,N){let _=0;for(;_<R.length-2&&R[_+1][0]<=N;)_++;let C=R[_],P=R[_+1],B=R[_-1]||[2*C[0]-P[0],C[1]],F=R[_+2]||[2*P[0]-C[0],P[1]],A=P[0]-C[0],U=f((N-C[0])/A,0,1),O=(P[1]-B[1])/(P[0]-B[0])*A,V=(F[1]-C[1])/(F[0]-C[0])*A,X=U*U,q=X*U;return(2*q-3*X+1)*C[1]+(q-2*X+U)*O+(-2*q+3*X)*P[1]+(q-X)*V}let y={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=R=>.36+.24*R,p=(R,N)=>({ph:.1,k:0,v:0,SL:.6,size:N||1,st:Object.assign({},y,R),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(R,N,_,C){N=Math.max(0,N)/R.size,R.v=N,R.k+=((N>.12?1:0)-R.k)*(1-Math.exp(-_/.22)),R.slope+=((C||0)-R.slope)*(1-Math.exp(-_/.3)),R.SL=d(N)*R.st.len*(1-.5*Math.abs(R.slope));let P=R.ph;R.ph+=N*_/(2*R.SL),R.hit="";for(let[B,F]of[["right",0],["left",.5]])x(R.ph+F)<x(P+F)&&(R.hit=B)}let w=R=>R<.09?-17*(1-m(R/.09)):R<.36?0:52*Math.pow(m((R-.36)/.36),1.15);function b(R,N){let _=N*t;return _<0?[R-l+l*Math.cos(_)+o*Math.sin(_),o*Math.cos(_)-l*Math.sin(_)]:[R+a-a*Math.cos(_)+o*Math.sin(_),a*Math.sin(_)+o*Math.cos(_)]}function v(R,N,_,C){let P=R-_,B=C-N,F=Math.hypot(P,B);return F=f(F,.3,c),{th:(Math.atan2(P,B)+Math.acos(f((i*i+F*F-s*s)/(2*i*F),-1,1)))/t,kn:180-Math.acos(f((i*i+s*s-F*F)/(2*i*s),-1,1))/t}}function g(R,N){let _=R.st,C=R.k,P=x(R.ph),B=2*R.SL,F=R.slope,A=Math.cos(e*P),U=N||0,O=u(.862,.853+.021*_.bounce*Math.cos(e*2*(P-.31))-Math.max(0,F)*.05,C),V=.085*_.twist*C*Math.cos(e*(P-.98)),X=-V*.9,q=_.sp+2.2*C+F*40,H=q*.6-1.2*U,G=-.017*C*Math.sin(e*(P+0)),I=.05*C*Math.sin(e*(P-.04)),M={w:-1,hy:0,ph:P,amp:1,roll:0,pt:V,tw:X,pdrop:-I,px:0},E=(k,j)=>[k,-Math.cos(j),Math.sin(j)],z=O-.03,L=.5*h*B*.98;R.load=1;for(let[k,j,K]of[["R",-1,0],["L",1,.5]]){let Y=x(P+K),tt=-Math.sin(V)*r*j-.03*Math.sin(q*t),J=R.f[k],$,st,ct,ot=et=>{let St=w(et),Et=b(L-et*B-.035,St),Xt=F*Et[0];return Object.assign(v(Et[0],Et[1]+Xt,tt,z),{b:St})};if(J.g=Y<h,Y<h){let et=ot(Y);$=et.th,st=et.kn,ct=et.b,J.s=Y/h}else{let et=(Y-h)/(1-h),St=ot(h),Et=ot(h-.03),Xt=ot(0),yt=b(L-.035,-17),pe=(St.kn-Et.kn)/.03*(1-h),Yt=(St.th-Et.th)/.03*(1-h),Vt=Math.max(60,St.kn+14)+Math.max(0,F)*90;st=T([[-.12,St.kn-pe*.12],[0,St.kn],[.32,Vt],[.55,Vt*.78],[.8,u(Vt,Xt.kn,.72)],[1,Xt.kn],[1.1,Xt.kn+2]],et),$=T([[-.12,St.th-Yt*.12],[0,St.th],[.32,u(St.th,Xt.th+6,.62)],[.62,Xt.th+6+Math.max(0,F)*60],[.85,Xt.th+3],[1,Xt.th],[1.1,Xt.th-2]],et),ct=u(u(St.b,4,m(et/.5)),-17,m((et-.45)/.5)),J.s=1,J.u=et}let dt=v(-.02+j*.012,o,tt,z);$=u(dt.th,$,C),st=u(dt.kn,st,C),ct=u(0,ct,C);let ft=ct*t-Math.atan(F)*(Y<h?1:.5);M["t"+k]=E(j*u(.03,-.045,C)-G*.4,$*t),M["s"+k]=E(j*-.012*C-G*.4,($-st)*t),M["d"+k]=[Math.sin(j*.09)*Math.cos(ft),-Math.sin(ft),Math.cos(ft)];{let et=Y<h?1-m((ct-2)/-6):1-m((Y-h)/.12),St=M["d"+k];M["e"+k]=[u(St[0],j*.09,et),u(St[1],F,et),u(St[2],1,et)]}M["p"+k]=0,M["y"+k]=j*.09;let vt=Math.cos(e*(Y-.52)),Pt=(vt>0?17:21)*vt*_.arm*C-3,Dt=14+_.elbow+(vt>0?17:5)*vt*C*_.arm+3;M["a"+k]=[j*(.15+_.out),-Math.cos(Pt*t),Math.sin(Pt*t)],M["f"+k]=[j*-.02,-Math.cos((Pt+Dt)*t),Math.sin((Pt+Dt)*t)],M["g"+k]=.01*vt*C}M.br=U*.35,M.lo=-O,M.sp=[G,Math.cos(q*t),Math.sin(q*t)],M.ch=[-G*.9,Math.cos(H*t),Math.sin(H*t)];let D=_.hd+1.2*C*Math.cos(e*2*(P-.1));return M.hd=[G*.3,Math.cos(D*t),Math.sin(D*t)],M}n.LightGait={create:p,step:S,pose:g,stepLen:d,SD:h},typeof Nl<"u"&&Nl.exports&&(Nl.exports=n.LightGait)})(typeof window<"u"?window:globalThis)});var ea=Qn((YS,Hl)=>{(function(n){"use strict";let t=Math.PI/180,e=Math.PI*2,i=typeof Hl<"u"&&Hl.exports,s=i?Pl():n.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(A,U){let O=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(A,U)}finally{Object.assign(s.L,O)}}let a=(A,U,O)=>Math.max(U,Math.min(O,A)),l=(A,U,O)=>A+(U-A)*O,c=A=>(A=a(A,0,1),A*A*(3-2*A)),h=A=>(A%1+1)%1,f=(A,U)=>1-Math.exp(-A/U);function u(A,U,O,V,X){let q=2/V,H=q*X,G=1/(1+H+.48*H*H+.235*H*H*H),I="~"+U,M=A[U]-O,E=((A[I]||0)+q*M)*X;A[I]=((A[I]||0)-q*E)*G,A[U]=O+(M+E)*G}let m=(A,U,O)=>A.map((V,X)=>V+U[X]*(O??1)),x=(A,U)=>A.map((O,V)=>O-U[V]),T=(A,U)=>A[0]*U[0]+A[1]*U[1]+A[2]*U[2],y=A=>Math.hypot(A[0],A[1],A[2]),d=A=>{let U=y(A)||1;return A.map(O=>O/U)},p=(A,U)=>[A[1]*U[2]-A[2]*U[1],A[2]*U[0]-A[0]*U[2],A[0]*U[1]-A[1]*U[0]],S=(A,U,O)=>A.map((V,X)=>V+(U[X]-V)*O);function w(A,U){U=h(U);let O=A.length,V=O-1;for(let J=0;J<O;J++)A[J][0]<=U&&(V=J);U<A[0][0]&&(V=O-1);let X=J=>{let $=Math.floor(J/O),st=A[(J%O+O)%O];return[st,st[0]+$]},[q,H]=X(V),[G,I]=X(V+1),[M,E]=X(V-1),[z,L]=X(V+2),D=U<H?U+1:U,k=I-H,j=(D-H)/k,K=j*j,Y=K*j,tt=[];for(let J=1;J<q.length;J++){let $=(q[J]-M[J])/(H-E),st=(G[J]-q[J])/k,ct=(z[J]-G[J])/(L-I),ot=(vt,Pt,Dt,et)=>vt*Pt<=0?0:(Dt+et)*3/((2*et+Dt)/vt+(et+2*Dt)/Pt),dt=ot($,st,H-E,k)*k,ft=ot(st,ct,k,L-I)*k;tt.push((2*Y-3*K+1)*q[J]+(Y-2*K+j)*dt+(-2*Y+3*K)*G[J]+(Y-K)*ft)}return tt}function b(A,U,O,V,X){let q=x(U,A),H=d(q),G=a(y(q),Math.abs(O-V)+.02,(O+V)*.9995),I=(O*O+G*G-V*V)/(2*O*G),M=Math.sqrt(Math.max(0,1-I*I)),E=d(x(X,H.map(k=>k*T(X,H)))),z=m(H.map(k=>k*I),E,M),L=z.map(k=>k*O),D=H.map(k=>k*G);return[z,d(x(D,L))]}let v=(A,U,O)=>{let V=[Math.cos(U),O||0,-Math.sin(U)];return d(x(V,A.map(X=>X*T(A,V))))};function g(A,U,O){let V=d(A.sp),X=d(A.ch),q=v(X,A.tw||0,-(A.pdrop||0)*.5),H=p(q,X),G=Math.max(0,O[1]+.25);return m(m(m(m(V.map(I=>I*r.lo),X,r.up),q,(r.sh-G*.022)*U),X,-.034+G*.05+(A.br||0)*.02),H,A[U>0?"gL":"gR"]||0)}function R(A,U){let O=d([Math.cos(A.pt||0),A.pdrop||0,-Math.sin(A.pt||0)]);return m(O.map(V=>V*r.hip*U),d(A.sp),-.03)}function N(A,U,O,V){let X=d(x(O,[U*.15,.35,0])),q=X;for(let H=0;H<4;H++)[X,q]=b(g(A,U,X),O,r.ua,r.fa,V);return[X,q]}function _(A,U,O){if(O<=0)return A;if(O>=1)return U;let V=Object.assign({},A);for(let X in U){let q=A[X],H=U[X];V[X]=Array.isArray(H)?Array.isArray(q)?d(S(q,H,O)):H:typeof H=="number"?l(typeof q=="number"?q:H,H,O):H}return V}let C=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,P=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function B(A){let U=A.size||1,O=A.off||[0,0,0],V=A.tip||0,X=A.bank||0,q=Math.atan(A.slope||0),H=A.yaw||0,G=A.at||[0,0,0],I=Math.cos(V),M=Math.sin(V),E=Math.cos(X),z=Math.sin(X),L=Math.cos(q),D=Math.sin(q),k=Math.cos(H),j=Math.sin(H),K=Y=>{let[tt,J,$]=Y;return[J,$]=[J*I-$*M,J*M+$*I],[tt,J]=[tt*E+J*z,J*E-tt*z],[J,$]=[J*L+$*D,$*L-J*D],[tt*k+$*j,J,$*k-tt*j]};return{dir:K,pt:Y=>m(K([(Y[0]+O[0])*U,(Y[1]+O[1])*U,(Y[2]+O[2])*U]),G)}}function F(A,U){let O=o({q:A,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let X in O)V[X]=P.test(X)?U.pt(O[X]):C.test(X)?U.dir(O[X]):O[X];return V}n.TriCore={D:t,TAU:e,L:r,clamp:a,mix:l,ss:c,cyc:h,ease:f,soft:u,add:m,sub:x,dot:T,len:y,norm:d,cross:p,lerp:S,loop:w,reach:b,arm:N,hip:R,shoulder:g,blend:_,frame:B,place:F,joints:o},i&&(Hl.exports=n.TriCore)})(typeof window<"u"?window:globalThis)});var Vp=Qn((qS,Gl)=>{(function(n){"use strict";let t=typeof Gl<"u"&&Gl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},i={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,l=159,c=(b,v)=>{let g=i[v],R=b.frame*b.frame,N=r[v]?b.muU:b.muL,_=Math.max(.25,b.fat*(1+b.low*s[v]));return[g[0]*R,g[1]*N,g[2]*_,g[3]*(.75+.25*R)]},h=b=>b.reduce((v,g)=>v+g,0),f=b=>b[0]*e.bone+b[1]*e.mus+b[2]*e.fat+b[3]*e.org,u=b=>{b=Object.assign({},o,b);let v={};for(let g in i)v[g]=Math.sqrt(h(c(b,g))/h(i[g]))*(g==="hi"&&b.pel||1);return v},m={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},T={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},y=[.4151,.5754,.4559,.3612,.4416];function d(b){b=Object.assign({H:l,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,b);let v=b.H/l,g={nk:1,tor:b.tor,arm:b.arm,leg:b.leg,shin:b.leg*b.shin},R={},N=[0,0,0,0],_=0,C=0,P=x[b.sex],B=T[b.sex]||y;for(let M in m){let[E,z,L]=m[M],D=P?P[M]:E,k=z?z.split(" "):null,j=k?k.map($=>c(b,$)):[[.15,.25,.12,.48]],K=k?k.map($=>i[$]):j,Y=h(K.map(f)),tt=(M==="head"?Math.pow(v,1.05):v*v*v)*g[L]*(M==="trunk"?.6+.4*b.sh:1),J=a*D/100*tt*h(j.map(f))/Y;R[M]=J,_+=J,[e.bone,e.mus,e.fat,e.org].forEach(($,st)=>{let ct=a*D/100*tt*h(j.map(ot=>ot[st]))*$/Y;N[st]+=ct,st===1&&(M==="thigh"||M==="shank")&&(C+=ct)})}let F=.353*b.leg,A=.415*b.leg*b.shin,U=.101,O=.47*b.tor,V=b.H/100/(1.59+(F+A-.768)+(O-.47)),X=(U+A+F)*V,q=X+O*V,H={head:q+.17*V,trunk:q-B[0]*(O+.03)*V,upperArm:q-(.05+B[1]*.22*b.arm)*V,foreArm:q-(.05+.22*b.arm+B[2]*.215*b.arm)*V,hand:q-(.05+.435*b.arm+.05)*V,thigh:X-B[3]*F*V,shank:(U+A*(1-B[4]))*V,foot:.04},G=0;for(let M in R)G+=R[M]*H[M];let I=C/(.55*v);return{mass:_,height:b.H/100,bmi:_/Math.pow(b.H/100,2),com:G/_,leg:X,radius:.19*v*b.sh,fat:N[2]/_,muscle:N[1]/_,power:I/_,parts:R,tissue:{bone:N[0],muscle:N[1],fat:N[2],other:N[3]}}}let p=d({}).power,S=b=>{let v=d(b);return v.power/=p,v},w={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};n.TriBody={CUT:i,BASE:o,girths:u,body:S,MADE:w,DEN:e},t&&(Gl.exports=n.TriBody)})(typeof window<"u"?window:globalThis)});var Xp=Qn((QS,Vl)=>{(function(n){"use strict";let t=typeof Vl<"u"&&Vl.exports,e=t?ea():n.TriCore,{clamp:i,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],l=a.length,c=.37,h={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,u=(S,w)=>S<w?S/w*c:c+(S-w)/(1-w)*(1-c),m=(S,w,b)=>r(h[S],u(s(w),b))[0]/f,x=()=>({act:{L:new Float32Array(l),R:new Float32Array(l)},a0:{L:0,R:0}});function T(S,w,b,v){v=v||{};let g=w.v*(w.size||1),R=w.on&&g>.5?o((g-.5)/1.8):0,N=i(.62+.13*g,.6,1.5)*.92,_=i((v.acc||0)/4,-1,1),C=v.slope||0;for(let[P,B]of[["R",0],["L",.5]]){let F=s(w.ph+B),A=w.sd||.3,U=F>.8||F<.2?N:.55+.45*N,O=S.act[P],V=I=>m(I,F,A)*U,X=Math.cos(e.TAU*(F-.29)),q=-Math.sin(e.TAU*(F-.29)),H=F<A?Math.sin(Math.PI*F/A):0,G=[V("glut")*(1+.4*Math.max(0,_)+2.5*Math.max(0,C)),V("quad")*(1+.35*Math.max(0,-_)+1.5*Math.abs(C)),V("ham")*(1+.3*Math.max(0,_)),V("calf")*(1+.35*Math.max(0,_)+1.8*Math.max(0,C)),V("shin"),V("psoas")*(1+.3*Math.max(0,_)),.12+.38*N*Math.max(0,q-.3*X),.12+.45*N*Math.max(0,-q+.3*X),.28+.18*N*Math.max(0,X),.1+.25*N*Math.max(0,-q),.18+.4*N*H,.15+.35*N*Math.max(0,Math.sin(e.TAU*F))];for(let I=0;I<l;I++){let M=i(G[I],0,1)*R+.04*(1-R);O[I]+=(M-O[I])*(1-Math.exp(-b/(M>O[I]?.02:.045)))}}return S}let y=(S,w)=>{for(let b of["L","R"])for(let v=0;v<l;v++)S.act[b][v]+=(.04-S.act[b][v])*(1-Math.exp(-w/.15))},d=(S,w,b)=>{let v=i(1-Math.abs(S-w)/b,0,1);return v*v*(3-2*v)};function p(S,w,b,v,g,R){let N=Math.abs(S),_=o(v*1.1+.4),C=o(-v*1.1+.4);if(/UpperLeg$/.test(R)&&w<.8){let P=(.868-w)/.353,B=d(P,.55,.52);return _>C?[1,B*_]:[2,B*C]}if(/LowerLeg$/.test(R)){let P=(.515-w)/.415;return C>_*.9?[3,d(P,.3,.42)*C]:[4,d(P,.36,.4)*_]}if(/^hips$|UpperLeg$/.test(R))return v<0?[0,d(w,.865,.11)*C]:[5,d(w,.86,.09)*_*(N>.03?1:.3)];if(/UpperArm$/.test(R)){let P=(N-.109)/.22;return P<.32?[v>0?6:7,d(P,.1,.34)]:g>-.1&&v>-.3?[8,d(P,.62,.38)]:[9,d(P,.58,.42)]}return/Shoulder$/.test(R)?[v>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(R)?v<-.25?[10,d(w,1.12,.2)*C*(N<.11?1:.5)]:N>.055?[11,d(w,1.05,.12)]:[11,.35*d(w,1.03,.1)]:[0,0]}n.TriMuscle={NAMES:a,N:l,EMG:h,at:m,create:x,step:T,rest:y,where:p},t&&(Vl.exports=n.TriMuscle)})(typeof window<"u"?window:globalThis)});var Wp=Qn((jS,Xl)=>{(function(n){"use strict";let t=typeof Xl<"u"&&Xl.exports,e=t?ea():n.TriCore,{D:i,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,sub:m,norm:x,lerp:T,reach:y,arm:d}=e,p={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,w=78*i,b=.012,v=.105,g=.336,R=.268,N=.405,_=.575,C=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,tt])=>Y/tt),P=Y=>Y,B=(Y,tt)=>15+18*Math.cos(s*(Y-.75))+(tt?tt.heel:0),F=(Y,tt)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((J,$)=>J+tt[$]),A=(Y,tt,J)=>{let $=tt*i,st=[Math.sin(J)*Math.cos($),-Math.sin($),Math.cos(J)*Math.cos($)],ct=[0,-Math.cos($),-Math.sin($)];return[u(u(Y,st,-.098),ct,-(r.ank+b)),st]},U=(Y,tt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-tt[1],Y[2]-tt[2]),2))/(2*r.thigh*r.shin),-1,1))/i,O={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(Y,tt)=>{let J=$=>[0,Math.cos($*i),Math.sin($*i)];Y.sp=J(tt[0]),Y.ch=J(tt[1]),Y.hd=J(tt[2])},X=(()=>{let Y={pt:0,tw:0,pdrop:0};V(Y,O.lo);let tt=e.hip(Y,1),J=.5,$=1,st=dt=>{let ft=180;for(let vt=0;vt<60;vt++)ft=Math.min(ft,U([0,dt*Math.sin(w)+tt[1],-dt*Math.cos(w)+tt[2]],A(F(vt/60,[0,0,0]),B(vt/60),0)[0]));return ft};for(let dt=0;dt<40;dt++){let ft=(J+$)/2;st(ft)>37?J=ft:$=ft}let ct=[0,J*Math.sin(w),-J*Math.cos(w)],ot=Object.assign({},Y);return V(ot,O.aero),{pel:ct,lo:u(ct,e.shoulder(Y,1,[0,-.6,.8])),aero:u(ct,e.shoulder(ot,1,[0,-.9,.3]))}})();function q(Y,tt,J,$){let st=(J+$)/(r.ua+r.fa),ct=.422*st,ot=-.3*st,dt=[.17,Y[1]+ot,Y[2]+Math.sqrt(ct*ct-ot*ot-.03*.03)],ft=u(tt,[-.03,-J*Math.cos(20*i),J*Math.sin(20*i)]);return{hood:dt,pad:ft,bar:u(ft,[-.03,.035,$*.98])}}let H=Object.assign({crank:S,seat:u(X.pel,[0,-.098,-.015]),foot:v,wheel:g,bb:R},q(X.lo,X.aero,r.ua,r.fa)),G=(Y,tt,J,$,st)=>{Y.G=Object.assign({},H,q(tt,J,$,st))},I=(Y,tt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},p,Y),up:0,hover:0,stop:1,on:0,G:H,size:tt||1});function M(Y,tt,J){let $=Math.max(0,tt.v||0),st=(Dt,et,St)=>f(Y,Dt,et,St*1.6,J);Y.v=$,Y.w+=$*J/g,Y.gt-=J;let ct=Dt=>$/(s*g*C[Dt])*60,ot=78*Y.st.cad*(tt.stand>.5?.82:1),dt=96*Y.st.cad;Y.gt<=0&&(ct(Y.g)>dt&&Y.g<C.length-1?(Y.g++,Y.gt=.45):ct(Y.g)<ot&&Y.g>0&&(Y.g--,Y.gt=.45));let ft=$<.35;st("stop",ft?1:0,.22);let vt=tt.coast||tt.air||ft,Pt=vt?0:ct(Y.g)/60;if(vt){let Dt=ft?0:.25,et=ft?1:.5,St=c((Dt-Y.ph)/et)*et;Y.cad=Math.min(Y.cad+J*2,St<.004?0:Math.max(.12,Math.min(1.6,St*5))),Y.ph+=Math.min(St,Y.cad*J),St<.004&&(Y.cad=0)}else st("cad",Pt,.12),Y.ph+=Y.cad*J;st("lean",o(tt.lean||0,0,1),.3),st("hover",tt.air?1:0,.1),st("up",o(Math.max(tt.stand||0,tt.air?.55:0),0,1),.22),st("on",vt?0:1,.2)}let E=Y=>.07*Y.st.sway*l(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*l(Y.stop),z=Y=>R/Y.size;function L(Y){let tt=E(Y),J=Math.cos(tt),$=Math.sin(tt),st=z(Y);return ct=>{let ot=ct[0],dt=ct[1]+st;return[ot*J+dt*$,dt*J-ot*$,ct[2]]}}function D(Y){let tt=Y.G,J=l(Y.up),$=l(Y.lean)*(1-J),st=l(Y.stop),ct=l(Y.hover),ot={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},dt=Y.ph,ft=Math.sin(s*dt),vt=Y.on,Pt=Y.st,Dt=Vt=>a(a(a(O.lo[Vt],O.aero[Vt],$),O.up[Vt],J),[16,24,4][Vt],st)+(Vt===2?Pt.head:0)+(Vt<2?6*ct:0);V(ot,[Dt(0)+J*vt*2*Math.cos(s*2*dt),Dt(1),Dt(2)]),ot.pt=.035*vt*(1+J)*Math.cos(s*dt),ot.tw=-.03*vt*(1+1.6*J)*Math.cos(s*dt),ot.pdrop=.03*vt*ft*(1+J);let et=z(Y),St=u(X.pel,[0,et,0]),Et=[0,et+X.pel[1]+.02+.022*Math.cos(s*2*(dt-.14))*vt-.05*ct,a(-.06,-.12,ct)],Xt=[.03,.845,.03],yt=T(T(St,Et,J),Xt,st);yt[0]+=-.028*J*vt*ft,Y.pel=yt;let pe=L(Y),Yt=Vt=>m(pe(Vt),yt);for(let[Vt,Z,W]of[["R",-1,0],["L",1,.5]]){let at=c(dt+W),wt=Z*.06,xt=a(B(at,Pt),14,1-vt)+7*J*vt+ct*4,Lt=Yt(u(F(at,[0,0,0]),[Z*v,0,0])),[It,pt]=A(Lt,xt,wt);if(Z>0&&st>0){let[_t,Tt]=A([.2-yt[0],b*0-yt[1],.1-yt[2]],2,.16);It=T(It,_t,st),It[1]+=.1*Math.sin(Math.PI*st),pt=x(T(pt,Tt,st))}let[gt,Ct]=y(e.hip(ot,Z),It,r.thigh,r.shin,[Z*(.05+Pt.knee)+Z*.03*J,.35,1]);ot["t"+Vt]=gt,ot["s"+Vt]=Ct,ot["d"+Vt]=pt,ot["e"+Vt]=pt,ot["p"+Vt]=0,ot["y"+Vt]=wt;let Gt=T(tt.hood,tt.bar,$);Gt[1]+=.05*Math.sin(Math.PI*$),Y.hand=Gt;let nt=Yt([Z*Gt[0],Gt[1],Gt[2]]),mt=T([Z*.75,-1,-.3],[Z*.35,-1,.1],$);[ot["a"+Vt],ot["f"+Vt]]=d(ot,Z,nt,mt)}return ot.lo=-yt[1],ot}let k=(Y,tt,J)=>e.frame({size:tt.unit?1:Y.size,off:J,bank:tt.bank,slope:tt.slope,yaw:tt.yaw,at:tt.at}),j=(Y,tt,J)=>e.place(tt,k(Y,J,Y.pel||u(X.pel,[0,z(Y),0])));function K(Y,tt){let J=Y.G,$=L(Y),st=k(Y,tt),ct=Y.size,ot=(et,St,Et)=>st.pt($([et,St,Et])),dt=g/ct,ft=dt-R/ct,vt={size:ct,radius:g,spin:Y.w},Pt=J.hood[2]-.115,Dt=J.hood[1]-.045;vt.bb=ot(0,0,0),vt.rear=ot(0,ft,-N),vt.front=ot(0,ft,Math.max(_,(g+.27)/ct)),vt.seat=ot(0,J.seat[1],J.seat[2]),vt.nose=ot(0,J.seat[1]-.005,J.seat[2]+.16),vt.tail=ot(0,J.seat[1]+.012,J.seat[2]-.1),vt.tailL=ot(.068,J.seat[1]+.01,J.seat[2]-.085),vt.tailR=ot(-.068,J.seat[1]+.01,J.seat[2]-.085),vt.seatTop=ot(0,J.seat[1]*.8,J.seat[2]*.8),vt.headTop=ot(0,Dt-.05,Pt-.075),vt.headLow=ot(0,Dt-.17,Pt-.035),vt.stem=ot(0,Dt,Pt);for(let[et,St]of[["L",1],["R",-1]]){let Et=Y.hand||J.hood;vt["wrist"+et]=ot(St*Et[0],Et[1],Et[2]),vt["bar"+et]=ot(St*J.hood[0],Dt,Pt),vt["hood"+et]=ot(St*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),vt["lever"+et]=ot(St*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),vt["drop1"+et]=ot(St*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),vt["drop2"+et]=ot(St*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),vt["pad"+et]=ot(St*J.pad[0],J.pad[1]-.035,J.pad[2]),vt["aero"+et]=ot(St*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),vt["tip"+et]=ot(St*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Xt=Y.ph+(St>0?.5:0),yt=F(Xt,[0,0,0]);vt["arm"+et]=ot(St*.055,yt[1],yt[2]),vt["ped"+et]=ot(St*v,yt[1],yt[2]),vt["pedal"+et]=ot(St*(v+.045),yt[1],yt[2]),vt["bb"+et]=ot(St*.055,0,0)}return vt.dir=et=>st.dir(((St,Et,Xt)=>[et[0]*Et+et[1]*Xt,et[1]*Et-et[0]*Xt,et[2]])(0,Math.cos(E(Y)),Math.sin(E(Y)))),vt}n.TriBike={create:I,step:M,pose:D,body:j,parts:K,GEOM:H,tune:G,TRUNK:O,STYLE:p,GEAR:C,pitch:B,bend:U,tilt:E},t&&(Xl.exports=n.TriBike)})(typeof window<"u"?window:globalThis)});var Yp=Qn((JS,Wl)=>{(function(n){"use strict";let t=typeof Wl<"u"&&Wl.exports,e=t?ea():n.TriCore,{D:i,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,norm:m,loop:x,arm:T,blend:y}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},p=.13,S=G=>G<1.3?a(.4,.61,o((G-.7)/.6,0,1)):.61+(G-1.3)*.596,w=(G,I)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:I||1,st:Object.assign({},d,G)}),b=G=>{G.one||(G.one=1)};function v(G,I,M){let E=Math.max(0,I.v||0)/G.size,z=G.ph;f(G,"v",E,.6,M),f(G,"un",o(I.under||0,0,1),.6,M),f(G,"sp",G.v>.25||I.push>.05||G.one?1:0,.75,M),G.hit="",f(G,"push",I.push==null?o(G.v/1.3,0,1):o(I.push,0,1),.45,M),G.ph+=S(G.v)*G.st.rate*M,G.fp+=M*.55,Math.floor(G.ph)!==Math.floor(z)&&(G.hit="left",G.n++),Math.floor(G.ph+.5)!==Math.floor(z+.5)&&(G.hit="right",G.n++);let L=G.push>.08||G.one,D=G.up;if((L||c(G.up)>.22)&&(G.up+=M*a(.42,.72,G.push)),Math.floor(G.up)!==Math.floor(D)&&(G.one=0,L||(G.up=Math.floor(G.up))),G.kp+=G.un<.5?(G.ph-z)*3:M*a(1.1,2.1,G.push),G.un<.5){let k=G.ph*3-G.kp;G.kp+=(k-Math.round(k))*h(M,.4)}}let g=(r.ua+r.fa)/.475,R=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],N=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],_=[.785,1],C=.875,P=(G,I)=>G<I?G/I*.43:.43+(G-I)/(1-I)*.57,B=(G,I)=>G<.43?G/.43*I:I+(G-.43)/.57*(1-I),F=G=>o(.43-o((G.v-1.3)/.52,0,1)*.13+G.st.glide,.25,.55);function A(G,I,M,E,z,L){for(let[D,k,j]of[["L",1,0],["R",-1,.5]]){let K=s*(I+j),Y=(L||0)+M*Math.sin(K),tt=Math.pow(.5+.5*Math.cos(K+.35),1.4),J=4+E*tt,$=Y-J,st=24+11*Math.cos(K),ct=z*.6,ot=(dt,ft)=>[k*dt+Math.sin(ct)*Math.sin(ft*i),-Math.cos(ft*i),Math.cos(ct)*Math.sin(ft*i)];G["t"+D]=m(ot(-.045,Y)),G["s"+D]=m(ot(-.03,$)),G["d"+D]=m(ot(-.1,$+st)),G["e"+D]=m(ot(-.1,$+st-6)),G["p"+D]=0,G["y"+D]=0}}let U=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function O(G,I){let M=G.st,E=U(),z=F(G),L=B(C,z),D=o((G.v-.7)/1.1,0,1),k=c(G.ph),j=0,K=Math.floor(G.ph);if(M.breath)for(let[ct,ot]of[[1,0],[-1,.5]]){let dt=G.ph+ot,ft=Math.floor(dt-L+.5),vt=ft*2+(ct<0?-1:0),Pt=M.breath===2?ct===M.side:(vt%M.breath+M.breath)%M.breath===0,Dt=dt-ft-L+.085;Pt&&(j+=ct*(1-l((Math.abs(Dt)-.055)/.135)))}G.br=Math.abs(j);let Y=(52+9*Math.abs(j))*M.roll,tt=Math.cos(s*(k-L));E.tw=Y*i*tt,E.pt=25*i*M.roll*Math.cos(s*(k-L-.03)),E.hy=j*88*i,E.br=G.br*.6;let J=I.sight||0,$=-12-M.head-48*J,st=-4-10*J;E.sp=[0,1,0],E.ch=[0,Math.cos(st*i),Math.sin(st*i)],E.hd=m([j*.03,Math.cos($*i*(1-.6*G.br)),Math.sin($*i*(1-.6*G.br))]);for(let[ct,ot,dt]of[["L",1,0],["R",-1,.5]]){let ft=P(c(k+dt),z),[vt,Pt,Dt,et,St,Et]=x(R,ft),Xt=e.shoulder(E,ot,[0,a(-.9,.7,l((Pt+.45)/.9)),0]),yt=ft>.4&&ft<.7?1-Math.abs(ft-.55)/.15:0;E["g"+ct]=0,[E["a"+ct],E["f"+ct]]=T(E,ot,u(Xt,[ot*vt,Pt,Dt].map(pe=>pe*g)),[ot*et*a(1,M.elbow,yt),St,Et])}return A(E,G.kp+.12,a(6,10,D)*M.kick,a(17,30,D)*M.kick,E.pt,11),E}function V(G){let I=U(),M=c(G.up),E=Math.sin(s*(M-.42))*a(2,5,G.push),z=-6-16*l((M-.45)/.2)*(1-l((M-.8)/.18));I.sp=[0,Math.cos(E*.6*i),Math.sin(E*.6*i)],I.ch=[0,Math.cos(-E*i),Math.sin(-E*i)],I.hd=[0,Math.cos(z*i),Math.sin(z*i)],I.pt=.05*Math.sin(s*G.kp);for(let[L,D]of[["L",1],["R",-1]]){let[k,j,K,Y,tt,J]=x(N,M),$=e.shoulder(I,D,[0,a(-.9,.9,l((j+.45)/.9)),0]);I["g"+L]=0,[I["a"+L],I["f"+L]]=T(I,D,u($,[D*k,j,K].map(st=>st*g)),[D*Y,tt,J])}return A(I,G.kp,a(7,14,G.push)*G.st.kick,a(22,46,G.push)*G.st.kick,0,1),I}function X(G){let I=U(),M=G.fp,E=Math.sin(s*M*.4);I.sp=[0,Math.cos(5*i),Math.sin(5*i)],I.ch=[.02*E,Math.cos(3*i),Math.sin(3*i)],I.hd=[0,1,-.03],I.br=.3*E,I.tw=.05*E;for(let[z,L,D]of[["L",1,0],["R",-1,.08]]){let k=s*(M+D),j=e.shoulder(I,L,[0,-.5,0]);I["g"+z]=0,[I["a"+z],I["f"+z]]=T(I,L,u(j,[L*(.19+.11*Math.sin(k)),-.2+.035*Math.cos(k),.27-.06*Math.sin(k)]),[L*.8,-.6,-.4])}for(let[z,L,D]of[["L",1,0],["R",-1,.5]]){let k=s*(M*.9+D),j=34+17*Math.sin(k),K=50+24*Math.cos(k-.3),Y=(tt,J)=>m([L*tt,-Math.cos(J*i),Math.sin(J*i)]);I["t"+z]=Y(.14,j),I["s"+z]=Y(.02,j-K),I["d"+z]=Y(.05,j-K+42+10*Math.sin(k)),I["e"+z]=I["d"+z],I["p"+z]=0,I["y"+z]=0}return I}function q(G,I){I=I||{};let M=l(G.sp),E=l(G.un),z=null;if(M>0&&E<1&&(z=O(G,I)),M>0&&E>0){let L=V(G);z=z?y(z,L,E):L}if(M<1){let L=X(G);z=z?y(L,z,M):L}return z.lay=M,z}function H(G,I,M){let E=I.lay==null?1:I.lay,z=l(G.un),L=a(82*i,a(6.5*i,0,z)+(M.pitch||0),E),D=M.at||[0,0,0],k=M.unit?1:G.size,j=.008*Math.sin(s*2*G.ph)*E*(1-z),K=(a(-.62,-p,E)+j)*k*(1-z)+.015*Math.sin(s*G.fp*.4)*(1-E);return e.place(I,e.frame({size:k,tip:Math.PI/2-L,yaw:M.yaw,bank:M.bank,at:[D[0],D[1]+K,D[2]]}))}n.TriSwim={create:w,step:v,pose:q,body:H,pull:b,rate:S,glide:F,crawl:O,STYLE:d,DEEP:p,REC:_,warp:P,unwarp:B},t&&(Wl.exports=n.TriSwim)})(typeof window<"u"?window:globalThis)});var U0=0,Wh=1,O0=2;var zo=1,k0=2,Fr=3,ws=0,Ye=1,Pe=2,qs=0,Ur=1,Yh=2,qh=3,Qh=4,bc=5;var Qs=100,H0=101,G0=102,V0=103,X0=104,Ac=200,Sc=201,W0=202,Y0=203,jh=204,Jh=205,Tc=206,Ec=207,q0=208,Q0=209,j0=210,J0=211,K0=212,Z0=213,$0=214,qa=0,Qa=1,ja=2,Er=3,Ja=4,Ka=5,Rr=6,Za=7,Kh=0,td=1,ed=2,Ci=0,Zh=1,$h=2,tu=3,eu=4,nu=5,iu=6,su=7;var ru=300,Yi=301,bs=302,No=303,Fo=304,$a=1e3,Ai=1001,tc=1002,Ve=1003,Rc=1004;var ou=1005;var bn=1006,nd=1007;var qi=1008;var On=1009,au=1010,cu=1011,Or=1012,Cc=1013,kn=1014,Zn=1015,fi=1016,Pc=1017,Ic=1018,js=1020,lu=35902,hu=35899,uu=1021,fu=1022,di=1023,Ti=1026,Pi=1027,du=1028,Lc=1029,As=1030,Dc=1031;var Bc=1033,Uo=33776,Oo=33777,ko=33778,Ho=33779,zc=35840,Nc=35841,Fc=35842,Uc=35843,Oc=36196,kc=37492,Hc=37496,Gc=37488,Vc=37489,Go=37490,Xc=37491,Wc=37808,Yc=37809,qc=37810,Qc=37811,jc=37812,Jc=37813,Kc=37814,Zc=37815,$c=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,cl=36283,ll=36284,Vo=36285,hl=36286;var go=2300,ec=2301,Wa=2302,Oh=2303,kh=2400,Hh=2401,Gh=2402;var id=3200;var pu=0,sd=1,pi="",an="srgb",ms="srgb-linear",xo="linear",Ee="srgb";var Ya=7680;var rd=519,od=512,ad=513,cd=514,mu=515,ld=516,hd=517,gu=518,xu=519,ud=35044,Xo=35048;var vu="300 es",Kn=2e3,vo=2001;function o1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var a1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(a1.Float16Array=Float16Array);function c1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fd(){let n=yo("canvas");return n.style.display="block",n}var p0={},Cr=null;function yu(...n){let t="THREE."+n.shift();Cr?Cr("log",t,...n):console.log(t,...n)}function dd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=dd(n);let t="THREE."+n.shift();if(Cr)Cr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=dd(n);let t="THREE."+n.shift();if(Cr)Cr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Si(...n){let t=n.join(" ");t in p0||(p0[t]=!0,ie(...n))}function pd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var md={[qa]:qa,[ja]:Rr,[Ja]:Ja,[Er]:Ka,[Qa]:Qa,[Rr]:ja,[Za]:Za,[Ka]:Er},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,nc=180/Math.PI;function Wo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function l1(n,t){return(n%t+t)%t}function xh(n,t,e){return(1-e)*n+e*t}function ul(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function u1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Su=class Su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var de=Su,En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],m=r[o+1],x=r[o+2],T=r[o+3];if(f!==T||l!==u||c!==m||h!==x){let y=l*u+c*m+h*x+f*T;y<0&&(u=-u,m=-m,x=-x,T=-T,y=-y);let d=1-a;if(y<.9995){let p=Math.acos(y),S=Math.sin(p);d=Math.sin(d*p)/S,a=Math.sin(a*p)/S,l=l*d+u*a,c=c*d+m*a,h=h*d+x*a,f=f*d+T*a}else{l=l*d+u*a,c=c*d+m*a,h=h*d+x*a,f=f*d+T*a;let p=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=p,c*=p,h*=p,f*=p}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-a*m,t[e+2]=c*x+h*m+a*u-l*f,t[e+3]=h*x-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(m0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(m0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var rt=Tu,vh=new rt,m0=new En,Eu=class Eu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],x=i[8],T=s[0],y=s[3],d=s[6],p=s[1],S=s[4],w=s[7],b=s[2],v=s[5],g=s[8];return r[0]=o*T+a*p+l*b,r[3]=o*y+a*S+l*v,r[6]=o*d+a*w+l*g,r[1]=c*T+h*p+f*b,r[4]=c*y+h*S+f*v,r[7]=c*d+h*w+f*g,r[2]=u*T+m*p+x*b,r[5]=u*y+m*S+x*v,r[8]=u*d+m*w+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,x=e*f+i*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return t[0]=f*T,t[1]=(s*c-h*i)*T,t[2]=(a*i-s*o)*T,t[3]=u*T,t[4]=(h*e-s*l)*T,t[5]=(s*r-a*e)*T,t[6]=m*T,t[7]=(i*l-c*e)*T,t[8]=(o*e-i*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eu.prototype.isMatrix3=!0;var re=Eu,yh=new re,g0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){let n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:g0,fromXYZ:x0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:g0,fromXYZ:x0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var ge=f1();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=yo("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d1=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Wo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var p1=0,_h=new rt,gn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=bn,o=qi,a=di,l=On,c=n.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Wo(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=ru;gn.DEFAULT_ANISOTROPY=1;var Ru=class Ru{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],T=l[2],y=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-T)<.01&&Math.abs(x-y)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+T)<.1&&Math.abs(x+y)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(m+1)/2,b=(d+1)/2,v=(h+u)/4,g=(f+T)/4,R=(x+y)/4;return S>w&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=v/i,r=g/i):w>b?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=v/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=g/r,s=R/r),this.set(i,s,r,e),this}let p=Math.sqrt((y-x)*(y-x)+(f-T)*(f-T)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(y-x)/p,this.y=(f-T)/p,this.z=(u-h)/p,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ru.prototype.isVector4=!0;var oe=Ru,sc=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends sc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wc=class wc{constructor(t,e,i,s,r,o,a,l,c,h,f,u,m,x,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,m,x,T,y)}set(t,e,i,s,r,o,a,l,c,h,f,u,m,x,T,y){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=T,d[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,x=a*h,T=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-T*c,e[9]=-a*l,e[2]=T-u*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,x=c*h,T=c*f;e[0]=u+T*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=T+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,x=c*h,T=c*f;e[0]=u-T*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=T-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*f,x=a*h,T=a*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+T,e[1]=l*f,e[5]=T*c+u,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,x=a*l,T=a*c;e[0]=l*h,e[4]=T-u*f,e[8]=x*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-T*f}else if(t.order==="XZY"){let u=o*l,m=o*c,x=a*l,T=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+T,e[5]=o*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*h,e[10]=T*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m1,t,g1)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),us.crossVectors(i,zn),us.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),us.crossVectors(i,zn)),us.normalize(),Ma.crossVectors(zn,us),s[0]=us.x,s[4]=Ma.x,s[8]=zn.x,s[1]=us.y,s[5]=Ma.y,s[9]=zn.y,s[2]=us.z,s[6]=Ma.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],x=i[2],T=i[6],y=i[10],d=i[14],p=i[3],S=i[7],w=i[11],b=i[15],v=s[0],g=s[4],R=s[8],N=s[12],_=s[1],C=s[5],P=s[9],B=s[13],F=s[2],A=s[6],U=s[10],O=s[14],V=s[3],X=s[7],q=s[11],H=s[15];return r[0]=o*v+a*_+l*F+c*V,r[4]=o*g+a*C+l*A+c*X,r[8]=o*R+a*P+l*U+c*q,r[12]=o*N+a*B+l*O+c*H,r[1]=h*v+f*_+u*F+m*V,r[5]=h*g+f*C+u*A+m*X,r[9]=h*R+f*P+u*U+m*q,r[13]=h*N+f*B+u*O+m*H,r[2]=x*v+T*_+y*F+d*V,r[6]=x*g+T*C+y*A+d*X,r[10]=x*R+T*P+y*U+d*q,r[14]=x*N+T*B+y*O+d*H,r[3]=p*v+S*_+w*F+b*V,r[7]=p*g+S*C+w*A+b*X,r[11]=p*R+S*P+w*U+b*q,r[15]=p*N+S*B+w*O+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],T=t[7],y=t[11],d=t[15],p=l*m-c*u,S=a*m-c*f,w=a*u-l*f,b=o*m-c*h,v=o*u-l*h,g=o*f-a*h;return e*(T*p-y*S+d*w)-i*(x*p-y*b+d*v)+s*(x*S-T*b+d*g)-r*(x*w-T*v+y*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],T=t[13],y=t[14],d=t[15],p=e*a-i*o,S=e*l-s*o,w=e*c-r*o,b=i*l-s*a,v=i*c-r*a,g=s*c-r*l,R=h*T-f*x,N=h*y-u*x,_=h*d-m*x,C=f*y-u*T,P=f*d-m*T,B=u*d-m*y,F=p*B-S*P+w*C+b*_-v*N+g*R;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/F;return t[0]=(a*B-l*P+c*C)*A,t[1]=(s*P-i*B-r*C)*A,t[2]=(T*g-y*v+d*b)*A,t[3]=(u*v-f*g-m*b)*A,t[4]=(l*_-o*B-c*N)*A,t[5]=(e*B-s*_+r*N)*A,t[6]=(y*w-x*g-d*S)*A,t[7]=(h*g-u*w+m*S)*A,t[8]=(o*P-a*_+c*R)*A,t[9]=(i*_-e*P-r*R)*A,t[10]=(x*v-T*w+d*p)*A,t[11]=(f*w-h*v-m*p)*A,t[12]=(a*N-o*C-l*R)*A,t[13]=(e*C-i*N+s*R)*A,t[14]=(T*S-x*b-y*p)*A,t[15]=(h*b-f*S+u*p)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,x=r*f,T=o*h,y=o*f,d=a*f,p=l*c,S=l*h,w=l*f,b=i.x,v=i.y,g=i.z;return s[0]=(1-(T+d))*b,s[1]=(m+w)*b,s[2]=(x-S)*b,s[3]=0,s[4]=(m-w)*v,s[5]=(1-(u+d))*v,s[6]=(y+p)*v,s[7]=0,s[8]=(x+S)*g,s[9]=(y-p)*g,s[10]=(1-(u+T))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,f=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),x,T;if(l)x=r/(o-r),T=o*r/(o-r);else if(a===Kn)x=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===vo)x=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),x,T;if(l)x=1/(o-r),T=o/(o-r);else if(a===Kn)x=-2/(o-r),T=-(o+r)/(o-r);else if(a===vo)x=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};wc.prototype.isMatrix4=!0;var Se=wc,pr=new rt,oi=new Se,m1=new rt(0,0,0),g1=new rt(1,1,1),us=new rt,Ma=new rt,zn=new rt,v0=new Se,y0=new En,gs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return v0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(v0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return y0.setFromEuler(this),this.setFromQuaternion(y0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x1=0,M0=new rt,mr=new En,Oi=new Se,_a=new rt,uo=new rt,v1=new rt,y1=new En,_0=new rt(1,0,0),w0=new rt(0,1,0),b0=new rt(0,0,1),A0={type:"added"},M1={type:"removed"},gr={type:"childadded",child:null},wh={type:"childremoved",child:null},bh=!0,Ah=!0,Fn=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new rt,e=new gs,i=new En,s=new rt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new re}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(_0,t)}rotateY(t){return this.rotateOnAxis(w0,t)}rotateZ(t){return this.rotateOnAxis(b0,t)}translateOnAxis(t,e){return M0.copy(t).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_0,t)}translateY(t){return this.translateOnAxis(w0,t)}translateZ(t){return this.translateOnAxis(b0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_a.copy(t):_a.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(uo,_a,this.up):Oi.lookAt(_a,uo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Oi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(A0),gr.child=t,this.dispatchEvent(gr),gr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M1),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(A0),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,v1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,y1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=t}};Fn.DEFAULT_UP=new rt(0,1,0);var Qe=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_1={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,i),d=this._getHandJoint(c,T);y!==null&&(d.matrix.fromArray(y.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=y.radius),d.visible=y!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=l1(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ge.workingToColorSpace(mn.copy(this),t),Math.round(xe(mn.r*255,0,255))*65536+Math.round(xe(mn.g*255,0,255))*256+Math.round(xe(mn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=an){ge.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(ks),ai.s===0&&(ai.h=ks.h),ks.s===0&&(ks.h=ai.h);let i=xh(ai.h,ks.h,e),s=xh(ai.s,ks.s,e),r=xh(ai.l,ks.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new he;he.NAMES=gd;var wo=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new rt,ki=new rt,Th=new rt,Hi=new rt,xr=new rt,vr=new rt,S0=new rt,Eh=new rt,Rh=new rt,Ch=new rt,Ph=new oe,Ih=new oe,Lh=new oe,bo=class n{constructor(t=new rt,e=new rt,i=new rt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),ki.subVectors(i,e),Th.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(ki),l=ci.dot(Th),c=ki.dot(ki),h=ki.dot(Th),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),ki.subVectors(t,e),ci.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),vr.subVectors(r,i),Eh.subVectors(t,i);let l=xr.dot(Eh),c=vr.dot(Eh);if(l<=0&&c<=0)return e.copy(i);Rh.subVectors(t,s);let h=xr.dot(Rh),f=vr.dot(Rh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(xr,o);Ch.subVectors(t,r);let m=xr.dot(Ch),x=vr.dot(Ch);if(x>=0&&m<=x)return e.copy(r);let T=m*c-l*x;if(T<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(vr,a);let y=h*x-m*f;if(y<=0&&f-h>=0&&m-x>=0)return S0.subVectors(r,s),a=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(S0,a);let d=1/(y+T+u);return o=T*d,a=u*d,e.copy(i).addScaledVector(xr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fo),ba.subVectors(this.max,fo),yr.subVectors(t.a,fo),Mr.subVectors(t.b,fo),_r.subVectors(t.c,fo),!Dh(w1,yr,Mr,_r,ba)))return!1;fs.subVectors(Mr,yr),ds.subVectors(_r,Mr),Hs.subVectors(yr,_r);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Hs.z,Hs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Hs.z,0,-Hs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Hs.y,Hs.x,0];return Dh(e,yr,Mr,_r,ba)?(Aa.crossVectors(fs,ds),e=[Aa.x,Aa.y,Aa.z],Dh(e,yr,Mr,_r,ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],li=new rt,wa=new Ri,yr=new rt,Mr=new rt,_r=new rt,fs=new rt,ds=new rt,Hs=new rt,fo=new rt,ba=new rt,Aa=new rt,Gs=new rt,w1=[1,0,0,0,1,0,0,0,1];function Dh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),h=i.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new rt,Sa=new de,b1=0,tn=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):h1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):u1(t,this.array)}};var Ao=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},A1=new Ri,po=new rt,Bh=new rt,xs=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Bh)),this.expandByPoint(po.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S1=0,Jn=new Se,zh=new Fn,wr=new rt,Nn=new Ri,mo=new Ri,wi=new rt,Ta=new rt,Ea=new rt,cn=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o1(t)?So:Ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,Nn.min),Ea.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Ea)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ta.addVectors(Nn.min,mo.min),Ea.addVectors(Nn.max,mo.max),Nn.expandByPoint(Ta),Nn.expandByPoint(Ea)):(Nn.expandByPoint(mo.min),Nn.expandByPoint(mo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),wi.add(wr)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new rt,l[N]=new rt;let h=new rt,f=new rt,u=new rt,m=new de,x=new de,T=new de,y=new rt,d=new rt;function p(N,_,C){c[N]=c[_]=c[C]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,_),u.fromBufferAttribute(i,C),m.fromBufferAttribute(r,N),x.fromBufferAttribute(r,_),T.fromBufferAttribute(r,C),f.sub(h),u.sub(h),x.sub(m),T.sub(m);let P=1/(x.x*T.y-T.x*x.y);isFinite(P)&&(y.copy(f).multiplyScalar(T.y).addScaledVector(u,-x.y).multiplyScalar(P),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-T.x).multiplyScalar(P),a[N].add(y),a[_].add(y),a[C].add(y),l[N].add(d),l[_].add(d),l[C].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,_=S.length;N<_;++N){let C=S[N],P=C.start,B=C.count;for(let F=P,A=Math.min(t.count,P+B);F<A;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new rt,b=new rt,v=new rt,g=new rt;function R(N){v.fromBufferAttribute(s,N),g.copy(v);let _=a[N];w.copy(_),w.sub(v.multiplyScalar(v.dot(_))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),b.crossVectors(g,_);let P=b.dot(l[N])<0?-1:1;o.setXYZW(N,w.x,w.y,w.z,P)}for(let N=0,_=i.count;N<_;++N)c[N]&&R(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),T=t.getX(u+1),y=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,T),o.fromBufferAttribute(e,y),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,y),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let T=0,y=l.length;T<y;T++){a.isInterleavedBufferAttribute?m=l[T]*a.data.stride+a.offset:m=l[T]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new tn(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nh=new rt,T1=new rt,E1=new re,hi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nh.subVectors(i,e).cross(T1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||E1.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R1=0,Ws=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=Ur,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Jh,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new rt,Fh=new rt,Ra=new rt,Ca=new rt,oc=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fh.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,u,m,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let T=1/h;f*=T,u*=T,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fh).addScaledVector(Ra,u),m}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,x=e.x-o.x,T=e.y-o.y,y=e.z-o.z,d=i.x-o.x,p=i.y-o.y,S=i.z-o.z,w=Math.abs(l),b=Math.abs(c),v=Math.abs(h),g,R,N,_,C,P,B,F,A,U,O,V;if(w>=b&&w>=v?(N=l,P=f,A=x,V=d,l>=0?(g=c,R=h,_=u,C=m,B=T,F=y,U=p,O=S):(g=h,R=c,_=m,C=u,B=y,F=T,U=S,O=p)):b>=v?(N=c,P=u,A=T,V=p,c>=0?(g=h,R=l,_=m,C=f,B=y,F=x,U=S,O=d):(g=l,R=h,_=f,C=m,B=x,F=y,U=d,O=S)):(N=h,P=m,A=y,V=S,h>=0?(g=l,R=c,_=f,C=u,B=x,F=T,U=d,O=p):(g=c,R=l,_=u,C=f,B=T,F=x,U=p,O=d)),N===0)return null;let X=g/N,q=R/N,H=1/N,G=_-X*P,I=C-q*P,M=B-X*A,E=F-q*A,z=U-X*V,L=O-q*V,D=z*E-L*M,k=G*L-I*z,j=M*I-E*G;if(s){if(D<0||k<0||j<0)return null}else if((D<0||k<0||j<0)&&(D>0||k>0||j>0))return null;let K=D+k+j;if(K===0)return null;let Y=H*(D*P+k*A+j*V);return(K>0?Y<0:Y>0)?null:this.at(Y/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},T0=new Se,Vs=new oc,Pa=new xs,E0=new rt,Ia=new rt,La=new rt,Da=new rt,R0=new rt,C0=new rt,P0=new rt,Ba=new de,za=new de,Na=new de,Uh=new oe,Fa=new oe,I0=new rt,Ua=new rt,De=class extends Fn{constructor(t=new cn,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Fa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Uh.fromBufferAttribute(o[c],e),a?Fa.addScaledVector(Uh,f):Fa.addScaledVector(Uh.sub(i),f))}i.add(Fa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Pa.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Pa,E0)===null||Vs.origin.distanceToSquared(E0)>(t.far-t.near)**2))&&(T0.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(T0),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,T=u.length;x<T;x++){let y=u[x],d=o[y.materialIndex],p=Math.max(y.start,m.start),S=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let w=p,b=S;w<b;w+=3){let v=a.getX(w),g=a.getX(w+1),R=a.getX(w+2);s=Oa(this,d,t,i,c,h,f,v,g,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),T=Math.min(a.count,m.start+m.count);for(let y=x,d=T;y<d;y+=3){let p=a.getX(y),S=a.getX(y+1),w=a.getX(y+2);s=Oa(this,o,t,i,c,h,f,p,S,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,T=u.length;x<T;x++){let y=u[x],d=o[y.materialIndex],p=Math.max(y.start,m.start),S=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let w=p,b=S;w<b;w+=3){let v=w,g=w+1,R=w+2;s=Oa(this,d,t,i,c,h,f,v,g,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),T=Math.min(l.count,m.start+m.count);for(let y=x,d=T;y<d;y+=3){let p=y,S=y+1,w=y+2;s=Oa(this,o,t,i,c,h,f,p,S,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function C1(n,t,e,i,s,r,o,a){let l;if(t.side===Ye?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ws,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:n}}function Oa(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ia),n.getVertexAttribute("position",l,La),n.getVertexAttribute("position",c,Da);let h=C1(n,t,e,i,Ia,La,Da,I0);if(h){let f=new rt;bo.getBarycoord(I0,Ia,La,Da,f),s&&(n.getVertexAttribute("uv",a,Ba),n.getVertexAttribute("uv",l,za),n.getVertexAttribute("uv",c,Na),h.uv=new de().addScaledVector(Ba,f.x).addScaledVector(za,f.y).addScaledVector(Na,f.z)),r&&(n.getVertexAttribute("uv1",a,Ba),n.getVertexAttribute("uv1",l,za),n.getVertexAttribute("uv1",c,Na),h.uv1=new de().addScaledVector(Ba,f.x).addScaledVector(za,f.y).addScaledVector(Na,f.z)),o&&(n.getVertexAttribute("normal",a,R0),n.getVertexAttribute("normal",l,C0),n.getVertexAttribute("normal",c,P0),h.normal=new rt().addScaledVector(R0,f.x).addScaledVector(C0,f.y).addScaledVector(P0,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};bo.getNormal(Ia,La,Da,u.normal),h.face=u,h.barycoord=f}return h}var Lr=class extends gn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ve,h=Ve,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class extends tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xs=new xs,P1=new de(.5,.5),ka=new rt,Ys=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],T=r[9],y=r[10],d=r[11],p=r[12],S=r[13],w=r[14],b=r[15];if(s[0].setComponents(c-o,m-h,d-x,b-p).normalize(),s[1].setComponents(c+o,m+h,d+x,b+p).normalize(),s[2].setComponents(c+a,m+f,d+T,b+S).normalize(),s[3].setComponents(c-a,m-f,d-T,b-S).normalize(),i)s[4].setComponents(l,u,y,w).normalize(),s[5].setComponents(c-l,m-u,d-y,b-w).normalize();else if(s[4].setComponents(c-l,m-u,d-y,b-w).normalize(),e===Kn)s[5].setComponents(c+l,m+u,d+y,b+w).normalize();else if(e===vo)s[5].setComponents(l,u,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=P1.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L0=new Se,ac=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];L0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ys),i[s].setFromProjectionMatrix(L0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var To=class extends gn{constructor(t=[],e=Yi,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ui=class extends gn{constructor(t,e,i=kn,s,r,o,a=Ve,l=Ve,c,h=Ti,f=1){if(h!==Ti&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Eo=class extends ui{constructor(t,e=kn,i=Yi,s,r,o=Ve,a=Ve,l,c=Ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dr=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function x(T,y,d,p,S,w,b,v,g,R,N){let _=w/g,C=b/R,P=w/2,B=b/2,F=v/2,A=g+1,U=R+1,O=0,V=0,X=new rt;for(let q=0;q<U;q++){let H=q*C-B;for(let G=0;G<A;G++){let I=G*_-P;X[T]=I*p,X[y]=H*S,X[d]=F,c.push(X.x,X.y,X.z),X[T]=0,X[y]=0,X[d]=v>0?1:-1,h.push(X.x,X.y,X.z),f.push(G/g),f.push(1-q/R),O+=1}}for(let q=0;q<R;q++)for(let H=0;H<g;H++){let G=u+H+A*q,I=u+H+A*(q+1),M=u+(H+1)+A*(q+1),E=u+(H+1)+A*q;l.push(G,I,E),l.push(I,M,E),V+=6}a.addGroup(m,V,N),m+=V,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Co=class n extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new rt,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=i+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Po=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],x=[],T=[],y=[];for(let d=0;d<h;d++){let p=d*u-o;for(let S=0;S<c;S++){let w=S*f-r;x.push(w,-p,0),T.push(0,0,1),y.push(S/a),y.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<a;p++){let S=p+c*d,w=p+c*(d+1),b=p+1+c*(d+1),v=p+1+c*d;m.push(S,w,v),m.push(w,b,v)}this.setIndex(m),this.setAttribute("position",new Le(x,3)),this.setAttribute("normal",new Le(T,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Io=class n extends cn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new rt,x=new de;for(let T=0;T<=s;T++){for(let y=0;y<=i;y++){let d=r+y/i*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let T=0;T<s;T++){let y=T*(i+1);for(let d=0;d<i;d++){let p=d+y,S=p,w=p+i+1,b=p+i+2,v=p+1;a.push(S,w,v),a.push(w,b,v)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Lo=class n extends cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,m=[],x=[],T=[],y=[];for(let d=0;d<=i;d++){let p=[],S=d/i,w=o+S*a,b=t*Math.cos(w),v=Math.sqrt(t*t-b*b),g=0;d===0&&o===0?g=.5/e:d===i&&l===Math.PI&&(g=-.5/e);for(let R=0;R<=e;R++){let N=R/e,_=s+N*r;f.x=-v*Math.cos(_),f.y=b,f.z=v*Math.sin(_),x.push(f.x,f.y,f.z),u.copy(f).normalize(),T.push(u.x,u.y,u.z),y.push(N+g,1-S),p.push(c++)}h.push(p)}for(let d=0;d<i;d++)for(let p=0;p<e;p++){let S=h[d][p+1],w=h[d][p],b=h[d+1][p],v=h[d+1][p+1];(d!==0||o>0)&&m.push(S,w,v),(d!==i-1||l<Math.PI)&&m.push(w,b,v)}this.setIndex(m),this.setAttribute("position",new Le(x,3)),this.setAttribute("normal",new Le(T,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(D0(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(D0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=Js(n[e]);for(let s in i)t[s]=i[s]}return t}function D0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var xd={clone:Js,merge:xn},L1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L1,this.fragmentShader=D1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=I1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var lc=class extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ha(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,a=2*e-i;break;case Gh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hh:o=t,l=2*i-e;break;case Gh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),T=x*x,y=T*x,d=-u*y+2*u*T-u*x,p=(1+u)*y+(-1.5-2*u)*T+(-.5+u)*x+1,S=(-1-m)*y+(1.5+m)*T+.5*x,w=m*y-m*T;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+p*o[c+b]+S*o[l+b]+w*o[f+b];return r}},fc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},dc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends ys{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),T=1-x;for(let y=0;y!==a;++y)r[y]=o[c+y]*T+o[l+y]*x;return r}let u=a*2,m=t-1;for(let x=0;x!==a;++x){let T=o[c+x],y=o[l+x],d=m*u+x*2,p=f[d],S=f[d+1],w=t*u+x*2,b=h[w],v=h[w+1],g=z1(i,e,p,b,s);r[x]=vd(g,T,S,v,y)}return r}};function vd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function B1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function z1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=vd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=B1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ha(t.settings)&&(i.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ha(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ha(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&c1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,m=f+i;for(let x=0;x!==i;++x){let T=e[f+x];if(T!==e[u+x]||T!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function B0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function z0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ec;var Ms=class extends Un{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=go;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="number";var xc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},Do=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Un{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=go;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new yc,Mc=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=new rt,Va=new En,bi=new rt,Bo=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Va,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ga,Va,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new rt,N0=new de,F0=new de,wn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,N0,F0),e.subVectors(F0,N0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Br=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zr=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ar=-90,Sr=1,Nr=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ar,Sr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Ar,Sr,t,e);r.layers=this.layers,this.add(r);let o=new wn(Ar,Sr,t,e);o.layers=this.layers,this.add(o);let a=new wn(Ar,Sr,t,e);a.layers=this.layers,this.add(a);let l=new wn(Ar,Sr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Ar,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=T,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},_c=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",N1=new RegExp("["+wu+"]","g"),bu="[^"+wu+"]",F1="[^"+wu.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",bu),O1=/(WCOD+)?/.source.replace("WCOD",F1),k1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),H1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),G1=new RegExp("^"+U1+O1+k1+H1+"$"),V1=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"],Vh=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(t){let e=G1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);V1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(i)||Xa.includes(e.objectIndex)||Xa.includes(s)||Xa.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Vh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pw=new Float32Array(1);var Cu=class Cu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Cu.prototype.isMatrix2=!0;var Xh=Cu;function Au(n,t,e,i){let s=X1(i);switch(e){case uu:return n*t;case du:return n*t/s.components*s.byteLength;case Lc:return n*t/s.components*s.byteLength;case As:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case fu:return n*t*3/s.components*s.byteLength;case di:return n*t*4/s.components*s.byteLength;case Bc:return n*t*4/s.components*s.byteLength;case Uo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ko:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Uc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case Oc:case kc:case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Go:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case rl:case ol:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cl:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vo:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(n){switch(n){case On:case au:return{byteLength:1,components:1};case Or:case cu:case fi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case kn:case Cc:case Zn:return{byteLength:4,components:1};case lu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Y1(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let T=u[m],y=u[x];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++m,u[m]=y)}u.length=m+1;for(let x=0,T=u.length;x<T;x++){let y=u[x];n.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q1=`#ifdef USE_ALPHAHASH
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
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$1=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ANISOTROPY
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
}`,Wx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,My=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:q1,alphahash_pars_fragment:Q1,alphamap_fragment:j1,alphamap_pars_fragment:J1,alphatest_fragment:K1,alphatest_pars_fragment:Z1,aomap_fragment:$1,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:_x,colorspace_fragment:wx,colorspace_pars_fragment:bx,envmap_fragment:Ax,envmap_common_pars_fragment:Sx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Ux,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Bx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Fx,lights_toon_fragment:Ox,lights_toon_pars_fragment:kx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Xx,lights_fragment_begin:Wx,lights_fragment_maps:Yx,lights_fragment_end:qx,lightprobes_pars_fragment:Qx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Zx,map_fragment:$x,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:cv,morphtarget_vertex:lv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:fv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:_v,premultiplied_alpha_fragment:wv,project_vertex:bv,dithering_fragment:Av,dithering_pars_fragment:Sv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:Nv,specularmap_pars_fragment:Fv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Ov,transmission_fragment:kv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Xv,worldpos_vertex:Wv,background_vert:Yv,background_frag:qv,backgroundCube_vert:Qv,backgroundCube_frag:jv,cube_vert:Jv,cube_frag:Kv,depth_vert:Zv,depth_frag:$v,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:fy,meshnormal_frag:dy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:My,points_frag:_y,shadow_vert:wy,shadow_frag:by,sprite_vert:Ay,sprite_frag:Sy},Qo=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dr(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:qs});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=bn),new Nr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new De(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yi||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ml(n,t,e){return new Qo(n,{minFilter:qi,generateMipmaps:t,type:fi,colorSpace:ms,depthBuffer:e})}function Hr(n,t,e){return new We({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ye,blending:qs,depthTest:!1,depthWrite:!1})}function Md(n){return Hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(n){return Hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,wd=256,Ey=512,Lu=class{constructor(t){this._cubeMapGenerator=new pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ul(6/r),16),Ty),a=Math.min(2*o,wd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ml(o,!1,!1),i.texture.minFilter=bn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ry());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ul(s),wd),Ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ry(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Li={basic:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:xn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:xn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:xn([Ht.points,Ht.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:xn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:xn([Ht.common,Ht.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:xn([Ht.sprite,Ht.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:xn([Ht.common,Ht.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:xn([Ht.lights,Ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Li.physical={uniforms:xn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var fl={r:0,b:0,g:0},Cy=new Se,Gd=new re;Gd.set(-1,0,0,0,1,0,0,0,1);function Py(n,t,e,i,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,x=null;function T(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let g=v.mapping;(g===Yi||g===bs||g===No||g===Fo)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=y(b):v=t.get(v)}return v}function y(b){let v=b.background,g=m.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(b,g));let R=b.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==R){let N=v.image;if(!(N&&(v.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new Lu(n)),g.renderTarget=x.fromTexture(v,R,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=R}return g.renderTarget.texture}function d(b){let v=!1,g=T(b);g===null?S(o,a):g&&g.isColor&&(S(g,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,v){let g=T(v);g&&g.isCubeTexture?(c===void 0&&(c=new De(new Dr(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Js(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,N,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gd),c.material.toneMapped=ge.getTransfer(g.colorSpace)!==Ee,(h!==g||f!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new De(new Po(2,2),new We({name:"BackgroundMaterial",uniforms:Js(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,v){b.getRGB(fl,_u(n)),e.buffers.color.setClear(fl.r,fl.g,fl.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:d,addToRenderList:p,dispose:w}}function Iy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,P,B,F,A){let U=!1,O=f(C,F,B,P);r!==O&&(r=O,c(r.object)),U=m(C,F,B,A),U&&x(C,F,B,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,w(C,P,B,F),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,P,B,F){let A=F.wireframe===!0,U=i[P.id];U===void 0&&(U={},i[P.id]=U);let O=C.isInstancedMesh===!0?C.id:0,V=U[O];V===void 0&&(V={},U[O]=V);let X=V[B.id];X===void 0&&(X={},V[B.id]=X);let q=X[A];return q===void 0&&(q=u(l()),X[A]=q),q}function u(C){let P=[],B=[],F=[];for(let A=0;A<e;A++)P[A]=0,B[A]=0,F[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:F,object:C,attributes:{},index:null}}function m(C,P,B,F){let A=r.attributes,U=P.attributes,O=0,V=B.getAttributes();for(let X in V)if(V[X].location>=0){let H=A[X],G=U[X];if(G===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),H===void 0||H.attribute!==G||G&&H.data!==G.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function x(C,P,B,F){let A={},U=P.attributes,O=0,V=B.getAttributes();for(let X in V)if(V[X].location>=0){let H=U[X];H===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let G={};G.attribute=H,H&&H.data&&(G.data=H.data),A[X]=G,O++}r.attributes=A,r.attributesNum=O,r.index=F}function T(){let C=r.newAttributes;for(let P=0,B=C.length;P<B;P++)C[P]=0}function y(C){d(C,0)}function d(C,P){let B=r.newAttributes,F=r.enabledAttributes,A=r.attributeDivisors;B[C]=1,F[C]===0&&(n.enableVertexAttribArray(C),F[C]=1),A[C]!==P&&(n.vertexAttribDivisor(C,P),A[C]=P)}function p(){let C=r.newAttributes,P=r.enabledAttributes;for(let B=0,F=P.length;B<F;B++)P[B]!==C[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function S(C,P,B,F,A,U,O){O===!0?n.vertexAttribIPointer(C,P,B,A,U):n.vertexAttribPointer(C,P,B,F,A,U)}function w(C,P,B,F){T();let A=F.attributes,U=B.getAttributes(),O=P.defaultAttributeValues;for(let V in U){let X=U[V];if(X.location>=0){let q=A[V];if(q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let H=q.normalized,G=q.itemSize,I=t.get(q);if(I===void 0)continue;let M=I.buffer,E=I.type,z=I.bytesPerElement,L=E===n.INT||E===n.UNSIGNED_INT||q.gpuType===Cc;if(q.isInterleavedBufferAttribute){let D=q.data,k=D.isInterleavedBuffer===!0?D.stride:D.itemSize,j=q.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let K=0;K<X.locationSize;K++)d(X.location+K,D.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let K=0;K<X.locationSize;K++)y(X.location+K);n.bindBuffer(n.ARRAY_BUFFER,M);for(let K=0;K<X.locationSize;K++)S(X.location+K,G/X.locationSize,E,H,k*z,(j+G/X.locationSize*K)*z,L)}else{if(q.isInstancedBufferAttribute){for(let D=0;D<X.locationSize;D++)d(X.location+D,q.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let D=0;D<X.locationSize;D++)y(X.location+D);n.bindBuffer(n.ARRAY_BUFFER,M);for(let D=0;D<X.locationSize;D++)S(X.location+D,G/X.locationSize,E,H,G*z,G/X.locationSize*D*z,L)}}else if(O!==void 0){let H=O[V];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(X.location,H);break;case 3:n.vertexAttrib3fv(X.location,H);break;case 4:n.vertexAttrib4fv(X.location,H);break;default:n.vertexAttrib1fv(X.location,H)}}}}p()}function b(){N();for(let C in i){let P=i[C];for(let B in P){let F=P[B];for(let A in F){let U=F[A];for(let O in U)h(U[O].object),delete U[O];delete F[A]}}delete i[C]}}function v(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let B in P){let F=P[B];for(let A in F){let U=F[A];for(let O in U)h(U[O].object),delete U[O];delete F[A]}}delete i[C.id]}function g(C){for(let P in i){let B=i[P];for(let F in B){let A=B[F];if(A[C.id]===void 0)continue;let U=A[C.id];for(let O in U)h(U[O].object),delete U[O];delete A[C.id]}}}function R(C){for(let P in i){let B=i[P],F=C.isInstancedMesh===!0?C.id:0,A=B[F];if(A!==void 0){for(let U in A){let O=A[U];for(let V in O)h(O[V].object),delete O[V];delete A[U]}delete B[F],Object.keys(B).length===0&&delete i[P]}}}function N(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:R,releaseStatesOfProgram:g,initAttributes:T,enableAttribute:y,disableUnusedAttributes:p}}function Ly(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==di&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let R=g===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==On&&g!==Zn&&!R&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:y,maxAttributes:d,maxVertexUniforms:p,maxVaryings:S,maxFragmentUniforms:w,maxSamples:b,samples:v}}function By(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,T=f.clipIntersection,y=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!y)r?h(null):c();else{let p=r?0:i,S=p*4,w=d.clippingState||null;l.value=w,w=h(x,u,S,m);for(let b=0;b!==S;++b)w[b]=e[b];d.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,x){let T=f!==null?f.length:0,y=null;if(T!==0){if(y=l.value,x!==!0||y===null){let d=m+T*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(y===null||y.length<d)&&(y=new Float32Array(d));for(let S=0,w=m;S!==T;++S,w+=4)o.copy(f[S]).applyMatrix4(p,a),o.normal.toArray(y,w),y[w+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}var bd=256,zy=3,Ny=20,Vd=256,Xd=16,Fy=3,Uy=new rt,Oy=new he,gl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(Oy));let y=new Nr(i,s,h);return y.position.copy(a),y.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,t.background=T,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,ul(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===bs?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ml(t,!1,!1),i=Math.log2(t)-zy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=Hy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Fy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ky(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Hy(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function Gy(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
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
	`)}function Vy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===No||m===Fo)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let T=new Qo(x.height);return T.fromEquirectangularTexture(n,u),t.set(u,T),u.addEventListener("dispose",c),a(T.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===No||m===Fo,T=m===Yi||m===bs;if(x||T){let y=e.get(u),d=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new gl(n)),y=x?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,e.set(u,y),y.texture;if(y!==void 0)return y.texture;{let p=u.image;return x&&p&&p.height>0||T&&p&&l(p)?(i===null&&(i=new gl(n)),y=x?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,e.set(u,y),u.addEventListener("dispose",h),y.texture):null}}}return u}function a(u,m){return m===No?u.mapping=Yi:m===Fo&&(u.mapping=bs),u}function l(u){let m=0,x=6;for(let T=0;T<x;T++)u[T]!==void 0&&m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Xy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function Wy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let y in x.attributes)t.remove(x.attributes[y]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let T=r.get(x);T&&(t.remove(T),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",a),s[T.id]=new WeakRef(T),o.register(T,T.id,T),e.memory.geometries++),T}function h(x){let T=x.attributes;for(let y in T)t.update(T[y],n.ARRAY_BUFFER)}function f(x){let T=x.index,y=x.attributes.position,d=0;if(y===void 0)return;let p=T!==null?T.count:y.count-1,S=y.count>=65535?So:Ao,w=new S(Math.ceil(p/3)*6,1),b=w.array;if(T!==null){let g=T.array;d=T.version;for(let R=0,N=0;R<p;R+=3){let _=g[R+0],C=g[R+1],P=g[R+2];b[N++]=_,b[N++]=C,b[N++]=C,b[N++]=P,b[N++]=P,b[N++]=_}}else{d=y.version;for(let g=0,R=0;g<p;g+=3){let N=g+0,_=g+1,C=g+2;b[R++]=N,b[R++]=_,b[R++]=_,b[R++]=C,b[R++]=C,b[R++]=N}}w.version=d;let v=r.get(x);v&&t.remove(v),r.set(x,w)}function u(x){let T=r.get(x);if(T){let y=x.index;y!==null&&T.version<y.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let T=s[x].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Yy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let T=0;for(let y=0;y<m;y++)T+=u[y];e.update(T,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qy(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let N=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),T===!0&&(S=3);let w=a.attributes.position.count*S,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*b*4*f),g=new Mo(v,w,b,f);g.type=Zn,g.needsUpdate=!0;let R=S*4;for(let _=0;_<f;_++){let C=y[_],P=d[_],B=p[_],F=w*b*4*_;for(let A=0;A<C.count;A++){let U=A*R;m===!0&&(s.fromBufferAttribute(C,A),v[F+U+0]=s.x,v[F+U+1]=s.y,v[F+U+2]=s.z,v[F+U+3]=0),x===!0&&(s.fromBufferAttribute(P,A),v[F+U+4]=s.x,v[F+U+5]=s.y,v[F+U+6]=s.z,v[F+U+7]=0),T===!0&&(s.fromBufferAttribute(B,A),v[F+U+8]=s.x,v[F+U+9]=s.y,v[F+U+10]=s.z,v[F+U+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new de(w,b)},i.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let T=0;T<c.length;T++)m+=c[T];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function jy(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Jy={[Zh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function Ky(n,t,e,i,s,r){let o=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new cn;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,f),m=new Br(-1,1,1,-1,0,1),x=null,T=null,y=!1,d,p=null,S=[],w=!1,b=performance.now();this.setSize=function(v,g){o.setSize(v,g),a!==null&&a.setSize(v,g),l!==null&&l.setSize(v,g);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(v,g)}},this.setEffects=function(v){S=v,w=S.length>0&&S[0].isRenderPass===!0;let g=o.width,R=o.height;S.length>0&&a===null&&(a=new An(g,R,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new An(g,R,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(_=>_.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new ui(g,R),r===!0&&(c.format=Pi,c.type=js)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let _=0;_<S.length;_++){let C=S[_];C.setSize&&C.setSize(g,R),N&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,g){if(y||v.toneMapping===Ci&&S.length===0)return!1;if(p=g,g!==null){let R=g.width,N=g.height;(o.width!==R||o.height!==N)&&this.setSize(R,N)}return w===!1&&v.setRenderTarget(o),d=v.toneMapping,v.toneMapping=Ci,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=d,y=!0;let g=performance.now(),R=(g-b)/1e3;b=g;let N=o,_=a;for(let C=0;C<S.length;C++){let P=S[C];P.enabled!==!1&&(P.render(v,_,N,R),P.needsSwap!==!1&&(N=_,_=_===a?l:a))}if(x!==v.outputColorSpace||T!==v.toneMapping){x=v.outputColorSpace,T=v.toneMapping,f.defines={},ge.getTransfer(x)===Ee&&(f.defines.SRGB_TRANSFER="");let C=Jy[T];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,v.setRenderTarget(p),v.render(u,m),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Wd=new gn,Yd=new ui(1,1),qd=new Eo(1),Qd=new Mo,jd=new rc,Jd=new To,Ad=[],Sd=[],Td=new Float32Array(16),Ed=new Float32Array(9),Rd=new Float32Array(4);function Gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vl(n,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function tM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function nM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),nn(e,i)}}function iM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Ed.set(i),n.uniformMatrix3fv(this.addr,!1,Ed),nn(e,i)}}function sM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Td.set(i),n.uniformMatrix4fv(this.addr,!1,Td),nn(e,i)}}function rM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function cM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function lM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function uM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function fM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function yl(n){return n.version===0&&(n.compareFunction=xu,n.needsUpdate=!0),n}function dM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yl(Yd):r=Wd,e.setTexture2D(t||r,s)}function pM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jd,s)}function mM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yl(qd):r=Jd,e.setTextureCube(t||r,s)}function gM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qd,s)}function xM(n){switch(n){case 5126:return Zy;case 35664:return $y;case 35665:return tM;case 35666:return eM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return cM;case 5125:return lM;case 36294:return hM;case 36295:return uM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function vM(n,t){n.uniform1fv(this.addr,t)}function yM(n,t){let e=Gr(t,this.size,2);n.uniform2fv(this.addr,e)}function MM(n,t){let e=Gr(t,this.size,3);n.uniform3fv(this.addr,e)}function _M(n,t){let e=Gr(t,this.size,4);n.uniform4fv(this.addr,e)}function wM(n,t){let e=Gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bM(n,t){let e=Gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function AM(n,t){let e=Gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function SM(n,t){n.uniform1iv(this.addr,t)}function TM(n,t){n.uniform2iv(this.addr,t)}function EM(n,t){n.uniform3iv(this.addr,t)}function RM(n,t){n.uniform4iv(this.addr,t)}function CM(n,t){n.uniform1uiv(this.addr,t)}function PM(n,t){n.uniform2uiv(this.addr,t)}function IM(n,t){n.uniform3uiv(this.addr,t)}function LM(n,t){n.uniform4uiv(this.addr,t)}function DM(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yl(Yd):o=Wd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function BM(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jd,r[o])}function zM(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yl(qd):o=Jd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function NM(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qd,r[o])}function FM(n){switch(n){case 5126:return vM;case 35664:return yM;case 35665:return MM;case 35666:return _M;case 35674:return wM;case 35675:return bM;case 35676:return AM;case 5124:case 35670:return SM;case 35667:case 35671:return TM;case 35668:case 35672:return EM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return NM}}var Du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xM(e.type)}},Bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FM(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Cd(n,t){n.seq.push(t),n.map[t.id]=t}function UM(n,t,e){let i=n.name,s=i.length;for(Pu.lastIndex=0;;){let r=Pu.exec(i),o=Pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cd(e,c===void 0?new Du(a,n,t):new Bu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zu(a),Cd(e,f)),e=f}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);UM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Pd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var OM=37297,kM=0;function HM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Id=new re;function GM(n){ge._getMatrix(Id,ge.workingColorSpace,n);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case xo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ld(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+HM(n.getShaderSource(t),a)}else return r}function VM(n,t){let e=GM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[Zh]:"Linear",[$h]:"Reinhard",[tu]:"Cineon",[eu]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function WM(n,t){let e=XM[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new rt;function YM(){ge.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function QM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qo(n){return n!==""}function Dd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(JM,KM)}function KM(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(n){return n.replace(ZM,$M)}function $M(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var t2={[zo]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function e2(n){return t2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n2={[bs]:"ENVMAP_MODE_REFRACTION"};function i2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s2={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function r2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":s2[n.combine]||"ENVMAP_BLENDING_NONE"}function o2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i2(e),f=r2(e),u=qM(e),m=QM(r),x=s.createProgram(),T,y,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qo).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qo).join(`
`),y.length>0&&(y+=`
`)):(T=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),y=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ci?WM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,VM("linearToOutputTexel",e.outputColorSpace),YM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Nu(o),o=Dd(o,e),o=Bd(o,e),a=Nu(a),a=Dd(a,e),a=Bd(a,e),o=zd(o),a=zd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",e.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let p=d+T+o,S=d+y+a,w=Pd(s,s.VERTEX_SHADER,p),b=Pd(s,s.FRAGMENT_SHADER,S);s.attachShader(x,w),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(_){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(b)||"",F=C.trim(),A=P.trim(),U=B.trim(),O=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,b);else{let X=Ld(s,w,"vertex"),q=Ld(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+X+`
`+q)}else F!==""?ie("WebGLProgram: Program Info Log:",F):(A===""||U==="")&&(V=!1);V&&(_.diagnostics={runnable:O,programLog:F,vertexShader:{log:A,prefix:T},fragmentShader:{log:U,prefix:y}})}s.deleteShader(w),s.deleteShader(b),g=new kr(s,x),R=jM(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let R;this.getAttributes=function(){return R===void 0&&v(this),R};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,OM)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var a2=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uu(t),e.set(t,i)),i}},Uu=class{constructor(t){this.id=a2++,this.code=t,this.usedTimes=0}};function c2(n){return n===As||n===Go||n===Vo}function l2(n,t,e,i,s,r){let o=new _o,a=new Fu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,R,N,_,C,P){let B=_.fog,F=C.geometry,A=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?_.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=t.get(g.envMap||A,U),V=u[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&ie("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=q!==void 0?q.length:0,G=0;F.morphAttributes.position!==void 0&&(G=1),F.morphAttributes.normal!==void 0&&(G=2),F.morphAttributes.color!==void 0&&(G=3);let I,M,E,z;if(V){let Ot=Li[V];I=Ot.vertexShader,M=Ot.fragmentShader}else{I=g.vertexShader,M=g.fragmentShader;let Ot=a.getVertexShaderStage(g),qt=a.getFragmentShaderStage(g);a.update(g,Ot,qt),E=Ot.id,z=qt.id}let L=n.getRenderTarget(),D=n.state.buffers.depth.getReversed(),k=C.isInstancedMesh===!0,j=C.isBatchedMesh===!0,K=!!g.map,Y=!!g.matcap,tt=!!O,J=tt&&O.isPMREMTexture===!0,$=!!g.aoMap,st=!!g.lightMap,ct=!!g.bumpMap&&g.wireframe===!1,ot=!!g.normalMap,dt=!!g.displacementMap,ft=!!g.emissiveMap,vt=!!g.metalnessMap,Pt=!!g.roughnessMap,Dt=g.anisotropy>0,et=g.clearcoat>0,St=g.diffuseRoughness>0,Et=g.dispersion>0,Xt=g.retroreflectivity>0,yt=g.iridescence>0,pe=g.sheen>0,Yt=g.transmission>0,Vt=Dt&&!!g.anisotropyMap,Z=et&&!!g.clearcoatMap,W=et&&!!g.clearcoatNormalMap,at=et&&!!g.clearcoatRoughnessMap,wt=St&&!!g.diffuseRoughnessMap,xt=yt&&!!g.iridescenceMap,Lt=yt&&!!g.iridescenceThicknessMap,It=pe&&!!g.sheenColorMap,pt=pe&&!!g.sheenRoughnessMap,gt=!!g.specularMap,Ct=!!g.specularColorMap,Gt=!!g.specularIntensityMap,nt=Yt&&!!g.transmissionMap,mt=Yt&&!!g.thicknessMap,_t=!!g.gradientMap,Tt=!!g.alphaMap,Ft=g.alphaTest>0,Ut=!!g.alphaHash,te=!!g.extensions,Mt=Ci;g.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let ae=J?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Jt={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:I,fragmentShader:M,defines:g.defines,customVertexShaderID:E,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:j,batchingColor:j&&C._colorsTexture!==null,instancing:k,instancingColor:k&&C.instanceColor!==null,instancingMorph:k&&C.morphTexture!==null,outputColorSpace:L===null?n.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:K,matcap:Y,envMap:tt,envMapMode:tt&&O.mapping,envMapPMREM:J,envMapMaxLod:J?ae.length-1:null,envMapSize:J?ae[0].width:null,aoMap:$,lightMap:st,bumpMap:ct,normalMap:ot,displacementMap:dt,emissiveMap:ft,normalMapObjectSpace:ot&&g.normalMapType===sd,normalMapTangentSpace:ot&&g.normalMapType===pu,packedNormalMap:ot&&g.normalMapType===pu&&c2(g.normalMap.format),metalnessMap:vt,roughnessMap:Pt,anisotropy:Dt,anisotropyMap:Vt,clearcoat:et,clearcoatMap:Z,clearcoatNormalMap:W,clearcoatRoughnessMap:at,diffuseRoughness:St,diffuseRoughnessMap:wt,dispersion:Et,retroreflection:Xt,iridescence:yt,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:pe,sheenColorMap:It,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:Gt,transmission:Yt,transmissionMap:nt,thicknessMap:mt,gradientMap:_t,opaque:g.transparent===!1&&g.blending===Ur&&g.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ft,alphaHash:Ut,combine:g.combine,mapUv:K&&m(g.map.channel),aoMapUv:$&&m(g.aoMap.channel),lightMapUv:st&&m(g.lightMap.channel),bumpMapUv:ct&&m(g.bumpMap.channel),normalMapUv:ot&&m(g.normalMap.channel),displacementMapUv:dt&&m(g.displacementMap.channel),emissiveMapUv:ft&&m(g.emissiveMap.channel),metalnessMapUv:vt&&m(g.metalnessMap.channel),roughnessMapUv:Pt&&m(g.roughnessMap.channel),anisotropyMapUv:Vt&&m(g.anisotropyMap.channel),clearcoatMapUv:Z&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:W&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:It&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(g.sheenRoughnessMap.channel),specularMapUv:gt&&m(g.specularMap.channel),specularColorMapUv:Ct&&m(g.specularColorMap.channel),specularIntensityMapUv:Gt&&m(g.specularIntensityMap.channel),transmissionMapUv:nt&&m(g.transmissionMap.channel),thicknessMapUv:mt&&m(g.thicknessMap.channel),alphaMapUv:Tt&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||Dt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(K||Tt),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:D,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:G,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&ge.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:ft&&g.emissiveMap.isVideoTexture===!0&&ge.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pe,flipSided:g.side===Ye,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:te&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&g.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function T(g){let R=[];if(g.shaderID?R.push(g.shaderID):(R.push(g.customVertexShaderID),R.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)R.push(N),R.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(y(R,g),d(R,g)),R.push(g.customProgramCacheKey),R.join()}function y(g,R){g.push(R.precision),g.push(R.outputColorSpace),g.push(R.envMapMode),g.push(R.envMapPMREM),g.push(R.envMapMaxLod),g.push(R.envMapSize),g.push(R.mapUv),g.push(R.alphaMapUv),g.push(R.lightMapUv),g.push(R.aoMapUv),g.push(R.bumpMapUv),g.push(R.normalMapUv),g.push(R.displacementMapUv),g.push(R.emissiveMapUv),g.push(R.metalnessMapUv),g.push(R.roughnessMapUv),g.push(R.anisotropyMapUv),g.push(R.clearcoatMapUv),g.push(R.clearcoatNormalMapUv),g.push(R.clearcoatRoughnessMapUv),g.push(R.diffuseRoughnessMapUv),g.push(R.iridescenceMapUv),g.push(R.iridescenceThicknessMapUv),g.push(R.sheenColorMapUv),g.push(R.sheenRoughnessMapUv),g.push(R.specularMapUv),g.push(R.specularColorMapUv),g.push(R.specularIntensityMapUv),g.push(R.transmissionMapUv),g.push(R.thicknessMapUv),g.push(R.combine),g.push(R.fogExp2),g.push(R.sizeAttenuation),g.push(R.morphTargetsCount),g.push(R.numSunLights),g.push(R.numDirLights),g.push(R.numPointLights),g.push(R.numSpotLights),g.push(R.numSpotLightMaps),g.push(R.numHemiLights),g.push(R.numRectAreaLights),g.push(R.numSunLightShadows),g.push(R.numDirLightShadows),g.push(R.numPointLightShadows),g.push(R.numSpotLightShadows),g.push(R.numSpotLightShadowsWithMaps),g.push(R.numLightProbeGrids),g.push(R.shadowMapType),g.push(R.toneMapping),g.push(R.numClippingPlanes),g.push(R.numClipIntersection),g.push(R.depthPacking)}function d(g,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function p(g){let R=u[g.type],N;if(R){let _=Li[R];N=xd.clone(_.uniforms)}else N=g.uniforms;return N}function S(g,R){let N=h.get(R);return N!==void 0?++N.usedTimes:(N=new o2(n,R,g,s),c.push(N),h.set(R,N)),N}function w(g){if(--g.usedTimes===0){let R=c.indexOf(g);c[R]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:p,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:v}}function h2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function u2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ud(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,x,T,y,d){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:m,material:x,materialVariant:o(u),groupOrder:T,renderOrder:u.renderOrder,z:y,group:d},n[t]=p):(p.id=u.id,p.object=u,p.geometry=m,p.material=x,p.materialVariant=o(u),p.groupOrder=T,p.renderOrder=u.renderOrder,p.z=y,p.group=d),t++,p}function l(u,m,x,T,y,d,p){p.reversedDepth===!0&&(y=-y);let S=a(u,m,x,T,y,d);x.transmission>0?i.push(S):x.transparent===!0?s.push(S):e.push(S)}function c(u,m,x,T,y,d){let p=a(u,m,x,T,y,d);x.transmission>0?i.unshift(p):x.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,m){e.length>1&&e.sort(u||u2),i.length>1&&i.sort(m||Fd),s.length>1&&s.sort(m||Fd)}function f(){for(let u=t,m=n.length;u<m;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function f2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ud,n.set(i,[o])):s>=r.length?(o=new Ud,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function d2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new he};break;case"SpotLight":e={position:new rt,direction:new rt,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return n[t.id]=e,e}}}function p2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m2=0;function g2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function x2(n){let t=new d2,e=p2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Se,o=new Se;function a(c){let h=0,f=0,u=0,m=0,x=0,T=0,y=0,d=0,p=0,S=0,w=0,b=0,v=0,g=0,R=0,N=0;c.sort(g2);for(let C=0,P=c.length;C<P;C++){let B=c[C],F=B.color,A=B.intensity,U=B.distance,O=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===As?O=B.shadow.map.texture:O=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=F.r*A,f+=F.g*A,u+=F.b*A;else if(B.isSunLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,q=e.get(B);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=O;let H=X.getViewportCount();for(let G=0;G<H;G++)i.sunShadowMatrix[T+G]=X.getMatrix(G),i.sunShadowCascade[T+G]=X._cascadeData[G];T+=H,x++}i.sun[m]=V,m++}else if(B.isDirectionalLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,q=e.get(B);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[y]=q,i.directionalShadowMap[y]=O,i.directionalShadowMatrix[y]=B.shadow.matrix,b++}i.directional[y]=V,y++}else if(B.isSpotLight){let V=t.get(B);V.position.setFromMatrixPosition(B.matrixWorld),V.color.copy(F).multiplyScalar(A),V.distance=U,V.coneCos=Math.cos(B.angle),V.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),V.decay=B.decay,i.spot[p]=V;let X=B.shadow;if(B.map&&(i.spotLightMap[R]=B.map,R++,X.updateMatrices(B),B.castShadow&&N++),i.spotLightMatrix[p]=X.matrix,B.castShadow){let q=e.get(B);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=O,g++}p++}else if(B.isRectAreaLight){let V=t.get(B);V.color.copy(F).multiplyScalar(A),V.halfWidth.set(B.width*.5,0,0),V.halfHeight.set(0,B.height*.5,0),i.rectArea[S]=V,S++}else if(B.isPointLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),V.distance=B.distance,V.decay=B.decay,B.castShadow){let X=B.shadow,q=e.get(B);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=O,i.pointShadowMatrix[d]=B.shadow.matrix,v++}i.point[d]=V,d++}else if(B.isHemisphereLight){let V=t.get(B);V.skyColor.copy(B.color).multiplyScalar(A),V.groundColor.copy(B.groundColor).multiplyScalar(A),i.hemi[w]=V,w++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let _=i.hash;(_.sunLength!==m||_.directionalLength!==y||_.pointLength!==d||_.spotLength!==p||_.rectAreaLength!==S||_.hemiLength!==w||_.numSunShadows!==x||_.numDirectionalShadows!==b||_.numPointShadows!==v||_.numSpotShadows!==g||_.numSpotMaps!==R)&&(i.sun.length=m,i.directional.length=y,i.spot.length=p,i.rectArea.length=S,i.point.length=d,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+R-N,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=N,_.sunLength=m,_.directionalLength=y,_.pointLength=d,_.spotLength=p,_.rectAreaLength=S,_.hemiLength=w,_.numSunShadows=x,_.numDirectionalShadows=b,_.numPointShadows=v,_.numSpotShadows=g,_.numSpotMaps=R,i.version=m2++)}function l(c,h){let f=0,u=0,m=0,x=0,T=0,y=0,d=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let w=c[p];if(w.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(d),f++}else if(w.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(w.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),x++}else if(w.isRectAreaLight){let b=i.rectArea[T];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),T++}else if(w.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),m++}else if(w.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(d),y++}}}return{setup:a,setupView:l,state:i}}function Od(n){let t=new x2(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function v2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Od(n),t.set(s,[a])):r>=o.length?(a=new Od(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`,_2=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],w2=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],kd=new Se,Yo=new rt,Iu=new rt;function b2(n,t,e){let i=new Ys,s=new de,r=new de,o=new oe,a=new lc,l=new hc,c={},h=e.maxTextureSize,f={[ws]:Ye,[Ye]:ws,[Pe]:Pe},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:y2,fragmentShader:M2}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new cn;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new De(x,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let d=this.type;this.render=function(v,g,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||v.length===0)return;this.type===k0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let N=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(qs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=d!==this.type;B&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(A=>A.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,A=v.length;F<A;F++){let U=v[F],O=U.shadow;if(O===void 0){ie("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Fr){if(U.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new An(s.x,s.y,{format:As,type:fi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new ui(s.x,s.y,Zn),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Ti,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve}else U.isPointLight?(O.map=new Qo(s.x),O.map.depthTexture=new Eo(s.x,kn)):(O.map=new An(s.x,s.y),O.map.depthTexture=new ui(s.x,s.y,kn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Ti,this.type===zo?(O.map.depthTexture.compareFunction=X?gu:mu,O.map.depthTexture.minFilter=bn,O.map.depthTexture.magFilter=bn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,R);let H=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:R.layers;for(let G=0;G<q;G++){let I=O.getCamera(G);if(U.isPointLight){let M=O.camera,E=O.matrix,z=U.distance||M.far;z!==M.far&&(M.far=z,M.updateProjectionMatrix()),Yo.setFromMatrixPosition(U.matrixWorld),M.position.copy(Yo),Iu.copy(M.position),Iu.add(_2[G]),M.up.copy(w2[G]),M.lookAt(Iu),M.updateMatrixWorld(),E.makeTranslation(-Yo.x,-Yo.y,-Yo.z),kd.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kd,M.coordinateSystem,M.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,G),n.clear();else{G===0&&(n.setRenderTarget(O.map),n.clear());let M=O.getViewport(G);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),P.viewport(o)}i=O.getFrustum(G),w(g,R,I,U,H,this.type)}O.isPointLightShadow!==!0&&this.type===Fr&&p(O,R),O.needsUpdate=!1}d=this.type,y.needsUpdate=!1,n.setRenderTarget(N,_,C)};function p(v,g){let R=t.update(T);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new An(s.x,s.y,{format:As,type:fi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,R,u,T,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,R,m,T,null)}function S(v,g,R,N){let _=null,C=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=_.uuid,B=g.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let A=F[B];A===void 0&&(A=_.clone(),F[B]=A,g.addEventListener("dispose",b)),_=A}if(_.visible=g.visible,_.wireframe=g.wireframe,N===Fr?_.side=g.shadowSide!==null?g.shadowSide:g.side:_.side=g.shadowSide!==null?g.shadowSide:f[g.side],_.alphaMap=g.alphaMap,_.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,_.map=g.map,_.clipShadows=g.clipShadows,_.clippingPlanes=g.clippingPlanes,_.clipIntersection=g.clipIntersection,_.displacementMap=g.displacementMap,_.displacementScale=g.displacementScale,_.displacementBias=g.displacementBias,_.wireframeLinewidth=g.wireframeLinewidth,_.linewidth=g.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=n.properties.get(_);P.light=R}return _}function w(v,g,R,N,_,C){if(v.visible===!1)return;if(v.layers.test(_)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===Fr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let F=t.update(v),A=v.material;if(Array.isArray(A)){let U=F.groups;for(let O=0,V=U.length;O<V;O++){let X=U[O],q=A[X.materialIndex];if(q&&q.visible){let H=S(v,q,N,C);v.onBeforeShadow(n,v,g,R,F,H,X),n.renderBufferDirect(R,null,F,H,v,X),v.onAfterShadow(n,v,g,R,F,H,X)}}}else if(A.visible){let U=S(v,A,N,C);v.onBeforeShadow(n,v,g,R,F,U,null),n.renderBufferDirect(R,null,F,U,v,null),v.onAfterShadow(n,v,g,R,F,U,null)}}let B=v.children;for(let F=0,A=B.length;F<A;F++)w(B[F],g,R,N,_,C)}function b(v){v.target.removeEventListener("dispose",b);for(let R in c){let N=c[R],_=v.target.uuid;_ in N&&(N[_].dispose(),delete N[_])}}}function A2(n,t){function e(){let nt=!1,mt=new oe,_t=null,Tt=new oe(0,0,0,0);return{setMask:function(Ft){_t!==Ft&&!nt&&(n.colorMask(Ft,Ft,Ft,Ft),_t=Ft)},setLocked:function(Ft){nt=Ft},setClear:function(Ft,Ut,te,Mt,ae){ae===!0&&(Ft*=Mt,Ut*=Mt,te*=Mt),mt.set(Ft,Ut,te,Mt),Tt.equals(mt)===!1&&(n.clearColor(Ft,Ut,te,Mt),Tt.copy(mt))},reset:function(){nt=!1,_t=null,Tt.set(-1,0,0,0)}}}function i(){let nt=!1,mt=!1,_t=null,Tt=null,Ft=null;return{setReversed:function(Ut){if(mt!==Ut){let te=t.get("EXT_clip_control");Ut?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),mt=Ut;let Mt=Ft;Ft=null,this.setClear(Mt)}},getReversed:function(){return mt},setTest:function(Ut){Ut?D(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!nt&&(n.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(mt&&(Ut=md[Ut]),Tt!==Ut){switch(Ut){case qa:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case Rr:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=Ut}},setLocked:function(Ut){nt=Ut},setClear:function(Ut){Ft!==Ut&&(Ft=Ut,mt&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){nt=!1,_t=null,Tt=null,Ft=null,mt=!1}}}function s(){let nt=!1,mt=null,_t=null,Tt=null,Ft=null,Ut=null,te=null,Mt=null,ae=null;return{setTest:function(Jt){nt||(Jt?D(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(Jt){mt!==Jt&&!nt&&(n.stencilMask(Jt),mt=Jt)},setFunc:function(Jt,Ot,qt){(_t!==Jt||Tt!==Ot||Ft!==qt)&&(n.stencilFunc(Jt,Ot,qt),_t=Jt,Tt=Ot,Ft=qt)},setOp:function(Jt,Ot,qt){(Ut!==Jt||te!==Ot||Mt!==qt)&&(n.stencilOp(Jt,Ot,qt),Ut=Jt,te=Ot,Mt=qt)},setLocked:function(Jt){nt=Jt},setClear:function(Jt){ae!==Jt&&(n.clearStencil(Jt),ae=Jt)},reset:function(){nt=!1,mt=null,_t=null,Tt=null,Ft=null,Ut=null,te=null,Mt=null,ae=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,x=[],T=null,y=!1,d=null,p=null,S=null,w=null,b=null,v=null,g=null,R=new he(0,0,0),N=0,_=!1,C=null,P=null,B=null,F=null,A=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=V>=2);let q=null,H={},G=n.getParameter(n.SCISSOR_BOX),I=n.getParameter(n.VIEWPORT),M=new oe().fromArray(G),E=new oe().fromArray(I);function z(nt,mt,_t,Tt){let Ft=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(nt,Ut),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<_t;te++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(mt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Ut}let L={};L[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(n.DEPTH_TEST),o.setFunc(Er),ot(!1),dt(Wh),D(n.CULL_FACE),st(qs);function D(nt){h[nt]!==!0&&(n.enable(nt),h[nt]=!0)}function k(nt){h[nt]!==!1&&(n.disable(nt),h[nt]=!1)}function j(nt,mt){return nt===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===mt&&u[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),u[n.DRAW_FRAMEBUFFER]=mt,u[n.READ_FRAMEBUFFER]=mt,!0):u[nt]===mt?!1:(n.bindFramebuffer(nt,mt),u[nt]=mt,!0)}function K(nt){return nt===n.FRAMEBUFFER&&(nt=n.DRAW_FRAMEBUFFER),u[nt]||null}function Y(nt,mt){let _t=x,Tt=!1;if(nt){_t=m.get(mt),_t===void 0&&(_t=[],m.set(mt,_t));let Ft=nt.textures;if(_t.length!==Ft.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,te=Ft.length;Ut<te;Ut++)_t[Ut]=n.COLOR_ATTACHMENT0+Ut;_t.length=Ft.length,Tt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(_t)}function tt(nt){return T!==nt?(n.useProgram(nt),T=nt,!0):!1}let J={[Qs]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[G0]:n.FUNC_REVERSE_SUBTRACT};J[V0]=n.MIN,J[X0]=n.MAX;let $={[Ac]:n.ZERO,[Sc]:n.ONE,[W0]:n.SRC_COLOR,[jh]:n.SRC_ALPHA,[j0]:n.SRC_ALPHA_SATURATE,[q0]:n.DST_COLOR,[Tc]:n.DST_ALPHA,[Y0]:n.ONE_MINUS_SRC_COLOR,[Jh]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[Ec]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[K0]:n.ONE_MINUS_CONSTANT_COLOR,[Z0]:n.CONSTANT_ALPHA,[$0]:n.ONE_MINUS_CONSTANT_ALPHA};function st(nt,mt,_t,Tt,Ft,Ut,te,Mt,ae,Jt){if(nt===qs){y===!0&&(k(n.BLEND),y=!1);return}if(y===!1&&(D(n.BLEND),y=!0),nt!==bc){if(nt!==d||Jt!==_){if((p!==Qs||b!==Qs)&&(n.blendEquation(n.FUNC_ADD),p=Qs,b=Qs),Jt)switch(nt){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",nt);break}S=null,w=null,v=null,g=null,R.set(0,0,0),N=0,d=nt,_=Jt}return}Ft=Ft||mt,Ut=Ut||_t,te=te||Tt,(mt!==p||Ft!==b)&&(n.blendEquationSeparate(J[mt],J[Ft]),p=mt,b=Ft),(_t!==S||Tt!==w||Ut!==v||te!==g)&&(n.blendFuncSeparate($[_t],$[Tt],$[Ut],$[te]),S=_t,w=Tt,v=Ut,g=te),(Mt.equals(R)===!1||ae!==N)&&(n.blendColor(Mt.r,Mt.g,Mt.b,ae),R.copy(Mt),N=ae),d=nt,_=!1}function ct(nt,mt){nt.side===Pe?k(n.CULL_FACE):D(n.CULL_FACE);let _t=nt.side===Ye;mt&&(_t=!_t),ot(_t),nt.blending===Ur&&nt.transparent===!1?st(qs):st(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let Tt=nt.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),vt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(nt){C!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),C=nt)}function dt(nt){nt!==U0?(D(n.CULL_FACE),nt!==P&&(nt===Wh?n.cullFace(n.BACK):nt===O0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),P=nt}function ft(nt){nt!==B&&(O&&n.lineWidth(nt),B=nt)}function vt(nt,mt,_t){nt?(D(n.POLYGON_OFFSET_FILL),(F!==mt||A!==_t)&&(F=mt,A=_t,o.getReversed()&&(mt=-mt,_t=-_t),n.polygonOffset(mt,_t))):k(n.POLYGON_OFFSET_FILL)}function Pt(nt){nt?D(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function Dt(nt){nt===void 0&&(nt=n.TEXTURE0+U-1),q!==nt&&(n.activeTexture(nt),q=nt)}function et(nt,mt,_t){_t===void 0&&(q===null?_t=n.TEXTURE0+U-1:_t=q);let Tt=H[_t];Tt===void 0&&(Tt={type:void 0,texture:void 0},H[_t]=Tt),(Tt.type!==nt||Tt.texture!==mt)&&(q!==_t&&(n.activeTexture(_t),q=_t),n.bindTexture(nt,mt||L[nt]),Tt.type=nt,Tt.texture=mt)}function St(){let nt=H[q];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function Xt(){try{n.compressedTexImage3D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function yt(){try{n.texSubImage2D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function pe(){try{n.texSubImage3D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function Z(){try{n.texStorage2D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function W(){try{n.texStorage3D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function at(){try{n.texImage2D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function wt(){try{n.texImage3D(...arguments)}catch(nt){ee("WebGLState:",nt)}}function xt(nt){return f[nt]!==void 0?f[nt]:n.getParameter(nt)}function Lt(nt,mt){f[nt]!==mt&&(n.pixelStorei(nt,mt),f[nt]=mt)}function It(nt){M.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function pt(nt){E.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),E.copy(nt))}function gt(nt,mt){let _t=c.get(mt);_t===void 0&&(_t=new WeakMap,c.set(mt,_t));let Tt=_t.get(nt);Tt===void 0&&(Tt=n.getUniformBlockIndex(mt,nt.name),n.uniformBlockBinding(mt,Tt,Tt),_t.set(nt,Tt))}function Ct(nt,mt,_t){let Ft=c.get(mt).get(nt);l[Ft]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ft,_t),l[Ft]=_t)}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,H={},u={},l={},m=new WeakMap,x=[],T=null,y=!1,d=null,p=null,S=null,w=null,b=null,v=null,g=null,R=new he(0,0,0),N=0,_=!1,C=null,P=null,B=null,F=null,A=null,M.set(0,0,n.canvas.width,n.canvas.height),E.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:k,bindFramebuffer:j,getBoundFramebuffer:K,drawBuffers:Y,useProgram:tt,setBlending:st,setMaterial:ct,setFlipSided:ot,setCullFace:dt,setLineWidth:ft,setPolygonOffset:vt,setScissorTest:Pt,activeTexture:Dt,bindTexture:et,unbindTexture:St,compressedTexImage2D:Et,compressedTexImage3D:Xt,texImage2D:at,texImage3D:wt,pixelStorei:Lt,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:Z,texStorage3D:W,texSubImage2D:yt,texSubImage3D:pe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Vt,scissor:It,viewport:pt,reset:Gt}}function S2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,T=new FinalizationRegistry(Z=>x.delete(Z)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(Z,W){return y?new OffscreenCanvas(Z,W):yo("canvas")}function p(Z,W,at){let wt=1,xt=Vt(Z);if((xt.width>at||xt.height>at)&&(wt=at/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Lt=Math.floor(wt*xt.width),It=Math.floor(wt*xt.height);u===void 0&&(u=d(Lt,It));let pt=W?d(Lt,It):u;return pt.width=Lt,pt.height=It,pt.getContext("2d").drawImage(Z,0,0,Lt,It),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Lt+"x"+It+")."),pt}else return"data"in Z&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),Z;return Z}function S(Z){return Z.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function w(Z){n.generateMipmap(Z)}function b(Z){return Z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?n.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(Z,W,at,wt,xt,Lt=!1){if(Z!==null){if(n[Z]!==void 0)return n[Z];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let It;wt&&(It=t.get("EXT_texture_norm16"),It||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=W;if(W===n.RED&&(at===n.FLOAT&&(pt=n.R32F),at===n.HALF_FLOAT&&(pt=n.R16F),at===n.UNSIGNED_BYTE&&(pt=n.R8),at===n.UNSIGNED_SHORT&&It&&(pt=It.R16_EXT),at===n.SHORT&&It&&(pt=It.R16_SNORM_EXT)),W===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.R8UI),at===n.UNSIGNED_SHORT&&(pt=n.R16UI),at===n.UNSIGNED_INT&&(pt=n.R32UI),at===n.BYTE&&(pt=n.R8I),at===n.SHORT&&(pt=n.R16I),at===n.INT&&(pt=n.R32I)),W===n.RG&&(at===n.FLOAT&&(pt=n.RG32F),at===n.HALF_FLOAT&&(pt=n.RG16F),at===n.UNSIGNED_BYTE&&(pt=n.RG8),at===n.UNSIGNED_SHORT&&It&&(pt=It.RG16_EXT),at===n.SHORT&&It&&(pt=It.RG16_SNORM_EXT)),W===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RG8UI),at===n.UNSIGNED_SHORT&&(pt=n.RG16UI),at===n.UNSIGNED_INT&&(pt=n.RG32UI),at===n.BYTE&&(pt=n.RG8I),at===n.SHORT&&(pt=n.RG16I),at===n.INT&&(pt=n.RG32I)),W===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),at===n.UNSIGNED_INT&&(pt=n.RGB32UI),at===n.BYTE&&(pt=n.RGB8I),at===n.SHORT&&(pt=n.RGB16I),at===n.INT&&(pt=n.RGB32I)),W===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),at===n.UNSIGNED_INT&&(pt=n.RGBA32UI),at===n.BYTE&&(pt=n.RGBA8I),at===n.SHORT&&(pt=n.RGBA16I),at===n.INT&&(pt=n.RGBA32I)),W===n.RGB&&(at===n.UNSIGNED_SHORT&&It&&(pt=It.RGB16_EXT),at===n.SHORT&&It&&(pt=It.RGB16_SNORM_EXT),at===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),W===n.RGBA){let gt=Lt?xo:ge.getTransfer(xt);at===n.FLOAT&&(pt=n.RGBA32F),at===n.HALF_FLOAT&&(pt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(pt=gt===Ee?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT&&It&&(pt=It.RGBA16_EXT),at===n.SHORT&&It&&(pt=It.RGBA16_SNORM_EXT),at===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function g(Z,W){let at;return Z?W===null||W===kn||W===js?at=n.DEPTH24_STENCIL8:W===Zn?at=n.DEPTH32F_STENCIL8:W===Or&&(at=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):W===null||W===kn||W===js?at=n.DEPTH_COMPONENT24:W===Zn?at=n.DEPTH_COMPONENT32F:W===Or&&(at=n.DEPTH_COMPONENT16),at}function R(Z,W){return S(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Ve&&Z.minFilter!==bn?Math.log2(Math.max(W.width,W.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?W.mipmaps.length:1}function N(Z){let W=new WeakRef(Z);i.get(Z).__ref=W,x.add(W),T.register(Z,W,W)}function _(Z){let W=i.get(Z).__ref;W!==void 0&&(x.delete(W),T.unregister(W))}function C(Z){B(Z.target)}function P(Z){F(Z.target)}function B(Z){Z.removeEventListener("dispose",C),_(Z),U(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&f.delete(Z)}function F(Z){Z.removeEventListener("dispose",P),_(Z),V(Z)}function A(){for(let Z of x){let W=Z.deref();W!==void 0&&(W.isRenderTarget===!0?F(W):B(W))}x.clear(),f.clear()}function U(Z){let W=i.get(Z);if(W.__webglInit===void 0)return;let at=Z.source,wt=m.get(at);if(wt){let xt=wt[W.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&O(Z),Object.keys(wt).length===0&&m.delete(at)}i.remove(Z)}function O(Z){let W=i.get(Z);n.deleteTexture(W.__webglTexture);let at=Z.source,wt=m.get(at);delete wt[W.__cacheKey],o.memory.textures--}function V(Z){let W=i.get(Z);W.__depthDisposeCallback&&W.__depthDisposeCallback();let at=Z.depthTexture;if(at&&at.renderTarget===Z&&B(at),Z.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(W.__webglFramebuffer[xt]))for(let Lt=0;Lt<W.__webglFramebuffer[xt].length;Lt++)n.deleteFramebuffer(W.__webglFramebuffer[xt][Lt]);else n.deleteFramebuffer(W.__webglFramebuffer[xt]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[xt])}else{if(Array.isArray(W.__webglFramebuffer))for(let xt=0;xt<W.__webglFramebuffer.length;xt++)n.deleteFramebuffer(W.__webglFramebuffer[xt]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let xt=0;xt<W.__webglColorRenderbuffer.length;xt++)W.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[xt]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}let wt=Z.textures;for(let xt=0,Lt=wt.length;xt<Lt;xt++){let It=i.get(wt[xt]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(wt[xt])}i.remove(Z)}let X=0;function q(){X=0}function H(){return X}function G(Z){X=Z}function I(){let Z=X;return Z>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,Z}function M(Z){let W=[];return W.push(Z.wrapS),W.push(Z.wrapT),W.push(Z.wrapR||0),W.push(Z.magFilter),W.push(Z.minFilter),W.push(Z.anisotropy),W.push(Z.internalFormat),W.push(Z.format),W.push(Z.type),W.push(Z.generateMipmaps),W.push(Z.mipmapsAutoUpdate),W.push(Z.premultiplyAlpha),W.push(Z.flipY),W.push(Z.unpackAlignment),W.push(Z.colorSpace),W.join()}function E(Z,W){let at=i.get(Z);if(Z.isVideoTexture&&pe(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&at.__version!==Z.version){let wt=Z.image;if(wt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{st(at,Z,W);return}}else Z.isExternalTexture&&(at.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+W)}function z(Z,W){let at=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&at.__version!==Z.version){st(at,Z,W);return}else Z.isExternalTexture&&(at.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+W)}function L(Z,W){let at=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&at.__version!==Z.version){st(at,Z,W);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+W)}function D(Z,W){let at=i.get(Z);if(Z.version>0&&at.__version!==Z.version){ct(at,Z,W);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+W)}let k={[$a]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},j={[Ve]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[ou]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[nd]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},K={[od]:n.NEVER,[xu]:n.ALWAYS,[ad]:n.LESS,[mu]:n.LEQUAL,[cd]:n.EQUAL,[gu]:n.GEQUAL,[ld]:n.GREATER,[hd]:n.NOTEQUAL};function Y(Z,W){let at=W.magFilter,wt=W.minFilter;if(W.type===Zn&&W.format!==Ti&&W.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((at!==Ve||wt!==Ve&&wt!==Rc)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=Ve,wt=wt!==Ve&&wt!==bn&&W.mipmaps.length>0?Rc:Ve),n.texParameteri(Z,n.TEXTURE_WRAP_S,k[W.wrapS]),n.texParameteri(Z,n.TEXTURE_WRAP_T,k[W.wrapT]),(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Z,n.TEXTURE_WRAP_R,k[W.wrapR]),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,j[at]),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,j[wt]),W.compareFunction&&(n.texParameteri(Z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Z,n.TEXTURE_COMPARE_FUNC,K[W.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(W.magFilter===Ve||W.minFilter!==ou&&W.minFilter!==qi||W.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(W.anisotropy>1||i.get(W).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Z,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(W.anisotropy,s.getMaxAnisotropy())),i.get(W).__currentAnisotropy=W.anisotropy}}}function tt(Z,W){let at=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,W.addEventListener("dispose",C),N(W));let wt=W.source,xt=m.get(wt);xt===void 0&&(xt={},m.set(wt,xt));let Lt=M(W);if(Lt!==Z.__cacheKey){xt[Lt]===void 0&&(xt[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,at=!0),xt[Lt].usedTimes++;let It=xt[Z.__cacheKey];It!==void 0&&(xt[Z.__cacheKey].usedTimes--,It.usedTimes===0&&O(W)),Z.__cacheKey=Lt,Z.__webglTexture=xt[Lt].texture}return at}function J(Z,W,at){return Math.floor(Math.floor(Z/at)/W)}function $(Z,W,at,wt){let Lt=Z.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,W.width,W.height,at,wt,W.data);else{Lt.sort((Gt,nt)=>Gt.start-nt.start);let It=0;for(let Gt=1;Gt<Lt.length;Gt++){let nt=Lt[It],mt=Lt[Gt],_t=nt.start+nt.count,Tt=J(mt.start,W.width,4),Ft=J(nt.start,W.width,4);mt.start<=_t+1&&Tt===Ft&&J(mt.start+mt.count-1,W.width,4)===Tt?nt.count=Math.max(nt.count,mt.start+mt.count-nt.start):(++It,Lt[It]=mt)}Lt.length=It+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,W.width);for(let Gt=0,nt=Lt.length;Gt<nt;Gt++){let mt=Lt[Gt],_t=Math.floor(mt.start/4),Tt=Math.ceil(mt.count/4),Ft=_t%W.width,Ut=Math.floor(_t/W.width),te=Tt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,Ft,Ut,te,Mt,at,wt,W.data)}Z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function st(Z,W,at){let wt=n.TEXTURE_2D;(W.isDataArrayTexture||W.isCompressedArrayTexture)&&(wt=n.TEXTURE_2D_ARRAY),W.isData3DTexture&&(wt=n.TEXTURE_3D);let xt=tt(Z,W),Lt=W.source;e.bindTexture(wt,Z.__webglTexture,n.TEXTURE0+at);let It=i.get(Lt);if(Lt.version!==It.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+at),(typeof ImageBitmap<"u"&&W.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),ae=W.colorSpace===pi?null:ge.getPrimaries(W.colorSpace),Jt=W.colorSpace===pi||Mt===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,W.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,W.unpackAlignment);let gt=p(W.image,!1,s.maxTextureSize);gt=Yt(W,gt);let Ct=r.convert(W.format,W.colorSpace),Gt=r.convert(W.type),nt=v(W.internalFormat,Ct,Gt,W.normalized,W.colorSpace,W.isVideoTexture);Y(wt,W);let mt,_t=W.mipmaps,Tt=W.isVideoTexture!==!0,Ft=It.__version===void 0||xt===!0,Ut=Lt.dataReady,te=R(W,gt);if(W.isDepthTexture)nt=g(W.format===Pi,W.type),Ft&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,Gt,null));else if(W.isDataTexture)if(_t.length>0){Tt&&Ft&&e.texStorage2D(n.TEXTURE_2D,te,nt,_t[0].width,_t[0].height);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],Tt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,Gt,mt.data):e.texImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,Gt,mt.data);W.generateMipmaps=!1}else Tt?(Ft&&e.texStorage2D(n.TEXTURE_2D,te,nt,gt.width,gt.height),Ut&&$(W,gt,Ct,Gt)):e.texImage2D(n.TEXTURE_2D,0,nt,gt.width,gt.height,0,Ct,Gt,gt.data);else if(W.isCompressedTexture)if(W.isCompressedArrayTexture){Tt&&Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,nt,_t[0].width,_t[0].height,gt.depth);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)if(mt=_t[Mt],W.format!==di)if(Ct!==null)if(Tt){if(Ut)if(W.layerUpdates.size>0){let Jt=Au(mt.width,mt.height,W.format,W.type);for(let Ot of W.layerUpdates){let qt=mt.data.subarray(Ot*Jt/mt.data.BYTES_PER_ELEMENT,(Ot+1)*Jt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ot,mt.width,mt.height,1,Ct,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,mt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,gt.depth,Ct,Gt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,nt,mt.width,mt.height,gt.depth,0,Ct,Gt,mt.data);W.layerUpdates.size>0&&W.clearLayerUpdates()}else{Tt&&Ft&&e.texStorage2D(n.TEXTURE_2D,te,nt,_t[0].width,_t[0].height);for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],W.format!==di?Ct!==null?Tt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,mt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,mt.width,mt.height,Ct,Gt,mt.data):e.texImage2D(n.TEXTURE_2D,Mt,nt,mt.width,mt.height,0,Ct,Gt,mt.data)}else if(W.isDataArrayTexture)if(Tt){if(Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,nt,gt.width,gt.height,gt.depth),Ut)if(W.layerUpdates.size>0){let Mt=Au(gt.width,gt.height,W.format,W.type);for(let ae of W.layerUpdates){let Jt=gt.data.subarray(ae*Mt/gt.data.BYTES_PER_ELEMENT,(ae+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,gt.width,gt.height,1,Ct,Gt,Jt)}W.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Gt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,Ct,Gt,gt.data);else if(W.isData3DTexture)Tt?(Ft&&e.texStorage3D(n.TEXTURE_3D,te,nt,gt.width,gt.height,gt.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Gt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,Ct,Gt,gt.data);else if(W.isFramebufferTexture){if(Ft)if(Tt)e.texStorage2D(n.TEXTURE_2D,te,nt,gt.width,gt.height);else{let Mt=gt.width,ae=gt.height;for(let Jt=0;Jt<te;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,nt,Mt,ae,0,Ct,Gt,null),Mt>>=1,ae>>=1}}else if(W.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Mt=n.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(W),Mt.onpaint=qt=>{let ve=qt.changedElements;for(let Tn of f)ve.includes(Tn.image)&&(Tn.needsUpdate=!0)},Mt.requestPaint();return}let ae;try{ae=Mt.getElementImageDefaultSize(gt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;Mt.requestPaint();return}let Jt=Math.ceil(ae.width),Ot=Math.ceil(ae.height);if(Jt===0||Ot===0)return;(Ft||Z.__width!==Jt||Z.__height!==Ot)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Jt,Ot,0,n.RGBA,n.UNSIGNED_BYTE,null),Z.__width=Jt,Z.__height=Ot),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:Jt,height:Ot}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Tt&&Ft){let Mt=Vt(_t[0]);e.texStorage2D(n.TEXTURE_2D,te,nt,Mt.width,Mt.height)}for(let Mt=0,ae=_t.length;Mt<ae;Mt++)mt=_t[Mt],Tt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ct,Gt,mt):e.texImage2D(n.TEXTURE_2D,Mt,nt,Ct,Gt,mt);W.generateMipmaps=!1}else if(Tt){if(Ft){let Mt=Vt(gt);e.texStorage2D(n.TEXTURE_2D,te,nt,Mt.width,Mt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Gt,gt)}else e.texImage2D(n.TEXTURE_2D,0,nt,Ct,Gt,gt);S(W)&&W.mipmapsAutoUpdate===!0&&w(wt),It.__version=Lt.version,W.onUpdate&&W.onUpdate(W)}Z.__version=W.version}function ct(Z,W,at){if(W.image.length!==6)return;let wt=tt(Z,W),xt=W.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+at);let Lt=i.get(xt);if(xt.version!==Lt.__version||wt===!0){e.activeTexture(n.TEXTURE0+at);let It=ge.getPrimaries(ge.workingColorSpace),pt=W.colorSpace===pi?null:ge.getPrimaries(W.colorSpace),gt=W.colorSpace===pi||It===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,W.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,W.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=W.isCompressedTexture||W.image[0].isCompressedTexture,Gt=W.image[0]&&W.image[0].isDataTexture,nt=[];for(let Ot=0;Ot<6;Ot++)!Ct&&!Gt?nt[Ot]=p(W.image[Ot],!0,s.maxCubemapSize):nt[Ot]=Gt?W.image[Ot].image:W.image[Ot],nt[Ot]=Yt(W,nt[Ot]);let mt=nt[0],_t=r.convert(W.format,W.colorSpace),Tt=r.convert(W.type),Ft=v(W.internalFormat,_t,Tt,W.normalized,W.colorSpace),Ut=W.isVideoTexture!==!0,te=Lt.__version===void 0||wt===!0,Mt=xt.dataReady,ae=R(W,mt);Y(n.TEXTURE_CUBE_MAP,W);let Jt;if(W.isDepthTexture){if(Ft=g(W.format===Pi,W.type),te)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ft,mt.width,mt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,mt.width,mt.height,0,_t,Tt,null)}else if(Ct){Ut&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ft,mt.width,mt.height);for(let Ot=0;Ot<6;Ot++){Jt=nt[Ot].mipmaps;for(let qt=0;qt<Jt.length;qt++){let ve=Jt[qt];W.format!==di?_t!==null?Ut?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt,0,0,ve.width,ve.height,_t,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt,Ft,ve.width,ve.height,0,ve.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt,0,0,ve.width,ve.height,_t,Tt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt,Ft,ve.width,ve.height,0,_t,Tt,ve.data)}}}else{if(Jt=W.mipmaps,Ut&&te){Jt.length>0&&ae++;let Ot=Vt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ft,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Gt){Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,nt[Ot].width,nt[Ot].height,_t,Tt,nt[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,nt[Ot].width,nt[Ot].height,0,_t,Tt,nt[Ot].data);for(let qt=0;qt<Jt.length;qt++){let Tn=Jt[qt].image[Ot].image;Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt+1,0,0,Tn.width,Tn.height,_t,Tt,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt+1,Ft,Tn.width,Tn.height,0,_t,Tt,Tn.data)}}else{Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,_t,Tt,nt[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,_t,Tt,nt[Ot]);for(let qt=0;qt<Jt.length;qt++){let ve=Jt[qt];Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt+1,0,0,_t,Tt,ve.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qt+1,Ft,_t,Tt,ve.image[Ot])}}}S(W)&&W.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Lt.__version=xt.version,W.onUpdate&&W.onUpdate(W)}Z.__version=W.version}function ot(Z,W,at,wt,xt,Lt){let It=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),gt=v(at.internalFormat,It,pt,at.normalized,at.colorSpace),Ct=i.get(W),Gt=i.get(at);if(Gt.__renderTarget=W,!Ct.__hasExternalTextures){let nt=Math.max(1,W.width>>Lt),mt=Math.max(1,W.height>>Lt);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Lt,gt,nt,mt,W.depth,0,It,pt,null):e.texImage2D(xt,Lt,gt,nt,mt,0,It,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,Z),yt(W)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,xt,Gt.__webglTexture,0,Xt(W)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,wt,xt,Gt.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(Z,W,at){if(n.bindRenderbuffer(n.RENDERBUFFER,Z),W.depthBuffer){let wt=W.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Lt=g(W.stencilBuffer,xt),It=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(W)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(W),Lt,W.width,W.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(W),Lt,W.width,W.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,Z)}else{let wt=W.textures;for(let xt=0;xt<wt.length;xt++){let Lt=wt[xt],It=r.convert(Lt.format,Lt.colorSpace),pt=r.convert(Lt.type),gt=v(Lt.internalFormat,It,pt,Lt.normalized,Lt.colorSpace);yt(W)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(W),gt,W.width,W.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(W),gt,W.width,W.height):n.renderbufferStorage(n.RENDERBUFFER,gt,W.width,W.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(Z,W,at){let wt=W.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,Z),!(W.depthTexture&&W.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(W.depthTexture);xt.__renderTarget=W;let Lt=wt?W.depthTexture.image[0]:W.depthTexture.image;(!xt.__webglTexture||Lt.width!==W.width||Lt.height!==W.height)&&(Lt.width=W.width,Lt.height=W.height,W.depthTexture.needsUpdate=!0),wt?D(W.depthTexture,0):E(W.depthTexture,0);let It=xt.__webglTexture,pt=Xt(W),gt=wt?n.TEXTURE_CUBE_MAP_POSITIVE_X+at:n.TEXTURE_2D,Ct=W.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(W.depthTexture.format===Ti)yt(W)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,gt,It,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,gt,It,0);else if(W.depthTexture.format===Pi)yt(W)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,gt,It,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,gt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(Z){let W=i.get(Z),at=Z.isWebGLCubeRenderTarget===!0;if(W.__boundDepthTexture!==Z.depthTexture){let wt=Z.depthTexture;if(W.__depthDisposeCallback&&W.__depthDisposeCallback(),wt){let xt=()=>{delete W.__boundDepthTexture,delete W.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),W.__depthDisposeCallback=xt}W.__boundDepthTexture=wt}if(Z.depthTexture&&!W.__autoAllocateDepthBuffer)if(at)for(let wt=0;wt<6;wt++)ft(W.__webglFramebuffer[wt],Z,wt);else Z.texture.mipmaps.length>0?ft(W.__webglFramebuffer[0],Z,0):ft(W.__webglFramebuffer,Z,0);else if(at){W.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer[wt]),W.__webglDepthbuffer[wt]===void 0)W.__webglDepthbuffer[wt]=n.createRenderbuffer(),dt(W.__webglDepthbuffer[wt],Z,!1);else{let xt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=W.__webglDepthbuffer[wt];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Lt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),W.__webglDepthbuffer===void 0)W.__webglDepthbuffer=n.createRenderbuffer(),dt(W.__webglDepthbuffer,Z,!1);else{let xt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=W.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(Z,W,at){let wt=i.get(Z);W!==void 0&&ot(wt.__webglFramebuffer,Z,Z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&vt(Z)}function Dt(Z){let W=Z.texture,at=i.get(Z),wt=i.get(W);Z.addEventListener("dispose",P),N(Z);let xt=Z.textures,Lt=Z.isWebGLCubeRenderTarget===!0,It=xt.length>1;if(It||(wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture()),wt.__version=W.version,o.memory.textures++),Lt){at.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(W.mipmaps.length>0){at.__webglFramebuffer[pt]=[];for(let gt=0;gt<W.mipmaps.length;gt++)at.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else at.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(W.mipmaps.length>0){at.__webglFramebuffer=[];for(let pt=0;pt<W.mipmaps.length;pt++)at.__webglFramebuffer[pt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(It)for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=i.get(xt[pt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(Z.samples>0&&yt(Z)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let gt=xt[pt];at.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[pt]);let Ct=r.convert(gt.format,gt.colorSpace),Gt=r.convert(gt.type),nt=v(gt.internalFormat,Ct,Gt,gt.normalized,gt.colorSpace,Z.isXRRenderTarget===!0),mt=Xt(Z);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,nt,Z.width,Z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,at.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),Z.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(at.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,wt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,W);for(let pt=0;pt<6;pt++)if(W.mipmaps.length>0)for(let gt=0;gt<W.mipmaps.length;gt++)ot(at.__webglFramebuffer[pt][gt],Z,W,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else ot(at.__webglFramebuffer[pt],Z,W,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);S(W)?w(n.TEXTURE_CUBE_MAP):W.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,W.mipmaps.length-1),e.unbindTexture()}else if(It){for(let pt=0,gt=xt.length;pt<gt;pt++){let Ct=xt[pt],Gt=i.get(Ct),nt=n.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(nt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,Gt.__webglTexture),Y(nt,Ct),ot(at.__webglFramebuffer,Z,Ct,n.COLOR_ATTACHMENT0+pt,nt,0),S(Ct)&&w(nt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(pt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,wt.__webglTexture),Y(pt,W),W.mipmaps.length>0)for(let gt=0;gt<W.mipmaps.length;gt++)ot(at.__webglFramebuffer[gt],Z,W,n.COLOR_ATTACHMENT0,pt,gt);else ot(at.__webglFramebuffer,Z,W,n.COLOR_ATTACHMENT0,pt,0);S(W)?w(pt):W.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,W.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&vt(Z)}function et(Z){let W=Z.textures;for(let at=0,wt=W.length;at<wt;at++){let xt=W[at];if(S(xt)&&xt.mipmapsAutoUpdate===!0){let Lt=b(Z),It=i.get(xt).__webglTexture;e.bindTexture(Lt,It),w(Lt),e.unbindTexture()}}}let St=[];function Et(Z){if(Z.samples>0){if(yt(Z)===!1){let W=Z.textures,at=Z.width,wt=Z.height,xt=n.COLOR_BUFFER_BIT,Lt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(Z),pt=W.length>1;if(pt)for(let Ct=0;Ct<W.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<W.length;Ct++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Gt=i.get(W[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,at,wt,0,0,at,wt,xt,n.NEAREST),l===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+Ct),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&St.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ct=0;Ct<W.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Gt=i.get(W[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let W=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[W])}}}function Xt(Z){return Math.min(s.maxSamples,Z.samples)}function yt(Z){let W=i.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&W.__useRenderToTexture!==!1}function pe(Z){let W=o.render.frame;h.get(Z)!==W&&(h.set(Z,W),Z.update())}function Yt(Z,W){let at=Z.colorSpace,wt=Z.format,xt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||at!==ms&&at!==pi&&(ge.getTransfer(at)===Ee?(wt!==di||xt!==On)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",at)),W}function Vt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=q,this.getTextureUnits=H,this.setTextureUnits=G,this.setTexture2D=E,this.setTexture2DArray=z,this.setTexture3D=L,this.setTextureCube=D,this.rebindTextures=Pt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=yt,this.dispose=A}function T2(n,t){function e(i,s=pi){let r,o=ge.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===cu)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===fu)return n.RGB;if(i===di)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===du)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===As)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Bc)return n.RGBA_INTEGER;if(i===Uo||i===Oo||i===ko||i===Ho)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Nc||i===Fc||i===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===kc||i===Hc||i===Gc||i===Vc||i===Go||i===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===kc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gc)return r.COMPRESSED_R11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return r.COMPRESSED_RG11_EAC;if(i===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wc||i===Yc||i===qc||i===Qc||i===jc||i===Jc||i===Kc||i===Zc||i===$c||i===tl||i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===ol||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===ll||i===Vo||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R2=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:E2,fragmentShader:R2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Po(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null,T=typeof XRWebGLBinding<"u",y=new Ou,d={},p=e.getContextAttributes(),S=null,w=null,b=[],v=[],g=new de,R=null,N=null,_=new wn;_.viewport=new oe;let C=new wn;C.viewport=new oe;let P=[_,C],B=new _c,F=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let E=b[M];return E===void 0&&(E=new Ir,b[M]=E),E.getTargetRaySpace()},this.getControllerGrip=function(M){let E=b[M];return E===void 0&&(E=new Ir,b[M]=E),E.getGripSpace()},this.getHand=function(M){let E=b[M];return E===void 0&&(E=new Ir,b[M]=E),E.getHandSpace()};function U(M){let E=v.indexOf(M.inputSource);if(E===-1)return;let z=b[E];z!==void 0&&(z.update(M.inputSource,M.frame,c||o),z.dispatchEvent({type:M.type,data:M.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let M=0;M<b.length;M++){let E=v[M];E!==null&&(v[M]=null,b[M].disconnect(E))}F=null,A=null,y.reset();for(let M in d)delete d[M];if(t.setRenderTarget(S),m=null,u=null,f=null,s=null,w=null,I.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(g.width,g.height,!1),N!==null){let M=N.camera;M.fov=N.fov,M.zoom=N.zoom,M.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,L=null,D=null;p.depth&&(D=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=p.stencil?Pi:Ti,L=p.stencil?js:kn);let k={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(k),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new An(u.textureWidth,u.textureHeight,{format:di,type:On,depthTexture:new ui(u.textureWidth,u.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new An(m.framebufferWidth,m.framebufferHeight,{format:di,type:On,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),I.setContext(s),I.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(M){for(let E=0;E<M.removed.length;E++){let z=M.removed[E],L=v.indexOf(z);L>=0&&(v[L]=null,b[L].disconnect(z))}for(let E=0;E<M.added.length;E++){let z=M.added[E],L=v.indexOf(z);if(L===-1){for(let k=0;k<b.length;k++)if(k>=v.length){v.push(z),L=k;break}else if(v[k]===null){v[k]=z,L=k;break}if(L===-1)break}let D=b[L];D&&D.connect(z)}}function X(M,E){E===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(E.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let E=M.near,z=M.far;y.texture!==null&&(y.depthNear>0&&(E=y.depthNear),y.depthFar>0&&(z=y.depthFar)),B.near=C.near=_.near=E,B.far=C.far=_.far=z,(F!==B.near||A!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),F=B.near,A=B.far),B.layers.mask=M.layers.mask|6,_.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let L=M.parent,D=B.cameras;X(B,L);for(let k=0;k<D.length;k++)X(D[k],L);B.projectionMatrix.copy(_.projectionMatrix),B.projectionMatrixInverse.copy(_.projectionMatrixInverse),N===null&&M.isPerspectiveCamera&&(N={camera:M,fov:M.fov,zoom:M.zoom}),q(M,B,L)};function q(M,E,z){z===null?M.matrix.copy(E.matrixWorld):(M.matrix.copy(z.matrixWorld),M.matrix.invert(),M.matrix.multiply(E.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(E.projectionMatrix),M.projectionMatrixInverse.copy(E.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=nc*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(M){l=M,u!==null&&(u.fixedFoveation=M),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=M)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)},this.getCameraTexture=function(M){return d[M]};let H=null;function G(M,E){if(h=E.getViewerPose(c||o),x=E,h!==null){let z=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let L=!1;z.length!==B.cameras.length&&(B.cameras.length=0,L=!0);for(let K=0;K<z.length;K++){let Y=z[K],tt=null;if(m!==null)tt=m.getViewport(Y);else{let $=f.getViewSubImage(u,Y);tt=$.viewport,K===0&&(t.setRenderTargetTextures(w,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(w))}let J=P[K];J===void 0&&(J=new wn,J.layers.enable(K),J.viewport=new oe,P[K]=J),J.matrix.fromArray(Y.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Y.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),K===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),L===!0&&B.cameras.push(J)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){f=i.getBinding();let K=f.getDepthInformation(z[0]);K&&K.isValid&&K.texture&&y.init(K,s.renderState)}if(D&&D.includes("camera-access")&&T){t.state.unbindTexture(),f=i.getBinding();for(let K=0;K<z.length;K++){let Y=z[K].camera;if(Y){let tt=d[Y];tt||(tt=new Ro,d[Y]=tt);let J=f.getCameraImage(Y);tt.sourceTexture=J}}}}for(let z=0;z<b.length;z++){let L=v[z],D=b[z];L!==null&&D!==void 0&&D.update(L,E,c||o)}H&&H(M,E),E.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:E}),x=null}let I=new Hd;I.setAnimationLoop(G),this.setAnimationLoop=function(M){H=M},this.dispose=function(){}}},C2=new Se,Kd=new re;Kd.set(-1,0,0,0,1,0,0,0,1);function P2(n,t){function e(y,d){y.matrixAutoUpdate===!0&&y.updateMatrix(),d.value.copy(y.matrix)}function i(y,d){d.color.getRGB(y.fogColor.value,_u(n)),d.isFog?(y.fogNear.value=d.near,y.fogFar.value=d.far):d.isFogExp2&&(y.fogDensity.value=d.density)}function s(y,d,p,S,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(y,d):d.isMeshLambertMaterial?(r(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(y,d),f(y,d)):d.isMeshPhongMaterial?(r(y,d),h(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(y,d),u(y,d),d.isMeshPhysicalMaterial&&m(y,d,w)):d.isMeshMatcapMaterial?(r(y,d),x(y,d)):d.isMeshDepthMaterial?r(y,d):d.isMeshDistanceMaterial?(r(y,d),T(y,d)):d.isMeshNormalMaterial?r(y,d):d.isLineBasicMaterial?(o(y,d),d.isLineDashedMaterial&&a(y,d)):d.isPointsMaterial?l(y,d,p,S):d.isSpriteMaterial?c(y,d):d.isShadowMaterial?(y.color.value.copy(d.color),y.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(y,d){y.opacity.value=d.opacity,d.color&&y.diffuse.value.copy(d.color),d.emissive&&y.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.bumpMap&&(y.bumpMap.value=d.bumpMap,e(d.bumpMap,y.bumpMapTransform),y.bumpScale.value=d.bumpScale,d.side===Ye&&(y.bumpScale.value*=-1)),d.normalMap&&(y.normalMap.value=d.normalMap,e(d.normalMap,y.normalMapTransform),y.normalScale.value.copy(d.normalScale),d.side===Ye&&y.normalScale.value.negate()),d.displacementMap&&(y.displacementMap.value=d.displacementMap,e(d.displacementMap,y.displacementMapTransform),y.displacementScale.value=d.displacementScale,y.displacementBias.value=d.displacementBias),d.emissiveMap&&(y.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,y.emissiveMapTransform)),d.specularMap&&(y.specularMap.value=d.specularMap,e(d.specularMap,y.specularMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest);let p=t.get(d),S=p.envMap,w=p.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Kd),y.reflectivity.value=d.reflectivity,y.ior.value=d.ior,y.refractionRatio.value=d.refractionRatio),d.lightMap&&(y.lightMap.value=d.lightMap,y.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,y.lightMapTransform)),d.aoMap&&(y.aoMap.value=d.aoMap,y.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,y.aoMapTransform))}function o(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform))}function a(y,d){y.dashSize.value=d.dashSize,y.totalSize.value=d.dashSize+d.gapSize,y.scale.value=d.scale}function l(y,d,p,S){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.size.value=d.size*p,y.scale.value=S*.5,d.map&&(y.map.value=d.map,e(d.map,y.uvTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function c(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.rotation.value=d.rotation,d.map&&(y.map.value=d.map,e(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,e(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function h(y,d){y.specular.value.copy(d.specular),y.shininess.value=Math.max(d.shininess,1e-4)}function f(y,d){d.gradientMap&&(y.gradientMap.value=d.gradientMap)}function u(y,d){y.metalness.value=d.metalness,d.metalnessMap&&(y.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,y.metalnessMapTransform)),y.roughness.value=d.roughness,d.roughnessMap&&(y.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,y.roughnessMapTransform)),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)}function m(y,d,p){y.ior.value=d.ior,d.diffuseRoughness>0&&(y.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),d.sheen>0&&(y.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),y.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(y.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,y.sheenColorMapTransform)),d.sheenRoughnessMap&&(y.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,y.sheenRoughnessMapTransform))),d.clearcoat>0&&(y.clearcoat.value=d.clearcoat,y.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(y.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,y.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(y.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&y.clearcoatNormalScale.value.negate())),d.dispersion>0&&(y.dispersion.value=d.dispersion),d.retroreflectivity>0&&(y.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(y.iridescence.value=d.iridescence,y.iridescenceIOR.value=d.iridescenceIOR,y.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(y.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,y.iridescenceMapTransform)),d.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),d.transmission>0&&(y.transmission.value=d.transmission,y.transmissionSamplerMap.value=p.texture,y.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(y.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,y.transmissionMapTransform)),y.thickness.value=d.thickness,d.thicknessMap&&(y.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=d.attenuationDistance,y.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(y.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(y.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=d.specularIntensity,y.specularColor.value.copy(d.specularColor),d.specularColorMap&&(y.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,y.specularColorMapTransform)),d.specularIntensityMap&&(y.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,d){d.matcap&&(y.matcap.value=d.matcap)}function T(y,d){let p=t.get(d).light;y.referencePosition.value.setFromMatrixPosition(p.matrixWorld),y.nearDistance.value=p.shadow.camera.near,y.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I2(n,t,e,i){let s={},r={};function o(p,S){let w=S.program;i.uniformBlockBinding(p,w,s[p.id])}function a(p,S){let w=s[p.id];w===void 0&&(x(p),w=l(p),s[p.id]=w,p.addEventListener("dispose",y));let b=S.program;i.updateUBOMapping(p,b);let v=t.render.frame;r[p.id]!==v&&(c(p),r[p.id]=v)}function l(p){let S=n.createBuffer(),w=p.__size,b=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(p){let S=s[p.id],w=p.uniforms,b=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,g=w.length;v<g;v++){let R=w[v];if(Array.isArray(R))for(let N=0,_=R.length;N<_;N++)h(R[N],v,N,b);else h(R,v,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(p,S,w,b){if(u(p,S,w,b)===!0){let v=p.__offset,g=p.value;if(Array.isArray(g)){let R=0;for(let N=0;N<g.length;N++){let _=g[N],C=T(_,!0);f(_,p.__data,R),R+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,p.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,p.__data)}}function f(p,S,w){typeof p=="number"||typeof p=="boolean"?S[w]=p:p.isMatrix3?(S[w]=p.elements[0],S[w+1]=p.elements[1],S[w+2]=p.elements[2],S[w+3]=0,S[w+4]=p.elements[3],S[w+5]=p.elements[4],S[w+6]=p.elements[5],S[w+7]=0,S[w+8]=p.elements[6],S[w+9]=p.elements[7],S[w+10]=p.elements[8],S[w+11]=0):ArrayBuffer.isView(p)?S.set(p.subarray(0,S.length-w),w):p.toArray(S,w)}function u(p,S,w,b){let v=p.value,g=S+"_"+w;if(Array.isArray(v)){b[g]===void 0&&(b[g]=[]);let R=b[g],N=!1;for(let _=0;_<v.length;_++)m(v[_],R,_)===!0&&(N=!0);return N}return m(v,b,g)}function m(p,S,w){if(S[w]===void 0)return typeof p=="number"||typeof p=="boolean"?S[w]=p:ArrayBuffer.isView(p)?S[w]=p.slice():S[w]=p.clone(),!0;{let b=S[w];if(typeof p=="number"||typeof p=="boolean"){if(b!==p)return S[w]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(b.equals(p)===!1)return b.copy(p),!0}}return!1}function x(p){let S=p.uniforms,w=0,b=16;for(let g=0,R=S.length;g<R;g++){let N=Array.isArray(S[g])?S[g]:[S[g]];for(let _=0,C=N.length;_<C;_++){let P=N[_],B=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(S[g])||Array.isArray(P.value),A=w;for(let O=0,V=B.length;O<V;O++){let X=B[O],q=T(X,F),H=w%b,G=H%q.boundary,I=H+G;w+=G,I!==0&&b-I<q.storage&&(w+=b-I),O===0&&(A=w),w+=q.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((w-A)/Float32Array.BYTES_PER_ELEMENT),P.__offset=A}}let v=w%b;return v>0&&(w+=b-v),p.__size=w,p.__cache={},this}function T(p,S){let w={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(w.boundary=4,w.storage=4):p.isVector2?(w.boundary=8,w.storage=8):p.isVector3||p.isColor?(w.boundary=16,w.storage=12):p.isVector4?(w.boundary=16,w.storage=16):p.isMatrix3?(w.boundary=16,w.storage=48):p.isMatrix4?(w.boundary=16,w.storage=64):p.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(w.boundary=16,w.storage=p.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",p),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function y(p){let S=p.target;S.removeEventListener("dispose",y),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let p in s)n.deleteBuffer(s[p]);s={},r={}}return{bind:o,update:a,dispose:d}}var L2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function D2(){return Ii===null&&(Ii=new Lr(L2,16,16,As,fi),Ii.name="DFG_LUT",Ii.minFilter=bn,Ii.magFilter=bn,Ii.wrapS=Ai,Ii.wrapT=Ai,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var xl=class{constructor(t={}){let{canvas:e=fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=On}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let T=m,y=new Set([Bc,Dc,Lc]),d=new Set([On,kn,Or,js,Pc,Ic]),p=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,g=[],R=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1,P=null,B=null,F=null,A=null;this._outputColorSpace=an;let U=0,O=0,V=null,X=-1,q=null,H=new oe,G=new oe,I=null,M=new he(0),E=0,z=e.width,L=e.height,D=1,k=null,j=null,K=new oe(0,0,z,L),Y=new oe(0,0,z,L),tt=!1,J=new Ys,$=new ac,st=!1,ct=!1,ot=new Se,dt=new rt,ft=new oe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Dt(){return V===null?D:1}let et=i;function St(Q,it){return e.getContext(Q,it)}let Et,Xt,yt,pe,Yt,Vt,Z,W,at,wt,xt,Lt,It,pt,gt,Ct,Gt,nt,mt,_t,Tt,Ft,Ut;try{let Q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),et===null){let it="webgl2";if(et=St(it,Q),et===null)throw St(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(Q){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ee("WebGLRenderer: "+Q.message),Q}function te(){Et=new Xy(et),Et.init(),Tt=new T2(et,Et),Xt=new Dy(et,Et,t,Tt),yt=new A2(et,Et),Xt.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),B=et.createFramebuffer(),F=et.createFramebuffer(),A=et.createFramebuffer(),pe=new qy(et),Yt=new h2,Vt=new S2(et,Et,yt,Yt,Xt,Tt,pe),Z=new Vy(_),W=new Y1(et),Ft=new Iy(et,W),at=new Wy(et,W,pe,Ft),wt=new jy(et,at,W,Ft,pe),nt=new Qy(et,Xt,Vt),gt=new By(Yt),xt=new l2(_,Z,Et,Xt,Ft,gt),Lt=new P2(_,Yt),It=new f2,pt=new v2(Et),Gt=new Py(_,Z,yt,wt,x,l),Ct=new b2(_,wt,Xt),Ut=new I2(et,pe,Xt,yt),mt=new Ly(et,Et,pe),_t=new Yy(et,Et,pe),pe.programs=xt.programs,_.capabilities=Xt,_.extensions=Et,_.properties=Yt,_.renderLists=It,_.shadowMap=Ct,_.state=yt,_.info=pe}T!==On&&(N=new Ky(T,e.width,e.height,a,s,r));let Mt=new ku(_,et);this.xr=Mt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let Q=Et.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Et.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(Q){Q===void 0||Q===D||(D=Q,this.setSize(z,L,!1))},this.getSize=function(Q){return Q.set(z,L)},this.setSize=function(Q,it,ut=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}z=Q,L=it,e.width=Math.floor(Q*D),e.height=Math.floor(it*D),ut===!0&&(e.style.width=Q+"px",e.style.height=it+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,Q,it)},this.getDrawingBufferSize=function(Q){return Q.set(z*D,L*D).floor()},this.setDrawingBufferSize=function(Q,it,ut){z=Q,L=it,D=ut,e.width=Math.floor(Q*ut),e.height=Math.floor(it*ut),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,Q,it)},this.setEffects=function(Q){if(T===On){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let it=0;it<Q.length;it++)if(Q[it].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy(H)},this.getViewport=function(Q){return Q.copy(K)},this.setViewport=function(Q,it,ut,lt){Q.isVector4?K.set(Q.x,Q.y,Q.z,Q.w):K.set(Q,it,ut,lt),yt.viewport(H.copy(K).multiplyScalar(Dt()).round())},this.getScissor=function(Q){return Q.copy(Y)},this.setScissor=function(Q,it,ut,lt){Q.isVector4?Y.set(Q.x,Q.y,Q.z,Q.w):Y.set(Q,it,ut,lt),yt.scissor(G.copy(Y).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(Q){yt.setScissorTest(tt=Q)},this.setOpaqueSort=function(Q){k=Q},this.setTransparentSort=function(Q){j=Q},this.getClearColor=function(Q){return Q.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(Q=!0,it=!0,ut=!0){let lt=0;if(Q){let ht=!1;if(V!==null){let zt=V.texture.format;ht=y.has(zt)}if(ht){let zt=V.texture.type,Wt=d.has(zt),Nt=Gt.getClearColor(),kt=Gt.getClearAlpha(),Kt=Nt.r,$t=Nt.g,le=Nt.b;Wt?(p[0]=Kt,p[1]=$t,p[2]=le,p[3]=kt,et.clearBufferuiv(et.COLOR,0,p)):(S[0]=Kt,S[1]=$t,S[2]=le,S[3]=kt,et.clearBufferiv(et.COLOR,0,S))}else lt|=et.COLOR_BUFFER_BIT}it&&(lt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(lt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&et.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),P=Q},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),N!==null&&N.dispose(),Gt.dispose(),It.dispose(),pt.dispose(),Vt.dispose(),Yt.dispose(),Z.dispose(),wt.dispose(),at.dispose(),Ft.dispose(),Ut.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",cr),Mt.removeEventListener("sessionend",lr),Ze.stop()};function ae(Q){Q.preventDefault(),yu("WebGLRenderer: Context Lost."),C=!0}function Jt(){yu("WebGLRenderer: Context Restored."),C=!1;let Q=pe.autoReset,it=Ct.enabled,ut=Ct.autoUpdate,lt=Ct.needsUpdate,ht=Ct.type;te(),pe.autoReset=Q,Ct.enabled=it,Ct.autoUpdate=ut,Ct.needsUpdate=lt,Ct.type=ht}function Ot(Q){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function qt(Q){let it=Q.target;it.removeEventListener("dispose",qt),ve(it)}function ve(Q){Tn(Q),Yt.remove(Q)}function Tn(Q){let it=Yt.get(Q).programs;it!==void 0&&(it.forEach(function(ut){xt.releaseProgram(ut)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&xt.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,it,ut,lt,ht,zt){it===null&&(it=vt);let Wt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Nt=ho(Q,it,ut,lt,ht);yt.setMaterial(lt,Wt);let kt=ut.index,Kt=1;if(lt.wireframe===!0){if(kt=at.getWireframeAttribute(ut),kt===void 0)return;Kt=2}let $t=ut.drawRange,le=ut.attributes.position,Qt=$t.start*Kt,ue=($t.start+$t.count)*Kt;zt!==null&&(Qt=Math.max(Qt,zt.start*Kt),ue=Math.min(ue,(zt.start+zt.count)*Kt)),kt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,kt.count)):le!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,le.count));let Oe=ue-Qt;if(Oe<0||Oe===1/0)return;Ft.setup(ht,lt,Nt,ut,kt);let Te,Ie=mt;if(kt!==null&&(Te=W.get(kt),Ie=_t,Ie.setIndex(Te)),ht.isMesh)lt.wireframe===!0?(yt.setLineWidth(lt.wireframeLinewidth*Dt()),Ie.setMode(et.LINES)):Ie.setMode(et.TRIANGLES);else if(ht.isLine){let fn=lt.linewidth;fn===void 0&&(fn=1),yt.setLineWidth(fn*Dt()),ht.isLineSegments?Ie.setMode(et.LINES):ht.isLineLoop?Ie.setMode(et.LINE_LOOP):Ie.setMode(et.LINE_STRIP)}else ht.isPoints?Ie.setMode(et.POINTS):ht.isSprite&&Ie.setMode(et.TRIANGLES);if(ht.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Ie.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let fn=ht._multiDrawStarts,jt=ht._multiDrawCounts,_n=ht._multiDrawCount,Ae=kt?W.get(kt).bytesPerElement:1,Us=Yt.get(lt).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)Us.setValue(et,"_gl_DrawID",dn),Ie.render(fn[dn]/Ae,jt[dn])}else if(ht.isInstancedMesh)Ie.renderInstances(Qt,Oe,ht.count);else if(ut.isInstancedBufferGeometry){let fn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,jt=Math.min(ut.instanceCount,fn);Ie.renderInstances(Qt,Oe,jt)}else Ie.render(Qt,Oe)};function be(Q,it,ut,lt){P!==null&&Q.isNodeMaterial&&P.setObject(lt,Q),st===!0&&gt.setState(Q,ut,!1),Q.transparent===!0&&Q.side===Pe&&Q.forceSinglePass===!1?(Q.side=Ye,Q.needsUpdate=!0,Fs(Q,it,lt),Q.side=ws,Q.needsUpdate=!0,Fs(Q,it,lt),Q.side=Pe):Fs(Q,it,lt)}this.compile=function(Q,it,ut=null){ut===null&&(ut=Q),P!==null&&P.renderStart(Q,it,ut),v=pt.get(ut),v.init(it),R.push(v),ut.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),Q!==ut&&Q.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(v.pushLight(ht),ht.castShadow&&v.pushShadow(ht))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),ct=this.localClippingEnabled,st=gt.init(this.clippingPlanes,ct),st===!0&&gt.setGlobalState(this.clippingPlanes,it),P!==null&&Ct.render(v.state.shadowsArray,ut,it);let lt=new Set;return Q.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let zt=ht.material;if(zt)if(Array.isArray(zt))for(let Wt=0;Wt<zt.length;Wt++){let Nt=zt[Wt];be(Nt,ut,it,ht),lt.add(Nt)}else be(zt,ut,it,ht),lt.add(zt)}),v=R.pop(),P!==null&&P.renderEnd(),lt},this.compileAsync=function(Q,it,ut=null){let lt=this.compile(Q,it,ut);return new Promise(ht=>{function zt(){if(lt.forEach(function(Wt){let kt=Yt.get(Wt).currentProgram;(kt===void 0||kt.isReady())&&lt.delete(Wt)}),lt.size===0){ht(Q);return}setTimeout(zt,10)}Et.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let zs=null;function ar(Q){zs&&zs(Q)}function cr(){Ze.stop()}function lr(){Ze.start()}let Ze=new Hd;Ze.setAnimationLoop(ar),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(Q){zs=Q,Mt.setAnimationLoop(Q),Q===null?Ze.stop():Ze.start()},Mt.addEventListener("sessionstart",cr),Mt.addEventListener("sessionend",lr),this.render=function(Q,it){if(it!==void 0&&it.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(Q,it);let ut=Mt.enabled===!0&&Mt.isPresenting===!0,lt=N!==null&&(V===null||ut)&&N.begin(_,V);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(it),it=Mt.getCamera()),Q.isScene===!0&&Q.onBeforeRender(_,Q,it,V),v=pt.get(Q,R.length),v.init(it),v.state.textureUnits=Vt.getTextureUnits(),R.push(v),ot.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?$.setFromArrayCamera(it):J.setFromProjectionMatrix(ot,Kn,it.reversedDepth),ct=this.localClippingEnabled,st=gt.init(this.clippingPlanes,ct),b=It.get(Q,g.length),b.init(),g.push(b),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=_.xr.getDepthSensingMesh();Wt!==null&&Dn(Wt,it,-1/0,_.sortObjects)}Dn(Q,it,0,_.sortObjects),b.finish(),P!==null&&P.updateLights(v.state.lightsArray),_.sortObjects===!0&&b.sort(k,j),Pt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Pt&&Gt.addToRenderList(b,Q),this.info.autoReset===!0&&this.info.reset(),st===!0&&gt.beginShadows();let ht=v.state.shadowsArray;if(Ct.render(ht,Q,it),st===!0&&gt.endShadows(),(lt&&N.hasRenderPass())===!1){let Wt=b.opaque,Nt=b.transmissive;if(v.setupLights(),it.isArrayCamera){let kt=it.cameras;if(Nt.length>0)for(let Kt=0,$t=kt.length;Kt<$t;Kt++){let le=kt[Kt];hr(Wt,Nt,Q,le)}Pt&&Gt.render(Q);for(let Kt=0,$t=kt.length;Kt<$t;Kt++){let le=kt[Kt];Bn(b,Q,le,le.viewport)}}else Nt.length>0&&hr(Wt,Nt,Q,it),Pt&&Gt.render(Q),Bn(b,Q,it)}V!==null&&O===0&&(Vt.updateMultisampleRenderTarget(V),Vt.updateRenderTargetMipmap(V)),lt&&N.end(_),Q.isScene===!0&&Q.onAfterRender(_,Q,it),Ft.resetDefaultState(),X=-1,q=null,R.pop(),R.length>0?(v=R[R.length-1],Vt.setTextureUnits(v.state.textureUnits),st===!0&&gt.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,P!==null&&P.renderEnd()};function Dn(Q,it,ut,lt){if(Q.visible===!1)return;if(Q.layers.test(it.layers)){if(Q.isGroup)ut=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(it);else if(Q.isLight)v.pushLight(Q),Q.castShadow&&v.pushShadow(Q);else if(Q.isSprite){let Wt=it.isArrayCamera?$:J;if(!Q.frustumCulled||Q.intersectsFrustum(Wt)){lt&&ft.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(ot);let Nt=wt.update(Q),kt=Q.material;kt.visible&&b.push(Q,Nt,kt,ut,ft.z,null,it)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let Wt=it.isArrayCamera?$:J;if(!Q.frustumCulled||Q.intersectsFrustum(Wt)){let Nt=wt.update(Q),kt=Q.material;if(lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),ft.copy(Q.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ft.copy(Nt.boundingSphere.center)),ft.applyMatrix4(Q.matrixWorld).applyMatrix4(ot)),Array.isArray(kt)){let Kt=Nt.groups;for(let $t=0,le=Kt.length;$t<le;$t++){let Qt=Kt[$t],ue=kt[Qt.materialIndex];ue&&ue.visible&&b.push(Q,Nt,ue,ut,ft.z,Qt,it)}}else kt.visible&&b.push(Q,Nt,kt,ut,ft.z,null,it)}}}let zt=Q.children;for(let Wt=0,Nt=zt.length;Wt<Nt;Wt++)Dn(zt[Wt],it,ut,lt)}function Bn(Q,it,ut,lt){let{opaque:ht,transmissive:zt,transparent:Wt}=Q;v.setupLightsView(ut),st===!0&&gt.setGlobalState(_.clippingPlanes,ut),lt&&yt.viewport(H.copy(lt)),ht.length>0&&ls(ht,it,ut),zt.length>0&&ls(zt,it,ut),Wt.length>0&&ls(Wt,it,ut),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function hr(Q,it,ut,lt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[lt.id]===void 0){let Qt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[lt.id]=new An(1,1,{generateMipmaps:!0,type:Qt?fi:On,minFilter:qi,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let zt=v.state.transmissionRenderTarget[lt.id],Wt=lt.viewport||H;zt.setSize(Wt.z*_.transmissionResolutionScale,Wt.w*_.transmissionResolutionScale);let Nt=_.getRenderTarget(),kt=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(zt),_.getClearColor(M),E=_.getClearAlpha(),E<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Gt.render(ut);let $t=_.toneMapping;_.toneMapping=Ci;let le=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),v.setupLightsView(lt),st===!0&&gt.setGlobalState(_.clippingPlanes,lt),ls(Q,ut,lt),Vt.updateMultisampleRenderTarget(zt),Vt.updateRenderTargetMipmap(zt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,Oe=it.length;ue<Oe;ue++){let Te=it[ue],{object:Ie,geometry:fn,material:jt,group:_n}=Te;if(jt.side===Pe&&Ie.layers.test(lt.layers)){let Ae=jt.side;jt.side=Ye,jt.needsUpdate=!0,qn(Ie,ut,lt,fn,jt,_n),jt.side=Ae,jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(Vt.updateMultisampleRenderTarget(zt),Vt.updateRenderTargetMipmap(zt))}_.setRenderTarget(Nt,kt,Kt),_.setClearColor(M,E),le!==void 0&&(lt.viewport=le),_.toneMapping=$t}function ls(Q,it,ut){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ht=0,zt=Q.length;ht<zt;ht++){let Wt=Q[ht],{object:Nt,geometry:kt,group:Kt}=Wt,$t=Wt.material;$t.allowOverride===!0&&lt!==null&&($t=lt),Nt.layers.test(ut.layers)&&qn(Nt,it,ut,kt,$t,Kt)}}function qn(Q,it,ut,lt,ht,zt){P!==null&&ht.isNodeMaterial&&P.setObject(Q,ht),Q.onBeforeRender(_,it,ut,lt,ht,zt),Q.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),ht.onBeforeRender(_,it,ut,lt,Q,zt),ht.transparent===!0&&ht.side===Pe&&ht.forceSinglePass===!1?(ht.side=Ye,ht.needsUpdate=!0,_.renderBufferDirect(ut,it,lt,ht,Q,zt),ht.side=ws,ht.needsUpdate=!0,_.renderBufferDirect(ut,it,lt,ht,Q,zt),ht.side=Pe):_.renderBufferDirect(ut,it,lt,ht,Q,zt),Q.onAfterRender(_,it,ut,lt,ht,zt)}function Ns(Q){let it=0;for(let ut of Q)ut.texture!==null&&it++;return it}function Fs(Q,it,ut){it.isScene!==!0&&(it=vt);let lt=Yt.get(Q),ht=v.state.lights,zt=v.state.shadowsArray,Wt=ht.state.version,Nt=xt.getParameters(Q,ht.state,zt,it,ut,v.state.lightProbeGridArray),kt=xt.getProgramCacheKey(Nt),Kt=lt.programs;lt.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let $t=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;lt.envMap=Z.get(Q.envMap||lt.environment,$t),lt.envMapRotation=lt.environment!==null&&Q.envMap===null?it.environmentRotation:Q.envMapRotation,Kt===void 0&&(Q.addEventListener("dispose",qt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let le=Kt.get(kt);if(le!==void 0){if(lt.currentProgram===le&&lt.lightsStateVersion===Wt)return ur(Q,Nt),le}else Nt.uniforms=xt.getUniforms(Q),P!==null&&Q.isNodeMaterial&&P.build(Q,ut,Nt),Q.onBeforeCompile(Nt,_),le=xt.acquireProgram(Nt,kt),Kt.set(kt,le),lt.uniforms=Nt.uniforms;let Qt=lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),ur(Q,Nt),lt.needsLights=va(Q),lt.lightsStateVersion=Wt,lt.needsLights&&(Qt.ambientLightColor.value=ht.state.ambient,Qt.sunLights.value=ht.state.sun,Qt.sunLightShadows.value=ht.state.sunShadow,Qt.directionalLights.value=ht.state.directional,Qt.directionalLightShadows.value=ht.state.directionalShadow,Qt.spotLights.value=ht.state.spot,Qt.spotLightShadows.value=ht.state.spotShadow,Qt.rectAreaLights.value=ht.state.rectArea,Qt.ltc_1.value=ht.state.rectAreaLTC1,Qt.ltc_2.value=ht.state.rectAreaLTC2,Qt.pointLights.value=ht.state.point,Qt.pointLightShadows.value=ht.state.pointShadow,Qt.hemisphereLights.value=ht.state.hemi,Qt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Qt.sunShadowCascade.value=ht.state.sunShadowCascade,Qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Qt.spotLightMatrix.value=ht.state.spotLightMatrix,Qt.spotLightMap.value=ht.state.spotLightMap,Qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=Ns(v.state.lightProbeGridArray),lt.currentProgram=le,lt.uniformsList=null,le}function lo(Q,it,ut,lt,ht){let zt=Yt.get(Q),Wt=zt.currentProgram.id+","+lt+","+ht,Nt=zt.programVariants.get(Wt);return Nt===void 0?(Nt=Fs(Q,it,ut),zt.programVariants.set(Wt,Nt)):(zt.currentProgram=Nt,zt.uniformsList=null,zt.outputColorSpace=lt,zt.toneMapping=ht),Nt}function Ui(Q){if(Q.uniformsList===null){let it=Q.currentProgram.getUniforms();Q.uniformsList=kr.seqWithValue(it.seq,Q.uniforms)}return Q.uniformsList}function ur(Q,it){let ut=Yt.get(Q);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function ho(Q,it,ut,lt,ht){it.isScene!==!0&&(it=vt),Vt.resetTextureUnits();let zt=it.fog,Wt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,Nt=V===null?_.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,kt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=Z.get(lt.envMap||Wt,kt),$t=lt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,le=!!ut.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!ut.morphAttributes.position,ue=!!ut.morphAttributes.normal,Oe=!!ut.morphAttributes.color,Te=Ci;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Te=_.toneMapping);let Ie=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,fn=Ie!==void 0?Ie.length:0,jt=Yt.get(lt),_n=v.state.lights;if(st===!0&&(ct===!0||Q!==q)){let Ne=Q===q&&lt.id===X;gt.setState(lt,Q,Ne)}let Ae=!1,Us=!1;lt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==_n.state.version||ht.isBatchedMesh&&jt.batching===!1||!ht.isBatchedMesh&&jt.batching===!0||ht.isBatchedMesh&&jt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&jt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&jt.instancing===!1||!ht.isInstancedMesh&&jt.instancing===!0||ht.isSkinnedMesh&&jt.skinning===!1||!ht.isSkinnedMesh&&jt.skinning===!0||ht.isInstancedMesh&&jt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&jt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&jt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&jt.instancingMorph===!1&&ht.morphTexture!==null||jt.envMap!==Kt||lt.fog===!0&&jt.fog!==zt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==le||jt.morphTargets!==Qt||jt.morphNormals!==ue||jt.morphColors!==Oe||jt.morphTargetsCount!==fn||jt.numLightProbeGrids!==Ns(v.state.lightProbeGridArray)?Ae=!0:(jt.outputColorSpace!==Nt||jt.toneMapping!==Te)&&(Us=!0):(Ae=!0,jt.__version=lt.version);let dn=jt.currentProgram;(Ae===!0||Us===!0)&&(dn=Us===!0?lo(lt,it,ht,Nt,Te):Fs(lt,it,ht),P&&lt.isNodeMaterial&&P.onUpdateProgram(lt,dn,jt));let ya=!1,hs=!1,Os=!1,_e=dn.getUniforms(),rn=jt.uniforms;if(yt.useProgram(dn.program)&&(ya=!0,hs=!0,Os=!0),lt.id!==X&&(X=lt.id,hs=!0),ya||q!==Q){yt.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),_e.setValue(et,"projectionMatrix",Q.projectionMatrix),_e.setValue(et,"viewMatrix",Q.matrixWorldInverse);let $e=_e.map.cameraPosition;$e!==void 0&&$e.setValue(et,dt.setFromMatrixPosition(Q.matrixWorld)),Xt.logarithmicDepthBuffer&&_e.setValue(et,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&_e.setValue(et,"isOrthographic",Q.isOrthographicCamera===!0),q!==Q&&(q=Q,hs=!0,Os=!0)}if(jt.needsLights&&(_n.state.sunShadowMap.length>0&&_e.setValue(et,"sunShadowMap",_n.state.sunShadowMap,Vt),_n.state.directionalShadowMap.length>0&&_e.setValue(et,"directionalShadowMap",_n.state.directionalShadowMap,Vt),_n.state.spotShadowMap.length>0&&_e.setValue(et,"spotShadowMap",_n.state.spotShadowMap,Vt),_n.state.pointShadowMap.length>0&&_e.setValue(et,"pointShadowMap",_n.state.pointShadowMap,Vt)),ht.isSkinnedMesh){_e.setOptional(et,ht,"bindMatrix"),_e.setOptional(et,ht,"bindMatrixInverse");let Ne=ht.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),_e.setValue(et,"boneTexture",Ne.boneTexture,Vt))}ht.isBatchedMesh&&(_e.setOptional(et,ht,"batchingTexture"),_e.setValue(et,"batchingTexture",ht._matricesTexture,Vt),_e.setOptional(et,ht,"batchingIdTexture"),_e.setValue(et,"batchingIdTexture",ht._indirectTexture,Vt),_e.setOptional(et,ht,"batchingColorTexture"),ht._colorsTexture!==null&&_e.setValue(et,"batchingColorTexture",ht._colorsTexture,Vt));let ri=ut.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&nt.update(ht,ut,dn),(hs||jt.receiveShadow!==ht.receiveShadow)&&(jt.receiveShadow=ht.receiveShadow,_e.setValue(et,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(rn.envMapIntensity.value=it.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=D2()),hs){if(_e.setValue(et,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&fr(rn,Os),zt&&lt.fog===!0&&Lt.refreshFogUniforms(rn,zt),Lt.refreshMaterialUniforms(rn,lt,D,L,v.state.transmissionRenderTarget[Q.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ne=w,$e=0;for(let _i of v.state.lightProbeGridArray)_i.texture!==null&&(Ne.textures[$e]=_i.texture,Ne.min[$e]=_i.boundingBox.min,Ne.max[$e]=_i.boundingBox.max,Ne.resolution[$e]=_i.resolution,Ne.intensity[$e]=_i.intensity,$e++);for(let _i in Ne)Ne[_i].length=$e;rn.probesSH.value=Ne.textures,rn.probesMin.value=Ne.min,rn.probesMax.value=Ne.max,rn.probesResolution.value=Ne.resolution,rn.probesIntensity.value=Ne.intensity}kr.upload(et,Ui(jt),rn,Vt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(kr.upload(et,Ui(jt),rn,Vt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&_e.setValue(et,"center",ht.center),_e.setValue(et,"modelViewMatrix",ht.modelViewMatrix),_e.setValue(et,"normalMatrix",ht.normalMatrix),_e.setValue(et,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let Ne=lt.uniformsGroups;for(let $e=0,_i=Ne.length;$e<_i;$e++){let u0=Ne[$e];Ut.update(u0,dn),Ut.bind(u0,dn)}}return dn}function fr(Q,it){Q.ambientLightColor.needsUpdate=it,Q.sunLights.needsUpdate=it,Q.sunLightShadows.needsUpdate=it,Q.directionalLights.needsUpdate=it,Q.directionalLightShadows.needsUpdate=it,Q.pointLights.needsUpdate=it,Q.pointLightShadows.needsUpdate=it,Q.spotLights.needsUpdate=it,Q.spotLightShadows.needsUpdate=it,Q.rectAreaLights.needsUpdate=it,Q.hemisphereLights.needsUpdate=it}function va(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(Q,it,ut){let lt=Yt.get(Q);lt.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Yt.get(Q.texture).__webglTexture=it,Yt.get(Q.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ut,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,it){let ut=Yt.get(Q);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(Q,it=0,ut=0){V=Q,U=it,O=ut;let lt=null,ht=!1,zt=!1;if(Q){let Nt=Yt.get(Q);if(Nt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(et.FRAMEBUFFER,Nt.__webglFramebuffer),H.copy(Q.viewport),G.copy(Q.scissor),I=Q.scissorTest,yt.viewport(H),yt.scissor(G),yt.setScissorTest(I),X=-1;return}else if(Nt.__webglFramebuffer===void 0)Vt.setupRenderTarget(Q);else if(Nt.__hasExternalTextures)Vt.rebindTextures(Q,Yt.get(Q.texture).__webglTexture,Yt.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let $t=Q.depthTexture;if(Nt.__boundDepthTexture!==$t){if($t!==null&&Yt.has($t)&&(Q.width!==$t.image.width||Q.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(Q)}}let kt=Q.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(zt=!0);let Kt=Yt.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Kt[it])?lt=Kt[it][ut]:lt=Kt[it],ht=!0):Q.samples>0&&Vt.useMultisampledRTT(Q)===!1?lt=Yt.get(Q).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[ut]:lt=Kt,H.copy(Q.viewport),G.copy(Q.scissor),I=Q.scissorTest}else H.copy(K).multiplyScalar(D).round(),G.copy(Y).multiplyScalar(D).round(),I=tt;if(ut!==0&&(lt=B),yt.bindFramebuffer(et.FRAMEBUFFER,lt)&&yt.drawBuffers(Q,lt),yt.viewport(H),yt.scissor(G),yt.setScissorTest(I),ht){let Nt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt.__webglTexture,ut)}else if(zt){let Nt=it;for(let kt=0;kt<Q.textures.length;kt++){let Kt=Yt.get(Q.textures[kt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+kt,Kt.__webglTexture,ut,Nt)}}else if(Q!==null&&ut!==0){let Nt=Yt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Nt.__webglTexture,ut)}X=-1};function qe(Q){let it=Yt.get(Q);return(it.__readFormat!==Q.format||it.__readType!==Q.type)&&(it.__readFormat=Q.format,it.__readType=Q.type,it.__formatReadable=Xt.textureFormatReadable(Q.format),it.__typeReadable=Xt.textureTypeReadable(Q.type)),it}this.readRenderTargetPixels=function(Q,it,ut,lt,ht,zt,Wt,Nt=0){if(!(Q&&Q.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Kt=yt.getBoundFramebuffer(et.READ_FRAMEBUFFER);yt.bindFramebuffer(et.READ_FRAMEBUFFER,kt);try{let $t=Q.textures[Nt],le=$t.format,Qt=$t.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Nt);let ue=qe($t);if(ue.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=Q.width-lt&&ut>=0&&ut<=Q.height-ht&&et.readPixels(it,ut,lt,ht,Tt.convert(le),Tt.convert(Qt),zt)}finally{yt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(Q,it,ut,lt,ht,zt,Wt,Nt=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Yt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(it>=0&&it<=Q.width-lt&&ut>=0&&ut<=Q.height-ht){let Kt=yt.getBoundFramebuffer(et.READ_FRAMEBUFFER);yt.bindFramebuffer(et.READ_FRAMEBUFFER,kt);let $t=Q.textures[Nt],le=$t.format,Qt=$t.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Nt);let ue=qe($t);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Oe),et.bufferData(et.PIXEL_PACK_BUFFER,zt.byteLength,et.STREAM_READ),et.readPixels(it,ut,lt,ht,Tt.convert(le),Tt.convert(Qt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt);let Te=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await pd(et,Te,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Oe),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,zt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Oe),et.deleteSync(Te),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,it=null,ut=0){let lt=Math.pow(2,-ut),ht=Math.floor(Q.image.width*lt),zt=Math.floor(Q.image.height*lt),Wt=it!==null?it.x:0,Nt=it!==null?it.y:0;Vt.setTexture2D(Q,0),yt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ut,0,0,Wt,Nt,ht,zt),yt.unbindTexture()},this.copyTextureToTexture=function(Q,it,ut=null,lt=null,ht=0,zt=0){let Wt,Nt,kt,Kt,$t,le,Qt,ue,Oe,Te=Q.isCompressedTexture?Q.mipmaps[zt]:Q.image;if(ut!==null)Wt=ut.max.x-ut.min.x,Nt=ut.max.y-ut.min.y,kt=ut.isBox3?ut.max.z-ut.min.z:1,Kt=ut.min.x,$t=ut.min.y,le=ut.isBox3?ut.min.z:0;else{let _e=Math.pow(2,-ht);Wt=Math.floor(Q.width*_e),Nt=Math.floor(Q.height*_e),Q.isDataArrayTexture?kt=Te.depth:Q.isData3DTexture?kt=Math.floor(Te.depth*_e):kt=1,Kt=0,$t=0,le=0}lt!==null?(Qt=lt.x,ue=lt.y,Oe=lt.z):(Qt=0,ue=0,Oe=0);let Ie=Tt.convert(it.format),fn=Tt.convert(it.type),jt;it.isData3DTexture?(Vt.setTexture3D(it,0),jt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Vt.setTexture2DArray(it,0),jt=et.TEXTURE_2D_ARRAY):(Vt.setTexture2D(it,0),jt=et.TEXTURE_2D),yt.activeTexture(et.TEXTURE0),yt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),yt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),yt.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let _n=yt.getParameter(et.UNPACK_ROW_LENGTH),Ae=yt.getParameter(et.UNPACK_IMAGE_HEIGHT),Us=yt.getParameter(et.UNPACK_SKIP_PIXELS),dn=yt.getParameter(et.UNPACK_SKIP_ROWS),ya=yt.getParameter(et.UNPACK_SKIP_IMAGES);yt.pixelStorei(et.UNPACK_ROW_LENGTH,Te.width),yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Te.height),yt.pixelStorei(et.UNPACK_SKIP_PIXELS,Kt),yt.pixelStorei(et.UNPACK_SKIP_ROWS,$t),yt.pixelStorei(et.UNPACK_SKIP_IMAGES,le);let hs=Q.isDataArrayTexture||Q.isData3DTexture,Os=it.isDataArrayTexture||it.isData3DTexture;if(Q.isDepthTexture){let _e=Yt.get(Q),rn=Yt.get(it),ri=Yt.get(_e.__renderTarget),Ne=Yt.get(rn.__renderTarget);yt.bindFramebuffer(et.READ_FRAMEBUFFER,ri.__webglFramebuffer),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<kt;$e++)hs&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,ht,le+$e),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(it).__webglTexture,zt,Oe+$e)),et.blitFramebuffer(Kt,$t,Kt+Wt,$t+Nt,Qt,ue,Qt+Wt,ue+Nt,et.DEPTH_BUFFER_BIT,et.NEAREST);yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ht!==0||Q.isRenderTargetTexture||Yt.has(Q)){let _e=Yt.get(Q),rn=Yt.get(it);yt.bindFramebuffer(et.READ_FRAMEBUFFER,F),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,A);for(let ri=0;ri<kt;ri++)hs?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,_e.__webglTexture,ht,le+ri):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,_e.__webglTexture,ht),Os?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,rn.__webglTexture,zt,Oe+ri):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,rn.__webglTexture,zt),ht!==0?et.blitFramebuffer(Kt,$t,Kt+Wt,$t+Nt,Qt,ue,Qt+Wt,ue+Nt,et.COLOR_BUFFER_BIT,et.NEAREST):Os?et.copyTexSubImage3D(jt,zt,Qt,ue,Oe+ri,Kt,$t,Wt,Nt):et.copyTexSubImage2D(jt,zt,Qt,ue,Kt,$t,Wt,Nt);yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Os?Q.isDataTexture||Q.isData3DTexture?et.texSubImage3D(jt,zt,Qt,ue,Oe,Wt,Nt,kt,Ie,fn,Te.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(jt,zt,Qt,ue,Oe,Te.width,Te.height,kt,Ie,Te.data):et.texSubImage3D(jt,zt,Qt,ue,Oe,Wt,Nt,kt,Ie,fn,Te):Q.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,zt,Qt,ue,Wt,Nt,Ie,fn,Te.data):Q.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,zt,Qt,ue,Te.width,Te.height,Ie,Te.data):et.texSubImage2D(et.TEXTURE_2D,zt,Qt,ue,Wt,Nt,Ie,fn,Te);yt.pixelStorei(et.UNPACK_ROW_LENGTH,_n),yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ae),yt.pixelStorei(et.UNPACK_SKIP_PIXELS,Us),yt.pixelStorei(et.UNPACK_SKIP_ROWS,dn),yt.pixelStorei(et.UNPACK_SKIP_IMAGES,ya),zt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(jt),yt.unbindTexture()},this.initRenderTarget=function(Q){Yt.get(Q).__webglFramebuffer===void 0&&Vt.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Vt.setTextureCube(Q,0):Q.isData3DTexture?Vt.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Vt.setTexture2DArray(Q,0):Vt.setTexture2D(Q,0),yt.unbindTexture()},this.resetState=function(){U=0,O=0,V=null,yt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var He=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),jo=(n,t,e)=>({value:new rt(n,t,e)}),Hu=new Lr(new Uint8Array([255,255,255,255]),1,1);Hu.needsUpdate=!0;var Ml={uT:{value:0},uRes:{value:new de(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new he},uTop:{value:new he},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:jo(.4,.8,.45),uSunC:jo(.6,.6,.6),uSkyC:jo(.5,.5,.5),uGndC:jo(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new oe(0,-999,0,0))},uLampC:jo(1,.72,.4),uSh:{value:Hu},uShM:{value:new Se},uShOn:{value:0}},Xr=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Zd=Hu,Be=Ml,Ge=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},$d="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",B2=He?.3:.8,tp=()=>new We({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Ml),side:Pe,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${$d}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${He?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),z2=()=>new We({uniforms:Object.assign({uSway:{value:0}},Ml),side:Pe,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${$d}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Xr}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${B2});
    ${He?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),ke=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,i,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...i),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,l)=>Math.round(a[l]*50)+","+Math.round(a[l+1]*50)+","+Math.round(a[l+2]*50),e=new Set,{p:i,a:s,b:r,g:o}=this;for(let a=0;a<i.length;a+=9){let l=[t(i,a),t(i,a+3),t(i,a+6)];for(let c=0;c<3;c++){let h=l[c],f=l[(c+1)%3];e.add(h<f?h+f:f+h)}}for(let a=0;a<s.length;a+=3){let l=t(s,a),c=t(r,a),h=a/3*2+1;o[h]>0&&e.has(l<c?l+c:c+l)&&(o[h]=-o[h])}return this}poly(t,e,i,s,r){for(let o=0;o<t.length-(i?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,i,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...i);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,i,s,r){return this.tri(t,e,i,r).tri(t,i,s,r)}put(t,e,i,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,l,c)=>[t+a*r+c*o,e+l,i-a*o+c*r]}box(t,e,i,s,r,o,a,l,c){c=c||{};let h=this.put(t,e,i,a),f=s/2,u=o/2,m=c.slope||0,x=this.fc,T=[h(-f,0,-u),h(f,0,-u),h(f,0,u),h(-f,0,u),h(-f,r,-u),h(f,r,-u),h(f,r+m,u),h(-f,r+m,u)];l&&(this.fc=l);for(let y of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...y.map(d=>T[d]),c.g);if(this.fc=x,l)for(let[y,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!c.flat||y>3||d>3)&&this.line(T[y],T[d],l,c.g,c.w);return h}tube(t,e,i,s,r,o,a,l,c){c=c||{};let h=this.fc;l&&(this.fc=l);let f=(u,m,x)=>{let T=(x/a+(c.turn||0))*Math.PI*2;return[t+Math.sin(T)*u,e+m,i+Math.cos(T)*u]};for(let u=0;u<a;u++){let m=f(s,0,u),x=f(s,0,u+1),T=f(r,o,u+1),y=f(r,o,u);c.open||this.quad(m,x,T,y,c.g),l&&(s&&this.line(m,x,l,c.g,c.w),r&&this.line(y,T,l,c.g,c.w),c.skip&&u%c.skip||this.line(m,y,l,c.g,c.w))}return this.fc=h,this}ring(t,e,i,s,r,o){let a=Array.from({length:i},(l,c)=>{let h=c/i*Math.PI*2;return t(Math.cos(h)*e,Math.sin(h)*e)});return this.poly(a,s,!0,r,o)}land(t,e,i,s){let r=(a,l)=>[t.x0+a*t.step,t.h[l*t.nx+a],t.z0+l*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let l=0;l<t.nx-1;l++)this.fc=i(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l])||o,this.tri(r(l,a),r(l,a+1),r(l+1,a),s).tri(r(l+1,a),r(l,a+1),r(l+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let l=0;l<t.nx;l++){if(l<t.nx-1&&a%e===0){let c=i(t.x0+(l+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l+1,a),c,s)}if(a<t.nz-1&&l%e===0){let c=i(t.x0+l*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l,a+1),c,s)}}return this}mesh(t){t=t||{};let e=new Qe;if(this.p.length){let c=new cn;c.setAttribute("position",new Le(this.p,3)),c.setAttribute("fc",new Le(this.pc,3)),c.setAttribute("g",new Le(this.pg,1));let h=new De(c,z2());h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!!t.cull,h.matrixAutoUpdate=!t.still,e.add(h)}let{a:i,b:s,c:r,g:o}=this;if(He)o=o.map((c,h)=>h%2?Math.abs(c):c);else{let c=[];for(let f=0;f<i.length/3;f++)o[f*2+1]>0&&c.push(f);let h=(f,u)=>{let m=new Float32Array(c.length*u);return c.forEach((x,T)=>{for(let y=0;y<u;y++)m[T*u+y]=f[x*u+y]}),m};[i,s,r,o]=[h(i,3),h(s,3),h(r,3),h(o,2)]}let a=new zr;a.setAttribute("position",new Le([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new Wi(new Float32Array(i),3)),a.setAttribute("iB",new Wi(new Float32Array(s),3)),a.setAttribute("iC",new Wi(new Float32Array(r),3)),a.setAttribute("iG",new Wi(new Float32Array(o),2)),a.instanceCount=i.length/3;let l=new De(a,tp());return l.material.uniforms.uSway.value=t.sway||0,l.frustumCulled=!1,l.renderOrder=1,l.layers.set(1),e.add(l),e.lines=l,e.count=a.instanceCount,e}},Vr=class{constructor(t){this.max=t;let e=this.geo=new zr;e.setAttribute("position",new Le([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[i,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Wi(new Float32Array(t*s),s);r.setUsage(Xo),e.setAttribute(i,r)}this.mesh=new De(e,tp()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,i,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(i,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,i,s){for(let r=0;r<t.length-(i?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function ep(){let n=new De(new Lo(1,24,16),new We({uniforms:Ml,side:Ye,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return n.frustumCulled=!1,n.renderOrder=-10,n.layers.set(1),n}var Wr=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Hn=Math.PI*2,se=(n,t,e,i)=>{let s=Math.cos(i||0),r=Math.sin(i||0);return(o,a,l)=>[n+o*s+l*r,t+a,e-o*r+l*s]},Ss=(n,t,e,i,s,r)=>{let o=se(n,t,e,i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r||0),h=Math.sin(r||0);return(f,u,m)=>{let x=f*a-u*l,T=f*l+u*a;return o(x,T*c-m*h,T*h+m*c)}},Yr=(n,t)=>n.sur&&n.sur.get(t)||t,on=(n,t,e,i)=>{let s=n.fc,r=n.glow;n.fc=t,n.glow=i?1:0,e(),n.fc=s,n.glow=r},ze=(n,t)=>{let e=n.wire;n.wire=!0,t(),n.wire=e},ye=(n,t,e,i,s)=>on(n,e,()=>{for(let r=1;r<t.length-1;r++)n.tri(t[0],t[r],t[r+1],i)},s),vn=(n,t,e,i,s,r,o)=>{let a=Math.hypot(e[0]-t[0],e[2]-t[2])||1,l=(e[2]-t[2])/a*i/2,c=-(e[0]-t[0])/a*i/2;ye(n,[[t[0]-l,t[1],t[2]-c],[e[0]-l,e[1],e[2]-c],[e[0]+l,e[1],e[2]+c],[t[0]+l,t[1],t[2]+c]],s,r,o)},Re=(n,t,e,i,s,r,o,a)=>{let l=e.map((S,w)=>S-t[w]),c=Math.hypot(...l)||1,[h,f,u]=l.map(S=>S/c),m=Math.hypot(h,u),x=m>.01?[u/m,0,-h/m]:[1,0,0],T=[f*x[2]-u*x[1],u*x[0]-h*x[2],h*x[1]-f*x[0]],y=o||4,d=(S,w,b)=>{let v=(w+.5)/y*Hn,g=Math.cos(v)*b,R=Math.sin(v)*b;return[S[0]+x[0]*g+T[0]*R,S[1]+x[1]*g+T[1]*R,S[2]+x[2]*g+T[2]*R]},p=a??i;on(n,s,()=>{for(let S=0;S<y;S++)n.quad(d(t,S,i),d(t,S+1,i),d(e,S+1,p),d(e,S,p),r)})},mi=(n,t,e,i,s,r,o,a,l)=>on(n,o,()=>{let c=(f,u,m)=>{let x=u/r*Hn;return t(Math.cos(x)*f,Math.sin(x)*f,m)},h=s/2;for(let f=0;f<r;f++){let u=f+1;n.quad(c(e,f,h),c(i,f,h),c(i,u,h),c(e,u,h),a),s&&n.quad(c(e,f,-h),c(i,f,-h),c(i,u,-h),c(e,u,-h),a).quad(c(i,f,-h),c(i,f,h),c(i,u,h),c(i,u,-h),a).quad(c(e,f,-h),c(e,f,h),c(e,u,h),c(e,u,-h),a)}},l),ji=(n,t,e,i,s,r,o)=>ye(n,Array.from({length:i},(a,l)=>t(Math.cos(l/i*Hn)*e,Math.sin(l/i*Hn)*e)),s,r,o),Gu=(n,t)=>{let[e,,i]=n(0,0,0),s=Math.sin(e*12.99+i*78.23+t*37.7)*43758.5;return s-Math.floor(s)},Vu=(n,t)=>n&&n[t*n.length|0],Ji=(n,t,e,i,s)=>{let r=se(t,e,i,s);return(o,a,l)=>n(...r(o,a,l))};function we(n,t,e,i,s,r,o,a,l,c,h){let f=r/2,u=a/2,m=[[-f,0,-u],[f,0,-u],[f,0,u],[-f,0,u],[-f,o,-u],[f,o,-u],[f,o,u],[-f,o,u]].map(([T,y,d])=>t(e+T,i+y,s+d)),x=n.fc;l&&!x&&(n.fc=Yr(n,l));for(let T of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])n.quad(m[T[0]],m[T[1]],m[T[2]],m[T[3]],c);if(n.fc=x,l)for(let[T,y]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])n.line(m[T],m[y],l,c,h);return m}function me(n,t,e,i,s,r,o,a,l,c,h){h=h||{};let f=(m,x,T)=>{let y=(T/l+(h.turn||0))*Hn;return t(e+Math.sin(y)*m,i+x,s+Math.cos(y)*m)},u=n.fc;h.fc?n.fc=h.fc:c&&!u&&(n.fc=Yr(n,c));for(let m=0;m<l;m++){let x=f(r,0,m),T=f(r,0,m+1),y=f(o,a,m+1),d=f(o,a,m);h.open||n.quad(x,T,y,d,h.g),c&&(r>.05&&!h.nobase&&n.line(x,T,c,h.g,h.w),o>.05&&n.line(d,y,c,h.g,h.w),m%(h.skip||1)||n.line(x,d,c,h.g,h.w))}n.fc=u}var Ki=(n,t,e,i,s,r,o)=>n.poly(Array.from({length:i},(a,l)=>t(Math.cos(l/i*Hn)*e,Math.sin(l/i*Hn)*e)),s,!0,r,o),Jo=(n,t,e,i,s)=>(r,o)=>n.poly(r.map(a=>t(...a)),e,o,i,s);function Zi(n,t,e,i,s,r){let{w:o,d:a,fl:l,kind:c,g:h}=i,f=i.lift||0,u=l*2.7+.5+f,m=Jo(n,e,s.ink),x=i.pane||(()=>r()<.3?0:h),T=s.S||{},y=i.wall||Vu(c>1?T.blocks:T.walls,Gu(e,1))||s.ink,d=i.roof||Vu(T.roofs,Gu(e,2))||s.dim,p=Vu(T.awns,Gu(e,3))||s.warm;on(n,y,()=>we(n,e,0,0,0,o,u,a,s.ink));let S=(w,b,v)=>{let g=Math.max(1,Math.round(b/(c===3?2.3:2.7)));for(let R=0;R<l;R++)if(!(v&&c===1&&!R))for(let N=0;N<g;N++){if(r()<(c>1?.06:.22))continue;let _=-b/2+(N+.5)*b/g,C=f+1.05+R*2.7,P=c===3?.8:.5,B=c===3?1.25:1.05,F=x(),A=F==="off"?s.dim:s.lamp,U=F==="off"?0:F;ye(n,[w(_-P,C),w(_+P,C),w(_+P,C+B),w(_-P,C+B)],F==="off"?T.glass||A:T.light||A,U,F!=="off"),n.poly([w(_-P,C),w(_+P,C),w(_+P,C+B),w(_-P,C+B)],A,!0,U,1.05),t.line(w(_,C),w(_,C+B),A,U,.8),c!==3&&t.line(w(_-P,C+B*.5),w(_+P,C+B*.5),A,U,.6)}};if(S((w,b)=>e(w,b,a/2+.05),o,1),S((w,b)=>e(w,b,-a/2-.05),o),S((w,b)=>e(o/2+.05,b,w),a),S((w,b)=>e(-o/2-.05,b,w),a),c<2){let b=u+1.4+(i.rise==null?r():i.rise),v=[[-o/2-.5,u,-a/2-.5],[o/2+.5,u,-a/2-.5],[o/2+.5,u,a/2+.5],[-o/2-.5,u,a/2+.5],[-o/2-.5,b,0],[o/2+.5,b,0]].map(R=>e(...R));n.fc=d,n.quad(v[0],v[1],v[5],v[4]).quad(v[3],v[2],v[5],v[4]),n.fc=y,n.tri(v[0],v[3],v[4]).tri(v[1],v[2],v[5]),n.fc=null,n.poly([v[0],v[1],v[2],v[3]],s.ink,!0).line(v[4],v[5],s.ink,0,1.3);for(let[R,N]of[[0,4],[3,4],[1,5],[2,5]])n.line(v[R],v[N],s.ink);let g=Math.round(o/1.1);ze(t,()=>{for(let[R,N]of[[3,2],[0,1]])for(let _=1;_<g;_++)t.line(v[R].map((C,P)=>C+(v[N][P]-C)*_/g),v[4].map((C,P)=>C+(v[5][P]-C)*_/g),s.dim,0,.8)})}else if(we(n,e,0,u,0,o+.3,.6,a+.3,s.ink),c===2){me(n,e,o*.2,u+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let w=1;w<l;w++){let b=f+w*2.7+.35,v=a/2,g=a/2+.9;n.fc=d,n.quad(e(-o/2,b,v),e(o/2,b,v),e(o/2,b,g),e(-o/2,b,g)),n.quad(e(-o/2,b,g),e(o/2,b,g),e(o/2,b+.95,g),e(-o/2,b+.95,g));for(let N of[-o/2,o/2])n.quad(e(N,b,v),e(N,b,g),e(N,b+.95,g),e(N,b+.95,v));n.fc=null,ze(n,()=>{m([[-o/2,b,v],[-o/2,b,g],[o/2,b,g],[o/2,b,v]]),m([[-o/2,b,g],[-o/2,b+.95,g],[o/2,b+.95,g],[o/2,b,g]])});let R=Math.round(o/.5);ze(t,()=>{for(let N=1;N<R;N++)t.line(e(-o/2+N*o/R,b,g),e(-o/2+N*o/R,b+.95,g),s.dim,0,.7)})}}else we(n,e,-o*.2,u+.6,0,o*.3,2.2,a*.4,s.dim),m([[o*.3,u+.6,0],[o*.3,u+6,0]]);if(c===1){let w=f+2.6,b=[-o/2,w,a/2],v=[o/2,w,a/2],g=[o/2,w-.5,a/2+1.3],R=[-o/2,w-.5,a/2+1.3];n.fc=p,n.quad(e(...b),e(...v),e(...g),e(...R)),n.fc=null,ye(n,[[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]].map(N=>e(...N)),T.sign||s.lamp,h,1),ye(n,[[-o*.42,f+.5,a/2+.06],[o*.18,f+.5,a/2+.06],[o*.18,f+2,a/2+.06],[-o*.42,f+2,a/2+.06]].map(N=>e(...N)),T.light||s.lamp,h,1),Jo(n,e,s.warm,h,1.2)([b,v,g,R],!0),ze(t,()=>{for(let N=1;N<9;N++)t.line(e(-o/2+o*N/9,w,a/2),e(-o/2+o*N/9,w-.5,a/2+1.3),s.warm,h)}),Jo(n,e,s.lamp,h,1.3)([[-o*.34,w+.2,a/2+.1],[o*.34,w+.2,a/2+.1],[o*.34,w+.95,a/2+.1],[-o*.34,w+.95,a/2+.1]],!0),Jo(n,e,s.lamp,h)([[-o*.42,f+.5,a/2+.04],[o*.18,f+.5,a/2+.04],[o*.18,f+2,a/2+.04],[-o*.42,f+2,a/2+.04]],!0)}return ye(n,[[o*.3-.45,f,a/2+.06],[o*.3-.45,f+2,a/2+.06],[o*.3+.45,f+2,a/2+.06],[o*.3+.45,f,a/2+.06]].map(w=>e(...w)),T.door||s.dim),ze(n,()=>m([[o*.3-.45,f,a/2+.04],[o*.3-.45,f+2,a/2+.04],[o*.3+.45,f+2,a/2+.04],[o*.3+.45,f,a/2+.04]])),u}function _l(n,t,e,i,s){for(let r of[-1.7,1.7])me(n,t,r*e,0,0,.17*e,.14*e,3.2*e,6,i,{g:s});we(n,t,0,3.2*e,0,4.7*e,.28*e,.36*e,i,s,1.3),we(n,t,0,2.55*e,0,3.7*e,.18*e,.24*e,i,s),n.line(t(0,2.73*e,0),t(0,3.2*e,0),i,s,1.6)}function wl(n,t,e,i,s,r){let o=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(l=>e(...l)),a=Yr(n,i.ink);for(let l=0;l<3;l++)Re(n,o[l],o[l+1],l?.05:.075,a,0,5);ze(n,()=>n.poly(o,i.ink)),on(n,i.lamp,()=>we(n,e,-1.6,4.72,0,.7,.16,.3,i.lamp,s,1.5),1),n.wire=t.wire=!0;for(let l of[-.35,.35])n.line(e(-1.6+l,4.7,0),e(-1.6+l*5.4,.1,0),i.lamp,s,.6);if(r)for(let[l,c]of[[2.1,n],[1.1,t]])c.poly(Array.from({length:14},(h,f)=>r(e(-1.6+Math.cos(f/14*Hn)*l,0,Math.sin(f/14*Hn)*l))),i.lamp,!0,s,.9);return n.wire=t.wire=!1,e(-1.6,4.6,0)}function np(n,t,e,i,s){me(n,t,0,0,0,.18,.1,e*.4,4,s||i,{nobase:1,fc:n.trunk}),me(n,t,0,e*.32,0,e*.24,e*.34,e*.24,6,i),me(n,t,0,e*.56,0,e*.34,e*.08,e*.36,6,i,{nobase:1})}function Xu(n,t,e,i){me(n,t,0,0,0,.22,.16,e*.25,4,i,{nobase:1,fc:n.trunk});for(let s=0;s<3;s++)me(n,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,i,{turn:s*.08})}function ip(n,t,e,i,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=h=>r.map(([f,u])=>e(h*(u>1.2?.7:.85),u,f)),a=o(1),l=o(-1),c=(s.S||{}).glass||s.dim;n.fc=Yr(n,i);for(let h=0;h<r.length;h++){let f=(h+1)%r.length;n.quad(a[h],a[f],l[f],l[h]),n.line(a[h],l[h],i)}for(let h of[a,l]){n.poly(h,i,!0);for(let f=1;f<7;f++)n.tri(h[0],h[f],h[f+1])}n.fc=null;for(let h of[1,-1]){ye(n,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,u])=>e(h*(u>1.2?.735:.86),u,f)),c);for(let f of[-1.3,1.3])ji(n,(u,m)=>e(h*.88,.34+m,f+u),.34,10,(s.S||{}).tire||s.bg),Ki(t,(u,m)=>e(h*.89,.34+m,f+u),.34,10,s.ink)}for(let[h,f,u,m]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let x=h>0?.03:-.03;ye(n,[e(-.72,f,h+x),e(.72,f,h+x),e(.6,m,u+x),e(-.6,m,u+x)],c)}}function Wu(n,t,e){we(n,t,0,.4,0,1.7,.06,.45,e),we(n,t,0,.55,-.24,1.7,.4,.05,e);for(let i of[-.7,.7])n.line(t(i,0,.15),t(i,.4,.15),e).line(t(i,0,-.2),t(i,.6,-.24),e)}function sp(n,t,e,i){on(n,i.warm,()=>we(n,e,0,0,0,1,1.85,.7,i.ink)),ye(n,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(i.S||{}).light||i.lamp,0,1),Jo(n,e,i.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),i.lamp,0,1.6)}function rp(n,t,e,i){let s=c=>2.6*(1-c/e)**.8+.35,o=c=>e*.86*(1-(1-c/7)**1.25),a=(c,h)=>{let f=s(o(c));return t([-f,f,f,-f][h],o(c),[-f,-f,f,f][h])};for(let c=0;c<7;c++)for(let h=0;h<4;h++){let f=a(c,h),u=a(c+1,h),m=a(c,(h+1)%4),x=a(c+1,(h+1)%4);Re(n,f,u,.11,Yr(n,i)),n.line(f,u,i,0,1.2).line(u,x,i).line(f,x,i,0,.7).line(m,u,i,0,.7)}for(let c=0;c<4;c++)n.line(a(7,c),t(0,e,0),i);let l=[];for(let[c,h]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let u=t(f*h,e*c,0);n.line(t(f*.4,e*c+.7,0),u,i).line(t(f*.6,e*c-.1,0),u,i),l.push(t(f*h,e*c-.6,0)),n.line(u,l[l.length-1],i)}return l}function Ks(n,t,e,i,s,r,o,a){let l=t;for(let c=1;c<=s;c++){let h=c/s,f=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h-i*4*h*(1-h),t[2]+(e[2]-t[2])*h];n.line(l,f,r,o,a),l=f}}function bl(n,t,e,i,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=h=>r.map(([f,u,m])=>t(h*u*e,m*e,f*e)),a=o(1),l=o(-1),c=r.map(([h,f])=>t(0,(.05+(h>2.5?.5:0))*e,h*e*.92));n.fc=(i.S||{}).hull||i.ink;for(let h=0;h<4;h++)n.quad(a[h],a[h+1],c[h+1],c[h],s).quad(l[h],l[h+1],c[h+1],c[h],s).quad(a[h],a[h+1],l[h+1],l[h],s);n.fc=null;for(let h of[a,l,c])n.poly(h,i.ink,!1,s,1.1);for(let h=0;h<4;h++)n.line(a[h],c[h],i.ink,s).line(l[h],c[h],i.ink,s);n.line(a[0],l[0],i.ink,s),we(n,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,i.ink,s),n.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),i.ink,s).line(t(0,4.6*e,.9*e),c[4],i.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),i.dim,s)}function op(n,t,e,i,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)n.line(t((r-e/2)*i,0,(o-e/2)*i),t((r-e/2)*i,e*i,(o-e/2)*i),s,0,1.2),o&&(n.line(t(-e/2*i,o*i,(r-e/2)*i),t(e/2*i,o*i,(r-e/2)*i),s,0,1.2),n.line(t((r-e/2)*i,o*i,-e/2*i),t((r-e/2)*i,o*i,e/2*i),s,0,1.2))}function ap(n,t,e,i){for(let s of[-2.2,2.2])for(let r of[-1,1])n.line(t(s,0,r),t(s,2.6,0),e,0,1.3);n.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])n.line(t(s+r,2.6,0),t(s+r,.5,0),i);we(n,t,s,.46,0,.5,.05,.2,e)}}function cp(n,t,e){for(let i of[-.35,.35])n.line(t(i,0,-1.4),t(i,2.1,-.6),e).line(t(i,2.1,-.6),t(i,2.1,0),e).line(t(i,2.1,0),t(i,.3,3),e,0,1.3).line(t(i,.3,3),t(i,.25,3.6),e,0,1.3).line(t(i,0,0),t(i,2.1,0),e).line(t(i,2.8,-.6),t(i,2.8,0),e).line(t(i,2.1,-.6),t(i,2.8,-.6),e).line(t(i,2.8,0),t(i,2.1,0),e);for(let i=1;i<7;i++)n.line(t(-.35,i*.3,-1.4+i*.114),t(.35,i*.3,-1.4+i*.114),e);n.fc=Yr(n,e),n.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),n.fc=null}function Al(n,t,e,i,s){let l=(c,h)=>[[-8.4,c,h],[8.4,c,h]];for(let c of[-1.35,1.35]){for(let h of[.6,1.5,2.5,3.1])n(t(...l(h,c)[0]),t(...l(h,c)[1]),e,h===3.1||h===.6?1.5:.9,0);for(let h=0;h<=8;h++){let f=-8.4+h*8.4/4;n(t(f,h%8?1.5:.6,c),t(f,h%8?2.5:3.1,c),h%8?i:e,1.2,h%8?s:0)}for(let h of[-4.2,4.2])n(t(h-.6,.6,c),t(h-.6,2.6,c),e,1,0),n(t(h+.6,.6,c),t(h+.6,2.6,c),e,1,0);for(let h of[-6,6])for(let f=0;f<10;f++)n(t(h+Math.cos(f/10*Hn)*.42,.42+Math.sin(f/10*Hn)*.42,c),t(h+Math.cos((f+1)/10*Hn)*.42,.42+Math.sin((f+1)/10*Hn)*.42,c),e,.9,0)}for(let c of[-8.4,8.4])for(let h of[.6,1.4,2.6,3.1])n(t(c,h,-1.35),t(c,h,1.35),e,1.2,0)}function Sl(n,t,e,i){let s=e.S||{},r=1.35,o=8.4,a=s.train||e.ink,l=(c,h,f,u,m,x,T)=>ye(n,[t(h,u,c),t(f,u,c),t(f,m,c),t(h,m,c)],x,i,T);on(n,a,()=>{for(let[c,h,f,u]of[[[-o,.6,r],[o,.6,r],[o,3.1,r],[-o,3.1,r]],[[-o,.6,-r],[o,.6,-r],[o,3.1,-r],[-o,3.1,-r]],[[-o,.6,-r],[-o,.6,r],[-o,3.1,r],[-o,3.1,-r]],[[o,.6,-r],[o,.6,r],[o,3.1,r],[o,3.1,-r]],[[-o,.6,-r],[o,.6,-r],[o,.6,r],[-o,.6,r]]])n.quad(t(...c),t(...h),t(...f),t(...u))}),on(n,s.trainTop||e.dim,()=>n.quad(t(-o,3.12,-r),t(o,3.12,-r),t(o,3.12,r),t(-o,3.12,r)));for(let c of[1,-1]){let h=c*(r+.03);l(h,-o,o,.95,1.2,e.warm);for(let f=0;f<8;f++){let u=-o+f*o/4;l(h,u+.25,u+o/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])l(h+c*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])ji(n,(u,m)=>t(f+u,.42+m,h),.42,10,s.tire||e.bg);ye(n,[t(c*(o+.03),1.5,-1.1),t(c*(o+.03),1.5,1.1),t(c*(o+.03),2.6,1.1),t(c*(o+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])ji(n,(u,m)=>t(c*(o+.04),1.05+m,f+u),.16,8,s.light||e.lamp,i,1)}}var Di=Math.PI*2,lp=56,$i=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);function N2(n){let t=new Map,e=(f,u,m)=>{let x=f===5||f===7?"all"+f:Math.floor(u/lp)+","+Math.floor(m/lp),T=t.get(x);return T||(T=new ke,T.box3=new Ri,T.all=x[0]==="a",T.sky=f===5,t.set(x,T)),T},i=new rt,{p:s,pg:r,a:o,b:a,c:l,g:c}=n,h=Object.keys(n).filter(f=>f!=="p"&&!["a","b","c"].includes(f)&&Array.isArray(n[f])&&s.length&&n[f].length===s.length);for(let f=0;f<r.length;f+=3){let u=f*3,m=e(r[f],(s[u]+s[u+3]+s[u+6])/3,(s[u+2]+s[u+5]+s[u+8])/3);for(let x=0;x<9;x++)m.p.push(s[u+x]);for(let x of h)for(let T=0;T<9;T++)m[x].push(n[x][u+T]);m.pg.push(r[f],r[f],r[f]);for(let x=0;x<9;x+=3)m.box3.expandByPoint(i.set(s[u+x],s[u+x+1],s[u+x+2]))}for(let f=0;f<o.length;f+=3){let u=f/3*2,m=e(c[u],(o[f]+a[f])/2,(o[f+2]+a[f+2])/2);m.a.push(o[f],o[f+1],o[f+2]),m.b.push(a[f],a[f+1],a[f+2]),m.c.push(l[f],l[f+1],l[f+2]),m.g.push(c[u],c[u+1]),m.box3.expandByPoint(i.set(o[f],o[f+1],o[f+2])).expandByPoint(i.set(a[f],a[f+1],a[f+2]))}return[...t.values()]}var Yu=class{constructor(t){let e=new ke,i=[0,-999,0];for(let r=0;r<t;r++)e.tri(i,i,i);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(Xo);this.mesh.frustumCulled=!1,this.mesh.material.side=Pe,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,i){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,o=this.c.array,a=this.fc,l=this.glow?2:0;for(let c=0;c<3;c++)r[s+c]=t[c],r[s+3+c]=e[c],r[s+6+c]=i[c],o[s+c]=o[s+3+c]=o[s+6+c]=a[c]+l;return this}quad(t,e,i,s){return this.tri(t,e,i).tri(t,i,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function hp(n,t={}){let e=n.pal,i=new Qe,s=[],r=[],o=new Vr(14e3),a=new Yu(9e3),l=[0,0,0,0,0,He?7:1,1,1],c=()=>{Be.uBg.value.setRGB(...e.bg,ms),Be.uTop.value.setRGB(...e.top,ms),Be.uFog.value=e.fog,Be.uDay.value=e.day};c(),i.add(ep());let h=(A,U,O)=>{for(let V of N2(A.sort())){let X=V.mesh(Object.assign({still:1},O)),q=V.box3.getBoundingSphere(new xs);q.radius+=3;for(let H of X.children)H.material.side=Pe,V.sky&&(H.material.uniforms.uFog={value:4e-4}),!V.all&&(H.geometry.boundingSphere=q,H.frustumCulled=!0);i.add(X),V.all?n.water==null&&r.push(X):s.push({G:X,s:q,far:U})}},f=e.reach||3.6/e.fog;h(n.frame,f),n.fine&&h(n.fine,e.fine||90),n.weed&&h(n.weed,f,{sway:n.weedBase});let u=(n.mills||[]).map(A=>{let U=A.frame.sort().mesh();return U.lines.material.side=Pe,U.position.set(A.x,A.y,A.z),U.rotation.order="YXZ",U.rotation.y=A.yaw||0,i.add(U),{G:U,m:A}});o.mesh.material.side=Pe,i.add(o.mesh,a.root);let m=A=>{a.glow=1,A(),a.glow=0},x={tri:(...A)=>(m(()=>a.tri(...A)),x),quad:(...A)=>(m(()=>a.quad(...A)),x),get fc(){return a.fc},set fc(A){a.fc=A},line(){return x},poly(){return x}},T=(A,U,O,V)=>o.line(A,U,O,V),y=(A,U,O,V,X)=>{let q=A(U,0);for(let H=1;H<=O;H++){let G=H/O*Di,I=A(Math.cos(G)*U,Math.sin(G)*U);T(q,I,V,X),q=I}},d=(A,U,O)=>(V,X,q)=>[A+V,U+(q||0),O+X],p=(A,U,O,V)=>{let X=Math.cos(V),q=Math.sin(V);return(H,G,I)=>[A+H*X+(I||0)*q,U+G,O-H*q+(I||0)*X]};function S(A,U,O,V){let X=A.wake==null?1:A.wake,q=$i(e.bg,A.col||e.lamp,.25+.75*X),H=A.y+(A.float?0:1.2)+2.6*O,G=.42+.06*Math.sin(V*2+U),I=E=>(z,L)=>[A.x+z*Math.cos(E),H+L,A.z+z*Math.sin(E)],M=.9+4*X+O*34;on(x,q,()=>{let E=G*.86,z=L=>[A.x+Math.cos(V*.5+L*Di/6)*E,H,A.z+Math.sin(V*.5+L*Di/6)*E];for(let L=0;L<6;L++)x.tri(z(L),z(L+1),[A.x,H+G*1.25,A.z]).tri(z(L),z(L+1),[A.x,H-G*1.25,A.z])});{let E=1.3+.5*(V*.5%1);mi(x,d(A.x,A.y+(A.float?-1:.1),A.z),E-.07,E+.07,0,24,q)}if(Re(x,[A.x,H+G*1.25,A.z],[A.x,H+M,A.z],.05+.13*O,$i(e.bg,q,.35+.65*O),0,6),!!He){for(let E=0;E<3;E++)y(I(V*.5+E*Di/6),G,14,q,1.8);y(d(A.x,A.y+(A.float?-1:.1),A.z),1.3+.5*(V*.5%1),20,q,1);for(let[E,z]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])T([A.x+E,H+.6,A.z+z],[A.x+E,H+M,A.z+z],$i(e.bg,q,.35+.65*O),1+O)}}function w(A,U,O){let V=$i(e.S&&e.S.gate||e.ink,e.lamp,U),X=A.up?d(A.x,A.y,A.z):p(A.x,A.y+A.r*.96,A.z,A.yaw),q=U>.5?x:a;mi(q,X,A.r*.93,A.r*1.03,.5,40,V);for(let H=0;H<12;H++){let G=H/12*Di+O*(.1+U*.5),I=(M,E)=>X(Math.cos(G+E)*M,Math.sin(G+E)*M);ye(q,[I(A.r*1.06,-.05),I(A.r*1.16,0),I(A.r*1.06,.05)],V)}if(U>.05)for(let H=0;H<5;H++){let G=A.r*.92*((H/5+O*.12)%1);mi(x,X,Math.max(0,G-.05),G,0,30,$i(e.bg,V,U))}if(He){for(let H=0;H<3;H++)y(X,A.r*(1-H*.07),40,V,1.6-H*.3);for(let H=0;H<12;H++){let G=H/12*Di+O*(.1+U*.5),I=Math.cos(G),M=Math.sin(G);T(X(I*A.r,M*A.r),X(I*A.r*1.12,M*A.r*1.12),V,1.6)}if(U>.05)for(let H=0;H<5;H++)y(X,A.r*((H/5+O*.12)%1),30,$i(e.bg,V,U),.9)}}let b=t.props===!1?[]:n.props.map(A=>{let U=new ke,O=A.col||e.lamp;if(A.r){let X=(q,H)=>{let G=Math.PI*q/6,I=Di*H/10;return[Math.sin(G)*Math.cos(I)*A.r,Math.cos(G)*A.r,Math.sin(G)*Math.sin(I)*A.r]};U.fc=O;for(let q=0;q<6;q++)for(let H=0;H<10;H++)U.quad(X(q,H),X(q,H+1),X(q+1,H+1),X(q+1,H));for(let q of[(H,G)=>[H,G,0],(H,G)=>[0,H,G],(H,G)=>[H,0,G]])U.ring(q,A.r*1.005,16,O,0,1.2)}else if(A.cone)U.tube(0,-A.hy,0,A.hx*1.2,.03,A.hy*2,8,O,{w:1.1}).ring((X,q)=>[X,-A.hy*.1,q],A.hx*.7,8,O,0,1.4);else if(U.fc=O,U.box(0,-A.hy,0,A.hx*2,A.hy*2,A.hz*2,0,O,{w:1.2}),A.hx>.3)for(let X of[A.hz,-A.hz])U.line([-A.hx,-A.hy,X],[A.hx,A.hy,X],O);let V=U.sort().mesh();return V.lines.material.side=Pe,V.matrixAutoUpdate=!1,i.add(V),V}),v=new En,g=new rt,R=new rt(1,1,1);function N(A,U){if(A.r)U.matrix.compose(g.set(...A.c),v.set(...A.rot),R);else{let[O,V,X,q]=n.P.basis(A);U.matrix.set(O[0],V[0],X[0],q[0],O[1],V[1],X[1],q[1],O[2],V[2],X[2],q[2],0,0,0,1)}U.matrixWorldNeedsUpdate=!0}let _=(A,U,O)=>Math.abs(A-C.x)+Math.abs(U-C.z)<O,C=new rt;function P(A,U){let O=U*(A.v||.06),V=(A.x||0)+Math.cos(O)*A.r,X=(A.z||0)+Math.sin(O)*A.r,q=A.y+Math.sin(U*.2)*3,H=A.k||1,G=Math.cos(-O),I=Math.sin(-O),M=($,st,ct)=>[V+$*G+ct*I,q+st,X-$*I+ct*G],E=16,z=$=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+$*.94)),.75)*(1-$*.45),L=$=>H*Math.sin(U*.9-$*3)*1.2*$*$,D=19*H,k=e.S&&e.S.whale||e.whale,j=e.S&&e.S.belly||e.whale,K=null;for(let $=0;$<=E;$++){let st=$/E,ct=D*(.45-st),ot=Math.max(.12,z(st)),dt=[];for(let ft=0;ft<12;ft++){let vt=ft/12*Di;dt.push(M(Math.cos(vt)*ot,Math.sin(vt)*ot*.86+L(st),ct))}if(K)for(let ft=0;ft<12;ft++){a.fc=ft>6&&ft<11?j:k;let vt=(ft+1)%12;a.quad(K[ft],K[vt],dt[vt],dt[ft])}if(He)for(let ft=0;ft<12;ft++)T(dt[ft],dt[(ft+1)%12],e.whale,.8),K&&ft%2===0&&T(K[ft],dt[ft],e.whale,1);K=dt}let Y=L(1),tt=Y+Math.sin(U*.9-3.4)*1.3*H,J=-D*.55;a.fc=k;for(let $ of[1,-1]){let st=Math.sin(U*.7)*.8;if(a.quad(M(0,Y,J),M($*3.4*H,tt,J-2.6*H),M($*2.6*H,tt,J-1.6*H),M(0,tt*.6+Y*.4,J-1.2*H)).quad(M($*2.2*H,-1*H,D*.2),M($*5.6*H,(-2+st)*H,D*.05),M($*4.6*H,(-2+st)*H,-D*.03),M($*2.2*H,-1*H,D*.1)),!He)continue;o.poly([M(0,Y,J),M($*3.4*H,tt,J-2.6*H),M($*2.6*H,tt,J-1.6*H),M(0,tt*.6+Y*.4,J-1.2*H)],e.whale,0,1.2);let ct=Math.sin(U*.7)*.8;o.poly([M($*2.2*H,-1*H,D*.2),M($*5.6*H,(-2+ct)*H,D*.05),M($*4.6*H,(-2+ct)*H,-D*.03),M($*2.2*H,-1*H,D*.1)],e.whale,0,1.2)}}function B(A,U){let O=.5+.5*Math.sin(U*1.3+A.p),V=A.y+Math.sin(U*.4+A.p)*1.2,X=A.r*(.86+.2*O),q=A.r*(.95-.25*O),H=e.jelly,G=[[1,0],[.82,.5],[.45,.85],[0,1]],I=(M,E)=>{let z=E/14*Di;return[A.x+Math.cos(z)*X*G[M][0],V+q*G[M][1],A.z+Math.sin(z)*X*G[M][0]]};if(on(x,H,()=>{for(let M=0;M<3;M++){a.fc=$i(e.bg,H,.5+M*.18);for(let E=0;E<14;E++)x.quad(I(M,E),I(M,E+1),I(M+1,E+1),I(M+1,E))}}),He)for(let[M,E]of[[1,0],[.82,.5],[.45,.85]])y(d(A.x,V+q*E,A.z),X*M,14,H,1);for(let M=0;M<7;M++){let E=M/7*Di,z=Math.cos(E),L=Math.sin(E);He&&o.poly([[A.x,V+q,A.z],[A.x+z*X*.45,V+q*.85,A.z+L*X*.45],[A.x+z*X*.82,V+q*.5,A.z+L*X*.82],[A.x+z*X,V,A.z+L*X]],H,0,.8);let D=[];for(let k=0;k<=5;k++)D.push([A.x+z*X*(1-k*.1)+Math.sin(U*1.1+k+M)*.12*k,V-k*A.r*.5,A.z+L*X*(1-k*.1)+Math.cos(U*.9+k+M)*.12*k]);o.poly(D,$i(e.bg,H,.7),0,He?.6:1.6)}}function F(A,U){for(let O=0;O<A.n;O++){let V=A.a+U*A.v+O*.09+Math.sin(O*7)*.05,X=A.r+Math.sin(O*3.7)*1.8,q=(A.x||0)+Math.cos(V)*X,H=(A.z||0)+Math.sin(V)*X,G=A.y+Math.sin(O*5.1)*1.4+Math.sin(U+O)*.2,I=-Math.sin(V),M=Math.cos(V),E=.38,z=Math.sin(U*9+O)*.12,L=(D,k,j)=>[q+I*D+Math.cos(V)*j,G+k,H+M*D+Math.sin(V)*j];if(!He){let D=L(E,0,0),k=L(0,.17,0),j=L(0,-.17,0),K=L(-E*.7,0,z);a.fc=O%5?e.fish:e.warm;for(let Y of[.07,-.07]){let tt=L(.05,0,Y);a.tri(D,k,tt).tri(k,K,tt).tri(K,j,tt).tri(j,D,tt)}a.tri(K,L(-E*1.2,.15,z*2),L(-E*1.2,-.15,z*2));continue}o.poly([L(E,0,0),L(0,.16,0),L(-E*.7,0,z),L(-E*1.2,.15,z*2),L(-E*1.2,-.15,z*2),L(-E*.7,0,z),L(0,-.16,0),L(E,0,0)],e.fish,0,1)}}return{root:i,live:o,parts:s,lit:l,tick(A,U,O,V,X,q=A){c(),Be.uT.value=A,C.copy(O.position);let H=Math.min(1,U*1.6);for(let I=0;I<3;I++)l[I+1]+=((V.includes(I)?1:0)-l[I+1])*H;let G=V.length>0;l[4]+=((G||!n.lights.length?1:0)-l[4])*H,Be.uLit.value=l;for(let I of s)I.G.visible=X?I.far>95:C.distanceTo(I.s.center)-I.s.radius<I.far;for(let I of r)I.visible=!X;for(let{G:I,m:M}of u)I.rotation.z=A*(M.v||.5);n.tick&&n.tick(A,U),o.begin(),a.begin(),n.lights.forEach((I,M)=>S(I,M,l[M+1],A)),n.gate&&!n.gate.hide&&w(n.gate,l[4],A);for(let I of n.rings||[])if(_(I.x,I.z,160)){let M=p(I.x,I.y,I.z,I.yaw);for(let E=0;E<3;E++){let z=I.r*(1-.12*((A*.8+E/3)%1));mi(x,M,z-.06,z,E?0:.16,28,e.lamp)}if(He)for(let E=0;E<3;E++)y(M,I.r*(1-.12*((A*.8+E/3)%1)),26,e.lamp,1.4)}if(b.forEach((I,M)=>{let E=n.props[M];I.visible=_(E.c[0],E.c[2],110),I.visible&&N(E,I)}),n.whale)for(let I of[].concat(n.whale))P(I,A);for(let I of n.jelly||[])_(I.x,I.z,110)&&B(I,A);for(let I of n.fish||[])F(I,A);n.draw&&n.draw(o,q,e,{ring:y,flat:d,face:p,near:_,mix:$i,fill:a,shine:x,dev:He}),o.end(),a.end()},dispose(){i.traverse(A=>{A.geometry&&A.geometry.dispose(),A.material&&A.material.dispose()}),i.removeFromParent()}}}var $n={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6},fp=n=>({who:n,list:[],fx:[],last:new Map}),up=(n,t,e,i)=>{let s=n.echo,r=t.pushT,o=n.t,a=r!=null&&o-r<$n.TOGETHER;t.pushT=o;let l=Math.min($n.PUSH,$n.MAX/t.mass),c=$n.LIFT*l/$n.PUSH;t.heavy&&(a?(l=$n.HEAVY,c=0,t.pushT=null):(l=.05,c=0)),t.body.applyImpulse({x:e[0]*l*t.mass,y:c*t.mass,z:e[1]*l*t.mass},!0),s.fx.push({o:t,t:o,late:i,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}),n.ev.push({type:i?"echo":"push",v:{o:t,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}})};function dp(n,t,e,i){let s=n.echo,r=n.t,o=Math.hypot(e.x,e.z);s.fx=s.fx.filter(f=>r-f.t<.9);for(let f of s.list.filter(u=>r>=u.t))up(n,f.o,f.d,!0);if(s.list=s.list.filter(f=>r<f.t),o<.3||t.v<$n.SPEED)return;let a=e.x/o,l=e.z/o,c=null,h=1e9;for(let f of n.w.P.props){if(f.ride)continue;let u=f.c[0]-t.x,m=f.c[2]-t.z,x=f.c[1]-t.y,T=f.r||Math.max(f.hx,f.hz),y=u*a+m*l,d=Math.abs(u*l-m*a);x<-1||x>2.6||y<=0||y-T>$n.REACH||d>T+.5||r-(s.last.has(f)?s.last.get(f):-9)<$n.REST||y<h&&(h=y,c=f)}if(c){s.last.set(c,r);let f=[a,l];up(n,c,f,!1),s.list.push({o:c,d:f,t:r+$n.DELAY})}}function pp(n){let t=new Qe,e=new Io(.86,1,40),i=[],s=new rt;t.visible=!!n.echo;let r=o=>i[o]||(i[o]=(()=>{let a=new De(e,new vs({transparent:!0,depthWrite:!1,side:Pe}));return a.layers.set(1),a.renderOrder=3,t.add(a),a})());return{root:t,tick(o){if(!n.echo)return;let a=0,l=(c,h,f,u)=>{let m=r(a++),x=c.r||Math.max(c.hx,c.hy,c.hz);m.visible=!0,m.position.set(...c.c),m.quaternion.copy(o.quaternion),m.scale.setScalar(x*h),m.material.opacity=f,m.material.color.set(u)};for(let c of n.echo.list){let h=1-(c.t-n.t)/$n.DELAY;l(c.o,3-1.7*h,.25+.55*h,"#3f7bff")}for(let c of n.echo.fx){let h=(n.t-c.t)/.9;l(c.o,1.2+(c.both?6:c.no?.6:2.6)*h,.9*(1-h),c.both?"#ffffff":c.no?"#8a93a8":"#7fb0ff")}for(;a<i.length;a++)i[a].visible=!1},dispose(){e.dispose();for(let o of i)o.material.dispose();t.removeFromParent()}}}var Vn=(n,t,e)=>Math.max(t,Math.min(e,n)),mp=n=>Math.atan2(Math.sin(n),Math.cos(n)),xp=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],gi=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ko=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ts=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},Gn=n=>({x:n[0],y:n[1],z:n[2]}),xi=n=>[n.x,n.y,n.z],es={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}},F2=55;function U2(n,t){if(n.rides)return n.rides;let e=n.mode==="swim"?null:n.sound==="tria"?"tria":"real",i=Object.keys(es).find(x=>es[x].world===e);if(t||!i)return[];let s=es[i],r=n.P,o=n.start,a=[],l=Math.sin(o.yaw),c=Math.cos(o.yaw),h=Math.hypot(s.half[0],s.half[2])+.25,f=s.side,u=n.W?n.W.L:0,m=n.W?n.W.near(o.x,o.z).s:0;for(let x of[6,.32*u,.64*u]){let T=null;for(let y=0;y<160&&!T;y++){let d=m+x+(y>>3)*2,p=n.W?n.W.at(d%u):[o.x+l*x,o.z+c*x],S=n.W?p.yaw:o.yaw,w=(y&1?-1:1)*(f+(y>>1&3)*.8),b=p[0]+Math.cos(S)*w,v=p[1]-Math.sin(S)*w;k2(r,b,v,h,n.water)&&!a.some(g=>Math.hypot(g.x-b,g.z-v)<25)&&(T={kind:i,x:b,z:v,yaw:S})}if(T&&a.push(T),!n.W)break}return a}var O2=(n,t,e,i,s,r)=>{let o={x:t,y:e,z:i};return!n.push(o,s,r,.05)&&!n.props.some(a=>Math.hypot(a.c[0]-t,a.c[2]-i)<s+a.R&&Math.abs(a.c[1]-e)<r+a.R)};function k2(n,t,e,i,s){let r=n.at(t,e);if(s!=null&&r<s+.4||Math.abs(n.floor(t,e,9e3,0)-r)>.05)return!1;for(let o=0;o<8;o++){let a=o/8*6.283;if(Math.abs(n.at(t+Math.cos(a)*i,e+Math.sin(a)*i)-r)>i*.1)return!1}return O2(n,t,r,e,i,2)}function vp(n,t){let e=U2(n,t).map((i,s)=>{let r=es[i.kind],[o,a,l]=r.half,c=n.P.at(i.x,i.z);return Object.assign(n.P.box(i.x,c,i.z,o,a,l,i.yaw,{mass:r.mass,fric:.7,bounce:.05}),{ride:i.kind,K:r,paint:s,spin:0,steer:0})});if(e.length){n.props=n.P.props.filter(i=>!i.ride),n.lamps=[...n.lamps||[]];for(let i of e)n.lamps.push(i.lamp=[9e4,0,9e4])}return n.vehicles=e,e}function qu(n){let t=n.b;if(n.ride)return null;let e=null,i=9;for(let s of n.w.vehicles||[]){let r=Math.hypot(s.c[0]-t.x,s.c[2]-t.z),o=s.c[1]-t.y-s.K.half[1];r<s.K.reach&&Math.abs(o)<1&&r<i&&n.w.P.basis(s)[1][1]>.5&&(i=r,e=s)}return e}var yp=(n,t,e)=>{let[i,s,r]=t.K.half,o=t.K.clear||0,a=t.body.collider(0);a.setShape(new n.R.Cuboid(i,s-(e?o/2:0),r)),a.setTranslationWrtParent({x:0,y:e?o/2:0,z:0})};function H2(n,t){let e=n.space,i=n.b,s=t.K,r=e.R;if(n.ride||i.air)return!1;let o=e.mass?e.mass():F2,a=n.ride={o:t,K:s,man:o,t:0,from:[i.x,i.y,i.z],stuck:0,back:0,off:!1,wet:0,ground:0,safe:null,safeT:0,acc:0,side:0,v:Math.hypot(i.vx,i.vz),yaw:i.yaw};e.me.setEnabled(!1),yp(e,t,!0),t.body.enableCcd(!0),t.body.setAdditionalSolverIterations(4);let l=s.deck!=null?s.deck+.25:s.seat[1]+.05,c=s.deck!=null?1.5:.85,h=.24;return a.rider=e.W.createCollider(r.ColliderDesc.capsule(c/2-h,h).setTranslation(0,l+c/2,s.deck!=null?0:s.seat[2]).setMass(0).setFriction(.1).setRestitution(0).setCollisionGroups(2<<16|3),t.body),t.body.setAdditionalMassProperties(o,{x:0,y:s.deck!=null?.35:.1,z:0},{x:o*.2,y:o*.08,z:o*.2},{x:0,y:0,z:0,w:1},!0),t.body.setLinvel({x:i.vx,y:0,z:i.vz},!0),e.seat=t,e.on=null,e.drive=f=>W2(n,a,f),i.ride=null,!0}function G2(n,t,e){let i=n.space,s=n.w,[r,,o,a]=s.P.basis(t),l=ts([o[0],0,o[2]]),c=[l[2],0,-l[0]],[h,f,u]=e.half,m=a[1]-f-(n.ride.wet||e.hover?.5:0),x=n.b.mode==="bike"?.5:.36,T=new i.R.Capsule(.35,x-.02),y={x:0,y:0,z:0,w:1};for(let[d,p]of[[c,h+x+.12],[c,-h-x-.12],[l,-u-x-.12],[l,u+x+.12]])for(let S of[0,.7,-.7]){let w=d===c?l:c,b=a[0]+d[0]*p+w[0]*S,v=a[2]+d[2]*p+w[2]*S,g=s.P.floor(b,v,m+.3,.42);if(Math.abs(g-m)>.75||s.water!=null&&g<s.water+.05)continue;let R={x:b,y:g+.45+.35+x,z:v},N=P=>P.parent()!==t.body;if(i.W.intersectionWithShape(R,y,T,void 0,void 0,void 0,i.me,N))continue;let _={x:a[0],y:a[1]+.6,z:a[2]},C={x:R.x-_.x,y:R.y-_.y,z:R.z-_.z};if(!i.W.castRay(new i.R.Ray(_,C),1,!0,void 0,void 0,void 0,i.me,N))return[b,g,v]}return null}function V2(n,t){let e=n.ride,i=n.space,s=n.b;if(!e)return!1;let{o:r,K:o}=e,a=G2(n,r,o);if(!a){if(!t)return!1;a=[r.c[0],r.c[1]+o.half[1]+.05,r.c[2]]}return i.W.removeCollider(e.rider,!0),r.body.setAdditionalMass(0,!0),yp(i,r,!1),r.lamp&&(r.lamp[0]=r.lamp[2]=9e4),r.steer=0,i.drive=null,i.seat=null,n.ride=null,s.ride=null,s.bank=s.tilt=s.slope=0,i.me.setEnabled(!0),[s.x,s.y,s.z]=a,i.move(s,!0),s.vx=s.vy=s.vz=s.v=0,s.yaw=El(n,r),s.air=!1,s.safe=[...a],s.next=null,!0}var El=(n,t)=>{let e=n.w.P.basis(t)[2];return Math.atan2(e[0],e[2])},X2={x:0,y:-1,z:0};function W2(n,t,e){let{o:i,K:s}=t,r=n.space,o=n.w,a=i.body,l=xi(a.translation()),c=Object.values(a.rotation()),[h,f,u]=o.P.basis({rot:c,c:l}),m=xi(a.linvel()),x=xi(a.angvel()),T=a.mass(),y=o.P.g;a.wakeUp();let d=s.wheels.length,p=s.half[1],S=-p+(s.clear||0),w=s.clear+s.rest,b=y/s.sag/d,v=2*.55*Math.sqrt(y/s.sag)/d,g=s.grip,R=i.steer,N=0,_=0,C=[0,0,0],P=[];for(let[E,z]of s.wheels){let L=[0,1,2].map($=>l[$]+h[$]*E+f[$]*S+u[$]*z),D=.3,k=r.W.castRayAndGetNormal(new r.R.Ray({x:L[0],y:L[1]+D,z:L[2]},X2),D+w+.5,!0,void 0,void 0,void 0,r.me,$=>$.parent()!==a),j=k?L[1]+D-k.timeOfImpact:-1e3,K=k?xi(k.normal):[0,1,0];K[1]<.4&&(K=[0,1,0]),s.hover&&o.water!=null&&j<o.water&&(j=o.water,K=[0,1,0],_++);let Y=w-(L[1]-j);if(Y<=0)continue;let tt=xi(a.velocityAtPoint(Gn(L))),J=Vn(b*Math.min(Y,w+.1)-v*gi(tt,K),0,3.5*y/d)*T;a.applyImpulseAtPoint(Gn(K.map($=>$*J*e)),Gn(L),!0),N+=J;for(let $=0;$<3;$++)C[$]+=K[$]*J;P.push([z,J,K,tt,L])}t.ground=P.length/d,t.wet=_;let B=N>0?ts(C):[0,1,0],F=ts(xp(u,B,-gi(u,B))),A=gi(m,F);if(N>0){let E=Vn((t.want-A)*4+y*F[1],-(t.stop?s.brake:t.want<.1?1.6:s.brake),t.want<0?s.brake:s.acc),z=Vn(E*T,-N*.9,N*.9),L=F.map(D=>D*z*e);a.applyImpulse(Gn(L),!0),t.push=z}if(s.hover){let E=ts(Ko(B,F)),z=gi(m,E),L=g*y*e*t.ground;a.applyImpulse(Gn(E.map(k=>k*Vn(-z*e*3,-L,L)*T)),!0);let D=1-Math.exp(-e*4);a.setAngvel(Gn([0,1,2].map(k=>x[k]*(1-e*1.5)+f[k]*(t.turn-gi(x,f))*D)),!0),a.setAngvel(Gn(xi(a.angvel()).map(k=>Vn(k,-4,4))),!0);return}for(let[E,z,L,,D]of P){let k=E>0?R:0,j=ts([0,1,2].map(ct=>u[ct]*Math.cos(k)+h[ct]*Math.sin(k))),K=ts(Ko(L,j)),Y=[D[0],l[1]-.12,D[2]],tt=xi(a.velocityAtPoint(Gn(Y))),J=gi(tt,K),$=z*g*e,st=Vn(-J*T/d*.35,-$,$);a.applyImpulseAtPoint(Gn(K.map(ct=>ct*st)),Gn(Y),!0)}let U=xi(a.angvel()),O=N>0?Vn(Math.atan(A*gi(U,B)/y),-.6,.6):0,V=ts(Ko([0,1,0],u)),X=ts(Ko(u,V)),q=[0,1,2].map(E=>X[E]*Math.cos(O)+V[E]*Math.sin(O)),H=gi(Ko(f,q),u),G=gi(U,u),I=(H*90-G*17)*e,M=N>0?0:(-gi(U,h)*3+u[1]*6)*e;a.setAngvel(Gn([0,1,2].map(E=>U[E]+u[E]*I+h[E]*M)),!0),i.spin+=A*e/.22}function Mp(n,t,e){let i=n.ride,{o:s,K:r}=i,o=n.b,a=n.space,l=n.w,c=(B,F)=>n.ev.push({type:B,v:F});i.t+=e;let h=Math.min(1,Math.hypot(t.x,t.z)),f=El(n,s),u=xi(s.body.linvel()),m=Math.hypot(u[0],u[2]);if(i.off&&(i.offT+=e,m<1.2||i.offT>6)){let B=V2(n);if(c(B?"off":"noexit",s),B)return;i.off=!1}let x=i.off?0:h;i.stop=i.off||t.hold;{let B=u[0]*Math.sin(f)+u[2]*Math.cos(f),F=x>.1?mp(Math.atan2(t.x,t.z)-f):0;i.want=0,i.turn=0;let A=0;if(x>.1&&!i.stop){i.stuck=i.back<=0&&Math.abs(B)<.35?i.stuck+e:0,i.stuck>.7&&(i.back=1.1,i.stuck=0),i.back-=e;let U=!r.hover&&(i.back>0||Math.abs(F)>2.3&&B<1.5),O=Math.min(.62,Math.atan(r.base*l.P.g*.55/Math.max(1,B*B)));A=Vn(F*1.1,-O,O)*(U?-1:1),i.turn=Vn(F*2.2,-1.3,1.3),i.want=U?-1.6:x*r.top*(Math.abs(F)>.9?.45:1),r.hover&&Math.abs(F)>1.6&&(i.want=0)}else i.back=i.stuck=0;s.steer+=Vn(A-s.steer,-3.2*e,3.2*e)}let T={x:o.x,y:o.y,z:o.z},y=a.go(o,{x:0,y:0,z:0,acc:0,air:0,soft:1},e);y.hit>1.2&&c("bump",y.hit);let d={x:s.c[0],y:s.c[1],z:s.c[2]};if(l.bound(d),Math.hypot(d.x-s.c[0],d.y-s.c[1],d.z-s.c[2])>1e-4){let B=ts([d.x-s.c[0],d.y-s.c[1],d.z-s.c[2]]),F=xi(s.body.linvel()),A=Math.min(0,gi(F,B));s.body.setTranslation(d,!0),s.body.setLinvel(Gn(xp(F,B,-A)),!0),s.c=[d.x,d.y,d.z]}let[p,S,w,b]=l.P.basis(s);if(i.ground===1&&S[1]>.8&&!i.wet&&(i.safeT+=e)>.5&&(i.safeT=0,i.safe=i.next||i.safe,i.next=[...b,f]),i.tip=S[1]<.35?(i.tip||0)+e:0,!r.hover&&l.water!=null&&b[1]-r.half[1]<l.water-.35||b[1]<-60||i.tip>1.2){let B=i.safe||i.next||[s.home.c[0],s.home.c[1],s.home.c[2],f];c("splash",{x:b[0],y:l.water,z:b[2]}),s.body.setTranslation({x:B[0],y:B[1]+.1,z:B[2]},!0),s.body.setRotation({x:0,y:Math.sin(B[3]/2),z:0,w:Math.cos(B[3]/2)},!0),s.body.setLinvel({x:0,y:0,z:0},!0),s.body.setAngvel({x:0,y:0,z:0},!0),i.next=null,i.tip=0}let v=B=>[0,1,2].map(F=>b[F]+p[F]*B[0]+S[F]*B[1]+w[F]*B[2]),g=r.half[1],R=Vn(i.t/.35,0,1),N=R*R*(3-2*R),_=v([0,r.deck!=null?r.deck:-g,0]),C=_.map((B,F)=>i.from[F]+(B-i.from[F])*N+(F===1&&r.deck!=null?.9*R*(1-R):0)),P=xi(s.body.linvel());[o.x,o.y,o.z]=C,[o.vx,o.vy,o.vz]=r.deck!=null?[0,0,0]:P;{let B=El(n,s),F=P[0]*Math.sin(B)+P[2]*Math.cos(B),A=1-Math.exp(-e/.15);i.acc+=((F-i.v)/e-i.acc)*A,i.side+=(F*mp(B-i.yaw)/e-i.side)*A,i.v=F,i.yaw=B}if(o.yaw=El(n,s),o.go=Math.hypot(...P),o.v=r.deck!=null?0:Math.hypot(P[0],P[2]),o.air=!1,o.coast=!0,o.dash=!1,o.acc=0,o.slope=w[1],o.pitch=Math.asin(Vn(w[1],-1,1)),o.tilt=o.pitch,o.bank=Math.asin(Vn(-p[1],-1,1)),a.me.setTranslation(Gn(C),!1),o.ride={kind:s.ride,k:N,t:i.t,acc:i.acc,side:i.side,up:S,x:p,z:w,seat:r.seat?v(r.seat):null,hands:r.hands?{L:v(gp(r,r.hands,s.steer,1)),R:v(gp(r,r.hands,s.steer,-1))}:null},s.lamp&&!l.pal.day){let B=v([0,.2,2.6]);s.lamp[0]=B[0],s.lamp[1]=B[1],s.lamp[2]=B[2]}}var Zs={scooter:.42},gp=(n,t,e,i)=>{let s=Math.cos(e),r=Math.sin(e),o=t[2]-Zs.scooter;return[t[0]*i*s+o*r,t[1],Zs.scooter-t[0]*i*r+o*s]};function _p(n){if(n.ride)return n.ride.off=!n.ride.off,n.ride.offT=0,n.ride.off?"stopping":"stay";let t=qu(n);return!t||!H2(n,t)?null:(n.ev.push({type:"ride",v:t}),"on")}var qr=Math.PI*2,Zo=Ge("#23262d"),Ts=Ge("#8b929c"),wp=Ge("#d9dee4"),Y2=Ge("#ff4a3a"),q2=Ge("#fff0c4"),bp={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(Ge),ferry:["#b98f5e","#8d9a76","#a5838c"].map(Ge)},Ap=(n,t)=>n.map(e=>e*t);function Xn(n,t,e,i=10,s=.6,r){n.fc=e,n.glow=!!r;let o=t.map(a=>Array.from({length:i},(l,c)=>{let h=(c+.5)/i*qr,f=Math.cos(h),u=Math.sin(h),m=Math.sign(f)*Math.abs(f)**s*a.a,x=Math.sign(u)*Math.abs(u)**s*a.b,T=a.u||[1,0,0],y=a.v||[0,1,0];return a.at.map((d,p)=>d+T[p]*m+y[p]*x)}));for(let a=0;a<o.length-1;a++)for(let l=0;l<i;l++)n.quad(o[a][l],o[a][(l+1)%i],o[a+1][(l+1)%i],o[a+1][l]);for(let[a,l]of[[o[0],t[0]],[o[o.length-1],t[t.length-1]]])for(let c=0;c<i;c++)n.tri(l.at,a[c],a[(c+1)%i]);return n.glow=!1,n}function ti(n,t,e,i,s,r=6,o){let a=e.map((T,y)=>T-t[y]),l=Math.hypot(...a)||1,c=a.map(T=>T/l),h=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]],u=Math.hypot(...f),m=f.map(T=>T/u),x=[c[1]*m[2]-c[2]*m[1],c[2]*m[0]-c[0]*m[2],c[0]*m[1]-c[1]*m[0]];return Xn(n,[{at:t,a:i,b:i,u:m,v:x},{at:e,a:i,b:i,u:m,v:x}],s,r,1,o)}function Qu(n,t,e,i,s,r=18,o){n.fc=s,n.glow=!!o;let a=(c,h,f)=>{let u=c/r*qr;return[f,Math.cos(u)*h,Math.sin(u)*h]},l=[[t,-e*.3],[t,e*.3],[t-i*.35,e*.5],[t-i,e*.42],[t-i,-e*.42],[t-i*.35,-e*.5]];for(let c=0;c<r;c++)for(let h=0;h<6;h++){let[f,u]=l[h],[m,x]=l[(h+1)%6];n.quad(a(c,f,u),a(c,m,x),a(c+1,m,x),a(c+1,f,u))}return n.glow=!1,n}var Q2={scooter(n){let t=new ke,e=new ke,i=new ke,s=es.scooter.half[1],r=h=>h-s,o=Ap(n,.62);Xn(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],Zo,10,.5);let a=[0,.3,.95];Xn(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:a},{at:[0,r(.45),.37],a:.2,b:.05,v:a},{at:[0,r(.7),.31],a:.19,b:.055,v:a},{at:[0,r(.86),.26],a:.1,b:.045,v:a}],n,12,.55),Xn(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],n,12,.6),Xn(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],Ge("#4a3a33"),12,.6);for(let h of[1,-1])ti(t,[h*.075,r(.3),-.3],[h*.075,r(.22),-.6],.028,Ts);Xn(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],Y2,8,.6,!0);for(let h of[1,-1])ti(t,[h*.09,r(.72),-.6],[h*.09,r(.74),-.88],.012,Ts,5);ti(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,Ts,5),ti(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,Ts,5);let l=h=>h-Zs.scooter;ti(e,[0,r(.86),l(.25)],[0,r(.99),l(.21)],.045,o,8);for(let h of[1,-1])ti(e,[0,r(.985),l(.21)],[h*.18,r(.985),l(.19)],.017,Ts),ti(e,[h*.18,r(.985),l(.19)],[h*.31,r(.965),l(.155)],.02,Zo),ti(e,[h*.2,r(.99),l(.2)],[h*.25,r(1.13),l(.23)],.007,Ts,5),Xn(e,[{at:[h*.26,r(1.17),l(.24)],a:.055,b:.036},{at:[h*.26,r(1.17),l(.215)],a:.055,b:.036}],Zo,8,.8),ti(e,[h*.075,r(.22),.64-Zs.scooter],[h*.07,r(.5),l(.48)],.022,Ts);Xn(e,[{at:[0,r(.93),l(.2)],a:.1,b:.06},{at:[0,r(.95),l(.3)],a:.1,b:.065},{at:[0,r(.94),l(.345)],a:.075,b:.05}],n,10,.75),Xn(e,[{at:[0,r(.94),l(.34)],a:.062,b:.042},{at:[0,r(.94),l(.362)],a:.05,b:.034}],q2,10,.9,!0),e.fc=n;let c=(h,f,u)=>[u,r(.22)+Math.cos(h)*f,l(.64)+Math.sin(h)*f];for(let h=0;h<7;h++){let f=-1.35+h*.3,u=f+.3;e.quad(c(f,.255,-.07),c(f,.255,.07),c(u,.255,.07),c(u,.255,-.07));for(let m of[1,-1])e.quad(c(f,.255,m*.07),c(f,.2,m*.075),c(u,.2,m*.075),c(u,.255,m*.07))}Qu(i,.22,.1,.07,Zo),Qu(i,.15,.06,.02,wp,14);for(let h=0;h<5;h++){let f=h/5*qr;ti(i,[0,0,0],[0,Math.cos(f)*.14,Math.sin(f)*.14],.016,wp,5)}return ti(i,[-.075,0,0],[.075,0,0],.03,Ts,8),{body:t,front:e,hub:[0,0,Zs.scooter],turn:i,wheels:[[0,.22-s,.64-Zs.scooter,1],[0,.22-s,-.6,0]]}},ferry(n){let t=new ke,e=new ke,[i,s,r]=es.ferry.half,o=Ge("#7fe6c8"),a=Ge("#a9b0ad"),l=[0,0,1];Xn(t,[{at:[0,-s,0],a:i*.72,b:r*.78,v:l},{at:[0,-s*.2,0],a:i,b:r,v:l},{at:[0,s*.7,0],a:i,b:r,v:l}],a,20,.4);for(let c=0;c<9;c++){let h=(c-4)*.232,f=Ap(n,c%3===0?.86:c%3===1?1:.94),u=r*(Math.abs(c-4)===4?.8:.93);t.fc=f,t.box(h,s*.7,0,.222,s*.3+.004,u*2,0)}for(let c of[1,-1]){for(let h of[1,-1]){let f=[c*(i-.1),s,h*(r-.32)];Xn(t,[{at:f,a:.07,b:.07,v:l},{at:[f[0],s+.34,f[2]],a:.05,b:.05,v:l}],a,6,1),Xn(t,[{at:[f[0],s+.36,f[2]],a:.015,b:.015,v:l},{at:[f[0],s+.45,f[2]],a:.055,b:.055,v:l},{at:[f[0],s+.58,f[2]],a:.008,b:.008,v:l}],o,6,1,!0)}ti(t,[c*(i-.1),s+.27,r-.32],[c*(i-.1),s+.27,-r+.32],.018,Ge("#8a6f52"))}Qu(e,.62,.05,.09,o,24,!0);for(let c=0;c<6;c++){let h=c/6*qr;Xn(e,[{at:[0,Math.cos(h)*.42,Math.sin(h)*.42],a:.02,b:.05},{at:[0,Math.cos(h)*.52,Math.sin(h)*.52],a:.02,b:.05}],o,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function j2(n){let t=new ke,e=14,i=6,s=(r,o,a)=>{let l=r/e*qr,c=o/i*1.95;return[Math.sin(l)*Math.sin(c)*.15*a,Math.cos(c)*.148*a,Math.cos(l)*Math.sin(c)*(Math.cos(l)<0?.178:.162)*a]};for(let r=0;r<e;r++)for(let o=0;o<i;o++){let a=(r+.5)/e*qr,l=Math.cos(a)>.35;l&&o>=4||(t.fc=o===3&&l?Zo:n,t.quad(s(r,o,1),s(r+1,o,1),s(r+1,o+1,1),s(r,o+1,1)))}return t}function Sp(n){let t=new Qe,e=n.w.vehicles||[],i=new Se,s=new Map,r=new rt,o=new rt,a=new rt,l=h=>{let f=h.mesh({cull:!0});return f.lines.visible=h.a.length>0,f.children[0].geometry.computeBoundingSphere(),f.children[0].geometry.boundingSphere.radius*=1.3,f},c=e.map(h=>{let f=bp[h.ride][h.paint%bp[h.ride].length],u=Q2[h.ride](f),m=new Qe,x=new Qe,T=[];m.matrixAutoUpdate=!1,m.add(l(u.body)),u.front&&(x.add(l(u.front)),x.position.set(...u.hub),m.add(x));let y=l(u.turn);return u.wheels.forEach(([d,p,S,w],b)=>{let v=b?y.clone():y;v.position.set(d,p,S),v.rotation.order="YZX",u.flat&&(v.rotation.z=Math.PI/2),(w?x:m).add(v),T.push(v)}),t.add(m),{o:h,m:u,g:m,front:x,spins:T,col:f,turn:0}});return{root:t,items:c,tick(h,f,u,m){for(let w of c){let{o:b,g:v,m:g}=w,R=n.ride&&n.ride.o===b;if(v.visible=Math.abs(b.c[0]-m.position.x)+Math.abs(b.c[2]-m.position.z)<170,!v.visible)continue;let[N,_,C,P]=n.w.P.basis(b);v.matrix.set(N[0],_[0],C[0],P[0],N[1],_[1],C[1],P[1],N[2],_[2],C[2],P[2],0,0,0,1),v.matrixWorldNeedsUpdate=!0,w.front.rotation.y=b.steer,w.turn+=f*(g.flat?R?1.6:.25:0);for(let B of w.spins)B.rotation.x=g.flat?w.turn:b.spin}let x=n.ride&&n.ride.o.ride==="scooter"&&u;for(let w of s.values())w.visible=!1;if(!x)return;let T=n.ride.o.paint;if(!s.has(T)){let w=l(j2(c.find(b=>b.o===n.ride.o).col));w.matrixAutoUpdate=!1,s.set(T,w),t.add(w)}let y=s.get(T);o.copy(u.bone("head")),a.copy(u.bone("neck")),r.copy(o).sub(a).normalize();let d=n.b.yaw,p=new rt(Math.sin(d),0,Math.cos(d));p.addScaledVector(r,-p.dot(r)).normalize();let S=new rt().crossVectors(r,p);y.matrix.makeBasis(S,r,p).setPosition(o.x+r.x*.1-p.x*.004,o.y+r.y*.1,o.z+r.z*.1-p.z*.004),y.matrixWorldNeedsUpdate=!0,y.visible=n.ride.t>.25},dispose(){t.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),t.removeFromParent()}}}function Tp(n){let t=new xl({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new wo,i=new wn(55,1,.08,900);t.autoClear=!0,i.layers.enable(1);let s=42,r=2048,o=new An(r,r,{depthTexture:new ui(r,r,kn)}),a=new Br(-s,s,s,-s,1,260),l=new rt,c=new rt,h=new rt,f=new rt(0,1,0),u=Be.uLamp.value,m={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},x=H=>Object.assign({},m[H.mode==="swim"?"sea":H.pal.day?"day":"night"],H.pal.light);function T(H){Be.uSun.value.set(...H.sun).normalize(),Be.uSunC.value.set(...H.c),Be.uSkyC.value.set(...H.sky),Be.uGndC.value.set(...H.gnd)}function y(H){let G=Be.uSun.value,I=s*2/r;c.crossVectors(f,G).normalize(),h.crossVectors(G,c),l.set(H.x,H.y,H.z);let M=Math.round(l.dot(c)/I)*I,E=Math.round(l.dot(h)/I)*I,z=l.dot(G);l.set(0,0,0).addScaledVector(c,M).addScaledVector(h,E).addScaledVector(G,z),a.position.copy(l).addScaledVector(G,130),a.up.set(0,1,0),a.lookAt(l),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Be.uShOn.value=0,Be.uSh.value=Zd,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Be.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Be.uSh.value=o.depthTexture,Be.uShOn.value=1}function d(H,G){let I=(H.lamps||[]).map(M=>[Math.hypot(M[0]-G.x,M[2]-G.z),M]).sort((M,E)=>M[0]-E[0]);for(let M=0;M<6;M++){let E=I[M];E?u[M].set(...E[1],1.1*Math.min(1,Math.max(0,(70-E[0])/15))):u[M].set(0,-999,0,0)}}let p=null,S=null,w=null,b=null,v=null,g=null,R=[],N=null,_=null,C=1.5;function P(H){p=H.w,b&&b.dispose(),b=hp(H.w),e.add(b.root),S&&S.dispose(),S=Sp(H),e.add(S.root),w&&w.dispose(),w=pp(H),e.add(w.root),v=H.w.pal,T(x(H.w)),N&&V(null);for(let G of[g,...R])G&&B(G,v)}let B=(H,G)=>{H.look.uInk.value.setRGB(...G.hero),H.look.uBg.value.setRGB(...G.bg),H.look.uFace?H.look.uFace.value=.32:H.look.uTint.value=G.day?.25:1,H.bikeMat.color.setRGB(...G.lamp,an)};function F(H,G){for(let I of[g,...R])I&&e.remove(I.root);g=H,R=G||[];for(let I of[H,...R])e.add(I.root),v&&B(I,v)}let A=new De(new Co(.62,48).rotateX(-Math.PI/2),new vs({color:"#c9d6da"})),U={hero:[.14,.2,.29],bg:[.93,.96,.97],lamp:[.95,.42,.07],day:1};A.position.y=-.004;function O(H){_&&e.remove(_.root,A),_=H;let G=!!H;for(let I of[b,S,w])I&&(I.root.visible=!G);for(let I of[g,...R,N])I&&I!==H&&(I.root.visible=!G);if(e.background=G?new he("#e6eef0"):null,G){H.root.visible=!0,e.add(H.root,A),B(H,U),T(m.day);for(let I of u)I.set(0,-999,0,0)}else{g&&F(g,R);for(let I of[g,...R])I&&(I.root.visible=!0);b&&T(x(p))}}function V(H){N&&e.remove(N.root),N=H,H&&(e.add(H.root),B(H,v))}function X(H,G,I,M){if(_){He||y({x:0,y:0,z:0}),t.render(e,i);return}b.tick(I,M,i,G.lit,!1,H.space.time),S.tick(I,M,g,i),w.tick(i),He||(d(H.w,H.b),y(H.b)),t.render(e,i)}return{gl:t,cam:i,world:P,base:x,light:T,meet:V,setHero:F,pick:O,draw:X,size:(H,G,I)=>{C=Math.min(I,window.devicePixelRatio||1),t.setPixelRatio(C),t.setSize(H,G,!1),i.aspect=H/G,Be.uRes.value.set(H/2,G/2),Be.uPx.value=.62}}}var ju=(n,t,e)=>Math.max(t,Math.min(e,n)),Ju=n=>Math.atan2(Math.sin(n),Math.cos(n)),$o=(n,t)=>1-Math.exp(-n/t),Ku=(n,t,e)=>n+(t-n)*e,J2={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Rl=.17;function Ep(){let n={mid:null,yaw:0,pitch:Rl,free:0,k:1,y:0,far:4};return n.reset=t=>{n.yaw=t.yaw,n.pitch=Rl,n.free=0,n.k=1,n.y=t.y},n.look=(t,e)=>{n.yaw=Ju(n.yaw+t),n.pitch=ju(n.pitch+e,-1,1.15),n.free=2.2},n.steer=(t,e)=>{let i=Math.sin(n.yaw),s=Math.cos(n.yaw);if(e!=="swim")return{x:i*t.y-s*t.x,y:0,z:s*t.y+i*t.x,hold:t.hold};let r=n.pitch-Rl,o=Math.cos(r),a=[i*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+i*t.x],l=Math.hypot(...a);return l>1&&(a=a.map(c=>c/l)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},n.step=(t,e,i)=>{n.free-=i,Math.hypot(e.x,e.y)>.1&&n.free<=0&&(n.yaw=Ju(n.yaw+ju(Ju(t.yaw-n.yaw),-1.4,1.4)*$o(i,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(n.pitch+=(Rl-n.pitch)*$o(i,1.6))),n.y=t.air||t.mode==="swim"?Ku(n.y,t.y,$o(i,.08)):Ku(n.y,t.y,$o(i,.12))},n.place=(t,e,i,s,r)=>{let o=e.b,a=t.aspect<1,l=o.ride&&e.ride?e.ride.K.far:J2[o.mode],c=ju((o.v-6)/10,0,1),h=n.yaw,f=n.pitch,u=(a?l[1]:l[0])+c*1.2;s&&(h=o.yaw+2.5+Math.sin(r*.13)*.35,f=.06,u=a?5.6:5),n.mid&&!s&&(u=a?4.5:3.1);let m=n.mid&&!s?[n.mid.x,n.mid.y+(a?1:1.12),n.mid.z]:[o.x,n.y+l[2],o.z],x=Math.cos(f),T=[m[0]-Math.sin(h)*x*u,m[1]+.3+Math.sin(f)*u,m[2]-Math.cos(h)*x*u],y=Math.min(e.w.P.clear(m,T),e.space.sight(m,T));n.k=Math.min(y,n.k+(y-n.k)*$o(i,.35));let d=m.map((S,w)=>Ku(S,T[w],n.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let p=[m[0]+Math.sin(h)*1.6,m[1]+.1,m[2]+Math.cos(h)*1.6];s&&(p=a?[m[0],m[1]-1.35,m[2]]:[m[0]+Math.cos(h)*1.55,m[1]-.1,m[2]-Math.sin(h)*1.55]),t.lookAt(...p),t.fov=(a?62:n.mid&&!s?46:52)+c*8,t.updateProjectionMatrix()},n}var Rp={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function Cp(n){let t={},e={x:0,y:0},i=new Map,s=null,r=0,o=h=>{i.delete(h.pointerId),s===h.pointerId&&(s=null,e.x=e.y=0,n.stick.hidden=!0)},a=n.canvas,l=n.stick.firstElementChild;a.addEventListener("pointerdown",h=>{if(n.on()){try{a.setPointerCapture(h.pointerId)}catch{}i.set(h.pointerId,[h.clientX,h.clientY]),h.pointerType!=="mouse"&&s===null&&h.clientX<innerWidth/2&&(s=h.pointerId,e.o=[h.clientX,h.clientY],n.stick.style.left=h.clientX+"px",n.stick.style.top=h.clientY+"px",l.style.transform="",n.stick.hidden=!1)}}),a.addEventListener("pointermove",h=>{let f=i.get(h.pointerId);if(f){if(h.pointerId===s){let u=(h.clientX-e.o[0])/52,m=(h.clientY-e.o[1])/52,x=Math.hypot(u,m);x>1&&(u/=x,m/=x),e.x=u,e.y=-m,l.style.transform=`translate(${u*40}px,${m*40}px)`}else{let u=3.4/Math.min(innerWidth,800);n.look(-(h.clientX-f[0])*u,(h.clientY-f[1])*u*.7)}i.set(h.pointerId,[h.clientX,h.clientY])}});for(let h of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(h,o);for(let[h,f]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])n.button.addEventListener(h,u=>{r=f,u.preventDefault()});n.button.addEventListener("contextmenu",h=>h.preventDefault());for(let h of["touchstart","touchmove"])a.addEventListener(h,f=>{n.on()&&f.preventDefault()},{passive:!1});addEventListener("keydown",h=>{if(!n.on()||h.ctrlKey||h.metaKey||h.altKey)return;let f=Rp[h.code];!f||f==="act"&&h.target.closest&&h.target.closest("button")||(t[f]=1,h.preventDefault())}),addEventListener("keyup",h=>{let f=Rp[h.code];f&&(t[f]=0)});let c=()=>{for(let h in t)t[h]=0;r=0;for(let h of[...i.keys()])o({pointerId:h})};return addEventListener("blur",c),document.addEventListener("visibilitychange",c),{calm:c,key:t,st:e,read(){let h=e.x+(t.d?1:0)-(t.a?1:0),f=e.y+(t.w?1:0)-(t.s?1:0),u=Math.hypot(h,f);u>1&&(h/=u,f/=u,u=1),u<.12&&(h=f=0);let m=t.slow?.3:1;return{x:h*m,y:f*m,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var hT=jn(Pl()),uT=jn(Pp()),fT=jn(Ip()),dT=jn(Lp()),pT=jn(Dp()),mT=jn(Bp()),gT=jn(zp());var Fl=n=>new rt(n[0],n[1],n[2]),Wn=(n,t,e,i)=>{let s=(r,o)=>{let a=r.clone().normalize(),l=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Se().makeBasis(a,l,new rt().crossVectors(a,l))};return new En().setFromRotationMatrix(s(Fl(e),Fl(i)).multiply(s(Fl(n),Fl(t)).transpose()))};function Np(n){let t=n.humanoid,e=p=>t.getNormalizedBoneNode(p),i=p=>t.getRawBoneNode(p),s=p=>p.getWorldPosition(new rt);n.scene.updateMatrixWorld(!0);let r={};for(let p of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[p]=s(i(p));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),l={},c=(p,S,w)=>{l[p]=S;let b=e(p);b&&b.quaternion.copy(w?l[w].clone().invert().multiply(S):S)},h=[1,0,0],f=[0,1,0],u=[0,0,1],m=p=>p.map(S=>-S),x=(p,S,w)=>p.map((b,v)=>b+(S[v]-b)*w),T=(p,S)=>p.map((w,b)=>w-S[b]),y=(p,S)=>[p[1]*S[2]-p[2]*S[1],p[2]*S[0]-p[0]*S[2],p[0]*S[1]-p[1]*S[0]];function d(p,S){c("hips",Wn(f,h,p.up,p.left)),c("spine",Wn(f,h,x(p.up,p.cu,.4),x(p.left,p.cl,.35)),"hips"),c("chest",Wn(f,h,x(p.up,p.cu,.8),x(p.left,p.cl,.7)),"spine"),c("upperChest",Wn(f,h,p.cu,p.cl),"chest");let w=y(p.hu,p.hf);c("neck",Wn(f,h,x(p.cu,p.hu,.5),x(p.cl,w,.5)),"upperChest"),c("head",Wn(f,h,p.hu,w),"neck");for(let[v,g,R]of[["left","L",1],["right","R",-1]]){let N=T(p["kn"+g],p["hi"+g]),_=T(p["an"+g],p["kn"+g]),C=p.left,P=m(f);c(v+"UpperLeg",Wn(P,h,N,C),"hips"),c(v+"LowerLeg",Wn(P,h,_,C),v+"UpperLeg"),c(v+"Foot",Wn(u,f,p["fw"+g],m(p["so"+g])),v+"LowerLeg"),c(v+"Toes",Wn(u,f,p["tw"+g],x(m(p["so"+g]),f,.2)),v+"Foot");let B=T(p["el"+g],p["sh"+g]),F=p["fd"+g],A=[R,0,0],U=[0,-R,0],O=y(B,F);Math.hypot(...O)<.04&&(O=y(B,p.cf));let V=Math.max(0,B[1]/.25+.2)*.45,X=T(p["sh"+g],p.che),q=X[0]*p.cf[0]+X[1]*p.cf[1]+X[2]*p.cf[2],H=x(x(p.cl.map(z=>z*R),p.cu,V-.06+(S.br||0)*.1),p.cf,q*3.2);c(v+"Shoulder",Wn(A,u,H,p.cf),"upperChest"),c(v+"UpperArm",Wn(A,U,B,O),v+"Shoulder"),c(v+"LowerArm",Wn(A,U,F,O),v+"UpperArm"),c(v+"Hand",l[v+"LowerArm"].clone(),v+"LowerArm");let G=S.open?.12:1;for(let z of["Index","Middle","Ring","Little"])for(let[L,D]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let k=e(v+z+L);k&&k.rotation.set(0,0,-R*D*G)}let I=e(v+"ThumbMetacarpal"),M=e(v+"ThumbProximal"),E=e(v+"ThumbDistal");I&&I.rotation.set(0,R*.35*G,-R*.25*G),M&&M.rotation.set(0,R*.55*G,0),E&&E.rotation.set(0,R*.6*G,0)}let b=((p.hiL[1]+p.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+p.pel[0]*o,a.y+b-r.leftUpperLeg.y,a.z+p.pel[2]*o)}return{N:e,RAW:i,wp:s,rest:r,legS:o,pose:d}}var Fp=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};var K2=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Z2=n=>n<.515?-.032+.025*(n-.101)/.414:-.007+.007*(n-.515)/.353,$2=(n,t)=>{let e=0;for(let[i,s,r,o,a,l]of K2){let c=Math.abs(t-i);c>180&&(c=360-c),e+=l*Math.exp(-Math.pow(c/s,2)-Math.pow((n-r)/(n>r?o:a),2))}return e};var Up=(n,t,e)=>{if(t<.1||t>.63)return 0;let i=$2(t,Math.atan2(Math.abs(n)-.077,e-Z2(t))*180/Math.PI);return Math.max(-1,Math.min(1,(i-3)/(i>3?9:11)))*Fp(.16,.26,t)*(1-Fp(.56,.63,t))};var Zu=Math.PI/2,vi=(n,t,e)=>Math.max(t,Math.min(e,n)),$s=(n,t,e)=>(e=vi((e-n)/(t-n),0,1),e*e*(3-2*e)),Ol=(n,t)=>Math.exp(-n*n/(2*t*t)),ns=(n,t,e,i,s=1.4,r=0)=>(o,a)=>{let l=o-n[0],c=a-n[1],h=Math.hypot(l,c)||1e-9,f=t[0]-n[0],u=t[1]-n[1],m=Math.hypot(f,u),x=Math.acos(vi((l*f+c*u)/(h*m),-1,1))*57.3;if(x>=i||h>=m*s)return[0,0,0];let T=Math.cos(x/i*Zu)**2,y=T*(h<m?Math.sin(h/m*Zu)**1.5:Math.cos((h-m)/(m*(s-1))*Zu)**1.2)*e*.001;return[-l/h*y,-c/h*y,h<m?r*.001*T*Math.sin(h/m*Math.PI):0]},Rn=(n,t,e,i)=>(s,r)=>{let o=Ol(s-n[0],t)*Ol(r-n[1],e)*.001;return[i[0]*o,i[1]*o,(i[2]||0)*o]},Es=(...n)=>(t,e)=>{let i=[0,0,0];for(let s of n){let r=s(t,e);i[0]+=r[0],i[1]+=r[1],i[2]+=r[2]}return i},t_={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ss=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ul=ss.length,is=Object.fromEntries(ss.map((n,t)=>[n,t])),$u=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],e_=([n,t,e,i,s,r,o,a,l,c])=>{let h=Math.min(12.5,s*1e3),f=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),u=[.06,t-.016],m=[.058,r+.002];return{frontM:ns([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:ns([l-.004,c+.06],[l-.012,c+.002],5,34,1.35),corr:Es(ns([.002,a-.02],[o+.01,a],5.2,42,1.55),Rn([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:Es(ns([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),Rn([.004,t+.006],.006,.006,[0,0,.8])),palp:Es(Rn([n,t-i*.95],e*.75,i*.62,[0,2.2,0]),Rn([n,t+i*1.05],e*.8,i*.55,[0,-1.5,0])),orb:Es(Rn([n+.004,t-i-.014],.02,.0105,[-.3,3.6,1.6]),Rn([n,t-i*.95],e*.8,i*.6,[0,1.8,0]),Rn([n+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),Rn([l,c],.014,.008,[-.4,-1,0])),lev:Rn([n,t+i],e*.85,i*.55,[0,2.8,0]),zyg:Es(ns(u,[s,r],h*.62,40,f(u),1.2),Rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Es(ns([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),Rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:ns(m,[s,r],h*.42,30,f([.058,r])),dep:ns([s+.012,r-.034],[s,r],h*.36,24,1.25),depL:ns([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Es(Rn([0,r-.02],.012,.008,[0,3.4,1]),Rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,T)=>{let y=1-$s(.012,.03,Math.hypot(x,(T-r)*1.6));return[-x*.3*y,-(T-r)*.18*y,1.6*.001*y*Ol(x,.012)]},mass:Es(Rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,T)=>{let y=(1-$s(.01,.022,Math.abs(x)))*Ol(T-r,.007);return[0,-(T-r)*.38*y,-.4*.001*y]}),jaw:(x,T)=>{let y=$s(r-.002,r-.03,T)*(1-$s(.045,.07,Math.abs(x)));return[0,-6*.001*y,-1.2*.001*y]}}},n_={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function i_(n,t){let e=1-vi(n.mouth*1.6,0,1),i=Math.max($s(.45,.95,n.ef),n.grit*.9),s=n.tire*(1-.6*i);t.fill(0);let r=(o,a)=>{t[is[o]]=a};return r("mass",(.15*n.ef+.85*i)*(.35+.65*e)),r("corr",i*1.15+.25*n.tire*n.ef),r("proc",i*.7),r("palp",.12*n.ef+.26*i),r("orb",Math.max(.12*i,n.joy*.95)),r("ment",.45*i*e),r("oris",.3*i*e),r("jaw",vi(n.mouth*(1.45+.35*n.tire)+n.joy*.42+n.wow*.45,0,1.2)),r("frontM",.55*s+.35*n.mouth*(1-i)+.8*n.wow),r("frontL",.35*n.joy+.9*n.wow),r("levL",.9*n.mouth*i),r("zyg",n.joy*1.1),r("lev",.6*n.wow),t}var ta=(n,t,e,i,s)=>Math.abs(n[t*3]-e)+Math.abs(n[t*3+1]-i)+Math.abs(n[t*3+2]-s)<9;function Op(n,t,e){let i=t_[n.id],s=n_[n.id];if(!i)return null;let r=n.n,o=t.attributes.position.array,a=t.attributes.normal.array,l=t.attributes.shade.array,c=t.attributes.si.array,h=t.attributes.mb.array,f=t.attributes.ma.array,u=t.attributes.sway.array,m=[],x=[];for(let L=0;L<r;L++){if(c[L*4]!==5||u[L])continue;let D=ta(l,L,255,210,200)?0:ta(l,L,220,211,220)?1:ta(l,L,255,255,255)?2:ta(l,L,200,154,154)?3:ta(l,L,240,232,232)?4:-1;D>=0&&(m.push(L),x.push(D))}let T=m.length;if(!T)return null;let y=(L,D)=>n.lo[D]+o[L*3+D]/65535*(n.hi[D]-n.lo[D]),d=m.map(L=>y(L,0)),p=m.map(L=>y(L,1)),S=m.map(L=>y(L,2)),w=[];for(let L=0;L<T;L++)!x[L]&&S[L]>-.02&&a[m[L]*3+2]>20&&w.push(L);let b=(L,D)=>{let k=0,j=0;for(let K of w){let Y=(d[K]-L)**2+(p[K]-D)**2+4e-6,tt=1/(Y*Y);k+=tt*S[K],j+=tt}return k/j},v=.004,g=e_(i),R=ss.map(()=>[]);for(let L=0;L<T;L++){let D=d[L],k=p[L],j=S[L];if(j<-.045||x[L]===4)continue;let K=$s(-.045,-.01,j),Y=null,tt=0;ss.forEach((J,$)=>{if(!(x[L]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let st of[1,-1]){let ct=$s(-.004,.004,st*D)*K;if(!ct)continue;let ot=g[J](st*D,k),dt=ot[0]*st*ct*$u[$],ft=ot[1]*ct*$u[$];Math.abs(dt)+Math.abs(ft)+Math.abs(ot[2])<2e-5||(Y===null&&(Y=j>0?(b(D+v,k)-b(D-v,k))/(2*v):0,tt=j>0?(b(D,k+v)-b(D,k-v))/(2*v):0),R[$].push(L,st>0?0:1,dt,ft,ot[2]*ct*$u[$]+vi(Y,-1.5,1.5)*dt+vi(tt,-1.5,1.5)*ft))}})}let N=R.map(L=>Float32Array.from(L)),_=new Float32Array(T*3),C=new Float32Array(T*3);m.forEach((L,D)=>{for(let k=0;k<3;k++)_[D*3+k]=h[L*3+k]/127*n.mo,C[D*3+k]=f[L*3+k]/127*n.mo});let P=new e(new Float32Array(r*3),3);P.setUsage(35048),t.setAttribute("mb",P);let B=[];{let L=m[0],D=L;for(let k of m)k>D+40&&(B.push([L*3,(D-L+1)*3]),L=k),D=k;B.push([L*3,(D-L+1)*3])}let F=new Float32Array(Ul),A=new Float32Array(Ul),U=new Float32Array(T*3),O={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(i[3]/.014)**1.5),X=ss.map(L=>(s.g[L]||1)*(L==="palp"?V:1)),q=ss.map(L=>s.r[L]||0),H=ss.map(L=>s.lr&&s.lr[L]||[1,1]),G=s.r.close||0,I=ss.map(L=>s.e&&s.e[L]||0),M=r*7%10,E=0,z=(L,D)=>{U.fill(0);let k=[0,0],j=1-E;for(let tt=0;tt<2;tt++)k[tt]=vi(G*j+L[is.orb]*.42+L[is.palp]*.22-L[is.lev]*.15,-.12,1)*(1-D)+D;let K=L[is.jaw]*.84;for(let tt=0;tt<T;tt++){let J=d[tt]>0?k[0]:k[1];for(let $=0;$<3;$++)U[tt*3+$]=_[tt*3+$]*J+C[tt*3+$]*K;x[tt]===4&&(U[tt*3+2]=-.0024-.0016*Math.max(0,J))}for(let tt=0;tt<Ul;tt++){let J=L[tt];if(J<.004)continue;let $=N[tt],st=Math.min(1.5,J*H[tt][0]),ct=Math.min(1.5,J*H[tt][1]);for(let ot=0;ot<$.length;ot+=5){let dt=$[ot]*3,ft=$[ot+1]?ct:st;U[dt]+=$[ot+2]*ft,U[dt+1]+=$[ot+3]*ft,U[dt+2]+=$[ot+4]*ft}}let Y=P.array;for(let tt=0;tt<T;tt++){let J=m[tt]*3;Y[J]=U[tt*3],Y[J+1]=U[tt*3+1],Y[J+2]=U[tt*3+2]}P.clearUpdateRanges();for(let[tt,J]of B)P.addUpdateRange(tt,J);P.needsUpdate=!0};return{now:A,count:T,names:ss,write:z,drive(L,D){for(let j in O)O[j]=vi(L[j]||0,0,1);i_(O,F),M+=D,E+=(vi(O.ef*1.3+O.joy+O.grit+O.wow,0,1)-E)*(D>0?Math.min(1,D*4):1);let k=1+.07*Math.sin(M*31)*O.ef;for(let j=0;j<Ul;j++){let K=vi((F[j]*X[j]+I[j]*O.ef)*1.2*(j===is.mass||j===is.palp?k:1)+q[j]*(1-.6*E)*(j===is.zyg?1-O.ef:1),0,1.4),Y=K>A[j];A[j]+=(K-A[j])*(D>0?Math.min(1,D*(j===is.jaw?22:Y?12:4)):1)}z(A,vi(L.blink||0,0,1))}}}var Bi=["hips","spine","chest","upperChest","neck","head"];for(let n of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Bi.push(n+t);var kl=Bi.length,Rs={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let n of["left","right"]){Rs[n+"Shoulder"]="upperChest",Rs[n+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Rs[n+t]=n+e}function s_(n){let t={},e=new Fn;for(let s of Bi){let r=t[s]=new Fn,o=n[s],a=Rs[s]?n[Rs[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(Rs[s]?t[Rs[s]]:e).add(r)}let i=Np({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{i.pose(s,r),e.updateMatrixWorld(!0),Bi.forEach((a,l)=>{let c=t[a].matrixWorld.elements,h=n[a],f=l*12;for(let u=0;u<3;u++){let m=c[u],x=c[4+u],T=c[8+u];o[f+u*4]=m,o[f+u*4+1]=x,o[f+u*4+2]=T,o[f+u*4+3]=c[12+u]-(m*h[0]+x*h[1]+T*h[2])}})}}var ef=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${kl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,kp=ef+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,r_=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Hp=r_+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,o_=ef+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",a_="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",c_={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Se},uSd:{value:null},uSdM:{value:new Se}},l_=["haru","mio","tou"];function h_(n,t){let e=t.n,i=new Int8Array(e*4),s=n.attributes.position.array,r=n.attributes.normal.array,o=n.attributes.si.array,a=n.attributes.sw.array,l=n.attributes.sway.array,c=n.attributes.glow.array,h=m=>(m=Math.max(0,Math.min(1,m)),m*m*(3-2*m)),f=(m,x,T,y)=>h(1-Math.abs(m-x)/(m<x?T:y)),u=t.joints;for(let m=0;m<e;m++){if(l[m]||c[m]>50)continue;let x=t.lo[1]+s[m*3+1]/65535*(t.hi[1]-t.lo[1]),T=r[m*3+2]/127;["left","right"].forEach((y,d)=>{let p=Bi.indexOf(y+"UpperLeg"),S=p+1,w=0;for(let C=0;C<4;C++)(o[m*4+C]===p||o[m*4+C]===S)&&(w+=a[m*4+C]/255);if(w<.3)return;let b=t.lo[0]+s[m*3]/65535*(t.hi[0]-t.lo[0]),v=t.lo[2]+s[m*3+2]/65535*(t.hi[2]-t.lo[2]);i[m*4+3]=Math.round(l_.includes(t.id)?0:Up(b,x,v)*127);let g=u[y+"UpperLeg"][1],R=u[y+"LowerLeg"][1],N=u[y+"Foot"][1];[C=>f((g-C)/(g-R),.52,.42,.4)*h(T*.9+.45),C=>f((g-C)/(g-R),.6,.28,.34)*h(-T*.9+.35),C=>f((R-C)/(R-N),.27,.22,.42)*h(-T*.8+.5)].forEach((C,P)=>{let B=C(x)*w;B>i[m*4+1]/127&&(i[m*4]=d*4+P,i[m*4+1]=Math.round(Math.min(1,B)*127),i[m*4+2]=Math.round(Math.max(-1,Math.min(1,(C(x+.01)-C(x-.01))/.02*w/20))*127))})})}return i}function u_(n,t){let e=t.n,i=new Int8Array(e*2),s=v=>n.attributes[v].array,r=s("position"),o=s("normal"),a=s("si"),l=s("sw"),c=s("shade"),h=s("sway"),f=s("glow"),u=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),m=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!m)return i;let x=(v,g)=>t.lo[g]+r[v*3+g]/65535*(t.hi[g]-t.lo[g]),T=v=>c[v*3]<<16|c[v*3+1]<<8|c[v*3+2],y=new Uint8Array(e),d=new Map;for(let v=0;v<e;v++){let g=0;for(let P=1;P<4;P++)l[v*4+P]>l[v*4+g]&&(g=P);let R=y[v]=a[v*4+g],N=x(v,1);if(h[v]||f[v]||c[v*3]>250&&c[v*3+1]<216)continue;let _=T(v),C=d.get(_)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(_,C),R===3&&C.chest++,C.y1=Math.max(C.y1,N),N>.3&&N<.5&&C.shin++,N>.3&&(C.y0=Math.min(C.y0,N)),R>5&&R<9&&(C.x1=Math.max(C.x1,Math.abs(x(v,0))))}let p=[...d.entries()].sort((v,g)=>g[1].chest-v[1].chest)[0];if(!p)return i;let S=p[1],w=v=>v>5&&v<9||v>13&&v<17,b=v=>v===10||v===11||v===18||v===19;for(let v=0;v<e;v++){let g=d.get(T(v)),R=y[v];if(!g||h[v]||f[v])continue;let N=x(v,0),_=x(v,1),C=o[v*3+2]/127,P=T(v)===p[0],B=0,F=0;if(w(R)){let A=Math.max(0,Math.min(1,(Math.abs(N)-.17)/(S.x1-.17)));B=(S.x1>.42?Math.sin(Math.PI*A):A)*m.top,F=N>0?1:-1}else if(P&&R<4)B=(.3+.7*u((1.15-_)/.32))*u((1.34-_)/.1)*(1-u(C*2)*u((_-.95)/.08))*m.top;else if(g.y1>.8&&(!P||S.shin>9)&&(b(R)||R===0)&&_>.03){let A=g.shin>9?.1:g.y0;B=(g.shin>9?.55:.25+.75*u((.8-_)/Math.max(.05,.8-A)))*u((.74-_)/.14)*u((_-.08)/.1)*m.leg,F=.5}i[v*2]=Math.round(Math.min(1,B)*127),i[v*2+1]=Math.round(F*127)}return i}var tf={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Gp(n,t){let e={},i=null;async function s(l,c,h){let f=await fetch(l);if(!f.ok)throw new Error("lite.bin "+f.status);let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let m=new DataView(u.buffer),x=m.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(u.subarray(4,4+x))),y=4+x;for(let d of T){let p=u.slice(y+d.at,y+d.at+d.bin).buffer,S=0,w=(B,F)=>{let A=new B(p,S,F);return S+=A.byteLength,A},b=new cn,v=d.n,g=(B,F,A,U)=>b.setAttribute(B,new tn(F,A,U)),R=w(Uint16Array,d.ni);b.setIndex(new tn(R,1)),g("position",w(Uint16Array,v*3),3,!0),g("uv",w(Uint16Array,v*2),2,!0),g("normal",w(Int8Array,v*3),3,!0);let N=w(Int8Array,v*12);["mb","ma","mh","ms"].forEach((B,F)=>{let A=new Int8Array(v*3);for(let U=0;U<v;U++)for(let O=0;O<3;O++)A[U*3+O]=N[U*12+F*3+O];g(B,A,3,!0)}),g("sway",w(Uint8Array,v),1,!0),g("shade",w(Uint8Array,v*3),3,!0),g("line",w(Uint8Array,v*3),3,!0),g("glow",w(Uint8Array,v),1,!0),g("si",w(Uint8Array,v*4),4,!1),g("sw",w(Uint8Array,v*4),4,!0),b.setAttribute("mu",new tn(h_(b,d),4,!0)),b.setAttribute("fl",new tn(u_(b,d),2,!0));let _=Op(d,b,tn),C=await createImageBitmap(new Blob([u.slice(y+d.at+d.bin,y+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),P=new gn(C);P.flipY=!1,P.colorSpace=pi,P.anisotropy=4,P.generateMipmaps=!0,P.minFilter=qi,P.needsUpdate=!0,e[c||d.id]={h:d,g:b,t:P,face:_},i=i||s_(d.joints),h&&h(Object.keys(e).length/T.length)}return T}let r=await s(n,"",t),o=ef+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,c,h){let f=Object.assign({},l.U,{uK:{value:c},uLn:{value:h}});return new We({uniforms:f,vertexShader:o,fragmentShader:a,side:h?Ye:Pe})},has:l=>!!e[l],add:(l,c)=>s(l,c),drop(l){let c=e[l];c&&(c.g.dispose(),c.t.dispose(),delete e[l])},make(l){let{h:c,g:h,t:f,face:u}=e[l],m=c.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(m,Bi,Rs,c.joints,c.h):null,T=Array.from({length:kl*3},()=>new oe),y=new Float32Array(kl*12),d=Array.from({length:4},()=>new oe(0,0,0,.112)),p=[new oe,new oe],S=(U,O)=>{let V=Bi.indexOf(U)*12,X=c.joints[U],q=y,H=G=>q[V+G*4]*X[0]+q[V+G*4+1]*X[1]+q[V+G*4+2]*X[2]+q[V+G*4+3];O.x=H(0),O.y=H(1),O.z=H(2)},w=Object.assign({map:{value:f},uB:{value:T},uLo:{value:new rt(...c.lo)},uSz:{value:new rt(...c.hi.map((U,O)=>U-c.lo[O]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new oe},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new oe(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new oe(...tf[m]||tf.rina)},uFlk:{value:0},uH:{value:c.h},uBr:{value:new oe},uSoft:{value:c.soft||0},uMir:{value:new rt},uLg:{value:d},uFw:{value:new oe(0,1,0,0)},uFa:{value:new rt},uTo:{value:p}},c_),b=U=>new We(Object.assign({uniforms:w},U)),v=new Qe,g=new cn;for(let U in h.attributes)g.setAttribute(U,h.attributes[U]);g.setIndex(h.index),g.setDrawRange(0,c.nl);let R=new De(h,b({vertexShader:kp,fragmentShader:Hp,side:Pe})),N=new De(g,b({vertexShader:o_,fragmentShader:a_,side:Ye}));for(let U of[R,N])U.frustumCulled=!1,v.add(U);R.renderOrder=1,N.renderOrder=2;let _=new De(h,b({vertexShader:kp,fragmentShader:Hp,side:Pe,defines:{MIR:1},depthWrite:!1,depthFunc:Rr,blending:bc,blendSrc:Ec,blendDst:Tc,blendSrcAlpha:Ac,blendDstAlpha:Sc}));_.frustumCulled=!1,_.renderOrder=.5,_.visible=!1,v.add(_);let C=new rt,P=new rt,B=new rt,F=null,A=0;return{id:m,G:v,body:R,mir:_,face:u,h:c.h*(x?globalThis.LightPeople.legs(m,c.joints,c.h):1),bare:c.bare||0,tris:(c.ni+c.nl)/3,line:N,U:w,bone:(U,O)=>{let V=Bi.indexOf(U)*12,X=c.joints[U],q=y,H=G=>(q[V+G*4]*X[0]+q[V+G*4+1]*X[1]+q[V+G*4+2]*X[2]+q[V+G*4+3])*c.h;return(O||new rt).set(H(0),H(1),H(2)).add(w.uAt.value)},set(U,O,V){let X=V.weight;{let E=tf[m];if(E){let z=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*E[4];w.uFlk.value+=(z-w.uFlk.value)*Math.min(1,(V.dt||0)/E[5])}}i(U,{open:!1,br:(V.br||0)-.3+(X&&X.br||0)},y),x&&x(y);for(let E=0;E<kl*3;E++)T[E].fromArray(y,E*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((E,z)=>S(E,d[z])),S("spine",p[0]),S("upperChest",p[1]),w.uAt.value.set(O[0],O[1],O[2]);{let E=V.bb||0,z=V.ex||0;w.uBr.value.set(.009*E,.02*E,.0042*E-.003*z,.0035*E)}if(u?(w.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):w.uMo.value.set((V.blink||0)*c.mo,(V.mouth||0)*c.mo,(V.smile||0)*c.mo,(V.fight||0)*c.mo),X){w.uSm.value.fromArray(X.hair.out[0]),w.uSw.value.fromArray(X.hair.out[1]),w.uCm.value.fromArray(X.cloth.out[0]),w.uCt.value.fromArray(X.cloth.out[1]),X.mu.forEach((E,z)=>w.uMu.value[z].fromArray(E)),w.uFw.value.fromArray(X.flow),w.uFa.value.fromArray(X.flap);return}let q=Math.min(.05,V.dt||0),H=U.pel[1];if(F!=null&&q){let E=(H-F)/q;B.set(0,-(E-A)*.012,0),A+=(E-A)*Math.min(1,q*20)}else B.set(0,0,0);F=H,B.y=Math.max(-.12,Math.min(.12,B.y-A*.05));let G=V.wind||[0,0,0];B.x+=G[0],B.y+=G[1],B.z+=G[2],P.addScaledVector(B.sub(C).multiplyScalar(130).addScaledVector(P,-12),q),C.addScaledVector(P,q),C.length()>.6&&C.setLength(.6),w.uSw.value.copy(C),w.uSm.value.copy(C).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(C.x,C.z),w.uSw.value.y-=.12*Math.hypot(C.x,C.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var vT=jn(ea()),yT=jn(Vp()),MT=jn(Xp()),_T=jn(Wp()),wT=jn(Yp());var qp={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Qp={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},jp={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Jp={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Kp=(n,t)=>{let e={H:t.H};for(let i in Jp[n])e[i]=+(Jp[n][i]*(t[i]||1)).toFixed(4);return e};var f_=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],d_=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],p_=n=>f_.includes(n)?"m":d_.includes(n)?"f":"";var Zp={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1,tor:1,arm:1.03,sh:1.11},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Yl=Object.fromEntries(Object.keys(Zp).map(n=>[n,Kp(p_(n),Zp[n])])),$p={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:1.02,muU:1,muL:1.62,fat:.95,low:.2},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:.96,muU:.8,muL:1,fat:.48,low:.1},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:1.02,muU:1.42,muL:1.02,fat:.9,low:-.1},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.5,fat:.62,low:-.3},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.91,frame:1.02,muU:.98,muL:1.02,fat:.42,low:-.2},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.42,muL:1.04,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},tm={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},em={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},nm={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},im={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},sm={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Cn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},zi=(n,t,e)=>({tL:[n,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-n,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),nf={taku:{...Cn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...zi(.13,.1,.26)},sou:{...Cn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...zi(.09,.06,.2)},kai:{...Cn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...zi(.13,.1,.24)},nagi:{...Cn,sp:[-.035,.999,.03],ch:[.03,.999,-.03],hd:[.045,.997,0],pdrop:.055,tw:.05,hy:.08,aL:[.24,-.965,-.05],fL:[.03,-.965,.26],aR:[-.25,-.965,-.08],fR:[-.02,-.97,.24],tL:[.095,-.985,.07],sL:[.035,-.99,-.13],dL:[.36,0,.93],eL:[.36,0,.93],tR:[.012,-1,0],sR:[.012,-.998,-.05],dR:[-.14,0,.99],eR:[-.14,0,.99]},ren:{...Cn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Cn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Cn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Cn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...zi(.09,.06,.2)},mio:{...Cn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...zi(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Cn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...zi(.1,.07,.2)},tomo:{...Cn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...zi(.08,.05,.22)},shino:{...Cn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...zi(.05,.03,.16)},ritsu:{...Cn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...zi(.08,.05,.16)},maki:{...Cn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...zi(.14,.11,.26)}},Qr={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var jr=Math.PI*2;var rm=(n,t)=>n.map((e,i)=>e-t[i]),m_=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],sf=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},om=240,ql=44,g_=[.13,.14,.17],x_=[.62,.65,.7];function am(n,t,e,i,s,r){r&&(s=i,i=g_);let o=r?.64:1,a=r?x_:i,l=r?.16:.55,c=(u,m,x,T)=>n.line(u,m,T||i,(x||1)*o),h=t.dir([1,0,0]),f=(u,m)=>u.map((x,T)=>x+h[T]*m);for(let u of[t.rear,t.front]){let m=t.dir([0,1,0]),x=t.dir([0,0,1]),T=(y,d,p)=>u.map((S,w)=>S+(m[w]*Math.cos(y)+x[w]*Math.sin(y))*d+h[w]*p);for(let y=0;y<ql;y++){let d=y/ql*jr,p=(y+1)/ql*jr;c(T(d,t.radius,0),T(p,t.radius,0),1.7),y%2===0&&c(T(d,t.radius-.045,0),T(p+jr/ql,t.radius-.045,0),.7,a)}for(let y=0;y<10;y++){let d=t.spin+y/10*jr,p=y%2?.03:-.03;c(T(d,.02,p),T(d,t.radius-.045,0),l,a)}}for(let[u,m]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])c(u,m,2.4,s);c(t.seatTop,t.tail.map((u,m)=>(u+t.nose[m])/2),1.6);for(let u of[.045,-.045])c(f(t.bb,u*.7),f(t.rear,u),1.2,s),c(f(t.seatTop,u*.4),f(t.rear,u),1.2,s),c(f(t.headLow,u*.8),f(t.front,u),1.4,s);n.poly([t.nose,t.tailL,t.tail,t.tailR],i,!0,r?2:1.5),c(t.headTop,t.stem,1.8),c(t.barL,t.barR,1.7);for(let u of["L","R"])c(t["bar"+u],t["hood"+u],1.9),c(t["hood"+u],t["lever"+u],1.9),c(t["lever"+u],t["drop1"+u],1.2),c(t["drop1"+u],t["drop2"+u],1.7),c(t.stem,t["pad"+u],.9),c(t["pad"+u],t["aero"+u],1.3),c(t["aero"+u],t["tip"+u],1.3);{let u=sf(rm(t.armL,t.armR)),m=sf(m_(h,u)),x=.082,T=f(t.bb,-.05);for(let y=0;y<16;y++){let d=p=>T.map((S,w)=>{let b=sf(rm(u,h.map(v=>v*u.reduce((g,R,N)=>g+R*h[N],0))));return S+(b[w]*Math.cos(p)+m[w]*Math.sin(p))*x});c(d(y/16*jr),d((y+1)/16*jr),1)}c(T,f(t.rear,-.05),.6)}for(let u of["L","R"])c(t["bb"+u],t["arm"+u],2),c(t["arm"+u],t["pedal"+u],2.2);c(t.bbL,t.bbR,1.6)}var Ql=Math.PI/180,v_=(n,t,e)=>Math.max(t,Math.min(e,n)),Pn=(n,t,e)=>n+(t-n)*e,y_=n=>(n=v_(n,0,1),n*n*(3-2*n)),na=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},rf=n=>[0,Math.cos(n*Ql),Math.sin(n*Ql)];function jl(n,t){let e=y_((n+1.5)/4),i={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:rf(Pn(3,9,e)),ch:rf(Pn(1,7,e)),hd:rf(Pn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Ql),Math.sin(a*Ql)],r={L:[Pn(24,74,e),Pn(30,86,e)],R:[Pn(6,-24,e),Pn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[l,c]=r[o],h=s(a,l-c+72-20*e);i["t"+o]=na(s(a,l)),i["s"+o]=na(s(a,l-c)),i["d"+o]=i["e"+o]=na(h),i["p"+o]=0,i["y"+o]=0;let f=Math.sin(t*9+a)*.06*(1-e);i["a"+o]=na([a*Pn(.85,.42,e),Pn(.12,-.75,e)+f,a>0?Pn(0,-.5,e):Pn(.1,.6,e)]),i["f"+o]=na([a*Pn(.7,.05,e),Pn(.3,-.05,e),Pn(.35,.9,e)]),i["g"+o]=0}return i}var tr=es.scooter,cm=tr.half[1],lm=Math.PI/180,of=n=>[0,Math.cos(n*lm),Math.sin(n*lm)];function hm(n,t,e){let{L:i}=n,s=1/t,r=[tr.seat[0]*s,(tr.seat[1]+cm)*s,tr.seat[2]*s],o=n.clamp((e.v||0)/8,0,1),a={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:of(9+4*o),ch:of(16+5*o),hd:of(3+2*o)};for(let[l,c]of[["L",1],["R",-1]]){let h=[c*.115*s-r[0],.305*s+i.ank-r[1],.12*s-r[2]],[f,u]=n.reach(n.hip(a,c),h,i.thigh,i.shin,[c*.1,1,.9]),m=n.norm([c*.12,.02,1]);a["t"+l]=f,a["s"+l]=u,a["d"+l]=a["e"+l]=m,a["p"+l]=0,a["y"+l]=c*.12;let x=[c*tr.hands[0]*s-r[0],(tr.hands[1]+cm)*s-r[1],tr.hands[2]*s-r[2]];[a["a"+l],a["f"+l]]=n.arm(a,c,x,[c*.7,-1,-.2])}return a.lo=-r[1],n.place(a,n.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(n.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function um(n,t,e){let{L:i}=n,s=e.ride,r=n.ss((e.go||0)/4),o=Math.sin(s.t*1.7)*.012,a=n.clamp(s.acc*.035,-.12,.12),l=n.clamp(s.side*.03,-.1,.1)+o,c=.03+.012*r+.006*Math.sin(s.t*2.3),h={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:n.norm([l*.9-(e.bank||0)*.6,1,a+.03+.05*r]),ch:n.norm([l*.6-(e.bank||0)*.8,1,a*.7+.02+.04*r]),hd:n.norm([o-(e.bank||0),1,.05])},f=[l*.8,i.ank+i.thigh+i.shin+.03-c,a*.8+.01];for(let[m,x]of[["L",1],["R",-1]]){let T=[x*(.1+.04*r)-f[0],i.ank-f[1],(x>0?.05+.06*r:-.03-.07*r)-f[2]],[y,d]=n.reach(n.hip(h,x),T,i.thigh,i.shin,[x*.25,0,1]),p=n.norm([x*.28,0,1]);h["t"+m]=y,h["s"+m]=d,h["d"+m]=h["e"+m]=p,h["p"+m]=0,h["y"+m]=x*.28;let S=.2+.2*r+x*l*1.5;h["a"+m]=n.norm([x*S,-1,-.06-a]),h["f"+m]=n.norm([x*(S*.7),-1,.22+.2*r-a])}let u=Math.sin(Math.PI*n.clamp(s.t/.35,0,1));return h.lo=-f[1],n.place(u>.01?n.blend(h,{...jl(1.5,s.t),lo:h.lo},u*.8):h,n.frame({size:1,off:f,bank:e.bank||0,slope:Math.tan(n.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var oT=Math.PI*2,fm=(n,t,e)=>n+(t-n)*e,pm=(n,t,e)=>Math.max(t,Math.min(e,n)),Jl=n=>(n=pm(n,0,1),n*n*(3-2*n)),M_={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9}},__={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},dm=["squint","knit","brow","sad","smile","shrug","tire"];function mm(n,t){let e={...__,...M_[n]},i=(t||7)*7919%2147483647,s=()=>(i=i*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(dm.map(y=>[y,0]))},o=0,a=0,l=1,c=1.5,h=-1,f=0,u=0,m=0,x=0,T=4;return r.step=(y,d,p,S=0)=>{if(d=d||{},(l-=y)<0){let N=s()<.45,_=e.wide*(1-.8*S);o=N?0:(s()-.5)*1*_,a=N?0:(s()-.55)*.35*_,l=e.look*(.35+1.3*s()),Math.abs(o-r.x)>.3&&s()<.6&&h<0&&(h=0)}let w=p?p[0]:o,b=p?p[1]:a,v=1-Math.exp(-y/.035),g=1-Math.exp(-y/.32);r.x+=(w-r.x)*v,r.y+=(b-r.y)*v,r.hx+=(w*.55-r.hx)*g,r.hy+=(b*.5-r.hy)*g,h<0&&(c-=y)<0&&(h=0,f=s()<.18?1:0,c=e.blink*(.4+1.2*s())),h>=0&&(h+=y,r.blink=h<.07?Jl(h/.07):h<.1?1:1-Jl((h-.1)/.15),h>.27&&(r.blink=0,h=f?-0:-1,f&&(f=0,h=0))),(T-=y)<0&&(x=s()<.5?0:.35+.5*s(),T=3+4*s()),m+=(x-m)*(1-Math.exp(-y/.7));for(let N of dm){let _=N==="squint"||N==="shrug"?.12:N==="smile"||N==="sad"?e.late:.3;r.f[N]+=((d[N]||0)-r.f[N])*(1-Math.exp(-y/_))}u=(u+y*fm(e.breath,38,r.f.tire)/60)%1;let R=u<.4?Jl(u/.4):1-Jl((u-.4)/.5);return r.breath=(R-.45)*fm(1,1.8,r.f.tire),r.wake+=y,r.smile=pm(e.smile+.35*m+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var vm={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#a8714a",shine:"#a9bdd6"}},w_={bare:{lip:["#dd9284",.24],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},b_={},ym=n=>!!vm[n]&&!He,ia=n=>new rt(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),af=([n,t])=>{let e=ia(n);return new oe(e.x,e.y,e.z,t)};function uf(n,t,e){let i={...w_[e],...(b_[t]||{})[e]||{}};n.uLipC.value.copy(af(i.lip)),n.uChk.value.copy(af(i.cheek)),n.uLid.value.copy(af(i.lid))}var cf={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},A_={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]}};function ff(n,t,e){let i=cf[e]||A_[t]||cf.base,s=ia(i.tone),r=ia(cf.base.tone);n.uSkin.value.copy(s).divide(r),n.uMark.value.set(...i.mark,0)}var Mm=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,lf=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,27,.508,.022,.02,5],[0,17,.452,.012,.018,3],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],hf=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],gm=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],xm=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],S_=n=>n.toFixed(4),Jr=(n,t,e,i)=>`const vec${i-e} ${n}[${t.length}]=vec${i-e}[${t.length}](${t.map(s=>`vec${i-e}(${s.slice(e,i).map(S_).join(",")})`).join(",")});`,T_=`${Jr("LA",lf,0,3)}${Jr("LB",lf,3,6)}${Jr("RA",hf,0,3)}${Jr("RB",hf,3,6)}${Jr("FO",gm,0,4)}${Jr("PA",xm,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*r);}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${lf.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${hf.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${gm.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${xm.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,E_=`${Xr}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead,uDef,uWear;uniform vec3 uSkin;uniform vec4 uMark,uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${Mm}
${T_}
float gs(float x,float w){x/=w;return exp(-x*x);}
void main(){vec4 t=texture2D(map,vU);if(t.a<.5)discard;if(vGw>.2&&vGw<.3)discard;vec3 b=t.rgb,n=normalize(vN),v=normalize(cameraPosition-vP),m=normalize(vB);if(!gl_FrontFacing&&dot(n,v)<0.){n=-n;}
float skin=step(distance(vS,vec3(.941,.690,.643)),.03),hair=step(abs(vS.b-.353),.004)*step(vGw,.02),eye=step(.04,vGw)*step(vGw,.15),head=step(.02,vGw)*step(vGw,.04)*skin,mouth=step(distance(vS,vec3(.784,.604,.604)),.01);
if(hair>.5&&nape(vU.x*uTuft,vH))discard;
// \u9AEA\u306E\u5149\u306F\u3001\u6BDB\u675F\u3054\u3068\u3067\u306A\u304F\u3001\u982D\u306E\u307E\u308B\u307F\u306B\u305D\u3063\u3066\u53D7\u3051\u308B\uFF08\u306A\u3081\u3089\u304B\u306A\u9AEA\u306B\u898B\u305B\u308B\uFF09
if(hair>.5){n=normalize(mix(n,normalize(vHc),.72));m=normalize(mix(m,normalize(vH-vec3(0.,1.432,-.012)),.72));}
vec3 q0=vec3(0.,1.38627,-.02471)+(vH-vec3(0.,1.38627,-.02471))*uHead;float ax=abs(q0.x),cloth=(1.-skin)*(1.-hair)*(1.-eye)*(1.-mouth)*step(vGw,.02);
// \u7B4B\u8089\u306E\u8D77\u4F0F\u3068\u3001\u670D\u306E\u3057\u308F\uFF1A\u9762\u306E\u5411\u304D\u3092\u3001\u8D77\u4F0F\u306E\u5206\u3060\u3051\u304B\u305F\u3080\u3051\u308B
float bump=0.,cave=0.;{float H=skin>.5&&head<.5||cloth>.5?hill(q0,skin):0.;vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,n),r2=cross(n,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(H)*r1+dFdy(H)*r2),n2=normalize(abs(de)*n-g+n*1e-12);if(H!=0.){bump=clamp((dot(n2,uSun)-dot(n,uSun))*.6+(dot(n2,v)-dot(n,v))*.8,-.6,.6);cave=clamp(-H*260.,0.,1.);n=normalize(mix(n,n2,.85));}}
float neck=skin*max((1.-head)*smoothstep(1.262,1.285,q0.y)*step(ax,.07),head*max(step(q0.y,1.366)*step(vH.z,.050),.38));float d=dot(n,uSun),sh=mix(shadow(vP,n),1.,neck),nv=max(0.,dot(n,v)),up=n.y*.5+.5;
vec3 amb=mix(uGndC,uSkyC,mix(.62,up,.45)),lamp=vec3(0.);for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q),a=uLamp[i].w/(1.+r*r*.09),k=dot(n,q/r);lamp+=uLampC*a*(.45+.55*smoothstep(-.05,.1,k));}
float lit=mix(mix(smoothstep(-.03,.06,d+.02),smoothstep(-.14,.12,d),skin),smoothstep(-.42,-.28,d),head)*sh;
lit*=1.-skin*step(ax,.07)*max((1.-head)*smoothstep(-.004,.003,q0.y-1.336-ax*.12),head*step(q0.y,1.366)*smoothstep(.052,.040,vH.z)*smoothstep(-.1,-.4,vB.y));
// \u5F71\u306E\u8272\uFF1A\u96E8\u4E0A\u304C\u308A\u306E\u7A7A\u6C17\u306E\u3088\u3046\u306B\u3001\u9752\u307F\u306E\u3042\u308B\u3001\u3046\u3059\u3044\u5F71
vec3 tint=vec3(.78,.86,1.0),gloss=vec3(0.);
if(hair>.5){b=mix(b,vec3(dot(b,vec3(.33)))*vec3(.98,.99,1.06),.55);b=mix(b,min(b,vec3(.225,.225,.25)),.85);float j=nz(vU.x*80.)*.6+nz(vU.x*223.+3.)*.4,dn=smoothstep(.75,-.25,m.y);b*=vec3(.96,.99,1.08);b=mix(b,uTip,vS.r*(.12+.38*j));b*=.95+.10*j;
 b*=mix(vec3(1.),vec3(.76,.78,.90),max(vS.g,smoothstep(.05,-.6,m.y)*.6));b+=vec3(.045,.062,.098)*smoothstep(-.35,.8,m.y+(j-.5)*.12);
 // \u5149\u306E\u8F2A\uFF1A\u7D30\u3044\u6BDB\u306E1\u672C\u305A\u3064\u306E\u3001\u9577\u3055\u306E\u3061\u304C\u3046\u5149\u3092\u3001\u540C\u3058\u9AD8\u3055\u306B\u306A\u3089\u3079\u308B
 float u=vU.x*uTuft,cl=nz(u*1.3+5.),hi=0.;for(int k=0;k<3;k++){float q=u*(k==0?5.:k==1?11.:23.)+float(k)*.37,f=fract(q),r=h1(floor(q)+float(k)*17.),w=1.-abs(f*2.-1.),y=m.y-.52-(cl-.5)*.16-(r-.5)*.05,g=(k==0?.12:k==1?.10:.07)*(.25+.75*r)*(.35+.65*w),aa=max(fwidth(y),.02);hi+=smoothstep(aa,-aa,abs(y)-g)*step(.25,r)*(k==0?.5:.32);}
 b=mix(b,uShine,min(1.,hi)*smoothstep(.2,.6,nv)*.50*(1.-vS.g)*(.55+.45*cl));
 float sn=nz(vU.x*90.+4.),fw=fwidth(sn);b*=1.-.22*smoothstep(1.4,.4,abs(sn-.5)/max(fw,1e-5))*step(fw,.12);tint=vec3(.80,.87,1.02);
 // 1\u672C\u305A\u3064\u306E\u6BDB\u306E\u6D41\u308C\uFF08\u8FD1\u304F\u3060\u3051\u3002\u9060\u304F\u3067\u306F\u6D88\u3048\u308B\uFF09
 float fs=vU.x*uTuft*9.,fa=fwidth(fs);b*=1.+(nz(fs)-.5)*.26*smoothstep(.9,.25,fa)+(nz(fs*2.7+9.)-.5)*.14*smoothstep(.9,.25,fa*2.7);}
if(skin>.5){tint=vec3(.94,.80,.84);
 // \u306F\u3060\uFF1A\u8272\u3042\u3044\uFF08uSkin\uFF09\u3001\u65E5\u3084\u3051\uFF08\u3044\u3064\u3082\u306E\u904B\u52D5\u7740\u304B\u3089\u51FA\u3066\u3044\u308B\u6240\u3060\u3051\uFF09\u3001\u305D\u3070\u304B\u3059\u3001\u8D64\u307F
 float out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);vec3 deep=vec3(.93,.76,.76);
 b*=1.+bump*.55;b=mix(b,b*vec3(.90,.76,.75),cave*.45);b*=mix(vec3(1.),vec3(1.,.89,.88),pow(1.-nv,1.8)*.6);
 if(head<.5){float jw=q0.y-1.336-ax*.12,ao=smoothstep(-.05,0.,jw)*step(ax,.07)*.35*step(1.26,q0.y);if(uWear>.5)ao=max(ao,max(smoothstep(.618,.672,q0.y)*step(ax,.2)*step(q0.y,.70)*.65,smoothstep(.268,.218,ax)*step(.19,ax)*step(1.1,q0.y)*.6));b*=mix(vec3(1.),vec3(.93,.80,.82),ao);}
 if(head>.5&&vB.z>-.2){float x=vH.x,y=vH.y,a=abs(x),s=vSb.x<0.?-1.:1.;
  // \u9854\u306E\u6DF1\u307F\uFF1A\u9F3B\u3059\u3058\u306E\u6A2A\u3001\u76EE\u306E\u304F\u307C\u307F\u3001\u307B\u304A\u306E\u4E0B\u3001\u304F\u3061\u3073\u308B\u306E\u4E0B\u3001\u751F\u3048\u304E\u308F\u3092\u3001\u3046\u3059\u3044\u8D64\u307F\u3067\u91CD\u306D\u308B
  float k=gs(x+s*.0050,.0036)*smoothstep(1.403,1.410,y)*smoothstep(1.446,1.424,y)*.62+gs(x,.0062)*gs(y-1.4003,.0020)*.60+gs(a-.0165,.0062)*gs(y-1.4495,.0075)*.38+gs(a-.036,.015)*gs(y-1.4262,.0016)*.32+gs((y-1.388)-(a-.050)*.7,.018)*smoothstep(.022,.062,a)*(x*s<0.?.30:.12)+gs(x,.0095)*gs(y-uAtF.x+.0102,.0021)*.55+smoothstep(1.476,1.512,y)*.30+gs(a-.0325,.017)*gs(y-1.4665,.0045)*.30;
  b*=mix(vec3(1.),deep,min(k,1.));
  gloss+=vec3(1.,.97,.95)*(gs(x-s*.0010,.0016)*smoothstep(1.411,1.417,y)*smoothstep(1.436,1.426,y)*.055+gs(x-s*.0016,.0022)*gs(y-1.4092,.0020)*.13+gs(a-.050,.0095)*gs(y-1.4262,.0052)*.050+gs(x,.0075)*gs(y-1.3640,.0036)*.035+gs(x,.020)*gs(y-1.478,.010)*.03);
  if(uMark.y>0.){vec2 g=vec2(x+y*.31,y-x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((a-.026)/.024,2.)-pow((y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}
  vec2 q=vec2(a-.047,y-uAtF.w);float bl=exp(-dot(q/vec2(.0145,.0080),q/vec2(.0145,.0080)));b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z)));
  float ly=y-uAtF.x+x*x*-6.,lx=x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r)*step(.3,b.g);b=mix(b,b*uLipC.rgb*1.12,lp*uLipC.a);b=mix(b,b*vec3(.92,.78,.78),lp*step(0.,ly)*.45);gloss+=vec3(.16)*(.35+uLipC.a)*exp(-pow((x-s*.002)/.0040,2.)-pow((ly+.0030)/.0009,2.));
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*smoothstep(1.,.2,dot(e,e)));}}
if(cloth>.5){b*=1.+bump*.5;if(uWear>.5){float ao=smoothstep(.845,.8949,q0.y)*step(q0.y,.8949)*step(.6,q0.y)*.6+smoothstep(1.21,1.15,q0.y)*smoothstep(1.03,1.13,q0.y)*smoothstep(.085,.118,ax)*step(ax,.2)*.35;b*=mix(vec3(1.),vec3(.66,.72,.88),ao);}}
if(mouth>.5){ // \u53E3\u306E\u4E2D\uFF1A\u5965\u306F\u6697\u304F\u3001\u4E0A\u306E\u6B6F\u304C\u5C11\u3057\u898B\u3048\u308B
 float w=clamp(vMo.y,0.,1.);b=mix(vec3(.42,.13,.14),vec3(.86,.42,.40),smoothstep(-.0035,-.0105,vMo.z));b=mix(b,vec3(.98,.97,.96),step(.4,w)*smoothstep(-.0037+vMo.x*vMo.x*10.,-.0031+vMo.x*vMo.x*10.,vMo.z)*step(abs(vMo.x),.0165));}
vec3 L=amb+uSunC*.82+lamp,D=amb*.98+uSunC*.50+lamp*.9;vec3 c=b*mix(D*tint,L,lit);
// \u660E\u308B\u3044\u6240\u3068\u5F71\u306E\u5883\u306B\u3001\u4E2D\u9593\u306E\u8272\u30921\u6BB5
c*=mix(vec3(1.),vec3(.955,.965,1.),(1.-head)*(1.-smoothstep(.10,.42,d))*lit);
if(skin>.5)c+=b*vec3(.055,.012,.008)*exp(-pow((d+(head>.5?.35:-.01))*8.,2.))*sh;c+=gloss*L;if(skin>.5)c*=vec3(1.045,1.055,1.085);
// \u3075\u3061\u306E\u5149\uFF1A\u7D30\u304F\u3001\u7A7A\u306E\u8272\u3067
float fr=1.-nv,rim=smoothstep(.70,.80,fr)*(.35+.65*smoothstep(-.25,.35,dot(n,uSun))*sh);c+=(uSunC*.30+uSkyC*.26)*(b*.5+.30)*rim*(1.-eye)*(1.-mouth)*(1.-.55*head)*(1.-.45*hair);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.09,.14,.22)*gs(vH.y-1.4475,.0042)+vec3(.10,.09,.07)*gs(vH.y-1.4345,.0030));}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function _m(n,t,e,i,s,r=.5){let o=vm[n],a={uDef:{value:r},uWear:{value:1},uTuft:{value:o.tuft||60},uHead:{value:s},uSkin:{value:new rt(1,1,1)},uMark:{value:new oe},uTip:{value:ia(o.tip)},uShine:{value:ia(o.shine)},uGaze:{value:new rt},uFace:{value:new oe},uLipC:{value:new oe},uChk:{value:new oe},uLid:{value:new oe},uAtF:{value:new oe(o.lipY,o.mouthW,o.eyeX,o.cheekY)}};uf(a,n,"bare"),ff(a,n);let l=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,c=f=>f.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",l+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new We({uniforms:Object.assign({},t.uniforms,Be,e,a),side:Pe,fragmentShader:E_,vertexShader:`attribute vec3 cm;uniform float uAct[${i}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+c(t.vertexShader).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),0.,0.);vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${o.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:a}}function wm(n,t,e){let i=n.material,s=new De(n.geometry,new We({side:Ye,uniforms:Object.assign({},i.uniforms,Be,t,{uPx:{value:42e-5},uTuft:{value:60}}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+i.vertexShader.replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:`${Xr}${Mm}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>1.372&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return s.frustumCulled=!1,s}var Sm=window.LightJoints,df=window.LightGait,Kr=window.LightStride,R_=window.LightStand,Kl=window.LightWeight,er=window.LightPeople,xf=window.TriCore,yi=window.TriBike,sa=window.TriSwim,oa=window.TriBody,ei=window.TriMuscle,C_={...qp,...nm},P_={...Qp,...im},I_={...jp,...sm},{clamp:ni,mix:th,ss:pf,soft:IT,sub:ra,add:mf,len:Zl,reach:L_}=xf,D_={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...em},bm=[["L","left",1],["R","right",-1]],gf=(n,t,e)=>{if(e<=0)return n;if(e>=1)return t;let i={};for(let s in t){let r=n[s],o=t[s];i[s]=r==null?o:typeof o=="number"?th(r,o,e):o.map((a,l)=>th(r[l],a,e))}return i};er.TABLE.asa=er.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let n in Yl)er.TABLE[n]={body:{...Yl[n]},...tm[n]},oa.MADE[n]=$p[n];var vf=n=>Object.assign({},er.get(n,"body"),oa.BASE,oa.MADE[n]);function Am(n,t){let e=Object.assign(vf(n),t||{});return Object.assign(er.TABLE[n].body,e,oa.girths(e)),oa.body(e)}async function Tm(n){let t=await Gp(n),e={};for(let i of t.ids)e[i]=Am(i);return{ids:t.ids,body:i=>e[i],flesh:vf,shape:(i,s)=>e[i]=Am(i,s),make:i=>U_(t,i,e[i])}}var B_=(n,t,e,i,s)=>{if(!nf[n])return R_.joints(n==="asa"?"rina":n,t,e,i);let r=er.sway(nf[n],n,i),o=Object.assign({},r,{ch:[r.ch[0],r.ch[1],r.ch[2]-.012*e],br:.25*e});if(s){let a=Math.sin(i*.37)*.6+Math.sin(i*.83+1)*.4,l=s.f.shrug;o.ch=[r.ch[0]-.012*a,r.ch[1],r.ch[2]-.016*s.breath+.05*l],o.sp=[r.sp[0]+.01*a,r.sp[1],r.sp[2]],o.pdrop=r.pdrop*(1+.25*a),o.hy=r.hy+s.hx,o.hd=[r.hd[0]+.012*a+.03*s.hx,r.hd[1],r.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let c of["aL","aR","fL","fR"])o[c]=[r[c][0]*(1+.05*s.breath-.35*l),r[c][1],r[c][2]+.012*a+(c[0]==="f"?.12:.05)*l]}return Sm.joints({q:o,yaw:t,bank:0},[0,0,0])},z_=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,N_=`${Xr}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${He?"":`{${z_}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,$l=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],F_=n=>{n=ni(n,2,6.5);let t=0;for(;t<$l.length-2&&n>$l[t+1][0];)t++;let[e,i]=$l[t],[s,r]=$l[t+1];return Math.min(1,th(i,r,(n-e)/(s-e))/Kr.stepLen(n))};function U_(n,t,e){let i=n.make(t),s=i.h,r=new Qe,o=new Float32Array(ei.N*2),a={uInk:{value:new he(1,1,1)},uBg:Be.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new he(1,.36,.12)},uAct:{value:o}},l=vf(t),c=i.body.geometry.toNonIndexed(),h=c.attributes.position,f=h.count,u=c.attributes.si.array,m=c.attributes.sw.array,x=c.attributes.normal.array,T=c.attributes.mu.array,y=i.U.uLo.value,d=i.U.uSz.value,p=new Float32Array(f*3);for(let D=0;D<f;D++){let k=0;for(let st=1;st<4;st++)m[D*4+st]>m[D*4+k]&&(k=st);let j=y.x+h.getX(D)*d.x,K=y.y+h.getY(D)*d.y,Y=y.z+h.getZ(D)*d.z,tt=c.attributes.sway.array[D]>0,[J,$]=tt?[0,0]:ei.where(j,K,Y,x[D*3+2]/127,x[D*3+1]/127,Bi[u[D*4+k]]);p[D*3]=D%3,p[D*3+1]=J+(j<0?ei.N:0),p[D*3+2]=$,J===8&&$>0&&(T[D*4]=(j>0?0:4)+3,T[D*4+1]=Math.round($*127))}c.setAttribute("cm",new tn(p,3)),c.deleteAttribute("line");let S=i.body.material,w=ym(t)?_m(t,S,a,ei.N*2,Qr[t]||.9,ni(.5+(l.muL-1)*.9+(1-l.fat)*.5,.2,1.1)):null,b=w?w.mat:new We({uniforms:Object.assign({},S.uniforms,Be,a),side:Pe,fragmentShader:N_,vertexShader:`attribute vec3 cm;uniform float uAct[${ei.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Qr[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Qr[t]?".036":".055")+",q.z)*step("+(Qr[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),v=new De(c,b);v.frustumCulled=!1,r.add(v),w&&r.add(wm(i.line,{},Qr[t]||.9));let g=w?mm(t,t.charCodeAt(0)+t.length):null,R={color:new he(1,1,1)},N=new Vr(om);r.add(N.mesh),N.mesh.visible=!1;let _=new he,C=df.create({},s),P=Kr.create(C_[t]||{},s),B=Kl.create(D_[t],er.get(t,"wear")),F=ei.create(),A=yi.create(P_[t],s),U=sa.create(I_[t],s),O=P.st.len||1;Kr.stand(P,0),Kr.go(P);let V=0,X=2,q="",H=0,G={k:0},I=new rt,M=D=>i.bone(D,I).toArray(),E=(D,k,j)=>Sm.joints({q:D,yaw:k,lo:D.lo,bank:-(j||0)},[0,0,0]),z=Yl[t]?3:2;function L(D,k,j,K){let Y=mf(k,D.hiL.map(($,st)=>($+D.hiR[st])/2*s)),tt={dt:0,bb:j.bb,wind:j.wind,lid:j.lid,blink:j.blink,smile:j.smile},J=k;for(let $=0,st=K?z:1;$<st;$++){i.set(D,J,tt);let ct=M("leftUpperLeg"),ot=M("rightUpperLeg");if(J=J.map((dt,ft)=>dt+Y[ft]-(ct[ft]+ot[ft])/2),K)for(let[dt,ft]of bm){let vt=M(ft+"UpperArm"),Pt=M(ft+"LowerArm"),Dt=M(ft+"Hand"),et=Y.map((pe,Yt)=>pe-(ct[Yt]+ot[Yt])/2),St=mf(vt,et),Et=ra(D["el"+dt],D["sh"+dt]),[Xt,yt]=L_(St,K[dt],Zl(ra(Pt,vt)),Zl(ra(Dt,Pt)),Et);D["el"+dt]=mf(D["sh"+dt],Xt,.25),D["fd"+dt]=yt}}return i.set(D,J,j),J}{let D=[0,1].map(k=>{let j=yi.create({},s);for(let st=0;st<90;st++)yi.step(j,{v:9,lean:k},.05);let K=yi.body(j,yi.pose(j),{unit:1,at:[0,0,0]});L(K,[0,0,0],{dt:0});let Y=M("leftUpperArm"),tt=M("rightUpperArm"),J=M("leftLowerArm"),$=M("leftHand");return{sh:[(Y[0]-tt[0])/2/s,((Y[1]+tt[1])/2-yi.GEOM.bb)/s,(Y[2]+tt[2])/2/s],ua:Zl(ra(J,Y))/s,fa:Zl(ra($,J))/s}});yi.tune(A,D[0].sh,D[1].sh,D[0].ua,D[0].fa)}return{id:t,root:r,look:a,bikeMat:R,dressy:!!w,makeup:D=>w&&uf(w.U,t,D),skin:D=>w&&ff(w.U,t,D),body:e,act:F.act,bike:A,run:P,get hit(){return q},get stroke(){return U.ph},head:()=>i.bone("head"),bone:D=>i.bone(D),set(D,k,j){q="";let K=D.yaw,Y=Math.sin(K),tt=Math.cos(K),J=[D.x,D.y,D.z];V+=((D.air?1:0)-V)*(1-Math.exp(-j/.07)),(X-=j)<-.14&&(X=2+Math.random()*3);let $={dt:j,wind:[0,0,0],blink:X<0?1:0,lid:X<0?1:0,smile:D.joy?.7:.15,mouth:0,ef:0};if(N.mesh.visible=D.mode==="bike"&&!D.ride,g){let st=null;if(D.look){let Pt=i.bone("head",I),Dt=D.look[0]-Pt.x,et=D.look[1]-Pt.y-.06,St=D.look[2]-Pt.z,Et=Math.atan2(Dt*Math.cos(K)-St*Math.sin(K),Dt*Math.sin(K)+St*Math.cos(K));st=[ni(Et,-.95,.95),ni(Math.atan2(et,Math.hypot(Dt,St)),-.4,.4)]}let ct=g.step(j,D.feel,st,D.v>.5?1:0),ot=ct.f,dt=w.U;$.blink=$.lid=Math.max(ct.blink,.42*ot.squint),$.smile=Math.max(ct.smile,D.joy?.85:0),$.bb=ct.breath*1.1;let ft=ni((ct.x-ct.hx)*1.5,-1,1),vt=ni((ct.y-ct.hy)*2.4,-1,1);dt.uGaze.value.set(.0046*ft,.003*vt,-.007*ni($.blink*2-1,0,1)),dt.uFace.value.set(ot.brow-.35*ot.squint+.06*ct.breath,ot.knit+.3*ot.squint,ot.squint+.5*$.smile,ot.sad)}if(D.ride){let st=D.go||0;$.wind=[-Y*st*.035,.012*st,-tt*st*.035],D.ride.kind==="scooter"?L(hm(xf,s,D),J,$,D.ride.hands):L(um(xf,s,D),J,$),ei.rest(F,j)}else if(D.mode==="bike"){let st=Math.tan(ni(D.tilt||0,-1,1)),ct=!D.coast&&!D.air&&!D.dash&&st>(G.k>.5?.04:.08)&&D.v<9&&D.v>.8?1:0;G.k=ct,yi.step(A,{v:D.v,lean:D.dash?1:0,stand:ct,coast:D.coast,air:D.air},j);let ot=yi.pose(A),dt={yaw:K,bank:D.bank||0,slope:st},ft=yi.body(A,ot,{unit:1,at:[0,0,0],...dt}),vt=yi.parts(A,{at:J,...dt});$.wind=[-Y*D.v*.035,.012*D.v,-tt*D.v*.035],L(ft,J,$,{L:vt.wristL,R:vt.wristR}),ei.rest(F,j);let Pt=R.color.getRGB(_,an).toArray(),Dt=a.uInk.value.toArray();N.begin(),am(N,vt,0,Pt,Dt.map((et,St)=>th(et,Pt[St],.45)),!He),N.end()}else if(D.mode==="swim"){let st=Math.sin(k*1.7)*.05;D.dash&&!U.one&&U.push<.6&&sa.pull(U),sa.step(U,{v:D.v,under:D.surf?0:1,push:D.dash?1:ni(D.v/3.4,0,.85)},j);let ct=pf(U.sp),ot=sa.body(U,sa.pose(U,{}),{unit:1,at:[0,0,0],yaw:K,pitch:D.pitch||0,bank:D.bank||0});U.hit&&D.surf&&(q=U.hit),$.wind=[-Y*D.v*.05+tt*st,.07*(1-ct)-(D.vy||0)*.05,-tt*D.v*.05-Y*st],L(ot,J,$),ei.rest(F,j)}else{let st=D.v,ct=pf((st-1.9)/.9),ot=j?(st-H)/j:0;H=st,df.step(C,Math.min(st,2.4),j,D.slope||0),P.st.len=O*F_(Math.max(st,2.2)),Kr.step(P,{v:Math.max(st,2.2),a:ni(D.acc==null?ot:D.acc,-5,5),slope:D.slope||0},j),!D.air&&st>.4&&(q=st>2.2?P.hit:C.hit);let dt=ct<1?E(df.pose(C,Math.sin(k*1.7)*.4),K):null;if(ct>0){let Pt=Kr.pose(P,{dig:ni((st-4.5)/3.5,0,.55)});D.air&&(P.load=0),Kl.body(B,P,Pt,j);let Dt=E(Pt,K,D.bank);dt=dt?gf(dt,Dt,ct):Dt}let ft=ni(1-st/.5,0,1);ft>0&&(dt=gf(dt,B_(t,K,Math.sin(k*1.7),k,g),ft)),V>.01&&(dt=gf(dt,E(jl(D.vy||0,k),K),pf(V))),D.air||ct<=0?ei.rest(F,j):ei.step(F,P,j,{acc:D.acc||0,slope:D.slope||0});let vt=P.v;P.v=st/s,Kl.soft(B,P,dt,K,j),P.v=vt,bm.forEach(([Pt],Dt)=>{let et=F.act[Pt],St=B.mu,Et=Kl.P.bulge;St[Dt*4][0]=Et[0]*et[1]*l.muL,St[Dt*4+1][0]=Et[1]*et[2]*l.muL,St[Dt*4+2][0]=Et[2]*et[3]*l.muL,St[Dt*4+3][0]=.006*et[8]*l.muU}),$.weight=B,i.set(dt,J,$)}this.lid=$.lid,o.set(F.act.L,0),o.set(F.act.R,ei.N)}}}var Cs=(n,t,e)=>Math.max(t,Math.min(e,n));function Zr(n,t,e,i,s,r){let o=Math.round((e-n)/s)+1,a=Math.round((i-t)/s)+1,l=new Float32Array(o*a);for(let f=0;f<a;f++)for(let u=0;u<o;u++)l[f*o+u]=r(n+u*s,t+f*s);let c=(f,u)=>{let m=Cs((f-n)/s,0,o-1.001),x=Cs((u-t)/s,0,a-1.001),T=m|0,y=x|0,d=m-T,p=x-y,S=y*o+T,w=l[S],b=l[S+1],v=l[S+o],g=l[S+o+1];return d+p<1?w+(b-w)*d+(v-w)*p:g+(v-g)*(1-d)+(b-g)*(1-p)},h={x0:n,z0:t,step:s,nx:o,nz:a,h:l,at:c};return c.field=h,h}function $r(n){let t={g:n.g,drag:n.drag||0,at:n.at,solids:[],props:[],grid:new Map},e=(o,a,l,c)=>{let h=t.seen=(t.seen||0)+1;for(let f=Math.floor((o-l)/8);f<=Math.floor((o+l)/8);f++)for(let u=Math.floor((a-l)/8);u<=Math.floor((a+l)/8);u++)for(let m of t.grid.get(f+","+u)||[])m.seen!==h&&(m.seen=h,c(m))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let l=Math.floor((o.x-a)/8);l<=Math.floor((o.x+a)/8);l++)for(let c=Math.floor((o.z-a)/8);c<=Math.floor((o.z+a)/8);c++){let h=l+","+c;t.grid.has(h)||t.grid.set(h,[]),t.grid.get(h).push(o)}return t.solids.push(o),o};let i=(o,a,l)=>{let c=a-o.x,h=l-o.z;return[c*o.c-h*o.s,c*o.s+h*o.c]},s=(o,a,l)=>[o.x+a*o.c+l*o.s,o.z-a*o.s+l*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*Cs((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,l,c)=>{let h=t.at(o,a),f=null;return e(o,a,.1,u=>{let m;if(u.r){if(Math.hypot(o-u.x,a-u.z)>u.r)return;m=u.y1}else{let[x,T]=i(u,o,a);if(Math.abs(x)>u.hx||Math.abs(T)>u.hz)return;m=r(u,T)}m>h&&m<=l+(c??.42)&&(h=m,f=u)}),t.on=f,h},t.push=(o,a,l,c)=>{let h=null,f=o.y+(c??.42),u=o.y+l;for(let m=0;m<2;m++)e(o.x,o.z,a+.1,x=>{if(x.r){if(x.y1<=f||x.y0>=u)return;let R=o.x-x.x,N=o.z-x.z,_=Math.hypot(R,N)||1e-4,C=x.r+a-_;C>0&&(o.x+=R/_*C,o.z+=N/_*C,h=[R/_,N/_]);return}let[T,y]=i(x,o.x,o.z);if(r(x,y)<=f||x.y0>=u)return;let d=Cs(T,-x.hx,x.hx),p=Cs(y,-x.hz,x.hz),S=T-d,w=y-p,b=Math.hypot(S,w);if(b>=a)return;if(b<1e-5){let R=x.hx-Math.abs(T),N=x.hz-Math.abs(y);R<N?(S=Math.sign(T)||1,w=0,b=-R):(S=0,w=Math.sign(y)||1,b=-N)}else S/=b,w/=b;let[v,g]=s(x,T+S*(a-b),y+w*(a-b));o.x=v,o.z=g,h=[S*x.c+w*x.s,-S*x.s+w*x.c]});return h},t.clear=(o,a)=>{for(let c=2;c<=18;c++){let h=c/18,f=o[0]+(a[0]-o[0])*h,u=o[1]+(a[1]-o[1])*h,m=o[2]+(a[2]-o[2])*h,x=u<t.at(f,m)+.2;if(x||e(f,m,.25,T=>{if(!(T.thin||x)&&!(u<T.y0||u>T.y1+Math.max(0,T.slope||0)))if(T.r)Math.hypot(f-T.x,m-T.z)<T.r+.2&&(x=!0);else{let[y,d]=i(T,f,m);Math.abs(y)<T.hx+.2&&Math.abs(d)<T.hz+.2&&(x=!0)}}),x)return Math.max(.12,(c-1.4)/18)}return 1},t.box=(o,a,l,c,h,f,u,m)=>{let x=(u||0)/2,T=Object.assign({hx:c,hy:h,hz:f,c:[o,a+h,l],rot:[0,Math.sin(x),0,Math.cos(x)],fric:.5,bounce:.1,R:Math.hypot(c,h,f)},m);return T.mass==null&&(T.mass=T.cone?3.2*c*c*h/.0144:c*h*f*8*24),T.home={c:T.c.slice(),rot:T.rot.slice()},t.props.push(T),T},t.ball=(o,a,l,c,h)=>{let f=Object.assign({r:c,c:[o,a+c,l],rot:[0,0,0,1],fric:.7,bounce:.6,R:c},h);return f.mass==null&&(f.mass=4*Math.PI*c*c*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,l,c,h]=o.rot;return[[1-2*(l*l+c*c),2*(a*l+c*h),2*(a*c-l*h)],[2*(a*l-c*h),1-2*(a*a+c*c),2*(l*c+a*h)],[2*(a*c+l*h),2*(l*c-a*h),1-2*(a*a+l*l)],o.c]},t}function Em(n,t){let e=n.length,i=n[0].length,s=[],r=(h,f,u,m,x)=>.5*(2*f+(u-h)*x+(2*h-5*f+4*u-m)*x*x+(3*f-h-3*u+m)*x*x*x),o=h=>t?n[(h+e)%e]:n[Cs(h,0,e-1)],a=0;for(let h=0;h<(t?e:e-1);h++)for(let f=0;f<16;f++){let u=[];for(let m=0;m<i;m++)u.push(r(o(h-1)[m],o(h)[m],o(h+1)[m],o(h+2)[m],f/16));s.push(u)}return s.push(o(t?0:e-1).slice()),s.forEach((h,f)=>{f&&(a+=Math.hypot(h[0]-s[f-1][0],h[1]-s[f-1][1])),h.s=a}),{S:s,L:a,at:h=>{h=Cs(h,0,a);let f=0,u=s.length-1;for(;u-f>1;){let T=f+u>>1;s[T].s<=h?f=T:u=T}let m=(h-s[f].s)/(s[u].s-s[f].s||1),x=s[f].map((T,y)=>T+(s[u][y]-T)*m);return x.yaw=Math.atan2(s[u][0]-s[f][0],s[u][1]-s[f][1]),x},near:(h,f)=>{let u=1e9,m=0,x=null;for(let T=1;T<s.length;T++){let y=s[T-1],d=s[T],p=d[0]-y[0],S=d[1]-y[1],w=p*p+S*S||1,b=Cs(((h-y[0])*p+(f-y[1])*S)/w,0,1),v=(h-y[0]-p*b)**2+(f-y[1]-S*b)**2;v<u&&(u=v,m=y.s+(d.s-y.s)*b,x=y.map((g,R)=>g+(d[R]-g)*b))}return{d:Math.sqrt(u),s:m,p:x}}}}var yf=8,aa=26,In=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function eh(n,t,e){e=e||[];let i=new Map;n.forEach((u,m)=>{u.P=Em(u.pts),u.P.S.forEach(x=>{x[2]=u.h?u.h(x[0],x[1]):t(x[0],x[1])});for(let x=1;x<u.P.S.length;x++){let T=u.P.S[x-1],y=u.P.S[x],d=p=>Math.floor(p/yf);for(let p=d(Math.min(T[0],y[0])-aa);p<=d(Math.max(T[0],y[0])+aa);p++)for(let S=d(Math.min(T[1],y[1])-aa);S<=d(Math.max(T[1],y[1])+aa);S++){let w=p*4096+S;i.has(w)||i.set(w,[]),i.get(w).push(m,x)}}});for(let u of e)u.h==null&&(u.h=t(u.x,u.z));let s=(u,m,x)=>u.r?Math.max(0,Math.hypot(m-u.x,x-u.z)-u.r):Math.hypot(Math.max(0,Math.abs(m-u.x)-u.hx),Math.max(0,Math.abs(x-u.z)-u.hz));function r(u,m){let x=i.get(Math.floor(u/yf)*4096+Math.floor(m/yf)),T=new Map;if(!x)return[];for(let y=0;y<x.length;y+=2){let d=n[x[y]].P.S,p=d[x[y+1]-1],S=d[x[y+1]],w=S[0]-p[0],b=S[1]-p[1],v=w*w+b*b||1,g=Math.max(0,Math.min(1,((u-p[0])*w+(m-p[1])*b)/v)),R=Math.hypot(u-p[0]-w*g,m-p[1]-b*g),N=T.get(x[y]);(!N||R<N.d)&&T.set(x[y],{r:n[x[y]],d:R,s:p.s+(S.s-p.s)*g,h:p[2]+(S[2]-p[2])*g})}return[...T.values()]}function o(u,m){let x={d:99,r:null};for(let T of r(u,m))T.d-T.r.w<x.d&&(x={d:T.d-T.r.w,r:T.r,s:T.s,h:T.h});return x}function a(u,m,x,T,y){let d=0,p=0,S=99,w=(b,v)=>{let g=1/(b+.5)**3;d+=g,p+=g*v,S=Math.min(S,b)};for(let b of r(u,m))w(Math.max(0,b.d-b.r.w),b.h);for(let b of e){let v=s(b,u,m);v<aa&&w(v,b.h)}return d?p/d+(x-p/d)*In((S-T)/y):x}let l=(u,m)=>e.reduce((x,T)=>Math.min(x,s(T,u,m)),99),c=null;function h(){c=[],n.forEach((u,m)=>{if(u.rail)return;let x=Math.max(1,Math.round(u.P.L/7)),T=null;for(let y=0;y<=x;y++){let d=u.P.at(u.P.L*y/x),p={x:d[0],y:d[2],z:d[1],n:m,e:[]};T&&(p.e.push(T),T.e.push(p)),c.push(p),T=p}});for(let u=0;u<c.length;u++)for(let m=u+1;m<c.length;m++)c[u].n!==c[m].n&&Math.hypot(c[u].x-c[m].x,c[u].z-c[m].z)<5&&(c[u].e.push(c[m]),c[m].e.push(c[u]))}function f(u,m){c||h();let x=b=>c.reduce((v,g)=>Math.hypot(g.x-b[0],g.z-b[1])<Math.hypot(v.x-b[0],v.z-b[1])?g:v),T=x(u),y=x(m),d=new Map([[T,0]]),p=new Map,S=new Set([T]);for(;S.size;){let b=null;for(let v of S)(!b||d.get(v)<d.get(b))&&(b=v);if(S.delete(b),b===y)break;for(let v of b.e){let g=d.get(b)+Math.hypot(v.x-b.x,v.z-b.z);(!d.has(v)||g<d.get(v)-1e-6)&&(d.set(v,g),p.set(v,b),S.add(v))}}let w=[];for(let b=y;b;b=p.get(b))w.unshift([b.x,b.y,b.z]);return d.has(y)?w:null}return{roads:n,pads:e,around:r,near:o,ground:a,pad:l,way:f,by:u=>n.find(m=>m.id===u).P}}var ca=(n,t,e)=>{let i=n.at(t);return{x:i[0]+Math.cos(i.yaw)*e,z:i[1]-Math.sin(i.yaw)*e,y:i[2],yaw:i.yaw}};function to(){let n=[],t=(i,s)=>{let r=[],o=Math.cos(i.yaw),a=Math.sin(i.yaw);for(let l of[-1,-.33,.33,1])for(let c of[-1,-.33,.33,1]){let h=l*(i.hx+s),f=c*(i.hz+s);r.push([i.x+h*o+f*a,i.z-h*a+f*o])}return r},e=(i,[s,r],o)=>{let a=s-i.x,l=r-i.z,c=Math.cos(i.yaw),h=Math.sin(i.yaw);return Math.abs(a*c-l*h)<i.hx+o&&Math.abs(a*h+l*c)<i.hz+o};return{L:n,pts:t,take:i=>(i.yaw=i.yaw||0,n.push(i),i),free:(i,s)=>{i.yaw=i.yaw||0;let r=Math.hypot(i.hx,i.hz),o=t(i,0);return!n.some(a=>Math.hypot(a.x-i.x,a.z-i.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(l=>e(a,l,s))||t(a,0).some(l=>e(i,l,s))))},at:(i,s,r)=>n.some(o=>e(o,[i,s],r||0))}}function la(n,t,e,i,s,r,o){let a=n.wire;n.wire=!0,o=o||{};let[l,c,h,f]=e,u=t.at,m=o.up==null?.03:o.up,x=(T,y)=>{let d=0;for(;d<T;){let p=o.max||3;for(;p>1;p--){if(d+p>T)continue;let g=y(d),R=y(d+p),N=!0;for(let _=1;_<p*2&&N;_++){let C=_/(p*2),P=g[0]+(R[0]-g[0])*C,B=g[1]+(R[1]-g[1])*C;(Math.abs(u(P,B)-(u(...g)+(u(...R)-u(...g))*C))>.05||!r(P,B,u(P,B)))&&(N=!1)}if(N)break}let S=y(d),w=y(d+p),b=[(S[0]+w[0])/2,(S[1]+w[1])/2],v=r(b[0],b[1],u(b[0],b[1]));v&&(p>1||r(...S,u(...S))&&r(...w,u(...w)))&&n.line([S[0],u(...S)+m,S[1]],[w[0],u(...w)+m,w[1]],v,o.g,o.w),d+=p}};if(!o.only||o.only==="x")for(let T=c;T<=f+.01;T+=i)x(Math.round((h-l)/s),y=>[l+y*s,T]);if(!o.only||o.only==="z")for(let T=l;T<=h+.01;T+=o.gapZ||i)x(Math.round((f-c)/s),y=>[T,c+y*s]);n.wire=a}function eo(n,t,e,i){let s=n.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(i&&(n.fc=i(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),n.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));n.fc=s}function nh(n,t,e,i,s){let r=t.P.L,o=Math.ceil(r/i),a=4,l=(h,f)=>{let u=ca(t.P,r*h/o,t.w*(f/a*2-1));return[u.x,e(u.x,u.z)+s,u.z]},c=Array.from({length:a+1},(h,f)=>l(0,f));for(let h=1;h<=o;h++){let f=Array.from({length:a+1},(u,m)=>l(h,m));for(let u=0;u<a;u++)n.quad(c[u],f[u],f[u+1],c[u+1]);c=f}for(let h of t.P.close?[]:[0,r]){let f=t.P.at(h),u=Math.max(2,Math.ceil(t.w/i)),m=(x,T)=>{let y=t.w*x/u,d=T*Math.PI/8,p=f[0]+Math.cos(d)*y,S=f[1]+Math.sin(d)*y;return[p,e(p,S)+s,S]};for(let x=0;x<u;x++)for(let T=0;T<16;T++)n.quad(m(x,T),m(x,T+1),m(x+1,T+1),m(x+1,T))}}var nr=(n,t)=>n.map(e=>Math.max(0,Math.min(1,e*(1+t))));function Rm(n,t,e,i,s){let{nx:r,nz:o,h:a}=t,l=n.wire;n.wire=!0;for(let c=0;c<o-1;c++)for(let h=0;h<r-1;h++){let f=t.x0+h*t.step,u=t.z0+c*t.step,m=a[c*r+h],x=a[c*r+h+1],T=a[(c+1)*r+h],y=a[(c+1)*r+h+1],d=[[[f,m,u],[f,T,u+t.step],[f+t.step,x,u]],[[f+t.step,x,u],[f,T,u+t.step],[f+t.step,y,u+t.step]]];for(let p of d){let S=Math.min(p[0][1],p[1][1],p[2][1]),w=Math.max(p[0][1],p[1][1],p[2][1]);for(let b=Math.ceil(S/e);b*e<w;b++){let v=b*e+1e-4,g=[];for(let R=0;R<3;R++){let N=p[R],_=p[(R+1)%3];if(N[1]<v!=_[1]<v){let C=(v-N[1])/(_[1]-N[1]);g.push([N[0]+(_[0]-N[0])*C,v+.05,N[2]+(_[2]-N[2])*C])}}if(g.length===2){let R=i(g[0][0],g[0][2],v,b);R&&n.line(g[0],g[1],R,0,b%5===0?s||1.3:.8)}}}}n.wire=l}var O_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},Cm=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Array.isArray(e)?e.map(Ge):Ge(e)])),k_={night:Cm({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:Cm({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},Ps=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],Pm=(n,t,e,i,s,r)=>s*Math.exp(-((n-e)**2+(t-i)**2)/(r*r)),H_=n=>{if(n<=Ps[0][0])return Ps[0][1];for(let t=1;t<Ps.length;t++)if(n<Ps[t][0]){let[e,i]=Ps[t-1],[s,r]=Ps[t];return i+(r-i)*(n-e)/(s-e)}return Ps[Ps.length-1][1]},Im=(n,t)=>{let e=0;for(let i=-2;i<=2;i++)e+=H_(t+i*7)/5;return e+Pm(n,t,-150,18,15,44)+Pm(n,t,246,268,6,24)},Yn=[-176,-76,276],ha=n=>240+52*Math.exp(-(((n-246)/32)**2)),yn=222,Je=2.2,G_=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function Mf(n){let t=Object.fromEntries(Object.entries(O_[n?"dawn":"night"]).map(([M,E])=>[M,typeof E=="string"?Ge(E):E])),e=Wr(11),i=new ke,s=new ke,r=!!n,o=t.S=k_[n?"dawn":"night"],a=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[i,s])M.sur=new Map([[t.ink,o.metal],[t.dim,o.wood],[t.road,o.stone],[t.leaf,o.tree],[t.sea,o.hull],[t.sand,o.sand]]),M.trunk=o.trunk;let l=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],c=eh([...G_.map(([M,E,z])=>({id:M,w:E,pts:z})),{id:"rail",rail:1,w:2.4,pts:[[-184,yn],[50,yn],[284,yn]],h:()=>Je}],Im,l),h=c.by("main"),f=M=>l.find(E=>E.id===M),u=(M,E)=>Math.sin(M*.07+1.3)*Math.cos(E*.055)*1.1+Math.sin(M*.023-E*.031)*1.6,m=(M,E)=>15*In((Math.max(-150-M,M-252,-48-E)-4)/44),x=Zr(-200,-100,300,305,2.5,(M,E)=>{let z=ha(M),L=In((E-z+12)/18),D=c.ground(M,E,Im(M,E)+u(M,E)*(1-L)+m(M,E),2.6,15);return D+(-1.4-D)*(E>z-12?L:0)}),T=x.at,y=$r({g:9.8,drag:.02,at:T}),d=to(),p=(M,E,z,L)=>y.solid(Object.assign({yaw:0,y0:E,y1:z},M,L?{thin:1}:{})),S=(M,E)=>E>196?3:M>70?2:1,w=(M,E,z)=>[M,E??T(M,z),z],b=(M,E,z,L)=>se(M,T(M,E)+(L||0),E,z),v=(M,E,z)=>{let L=ca(M,E,z);return L.y=T(L.x,L.z),L};eo(i,x,(M,E)=>T(M,E)>-1.3||E<ha(M)+14,(M,E,z)=>{let L=c.near(M,E);return L.d<.6&&L.r.rail?o.bed:L.d<-1.6?o.road:z<1.5?o.sand:c.pad(M,E)<1?o.yard:nr(o.grass,.06*Math.sin(M*.11)*Math.cos(E*.13)+.05*Math.sin(z*1.3))}),la(i,x,[-200,-100,300,300],10,5,(M,E,z)=>z<-.6||c.near(M,E).d<1.6||c.pad(M,E)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let E=0;E<14;E++){let z=-260+M*16,L=236+E*16;L<ha(z)-26||(ye(i,[[z,0,L],[z,0,L+16],[z+16,0,L+16],[z+16,0,L]],o.sea,7),!(L<ha(z)-4)&&(i.wire=!0,i.line([z,0,L],[z+16,0,L],t.sea,7,.8),E<13&&i.line([z,0,L],[z,0,L+16],t.sea,7,.6),i.wire=!1))}let g=(M,E,z)=>c.around(M,E).every(L=>L.r===z||L.d>L.r.w-.1);i.fc=o.road;for(let M of c.roads)M.rail||nh(i,M,T,2,.03);i.fc=null;for(let M of c.roads){if(M.rail)continue;let E=M.P.L,z=3;for(let L of[1,-1])for(let D=0;D<E-.1;D+=z){let k=v(M.P,D,M.w*L),j=v(M.P,Math.min(E,D+z),M.w*L);if(g((k.x+j.x)/2,(k.z+j.z)/2,M)){ze(i,()=>i.line([k.x,k.y+.05,k.z],[j.x,j.y+.05,j.z],t.road,0,1.2));for(let[K,Y]of[[0,.5],[.5,1]]){let tt=J=>{let $=v(M.P,Math.min(E,D+z*J),(M.w-.22)*L);return[$.x,$.y+.07,$.z]};vn(i,tt(K),tt(Y),.13,o.line)}}}if(M.w>=2.6)for(let L=1;L<E-2;L+=5){let D=v(M.P,L,0),k=v(M.P,L+2.4,0);g(D.x,D.z,M)&&g(k.x,k.z,M)&&(ze(i,()=>i.line([D.x,D.y+.05,D.z],[k.x,k.y+.05,k.z],t.road,0,1)),vn(i,[D.x,D.y+.07,D.z],[k.x,k.y+.07,k.z],.14,o.line))}}let R=(M,E)=>{for(let z=0;z<6;z++){let L=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([D,k])=>{let j=v(c.by(M),E+D,-2.7+z*.98+k);return[j.x,j.y+.08,j.z]});ye(i,L,o.line),i.poly(L,t.road,!0,0,.9)}};for(let[M,E]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])R(M,E);for(let M of[yn-.55,yn+.55])for(let E=-184;E<284;E+=9)i.line([E,Je+.12,M],[E+9,Je+.12,M],t.ink,0,1.3),Re(i,[E,Je+.08,M],[E+9,Je+.08,M],.06,o.metal);for(let M=-183;M<284;M+=1.5)ze(s,()=>s.line([M,Je+.05,yn-1],[M,Je+.05,yn+1],t.dim,0,1.1)),vn(s,[M,Je+.06,yn-1],[M,Je+.06,yn+1],.24,o.wood);for(let[M,E]of[[-184,1],[284,-1]]){let z=se(M,Je,yn,0);we(i,z,-E*5,0,0,9,7.4,9,t.ink);let L=[];for(let D=0;D<=12;D++){let k=Math.PI*D/12;L.push(z(-E*.45,2.6+Math.sin(k)*2.6,-Math.cos(k)*2.6))}ye(i,[z(-E*.45,0,-2.6),...L,z(-E*.45,0,2.6)],o.space),i.poly([z(-E*.45,0,-2.6),...L,z(-E*.45,0,2.6)],t.lamp,!1,0,1.4),p({x:M-E*5,z:yn,hx:4.5,hz:4.5},0,Je+7.4)}let N=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,E]of N)for(let z of[1,-1]){let L=M+z*(E+.7),D=yn-z*3.6,k=se(L,T(L,D),D,0);me(i,k,0,0,0,.09,.09,3.2,5,t.ink);for(let j of[1,-1]){let K=k(-.55,2.6-j*.35,-z*.14),Y=k(.55,2.6+j*.35,-z*.14);i.line(K,Y,t.lamp,0,1.8),Re(i,K,Y,.07,t.lamp)}p({x:L,z:D,r:.14},T(L,D)-1,T(L,D)+3.2,1)}let _=52,C=M=>{let E=Math.floor(M/_),z=M-E*_,L=E%2?-1:1,D=$=>1-(1-$)**2,k=146,j=L>0?-206:306,K=L>0?306:-206,Y=Math.abs(k-j)/13.5,tt=Math.abs(K-k)/13.5,J;if(z<Y)J=j+(k-j)*(z/Y<.8?z/Y*.8/.72:.8/.9+(1-.8/.9)*D((z/Y-.8)/.2));else if(z<Y+8)J=k;else if(z<Y+8+tt){let $=(z-Y-8)/tt;J=k+(K-k)*($<.2?$*$/.36:(.04+.4*($-.2))/.36)}else return null;return{x:J,dir:L}};y.mover&&y.mover(M=>{let E=C(M);return E&&{x:E.x,y:Je,z:yn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,E=se(146,M,214.6,Math.PI),z={x:146,z:226.6,hx:26,hz:1.7};Zi(i,s,E,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),p({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),ji(i,(D,k)=>E(D,4.1+k,2.68),.55,16,o.light,0,1),Ki(i,(D,k)=>E(D,4.1+k,2.7),.55,16,t.lamp,0,1.5),Re(i,E(0,4.1,2.72),E(0,4.5,2.72),.025,o.space),Re(i,E(0,4.1,2.72),E(.28,4.1,2.72),.03,o.space),i.line(E(0,4.1,2.7),E(0,4.5,2.7),t.lamp).line(E(0,4.1,2.7),E(.28,4.1,2.7),t.lamp);let L=se(z.x,Je-1,z.z,0);we(i,L,0,0,0,52,1.35,3.4,t.road),ze(i,()=>i.line(L(-26,1.37,-1.2),L(26,1.37,-1.2),t.lamp,0,1.4)),vn(i,L(-26,1.38,-1.2),L(26,1.38,-1.2),.3,t.lamp),vn(i,L(-26,1.38,-1.66),L(26,1.38,-1.66),.08,o.line),p(z,Je-1.5,Je+.35);for(let D of[-20,-7,7,20])me(i,L,D,1.35,1.1,.1,.1,3,5,t.ink),p({x:146+D,z:z.z+1.1,r:.14},Je,Je+3.4,1);we(i,L,0,4.35,.3,44,.2,3.4,t.ink);for(let D of[-13,0,13])Wu(i,Ji(L,D,1.35,1,Math.PI),t.ink),p({x:146+D,z:z.z+1,hx:.85,hz:.3},Je+.3,Je+.8)}{let M=f("school"),E=M.h,z=se(M.x-8,E,M.z,Math.PI/2);Zi(i,s,z,{w:42,d:8,fl:3,kind:3,g:1},t,e),p({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},E-1,E+9.2),we(i,z,0,9.2,0,5,3.4,5,t.ink),ji(i,(L,D)=>z(L,11+D,2.54),1.1,20,o.light,0,1),Ki(i,(L,D)=>z(L,11+D,2.55),1.1,20,t.lamp,0,1.5),Re(i,z(0,11,2.58),z(0,11.8,2.58),.05,o.space),Re(i,z(0,11,2.58),z(-.5,10.8,2.58),.06,o.space),i.line(z(0,11,2.55),z(0,11.8,2.55),t.lamp,0,1.5).line(z(0,11,2.55),z(-.5,10.8,2.55),t.lamp,0,1.5);for(let L of[0,1]){let D=[];for(let k=0;k<40;k++){let j=k/40*6.2832,K=Math.cos(j),Y=Math.sin(j);D.push([M.x+6.5+K*(5+L),E+.06,M.z+Y*(5+L)+Math.sign(Y)*12])}ze(i,()=>i.poly(D,t.road,!0)),D.forEach((k,j)=>vn(i,k,D[(j+1)%40],.12,o.line))}for(let L of[1,-1]){let D=se(M.x+6.5,E,M.z+L*10,0);for(let k of[-1.6,1.6])Re(i,D(k,0,0),D(k,2,0),.05,o.white,0,5),i.line(D(k,0,0),D(k,2,0),t.ink,0,1.4).line(D(k,2,0),D(k,0,L),t.dim),p({x:M.x+6.5+k,z:M.z+L*10,r:.08},E,E+2,1);Re(i,D(-1.6,2,0),D(1.6,2,0),.05,o.white,0,5),i.line(D(-1.6,2,0),D(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),E=se(M.x,M.h,M.z,.5),z=(L,D,k,j,K,Y)=>{let tt=E(L,0,D);p({x:tt[0],z:tt[2],hx:k,hz:j,yaw:.5+(Y||0)},M.h-.5,M.h+K)};op(i,Ji(E,-4.5,0,-2,.2),3,.8,t.warm),z(-4.5,-2,1.2,1.2,2.4,.2),ap(i,Ji(E,3.5,0,-5,0),t.ink,t.dim);for(let L of[1.3,5.7])for(let D of[-6,-4]){let k=E(L,0,D);p({x:k[0],z:k[2],r:.08},M.h,M.h+2,1)}cp(i,Ji(E,4,0,2,0),t.lamp),z(4,1.7,.4,.4,2.1);{let L=E(4,0,3.5);y.solid({x:L[0],z:L[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}ji(i,(L,D)=>E(-3+L,.09,4.5+D),2,18,o.sand),mi(i,(L,D,k)=>E(-3+L,.08+k,4.5+D),1.95,2.15,.16,18,o.stone),Ki(i,(L,D)=>E(-3+L,.12,4.5+D),2,18,t.dim);for(let[L,D,k]of[[-8,3,1.9],[0,8,3.1]])Wu(i,Ji(E,L,0,D,k),t.ink),z(L,D,.85,.3,.46,k);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let P=f("shrine"),B=(()=>{let M=[-119,56],E=[P.x+6,P.z+9],z=[];for(let L=0;L<=10;L++){let D=L/10;z.push([M[0]+(E[0]-M[0])*D,M[1]+(E[1]-M[1])*D])}return z})();{let[M,E]=[B[0],B[10]],z=Math.atan2(E[0]-M[0],E[1]-M[1]),L=Math.hypot(E[0]-M[0],E[1]-M[1]),D=Math.cos(z),k=Math.sin(z),j=(Y,tt)=>{let J=M[0]+k*Y+D*tt,$=M[1]+D*Y-k*tt;return[J,T(J,$)+.06,$]};for(let Y=3;Y<L;Y+=1.1){let tt=Math.min(L,Y+1.1),J=(st,ct)=>[st[0],st[1]+ct,st[2]];for(let[st,ct]of[[-1.6,0],[0,1.6]])ye(i,[j(Y,st),j(Y,ct),j(tt,ct),j(tt,st)],o.path),ye(i,[J(j(Y,st),.03),J(j(Y,ct),.03),J(j(Y+.3,ct),.03),J(j(Y+.3,st),.03)],o.stone);let $=Math.round(Y/1.1)%2?s:i;ze($,()=>$.line(j(Y,-1.6),j(Y,1.6),t.road,0,.9))}for(let Y of[-1.6,1.6])for(let tt=3;tt<L;tt+=2.5){let J=j(tt,Y),$=j(Math.min(L,tt+2.5),Y);ze(i,()=>i.line(J,$,t.road)),Re(i,J,$,.12,o.stone)}for(let Y=0;Y<5;Y++){let tt=j(5+Y*(L-7)/4,0),J=se(tt[0],tt[1]-.2,tt[2],z);on(i,o.torii,()=>_l(i,J,1.25,t.warm,1));for(let $ of[-2.12,2.12]){let st=J($,0,0);p({x:st[0],z:st[2],r:.22},st[1]-1,st[1]+4,1)}}d.take({x:(M[0]+E[0])/2,z:(M[1]+E[1])/2,hx:3.4,hz:L/2,yaw:z});let K=se(P.x-2,P.h,P.z-4,z+Math.PI);we(i,K,0,0,0,7,.35,5.4,t.ink),p({x:P.x-2,z:P.z-4,hx:3.5,hz:2.7,yaw:z+Math.PI},P.h-1,P.h+.35),Zi(i,s,Ji(K,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let Y=K(0,0,-.6);p({x:Y[0],z:Y[2],hx:2.5,hz:1.5,yaw:z+Math.PI},P.h,P.h+3.5)}d.take({x:P.x,z:P.z,hx:9,hz:9})}{let M=f("cape"),E=249,z=270,L=T(E,z),D=se(E,L-.3,z,0);for(let k=0;k<5;k++)me(i,D,0,k*2.6,0,2.4-.18*k,2.22-.18*k,2.6,12,0,{fc:k%2?o.torii:o.white});me(i,D,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let k=1;k<5;k++)Ki(i,(j,K)=>D(j,k*2.6,K),2.4-.9*k/5,12,t.dim);me(i,D,0,13,0,2.2,2.2,.3,12,t.ink),on(i,o.light,()=>me(i,D,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),me(i,D,0,15.5,0,1.5,.05,1.3,8,t.ink),p({x:E,z,r:2.4},L-2,L+17),d.take({x:E,z,hx:5,hz:5})}let F=f("fair"),A={x:F.x,y:F.h+17,z:F.z,r:14.5};{let M=se(F.x,F.h,F.z,0);for(let E of[-2.4,2.4])for(let z of[1,-1])Re(i,M(z*6,0,E),M(0,17,E),.28,o.metal,0,6,.18),i.line(M(z*6,0,E),M(0,17,E),t.ink,0,1.6),p({x:F.x+z*6,z:F.z+E,r:.3},F.h-1,F.h+3,1);Re(i,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),i.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),we(i,M,0,0,0,5,.35,4,t.road),p({x:F.x,z:F.z,hx:2.5,hz:2},F.h-1,F.h+.35),d.take({x:F.x,z:F.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},E=se(M.x,0,243,0);we(i,E,0,-2.5,-3.5,84,4.2,21,t.road),p(M,-3,1.7);for(let L=-36;L<=36;L+=12)me(i,E,L,1.7,6.2,.22,.3,.5,6,t.ink),p({x:M.x+L,z:249.2,r:.3},1.6,2.2,1);for(let[L,D]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])bl(i,se(M.x+L,0,254.4+D,Math.PI/2),D,t,7);let z=se(-134,0,262,0);we(i,z,0,-2.5,0,4.4,4.2,38,t.ink),p({x:-134,z:262,hx:2.2,hz:19},-3,1.7),me(i,z,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),p({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let U=312;{let E=U-229,z=se(60,0,229+E/2,0);we(i,z,0,1.1,0,6.4,.3,E,t.road),p({x:60,z:229+E/2,hx:3.2,hz:E/2},.9,1.4);for(let D=231;D<U;D+=2)ze(s,()=>s.line([56.8,1.42,D],[63.2,1.42,D],t.dim)),vn(s,[56.8,1.415,D],[63.2,1.415,D],.07,o.wood);for(let D=237;D<U;D+=8)for(let k of[57.2,62.8])me(i,se(k,-3,D,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let L=(D,k,j)=>{i.line([D,2.3,k],[D,2.3,j],t.ink).line([D,1.85,k],[D,1.85,j],t.dim);for(let K=k;K<=j;K+=4)i.line([D,1.4,K],[D,2.3,K],t.ink);p({x:D,z:(k+j)/2,hx:.06,hz:(j-k)/2},1.3,2.3,1)};L(56.9,256,U),L(63.1,256,276),L(63.1,282,U),i.line([56.9,2.3,U],[63.1,2.3,U],t.ink).line([56.9,1.85,U],[63.1,1.85,U],t.dim),p({x:60,z:U,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([D,k],j)=>{let K=1.15+j%2*.25,Y=j===3?2.1:1.15;me(i,se(D,-1.6,k,0),0,0,0,Y*1.05,Y,1.6+K,8,t.ink),p({x:D,z:k,r:Y},-2,K)})}let O=[];{let M=P.h,E=P.x+2,z=P.z+3;O.push({x:E,y:M,z,from:[...c.way([0,42],B[0]),...B.map(([L,D])=>[L,T(L,D),D])]})}{let M=c.by("mise"),E=M.near(166,161).s,z=v(M,E,15),L=z.yaw-Math.PI/2,D=z.y,k=se(z.x,D,z.z,L);for(let tt of[-3.4,3.4]){we(i,k,tt,-1.5,1.5,.4,4.2,10,t.ink);let J=k(tt,0,1.5);p({x:J[0],z:J[2],hx:.2,hz:5,yaw:L},D-1.5,D+2.7)}{we(i,k,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let tt=k(0,0,-3.6);p({x:tt[0],z:tt[2],hx:3.6,hz:.2,yaw:L},D-1.5,D+2.7)}let j=k(0,0,-1.2),K=k(0,0,11),Y=k(0,0,14.5);O.push({x:j[0],y:T(j[0],j[2]),z:j[2],from:[...c.way([100,172],[Y[0],Y[2]]),[Y[0],T(Y[0],Y[2]),Y[2]],[K[0],T(K[0],K[2]),K[2]],k(0,0,5)]});for(let tt=0;tt<3;tt++)for(let J=0;J<6;J++){let $=k(-2.65+J*1.06+tt%2*.1,0,4.4);y.box($[0],T($[0],$[2])+tt*.92,$[2],.46,.45,.46,L,{col:t.warm})}d.take({x:z.x,z:z.z,hx:5,hz:8,yaw:L})}O.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(z,L,D)=>{let k=h.near(L,D).p;return{name:z,x:L,y:T(L,D),z:D,from:[...c.way([k[0],k[1]],[L,D]),[L,T(L,D),D]]}},E=Object.assign(O[0],{name:"\u795E\u793E"});O.splice(0,3,M("\u99C5",152,206),E,M("\u5B66\u6821",-37,137))}let V=(M,E,z,L)=>{let D=L===3?12+e()*4:L===2?11:7+e()*2.4,k=L===3?10:L===2?8:6.6+e()*1.6,j=E+D/2,K=v(M.P,j,z*(M.w+1.9+k/2+e()*(L===1?.2:1.6))),Y=K.yaw-z*Math.PI/2,tt={x:K.x,z:K.z,hx:D/2,hz:k/2,yaw:Y};if(j+D/2>M.P.L+2||K.z>ha(K.x)-26||K.z>214&&K.z<230)return 0;let J=d.pts(tt,.4);if(J.some(([ft,vt])=>c.near(ft,vt).d<1.3)||c.pad(K.x,K.z)<1||!d.free(tt,1))return 0;let $=J.map(([ft,vt])=>T(ft,vt)),st=Math.min(...$)-.3,ct=Math.max(...$)-st;if(ct>4)return 0;let ot=L===3?4+(e()*4|0):L===2?3+(e()*2|0):e()<.15?1:2,dt=Zi(i,s,se(K.x,st,K.z,Y),{w:D,d:k,fl:ot,kind:L,lift:ct,g:S(K.x,K.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:S(K.x,K.z)},t,e);return p({x:K.x,z:K.z,hx:D/2,hz:k/2,yaw:Y},st-1,st+dt+(L<2?.8:.6)),L===1&&p({x:K.x+Math.sin(Y)*(k/2+.65),z:K.z+Math.cos(Y)*(k/2+.65),hx:D/2,hz:.65,yaw:Y,slope:-.5},st+ct+2.05,st+ct+2.65),d.take(tt),D};for(let M of c.roads){if(M.rail)continue;let E=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,z=M.id==="eki"||M.id==="ekimae"?.4:0;for(let L of[1,-1]){let D=5;for(;D<M.P.L-6;){let k=e(),j=k<E?1:k<E+z?3:k<E+z+.12?2:0,K=V(M,D,L,j);D+=K?K+1.4+e()*3.2:2.5}}}let X=(M,E,z)=>!d.at(M,E,z)&&c.near(M,E).d>.35&&c.pad(M,E)>0;for(let M of c.roads)if(!M.rail)for(let E=9;E<M.P.L-4;E+=25){let z=M.id==="main"||Math.round(E/25)%2?1:-1,L=v(M.P,E,z*(M.w+.8));if(!X(L.x,L.z,.3)||L.y<1)continue;let D=se(L.x,L.y,L.z,z>0?L.yaw:L.yaw+Math.PI);a.push(wl(i,s,D,t,e()<.35?0:S(L.x,L.z),k=>[k[0],T(k[0],k[2])+.06,k[2]])),p({x:L.x,z:L.z,r:.1},L.y-1,L.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let E=c.roads.find(L=>L.id===M),z=null;for(let L=14;L<E.P.L-6;L+=28){let D=v(E.P,L,-(E.w+1));if(!X(D.x,D.z,.3)||D.y<1.2){z=null;continue}let k=se(D.x,D.y,D.z,D.yaw);me(i,k,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),i.line(k(-.9,7.4,0),k(.9,7.4,0),t.ink).line(k(-.7,6.8,0),k(.7,6.8,0),t.ink),p({x:D.x,z:D.z,r:.16},D.y-1,D.y+8,1);let j=[-.8,0,.8].map(K=>k(K,7.45,0));z&&j.forEach((K,Y)=>Ks(i,z[Y],K,.8,6,t.dim,0,.8)),z=j}}let q=0;for(let M=0;M<260&&q<16;M++){let E=c.roads[e()*(c.roads.length-1)|0],z=e()<.5?1:-1,L=v(E.P,e()*E.P.L,z*(E.w+1.25)),D={x:L.x,z:L.z,hx:.95,hz:2.2,yaw:L.yaw};E.rail||L.z>214||d.pts(D,.2).some(([k,j])=>c.near(k,j).d<.15)||!d.free(D,.5)||Math.abs(T(L.x+Math.sin(L.yaw)*2,L.z+Math.cos(L.yaw)*2)-T(L.x-Math.sin(L.yaw)*2,L.z-Math.cos(L.yaw)*2))>.5||(ip(i,s,se(L.x,L.y,L.z,L.yaw),[t.ink,t.warm,t.sea][q%3],t),p(D,L.y-.5,L.y+1.45),d.take(D),q++)}let H=0;for(let M=0;M<200&&H<9;M++){let E=c.roads[e()*(c.roads.length-1)|0],z=e()<.5?1:-1,L=v(E.P,e()*E.P.L,z*(E.w+.9)),D={x:L.x,z:L.z,hx:.5,hz:.35,yaw:L.yaw-z*Math.PI/2};E.rail||L.z>214||d.pts(D,.1).some(([k,j])=>c.near(k,j).d<.3)||!d.free(D,.4)||(sp(i,s,se(L.x,L.y,L.z,D.yaw),t),p(D,L.y-.5,L.y+1.85),d.take(D),H++)}{let M=null;for(let[E,z]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let L=T(E,z),D=rp(i,se(E,L-.3,z,Math.atan2(1,.2)),27,t.ink);p({x:E,z,r:2.6},L-2,L+24),d.take({x:E,z,hx:3.5,hz:3.5}),M&&D.forEach((k,j)=>Ks(i,M[j],k,5,10,t.dim,5,.8)),M=D}}for(let M=0,E=0;M<1500&&E<330;M++){let z=-190+e()*480,L=-92+e()*320,D=c.near(z,L).d,k=T(z,L),j=Math.max(-154-z,z-256,-40-L)>0;if(D<3||k<1.6||d.at(z,L,1.6)||c.pad(z,L)<1.5||L>212&&L<232||!j&&e()<.35)continue;let K=4+e()*3.4;np(i,se(z,k-.15,L,e()*6),K,t.leaf),p({x:z,z:L,r:.24},k-1,k+K*.9,1),d.take({x:z,z:L,hx:.5,hz:.5}),E++}{let M=(E,z)=>{let L=Math.hypot(z[0]-E[0],z[1]-E[1]),D=Math.round(L/6),k=Math.atan2(z[0]-E[0],z[1]-E[1]),j=null;for(let K=0;K<=D;K++){let Y=E[0]+(z[0]-E[0])*K/D,tt=E[1]+(z[1]-E[1])*K/D,J=T(Y,tt);if(J<.6||Math.abs(tt-yn)<5){j=null;continue}if(i.line([Y,J,tt],[Y,J+1.15,tt],t.ink,0,1.3),Re(i,[Y,J-.2,tt],[Y,J+1.15,tt],.09,o.wood),j){for(let $ of[.5,1])i.line([j[0],j[1]+$,j[2]],[Y,J+$,tt],t.ink),Re(i,[j[0],j[1]+$,j[2]],[Y,J+$,tt],.055,o.wood);p({x:(j[0]+Y)/2,z:(j[2]+tt)/2,hx:.08,hz:L/D/2+.05,yaw:k},Math.min(j[1],J)-1,Math.max(j[1],J)+1.15,1)}j=[Y,J,tt]}};M([Yn[0],236],[Yn[0],Yn[1]]),M([Yn[0],Yn[1]],[Yn[2],Yn[1]]),M([Yn[2],Yn[1]],[Yn[2],286])}for(let[M,E]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let z=v(h,M,E);y.box(z.x,z.y,z.z,.2,.36,.2,z.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,E,z]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])y.ball(M,T(M,E),E,z,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,E,z]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let L=0;L<z;L++){let D=M+L%3*1,k=E+L%3*.1,j=y.floor(D,k,9e3,0);y.box(D,j+(L/3|0)*.72,k,.38,.35,.38,.1*(L%3),{col:o.wood})}if(r){let M=(E,z)=>[60+E,40+z,520];ji(i,M,32,40,o.sign,5,1),i.ring(M,32,48,t.warm,5,2.4),i.ring(M,26,48,t.lamp,5,1.4);for(let E=0;E<24;E++){let z=E/24*6.283,L=E%2?43:51;ye(i,[M(Math.cos(z-.03)*37,Math.sin(z-.03)*37),M(Math.cos(z)*L,Math.sin(z)*L),M(Math.cos(z+.03)*37,Math.sin(z+.03)*37)],o.sign,5,1),i.line(M(Math.cos(z)*37,Math.sin(z)*37),M(Math.cos(z)*L,Math.sin(z)*L),t.lamp,5,1.6)}}else{for(let z=0;z<300;z++){let L=e()*6.283,D=.1+e()*1.3,k=420,j=Math.sin(L)*Math.cos(D)*k+50,K=Math.sin(D)*k,Y=Math.cos(L)*Math.cos(D)*k+100,tt=.5+e()*1.1;ye(i,[[j-tt,K,Y],[j,K-tt,Y],[j+tt,K,Y],[j,K+tt,Y]],o.white,5,1),i.line([j-tt,K,Y],[j+tt,K,Y],t.road,5,1).line([j,K-tt,Y],[j,K+tt,Y],t.road,5,1)}let M=(z,L)=>[-90+z,150+L,480],E=[];for(let z=0;z<=20;z++){let L=-1.57+z/20*Math.PI;E.push(M(Math.cos(L)*20,Math.sin(L)*20))}for(let z=20;z>=0;z--){let L=-1.57+z/20*Math.PI;E.push(M(Math.cos(L)*11,Math.sin(L)*20))}for(let z=0;z<20;z++)ye(i,[E[z],E[z+1],E[40-z],E[41-z]],t.lamp,5,1);i.poly(E,t.lamp,!0,5,1.6)}let G=v(h,h.near(100,172).s,0),I=n?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:T(0,3),z:3,yaw:0};return{mode:"run",P:y,pal:t,W:h,frame:i,fine:s,land:x,net:c,lights:n?[]:O,lamps:r?[]:a,props:y.props,start:I,gate:n?{x:G.x,y:G.y,z:G.z,yaw:G.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:n?"home":"real",center:[46,6,104],span:165,bound:M=>{let E=Math.max(Yn[0]+.4,Math.min(Yn[2]-.4,M.x)),z=Math.max(Yn[1]+.4,Math.min(U-.4,M.z));E===M.x&&z===M.z||(M.x=E,M.z=z,M.y=Math.max(M.y,T(E,z)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,E,z,L,D])=>({name:M,x:E,z,at:[L,D],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,E,z,L){let D=(ct,ot,dt,ft)=>M.line(ct,ot,dt,ft),k=C(E),j=1e9;if(k){for(let ct of[-8.7,8.7]){let ot=k.x+ct;if(ot>-190&&ot<290){let dt=se(ot,Je,yn,0);Sl(L.fill,dt,t),L.dev&&Al(D,dt,t.ink,t.lamp)}}j=k.x}for(let[ct,ot]of N){let dt=k?(j-ct)*k.dir:99,ft=dt>-75&&dt<22,vt=ft?.02:1.25;for(let Pt of[1,-1]){let Dt=ct+Pt*(ot+.7),et=yn-Pt*3.6,St=T(Dt,et)+.9,Et=6,Xt=yt=>[Dt-Pt*Math.cos(vt)*(ot*2+.4)*yt/Et,St+Math.sin(vt)*(ot*2+.4)*yt/Et,et];for(let yt=0;yt<Et;yt++)Re(L.fill,Xt(yt),Xt(yt+1),.05,yt%2?o.space:t.lamp);if(L.dev&&D(Xt(0),Xt(Et),t.warm,1.8),ft){for(let yt of[0,1])if(Math.floor(E*2.4)%2===yt){let pe=(Yt,Vt)=>[Dt+(yt?.4:-.4)+Yt,St+1.1+Vt,et-Pt*.15];ji(L.shine,pe,.16,10,t.warm),L.dev&&L.ring(pe,.16,8,t.warm,2.4)}}}}let{x:K,y:Y,z:tt,r:J}=A,$=E*.06,st=12;for(let ct of[-1.4,1.4]){let ot=(dt,ft,vt)=>[K+dt,Y+ft,tt+ct+(vt||0)];mi(L.fill,ot,J-.18,J+.18,.24,36,t.lamp),mi(L.fill,ot,J*.62-.08,J*.62+.08,.12,24,o.metal),L.dev&&(L.ring(ot,J,36,t.lamp,1.4),L.ring(ot,J*.62,24,t.ink,.9))}for(let ct=0;ct<st;ct++){let ot=$+ct/st*6.2832,dt=Math.cos(ot),ft=Math.sin(ot),vt=Et=>[K+dt*J,Y+ft*J,tt+Et];Re(L.fill,vt(-1.4),vt(1.4),.09,t.lamp);for(let Et of[-1.4,1.4])Re(L.fill,[K,Y,tt+Et],vt(Et),.07,o.metal),L.dev&&D([K,Y,tt+Et],vt(Et),t.ink,.9);let Pt=K+dt*J,Dt=Y+ft*J-.4,et=[o.torii,t.lamp,o.awns[1]][ct%3],St=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Et,Xt,yt])=>[Pt+Et,Dt+Xt,tt+yt]);on(L.fill,et,()=>{for(let[Et,Xt,yt,pe]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])L.fill.quad(St[Et],St[Xt],St[yt],St[pe])});for(let Et of[-.83,.83])ye(L.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([Xt,yt])=>[Pt+Xt,Dt+yt,tt+Et]),o.light);if(L.dev)for(let Et of[-.8,.8])M.poly([[Pt-.8,Dt,tt+Et],[Pt+.8,Dt,tt+Et],[Pt+1,Dt-1.7,tt+Et],[Pt-1,Dt-1.7,tt+Et]],ct%2?t.warm:t.road,1,1);if(L.dev)for(let[Et,Xt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])D([Pt+Et,Dt+Xt,tt-.8],[Pt+Et,Dt+Xt,tt+.8],ct%2?t.warm:t.road,1)}if(!r&&L.dev){let ct=E*.5,ot=249,dt=270,ft=T(249,270)+14.2;for(let vt of[0,Math.PI])for(let Pt of[-.05,0,.05])D([ot,ft,dt],[ot+Math.sin(ct+vt+Pt)*90,ft+1+Pt*40,dt+Math.cos(ct+vt+Pt)*90],L.mix(t.bg,t.lamp,.4),1)}},route:(M,E)=>{let z=[],L=Math.sign(E-M)||1;for(let D=M+4*L;(E-D)*L>0;D+=5*L){let k=h.at(D);z.push([k[0],k[2],k[1]])}return z}}}var Rt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([n,t])=>[n,Ge(t)]));Object.assign(Rt,{fog:.0034,day:1});var ua=(n,t,e,i,s,r)=>s*Math.exp(-((n-e)**2+(t-i)**2)/(r*r)),_f=224,ce=Rt.S=Object.fromEntries(Object.entries({walls:["#c8553d","#b84a36"],roofs:["#5d4a4a"],grass:"#7dbb68",red:"#d08f69",green:"#5fa25b",blue:"#8fb5dc",sand:"#e6cb86",road:"#dcc291",line:"#fff8e6",sea:"#4fb0df",rock:"#a59bb0",tower:"#f4eee0",gate:"#8a7fc4",blade:"#fdfaf0",trunk:"#8a6748",leafRed:"#d8573a",leafGreen:"#3f9457",leafBlue:"#4f8be0",deck:"#c79a62",bridge:"#ee6b2f",soil:"#9b7350",glass:"#6c8596",light:"#ffe9b0",door:"#6d4738",white:"#ffffff",wood:"#b98a55",metal:"#7d8a86",isle:"#8f7f76"}).map(([n,t])=>[n,Array.isArray(t)?t.map(Ge):Ge(t)]));Rt.light={sun:[.5,.72,.42],c:[.52,.47,.38],sky:[.62,.66,.74],gnd:[.5,.52,.48]};var Lm=(n,t)=>{let e=Math.max(0,Math.min(1,(n+300)/158)),i=-8+Math.sin(e*3)*6,s=Math.max(0,n+142);return Math.hypot(s,Math.abs(t-i))},Dm=(n,t)=>{let e=Math.hypot(n,t);return In(1-(e-182)/56)*(6.5+ua(n,t,0,8,24,56)+ua(n,t,-104,-72,17,46)+ua(n,t,70,-122,11,48)+ua(n,t,142,62,8,36)+ua(n,t,-120,84,8,34)+Math.sin(n*.045)*Math.cos(t*.05+1)*2+Math.sin(n*.02+t*.027)*1.8)-2.6},Ue=9,V_=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function Bm(){let n=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:Ue},{id:"hn",x:-186,z:-47,r:3.5,h:Ue}],t=(_,C)=>{let P=0;for(let[A,U]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])P+=Dm(_+A,C+U)/5;let B=Math.max(1.6,P),F=In(1-(Math.min(Math.hypot(_+186,C-34),Math.hypot(_+186,C+50))-4)/40);return B+(Ue-B)*F},e=eh(V_.map(([_,C,P])=>({id:_,w:C,pts:P})),t,n),i=e.by("loop"),s=i.L,r=Wr(5),o=new ke,a=new ke,l=_=>n.find(C=>C.id===_),c=to(),h=Zr(-268,-268,268,268,4,(_,C)=>{let P=Math.max(-2.6,e.ground(_,C,Dm(_,C),1.6,17)),B=Lm(_,C),F=In((B-13)/12);return _>-132?P:-3+(P+3)*F}),f=h.at,u=$r({g:5.2,drag:.01,at:f}),m=(_,C,P)=>{let B=ca(_,C,P);return B.y=f(B.x,B.z),B},x=(_,C,P,B)=>u.solid(Object.assign({yaw:0,y0:C,y1:P},_,B?{thin:1}:{})),T=(_,C,P,B)=>se(_,f(_,C)+(B||0),C,P||0),y=(_,C)=>{let P=Math.hypot(_+104,C+72),B=Math.hypot(_-46,C+128),F=Math.hypot(_-152,C-40),A=Math.min(P,B,F);return A>78?null:A===P?Rt.red:A===B?Rt.green:Rt.blue},d=(_,C,P)=>_.map((B,F)=>B+(C[F]-B)*P);for(let _ of[o,a])_.sur=new Map([[Rt.ink,ce.metal],[Rt.dim,ce.metal],[Rt.road,ce.deck],[Rt.lamp,ce.bridge],[Rt.green,ce.leafGreen],[Rt.red,ce.leafRed],[Rt.blue,ce.leafBlue],[Rt.rock,ce.rock]]),_.trunk=ce.trunk;let p=(_,C)=>{let P=y(_,C);return P===Rt.red?ce.red:P===Rt.green?ce.green:P===Rt.blue?ce.blue:ce.grass};eo(o,h,(_,C)=>f(_,C)>-2.55||Math.hypot(_,C)<240,(_,C,P)=>e.near(_,C).d<-2.2?ce.road:P<1.1?ce.sand:e.pad(_,C)<.5&&Math.hypot(_-72,C-84)<20?ce.soil:nr(p(_,C),.05*Math.sin(_*.09)*Math.cos(C*.1)+.06*Math.sin(P*.9)));{let _=(C,P,B)=>{if(B<-.3||e.near(C,P).d<.4)return null;let F=y(C,P);return F?d(Rt.dim,F,.34):Rt.dim};la(o,h,[-240,-240,240,240],6,6,_,{only:"x",max:3,up:.05}),la(o,h,[-240,-240,240,240],24,6,_,{only:"z",max:3,up:.05})}for(let C=-16;C<16;C++)for(let P=-16;P<16;P++){let B=C*28,F=P*28;if(f(B,F)>.5&&f(B+28,F)>.5&&f(B,F+28)>.5&&f(B+28,F+28)>.5)continue;let A=28/2;for(let[U,O]of[[0,0],[A,0],[0,A],[A,A]])ye(o,[[B+U,0,F+O],[B+U,0,F+O+A],[B+U+A,0,F+O+A],[B+U+A,0,F+O]],ce.sea,7);o.wire=!0,o.line([B,0,F],[B+28,0,F],Rt.sea,7,.8).line([B,0,F],[B,0,F+28],Rt.sea,7,.6),o.wire=!1}let S=(_,C,P)=>e.around(_,C).every(B=>B.r===P||B.d>B.r.w-.1);o.fc=ce.road;for(let _ of e.roads)nh(o,_,f,1.6,.09);o.fc=null;for(let _ of e.roads){let C=_.P.L,P=_.id==="loop";for(let B of[1,-1])for(let F=0;F<C-.1;F+=4){let A=m(_.P,F,_.w*B),U=m(_.P,Math.min(C,F+4),_.w*B);if(S((A.x+U.x)/2,(A.z+U.z)/2,_)){ze(o,()=>o.line([A.x,A.y+.12,A.z],[U.x,U.y+.12,U.z],Rt.road,0,P?1.6:1.2));for(let[O,V]of[[0,.5],[.5,1]]){let X=q=>{let H=m(_.P,Math.min(C,F+4*q),(_.w-.12)*B);return[H.x,H.y+.13,H.z]};vn(o,X(O),X(V),.2,ce.deck)}}}for(let B=2;B<C-3;B+=P?8:12){let F=m(_.P,B,0),A=m(_.P,B+2.4,0);S(F.x,F.z,_)&&(ze(o,()=>o.line([F.x,F.y+.12,F.z],[A.x,A.y+.12,A.z],Rt.road,0,1)),vn(o,[F.x,F.y+.14,F.z],[A.x,A.y+.14,A.z],.16,ce.line))}}{let F=se(-186,0,-8,0),A=2.6;we(o,F,0,Ue-.4,0,A*2,.4,81,Rt.road),x({x:-186,z:-8,hx:A,hz:78/2+1.5},Ue-.5,Ue);for(let U=-78/2;U<78/2;U+=2)ze(a,()=>a.line(F(-A,Ue+.02,U),F(A,Ue+.02,U),Rt.road,0,.7)),vn(a,F(-A,Ue+.03,U),F(A,Ue+.03,U),.08,ce.trunk);for(let U of[1,-1]){x({x:-186+U*(A+.05),z:-8,hx:.08,hz:78/2+1},Ue-.5,Ue+1.1,1),o.line(F(U*A,Ue+1.1,-78/2-1),F(U*A,Ue+1.1,78/2+1),Rt.lamp,0,1.3),Re(o,F(U*A,Ue+1.1,-78/2-1),F(U*A,Ue+1.1,78/2+1),.07,ce.bridge);let O=[-78/2+13,78/2-13];for(let q of O)we(o,F,U*(A+.45),-4,q,.7,Ue+15,.9,Rt.lamp,0,1.3),x({x:-186+U*(A+.45),z:-8+q,hx:.35,hz:.45},-5,Ue+11,1);let V=q=>F(U*(A+.1),Ue+10.6,q),X=q=>F(U*(A+.1),Ue+.6,q);Ks(o,V(O[0]),V(O[1]),8.6,16,Rt.lamp,0,1.6),Ks(o,X(-78/2-4),V(O[0]),.6,4,Rt.lamp,0,1.6),Ks(o,V(O[1]),X(78/2+4),.6,4,Rt.lamp,0,1.6);for(let q=1;q<16;q++){let H=q/16,G=O[0]+(O[1]-O[0])*H,I=Ue+10.6-8.6*4*H*(1-H);o.line(F(U*(A+.1),I,G),F(U*A,Ue,G),Rt.ink,0,.8)}}for(let U of[-78/2+13,78/2-13])for(let O of[Ue+5.2,Ue+10.4])we(o,F,0,O,U,A*2+1.4,.4,.5,Rt.lamp)}let w=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([_,C,P])=>{let B=f(_,C),F=15*P,A=se(_,B-.3,C,0);me(o,A,0,0,0,1.6*P,.8*P,F,8,Rt.ink,{fc:ce.tower}),me(o,A,0,F,0,1*P,.1,1.5*P,8,Rt.ink,{fc:ce.leafRed}),ye(o,[A(-.5,.3,1.62*P),A(-.5,2.4,1.5*P),A(.5,2.4,1.5*P),A(.5,.3,1.62*P)],ce.door),o.poly([A(-.5,.3,1.6*P),A(-.5,2.4,1.5*P),A(.5,2.4,1.5*P),A(.5,.3,1.6*P)],Rt.lamp),x({x:_,z:C,r:1.65*P},B-2,B+F+1),c.take({x:_,z:C,hx:2.5*P,hz:2.5*P});let U=new ke;for(let O=0;O<4;O++){let V=O*Math.PI/2,X=Math.cos(V),q=Math.sin(V),H=(G,I)=>[(G*X-I*q)*P,(G*q+I*X)*P,0];ye(U,[H(.12,1.5),H(1.7,1.5),H(1.7,8),H(.12,8)],ce.blade),Re(U,H(0,0),H(0,8.1),.1*P,ce.trunk),U.line(H(0,0),H(0,8),Rt.lamp,0,1.4).poly([H(0,1.5),H(1.7,1.5),H(1.7,8),H(0,8)],Rt.lamp);for(let G=1;G<6;G++)U.line(H(0,1.5+G*1.08),H(1.7,1.5+G*1.08),Rt.lamp,0,.7)}return{frame:U,x:_,y:B+F-.4,z:C+1.6*P,yaw:0,v:.35+.05*P*(_%5)}});{let _=l("big"),C=se(_.x,_.h,_.z,0);me(o,C,0,-.5,0,2,1.1,9,9,Rt.rock,{fc:ce.trunk});for(let P=0;P<6;P++){let B=P/6*6.283;Re(o,C(Math.cos(B)*1.6,.5,Math.sin(B)*1.6),C(Math.cos(B)*4,-.1,Math.sin(B)*4),.4,ce.trunk,0,5,.12),o.line(C(Math.cos(B)*1.8,.2,Math.sin(B)*1.8),C(Math.cos(B)*4,0,Math.sin(B)*4),Rt.rock,0,1.5)}for(let[P,B,F,A]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])me(o,C,0,P,0,B,F,A,12,Rt.green,{nobase:P>7});x({x:_.x,z:_.z,r:1.9},_.h-1,_.h+9),c.take({x:_.x,z:_.z,hx:9,hz:9})}{let _=l("camp");for(let[C,P,B]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let F=se(_.x+C,_.h,_.z+P,B),A=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(U=>F(...U));o.fc=[ce.bridge,ce.leafBlue,ce.sand][(C+6)/6|0],o.quad(A[0],A[2],A[5],A[3]).quad(A[1],A[4],A[5],A[2]).tri(A[3],A[5],A[4]).tri(A[0],A[1],A[2]),o.fc=null,o.poly([A[0],A[1],A[2]],Rt.lamp,!0).poly([A[3],A[4],A[5]],Rt.lamp,!0).line(A[0],A[3],Rt.lamp).line(A[1],A[4],Rt.lamp).line(A[2],A[5],Rt.lamp,0,1.4).line(A[2],F(0,0,2),Rt.lamp),x({x:_.x+C,z:_.z+P,hx:1.3,hz:2,yaw:B},_.h-1,_.h+1.8)}for(let C=0;C<8;C++){let P=C/8*6.283;we(o,se(_.x+Math.cos(P)*1.1,_.h,_.z+Math.sin(P)*1.1,P),0,-.1,0,.35,.35,.35,Rt.rock)}x({x:_.x,z:_.z,r:1.2},_.h-1,_.h+.25);for(let C=0;C<5;C++){let P=C/5*6.283;Re(o,[_.x+Math.cos(P)*.7,_.h,_.z+Math.sin(P)*.7],[_.x,_.h+.7,_.z],.09,ce.trunk),o.line([_.x+Math.cos(P)*.7,_.h,_.z+Math.sin(P)*.7],[_.x,_.h+1.3,_.z],Rt.lamp,0,1.6)}on(o,Rt.lamp,()=>me(o,se(_.x,_.h,_.z,0),0,.1,0,.42,.02,1.25,5,0),1),c.take({x:_.x,z:_.z,hx:12,hz:12})}{let _=l("farm"),C=se(_.x,_.h,_.z,0),P=Zi(o,a,Ji(C,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},Rt,{ink:Rt.red}),r);x({x:_.x-9,z:_.z,hx:4.5,hz:3.5,yaw:Math.PI/2},_.h-1,_.h+P+1);for(let B=0;B<9;B++){let F=-2+B*1.8;ze(o,()=>o.poly([C(F,.08,-10),C(F,.08,10)],Rt.ink)),on(o,ce.trunk,()=>o.quad(C(F-.4,0,-10),C(F,.2,-10),C(F,.2,10),C(F-.4,0,10)).quad(C(F+.4,0,-10),C(F,.2,-10),C(F,.2,10),C(F+.4,0,10)));for(let A=-9;A<=9;A+=2){let U=.5+r()*.3;me(a,C,F,.1,A,.08,.34,U*.7,5,0,{fc:ce.leafGreen}),a.line(C(F,0,A),C(F-.25,U,A+.1),Rt.green).line(C(F,0,A),C(F+.25,U,A-.1),Rt.green)}}c.take({x:_.x,z:_.z,hx:16,hz:13})}for(let[_,C,P,B]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let F=Math.max(-.5,f(_,C)),A=se(_,F-1,C,P),U=[];for(let O=0;O<=10;O++){let V=O/10*Math.PI,X=6*B,q=2.1*B*(1+.25*Math.sin(O*2.7));U.push([[Math.cos(V)*(X-q*.5),Math.sin(V)*(X-q*.5)*1.15,-1.3*B],[Math.cos(V)*(X+q*.5),Math.sin(V)*(X+q*.5)*1.15,-1.3*B],[Math.cos(V)*(X+q*.5),Math.sin(V)*(X+q*.5)*1.15,1.3*B],[Math.cos(V)*(X-q*.5),Math.sin(V)*(X-q*.5)*1.15,1.3*B]].map(H=>A(...H)))}o.fc=ce.rock;for(let O=0;O<10;O++)for(let V=0;V<4;V++){let X=(V+1)%4;o.quad(U[O][V],U[O][X],U[O+1][X],U[O+1][V]),o.line(U[O][V],U[O+1][V],Rt.rock)}o.fc=null;for(let O of U)o.poly(O,Rt.rock,!0);for(let O of[1,-1]){let V=A(O*6*B,0,0);x({x:V[0],z:V[2],hx:1.4*B,hz:1.3*B,yaw:P},F-4,F+5*B,1)}}for(let _=0;_<9;_++){let C=-40+_*9.5+r()*3,P=197+r()*5-Math.abs(_-4)*1.3,B=f(C,P);if(B<.4||e.near(C,P).d<3)continue;let F=se(C,B,P,r()*6);me(o,F,0,1.7,0,1.6,.05,.6,8,[Rt.red,Rt.blue,Rt.lamp][_%3]),Re(o,F(0,0,0),F(0,1.8,0),.04,ce.white),o.line(F(0,0,0),F(0,1.8,0),Rt.ink,0,1.4),x({x:C,z:P,r:.08},B-1,B+1.7,1)}let b=[["blue",Rt.blue],["big",Rt.green],["red",Rt.red]].map(([_,C],P)=>{let B=l(_),F=_==="big"?5:0,A=B.x,U=B.z+F,O=f(A,U),V=i.near(A,U),X=e.way([V.p[0],V.p[1]],[A,U]),q=[...X],H=(I,M,E,z)=>{for(let L=0;L<6;L++){let D=k=>{let j=I+(E-I)*k,K=M+(z-M)*k;return[j,f(j,K)+.15,K]};vn(o,D(L/6),D((L+1)/6),.3,C),ze(o,()=>o.line(D(L/6),D((L+1)/6),C,0,2))}};for(let I=0;I<8;I++){let M=I/8*6.283,E=A+Math.cos(M)*6.4,z=U+Math.sin(M)*6.4;if(e.near(E,z).d<1.4||Math.hypot(E-B.x,z-B.z)<3||c.at(E,z,0)&&_!=="big")continue;let L=f(E,z),D=2.4+I%2*.9;we(o,se(E,L-.5,z,-M),0,0,0,.8,D,.6,Rt.rock,P+1),x({x:E,z,hx:.4,hz:.3,yaw:-M},L-1,L+D-.5,1)}_!=="big"&&c.take({x:A,z:U,hx:8,hz:8});for(let I=0;I<X.length-1;I++)I>X.length-4&&H(X[I][0],X[I][2],X[I+1][0],X[I+1][2]);let G=X[X.length-1];return H(G[0],G[2],A+(G[0]-A)*.4,U+(G[2]-U)*.4),{x:A,y:O,z:U,s:V.s,col:C,from:q}}),v=(_,C,P)=>{me(o,_,0,0,0,.24,.14,C*.42,4,Rt.rock,{nobase:1,fc:ce.trunk}),me(o,_,0,C*.34,0,C*.16,C*.33,C*.2,7,P),me(o,_,0,C*.54,0,C*.33,C*.27,C*.22,7,P,{nobase:1}),me(o,_,0,C*.76,0,C*.27,.05,C*.2,7,P,{nobase:1})},g=(_,C,P,B)=>{let F=.5+r()*.4,A=r()*3;a.line([_,C,P],[_,C+F,P],Rt.ink,0,.8);for(let U=0;U<3;U++){let O=Math.cos(A+U*1.05)*.2,V=Math.sin(A+U*1.05)*.2;ze(a,()=>a.line([_-O,C+F+.05,P-V],[_+O,C+F+.05,P+V],B,0,1.2)),ye(a,[[_-O,C+F+.08,P-V],[_-V*.35,C+F,P+O*.35],[_+O,C+F+.08,P+V],[_+V*.35,C+F,P-O*.35]],a.sur.get(B)||B)}};for(let _=0;_<1e3;_++){let C=r()*6.283,P=Math.sqrt(r())*208,B=Math.cos(C)*P,F=Math.sin(C)*P,A=e.near(B,F).d,U=f(B,F);if(A<3||U<1.2||c.at(B,F,2)||Lm(B,F)<20&&B<-120)continue;let O=y(B,F),V=5+r()*5;if(O===Rt.blue||!O&&r()<.7){for(let q=0;q<5;q++){let H=B+r()*6-3,G=F+r()*6-3;e.near(H,G).d>.6&&g(H,f(H,G),G,O||[Rt.lamp,Rt.red,Rt.blue][r()*3|0])}if(r()<.93)continue}let X=se(B,U-.15,F,r()*6);O===Rt.red||O===Rt.blue?v(X,V,O):Xu(o,X,V*1.2,Rt.green),x({x:B,z:F,r:.34},U-1,U+V,1),c.take({x:B,z:F,hx:.5,hz:.5})}for(let _ of e.roads)for(let C=0;C<_.P.L*.9;C++){let P=m(_.P,r()*_.P.L,(_.w+.4+r()*5)*(r()<.5?1:-1));P.y<.8||e.near(P.x,P.z).d<.2||a.line([P.x,P.y,P.z],[P.x+r()*.3-.15,P.y+.25+r()*.35,P.z+r()*.3-.15],Rt.ink,0,.8)}for(let _=0,C=0;_<300&&C<34;_++){let P=r()*6.283,B=60+r()*150,F=Math.cos(P)*B,A=Math.sin(P)*B,U=f(F,A),O=.7+r()*1.3;e.near(F,A).d<3+O||U<.8||c.at(F,A,O+1)||(me(o,se(F,U-.6,A,r()*6),0,0,0,O,O*.55,.6+O*.8,6,Rt.rock),x({x:F,z:A,r:O*.85},U-1,U+O*.8),c.take({x:F,z:A,hx:O,hz:O}),C++)}for(let[_,C,P,B]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let F=[];for(let O=0;O<12;O++){let V=O/12*6.283,X=B*(.8+r()*.35);F.push([_+Math.cos(V)*X,C+r()*1.5,P+Math.sin(V)*X])}let A=[_+2,C-B*1.1,P],U=F.map(O=>[_+(O[0]-_)*.62,C-B*.42-r()*2,P+(O[2]-P)*.62]);F.forEach((O,V)=>{let X=F[(V+1)%12],q=U[V],H=U[(V+1)%12];o.fc=ce.grass,o.tri([_,C+1,P],O,X,5),o.fc=ce.isle,o.quad(O,X,H,q,5).tri(q,H,A,5),o.line(O,X,Rt.ink,5,1.3).line(q,H,Rt.rock,5).line(O,q,Rt.rock,5).line(q,A,Rt.rock,5)}),o.fc=null;for(let O=0;O<4;O++)Xu(o,se(_+r()*B-B/2,C+.6,P+r()*B-B/2,0),6,Rt.green)}for(let _=0;_<22;_++){let C=r()*6.283,P=150+r()*190,B=Math.cos(C)*P,F=Math.sin(C)*P,A=70+r()*50,U=16+r()*18,O=[Math.cos(C+1.57),Math.sin(C+1.57)],V=[];for(let X=0;X<=24;X++){let q=X/24*Math.PI,H=.32+.2*Math.abs(Math.sin(q*3.5+_));V.push([B+O[0]*Math.cos(q)*U,A+Math.sin(q)*U*H,F+O[1]*Math.cos(q)*U])}for(let X=0;X<24;X++)ye(o,[[B,A-.5,F],V[X],V[X+1]],ce.white,5,1);o.poly(V,Rt.cloud,!0,5,1.3)}for(let _=0;_<26;_++){let C=e.roads[_%3===0?0:1+_%(e.roads.length-1)],P=m(C.P,20+r()*(C.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));c.at(P.x,P.z,1)||Math.abs(P.z+8)<48&&P.x<-170||u.ball(P.x,P.y,P.z,.45+r()*.25,{col:[Rt.red,Rt.green,Rt.blue][_%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let _=l("farm");for(let C=0;C<7;C++)u.box(_.x-3+C%4*.98,_.h+(C>>2)*.86,_.z+9,.46,.42,.46,0,{col:ce.wood})}let R=m(i,s-1,0),N=i.at(2);return{mode:"run",P:u,pal:Rt,W:i,frame:o,fine:a,land:h,net:e,lights:b,props:u.props,mills:w,start:{x:0,y:f(0,184),z:184,yaw:N.yaw},gate:{x:R.x,y:R.y,z:R.z,yaw:R.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:_=>{let C=Math.hypot(_.x,_.z);C>_f&&(_.x*=_f/C,_.z*=_f/C)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([_,C,P,B,F])=>({name:_,x:C,z:P,at:[B,F],y:_==="\u3064\u308A\u6A4B"?Ue:void 0,r:_==="\u3064\u308A\u6A4B"?40:22,h:_==="\u5927\u304D\u306A\u6728"?24:_==="\u3064\u308A\u6A4B"?22:_==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(_,C,P,B){for(let[F,A,U,O,V]of[[40,118,40,Rt.red,0],[-120,-150,46,Rt.blue,2],[120,-30,52,Rt.lamp,4]]){let X=U+Math.sin(C*.25+V)*4,q=F+Math.sin(C*.07+V)*10,H=6,G=(I,M)=>[q+Math.cos(I)*Math.sin(M)*H,X-Math.cos(M)*H*1.15,A+Math.sin(I)*Math.sin(M)*H];for(let I=0;I<12;I++){let M=I/12*6.2832,E=[];for(let z=0;z<=8;z++)E.push(G(M,.42+z/8*2.72));B.fill.fc=I%2?ce.white:a.sur.get(O)||O;for(let z=0;z<8;z++)B.fill.quad(E[z],E[z+1],G(M+.5236,.42+(z+1)/8*2.72),G(M+.5236,.42+z/8*2.72));B.dev&&_.poly(E,O,0,1.2),I%3===0&&_.line(E[0],[q+Math.cos(M)*.9,X-9.6,A+Math.sin(M)*.9],Rt.ink,.9)}if(we(B.fill,se(q,X-10.8,A,0),0,0,0,1.6,1.2,1.6,ce.wood),!!B.dev){for(let I of[.42,1,1.57,2.2]){let M=Math.sin(I)*H;B.ring((E,z)=>[q+E,X-Math.cos(I)*H*1.15,A+z],M,16,O,1)}for(let I of[-9.6,-10.8])_.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([M,E])=>[q+M,X+I,A+E]),Rt.road,1,1.2);for(let[I,M]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])_.line([q+I,X-9.6,A+M],[q+I,X-10.8,A+M],Rt.road,1.2)}}},route:(_,C)=>{let P=[],B=Math.sign(C-_)||1;for(let F=_+8*B;(C-F)*B>0;F+=8*B){let A=i.at(F);P.push([A[0],A[2],A[1]])}return P}}}var ne=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([n,t])=>[n,Ge(t)]));Object.assign(ne,{fog:.0125,day:0});var Ke=ne.S=Object.fromEntries(Object.entries({walls:["#8fc0cc","#a3b9c4","#8ec2bd","#a5bcd0"],blocks:["#86b4cc","#97bfc8"],roofs:["#4478a0","#5a6d9c","#3f8a94"],awns:["#b07a5e","#4f9aa0"],floor:"#4a8a96",deep:"#2a6284",rim:"#4a8c9c",street:"#5b8c9f",line:"#c8f0f5",rock:"#5590a8",stone:"#7fb0c0",glass:"#17456a",light:"#ffe6a0",sign:"#ffcf87",door:"#2a4f6c",metal:"#8ab6c8",wood:"#6f8a8c",torii:"#d9684e",hull:"#7c7f86",tower:"#a7cbd0",blade:"#ffd98f",train:"#8fb9c6",trainTop:"#4d7f97",tire:"#123a58",whale:"#4b86ad",belly:"#b7dbe6",weed:"#2f9c7c",weed2:"#56bd84",top:"#6fd0e4"}).map(([n,t])=>[n,Array.isArray(t)?t.map(Ge):Ge(t)]));ne.light={sun:[.15,.95,.2],c:[.42,.55,.52],sky:[.62,.74,.78],gnd:[.5,.58,.68]};var wf=132,X_=(n,t)=>{let e=Math.hypot(n,t),i=Math.atan2(n,t),s=Math.abs(n*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*In((e-100)/52)+Math.sin(n*.055)*Math.cos(t*.05)*3.4+Math.sin(n*.027+t*.036)*4+Math.sin(i*5)*2.5*In((e-60)/50)-21*In(1-s/15)*In((112-e)/26)};function zm(){let n=Wr(23),t=new ke,e=new ke,i=new ke,s=to(),r=(p,S)=>{let w=p+66,b=S+6;return Math.hypot(Math.max(0,Math.abs(w)-30),Math.max(0,Math.abs(b)-34))},o=-43,a=Zr(-172,-172,172,172,4,(p,S)=>{let w=X_(p,S),b=In(r(p,S)/18);return o+(w-o)*b}),l=a.at,c=$r({g:-.25,drag:1.6,at:l}),h=(p,S,w,b)=>c.solid(Object.assign({yaw:0,y0:S,y1:w},p,b?{thin:1}:{}));for(let p of[t,e,i])p.sur=new Map([[ne.ink,Ke.metal],[ne.dim,Ke.stone],[ne.road,Ke.stone],[ne.rock,Ke.rock],[ne.warm,Ke.torii]]);eo(t,a,null,(p,S,w)=>w<-50?Ke.deep:r(p,S)<1?Ke.street:w>-34?nr(Ke.rim,.1*Math.sin(w*.8)):nr(Ke.floor,.1*Math.sin(w*1.1)+.05*Math.sin(p*.13)*Math.cos(S*.12))),Rm(t,a,2,(p,S,w,b)=>b%5===0?ne.rock:ne.dim,1.2);{for(let S=-15;S<15;S++)for(let w=-15;w<15;w++){let b=S*12,v=w*12,g=Math.sin(S*3.1+w*1.7)*4;Math.hypot(b,v)>176||(ye(t,[[b,0,v],[b+12,0,v],[b+12,0,v+12],[b,0,v+12]],ne.bg.map((R,N)=>R+(Ke.top[N]-R)*(.68+.12*Math.sin(b*.035)*Math.cos(v*.03)+.05*Math.sin((b+v)*.09))),7,1),t.wire=!0,t.line([b+g,0,v],[b+12,0,v+g],ne.road,7,.9).line([b+g,0,v],[b,0,v+12],ne.ink,7,.7))}t.wire=!0;for(let S=0;S<70;S++){let w=n()*6.283,b=n()*110,v=Math.cos(w)*b,g=Math.sin(w)*b,R=10+n()*16,N=4;for(let _=0;_<N;_++){let C=ne.road.map((P,B)=>ne.bg[B]+(P-ne.bg[B])*(.42-_*.1));t.line([v+_*R*.05,-_*R/N,g],[v+(_+1)*R*.05,-(_+1)*R/N,g],C,0,.8)}}t.wire=!1}let f=(p,S,w,b,v)=>{let g=l(p,S)-(v.sink||1),R=Ss(p,g,S,w,b,v.b),N=Zi(t,e,R,Object.assign({g:1,kind:0,fl:2,pane:()=>n()<.55?"off":n()<.5?1:0},v),ne,n),_=Math.sin(Math.abs(b))*N*.5;h({x:p-Math.cos(w)*Math.sin(b)*N*.4,z:S+Math.sin(w)*Math.sin(b)*N*.4,hx:v.w/2+_*.5,hz:v.d/2,yaw:w},g-2,g+N*Math.cos(b)*.98),s.take({x:p,z:S,hx:v.w/2+1,hz:v.d/2+1,yaw:w})},u=-66;for(let p of[1,-1]){let S=-40;for(;S<26;){let w=n()<.3,b=w?11:7+n()*2,v=w?9:7,g=u+p*(5+v/2+n());p>0&&S>-14&&S<2||f(g,S+b/2,-p*Math.PI/2,(n()-.5)*.24,{w:b,d:v,fl:w?4:2,kind:w?3:n()<.4?1:0,b:(n()-.5)*.12,sink:.6+n()*1.2}),S+=b+1.6+n()*2}}for(let p of[1,-1])for(let S=-40;S<30;S+=3)ze(t,()=>t.line([u+p*3,o+.08,S],[u+p*3,o+.08,S+3],ne.road,0,1.2)),vn(t,[u+p*3,o+.1,S],[u+p*3,o+.1,S+3],.16,Ke.line);for(let p=-40;p<30;p+=5)ze(t,()=>t.line([u,o+.08,p],[u,o+.08,p+2.4],ne.road)),vn(t,[u,o+.1,p],[u,o+.1,p+2.4],.18,Ke.line);for(let[p,S,w,b,v]of[[u-3.8,-30,0,.16,1],[u+3.8,-8,3.1,-.2,0],[u-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let g=l(p,S)-.4,R=Ss(p,g,S,w,b);wl(t,e,R,ne,v);let N=R(0,2.4,0);h({x:N[0],z:N[2],r:.3},g-1,g+5,1)}{let p=u+1,S=44,w=l(p,S)-.3,b=Ss(p,w,S,1.2,.1,.12),v=Ss(p+16.5,l(p+15,S-7)-.2,S-8.5,1,-.06,.05);for(let[g,R,N,_]of[[b,p,S,1.2],[v,p+16.5,S-8.5,1]])Sl(t,g,ne,1),ze(t,()=>we(t,g,0,.62,0,16.7,2.4,2.6,ne.ink)),t.wire=!0,Al((C,P,B,F,A)=>t.line(C,P,B,A,F),g,ne.ink,ne.lamp,1),t.wire=!1,h({x:R,z:N,hx:8.4,hz:1.5,yaw:_},w-2,w+3.6),s.take({x:R,z:N,hx:9,hz:2.5,yaw:_})}for(let p=0;p<4;p++){let S=-34+p*7,w=-58-p*3,b=l(S,w)-.5,v=Ss(S,b,w,1.95,p%2?.09:-.07,0);_l(t,v,1.9,ne.warm,1);for(let g of[-3.2,3.2]){let R=v(g,2,0);h({x:R[0],z:R[2],r:.36},b-1,b+6,1)}}{let w=l(6,-84)-1,b=Ss(6,w,-84,.5,.22,.1);me(t,b,0,0,0,1.9,.95,17,9,ne.ink,{fc:Ke.tower}),me(t,b,0,17,0,1.2,.1,1.8,9,ne.ink,{fc:Ke.torii});for(let v=0;v<4;v++){let g=v*Math.PI/2+.3,R=Math.cos(g),N=Math.sin(g),_=(C,P)=>b(C*R-P*N,16.6+C*N+P*R,1.9);ye(t,[_(.15,1.6),_(1.9,1.6),_(1.9,9),_(.15,9)],Ke.blade,2),Re(t,_(0,0),_(0,9.1),.13,Ke.wood,2),t.line(_(0,0),_(0,9),ne.lamp,2,1.4).poly([_(0,1.6),_(1.9,1.6),_(1.9,9),_(0,9)],ne.lamp,!1,2);for(let C=1;C<6;C++)t.line(_(0,1.6+C*1.2),_(1.9,1.6+C*1.2),ne.lamp,2,.7)}for(let v=0;v<4;v++){let g=b(0,2+v*4.2,0);h({x:g[0],z:g[2],r:1.8-v*.2},g[1]-2.4,g[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let w=l(40,78)-.8,b=Ss(40,w,78,2.2,.32,.05);bl(t,b,4.2,ne),h({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},w-2,w+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let m=[{x:-27,y:o+6,z:8},{x:46,y:l(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let p=m[0];for(let S=0;S<4;S++){let w=5+S*.3,b=p.x+4+S*5;for(let v of[0,.8])Ki(t,(g,R)=>[b+v,p.y+R,p.z+g],w,14,ne.ink,S<2?1:0,1.3);for(let[v,g]of[[w,ne.ink],[w+.9,ne.dim]])for(let R=0;R<14;R++){let N=R/14*6.283,_=Math.cos(N)*v,C=Math.sin(N)*v;t.line([b,p.y+C,p.z+_],[b+.8,p.y+C,p.z+_],g)}Ki(t,(v,g)=>[b+.4,p.y+g,p.z+v],w+.9,14,ne.dim),mi(t,(v,g,R)=>[b+.4+R,p.y+g,p.z+v],w,w+.9,.8,14,Ke.stone,S<2?1:0),t.fc=Ke.stone;for(let v=0;v<0;v++){let g=(_,C)=>[b+.4,p.y+Math.sin(_)*C,p.z+Math.cos(_)*C],R=v/14*6.283,N=(v+1)/14*6.283;t.quad(g(R,w),g(N,w),g(N,w+.9),g(R,w+.9))}t.fc=null;for(let v of[1,-1])h({x:b+.4,z:p.z+v*(w+.45),hx:.45,hz:.5},p.y-3.2,p.y+3.2,1);h({x:b+.4,z:p.z,hx:.45,hz:3.6},p.y+w,p.y+w+.9,1),s.take({x:b,z:p.z,hx:2,hz:7})}}for(let p=0;p<90;p++){let S=n()*6.283,w=16+n()*118,b=Math.cos(S)*w,v=Math.sin(S)*w,g=2+n()*8,R=1.4+n()*3.4;if(r(b,v)<3||s.at(b,v,R+1.5)||m.some(C=>Math.hypot(C.x-b,C.z-v)<8+R))continue;let N=l(b,v)-1.5,_=se(b,N,v,n()*6);me(t,_,0,0,0,R,R*.62,g,6,ne.rock,{nobase:1}),me(t,_,0,g,0,R*.62,.1,g*.25,6,ne.rock,{nobase:1}),h({x:b,z:v,r:R*.86},N-6,N+g*1.08),s.take({x:b,z:v,hx:R,hz:R})}let x=(p,S,w,b)=>{let v=l(p,S),g=(R,N,_,C,P)=>{let B=[R[0]+Math.cos(N)*Math.cos(_)*C,R[1]+Math.sin(_)*C,R[2]+Math.sin(N)*Math.cos(_)*C];if(Re(P>1?t:e,R,B,(.03+P*.028)*w,b,0,P>1?5:3,(.012+P*.028)*w),ze(P>1?t:e,()=>(P>1?t:e).line(R,B,b,0,.8+P*.35)),P)for(let F of[-.6,.55])g(B,N+F*(1+n()),_+(n()-.4)*.5,C*.72,P-1)};for(let R=0;R<3;R++)g([p,v,S],n()*6.283,1+n()*.4,w,3)},T=(p,S,w,b)=>{let v=l(p,S),g=n()*3.14,R=(N,_)=>[p+Math.cos(g)*N*w,v+_*w,S+Math.sin(g)*N*w];for(let N=0;N<=8;N++){let _=Math.PI*(.12+.76*N/8);t.line(R(0,0),R(Math.cos(_),.25+Math.sin(_)),b,0,.9)}for(let N=0;N<8;N++){let _=(C,P)=>{let B=Math.PI*(.12+.76*C/8);return R(Math.cos(B)*P,(.25+Math.sin(B))*P)};ye(t,[R(0,0),_(N,.5),_(N+1,.5)],b),ye(t,[_(N,.5),_(N,1),_(N+1,1-.06*(N%2)),_(N+1,.5)],b.map(C=>C*.86))}for(let N of[.5,.75,1])t.poly(Array.from({length:9},(_,C)=>{let P=Math.PI*(.12+.76*C/8);return R(Math.cos(P)*N,(.25+Math.sin(P))*N)}),b,!1,0,N===1?1.2:.7)};for(let p=0;p<90;p++){let S=n()*6.283,w=n()*26,b=4+Math.cos(S)*w*1.3,v=34+Math.sin(S)*w;if(s.at(b,v,1))continue;let g=[ne.coral,ne.warm,ne.jelly][n()*3|0];n()<.6?x(b,v,.8+n()*.9,g):T(b,v,1+n()*1.6,g)}let y=(p,S,w)=>{let b=l(p,S),v=[p,b,S],g=Math.ceil(w/1.7);for(let R=1;R<=g;R++){let N=[p+Math.sin(R*.9+p)*.25,b+R*w/g,S+Math.cos(R*.7+S)*.25];if(i.line(v,N,ne.weed,6,2.6),R<g){let _=R%2?1:-1,C=[N[0]+.75*_,N[1]+.65,N[2]+.3*_];ye(i,[N,[N[0]+.42*_,N[1]+.12,N[2]+.17*_],C,[N[0]+.1,N[1]+.9,N[2]]],R%3?Ke.weed:Ke.weed2,6),i.line(N,C,ne.weed,6,1).line(C,[N[0]+.1,N[1]+.9,N[2]],ne.weed,6,.8)}v=N}};for(let p=0;p<330;p++){let S=p<220,w=n()*6.283,b=S?5+Math.sqrt(n())*34:10+n()*105,v=(S?m[1].x:0)+Math.cos(w)*b,g=(S?m[1].z:0)+Math.sin(w)*b;Math.hypot(v,g)>124||r(v,g)<1||s.at(v,g,.6)||y(v,g,S?9+n()*13:4+n()*9)}for(let p=0;p<40;p++){let S=n()*6.283,w=8+n()*90,b=Math.cos(S)*w,v=Math.sin(S)*w,g=Math.max(l(b,v)+4,-36+n()*30),R=.25+n()*.3;s.at(b,v,1.5)||r(b,v)<1||c.box(b,g,v,R,R*1.2,R,n()*3,{col:p%3?ne.lamp:ne.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let d=m.map((p,S)=>Object.assign({col:[ne.road,ne.weed,ne.jelly][S],float:1,from:S?[[p.x*.55,Math.max(p.y+10,-26),p.z*.55]]:[[2,-28,4],[-6,p.y,8]],back:S===0?[[-6,p.y,8],[2,-28,4]]:[[p.x*.7,p.y+12,p.z*.7]]},p));return{mode:"swim",P:c,pal:ne,frame:t,fine:e,weed:i,land:a,lights:d,props:c.props,jelly:Array.from({length:30},(p,S)=>{let w=S<20,b=n()*6.283,v=w?4+n()*17:24+n()*70,g=(w?m[2].x:0)+Math.cos(b)*v,R=(w?m[2].z:0)+Math.sin(b)*v;return{x:g,y:Math.max(l(g,R)+5,(w?m[2].y:-20)-7+n()*14),z:R,r:.7+n()*1.4,p:n()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(p,S)=>({n:22,r:13+S*9,y:-12-S*2.4,a:S*1.4,v:(S%2?-1:1)*(.1+.016*(8-S))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([p,S,w,b,v,g,R])=>({name:p,x:S,z:w,at:[b,v],y:Math.max(g,l(b,v)+1.5),yaw:R,r:p==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:p=>{let S=Math.hypot(p.x,p.z);S>wf&&(p.x*=wf/S,p.z*=wf/S),p.y=Math.min(-.9,Math.max(l(p.x,p.z)+.9,p.y))}}}var Nm=["real","tria","athlon","home"],Fm={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},W_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Um=n=>Nm[n.i],ih=n=>Math.min(1,Fm[Um(n)].lights),sh=n=>!!n.free||n.lit.length>=ih(n);function Om(n,t){return n.done||n.lit.includes(t)||t<0||t>=Fm[Um(n)].lights?!1:(n.lit.push(t),!0)}var km=n=>Object.assign(W_(),{i:Math.max(0,Nm.indexOf(n))});var rh=(n,t,e)=>Math.max(t,Math.min(e,n));var Hm=.008333333333333333,Gm={x:0,y:0,z:0,w:1},Vm={x:0,y:0,z:0,acc:22,air:3,soft:1},no=(n,t)=>n<<16|t,Xm=no(1,15),Wm=no(2,15),Y_=no(4,1),q_=no(8,2),Q_=no(4,3),Ym={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function qm(n,t,e,i,s){let r=new n.World({x:0,y:-t.g,z:0}),o=n.CoefficientCombineRule.Min,a=new Map,l=e==="swim";r.timestep=Hm;let c=(p,S,w)=>p.setFriction(S).setRestitution(w).setFrictionCombineRule(o).setRestitutionCombineRule(o),h=p=>r.createCollider(c(p,1,1).setCollisionGroups(Xm)),f=p=>({x:0,y:Math.sin(p/2),z:0,w:Math.cos(p/2)}),u=t.at.field;if(u){let p=new Float32Array(u.nx*u.nz);for(let b=0;b<u.nz;b++)for(let v=0;v<u.nx;v++)p[v*u.nz+b]=u.h[b*u.nx+v];let S=(u.nx-1)*u.step,w=(u.nz-1)*u.step;h(n.ColliderDesc.heightfield(u.nz-1,u.nx-1,p,{x:S,y:1,z:w}).setTranslation(u.x0+S/2,0,u.z0+w/2))}for(let p of t.solids){let S=(p.y1-p.y0)/2;if(!(S<=0))if(p.r)h(n.ColliderDesc.cylinder(S,p.r).setTranslation(p.x,p.y0+S,p.z));else if(p.slope){let w=[];for(let v of[-p.hx,p.hx])for(let g of[-p.hz,p.hz])w.push(v,p.y0,g,v,p.y1+(g>0?p.slope:0),g);let b=n.ColliderDesc.convexHull(new Float32Array(w));b&&h(b.setTranslation(p.x,0,p.z).setRotation(f(p.yaw||0)))}else h(n.ColliderDesc.cuboid(p.hx,S,p.hz).setTranslation(p.x,p.y0+S,p.z).setRotation(f(p.yaw||0)))}l&&s!==null&&h(n.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let m=t.g>0?t.g:1;for(let p of t.props){p.c=p.home.c.slice(),p.rot=p.home.rot.slice();let[S,w,b]=p.c,v=p.rot,g=n.RigidBodyDesc.dynamic().setTranslation(S,w,b).setRotation({x:v[0],y:v[1],z:v[2],w:v[3]}).setLinearDamping((t.drag||0)+(p.drag||0)).setAngularDamping((t.drag||0)+(p.drag||0)+.15).setCcdEnabled(!!p.r).setGravityScale(p.g==null||!t.g?1:p.g/t.g),R=p.body=r.createRigidBody(g),N=_=>r.createCollider(c(_,p.fric,p.bounce).setCollisionGroups(Wm),R);if(p.r){let _=.6666666666666666*p.mass*p.r*p.r;N(n.ColliderDesc.ball(p.r).setMassProperties(p.mass,{x:0,y:0,z:0},{x:_,y:_,z:_},Gm))}else p.cone?(N(n.ColliderDesc.cuboid(p.hx,.02,p.hz).setTranslation(0,.02-p.hy,0).setMass(p.mass*.65)),N(n.ColliderDesc.cone(p.hy-.02,p.hx*.72).setTranslation(0,.02,0).setMass(p.mass*.35))):N(n.ColliderDesc.cuboid(p.hx,p.hy,p.hz).setMass(p.mass));a.set(R.handle,p),p.vol=p.r?4.19*p.r**3:p.cone?p.hx*p.hz*p.hy*2:p.hx*p.hy*p.hz*8,p.half=p.r||p.hy,p.was={x:0,y:0,z:0},R.sleep()}let x=p=>{let S=r.createRigidBody(n.RigidBodyDesc.kinematicPositionBased().setTranslation(p.x,p.y+p.hy,p.z).setRotation(f(p.yaw||0)));return r.createCollider(c(n.ColliderDesc.cuboid(p.hx,p.hy,p.hz),1,.2).setCollisionGroups(Xm),S),S},T=t.movers.map(p=>{let S=p(0);return[p,S&&x(S)]}),y={time:0,lead:null,all:[],ids:new Set};function d(p){let S={...Ym[e]},w=l?0:(S.tall-S.low-2*S.r)/2,b=l?0:S.low+S.r+w,v=r.createRigidBody(n.RigidBodyDesc.dynamic().setTranslation(p.x,p.y+b,p.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),g=r.createCollider(c(l?n.ColliderDesc.ball(S.r):n.ColliderDesc.capsule(w,S.r),0,0).setMass(S.mass).setCollisionGroups(l?Q_:Y_),v),R=l?g:r.createCollider(c(n.ColliderDesc.cylinder((S.tall-.12)/2,S.r),0,0).setMass(0).setTranslation(0,(S.tall+.12)/2-b,0).setCollisionGroups(q_),v),N=l?null:new n.Ball(S.foot),_=new n.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),C={x:0,y:-1,z:0},P={R:n,W:r,me:v,get time(){return y.time},want:Vm,ev:{land:0,hit:0},ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0};y.all.push(P),y.ids.add(v.handle);let B=I=>{let M=I.parent();if(M&&y.ids.has(M.handle))return!1;let E=M&&a.get(M.handle);return!E||!O.has(E)};function F(I,M){let E=r.castShape(I,Gm,C,N,0,b-S.foot+M,!0,void 0,void 0,void 0,v,B);if(!E)return null;let z=I.y-E.time_of_impact-S.foot,L=E.normal1;_.origin=I;let D=r.castRayAndGetNormal(_,b+M+.3,!0,void 0,void 0,void 0,v,B);if(D){let j=I.y-D.timeOfImpact;Math.abs(j-z)<.14&&(z=j,L=D.normal)}let k=(D&&Math.abs(I.y-D.timeOfImpact-z)<1e-6?D:E).collider.parent();return{y:z,n:L,b:k&&a.get(k.handle)||null,o:k}}let A=()=>{let I=!1;return r.contactPairsWith(g,()=>{I=!0}),I};function U(I,M){let E=null;return r.contactPairsWith(R,z=>{let L=z.parent(),D=L&&a.get(L.handle);if(!D||E)return;let k=!1;if(r.contactPair(R,z,Y=>{Y.numContacts()>0&&(k=!0)}),!k)return;let j=v.translation(),K=L.translation();(K.x-j.x)*I+(K.z-j.z)*M>0&&(E=D)}),E}let O=new Set,V=(I,M)=>{for(let E=0;E<I.body.numColliders();E++)I.body.collider(E).setCollisionGroups(M)};function X(I,M,E,z,L){if(I.mass>6||I.half>.45)return;let D=(M.x*E.x+M.z*E.z)/z;y.time-I.seen<.05||(I.v0=D,I.jam=0),I.seen=y.time,!((I.jam+=L)<.1)&&(D<z*.8&&D-I.v0<.1&&(I.over=.7,O.add(I),V(I,no(2,7))),I.v0=D,I.jam=0)}let q=I=>{let M=I.parent()&&a.get(I.parent().handle);return!!M&&M!==P.seat&&M.half>.38};P.sight=(I,M)=>{let E={x:M[0]-I[0],y:M[1]-I[1],z:M[2]-I[2]},z=r.castRay(new n.Ray({x:I[0],y:I[1],z:I[2]},E),1,!0,void 0,void 0,void 0,v,q);return z?Math.max(.12,z.timeOfImpact-.08):1};function H(I,M){let E=I.body,z=E.translation(),[L,D,k]=t.basis({rot:Object.values(E.rotation())}),j=(I.r||I.hx)/2,K=(I.r||I.hy)/2,Y=(I.r||I.hz)/2,tt=Math.abs(L[1])*j+Math.abs(D[1])*K+Math.abs(k[1])*Y;for(let J=0;J<8;J++){let $=J&1?j:-j,st=J&2?K:-K,ct=J&4?Y:-Y,ot={x:z.x+L[0]*$+D[0]*st+k[0]*ct,y:z.y+L[1]*$+D[1]*st+k[1]*ct,z:z.z+L[2]*$+D[2]*st+k[2]*ct},dt=rh((s-ot.y+tt)/(2*tt),0,1);if(!dt)continue;let ft=E.velocityAtPoint(ot),vt=I.mass/8,Pt=dt*I.vol/8*1e3*t.g,Dt=Math.min(.12,9*M*Math.sqrt(dt));E.applyImpulseAtPoint({x:-ft.x*vt*Dt*.2,y:Math.min(Pt,vt*t.g*8)*M-ft.y*vt*Dt,z:-ft.z*vt*Dt*.2},ot,!0)}}P.before=(I,M,E)=>{let z=P.ev,L=v.translation(),D=v.linvel(),k=D.x,j=D.y,K=D.z,Y=P.drive?0:Math.hypot(I.x,I.z),tt=Y>.1?U(I.x/Y,I.z/Y):null;P.touch=tt,tt&&!l&&X(tt,D,I,Y,E);for(let $ of O)($.over-=E)<=0&&(O.delete($),V($,Wm));let J=S.push/S.mass*E;if(P.drive)P.drive(E);else if(l){I.kick&&!M&&(k+=I.kick[0],j+=I.kick[1],K+=I.kick[2]);let $=1-Math.exp(-E*I.soft),st=(I.x-k)*$,ct=(I.y-j)*$,ot=(I.z-K)*$;if(tt){let dt=Math.hypot(st,ct,ot),ft=dt>J?J/dt:1;st*=ft,ct*=ft,ot*=ft,P.push=Math.min(dt,J)/E*S.mass}k+=st,j+=ct,K+=ot}else{P.off-=E,I.up&&!M&&(P.on&&P.on.body.applyImpulseAtPoint({x:0,y:-S.mass*I.up,z:0},{x:L.x,y:L.y-b,z:L.z},!0),j=I.up+Math.max(0,j*.6),P.ground=!1,P.on=null,P.off=.12);let $=L.y-b,st=F(L,P.ground?S.stick:.03);P.off>0&&st&&st.y<$+.08&&(st=null);let ct=0,ot=0;if(st&&(P.ground||j<=.5+Math.max(0,-(st.n.x*k+st.n.z*K)/st.n.y))&&st.n.y>.35){P.ground||(z.land=Math.max(z.land,-j),st.b&&st.o.applyImpulseAtPoint({x:0,y:S.mass*Math.min(0,j),z:0},{x:L.x,y:st.y,z:L.z},!0),P.ground=!0,j=0),P.n=st.n,P.on=st.b;let et=0;if(st.o&&!st.o.isFixed()){let Xt=st.o.velocityAtPoint({x:L.x,y:st.y,z:L.z});ct=Xt.x,et=Xt.y,ot=Xt.z}let St=rh(-(st.n.x*(k-ct)+st.n.z*(K-ot))/st.n.y,-12,12),Et=rh((st.y-$)*900+(St+et-j)*60,e==="bike"?-t.g:-90,160);j+=Et*E,st.b&&st.o.applyImpulseAtPoint({x:0,y:-S.mass*rh(Et+t.g,0,30)*E,z:0},{x:L.x,y:st.y,z:L.z},!0)}else P.ground=!1,P.on=null,P.n={x:0,y:1,z:0},j-=t.g*E,I.cut&&j>1.6&&(j-=14*E);let dt=I.x+ct-k,ft=I.z+ot-K,vt=Math.hypot(dt,ft),Pt=tt?Math.min(J,I.acc*E):(P.ground?I.acc:I.air)*E,Dt=vt>Pt?Pt/vt:1;tt&&(P.push=Math.min(vt,Pt)/E*S.mass),k+=dt*Dt,K+=ft*Dt}P.drive||v.setLinvel({x:k,y:j,z:K},!0),P.on&&P.on.body&&P.on.body.wakeUp(),P.last=tt&&!l&&tt.mass<=6?{hold:tt,d:Y,vx:k,vy:j,vz:K,lim:J,x:I.x/Y,z:I.z/Y}:null},P.after=()=>{let I=P.last;if(!I)return;let M=v.linvel(),{x:E,z}=I,L=I.vx*E+I.vz*z,D=L*S.mass/(S.mass+I.hold.mass)-I.lim,k=M.x*E+M.z*z;L>0&&k<D&&!A()&&v.setLinvel({x:M.x+E*(D-k),y:Math.min(M.y,Math.max(I.vy,0)),z:M.z+z*(D-k)},!0)},P.go=(I,M,E)=>{if(y.lead!==P){P.want=M,G(I);let k=P.ev;return P.ev={land:0,hit:0},k}let z=Math.max(1,Math.round(E/Hm)),L=E/z,D=P.ev={land:0,hit:0};r.timestep=L,P.want=M;for(let k of y.all)k.push=0;for(let k=0;k<z;k++){for(let j of y.all)j.before(j.want,k,L);for(let j of T){let K=j[0](y.time+L),Y=j[1];if(!K||!Y){Y&&r.removeRigidBody(Y),j[1]=K?x(K):null;continue}Y.setNextKinematicTranslation({x:K.x,y:K.y+K.hy,z:K.z}),Y.setNextKinematicRotation(f(K.yaw||0))}for(let j of t.props){let K=j.body;K.isSleeping()||(!l&&s!=null&&K.translation().y-j.R<s&&H(j,L),j.was=K.linvel())}r.step(),y.time+=L;for(let j of y.all)j.after();for(let j of t.props){let K=j.body;if(K.isSleeping())continue;let Y=K.translation(),tt=K.rotation(),J=K.linvel();j.c[0]=Y.x,j.c[1]=Y.y,j.c[2]=Y.z,j.rot=[tt.x,tt.y,tt.z,tt.w];let $=Math.hypot(J.x-j.was.x,J.y-j.was.y+t.g*L,J.z-j.was.z);$>.5&&Math.hypot(Y.x-I.x,Y.z-I.z)<14&&(D.hit=Math.max(D.hit,$)),(Y.y<-90||!Number.isFinite(Y.y))&&P.back(j)}}for(let k of y.all)k!==P&&(k.want=Vm);return G(I),D};let G=I=>{let M=v.translation(),E=v.linvel();I.x=M.x,I.y=M.y-b,I.z=M.z,I.vx=E.x,I.vy=E.y,I.vz=E.z,I.air=!l&&!P.ground};return P.move=(I,M)=>{v.setTranslation({x:I.x,y:I.y+b,z:I.z},!0),M&&(v.setLinvel({x:0,y:0,z:0},!0),P.ground=!1,P.off=0,P.on=null)},P.back=I=>{let{c:M,rot:E}=I.home;I.c=M.slice(),I.rot=E.slice(),I.body.setTranslation({x:M[0],y:M[1],z:M[2]},!0),I.body.setRotation({x:E[0],y:E[1],z:E[2],w:E[3]},!0),I.body.setLinvel({x:0,y:0,z:0},!0),I.body.setAngvel({x:0,y:0,z:0},!0)},P.body=I=>{S.mass=I.mass+(e==="bike"?10:0),S.push=Ym[e].push*I.mass*I.power/55,g.setMass(S.mass)},P.mass=()=>S.mass,P.lead=()=>{y.lead=P},P.join=d,P.leave=()=>{y.all.splice(y.all.indexOf(P),1),y.ids.delete(v.handle),r.removeRigidBody(v)},P.free=()=>{for(let I of t.props)I.body=null;r.free()},P}return y.lead=d(i)}var rs=(n,t,e)=>Math.max(t,Math.min(e,n)),fa=(n,t)=>{let e=(t-n)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},j_={real:()=>Mf(!1),tria:Bm,athlon:zm,home:()=>Mf(!0)},J_={run:1.9,bike:3.4,swim:3};function Qm(n,t){let e=j_[n]();vp(e,n==="home");let i=e.start,s={mode:e.mode,x:i.x,y:i.y,z:i.z,yaw:i.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[i.x,i.y,i.z],safeT:0};return{k:n,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:qm(t,e.P,e.mode,i,e.water)}}function bf(n,t){n.space.body(t);let e=rs(t.power,.7,1.4);n.man={acc:e,top:e**.3,jump:e**.2}}var Ln=(n,t,e)=>n.ev.push({type:t,v:e});function Af(n,t,e){n.buf=t.hold&&!n.was?.14:n.buf-e,n.was=!!t.hold}function Sf(n,t){let e=n.b,i=n.w,s=e.x,r=e.y,o=e.z;if(i.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),i.water!=null&&e.y<i.water-.3||e.y<-60)){Ln(n,"splash",{x:e.x,y:i.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,n.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&n.space.move(e)}var Tf=(n,t)=>{t.land>.8&&Ln(n,"land",t.land),t.hit>0&&Ln(n,"bump",t.hit)};function K_(n,t,e){let i=n.b,s=n.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Af(i,t,e),i.warm=rs(i.warm+(r>.8&&i.v>4?e/2.5:-e/.6),0,1),i.dash=i.warm>.9;let o=(5.4+1.3*i.warm)*n.man.top;i.coy=i.air?i.coy-e:.12;let a=0;i.buf>0&&i.coy>0&&(a=4.8*n.man.jump,i.buf=i.coy=0,Ln(n,"jump")),Tf(n,n.space.go(i,{x:t.x*o,z:t.z*o,acc:22*n.man.acc,air:7,up:a,cut:!t.hold},e));let l=Math.hypot(i.vx,i.vz),c=i.yaw;i.acc+=((l-i.v)/e-i.acc)*Math.min(1,e*8),i.v=l;let h=r>.1&&l<1?Math.atan2(t.x,t.z):l>.3?Math.atan2(i.vx,i.vz):i.yaw;i.yaw+=fa(i.yaw,h)*Math.min(1,e*12),i.bank+=(rs(fa(c,i.yaw)/e*l*.012,-.22,.22)-i.bank)*Math.min(1,e*8);let f=Math.sin(i.yaw),u=Math.cos(i.yaw);i.slope+=((s.at(i.x+f,i.z+u)-s.at(i.x-f,i.z-u))/2-i.slope)*Math.min(1,e*6),Sf(n,e)}function Z_(n,t,e){let i=n.b,s=n.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));Af(i,t,e),i.boost=Math.max(0,i.boost-e),i.dash=i.boost>0;let a=0,l=0;if(o>.1){a=fa(i.yaw,Math.atan2(t.x,t.z));let p=(i.air?.8:1)*(3.4-Math.min(1.4,i.v*.12)),S=rs(a*5,-p,p)*e;i.yaw+=S,l=S/e*i.v*.055}i.bank+=(rs(l,-.55,.55)-i.bank)*Math.min(1,e*7);let c=(i.boost>0?15:10.5)*n.man.top,h=o*c*(Math.abs(a)>1.2?.35:1);i.coast=o<.1,i.air||(i.v+=rs(h-i.v,(i.coast?-2.5:-9)*e,(i.boost>0?14:5.5*n.man.acc)*e)-i.slope*r.g*.32*e,i.v=rs(i.v,0,18));let f=0;i.buf>0&&!i.air&&(f=3.6*n.man.jump,i.buf=0,Ln(n,"jump"));let u=Math.sin(i.yaw),m=Math.cos(i.yaw),x=i.v;Tf(n,n.space.go(i,{x:u*i.v,z:m*i.v,acc:45,air:3,up:f},e));let T=i.vx*u+i.vz*m;T<i.v*.6&&(x>5&&Ln(n,"bump",x),i.v=Math.max(o>.1?1.2:0,T));let y=(r.floor(i.x+u*.6,i.z+m*.6,i.y)-r.floor(i.x-u*.6,i.z-m*.6,i.y))/1.2;i.slope+=((i.air?0:rs(y,-1,1))-i.slope)*Math.min(1,e*9);let d=i.air?Math.atan2(i.vy,Math.max(4,i.v))*.5:Math.atan(i.slope);i.tilt+=(d-i.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(p=>{i.boost<1&&Math.hypot(p.x-i.x,p.z-i.z)<p.r+.6&&Math.abs(i.y+.8-p.y)<p.r&&(i.boost=1.6,p.hit=n.t,Ln(n,"ring",p))}),Sf(n,e)}function $_(n,t,e){let i=n.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Af(i,t,e),i.cool-=e,i.boost=Math.max(0,i.boost-e),i.dash=i.boost>0;let r=null;if(i.buf>0&&i.cool<=0){i.cool=.75,i.boost=.45,i.buf=0;let l=Math.cos(i.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(i.yaw)*l,Math.sin(i.pitch),Math.cos(i.yaw)*l]).map(h=>h*4.2),Ln(n,"swish")}let o=3.7*n.man.top;Tf(n,n.space.go(i,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),Sf(n,e);let a=Math.hypot(i.vx,i.vz);if(i.v=Math.hypot(a,i.vy),a>.25){let l=i.yaw;i.yaw+=fa(i.yaw,Math.atan2(i.vx,i.vz))*Math.min(1,e*5),i.bank+=(rs(fa(l,i.yaw)/e*.25,-.5,.5)-i.bank)*Math.min(1,e*4)}i.pitch+=((i.v>.4?Math.atan2(i.vy,Math.max(.3,a)):0)-i.pitch)*Math.min(1,e*4)}var jm={run:K_,bike:Z_,swim:$_};function Jm(n,t,e){jm[n.b.mode](n,t,e),n.b.joy=Math.max(0,n.b.joy-e)}function Ef(n,t,e,i){let s=n.b,r=n.w;if(n.t+=i,n.ride)Mp(n,e,i);else if(jm[s.mode](n,e,i),n.echo){let c=n.echo.who,h=!c||!n.id||c===n.id?n:n.crew.find(f=>f.id===c);dp(n,h?h.b:s,h===n?e:h&&h.go||{x:0,z:0},i)}if(s.joy=Math.max(0,s.joy-i),n.over)return;let o=!n.star||n.star===n.id;if(n.ride){let c=r.lights.findIndex((h,f)=>!t.lit.includes(f)&&h.awake!==!1&&Math.hypot(h.x-s.x,h.y-s.y,h.z-s.z)<7);c>=0&&n.told!==c&&(n.told=c,Ln(n,"walk",c)),c<0&&(n.told=null);return}if(!o){let c=r.lights.findIndex((h,f)=>!t.lit.includes(f)&&h.awake!==!1&&Math.hypot(h.x-s.x,h.y-s.y,h.z-s.z)<3);c>=0&&n.told!==c&&(n.told=c,Ln(n,"notme",c)),c<0&&(n.told=null);return}r.lights.forEach((c,h)=>{if(t.lit.includes(h)||c.awake===!1)return;(c.float?Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z):Math.abs(c.y-s.y)<2.5?Math.hypot(c.x-s.x,c.z-s.z):99)<J_[s.mode]&&Om(t,h)&&(s.joy=2.5,Ln(n,"light",h),t.lit.length===ih(t)&&Ln(n,"open"))});let a=r.gate,l=Math.hypot(a.x-s.x,a.up?a.y-s.y:0,a.z-s.z);l<a.r*.9&&Math.abs(a.y-s.y)<4?sh(t)?(n.over=!0,Ln(n,"gate")):n.near||(n.near=!0,Ln(n,"shut",ih(t)-t.lit.length)):l>a.r+3&&(n.near=!1)}function Km(n,t){let e=null,i=1e9;return n.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-n.b.x,s.z-n.b.z);o<i&&(i=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||Rf(n)}function Rf(n){let t=n.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var Cf=["real","tria","home"];var Pf=n=>({v:1,who:n,night:1,t:0,limit:!0,at:"real",open:["tria"],lit:{tria:[]},seen:!1,met:!1,end:!1}),Zm=n=>Cf[Cf.indexOf(n)+1]||null,ir=n=>Cf.reduce((t,e)=>t+(n.lit[e]||[]).length,0);function If(n){return n.open.includes("home")||ir(n)<1?!1:(n.open.push("home"),!0)}function Lf(n,t){return n.end||!n.open.includes(t)?!1:(n.at=t,!0)}function $m(n,t){return n.end||n.at!=="tria"?!1:(n.t+=t,n.limit&&n.t>=900)}function oh(n){n.night++,n.t=0,n.at="tria",n.end=!1}function tg(n){n.end=!0,n.met=!0}var eg=n=>n.at==="home"?1:n.limit?Math.min(1,n.t/900):0;function ng(n,t){let e=Pf(t);if(!n||n.v!==1)return e;let i=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=i(n.lit&&n.lit[s]);If(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return n.night>0&&(e.night=Math.floor(n.night)),n.t>0&&n.t<900&&(e.t=n.t),e.limit=n.limit!==!1,e.open.includes(n.at)&&(e.at=n.at),e.met=!!n.met,e.seen=!!n.seen,e.end=!!n.end&&e.open.includes("home"),e.at==="real"&&(ir(e)||e.night>1)&&(e.at="tria"),e}var ig={partner:"ren",start:[{who:"ren",text:"\u898B\u3066\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u3002\u4EBA\u751F\u521D"},{who:"nagi",text:"\u304A\u3081\u3067\u3068\u3046"},{who:"ren",text:"\u3046\u3059\u3044\uFF01\u3000\u3082\u3063\u3068\u3073\u3063\u304F\u308A\u3057\u3066\u3088"},{who:"nagi",text:"\u3057\u3066\u308B\u3002\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u3042\u3001\u305D\u3046\u3060\u3002\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u65E9\u3063\u3002\u2026\u2026\u3058\u3083\u3001\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u3048\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u306E\uFF1F\u3000\u3059\u3054\u3044"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{gate:"\u2026\u2026\u306D\u3080\u3044\u3002\u8FD4\u4E8B\u3001\u307E\u3060\u6B8B\u3063\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{enter:"\u540C\u3058\u753A\u3060\u3002\u76F4\u3057\u305F\u3042\u3068\u304C\u3001\u5149\u3063\u3066\u308B",wake:["\u3053\u306E\u30D9\u30F3\u30C1\u3001\u5EA7\u308B\u3068\u5149\u308B\u3093\u3060","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u8DB3\u3042\u3068\u304C\u5149\u3063\u3066\u308B\u3002\u4E8C\u4EBA\u5206\u3042\u308B"],recall:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u304B\u306A","\u72AC\u3092\u8FFD\u3044\u304B\u3051\u3066\u3001\u8FFD\u3044\u304B\u3051\u3089\u308C\u305F\u8A71\u3060","\u30D3\u30E2\u30CA\u3001\u8D70\u308A\u306A\u304C\u3089\u6B4C\u3046\u3093\u3060\u3088\u306D"],lit:["\u3044\u3064\u884C\u304F\u306E\u304B\u3001\u805E\u3051\u3070\u3088\u304B\u3063\u305F","\u3042\u306E\u8A71\u3001\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3063\u305F","\u30D3\u30E2\u30CA\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u306A\u3001\u79C1"],chat:[[{who:"town",text:"\u305D\u306E\u30D9\u30F3\u30C1\u3001\u4E09\u56DE\u76F4\u3057\u305F\u3002\u56DB\u56DE\u76EE\u3082\u76F4\u3059\u3088"},{who:"nagi",text:"\u5EA7\u308A\u3054\u3053\u3061\u3001\u3044\u3044\u3067\u3059"}],[{who:"town",text:"\u3044\u307E\u3001\u3060\u308C\u304B\u7B11\u3063\u305F\uFF1F"},{who:"nagi",text:"\u79C1\u3067\u3059\u3002\u3053\u306E\u524D\u306E\u5206\u304C\u3001\u3044\u307E\u5C4A\u3044\u3066"}],[{who:"town",text:"\u8DB3\u3042\u3068\u304C\u5149\u308B\u306E\u306F\u3044\u3044\u3051\u3069\u3001\u305D\u3046\u3058\u304C\u5927\u5909\u3067\u306D"},{who:"nagi",text:"\u3059\u307F\u307E\u305B\u3093\u3002\u624B\u4F1D\u3044\u307E\u3059"}]],open:"\u79C1\u3001\u3044\u3064\u3082\u4E09\u65E5\u304A\u304F\u308C\u308B\u3093\u3060\u3088\u306D"},mayoi:["\u8FF7\u3063\u305F\u306E\uFF1F\u3000\u3044\u3063\u3057\u3087\u306B\u884C\u3053\u3046","\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u3088\u3002\u79C1\u3082\u304A\u305D\u3044\u304B\u3089","\u7740\u3044\u305F\u306D\u3002\u3053\u3053\u3001\u3044\u3044\u6240\u3060\u306D"],home:{wake:["\u2026\u2026\u5922\u304B\u3002\u3042\u308C\u3001\u79C1\u3001\u3055\u307F\u3057\u3044\u306E\u304B","\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u305F\u3064\u524D\u306B\u8A00\u304A\u3046"],enter:"\u4F55\u306E\u5922\u3060\u3063\u3051\u3002\u2026\u2026\u3067\u3082\u3001\u8A00\u3044\u305F\u3044\u3053\u3068\u306F\u3001\u3042\u308B"},meet:[{who:"ren",text:"\u3048\u3001\u30CD\u30BB\u30DE\uFF1F\u3000\u65E9\u3063\u3002\u307E\u3060\u59CB\u767A\u306E\u524D\u3060\u3088"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u7D9A\u304D\u304C\u3042\u3063\u3066"}],words:{first:"\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u3002\u8A00\u3044\u76F4\u3057\u3066\u3044\u3044\uFF1F",tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u805E\u304F\u306E\u5FD8\u308C\u3066\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F\u3002\u307E\u305F\u805E\u304D\u305F\u3044","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"],last:"\u5F15\u3063\u8D8A\u3057\u305F\u3089\u3001\u3061\u3087\u3063\u3068\u3055\u307F\u3057\u3044"},reply:{few:[{who:"ren",text:"\u305D\u308C\u3001\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3044\u307E\u3001\u5C4A\u3044\u305F\u304B\u3089"},{who:"ren",text:"\u5B85\u914D\u4FBF\u307F\u305F\u3044\u306B\u8A00\u3046\u306D"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3088\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u5F85\u3063\u3066\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u5165\u3063\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u51FA\u3057\u3066\u3088\u3002\u5E73\u6C17\u306A\u306E\u304B\u3068\u601D\u3046\u3058\u3083\u3093"},{who:"nagi",text:"\u304A\u305D\u304F\u3066\u3082\u3044\u3044\uFF1F"},{who:"ren",text:"\u3044\u3044\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u307E\u3060\u3042\u308B\u3093\u3060\u3002\u5E30\u308A\u306B\u534A\u5206\u3053\u3057\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u3059\u3054\u304F\u3046\u308C\u3057\u3044\u9854\u3057\u3066\u308B"},{who:"ren",text:"\u3057\u3066\u306A\u3044\u3088\u3002\u2026\u2026\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u8D70\u3063\u3066\u304F\u308B\u30CD\u30BB\u30DE\u304C\u3001\u7A93\u304B\u3089\u898B\u3048\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u3082\u3063\u305F\u3044\u306A\u304F\u3066\u3001\u307E\u3060\u6301\u3063\u3066\u308B"},{who:"ren",text:"\u6821\u5EAD\u3067\u4E00\u4EBA\u3067\u6B4C\u3063\u3066\u305F\u3089\u3001\u732B\u304C\u5E30\u3063\u3066\u3044\u3063\u305F"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u5E30\u308A\u9053\u3001\u30CD\u30BB\u30DE\u306F\u72AC\u306E\u8A71\u3067\u7B11\u3063\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u305D\u306E\u65E5\u306E\u3046\u3061\u306B\u3002"};var ln={nagi:ig},Df=["nagi","ren","kaya"];function sg(n){let t=ln[n.who],e=s=>({who:n.who,text:s}),i=n.lit.tria.slice().sort();return[...t.meet,e(t.words.first),...i.map(s=>e(t.words.tria[s])),e(t.words.last),...t.reply[["few","few","many","all"][i.length]]]}var rg=n=>{let t=ln[n.who].late;return t[Math.min(n.night,t.length)-1]};var ah={run:13,bike:20,swim:13},og={run:7,bike:10,swim:7},ew={run:3.5,bike:6,swim:3.5},sr=(n,t)=>n.float?Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z):Math.hypot(n.x-t.x,n.z-t.z,Math.max(0,Math.abs(n.y-t.y)-2)),nw={nagi:(n,t,e)=>{let i=t.mode;return e<ah[i]?n.min=Math.min(n.min,e):n.min>=og[i]&&(n.min=1e9),n.min<og[i]&&e>n.min+ew[i]}};function iw(n,t){n.lights.forEach((e,i)=>{e.awake=t.includes(i),e.wake=e.awake?1:0,e.min=1e9,e.far=0,e.back=!1})}function ag(n,t,e,i){let s=n.w;if(e.lit[i])t.lit=e.lit[i];else{let r=s.meet||{x:146,z:206,yaw:Math.PI};s.lights=[],t.free=!0,s.gate={x:r.x,y:r.y==null?s.P.at(r.x,r.z):r.y,z:r.z,yaw:r.yaw,r:2.4,hide:!0}}iw(s,t.lit)}function cg(n,t,e,i){let s={wake:-1,recall:-1};return t.w.lights.forEach((r,o)=>{if(!r.awake&&(e.lit.includes(o)||nw[n](r,t.b,sr(r,t.b))))r.awake=!0,e.lit.includes(o)||(s.wake=o);else if(r.awake&&!r.back&&!e.lit.includes(o)){let a=sr(r,t.b);r.far=Math.max(r.far,a),a<r.far-2&&(r.back=!0,s.recall=o)}r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,i*2.2)}),s}var lg=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),Bf=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),sw={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function hg(n,t,e){let i=sw[n],s=t.bg.slice(),r=t.top.slice();return o=>{if(!i)return e;let a=Math.pow(o,1.7),l={};t.bg=Bf(s,lg(i.bg),a),t.top=Bf(r,lg(i.top),a);for(let c in i.light)l[c]=Bf(e[c],i.light[c],a);return l}}var Mn={nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE",rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",town:"\u753A\u306E\u4EBA"},ug={nagi:{worry:"\u6C17\u6301\u3061\u304C\u3001\u3044\u3064\u3082\u5C11\u3057\u304A\u304F\u308C\u3066\u5C4A\u304F",wish:"\u4E09\u65E5\u305F\u3064\u524D\u306B\u3001\u8A00\u3048\u308B\u3088\u3046\u306B\u306A\u308A\u305F\u3044",good:"\u6CF3\u3050\u306E\u304C\u5F97\u610F\u3002\u62BC\u3057\u305F\u7269\u304C\u3001\u3042\u3068\u304B\u3089\u52D5\u304F"},ren:{worry:"\u8A71\u306E\u9014\u4E2D\u3067\u3001\u3064\u3044\u5148\u306B\u5E30\u3063\u3066\u3057\u307E\u3046",wish:"\u30AA\u30C1\u306E\u3042\u3068\u3082\u3001\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u305F\u3044",good:"\u9060\u304F\u307E\u3067\u884C\u304F\u306E\u304C\u5F97\u610F\u3002\u6B62\u307E\u308B\u3068\u3001\u98A8\u3082\u6B62\u307E\u308B"},kaya:{worry:"\u8DB3\u304C\u901F\u304F\u3066\u3001\u3064\u3044\u5148\u306B\u884C\u3063\u3066\u3057\u307E\u3046",wish:"\u3060\u308C\u304B\u3068\u3001\u4E26\u3093\u3067\u6B69\u304D\u305F\u3044",good:"\u8D70\u308B\u306E\u304C\u5F97\u610F\u3002\u306F\u306A\u308C\u305F\u7269\u3092\u3001\u5149\u3067\u7D50\u3076"}},fg={nagi:{line:"B",job:"\u30E1\u30FC\u30B8",power:"echo"},ren:{line:"G",job:"\u30B9\u30AB\u30A6\u30C8",power:"hold"},kaya:{line:"R",job:"\u30CA\u30A4\u30C8",power:"tie"}},dg=["yuna","mata","kagami"];var io=(n,t,e)=>Math.max(t,Math.min(e,n)),Ni=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),rw=n=>Math.atan2(Math.sin(n),Math.cos(n));var pg={nagi:{gap:2.6,side:-.9,slow:1.5,ahead:0,like:{sea:1,bench:.6,view:.6,lamp:.5,sign:.15},stay:7,think:1.2},ren:{gap:1.2,side:1.6,slow:.2,ahead:4,go:.42,like:{sign:1,view:.7,lamp:.6,sea:.4,bench:.1},stay:3.2,think:.4},kaya:{gap:1.4,side:1.2,slow:.5,ahead:9,go:1,like:{view:.6,sea:.5,lamp:.5,bench:.3,sign:.3},stay:4.5,think:.7}},zf={nagi:{"look:sea":["\u2026\u2026\u6D77\u3001\u5149\u3063\u3066\u308B"],"look:bench":["\u3053\u3053\u3001\u5EA7\u308C\u305D\u3046"],"look:view":["\u9060\u304F\u307E\u3067\u898B\u3048\u308B"],"look:lamp":["\u2026\u2026\u3055\u3063\u304D\u3001\u4F55\u304B\u5149\u3063\u305F"],"look:sign":["\u4F55\u304B\u3001\u66F8\u3044\u3066\u3042\u308B"],back:["\u2026\u2026\u3042\u3001\u884C\u304D\u3059\u304E\u305F"],tired:["\u3061\u3087\u3063\u3068\u3001\u4F11\u307F\u305F\u3044"],ok:["\u2026\u2026\u306A\u3093\u304B\u3001\u3053\u3063\u3061\u304C\u6C17\u306B\u306A\u3063\u305F"],chase:["\u5F85\u3063\u3066"]},ren:{"look:sea":["\u6D77\u3060\uFF01"],"look:bench":["\u30D9\u30F3\u30C1\u3001\u767A\u898B"],"look:view":["\u3044\u3044\u773A\u3081\uFF01"],"look:lamp":["\u3042\u308C\u3001\u4F55\u3060\u308D"],"look:sign":["\u306A\u306B\u306A\u306B\u2026\u2026\uFF1F"],off:["\u3061\u3087\u3063\u3068\u3001\u3042\u3063\u3061\u898B\u3066\u304F\u308B\uFF01"],tired:["\u8DB3\u3001\u91CD\u3044\u304B\u3082"],ok:["\u3088\u3057\u3001\u3042\u3063\u3061\uFF01"],chase:["\u304A\u30FC\u3044\u3001\u7F6E\u3044\u3066\u304B\u306A\u3044\u3067"]},kaya:{"look:sea":["\u6D77\u3001\u898B\u3048\u308B\u306D"],"look:bench":["\u3053\u3053\u3067\u3001\u5EA7\u3063\u3066\u5F85\u3063\u3066\u308B\u306D"],"look:view":["\u304D\u308C\u3044\u3002\u3053\u3063\u3061\u6765\u3066"],"look:lamp":["\u3042\u305D\u3053\u3001\u5149\u3063\u3066\u308B"],"look:sign":["\u304A\u77E5\u3089\u305B\u3060"],front:["\u3042\u3001\u307E\u305F\u5148\u306B\u6765\u3061\u3083\u3063\u305F"],tired:["\u5C11\u3057\u3001\u4F11\u3082\u3046"],ok:["\u3042\u3063\u3061\u3001\u884C\u3063\u3066\u307F\u3088\u3046"],chase:["\u3044\u307E\u884C\u304F"]}};function mg(n,t={}){let e=pg[n]||pg.nagi,i={seed:(t.seed||1)>>>0,tire:0,seen:[],no:0,day:0,n:0};if(t.saved&&t.saved.v===1)for(let C of["tire","no"])Number.isFinite(t.saved[C])&&(i[C]=io(t.saved[C],0,C==="no"?3:1));let s=()=>{let C=i.seed=i.seed+1831565813>>>0;return C=Math.imul(C^C>>>15,C|1),C^=C+Math.imul(C^C>>>7,C|61),((C^C>>>14)>>>0)/4294967296},r={id:"with",t:0},o=1,a=0,l=0,c=1e9,h=0,f=0,u=null,m=null,x=-9,T=null,y=null,d=!1,p=0,S=-99,w=C=>{zf[n]&&zf[n][C]&&y==null&&(y=C)},b=C=>{r={t:0,...C},c=1e9,l=0};function v(C,P,B,F,A){let U=Ni(C,P),O=P;if(U>12&&F.path&&F.path.length){let q=null;for(let[H,G]of F.path){let I={x:H,z:G},M=Ni(C,I);if(M<3||M>16)continue;let E=M+Ni(I,P)*1.15;(!q||E<q.v)&&(q={a:I,v:E})}q&&Ni(q.a,P)<U-1&&(O=q.a)}U<c-.15?(c=U,l=0):l+=A.dt,l>1.2&&h<=0&&(h=.7,o=s()<.5?1:-1,l=0,c=U+1);let V=Math.atan2(O.x-C.x,O.z-C.z);h>0&&(h-=A.dt,V+=1.1*o,A.hold=h>.45);for(let q of F.near||[]){let H=rw(Math.atan2(q.x-C.x,q.z-C.z)-V);Ni(C,q)<1.3&&Math.abs(H)<.8&&(V-=Math.sign(H||1)*.9)}let X=io((U-.4)/2.2,0,1)*B;return A.x=Math.sin(V)*X,A.z=Math.cos(V)*X,U}function g(C){let P=C.me,B=C.lead,F=[{id:"with",v:.5}],A=!B||B.v<.6;i.tire>.7&&F.push({id:"rest",v:.6*i.tire}),A&&f>3&&F.push({id:"idle",v:.25});for(let q of C.things||[]){let H=Ni(P,q),G=`${q.kind}${Math.round(q.x/6)},${Math.round(q.z/6)}`;if(H>14||i.seen.includes(G)||(B?Ni(B,q):0)>13)continue;let M=(e.like[q.kind]||0)*(A?1.15:.7)*(1-H/22);M>.12&&F.push({id:"look",x:q,key:G,v:M})}B&&e.ahead&&B.v>.8&&F.push({id:"ahead",v:e.go});let U=Math.max(...F.map(q=>q.v)),O=F.filter(q=>q.v>U*.5),V=O.reduce((q,H)=>q+H.v**2,0),X=s()*V;for(let q of O)if((X-=q.v**2)<=0)return q;return O[O.length-1]}let R=(C,P,B)=>{let F=Math.sin(C.yaw),A=Math.cos(C.yaw);return{x:C.x-F*P+A*B,z:C.z-A*P-F*B}};function N(C,P){let B=P.me,F=P.lead,A={x:0,z:0,hold:!1,dash:!1,act:"stand",say:null,look:null,feel:{squint:0,knit:0,brow:0,sad:0,smile:0,shrug:0,tire:io((i.tire-.5)*2,0,1)},dt:C};a+=C,r.t+=C,f=F&&F.v>.6?0:f+C,i.tire=io(i.tire+(B.v>3?C/420:B.v>.5?C/2400:-C/150),0,1);let U=(V,X)=>{A.look=[V.x,(V.y==null?B.y:V.y)+(X??1.45),V.z]},O=F?Ni(B,F):0;if(u){u.t==null&&(u.t=a);let V=a-u.t,X=u.kind;if(X==="wait")A.act="wait",V>20&&(u=null);else{let q=X==="come"?F:u.at;if(!q)u=null;else{let H=v(B,q,1,P,A);A.act="go",U(q,1.2),(H<(X==="come"?1.9:1.1)||V>40)&&(u=null,w("ok"),b({id:"idle",until:2.5}))}}}else if(F&&(O>14||d&&O>5))!d&&O>24*.8&&w("chase"),d=!0,r={id:"with",t:0},v(B,F,1,P,A),A.dash=O>24,A.act="chase",U(F);else{d=!1;let V=r;if(V.id==="with"){if(F){let X=R(F,e.gap,e.side),q=Ni(B,X);if(q>1.1||F.v>.6?v(B,X,io(F.v/5.4+q*.12,.25,1),P,A):U(F),A.act="with",n==="ren"&&f>6&&O<3.6&&a-S>25){let H=s()*6.283;b({id:"off",at:{x:B.x+Math.sin(H)*5,z:B.z+Math.cos(H)*5}}),w("off"),S=a}else if(V.t>1.6+e.think){let H=g(P);H.id==="look"&&(i.seen.push(H.key),i.seen.length>24&&i.seen.shift()),b(H)}}else if(V.t>2+e.think){let X=g(P);X.id==="look"&&i.seen.push(X.key),b(X)}}else if(V.id==="look"){let X=V.x,q=Ni(B,X);if(V.t<e.slow&&F)v(B,R(F,e.gap,e.side),io(F.v/5.4+.2,0,1),P,A),A.act="with",n==="nagi"&&(V.pass=!0);else{V.on||(V.on=r.t,V.pass&&F&&F.v>.6?w("back"):w("look:"+X.kind)),U(X,X.kind==="sea"||X.kind==="view"?.4:.8);let H=X.kind==="sign"?1.4:X.kind==="bench"?.8:99;q>H&&V.t<9?(v(B,X,.45,P,A),A.act="go"):(A.act=X.kind==="bench"?"sit":"look",A.yaw=Math.atan2(X.x-B.x,X.z-B.z),A.feel.smile=.3),(V.t>V.on+e.stay+(H<99?4:0)||F&&O>14*.85)&&b({id:"with"})}}else if(V.id==="ahead")if(!F)b({id:"with"});else if(V.wait)A.act="wait",U(F),A.yaw=Math.atan2(F.x-B.x,F.z-B.z),A.feel.smile=O<5?.5:.15,(O<3.2||V.t>V.wait+8||F.v>.6&&(B.x-F.x)*Math.sin(F.yaw)+(B.z-F.z)*Math.cos(F.yaw)<0)&&b({id:"with"});else{F.v>.6&&(p=F.yaw);let X={x:F.x+Math.sin(p)*e.ahead+Math.cos(p)*1,z:F.z+Math.cos(p)*e.ahead-Math.sin(p)*1},q=v(B,X,1,P,A);A.act="ahead",A.dash=F.v>3,((B.x-F.x)*Math.sin(p)+(B.z-F.z)*Math.cos(p)>e.ahead*.8||q<1||V.t>10)&&(V.wait=V.t,s()<.35&&w("front"))}else if(V.id==="off"){let X=v(B,V.at,.45,P,A);A.act="go",(X<.8||V.t>5)&&b({id:"idle",until:5})}else V.id==="rest"?(V.on||(V.on=1,w("tired")),A.act="rest",A.feel.tire=Math.max(A.feel.tire,.5),(i.tire<.45||F&&O>14*.7)&&b({id:"with"})):(A.act="idle",F&&Math.sin(a*.7)>.2&&U(F),(V.t>(V.until||5)||F&&F.v>.6&&O>4)&&b({id:"with"}))}return A.say=y,y=null,delete A.dt,A}function _(C){if(a-x<.5)return{ok:!1,how:"soon"};x=a;let P=m&&m.kind===C.kind&&(C.kind!=="go"||Math.hypot(m.at.x-C.at.x,m.at.z-C.at.z)<6);return!C.must&&C.kind!=="wait"&&!P&&i.no<3&&i.tire>.85?(i.no++,m=C,u=null,b({id:"rest"}),{ok:!1,how:"other",act:"rest"}):(m=null,u={...C},c=1e9,l=0,{ok:!0,how:C.kind})}return{id:n,step:N,ask:_,stop:()=>{u=null},dawn:()=>{i.no=0,i.tire=0},save:()=>({v:1,tire:+i.tire.toFixed(3),no:i.no}),line:C=>{let P=zf[n][C];return P?P[Math.floor(s()*P.length)]:""},get act(){return u?u.kind:r.id}}}var so={STEP:1.5,KEEP:90,FAR:45,LAG:7,BACK:[12,34]},ch=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),gg=n=>Math.atan2(Math.sin(n),Math.cos(n));function xg(n,t,e){n.id=t[0],n.trail=[],n.minds=Object.fromEntries(t.map((o,a)=>[o,mg(o,{seed:(e||1)*97+a*13})]));let i=n.w.start,s={x:Math.cos(i.yaw),z:-Math.sin(i.yaw)},r={x:Math.sin(i.yaw),z:Math.cos(i.yaw)};n.crew=t.slice(1).map((o,a)=>{let l=a?-1:1,c={x:i.x+s.x*1.7*l+r.x*.7,z:i.z+s.z*1.7*l+r.z*.7};c.y=n.b.mode==="swim"?i.y:n.w.P.floor(c.x,c.z,i.y+1);let h={...n.b,...c,safe:[c.x,c.y,c.z]};return{id:o,w:n.w,ev:[],t:0,b:h,man:{acc:1,top:1,jump:1},space:n.space.join(h),out:null,lag:0,was:1e9}})}function vg(n,t){let e=n.crew.find(i=>i.id===t);if(!e||n.ride)return!1;for(let i of["id","b","man","space"])[n[i],e[i]]=[e[i],n[i]];return n.space.lead(),e.out=null,e.lag=0,e.was=1e9,n.minds[n.id].stop(),n.trail=[],!0}var yg=(n,t)=>n.crew.map(e=>({id:e.id,...n.minds[e.id].ask({...t})}));function ow(n,t){let e=n.w,i=e.lights.filter(s=>s.awake!==!1&&ch(s,t)<14).map(s=>({kind:"lamp",x:s.x,y:s.y+1,z:s.z}));if(e.water==null||t.mode==="swim")return i;for(let s=0;s<12;s++){let r=s/12*6.283,o=t.x+Math.sin(r)*12,a=t.z+Math.cos(r)*12;if(e.P.at(o,a)<e.water-.3){i.push({kind:"sea",x:o,y:e.water,z:a});break}}return i}function Mg(n,t,e){let i=n.b,s=n.trail,r=n.w.P;!n.ride&&!i.air&&(!s.length||ch(s[s.length-1],i)>so.STEP)&&(s.push({x:i.x,y:i.y,z:i.z}),s.length>so.KEEP&&s.shift());let o=[n,...n.crew];for(let a of n.crew){let l=a.b,c=ch(l,i);(a.look=(a.look||0)-t)<=0&&(a.look=1,a.things=ow(n,l));let h=a.out=n.minds[a.id].step(t,{me:l,lead:i,near:o.filter(d=>d!==a).map(d=>({id:d.id,x:d.b.x,y:d.b.y,z:d.b.z})),things:a.things,path:s.map(d=>[d.x,d.z])});if(c<a.was-.5||c<16?(a.was=c,a.lag=0):a.lag+=t,(c>so.FAR||a.lag>so.LAG)&&!n.ride){let d=s.filter(p=>{let S=ch(p,i);return S>so.BACK[0]&&S<so.BACK[1]&&(e==null||Math.abs(gg(Math.atan2(p.x-i.x,p.z-i.z)-e))>1.3)}).pop();d&&(l.x=d.x,l.z=d.z,l.y=d.y+.05,l.vx=l.vy=l.vz=l.v=0,l.yaw=Math.atan2(i.x-d.x,i.z-d.z),l.safe=[l.x,l.y,l.z],l.next=null,a.space.move(l,!0),a.lag=0,a.was=1e9,a.warps=(a.warps||0)+1)}let{x:f,z:u,hold:m}=h,x=Math.hypot(f,u),T=l.mode==="swim"?Math.max(-1,Math.min(1,(i.y-l.y)*.4)):0;if(x<.05)h.yaw!=null&&(l.yaw+=gg(h.yaw-l.yaw)*Math.min(1,t*5));else if(l.mode!=="swim"&&!l.air&&!m){let d=p=>{let S=l.x+f/x*p,w=l.z+u/x*p;return r.floor(S,w,l.y+.4)};n.w.water!=null&&d(1.6)<n.w.water+.1?f=u=0:l.v<.6&&a.slow>.5&&(m=!0)}a.slow=x>.3&&l.v<.6?(a.slow||0)+t:0;let y=a.man.top;(h.dash||h.act==="chase")&&(a.man.top=y*1.22),a.t=n.t,Jm(a,{x:f,y:T,z:u,hold:m},t),a.man.top=y,a.go={x:f,z:u},a.ev.length=0}}var Nf=127.27272727272727,wg="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",pE=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([n,t])=>({name:n,bar:t,at:t*4*60/132})),_g=.1;function bg(n,t,e={}){let i=(e.dir||"")+(e.file||"main.mp3"),s=n.createGain();s.gain.value=.5,s.connect(t||n.destination);let r=null,o=null,a=0,l=null,c=0,h=()=>r||(r=fetch(i).then(u=>{if(!u.ok)throw new Error(i+" "+u.status);return u.arrayBuffer()}).then(u=>new Promise((m,x)=>n.decodeAudioData(u,m,x))).then(u=>{let m=u.getChannelData(0),x=0,T=0;for(let y=0;y<u.sampleRate*.25;y++){let d=Math.abs(m[y]);d>T&&(T=d,x=y)}a=x/u.sampleRate+.45-5e-4,o=u}).catch(u=>{throw r=null,u})),f=(u,m)=>{let x=n.currentTime;u.g.gain.cancelScheduledValues(x),u.g.gain.setTargetAtTime(0,x,m/3),u.s.stop(x+m*2)};return{load:h,async play(u=0,m=.05){let x=++c;if(await h(),x!==c)return;l&&f(l,.15);let T=n.createBufferSource(),y=n.createGain(),d=n.currentTime+.02;u=Math.max(0,u)%Nf,T.buffer=o,T.loop=!0,T.loopStart=a+_g,T.loopEnd=a+_g+Nf,T.connect(y),y.connect(s),y.gain.setValueAtTime(0,d),y.gain.linearRampToValueAtTime(1,d+m),T.start(d,a+u),l={s:T,g:y,t:d,at:u}},stop(u=.8){c++,l&&(f(l,u),l=null)},volume(u,m=.3){s.gain.setTargetAtTime(u,n.currentTime,m/3)},get now(){return l?(l.at+Math.max(0,n.currentTime-l.t))%Nf:null}}}var aw={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Ff={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Ag(){let n=null,t,e,i,s=null,r=!0,o="",a=null,l=!1,c=()=>{if(r)try{if(!n){n=new(window.AudioContext||window.webkitAudioContext),t=n.createGain(),t.gain.value=.7;let y=n.createDynamicsCompressor();t.connect(y),y.connect(n.destination),e=n.createGain(),e.connect(t),i=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let d=i.getChannelData(0),p=0;for(let S=0;S<d.length;S++)p=p*.6+(Math.random()*2-1)*.4,d[S]=p}n.resume()}catch{n=null}},h=()=>{a||(a=bg(n,e,{dir:"music/"})),l=!0,a.play(0,1.2).then(()=>{l?s&&s.ch.gain.setTargetAtTime(0,n.currentTime,.6):a.stop(.1)}).catch(()=>{})},f=()=>{if(l=!1,a&&a.stop(),s){let y=s;s=null,y.g.gain.setTargetAtTime(0,n.currentTime,.5),setTimeout(()=>y.all.forEach(d=>{try{d.stop()}catch{}}),2500)}},u=y=>{if(o=y,!n||!r)return;f();let d=n.createGain(),p=n.currentTime,S=[];d.gain.value=0,d.gain.setTargetAtTime(1,p,1.6),d.connect(t);let w=n.createBiquadFilter();w.type="lowpass",w.frequency.value=y==="athlon"?520:1300;let b=n.createGain();w.connect(b),b.connect(d),aw[y].forEach((N,_)=>{for(let C of[-3,4]){let P=n.createOscillator(),B=n.createGain(),F=n.createOscillator(),A=n.createGain();P.type=_?"triangle":"sine",P.frequency.value=N/(_?1:2),P.detune.value=C,B.gain.value=.017,F.frequency.value=.05+_*.023+(C>0?.011:0),A.gain.value=.013,F.connect(A),A.connect(B.gain),P.connect(B),B.connect(w),P.start(),F.start(),S.push(P,F)}});let v=n.createBufferSource(),g=n.createBiquadFilter(),R=n.createGain();v.buffer=i,v.loop=!0,g.type="lowpass",g.frequency.value=Ff[y][0],R.gain.value=Ff[y][1],v.connect(g),g.connect(R),R.connect(d),v.start(),S.push(v),s={g:d,all:S,n:R,f:g,k:y,ch:b},h()},m=(y,d,p,S,w)=>{let b=n.currentTime+d,v=n.createOscillator(),g=n.createGain();v.type=w||"sine",v.frequency.value=y,g.gain.setValueAtTime(0,b),g.gain.linearRampToValueAtTime(S,b+.012),g.gain.exponentialRampToValueAtTime(1e-4,b+p),v.connect(g),g.connect(t),v.start(b),v.stop(b+p+.05)},x=(y,d,p,S)=>{let w=n.currentTime,b=n.createBufferSource(),v=n.createBiquadFilter(),g=n.createGain();b.buffer=i,b.playbackRate.value=.8+Math.random()*.4,v.type="bandpass",v.frequency.value=y,v.Q.value=S||.8,g.gain.setValueAtTime(p,w),g.gain.exponentialRampToValueAtTime(1e-4,w+d),b.connect(v),v.connect(g),g.connect(t),b.start(w,Math.random()),b.stop(w+d)},T=()=>n&&r&&n.state==="running";return{start:c,world:u,stop:f,get ac(){return n},get out(){return t},duck(y){n&&e.gain.setTargetAtTime(y?.5:1,n.currentTime,y?.12:.5)},get tune(){return a&&a.now},get on(){return r},set(y){r=y,y?(c(),o&&u(o)):n&&(f(),n.suspend())},hide(y){n&&(y?n.suspend():r&&n.resume())},speed(y){T()&&s&&s.n.gain.setTargetAtTime(Ff[s.k][1]*(1+y*.32),n.currentTime,.2)},step(y){T()&&x(170+Math.random()*60,.09,.1+y*.025,1.1)},jump(){T()&&x(520,.22,.1)},land(y){T()&&x(110,.2,Math.min(.5,.12+y*.04),.9)},bump(y){T()&&x(260+Math.random()*200,.12,Math.min(.4,.1+y*.04),2)},swish(){T()&&x(380,.7,.22,.5)},ring(){T()&&(x(1400,.7,.2,.6),m(587,0,.6,.06),m(880,.07,.7,.06))},lamp(y){if(!T())return;let d=[523.3,659.3,784,1046.5,1318.5];for(let p=0;p<=y+1;p++)m(d[p],p*.11,1.5,.12),m(d[p]*2,p*.11,.7,.03)},gate(){T()&&[261.6,392,523.3,659.3,784,1046.5].forEach((y,d)=>m(y,d*.09,2.2,.08,"triangle"))}}}var Sg={run:1,bike:.9};function Tg(n,t,e){let i={dir:"voice/",ver:1,duck:null,...e||{}},s=n.createGain(),r=n.createGain();s.connect(t||n.destination),r.connect(s);let o=new Map,a=null,l=null,c=!0,h=null,f=0,u=0,m=0,x=!0,T=0,y=(v,g)=>fetch(`${i.dir}${v}?v=${i.ver}`).then(R=>{if(!R.ok)throw new Error(`voice ${R.status} ${v}`);return R[g]()}),d=()=>a||(a=y("lines.json","json").then(v=>l=v).catch(v=>{throw a=null,v})),p=v=>(o.has(v)||o.set(v,y(v,"arrayBuffer").then(g=>new Promise((R,N)=>{n.decodeAudioData(g,R,N)})).then(g=>(o.get(v).now=g,g)).catch(g=>{throw o.delete(v),g})),o.get(v)),S=(v,g)=>l&&l[v]&&l[v].say&&l[v].say[g]||null,w=v=>{if(!h)return;let g=h,R=n.currentTime;h=null,g.g.gain.cancelScheduledValues(R),g.g.gain.setTargetAtTime(0,R,v||.03);try{g.s.stop(R+.2)}catch{}i.duck&&i.duck(!1)},b=(v,g,R,N)=>{let _=n.createBufferSource(),C=n.createGain();_.buffer=v,_.playbackRate.value=N,C.gain.value=R,_.connect(C),C.connect(r),_.start(n.currentTime,g[0],g[1]),_.onended=()=>C.disconnect()};return{lines:d,get on(){return c},get talking(){return!!h},has:(v,g)=>!!S(v,g),set(v){c=!!v,c||(f++,w())},ahead(v,g){return c?d().then(()=>Promise.all([l[v]&&l[v].air?p(l[v].air.file):0,...(g||[]).map(R=>S(v,R)).filter(Boolean).map(R=>p(R[0]))])).then(()=>{},()=>{}):Promise.resolve()},say(v,g){let R=++f;if(w(),!c)return 0;if(!l)return d().then(()=>{R===f&&this.say(v,g)},()=>{}),0;let N=S(v,g);if(!N)return 0;let _=P=>{if(R!==f||!c)return;let B=n.createBufferSource(),F=n.createGain(),A={s:B,g:F};B.buffer=P,B.connect(F),F.connect(s),B.start(),h=A,i.duck&&i.duck(!0),B.onended=()=>{F.disconnect(),h===A&&(h=null,i.duck&&i.duck(!1))}},C=p(N[0]);return C.now?_(C.now):C.then(_,()=>{}),N[1]},hush(){f++,w()},move(v,g,R){let N=(Sg[g.mode]||0)*Math.min(1,Math.abs(g.v||0)/(g.mode==="bike"?11:6));if(u+=(N-u)*Math.min(1,R/(N>u?14:9)),(m-=R)>0)return;let _=l&&l[v]&&l[v].air,C=_&&o.get(_.file);if(!c||!Sg[g.mode]||h||u<.18||!C||!C.now){m=.3,x=!0;return}let P=x?_.in:_.ex,B=_.pace*(1.75-.75*u)*(.95+Math.random()*.1);T=(T+1+(Math.random()<.4?1:0))%P.length,b(C.now,P[T],.12+.5*u*u,.95+.1*u),m=B*(x?.44:.56),x=!x}}}var hw="vendor/rapier.js",Gf=null,bt=n=>document.getElementById(n),Dg="triathlon-worlds-v1",Uf=n=>`rgb(${n.map(t=>Math.round(t*255)).join(" ")})`,uw=n=>Math.atan2(Math.sin(n),Math.cos(n)),Zf={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B"],tria:["\u30C8\u30E9\u30A4\u30A2","\u3082\u30461\u3064\u306E\u753A\u3092\u6B69\u304F"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050"]},Bg={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},rr=new URLSearchParams(location.search),Xe=Ep(),Ce=Ag(),Zt={tab:"night",world:"real",team:["nagi"],free:["nagi"],sound:!0,voice:!0,nights:{}};try{Object.assign(Zt,JSON.parse(localStorage.getItem(Dg))||{})}catch{}var fw=rr.has("dev")||rr.get("world")==="athlon";fw||delete Zf.athlon;rr.get("world")&&(Zt.world=rr.get("world"),Zt.tab="free");Zt.tab!=="free"&&(Zt.tab="night");(!Zt.nights||typeof Zt.nights!="object")&&(Zt.nights={});Zf[Zt.world]||(Zt.world="real");var zg=Object.keys(Mn).filter(n=>n!=="town"),fh=3;for(let n of["team","free"]){let t=Array.isArray(Zt[n])?[...new Set(Zt[n].filter(e=>(n==="team"?Df:zg).includes(e)))].slice(0,fh):[];Zt[n]=t.length?t:["nagi"]}ln[Zt.team[0]]||(Zt.team=["nagi"]);var Ds=()=>{try{localStorage.setItem(Dg,JSON.stringify(Zt))}catch{}},hn=null,Ng=null,Bt=null,un=null,da=null,Me="load",Is=0,Vf=0,Ls=0,Eg={},At=null,Fg=null,pa=null,Xf="",Wf=0,Of=0,sn=null,xa=[],ma=(n,t)=>{bt("say").textContent=n,bt("say").style.opacity=1,Ls=Math.max(t||3,(At&&Sn?Sn.say(At.who,n):0)+.6)},ii=(n,t)=>{xa=[],ma(n,t)},si=(n,t)=>{Ls>0?xa.push([n,t]):ma(n,t)},Sn=null,Ug=n=>typeof n=="string"?[n]:n&&typeof n=="object"?Object.values(n).flatMap(Ug):[],dw={real:["start","real"],tria:["tria","hint","home"],home:["home","meet","words","reply"]};function Og(){Ce.ac&&(Sn||(Sn=Tg(Ce.ac,Ce.out,{dir:"voice/",duck:n=>Ce.duck(n)})),Sn.set(Zt.sound&&Zt.voice),At&&Sn.ahead(At.who,dw[At.at].flatMap(n=>Ug(ln[At.who][n]))))}var dh=()=>{Sn&&Sn.hush()},Rg=(n,t)=>{for(let e of bt(n).children)e.setAttribute("aria-pressed",e.dataset.v===t)},$f={night:"\u7720\u308B\u3068\u3001\u3082\u30461\u3064\u306E\u753A\u306B\u3044\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function Fi(){Rg("worlds",Zt.world),Rg("tabs",Zt.tab),bt("snd").textContent=Zt.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",bt("vo").textContent=Zt.voice?"\u58F0\u3042\u308A":"\u58F0\u306A\u3057",bt("vo").setAttribute("aria-pressed",Zt.voice),bt("limit").hidden=bt("again").hidden=!At,bt("pfree").hidden=!!At;let n=Bs();bt("team").innerHTML=`<span><b>${n.map(t=>Mn[t]).join("\u3001")}</b>${n.length<2?"1\u4EBA\u3067\u884C\u304F":At?`\u4E3B\u5F79\u306F${Mn[n[0]]}`:"\u3044\u3063\u3057\u3087\u306B\u6B69\u304F"}</span><i>\u30AD\u30E3\u30E9\u3092\u9078\u3076</i>`,bt("back").textContent=At?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",Me!=="load"&&(bt("go").textContent=kg()),At&&(bt("limit").textContent=At.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",bt("limit").setAttribute("aria-pressed",!At.limit),bt("again").hidden=!ir(At)&&At.night===1,bt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var kg=()=>At?At.end?"\u6B21\u306E\u591C\u3078":ir(At)||At.night>1||At.t>5?`${At.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function pw(n){let t=document.documentElement;t.style.setProperty("--bg",Uf(n.bg)),t.style.setProperty("--ink",n.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Uf(n.lamp)),t.style.setProperty("--glass",n.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",n.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Uf(n.bg)}var Bs=()=>Zt.tab==="night"?Zt.team:Zt.free,ga=n=>Eg[n]||(Eg[n]=Ng.make(n)),oo=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z);function os(){Bt&&Bt.space.free();let n=At?At.at:Zt.world;un=km(n),Bt=Qm(n,Gf),sn=null,hh=0;let t=At&&n!=="tria"?[At.who]:Bs(),e=t.find(i=>(fg[i]||{}).power==="echo");xg(Bt,t,Date.now()%9973),Bt.star=At?At.who:null,n==="tria"&&e&&(Bt.echo=fp(e)),At&&(ag(Bt,un,At,n),pa=null,Xf=""),Hg(),hn.world(Bt),pw(Bt.w.pal),At&&(Fg=hg(n,Bt.w.pal,hn.base(Bt.w)),Wf=0,n==="home"&&t0(Bt.w.gate,Bt.w.gate.yaw)),Xe.reset(Bt.b),bt("dots").innerHTML=Bt.w.lights.map(()=>"<i></i>").join(""),Vg()}function t0(n,t,e){sn={id:e||ln[At.who].partner,h:ga(e||ln[At.who].partner),s:{mode:"run",x:n.x,y:n.y,z:n.z,yaw:t,v:0}},hn.meet(sn.h)}var e0=()=>{sn=null,Xe.mid=null,hn.meet(null)};function Hg(){da=ga(Bt.id),bf(Bt,da.body);for(let n of Bt.crew)n.h=ga(n.id),bf(n,n.h.body);hn.setHero(da,Bt.crew.map(n=>n.h))}var hh=0;function Gg(){if(bt("crew").hidden=Me!=="play"||Bt.crew.length<1,!Bt.crew.length)return;let n=Bs();bt("crew").innerHTML=n.map((t,e)=>`<button data-v="${t}" aria-pressed="${t===Bt.id}" aria-label="${Mn[t]}\u3092\u52D5\u304B\u3059\uFF08${e+1}\uFF09">${Mn[t]}</button>`).join("")}function n0(n){if(!(Me!=="play"||n===Bt.id)){if(Bt.ride){ii("\u304A\u308A\u308B\u3068\u3001\u307B\u304B\u306E\u4EBA\u306B\u66FF\u308F\u308C\u308B",3);return}vg(Bt,n)&&(Hg(),Xe.reset(Bt.b),Gg(),Ce.ring(),ii(`${Mn[n]}\u3092\u52D5\u304B\u3059`,2))}}function i0(){Me!=="play"||!Bt.crew.length||(yg(Bt,{kind:"come"}),ii("\u307F\u3093\u306A\u3067\u6765\u3066",1.5))}var Vg=()=>{[...bt("dots").children].forEach((n,t)=>{n.className=(At?un.lit.includes(t):t<un.lit.length)?"on":""}),bt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${un.lit.length} / ${Bt.w.lights.length}`)},as=()=>{At&&(Zt.nights[At.who]=At),Ds()};function s0(n){Zt.tab=n,At=n==="night"?ng(Zt.nights[Zt.team[0]],Zt.team[0]):null}var Yf=[],qf=null,uh=0,Xg=0;function ao(n,t,e){Me="talk",or.calm(),Yf=n,uh=-1,qf=t,ao.each=e;for(let i of["bar","chips","act","crew"])bt(i).hidden=!0;bt("ride").hidden=!0,bt("say").style.opacity=0,xa=[],Ls=0,bt("talk").hidden=!1,Wg()}function Wg(){if(++uh>=Yf.length){bt("talk").hidden=!0,dh();let t=qf;qf=null,t();return}let n=Yf[uh];bt("talk").children[0].textContent=Mn[n.who],bt("talk").children[1].textContent=n.text,dh(),Sn&&Sn.say(n.who,n.text),Xg=performance.now(),ao.each&&ao.each(uh,n),bt("talk").focus({preventScroll:!0})}bt("talk").addEventListener("click",()=>{performance.now()-Xg>200&&Wg()});function mw(n){Me="cut",or.calm(),dh(),bt("fade").className="on",setTimeout(()=>{n(),bt("fade").className=""},480)}function r0(n,t,e){Me="card",or.calm();let i=bt("card").firstElementChild;i.innerHTML=`<h2 id="ct">${n}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...i.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{bt("card").hidden=!0,e[r][2]()})),bt("card").hidden=!1,i.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var ph=n=>{Lf(At,n),as(),mw(()=>{os(),co()})},Cg={tria:"\u5922\u306E\u753A",home:"\u671D\u306E\u99C5"};function o0(){r0("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",co],...Object.keys(Cg).filter(n=>n!==At.at&&At.at!=="home").map(n=>{let t=At.open.includes(n);return[Cg[n],t?`\u76EE\u3092\u3055\u307E\u3057\u3066\u3001${Mn[ln[At.who].partner]}\u306B\u4F1A\u3046`:"\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",()=>ph(n),t]}),[Zt.voice?"\u58F0\u3092\u6D88\u3059":"\u58F0\u3092\u51FA\u3059","",()=>{bt("vo").click(),o0()}],["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>cs()]])}function gw(){if(At.end&&oh(At),as(),At.at!=="real"){os(),co(),At.at==="tria"&&At.night>1&&ii(`${At.night}\u3064\u3081\u306E\u591C`,3),si(Bg[Bt.b.mode][a0()],6);return}let n=ln[At.who],t=Bt.b,e=Bt.w.gate,i=n.start.map(r=>r.who).lastIndexOf(n.partner);t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw-1.9,Bt.space.move(t,!0),qg();let s={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};s.y=Bt.w.P.floor(s.x,s.z,t.y+1),Yg(s,t.yaw+Math.PI),ao([...n.start,{who:At.who,text:n.real.gate}],()=>{Lf(At,"tria"),as(),os(),co(),bt("fade").className=""},r=>{r===i+2&&(Me="dark",bt("fade").className="on",setTimeout(e0,480))})}function Yg(n,t){t0(n,t);let e=Bt.b;e.yaw=oo(e,n),Xe.reset(e),Xe.yaw=e.yaw+1.25,Xe.pitch=.04,Xe.mid={x:(e.x+n.x)/2,y:n.y,z:(e.z+n.z)/2},bt("top").hidden=!0,document.body.className="play"}var qg=()=>{Zt.sound&&(Ce.start(),Ce.world(Bt.w.sound)),Og()};function xw(){let n=ln[At.who],t=Bt.w.gate;Yg(t,oo(t,Bt.b)),ao(sg(At),()=>{tg(At),as();let e=ir(At),i=e>=3;r0("\u671D\u306B\u306A\u3063\u305F",`<p>${n.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e}\u3064</p>`,[i?["\u984C\u306E\u753B\u9762\u3078","",()=>cs()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{oh(At),ph("tria")}],...i?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>cs()]]])})}function vw(){let n=rg(At),t=ir(At);oh(At),as(),mh(!1),r0("\u671D\u306B\u306A\u3063\u305F",`<p>\u5BDD\u574A\u3057\u305F\u3002\u59CB\u767A\u306F\u3001\u3082\u3046\u51FA\u305F\u3042\u3068\u3002</p><p class="mail"><b>${Mn[n.who]}\u304B\u3089</b>${n.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002`:"\u307E\u305F\u3001\u5922\u306E\u7D9A\u304D\u3078\u3002"}</p>`,[[`${At.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>ph("tria")],["\u984C\u306E\u753B\u9762\u3078","",()=>cs()]])}var or=Cp({canvas:bt("cv"),stick:bt("stick"),button:bt("act"),on:()=>Me==="play",look:(n,t)=>Xe.look(n,t)}),a0=()=>matchMedia("(pointer:coarse)").matches?1:0,mh=n=>{for(let t of["bar","chips","act"])bt(t).hidden=!n;bt("ride").hidden=!0,n?Gg():bt("crew").hidden=!0};function co(){qg();let n=Me==="card";if(Me="play",document.body.className="play",bt("top").hidden=!0,mh(!0),bt("act").textContent=Qg(),document.activeElement.blur(),!n&&(Xe.reset(Bt.b),ii(At&&At.at==="home"?`\u99C5\u3067\u3001${Mn[ln[At.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:Bg[Bt.b.mode][a0()],7),At&&At.at!=="real"&&!un.lit.length)){let t=ln[At.who][At.at];if(At.at==="home")for(let e of t.wake)si(e,4);si(t.enter,5),Bt.echo&&!At.seen&&(At.seen=!0,si("\u7269\u306B\u8FD1\u3065\u304F\u3068\u62BC\u305B\u308B\u3002\u62BC\u3057\u305F\u529B\u306F\u3001\u5C11\u3057\u304A\u304F\u308C\u3066\u3001\u3082\u3046\u4E00\u5EA6\u3068\u3069\u304F",6))}}function cs(n){Me="top",or.calm(),dh(),e0(),document.body.className="",bt("top").hidden=!1,mh(!1),bt("say").style.opacity=0,xa=[],bt("lead").textContent=n||$f[Zt.tab],Ce.stop&&Ce.on&&yw(),os(),Fi(),bt("go").focus({preventScroll:!0})}var yw=()=>{try{Ce.stop()}catch{}},Qg=()=>Bt.ride?Bt.ride.K.act:Bt.b.mode==="swim"?"\u5F37\u304F\u304B\u304F":"\u3068\u3076",jg=()=>{Me==="play"&&_p(Bt)},Pg=null;bt("ride").addEventListener("click",()=>{jg(),bt("ride").blur()});addEventListener("keydown",n=>{n.code==="KeyF"&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&jg()});function Mw(){let n=qu(Bt),t=Bt.ride,e=t?t.off?"\u6B62\u307E\u308B\u2026":"\u304A\u308A\u308B":n?"\u306E\u308B":"",i=Qg();bt("ride").hidden=!e,e&&bt("ride").firstChild.data!==e&&(bt("ride").firstChild.data=e),bt("act").textContent!==i&&(bt("act").textContent=i),n&&n!==Pg&&Ls<=0&&ma(`${n.K.name}\u304C\u3042\u308B\u3002${a0()?"\u300C\u306E\u308B\u300D":"F "}\u3067\u4E57\u308B`,3),Pg=n}var Ig={ride:n=>{Ce.jump(),si(n.ride==="scooter"?"\u5F15\u3044\u305F\u65B9\u3078\u9032\u3080\u3002\u968E\u6BB5\u306F\u306E\u307C\u308C\u306A\u3044":"\u5F15\u3044\u305F\u65B9\u3078\u9032\u3080\u3002\u6D6E\u304D\u821F\u306F\u3001\u6C34\u306E\u4E0A\u3082\u6E21\u308C\u308B",4)},noexit:()=>ii("\u3053\u3053\u3067\u306F\u3001\u304A\u308A\u308B\u6240\u304C\u306A\u3044",3),walk:()=>si("\u706F\u306F\u3001\u304A\u308A\u3066\u81EA\u5206\u306E\u8DB3\u3067\u3068\u3082\u3059",4),notme:()=>si(`\u3053\u306E\u706F\u306F\u3001${Mn[Bt.star]}\u304C\u3068\u3082\u3059`,3),light:n=>{if(Vg(),Ce.lamp(un.lit.length),!At){ii(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${Bt.w.lights.length-un.lit.length}\u3064`);return}si(ln[At.who].tria.lit[n],4),pa={n,open:If(At)},as()},open:()=>{At||ii("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>ii("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{Ce.swish(),ii("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},push:n=>{Ce.bump(n.no?9:4),n.no&&Xf!=="heavy"&&(Xf="heavy",si("\u91CD\u3044\u3002\u304A\u304F\u308C\u3066\u5C4A\u304F\u529B\u3068\u3001\u3044\u3063\u3057\u3087\u306B\u62BC\u305B\u308C\u3070",4))},echo:n=>n.both?Ce.gate():Ce.ring(),jump:()=>Ce.jump(),land:n=>Ce.land(n),bump:n=>Ce.bump(n),swish:()=>Ce.swish(),ring:()=>Ce.ring(),gate:()=>{if(Ce.gate(),At){if(At.at==="home")xw();else{let n=Zm(At.at);ph(n)}return}Me="end",setTimeout(()=>cs("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Mi="nagi",c0=.35;function l0(){Me="pick",or.calm(),bt("top").hidden=!0,bt("pick").hidden=!1,Mi=Bs()[0],Jg(Mi),bt("pgo").focus({preventScroll:!0})}function Jg(n){Mi=n,c0=.35,hn.pick(ga(n)),Qf()}var _w=()=>Zt.tab==="night"?Df:zg;function Qf(n){let t=Bs(),e=Zt.tab==="night",i=ug[Mi],s=t.indexOf(Mi),r=e&&s===0,o=(c,h)=>`<dt>${c}</dt><dd>${h}</dd>`;bt("pinfo").innerHTML=`<h3>${Mn[Mi]}<small>${r?"\u3053\u306E\u591C\u306E\u4E3B\u5F79":e&&!ln[Mi]?"\u3053\u306E\u4EBA\u304C\u4E3B\u5F79\u306E\u591C\u306F\u3001\u6E96\u5099\u4E2D":s>=0?"\u3044\u3063\u3057\u3087\u306B\u884C\u304F":""}</small></h3><dl>${i?o("\u60A9\u307F",i.worry)+o("\u9858\u3044",i.wish)+o("\u5F97\u610F",i.good):o("\u60A9\u307F\u3068\u9858\u3044","\u6E96\u5099\u4E2D")}</dl>`;let a=s>=0&&(t.length===1||r&&!t.slice(1).some(c=>ln[c]));bt("padd").textContent=s<0?"\u3044\u3063\u3057\u3087\u306B\u884C\u304F":a?e?"\u4E3B\u5F79\uFF08\u307B\u304B\u306E\u4EBA\u306E\u591C\u306F\u3001\u6E96\u5099\u4E2D\uFF09":"\u3053\u306E\u4EBA\u304C\u884C\u304F":"\u306F\u305A\u3059",bt("padd").disabled=a,bt("pgrid").className=e?"":"many";let l=bt("pgrid").scrollLeft;bt("pgrid").style.gridTemplateColumns=`repeat(${e?3:4},minmax(0,1fr))`,bt("pgrid").innerHTML=_w().map(c=>{let h=t.indexOf(c);return`<button data-v="${c}" aria-pressed="${h>=0}" ${c===Mi?'aria-current="true"':""}>${Mn[c]}<small>${h<0?"\u2015":e&&!h?"\u4E3B\u5F79":"\u3044\u3063\u3057\u3087\u306B"}</small></button>`}).join(""),bt("pgrid").scrollLeft=l,bt("pmsg").textContent=n||`${fh}\u4EBA\u307E\u3067\u9078\u3079\u308B\u3002\u3044\u307E${t.length}\u4EBA`,bt("pgo").textContent=`${t.length>1?t.length+"\u4EBA":Mn[t[0]]}\u3067${At?kg()==="\u591C\u3092\u306F\u3058\u3081\u308B"?"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3064\u3065\u3051\u308B":"\u6B69\u304F"}`}function ww(){let n=Bs(),t=n.indexOf(Mi);if(t>=0)n.splice(t,1);else if(n.length>=fh){Qf(`${fh}\u4EBA\u307E\u3067\u3067\u3059\u3002\u3060\u308C\u304B\u3092\u306F\u305A\u3059\u3068\u3001\u5165\u308C\u3089\u308C\u307E\u3059`);return}else n.push(Mi);if(Zt.tab==="night"){let e=n.findIndex(i=>ln[i]);e>0&&n.unshift(...n.splice(e,1))}Ds(),Qf()}function Kg(n){Zt.picked=!0,Ds(),hn.pick(null),bt("pick").hidden=!0,s0(Zt.tab),n?(os(),Zg()):cs()}var Zg=()=>{At?gw():co()};bt("pgrid").addEventListener("click",n=>{let t=n.target.closest("button");t&&Jg(t.dataset.v)});bt("padd").addEventListener("click",ww);bt("pgo").addEventListener("click",()=>Kg(!0));bt("pback").addEventListener("click",()=>Kg(!1));bt("team").addEventListener("click",l0);bt("cv").addEventListener("pointermove",n=>{Me==="pick"&&n.buttons&&(c0+=n.movementX*.012)});function bw(n){ga(Mi).set({mode:"run",x:0,y:0,z:0,yaw:c0,v:0,vy:0,air:!1,slope:0,bank:0,pitch:0,tilt:0},Is,n)}function Aw(){let n=hn.cam,t=n.aspect<1,e=innerHeight,i=Math.max(90,bt("pp").getBoundingClientRect().top-72),s=i<210?.8:1.86;n.fov=28;let r=t?s*e/i:2.15,o=r/2/Math.tan(14*Math.PI/180),a=t?0:-r*n.aspect*.22,l=t?1.76-(e/2-66)*r/e:.86;n.position.set(a,l+.25,o),n.lookAt(a,l,0),n.updateProjectionMatrix()}var ro=null;bt("crew").addEventListener("pointerdown",n=>{n.target.closest("button")&&(clearTimeout(ro),ro=setTimeout(()=>{ro=null,i0()},500))});bt("crew").addEventListener("click",n=>{let t=n.target.closest("button");t&&(ro==null&&n.detail||(clearTimeout(ro),ro=null,n0(t.dataset.v),document.activeElement&&document.activeElement.blur()))});addEventListener("keydown",n=>{if(Me!=="play"||n.repeat||n.ctrlKey||n.metaKey||n.altKey)return;let t=/^Digit([1-3])$/.exec(n.code);t&&Bs()[t[1]-1]&&n0(Bs()[t[1]-1]),n.code==="KeyC"&&i0()});var kf={x:0,y:0,z:0,hold:!1};function jf(n){Is+=n;let t=Bt.b;if(Me==="pick"){bw(n);return}if(Bt.crew.length&&(Me==="play"||Me==="talk")&&Mg(Bt,n,Xe.yaw),Me==="play"){let i=or.read();t.mode!=="swim"&&i.qe&&Xe.look(-i.qe*1.9*n,0),Ef(Bt,un,Xe.steer(i,t.mode),n),Xe.step(t,i,n),At&&Sw(n);for(let s of Bt.ev.splice(0))Ig[s.type]&&Ig[s.type](s.v);Ce.speed(t.v),Sn&&At&&Sn.move(At.who,Bt.ride||t.air?kf:t,n),Me==="play"&&Mw()}else if(Me==="talk"){let i=t.yaw;Ef(Bt,un,kf,n),t.yaw=i,Xe.step(t,kf,n),Bt.ev.length=0}let e=i=>Me==="talk"&&sn?[i.x,i.y+1.45,i.z]:null;da.set({...t,joy:t.joy>0,look:sn&&e(sn.s)},Is,n),sn&&sn.h.set({...sn.s,look:e(t)},Is,n);for(let i of Bt.crew){let s=i.out||{};if(i.h.set({...i.b,joy:i.b.joy>0,look:s.look,feel:s.feel},Is,n),s.say&&Me==="play"&&Ls<=0&&(hh-=n)<=0){let r=Bt.minds[i.id].line(s.say);r&&(ma(`${Mn[i.id]}\u300C${r}\u300D`,2.6),hh=6)}}if(hh-=n,Me==="play"&&da.hit&&t.mode==="run"&&!t.air&&Ce.step(t.v),Ls>0&&(Ls-=n)<=0){let i=xa.shift();i?ma(...i):bt("say").style.opacity=0}}function Sw(n){let t=ln[At.who],e=Bt.b,i=Bt.w.gate,s=Bt.ride||Bt.id!==At.who?{wake:-1,recall:-1}:cg(At.who,Bt,un,n);if(s.wake>=0&&(Ce.ring(),ii(t.tria.wake[s.wake],4)),s.recall>=0&&ii(t.tria.recall[s.recall],4),pa&&Ls<=0){let{n:r,open:o}=pa,a=()=>{o&&(si(t.tria.open,4),si("\u671D\u3078\u3082\u3069\u308B\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",5))};if(pa=null,sn&&!Bt.ride&&sr(Bt.w.lights[r],e)<9){Rw(t.tria.chat[r],a);return}a()}(Wf-=n)<0&&(Wf=.5,hn.light(Fg(eg(At))),Math.floor(At.t/5)!==Math.floor((At.t-.5)/5)&&as(),At.at==="tria"&&Tw(),Of=At.at!=="tria"||un.lit.length||!Bt.w.lights.some(r=>!r.awake&&sr(r,e)<ah[e.mode])?0:Of+.5,Of===7&&si(t.hint,5)),$m(At,n)&&vw()}function Tw(){let n=-1,t=75;if(Bt.w.lights.forEach((i,s)=>{let r=sr(i,Bt.b);r<t&&(t=r,n=s)}),n<0){sn&&e0();return}let e=Bt.w.lights[n];if(!sn||sn.n!==n){let i=Ew(e);t0(i,oo(i,e),dg[n]),sn.n=n}t<14&&(sn.s.yaw=oo(sn.s,Bt.b))}var Ew=n=>{let t=n.from[0],e=Math.atan2(t[0]-n.x,t[2]-n.z)+1.9,i=Bt.w.P,s={x:n.x+Math.sin(e)*2.6,z:n.z+Math.cos(e)*2.6};return s.y=i.floor(s.x,s.z,n.y+1),s};function Rw(n,t){let e=Bt.b,i=sn.s;i.yaw=oo(i,e),Xe.mid={x:(e.x+i.x)/2,y:(e.y+i.y)/2,z:(e.z+i.z)/2},Xe.yaw=oo(e,i)+1.25,Xe.pitch=.04,Xe.k=1,ao(n,()=>{Xe.mid=null,Xe.reset(e),Me="play",mh(!0),document.activeElement.blur(),t()})}function Lg(n,t,e){let i=bt(n);if(i.hidden=!t,!t)return;let s=Bt.b;i.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),i.querySelector("path").setAttribute("transform",`rotate(${(-uw(Math.atan2(t.x-s.x,t.z-s.z)-Xe.yaw)*57.2958).toFixed(1)})`)}function Jf(n){if(Me==="pick"){Aw(),hn.draw(Bt,un,Is,n);return}Xe.place(hn.cam,Bt,n,Me==="top",Is);let t=hn.cam.position;for(let o of Bt.crew)o.h.root.visible=Math.hypot(t.x-o.b.x,t.y-o.b.y-1.2,t.z-o.b.z)>1.1;if(hn.draw(Bt,un,Is,n),Me!=="play")return;let e=Km(Bt,un),i=e.n>=0?Bt.w.lights[e.n]:null,s=i&&i.awake===!1,r=s&&sr(i,Bt.b)<ah[Bt.b.mode];Lg("near",i&&e,o=>r?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":s?`${i.name||"\u706F"}\u306E\u307B\u3046\u3078 ${o}m`:`\u706F\u307E\u3067 ${o}m`),bt("near").firstElementChild.style.display=r?"none":"",Lg("door",sh(un)&&Rf(Bt),o=>`${At&&At.at!=="tria"?"\u99C5":"\u9580"}\u307E\u3067 ${o}m`)}var Kf=2,lh=0,Hf=0,h0=()=>hn.size(innerWidth,innerHeight,Kf);function $g(n){requestAnimationFrame($g);let t=n-Vf,e=Math.min(.05,t/1e3);Vf=n,!(document.hidden||!Bt)&&(++Hf>40&&t<300&&(lh+=(t-lh)*.04,lh>30&&Kf>.8&&Hf>100&&(Kf-=.4,Hf=0,lh=0,h0())),jf(e),Jf(e))}bt("worlds").innerHTML=Object.entries(Zf).map(([n,t])=>`<button data-v="${n}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");bt("top").addEventListener("click",n=>{let t=n.target.closest("button[data-v]");if(!(!t||Me!=="top")){if(t.parentNode.id==="tabs"){if(Zt.tab===t.dataset.v)return;s0(t.dataset.v),Ds(),bt("lead").textContent=$f[Zt.tab],os(),Fi();return}Zt.world!==t.dataset.v&&(Zt.world=t.dataset.v,Ds(),Fi(),os())}});bt("go").addEventListener("click",()=>{Me==="top"&&(Zt.picked||rr.get("world")?Zg():l0())});bt("back").addEventListener("click",()=>At?o0():cs());bt("vo").addEventListener("click",()=>{Zt.voice=!Zt.voice,Ds(),Fi(),Sn&&Sn.set(Zt.sound&&Zt.voice)});bt("limit").addEventListener("click",()=>{At.limit=!At.limit,as(),Fi()});bt("again").addEventListener("click",n=>{if(n.target.dataset.sure){delete n.target.dataset.sure;let t=At.limit;At=Pf(At.who),At.limit=t,as(),os(),Fi()}else Fi(),n.target.dataset.sure=1,n.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});bt("snd").addEventListener("click",()=>{Zt.sound=!Zt.sound,Ds(),Fi(),Ce.set(Zt.sound),Zt.sound&&Ce.world(Bt.w.sound),Og(),bt("snd").blur()});addEventListener("keydown",n=>{n.code==="Escape"&&Me==="play"&&(At?o0():cs())});addEventListener("resize",()=>hn&&h0());document.addEventListener("visibilitychange",()=>Ce.hide(document.hidden));bt("piano").textContent=wg;!Zt.noted&&!rr.has("still")&&(bt("note").hidden=!1,bt("nok").focus(),bt("nok").addEventListener("click",()=>{bt("note").hidden=!0,Zt.noted=!0,Ds(),bt("go").focus({preventScroll:!0})}));(async()=>{s0(Zt.tab),bt("lead").textContent=$f[Zt.tab],Fi();try{hn=Tp(bt("cv"))}catch{bt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[n,t]=await Promise.all([Tm("frame.bin?v=5"),import(new URL(hw,location.href).href)]);Ng=n,Gf=t.default,await Gf.init()}catch(n){bt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(n);return}Zt.sound||Ce.set(!1),h0(),os(),Me="top",bt("go").disabled=!1,Fi(),window.__tri={V:hn,C:Xe,inp:or,tick:jf,draw:Jf,play:co,title:cs,snd:Ce,get G(){return Bt},get S(){return un},get mode(){return Me},get N(){return At},get friend(){return sn},get vo(){return Sn},pick:l0,to:n0,come:i0},rr.has("still")?(jf(1/60),Jf(1/60)):requestAnimationFrame(n=>{Vf=n,$g(n)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
