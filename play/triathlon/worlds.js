(()=>{var qd=Object.create;var lh=Object.defineProperty;var Yd=Object.getOwnPropertyDescriptor;var Zd=Object.getOwnPropertyNames;var $d=Object.getPrototypeOf,Kd=Object.prototype.hasOwnProperty;var ch=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Ir=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Jd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Zd(t))!Kd.call(i,s)&&s!==e&&lh(i,s,{get:()=>t[s],enumerable:!(n=Yd(t,s))||n.enumerable});return i};var Pr=(i,t,e)=>(e=i!=null?qd($d(i)):{},Jd(t||!i||!i.__esModule?lh(e,"default",{value:i,enumerable:!0}):e,i));var Uc=Ir((e1,Wo)=>{(function(i){"use strict";let t=(c,u,m)=>c.map((S,v)=>S+u[v]*(m??1)),e=(c,u)=>c.map((m,S)=>m-u[S]),n=(c,u)=>c[0]*u[0]+c[1]*u[1]+c[2]*u[2],s=c=>{let u=Math.hypot(c[0],c[1],c[2])||1;return[c[0]/u,c[1]/u,c[2]/u]},r=(c,u)=>[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],a=(c,u,m)=>c.map((S,v)=>S+(u[v]-S)*m),o=(c,u,m)=>c+(u-c)*m,l=(c,u,m)=>Math.max(u,Math.min(m,c)),f={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(c,u,m){let S=s(a(u,s(t(c,u,.42)),m)),v=n(S,c),_=l(v,-.342,.588),w=s(r(c,[1,0,0])),T=e(S,c.map(E=>E*v)),b=n(T,w)>.02?s(T):w;return s(t(b.map(E=>E*Math.sqrt(1-_*_)),c,_))}function p(c,u){let m=c.q,S=s(m.sp),v=(W,N,G)=>{let B=[Math.cos(N),G||0,-Math.sin(N)],J=n(W,B);return s(e(B,[W[0]*J,W[1]*J,W[2]*J]))},_=s([Math.cos(m.pt||0),m.pdrop||0,-Math.sin(m.pt||0)]),w=v(S,m.pt||0,(m.pdrop||0)*.6),T={};T.pel=[0,0,0],T.wai=t(T.pel,S,f.lo);let b=s(m.ch),E=v(b,m.tw||0,-(m.pdrop||0)*.5),x=r(E,b),h=s(m.hd);T.che=t(T.wai,b,f.up),T.nec=t(t(T.che,s(a(b,h,.4)),f.neck),x,.008),T.hea=t(t(T.nec,h,f.head*.92),[0,0,1],.012);for(let[W,N]of[["L",1],["R",-1]]){let G=m["g"+W]||0,B=s(m["a"+W]),J=Math.max(0,B[1]+.25);T["sh"+W]=t(t(t(T.che,E,(f.sh-J*.022)*N),b,-.034+J*.05+(m.br||0)*.02),x,G),T["el"+W]=t(T["sh"+W],B,f.ua);let Y=s(m["f"+W]);T["wr"+W]=t(T["el"+W],Y,f.fa),T["fd"+W]=Y,T["ha"+W]=t(T["wr"+W],Y,.075),T["hi"+W]=t(t(T.pel,_,f.hip*N),S,-.03);let tt=s(m["t"+W]),et=s(m["s"+W]);T["kn"+W]=t(T["hi"+W],tt,f.thigh),T["an"+W]=t(T["kn"+W],et,f.shin);let ut=m["p"+W],lt=m["y"+W]||0,pt=[Math.sin(lt),0,Math.cos(lt)],yt=s(e(pt,[et[0]*n(pt,et)*.3,et[1]*n(pt,et)*.3,et[2]*n(pt,et)*.3])),dt=m["d"+W]?s(m["d"+W]):d(et,pt,l(ut,0,1)),ft=s(r([1,0,0],dt));!m["d"+W]&&ft[1]>0&&Math.abs(ft[1])>.02&&ut<.2&&ft.forEach((Xt,Ft)=>ft[Ft]=-Xt);let Ot=n(ft,et)<0?ft.map(Xt=>-Xt):ft;T["fw"+W]=dt,T["so"+W]=Ot,T["tw"+W]=m["e"+W]?s(m["e"+W]):s(t(dt,Ot,-.62*l(ut,0,1)*(et[2]<-.1&&et[1]<-.5?1:.25))),T["he"+W]=t(t(T["an"+W],dt,-.052),Ot,f.ank),T["ba"+W]=t(t(T["an"+W],dt,.098),Ot,f.ank),T["to"+W]=t(T["ba"+W],T["tw"+W],.062),T["b0"+W]=T["he"+W],T["b1"+W]=t(T["ba"+W],Ot,.004),T["b2"+W]=T["to"+W]}let g=9;for(let W of["b0L","b1L","b2L","b0R","b1R","b2R"])g=Math.min(g,T[W][1]);c.lo!=null&&(g=c.lo);let y=m.w>=0?o(T.anL[2],T.anR[2],m.w):0,M=Math.cos(c.yaw),A=Math.sin(c.yaw),R=Math.cos(c.bank||0),C=Math.sin(c.bank||0),L=W=>{let N=W[1]-g,G=W[0]*R-N*C,B=W[0]*C+N*R,J=W[2]-y;return[G*M+J*A+u[0],B,-G*A+J*M+u[2]]},F=L([0,0,0]),O=W=>e(L(W),F),U={},k=/^(so|fw|tw|fd)[LR]$/;for(let W in T)U[W]=k.test(W)?O(T[W]):L(T[W]);U.low=g,U.up=O(S),U.left=O(w),U.cu=O(b),U.cl=O(E),U.cf=O(x),U.pf=O(r(w,S)),U.hu=O(h);let V=m.hy||0,q=[Math.sin(V),0,Math.cos(V)],nt=n(h,q);return U.hf=O(s(e(q,h.map(W=>W*nt)))),U.bodyL=O([1,0,0]),U.ground=[u[0],0,u[2]],U}i.LightJoints={L:f,joints:p},typeof Wo<"u"&&Wo.exports&&(Wo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var rd=Ir((n1,Xo)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof ch<"u"&&Uc();function s(r,a,o,l){let f=l!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,d=o||0,p=Object.assign({},f,{ch:[f.ch[0],f.ch[1],f.ch[2]-.012*d],br:.25*d});return n.joints({q:p,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var ad=Ir((s1,qo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,l=9.8,f=.052,d=.062,p=(N,G,B)=>Math.max(G,Math.min(B,N)),c=(N,G,B)=>N+(G-N)*B,u=N=>(N=p(N,0,1),N*N*(3-2*N)),m=N=>(N%1+1)%1,S=N=>{let G=Math.hypot(...N)||1;return N.map(B=>B/G)},v=(N,G,B)=>S(N.map((J,Y)=>c(J,G[Y],B)));function _(N,G){let B=0;for(;B<N.length-2&&N[B+1][0]<=G;)B++;let J=N[B],Y=N[B+1],tt=N[B-1]||[2*J[0]-Y[0],J[1]],et=N[B+2]||[2*Y[0]-J[0],Y[1]],ut=Y[0]-J[0],lt=p((G-J[0])/ut,0,1),pt=(Y[1]-tt[1])/(Y[0]-tt[0])*ut,yt=(et[1]-J[1])/(et[0]-J[0])*ut,dt=lt*lt,ft=dt*lt;return(2*ft-3*dt+1)*J[1]+(ft-2*dt+lt)*pt+(-2*ft+3*dt)*Y[1]+(ft-dt)*yt}let w={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},T=N=>Math.min(.62+.205*N,1.6+.051*N),b=N=>Math.min(.95,.59+.055*N),E=5.4,x=(n+s)*.997,h=64,g=.17,y=-.27,M=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function A(N,G){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},w,N),size:G||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:g,b:2,g:!0},R:{z:y,b:22,g:!0}}}}function R(N,G){let B=M[0],J=M[1],Y=u(G),tt=c(B.px,J.px,Y);N.on=!1,N.set=Y,N.f.L.z=g-tt,N.f.R.z=y-tt,N.slope=0,N.load=1,N.f.L.b=c(B.bL,J.bL,Y),N.f.R.b=c(B.bR,J.bR,Y),N.px=tt*N.size}function C(N){N.on=!0,N.t=0,N.ph=.5,N.acc=.9,N.f.L.g=!0,N.f.R.g=!1,N.f.L.len=N.f.L.z+.5,N.f.L.z0=N.f.L.z,N.f.R.u0=.5,N.f.L.b0=null}let L=(N,G,B,J)=>4+1.55*Math.max(0,N-5.5)+Math.atan(G/l)/t+Math.atan(.0049*B*Math.abs(B)/l)/t+J*(J>0?26:17),F=N=>-.05-.27*Math.max(0,N.acc)+.16*Math.max(0,-N.acc)+(N.CL||b(N.v))*.47,O=N=>u(Math.max(0,N.acc)/.5),U=3.9;function k(N,G,B){let J=Math.max(0,G.v)/N.size;N.t+=B,N.v=J,N.acc+=(p((G.a||0)/E,-.6,1)-N.acc)*(1-Math.exp(-B/.1)),N.slope+=((G.slope||0)-N.slope)*(1-Math.exp(-B/.15)),N.tired=G.tired||0;let Y=N.slope;N.SL=c(T(J),Math.min(T(J),Math.max(.6,J/U)),N.on?O(N):0)*N.st.len*(1-.6*Y)*(1-.22*p((Math.abs(G.bend||0)-.35)/.65,0,1)),N.CL=b(J)*(1+1.2*Y)*(1+.1*N.tired),N.sd=p(N.CL/(2*N.SL),.12,.42);let tt=J*B,et=N.ph;N.hit="";let ut=G.hop;if(N.pre=0,N.leap){let lt=N.leap;N.sd=lt.c2/2,N.ph+=B*(1-lt.c2)/2/lt.tf,Math.floor(N.ph*2)>lt.n&&(N.leap=null,N.abs=1,N.absT=lt.tf)}else{let lt=p(N.sd*2,.05,.98),pt=m(N.ph*2);if(N.abs&&pt>lt&&(N.abs=0),ut&&ut.id!==N.did&&N.on){let dt=ut.d/N.size,ft=m(lt-pt),Ot=Math.max(0,Math.round(dt/N.SL-ft)),Xt=(ft+Ot)*N.SL;Xt>.12&&(N.SL*=p(dt/Xt,.84,1.18)),Ot===0&&pt<lt&&(N.pre=1,N.preT=ut.tf)}N.ph+=tt/(2*N.SL);let yt=m(N.ph*2);N.pre&&yt>=lt&&(N.leap={tf:ut.tf,c2:lt,n:Math.floor(N.ph*2)},N.did=ut.id,N.pre=0)}for(let lt of["R","L"]){let pt=lt==="R"?0:.5,yt=m(N.ph+pt),dt=m(et+pt),ft=N.f[lt];yt<dt&&(ft.g=!0,ft.out=!1,ft.z=F(N),ft.z0=ft.z,ft.len=N.CL,N.hit=lt==="R"?"right":"left",N.n++),ft.g&&(ft.z-=tt,ft.s=p((ft.z0-ft.z)/ft.len,0,1),(ft.out||ft.z<=ft.z0-ft.len||yt>=Math.max(N.sd,.44))&&(ft.g=!1,ft.u0=Math.min(yt,.6)))}}let V=(N,G)=>(G*15+4*(1-u(N/.25)))*(1-u((N-.3)/.2))+(58+8*G)*Math.pow(u((N-.34)/.86),1.05);function q(N,G,B,J,Y){let tt=Math.atan(Y||0);J-=N*(Y||0);let et,ut,lt,pt;do et=G*t-tt,ut=N-o*Math.cos(et)+a*Math.sin(et)-B,lt=J-(o*Math.sin(et)+a*Math.cos(et)+.004),pt=Math.hypot(ut,lt),G+=.4;while(pt>x&&ut<0&&G<h);let yt=pt>x;return pt=p(pt,.3,x),{th:(Math.atan2(ut,lt)+Math.acos(p((n*n+pt*pt-s*s)/(2*n*pt),-1,1)))/t,out:yt,kn:180-Math.acos(p((n*n+s*s-pt*pt)/(2*n*s),-1,1))/t,b:et}}function nt(N,G){G=G||{};let B=N.st,J=N.v,Y=Math.max(0,N.acc),tt=Math.max(0,-N.acc),et=G.tired||0,ut=N.on&&G.dig||0,lt=ut*(1-et*.28),pt=O(N),yt=N.on?u((ut-.62)/.34)*(1-et*.25)*(1-.6*pt):0,dt=G.br||0,ft=N.slope,Ot=N.sd,Xt=p(J/6.5,0,1.1),Ft=m(N.ph),ve=M[0],oe=M[1],Ee=B.rd||{},ye=It=>c(ve[It],oe[It]+(Ee[It]||0),N.set),ge=N.on?u(N.t/.42):0,X=Math.cos(e*2*Ft),ae=N.on?p(.35+J/4,0,1):0,Zt=L(J*N.size,N.acc*E*N.size,G.wind==null?J*N.size:G.wind,ft)+B.lean+15*pt+2.2*X*Xt,Kt=Zt*.93-3*X*Xt+et*4+lt*1.5-dt*2.2,xt=Math.min(Zt*.42,22)-4+et*2.5*(1+Math.sin(e*2*Ft)*.8)-dt*1.5*(ut+et)+B.head,fe=.17*ae*B.twist*Math.cos(e*(Ft-.8))*(1+Y*.5+lt*.2),Ut=-fe*(1.75+.95*lt+.45*yt+.4*et),Bt=N.SL/Math.max(1.2,J),D=m(Ft*2),I=p(Ot*2,.05,.98),$=Bt*I,ht=N.leap?N.leap.tf:Bt-$,at=N.leap?Math.sin(Math.PI*p((D-I)/(1-I),0,1)):0,_t=l*ht/2,vt=.835-.085*Y-.012*et,st=(D-I)/(1-I)*ht,rt=It=>Math.min(.1,l*It/2*$/Math.PI*1.1),gt=Math.min(.05,_t*$/Math.PI*1.25+.006)*B.bounce*(1+et*.3),Rt=u(D/I),z=N.pre?c(gt,Math.max(gt,rt(N.preT)),Rt):N.abs?c(Math.max(gt,rt(N.absT)),gt,Rt):gt,it=Math.sin(Math.PI*p(D/I,0,1));N.load=N.on?D<I?1+z*Math.pow(Math.PI/$,2)/l*it:0:1;let ct=D<I?vt-z*it:vt+(_t*st-l*st*st/2)*(N.leap?1:B.bounce);Zt+=3*at,Kt-=2*at,ge<1&&(Zt=c(ye("sp"),Zt,ge),Kt=c(ye("ch"),Kt,ge),xt=c(ye("hd"),xt,ge),fe=c(ye("pt"),fe,ge),Ut=c(ye("tw"),Ut,ge),ct=c(ye("Y"),ct,ge));let mt=D<I?Math.sin(Math.PI*D/I):0,bt=Ft<.5?-1:1,wt=bt*(.022*mt*Xt+.03*et*Math.sin(Math.PI*D))*ge,kt=bt*.07*mt*Xt*ge,ot={w:-1,hy:0,ph:Ft,amp:1,roll:0,pt:fe,tw:Ut,pdrop:kt,px:N.on?0:N.px||0},Wt=(It,ne)=>[It,-Math.cos(ne),Math.sin(ne)],Dt=(25+5.6*Math.min(J,7.6))*B.knee*(1-et*.13)+Y*6+lt*(19-15*pt)+yt*9+ft*90,Tt=(52+10*Math.min(J,7.4))*B.kick*(1-et*.07)-Y*24+lt*8+yt*6;for(let[It,ne,en]of[["R",-1,0],["L",1,.5]]){let le=N.f[It],Ci=m(Ft+en),qi=[Math.sin(ne*.05),0,Math.cos(.05)],Yi=-.03*Math.sin(Zt*t)-Math.sin(fe)*r*ne,Zi=ct-.03*Math.cos(Zt*t),Ue,an,on;ot["y"+It]=ne*.05;let $i=Re=>[qi[0]*Math.cos(Re),-Math.sin(Re),Math.cos(Re)];if(le.g){N.on&&(le.b=N.n<1&&It==="L"?c(le.b0=le.b0==null?le.b:le.b0,62,u((le.s||0)/.95)):V(le.s||0,Y)+60*ft*(1-u((le.s||0)/.3)));let Re=q(le.z,le.b,Yi,Zi,ft);Ue=Re.th,an=Re.kn,on=$i(Re.b),le.th=Ue,le.kn=an,le.ba=Re.b,le.out=Re.out&&N.on&&le.z<0,ot["e"+It]=[qi[0],ft-.02,1],ot["p"+It]=p(Re.b/1.1,0,1)}else{let Re=le.u=p((Ci-(le.u0||0))/(1-(le.u0||0)),0,1),P=.17*ae*B.twist*Math.cos(e*(en-.8+(ne<0,0)))*(1+Y*.5),H=q(F(N),V(0,Y)+60*ft,-.03*Math.sin(Zt*t)-Math.sin(P)*r*ne,vt-.03,ft),Q={th:le.th,kn:le.kn};if(Q.th==null){let qt=q(le.z,le.b,Yi,Zi,ft);Q.th=le.th=qt.th,Q.kn=le.kn=qt.kn}let K=Math.max(Dt,H.th+8),j=Math.max(Tt,Q.kn+10);Ue=_([[-.1,Q.th+7],[0,Q.th],[.1,Q.th+1-6*yt],[.3,c(Q.th,K,.36-.05*yt)],[.55,K*.94],[.68,K],[.84,c(K,H.th,.45)],[1,H.th],[1.1,H.th-9]],Re),an=_([[-.1,Q.kn-4],[0,Q.kn],[.14,c(Q.kn,j,.6-.12*yt)],[.36,j],[.56,j*.9],[.76,c(j,H.kn,.55)],[.92,Math.max(9,c(j,H.kn,.97))],[1,H.kn],[1.1,H.kn+6]],Re),at&&(Ci>.5?(Ue+=20*at,an=Math.max(8,an-6*at)):(Ue-=9*at,an+=16*at));let Mt=le.ba==null?le.b*t:le.ba,Ct=H.b,St=.045*Math.sin(Math.PI*p(Re,0,1)),At=0,Nt,zt;do{let qt=(Ue-an)*t,Pt=qt+(88-36*Math.exp(-Re*9))*t;on=v(v([qi[0]*.8,-Math.cos(Pt),Math.sin(Pt)],$i(Mt),1-u(Re/.22)),$i(Ct),u((Re-.66)/.34)),zt=v([qi[0],ft-.02,1],on,u(Re/.16));let $t=Zi-n*Math.cos(Ue*t)-s*Math.cos(qt),Me=Math.hypot(on[0],on[2]),he=-a*Me*(on[2]<0?-1:1);Nt=Math.min($t+he-f*on[1],$t+he+o*on[1],$t+he+o*on[1]+d*zt[1])-St-ft*(Yi+n*Math.sin(Ue*t)+s*Math.sin(qt)),Nt<0&&(Ue+=Math.min(3,-Nt*90),an+=Math.min(6,-Nt*180))}while(Nt<-.001&&++At<14);ot["p"+It]=.2,ot["e"+It]=zt}ot["d"+It]=on,ot["t"+It]=Wt(-ne*.05+ne*.03*et,Ue*t),ot["s"+It]=Wt(-ne*.015,(Ue-an)*t);let ci=Math.cos(e*(Ci-.29)),gn=ci*(1+.3*lt*(1-ci*ci)),Ii=-ne*(G.bend||0),Pi=(14+26*Xt+Y*15+lt*25+yt*12)*B.arm*(1-et*.16)*(Ii>0?1+.22*Ii:1+.32*Ii),Ds=W(N,It),Yn=-13-27*pt+Pi*(1-.24*pt)*gn+(gn>0?3:0)-4*lt,Ki=93+B.elbow+(11+24*lt)*Math.max(0,gn)+11*Math.min(0,gn)-14*Math.exp(-Math.pow((gn+.1)/.35,2))-et*6-lt*10*Math.max(0,-gn),Ns=.16+.12*Math.max(0,-gn)+et*.16+B.out+.12*Math.max(0,Ii)+.2*at,Ji=N.on?u(N.t/.3):0;Yn=c(Ds[0],Yn,Ji),Ns=c(Ds[1],Ns,Ji),Ki=c(Ds[2],Ki,Ji);let Rr=(Yn+Ki)*t;Yn*=t,ot["a"+It]=[ne*Ns,-Math.cos(Yn),Math.sin(Yn)],ot["f"+It]=[-ne*c(.05,.42,p(.5+gn*.5,0,1))*c(.3,1,Ji),-Math.cos(Rr),Math.sin(Rr)],ot["g"+It]=gn*.03*Xt}return ot.br=dt*.9+et*.7+ut*.25,ot.lo=-ct,ot.sp=[wt,Math.cos(Zt*t),Math.sin(Zt*t)],ot.ch=[-wt*.7+(G.turn||0),Math.cos(Kt*t),Math.sin(Kt*t)],ot.hd=[wt*.3+Math.sin(e*Ft)*(.03*et+.05*et*ut),Math.cos(xt*t),Math.sin(xt*t)],ot}let W=(N,G)=>M[0].arm["a"+G].map((B,J)=>c(B,M[1].arm["a"+G][J]+(N.st.rd&&J!==1?J?N.st.rd.el||0:(G==="L"?-1:1)*(N.st.rd.arm||0):0),N.set));i.LightStride={create:A,stand:R,go:C,step:k,pose:nt,STYLE:w,AMAX:E,stepLen:T,contact:b,lean:L},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var od=Ir((r1,Yo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,l=.052,f=(n+s)*.999,d=.62,p=(g,y,M)=>Math.max(y,Math.min(M,g)),c=(g,y,M)=>g+(y-g)*M,u=g=>(g=p(g,0,1),g*g*(3-2*g)),m=g=>(g%1+1)%1;function S(g,y){let M=0;for(;M<g.length-2&&g[M+1][0]<=y;)M++;let A=g[M],R=g[M+1],C=g[M-1]||[2*A[0]-R[0],A[1]],L=g[M+2]||[2*R[0]-A[0],R[1]],F=R[0]-A[0],O=p((y-A[0])/F,0,1),U=(R[1]-C[1])/(R[0]-C[0])*F,k=(L[1]-A[1])/(L[0]-A[0])*F,V=O*O,q=V*O;return(2*q-3*V+1)*A[1]+(q-2*V+O)*U+(-2*q+3*V)*R[1]+(q-V)*k}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},_=g=>.36+.24*g,w=(g,y)=>({ph:.1,k:0,v:0,SL:.6,size:y||1,st:Object.assign({},v,g),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function T(g,y,M,A){y=Math.max(0,y)/g.size,g.v=y,g.k+=((y>.12?1:0)-g.k)*(1-Math.exp(-M/.22)),g.slope+=((A||0)-g.slope)*(1-Math.exp(-M/.3)),g.SL=_(y)*g.st.len*(1-.5*Math.abs(g.slope));let R=g.ph;g.ph+=y*M/(2*g.SL),g.hit="";for(let[C,L]of[["right",0],["left",.5]])m(g.ph+L)<m(R+L)&&(g.hit=C)}let b=g=>g<.09?-17*(1-u(g/.09)):g<.36?0:52*Math.pow(u((g-.36)/.36),1.15);function E(g,y){let M=y*t;return M<0?[g-l+l*Math.cos(M)+a*Math.sin(M),a*Math.cos(M)-l*Math.sin(M)]:[g+o-o*Math.cos(M)+a*Math.sin(M),o*Math.sin(M)+a*Math.cos(M)]}function x(g,y,M,A){let R=g-M,C=A-y,L=Math.hypot(R,C);return L=p(L,.3,f),{th:(Math.atan2(R,C)+Math.acos(p((n*n+L*L-s*s)/(2*n*L),-1,1)))/t,kn:180-Math.acos(p((n*n+s*s-L*L)/(2*n*s),-1,1))/t}}function h(g,y){let M=g.st,A=g.k,R=m(g.ph),C=2*g.SL,L=g.slope,F=Math.cos(e*R),O=y||0,U=c(.862,.853+.021*M.bounce*Math.cos(e*2*(R-.31))-Math.max(0,L)*.05,A),k=.085*M.twist*A*Math.cos(e*(R-.98)),V=-k*.9,q=M.sp+2.2*A+L*40,nt=q*.6-1.2*O,W=-.017*A*Math.sin(e*(R+0)),N=.05*A*Math.sin(e*(R-.04)),G={w:-1,hy:0,ph:R,amp:1,roll:0,pt:k,tw:V,pdrop:-N,px:0},B=(et,ut)=>[et,-Math.cos(ut),Math.sin(ut)],J=U-.03,Y=.5*d*C*.98;g.load=1;for(let[et,ut,lt]of[["R",-1,0],["L",1,.5]]){let pt=m(R+lt),yt=-Math.sin(k)*r*ut-.03*Math.sin(q*t),dt=g.f[et],ft,Ot,Xt,Ft=X=>{let ae=b(X),Zt=E(Y-X*C-.035,ae),Kt=L*Zt[0];return Object.assign(x(Zt[0],Zt[1]+Kt,yt,J),{b:ae})};if(dt.g=pt<d,pt<d){let X=Ft(pt);ft=X.th,Ot=X.kn,Xt=X.b,dt.s=pt/d}else{let X=(pt-d)/(1-d),ae=Ft(d),Zt=Ft(d-.03),Kt=Ft(0),xt=E(Y-.035,-17),fe=(ae.kn-Zt.kn)/.03*(1-d),Ut=(ae.th-Zt.th)/.03*(1-d),Bt=Math.max(60,ae.kn+14)+Math.max(0,L)*90;Ot=S([[-.12,ae.kn-fe*.12],[0,ae.kn],[.32,Bt],[.55,Bt*.78],[.8,c(Bt,Kt.kn,.72)],[1,Kt.kn],[1.1,Kt.kn+2]],X),ft=S([[-.12,ae.th-Ut*.12],[0,ae.th],[.32,c(ae.th,Kt.th+6,.62)],[.62,Kt.th+6+Math.max(0,L)*60],[.85,Kt.th+3],[1,Kt.th],[1.1,Kt.th-2]],X),Xt=c(c(ae.b,4,u(X/.5)),-17,u((X-.45)/.5)),dt.s=1,dt.u=X}let ve=x(-.02+ut*.012,a,yt,J);ft=c(ve.th,ft,A),Ot=c(ve.kn,Ot,A),Xt=c(0,Xt,A);let oe=Xt*t-Math.atan(L)*(pt<d?1:.5);G["t"+et]=B(ut*c(.03,-.045,A)-W*.4,ft*t),G["s"+et]=B(ut*-.012*A-W*.4,(ft-Ot)*t),G["d"+et]=[Math.sin(ut*.09)*Math.cos(oe),-Math.sin(oe),Math.cos(oe)];{let X=pt<d?1-u((Xt-2)/-6):1-u((pt-d)/.12),ae=G["d"+et];G["e"+et]=[c(ae[0],ut*.09,X),c(ae[1],L,X),c(ae[2],1,X)]}G["p"+et]=0,G["y"+et]=ut*.09;let Ee=Math.cos(e*(pt-.52)),ye=(Ee>0?17:21)*Ee*M.arm*A-3,ge=14+M.elbow+(Ee>0?17:5)*Ee*A*M.arm+3;G["a"+et]=[ut*(.15+M.out),-Math.cos(ye*t),Math.sin(ye*t)],G["f"+et]=[ut*-.02,-Math.cos((ye+ge)*t),Math.sin((ye+ge)*t)],G["g"+et]=.01*Ee*A}G.br=O*.35,G.lo=-U,G.sp=[W,Math.cos(q*t),Math.sin(q*t)],G.ch=[-W*.9,Math.cos(nt*t),Math.sin(nt*t)];let tt=M.hd+1.2*A*Math.cos(e*2*(R-.1));return G.hd=[W*.3,Math.cos(tt*t),Math.sin(tt*t)],G}i.LightGait={create:w,step:T,pose:h,stepLen:_,SD:d},typeof Yo<"u"&&Yo.exports&&(Yo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Bh=0,Ul=1,zh=2;var ar=1,kh=2,Ms=3,Mi=0,Le=1,ze=2,Vi=0,Ss=1,Fl=2,Ol=3,Bl=4,Ga=5;var Gi=100,Vh=101,Gh=102,Hh=103,Wh=104,Ha=200,Wa=201,Xh=202,qh=203,zl=204,kl=205,Xa=206,qa=207,Yh=208,Zh=209,$h=210,Kh=211,Jh=212,jh=213,Qh=214,oa=0,la=1,ca=2,ds=3,ha=4,ua=5,fs=6,da=7,Vl=0,tu=1,eu=2,Vn=0,Gl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var $l=300,ni=301,Si=302,or=303,lr=304,fa=1e3,On=1001,pa=1002,Se=1003,Ya=1004;var Kl=1005;var tn=1006,nu=1007;var ii=1008;var dn=1009,Jl=1010,jl=1011,bs=1012,Za=1013,Rn=1014,vn=1015,Cn=1016,$a=1017,Ka=1018,Hi=1020,Ql=35902,tc=35899,ec=1021,nc=1022,In=1023,zn=1026,Gn=1027,ic=1028,Ja=1029,bi=1030,ja=1031;var Qa=1033,cr=33776,hr=33777,ur=33778,dr=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,fr=37490,co=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,xo=37814,_o=37815,vo=37816,yo=37817,Mo=37818,So=37819,bo=37820,wo=37821,To=36492,Ao=36494,Eo=36495,Ro=36283,Co=36284,pr=36285,Io=36286;var ks=2300,ma=2301,ra=2302,Cl=2303,Il=2400,Pl=2401,Ll=2402;var iu=3200;var sc=0,su=1,Pn="",je="srgb",Vs="srgb-linear",Gs="linear",ue="srgb";var aa=7680;var ru=519,au=512,ou=513,lu=514,rc=515,cu=516,hu=517,ac=518,oc=519,uu=35044,lc=35048;var cc="300 es",_n=2e3,Hs=2001;function jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qd.Float16Array=Float16Array);function tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=Ws("canvas");return i.style.display="block",i}var hh={},ps=null;function hc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function fu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=fu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=fu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bn(...i){let t=i.join(" ");t in hh||(hh[t]=!0,Vt(...i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mu={[oa]:oa,[ca]:fs,[ha]:ha,[ds]:ua,[la]:la,[fs]:ca,[da]:da,[ua]:ds},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,ga=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function ef(i,t){return(i%t+t)%t}function al(i,t,e){return(1-e)*i+e*t}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gc=class gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gc.prototype.isVector2=!0;var Qt=gc,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],f=n[s+1],d=n[s+2],p=n[s+3],c=r[a+0],u=r[a+1],m=r[a+2],S=r[a+3];if(p!==S||l!==c||f!==u||d!==m){let v=l*c+f*u+d*m+p*S;v<0&&(c=-c,u=-u,m=-m,S=-S,v=-v);let _=1-o;if(v<.9995){let w=Math.acos(v),T=Math.sin(w);_=Math.sin(_*w)/T,o=Math.sin(o*w)/T,l=l*_+c*o,f=f*_+u*o,d=d*_+m*o,p=p*_+S*o}else{l=l*_+c*o,f=f*_+u*o,d=d*_+m*o,p=p*_+S*o;let w=1/Math.sqrt(l*l+f*f+d*d+p*p);l*=w,f*=w,d*=w,p*=w}}t[e]=l,t[e+1]=f,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],f=n[s+2],d=n[s+3],p=r[a],c=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+d*p+l*u-f*c,t[e+1]=l*m+d*c+f*p-o*u,t[e+2]=f*m+d*u+o*c-l*p,t[e+3]=d*m-o*p-l*c-f*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,f=o(n/2),d=o(s/2),p=o(r/2),c=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=c*d*p+f*u*m,this._y=f*u*p-c*d*m,this._z=f*d*m+c*u*p,this._w=f*d*p-c*u*m;break;case"YXZ":this._x=c*d*p+f*u*m,this._y=f*u*p-c*d*m,this._z=f*d*m-c*u*p,this._w=f*d*p+c*u*m;break;case"ZXY":this._x=c*d*p-f*u*m,this._y=f*u*p+c*d*m,this._z=f*d*m+c*u*p,this._w=f*d*p-c*u*m;break;case"ZYX":this._x=c*d*p-f*u*m,this._y=f*u*p+c*d*m,this._z=f*d*m-c*u*p,this._w=f*d*p+c*u*m;break;case"YZX":this._x=c*d*p+f*u*m,this._y=f*u*p+c*d*m,this._z=f*d*m-c*u*p,this._w=f*d*p-c*u*m;break;case"XZY":this._x=c*d*p-f*u*m,this._y=f*u*p-c*d*m,this._z=f*d*m+c*u*p,this._w=f*d*p+c*u*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],f=e[2],d=e[6],p=e[10],c=n+o+p;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-f)*u,this._z=(a-s)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+f)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(r-f)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(a-s)/u,this._x=(r+f)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,f=e._z,d=e._w;return this._x=n*d+a*o+s*f-r*l,this._y=s*d+a*l+r*o-n*f,this._z=r*d+a*f+n*l-s*o,this._w=a*d-n*o-s*l-r*f,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let f=Math.acos(o),d=Math.sin(f);l=Math.sin(l*f)/d,e=Math.sin(e*f)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xc=class xc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,f=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*f+a*p-o*d,this.y=n+l*d+o*f-r*p,this.z=s+l*p+r*d-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;var Z=xc,ol=new Z,uh=new nn,_c=class _c{constructor(t,e,n,s,r,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,f)}set(t,e,n,s,r,a,o,l,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],d=n[4],p=n[7],c=n[2],u=n[5],m=n[8],S=s[0],v=s[3],_=s[6],w=s[1],T=s[4],b=s[7],E=s[2],x=s[5],h=s[8];return r[0]=a*S+o*w+l*E,r[3]=a*v+o*T+l*x,r[6]=a*_+o*b+l*h,r[1]=f*S+d*w+p*E,r[4]=f*v+d*T+p*x,r[7]=f*_+d*b+p*h,r[2]=c*S+u*w+m*E,r[5]=c*v+u*T+m*x,r[8]=c*_+u*b+m*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8];return e*a*d-e*o*f-n*r*d+n*o*l+s*r*f-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8],p=d*a-o*f,c=o*l-d*r,u=f*r-a*l,m=e*p+n*c+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=p*S,t[1]=(s*f-d*n)*S,t[2]=(o*n-s*a)*S,t[3]=c*S,t[4]=(d*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=u*S,t[7]=(n*l-f*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),f=Math.sin(r);return this.set(n*l,n*f,-n*(l*a+f*o)+a+t,-s*f,s*l,-s*(-f*a+l*o)+o+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_c.prototype.isMatrix3=!0;var Ht=_c,ll=new Ht,dh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var te=rf();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=Ws("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},af=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var of=0,hl=new Z,$e=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=tn,a=ii,o=In,l=dn,f=i.DEFAULT_ANISOTROPY,d=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=mr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=$l;$e.DEFAULT_ANISOTROPY=1;var vc=class vc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,f=l[0],d=l[4],p=l[8],c=l[1],u=l[5],m=l[9],S=l[2],v=l[6],_=l[10];if(Math.abs(d-c)<.01&&Math.abs(p-S)<.01&&Math.abs(m-v)<.01){if(Math.abs(d+c)<.1&&Math.abs(p+S)<.1&&Math.abs(m+v)<.1&&Math.abs(f+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(f+1)/2,b=(u+1)/2,E=(_+1)/2,x=(d+c)/4,h=(p+S)/4,g=(m+v)/4;return T>b&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=x/n,r=h/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=g/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=h/r,s=g/r),this.set(n,s,r,e),this}let w=Math.sqrt((v-m)*(v-m)+(p-S)*(p-S)+(c-d)*(c-d));return Math.abs(w)<.001&&(w=1),this.x=(v-m)/w,this.y=(p-S)/w,this.z=(c-d)/w,this.w=Math.acos((f+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vc.prototype.isVector4=!0;var ie=vc,_a=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends _a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,n,s,r,a,o,l,f,d,p,c,u,m,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,f,d,p,c,u,m,S,v)}set(t,e,n,s,r,a,o,l,f,d,p,c,u,m,S,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=f,_[6]=d,_[10]=p,_[14]=c,_[3]=u,_[7]=m,_[11]=S,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),f=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let c=a*d,u=a*p,m=o*d,S=o*p;e[0]=l*d,e[4]=-l*p,e[8]=f,e[1]=u+m*f,e[5]=c-S*f,e[9]=-o*l,e[2]=S-c*f,e[6]=m+u*f,e[10]=a*l}else if(t.order==="YXZ"){let c=l*d,u=l*p,m=f*d,S=f*p;e[0]=c+S*o,e[4]=m*o-u,e[8]=a*f,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=u*o-m,e[6]=S+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*d,u=l*p,m=f*d,S=f*p;e[0]=c-S*o,e[4]=-a*p,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*d,e[9]=S-c*o,e[2]=-a*f,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*d,u=a*p,m=o*d,S=o*p;e[0]=l*d,e[4]=m*f-u,e[8]=c*f+S,e[1]=l*p,e[5]=S*f+c,e[9]=u*f-m,e[2]=-f,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,u=a*f,m=o*l,S=o*f;e[0]=l*d,e[4]=S-c*p,e[8]=m*p+u,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-f*d,e[6]=u*p+m,e[10]=c-S*p}else if(t.order==="XZY"){let c=a*l,u=a*f,m=o*l,S=o*f;e[0]=l*d,e[4]=-p,e[8]=f*d,e[1]=c*p+S,e[5]=a*d,e[9]=u*p-m,e[2]=m*p-u,e[6]=o*d,e[10]=S*p+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,cf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),Lr.crossVectors(ln,ui),s[0]=ui.x,s[4]=Lr.x,s[8]=ln.x,s[1]=ui.y,s[5]=Lr.y,s[9]=ln.y,s[2]=ui.z,s[6]=Lr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],d=n[1],p=n[5],c=n[9],u=n[13],m=n[2],S=n[6],v=n[10],_=n[14],w=n[3],T=n[7],b=n[11],E=n[15],x=s[0],h=s[4],g=s[8],y=s[12],M=s[1],A=s[5],R=s[9],C=s[13],L=s[2],F=s[6],O=s[10],U=s[14],k=s[3],V=s[7],q=s[11],nt=s[15];return r[0]=a*x+o*M+l*L+f*k,r[4]=a*h+o*A+l*F+f*V,r[8]=a*g+o*R+l*O+f*q,r[12]=a*y+o*C+l*U+f*nt,r[1]=d*x+p*M+c*L+u*k,r[5]=d*h+p*A+c*F+u*V,r[9]=d*g+p*R+c*O+u*q,r[13]=d*y+p*C+c*U+u*nt,r[2]=m*x+S*M+v*L+_*k,r[6]=m*h+S*A+v*F+_*V,r[10]=m*g+S*R+v*O+_*q,r[14]=m*y+S*C+v*U+_*nt,r[3]=w*x+T*M+b*L+E*k,r[7]=w*h+T*A+b*F+E*V,r[11]=w*g+T*R+b*O+E*q,r[15]=w*y+T*C+b*U+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],f=t[13],d=t[2],p=t[6],c=t[10],u=t[14],m=t[3],S=t[7],v=t[11],_=t[15],w=l*u-f*c,T=o*u-f*p,b=o*c-l*p,E=a*u-f*d,x=a*c-l*d,h=a*p-o*d;return e*(S*w-v*T+_*b)-n*(m*w-v*E+_*x)+s*(m*T-S*E+_*h)-r*(m*b-S*x+v*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],f=t[6],d=t[10];return e*(a*d-o*f)-n*(r*d-o*l)+s*(r*f-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8],p=t[9],c=t[10],u=t[11],m=t[12],S=t[13],v=t[14],_=t[15],w=e*o-n*a,T=e*l-s*a,b=e*f-r*a,E=n*l-s*o,x=n*f-r*o,h=s*f-r*l,g=d*S-p*m,y=d*v-c*m,M=d*_-u*m,A=p*v-c*S,R=p*_-u*S,C=c*_-u*v,L=w*C-T*R+b*A+E*M-x*y+h*g;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(o*C-l*R+f*A)*F,t[1]=(s*R-n*C-r*A)*F,t[2]=(S*h-v*x+_*E)*F,t[3]=(c*x-p*h-u*E)*F,t[4]=(l*M-a*C-f*y)*F,t[5]=(e*C-s*M+r*y)*F,t[6]=(v*b-m*h-_*T)*F,t[7]=(d*h-c*b+u*T)*F,t[8]=(a*R-o*M+f*g)*F,t[9]=(n*M-e*R-r*g)*F,t[10]=(m*x-S*b+_*w)*F,t[11]=(p*b-d*x-u*w)*F,t[12]=(o*y-a*A-l*g)*F,t[13]=(e*A-n*y+s*g)*F,t[14]=(S*T-m*E-v*w)*F,t[15]=(d*E-p*T+c*w)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,f=r*a,d=r*o;return this.set(f*a+n,f*o-s*l,f*l+s*o,0,f*o+s*l,d*o+n,d*l-s*a,0,f*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,f=r+r,d=a+a,p=o+o,c=r*f,u=r*d,m=r*p,S=a*d,v=a*p,_=o*p,w=l*f,T=l*d,b=l*p,E=n.x,x=n.y,h=n.z;return s[0]=(1-(S+_))*E,s[1]=(u+b)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(u-b)*x,s[5]=(1-(c+_))*x,s[6]=(v+w)*x,s[7]=0,s[8]=(m+T)*h,s[9]=(v-w)*h,s[10]=(1-(c+S))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),l=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let f=1/a,d=1/o,p=1/l;return bn.elements[0]*=f,bn.elements[1]*=f,bn.elements[2]*=f,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_n,l=!1){let f=this.elements,d=2*r/(e-t),p=2*r/(n-s),c=(e+t)/(e-t),u=(n+s)/(n-s),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===_n)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Hs)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=p,f[9]=u,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=S,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n,l=!1){let f=this.elements,d=2/(e-t),p=2/(n-s),c=-(e+t)/(e-t),u=-(n+s)/(n-s),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===_n)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Hs)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=p,f[9]=0,f[13]=u,f[2]=0,f[6]=0,f[10]=m,f[14]=S,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Va.prototype.isMatrix4=!0;var de=Va,Qi=new Z,bn=new de,lf=new Z(0,0,0),cf=new Z(1,1,1),ui=new Z,Lr=new Z,ln=new Z,ph=new de,mh=new nn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],f=s[5],d=s[9],p=s[2],c=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,gh=new Z,ts=new nn,Zn=new de,Dr=new Z,Us=new Z,uf=new Z,df=new nn,xh=new Z(1,0,0),_h=new Z(0,1,0),vh=new Z(0,0,1),yh={type:"added"},ff={type:"removed"},es={type:"childadded",child:null},ul={type:"childremoved",child:null},dl=!0,fl=!0,sn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new mi,n=new nn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Ht}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=dl,this.matrixWorldAutoUpdate=fl,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Us,Dr,this.up):Zn.lookAt(Dr,Us,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Zn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),es.child=t,this.dispatchEvent(es),es.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,d=l.length;f<d;f++){let p=l[f];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),f=a(t.textures),d=a(t.images),p=a(t.shapes),c=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let f in o){let d=o[f];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl=t}};sn.DEFAULT_UP=new Z(0,1,0);var He=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pf={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let S of t.hand.values()){let v=e.getJointPose(S,n),_=this._getHandJoint(f,S);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let d=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],c=d.position.distanceTo(p.position),u=.02,m=.005;f.inputState.pinching&&c>u+m?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&c<=u-m&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=ef(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pl(a,r,t+1/3),this.g=pl(a,r,t),this.b=pl(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return te.workingToColorSpace(Ze.copy(this),t),Math.round(ee(Ze.r*255,0,255))*65536+Math.round(ee(Ze.g*255,0,255))*256+Math.round(ee(Ze.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,f,d=(o+a)/2;if(o===a)l=0,f=0;else{let p=a-o;switch(f=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=f,t.l=d,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=je){te.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Ni),wn.s===0&&(wn.h=Ni.h),Ni.s===0&&(Ni.h=wn.h);let n=al(wn.h,Ni.h,e),s=al(wn.s,Ni.s,e),r=al(wn.l,Ni.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Jt;Jt.NAMES=gu;var Ys=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tn=new Z,$n=new Z,ml=new Z,Kn=new Z,ns=new Z,is=new Z,Mh=new Z,gl=new Z,xl=new Z,_l=new Z,vl=new ie,yl=new ie,Ml=new ie,Zs=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),$n.subVectors(n,e),ml.subVectors(t,e);let a=Tn.dot(Tn),o=Tn.dot($n),l=Tn.dot(ml),f=$n.dot($n),d=$n.dot(ml),p=a*f-o*o;if(p===0)return r.set(0,0,0),null;let c=1/p,u=(f*l-o*d)*c,m=(a*d-o*l)*c;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),Ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),$n.subVectors(t,e),Tn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),gl.subVectors(t,n);let l=ns.dot(gl),f=is.dot(gl);if(l<=0&&f<=0)return e.copy(n);xl.subVectors(t,s);let d=ns.dot(xl),p=is.dot(xl);if(d>=0&&p<=d)return e.copy(s);let c=l*p-d*f;if(c<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(ns,a);_l.subVectors(t,r);let u=ns.dot(_l),m=is.dot(_l);if(m>=0&&u<=m)return e.copy(r);let S=u*f-l*m;if(S<=0&&f>=0&&m<=0)return o=f/(f-m),e.copy(n).addScaledVector(is,o);let v=d*m-u*p;if(v<=0&&p-d>=0&&u-m>=0)return Mh.subVectors(r,s),o=(p-d)/(p-d+(u-m)),e.copy(s).addScaledVector(Mh,o);let _=1/(v+S+c);return a=S*_,o=c*_,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fs),Ur.subVectors(this.max,Fs),ss.subVectors(t.a,Fs),rs.subVectors(t.b,Fs),as.subVectors(t.c,Fs),!Sl(mf,ss,rs,as,Ur)))return!1;di.subVectors(rs,ss),fi.subVectors(as,rs),Ui.subVectors(ss,as);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ui.z,Ui.y,di.z,0,-di.x,fi.z,0,-fi.x,Ui.z,0,-Ui.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ui.y,Ui.x,0];return Sl(e,ss,rs,as,Ur)?(Fr.crossVectors(di,fi),e=[Fr.x,Fr.y,Fr.z],Sl(e,ss,rs,as,Ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],An=new Z,Nr=new gi,ss=new Z,rs=new Z,as=new Z,di=new Z,fi=new Z,Ui=new Z,Fs=new Z,Ur=new Z,Fr=new Z,Fi=new Z,mf=[1,0,0,0,1,0,0,0,1];function Sl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),f=e.dot(Fi),d=n.dot(Fi);if(Math.max(-Math.max(l,f,d),Math.min(l,f,d))>o)return!1}return!0}var Pe=new Z,Or=new Qt,gf=0,Oe=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sf(t,this.array)}};var $s=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xf=new gi,Os=new Z,bl=new Z,zi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(bl)),this.expandByPoint(Os.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_f=0,xn=new de,wl=new sn,os=new Z,cn=new gi,Bs=new gi,Un=new Z,Br=new Z,zr=new Z,We=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?Ks:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,cn.min),zr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Br.addVectors(cn.min,Bs.min),zr.addVectors(cn.max,Bs.max),cn.expandByPoint(Br),cn.expandByPoint(zr)):(cn.expandByPoint(Bs.min),cn.expandByPoint(Bs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let f=0,d=o.count;f<d;f++)Un.fromBufferAttribute(o,f),l&&(os.fromBufferAttribute(t,f),Un.add(os)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new Z,l[y]=new Z;let d=new Z,p=new Z,c=new Z,u=new Qt,m=new Qt,S=new Qt,v=new Z,_=new Z;function w(y,M,A){f[y]=f[M]=f[A]=1,d.fromBufferAttribute(n,y),p.fromBufferAttribute(n,M),c.fromBufferAttribute(n,A),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),S.fromBufferAttribute(r,A),p.sub(d),c.sub(d),m.sub(u),S.sub(u);let R=1/(m.x*S.y-S.x*m.y);isFinite(R)&&(v.copy(p).multiplyScalar(S.y).addScaledVector(c,-m.y).multiplyScalar(R),_.copy(c).multiplyScalar(m.x).addScaledVector(p,-S.x).multiplyScalar(R),o[y].add(v),o[M].add(v),o[A].add(v),l[y].add(_),l[M].add(_),l[A].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let y=0,M=T.length;y<M;++y){let A=T[y],R=A.start,C=A.count;for(let L=R,F=Math.min(t.count,R+C);L<F;L+=3)w(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new Z,E=new Z,x=new Z,h=new Z;function g(y){x.fromBufferAttribute(s,y),h.copy(x);let M=o[y];b.copy(M),b.sub(x.multiplyScalar(x.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(h.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(h,b).normalize()),E.crossVectors(h,M);let R=E.dot(l[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,R)}for(let y=0,M=n.count;y<M;++y)f[y]&&g(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,f=new Z,d=new Z,p=new Z;if(t)for(let c=0,u=t.count;c<u;c+=3){let m=t.getX(c+0),S=t.getX(c+1),v=t.getX(c+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,v),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,v),o.add(d),l.add(d),f.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(v,f.x,f.y,f.z)}else for(let c=0,u=e.count;c<u;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(o,l){let f=o.array,d=o.itemSize,p=o.normalized,c=new f.constructor(l.length*d),u=0,m=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*d;for(let _=0;_<d;_++)c[m++]=f[u++]}return new Oe(c,d,p)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],f=t(l,n);e.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let l=[],f=r[o];for(let d=0,p=f.length;d<p;d++){let c=f[d],u=t(c,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let f=n[l];t.data.attributes[l]=f.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],d=[];for(let p=0,c=f.length;p<c;p++){let u=f[p];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let r=t.morphAttributes;for(let f in r){let d=[],p=r[f];for(let c=0,u=p.length;c<u;c++)d.push(p[c].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,d=a.length;f<d;f++){let p=a[f];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new Z,vf=new Z,yf=new Ht,En=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yf.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mf=0,xi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Ss,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new Z,Al=new Z,kr=new Z,Vr=new Z,Js=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=Vr.dot(this.direction),l=-Vr.dot(kr),f=Vr.lengthSq(),d=Math.abs(1-a*a),p,c,u,m;if(d>0)if(p=a*l-o,c=a*o-l,m=r*d,p>=0)if(c>=-m)if(c<=m){let S=1/d;p*=S,c*=S,u=p*(p+a*c+2*o)+c*(a*p+c+2*l)+f}else c=r,p=Math.max(0,-(a*c+o)),u=-p*p+c*(c+2*l)+f;else c=-r,p=Math.max(0,-(a*c+o)),u=-p*p+c*(c+2*l)+f;else c<=-m?(p=Math.max(0,-(-a*r+o)),c=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+c*(c+2*l)+f):c<=m?(p=0,c=Math.min(Math.max(-r,-l),r),u=c*(c+2*l)+f):(p=Math.max(0,-(a*r+o)),c=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+c*(c+2*l)+f);else c=a>0?-r:r,p=Math.max(0,-(a*c+o)),u=-p*p+c*(c+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Al).addScaledVector(kr,c),u}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,f=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,c=this.origin;return f>=0?(n=(t.min.x-c.x)*f,s=(t.max.x-c.x)*f):(n=(t.max.x-c.x)*f,s=(t.min.x-c.x)*f),d>=0?(r=(t.min.y-c.y)*d,a=(t.max.y-c.y)*d):(r=(t.max.y-c.y)*d,a=(t.min.y-c.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-c.z)*p,l=(t.max.z-c.z)*p):(o=(t.max.z-c.z)*p,l=(t.min.z-c.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,f=o.y,d=o.z,p=t.x-a.x,c=t.y-a.y,u=t.z-a.z,m=e.x-a.x,S=e.y-a.y,v=e.z-a.z,_=n.x-a.x,w=n.y-a.y,T=n.z-a.z,b=Math.abs(l),E=Math.abs(f),x=Math.abs(d),h,g,y,M,A,R,C,L,F,O,U,k;if(b>=E&&b>=x?(y=l,R=p,F=m,k=_,l>=0?(h=f,g=d,M=c,A=u,C=S,L=v,O=w,U=T):(h=d,g=f,M=u,A=c,C=v,L=S,O=T,U=w)):E>=x?(y=f,R=c,F=S,k=w,f>=0?(h=d,g=l,M=u,A=p,C=v,L=m,O=T,U=_):(h=l,g=d,M=p,A=u,C=m,L=v,O=_,U=T)):(y=d,R=u,F=v,k=T,d>=0?(h=l,g=f,M=p,A=c,C=m,L=S,O=_,U=w):(h=f,g=l,M=c,A=p,C=S,L=m,O=w,U=_)),y===0)return null;let V=h/y,q=g/y,nt=1/y,W=M-V*R,N=A-q*R,G=C-V*F,B=L-q*F,J=O-V*k,Y=U-q*k,tt=J*B-Y*G,et=W*Y-N*J,ut=G*N-B*W;if(s){if(tt<0||et<0||ut<0)return null}else if((tt<0||et<0||ut<0)&&(tt>0||et>0||ut>0))return null;let lt=tt+et+ut;if(lt===0)return null;let pt=nt*(tt*R+et*F+ut*k);return(lt>0?pt<0:pt>0)?null:this.at(pt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ya=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sh=new de,Oi=new Js,Gr=new zi,bh=new Z,Hr=new Z,Wr=new Z,Xr=new Z,wh=new Z,Th=new Z,Ah=new Z,qr=new Qt,Yr=new Qt,Zr=new Qt,El=new ie,$r=new ie,Eh=new Z,Kr=new Z,Ce=class extends sn{constructor(t=new We,e=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let f=0,d=a.length;f<d;f++){let p=l[f];p!==0&&(El.fromBufferAttribute(a[f],e),o?$r.addScaledVector(El,p):$r.addScaledVector(El.sub(n),p))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Gr,bh)===null||Oi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,c=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=c.length;m<S;m++){let v=c[m],_=a[v.materialIndex],w=Math.max(v.start,u.start),T=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let b=w,E=T;b<E;b+=3){let x=o.getX(b),h=o.getX(b+1),g=o.getX(b+2);s=Jr(this,_,t,n,f,d,p,x,h,g),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let v=m,_=S;v<_;v+=3){let w=o.getX(v),T=o.getX(v+1),b=o.getX(v+2);s=Jr(this,a,t,n,f,d,p,w,T,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=c.length;m<S;m++){let v=c[m],_=a[v.materialIndex],w=Math.max(v.start,u.start),T=Math.min(l.count,Math.min(v.start+v.count,u.start+u.count));for(let b=w,E=T;b<E;b+=3){let x=b,h=b+1,g=b+2;s=Jr(this,_,t,n,f,d,p,x,h,g),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let v=m,_=S;v<_;v+=3){let w=v,T=v+1,b=v+2;s=Jr(this,a,t,n,f,d,p,w,T,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Sf(i,t,e,n,s,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(Kr);return f<e.near||f>e.far?null:{distance:f,point:Kr.clone(),object:i}}function Jr(i,t,e,n,s,r,a,o,l,f){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Wr),i.getVertexAttribute("position",f,Xr);let d=Sf(i,t,e,n,Hr,Wr,Xr,Eh);if(d){let p=new Z;Zs.getBarycoord(Eh,Hr,Wr,Xr,p),s&&(i.getVertexAttribute("uv",o,qr),i.getVertexAttribute("uv",l,Yr),i.getVertexAttribute("uv",f,Zr),d.uv=new Qt().addScaledVector(qr,p.x).addScaledVector(Yr,p.y).addScaledVector(Zr,p.z)),r&&(i.getVertexAttribute("uv1",o,qr),i.getVertexAttribute("uv1",l,Yr),i.getVertexAttribute("uv1",f,Zr),d.uv1=new Qt().addScaledVector(qr,p.x).addScaledVector(Yr,p.y).addScaledVector(Zr,p.z)),a&&(i.getVertexAttribute("normal",o,wh),i.getVertexAttribute("normal",l,Th),i.getVertexAttribute("normal",f,Ah),d.normal=new Z().addScaledVector(wh,p.x).addScaledVector(Th,p.y).addScaledVector(Ah,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:l,c:f,normal:new Z,materialIndex:0};Zs.getNormal(Hr,Wr,Xr,c.normal),d.face=c,d.barycoord=p}return d}var Ma=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,f=Se,d=Se,p,c){super(null,a,o,l,f,d,s,r,p,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Bi=new zi,bf=new Qt(.5,.5),jr=new Z,ki=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],f=r[3],d=r[4],p=r[5],c=r[6],u=r[7],m=r[8],S=r[9],v=r[10],_=r[11],w=r[12],T=r[13],b=r[14],E=r[15];if(s[0].setComponents(f-a,u-d,_-m,E-w).normalize(),s[1].setComponents(f+a,u+d,_+m,E+w).normalize(),s[2].setComponents(f+o,u+p,_+S,E+T).normalize(),s[3].setComponents(f-o,u-p,_-S,E-T).normalize(),n)s[4].setComponents(l,c,v,b).normalize(),s[5].setComponents(f-l,u-c,_-v,E-b).normalize();else if(s[4].setComponents(f-l,u-c,_-v,E-b).normalize(),e===_n)s[5].setComponents(f+l,u+c,_+v,E+b).normalize();else if(e===Hs)s[5].setComponents(l,c,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=bf.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new de,Sa=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new Z,wa=new Z,Ch=new de,zs=new Js,Qr=new zi,Rl=new Z,Ih=new Z,Ta=class extends sn{constructor(t=new We,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ba.distanceTo(wa);t.setAttribute("lineDistance",new we(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Ch.copy(s).invert(),zs.copy(t.ray).applyMatrix4(Ch);let o=r/s.getMaxScaleOnAxis(),l=o*o,f=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let S=u,v=m-1;S<v;S+=f){let _=d.getX(S),w=d.getX(S+1),T=ta(this,t,zs,l,_,w,S);T&&e.push(T)}if(this.isLineLoop){let S=d.getX(m-1),v=d.getX(u),_=ta(this,t,zs,l,S,v,m-1);_&&e.push(_)}}else{let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let S=u,v=m-1;S<v;S+=f){let _=ta(this,t,zs,l,S,S+1,S);_&&e.push(_)}if(this.isLineLoop){let S=ta(this,t,zs,l,m-1,u,m-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ta(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),wa.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,wa,Rl,Ih)>n)return;Rl.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Rl);if(!(f<t.near||f>t.far))return{distance:f,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ph=new Z,Lh=new Z,js=class extends Ta{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ph.fromBufferAttribute(e,s),Lh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ph.distanceTo(Lh);t.setAttribute("lineDistance",new we(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qs=class extends $e{constructor(t=[],e=ni,n,s,r,a,o,l,f,d){super(t,e,n,s,r,a,o,l,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ei=class extends $e{constructor(t,e,n=Rn,s,r,a,o=Se,l=Se,f,d=zn,p=1){if(d!==zn&&d!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:p};super(c,s,r,a,o,l,d,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tr=class extends ei{constructor(t,e=Rn,n=ni,s,r,a=Se,o=Se,l,f=zn){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_s=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],f=[],d=[],p=[],c=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function m(S,v,_,w,T,b,E,x,h,g,y){let M=b/h,A=E/g,R=b/2,C=E/2,L=x/2,F=h+1,O=g+1,U=0,k=0,V=new Z;for(let q=0;q<O;q++){let nt=q*A-C;for(let W=0;W<F;W++){let N=W*M-R;V[S]=N*w,V[v]=nt*T,V[_]=L,f.push(V.x,V.y,V.z),V[S]=0,V[v]=0,V[_]=x>0?1:-1,d.push(V.x,V.y,V.z),p.push(W/h),p.push(1-q/g),U+=1}}for(let q=0;q<g;q++)for(let nt=0;nt<h;nt++){let W=c+nt+F*q,N=c+nt+F*(q+1),G=c+(nt+1)+F*(q+1),B=c+(nt+1)+F*q;l.push(W,N,B),l.push(N,G,B),k+=6}o.addGroup(u,k,y),u+=k,c+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),f=o+1,d=l+1,p=t/o,c=e/l,u=[],m=[],S=[],v=[];for(let _=0;_<d;_++){let w=_*c-a;for(let T=0;T<f;T++){let b=T*p-r;m.push(b,-w,0),S.push(0,0,1),v.push(T/o),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let T=w+f*_,b=w+f*(_+1),E=w+1+f*(_+1),x=w+1+f*_;u.push(T,b,x),u.push(b,E,x)}this.setIndex(u),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ir=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,d=[],p=new Z,c=new Z,u=[],m=[],S=[],v=[];for(let _=0;_<=n;_++){let w=[],T=_/n,b=a+T*o,E=t*Math.cos(b),x=Math.sqrt(t*t-E*E),h=0;_===0&&a===0?h=.5/e:_===n&&l===Math.PI&&(h=-.5/e);for(let g=0;g<=e;g++){let y=g/e,M=s+y*r;p.x=-x*Math.cos(M),p.y=E,p.z=x*Math.sin(M),m.push(p.x,p.y,p.z),c.copy(p).normalize(),S.push(c.x,c.y,c.z),v.push(y+h,1-T),w.push(f++)}d.push(w)}for(let _=0;_<n;_++)for(let w=0;w<e;w++){let T=d[_][w+1],b=d[_][w],E=d[_+1][w],x=d[_+1][w+1];(_!==0||a>0)&&u.push(T,b,x),(_!==n-1||l<Math.PI)&&u.push(b,E,x)}this.setIndex(u),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(S,3)),this.setAttribute("uv",new we(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var xu={clone:Wi,merge:Ke},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Aa=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ea=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends _i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-n;break;case Ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,l=2*n-e;break;case Ll:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let f=(n-e)*.5,d=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),S=m*m,v=S*m,_=-c*v+2*c*S-c*m,w=(1+c)*v+(-1.5-2*c)*S+(-.5+c)*m+1,T=(-1-u)*v+(1.5+u)*S+.5*m,b=u*v-u*S;for(let E=0;E!==o;++E)r[E]=_*a[d+E]+w*a[f+E]+T*a[l+E]+b*a[p+E];return r}},Ia=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=(n-e)/(s-e),p=1-d;for(let c=0;c!==o;++c)r[c]=a[f+c]*p+a[l+c]*d;return r}},Pa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends _i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let m=(n-e)/(s-e),S=1-m;for(let v=0;v!==o;++v)r[v]=a[f+v]*S+a[l+v]*m;return r}let c=o*2,u=t-1;for(let m=0;m!==o;++m){let S=a[f+m],v=a[l+m],_=u*c+m*2,w=p[_],T=p[_+1],b=t*c+m*2,E=d[b],x=d[b+1],h=Rf(n,e,w,E,s);r[m]=_u(h,S,T,x,v)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ef(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ef(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(e,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:ls(t.settings.inTangents,Array),outTangents:ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tf(s))for(let o=0,l=s.length;o!==l;++o){let f=s[o];if(isNaN(f)){Gt("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,f=t[o],d=t[o+1];if(f!==d&&(o!==1||f!==t[0]))if(s)l=!0;else{let p=o*n,c=p-n,u=p+n;for(let m=0;m!==n;++m){let S=e[p+m];if(S!==e[c+m]||S!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,c=a*n;for(let u=0;u!==n;++u)e[c+u]=e[p+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,f=0;f!==n;++f)e[l+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ma;var vi=class extends un{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ks;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="color";var Na=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),f=t*o;for(let d=f+o;f!==d;f+=4)nn.slerpFlat(r,0,a,f-o,a,f,l);return r}},sr=class extends un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends un{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ks;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return f.push(d,p),this},this.removeHandler=function(d){let p=f.indexOf(d);return p!==-1&&f.splice(p,2),this},this.getHandler=function(d){for(let p=0,c=f.length;p<c;p+=2){let u=f[p],m=f[p+1];if(u.global&&(u.lastIndex=0),u.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new Oa,Ba=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=new Z,ia=new nn,Fn=new Z,rr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new Z,Fh=new Qt,Oh=new Qt,Qe=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/f,s*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var za=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vs=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cs=-90,hs=1,ys=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(cs,hs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(cs,hs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(cs,hs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(cs,hs,t,e);l.layers=this.layers,this.add(l);let f=new Qe(cs,hs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let f of e)this.remove(f);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,f,d]=this.children,p=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,c,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ka=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Cf=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",If="[^"+fc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",pc),Lf=/(WCOD+)?/.source.replace("WCOD",If),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Uf=new RegExp("^"+Pf+Lf+Df+Nf+"$"),Ff=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(t){let e=Uf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(e.objectIndex)||sa.includes(s)||sa.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Dl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var yc=class yc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yc.prototype.isMatrix2=!0;var Nl=yc;function mc(i,t,e,n){let s=Of(n);switch(e){case ec:return i*t;case ic:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case fr:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pr:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Of(i){switch(i){case dn:case Jl:return{byteLength:1,components:1};case bs:case jl:case Cn:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case Rn:case Za:case vn:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zf(i){let t=new WeakMap;function e(l,f){let d=l.array,p=l.usage,c=d.byteLength,u=i.createBuffer();i.bindBuffer(f,u),i.bufferData(f,d,p),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=i.HALF_FLOAT;else if(d instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,f,d){let p=f.array,c=f.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,p);else{c.sort(s);let u=0;for(let m=1;m<c.length;m++){let S=c[u],v=c[m];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++u,c[u]=v)}c.length=u+1;for(let m=0,S=c.length;m<S;m++){let v=c[m];i.bufferSubData(d,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(i.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,f));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,f),d.version=l.version}}return{get:r,remove:a,update:o}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:kf,alphahash_pars_fragment:Vf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:$f,begin_vertex:Kf,beginnormal_vertex:Jf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Ep,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:kp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:d0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:b0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:E0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:z0,background_frag:k0,backgroundCube_vert:V0,backgroundCube_frag:G0,cube_vert:H0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:Z0,equirect_vert:$0,equirect_frag:K0,linedashed_vert:J0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:_m},_r=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=tn),new ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},No=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Ce(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ni||t.mapping===Si?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uo(i,t,e){return new _r(i,{minFilter:ii,generateMipmaps:t,type:Cn,colorSpace:Vs,depthBuffer:e})}function Ts(i,t,e){return new Be({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Le,blending:Vi,depthTest:!1,depthWrite:!1})}function yu(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,Su=256,ym=512,bc=class{constructor(t){this._cubeMapGenerator=new No(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),vm),o=Math.min(2*a,Su),l=2/o,f=2/a,d=Math.max(Math.sqrt(Math.max(r*r-f*f/3-l*l/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Uo(a,!1,!1),n.texture.minFilter=tn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mm());let c=this._blurMaterial.uniforms;return c.envMap.value=p.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(p.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ni||t.mapping===Si?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Po(s),Su),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mm(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Wn={basic:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ke([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ke([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ke([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ke([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ke([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ke([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ke([Et.common,Et.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ke([Et.lights,Et.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Wn.physical={uniforms:Ke([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Lo={r:0,b:0,g:0},Sm=new de,Gu=new Ht;Gu.set(-1,0,0,0,1,0,0,0,1);function bm(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,f,d=null,p=0,c=null,u=new WeakMap,m=null;function S(E){let x=E.isScene===!0?E.background:null;if(x&&x.isTexture){let h=x.mapping;(h===ni||h===Si||h===or||h===lr)&&E.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=v(E):x=t.get(x)}return x}function v(E){let x=E.background,h=u.get(E);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},u.set(E,h));let g=E.backgroundBlurriness;if(h.texture!==x||h.version!==x.pmremVersion||h.blurriness!==g){let y=x.image;if(!(y&&(x.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;m===null&&(m=new bc(i)),h.renderTarget=m.fromTexture(x,g,h.renderTarget),h.texture!==x&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),x.addEventListener("dispose",h.onTextureDispose),h.texture=x),h.version=x.pmremVersion,h.blurriness=g}return h.renderTarget.texture}function _(E){let x=!1,h=S(E);h===null?T(a,o):h&&h.isColor&&(T(h,1),x=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,x){let h=S(x);h&&h.isCubeTexture?(f===void 0&&(f=new Ce(new _s(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Wi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(g,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=h,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(x.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Gu),f.material.toneMapped=te.getTransfer(h.colorSpace)!==ue,(d!==h||p!==h.version||c!==i.toneMapping)&&(f.material.needsUpdate=!0,d=h,p=h.version,c=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new Ce(new nr(2,2),new Be({name:"BackgroundMaterial",uniforms:Wi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=te.getTransfer(h.colorSpace)!==ue,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||p!==h.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,p=h.version,c=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,x){E.getRGB(Lo,dc(i)),e.buffers.color.setClear(Lo.r,Lo.g,Lo.b,x,r)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),o=x,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:_,addToRenderList:w,dispose:b}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(A,R,C,L,F){let O=!1,U=p(A,L,C,R);r!==U&&(r=U,f(r.object)),O=u(A,L,C,F),O&&m(A,L,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(A,R,C,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function f(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function p(A,R,C,L){let F=L.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let U=A.isInstancedMesh===!0?A.id:0,k=O[U];k===void 0&&(k={},O[U]=k);let V=k[C.id];V===void 0&&(V={},k[C.id]=V);let q=V[F];return q===void 0&&(q=c(l()),V[F]=q),q}function c(A){let R=[],C=[],L=[];for(let F=0;F<e;F++)R[F]=0,C[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function u(A,R,C,L){let F=r.attributes,O=R.attributes,U=0,k=C.getAttributes();for(let V in k)if(k[V].location>=0){let nt=F[V],W=O[V];if(W===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),nt===void 0||nt.attribute!==W||W&&nt.data!==W.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function m(A,R,C,L){let F={},O=R.attributes,U=0,k=C.getAttributes();for(let V in k)if(k[V].location>=0){let nt=O[V];nt===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor));let W={};W.attribute=nt,nt&&nt.data&&(W.data=nt.data),F[V]=W,U++}r.attributes=F,r.attributesNum=U,r.index=L}function S(){let A=r.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function v(A){_(A,0)}function _(A,R){let C=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;C[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),F[A]!==R&&(i.vertexAttribDivisor(A,R),F[A]=R)}function w(){let A=r.newAttributes,R=r.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==A[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function T(A,R,C,L,F,O,U){U===!0?i.vertexAttribIPointer(A,R,C,F,O):i.vertexAttribPointer(A,R,C,L,F,O)}function b(A,R,C,L){S();let F=L.attributes,O=C.getAttributes(),U=R.defaultAttributeValues;for(let k in O){let V=O[k];if(V.location>=0){let q=F[k];if(q===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let nt=q.normalized,W=q.itemSize,N=t.get(q);if(N===void 0)continue;let G=N.buffer,B=N.type,J=N.bytesPerElement,Y=B===i.INT||B===i.UNSIGNED_INT||q.gpuType===Za;if(q.isInterleavedBufferAttribute){let tt=q.data,et=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,ut=q.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)_(V.location+lt,tt.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<V.locationSize;lt++)v(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let lt=0;lt<V.locationSize;lt++)T(V.location+lt,W/V.locationSize,B,nt,et*J,(ut+W/V.locationSize*lt)*J,Y)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)_(V.location+tt,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<V.locationSize;tt++)v(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let tt=0;tt<V.locationSize;tt++)T(V.location+tt,W/V.locationSize,B,nt,W*J,W/V.locationSize*tt*J,Y)}}else if(U!==void 0){let nt=U[k];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}w()}function E(){y();for(let A in n){let R=n[A];for(let C in R){let L=R[C];for(let F in L){let O=L[F];for(let U in O)d(O[U].object),delete O[U];delete L[F]}}delete n[A]}}function x(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let C in R){let L=R[C];for(let F in L){let O=L[F];for(let U in O)d(O[U].object),delete O[U];delete L[F]}}delete n[A.id]}function h(A){for(let R in n){let C=n[R];for(let L in C){let F=C[L];if(F[A.id]===void 0)continue;let O=F[A.id];for(let U in O)d(O[U].object),delete O[U];delete F[A.id]}}}function g(A){for(let R in n){let C=n[R],L=A.isInstancedMesh===!0?A.id:0,F=C[L];if(F!==void 0){for(let O in F){let U=F[O];for(let k in U)d(U[k].object),delete U[k];delete F[O]}delete C[L],Object.keys(C).length===0&&delete n[R]}}}function y(){M(),a=!0,r!==s&&(r=s,f(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfObject:g,releaseStatesOfProgram:h,initAttributes:S,enableAttribute:v,disableUnusedAttributes:w}}function Tm(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function a(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function o(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let c=0;for(let u=0;u<d;u++)c+=f[u];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==In&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let g=h===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==dn&&h!==vn&&!g&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=l(f);d!==f&&(Vt("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:b,maxSamples:E,samples:x}}function Em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new En,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let u=p.length!==0||c||n!==0||s;return s=c,n=p.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,c){e=d(p,c,0)},this.setState=function(p,c,u){let m=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,_=i.get(p);if(!s||m===null||m.length===0||r&&!v)r?d(null):f();else{let w=r?0:n,T=w*4,b=_.clippingState||null;l.value=b,b=d(m,c,T,u);for(let E=0;E!==T;++E)b[E]=e[E];_.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,c,u,m){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=l.value,m!==!0||v===null){let _=u+S*4,w=c.matrixWorldInverse;o.getNormalMatrix(w),(v===null||v.length<_)&&(v=new Float32Array(_));for(let T=0,b=u;T!==S;++T,b+=4)a.copy(p[T]).applyMatrix4(w,o),a.normal.toArray(v,b),v[b+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}var bu=256,Rm=3,Cm=20,Hu=256,Wu=16,Im=3,Pm=new Z,Lm=new Jt,Fo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new No(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Lm));let v=new ys(n,s,d);return v.position.copy(o),v.update(l,t),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=u,l.autoClearStencil=m,t.background=S,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,Po(t))}_fromTexture(t,e){t.mapping===ni||t.mapping===Si?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uo(t,!1,!1),n=Math.log2(t)-Rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dm(),this._integrationMaterial=Nm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dm(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function Nm(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function Um(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Fm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,u=!1){return c==null?null:u?a(c):r(c)}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===or||u===lr)if(t.has(c)){let m=t.get(c).texture;return o(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let S=new _r(m.height);return S.fromEquirectangularTexture(i,c),t.set(c,S),c.addEventListener("dispose",f),o(S.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,m=u===or||u===lr,S=u===ni||u===Si;if(m||S){let v=e.get(c),_=v!==void 0?v.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new Fo(i)),v=m?n.fromEquirectangular(c,v):n.fromCubemap(c,v),v.texture.pmremVersion=c.pmremVersion,e.set(c,v),v.texture;if(v!==void 0)return v.texture;{let w=c.image;return m&&w&&w.height>0||S&&w&&l(w)?(n===null&&(n=new Fo(i)),v=m?n.fromEquirectangular(c):n.fromCubemap(c),v.texture.pmremVersion=c.pmremVersion,e.set(c,v),c.addEventListener("dispose",d),v.texture):null}}}return c}function o(c,u){return u===or?c.mapping=ni:u===lr&&(c.mapping=Si),c}function l(c){let u=0,m=6;for(let S=0;S<m;S++)c[S]!==void 0&&u++;return u===m}function f(c){let u=c.target;u.removeEventListener("dispose",f);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(c){let u=c.target;u.removeEventListener("dispose",d);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Om(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function f(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function d(m){let S=m.attributes;for(let v in S)t.update(S[v],i.ARRAY_BUFFER)}function p(m){let S=m.index,v=m.attributes.position,_=0;if(v===void 0)return;let w=S!==null?S.count:v.count-1,T=v.count>=65535?Ks:$s,b=new T(Math.ceil(w/3)*6,1),E=b.array;if(S!==null){let h=S.array;_=S.version;for(let g=0,y=0;g<w;g+=3){let M=h[g+0],A=h[g+1],R=h[g+2];E[y++]=M,E[y++]=A,E[y++]=A,E[y++]=R,E[y++]=R,E[y++]=M}}else{_=v.version;for(let h=0,g=0;h<w;h+=3){let y=h+0,M=h+1,A=h+2;E[g++]=y,E[g++]=M,E[g++]=M,E[g++]=A,E[g++]=A,E[g++]=y}}b.version=_;let x=r.get(m);x&&t.remove(x),r.set(m,b)}function c(m){let S=r.get(m);if(S){let v=m.index;v!==null&&S.version<v.version&&p(m)}else p(m);return r.get(m)}function u(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:f,update:d,getWireframeAttribute:c,dispose:u}}function zm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,c){i.drawElements(n,c,r,p*a),e.update(c,n,1)}function f(p,c,u){u!==0&&(i.drawElementsInstanced(n,c,r,p*a,u),e.update(c,n,u))}function d(p,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,p,0,u);let S=0;for(let v=0;v<u;v++)S+=c[v];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=d}function km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,l){let f=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,c=n.get(o);if(c===void 0||c.count!==p){let y=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",y)};c!==void 0&&c.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;u===!0&&(T=1),m===!0&&(T=2),S===!0&&(T=3);let b=o.attributes.position.count*T,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*E*4*p),h=new Xs(x,b,E,p);h.type=vn,h.needsUpdate=!0;let g=T*4;for(let M=0;M<p;M++){let A=v[M],R=_[M],C=w[M],L=b*E*4*M;for(let F=0;F<A.count;F++){let O=F*g;u===!0&&(s.fromBufferAttribute(A,F),x[L+O+0]=s.x,x[L+O+1]=s.y,x[L+O+2]=s.z,x[L+O+3]=0),m===!0&&(s.fromBufferAttribute(R,F),x[L+O+4]=s.x,x[L+O+5]=s.y,x[L+O+6]=s.z,x[L+O+7]=0),S===!0&&(s.fromBufferAttribute(C,F),x[L+O+8]=s.x,x[L+O+9]=s.y,x[L+O+10]=s.z,x[L+O+11]=C.itemSize===4?s.w:1)}}c={count:p,texture:h,size:new Qt(b,E)},n.set(o,c),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<f.length;S++)u+=f[S];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Gm(i,t,e,n,s){let r=new WeakMap;function a(f){let d=s.render.frame,p=f.geometry,c=t.get(f,p);if(r.get(c)!==d&&(t.update(c),r.set(c,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),r.get(f)!==d&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){let u=f.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return c}function o(){r=new WeakMap}function l(f){let d=f.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Hm={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Wm(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,d=new We;d.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new we([0,2,0,0,2,0],2));let p=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ce(d,p),u=new za(-1,1,1,-1,0,1),m=null,S=null,v=!1,_,w=null,T=[],b=!1,E=performance.now();this.setSize=function(x,h){a.setSize(x,h),o!==null&&o.setSize(x,h),l!==null&&l.setSize(x,h);for(let g=0;g<T.length;g++){let y=T[g];y.setSize&&y.setSize(x,h)}},this.setEffects=function(x){T=x,b=T.length>0&&T[0].isRenderPass===!0;let h=a.width,g=a.height;T.length>0&&o===null&&(o=new hn(h,g,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(h,g,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&T.some(M=>M.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&f===null&&(f=new ei(h,g),r===!0&&(f.format=Gn,f.type=Hi)),a.dispose(),a.depthTexture=y?f:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let M=0;M<T.length;M++){let A=T[M];A.setSize&&A.setSize(h,g),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(f)}},this.begin=function(x,h){if(v||x.toneMapping===Vn&&T.length===0)return!1;if(w=h,h!==null){let g=h.width,y=h.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return b===!1&&x.setRenderTarget(a),_=x.toneMapping,x.toneMapping=Vn,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=_,v=!0;let h=performance.now(),g=(h-E)/1e3;E=h;let y=a,M=o;for(let A=0;A<T.length;A++){let R=T[A];R.enabled!==!1&&(R.render(x,M,y,g),R.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(m!==x.outputColorSpace||S!==x.toneMapping){m=x.outputColorSpace,S=x.toneMapping,p.defines={},te.getTransfer(m)===ue&&(p.defines.SRGB_TRANSFER="");let A=Hm[S];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(w),x.render(c,u),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),d.dispose(),p.dispose()}}var Xu=new $e,qu=new ei(1,1),Yu=new tr(1),Zu=new Xs,$u=new va,Ku=new Qs,wu=[],Tu=[],Au=new Float32Array(16),Eu=new Float32Array(9),Ru=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bo(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Ve(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Ve(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),Ve(e,n)}}function jm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function zo(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(qu):r=Xu,e.setTexture2D(t||r,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(Yu):r=Ku,e.setTextureCube(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return $m;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _g(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function bg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(qu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$u,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Yu):a=Ku;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Cg(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function Ig(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function Pg(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,o=r[1],l=r[2]==="]",f=r[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===s){Cu(e,f===void 0?new wc(o,i,t):new Tc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Ac(o),Cu(e,p)),e=p}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lg=37297,Dg=0;function Ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new Ht;function Ug(i){te._getMatrix(Pu,te.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(t),o)}else return r}function Fg(i,t){let e=Ug(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[Gl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Bg(i,t){let e=Og[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new Z;function zg(){te.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(Hg,Wg)}function Wg(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ec(e)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Xg,qg)}function qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yg={[ar]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return Yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Si]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zg(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Kg(e),p=jg(e),c=kg(e),u=Vg(r),m=s.createProgram(),S,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xr).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xr).join(`
`),v.length>0&&(v+=`
`)):(S=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),v=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=Ec(a),a=Du(a,e),a=Nu(a,e),o=Ec(o),o=Du(o,e),o=Nu(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=_+S+a,T=_+v+o,b=Iu(s,s.VERTEX_SHADER,w),E=Iu(s,s.FRAGMENT_SHADER,T);s.attachShader(m,b),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function x(M){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(E)||"",L=A.trim(),F=R.trim(),O=C.trim(),U=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,E);else{let V=Lu(s,b,"vertex"),q=Lu(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+L+`
`+V+`
`+q)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(F===""||O==="")&&(k=!1);k&&(M.diagnostics={runnable:U,programLog:L,vertexShader:{log:F,prefix:S},fragmentShader:{log:O,prefix:v}})}s.deleteShader(b),s.deleteShader(E),h=new ws(s,m),g=Gg(s,m)}let h;this.getUniforms=function(){return h===void 0&&x(this),h};let g;this.getAttributes=function(){return g===void 0&&x(this),g};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Lg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var tx=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(i){return i===bi||i===fr||i===pr}function nx(i,t,e,n,s,r){let a=new qs,o=new Rc,l=new Set,f=[],d=new Map,p=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(h){return l.add(h),h===0?"uv":`uv${h}`}function m(h,g,y,M,A,R){let C=M.fog,L=A.geometry,F=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?M.environment:null,O=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,U=t.get(h.envMap||F,O),k=c[h.type],V=n.precision;h.precision!==null&&(V=n.getMaxPrecision(h.precision),V!==h.precision&&Vt("WebGLProgram.getParameters:",h.precision,"not supported, using",V,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=q!==void 0?q.length:0,W=0;L.morphAttributes.position!==void 0&&(W=1),L.morphAttributes.normal!==void 0&&(W=2),L.morphAttributes.color!==void 0&&(W=3);let N,G,B,J;if(k){let Tt=Wn[k];N=Tt.vertexShader,G=Tt.fragmentShader}else{N=h.vertexShader,G=h.fragmentShader;let Tt=o.getVertexShaderStage(h),It=o.getFragmentShaderStage(h);o.update(h,Tt,It),B=Tt.id,J=It.id}let Y=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),et=A.isInstancedMesh===!0,ut=A.isBatchedMesh===!0,lt=!!h.map,pt=!!h.matcap,yt=!!U,dt=yt&&U.isPMREMTexture===!0,ft=!!h.aoMap,Ot=!!h.lightMap,Xt=!!h.bumpMap&&h.wireframe===!1,Ft=!!h.normalMap,ve=!!h.displacementMap,oe=!!h.emissiveMap,Ee=!!h.metalnessMap,ye=!!h.roughnessMap,ge=h.anisotropy>0,X=h.clearcoat>0,ae=h.diffuseRoughness>0,Zt=h.dispersion>0,Kt=h.retroreflectivity>0,xt=h.iridescence>0,fe=h.sheen>0,Ut=h.transmission>0,Bt=ge&&!!h.anisotropyMap,D=X&&!!h.clearcoatMap,I=X&&!!h.clearcoatNormalMap,$=X&&!!h.clearcoatRoughnessMap,ht=ae&&!!h.diffuseRoughnessMap,at=xt&&!!h.iridescenceMap,_t=xt&&!!h.iridescenceThicknessMap,vt=fe&&!!h.sheenColorMap,st=fe&&!!h.sheenRoughnessMap,rt=!!h.specularMap,gt=!!h.specularColorMap,Rt=!!h.specularIntensityMap,z=Ut&&!!h.transmissionMap,it=Ut&&!!h.thicknessMap,ct=!!h.gradientMap,mt=!!h.alphaMap,bt=h.alphaTest>0,wt=!!h.alphaHash,kt=!!h.extensions,ot=Vn;h.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Wt=dt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Dt={shaderID:k,shaderType:h.type,shaderName:h.name,vertexShader:N,fragmentShader:G,defines:h.defines,customVertexShaderID:B,customFragmentShaderID:J,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:V,batching:ut,batchingColor:ut&&A._colorsTexture!==null,instancing:et,instancingColor:et&&A.instanceColor!==null,instancingMorph:et&&A.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:lt,matcap:pt,envMap:yt,envMapMode:yt&&U.mapping,envMapPMREM:dt,envMapMaxLod:dt?Wt.length-1:null,envMapSize:dt?Wt[0].width:null,aoMap:ft,lightMap:Ot,bumpMap:Xt,normalMap:Ft,displacementMap:ve,emissiveMap:oe,normalMapObjectSpace:Ft&&h.normalMapType===su,normalMapTangentSpace:Ft&&h.normalMapType===sc,packedNormalMap:Ft&&h.normalMapType===sc&&ex(h.normalMap.format),metalnessMap:Ee,roughnessMap:ye,anisotropy:ge,anisotropyMap:Bt,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:$,diffuseRoughness:ae,diffuseRoughnessMap:ht,dispersion:Zt,retroreflection:Kt,iridescence:xt,iridescenceMap:at,iridescenceThicknessMap:_t,sheen:fe,sheenColorMap:vt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:gt,specularIntensityMap:Rt,transmission:Ut,transmissionMap:z,thicknessMap:it,gradientMap:ct,opaque:h.transparent===!1&&h.blending===Ss&&h.alphaToCoverage===!1,alphaMap:mt,alphaTest:bt,alphaHash:wt,combine:h.combine,mapUv:lt&&u(h.map.channel),aoMapUv:ft&&u(h.aoMap.channel),lightMapUv:Ot&&u(h.lightMap.channel),bumpMapUv:Xt&&u(h.bumpMap.channel),normalMapUv:Ft&&u(h.normalMap.channel),displacementMapUv:ve&&u(h.displacementMap.channel),emissiveMapUv:oe&&u(h.emissiveMap.channel),metalnessMapUv:Ee&&u(h.metalnessMap.channel),roughnessMapUv:ye&&u(h.roughnessMap.channel),anisotropyMapUv:Bt&&u(h.anisotropyMap.channel),clearcoatMapUv:D&&u(h.clearcoatMap.channel),clearcoatNormalMapUv:I&&u(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(h.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(h.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(h.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&u(h.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(h.sheenRoughnessMap.channel),specularMapUv:rt&&u(h.specularMap.channel),specularColorMapUv:gt&&u(h.specularColorMap.channel),specularIntensityMapUv:Rt&&u(h.specularIntensityMap.channel),transmissionMapUv:z&&u(h.transmissionMap.channel),thicknessMapUv:it&&u(h.thicknessMap.channel),alphaMapUv:mt&&u(h.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ft||ge),vertexNormals:!!L.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(lt||mt),fog:!!C,useFog:h.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||L.attributes.normal===void 0&&Ft===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:tt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:W,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:lt&&h.map.isVideoTexture===!0&&te.getTransfer(h.map.colorSpace)===ue,decodeVideoTextureEmissive:oe&&h.emissiveMap.isVideoTexture===!0&&te.getTransfer(h.emissiveMap.colorSpace)===ue,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ze,flipSided:h.side===Le,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:kt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&h.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function S(h){let g=[];if(h.shaderID?g.push(h.shaderID):(g.push(h.customVertexShaderID),g.push(h.customFragmentShaderID)),h.defines!==void 0)for(let y in h.defines)g.push(y),g.push(h.defines[y]);return h.isRawShaderMaterial===!1&&(v(g,h),_(g,h)),g.push(h.customProgramCacheKey),g.join()}function v(h,g){h.push(g.precision),h.push(g.outputColorSpace),h.push(g.envMapMode),h.push(g.envMapPMREM),h.push(g.envMapMaxLod),h.push(g.envMapSize),h.push(g.mapUv),h.push(g.alphaMapUv),h.push(g.lightMapUv),h.push(g.aoMapUv),h.push(g.bumpMapUv),h.push(g.normalMapUv),h.push(g.displacementMapUv),h.push(g.emissiveMapUv),h.push(g.metalnessMapUv),h.push(g.roughnessMapUv),h.push(g.anisotropyMapUv),h.push(g.clearcoatMapUv),h.push(g.clearcoatNormalMapUv),h.push(g.clearcoatRoughnessMapUv),h.push(g.diffuseRoughnessMapUv),h.push(g.iridescenceMapUv),h.push(g.iridescenceThicknessMapUv),h.push(g.sheenColorMapUv),h.push(g.sheenRoughnessMapUv),h.push(g.specularMapUv),h.push(g.specularColorMapUv),h.push(g.specularIntensityMapUv),h.push(g.transmissionMapUv),h.push(g.thicknessMapUv),h.push(g.combine),h.push(g.fogExp2),h.push(g.sizeAttenuation),h.push(g.morphTargetsCount),h.push(g.numSunLights),h.push(g.numDirLights),h.push(g.numPointLights),h.push(g.numSpotLights),h.push(g.numSpotLightMaps),h.push(g.numHemiLights),h.push(g.numRectAreaLights),h.push(g.numSunLightShadows),h.push(g.numDirLightShadows),h.push(g.numPointLightShadows),h.push(g.numSpotLightShadows),h.push(g.numSpotLightShadowsWithMaps),h.push(g.numLightProbeGrids),h.push(g.shadowMapType),h.push(g.toneMapping),h.push(g.numClippingPlanes),h.push(g.numClipIntersection),h.push(g.depthPacking)}function _(h,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function w(h){let g=c[h.type],y;if(g){let M=Wn[g];y=xu.clone(M.uniforms)}else y=h.uniforms;return y}function T(h,g){let y=d.get(g);return y!==void 0?++y.usedTimes:(y=new Qg(i,g,h,s),f.push(y),d.set(g,y)),y}function b(h){if(--h.usedTimes===0){let g=f.indexOf(h);f[g]=f[f.length-1],f.pop(),d.delete(h.cacheKey),h.destroy()}}function E(h){o.remove(h)}function x(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:w,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:f,dispose:x}}function ix(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function o(c,u,m,S,v,_){let w=i[t];return w===void 0?(w={id:c.id,object:c,geometry:u,material:m,materialVariant:a(c),groupOrder:S,renderOrder:c.renderOrder,z:v,group:_},i[t]=w):(w.id=c.id,w.object=c,w.geometry=u,w.material=m,w.materialVariant=a(c),w.groupOrder=S,w.renderOrder=c.renderOrder,w.z=v,w.group=_),t++,w}function l(c,u,m,S,v,_,w){w.reversedDepth===!0&&(v=-v);let T=o(c,u,m,S,v,_);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function f(c,u,m,S,v,_){let w=o(c,u,m,S,v,_);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function d(c,u){e.length>1&&e.sort(c||sx),n.length>1&&n.sort(u||Ou),s.length>1&&s.sort(u||Ou)}function p(){for(let c=t,u=i.length;c<u;c++){let m=i[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:f,finish:p,sort:d}}function rx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Jt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lx=0;function cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hx(i){let t=new ax,e=ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new de,a=new de;function o(f){let d=0,p=0,c=0,u=0,m=0,S=0,v=0,_=0,w=0,T=0,b=0,E=0,x=0,h=0,g=0,y=0;f.sort(cx);for(let A=0,R=f.length;A<R;A++){let C=f[A],L=C.color,F=C.intensity,O=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===bi?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=L.r*F,p+=L.g*F,c+=L.b*F;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,q=e.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=U;let nt=V.getViewportCount();for(let W=0;W<nt;W++)n.sunShadowMatrix[S+W]=V.getMatrix(W),n.sunShadowCascade[S+W]=V._cascadeData[W];S+=nt,m++}n.sun[u]=k,u++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,q=e.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[v]=q,n.directionalShadowMap[v]=U,n.directionalShadowMatrix[v]=C.shadow.matrix,E++}n.directional[v]=k,v++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[w]=k;let V=C.shadow;if(C.map&&(n.spotLightMap[g]=C.map,g++,V.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[w]=V.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[w]=q,n.spotShadowMap[w]=U,h++}w++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(L).multiplyScalar(F),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=k,T++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let V=C.shadow,q=e.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=U,n.pointShadowMatrix[_]=C.shadow.matrix,x++}n.point[_]=k,_++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(F),k.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[b]=k,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=c;let M=n.hash;(M.sunLength!==u||M.directionalLength!==v||M.pointLength!==_||M.spotLength!==w||M.rectAreaLength!==T||M.hemiLength!==b||M.numSunShadows!==m||M.numDirectionalShadows!==E||M.numPointShadows!==x||M.numSpotShadows!==h||M.numSpotMaps!==g)&&(n.sun.length=u,n.directional.length=v,n.spot.length=w,n.rectArea.length=T,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+g-y,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=y,M.sunLength=u,M.directionalLength=v,M.pointLength=_,M.spotLength=w,M.rectAreaLength=T,M.hemiLength=b,M.numSunShadows=m,M.numDirectionalShadows=E,M.numPointShadows=x,M.numSpotShadows=h,M.numSpotMaps=g,n.version=lx++)}function l(f,d){let p=0,c=0,u=0,m=0,S=0,v=0,_=d.matrixWorldInverse;for(let w=0,T=f.length;w<T;w++){let b=f[w];if(b.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),p++}else if(b.isDirectionalLight){let E=n.directional[c];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),c++}else if(b.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),u++}else if(b.isHemisphereLight){let E=n.hemi[v];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),v++}}}return{setup:o,setupView:l,state:n}}function zu(i){let t=new hx(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function f(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function ux(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zu(i),t.set(s,[o])):r>=a.length?(o=new zu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,px=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],mx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],ku=new de,gr=new Z,Sc=new Z;function gx(i,t,e){let n=new ki,s=new Qt,r=new Qt,a=new ie,o=new Ea,l=new Ra,f={},d=e.maxTextureSize,p={[Mi]:Le,[Le]:Mi,[ze]:ze},c=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),u=c.clone();u.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ce(m,c),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let _=this.type;this.render=function(x,h,g){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||x.length===0)return;this.type===kh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let y=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Vi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=_!==this.type;C&&h.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=x.length;L<F;L++){let O=x[L],U=O.shadow;if(U===void 0){Vt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();s.multiply(k),r.copy(U.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/k.y),s.y=r.y*k.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ms){if(O.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new hn(s.x,s.y,{format:bi,type:Cn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new ei(s.x,s.y,vn),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=zn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se}else O.isPointLight?(U.map=new _r(s.x),U.map.depthTexture=new tr(s.x,Rn)):(U.map=new hn(s.x,s.y),U.map.depthTexture=new ei(s.x,s.y,Rn)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=zn,this.type===ar?(U.map.depthTexture.compareFunction=V?ac:rc,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,g);let nt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:g.layers;for(let W=0;W<q;W++){let N=U.getCamera(W);if(O.isPointLight){let G=U.camera,B=U.matrix,J=O.distance||G.far;J!==G.far&&(G.far=J,G.updateProjectionMatrix()),gr.setFromMatrixPosition(O.matrixWorld),G.position.copy(gr),Sc.copy(G.position),Sc.add(px[W]),G.up.copy(mx[W]),G.lookAt(Sc),G.updateMatrixWorld(),B.makeTranslation(-gr.x,-gr.y,-gr.z),ku.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ku,G.coordinateSystem,G.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,W),i.clear();else{W===0&&(i.setRenderTarget(U.map),i.clear());let G=U.getViewport(W);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),R.viewport(a)}n=U.getFrustum(W),b(h,g,N,O,nt,this.type)}U.isPointLightShadow!==!0&&this.type===Ms&&w(U,g),U.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(y,M,A)};function w(x,h){let g=t.update(S);c.defines.VSM_SAMPLES!==x.blurSamples&&(c.defines.VSM_SAMPLES=x.blurSamples,u.defines.VSM_SAMPLES=x.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),x.mapPass===null?x.mapPass=new hn(s.x,s.y,{format:bi,type:Cn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),c.uniforms.shadow_pass.value=x.map.depthTexture,c.uniforms.resolution.value.set(x.map.width,x.map.height),c.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(h,null,g,c,S,null),u.uniforms.shadow_pass.value=x.mapPass.texture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(h,null,g,u,S,null)}function T(x,h,g,y){let M=null,A=g.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(A!==void 0)M=A;else if(M=g.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let R=M.uuid,C=h.uuid,L=f[R];L===void 0&&(L={},f[R]=L);let F=L[C];F===void 0&&(F=M.clone(),L[C]=F,h.addEventListener("dispose",E)),M=F}if(M.visible=h.visible,M.wireframe=h.wireframe,y===Ms?M.side=h.shadowSide!==null?h.shadowSide:h.side:M.side=h.shadowSide!==null?h.shadowSide:p[h.side],M.alphaMap=h.alphaMap,M.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,M.map=h.map,M.clipShadows=h.clipShadows,M.clippingPlanes=h.clippingPlanes,M.clipIntersection=h.clipIntersection,M.displacementMap=h.displacementMap,M.displacementScale=h.displacementScale,M.displacementBias=h.displacementBias,M.wireframeLinewidth=h.wireframeLinewidth,M.linewidth=h.linewidth,g.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=g}return M}function b(x,h,g,y,M,A){if(x.visible===!1)return;if(x.layers.test(M)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&A===Ms)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,x.matrixWorld);let L=t.update(x),F=x.material;if(Array.isArray(F)){let O=L.groups;for(let U=0,k=O.length;U<k;U++){let V=O[U],q=F[V.materialIndex];if(q&&q.visible){let nt=T(x,q,y,A);x.onBeforeShadow(i,x,h,g,L,nt,V),i.renderBufferDirect(g,null,L,nt,x,V),x.onAfterShadow(i,x,h,g,L,nt,V)}}}else if(F.visible){let O=T(x,F,y,A);x.onBeforeShadow(i,x,h,g,L,O,null),i.renderBufferDirect(g,null,L,O,x,null),x.onAfterShadow(i,x,h,g,L,O,null)}}let C=x.children;for(let L=0,F=C.length;L<F;L++)b(C[L],h,g,y,M,A)}function E(x){x.target.removeEventListener("dispose",E);for(let g in f){let y=f[g],M=x.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function xx(i,t){function e(){let z=!1,it=new ie,ct=null,mt=new ie(0,0,0,0);return{setMask:function(bt){ct!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),ct=bt)},setLocked:function(bt){z=bt},setClear:function(bt,wt,kt,ot,Wt){Wt===!0&&(bt*=ot,wt*=ot,kt*=ot),it.set(bt,wt,kt,ot),mt.equals(it)===!1&&(i.clearColor(bt,wt,kt,ot),mt.copy(it))},reset:function(){z=!1,ct=null,mt.set(-1,0,0,0)}}}function n(){let z=!1,it=!1,ct=null,mt=null,bt=null;return{setReversed:function(wt){if(it!==wt){let kt=t.get("EXT_clip_control");wt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),it=wt;let ot=bt;bt=null,this.setClear(ot)}},getReversed:function(){return it},setTest:function(wt){wt?tt(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!z&&(i.depthMask(wt),ct=wt)},setFunc:function(wt){if(it&&(wt=mu[wt]),mt!==wt){switch(wt){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case fs:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=wt}},setLocked:function(wt){z=wt},setClear:function(wt){bt!==wt&&(bt=wt,it&&(wt=1-wt),i.clearDepth(wt))},reset:function(){z=!1,ct=null,mt=null,bt=null,it=!1}}}function s(){let z=!1,it=null,ct=null,mt=null,bt=null,wt=null,kt=null,ot=null,Wt=null;return{setTest:function(Dt){z||(Dt?tt(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(Dt){it!==Dt&&!z&&(i.stencilMask(Dt),it=Dt)},setFunc:function(Dt,Tt,It){(ct!==Dt||mt!==Tt||bt!==It)&&(i.stencilFunc(Dt,Tt,It),ct=Dt,mt=Tt,bt=It)},setOp:function(Dt,Tt,It){(wt!==Dt||kt!==Tt||ot!==It)&&(i.stencilOp(Dt,Tt,It),wt=Dt,kt=Tt,ot=It)},setLocked:function(Dt){z=Dt},setClear:function(Dt){Wt!==Dt&&(i.clearStencil(Dt),Wt=Dt)},reset:function(){z=!1,it=null,ct=null,mt=null,bt=null,wt=null,kt=null,ot=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},f=new WeakMap,d={},p={},c={},u=new WeakMap,m=[],S=null,v=!1,_=null,w=null,T=null,b=null,E=null,x=null,h=null,g=new Jt(0,0,0),y=0,M=!1,A=null,R=null,C=null,L=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=k>=1):V.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=k>=2);let q=null,nt={},W=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),G=new ie().fromArray(W),B=new ie().fromArray(N);function J(z,it,ct,mt){let bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(z,wt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<ct;kt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(it+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return wt}let Y={};Y[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(ds),Ft(!1),ve(Ul),tt(i.CULL_FACE),Ot(Vi);function tt(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function et(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function ut(z,it){return z===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===it&&c[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),c[i.DRAW_FRAMEBUFFER]=it,c[i.READ_FRAMEBUFFER]=it,!0):c[z]===it?!1:(i.bindFramebuffer(z,it),c[z]=it,!0)}function lt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),c[z]||null}function pt(z,it){let ct=m,mt=!1;if(z){ct=u.get(it),ct===void 0&&(ct=[],u.set(it,ct));let bt=z.textures;if(ct.length!==bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,kt=bt.length;wt<kt;wt++)ct[wt]=i.COLOR_ATTACHMENT0+wt;ct.length=bt.length,mt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ct)}function yt(z){return S!==z?(i.useProgram(z),S=z,!0):!1}let dt={[Gi]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};dt[Hh]=i.MIN,dt[Wh]=i.MAX;let ft={[Ha]:i.ZERO,[Wa]:i.ONE,[Xh]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[qa]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(z,it,ct,mt,bt,wt,kt,ot,Wt,Dt){if(z===Vi){v===!0&&(et(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),z!==Ga){if(z!==_||Dt!==M){if((w!==Gi||E!==Gi)&&(i.blendEquation(i.FUNC_ADD),w=Gi,E=Gi),Dt)switch(z){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",z);break}T=null,b=null,x=null,h=null,g.set(0,0,0),y=0,_=z,M=Dt}return}bt=bt||it,wt=wt||ct,kt=kt||mt,(it!==w||bt!==E)&&(i.blendEquationSeparate(dt[it],dt[bt]),w=it,E=bt),(ct!==T||mt!==b||wt!==x||kt!==h)&&(i.blendFuncSeparate(ft[ct],ft[mt],ft[wt],ft[kt]),T=ct,b=mt,x=wt,h=kt),(ot.equals(g)===!1||Wt!==y)&&(i.blendColor(ot.r,ot.g,ot.b,Wt),g.copy(ot),y=Wt),_=z,M=!1}function Xt(z,it){z.side===ze?et(i.CULL_FACE):tt(i.CULL_FACE);let ct=z.side===Le;it&&(ct=!ct),Ft(ct),z.blending===Ss&&z.transparent===!1?Ot(Vi):Ot(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let mt=z.stencilWrite;o.setTest(mt),mt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(z){A!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),A=z)}function ve(z){z!==Bh?(tt(i.CULL_FACE),z!==R&&(z===Ul?i.cullFace(i.BACK):z===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),R=z}function oe(z){z!==C&&(U&&i.lineWidth(z),C=z)}function Ee(z,it,ct){z?(tt(i.POLYGON_OFFSET_FILL),(L!==it||F!==ct)&&(L=it,F=ct,a.getReversed()&&(it=-it,ct=-ct),i.polygonOffset(it,ct))):et(i.POLYGON_OFFSET_FILL)}function ye(z){z?tt(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function ge(z){z===void 0&&(z=i.TEXTURE0+O-1),q!==z&&(i.activeTexture(z),q=z)}function X(z,it,ct){ct===void 0&&(q===null?ct=i.TEXTURE0+O-1:ct=q);let mt=nt[ct];mt===void 0&&(mt={type:void 0,texture:void 0},nt[ct]=mt),(mt.type!==z||mt.texture!==it)&&(q!==ct&&(i.activeTexture(ct),q=ct),i.bindTexture(z,it||Y[z]),mt.type=z,mt.texture=it)}function ae(){let z=nt[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function xt(){try{i.texSubImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function fe(){try{i.texSubImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function D(){try{i.texStorage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function I(){try{i.texStorage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function $(){try{i.texImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function ht(){try{i.texImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function at(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function _t(z,it){p[z]!==it&&(i.pixelStorei(z,it),p[z]=it)}function vt(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function st(z){B.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),B.copy(z))}function rt(z,it){let ct=f.get(it);ct===void 0&&(ct=new WeakMap,f.set(it,ct));let mt=ct.get(z);mt===void 0&&(mt=i.getUniformBlockIndex(it,z.name),i.uniformBlockBinding(it,mt,mt),ct.set(z,mt))}function gt(z,it,ct){let bt=f.get(it).get(z);l[bt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ct),l[bt]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},q=null,nt={},c={},l={},u=new WeakMap,m=[],S=null,v=!1,_=null,w=null,T=null,b=null,E=null,x=null,h=null,g=new Jt(0,0,0),y=0,M=!1,A=null,R=null,C=null,L=null,F=null,G.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:et,bindFramebuffer:ut,getBoundFramebuffer:lt,drawBuffers:pt,useProgram:yt,setBlending:Ot,setMaterial:Xt,setFlipSided:Ft,setCullFace:ve,setLineWidth:oe,setPolygonOffset:Ee,setScissorTest:ye,activeTexture:ge,bindTexture:X,unbindTexture:ae,compressedTexImage2D:Zt,compressedTexImage3D:Kt,texImage2D:$,texImage3D:ht,pixelStorei:_t,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:gt,texStorage2D:D,texStorage3D:I,texSubImage2D:xt,texSubImage3D:fe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Bt,scissor:vt,viewport:st,reset:Rt}}function _x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Qt,d=new WeakMap,p=new Set,c,u=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,I){return v?new OffscreenCanvas(D,I):Ws("canvas")}function w(D,I,$){let ht=1,at=Bt(D);if((at.width>$||at.height>$)&&(ht=$/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let _t=Math.floor(ht*at.width),vt=Math.floor(ht*at.height);c===void 0&&(c=_(_t,vt));let st=I?_(_t,vt):c;return st.width=_t,st.height=vt,st.getContext("2d").drawImage(D,0,0,_t,vt),Vt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+_t+"x"+vt+")."),st}else return"data"in D&&Vt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function T(D){return D.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,I,$,ht,at,_t=!1){if(D!==null){if(i[D]!==void 0)return i[D];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=I;if(I===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.R16_EXT),$===i.SHORT&&vt&&(st=vt.R16_SNORM_EXT)),I===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),I===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.RG16_EXT),$===i.SHORT&&vt&&(st=vt.RG16_SNORM_EXT)),I===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),I===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),I===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),I===i.RGB&&($===i.UNSIGNED_SHORT&&vt&&(st=vt.RGB16_EXT),$===i.SHORT&&vt&&(st=vt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),I===i.RGBA){let rt=_t?Gs:te.getTransfer(at);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=rt===ue?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.RGBA16_EXT),$===i.SHORT&&vt&&(st=vt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function h(D,I){let $;return D?I===null||I===Rn||I===Hi?$=i.DEPTH24_STENCIL8:I===vn?$=i.DEPTH32F_STENCIL8:I===bs&&($=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Rn||I===Hi?$=i.DEPTH_COMPONENT24:I===vn?$=i.DEPTH_COMPONENT32F:I===bs&&($=i.DEPTH_COMPONENT16),$}function g(D,I){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==Se&&D.minFilter!==tn?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function y(D){let I=new WeakRef(D);n.get(D).__ref=I,m.add(I),S.register(D,I,I)}function M(D){let I=n.get(D).__ref;I!==void 0&&(m.delete(I),S.unregister(I))}function A(D){C(D.target)}function R(D){L(D.target)}function C(D){D.removeEventListener("dispose",A),M(D),O(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&p.delete(D)}function L(D){D.removeEventListener("dispose",R),M(D),k(D)}function F(){for(let D of m){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?L(I):C(I))}m.clear(),p.clear()}function O(D){let I=n.get(D);if(I.__webglInit===void 0)return;let $=D.source,ht=u.get($);if(ht){let at=ht[I.__cacheKey];at.usedTimes--,at.usedTimes===0&&U(D),Object.keys(ht).length===0&&u.delete($)}n.remove(D)}function U(D){let I=n.get(D);i.deleteTexture(I.__webglTexture);let $=D.source,ht=u.get($);delete ht[I.__cacheKey],a.memory.textures--}function k(D){let I=n.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&C($),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(I.__webglFramebuffer[at]))for(let _t=0;_t<I.__webglFramebuffer[at].length;_t++)i.deleteFramebuffer(I.__webglFramebuffer[at][_t]);else i.deleteFramebuffer(I.__webglFramebuffer[at]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[at])}else{if(Array.isArray(I.__webglFramebuffer))for(let at=0;at<I.__webglFramebuffer.length;at++)i.deleteFramebuffer(I.__webglFramebuffer[at]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let at=0;at<I.__webglColorRenderbuffer.length;at++)I.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[at]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ht=D.textures;for(let at=0,_t=ht.length;at<_t;at++){let vt=n.get(ht[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ht[at])}n.remove(D)}let V=0;function q(){V=0}function nt(){return V}function W(D){V=D}function N(){let D=V;return D>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function G(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function B(D,I){let $=n.get(D);if(D.isVideoTexture&&fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ht=D.image;if(ht===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot($,D,I);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+I)}function J(D,I){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ot($,D,I);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+I)}function Y(D,I){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ot($,D,I);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+I)}function tt(D,I){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Xt($,D,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+I)}let et={[fa]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},ut={[Se]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[nu]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},lt={[au]:i.NEVER,[oc]:i.ALWAYS,[ou]:i.LESS,[rc]:i.LEQUAL,[lu]:i.EQUAL,[ac]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function pt(D,I){let $=I.magFilter,ht=I.minFilter;if(I.type===vn&&I.format!==zn&&I.format!==Gn&&t.has("OES_texture_float_linear")===!1&&(($!==Se||ht!==Se&&ht!==Ya)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Se,ht=ht!==Se&&ht!==tn&&I.mipmaps.length>0?Ya:Se),i.texParameteri(D,i.TEXTURE_WRAP_S,et[I.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,et[I.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,et[I.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[ht]),I.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Se||I.minFilter!==Kl&&I.minFilter!==ii||I.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function yt(D,I){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",A),y(I));let ht=I.source,at=u.get(ht);at===void 0&&(at={},u.set(ht,at));let _t=G(I);if(_t!==D.__cacheKey){at[_t]===void 0&&(at[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[_t].usedTimes++;let vt=at[D.__cacheKey];vt!==void 0&&(at[D.__cacheKey].usedTimes--,vt.usedTimes===0&&U(I)),D.__cacheKey=_t,D.__webglTexture=at[_t].texture}return $}function dt(D,I,$){return Math.floor(Math.floor(D/$)/I)}function ft(D,I,$,ht){let _t=D.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,$,ht,I.data);else{_t.sort((Rt,z)=>Rt.start-z.start);let vt=0;for(let Rt=1;Rt<_t.length;Rt++){let z=_t[vt],it=_t[Rt],ct=z.start+z.count,mt=dt(it.start,I.width,4),bt=dt(z.start,I.width,4);it.start<=ct+1&&mt===bt&&dt(it.start+it.count-1,I.width,4)===mt?z.count=Math.max(z.count,it.start+it.count-z.start):(++vt,_t[vt]=it)}_t.length=vt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Rt=0,z=_t.length;Rt<z;Rt++){let it=_t[Rt],ct=Math.floor(it.start/4),mt=Math.ceil(it.count/4),bt=ct%I.width,wt=Math.floor(ct/I.width),kt=mt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,bt,wt,kt,ot,$,ht,I.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Ot(D,I,$){let ht=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ht=i.TEXTURE_3D);let at=yt(D,I),_t=I.source;e.bindTexture(ht,D.__webglTexture,i.TEXTURE0+$);let vt=n.get(_t);if(_t.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ot=te.getPrimaries(te.workingColorSpace),Wt=I.colorSpace===Pn?null:te.getPrimaries(I.colorSpace),Dt=I.colorSpace===Pn||ot===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let rt=w(I.image,!1,s.maxTextureSize);rt=Ut(I,rt);let gt=r.convert(I.format,I.colorSpace),Rt=r.convert(I.type),z=x(I.internalFormat,gt,Rt,I.normalized,I.colorSpace,I.isVideoTexture);pt(ht,I);let it,ct=I.mipmaps,mt=I.isVideoTexture!==!0,bt=vt.__version===void 0||at===!0,wt=_t.dataReady,kt=g(I,rt);if(I.isDepthTexture)z=h(I.format===Gn,I.type),bt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,z,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,z,rt.width,rt.height,0,gt,Rt,null));else if(I.isDataTexture)if(ct.length>0){mt&&bt&&e.texStorage2D(i.TEXTURE_2D,kt,z,ct[0].width,ct[0].height);for(let ot=0,Wt=ct.length;ot<Wt;ot++)it=ct[ot],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,gt,Rt,it.data):e.texImage2D(i.TEXTURE_2D,ot,z,it.width,it.height,0,gt,Rt,it.data);I.generateMipmaps=!1}else mt?(bt&&e.texStorage2D(i.TEXTURE_2D,kt,z,rt.width,rt.height),wt&&ft(I,rt,gt,Rt)):e.texImage2D(i.TEXTURE_2D,0,z,rt.width,rt.height,0,gt,Rt,rt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){mt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,z,ct[0].width,ct[0].height,rt.depth);for(let ot=0,Wt=ct.length;ot<Wt;ot++)if(it=ct[ot],I.format!==In)if(gt!==null)if(mt){if(wt)if(I.layerUpdates.size>0){let Dt=mc(it.width,it.height,I.format,I.type);for(let Tt of I.layerUpdates){let It=it.data.subarray(Tt*Dt/it.data.BYTES_PER_ELEMENT,(Tt+1)*Dt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Tt,it.width,it.height,1,gt,It)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,rt.depth,gt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,z,it.width,it.height,rt.depth,0,it.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,rt.depth,gt,Rt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,z,it.width,it.height,rt.depth,0,gt,Rt,it.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{mt&&bt&&e.texStorage2D(i.TEXTURE_2D,kt,z,ct[0].width,ct[0].height);for(let ot=0,Wt=ct.length;ot<Wt;ot++)it=ct[ot],I.format!==In?gt!==null?mt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,gt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,z,it.width,it.height,0,it.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,gt,Rt,it.data):e.texImage2D(i.TEXTURE_2D,ot,z,it.width,it.height,0,gt,Rt,it.data)}else if(I.isDataArrayTexture)if(mt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,z,rt.width,rt.height,rt.depth),wt)if(I.layerUpdates.size>0){let ot=mc(rt.width,rt.height,I.format,I.type);for(let Wt of I.layerUpdates){let Dt=rt.data.subarray(Wt*ot/rt.data.BYTES_PER_ELEMENT,(Wt+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,rt.width,rt.height,1,gt,Rt,Dt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,Rt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,rt.width,rt.height,rt.depth,0,gt,Rt,rt.data);else if(I.isData3DTexture)mt?(bt&&e.texStorage3D(i.TEXTURE_3D,kt,z,rt.width,rt.height,rt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,Rt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,z,rt.width,rt.height,rt.depth,0,gt,Rt,rt.data);else if(I.isFramebufferTexture){if(bt)if(mt)e.texStorage2D(i.TEXTURE_2D,kt,z,rt.width,rt.height);else{let ot=rt.width,Wt=rt.height;for(let Dt=0;Dt<kt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,z,ot,Wt,0,gt,Rt,null),ot>>=1,Wt>>=1}}else if(I.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ot){ot.appendChild(rt),p.add(I),ot.onpaint=It=>{let ne=It.changedElements;for(let en of p)ne.includes(en.image)&&(en.needsUpdate=!0)},ot.requestPaint();return}let Wt;try{Wt=ot.getElementImageDefaultSize(rt)}catch(It){if(It.name!=="InvalidStateError")throw It;ot.requestPaint();return}let Dt=Math.ceil(Wt.width),Tt=Math.ceil(Wt.height);if(Dt===0||Tt===0)return;(bt||D.__width!==Dt||D.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Dt,D.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Dt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(mt&&bt){let ot=Bt(ct[0]);e.texStorage2D(i.TEXTURE_2D,kt,z,ot.width,ot.height)}for(let ot=0,Wt=ct.length;ot<Wt;ot++)it=ct[ot],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,gt,Rt,it):e.texImage2D(i.TEXTURE_2D,ot,z,gt,Rt,it);I.generateMipmaps=!1}else if(mt){if(bt){let ot=Bt(rt);e.texStorage2D(i.TEXTURE_2D,kt,z,ot.width,ot.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,rt)}else e.texImage2D(i.TEXTURE_2D,0,z,gt,Rt,rt);T(I)&&I.mipmapsAutoUpdate===!0&&b(ht),vt.__version=_t.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Xt(D,I,$){if(I.image.length!==6)return;let ht=yt(D,I),at=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let _t=n.get(at);if(at.version!==_t.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let vt=te.getPrimaries(te.workingColorSpace),st=I.colorSpace===Pn?null:te.getPrimaries(I.colorSpace),rt=I.colorSpace===Pn||vt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let gt=I.isCompressedTexture||I.image[0].isCompressedTexture,Rt=I.image[0]&&I.image[0].isDataTexture,z=[];for(let Tt=0;Tt<6;Tt++)!gt&&!Rt?z[Tt]=w(I.image[Tt],!0,s.maxCubemapSize):z[Tt]=Rt?I.image[Tt].image:I.image[Tt],z[Tt]=Ut(I,z[Tt]);let it=z[0],ct=r.convert(I.format,I.colorSpace),mt=r.convert(I.type),bt=x(I.internalFormat,ct,mt,I.normalized,I.colorSpace),wt=I.isVideoTexture!==!0,kt=_t.__version===void 0||ht===!0,ot=at.dataReady,Wt=g(I,it);pt(i.TEXTURE_CUBE_MAP,I);let Dt;if(I.isDepthTexture){if(bt=h(I.format===Gn,I.type),kt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,it.width,it.height,0,ct,mt,null)}else if(gt){wt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,bt,it.width,it.height);for(let Tt=0;Tt<6;Tt++){Dt=z[Tt].mipmaps;for(let It=0;It<Dt.length;It++){let ne=Dt[It];I.format!==In?ct!==null?wt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,ne.width,ne.height,ct,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,bt,ne.width,ne.height,0,ne.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,ne.width,ne.height,ct,mt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,bt,ne.width,ne.height,0,ct,mt,ne.data)}}}else{if(Dt=I.mipmaps,wt&&kt){Dt.length>0&&Wt++;let Tt=Bt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,z[Tt].width,z[Tt].height,ct,mt,z[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,z[Tt].width,z[Tt].height,0,ct,mt,z[Tt].data);for(let It=0;It<Dt.length;It++){let en=Dt[It].image[Tt].image;wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,en.width,en.height,ct,mt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,bt,en.width,en.height,0,ct,mt,en.data)}}else{wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ct,mt,z[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,ct,mt,z[Tt]);for(let It=0;It<Dt.length;It++){let ne=Dt[It];wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,ct,mt,ne.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,bt,ct,mt,ne.image[Tt])}}}T(I)&&I.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),_t.__version=at.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Ft(D,I,$,ht,at,_t){let vt=r.convert($.format,$.colorSpace),st=r.convert($.type),rt=x($.internalFormat,vt,st,$.normalized,$.colorSpace),gt=n.get(I),Rt=n.get($);if(Rt.__renderTarget=I,!gt.__hasExternalTextures){let z=Math.max(1,I.width>>_t),it=Math.max(1,I.height>>_t);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,_t,rt,z,it,I.depth,0,vt,st,null):e.texImage2D(at,_t,rt,z,it,0,vt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),xt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,Rt.__webglTexture,0,Kt(I)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,Rt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(D,I,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),I.depthBuffer){let ht=I.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,_t=h(I.stencilBuffer,at),vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(I),_t,I.width,I.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(I),_t,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,_t,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,D)}else{let ht=I.textures;for(let at=0;at<ht.length;at++){let _t=ht[at],vt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),rt=x(_t.internalFormat,vt,st,_t.normalized,_t.colorSpace);xt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(I),rt,I.width,I.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(I),rt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,rt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(D,I,$){let ht=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(I.depthTexture);at.__renderTarget=I;let _t=ht?I.depthTexture.image[0]:I.depthTexture.image;(!at.__webglTexture||_t.width!==I.width||_t.height!==I.height)&&(_t.width=I.width,_t.height=I.height,I.depthTexture.needsUpdate=!0),ht?tt(I.depthTexture,0):B(I.depthTexture,0);let vt=at.__webglTexture,st=Kt(I),rt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,gt=I.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===zn)xt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,gt,rt,vt,0);else if(I.depthTexture.format===Gn)xt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,gt,rt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(D){let I=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let ht=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ht){let at=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),I.__depthDisposeCallback=at}I.__boundDepthTexture=ht}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if($)for(let ht=0;ht<6;ht++)oe(I.__webglFramebuffer[ht],D,ht);else D.texture.mipmaps.length>0?oe(I.__webglFramebuffer[0],D,0):oe(I.__webglFramebuffer,D,0);else if($){I.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ht]),I.__webglDepthbuffer[ht]===void 0)I.__webglDepthbuffer[ht]=i.createRenderbuffer(),ve(I.__webglDepthbuffer[ht],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=I.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),ve(I.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(D,I,$){let ht=n.get(D);I!==void 0&&Ft(ht.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ee(D)}function ge(D){let I=D.texture,$=n.get(D),ht=n.get(I);D.addEventListener("dispose",R),y(D);let at=D.textures,_t=D.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=I.version,a.memory.textures++),_t){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(I.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let rt=0;rt<I.mipmaps.length;rt++)$.__webglFramebuffer[st][rt]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(I.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<I.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(vt)for(let st=0,rt=at.length;st<rt;st++){let gt=n.get(at[st]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&xt(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let gt=r.convert(rt.format,rt.colorSpace),Rt=r.convert(rt.type),z=x(rt.internalFormat,gt,Rt,rt.normalized,rt.colorSpace,D.isXRRenderTarget===!0),it=Kt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,z,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ve($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),pt(i.TEXTURE_CUBE_MAP,I);for(let st=0;st<6;st++)if(I.mipmaps.length>0)for(let rt=0;rt<I.mipmaps.length;rt++)Ft($.__webglFramebuffer[st][rt],D,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Ft($.__webglFramebuffer[st],D,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);T(I)?b(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let st=0,rt=at.length;st<rt;st++){let gt=at[st],Rt=n.get(gt),z=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Rt.__webglTexture),pt(z,gt),Ft($.__webglFramebuffer,D,gt,i.COLOR_ATTACHMENT0+st,z,0),T(gt)&&b(z)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ht.__webglTexture),pt(st,I),I.mipmaps.length>0)for(let rt=0;rt<I.mipmaps.length;rt++)Ft($.__webglFramebuffer[rt],D,I,i.COLOR_ATTACHMENT0,st,rt);else Ft($.__webglFramebuffer,D,I,i.COLOR_ATTACHMENT0,st,0);T(I)?b(st):I.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ee(D)}function X(D){let I=D.textures;for(let $=0,ht=I.length;$<ht;$++){let at=I[$];if(T(at)&&at.mipmapsAutoUpdate===!0){let _t=E(D),vt=n.get(at).__webglTexture;e.bindTexture(_t,vt),b(_t),e.unbindTexture()}}}let ae=[];function Zt(D){if(D.samples>0){if(xt(D)===!1){let I=D.textures,$=D.width,ht=D.height,at=i.COLOR_BUFFER_BIT,_t=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(D),st=I.length>1;if(st)for(let gt=0;gt<I.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<I.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Rt=n.get(I[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,at,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ae.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let gt=0;gt<I.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Rt=n.get(I[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let I=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Kt(D){return Math.min(s.maxSamples,D.samples)}function xt(D){let I=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function fe(D){let I=a.render.frame;d.get(D)!==I&&(d.set(D,I),D.update())}function Ut(D,I){let $=D.colorSpace,ht=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Vs&&$!==Pn&&(te.getTransfer($)===ue?(ht!==In||at!==dn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",$)),I}function Bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=N,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=W,this.setTexture2D=B,this.setTexture2DArray=J,this.setTexture3D=Y,this.setTextureCube=tt,this.rebindTextures=ye,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=xt,this.dispose=F}function vx(i,t){function e(n,s=Pn){let r,a=te.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===jl)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===In)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===fr||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Ao||n===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Co||n===pr||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,f=null,d=null,p=null,c=null,u=null,m=null,S=typeof XRWebGLBinding<"u",v=new Ic,_={},w=e.getContextAttributes(),T=null,b=null,E=[],x=[],h=new Qt,g=null,y=null,M=new Qe;M.viewport=new ie;let A=new Qe;A.viewport=new ie;let R=[M,A],C=new ka,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let B=E[G];return B===void 0&&(B=new gs,E[G]=B),B.getTargetRaySpace()},this.getControllerGrip=function(G){let B=E[G];return B===void 0&&(B=new gs,E[G]=B),B.getGripSpace()},this.getHand=function(G){let B=E[G];return B===void 0&&(B=new gs,E[G]=B),B.getHandSpace()};function O(G){let B=x.indexOf(G.inputSource);if(B===-1)return;let J=E[B];J!==void 0&&(J.update(G.inputSource,G.frame,f||a),J.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let G=0;G<E.length;G++){let B=x[G];B!==null&&(x[G]=null,E[G].disconnect(B))}L=null,F=null,v.reset();for(let G in _)delete _[G];if(t.setRenderTarget(T),u=null,c=null,p=null,s=null,b=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(h.width,h.height,!1),y!==null){let G=y.camera;G.fov=y.fov,G.zoom=y.zoom,G.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(G){f=G},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(h),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Y=null,tt=null;w.depth&&(tt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=w.stencil?Gn:zn,Y=w.stencil?Hi:Rn);let et={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};p=this.getBinding(),c=p.createProjectionLayer(et),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),b=new hn(c.textureWidth,c.textureHeight,{format:In,type:dn,depthTexture:new ei(c.textureWidth,c.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let J={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new hn(u.framebufferWidth,u.framebufferHeight,{format:In,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(G){for(let B=0;B<G.removed.length;B++){let J=G.removed[B],Y=x.indexOf(J);Y>=0&&(x[Y]=null,E[Y].disconnect(J))}for(let B=0;B<G.added.length;B++){let J=G.added[B],Y=x.indexOf(J);if(Y===-1){for(let et=0;et<E.length;et++)if(et>=x.length){x.push(J),Y=et;break}else if(x[et]===null){x[et]=J,Y=et;break}if(Y===-1)break}let tt=E[Y];tt&&tt.connect(J)}}function V(G,B){B===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(B.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let B=G.near,J=G.far;v.texture!==null&&(v.depthNear>0&&(B=v.depthNear),v.depthFar>0&&(J=v.depthFar)),C.near=A.near=M.near=B,C.far=A.far=M.far=J,(L!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,F=C.far),C.layers.mask=G.layers.mask|6,M.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Y=G.parent,tt=C.cameras;V(C,Y);for(let et=0;et<tt.length;et++)V(tt[et],Y);C.projectionMatrix.copy(M.projectionMatrix),C.projectionMatrixInverse.copy(M.projectionMatrixInverse),y===null&&G.isPerspectiveCamera&&(y={camera:G,fov:G.fov,zoom:G.zoom}),q(G,C,Y)};function q(G,B,J){J===null?G.matrix.copy(B.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(B.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(B.projectionMatrix),G.projectionMatrixInverse.copy(B.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ga*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(c===null&&u===null))return l},this.setFoveation=function(G){l=G,c!==null&&(c.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(G){return _[G]};let nt=null;function W(G,B){if(d=B.getViewerPose(f||a),m=B,d!==null){let J=d.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Y=!1;J.length!==C.cameras.length&&(C.cameras.length=0,Y=!0);for(let lt=0;lt<J.length;lt++){let pt=J[lt],yt=null;if(u!==null)yt=u.getViewport(pt);else{let ft=p.getViewSubImage(c,pt);yt=ft.viewport,lt===0&&(t.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(b))}let dt=R[lt];dt===void 0&&(dt=new Qe,dt.layers.enable(lt),dt.viewport=new ie,R[lt]=dt),dt.matrix.fromArray(pt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(pt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(yt.x,yt.y,yt.width,yt.height),lt===0&&(C.matrix.copy(dt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Y===!0&&C.cameras.push(dt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let lt=p.getDepthInformation(J[0]);lt&&lt.isValid&&lt.texture&&v.init(lt,s.renderState)}if(tt&&tt.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let lt=0;lt<J.length;lt++){let pt=J[lt].camera;if(pt){let yt=_[pt];yt||(yt=new er,_[pt]=yt);let dt=p.getCameraImage(pt);yt.sourceTexture=dt}}}}for(let J=0;J<E.length;J++){let Y=x[J],tt=E[J];Y!==null&&tt!==void 0&&tt.update(Y,B,f||a)}nt&&nt(G,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let N=new Vu;N.setAnimationLoop(W),this.setAnimationLoop=function(G){nt=G},this.dispose=function(){}}},Sx=new de,Ju=new Ht;Ju.set(-1,0,0,0,1,0,0,0,1);function bx(i,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,dc(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,w,T,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),p(v,_)):_.isMeshPhongMaterial?(r(v,_),d(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),c(v,_),_.isMeshPhysicalMaterial&&u(v,_,b)):_.isMeshMatcapMaterial?(r(v,_),m(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),S(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(a(v,_),_.isLineDashedMaterial&&o(v,_)):_.isPointsMaterial?l(v,_,w,T):_.isSpriteMaterial?f(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Le&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Le&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let w=t.get(_),T=w.envMap,b=w.envMapRotation;T&&(v.envMap.value=T,v.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ju),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function a(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function o(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function l(v,_,w,T){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*w,v.scale.value=T*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function d(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function p(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function c(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function u(v,_,w){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Le&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,_){_.matcap&&(v.matcap.value=_.matcap)}function S(v,_){let w=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={};function a(w,T){let b=T.program;n.uniformBlockBinding(w,b,s[w.id])}function o(w,T){let b=s[w.id];b===void 0&&(m(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",v));let E=T.program;n.updateUBOMapping(w,E);let x=t.render.frame;r[w.id]!==x&&(f(w),r[w.id]=x)}function l(w){let T=i.createBuffer(),b=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function f(w){let T=s[w.id],b=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let x=0,h=b.length;x<h;x++){let g=b[x];if(Array.isArray(g))for(let y=0,M=g.length;y<M;y++)d(g[y],x,y,E);else d(g,x,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,T,b,E){if(c(w,T,b,E)===!0){let x=w.__offset,h=w.value;if(Array.isArray(h)){let g=0;for(let y=0;y<h.length;y++){let M=h[y],A=S(M,!0);p(M,w.__data,g),g+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(h,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,w.__data)}}function p(w,T,b){typeof w=="number"||typeof w=="boolean"?T[b]=w:w.isMatrix3?(T[b]=w.elements[0],T[b+1]=w.elements[1],T[b+2]=w.elements[2],T[b+3]=0,T[b+4]=w.elements[3],T[b+5]=w.elements[4],T[b+6]=w.elements[5],T[b+7]=0,T[b+8]=w.elements[6],T[b+9]=w.elements[7],T[b+10]=w.elements[8],T[b+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-b),b):w.toArray(T,b)}function c(w,T,b,E){let x=w.value,h=T+"_"+b;if(Array.isArray(x)){E[h]===void 0&&(E[h]=[]);let g=E[h],y=!1;for(let M=0;M<x.length;M++)u(x[M],g,M)===!0&&(y=!0);return y}return u(x,E,h)}function u(w,T,b){if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:ArrayBuffer.isView(w)?T[b]=w.slice():T[b]=w.clone(),!0;{let E=T[b];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function m(w){let T=w.uniforms,b=0,E=16;for(let h=0,g=T.length;h<g;h++){let y=Array.isArray(T[h])?T[h]:[T[h]];for(let M=0,A=y.length;M<A;M++){let R=y[M],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(T[h])||Array.isArray(R.value),F=b;for(let U=0,k=C.length;U<k;U++){let V=C[U],q=S(V,L),nt=b%E,W=nt%q.boundary,N=nt+W;b+=W,N!==0&&E-N<q.storage&&(b+=E-N),U===0&&(F=b),b+=q.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((b-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let x=b%E;return x>0&&(b+=E-x),w.__size=b,w.__cache={},this}function S(w,T){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(w){let T=w.target;T.removeEventListener("dispose",v),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Ax(){return Hn===null&&(Hn=new Ma(Tx,16,16,bi,Cn),Hn.name="DFG_LUT",Hn.minFilter=tn,Hn.magFilter=tn,Hn.wrapS=On,Hn.wrapT=On,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Oo=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:u=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=u,v=new Set([Qa,ja,Ja]),_=new Set([dn,Rn,bs,Hi,$a,Ka]),w=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,x=null,h=[],g=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,R=null,C=null,L=null,F=null;this._outputColorSpace=je;let O=0,U=0,k=null,V=-1,q=null,nt=new ie,W=new ie,N=null,G=new Jt(0),B=0,J=e.width,Y=e.height,tt=1,et=null,ut=null,lt=new ie(0,0,J,Y),pt=new ie(0,0,J,Y),yt=!1,dt=new ki,ft=new Sa,Ot=!1,Xt=!1,Ft=new de,ve=new Z,oe=new ie,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ge(){return k===null?tt:1}let X=n;function ae(P,H){return e.getContext(P,H)}let Zt,Kt,xt,fe,Ut,Bt,D,I,$,ht,at,_t,vt,st,rt,gt,Rt,z,it,ct,mt,bt,wt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),X===null){let H="webgl2";if(X=ae(H,P),X===null)throw ae(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(P){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Gt("WebGLRenderer: "+P.message),P}function kt(){Zt=new Om(X),Zt.init(),mt=new vx(X,Zt),Kt=new Am(X,Zt,t,mt),xt=new xx(X,Zt),Kt.reversedDepthBuffer&&c&&xt.buffers.depth.setReversed(!0),C=X.createFramebuffer(),L=X.createFramebuffer(),F=X.createFramebuffer(),fe=new km(X),Ut=new ix,Bt=new _x(X,Zt,xt,Ut,Kt,mt,fe),D=new Fm(M),I=new zf(X),bt=new wm(X,I),$=new Bm(X,I,fe,bt),ht=new Gm(X,$,I,bt,fe),z=new Vm(X,Kt,Bt),rt=new Em(Ut),at=new nx(M,D,Zt,Kt,bt,rt),_t=new bx(M,Ut),vt=new rx,st=new ux(Zt),Rt=new bm(M,D,xt,ht,m,l),gt=new gx(M,ht,Kt),wt=new wx(X,fe,Kt,xt),it=new Tm(X,Zt,fe),ct=new zm(X,Zt,fe),fe.programs=at.programs,M.capabilities=Kt,M.extensions=Zt,M.properties=Ut,M.renderLists=vt,M.shadowMap=gt,M.state=xt,M.info=fe}S!==dn&&(y=new Wm(S,e.width,e.height,o,s,r));let ot=new Pc(M,X);this.xr=ot,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=Zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(P){P===void 0||P===tt||(tt=P,this.setSize(J,Y,!1))},this.getSize=function(P){return P.set(J,Y)},this.setSize=function(P,H,Q=!0){if(ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,Y=H,e.width=Math.floor(P*tt),e.height=Math.floor(H*tt),Q===!0&&(e.style.width=P+"px",e.style.height=H+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(J*tt,Y*tt).floor()},this.setDrawingBufferSize=function(P,H,Q){J=P,Y=H,tt=Q,e.width=Math.floor(P*Q),e.height=Math.floor(H*Q),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(S===dn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(nt)},this.getViewport=function(P){return P.copy(lt)},this.setViewport=function(P,H,Q,K){P.isVector4?lt.set(P.x,P.y,P.z,P.w):lt.set(P,H,Q,K),xt.viewport(nt.copy(lt).multiplyScalar(ge()).round())},this.getScissor=function(P){return P.copy(pt)},this.setScissor=function(P,H,Q,K){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,H,Q,K),xt.scissor(W.copy(pt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(P){xt.setScissorTest(yt=P)},this.setOpaqueSort=function(P){et=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,Q=!0){let K=0;if(P){let j=!1;if(k!==null){let Mt=k.texture.format;j=v.has(Mt)}if(j){let Mt=k.texture.type,Ct=_.has(Mt),St=Rt.getClearColor(),At=Rt.getClearAlpha(),Nt=St.r,zt=St.g,qt=St.b;Ct?(w[0]=Nt,w[1]=zt,w[2]=qt,w[3]=At,X.clearBufferuiv(X.COLOR,0,w)):(T[0]=Nt,T[1]=zt,T[2]=qt,T[3]=At,X.clearBufferiv(X.COLOR,0,T))}else K|=X.COLOR_BUFFER_BIT}H&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),y!==null&&y.dispose(),Rt.dispose(),vt.dispose(),st.dispose(),Bt.dispose(),Ut.dispose(),D.dispose(),ht.dispose(),$.dispose(),bt.dispose(),wt.dispose(),at.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Yi),ot.removeEventListener("sessionend",Zi),Ue.stop()};function Wt(P){P.preventDefault(),hc("WebGLRenderer: Context Lost."),A=!0}function Dt(){hc("WebGLRenderer: Context Restored."),A=!1;let P=fe.autoReset,H=gt.enabled,Q=gt.autoUpdate,K=gt.needsUpdate,j=gt.type;kt(),fe.autoReset=P,gt.enabled=H,gt.autoUpdate=Q,gt.needsUpdate=K,gt.type=j}function Tt(P){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function It(P){let H=P.target;H.removeEventListener("dispose",It),ne(H)}function ne(P){en(P),Ut.remove(P)}function en(P){let H=Ut.get(P).programs;H!==void 0&&(H.forEach(function(Q){at.releaseProgram(Q)}),(P.isShaderMaterial||P.isNodeMaterial)&&at.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,Q,K,j,Mt){H===null&&(H=Ee);let Ct=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=Ns(P,H,Q,K,j);xt.setMaterial(K,Ct);let At=Q.index,Nt=1;if(K.wireframe===!0){if(At=$.getWireframeAttribute(Q),At===void 0)return;Nt=2}let zt=Q.drawRange,qt=Q.attributes.position,Pt=zt.start*Nt,$t=(zt.start+zt.count)*Nt;Mt!==null&&(Pt=Math.max(Pt,Mt.start*Nt),$t=Math.min($t,(Mt.start+Mt.count)*Nt)),At!==null?(Pt=Math.max(Pt,0),$t=Math.min($t,At.count)):qt!=null&&(Pt=Math.max(Pt,0),$t=Math.min($t,qt.count));let Me=$t-Pt;if(Me<0||Me===1/0)return;bt.setup(j,K,St,Q,At);let he,pe=it;if(At!==null&&(he=I.get(At),pe=ct,pe.setIndex(he)),j.isMesh)K.wireframe===!0?(xt.setLineWidth(K.wireframeLinewidth*ge()),pe.setMode(X.LINES)):pe.setMode(X.TRIANGLES);else if(j.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),xt.setLineWidth(Xe*ge()),j.isLineSegments?pe.setMode(X.LINES):j.isLineLoop?pe.setMode(X.LINE_LOOP):pe.setMode(X.LINE_STRIP)}else j.isPoints?pe.setMode(X.POINTS):j.isSprite&&pe.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))pe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xe=j._multiDrawStarts,Lt=j._multiDrawCounts,Je=j._multiDrawCount,ce=At?I.get(At).bytesPerElement:1,Li=Ut.get(K).currentProgram.getUniforms();for(let qe=0;qe<Je;qe++)Li.setValue(X,"_gl_DrawID",qe),pe.render(Xe[qe]/ce,Lt[qe])}else if(j.isInstancedMesh)pe.renderInstances(Pt,Me,j.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Lt=Math.min(Q.instanceCount,Xe);pe.renderInstances(Pt,Me,Lt)}else pe.render(Pt,Me)};function le(P,H,Q,K){R!==null&&P.isNodeMaterial&&R.setObject(K,P),Ot===!0&&rt.setState(P,Q,!1),P.transparent===!0&&P.side===ze&&P.forceSinglePass===!1?(P.side=Le,P.needsUpdate=!0,Pi(P,H,K),P.side=Mi,P.needsUpdate=!0,Pi(P,H,K),P.side=ze):Pi(P,H,K)}this.compile=function(P,H,Q=null){Q===null&&(Q=P),R!==null&&R.renderStart(P,H,Q),x=st.get(Q),x.init(H),g.push(x),Q.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),P!==Q&&P.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(x.pushLight(j),j.castShadow&&x.pushShadow(j))}),x.setupLights(),R!==null&&R.updateLights(x.state.lightsArray),Xt=this.localClippingEnabled,Ot=rt.init(this.clippingPlanes,Xt),Ot===!0&&rt.setGlobalState(this.clippingPlanes,H),R!==null&&gt.render(x.state.shadowsArray,Q,H);let K=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let St=Mt[Ct];le(St,Q,H,j),K.add(St)}else le(Mt,Q,H,j),K.add(Mt)}),x=g.pop(),R!==null&&R.renderEnd(),K},this.compileAsync=function(P,H,Q=null){let K=this.compile(P,H,Q);return new Promise(j=>{function Mt(){if(K.forEach(function(Ct){let At=Ut.get(Ct).currentProgram;(At===void 0||At.isReady())&&K.delete(Ct)}),K.size===0){j(P);return}setTimeout(Mt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ci=null;function qi(P){Ci&&Ci(P)}function Yi(){Ue.stop()}function Zi(){Ue.start()}let Ue=new Vu;Ue.setAnimationLoop(qi),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(P){Ci=P,ot.setAnimationLoop(P),P===null?Ue.stop():Ue.start()},ot.addEventListener("sessionstart",Yi),ot.addEventListener("sessionend",Zi),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(P,H);let Q=ot.enabled===!0&&ot.isPresenting===!0,K=y!==null&&(k===null||Q)&&y.begin(M,k);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,H,k),x=st.get(P,g.length),x.init(H),x.state.textureUnits=Bt.getTextureUnits(),g.push(x),Ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ft.setFromArrayCamera(H):dt.setFromProjectionMatrix(Ft,_n,H.reversedDepth),Xt=this.localClippingEnabled,Ot=rt.init(this.clippingPlanes,Xt),E=vt.get(P,h.length),E.init(),h.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ct=M.xr.getDepthSensingMesh();Ct!==null&&an(Ct,H,-1/0,M.sortObjects)}an(P,H,0,M.sortObjects),E.finish(),R!==null&&R.updateLights(x.state.lightsArray),M.sortObjects===!0&&E.sort(et,ut),ye=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ye&&Rt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&rt.beginShadows();let j=x.state.shadowsArray;if(gt.render(j,P,H),Ot===!0&&rt.endShadows(),(K&&y.hasRenderPass())===!1){let Ct=E.opaque,St=E.transmissive;if(x.setupLights(),H.isArrayCamera){let At=H.cameras;if(St.length>0)for(let Nt=0,zt=At.length;Nt<zt;Nt++){let qt=At[Nt];$i(Ct,St,P,qt)}ye&&Rt.render(P);for(let Nt=0,zt=At.length;Nt<zt;Nt++){let qt=At[Nt];on(E,P,qt,qt.viewport)}}else St.length>0&&$i(Ct,St,P,H),ye&&Rt.render(P),on(E,P,H)}k!==null&&U===0&&(Bt.updateMultisampleRenderTarget(k),Bt.updateRenderTargetMipmap(k)),K&&y.end(M),P.isScene===!0&&P.onAfterRender(M,P,H),bt.resetDefaultState(),V=-1,q=null,g.pop(),g.length>0?(x=g[g.length-1],Bt.setTextureUnits(x.state.textureUnits),Ot===!0&&rt.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,h.pop(),h.length>0?E=h[h.length-1]:E=null,R!==null&&R.renderEnd()};function an(P,H,Q,K){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){let Ct=H.isArrayCamera?ft:dt;if(!P.frustumCulled||P.intersectsFrustum(Ct)){K&&oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ft);let St=ht.update(P),At=P.material;At.visible&&E.push(P,St,At,Q,oe.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Ct=H.isArrayCamera?ft:dt;if(!P.frustumCulled||P.intersectsFrustum(Ct)){let St=ht.update(P),At=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),oe.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),oe.copy(St.boundingSphere.center)),oe.applyMatrix4(P.matrixWorld).applyMatrix4(Ft)),Array.isArray(At)){let Nt=St.groups;for(let zt=0,qt=Nt.length;zt<qt;zt++){let Pt=Nt[zt],$t=At[Pt.materialIndex];$t&&$t.visible&&E.push(P,St,$t,Q,oe.z,Pt,H)}}else At.visible&&E.push(P,St,At,Q,oe.z,null,H)}}}let Mt=P.children;for(let Ct=0,St=Mt.length;Ct<St;Ct++)an(Mt[Ct],H,Q,K)}function on(P,H,Q,K){let{opaque:j,transmissive:Mt,transparent:Ct}=P;x.setupLightsView(Q),Ot===!0&&rt.setGlobalState(M.clippingPlanes,Q),K&&xt.viewport(nt.copy(K)),j.length>0&&ci(j,H,Q),Mt.length>0&&ci(Mt,H,Q),Ct.length>0&&ci(Ct,H,Q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function $i(P,H,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[K.id]===void 0){let Pt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[K.id]=new hn(1,1,{generateMipmaps:!0,type:Pt?Cn:dn,minFilter:ii,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let Mt=x.state.transmissionRenderTarget[K.id],Ct=K.viewport||nt;Mt.setSize(Ct.z*M.transmissionResolutionScale,Ct.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),At=M.getActiveCubeFace(),Nt=M.getActiveMipmapLevel();M.setRenderTarget(Mt),M.getClearColor(G),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),ye&&Rt.render(Q);let zt=M.toneMapping;M.toneMapping=Vn;let qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),x.setupLightsView(K),Ot===!0&&rt.setGlobalState(M.clippingPlanes,K),ci(P,Q,K),Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let $t=0,Me=H.length;$t<Me;$t++){let he=H[$t],{object:pe,geometry:Xe,material:Lt,group:Je}=he;if(Lt.side===ze&&pe.layers.test(K.layers)){let ce=Lt.side;Lt.side=Le,Lt.needsUpdate=!0,gn(pe,Q,K,Xe,Lt,Je),Lt.side=ce,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt))}M.setRenderTarget(St,At,Nt),M.setClearColor(G,B),qt!==void 0&&(K.viewport=qt),M.toneMapping=zt}function ci(P,H,Q){let K=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Mt=P.length;j<Mt;j++){let Ct=P[j],{object:St,geometry:At,group:Nt}=Ct,zt=Ct.material;zt.allowOverride===!0&&K!==null&&(zt=K),St.layers.test(Q.layers)&&gn(St,H,Q,At,zt,Nt)}}function gn(P,H,Q,K,j,Mt){R!==null&&j.isNodeMaterial&&R.setObject(P,j),P.onBeforeRender(M,H,Q,K,j,Mt),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(M,H,Q,K,P,Mt),j.transparent===!0&&j.side===ze&&j.forceSinglePass===!1?(j.side=Le,j.needsUpdate=!0,M.renderBufferDirect(Q,H,K,j,P,Mt),j.side=Mi,j.needsUpdate=!0,M.renderBufferDirect(Q,H,K,j,P,Mt),j.side=ze):M.renderBufferDirect(Q,H,K,j,P,Mt),P.onAfterRender(M,H,Q,K,j,Mt)}function Ii(P){let H=0;for(let Q of P)Q.texture!==null&&H++;return H}function Pi(P,H,Q){H.isScene!==!0&&(H=Ee);let K=Ut.get(P),j=x.state.lights,Mt=x.state.shadowsArray,Ct=j.state.version,St=at.getParameters(P,j.state,Mt,H,Q,x.state.lightProbeGridArray),At=at.getProgramCacheKey(St),Nt=K.programs;K.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let zt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;K.envMap=D.get(P.envMap||K.environment,zt),K.envMapRotation=K.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Nt===void 0&&(P.addEventListener("dispose",It),Nt=new Map,K.programs=Nt,K.programVariants=new Map);let qt=Nt.get(At);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===Ct)return Ki(P,St),qt}else St.uniforms=at.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,Q,St),P.onBeforeCompile(St,M),qt=at.acquireProgram(St,At),Nt.set(At,qt),K.uniforms=St.uniforms;let Pt=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),Ki(P,St),K.needsLights=Rr(P),K.lightsStateVersion=Ct,K.needsLights&&(Pt.ambientLightColor.value=j.state.ambient,Pt.sunLights.value=j.state.sun,Pt.sunLightShadows.value=j.state.sunShadow,Pt.directionalLights.value=j.state.directional,Pt.directionalLightShadows.value=j.state.directionalShadow,Pt.spotLights.value=j.state.spot,Pt.spotLightShadows.value=j.state.spotShadow,Pt.rectAreaLights.value=j.state.rectArea,Pt.ltc_1.value=j.state.rectAreaLTC1,Pt.ltc_2.value=j.state.rectAreaLTC2,Pt.pointLights.value=j.state.point,Pt.pointLightShadows.value=j.state.pointShadow,Pt.hemisphereLights.value=j.state.hemi,Pt.sunShadowMatrix.value=j.state.sunShadowMatrix,Pt.sunShadowCascade.value=j.state.sunShadowCascade,Pt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pt.spotLightMatrix.value=j.state.spotLightMatrix,Pt.spotLightMap.value=j.state.spotLightMap,Pt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Ii(x.state.lightProbeGridArray),K.currentProgram=qt,K.uniformsList=null,qt}function Ds(P,H,Q,K,j){let Mt=Ut.get(P),Ct=Mt.currentProgram.id+","+K+","+j,St=Mt.programVariants.get(Ct);return St===void 0?(St=Pi(P,H,Q),Mt.programVariants.set(Ct,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=K,Mt.toneMapping=j),St}function Yn(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=ws.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Ki(P,H){let Q=Ut.get(P);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Ns(P,H,Q,K,j){H.isScene!==!0&&(H=Ee),Bt.resetTextureUnits();let Mt=H.fog,Ct=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,St=k===null?M.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:te.workingColorSpace,At=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Nt=D.get(K.envMap||Ct,At),zt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,qt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Pt=!!Q.morphAttributes.position,$t=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color,he=Vn;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(he=M.toneMapping);let pe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Xe=pe!==void 0?pe.length:0,Lt=Ut.get(K),Je=x.state.lights;if(Ot===!0&&(Xt===!0||P!==q)){let xe=P===q&&K.id===V;rt.setState(K,P,xe)}let ce=!1,Li=!1;K.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Je.state.version||j.isBatchedMesh&&Lt.batching===!1||!j.isBatchedMesh&&Lt.batching===!0||j.isBatchedMesh&&Lt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Lt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Lt.instancing===!1||!j.isInstancedMesh&&Lt.instancing===!0||j.isSkinnedMesh&&Lt.skinning===!1||!j.isSkinnedMesh&&Lt.skinning===!0||j.isInstancedMesh&&Lt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Lt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Lt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Lt.instancingMorph===!1&&j.morphTexture!==null||Lt.envMap!==Nt||K.fog===!0&&Lt.fog!==Mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==qt||Lt.morphTargets!==Pt||Lt.morphNormals!==$t||Lt.morphColors!==Me||Lt.morphTargetsCount!==Xe||Lt.numLightProbeGrids!==Ii(x.state.lightProbeGridArray)?ce=!0:(Lt.outputColorSpace!==St||Lt.toneMapping!==he)&&(Li=!0):(ce=!0,Lt.__version=K.version);let qe=Lt.currentProgram;(ce===!0||Li===!0)&&(qe=Li===!0?Ds(K,H,j,St,he):Pi(K,H,j),R&&K.isNodeMaterial&&R.onUpdateProgram(K,qe,Lt));let Cr=!1,hi=!1,Di=!1,re=qe.getUniforms(),Ge=Lt.uniforms;if(xt.useProgram(qe.program)&&(Cr=!0,hi=!0,Di=!0),K.id!==V&&(V=K.id,hi=!0),Cr||q!==P){xt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),re.setValue(X,"projectionMatrix",P.projectionMatrix),re.setValue(X,"viewMatrix",P.matrixWorldInverse);let Fe=re.map.cameraPosition;Fe!==void 0&&Fe.setValue(X,ve.setFromMatrixPosition(P.matrixWorld)),Kt.logarithmicDepthBuffer&&re.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&re.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),q!==P&&(q=P,hi=!0,Di=!0)}if(Lt.needsLights&&(Je.state.sunShadowMap.length>0&&re.setValue(X,"sunShadowMap",Je.state.sunShadowMap,Bt),Je.state.directionalShadowMap.length>0&&re.setValue(X,"directionalShadowMap",Je.state.directionalShadowMap,Bt),Je.state.spotShadowMap.length>0&&re.setValue(X,"spotShadowMap",Je.state.spotShadowMap,Bt),Je.state.pointShadowMap.length>0&&re.setValue(X,"pointShadowMap",Je.state.pointShadowMap,Bt)),j.isSkinnedMesh){re.setOptional(X,j,"bindMatrix"),re.setOptional(X,j,"bindMatrixInverse");let xe=j.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),re.setValue(X,"boneTexture",xe.boneTexture,Bt))}j.isBatchedMesh&&(re.setOptional(X,j,"batchingTexture"),re.setValue(X,"batchingTexture",j._matricesTexture,Bt),re.setOptional(X,j,"batchingIdTexture"),re.setValue(X,"batchingIdTexture",j._indirectTexture,Bt),re.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&re.setValue(X,"batchingColorTexture",j._colorsTexture,Bt));let Sn=Q.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&z.update(j,Q,qe),(hi||Lt.receiveShadow!==j.receiveShadow)&&(Lt.receiveShadow=j.receiveShadow,re.setValue(X,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(Ge.envMapIntensity.value=H.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Ax()),hi){if(re.setValue(X,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&Ji(Ge,Di),Mt&&K.fog===!0&&_t.refreshFogUniforms(Ge,Mt),_t.refreshMaterialUniforms(Ge,K,tt,Y,x.state.transmissionRenderTarget[P.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let xe=b,Fe=0;for(let Nn of x.state.lightProbeGridArray)Nn.texture!==null&&(xe.textures[Fe]=Nn.texture,xe.min[Fe]=Nn.boundingBox.min,xe.max[Fe]=Nn.boundingBox.max,xe.resolution[Fe]=Nn.resolution,xe.intensity[Fe]=Nn.intensity,Fe++);for(let Nn in xe)xe[Nn].length=Fe;Ge.probesSH.value=xe.textures,Ge.probesMin.value=xe.min,Ge.probesMax.value=xe.max,Ge.probesResolution.value=xe.resolution,Ge.probesIntensity.value=xe.intensity}ws.upload(X,Yn(Lt),Ge,Bt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ws.upload(X,Yn(Lt),Ge,Bt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&re.setValue(X,"center",j.center),re.setValue(X,"modelViewMatrix",j.modelViewMatrix),re.setValue(X,"normalMatrix",j.normalMatrix),re.setValue(X,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let xe=K.uniformsGroups;for(let Fe=0,Nn=xe.length;Fe<Nn;Fe++){let oh=xe[Fe];wt.update(oh,qe),wt.bind(oh,qe)}}return qe}function Ji(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Rr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,H,Q){let K=Ut.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ut.get(P.texture).__webglTexture=H,Ut.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let Q=Ut.get(P);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,Q=0){k=P,O=H,U=Q;let K=null,j=!1,Mt=!1;if(P){let St=Ut.get(P);if(St.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(X.FRAMEBUFFER,St.__webglFramebuffer),nt.copy(P.viewport),W.copy(P.scissor),N=P.scissorTest,xt.viewport(nt),xt.scissor(W),xt.setScissorTest(N),V=-1;return}else if(St.__webglFramebuffer===void 0)Bt.setupRenderTarget(P);else if(St.__hasExternalTextures)Bt.rebindTextures(P,Ut.get(P.texture).__webglTexture,Ut.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let zt=P.depthTexture;if(St.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(P.width!==zt.image.width||P.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(P)}}let At=P.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Mt=!0);let Nt=Ut.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Nt[H])?K=Nt[H][Q]:K=Nt[H],j=!0):P.samples>0&&Bt.useMultisampledRTT(P)===!1?K=Ut.get(P).__webglMultisampledFramebuffer:Array.isArray(Nt)?K=Nt[Q]:K=Nt,nt.copy(P.viewport),W.copy(P.scissor),N=P.scissorTest}else nt.copy(lt).multiplyScalar(tt).round(),W.copy(pt).multiplyScalar(tt).round(),N=yt;if(Q!==0&&(K=C),xt.bindFramebuffer(X.FRAMEBUFFER,K)&&xt.drawBuffers(P,K),xt.viewport(nt),xt.scissor(W),xt.setScissorTest(N),j){let St=Ut.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,Q)}else if(Mt){let St=H;for(let At=0;At<P.textures.length;At++){let Nt=Ut.get(P.textures[At]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+At,Nt.__webglTexture,Q,St)}}else if(P!==null&&Q!==0){let St=Ut.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,Q)}V=-1};function Re(P){let H=Ut.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Kt.textureFormatReadable(P.format),H.__typeReadable=Kt.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,Q,K,j,Mt,Ct,St=0){if(!(P&&P.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct]),Array.isArray(At)&&(At=At[0]),At){let Nt=xt.getBoundFramebuffer(X.READ_FRAMEBUFFER);xt.bindFramebuffer(X.READ_FRAMEBUFFER,At);try{let zt=P.textures[St],qt=zt.format,Pt=zt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let $t=Re(zt);if($t.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-K&&Q>=0&&Q<=P.height-j&&X.readPixels(H,Q,K,j,mt.convert(qt),mt.convert(Pt),Mt)}finally{xt.bindFramebuffer(X.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,H,Q,K,j,Mt,Ct,St=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=P.width-K&&Q>=0&&Q<=P.height-j){let Nt=xt.getBoundFramebuffer(X.READ_FRAMEBUFFER);xt.bindFramebuffer(X.READ_FRAMEBUFFER,At);let zt=P.textures[St],qt=zt.format,Pt=zt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let $t=Re(zt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Me),X.bufferData(X.PIXEL_PACK_BUFFER,Mt.byteLength,X.STREAM_READ),X.readPixels(H,Q,K,j,mt.convert(qt),mt.convert(Pt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(X.READ_FRAMEBUFFER,Nt);let he=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await pu(X,he,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Me),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Mt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Me),X.deleteSync(he),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,Q=0){let K=Math.pow(2,-Q),j=Math.floor(P.image.width*K),Mt=Math.floor(P.image.height*K),Ct=H!==null?H.x:0,St=H!==null?H.y:0;Bt.setTexture2D(P,0),xt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,Q,0,0,Ct,St,j,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(P,H,Q=null,K=null,j=0,Mt=0){let Ct,St,At,Nt,zt,qt,Pt,$t,Me,he=P.isCompressedTexture?P.mipmaps[Mt]:P.image;if(Q!==null)Ct=Q.max.x-Q.min.x,St=Q.max.y-Q.min.y,At=Q.isBox3?Q.max.z-Q.min.z:1,Nt=Q.min.x,zt=Q.min.y,qt=Q.isBox3?Q.min.z:0;else{let re=Math.pow(2,-j);Ct=Math.floor(P.width*re),St=Math.floor(P.height*re),P.isDataArrayTexture?At=he.depth:P.isData3DTexture?At=Math.floor(he.depth*re):At=1,Nt=0,zt=0,qt=0}K!==null?(Pt=K.x,$t=K.y,Me=K.z):(Pt=0,$t=0,Me=0);let pe=mt.convert(H.format),Xe=mt.convert(H.type),Lt;H.isData3DTexture?(Bt.setTexture3D(H,0),Lt=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Bt.setTexture2DArray(H,0),Lt=X.TEXTURE_2D_ARRAY):(Bt.setTexture2D(H,0),Lt=X.TEXTURE_2D),xt.activeTexture(X.TEXTURE0),xt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let Je=xt.getParameter(X.UNPACK_ROW_LENGTH),ce=xt.getParameter(X.UNPACK_IMAGE_HEIGHT),Li=xt.getParameter(X.UNPACK_SKIP_PIXELS),qe=xt.getParameter(X.UNPACK_SKIP_ROWS),Cr=xt.getParameter(X.UNPACK_SKIP_IMAGES);xt.pixelStorei(X.UNPACK_ROW_LENGTH,he.width),xt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,he.height),xt.pixelStorei(X.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(X.UNPACK_SKIP_ROWS,zt),xt.pixelStorei(X.UNPACK_SKIP_IMAGES,qt);let hi=P.isDataArrayTexture||P.isData3DTexture,Di=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let re=Ut.get(P),Ge=Ut.get(H),Sn=Ut.get(re.__renderTarget),xe=Ut.get(Ge.__renderTarget);xt.bindFramebuffer(X.READ_FRAMEBUFFER,Sn.__webglFramebuffer),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Fe=0;Fe<At;Fe++)hi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(P).__webglTexture,j,qt+Fe),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(H).__webglTexture,Mt,Me+Fe)),X.blitFramebuffer(Nt,zt,Nt+Ct,zt+St,Pt,$t,Pt+Ct,$t+St,X.DEPTH_BUFFER_BIT,X.NEAREST);xt.bindFramebuffer(X.READ_FRAMEBUFFER,null),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||Ut.has(P)){let re=Ut.get(P),Ge=Ut.get(H);xt.bindFramebuffer(X.READ_FRAMEBUFFER,L),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Sn=0;Sn<At;Sn++)hi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,re.__webglTexture,j,qt+Sn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,re.__webglTexture,j),Di?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.__webglTexture,Mt,Me+Sn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ge.__webglTexture,Mt),j!==0?X.blitFramebuffer(Nt,zt,Nt+Ct,zt+St,Pt,$t,Pt+Ct,$t+St,X.COLOR_BUFFER_BIT,X.NEAREST):Di?X.copyTexSubImage3D(Lt,Mt,Pt,$t,Me+Sn,Nt,zt,Ct,St):X.copyTexSubImage2D(Lt,Mt,Pt,$t,Nt,zt,Ct,St);xt.bindFramebuffer(X.READ_FRAMEBUFFER,null),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Di?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Lt,Mt,Pt,$t,Me,Ct,St,At,pe,Xe,he.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(Lt,Mt,Pt,$t,Me,he.width,he.height,At,pe,he.data):X.texSubImage3D(Lt,Mt,Pt,$t,Me,Ct,St,At,pe,Xe,he):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Mt,Pt,$t,Ct,St,pe,Xe,he.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Mt,Pt,$t,he.width,he.height,pe,he.data):X.texSubImage2D(X.TEXTURE_2D,Mt,Pt,$t,Ct,St,pe,Xe,he);xt.pixelStorei(X.UNPACK_ROW_LENGTH,Je),xt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ce),xt.pixelStorei(X.UNPACK_SKIP_PIXELS,Li),xt.pixelStorei(X.UNPACK_SKIP_ROWS,qe),xt.pixelStorei(X.UNPACK_SKIP_IMAGES,Cr),Mt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(Lt),xt.unbindTexture()},this.initRenderTarget=function(P){Ut.get(P).__webglFramebuffer===void 0&&Bt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Bt.setTextureCube(P,0):P.isData3DTexture?Bt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Bt.setTexture2DArray(P,0):Bt.setTexture2D(P,0),xt.unbindTexture()},this.resetState=function(){O=0,U=0,k=null,xt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Vo={uT:{value:0},uRes:{value:new Qt(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new Jt},uTop:{value:new Jt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02}},Ln=Vo,Es=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},ju="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",Qu=()=>new Be({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Vo),side:ze,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${ju}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=uPx*iG.y*clamp(9./z,.62,1.7);vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),Ex=()=>new Be({uniforms:Object.assign({uSway:{value:0}},Vo),side:ze,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,extensions:{derivatives:!0},vertexShader:`attribute float g;uniform float uSway;varying vec3 vP;varying float vZ;${ju}void main(){vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;vec4 v=viewMatrix*p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:"uniform vec3 uBg,uTop;uniform float uFog,uDay;varying vec3 vP;varying float vZ;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float l=dot(n,normalize(vec3(.35,.8,.45)));vec3 c=uDay>.5?mix(uBg*vec3(.90,.93,.97),vec3(1.),smoothstep(-.2,1.,l)*.75):uBg*(.62+.55*max(0.,l));gl_FragColor=vec4(mix(uBg,c,exp(-uFog*vZ*.8)),1.);}"}),yn=class{constructor(){this.p=[],this.pg=[],this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,r||this.w),this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){this.p.push(...t,...e,...n);let r=s??this.grp;return this.pg.push(r,r,r),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(o,l,f)=>[t+o*r+f*a,e+l,n-o*a+f*r]}box(t,e,n,s,r,a,o,l,f){f=f||{};let d=this.put(t,e,n,o),p=s/2,c=a/2,u=f.slope||0,m=[d(-p,0,-c),d(p,0,-c),d(p,0,c),d(-p,0,c),d(-p,r,-c),d(p,r,-c),d(p,r+u,c),d(-p,r+u,c)];for(let S of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...S.map(v=>m[v]),f.g);if(l)for(let[S,v]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!f.flat||S>3||v>3)&&this.line(m[S],m[v],l,f.g,f.w);return d}tube(t,e,n,s,r,a,o,l,f){f=f||{};let d=(p,c,u)=>{let m=(u/o+(f.turn||0))*Math.PI*2;return[t+Math.sin(m)*p,e+c,n+Math.cos(m)*p]};for(let p=0;p<o;p++){let c=d(s,0,p),u=d(s,0,p+1),m=d(r,a,p+1),S=d(r,a,p);f.open||this.quad(c,u,m,S,f.g),l&&(s&&this.line(c,u,l,f.g,f.w),r&&this.line(S,m,l,f.g,f.w),f.skip&&p%f.skip||this.line(c,S,l,f.g,f.w))}return this}ring(t,e,n,s,r,a){let o=Array.from({length:n},(l,f)=>{let d=f/n*Math.PI*2;return t(Math.cos(d)*e,Math.sin(d)*e)});return this.poly(o,s,!0,r,a)}land(t,e,n,s){let r=(a,o)=>[t.x0+a*t.step,t.h[o*t.nx+a],t.z0+o*t.step];for(let a=0;a<t.nz-1;a++)for(let o=0;o<t.nx-1;o++)this.tri(r(o,a),r(o,a+1),r(o+1,a),s).tri(r(o+1,a),r(o,a+1),r(o+1,a+1),s);for(let a=0;a<t.nz;a++)for(let o=0;o<t.nx;o++){if(o<t.nx-1&&a%e===0){let l=n(t.x0+(o+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+o]);l&&this.line(r(o,a),r(o+1,a),l,s)}if(a<t.nz-1&&o%e===0){let l=n(t.x0+o*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+o]);l&&this.line(r(o,a),r(o,a+1),l,s)}}return this}mesh(t){t=t||{};let e=new He;if(this.p.length){let r=new We;r.setAttribute("position",new we(this.p,3)),r.setAttribute("g",new we(this.pg,1));let a=new Ce(r,Ex());a.material.uniforms.uSway.value=t.sway||0,a.frustumCulled=!!t.cull,a.matrixAutoUpdate=!t.still,e.add(a)}let n=new vs;n.setAttribute("position",new we([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("iA",new ti(new Float32Array(this.a),3)),n.setAttribute("iB",new ti(new Float32Array(this.b),3)),n.setAttribute("iC",new ti(new Float32Array(this.c),3)),n.setAttribute("iG",new ti(new Float32Array(this.g),2)),n.instanceCount=this.a.length/3;let s=new Ce(n,Qu());return s.material.uniforms.uSway.value=t.sway||0,s.frustumCulled=!1,s.renderOrder=1,e.add(s),e.lines=s,e.count=n.instanceCount,e}},ko=class{constructor(t){this.max=t;let e=this.geo=new vs;e.setAttribute("position",new we([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new ti(new Float32Array(t*s),s);r.setUsage(lc),e.setAttribute(n,r)}this.mesh=new Ce(e,Qu()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function td(){let i=new Ce(new ir(1,24,16),new Be({uniforms:Vo,side:Le,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var Rs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Cs=Math.PI*2,Go=(i,t,e)=>i+(t-i)*e,Xn=(i,t,e)=>i.map((n,s)=>Go(n,t[s],e)),Rx=[1,1,1];function ed(i){let t=new Oo({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Ys,n=new Qe(55,1,.08,900),s=new ko(6e3),r=td(),a=new de;t.autoClear=!0,e.matrixWorldAutoUpdate=!0;let o=null,l=null,f=1.5,d=new Map,p=(x,h)=>{let g=new yn,y=x.col||h.lamp;if(x.r){for(let A of[(R,C)=>[R,C,0],(R,C)=>[0,R,C],(R,C)=>[R,0,C]])g.ring(A,x.r,14,y,0,1.1);g.tube(0,-x.r*.7,0,x.r*.66,x.r*.93,x.r*.7,8).tube(0,0,0,x.r*.93,x.r*.66,x.r*.7,8)}else if(x.cone)g.tube(0,-x.hy,0,x.hx,.03,x.hy*2,8,y,{w:1.1}).tube(0,-x.hy*.1,0,x.hx*.56,x.hx*.42,.1,8,y);else{let A=x.hx,R=x.hy,C=x.hz;g.box(0,-R,0,A*2,R*2,C*2,0,y,{w:1.1}),g.line([-A,-R,C],[A,R,C],y).line([-A,-R,-C],[A,R,-C],y)}let M=g.mesh();return M.matrixAutoUpdate=!1,M};function c(x){if(o){e.remove(o.root);for(let L of[...o.mills,...o.props])L.traverse(F=>{F.geometry&&(F.geometry.dispose(),F.material.dispose())})}let h=x.w,g=h.pal,y=new He,A=d.get(x.k);A||(A=new He,A.add(h.frame.mesh({still:!0})),h.weed&&A.add(h.weed.mesh({sway:h.weedBase||0})),d.set(x.k,A)),y.add(A);let R=(h.mills||[]).map(L=>{let F=L.frame.mesh();return F.position.set(L.x,L.y,L.z),F.rotation.y=L.yaw||0,F.rotation.order="YXZ",y.add(F),F}),C=h.props.map(L=>{let F=p(L,g);return y.add(F),F});Ln.uBg.value.setRGB(...g.bg),Ln.uTop.value.setRGB(...g.top),Ln.uFog.value=g.fog,Ln.uDay.value=g.day,Ln.uLit.value=[1,0,0,0,0,1,1,1],l&&u(g),e.add(y),o={G:x,root:y,mills:R,props:C}}let u=x=>{l.look.uInk.value.setRGB(...x.hero),l.look.uBg.value.setRGB(...x.bg),l.look.uTint.value=x.day?.25:1,l.bikeMat.color.setRGB(...x.lamp,je)};function m(x){l&&e.remove(l.root),l=x,e.add(x.root),o&&u(o.G.w.pal)}let S=(x,h,g,y,M,A,R,C,L,F)=>{let O=[],U=Math.cos(y),k=Math.sin(y);for(let V=0;V<A;V++){let q=V/A*Cs+(F||0),nt=Math.cos(q)*M,W=Math.sin(q)*M;O.push(L?[x+nt,h,g+W]:[x+nt*U,h+W,g-nt*k])}return s.poly(O,R,!0,C),O};function v(x,h,g,y,M){let A=x.col||M.lamp,R=x.y+(x.float?0:1.25)+Math.sin(y*1.8+x.x)*.08,C=h?.46:.34,L=[];for(let k=0;k<6;k++){let V=k/6*Cs+y*.9;L.push([x.x+Math.cos(V)*C,R,x.z+Math.sin(V)*C])}let F=[x.x,R+C*1.6,x.z],O=[x.x,R-C*1.6,x.z],U=h?M.lamp:A;s.poly(L,U,!0,1.4);for(let k of L)s.line(k,F,U,1.4),s.line(k,O,U,1.4);if(h)for(let k=0;k<3;k++){let V=.9+k*.7+(1-g)*3;S(x.x,R-.9+k*.08,x.z,0,V,26,Xn(M.lamp,M.bg,k*.28),1.2,!0,y*(.2+k*.1))}else{let k=x.float?14:34;for(let V=0;V<4;V++){let q=V/4*Cs+.4;s.line([x.x+Math.cos(q)*.14,R+1,x.z+Math.sin(q)*.14],[x.x+Math.cos(q)*.14,R+k,x.z+Math.sin(q)*.14],Xn(A,M.bg,.35),1)}}}function _(x,h,g,y){let M=Xn(y.ink,y.lamp,h),A=x.y+(x.up?0:x.r*.86);for(let R=0;R<2+Math.round(h*2);R++){let C=S(x.x,A,x.z,x.yaw||0,x.r-R*.3,32,R?Xn(M,y.bg,R*.2):M,R?1:2,x.up,g*(R%2?-.5:.35)*h);if(R===1)for(let L=0;L<32;L+=4){let F=C[L];s.line(F,[Go(F[0],x.x,.12),Go(F[1],A,.12),Go(F[2],x.z,.12)],M,1)}}if(h>.05)for(let R=0;R<6;R++){let C=R/6*Cs;s.line([x.x+Math.cos(C)*.2,A+x.r+1,x.z+Math.sin(C)*.2],[x.x+Math.cos(C)*.2,A+x.r+1+30*h,x.z+Math.sin(C)*.2],Xn(y.lamp,y.bg,.3),1)}}function w(x,h,g){for(let y of x.fish||[]){let M=y.a+h*y.v;for(let A=0;A<y.n;A++){let R=M-A*.055+Math.sin(A*5.3)*.05,C=y.r+Math.sin(A*2.7)*1.8,L=Math.cos(R)*C,F=Math.sin(R)*C,O=y.y+Math.sin(A*1.9+h*.6)*1.1,U=Math.sign(y.v),k=-Math.sin(R)*U,V=Math.cos(R)*U,q=Math.sin(h*7+A)*.07,nt=[L+k*.24,O,F+V*.24],W=[L-k*.2,O,F-V*.2],N=g.fish;s.line(nt,[L,O+.1,F],N,1),s.line([L,O+.1,F],W,N,1),s.line(W,[L,O-.1,F],N,1),s.line([L,O-.1,F],nt,N,1);let G=[L-k*.38-V*q,O,F-V*.38+k*q];s.line(W,[G[0],O+.12,G[2]],N,1),s.line(W,[G[0],O-.12,G[2]],N,1)}}for(let y of x.jelly||[]){let M=1+.16*Math.sin(h*1.6+y.p),A=y.y+Math.sin(h*.5+y.p)*.9,R=y.r*M,C=y.r*.8/M,L=g.jelly;S(y.x,A,y.z,0,R,12,L,1.2,!0),S(y.x,A+C*.6,y.z,0,R*.78,12,Xn(L,g.bg,.3),1,!0);for(let F=0;F<6;F++){let O=F/6*Cs,U=Math.cos(O),k=Math.sin(O),V=[y.x+U*R,A,y.z+k*R],q=[y.x+U*R*.78,A+C*.6,y.z+k*R*.78];s.line(V,q,L,1),s.line(q,[y.x,A+C,y.z],L,1);let nt=[y.x+U*R*.7,A,y.z+k*R*.7];for(let W=1;W<5;W++){let N=[y.x+U*R*(.7-W*.07)+Math.sin(h*1.4+W+F)*.1*W,A-W*y.r*.55,y.z+k*R*(.7-W*.07)+Math.cos(h*1.2+W*.8+F)*.1*W];s.line(nt,N,Xn(L,g.bg,W*.16),.8),nt=N}}}if(x.whale){let y=x.whale,M=h*.035,A=[];for(let U=0;U<=12;U++){let k=U/12,V=M-k*.42,q=Math.sin(Math.min(1,k*1.25)*Math.PI)**.62*2.7+(k>.8?.28:.05),nt=y.y+Math.sin(h*.7-k*2.6)*k*1.6+Math.sin(h*.11)*3,W=[Math.cos(V)*y.r,nt,Math.sin(V)*y.r];A.push(Array.from({length:10},(N,G)=>{let B=G/10*Cs;return[W[0]+Math.cos(V)*Math.cos(B)*q,W[1]+Math.sin(B)*q*.86,W[2]+Math.sin(V)*Math.cos(B)*q]}))}let R=g.whale;A.forEach((U,k)=>{if(s.poly(U,Xn(R,g.bg,.25),!0,1),k)for(let V=0;V<10;V++)s.line(A[k-1][V],U[V],R,1.1)});let C=M-.42,L=y.y+Math.sin(h*.7-2.6)*1.6+Math.sin(h*.11)*3,F=(U,k,V)=>[Math.cos(C-U)*(y.r+k),L+V,Math.sin(C-U)*(y.r+k)],O=Math.sin(h*.7-3.2)*.9;for(let U of[1,-1])s.poly([F(0,0,0),F(.05,3.2*U,O),F(.09,3*U,O),F(.055,0,O*.6)],R,!1,1.3);for(let U of[1,-1]){let k=M-.13,V=(q,nt,W)=>[Math.cos(k-q)*(y.r+nt),y.y+Math.sin(h*.11)*3+W,Math.sin(k-q)*(y.r+nt)];s.poly([V(0,2.3*U,-1),V(.06,5.6*U,-2.4+Math.sin(h*.7)*.8),V(.1,5*U,-2.4+Math.sin(h*.7)*.8),V(.05,2.3*U,-1.2)],R,!0,1.2)}}}let T=[0,0,0,0,0];function b(x,h,g,y){let M=x.w,A=M.pal,R=1-Math.exp(-y/.6);Ln.uT.value=g,M.lights.forEach((L,F)=>{T[F+1]+=((h.lit.includes(F)?1:0)-T[F+1])*R,Ln.uLit.value[F+1]=T[F+1]});let C=h.lit.length>=M.lights.length?1:0;T[4]+=(C-T[4])*R,Ln.uLit.value[4]=T[4],o.mills.forEach((L,F)=>{L.rotation.z=g*(.7+F*.09)}),o.props.forEach((L,F)=>{let O=M.props[F];if(L.visible=Math.abs(O.c[0]-n.position.x)+Math.abs(O.c[2]-n.position.z)<150,!!L.visible){if(O.r)L.matrix.compose(new Z(...O.c),new nn(...O.rot),new Z(1,1,1));else{let[U,k,V,q]=M.P.basis(O);L.matrix.set(U[0],k[0],V[0],q[0],U[1],k[1],V[1],q[1],U[2],k[2],V[2],q[2],0,0,0,1)}L.matrixWorldNeedsUpdate=!0}}),s.begin(),M.lights.forEach((L,F)=>v(L,h.lit.includes(F),T[F+1],g,A)),_(M.gate,T[4],g,A);for(let L of M.rings||[]){let F=L.hit!=null?Math.max(0,1-(x.t-L.hit)/.8):0;S(L.x,L.y,L.z,L.yaw,L.r+F*.7,28,Xn(A.lamp,A.day?A.ink:Rx,F),1.6+F*2),S(L.x,L.y,L.z,L.yaw,L.r*.86,28,Xn(A.lamp,A.bg,.45),1,!1,g)}w(M,g,A),s.end(),t.render(e,n)}let E=(x,h,g)=>{f=Math.min(g,window.devicePixelRatio||1),t.setPixelRatio(f),t.setSize(x,h,!1),n.aspect=x/h,Ln.uRes.value.set(x/2,h/2),Ln.uPx.value=.62};return e.add(r,s.mesh),{gl:t,cam:n,world:c,setHero:m,draw:b,size:E,reset:()=>T.fill(0)}}var Lc=(i,t,e)=>Math.max(t,Math.min(e,i)),Dc=i=>Math.atan2(Math.sin(i),Math.cos(i)),yr=(i,t)=>1-Math.exp(-i/t),Nc=(i,t,e)=>i+(t-i)*e,Cx={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Ho=.17;function nd(){let i={yaw:0,pitch:Ho,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=Ho,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Dc(i.yaw+t),i.pitch=Lc(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-Ho,a=Math.cos(r),o=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],l=Math.hypot(...o);return l>1&&(o=o.map(f=>f/l)),{x:o[0],y:o[1],z:o[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Dc(i.yaw+Lc(Dc(t.yaw-i.yaw),-1.4,1.4)*yr(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(Ho-i.pitch)*yr(n,1.6))),i.y=t.air||t.mode==="swim"?Nc(i.y,t.y,yr(n,.08)):Nc(i.y,t.y,yr(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,o=t.aspect<1,l=Cx[a.mode],f=Lc((a.v-6)/10,0,1),d=i.yaw,p=i.pitch,c=(o?l[1]:l[0])+f*1.2;s&&(d=a.yaw+2.5+Math.sin(r*.13)*.35,p=.06,c=o?5.6:5);let u=[a.x,i.y+l[2],a.z],m=Math.cos(p),S=[u[0]-Math.sin(d)*m*c,u[1]+.3+Math.sin(p)*c,u[2]-Math.cos(d)*m*c],v=e.w.P.clear(u,S);i.k=Math.min(v,i.k+(v-i.k)*yr(n,.35));let _=u.map((T,b)=>Nc(T,S[b],i.k));_[1]=Math.max(_[1],e.w.P.at(_[0],_[2])+.3),e.w.water!=null&&(_[1]=Math.max(_[1],e.w.water+.35)),t.position.set(..._);let w=[u[0]+Math.sin(d)*1.6,u[1]+.1,u[2]+Math.cos(d)*1.6];s&&(w=o?[u[0],u[1]-1.35,u[2]]:[u[0]+Math.cos(d)*1.55,u[1]-.1,u[2]-Math.sin(d)*1.55]),t.lookAt(...w),t.fov=(o?62:52)+f*8,t.updateProjectionMatrix()},i}var id={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function sd(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,a=d=>{n.delete(d.pointerId),s===d.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},o=i.canvas,l=i.stick.firstElementChild;o.addEventListener("pointerdown",d=>{if(i.on()){try{o.setPointerCapture(d.pointerId)}catch{}n.set(d.pointerId,[d.clientX,d.clientY]),d.pointerType!=="mouse"&&s===null&&d.clientX<innerWidth/2&&(s=d.pointerId,e.o=[d.clientX,d.clientY],i.stick.style.left=d.clientX+"px",i.stick.style.top=d.clientY+"px",l.style.transform="",i.stick.hidden=!1)}}),o.addEventListener("pointermove",d=>{let p=n.get(d.pointerId);if(p){if(d.pointerId===s){let c=(d.clientX-e.o[0])/52,u=(d.clientY-e.o[1])/52,m=Math.hypot(c,u);m>1&&(c/=m,u/=m),e.x=c,e.y=-u,l.style.transform=`translate(${c*40}px,${u*40}px)`}else{let c=3.4/Math.min(innerWidth,800);i.look(-(d.clientX-p[0])*c,(d.clientY-p[1])*c*.7)}n.set(d.pointerId,[d.clientX,d.clientY])}});for(let d of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(d,a);for(let[d,p]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(d,c=>{r=p,c.preventDefault()});i.button.addEventListener("contextmenu",d=>d.preventDefault()),addEventListener("keydown",d=>{if(!i.on()||d.ctrlKey||d.metaKey||d.altKey)return;let p=id[d.code];!p||p==="act"&&d.target.closest&&d.target.closest("button")||(t[p]=1,d.preventDefault())}),addEventListener("keyup",d=>{let p=id[d.code];p&&(t[p]=0)});let f=()=>{for(let d in t)t[d]=0;r=0;for(let d of[...n.keys()])a({pointerId:d})};return addEventListener("blur",f),document.addEventListener("visibilitychange",f),{calm:f,key:t,st:e,read(){let d=e.x+(t.d?1:0)-(t.a?1:0),p=e.y+(t.w?1:0)-(t.s?1:0),c=Math.hypot(d,p);c>1&&(d/=c,p/=c,c=1),c<.12&&(d=p=0);let u=t.slow?.3:1;return{x:d*u,y:p*u,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var m1=Pr(Uc()),g1=Pr(rd()),x1=Pr(ad()),_1=Pr(od());var Zo=i=>new Z(i[0],i[1],i[2]),fn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),l=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new de().makeBasis(o,l,new Z().crossVectors(o,l))};return new nn().setFromRotationMatrix(s(Zo(e),Zo(n)).multiply(s(Zo(i),Zo(t)).transpose()))};function ld(i){let t=i.humanoid,e=w=>t.getNormalizedBoneNode(w),n=w=>t.getRawBoneNode(w),s=w=>w.getWorldPosition(new Z);i.scene.updateMatrixWorld(!0);let r={};for(let w of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[w]=s(n(w));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),l={},f=(w,T,b)=>{l[w]=T;let E=e(w);E&&E.quaternion.copy(b?l[b].clone().invert().multiply(T):T)},d=[1,0,0],p=[0,1,0],c=[0,0,1],u=w=>w.map(T=>-T),m=(w,T,b)=>w.map((E,x)=>E+(T[x]-E)*b),S=(w,T)=>w.map((b,E)=>b-T[E]),v=(w,T)=>[w[1]*T[2]-w[2]*T[1],w[2]*T[0]-w[0]*T[2],w[0]*T[1]-w[1]*T[0]];function _(w,T){f("hips",fn(p,d,w.up,w.left)),f("spine",fn(p,d,m(w.up,w.cu,.4),m(w.left,w.cl,.35)),"hips"),f("chest",fn(p,d,m(w.up,w.cu,.8),m(w.left,w.cl,.7)),"spine"),f("upperChest",fn(p,d,w.cu,w.cl),"chest");let b=v(w.hu,w.hf);f("neck",fn(p,d,m(w.cu,w.hu,.5),m(w.cl,b,.5)),"upperChest"),f("head",fn(p,d,w.hu,b),"neck");for(let[x,h,g]of[["left","L",1],["right","R",-1]]){let y=S(w["kn"+h],w["hi"+h]),M=S(w["an"+h],w["kn"+h]),A=w.left,R=u(p);f(x+"UpperLeg",fn(R,d,y,A),"hips"),f(x+"LowerLeg",fn(R,d,M,A),x+"UpperLeg"),f(x+"Foot",fn(c,p,w["fw"+h],u(w["so"+h])),x+"LowerLeg"),f(x+"Toes",fn(c,p,w["tw"+h],m(u(w["so"+h]),p,.2)),x+"Foot");let C=S(w["el"+h],w["sh"+h]),L=w["fd"+h],F=[g,0,0],O=[0,-g,0],U=v(C,L);Math.hypot(...U)<.04&&(U=v(C,w.cf));let k=Math.max(0,C[1]/.25+.2)*.45,V=S(w["sh"+h],w.che),q=V[0]*w.cf[0]+V[1]*w.cf[1]+V[2]*w.cf[2],nt=m(m(w.cl.map(J=>J*g),w.cu,k-.06+(T.br||0)*.1),w.cf,q*3.2);f(x+"Shoulder",fn(F,c,nt,w.cf),"upperChest"),f(x+"UpperArm",fn(F,O,C,U),x+"Shoulder"),f(x+"LowerArm",fn(F,O,L,U),x+"UpperArm"),f(x+"Hand",l[x+"LowerArm"].clone(),x+"LowerArm");let W=T.open?.12:1;for(let J of["Index","Middle","Ring","Little"])for(let[Y,tt]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let et=e(x+J+Y);et&&et.rotation.set(0,0,-g*tt*W)}let N=e(x+"ThumbMetacarpal"),G=e(x+"ThumbProximal"),B=e(x+"ThumbDistal");N&&N.rotation.set(0,g*.35*W,-g*.25*W),G&&G.rotation.set(0,g*.55*W,0),B&&B.rotation.set(0,g*.6*W,0)}let E=((w.hiL[1]+w.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+w.pel[0]*a,o.y+E-r.leftUpperLeg.y,o.z+w.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:_}}var cd=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var Ix=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Px=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Lx=(i,t)=>{let e=0;for(let[n,s,r,a,o,l]of Ix){let f=Math.abs(t-n);f>180&&(f=360-f),e+=l*Math.exp(-Math.pow(f/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var hd=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Lx(t,Math.atan2(Math.abs(i)-.077,e-Px(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*cd(.16,.26,t)*(1-cd(.56,.63,t))};var Fc=Math.PI/2,Dn=(i,t,e)=>Math.max(t,Math.min(e,i)),Xi=(i,t,e)=>(e=Dn((e-i)/(t-i),0,1),e*e*(3-2*e)),Ko=(i,t)=>Math.exp(-i*i/(2*t*t)),si=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let l=a-i[0],f=o-i[1],d=Math.hypot(l,f)||1e-9,p=t[0]-i[0],c=t[1]-i[1],u=Math.hypot(p,c),m=Math.acos(Dn((l*p+f*c)/(d*u),-1,1))*57.3;if(m>=n||d>=u*s)return[0,0,0];let S=Math.cos(m/n*Fc)**2,v=S*(d<u?Math.sin(d/u*Fc)**1.5:Math.cos((d-u)/(u*(s-1))*Fc)**1.2)*e*.001;return[-l/d*v,-f/d*v,d<u?r*.001*S*Math.sin(d/u*Math.PI):0]},rn=(i,t,e,n)=>(s,r)=>{let a=Ko(s-i[0],t)*Ko(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},wi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Dx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ai=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],$o=ai.length,ri=Object.fromEntries(ai.map((i,t)=>[i,t])),Oc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Nx=([i,t,e,n,s,r,a,o,l,f])=>{let d=Math.min(12.5,s*1e3),p=m=>1+s*1.6/Math.hypot(s-m[0],r-m[1]),c=[.06,t-.016],u=[.058,r+.002];return{frontM:si([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:si([l-.004,f+.06],[l-.012,f+.002],5,34,1.35),corr:wi(si([.002,o-.02],[a+.01,o],5.2,42,1.55),rn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:wi(si([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),rn([.004,t+.006],.006,.006,[0,0,.8])),palp:wi(rn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),rn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:wi(rn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),rn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),rn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),rn([l,f],.014,.008,[-.4,-1,0])),lev:rn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:wi(si(c,[s,r],d*.62,40,p(c),1.2),rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:wi(si([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:si(u,[s,r],d*.42,30,p([.058,r])),dep:si([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:si([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:wi(rn([0,r-.02],.012,.008,[0,3.4,1]),rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(m,S)=>{let v=1-Xi(.012,.03,Math.hypot(m,(S-r)*1.6));return[-m*.3*v,-(S-r)*.18*v,1.6*.001*v*Ko(m,.012)]},mass:wi(rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(m,S)=>{let v=(1-Xi(.01,.022,Math.abs(m)))*Ko(S-r,.007);return[0,-(S-r)*.38*v,-.4*.001*v]}),jaw:(m,S)=>{let v=Xi(r-.002,r-.03,S)*(1-Xi(.045,.07,Math.abs(m)));return[0,-6*.001*v,-1.2*.001*v]}}},Ux={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Fx(i,t){let e=1-Dn(i.mouth*1.6,0,1),n=Math.max(Xi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[ri[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Dn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Mr=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function ud(i,t,e){let n=Dx[i.id],s=Ux[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,l=t.attributes.shade.array,f=t.attributes.si.array,d=t.attributes.mb.array,p=t.attributes.ma.array,c=t.attributes.sway.array,u=[],m=[];for(let Y=0;Y<r;Y++){if(f[Y*4]!==5||c[Y])continue;let tt=Mr(l,Y,255,210,200)?0:Mr(l,Y,220,211,220)?1:Mr(l,Y,255,255,255)?2:Mr(l,Y,200,154,154)?3:Mr(l,Y,240,232,232)?4:-1;tt>=0&&(u.push(Y),m.push(tt))}let S=u.length;if(!S)return null;let v=(Y,tt)=>i.lo[tt]+a[Y*3+tt]/65535*(i.hi[tt]-i.lo[tt]),_=u.map(Y=>v(Y,0)),w=u.map(Y=>v(Y,1)),T=u.map(Y=>v(Y,2)),b=[];for(let Y=0;Y<S;Y++)!m[Y]&&T[Y]>-.02&&o[u[Y]*3+2]>20&&b.push(Y);let E=(Y,tt)=>{let et=0,ut=0;for(let lt of b){let pt=(_[lt]-Y)**2+(w[lt]-tt)**2+4e-6,yt=1/(pt*pt);et+=yt*T[lt],ut+=yt}return et/ut},x=.004,h=Nx(n),g=ai.map(()=>[]);for(let Y=0;Y<S;Y++){let tt=_[Y],et=w[Y],ut=T[Y];if(ut<-.045||m[Y]===4)continue;let lt=Xi(-.045,-.01,ut),pt=null,yt=0;ai.forEach((dt,ft)=>{if(!(m[Y]===1&&dt!=="palp"&&dt!=="orb"&&dt!=="lev"))for(let Ot of[1,-1]){let Xt=Xi(-.004,.004,Ot*tt)*lt;if(!Xt)continue;let Ft=h[dt](Ot*tt,et),ve=Ft[0]*Ot*Xt*Oc[ft],oe=Ft[1]*Xt*Oc[ft];Math.abs(ve)+Math.abs(oe)+Math.abs(Ft[2])<2e-5||(pt===null&&(pt=ut>0?(E(tt+x,et)-E(tt-x,et))/(2*x):0,yt=ut>0?(E(tt,et+x)-E(tt,et-x))/(2*x):0),g[ft].push(Y,Ot>0?0:1,ve,oe,Ft[2]*Xt*Oc[ft]+Dn(pt,-1.5,1.5)*ve+Dn(yt,-1.5,1.5)*oe))}})}let y=g.map(Y=>Float32Array.from(Y)),M=new Float32Array(S*3),A=new Float32Array(S*3);u.forEach((Y,tt)=>{for(let et=0;et<3;et++)M[tt*3+et]=d[Y*3+et]/127*i.mo,A[tt*3+et]=p[Y*3+et]/127*i.mo});let R=new e(new Float32Array(r*3),3);R.setUsage(35048),t.setAttribute("mb",R);let C=[];{let Y=u[0],tt=Y;for(let et of u)et>tt+40&&(C.push([Y*3,(tt-Y+1)*3]),Y=et),tt=et;C.push([Y*3,(tt-Y+1)*3])}let L=new Float32Array($o),F=new Float32Array($o),O=new Float32Array(S*3),U={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},k=Math.min(1,(n[3]/.014)**1.5),V=ai.map(Y=>(s.g[Y]||1)*(Y==="palp"?k:1)),q=ai.map(Y=>s.r[Y]||0),nt=ai.map(Y=>s.lr&&s.lr[Y]||[1,1]),W=s.r.close||0,N=ai.map(Y=>s.e&&s.e[Y]||0),G=r*7%10,B=0,J=(Y,tt)=>{O.fill(0);let et=[0,0],ut=1-B;for(let yt=0;yt<2;yt++)et[yt]=Dn(W*ut+Y[ri.orb]*.42+Y[ri.palp]*.22-Y[ri.lev]*.15,-.12,1)*(1-tt)+tt;let lt=Y[ri.jaw]*.84;for(let yt=0;yt<S;yt++){let dt=_[yt]>0?et[0]:et[1];for(let ft=0;ft<3;ft++)O[yt*3+ft]=M[yt*3+ft]*dt+A[yt*3+ft]*lt;m[yt]===4&&(O[yt*3+2]=-.0024-.0016*Math.max(0,dt))}for(let yt=0;yt<$o;yt++){let dt=Y[yt];if(dt<.004)continue;let ft=y[yt],Ot=Math.min(1.5,dt*nt[yt][0]),Xt=Math.min(1.5,dt*nt[yt][1]);for(let Ft=0;Ft<ft.length;Ft+=5){let ve=ft[Ft]*3,oe=ft[Ft+1]?Xt:Ot;O[ve]+=ft[Ft+2]*oe,O[ve+1]+=ft[Ft+3]*oe,O[ve+2]+=ft[Ft+4]*oe}}let pt=R.array;for(let yt=0;yt<S;yt++){let dt=u[yt]*3;pt[dt]=O[yt*3],pt[dt+1]=O[yt*3+1],pt[dt+2]=O[yt*3+2]}R.clearUpdateRanges();for(let[yt,dt]of C)R.addUpdateRange(yt,dt);R.needsUpdate=!0};return{now:F,count:S,names:ai,write:J,drive(Y,tt){for(let ut in U)U[ut]=Dn(Y[ut]||0,0,1);Fx(U,L),G+=tt,B+=(Dn(U.ef*1.3+U.joy+U.grit+U.wow,0,1)-B)*(tt>0?Math.min(1,tt*4):1);let et=1+.07*Math.sin(G*31)*U.ef;for(let ut=0;ut<$o;ut++){let lt=Dn((L[ut]*V[ut]+N[ut]*U.ef)*1.2*(ut===ri.mass||ut===ri.palp?et:1)+q[ut]*(1-.6*B)*(ut===ri.zyg?1-U.ef:1),0,1.4),pt=lt>F[ut];F[ut]+=(lt-F[ut])*(tt>0?Math.min(1,tt*(ut===ri.jaw?22:pt?12:4)):1)}J(F,Dn(Y.blink||0,0,1))}}}var Ai=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Ai.push(i+t);var Jo=Ai.length,Ti={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ti[i+"Shoulder"]="upperChest",Ti[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ti[i+t]=i+e}function Ox(i){let t={},e=new sn;for(let s of Ai){let r=t[s]=new sn,a=i[s],o=Ti[s]?i[Ti[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Ti[s]?t[Ti[s]]:e).add(r)}let n=ld({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),Ai.forEach((o,l)=>{let f=t[o].matrixWorld.elements,d=i[o],p=l*12;for(let c=0;c<3;c++){let u=f[c],m=f[4+c],S=f[8+c];a[p+c*4]=u,a[p+c*4+1]=m,a[p+c*4+2]=S,a[p+c*4+3]=f[12+c]-(u*d[0]+m*d[1]+S*d[2])}})}}var zc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Jo*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,dd=zc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Bx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,fd=Bx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,zx=zc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",kx="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Vx={uKey:{value:new Z(-.38,.66,.65)},uKeyC:{value:new Z(.86,.8,.8)},uAmb:{value:new Z(.2,.2,.27)},uRim:{value:new Z(.1,.12,.3)},uFog:{value:0},uFogC:{value:new Z},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new de},uSd:{value:null},uSdM:{value:new de}},Gx=["haru","mio","tou"];function Hx(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,l=i.attributes.sway.array,f=i.attributes.glow.array,d=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u)),p=(u,m,S,v)=>d(1-Math.abs(u-m)/(u<m?S:v)),c=t.joints;for(let u=0;u<e;u++){if(l[u]||f[u]>50)continue;let m=t.lo[1]+s[u*3+1]/65535*(t.hi[1]-t.lo[1]),S=r[u*3+2]/127;["left","right"].forEach((v,_)=>{let w=Ai.indexOf(v+"UpperLeg"),T=w+1,b=0;for(let A=0;A<4;A++)(a[u*4+A]===w||a[u*4+A]===T)&&(b+=o[u*4+A]/255);if(b<.3)return;let E=t.lo[0]+s[u*3]/65535*(t.hi[0]-t.lo[0]),x=t.lo[2]+s[u*3+2]/65535*(t.hi[2]-t.lo[2]);n[u*4+3]=Math.round(Gx.includes(t.id)?0:hd(E,m,x)*127);let h=c[v+"UpperLeg"][1],g=c[v+"LowerLeg"][1],y=c[v+"Foot"][1];[A=>p((h-A)/(h-g),.52,.42,.4)*d(S*.9+.45),A=>p((h-A)/(h-g),.6,.28,.34)*d(-S*.9+.35),A=>p((g-A)/(g-y),.27,.22,.42)*d(-S*.8+.5)].forEach((A,R)=>{let C=A(m)*b;C>n[u*4+1]/127&&(n[u*4]=_*4+R,n[u*4+1]=Math.round(Math.min(1,C)*127),n[u*4+2]=Math.round(Math.max(-1,Math.min(1,(A(m+.01)-A(m-.01))/.02*b/20))*127))})})}return n}function Wx(i,t){let e=t.n,n=new Int8Array(e*2),s=x=>i.attributes[x].array,r=s("position"),a=s("normal"),o=s("si"),l=s("sw"),f=s("shade"),d=s("sway"),p=s("glow"),c=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),u=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!u)return n;let m=(x,h)=>t.lo[h]+r[x*3+h]/65535*(t.hi[h]-t.lo[h]),S=x=>f[x*3]<<16|f[x*3+1]<<8|f[x*3+2],v=new Uint8Array(e),_=new Map;for(let x=0;x<e;x++){let h=0;for(let R=1;R<4;R++)l[x*4+R]>l[x*4+h]&&(h=R);let g=v[x]=o[x*4+h],y=m(x,1);if(d[x]||p[x]||f[x*3]>250&&f[x*3+1]<216)continue;let M=S(x),A=_.get(M)||{chest:0,y1:0,y0:9,shin:0,x1:0};_.set(M,A),g===3&&A.chest++,A.y1=Math.max(A.y1,y),y>.3&&y<.5&&A.shin++,y>.3&&(A.y0=Math.min(A.y0,y)),g>5&&g<9&&(A.x1=Math.max(A.x1,Math.abs(m(x,0))))}let w=[..._.entries()].sort((x,h)=>h[1].chest-x[1].chest)[0];if(!w)return n;let T=w[1],b=x=>x>5&&x<9||x>13&&x<17,E=x=>x===10||x===11||x===18||x===19;for(let x=0;x<e;x++){let h=_.get(S(x)),g=v[x];if(!h||d[x]||p[x])continue;let y=m(x,0),M=m(x,1),A=a[x*3+2]/127,R=S(x)===w[0],C=0,L=0;if(b(g)){let F=Math.max(0,Math.min(1,(Math.abs(y)-.17)/(T.x1-.17)));C=(T.x1>.42?Math.sin(Math.PI*F):F)*u.top,L=y>0?1:-1}else if(R&&g<4)C=(.3+.7*c((1.15-M)/.32))*c((1.34-M)/.1)*(1-c(A*2)*c((M-.95)/.08))*u.top;else if(h.y1>.8&&(!R||T.shin>9)&&(E(g)||g===0)&&M>.03){let F=h.shin>9?.1:h.y0;C=(h.shin>9?.55:.25+.75*c((.8-M)/Math.max(.05,.8-F)))*c((.74-M)/.14)*c((M-.08)/.1)*u.leg,L=.5}n[x*2]=Math.round(Math.min(1,C)*127),n[x*2+1]=Math.round(L*127)}return n}var Bc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function pd(i,t){let e={},n=null;async function s(l,f,d){let p=await fetch(l);if(!p.ok)throw new Error("lite.bin "+p.status);let c=new Uint8Array(await p.arrayBuffer());c[0]===31&&c[1]===139&&(c=new Uint8Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let u=new DataView(c.buffer),m=u.getUint32(0,!0),S=JSON.parse(new TextDecoder().decode(c.subarray(4,4+m))),v=4+m;for(let _ of S){let w=c.slice(v+_.at,v+_.at+_.bin).buffer,T=0,b=(C,L)=>{let F=new C(w,T,L);return T+=F.byteLength,F},E=new We,x=_.n,h=(C,L,F,O)=>E.setAttribute(C,new Oe(L,F,O)),g=b(Uint16Array,_.ni);E.setIndex(new Oe(g,1)),h("position",b(Uint16Array,x*3),3,!0),h("uv",b(Uint16Array,x*2),2,!0),h("normal",b(Int8Array,x*3),3,!0);let y=b(Int8Array,x*12);["mb","ma","mh","ms"].forEach((C,L)=>{let F=new Int8Array(x*3);for(let O=0;O<x;O++)for(let U=0;U<3;U++)F[O*3+U]=y[O*12+L*3+U];h(C,F,3,!0)}),h("sway",b(Uint8Array,x),1,!0),h("shade",b(Uint8Array,x*3),3,!0),h("line",b(Uint8Array,x*3),3,!0),h("glow",b(Uint8Array,x),1,!0),h("si",b(Uint8Array,x*4),4,!1),h("sw",b(Uint8Array,x*4),4,!0),E.setAttribute("mu",new Oe(Hx(E,_),4,!0)),E.setAttribute("fl",new Oe(Wx(E,_),2,!0));let M=ud(_,E,Oe),A=await createImageBitmap(new Blob([c.slice(v+_.at+_.bin,v+_.at+_.bin+_.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),R=new $e(A);R.flipY=!1,R.colorSpace=Pn,R.anisotropy=4,R.generateMipmaps=!0,R.minFilter=ii,R.needsUpdate=!0,e[f||_.id]={h:_,g:E,t:R,face:M},n=n||Ox(_.joints),d&&d(Object.keys(e).length/S.length)}return S}let r=await s(i,"",t),a=zc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,f,d){let p=Object.assign({},l.U,{uK:{value:f},uLn:{value:d}});return new Be({uniforms:p,vertexShader:a,fragmentShader:o,side:d?Le:ze})},has:l=>!!e[l],add:(l,f)=>s(l,f),drop(l){let f=e[l];f&&(f.g.dispose(),f.t.dispose(),delete e[l])},make(l){let{h:f,g:d,t:p,face:c}=e[l],u=f.id,m=globalThis.LightPeople?globalThis.LightPeople.shaper(u,Ai,Ti,f.joints,f.h):null,S=Array.from({length:Jo*3},()=>new ie),v=new Float32Array(Jo*12),_=Array.from({length:4},()=>new ie(0,0,0,.112)),w=[new ie,new ie],T=(O,U)=>{let k=Ai.indexOf(O)*12,V=f.joints[O],q=v,nt=W=>q[k+W*4]*V[0]+q[k+W*4+1]*V[1]+q[k+W*4+2]*V[2]+q[k+W*4+3];U.x=nt(0),U.y=nt(1),U.z=nt(2)},b=Object.assign({map:{value:p},uB:{value:S},uLo:{value:new Z(...f.lo)},uSz:{value:new Z(...f.hi.map((O,U)=>O-f.lo[U]))},uSw:{value:new Z},uAt:{value:new Z},uGr:{value:0},uWf:{value:0},uLm:{value:new Z},uMo:{value:new ie},uSm:{value:new Z},uCm:{value:new Z},uCt:{value:new Z},uMu:{value:Array.from({length:8},()=>new ie(0,0,0,0))},uTeam:{value:new Z(1,1,1)},uFlu:{value:new ie(...Bc[u]||Bc.rina)},uFlk:{value:0},uH:{value:f.h},uBr:{value:new ie},uSoft:{value:f.soft||0},uMir:{value:new Z},uLg:{value:_},uFw:{value:new ie(0,1,0,0)},uFa:{value:new Z},uTo:{value:w}},Vx),E=O=>new Be(Object.assign({uniforms:b},O)),x=new He,h=new We;for(let O in d.attributes)h.setAttribute(O,d.attributes[O]);h.setIndex(d.index),h.setDrawRange(0,f.nl);let g=new Ce(d,E({vertexShader:dd,fragmentShader:fd,side:ze})),y=new Ce(h,E({vertexShader:zx,fragmentShader:kx,side:Le}));for(let O of[g,y])O.frustumCulled=!1,x.add(O);g.renderOrder=1,y.renderOrder=2;let M=new Ce(d,E({vertexShader:dd,fragmentShader:fd,side:ze,defines:{MIR:1},depthWrite:!1,depthFunc:fs,blending:Ga,blendSrc:qa,blendDst:Xa,blendSrcAlpha:Ha,blendDstAlpha:Wa}));M.frustumCulled=!1,M.renderOrder=.5,M.visible=!1,x.add(M);let A=new Z,R=new Z,C=new Z,L=null,F=0;return{id:u,G:x,body:g,mir:M,face:c,h:f.h*(m?globalThis.LightPeople.legs(u,f.joints,f.h):1),bare:f.bare||0,tris:(f.ni+f.nl)/3,line:y,U:b,bone:(O,U)=>{let k=Ai.indexOf(O)*12,V=f.joints[O],q=v,nt=W=>(q[k+W*4]*V[0]+q[k+W*4+1]*V[1]+q[k+W*4+2]*V[2]+q[k+W*4+3])*f.h;return(U||new Z).set(nt(0),nt(1),nt(2)).add(b.uAt.value)},set(O,U,k){let V=k.weight;{let B=Bc[u];if(B){let J=Math.min(1,.45*(k.ef||0)+.7*(k.tire||0))*B[4];b.uFlk.value+=(J-b.uFlk.value)*Math.min(1,(k.dt||0)/B[5])}}n(O,{open:!1,br:(k.br||0)-.3+(V&&V.br||0)},v),m&&m(v);for(let B=0;B<Jo*3;B++)S[B].fromArray(v,B*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((B,J)=>T(B,_[J])),T("spine",w[0]),T("upperChest",w[1]),b.uAt.value.set(U[0],U[1],U[2]);{let B=k.bb||0,J=k.ex||0;b.uBr.value.set(.009*B,.02*B,.0042*B-.003*J,.0035*B)}if(c?(b.uMo.value.set(1,0,0,0),k.near===!1?c.skip=1:(c.drive({ef:k.ef||0,tire:k.tire||0,mouth:k.mouth,joy:k.smile,grit:k.grit||0,wow:k.wow||0,blink:k.lid===void 0?k.blink:k.lid},c.skip?0:Math.min(.05,k.dt||0)),c.skip=0)):b.uMo.value.set((k.blink||0)*f.mo,(k.mouth||0)*f.mo,(k.smile||0)*f.mo,(k.fight||0)*f.mo),V){b.uSm.value.fromArray(V.hair.out[0]),b.uSw.value.fromArray(V.hair.out[1]),b.uCm.value.fromArray(V.cloth.out[0]),b.uCt.value.fromArray(V.cloth.out[1]),V.mu.forEach((B,J)=>b.uMu.value[J].fromArray(B)),b.uFw.value.fromArray(V.flow),b.uFa.value.fromArray(V.flap);return}let q=Math.min(.05,k.dt||0),nt=O.pel[1];if(L!=null&&q){let B=(nt-L)/q;C.set(0,-(B-F)*.012,0),F+=(B-F)*Math.min(1,q*20)}else C.set(0,0,0);L=nt,C.y=Math.max(-.12,Math.min(.12,C.y-F*.05));let W=k.wind||[0,0,0];C.x+=W[0],C.y+=W[1],C.z+=W[2],R.addScaledVector(C.sub(A).multiplyScalar(130).addScaledVector(R,-12),q),A.addScaledVector(R,q),A.length()>.6&&A.setLength(.6),b.uSw.value.copy(A),b.uSm.value.copy(A).multiplyScalar(.39),b.uSm.value.y-=.03*Math.hypot(A.x,A.z),b.uSw.value.y-=.12*Math.hypot(A.x,A.z),b.uCm.value.copy(b.uSm.value),b.uCt.value.copy(b.uSw.value)}}}}}var Ei=Math.PI/180,Xx=.39,qx=.395,f1=Math.PI*2,_d=(i,t,e)=>Math.max(t,Math.min(e,i)),Te=(i,t,e)=>i+(t-i)*e,Sr=i=>(i=_d(i,0,1),i*i*(3-2*i)),Ae=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},md=(i,t)=>i.map((e,n)=>e-t[n]),Yx=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function gd(i,t,e,n,s){let r=md(t,i),a=_d(Math.hypot(...r),Math.abs(e-n)+.02,(e+n)*.998),o=Ae(r),l=Yx(s,o),f=Ae(s.map((m,S)=>m-o[S]*l)),d=(e*e+a*a-n*n)/(2*e*a),p=Math.sqrt(Math.max(0,1-d*d)),c=o.map((m,S)=>m*d+f[S]*p),u=i.map((m,S)=>m+c[S]*e);return[c,Ae(md(i.map((m,S)=>m+o[S]*a),u))]}var Is=i=>[0,Math.cos(i*Ei),Math.sin(i*Ei)],De={seat:.93,bb:[0,.265,.13],crank:.165,bar:[.2,.96,.53],wheel:.325,axle:.5};function vd(i,t,e,n){let s=Sr(t)*.09+e*.13,r=Math.sin(i)*.035*t,a=30+12*t-6*e,o=38+14*t-8*e,l=Math.sin(n*2.4)*.8,f=De.seat+s,d=s*.9,p={w:-1,hy:0,amp:1,roll:0,pt:Math.sin(i)*.05,tw:-Math.sin(i)*.06,pdrop:Math.cos(i)*.03,sp:Ae([r,...Is(a).slice(1)]),ch:Ae([r*.6,...Is(o+l).slice(1)]),hd:Is(8+8*t),br:.2,lo:-f,px:d},c=[r*1.5,0,0],u=c.map((m,S)=>m+p.sp[S]*.15+p.ch[S]*.225);for(let[m,S,v]of[["L",1,0],["R",-1,Math.PI]]){let _=e>.5?S>0?.25:Math.PI+.25:i+v,w=[.085*S,De.bb[1]+Math.cos(_)*De.crank-f,De.bb[2]+Math.sin(_)*De.crank-d],T=(14-16*Math.cos(_-.6))*Ei,b=[.05*S,-Math.sin(T),Math.cos(T)],E=[w[0],w[1]+.085*Math.cos(T)+.075*Math.sin(T)+.012,w[2]-.085*Math.cos(T)+.075*Math.sin(T)],x=[.078*S,-.03*p.sp[1],-.03*p.sp[2]],[h,g]=gd(x,E,Xx,qx,[.12*S,.4,1]);p["t"+m]=h,p["s"+m]=g,p["d"+m]=Ae(b),p["e"+m]=Ae(b),p["p"+m]=0,p["y"+m]=0;let y=[u[0]+.15*S,u[1]-.034*p.ch[1],u[2]-.034*p.ch[2]],M=[De.bar[0]*S,De.bar[1]+.035-f,De.bar[2]-d-.02],[A,R]=gd(y,M,.25,.285,[.55*S,-.7,-.3]);p["a"+m]=A,p["f"+m]=R,p["g"+m]=.01}return p}var jo=[[0,[.18,.96,.18],[.02,.99,.1]],[.3,[.2,.95,.2],[.04,.99,.12]],[.46,[.86,.42,.28],[.72,.5,.46]],[.62,[.8,-.45,.4],[.1,-.5,.86]],[.76,[.36,-.72,.6],[-.35,.55,.76]],[.9,[.24,.35,.9],[-.16,.95,.28]],[1,[.18,.96,.18],[.02,.99,.1]]],xd=[[.62,-.7,.35],[.36,-.1,.92]];function yd(i,t,e,n){let s=(i%1+1)%1,r=t*Ei,a=n*Te(3.2,11,e),o=[0,Math.cos(r),Math.sin(r)],l=[0,-Math.sin(r),Math.cos(r)],f=(w,T)=>[w[0]*T,o[1]*w[1]+l[1]*w[2],o[2]*w[1]+l[2]*w[2]],d=Math.sin(a)*.03,p=-.1*e-.12*Sr(1-Math.abs(s-.62)/.2)*e,c={w:-1,hy:0,amp:1,roll:0,pt:d,tw:-d,pdrop:0,sp:Ae(f([0,1,-.05+p*.3],1)),ch:Ae(f([0,1,p],1)),hd:Ae(f([0,1,-.55*Sr(r/1.2)],1)),br:.3*Math.sin(n*1.3),lo:-.9},u=0;for(;u<jo.length-2&&jo[u+1][0]<=s;)u++;let m=jo[u],S=jo[u+1],v=Sr((s-m[0])/(S[0]-m[0])),_=Math.sin(n*2.1)*.22;for(let[w,T]of[["L",1],["R",-1]]){let b=R=>m[R].map((C,L)=>Te(C,S[R][L],v)),E=b(1).map((R,C)=>Te(xd[0][C]+(C===0?_*.3:C===2?_:0),R,e)),x=b(2).map((R,C)=>Te(xd[1][C]+(C===0?-_:0),R,e));c["a"+w]=Ae(f(Ae(E),T)),c["f"+w]=Ae(f(Ae(x),T)),c["g"+w]=0;let h=Math.sin(a+(T>0?0:Math.PI)),g=(Te(16,11,e)*h+5)*Ei,y=(Te(26,14,e)+Te(16,13,e)*Math.sin(a+(T>0?0:Math.PI)-1.1))*Ei,M=R=>f([.04*T,-Math.cos(R),Math.sin(R)],1);c["t"+w]=Ae(M(g)),c["s"+w]=Ae(M(g-y));let A=Ae(M(g-y+Te(.7,.28,e)));c["d"+w]=A,c["e"+w]=A,c["p"+w]=0,c["y"+w]=0}return c}function Md(i,t){let e=Sr((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Is(Te(3,9,e)),ch:Is(Te(1,7,e)),hd:Is(Te(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Ei),Math.sin(o*Ei)],r={L:[Te(24,74,e),Te(30,86,e)],R:[Te(6,-24,e),Te(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[l,f]=r[a],d=s(o,l-f+72-20*e);n["t"+a]=Ae(s(o,l)),n["s"+a]=Ae(s(o,l-f)),n["d"+a]=n["e"+a]=Ae(d),n["p"+a]=0,n["y"+a]=0;let p=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Ae([o*Te(.85,.42,e),Te(.12,-.75,e)+p,o>0?Te(0,-.5,e):Te(.1,.6,e)]),n["f"+a]=Ae([o*Te(.7,.05,e),Te(.3,-.05,e),Te(.35,.9,e)]),n["g"+a]=0}return n}var Zx=window.LightJoints,kc=window.LightGait,br=window.LightStride,$x=window.LightStand,Qo=1.06,Hc=(i,t,e)=>Math.max(t,Math.min(e,i)),tl=(i,t,e)=>i+(t-i)*e,Vc=i=>(i=Hc(i,0,1),i*i*(3-2*i)),Gc=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?tl(r,a,e):a.map((o,l)=>tl(r[l],o,e))}return n};async function Sd(i){window.LightPeople||(window.LightPeople={get:()=>({top:.9,leg:.9,topW:.8,legW:.8}),shaper:()=>null,legs:()=>1});let t=await pd(i);return{ids:t.ids,make:e=>Kx(t,e)}}function Kx(i,t){let e=i.make(t),n=new He,s={uInk:{value:new Jt},uBg:{value:new Jt},uTint:{value:1},uW:{value:1.1}},r=e.body.geometry.toNonIndexed(),a=r.attributes.position.count,o=new Uint8Array(a*3);for(let B=0;B<a;B++)o[B*3+B%3]=255;r.setAttribute("bc",new Oe(o,3,!0));let l=e.body.material,f=new Be({uniforms:Object.assign({},l.uniforms,s),side:ze,vertexShader:"attribute vec3 bc;varying vec3 vB;varying float vSash,vEye;"+l.vertexShader.replace(/void main\(\)\{/,"void main(){vB=bc;vSash=step(.2,glow)*step(glow,.3);{vec3 q=uLo+position*uSz;vEye=step(sway,.01)*step(.055,q.z)*step(1.41,q.y)*step(q.y,1.476)*step(abs(q.x),.08);}"),fragmentShader:`uniform sampler2D map;uniform vec3 uInk,uBg;uniform float uTint,uW;varying vec3 vB,vS;varying vec2 vU;varying float vSash,vEye;
      void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=1.-min(e.x,min(e.y,e.z));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045)){gl_FragColor=vec4(t.rgb,1.);return;}float v=max(t.r,max(t.g,t.b));vec3 c=mix(uInk,t.rgb/max(v,.25),uTint*.75);c=mix(c,uInk,.18);gl_FragColor=vec4(mix(mix(uBg,t.rgb,.16),c,l),1.);}`}),d=new Ce(r,f);d.frustumCulled=!1,n.add(d);let p=[],c=Qo,u=De.bb,m=De.wheel,S=De.axle,v=De.bar,_=(B,J,Y)=>{for(let tt of Y?[Y,-Y]:[0])p.push([B[0]+tt,B[1],B[2]],[J[0]+tt,J[1],J[2]])},w=[0,De.seat-.1,-.03],T=[0,.8,.42],b=[0,m,S],E=[0,m,u[2]-.44];_(w,u,.012),_(w,T,.012),_(T,u,.014),_(w,E,.03),_(u,E,.03),_(T,b,.035),_([0,.8,.42],[0,.96,.4],.01),_([-.2,.96,.4],[.2,.96,.4]),_([.2,.96,.4],[.2,.96,v[2]]),_([-.2,.96,.4],[-.2,.96,v[2]]),_([0,w[1],-.03],[0,w[1]+.05,-.04]);{let B=w[1]+.055,J=[[0,B,.12],[.07,B,-.1],[-.07,B,-.1]];J.forEach((Y,tt)=>_(Y,J[(tt+1)%3]))}let x=(B,J,Y)=>{let tt=[];for(let et of[Y,-Y])for(let ut=0;ut<28;ut++){let lt=ut/28*6.2832,pt=(ut+1)/28*6.2832;tt.push([et,Math.cos(lt)*B,Math.sin(lt)*B],[et,Math.cos(pt)*B,Math.sin(pt)*B])}for(let et=0;et<J;et++){let ut=et/J*6.2832;tt.push([0,0,0],[0,Math.cos(ut)*B,Math.sin(ut)*B])}return tt},h=new He,g=new xs({color:16777215}),y=B=>new js(new We().setFromPoints(B.map(J=>new Z(...J))),g),M=[b,E].map(B=>{let J=y(x(m,10,.014));return J.position.set(...B),h.add(J),J}),A=y([].concat(x(.085,5,.008),[[.03,0,0],[.03,De.crank,0],[.03,De.crank,0],[.13,De.crank,0],[-.03,0,0],[-.03,-De.crank,0],[-.03,-De.crank,0],[-.13,-De.crank,0]]));A.position.set(...u),h.add(y(p),A),h.scale.setScalar(c);let R=new He;R.add(h),R.visible=!1,n.add(R);let C=kc.create({},Qo),L=br.create({},Qo);br.stand(L,0),br.go(L);let F=0,O=2,U=0,k=0,V=0,q=0,nt=40,W="",N=0,G=(B,J,Y)=>Zx.joints({q:B,yaw:J,lo:B.lo,bank:Y||0},[0,0,0]);return{root:n,look:s,bikeMat:g,body:d,get hit(){return W},get stroke(){return k},head:()=>e.bone("head"),set(B,J,Y){let tt;W="";let et=B.yaw;F+=((B.air?1:0)-F)*(1-Math.exp(-Y/.07)),(O-=Y)<-.14&&(O=2+Math.random()*3);let ut=[0,0,0];R.visible=B.mode==="bike";let lt=Math.sin(et),pt=Math.cos(et);if(B.mode==="bike")U+=(B.air||B.v<.3||B.coast?0:B.v/3.4)*Y*2.1,V+=((B.dash?1:0)-V)*(1-Math.exp(-Y/.25)),tt=G(vd(U,V,Vc(F),J),et,B.bank),ut=[-lt*B.v*.035,.012*B.v,-pt*B.v*.035],N+=B.v*Y/(m*c),M[0].rotation.x=M[1].rotation.x=N,A.rotation.x=U,R.position.set(B.x,B.y,B.z),R.rotation.set(0,et,0),h.rotation.set(-(B.tilt||0),0,B.bank||0,"ZXY");else if(B.mode==="swim"){let dt=Hc(B.v/2.4,0,1);q+=(dt-q)*(1-Math.exp(-Y/.35)),k+=Y*(B.dash?1.15:tl(.25,.62,dt));let ft=tl(18,86,q)-(B.pitch||0)*57.3*q;nt+=(ft-nt)*(1-Math.exp(-Y/.22)),tt=G(yd(k,nt,q,J),et,B.bank);let Ot=Math.sin(J*1.7)*.05;ut=[-lt*B.v*.05+pt*Ot,.07*(1-q)-(B.vy||0)*.05,-pt*B.v*.05-lt*Ot]}else{let dt=B.v,ft=Vc((dt-1.9)/.9);if(kc.step(C,Math.min(dt,2.4),Y,B.slope||0),L.slope=B.slope||0,br.step(L,{v:Math.max(dt,2.2),a:B.acc||0},Y),!B.air&&dt>.4&&(W=dt>2.2?L.hit:C.hit),tt=ft<1?G(kc.pose(C,Math.sin(J*1.7)*.4),et):null,ft>0){let Xt=G(br.pose(L,{}),et,B.bank);tt=tt?Gc(tt,Xt,ft):Xt}let Ot=Hc(1-dt/.5,0,1);Ot>0&&(tt=Gc(tt,$x.joints(t==="asa"?"rina":t,et,Math.sin(J*1.7)),Ot)),F>.01&&(tt=Gc(tt,G(Md(B.vy||0,J),et),Vc(F))),ut=[-lt*dt*.05,.012*dt,-pt*dt*.05]}let yt=B.mode==="swim"?B.y-.9*Qo:B.mode==="bike"?B.y+Math.sin(B.tilt||0)*0:B.y;e.set(tt,[B.x,yt,B.z],{dt:Y,wind:ut,blink:O<0?1:0,lid:O<0?1:0,smile:B.joy?.7:.15,mouth:0,ef:0})}}}var Mn=(i,t,e)=>Math.max(t,Math.min(e,i));function Ps(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,o=Math.round((n-t)/s)+1,l=new Float32Array(a*o);for(let d=0;d<o;d++)for(let p=0;p<a;p++)l[d*a+p]=r(i+p*s,t+d*s);return{x0:i,z0:t,step:s,nx:a,nz:o,h:l,at:(d,p)=>{let c=Mn((d-i)/s,0,a-1.001),u=Mn((p-t)/s,0,o-1.001),m=c|0,S=u|0,v=c-m,_=u-S,w=S*a+m,T=l[w],b=l[w+1],E=l[w+a],x=l[w+a+1];return v+_<1?T+(b-T)*v+(E-T)*_:x+(E-x)*(1-v)+(b-x)*(1-_)}}}function Ls(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,l,f,d)=>{let p=t.seen=(t.seen||0)+1;for(let c=Math.floor((o-f)/8);c<=Math.floor((o+f)/8);c++)for(let u=Math.floor((l-f)/8);u<=Math.floor((l+f)/8);u++)for(let m of t.grid.get(c+","+u)||[])m.seen!==p&&(m.seen=p,d(m))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let l=o.r||Math.hypot(o.hx,o.hz);for(let f=Math.floor((o.x-l)/8);f<=Math.floor((o.x+l)/8);f++)for(let d=Math.floor((o.z-l)/8);d<=Math.floor((o.z+l)/8);d++){let p=f+","+d;t.grid.has(p)||t.grid.set(p,[]),t.grid.get(p).push(o)}return t.solids.push(o),o};let n=(o,l,f)=>{let d=l-o.x,p=f-o.z;return[d*o.c-p*o.s,d*o.s+p*o.c]},s=(o,l,f)=>[o.x+l*o.c+f*o.s,o.z-l*o.s+f*o.c],r=(o,l)=>o.y1+(o.slope?o.slope*Mn((l+o.hz)/(2*o.hz),0,1):0);t.floor=(o,l,f,d)=>{let p=t.at(o,l),c=null;return e(o,l,.1,u=>{let m;if(u.r){if(Math.hypot(o-u.x,l-u.z)>u.r)return;m=u.y1}else{let[S,v]=n(u,o,l);if(Math.abs(S)>u.hx||Math.abs(v)>u.hz)return;m=r(u,v)}m>p&&m<=f+(d??.42)&&(p=m,c=u)}),t.on=c,p},t.push=(o,l,f,d)=>{let p=null,c=o.y+(d??.42),u=o.y+f;for(let m=0;m<2;m++)e(o.x,o.z,l+.1,S=>{if(S.r){if(S.y1<=c||S.y0>=u)return;let y=o.x-S.x,M=o.z-S.z,A=Math.hypot(y,M)||1e-4,R=S.r+l-A;R>0&&(o.x+=y/A*R,o.z+=M/A*R,p=[y/A,M/A]);return}let[v,_]=n(S,o.x,o.z);if(r(S,_)<=c||S.y0>=u)return;let w=Mn(v,-S.hx,S.hx),T=Mn(_,-S.hz,S.hz),b=v-w,E=_-T,x=Math.hypot(b,E);if(x>=l)return;if(x<1e-5){let y=S.hx-Math.abs(v),M=S.hz-Math.abs(_);y<M?(b=Math.sign(v)||1,E=0,x=-y):(b=0,E=Math.sign(_)||1,x=-M)}else b/=x,E/=x;let[h,g]=s(S,v+b*(l-x),_+E*(l-x));o.x=h,o.z=g,p=[b*S.c+E*S.s,-b*S.s+E*S.c]});return p},t.clear=(o,l)=>{for(let d=2;d<=18;d++){let p=d/18,c=o[0]+(l[0]-o[0])*p,u=o[1]+(l[1]-o[1])*p,m=o[2]+(l[2]-o[2])*p,S=u<t.at(c,m)+.2;if(S||e(c,m,.25,v=>{if(!(v.thin||S)&&!(u<v.y0||u>v.y1+Math.max(0,v.slope||0)))if(v.r)Math.hypot(c-v.x,m-v.z)<v.r+.2&&(S=!0);else{let[_,w]=n(v,c,m);Math.abs(_)<v.hx+.2&&Math.abs(w)<v.hz+.2&&(S=!0)}}),S)return Math.max(.12,(d-1.4)/18)}return 1},t.box=(o,l,f,d,p,c,u,m)=>{let S=Math.cos(u||0),v=Math.sin(u||0),_=[],w=m&&m.cone;for(let E=0;E<(w?5:8);E++){let x=E===4&&w?[0,1,0]:[E&1?1:-1,w?-1:E&4?1:-1,E&2?1:-1],h=x[0]*d,g=x[2]*c;_.push([o+h*S+g*v,l+p+x[1]*p,f-h*v+g*S])}let T=[];for(let E=0;E<_.length;E++)for(let x=E+1;x<_.length;x++)T.push([E,x,Math.hypot(..._[E].map((h,g)=>h-_[x][g]))]);let b=Object.assign({q:_,o:_.map(E=>E.slice()),link:T,R:Math.min(Math.hypot(d,p,c)*.8,Math.max(d,p,c)*1.05),hx:d,hy:p,hz:c,m:1,awake:!1,still:0,c:[o,l+p,f]},m);return t.props.push(b),b},t.ball=(o,l,f,d,p)=>{let c=Object.assign({q:[[o,l+d,f]],o:[[o,l+d,f]],link:[],r:d,R:d,m:.4,awake:!1,still:0,c:[o,l+d,f],rot:[0,0,0,1]},p);return t.props.push(c),c};let a=o=>{if(!o.awake){o.awake=!0,o.still=0;for(let l of t.props)!l.awake&&Math.hypot(l.c[0]-o.c[0],l.c[1]-o.c[1],l.c[2]-o.c[2])<o.R+l.R+.25&&a(l)}};return t.wake=a,t.step=(o,l)=>{let f=Math.max(1,Math.ceil(o/.012)),d=o/f,p=0;for(let c=0;c<f;c++)for(let u of t.props){if(Math.abs(u.c[0]-l.x)+Math.abs(u.c[2]-l.z)>60)continue;{let b=Mn(u.c[1],l.y+l.r,l.y+l.tall-l.r),E=u.c[0]-l.x,x=u.c[2]-l.z,h=u.c[1]-b,g=Math.hypot(E,h,x)||1e-4,y=u.R+l.r-g;if(y>0){a(u);let M=Math.hypot(l.vx,l.vy,l.vz),A=E/g,R=h/g,C=x/g,L=Math.max(0,l.vx*A+l.vy*R+l.vz*C),F=Math.min(y,.08);for(let O of u.q)O[0]+=A*F,O[1]+=Math.max(0,R)*F,O[2]+=C*F;u.q.forEach((O,U)=>{let k=u.o[U],V=u.link.length?O[1]>u.c[1]?.7:1.15:1,q=L*(u.kick||.75)*d*V;(!u.push||u.push<t.t)&&(k[0]-=A*q,k[2]-=C*q,k[1]-=L*.28*d*V)}),L>.8&&(!u.push||u.push<t.t)&&(u.push=t.t+.25,p=Math.max(p,M))}}if(!u.awake)continue;let m=u.g==null?t.g:u.g,S=Math.exp(-(t.drag+(u.drag||.05))*d),v=0;u.q.forEach((b,E)=>{let x=u.o[E],h=(b[0]-x[0])*S,g=(b[1]-x[1])*S-m*d*d,y=(b[2]-x[2])*S;v+=Math.abs(h)+Math.abs(g+m*d*d)+Math.abs(y),x[0]=b[0],x[1]=b[1],x[2]=b[2],b[0]+=Mn(h,-.3,.3),b[1]+=Mn(g,-.3,.3),b[2]+=Mn(y,-.3,.3)});for(let b=0;b<(u.link.length?5:1);b++){for(let[E,x,h]of u.link){let g=u.q[E],y=u.q[x],M=y[0]-g[0],A=y[1]-g[1],R=y[2]-g[2],C=Math.hypot(M,A,R)||1e-4,L=(C-h)/C*.5;g[0]+=M*L,g[1]+=A*L,g[2]+=R*L,y[0]-=M*L,y[1]-=A*L,y[2]-=R*L}u.q.forEach((E,x)=>{let h=u.r||0,g=t.floor(E[0],E[2],E[1]-h,.3),y=u.o[x];if(E[1]-h<g){let M=E[1]-y[1];E[1]=g+h,y[1]=E[1]+(M<-.004?M*(u.bounce==null?.25:u.bounce):0);let A=u.r?.995:.72;y[0]=E[0]-(E[0]-y[0])*A,y[2]=E[2]-(E[2]-y[2])*A}})}let _=u.c,w=_[0],T=_[2];_[0]=_[1]=_[2]=0;for(let b of u.q)for(let E=0;E<3;E++)_[E]+=b[E]/u.q.length;{let b={x:_[0],y:_[1]-u.R*.6,z:_[2]};t.push(b,u.R*.7,u.R,.05);let E=b.x-_[0],x=b.z-_[2];if(E||x){for(let h of u.q)h[0]+=E,h[2]+=x;_[0]+=E,_[2]+=x}}for(let b of t.props)if(b!==u){let E=u.c[0]-b.c[0],x=u.c[1]-b.c[1],h=u.c[2]-b.c[2],g=u.R+b.R,y=E*E+x*x+h*h;if(y>g*g||y<1e-6)continue;let M=Math.sqrt(y),A=(g-M)*.35/M;!b.awake&&g-M>.03&&v/u.q.length/d>.6&&a(b);let R=b.awake?.5:1;for(let C of u.q)C[0]+=E*A*R,C[1]+=x*A*R,C[2]+=h*A*R;if(b.awake)for(let C of b.q)C[0]-=E*A*.5,C[1]-=x*A*.5,C[2]-=h*A*.5}if(u.r){let b=_[0]-w,E=_[2]-T,x=Math.hypot(b,E)/u.r;if(x>1e-5){let h=Math.hypot(b,E),g=Math.sin(x/2),y=[E/h*g,0,-b/h*g,Math.cos(x/2)],M=u.rot;u.rot=[y[3]*M[0]+y[0]*M[3]+y[1]*M[2]-y[2]*M[1],y[3]*M[1]-y[0]*M[2]+y[1]*M[3]+y[2]*M[0],y[3]*M[2]+y[0]*M[1]-y[1]*M[0]+y[2]*M[3],y[3]*M[3]-y[0]*M[0]-y[1]*M[1]-y[2]*M[2]]}}v/u.q.length/d<.05?(u.still+=d,u.still>.8&&!u.never&&(u.awake=!1)):u.still=0,t.t!=null&&(t.t+=d/t.props.length)}return t.t=(t.t||0)+o,p},t.t=0,t.basis=o=>{let l=o.q,f=m=>{let S=Math.hypot(...m)||1;return m.map(v=>v/S)};if(o.cone){let m=f([l[1][0]-l[0][0],l[1][1]-l[0][1],l[1][2]-l[0][2]]),S=f([0,1,2].map(_=>l[4][_]-(l[0][_]+l[1][_]+l[2][_]+l[3][_])/4)),v=[m[1]*S[2]-m[2]*S[1],m[2]*S[0]-m[0]*S[2],m[0]*S[1]-m[1]*S[0]];return[m,S,v,[0,1,2].map(_=>(l[0][_]+l[1][_]+l[2][_]+l[3][_])/8+l[4][_]/2)]}let d=m=>[0,1,2].map(S=>l.reduce((v,_,w)=>v+(w&m?_[S]:-_[S]),0)),p=f(d(1)),c=d(4),u=p[0]*c[0]+p[1]*c[1]+p[2]*c[2];return c=f(c.map((m,S)=>m-p[S]*u)),[p,c,[p[1]*c[2]-p[2]*c[1],p[2]*c[0]-p[0]*c[2],p[0]*c[1]-p[1]*c[0]],o.c]},t}function wr(i,t){let e=i.length,n=i[0].length,s=[],r=(d,p,c,u,m)=>.5*(2*p+(c-d)*m+(2*d-5*p+4*c-u)*m*m+(3*p-d-3*c+u)*m*m*m),a=d=>t?i[(d+e)%e]:i[Mn(d,0,e-1)],o=0;for(let d=0;d<(t?e:e-1);d++)for(let p=0;p<16;p++){let c=[];for(let u=0;u<n;u++)c.push(r(a(d-1)[u],a(d)[u],a(d+1)[u],a(d+2)[u],p/16));s.push(c)}return s.push(a(t?0:e-1).slice()),s.forEach((d,p)=>{p&&(o+=Math.hypot(d[0]-s[p-1][0],d[1]-s[p-1][1])),d.s=o}),{S:s,L:o,at:d=>{d=Mn(d,0,o);let p=0,c=s.length-1;for(;c-p>1;){let S=p+c>>1;s[S].s<=d?p=S:c=S}let u=(d-s[p].s)/(s[c].s-s[p].s||1),m=s[p].map((S,v)=>S+(s[c][v]-S)*u);return m.yaw=Math.atan2(s[c][0]-s[p][0],s[c][1]-s[p][1]),m},near:(d,p)=>{let c=1e9,u=0,m=null;for(let S=1;S<s.length;S++){let v=s[S-1],_=s[S],w=_[0]-v[0],T=_[1]-v[1],b=w*w+T*T||1,E=Mn(((d-v[0])*w+(p-v[1])*T)/b,0,1),x=(d-v[0]-w*E)**2+(p-v[1]-T*E)**2;x<c&&(c=x,u=v.s+(_.s-v.s)*E,m=v.map((h,g)=>h+(_[g]-h)*E))}return{d:Math.sqrt(c),s:u,p:m}}}}var Jx={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#5d8f8a",hero:"#ffe9d2",fog:.0135,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#c3b9bf",road:"#8f86a0",lamp:"#ff8a2a",warm:"#e8622c",sea:"#4f97c8",leaf:"#5a9a6c",hero:"#3a3550",fog:.0095,day:1}},jx=[[0,0,17],[0,42,15.6],[16,82,12.4],[48,100,9.4],[84,106,7.6],[106,134,5.6],[100,172,3.8],[72,200,2.4],[60,232,1.5],[60,262,1.4],[60,304,1.4]];function Wc(i){let t=wr(jx),e=Object.fromEntries(Object.entries(Jx[i?"dawn":"night"]).map(([h,g])=>[h,typeof g=="string"?Es(g):g])),n=Rs(11),s=new yn,r=t.L,a=238,o=(h,g)=>Math.sin(h*.07+1.3)*Math.cos(g*.055)*1.6+Math.sin(h*.023-g*.031)*2.2,l=r-66,f=Ps(-80,-56,190,340,2,(h,g)=>{let y=t.near(h,g),M=Math.min(1,Math.max(0,(y.d-6.2)/16)),A=M*M*(3-2*M),R=t.at(y.s),C=(h-y.p[0])*Math.cos(R.yaw)-(g-y.p[1])*Math.sin(R.yaw),L=y.p[2]+C*.09+o(h,g)*A,F=y.p[2]+(Math.max(.6,L)-y.p[2])*A-.02;if(g<a-14)return F;let O=Math.min(1,(g-a+14)/20);return F+(-1-F)*O*O*(3-2*O)}),d=Ls({g:9.8,drag:.02,at:f.at}),p=[],c=h=>h<r*.32?1:h<r*.62?2:3,u=(h,g,y)=>{let M=t.at(h);return{x:M[0]+Math.cos(M.yaw)*g*y,z:M[1]-Math.sin(M.yaw)*g*y,y:M[2],yaw:M.yaw}},m=[{s:82,k:1,d:15},{s:196,k:-1,d:13.5}],S=(h,g,y)=>m.some(M=>M.k===g&&Math.abs(M.s-h)<y);s.land(f,2,(h,g,y)=>y<-.4||t.near(h,g).d<5?null:e.dim);for(let y=0;y<34;y++)for(let M=0;M<22;M++){let A=-120+y*9,R=a-6+M*9,C=[[A,0,R],[A+9,0,R],[A+9,0,R+9],[A,0,R+9]];s.line(C[0],C[1],e.sea,7,.8),(y+M)%2&&s.line(C[0],C[3],e.sea,7,.6)}let v=(h,g,y,M,A,R,C)=>{for(let L=g;L<y;L+=M){if(R&&Math.round(L/M)%2)continue;let F=u(L,h,1),O=u(Math.min(y,L+M),h,1);s.line([F.x,d.at(F.x,F.z)+.05,F.z],[O.x,d.at(O.x,O.z)+.05,O.z],A,0,C)}};v(-3,0,l,3,e.road,0,1.3),v(3,0,l,3,e.road,0,1.3),v(0,0,l,2.4,e.road,1,1.1),v(-4.6,0,l,3,e.dim),v(4.6,0,l,3,e.dim);for(let h of[58,150,262])for(let g=-2;g<=2;g++){let y=[[-1.5,0],[1.5,0],[1.5,1],[-1.5,1]].map(([M,A])=>{let R=u(h+M,g*1.15+A*.55,1);return[R.x,d.at(R.x,R.z)+.05,R.z]});s.poly(y,e.road,!0)}let _=(h,g,y,M,A,R,C)=>{for(let[L,F,O]of[[(U,k)=>h(U,k,M/2+.03),g,0],[(U,k)=>h(U,k,-M/2-.03),g,0],[(U,k)=>h(g/2+.03,k,U),M,1],[(U,k)=>h(-g/2-.03,k,U),M,1]]){let U=Math.max(1,Math.round(A*F/g));for(let k=0;k<R;k++)for(let V=0;V<U;V++){if(n()<.18)continue;let q=-F/2+(V+.5)*F/U,nt=1.1+k*2.7,W=.48,N=1.05;s.poly([L(q-W,nt),L(q+W,nt),L(q+W,nt+N),L(q-W,nt+N)],e.lamp,!0,n()<.8?C:0,1.1),n()<.5&&s.line(L(q,nt),L(q,nt+N),e.lamp,C)}}};function w(h,g,y,M,A){let R=u(h,5.6+M/2+n()*1.4,g),C=Math.min(...[[0,0],[y/2,M/2],[-y/2,M/2],[y/2,-M/2],[-y/2,-M/2]].map(([nt,W])=>d.at(R.x+nt*Math.cos(R.yaw)+W*Math.sin(R.yaw),R.z-nt*Math.sin(R.yaw)+W*Math.cos(R.yaw))))-.2,L=R.yaw-g*Math.PI/2,F=c(h),O=A===2?3+(n()*2|0):2,U=O*2.7+.5+Math.max(0,t.at(h)[2]-C-.4),k=Math.max(0,t.at(h)[2]-C),V=s.box(R.x,C,R.z,y,U,M,L,e.ink),q=(nt,W,N)=>V(nt,W+k,N);if(d.solid({x:R.x,z:R.z,hx:y/2,hz:M/2,yaw:L,y0:C,y1:C+U}),_(q,y,U,M,Math.max(2,Math.round(y/2.6)),O,F),A===2){s.box(R.x,C+U,R.z,y+.3,.5,M+.3,L,e.ink);for(let nt=1;nt<O;nt++){let W=nt*2.7+.35;s.poly([q(-y/2,W,M/2),q(-y/2,W,M/2+.9),q(y/2,W,M/2+.9),q(y/2,W,M/2)],e.ink),s.line(q(-y/2,W+.9,M/2+.9),q(y/2,W+.9,M/2+.9),e.ink);for(let N=0;N<=8;N++)s.line(q(-y/2+N*y/8,W,M/2+.9),q(-y/2+N*y/8,W+.9,M/2+.9),e.dim)}s.tube(R.x,C+U+.5,R.z,.9,.9,1.6,10,e.dim)}else{let W=U+1.5+n(),N=[V(-y/2-.5,U,-M/2-.5),V(y/2+.5,U,-M/2-.5),V(y/2+.5,U,M/2+.5),V(-y/2-.5,U,M/2+.5),V(-y/2-.5,W,0),V(y/2+.5,W,0)];s.quad(N[0],N[1],N[5],N[4]).quad(N[3],N[2],N[5],N[4]).tri(N[0],N[3],N[4]).tri(N[1],N[2],N[5]),s.poly([N[0],N[1],N[2],N[3]],e.ink,!0).line(N[4],N[5],e.ink,0,1.3).line(N[0],N[4],e.ink).line(N[3],N[4],e.ink).line(N[1],N[5],e.ink).line(N[2],N[5],e.ink);for(let G=1;G<7;G++){let B=G/7,J=N[3].map((tt,et)=>tt+(N[2][et]-tt)*B),Y=N[4].map((tt,et)=>tt+(N[5][et]-tt)*B);s.line(J,Y,e.dim)}}if(A===1){let nt=q(-y/2,2.6,M/2),W=q(y/2,2.6,M/2),N=q(y/2,2.1,M/2+1.2),G=q(-y/2,2.1,M/2+1.2);s.quad(nt,W,N,G).poly([nt,W,N,G],e.warm,!0,F,1.2);for(let B=1;B<9;B++)s.line(nt.map((J,Y)=>J+(W[Y]-J)*B/9),G.map((J,Y)=>J+(N[Y]-J)*B/9),e.warm,F);s.poly([q(-y*.32,2.75,M/2+.1),q(y*.32,2.75,M/2+.1),q(y*.32,3.5,M/2+.1),q(-y*.32,3.5,M/2+.1)],e.lamp,!0,F,1.4)}s.poly([q(-.45+y*.3,0,M/2+.04),q(.45+y*.3,0,M/2+.04),q(.45+y*.3,2,M/2+.04),q(-.45+y*.3,2,M/2+.04)],e.ink,!0)}for(let h of[1,-1]){let g=8;for(;g<r-100;){let y=n()<.24?1:n()<.3?2:0,M=y===2?11:7.5+n()*2.5,A=g+M/2;S(A,h,11+M/2)||w(A,h,M,y===2?8:7+n()*1.5,y),g+=M+1.6+n()*3}}let T=null;for(let h=14;h<l-6;h+=27){let g=u(h,4.1,-1),y=d.at(g.x,g.z),M=s.put(g.x,y,g.z,g.yaw);s.tube(g.x,y,g.z,.13,.1,8,6,e.ink),s.line(M(-.9,7.4,0),M(.9,7.4,0),e.ink).line(M(-.7,6.8,0),M(.7,6.8,0),e.ink),d.solid({x:g.x,z:g.z,r:.16,y0:y,y1:y+8,thin:1});let A=[-.8,0,.8].map(R=>M(R,7.45,0));T&&A.forEach((R,C)=>{let L=T[C],F=[];for(let O=0;O<=8;O++){let U=O/8;F.push([L[0]+(R[0]-L[0])*U,L[1]+(R[1]-L[1])*U-Math.sin(U*Math.PI)*.8,L[2]+(R[2]-L[2])*U])}s.poly(F,e.dim)}),T=A}for(let h=6;h<r-4;h+=19){let g=h>l,y=u(h,g?2.7:4,1),M=g?1.4:d.at(y.x,y.z),A=s.put(y.x,M,y.z,y.yaw),R=c(h);s.poly([A(0,0,0),A(0,4.4,0),A(-.5,4.9,0),A(-1.5,4.9,0)],e.ink),s.box(...A(-1.6,4.72,0),.7,.16,.3,y.yaw,e.lamp,{g:R,w:1.6});for(let C of[1.1,2.1]){let L=[];for(let F=0;F<20;F++){let O=F/20*6.283,U=A(-1.6+Math.cos(O)*C,0,Math.sin(O)*C);L.push([U[0],(g?1.4:d.at(U[0],U[2]))+.06,U[2]])}s.poly(L,e.lamp,!0,R,C<2?1.2:.8)}for(let C of[-.35,.35])s.line(A(-1.6+C,4.7,0),A(-1.6+C*5.4,.1,0),e.lamp,R,.6);d.solid({x:y.x,z:y.z,r:.1,y0:M,y1:M+5,thin:1})}for(let h=206;h<l-3;h+=3){let g=u(h,4.9,-1),y=u(h+3,4.9,-1),M=d.at(g.x,g.z),A=d.at(y.x,y.z);s.line([g.x,M+.75,g.z],[y.x,A+.75,y.z],e.ink).line([g.x,M+.5,g.z],[y.x,A+.5,y.z],e.ink).line([g.x,M,g.z],[g.x,M+.75,g.z],e.ink)}let b=(h,g,y)=>{let M=d.at(h,g);s.tube(h,M,g,.16,.1,y*.4,5,e.leaf),s.tube(h,M+y*.32,g,y*.26,y*.34,y*.24,7,e.leaf),s.tube(h,M+y*.56,g,y*.34,y*.1,y*.36,7,e.leaf,{turn:.07})};for(let h=0;h<110;h++){let g=-70+n()*240,y=-40+n()*255,M=t.near(g,y);M.d>19&&M.d<46&&b(g,y,4+n()*3)}{let h=t.at(l-4),g=h[1],y=308,M=(y-g)/2;s.box(60,1.1,(g+y)/2,6.4,.3,y-g,0,e.road),d.solid({x:60,z:(g+y)/2,hx:3.2,hz:(y-g)/2,yaw:0,y0:1,y1:1.4});for(let A=1;A<M;A++)s.line([56.8,1.41,g+A*2],[63.2,1.41,g+A*2],e.dim);for(let A=g+6;A<y;A+=8)for(let R of[57.2,62.8])s.tube(R,-3,A,.22,.22,4.1,6,e.dim);for(let A of[56.9,63.1]){s.line([A,2.3,274],[A,2.3,y],e.ink);for(let R=274;R<y;R+=4)s.line([A,1.4,R],[A,2.3,R],e.ink);d.solid({x:A,z:(274+y)/2,hx:.06,hz:(y-274)/2,yaw:0,y0:1.4,y1:2.3,thin:1})}}{let h=m[0],g=u(h.s,h.d,h.k),y=g.y,M=3,A=g.yaw-h.k*Math.PI/2;s.box(g.x,y-3,g.z,11,3+M,9,A,e.ink),d.solid({x:g.x,z:g.z,hx:5.5,hz:4.5,yaw:A,y0:y-3,y1:y+M});let R=9;for(let F=0;F<R;F++){let O=s.put(g.x,y,g.z,A),U=O(0,0,4.5+.28+(R-1-F)*.56),k=(F+1)*M/(R+1);s.box(U[0],y-1.2,U[2],3.2,1.2+k,.56,A,e.ink),d.solid({x:U[0],z:U[2],hx:1.6,hz:.28,yaw:A,y0:y-1,y1:y+k})}let C=s.put(g.x,y+M,g.z,A);for(let F of[-1.7,1.7]){let O=C(F,0,3.4);s.tube(O[0],O[1],O[2],.16,.14,3.2,6,e.warm,{g:1}),d.solid({x:O[0],z:O[2],r:.18,y0:y,y1:y+6.4,thin:1})}s.box(...C(0,3.2,3.4),4.6,.26,.34,A,e.warm,{g:1}),s.box(...C(0,2.6,3.4),3.6,.16,.24,A,e.warm,{g:1});let L=C(0,0,-1.4);p.push({x:L[0],y:y+M,z:L[2],from:[C(0,0,11.5),C(0,0,4)]});for(let[F,O]of[[-4,-2.8],[4,-2.6]]){let U=C(F,0,O);s.tube(U[0],U[1],U[2],.2,.14,2,5,e.leaf),s.tube(U[0],U[1]+1.6,U[2],1.7,.2,3.4,8,e.leaf)}}{let h=m[1],g=u(h.s,h.d,h.k),y=g.yaw-h.k*Math.PI/2,M=d.at(g.x,g.z),A=s.put(g.x,0,g.z,y);for(let C of[-3.4,3.4]){let L=A(C,0,1.5);s.box(L[0],M-1.5,L[2],.4,4.6,10,y,e.ink),d.solid({x:L[0],z:L[2],hx:.2,hz:5,yaw:y,y0:M-1.5,y1:M+3.1})}{let C=A(0,0,-3.6);s.box(C[0],M-1.5,C[2],7.2,4.6,.4,y,e.ink),d.solid({x:C[0],z:C[2],hx:3.6,hz:.2,yaw:y,y0:M-1.5,y1:M+3.1})}let R=A(0,0,-1.2);p.push({x:R[0],y:d.at(R[0],R[2]),z:R[2],from:[A(0,0,11),A(0,0,5)]});for(let C=0;C<3;C++)for(let L=0;L<6;L++){let F=A(-2.65+L*1.06+C%2*.1,0,4.4);d.box(F[0],d.at(F[0],F[2])+C*.92,F[2],.46,.45,.46,y,{col:e.warm})}}{let h=[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]];h.forEach(([g,y],M)=>{let A=1.15+M%2*.25,R=M===3?2.1:1.15;s.tube(g,-1.6,y,R*1.15,R,1.6+A,8,e.ink),d.solid({x:g,z:y,r:R,y0:-2,y1:A})}),p.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,273],...h.slice(0,3).map(([g,y])=>[g,1.4,y])],back:h.slice(0,3).reverse().map(([g,y])=>[g,1.4,y])}),d.gap=[{x:63.1,z:279,w:1.6}]}d.solids.filter(h=>h.thin&&h.hx===.06&&h.x>60).forEach(h=>{h.z=(281.4+308)/2,h.hz=(308-281.4)/2});for(let[h,g]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[228,1.5],[230,.5]]){let y=u(h,g,1);d.box(y.x,d.at(y.x,y.z),y.z,.2,.36,.2,y.yaw,{cone:1,col:e.warm,kick:.9})}for(let[h,g,y]of[[52,1.6,.3],[141,-1.2,.3],[170,1.4,.36]]){let M=u(h,g,1);d.ball(M.x,d.at(M.x,M.z),M.z,y,{col:e.lamp,bounce:.62,kick:1.1})}for(let[h,g,y]of[[100,2.3,3],[214,-2.2,4]])for(let M=0;M<y;M++){let A=u(h+M%2*1,g,1);d.box(A.x,d.at(A.x,A.z)+(M>>1)*.72,A.z,.38,.35,.38,A.yaw+.1*M,{col:e.ink})}if(i){let h=(g,y)=>[60+g,34+y,460];s.ring(h,30,48,e.warm,5,2.4),s.ring(h,24,48,e.lamp,5,1.4);for(let g=0;g<24;g++){let y=g/24*6.283;s.line(h(Math.cos(y)*35,Math.sin(y)*35),h(Math.cos(y)*(g%2?41:48),Math.sin(y)*(g%2?41:48)),e.lamp,5,1.6)}}else for(let h=0;h<240;h++){let g=n()*6.283,y=.12+n()*1.3,M=300,A=Math.sin(g)*Math.cos(y)*M+40,R=Math.sin(y)*M,C=Math.cos(g)*Math.cos(y)*M+130,L=.5+n()*1.1;s.line([A-L,R,C],[A+L,R,C],e.road,5,1).line([A,R-L,C],[A,R+L,C],e.road,5,1)}let E=u(r-6,0,1),x=u(r-152,0,1);return{mode:"run",P:d,pal:e,W:t,frame:s,lights:i?[]:p,props:d.props,start:i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:17,z:3,yaw:0},gate:i?{x:x.x,y:x.y,z:x.z,yaw:x.yaw,r:2.3}:{x:E.x,y:1.4,z:E.z,yaw:0,r:2.3},water:0,sound:i?"home":"real",bound:h=>{h.x=Math.max(-74,Math.min(184,h.x)),h.z=Math.max(-50,Math.min(330,h.z))},route:(h,g)=>{let y=[],M=Math.sign(g-h)||1;for(let A=h+4*M;(g-A)*M>0;A+=5*M){let R=t.at(A);y.push([R[0],R[2],R[1]])}return y}}}var Yt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f8f5e",dim:"#a9d3b6",road:"#c98b3a",lamp:"#ff7a1a",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",hero:"#23324a"}).map(([i,t])=>[i,Es(t)]));Object.assign(Yt,{fog:.0042,day:1});var Qx=[[0,182],[44,156],[98,122],[136,62],[128,-8],[98,-62],[56,-112],[0,-142],[-62,-126],[-108,-82],[-100,-22],[-132,38],[-94,96],[-38,102],[-12,66],[0,24]],Tr=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),bd=(i,t)=>{let e=Math.hypot(i,t),n=1-Math.min(1,Math.max(0,(e-158)/52));return n*n*(3-2*n)*(7+Tr(i,t,0,8,34,42)+Tr(i,t,-104,-52,26,44)+Tr(i,t,64,-112,13,48)+Tr(i,t,136,62,9,34)+Tr(i,t,-120,60,10,30)+Math.sin(i*.045)*Math.cos(t*.05+1)*2.4+Math.sin(i*.02+t*.027)*2)-3.2};function wd(){let i=wr(Qx),t=[];for(let T=0;T<=64;T++){let b=i.L*T/64,E=i.at(b),x=0;for(let h=-2;h<=2;h++){let g=i.at(b+h*9);x+=bd(g[0],g[1])/5}t.push([E[0],E[1],Math.max(1.3,x)+(T>3&&T<61?Math.max(0,Math.sin(T*.86))*1.5:0)])}let e=wr(t),n=e.L,s=Rs(5),r=new yn,a=Ps(-216,-216,216,216,4,(T,b)=>{let E=e.near(T,b),x=bd(T,b),h=Math.min(1,Math.max(0,(E.d-4.4)/15)),g=h*h*(3-2*h);return E.p[2]+(x-E.p[2])*g}),o=Ls({g:5.2,drag:.01,at:a.at}),l=(T,b)=>{let E=e.at(T);return{x:E[0]+Math.cos(E.yaw)*b,z:E[1]-Math.sin(E.yaw)*b,y:E[2],yaw:E.yaw}},f=(T,b)=>{let E=Math.hypot(T+104,b+52),x=Math.hypot(T-40,b+118),h=Math.hypot(T-132,b-50),g=Math.min(E,x,h);return g>78?null:g===E?Yt.red:g===x?Yt.green:Yt.blue},d=(T,b,E)=>T.map((x,h)=>x+(b[h]-x)*E);r.land(a,1,(T,b,E)=>{if(E<-.5)return null;let x=f(T,b);return x?d(Yt.dim,x,.34):Yt.dim});for(let b=-14;b<14;b++)for(let E=-14;E<14;E++){let x=b*26,h=E*26;Math.hypot(x,h)<176||r.line([x,0,h],[x+26,0,h],Yt.sea,7,.8).line([x,0,h],[x,0,h+26],Yt.sea,7,.6)}for(let T=0;T<n-2;T+=4){for(let b of[-2.7,2.7]){let E=l(T,b),x=l(Math.min(n,T+4),b);r.line([E.x,a.at(E.x,E.z)+.08,E.z],[x.x,a.at(x.x,x.z)+.08,x.z],Yt.road,0,1.5)}if(T%8===0){let b=l(T,0),E=l(T+2.4,0);r.line([b.x,a.at(b.x,b.z)+.08,b.z],[E.x,a.at(E.x,E.z)+.08,E.z],Yt.road,0,1)}}let p=[];for(let T of[118,330,505,742]){let b=l(T,0),E=a.at(b.x,b.z)-.1,x=r.box(b.x,E,b.z,4.4,.12,7,b.yaw,Yt.lamp,{slope:1.75,w:1.5});o.solid({x:b.x,z:b.z,hx:2.2,hz:3.5,yaw:b.yaw,y0:E-1,y1:E+.12,slope:1.75});for(let g=1;g<4;g++){let y=x(0,.16+g*.44,-3.5+g*1.75),M=x(-1.1,.05+(g-.35)*.44,-3.5+(g-.45)*1.75),A=x(1.1,.05+(g-.35)*.44,-3.5+(g-.45)*1.75);r.poly([M,y,A],Yt.lamp,!1,0,1.6)}let h=l(T-24,0);p.push({x:h.x,y:a.at(h.x,h.z)+1.5,z:h.z,yaw:h.yaw,r:2.5})}for(let T of[215,610,880]){let b=l(T,0);p.push({x:b.x,y:a.at(b.x,b.z)+1.5,z:b.z,yaw:b.yaw,r:2.5})}let c=(T,b,E,x,h)=>{r.tube(T,b,E,.22,.16,x*.25,5,h);for(let g=0;g<3;g++)r.tube(T,b+x*(.18+g*.24),E,x*(.27-g*.065),.04,x*.36,7,h,{turn:g*.08})},u=(T,b,E,x,h)=>{r.tube(T,b,E,.24,.14,x*.42,5,Yt.rock),r.tube(T,b+x*.34,E,x*.16,x*.33,x*.2,8,h),r.tube(T,b+x*.54,E,x*.33,x*.27,x*.22,8,h,{turn:.06}),r.tube(T,b+x*.76,E,x*.27,.05,x*.2,8,h)},m=(T,b,E,x)=>{let h=.5+s()*.4,g=.2;r.line([T,b,E],[T,b+h,E],Yt.ink,0,.8);let y=s()*3;for(let M=0;M<3;M++){let A=Math.cos(y+M*1.05)*g,R=Math.sin(y+M*1.05)*g;r.line([T-A,b+h+.05,E-R],[T+A,b+h+.05,E+R],x,0,1.2)}},S=[{x:158,z:34},{x:34,z:-146},{x:-78,z:-52}];for(let T=0;T<520;T++){let b=s()*6.283,E=Math.sqrt(s())*176,x=Math.cos(b)*E,h=Math.sin(b)*E,g=e.near(x,h),y=a.at(x,h);if(g.d<7.5||y<1||S.some(R=>Math.hypot(R.x-x,R.z-h)<11))continue;let M=f(x,h),A=5+s()*5;if(M===Yt.blue){if(s()<.12)u(x,y,h,A*.8,Yt.blue);else for(let R=0;R<4;R++){let C=x+s()*5-2.5,L=h+s()*5-2.5;e.near(C,L).d>3.4&&m(C,a.at(C,L),L,Yt.blue)}continue}if(!M&&s()<.72){s()<.6&&m(x,y,h,[Yt.lamp,Yt.red,Yt.blue][s()*3|0]);continue}M===Yt.red?u(x,y,h,A,Yt.red):c(x,y,h,A*1.2,Yt.green),o.solid({x,z:h,r:.34,y0:y-1,y1:y+A,thin:1})}for(let T=0;T<900;T++){let b=s()*n,E=(3.2+s()*5)*(s()<.5?1:-1),x=l(b,E),h=a.at(x.x,x.z),g=.25+s()*.35;r.line([x.x,h,x.z],[x.x+s()*.3-.15,h+g,x.z+s()*.3-.15],Yt.ink,0,.8)}for(let[T,b,E,x]of[[70,62,40,15],[-60,74,80,20],[-30,58,-60,12],[150,70,-90,18],[-170,66,-20,16]]){let h=[];for(let M=0;M<12;M++){let A=M/12*6.283,R=x*(.8+s()*.35);h.push([T+Math.cos(A)*R,b+s()*1.5,E+Math.sin(A)*R])}let g=[T+2,b-x*1.1,E],y=h.map(M=>[T+(M[0]-T)*.62,b-x*.42-s()*2,E+(M[2]-E)*.62]);h.forEach((M,A)=>{let R=h[(A+1)%12],C=y[A],L=y[(A+1)%12];r.tri([T,b+1,E],M,R).quad(M,R,L,C).tri(C,L,g),r.line(M,R,Yt.ink,5,1.3).line(C,L,Yt.rock,5).line(M,C,Yt.rock,5).line(C,g,Yt.rock,5)});for(let M=0;M<4;M++)c(T+s()*x-x/2,b+.6,E+s()*x-x/2,6,Yt.green)}for(let T=0;T<22;T++){let b=s()*6.283,E=130+s()*170,x=Math.cos(b)*E,h=Math.sin(b)*E,g=66+s()*50,y=16+s()*18,M=[Math.cos(b+1.57),Math.sin(b+1.57)],A=[];for(let R=0;R<=24;R++){let C=R/24*Math.PI,L=.32+.2*Math.abs(Math.sin(C*3.5+T));A.push([x+M[0]*Math.cos(C)*y,g+Math.sin(C)*y*L,h+M[1]*Math.cos(C)*y])}r.poly(A,Yt.cloud,!0,5,1.3)}let v=[[-44,128],[112,96],[-134,-18],[96,-120],[26,60]].map(([T,b])=>{let E=a.at(T,b),x=15;r.tube(T,E,b,1.5,.75,x,8,Yt.ink),r.tube(T,E+x,b,.95,.1,1.5,8,Yt.ink),o.solid({x:T,z:b,r:1.6,y0:E-1,y1:E+x});let h=new yn;for(let g=0;g<4;g++){let y=g*Math.PI/2,M=Math.cos(y),A=Math.sin(y),R=(C,L)=>[C*M-L*A,C*A+L*M,0];h.line(R(0,0),R(0,8),Yt.lamp,0,1.4).poly([R(0,1.5),R(1.7,1.5),R(1.7,8),R(0,8)],Yt.lamp);for(let C=1;C<6;C++)h.line(R(0,1.5+C*1.08),R(1.7,1.5+C*1.08),Yt.lamp,0,.7)}return{frame:h,x:T,y:E+x-.4,z:b+1.6,yaw:0}}),_=S.map(({x:T,z:b},E)=>{let x=e.near(T,b),h=a.at(T,b),g=x.p,y=[Yt.blue,Yt.green,Yt.red][E],M=[];for(let A=0;A<=10;A++){let R=A/10,C=g[0]+(T-g[0])*R,L=g[1]+(b-g[1])*R;M.push([C,a.at(C,L)+.1,L])}for(let A=0;A<10;A+=1)r.line(M[A],M[A].map((R,C)=>R+(M[A+1][C]-R)*.5),y,0,2);for(let A=0;A<8;A++){let R=A/8*6.283,C=T+Math.cos(R)*5.4,L=b+Math.sin(R)*5.4,F=a.at(C,L);e.near(C,L).d<4||(r.box(C,F-.5,L,.8,2.6+A%2*.9,.6,-R,Yt.rock,{g:E+1}),o.solid({x:C,z:L,r:.5,y0:F-1,y1:F+2.5,thin:1}))}return{x:T,y:h,z:b,s:x.s,col:y,from:[[g[0],g[2],g[1]]],back:[[g[0],g[2],g[1]]]}});for(let T=0;T<16;T++){let b=l(60+T*52,(s()<.5?-1:1)*(.8+s()*1.4));o.ball(b.x,a.at(b.x,b.z),b.z,.45+s()*.25,{col:[Yt.red,Yt.green,Yt.blue][T%3],bounce:.75,kick:1.3,drag:.35})}let w=l(n-3,0);return{mode:"bike",P:o,pal:Yt,W:e,frame:r,lights:_,props:o.props,rings:p,mills:v,start:{x:0,y:a.at(0,180),z:180,yaw:e.at(2).yaw},gate:{x:w.x,y:a.at(w.x,w.z),z:w.z,yaw:w.yaw,r:3.4},water:0,sound:"tria",bound:T=>{let b=Math.hypot(T.x,T.z);b>186&&(T.x*=186/b,T.z*=186/b)},route:(T,b)=>{let E=[],x=Math.sign(b-T)||1;for(let h=T+8*x;(b-h)*x>0;h+=8*x){let g=e.at(h);E.push([g[0],g[2],g[1]])}return E}}}var me=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#5fc6ec",dim:"#1f5f8c",road:"#8fe6ff",lamp:"#ffe08a",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#3f86b4",hero:"#eafcff"}).map(([i,t])=>[i,Es(t)]));Object.assign(me,{fog:.021,day:0});function Td(){let i=Rs(23),t=new yn,e=new yn,n=Ps(-96,-96,96,96,4,(c,u)=>{let m=Math.hypot(c,u);return-44+Math.max(0,m-52)**1.35*.17+Math.sin(c*.09)*Math.cos(u*.08)*2.4+Math.sin(c*.031+u*.043)*3}),s=Ls({g:-.25,drag:1.6,at:n.at}),r=n.at;t.land(n,1,()=>me.dim);for(let u=-12;u<12;u++)for(let m=-12;m<12;m++){let S=u*9,v=m*9,_=Math.sin(u*3.1+m*1.7)*3;t.line([S+_,0,v],[S+9,0,v+_],me.road,7,.9).line([S+_,0,v],[S,0,v+9],me.ink,7,.7)}let a=(c,u,m,S,v)=>{let _=Math.cos(S),w=Math.sin(S),T=Math.cos(v),b=Math.sin(v);return(E,x,h)=>{let g=E*T-x*b,y=E*b+x*T;return[c+g*_+h*w,u+y,m-g*w+h*_]}},o=(c,u,m,S,v,_,w)=>{let T=a(c,r(c,u)-1.4,u,m,S),b=[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]].map(([x,h,g])=>T(x*v/2,h*w,g*_/2)),E=[T(-v/2,w*1.45,0),T(v/2,w*1.45,0)];for(let x of[[0,1,5,4],[1,2,6,5],[3,0,4,7]])t.quad(...x.map(h=>b[h]));t.quad(b[4],b[5],E[1],E[0]),t.poly([b[0],b[1],b[2],b[3]],me.rock,!0).poly([b[4],b[5],b[6],b[7]],me.ink,!0).line(E[0],E[1],me.ink);for(let[x,h]of[[0,4],[1,5],[2,6],[3,7]])t.line(b[x],b[h],me.ink);for(let[x,h]of[[4,0],[7,0],[5,1],[6,1]])t.line(b[x],E[h],me.ink);for(let x=0;x<3;x++){let h=-v/3+x*v/3;t.poly([T(h-.5,w*.4,-_/2-.05),T(h+.5,w*.4,-_/2-.05),T(h+.5,w*.72,-_/2-.05),T(h-.5,w*.72,-_/2-.05)],me.lamp,!0,1+x%3)}s.solid({x:c,z:u,hx:v/2,hz:_/2,yaw:m,y0:-60,y1:r(c,u)+w*1.1})};for(let[c,u,m,S,v,_,w]of[[-44,12,.6,.16,9,7,6],[-18,30,2.1,-.2,8,7,6],[44,-8,4,.12,10,8,8],[20,-40,1.2,-.14,8,7,5.5],[12,44,5.1,.24,9,7,6]])o(c,u,m,S,v,_,w);let l=(c,u,m,S)=>{let v=a(c,r(c,u)-.5,u,m,S);t.poly([v(0,0,0),v(0,6,0),v(.5,6.7,0),v(1.8,6.7,0)],me.ink),t.poly([v(1.4,6.6,-.3),v(2.2,6.6,-.3),v(2.2,6.6,.3),v(1.4,6.6,.3)],me.lamp,!0,1+(c>0?1:0),1.6);for(let _ of[1,1.8,2.6])t.line(v(1.8,6.5,0),v(_*1.4-.6,1,0),me.lamp,1+(c>0?1:0),.5)};for(let c of[[-30,2,.4,.2],[-8,-10,2.8,-.14],[28,12,1.2,.26],[36,30,5.2,-.2],[-34,-34,3.3,.1],[4,22,.2,.3]])l(...c);for(let c=0;c<46;c++){let u=i()*6.283,m=14+i()*62,S=Math.cos(u)*m,v=Math.sin(u)*m,_=r(S,v)-1,w=2+i()*7,T=1.4+i()*3;t.tube(S,_,v,T,T*.55,w,6,me.rock,{turn:i()}),t.tube(S,_+w,v,T*.55,.1,w*.25,6,me.rock),T>2&&s.solid({x:S,z:v,r:T*.7,y0:-70,y1:_+w})}let f=[{x:-40,y:-34,z:-22},{x:40,y:-37,z:24},{x:-14,y:-13,z:52}];{let c=f[0];for(let u=0;u<4;u++){let m=5+u*.3,S=c.x+3+u*4.5;for(let v of[0,.7])t.ring((_,w)=>[S+v,c.y+w-.5,c.z+_],m,12,me.ink,u<2?1:0,1.3);for(let v=0;v<12;v++){let _=v/12*6.283,w=Math.cos(_)*m,T=Math.sin(_)*m;t.line([S,c.y+T-.5,c.z+w],[S+.7,c.y+T-.5,c.z+w],me.ink)}}}let d=(c,u,m)=>{let S=r(c,u),v=[c,S,u],_=Math.ceil(m/1.6);for(let w=1;w<=_;w++){let T=[c+Math.sin(w*.9+c)*.25,S+w*m/_,u+Math.cos(w*.7+u)*.25];if(e.line(v,T,me.weed,6,1.1),w<_){let b=w%2?1:-1;e.line(T,[T[0]+.75*b,T[1]+.65,T[2]+.3*b],me.weed,6,1),e.line([T[0]+.75*b,T[1]+.65,T[2]+.3*b],[T[0]+.1,T[1]+.9,T[2]],me.weed,6,.8)}v=T}};for(let c=0;c<150;c++){let u=c<80,m=i()*6.283,S=u?5+i()*17:10+i()*58,v=(u?f[1].x:0)+Math.cos(m)*S,_=(u?f[1].z:0)+Math.sin(m)*S;Math.hypot(v,_)<74&&d(v,_,u?9+i()*11:4+i()*9)}for(let c=0;c<26;c++){let u=i()*6.283,m=8+i()*44,S=Math.cos(u)*m,v=Math.sin(u)*m,_=Math.max(r(S,v)+3,-34+i()*26),w=.25+i()*.3;s.box(S,_,v,w,w*1.2,w,i()*3,{col:c%3?me.lamp:me.ink,g:0,never:1,drag:.4,kick:.6})}let p=f.map((c,u)=>Object.assign({col:[me.road,me.weed,me.jelly][u],float:1,from:u?[[c.x*.55,c.y+9,c.z*.55]]:[[-12,-26,-22],[-22,-33,-22]],back:u===0?[[-20,-30,-22]]:[[c.x*.7,c.y+10,c.z*.7]]},c));return{mode:"swim",P:s,pal:me,frame:t,weed:e,lights:p,props:s.props,jelly:Array.from({length:20},(c,u)=>{let m=u<13,S=i()*6.283,v=m?4+i()*12:20+i()*36;return{x:(m?f[2].x:0)+Math.cos(S)*v,y:(m?f[2].y:-20)-5+i()*11,z:(m?f[2].z:0)+Math.sin(S)*v,r:.7+i()*1.2,p:i()*6}}),whale:{r:46,y:-17},fish:Array.from({length:5},(c,u)=>({n:22,r:12+u*7,y:-14-u*4.6,a:u*1.4,v:.1+.03*u})),start:{x:0,y:-7,z:-50,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,bound:c=>{let u=Math.hypot(c.x,c.z);u>72&&(c.x*=72/u,c.z*=72/u),c.y=Math.min(-.9,Math.max(r(c.x,c.z)+.9,c.y))}}}var Ad=["real","tria","athlon","home"],Ed={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},t_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Rd=i=>Ad[i.i],Xc=i=>i.lit.length>=Ed[Rd(i)].lights;function Cd(i,t){return i.done||i.lit.includes(t)||t<0||t>=Ed[Rd(i)].lights?!1:(i.lit.push(t),!0)}var Id=i=>Object.assign(t_(),{i:Math.max(0,Ad.indexOf(i))});var Ri=(i,t,e)=>Math.max(t,Math.min(e,i)),Ar=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},e_={real:()=>Wc(!1),tria:wd,athlon:Td,home:()=>Wc(!0)},n_={run:1.9,bike:3.4,swim:3};function Pd(i){let t=e_[i](),e=t.start;return{k:i,w:t,ev:[],t:0,over:!1,b:{mode:t.mode,x:e.x,y:e.y,z:e.z,yaw:e.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,gvy:0,boost:0,cool:0,safe:[e.x,e.y,e.z],safeT:0,water:0}}}var pn=(i,t,e)=>i.ev.push({type:t,v:e});function qc(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function Ld(i,t){let e=i.b,n=i.w;!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3&&(pn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1)}function i_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));qc(n,t,e),n.warm=Ri(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let a=5.4+1.3*n.warm,o=t.x*a-n.vx,l=t.z*a-n.vz,f=Math.hypot(o,l),d=f?Math.min(1,(n.air?7:22)*e/f):0;n.vx+=o*d,n.vz+=l*d,n.coy=n.air?n.coy-e:.12,n.buf>0&&n.coy>0&&(n.vy=4.8,n.air=!0,n.buf=n.coy=0,pn(i,"jump")),n.air&&n.vy>1.6&&!t.hold&&(n.vy-=14*e);let p=n.x,c=n.z;n.x+=n.vx*e,n.z+=n.vz*e;let u=s.push(n,.32,1.7);if(u){let b=n.vx*u[0]+n.vz*u[1];b<0&&(n.vx-=b*u[0],n.vz-=b*u[1])}i.w.bound(n);let m=s.floor(n.x,n.z,n.y);n.air?(n.vy-=s.g*e,n.y+=n.vy*e,n.vy<=0&&n.y<=m&&(pn(i,"land",-n.vy),n.y=m,n.vy=0,n.air=!1)):m<n.y-.5?(n.air=!0,n.vy=0):n.y+=(m-n.y)*Math.min(1,e*24);let S=Math.hypot(n.vx,n.vz),v=Math.hypot(n.x-p,n.z-c)/e;n.acc+=((S-n.v)/e-n.acc)*Math.min(1,e*8),n.v=Math.min(S,v+.5);let _=n.yaw;S>.3&&(n.yaw+=Ar(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*12)),n.bank+=(Ri(Ar(_,n.yaw)/e*S*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let w=Math.sin(n.yaw),T=Math.cos(n.yaw);n.slope+=((s.at(n.x+w,n.z+T)-s.at(n.x-w,n.z-T))/2-n.slope)*Math.min(1,e*6),Ld(i,e)}function s_(i,t,e){let n=i.b,s=i.w,r=s.P,a=Math.min(1,Math.hypot(t.x,t.z));qc(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let o=0,l=0;if(a>.1){o=Ar(n.yaw,Math.atan2(t.x,t.z));let w=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),T=Ri(o*5,-w,w)*e;n.yaw+=T,l=T/e*n.v*.055}n.bank+=(Ri(l,-.55,.55)-n.bank)*Math.min(1,e*7);let f=n.boost>0?15:10.5,d=a*f*(Math.abs(o)>1.2?.35:1);n.coast=a<.1,n.air||(n.v+=Ri(d-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5)*e)-n.slope*r.g*.32*e,n.v=Ri(n.v,0,18)),n.buf>0&&!n.air&&(n.vy=3.6+Math.max(0,n.gvy*.6),n.air=!0,n.buf=0,pn(i,"jump"));let p=Math.sin(n.yaw),c=Math.cos(n.yaw),u=n.x,m=n.z;if(n.vx=p*n.v,n.vz=c*n.v,n.x+=n.vx*e,n.z+=n.vz*e,r.push(n,.5,1.6)){let w=Math.hypot(n.x-u,n.z-m)/e;w<n.v*.6&&(n.v>5&&pn(i,"bump",n.v),n.v=Math.max(1.2,w))}s.bound(n);let S=r.floor(n.x,n.z,n.y);if(n.air)n.vy-=r.g*e,n.y+=n.vy*e,n.y<=S&&(pn(i,"land",Math.max(0,-n.vy)),n.y=S,n.air=!1,n.gvy=0);else{let w=(S-n.y)/e;S<n.y-.35||n.gvy>.9&&n.gvy-w>2.6?(n.air=!0,n.vy=Math.max(0,n.gvy),n.y+=n.vy*e):(n.gvy+=(w-n.gvy)*Math.min(1,e*14),n.y=S)}let v=(r.floor(n.x+p*.6,n.z+c*.6,n.y)-r.floor(n.x-p*.6,n.z-c*.6,n.y))/1.2;n.slope+=((n.air?0:Ri(v,-1,1))-n.slope)*Math.min(1,e*9);let _=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(_-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(w=>{n.boost<1&&Math.hypot(w.x-n.x,w.z-n.z)<w.r+.6&&Math.abs(n.y+.8-w.y)<w.r&&(n.boost=1.6,w.hit=i.t,pn(i,"ring",w))}),Ld(i,e)}function r_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.y||0,t.z));if(qc(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0,n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let p=Math.cos(n.pitch),c=r>.1?[t.x/r,(t.y||0)/r,t.z/r]:[Math.sin(n.yaw)*p,Math.sin(n.pitch),Math.cos(n.yaw)*p];n.vx+=c[0]*4.2,n.vy+=c[1]*4.2,n.vz+=c[2]*4.2,pn(i,"swish")}let a=1-Math.exp(-e*(r>.1?1.9:.9)),o=3.7;n.vx+=(t.x*o-n.vx)*a,n.vy+=((t.y||0)*o+(r>.1?0:.12)-n.vy)*a,n.vz+=(t.z*o-n.vz)*a,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let l={x:n.x,y:n.y-.5,z:n.z};s.push(l,.5,1,.1)&&(n.x=l.x,n.z=l.z);let f=s.floor(n.x,n.z,n.y-.7,.5)+.7;n.y<f&&(n.y=f,n.vy=Math.max(0,n.vy)),i.w.bound(n);let d=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(d,n.vy),d>.25){let p=n.yaw;n.yaw+=Ar(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Ri(Ar(p,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,d)):0)-n.pitch)*Math.min(1,e*4)}var a_={run:i_,bike:s_,swim:r_};function Dd(i,t,e,n){if(i.over)return;let s=i.b,r=i.w;i.t+=n,a_[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n);let a=s.mode==="swim"?.7:0,o=r.P.step(n,{x:s.x,y:s.y-a,z:s.z,vx:s.vx,vy:s.air||a?s.vy:0,vz:s.vz,r:s.mode==="bike"?.5:.38,tall:a?1.3:1.7});o&&pn(i,"bump",o),r.lights.forEach((d,p)=>{if(t.lit.includes(p))return;(d.float?Math.hypot(d.x-s.x,d.y-s.y,d.z-s.z):Math.abs(d.y-s.y)<2.5?Math.hypot(d.x-s.x,d.z-s.z):99)<n_[s.mode]&&Cd(t,p)&&(s.joy=2.5,pn(i,"light",p),Xc(t)&&pn(i,"open"))});let l=r.gate,f=Math.hypot(l.x-s.x,l.up?l.y-s.y:0,l.z-s.z);f<l.r*.9&&Math.abs(l.y-s.y)<4?Xc(t)?(i.over=!0,pn(i,"gate")):i.near||(i.near=!0,pn(i,"shut",r.lights.length-t.lit.length)):f>l.r+3&&(i.near=!1)}function Nd(i,t){let e=null,n=1e9;i.w.lights.forEach((r,a)=>{if(t.lit.includes(a))return;let o=Math.hypot(r.x-i.b.x,r.z-i.b.z);o<n&&(n=o,e={x:r.x,y:r.y+(r.float?0:1.2),z:r.z,n:a})});let s=i.w.gate;return e||{x:s.x,y:s.y+(s.up?0:1.6),z:s.z,n:-1}}var o_={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Yc={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Ud(){let i=null,t,e,n=null,s=!0,r="",a=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let c=i.createDynamicsCompressor();t.connect(c),c.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let u=e.getChannelData(0),m=0;for(let S=0;S<u.length;S++)m=m*.6+(Math.random()*2-1)*.4,u[S]=m}i.resume()}catch{i=null}},o=()=>{if(n){let c=n;n=null,c.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>c.all.forEach(u=>{try{u.stop()}catch{}}),2500)}},l=c=>{if(r=c,!i||!s)return;o();let u=i.createGain(),m=i.currentTime,S=[];u.gain.value=0,u.gain.setTargetAtTime(1,m,1.6),u.connect(t);let v=i.createBiquadFilter();v.type="lowpass",v.frequency.value=c==="athlon"?520:1300,v.connect(u),o_[c].forEach((b,E)=>{for(let x of[-3,4]){let h=i.createOscillator(),g=i.createGain(),y=i.createOscillator(),M=i.createGain();h.type=E?"triangle":"sine",h.frequency.value=b/(E?1:2),h.detune.value=x,g.gain.value=.017,y.frequency.value=.05+E*.023+(x>0?.011:0),M.gain.value=.013,y.connect(M),M.connect(g.gain),h.connect(g),g.connect(v),h.start(),y.start(),S.push(h,y)}});let _=i.createBufferSource(),w=i.createBiquadFilter(),T=i.createGain();_.buffer=e,_.loop=!0,w.type="lowpass",w.frequency.value=Yc[c][0],T.gain.value=Yc[c][1],_.connect(w),w.connect(T),T.connect(u),_.start(),S.push(_),n={g:u,all:S,n:T,f:w,k:c}},f=(c,u,m,S,v)=>{let _=i.currentTime+u,w=i.createOscillator(),T=i.createGain();w.type=v||"sine",w.frequency.value=c,T.gain.setValueAtTime(0,_),T.gain.linearRampToValueAtTime(S,_+.012),T.gain.exponentialRampToValueAtTime(1e-4,_+m),w.connect(T),T.connect(t),w.start(_),w.stop(_+m+.05)},d=(c,u,m,S)=>{let v=i.currentTime,_=i.createBufferSource(),w=i.createBiquadFilter(),T=i.createGain();_.buffer=e,_.playbackRate.value=.8+Math.random()*.4,w.type="bandpass",w.frequency.value=c,w.Q.value=S||.8,T.gain.setValueAtTime(m,v),T.gain.exponentialRampToValueAtTime(1e-4,v+u),_.connect(w),w.connect(T),T.connect(t),_.start(v,Math.random()),_.stop(v+u)},p=()=>i&&s&&i.state==="running";return{start:a,world:l,stop:o,get on(){return s},set(c){s=c,c?(a(),r&&l(r)):i&&(o(),i.suspend())},hide(c){i&&(c?i.suspend():s&&i.resume())},speed(c){p()&&n&&n.n.gain.setTargetAtTime(Yc[n.k][1]*(1+c*.32),i.currentTime,.2)},step(c){p()&&d(170+Math.random()*60,.09,.1+c*.025,1.1)},jump(){p()&&d(520,.22,.1)},land(c){p()&&d(110,.2,Math.min(.5,.12+c*.04),.9)},bump(c){p()&&d(260+Math.random()*200,.12,Math.min(.4,.1+c*.04),2)},swish(){p()&&d(380,.7,.22,.5)},ring(){p()&&(d(1400,.7,.2,.6),f(587,0,.6,.06),f(880,.07,.7,.06))},lamp(c){if(!p())return;let u=[523.3,659.3,784,1046.5,1318.5];for(let m=0;m<=c+1;m++)f(u[m],m*.11,1.5,.12),f(u[m]*2,m*.11,.7,.03)},gate(){p()&&[261.6,392,523.3,659.3,784,1046.5].forEach((c,u)=>f(c,u*.09,2.2,.08,"triangle"))}}}var se=i=>document.getElementById(i),Bd="triathlon-worlds-v1",Zc=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,l_=i=>Math.atan2(Math.sin(i),Math.cos(i)),nh={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},zd={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF"},c_={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},Kc=new URLSearchParams(location.search),oi=nd(),Ne=Ud(),be={world:"real",who:"rina",sound:!0};try{Object.assign(be,JSON.parse(localStorage.getItem(Bd))||{})}catch{}Kc.get("world")&&(be.world=Kc.get("world"));nh[be.world]||(be.world="real");zd[be.who]||(be.who="rina");var kd=()=>{try{localStorage.setItem(Bd,JSON.stringify(be))}catch{}},li=null,Vd=null,Ie=null,qn=null,nl=null,mn="load",il=0,Jc=0,jc=0,Fd={},Er=(i,t)=>{se("say").textContent=i,se("say").style.opacity=1,jc=t||3},ih=()=>{for(let[i,t]of[["worlds","world"],["who","who"]])for(let e of se(i).children)e.setAttribute("aria-pressed",e.dataset.v===be[t]);se("snd").textContent=be.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057"};function h_(i){let t=document.documentElement;t.style.setProperty("--bg",Zc(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Zc(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Zc(i.bg)}function sh(){qn=Id(be.world),Ie=Pd(be.world),li.reset(),li.world(Ie),h_(Ie.w.pal),oi.reset(Ie.b),se("dots").innerHTML=Ie.w.lights.map(()=>"<i></i>").join(""),Hd()}function Gd(){nl=Fd[be.who]||(Fd[be.who]=Vd.make(be.who)),li.setHero(nl)}var Hd=()=>{[...se("dots").children].forEach((i,t)=>{i.className=t<qn.lit.length?"on":""}),se("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${qn.lit.length} / ${Ie.w.lights.length}`)},rh=sd({canvas:se("cv"),stick:se("stick"),button:se("act"),on:()=>mn==="play",look:(i,t)=>oi.look(i,t)});function Wd(){be.sound&&(Ne.start(),Ne.world(Ie.w.sound)),mn="play",document.body.className="play",se("top").hidden=!0;for(let i of["bar","near","act"])se(i).hidden=!1;se("act").textContent=nh[be.world][2],document.activeElement.blur(),oi.reset(Ie.b),Er(c_[Ie.b.mode][matchMedia("(pointer:coarse)").matches?1:0],7)}function sl(i){mn="top",rh.calm(),document.body.className="",se("top").hidden=!1;for(let t of["bar","near","act"])se(t).hidden=!0;se("say").style.opacity=0,se("lead").textContent=i||se("lead").dataset.v,Ne.stop&&Ne.on&&u_(),sh(),se("go").focus({preventScroll:!0})}var u_=()=>{try{Ne.stop()}catch{}},Od={light:i=>{Hd(),Ne.lamp(qn.lit.length),qn.lit.length<Ie.w.lights.length&&Er(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u3042\u3068${Ie.w.lights.length-qn.lit.length}\u3064`)},open:()=>Er("\u706F\u304C3\u3064\u3068\u3082\u3063\u305F\u3002\u9580\u304C\u958B\u3044\u305F",5),shut:i=>Er(`\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u304C\u3042\u3068${i}\u3064`),splash:()=>{Ne.swish(),Er("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Ne.jump(),land:i=>Ne.land(i),bump:i=>Ne.bump(i),swish:()=>Ne.swish(),ring:()=>Ne.ring(),gate:()=>{Ne.gate(),mn="end",setTimeout(()=>sl("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}};function Qc(i){il+=i;let t=Ie.b;if(mn==="play"){let e=rh.read();t.mode!=="swim"&&e.qe&&oi.look(-e.qe*1.9*i,0),Dd(Ie,qn,oi.steer(e,t.mode),i),oi.step(t,e,i);for(let n of Ie.ev.splice(0))Od[n.type]&&Od[n.type](n.v);Ne.speed(t.v)}nl.set({...t,joy:t.joy>0},il,i),mn==="play"&&nl.hit&&t.mode==="run"&&!t.air&&Ne.step(t.v),jc>0&&(jc-=i)<=0&&(se("say").style.opacity=0)}function th(i){if(oi.place(li.cam,Ie,i,mn==="top",il),li.draw(Ie,qn,il,i),mn!=="play")return;let t=Nd(Ie,qn),e=Ie.b,n=Math.hypot(t.x-e.x,t.z-e.z,e.mode==="swim"?t.y-e.y:0),s=e.mode==="swim"&&Math.abs(t.y-e.y)>4?t.y>e.y?"\uFF08\u4E0A\u306E\u307B\u3046\uFF09":"\uFF08\u4E0B\u306E\u307B\u3046\uFF09":"";se("dist").textContent=`${t.n<0?"\u9580":"\u706F"}\u307E\u3067 ${Math.round(n)}m${s}`,se("arw").setAttribute("transform",`rotate(${(-l_(Math.atan2(t.x-e.x,t.z-e.z)-oi.yaw)*57.2958).toFixed(1)})`)}var eh=2,el=0,$c=0,ah=()=>li.size(innerWidth,innerHeight,eh);function Xd(i){requestAnimationFrame(Xd);let t=i-Jc,e=Math.min(.05,t/1e3);Jc=i,!(document.hidden||!Ie)&&(++$c>40&&t<300&&(el+=(t-el)*.04,el>30&&eh>.8&&$c>100&&(eh-=.4,$c=0,el=0,ah())),Qc(e),th(e))}se("worlds").innerHTML=Object.entries(nh).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");se("who").innerHTML=Object.entries(zd).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");se("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||mn!=="top")return;let e=t.parentNode.id==="who"?"who":"world";be[e]!==t.dataset.v&&(be[e]=t.dataset.v,kd(),ih(),e==="who"?Gd():sh())});se("go").addEventListener("click",()=>{mn==="top"&&Wd()});se("back").addEventListener("click",()=>sl());se("snd").addEventListener("click",()=>{be.sound=!be.sound,kd(),ih(),Ne.set(be.sound),be.sound&&Ne.world(Ie.w.sound),se("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&mn==="play"&&sl()});addEventListener("resize",()=>li&&ah());document.addEventListener("visibilitychange",()=>Ne.hide(document.hidden));(async()=>{ih();try{li=ed(se("cv"))}catch{se("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{Vd=await Sd("frame.bin?v=1")}catch(i){se("go").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}be.sound||Ne.set(!1),ah(),sh(),Gd(),mn="top",se("go").disabled=!1,se("go").textContent="\u3053\u306E\u4E16\u754C\u3078\u5165\u308B",window.__tri={V:li,C:oi,inp:rh,tick:Qc,draw:th,play:Wd,title:sl,snd:Ne,get G(){return Ie},get S(){return qn},get mode(){return mn}},Kc.has("still")?(Qc(1/60),th(1/60)):requestAnimationFrame(i=>{Jc=i,Xd(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
