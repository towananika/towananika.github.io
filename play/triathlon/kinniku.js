(()=>{var Ld=Object.create;var yh=Object.defineProperty;var Id=Object.getOwnPropertyDescriptor;var Pd=Object.getOwnPropertyNames;var Dd=Object.getPrototypeOf,Fd=Object.prototype.hasOwnProperty;var _h=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var fn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Bd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Pd(t))!Fd.call(i,s)&&s!==e&&yh(i,s,{get:()=>t[s],enumerable:!(n=Id(t,s))||n.enumerable});return i};var dn=(i,t,e)=>(e=i!=null?Ld(Dd(i)):{},Bd(t||!i||!i.__esModule?yh(e,"default",{value:i,enumerable:!0}):e,i));var Do=fn((JM,Po)=>{(function(i){"use strict";let t=(u,p,v)=>u.map((A,m)=>A+p[m]*(v??1)),e=(u,p)=>u.map((v,A)=>v-p[A]),n=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],a=(u,p,v)=>u.map((A,m)=>A+(p[m]-A)*v),o=(u,p,v)=>u+(p-u)*v,c=(u,p,v)=>Math.max(p,Math.min(v,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function f(u,p,v){let A=s(a(p,s(t(u,p,.42)),v)),m=n(A,u),h=c(m,-.342,.588),y=s(r(u,[1,0,0])),S=e(A,u.map(b=>b*m)),M=n(S,y)>.02?s(S):y;return s(t(M.map(b=>b*Math.sqrt(1-h*h)),u,h))}function g(u,p){let v=u.q,A=s(v.sp),m=(L,E,P)=>{let U=[Math.cos(E),P||0,-Math.sin(E)],Z=n(L,U);return s(e(U,[L[0]*Z,L[1]*Z,L[2]*Z]))},h=s([Math.cos(v.pt||0),v.pdrop||0,-Math.sin(v.pt||0)]),y=m(A,v.pt||0,(v.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,A,l.lo);let M=s(v.ch),b=m(M,v.tw||0,-(v.pdrop||0)*.5),x=r(b,M),d=s(v.hd);S.che=t(S.wai,M,l.up),S.nec=t(t(S.che,s(a(M,d,.4)),l.neck),x,.008),S.hea=t(t(S.nec,d,l.head*.92),[0,0,1],.012);for(let[L,E]of[["L",1],["R",-1]]){let P=v["g"+L]||0,U=s(v["a"+L]),Z=Math.max(0,U[1]+.25);S["sh"+L]=t(t(t(S.che,b,(l.sh-Z*.022)*E),M,-.034+Z*.05+(v.br||0)*.02),x,P),S["el"+L]=t(S["sh"+L],U,l.ua);let X=s(v["f"+L]);S["wr"+L]=t(S["el"+L],X,l.fa),S["fd"+L]=X,S["ha"+L]=t(S["wr"+L],X,.075),S["hi"+L]=t(t(S.pel,h,l.hip*E),A,-.03);let I=s(v["t"+L]),j=s(v["s"+L]);S["kn"+L]=t(S["hi"+L],I,l.thigh),S["an"+L]=t(S["kn"+L],j,l.shin);let tt=v["p"+L],it=v["y"+L]||0,q=[Math.sin(it),0,Math.cos(it)],nt=s(e(q,[j[0]*n(q,j)*.3,j[1]*n(q,j)*.3,j[2]*n(q,j)*.3])),Q=v["d"+L]?s(v["d"+L]):f(j,q,c(tt,0,1)),et=s(r([1,0,0],Q));!v["d"+L]&&et[1]>0&&Math.abs(et[1])>.02&&tt<.2&&et.forEach((gt,ht)=>et[ht]=-gt);let ct=n(et,j)<0?et.map(gt=>-gt):et;S["fw"+L]=Q,S["so"+L]=ct,S["tw"+L]=v["e"+L]?s(v["e"+L]):s(t(Q,ct,-.62*c(tt,0,1)*(j[2]<-.1&&j[1]<-.5?1:.25))),S["he"+L]=t(t(S["an"+L],Q,-.052),ct,l.ank),S["ba"+L]=t(t(S["an"+L],Q,.098),ct,l.ank),S["to"+L]=t(S["ba"+L],S["tw"+L],.062),S["b0"+L]=S["he"+L],S["b1"+L]=t(S["ba"+L],ct,.004),S["b2"+L]=S["to"+L]}let _=9;for(let L of["b0L","b1L","b2L","b0R","b1R","b2R"])_=Math.min(_,S[L][1]);u.lo!=null&&(_=u.lo);let R=v.w>=0?o(S.anL[2],S.anR[2],v.w):0,C=Math.cos(u.yaw),D=Math.sin(u.yaw),H=Math.cos(u.bank||0),O=Math.sin(u.bank||0),Y=L=>{let E=L[1]-_,P=L[0]*H-E*O,U=L[0]*O+E*H,Z=L[2]-R;return[P*C+Z*D+p[0],U,-P*D+Z*C+p[2]]},F=Y([0,0,0]),k=L=>e(Y(L),F),z={},N=/^(so|fw|tw|fd)[LR]$/;for(let L in S)z[L]=N.test(L)?k(S[L]):Y(S[L]);z.low=_,z.up=k(A),z.left=k(y),z.cu=k(M),z.cl=k(b),z.cf=k(x),z.pf=k(r(y,A)),z.hu=k(d);let G=v.hy||0,V=[Math.sin(G),0,Math.cos(G)],K=n(d,V);return z.hf=k(s(e(V,d.map(L=>L*K)))),z.bodyL=k([1,0,0]),z.ground=[p[0],0,p[2]],z}i.LightJoints={L:l,joints:g},typeof Po<"u"&&Po.exports&&(Po.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var lf=fn((jM,Fo)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof _h<"u"&&Do();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,f=o||0,g=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*f],br:.25*f});return n.joints({q:g,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Fo<"u"&&Fo.exports&&(Fo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var cf=fn((ZM,Bo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,f=.062,g=(E,P,U)=>Math.max(P,Math.min(U,E)),u=(E,P,U)=>E+(P-E)*U,p=E=>(E=g(E,0,1),E*E*(3-2*E)),v=E=>(E%1+1)%1,A=E=>{let P=Math.hypot(...E)||1;return E.map(U=>U/P)},m=(E,P,U)=>A(E.map((Z,X)=>u(Z,P[X],U)));function h(E,P){let U=0;for(;U<E.length-2&&E[U+1][0]<=P;)U++;let Z=E[U],X=E[U+1],I=E[U-1]||[2*Z[0]-X[0],Z[1]],j=E[U+2]||[2*X[0]-Z[0],X[1]],tt=X[0]-Z[0],it=g((P-Z[0])/tt,0,1),q=(X[1]-I[1])/(X[0]-I[0])*tt,nt=(j[1]-Z[1])/(j[0]-Z[0])*tt,Q=it*it,et=Q*it;return(2*et-3*Q+1)*Z[1]+(et-2*Q+it)*q+(-2*et+3*Q)*X[1]+(et-Q)*nt}let y={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=E=>Math.min(.62+.205*E,1.6+.051*E),M=E=>Math.min(.95,.59+.055*E),b=5.4,x=(n+s)*.997,d=64,_=.17,R=-.27,C=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function D(E,P){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},y,E),size:P||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:_,b:2,g:!0},R:{z:R,b:22,g:!0}}}}function H(E,P){let U=C[0],Z=C[1],X=p(P),I=u(U.px,Z.px,X);E.on=!1,E.set=X,E.f.L.z=_-I,E.f.R.z=R-I,E.slope=0,E.load=1,E.f.L.b=u(U.bL,Z.bL,X),E.f.R.b=u(U.bR,Z.bR,X),E.px=I*E.size}function O(E){E.on=!0,E.t=0,E.ph=.5,E.acc=.9,E.f.L.g=!0,E.f.R.g=!1,E.f.L.len=E.f.L.z+.5,E.f.L.z0=E.f.L.z,E.f.R.u0=.5,E.f.L.b0=null}let Y=(E,P,U,Z)=>4+1.55*Math.max(0,E-5.5)+Math.atan(P/c)/t+Math.atan(.0049*U*Math.abs(U)/c)/t+Z*(Z>0?26:17),F=E=>-.05-.27*Math.max(0,E.acc)+.16*Math.max(0,-E.acc)+(E.CL||M(E.v))*.47,k=E=>p(Math.max(0,E.acc)/.5),z=3.9;function N(E,P,U){let Z=Math.max(0,P.v)/E.size;E.t+=U,E.v=Z,E.acc+=(g((P.a||0)/b,-.6,1)-E.acc)*(1-Math.exp(-U/.1)),E.slope+=((P.slope||0)-E.slope)*(1-Math.exp(-U/.15)),E.tired=P.tired||0;let X=E.slope;E.SL=u(S(Z),Math.min(S(Z),Math.max(.6,Z/z)),E.on?k(E):0)*E.st.len*(1-.6*X)*(1-.22*g((Math.abs(P.bend||0)-.35)/.65,0,1)),E.CL=M(Z)*(1+1.2*X)*(1+.1*E.tired),E.sd=g(E.CL/(2*E.SL),.12,.42);let I=Z*U,j=E.ph;E.hit="";let tt=P.hop;if(E.pre=0,E.leap){let it=E.leap;E.sd=it.c2/2,E.ph+=U*(1-it.c2)/2/it.tf,Math.floor(E.ph*2)>it.n&&(E.leap=null,E.abs=1,E.absT=it.tf)}else{let it=g(E.sd*2,.05,.98),q=v(E.ph*2);if(E.abs&&q>it&&(E.abs=0),tt&&tt.id!==E.did&&E.on){let Q=tt.d/E.size,et=v(it-q),ct=Math.max(0,Math.round(Q/E.SL-et)),gt=(et+ct)*E.SL;gt>.12&&(E.SL*=g(Q/gt,.84,1.18)),ct===0&&q<it&&(E.pre=1,E.preT=tt.tf)}E.ph+=I/(2*E.SL);let nt=v(E.ph*2);E.pre&&nt>=it&&(E.leap={tf:tt.tf,c2:it,n:Math.floor(E.ph*2)},E.did=tt.id,E.pre=0)}for(let it of["R","L"]){let q=it==="R"?0:.5,nt=v(E.ph+q),Q=v(j+q),et=E.f[it];nt<Q&&(et.g=!0,et.out=!1,et.z=F(E),et.z0=et.z,et.len=E.CL,E.hit=it==="R"?"right":"left",E.n++),et.g&&(et.z-=I,et.s=g((et.z0-et.z)/et.len,0,1),(et.out||et.z<=et.z0-et.len||nt>=Math.max(E.sd,.44))&&(et.g=!1,et.u0=Math.min(nt,.6)))}}let G=(E,P)=>(P*15+4*(1-p(E/.25)))*(1-p((E-.3)/.2))+(58+8*P)*Math.pow(p((E-.34)/.86),1.05);function V(E,P,U,Z,X){let I=Math.atan(X||0);Z-=E*(X||0);let j,tt,it,q;do j=P*t-I,tt=E-o*Math.cos(j)+a*Math.sin(j)-U,it=Z-(o*Math.sin(j)+a*Math.cos(j)+.004),q=Math.hypot(tt,it),P+=.4;while(q>x&&tt<0&&P<d);let nt=q>x;return q=g(q,.3,x),{th:(Math.atan2(tt,it)+Math.acos(g((n*n+q*q-s*s)/(2*n*q),-1,1)))/t,out:nt,kn:180-Math.acos(g((n*n+s*s-q*q)/(2*n*s),-1,1))/t,b:j}}function K(E,P){P=P||{};let U=E.st,Z=E.v,X=Math.max(0,E.acc),I=Math.max(0,-E.acc),j=P.tired||0,tt=E.on&&P.dig||0,it=tt*(1-j*.28),q=k(E),nt=E.on?p((tt-.62)/.34)*(1-j*.25)*(1-.6*q):0,Q=P.br||0,et=E.slope,ct=E.sd,gt=g(Z/6.5,0,1.1),ht=v(E.ph),Mt=C[0],vt=C[1],At=U.rd||{},Ht=Gt=>u(Mt[Gt],vt[Gt]+(At[Gt]||0),E.set),Ut=E.on?p(E.t/.42):0,W=Math.cos(e*2*ht),Et=E.on?g(.35+Z/4,0,1):0,kt=Y(Z*E.size,E.acc*b*E.size,P.wind==null?Z*E.size:P.wind,et)+U.lean+15*q+2.2*W*gt,Jt=kt*.93-3*W*gt+j*4+it*1.5-Q*2.2,_t=Math.min(kt*.42,22)-4+j*2.5*(1+Math.sin(e*2*ht)*.8)-Q*1.5*(tt+j)+U.head,he=.17*Et*U.twist*Math.cos(e*(ht-.8))*(1+X*.5+it*.2),Xt=-he*(1.75+.95*it+.45*nt+.4*j),Nt=E.SL/Math.max(1.2,Z),B=v(ht*2),w=g(ct*2,.05,.98),rt=Nt*w,yt=E.leap?E.leap.tf:Nt-rt,pt=E.leap?Math.sin(Math.PI*g((B-w)/(1-w),0,1)):0,Tt=c*yt/2,wt=.835-.085*X-.012*j,ut=(B-w)/(1-w)*yt,dt=Gt=>Math.min(.1,c*Gt/2*rt/Math.PI*1.1),St=Math.min(.05,Tt*rt/Math.PI*1.25+.006)*U.bounce*(1+j*.3),Bt=p(B/w),J=E.pre?u(St,Math.max(St,dt(E.preT)),Bt):E.abs?u(Math.max(St,dt(E.absT)),St,Bt):St,ft=Math.sin(Math.PI*g(B/w,0,1));E.load=E.on?B<w?1+J*Math.pow(Math.PI/rt,2)/c*ft:0:1;let xt=B<w?wt-J*ft:wt+(Tt*ut-c*ut*ut/2)*(E.leap?1:U.bounce);kt+=3*pt,Jt-=2*pt,Ut<1&&(kt=u(Ht("sp"),kt,Ut),Jt=u(Ht("ch"),Jt,Ut),_t=u(Ht("hd"),_t,Ut),he=u(Ht("pt"),he,Ut),Xt=u(Ht("tw"),Xt,Ut),xt=u(Ht("Y"),xt,Ut));let bt=B<w?Math.sin(Math.PI*B/w):0,Lt=ht<.5?-1:1,It=Lt*(.022*bt*gt+.03*j*Math.sin(Math.PI*B))*Ut,Kt=Lt*.07*bt*gt*Ut,mt={w:-1,hy:0,ph:ht,amp:1,roll:0,pt:he,tw:Xt,pdrop:Kt,px:E.on?0:E.px||0},ee=(Gt,ce)=>[Gt,-Math.cos(ce),Math.sin(ce)],Yt=(25+5.6*Math.min(Z,7.6))*U.knee*(1-j*.13)+X*6+it*(19-15*q)+nt*9+et*90,Pt=(52+10*Math.min(Z,7.4))*U.kick*(1-j*.07)-X*24+it*8+nt*6;for(let[Gt,ce,Ye]of[["R",-1,0],["L",1,.5]]){let fe=E.f[Gt],Ai=v(ht+Ye),Xi=[Math.sin(ce*.05),0,Math.cos(.05)],Yi=-.03*Math.sin(kt*t)-Math.sin(he)*r*ce,qi=xt-.03*Math.cos(kt*t),Ce,$e,tn;mt["y"+Gt]=ce*.05;let Qi=Se=>[Xi[0]*Math.cos(Se),-Math.sin(Se),Math.cos(Se)];if(fe.g){E.on&&(fe.b=E.n<1&&Gt==="L"?u(fe.b0=fe.b0==null?fe.b:fe.b0,62,p((fe.s||0)/.95)):G(fe.s||0,X)+60*et*(1-p((fe.s||0)/.3)));let Se=V(fe.z,fe.b,Yi,qi,et);Ce=Se.th,$e=Se.kn,tn=Qi(Se.b),fe.th=Ce,fe.kn=$e,fe.ba=Se.b,fe.out=Se.out&&E.on&&fe.z<0,mt["e"+Gt]=[Xi[0],et-.02,1],mt["p"+Gt]=g(Se.b/1.1,0,1)}else{let Se=fe.u=g((Ai-(fe.u0||0))/(1-(fe.u0||0)),0,1),T=.17*Et*U.twist*Math.cos(e*(Ye-.8+(ce<0,0)))*(1+X*.5),$=V(F(E),G(0,X)+60*et,-.03*Math.sin(kt*t)-Math.sin(T)*r*ce,wt-.03,et),lt={th:fe.th,kn:fe.kn};if(lt.th==null){let ne=V(fe.z,fe.b,Yi,qi,et);lt.th=fe.th=ne.th,lt.kn=fe.kn=ne.kn}let at=Math.max(Yt,$.th+8),ot=Math.max(Pt,lt.kn+10);Ce=h([[-.1,lt.th+7],[0,lt.th],[.1,lt.th+1-6*nt],[.3,u(lt.th,at,.36-.05*nt)],[.55,at*.94],[.68,at],[.84,u(at,$.th,.45)],[1,$.th],[1.1,$.th-9]],Se),$e=h([[-.1,lt.kn-4],[0,lt.kn],[.14,u(lt.kn,ot,.6-.12*nt)],[.36,ot],[.56,ot*.9],[.76,u(ot,$.kn,.55)],[.92,Math.max(9,u(ot,$.kn,.97))],[1,$.kn],[1.1,$.kn+6]],Se),pt&&(Ai>.5?(Ce+=20*pt,$e=Math.max(8,$e-6*pt)):(Ce-=9*pt,$e+=16*pt));let Ct=fe.ba==null?fe.b*t:fe.ba,Ot=$.b,Rt=.045*Math.sin(Math.PI*g(Se,0,1)),Dt=0,Qt,jt;do{let ne=(Ce-$e)*t,Vt=ne+(88-36*Math.exp(-Se*9))*t;tn=m(m([Xi[0]*.8,-Math.cos(Vt),Math.sin(Vt)],Qi(Ct),1-p(Se/.22)),Qi(Ot),p((Se-.66)/.34)),jt=m([Xi[0],et-.02,1],tn,p(Se/.16));let ie=qi-n*Math.cos(Ce*t)-s*Math.cos(ne),_e=Math.hypot(tn[0],tn[2]),pe=-a*_e*(tn[2]<0?-1:1);Qt=Math.min(ie+pe-l*tn[1],ie+pe+o*tn[1],ie+pe+o*tn[1]+f*jt[1])-Rt-et*(Yi+n*Math.sin(Ce*t)+s*Math.sin(ne)),Qt<0&&(Ce+=Math.min(3,-Qt*90),$e+=Math.min(6,-Qt*180))}while(Qt<-.001&&++Dt<14);mt["p"+Gt]=.2,mt["e"+Gt]=jt}mt["d"+Gt]=tn,mt["t"+Gt]=ee(-ce*.05+ce*.03*j,Ce*t),mt["s"+Gt]=ee(-ce*.015,(Ce-$e)*t);let si=Math.cos(e*(Ai-.29)),un=si*(1+.3*it*(1-si*si)),bi=-ce*(P.bend||0),Si=(14+26*gt+X*15+it*25+nt*12)*U.arm*(1-j*.16)*(bi>0?1+.22*bi:1+.32*bi),Fs=L(E,Gt),Xn=-13-27*q+Si*(1-.24*q)*un+(un>0?3:0)-4*it,Ji=93+U.elbow+(11+24*it)*Math.max(0,un)+11*Math.min(0,un)-14*Math.exp(-Math.pow((un+.1)/.35,2))-j*6-it*10*Math.max(0,-un),Bs=.16+.12*Math.max(0,-un)+j*.16+U.out+.12*Math.max(0,bi)+.2*pt,ji=E.on?p(E.t/.3):0;Xn=u(Fs[0],Xn,ji),Bs=u(Fs[1],Bs,ji),Ji=u(Fs[2],Ji,ji);let Tr=(Xn+Ji)*t;Xn*=t,mt["a"+Gt]=[ce*Bs,-Math.cos(Xn),Math.sin(Xn)],mt["f"+Gt]=[-ce*u(.05,.42,g(.5+un*.5,0,1))*u(.3,1,ji),-Math.cos(Tr),Math.sin(Tr)],mt["g"+Gt]=un*.03*gt}return mt.br=Q*.9+j*.7+tt*.25,mt.lo=-xt,mt.sp=[It,Math.cos(kt*t),Math.sin(kt*t)],mt.ch=[-It*.7+(P.turn||0),Math.cos(Jt*t),Math.sin(Jt*t)],mt.hd=[It*.3+Math.sin(e*ht)*(.03*j+.05*j*tt),Math.cos(_t*t),Math.sin(_t*t)],mt}let L=(E,P)=>C[0].arm["a"+P].map((U,Z)=>u(U,C[1].arm["a"+P][Z]+(E.st.rd&&Z!==1?Z?E.st.rd.el||0:(P==="L"?-1:1)*(E.st.rd.arm||0):0),E.set));i.LightStride={create:D,stand:H,go:O,step:N,pose:K,STYLE:y,AMAX:b,stepLen:S,contact:M,lean:Y},typeof Bo<"u"&&Bo.exports&&(Bo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var hf=fn(($M,No)=>{(function(i){"use strict";let t={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let f=a(c),g=t[c][0],u=Math.max(0,Math.min(g-1.001,l*t[c][2])),p=Math.floor(u),v=u-p,A=h=>(f[p*s+h]+(f[(p+1)*s+h]-f[p*s+h])*v)/126,m={pL:0,pR:0};return e.forEach((h,y)=>{m[h]=[A(y*3),A(y*3+1),A(y*3+2)]}),n.forEach((h,y)=>{m[h]=A(e.length*3+y)*2}),m}i.LightActs={at:o,secs:c=>t[c][0]/t[c][2]},typeof No<"u"&&No.exports&&(No.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var uf=fn((tA,Uo)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,y)=>Object.assign({},y==="body"?t:y==="wear"?n:e,(s[h]||{})[y]);function a(h,y){let S=Math.pow(h.H/159,.35),M=y.leftUpperLeg[1],b=y.leftFoot[1],x=y.leftLowerLeg[1],d=y.neck[1],_=y.head[1],R=(h.H/100-S*(1.59-_)-b*S)/((x-b)*h.leg*h.shin+(M-x)*h.leg+(d-M)*h.tor+(_-d)*h.nk),C=(S+R)/2,D={hips:[R*h.hi*1.045,R*h.tor,R*(1+(h.hi-1)*.8)],spine:[R*h.wa*1.03,R*h.tor,R*(1+(h.wa-1)*.9)],chest:[R*(h.wa+h.ch)/2*1.05,R*h.tor,R*h.ch*1.05],upperChest:[R*h.ch*1.05,R*h.tor,R*h.ch*1.05],neck:[R*(1+(h.ch-1)*.4),R*h.nk,R],head:[S,S,S]};for(let H of["left","right"])D[H+"Shoulder"]=[R*(1+(h.sh-h.ch)*2.2+(h.ch-1)),R,R],D[H+"UpperArm"]=[R*h.arm,R*h.gA,R*h.gA],D[H+"LowerArm"]=[R*h.arm,R*h.gF,R*h.gF],D[H+"Hand"]=[C,C,C],D[H+"UpperLeg"]=[R*h.gT,R*h.leg,R*h.gT],D[H+"LowerLeg"]=[R*h.gC,R*h.leg*h.shin,R*h.gC],D[H+"Foot"]=D[H+"Toes"]=[S,S,S];return D}let o=(h,y,S)=>{let M=a(r(h,"body"),y),b=y.leftUpperLeg[1],x=y.leftLowerLeg[1],d=y.leftFoot[1];return((b-x)*M.leftUpperLeg[1]+(x-d)*M.leftLowerLeg[1]+d*M.leftFoot[1])/b/S};function c(h,y,S,M,b){let x=a(r(h,"body"),M),d=o(h,M,b),_=y.length,R={},C=[],D=[];y.forEach((K,L)=>{R[K]=L,C[L]=S[K]==null?-1:R[S[K]],D[L]=x[K].map(E=>E/b)});let H=y.map(K=>M[K]),O=y.map(()=>[0,0,0]),Y=["left","right"].map(K=>({u:R[K+"UpperLeg"],l:R[K+"LowerLeg"],f:R[K+"Foot"],t:R[K+"Toes"],b:[M[K+"Toes"][0],0,M[K+"Toes"][2]]})),F=(K,L,E)=>{let P=L*12,U=[0,0,0];for(let Z=0;Z<3;Z++)U[Z]=K[P+Z*4]*E[0]+K[P+Z*4+1]*E[1]+K[P+Z*4+2]*E[2]+K[P+Z*4+3];return U},k=(K,L,E)=>{let P=L*12,U=H[L];for(let Z=0;Z<3;Z++)K[P+Z*4+3]=E[Z]-(K[P+Z*4]*U[0]+K[P+Z*4+1]*U[1]+K[P+Z*4+2]*U[2])},z=(K,L,E,P)=>{let U=L*12,Z=E[1]*P[2]-E[2]*P[1],X=E[2]*P[0]-E[0]*P[2],I=E[0]*P[1]-E[1]*P[0],j=E[0]*P[0]+E[1]*P[1]+E[2]*P[2],tt=1/(1+j),it=[j+Z*Z*tt,Z*X*tt-I,Z*I*tt+X,Z*X*tt+I,j+X*X*tt,X*I*tt-Z,Z*I*tt-X,X*I*tt+Z,j+I*I*tt];for(let q=0;q<3;q++){let nt=K[U+q],Q=K[U+4+q],et=K[U+8+q];for(let ct=0;ct<3;ct++)K[U+ct*4+q]=it[ct*3]*nt+it[ct*3+1]*Q+it[ct*3+2]*et}},N=(K,L)=>[K[0]-L[0],K[1]-L[1],K[2]-L[2]],G=K=>Math.hypot(K[0],K[1],K[2]),V=K=>{let L=G(K)||1;return[K[0]/L,K[1]/L,K[2]/L]};return K=>{let L=Y.map(U=>F(K,U.u,H[U.u])),E=Y.map(U=>F(K,U.f,U.b));for(let U=0;U<_;U++){let Z=U*12,X=C[U],I=H[U],j=O[U];if(X<0){let tt=F(K,U,I);j[0]=tt[0],j[1]=tt[1],j[2]=tt[2]}else{let tt=X*12,it=H[X];for(let q=0;q<3;q++)j[q]=O[X][q]+K[tt+q*4]*(I[0]-it[0])+K[tt+q*4+1]*(I[1]-it[1])+K[tt+q*4+2]*(I[2]-it[2])}for(let tt=0;tt<3;tt++)for(let it=0;it<3;it++)K[Z+tt*4+it]*=D[U][it];k(K,U,j)}let P=[0,1,2].map(U=>(d*(L[0][U]+L[1][U])-O[Y[0].u][U]-O[Y[1].u][U])/2);for(let U=0;U<_;U++)for(let Z=0;Z<3;Z++)O[U][Z]+=P[Z],K[U*12+Z*4+3]+=P[Z];return Y.forEach((U,Z)=>{let X=O[U.u],I=O[U.l],j=O[U.f],tt=F(K,U.f,U.b),it=G(N(I,X)),q=G(N(j,I)),nt=[0,1,2].map(W=>d*E[Z][W]+j[W]-tt[W]),Q=N(nt,X),et=Math.min(G(Q),(it+q)*.9998),ct=V(Q),gt=N(I,X),ht=gt[0]*ct[0]+gt[1]*ct[1]+gt[2]*ct[2],Mt=V(gt.map((W,Et)=>W-ct[Et]*ht)),vt=(it*it+et*et-q*q)/(2*et),At=Math.sqrt(Math.max(0,it*it-vt*vt)),Ht=X.map((W,Et)=>W+ct[Et]*vt+Mt[Et]*At),Ut=X.map((W,Et)=>W+ct[Et]*et);z(K,U.u,V(N(I,X)),V(N(Ht,X))),z(K,U.l,V(N(j,I)),V(N(Ut,Ht))),k(K,U.u,X),k(K,U.l,Ht);for(let W of[U.f,U.t])for(let Et=0;Et<3;Et++)K[W*12+Et*4+3]+=Ut[Et]-j[Et]}),K}}let l=h=>{let y=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/y,h[1]/y,h[2]/y]},f=(h,y,S)=>l(h.map((M,b)=>M+(y[b]-M)*S));function g(h,y){let S=r(y,"move"),M=Object.assign({},h),b=Math.PI/180;for(let[_,R]of[["L",1],["R",-1]])M["a"+_]=f([R*.2,-.97,.05],h["a"+_],S.arm),M["f"+_]=f([R*.05,-.96,.27],h["f"+_],S.arm);M.sp=f([0,1,0],h.sp,S.body),M.ch=f([0,1,0],h.ch,S.body),M.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let x=S.head*b,d=M.hy;M.hd=l(h.hd.map((_,R)=>_+[Math.sin(d),0,Math.cos(d)][R]*Math.tan(x)));{let _=Math.hypot(M.hd[0],M.hd[2]),R=Math.atan2(_,M.hd[1]),C=26*b,D=C*Math.tanh(R/C),H=_>1e-4?Math.sin(D)/_:0;M.hd=[M.hd[0]*H,Math.cos(D),M.hd[2]*H]}return M}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),p=(h,y,S)=>{let M=Object.assign({},h);for(let b in y){let x=y[b],d=h[b];M[b]=Array.isArray(x)?Array.isArray(d)?l(d.map((_,R)=>_+(x[R]-_)*S)):x:typeof d=="number"||d==null?(d||0)+(b==="hy"||b==="pt"||b==="tw"?u(x-(d||0)):x-(d||0))*S:x}return M},v={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},A=null;function m(h,y,S){let M=i.LightActs,b=r(y,"move"),x=M.secs("wait"),d=1.6,_=(S*b.tempo+40-b.late)%(x+d),R=Math.min(1,_/1.2,Math.max(0,x-_)/1.2);if(R<=0)return h;let C=R*R*(3-2*R),D=M.at("wait",_),H=Object.assign({},h);A=A||M.at("wait",0);for(let O in v){let Y=C*v[O]*(O==="sp"||O==="ch"?b.body:O==="hd"?1:b.arm);H[O]=l(h[O].map((F,k)=>F+(D[O][k]-A[O][k])*Y))}return H.hy=(h.hy||0)+.5*Math.tanh(u(D.hy-A.hy)*b.turn/.5)*C,H.tw=(h.tw||0)+u(D.tw-A.tw)*C*b.body*.6,H}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:g,blend:p,sway:m},typeof Uo<"u"&&Uo.exports&&(Uo.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var ff=fn((eA,Oo)=>{(function(i){"use strict";let e=Math.PI*2,n=(h,y,S)=>Math.max(y,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,y)=>({wear:y||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,y)=>{let S=Math.cos(y),M=Math.sin(y),b=h[1]*S-h[2]*M;h[2]=h[1]*M+h[2]*S,h[1]=b};function f(h,y,S,M){let b=Math.max(1,Math.ceil(M/.006)),x=M/b,d=e*a.f,_=y.on&&y.v>.8?n(y.load,0,4)-1:0,R=y.tired||0;for(let Y=0;Y<b;Y++)h.sv+=(_*9.8-d*d*h.s-2*a.z*(1-R*.3)*d*h.sv)*x,h.s+=h.sv*x,h.h+=(h.s-h.h)*(1-Math.exp(-x/.045));let C=Math.PI/180,D=n(h.s,-.035,.045),H=n(h.h,-.035,.045),O=1+R*.4;l(S.ch,D*a.chest*O*C),l(S.hd,H*a.nod*O*C);for(let Y of r)S["f"+Y][1]-=D*a.arm;return h.br=-D*a.sh,S}function g(h,y,S,M,b){let x=h.o,d=x.l;h.a||(h.a=y.slice());let _=Math.max(1,Math.ceil(b/.008)),R=b/_,C=h.a,D=0;for(let H=0;H<3;H++)D=Math.max(D,Math.abs(y[H]-C[H]));if(D>.5){h.a=y.slice();return}h.w||(h.w=h.x.map(H=>H.map((O,Y)=>O+C[Y])));for(let H=1;H<=_;H++){let O=y.map((F,k)=>C[k]+(F-C[k])*H/_),Y=O;for(let F=0;F<2;F++){let k=h.w[F],z=h.v[F],N=k.slice();for(let V=0;V<3;V++){let K=O[V]-(V===1?d*(F+1):0),L=(V===1?-9.8:0)+S[V]*x.drag*(1+F*.35)-M[V]-x.c*z[V]-x.k*(k[V]-K);z[V]+=L*R,k[V]+=z[V]*R}let G=Math.hypot(k[0]-Y[0],k[1]-Y[1],k[2]-Y[2])||1;if(G>d)for(let V=0;V<3;V++)k[V]=Y[V]+(k[V]-Y[V])*d/G;for(let V=0;V<3;V++)z[V]=n((k[V]-N[V])/R,-9,9);Y=k}}h.a=y.slice();for(let H=0;H<2;H++)for(let O=0;O<3;O++)h.out[H][O]=h.w[H][O]-y[O]+(O===1?d*(H+1):0)}let u=(h,y)=>h>0?y*Math.tanh(h/y):h;function p(h,y,S){h.out.forEach((M,b)=>{let x=h.o.l/.17*(b+1),d=M[0]*y+M[2]*S,_=M[0]*S-M[2]*y,R=u(d,.022*x),C=Math.sign(_)*u(Math.abs(_),.055*x);M[0]=R*y+C*S,M[2]=R*S-C*y,M[1]=u(M[1],.03*x+.6*Math.max(0,-R))})}let v={max:.075,half:45,idle:1.1,wave:[3,3.2]};function A(h,y,S,M){let b=Math.max(S,v.idle),x=Math.hypot(y[0],y[2]),d=Math.min(1,M*6),_=h.flow;if(x>.05){_[0]+=(y[0]/x-_[0])*d,_[1]+=(y[2]/x-_[1])*d;let C=Math.hypot(_[0],_[1])||1;_[0]/=C,_[1]/=C}_[2]=(_[2]+M*(v.wave[0]+v.wave[1]*b)/Math.sqrt(h.wear.topW))%(e*100);let R=C=>v.max*b*b/(b*b+v.half*C);h.flap[0]+=(R(h.wear.topW)-h.flap[0])*d,h.flap[1]+=(R(h.wear.legW)*.8-h.flap[1])*d,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function m(h,y,S,M,b,x){if(!b)return h;let d=y.v*(y.size||1),_=Math.sin(M),R=Math.cos(M),C=y.wf==null?d:y.wf,D=y.ws||0,H=Math.hypot(C,D),O=H*C,Y=H*D,F=[-_*O+R*Y,.1*O,-R*O-_*Y],k=(y.acc||0)*5.4,z=y.al||0,N=[_*k+R*z,0,R*k-_*z],G=h.tm=(h.tm||Math.random()*9)+b,V=H*H*.055*(Math.sin(G*31)+.6*Math.sin(G*47+1));if(F[1]+=V,F[0]+=R*V*.6,F[2]-=_*V*.6,g(h.hair,S.hea,F,N,b),p(h.hair,_,R),g(h.cloth,S.pel,F,N,b),A(h,F,H,b),x===0)return h;let K=y.tired||0,L=y.slope||0,E=n(y.load||0,0,4)/3.4,P=y.on&&d>.5?1:0;return r.forEach((U,Z)=>{let X=y.f[U],I=X.g&&P,j=X.s||0,tt=X.u||0,it=h.act[U],q=h.sh[U],nt=(Mt,vt,At)=>s((At-Mt)/(vt-Mt)),Q=1+.3*Math.max(0,y.acc),et=P?I?[E*(1.05-nt(.4,.95,j))*Q+Math.max(0,-L)*2.5,.6*(1-nt(.1,.6,j)),E*(.35+.75*nt(.15,.55,j))*Q+Math.max(0,L)*2.5]:[.3*nt(.6,.85,tt)+.2*(1-nt(.1,.4,tt)),.85*nt(.6,.85,tt),.35*nt(.8,1,tt)]:[y.set*.6,y.set*.3,y.set*.6];for(let Mt=0;Mt<3;Mt++){let vt=n(et[Mt],0,1.15);it[Mt]+=(vt-it[Mt])*(1-Math.exp(-b/(vt>it[Mt]?.022:.05)))}if(I&&!h.was[U]){let Mt=a.shake[2]*n(d/6.5,0,1.2)*(1+K*.25-L*2);q[1]-=Mt,q[3]-=Mt*.8}h.was[U]=I;let ct=Math.max(1,Math.ceil(b/.004)),gt=b/ct;for(let Mt=0;Mt<ct;Mt++)for(let vt of[0,2]){let At=vt?it[2]:Math.max(it[0],it[1]),Ht=e*(a.shake[0]+4*At);q[vt+1]+=(-Ht*Ht*q[vt]-2*(a.shake[1]+.2*At)*Ht*q[vt+1])*gt,q[vt]+=q[vt+1]*gt}let ht=x??1;for(let Mt=0;Mt<3;Mt++){let vt=h.mu[Z*4+Mt],At=q[Mt===2?2:0]*ht;vt[0]=a.bulge[Mt]*it[Mt]*ht,vt[1]=_*At*-.35,vt[2]=At,vt[3]=R*At*-.35}}),h}i.LightWeight={create:c,body:f,soft:m,P:a,F:v},typeof Oo<"u"&&Oo.exports&&(Oo.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var df=fn((nA,zo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,f=.62,g=(_,R,C)=>Math.max(R,Math.min(C,_)),u=(_,R,C)=>_+(R-_)*C,p=_=>(_=g(_,0,1),_*_*(3-2*_)),v=_=>(_%1+1)%1;function A(_,R){let C=0;for(;C<_.length-2&&_[C+1][0]<=R;)C++;let D=_[C],H=_[C+1],O=_[C-1]||[2*D[0]-H[0],D[1]],Y=_[C+2]||[2*H[0]-D[0],H[1]],F=H[0]-D[0],k=g((R-D[0])/F,0,1),z=(H[1]-O[1])/(H[0]-O[0])*F,N=(Y[1]-D[1])/(Y[0]-D[0])*F,G=k*k,V=G*k;return(2*V-3*G+1)*D[1]+(V-2*G+k)*z+(-2*V+3*G)*H[1]+(V-G)*N}let m={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=_=>.36+.24*_,y=(_,R)=>({ph:.1,k:0,v:0,SL:.6,size:R||1,st:Object.assign({},m,_),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(_,R,C,D){R=Math.max(0,R)/_.size,_.v=R,_.k+=((R>.12?1:0)-_.k)*(1-Math.exp(-C/.22)),_.slope+=((D||0)-_.slope)*(1-Math.exp(-C/.3)),_.SL=h(R)*_.st.len*(1-.5*Math.abs(_.slope));let H=_.ph;_.ph+=R*C/(2*_.SL),_.hit="";for(let[O,Y]of[["right",0],["left",.5]])v(_.ph+Y)<v(H+Y)&&(_.hit=O)}let M=_=>_<.09?-17*(1-p(_/.09)):_<.36?0:52*Math.pow(p((_-.36)/.36),1.15);function b(_,R){let C=R*t;return C<0?[_-c+c*Math.cos(C)+a*Math.sin(C),a*Math.cos(C)-c*Math.sin(C)]:[_+o-o*Math.cos(C)+a*Math.sin(C),o*Math.sin(C)+a*Math.cos(C)]}function x(_,R,C,D){let H=_-C,O=D-R,Y=Math.hypot(H,O);return Y=g(Y,.3,l),{th:(Math.atan2(H,O)+Math.acos(g((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/t,kn:180-Math.acos(g((n*n+s*s-Y*Y)/(2*n*s),-1,1))/t}}function d(_,R){let C=_.st,D=_.k,H=v(_.ph),O=2*_.SL,Y=_.slope,F=Math.cos(e*H),k=R||0,z=u(.862,.853+.021*C.bounce*Math.cos(e*2*(H-.31))-Math.max(0,Y)*.05,D),N=.085*C.twist*D*Math.cos(e*(H-.98)),G=-N*.9,V=C.sp+2.2*D+Y*40,K=V*.6-1.2*k,L=-.017*D*Math.sin(e*(H+0)),E=.05*D*Math.sin(e*(H-.04)),P={w:-1,hy:0,ph:H,amp:1,roll:0,pt:N,tw:G,pdrop:-E,px:0},U=(j,tt)=>[j,-Math.cos(tt),Math.sin(tt)],Z=z-.03,X=.5*f*O*.98;_.load=1;for(let[j,tt,it]of[["R",-1,0],["L",1,.5]]){let q=v(H+it),nt=-Math.sin(N)*r*tt-.03*Math.sin(V*t),Q=_.f[j],et,ct,gt,ht=W=>{let Et=M(W),kt=b(X-W*O-.035,Et),Jt=Y*kt[0];return Object.assign(x(kt[0],kt[1]+Jt,nt,Z),{b:Et})};if(Q.g=q<f,q<f){let W=ht(q);et=W.th,ct=W.kn,gt=W.b,Q.s=q/f}else{let W=(q-f)/(1-f),Et=ht(f),kt=ht(f-.03),Jt=ht(0),_t=b(X-.035,-17),he=(Et.kn-kt.kn)/.03*(1-f),Xt=(Et.th-kt.th)/.03*(1-f),Nt=Math.max(60,Et.kn+14)+Math.max(0,Y)*90;ct=A([[-.12,Et.kn-he*.12],[0,Et.kn],[.32,Nt],[.55,Nt*.78],[.8,u(Nt,Jt.kn,.72)],[1,Jt.kn],[1.1,Jt.kn+2]],W),et=A([[-.12,Et.th-Xt*.12],[0,Et.th],[.32,u(Et.th,Jt.th+6,.62)],[.62,Jt.th+6+Math.max(0,Y)*60],[.85,Jt.th+3],[1,Jt.th],[1.1,Jt.th-2]],W),gt=u(u(Et.b,4,p(W/.5)),-17,p((W-.45)/.5)),Q.s=1,Q.u=W}let Mt=x(-.02+tt*.012,a,nt,Z);et=u(Mt.th,et,D),ct=u(Mt.kn,ct,D),gt=u(0,gt,D);let vt=gt*t-Math.atan(Y)*(q<f?1:.5);P["t"+j]=U(tt*u(.03,-.045,D)-L*.4,et*t),P["s"+j]=U(tt*-.012*D-L*.4,(et-ct)*t),P["d"+j]=[Math.sin(tt*.09)*Math.cos(vt),-Math.sin(vt),Math.cos(vt)];{let W=q<f?1-p((gt-2)/-6):1-p((q-f)/.12),Et=P["d"+j];P["e"+j]=[u(Et[0],tt*.09,W),u(Et[1],Y,W),u(Et[2],1,W)]}P["p"+j]=0,P["y"+j]=tt*.09;let At=Math.cos(e*(q-.52)),Ht=(At>0?17:21)*At*C.arm*D-3,Ut=14+C.elbow+(At>0?17:5)*At*D*C.arm+3;P["a"+j]=[tt*(.15+C.out),-Math.cos(Ht*t),Math.sin(Ht*t)],P["f"+j]=[tt*-.02,-Math.cos((Ht+Ut)*t),Math.sin((Ht+Ut)*t)],P["g"+j]=.01*At*D}P.br=k*.35,P.lo=-z,P.sp=[L,Math.cos(V*t),Math.sin(V*t)],P.ch=[-L*.9,Math.cos(K*t),Math.sin(K*t)];let I=C.hd+1.2*D*Math.cos(e*2*(H-.1));return P.hd=[L*.3,Math.cos(I*t),Math.sin(I*t)],P}i.LightGait={create:y,step:S,pose:d,stepLen:h,SD:f},typeof zo<"u"&&zo.exports&&(zo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var _r=fn((hA,Wo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof Wo<"u"&&Wo.exports,s=n?Do():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(F,k){let z=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(F,k)}finally{Object.assign(s.L,z)}}let o=(F,k,z)=>Math.max(k,Math.min(z,F)),c=(F,k,z)=>F+(k-F)*z,l=F=>(F=o(F,0,1),F*F*(3-2*F)),f=F=>(F%1+1)%1,g=(F,k)=>1-Math.exp(-F/k);function u(F,k,z,N,G){let V=2/N,K=V*G,L=1/(1+K+.48*K*K+.235*K*K*K),E="~"+k,P=F[k]-z,U=((F[E]||0)+V*P)*G;F[E]=((F[E]||0)-V*U)*L,F[k]=z+(P+U)*L}let p=(F,k,z)=>F.map((N,G)=>N+k[G]*(z??1)),v=(F,k)=>F.map((z,N)=>z-k[N]),A=(F,k)=>F[0]*k[0]+F[1]*k[1]+F[2]*k[2],m=F=>Math.hypot(F[0],F[1],F[2]),h=F=>{let k=m(F)||1;return F.map(z=>z/k)},y=(F,k)=>[F[1]*k[2]-F[2]*k[1],F[2]*k[0]-F[0]*k[2],F[0]*k[1]-F[1]*k[0]],S=(F,k,z)=>F.map((N,G)=>N+(k[G]-N)*z);function M(F,k){k=f(k);let z=F.length,N=z-1;for(let Q=0;Q<z;Q++)F[Q][0]<=k&&(N=Q);k<F[0][0]&&(N=z-1);let G=Q=>{let et=Math.floor(Q/z),ct=F[(Q%z+z)%z];return[ct,ct[0]+et]},[V,K]=G(N),[L,E]=G(N+1),[P,U]=G(N-1),[Z,X]=G(N+2),I=k<K?k+1:k,j=E-K,tt=(I-K)/j,it=tt*tt,q=it*tt,nt=[];for(let Q=1;Q<V.length;Q++){let et=(V[Q]-P[Q])/(K-U),ct=(L[Q]-V[Q])/j,gt=(Z[Q]-L[Q])/(X-E),ht=(At,Ht,Ut,W)=>At*Ht<=0?0:(Ut+W)*3/((2*W+Ut)/At+(W+2*Ut)/Ht),Mt=ht(et,ct,K-U,j)*j,vt=ht(ct,gt,j,X-E)*j;nt.push((2*q-3*it+1)*V[Q]+(q-2*it+tt)*Mt+(-2*q+3*it)*L[Q]+(q-it)*vt)}return nt}function b(F,k,z,N,G){let V=v(k,F),K=h(V),L=o(m(V),Math.abs(z-N)+.02,(z+N)*.9995),E=(z*z+L*L-N*N)/(2*z*L),P=Math.sqrt(Math.max(0,1-E*E)),U=h(v(G,K.map(j=>j*A(G,K)))),Z=p(K.map(j=>j*E),U,P),X=Z.map(j=>j*z),I=K.map(j=>j*L);return[Z,h(v(I,X))]}let x=(F,k,z)=>{let N=[Math.cos(k),z||0,-Math.sin(k)];return h(v(N,F.map(G=>G*A(F,N))))};function d(F,k,z){let N=h(F.sp),G=h(F.ch),V=x(G,F.tw||0,-(F.pdrop||0)*.5),K=y(V,G),L=Math.max(0,z[1]+.25);return p(p(p(p(N.map(E=>E*r.lo),G,r.up),V,(r.sh-L*.022)*k),G,-.034+L*.05+(F.br||0)*.02),K,F[k>0?"gL":"gR"]||0)}function _(F,k){let z=h([Math.cos(F.pt||0),F.pdrop||0,-Math.sin(F.pt||0)]);return p(z.map(N=>N*r.hip*k),h(F.sp),-.03)}function R(F,k,z,N){let G=h(v(z,[k*.15,.35,0])),V=G;for(let K=0;K<4;K++)[G,V]=b(d(F,k,G),z,r.ua,r.fa,N);return[G,V]}function C(F,k,z){if(z<=0)return F;if(z>=1)return k;let N=Object.assign({},F);for(let G in k){let V=F[G],K=k[G];N[G]=Array.isArray(K)?Array.isArray(V)?h(S(V,K,z)):K:typeof K=="number"?c(typeof V=="number"?V:K,K,z):K}return N}let D=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,H=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function O(F){let k=F.size||1,z=F.off||[0,0,0],N=F.tip||0,G=F.bank||0,V=Math.atan(F.slope||0),K=F.yaw||0,L=F.at||[0,0,0],E=Math.cos(N),P=Math.sin(N),U=Math.cos(G),Z=Math.sin(G),X=Math.cos(V),I=Math.sin(V),j=Math.cos(K),tt=Math.sin(K),it=q=>{let[nt,Q,et]=q;return[Q,et]=[Q*E-et*P,Q*P+et*E],[nt,Q]=[nt*U+Q*Z,Q*U-nt*Z],[Q,et]=[Q*X+et*I,et*X-Q*I],[nt*j+et*tt,Q,et*j-nt*tt]};return{dir:it,pt:q=>p(it([(q[0]+z[0])*k,(q[1]+z[1])*k,(q[2]+z[2])*k]),L)}}function Y(F,k){let z=a({q:F,yaw:0,lo:0,bank:0},[0,0,0]),N={};for(let G in z)N[G]=H.test(G)?k.pt(z[G]):D.test(G)?k.dir(z[G]):z[G];return N}i.TriCore={D:t,TAU:e,L:r,clamp:o,mix:c,ss:l,cyc:f,ease:g,soft:u,add:p,sub:v,dot:A,len:m,norm:h,cross:y,lerp:S,loop:M,reach:b,arm:R,hip:_,shoulder:d,blend:C,frame:O,place:Y,joints:a},n&&(Wo.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Mf=fn((uA,Xo)=>{(function(i){"use strict";let t=typeof Xo<"u"&&Xo.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(b,x)=>{let d=n[x],_=b.frame*b.frame,R=r[x]?b.muU:b.muL,C=Math.max(.25,b.fat*(1+b.low*s[x]));return[d[0]*_,d[1]*R,d[2]*C,d[3]*(.75+.25*_)]},f=b=>b.reduce((x,d)=>x+d,0),g=b=>b[0]*e.bone+b[1]*e.mus+b[2]*e.fat+b[3]*e.org,u=b=>{b=Object.assign({},a,b);let x={};for(let d in n)x[d]=Math.sqrt(f(l(b,d))/f(n[d]))*(d==="hi"&&b.pel||1);return x},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},v={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},A={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},m=[.4151,.5754,.4559,.3612,.4416];function h(b){b=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,b);let x=b.H/c,d={nk:1,tor:b.tor,arm:b.arm,leg:b.leg,shin:b.leg*b.shin},_={},R=[0,0,0,0],C=0,D=0,H=v[b.sex],O=A[b.sex]||m;for(let P in p){let[U,Z,X]=p[P],I=H?H[P]:U,j=Z?Z.split(" "):null,tt=j?j.map(et=>l(b,et)):[[.15,.25,.12,.48]],it=j?j.map(et=>n[et]):tt,q=f(it.map(g)),nt=(P==="head"?Math.pow(x,1.05):x*x*x)*d[X]*(P==="trunk"?.6+.4*b.sh:1),Q=o*I/100*nt*f(tt.map(g))/q;_[P]=Q,C+=Q,[e.bone,e.mus,e.fat,e.org].forEach((et,ct)=>{let gt=o*I/100*nt*f(tt.map(ht=>ht[ct]))*et/q;R[ct]+=gt,ct===1&&(P==="thigh"||P==="shank")&&(D+=gt)})}let Y=.353*b.leg,F=.415*b.leg*b.shin,k=.101,z=.47*b.tor,N=b.H/100/(1.59+(Y+F-.768)+(z-.47)),G=(k+F+Y)*N,V=G+z*N,K={head:V+.17*N,trunk:V-O[0]*(z+.03)*N,upperArm:V-(.05+O[1]*.22*b.arm)*N,foreArm:V-(.05+.22*b.arm+O[2]*.215*b.arm)*N,hand:V-(.05+.435*b.arm+.05)*N,thigh:G-O[3]*Y*N,shank:(k+F*(1-O[4]))*N,foot:.04},L=0;for(let P in _)L+=_[P]*K[P];let E=D/(.55*x);return{mass:C,height:b.H/100,bmi:C/Math.pow(b.H/100,2),com:L/C,leg:G,radius:.19*x*b.sh,fat:R[2]/C,muscle:R[1]/C,power:E/C,parts:_,tissue:{bone:R[0],muscle:R[1],fat:R[2],other:R[3]}}}let y=h({}).power,S=b=>{let x=h(b);return x.power/=y,x},M={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:M,DEN:e},t&&(Xo.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var Af=fn((fA,Yo)=>{(function(i){"use strict";let t=typeof Yo<"u"&&Yo.exports,e=t?_r():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,f={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},g=3.2,u=(S,M)=>S<M?S/M*l:l+(S-M)/(1-M)*(1-l),p=(S,M,b)=>r(f[S],u(s(M),b))[0]/g,v=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function A(S,M,b,x){x=x||{};let d=M.v*(M.size||1),_=M.on&&d>.5?a((d-.5)/1.8):0,R=n(.62+.13*d,.6,1.5)*.92,C=n((x.acc||0)/4,-1,1),D=x.slope||0;for(let[H,O]of[["R",0],["L",.5]]){let Y=s(M.ph+O),F=M.sd||.3,k=Y>.8||Y<.2?R:.55+.45*R,z=S.act[H],N=E=>p(E,Y,F)*k,G=Math.cos(e.TAU*(Y-.29)),V=-Math.sin(e.TAU*(Y-.29)),K=Y<F?Math.sin(Math.PI*Y/F):0,L=[N("glut")*(1+.4*Math.max(0,C)+2.5*Math.max(0,D)),N("quad")*(1+.35*Math.max(0,-C)+1.5*Math.abs(D)),N("ham")*(1+.3*Math.max(0,C)),N("calf")*(1+.35*Math.max(0,C)+1.8*Math.max(0,D)),N("shin"),N("psoas")*(1+.3*Math.max(0,C)),.12+.38*R*Math.max(0,V-.3*G),.12+.45*R*Math.max(0,-V+.3*G),.28+.18*R*Math.max(0,G),.1+.25*R*Math.max(0,-V),.18+.4*R*K,.15+.35*R*Math.max(0,Math.sin(e.TAU*Y))];for(let E=0;E<c;E++){let P=n(L[E],0,1)*_+.04*(1-_);z[E]+=(P-z[E])*(1-Math.exp(-b/(P>z[E]?.02:.045)))}}return S}let m=(S,M)=>{for(let b of["L","R"])for(let x=0;x<c;x++)S.act[b][x]+=(.04-S.act[b][x])*(1-Math.exp(-M/.15))},h=(S,M,b)=>{let x=n(1-Math.abs(S-M)/b,0,1);return x*x*(3-2*x)};function y(S,M,b,x,d,_){let R=Math.abs(S),C=a(x*1.1+.4),D=a(-x*1.1+.4);if(/UpperLeg$/.test(_)&&M<.8){let H=(.868-M)/.353,O=h(H,.55,.52);return C>D?[1,O*C]:[2,O*D]}if(/LowerLeg$/.test(_)){let H=(.515-M)/.415;return D>C*.9?[3,h(H,.3,.42)*D]:[4,h(H,.36,.4)*C]}if(/^hips$|UpperLeg$/.test(_))return x<0?[0,h(M,.865,.11)*D]:[5,h(M,.86,.09)*C*(R>.03?1:.3)];if(/UpperArm$/.test(_)){let H=(R-.109)/.22;return H<.32?[x>0?6:7,h(H,.1,.34)]:d>-.1&&x>-.3?[8,h(H,.62,.38)]:[9,h(H,.58,.42)]}return/Shoulder$/.test(_)?[x>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(_)?x<-.25?[10,h(M,1.12,.2)*D*(R<.11?1:.5)]:R>.055?[11,h(M,1.05,.12)]:[11,.35*h(M,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:f,at:p,create:v,step:A,rest:m,where:y},t&&(Yo.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var bf=fn((dA,qo)=>{(function(i){"use strict";let t=typeof qo<"u"&&qo.exports,e=t?_r():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:g,add:u,sub:p,norm:v,lerp:A,reach:m,arm:h}=e,y={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,M=78*n,b=.012,x=.105,d=.336,_=.268,R=.405,C=.575,D=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([q,nt])=>q/nt),H=q=>q,O=(q,nt)=>15+18*Math.cos(s*(q-.75))+(nt?nt.heel:0),Y=(q,nt)=>[0,S*Math.cos(s*q),S*Math.sin(s*q)].map((Q,et)=>Q+nt[et]),F=(q,nt,Q)=>{let et=nt*n,ct=[Math.sin(Q)*Math.cos(et),-Math.sin(et),Math.cos(Q)*Math.cos(et)],gt=[0,-Math.cos(et),-Math.sin(et)];return[u(u(q,ct,-.098),gt,-(r.ank+b)),ct]},k=(q,nt)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(q[1]-nt[1],q[2]-nt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,z={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},N=(q,nt)=>{let Q=et=>[0,Math.cos(et*n),Math.sin(et*n)];q.sp=Q(nt[0]),q.ch=Q(nt[1]),q.hd=Q(nt[2])},G=(()=>{let q={pt:0,tw:0,pdrop:0};N(q,z.lo);let nt=e.hip(q,1),Q=.5,et=1,ct=Mt=>{let vt=180;for(let At=0;At<60;At++)vt=Math.min(vt,k([0,Mt*Math.sin(M)+nt[1],-Mt*Math.cos(M)+nt[2]],F(Y(At/60,[0,0,0]),O(At/60),0)[0]));return vt};for(let Mt=0;Mt<40;Mt++){let vt=(Q+et)/2;ct(vt)>37?Q=vt:et=vt}let gt=[0,Q*Math.sin(M),-Q*Math.cos(M)],ht=Object.assign({},q);return N(ht,z.aero),{pel:gt,lo:u(gt,e.shoulder(q,1,[0,-.6,.8])),aero:u(gt,e.shoulder(ht,1,[0,-.9,.3]))}})();function V(q,nt,Q,et){let ct=(Q+et)/(r.ua+r.fa),gt=.422*ct,ht=-.3*ct,Mt=[.17,q[1]+ht,q[2]+Math.sqrt(gt*gt-ht*ht-.03*.03)],vt=u(nt,[-.03,-Q*Math.cos(20*n),Q*Math.sin(20*n)]);return{hood:Mt,pad:vt,bar:u(vt,[-.03,.035,et*.98])}}let K=Object.assign({crank:S,seat:u(G.pel,[0,-.098,-.015]),foot:x,wheel:d,bb:_},V(G.lo,G.aero,r.ua,r.fa)),L=(q,nt,Q,et,ct)=>{q.G=Object.assign({},K,V(nt,Q,et,ct))},E=(q,nt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},y,q),up:0,hover:0,stop:1,on:0,G:K,size:nt||1});function P(q,nt,Q){let et=Math.max(0,nt.v||0),ct=(Ut,W,Et)=>g(q,Ut,W,Et*1.6,Q);q.v=et,q.w+=et*Q/d,q.gt-=Q;let gt=Ut=>et/(s*d*D[Ut])*60,ht=78*q.st.cad*(nt.stand>.5?.82:1),Mt=96*q.st.cad;q.gt<=0&&(gt(q.g)>Mt&&q.g<D.length-1?(q.g++,q.gt=.45):gt(q.g)<ht&&q.g>0&&(q.g--,q.gt=.45));let vt=et<.35;ct("stop",vt?1:0,.22);let At=nt.coast||nt.air||vt,Ht=At?0:gt(q.g)/60;if(At){let Ut=vt?0:.25,W=vt?1:.5,Et=l((Ut-q.ph)/W)*W;q.cad=Math.min(q.cad+Q*2,Et<.004?0:Math.max(.12,Math.min(1.6,Et*5))),q.ph+=Math.min(Et,q.cad*Q),Et<.004&&(q.cad=0)}else ct("cad",Ht,.12),q.ph+=q.cad*Q;ct("lean",a(nt.lean||0,0,1),.3),ct("hover",nt.air?1:0,.1),ct("up",a(Math.max(nt.stand||0,nt.air?.55:0),0,1),.22),ct("on",At?0:1,.2)}let U=q=>.07*q.st.sway*c(q.up)*q.on*Math.sin(s*q.ph)+.07*c(q.stop),Z=q=>_/q.size;function X(q){let nt=U(q),Q=Math.cos(nt),et=Math.sin(nt),ct=Z(q);return gt=>{let ht=gt[0],Mt=gt[1]+ct;return[ht*Q+Mt*et,Mt*Q-ht*et,gt[2]]}}function I(q){let nt=q.G,Q=c(q.up),et=c(q.lean)*(1-Q),ct=c(q.stop),gt=c(q.hover),ht={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(q.w*.05),pt:0,tw:0,gL:0,gR:0},Mt=q.ph,vt=Math.sin(s*Mt),At=q.on,Ht=q.st,Ut=Nt=>o(o(o(z.lo[Nt],z.aero[Nt],et),z.up[Nt],Q),[16,24,4][Nt],ct)+(Nt===2?Ht.head:0)+(Nt<2?6*gt:0);N(ht,[Ut(0)+Q*At*2*Math.cos(s*2*Mt),Ut(1),Ut(2)]),ht.pt=.035*At*(1+Q)*Math.cos(s*Mt),ht.tw=-.03*At*(1+1.6*Q)*Math.cos(s*Mt),ht.pdrop=.03*At*vt*(1+Q);let W=Z(q),Et=u(G.pel,[0,W,0]),kt=[0,W+G.pel[1]+.02+.022*Math.cos(s*2*(Mt-.14))*At-.05*gt,o(-.06,-.12,gt)],Jt=[.03,.845,.03],_t=A(A(Et,kt,Q),Jt,ct);_t[0]+=-.028*Q*At*vt,q.pel=_t;let he=X(q),Xt=Nt=>p(he(Nt),_t);for(let[Nt,B,w]of[["R",-1,0],["L",1,.5]]){let rt=l(Mt+w),yt=B*.06,pt=o(O(rt,Ht),14,1-At)+7*Q*At+gt*4,Tt=Xt(u(Y(rt,[0,0,0]),[B*x,0,0])),[wt,ut]=F(Tt,pt,yt);if(B>0&&ct>0){let[xt,bt]=F([.2-_t[0],b*0-_t[1],.1-_t[2]],2,.16);wt=A(wt,xt,ct),wt[1]+=.1*Math.sin(Math.PI*ct),ut=v(A(ut,bt,ct))}let[dt,St]=m(e.hip(ht,B),wt,r.thigh,r.shin,[B*(.05+Ht.knee)+B*.03*Q,.35,1]);ht["t"+Nt]=dt,ht["s"+Nt]=St,ht["d"+Nt]=ut,ht["e"+Nt]=ut,ht["p"+Nt]=0,ht["y"+Nt]=yt;let Bt=A(nt.hood,nt.bar,et);Bt[1]+=.05*Math.sin(Math.PI*et),q.hand=Bt;let J=Xt([B*Bt[0],Bt[1],Bt[2]]),ft=A([B*.75,-1,-.3],[B*.35,-1,.1],et);[ht["a"+Nt],ht["f"+Nt]]=h(ht,B,J,ft)}return ht.lo=-_t[1],ht}let j=(q,nt,Q)=>e.frame({size:nt.unit?1:q.size,off:Q,bank:nt.bank,slope:nt.slope,yaw:nt.yaw,at:nt.at}),tt=(q,nt,Q)=>e.place(nt,j(q,Q,q.pel||u(G.pel,[0,Z(q),0])));function it(q,nt){let Q=q.G,et=X(q),ct=j(q,nt),gt=q.size,ht=(W,Et,kt)=>ct.pt(et([W,Et,kt])),Mt=d/gt,vt=Mt-_/gt,At={size:gt,radius:d,spin:q.w},Ht=Q.hood[2]-.115,Ut=Q.hood[1]-.045;At.bb=ht(0,0,0),At.rear=ht(0,vt,-R),At.front=ht(0,vt,Math.max(C,(d+.27)/gt)),At.seat=ht(0,Q.seat[1],Q.seat[2]),At.nose=ht(0,Q.seat[1]-.005,Q.seat[2]+.16),At.tail=ht(0,Q.seat[1]+.012,Q.seat[2]-.1),At.tailL=ht(.068,Q.seat[1]+.01,Q.seat[2]-.085),At.tailR=ht(-.068,Q.seat[1]+.01,Q.seat[2]-.085),At.seatTop=ht(0,Q.seat[1]*.8,Q.seat[2]*.8),At.headTop=ht(0,Ut-.05,Ht-.075),At.headLow=ht(0,Ut-.17,Ht-.035),At.stem=ht(0,Ut,Ht);for(let[W,Et]of[["L",1],["R",-1]]){let kt=q.hand||Q.hood;At["wrist"+W]=ht(Et*kt[0],kt[1],kt[2]),At["bar"+W]=ht(Et*Q.hood[0],Ut,Ht),At["hood"+W]=ht(Et*Q.hood[0],Q.hood[1]-.02,Q.hood[2]+.02),At["lever"+W]=ht(Et*Q.hood[0],Q.hood[1]+.045,Q.hood[2]+.075),At["drop1"+W]=ht(Et*Q.hood[0],Q.hood[1]-.12,Q.hood[2]-.005),At["drop2"+W]=ht(Et*Q.hood[0],Q.hood[1]-.145,Q.hood[2]-.12),At["pad"+W]=ht(Et*Q.pad[0],Q.pad[1]-.035,Q.pad[2]),At["aero"+W]=ht(Et*Q.bar[0],Q.bar[1]-.03,Q.bar[2]+.03),At["tip"+W]=ht(Et*Q.bar[0],Q.bar[1]+.03,Q.bar[2]+.1);let Jt=q.ph+(Et>0?.5:0),_t=Y(Jt,[0,0,0]);At["arm"+W]=ht(Et*.055,_t[1],_t[2]),At["ped"+W]=ht(Et*x,_t[1],_t[2]),At["pedal"+W]=ht(Et*(x+.045),_t[1],_t[2]),At["bb"+W]=ht(Et*.055,0,0)}return At.dir=W=>ct.dir(((Et,kt,Jt)=>[W[0]*kt+W[1]*Jt,W[1]*kt-W[0]*Jt,W[2]])(0,Math.cos(U(q)),Math.sin(U(q)))),At}i.TriBike={create:E,step:P,pose:I,body:tt,parts:it,GEOM:K,tune:L,TRUNK:z,STYLE:y,GEAR:D,pitch:O,bend:k,tilt:U},t&&(qo.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Sf=fn((pA,Qo)=>{(function(i){"use strict";let t=typeof Qo<"u"&&Qo.exports,e=t?_r():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:g,add:u,norm:p,loop:v,arm:A,blend:m}=e,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},y=.13,S=L=>L<1.3?o(.4,.61,a((L-.7)/.6,0,1)):.61+(L-1.3)*.596,M=(L,E)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:E||1,st:Object.assign({},h,L)}),b=L=>{L.one||(L.one=1)};function x(L,E,P){let U=Math.max(0,E.v||0)/L.size,Z=L.ph;g(L,"v",U,.6,P),g(L,"un",a(E.under||0,0,1),.6,P),g(L,"sp",L.v>.25||E.push>.05||L.one?1:0,.75,P),L.hit="",g(L,"push",E.push==null?a(L.v/1.3,0,1):a(E.push,0,1),.45,P),L.ph+=S(L.v)*L.st.rate*P,L.fp+=P*.55,Math.floor(L.ph)!==Math.floor(Z)&&(L.hit="left",L.n++),Math.floor(L.ph+.5)!==Math.floor(Z+.5)&&(L.hit="right",L.n++);let X=L.push>.08||L.one,I=L.up;if((X||l(L.up)>.22)&&(L.up+=P*o(.42,.72,L.push)),Math.floor(L.up)!==Math.floor(I)&&(L.one=0,X||(L.up=Math.floor(L.up))),L.kp+=L.un<.5?(L.ph-Z)*3:P*o(1.1,2.1,L.push),L.un<.5){let j=L.ph*3-L.kp;L.kp+=(j-Math.round(j))*f(P,.4)}}let d=(r.ua+r.fa)/.475,_=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],R=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],C=[.785,1],D=.875,H=(L,E)=>L<E?L/E*.43:.43+(L-E)/(1-E)*.57,O=(L,E)=>L<.43?L/.43*E:E+(L-.43)/.57*(1-E),Y=L=>a(.43-a((L.v-1.3)/.52,0,1)*.13+L.st.glide,.25,.55);function F(L,E,P,U,Z,X){for(let[I,j,tt]of[["L",1,0],["R",-1,.5]]){let it=s*(E+tt),q=(X||0)+P*Math.sin(it),nt=Math.pow(.5+.5*Math.cos(it+.35),1.4),Q=4+U*nt,et=q-Q,ct=24+11*Math.cos(it),gt=Z*.6,ht=(Mt,vt)=>[j*Mt+Math.sin(gt)*Math.sin(vt*n),-Math.cos(vt*n),Math.cos(gt)*Math.sin(vt*n)];L["t"+I]=p(ht(-.045,q)),L["s"+I]=p(ht(-.03,et)),L["d"+I]=p(ht(-.1,et+ct)),L["e"+I]=p(ht(-.1,et+ct-6)),L["p"+I]=0,L["y"+I]=0}}let k=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function z(L,E){let P=L.st,U=k(),Z=Y(L),X=O(D,Z),I=a((L.v-.7)/1.1,0,1),j=l(L.ph),tt=0,it=Math.floor(L.ph);if(P.breath)for(let[gt,ht]of[[1,0],[-1,.5]]){let Mt=L.ph+ht,vt=Math.floor(Mt-X+.5),At=vt*2+(gt<0?-1:0),Ht=P.breath===2?gt===P.side:(At%P.breath+P.breath)%P.breath===0,Ut=Mt-vt-X+.085;Ht&&(tt+=gt*(1-c((Math.abs(Ut)-.055)/.135)))}L.br=Math.abs(tt);let q=(52+9*Math.abs(tt))*P.roll,nt=Math.cos(s*(j-X));U.tw=q*n*nt,U.pt=25*n*P.roll*Math.cos(s*(j-X-.03)),U.hy=tt*88*n,U.br=L.br*.6;let Q=E.sight||0,et=-12-P.head-48*Q,ct=-4-10*Q;U.sp=[0,1,0],U.ch=[0,Math.cos(ct*n),Math.sin(ct*n)],U.hd=p([tt*.03,Math.cos(et*n*(1-.6*L.br)),Math.sin(et*n*(1-.6*L.br))]);for(let[gt,ht,Mt]of[["L",1,0],["R",-1,.5]]){let vt=H(l(j+Mt),Z),[At,Ht,Ut,W,Et,kt]=v(_,vt),Jt=e.shoulder(U,ht,[0,o(-.9,.7,c((Ht+.45)/.9)),0]),_t=vt>.4&&vt<.7?1-Math.abs(vt-.55)/.15:0;U["g"+gt]=0,[U["a"+gt],U["f"+gt]]=A(U,ht,u(Jt,[ht*At,Ht,Ut].map(he=>he*d)),[ht*W*o(1,P.elbow,_t),Et,kt])}return F(U,L.kp+.12,o(6,10,I)*P.kick,o(17,30,I)*P.kick,U.pt,11),U}function N(L){let E=k(),P=l(L.up),U=Math.sin(s*(P-.42))*o(2,5,L.push),Z=-6-16*c((P-.45)/.2)*(1-c((P-.8)/.18));E.sp=[0,Math.cos(U*.6*n),Math.sin(U*.6*n)],E.ch=[0,Math.cos(-U*n),Math.sin(-U*n)],E.hd=[0,Math.cos(Z*n),Math.sin(Z*n)],E.pt=.05*Math.sin(s*L.kp);for(let[X,I]of[["L",1],["R",-1]]){let[j,tt,it,q,nt,Q]=v(R,P),et=e.shoulder(E,I,[0,o(-.9,.9,c((tt+.45)/.9)),0]);E["g"+X]=0,[E["a"+X],E["f"+X]]=A(E,I,u(et,[I*j,tt,it].map(ct=>ct*d)),[I*q,nt,Q])}return F(E,L.kp,o(7,14,L.push)*L.st.kick,o(22,46,L.push)*L.st.kick,0,1),E}function G(L){let E=k(),P=L.fp,U=Math.sin(s*P*.4);E.sp=[0,Math.cos(5*n),Math.sin(5*n)],E.ch=[.02*U,Math.cos(3*n),Math.sin(3*n)],E.hd=[0,1,-.03],E.br=.3*U,E.tw=.05*U;for(let[Z,X,I]of[["L",1,0],["R",-1,.08]]){let j=s*(P+I),tt=e.shoulder(E,X,[0,-.5,0]);E["g"+Z]=0,[E["a"+Z],E["f"+Z]]=A(E,X,u(tt,[X*(.19+.11*Math.sin(j)),-.2+.035*Math.cos(j),.27-.06*Math.sin(j)]),[X*.8,-.6,-.4])}for(let[Z,X,I]of[["L",1,0],["R",-1,.5]]){let j=s*(P*.9+I),tt=34+17*Math.sin(j),it=50+24*Math.cos(j-.3),q=(nt,Q)=>p([X*nt,-Math.cos(Q*n),Math.sin(Q*n)]);E["t"+Z]=q(.14,tt),E["s"+Z]=q(.02,tt-it),E["d"+Z]=q(.05,tt-it+42+10*Math.sin(j)),E["e"+Z]=E["d"+Z],E["p"+Z]=0,E["y"+Z]=0}return E}function V(L,E){E=E||{};let P=c(L.sp),U=c(L.un),Z=null;if(P>0&&U<1&&(Z=z(L,E)),P>0&&U>0){let X=N(L);Z=Z?m(Z,X,U):X}if(P<1){let X=G(L);Z=Z?m(X,Z,P):X}return Z.lay=P,Z}function K(L,E,P){let U=E.lay==null?1:E.lay,Z=c(L.un),X=o(82*n,o(6.5*n,0,Z)+(P.pitch||0),U),I=P.at||[0,0,0],j=P.unit?1:L.size,tt=.008*Math.sin(s*2*L.ph)*U*(1-Z),it=(o(-.62,-y,U)+tt)*j*(1-Z)+.015*Math.sin(s*L.fp*.4)*(1-U);return e.place(E,e.frame({size:j,tip:Math.PI/2-X,yaw:P.yaw,bank:P.bank,at:[I[0],I[1]+it,I[2]]}))}i.TriSwim={create:M,step:x,pose:V,body:K,pull:b,rate:S,glide:Y,crawl:z,STYLE:h,DEEP:y,REC:C,warp:H,unwarp:O},t&&(Qo.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Xh=0,zl=1,Yh=2;var sr=1,qh=2,_s=3,mi=0,we=1,Te=2,Bi=0,Ms=1,kl=2,Hl=3,Gl=4,Da=5;var Ni=100,Qh=101,Jh=102,jh=103,Kh=104,Fa=200,Ba=201,Zh=202,$h=203,Vl=204,Wl=205,Na=206,Ua=207,tu=208,eu=209,nu=210,iu=211,su=212,ru=213,au=214,ea=0,na=1,ia=2,us=3,sa=4,ra=5,fs=6,aa=7,Xl=0,ou=1,lu=2,zn=0,Yl=1,ql=2,Ql=3,Jl=4,jl=5,Kl=6,Zl=7;var $l=300,$n=301,gi=302,rr=303,ar=304,oa=1e3,Bn=1001,la=1002,Me=1003,Oa=1004;var tc=1005;var We=1006,cu=1007;var ti=1008;var on=1009,ec=1010,nc=1011,As=1012,za=1013,Tn=1014,xn=1015,En=1016,ka=1017,Ha=1018,Ui=1020,ic=35902,sc=35899,rc=1021,ac=1022,Cn=1023,Un=1026,kn=1027,oc=1028,Ga=1029,vi=1030,Va=1031;var Wa=1033,or=33776,lr=33777,cr=33778,hr=33779,Xa=35840,Ya=35841,qa=35842,Qa=35843,Ja=36196,ja=37492,Ka=37496,Za=37488,$a=37489,ur=37490,to=37491,eo=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,vo=36494,xo=36495,yo=36283,_o=36284,fr=36285,Mo=36286;var ks=2300,ca=2301,$r=2302,Dl=2303,Fl=2400,Bl=2401,Nl=2402;var hu=3200;var lc=0,uu=1,Rn="",Ge="srgb",Hs="srgb-linear",Gs="linear",me="srgb";var ta=7680;var fu=519,du=512,pu=513,mu=514,cc=515,gu=516,vu=517,hc=518,uc=519,xu=35044,fc=35048;var dc="300 es",mn=2e3,Vs=2001;function Nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ud.Float16Array=Float16Array);function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=Ws("canvas");return i.style.display="block",i}var Mh={},ds=null;function pc(...i){let t="THREE."+i.shift();ds?ds("log",t,...i):console.log(t,...i)}function _u(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=_u(i);let t="THREE."+i.shift();if(ds)ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=_u(i);let t="THREE."+i.shift();if(ds)ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Nn(...i){let t=i.join(" ");t in Mh||(Mh[t]=!0,$t(...i))}function Mu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Au={[ea]:ea,[ia]:fs,[sa]:sa,[us]:ra,[na]:na,[fs]:ia,[aa]:aa,[ra]:us},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,ha=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function zd(i,t){return(i%t+t)%t}function ul(i,t,e){return(1-e)*i+e*t}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var ae=_c,vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],g=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],A=r[a+3];if(g!==A||c!==u||l!==p||f!==v){let m=c*u+l*p+f*v+g*A;m<0&&(u=-u,p=-p,v=-v,A=-A,m=-m);let h=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);h=Math.sin(h*y)/S,o=Math.sin(o*y)/S,c=c*h+u*o,l=l*h+p*o,f=f*h+v*o,g=g*h+A*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+v*o,g=g*h+A*o;let y=1/Math.sqrt(c*c+l*l+f*f+g*g);c*=y,l*=y,f*=y,g*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],g=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+f*g+c*p-l*u,t[e+1]=c*v+f*u+l*g-o*p,t[e+2]=l*v+f*p+o*u-c*g,t[e+3]=f*v-o*g-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),g=o(r/2),u=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*f*g+l*p*v,this._y=l*p*g-u*f*v,this._z=l*f*v+u*p*g,this._w=l*f*g-u*p*v;break;case"YXZ":this._x=u*f*g+l*p*v,this._y=l*p*g-u*f*v,this._z=l*f*v-u*p*g,this._w=l*f*g+u*p*v;break;case"ZXY":this._x=u*f*g-l*p*v,this._y=l*p*g+u*f*v,this._z=l*f*v+u*p*g,this._w=l*f*g-u*p*v;break;case"ZYX":this._x=u*f*g-l*p*v,this._y=l*p*g+u*f*v,this._z=l*f*v-u*p*g,this._w=l*f*g+u*p*v;break;case"YZX":this._x=u*f*g+l*p*v,this._y=l*p*g+u*f*v,this._z=l*f*v-u*p*g,this._w=l*f*g-u*p*v;break;case"XZY":this._x=u*f*g-l*p*v,this._y=l*p*g-u*f*v,this._z=l*f*v+u*p*g,this._w=l*f*g+u*p*v;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],g=e[10],u=n+o+g;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>g){let p=2*Math.sqrt(1+n-o-g);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>g){let p=2*Math.sqrt(1+o-n-g);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+g-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mc=class Mc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+c*l+a*g-o*f,this.y=n+c*f+o*l-r*g,this.z=s+c*g+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;var st=Mc,fl=new st,Ah=new vn,Ac=class Ac{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],g=n[7],u=n[2],p=n[5],v=n[8],A=s[0],m=s[3],h=s[6],y=s[1],S=s[4],M=s[7],b=s[2],x=s[5],d=s[8];return r[0]=a*A+o*y+c*b,r[3]=a*m+o*S+c*x,r[6]=a*h+o*M+c*d,r[1]=l*A+f*y+g*b,r[4]=l*m+f*S+g*x,r[7]=l*h+f*M+g*d,r[2]=u*A+p*y+v*b,r[5]=u*m+p*S+v*x,r[8]=u*h+p*M+v*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],g=f*a-o*l,u=o*c-f*r,p=l*r-a*c,v=e*g+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return t[0]=g*A,t[1]=(s*l-f*n)*A,t[2]=(o*n-s*a)*A,t[3]=u*A,t[4]=(f*e-s*c)*A,t[5]=(s*r-o*e)*A,t[6]=p*A,t[7]=(n*c-l*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var te=Ac,dl=new te,bh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:me,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var oe=Gd();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=Ws("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vd=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Wd=0,ml=new st,ze=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=We,a=ti,o=Cn,c=on,l=i.DEFAULT_ANISOTROPY,f=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=dr(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=$l;ze.DEFAULT_ANISOTROPY=1;var bc=class bc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],g=c[8],u=c[1],p=c[5],v=c[9],A=c[2],m=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(g-A)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(g+A)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(p+1)/2,b=(h+1)/2,x=(f+u)/4,d=(g+A)/4,_=(v+m)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=x/n,r=d/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=x/s,r=_/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=d/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(g-A)*(g-A)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(g-A)/y,this.z=(u-f)/y,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bc.prototype.isVector4=!0;var qt=bc,fa=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pa=class Pa{constructor(t,e,n,s,r,a,o,c,l,f,g,u,p,v,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,g,u,p,v,A,m)}set(t,e,n,s,r,a,o,c,l,f,g,u,p,v,A,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=g,h[14]=u,h[3]=p,h[7]=v,h[11]=A,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*g,v=o*f,A=o*g;e[0]=c*f,e[4]=-c*g,e[8]=l,e[1]=p+v*l,e[5]=u-A*l,e[9]=-o*c,e[2]=A-u*l,e[6]=v+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,p=c*g,v=l*f,A=l*g;e[0]=u+A*o,e[4]=v*o-p,e[8]=a*l,e[1]=a*g,e[5]=a*f,e[9]=-o,e[2]=p*o-v,e[6]=A+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,p=c*g,v=l*f,A=l*g;e[0]=u-A*o,e[4]=-a*g,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*f,e[9]=A-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,p=a*g,v=o*f,A=o*g;e[0]=c*f,e[4]=v*l-p,e[8]=u*l+A,e[1]=c*g,e[5]=A*l+u,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,v=o*c,A=o*l;e[0]=c*f,e[4]=A-u*g,e[8]=v*g+p,e[1]=g,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=p*g+v,e[10]=u-A*g}else if(t.order==="XZY"){let u=a*c,p=a*l,v=o*c,A=o*l;e[0]=c*f,e[4]=-g,e[8]=l*f,e[1]=u*g+A,e[5]=a*f,e[9]=p*g-v,e[2]=v*g-p,e[6]=o*f,e[10]=A*g+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,Yd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),Cr.crossVectors(en,ai),s[0]=ai.x,s[4]=Cr.x,s[8]=en.x,s[1]=ai.y,s[5]=Cr.y,s[9]=en.y,s[2]=ai.z,s[6]=Cr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],g=n[5],u=n[9],p=n[13],v=n[2],A=n[6],m=n[10],h=n[14],y=n[3],S=n[7],M=n[11],b=n[15],x=s[0],d=s[4],_=s[8],R=s[12],C=s[1],D=s[5],H=s[9],O=s[13],Y=s[2],F=s[6],k=s[10],z=s[14],N=s[3],G=s[7],V=s[11],K=s[15];return r[0]=a*x+o*C+c*Y+l*N,r[4]=a*d+o*D+c*F+l*G,r[8]=a*_+o*H+c*k+l*V,r[12]=a*R+o*O+c*z+l*K,r[1]=f*x+g*C+u*Y+p*N,r[5]=f*d+g*D+u*F+p*G,r[9]=f*_+g*H+u*k+p*V,r[13]=f*R+g*O+u*z+p*K,r[2]=v*x+A*C+m*Y+h*N,r[6]=v*d+A*D+m*F+h*G,r[10]=v*_+A*H+m*k+h*V,r[14]=v*R+A*O+m*z+h*K,r[3]=y*x+S*C+M*Y+b*N,r[7]=y*d+S*D+M*F+b*G,r[11]=y*_+S*H+M*k+b*V,r[15]=y*R+S*O+M*z+b*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],g=t[6],u=t[10],p=t[14],v=t[3],A=t[7],m=t[11],h=t[15],y=c*p-l*u,S=o*p-l*g,M=o*u-c*g,b=a*p-l*f,x=a*u-c*f,d=a*g-o*f;return e*(A*y-m*S+h*M)-n*(v*y-m*b+h*x)+s*(v*S-A*b+h*d)-r*(v*M-A*x+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],g=t[9],u=t[10],p=t[11],v=t[12],A=t[13],m=t[14],h=t[15],y=e*o-n*a,S=e*c-s*a,M=e*l-r*a,b=n*c-s*o,x=n*l-r*o,d=s*l-r*c,_=f*A-g*v,R=f*m-u*v,C=f*h-p*v,D=g*m-u*A,H=g*h-p*A,O=u*h-p*m,Y=y*O-S*H+M*D+b*C-x*R+d*_;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/Y;return t[0]=(o*O-c*H+l*D)*F,t[1]=(s*H-n*O-r*D)*F,t[2]=(A*d-m*x+h*b)*F,t[3]=(u*x-g*d-p*b)*F,t[4]=(c*C-a*O-l*R)*F,t[5]=(e*O-s*C+r*R)*F,t[6]=(m*M-v*d-h*S)*F,t[7]=(f*d-u*M+p*S)*F,t[8]=(a*H-o*C+l*_)*F,t[9]=(n*C-e*H-r*_)*F,t[10]=(v*x-A*M+h*y)*F,t[11]=(g*M-f*x-p*y)*F,t[12]=(o*R-a*D-c*_)*F,t[13]=(e*D-n*R+s*_)*F,t[14]=(A*S-v*b-m*y)*F,t[15]=(f*b-g*S+u*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,g=o+o,u=r*l,p=r*f,v=r*g,A=a*f,m=a*g,h=o*g,y=c*l,S=c*f,M=c*g,b=n.x,x=n.y,d=n.z;return s[0]=(1-(A+h))*b,s[1]=(p+M)*b,s[2]=(v-S)*b,s[3]=0,s[4]=(p-M)*x,s[5]=(1-(u+h))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(v+S)*d,s[9]=(m-y)*d,s[10]=(1-(u+A))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),c=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let l=1/a,f=1/o,g=1/c;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=f,Mn.elements[5]*=f,Mn.elements[6]*=f,Mn.elements[8]*=g,Mn.elements[9]*=g,Mn.elements[10]*=g,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=mn,c=!1){let l=this.elements,f=2*r/(e-t),g=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),v,A;if(c)v=r/(a-r),A=a*r/(a-r);else if(o===mn)v=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Vs)v=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=g,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=mn,c=!1){let l=this.elements,f=2/(e-t),g=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),v,A;if(c)v=1/(a-r),A=a/(a-r);else if(o===mn)v=-2/(a-r),A=-(a+r)/(a-r);else if(o===Vs)v=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=g,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Pa.prototype.isMatrix4=!0;var ge=Pa,Zi=new st,Mn=new ge,Xd=new st(0,0,0),Yd=new st(1,1,1),ai=new st,Cr=new st,en=new st,wh=new ge,Th=new vn,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],g=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,Eh=new st,$i=new vn,Yn=new ge,Rr=new st,Ns=new st,Qd=new st,Jd=new vn,Ch=new st(1,0,0),Rh=new st(0,1,0),Lh=new st(0,0,1),Ih={type:"added"},jd={type:"removed"},ts={type:"childadded",child:null},gl={type:"childremoved",child:null},vl=!0,xl=!0,rn=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new hi,n=new vn,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ns,Rr,this.up):Yn.lookAt(Rr,Ns,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Yn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),ts.child=t,this.dispatchEvent(ts),ts.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let g=c[l];r(t.shapes,g)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),g=a(t.shapes),u=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=t}};rn.DEFAULT_UP=new st(0,1,0);var gn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let A of t.hand.values()){let m=e.getJointPose(A,n),h=this._getHandJoint(l,A);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],u=f.position.distanceTo(g.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=zd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return oe.workingToColorSpace(Oe.copy(this),t),Math.round(le(Oe.r*255,0,255))*65536+Math.round(le(Oe.g*255,0,255))*256+Math.round(le(Oe.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let g=a-o;switch(l=f<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ge){oe.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ei),An.s===0&&(An.h=Ei.h),Ei.s===0&&(Ei.h=An.h);let n=ul(An.h,Ei.h,e),s=ul(An.s,Ei.s,e),r=ul(An.l,Ei.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new se;se.NAMES=bu;var qs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new st,qn=new st,_l=new st,Qn=new st,es=new st,ns=new st,Ph=new st,Ml=new st,Al=new st,bl=new st,Sl=new qt,wl=new qt,Tl=new qt,Qs=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),qn.subVectors(n,e),_l.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(qn),c=bn.dot(_l),l=qn.dot(qn),f=qn.dot(_l),g=a*l-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,p=(l*c-o*f)*u,v=(a*f-o*c)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),qn.subVectors(t,e),bn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),bn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),Ml.subVectors(t,n);let c=es.dot(Ml),l=ns.dot(Ml);if(c<=0&&l<=0)return e.copy(n);Al.subVectors(t,s);let f=es.dot(Al),g=ns.dot(Al);if(f>=0&&g<=f)return e.copy(s);let u=c*g-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(es,a);bl.subVectors(t,r);let p=es.dot(bl),v=ns.dot(bl);if(v>=0&&p<=v)return e.copy(r);let A=p*l-c*v;if(A<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(ns,o);let m=f*v-p*g;if(m<=0&&g-f>=0&&p-v>=0)return Ph.subVectors(r,s),o=(g-f)/(g-f+(p-v)),e.copy(s).addScaledVector(Ph,o);let h=1/(m+A+u);return a=A*h,o=u*h,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Us),Ir.subVectors(this.max,Us),is.subVectors(t.a,Us),ss.subVectors(t.b,Us),rs.subVectors(t.c,Us),!El(Zd,is,ss,rs,Ir)))return!1;oi.subVectors(ss,is),li.subVectors(rs,ss),Ci.subVectors(is,rs);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return El(e,is,ss,rs,Ir)?(Pr.crossVectors(oi,li),e=[Pr.x,Pr.y,Pr.z],El(e,is,ss,rs,Ir)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new st,new st,new st,new st,new st,new st,new st,new st],Sn=new st,Lr=new ui,is=new st,ss=new st,rs=new st,oi=new st,li=new st,Ci=new st,Us=new st,Ir=new st,Pr=new st,Ri=new st,Zd=[1,0,0,0,1,0,0,0,1];function El(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Ee=new st,Dr=new ae,$d=0,Le=class extends On{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.array)}};var Js=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},t0=new ui,Os=new st,Cl=new st,gs=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):t0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Cl)),this.expandByPoint(Os.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},e0=0,pn=new ge,Rl=new rn,as=new st,nn=new ui,zs=new ui,Dn=new st,Fr=new st,Br=new st,Xe=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?js:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fr.addVectors(this.boundingBox.min,nn.min),Br.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Fr),this.boundingBox.expandByPoint(Br)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fr.addVectors(nn.min,zs.min),Br.addVectors(nn.max,zs.max),nn.expandByPoint(Fr),nn.expandByPoint(Br)):(nn.expandByPoint(zs.min),nn.expandByPoint(zs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Dn.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(t,l),Dn.add(as)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new st,c[R]=new st;let f=new st,g=new st,u=new st,p=new ae,v=new ae,A=new ae,m=new st,h=new st;function y(R,C,D){l[R]=l[C]=l[D]=1,f.fromBufferAttribute(n,R),g.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,C),A.fromBufferAttribute(r,D),g.sub(f),u.sub(f),v.sub(p),A.sub(p);let H=1/(v.x*A.y-A.x*v.y);isFinite(H)&&(m.copy(g).multiplyScalar(A.y).addScaledVector(u,-v.y).multiplyScalar(H),h.copy(u).multiplyScalar(v.x).addScaledVector(g,-A.x).multiplyScalar(H),o[R].add(m),o[C].add(m),o[D].add(m),c[R].add(h),c[C].add(h),c[D].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,C=S.length;R<C;++R){let D=S[R],H=D.start,O=D.count;for(let Y=H,F=Math.min(t.count,H+O);Y<F;Y+=3)y(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let M=new st,b=new st,x=new st,d=new st;function _(R){x.fromBufferAttribute(s,R),d.copy(x);let C=o[R];M.copy(C),M.sub(x.multiplyScalar(x.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),b.crossVectors(d,C);let H=b.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,H)}for(let R=0,C=n.count;R<C;++R)l[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,a=new st,o=new st,c=new st,l=new st,f=new st,g=new st;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),A=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,m),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,g=o.normalized,u=new l.constructor(c.length*f),p=0,v=0;for(let A=0,m=c.length;A<m;A++){o.isInterleavedBufferAttribute?p=c[A]*o.data.stride+o.offset:p=c[A]*f;for(let h=0;h<f;h++)u[v++]=l[p++]}return new Le(u,f,g)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,g=l.length;f<g;f++){let u=l[f],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let g=0,u=l.length;g<u;g++){let p=l[g];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],g=r[l];for(let u=0,p=g.length;u<p;u++)f.push(g[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ll=new st,n0=new st,i0=new te,wn=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},s0=0,Pi=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Ms,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new st,Il=new st,Nr=new st,Ur=new st,pa=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Il.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Ur.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nr),o=Ur.dot(this.direction),c=-Ur.dot(Nr),l=Ur.lengthSq(),f=Math.abs(1-a*a),g,u,p,v;if(f>0)if(g=a*c-o,u=a*o-c,v=r*f,g>=0)if(u>=-v)if(u<=v){let A=1/f;g*=A,u*=A,p=g*(g+a*u+2*o)+u*(a*g+u+2*c)+l}else u=r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*c)+l;else u=-r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*c)+l;else u<=-v?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-c),r),p=-g*g+u*(u+2*c)+l):u<=v?(g=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-c),r),p=-g*g+u*(u+2*c)+l);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Il).addScaledVector(Nr,u),p}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-u.z)*g,c=(t.max.z-u.z)*g):(o=(t.max.z-u.z)*g,c=(t.min.z-u.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,g=t.x-a.x,u=t.y-a.y,p=t.z-a.z,v=e.x-a.x,A=e.y-a.y,m=e.z-a.z,h=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(c),b=Math.abs(l),x=Math.abs(f),d,_,R,C,D,H,O,Y,F,k,z,N;if(M>=b&&M>=x?(R=c,H=g,F=v,N=h,c>=0?(d=l,_=f,C=u,D=p,O=A,Y=m,k=y,z=S):(d=f,_=l,C=p,D=u,O=m,Y=A,k=S,z=y)):b>=x?(R=l,H=u,F=A,N=y,l>=0?(d=f,_=c,C=p,D=g,O=m,Y=v,k=S,z=h):(d=c,_=f,C=g,D=p,O=v,Y=m,k=h,z=S)):(R=f,H=p,F=m,N=S,f>=0?(d=c,_=l,C=g,D=u,O=v,Y=A,k=h,z=y):(d=l,_=c,C=u,D=g,O=A,Y=v,k=y,z=h)),R===0)return null;let G=d/R,V=_/R,K=1/R,L=C-G*H,E=D-V*H,P=O-G*F,U=Y-V*F,Z=k-G*N,X=z-V*N,I=Z*U-X*P,j=L*X-E*Z,tt=P*E-U*L;if(s){if(I<0||j<0||tt<0)return null}else if((I<0||j<0||tt<0)&&(I>0||j>0||tt>0))return null;let it=I+j+tt;if(it===0)return null;let q=K*(I*H+j*F+tt*N);return(it>0?q<0:q>0)?null:this.at(q/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ma=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dh=new ge,Li=new pa,Or=new gs,Fh=new st,zr=new st,kr=new st,Hr=new st,Bh=new st,Nh=new st,Uh=new st,Gr=new ae,Vr=new ae,Wr=new ae,Pl=new qt,Xr=new qt,Oh=new st,Yr=new st,Ae=class extends rn{constructor(t=new Xe,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Xr.setScalar(0);for(let l=0,f=a.length;l<f;l++){let g=c[l];g!==0&&(Pl.fromBufferAttribute(a[l],e),o?Xr.addScaledVector(Pl,g):Xr.addScaledVector(Pl.sub(n),g))}n.add(Xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Or.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Or,Fh)===null||Li.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=u.length;v<A;v++){let m=u[v],h=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,b=S;M<b;M+=3){let x=o.getX(M),d=o.getX(M+1),_=o.getX(M+2);s=qr(this,h,t,n,l,f,g,x,d,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let m=v,h=A;m<h;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=qr(this,a,t,n,l,f,g,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,A=u.length;v<A;v++){let m=u[v],h=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,b=S;M<b;M+=3){let x=M,d=M+1,_=M+2;s=qr(this,h,t,n,l,f,g,x,d,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),A=Math.min(c.count,p.start+p.count);for(let m=v,h=A;m<h;m+=3){let y=m,S=m+1,M=m+2;s=qr(this,a,t,n,l,f,g,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function r0(i,t,e,n,s,r,a,o){let c;if(t.side===we?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===mi,o),c===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:i}}function qr(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,zr),i.getVertexAttribute("position",c,kr),i.getVertexAttribute("position",l,Hr);let f=r0(i,t,e,n,zr,kr,Hr,Oh);if(f){let g=new st;Qs.getBarycoord(Oh,zr,kr,Hr,g),s&&(i.getVertexAttribute("uv",o,Gr),i.getVertexAttribute("uv",c,Vr),i.getVertexAttribute("uv",l,Wr),f.uv=new ae().addScaledVector(Gr,g.x).addScaledVector(Vr,g.y).addScaledVector(Wr,g.z)),r&&(i.getVertexAttribute("uv1",o,Gr),i.getVertexAttribute("uv1",c,Vr),i.getVertexAttribute("uv1",l,Wr),f.uv1=new ae().addScaledVector(Gr,g.x).addScaledVector(Vr,g.y).addScaledVector(Wr,g.z)),a&&(i.getVertexAttribute("normal",o,Bh),i.getVertexAttribute("normal",c,Nh),i.getVertexAttribute("normal",l,Uh),f.normal=new st().addScaledVector(Bh,g.x).addScaledVector(Nh,g.y).addScaledVector(Uh,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new st,materialIndex:0};Qs.getNormal(zr,kr,Hr,u.normal),f.face=u,f.barycoord=g}return f}var vs=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Me,f=Me,g,u){super(null,a,o,c,l,f,s,r,g,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ii=new gs,a0=new ae(.5,.5),Qr=new st,Di=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],g=r[5],u=r[6],p=r[7],v=r[8],A=r[9],m=r[10],h=r[11],y=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-a,p-f,h-v,b-y).normalize(),s[1].setComponents(l+a,p+f,h+v,b+y).normalize(),s[2].setComponents(l+o,p+g,h+A,b+S).normalize(),s[3].setComponents(l-o,p-g,h-A,b-S).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,p-u,h-m,b-M).normalize();else if(s[4].setComponents(l-c,p-u,h-m,b-M).normalize(),e===mn)s[5].setComponents(l+c,p+u,h+m,b+M).normalize();else if(e===Vs)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=a0.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new ge,ga=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zs=class extends ze{constructor(t=[],e=$n,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Zn=class extends ze{constructor(t,e,n=Tn,s,r,a,o=Me,c=Me,l,f=Un,g=1){if(f!==Un&&f!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:g};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$s=class extends Zn{constructor(t,e=Tn,n=$n,s,r,a=Me,o=Me,c,l=Un){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xs=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],g=[],u=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(g,2));function v(A,m,h,y,S,M,b,x,d,_,R){let C=M/d,D=b/_,H=M/2,O=b/2,Y=x/2,F=d+1,k=_+1,z=0,N=0,G=new st;for(let V=0;V<k;V++){let K=V*D-O;for(let L=0;L<F;L++){let E=L*C-H;G[A]=E*y,G[m]=K*S,G[h]=Y,l.push(G.x,G.y,G.z),G[A]=0,G[m]=0,G[h]=x>0?1:-1,f.push(G.x,G.y,G.z),g.push(L/d),g.push(1-V/_),z+=1}}for(let V=0;V<_;V++)for(let K=0;K<d;K++){let L=u+K+F*V,E=u+K+F*(V+1),P=u+(K+1)+F*(V+1),U=u+(K+1)+F*V;c.push(L,E,U),c.push(E,P,U),N+=6}o.addGroup(p,N,R),p+=N,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fi=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,g=t/o,u=e/c,p=[],v=[],A=[],m=[];for(let h=0;h<f;h++){let y=h*u-a;for(let S=0;S<l;S++){let M=S*g-r;v.push(M,-y,0),A.push(0,0,1),m.push(S/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let S=y+l*h,M=y+l*(h+1),b=y+1+l*(h+1),x=y+1+l*h;p.push(S,M,x),p.push(M,b,x)}this.setIndex(p),this.setAttribute("position",new qe(v,3)),this.setAttribute("normal",new qe(A,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Su={clone:Oi,merge:ke},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xa=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_a=class extends fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=t,o=2*e-n;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bl:a=t,c=2*n-e;break;case Nl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),A=v*v,m=A*v,h=-u*m+2*u*A-u*v,y=(1+u)*m+(-1.5-2*u)*A+(-.5+u)*v+1,S=(-1-p)*m+(1.5+p)*A+.5*v,M=p*m-p*A;for(let b=0;b!==o;++b)r[b]=h*a[f+b]+y*a[l+b]+S*a[c+b]+M*a[g+b];return r}},Ma=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),g=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*g+a[c+u]*f;return r}},Aa=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ba=class extends fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,g=this.outTangents;if(!f||!g){let v=(n-e)/(s-e),A=1-v;for(let m=0;m!==o;++m)r[m]=a[l+m]*A+a[c+m]*v;return r}let u=o*2,p=t-1;for(let v=0;v!==o;++v){let A=a[l+v],m=a[c+v],h=p*u+v*2,y=g[h],S=g[h+1],M=t*u+v*2,b=f[M],x=f[M+1],d=u0(n,e,y,b,s);r[v]=wu(d,A,S,x,m)}return r}};function wu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function h0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=h0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jr(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return $r;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jr(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jr(this.settings)&&(Gh(this.settings.inTangents,t),Gh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Od(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let g=o*n,u=g-n,p=g+n;for(let v=0;v!==n;++v){let A=e[g+v];if(A!==e[u+v]||A!==e[p+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let g=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[g+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ca;var di=class extends an{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=ks;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var wa=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="number";var Ta=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},er=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=ks;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,g){return l.push(f,g),this},this.removeHandler=function(f){let g=l.indexOf(f);return g!==-1&&l.splice(g,2),this},this.getHandler=function(f){for(let g=0,u=l.length;g<u;g+=2){let p=l[g],v=l[g+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new Ca,Ra=class{constructor(t){this.manager=t!==void 0?t:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=new st,Kr=new vn,Fn=new st,nr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,Kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Kr,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jr,Kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Kr,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ci=new st,Vh=new ae,Wh=new ae,Ve=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Wh),e.subVectors(Wh,Vh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var La=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ir=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ls=-90,cs=1,ys=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new Ve(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new Ve(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new Ve(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new Ve(ls,cs,t,e);c.layers=this.layers,this.add(c);let l=new Ve(ls,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,g=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,u,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ia=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",f0=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",d0="[^"+vc.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",xc),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),x0=new RegExp("^"+p0+m0+g0+v0+"$"),y0=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],Ul=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Ul;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var Sc=class Sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var Ol=Sc;function yc(i,t,e,n){let s=_0(n);switch(e){case rc:return i*t;case oc:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case vi:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case ac:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case ja:case Za:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ur:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case vo:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(i){switch(i){case on:case ec:return{byteLength:1,components:1};case As:case nc:case En:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case Tn:case za:case xn:return{byteLength:4,components:1};case ic:case sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(c,l){let f=c.array,g=c.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,f,g),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,f){let g=l.array,u=l.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,g);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let A=u[p],m=u[v];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++p,u[p]=m)}u.length=p+1;for(let v=0,A=u.length;v<A;v++){let m=u[v];i.bufferSubData(f,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mp=`#ifdef USE_ANISOTROPY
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,Ap=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:E0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:L0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:D0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:V0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:Y0,common:q0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:J0,displacementmap_vertex:j0,emissivemap_fragment:K0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:ap,fog_pars_vertex:op,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:fp,lights_lambert_pars_fragment:dp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:vp,lights_phong_fragment:xp,lights_phong_pars_fragment:yp,lights_physical_fragment:_p,lights_physical_pars_fragment:Mp,lights_fragment_begin:Ap,lights_fragment_maps:bp,lights_fragment_end:Sp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Lp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Op,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Vp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:jp,opaque_fragment:Kp,packing:Zp,premultiplied_alpha_fragment:$p,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:fm,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:_m,uv_vertex:Mm,worldpos_vertex:Am,background_vert:bm,background_frag:Sm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Cm,depth_vert:Rm,depth_frag:Lm,distance_vert:Im,distance_frag:Pm,equirect_vert:Dm,equirect_frag:Fm,linedashed_vert:Bm,linedashed_frag:Nm,meshbasic_vert:Um,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:Ym,meshphysical_vert:qm,meshphysical_frag:Qm,meshtoon_vert:Jm,meshtoon_frag:jm,points_vert:Km,points_frag:Zm,shadow_vert:$m,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},gr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:we,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=We),new ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Ae(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$n||t.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function To(i,t,e){return new gr(i,{minFilter:ti,generateMipmaps:t,type:En,colorSpace:Hs,depthBuffer:e})}function Ss(i,t,e){return new be({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:we,blending:Bi,depthTest:!1,depthWrite:!1})}function Eu(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cu(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,Ru=256,sg=512,Ec=class{constructor(t){this._cubeMapGenerator=new wo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ao(6/r),16),ig),o=Math.min(2*a,Ru),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=To(a,!1,!1),n.texture.minFilter=We);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rg());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(g.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$n||t.mapping===gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),Ru),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=To(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rg(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:ke([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:ke([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:ke([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:ke([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:ke([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:ke([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:ke([Ft.points,Ft.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:ke([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:ke([Ft.common,Ft.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:ke([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:ke([Ft.sprite,Ft.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:ke([Ft.common,Ft.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:ke([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Gn.physical={uniforms:ke([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var bo={r:0,b:0,g:0},ag=new ge,Ju=new te;Ju.set(-1,0,0,0,1,0,0,0,1);function og(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,c,l,f=null,g=0,u=null,p=new WeakMap,v=null;function A(b){let x=b.isScene===!0?b.background:null;if(x&&x.isTexture){let d=x.mapping;(d===$n||d===gi||d===rr||d===ar)&&b.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=m(b):x=t.get(x)}return x}function m(b){let x=b.background,d=p.get(b);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(b,d));let _=b.backgroundBlurriness;if(d.texture!==x||d.version!==x.pmremVersion||d.blurriness!==_){let R=x.image;if(!(R&&(x.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new Ec(i)),d.renderTarget=v.fromTexture(x,_,d.renderTarget),d.texture!==x&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),x.addEventListener("dispose",d.onTextureDispose),d.texture=x),d.version=x.pmremVersion,d.blurriness=_}return d.renderTarget.texture}function h(b){let x=!1,d=A(b);d===null?S(a,o):d&&d.isColor&&(S(d,1),x=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,x){let d=A(x);d&&d.isCubeTexture?(l===void 0&&(l=new Ae(new xs(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Oi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(x.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ju),l.material.toneMapped=oe.getTransfer(d.colorSpace)!==me,(f!==d||g!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,g=d.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Ae(new Fi(2,2),new be({name:"BackgroundMaterial",uniforms:Oi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(d.colorSpace)!==me,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||g!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,g=d.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function S(b,x){b.getRGB(bo,gc(i)),e.buffers.color.setClear(bo.r,bo.g,bo.b,x,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),o=x,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:h,addToRenderList:y,dispose:M}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,H,O,Y,F){let k=!1,z=g(D,Y,O,H);r!==z&&(r=z,l(r.object)),k=p(D,Y,O,F),k&&v(D,Y,O,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(D,H,O,Y),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function g(D,H,O,Y){let F=Y.wireframe===!0,k=n[H.id];k===void 0&&(k={},n[H.id]=k);let z=D.isInstancedMesh===!0?D.id:0,N=k[z];N===void 0&&(N={},k[z]=N);let G=N[O.id];G===void 0&&(G={},N[O.id]=G);let V=G[F];return V===void 0&&(V=u(c()),G[F]=V),V}function u(D){let H=[],O=[],Y=[];for(let F=0;F<e;F++)H[F]=0,O[F]=0,Y[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:Y,object:D,attributes:{},index:null}}function p(D,H,O,Y){let F=r.attributes,k=H.attributes,z=0,N=O.getAttributes();for(let G in N)if(N[G].location>=0){let K=F[G],L=k[G];if(L===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(L=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(L=D.instanceColor)),K===void 0||K.attribute!==L||L&&K.data!==L.data)return!0;z++}return r.attributesNum!==z||r.index!==Y}function v(D,H,O,Y){let F={},k=H.attributes,z=0,N=O.getAttributes();for(let G in N)if(N[G].location>=0){let K=k[G];K===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let L={};L.attribute=K,K&&K.data&&(L.data=K.data),F[G]=L,z++}r.attributes=F,r.attributesNum=z,r.index=Y}function A(){let D=r.newAttributes;for(let H=0,O=D.length;H<O;H++)D[H]=0}function m(D){h(D,0)}function h(D,H){let O=r.newAttributes,Y=r.enabledAttributes,F=r.attributeDivisors;O[D]=1,Y[D]===0&&(i.enableVertexAttribArray(D),Y[D]=1),F[D]!==H&&(i.vertexAttribDivisor(D,H),F[D]=H)}function y(){let D=r.newAttributes,H=r.enabledAttributes;for(let O=0,Y=H.length;O<Y;O++)H[O]!==D[O]&&(i.disableVertexAttribArray(O),H[O]=0)}function S(D,H,O,Y,F,k,z){z===!0?i.vertexAttribIPointer(D,H,O,F,k):i.vertexAttribPointer(D,H,O,Y,F,k)}function M(D,H,O,Y){A();let F=Y.attributes,k=O.getAttributes(),z=H.defaultAttributeValues;for(let N in k){let G=k[N];if(G.location>=0){let V=F[N];if(V===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let K=V.normalized,L=V.itemSize,E=t.get(V);if(E===void 0)continue;let P=E.buffer,U=E.type,Z=E.bytesPerElement,X=U===i.INT||U===i.UNSIGNED_INT||V.gpuType===za;if(V.isInterleavedBufferAttribute){let I=V.data,j=I.isInterleavedBuffer===!0?I.stride:I.itemSize,tt=V.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)h(G.location+it,I.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let it=0;it<G.locationSize;it++)m(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,P);for(let it=0;it<G.locationSize;it++)S(G.location+it,L/G.locationSize,U,K,j*Z,(tt+L/G.locationSize*it)*Z,X)}else{if(V.isInstancedBufferAttribute){for(let I=0;I<G.locationSize;I++)h(G.location+I,V.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let I=0;I<G.locationSize;I++)m(G.location+I);i.bindBuffer(i.ARRAY_BUFFER,P);for(let I=0;I<G.locationSize;I++)S(G.location+I,L/G.locationSize,U,K,L*Z,L/G.locationSize*I*Z,X)}}else if(z!==void 0){let K=z[N];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}y()}function b(){R();for(let D in n){let H=n[D];for(let O in H){let Y=H[O];for(let F in Y){let k=Y[F];for(let z in k)f(k[z].object),delete k[z];delete Y[F]}}delete n[D]}}function x(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let O in H){let Y=H[O];for(let F in Y){let k=Y[F];for(let z in k)f(k[z].object),delete k[z];delete Y[F]}}delete n[D.id]}function d(D){for(let H in n){let O=n[H];for(let Y in O){let F=O[Y];if(F[D.id]===void 0)continue;let k=F[D.id];for(let z in k)f(k[z].object),delete k[z];delete F[D.id]}}}function _(D){for(let H in n){let O=n[H],Y=D.isInstancedMesh===!0?D.id:0,F=O[Y];if(F!==void 0){for(let k in F){let z=F[k];for(let N in z)f(z[N].object),delete z[N];delete F[k]}delete O[Y],Object.keys(O).length===0&&delete n[H]}}}function R(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:x,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:A,enableAttribute:m,disableUnusedAttributes:y}}function cg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Cn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let _=d===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==on&&d!==xn&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&($t("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:x}}function ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let p=g.length!==0||u||n!==0||s;return s=u,n=g.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){e=f(g,u,0)},this.setState=function(g,u,p){let v=g.clippingPlanes,A=g.clipIntersection,m=g.clipShadows,h=i.get(g);if(!s||v===null||v.length===0||r&&!m)r?f(null):l();else{let y=r?0:n,S=y*4,M=h.clippingState||null;c.value=M,M=f(v,u,S,p);for(let b=0;b!==S;++b)M[b]=e[b];h.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,u,p,v){let A=g!==null?g.length:0,m=null;if(A!==0){if(m=c.value,v!==!0||m===null){let h=p+A*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,M=p;S!==A;++S,M+=4)a.copy(g[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}var Lu=256,fg=3,dg=20,ju=256,Ku=16,pg=3,mg=new st,gg=new se,Eo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(gg));let m=new ys(n,s,f);return m.position.copy(o),m.update(c,t),c.autoClear=g,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,t.background=A,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,Ao(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===gi?this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=To(t,!1,!1),n=Math.log2(t)-fg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=To(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vg(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function xg(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function yg(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function _g(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===rr||p===ar)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let A=new gr(v.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",l),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===rr||p===ar,A=p===$n||p===gi;if(v||A){let m=e.get(u),h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Eo(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return v&&y&&y.height>0||A&&y&&c(y)?(n===null&&(n=new Eo(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,p){return p===rr?u.mapping=$n:p===ar&&(u.mapping=gi),u}function c(u){let p=0,v=6;for(let A=0;A<v;A++)u[A]!==void 0&&p++;return p===v}function l(u){let p=u.target;p.removeEventListener("dispose",l);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let A=r.get(v);A&&(t.remove(A),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function l(v,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function f(v){let A=v.attributes;for(let m in A)t.update(A[m],i.ARRAY_BUFFER)}function g(v){let A=v.index,m=v.attributes.position,h=0;if(m===void 0)return;let y=A!==null?A.count:m.count-1,S=m.count>=65535?js:Js,M=new S(Math.ceil(y/3)*6,1),b=M.array;if(A!==null){let d=A.array;h=A.version;for(let _=0,R=0;_<y;_+=3){let C=d[_+0],D=d[_+1],H=d[_+2];b[R++]=C,b[R++]=D,b[R++]=D,b[R++]=H,b[R++]=H,b[R++]=C}}else{h=m.version;for(let d=0,_=0;d<y;d+=3){let R=d+0,C=d+1,D=d+2;b[_++]=R,b[_++]=C,b[_++]=C,b[_++]=D,b[_++]=D,b[_++]=R}}M.version=h;let x=r.get(v);x&&t.remove(x),r.set(v,M)}function u(v){let A=r.get(v);if(A){let m=v.index;m!==null&&A.version<m.version&&g(v)}else g(v);return r.get(v)}function p(){for(let v in s){let A=s[v].deref();A!==void 0&&c(A)}}return{get:l,update:f,getWireframeAttribute:u,dispose:p}}function bg(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function c(g,u){i.drawElements(n,u,r,g*a),e.update(u,n,1)}function l(g,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,g*a,p),e.update(u,n,p))}function f(g,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,p);let A=0;for(let m=0;m<p;m++)A+=u[m];e.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Sg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,t,e){let n=new WeakMap,s=new qt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==g){let R=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),v===!0&&(S=2),A===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let x=new Float32Array(M*b*4*g),d=new Xs(x,M,b,g);d.type=xn,d.needsUpdate=!0;let _=S*4;for(let C=0;C<g;C++){let D=m[C],H=h[C],O=y[C],Y=M*b*4*C;for(let F=0;F<D.count;F++){let k=F*_;p===!0&&(s.fromBufferAttribute(D,F),x[Y+k+0]=s.x,x[Y+k+1]=s.y,x[Y+k+2]=s.z,x[Y+k+3]=0),v===!0&&(s.fromBufferAttribute(H,F),x[Y+k+4]=s.x,x[Y+k+5]=s.y,x[Y+k+6]=s.z,x[Y+k+7]=0),A===!0&&(s.fromBufferAttribute(O,F),x[Y+k+8]=s.x,x[Y+k+9]=s.y,x[Y+k+10]=s.z,x[Y+k+11]=O.itemSize===4?s.w:1)}}u={count:g,texture:d,size:new ae(M,b)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<l.length;A++)p+=l[A];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tg(i,t,e,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,g=l.geometry,u=t.get(l,g);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Eg={[Yl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function Cg(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Xe;f.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qe([0,2,0,0,2,0],2));let g=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(f,g),p=new La(-1,1,1,-1,0,1),v=null,A=null,m=!1,h,y=null,S=[],M=!1,b=performance.now();this.setSize=function(x,d){a.setSize(x,d),o!==null&&o.setSize(x,d),c!==null&&c.setSize(x,d);for(let _=0;_<S.length;_++){let R=S[_];R.setSize&&R.setSize(x,d)}},this.setEffects=function(x){S=x,M=S.length>0&&S[0].isRenderPass===!0;let d=a.width,_=a.height;S.length>0&&o===null&&(o=new sn(d,_,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new sn(d,_,{type:En,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Zn(d,_),r===!0&&(l.format=kn,l.type=Ui)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<S.length;C++){let D=S[C];D.setSize&&D.setSize(d,_),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(x,d){if(m||x.toneMapping===zn&&S.length===0)return!1;if(y=d,d!==null){let _=d.width,R=d.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return M===!1&&x.setRenderTarget(a),h=x.toneMapping,x.toneMapping=zn,!0},this.hasRenderPass=function(){return M},this.end=function(x){x.toneMapping=h,m=!0;let d=performance.now(),_=(d-b)/1e3;b=d;let R=a,C=o;for(let D=0;D<S.length;D++){let H=S[D];H.enabled!==!1&&(H.render(x,C,R,_),H.needsSwap!==!1&&(R=C,C=C===o?c:o))}if(v!==x.outputColorSpace||A!==x.toneMapping){v=x.outputColorSpace,A=x.toneMapping,g.defines={},oe.getTransfer(v)===me&&(g.defines.SRGB_TRANSFER="");let D=Eg[A];D&&(g.defines[D]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=R.texture,x.setRenderTarget(y),x.render(u,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),g.dispose()}}var Zu=new ze,$u=new Zn(1,1),tf=new $s(1),ef=new Xs,nf=new da,sf=new Zs,Iu=[],Pu=[],Du=new Float32Array(16),Fu=new Float32Array(9),Bu=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),Pe(e,n)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Fu.set(n),i.uniformMatrix3fv(this.addr,!1,Fu),Pe(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Pe(e,n)}}function Ng(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Lo(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo($u):r=Zu,e.setTexture2D(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(tf):r=sf,e.setTextureCube(t||r,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function Qg(i){switch(i){case 5126:return Rg;case 35664:return Lg;case 35665:return Ig;case 35666:return Pg;case 35674:return Dg;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return qg}}function Jg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Kg(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Zg(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function $g(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tv(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ev(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nv(i,t){i.uniform1iv(this.addr,t)}function iv(i,t){i.uniform2iv(this.addr,t)}function sv(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function av(i,t){i.uniform1uiv(this.addr,t)}function ov(i,t){i.uniform2uiv(this.addr,t)}function lv(i,t){i.uniform3uiv(this.addr,t)}function cv(i,t){i.uniform4uiv(this.addr,t)}function hv(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo($u):a=Zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function uv(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nf,r[a])}function fv(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(tf):a=sf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dv(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ef,r[a])}function pv(i){switch(i){case 5126:return Jg;case 35664:return jg;case 35665:return Kg;case 35666:return Zg;case 35674:return $g;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nu(e,l===void 0?new Cc(o,i,t):new Rc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Lc(o),Nu(e,g)),e=g}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);mv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gv=37297,vv=0;function xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ou=new te;function yv(i){oe._getMatrix(Ou,oe.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xv(i.getShaderSource(t),o)}else return r}function _v(i,t){let e=yv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[Yl]:"Linear",[ql]:"Reinhard",[Ql]:"Cineon",[Jl]:"ACESFilmic",[Kl]:"AgX",[Zl]:"Neutral",[jl]:"Custom"};function Av(i,t){let e=Mv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new st;function bv(){oe.getLuminanceCoefficients(So);let i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Ev,Cv)}function Cv(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ic(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(Rv,Lv)}function Lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Iv={[sr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[gi]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function Uv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Pv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Fv(e),g=Nv(e),u=Sv(e),p=wv(r),v=s.createProgram(),A,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(A=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?re.tonemapping_pars_fragment:"",e.toneMapping!==zn?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=Ic(a),a=ku(a,e),a=Hu(a,e),o=Ic(o),o=ku(o,e),o=Hu(o,e),a=Gu(a),o=Gu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=h+A+a,S=h+m+o,M=Uu(s,s.VERTEX_SHADER,y),b=Uu(s,s.FRAGMENT_SHADER,S);s.attachShader(v,M),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(b)||"",Y=D.trim(),F=H.trim(),k=O.trim(),z=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,b);else{let G=zu(s,M,"vertex"),V=zu(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+G+`
`+V)}else Y!==""?$t("WebGLProgram: Program Info Log:",Y):(F===""||k==="")&&(N=!1);N&&(C.diagnostics={runnable:z,programLog:Y,vertexShader:{log:F,prefix:A},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(b),d=new bs(s,v),_=Tv(s,v)}let d;this.getUniforms=function(){return d===void 0&&x(this),d};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,gv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}var Ov=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dc(t),e.set(t,n)),n}},Dc=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function zv(i){return i===vi||i===ur||i===fr}function kv(i,t,e,n,s,r){let a=new Ys,o=new Pc,c=new Set,l=[],f=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,_,R,C,D,H){let O=C.fog,Y=D.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||F,k),N=u[d.type],G=n.precision;d.precision!==null&&(G=n.getMaxPrecision(d.precision),G!==d.precision&&$t("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let V=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,K=V!==void 0?V.length:0,L=0;Y.morphAttributes.position!==void 0&&(L=1),Y.morphAttributes.normal!==void 0&&(L=2),Y.morphAttributes.color!==void 0&&(L=3);let E,P,U,Z;if(N){let Pt=Gn[N];E=Pt.vertexShader,P=Pt.fragmentShader}else{E=d.vertexShader,P=d.fragmentShader;let Pt=o.getVertexShaderStage(d),Gt=o.getFragmentShaderStage(d);o.update(d,Pt,Gt),U=Pt.id,Z=Gt.id}let X=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),j=D.isInstancedMesh===!0,tt=D.isBatchedMesh===!0,it=!!d.map,q=!!d.matcap,nt=!!z,Q=nt&&z.isPMREMTexture===!0,et=!!d.aoMap,ct=!!d.lightMap,gt=!!d.bumpMap&&d.wireframe===!1,ht=!!d.normalMap,Mt=!!d.displacementMap,vt=!!d.emissiveMap,At=!!d.metalnessMap,Ht=!!d.roughnessMap,Ut=d.anisotropy>0,W=d.clearcoat>0,Et=d.diffuseRoughness>0,kt=d.dispersion>0,Jt=d.retroreflectivity>0,_t=d.iridescence>0,he=d.sheen>0,Xt=d.transmission>0,Nt=Ut&&!!d.anisotropyMap,B=W&&!!d.clearcoatMap,w=W&&!!d.clearcoatNormalMap,rt=W&&!!d.clearcoatRoughnessMap,yt=Et&&!!d.diffuseRoughnessMap,pt=_t&&!!d.iridescenceMap,Tt=_t&&!!d.iridescenceThicknessMap,wt=he&&!!d.sheenColorMap,ut=he&&!!d.sheenRoughnessMap,dt=!!d.specularMap,St=!!d.specularColorMap,Bt=!!d.specularIntensityMap,J=Xt&&!!d.transmissionMap,ft=Xt&&!!d.thicknessMap,xt=!!d.gradientMap,bt=!!d.alphaMap,Lt=d.alphaTest>0,It=!!d.alphaHash,Kt=!!d.extensions,mt=zn;d.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(mt=i.toneMapping);let ee=Q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:E,fragmentShader:P,defines:d.defines,customVertexShaderID:U,customFragmentShaderID:Z,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:tt,batchingColor:tt&&D._colorsTexture!==null,instancing:j,instancingColor:j&&D.instanceColor!==null,instancingMorph:j&&D.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:it,matcap:q,envMap:nt,envMapMode:nt&&z.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:et,lightMap:ct,bumpMap:gt,normalMap:ht,displacementMap:Mt,emissiveMap:vt,normalMapObjectSpace:ht&&d.normalMapType===uu,normalMapTangentSpace:ht&&d.normalMapType===lc,packedNormalMap:ht&&d.normalMapType===lc&&zv(d.normalMap.format),metalnessMap:At,roughnessMap:Ht,anisotropy:Ut,anisotropyMap:Nt,clearcoat:W,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:rt,diffuseRoughness:Et,diffuseRoughnessMap:yt,dispersion:kt,retroreflection:Jt,iridescence:_t,iridescenceMap:pt,iridescenceThicknessMap:Tt,sheen:he,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:St,specularIntensityMap:Bt,transmission:Xt,transmissionMap:J,thicknessMap:ft,gradientMap:xt,opaque:d.transparent===!1&&d.blending===Ms&&d.alphaToCoverage===!1,alphaMap:bt,alphaTest:Lt,alphaHash:It,combine:d.combine,mapUv:it&&p(d.map.channel),aoMapUv:et&&p(d.aoMap.channel),lightMapUv:ct&&p(d.lightMap.channel),bumpMapUv:gt&&p(d.bumpMap.channel),normalMapUv:ht&&p(d.normalMap.channel),displacementMapUv:Mt&&p(d.displacementMap.channel),emissiveMapUv:vt&&p(d.emissiveMap.channel),metalnessMapUv:At&&p(d.metalnessMap.channel),roughnessMapUv:Ht&&p(d.roughnessMap.channel),anisotropyMapUv:Nt&&p(d.anisotropyMap.channel),clearcoatMapUv:B&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(d.sheenRoughnessMap.channel),specularMapUv:dt&&p(d.specularMap.channel),specularColorMapUv:St&&p(d.specularColorMap.channel),specularIntensityMapUv:Bt&&p(d.specularIntensityMap.channel),transmissionMapUv:J&&p(d.transmissionMap.channel),thicknessMapUv:ft&&p(d.thicknessMap.channel),alphaMapUv:bt&&p(d.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ht||Ut),vertexNormals:!!Y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(it||bt),fog:!!O,useFog:d.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||Y.attributes.normal===void 0&&ht===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:I,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:L,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:it&&d.map.isVideoTexture===!0&&oe.getTransfer(d.map.colorSpace)===me,decodeVideoTextureEmissive:vt&&d.emissiveMap.isVideoTexture===!0&&oe.getTransfer(d.emissiveMap.colorSpace)===me,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Te,flipSided:d.side===we,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Kt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&d.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function A(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let R in d.defines)_.push(R),_.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(m(_,d),h(_,d)),_.push(d.customProgramCacheKey),_.join()}function m(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function h(d,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let _=u[d.type],R;if(_){let C=Gn[_];R=Su.clone(C.uniforms)}else R=d.uniforms;return R}function S(d,_){let R=f.get(_);return R!==void 0?++R.usedTimes:(R=new Uv(i,_,d,s),l.push(R),f.set(_,R)),R}function M(d){if(--d.usedTimes===0){let _=l.indexOf(d);l[_]=l[l.length-1],l.pop(),f.delete(d.cacheKey),d.destroy()}}function b(d){o.remove(d)}function x(){o.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:x}}function Hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,A,m,h){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:m,group:h},i[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=v,y.materialVariant=a(u),y.groupOrder=A,y.renderOrder=u.renderOrder,y.z=m,y.group=h),t++,y}function c(u,p,v,A,m,h,y){y.reversedDepth===!0&&(m=-m);let S=o(u,p,v,A,m,h);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):e.push(S)}function l(u,p,v,A,m,h){let y=o(u,p,v,A,m,h);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):e.unshift(y)}function f(u,p){e.length>1&&e.sort(u||Gv),n.length>1&&n.sort(p||Wu),s.length>1&&s.sort(p||Wu)}function g(){for(let u=t,p=i.length;u<p;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:g,sort:f}}function Vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xu,i.set(n,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new se};break;case"SpotLight":e={position:new st,direction:new st,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yv=0;function qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qv(i){let t=new Wv,e=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new ge,a=new ge;function o(l){let f=0,g=0,u=0,p=0,v=0,A=0,m=0,h=0,y=0,S=0,M=0,b=0,x=0,d=0,_=0,R=0;l.sort(qv);for(let D=0,H=l.length;D<H;D++){let O=l[D],Y=O.color,F=O.intensity,k=O.distance,z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===vi?z=O.shadow.map.texture:z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=Y.r*F,g+=Y.g*F,u+=Y.b*F;else if(O.isSunLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,V=e.get(O);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[v]=V,n.sunShadowMap[v]=z;let K=G.getViewportCount();for(let L=0;L<K;L++)n.sunShadowMatrix[A+L]=G.getMatrix(L),n.sunShadowCascade[A+L]=G._cascadeData[L];A+=K,v++}n.sun[p]=N,p++}else if(O.isDirectionalLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,V=e.get(O);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=O.shadow.matrix,b++}n.directional[m]=N,m++}else if(O.isSpotLight){let N=t.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(Y).multiplyScalar(F),N.distance=k,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,n.spot[y]=N;let G=O.shadow;if(O.map&&(n.spotLightMap[_]=O.map,_++,G.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[y]=G.matrix,O.castShadow){let V=e.get(O);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=z,d++}y++}else if(O.isRectAreaLight){let N=t.get(O);N.color.copy(Y).multiplyScalar(F),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),n.rectArea[S]=N,S++}else if(O.isPointLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){let G=O.shadow,V=e.get(O);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[h]=V,n.pointShadowMap[h]=z,n.pointShadowMatrix[h]=O.shadow.matrix,x++}n.point[h]=N,h++}else if(O.isHemisphereLight){let N=t.get(O);N.skyColor.copy(O.color).multiplyScalar(F),N.groundColor.copy(O.groundColor).multiplyScalar(F),n.hemi[M]=N,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==h||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==v||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==d||C.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=h,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,C.sunLength=p,C.directionalLength=m,C.pointLength=h,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=v,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=d,C.numSpotMaps=_,n.version=Yv++)}function c(l,f){let g=0,u=0,p=0,v=0,A=0,m=0,h=f.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let M=l[y];if(M.isSunLight){let b=n.sun[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),g++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),u++}else if(M.isSpotLight){let b=n.spot[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),v++}else if(M.isRectAreaLight){let b=n.rectArea[A];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(M.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),A++}else if(M.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),p++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),m++}}}return{setup:o,setupView:c,state:n}}function Yu(i){let t=new Qv(i),e=[],n=[],s=[];function r(g){f.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function c(){t.setup(e),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function l(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Jv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yu(i),t.set(s,[o])):r>=a.length?(o=new Yu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],$v=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],qu=new ge,pr=new st,Tc=new st;function t1(i,t,e){let n=new Di,s=new ae,r=new ae,a=new qt,o=new xa,c=new ya,l={},f=e.maxTextureSize,g={[mi]:we,[we]:mi,[Te]:Te},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:jv,fragmentShader:Kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Xe;v.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ae(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let h=this.type;this.render=function(x,d,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===qh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Bi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=h!==this.type;O&&d.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(F=>F.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,F=x.length;Y<F;Y++){let k=x[Y],z=k.shadow;if(z===void 0){$t("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let N=z.getFrameExtents();s.multiply(N),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/N.x),s.x=r.x*N.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/N.y),s.y=r.y*N.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_s){if(k.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:vi,type:En,minFilter:We,magFilter:We,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new Zn(s.x,s.y,xn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Un,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me}else k.isPointLight?(z.map=new gr(s.x),z.map.depthTexture=new $s(s.x,Tn)):(z.map=new sn(s.x,s.y),z.map.depthTexture=new Zn(s.x,s.y,Tn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Un,this.type===sr?(z.map.depthTexture.compareFunction=G?hc:cc,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,_);let K=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let L=0;L<V;L++){let E=z.getCamera(L);if(k.isPointLight){let P=z.camera,U=z.matrix,Z=k.distance||P.far;Z!==P.far&&(P.far=Z,P.updateProjectionMatrix()),pr.setFromMatrixPosition(k.matrixWorld),P.position.copy(pr),Tc.copy(P.position),Tc.add(Zv[L]),P.up.copy($v[L]),P.lookAt(Tc),P.updateMatrixWorld(),U.makeTranslation(-pr.x,-pr.y,-pr.z),qu.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),z._frustum.setFromProjectionMatrix(qu,P.coordinateSystem,P.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,L),i.clear();else{L===0&&(i.setRenderTarget(z.map),i.clear());let P=z.getViewport(L);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),H.viewport(a)}n=z.getFrustum(L),M(d,_,E,k,K,this.type)}z.isPointLightShadow!==!0&&this.type===_s&&y(z,_),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,D)};function y(x,d){let _=t.update(A);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null?x.mapPass=new sn(s.x,s.y,{format:vi,type:En}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(d,null,_,u,A,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(d,null,_,p,A,null)}function S(x,d,_,R){let C=null,D=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(D!==void 0)C=D;else if(C=_.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=C.uuid,O=d.uuid,Y=l[H];Y===void 0&&(Y={},l[H]=Y);let F=Y[O];F===void 0&&(F=C.clone(),Y[O]=F,d.addEventListener("dispose",b)),C=F}if(C.visible=d.visible,C.wireframe=d.wireframe,R===_s?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:g[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=_}return C}function M(x,d,_,R,C,D){if(x.visible===!1)return;if(x.layers.test(C)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&D===_s)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let Y=t.update(x),F=x.material;if(Array.isArray(F)){let k=Y.groups;for(let z=0,N=k.length;z<N;z++){let G=k[z],V=F[G.materialIndex];if(V&&V.visible){let K=S(x,V,R,D);x.onBeforeShadow(i,x,d,_,Y,K,G),i.renderBufferDirect(_,null,Y,K,x,G),x.onAfterShadow(i,x,d,_,Y,K,G)}}}else if(F.visible){let k=S(x,F,R,D);x.onBeforeShadow(i,x,d,_,Y,k,null),i.renderBufferDirect(_,null,Y,k,x,null),x.onAfterShadow(i,x,d,_,Y,k,null)}}let O=x.children;for(let Y=0,F=O.length;Y<F;Y++)M(O[Y],d,_,R,C,D)}function b(x){x.target.removeEventListener("dispose",b);for(let _ in l){let R=l[_],C=x.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function e1(i,t){function e(){let J=!1,ft=new qt,xt=null,bt=new qt(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!J&&(i.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){J=Lt},setClear:function(Lt,It,Kt,mt,ee){ee===!0&&(Lt*=mt,It*=mt,Kt*=mt),ft.set(Lt,It,Kt,mt),bt.equals(ft)===!1&&(i.clearColor(Lt,It,Kt,mt),bt.copy(ft))},reset:function(){J=!1,xt=null,bt.set(-1,0,0,0)}}}function n(){let J=!1,ft=!1,xt=null,bt=null,Lt=null;return{setReversed:function(It){if(ft!==It){let Kt=t.get("EXT_clip_control");It?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ft=It;let mt=Lt;Lt=null,this.setClear(mt)}},getReversed:function(){return ft},setTest:function(It){It?I(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(It){xt!==It&&!J&&(i.depthMask(It),xt=It)},setFunc:function(It){if(ft&&(It=Au[It]),bt!==It){switch(It){case ea:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case ra:i.depthFunc(i.GEQUAL);break;case fs:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=It}},setLocked:function(It){J=It},setClear:function(It){Lt!==It&&(Lt=It,ft&&(It=1-It),i.clearDepth(It))},reset:function(){J=!1,xt=null,bt=null,Lt=null,ft=!1}}}function s(){let J=!1,ft=null,xt=null,bt=null,Lt=null,It=null,Kt=null,mt=null,ee=null;return{setTest:function(Yt){J||(Yt?I(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Yt){ft!==Yt&&!J&&(i.stencilMask(Yt),ft=Yt)},setFunc:function(Yt,Pt,Gt){(xt!==Yt||bt!==Pt||Lt!==Gt)&&(i.stencilFunc(Yt,Pt,Gt),xt=Yt,bt=Pt,Lt=Gt)},setOp:function(Yt,Pt,Gt){(It!==Yt||Kt!==Pt||mt!==Gt)&&(i.stencilOp(Yt,Pt,Gt),It=Yt,Kt=Pt,mt=Gt)},setLocked:function(Yt){J=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){J=!1,ft=null,xt=null,bt=null,Lt=null,It=null,Kt=null,mt=null,ee=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,f={},g={},u={},p=new WeakMap,v=[],A=null,m=!1,h=null,y=null,S=null,M=null,b=null,x=null,d=null,_=new se(0,0,0),R=0,C=!1,D=null,H=null,O=null,Y=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=N>=1):G.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=N>=2);let V=null,K={},L=i.getParameter(i.SCISSOR_BOX),E=i.getParameter(i.VIEWPORT),P=new qt().fromArray(L),U=new qt().fromArray(E);function Z(J,ft,xt,bt){let Lt=new Uint8Array(4),It=i.createTexture();i.bindTexture(J,It),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<xt;Kt++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(ft+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return It}let X={};X[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),I(i.DEPTH_TEST),a.setFunc(us),ht(!1),Mt(zl),I(i.CULL_FACE),ct(Bi);function I(J){f[J]!==!0&&(i.enable(J),f[J]=!0)}function j(J){f[J]!==!1&&(i.disable(J),f[J]=!1)}function tt(J,ft){return J===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[J]===ft?!1:(i.bindFramebuffer(J,ft),u[J]=ft,!0)}function it(J){return J===i.FRAMEBUFFER&&(J=i.DRAW_FRAMEBUFFER),u[J]||null}function q(J,ft){let xt=v,bt=!1;if(J){xt=p.get(ft),xt===void 0&&(xt=[],p.set(ft,xt));let Lt=J.textures;if(xt.length!==Lt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Kt=Lt.length;It<Kt;It++)xt[It]=i.COLOR_ATTACHMENT0+It;xt.length=Lt.length,bt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(xt)}function nt(J){return A!==J?(i.useProgram(J),A=J,!0):!1}let Q={[Ni]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};Q[jh]=i.MIN,Q[Kh]=i.MAX;let et={[Fa]:i.ZERO,[Ba]:i.ONE,[Zh]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[tu]:i.DST_COLOR,[Na]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Ua]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(J,ft,xt,bt,Lt,It,Kt,mt,ee,Yt){if(J===Bi){m===!0&&(j(i.BLEND),m=!1);return}if(m===!1&&(I(i.BLEND),m=!0),J!==Da){if(J!==h||Yt!==C){if((y!==Ni||b!==Ni)&&(i.blendEquation(i.FUNC_ADD),y=Ni,b=Ni),Yt)switch(J){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",J);break}else switch(J){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",J);break}S=null,M=null,x=null,d=null,_.set(0,0,0),R=0,h=J,C=Yt}return}Lt=Lt||ft,It=It||xt,Kt=Kt||bt,(ft!==y||Lt!==b)&&(i.blendEquationSeparate(Q[ft],Q[Lt]),y=ft,b=Lt),(xt!==S||bt!==M||It!==x||Kt!==d)&&(i.blendFuncSeparate(et[xt],et[bt],et[It],et[Kt]),S=xt,M=bt,x=It,d=Kt),(mt.equals(_)===!1||ee!==R)&&(i.blendColor(mt.r,mt.g,mt.b,ee),_.copy(mt),R=ee),h=J,C=!1}function gt(J,ft){J.side===Te?j(i.CULL_FACE):I(i.CULL_FACE);let xt=J.side===we;ft&&(xt=!xt),ht(xt),J.blending===Ms&&J.transparent===!1?ct(Bi):ct(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let bt=J.stencilWrite;o.setTest(bt),bt&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),At(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(J){D!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),D=J)}function Mt(J){J!==Xh?(I(i.CULL_FACE),J!==H&&(J===zl?i.cullFace(i.BACK):J===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),H=J}function vt(J){J!==O&&(z&&i.lineWidth(J),O=J)}function At(J,ft,xt){J?(I(i.POLYGON_OFFSET_FILL),(Y!==ft||F!==xt)&&(Y=ft,F=xt,a.getReversed()&&(ft=-ft,xt=-xt),i.polygonOffset(ft,xt))):j(i.POLYGON_OFFSET_FILL)}function Ht(J){J?I(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function Ut(J){J===void 0&&(J=i.TEXTURE0+k-1),V!==J&&(i.activeTexture(J),V=J)}function W(J,ft,xt){xt===void 0&&(V===null?xt=i.TEXTURE0+k-1:xt=V);let bt=K[xt];bt===void 0&&(bt={type:void 0,texture:void 0},K[xt]=bt),(bt.type!==J||bt.texture!==ft)&&(V!==xt&&(i.activeTexture(xt),V=xt),i.bindTexture(J,ft||X[J]),bt.type=J,bt.texture=ft)}function Et(){let J=K[V];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function _t(){try{i.texSubImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function he(){try{i.texSubImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function B(){try{i.texStorage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function w(){try{i.texStorage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function rt(){try{i.texImage2D(...arguments)}catch(J){Zt("WebGLState:",J)}}function yt(){try{i.texImage3D(...arguments)}catch(J){Zt("WebGLState:",J)}}function pt(J){return g[J]!==void 0?g[J]:i.getParameter(J)}function Tt(J,ft){g[J]!==ft&&(i.pixelStorei(J,ft),g[J]=ft)}function wt(J){P.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),P.copy(J))}function ut(J){U.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),U.copy(J))}function dt(J,ft){let xt=l.get(ft);xt===void 0&&(xt=new WeakMap,l.set(ft,xt));let bt=xt.get(J);bt===void 0&&(bt=i.getUniformBlockIndex(ft,J.name),i.uniformBlockBinding(ft,bt,bt),xt.set(J,bt))}function St(J,ft,xt){let Lt=l.get(ft).get(J);c[Lt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,xt),c[Lt]=xt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},V=null,K={},u={},c={},p=new WeakMap,v=[],A=null,m=!1,h=null,y=null,S=null,M=null,b=null,x=null,d=null,_=new se(0,0,0),R=0,C=!1,D=null,H=null,O=null,Y=null,F=null,P.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:I,disable:j,bindFramebuffer:tt,getBoundFramebuffer:it,drawBuffers:q,useProgram:nt,setBlending:ct,setMaterial:gt,setFlipSided:ht,setCullFace:Mt,setLineWidth:vt,setPolygonOffset:At,setScissorTest:Ht,activeTexture:Ut,bindTexture:W,unbindTexture:Et,compressedTexImage2D:kt,compressedTexImage3D:Jt,texImage2D:rt,texImage3D:yt,pixelStorei:Tt,getParameter:pt,updateUBOMapping:dt,uniformBlockBinding:St,texStorage2D:B,texStorage3D:w,texSubImage2D:_t,texSubImage3D:he,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Nt,scissor:wt,viewport:ut,reset:Bt}}function n1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,f=new WeakMap,g=new Set,u,p=new WeakMap,v=new Set,A=new FinalizationRegistry(B=>v.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(B,w){return m?new OffscreenCanvas(B,w):Ws("canvas")}function y(B,w,rt){let yt=1,pt=Nt(B);if((pt.width>rt||pt.height>rt)&&(yt=rt/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Tt=Math.floor(yt*pt.width),wt=Math.floor(yt*pt.height);u===void 0&&(u=h(Tt,wt));let ut=w?h(Tt,wt):u;return ut.width=Tt,ut.height=wt,ut.getContext("2d").drawImage(B,0,0,Tt,wt),$t("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Tt+"x"+wt+")."),ut}else return"data"in B&&$t("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),B;return B}function S(B){return B.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function M(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(B,w,rt,yt,pt,Tt=!1){if(B!==null){if(i[B]!==void 0)return i[B];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let wt;yt&&(wt=t.get("EXT_texture_norm16"),wt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=w;if(w===i.RED&&(rt===i.FLOAT&&(ut=i.R32F),rt===i.HALF_FLOAT&&(ut=i.R16F),rt===i.UNSIGNED_BYTE&&(ut=i.R8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.R16_EXT),rt===i.SHORT&&wt&&(ut=wt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.R8UI),rt===i.UNSIGNED_SHORT&&(ut=i.R16UI),rt===i.UNSIGNED_INT&&(ut=i.R32UI),rt===i.BYTE&&(ut=i.R8I),rt===i.SHORT&&(ut=i.R16I),rt===i.INT&&(ut=i.R32I)),w===i.RG&&(rt===i.FLOAT&&(ut=i.RG32F),rt===i.HALF_FLOAT&&(ut=i.RG16F),rt===i.UNSIGNED_BYTE&&(ut=i.RG8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RG16_EXT),rt===i.SHORT&&wt&&(ut=wt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),rt===i.UNSIGNED_INT&&(ut=i.RG32UI),rt===i.BYTE&&(ut=i.RG8I),rt===i.SHORT&&(ut=i.RG16I),rt===i.INT&&(ut=i.RG32I)),w===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),rt===i.UNSIGNED_INT&&(ut=i.RGB32UI),rt===i.BYTE&&(ut=i.RGB8I),rt===i.SHORT&&(ut=i.RGB16I),rt===i.INT&&(ut=i.RGB32I)),w===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),rt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),rt===i.BYTE&&(ut=i.RGBA8I),rt===i.SHORT&&(ut=i.RGBA16I),rt===i.INT&&(ut=i.RGBA32I)),w===i.RGB&&(rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGB16_EXT),rt===i.SHORT&&wt&&(ut=wt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),w===i.RGBA){let dt=Tt?Gs:oe.getTransfer(pt);rt===i.FLOAT&&(ut=i.RGBA32F),rt===i.HALF_FLOAT&&(ut=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(ut=dt===me?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGBA16_EXT),rt===i.SHORT&&wt&&(ut=wt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function d(B,w){let rt;return B?w===null||w===Tn||w===Ui?rt=i.DEPTH24_STENCIL8:w===xn?rt=i.DEPTH32F_STENCIL8:w===As&&(rt=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Tn||w===Ui?rt=i.DEPTH_COMPONENT24:w===xn?rt=i.DEPTH_COMPONENT32F:w===As&&(rt=i.DEPTH_COMPONENT16),rt}function _(B,w){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==Me&&B.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function R(B){let w=new WeakRef(B);n.get(B).__ref=w,v.add(w),A.register(B,w,w)}function C(B){let w=n.get(B).__ref;w!==void 0&&(v.delete(w),A.unregister(w))}function D(B){O(B.target)}function H(B){Y(B.target)}function O(B){B.removeEventListener("dispose",D),C(B),k(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&g.delete(B)}function Y(B){B.removeEventListener("dispose",H),C(B),N(B)}function F(){for(let B of v){let w=B.deref();w!==void 0&&(w.isRenderTarget===!0?Y(w):O(w))}v.clear(),g.clear()}function k(B){let w=n.get(B);if(w.__webglInit===void 0)return;let rt=B.source,yt=p.get(rt);if(yt){let pt=yt[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&z(B),Object.keys(yt).length===0&&p.delete(rt)}n.remove(B)}function z(B){let w=n.get(B);i.deleteTexture(w.__webglTexture);let rt=B.source,yt=p.get(rt);delete yt[w.__cacheKey],a.memory.textures--}function N(B){let w=n.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();let rt=B.depthTexture;if(rt&&rt.renderTarget===B&&O(rt),B.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let Tt=0;Tt<w.__webglFramebuffer[pt].length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[pt][Tt]);else i.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let yt=B.textures;for(let pt=0,Tt=yt.length;pt<Tt;pt++){let wt=n.get(yt[pt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(yt[pt])}n.remove(B)}let G=0;function V(){G=0}function K(){return G}function L(B){G=B}function E(){let B=G;return B>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,B}function P(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function U(B,w){let rt=n.get(B);if(B.isVideoTexture&&he(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&rt.__version!==B.version){let yt=B.image;if(yt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(rt,B,w);return}}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+w)}function Z(B,w){let rt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){ct(rt,B,w);return}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+w)}function X(B,w){let rt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){ct(rt,B,w);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+w)}function I(B,w){let rt=n.get(B);if(B.version>0&&rt.__version!==B.version){gt(rt,B,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+w)}let j={[oa]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},tt={[Me]:i.NEAREST,[Oa]:i.NEAREST_MIPMAP_NEAREST,[tc]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[cu]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},it={[du]:i.NEVER,[uc]:i.ALWAYS,[pu]:i.LESS,[cc]:i.LEQUAL,[mu]:i.EQUAL,[hc]:i.GEQUAL,[gu]:i.GREATER,[vu]:i.NOTEQUAL};function q(B,w){let rt=w.magFilter,yt=w.minFilter;if(w.type===xn&&w.format!==Un&&w.format!==kn&&t.has("OES_texture_float_linear")===!1&&((rt!==Me||yt!==Me&&yt!==Oa)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=Me,yt=yt!==Me&&yt!==We&&w.mipmaps.length>0?Oa:Me),i.texParameteri(B,i.TEXTURE_WRAP_S,j[w.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,j[w.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,j[w.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,tt[rt]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,tt[yt]),w.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Me||w.minFilter!==tc&&w.minFilter!==ti||w.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function nt(B,w){let rt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",D),R(w));let yt=w.source,pt=p.get(yt);pt===void 0&&(pt={},p.set(yt,pt));let Tt=P(w);if(Tt!==B.__cacheKey){pt[Tt]===void 0&&(pt[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),pt[Tt].usedTimes++;let wt=pt[B.__cacheKey];wt!==void 0&&(pt[B.__cacheKey].usedTimes--,wt.usedTimes===0&&z(w)),B.__cacheKey=Tt,B.__webglTexture=pt[Tt].texture}return rt}function Q(B,w,rt){return Math.floor(Math.floor(B/rt)/w)}function et(B,w,rt,yt){let Tt=B.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,rt,yt,w.data);else{Tt.sort((Bt,J)=>Bt.start-J.start);let wt=0;for(let Bt=1;Bt<Tt.length;Bt++){let J=Tt[wt],ft=Tt[Bt],xt=J.start+J.count,bt=Q(ft.start,w.width,4),Lt=Q(J.start,w.width,4);ft.start<=xt+1&&bt===Lt&&Q(ft.start+ft.count-1,w.width,4)===bt?J.count=Math.max(J.count,ft.start+ft.count-J.start):(++wt,Tt[wt]=ft)}Tt.length=wt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Bt=0,J=Tt.length;Bt<J;Bt++){let ft=Tt[Bt],xt=Math.floor(ft.start/4),bt=Math.ceil(ft.count/4),Lt=xt%w.width,It=Math.floor(xt/w.width),Kt=bt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Lt,It,Kt,mt,rt,yt,w.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ct(B,w,rt){let yt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=nt(B,w),Tt=w.source;e.bindTexture(yt,B.__webglTexture,i.TEXTURE0+rt);let wt=n.get(Tt);if(Tt.version!==wt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=oe.getPrimaries(oe.workingColorSpace),ee=w.colorSpace===Rn?null:oe.getPrimaries(w.colorSpace),Yt=w.colorSpace===Rn||mt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let dt=y(w.image,!1,s.maxTextureSize);dt=Xt(w,dt);let St=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),J=x(w.internalFormat,St,Bt,w.normalized,w.colorSpace,w.isVideoTexture);q(yt,w);let ft,xt=w.mipmaps,bt=w.isVideoTexture!==!0,Lt=wt.__version===void 0||pt===!0,It=Tt.dataReady,Kt=_(w,dt);if(w.isDepthTexture)J=d(w.format===kn,w.type),Lt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,J,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,J,dt.width,dt.height,0,St,Bt,null));else if(w.isDataTexture)if(xt.length>0){bt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,J,xt[0].width,xt[0].height);for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],bt?It&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,Bt,ft.data):e.texImage2D(i.TEXTURE_2D,mt,J,ft.width,ft.height,0,St,Bt,ft.data);w.generateMipmaps=!1}else bt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,J,dt.width,dt.height),It&&et(w,dt,St,Bt)):e.texImage2D(i.TEXTURE_2D,0,J,dt.width,dt.height,0,St,Bt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){bt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,J,xt[0].width,xt[0].height,dt.depth);for(let mt=0,ee=xt.length;mt<ee;mt++)if(ft=xt[mt],w.format!==Cn)if(St!==null)if(bt){if(It)if(w.layerUpdates.size>0){let Yt=yc(ft.width,ft.height,w.format,w.type);for(let Pt of w.layerUpdates){let Gt=ft.data.subarray(Pt*Yt/ft.data.BYTES_PER_ELEMENT,(Pt+1)*Yt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Pt,ft.width,ft.height,1,St,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ft.width,ft.height,dt.depth,St,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,J,ft.width,ft.height,dt.depth,0,ft.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ft.width,ft.height,dt.depth,St,Bt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,J,ft.width,ft.height,dt.depth,0,St,Bt,ft.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{bt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,J,xt[0].width,xt[0].height);for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],w.format!==Cn?St!==null?bt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,J,ft.width,ft.height,0,ft.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?It&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,Bt,ft.data):e.texImage2D(i.TEXTURE_2D,mt,J,ft.width,ft.height,0,St,Bt,ft.data)}else if(w.isDataArrayTexture)if(bt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,J,dt.width,dt.height,dt.depth),It)if(w.layerUpdates.size>0){let mt=yc(dt.width,dt.height,w.format,w.type);for(let ee of w.layerUpdates){let Yt=dt.data.subarray(ee*mt/dt.data.BYTES_PER_ELEMENT,(ee+1)*mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,dt.width,dt.height,1,St,Bt,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,St,Bt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,dt.width,dt.height,dt.depth,0,St,Bt,dt.data);else if(w.isData3DTexture)bt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Kt,J,dt.width,dt.height,dt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,St,Bt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,J,dt.width,dt.height,dt.depth,0,St,Bt,dt.data);else if(w.isFramebufferTexture){if(Lt)if(bt)e.texStorage2D(i.TEXTURE_2D,Kt,J,dt.width,dt.height);else{let mt=dt.width,ee=dt.height;for(let Yt=0;Yt<Kt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,J,mt,ee,0,St,Bt,null),mt>>=1,ee>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==mt){mt.appendChild(dt),g.add(w),mt.onpaint=Gt=>{let ce=Gt.changedElements;for(let Ye of g)ce.includes(Ye.image)&&(Ye.needsUpdate=!0)},mt.requestPaint();return}let ee;try{ee=mt.getElementImageDefaultSize(dt)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;mt.requestPaint();return}let Yt=Math.ceil(ee.width),Pt=Math.ceil(ee.height);if(Yt===0||Pt===0)return;(Lt||B.__width!==Yt||B.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Yt,B.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Yt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(bt&&Lt){let mt=Nt(xt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,J,mt.width,mt.height)}for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],bt?It&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,St,Bt,ft):e.texImage2D(i.TEXTURE_2D,mt,J,St,Bt,ft);w.generateMipmaps=!1}else if(bt){if(Lt){let mt=Nt(dt);e.texStorage2D(i.TEXTURE_2D,Kt,J,mt.width,mt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,dt)}else e.texImage2D(i.TEXTURE_2D,0,J,St,Bt,dt);S(w)&&w.mipmapsAutoUpdate===!0&&M(yt),wt.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function gt(B,w,rt){if(w.image.length!==6)return;let yt=nt(B,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+rt);let Tt=n.get(pt);if(pt.version!==Tt.__version||yt===!0){e.activeTexture(i.TEXTURE0+rt);let wt=oe.getPrimaries(oe.workingColorSpace),ut=w.colorSpace===Rn?null:oe.getPrimaries(w.colorSpace),dt=w.colorSpace===Rn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,Bt=w.image[0]&&w.image[0].isDataTexture,J=[];for(let Pt=0;Pt<6;Pt++)!St&&!Bt?J[Pt]=y(w.image[Pt],!0,s.maxCubemapSize):J[Pt]=Bt?w.image[Pt].image:w.image[Pt],J[Pt]=Xt(w,J[Pt]);let ft=J[0],xt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),Lt=x(w.internalFormat,xt,bt,w.normalized,w.colorSpace),It=w.isVideoTexture!==!0,Kt=Tt.__version===void 0||yt===!0,mt=pt.dataReady,ee=_(w,ft);q(i.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(Lt=d(w.format===kn,w.type),Kt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ft.width,ft.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,ft.width,ft.height,0,xt,bt,null)}else if(St){It&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Lt,ft.width,ft.height);for(let Pt=0;Pt<6;Pt++){Yt=J[Pt].mipmaps;for(let Gt=0;Gt<Yt.length;Gt++){let ce=Yt[Gt];w.format!==Cn?xt!==null?It?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt,0,0,ce.width,ce.height,xt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt,Lt,ce.width,ce.height,0,ce.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt,0,0,ce.width,ce.height,xt,bt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt,Lt,ce.width,ce.height,0,xt,bt,ce.data)}}}else{if(Yt=w.mipmaps,It&&Kt){Yt.length>0&&ee++;let Pt=Nt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Lt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Bt){It?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,J[Pt].width,J[Pt].height,xt,bt,J[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,J[Pt].width,J[Pt].height,0,xt,bt,J[Pt].data);for(let Gt=0;Gt<Yt.length;Gt++){let Ye=Yt[Gt].image[Pt].image;It?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt+1,0,0,Ye.width,Ye.height,xt,bt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt+1,Lt,Ye.width,Ye.height,0,xt,bt,Ye.data)}}else{It?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,xt,bt,J[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,xt,bt,J[Pt]);for(let Gt=0;Gt<Yt.length;Gt++){let ce=Yt[Gt];It?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt+1,0,0,xt,bt,ce.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Gt+1,Lt,xt,bt,ce.image[Pt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Tt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ht(B,w,rt,yt,pt,Tt){let wt=r.convert(rt.format,rt.colorSpace),ut=r.convert(rt.type),dt=x(rt.internalFormat,wt,ut,rt.normalized,rt.colorSpace),St=n.get(w),Bt=n.get(rt);if(Bt.__renderTarget=w,!St.__hasExternalTextures){let J=Math.max(1,w.width>>Tt),ft=Math.max(1,w.height>>Tt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Tt,dt,J,ft,w.depth,0,wt,ut,null):e.texImage2D(pt,Tt,dt,J,ft,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,Bt.__webglTexture,0,Jt(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,Bt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(B,w,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,B),w.depthBuffer){let yt=w.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,Tt=d(w.stencilBuffer,pt),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),Tt,w.width,w.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,B)}else{let yt=w.textures;for(let pt=0;pt<yt.length;pt++){let Tt=yt[pt],wt=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),dt=x(Tt.internalFormat,wt,ut,Tt.normalized,Tt.colorSpace);_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),dt,w.width,w.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(B,w,rt){let yt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let Tt=yt?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||Tt.width!==w.width||Tt.height!==w.height)&&(Tt.width=w.width,Tt.height=w.height,w.depthTexture.needsUpdate=!0),yt?I(w.depthTexture,0):U(w.depthTexture,0);let wt=pt.__webglTexture,ut=Jt(w),dt=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,St=w.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Un)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,dt,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,St,dt,wt,0);else if(w.depthTexture.format===kn)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,dt,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,St,dt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(B){let w=n.get(B),rt=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let yt=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),yt){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=yt}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(rt)for(let yt=0;yt<6;yt++)vt(w.__webglFramebuffer[yt],B,yt);else B.texture.mipmaps.length>0?vt(w.__webglFramebuffer[0],B,0):vt(w.__webglFramebuffer,B,0);else if(rt){w.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[yt]),w.__webglDepthbuffer[yt]===void 0)w.__webglDepthbuffer[yt]=i.createRenderbuffer(),Mt(w.__webglDepthbuffer[yt],B,!1);else{let pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Tt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Mt(w.__webglDepthbuffer,B,!1);else{let pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(B,w,rt){let yt=n.get(B);w!==void 0&&ht(yt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&At(B)}function Ut(B){let w=B.texture,rt=n.get(B),yt=n.get(w);B.addEventListener("dispose",H),R(B);let pt=B.textures,Tt=B.isWebGLCubeRenderTarget===!0,wt=pt.length>1;if(wt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=w.version,a.memory.textures++),Tt){rt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0){rt.__webglFramebuffer[ut]=[];for(let dt=0;dt<w.mipmaps.length;dt++)rt.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else rt.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps.length>0){rt.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)rt.__webglFramebuffer[ut]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,dt=pt.length;ut<dt;ut++){let St=n.get(pt[ut]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&_t(B)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let ut=0;ut<pt.length;ut++){let dt=pt[ut];rt.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut]);let St=r.convert(dt.format,dt.colorSpace),Bt=r.convert(dt.type),J=x(dt.internalFormat,St,Bt,dt.normalized,dt.colorSpace,B.isXRRenderTarget===!0),ft=Jt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(rt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),q(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)ht(rt.__webglFramebuffer[ut][dt],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else ht(rt.__webglFramebuffer[ut],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ut=0,dt=pt.length;ut<dt;ut++){let St=pt[ut],Bt=n.get(St),J=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(J=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,Bt.__webglTexture),q(J,St),ht(rt.__webglFramebuffer,B,St,i.COLOR_ATTACHMENT0+ut,J,0),S(St)&&M(J)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ut=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,yt.__webglTexture),q(ut,w),w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)ht(rt.__webglFramebuffer[dt],B,w,i.COLOR_ATTACHMENT0,ut,dt);else ht(rt.__webglFramebuffer,B,w,i.COLOR_ATTACHMENT0,ut,0);S(w)?M(ut):w.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&At(B)}function W(B){let w=B.textures;for(let rt=0,yt=w.length;rt<yt;rt++){let pt=w[rt];if(S(pt)&&pt.mipmapsAutoUpdate===!0){let Tt=b(B),wt=n.get(pt).__webglTexture;e.bindTexture(Tt,wt),M(Tt),e.unbindTexture()}}}let Et=[];function kt(B){if(B.samples>0){if(_t(B)===!1){let w=B.textures,rt=B.width,yt=B.height,pt=i.COLOR_BUFFER_BIT,Tt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(B),ut=w.length>1;if(ut)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,rt,yt,0,0,rt,yt,pt,i.NEAREST),c===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+St),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Et.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let w=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Jt(B){return Math.min(s.maxSamples,B.samples)}function _t(B){let w=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(B){let w=a.render.frame;f.get(B)!==w&&(f.set(B,w),B.update())}function Xt(B,w){let rt=B.colorSpace,yt=B.format,pt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||rt!==Hs&&rt!==Rn&&(oe.getTransfer(rt)===me?(yt!==Cn||pt!==on)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",rt)),w}function Nt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=V,this.getTextureUnits=K,this.setTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=Z,this.setTexture3D=X,this.setTextureCube=I,this.rebindTextures=Ht,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=_t,this.dispose=F}function i1(i,t){function e(n,s=Rn){let r,a=oe.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===nc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Cn)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===Ya||n===qa||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===ja||n===Ka||n===Za||n===$a||n===ur||n===to)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===ja)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Za)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===vo||n===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===_o||n===fr||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends On{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,g=null,u=null,p=null,v=null,A=typeof XRWebGLBinding<"u",m=new Fc,h={},y=e.getContextAttributes(),S=null,M=null,b=[],x=[],d=new ae,_=null,R=null,C=new Ve;C.viewport=new qt;let D=new Ve;D.viewport=new qt;let H=[C,D],O=new Ia,Y=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let U=b[P];return U===void 0&&(U=new ms,b[P]=U),U.getTargetRaySpace()},this.getControllerGrip=function(P){let U=b[P];return U===void 0&&(U=new ms,b[P]=U),U.getGripSpace()},this.getHand=function(P){let U=b[P];return U===void 0&&(U=new ms,b[P]=U),U.getHandSpace()};function k(P){let U=x.indexOf(P.inputSource);if(U===-1)return;let Z=b[U];Z!==void 0&&(Z.update(P.inputSource,P.frame,l||a),Z.dispatchEvent({type:P.type,data:P.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",N);for(let P=0;P<b.length;P++){let U=x[P];U!==null&&(x[P]=null,b[P].disconnect(U))}Y=null,F=null,m.reset();for(let P in h)delete h[P];if(t.setRenderTarget(S),p=null,u=null,g=null,s=null,M=null,E.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(d.width,d.height,!1),R!==null){let P=R.camera;P.fov=R.fov,P.zoom=R.zoom,P.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(d),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,X=null,I=null;y.depth&&(I=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=y.stencil?kn:Un,X=y.stencil?Ui:Tn);let j={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:Cn,type:on,depthTexture:new Zn(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new sn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),E.setContext(s),E.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(P){for(let U=0;U<P.removed.length;U++){let Z=P.removed[U],X=x.indexOf(Z);X>=0&&(x[X]=null,b[X].disconnect(Z))}for(let U=0;U<P.added.length;U++){let Z=P.added[U],X=x.indexOf(Z);if(X===-1){for(let j=0;j<b.length;j++)if(j>=x.length){x.push(Z),X=j;break}else if(x[j]===null){x[j]=Z,X=j;break}if(X===-1)break}let I=b[X];I&&I.connect(Z)}}function G(P,U){U===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(U.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let U=P.near,Z=P.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),O.near=D.near=C.near=U,O.far=D.far=C.far=Z,(Y!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,F=O.far),O.layers.mask=P.layers.mask|6,C.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let X=P.parent,I=O.cameras;G(O,X);for(let j=0;j<I.length;j++)G(I[j],X);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&P.isPerspectiveCamera&&(R={camera:P,fov:P.fov,zoom:P.zoom}),V(P,O,X)};function V(P,U,Z){Z===null?P.matrix.copy(U.matrixWorld):(P.matrix.copy(Z.matrixWorld),P.matrix.invert(),P.matrix.multiply(U.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrixInverse.copy(U.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=ha*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(P){c=P,u!==null&&(u.fixedFoveation=P),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(P){return h[P]};let K=null;function L(P,U){if(f=U.getViewerPose(l||a),v=U,f!==null){let Z=f.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let X=!1;Z.length!==O.cameras.length&&(O.cameras.length=0,X=!0);for(let it=0;it<Z.length;it++){let q=Z[it],nt=null;if(p!==null)nt=p.getViewport(q);else{let et=g.getViewSubImage(u,q);nt=et.viewport,it===0&&(t.setRenderTargetTextures(M,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(M))}let Q=H[it];Q===void 0&&(Q=new Ve,Q.layers.enable(it),Q.viewport=new qt,H[it]=Q),Q.matrix.fromArray(q.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(q.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(nt.x,nt.y,nt.width,nt.height),it===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),X===!0&&O.cameras.push(Q)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){g=n.getBinding();let it=g.getDepthInformation(Z[0]);it&&it.isValid&&it.texture&&m.init(it,s.renderState)}if(I&&I.includes("camera-access")&&A){t.state.unbindTexture(),g=n.getBinding();for(let it=0;it<Z.length;it++){let q=Z[it].camera;if(q){let nt=h[q];nt||(nt=new tr,h[q]=nt);let Q=g.getCameraImage(q);nt.sourceTexture=Q}}}}for(let Z=0;Z<b.length;Z++){let X=x[Z],I=b[Z];X!==null&&I!==void 0&&I.update(X,U,l||a)}K&&K(P,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),v=null}let E=new Qu;E.setAnimationLoop(L),this.setAnimationLoop=function(P){K=P},this.dispose=function(){}}},a1=new ge,rf=new te;rf.set(-1,0,0,0,1,0,0,0,1);function o1(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,gc(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),g(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),v(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),A(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,y,S):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===we&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===we&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let y=t.get(h),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rf),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,y,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=S*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function g(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===we&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function A(m,h){let y=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,t,e,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(v(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(y,b);let x=t.render.frame;r[y.id]!==x&&(l(y),r[y.id]=x)}function c(y){let S=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,d=M.length;x<d;x++){let _=M[x];if(Array.isArray(_))for(let R=0,C=_.length;R<C;R++)f(_[R],x,R,b);else f(_,x,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,M,b){if(u(y,S,M,b)===!0){let x=y.__offset,d=y.value;if(Array.isArray(d)){let _=0;for(let R=0;R<d.length;R++){let C=d[R],D=A(C,!0);g(C,y.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function g(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function u(y,S,M,b){let x=y.value,d=S+"_"+M;if(Array.isArray(x)){b[d]===void 0&&(b[d]=[]);let _=b[d],R=!1;for(let C=0;C<x.length;C++)p(x[C],_,C)===!0&&(R=!0);return R}return p(x,b,d)}function p(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let b=S[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function v(y){let S=y.uniforms,M=0,b=16;for(let d=0,_=S.length;d<_;d++){let R=Array.isArray(S[d])?S[d]:[S[d]];for(let C=0,D=R.length;C<D;C++){let H=R[C],O=Array.isArray(H.value)?H.value:[H.value],Y=Array.isArray(S[d])||Array.isArray(H.value),F=M;for(let z=0,N=O.length;z<N;z++){let G=O[z],V=A(G,Y),K=M%b,L=K%V.boundary,E=K+L;M+=L,E!==0&&b-E<V.storage&&(M+=b-E),z===0&&(F=M),M+=V.storage}let k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((M-F)/Float32Array.BYTES_PER_ELEMENT),H.__offset=F}}let x=M%b;return x>0&&(M+=b-x),y.__size=M,y.__cache={},this}function A(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function h1(){return Hn===null&&(Hn=new vs(c1,16,16,vi,En),Hn.name="DFG_LUT",Hn.minFilter=We,Hn.magFilter=We,Hn.wrapS=Bn,Hn.wrapT=Bn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Co=class{constructor(t={}){let{canvas:e=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:p=on}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let A=p,m=new Set([Wa,Va,Ga]),h=new Set([on,Tn,As,Ui,ka,Ha]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,d=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,H=null,O=null,Y=null,F=null;this._outputColorSpace=Ge;let k=0,z=0,N=null,G=-1,V=null,K=new qt,L=new qt,E=null,P=new se(0),U=0,Z=e.width,X=e.height,I=1,j=null,tt=null,it=new qt(0,0,Z,X),q=new qt(0,0,Z,X),nt=!1,Q=new Di,et=new ga,ct=!1,gt=!1,ht=new ge,Mt=new st,vt=new qt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Ut(){return N===null?I:1}let W=n;function Et(T,$){return e.getContext(T,$)}let kt,Jt,_t,he,Xt,Nt,B,w,rt,yt,pt,Tt,wt,ut,dt,St,Bt,J,ft,xt,bt,Lt,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),W===null){let $="webgl2";if(W=Et($,T),W===null)throw Et($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Zt("WebGLRenderer: "+T.message),T}function Kt(){kt=new Mg(W),kt.init(),bt=new i1(W,kt),Jt=new hg(W,kt,t,bt),_t=new e1(W,kt),Jt.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),O=W.createFramebuffer(),Y=W.createFramebuffer(),F=W.createFramebuffer(),he=new Sg(W),Xt=new Hv,Nt=new n1(W,kt,_t,Xt,Jt,bt,he),B=new _g(C),w=new b0(W),Lt=new lg(W,w),rt=new Ag(W,w,he,Lt),yt=new Tg(W,rt,w,Lt,he),J=new wg(W,Jt,Nt),dt=new ug(Xt),pt=new kv(C,B,kt,Jt,Lt,dt),Tt=new o1(C,Xt),wt=new Vv,ut=new Jv(kt),Bt=new og(C,B,_t,yt,v,c),St=new t1(C,yt,Jt),It=new l1(W,he,Jt,_t),ft=new cg(W,kt,he),xt=new bg(W,kt,he),he.programs=pt.programs,C.capabilities=Jt,C.extensions=kt,C.properties=Xt,C.renderLists=wt,C.shadowMap=St,C.state=_t,C.info=he}A!==on&&(R=new Cg(A,e.width,e.height,o,s,r));let mt=new Bc(C,W);this.xr=mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(T){T===void 0||T===I||(I=T,this.setSize(Z,X,!1))},this.getSize=function(T){return T.set(Z,X)},this.setSize=function(T,$,lt=!0){if(mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,X=$,e.width=Math.floor(T*I),e.height=Math.floor($*I),lt===!0&&(e.style.width=T+"px",e.style.height=$+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(Z*I,X*I).floor()},this.setDrawingBufferSize=function(T,$,lt){Z=T,X=$,I=lt,e.width=Math.floor(T*lt),e.height=Math.floor($*lt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,$)},this.setEffects=function(T){if(A===on){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let $=0;$<T.length;$++)if(T[$].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,$,lt,at){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,$,lt,at),_t.viewport(K.copy(it).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(q)},this.setScissor=function(T,$,lt,at){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,$,lt,at),_t.scissor(L.copy(q).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){_t.setScissorTest(nt=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,lt=!0){let at=0;if(T){let ot=!1;if(N!==null){let Ct=N.texture.format;ot=m.has(Ct)}if(ot){let Ct=N.texture.type,Ot=h.has(Ct),Rt=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Qt=Rt.r,jt=Rt.g,ne=Rt.b;Ot?(y[0]=Qt,y[1]=jt,y[2]=ne,y[3]=Dt,W.clearBufferuiv(W.COLOR,0,y)):(S[0]=Qt,S[1]=jt,S[2]=ne,S[3]=Dt,W.clearBufferiv(W.COLOR,0,S))}else at|=W.COLOR_BUFFER_BIT}$&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Bt.dispose(),wt.dispose(),ut.dispose(),Nt.dispose(),Xt.dispose(),B.dispose(),yt.dispose(),rt.dispose(),Lt.dispose(),It.dispose(),pt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Yi),mt.removeEventListener("sessionend",qi),Ce.stop()};function ee(T){T.preventDefault(),pc("WebGLRenderer: Context Lost."),D=!0}function Yt(){pc("WebGLRenderer: Context Restored."),D=!1;let T=he.autoReset,$=St.enabled,lt=St.autoUpdate,at=St.needsUpdate,ot=St.type;Kt(),he.autoReset=T,St.enabled=$,St.autoUpdate=lt,St.needsUpdate=at,St.type=ot}function Pt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){let $=T.target;$.removeEventListener("dispose",Gt),ce($)}function ce(T){Ye(T),Xt.remove(T)}function Ye(T){let $=Xt.get(T).programs;$!==void 0&&($.forEach(function(lt){pt.releaseProgram(lt)}),(T.isShaderMaterial||T.isNodeMaterial)&&pt.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,lt,at,ot,Ct){$===null&&($=At);let Ot=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Rt=Bs(T,$,lt,at,ot);_t.setMaterial(at,Ot);let Dt=lt.index,Qt=1;if(at.wireframe===!0){if(Dt=rt.getWireframeAttribute(lt),Dt===void 0)return;Qt=2}let jt=lt.drawRange,ne=lt.attributes.position,Vt=jt.start*Qt,ie=(jt.start+jt.count)*Qt;Ct!==null&&(Vt=Math.max(Vt,Ct.start*Qt),ie=Math.min(ie,(Ct.start+Ct.count)*Qt)),Dt!==null?(Vt=Math.max(Vt,0),ie=Math.min(ie,Dt.count)):ne!=null&&(Vt=Math.max(Vt,0),ie=Math.min(ie,ne.count));let _e=ie-Vt;if(_e<0||_e===1/0)return;Lt.setup(ot,at,Rt,lt,Dt);let pe,ve=ft;if(Dt!==null&&(pe=w.get(Dt),ve=xt,ve.setIndex(pe)),ot.isMesh)at.wireframe===!0?(_t.setLineWidth(at.wireframeLinewidth*Ut()),ve.setMode(W.LINES)):ve.setMode(W.TRIANGLES);else if(ot.isLine){let Be=at.linewidth;Be===void 0&&(Be=1),_t.setLineWidth(Be*Ut()),ot.isLineSegments?ve.setMode(W.LINES):ot.isLineLoop?ve.setMode(W.LINE_LOOP):ve.setMode(W.LINE_STRIP)}else ot.isPoints?ve.setMode(W.POINTS):ot.isSprite&&ve.setMode(W.TRIANGLES);if(ot.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Be=ot._multiDrawStarts,Wt=ot._multiDrawCounts,He=ot._multiDrawCount,de=Dt?w.get(Dt).bytesPerElement:1,wi=Xt.get(at).currentProgram.getUniforms();for(let Ne=0;Ne<He;Ne++)wi.setValue(W,"_gl_DrawID",Ne),ve.render(Be[Ne]/de,Wt[Ne])}else if(ot.isInstancedMesh)ve.renderInstances(Vt,_e,ot.count);else if(lt.isInstancedBufferGeometry){let Be=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Wt=Math.min(lt.instanceCount,Be);ve.renderInstances(Vt,_e,Wt)}else ve.render(Vt,_e)};function fe(T,$,lt,at){H!==null&&T.isNodeMaterial&&H.setObject(at,T),ct===!0&&dt.setState(T,lt,!1),T.transparent===!0&&T.side===Te&&T.forceSinglePass===!1?(T.side=we,T.needsUpdate=!0,Si(T,$,at),T.side=mi,T.needsUpdate=!0,Si(T,$,at),T.side=Te):Si(T,$,at)}this.compile=function(T,$,lt=null){lt===null&&(lt=T),H!==null&&H.renderStart(T,$,lt),x=ut.get(lt),x.init($),_.push(x),lt.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(x.pushLight(ot),ot.castShadow&&x.pushShadow(ot))}),T!==lt&&T.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(x.pushLight(ot),ot.castShadow&&x.pushShadow(ot))}),x.setupLights(),H!==null&&H.updateLights(x.state.lightsArray),gt=this.localClippingEnabled,ct=dt.init(this.clippingPlanes,gt),ct===!0&&dt.setGlobalState(this.clippingPlanes,$),H!==null&&St.render(x.state.shadowsArray,lt,$);let at=new Set;return T.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ct=ot.material;if(Ct)if(Array.isArray(Ct))for(let Ot=0;Ot<Ct.length;Ot++){let Rt=Ct[Ot];fe(Rt,lt,$,ot),at.add(Rt)}else fe(Ct,lt,$,ot),at.add(Ct)}),x=_.pop(),H!==null&&H.renderEnd(),at},this.compileAsync=function(T,$,lt=null){let at=this.compile(T,$,lt);return new Promise(ot=>{function Ct(){if(at.forEach(function(Ot){let Dt=Xt.get(Ot).currentProgram;(Dt===void 0||Dt.isReady())&&at.delete(Ot)}),at.size===0){ot(T);return}setTimeout(Ct,10)}kt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ai=null;function Xi(T){Ai&&Ai(T)}function Yi(){Ce.stop()}function qi(){Ce.start()}let Ce=new Qu;Ce.setAnimationLoop(Xi),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(T){Ai=T,mt.setAnimationLoop(T),T===null?Ce.stop():Ce.start()},mt.addEventListener("sessionstart",Yi),mt.addEventListener("sessionend",qi),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(T,$);let lt=mt.enabled===!0&&mt.isPresenting===!0,at=R!==null&&(N===null||lt)&&R.begin(C,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,$,N),x=ut.get(T,_.length),x.init($),x.state.textureUnits=Nt.getTextureUnits(),_.push(x),ht.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?et.setFromArrayCamera($):Q.setFromProjectionMatrix(ht,mn,$.reversedDepth),gt=this.localClippingEnabled,ct=dt.init(this.clippingPlanes,gt),b=wt.get(T,d.length),b.init(),d.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&$e(Ot,$,-1/0,C.sortObjects)}$e(T,$,0,C.sortObjects),b.finish(),H!==null&&H.updateLights(x.state.lightsArray),C.sortObjects===!0&&b.sort(j,tt),Ht=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ht&&Bt.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&dt.beginShadows();let ot=x.state.shadowsArray;if(St.render(ot,T,$),ct===!0&&dt.endShadows(),(at&&R.hasRenderPass())===!1){let Ot=b.opaque,Rt=b.transmissive;if(x.setupLights(),$.isArrayCamera){let Dt=$.cameras;if(Rt.length>0)for(let Qt=0,jt=Dt.length;Qt<jt;Qt++){let ne=Dt[Qt];Qi(Ot,Rt,T,ne)}Ht&&Bt.render(T);for(let Qt=0,jt=Dt.length;Qt<jt;Qt++){let ne=Dt[Qt];tn(b,T,ne,ne.viewport)}}else Rt.length>0&&Qi(Ot,Rt,T,$),Ht&&Bt.render(T),tn(b,T,$)}N!==null&&z===0&&(Nt.updateMultisampleRenderTarget(N),Nt.updateRenderTargetMipmap(N)),at&&R.end(C),T.isScene===!0&&T.onAfterRender(C,T,$),Lt.resetDefaultState(),G=-1,V=null,_.pop(),_.length>0?(x=_[_.length-1],Nt.setTextureUnits(x.state.textureUnits),ct===!0&&dt.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,d.pop(),d.length>0?b=d[d.length-1]:b=null,H!==null&&H.renderEnd()};function $e(T,$,lt,at){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)lt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){let Ot=$.isArrayCamera?et:Q;if(!T.frustumCulled||T.intersectsFrustum(Ot)){at&&vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);let Rt=yt.update(T),Dt=T.material;Dt.visible&&b.push(T,Rt,Dt,lt,vt.z,null,$)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=$.isArrayCamera?et:Q;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Rt=yt.update(T),Dt=T.material;if(at&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),vt.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),vt.copy(Rt.boundingSphere.center)),vt.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Dt)){let Qt=Rt.groups;for(let jt=0,ne=Qt.length;jt<ne;jt++){let Vt=Qt[jt],ie=Dt[Vt.materialIndex];ie&&ie.visible&&b.push(T,Rt,ie,lt,vt.z,Vt,$)}}else Dt.visible&&b.push(T,Rt,Dt,lt,vt.z,null,$)}}}let Ct=T.children;for(let Ot=0,Rt=Ct.length;Ot<Rt;Ot++)$e(Ct[Ot],$,lt,at)}function tn(T,$,lt,at){let{opaque:ot,transmissive:Ct,transparent:Ot}=T;x.setupLightsView(lt),ct===!0&&dt.setGlobalState(C.clippingPlanes,lt),at&&_t.viewport(K.copy(at)),ot.length>0&&si(ot,$,lt),Ct.length>0&&si(Ct,$,lt),Ot.length>0&&si(Ot,$,lt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Qi(T,$,lt,at){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[at.id]===void 0){let Vt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[at.id]=new sn(1,1,{generateMipmaps:!0,type:Vt?En:on,minFilter:ti,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Ct=x.state.transmissionRenderTarget[at.id],Ot=at.viewport||K;Ct.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let Rt=C.getRenderTarget(),Dt=C.getActiveCubeFace(),Qt=C.getActiveMipmapLevel();C.setRenderTarget(Ct),C.getClearColor(P),U=C.getClearAlpha(),U<1&&C.setClearColor(16777215,.5),C.clear(),Ht&&Bt.render(lt);let jt=C.toneMapping;C.toneMapping=zn;let ne=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),x.setupLightsView(at),ct===!0&&dt.setGlobalState(C.clippingPlanes,at),si(T,lt,at),Nt.updateMultisampleRenderTarget(Ct),Nt.updateRenderTargetMipmap(Ct),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ie=0,_e=$.length;ie<_e;ie++){let pe=$[ie],{object:ve,geometry:Be,material:Wt,group:He}=pe;if(Wt.side===Te&&ve.layers.test(at.layers)){let de=Wt.side;Wt.side=we,Wt.needsUpdate=!0,un(ve,lt,at,Be,Wt,He),Wt.side=de,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Nt.updateMultisampleRenderTarget(Ct),Nt.updateRenderTargetMipmap(Ct))}C.setRenderTarget(Rt,Dt,Qt),C.setClearColor(P,U),ne!==void 0&&(at.viewport=ne),C.toneMapping=jt}function si(T,$,lt){let at=$.isScene===!0?$.overrideMaterial:null;for(let ot=0,Ct=T.length;ot<Ct;ot++){let Ot=T[ot],{object:Rt,geometry:Dt,group:Qt}=Ot,jt=Ot.material;jt.allowOverride===!0&&at!==null&&(jt=at),Rt.layers.test(lt.layers)&&un(Rt,$,lt,Dt,jt,Qt)}}function un(T,$,lt,at,ot,Ct){H!==null&&ot.isNodeMaterial&&H.setObject(T,ot),T.onBeforeRender(C,$,lt,at,ot,Ct),T.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ot.onBeforeRender(C,$,lt,at,T,Ct),ot.transparent===!0&&ot.side===Te&&ot.forceSinglePass===!1?(ot.side=we,ot.needsUpdate=!0,C.renderBufferDirect(lt,$,at,ot,T,Ct),ot.side=mi,ot.needsUpdate=!0,C.renderBufferDirect(lt,$,at,ot,T,Ct),ot.side=Te):C.renderBufferDirect(lt,$,at,ot,T,Ct),T.onAfterRender(C,$,lt,at,ot,Ct)}function bi(T){let $=0;for(let lt of T)lt.texture!==null&&$++;return $}function Si(T,$,lt){$.isScene!==!0&&($=At);let at=Xt.get(T),ot=x.state.lights,Ct=x.state.shadowsArray,Ot=ot.state.version,Rt=pt.getParameters(T,ot.state,Ct,$,lt,x.state.lightProbeGridArray),Dt=pt.getProgramCacheKey(Rt),Qt=at.programs;at.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?$.environment:null,at.fog=$.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;at.envMap=B.get(T.envMap||at.environment,jt),at.envMapRotation=at.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",Gt),Qt=new Map,at.programs=Qt,at.programVariants=new Map);let ne=Qt.get(Dt);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===Ot)return Ji(T,Rt),ne}else Rt.uniforms=pt.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,lt,Rt),T.onBeforeCompile(Rt,C),ne=pt.acquireProgram(Rt,Dt),Qt.set(Dt,ne),at.uniforms=Rt.uniforms;let Vt=at.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),Ji(T,Rt),at.needsLights=Tr(T),at.lightsStateVersion=Ot,at.needsLights&&(Vt.ambientLightColor.value=ot.state.ambient,Vt.sunLights.value=ot.state.sun,Vt.sunLightShadows.value=ot.state.sunShadow,Vt.directionalLights.value=ot.state.directional,Vt.directionalLightShadows.value=ot.state.directionalShadow,Vt.spotLights.value=ot.state.spot,Vt.spotLightShadows.value=ot.state.spotShadow,Vt.rectAreaLights.value=ot.state.rectArea,Vt.ltc_1.value=ot.state.rectAreaLTC1,Vt.ltc_2.value=ot.state.rectAreaLTC2,Vt.pointLights.value=ot.state.point,Vt.pointLightShadows.value=ot.state.pointShadow,Vt.hemisphereLights.value=ot.state.hemi,Vt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Vt.sunShadowCascade.value=ot.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ot.state.spotLightMatrix,Vt.spotLightMap.value=ot.state.spotLightMap,Vt.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=bi(x.state.lightProbeGridArray),at.currentProgram=ne,at.uniformsList=null,ne}function Fs(T,$,lt,at,ot){let Ct=Xt.get(T),Ot=Ct.currentProgram.id+","+at+","+ot,Rt=Ct.programVariants.get(Ot);return Rt===void 0?(Rt=Si(T,$,lt),Ct.programVariants.set(Ot,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=at,Ct.toneMapping=ot),Rt}function Xn(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=bs.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Ji(T,$){let lt=Xt.get(T);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function Bs(T,$,lt,at,ot){$.isScene!==!0&&($=At),Nt.resetTextureUnits();let Ct=$.fog,Ot=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?$.environment:null,Rt=N===null?C.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oe.workingColorSpace,Dt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Qt=B.get(at.envMap||Ot,Dt),jt=at.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Vt=!!lt.morphAttributes.position,ie=!!lt.morphAttributes.normal,_e=!!lt.morphAttributes.color,pe=zn;at.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(pe=C.toneMapping);let ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Be=ve!==void 0?ve.length:0,Wt=Xt.get(at),He=x.state.lights;if(ct===!0&&(gt===!0||T!==V)){let xe=T===V&&at.id===G;dt.setState(at,T,xe)}let de=!1,wi=!1;at.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==He.state.version||ot.isBatchedMesh&&Wt.batching===!1||!ot.isBatchedMesh&&Wt.batching===!0||ot.isBatchedMesh&&Wt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Wt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Wt.instancing===!1||!ot.isInstancedMesh&&Wt.instancing===!0||ot.isSkinnedMesh&&Wt.skinning===!1||!ot.isSkinnedMesh&&Wt.skinning===!0||ot.isInstancedMesh&&Wt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Wt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Wt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Wt.instancingMorph===!1&&ot.morphTexture!==null||Wt.envMap!==Qt||at.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==dt.numPlanes||Wt.numIntersection!==dt.numIntersection)||Wt.vertexAlphas!==jt||Wt.vertexTangents!==ne||Wt.morphTargets!==Vt||Wt.morphNormals!==ie||Wt.morphColors!==_e||Wt.morphTargetsCount!==Be||Wt.numLightProbeGrids!==bi(x.state.lightProbeGridArray)?de=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==pe)&&(wi=!0):(de=!0,Wt.__version=at.version);let Ne=Wt.currentProgram;(de===!0||wi===!0)&&(Ne=wi===!0?Fs(at,$,ot,Rt,pe):Si(at,$,ot),H&&at.isNodeMaterial&&H.onUpdateProgram(at,Ne,Wt));let Er=!1,ri=!1,Ti=!1,ue=Ne.getUniforms(),De=Wt.uniforms;if(_t.useProgram(Ne.program)&&(Er=!0,ri=!0,Ti=!0),at.id!==G&&(G=at.id,ri=!0),Er||V!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(W,"projectionMatrix",T.projectionMatrix),ue.setValue(W,"viewMatrix",T.matrixWorldInverse);let Re=ue.map.cameraPosition;Re!==void 0&&Re.setValue(W,Mt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&ue.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ue.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,ri=!0,Ti=!0)}if(Wt.needsLights&&(He.state.sunShadowMap.length>0&&ue.setValue(W,"sunShadowMap",He.state.sunShadowMap,Nt),He.state.directionalShadowMap.length>0&&ue.setValue(W,"directionalShadowMap",He.state.directionalShadowMap,Nt),He.state.spotShadowMap.length>0&&ue.setValue(W,"spotShadowMap",He.state.spotShadowMap,Nt),He.state.pointShadowMap.length>0&&ue.setValue(W,"pointShadowMap",He.state.pointShadowMap,Nt)),ot.isSkinnedMesh){ue.setOptional(W,ot,"bindMatrix"),ue.setOptional(W,ot,"bindMatrixInverse");let xe=ot.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ue.setValue(W,"boneTexture",xe.boneTexture,Nt))}ot.isBatchedMesh&&(ue.setOptional(W,ot,"batchingTexture"),ue.setValue(W,"batchingTexture",ot._matricesTexture,Nt),ue.setOptional(W,ot,"batchingIdTexture"),ue.setValue(W,"batchingIdTexture",ot._indirectTexture,Nt),ue.setOptional(W,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ue.setValue(W,"batchingColorTexture",ot._colorsTexture,Nt));let _n=lt.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&J.update(ot,lt,Ne),(ri||Wt.receiveShadow!==ot.receiveShadow)&&(Wt.receiveShadow=ot.receiveShadow,ue.setValue(W,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&$.environment!==null&&(De.envMapIntensity.value=$.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=h1()),ri){if(ue.setValue(W,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&ji(De,Ti),Ct&&at.fog===!0&&Tt.refreshFogUniforms(De,Ct),Tt.refreshMaterialUniforms(De,at,I,X,x.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let xe=M,Re=0;for(let Pn of x.state.lightProbeGridArray)Pn.texture!==null&&(xe.textures[Re]=Pn.texture,xe.min[Re]=Pn.boundingBox.min,xe.max[Re]=Pn.boundingBox.max,xe.resolution[Re]=Pn.resolution,xe.intensity[Re]=Pn.intensity,Re++);for(let Pn in xe)xe[Pn].length=Re;De.probesSH.value=xe.textures,De.probesMin.value=xe.min,De.probesMax.value=xe.max,De.probesResolution.value=xe.resolution,De.probesIntensity.value=xe.intensity}bs.upload(W,Xn(Wt),De,Nt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(bs.upload(W,Xn(Wt),De,Nt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ue.setValue(W,"center",ot.center),ue.setValue(W,"modelViewMatrix",ot.modelViewMatrix),ue.setValue(W,"normalMatrix",ot.normalMatrix),ue.setValue(W,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let xe=at.uniformsGroups;for(let Re=0,Pn=xe.length;Re<Pn;Re++){let xh=xe[Re];It.update(xh,Ne),It.bind(xh,Ne)}}return Ne}function ji(T,$){T.ambientLightColor.needsUpdate=$,T.sunLights.needsUpdate=$,T.sunLightShadows.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function Tr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,$,lt){let at=Xt.get(T);at.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=$,Xt.get(T.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:lt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){let lt=Xt.get(T);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,lt=0){N=T,k=$,z=lt;let at=null,ot=!1,Ct=!1;if(T){let Rt=Xt.get(T);if(Rt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(W.FRAMEBUFFER,Rt.__webglFramebuffer),K.copy(T.viewport),L.copy(T.scissor),E=T.scissorTest,_t.viewport(K),_t.scissor(L),_t.setScissorTest(E),G=-1;return}else if(Rt.__webglFramebuffer===void 0)Nt.setupRenderTarget(T);else if(Rt.__hasExternalTextures)Nt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(Rt.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ct=!0);let Qt=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?at=Qt[$][lt]:at=Qt[$],ot=!0):T.samples>0&&Nt.useMultisampledRTT(T)===!1?at=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?at=Qt[lt]:at=Qt,K.copy(T.viewport),L.copy(T.scissor),E=T.scissorTest}else K.copy(it).multiplyScalar(I).round(),L.copy(q).multiplyScalar(I).round(),E=nt;if(lt!==0&&(at=O),_t.bindFramebuffer(W.FRAMEBUFFER,at)&&_t.drawBuffers(T,at),_t.viewport(K),_t.scissor(L),_t.setScissorTest(E),ot){let Rt=Xt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,Rt.__webglTexture,lt)}else if(Ct){let Rt=$;for(let Dt=0;Dt<T.textures.length;Dt++){let Qt=Xt.get(T.textures[Dt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Dt,Qt.__webglTexture,lt,Rt)}}else if(T!==null&&lt!==0){let Rt=Xt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,lt)}G=-1};function Se(T){let $=Xt.get(T);return($.__readFormat!==T.format||$.__readType!==T.type)&&($.__readFormat=T.format,$.__readType=T.type,$.__formatReadable=Jt.textureFormatReadable(T.format),$.__typeReadable=Jt.textureTypeReadable(T.type)),$}this.readRenderTargetPixels=function(T,$,lt,at,ot,Ct,Ot,Rt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Qt=_t.getBoundFramebuffer(W.READ_FRAMEBUFFER);_t.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);try{let jt=T.textures[Rt],ne=jt.format,Vt=jt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let ie=Se(jt);if(ie.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-at&&lt>=0&&lt<=T.height-ot&&W.readPixels($,lt,at,ot,bt.convert(ne),bt.convert(Vt),Ct)}finally{_t.bindFramebuffer(W.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(T,$,lt,at,ot,Ct,Ot,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if($>=0&&$<=T.width-at&&lt>=0&&lt<=T.height-ot){let Qt=_t.getBoundFramebuffer(W.READ_FRAMEBUFFER);_t.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);let jt=T.textures[Rt],ne=jt.format,Vt=jt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let ie=Se(jt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels($,lt,at,ot,bt.convert(ne),bt.convert(Vt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(W.READ_FRAMEBUFFER,Qt);let pe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Mu(W,pe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_e),W.deleteSync(pe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,lt=0){let at=Math.pow(2,-lt),ot=Math.floor(T.image.width*at),Ct=Math.floor(T.image.height*at),Ot=$!==null?$.x:0,Rt=$!==null?$.y:0;Nt.setTexture2D(T,0),_t.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,lt,0,0,Ot,Rt,ot,Ct),_t.unbindTexture()},this.copyTextureToTexture=function(T,$,lt=null,at=null,ot=0,Ct=0){let Ot,Rt,Dt,Qt,jt,ne,Vt,ie,_e,pe=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(lt!==null)Ot=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,Qt=lt.min.x,jt=lt.min.y,ne=lt.isBox3?lt.min.z:0;else{let ue=Math.pow(2,-ot);Ot=Math.floor(T.width*ue),Rt=Math.floor(T.height*ue),T.isDataArrayTexture?Dt=pe.depth:T.isData3DTexture?Dt=Math.floor(pe.depth*ue):Dt=1,Qt=0,jt=0,ne=0}at!==null?(Vt=at.x,ie=at.y,_e=at.z):(Vt=0,ie=0,_e=0);let ve=bt.convert($.format),Be=bt.convert($.type),Wt;$.isData3DTexture?(Nt.setTexture3D($,0),Wt=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Nt.setTexture2DArray($,0),Wt=W.TEXTURE_2D_ARRAY):(Nt.setTexture2D($,0),Wt=W.TEXTURE_2D),_t.activeTexture(W.TEXTURE0),_t.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),_t.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),_t.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let He=_t.getParameter(W.UNPACK_ROW_LENGTH),de=_t.getParameter(W.UNPACK_IMAGE_HEIGHT),wi=_t.getParameter(W.UNPACK_SKIP_PIXELS),Ne=_t.getParameter(W.UNPACK_SKIP_ROWS),Er=_t.getParameter(W.UNPACK_SKIP_IMAGES);_t.pixelStorei(W.UNPACK_ROW_LENGTH,pe.width),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pe.height),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,Qt),_t.pixelStorei(W.UNPACK_SKIP_ROWS,jt),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,ne);let ri=T.isDataArrayTexture||T.isData3DTexture,Ti=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){let ue=Xt.get(T),De=Xt.get($),_n=Xt.get(ue.__renderTarget),xe=Xt.get(De.__renderTarget);_t.bindFramebuffer(W.READ_FRAMEBUFFER,_n.__webglFramebuffer),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Re=0;Re<Dt;Re++)ri&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,ot,ne+Re),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get($).__webglTexture,Ct,_e+Re)),W.blitFramebuffer(Qt,jt,Qt+Ot,jt+Rt,Vt,ie,Vt+Ot,ie+Rt,W.DEPTH_BUFFER_BIT,W.NEAREST);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ot!==0||T.isRenderTargetTexture||Xt.has(T)){let ue=Xt.get(T),De=Xt.get($);_t.bindFramebuffer(W.READ_FRAMEBUFFER,Y),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let _n=0;_n<Dt;_n++)ri?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ue.__webglTexture,ot,ne+_n):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ue.__webglTexture,ot),Ti?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.__webglTexture,Ct,_e+_n):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,Ct),ot!==0?W.blitFramebuffer(Qt,jt,Qt+Ot,jt+Rt,Vt,ie,Vt+Ot,ie+Rt,W.COLOR_BUFFER_BIT,W.NEAREST):Ti?W.copyTexSubImage3D(Wt,Ct,Vt,ie,_e+_n,Qt,jt,Ot,Rt):W.copyTexSubImage2D(Wt,Ct,Vt,ie,Qt,jt,Ot,Rt);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ti?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Wt,Ct,Vt,ie,_e,Ot,Rt,Dt,ve,Be,pe.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Ct,Vt,ie,_e,pe.width,pe.height,Dt,ve,pe.data):W.texSubImage3D(Wt,Ct,Vt,ie,_e,Ot,Rt,Dt,ve,Be,pe):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,Vt,ie,Ot,Rt,ve,Be,pe.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,Vt,ie,pe.width,pe.height,ve,pe.data):W.texSubImage2D(W.TEXTURE_2D,Ct,Vt,ie,Ot,Rt,ve,Be,pe);_t.pixelStorei(W.UNPACK_ROW_LENGTH,He),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,de),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,wi),_t.pixelStorei(W.UNPACK_SKIP_ROWS,Ne),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,Er),Ct===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),_t.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Nt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Nt.setTextureCube(T,0):T.isData3DTexture?Nt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Nt.setTexture2DArray(T,0):Nt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){k=0,z=0,N=null,_t.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ts=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),vr=(i,t,e)=>({value:new st(i,t,e)}),af=new vs(new Uint8Array([255,255,255,255]),1,1);af.needsUpdate=!0;var of={uT:{value:0},uRes:{value:new ae(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new se},uTop:{value:new se},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:vr(.4,.8,.45),uSunC:vr(.6,.6,.6),uSkyC:vr(.5,.5,.5),uGndC:vr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new qt(0,-999,0,0))},uLampC:vr(1,.72,.4),uSh:{value:af},uShM:{value:new ge},uShOn:{value:0}},xr=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Fe=of;var u1="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var f1=()=>new be({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},of),side:Te,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${u1}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ts?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Io=class{constructor(t){this.max=t;let e=this.geo=new ir;e.setAttribute("position",new qe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Ks(new Float32Array(t*s),s);r.setUsage(fc),e.setAttribute(n,r)}this.mesh=new Ae(e,f1()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};var FA=dn(Do()),BA=dn(lf()),NA=dn(cf()),UA=dn(hf()),OA=dn(uf()),zA=dn(ff()),kA=dn(df());var ko=i=>new st(i[0],i[1],i[2]),ln=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new ge().makeBasis(o,c,new st().crossVectors(o,c))};return new vn().setFromRotationMatrix(s(ko(e),ko(n)).multiply(s(ko(i),ko(t)).transpose()))};function pf(i){let t=i.humanoid,e=y=>t.getNormalizedBoneNode(y),n=y=>t.getRawBoneNode(y),s=y=>y.getWorldPosition(new st);i.scene.updateMatrixWorld(!0);let r={};for(let y of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[y]=s(n(y));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),c={},l=(y,S,M)=>{c[y]=S;let b=e(y);b&&b.quaternion.copy(M?c[M].clone().invert().multiply(S):S)},f=[1,0,0],g=[0,1,0],u=[0,0,1],p=y=>y.map(S=>-S),v=(y,S,M)=>y.map((b,x)=>b+(S[x]-b)*M),A=(y,S)=>y.map((M,b)=>M-S[b]),m=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]];function h(y,S){l("hips",ln(g,f,y.up,y.left)),l("spine",ln(g,f,v(y.up,y.cu,.4),v(y.left,y.cl,.35)),"hips"),l("chest",ln(g,f,v(y.up,y.cu,.8),v(y.left,y.cl,.7)),"spine"),l("upperChest",ln(g,f,y.cu,y.cl),"chest");let M=m(y.hu,y.hf);l("neck",ln(g,f,v(y.cu,y.hu,.5),v(y.cl,M,.5)),"upperChest"),l("head",ln(g,f,y.hu,M),"neck");for(let[x,d,_]of[["left","L",1],["right","R",-1]]){let R=A(y["kn"+d],y["hi"+d]),C=A(y["an"+d],y["kn"+d]),D=y.left,H=p(g);l(x+"UpperLeg",ln(H,f,R,D),"hips"),l(x+"LowerLeg",ln(H,f,C,D),x+"UpperLeg"),l(x+"Foot",ln(u,g,y["fw"+d],p(y["so"+d])),x+"LowerLeg"),l(x+"Toes",ln(u,g,y["tw"+d],v(p(y["so"+d]),g,.2)),x+"Foot");let O=A(y["el"+d],y["sh"+d]),Y=y["fd"+d],F=[_,0,0],k=[0,-_,0],z=m(O,Y);Math.hypot(...z)<.04&&(z=m(O,y.cf));let N=Math.max(0,O[1]/.25+.2)*.45,G=A(y["sh"+d],y.che),V=G[0]*y.cf[0]+G[1]*y.cf[1]+G[2]*y.cf[2],K=v(v(y.cl.map(Z=>Z*_),y.cu,N-.06+(S.br||0)*.1),y.cf,V*3.2);l(x+"Shoulder",ln(F,u,K,y.cf),"upperChest"),l(x+"UpperArm",ln(F,k,O,z),x+"Shoulder"),l(x+"LowerArm",ln(F,k,Y,z),x+"UpperArm"),l(x+"Hand",c[x+"LowerArm"].clone(),x+"LowerArm");let L=S.open?.12:1;for(let Z of["Index","Middle","Ring","Little"])for(let[X,I]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let j=e(x+Z+X);j&&j.rotation.set(0,0,-_*I*L)}let E=e(x+"ThumbMetacarpal"),P=e(x+"ThumbProximal"),U=e(x+"ThumbDistal");E&&E.rotation.set(0,_*.35*L,-_*.25*L),P&&P.rotation.set(0,_*.55*L,0),U&&U.rotation.set(0,_*.6*L,0)}let b=((y.hiL[1]+y.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+y.pel[0]*a,o.y+b-r.leftUpperLeg.y,o.z+y.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:h}}var mf=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var d1=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],p1=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,m1=(i,t)=>{let e=0;for(let[n,s,r,a,o,c]of d1){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var gf=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=m1(t,Math.atan2(Math.abs(i)-.077,e-p1(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*mf(.16,.26,t)*(1-mf(.56,.63,t))};var Nc=Math.PI/2,Ln=(i,t,e)=>Math.max(t,Math.min(e,i)),zi=(i,t,e)=>(e=Ln((e-i)/(t-i),0,1),e*e*(3-2*e)),Go=(i,t)=>Math.exp(-i*i/(2*t*t)),ei=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],f=Math.hypot(c,l)||1e-9,g=t[0]-i[0],u=t[1]-i[1],p=Math.hypot(g,u),v=Math.acos(Ln((c*g+l*u)/(f*p),-1,1))*57.3;if(v>=n||f>=p*s)return[0,0,0];let A=Math.cos(v/n*Nc)**2,m=A*(f<p?Math.sin(f/p*Nc)**1.5:Math.cos((f-p)/(p*(s-1))*Nc)**1.2)*e*.001;return[-c/f*m,-l/f*m,f<p?r*.001*A*Math.sin(f/p*Math.PI):0]},Qe=(i,t,e,n)=>(s,r)=>{let a=Go(s-i[0],t)*Go(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},yi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},g1={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ii=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ho=ii.length,ni=Object.fromEntries(ii.map((i,t)=>[i,t])),Uc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],v1=([i,t,e,n,s,r,a,o,c,l])=>{let f=Math.min(12.5,s*1e3),g=v=>1+s*1.6/Math.hypot(s-v[0],r-v[1]),u=[.06,t-.016],p=[.058,r+.002];return{frontM:ei([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ei([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:yi(ei([.002,o-.02],[a+.01,o],5.2,42,1.55),Qe([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:yi(ei([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),Qe([.004,t+.006],.006,.006,[0,0,.8])),palp:yi(Qe([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),Qe([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:yi(Qe([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),Qe([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),Qe([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),Qe([c,l],.014,.008,[-.4,-1,0])),lev:Qe([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:yi(ei(u,[s,r],f*.62,40,g(u),1.2),Qe([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:yi(ei([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),Qe([.01,1.409],.006,.007,[1,1.6,.3])),ris:ei(p,[s,r],f*.42,30,g([.058,r])),dep:ei([s+.012,r-.034],[s,r],f*.36,24,1.25),depL:ei([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:yi(Qe([0,r-.02],.012,.008,[0,3.4,1]),Qe([0,r-.004],.01,.004,[0,1.3,.6])),oris:(v,A)=>{let m=1-zi(.012,.03,Math.hypot(v,(A-r)*1.6));return[-v*.3*m,-(A-r)*.18*m,1.6*.001*m*Go(v,.012)]},mass:yi(Qe([.052,r+.004],.01,.014,[1.3,.2,.6]),(v,A)=>{let m=(1-zi(.01,.022,Math.abs(v)))*Go(A-r,.007);return[0,-(A-r)*.38*m,-.4*.001*m]}),jaw:(v,A)=>{let m=zi(r-.002,r-.03,A)*(1-zi(.045,.07,Math.abs(v)));return[0,-6*.001*m,-1.2*.001*m]}}},x1={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function y1(i,t){let e=1-Ln(i.mouth*1.6,0,1),n=Math.max(zi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[ni[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Ln(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var yr=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function vf(i,t,e){let n=g1[i.id],s=x1[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,f=t.attributes.mb.array,g=t.attributes.ma.array,u=t.attributes.sway.array,p=[],v=[];for(let X=0;X<r;X++){if(l[X*4]!==5||u[X])continue;let I=yr(c,X,255,210,200)?0:yr(c,X,220,211,220)?1:yr(c,X,255,255,255)?2:yr(c,X,200,154,154)?3:yr(c,X,240,232,232)?4:-1;I>=0&&(p.push(X),v.push(I))}let A=p.length;if(!A)return null;let m=(X,I)=>i.lo[I]+a[X*3+I]/65535*(i.hi[I]-i.lo[I]),h=p.map(X=>m(X,0)),y=p.map(X=>m(X,1)),S=p.map(X=>m(X,2)),M=[];for(let X=0;X<A;X++)!v[X]&&S[X]>-.02&&o[p[X]*3+2]>20&&M.push(X);let b=(X,I)=>{let j=0,tt=0;for(let it of M){let q=(h[it]-X)**2+(y[it]-I)**2+4e-6,nt=1/(q*q);j+=nt*S[it],tt+=nt}return j/tt},x=.004,d=v1(n),_=ii.map(()=>[]);for(let X=0;X<A;X++){let I=h[X],j=y[X],tt=S[X];if(tt<-.045||v[X]===4)continue;let it=zi(-.045,-.01,tt),q=null,nt=0;ii.forEach((Q,et)=>{if(!(v[X]===1&&Q!=="palp"&&Q!=="orb"&&Q!=="lev"))for(let ct of[1,-1]){let gt=zi(-.004,.004,ct*I)*it;if(!gt)continue;let ht=d[Q](ct*I,j),Mt=ht[0]*ct*gt*Uc[et],vt=ht[1]*gt*Uc[et];Math.abs(Mt)+Math.abs(vt)+Math.abs(ht[2])<2e-5||(q===null&&(q=tt>0?(b(I+x,j)-b(I-x,j))/(2*x):0,nt=tt>0?(b(I,j+x)-b(I,j-x))/(2*x):0),_[et].push(X,ct>0?0:1,Mt,vt,ht[2]*gt*Uc[et]+Ln(q,-1.5,1.5)*Mt+Ln(nt,-1.5,1.5)*vt))}})}let R=_.map(X=>Float32Array.from(X)),C=new Float32Array(A*3),D=new Float32Array(A*3);p.forEach((X,I)=>{for(let j=0;j<3;j++)C[I*3+j]=f[X*3+j]/127*i.mo,D[I*3+j]=g[X*3+j]/127*i.mo});let H=new e(new Float32Array(r*3),3);H.setUsage(35048),t.setAttribute("mb",H);let O=[];{let X=p[0],I=X;for(let j of p)j>I+40&&(O.push([X*3,(I-X+1)*3]),X=j),I=j;O.push([X*3,(I-X+1)*3])}let Y=new Float32Array(Ho),F=new Float32Array(Ho),k=new Float32Array(A*3),z={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},N=Math.min(1,(n[3]/.014)**1.5),G=ii.map(X=>(s.g[X]||1)*(X==="palp"?N:1)),V=ii.map(X=>s.r[X]||0),K=ii.map(X=>s.lr&&s.lr[X]||[1,1]),L=s.r.close||0,E=ii.map(X=>s.e&&s.e[X]||0),P=r*7%10,U=0,Z=(X,I)=>{k.fill(0);let j=[0,0],tt=1-U;for(let nt=0;nt<2;nt++)j[nt]=Ln(L*tt+X[ni.orb]*.42+X[ni.palp]*.22-X[ni.lev]*.15,-.12,1)*(1-I)+I;let it=X[ni.jaw]*.84;for(let nt=0;nt<A;nt++){let Q=h[nt]>0?j[0]:j[1];for(let et=0;et<3;et++)k[nt*3+et]=C[nt*3+et]*Q+D[nt*3+et]*it;v[nt]===4&&(k[nt*3+2]=-.0024-.0016*Math.max(0,Q))}for(let nt=0;nt<Ho;nt++){let Q=X[nt];if(Q<.004)continue;let et=R[nt],ct=Math.min(1.5,Q*K[nt][0]),gt=Math.min(1.5,Q*K[nt][1]);for(let ht=0;ht<et.length;ht+=5){let Mt=et[ht]*3,vt=et[ht+1]?gt:ct;k[Mt]+=et[ht+2]*vt,k[Mt+1]+=et[ht+3]*vt,k[Mt+2]+=et[ht+4]*vt}}let q=H.array;for(let nt=0;nt<A;nt++){let Q=p[nt]*3;q[Q]=k[nt*3],q[Q+1]=k[nt*3+1],q[Q+2]=k[nt*3+2]}H.clearUpdateRanges();for(let[nt,Q]of O)H.addUpdateRange(nt,Q);H.needsUpdate=!0};return{now:F,count:A,names:ii,write:Z,drive(X,I){for(let tt in z)z[tt]=Ln(X[tt]||0,0,1);y1(z,Y),P+=I,U+=(Ln(z.ef*1.3+z.joy+z.grit+z.wow,0,1)-U)*(I>0?Math.min(1,I*4):1);let j=1+.07*Math.sin(P*31)*z.ef;for(let tt=0;tt<Ho;tt++){let it=Ln((Y[tt]*G[tt]+E[tt]*z.ef)*1.2*(tt===ni.mass||tt===ni.palp?j:1)+V[tt]*(1-.6*U)*(tt===ni.zyg?1-z.ef:1),0,1.4),q=it>F[tt];F[tt]+=(it-F[tt])*(I>0?Math.min(1,I*(tt===ni.jaw?22:q?12:4)):1)}Z(F,Ln(X.blink||0,0,1))}}}var Vn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Vn.push(i+t);var Vo=Vn.length,_i={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){_i[i+"Shoulder"]="upperChest",_i[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])_i[i+t]=i+e}function _1(i){let t={},e=new rn;for(let s of Vn){let r=t[s]=new rn,a=i[s],o=_i[s]?i[_i[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(_i[s]?t[_i[s]]:e).add(r)}let n=pf({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),Vn.forEach((o,c)=>{let l=t[o].matrixWorld.elements,f=i[o],g=c*12;for(let u=0;u<3;u++){let p=l[u],v=l[4+u],A=l[8+u];a[g+u*4]=p,a[g+u*4+1]=v,a[g+u*4+2]=A,a[g+u*4+3]=l[12+u]-(p*f[0]+v*f[1]+A*f[2])}})}}var zc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Vo*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,xf=zc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,M1=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,yf=M1+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,A1=zc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",b1="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",S1={uKey:{value:new st(-.38,.66,.65)},uKeyC:{value:new st(.86,.8,.8)},uAmb:{value:new st(.2,.2,.27)},uRim:{value:new st(.1,.12,.3)},uFog:{value:0},uFogC:{value:new st},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new ge},uSd:{value:null},uSdM:{value:new ge}},w1=["haru","mio","tou"];function T1(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,f=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),g=(p,v,A,m)=>f(1-Math.abs(p-v)/(p<v?A:m)),u=t.joints;for(let p=0;p<e;p++){if(c[p]||l[p]>50)continue;let v=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),A=r[p*3+2]/127;["left","right"].forEach((m,h)=>{let y=Vn.indexOf(m+"UpperLeg"),S=y+1,M=0;for(let D=0;D<4;D++)(a[p*4+D]===y||a[p*4+D]===S)&&(M+=o[p*4+D]/255);if(M<.3)return;let b=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),x=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round(w1.includes(t.id)?0:gf(b,v,x)*127);let d=u[m+"UpperLeg"][1],_=u[m+"LowerLeg"][1],R=u[m+"Foot"][1];[D=>g((d-D)/(d-_),.52,.42,.4)*f(A*.9+.45),D=>g((d-D)/(d-_),.6,.28,.34)*f(-A*.9+.35),D=>g((_-D)/(_-R),.27,.22,.42)*f(-A*.8+.5)].forEach((D,H)=>{let O=D(v)*M;O>n[p*4+1]/127&&(n[p*4]=h*4+H,n[p*4+1]=Math.round(Math.min(1,O)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(D(v+.01)-D(v-.01))/.02*M/20))*127))})})}return n}function E1(i,t){let e=t.n,n=new Int8Array(e*2),s=x=>i.attributes[x].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),f=s("sway"),g=s("glow"),u=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let v=(x,d)=>t.lo[d]+r[x*3+d]/65535*(t.hi[d]-t.lo[d]),A=x=>l[x*3]<<16|l[x*3+1]<<8|l[x*3+2],m=new Uint8Array(e),h=new Map;for(let x=0;x<e;x++){let d=0;for(let H=1;H<4;H++)c[x*4+H]>c[x*4+d]&&(d=H);let _=m[x]=o[x*4+d],R=v(x,1);if(f[x]||g[x]||l[x*3]>250&&l[x*3+1]<216)continue;let C=A(x),D=h.get(C)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(C,D),_===3&&D.chest++,D.y1=Math.max(D.y1,R),R>.3&&R<.5&&D.shin++,R>.3&&(D.y0=Math.min(D.y0,R)),_>5&&_<9&&(D.x1=Math.max(D.x1,Math.abs(v(x,0))))}let y=[...h.entries()].sort((x,d)=>d[1].chest-x[1].chest)[0];if(!y)return n;let S=y[1],M=x=>x>5&&x<9||x>13&&x<17,b=x=>x===10||x===11||x===18||x===19;for(let x=0;x<e;x++){let d=h.get(A(x)),_=m[x];if(!d||f[x]||g[x])continue;let R=v(x,0),C=v(x,1),D=a[x*3+2]/127,H=A(x)===y[0],O=0,Y=0;if(M(_)){let F=Math.max(0,Math.min(1,(Math.abs(R)-.17)/(S.x1-.17)));O=(S.x1>.42?Math.sin(Math.PI*F):F)*p.top,Y=R>0?1:-1}else if(H&&_<4)O=(.3+.7*u((1.15-C)/.32))*u((1.34-C)/.1)*(1-u(D*2)*u((C-.95)/.08))*p.top;else if(d.y1>.8&&(!H||S.shin>9)&&(b(_)||_===0)&&C>.03){let F=d.shin>9?.1:d.y0;O=(d.shin>9?.55:.25+.75*u((.8-C)/Math.max(.05,.8-F)))*u((.74-C)/.14)*u((C-.08)/.1)*p.leg,Y=.5}n[x*2]=Math.round(Math.min(1,O)*127),n[x*2+1]=Math.round(Y*127)}return n}var Oc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function _f(i,t){let e={},n=null;async function s(c,l,f){let g=await fetch(c);if(!g.ok)throw new Error("lite.bin "+g.status);let u=new Uint8Array(await g.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),v=p.getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(u.subarray(4,4+v))),m=4+v;for(let h of A){let y=u.slice(m+h.at,m+h.at+h.bin).buffer,S=0,M=(O,Y)=>{let F=new O(y,S,Y);return S+=F.byteLength,F},b=new Xe,x=h.n,d=(O,Y,F,k)=>b.setAttribute(O,new Le(Y,F,k)),_=M(Uint16Array,h.ni);b.setIndex(new Le(_,1)),d("position",M(Uint16Array,x*3),3,!0),d("uv",M(Uint16Array,x*2),2,!0),d("normal",M(Int8Array,x*3),3,!0);let R=M(Int8Array,x*12);["mb","ma","mh","ms"].forEach((O,Y)=>{let F=new Int8Array(x*3);for(let k=0;k<x;k++)for(let z=0;z<3;z++)F[k*3+z]=R[k*12+Y*3+z];d(O,F,3,!0)}),d("sway",M(Uint8Array,x),1,!0),d("shade",M(Uint8Array,x*3),3,!0),d("line",M(Uint8Array,x*3),3,!0),d("glow",M(Uint8Array,x),1,!0),d("si",M(Uint8Array,x*4),4,!1),d("sw",M(Uint8Array,x*4),4,!0),b.setAttribute("mu",new Le(T1(b,h),4,!0)),b.setAttribute("fl",new Le(E1(b,h),2,!0));let C=vf(h,b,Le),D=await createImageBitmap(new Blob([u.slice(m+h.at+h.bin,m+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),H=new ze(D);H.flipY=!1,H.colorSpace=Rn,H.anisotropy=4,H.generateMipmaps=!0,H.minFilter=ti,H.needsUpdate=!0,e[l||h.id]={h,g:b,t:H,face:C},n=n||_1(h.joints),f&&f(Object.keys(e).length/A.length)}return A}let r=await s(i,"",t),a=zc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,f){let g=Object.assign({},c.U,{uK:{value:l},uLn:{value:f}});return new be({uniforms:g,vertexShader:a,fragmentShader:o,side:f?we:Te})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:f,t:g,face:u}=e[c],p=l.id,v=globalThis.LightPeople?globalThis.LightPeople.shaper(p,Vn,_i,l.joints,l.h):null,A=Array.from({length:Vo*3},()=>new qt),m=new Float32Array(Vo*12),h=Array.from({length:4},()=>new qt(0,0,0,.112)),y=[new qt,new qt],S=(k,z)=>{let N=Vn.indexOf(k)*12,G=l.joints[k],V=m,K=L=>V[N+L*4]*G[0]+V[N+L*4+1]*G[1]+V[N+L*4+2]*G[2]+V[N+L*4+3];z.x=K(0),z.y=K(1),z.z=K(2)},M=Object.assign({map:{value:g},uB:{value:A},uLo:{value:new st(...l.lo)},uSz:{value:new st(...l.hi.map((k,z)=>k-l.lo[z]))},uSw:{value:new st},uAt:{value:new st},uGr:{value:0},uWf:{value:0},uLm:{value:new st},uMo:{value:new qt},uSm:{value:new st},uCm:{value:new st},uCt:{value:new st},uMu:{value:Array.from({length:8},()=>new qt(0,0,0,0))},uTeam:{value:new st(1,1,1)},uFlu:{value:new qt(...Oc[p]||Oc.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new qt},uSoft:{value:l.soft||0},uMir:{value:new st},uLg:{value:h},uFw:{value:new qt(0,1,0,0)},uFa:{value:new st},uTo:{value:y}},S1),b=k=>new be(Object.assign({uniforms:M},k)),x=new gn,d=new Xe;for(let k in f.attributes)d.setAttribute(k,f.attributes[k]);d.setIndex(f.index),d.setDrawRange(0,l.nl);let _=new Ae(f,b({vertexShader:xf,fragmentShader:yf,side:Te})),R=new Ae(d,b({vertexShader:A1,fragmentShader:b1,side:we}));for(let k of[_,R])k.frustumCulled=!1,x.add(k);_.renderOrder=1,R.renderOrder=2;let C=new Ae(f,b({vertexShader:xf,fragmentShader:yf,side:Te,defines:{MIR:1},depthWrite:!1,depthFunc:fs,blending:Da,blendSrc:Ua,blendDst:Na,blendSrcAlpha:Fa,blendDstAlpha:Ba}));C.frustumCulled=!1,C.renderOrder=.5,C.visible=!1,x.add(C);let D=new st,H=new st,O=new st,Y=null,F=0;return{id:p,G:x,body:_,mir:C,face:u,h:l.h*(v?globalThis.LightPeople.legs(p,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:R,U:M,bone:(k,z)=>{let N=Vn.indexOf(k)*12,G=l.joints[k],V=m,K=L=>(V[N+L*4]*G[0]+V[N+L*4+1]*G[1]+V[N+L*4+2]*G[2]+V[N+L*4+3])*l.h;return(z||new st).set(K(0),K(1),K(2)).add(M.uAt.value)},set(k,z,N){let G=N.weight;{let U=Oc[p];if(U){let Z=Math.min(1,.45*(N.ef||0)+.7*(N.tire||0))*U[4];M.uFlk.value+=(Z-M.uFlk.value)*Math.min(1,(N.dt||0)/U[5])}}n(k,{open:!1,br:(N.br||0)-.3+(G&&G.br||0)},m),v&&v(m);for(let U=0;U<Vo*3;U++)A[U].fromArray(m,U*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((U,Z)=>S(U,h[Z])),S("spine",y[0]),S("upperChest",y[1]),M.uAt.value.set(z[0],z[1],z[2]);{let U=N.bb||0,Z=N.ex||0;M.uBr.value.set(.009*U,.02*U,.0042*U-.003*Z,.0035*U)}if(u?(M.uMo.value.set(1,0,0,0),N.near===!1?u.skip=1:(u.drive({ef:N.ef||0,tire:N.tire||0,mouth:N.mouth,joy:N.smile,grit:N.grit||0,wow:N.wow||0,blink:N.lid===void 0?N.blink:N.lid},u.skip?0:Math.min(.05,N.dt||0)),u.skip=0)):M.uMo.value.set((N.blink||0)*l.mo,(N.mouth||0)*l.mo,(N.smile||0)*l.mo,(N.fight||0)*l.mo),G){M.uSm.value.fromArray(G.hair.out[0]),M.uSw.value.fromArray(G.hair.out[1]),M.uCm.value.fromArray(G.cloth.out[0]),M.uCt.value.fromArray(G.cloth.out[1]),G.mu.forEach((U,Z)=>M.uMu.value[Z].fromArray(U)),M.uFw.value.fromArray(G.flow),M.uFa.value.fromArray(G.flap);return}let V=Math.min(.05,N.dt||0),K=k.pel[1];if(Y!=null&&V){let U=(K-Y)/V;O.set(0,-(U-F)*.012,0),F+=(U-F)*Math.min(1,V*20)}else O.set(0,0,0);Y=K,O.y=Math.max(-.12,Math.min(.12,O.y-F*.05));let L=N.wind||[0,0,0];O.x+=L[0],O.y+=L[1],O.z+=L[2],H.addScaledVector(O.sub(D).multiplyScalar(130).addScaledVector(H,-12),V),D.addScaledVector(H,V),D.length()>.6&&D.setLength(.6),M.uSw.value.copy(D),M.uSm.value.copy(D).multiplyScalar(.39),M.uSm.value.y-=.03*Math.hypot(D.x,D.z),M.uSw.value.y-=.12*Math.hypot(D.x,D.z),M.uCm.value.copy(M.uSm.value),M.uCt.value.copy(M.uSw.value)}}}}}var GA=dn(_r()),VA=dn(Mf()),WA=dn(Af()),XA=dn(bf()),YA=dn(Sf());var wf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Tf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Ef={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Cf={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Rf=(i,t)=>{let e={H:t.H};for(let n in Cf[i])e[n]=+(Cf[i][n]*(t[n]||1)).toFixed(4);return e};var C1=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],R1=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],kc=i=>C1.includes(i)?"m":R1.includes(i)?"f":"";var Lf={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Jo=Object.fromEntries(Object.keys(Lf).map(i=>[i,Rf(kc(i),Lf[i])])),If={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Hc={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Pf={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Df={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Ff={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Bf={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Nf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Je={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Wn=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),jo={taku:{...Je,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Wn(.13,.1,.26)},sou:{...Je,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Wn(.09,.06,.2)},kai:{...Je,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Wn(.13,.1,.24)},nagi:{...Je,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...Je,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Je,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Je,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Je,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Wn(.09,.06,.2)},mio:{...Je,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Wn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Je,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Wn(.1,.07,.2)},tomo:{...Je,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Wn(.08,.05,.22)},shino:{...Je,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Wn(.05,.03,.16)},ritsu:{...Je,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Wn(.08,.05,.16)},maki:{...Je,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Wn(.14,.11,.26)}},Gc={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Es={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.86,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Cs=Math.PI*2;var Uf=(i,t)=>i.map((e,n)=>e-t[n]),L1=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Vc=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Of=240,Ko=44,I1=[.13,.14,.17],P1=[.62,.65,.7];function zf(i,t,e,n,s,r){r&&(s=n,n=I1);let a=r?.64:1,o=r?P1:n,c=r?.16:.55,l=(u,p,v,A)=>i.line(u,p,A||n,(v||1)*a),f=t.dir([1,0,0]),g=(u,p)=>u.map((v,A)=>v+f[A]*p);for(let u of[t.rear,t.front]){let p=t.dir([0,1,0]),v=t.dir([0,0,1]),A=(m,h,y)=>u.map((S,M)=>S+(p[M]*Math.cos(m)+v[M]*Math.sin(m))*h+f[M]*y);for(let m=0;m<Ko;m++){let h=m/Ko*Cs,y=(m+1)/Ko*Cs;l(A(h,t.radius,0),A(y,t.radius,0),1.7),m%2===0&&l(A(h,t.radius-.045,0),A(y+Cs/Ko,t.radius-.045,0),.7,o)}for(let m=0;m<10;m++){let h=t.spin+m/10*Cs,y=m%2?.03:-.03;l(A(h,.02,y),A(h,t.radius-.045,0),c,o)}}for(let[u,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])l(u,p,2.4,s);l(t.seatTop,t.tail.map((u,p)=>(u+t.nose[p])/2),1.6);for(let u of[.045,-.045])l(g(t.bb,u*.7),g(t.rear,u),1.2,s),l(g(t.seatTop,u*.4),g(t.rear,u),1.2,s),l(g(t.headLow,u*.8),g(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),l(t.headTop,t.stem,1.8),l(t.barL,t.barR,1.7);for(let u of["L","R"])l(t["bar"+u],t["hood"+u],1.9),l(t["hood"+u],t["lever"+u],1.9),l(t["lever"+u],t["drop1"+u],1.2),l(t["drop1"+u],t["drop2"+u],1.7),l(t.stem,t["pad"+u],.9),l(t["pad"+u],t["aero"+u],1.3),l(t["aero"+u],t["tip"+u],1.3);{let u=Vc(Uf(t.armL,t.armR)),p=Vc(L1(f,u)),v=.082,A=g(t.bb,-.05);for(let m=0;m<16;m++){let h=y=>A.map((S,M)=>{let b=Vc(Uf(u,f.map(x=>x*u.reduce((d,_,R)=>d+_*f[R],0))));return S+(b[M]*Math.cos(y)+p[M]*Math.sin(y))*v});l(h(m/16*Cs),h((m+1)/16*Cs),1)}l(A,g(t.rear,-.05),.6)}for(let u of["L","R"])l(t["bb"+u],t["arm"+u],2),l(t["arm"+u],t["pedal"+u],2.2);l(t.bbL,t.bbR,1.6)}var Zo=Math.PI/180,D1=(i,t,e)=>Math.max(t,Math.min(e,i)),je=(i,t,e)=>i+(t-i)*e,F1=i=>(i=D1(i,0,1),i*i*(3-2*i)),Mr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Wc=i=>[0,Math.cos(i*Zo),Math.sin(i*Zo)];function $o(i,t){let e=F1((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Wc(je(3,9,e)),ch:Wc(je(1,7,e)),hd:Wc(je(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Zo),Math.sin(o*Zo)],r={L:[je(24,74,e),je(30,86,e)],R:[je(6,-24,e),je(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],f=s(o,c-l+72-20*e);n["t"+a]=Mr(s(o,c)),n["s"+a]=Mr(s(o,c-l)),n["d"+a]=n["e"+a]=Mr(f),n["p"+a]=0,n["y"+a]=0;let g=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Mr([o*je(.85,.42,e),je(.12,-.75,e)+g,o>0?je(0,-.5,e):je(.1,.6,e)]),n["f"+a]=Mr([o*je(.7,.05,e),je(.3,-.05,e),je(.35,.9,e)]),n["g"+a]=0}return n}var kf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var ki=kf.scooter,Hf=ki.half[1],Gf=Math.PI/180,Xc=i=>[0,Math.cos(i*Gf),Math.sin(i*Gf)];function Vf(i,t,e){let{L:n}=i,s=1/t,r=[ki.seat[0]*s,(ki.seat[1]+Hf)*s,ki.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Xc(9+4*a),ch:Xc(16+5*a),hd:Xc(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let f=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[g,u]=i.reach(i.hip(o,l),f,n.thigh,n.shin,[l*.1,1,.9]),p=i.norm([l*.12,.02,1]);o["t"+c]=g,o["s"+c]=u,o["d"+c]=o["e"+c]=p,o["p"+c]=0,o["y"+c]=l*.12;let v=[l*ki.hands[0]*s-r[0],(ki.hands[1]+Hf)*s-r[1],ki.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,v,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function Wf(i,t,e){let{L:n}=i,s=e.ride,r=i.ss((e.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),f={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(e.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(e.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(e.bank||0),1,.05])},g=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[p,v]of[["L",1],["R",-1]]){let A=[v*(.1+.04*r)-g[0],n.ank-g[1],(v>0?.05+.06*r:-.03-.07*r)-g[2]],[m,h]=i.reach(i.hip(f,v),A,n.thigh,n.shin,[v*.25,0,1]),y=i.norm([v*.28,0,1]);f["t"+p]=m,f["s"+p]=h,f["d"+p]=f["e"+p]=y,f["p"+p]=0,f["y"+p]=v*.28;let S=.2+.2*r+v*c*1.5;f["a"+p]=i.norm([v*S,-1,-.06-o]),f["f"+p]=i.norm([v*(S*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return f.lo=-g[1],i.place(u>.01?i.blend(f,{...$o(1.5,s.t),lo:f.lo},u*.8):f,i.frame({size:1,off:g,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var wA=Math.PI*2,Xf=(i,t,e)=>i+(t-i)*e,qf=(i,t,e)=>Math.max(t,Math.min(e,i)),tl=i=>(i=qf(i,0,1),i*i*(3-2*i)),B1={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},N1={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Yf=["squint","knit","brow","sad","smile","shrug","tire"];function Qf(i,t){let e={...N1,...B1[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Yf.map(m=>[m,0]))},a=0,o=0,c=1,l=1.5,f=-1,g=0,u=0,p=0,v=0,A=4;return r.step=(m,h,y,S=0)=>{if(h=h||{},(c-=m)<0){let R=s()<.45,C=e.wide*(1-.8*S);a=R?0:(s()-.5)*1*C,o=R?0:(s()-.55)*.35*C,c=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&f<0&&(f=0)}let M=y?y[0]:a,b=y?y[1]:o,x=1-Math.exp(-m/.035),d=1-Math.exp(-m/.32);r.x+=(M-r.x)*x,r.y+=(b-r.y)*x,r.hx+=(M*.55-r.hx)*d,r.hy+=(b*.5-r.hy)*d,f<0&&(l-=m)<0&&(f=0,g=s()<.18?1:0,l=e.blink*(.4+1.2*s())),f>=0&&(f+=m,r.blink=f<.07?tl(f/.07):f<.1?1:1-tl((f-.1)/.15),f>.27&&(r.blink=0,f=g?-0:-1,g&&(g=0,f=0))),(A-=m)<0&&(v=s()<.5?0:.35+.5*s(),A=3+4*s()),p+=(v-p)*(1-Math.exp(-m/.7));for(let R of Yf){let C=R==="squint"||R==="shrug"?.12:R==="smile"||R==="sad"?e.late:.3;r.f[R]+=((h[R]||0)-r.f[R])*(1-Math.exp(-m/C))}u=(u+m*Xf(e.breath,38,r.f.tire)/60)%1;let _=u<.4?tl(u/.4):1-tl((u-.4)/.5);return r.breath=(_-.45)*Xf(1,1.8,r.f.tire),r.wake+=m,r.smile=qf(e.smile+.35*p+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Yc=5,Jf=i=>{let t=Hc[i]||Hc[kc(i)]||[],e=[];for(let n=0;n<Yc;n++){let[s,r,a,o,c]=t[n]||[0,1,0,0,0];e.push(new qt(s,1/r,a,o),new qt(c,0,0,0))}return{value:e}};var jf=`uniform vec4 uFig[${Yc*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${Yc};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var U1=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),O1={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}};var Ke=()=>({value:new qt}),Kf=()=>({uBase:Ke(),uCare:Ke(),uCare2:Ke(),uChkS:{value:new qt(.047,0,.0145,.008)},uChkT:Ke(),uLidO:Ke(),uLidU:Ke(),uSpk:Ke(),uLine:Ke(),uLineS:Ke(),uLashS:Ke(),uBrowC:Ke(),uLipF:{value:new qt(1,0,0,0)},uHi:Ke(),uNail:Ke(),uNail2:Ke()}),qc=(i,t)=>{let e=p=>O1[p].of[t[p]]||null,n=(p,v,A)=>i[p].value.set(...v?U1(v):[0,0,0],A||0),s=e("base")||{},r=e("cheek"),a=e("lid"),o=e("line"),c=e("lash")||{},l=e("brow"),f=e("lip"),g=e("glow")||{},u=e("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",o&&o.c,o&&o.k),i.uLineS.value.set(o?o.wing:0,o?o.low:0,0,0),i.uLashS.value.set(c.len||0,c.low||0,0,0),n("uBrowC",l&&l.c,l&&l.k),f?(n("uLipC",f.c,f.k),i.uLipF.value.set(f.gloss==null?1:f.gloss,f.grad||0,f.matte||0,f.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",g.c,g.k),i.uSpk.value.set(a&&a.spark||0,g.spark||0,u.style||0,0),n("uNail",u.c,u.k),n("uNail2",u.c2||u.c,0)},Zf=(i,t)=>{i.uCare.value.set(t.moist||0,t.blood||0,t.eye||0,t.hair||0),i.uCare2.value.set(t.lip||0,t.burn||0,0,0)},$f="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",td=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,ed=`
  {float yo=curve(uFold,a),yl=curve(uLow,a),u=(a-.04475)/.02178,h=y-yo,hl=yl-y,wi=smoothstep(-1.2,-.6,u)*smoothstep(1.55,.95,u);
   // \u624B\u5165\u308C\uFF1A\u8840\u8272\u3001\u304F\u307E\u3001\u65E5\u713C\u3051\u306E\u8D64\u307F\u3001\u304B\u308F\u304D
   vec2 qb=vec2((a-.047)/.022,(y-uAtF.w-.001)/.015);float bl2=exp(-dot(qb,qb))+.7*gs(x,.009)*gs(y-1.404,.006);b*=mix(vec3(1.),vec3(1.,.915,.90),clamp(uCare.y,-.0,1.)*bl2);b=mix(b,mix(b,vec3(dot(b,vec3(.36,.5,.14))),.16)*vec3(.985,.99,1.),clamp(-uCare.y,0.,1.));
   float ku=smoothstep(.0088,.0030,hl)*smoothstep(-.0005,.0012,hl)*smoothstep(-1.1,-.5,u)*smoothstep(1.15,.2,u);b*=mix(vec3(1.),vec3(.80,.745,.83),uCare.z*(1.-.65*uBase.x)*ku*.85);
   float br=uCare2.y*(gs(x,.012)*gs(y-1.412,.013)+exp(-dot(qb,qb)*.7)+.55*gs(x,.03)*gs(y-1.485,.012));b*=mix(vec3(1.),vec3(1.,.72,.68),clamp(br,0.,1.)*.62*(1.-.5*uBase.x));
   b*=1.-clamp(-uCare.x,0.,1.)*.045*smoothstep(.45,.8,h2(floor(vec2(x,y)/.00055)))*smoothstep(.02,.05,a)*step(y,1.44);
   // \u5F71\u306E\u7C89
   float cs=gs((y-1.402)-(a-.050)*.62,.0085)*smoothstep(.030,.052,a)+gs(a-.0085,.0032)*smoothstep(1.405,1.415,y)*smoothstep(1.452,1.436,y)*.6+gs(y-1.366-(a*a)*6.,.007)*smoothstep(.02,.04,a)*.6;b*=mix(vec3(1.),vec3(.80,.68,.64),uBase.z*clamp(cs,0.,1.)*.32);
   if(uFold.x>0.){
    // \u307E\u3076\u305F\uFF1A\u5168\u4F53\u306E\u8272\u3001\u76EE\u3058\u308A\u306E\u6FC3\u3044\u8272\u3001\u4E0B\u307E\u3076\u305F
    float lu=smoothstep(.0165,.0040,h)*smoothstep(-.0020,.0,h)*wi,lo=smoothstep(.0130,.0030,h-.0022*max(0.,u))*smoothstep(-.0020,.0,h)*smoothstep(-.35,.85,u)*smoothstep(1.62,1.0,u),un=smoothstep(.0052,.0012,hl)*smoothstep(-.0010,.0004,hl)*smoothstep(-1.05,-.4,u)*smoothstep(1.2,.8,u);
    if(uLidO.a>0.){b=dye(b,uLid.rgb,uLid.a*lu*.92);b=dye(b,uLidO.rgb,uLidO.a*lo);b=dye(b,uLidU.rgb,uLidU.a*un*1.1);gloss+=mix(uLid.rgb,vec3(1.),.45)*uSpk.x*(lu*.9+un*.6)*(.05+1.5*spark(vec2(x,y),.00072,v,.42));}
    // \u4E0B\u306E\u7DDA
    {float li=uLine.a*uLineS.y*smoothstep(.00115,.00055,hl)*smoothstep(-.0012,-.0004,hl)*smoothstep(-.35,.75,u)*smoothstep(1.12,1.0,u);b=mix(b,uLine.rgb,li);ink=max(ink,li);}
    // \u307E\u3064\u3052\u306E\u6BDB
    vec3 lc=mix(vec3(.11,.065,.065),uLine.rgb,uLine.a);float ln=uLashS.x*(.0026+.0036*smoothstep(-.5,.9,u));if(ln>0.){float hr=hairs(u,h-.0032,ln,7.,1.7)*smoothstep(-.95,-.55,u)*smoothstep(1.12,1.0,u)*(1.-smoothstep(.15,.55,uMo.x/.03));b=mix(b,lc,.94*hr);ink=max(ink,hr);}
    float l2=uLashS.y*(.0012+.0015*smoothstep(-.3,.9,u));if(l2>0.){float hr=hairs(u,hl-.0002,l2,8.,1.1)*smoothstep(-.55,.1,u)*smoothstep(1.05,.95,u);b=mix(b,lc,.85*hr);ink=max(ink,hr*.8);}}
   // \u5149\u306E\u7C89\uFF1A\u307B\u304A\u9AA8\u306E\u4E0A\u3001\u9F3B\u3059\u3058\u3001\u4E0A\u304F\u3061\u3073\u308B\u306E\u5C71\u3001\u307E\u3086\u306E\u4E0B
   if(uHi.a>0.){float sd=.45+.55*pow(max(0.,dot(n,normalize(uSun+v))),3.),hp=gs((y-1.4305)-(a-.052)*.42,.0042)*gs(a-.055,.0125)+gs(x,.0019)*smoothstep(1.411,1.418,y)*smoothstep(1.446,1.434,y)*.75+gs(x,.0042)*gs(y-uAtF.x-.0068,.0012)*.8+gs(a-.052,.010)*gs(y-1.4672,.0022)*.45;gloss+=uHi.rgb*uHi.a*hp*sd*.24;gloss+=uHi.rgb*uSpk.y*hp*1.3*spark(vec2(x,y)+.013,.00085,v,.34);}}
`;var rd={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.3825,mouthW:.0106,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45356,-14e-5,-.00834,.00243],low:[1.43174,89e-5,.00842,.00153],seam:[1.4339,.00149,.00303,78e-5],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.3825,mouthW:.0088,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45328,-2e-5,-.00889,.00281],low:[1.43057,.00162,.00903,.00184],seam:[1.43293,.00228,.0031,84e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},z1={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},k1={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},ad=i=>!!rd[i]&&!Ts,Hi=i=>new st(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),Qc=([i,t])=>{let e=Hi(i);return new qt(e.x,e.y,e.z,t)};function el(i,t,e){let n={...z1[e],...(k1[t]||{})[e]||{}};i.uLipC.value.copy(Qc(n.lip)),i.uChk.value.copy(Qc(n.cheek)),i.uLid.value.copy(Qc(n.lid)),qc(i,{})}function od(i,t,e={}){el(i,t,"bare"),qc(i,e)}var ld=Zf,Jc={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},H1={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Zc(i,t,e){let n=Jc[e]||H1[t]||Jc.base,s=Hi(n.tone),r=Hi(Jc.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var nd={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function $c(i,t){let e=nd[t]||nd.none,n=s=>Hi(s||"#000000");i.uLn0.value.set(...n(e.ring),e.k),i.uLn1.value.set(...n(e.mid),(e.size||1)-1),i.uLn2.value.set(...n(e.lit),(e.edge||[0])[0]),i.uLn3.value.set(...n((e.in||[])[0]),(e.in||[0,0])[1]),i.uLn4.value.set((e.edge||[0,.1])[1],...e.ray||[0,0],0)}var cd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,jc=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Kc=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],id=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],sd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],G1=i=>i.toFixed(4),Rs=(i,t,e,n)=>`const vec${n-e} ${i}[${t.length}]=vec${n-e}[${t.length}](${t.map(s=>`vec${n-e}(${s.slice(e,n).map(G1).join(",")})`).join(",")});`,V1=`${Rs("LA",jc,0,3)}${Rs("LB",jc,3,6)}${Rs("RA",Kc,0,3)}${Rs("RB",Kc,3,6)}${Rs("FO",id,0,4)}${Rs("PA",sd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240\u3002uDef\uFF1D\u8D77\u4F0F\u306E\u5F37\u3055\u3001uFlex\uFF1D\u529B\u304C\u5165\u3063\u305F\u7B4B\u8089\uFF08vAct\uFF09\u306E\u6240\u3060\u3051\u8DB3\u3059\u5F37\u3055\uFF08src/limb.js \u304C\u52D5\u304B\u3059\uFF09
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${jc.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Kc.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*(uDef+uFlex*vAct)*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${id.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${sd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,W1=`${xr}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uGap,uOpen,uMus,uTuft,uHead,uDef,uFlex,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${$f}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${cd}
${V1}
float gs(float x,float w){x/=w;return exp(-x*x);}
${td}
void main(){vec4 t=texture2D(map,vU);if(t.a<.5)discard;if(vGw>.2&&vGw<.3)discard;vec3 b=t.rgb,n=normalize(vN),v=normalize(cameraPosition-vP),m=normalize(vB);if(!gl_FrontFacing&&dot(n,v)<0.){n=-n;}
float skin=step(distance(vS,vec3(.941,.690,.643)),.03),hair=step(abs(vS.b-.353),.004)*step(vGw,.02),eye=step(.04,vGw)*step(vGw,.15),head=step(.02,vGw)*step(vGw,.04)*skin,mouth=step(distance(vS,vec3(.784,.604,.604)),.01);
if(uNape>.5&&hair>.5&&nape(vU.x*uTuft,vH))discard;
// \u9AEA\u306E\u5149\u306F\u3001\u6BDB\u675F\u3054\u3068\u3067\u306A\u304F\u3001\u982D\u306E\u307E\u308B\u307F\u306B\u305D\u3063\u3066\u53D7\u3051\u308B\uFF08\u306A\u3081\u3089\u304B\u306A\u9AEA\u306B\u898B\u305B\u308B\uFF09
float rift=0.;if(hair>.5){rift=1.-smoothstep(.25,.80,dot(n,normalize(vHc)));float r=.72*smoothstep(1.33,1.39,vH.y);n=normalize(mix(n,normalize(vHc),r));m=normalize(mix(m,normalize(vH-vec3(0.,1.432,-.012)),r));}
vec3 q0=vec3(0.,1.38627,-.02471)+(vH-vec3(0.,1.38627,-.02471))*uHead;float ax=abs(q0.x),cloth=(1.-skin)*(1.-hair)*(1.-eye)*(1.-mouth)*step(vGw,.02);
// \u7B4B\u8089\u306E\u8D77\u4F0F\u3068\u3001\u670D\u306E\u3057\u308F\uFF1A\u9762\u306E\u5411\u304D\u3092\u3001\u8D77\u4F0F\u306E\u5206\u3060\u3051\u304B\u305F\u3080\u3051\u308B
float bump=0.,cave=0.;{float H=skin>.5&&head<.5||cloth>.5?hill(q0,skin):0.;vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,n),r2=cross(n,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(H)*r1+dFdy(H)*r2),n2=normalize(abs(de)*n-g+n*1e-12);if(H!=0.){bump=clamp((dot(n2,uSun)-dot(n,uSun))*.6+(dot(n2,v)-dot(n,v))*.8,-.6,.6);cave=clamp(-H*260.,0.,1.);n=normalize(mix(n,n2,.85));}}
float neck=skin*max((1.-head)*smoothstep(1.262,1.285,q0.y)*step(ax,.07),head*max(step(q0.y,1.366)*step(vH.z,.050),.38));float d=dot(n,uSun),sh=mix(shadow(vP,n),1.,neck),nv=max(0.,dot(n,v)),up=n.y*.5+.5;
vec3 amb=mix(uGndC,uSkyC,mix(.62,up,.45)),lamp=vec3(0.);for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q),a=uLamp[i].w/(1.+r*r*.09),k=dot(n,q/r);lamp+=uLampC*a*(.45+.55*smoothstep(-.05,.1,k));}
float lit=mix(mix(smoothstep(-.03,.06,d+.02),smoothstep(-.14,.12,d),skin),smoothstep(-.24,-.12,d),head)*sh;
if(head>.5&&vB.z>-.2){vec3 nf=normalize(vec3(vH.x*15.,(vH.y-1.418)*7.,.62+vB.z*.25));float df=dot(nf,vSb),fl=smoothstep(-.035,.035,df);float s=vSb.x<0.?-1.:1.,q=-vH.x*s,ny=clamp((vH.y-1.4035)/.024,0.,1.),nw=.0105*(1.-ny)*smoothstep(0.,.10,ny)*clamp(abs(vSb.x)*1.7,0.,1.);fl*=1.-smoothstep(.0016,.0026,q)*smoothstep(nw+.0022,nw+.0012,q)*step(.0001,ny)*step(ny,.999)*.85;lit=mix(lit,fl*mix(sh,1.,.5),.85);}
lit*=1.-skin*step(ax,.07)*max((1.-head)*smoothstep(-.004,.003,q0.y-1.336-ax*.12),head*step(q0.y,1.366)*smoothstep(.052,.040,vH.z)*smoothstep(-.1,-.4,vB.y));
// \u3042\u3054\u306E\u4E0B\uFF1A\u982D\u3068\u9996\u306F\u5225\u306E\u9762\u306A\u306E\u3067\u3001\u540C\u3058\u5F71\u306E\u8272\u306B\u305D\u308D\u3048\u3066\u3001\u3064\u304E\u76EE\u3092\u898B\u305B\u306A\u3044
float ud=skin*step(ax,.07)*(head>.5?step(q0.y,1.366)*smoothstep(-.1,-.4,vB.y)*smoothstep(.040,.022,vH.z):smoothstep(-.020,.0,q0.y-1.336-ax*.12)*step(1.26,q0.y));
// \u5F71\u306E\u8272\uFF1A\u96E8\u4E0A\u304C\u308A\u306E\u7A7A\u6C17\u306E\u3088\u3046\u306B\u3001\u9752\u307F\u306E\u3042\u308B\u3001\u3046\u3059\u3044\u5F71
vec3 tint=vec3(.78,.86,1.0),gloss=vec3(0.);float ink=0.;
if(hair>.5){ // \u5149\u306E\u99C5\u4F1D\u306E\u9AEA\uFF1A\u5E73\u3089\u306A1\u8272\u306B\u3001\u7D30\u3044\u6BDB\u306E\u3080\u3089\u30923\u3064\u91CD\u306D\u3001\u3064\u3084\u306F1\u672C\u306E\u5E2F\u3002\u5E2F\u306E\u9AD8\u3055\u306F\u3001\u982D\u306E\u4E38\u307F\u3068\u898B\u308B\u5411\u304D\u3067\u304D\u307E\u308B
 float u=vU.x*uTuft,fw=fwidth(u),g=dot(b,vec3(.3,.55,.15));vec3 a3=smoothstep(vec3(.8),vec3(.2),fw*vec3(9.,24.,54.));float st=mix(.5,nz(u*9.),a3.x)*.45+mix(.5,nz(u*24.+7.),a3.y)*.35+mix(.5,nz(u*54.),a3.z)*.2;
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ax3=normalize(mix(vec3(0.,1.,0.),up,.35)),nh=normalize(mix(n,normalize(vHc),.75*smoothstep(1.33,1.39,vH.y))),T=normalize(ax3-nh*dot(ax3,nh)+1e-4),Hh=normalize(v+up*.60+rt*.10);
 // \u3064\u3084\uFF1A\u5927\u304D\u3044\u675F\u3054\u3068\u306B\u9AD8\u3055\u3068\u592A\u3055\u3092\u5909\u3048\u3001\u4E0B\u306E\u7AEF\u3060\u3051\u3092\u7D30\u304F\u3068\u304C\u3089\u305B\u308B
 float cl=nz(u*2.6+3.),k=dot(normalize(T+nh*((cl-.5)*.30+(st-.5)*.05)),Hh),pk=mix(.4,pow(nz(u*15.+5.),1.6),smoothstep(.9,.3,fw*15.)),wd=.045+.075*nz(u*2.6+11.),e0=.012,sp=smoothstep(-wd*(.35+2.1*pk),-wd*(.35+2.1*pk)+.05,-k)*smoothstep(wd*.55,wd*.55-e0,-k)*(1.-rift);
 lit=smoothstep(-.05,.10,d+.16+(st-.5)*.22)*mix(1.,sh,.7);b=uCast*(.84+.34*g)*(.78+.46*st);b=mix(b,b*1.05+.028,smoothstep(0.,.8,d));b*=mix(vec3(1.),vec3(.60,.62,.74),rift*.75)*(.86+.28*cl);b=mix(b,uTip*(.72+.5*st),max(vS.r*.62,vS.g*.75));
 b*=mix(vec3(1.),vec3(.62,.62,.72),max(vS.g,smoothstep(.0,-.7,m.y)*.55));b=mix(b,uShine,sp*(.34+.18*st)*(1.+.75*uCare.w)*(.35+.65*lit)*(1.-vS.g));b*=1.-clamp(-uCare.w,0.,1.)*.16*(.4+.6*st);b=mix(b,uShine*.42,pow(1.-nv,2.6)*.38);tint=vec3(.76,.80,.94);}
if(skin>.5){tint=mix(vec3(1.10,.97,.95),vec3(1.03,.955,.975),head)*uSkSh;
 // \u306F\u3060\uFF1A\u8272\u3042\u3044\uFF08uSkin\uFF09\u3001\u65E5\u3084\u3051\uFF08\u3044\u3064\u3082\u306E\u904B\u52D5\u7740\u304B\u3089\u51FA\u3066\u3044\u308B\u6240\u3060\u3051\uFF09\u3001\u305D\u3070\u304B\u3059\u3001\u8D64\u307F
 float out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);vec3 deep=vec3(.93,.76,.76);
 b*=1.+bump*.55;b=mix(b,b*vec3(.90,.76,.75),cave*.45);b*=mix(vec3(1.),vec3(1.,.91,.895),smoothstep(.5,1.,1.-nv)*.6);
 if(head<.5){float jw=q0.y-1.336-ax*.12,ao=smoothstep(-.05,0.,jw)*step(ax,.07)*.35*step(1.26,q0.y);if(uWear>.5)ao=max(ao,max(smoothstep(.618,.672,q0.y)*step(ax,.2)*step(q0.y,.70)*.65,smoothstep(.268,.218,ax)*step(.19,ax)*step(1.1,q0.y)*.6));b*=mix(vec3(1.),vec3(.93,.80,.82),ao);}
 if(head>.5&&vB.z>-.2){float x=vH.x,y=vH.y,a=abs(x),s=vSb.x<0.?-1.:1.;
  // \u9854\u306E\u6DF1\u307F\uFF1A\u9F3B\u3059\u3058\u306E\u6A2A\u3001\u76EE\u306E\u304F\u307C\u307F\u3001\u307B\u304A\u306E\u4E0B\u3001\u304F\u3061\u3073\u308B\u306E\u4E0B\u3001\u751F\u3048\u304E\u308F\u3092\u3001\u3046\u3059\u3044\u8D64\u307F\u3067\u91CD\u306D\u308B
  float k=gs(x+s*.0050,.0036)*smoothstep(1.403,1.410,y)*smoothstep(1.446,1.424,y)*.30+gs(x,.0062)*gs(y-1.4003,.0020)*.55+gs(a-.0165,.0062)*gs(y-1.4495,.0075)*.38+gs(a-.036,.015)*gs(y-1.4262,.0016)*.32+gs((y-1.388)-(a-.050)*.7,.018)*smoothstep(.022,.062,a)*(x*s<0.?.20:.10)+gs(x,.0095)*gs(y-uAtF.x+.0102,.0021)*.55+smoothstep(1.476,1.512,y)*.30+gs(a-.0325,.017)*gs(y-1.4665,.0045)*.30;
  b*=mix(vec3(1.),deep,min(k,1.)*(1.-ud)*(1.-.22*uBase.x));b*=mix(vec3(1.),vec3(.93,.80,.82),ud*.35);
  gloss+=vec3(1.,.97,.95)*(gs(x-s*.0010,.0016)*smoothstep(1.411,1.417,y)*smoothstep(1.436,1.426,y)*.055+gs(x-s*.0016,.0022)*gs(y-1.4092,.0017)*.085+gs(a-.050,.0095)*gs(y-1.4262,.0052)*.050+gs(x,.0075)*gs(y-1.3640,.0036)*.035+gs(x,.020)*gs(y-1.478,.010)*.03);
  if(uMark.y>0.){vec2 g=vec2(x+y*.31,y-x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((a-.026)/.024,2.)-pow((y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*(1.-.6*uBase.x)*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}
  {vec2 m1=vec2(x,y)-uMole.xy,m2=vec2(x,y)-uMole.zw;b=mix(b,b*vec3(.42,.28,.26),smoothstep(.00125,.0008,min(length(m1),length(m2)*1.15)));}
  vec2 q=vec2(a-uChkS.x,y-uAtF.w-uChkS.y);{float ct=cos(uChkT.x),si=sin(uChkT.x);q=mat2(ct,-si,si,ct)*q;}float bl=exp(-dot(q/uChkS.zw,q/uChkS.zw))+uChkT.y*gs(x,.026)*gs(y-1.4165,.0062);b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z*(1.-.5*uBase.x))));
  float ly=y-uAtF.x+x*x*-6.,lx=x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r/uSkin.r)*step(.3,b.g/uSkin.g);{float lg=lp*mix(1.,smoothstep(1.02,.25,abs(ly)/(ly>0.?max(up2,1e-4):max(dn2,1e-4))),uLipF.y),on=step(.001,abs(uLipF.x-1.)+uLipF.y+uLipF.z+uLipF.w);b=mix(mix(b,b*uLipC.rgb*1.12,lp*uLipC.a),dye(b,uLipC.rgb,lg*uLipC.a),on);b=mix(b,b*vec3(.92,.78,.78),lp*step(0.,ly)*.45);b=mix(b,mix(b,vec3(dot(b,vec3(.34))),.35)*1.05,lp*clamp(-uCare2.x,0.,1.)*(.45+.55*step(.55,nz(x*2600.))));
   float gl=uLipF.x*(1.-uLipF.z)*(1.+.9*uCare2.x);gloss+=vec3(.27)*mix(uSkin.g*uSkin.g,.6,clamp(gl-1.,0.,1.))*(.35+uLipC.a)*max(gl,0.)*exp(-pow((x-s*.002)/(.0040+.0016*clamp(gl-1.,0.,1.)),2.)-pow((ly+.0030)/(.0009+.0004*clamp(gl-1.,0.,1.)),2.));gloss+=vec3(1.,.9,.86)*uLipF.w*lp*1.2*spark(vec2(x,y),.0007,v,.4);}
  if(uFold.x>0.&&uGap>0.){float u=(a-.04475)/.02178,t=u*.5+.5,yf=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w))+.0088*uGap*(.62+.5*sin(min(1.,max(t,0.)*1.05)*2.51)),w=.00030+.00034*sin(clamp(t,0.,1.)*3.1416);b=mix(b,b*vec3(.60,.40,.38),smoothstep(w+.0003,w-.0001,abs(y-yf))*smoothstep(-.02,.22,t)*smoothstep(1.10,.88,t)*(1.-smoothstep(.15,.75,uMo.x/.03))*.85);}
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${ed}}}
if(cloth>.5){b*=1.+bump*.5;if(uWear>.5){float ao=smoothstep(.845,.8949,q0.y)*step(q0.y,.8949)*step(.6,q0.y)*.6+smoothstep(1.21,1.15,q0.y)*smoothstep(1.03,1.13,q0.y)*smoothstep(.085,.118,ax)*step(ax,.2)*.35;b*=mix(vec3(1.),vec3(.66,.72,.88),ao);}}
if(mouth>.5){ // \u53E3\u306E\u4E2D\uFF1A\u5965\u306F\u6697\u304F\u3001\u4E0A\u306E\u6B6F\u304C\u5C11\u3057\u898B\u3048\u308B
 float w=clamp(vMo.y,0.,1.);b=mix(vec3(.42,.13,.14),vec3(.86,.42,.40),smoothstep(-.0035,-.0105,vMo.z));b=mix(b,vec3(.98,.97,.96),step(.4,w)*smoothstep(-.0037+vMo.x*vMo.x*10.,-.0031+vMo.x*vMo.x*10.,vMo.z)*step(abs(vMo.x),.0165));b=mix(uSkin*vec3(.74,.40,.37),b,uOpen);} // \u53E3\u3092\u3068\u3058\u3066\u3044\u308B\u6642\u306F\u3001\u304F\u3061\u3073\u308B\u306E\u5408\u308F\u305B\u76EE\u306E\u8272\u3060\u3051
vec3 L=amb+uSunC*.82+lamp,D=amb*.98+uSunC*.50+lamp*.9;if(skin>.5){lit=mix(lit,smoothstep(-.35,.75,d+(head>.5?.30:0.))*sh,.45);lit=mix(lit,.10,ud);b=mix(b,min(vec3(1.),uSkin)*vec3(1.,.972,.955),.20*(1.-ink))*vec3(1.,.985,.975);{vec3 hv=normalize(uSun+v);float h=max(0.,dot(n,hv));float dw=max(0.,uMark.w*(1.+.75*min(uCare.x,1.))*(1.-.85*uBase.y)+max(uCare.x,0.)*.42+uBase.w*.5);dw=min(dw,max(uMark.w,1.42));gloss=gloss*(.35+.65*min(dw,1.6))*(1.-.5*uBase.y*head)+vec3(1.,.96,.92)*(max(0.,dw-1.)*(.10*pow(h,14.)+.07*pow(h,60.))*(1.-ud));}}vec3 c=b*mix(D*tint,L,lit);
// \u660E\u308B\u3044\u6240\u3068\u5F71\u306E\u5883\u306B\u3001\u4E2D\u9593\u306E\u8272\u30921\u6BB5
c*=mix(vec3(1.),vec3(.955,.965,1.),(1.-head)*(1.-smoothstep(.10,.42,d))*lit);
if(skin>.5)c+=b*vec3(.055,.012,.008)*exp(-pow((d+(head>.5?.35:-.01))*8.,2.))*sh*(1.-ud);c+=gloss*L;if(skin>.5)c*=vec3(1.045,1.055,1.085);
// \u3075\u3061\u306E\u5149\uFF1A\u7D30\u304F\u3001\u7A7A\u306E\u8272\u3067
float fr=1.-nv,rim=smoothstep(.70,.80,fr)*(.35+.65*smoothstep(-.25,.35,dot(n,uSun))*sh);c+=(uSunC*.30+uSkyC*.26)*(b*.5+.30)*rim*(1.-eye)*(1.-mouth)*(1.-.55*head)*(1.-.45*hair);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5&&(vGw<.06||vGw>.1)&&uSeam.x>0.&&uMo.x>.001){ // \u307E\u3070\u305F\u304D\u306E\u9014\u4E2D\uFF1A\u304A\u308A\u3066\u304D\u305F\u307E\u3076\u305F\u3088\u308A\u4E0A\u306E\u77B3\u3068\u767D\u76EE\u306F\u3001\u304B\u304B\u306A\u3044
 float a=abs(vH.x),u=(a-.04475)/.02178,w=(a-.04543)/.02047,yo=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w)),yc=uSeam.x+w*(uSeam.y+w*(uSeam.z+w*uSeam.w));if(vH.y>mix(yo,yc,uMo.x/.03)+.0010)discard;}
if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function hd(i,t,e,n,s,r=.5){let a=rd[i],o={...Kf(),uLow:{value:new qt(...a.low||[0,0,0,0])},uFold:{value:new qt(...a.fold||[0,0,0,0])},uSeam:{value:new qt(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uGrip:{value:0},uFig:Jf(i),uCast:{value:Hi(a.cast)},uNape:{value:a.nape},uDef:{value:r},uFlex:{value:0},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new st(1,1,1)},uSkSh:{value:new st(1,1,1)},uMole:{value:new qt(9,9,9,9)},uMark:{value:new qt},uLn0:{value:new qt},uLn1:{value:new qt},uLn2:{value:new qt},uLn3:{value:new qt},uLn4:{value:new qt(.1,0,0,0)},uTip:{value:Hi(a.tip)},uShine:{value:Hi(a.shine)},uGaze:{value:new st},uFace:{value:new qt},uLipC:{value:new qt},uChk:{value:new qt},uLid:{value:new qt},uAtF:{value:new qt(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};el(o,i,"bare"),Zc(o,i),$c(o,"none");let c=`uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,l=g=>g.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new be({uniforms:Object.assign({},t.uniforms,Fe,e,o),side:Te,fragmentShader:W1,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+ud(l(t.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${a.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}var X1=jf+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,ud=i=>i.replace("vec3 place(){",X1+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function fd(i,t){let e=i.attributes.glow,n=[];for(let a=0;a<e.count;a+=3){let o=e.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new Xe;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new Ae(s,new be({uniforms:t.mat.uniforms,side:Te,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+t.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+t.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function dd(i,t,e,n=1,s={}){let r=i.material,a=new Ae(i.geometry,new be({side:we,uniforms:Object.assign({},r.uniforms,Fe,t,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+ud(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${xr}${cd}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var xd=window.LightJoints,th=window.LightGait,Ls=window.LightStride,Y1=window.LightStand,nl=window.LightWeight,Gi=window.LightPeople,sh=window.TriCore,In=window.TriBike,Ar=window.TriSwim,Sr=window.TriBody,yn=window.TriMuscle,q1={...wf,...Ff},Q1={...Tf,...Bf},J1={...Ef,...Nf},{clamp:cn,mix:rl,ss:eh,soft:eb,sub:br,add:nh,len:il,reach:j1,norm:pd,lerp:md}=sh,K1={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Df},gd=[["L","left",1],["R","right",-1]],ih=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?rl(r,a,e):a.map((o,c)=>rl(r[c],o,e))}return n};Gi.TABLE.asa=Gi.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Jo)Gi.TABLE[i]={body:{...Jo[i]},...Pf[i]},Sr.MADE[i]=If[i];var rh=i=>Object.assign({},Gi.get(i,"body"),Sr.BASE,Sr.MADE[i]);function vd(i,t){let e=Object.assign(rh(i),t||{});return Object.assign(Gi.TABLE[i].body,e,Sr.girths(e)),Sr.body(e)}async function yd(i){let t=await _f(i),e={};for(let n of t.ids)e[n]=vd(n);return{ids:t.ids,body:n=>e[n],flesh:rh,shape:(n,s)=>e[n]=vd(n,s),make:n=>ix(t,n,e[n])}}var Z1=(i,t,e,n,s,r)=>{if(!jo[i])return Y1.joints(i==="asa"?"rina":i,t,e,n);let a=Gi.sway(r&&Gc[i]?Object.assign({},jo[i],Gc[i]):jo[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*e],br:.25*e});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let f of r?["aL","fL"]:["aL","aR","fL","fR"])o[f]=[a[f][0]*(1+.05*s.breath-.35*l),a[f][1],a[f][2]+.012*c+(f[0]==="f"?.12:.05)*l]}return xd.joints({q:o,yaw:t,bank:0},[0,0,0])},$1=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,tx=`${xr}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ts?"":`{${$1}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,sl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],ex=i=>{i=cn(i,2,6.5);let t=0;for(;t<sl.length-2&&i>sl[t+1][0];)t++;let[e,n]=sl[t],[s,r]=sl[t+1];return Math.min(1,rl(n,r,(i-e)/(s-e))/Ls.stepLen(i))},nx=i=>(i.aR=pd(md(i.aR,[-.34,-.9,-.26],.68)),i.fR=pd(md(i.fR,[-.16,-.3,.94],.68)),i);function ix(i,t,e){let n=i.make(t),s=n.h,r=new gn,a=new Float32Array(yn.N*2),o={uInk:{value:new se(1,1,1)},uBg:Fe.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new se(1,.36,.12)},uAct:{value:a}},c=rh(t),l=n.body.geometry.toNonIndexed(),f=l.attributes.position,g=f.count,u=l.attributes.si.array,p=l.attributes.sw.array,v=l.attributes.normal.array,A=l.attributes.mu.array,m=n.U.uLo.value,h=n.U.uSz.value,y=new Float32Array(g*3);for(let I=0;I<g;I++){let j=0;for(let ct=1;ct<4;ct++)p[I*4+ct]>p[I*4+j]&&(j=ct);let tt=m.x+f.getX(I)*h.x,it=m.y+f.getY(I)*h.y,q=m.z+f.getZ(I)*h.z,nt=l.attributes.sway.array[I]>0,[Q,et]=nt?[0,0]:yn.where(tt,it,q,v[I*3+2]/127,v[I*3+1]/127,Vn[u[I*4+j]]);y[I*3]=I%3,y[I*3+1]=Q+(tt<0?yn.N:0),y[I*3+2]=et,Q===8&&et>0&&(A[I*4]=(tt>0?0:4)+3,A[I*4+1]=Math.round(et*127))}l.setAttribute("cm",new Le(y,3)),l.deleteAttribute("line");let S=n.body.material,M=ad(t)?hd(t,S,o,yn.N*2,Es[t]||.9,cn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,b=M?M.mat:new be({uniforms:Object.assign({},S.uniforms,Fe,o),side:Te,fragmentShader:tx,vertexShader:`attribute vec3 cm;uniform float uAct[${yn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Es[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Es[t]?".036":".055")+",q.z)*step("+(Es[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),x=new Ae(l,b);x.frustumCulled=!1,r.add(x),M&&r.add(dd(n.line,{},Es[t]||.9,M.U.uNape.value,M.U),fd(l,M));let d=M?Qf(t,t.charCodeAt(0)+t.length):null,_={color:new se(1,1,1)},R=new Io(Of);r.add(R.mesh),R.mesh.visible=!1;let C=new se,D=th.create({},s),H=Ls.create(q1[t]||{},s),O=nl.create(K1[t],Gi.get(t,"wear")),Y=yn.create(),F=In.create(Q1[t],s),k=Ar.create(J1[t],s),z=H.st.len||1;Ls.stand(H,0),Ls.go(H);let N=0,G=2,V="",K=0,L={k:0},E=new st,P=I=>n.bone(I,E).toArray(),U=(I,j,tt)=>xd.joints({q:I,yaw:j,lo:I.lo,bank:-(tt||0)},[0,0,0]),Z=Jo[t]?3:2;function X(I,j,tt,it){let q=nh(j,I.hiL.map((et,ct)=>(et+I.hiR[ct])/2*s)),nt={dt:0,bb:tt.bb,wind:tt.wind,lid:tt.lid,blink:tt.blink,smile:tt.smile},Q=j;for(let et=0,ct=it?Z:1;et<ct;et++){n.set(I,Q,nt);let gt=P("leftUpperLeg"),ht=P("rightUpperLeg");if(Q=Q.map((Mt,vt)=>Mt+q[vt]-(gt[vt]+ht[vt])/2),it)for(let[Mt,vt]of gd){let At=P(vt+"UpperArm"),Ht=P(vt+"LowerArm"),Ut=P(vt+"Hand"),W=q.map((he,Xt)=>he-(gt[Xt]+ht[Xt])/2),Et=nh(At,W),kt=br(I["el"+Mt],I["sh"+Mt]),[Jt,_t]=j1(Et,it[Mt],il(br(Ht,At)),il(br(Ut,Ht)),kt);I["el"+Mt]=nh(I["sh"+Mt],Jt,.25),I["fd"+Mt]=_t}}return n.set(I,Q,tt),Q}{let I=[0,1].map(j=>{let tt=In.create({},s);for(let ct=0;ct<90;ct++)In.step(tt,{v:9,lean:j},.05);let it=In.body(tt,In.pose(tt),{unit:1,at:[0,0,0]});X(it,[0,0,0],{dt:0});let q=P("leftUpperArm"),nt=P("rightUpperArm"),Q=P("leftLowerArm"),et=P("leftHand");return{sh:[(q[0]-nt[0])/2/s,((q[1]+nt[1])/2-In.GEOM.bb)/s,(q[2]+nt[2])/2/s],ua:il(br(Q,q))/s,fa:il(br(et,Q))/s}});In.tune(F,I[0].sh,I[1].sh,I[0].ua,I[0].fa)}return{id:t,root:r,look:o,bikeMat:_,dressy:!!M,makeup:I=>M&&el(M.U,t,I),skin:I=>M&&Zc(M.U,t,I),lens:I=>M&&$c(M.U,I),cosme:I=>M&&od(M.U,t,I),care:I=>M&&ld(M.U,I),body:e,act:Y.act,bike:F,run:H,get hit(){return V},get stroke(){return k.ph},head:()=>n.bone("head"),bone:I=>n.bone(I),set(I,j,tt){V="";let it=I.yaw,q=Math.sin(it),nt=Math.cos(it),Q=[I.x,I.y,I.z];N+=((I.air?1:0)-N)*(1-Math.exp(-tt/.07)),(G-=tt)<-.14&&(G=2+Math.random()*3);let et={dt:tt,wind:[0,0,0],blink:G<0?1:0,lid:G<0?1:0,smile:I.joy?.7:.15,mouth:0,ef:0};if(R.mesh.visible=I.mode==="bike"&&!I.ride,d){let ct=null;if(I.look){let Ht=n.bone("head",E),Ut=I.look[0]-Ht.x,W=I.look[1]-Ht.y-.06,Et=I.look[2]-Ht.z,kt=Math.atan2(Ut*Math.cos(it)-Et*Math.sin(it),Ut*Math.sin(it)+Et*Math.cos(it));ct=[cn(kt,-.95,.95),cn(Math.atan2(W,Math.hypot(Ut,Et)),-.4,.4)]}let gt=d.step(tt,I.feel,ct,I.v>.5?1:0),ht=gt.f,Mt=M.U;et.blink=et.lid=Math.max(gt.blink,.42*ht.squint),et.smile=Math.max(gt.smile,I.joy?.85:0),et.bb=gt.breath*1.1;let vt=cn((gt.x-gt.hx)*1.5,-1,1),At=cn((gt.y-gt.hy)*2.4,-1,1);Mt.uGrip.value=I.hold?1:0,Mt.uOpen.value=cn((et.smile-.3)*4,0,1),Mt.uGaze.value.set(.0046*vt,.003*At,-.007*cn(et.blink*2-1,0,1)),Mt.uFace.value.set(ht.brow-.35*ht.squint+.06*gt.breath,ht.knit+.3*ht.squint,ht.squint+.5*et.smile,ht.sad)}if(I.ride){let ct=I.go||0;et.wind=[-q*ct*.035,.012*ct,-nt*ct*.035],I.ride.kind==="scooter"?X(Vf(sh,s,I),Q,et,I.ride.hands):X(Wf(sh,s,I),Q,et),yn.rest(Y,tt)}else if(I.mode==="bike"){let ct=Math.tan(cn(I.tilt||0,-1,1)),gt=!I.coast&&!I.air&&!I.dash&&ct>(L.k>.5?.04:.08)&&I.v<9&&I.v>.8?1:0;L.k=gt,In.step(F,{v:I.v,lean:I.dash?1:0,stand:gt,coast:I.coast,air:I.air},tt);let ht=In.pose(F),Mt={yaw:it,bank:I.bank||0,slope:ct},vt=In.body(F,ht,{unit:1,at:[0,0,0],...Mt}),At=In.parts(F,{at:Q,...Mt});et.wind=[-q*I.v*.035,.012*I.v,-nt*I.v*.035],X(vt,Q,et,{L:At.wristL,R:At.wristR}),yn.rest(Y,tt);let Ht=_.color.getRGB(C,Ge).toArray(),Ut=o.uInk.value.toArray();R.begin(),zf(R,At,0,Ht,Ut.map((W,Et)=>rl(W,Ht[Et],.45)),!Ts),R.end()}else if(I.mode==="swim"){let ct=Math.sin(j*1.7)*.05;I.dash&&!k.one&&k.push<.6&&Ar.pull(k),Ar.step(k,{v:I.v,under:I.surf?0:1,push:I.dash?1:cn(I.v/3.4,0,.85)},tt);let gt=eh(k.sp),ht=Ar.body(k,Ar.pose(k,{}),{unit:1,at:[0,0,0],yaw:it,pitch:I.pitch||0,bank:I.bank||0});k.hit&&I.surf&&(V=k.hit),et.wind=[-q*I.v*.05+nt*ct,.07*(1-gt)-(I.vy||0)*.05,-nt*I.v*.05-q*ct],X(ht,Q,et),yn.rest(Y,tt)}else{let ct=I.v,gt=eh((ct-1.9)/.9),ht=tt?(ct-K)/tt:0;K=ct,th.step(D,Math.min(ct,2.4),tt,I.slope||0),H.st.len=z*ex(Math.max(ct,2.2)),Ls.step(H,{v:Math.max(ct,2.2),a:cn(I.acc==null?ht:I.acc,-5,5),slope:I.slope||0},tt),!I.air&&ct>.4&&(V=ct>2.2?H.hit:D.hit);let Mt=I.hold?nx:Ut=>Ut,vt=gt<1?U(Mt(th.pose(D,Math.sin(j*1.7)*.4)),it):null;if(gt>0){let Ut=Ls.pose(H,{dig:cn((ct-4.5)/3.5,0,.55)});I.air&&(H.load=0),nl.body(O,H,Ut,tt);let W=U(Mt(Ut),it,I.bank);vt=vt?ih(vt,W,gt):W}let At=cn(1-ct/.5,0,1);At>0&&(vt=ih(vt,Z1(t,it,Math.sin(j*1.7),j,d,I.hold),At)),N>.01&&(vt=ih(vt,U($o(I.vy||0,j),it),eh(N))),I.air||gt<=0?yn.rest(Y,tt):yn.step(Y,H,tt,{acc:I.acc||0,slope:I.slope||0});let Ht=H.v;H.v=ct/s,nl.soft(O,H,vt,it,tt),H.v=Ht,gd.forEach(([Ut],W)=>{let Et=Y.act[Ut],kt=O.mu,Jt=nl.P.bulge;kt[W*4][0]=Jt[0]*Et[1]*c.muL,kt[W*4+1][0]=Jt[1]*Et[2]*c.muL,kt[W*4+2][0]=Jt[2]*Et[3]*c.muL,kt[W*4+3][0]=.006*Et[8]*c.muU}),et.weight=O,n.set(vt,Q,et)}this.lid=et.lid,a.set(Y.act.L,0),a.set(Y.act.R,yn.N)}}}var ah=[.941,.69,.643],Ad=2,Mi=2*Ad+1,wr=.006,al=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),_d=i=>i<.515?-.032+.0604*(i-.101):-.007+.0198*(i-.515),oh=[{name:"leg",t0:.1,t1:.8,sig:.03,at(i,t,e){let n=Math.abs(i);return t>.1&&t<.8&&n<.2?[t,n-.077,e-_d(t),al(.1,.15,t)*al(.8,.72,t)]:null},back(i,t,e,n,s,r){return[Math.sign(i)*(s+.077),t,r+_d(t)]}},{name:"arm",t0:.13,t1:.56,sig:.026,at(i,t,e){let n=Math.abs(i);return n>.13&&n<.56&&t>1.1?[n,e+.0255,t-1.275,al(.13,.19,n)*al(.56,.535,n)]:null},back(i,t,e,n,s,r){return[i,r+1.275,s-.0255]}}],Md=(i,t)=>{t[0]=1;for(let e=1;e<=Ad;e++)t[2*e-1]=Math.cos(e*i),t[2*e]=Math.sin(e*i);return t};function sx(i,t){let e=t.length,n=i.map((r,a)=>[...r,t[a]]);for(let r=0;r<e;r++){let a=r;for(let c=r+1;c<e;c++)Math.abs(n[c][r])>Math.abs(n[a][r])&&(a=c);[n[r],n[a]]=[n[a],n[r]];let o=n[r][r]||1e-12;for(let c=r+1;c<e;c++){let l=n[c][r]/o;for(let f=r;f<=e;f++)n[c][f]-=l*n[r][f]}}let s=new Array(e);for(let r=e-1;r>=0;r--){let a=n[r][e];for(let o=r+1;o<e;o++)a-=n[r][o]*s[o];s[r]=a/(n[r][r]||1e-12)}return s}function rx(i,t,e,n){let s=i.attributes.position,r=i.attributes.normal,a=s.count,o=s.array,c=r.array,l=new Float32Array(a*3),f=new Float64Array(Mi);for(let N=0;N<a;N++)l[N*3]=t.x+s.getX(N)*e.x,l[N*3+1]=t.y+s.getY(N)*e.y,l[N*3+2]=t.z+s.getZ(N)*e.z;let g=new Map,u=new Int32Array(a),p=0;for(let N=0;N<a;N++){let G=o[N*3]+o[N*3+1]*65536+o[N*3+2]*4294967296,V=g.get(G);V==null&&(V=p++,g.set(G,V)),u[N]=V}let v=i.index?i.index.array:null,A=(v?v.length:a)/3,m=N=>v?v[N]:N,h=new Int8Array(a).fill(-1),y=new Float32Array(a),S=new Float32Array(a),M=new Float32Array(a),b=new Float32Array(a),x=new Float32Array(a),d=[];oh.forEach((N,G)=>{let V=Math.ceil((N.t1-N.t0)/wr)+1,K=Array.from({length:V},()=>Array.from({length:Mi},()=>new Float64Array(Mi))),L=Array.from({length:V},()=>new Float64Array(Mi)),E=Math.ceil(N.sig*2.5/wr),P=new Uint8Array(p),U=0;for(let X=0;X<a;X++){if(!n(X))continue;let I=N.at(l[X*3],l[X*3+1],l[X*3+2]);if(!I||(h[X]=G,y[X]=I[0],S[X]=Math.atan2(I[1],I[2]),M[X]=Math.hypot(I[1],I[2]),b[X]=I[3],U++,P[u[X]]))continue;P[u[X]]=1,Md(S[X],f);let j=Math.round((I[0]-N.t0)/wr);for(let tt=Math.max(0,j-E);tt<=Math.min(V-1,j+E);tt++){let it=(N.t0+tt*wr-I[0])/N.sig,q=Math.exp(-.5*it*it);for(let nt=0;nt<Mi;nt++){L[tt][nt]+=q*f[nt]*M[X];for(let Q=0;Q<Mi;Q++)K[tt][nt][Q]+=q*f[nt]*f[Q]}}}if(!U)return;let Z=K.map((X,I)=>{for(let j=1;j<Mi;j++)X[j][j]+=.001*(X[0][0]+1e-6);return X[0][0]+=1e-9,sx(X.map(j=>Array.from(j)),Array.from(L[I]))});for(let X=0;X<a;X++){if(h[X]!==G)continue;let I=Math.max(0,Math.min(V-1.001,(y[X]-N.t0)/wr)),j=Math.floor(I),tt=I-j;Md(S[X],f);let it=0;for(let q=0;q<Mi;q++)it+=f[q]*(Z[j][q]*(1-tt)+Z[j+1][q]*tt);x[X]=Math.max(.004,it)}d.push(G)});let _=Uint16Array.from(o),R=Int8Array.from(c),C=new Float32Array(a*3),D=new Float32Array(p*3),H=(N,G)=>{G.set(l);for(let V=0;V<a;V++){let K=h[V];if(K<0||b[V]<=0)continue;let L=M[V]+(N-1)*b[V]*(M[V]-x[V]),E=oh[K].back(l[V*3],l[V*3+1],l[V*3+2],y[V],Math.sin(S[V])*L,Math.cos(S[V])*L);G[V*3]=E[0],G[V*3+1]=E[1],G[V*3+2]=E[2]}return G},O=(N,G)=>{D.fill(0);for(let V=0;V<A;V++){let K=m(V*3),L=m(V*3+1),E=m(V*3+2);if(h[K]<0&&h[L]<0&&h[E]<0)continue;let P=N[L*3]-N[K*3],U=N[L*3+1]-N[K*3+1],Z=N[L*3+2]-N[K*3+2],X=N[E*3]-N[K*3],I=N[E*3+1]-N[K*3+1],j=N[E*3+2]-N[K*3+2],tt=U*j-Z*I,it=Z*X-P*j,q=P*I-U*X;for(let nt of[K,L,E]){let Q=u[nt]*3;D[Q]+=tt,D[Q+1]+=it,D[Q+2]+=q}}for(let V=0;V<a;V++){let K=u[V]*3,L=Math.hypot(D[K],D[K+1],D[K+2])||1;G[V*3]=D[K]/L,G[V*3+1]=D[K+1]/L,G[V*3+2]=D[K+2]/L}return G},Y=O(l,new Float32Array(a*3)),F=O(H(0,C),new Float32Array(a*3)),k=new Uint8Array(a);for(let N=0;N<a;N++)Y[N*3]*R[N*3]+Y[N*3+1]*R[N*3+1]+Y[N*3+2]*R[N*3+2]<0&&(k[N]=1);let z=1;return{parts:d.map(N=>oh[N].name),get s(){return z},set(N){if(N!==z){z=N,H(N,C);for(let G=0;G<a;G++){if(h[G]<0||b[G]<=0)continue;for(let U=0;U<3;U++)o[G*3+U]=Math.max(0,Math.min(65535,Math.round((C[G*3+U]-(U?U>1?t.z:t.y:t.x))/(U?U>1?e.z:e.y:e.x)*65535)));if(N===1){for(let U=0;U<3;U++)o[G*3+U]=_[G*3+U],c[G*3+U]=R[G*3+U];continue}let V=(k[G]?-1:1)*(1-N)*b[G]*127,K=R[G*3]+V*(F[G*3]-Y[G*3]),L=R[G*3+1]+V*(F[G*3+1]-Y[G*3+1]),E=R[G*3+2]+V*(F[G*3+2]-Y[G*3+2]),P=Math.hypot(K,L,E)||1;c[G*3]=Math.round(K/P*127),c[G*3+1]=Math.round(L/P*127),c[G*3+2]=Math.round(E/P*127)}s.needsUpdate=!0,r.needsUpdate=!0}}}}var lh=[0,.34,.67,1,1.35],bd=["\u306A\u3081\u3089\u304B","\u3046\u3063\u3059\u3089","\u3072\u304B\u3048\u3081","\u306F\u3063\u304D\u308A","\u5F37\u3081"];function Sd(i){let t=new Set,e=[],n=[],s=[];i.root.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.shade||!c.material.uniforms||!c.material.uniforms.uLo)return;let l=c.material.uniforms;l.uDef&&!n.includes(l.uDef)&&n.push(l.uDef),l.uFlex&&!s.includes(l.uFlex)&&s.push(l.uFlex);let f=c.geometry,g=f.attributes.position;if(t.has(g))return;t.add(g);let u=f.attributes.shade,p=f.attributes.sway;e.push(rx(f,l.uLo.value,l.uSz.value,v=>!(p&&p.getX(v)>0)&&Math.hypot(u.getX(v)-ah[0],u.getY(v)-ah[1],u.getZ(v)-ah[2])<.03))});let r=n.map(c=>c.value),a=c=>{c=Math.max(0,Math.min(4,c));let l=Math.min(3,Math.floor(c));return lh[l]+(lh[l+1]-lh[l])*(c-l)},o=3;return{get level(){return o},set(c){o=c;let l=a(c);return e.forEach(f=>f.set(l)),n.forEach((f,g)=>f.value=r[g]*l),l},flex(c){s.forEach((l,f)=>l.value=r[f]*c)}}}var hn=i=>document.getElementById(i),ol=(i,t,e)=>Math.max(t,Math.min(e,i)),Vi=new URLSearchParams(location.search),Td={legs:[.5,.25,.04,1.02],back:[.5,Math.PI+.2,.04,1.02],arm:[1.02,.45,.05,.78],all:[.82,.2,.03,1.86]},Ed={nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE"},Cd={stand:0,run:3.6},ax={nagi:2,ren:2,kaya:2},ch=(i,t,e)=>i in t?i:e,zt={who:ch(Vi.get("who"),Ed,"nagi"),lv:Vi.has("lv")?ol(+Vi.get("lv")||0,0,4):2,act:ch(Vi.get("act"),Cd,"stand"),view:ch(Vi.get("view"),Td,"legs"),flex:Vi.get("flex")!=="0",yaw:0,pitch:0,zoom:1,y:0,len:1,to:null,still:Vi.has("still")},fh=null,Ze=null,wd=0,uh=0,ll=0,hh={},Is=new Co({canvas:hn("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),cl=new qs,Wi=new Ve(22,1,.05,60);Is.setClearColor(0,0);Wi.layers.enable(1);var dh=new Ae(new Fi(.78,.6).rotateX(-Math.PI/2),new be({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}"}));dh.position.y=.003;cl.add(dh);Fe.uBg.value.setRGB(.9,.95,.97);Fe.uTop.value.setRGB(.8,.9,.96);Fe.uFog.value=0;Fe.uDay.value=1;Fe.uKeep.value=0;Fe.uSun.value.set(.5,.72,.62).normalize();Fe.uSunC.value.set(.5,.46,.38);Fe.uSkyC.value.set(.66,.7,.76);Fe.uGndC.value.set(.5,.5,.48);function ph(i){if(Ze&&cl.remove(Ze.root),!hh[i]){let t=fh.make(i);t.makeup("bare"),t.look.uInk.value.setRGB(.14,.2,.29),t.look.uTint.value=1,t.look.uMus.value=0,t.rl=Sd(t),hh[i]=t}Ze=hh[i],cl.add(Ze.root),Ze.rl.set(zt.lv),ll=0;for(let t=0;t<90;t++)mh(1/60)}function mh(i){wd+=i;let t=Cd[zt.act];Ze.set({mode:"run",x:0,y:0,z:0,yaw:0,v:t,vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},wd,i),ll+=((t>2?1:0)-ll)*(1-Math.exp(-i/.4)),Ze.rl.flex(zt.flex?.55*ll:0)}function gh(){let i=hn("stage").clientWidth,t=hn("stage").clientHeight,e=Math.min(2,devicePixelRatio||1);if((Is.domElement.width!==Math.floor(i*e)||Is.domElement.height!==Math.floor(t*e))&&(Is.setPixelRatio(e),Is.setSize(i,t,!1),Fe.uRes.value.set(i/2,t/2),Fe.uPx.value=.62),!Ze)return;let n=i/t,s=Math.max(zt.len,zt.len*.52/n),r=s/2/Math.tan(Wi.fov*Math.PI/360)*zt.zoom,a=Math.cos(zt.pitch),o=Ze.bone("hips"),c=o.x,l=o.z;Wi.aspect=n,Wi.position.set(c+Math.sin(zt.yaw)*a*r,zt.y+Math.sin(zt.pitch)*r,l+Math.cos(zt.yaw)*a*r),Wi.lookAt(c,zt.y,l),Wi.updateProjectionMatrix(),dh.position.set(c,.003,l),Is.render(cl,Wi)}var Ps=(i,t)=>{for(let e of hn(i).children)e.dataset.v!=null&&e.setAttribute("aria-pressed",e.dataset.v===String(t))};function Ds(){let i=Ze.rl.level;return hn("say").textContent=`${Ed[zt.who]}\u3000${zt.lv}\u3000${bd[zt.lv]}${zt.lv===3?"\uFF08\u3044\u307E\u307E\u3067\u306E\u5F62\uFF09":""}${zt.lv===ax[zt.who]?"\u3000\u304A\u3059\u3059\u3081":""}`,Ps("who",zt.who),Ps("lv",zt.lv),Ps("acts",zt.act),Ps("views",zt.view),hn("flex").setAttribute("aria-pressed",zt.flex),i}function vh(i,t){zt.view=i;let[e,n,s,r]=Td[i];zt.to=[n,s,e,r],zt.zoom=1,zt.yaw=Math.atan2(Math.sin(zt.yaw),Math.cos(zt.yaw)),t&&(zt.yaw=n,zt.pitch=s,zt.y=e,zt.len=r,zt.to=null)}hn("who").addEventListener("click",i=>{let t=i.target.closest("button");!t||!fh||(zt.who=t.dataset.v,ph(zt.who),Ds())});hn("lv").addEventListener("click",i=>{let t=i.target.closest("button");!t||!Ze||(zt.lv=+t.dataset.v,Ze.rl.set(zt.lv),Ds())});hn("acts").addEventListener("click",i=>{let t=i.target.closest("button");t&&(t.id==="flex"?zt.flex=!zt.flex:zt.act=t.dataset.v,Ds())});hn("views").addEventListener("click",i=>{let t=i.target.closest("button");t&&(vh(t.dataset.v),Ds())});{let i=new Map,t=hn("cv"),e=0;t.addEventListener("pointerdown",n=>{t.setPointerCapture(n.pointerId),i.set(n.pointerId,[n.clientX,n.clientY]),e=0,zt.to=null}),t.addEventListener("pointermove",n=>{let s=i.get(n.pointerId);if(s&&(i.size===1&&(zt.yaw-=(n.clientX-s[0])*.009,zt.pitch=ol(zt.pitch+(n.clientY-s[1])*.005,-.25,.9),Ps("views","")),s[0]=n.clientX,s[1]=n.clientY,i.size===2)){let[r,a]=[...i.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);e&&(zt.zoom=ol(zt.zoom*e/o,.3,1.8)),e=o}});for(let n of["pointerup","pointercancel"])t.addEventListener(n,s=>{i.delete(s.pointerId),e=0});t.addEventListener("wheel",n=>{n.preventDefault(),zt.zoom=ol(zt.zoom*Math.exp(n.deltaY*.001),.3,1.8)},{passive:!1}),t.addEventListener("keydown",n=>{let s={ArrowLeft:-.15,ArrowRight:.15}[n.key];s&&(zt.to=null,zt.yaw+=s,Ps("views",""),n.preventDefault())})}function Rd(i){zt.still||requestAnimationFrame(Rd);let t=Math.min(.05,(i-uh)/1e3||0);if(uh=i,!(document.hidden||!Ze)){if(zt.to){let e=1-Math.exp(-t*9),[n,s,r,a]=zt.to;zt.yaw+=(n-zt.yaw)*e,zt.pitch+=(s-zt.pitch)*e,zt.y+=(r-zt.y)*e,zt.len+=(a-zt.len)*e}mh(t),gh()}}window.__v={st:zt,step:mh,draw:gh,aim:vh,say:Ds,show:ph,get now(){return Ze}};yd("frame.bin?v=14").then(i=>{fh=i,vh(zt.view,!0),ph(zt.who),Ds(),hn("msg").hidden=!0,gh(),requestAnimationFrame(t=>{uh=t,Rd(t)})}).catch(i=>{console.error(i),hn("msg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
