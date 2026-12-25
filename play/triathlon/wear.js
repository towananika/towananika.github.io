(()=>{var yd=Object.create;var Ah=Object.defineProperty;var _d=Object.getOwnPropertyDescriptor;var Md=Object.getOwnPropertyNames;var Ad=Object.getPrototypeOf,bd=Object.prototype.hasOwnProperty;var bh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var un=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Sd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Md(t))!bd.call(i,s)&&s!==e&&Ah(i,s,{get:()=>t[s],enumerable:!(n=_d(t,s))||n.enumerable});return i};var fn=(i,t,e)=>(e=i!=null?yd(Ad(i)):{},Sd(t||!i||!i.__esModule?Ah(e,"default",{value:i,enumerable:!0}):e,i));var zo=un((GM,Oo)=>{(function(i){"use strict";let t=(u,p,g)=>u.map((T,v)=>T+p[v]*(g??1)),e=(u,p)=>u.map((g,T)=>g-p[T]),n=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],a=(u,p,g)=>u.map((T,v)=>T+(p[v]-T)*g),o=(u,p,g)=>u+(p-u)*g,c=(u,p,g)=>Math.max(p,Math.min(g,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function f(u,p,g){let T=s(a(p,s(t(u,p,.42)),g)),v=n(T,u),h=c(v,-.342,.588),x=s(r(u,[1,0,0])),w=e(T,u.map(E=>E*v)),A=n(w,x)>.02?s(w):x;return s(t(A.map(E=>E*Math.sqrt(1-h*h)),u,h))}function m(u,p){let g=u.q,T=s(g.sp),v=(U,I,O)=>{let G=[Math.cos(I),O||0,-Math.sin(I)],j=n(U,G);return s(e(G,[U[0]*j,U[1]*j,U[2]*j]))},h=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),x=v(T,g.pt||0,(g.pdrop||0)*.6),w={};w.pel=[0,0,0],w.wai=t(w.pel,T,l.lo);let A=s(g.ch),E=v(A,g.tw||0,-(g.pdrop||0)*.5),y=r(E,A),d=s(g.hd);w.che=t(w.wai,A,l.up),w.nec=t(t(w.che,s(a(A,d,.4)),l.neck),y,.008),w.hea=t(t(w.nec,d,l.head*.92),[0,0,1],.012);for(let[U,I]of[["L",1],["R",-1]]){let O=g["g"+U]||0,G=s(g["a"+U]),j=Math.max(0,G[1]+.25);w["sh"+U]=t(t(t(w.che,E,(l.sh-j*.022)*I),A,-.034+j*.05+(g.br||0)*.02),y,O),w["el"+U]=t(w["sh"+U],G,l.ua);let Q=s(g["f"+U]);w["wr"+U]=t(w["el"+U],Q,l.fa),w["fd"+U]=Q,w["ha"+U]=t(w["wr"+U],Q,.075),w["hi"+U]=t(t(w.pel,h,l.hip*I),T,-.03);let H=s(g["t"+U]),K=s(g["s"+U]);w["kn"+U]=t(w["hi"+U],H,l.thigh),w["an"+U]=t(w["kn"+U],K,l.shin);let nt=g["p"+U],rt=g["y"+U]||0,W=[Math.sin(rt),0,Math.cos(rt)],st=s(e(W,[K[0]*n(W,K)*.3,K[1]*n(W,K)*.3,K[2]*n(W,K)*.3])),Y=g["d"+U]?s(g["d"+U]):f(K,W,c(nt,0,1)),et=s(r([1,0,0],Y));!g["d"+U]&&et[1]>0&&Math.abs(et[1])>.02&&nt<.2&&et.forEach((yt,ht)=>et[ht]=-yt);let ut=n(et,K)<0?et.map(yt=>-yt):et;w["fw"+U]=Y,w["so"+U]=ut,w["tw"+U]=g["e"+U]?s(g["e"+U]):s(t(Y,ut,-.62*c(nt,0,1)*(K[2]<-.1&&K[1]<-.5?1:.25))),w["he"+U]=t(t(w["an"+U],Y,-.052),ut,l.ank),w["ba"+U]=t(t(w["an"+U],Y,.098),ut,l.ank),w["to"+U]=t(w["ba"+U],w["tw"+U],.062),w["b0"+U]=w["he"+U],w["b1"+U]=t(w["ba"+U],ut,.004),w["b2"+U]=w["to"+U]}let M=9;for(let U of["b0L","b1L","b2L","b0R","b1R","b2R"])M=Math.min(M,w[U][1]);u.lo!=null&&(M=u.lo);let L=g.w>=0?o(w.anL[2],w.anR[2],g.w):0,_=Math.cos(u.yaw),b=Math.sin(u.yaw),S=Math.cos(u.bank||0),R=Math.sin(u.bank||0),k=U=>{let I=U[1]-M,O=U[0]*S-I*R,G=U[0]*R+I*S,j=U[2]-L;return[O*_+j*b+p[0],G,-O*b+j*_+p[2]]},B=k([0,0,0]),N=U=>e(k(U),B),z={},V=/^(so|fw|tw|fd)[LR]$/;for(let U in w)z[U]=V.test(U)?N(w[U]):k(w[U]);z.low=M,z.up=N(T),z.left=N(x),z.cu=N(A),z.cl=N(E),z.cf=N(y),z.pf=N(r(x,T)),z.hu=N(d);let X=g.hy||0,J=[Math.sin(X),0,Math.cos(X)],Z=n(d,J);return z.hf=N(s(e(J,d.map(U=>U*Z)))),z.bodyL=N([1,0,0]),z.ground=[p[0],0,p[2]],z}i.LightJoints={L:l,joints:m},typeof Oo<"u"&&Oo.exports&&(Oo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var uf=un((VM,ko)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof bh<"u"&&zo();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,f=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*f],br:.25*f});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof ko<"u"&&ko.exports&&(ko.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var ff=un((XM,Ho)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,f=.062,m=(I,O,G)=>Math.max(O,Math.min(G,I)),u=(I,O,G)=>I+(O-I)*G,p=I=>(I=m(I,0,1),I*I*(3-2*I)),g=I=>(I%1+1)%1,T=I=>{let O=Math.hypot(...I)||1;return I.map(G=>G/O)},v=(I,O,G)=>T(I.map((j,Q)=>u(j,O[Q],G)));function h(I,O){let G=0;for(;G<I.length-2&&I[G+1][0]<=O;)G++;let j=I[G],Q=I[G+1],H=I[G-1]||[2*j[0]-Q[0],j[1]],K=I[G+2]||[2*Q[0]-j[0],Q[1]],nt=Q[0]-j[0],rt=m((O-j[0])/nt,0,1),W=(Q[1]-H[1])/(Q[0]-H[0])*nt,st=(K[1]-j[1])/(K[0]-j[0])*nt,Y=rt*rt,et=Y*rt;return(2*et-3*Y+1)*j[1]+(et-2*Y+rt)*W+(-2*et+3*Y)*Q[1]+(et-Y)*st}let x={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},w=I=>Math.min(.62+.205*I,1.6+.051*I),A=I=>Math.min(.95,.59+.055*I),E=5.4,y=(n+s)*.997,d=64,M=.17,L=-.27,_=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function b(I,O){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},x,I),size:O||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:M,b:2,g:!0},R:{z:L,b:22,g:!0}}}}function S(I,O){let G=_[0],j=_[1],Q=p(O),H=u(G.px,j.px,Q);I.on=!1,I.set=Q,I.f.L.z=M-H,I.f.R.z=L-H,I.slope=0,I.load=1,I.f.L.b=u(G.bL,j.bL,Q),I.f.R.b=u(G.bR,j.bR,Q),I.px=H*I.size}function R(I){I.on=!0,I.t=0,I.ph=.5,I.acc=.9,I.f.L.g=!0,I.f.R.g=!1,I.f.L.len=I.f.L.z+.5,I.f.L.z0=I.f.L.z,I.f.R.u0=.5,I.f.L.b0=null}let k=(I,O,G,j)=>4+1.55*Math.max(0,I-5.5)+Math.atan(O/c)/t+Math.atan(.0049*G*Math.abs(G)/c)/t+j*(j>0?26:17),B=I=>-.05-.27*Math.max(0,I.acc)+.16*Math.max(0,-I.acc)+(I.CL||A(I.v))*.47,N=I=>p(Math.max(0,I.acc)/.5),z=3.9;function V(I,O,G){let j=Math.max(0,O.v)/I.size;I.t+=G,I.v=j,I.acc+=(m((O.a||0)/E,-.6,1)-I.acc)*(1-Math.exp(-G/.1)),I.slope+=((O.slope||0)-I.slope)*(1-Math.exp(-G/.15)),I.tired=O.tired||0;let Q=I.slope;I.SL=u(w(j),Math.min(w(j),Math.max(.6,j/z)),I.on?N(I):0)*I.st.len*(1-.6*Q)*(1-.22*m((Math.abs(O.bend||0)-.35)/.65,0,1)),I.CL=A(j)*(1+1.2*Q)*(1+.1*I.tired),I.sd=m(I.CL/(2*I.SL),.12,.42);let H=j*G,K=I.ph;I.hit="";let nt=O.hop;if(I.pre=0,I.leap){let rt=I.leap;I.sd=rt.c2/2,I.ph+=G*(1-rt.c2)/2/rt.tf,Math.floor(I.ph*2)>rt.n&&(I.leap=null,I.abs=1,I.absT=rt.tf)}else{let rt=m(I.sd*2,.05,.98),W=g(I.ph*2);if(I.abs&&W>rt&&(I.abs=0),nt&&nt.id!==I.did&&I.on){let Y=nt.d/I.size,et=g(rt-W),ut=Math.max(0,Math.round(Y/I.SL-et)),yt=(et+ut)*I.SL;yt>.12&&(I.SL*=m(Y/yt,.84,1.18)),ut===0&&W<rt&&(I.pre=1,I.preT=nt.tf)}I.ph+=H/(2*I.SL);let st=g(I.ph*2);I.pre&&st>=rt&&(I.leap={tf:nt.tf,c2:rt,n:Math.floor(I.ph*2)},I.did=nt.id,I.pre=0)}for(let rt of["R","L"]){let W=rt==="R"?0:.5,st=g(I.ph+W),Y=g(K+W),et=I.f[rt];st<Y&&(et.g=!0,et.out=!1,et.z=B(I),et.z0=et.z,et.len=I.CL,I.hit=rt==="R"?"right":"left",I.n++),et.g&&(et.z-=H,et.s=m((et.z0-et.z)/et.len,0,1),(et.out||et.z<=et.z0-et.len||st>=Math.max(I.sd,.44))&&(et.g=!1,et.u0=Math.min(st,.6)))}}let X=(I,O)=>(O*15+4*(1-p(I/.25)))*(1-p((I-.3)/.2))+(58+8*O)*Math.pow(p((I-.34)/.86),1.05);function J(I,O,G,j,Q){let H=Math.atan(Q||0);j-=I*(Q||0);let K,nt,rt,W;do K=O*t-H,nt=I-o*Math.cos(K)+a*Math.sin(K)-G,rt=j-(o*Math.sin(K)+a*Math.cos(K)+.004),W=Math.hypot(nt,rt),O+=.4;while(W>y&&nt<0&&O<d);let st=W>y;return W=m(W,.3,y),{th:(Math.atan2(nt,rt)+Math.acos(m((n*n+W*W-s*s)/(2*n*W),-1,1)))/t,out:st,kn:180-Math.acos(m((n*n+s*s-W*W)/(2*n*s),-1,1))/t,b:K}}function Z(I,O){O=O||{};let G=I.st,j=I.v,Q=Math.max(0,I.acc),H=Math.max(0,-I.acc),K=O.tired||0,nt=I.on&&O.dig||0,rt=nt*(1-K*.28),W=N(I),st=I.on?p((nt-.62)/.34)*(1-K*.25)*(1-.6*W):0,Y=O.br||0,et=I.slope,ut=I.sd,yt=m(j/6.5,0,1.1),ht=g(I.ph),At=_[0],bt=_[1],St=G.rd||{},Ht=Vt=>u(At[Vt],bt[Vt]+(St[Vt]||0),I.set),lt=I.on?p(I.t/.42):0,D=Math.cos(e*2*ht),vt=I.on?m(.35+j/4,0,1):0,wt=k(j*I.size,I.acc*E*I.size,O.wind==null?j*I.size:O.wind,et)+G.lean+15*W+2.2*D*yt,kt=wt*.93-3*D*yt+K*4+rt*1.5-Y*2.2,mt=Math.min(wt*.42,22)-4+K*2.5*(1+Math.sin(e*2*ht)*.8)-Y*1.5*(nt+K)+G.head,Qt=.17*vt*G.twist*Math.cos(e*(ht-.8))*(1+Q*.5+rt*.2),Bt=-Qt*(1.75+.95*rt+.45*st+.4*K),Tt=I.SL/Math.max(1.2,j),F=g(ht*2),C=m(ut*2,.05,.98),it=Tt*C,_t=I.leap?I.leap.tf:Tt-it,ft=I.leap?Math.sin(Math.PI*m((F-C)/(1-C),0,1)):0,Ct=c*_t/2,Rt=.835-.085*Q-.012*K,dt=(F-C)/(1-C)*_t,gt=Vt=>Math.min(.1,c*Vt/2*it/Math.PI*1.1),Pt=Math.min(.05,Ct*it/Math.PI*1.25+.006)*G.bounce*(1+K*.3),zt=p(F/C),q=I.pre?u(Pt,Math.max(Pt,gt(I.preT)),zt):I.abs?u(Math.max(Pt,gt(I.absT)),Pt,zt):Pt,pt=Math.sin(Math.PI*m(F/C,0,1));I.load=I.on?F<C?1+q*Math.pow(Math.PI/it,2)/c*pt:0:1;let Mt=F<C?Rt-q*pt:Rt+(Ct*dt-c*dt*dt/2)*(I.leap?1:G.bounce);wt+=3*ft,kt-=2*ft,lt<1&&(wt=u(Ht("sp"),wt,lt),kt=u(Ht("ch"),kt,lt),mt=u(Ht("hd"),mt,lt),Qt=u(Ht("pt"),Qt,lt),Bt=u(Ht("tw"),Bt,lt),Mt=u(Ht("Y"),Mt,lt));let Et=F<C?Math.sin(Math.PI*F/C):0,Dt=ht<.5?-1:1,Ft=Dt*(.022*Et*yt+.03*K*Math.sin(Math.PI*F))*lt,jt=Dt*.07*Et*yt*lt,xt={w:-1,hy:0,ph:ht,amp:1,roll:0,pt:Qt,tw:Bt,pdrop:jt,px:I.on?0:I.px||0},ee=(Vt,ce)=>[Vt,-Math.cos(ce),Math.sin(ce)],Yt=(25+5.6*Math.min(j,7.6))*G.knee*(1-K*.13)+Q*6+rt*(19-15*W)+st*9+et*90,Nt=(52+10*Math.min(j,7.4))*G.kick*(1-K*.07)-Q*24+rt*8+st*6;for(let[Vt,ce,qe]of[["R",-1,0],["L",1,.5]]){let ue=I.f[Vt],Ai=g(ht+qe),Xi=[Math.sin(ce*.05),0,Math.cos(.05)],Yi=-.03*Math.sin(wt*t)-Math.sin(Qt)*r*ce,qi=Mt-.03*Math.cos(wt*t),Pe,$e,tn;xt["y"+Vt]=ce*.05;let Qi=Ee=>[Xi[0]*Math.cos(Ee),-Math.sin(Ee),Math.cos(Ee)];if(ue.g){I.on&&(ue.b=I.n<1&&Vt==="L"?u(ue.b0=ue.b0==null?ue.b:ue.b0,62,p((ue.s||0)/.95)):X(ue.s||0,Q)+60*et*(1-p((ue.s||0)/.3)));let Ee=J(ue.z,ue.b,Yi,qi,et);Pe=Ee.th,$e=Ee.kn,tn=Qi(Ee.b),ue.th=Pe,ue.kn=$e,ue.ba=Ee.b,ue.out=Ee.out&&I.on&&ue.z<0,xt["e"+Vt]=[Xi[0],et-.02,1],xt["p"+Vt]=m(Ee.b/1.1,0,1)}else{let Ee=ue.u=m((Ai-(ue.u0||0))/(1-(ue.u0||0)),0,1),P=.17*vt*G.twist*Math.cos(e*(qe-.8+(ce<0,0)))*(1+Q*.5),$=J(B(I),X(0,Q)+60*et,-.03*Math.sin(wt*t)-Math.sin(P)*r*ce,Rt-.03,et),ct={th:ue.th,kn:ue.kn};if(ct.th==null){let ne=J(ue.z,ue.b,Yi,qi,et);ct.th=ue.th=ne.th,ct.kn=ue.kn=ne.kn}let at=Math.max(Yt,$.th+8),ot=Math.max(Nt,ct.kn+10);Pe=h([[-.1,ct.th+7],[0,ct.th],[.1,ct.th+1-6*st],[.3,u(ct.th,at,.36-.05*st)],[.55,at*.94],[.68,at],[.84,u(at,$.th,.45)],[1,$.th],[1.1,$.th-9]],Ee),$e=h([[-.1,ct.kn-4],[0,ct.kn],[.14,u(ct.kn,ot,.6-.12*st)],[.36,ot],[.56,ot*.9],[.76,u(ot,$.kn,.55)],[.92,Math.max(9,u(ot,$.kn,.97))],[1,$.kn],[1.1,$.kn+6]],Ee),ft&&(Ai>.5?(Pe+=20*ft,$e=Math.max(8,$e-6*ft)):(Pe-=9*ft,$e+=16*ft));let It=ue.ba==null?ue.b*t:ue.ba,Gt=$.b,Lt=.045*Math.sin(Math.PI*m(Ee,0,1)),Ut=0,qt,Jt;do{let ne=(Pe-$e)*t,Wt=ne+(88-36*Math.exp(-Ee*9))*t;tn=v(v([Xi[0]*.8,-Math.cos(Wt),Math.sin(Wt)],Qi(It),1-p(Ee/.22)),Qi(Gt),p((Ee-.66)/.34)),Jt=v([Xi[0],et-.02,1],tn,p(Ee/.16));let re=qi-n*Math.cos(Pe*t)-s*Math.cos(ne),_e=Math.hypot(tn[0],tn[2]),de=-a*_e*(tn[2]<0?-1:1);qt=Math.min(re+de-l*tn[1],re+de+o*tn[1],re+de+o*tn[1]+f*Jt[1])-Lt-et*(Yi+n*Math.sin(Pe*t)+s*Math.sin(ne)),qt<0&&(Pe+=Math.min(3,-qt*90),$e+=Math.min(6,-qt*180))}while(qt<-.001&&++Ut<14);xt["p"+Vt]=.2,xt["e"+Vt]=Jt}xt["d"+Vt]=tn,xt["t"+Vt]=ee(-ce*.05+ce*.03*K,Pe*t),xt["s"+Vt]=ee(-ce*.015,(Pe-$e)*t);let si=Math.cos(e*(Ai-.29)),hn=si*(1+.3*rt*(1-si*si)),bi=-ce*(O.bend||0),Si=(14+26*yt+Q*15+rt*25+st*12)*G.arm*(1-K*.16)*(bi>0?1+.22*bi:1+.32*bi),Us=U(I,Vt),Xn=-13-27*W+Si*(1-.24*W)*hn+(hn>0?3:0)-4*rt,Ji=93+G.elbow+(11+24*rt)*Math.max(0,hn)+11*Math.min(0,hn)-14*Math.exp(-Math.pow((hn+.1)/.35,2))-K*6-rt*10*Math.max(0,-hn),Os=.16+.12*Math.max(0,-hn)+K*.16+G.out+.12*Math.max(0,bi)+.2*ft,ji=I.on?p(I.t/.3):0;Xn=u(Us[0],Xn,ji),Os=u(Us[1],Os,ji),Ji=u(Us[2],Ji,ji);let Dr=(Xn+Ji)*t;Xn*=t,xt["a"+Vt]=[ce*Os,-Math.cos(Xn),Math.sin(Xn)],xt["f"+Vt]=[-ce*u(.05,.42,m(.5+hn*.5,0,1))*u(.3,1,ji),-Math.cos(Dr),Math.sin(Dr)],xt["g"+Vt]=hn*.03*yt}return xt.br=Y*.9+K*.7+nt*.25,xt.lo=-Mt,xt.sp=[Ft,Math.cos(wt*t),Math.sin(wt*t)],xt.ch=[-Ft*.7+(O.turn||0),Math.cos(kt*t),Math.sin(kt*t)],xt.hd=[Ft*.3+Math.sin(e*ht)*(.03*K+.05*K*nt),Math.cos(mt*t),Math.sin(mt*t)],xt}let U=(I,O)=>_[0].arm["a"+O].map((G,j)=>u(G,_[1].arm["a"+O][j]+(I.st.rd&&j!==1?j?I.st.rd.el||0:(O==="L"?-1:1)*(I.st.rd.arm||0):0),I.set));i.LightStride={create:b,stand:S,go:R,step:V,pose:Z,STYLE:x,AMAX:E,stepLen:w,contact:A,lean:k},typeof Ho<"u"&&Ho.exports&&(Ho.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var df=un((YM,Go)=>{(function(i){"use strict";let t={wait:[142,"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",15],joy:[171,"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",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let f=a(c),m=t[c][0],u=Math.max(0,Math.min(m-1.001,l*t[c][2])),p=Math.floor(u),g=u-p,T=h=>(f[p*s+h]+(f[(p+1)*s+h]-f[p*s+h])*g)/126,v={pL:0,pR:0};return e.forEach((h,x)=>{v[h]=[T(x*3),T(x*3+1),T(x*3+2)]}),n.forEach((h,x)=>{v[h]=T(e.length*3+x)*2}),v}i.LightActs={at:o,secs:c=>t[c][0]/t[c][2]},typeof Go<"u"&&Go.exports&&(Go.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var pf=un((qM,Vo)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,x)=>Object.assign({},x==="body"?t:x==="wear"?n:e,(s[h]||{})[x]);function a(h,x){let w=Math.pow(h.H/159,.35),A=x.leftUpperLeg[1],E=x.leftFoot[1],y=x.leftLowerLeg[1],d=x.neck[1],M=x.head[1],L=(h.H/100-w*(1.59-M)-E*w)/((y-E)*h.leg*h.shin+(A-y)*h.leg+(d-A)*h.tor+(M-d)*h.nk),_=(w+L)/2,b={hips:[L*h.hi*1.045,L*h.tor,L*(1+(h.hi-1)*.8)],spine:[L*h.wa*1.03,L*h.tor,L*(1+(h.wa-1)*.9)],chest:[L*(h.wa+h.ch)/2*1.05,L*h.tor,L*h.ch*1.05],upperChest:[L*h.ch*1.05,L*h.tor,L*h.ch*1.05],neck:[L*(1+(h.ch-1)*.4),L*h.nk,L],head:[w,w,w]};for(let S of["left","right"])b[S+"Shoulder"]=[L*(1+(h.sh-h.ch)*2.2+(h.ch-1)),L,L],b[S+"UpperArm"]=[L*h.arm,L*h.gA,L*h.gA],b[S+"LowerArm"]=[L*h.arm,L*h.gF,L*h.gF],b[S+"Hand"]=[_,_,_],b[S+"UpperLeg"]=[L*h.gT,L*h.leg,L*h.gT],b[S+"LowerLeg"]=[L*h.gC,L*h.leg*h.shin,L*h.gC],b[S+"Foot"]=b[S+"Toes"]=[w,w,w];return b}let o=(h,x,w)=>{let A=a(r(h,"body"),x),E=x.leftUpperLeg[1],y=x.leftLowerLeg[1],d=x.leftFoot[1];return((E-y)*A.leftUpperLeg[1]+(y-d)*A.leftLowerLeg[1]+d*A.leftFoot[1])/E/w};function c(h,x,w,A,E){let y=a(r(h,"body"),A),d=o(h,A,E),M=x.length,L={},_=[],b=[];x.forEach((Z,U)=>{L[Z]=U,_[U]=w[Z]==null?-1:L[w[Z]],b[U]=y[Z].map(I=>I/E)});let S=x.map(Z=>A[Z]),R=x.map(()=>[0,0,0]),k=["left","right"].map(Z=>({u:L[Z+"UpperLeg"],l:L[Z+"LowerLeg"],f:L[Z+"Foot"],t:L[Z+"Toes"],b:[A[Z+"Toes"][0],0,A[Z+"Toes"][2]]})),B=(Z,U,I)=>{let O=U*12,G=[0,0,0];for(let j=0;j<3;j++)G[j]=Z[O+j*4]*I[0]+Z[O+j*4+1]*I[1]+Z[O+j*4+2]*I[2]+Z[O+j*4+3];return G},N=(Z,U,I)=>{let O=U*12,G=S[U];for(let j=0;j<3;j++)Z[O+j*4+3]=I[j]-(Z[O+j*4]*G[0]+Z[O+j*4+1]*G[1]+Z[O+j*4+2]*G[2])},z=(Z,U,I,O)=>{let G=U*12,j=I[1]*O[2]-I[2]*O[1],Q=I[2]*O[0]-I[0]*O[2],H=I[0]*O[1]-I[1]*O[0],K=I[0]*O[0]+I[1]*O[1]+I[2]*O[2],nt=1/(1+K),rt=[K+j*j*nt,j*Q*nt-H,j*H*nt+Q,j*Q*nt+H,K+Q*Q*nt,Q*H*nt-j,j*H*nt-Q,Q*H*nt+j,K+H*H*nt];for(let W=0;W<3;W++){let st=Z[G+W],Y=Z[G+4+W],et=Z[G+8+W];for(let ut=0;ut<3;ut++)Z[G+ut*4+W]=rt[ut*3]*st+rt[ut*3+1]*Y+rt[ut*3+2]*et}},V=(Z,U)=>[Z[0]-U[0],Z[1]-U[1],Z[2]-U[2]],X=Z=>Math.hypot(Z[0],Z[1],Z[2]),J=Z=>{let U=X(Z)||1;return[Z[0]/U,Z[1]/U,Z[2]/U]};return Z=>{let U=k.map(G=>B(Z,G.u,S[G.u])),I=k.map(G=>B(Z,G.f,G.b));for(let G=0;G<M;G++){let j=G*12,Q=_[G],H=S[G],K=R[G];if(Q<0){let nt=B(Z,G,H);K[0]=nt[0],K[1]=nt[1],K[2]=nt[2]}else{let nt=Q*12,rt=S[Q];for(let W=0;W<3;W++)K[W]=R[Q][W]+Z[nt+W*4]*(H[0]-rt[0])+Z[nt+W*4+1]*(H[1]-rt[1])+Z[nt+W*4+2]*(H[2]-rt[2])}for(let nt=0;nt<3;nt++)for(let rt=0;rt<3;rt++)Z[j+nt*4+rt]*=b[G][rt];N(Z,G,K)}let O=[0,1,2].map(G=>(d*(U[0][G]+U[1][G])-R[k[0].u][G]-R[k[1].u][G])/2);for(let G=0;G<M;G++)for(let j=0;j<3;j++)R[G][j]+=O[j],Z[G*12+j*4+3]+=O[j];return k.forEach((G,j)=>{let Q=R[G.u],H=R[G.l],K=R[G.f],nt=B(Z,G.f,G.b),rt=X(V(H,Q)),W=X(V(K,H)),st=[0,1,2].map(D=>d*I[j][D]+K[D]-nt[D]),Y=V(st,Q),et=Math.min(X(Y),(rt+W)*.9998),ut=J(Y),yt=V(H,Q),ht=yt[0]*ut[0]+yt[1]*ut[1]+yt[2]*ut[2],At=J(yt.map((D,vt)=>D-ut[vt]*ht)),bt=(rt*rt+et*et-W*W)/(2*et),St=Math.sqrt(Math.max(0,rt*rt-bt*bt)),Ht=Q.map((D,vt)=>D+ut[vt]*bt+At[vt]*St),lt=Q.map((D,vt)=>D+ut[vt]*et);z(Z,G.u,J(V(H,Q)),J(V(Ht,Q))),z(Z,G.l,J(V(K,H)),J(V(lt,Ht))),N(Z,G.u,Q),N(Z,G.l,Ht);for(let D of[G.f,G.t])for(let vt=0;vt<3;vt++)Z[D*12+vt*4+3]+=lt[vt]-K[vt]}),Z}}let l=h=>{let x=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/x,h[1]/x,h[2]/x]},f=(h,x,w)=>l(h.map((A,E)=>A+(x[E]-A)*w));function m(h,x){let w=r(x,"move"),A=Object.assign({},h),E=Math.PI/180;for(let[M,L]of[["L",1],["R",-1]])A["a"+M]=f([L*.2,-.97,.05],h["a"+M],w.arm),A["f"+M]=f([L*.05,-.96,.27],h["f"+M],w.arm);A.sp=f([0,1,0],h.sp,w.body),A.ch=f([0,1,0],h.ch,w.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*w.turn;let y=w.head*E,d=A.hy;A.hd=l(h.hd.map((M,L)=>M+[Math.sin(d),0,Math.cos(d)][L]*Math.tan(y)));{let M=Math.hypot(A.hd[0],A.hd[2]),L=Math.atan2(M,A.hd[1]),_=26*E,b=_*Math.tanh(L/_),S=M>1e-4?Math.sin(b)/M:0;A.hd=[A.hd[0]*S,Math.cos(b),A.hd[2]*S]}return A}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),p=(h,x,w)=>{let A=Object.assign({},h);for(let E in x){let y=x[E],d=h[E];A[E]=Array.isArray(y)?Array.isArray(d)?l(d.map((M,L)=>M+(y[L]-M)*w)):y:typeof d=="number"||d==null?(d||0)+(E==="hy"||E==="pt"||E==="tw"?u(y-(d||0)):y-(d||0))*w:y}return A},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function v(h,x,w){let A=i.LightActs,E=r(x,"move"),y=A.secs("wait"),d=1.6,M=(w*E.tempo+40-E.late)%(y+d),L=Math.min(1,M/1.2,Math.max(0,y-M)/1.2);if(L<=0)return h;let _=L*L*(3-2*L),b=A.at("wait",M),S=Object.assign({},h);T=T||A.at("wait",0);for(let R in g){let k=_*g[R]*(R==="sp"||R==="ch"?E.body:R==="hd"?1:E.arm);S[R]=l(h[R].map((B,N)=>B+(b[R][N]-T[R][N])*k))}return S.hy=(h.hy||0)+.5*Math.tanh(u(b.hy-T.hy)*E.turn/.5)*_,S.tw=(h.tw||0)+u(b.tw-T.tw)*_*E.body*.6,S}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:p,sway:v},typeof Vo<"u"&&Vo.exports&&(Vo.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var mf=un((QM,Wo)=>{(function(i){"use strict";let e=Math.PI*2,n=(h,x,w)=>Math.max(x,Math.min(w,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,x)=>({wear:x||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,x)=>{let w=Math.cos(x),A=Math.sin(x),E=h[1]*w-h[2]*A;h[2]=h[1]*A+h[2]*w,h[1]=E};function f(h,x,w,A){let E=Math.max(1,Math.ceil(A/.006)),y=A/E,d=e*a.f,M=x.on&&x.v>.8?n(x.load,0,4)-1:0,L=x.tired||0;for(let k=0;k<E;k++)h.sv+=(M*9.8-d*d*h.s-2*a.z*(1-L*.3)*d*h.sv)*y,h.s+=h.sv*y,h.h+=(h.s-h.h)*(1-Math.exp(-y/.045));let _=Math.PI/180,b=n(h.s,-.035,.045),S=n(h.h,-.035,.045),R=1+L*.4;l(w.ch,b*a.chest*R*_),l(w.hd,S*a.nod*R*_);for(let k of r)w["f"+k][1]-=b*a.arm;return h.br=-b*a.sh,w}function m(h,x,w,A,E){let y=h.o,d=y.l;h.a||(h.a=x.slice());let M=Math.max(1,Math.ceil(E/.008)),L=E/M,_=h.a,b=0;for(let S=0;S<3;S++)b=Math.max(b,Math.abs(x[S]-_[S]));if(b>.5){h.a=x.slice();return}h.w||(h.w=h.x.map(S=>S.map((R,k)=>R+_[k])));for(let S=1;S<=M;S++){let R=x.map((B,N)=>_[N]+(B-_[N])*S/M),k=R;for(let B=0;B<2;B++){let N=h.w[B],z=h.v[B],V=N.slice();for(let J=0;J<3;J++){let Z=R[J]-(J===1?d*(B+1):0),U=(J===1?-9.8:0)+w[J]*y.drag*(1+B*.35)-A[J]-y.c*z[J]-y.k*(N[J]-Z);z[J]+=U*L,N[J]+=z[J]*L}let X=Math.hypot(N[0]-k[0],N[1]-k[1],N[2]-k[2])||1;if(X>d)for(let J=0;J<3;J++)N[J]=k[J]+(N[J]-k[J])*d/X;for(let J=0;J<3;J++)z[J]=n((N[J]-V[J])/L,-9,9);k=N}}h.a=x.slice();for(let S=0;S<2;S++)for(let R=0;R<3;R++)h.out[S][R]=h.w[S][R]-x[R]+(R===1?d*(S+1):0)}let u=(h,x)=>h>0?x*Math.tanh(h/x):h;function p(h,x,w){h.out.forEach((A,E)=>{let y=h.o.l/.17*(E+1),d=A[0]*x+A[2]*w,M=A[0]*w-A[2]*x,L=u(d,.022*y),_=Math.sign(M)*u(Math.abs(M),.055*y);A[0]=L*x+_*w,A[2]=L*w-_*x,A[1]=u(A[1],.03*y+.6*Math.max(0,-L))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(h,x,w,A){let E=Math.max(w,g.idle),y=Math.hypot(x[0],x[2]),d=Math.min(1,A*6),M=h.flow;if(y>.05){M[0]+=(x[0]/y-M[0])*d,M[1]+=(x[2]/y-M[1])*d;let _=Math.hypot(M[0],M[1])||1;M[0]/=_,M[1]/=_}M[2]=(M[2]+A*(g.wave[0]+g.wave[1]*E)/Math.sqrt(h.wear.topW))%(e*100);let L=_=>g.max*E*E/(E*E+g.half*_);h.flap[0]+=(L(h.wear.topW)-h.flap[0])*d,h.flap[1]+=(L(h.wear.legW)*.8-h.flap[1])*d,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function v(h,x,w,A,E,y){if(!E)return h;let d=x.v*(x.size||1),M=Math.sin(A),L=Math.cos(A),_=x.wf==null?d:x.wf,b=x.ws||0,S=Math.hypot(_,b),R=S*_,k=S*b,B=[-M*R+L*k,.1*R,-L*R-M*k],N=(x.acc||0)*5.4,z=x.al||0,V=[M*N+L*z,0,L*N-M*z],X=h.tm=(h.tm||Math.random()*9)+E,J=S*S*.055*(Math.sin(X*31)+.6*Math.sin(X*47+1));if(B[1]+=J,B[0]+=L*J*.6,B[2]-=M*J*.6,m(h.hair,w.hea,B,V,E),p(h.hair,M,L),m(h.cloth,w.pel,B,V,E),T(h,B,S,E),y===0)return h;let Z=x.tired||0,U=x.slope||0,I=n(x.load||0,0,4)/3.4,O=x.on&&d>.5?1:0;return r.forEach((G,j)=>{let Q=x.f[G],H=Q.g&&O,K=Q.s||0,nt=Q.u||0,rt=h.act[G],W=h.sh[G],st=(At,bt,St)=>s((St-At)/(bt-At)),Y=1+.3*Math.max(0,x.acc),et=O?H?[I*(1.05-st(.4,.95,K))*Y+Math.max(0,-U)*2.5,.6*(1-st(.1,.6,K)),I*(.35+.75*st(.15,.55,K))*Y+Math.max(0,U)*2.5]:[.3*st(.6,.85,nt)+.2*(1-st(.1,.4,nt)),.85*st(.6,.85,nt),.35*st(.8,1,nt)]:[x.set*.6,x.set*.3,x.set*.6];for(let At=0;At<3;At++){let bt=n(et[At],0,1.15);rt[At]+=(bt-rt[At])*(1-Math.exp(-E/(bt>rt[At]?.022:.05)))}if(H&&!h.was[G]){let At=a.shake[2]*n(d/6.5,0,1.2)*(1+Z*.25-U*2);W[1]-=At,W[3]-=At*.8}h.was[G]=H;let ut=Math.max(1,Math.ceil(E/.004)),yt=E/ut;for(let At=0;At<ut;At++)for(let bt of[0,2]){let St=bt?rt[2]:Math.max(rt[0],rt[1]),Ht=e*(a.shake[0]+4*St);W[bt+1]+=(-Ht*Ht*W[bt]-2*(a.shake[1]+.2*St)*Ht*W[bt+1])*yt,W[bt]+=W[bt+1]*yt}let ht=y??1;for(let At=0;At<3;At++){let bt=h.mu[j*4+At],St=W[At===2?2:0]*ht;bt[0]=a.bulge[At]*rt[At]*ht,bt[1]=M*St*-.35,bt[2]=St,bt[3]=L*St*-.35}}),h}i.LightWeight={create:c,body:f,soft:v,P:a,F:g},typeof Wo<"u"&&Wo.exports&&(Wo.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var gf=un((JM,Xo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,f=.62,m=(M,L,_)=>Math.max(L,Math.min(_,M)),u=(M,L,_)=>M+(L-M)*_,p=M=>(M=m(M,0,1),M*M*(3-2*M)),g=M=>(M%1+1)%1;function T(M,L){let _=0;for(;_<M.length-2&&M[_+1][0]<=L;)_++;let b=M[_],S=M[_+1],R=M[_-1]||[2*b[0]-S[0],b[1]],k=M[_+2]||[2*S[0]-b[0],S[1]],B=S[0]-b[0],N=m((L-b[0])/B,0,1),z=(S[1]-R[1])/(S[0]-R[0])*B,V=(k[1]-b[1])/(k[0]-b[0])*B,X=N*N,J=X*N;return(2*J-3*X+1)*b[1]+(J-2*X+N)*z+(-2*J+3*X)*S[1]+(J-X)*V}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=M=>.36+.24*M,x=(M,L)=>({ph:.1,k:0,v:0,SL:.6,size:L||1,st:Object.assign({},v,M),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function w(M,L,_,b){L=Math.max(0,L)/M.size,M.v=L,M.k+=((L>.12?1:0)-M.k)*(1-Math.exp(-_/.22)),M.slope+=((b||0)-M.slope)*(1-Math.exp(-_/.3)),M.SL=h(L)*M.st.len*(1-.5*Math.abs(M.slope));let S=M.ph;M.ph+=L*_/(2*M.SL),M.hit="";for(let[R,k]of[["right",0],["left",.5]])g(M.ph+k)<g(S+k)&&(M.hit=R)}let A=M=>M<.09?-17*(1-p(M/.09)):M<.36?0:52*Math.pow(p((M-.36)/.36),1.15);function E(M,L){let _=L*t;return _<0?[M-c+c*Math.cos(_)+a*Math.sin(_),a*Math.cos(_)-c*Math.sin(_)]:[M+o-o*Math.cos(_)+a*Math.sin(_),o*Math.sin(_)+a*Math.cos(_)]}function y(M,L,_,b){let S=M-_,R=b-L,k=Math.hypot(S,R);return k=m(k,.3,l),{th:(Math.atan2(S,R)+Math.acos(m((n*n+k*k-s*s)/(2*n*k),-1,1)))/t,kn:180-Math.acos(m((n*n+s*s-k*k)/(2*n*s),-1,1))/t}}function d(M,L){let _=M.st,b=M.k,S=g(M.ph),R=2*M.SL,k=M.slope,B=Math.cos(e*S),N=L||0,z=u(.862,.853+.021*_.bounce*Math.cos(e*2*(S-.31))-Math.max(0,k)*.05,b),V=.085*_.twist*b*Math.cos(e*(S-.98)),X=-V*.9,J=_.sp+2.2*b+k*40,Z=J*.6-1.2*N,U=-.017*b*Math.sin(e*(S+0)),I=.05*b*Math.sin(e*(S-.04)),O={w:-1,hy:0,ph:S,amp:1,roll:0,pt:V,tw:X,pdrop:-I,px:0},G=(K,nt)=>[K,-Math.cos(nt),Math.sin(nt)],j=z-.03,Q=.5*f*R*.98;M.load=1;for(let[K,nt,rt]of[["R",-1,0],["L",1,.5]]){let W=g(S+rt),st=-Math.sin(V)*r*nt-.03*Math.sin(J*t),Y=M.f[K],et,ut,yt,ht=D=>{let vt=A(D),wt=E(Q-D*R-.035,vt),kt=k*wt[0];return Object.assign(y(wt[0],wt[1]+kt,st,j),{b:vt})};if(Y.g=W<f,W<f){let D=ht(W);et=D.th,ut=D.kn,yt=D.b,Y.s=W/f}else{let D=(W-f)/(1-f),vt=ht(f),wt=ht(f-.03),kt=ht(0),mt=E(Q-.035,-17),Qt=(vt.kn-wt.kn)/.03*(1-f),Bt=(vt.th-wt.th)/.03*(1-f),Tt=Math.max(60,vt.kn+14)+Math.max(0,k)*90;ut=T([[-.12,vt.kn-Qt*.12],[0,vt.kn],[.32,Tt],[.55,Tt*.78],[.8,u(Tt,kt.kn,.72)],[1,kt.kn],[1.1,kt.kn+2]],D),et=T([[-.12,vt.th-Bt*.12],[0,vt.th],[.32,u(vt.th,kt.th+6,.62)],[.62,kt.th+6+Math.max(0,k)*60],[.85,kt.th+3],[1,kt.th],[1.1,kt.th-2]],D),yt=u(u(vt.b,4,p(D/.5)),-17,p((D-.45)/.5)),Y.s=1,Y.u=D}let At=y(-.02+nt*.012,a,st,j);et=u(At.th,et,b),ut=u(At.kn,ut,b),yt=u(0,yt,b);let bt=yt*t-Math.atan(k)*(W<f?1:.5);O["t"+K]=G(nt*u(.03,-.045,b)-U*.4,et*t),O["s"+K]=G(nt*-.012*b-U*.4,(et-ut)*t),O["d"+K]=[Math.sin(nt*.09)*Math.cos(bt),-Math.sin(bt),Math.cos(bt)];{let D=W<f?1-p((yt-2)/-6):1-p((W-f)/.12),vt=O["d"+K];O["e"+K]=[u(vt[0],nt*.09,D),u(vt[1],k,D),u(vt[2],1,D)]}O["p"+K]=0,O["y"+K]=nt*.09;let St=Math.cos(e*(W-.52)),Ht=(St>0?17:21)*St*_.arm*b-3,lt=14+_.elbow+(St>0?17:5)*St*b*_.arm+3;O["a"+K]=[nt*(.15+_.out),-Math.cos(Ht*t),Math.sin(Ht*t)],O["f"+K]=[nt*-.02,-Math.cos((Ht+lt)*t),Math.sin((Ht+lt)*t)],O["g"+K]=.01*St*b}O.br=N*.35,O.lo=-z,O.sp=[U,Math.cos(J*t),Math.sin(J*t)],O.ch=[-U*.9,Math.cos(Z*t),Math.sin(Z*t)];let H=_.hd+1.2*b*Math.cos(e*2*(S-.1));return O.hd=[U*.3,Math.cos(H*t),Math.sin(H*t)],O}i.LightGait={create:x,step:w,pose:d,stepLen:h,SD:f},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var br=un((iA,jo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof jo<"u"&&jo.exports,s=n?zo():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(B,N){let z=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(B,N)}finally{Object.assign(s.L,z)}}let o=(B,N,z)=>Math.max(N,Math.min(z,B)),c=(B,N,z)=>B+(N-B)*z,l=B=>(B=o(B,0,1),B*B*(3-2*B)),f=B=>(B%1+1)%1,m=(B,N)=>1-Math.exp(-B/N);function u(B,N,z,V,X){let J=2/V,Z=J*X,U=1/(1+Z+.48*Z*Z+.235*Z*Z*Z),I="~"+N,O=B[N]-z,G=((B[I]||0)+J*O)*X;B[I]=((B[I]||0)-J*G)*U,B[N]=z+(O+G)*U}let p=(B,N,z)=>B.map((V,X)=>V+N[X]*(z??1)),g=(B,N)=>B.map((z,V)=>z-N[V]),T=(B,N)=>B[0]*N[0]+B[1]*N[1]+B[2]*N[2],v=B=>Math.hypot(B[0],B[1],B[2]),h=B=>{let N=v(B)||1;return B.map(z=>z/N)},x=(B,N)=>[B[1]*N[2]-B[2]*N[1],B[2]*N[0]-B[0]*N[2],B[0]*N[1]-B[1]*N[0]],w=(B,N,z)=>B.map((V,X)=>V+(N[X]-V)*z);function A(B,N){N=f(N);let z=B.length,V=z-1;for(let Y=0;Y<z;Y++)B[Y][0]<=N&&(V=Y);N<B[0][0]&&(V=z-1);let X=Y=>{let et=Math.floor(Y/z),ut=B[(Y%z+z)%z];return[ut,ut[0]+et]},[J,Z]=X(V),[U,I]=X(V+1),[O,G]=X(V-1),[j,Q]=X(V+2),H=N<Z?N+1:N,K=I-Z,nt=(H-Z)/K,rt=nt*nt,W=rt*nt,st=[];for(let Y=1;Y<J.length;Y++){let et=(J[Y]-O[Y])/(Z-G),ut=(U[Y]-J[Y])/K,yt=(j[Y]-U[Y])/(Q-I),ht=(St,Ht,lt,D)=>St*Ht<=0?0:(lt+D)*3/((2*D+lt)/St+(D+2*lt)/Ht),At=ht(et,ut,Z-G,K)*K,bt=ht(ut,yt,K,Q-I)*K;st.push((2*W-3*rt+1)*J[Y]+(W-2*rt+nt)*At+(-2*W+3*rt)*U[Y]+(W-rt)*bt)}return st}function E(B,N,z,V,X){let J=g(N,B),Z=h(J),U=o(v(J),Math.abs(z-V)+.02,(z+V)*.9995),I=(z*z+U*U-V*V)/(2*z*U),O=Math.sqrt(Math.max(0,1-I*I)),G=h(g(X,Z.map(K=>K*T(X,Z)))),j=p(Z.map(K=>K*I),G,O),Q=j.map(K=>K*z),H=Z.map(K=>K*U);return[j,h(g(H,Q))]}let y=(B,N,z)=>{let V=[Math.cos(N),z||0,-Math.sin(N)];return h(g(V,B.map(X=>X*T(B,V))))};function d(B,N,z){let V=h(B.sp),X=h(B.ch),J=y(X,B.tw||0,-(B.pdrop||0)*.5),Z=x(J,X),U=Math.max(0,z[1]+.25);return p(p(p(p(V.map(I=>I*r.lo),X,r.up),J,(r.sh-U*.022)*N),X,-.034+U*.05+(B.br||0)*.02),Z,B[N>0?"gL":"gR"]||0)}function M(B,N){let z=h([Math.cos(B.pt||0),B.pdrop||0,-Math.sin(B.pt||0)]);return p(z.map(V=>V*r.hip*N),h(B.sp),-.03)}function L(B,N,z,V){let X=h(g(z,[N*.15,.35,0])),J=X;for(let Z=0;Z<4;Z++)[X,J]=E(d(B,N,X),z,r.ua,r.fa,V);return[X,J]}function _(B,N,z){if(z<=0)return B;if(z>=1)return N;let V=Object.assign({},B);for(let X in N){let J=B[X],Z=N[X];V[X]=Array.isArray(Z)?Array.isArray(J)?h(w(J,Z,z)):Z:typeof Z=="number"?c(typeof J=="number"?J:Z,Z,z):Z}return V}let b=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,S=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function R(B){let N=B.size||1,z=B.off||[0,0,0],V=B.tip||0,X=B.bank||0,J=Math.atan(B.slope||0),Z=B.yaw||0,U=B.at||[0,0,0],I=Math.cos(V),O=Math.sin(V),G=Math.cos(X),j=Math.sin(X),Q=Math.cos(J),H=Math.sin(J),K=Math.cos(Z),nt=Math.sin(Z),rt=W=>{let[st,Y,et]=W;return[Y,et]=[Y*I-et*O,Y*O+et*I],[st,Y]=[st*G+Y*j,Y*G-st*j],[Y,et]=[Y*Q+et*H,et*Q-Y*H],[st*K+et*nt,Y,et*K-st*nt]};return{dir:rt,pt:W=>p(rt([(W[0]+z[0])*N,(W[1]+z[1])*N,(W[2]+z[2])*N]),U)}}function k(B,N){let z=a({q:B,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let X in z)V[X]=S.test(X)?N.pt(z[X]):b.test(X)?N.dir(z[X]):z[X];return V}i.TriCore={D:t,TAU:e,L:r,clamp:o,mix:c,ss:l,cyc:f,ease:m,soft:u,add:p,sub:g,dot:T,len:v,norm:h,cross:x,lerp:w,loop:A,reach:E,arm:L,hip:M,shoulder:d,blend:_,frame:R,place:k,joints:a},n&&(jo.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Sf=un((sA,Ko)=>{(function(i){"use strict";let t=typeof Ko<"u"&&Ko.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(E,y)=>{let d=n[y],M=E.frame*E.frame,L=r[y]?E.muU:E.muL,_=Math.max(.25,E.fat*(1+E.low*s[y]));return[d[0]*M,d[1]*L,d[2]*_,d[3]*(.75+.25*M)]},f=E=>E.reduce((y,d)=>y+d,0),m=E=>E[0]*e.bone+E[1]*e.mus+E[2]*e.fat+E[3]*e.org,u=E=>{E=Object.assign({},a,E);let y={};for(let d in n)y[d]=Math.sqrt(f(l(E,d))/f(n[d]))*(d==="hi"&&E.pel||1);return y},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},g={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},T={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},v=[.4151,.5754,.4559,.3612,.4416];function h(E){E=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,E);let y=E.H/c,d={nk:1,tor:E.tor,arm:E.arm,leg:E.leg,shin:E.leg*E.shin},M={},L=[0,0,0,0],_=0,b=0,S=g[E.sex],R=T[E.sex]||v;for(let O in p){let[G,j,Q]=p[O],H=S?S[O]:G,K=j?j.split(" "):null,nt=K?K.map(et=>l(E,et)):[[.15,.25,.12,.48]],rt=K?K.map(et=>n[et]):nt,W=f(rt.map(m)),st=(O==="head"?Math.pow(y,1.05):y*y*y)*d[Q]*(O==="trunk"?.6+.4*E.sh:1),Y=o*H/100*st*f(nt.map(m))/W;M[O]=Y,_+=Y,[e.bone,e.mus,e.fat,e.org].forEach((et,ut)=>{let yt=o*H/100*st*f(nt.map(ht=>ht[ut]))*et/W;L[ut]+=yt,ut===1&&(O==="thigh"||O==="shank")&&(b+=yt)})}let k=.353*E.leg,B=.415*E.leg*E.shin,N=.101,z=.47*E.tor,V=E.H/100/(1.59+(k+B-.768)+(z-.47)),X=(N+B+k)*V,J=X+z*V,Z={head:J+.17*V,trunk:J-R[0]*(z+.03)*V,upperArm:J-(.05+R[1]*.22*E.arm)*V,foreArm:J-(.05+.22*E.arm+R[2]*.215*E.arm)*V,hand:J-(.05+.435*E.arm+.05)*V,thigh:X-R[3]*k*V,shank:(N+B*(1-R[4]))*V,foot:.04},U=0;for(let O in M)U+=M[O]*Z[O];let I=b/(.55*y);return{mass:_,height:E.H/100,bmi:_/Math.pow(E.H/100,2),com:U/_,leg:X,radius:.19*y*E.sh,fat:L[2]/_,muscle:L[1]/_,power:I/_,parts:M,tissue:{bone:L[0],muscle:L[1],fat:L[2],other:L[3]}}}let x=h({}).power,w=E=>{let y=h(E);return y.power/=x,y},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:w,MADE:A,DEN:e},t&&(Ko.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var wf=un((rA,Zo)=>{(function(i){"use strict";let t=typeof Zo<"u"&&Zo.exports,e=t?br():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,f={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,u=(w,A)=>w<A?w/A*l:l+(w-A)/(1-A)*(1-l),p=(w,A,E)=>r(f[w],u(s(A),E))[0]/m,g=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function T(w,A,E,y){y=y||{};let d=A.v*(A.size||1),M=A.on&&d>.5?a((d-.5)/1.8):0,L=n(.62+.13*d,.6,1.5)*.92,_=n((y.acc||0)/4,-1,1),b=y.slope||0;for(let[S,R]of[["R",0],["L",.5]]){let k=s(A.ph+R),B=A.sd||.3,N=k>.8||k<.2?L:.55+.45*L,z=w.act[S],V=I=>p(I,k,B)*N,X=Math.cos(e.TAU*(k-.29)),J=-Math.sin(e.TAU*(k-.29)),Z=k<B?Math.sin(Math.PI*k/B):0,U=[V("glut")*(1+.4*Math.max(0,_)+2.5*Math.max(0,b)),V("quad")*(1+.35*Math.max(0,-_)+1.5*Math.abs(b)),V("ham")*(1+.3*Math.max(0,_)),V("calf")*(1+.35*Math.max(0,_)+1.8*Math.max(0,b)),V("shin"),V("psoas")*(1+.3*Math.max(0,_)),.12+.38*L*Math.max(0,J-.3*X),.12+.45*L*Math.max(0,-J+.3*X),.28+.18*L*Math.max(0,X),.1+.25*L*Math.max(0,-J),.18+.4*L*Z,.15+.35*L*Math.max(0,Math.sin(e.TAU*k))];for(let I=0;I<c;I++){let O=n(U[I],0,1)*M+.04*(1-M);z[I]+=(O-z[I])*(1-Math.exp(-E/(O>z[I]?.02:.045)))}}return w}let v=(w,A)=>{for(let E of["L","R"])for(let y=0;y<c;y++)w.act[E][y]+=(.04-w.act[E][y])*(1-Math.exp(-A/.15))},h=(w,A,E)=>{let y=n(1-Math.abs(w-A)/E,0,1);return y*y*(3-2*y)};function x(w,A,E,y,d,M){let L=Math.abs(w),_=a(y*1.1+.4),b=a(-y*1.1+.4);if(/UpperLeg$/.test(M)&&A<.8){let S=(.868-A)/.353,R=h(S,.55,.52);return _>b?[1,R*_]:[2,R*b]}if(/LowerLeg$/.test(M)){let S=(.515-A)/.415;return b>_*.9?[3,h(S,.3,.42)*b]:[4,h(S,.36,.4)*_]}if(/^hips$|UpperLeg$/.test(M))return y<0?[0,h(A,.865,.11)*b]:[5,h(A,.86,.09)*_*(L>.03?1:.3)];if(/UpperArm$/.test(M)){let S=(L-.109)/.22;return S<.32?[y>0?6:7,h(S,.1,.34)]:d>-.1&&y>-.3?[8,h(S,.62,.38)]:[9,h(S,.58,.42)]}return/Shoulder$/.test(M)?[y>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(M)?y<-.25?[10,h(A,1.12,.2)*b*(L<.11?1:.5)]:L>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:f,at:p,create:g,step:T,rest:v,where:x},t&&(Zo.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Tf=un((aA,$o)=>{(function(i){"use strict";let t=typeof $o<"u"&&$o.exports,e=t?br():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:m,add:u,sub:p,norm:g,lerp:T,reach:v,arm:h}=e,x={cad:1,sway:1,heel:0,knee:0,head:0},w=.145,A=78*n,E=.012,y=.105,d=.336,M=.268,L=.405,_=.575,b=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([W,st])=>W/st),S=W=>W,R=(W,st)=>15+18*Math.cos(s*(W-.75))+(st?st.heel:0),k=(W,st)=>[0,w*Math.cos(s*W),w*Math.sin(s*W)].map((Y,et)=>Y+st[et]),B=(W,st,Y)=>{let et=st*n,ut=[Math.sin(Y)*Math.cos(et),-Math.sin(et),Math.cos(Y)*Math.cos(et)],yt=[0,-Math.cos(et),-Math.sin(et)];return[u(u(W,ut,-.098),yt,-(r.ank+E)),ut]},N=(W,st)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(W[1]-st[1],W[2]-st[2]),2))/(2*r.thigh*r.shin),-1,1))/n,z={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(W,st)=>{let Y=et=>[0,Math.cos(et*n),Math.sin(et*n)];W.sp=Y(st[0]),W.ch=Y(st[1]),W.hd=Y(st[2])},X=(()=>{let W={pt:0,tw:0,pdrop:0};V(W,z.lo);let st=e.hip(W,1),Y=.5,et=1,ut=At=>{let bt=180;for(let St=0;St<60;St++)bt=Math.min(bt,N([0,At*Math.sin(A)+st[1],-At*Math.cos(A)+st[2]],B(k(St/60,[0,0,0]),R(St/60),0)[0]));return bt};for(let At=0;At<40;At++){let bt=(Y+et)/2;ut(bt)>37?Y=bt:et=bt}let yt=[0,Y*Math.sin(A),-Y*Math.cos(A)],ht=Object.assign({},W);return V(ht,z.aero),{pel:yt,lo:u(yt,e.shoulder(W,1,[0,-.6,.8])),aero:u(yt,e.shoulder(ht,1,[0,-.9,.3]))}})();function J(W,st,Y,et){let ut=(Y+et)/(r.ua+r.fa),yt=.422*ut,ht=-.3*ut,At=[.17,W[1]+ht,W[2]+Math.sqrt(yt*yt-ht*ht-.03*.03)],bt=u(st,[-.03,-Y*Math.cos(20*n),Y*Math.sin(20*n)]);return{hood:At,pad:bt,bar:u(bt,[-.03,.035,et*.98])}}let Z=Object.assign({crank:w,seat:u(X.pel,[0,-.098,-.015]),foot:y,wheel:d,bb:M},J(X.lo,X.aero,r.ua,r.fa)),U=(W,st,Y,et,ut)=>{W.G=Object.assign({},Z,J(st,Y,et,ut))},I=(W,st)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},x,W),up:0,hover:0,stop:1,on:0,G:Z,size:st||1});function O(W,st,Y){let et=Math.max(0,st.v||0),ut=(lt,D,vt)=>m(W,lt,D,vt*1.6,Y);W.v=et,W.w+=et*Y/d,W.gt-=Y;let yt=lt=>et/(s*d*b[lt])*60,ht=78*W.st.cad*(st.stand>.5?.82:1),At=96*W.st.cad;W.gt<=0&&(yt(W.g)>At&&W.g<b.length-1?(W.g++,W.gt=.45):yt(W.g)<ht&&W.g>0&&(W.g--,W.gt=.45));let bt=et<.35;ut("stop",bt?1:0,.22);let St=st.coast||st.air||bt,Ht=St?0:yt(W.g)/60;if(St){let lt=bt?0:.25,D=bt?1:.5,vt=l((lt-W.ph)/D)*D;W.cad=Math.min(W.cad+Y*2,vt<.004?0:Math.max(.12,Math.min(1.6,vt*5))),W.ph+=Math.min(vt,W.cad*Y),vt<.004&&(W.cad=0)}else ut("cad",Ht,.12),W.ph+=W.cad*Y;ut("lean",a(st.lean||0,0,1),.3),ut("hover",st.air?1:0,.1),ut("up",a(Math.max(st.stand||0,st.air?.55:0),0,1),.22),ut("on",St?0:1,.2)}let G=W=>.07*W.st.sway*c(W.up)*W.on*Math.sin(s*W.ph)+.07*c(W.stop),j=W=>M/W.size;function Q(W){let st=G(W),Y=Math.cos(st),et=Math.sin(st),ut=j(W);return yt=>{let ht=yt[0],At=yt[1]+ut;return[ht*Y+At*et,At*Y-ht*et,yt[2]]}}function H(W){let st=W.G,Y=c(W.up),et=c(W.lean)*(1-Y),ut=c(W.stop),yt=c(W.hover),ht={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(W.w*.05),pt:0,tw:0,gL:0,gR:0},At=W.ph,bt=Math.sin(s*At),St=W.on,Ht=W.st,lt=Tt=>o(o(o(z.lo[Tt],z.aero[Tt],et),z.up[Tt],Y),[16,24,4][Tt],ut)+(Tt===2?Ht.head:0)+(Tt<2?6*yt:0);V(ht,[lt(0)+Y*St*2*Math.cos(s*2*At),lt(1),lt(2)]),ht.pt=.035*St*(1+Y)*Math.cos(s*At),ht.tw=-.03*St*(1+1.6*Y)*Math.cos(s*At),ht.pdrop=.03*St*bt*(1+Y);let D=j(W),vt=u(X.pel,[0,D,0]),wt=[0,D+X.pel[1]+.02+.022*Math.cos(s*2*(At-.14))*St-.05*yt,o(-.06,-.12,yt)],kt=[.03,.845,.03],mt=T(T(vt,wt,Y),kt,ut);mt[0]+=-.028*Y*St*bt,W.pel=mt;let Qt=Q(W),Bt=Tt=>p(Qt(Tt),mt);for(let[Tt,F,C]of[["R",-1,0],["L",1,.5]]){let it=l(At+C),_t=F*.06,ft=o(R(it,Ht),14,1-St)+7*Y*St+yt*4,Ct=Bt(u(k(it,[0,0,0]),[F*y,0,0])),[Rt,dt]=B(Ct,ft,_t);if(F>0&&ut>0){let[Mt,Et]=B([.2-mt[0],E*0-mt[1],.1-mt[2]],2,.16);Rt=T(Rt,Mt,ut),Rt[1]+=.1*Math.sin(Math.PI*ut),dt=g(T(dt,Et,ut))}let[gt,Pt]=v(e.hip(ht,F),Rt,r.thigh,r.shin,[F*(.05+Ht.knee)+F*.03*Y,.35,1]);ht["t"+Tt]=gt,ht["s"+Tt]=Pt,ht["d"+Tt]=dt,ht["e"+Tt]=dt,ht["p"+Tt]=0,ht["y"+Tt]=_t;let zt=T(st.hood,st.bar,et);zt[1]+=.05*Math.sin(Math.PI*et),W.hand=zt;let q=Bt([F*zt[0],zt[1],zt[2]]),pt=T([F*.75,-1,-.3],[F*.35,-1,.1],et);[ht["a"+Tt],ht["f"+Tt]]=h(ht,F,q,pt)}return ht.lo=-mt[1],ht}let K=(W,st,Y)=>e.frame({size:st.unit?1:W.size,off:Y,bank:st.bank,slope:st.slope,yaw:st.yaw,at:st.at}),nt=(W,st,Y)=>e.place(st,K(W,Y,W.pel||u(X.pel,[0,j(W),0])));function rt(W,st){let Y=W.G,et=Q(W),ut=K(W,st),yt=W.size,ht=(D,vt,wt)=>ut.pt(et([D,vt,wt])),At=d/yt,bt=At-M/yt,St={size:yt,radius:d,spin:W.w},Ht=Y.hood[2]-.115,lt=Y.hood[1]-.045;St.bb=ht(0,0,0),St.rear=ht(0,bt,-L),St.front=ht(0,bt,Math.max(_,(d+.27)/yt)),St.seat=ht(0,Y.seat[1],Y.seat[2]),St.nose=ht(0,Y.seat[1]-.005,Y.seat[2]+.16),St.tail=ht(0,Y.seat[1]+.012,Y.seat[2]-.1),St.tailL=ht(.068,Y.seat[1]+.01,Y.seat[2]-.085),St.tailR=ht(-.068,Y.seat[1]+.01,Y.seat[2]-.085),St.seatTop=ht(0,Y.seat[1]*.8,Y.seat[2]*.8),St.headTop=ht(0,lt-.05,Ht-.075),St.headLow=ht(0,lt-.17,Ht-.035),St.stem=ht(0,lt,Ht);for(let[D,vt]of[["L",1],["R",-1]]){let wt=W.hand||Y.hood;St["wrist"+D]=ht(vt*wt[0],wt[1],wt[2]),St["bar"+D]=ht(vt*Y.hood[0],lt,Ht),St["hood"+D]=ht(vt*Y.hood[0],Y.hood[1]-.02,Y.hood[2]+.02),St["lever"+D]=ht(vt*Y.hood[0],Y.hood[1]+.045,Y.hood[2]+.075),St["drop1"+D]=ht(vt*Y.hood[0],Y.hood[1]-.12,Y.hood[2]-.005),St["drop2"+D]=ht(vt*Y.hood[0],Y.hood[1]-.145,Y.hood[2]-.12),St["pad"+D]=ht(vt*Y.pad[0],Y.pad[1]-.035,Y.pad[2]),St["aero"+D]=ht(vt*Y.bar[0],Y.bar[1]-.03,Y.bar[2]+.03),St["tip"+D]=ht(vt*Y.bar[0],Y.bar[1]+.03,Y.bar[2]+.1);let kt=W.ph+(vt>0?.5:0),mt=k(kt,[0,0,0]);St["arm"+D]=ht(vt*.055,mt[1],mt[2]),St["ped"+D]=ht(vt*y,mt[1],mt[2]),St["pedal"+D]=ht(vt*(y+.045),mt[1],mt[2]),St["bb"+D]=ht(vt*.055,0,0)}return St.dir=D=>ut.dir(((vt,wt,kt)=>[D[0]*wt+D[1]*kt,D[1]*wt-D[0]*kt,D[2]])(0,Math.cos(G(W)),Math.sin(G(W)))),St}i.TriBike={create:I,step:O,pose:H,body:nt,parts:rt,GEOM:Z,tune:U,TRUNK:z,STYLE:x,GEAR:b,pitch:R,bend:N,tilt:G},t&&($o.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Ef=un((oA,tl)=>{(function(i){"use strict";let t=typeof tl<"u"&&tl.exports,e=t?br():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:m,add:u,norm:p,loop:g,arm:T,blend:v}=e,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},x=.13,w=U=>U<1.3?o(.4,.61,a((U-.7)/.6,0,1)):.61+(U-1.3)*.596,A=(U,I)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:I||1,st:Object.assign({},h,U)}),E=U=>{U.one||(U.one=1)};function y(U,I,O){let G=Math.max(0,I.v||0)/U.size,j=U.ph;m(U,"v",G,.6,O),m(U,"un",a(I.under||0,0,1),.6,O),m(U,"sp",U.v>.25||I.push>.05||U.one?1:0,.75,O),U.hit="",m(U,"push",I.push==null?a(U.v/1.3,0,1):a(I.push,0,1),.45,O),U.ph+=w(U.v)*U.st.rate*O,U.fp+=O*.55,Math.floor(U.ph)!==Math.floor(j)&&(U.hit="left",U.n++),Math.floor(U.ph+.5)!==Math.floor(j+.5)&&(U.hit="right",U.n++);let Q=U.push>.08||U.one,H=U.up;if((Q||l(U.up)>.22)&&(U.up+=O*o(.42,.72,U.push)),Math.floor(U.up)!==Math.floor(H)&&(U.one=0,Q||(U.up=Math.floor(U.up))),U.kp+=U.un<.5?(U.ph-j)*3:O*o(1.1,2.1,U.push),U.un<.5){let K=U.ph*3-U.kp;U.kp+=(K-Math.round(K))*f(O,.4)}}let d=(r.ua+r.fa)/.475,M=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],L=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],_=[.785,1],b=.875,S=(U,I)=>U<I?U/I*.43:.43+(U-I)/(1-I)*.57,R=(U,I)=>U<.43?U/.43*I:I+(U-.43)/.57*(1-I),k=U=>a(.43-a((U.v-1.3)/.52,0,1)*.13+U.st.glide,.25,.55);function B(U,I,O,G,j,Q){for(let[H,K,nt]of[["L",1,0],["R",-1,.5]]){let rt=s*(I+nt),W=(Q||0)+O*Math.sin(rt),st=Math.pow(.5+.5*Math.cos(rt+.35),1.4),Y=4+G*st,et=W-Y,ut=24+11*Math.cos(rt),yt=j*.6,ht=(At,bt)=>[K*At+Math.sin(yt)*Math.sin(bt*n),-Math.cos(bt*n),Math.cos(yt)*Math.sin(bt*n)];U["t"+H]=p(ht(-.045,W)),U["s"+H]=p(ht(-.03,et)),U["d"+H]=p(ht(-.1,et+ut)),U["e"+H]=p(ht(-.1,et+ut-6)),U["p"+H]=0,U["y"+H]=0}}let N=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function z(U,I){let O=U.st,G=N(),j=k(U),Q=R(b,j),H=a((U.v-.7)/1.1,0,1),K=l(U.ph),nt=0,rt=Math.floor(U.ph);if(O.breath)for(let[yt,ht]of[[1,0],[-1,.5]]){let At=U.ph+ht,bt=Math.floor(At-Q+.5),St=bt*2+(yt<0?-1:0),Ht=O.breath===2?yt===O.side:(St%O.breath+O.breath)%O.breath===0,lt=At-bt-Q+.085;Ht&&(nt+=yt*(1-c((Math.abs(lt)-.055)/.135)))}U.br=Math.abs(nt);let W=(52+9*Math.abs(nt))*O.roll,st=Math.cos(s*(K-Q));G.tw=W*n*st,G.pt=25*n*O.roll*Math.cos(s*(K-Q-.03)),G.hy=nt*88*n,G.br=U.br*.6;let Y=I.sight||0,et=-12-O.head-48*Y,ut=-4-10*Y;G.sp=[0,1,0],G.ch=[0,Math.cos(ut*n),Math.sin(ut*n)],G.hd=p([nt*.03,Math.cos(et*n*(1-.6*U.br)),Math.sin(et*n*(1-.6*U.br))]);for(let[yt,ht,At]of[["L",1,0],["R",-1,.5]]){let bt=S(l(K+At),j),[St,Ht,lt,D,vt,wt]=g(M,bt),kt=e.shoulder(G,ht,[0,o(-.9,.7,c((Ht+.45)/.9)),0]),mt=bt>.4&&bt<.7?1-Math.abs(bt-.55)/.15:0;G["g"+yt]=0,[G["a"+yt],G["f"+yt]]=T(G,ht,u(kt,[ht*St,Ht,lt].map(Qt=>Qt*d)),[ht*D*o(1,O.elbow,mt),vt,wt])}return B(G,U.kp+.12,o(6,10,H)*O.kick,o(17,30,H)*O.kick,G.pt,11),G}function V(U){let I=N(),O=l(U.up),G=Math.sin(s*(O-.42))*o(2,5,U.push),j=-6-16*c((O-.45)/.2)*(1-c((O-.8)/.18));I.sp=[0,Math.cos(G*.6*n),Math.sin(G*.6*n)],I.ch=[0,Math.cos(-G*n),Math.sin(-G*n)],I.hd=[0,Math.cos(j*n),Math.sin(j*n)],I.pt=.05*Math.sin(s*U.kp);for(let[Q,H]of[["L",1],["R",-1]]){let[K,nt,rt,W,st,Y]=g(L,O),et=e.shoulder(I,H,[0,o(-.9,.9,c((nt+.45)/.9)),0]);I["g"+Q]=0,[I["a"+Q],I["f"+Q]]=T(I,H,u(et,[H*K,nt,rt].map(ut=>ut*d)),[H*W,st,Y])}return B(I,U.kp,o(7,14,U.push)*U.st.kick,o(22,46,U.push)*U.st.kick,0,1),I}function X(U){let I=N(),O=U.fp,G=Math.sin(s*O*.4);I.sp=[0,Math.cos(5*n),Math.sin(5*n)],I.ch=[.02*G,Math.cos(3*n),Math.sin(3*n)],I.hd=[0,1,-.03],I.br=.3*G,I.tw=.05*G;for(let[j,Q,H]of[["L",1,0],["R",-1,.08]]){let K=s*(O+H),nt=e.shoulder(I,Q,[0,-.5,0]);I["g"+j]=0,[I["a"+j],I["f"+j]]=T(I,Q,u(nt,[Q*(.19+.11*Math.sin(K)),-.2+.035*Math.cos(K),.27-.06*Math.sin(K)]),[Q*.8,-.6,-.4])}for(let[j,Q,H]of[["L",1,0],["R",-1,.5]]){let K=s*(O*.9+H),nt=34+17*Math.sin(K),rt=50+24*Math.cos(K-.3),W=(st,Y)=>p([Q*st,-Math.cos(Y*n),Math.sin(Y*n)]);I["t"+j]=W(.14,nt),I["s"+j]=W(.02,nt-rt),I["d"+j]=W(.05,nt-rt+42+10*Math.sin(K)),I["e"+j]=I["d"+j],I["p"+j]=0,I["y"+j]=0}return I}function J(U,I){I=I||{};let O=c(U.sp),G=c(U.un),j=null;if(O>0&&G<1&&(j=z(U,I)),O>0&&G>0){let Q=V(U);j=j?v(j,Q,G):Q}if(O<1){let Q=X(U);j=j?v(Q,j,O):Q}return j.lay=O,j}function Z(U,I,O){let G=I.lay==null?1:I.lay,j=c(U.un),Q=o(82*n,o(6.5*n,0,j)+(O.pitch||0),G),H=O.at||[0,0,0],K=O.unit?1:U.size,nt=.008*Math.sin(s*2*U.ph)*G*(1-j),rt=(o(-.62,-x,G)+nt)*K*(1-j)+.015*Math.sin(s*U.fp*.4)*(1-G);return e.place(I,e.frame({size:K,tip:Math.PI/2-Q,yaw:O.yaw,bank:O.bank,at:[H[0],H[1]+rt,H[2]]}))}i.TriSwim={create:A,step:y,pose:J,body:Z,pull:E,rate:w,glide:k,crawl:z,STYLE:h,DEEP:x,REC:_,warp:S,unwarp:R},t&&(tl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Qh=0,Wl=1,Jh=2;var lr=1,jh=2,Ms=3,mi=0,Se=1,Te=2,Fi=0,As=1,Xl=2,Yl=3,ql=4,za=5;var Ni=100,Kh=101,Zh=102,$h=103,tu=104,ka=200,Ha=201,eu=202,nu=203,Ql=204,Jl=205,Ga=206,Va=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,la=0,ca=1,ha=2,us=3,fs=4,ua=5,ds=6,fa=7,jl=0,hu=1,uu=2,Un=0,Kl=1,Zl=2,$l=3,tc=4,ec=5,nc=6,ic=7;var sc=300,$n=301,gi=302,cr=303,hr=304,da=1e3,Dn=1001,pa=1002,be=1003,Wa=1004;var rc=1005;var Xe=1006,fu=1007;var ti=1008;var on=1009,ac=1010,oc=1011,bs=1012,Xa=1013,wn=1014,gn=1015,Tn=1016,Ya=1017,qa=1018,Ui=1020,lc=35902,cc=35899,hc=1021,uc=1022,En=1023,Fn=1026,On=1027,fc=1028,Qa=1029,vi=1030,Ja=1031;var ja=1033,ur=33776,fr=33777,dr=33778,pr=33779,Ka=35840,Za=35841,$a=35842,to=35843,eo=36196,no=37492,io=37496,so=37488,ro=37489,mr=37490,ao=37491,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,vo=37817,xo=37818,yo=37819,_o=37820,Mo=37821,Ao=36492,bo=36494,So=36495,wo=36283,To=36284,gr=36285,Eo=36286;var Vs=2300,ma=2301,aa=2302,Ol=2303,zl=2400,kl=2401,Hl=2402;var du=3200;var dc=0,pu=1,ln="",Ne="srgb",Ws="srgb-linear",Xs="linear",pe="srgb";var oa=7680;var mu=519,gu=512,vu=513,xu=514,pc=515,yu=516,_u=517,mc=518,gc=519,Mu=35044,vc=35048;var xc="300 es",pn=2e3,Ys=2001;function wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Td.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=qs("canvas");return i.style.display="block",i}var Sh={},ps=null;function yc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=bu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=bu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bn(...i){let t=i.join(" ");t in Sh||(Sh[t]=!0,$t(...i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wu={[la]:la,[ha]:ds,[fs]:fs,[us]:ua,[ca]:ca,[ds]:ha,[fa]:fa,[ua]:us},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,ga=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Cd(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var ie=wc,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],m=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],T=r[a+3];if(m!==T||c!==u||l!==p||f!==g){let v=c*u+l*p+f*g+m*T;v<0&&(u=-u,p=-p,g=-g,T=-T,v=-v);let h=1-o;if(v<.9995){let x=Math.acos(v),w=Math.sin(x);h=Math.sin(h*x)/w,o=Math.sin(o*x)/w,c=c*h+u*o,l=l*h+p*o,f=f*h+g*o,m=m*h+T*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+g*o,m=m*h+T*o;let x=1/Math.sqrt(c*c+l*l+f*f+m*m);c*=x,l*=x,f*=x,m*=x}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],m=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+f*m+c*p-l*u,t[e+1]=c*g+f*u+l*m-o*p,t[e+2]=l*g+f*p+o*u-c*m,t[e+3]=f*g-o*m-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),m=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*f*m+l*p*g,this._y=l*p*m-u*f*g,this._z=l*f*g+u*p*m,this._w=l*f*m-u*p*g;break;case"YXZ":this._x=u*f*m+l*p*g,this._y=l*p*m-u*f*g,this._z=l*f*g-u*p*m,this._w=l*f*m+u*p*g;break;case"ZXY":this._x=u*f*m-l*p*g,this._y=l*p*m+u*f*g,this._z=l*f*g+u*p*m,this._w=l*f*m-u*p*g;break;case"ZYX":this._x=u*f*m-l*p*g,this._y=l*p*m+u*f*g,this._z=l*f*g-u*p*m,this._w=l*f*m+u*p*g;break;case"YZX":this._x=u*f*m+l*p*g,this._y=l*p*m+u*f*g,this._z=l*f*g-u*p*m,this._w=l*f*m-u*p*g;break;case"XZY":this._x=u*f*m-l*p*g,this._y=l*p*m-u*f*g,this._z=l*f*g+u*p*m,this._w=l*f*m+u*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],m=e[10],u=n+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*l+a*m-o*f,this.y=n+c*f+o*l-r*m,this.z=s+c*m+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var tt=Tc,vl=new tt,wh=new mn,Ec=class Ec{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],m=n[7],u=n[2],p=n[5],g=n[8],T=s[0],v=s[3],h=s[6],x=s[1],w=s[4],A=s[7],E=s[2],y=s[5],d=s[8];return r[0]=a*T+o*x+c*E,r[3]=a*v+o*w+c*y,r[6]=a*h+o*A+c*d,r[1]=l*T+f*x+m*E,r[4]=l*v+f*w+m*y,r[7]=l*h+f*A+m*d,r[2]=u*T+p*x+g*E,r[5]=u*v+p*w+g*y,r[8]=u*h+p*A+g*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],m=f*a-o*l,u=o*c-f*r,p=l*r-a*c,g=e*m+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/g;return t[0]=m*T,t[1]=(s*l-f*n)*T,t[2]=(o*n-s*a)*T,t[3]=u*T,t[4]=(f*e-s*c)*T,t[5]=(s*r-o*e)*T,t[6]=p*T,t[7]=(n*c-l*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var te=Ec,xl=new te,Th=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ln?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:Xs,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var oe=Id();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=qs("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ld=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yl(s[a].image)):r.push(yl(s[a]))}else r=yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Dd=0,_l=new tt,Ue=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Xe,a=ti,o=En,c=on,l=i.DEFAULT_ANISOTROPY,f=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=vr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case da:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case da:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=sc;Ue.DEFAULT_ANISOTROPY=1;var Cc=class Cc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],m=c[8],u=c[1],p=c[5],g=c[9],T=c[2],v=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(m-T)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+T)<.1&&Math.abs(g+v)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,A=(p+1)/2,E=(h+1)/2,y=(f+u)/4,d=(m+T)/4,M=(g+v)/4;return w>A&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=d/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((v-g)*(v-g)+(m-T)*(m-T)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(m-T)/x,this.z=(u-f)/x,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;var Kt=Cc,xa=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oa=class Oa{constructor(t,e,n,s,r,a,o,c,l,f,m,u,p,g,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,m,u,p,g,T,v)}set(t,e,n,s,r,a,o,c,l,f,m,u,p,g,T,v){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=m,h[14]=u,h[3]=p,h[7]=g,h[11]=T,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*m,g=o*f,T=o*m;e[0]=c*f,e[4]=-c*m,e[8]=l,e[1]=p+g*l,e[5]=u-T*l,e[9]=-o*c,e[2]=T-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,p=c*m,g=l*f,T=l*m;e[0]=u+T*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=p*o-g,e[6]=T+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,p=c*m,g=l*f,T=l*m;e[0]=u-T*o,e[4]=-a*m,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*f,e[9]=T-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,p=a*m,g=o*f,T=o*m;e[0]=c*f,e[4]=g*l-p,e[8]=u*l+T,e[1]=c*m,e[5]=T*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,T=o*l;e[0]=c*f,e[4]=T-u*m,e[8]=g*m+p,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=p*m+g,e[10]=u-T*m}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,T=o*l;e[0]=c*f,e[4]=-m,e[8]=l*f,e[1]=u*m+T,e[5]=a*f,e[9]=p*m-g,e[2]=g*m-p,e[6]=o*f,e[10]=T*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,Fd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),Fr.crossVectors(en,ai),s[0]=ai.x,s[4]=Fr.x,s[8]=en.x,s[1]=ai.y,s[5]=Fr.y,s[9]=en.y,s[2]=ai.z,s[6]=Fr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],m=n[5],u=n[9],p=n[13],g=n[2],T=n[6],v=n[10],h=n[14],x=n[3],w=n[7],A=n[11],E=n[15],y=s[0],d=s[4],M=s[8],L=s[12],_=s[1],b=s[5],S=s[9],R=s[13],k=s[2],B=s[6],N=s[10],z=s[14],V=s[3],X=s[7],J=s[11],Z=s[15];return r[0]=a*y+o*_+c*k+l*V,r[4]=a*d+o*b+c*B+l*X,r[8]=a*M+o*S+c*N+l*J,r[12]=a*L+o*R+c*z+l*Z,r[1]=f*y+m*_+u*k+p*V,r[5]=f*d+m*b+u*B+p*X,r[9]=f*M+m*S+u*N+p*J,r[13]=f*L+m*R+u*z+p*Z,r[2]=g*y+T*_+v*k+h*V,r[6]=g*d+T*b+v*B+h*X,r[10]=g*M+T*S+v*N+h*J,r[14]=g*L+T*R+v*z+h*Z,r[3]=x*y+w*_+A*k+E*V,r[7]=x*d+w*b+A*B+E*X,r[11]=x*M+w*S+A*N+E*J,r[15]=x*L+w*R+A*z+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],m=t[6],u=t[10],p=t[14],g=t[3],T=t[7],v=t[11],h=t[15],x=c*p-l*u,w=o*p-l*m,A=o*u-c*m,E=a*p-l*f,y=a*u-c*f,d=a*m-o*f;return e*(T*x-v*w+h*A)-n*(g*x-v*E+h*y)+s*(g*w-T*E+h*d)-r*(g*A-T*y+v*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],m=t[9],u=t[10],p=t[11],g=t[12],T=t[13],v=t[14],h=t[15],x=e*o-n*a,w=e*c-s*a,A=e*l-r*a,E=n*c-s*o,y=n*l-r*o,d=s*l-r*c,M=f*T-m*g,L=f*v-u*g,_=f*h-p*g,b=m*v-u*T,S=m*h-p*T,R=u*h-p*v,k=x*R-w*S+A*b+E*_-y*L+d*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return t[0]=(o*R-c*S+l*b)*B,t[1]=(s*S-n*R-r*b)*B,t[2]=(T*d-v*y+h*E)*B,t[3]=(u*y-m*d-p*E)*B,t[4]=(c*_-a*R-l*L)*B,t[5]=(e*R-s*_+r*L)*B,t[6]=(v*A-g*d-h*w)*B,t[7]=(f*d-u*A+p*w)*B,t[8]=(a*S-o*_+l*M)*B,t[9]=(n*_-e*S-r*M)*B,t[10]=(g*y-T*A+h*x)*B,t[11]=(m*A-f*y-p*x)*B,t[12]=(o*L-a*b-c*M)*B,t[13]=(e*b-n*L+s*M)*B,t[14]=(T*w-g*E-v*x)*B,t[15]=(f*E-m*w+u*x)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,m=o+o,u=r*l,p=r*f,g=r*m,T=a*f,v=a*m,h=o*m,x=c*l,w=c*f,A=c*m,E=n.x,y=n.y,d=n.z;return s[0]=(1-(T+h))*E,s[1]=(p+A)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-A)*y,s[5]=(1-(u+h))*y,s[6]=(v+x)*y,s[7]=0,s[8]=(g+w)*d,s[9]=(v-x)*d,s[10]=(1-(u+T))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),c=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let l=1/a,f=1/o,m=1/c;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=f,_n.elements[5]*=f,_n.elements[6]*=f,_n.elements[8]*=m,_n.elements[9]*=m,_n.elements[10]*=m,e.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=pn,c=!1){let l=this.elements,f=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,T;if(c)g=r/(a-r),T=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn,c=!1){let l=this.elements,f=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,T;if(c)g=1/(a-r),T=a/(a-r);else if(o===pn)g=-2/(a-r),T=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;var me=Oa,Zi=new tt,_n=new me,Bd=new tt(0,0,0),Fd=new tt(1,1,1),ai=new tt,Fr=new tt,en=new tt,Ch=new me,Rh=new mn,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Ph=new tt,$i=new mn,Yn=new me,Nr=new tt,zs=new tt,Ud=new tt,Od=new mn,Ih=new tt(1,0,0),Lh=new tt(0,1,0),Dh=new tt(0,0,1),Bh={type:"added"},zd={type:"removed"},ts={type:"childadded",child:null},Ml={type:"childremoved",child:null},Al=!0,bl=!0,rn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new hi,n=new mn,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Al,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(zs,Nr,this.up):Yn.lookAt(Nr,zs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Yn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ts.child=t,this.dispatchEvent(ts),ts.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),m=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};rn.DEFAULT_UP=new tt(0,1,0);var Qe=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let T of t.hand.values()){let v=e.getJointPose(T,n),h=this._getHandJoint(l,T);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}let f=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=f.position.distanceTo(m.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Cd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return oe.workingToColorSpace(He.copy(this),t),Math.round(le(He.r*255,0,255))*65536+Math.round(le(He.g*255,0,255))*256+Math.round(le(He.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=f<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ne){oe.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(Ei),Mn.s===0&&(Mn.h=Ei.h),Ei.s===0&&(Ei.h=Mn.h);let n=gl(Mn.h,Ei.h,e),s=gl(Mn.s,Ei.s,e),r=gl(Mn.l,Ei.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new se;se.NAMES=Tu;var js=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new tt,qn=new tt,wl=new tt,Qn=new tt,es=new tt,ns=new tt,Fh=new tt,Tl=new tt,El=new tt,Cl=new tt,Rl=new Kt,Pl=new Kt,Il=new Kt,Ks=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),qn.subVectors(n,e),wl.subVectors(t,e);let a=An.dot(An),o=An.dot(qn),c=An.dot(wl),l=qn.dot(qn),f=qn.dot(wl),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(l*c-o*f)*u,g=(a*f-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),qn.subVectors(t,e),An.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),Tl.subVectors(t,n);let c=es.dot(Tl),l=ns.dot(Tl);if(c<=0&&l<=0)return e.copy(n);El.subVectors(t,s);let f=es.dot(El),m=ns.dot(El);if(f>=0&&m<=f)return e.copy(s);let u=c*m-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(es,a);Cl.subVectors(t,r);let p=es.dot(Cl),g=ns.dot(Cl);if(g>=0&&p<=g)return e.copy(r);let T=p*l-c*g;if(T<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ns,o);let v=f*g-p*m;if(v<=0&&m-f>=0&&p-g>=0)return Fh.subVectors(r,s),o=(m-f)/(m-f+(p-g)),e.copy(s).addScaledVector(Fh,o);let h=1/(v+T+u);return a=T*h,o=u*h,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),is.subVectors(t.a,ks),ss.subVectors(t.b,ks),rs.subVectors(t.c,ks),!Ll(Hd,is,ss,rs,Or)))return!1;oi.subVectors(ss,is),li.subVectors(rs,ss),Ci.subVectors(is,rs);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return Ll(e,is,ss,rs,Or)?(zr.crossVectors(oi,li),e=[zr.x,zr.y,zr.z],Ll(e,is,ss,rs,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],bn=new tt,Ur=new ui,is=new tt,ss=new tt,rs=new tt,oi=new tt,li=new tt,Ci=new tt,ks=new tt,Or=new tt,zr=new tt,Ri=new tt,Hd=[1,0,0,0,1,0,0,0,1];function Ll(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Re=new tt,kr=new ie,Gd=0,we=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}};var Zs=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=new ui,Hs=new tt,Dl=new tt,vs=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Dl)),this.expandByPoint(Hs.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wd=0,dn=new me,Bl=new rn,as=new tt,nn=new ui,Gs=new ui,In=new tt,Hr=new tt,Gr=new tt,Ye=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?$s:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,nn.min),Gr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(nn.min,Gs.min),Gr.addVectors(nn.max,Gs.max),nn.expandByPoint(Hr),nn.expandByPoint(Gr)):(nn.expandByPoint(Gs.min),nn.expandByPoint(Gs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)In.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(t,l),In.add(as)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new tt,c[L]=new tt;let f=new tt,m=new tt,u=new tt,p=new ie,g=new ie,T=new ie,v=new tt,h=new tt;function x(L,_,b){l[L]=l[_]=l[b]=1,f.fromBufferAttribute(n,L),m.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,_),T.fromBufferAttribute(r,b),m.sub(f),u.sub(f),g.sub(p),T.sub(p);let S=1/(g.x*T.y-T.x*g.y);isFinite(S)&&(v.copy(m).multiplyScalar(T.y).addScaledVector(u,-g.y).multiplyScalar(S),h.copy(u).multiplyScalar(g.x).addScaledVector(m,-T.x).multiplyScalar(S),o[L].add(v),o[_].add(v),o[b].add(v),c[L].add(h),c[_].add(h),c[b].add(h))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,_=w.length;L<_;++L){let b=w[L],S=b.start,R=b.count;for(let k=S,B=Math.min(t.count,S+R);k<B;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new tt,E=new tt,y=new tt,d=new tt;function M(L){y.fromBufferAttribute(s,L),d.copy(y);let _=o[L];A.copy(_),A.sub(y.multiplyScalar(y.dot(_))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),E.crossVectors(d,_);let S=E.dot(c[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,S)}for(let L=0,_=n.count;L<_;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,c=new tt,l=new tt,f=new tt,m=new tt;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),T=t.getX(u+1),v=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,v),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,m=o.normalized,u=new l.constructor(c.length*f),p=0,g=0;for(let T=0,v=c.length;T<v;T++){o.isInterleavedBufferAttribute?p=c[T]*o.data.stride+o.offset:p=c[T]*f;for(let h=0;h<f;h++)u[g++]=l[p++]}return new we(u,f,m)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,m=l.length;f<m;f++){let u=l[f],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let m=0,u=l.length;m<u;m++){let p=l[m];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],m=r[l];for(let u=0,p=m.length;u<p;u++)f.push(m[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new tt,Xd=new tt,Yd=new te,Sn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fl.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qd=0,Li=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=As,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=Jl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new tt,Nl=new tt,Vr=new tt,Wr=new tt,_a=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Wr.dot(this.direction),c=-Wr.dot(Vr),l=Wr.lengthSq(),f=Math.abs(1-a*a),m,u,p,g;if(f>0)if(m=a*c-o,u=a*o-c,g=r*f,m>=0)if(u>=-g)if(u<=g){let T=1/f;m*=T,u*=T,p=m*(m+a*u+2*o)+u*(a*m+u+2*c)+l}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;else u<=-g?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+u*(u+2*c)+l):u<=g?(m=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+u*(u+2*c)+l);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Nl).addScaledVector(Vr,u),p}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,c=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,c=(t.min.z-u.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,m=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,T=e.y-a.y,v=e.z-a.z,h=n.x-a.x,x=n.y-a.y,w=n.z-a.z,A=Math.abs(c),E=Math.abs(l),y=Math.abs(f),d,M,L,_,b,S,R,k,B,N,z,V;if(A>=E&&A>=y?(L=c,S=m,B=g,V=h,c>=0?(d=l,M=f,_=u,b=p,R=T,k=v,N=x,z=w):(d=f,M=l,_=p,b=u,R=v,k=T,N=w,z=x)):E>=y?(L=l,S=u,B=T,V=x,l>=0?(d=f,M=c,_=p,b=m,R=v,k=g,N=w,z=h):(d=c,M=f,_=m,b=p,R=g,k=v,N=h,z=w)):(L=f,S=p,B=v,V=w,f>=0?(d=c,M=l,_=m,b=u,R=g,k=T,N=h,z=x):(d=l,M=c,_=u,b=m,R=T,k=g,N=x,z=h)),L===0)return null;let X=d/L,J=M/L,Z=1/L,U=_-X*S,I=b-J*S,O=R-X*B,G=k-J*B,j=N-X*V,Q=z-J*V,H=j*G-Q*O,K=U*Q-I*j,nt=O*I-G*U;if(s){if(H<0||K<0||nt<0)return null}else if((H<0||K<0||nt<0)&&(H>0||K>0||nt>0))return null;let rt=H+K+nt;if(rt===0)return null;let W=Z*(H*S+K*B+nt*V);return(rt>0?W<0:W>0)?null:this.at(W/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ma=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new me,Pi=new _a,Xr=new vs,Uh=new tt,Yr=new tt,qr=new tt,Qr=new tt,Oh=new tt,zh=new tt,kh=new tt,Jr=new ie,jr=new ie,Kr=new ie,Ul=new Kt,Zr=new Kt,Hh=new tt,$r=new tt,Me=class extends rn{constructor(t=new Ye,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Zr.setScalar(0);for(let l=0,f=a.length;l<f;l++){let m=c[l];m!==0&&(Ul.fromBufferAttribute(a[l],e),o?Zr.addScaledVector(Ul,m):Zr.addScaledVector(Ul.sub(n),m))}n.add(Zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Xr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Xr,Uh)===null||Pi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,T=u.length;g<T;g++){let v=u[g],h=a[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let A=x,E=w;A<E;A+=3){let y=o.getX(A),d=o.getX(A+1),M=o.getX(A+2);s=ta(this,h,t,n,l,f,m,y,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),T=Math.min(o.count,p.start+p.count);for(let v=g,h=T;v<h;v+=3){let x=o.getX(v),w=o.getX(v+1),A=o.getX(v+2);s=ta(this,a,t,n,l,f,m,x,w,A),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,T=u.length;g<T;g++){let v=u[g],h=a[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let A=x,E=w;A<E;A+=3){let y=A,d=A+1,M=A+2;s=ta(this,h,t,n,l,f,m,y,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let v=g,h=T;v<h;v+=3){let x=v,w=v+1,A=v+2;s=ta(this,a,t,n,l,f,m,x,w,A),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let c;if(t.side===Se?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===mi,o),c===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:i}}function ta(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Yr),i.getVertexAttribute("position",c,qr),i.getVertexAttribute("position",l,Qr);let f=Qd(i,t,e,n,Yr,qr,Qr,Hh);if(f){let m=new tt;Ks.getBarycoord(Hh,Yr,qr,Qr,m),s&&(i.getVertexAttribute("uv",o,Jr),i.getVertexAttribute("uv",c,jr),i.getVertexAttribute("uv",l,Kr),f.uv=new ie().addScaledVector(Jr,m.x).addScaledVector(jr,m.y).addScaledVector(Kr,m.z)),r&&(i.getVertexAttribute("uv1",o,Jr),i.getVertexAttribute("uv1",c,jr),i.getVertexAttribute("uv1",l,Kr),f.uv1=new ie().addScaledVector(Jr,m.x).addScaledVector(jr,m.y).addScaledVector(Kr,m.z)),a&&(i.getVertexAttribute("normal",o,Oh),i.getVertexAttribute("normal",c,zh),i.getVertexAttribute("normal",l,kh),f.normal=new tt().addScaledVector(Oh,m.x).addScaledVector(zh,m.y).addScaledVector(kh,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new tt,materialIndex:0};Ks.getNormal(Yr,qr,Qr,u.normal),f.face=u,f.barycoord=m}return f}var xs=class extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,c,l=be,f=be,m,u){super(null,a,o,c,l,f,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ii=new vs,Jd=new ie(.5,.5),ea=new tt,Di=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],m=r[5],u=r[6],p=r[7],g=r[8],T=r[9],v=r[10],h=r[11],x=r[12],w=r[13],A=r[14],E=r[15];if(s[0].setComponents(l-a,p-f,h-g,E-x).normalize(),s[1].setComponents(l+a,p+f,h+g,E+x).normalize(),s[2].setComponents(l+o,p+m,h+T,E+w).normalize(),s[3].setComponents(l-o,p-m,h-T,E-w).normalize(),n)s[4].setComponents(c,u,v,A).normalize(),s[5].setComponents(l-c,p-u,h-v,E-A).normalize();else if(s[4].setComponents(l-c,p-u,h-v,E-A).normalize(),e===pn)s[5].setComponents(l+c,p+u,h+v,E+A).normalize();else if(e===Ys)s[5].setComponents(c,u,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=Jd.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new me,Aa=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var er=class extends Ue{constructor(t=[],e=$n,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends Ue{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Ue{constructor(t,e,n=wn,s,r,a,o=be,c=be,l,f=Fn,m=1){if(f!==Fn&&f!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ir=class extends Zn{constructor(t,e=wn,n=$n,s,r,a=be,o=be,c,l=Fn){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sr=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ys=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],m=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(m,2));function g(T,v,h,x,w,A,E,y,d,M,L){let _=A/d,b=E/M,S=A/2,R=E/2,k=y/2,B=d+1,N=M+1,z=0,V=0,X=new tt;for(let J=0;J<N;J++){let Z=J*b-R;for(let U=0;U<B;U++){let I=U*_-S;X[T]=I*x,X[v]=Z*w,X[h]=k,l.push(X.x,X.y,X.z),X[T]=0,X[v]=0,X[h]=y>0?1:-1,f.push(X.x,X.y,X.z),m.push(U/d),m.push(1-J/M),z+=1}}for(let J=0;J<M;J++)for(let Z=0;Z<d;Z++){let U=u+Z+B*J,I=u+Z+B*(J+1),O=u+(Z+1)+B*(J+1),G=u+(Z+1)+B*J;c.push(U,I,G),c.push(I,O,G),V+=6}o.addGroup(p,V,L),p+=V,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,m=t/o,u=e/c,p=[],g=[],T=[],v=[];for(let h=0;h<f;h++){let x=h*u-a;for(let w=0;w<l;w++){let A=w*m-r;g.push(A,-x,0),T.push(0,0,1),v.push(w/o),v.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<o;x++){let w=x+l*h,A=x+l*(h+1),E=x+1+l*(h+1),y=x+1+l*h;p.push(w,A,y),p.push(A,E,y)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(T,3)),this.setAttribute("uv",new Je(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Eu={clone:Oi,merge:Ge},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sa=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=t,o=2*e-n;break;case Hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=t,c=2*n-e;break;case Hl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),T=g*g,v=T*g,h=-u*v+2*u*T-u*g,x=(1+u)*v+(-1.5-2*u)*T+(-.5+u)*g+1,w=(-1-p)*v+(1.5+p)*T+.5*g,A=p*v-p*T;for(let E=0;E!==o;++E)r[E]=h*a[f+E]+x*a[l+E]+w*a[c+E]+A*a[m+E];return r}},Ea=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),m=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*m+a[c+u]*f;return r}},Ca=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ra=class extends fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let g=(n-e)/(s-e),T=1-g;for(let v=0;v!==o;++v)r[v]=a[l+v]*T+a[c+v]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let T=a[l+g],v=a[c+g],h=p*u+g*2,x=m[h],w=m[h+1],A=t*u+g*2,E=f[A],y=f[A+1],d=t0(n,e,x,E,s);r[g]=Cu(d,T,w,y,v)}return r}};function Cu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $d(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function t0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Cu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=$d(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Ol:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ed(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let m=o*n,u=m-n,p=m+n;for(let g=0;g!==n;++g){let T=e[m+g];if(T!==e[u+g]||T!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ma;var di=class extends an{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Vs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="color";var Ia=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var La=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},rr=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Vs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return l.push(f,m),this},this.removeHandler=function(f){let m=l.indexOf(f);return m!==-1&&l.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=l.length;m<u;m+=2){let p=l[m],g=l[m+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ru=new Ba,Fa=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new tt,sa=new mn,Ln=new tt,ar=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ia,sa,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ci=new tt,Yh=new ie,qh=new ie,We=class extends ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,qh),e.subVectors(qh,Yh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Na=class extends ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var or=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ls=-90,cs=1,_s=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new We(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new We(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new We(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new We(ls,cs,t,e);c.layers=this.layers,this.add(c);let l=new We(ls,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ac="\\[\\]\\.:\\/",e0=new RegExp("["+Ac+"]","g"),bc="[^"+Ac+"]",n0="[^"+Ac.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",bc),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),o0=new RegExp("^"+i0+s0+r0+a0+"$"),l0=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Gl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=o0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(e.objectIndex)||ra.includes(s)||ra.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Gl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var Rc=class Rc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rc.prototype.isMatrix2=!0;var Vl=Rc;function Sc(i,t,e,n){let s=c0(n);switch(e){case hc:return i*t;case fc:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case vi:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case uc:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case to:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case $a:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case mr:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case bo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gr:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case on:case ac:return{byteLength:1,components:1};case bs:case oc:case Tn:return{byteLength:2,components:1};case Ya:case qa:return{byteLength:2,components:4};case wn:case Xa:case gn:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){let t=new WeakMap;function e(c,l){let f=c.array,m=c.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,f,m),c.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,f){let m=l.array,u=l.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,m);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let T=u[p],v=u[g];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++p,u[p]=v)}u.length=p+1;for(let g=0,T=u.length;g<T;g++){let v=u[g];i.bufferSubData(f,v.start*m.BYTES_PER_ELEMENT,m,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:A0,begin_vertex:b0,beginnormal_vertex:S0,bsdfs:w0,iridescence_fragment:T0,bumpmap_pars_fragment:E0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:B0,color_vertex:F0,common:N0,defaultnormal_vertex:U0,displacementmap_pars_vertex:O0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:Y0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:sp,envmap_vertex:Q0,fog_vertex:J0,fog_pars_vertex:j0,fog_fragment:K0,fog_pars_fragment:Z0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:fp,lights_fragment_end:dp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:Mp,map_particle_pars_fragment:Ap,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Bp,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:Jp,shadowmap_vertex:jp,shadowmask_pars_fragment:Kp,skinbase_vertex:Zp,skinning_pars_vertex:$p,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:xm,depth_frag:ym,distance_vert:_m,distance_frag:Mm,equirect_vert:Am,equirect_frag:bm,linedashed_vert:Sm,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Em,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Bm,meshphong_frag:Fm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:km,points_frag:Hm,shadow_vert:Gm,shadow_frag:Vm,sprite_vert:Wm,sprite_frag:Xm},_r=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=Xe),new _s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Io=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Me(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$n||t.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lo(i,t,e){return new _r(i,{minFilter:ti,generateMipmaps:t,type:Tn,colorSpace:Ws,depthBuffer:e})}function ws(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Se,blending:Fi,depthTest:!1,depthWrite:!1})}function Pu(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ym=256,Lu=256,qm=512,Lc=class{constructor(t){this._cubeMapGenerator=new Io(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),Ym),o=Math.min(2*a,Lu),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Lo(a,!1,!1),n.texture.minFilter=Xe);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qm());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$n||t.mapping===gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Co(s),Lu),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qm(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},kn={basic:{uniforms:Ge([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ge([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ge([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ge([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ge([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ge([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ge([Ot.points,Ot.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ge([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ge([Ot.common,Ot.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ge([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ge([Ot.sprite,Ot.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ge([Ot.common,Ot.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ge([Ot.lights,Ot.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};kn.physical={uniforms:Ge([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ro={r:0,b:0,g:0},Jm=new me,Zu=new te;Zu.set(-1,0,0,0,1,0,0,0,1);function jm(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,c,l,f=null,m=0,u=null,p=new WeakMap,g=null;function T(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let d=y.mapping;(d===$n||d===gi||d===cr||d===hr)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=v(E):y=t.get(y)}return y}function v(E){let y=E.background,d=p.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(E,d));let M=E.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==M){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Lc(i)),d.renderTarget=g.fromTexture(y,M,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function h(E){let y=!1,d=T(E);d===null?w(a,o):d&&d.isColor&&(w(d,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){let d=T(y);d&&d.isCubeTexture?(l===void 0&&(l=new Me(new ys(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Oi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zu),l.material.toneMapped=oe.getTransfer(d.colorSpace)!==pe,(f!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Me(new Bi(2,2),new Ae({name:"BackgroundMaterial",uniforms:Oi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(d.colorSpace)!==pe,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,y){E.getRGB(Ro,Mc(i)),e.buffers.color.setClear(Ro.r,Ro.g,Ro.b,y,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:h,addToRenderList:x,dispose:A}}function Km(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,S,R,k,B){let N=!1,z=m(b,k,R,S);r!==z&&(r=z,l(r.object)),N=p(b,k,R,B),N&&g(b,k,R,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,A(b,S,R,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function m(b,S,R,k){let B=k.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let z=b.isInstancedMesh===!0?b.id:0,V=N[z];V===void 0&&(V={},N[z]=V);let X=V[R.id];X===void 0&&(X={},V[R.id]=X);let J=X[B];return J===void 0&&(J=u(c()),X[B]=J),J}function u(b){let S=[],R=[],k=[];for(let B=0;B<e;B++)S[B]=0,R[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:k,object:b,attributes:{},index:null}}function p(b,S,R,k){let B=r.attributes,N=S.attributes,z=0,V=R.getAttributes();for(let X in V)if(V[X].location>=0){let Z=B[X],U=N[X];if(U===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),Z===void 0||Z.attribute!==U||U&&Z.data!==U.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(b,S,R,k){let B={},N=S.attributes,z=0,V=R.getAttributes();for(let X in V)if(V[X].location>=0){let Z=N[X];Z===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let U={};U.attribute=Z,Z&&Z.data&&(U.data=Z.data),B[X]=U,z++}r.attributes=B,r.attributesNum=z,r.index=k}function T(){let b=r.newAttributes;for(let S=0,R=b.length;S<R;S++)b[S]=0}function v(b){h(b,0)}function h(b,S){let R=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;R[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),B[b]!==S&&(i.vertexAttribDivisor(b,S),B[b]=S)}function x(){let b=r.newAttributes,S=r.enabledAttributes;for(let R=0,k=S.length;R<k;R++)S[R]!==b[R]&&(i.disableVertexAttribArray(R),S[R]=0)}function w(b,S,R,k,B,N,z){z===!0?i.vertexAttribIPointer(b,S,R,B,N):i.vertexAttribPointer(b,S,R,k,B,N)}function A(b,S,R,k){T();let B=k.attributes,N=R.getAttributes(),z=S.defaultAttributeValues;for(let V in N){let X=N[V];if(X.location>=0){let J=B[V];if(J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let Z=J.normalized,U=J.itemSize,I=t.get(J);if(I===void 0)continue;let O=I.buffer,G=I.type,j=I.bytesPerElement,Q=G===i.INT||G===i.UNSIGNED_INT||J.gpuType===Xa;if(J.isInterleavedBufferAttribute){let H=J.data,K=H.isInterleavedBuffer===!0?H.stride:H.itemSize,nt=J.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)h(X.location+rt,H.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<X.locationSize;rt++)v(X.location+rt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let rt=0;rt<X.locationSize;rt++)w(X.location+rt,U/X.locationSize,G,Z,K*j,(nt+U/X.locationSize*rt)*j,Q)}else{if(J.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)h(X.location+H,J.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let H=0;H<X.locationSize;H++)v(X.location+H);i.bindBuffer(i.ARRAY_BUFFER,O);for(let H=0;H<X.locationSize;H++)w(X.location+H,U/X.locationSize,G,Z,U*j,U/X.locationSize*H*j,Q)}}else if(z!==void 0){let Z=z[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(X.location,Z);break;case 3:i.vertexAttrib3fv(X.location,Z);break;case 4:i.vertexAttrib4fv(X.location,Z);break;default:i.vertexAttrib1fv(X.location,Z)}}}}x()}function E(){L();for(let b in n){let S=n[b];for(let R in S){let k=S[R];for(let B in k){let N=k[B];for(let z in N)f(N[z].object),delete N[z];delete k[B]}}delete n[b]}}function y(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let R in S){let k=S[R];for(let B in k){let N=k[B];for(let z in N)f(N[z].object),delete N[z];delete k[B]}}delete n[b.id]}function d(b){for(let S in n){let R=n[S];for(let k in R){let B=R[k];if(B[b.id]===void 0)continue;let N=B[b.id];for(let z in N)f(N[z].object),delete N[z];delete B[b.id]}}}function M(b){for(let S in n){let R=n[S],k=b.isInstancedMesh===!0?b.id:0,B=R[k];if(B!==void 0){for(let N in B){let z=B[N];for(let V in z)f(z[V].object),delete z[V];delete B[N]}delete R[k],Object.keys(R).length===0&&delete n[S]}}}function L(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:v,disableUnusedAttributes:x}}function Zm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==En&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==on&&d!==gn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&($t("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:T,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:y}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Sn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=f(m,u,0)},this.setState=function(m,u,p){let g=m.clippingPlanes,T=m.clipIntersection,v=m.clipShadows,h=i.get(m);if(!s||g===null||g.length===0||r&&!v)r?f(null):l();else{let x=r?0:n,w=x*4,A=h.clippingState||null;c.value=A,A=f(g,u,w,p);for(let E=0;E!==w;++E)A[E]=e[E];h.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,u,p,g){let T=m!==null?m.length:0,v=null;if(T!==0){if(v=c.value,g!==!0||v===null){let h=p+T*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<h)&&(v=new Float32Array(h));for(let w=0,A=p;w!==T;++w,A+=4)a.copy(m[w]).applyMatrix4(x,o),a.normal.toArray(v,A),v[A+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,v}}var Du=256,eg=3,ng=20,$u=256,tf=16,ig=3,sg=new tt,rg=new se,Do=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Io(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(rg));let v=new _s(n,s,f);return v.position.copy(o),v.update(c,t),c.autoClear=m,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Du,Co(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===gi?this._setSize(t.image.length===0?Du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lo(t,!1,!1),n=Math.log2(t)-eg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ag(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function og(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`)}function lg(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===cr||p===hr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let T=new _r(g.height);return T.fromEquirectangularTexture(i,u),t.set(u,T),u.addEventListener("dispose",l),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===cr||p===hr,T=p===$n||p===gi;if(g||T){let v=e.get(u),h=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Do(i)),v=g?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{let x=u.image;return g&&x&&x.height>0||T&&x&&c(x)?(n===null&&(n=new Do(i)),v=g?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,p){return p===cr?u.mapping=$n:p===hr&&(u.mapping=gi),u}function c(u){let p=0,g=6;for(let T=0;T<g;T++)u[T]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let T=r.get(g);T&&(t.remove(T),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(g){let T=g.attributes;for(let v in T)t.update(T[v],i.ARRAY_BUFFER)}function m(g){let T=g.index,v=g.attributes.position,h=0;if(v===void 0)return;let x=T!==null?T.count:v.count-1,w=v.count>=65535?$s:Zs,A=new w(Math.ceil(x/3)*6,1),E=A.array;if(T!==null){let d=T.array;h=T.version;for(let M=0,L=0;M<x;M+=3){let _=d[M+0],b=d[M+1],S=d[M+2];E[L++]=_,E[L++]=b,E[L++]=b,E[L++]=S,E[L++]=S,E[L++]=_}}else{h=v.version;for(let d=0,M=0;d<x;d+=3){let L=d+0,_=d+1,b=d+2;E[M++]=L,E[M++]=_,E[M++]=_,E[M++]=b,E[M++]=b,E[M++]=L}}A.version=h;let y=r.get(g);y&&t.remove(y),r.set(g,A)}function u(g){let T=r.get(g);if(T){let v=g.index;v!==null&&T.version<v.version&&m(g)}else m(g);return r.get(g)}function p(){for(let g in s){let T=s[g].deref();T!==void 0&&c(T)}}return{get:l,update:f,getWireframeAttribute:u,dispose:p}}function fg(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function l(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*a,p),e.update(u,n,p))}function f(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let T=0;for(let v=0;v<p;v++)T+=u[v];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){let n=new WeakMap,s=new Kt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==m){let L=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),T===!0&&(w=3);let A=o.attributes.position.count*w,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*E*4*m),d=new Qs(y,A,E,m);d.type=gn,d.needsUpdate=!0;let M=w*4;for(let _=0;_<m;_++){let b=v[_],S=h[_],R=x[_],k=A*E*4*_;for(let B=0;B<b.count;B++){let N=B*M;p===!0&&(s.fromBufferAttribute(b,B),y[k+N+0]=s.x,y[k+N+1]=s.y,y[k+N+2]=s.z,y[k+N+3]=0),g===!0&&(s.fromBufferAttribute(S,B),y[k+N+4]=s.x,y[k+N+5]=s.y,y[k+N+6]=s.z,y[k+N+7]=0),T===!0&&(s.fromBufferAttribute(R,B),y[k+N+8]=s.x,y[k+N+9]=s.y,y[k+N+10]=s.z,y[k+N+11]=R.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new ie(A,E)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(i,t,e,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,m=l.geometry,u=t.get(l,m);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var gg={[Kl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[tc]:"ACES_FILMIC_TONE_MAPPING",[nc]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function vg(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Ye;f.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Je([0,2,0,0,2,0],2));let m=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(f,m),p=new Na(-1,1,1,-1,0,1),g=null,T=null,v=!1,h,x=null,w=[],A=!1,E=performance.now();this.setSize=function(y,d){a.setSize(y,d),o!==null&&o.setSize(y,d),c!==null&&c.setSize(y,d);for(let M=0;M<w.length;M++){let L=w[M];L.setSize&&L.setSize(y,d)}},this.setEffects=function(y){w=y,A=w.length>0&&w[0].isRenderPass===!0;let d=a.width,M=a.height;w.length>0&&o===null&&(o=new sn(d,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(d,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(_=>_.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Zn(d,M),r===!0&&(l.format=On,l.type=Ui)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(d,M),L&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(y,d){if(v||y.toneMapping===Un&&w.length===0)return!1;if(x=d,d!==null){let M=d.width,L=d.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return A===!1&&y.setRenderTarget(a),h=y.toneMapping,y.toneMapping=Un,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=h,v=!0;let d=performance.now(),M=(d-E)/1e3;E=d;let L=a,_=o;for(let b=0;b<w.length;b++){let S=w[b];S.enabled!==!1&&(S.render(y,_,L,M),S.needsSwap!==!1&&(L=_,_=_===o?c:o))}if(g!==y.outputColorSpace||T!==y.toneMapping){g=y.outputColorSpace,T=y.toneMapping,m.defines={},oe.getTransfer(g)===pe&&(m.defines.SRGB_TRANSFER="");let b=gg[T];b&&(m.defines[b]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(x),y.render(u,p),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),m.dispose()}}var ef=new Ue,nf=new Zn(1,1),sf=new ir(1),rf=new Qs,af=new ya,of=new er,Bu=[],Fu=[],Nu=new Float32Array(16),Uu=new Float32Array(9),Ou=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fo(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),De(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Uu.set(n),i.uniformMatrix3fv(this.addr,!1,Uu),De(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),De(e,n)}}function wg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function No(i){return i.version===0&&(i.compareFunction=gc,i.needsUpdate=!0),i}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=No(nf):r=ef,e.setTexture2D(t||r,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=No(sf):r=of,e.setTextureCube(t||r,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function Ug(i){switch(i){case 5126:return xg;case 35664:return yg;case 35665:return _g;case 35666:return Mg;case 35674:return Ag;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Qg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function Zg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=No(nf):a=ef;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||af,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=No(sf):a=of;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rf,r[a])}function iv(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Qg;case 5125:return Jg;case 36294:return jg;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function zu(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zu(e,l===void 0?new Dc(o,i,t):new Bc(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Fc(o),zu(e,m)),e=m}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);sv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,av=0;function ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hu=new te;function lv(i){oe._getMatrix(Hu,oe.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Xs:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),o)}else return r}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Kl]:"Linear",[Zl]:"Reinhard",[$l]:"Cineon",[tc]:"ACESFilmic",[nc]:"AgX",[ic]:"Neutral",[ec]:"Custom"};function uv(i,t){let e=hv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new tt;function fv(){oe.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yr(i){return i!==""}function Vu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(gv,vv)}function vv(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(e)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace(xv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _v={[lr]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[gi]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[jl]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bv(e),m=wv(e),u=dv(e),p=pv(r),g=s.createProgram(),T,v,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),v.length>0&&(v+=`
`)):(T=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),v=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?ae.tonemapping_pars_fragment:"",e.toneMapping!==Un?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=Nc(a),a=Vu(a,e),a=Wu(a,e),o=Nc(o),o=Vu(o,e),o=Wu(o,e),a=Xu(a),o=Xu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=h+T+a,w=h+v+o,A=ku(s,s.VERTEX_SHADER,x),E=ku(s,s.FRAGMENT_SHADER,w);s.attachShader(g,A),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(_){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(g)||"",S=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(E)||"",k=b.trim(),B=S.trim(),N=R.trim(),z=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,E);else{let X=Gu(s,A,"vertex"),J=Gu(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+k+`
`+X+`
`+J)}else k!==""?$t("WebGLProgram: Program Info Log:",k):(B===""||N==="")&&(V=!1);V&&(_.diagnostics={runnable:z,programLog:k,vertexShader:{log:B,prefix:T},fragmentShader:{log:N,prefix:v}})}s.deleteShader(A),s.deleteShader(E),d=new Ss(s,g),M=mv(s,g)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,rv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}var Ev=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oc(t),e.set(t,n)),n}},Oc=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Cv(i){return i===vi||i===mr||i===gr}function Rv(i,t,e,n,s,r){let a=new Js,o=new Uc,c=new Set,l=[],f=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function g(d,M,L,_,b,S){let R=_.fog,k=b.geometry,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?_.environment:null,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||B,N),V=u[d.type],X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&$t("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=J!==void 0?J.length:0,U=0;k.morphAttributes.position!==void 0&&(U=1),k.morphAttributes.normal!==void 0&&(U=2),k.morphAttributes.color!==void 0&&(U=3);let I,O,G,j;if(V){let Nt=kn[V];I=Nt.vertexShader,O=Nt.fragmentShader}else{I=d.vertexShader,O=d.fragmentShader;let Nt=o.getVertexShaderStage(d),Vt=o.getFragmentShaderStage(d);o.update(d,Nt,Vt),G=Nt.id,j=Vt.id}let Q=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),K=b.isInstancedMesh===!0,nt=b.isBatchedMesh===!0,rt=!!d.map,W=!!d.matcap,st=!!z,Y=st&&z.isPMREMTexture===!0,et=!!d.aoMap,ut=!!d.lightMap,yt=!!d.bumpMap&&d.wireframe===!1,ht=!!d.normalMap,At=!!d.displacementMap,bt=!!d.emissiveMap,St=!!d.metalnessMap,Ht=!!d.roughnessMap,lt=d.anisotropy>0,D=d.clearcoat>0,vt=d.diffuseRoughness>0,wt=d.dispersion>0,kt=d.retroreflectivity>0,mt=d.iridescence>0,Qt=d.sheen>0,Bt=d.transmission>0,Tt=lt&&!!d.anisotropyMap,F=D&&!!d.clearcoatMap,C=D&&!!d.clearcoatNormalMap,it=D&&!!d.clearcoatRoughnessMap,_t=vt&&!!d.diffuseRoughnessMap,ft=mt&&!!d.iridescenceMap,Ct=mt&&!!d.iridescenceThicknessMap,Rt=Qt&&!!d.sheenColorMap,dt=Qt&&!!d.sheenRoughnessMap,gt=!!d.specularMap,Pt=!!d.specularColorMap,zt=!!d.specularIntensityMap,q=Bt&&!!d.transmissionMap,pt=Bt&&!!d.thicknessMap,Mt=!!d.gradientMap,Et=!!d.alphaMap,Dt=d.alphaTest>0,Ft=!!d.alphaHash,jt=!!d.extensions,xt=Un;d.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(xt=i.toneMapping);let ee=Y?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:V,shaderType:d.type,shaderName:d.name,vertexShader:I,fragmentShader:O,defines:d.defines,customVertexShaderID:G,customFragmentShaderID:j,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:nt,batchingColor:nt&&b._colorsTexture!==null,instancing:K,instancingColor:K&&b.instanceColor!==null,instancingMorph:K&&b.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:rt,matcap:W,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:Y,envMapMaxLod:Y?ee.length-1:null,envMapSize:Y?ee[0].width:null,aoMap:et,lightMap:ut,bumpMap:yt,normalMap:ht,displacementMap:At,emissiveMap:bt,normalMapObjectSpace:ht&&d.normalMapType===pu,normalMapTangentSpace:ht&&d.normalMapType===dc,packedNormalMap:ht&&d.normalMapType===dc&&Cv(d.normalMap.format),metalnessMap:St,roughnessMap:Ht,anisotropy:lt,anisotropyMap:Tt,clearcoat:D,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:it,diffuseRoughness:vt,diffuseRoughnessMap:_t,dispersion:wt,retroreflection:kt,iridescence:mt,iridescenceMap:ft,iridescenceThicknessMap:Ct,sheen:Qt,sheenColorMap:Rt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Pt,specularIntensityMap:zt,transmission:Bt,transmissionMap:q,thicknessMap:pt,gradientMap:Mt,opaque:d.transparent===!1&&d.blending===As&&d.alphaToCoverage===!1,alphaMap:Et,alphaTest:Dt,alphaHash:Ft,combine:d.combine,mapUv:rt&&p(d.map.channel),aoMapUv:et&&p(d.aoMap.channel),lightMapUv:ut&&p(d.lightMap.channel),bumpMapUv:yt&&p(d.bumpMap.channel),normalMapUv:ht&&p(d.normalMap.channel),displacementMapUv:At&&p(d.displacementMap.channel),emissiveMapUv:bt&&p(d.emissiveMap.channel),metalnessMapUv:St&&p(d.metalnessMap.channel),roughnessMapUv:Ht&&p(d.roughnessMap.channel),anisotropyMapUv:Tt&&p(d.anisotropyMap.channel),clearcoatMapUv:F&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(d.sheenRoughnessMap.channel),specularMapUv:gt&&p(d.specularMap.channel),specularColorMapUv:Pt&&p(d.specularColorMap.channel),specularIntensityMapUv:zt&&p(d.specularIntensityMap.channel),transmissionMapUv:q&&p(d.transmissionMap.channel),thicknessMapUv:pt&&p(d.thicknessMap.channel),alphaMapUv:Et&&p(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ht||lt),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!k.attributes.uv&&(rt||Et),fog:!!R,useFog:d.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&ht===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:H,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:U,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:S.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:rt&&d.map.isVideoTexture===!0&&oe.getTransfer(d.map.colorSpace)===pe,decodeVideoTextureEmissive:bt&&d.emissiveMap.isVideoTexture===!0&&oe.getTransfer(d.emissiveMap.colorSpace)===pe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Te,flipSided:d.side===Se,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:jt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&d.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function T(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)M.push(L),M.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(v(M,d),h(M,d)),M.push(d.customProgramCacheKey),M.join()}function v(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function h(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function x(d){let M=u[d.type],L;if(M){let _=kn[M];L=Eu.clone(_.uniforms)}else L=d.uniforms;return L}function w(d,M){let L=f.get(M);return L!==void 0?++L.usedTimes:(L=new Tv(i,M,d,s),l.push(L),f.set(M,L)),L}function A(d){if(--d.usedTimes===0){let M=l.indexOf(d);l[M]=l[l.length-1],l.pop(),f.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:T,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:l,dispose:y}}function Pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,T,v,h){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:v,group:h},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=a(u),x.groupOrder=T,x.renderOrder=u.renderOrder,x.z=v,x.group=h),t++,x}function c(u,p,g,T,v,h,x){x.reversedDepth===!0&&(v=-v);let w=o(u,p,g,T,v,h);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(u,p,g,T,v,h){let x=o(u,p,g,T,v,h);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function f(u,p){e.length>1&&e.sort(u||Iv),n.length>1&&n.sort(p||qu),s.length>1&&s.sort(p||qu)}function m(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:f}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qu,i.set(n,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new se};break;case"SpotLight":e={position:new tt,direction:new tt,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function Bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uv(i){let t=new Dv,e=Bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new me,a=new me;function o(l){let f=0,m=0,u=0,p=0,g=0,T=0,v=0,h=0,x=0,w=0,A=0,E=0,y=0,d=0,M=0,L=0;l.sort(Nv);for(let b=0,S=l.length;b<S;b++){let R=l[b],k=R.color,B=R.intensity,N=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vi?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=k.r*B,m+=k.g*B,u+=k.b*B;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,J=e.get(R);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=z;let Z=X.getViewportCount();for(let U=0;U<Z;U++)n.sunShadowMatrix[T+U]=X.getMatrix(U),n.sunShadowCascade[T+U]=X._cascadeData[U];T+=Z,g++}n.sun[p]=V,p++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,J=e.get(R);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[v]=J,n.directionalShadowMap[v]=z,n.directionalShadowMatrix[v]=R.shadow.matrix,E++}n.directional[v]=V,v++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(k).multiplyScalar(B),V.distance=N,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let X=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,X.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[x]=X.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=z,d++}x++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(k).multiplyScalar(B),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=V,w++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let X=R.shadow,J=e.get(R);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[h]=J,n.pointShadowMap[h]=z,n.pointShadowMatrix[h]=R.shadow.matrix,y++}n.point[h]=V,h++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(B),V.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[A]=V,A++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=u;let _=n.hash;(_.sunLength!==p||_.directionalLength!==v||_.pointLength!==h||_.spotLength!==x||_.rectAreaLength!==w||_.hemiLength!==A||_.numSunShadows!==g||_.numDirectionalShadows!==E||_.numPointShadows!==y||_.numSpotShadows!==d||_.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=v,n.spot.length=x,n.rectArea.length=w,n.point.length=h,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,_.sunLength=p,_.directionalLength=v,_.pointLength=h,_.spotLength=x,_.rectAreaLength=w,_.hemiLength=A,_.numSunShadows=g,_.numDirectionalShadows=E,_.numPointShadows=y,_.numSpotShadows=d,_.numSpotMaps=M,n.version=Fv++)}function c(l,f){let m=0,u=0,p=0,g=0,T=0,v=0,h=f.matrixWorldInverse;for(let x=0,w=l.length;x<w;x++){let A=l[x];if(A.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(A.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),g++}else if(A.isRectAreaLight){let E=n.rectArea[T];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),p++}else if(A.isHemisphereLight){let E=n.hemi[v];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:o,setupView:c,state:n}}function Ju(i){let t=new Uv(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function l(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ov(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ju(i),t.set(s,[o])):r>=a.length?(o=new Ju(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],Gv=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],ju=new me,xr=new tt,Ic=new tt;function Vv(i,t,e){let n=new Di,s=new ie,r=new ie,a=new Kt,o=new Sa,c=new wa,l={},f=e.maxTextureSize,m={[mi]:Se,[Se]:mi,[Te]:Te},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Me(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let h=this.type;this.render=function(y,d,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===jh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let L=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),S=i.state;S.setBlending(Fi),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let R=h!==this.type;R&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=y.length;k<B;k++){let N=y[k],z=N.shadow;if(z===void 0){$t("WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ms){if(N.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:vi,type:Tn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),z.map.texture.name=N.name+".shadowMap",z.map.depthTexture=new Zn(s.x,s.y,gn),z.map.depthTexture.name=N.name+".shadowMapDepth",z.map.depthTexture.format=Fn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=be,z.map.depthTexture.magFilter=be}else N.isPointLight?(z.map=new _r(s.x),z.map.depthTexture=new ir(s.x,wn)):(z.map=new sn(s.x,s.y),z.map.depthTexture=new Zn(s.x,s.y,wn)),z.map.depthTexture.name=N.name+".shadowMap",z.map.depthTexture.format=Fn,this.type===lr?(z.map.depthTexture.compareFunction=X?mc:pc,z.map.depthTexture.minFilter=Xe,z.map.depthTexture.magFilter=Xe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=be,z.map.depthTexture.magFilter=be);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();N.isPointLight!==!0&&z.updateMatrices(N,M);let Z=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let U=0;U<J;U++){let I=z.getCamera(U);if(N.isPointLight){let O=z.camera,G=z.matrix,j=N.distance||O.far;j!==O.far&&(O.far=j,O.updateProjectionMatrix()),xr.setFromMatrixPosition(N.matrixWorld),O.position.copy(xr),Ic.copy(O.position),Ic.add(Hv[U]),O.up.copy(Gv[U]),O.lookAt(Ic),O.updateMatrixWorld(),G.makeTranslation(-xr.x,-xr.y,-xr.z),ju.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ju,O.coordinateSystem,O.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,U),i.clear();else{U===0&&(i.setRenderTarget(z.map),i.clear());let O=z.getViewport(U);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),S.viewport(a)}n=z.getFrustum(U),A(d,M,I,N,Z,this.type)}z.isPointLightShadow!==!0&&this.type===Ms&&x(z,M),z.needsUpdate=!1}h=this.type,v.needsUpdate=!1,i.setRenderTarget(L,_,b)};function x(y,d){let M=t.update(T);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new sn(s.x,s.y,{format:vi,type:Tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,T,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(d,null,M,p,T,null)}function w(y,d,M,L){let _=null,b=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)_=b;else if(_=M.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let S=_.uuid,R=d.uuid,k=l[S];k===void 0&&(k={},l[S]=k);let B=k[R];B===void 0&&(B=_.clone(),k[R]=B,d.addEventListener("dispose",E)),_=B}if(_.visible=d.visible,_.wireframe=d.wireframe,L===Ms?_.side=d.shadowSide!==null?d.shadowSide:d.side:_.side=d.shadowSide!==null?d.shadowSide:m[d.side],_.alphaMap=d.alphaMap,_.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,_.map=d.map,_.clipShadows=d.clipShadows,_.clippingPlanes=d.clippingPlanes,_.clipIntersection=d.clipIntersection,_.displacementMap=d.displacementMap,_.displacementScale=d.displacementScale,_.displacementBias=d.displacementBias,_.wireframeLinewidth=d.wireframeLinewidth,_.linewidth=d.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let S=i.properties.get(_);S.light=M}return _}function A(y,d,M,L,_,b){if(y.visible===!1)return;if(y.layers.test(_)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===Ms)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let k=t.update(y),B=y.material;if(Array.isArray(B)){let N=k.groups;for(let z=0,V=N.length;z<V;z++){let X=N[z],J=B[X.materialIndex];if(J&&J.visible){let Z=w(y,J,L,b);y.onBeforeShadow(i,y,d,M,k,Z,X),i.renderBufferDirect(M,null,k,Z,y,X),y.onAfterShadow(i,y,d,M,k,Z,X)}}}else if(B.visible){let N=w(y,B,L,b);y.onBeforeShadow(i,y,d,M,k,N,null),i.renderBufferDirect(M,null,k,N,y,null),y.onAfterShadow(i,y,d,M,k,N,null)}}let R=y.children;for(let k=0,B=R.length;k<B;k++)A(R[k],d,M,L,_,b)}function E(y){y.target.removeEventListener("dispose",E);for(let M in l){let L=l[M],_=y.target.uuid;_ in L&&(L[_].dispose(),delete L[_])}}}function Wv(i,t){function e(){let q=!1,pt=new Kt,Mt=null,Et=new Kt(0,0,0,0);return{setMask:function(Dt){Mt!==Dt&&!q&&(i.colorMask(Dt,Dt,Dt,Dt),Mt=Dt)},setLocked:function(Dt){q=Dt},setClear:function(Dt,Ft,jt,xt,ee){ee===!0&&(Dt*=xt,Ft*=xt,jt*=xt),pt.set(Dt,Ft,jt,xt),Et.equals(pt)===!1&&(i.clearColor(Dt,Ft,jt,xt),Et.copy(pt))},reset:function(){q=!1,Mt=null,Et.set(-1,0,0,0)}}}function n(){let q=!1,pt=!1,Mt=null,Et=null,Dt=null;return{setReversed:function(Ft){if(pt!==Ft){let jt=t.get("EXT_clip_control");Ft?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ft;let xt=Dt;Dt=null,this.setClear(xt)}},getReversed:function(){return pt},setTest:function(Ft){Ft?H(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ft){Mt!==Ft&&!q&&(i.depthMask(Ft),Mt=Ft)},setFunc:function(Ft){if(pt&&(Ft=wu[Ft]),Et!==Ft){switch(Ft){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case fs:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ds:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ft}},setLocked:function(Ft){q=Ft},setClear:function(Ft){Dt!==Ft&&(Dt=Ft,pt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){q=!1,Mt=null,Et=null,Dt=null,pt=!1}}}function s(){let q=!1,pt=null,Mt=null,Et=null,Dt=null,Ft=null,jt=null,xt=null,ee=null;return{setTest:function(Yt){q||(Yt?H(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Yt){pt!==Yt&&!q&&(i.stencilMask(Yt),pt=Yt)},setFunc:function(Yt,Nt,Vt){(Mt!==Yt||Et!==Nt||Dt!==Vt)&&(i.stencilFunc(Yt,Nt,Vt),Mt=Yt,Et=Nt,Dt=Vt)},setOp:function(Yt,Nt,Vt){(Ft!==Yt||jt!==Nt||xt!==Vt)&&(i.stencilOp(Yt,Nt,Vt),Ft=Yt,jt=Nt,xt=Vt)},setLocked:function(Yt){q=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){q=!1,pt=null,Mt=null,Et=null,Dt=null,Ft=null,jt=null,xt=null,ee=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,f={},m={},u={},p=new WeakMap,g=[],T=null,v=!1,h=null,x=null,w=null,A=null,E=null,y=null,d=null,M=new se(0,0,0),L=0,_=!1,b=null,S=null,R=null,k=null,B=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=V>=2);let J=null,Z={},U=i.getParameter(i.SCISSOR_BOX),I=i.getParameter(i.VIEWPORT),O=new Kt().fromArray(U),G=new Kt().fromArray(I);function j(q,pt,Mt,Et){let Dt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(q,Ft),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Mt;jt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(pt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ft}let Q={};Q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(us),ht(!1),At(Wl),H(i.CULL_FACE),ut(Fi);function H(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function K(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function nt(q,pt){return q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[q]===pt?!1:(i.bindFramebuffer(q,pt),u[q]=pt,!0)}function rt(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),u[q]||null}function W(q,pt){let Mt=g,Et=!1;if(q){Mt=p.get(pt),Mt===void 0&&(Mt=[],p.set(pt,Mt));let Dt=q.textures;if(Mt.length!==Dt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,jt=Dt.length;Ft<jt;Ft++)Mt[Ft]=i.COLOR_ATTACHMENT0+Ft;Mt.length=Dt.length,Et=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(Mt)}function st(q){return T!==q?(i.useProgram(q),T=q,!0):!1}let Y={[Ni]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};Y[$h]=i.MIN,Y[tu]=i.MAX;let et={[ka]:i.ZERO,[Ha]:i.ONE,[eu]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[Ga]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[Va]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(q,pt,Mt,Et,Dt,Ft,jt,xt,ee,Yt){if(q===Fi){v===!0&&(K(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),q!==za){if(q!==h||Yt!==_){if((x!==Ni||E!==Ni)&&(i.blendEquation(i.FUNC_ADD),x=Ni,E=Ni),Yt)switch(q){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",q);break}else switch(q){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",q);break}w=null,A=null,y=null,d=null,M.set(0,0,0),L=0,h=q,_=Yt}return}Dt=Dt||pt,Ft=Ft||Mt,jt=jt||Et,(pt!==x||Dt!==E)&&(i.blendEquationSeparate(Y[pt],Y[Dt]),x=pt,E=Dt),(Mt!==w||Et!==A||Ft!==y||jt!==d)&&(i.blendFuncSeparate(et[Mt],et[Et],et[Ft],et[jt]),w=Mt,A=Et,y=Ft,d=jt),(xt.equals(M)===!1||ee!==L)&&(i.blendColor(xt.r,xt.g,xt.b,ee),M.copy(xt),L=ee),h=q,_=!1}function yt(q,pt){q.side===Te?K(i.CULL_FACE):H(i.CULL_FACE);let Mt=q.side===Se;pt&&(Mt=!Mt),ht(Mt),q.blending===As&&q.transparent===!1?ut(Fi):ut(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Et=q.stencilWrite;o.setTest(Et),Et&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),St(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(q){b!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),b=q)}function At(q){q!==Qh?(H(i.CULL_FACE),q!==S&&(q===Wl?i.cullFace(i.BACK):q===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),S=q}function bt(q){q!==R&&(z&&i.lineWidth(q),R=q)}function St(q,pt,Mt){q?(H(i.POLYGON_OFFSET_FILL),(k!==pt||B!==Mt)&&(k=pt,B=Mt,a.getReversed()&&(pt=-pt,Mt=-Mt),i.polygonOffset(pt,Mt))):K(i.POLYGON_OFFSET_FILL)}function Ht(q){q?H(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function lt(q){q===void 0&&(q=i.TEXTURE0+N-1),J!==q&&(i.activeTexture(q),J=q)}function D(q,pt,Mt){Mt===void 0&&(J===null?Mt=i.TEXTURE0+N-1:Mt=J);let Et=Z[Mt];Et===void 0&&(Et={type:void 0,texture:void 0},Z[Mt]=Et),(Et.type!==q||Et.texture!==pt)&&(J!==Mt&&(i.activeTexture(Mt),J=Mt),i.bindTexture(q,pt||Q[q]),Et.type=q,Et.texture=pt)}function vt(){let q=Z[J];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(q){Zt("WebGLState:",q)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(q){Zt("WebGLState:",q)}}function mt(){try{i.texSubImage2D(...arguments)}catch(q){Zt("WebGLState:",q)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(q){Zt("WebGLState:",q)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Zt("WebGLState:",q)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Zt("WebGLState:",q)}}function F(){try{i.texStorage2D(...arguments)}catch(q){Zt("WebGLState:",q)}}function C(){try{i.texStorage3D(...arguments)}catch(q){Zt("WebGLState:",q)}}function it(){try{i.texImage2D(...arguments)}catch(q){Zt("WebGLState:",q)}}function _t(){try{i.texImage3D(...arguments)}catch(q){Zt("WebGLState:",q)}}function ft(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function Ct(q,pt){m[q]!==pt&&(i.pixelStorei(q,pt),m[q]=pt)}function Rt(q){O.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),O.copy(q))}function dt(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function gt(q,pt){let Mt=l.get(pt);Mt===void 0&&(Mt=new WeakMap,l.set(pt,Mt));let Et=Mt.get(q);Et===void 0&&(Et=i.getUniformBlockIndex(pt,q.name),i.uniformBlockBinding(pt,Et,Et),Mt.set(q,Et))}function Pt(q,pt,Mt){let Dt=l.get(pt).get(q);c[Dt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,Mt),c[Dt]=Mt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},J=null,Z={},u={},c={},p=new WeakMap,g=[],T=null,v=!1,h=null,x=null,w=null,A=null,E=null,y=null,d=null,M=new se(0,0,0),L=0,_=!1,b=null,S=null,R=null,k=null,B=null,O.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:K,bindFramebuffer:nt,getBoundFramebuffer:rt,drawBuffers:W,useProgram:st,setBlending:ut,setMaterial:yt,setFlipSided:ht,setCullFace:At,setLineWidth:bt,setPolygonOffset:St,setScissorTest:Ht,activeTexture:lt,bindTexture:D,unbindTexture:vt,compressedTexImage2D:wt,compressedTexImage3D:kt,texImage2D:it,texImage3D:_t,pixelStorei:Ct,getParameter:ft,updateUBOMapping:gt,uniformBlockBinding:Pt,texStorage2D:F,texStorage3D:C,texSubImage2D:mt,texSubImage3D:Qt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Tt,scissor:Rt,viewport:dt,reset:zt}}function Xv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,f=new WeakMap,m=new Set,u,p=new WeakMap,g=new Set,T=new FinalizationRegistry(F=>g.delete(F)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(F,C){return v?new OffscreenCanvas(F,C):qs("canvas")}function x(F,C,it){let _t=1,ft=Tt(F);if((ft.width>it||ft.height>it)&&(_t=it/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ct=Math.floor(_t*ft.width),Rt=Math.floor(_t*ft.height);u===void 0&&(u=h(Ct,Rt));let dt=C?h(Ct,Rt):u;return dt.width=Ct,dt.height=Rt,dt.getContext("2d").drawImage(F,0,0,Ct,Rt),$t("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ct+"x"+Rt+")."),dt}else return"data"in F&&$t("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),F;return F}function w(F){return F.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function A(F){i.generateMipmap(F)}function E(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,C,it,_t,ft,Ct=!1){if(F!==null){if(i[F]!==void 0)return i[F];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Rt;_t&&(Rt=t.get("EXT_texture_norm16"),Rt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=C;if(C===i.RED&&(it===i.FLOAT&&(dt=i.R32F),it===i.HALF_FLOAT&&(dt=i.R16F),it===i.UNSIGNED_BYTE&&(dt=i.R8),it===i.UNSIGNED_SHORT&&Rt&&(dt=Rt.R16_EXT),it===i.SHORT&&Rt&&(dt=Rt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.R8UI),it===i.UNSIGNED_SHORT&&(dt=i.R16UI),it===i.UNSIGNED_INT&&(dt=i.R32UI),it===i.BYTE&&(dt=i.R8I),it===i.SHORT&&(dt=i.R16I),it===i.INT&&(dt=i.R32I)),C===i.RG&&(it===i.FLOAT&&(dt=i.RG32F),it===i.HALF_FLOAT&&(dt=i.RG16F),it===i.UNSIGNED_BYTE&&(dt=i.RG8),it===i.UNSIGNED_SHORT&&Rt&&(dt=Rt.RG16_EXT),it===i.SHORT&&Rt&&(dt=Rt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RG8UI),it===i.UNSIGNED_SHORT&&(dt=i.RG16UI),it===i.UNSIGNED_INT&&(dt=i.RG32UI),it===i.BYTE&&(dt=i.RG8I),it===i.SHORT&&(dt=i.RG16I),it===i.INT&&(dt=i.RG32I)),C===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),it===i.UNSIGNED_INT&&(dt=i.RGB32UI),it===i.BYTE&&(dt=i.RGB8I),it===i.SHORT&&(dt=i.RGB16I),it===i.INT&&(dt=i.RGB32I)),C===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),it===i.UNSIGNED_INT&&(dt=i.RGBA32UI),it===i.BYTE&&(dt=i.RGBA8I),it===i.SHORT&&(dt=i.RGBA16I),it===i.INT&&(dt=i.RGBA32I)),C===i.RGB&&(it===i.UNSIGNED_SHORT&&Rt&&(dt=Rt.RGB16_EXT),it===i.SHORT&&Rt&&(dt=Rt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),C===i.RGBA){let gt=Ct?Xs:oe.getTransfer(ft);it===i.FLOAT&&(dt=i.RGBA32F),it===i.HALF_FLOAT&&(dt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(dt=gt===pe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Rt&&(dt=Rt.RGBA16_EXT),it===i.SHORT&&Rt&&(dt=Rt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function d(F,C){let it;return F?C===null||C===wn||C===Ui?it=i.DEPTH24_STENCIL8:C===gn?it=i.DEPTH32F_STENCIL8:C===bs&&(it=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wn||C===Ui?it=i.DEPTH_COMPONENT24:C===gn?it=i.DEPTH_COMPONENT32F:C===bs&&(it=i.DEPTH_COMPONENT16),it}function M(F,C){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==be&&F.minFilter!==Xe?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function L(F){let C=new WeakRef(F);n.get(F).__ref=C,g.add(C),T.register(F,C,C)}function _(F){let C=n.get(F).__ref;C!==void 0&&(g.delete(C),T.unregister(C))}function b(F){R(F.target)}function S(F){k(F.target)}function R(F){F.removeEventListener("dispose",b),_(F),N(F),F.isVideoTexture&&f.delete(F),F.isHTMLTexture&&m.delete(F)}function k(F){F.removeEventListener("dispose",S),_(F),V(F)}function B(){for(let F of g){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?k(C):R(C))}g.clear(),m.clear()}function N(F){let C=n.get(F);if(C.__webglInit===void 0)return;let it=F.source,_t=p.get(it);if(_t){let ft=_t[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&z(F),Object.keys(_t).length===0&&p.delete(it)}n.remove(F)}function z(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let it=F.source,_t=p.get(it);delete _t[C.__cacheKey],a.memory.textures--}function V(F){let C=n.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let it=F.depthTexture;if(it&&it.renderTarget===F&&R(it),F.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(C.__webglFramebuffer[ft]))for(let Ct=0;Ct<C.__webglFramebuffer[ft].length;Ct++)i.deleteFramebuffer(C.__webglFramebuffer[ft][Ct]);else i.deleteFramebuffer(C.__webglFramebuffer[ft]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ft])}else{if(Array.isArray(C.__webglFramebuffer))for(let ft=0;ft<C.__webglFramebuffer.length;ft++)i.deleteFramebuffer(C.__webglFramebuffer[ft]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ft=0;ft<C.__webglColorRenderbuffer.length;ft++)C.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ft]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let _t=F.textures;for(let ft=0,Ct=_t.length;ft<Ct;ft++){let Rt=n.get(_t[ft]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(_t[ft])}n.remove(F)}let X=0;function J(){X=0}function Z(){return X}function U(F){X=F}function I(){let F=X;return F>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function O(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function G(F,C){let it=n.get(F);if(F.isVideoTexture&&Qt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&it.__version!==F.version){let _t=F.image;if(_t===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(it,F,C);return}}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+C)}function j(F,C){let it=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){ut(it,F,C);return}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+C)}function Q(F,C){let it=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){ut(it,F,C);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+C)}function H(F,C){let it=n.get(F);if(F.version>0&&it.__version!==F.version){yt(it,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+C)}let K={[da]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},nt={[be]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[fu]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},rt={[gu]:i.NEVER,[gc]:i.ALWAYS,[vu]:i.LESS,[pc]:i.LEQUAL,[xu]:i.EQUAL,[mc]:i.GEQUAL,[yu]:i.GREATER,[_u]:i.NOTEQUAL};function W(F,C){let it=C.magFilter,_t=C.minFilter;if(C.type===gn&&C.format!==Fn&&C.format!==On&&t.has("OES_texture_float_linear")===!1&&((it!==be||_t!==be&&_t!==Wa)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=be,_t=_t!==be&&_t!==Xe&&C.mipmaps.length>0?Wa:be),i.texParameteri(F,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,K[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,nt[it]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,nt[_t]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,rt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===be||C.minFilter!==rc&&C.minFilter!==ti||C.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function st(F,C){let it=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",b),L(C));let _t=C.source,ft=p.get(_t);ft===void 0&&(ft={},p.set(_t,ft));let Ct=O(C);if(Ct!==F.__cacheKey){ft[Ct]===void 0&&(ft[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),ft[Ct].usedTimes++;let Rt=ft[F.__cacheKey];Rt!==void 0&&(ft[F.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(C)),F.__cacheKey=Ct,F.__webglTexture=ft[Ct].texture}return it}function Y(F,C,it){return Math.floor(Math.floor(F/it)/C)}function et(F,C,it,_t){let Ct=F.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,it,_t,C.data);else{Ct.sort((zt,q)=>zt.start-q.start);let Rt=0;for(let zt=1;zt<Ct.length;zt++){let q=Ct[Rt],pt=Ct[zt],Mt=q.start+q.count,Et=Y(pt.start,C.width,4),Dt=Y(q.start,C.width,4);pt.start<=Mt+1&&Et===Dt&&Y(pt.start+pt.count-1,C.width,4)===Et?q.count=Math.max(q.count,pt.start+pt.count-q.start):(++Rt,Ct[Rt]=pt)}Ct.length=Rt+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let zt=0,q=Ct.length;zt<q;zt++){let pt=Ct[zt],Mt=Math.floor(pt.start/4),Et=Math.ceil(pt.count/4),Dt=Mt%C.width,Ft=Math.floor(Mt/C.width),jt=Et,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Ft,jt,xt,it,_t,C.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function ut(F,C,it){let _t=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=st(F,C),Ct=C.source;e.bindTexture(_t,F.__webglTexture,i.TEXTURE0+it);let Rt=n.get(Ct);if(Ct.version!==Rt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let xt=oe.getPrimaries(oe.workingColorSpace),ee=C.colorSpace===ln?null:oe.getPrimaries(C.colorSpace),Yt=C.colorSpace===ln||xt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let gt=x(C.image,!1,s.maxTextureSize);gt=Bt(C,gt);let Pt=r.convert(C.format,C.colorSpace),zt=r.convert(C.type),q=y(C.internalFormat,Pt,zt,C.normalized,C.colorSpace,C.isVideoTexture);W(_t,C);let pt,Mt=C.mipmaps,Et=C.isVideoTexture!==!0,Dt=Rt.__version===void 0||ft===!0,Ft=Ct.dataReady,jt=M(C,gt);if(C.isDepthTexture)q=d(C.format===On,C.type),Dt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,q,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,q,gt.width,gt.height,0,Pt,zt,null));else if(C.isDataTexture)if(Mt.length>0){Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,q,Mt[0].width,Mt[0].height);for(let xt=0,ee=Mt.length;xt<ee;xt++)pt=Mt[xt],Et?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,pt.width,pt.height,Pt,zt,pt.data):e.texImage2D(i.TEXTURE_2D,xt,q,pt.width,pt.height,0,Pt,zt,pt.data);C.generateMipmaps=!1}else Et?(Dt&&e.texStorage2D(i.TEXTURE_2D,jt,q,gt.width,gt.height),Ft&&et(C,gt,Pt,zt)):e.texImage2D(i.TEXTURE_2D,0,q,gt.width,gt.height,0,Pt,zt,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Et&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,q,Mt[0].width,Mt[0].height,gt.depth);for(let xt=0,ee=Mt.length;xt<ee;xt++)if(pt=Mt[xt],C.format!==En)if(Pt!==null)if(Et){if(Ft)if(C.layerUpdates.size>0){let Yt=Sc(pt.width,pt.height,C.format,C.type);for(let Nt of C.layerUpdates){let Vt=pt.data.subarray(Nt*Yt/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Nt,pt.width,pt.height,1,Pt,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,pt.width,pt.height,gt.depth,Pt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,q,pt.width,pt.height,gt.depth,0,pt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,pt.width,pt.height,gt.depth,Pt,zt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,q,pt.width,pt.height,gt.depth,0,Pt,zt,pt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,q,Mt[0].width,Mt[0].height);for(let xt=0,ee=Mt.length;xt<ee;xt++)pt=Mt[xt],C.format!==En?Pt!==null?Et?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,q,pt.width,pt.height,0,pt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,pt.width,pt.height,Pt,zt,pt.data):e.texImage2D(i.TEXTURE_2D,xt,q,pt.width,pt.height,0,Pt,zt,pt.data)}else if(C.isDataArrayTexture)if(Et){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,q,gt.width,gt.height,gt.depth),Ft)if(C.layerUpdates.size>0){let xt=Sc(gt.width,gt.height,C.format,C.type);for(let ee of C.layerUpdates){let Yt=gt.data.subarray(ee*xt/gt.data.BYTES_PER_ELEMENT,(ee+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,gt.width,gt.height,1,Pt,zt,Yt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,zt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,gt.width,gt.height,gt.depth,0,Pt,zt,gt.data);else if(C.isData3DTexture)Et?(Dt&&e.texStorage3D(i.TEXTURE_3D,jt,q,gt.width,gt.height,gt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,zt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,q,gt.width,gt.height,gt.depth,0,Pt,zt,gt.data);else if(C.isFramebufferTexture){if(Dt)if(Et)e.texStorage2D(i.TEXTURE_2D,jt,q,gt.width,gt.height);else{let xt=gt.width,ee=gt.height;for(let Yt=0;Yt<jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,q,xt,ee,0,Pt,zt,null),xt>>=1,ee>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==xt){xt.appendChild(gt),m.add(C),xt.onpaint=Vt=>{let ce=Vt.changedElements;for(let qe of m)ce.includes(qe.image)&&(qe.needsUpdate=!0)},xt.requestPaint();return}let ee;try{ee=xt.getElementImageDefaultSize(gt)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;xt.requestPaint();return}let Yt=Math.ceil(ee.width),Nt=Math.ceil(ee.height);if(Yt===0||Nt===0)return;(Dt||F.__width!==Yt||F.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Yt,F.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Yt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Et&&Dt){let xt=Tt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,jt,q,xt.width,xt.height)}for(let xt=0,ee=Mt.length;xt<ee;xt++)pt=Mt[xt],Et?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Pt,zt,pt):e.texImage2D(i.TEXTURE_2D,xt,q,Pt,zt,pt);C.generateMipmaps=!1}else if(Et){if(Dt){let xt=Tt(gt);e.texStorage2D(i.TEXTURE_2D,jt,q,xt.width,xt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,zt,gt)}else e.texImage2D(i.TEXTURE_2D,0,q,Pt,zt,gt);w(C)&&C.mipmapsAutoUpdate===!0&&A(_t),Rt.__version=Ct.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function yt(F,C,it){if(C.image.length!==6)return;let _t=st(F,C),ft=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+it);let Ct=n.get(ft);if(ft.version!==Ct.__version||_t===!0){e.activeTexture(i.TEXTURE0+it);let Rt=oe.getPrimaries(oe.workingColorSpace),dt=C.colorSpace===ln?null:oe.getPrimaries(C.colorSpace),gt=C.colorSpace===ln||Rt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pt=C.isCompressedTexture||C.image[0].isCompressedTexture,zt=C.image[0]&&C.image[0].isDataTexture,q=[];for(let Nt=0;Nt<6;Nt++)!Pt&&!zt?q[Nt]=x(C.image[Nt],!0,s.maxCubemapSize):q[Nt]=zt?C.image[Nt].image:C.image[Nt],q[Nt]=Bt(C,q[Nt]);let pt=q[0],Mt=r.convert(C.format,C.colorSpace),Et=r.convert(C.type),Dt=y(C.internalFormat,Mt,Et,C.normalized,C.colorSpace),Ft=C.isVideoTexture!==!0,jt=Ct.__version===void 0||_t===!0,xt=ft.dataReady,ee=M(C,pt);W(i.TEXTURE_CUBE_MAP,C);let Yt;if(C.isDepthTexture){if(Dt=d(C.format===On,C.type),jt)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Dt,pt.width,pt.height,0,Mt,Et,null)}else if(Pt){Ft&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Dt,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Yt=q[Nt].mipmaps;for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];C.format!==En?Mt!==null?Ft?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,Mt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,Dt,ce.width,ce.height,0,ce.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,Mt,Et,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,Dt,ce.width,ce.height,0,Mt,Et,ce.data)}}}else{if(Yt=C.mipmaps,Ft&&jt){Yt.length>0&&ee++;let Nt=Tt(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Dt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(zt){Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,q[Nt].width,q[Nt].height,Mt,Et,q[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Dt,q[Nt].width,q[Nt].height,0,Mt,Et,q[Nt].data);for(let Vt=0;Vt<Yt.length;Vt++){let qe=Yt[Vt].image[Nt].image;Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,qe.width,qe.height,Mt,Et,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,Dt,qe.width,qe.height,0,Mt,Et,qe.data)}}else{Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Mt,Et,q[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Dt,Mt,Et,q[Nt]);for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,Mt,Et,ce.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,Dt,Mt,Et,ce.image[Nt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ct.__version=ft.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ht(F,C,it,_t,ft,Ct){let Rt=r.convert(it.format,it.colorSpace),dt=r.convert(it.type),gt=y(it.internalFormat,Rt,dt,it.normalized,it.colorSpace),Pt=n.get(C),zt=n.get(it);if(zt.__renderTarget=C,!Pt.__hasExternalTextures){let q=Math.max(1,C.width>>Ct),pt=Math.max(1,C.height>>Ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ct,gt,q,pt,C.depth,0,Rt,dt,null):e.texImage2D(ft,Ct,gt,q,pt,0,Rt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),mt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,zt.__webglTexture,0,kt(C)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,zt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(F,C,it){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let _t=C.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,Ct=d(C.stencilBuffer,ft),Rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(C),Ct,C.width,C.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(C),Ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,F)}else{let _t=C.textures;for(let ft=0;ft<_t.length;ft++){let Ct=_t[ft],Rt=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),gt=y(Ct.internalFormat,Rt,dt,Ct.normalized,Ct.colorSpace);mt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(C),gt,C.width,C.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(C),gt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,gt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(F,C,it){let _t=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(C.depthTexture);ft.__renderTarget=C;let Ct=_t?C.depthTexture.image[0]:C.depthTexture.image;(!ft.__webglTexture||Ct.width!==C.width||Ct.height!==C.height)&&(Ct.width=C.width,Ct.height=C.height,C.depthTexture.needsUpdate=!0),_t?H(C.depthTexture,0):G(C.depthTexture,0);let Rt=ft.__webglTexture,dt=kt(C),gt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Pt=C.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Fn)mt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,Rt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,Rt,0);else if(C.depthTexture.format===On)mt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,Rt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(F){let C=n.get(F),it=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let _t=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),_t){let ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=_t}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(it)for(let _t=0;_t<6;_t++)bt(C.__webglFramebuffer[_t],F,_t);else F.texture.mipmaps.length>0?bt(C.__webglFramebuffer[0],F,0):bt(C.__webglFramebuffer,F,0);else if(it){C.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[_t]),C.__webglDepthbuffer[_t]===void 0)C.__webglDepthbuffer[_t]=i.createRenderbuffer(),At(C.__webglDepthbuffer[_t],F,!1);else{let ft=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=C.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ct)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),At(C.__webglDepthbuffer,F,!1);else{let ft=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(F,C,it){let _t=n.get(F);C!==void 0&&ht(_t.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&St(F)}function lt(F){let C=F.texture,it=n.get(F),_t=n.get(C);F.addEventListener("dispose",S),L(F);let ft=F.textures,Ct=F.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=C.version,a.memory.textures++),Ct){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(C.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let gt=0;gt<C.mipmaps.length;gt++)it.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else it.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<C.mipmaps.length;dt++)it.__webglFramebuffer[dt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let dt=0,gt=ft.length;dt<gt;dt++){let Pt=n.get(ft[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&mt(F)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let gt=ft[dt];it.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let Pt=r.convert(gt.format,gt.colorSpace),zt=r.convert(gt.type),q=y(gt.internalFormat,Pt,zt,gt.normalized,gt.colorSpace,F.isXRRenderTarget===!0),pt=kt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,q,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),At(it.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),W(i.TEXTURE_CUBE_MAP,C);for(let dt=0;dt<6;dt++)if(C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)ht(it.__webglFramebuffer[dt][gt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else ht(it.__webglFramebuffer[dt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);w(C)?A(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let dt=0,gt=ft.length;dt<gt;dt++){let Pt=ft[dt],zt=n.get(Pt),q=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,zt.__webglTexture),W(q,Pt),ht(it.__webglFramebuffer,F,Pt,i.COLOR_ATTACHMENT0+dt,q,0),w(Pt)&&A(q)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,_t.__webglTexture),W(dt,C),C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)ht(it.__webglFramebuffer[gt],F,C,i.COLOR_ATTACHMENT0,dt,gt);else ht(it.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,dt,0);w(C)?A(dt):C.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&St(F)}function D(F){let C=F.textures;for(let it=0,_t=C.length;it<_t;it++){let ft=C[it];if(w(ft)&&ft.mipmapsAutoUpdate===!0){let Ct=E(F),Rt=n.get(ft).__webglTexture;e.bindTexture(Ct,Rt),A(Ct),e.unbindTexture()}}}let vt=[];function wt(F){if(F.samples>0){if(mt(F)===!1){let C=F.textures,it=F.width,_t=F.height,ft=i.COLOR_BUFFER_BIT,Ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(F),dt=C.length>1;if(dt)for(let Pt=0;Pt<C.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let zt=n.get(C[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,it,_t,0,0,it,_t,ft,i.NEAREST),c===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&vt.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Pt=0;Pt<C.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let zt=n.get(C[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function kt(F){return Math.min(s.maxSamples,F.samples)}function mt(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Qt(F){let C=a.render.frame;f.get(F)!==C&&(f.set(F,C),F.update())}function Bt(F,C){let it=F.colorSpace,_t=F.format,ft=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||it!==Ws&&it!==ln&&(oe.getTransfer(it)===pe?(_t!==En||ft!==on)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",it)),C}function Tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=J,this.getTextureUnits=Z,this.setTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Ht,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=mt,this.dispose=B}function Yv(i,t){function e(n,s=ln){let r,a=oe.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===oc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===hc)return i.ALPHA;if(n===uc)return i.RGB;if(n===En)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===ur||n===fr||n===dr||n===pr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Za||n===$a||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===mr||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===bo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===To||n===gr||n===Eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:qv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,m=null,u=null,p=null,g=null,T=typeof XRWebGLBinding<"u",v=new zc,h={},x=e.getContextAttributes(),w=null,A=null,E=[],y=[],d=new ie,M=null,L=null,_=new We;_.viewport=new Kt;let b=new We;b.viewport=new Kt;let S=[_,b],R=new Ua,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=E[O];return G===void 0&&(G=new gs,E[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=E[O];return G===void 0&&(G=new gs,E[O]=G),G.getGripSpace()},this.getHand=function(O){let G=E[O];return G===void 0&&(G=new gs,E[O]=G),G.getHandSpace()};function N(O){let G=y.indexOf(O.inputSource);if(G===-1)return;let j=E[G];j!==void 0&&(j.update(O.inputSource,O.frame,l||a),j.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let O=0;O<E.length;O++){let G=y[O];G!==null&&(y[O]=null,E[O].disconnect(G))}k=null,B=null,v.reset();for(let O in h)delete h[O];if(t.setRenderTarget(w),p=null,u=null,m=null,s=null,A=null,I.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),L!==null){let O=L.camera;O.fov=L.fov,O.zoom=L.zoom,O.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Q=null,H=null;x.depth&&(H=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?On:Fn,Q=x.stencil?Ui:wn);let K={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new sn(u.textureWidth,u.textureHeight,{format:En,type:on,depthTexture:new Zn(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new sn(p.framebufferWidth,p.framebufferHeight,{format:En,type:on,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),I.setContext(s),I.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(O){for(let G=0;G<O.removed.length;G++){let j=O.removed[G],Q=y.indexOf(j);Q>=0&&(y[Q]=null,E[Q].disconnect(j))}for(let G=0;G<O.added.length;G++){let j=O.added[G],Q=y.indexOf(j);if(Q===-1){for(let K=0;K<E.length;K++)if(K>=y.length){y.push(j),Q=K;break}else if(y[K]===null){y[K]=j,Q=K;break}if(Q===-1)break}let H=E[Q];H&&H.connect(j)}}function X(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let G=O.near,j=O.far;v.texture!==null&&(v.depthNear>0&&(G=v.depthNear),v.depthFar>0&&(j=v.depthFar)),R.near=b.near=_.near=G,R.far=b.far=_.far=j,(k!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),k=R.near,B=R.far),R.layers.mask=O.layers.mask|6,_.layers.mask=R.layers.mask&-5,b.layers.mask=R.layers.mask&-3;let Q=O.parent,H=R.cameras;X(R,Q);for(let K=0;K<H.length;K++)X(H[K],Q);R.projectionMatrix.copy(_.projectionMatrix),R.projectionMatrixInverse.copy(_.projectionMatrixInverse),L===null&&O.isPerspectiveCamera&&(L={camera:O,fov:O.fov,zoom:O.zoom}),J(O,R,Q)};function J(O,G,j){j===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(j.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ga*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(O){return h[O]};let Z=null;function U(O,G){if(f=G.getViewerPose(l||a),g=G,f!==null){let j=f.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Q=!1;j.length!==R.cameras.length&&(R.cameras.length=0,Q=!0);for(let rt=0;rt<j.length;rt++){let W=j[rt],st=null;if(p!==null)st=p.getViewport(W);else{let et=m.getViewSubImage(u,W);st=et.viewport,rt===0&&(t.setRenderTargetTextures(A,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(A))}let Y=S[rt];Y===void 0&&(Y=new We,Y.layers.enable(rt),Y.viewport=new Kt,S[rt]=Y),Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(W.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(st.x,st.y,st.width,st.height),rt===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Q===!0&&R.cameras.push(Y)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let rt=m.getDepthInformation(j[0]);rt&&rt.isValid&&rt.texture&&v.init(rt,s.renderState)}if(H&&H.includes("camera-access")&&T){t.state.unbindTexture(),m=n.getBinding();for(let rt=0;rt<j.length;rt++){let W=j[rt].camera;if(W){let st=h[W];st||(st=new sr,h[W]=st);let Y=m.getCameraImage(W);st.sourceTexture=Y}}}}for(let j=0;j<E.length;j++){let Q=y[j],H=E[j];Q!==null&&H!==void 0&&H.update(Q,G,l||a)}Z&&Z(O,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let I=new Ku;I.setAnimationLoop(U),this.setAnimationLoop=function(O){Z=O},this.dispose=function(){}}},Jv=new me,lf=new te;lf.set(-1,0,0,0,1,0,0,0,1);function jv(i,t){function e(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function n(v,h){h.color.getRGB(v.fogColor.value,Mc(i)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function s(v,h,x,w,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(v,h):h.isMeshLambertMaterial?(r(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(v,h),m(v,h)):h.isMeshPhongMaterial?(r(v,h),f(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(v,h),u(v,h),h.isMeshPhysicalMaterial&&p(v,h,A)):h.isMeshMatcapMaterial?(r(v,h),g(v,h)):h.isMeshDepthMaterial?r(v,h):h.isMeshDistanceMaterial?(r(v,h),T(v,h)):h.isMeshNormalMaterial?r(v,h):h.isLineBasicMaterial?(a(v,h),h.isLineDashedMaterial&&o(v,h)):h.isPointsMaterial?c(v,h,x,w):h.isSpriteMaterial?l(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,e(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,e(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===Se&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,e(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===Se&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,e(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,e(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);let x=t.get(h),w=x.envMap,A=x.envMapRotation;w&&(v.envMap.value=w,v.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(lf),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,v.aoMapTransform))}function a(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,e(h.map,v.mapTransform))}function o(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function c(v,h,x,w){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*x,v.scale.value=w*.5,h.map&&(v.map.value=h.map,e(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function l(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,e(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function f(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function m(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function u(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function p(v,h,x){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Se&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,h){h.matcap&&(v.matcap.value=h.matcap)}function T(v,h){let x=t.get(h).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kv(i,t,e,n){let s={},r={};function a(x,w){let A=w.program;n.uniformBlockBinding(x,A,s[x.id])}function o(x,w){let A=s[x.id];A===void 0&&(g(x),A=c(x),s[x.id]=A,x.addEventListener("dispose",v));let E=w.program;n.updateUBOMapping(x,E);let y=t.render.frame;r[x.id]!==y&&(l(x),r[x.id]=y)}function c(x){let w=i.createBuffer(),A=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(x){let w=s[x.id],A=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,d=A.length;y<d;y++){let M=A[y];if(Array.isArray(M))for(let L=0,_=M.length;L<_;L++)f(M[L],y,L,E);else f(M,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,w,A,E){if(u(x,w,A,E)===!0){let y=x.__offset,d=x.value;if(Array.isArray(d)){let M=0;for(let L=0;L<d.length;L++){let _=d[L],b=T(_,!0);m(_,x.__data,M),M+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function m(x,w,A){typeof x=="number"||typeof x=="boolean"?w[A]=x:x.isMatrix3?(w[A]=x.elements[0],w[A+1]=x.elements[1],w[A+2]=x.elements[2],w[A+3]=0,w[A+4]=x.elements[3],w[A+5]=x.elements[4],w[A+6]=x.elements[5],w[A+7]=0,w[A+8]=x.elements[6],w[A+9]=x.elements[7],w[A+10]=x.elements[8],w[A+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-A),A):x.toArray(w,A)}function u(x,w,A,E){let y=x.value,d=w+"_"+A;if(Array.isArray(y)){E[d]===void 0&&(E[d]=[]);let M=E[d],L=!1;for(let _=0;_<y.length;_++)p(y[_],M,_)===!0&&(L=!0);return L}return p(y,E,d)}function p(x,w,A){if(w[A]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A]=x:ArrayBuffer.isView(x)?w[A]=x.slice():w[A]=x.clone(),!0;{let E=w[A];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return w[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let w=x.uniforms,A=0,E=16;for(let d=0,M=w.length;d<M;d++){let L=Array.isArray(w[d])?w[d]:[w[d]];for(let _=0,b=L.length;_<b;_++){let S=L[_],R=Array.isArray(S.value)?S.value:[S.value],k=Array.isArray(w[d])||Array.isArray(S.value),B=A;for(let z=0,V=R.length;z<V;z++){let X=R[z],J=T(X,k),Z=A%E,U=Z%J.boundary,I=Z+U;A+=U,I!==0&&E-I<J.storage&&(A+=E-I),z===0&&(B=A),A+=J.storage}let N=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new N((A-B)/Float32Array.BYTES_PER_ELEMENT),S.__offset=B}}let y=A%E;return y>0&&(A+=E-y),x.__size=A,x.__cache={},this}function T(x,w){let A={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(A.boundary=4,A.storage=4):x.isVector2?(A.boundary=8,A.storage=8):x.isVector3||x.isColor?(A.boundary=16,A.storage=12):x.isVector4?(A.boundary=16,A.storage=16):x.isMatrix3?(A.boundary=16,A.storage=48):x.isMatrix4?(A.boundary=16,A.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(A.boundary=16,A.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function v(x){let w=x.target;w.removeEventListener("dispose",v),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:h}}var Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function $v(){return zn===null&&(zn=new xs(Zv,16,16,vi,Tn),zn.name="DFG_LUT",zn.minFilter=Xe,zn.magFilter=Xe,zn.wrapS=Dn,zn.wrapT=Dn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var Bo=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=on}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let T=p,v=new Set([ja,Ja,Qa]),h=new Set([on,wn,bs,Ui,Ya,qa]),x=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,d=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1,S=null,R=null,k=null,B=null;this._outputColorSpace=Ne;let N=0,z=0,V=null,X=-1,J=null,Z=new Kt,U=new Kt,I=null,O=new se(0),G=0,j=e.width,Q=e.height,H=1,K=null,nt=null,rt=new Kt(0,0,j,Q),W=new Kt(0,0,j,Q),st=!1,Y=new Di,et=new Aa,ut=!1,yt=!1,ht=new me,At=new tt,bt=new Kt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function lt(){return V===null?H:1}let D=n;function vt(P,$){return e.getContext(P,$)}let wt,kt,mt,Qt,Bt,Tt,F,C,it,_t,ft,Ct,Rt,dt,gt,Pt,zt,q,pt,Mt,Et,Dt,Ft;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),D===null){let $="webgl2";if(D=vt($,P),D===null)throw vt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(P){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Zt("WebGLRenderer: "+P.message),P}function jt(){wt=new hg(D),wt.init(),Et=new Yv(D,wt),kt=new $m(D,wt,t,Et),mt=new Wv(D,wt),kt.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),R=D.createFramebuffer(),k=D.createFramebuffer(),B=D.createFramebuffer(),Qt=new dg(D),Bt=new Pv,Tt=new Xv(D,wt,mt,Bt,kt,Et,Qt),F=new cg(_),C=new f0(D),Dt=new Km(D,C),it=new ug(D,C,Qt,Dt),_t=new mg(D,it,C,Dt,Qt),q=new pg(D,kt,Tt),gt=new tg(Bt),ft=new Rv(_,F,wt,kt,Dt,gt),Ct=new jv(_,Bt),Rt=new Lv,dt=new Ov(wt),zt=new jm(_,F,mt,_t,g,c),Pt=new Vv(_,_t,kt),Ft=new Kv(D,Qt,kt,mt),pt=new Zm(D,wt,Qt),Mt=new fg(D,wt,Qt),Qt.programs=ft.programs,_.capabilities=kt,_.extensions=wt,_.properties=Bt,_.renderLists=Rt,_.shadowMap=Pt,_.state=mt,_.info=Qt}T!==on&&(L=new vg(T,e.width,e.height,o,s,r));let xt=new kc(_,D);this.xr=xt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=wt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=wt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P===void 0||P===H||(H=P,this.setSize(j,Q,!1))},this.getSize=function(P){return P.set(j,Q)},this.setSize=function(P,$,ct=!0){if(xt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}j=P,Q=$,e.width=Math.floor(P*H),e.height=Math.floor($*H),ct===!0&&(e.style.width=P+"px",e.style.height=$+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(j*H,Q*H).floor()},this.setDrawingBufferSize=function(P,$,ct){j=P,Q=$,H=ct,e.width=Math.floor(P*ct),e.height=Math.floor($*ct),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(T===on){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Z)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,$,ct,at){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,$,ct,at),mt.viewport(Z.copy(rt).multiplyScalar(lt()).round())},this.getScissor=function(P){return P.copy(W)},this.setScissor=function(P,$,ct,at){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,$,ct,at),mt.scissor(U.copy(W).multiplyScalar(lt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(P){mt.setScissorTest(st=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,ct=!0){let at=0;if(P){let ot=!1;if(V!==null){let It=V.texture.format;ot=v.has(It)}if(ot){let It=V.texture.type,Gt=h.has(It),Lt=zt.getClearColor(),Ut=zt.getClearAlpha(),qt=Lt.r,Jt=Lt.g,ne=Lt.b;Gt?(x[0]=qt,x[1]=Jt,x[2]=ne,x[3]=Ut,D.clearBufferuiv(D.COLOR,0,x)):(w[0]=qt,w[1]=Jt,w[2]=ne,w[3]=Ut,D.clearBufferiv(D.COLOR,0,w))}else at|=D.COLOR_BUFFER_BIT}$&&(at|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&D.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),S=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),L!==null&&L.dispose(),zt.dispose(),Rt.dispose(),dt.dispose(),Tt.dispose(),Bt.dispose(),F.dispose(),_t.dispose(),it.dispose(),Dt.dispose(),Ft.dispose(),ft.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Yi),xt.removeEventListener("sessionend",qi),Pe.stop()};function ee(P){P.preventDefault(),yc("WebGLRenderer: Context Lost."),b=!0}function Yt(){yc("WebGLRenderer: Context Restored."),b=!1;let P=Qt.autoReset,$=Pt.enabled,ct=Pt.autoUpdate,at=Pt.needsUpdate,ot=Pt.type;jt(),Qt.autoReset=P,Pt.enabled=$,Pt.autoUpdate=ct,Pt.needsUpdate=at,Pt.type=ot}function Nt(P){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Vt(P){let $=P.target;$.removeEventListener("dispose",Vt),ce($)}function ce(P){qe(P),Bt.remove(P)}function qe(P){let $=Bt.get(P).programs;$!==void 0&&($.forEach(function(ct){ft.releaseProgram(ct)}),(P.isShaderMaterial||P.isNodeMaterial)&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,ct,at,ot,It){$===null&&($=St);let Gt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Lt=Os(P,$,ct,at,ot);mt.setMaterial(at,Gt);let Ut=ct.index,qt=1;if(at.wireframe===!0){if(Ut=it.getWireframeAttribute(ct),Ut===void 0)return;qt=2}let Jt=ct.drawRange,ne=ct.attributes.position,Wt=Jt.start*qt,re=(Jt.start+Jt.count)*qt;It!==null&&(Wt=Math.max(Wt,It.start*qt),re=Math.min(re,(It.start+It.count)*qt)),Ut!==null?(Wt=Math.max(Wt,0),re=Math.min(re,Ut.count)):ne!=null&&(Wt=Math.max(Wt,0),re=Math.min(re,ne.count));let _e=re-Wt;if(_e<0||_e===1/0)return;Dt.setup(ot,at,Lt,ct,Ut);let de,ve=pt;if(Ut!==null&&(de=C.get(Ut),ve=Mt,ve.setIndex(de)),ot.isMesh)at.wireframe===!0?(mt.setLineWidth(at.wireframeLinewidth*lt()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(ot.isLine){let Oe=at.linewidth;Oe===void 0&&(Oe=1),mt.setLineWidth(Oe*lt()),ot.isLineSegments?ve.setMode(D.LINES):ot.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else ot.isPoints?ve.setMode(D.POINTS):ot.isSprite&&ve.setMode(D.TRIANGLES);if(ot.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ve.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Oe=ot._multiDrawStarts,Xt=ot._multiDrawCounts,Ve=ot._multiDrawCount,fe=Ut?C.get(Ut).bytesPerElement:1,wi=Bt.get(at).currentProgram.getUniforms();for(let ze=0;ze<Ve;ze++)wi.setValue(D,"_gl_DrawID",ze),ve.render(Oe[ze]/fe,Xt[ze])}else if(ot.isInstancedMesh)ve.renderInstances(Wt,_e,ot.count);else if(ct.isInstancedBufferGeometry){let Oe=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Xt=Math.min(ct.instanceCount,Oe);ve.renderInstances(Wt,_e,Xt)}else ve.render(Wt,_e)};function ue(P,$,ct,at){S!==null&&P.isNodeMaterial&&S.setObject(at,P),ut===!0&&gt.setState(P,ct,!1),P.transparent===!0&&P.side===Te&&P.forceSinglePass===!1?(P.side=Se,P.needsUpdate=!0,Si(P,$,at),P.side=mi,P.needsUpdate=!0,Si(P,$,at),P.side=Te):Si(P,$,at)}this.compile=function(P,$,ct=null){ct===null&&(ct=P),S!==null&&S.renderStart(P,$,ct),y=dt.get(ct),y.init($),M.push(y),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(y.pushLight(ot),ot.castShadow&&y.pushShadow(ot))}),P!==ct&&P.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(y.pushLight(ot),ot.castShadow&&y.pushShadow(ot))}),y.setupLights(),S!==null&&S.updateLights(y.state.lightsArray),yt=this.localClippingEnabled,ut=gt.init(this.clippingPlanes,yt),ut===!0&&gt.setGlobalState(this.clippingPlanes,$),S!==null&&Pt.render(y.state.shadowsArray,ct,$);let at=new Set;return P.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let It=ot.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Lt=It[Gt];ue(Lt,ct,$,ot),at.add(Lt)}else ue(It,ct,$,ot),at.add(It)}),y=M.pop(),S!==null&&S.renderEnd(),at},this.compileAsync=function(P,$,ct=null){let at=this.compile(P,$,ct);return new Promise(ot=>{function It(){if(at.forEach(function(Gt){let Ut=Bt.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&at.delete(Gt)}),at.size===0){ot(P);return}setTimeout(It,10)}wt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ai=null;function Xi(P){Ai&&Ai(P)}function Yi(){Pe.stop()}function qi(){Pe.start()}let Pe=new Ku;Pe.setAnimationLoop(Xi),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(P){Ai=P,xt.setAnimationLoop(P),P===null?Pe.stop():Pe.start()},xt.addEventListener("sessionstart",Yi),xt.addEventListener("sessionend",qi),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S!==null&&S.renderStart(P,$);let ct=xt.enabled===!0&&xt.isPresenting===!0,at=L!==null&&(V===null||ct)&&L.begin(_,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera($),$=xt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,V),y=dt.get(P,M.length),y.init($),y.state.textureUnits=Tt.getTextureUnits(),M.push(y),ht.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?et.setFromArrayCamera($):Y.setFromProjectionMatrix(ht,pn,$.reversedDepth),yt=this.localClippingEnabled,ut=gt.init(this.clippingPlanes,yt),E=Rt.get(P,d.length),E.init(),d.push(E),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Gt=_.xr.getDepthSensingMesh();Gt!==null&&$e(Gt,$,-1/0,_.sortObjects)}$e(P,$,0,_.sortObjects),E.finish(),S!==null&&S.updateLights(y.state.lightsArray),_.sortObjects===!0&&E.sort(K,nt),Ht=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Ht&&zt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),ut===!0&&gt.beginShadows();let ot=y.state.shadowsArray;if(Pt.render(ot,P,$),ut===!0&&gt.endShadows(),(at&&L.hasRenderPass())===!1){let Gt=E.opaque,Lt=E.transmissive;if(y.setupLights(),$.isArrayCamera){let Ut=$.cameras;if(Lt.length>0)for(let qt=0,Jt=Ut.length;qt<Jt;qt++){let ne=Ut[qt];Qi(Gt,Lt,P,ne)}Ht&&zt.render(P);for(let qt=0,Jt=Ut.length;qt<Jt;qt++){let ne=Ut[qt];tn(E,P,ne,ne.viewport)}}else Lt.length>0&&Qi(Gt,Lt,P,$),Ht&&zt.render(P),tn(E,P,$)}V!==null&&z===0&&(Tt.updateMultisampleRenderTarget(V),Tt.updateRenderTargetMipmap(V)),at&&L.end(_),P.isScene===!0&&P.onAfterRender(_,P,$),Dt.resetDefaultState(),X=-1,J=null,M.pop(),M.length>0?(y=M[M.length-1],Tt.setTextureUnits(y.state.textureUnits),ut===!0&&gt.setGlobalState(_.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,S!==null&&S.renderEnd()};function $e(P,$,ct,at){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)ct=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){let Gt=$.isArrayCamera?et:Y;if(!P.frustumCulled||P.intersectsFrustum(Gt)){at&&bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ht);let Lt=_t.update(P),Ut=P.material;Ut.visible&&E.push(P,Lt,Ut,ct,bt.z,null,$)}}else if(P.isMesh||P.isLine||P.isPoints){let Gt=$.isArrayCamera?et:Y;if(!P.frustumCulled||P.intersectsFrustum(Gt)){let Lt=_t.update(P),Ut=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),bt.copy(P.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),bt.copy(Lt.boundingSphere.center)),bt.applyMatrix4(P.matrixWorld).applyMatrix4(ht)),Array.isArray(Ut)){let qt=Lt.groups;for(let Jt=0,ne=qt.length;Jt<ne;Jt++){let Wt=qt[Jt],re=Ut[Wt.materialIndex];re&&re.visible&&E.push(P,Lt,re,ct,bt.z,Wt,$)}}else Ut.visible&&E.push(P,Lt,Ut,ct,bt.z,null,$)}}}let It=P.children;for(let Gt=0,Lt=It.length;Gt<Lt;Gt++)$e(It[Gt],$,ct,at)}function tn(P,$,ct,at){let{opaque:ot,transmissive:It,transparent:Gt}=P;y.setupLightsView(ct),ut===!0&&gt.setGlobalState(_.clippingPlanes,ct),at&&mt.viewport(Z.copy(at)),ot.length>0&&si(ot,$,ct),It.length>0&&si(It,$,ct),Gt.length>0&&si(Gt,$,ct),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Qi(P,$,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[at.id]===void 0){let Wt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[at.id]=new sn(1,1,{generateMipmaps:!0,type:Wt?Tn:on,minFilter:ti,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let It=y.state.transmissionRenderTarget[at.id],Gt=at.viewport||Z;It.setSize(Gt.z*_.transmissionResolutionScale,Gt.w*_.transmissionResolutionScale);let Lt=_.getRenderTarget(),Ut=_.getActiveCubeFace(),qt=_.getActiveMipmapLevel();_.setRenderTarget(It),_.getClearColor(O),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Ht&&zt.render(ct);let Jt=_.toneMapping;_.toneMapping=Un;let ne=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),y.setupLightsView(at),ut===!0&&gt.setGlobalState(_.clippingPlanes,at),si(P,ct,at),Tt.updateMultisampleRenderTarget(It),Tt.updateRenderTargetMipmap(It),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let re=0,_e=$.length;re<_e;re++){let de=$[re],{object:ve,geometry:Oe,material:Xt,group:Ve}=de;if(Xt.side===Te&&ve.layers.test(at.layers)){let fe=Xt.side;Xt.side=Se,Xt.needsUpdate=!0,hn(ve,ct,at,Oe,Xt,Ve),Xt.side=fe,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Tt.updateMultisampleRenderTarget(It),Tt.updateRenderTargetMipmap(It))}_.setRenderTarget(Lt,Ut,qt),_.setClearColor(O,G),ne!==void 0&&(at.viewport=ne),_.toneMapping=Jt}function si(P,$,ct){let at=$.isScene===!0?$.overrideMaterial:null;for(let ot=0,It=P.length;ot<It;ot++){let Gt=P[ot],{object:Lt,geometry:Ut,group:qt}=Gt,Jt=Gt.material;Jt.allowOverride===!0&&at!==null&&(Jt=at),Lt.layers.test(ct.layers)&&hn(Lt,$,ct,Ut,Jt,qt)}}function hn(P,$,ct,at,ot,It){S!==null&&ot.isNodeMaterial&&S.setObject(P,ot),P.onBeforeRender(_,$,ct,at,ot,It),P.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ot.onBeforeRender(_,$,ct,at,P,It),ot.transparent===!0&&ot.side===Te&&ot.forceSinglePass===!1?(ot.side=Se,ot.needsUpdate=!0,_.renderBufferDirect(ct,$,at,ot,P,It),ot.side=mi,ot.needsUpdate=!0,_.renderBufferDirect(ct,$,at,ot,P,It),ot.side=Te):_.renderBufferDirect(ct,$,at,ot,P,It),P.onAfterRender(_,$,ct,at,ot,It)}function bi(P){let $=0;for(let ct of P)ct.texture!==null&&$++;return $}function Si(P,$,ct){$.isScene!==!0&&($=St);let at=Bt.get(P),ot=y.state.lights,It=y.state.shadowsArray,Gt=ot.state.version,Lt=ft.getParameters(P,ot.state,It,$,ct,y.state.lightProbeGridArray),Ut=ft.getProgramCacheKey(Lt),qt=at.programs;at.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,at.fog=$.fog;let Jt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;at.envMap=F.get(P.envMap||at.environment,Jt),at.envMapRotation=at.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",Vt),qt=new Map,at.programs=qt,at.programVariants=new Map);let ne=qt.get(Ut);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===Gt)return Ji(P,Lt),ne}else Lt.uniforms=ft.getUniforms(P),S!==null&&P.isNodeMaterial&&S.build(P,ct,Lt),P.onBeforeCompile(Lt,_),ne=ft.acquireProgram(Lt,Ut),qt.set(Ut,ne),at.uniforms=Lt.uniforms;let Wt=at.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=gt.uniform),Ji(P,Lt),at.needsLights=Dr(P),at.lightsStateVersion=Gt,at.needsLights&&(Wt.ambientLightColor.value=ot.state.ambient,Wt.sunLights.value=ot.state.sun,Wt.sunLightShadows.value=ot.state.sunShadow,Wt.directionalLights.value=ot.state.directional,Wt.directionalLightShadows.value=ot.state.directionalShadow,Wt.spotLights.value=ot.state.spot,Wt.spotLightShadows.value=ot.state.spotShadow,Wt.rectAreaLights.value=ot.state.rectArea,Wt.ltc_1.value=ot.state.rectAreaLTC1,Wt.ltc_2.value=ot.state.rectAreaLTC2,Wt.pointLights.value=ot.state.point,Wt.pointLightShadows.value=ot.state.pointShadow,Wt.hemisphereLights.value=ot.state.hemi,Wt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Wt.sunShadowCascade.value=ot.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ot.state.spotLightMatrix,Wt.spotLightMap.value=ot.state.spotLightMap,Wt.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=bi(y.state.lightProbeGridArray),at.currentProgram=ne,at.uniformsList=null,ne}function Us(P,$,ct,at,ot){let It=Bt.get(P),Gt=It.currentProgram.id+","+at+","+ot,Lt=It.programVariants.get(Gt);return Lt===void 0?(Lt=Si(P,$,ct),It.programVariants.set(Gt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=at,It.toneMapping=ot),Lt}function Xn(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=Ss.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Ji(P,$){let ct=Bt.get(P);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Os(P,$,ct,at,ot){$.isScene!==!0&&($=St),Tt.resetTextureUnits();let It=$.fog,Gt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?$.environment:null,Lt=V===null?_.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:oe.workingColorSpace,Ut=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,qt=F.get(at.envMap||Gt,Ut),Jt=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ne=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Wt=!!ct.morphAttributes.position,re=!!ct.morphAttributes.normal,_e=!!ct.morphAttributes.color,de=Un;at.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(de=_.toneMapping);let ve=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Oe=ve!==void 0?ve.length:0,Xt=Bt.get(at),Ve=y.state.lights;if(ut===!0&&(yt===!0||P!==J)){let xe=P===J&&at.id===X;gt.setState(at,P,xe)}let fe=!1,wi=!1;at.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Ve.state.version||ot.isBatchedMesh&&Xt.batching===!1||!ot.isBatchedMesh&&Xt.batching===!0||ot.isBatchedMesh&&Xt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Xt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||ot.isInstancedMesh&&Xt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Xt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Xt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Xt.instancingMorph===!1&&ot.morphTexture!==null||Xt.envMap!==qt||at.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==ne||Xt.morphTargets!==Wt||Xt.morphNormals!==re||Xt.morphColors!==_e||Xt.morphTargetsCount!==Oe||Xt.numLightProbeGrids!==bi(y.state.lightProbeGridArray)?fe=!0:(Xt.outputColorSpace!==Lt||Xt.toneMapping!==de)&&(wi=!0):(fe=!0,Xt.__version=at.version);let ze=Xt.currentProgram;(fe===!0||wi===!0)&&(ze=wi===!0?Us(at,$,ot,Lt,de):Si(at,$,ot),S&&at.isNodeMaterial&&S.onUpdateProgram(at,ze,Xt));let Br=!1,ri=!1,Ti=!1,he=ze.getUniforms(),Be=Xt.uniforms;if(mt.useProgram(ze.program)&&(Br=!0,ri=!0,Ti=!0),at.id!==X&&(X=at.id,ri=!0),Br||J!==P){mt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),he.setValue(D,"projectionMatrix",P.projectionMatrix),he.setValue(D,"viewMatrix",P.matrixWorldInverse);let Ie=he.map.cameraPosition;Ie!==void 0&&Ie.setValue(D,At.setFromMatrixPosition(P.matrixWorld)),kt.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&he.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,ri=!0,Ti=!0)}if(Xt.needsLights&&(Ve.state.sunShadowMap.length>0&&he.setValue(D,"sunShadowMap",Ve.state.sunShadowMap,Tt),Ve.state.directionalShadowMap.length>0&&he.setValue(D,"directionalShadowMap",Ve.state.directionalShadowMap,Tt),Ve.state.spotShadowMap.length>0&&he.setValue(D,"spotShadowMap",Ve.state.spotShadowMap,Tt),Ve.state.pointShadowMap.length>0&&he.setValue(D,"pointShadowMap",Ve.state.pointShadowMap,Tt)),ot.isSkinnedMesh){he.setOptional(D,ot,"bindMatrix"),he.setOptional(D,ot,"bindMatrixInverse");let xe=ot.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),he.setValue(D,"boneTexture",xe.boneTexture,Tt))}ot.isBatchedMesh&&(he.setOptional(D,ot,"batchingTexture"),he.setValue(D,"batchingTexture",ot._matricesTexture,Tt),he.setOptional(D,ot,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",ot._indirectTexture,Tt),he.setOptional(D,ot,"batchingColorTexture"),ot._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",ot._colorsTexture,Tt));let yn=ct.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&q.update(ot,ct,ze),(ri||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,he.setValue(D,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&$.environment!==null&&(Be.envMapIntensity.value=$.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=$v()),ri){if(he.setValue(D,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&ji(Be,Ti),It&&at.fog===!0&&Ct.refreshFogUniforms(Be,It),Ct.refreshMaterialUniforms(Be,at,H,Q,y.state.transmissionRenderTarget[P.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let xe=A,Ie=0;for(let Pn of y.state.lightProbeGridArray)Pn.texture!==null&&(xe.textures[Ie]=Pn.texture,xe.min[Ie]=Pn.boundingBox.min,xe.max[Ie]=Pn.boundingBox.max,xe.resolution[Ie]=Pn.resolution,xe.intensity[Ie]=Pn.intensity,Ie++);for(let Pn in xe)xe[Pn].length=Ie;Be.probesSH.value=xe.textures,Be.probesMin.value=xe.min,Be.probesMax.value=xe.max,Be.probesResolution.value=xe.resolution,Be.probesIntensity.value=xe.intensity}Ss.upload(D,Xn(Xt),Be,Tt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ss.upload(D,Xn(Xt),Be,Tt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&he.setValue(D,"center",ot.center),he.setValue(D,"modelViewMatrix",ot.modelViewMatrix),he.setValue(D,"normalMatrix",ot.normalMatrix),he.setValue(D,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let xe=at.uniformsGroups;for(let Ie=0,Pn=xe.length;Ie<Pn;Ie++){let Mh=xe[Ie];Ft.update(Mh,ze),Ft.bind(Mh,ze)}}return ze}function ji(P,$){P.ambientLightColor.needsUpdate=$,P.sunLights.needsUpdate=$,P.sunLightShadows.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Dr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,$,ct){let at=Bt.get(P);at.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Bt.get(P.texture).__webglTexture=$,Bt.get(P.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let ct=Bt.get(P);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,ct=0){V=P,N=$,z=ct;let at=null,ot=!1,It=!1;if(P){let Lt=Bt.get(P);if(Lt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(D.FRAMEBUFFER,Lt.__webglFramebuffer),Z.copy(P.viewport),U.copy(P.scissor),I=P.scissorTest,mt.viewport(Z),mt.scissor(U),mt.setScissorTest(I),X=-1;return}else if(Lt.__webglFramebuffer===void 0)Tt.setupRenderTarget(P);else if(Lt.__hasExternalTextures)Tt.rebindTextures(P,Bt.get(P.texture).__webglTexture,Bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Jt=P.depthTexture;if(Lt.__boundDepthTexture!==Jt){if(Jt!==null&&Bt.has(Jt)&&(P.width!==Jt.image.width||P.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(P)}}let Ut=P.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(It=!0);let qt=Bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[$])?at=qt[$][ct]:at=qt[$],ot=!0):P.samples>0&&Tt.useMultisampledRTT(P)===!1?at=Bt.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?at=qt[ct]:at=qt,Z.copy(P.viewport),U.copy(P.scissor),I=P.scissorTest}else Z.copy(rt).multiplyScalar(H).round(),U.copy(W).multiplyScalar(H).round(),I=st;if(ct!==0&&(at=R),mt.bindFramebuffer(D.FRAMEBUFFER,at)&&mt.drawBuffers(P,at),mt.viewport(Z),mt.scissor(U),mt.setScissorTest(I),ot){let Lt=Bt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,Lt.__webglTexture,ct)}else if(It){let Lt=$;for(let Ut=0;Ut<P.textures.length;Ut++){let qt=Bt.get(P.textures[Ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ut,qt.__webglTexture,ct,Lt)}}else if(P!==null&&ct!==0){let Lt=Bt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,ct)}X=-1};function Ee(P){let $=Bt.get(P);return($.__readFormat!==P.format||$.__readType!==P.type)&&($.__readFormat=P.format,$.__readType=P.type,$.__formatReadable=kt.textureFormatReadable(P.format),$.__typeReadable=kt.textureTypeReadable(P.type)),$}this.readRenderTargetPixels=function(P,$,ct,at,ot,It,Gt,Lt=0){if(!(P&&P.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let qt=mt.getBoundFramebuffer(D.READ_FRAMEBUFFER);mt.bindFramebuffer(D.READ_FRAMEBUFFER,Ut);try{let Jt=P.textures[Lt],ne=Jt.format,Wt=Jt.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let re=Ee(Jt);if(re.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-at&&ct>=0&&ct<=P.height-ot&&D.readPixels($,ct,at,ot,Et.convert(ne),Et.convert(Wt),It)}finally{mt.bindFramebuffer(D.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,$,ct,at,ot,It,Gt,Lt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if($>=0&&$<=P.width-at&&ct>=0&&ct<=P.height-ot){let qt=mt.getBoundFramebuffer(D.READ_FRAMEBUFFER);mt.bindFramebuffer(D.READ_FRAMEBUFFER,Ut);let Jt=P.textures[Lt],ne=Jt.format,Wt=Jt.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let re=Ee(Jt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.bufferData(D.PIXEL_PACK_BUFFER,It.byteLength,D.STREAM_READ),D.readPixels($,ct,at,ot,Et.convert(ne),Et.convert(Wt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(D.READ_FRAMEBUFFER,qt);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Su(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,It),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(_e),D.deleteSync(de),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,ct=0){let at=Math.pow(2,-ct),ot=Math.floor(P.image.width*at),It=Math.floor(P.image.height*at),Gt=$!==null?$.x:0,Lt=$!==null?$.y:0;Tt.setTexture2D(P,0),mt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ct,0,0,Gt,Lt,ot,It),mt.unbindTexture()},this.copyTextureToTexture=function(P,$,ct=null,at=null,ot=0,It=0){let Gt,Lt,Ut,qt,Jt,ne,Wt,re,_e,de=P.isCompressedTexture?P.mipmaps[It]:P.image;if(ct!==null)Gt=ct.max.x-ct.min.x,Lt=ct.max.y-ct.min.y,Ut=ct.isBox3?ct.max.z-ct.min.z:1,qt=ct.min.x,Jt=ct.min.y,ne=ct.isBox3?ct.min.z:0;else{let he=Math.pow(2,-ot);Gt=Math.floor(P.width*he),Lt=Math.floor(P.height*he),P.isDataArrayTexture?Ut=de.depth:P.isData3DTexture?Ut=Math.floor(de.depth*he):Ut=1,qt=0,Jt=0,ne=0}at!==null?(Wt=at.x,re=at.y,_e=at.z):(Wt=0,re=0,_e=0);let ve=Et.convert($.format),Oe=Et.convert($.type),Xt;$.isData3DTexture?(Tt.setTexture3D($,0),Xt=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Tt.setTexture2DArray($,0),Xt=D.TEXTURE_2D_ARRAY):(Tt.setTexture2D($,0),Xt=D.TEXTURE_2D),mt.activeTexture(D.TEXTURE0),mt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),mt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),mt.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);let Ve=mt.getParameter(D.UNPACK_ROW_LENGTH),fe=mt.getParameter(D.UNPACK_IMAGE_HEIGHT),wi=mt.getParameter(D.UNPACK_SKIP_PIXELS),ze=mt.getParameter(D.UNPACK_SKIP_ROWS),Br=mt.getParameter(D.UNPACK_SKIP_IMAGES);mt.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),mt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),mt.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),mt.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(D.UNPACK_SKIP_IMAGES,ne);let ri=P.isDataArrayTexture||P.isData3DTexture,Ti=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let he=Bt.get(P),Be=Bt.get($),yn=Bt.get(he.__renderTarget),xe=Bt.get(Be.__renderTarget);mt.bindFramebuffer(D.READ_FRAMEBUFFER,yn.__webglFramebuffer),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ie=0;Ie<Ut;Ie++)ri&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(P).__webglTexture,ot,ne+Ie),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get($).__webglTexture,It,_e+Ie)),D.blitFramebuffer(qt,Jt,qt+Gt,Jt+Lt,Wt,re,Wt+Gt,re+Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ot!==0||P.isRenderTargetTexture||Bt.has(P)){let he=Bt.get(P),Be=Bt.get($);mt.bindFramebuffer(D.READ_FRAMEBUFFER,k),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let yn=0;yn<Ut;yn++)ri?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,he.__webglTexture,ot,ne+yn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,he.__webglTexture,ot),Ti?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,It,_e+yn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,It),ot!==0?D.blitFramebuffer(qt,Jt,qt+Gt,Jt+Lt,Wt,re,Wt+Gt,re+Lt,D.COLOR_BUFFER_BIT,D.NEAREST):Ti?D.copyTexSubImage3D(Xt,It,Wt,re,_e+yn,qt,Jt,Gt,Lt):D.copyTexSubImage2D(Xt,It,Wt,re,qt,Jt,Gt,Lt);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ti?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Xt,It,Wt,re,_e,Gt,Lt,Ut,ve,Oe,de.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,It,Wt,re,_e,de.width,de.height,Ut,ve,de.data):D.texSubImage3D(Xt,It,Wt,re,_e,Gt,Lt,Ut,ve,Oe,de):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,It,Wt,re,Gt,Lt,ve,Oe,de.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,It,Wt,re,de.width,de.height,ve,de.data):D.texSubImage2D(D.TEXTURE_2D,It,Wt,re,Gt,Lt,ve,Oe,de);mt.pixelStorei(D.UNPACK_ROW_LENGTH,Ve),mt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe),mt.pixelStorei(D.UNPACK_SKIP_PIXELS,wi),mt.pixelStorei(D.UNPACK_SKIP_ROWS,ze),mt.pixelStorei(D.UNPACK_SKIP_IMAGES,Br),It===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&D.generateMipmap(Xt),mt.unbindTexture()},this.initRenderTarget=function(P){Bt.get(P).__webglFramebuffer===void 0&&Tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Tt.setTextureCube(P,0):P.isData3DTexture?Tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Tt.setTexture2DArray(P,0):Tt.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){N=0,z=0,V=null,mt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Es=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Mr=(i,t,e)=>({value:new tt(i,t,e)}),cf=new xs(new Uint8Array([255,255,255,255]),1,1);cf.needsUpdate=!0;var hf={uT:{value:0},uRes:{value:new ie(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new se},uTop:{value:new se},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Mr(.4,.8,.45),uSunC:Mr(.6,.6,.6),uSkyC:Mr(.5,.5,.5),uGndC:Mr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Kt(0,-999,0,0))},uLampC:Mr(1,.72,.4),uSh:{value:cf},uShM:{value:new me},uShOn:{value:0}},zi=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Fe=hf;var t1="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var e1=()=>new Ae({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},hf),side:Te,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${t1}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Es?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Uo=class{constructor(t){this.max=t;let e=this.geo=new or;e.setAttribute("position",new Je([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new tr(new Float32Array(t*s),s);r.setUsage(vc),e.setAttribute(n,r)}this.mesh=new Me(e,e1()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};var AA=fn(zo()),bA=fn(uf()),SA=fn(ff()),wA=fn(df()),TA=fn(pf()),EA=fn(mf()),CA=fn(gf());var Yo=i=>new tt(i[0],i[1],i[2]),cn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new me().makeBasis(o,c,new tt().crossVectors(o,c))};return new mn().setFromRotationMatrix(s(Yo(e),Yo(n)).multiply(s(Yo(i),Yo(t)).transpose()))};function vf(i){let t=i.humanoid,e=x=>t.getNormalizedBoneNode(x),n=x=>t.getRawBoneNode(x),s=x=>x.getWorldPosition(new tt);i.scene.updateMatrixWorld(!0);let r={};for(let x of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[x]=s(n(x));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),c={},l=(x,w,A)=>{c[x]=w;let E=e(x);E&&E.quaternion.copy(A?c[A].clone().invert().multiply(w):w)},f=[1,0,0],m=[0,1,0],u=[0,0,1],p=x=>x.map(w=>-w),g=(x,w,A)=>x.map((E,y)=>E+(w[y]-E)*A),T=(x,w)=>x.map((A,E)=>A-w[E]),v=(x,w)=>[x[1]*w[2]-x[2]*w[1],x[2]*w[0]-x[0]*w[2],x[0]*w[1]-x[1]*w[0]];function h(x,w){l("hips",cn(m,f,x.up,x.left)),l("spine",cn(m,f,g(x.up,x.cu,.4),g(x.left,x.cl,.35)),"hips"),l("chest",cn(m,f,g(x.up,x.cu,.8),g(x.left,x.cl,.7)),"spine"),l("upperChest",cn(m,f,x.cu,x.cl),"chest");let A=v(x.hu,x.hf);l("neck",cn(m,f,g(x.cu,x.hu,.5),g(x.cl,A,.5)),"upperChest"),l("head",cn(m,f,x.hu,A),"neck");for(let[y,d,M]of[["left","L",1],["right","R",-1]]){let L=T(x["kn"+d],x["hi"+d]),_=T(x["an"+d],x["kn"+d]),b=x.left,S=p(m);l(y+"UpperLeg",cn(S,f,L,b),"hips"),l(y+"LowerLeg",cn(S,f,_,b),y+"UpperLeg"),l(y+"Foot",cn(u,m,x["fw"+d],p(x["so"+d])),y+"LowerLeg"),l(y+"Toes",cn(u,m,x["tw"+d],g(p(x["so"+d]),m,.2)),y+"Foot");let R=T(x["el"+d],x["sh"+d]),k=x["fd"+d],B=[M,0,0],N=[0,-M,0],z=v(R,k);Math.hypot(...z)<.04&&(z=v(R,x.cf));let V=Math.max(0,R[1]/.25+.2)*.45,X=T(x["sh"+d],x.che),J=X[0]*x.cf[0]+X[1]*x.cf[1]+X[2]*x.cf[2],Z=g(g(x.cl.map(j=>j*M),x.cu,V-.06+(w.br||0)*.1),x.cf,J*3.2);l(y+"Shoulder",cn(B,u,Z,x.cf),"upperChest"),l(y+"UpperArm",cn(B,N,R,z),y+"Shoulder"),l(y+"LowerArm",cn(B,N,k,z),y+"UpperArm"),l(y+"Hand",c[y+"LowerArm"].clone(),y+"LowerArm");let U=w.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[Q,H]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let K=e(y+j+Q);K&&K.rotation.set(0,0,-M*H*U)}let I=e(y+"ThumbMetacarpal"),O=e(y+"ThumbProximal"),G=e(y+"ThumbDistal");I&&I.rotation.set(0,M*.35*U,-M*.25*U),O&&O.rotation.set(0,M*.55*U,0),G&&G.rotation.set(0,M*.6*U,0)}let E=((x.hiL[1]+x.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+x.pel[0]*a,o.y+E-r.leftUpperLeg.y,o.z+x.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:h}}var xf=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var n1=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],i1=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,s1=(i,t)=>{let e=0;for(let[n,s,r,a,o,c]of n1){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var yf=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=s1(t,Math.atan2(Math.abs(i)-.077,e-i1(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*xf(.16,.26,t)*(1-xf(.56,.63,t))};var Hc=Math.PI/2,Cn=(i,t,e)=>Math.max(t,Math.min(e,i)),ki=(i,t,e)=>(e=Cn((e-i)/(t-i),0,1),e*e*(3-2*e)),Qo=(i,t)=>Math.exp(-i*i/(2*t*t)),ei=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],f=Math.hypot(c,l)||1e-9,m=t[0]-i[0],u=t[1]-i[1],p=Math.hypot(m,u),g=Math.acos(Cn((c*m+l*u)/(f*p),-1,1))*57.3;if(g>=n||f>=p*s)return[0,0,0];let T=Math.cos(g/n*Hc)**2,v=T*(f<p?Math.sin(f/p*Hc)**1.5:Math.cos((f-p)/(p*(s-1))*Hc)**1.2)*e*.001;return[-c/f*v,-l/f*v,f<p?r*.001*T*Math.sin(f/p*Math.PI):0]},je=(i,t,e,n)=>(s,r)=>{let a=Qo(s-i[0],t)*Qo(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},yi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},r1={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ii=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],qo=ii.length,ni=Object.fromEntries(ii.map((i,t)=>[i,t])),Gc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],a1=([i,t,e,n,s,r,a,o,c,l])=>{let f=Math.min(12.5,s*1e3),m=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),u=[.06,t-.016],p=[.058,r+.002];return{frontM:ei([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ei([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:yi(ei([.002,o-.02],[a+.01,o],5.2,42,1.55),je([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:yi(ei([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),je([.004,t+.006],.006,.006,[0,0,.8])),palp:yi(je([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),je([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:yi(je([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),je([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),je([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),je([c,l],.014,.008,[-.4,-1,0])),lev:je([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:yi(ei(u,[s,r],f*.62,40,m(u),1.2),je([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:yi(ei([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),je([.01,1.409],.006,.007,[1,1.6,.3])),ris:ei(p,[s,r],f*.42,30,m([.058,r])),dep:ei([s+.012,r-.034],[s,r],f*.36,24,1.25),depL:ei([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:yi(je([0,r-.02],.012,.008,[0,3.4,1]),je([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,T)=>{let v=1-ki(.012,.03,Math.hypot(g,(T-r)*1.6));return[-g*.3*v,-(T-r)*.18*v,1.6*.001*v*Qo(g,.012)]},mass:yi(je([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,T)=>{let v=(1-ki(.01,.022,Math.abs(g)))*Qo(T-r,.007);return[0,-(T-r)*.38*v,-.4*.001*v]}),jaw:(g,T)=>{let v=ki(r-.002,r-.03,T)*(1-ki(.045,.07,Math.abs(g)));return[0,-6*.001*v,-1.2*.001*v]}}},o1={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function l1(i,t){let e=1-Cn(i.mouth*1.6,0,1),n=Math.max(ki(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[ni[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Cn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Ar=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function _f(i,t,e){let n=r1[i.id],s=o1[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,f=t.attributes.mb.array,m=t.attributes.ma.array,u=t.attributes.sway.array,p=[],g=[];for(let Q=0;Q<r;Q++){if(l[Q*4]!==5||u[Q])continue;let H=Ar(c,Q,255,210,200)?0:Ar(c,Q,220,211,220)?1:Ar(c,Q,255,255,255)?2:Ar(c,Q,200,154,154)?3:Ar(c,Q,240,232,232)?4:-1;H>=0&&(p.push(Q),g.push(H))}let T=p.length;if(!T)return null;let v=(Q,H)=>i.lo[H]+a[Q*3+H]/65535*(i.hi[H]-i.lo[H]),h=p.map(Q=>v(Q,0)),x=p.map(Q=>v(Q,1)),w=p.map(Q=>v(Q,2)),A=[];for(let Q=0;Q<T;Q++)!g[Q]&&w[Q]>-.02&&o[p[Q]*3+2]>20&&A.push(Q);let E=(Q,H)=>{let K=0,nt=0;for(let rt of A){let W=(h[rt]-Q)**2+(x[rt]-H)**2+4e-6,st=1/(W*W);K+=st*w[rt],nt+=st}return K/nt},y=.004,d=a1(n),M=ii.map(()=>[]);for(let Q=0;Q<T;Q++){let H=h[Q],K=x[Q],nt=w[Q];if(nt<-.045||g[Q]===4)continue;let rt=ki(-.045,-.01,nt),W=null,st=0;ii.forEach((Y,et)=>{if(!(g[Q]===1&&Y!=="palp"&&Y!=="orb"&&Y!=="lev"))for(let ut of[1,-1]){let yt=ki(-.004,.004,ut*H)*rt;if(!yt)continue;let ht=d[Y](ut*H,K),At=ht[0]*ut*yt*Gc[et],bt=ht[1]*yt*Gc[et];Math.abs(At)+Math.abs(bt)+Math.abs(ht[2])<2e-5||(W===null&&(W=nt>0?(E(H+y,K)-E(H-y,K))/(2*y):0,st=nt>0?(E(H,K+y)-E(H,K-y))/(2*y):0),M[et].push(Q,ut>0?0:1,At,bt,ht[2]*yt*Gc[et]+Cn(W,-1.5,1.5)*At+Cn(st,-1.5,1.5)*bt))}})}let L=M.map(Q=>Float32Array.from(Q)),_=new Float32Array(T*3),b=new Float32Array(T*3);p.forEach((Q,H)=>{for(let K=0;K<3;K++)_[H*3+K]=f[Q*3+K]/127*i.mo,b[H*3+K]=m[Q*3+K]/127*i.mo});let S=new e(new Float32Array(r*3),3);S.setUsage(35048),t.setAttribute("mb",S);let R=[];{let Q=p[0],H=Q;for(let K of p)K>H+40&&(R.push([Q*3,(H-Q+1)*3]),Q=K),H=K;R.push([Q*3,(H-Q+1)*3])}let k=new Float32Array(qo),B=new Float32Array(qo),N=new Float32Array(T*3),z={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),X=ii.map(Q=>(s.g[Q]||1)*(Q==="palp"?V:1)),J=ii.map(Q=>s.r[Q]||0),Z=ii.map(Q=>s.lr&&s.lr[Q]||[1,1]),U=s.r.close||0,I=ii.map(Q=>s.e&&s.e[Q]||0),O=r*7%10,G=0,j=(Q,H)=>{N.fill(0);let K=[0,0],nt=1-G;for(let st=0;st<2;st++)K[st]=Cn(U*nt+Q[ni.orb]*.42+Q[ni.palp]*.22-Q[ni.lev]*.15,-.12,1)*(1-H)+H;let rt=Q[ni.jaw]*.84;for(let st=0;st<T;st++){let Y=h[st]>0?K[0]:K[1];for(let et=0;et<3;et++)N[st*3+et]=_[st*3+et]*Y+b[st*3+et]*rt;g[st]===4&&(N[st*3+2]=-.0024-.0016*Math.max(0,Y))}for(let st=0;st<qo;st++){let Y=Q[st];if(Y<.004)continue;let et=L[st],ut=Math.min(1.5,Y*Z[st][0]),yt=Math.min(1.5,Y*Z[st][1]);for(let ht=0;ht<et.length;ht+=5){let At=et[ht]*3,bt=et[ht+1]?yt:ut;N[At]+=et[ht+2]*bt,N[At+1]+=et[ht+3]*bt,N[At+2]+=et[ht+4]*bt}}let W=S.array;for(let st=0;st<T;st++){let Y=p[st]*3;W[Y]=N[st*3],W[Y+1]=N[st*3+1],W[Y+2]=N[st*3+2]}S.clearUpdateRanges();for(let[st,Y]of R)S.addUpdateRange(st,Y);S.needsUpdate=!0};return{now:B,count:T,names:ii,write:j,drive(Q,H){for(let nt in z)z[nt]=Cn(Q[nt]||0,0,1);l1(z,k),O+=H,G+=(Cn(z.ef*1.3+z.joy+z.grit+z.wow,0,1)-G)*(H>0?Math.min(1,H*4):1);let K=1+.07*Math.sin(O*31)*z.ef;for(let nt=0;nt<qo;nt++){let rt=Cn((k[nt]*X[nt]+I[nt]*z.ef)*1.2*(nt===ni.mass||nt===ni.palp?K:1)+J[nt]*(1-.6*G)*(nt===ni.zyg?1-z.ef:1),0,1.4),W=rt>B[nt];B[nt]+=(rt-B[nt])*(H>0?Math.min(1,H*(nt===ni.jaw?22:W?12:4)):1)}j(B,Cn(Q.blink||0,0,1))}}}var Hn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Hn.push(i+t);var Jo=Hn.length,_i={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){_i[i+"Shoulder"]="upperChest",_i[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])_i[i+t]=i+e}function c1(i){let t={},e=new rn;for(let s of Hn){let r=t[s]=new rn,a=i[s],o=_i[s]?i[_i[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(_i[s]?t[_i[s]]:e).add(r)}let n=vf({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),Hn.forEach((o,c)=>{let l=t[o].matrixWorld.elements,f=i[o],m=c*12;for(let u=0;u<3;u++){let p=l[u],g=l[4+u],T=l[8+u];a[m+u*4]=p,a[m+u*4+1]=g,a[m+u*4+2]=T,a[m+u*4+3]=l[12+u]-(p*f[0]+g*f[1]+T*f[2])}})}}var Wc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Jo*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Mf=Wc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,h1=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Af=h1+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,u1=Wc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",f1="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",d1={uKey:{value:new tt(-.38,.66,.65)},uKeyC:{value:new tt(.86,.8,.8)},uAmb:{value:new tt(.2,.2,.27)},uRim:{value:new tt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new tt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new me},uSd:{value:null},uSdM:{value:new me}},p1=["haru","mio","tou"];function m1(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,f=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),m=(p,g,T,v)=>f(1-Math.abs(p-g)/(p<g?T:v)),u=t.joints;for(let p=0;p<e;p++){if(c[p]||l[p]>50)continue;let g=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),T=r[p*3+2]/127;["left","right"].forEach((v,h)=>{let x=Hn.indexOf(v+"UpperLeg"),w=x+1,A=0;for(let b=0;b<4;b++)(a[p*4+b]===x||a[p*4+b]===w)&&(A+=o[p*4+b]/255);if(A<.3)return;let E=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),y=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round(p1.includes(t.id)?0:yf(E,g,y)*127);let d=u[v+"UpperLeg"][1],M=u[v+"LowerLeg"][1],L=u[v+"Foot"][1];[b=>m((d-b)/(d-M),.52,.42,.4)*f(T*.9+.45),b=>m((d-b)/(d-M),.6,.28,.34)*f(-T*.9+.35),b=>m((M-b)/(M-L),.27,.22,.42)*f(-T*.8+.5)].forEach((b,S)=>{let R=b(g)*A;R>n[p*4+1]/127&&(n[p*4]=h*4+S,n[p*4+1]=Math.round(Math.min(1,R)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(b(g+.01)-b(g-.01))/.02*A/20))*127))})})}return n}function g1(i,t){let e=t.n,n=new Int8Array(e*2),s=y=>i.attributes[y].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),f=s("sway"),m=s("glow"),u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let g=(y,d)=>t.lo[d]+r[y*3+d]/65535*(t.hi[d]-t.lo[d]),T=y=>l[y*3]<<16|l[y*3+1]<<8|l[y*3+2],v=new Uint8Array(e),h=new Map;for(let y=0;y<e;y++){let d=0;for(let S=1;S<4;S++)c[y*4+S]>c[y*4+d]&&(d=S);let M=v[y]=o[y*4+d],L=g(y,1);if(f[y]||m[y]||l[y*3]>250&&l[y*3+1]<216)continue;let _=T(y),b=h.get(_)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(_,b),M===3&&b.chest++,b.y1=Math.max(b.y1,L),L>.3&&L<.5&&b.shin++,L>.3&&(b.y0=Math.min(b.y0,L)),M>5&&M<9&&(b.x1=Math.max(b.x1,Math.abs(g(y,0))))}let x=[...h.entries()].sort((y,d)=>d[1].chest-y[1].chest)[0];if(!x)return n;let w=x[1],A=y=>y>5&&y<9||y>13&&y<17,E=y=>y===10||y===11||y===18||y===19;for(let y=0;y<e;y++){let d=h.get(T(y)),M=v[y];if(!d||f[y]||m[y])continue;let L=g(y,0),_=g(y,1),b=a[y*3+2]/127,S=T(y)===x[0],R=0,k=0;if(A(M)){let B=Math.max(0,Math.min(1,(Math.abs(L)-.17)/(w.x1-.17)));R=(w.x1>.42?Math.sin(Math.PI*B):B)*p.top,k=L>0?1:-1}else if(S&&M<4)R=(.3+.7*u((1.15-_)/.32))*u((1.34-_)/.1)*(1-u(b*2)*u((_-.95)/.08))*p.top;else if(d.y1>.8&&(!S||w.shin>9)&&(E(M)||M===0)&&_>.03){let B=d.shin>9?.1:d.y0;R=(d.shin>9?.55:.25+.75*u((.8-_)/Math.max(.05,.8-B)))*u((.74-_)/.14)*u((_-.08)/.1)*p.leg,k=.5}n[y*2]=Math.round(Math.min(1,R)*127),n[y*2+1]=Math.round(k*127)}return n}var Vc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function bf(i,t){let e={},n=null;async function s(c,l,f){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let u=new Uint8Array(await m.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),g=p.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(u.subarray(4,4+g))),v=4+g;for(let h of T){let x=u.slice(v+h.at,v+h.at+h.bin).buffer,w=0,A=(R,k)=>{let B=new R(x,w,k);return w+=B.byteLength,B},E=new Ye,y=h.n,d=(R,k,B,N)=>E.setAttribute(R,new we(k,B,N)),M=A(Uint16Array,h.ni);E.setIndex(new we(M,1)),d("position",A(Uint16Array,y*3),3,!0),d("uv",A(Uint16Array,y*2),2,!0),d("normal",A(Int8Array,y*3),3,!0);let L=A(Int8Array,y*12);["mb","ma","mh","ms"].forEach((R,k)=>{let B=new Int8Array(y*3);for(let N=0;N<y;N++)for(let z=0;z<3;z++)B[N*3+z]=L[N*12+k*3+z];d(R,B,3,!0)}),d("sway",A(Uint8Array,y),1,!0),d("shade",A(Uint8Array,y*3),3,!0),d("line",A(Uint8Array,y*3),3,!0),d("glow",A(Uint8Array,y),1,!0),d("si",A(Uint8Array,y*4),4,!1),d("sw",A(Uint8Array,y*4),4,!0),E.setAttribute("mu",new we(m1(E,h),4,!0)),E.setAttribute("fl",new we(g1(E,h),2,!0));let _=_f(h,E,we),b=await createImageBitmap(new Blob([u.slice(v+h.at+h.bin,v+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),S=new Ue(b);S.flipY=!1,S.colorSpace=ln,S.anisotropy=4,S.generateMipmaps=!0,S.minFilter=ti,S.needsUpdate=!0,e[l||h.id]={h,g:E,t:S,face:_},n=n||c1(h.joints),f&&f(Object.keys(e).length/T.length)}return T}let r=await s(i,"",t),a=Wc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,f){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:f}});return new Ae({uniforms:m,vertexShader:a,fragmentShader:o,side:f?Se:Te})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:f,t:m,face:u}=e[c],p=l.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(p,Hn,_i,l.joints,l.h):null,T=Array.from({length:Jo*3},()=>new Kt),v=new Float32Array(Jo*12),h=Array.from({length:4},()=>new Kt(0,0,0,.112)),x=[new Kt,new Kt],w=(N,z)=>{let V=Hn.indexOf(N)*12,X=l.joints[N],J=v,Z=U=>J[V+U*4]*X[0]+J[V+U*4+1]*X[1]+J[V+U*4+2]*X[2]+J[V+U*4+3];z.x=Z(0),z.y=Z(1),z.z=Z(2)},A=Object.assign({map:{value:m},uB:{value:T},uLo:{value:new tt(...l.lo)},uSz:{value:new tt(...l.hi.map((N,z)=>N-l.lo[z]))},uSw:{value:new tt},uAt:{value:new tt},uGr:{value:0},uWf:{value:0},uLm:{value:new tt},uMo:{value:new Kt},uSm:{value:new tt},uCm:{value:new tt},uCt:{value:new tt},uMu:{value:Array.from({length:8},()=>new Kt(0,0,0,0))},uTeam:{value:new tt(1,1,1)},uFlu:{value:new Kt(...Vc[p]||Vc.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Kt},uSoft:{value:l.soft||0},uMir:{value:new tt},uLg:{value:h},uFw:{value:new Kt(0,1,0,0)},uFa:{value:new tt},uTo:{value:x}},d1),E=N=>new Ae(Object.assign({uniforms:A},N)),y=new Qe,d=new Ye;for(let N in f.attributes)d.setAttribute(N,f.attributes[N]);d.setIndex(f.index),d.setDrawRange(0,l.nl);let M=new Me(f,E({vertexShader:Mf,fragmentShader:Af,side:Te})),L=new Me(d,E({vertexShader:u1,fragmentShader:f1,side:Se}));for(let N of[M,L])N.frustumCulled=!1,y.add(N);M.renderOrder=1,L.renderOrder=2;let _=new Me(f,E({vertexShader:Mf,fragmentShader:Af,side:Te,defines:{MIR:1},depthWrite:!1,depthFunc:ds,blending:za,blendSrc:Va,blendDst:Ga,blendSrcAlpha:ka,blendDstAlpha:Ha}));_.frustumCulled=!1,_.renderOrder=.5,_.visible=!1,y.add(_);let b=new tt,S=new tt,R=new tt,k=null,B=0;return{id:p,G:y,body:M,mir:_,face:u,h:l.h*(g?globalThis.LightPeople.legs(p,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:L,U:A,bone:(N,z)=>{let V=Hn.indexOf(N)*12,X=l.joints[N],J=v,Z=U=>(J[V+U*4]*X[0]+J[V+U*4+1]*X[1]+J[V+U*4+2]*X[2]+J[V+U*4+3])*l.h;return(z||new tt).set(Z(0),Z(1),Z(2)).add(A.uAt.value)},set(N,z,V){let X=V.weight;{let G=Vc[p];if(G){let j=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*G[4];A.uFlk.value+=(j-A.uFlk.value)*Math.min(1,(V.dt||0)/G[5])}}n(N,{open:!1,br:(V.br||0)-.3+(X&&X.br||0)},v),g&&g(v);for(let G=0;G<Jo*3;G++)T[G].fromArray(v,G*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((G,j)=>w(G,h[j])),w("spine",x[0]),w("upperChest",x[1]),A.uAt.value.set(z[0],z[1],z[2]);{let G=V.bb||0,j=V.ex||0;A.uBr.value.set(.009*G,.02*G,.0042*G-.003*j,.0035*G)}if(u?(A.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):A.uMo.value.set((V.blink||0)*l.mo,(V.mouth||0)*l.mo,(V.smile||0)*l.mo,(V.fight||0)*l.mo),X){A.uSm.value.fromArray(X.hair.out[0]),A.uSw.value.fromArray(X.hair.out[1]),A.uCm.value.fromArray(X.cloth.out[0]),A.uCt.value.fromArray(X.cloth.out[1]),X.mu.forEach((G,j)=>A.uMu.value[j].fromArray(G)),A.uFw.value.fromArray(X.flow),A.uFa.value.fromArray(X.flap);return}let J=Math.min(.05,V.dt||0),Z=N.pel[1];if(k!=null&&J){let G=(Z-k)/J;R.set(0,-(G-B)*.012,0),B+=(G-B)*Math.min(1,J*20)}else R.set(0,0,0);k=Z,R.y=Math.max(-.12,Math.min(.12,R.y-B*.05));let U=V.wind||[0,0,0];R.x+=U[0],R.y+=U[1],R.z+=U[2],S.addScaledVector(R.sub(b).multiplyScalar(130).addScaledVector(S,-12),J),b.addScaledVector(S,J),b.length()>.6&&b.setLength(.6),A.uSw.value.copy(b),A.uSm.value.copy(b).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(b.x,b.z),A.uSw.value.y-=.12*Math.hypot(b.x,b.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var PA=fn(br()),IA=fn(Sf()),LA=fn(wf()),DA=fn(Tf()),BA=fn(Ef());var Cf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Rf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Pf={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var If={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Lf=(i,t)=>{let e={H:t.H};for(let n in If[i])e[n]=+(If[i][n]*(t[n]||1)).toFixed(4);return e};var v1=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],x1=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],y1=i=>v1.includes(i)?"m":x1.includes(i)?"f":"";var Df={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1,tor:1,arm:1.03,sh:1.11},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},el=Object.fromEntries(Object.keys(Df).map(i=>[i,Lf(y1(i),Df[i])])),Bf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:1.02,muU:1,muL:1.62,fat:.95,low:.2},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:.96,muU:.8,muL:1,fat:.48,low:.1},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:1.02,muU:1.42,muL:1.02,fat:.9,low:-.1},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.5,fat:.62,low:-.3},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.91,frame:1.02,muU:.98,muL:1.02,fat:.42,low:-.2},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.42,muL:1.04,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Ff={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Nf={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Uf={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Of={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},zf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Ke={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Gn=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Xc={taku:{...Ke,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Gn(.13,.1,.26)},sou:{...Ke,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Gn(.09,.06,.2)},kai:{...Ke,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Gn(.13,.1,.24)},nagi:{...Ke,sp:[-.035,.999,.03],ch:[.03,.999,-.03],hd:[.045,.997,0],pdrop:.055,tw:.05,hy:.08,aL:[.24,-.965,-.05],fL:[.03,-.965,.26],aR:[-.25,-.965,-.08],fR:[-.02,-.97,.24],tL:[.095,-.985,.07],sL:[.035,-.99,-.13],dL:[.36,0,.93],eL:[.36,0,.93],tR:[.012,-1,0],sR:[.012,-.998,-.05],dR:[-.14,0,.99],eR:[-.14,0,.99]},ren:{...Ke,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Ke,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Ke,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Ke,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Gn(.09,.06,.2)},mio:{...Ke,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Gn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Ke,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Gn(.1,.07,.2)},tomo:{...Ke,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Gn(.08,.05,.22)},shino:{...Ke,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Gn(.05,.03,.16)},ritsu:{...Ke,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Gn(.08,.05,.16)},maki:{...Ke,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Gn(.14,.11,.26)}},Cs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Rs=Math.PI*2;var kf=(i,t)=>i.map((e,n)=>e-t[n]),_1=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Yc=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Hf=240,nl=44,M1=[.13,.14,.17],A1=[.62,.65,.7];function Gf(i,t,e,n,s,r){r&&(s=n,n=M1);let a=r?.64:1,o=r?A1:n,c=r?.16:.55,l=(u,p,g,T)=>i.line(u,p,T||n,(g||1)*a),f=t.dir([1,0,0]),m=(u,p)=>u.map((g,T)=>g+f[T]*p);for(let u of[t.rear,t.front]){let p=t.dir([0,1,0]),g=t.dir([0,0,1]),T=(v,h,x)=>u.map((w,A)=>w+(p[A]*Math.cos(v)+g[A]*Math.sin(v))*h+f[A]*x);for(let v=0;v<nl;v++){let h=v/nl*Rs,x=(v+1)/nl*Rs;l(T(h,t.radius,0),T(x,t.radius,0),1.7),v%2===0&&l(T(h,t.radius-.045,0),T(x+Rs/nl,t.radius-.045,0),.7,o)}for(let v=0;v<10;v++){let h=t.spin+v/10*Rs,x=v%2?.03:-.03;l(T(h,.02,x),T(h,t.radius-.045,0),c,o)}}for(let[u,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])l(u,p,2.4,s);l(t.seatTop,t.tail.map((u,p)=>(u+t.nose[p])/2),1.6);for(let u of[.045,-.045])l(m(t.bb,u*.7),m(t.rear,u),1.2,s),l(m(t.seatTop,u*.4),m(t.rear,u),1.2,s),l(m(t.headLow,u*.8),m(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),l(t.headTop,t.stem,1.8),l(t.barL,t.barR,1.7);for(let u of["L","R"])l(t["bar"+u],t["hood"+u],1.9),l(t["hood"+u],t["lever"+u],1.9),l(t["lever"+u],t["drop1"+u],1.2),l(t["drop1"+u],t["drop2"+u],1.7),l(t.stem,t["pad"+u],.9),l(t["pad"+u],t["aero"+u],1.3),l(t["aero"+u],t["tip"+u],1.3);{let u=Yc(kf(t.armL,t.armR)),p=Yc(_1(f,u)),g=.082,T=m(t.bb,-.05);for(let v=0;v<16;v++){let h=x=>T.map((w,A)=>{let E=Yc(kf(u,f.map(y=>y*u.reduce((d,M,L)=>d+M*f[L],0))));return w+(E[A]*Math.cos(x)+p[A]*Math.sin(x))*g});l(h(v/16*Rs),h((v+1)/16*Rs),1)}l(T,m(t.rear,-.05),.6)}for(let u of["L","R"])l(t["bb"+u],t["arm"+u],2),l(t["arm"+u],t["pedal"+u],2.2);l(t.bbL,t.bbR,1.6)}var il=Math.PI/180,b1=(i,t,e)=>Math.max(t,Math.min(e,i)),Ze=(i,t,e)=>i+(t-i)*e,S1=i=>(i=b1(i,0,1),i*i*(3-2*i)),Sr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},qc=i=>[0,Math.cos(i*il),Math.sin(i*il)];function sl(i,t){let e=S1((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:qc(Ze(3,9,e)),ch:qc(Ze(1,7,e)),hd:qc(Ze(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*il),Math.sin(o*il)],r={L:[Ze(24,74,e),Ze(30,86,e)],R:[Ze(6,-24,e),Ze(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],f=s(o,c-l+72-20*e);n["t"+a]=Sr(s(o,c)),n["s"+a]=Sr(s(o,c-l)),n["d"+a]=n["e"+a]=Sr(f),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Sr([o*Ze(.85,.42,e),Ze(.12,-.75,e)+m,o>0?Ze(0,-.5,e):Ze(.1,.6,e)]),n["f"+a]=Sr([o*Ze(.7,.05,e),Ze(.3,-.05,e),Ze(.35,.9,e)]),n["g"+a]=0}return n}var Vf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var Hi=Vf.scooter,Wf=Hi.half[1],Xf=Math.PI/180,Qc=i=>[0,Math.cos(i*Xf),Math.sin(i*Xf)];function Yf(i,t,e){let{L:n}=i,s=1/t,r=[Hi.seat[0]*s,(Hi.seat[1]+Wf)*s,Hi.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Qc(9+4*a),ch:Qc(16+5*a),hd:Qc(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let f=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,u]=i.reach(i.hip(o,l),f,n.thigh,n.shin,[l*.1,1,.9]),p=i.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=u,o["d"+c]=o["e"+c]=p,o["p"+c]=0,o["y"+c]=l*.12;let g=[l*Hi.hands[0]*s-r[0],(Hi.hands[1]+Wf)*s-r[1],Hi.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,g,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function qf(i,t,e){let{L:n}=i,s=e.ride,r=i.ss((e.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),f={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(e.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(e.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(e.bank||0),1,.05])},m=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[p,g]of[["L",1],["R",-1]]){let T=[g*(.1+.04*r)-m[0],n.ank-m[1],(g>0?.05+.06*r:-.03-.07*r)-m[2]],[v,h]=i.reach(i.hip(f,g),T,n.thigh,n.shin,[g*.25,0,1]),x=i.norm([g*.28,0,1]);f["t"+p]=v,f["s"+p]=h,f["d"+p]=f["e"+p]=x,f["p"+p]=0,f["y"+p]=g*.28;let w=.2+.2*r+g*c*1.5;f["a"+p]=i.norm([g*w,-1,-.06-o]),f["f"+p]=i.norm([g*(w*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return f.lo=-m[1],i.place(u>.01?i.blend(f,{...sl(1.5,s.t),lo:f.lo},u*.8):f,i.frame({size:1,off:m,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var xA=Math.PI*2,Qf=(i,t,e)=>i+(t-i)*e,jf=(i,t,e)=>Math.max(t,Math.min(e,i)),rl=i=>(i=jf(i,0,1),i*i*(3-2*i)),w1={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9}},T1={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Jf=["squint","knit","brow","sad","smile","shrug","tire"];function Kf(i,t){let e={...T1,...w1[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Jf.map(v=>[v,0]))},a=0,o=0,c=1,l=1.5,f=-1,m=0,u=0,p=0,g=0,T=4;return r.step=(v,h,x,w=0)=>{if(h=h||{},(c-=v)<0){let L=s()<.45,_=e.wide*(1-.8*w);a=L?0:(s()-.5)*1*_,o=L?0:(s()-.55)*.35*_,c=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&f<0&&(f=0)}let A=x?x[0]:a,E=x?x[1]:o,y=1-Math.exp(-v/.035),d=1-Math.exp(-v/.32);r.x+=(A-r.x)*y,r.y+=(E-r.y)*y,r.hx+=(A*.55-r.hx)*d,r.hy+=(E*.5-r.hy)*d,f<0&&(l-=v)<0&&(f=0,m=s()<.18?1:0,l=e.blink*(.4+1.2*s())),f>=0&&(f+=v,r.blink=f<.07?rl(f/.07):f<.1?1:1-rl((f-.1)/.15),f>.27&&(r.blink=0,f=m?-0:-1,m&&(m=0,f=0))),(T-=v)<0&&(g=s()<.5?0:.35+.5*s(),T=3+4*s()),p+=(g-p)*(1-Math.exp(-v/.7));for(let L of Jf){let _=L==="squint"||L==="shrug"?.12:L==="smile"||L==="sad"?e.late:.3;r.f[L]+=((h[L]||0)-r.f[L])*(1-Math.exp(-v/_))}u=(u+v*Qf(e.breath,38,r.f.tire)/60)%1;let M=u<.4?rl(u/.4):1-rl((u-.4)/.5);return r.breath=(M-.45)*Qf(1,1.8,r.f.tire),r.wake+=v,r.smile=jf(e.smile+.35*p+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var td={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#a8714a",shine:"#a9bdd6"}},E1={bare:{lip:["#dd9284",.24],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},C1={},ed=i=>!!td[i]&&!Es,wr=i=>new tt(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),Jc=([i,t])=>{let e=wr(i);return new Kt(e.x,e.y,e.z,t)};function $c(i,t,e){let n={...E1[e],...(C1[t]||{})[e]||{}};i.uLipC.value.copy(Jc(n.lip)),i.uChk.value.copy(Jc(n.cheek)),i.uLid.value.copy(Jc(n.lid))}var jc={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},R1={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]}};function th(i,t,e){let n=jc[e]||R1[t]||jc.base,s=wr(n.tone),r=wr(jc.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,0)}var nd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Kc=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,27,.508,.022,.02,5],[0,17,.452,.012,.018,3],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Zc=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],Zf=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],$f=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],P1=i=>i.toFixed(4),Ps=(i,t,e,n)=>`const vec${n-e} ${i}[${t.length}]=vec${n-e}[${t.length}](${t.map(s=>`vec${n-e}(${s.slice(e,n).map(P1).join(",")})`).join(",")});`,I1=`${Ps("LA",Kc,0,3)}${Ps("LB",Kc,3,6)}${Ps("RA",Zc,0,3)}${Ps("RB",Zc,3,6)}${Ps("FO",Zf,0,4)}${Ps("PA",$f,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*r);}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Kc.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Zc.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${Zf.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${$f.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,L1=`${zi}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead,uDef,uWear;uniform vec3 uSkin;uniform vec4 uMark,uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${nd}
${I1}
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
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function id(i,t,e,n,s,r=.5){let a=td[i],o={uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new tt(1,1,1)},uMark:{value:new Kt},uTip:{value:wr(a.tip)},uShine:{value:wr(a.shine)},uGaze:{value:new tt},uFace:{value:new Kt},uLipC:{value:new Kt},uChk:{value:new Kt},uLid:{value:new Kt},uAtF:{value:new Kt(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};$c(o,i,"bare"),th(o,i);let c=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new Ae({uniforms:Object.assign({},t.uniforms,Fe,e,o),side:Te,fragmentShader:L1,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+l(t.vertexShader).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),0.,0.);vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${a.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}function sd(i,t,e){let n=i.material,s=new Me(i.geometry,new Ae({side:Se,uniforms:Object.assign({},n.uniforms,Fe,t,{uPx:{value:42e-5},uTuft:{value:60}}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+n.vertexShader.replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:`${zi}${nd}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>1.372&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return s.frustumCulled=!1,s}var od=window.LightJoints,eh=window.LightGait,Is=window.LightStride,D1=window.LightStand,al=window.LightWeight,Gi=window.LightPeople,rh=window.TriCore,Rn=window.TriBike,Tr=window.TriSwim,Cr=window.TriBody,vn=window.TriMuscle,B1={...Cf,...Uf},F1={...Rf,...Of},N1={...Pf,...zf},{clamp:xn,mix:cl,ss:nh,soft:VA,sub:Er,add:ih,len:ol,reach:U1}=rh,O1={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Nf},rd=[["L","left",1],["R","right",-1]],sh=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?cl(r,a,e):a.map((o,c)=>cl(r[c],o,e))}return n};Gi.TABLE.asa=Gi.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in el)Gi.TABLE[i]={body:{...el[i]},...Ff[i]},Cr.MADE[i]=Bf[i];var ah=i=>Object.assign({},Gi.get(i,"body"),Cr.BASE,Cr.MADE[i]);function ad(i,t){let e=Object.assign(ah(i),t||{});return Object.assign(Gi.TABLE[i].body,e,Cr.girths(e)),Cr.body(e)}async function ld(i){let t=await bf(i),e={};for(let n of t.ids)e[n]=ad(n);return{ids:t.ids,body:n=>e[n],flesh:ah,shape:(n,s)=>e[n]=ad(n,s),make:n=>V1(t,n,e[n])}}var z1=(i,t,e,n,s)=>{if(!Xc[i])return D1.joints(i==="asa"?"rina":i,t,e,n);let r=Gi.sway(Xc[i],i,n),a=Object.assign({},r,{ch:[r.ch[0],r.ch[1],r.ch[2]-.012*e],br:.25*e});if(s){let o=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,c=s.f.shrug;a.ch=[r.ch[0]-.012*o,r.ch[1],r.ch[2]-.016*s.breath+.05*c],a.sp=[r.sp[0]+.01*o,r.sp[1],r.sp[2]],a.pdrop=r.pdrop*(1+.25*o),a.hy=r.hy+s.hx,a.hd=[r.hd[0]+.012*o+.03*s.hx,r.hd[1],r.hd[2]-s.hy*.8+.06*c],a.br=.35*s.breath+.9*c;for(let l of["aL","aR","fL","fR"])a[l]=[r[l][0]*(1+.05*s.breath-.35*c),r[l][1],r[l][2]+.012*o+(l[0]==="f"?.12:.05)*c]}return od.joints({q:a,yaw:t,bank:0},[0,0,0])},k1=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,H1=`${zi}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Es?"":`{${k1}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,ll=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],G1=i=>{i=xn(i,2,6.5);let t=0;for(;t<ll.length-2&&i>ll[t+1][0];)t++;let[e,n]=ll[t],[s,r]=ll[t+1];return Math.min(1,cl(n,r,(i-e)/(s-e))/Is.stepLen(i))};function V1(i,t,e){let n=i.make(t),s=n.h,r=new Qe,a=new Float32Array(vn.N*2),o={uInk:{value:new se(1,1,1)},uBg:Fe.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new se(1,.36,.12)},uAct:{value:a}},c=ah(t),l=n.body.geometry.toNonIndexed(),f=l.attributes.position,m=f.count,u=l.attributes.si.array,p=l.attributes.sw.array,g=l.attributes.normal.array,T=l.attributes.mu.array,v=n.U.uLo.value,h=n.U.uSz.value,x=new Float32Array(m*3);for(let H=0;H<m;H++){let K=0;for(let ut=1;ut<4;ut++)p[H*4+ut]>p[H*4+K]&&(K=ut);let nt=v.x+f.getX(H)*h.x,rt=v.y+f.getY(H)*h.y,W=v.z+f.getZ(H)*h.z,st=l.attributes.sway.array[H]>0,[Y,et]=st?[0,0]:vn.where(nt,rt,W,g[H*3+2]/127,g[H*3+1]/127,Hn[u[H*4+K]]);x[H*3]=H%3,x[H*3+1]=Y+(nt<0?vn.N:0),x[H*3+2]=et,Y===8&&et>0&&(T[H*4]=(nt>0?0:4)+3,T[H*4+1]=Math.round(et*127))}l.setAttribute("cm",new we(x,3)),l.deleteAttribute("line");let w=n.body.material,A=ed(t)?id(t,w,o,vn.N*2,Cs[t]||.9,xn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,E=A?A.mat:new Ae({uniforms:Object.assign({},w.uniforms,Fe,o),side:Te,fragmentShader:H1,vertexShader:`attribute vec3 cm;uniform float uAct[${vn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+w.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Cs[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Cs[t]?".036":".055")+",q.z)*step("+(Cs[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),y=new Me(l,E);y.frustumCulled=!1,r.add(y),A&&r.add(sd(n.line,{},Cs[t]||.9));let d=A?Kf(t,t.charCodeAt(0)+t.length):null,M={color:new se(1,1,1)},L=new Uo(Hf);r.add(L.mesh),L.mesh.visible=!1;let _=new se,b=eh.create({},s),S=Is.create(B1[t]||{},s),R=al.create(O1[t],Gi.get(t,"wear")),k=vn.create(),B=Rn.create(F1[t],s),N=Tr.create(N1[t],s),z=S.st.len||1;Is.stand(S,0),Is.go(S);let V=0,X=2,J="",Z=0,U={k:0},I=new tt,O=H=>n.bone(H,I).toArray(),G=(H,K,nt)=>od.joints({q:H,yaw:K,lo:H.lo,bank:-(nt||0)},[0,0,0]),j=el[t]?3:2;function Q(H,K,nt,rt){let W=ih(K,H.hiL.map((et,ut)=>(et+H.hiR[ut])/2*s)),st={dt:0,bb:nt.bb,wind:nt.wind,lid:nt.lid,blink:nt.blink,smile:nt.smile},Y=K;for(let et=0,ut=rt?j:1;et<ut;et++){n.set(H,Y,st);let yt=O("leftUpperLeg"),ht=O("rightUpperLeg");if(Y=Y.map((At,bt)=>At+W[bt]-(yt[bt]+ht[bt])/2),rt)for(let[At,bt]of rd){let St=O(bt+"UpperArm"),Ht=O(bt+"LowerArm"),lt=O(bt+"Hand"),D=W.map((Qt,Bt)=>Qt-(yt[Bt]+ht[Bt])/2),vt=ih(St,D),wt=Er(H["el"+At],H["sh"+At]),[kt,mt]=U1(vt,rt[At],ol(Er(Ht,St)),ol(Er(lt,Ht)),wt);H["el"+At]=ih(H["sh"+At],kt,.25),H["fd"+At]=mt}}return n.set(H,Y,nt),Y}{let H=[0,1].map(K=>{let nt=Rn.create({},s);for(let ut=0;ut<90;ut++)Rn.step(nt,{v:9,lean:K},.05);let rt=Rn.body(nt,Rn.pose(nt),{unit:1,at:[0,0,0]});Q(rt,[0,0,0],{dt:0});let W=O("leftUpperArm"),st=O("rightUpperArm"),Y=O("leftLowerArm"),et=O("leftHand");return{sh:[(W[0]-st[0])/2/s,((W[1]+st[1])/2-Rn.GEOM.bb)/s,(W[2]+st[2])/2/s],ua:ol(Er(Y,W))/s,fa:ol(Er(et,Y))/s}});Rn.tune(B,H[0].sh,H[1].sh,H[0].ua,H[0].fa)}return{id:t,root:r,look:o,bikeMat:M,dressy:!!A,makeup:H=>A&&$c(A.U,t,H),skin:H=>A&&th(A.U,t,H),body:e,act:k.act,bike:B,run:S,get hit(){return J},get stroke(){return N.ph},head:()=>n.bone("head"),bone:H=>n.bone(H),set(H,K,nt){J="";let rt=H.yaw,W=Math.sin(rt),st=Math.cos(rt),Y=[H.x,H.y,H.z];V+=((H.air?1:0)-V)*(1-Math.exp(-nt/.07)),(X-=nt)<-.14&&(X=2+Math.random()*3);let et={dt:nt,wind:[0,0,0],blink:X<0?1:0,lid:X<0?1:0,smile:H.joy?.7:.15,mouth:0,ef:0};if(L.mesh.visible=H.mode==="bike"&&!H.ride,d){let ut=null;if(H.look){let Ht=n.bone("head",I),lt=H.look[0]-Ht.x,D=H.look[1]-Ht.y-.06,vt=H.look[2]-Ht.z,wt=Math.atan2(lt*Math.cos(rt)-vt*Math.sin(rt),lt*Math.sin(rt)+vt*Math.cos(rt));ut=[xn(wt,-.95,.95),xn(Math.atan2(D,Math.hypot(lt,vt)),-.4,.4)]}let yt=d.step(nt,H.feel,ut,H.v>.5?1:0),ht=yt.f,At=A.U;et.blink=et.lid=Math.max(yt.blink,.42*ht.squint),et.smile=Math.max(yt.smile,H.joy?.85:0),et.bb=yt.breath*1.1;let bt=xn((yt.x-yt.hx)*1.5,-1,1),St=xn((yt.y-yt.hy)*2.4,-1,1);At.uGaze.value.set(.0046*bt,.003*St,-.007*xn(et.blink*2-1,0,1)),At.uFace.value.set(ht.brow-.35*ht.squint+.06*yt.breath,ht.knit+.3*ht.squint,ht.squint+.5*et.smile,ht.sad)}if(H.ride){let ut=H.go||0;et.wind=[-W*ut*.035,.012*ut,-st*ut*.035],H.ride.kind==="scooter"?Q(Yf(rh,s,H),Y,et,H.ride.hands):Q(qf(rh,s,H),Y,et),vn.rest(k,nt)}else if(H.mode==="bike"){let ut=Math.tan(xn(H.tilt||0,-1,1)),yt=!H.coast&&!H.air&&!H.dash&&ut>(U.k>.5?.04:.08)&&H.v<9&&H.v>.8?1:0;U.k=yt,Rn.step(B,{v:H.v,lean:H.dash?1:0,stand:yt,coast:H.coast,air:H.air},nt);let ht=Rn.pose(B),At={yaw:rt,bank:H.bank||0,slope:ut},bt=Rn.body(B,ht,{unit:1,at:[0,0,0],...At}),St=Rn.parts(B,{at:Y,...At});et.wind=[-W*H.v*.035,.012*H.v,-st*H.v*.035],Q(bt,Y,et,{L:St.wristL,R:St.wristR}),vn.rest(k,nt);let Ht=M.color.getRGB(_,Ne).toArray(),lt=o.uInk.value.toArray();L.begin(),Gf(L,St,0,Ht,lt.map((D,vt)=>cl(D,Ht[vt],.45)),!Es),L.end()}else if(H.mode==="swim"){let ut=Math.sin(K*1.7)*.05;H.dash&&!N.one&&N.push<.6&&Tr.pull(N),Tr.step(N,{v:H.v,under:H.surf?0:1,push:H.dash?1:xn(H.v/3.4,0,.85)},nt);let yt=nh(N.sp),ht=Tr.body(N,Tr.pose(N,{}),{unit:1,at:[0,0,0],yaw:rt,pitch:H.pitch||0,bank:H.bank||0});N.hit&&H.surf&&(J=N.hit),et.wind=[-W*H.v*.05+st*ut,.07*(1-yt)-(H.vy||0)*.05,-st*H.v*.05-W*ut],Q(ht,Y,et),vn.rest(k,nt)}else{let ut=H.v,yt=nh((ut-1.9)/.9),ht=nt?(ut-Z)/nt:0;Z=ut,eh.step(b,Math.min(ut,2.4),nt,H.slope||0),S.st.len=z*G1(Math.max(ut,2.2)),Is.step(S,{v:Math.max(ut,2.2),a:xn(H.acc==null?ht:H.acc,-5,5),slope:H.slope||0},nt),!H.air&&ut>.4&&(J=ut>2.2?S.hit:b.hit);let At=yt<1?G(eh.pose(b,Math.sin(K*1.7)*.4),rt):null;if(yt>0){let Ht=Is.pose(S,{dig:xn((ut-4.5)/3.5,0,.55)});H.air&&(S.load=0),al.body(R,S,Ht,nt);let lt=G(Ht,rt,H.bank);At=At?sh(At,lt,yt):lt}let bt=xn(1-ut/.5,0,1);bt>0&&(At=sh(At,z1(t,rt,Math.sin(K*1.7),K,d),bt)),V>.01&&(At=sh(At,G(sl(H.vy||0,K),rt),nh(V))),H.air||yt<=0?vn.rest(k,nt):vn.step(k,S,nt,{acc:H.acc||0,slope:H.slope||0});let St=S.v;S.v=ut/s,al.soft(R,S,At,rt,nt),S.v=St,rd.forEach(([Ht],lt)=>{let D=k.act[Ht],vt=R.mu,wt=al.P.bulge;vt[lt*4][0]=wt[0]*D[1]*c.muL,vt[lt*4+1][0]=wt[1]*D[2]*c.muL,vt[lt*4+2][0]=wt[2]*D[3]*c.muL,vt[lt*4+3][0]=.006*D[8]*c.muU}),et.weight=R,n.set(At,Y,et)}this.lid=et.lid,a.set(k.act.L,0),a.set(k.act.R,vn.N)}}}var W1={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},X1=`attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform float uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY;
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
float kick(int i){vec2 s=uJ[i+2].xz-uJ[i+1].xz;float l=length(s);return smoothstep(.17,.34,l)*smoothstep(.12,.3,dot(uJ[i+2].xz-uHip.xz,s/max(l,.01)));}
vec3 legAt(int i,float y){vec3 a=uJ[i],k=uJ[i+1],n=mix(uJ[i+2],k,.5*kick(i));return y>k.y?mix(k,a,clamp((y-k.y)/max(.02,a.y-k.y),0.,1.)):mix(k,n,clamp((k.y-y)/max(.02,k.y-n.y),0.,1.));}
// \u9577\u3044\u3059\u305D\uFF1A\u4E21\u811A\u3092\u3064\u3064\u3080\u8F2A\u3088\u308A\u5185\u304C\u308F\u3078\u306F\u5165\u3089\u306A\u3044\u3002\u811A\u304C\u524D\u3078\u51FA\u308B\u3068\u3001\u5E03\u306F\u4E21\u811A\u306E\u3042\u3044\u3060\u306B\u3082\u5F35\u308B
float reach(vec2 c,vec2 d,float y){float need=0.,t=mix(.066,.094,smoothstep(.35,.8,y))+uPad;
  for(int i=0;i<6;i+=3){vec3 q=legAt(i,y),g=uJ[i+1]-uJ[i],k=uJ[i+1];float up=max(.3,-g.y/length(g));vec2 e=g.xz/max(.02,length(g.xz));/* \u3082\u3082\u304C\u524D\u3078\u4E0A\u304C\u308B\u3068\u3001\u540C\u3058\u9AD8\u3055\u3067\u5207\u3063\u305F\u592A\u3055\u306F\u3001\u524D\u3078\u306E\u3073\u308B */
    need=max(need,dot(q.xz-c,d)+t*(1.+(min(1./up,uDrape.x)-1.)*max(0.,dot(d,e))*smoothstep(0.,.12,y-k.y)));/* \u3072\u3056\u304B\u3089\u4E0B\u306F\u3001\u3059\u306D\u306B\u5F35\u308A\u3064\u304B\u305A\u3001\u3072\u3056\u304B\u3089\u305F\u308C\u308B */if(y<k.y)need=max(need,dot(k.xz-c,d)+t-(k.y-y)*.5);}return need;}
vec3 drape(vec3 p,float w,vec3 sw){vec2 c=uHip.xz,d=p.xz-c;float r=length(d);d/=max(r,.001);/* \u8170\u304C\u4E0B\u304C\u3063\u305F\u5206\u3060\u3051\u3001\u3059\u305D\u3082\u4E0A\u3052\u3066\u3001\u5730\u9762\u306B\u3082\u3050\u3089\u305B\u306A\u3044\u3002\u6A2A\u306B\u5E83\u304C\u3063\u305F\u5206\u3082\u4E0A\u304C\u308B */
  float y=p.y<uHip.y?uHip.y+(p.y-uHip.y)*mix(1.,clamp(uHip.y/.868,.6,1.),w*uDrape.y):p.y;y+=min(.12,max(0.,reach(c,d,y)-r)*.4)*w*uDrape.y*step(p.y,uHip.y);float need=reach(c,d,y),k=.03,h=clamp(.5+.5*(r-need)/k,0.,1.);r=mix(r,mix(need,r,h)+k*h*(1.-h),w);/* \u98A8\u3067\u5F8C\u308D\u3078\u6D41\u308C\u3066\u3082\u3001\u811A\u3088\u308A\u5185\u304C\u308F\u3078\u306F\u5165\u3089\u306A\u3044 */float back=dot(sw.xz,d);r+=w*max(0.,-back-max(0.,r-need-.012));vec3 o=vec3(c.x+d.x*r,y,c.y+d.y*r)+sw;
  // \u3051\u308A\u4E0A\u3052\u305F\u3059\u306D\uFF1A\u5E03\u306F\u3059\u306D\u306E\u4E0A\u306B\u306E\u308A\u3001\u3059\u305D\u306E\u5148\u304B\u3089\u8DB3\u304C\u51FA\u308B\uFF08\u5E03\u3092\u7A81\u304D\u306C\u3051\u306A\u3044\uFF09
  for(int i=0;i<6;i+=3){float g=kick(i);if(g<.01)continue;vec3 a=uJ[i+1],s=normalize(uJ[i+2]-a);vec2 e=normalize(s.xz);float dn=a.y-p.y,sd=(p.x-a.x)*e.y-(p.z-a.z)*e.x,m=g*w*smoothstep(.04,.2,dot(p.xz-c,e))*(1.-smoothstep(.05,.26,abs(sd)))*smoothstep(-.12,.04,dn);if(m<.001)continue;vec3 up=normalize(vec3(0.,1.,0.)-s*s.y);o=mix(o,a+s*max(dn,0.)+up*(.075-sd*sd*3.)+vec3(e.y,0.,-e.x)*sd,m);}
  return o;}
// \u524D\u8155\u304C\u3001\u3069\u308C\u3060\u3051\u6C34\u5E73\u304B\uFF08\u4E0B\u308D\u3057\u3066\u3044\u308B\u6642\u306F0\uFF09
float up(int i){vec3 s=uArm[i+2]-uArm[i+1];return smoothstep(.2,.5,1.+s.y/max(.02,length(s)));}
// \u30B9\u30AB\u30FC\u30C8\u306B\u5165\u308C\u308B\u3059\u305D\uFF1AuTuck\uFF1D(\u9AD8\u3055, \u3069\u308C\u3060\u3051\u7D30\u304F\u3059\u308B\u304B)\u3002\u305D\u306E\u4E0A\u3067\u5E03\u304C\u5C11\u3057\u3075\u304F\u3089\u3080
vec3 put(vec3 q){if(uTuck.y>0.){vec2 c=vec2(0.,.004);q.xz=c+(q.xz-c)*(1.-uTuck.y*smoothstep(uTuck.x+.075,uTuck.x+.004,q.y));}float hg=ex.z*.4;q.y+=hg;float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(q.y-1.13)/.105,b1=(q.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,q.z);q.x*=1.+tw*uBr.x*rb;q.z+=tw*((q.z-.005)*uBr.y*rb+fr*uBr.z*be);q.y+=tw*uBr.w*smoothstep(1.08,1.26,q.y);}
  vec3 p=bone(q,1.);if(hg>.001)p+=uHang[q.x>0.?0:1]*hg;vec3 sw=uSway*(ex.y*ex.y);if(ex.x>.004)p=drape(p,ex.x,sw);else p+=sw;
  // \u30B1\u30FC\u30D7\uFF1A\u8155\u306E\u4E0A\u306B\u306E\u3063\u3066\u3001\u8155\u306E\u5148\u304B\u3089\u305F\u308C\u308B\uFF08\u8155\u304C\u5E03\u3092\u7A81\u304D\u306C\u3051\u306A\u3044\uFF09
  if(uCape>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y)),d=p.xz-c;float r=length(d),r0=r,need=0.;d/=max(r,.001);
    // \u524D\u3084\u5F8C\u308D\u3078\u51FA\u3057\u305F\u624B\uFF1A\u3059\u305D\u304C\u524D\u8155\u306E\u4E0A\u306B\u306E\u3063\u3066\u6301\u3061\u4E0A\u304C\u308A\u3001\u624B\u306F\u305D\u306E\u4E0B\u304B\u3089\u51FA\u308B
    for(int i=0;i<6;i+=3){vec3 e=uArm[i+1],m=uArm[i+2]+(uArm[i+2]-e)*.6;vec2 o=m.xz-c;float am=length(o);vec2 u=o/max(am,.001);float ae=dot(e.xz-c,u),t=clamp((r0-ae)/max(.02,am-ae),0.,1.),yt=mix(e.y,m.y,t)+.05,g=0.;for(int k=0;k<4;k++){vec2 x=normalize(mix(mix(e,m,min(t+.12,1.)),m,float(k)/3.).xz-c);float sd=x.x*d.y-x.y*d.x;g=max(g,exp(-sd*sd*6.)*step(0.,dot(x,d)));}g*=smoothstep(0.,.09,am-r0)*up(i);float hc=dot(normalize(vec2(q.x,q.z+.005)),vec2(.7513,.66)),hm=.965-.12*hc-.09*pow(max(0.,hc),5.);/* \u30B1\u30FC\u30D7\u306E\u3059\u305D\u306E\u9AD8\u3055\uFF08hero.mjs \u306E hem \u3068\u540C\u3058\u5F0F\uFF09\u3002\u3075\u3061\u3069\u308A\u306E\u5E45\u306F\u3001\u3061\u3062\u3081\u306A\u3044 */if(p.y<yt)p.y=yt-(yt-p.y)*(1.-.93*g)-.93*g*max(0.,.013-max(0.,q.y-hm));}
    for(int i=0;i<6;i+=3)for(int k=0;k<9;k++){float t=float(k)/5.;vec3 s=k<6?mix(uArm[i],uArm[i+1],t):mix(uArm[i+1],uArm[i+2],t-1.);vec2 o=s.xz-c;float al=dot(o,d),sd=o.x*d.y-o.y*d.x,h=p.y-s.y;if(al<0.)continue;if(k>5)al=min(al,r0+.01+.4*(1.-up(i)));need=max(need,al+uCape-sd*sd*11.-max(0.,h)*.85-max(0.,-h)*.16);}float k=.03,h=clamp(.5+.5*(r-need)/k,0.,1.);r=mix(need,r,h)+k*h*(1.-h)+.006*min(0.,dot(normal.xz,normalize(q.xz)));/* \u6298\u308A\u8FD4\u3057\u306E\u5185\u304C\u308F\u306F\u3001\u5FC5\u305A\u8868\u3088\u308A\u5185 */p.xz=c+d*r;}
  // \u4E0B\u308D\u3057\u305F\u8155\u3068\u624B\u304C\u5F53\u305F\u308B\u6240\u306F\u3001\u5E03\u304C\u5185\u304C\u308F\u3078\u3078\u3053\u3080\uFF08\u8155\u304C\u670D\u306E\u4E2D\u3078\u3001\u3082\u3050\u3063\u3066\u898B\u3048\u306A\u3044\uFF09\u3002\u4E0A\u8155\u306F\u3001\u305D\u3067\u306A\u3057\u306E\u670D\u3060\u3051
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3)for(int j=0;j<2;j++){if(j==0&&uDent<.048)continue;vec3 a=uArm[i+j],b=uArm[i+j+1]-a,o=p-a;float t=clamp(dot(o,b)/dot(b,b),.1,j==0?1.:1.32);float h=max(0.,uDent-length(o-b*t));if(h>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y))-p.xz;p.xz+=normalize(c)*h;p+=normalize(bone(normal,0.))*min(h,.003);/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306F\u3001\u3046\u3089\u3078 */}}
  // \u8155\u304C\u3001\u307E\u308B\u3054\u3068\u670D\u306E\u4E2D\u306B\u5165\u3063\u3066\u3044\u308B\u6642\uFF1A\u305D\u306E\u5411\u304D\u306E\u5E03\u3092\u3001\u8155\u3088\u308A\u5185\u304C\u308F\u307E\u3067\u5F15\u304F
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3){vec3 e=uArm[i+1],w=uArm[i+2],m=w+(w-e)*.42;if(e.y-m.y<.16)continue;float t=clamp((e.y-p.y)/(e.y-m.y),0.,1.);vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y)),d=p.xz-c,o=mix(e,m,t).xz-c;float r=length(d);d/=max(r,.001);float al=dot(o,d);if(al<.06)continue;float side=abs(o.x*d.y-o.y*d.x),lim=max(.07,al-uDent+side*side*24.+max(0.,m.y-p.y)*1.3+max(0.,p.y-e.y)*1.3),h=clamp(.5+.5*(r-lim)/.02,0.,1.);p.xz=c+d*(mix(r,lim,h)-.02*h*(1.-h));}
  return p;}
void main(){vU=uv;vM=uv*uSheet;vec3 q=uLo+position*uSz+normal*uGrow,p=put(q),n=normalize(bone(normal,0.));if(uStick.w>.5){/* \u624B\u306B\u6301\u3064\u9577\u3044\u7269\uFF1A\u306B\u304E\u308B\u6240\u304B\u3089\u3001uStick \u306E\u5411\u304D\u3078\u307E\u3063\u3059\u3050 */vec3 d=uStick.xyz,a=normalize(cross(vec3(0.,0.,1.),d)),b=cross(d,a);p=uGrip-d*q.y+a*q.x+b*q.z;n=normalize(-d*normal.y+a*normal.x+b*normal.z);}p+=n*.003*ex.x;/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306E\u5185\u3068\u5916\u304C\u3001\u540C\u3058\u5834\u6240\u306B\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B */vY=q.y;
  if(ex.x>.004||ex.z>.004||uCape>0.){vec3 a=normalize(abs(normal.y)>.9?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.))),b=cross(normal,a);vec3 m=cross(put(q+a*.004)-p,put(q+b*.004)-p);float l=length(m);if(l>1e-7){m/=l;n=normalize(mix(n,dot(m,n)<0.?-m:m,.85));}}
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?uCape*.12:0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,Y1=`${zi}
uniform sampler2D map;uniform vec4 uBack;uniform vec3 uTone,uUnder,uBase;uniform float uEdge,uToon,uWeave,uAmt,uAlpha,uDen,uGloss,uScale,uDepth;uniform vec2 uClip;uniform vec4 uFine;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
// \u7E54\u308A\u76EE\u306E\u9AD8\u3055\uFF080\u301C1\uFF09\u3002m\uFF1D\u5E03\u306E\u4E0A\u306E\u5834\u6240\uFF08m\uFF09
float weave(vec2 m){float w=uWeave;m*=uScale;
  if(w<1.5){vec2 p=m*620.;float o=mod(floor(p.x)+floor(p.y),2.);vec2 f=fract(p)-.5;return o<.5?(1.-abs(f.x)*1.7)*.9:(1.-abs(f.y)*1.7)*.8;}
  if(w<2.5){vec2 p=vec2(m.x*430.,m.y*470.);float s=fract(p.x)-.5,v=fract(p.y+abs(s)*1.1);return (.35+.65*smoothstep(0.,.35,v)*smoothstep(1.,.6,v))*(1.-smoothstep(.36,.5,abs(s)));}
  if(w<3.5){vec2 p=m*430.;float o=mod(floor(p.x)+floor(p.y),2.);vec2 f=fract(p)-.5;float a=.7+.5*noise(vec2(floor(p.x)*3.1,p.y*.09)),b=.7+.5*noise(vec2(p.x*.09,floor(p.y)*2.7+40.));return o<.5?(1.-abs(f.x)*1.6)*a:(1.-abs(f.y)*1.6)*b;}
  if(w<4.5){float t=fract((m.x+m.y*1.0)*520.);return smoothstep(0.,.4,t)*smoothstep(1.,.65,t)*(.8+.35*noise(m*vec2(900.,120.)));}
  if(w<5.5){float t=fract(m.x*330.);return smoothstep(0.,.35,t)*smoothstep(1.,.65,t);}
  if(w<6.5){vec2 f=abs(fract(m*560.)-.5);return max(smoothstep(.28,.42,f.x),smoothstep(.28,.42,f.y));}
  if(w<7.5){float t=fract(m.x*700.);return .5+.5*sin(t*6.283);}
  if(w<8.5)return .5;
  if(w<9.5){vec2 p=m*420.;return .55+.45*noise(p)*noise(p*2.3+7.);}
  if(w<10.5)return .5;
  if(w<11.5){return .5+.5*sin((m.y*240.+noise(m*vec2(26.,90.))*5.));}
  if(w<12.5){vec2 p=m*190.;p.x+=.5*mod(floor(p.y),2.);vec2 f=fract(p)-.5;return smoothstep(.2,.34,length(f));}
  float s=sin(m.x*430.);return .5+.5*s*(.6+.6*noise(m*vec2(120.,260.)));}
void main(){if(vY<uClip.x||vY>uClip.y)discard;
  vec4 t=texture2D(map,vU);if(uEdge>0.){vec3 k=t.rgb*uTone,e=uWeave>7.5&&uWeave<8.5?k*vec3(.62,.42,.42):mix(k*.42,vec3(.11,.13,.22),.45);gl_FragColor=vec4(fogged(e*clamp((mix(uGndC,uSkyC,.6)+uSunC*.5)*1.05,0.,1.1),vP),1.);return;}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(!gl_FrontFacing)n=-n;if(dot(n,v)<-.2)n=-n;
  vec3 b=t.rgb*uTone;float skin=step(7.5,uWeave)*step(uWeave,8.5),fine=0.,hgt=.5;
  // \u7E54\u308A\u76EE\uFF1A1\u76EE\u304C\u753B\u9762\u306E1\u70B9\u3088\u308A\u7D30\u304B\u304F\u306A\u3063\u305F\u3089\u6D88\u3059
  if(uAmt>0.&&vM.x>=uFine.x&&vM.y>=uFine.y&&vM.x<=uFine.x+uFine.z&&vM.y<=uFine.y+uFine.w){float px=max(length(dFdx(vM)),length(dFdy(vM)))*uScale;float per=uWeave>11.5&&uWeave<12.5?.0053:uWeave>12.5?.0146:uWeave<1.5?.0016:.0021;fine=uAmt*(1.-smoothstep(per*.15,per*.36,px));if(fine>.01){hgt=weave(vM);vec3 e1=dFdx(vP),e2=dFdy(vP);float h1=dFdx(hgt),h2=dFdy(hgt);vec3 r1=cross(e2,n),r2=cross(n,e1);float dt=dot(e1,r1);vec3 g=sign(dt)*(h1*r1+h2*r2);vec3 nn=abs(dt)*n-g*.00026*fine;if(length(nn)>0.)n=normalize(nn);b*=mix(1.,.86+.24*hgt,fine);}}
  if(uToon>0.){n.y=max(n.y,-.12);n=normalize(n);}/* \u4E0B\u3092\u5411\u3044\u305F\u9762\uFF08\u307E\u305F\u306E\u4E0B\u3001\u3059\u305D\u306E\u3046\u3089\uFF09\u304C\u3001\u9ED2\u3044\u3057\u307F\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */
  float nv=max(0.,dot(n,v)),a=uAlpha;
  // \u30BF\u30A4\u30C4\uFF1A\u3046\u3059\u3044\u307B\u3069\u3001\u6B63\u9762\u306F\u808C\u306E\u8272\u304C\u307E\u3056\u308A\u3001\u307E\u308B\u307F\u306E\u306F\u3057\u307B\u3069\u6FC3\u3044\uFF08\u7CF8\u3092\u6A2A\u304B\u3089\u898B\u308B\u305F\u3081\uFF09
  if(uDen>0.){float k=1.-pow(1.-uDen,1./max(.16,nv));b=mix(uUnder,b,clamp(k,0.,1.));}
  float d=dot(n,uSun),sh=shadow(vP,n);if(!gl_FrontFacing&&skin<.5){d=min(d,-.1);b=mix(b*.72,uBack.rgb,uBack.a);}/* uBack\uFF1D\u3046\u3089\u5730\u306E\u8272 */
  float l=mix(smoothstep(-.18,.42,d),smoothstep(-.02,mix(.13,.05,uToon),d),mix(.55,.92,uToon)*(1.-skin))*sh,up=n.y*.5+.5;
  vec3 am=mix(uGndC,uSkyC,mix(.5,up,.7)),L=am+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
  // \u5F71\u306E\u4E2D\u306E\u8272\u306F\u3001\u9ED2\u304F\u305B\u305A\u3001\u5C11\u3057\u3042\u3056\u3084\u304B\u306B
  float lum=dot(b,vec3(.3,.59,.11));vec3 bs=mix(b,clamp(mix(vec3(lum),b,1.22),0.,1.)*mix(vec3(.95,.95,1.03),vec3(.95,1.0,1.12),uToon),(1.-l)*(1.-skin));
  vec3 c=bs*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;vec3 hv=normalize(uSun+v);float h=max(0.,dot(n,hv));
  c+=uSunC*(skin*.03*pow(h,22.)+uGloss*pow(h,mix(18.,60.,uGloss)))*l;
  c+=uSkyC*(.10+.06*skin)*pow(1.-nv,3.2)*(.35+.65*up);
  // \u900F\u3051\u308B\u5E03\uFF1A\u6B63\u9762\u306F\u3046\u3059\u304F\u3001\u6A2A\u304B\u3089\u898B\u305F\u6240\u30FB\u3072\u3060\u30FB\u3075\u3061\u30FB\u67C4\u306E\u6240\u306F\u6FC3\u3044
  if(uAlpha<1.){float thin=pow(1.-nv,1.6),pr=smoothstep(.03,.14,distance(t.rgb,uBase))*.62;a=clamp(uAlpha+(1.-uAlpha)*max(thin*.75,pr),0.,1.);a=mix(a,min(1.,a+.10*(hgt-.5)),fine);if(!gl_FrontFacing)a*=.8;c*=1.08;}
  if(uDepth>.5){gl_FragColor=vec4(0.);return;}
  /* \u767D\u3044\u5E03\u304C\u3001\u65E5\u306A\u305F\u3067\u771F\u3063\u767D\u306B\u3064\u3076\u308C\u306A\u3044\u3088\u3046\u306B */if(skin<.5)c=mix(c,.8+.19*(1.-exp(-(c-.8)/.19)),step(.8,c));
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function oh(i,t,e,n){let s=o=>{let c=new tt(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Fe,i,{map:{value:e},uLo:{value:new tt(...t.lo)},uSz:{value:new tt(...t.hi.map((o,c)=>o-t.lo[c]))},uSheet:{value:new ie(...t.size)},uBack:{value:new Kt(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:Array.isArray(n.tone)?new tt(...n.tone):s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:Array.isArray(n.under)?new tt(...n.under):s(n.under)},uWeave:{value:W1[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new Kt(0,0,0,0)},uGrip:{value:n.grip||new tt},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new ie(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uFine:{value:new Kt(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new ie(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new ie(...n.tuck||[0,0])},uClip:{value:new ie(...n.clip||[-9,9])}}),a=o=>new Ae(Object.assign({uniforms:r,vertexShader:X1,fragmentShader:Y1,side:Te},o));return n.edge?[a({side:Se})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:fs})]:[a({})]}var q1=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),hh=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Q1=i=>"#"+i.map(t=>Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")).join(""),hl=(i,t,e)=>{let n=hh(i),s=hh(t);return Q1(n.map((r,a)=>r+(s[a]-r)*e))},ge=Math.PI*2,Ls=(i,t,e,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-t;l<r+o+t;l+=t*.86,c++)for(let f=s-t+c%2*t/2;f<s+a+t;f+=t)n(f+(e()-.5)*t*.34,l+(e()-.5)*t*.34,e)},lh=(i,t)=>{i.beginPath();let e=t.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(t[e-1],t[0]);i.moveTo(...s);for(let r=0;r<e;r++)i.quadraticCurveTo(...t[r],...n(t[r],t[(r+1)%e]));i.fill()},ch={none(){},stripe(i,t,e){i.fillStyle=e.c;for(let n=Math.ceil(t[1]/e.g)*e.g;n<t[1]+t[3];n+=e.g)e.from!=null&&n<e.from||e.to!=null&&n>e.to||(i.fillRect(t[0],n,t[2],e.w),e.twin&&i.fillRect(t[0],n+e.w*2.1,t[2],e.w))},pin(i,t,e){i.fillStyle=e.c;let n=Math.ceil(t[2]/2/e.g);for(let s=-n;s<=n;s++){let r=s*e.g+(e.off||0);i.fillRect(r-e.w/2,t[1],e.w,t[3]),e.twin&&i.fillRect(r+e.w*1.6,t[1],e.w,t[3]),e.c2&&(i.fillStyle=e.c2,i.fillRect(r+e.g/2-e.w*.2,t[1],e.w*.4,t[3]),i.fillStyle=e.c)}},gingham(i,t,e){i.fillStyle=e.c,i.globalAlpha=.5;for(let n=Math.floor(t[0]/e.g)*e.g;n<t[0]+t[2];n+=e.g)i.fillRect(n,t[1],e.g/2,t[3]);for(let n=Math.floor(t[1]/e.g)*e.g;n<t[1]+t[3];n+=e.g)i.fillRect(t[0],n,t[2],e.g/2);i.globalAlpha=1},madras(i,t,e){let n=[[0,.5,e.c],[.62,.06,e.c2],[.76,.14,e.c3||e.c2],[.94,.03,e.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=t[s],l=c+t[2+s];for(let f=Math.floor(c/e.g)*e.g+r*e.g;f<l;f+=e.g)s?i.fillRect(t[0],f,t[2],a*e.g):i.fillRect(f,t[1],a*e.g,t[3])}i.globalAlpha=1},dots(i,t,e,n){i.fillStyle=e.c;let s=e.g,r=0;for(let a=Math.floor(t[1]/s)*s;a<t[1]+t[3]+s;a+=s*.5,r++)for(let o=Math.floor(t[0]/s)*s+r%2*s/2;o<t[0]+t[2]+s;o+=s)i.beginPath(),i.arc(o,a,e.w,0,ge),i.fill()},leaf(i,t,e,n){Ls(t,e.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ge);let o=e.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?e.c:e.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=e.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*ge/5),lh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=e.c4||e.c,i.beginPath(),i.arc(0,0,o*.1,0,ge),i.fill()}i.restore()})},floret(i,t,e,n){Ls(t,e.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ge);let o=e.g*(.17+.07*a());i.strokeStyle=e.c2,i.lineWidth=e.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=e.c2,lh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?e.c:e.c3||e.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*ge/5)*o*.62,Math.sin(c*ge/5)*o*.62,o*.46,0,ge),i.fill();i.fillStyle=e.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,ge),i.fill(),i.restore()})},ripple(i,t,e,n){Ls(t,e.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*ge,l=e.g*(.08+.03*a());i.strokeStyle=a()<.75?e.c:e.c2;for(let f=1;f<=o;f++)i.lineWidth=e.g*.022*(1.4-f/o*.7),i.beginPath(),i.ellipse(s,r,l*f*1.35,l*f*.8,0,c+f*.7,c+f*.7+ge*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=e.c3,i.beginPath(),i.arc(s+l,r+l*.4,e.g*.03,0,ge),i.fill())})},pinwheel(i,t,e,n){Ls(t,e.g,n,(s,r,a)=>{let o=e.g*(.24+.12*a()),c=[e.c,e.c2,e.c3];i.save(),i.translate(s,r),i.rotate(a()*ge);let l=Math.floor(a()*3);for(let f=0;f<4;f++)i.save(),i.rotate(f*ge/4),i.fillStyle=c[(l+f%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=e.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,ge),i.fill(),i.restore()})},asagao(i,t,e,n){Ls(t,e.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=e.g*(.2+.07*a()),c=a()<.6?e.c:e.c2;i.strokeStyle=e.c3,i.lineWidth=e.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=e.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),lh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let f=l/40*ge,m=o*(1+.05*Math.cos(f*5));i.lineTo(Math.cos(f)*m,Math.sin(f)*m)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*ge/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,ge),i.fill(),i.restore()})},flock(i,t,e,n){i.fillStyle=e.c,Ls(t,e.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*ge;i.moveTo(s,r),i.arc(s+Math.cos(c)*e.w,r+Math.sin(c)*e.w,e.w*.5,0,ge)}i.fill()})},drops(i,t,e,n){for(let s=0;s<(e.n||420);s++){let r=e.bot+(e.top-e.bot)*n()**1.9,a=t[0]+t[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=e.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,ge),i.fill(),i.globalAlpha=.95,i.fillStyle=e.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,ge),i.fill()}i.globalAlpha=1},dip(i,t,e){let n=i.createLinearGradient(0,e.from,0,e.to);n.addColorStop(0,e.c),n.addColorStop(1,e.c+"00"),i.fillStyle=n,i.fillRect(...t)},block(i,t,e){for(let[n,s,r]of e.b)i.fillStyle=r,i.fillRect(t[0],n,t[2],s-n)}},J1={wave(i,t){i.strokeStyle=t.c,i.lineCap="round";for(let e=0;e<4;e++){i.lineWidth=.0075-e*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*t.s*(1-e*.13),r=-e*t.s*.115+Math.sin(n/60*ge*2.5+e*1.1)*t.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,t){i.fillStyle=t.c,i.fillRect(-t.s/2,.004,t.s,t.w||.012),i.fillStyle=t.c2||t.c,i.fillRect(-t.s/2,-.004-(t.w||.012),t.s,t.w||.012)},sun(i,t){i.fillStyle=t.c,i.beginPath(),i.arc(0,0,t.s*.3,0,ge),i.fill(),i.lineWidth=t.s*.055,i.strokeStyle=t.c2,i.lineCap="round";for(let e=0;e<14;e++){let n=e/14*ge;i.beginPath(),i.moveTo(Math.cos(n)*t.s*.39,Math.sin(n)*t.s*.39),i.lineTo(Math.cos(n)*t.s*(.47+.05*(e%2)),Math.sin(n)*t.s*(.47+.05*(e%2))),i.stroke()}},wheel(i,t){i.strokeStyle=t.c,i.lineWidth=t.s*.05;for(let e of[-.27,.27])i.beginPath(),i.arc(e*t.s,0,t.s*.2,0,ge),i.stroke();i.lineWidth=t.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*t.s,0),i.lineTo(-.1*t.s,.23*t.s),i.lineTo(.17*t.s,.23*t.s),i.lineTo(-.02*t.s,0),i.closePath(),i.moveTo(-.1*t.s,.23*t.s),i.lineTo(-.02*t.s,0),i.moveTo(.27*t.s,0),i.lineTo(.14*t.s,.32*t.s),i.lineTo(.21*t.s,.35*t.s),i.stroke()}};function cd(i,t,e){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*e),r.height=Math.round(s*e);let a=r.getContext("2d"),o=t.c||"#ffffff",c=t.edge||hl(o,"#1c1830",.28),l=[...i.name+o].reduce((_,b)=>_*31+b.charCodeAt(0)>>>0,7),f=t.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(_,b)=>{let S=i.panels[_];if(!S)return;let[R,k,B,N,z,V]=S;a.save(),a.beginPath(),a.rect((R-.005)*e,(k-.005)*e,(B+.01)*e,(N+.01)*e),a.clip(),a.setTransform(e,0,0,-e,(R-z)*e,(k+N+V)*e),b(a,[z-.01,V-.01,B+.02,N+.02],_),a.restore()},u=(_,b)=>_.forEach(S=>m(S,b)),p=(_,b,S,R)=>{a.strokeStyle=R||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let k=5;k>0;k--)a.globalAlpha=S/5,a.lineWidth=b*k/5,a.beginPath(),_.length===4?(a.moveTo(..._[0]),a.bezierCurveTo(..._[1],..._[2],..._[3])):_.forEach((B,N)=>N?a.lineTo(...B):a.moveTo(...B)),a.stroke();a.globalAlpha=1},g=(_,b,S)=>{a.strokeStyle=b||c,a.lineWidth=S||.0016,a.setLineDash([.006,.0032]),a.beginPath(),_.forEach((R,k)=>k?a.lineTo(...R):a.moveTo(...R)),a.stroke(),a.setLineDash([])},T=(_,b,S)=>{a.strokeStyle=S||c,a.lineWidth=b||.002,a.beginPath(),_.forEach((R,k)=>k?a.lineTo(...R):a.moveTo(...R)),a.stroke()},v=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(_=>i.panels[_]),h=[].concat(t.print||[]);for(let _ of h)u(_.on||v.filter(b=>b!=="eri"&&b!=="upper"),(b,S,R)=>ch[_.p](b,S,_,q1(l+R.length*977+R.charCodeAt(1))));t.sleeve&&m("sleeve",(_,b)=>{_.fillStyle=t.sleeve,_.fillRect(...b)});for(let[_,b]of Object.entries(t.parts||{}))m(_,(S,R)=>{S.fillStyle=b,S.fillRect(...R)});for(let _ of t.mark||[])m(_.on,b=>{b.save(),b.translate(_.u,_.v),_.rot&&b.rotate(_.rot),J1[_.m](b,_),b.restore()});let x=f?.4:1,w=i.name,A=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(w)){for(let _ of["front","back"])m(_,()=>{for(let b of[1,-1])p([[b*.215,1.15],[b*.17,1.135],[b*.12,1.11],[b*.07,1.1]],.02,.066*x),p([[b*.21,1.12],[b*.17,1.08],[b*.13,1.02],[b*.115,.95]],.02,.054*x),p([[b*.2,1],[b*.16,.985],[b*.1,.995],[b*.05,.98]],.02,.038*x),p([[b*.13,A+0],[b*.125,A+.06],[b*.14,A+.1],[b*.15,A+.15]],.024,.041*x)});m("sleeve",()=>{for(let _ of[-.14,-.02,.1])p([[_,.17],[_+.02,.21],[_-.01,.25],[_+.015,i.hide.arm||.3]],.02,.046*x)})}if(/wide|shorts|runner|slim/.test(w))for(let _ of["front","back"])m(_,()=>{for(let b of[1,-1])p([[b*.02,.8],[b*.06,.825],[b*.1,.83],[b*.16,.86]],.022,.066),p([[b*.025,.78],[b*.06,.77],[b*.1,.745],[b*.14,.75]],.02,.05),p([[b*.11,.72],[b*.1,.6],[b*.115,.45],[b*.105,A]],.034,.041)});let E=hh(o).reduce((_,b)=>_+b,0)<330,y=E?hl(o,"#060a1c",.5):hl(o,"#1b2c5e",.34),d=(_,b,S,R)=>{let k=[],B=[];for(let N=0;N<=14;N++){let z=N/14,V=1-z,X=V*V*_[0]+2*V*z*b[0]+z*z*S[0],J=V*V*_[1]+2*V*z*b[1]+z*z*S[1],Z=2*V*(b[0]-_[0])+2*z*(S[0]-b[0]),U=2*V*(b[1]-_[1])+2*z*(S[1]-b[1]),I=Math.hypot(Z,U)||1,O=R*Math.sin(Math.PI*z**.7)*.5;k.push([X-U/I*O,J+Z/I*O]),B.unshift([X+U/I*O*.35,J-Z/I*O*.35])}a.fillStyle=y,a.globalAlpha=.62,a.beginPath(),[...k,...B].forEach((N,z)=>z?a.lineTo(...N):a.moveTo(...N)),a.fill(),a.globalAlpha=1},M=_=>{_(1),_(-1)};if(/slim/.test(w)){let _=w==="barrel";for(let b of["front","back"])m(b,()=>M(S=>{if(d([S*.012,.825],[S*.05,.85],[S*.115,.875],.008),d([S*.012,.8],[S*.05,.795],[S*.1,.77],.009),d([S*.02,.775],[S*.05,.74],[S*.07,.68],.009),d([S*.13,.56],[S*.1,.535],[S*.055,.545],.01),d([S*.03,.5],[S*.07,.49],[S*.115,.505],.008),d([S*.04,.2],[S*.07,.215],[S*.105,.205],.007),d([S*.12,.25],[S*.09,.235],[S*.06,.245],.0065),_){for(let R of[.045,.085])d([S*R,.985],[S*(R+.006),.86],[S*(R+.012),.64],.013);d([S*.15,.62],[S*.165,.45],[S*.13,.22],.016)}else d([S*.055,.985],[S*.06,.95],[S*.063,.9],.006)}))}if(w==="cape"&&t.bind)for(let _ of["front","back"])m(_,(b,S)=>{let R=B=>.965-.12*Math.cos(B-.85)-.09*Math.max(0,Math.cos(B-.85))**5;b.fillStyle=t.bind,b.beginPath();let k=[];for(let B=0;B<=160;B++){let N=S[0]+S[2]*B/160,z=_==="front"?N/.24:-Math.sign(N||1)*(Math.PI-Math.abs(N)/.24);k.push([N,R(z)+.011])}b.moveTo(S[0],S[1]),k.forEach(B=>b.lineTo(...B)),b.lineTo(S[0]+S[2],S[1]),b.fill()});if(w==="cape")for(let _ of["front","back"])m(_,()=>{for(let[b,S,R]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])d([b*.62,1.27],[b*.92,1.12],[b*1.06,S],R)});let L=t.stitch===void 0?c:t.stitch;if(i.panels.front&&L&&(u(["front","back"],(_,b)=>{if(!/yukata/.test(w))for(let S of[.016,.0185])g([[b[0],A+S+(w==="blouse"?.02:0)],[b[0]+b[2],A+S+(w==="blouse"?.02:0)]],L)}),m("sleeve",(_,b)=>{let S=b[1]+b[3]-.04;g([[b[0],S-.016],[b[0]+b[2],S-.016]],L)})),/wide|shorts|runner|slim/.test(w)&&(m("front",()=>{T([[0,.99],[0,.8]],.0016),w!=="runner"&&(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let _ of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(_*.105,.965),a.quadraticCurveTo(_*.12,.9,_*.2,.885),a.stroke()}),m("back",()=>{if(T([[0,.99],[0,.8]],.0016),w!=="runner")for(let _ of[1,-1]){let b=_*.095;T([[b-.045,.915],[b+.045,.915],[b+.045,.835],[b,.815],[b-.045,.835],[b-.045,.915]],.0018)}}),t.side&&u(["front","back"],(_,b,S)=>{_.fillStyle=t.side;for(let R of[1,-1])_.fillRect(R>0?.212:-.4,b[1],.188,b[3])}),m("rib",(_,b)=>{_.fillStyle=t.waist||o,_.fillRect(...b),t.cord&&(_.strokeStyle=t.cord,_.lineWidth=.004)})),m("rib",(_,b)=>{t.rib&&(_.fillStyle=t.rib,_.fillRect(...b))}),m("pocket",(_,b)=>{T([[b[0]+.02,b[1]+b[3]-.042],[b[0]+b[2]-.02,b[1]+b[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(_,b)=>{_.fillStyle=t.button||hl(o,"#ffffff",.6),_.fillRect(...b),_.fillStyle="rgba(30,20,40,.55)";for(let[S,R]of[[-1,-1],[1,1],[-1,1],[1,-1]])_.beginPath(),_.arc(S*.0011,.01+R*.0011,7e-4,0,ge),_.fill()}),w==="yukata"&&(m("front",(_,b)=>p([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>T([[0,.08],[0,1.4]],.0016)),u(["sfront","sback"],(_,b)=>{p([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),p([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(_,b)=>{_.fillStyle=t.eri||o,_.fillRect(...b)}),m("obi",(_,b)=>{_.fillStyle=t.obi,_.fillRect(...b),ch.stripe(_,b,{w:.0035,g:.027,c:t.obi2}),_.fillStyle=t.obi3||t.obi2,_.fillRect(b[0],1.044,b[2],.009)}),m("knot",(_,b)=>{_.fillStyle=t.obi,_.fillRect(...b),ch.stripe(_,b,{w:.0035,g:.027,c:t.obi2}),p([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),p([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let _=t.sole||"#f6f3ea",b=i.panels.upper&&(S=>m("upper",(R,k)=>{for(let B of[0,.16])R.save(),R.beginPath(),R.rect(k[0],B?.158:-.02,k[2],B?.2:.178),R.clip(),R.translate(0,B),S(R,k),R.restore()}));m("sole",(S,R)=>{if(S.fillStyle=_,S.fillRect(...R),t.sole2&&(S.fillStyle=t.sole2,S.fillRect(R[0],w==="canvas"?.014:-.02,R[2],w==="canvas"?.004:.027)),w==="espa")for(let k=0;k<90;k++)S.fillStyle=k%2?"#c79a5a":"#e4c48a",S.save(),S.translate(-.15+k*.0037,0),S.transform(1,0,.6,1,0,0),S.fillRect(0,-.02,.0037,.06),S.restore()}),w==="racer"&&b(S=>{S.fillStyle=t.c2,S.beginPath(),S.moveTo(-.11,0),S.lineTo(-.045,0),S.quadraticCurveTo(-.045,.06,-.07,.125),S.lineTo(-.12,.125),S.fill(),S.beginPath(),S.moveTo(.145,0),S.lineTo(.09,0),S.quadraticCurveTo(.098,.028,.08,.08),S.lineTo(.15,.08),S.fill(),S.strokeStyle=t.c3,S.lineWidth=.007,S.lineCap="round";for(let R of[0,.014])S.beginPath(),S.moveTo(-.034+R,.028),S.quadraticCurveTo(.012+R,.034,.036+R,.062),S.stroke()}),w==="canvas"&&b(S=>{g([[-.03,.02],[-.028,.1]],t.c3||c),g([[.022,.02],[.03,.05],[.02,.09]],t.c3||c),S.fillStyle=t.c2||c,S.fillRect(-.105,.05,.022,.06)}),m("cap",(S,R)=>{S.fillStyle=_,S.fillRect(...R)}),m("lace",(S,R)=>{S.fillStyle=t.lace||"#ffffff",S.fillRect(...R)}),w==="sport"&&b(S=>{S.fillStyle=t.c2||c,S.fillRect(-.15,.046,.32,.0014),S.fillRect(-.15,.053,.32,.0014)}),m("buckle",(S,R)=>{S.fillStyle=t.metal||"#e6d3a0",S.fillRect(...R)}),m("wood",(S,R)=>{S.fillStyle=t.wood||"#d9b07c",S.fillRect(...R),t.top&&(S.fillStyle=t.top,S.fillRect(R[0],.0065,R[2],.02))}),m("strap",(S,R)=>{if(S.fillStyle=t.strap||"#c8354a",S.fillRect(...R),t.strap2){S.fillStyle=t.strap2;for(let k=0;k<26;k++)S.beginPath(),S.arc(-.1+k*.008,.03+k%2*.004-.002,.0011,0,ge),S.fill()}})}return w==="legs"&&t.leg&&m("skin",(_,b)=>{let S=t.leg;if(S.p==="dots"){_.fillStyle=S.c;for(let R=0,k=.1;k<.8;k+=.02,R++)for(let B=-.36+R%2*.0125;B<.36;B+=.025)_.beginPath(),_.arc(B,k,.0034,0,ge),_.fill()}if(S.p==="rib"){_.fillStyle=S.c;for(let R=-.36;R<.36;R+=.0125)_.fillRect(R,0,.0036,.9)}if(S.p==="seam"){_.fillStyle=S.c;for(let R of[-.18,.18])_.fillRect(R+Math.sign(R)*.079,0,.007,.9)}if(S.p==="panel"){_.fillStyle=S.c;for(let R of[-1,1])_.beginPath(),_.moveTo(R*.235,.8),_.bezierCurveTo(R*.235,.6,R*.27,.5,R*.25,.3),_.lineTo(R*.262,.1),_.lineTo(R*.285,.1),_.bezierCurveTo(R*.275,.3,R*.3,.5,R*.262,.8),_.fill()}if(S.p==="diamond"){_.strokeStyle=S.c,_.lineWidth=.0016;let R=.03;for(let k=-1.2;k<1.2;k+=R)_.beginPath(),_.moveTo(k,0),_.lineTo(k+.42,.9),_.moveTo(k,0),_.lineTo(k-.42,.9),_.stroke()}}),r}var Vi={weave:"poplin"},Rr={weave:"jersey"},Mi={weave:"linen"},j1={weave:"denim"},hd={nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE"},Wi={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...Rr,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{...Mi,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...Rr,c:"#f6f3ea"}],["shorts",{...Mi,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{...Mi,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...Vi,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...j1,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...Rr,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...Vi,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...Rr,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{...Mi,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{...Mi,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...Vi,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u81EA\u8EE2\u8ECA\u306E\u5370\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",mark:[{on:"front",m:"wheel",u:0,v:1.07,s:.19,c:"#26304a"}],print:[{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...Vi,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...Vi,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{...Mi,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...Rr,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{...Mi,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...Vi,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{...Mi,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...Vi,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var K1=["tee","singlet","camp","over","blouse","dress","yukata","knit"],Z1=["skirt","wide","shorts","runner","dress","yukata","slim"];function ud(i){let t=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),e=[];return t.some(n=>K1.includes(n)&&n!=="over")||e.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),t.some(n=>Z1.includes(n))||e.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),e}var $1=/^slim$/,fd=[.941,.69,.643];async function dd(i){let t=await fetch(i);if(!t.ok)throw new Error("wear.bin "+t.status);let e=new Uint8Array(await t.arrayBuffer());e[0]===31&&e[1]===139&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let n=new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let f=e.slice(r+l.at,r+l.at+l.bin).buffer,m=new Ye,u=l.n,p=0,g=(T,v)=>{let h=new T(f,p,v);return p+=h.byteLength,h};m.setIndex(new we(g(Uint16Array,l.ni),1));for(let[T,v,h,x]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])m.setAttribute(T,new we(g(v,u*h),h,!!x));return this.g=m}};let o=l=>{let f=l.geometry,m=f.attributes,u=l.material.uniforms,p=u.map.value.image,g=document.createElement("canvas");g.width=p.width,g.height=p.height;let T=g.getContext("2d",{willReadFrequently:!0});T.drawImage(p,0,0);let v=T.getImageData(0,0,g.width,g.height).data,h=[];for(let x=0;x<m.position.count;x++){if(m.sway.getX(x)>0||Math.hypot(...fd.map((y,d)=>m.shade.getComponent(x,d)-y))>.03)continue;let w=Math.abs(u.uLo.value.x+m.position.getX(x)*u.uSz.value.x),A=u.uLo.value.y+m.position.getY(x)*u.uSz.value.y;if(!(w>.5||A>1.31&&A<1.36&&w<.05))continue;let E=(Math.min(g.height-1,Math.floor(m.uv.getY(x)*g.height))*g.width+Math.min(g.width-1,Math.floor(m.uv.getX(x)*g.width)))*4;h.push([v[E],v[E+1],v[E+2]])}return h.length?(h.sort((x,w)=>x[0]+x[1]+x[2]-w[0]-w[1]-w[2]),h[Math.floor(h.length*.6)].map(x=>x/255)):[.95,.8,.7]};function c(l,f,m){m=m||{};let u=ud(f);if(u.length)throw new Error(f.id+"\uFF1A"+u.join("\u3001"));let p=l.root.children.find(lt=>lt.isMesh&&lt.geometry.attributes.shade),g=p.material.uniforms,T=p.geometry,v=m.px||900,h=new Qe,x=[],w=o(p),A=l.root.children.filter(lt=>lt.isMesh&&lt.geometry.attributes.shade).map(lt=>{let D=lt.geometry,vt=D.attributes,wt=D.index,kt=wt?wt.count:vt.position.count,mt=wt?Bt=>wt.getX(Bt):Bt=>Bt,Qt=[];for(let Bt=0;Bt<kt;Bt+=3){let Tt=mt(Bt),F=Math.abs(g.uLo.value.x+vt.position.getX(Tt)*g.uSz.value.x),C=g.uLo.value.y+vt.position.getY(Tt)*g.uSz.value.y,it=vt.sway.getX(Tt)>0||Math.abs(vt.shade.getZ(Tt)-.353)<.004,_t=Math.hypot(...fd.map((ft,Ct)=>vt.shade.getComponent(Tt,Ct)-ft))<.03;(it||C>1.355||_t&&(F>.53||F<.075&&C>1.308))&&Qt.push(Tt,mt(Bt+1),mt(Bt+2))}return D.setIndex(Qt),[D,wt]}),E=Array.from({length:6},()=>new tt),y=Array.from({length:6},()=>new tt),d={uB:g.uB,uBr:g.uBr,uH:g.uH,uAt:g.uAt,uSway:{value:new tt},uHip:{value:new tt},uHang:{value:[new tt(0,-1,0),new tt(0,-1,0)]},uJ:{value:E},uArm:{value:y}},M=(()=>{let lt=document.createElement("canvas");lt.width=lt.height=4;let D=lt.getContext("2d");return D.fillStyle="#fff",D.fillRect(0,0,4,4),lt})();function L(lt,D,vt){let wt=a[lt];if(!wt)throw new Error("\u670D\u304C\u306A\u3044 "+lt);let kt=wt.make(),mt=new nr(D?cd(wt.h,D,Math.min(v,2048/Math.max(...wt.h.size))):M);mt.colorSpace=ln,mt.flipY=!1,mt.anisotropy=8;let Qt=f.line&&!(vt.alpha<1)?f.line:0,Bt=oh(d,wt.h,mt,{toon:f.toon,...vt}).concat(Qt?oh(d,wt.h,mt,{...vt,edge:Qt}):[]),Tt=Bt.map((F,C)=>{let it=new Me(kt,F);return it.frustumCulled=!1,it.renderOrder=vt.alpha<1?20+C:0,h.add(it),it});return x.push({name:lt,L:Tt,t:mt,g:kt}),Tt}let _=(lt,D)=>lt.forEach(vt=>vt.geometry=D),b=(lt,D)=>{let vt=a[lt],wt=vt.make().clone(),kt=wt.attributes.position,mt=vt.h.lo,Qt=vt.h.hi,Bt=[];for(let Tt=0;Tt<wt.index.count;Tt+=3){let F=[0,1,2].map(C=>wt.index.getX(Tt+C));F.some(C=>D(Math.abs(mt[0]+kt.getX(C)*(Qt[0]-mt[0])),mt[1]+kt.getY(C)*(Qt[1]-mt[1])))&&Bt.push(...F)}return wt.setIndex(Bt),wt},S=f.wear.filter(([,lt])=>!(lt.alpha<1)).map(([lt])=>a[lt].h.hide),R=Math.max(0,...S.map(lt=>lt.arm||0)),k=Math.min(9,...S.map(lt=>lt.leg||9)),B=a[f.shoe[0]].h.hide.foot,N=f.tights,z={weave:"skin",amt:0,tone:w};{let lt=L("arms",null,z);R&&_(lt,b("arms",D=>D>R))}{let lt=L("chest",null,{...z,grow:-.0015});R&&_(lt,b("chest",D=>D<.07))}let V=N?{weave:"tights",tone:null,under:w,den:N.den,gloss:N.gloss||0,amt:N.den<.9?.25:.5}:null,X=k>1?.8:k;(!N||N.hem)&&!a[f.shoe[0]].h.hide.shin&&_(L("legs",null,z),b("legs",(lt,D)=>D<(N?N.hem+.02:X))),N&&_(L("legs",{c:N.c,leg:N.leg},{...V,grow:.0016,lift:.001}),b("legs",(lt,D)=>D<X&&D>(N.hem||0))),B||(N&&N.foot!==0?L("feet",{c:N.c},{...V,grow:4e-4}):L("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},z));let J=new Kt(0,-1,0,1),Z=new tt,U=.745,I=0,O=lt=>f.wear.some(([D])=>D===lt),G=f.wear.filter(([lt])=>a[lt].h.hide.hem),j=O("skirt"),Q=j?9:Math.min(9,...G.filter(([lt,D])=>lt!=="over"&&!(D.alpha<1)).map(([lt])=>a[lt].h.hide.hem)),H={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026},K={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.016,post:.023,cape:.034,umbrella:.004};for(let[lt,D]of f.wear){let vt=G.some(([kt])=>kt===lt),wt=j&&vt&&!(D.alpha<1);L(lt,D,{stick:lt==="umbrella"?J:null,grip:Z,back:D.back,lift:K[lt]?K[lt]:D.alpha<1?.045:lt==="over"?.013:vt?.009:j?.014:.004,strap:lt==="singlet"||lt==="dress"?.034:0,weave:D.weave,base:D.c,alpha:D.alpha,gloss:D.gloss,amt:D.amt,scale:D.scale,pad:wt?0:H[lt],drape:vt?[1.5,0]:null,toon:f.toon&&$1.test(lt)?.45:f.toon,cape:lt==="cape"?.043:0,dent:/^(cape|umbrella)$/.test(lt)?0:lt==="singlet"||lt==="dress"||lt==="knit"?.05:.046,tuck:wt?[.985,.19]:null,clip:wt?[.978,9]:!vt&&Q<9&&!(D.alpha<1)?[-9,Q+.03]:null}).forEach(kt=>{lt!=="over"&&vt&&O("over")&&(kt.geometry=b(lt,(mt,Qt)=>mt<(Qt>1?.1:.15)))})}{let[lt,D]=f.shoe;L(lt,D,{lift:.003,fine:a[lt].h.panels.upper,weave:D.weave||(lt==="strappy"?"leather":lt==="geta"?"wood":lt==="canvas"?"poplin":"none"),gloss:D.gloss==null?.06:D.gloss})}l.root.add(h);let nt=a[f.shoe[0]].h.lift*g.uH.value,rt=lt=>({p:lt.clone(),v:new tt}),W=rt(new tt),st=[rt(new tt(0,-1,0)),rt(new tt(0,-1,0))],Y=new tt,et=new tt,ut=new tt,yt=new tt,ht=!0,At=(lt,D,vt,wt)=>{for(let kt=0,mt=Math.max(1,Math.ceil(wt/.008)),Qt=wt/mt;kt<mt;kt++)lt.v.addScaledVector(Y.copy(et).sub(lt.p).multiplyScalar(D).addScaledVector(lt.v,-vt),Qt),lt.p.addScaledVector(lt.v,Qt)},bt=(lt,D)=>(D.copy(l.bone(lt)).sub(g.uAt.value).divideScalar(g.uH.value),D);function St(lt,D){D=D||{};let vt=D.yaw||0,wt=D.v||0,kt=g.uB.value,mt=Math.sin(vt),Qt=Math.cos(vt);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((Tt,F)=>bt(Tt,E[F])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((Tt,F)=>bt(Tt,y[F]));{let Tt=y[4],F=y[5];Z.copy(F).addScaledVector(Y.copy(F).sub(Tt).normalize(),.075);let C=Math.min(1,(Z.y+nt/g.uH.value)/U),it=Math.sqrt(1-C*C),_t=Math.cos(vt),ft=Math.sin(vt);Y.set((-.8*_t+.6*ft)*it,-C,(.8*ft+.6*_t)*it);let Ct=Math.max(0,Math.min(1,(wt-.8)/1.2));I+=(Ct-I)*(ht?1:1-Math.exp(-lt/.18));let Rt=.42*Math.max(0,Math.min(1,((F.x-(E[0].x+E[3].x)/2)*mt+(F.z-(E[0].z+E[3].z)/2)*Qt)/.2));Y.lerp(et.set(-mt*Rt-_t*.08,-.9,-Qt*Rt+ft*.08),I).normalize(),J.set(Y.x,Y.y,Y.z,1),Z.addScaledVector(Y,-.035*I),Z.x-=_t*.02*I,Z.z+=ft*.02*I}d.uHip.value.copy(E[0]).add(E[3]).multiplyScalar(.5);let Bt=d.uHip.value;ht&&ut.copy(Bt),yt.copy(Bt).sub(ut).divideScalar(Math.max(lt,.001)),ut.copy(Bt),et.set(-mt*Math.min(.09,wt*.017)-yt.x*.05,-Math.max(-.4,Math.min(.4,yt.y))*.05,-Qt*Math.min(.09,wt*.017)-yt.z*.05),ht&&(W.p.copy(et),W.v.set(0,0,0)),At(W,90,11,Math.min(lt,.05)),d.uSway.value.copy(W.p),[["left",1],["right",-1]].forEach(([,Tt],F)=>{let C=(F?15:7)*3;et.set(-kt[C].y,-kt[C+1].y,-kt[C+2].y).multiplyScalar(.22);let it=Math.max(0,-kt[C+1].x*Tt),_t=.3+.55*it+wt*.05,ft=.16+.1*it;et.x+=Math.cos(vt)*Tt*ft-mt*_t,et.z+=-Math.sin(vt)*Tt*ft-Qt*_t,et.y-=1,et.normalize(),ht&&(st[F].p.copy(et),st[F].v.set(0,0,0)),At(st[F],70,9,Math.min(lt,.05)),d.uHang.value[F].copy(st[F].p)}),ht=!1}return{root:h,step:St,off:()=>{l.root.remove(h);for(let[lt,D]of A)lt.setIndex(D);for(let lt of x){lt.t.dispose();for(let D of lt.L)D.material.dispose(),D.geometry!==lt.g&&D.geometry.dispose()}},lift:nt,reset(){ht=!0},tris:x.reduce((lt,D)=>lt+D.L[0].geometry.index.count/3,0)+T.index.count/3,draws:x.reduce((lt,D)=>lt+D.L.length,1),skin:w,U:d,made:x}}return{dress:c,items:a}}var Wn=i=>document.getElementById(i),Vn=new URLSearchParams(location.search),uh=(i,t,e)=>Math.max(t,Math.min(e,i)),gd=Object.keys(Wi),mh={stand:["\u7ACB\u3064",0],walk:["\u6B69\u304F",1.4],run:["\u8D70\u308B",5]},Ce={who:Vn.get("who")||"nagi",look:Vn.get("look")||"town",act:Vn.get("act")||"stand"};Ce.who!=="all"&&!Wi[Ce.who]&&(Ce.who="nagi");Wi.nagi.some(i=>i.id===Ce.look)||(Ce.look="town");mh[Ce.act]||(Ce.act="stand");var gh=null,vd=null,Ns=[],pd=0,Fs=+(Vn.get("yaw")||-.45),Pr=+(Vn.get("pitch")||.06),Bs=+(Vn.get("zoom")||1),Ir=+(Vn.get("high")||.83),fh=0,Lr=[1,1],ul={},dh=new Bo({canvas:Wn("cv"),antialias:!0,preserveDrawingBuffer:Vn.has("still")}),pl=new js,Ds=new We(20,1,.05,60),vh=[230/255,236/255,234/255];Fe.uBg.value.setRGB(...vh);Fe.uTop.value.setRGB(...vh);Fe.uFog.value=0;Fe.uDay.value=1;Fe.uKeep.value=0;Fe.uSun.value.set(.5,.72,.62).normalize();Fe.uSunC.value.set(.5,.46,.38);Fe.uSkyC.value.set(.66,.7,.76);Fe.uGndC.value.set(.5,.5,.48);pl.background=new se().setRGB(...vh,Ne);var tx=new Ae({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){float r=length(vU);gl_FragColor=vec4(.1,.14,.2,.3*smoothstep(1.,.1,r));}"}),md=gd.map(()=>{let i=new Me(new Bi(.8,.8).rotateX(-Math.PI/2),tx);return i.position.y=.002,i.renderOrder=-1,pl.add(i),i});function ph(){for(let i in ul)ul[i].h.root.visible=!1;Ns=(Ce.who==="all"?gd:[Ce.who]).map(i=>{let t=ul[i]||(ul[i]={h:gh.make(i),w:null,look:""});return t.h.root.parent||pl.add(t.h.root),t.h.root.visible=!0,t.look!==Ce.look&&(t.w&&t.w.off(),t.w=vd.dress(t.h,Wi[i].find(e=>e.id===Ce.look),{px:innerWidth>820?1e3:760}),t.look=Ce.look),t.w.reset(),t});for(let i=0;i<30;i++)fl(1/60);yh()}function fl(i){let t=mh[Ce.act][1],e=Ns.length;pd+=i,Ns.forEach(({h:n,w:s},r)=>{let a=(r-(e-1)/2)*.95;n.set({mode:"run",x:a,y:s.lift,z:0,yaw:0,v:t*(t>3?.55+.45*n.body.power:1),vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},pd,i),s.step(i,{v:t,yaw:0}),md[r].position.x=a}),md.forEach((n,s)=>{n.visible=s<e})}function dl(){let i=Lr[0]/Lr[1],t=(Ns.length-1)*.95,e=Math.max(1.95,(1.02+t*Math.abs(Math.cos(Fs)))/i),n=e/2/Math.tan(Ds.fov*Math.PI/360)*Bs+.3;Ds.aspect=i,Ds.position.set(Math.sin(Fs)*Math.cos(Pr)*n,Ir+Math.sin(Pr)*n,Math.cos(Fs)*Math.cos(Pr)*n),Ds.lookAt(0,Ir,0),Ds.updateProjectionMatrix(),dh.render(pl,Ds)}function xh(){let i=innerWidth,t=innerHeight,e=i>820,n=Wn("panel").getBoundingClientRect(),s=Math.max(80,e?i-n.width:i),r=Math.max(80,e?t:t-n.height);Lr[0]===s&&Lr[1]===r||(Lr=[s,r],dh.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),dh.setSize(s,r),Ns.length&&dl())}function yh(){for(let t of["who","look","act"])for(let e of Wn(t).children)e.setAttribute("aria-pressed",e.dataset.v===Ce[t]);Wn("say").textContent=Ce.who==="all"?"":Wi[Ce.who].find(t=>t.id===Ce.look).say;let i=new URLSearchParams(location.search);for(let t in Ce)i.set(t,Ce[t]);history.replaceState(null,"","?"+i)}var _h=(i,t)=>{Wn(i).innerHTML=Object.entries(t).map(([e,n])=>`<button data-v="${e}">${n}</button>`).join(""),Wn(i).addEventListener("click",e=>{let n=e.target.closest("button");!n||!gh||(Ce[i]=n.dataset.v,i==="act"?yh():ph())})};_h("who",{...hd,all:"3\u4EBA"});_h("look",Object.fromEntries(Wi.nagi.map(i=>[i.id,i.n])));_h("act",Object.fromEntries(Object.entries(mh).map(([i,t])=>[i,t[0]])));{let i=new Map,t=Wn("cv"),e=0,n=s=>{Bs=uh(Bs*s,.16,1.6),Bs>.98&&(Ir=.83)};t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),e=0}),t.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(i.size===1&&(Fs-=(s.clientX-r[0])*.008,Bs<.98?Ir=uh(Ir+(s.clientY-r[1])*.0022*Bs,.05,1.55):Pr=uh(Pr+(s.clientY-r[1])*.006,-.1,1.2)),r[0]=s.clientX,r[1]=s.clientY,i.size===2)){let[a,o]=[...i.values()],c=Math.hypot(a[0]-o[0],a[1]-o[1]);e&&n(e/c),e=c}});for(let s of["pointerup","pointercancel"])t.addEventListener(s,r=>{i.delete(r.pointerId),e=0});t.addEventListener("wheel",s=>{s.preventDefault(),n(Math.exp(s.deltaY*.001))},{passive:!1}),addEventListener("keydown",s=>{s.key==="ArrowLeft"?Fs-=.1:s.key==="ArrowRight"&&(Fs+=.1)})}addEventListener("resize",xh);new ResizeObserver(xh).observe(Wn("panel"));function xd(i){requestAnimationFrame(xd);let t=Math.min(.05,(i-fh)/1e3);fh=i,!document.hidden&&(fl(t),dl())}(async()=>{xh(),yh();try{[gh,vd]=await Promise.all([ld("frame.bin?v=5"),dd("wear.bin?v=3")]),ph()}catch(i){Wn("msg").textContent="\u670D\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}if(Wn("msg").hidden=!0,window.__wear={st:Ce,dress:ph,pose:fl,draw:dl,get men(){return Ns}},Vn.has("still")){for(let i=0;i<+(Vn.get("still")||0);i++)fl(1/60);dl()}else requestAnimationFrame(i=>{fh=i,xd(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
